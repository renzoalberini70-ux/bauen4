-- ============================================================================
-- BAUEN · ETAPA 1 · Seguridad y sistema de roles
-- ----------------------------------------------------------------------------
-- Ejecutar ENTERO en: Supabase Dashboard > SQL Editor > New query > Run
--
-- Este archivo NO borra datos. Sólo agrega columnas, funciones, triggers y
-- permisos. Los usuarios, productos y pedidos existentes se conservan.
--
-- Después de este archivo ejecutar 02_rls_policies.sql
-- ============================================================================

begin;

create extension if not exists pgcrypto;

-- ============================================================================
-- 1. COLUMNAS NUEVAS (no destructivas)
-- ============================================================================

alter table public.usuarios add column if not exists updated_at  timestamptz not null default now();
alter table public.usuarios add column if not exists creado_por  uuid;
alter table public.usuarios add column if not exists ultimo_acceso timestamptz;

-- creado_por: quién dio de alta la cuenta (null = auto-registro del cliente)
do $$ begin
  alter table public.usuarios
    add constraint usuarios_creado_por_fkey
    foreign key (creado_por) references public.usuarios(id) on delete set null;
exception when duplicate_object then null;
end $$;

create index if not exists idx_usuarios_rol    on public.usuarios(rol);
create index if not exists idx_usuarios_estado on public.usuarios(estado);
create index if not exists idx_usuarios_email  on public.usuarios(lower(email));

-- ============================================================================
-- 2. TABLA DE AUDITORÍA
-- ============================================================================

create table if not exists public.auditoria (
  id           bigserial primary key,
  actor_id     uuid,
  actor_email  text,
  accion       text not null,
  tabla        text,
  registro_id  text,
  datos        jsonb,
  created_at   timestamptz not null default now()
);

create index if not exists idx_auditoria_created on public.auditoria(created_at desc);
create index if not exists idx_auditoria_actor   on public.auditoria(actor_id);

comment on table public.auditoria is
  'Registro de acciones sensibles. Sólo lectura para admin, escritura sólo desde triggers/funciones SECURITY DEFINER.';

-- ============================================================================
-- 3. FUNCIONES AUXILIARES
-- ============================================================================

-- Contexto de servidor = SQL Editor del Dashboard, service_role o triggers
-- internos. En esos casos auth.uid() es null. Se usa para permitir el alta del
-- primer administrador y las operaciones de las Edge Functions.
create or replace function public.es_contexto_servidor()
returns boolean language sql stable as $$
  select auth.uid() is null;
$$;

-- IMPORTANTE: es_admin()/es_empleado() ahora exigen ADEMÁS que la cuenta esté
-- activa. Así, desactivar a alguien lo deja sin permisos de inmediato a nivel
-- base de datos, no sólo en el frontend.
create or replace function public.es_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.usuarios
    where id = auth.uid() and rol = 'admin' and estado = true
  );
$$;

create or replace function public.es_empleado()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.usuarios
    where id = auth.uid() and rol = 'empleado' and estado = true
  );
$$;

create or replace function public.es_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.usuarios
    where id = auth.uid() and rol in ('admin','empleado') and estado = true
  );
$$;

create or replace function public.es_activo()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.usuarios where id = auth.uid() and estado = true
  );
$$;

create or replace function public.rol_actual()
returns public.rol_usuario language sql stable security definer set search_path = public as $$
  select rol from public.usuarios where id = auth.uid();
$$;

-- Cantidad de administradores activos: se usa para no quedarse sin admin.
create or replace function public.cantidad_admins_activos()
returns integer language sql stable security definer set search_path = public as $$
  select count(*)::int from public.usuarios where rol = 'admin' and estado = true;
$$;

-- ============================================================================
-- 4. CREACIÓN AUTOMÁTICA DEL PERFIL  (cierra la escalada de privilegios)
-- ----------------------------------------------------------------------------
-- El perfil YA NO lo inserta el navegador. Lo crea este trigger cuando nace la
-- cuenta en auth.users.
--
-- El rol se lee SOLAMENTE de raw_app_meta_data (app_metadata), que únicamente
-- puede escribirse con la service_role key desde el servidor. raw_user_meta_data
-- (lo que manda el navegador en signUp) se usa sólo para nombre/apellido/etc.,
-- nunca para el rol.
-- ============================================================================

create or replace function public.fn_crear_perfil_usuario()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_rol public.rol_usuario;
  v_rol_texto text;
