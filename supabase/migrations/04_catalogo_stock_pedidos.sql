-- ============================================================================
-- BAUEN · ETAPA 3/4/5 · Catálogo, stock y solicitudes (cotizaciones)
-- ----------------------------------------------------------------------------
-- Ejecutar ENTERO en Supabase Dashboard > SQL Editor, DESPUÉS de las
-- migraciones 01 y 02.
--
-- No borra datos. Agrega columnas, tablas, índices, funciones y políticas.
-- Los productos, pedidos y usuarios que ya existan se conservan intactos.
-- ============================================================================

-- Los valores nuevos de un enum deben agregarse FUERA de la transacción:
-- PostgreSQL no permite usarlos en la misma transacción en la que se crean.
alter type public.estado_pedido add value if not exists 'confirmado' before 'preparado';
alter type public.estado_pedido add value if not exists 'cancelado';
alter type public.estado_pedido add value if not exists 'rechazado';

begin;

create extension if not exists pg_trgm;
create extension if not exists unaccent;

-- ============================================================================
-- 1. CATEGORÍAS: jerarquía (lista -> sección -> familia)
-- ============================================================================

alter table public.categorias add column if not exists slug        text;
alter table public.categorias add column if not exists parent_id   uuid references public.categorias(id) on delete set null;
alter table public.categorias add column if not exists orden       integer not null default 0;
alter table public.categorias add column if not exists activo      boolean not null default true;
alter table public.categorias add column if not exists updated_at  timestamptz not null default now();

create index if not exists idx_categorias_parent on public.categorias(parent_id);
create index if not exists idx_categorias_activo on public.categorias(activo);

-- ============================================================================
-- 2. PRODUCTOS: campos reales del catálogo BAUEN
-- ----------------------------------------------------------------------------
-- Decisiones tomadas a partir del PDF:
--   · sku  = el código de 6 dígitos. Es el identificador de negocio y la clave
--            de las importaciones mensuales.
--   · precio ahora ADMITE NULL: "sin precio en el PDF" no es lo mismo que
--            "precio cero". Los productos sin precio se muestran como
--            "Consultar precio" y no se pueden solicitar.
--   · unidad_venta es obligatoria a nivel de negocio (MIL/UNI/KG/MTS): el
--            precio de un tornillo es por MIL, no por unidad.
-- ============================================================================

alter table public.productos add column if not exists sku             text;
alter table public.productos add column if not exists unidad_venta    text not null default 'UNI';
alter table public.productos add column if not exists terminacion     text;
alter table public.productos add column if not exists medida          text;
alter table public.productos add column if not exists empaque         numeric(10,2);
alter table public.productos add column if not exists articulo        text;
alter table public.productos add column if not exists subcategoria    text;
alter table public.productos add column if not exists activo          boolean not null default true;
alter table public.productos add column if not exists destacado       boolean not null default false;
alter table public.productos add column if not exists stock_minimo    integer not null default 0;
alter table public.productos add column if not exists imagenes        jsonb not null default '[]'::jsonb;
alter table public.productos add column if not exists lista_origen    text;
alter table public.productos add column if not exists pagina_origen   integer;
alter table public.productos add column if not exists fecha_lista     date;
alter table public.productos add column if not exists requiere_revision boolean not null default false;
alter table public.productos add column if not exists nota_revision   text;
alter table public.productos add column if not exists editado_manual  boolean not null default false;
alter table public.productos add column if not exists updated_at      timestamptz not null default now();

-- Precio nullable: "consultar precio". No se toca ningún valor existente.
alter table public.productos alter column precio drop not null;
alter table public.productos alter column precio drop default;
alter table public.productos alter column precio type numeric(14,3);

