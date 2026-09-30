-- ============================================================================
-- BAUEN · ETAPA 1 · Row Level Security
-- ----------------------------------------------------------------------------
-- Ejecutar DESPUÉS de 01_seguridad_roles.sql, entero, en el SQL Editor.
-- No borra datos: sólo reemplaza políticas.
--
-- Decisiones aplicadas según tus respuestas:
--   · productos y categorías: LECTURA PÚBLICA (precios visibles sin login).
--   · pedidos: se mantiene el comportamiento actual + se exige cuenta activa.
--     La lógica completa de solicitudes/cotización va en la ETAPA 5.
-- ============================================================================

begin;

alter table public.usuarios         enable row level security;
alter table public.categorias       enable row level security;
alter table public.productos        enable row level security;
alter table public.clientes         enable row level security;
alter table public.pedidos          enable row level security;
alter table public.detalles_pedidos enable row level security;
alter table public.auditoria        enable row level security;

-- Nota deliberada: NO se usa "force row level security" en usuarios ni en
-- auditoria. El perfil lo inserta un trigger SECURITY DEFINER y la auditoría
-- también; forzar RLS sobre el dueño de la tabla haría fallar esas inserciones
-- (no hay policy de INSERT, y es justamente lo que queremos para el cliente).
-- La protección del cliente viene de: sin policy de INSERT/DELETE + REVOKE de
-- esos privilegios + GRANT de UPDATE limitado por columna + triggers.

-- ============================================================================
-- USUARIOS
-- ============================================================================

drop policy if exists "usuarios_select"          on public.usuarios;
drop policy if exists "usuarios_insert_propio"   on public.usuarios;  -- ⚠ AGUJERO PRINCIPAL: se elimina
drop policy if exists "usuarios_update"          on public.usuarios;
drop policy if exists "usuarios_delete_admin"    on public.usuarios;

-- Lectura:
--   · cada uno su propia fila (aunque esté desactivado, para poder mostrarle el aviso)
--   · el admin activo ve todo
--   · el empleado activo ve SÓLO clientes (no ve admins ni a otros empleados)
create policy "usuarios_select_propio" on public.usuarios
  for select using (id = auth.uid());

create policy "usuarios_select_admin" on public.usuarios
  for select using (public.es_admin());

create policy "usuarios_select_empleado_clientes" on public.usuarios
  for select using (public.es_empleado() and rol = 'cliente');

-- Escritura: sólo la propia fila y sólo los campos que el GRANT de columnas
-- permite (nombre, apellido, empresa, telefono, direccion, ciudad, provincia).
-- rol y estado están fuera de alcance por GRANT + trigger.
create policy "usuarios_update_propio" on public.usuarios
  for update
  using (id = auth.uid() and public.es_activo())
  with check (id = auth.uid());

-- INSERT: sin policy. El perfil lo crea el trigger sobre auth.users.
-- DELETE: sin policy. Se borra únicamente desde la Edge Function con
--         service_role, que además elimina la cuenta de Auth.

-- ============================================================================
-- CATEGORÍAS  (lectura pública, escritura sólo admin)
-- ============================================================================

drop policy if exists "categorias_select_publico" on public.categorias;
drop policy if exists "categorias_write_admin"    on public.categorias;

create policy "categorias_select_publico" on public.categorias
  for select using (true);

create policy "categorias_insert_admin" on public.categorias
  for insert with check (public.es_admin());
create policy "categorias_update_admin" on public.categorias
  for update using (public.es_admin()) with check (public.es_admin());
create policy "categorias_delete_admin" on public.categorias
  for delete using (public.es_admin());

-- ============================================================================
-- PRODUCTOS  (lectura pública, escritura sólo admin)
-- El empleado podrá modificar stock en la ETAPA 5, vía RPC auditada.
-- ============================================================================

drop policy if exists "productos_select_publico" on public.productos;
drop policy if exists "productos_write_admin"    on public.productos;

