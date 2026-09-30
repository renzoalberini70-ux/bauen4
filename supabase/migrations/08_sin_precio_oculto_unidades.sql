-- ============================================================================
-- BAUEN · Productos sin precio ocultos + unidades CIENTO / JUEGO / ROLLO
-- ----------------------------------------------------------------------------
-- Ejecutar ENTERO en Supabase Dashboard > SQL Editor, DESPUÉS de la 07.
-- No borra datos. Se puede ejecutar más de una vez.
--
-- 1. Un producto sin precio NO se muestra en el catálogo:
--    · los que hoy no tienen precio se ocultan (quedan en el panel para completar);
--    · al importar una lista, el que viene sin precio se oculta, y si una lista
--      posterior le trae precio, se vuelve a publicar solo.
-- 2. Unidades de venta que aparecen en la lista del proveedor:
--    CIENTO (precio por 100 unidades), JUEGO (JGO) y ROLLO (ROL.).
-- ============================================================================

begin;

-- ============================================================================
-- 1. UNIDADES DE VENTA
-- ============================================================================

alter table public.productos drop constraint if exists productos_unidad_venta_check;
alter table public.productos
  add constraint productos_unidad_venta_check
  check (unidad_venta in ('MIL','CIENTO','UNI','KG','MTS','CAJA','BOLSA','GRUESA','PAR','JUEGO','ROLLO'));

-- ============================================================================
-- 2. OCULTAR LOS PRODUCTOS QUE HOY NO TIENEN PRECIO
-- ============================================================================

update public.productos
   set activo = false,
       requiere_revision = true,
       nota_revision = 'Sin precio: oculto del catálogo hasta que tenga precio'
 where precio is null
   and activo;

-- ============================================================================
-- 3. IMPORTACIÓN: unidades nuevas + ocultar / volver a publicar según precio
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

  for v_fila in select * from public.import_productos_raw where importado_at is null order by id loop
    v_leidas := v_leidas + 1;

    if v_fila.sku is null or btrim(v_fila.sku) = '' or btrim(coalesce(v_fila.nombre,'')) = '' then
      v_descartados := v_descartados + 1;
      continue;
    end if;

    -- Categoría por nombre (se crea si no existe). Nunca se borra ninguna.
    select id into v_categoria from public.categorias
     where lower(nombre) = lower(btrim(coalesce(v_fila.categoria, 'Sin categoría')))
     limit 1;

    if v_categoria is null then
      insert into public.categorias (nombre, slug, descripcion)
      values (btrim(coalesce(v_fila.categoria, 'Sin categoría')),
              public.slugify(coalesce(v_fila.categoria, 'sin-categoria')),
              'Importada desde la lista de precios')
      returning id into v_categoria;
    end if;

    v_precio := public.txt_a_numero(v_fila.precio);
    v_unidad := upper(btrim(coalesce(nullif(v_fila.unidad, ''), 'UNI')));
    if v_unidad not in ('MIL','CIENTO','UNI','KG','MTS','CAJA','BOLSA','GRUESA','PAR','JUEGO','ROLLO') then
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
        0,
        v_precio is not null,                -- sin precio -> oculto hasta revisar
        v_fila.lista_origen,
        public.txt_a_entero(v_fila.pagina_origen),
        public.txt_a_fecha(v_fila.fecha_lista),
        v_precio is null or coalesce(v_fila.unidad_inferida,'') = 'si',
        case
          when v_precio is null then 'Sin precio en la lista de origen'
          when coalesce(v_fila.unidad_inferida,'') = 'si' then 'Unidad de venta o nombre a confirmar (lista sin columna clara)'
          else null
        end,
        btrim(v_fila.sku)
      );
      v_nuevos := v_nuevos + 1;

    else
      -- Precio y datos de origen siempre; el resto sólo si no fue editado a mano.
      update public.productos set
        precio        = v_precio,
        unidad_venta  = case when editado_manual then unidad_venta else v_unidad end,
        lista_origen  = v_fila.lista_origen,
        pagina_origen = public.txt_a_entero(v_fila.pagina_origen),
        fecha_lista   = public.txt_a_fecha(v_fila.fecha_lista),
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
        -- Sin precio -> oculto del catálogo. Si vuelve a tener precio y estaba
        -- oculto SÓLO por no tener precio, se publica de nuevo solo. Un producto
        -- que el admin ocultó a mano sigue oculto.
        activo        = case
                          when v_precio is null then false
                          when not activo and coalesce(nota_revision, '') like 'Sin precio%' then true
                          else activo
                        end,
        requiere_revision = (v_precio is null)
                            or (not editado_manual and coalesce(v_fila.unidad_inferida,'') = 'si'),
        nota_revision = case
                          when v_precio is null then 'Sin precio en la última lista'
                          when not editado_manual and coalesce(v_fila.unidad_inferida,'') = 'si'
                            then 'Unidad de venta o nombre a confirmar (lista sin columna clara)'
                          else null
                        end
        -- imagen, imagenes y destacado NO se tocan nunca
      where id = v_existe.id;
      v_actualizados := v_actualizados + 1;
    end if;
  end loop;

  update public.import_productos_raw set importado_at = now() where importado_at is null;

  -- Productos que ya no figuran en la lista: se ocultan, no se borran.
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

grant execute on function public.rpc_importar_catalogo(text, boolean) to authenticated;

commit;

-- Verificación: debería dar 0.
-- select count(*) from public.productos where activo and precio is null;

-- ============================================================================
-- FIN 08.
-- ============================================================================