-- Unidad de venta acotada a los valores que aparecen en el catálogo.
do $$ begin
  alter table public.productos
    add constraint productos_unidad_venta_check
    check (unidad_venta in ('MIL','UNI','KG','MTS'));
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.productos add constraint productos_stock_no_negativo check (stock >= 0);
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.productos add constraint productos_precio_no_negativo check (precio is null or precio >= 0);
exception when duplicate_object then null; end $$;

-- Migración suave del código viejo al SKU nuevo.
update public.productos set sku = codigo_producto
 where sku is null and codigo_producto is not null and codigo_producto <> '';

update public.productos set sku = 'TMP-' || left(id::text, 8)
 where sku is null or sku = '';

-- El SKU es único: es lo que permite reimportar la lista del mes sin duplicar.
create unique index if not exists idx_productos_sku on public.productos(lower(sku));

create index if not exists idx_productos_activo      on public.productos(activo);
create index if not exists idx_productos_categoria2  on public.productos(categoria_id);
create index if not exists idx_productos_unidad      on public.productos(unidad_venta);
create index if not exists idx_productos_terminacion on public.productos(terminacion);
create index if not exists idx_productos_precio      on public.productos(precio);
create index if not exists idx_productos_stock_bajo  on public.productos(stock) where stock <= 5;

-- ── Búsqueda ────────────────────────────────────────────────────────────────
-- Full text en español + trigramas. unaccent envuelto en una función IMMUTABLE
-- porque la de la extensión es STABLE y no sirve para columnas generadas.
create or replace function public.f_unaccent(texto text)
returns text language sql immutable strict parallel safe as $$
  select public.unaccent('public.unaccent', texto);
$$;

alter table public.productos drop column if exists busqueda;
alter table public.productos
  add column busqueda tsvector generated always as (
    setweight(to_tsvector('simple', coalesce(public.f_unaccent(sku), '')), 'A') ||
    setweight(to_tsvector('spanish', coalesce(public.f_unaccent(nombre), '')), 'B') ||
    setweight(to_tsvector('spanish', coalesce(public.f_unaccent(descripcion), '')), 'C') ||
    setweight(to_tsvector('simple', coalesce(public.f_unaccent(terminacion), '') || ' ' ||
                                     coalesce(public.f_unaccent(medida), '') || ' ' ||
                                     coalesce(public.f_unaccent(subcategoria), '')), 'D')
  ) stored;

create index if not exists idx_productos_busqueda on public.productos using gin(busqueda);
create index if not exists idx_productos_nombre_trgm on public.productos using gin(nombre gin_trgm_ops);
create index if not exists idx_productos_sku_trgm on public.productos using gin(sku gin_trgm_ops);

-- updated_at automático
create or replace function public.fn_touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_touch_productos on public.productos;
create trigger trg_touch_productos before update on public.productos
  for each row execute function public.fn_touch_updated_at();

drop trigger if exists trg_touch_categorias on public.categorias;
create trigger trg_touch_categorias before update on public.categorias
  for each row execute function public.fn_touch_updated_at();

-- ============================================================================
-- 3. MOVIMIENTOS DE STOCK (trazabilidad completa)
-- ============================================================================

create table if not exists public.movimientos_stock (
  id           bigserial primary key,
  producto_id  uuid not null references public.productos(id) on delete cascade,
  delta        integer not null,
  stock_previo integer not null,
  stock_nuevo  integer not null,
  motivo       text not null,
  pedido_id    uuid references public.pedidos(id) on delete set null,
  usuario_id   uuid references public.usuarios(id) on delete set null,
  created_at   timestamptz not null default now()
);

create index if not exists idx_mov_stock_producto on public.movimientos_stock(producto_id, created_at desc);
create index if not exists idx_mov_stock_fecha    on public.movimientos_stock(created_at desc);

-- ============================================================================
-- 4. PEDIDOS = SOLICITUDES / COTIZACIONES
-- ----------------------------------------------------------------------------
-- El estado nuevo 'confirmado' es el que descuenta stock. Crear la solicitud
-- NO descuenta nada, tal como se definió.
-- ============================================================================

