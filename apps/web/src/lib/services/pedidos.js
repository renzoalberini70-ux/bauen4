import supabase from '@/lib/supabaseClient';
import { avisar } from '@/lib/services/notificaciones';

/**
 * Solicitudes (cotizaciones). El navegador manda SOLO producto_id y cantidad:
 * los precios los relee PostgreSQL dentro de la RPC, así que un precio
 * manipulado desde el cliente no tiene ningún efecto.
 */

export const crearSolicitud = async (items, notas = '', clienteId = null) => {
  const payload = items.map((item) => ({
    producto_id: item.id,
    cantidad: Number(item.cantidad ?? item.quantity ?? 1),
  }));

  const { data, error } = await supabase.rpc('rpc_crear_solicitud', {
    p_items: payload,
    p_notas: notas || null,
    p_cliente_id: clienteId,
  });

  if (error) throw error;
  // Email a la empresa + confirmación al cliente (no frena si falla).
  if (data?.id) avisar('solicitud_nueva', { pedido_id: data.id });
  return data;
};

export const cancelarSolicitud = async (pedidoId) => {
  const { data, error } = await supabase.rpc('rpc_cancelar_solicitud', { p_pedido_id: pedidoId });
  if (error) throw error;
  avisar('solicitud_cancelada', { pedido_id: pedidoId });
  return data;
};

export const cambiarEstadoPedido = async (pedidoId, estado, notasInternas = null) => {
  const { data, error } = await supabase.rpc('rpc_cambiar_estado_pedido', {
    p_pedido_id: pedidoId,
    p_estado: estado,
    p_notas_internas: notasInternas,
  });
  if (error) throw error;
  // Email al cliente con el nuevo estado (no frena si falla).
  avisar('estado_solicitud', { pedido_id: pedidoId });
  return data;
};

export const traerMisPedidos = async (clienteId) => {
  const { data, error } = await supabase
    .from('pedidos')
    .select('*, detalles_pedidos(*)')
    .eq('cliente_id', clienteId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
};

export const traerPedidos = async ({ estado = null, limite = 50 } = {}) => {
  let query = supabase
    .from('pedidos')
    .select('*, detalles_pedidos(*)')
    .order('created_at', { ascending: false })
    .limit(limite);

  if (estado && estado !== 'all') query = query.eq('estado', estado);

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
};

export const traerMetricas = async () => {
  const { data, error } = await supabase.rpc('rpc_metricas_dashboard');
  if (error) throw error;
  return data;
};