begin
  v_rol_texto := coalesce(new.raw_app_meta_data ->> 'rol', 'cliente');

  -- Sólo se aceptan roles elevados si vienen de app_metadata (servidor).
  if v_rol_texto in ('admin', 'empleado') then
    v_rol := v_rol_texto::public.rol_usuario;
  else
    v_rol := 'cliente';
  end if;

  insert into public.usuarios (
    id, email, nombre, apellido, empresa, telefono, rol, estado, creado_por
  ) values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'nombre', ''),
    coalesce(new.raw_user_meta_data ->> 'apellido', ''),
    coalesce(new.raw_user_meta_data ->> 'empresa', ''),
    coalesce(new.raw_user_meta_data ->> 'telefono', ''),
    v_rol,
    true,
    nullif(new.raw_app_meta_data ->> 'creado_por', '')::uuid
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists trg_crear_perfil_usuario on auth.users;
create trigger trg_crear_perfil_usuario
  after insert on auth.users
  for each row execute function public.fn_crear_perfil_usuario();

-- Backfill: cuentas que ya existen en Auth pero se quedaron sin perfil
-- (pasaba cuando el insert del signup fallaba a mitad de camino).
insert into public.usuarios (id, email, rol, estado)
select u.id, u.email, 'cliente', true
from auth.users u
left join public.usuarios p on p.id = u.id
where p.id is null;

-- ============================================================================
-- 5. PROTECCIÓN DE CAMPOS SENSIBLES  (cierra la auto-promoción)
-- ----------------------------------------------------------------------------
-- Aunque alguien logre pasar por encima de una policy, este trigger impide
-- cambiar rol / estado / id si no sos admin. Es la última línea de defensa.
-- ============================================================================

create or replace function public.fn_proteger_usuario()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.updated_at := now();

  -- Contexto de servidor (SQL Editor / service_role): se permite todo.
  -- Es lo que habilita crear el primer admin desde el Dashboard.
  if public.es_contexto_servidor() then
    return new;
  end if;

  -- El id y la fecha de creación no se cambian nunca.
  if new.id <> old.id or new.created_at <> old.created_at then
    raise exception 'No se puede modificar el identificador de la cuenta'
      using errcode = '42501';
  end if;

  -- Cambios de rol o estado: SOLO admin.
  if (new.rol is distinct from old.rol) or (new.estado is distinct from old.estado) then
    if not public.es_admin() then
      raise exception 'Sólo un administrador puede cambiar el rol o el estado de una cuenta'
        using errcode = '42501';
    end if;

    -- Un admin no puede degradarse ni desactivarse a sí mismo.
    if old.id = auth.uid() then
      raise exception 'No podés cambiar tu propio rol ni desactivar tu propia cuenta'
        using errcode = '42501';
    end if;

    -- Nunca dejar el sistema sin administradores activos.
    if old.rol = 'admin' and old.estado = true
       and (new.rol <> 'admin' or new.estado = false)
       and public.cantidad_admins_activos() <= 1 then
      raise exception 'No se puede quitar el último administrador activo del sistema'
        using errcode = '42501';
    end if;
  end if;

  -- El email del perfil sigue siempre al de Auth: no se edita desde la app.
  if new.email is distinct from old.email and not public.es_admin() then
    raise exception 'El email no puede modificarse desde la aplicación'
      using errcode = '42501';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_proteger_usuario on public.usuarios;
create trigger trg_proteger_usuario
  before update on public.usuarios
  for each row execute function public.fn_proteger_usuario();

-- Protección del borrado: nunca borrar al último admin.
create or replace function public.fn_proteger_borrado_usuario()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if old.rol = 'admin' and old.estado = true and public.cantidad_admins_activos() <= 1 then
    raise exception 'No se puede eliminar el último administrador activo del sistema'
      using errcode = '42501';
  end if;
  return old;
end;
$$;

drop trigger if exists trg_proteger_borrado_usuario on public.usuarios;
create trigger trg_proteger_borrado_usuario
  before delete on public.usuarios
  for each row execute function public.fn_proteger_borrado_usuario();

-- ============================================================================
-- 6. AUDITORÍA AUTOMÁTICA DE CAMBIOS DE ROL / ESTADO
-- ============================================================================

create or replace function public.fn_auditar_usuario()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_actor uuid := auth.uid();
  v_email text;
begin
  select email into v_email from public.usuarios where id = v_actor;

  if tg_op = 'INSERT' then
    insert into public.auditoria (actor_id, actor_email, accion, tabla, registro_id, datos)
    values (v_actor, coalesce(v_email,'sistema'), 'usuario_creado', 'usuarios', new.id::text,
            jsonb_build_object('email', new.email, 'rol', new.rol));
    return new;

  elsif tg_op = 'UPDATE' then
    if new.rol is distinct from old.rol or new.estado is distinct from old.estado then
      insert into public.auditoria (actor_id, actor_email, accion, tabla, registro_id, datos)
      values (v_actor, coalesce(v_email,'sistema'), 'usuario_permisos_modificados', 'usuarios', new.id::text,
              jsonb_build_object(
                'email', new.email,
                'rol_anterior', old.rol, 'rol_nuevo', new.rol,
                'estado_anterior', old.estado, 'estado_nuevo', new.estado));
    end if;
    return new;

  else
    insert into public.auditoria (actor_id, actor_email, accion, tabla, registro_id, datos)
    values (v_actor, coalesce(v_email,'sistema'), 'usuario_eliminado', 'usuarios', old.id::text,
            jsonb_build_object('email', old.email, 'rol', old.rol));
    return old;
  end if;