-- (los valores nuevos del enum se agregan al inicio del archivo, fuera de la transacción)

create sequence if not exists public.pedidos_numero_seq start 1000;

alter table public.pedidos add column if not exists numero        integer;
alter table public.pedidos add column if not exists subtotal      numeric(14,3) not null default 0;
alter table public.pedidos add column if not exists confirmado_por uuid references public.usuarios(id) on delete set null;
alter table public.pedidos add column if not exists confirmado_at timestamptz;
alter table public.pedidos add column if not exists stock_descontado boolean not null default false;
alter table public.pedidos add column if not exists notas_internas text;
alter table public.pedidos add column if not exists updated_at    timestamptz not null default now();

update public.pedidos set numero = nextval('public.pedidos_numero_seq') where numero is null;
alter table public.pedidos alter column numero set default nextval('public.pedidos_numero_seq');
create unique index if not exists idx_pedidos_numero on public.pedidos(numero);
create index if not exists idx_pedidos_estado on public.pedidos(estado, created_at desc);

drop trigger if exists trg_touch_pedidos on public.pedidos;
create trigger trg_touch_pedidos before update on public.pedidos
  for each row execute function public.fn_touch_updated_at();

-- Snapshots históricos: el pedido conserva lo que se pidió aunque el producto
-- cambie de precio, de nombre o se elimine.
alter table public.detalles_pedidos add column if not exists sku_snapshot    text;
alter table public.detalles_pedidos add column if not exists nombre_snapshot text;
alter table public.detalles_pedidos add column if not exists unidad_snapshot text;
alter table public.detalles_pedidos add column if not exists medida_snapshot text;

create index if not exists idx_detalles_pedido on public.detalles_pedidos(pedido_id);

-- ============================================================================
-- 5. RPC: BÚSQUEDA DEL CATÁLOGO (paginada, filtrada, server-side)
-- ----------------------------------------------------------------------------
-- El navegador NUNCA trae los 2.800 productos. Pide 24 por página y esta
-- función resuelve búsqueda, filtros, orden y total en una sola consulta.
-- Es pública (SECURITY INVOKER) y respeta RLS: sólo devuelve lo que la policy
-- de productos permite ver.
-- ============================================================================

create or replace function public.rpc_buscar_productos(
  p_busqueda      text default null,
  p_categoria_id  uuid default null,
  p_subcategoria  text default null,
  p_unidad        text default null,
  p_terminacion   text default null,
  p_precio_min    numeric default null,
  p_precio_max    numeric default null,
  p_solo_con_precio boolean default false,
  p_solo_con_stock  boolean default false,
  p_incluir_inactivos boolean default false,
  p_orden         text default 'relevancia',
  p_pagina        integer default 1,
  p_por_pagina    integer default 24
)
returns jsonb
language plpgsql
stable
as $$
declare
  v_offset    integer;
  v_limite    integer;
  v_termino   text;
  v_query     tsquery;
  v_total     integer;
  v_items     jsonb;
  v_es_sku    boolean;
