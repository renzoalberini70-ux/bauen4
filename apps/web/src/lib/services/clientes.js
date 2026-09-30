import supabase from '@/lib/supabaseClient';

/**
 * Clientes = cuentas registradas desde /signup (usuarios con rol 'cliente').
 *
 * No hay alta manual: el cliente se registra, manda su solicitud y su email
 * queda asociado a ella. La vieja tabla "clientes" (carga manual) ya no se usa;
 * sigue en la base sólo para no perder datos cargados antes.
 *
 * RLS: el admin ve todas las cuentas; el empleado sólo las de rol cliente.
 */
export const traerClientesRegistrados = async () => {
  const [usuarios, pedidos] = await Promise.all([
    supabase
      .from('usuarios')
      .select('id, email, nombre, apellido, empresa, telefono, direccion, ciudad, provincia, estado, created_at, ultimo_acceso')
      .eq('rol', 'cliente')
      .order('created_at', { ascending: false }),
    supabase
      .from('pedidos')
      .select('cliente_id, created_at')
      .order('created_at', { ascending: false })
      .limit(10000),
  ]);

  if (usuarios.error) throw usuarios.error;

  // Si las solicitudes no se pudieran leer, la lista de clientes igual se muestra.
  const porCliente = new Map();
  for (const p of pedidos.data || []) {
    const actual = porCliente.get(p.cliente_id);
    if (actual) actual.cantidad += 1;
    else porCliente.set(p.cliente_id, { cantidad: 1, ultima: p.created_at });
  }

  return (usuarios.data || []).map((u) => ({
    ...u,
    solicitudes: porCliente.get(u.id)?.cantidad || 0,
    ultima_solicitud: porCliente.get(u.id)?.ultima || null,
  }));
};

export const nombreCompleto = (c) => `${c?.nombre || ''} ${c?.apellido || ''}`.trim();

export const coincideBusqueda = (c, termino) => {
  const t = termino.trim().toLowerCase();
  if (!t) return true;
  return [c.email, nombreCompleto(c), c.empresa, c.telefono]
    .filter(Boolean)
    .some((v) => v.toLowerCase().includes(t));
};
