import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import ConfirmDialog from '@/components/ConfirmDialog.jsx';
import supabase from '@/lib/supabaseClient';
import { cambiarEstadoPedido } from '@/lib/services/pedidos';
import { estadoPedido, formatearPrecio, formatearFecha, unidadInfo } from '@/lib/formato';
import { ChevronDown, ChevronRight, PackageCheck, Inbox } from 'lucide-react';
import { toast } from 'sonner';

const ESTADOS = ['pendiente', 'confirmado', 'preparado', 'en_reparto', 'entregado', 'cancelado', 'rechazado'];

/**
 * Gestión de solicitudes (cotizaciones).
 *
 * Cada solicitud muestra el email de la cuenta del cliente que la envió: no
 * hace falta cargar clientes a mano. El cambio de estado pasa por
 * rpc_cambiar_estado_pedido, que audita quién lo hizo.
 */
const GestionPedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtro, setFiltro] = useState('all');
  const [expandido, setExpandido] = useState(null);
  const [confirmar, setConfirmar] = useState(null);

  const cargar = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      let query = supabase
        .from('pedidos')
        .select('*, detalles_pedidos(*), cliente:usuarios!pedidos_cliente_id_fkey(email, nombre, apellido, empresa, telefono)')
        .order('created_at', { ascending: false })
        .limit(100);

      if (filtro !== 'all') query = query.eq('estado', filtro);

      const [pedidosRes, empleadosRes] = await Promise.all([
        query,
        supabase.from('usuarios').select('id, nombre, apellido, email').eq('rol', 'empleado'),
      ]);

      if (pedidosRes.error) throw pedidosRes.error;
      setPedidos(pedidosRes.data || []);
      setEmpleados(empleadosRes.data || []);
    } catch (err) {
      setError(err.message || 'Error al cargar las solicitudes');
    } finally {
      setLoading(false);
    }
  }, [filtro]);

  useEffect(() => { cargar(); }, [cargar]);

  const aplicarEstado = async (pedido, estado) => {
    try {
      await cambiarEstadoPedido(pedido.id, estado);
      toast.success(
        estado === 'confirmado'
          ? `Solicitud N° ${pedido.numero} confirmada`
          : `Solicitud N° ${pedido.numero}: ${estadoPedido(estado).label.toLowerCase()}`
      );
      cargar();
    } catch (err) {
      toast.error(err.message || 'No se pudo cambiar el estado');
    }
  };

  const asignarEmpleado = async (pedidoId, empleadoId) => {
    try {
      const { error: err } = await supabase
        .from('pedidos')
        .update({ empleado_asignado_id: empleadoId === 'unassigned' ? null : empleadoId })
        .eq('id', pedidoId);
      if (err) throw err;
      toast.success('Responsable actualizado');
      cargar();
    } catch (err) {
      toast.error(err.message || 'No se pudo asignar el responsable');
    }
  };

  if (loading) return <LoadingSpinner text="Cargando solicitudes..." />;

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Solicitudes de cotización</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Cada solicitud muestra el email del cliente que la envió.
            </p>
          </div>

          <Select value={filtro} onValueChange={setFiltro}>
            <SelectTrigger className="w-full sm:w-[200px] h-11 bg-background text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              {ESTADOS.map((e) => (
                <SelectItem key={e} value={e}>{estadoPedido(e).label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {error && <ErrorAlert message={error} />}

        {pedidos.length === 0 ? (
          <div className="text-center py-16 bg-muted/30 rounded-2xl border border-dashed border-border">
            <Inbox className="w-14 h-14 mx-auto mb-4 text-muted-foreground opacity-30" />
            <p className="text-lg font-medium text-foreground">No hay solicitudes todavía</p>
            <p className="text-muted-foreground text-sm mt-1">
              Cuando un cliente envíe una, la vas a ver acá.
            </p>
          </div>
        ) : (
          <div className="rounded-lg border border-border bg-card overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10" />
                  <TableHead>N°</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Responsable</TableHead>
                  <TableHead className="text-right">Acción</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pedidos.map((p) => {
                  const est = estadoPedido(p.estado);
                  const abierto = expandido === p.id;

                  return (
                    <React.Fragment key={p.id}>
                      <TableRow className="cursor-pointer" onClick={() => setExpandido(abierto ? null : p.id)}>
                        <TableCell>
                          {abierto ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </TableCell>
                        <TableCell className="font-semibold">{p.numero}</TableCell>
                        <TableCell>
                          <p className="font-medium text-foreground break-all">
                            {p.cliente?.email || 'Cliente sin email'}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {[`${p.cliente?.nombre || ''} ${p.cliente?.apellido || ''}`.trim(), p.cliente?.empresa, p.cliente?.telefono]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        </TableCell>
                        <TableCell className="text-sm">{formatearFecha(p.created_at)}</TableCell>
                        <TableCell className="font-semibold">{formatearPrecio(p.total)}</TableCell>
                        <TableCell>
                          <Badge variant={est.variant}>{est.label}</Badge>
                        </TableCell>
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          <Select
                            value={p.empleado_asignado_id || 'unassigned'}
                            onValueChange={(v) => asignarEmpleado(p.id, v)}
                          >
                            <SelectTrigger className="w-[150px] h-8 text-xs"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="unassigned">Sin asignar</SelectItem>
                              {empleados.map((e) => (
                                <SelectItem key={e.id} value={e.id}>
                                  {e.nombre || e.email}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                          {p.estado === 'pendiente' ? (
                            <Button
                              size="sm"
                              onClick={() => setConfirmar(p)}
                              className="transition-all duration-200 active:scale-[0.97]"
                            >
                              <PackageCheck className="w-4 h-4 mr-1" />
                              Confirmar
                            </Button>
                          ) : (
                            <Select value={p.estado} onValueChange={(v) => aplicarEstado(p, v)}>
                              <SelectTrigger className="w-[140px] h-8 text-xs ml-auto"><SelectValue /></SelectTrigger>
                              <SelectContent>
                                {ESTADOS.map((e) => (
                                  <SelectItem key={e} value={e}>{estadoPedido(e).label}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        </TableCell>
                      </TableRow>

                      <AnimatePresence initial={false}>
                        {abierto && (
                          <TableRow>
                            <TableCell colSpan={8} className="bg-muted/30 p-0">
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="p-4 space-y-2">
                                  {p.notas && (
                                    <p className="text-sm text-muted-foreground mb-3">
                                      <span className="font-medium text-foreground">Comentario del cliente: </span>
                                      {p.notas}
                                    </p>
                                  )}
                                  {(p.detalles_pedidos || []).map((d) => (
                                    <div key={d.id} className="flex justify-between items-center text-sm py-1.5 border-b border-border last:border-0">
                                      <span className="flex items-center gap-2">
                                        <Badge variant="outline" className="font-mono text-[10px]">
                                          {d.sku_snapshot || '—'}
                                        </Badge>
                                        {d.nombre_snapshot || 'Producto'}
                                      </span>
                                      <span className="text-muted-foreground">
                                        {d.cantidad} {unidadInfo(d.unidad_snapshot).corto} ×{' '}
                                        {formatearPrecio(d.precio_unitario)} ={' '}
                                        <span className="font-semibold text-foreground">
                                          {formatearPrecio(d.subtotal)}
                                        </span>
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            </TableCell>
                          </TableRow>
                        )}
                      </AnimatePresence>
                    </React.Fragment>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={!!confirmar}
        onOpenChange={(v) => !v && setConfirmar(null)}
        title={`Confirmar solicitud N° ${confirmar?.numero || ''}`}
        description="El cliente va a ver la solicitud como confirmada en su cuenta."
        confirmText="Confirmar solicitud"
        onConfirm={() => {
          const p = confirmar;
          setConfirmar(null);
          if (p) aplicarEstado(p, 'confirmado');
        }}
      />
    </>
  );
};

export default GestionPedidos;
