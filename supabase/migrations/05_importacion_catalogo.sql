-- ============================================================================
-- BAUEN · ETAPA 4 · Importación del catálogo (staging + merge no destructivo)
-- ----------------------------------------------------------------------------
-- Ejecutar DESPUÉS de 04_catalogo_stock_pedidos.sql.
--
-- Flujo de una importación (mensual o inicial):
--   1. Correr tools/catalogo/extraer_catalogo.py sobre el PDF nuevo.
--   2. Subir productos_importacion.csv a la tabla import_productos_raw
--      (Dashboard > Table Editor > import_productos_raw > Import data from CSV).
--   3. Revisar con: select * from public.vista_previa_importacion;
--   4. Ejecutar: select public.rpc_importar_catalogo('Lista agosto 2026');
--
-- El merge es POR SKU y NO destruye:
--   · stock ni movimientos de stock
--   · imágenes cargadas desde el panel
--   · pedidos históricos (tienen snapshot propio)
--   · campos editados a mano (si editado_manual = true, no se pisan nombre,
--     descripción ni imagen; el precio sí se actualiza, que es el objetivo)
-- Los productos que dejan de aparecer en la lista NO se borran: se marcan
-- inactivos, así los pedidos viejos siguen teniendo sentido.
-- ============================================================================

begin;

-- ============================================================================
-- 1. TABLA DE STAGING (todo texto: primero entra, después se valida)
-- ============================================================================

create table if not exists public.import_productos_raw (
  id              bigserial primary key,
  sku             text,
  nombre          text,
  precio          text,
  unidad          text,
  terminacion     text,
  medida          text,
  empaque         text,
  articulo        text,
  categoria       text,
  subcategoria    text,
  lista_origen    text,
  fecha_lista     text,
  pagina_origen   text,
  unidad_inferida text,
  columnas_crudas text,
  importado_at    timestamptz
);

create index if not exists idx_import_raw_sku on public.import_productos_raw(sku);

-- ============================================================================
-- 2. REGISTRO DE IMPORTACIONES
-- ============================================================================

create table if not exists public.importaciones (
  id              bigserial primary key,
  etiqueta        text not null,
  filas_leidas    integer not null default 0,
  productos_nuevos integer not null default 0,
  productos_actualizados integer not null default 0,
  productos_desactivados integer not null default 0,
  filas_descartadas integer not null default 0,
  detalle         jsonb,
  usuario_id      uuid references public.usuarios(id) on delete set null,
  created_at      timestamptz not null default now()
);

-- ============================================================================
-- 3. HELPERS
-- ============================================================================

create or replace function public.txt_a_numero(p_texto text)
returns numeric language plpgsql immutable as $$
declare v numeric;
begin
  if p_texto is null or btrim(p_texto) = '' then return null; end if;
  begin
    v := btrim(replace(p_texto, ',', '.'))::numeric;
  exception when others then
    return null;
  end;
  return case when v <= 0 then null else v end;
end;
$$;

create or replace function public.slugify(p_texto text)
returns text language sql immutable as $$
  select trim(both '-' from regexp_replace(lower(public.f_unaccent(coalesce(p_texto,''))), '[^a-z0-9]+', '-', 'g'));
$$;

-- ============================================================================
-- 4. VISTA PREVIA: qué pasaría si importáramos ahora
-- ============================================================================

create or replace view public.vista_previa_importacion as
select r.sku,
       r.nombre,
       r.precio,
       r.unidad,
       r.lista_origen,
       r.pagina_origen,
       case
         when r.sku is null or btrim(r.sku) = '' then 'DESCARTAR: sin SKU'
         when p.id is null then 'ALTA: producto nuevo'
         when p.precio is distinct from public.txt_a_numero(r.precio) then
           'ACTUALIZA PRECIO: ' || coalesce(p.precio::text,'sin precio') || ' -> ' ||
           coalesce(public.txt_a_numero(r.precio)::text,'sin precio')
         else 'SIN CAMBIOS'
       end as accion,
       p.stock as stock_actual,
       p.editado_manual
  from public.import_productos_raw r
  left join public.productos p on lower(p.sku) = lower(btrim(r.sku));

-- ============================================================================
-- 5. IMPORTACIÓN
-- ============================================================================