begin
  v_limite := least(greatest(coalesce(p_por_pagina, 24), 1), 60);
  v_offset := (greatest(coalesce(p_pagina, 1), 1) - 1) * v_limite;
  v_termino := nullif(btrim(coalesce(p_busqueda, '')), '');
  v_es_sku  := v_termino is not null and v_termino ~ '^\d{4,}$';

  if v_termino is not null then
    v_query := websearch_to_tsquery('spanish', public.f_unaccent(v_termino));
  end if;

  with base as (
    select p.*,
           c.nombre as categoria_nombre,
           case
             when v_termino is null then 0
             when lower(p.sku) = lower(v_termino) then 1000            -- SKU exacto primero
             when p.sku ilike v_termino || '%' then 500
             when v_query is not null and p.busqueda @@ v_query then 100 + ts_rank(p.busqueda, v_query)
             else similarity(p.nombre, v_termino)
           end as relevancia
      from public.productos p
      left join public.categorias c on c.id = p.categoria_id
     where (p_incluir_inactivos or p.activo = true)
       and (p_categoria_id is null or p.categoria_id = p_categoria_id)
       and (p_subcategoria is null or p.subcategoria = p_subcategoria)
       and (p_unidad is null or p.unidad_venta = p_unidad)
       and (p_terminacion is null or p.terminacion = p_terminacion)
       and (p_precio_min is null or p.precio >= p_precio_min)
       and (p_precio_max is null or p.precio <= p_precio_max)
       and (not p_solo_con_precio or p.precio is not null)
       and (not p_solo_con_stock or p.stock > 0)
       and (
         v_termino is null
         or (v_es_sku and p.sku ilike v_termino || '%')
         or (v_query is not null and p.busqueda @@ v_query)
         or p.nombre ilike '%' || v_termino || '%'
         or p.sku ilike '%' || v_termino || '%'
       )
  ),
  contados as (select count(*)::int as total from base),
  pagina as (
    select * from base
     order by
       case when p_orden = 'relevancia' then relevancia end desc nulls last,
       case when p_orden = 'precio_asc'  then precio end asc  nulls last,
       case when p_orden = 'precio_desc' then precio end desc nulls last,
       case when p_orden = 'nombre_asc'  then nombre end asc,
       case when p_orden = 'nombre_desc' then nombre end desc,
       case when p_orden = 'sku'         then sku end asc,
       case when p_orden = 'recientes'   then created_at end desc,
       nombre asc
     limit v_limite offset v_offset
  )
  select (select total from contados),
         coalesce(jsonb_agg(to_jsonb(pagina) - 'busqueda' - 'relevancia'), '[]'::jsonb)
    into v_total, v_items
    from pagina;

  return jsonb_build_object(
    'items', v_items,
    'total', v_total,
    'pagina', greatest(coalesce(p_pagina, 1), 1),
    'por_pagina', v_limite,
    'paginas', greatest(ceil(v_total::numeric / v_limite)::int, 1)
  );
end;
$$;

-- Facetas para armar los filtros sin traer el catálogo entero.
create or replace function public.rpc_facetas_catalogo()
returns jsonb language sql stable as $$
  select jsonb_build_object(
    'categorias', (
      select coalesce(jsonb_agg(x order by x->>'nombre'), '[]'::jsonb) from (
        select jsonb_build_object('id', c.id, 'nombre', c.nombre, 'total', count(p.id)) as x
          from public.categorias c
          join public.productos p on p.categoria_id = c.id and p.activo
         group by c.id, c.nombre having count(p.id) > 0
      ) t
    ),
    'subcategorias', (
      select coalesce(jsonb_agg(distinct subcategoria), '[]'::jsonb)
        from public.productos where activo and subcategoria is not null and subcategoria <> ''
    ),
    'terminaciones', (
      select coalesce(jsonb_agg(distinct terminacion), '[]'::jsonb)
        from public.productos where activo and terminacion is not null and terminacion <> ''
    ),
    'unidades', (
      select coalesce(jsonb_agg(distinct unidad_venta), '[]'::jsonb)
        from public.productos where activo
    ),
    'precio_max', (select coalesce(max(precio), 0) from public.productos where activo)
  );
$$;

-- ============================================================================
-- 6. RPC: STOCK
-- ============================================================================

create or replace function public.rpc_ajustar_stock(
  p_producto_id uuid,
  p_delta integer,
  p_motivo text default 'ajuste manual'
)
returns public.productos
language plpgsql security definer set search_path = public as $$
declare
  v_producto public.productos;
  v_previo   integer;