end;
$$;

drop trigger if exists trg_auditar_usuario on public.usuarios;
create trigger trg_auditar_usuario
  after insert or update or delete on public.usuarios
  for each row execute function public.fn_auditar_usuario();

-- ============================================================================
-- 7. RPCs DE ADMINISTRACIÓN
-- ----------------------------------------------------------------------------
-- El panel ya no hace UPDATE directo sobre la columna rol/estado (de hecho no
-- tiene permiso, ver sección 8). Usa estas funciones, que validan todo.
-- ============================================================================

create or replace function public.rpc_cambiar_rol(p_usuario_id uuid, p_nuevo_rol text)
returns public.usuarios language plpgsql security definer set search_path = public as $$
declare
  v_usuario public.usuarios;
begin
  if not public.es_admin() then
    raise exception 'Acción reservada al administrador' using errcode = '42501';
  end if;

  if p_usuario_id = auth.uid() then
    raise exception 'No podés cambiar tu propio rol' using errcode = '42501';
  end if;

  -- Desde la aplicación sólo se puede asignar empleado o cliente.
  -- Crear otro administrador se hace a propósito sólo desde el SQL Editor.
  if p_nuevo_rol not in ('empleado', 'cliente') then
    raise exception 'Rol no permitido desde el panel. Valores válidos: empleado, cliente'
      using errcode = '22023';
  end if;

  select * into v_usuario from public.usuarios where id = p_usuario_id;
  if not found then
    raise exception 'Usuario inexistente' using errcode = 'P0002';
  end if;

  if v_usuario.rol = 'admin' then
    raise exception 'No se puede modificar el rol de un administrador desde el panel'
      using errcode = '42501';
  end if;

  update public.usuarios set rol = p_nuevo_rol::public.rol_usuario
  where id = p_usuario_id
  returning * into v_usuario;

  return v_usuario;
end;
$$;

create or replace function public.rpc_cambiar_estado(p_usuario_id uuid, p_estado boolean)
returns public.usuarios language plpgsql security definer set search_path = public as $$
declare
  v_usuario public.usuarios;
begin
  if not public.es_admin() then
    raise exception 'Acción reservada al administrador' using errcode = '42501';
  end if;

  if p_usuario_id = auth.uid() then
    raise exception 'No podés desactivar tu propia cuenta' using errcode = '42501';
  end if;

  select * into v_usuario from public.usuarios where id = p_usuario_id;
  if not found then
    raise exception 'Usuario inexistente' using errcode = 'P0002';
  end if;

  if v_usuario.rol = 'admin' then
    raise exception 'No se puede desactivar a un administrador desde el panel'
      using errcode = '42501';
  end if;

  update public.usuarios set estado = p_estado
  where id = p_usuario_id
  returning * into v_usuario;

  return v_usuario;
end;
$$;

-- Marca de último acceso (la llama el frontend al iniciar sesión).
create or replace function public.rpc_registrar_acceso()
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return; end if;
  update public.usuarios set ultimo_acceso = now() where id = auth.uid();
end;
$$;

-- ============================================================================
-- 8. PERMISOS DE TABLA  (defensa en profundidad, independiente de RLS)
-- ----------------------------------------------------------------------------
-- Aunque una policy quedara mal escrita, PostgreSQL rechaza la operación por
-- falta de privilegio sobre la columna.
-- ============================================================================

grant usage on schema public to anon, authenticated;

-- usuarios: el navegador NO puede insertar ni borrar perfiles nunca.
revoke all on public.usuarios from anon, authenticated;
grant select on public.usuarios to authenticated;

-- UPDATE limitado A NIVEL DE COLUMNA: rol, estado, id, email y created_at
-- quedan fuera del alcance de cualquier cliente autenticado.
grant update (nombre, apellido, empresa, telefono, direccion, ciudad, provincia)
  on public.usuarios to authenticated;

-- auditoría: sólo lectura (y RLS la limita al admin).
revoke all on public.auditoria from anon, authenticated;
grant select on public.auditoria to authenticated;
revoke all on sequence public.auditoria_id_seq from anon, authenticated;

-- RPCs
revoke all on function public.rpc_cambiar_rol(uuid, text)      from anon, authenticated;
revoke all on function public.rpc_cambiar_estado(uuid, boolean) from anon, authenticated;
revoke all on function public.rpc_registrar_acceso()           from anon, authenticated;
grant execute on function public.rpc_cambiar_rol(uuid, text)      to authenticated;
grant execute on function public.rpc_cambiar_estado(uuid, boolean) to authenticated;
grant execute on function public.rpc_registrar_acceso()           to authenticated;

commit;

-- ============================================================================
-- FIN 01. Continuar con 02_rls_policies.sql
-- ============================================================================