create or replace function public.rpc_importar_catalogo(
  p_etiqueta text,
  p_desactivar_faltantes boolean default false
)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_fila        record;
  v_categoria   uuid;
  v_precio      numeric;
  v_unidad      text;
  v_nuevos      integer := 0;
  v_actualizados integer := 0;
  v_descartados integer := 0;
  v_desactivados integer := 0;
  v_leidas      integer := 0;
  v_existe      public.productos;
begin
  if not public.es_admin() and not public.es_contexto_servidor() then
    raise exception 'Sólo el administrador puede importar el catálogo' using errcode = '42501';
  end if;

  for v_fila in select * from public.import_productos_raw where importado_at is null loop
    v_leidas := v_leidas + 1;

    if v_fila.sku is null or btrim(v_fila.sku) = '' or btrim(coalesce(v_fila.nombre,'')) = '' then
      v_descartados := v_descartados + 1;
      continue;
    end if;

    -- Categoría por nombre (se crea si no existe). Nunca se borra ninguna.
    select id into v_categoria from public.categorias
     where lower(nombre) = lower(btrim(coalesce(v_fila.categoria, 'Sin categoría')));

    if v_categoria is null then
      insert into public.categorias (nombre, slug, descripcion)
      values (btrim(coalesce(v_fila.categoria, 'Sin categoría')),
              public.slugify(coalesce(v_fila.categoria, 'sin-categoria')),
              'Importada desde la lista de precios')
      returning id into v_categoria;
    end if;

    v_precio := public.txt_a_numero(v_fila.precio);
    v_unidad := upper(btrim(coalesce(nullif(v_fila.unidad, ''), 'UNI')));
    if v_unidad not in ('MIL','UNI','KG','MTS') then
      v_unidad := 'UNI';
    end if;

    select * into v_existe from public.productos where lower(sku) = lower(btrim(v_fila.sku));

    if not found then
      insert into public.productos (
        sku, nombre, descripcion, categoria_id, subcategoria, precio, unidad_venta,
        terminacion, medida, empaque, articulo, stock, activo,
        lista_origen, pagina_origen, fecha_lista,
        requiere_revision, nota_revision, codigo_producto
      ) values (
        btrim(v_fila.sku), btrim(v_fila.nombre), null, v_categoria,
        nullif(btrim(coalesce(v_fila.subcategoria,'')), ''),
        v_precio, v_unidad,
        nullif(btrim(coalesce(v_fila.terminacion,'')), ''),
        nullif(btrim(coalesce(v_fila.medida,'')), ''),
        public.txt_a_numero(v_fila.empaque),
        nullif(btrim(coalesce(v_fila.articulo,'')), ''),
        0,                                   -- el PDF no trae stock: arranca en 0
        v_precio is not null,                -- sin precio -> inactivo hasta revisar
        v_fila.lista_origen,
        nullif(btrim(coalesce(v_fila.pagina_origen,'')), '')::integer,
        nullif(btrim(coalesce(v_fila.fecha_lista,'')), '')::date,
        v_precio is null or coalesce(v_fila.unidad_inferida,'') = 'si',
        case
          when v_precio is null then 'Sin precio en la lista de origen'
          when coalesce(v_fila.unidad_inferida,'') = 'si' then 'Unidad de venta inferida (la lista no la declara)'
          else null
        end,
        btrim(v_fila.sku)
      );
      v_nuevos := v_nuevos + 1;

    else
      -- Actualización conservadora: precio y datos de origen siempre; el resto
      -- sólo si el producto no fue editado a mano desde el panel.
      update public.productos set
        precio        = v_precio,
        unidad_venta  = v_unidad,
        lista_origen  = v_fila.lista_origen,
        pagina_origen = nullif(btrim(coalesce(v_fila.pagina_origen,'')), '')::integer,
        fecha_lista   = nullif(btrim(coalesce(v_fila.fecha_lista,'')), '')::date,
        nombre        = case when editado_manual then nombre else btrim(v_fila.nombre) end,
        terminacion   = case when editado_manual then terminacion
                             else nullif(btrim(coalesce(v_fila.terminacion,'')), '') end,
        medida        = case when editado_manual then medida
                             else nullif(btrim(coalesce(v_fila.medida,'')), '') end,
        empaque       = case when editado_manual then empaque
                             else public.txt_a_numero(v_fila.empaque) end,
        articulo      = case when editado_manual then articulo
                             else nullif(btrim(coalesce(v_fila.articulo,'')), '') end,
        subcategoria  = case when editado_manual then subcategoria
                             else nullif(btrim(coalesce(v_fila.subcategoria,'')), '') end,
        categoria_id  = coalesce(categoria_id, v_categoria),
        requiere_revision = (v_precio is null),
        nota_revision = case when v_precio is null then 'Sin precio en la última lista' else null end
        -- stock, imagen, imagenes, stock_minimo y destacado NO se tocan nunca
      where id = v_existe.id;
      v_actualizados := v_actualizados + 1;
    end if;
  end loop;

  update public.import_productos_raw set importado_at = now() where importado_at is null;

  -- Productos que ya no figuran en la lista: se desactivan, no se borran.
  if p_desactivar_faltantes then
    update public.productos p
       set activo = false,
           nota_revision = 'No figura en la última lista importada'
     where p.activo
       and p.lista_origen is not null
       and not exists (
         select 1 from public.import_productos_raw r
          where lower(btrim(r.sku)) = lower(p.sku)
       );
    get diagnostics v_desactivados = row_count;
  end if;

  insert into public.importaciones (
    etiqueta, filas_leidas, productos_nuevos, productos_actualizados,
    productos_desactivados, filas_descartadas, usuario_id
  ) values (
    p_etiqueta, v_leidas, v_nuevos, v_actualizados, v_desactivados, v_descartados, auth.uid()
  );

  insert into public.auditoria (actor_id, accion, tabla, registro_id, datos)
  values (auth.uid(), 'catalogo_importado', 'productos', null,
          jsonb_build_object('etiqueta', p_etiqueta, 'nuevos', v_nuevos,
                             'actualizados', v_actualizados, 'descartados', v_descartados));

  return jsonb_build_object(
    'etiqueta', p_etiqueta,
    'filas_leidas', v_leidas,
    'productos_nuevos', v_nuevos,
    'productos_actualizados', v_actualizados,
    'productos_desactivados', v_desactivados,
    'filas_descartadas', v_descartados
  );
