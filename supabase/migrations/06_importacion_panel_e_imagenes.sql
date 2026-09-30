-- ============================================================================
-- BAUEN · Importación desde el panel + imágenes de productos
-- ----------------------------------------------------------------------------
-- Ejecutar ENTERO en Supabase Dashboard > SQL Editor, DESPUÉS de la 05.
-- No borra datos. Se puede ejecutar más de una vez sin problema.
-- ============================================================================

begin;

-- ============================================================================
-- 1. VISTA PREVIA DE IMPORTACIÓN: que respete los permisos de quien consulta
-- ----------------------------------------------------------------------------
-- En Postgres una vista se ejecuta, por defecto, con los permisos de su dueño
-- (postgres), así que se saltea el RLS de import_productos_raw. Y Supabase le
-- da SELECT a anon/authenticated sobre toda vista nueva del esquema public.
-- Resultado: cualquiera con la anon key podía leer la lista cargada en staging
-- antes de publicarla. Con security_invoker la vista aplica el RLS de las
-- tablas de abajo: sólo el admin ve filas.
-- ============================================================================

alter view public.vista_previa_importacion set (security_invoker = true);

revoke all on public.vista_previa_importacion from anon;
grant select on public.vista_previa_importacion to authenticated;

-- La pantalla de importación inserta filas en staging desde el navegador:
-- la secuencia del id tiene que poder usarse (el RLS sigue exigiendo admin).
grant usage, select on sequence public.import_productos_raw_id_seq to authenticated;

commit;

-- ============================================================================
-- 2. BUCKET DE IMÁGENES DE PRODUCTOS
-- ----------------------------------------------------------------------------
-- Reemplaza el paso manual "Storage > New bucket" de la migración 05.
-- Si el bucket ya existe (creado a mano), no se toca.
-- Las políticas de acceso (lectura pública, subida sólo staff, borrado sólo
-- admin) ya las crea la migración 05.
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'productos', 'productos', true,
  5 * 1024 * 1024,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

-- Verificación:
-- select id, public, file_size_limit from storage.buckets where id = 'productos';
-- select policyname from pg_policies where tablename = 'objects' and policyname like 'productos_imagenes%';

-- ============================================================================
-- FIN 06.
-- ============================================================================