create policy "productos_select_publico" on public.productos
  for select using (true);

create policy "productos_insert_admin" on public.productos
  for insert with check (public.es_admin());
create policy "productos_update_admin" on public.productos
  for update using (public.es_admin()) with check (public.es_admin());
create policy "productos_delete_admin" on public.productos
  for delete using (public.es_admin());

-- ============================================================================
-- CLIENTES (ficha CRM)
-- ============================================================================

drop policy if exists "clientes_all_admin_empleado" on public.clientes;

create policy "clientes_select_staff" on public.clientes
  for select using (public.es_staff());
create policy "clientes_insert_staff" on public.clientes
  for insert with check (public.es_staff());
create policy "clientes_update_staff" on public.clientes
  for update using (public.es_staff()) with check (public.es_staff());
create policy "clientes_delete_admin" on public.clientes
  for delete using (public.es_admin());

-- ============================================================================
-- PEDIDOS  (se preserva la lógica actual + cuenta activa obligatoria)
-- ============================================================================

drop policy if exists "pedidos_select"         on public.pedidos;
drop policy if exists "pedidos_insert_cliente" on public.pedidos;
drop policy if exists "pedidos_update"         on public.pedidos;

create policy "pedidos_select" on public.pedidos
  for select using (
    (cliente_id = auth.uid() and public.es_activo())
    or (empleado_asignado_id = auth.uid() and public.es_empleado())
    or public.es_admin()
    or public.es_empleado()
  );

create policy "pedidos_insert" on public.pedidos
  for insert with check (
    (cliente_id = auth.uid() and public.es_activo()) or public.es_staff()
  );

create policy "pedidos_update_staff" on public.pedidos
  for update using (public.es_staff()) with check (public.es_staff());

create policy "pedidos_delete_admin" on public.pedidos
  for delete using (public.es_admin());

-- ============================================================================
-- DETALLES DE PEDIDOS
-- ============================================================================

drop policy if exists "detalles_select"         on public.detalles_pedidos;
drop policy if exists "detalles_insert_cliente" on public.detalles_pedidos;

create policy "detalles_select" on public.detalles_pedidos
  for select using (
    exists (
      select 1 from public.pedidos p
      where p.id = pedido_id
        and ((p.cliente_id = auth.uid() and public.es_activo()) or public.es_staff())
    )
  );

create policy "detalles_insert" on public.detalles_pedidos
  for insert with check (
    exists (
      select 1 from public.pedidos p
      where p.id = pedido_id
        and p.estado = 'pendiente'
        and ((p.cliente_id = auth.uid() and public.es_activo()) or public.es_staff())
    )
  );

create policy "detalles_update_staff" on public.detalles_pedidos
  for update using (public.es_staff()) with check (public.es_staff());

create policy "detalles_delete_staff" on public.detalles_pedidos
  for delete using (public.es_staff());

-- ============================================================================
-- AUDITORÍA  (sólo lectura y sólo admin)
-- ============================================================================

drop policy if exists "auditoria_select_admin" on public.auditoria;
create policy "auditoria_select_admin" on public.auditoria
  for select using (public.es_admin());

-- ============================================================================
-- GRANTS del resto de las tablas (RLS decide las filas, esto habilita la tabla)
-- ============================================================================

grant select on public.categorias to anon, authenticated;
grant insert, update, delete on public.categorias to authenticated;

grant select on public.productos to anon, authenticated;
grant insert, update, delete on public.productos to authenticated;

revoke all on public.clientes from anon;
grant select, insert, update, delete on public.clientes to authenticated;

revoke all on public.pedidos, public.detalles_pedidos from anon;
grant select, insert, update, delete on public.pedidos to authenticated;
grant select, insert, update, delete on public.detalles_pedidos to authenticated;

commit;

-- ============================================================================
-- FIN 02. Continuar con 03_pruebas_seguridad.sql para verificar.
-- ============================================================================
