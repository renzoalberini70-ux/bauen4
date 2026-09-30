-- ============================================================================
-- BAUEN - Esquema de base de datos para Supabase
-- ============================================================================
-- Cómo usar este archivo:
-- 1. Entrá a tu proyecto en https://supabase.com/dashboard
-- 2. Andá a "SQL Editor" > "New query"
-- 3. Pegá TODO este archivo y ejecutalo (Run)
-- 4. Repetí lo mismo, si hace falta, después de leer las notas del final
--    del archivo (creación del primer usuario administrador).
-- ============================================================================

-- Extensión necesaria para generar UUIDs (gen_random_uuid)
create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- Tipos (enums)
-- ----------------------------------------------------------------------------
do $$ begin
  create type public.rol_usuario as enum ('admin', 'empleado', 'cliente');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type public.estado_pedido as enum ('pendiente', 'preparado', 'en_reparto', 'entregado');
exception
  when duplicate_object then null;
end $$;

-- ----------------------------------------------------------------------------
-- Tabla: usuarios (perfil extendido de cada cuenta de auth.users)
-- ----------------------------------------------------------------------------
create table if not exists public.usuarios (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  nombre text,
  apellido text,
  empresa text,
  telefono text,
  direccion text,
  ciudad text,
  provincia text,
  rol public.rol_usuario not null default 'cliente',
  estado boolean not null default true,
  created_at timestamptz not null default now()
);

comment on table public.usuarios is 'Perfil de cada cuenta: clientes, empleados y administrador (mi padre).';

-- ----------------------------------------------------------------------------
-- Tabla: categorias
-- ----------------------------------------------------------------------------
create table if not exists public.categorias (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  descripcion text,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Tabla: productos
-- ----------------------------------------------------------------------------
create table if not exists public.productos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  descripcion text,
  categoria_id uuid references public.categorias(id) on delete set null,
  precio numeric(12,2) not null default 0,
  stock integer not null default 0,
  codigo_producto text,
  proveedor text,
  imagen text,
  created_at timestamptz not null default now()
);

create index if not exists idx_productos_categoria on public.productos(categoria_id);

-- ----------------------------------------------------------------------------
-- Tabla: clientes (ficha comercial / CRM, la maneja admin y empleados)
-- ----------------------------------------------------------------------------
create table if not exists public.clientes (
  id uuid primary key default gen_random_uuid(),
  nombre_empresa text not null,
  contacto text not null,
  email text not null,
  telefono text,
  direccion text,
  ciudad text,
  provincia text,
  limite_credito numeric(12,2) not null default 0,
  saldo_actual numeric(12,2) not null default 0,
  estado boolean not null default true,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Tabla: pedidos
-- ----------------------------------------------------------------------------
create table if not exists public.pedidos (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references public.usuarios(id) on delete cascade,
  empleado_asignado_id uuid references public.usuarios(id) on delete set null,
  estado public.estado_pedido not null default 'pendiente',
  total numeric(12,2) not null default 0,
  fecha_entrega_estimada date,
  notas text,
  created_at timestamptz not null default now()
);

create index if not exists idx_pedidos_cliente on public.pedidos(cliente_id);
create index if not exists idx_pedidos_empleado on public.pedidos(empleado_asignado_id);

-- ----------------------------------------------------------------------------
-- Tabla: detalles_pedidos
-- ----------------------------------------------------------------------------
create table if not exists public.detalles_pedidos (
  id uuid primary key default gen_random_uuid(),
  pedido_id uuid not null references public.pedidos(id) on delete cascade,
  producto_id uuid references public.productos(id) on delete set null,
  cantidad integer not null default 1,
  precio_unitario numeric(12,2) not null default 0,
  subtotal numeric(12,2) not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_detalles_pedido on public.detalles_pedidos(pedido_id);

-- ============================================================================
-- Funciones auxiliares para políticas de seguridad (RLS)
-- ============================================================================
create or replace function public.rol_actual()
returns public.rol_usuario
language sql
stable
security definer
set search_path = public
as $$
  select rol from public.usuarios where id = auth.uid();
$$;

create or replace function public.es_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select rol from public.usuarios where id = auth.uid()) = 'admin', false);
$$;

create or replace function public.es_empleado()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select rol from public.usuarios where id = auth.uid()) = 'empleado', false);
$$;

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.usuarios enable row level security;
alter table public.categorias enable row level security;
alter table public.productos enable row level security;
alter table public.clientes enable row level security;
alter table public.pedidos enable row level security;
alter table public.detalles_pedidos enable row level security;

-- ---------------- usuarios ----------------
drop policy if exists "usuarios_select" on public.usuarios;
create policy "usuarios_select" on public.usuarios
  for select
  using (
    auth.uid() = id
    or public.es_admin()
    or public.es_empleado()
  );

drop policy if exists "usuarios_insert_propio" on public.usuarios;
create policy "usuarios_insert_propio" on public.usuarios
  for insert
  with check (auth.uid() = id);

