-- ============================================================================
-- BAUEN · Formulario de contacto + avisos por email
-- ----------------------------------------------------------------------------
-- Ejecutar ENTERO en Supabase Dashboard > SQL Editor, DESPUÉS de la 10.
-- No borra datos. Se puede ejecutar más de una vez.
--
-- 1. mensajes_contacto: guarda cada mensaje del formulario de Contacto (además
--    del email que le llega a la empresa). Sólo el admin puede leerlos. Nadie
--    escribe desde el navegador: lo hace la función "notificaciones".
-- 2. pedidos: dos columnas para no mandar el mismo aviso dos veces.
-- ============================================================================

begin;

create table if not exists public.mensajes_contacto (
  id          bigserial primary key,
  nombre      text not null,
  email       text not null,
  empresa     text,
  mensaje     text not null,
  leido       boolean not null default false,
  created_at  timestamptz not null default now()
);

create index if not exists idx_mensajes_contacto_fecha on public.mensajes_contacto(created_at desc);
create index if not exists idx_mensajes_contacto_email on public.mensajes_contacto(lower(email), created_at desc);

alter table public.mensajes_contacto enable row level security;

drop policy if exists "mensajes_contacto_admin_lee" on public.mensajes_contacto;
create policy "mensajes_contacto_admin_lee" on public.mensajes_contacto
  for select using (public.es_admin());

drop policy if exists "mensajes_contacto_admin_marca" on public.mensajes_contacto;
create policy "mensajes_contacto_admin_marca" on public.mensajes_contacto
  for update using (public.es_admin()) with check (public.es_admin());

revoke all on public.mensajes_contacto from anon, authenticated;
grant select, update on public.mensajes_contacto to authenticated;

-- Avisos ya enviados (evita duplicados si la web reintenta).
alter table public.pedidos add column if not exists aviso_empresa_at      timestamptz;
alter table public.pedidos add column if not exists ultimo_estado_avisado text;

commit;

-- ============================================================================
-- FIN 11.
-- ============================================================================