begin
  if not public.es_staff() then
    raise exception 'Sólo el administrador o un empleado pueden mover stock' using errcode = '42501';
  end if;

  -- FOR UPDATE: si dos personas tocan el mismo producto a la vez, una espera.
  select * into v_producto from public.productos where id = p_producto_id for update;
  if not found then
    raise exception 'Producto inexistente' using errcode = 'P0002';
  end if;

  v_previo := v_producto.stock;
  if v_previo + p_delta < 0 then
    raise exception 'El stock no puede quedar negativo (actual %, ajuste %)', v_previo, p_delta
      using errcode = '23514';
  end if;

  update public.productos set stock = stock + p_delta
   where id = p_producto_id returning * into v_producto;

  insert into public.movimientos_stock
    (producto_id, delta, stock_previo, stock_nuevo, motivo, usuario_id)
  values (p_producto_id, p_delta, v_previo, v_producto.stock, coalesce(p_motivo,'ajuste manual'), auth.uid());

  return v_producto;
end;
$$;

create or replace function public.rpc_definir_stock(
  p_producto_id uuid,
  p_stock integer,
  p_motivo text default 'carga de inventario'
)
returns public.productos
language plpgsql security definer set search_path = public as $$
declare
  v_actual integer;
begin
  if not public.es_staff() then
    raise exception 'Sólo el administrador o un empleado pueden cargar stock' using errcode = '42501';
  end if;
  if p_stock < 0 then
    raise exception 'El stock no puede ser negativo' using errcode = '23514';
  end if;

  select stock into v_actual from public.productos where id = p_producto_id for update;
  if not found then
    raise exception 'Producto inexistente' using errcode = 'P0002';
  end if;

  return public.rpc_ajustar_stock(p_producto_id, p_stock - v_actual, p_motivo);
end;
$$;

-- ============================================================================
-- 7. RPC: CREAR SOLICITUD (cotización)
-- ----------------------------------------------------------------------------
-- El navegador manda SOLO producto_id y cantidad. Los precios los relee la
-- base. Mandar un precio desde el frontend no tiene ningún efecto.
-- NO descuenta stock: eso ocurre al confirmar.
-- ============================================================================

create or replace function public.rpc_crear_solicitud(
  p_items jsonb,
  p_notas text default null,
  p_cliente_id uuid default null
)
returns public.pedidos
language plpgsql security definer set search_path = public as $$
declare
  v_cliente  uuid;
  v_pedido   public.pedidos;
  v_item     jsonb;
  v_producto public.productos;
  v_cantidad integer;
  v_subtotal numeric(14,3) := 0;
  v_lineas   integer := 0;