drop policy if exists "usuarios_update" on public.usuarios;
create policy "usuarios_update" on public.usuarios
  for update
  using (auth.uid() = id or public.es_admin())
  with check (auth.uid() = id or public.es_admin());

drop policy if exists "usuarios_delete_admin" on public.usuarios;
create policy "usuarios_delete_admin" on public.usuarios
  for delete
  using (public.es_admin());

-- ---------------- categorias ----------------
drop policy if exists "categorias_select_publico" on public.categorias;
create policy "categorias_select_publico" on public.categorias
  for select
  using (true);

drop policy if exists "categorias_write_admin" on public.categorias;
create policy "categorias_write_admin" on public.categorias
  for all
  using (public.es_admin())
  with check (public.es_admin());

-- ---------------- productos ----------------
drop policy if exists "productos_select_publico" on public.productos;
create policy "productos_select_publico" on public.productos
  for select
  using (true);

drop policy if exists "productos_write_admin" on public.productos;
create policy "productos_write_admin" on public.productos
  for all
  using (public.es_admin())
  with check (public.es_admin());

-- ---------------- clientes (CRM) ----------------
drop policy if exists "clientes_all_admin_empleado" on public.clientes;
create policy "clientes_all_admin_empleado" on public.clientes
  for all
  using (public.es_admin() or public.es_empleado())
  with check (public.es_admin() or public.es_empleado());

-- ---------------- pedidos ----------------
drop policy if exists "pedidos_select" on public.pedidos;
create policy "pedidos_select" on public.pedidos
  for select
  using (
    cliente_id = auth.uid()
    or empleado_asignado_id = auth.uid()
    or public.es_admin()
  );

drop policy if exists "pedidos_insert_cliente" on public.pedidos;
create policy "pedidos_insert_cliente" on public.pedidos
  for insert
  with check (cliente_id = auth.uid() or public.es_admin());

drop policy if exists "pedidos_update" on public.pedidos;
create policy "pedidos_update" on public.pedidos
  for update
  using (public.es_admin() or empleado_asignado_id = auth.uid())
  with check (public.es_admin() or empleado_asignado_id = auth.uid());

-- ---------------- detalles_pedidos ----------------
drop policy if exists "detalles_select" on public.detalles_pedidos;
create policy "detalles_select" on public.detalles_pedidos
  for select
  using (
    exists (
      select 1 from public.pedidos p
      where p.id = pedido_id
        and (p.cliente_id = auth.uid() or p.empleado_asignado_id = auth.uid() or public.es_admin())
    )
  );

drop policy if exists "detalles_insert_cliente" on public.detalles_pedidos;
create policy "detalles_insert_cliente" on public.detalles_pedidos
  for insert
  with check (
    exists (
      select 1 from public.pedidos p
      where p.id = pedido_id
        and (p.cliente_id = auth.uid() or public.es_admin())
    )
  );

-- ============================================================================
-- Permisos de acceso a las tablas (RLS decide QUÉ filas, esto habilita el
-- acceso a la tabla en sí; sin esto, PostgREST devuelve error de permisos
-- aunque las políticas de RLS estén bien configuradas).
-- ============================================================================
grant usage on schema public to anon, authenticated;

grant select on public.categorias to anon, authenticated;
grant insert, update, delete on public.categorias to authenticated;

grant select on public.productos to anon, authenticated;
grant insert, update, delete on public.productos to authenticated;

grant select, insert, update, delete on public.usuarios to authenticated;
grant select, insert, update, delete on public.clientes to authenticated;
grant select, insert, update, delete on public.pedidos to authenticated;
grant select, insert, update, delete on public.detalles_pedidos to authenticated;

-- ============================================================================
-- NOTAS IMPORTANTES (leer antes de usar la web)
-- ============================================================================
-- 1) Confirmación de email:
--    Por defecto Supabase pide confirmar el email antes de poder iniciar
--    sesión. Para que el registro de clientes funcione "al toque" (como en
--    el diseño original), andá a:
--      Authentication > Providers > Email > desactivá "Confirm email"
--    (o si preferís mantenerlo activo, avisale al cliente que revise su
--    casilla de correo antes de loguearse).
--
-- 2) Creación del primer administrador (tu papá):
--    a) Registrate normalmente desde la web en /signup con el email de tu
--       papá (va a quedar creado con rol "cliente").
--    b) Volvé al SQL Editor de Supabase y ejecutá:
--
--       update public.usuarios set rol = 'admin' where email = 'EMAIL_DE_TU_PAPA';
--
--    c) Volvé a iniciar sesión con esa cuenta: ahora va a entrar directo al
--       panel de administración.
--
-- 3) Alta de empleados:
--    Los empleados también se registran desde /signup (quedan como
--    "cliente") y después el administrador les cambia el rol a "empleado"
--    desde el panel Admin > Usuarios.
-- ============================================================================
