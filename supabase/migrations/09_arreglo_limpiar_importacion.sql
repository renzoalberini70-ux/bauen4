-- ============================================================================
-- BAUEN · Arreglo: "DELETE requires a WHERE clause" al importar la lista
-- ----------------------------------------------------------------------------
-- Ejecutar ENTERO en Supabase Dashboard > SQL Editor. Se puede ejecutar más
-- de una vez. No borra productos ni ningún otro dato.
--
-- Supabase rechaza cualquier DELETE sin condición (protección "safeupdate"),
-- incluso dentro de una función. La función que vacía la tabla temporal de
-- importación lo hacía sin condición, y por eso "Subir y ver vista previa"
-- fallaba. Ahora lleva "where true", que es lo mismo pero explícito.
-- ============================================================================

create or replace function public.rpc_limpiar_staging()
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.es_admin() and not public.es_contexto_servidor() then
    raise exception 'Acción reservada al administrador' using errcode = '42501';
  end if;
  delete from public.import_productos_raw where true;
end;
$$;

grant execute on function public.rpc_limpiar_staging() to authenticated;