begin
  if auth.uid() is null then
    raise exception 'Necesitás iniciar sesión para enviar una solicitud' using errcode = '42501';
  end if;
  if not public.es_activo() then
    raise exception 'Tu cuenta está desactivada' using errcode = '42501';
  end if;

  -- Un empleado o el admin pueden cargar una solicitud a nombre de un cliente.
  if p_cliente_id is not null and p_cliente_id <> auth.uid() then
    if not public.es_staff() then
      raise exception 'No podés crear solicitudes a nombre de otro usuario' using errcode = '42501';
    end if;
    v_cliente := p_cliente_id;
  else
    v_cliente := auth.uid();
  end if;

  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'La solicitud no tiene productos' using errcode = '22023';
  end if;
  if jsonb_array_length(p_items) > 200 then
    raise exception 'La solicitud supera el máximo de 200 líneas' using errcode = '22023';
  end if;

  insert into public.pedidos (cliente_id, estado, total, subtotal, notas)
  values (v_cliente, 'pendiente', 0, 0, nullif(btrim(coalesce(p_notas,'')), ''))
  returning * into v_pedido;

  for v_item in select * from jsonb_array_elements(p_items) loop
    v_cantidad := coalesce((v_item->>'cantidad')::integer, 0);
    if v_cantidad <= 0 then
      raise exception 'Cantidad inválida en la solicitud' using errcode = '22023';
    end if;

    select * into v_producto
      from public.productos
     where id = (v_item->>'producto_id')::uuid and activo = true;

    if not found then
      raise exception 'Hay un producto que ya no está disponible' using errcode = 'P0002';
    end if;
    if v_producto.precio is null then
      raise exception 'El producto % (%) no tiene precio de lista: pedilo por consulta',
        v_producto.nombre, v_producto.sku using errcode = '22023';
    end if;

    insert into public.detalles_pedidos (
      pedido_id, producto_id, cantidad, precio_unitario, subtotal,
      sku_snapshot, nombre_snapshot, unidad_snapshot, medida_snapshot
    ) values (
      v_pedido.id, v_producto.id, v_cantidad, v_producto.precio,
      round(v_producto.precio * v_cantidad, 3),
      v_producto.sku, v_producto.nombre, v_producto.unidad_venta, v_producto.medida
    );

    v_subtotal := v_subtotal + round(v_producto.precio * v_cantidad, 3);
    v_lineas := v_lineas + 1;
  end loop;

  update public.pedidos
     set subtotal = v_subtotal, total = v_subtotal
   where id = v_pedido.id
   returning * into v_pedido;

  insert into public.auditoria (actor_id, accion, tabla, registro_id, datos)
  values (auth.uid(), 'solicitud_creada', 'pedidos', v_pedido.id::text,
          jsonb_build_object('numero', v_pedido.numero, 'lineas', v_lineas, 'total', v_subtotal));

  return v_pedido;
end;
$$;

-- ============================================================================
-- 8. RPC: CAMBIAR ESTADO DE UNA SOLICITUD
-- ----------------------------------------------------------------------------
-- 'confirmado' descuenta stock UNA sola vez (bandera stock_descontado).
-- 'cancelado' / 'rechazado' lo devuelven si ya se había descontado.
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
  v_det    record;
  v_previo integer;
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

  -- Confirmar: descuenta stock dentro de la misma transacción.
  if p_estado = 'confirmado' and not v_pedido.stock_descontado then
    for v_det in
      select d.producto_id, d.cantidad, d.nombre_snapshot
        from public.detalles_pedidos d
       where d.pedido_id = p_pedido_id and d.producto_id is not null
       order by d.producto_id
    loop
      select stock into v_previo from public.productos where id = v_det.producto_id for update;

      if v_previo < v_det.cantidad then
        raise exception 'Stock insuficiente de "%": hay %, se piden %',
          v_det.nombre_snapshot, v_previo, v_det.cantidad using errcode = '23514';
      end if;

      update public.productos set stock = stock - v_det.cantidad where id = v_det.producto_id;

      insert into public.movimientos_stock
        (producto_id, delta, stock_previo, stock_nuevo, motivo, pedido_id, usuario_id)
      values (v_det.producto_id, -v_det.cantidad, v_previo, v_previo - v_det.cantidad,
              'confirmación de solicitud', p_pedido_id, auth.uid());
    end loop;

    update public.pedidos
       set stock_descontado = true, confirmado_por = auth.uid(), confirmado_at = now()
     where id = p_pedido_id;
  end if;

  -- Cancelar o rechazar: devuelve el stock si se había descontado.
  if p_estado in ('cancelado','rechazado') and v_pedido.stock_descontado then
    for v_det in
      select d.producto_id, d.cantidad from public.detalles_pedidos d
       where d.pedido_id = p_pedido_id and d.producto_id is not null
    loop
      select stock into v_previo from public.productos where id = v_det.producto_id for update;
      update public.productos set stock = stock + v_det.cantidad where id = v_det.producto_id;
      insert into public.movimientos_stock
        (producto_id, delta, stock_previo, stock_nuevo, motivo, pedido_id, usuario_id)
      values (v_det.producto_id, v_det.cantidad, v_previo, v_previo + v_det.cantidad,
              'devolución por ' || p_estado, p_pedido_id, auth.uid());
    end loop;

    update public.pedidos set stock_descontado = false where id = p_pedido_id;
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