end;
$$;

-- Limpieza del staging una vez que la importación quedó conforme.
create or replace function public.rpc_limpiar_staging()
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.es_admin() and not public.es_contexto_servidor() then
    raise exception 'Acción reservada al administrador' using errcode = '42501';
  end if;
  -- "where true": Supabase rechaza los DELETE sin WHERE (extensión safeupdate).
  delete from public.import_productos_raw where true;
end;
$$;

-- ============================================================================
-- 6. PERMISOS: el staging es exclusivo del administrador
-- ============================================================================

alter table public.import_productos_raw enable row level security;
alter table public.importaciones enable row level security;

drop policy if exists "import_raw_admin" on public.import_productos_raw;
create policy "import_raw_admin" on public.import_productos_raw
  for all using (public.es_admin()) with check (public.es_admin());

drop policy if exists "importaciones_select_admin" on public.importaciones;
create policy "importaciones_select_admin" on public.importaciones
  for select using (public.es_admin());

revoke all on public.import_productos_raw from anon, authenticated;
grant select, insert, update, delete on public.import_productos_raw to authenticated;
revoke all on public.importaciones from anon, authenticated;
grant select on public.importaciones to authenticated;

grant execute on function public.rpc_importar_catalogo(text, boolean) to authenticated;
grant execute on function public.rpc_limpiar_staging() to authenticated;
grant execute on function public.txt_a_numero(text) to authenticated;
grant execute on function public.slugify(text) to authenticated;

commit;

-- ============================================================================
-- 7. STORAGE: imágenes de productos
-- ----------------------------------------------------------------------------
-- El bucket se crea desde el Dashboard (Storage > New bucket, nombre
-- "productos", marcado como PUBLIC). Después, ejecutar este bloque para que
-- sólo el staff pueda subir y borrar.
-- ============================================================================

do $$ begin
  -- Lectura pública de las imágenes del catálogo.
  begin
    create policy "productos_imagenes_lectura" on storage.objects
      for select using (bucket_id = 'productos');
  exception when duplicate_object then null; end;

  begin
    create policy "productos_imagenes_alta" on storage.objects
      for insert with check (bucket_id = 'productos' and public.es_staff());
  exception when duplicate_object then null; end;

  begin
    create policy "productos_imagenes_update" on storage.objects
      for update using (bucket_id = 'productos' and public.es_staff());
  exception when duplicate_object then null; end;

  begin
    create policy "productos_imagenes_borrado" on storage.objects
      for delete using (bucket_id = 'productos' and public.es_admin());
  exception when duplicate_object then null; end;
end $$;

-- ============================================================================
-- FIN 05.
-- ============================================================================
