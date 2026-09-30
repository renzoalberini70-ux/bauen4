-- ============================================================================
-- BAUEN · Sin stock + unidades nuevas + importación desde PDF/Excel
-- ----------------------------------------------------------------------------
-- Ejecutar ENTERO en Supabase Dashboard > SQL Editor, DESPUÉS de la 06.
-- No borra datos. Se puede ejecutar más de una vez.
--
-- 1. La tienda deja de manejar stock: los productos se publican y los clientes
--    mandan solicitudes. Confirmar una solicitud ya NO controla ni descuenta
--    stock (antes, con todo el catálogo en 0, confirmar daba "Stock
--    insuficiente"). La columna stock y el historial quedan guardados en la
--    base, sin usarse, para no perder datos.
-- 2. Unidades de venta nuevas que aparecen en la lista del proveedor:
--    CAJA, BOLSA, GRUESA (144 unidades) y PAR.
-- 3. La importación ya no falla entera por una fecha o un número de página mal
--    escrito en el archivo: esos datos se ignoran.
-- 4. El resumen del panel deja de calcular stock y muestra los últimos
--    clientes registrados.
-- ============================================================================

begin;

-- ============================================================================
-- 1. UNIDADES DE VENTA
-- ============================================================================

alter table public.productos drop constraint if exists productos_unidad_venta_check;
alter table public.productos
  add constraint productos_unidad_venta_check
  check (unidad_venta in ('MIL','UNI','KG','MTS','CAJA','BOLSA','GRUESA','PAR'));

-- ============================================================================
-- 2. CONVERSIONES SEGURAS (nunca lanzan error)
-- ============================================================================

create or replace function public.txt_a_fecha(p_texto text)
returns date language plpgsql immutable as $$
begin
  if p_texto is null or btrim(p_texto) = '' then return null; end if;
  begin
    return btrim(p_texto)::date;
  exception when others then
    return null;
  end;
end;
$$;

create or replace function public.txt_a_entero(p_texto text)
returns integer language sql immutable as $$
  select case when btrim(coalesce(p_texto,'')) ~ '^\d{1,9}$' then btrim(p_texto)::integer end;
$$;

grant execute on function public.txt_a_fecha(text)  to authenticated;
grant execute on function public.txt_a_entero(text) to authenticated;

-- ============================================================================
-- 3. IMPORTACIÓN (misma lógica que la 05, con unidades nuevas y casts seguros)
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
    if v_unidad not in ('MIL','UNI','KG','MTS','CAJA','BOLSA','GRUESA','PAR') then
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

-- ============================================================================
-- 4. CAMBIO DE ESTADO DE SOLICITUD, SIN STOCK
-- ============================================================================

create or replace function public.rpc_cambiar_estado_pedido(
  p_pedido_id uuid,
  p_estado text,
  p_notas_internas text default null
)
returns public.pedidos
language plpgsql security definer set search_path = public as $$
declare
  v_pedido public.pedidos;
begin
  if not public.es_staff() then
    raise exception 'Sólo el administrador o un empleado pueden cambiar el estado' using errcode = '42501';
  end if;
  if p_estado not in ('pendiente','confirmado','preparado','en_reparto','entregado','cancelado','rechazado') then
    raise exception 'Estado inválido' using errcode = '22023';
  end if;

  select * into v_pedido from public.pedidos where id = p_pedido_id for update;
  if not found then
    raise exception 'Solicitud inexistente' using errcode = 'P0002';
  end if;

  if p_estado = 'confirmado' and v_pedido.confirmado_at is null then
    update public.pedidos
       set confirmado_por = auth.uid(), confirmado_at = now()
     where id = p_pedido_id;
  end if;

  update public.pedidos
     set estado = p_estado::public.estado_pedido,
         notas_internas = coalesce(p_notas_internas, notas_internas)
   where id = p_pedido_id
   returning * into v_pedido;

  insert into public.auditoria (actor_id, accion, tabla, registro_id, datos)
  values (auth.uid(), 'pedido_estado_cambiado', 'pedidos', p_pedido_id::text,
          jsonb_build_object('numero', v_pedido.numero, 'estado', p_estado));

  return v_pedido;
end;
$$;

grant execute on function public.rpc_cambiar_estado_pedido(uuid, text, text) to authenticated;

-- Las RPC de stock quedan en la base pero nadie puede llamarlas desde la web.
revoke execute on function public.rpc_ajustar_stock(uuid, integer, text) from anon, authenticated, public;
revoke execute on function public.rpc_definir_stock(uuid, integer, text) from anon, authenticated, public;

-- ============================================================================
-- 5. MÉTRICAS DEL PANEL, SIN STOCK
-- ============================================================================

create or replace function public.rpc_metricas_dashboard()
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.es_staff() then
    raise exception 'Acceso restringido' using errcode = '42501';
  end if;

  return jsonb_build_object(
    'productos_total',      (select count(*) from public.productos),
    'productos_activos',    (select count(*) from public.productos where activo),
    'productos_sin_precio', (select count(*) from public.productos where precio is null),
    'productos_revision',   (select count(*) from public.productos where requiere_revision),
    'categorias',           (select count(*) from public.categorias),
    'clientes',             (select count(*) from public.usuarios where rol = 'cliente'),
    'clientes_activos',     (select count(*) from public.usuarios where rol = 'cliente' and estado),
    'empleados',            (select count(*) from public.usuarios where rol = 'empleado'),
    'pedidos_pendientes',   (select count(*) from public.pedidos where estado = 'pendiente'),
    'pedidos_confirmados',  (select count(*) from public.pedidos where estado = 'confirmado'),
    'pedidos_mes',          (select count(*) from public.pedidos where created_at >= date_trunc('month', now())),
    'monto_pendiente',      (select coalesce(sum(total),0) from public.pedidos where estado = 'pendiente'),
    'pedidos_por_estado',   (select coalesce(jsonb_object_agg(estado, n), '{}'::jsonb)
                               from (select estado::text, count(*) as n from public.pedidos group by estado) t),
    'ultimos_pedidos',      (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
                               select p.id, p.numero, p.estado, p.total, p.created_at,
                                      u.email as cliente_email, u.empresa as cliente_empresa
                                 from public.pedidos p
                                 left join public.usuarios u on u.id = p.cliente_id
                                order by p.created_at desc limit 8
                             ) x),
    'ultimos_clientes',     (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
                               select u.id, u.email, u.nombre, u.apellido, u.empresa, u.created_at,
                                      (select count(*) from public.pedidos p where p.cliente_id = u.id) as solicitudes
                                 from public.usuarios u
                                where u.rol = 'cliente'
                                order by u.created_at desc limit 8
                             ) x)
  );
end;
$$;

grant execute on function public.rpc_metricas_dashboard() to authenticated;

commit;

-- ============================================================================
-- FIN 07.
-- ============================================================================
