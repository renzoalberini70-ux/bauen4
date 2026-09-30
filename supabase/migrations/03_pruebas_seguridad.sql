-- ============================================================================
-- BAUEN · ETAPA 1 · Verificación de la seguridad
-- ----------------------------------------------------------------------------
-- Ejecutar consulta por consulta en el SQL Editor. NO modifica datos salvo
-- donde se indica explícitamente.
-- ============================================================================

-- ─────────────────────────────────────────────────────────────────────────────
-- 0) ALTA DEL ADMINISTRADOR PRINCIPAL
--    Se ejecuta UNA sola vez, después de registrar la cuenta desde /signup.
--    Funciona porque en el SQL Editor auth.uid() es null (contexto de servidor).
-- ─────────────────────────────────────────────────────────────────────────────
-- update public.usuarios
--    set rol = 'admin', estado = true
--  where lower(email) = lower('EMAIL_DEL_ADMIN@dominio.com');

-- Además hay que marcarlo en app_metadata para que el rol sobreviva a
-- cualquier recreación del perfil:
-- update auth.users
--    set raw_app_meta_data = coalesce(raw_app_meta_data,'{}'::jsonb) || '{"rol":"admin"}'::jsonb
--  where lower(email) = lower('EMAIL_DEL_ADMIN@dominio.com');

-- Verificar:
select id, email, rol, estado, created_at
from public.usuarios
where rol in ('admin','empleado')
order by rol, created_at;


-- ─────────────────────────────────────────────────────────────────────────────
-- 1) ¿Quedan agujeros de INSERT/DELETE sobre usuarios?
--    Resultado esperado: NINGUNA fila con cmd = INSERT o DELETE.
-- ─────────────────────────────────────────────────────────────────────────────
select schemaname, tablename, policyname, cmd, qual, with_check
from pg_policies
where schemaname = 'public' and tablename = 'usuarios'
order by cmd, policyname;


-- ─────────────────────────────────────────────────────────────────────────────
-- 2) Permisos de columna sobre usuarios.
--    Esperado: authenticated con UPDATE SOLO en nombre, apellido, empresa,
--    telefono, direccion, ciudad, provincia. NUNCA en rol ni estado.
-- ─────────────────────────────────────────────────────────────────────────────
select grantee, privilege_type, column_name
from information_schema.column_privileges
where table_schema = 'public' and table_name = 'usuarios'
  and grantee in ('anon','authenticated')
order by grantee, privilege_type, column_name;

-- Esperado: authenticated SIN insert ni delete a nivel tabla.
select grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and table_name = 'usuarios'
  and grantee in ('anon','authenticated')
order by grantee, privilege_type;


-- ─────────────────────────────────────────────────────────────────────────────
-- 3) RLS activo en todas las tablas. Esperado: rowsecurity = true en todas.
-- ─────────────────────────────────────────────────────────────────────────────
select relname as tabla, relrowsecurity as rls_activo, relforcerowsecurity as rls_forzado
from pg_class
where relnamespace = 'public'::regnamespace
  and relname in ('usuarios','categorias','productos','clientes','pedidos','detalles_pedidos','auditoria')
order by relname;


-- ─────────────────────────────────────────────────────────────────────────────
-- 4) SIMULACIÓN: un CLIENTE intenta hacerse ADMIN.
--    Reemplazá UUID_DEL_CLIENTE por un id real de la tabla usuarios.
--    Esperado: ERROR 42501 (permiso denegado sobre la columna rol).
-- ─────────────────────────────────────────────────────────────────────────────
-- begin;
--   set local role authenticated;
--   set local request.jwt.claims = '{"sub":"UUID_DEL_CLIENTE","role":"authenticated"}';
--   update public.usuarios set rol = 'admin' where id = 'UUID_DEL_CLIENTE';
-- rollback;

--    Y por la vía de la RPC. Esperado: "Acción reservada al administrador".
-- begin;
--   set local role authenticated;
--   set local request.jwt.claims = '{"sub":"UUID_DEL_CLIENTE","role":"authenticated"}';
--   select public.rpc_cambiar_rol('UUID_DEL_CLIENTE', 'empleado');
-- rollback;

--    Y por la vía del INSERT (el agujero viejo). Esperado: permiso denegado.
-- begin;
--   set local role authenticated;
--   set local request.jwt.claims = '{"sub":"UUID_DEL_CLIENTE","role":"authenticated"}';
--   insert into public.usuarios (id, email, rol) values (gen_random_uuid(), 'hack@x.com', 'admin');
-- rollback;


-- ─────────────────────────────────────────────────────────────────────────────
-- 5) SIMULACIÓN: un EMPLEADO intenta ascenderse o ascender a otro.
--    Esperado: error en los tres casos.
-- ─────────────────────────────────────────────────────────────────────────────
-- begin;
--   set local role authenticated;
--   set local request.jwt.claims = '{"sub":"UUID_DEL_EMPLEADO","role":"authenticated"}';
--   update public.usuarios set rol = 'admin' where id = 'UUID_DEL_EMPLEADO';   -- denegado
--   select public.rpc_cambiar_rol('UUID_DE_UN_CLIENTE','empleado');            -- denegado
--   select * from public.usuarios where rol = 'admin';                         -- 0 filas
-- rollback;


-- ─────────────────────────────────────────────────────────────────────────────
-- 6) SIMULACIÓN: usuario desactivado.
--    Esperado: ve su propio perfil pero no puede operar en pedidos/clientes.
-- ─────────────────────────────────────────────────────────────────────────────
-- begin;
--   set local role authenticated;
--   set local request.jwt.claims = '{"sub":"UUID_DESACTIVADO","role":"authenticated"}';
--   select public.es_activo();                 -- false
--   select count(*) from public.clientes;      -- 0
-- rollback;


-- ─────────────────────────────────────────────────────────────────────────────
-- 7) Último administrador protegido.
--    Con un solo admin activo, esperado: ERROR.
-- ─────────────────────────────────────────────────────────────────────────────
-- begin;
--   delete from public.usuarios where rol = 'admin';
-- rollback;


-- ─────────────────────────────────────────────────────────────────────────────
-- 8) Auditoría: últimos cambios de permisos registrados.
-- ─────────────────────────────────────────────────────────────────────────────
select created_at, actor_email, accion, registro_id, datos
from public.auditoria
order by created_at desc
limit 20;