-- El cliente cancela su propia solicitud mientras siga pendiente.
create or replace function public.rpc_cancelar_solicitud(p_pedido_id uuid)
returns public.pedidos
language plpgsql security definer set search_path = public as $$
declare v_pedido public.pedidos;
begin
  select * into v_pedido from public.pedidos where id = p_pedido_id for update;
  if not found then
    raise exception 'Solicitud inexistente' using errcode = 'P0002';
  end if;
  if v_pedido.cliente_id <> auth.uid() and not public.es_staff() then
    raise exception 'No podés cancelar una solicitud que no es tuya' using errcode = '42501';
  end if;
  if v_pedido.estado <> 'pendiente' then
    raise exception 'La solicitud ya fue procesada: contactá a la empresa para modificarla'
      using errcode = '22023';
  end if;

  update public.pedidos set estado = 'cancelado' where id = p_pedido_id returning * into v_pedido;

  insert into public.auditoria (actor_id, accion, tabla, registro_id, datos)
  values (auth.uid(), 'solicitud_cancelada', 'pedidos', p_pedido_id::text,
          jsonb_build_object('numero', v_pedido.numero));
  return v_pedido;
end;
$$;

-- ============================================================================
-- 9. RPC: MÉTRICAS DEL DASHBOARD (una sola consulta en vez de diez)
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
    'productos_sin_stock',  (select count(*) from public.productos where activo and stock = 0),
    'productos_stock_bajo', (select count(*) from public.productos
                              where activo and stock > 0 and stock <= greatest(stock_minimo, 5)),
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
    'stock_critico',        (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
                               select id, sku, nombre, stock, stock_minimo, unidad_venta
                                 from public.productos
                                where activo and stock <= greatest(stock_minimo, 5)
                                order by stock asc, nombre limit 8
                             ) x)
  );
end;
$$;

-- ============================================================================
-- 10. RLS de las tablas nuevas + ajuste de productos para EMPLEADO
-- ============================================================================

alter table public.movimientos_stock enable row level security;

drop policy if exists "mov_stock_select_staff" on public.movimientos_stock;
create policy "mov_stock_select_staff" on public.movimientos_stock
  for select using (public.es_staff());
-- Sin policies de escritura: los movimientos sólo los crean las RPC.

-- El empleado NO puede hacer UPDATE directo sobre productos (podría cambiar
-- precios). El stock lo mueve por RPC, que audita cada cambio.
revoke all on public.productos from anon;
grant select on public.productos to anon, authenticated;
grant insert, update, delete on public.productos to authenticated;

revoke all on public.movimientos_stock from anon, authenticated;
grant select on public.movimientos_stock to authenticated;

-- ============================================================================
-- 11. PERMISOS DE EJECUCIÓN DE LAS RPC
-- ============================================================================

grant execute on function public.rpc_buscar_productos(text,uuid,text,text,text,numeric,numeric,boolean,boolean,boolean,text,integer,integer) to anon, authenticated;
grant execute on function public.rpc_facetas_catalogo() to anon, authenticated;
grant execute on function public.f_unaccent(text) to anon, authenticated;

grant execute on function public.rpc_ajustar_stock(uuid,integer,text)       to authenticated;
grant execute on function public.rpc_definir_stock(uuid,integer,text)       to authenticated;
grant execute on function public.rpc_crear_solicitud(jsonb,text,uuid)       to authenticated;
grant execute on function public.rpc_cambiar_estado_pedido(uuid,text,text)  to authenticated;
grant execute on function public.rpc_cancelar_solicitud(uuid)               to authenticated;
grant execute on function public.rpc_metricas_dashboard()                   to authenticated;

commit;

-- ============================================================================
-- FIN 04. Continuar con 05_importacion_catalogo.sql
-- ============================================================================
