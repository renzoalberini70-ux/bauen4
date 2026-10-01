import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { estadoPedido, formatearPrecio } from '@/lib/formato';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import supabase from '@/lib/supabaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { cambiarEstadoPedido } from '@/lib/services/pedidos';

const PedidosAsignados = () => {
  const { currentUser } = useAuth();
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPedidos();
  }, [currentUser]);

  const loadPedidos = async () => {
    try {
      setLoading(true);
      setError('');
      const { data, error } = await supabase
        .from('pedidos')
        .select('*, expand_cliente:usuarios!pedidos_cliente_id_fkey(*)')
        .eq('empleado_asignado_id', currentUser.id)
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) throw error;

      const pedidosData = (data || []).map((p) => ({ ...p, expand: { cliente_id: p.expand_cliente } }));
      setPedidos(pedidosData);
    } catch (err) {
      console.error('Error detallado al cargar pedidos asignados:', err);
      setError(err.message || 'Error al cargar los pedidos asignados');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateEstado = async (pedidoId, nuevoEstado) => {
    try {
      // Por la RPC (queda auditado) y así el cliente recibe el email del cambio.
      await cambiarEstadoPedido(pedidoId, nuevoEstado);
      toast.success('Estado actualizado correctamente');
      loadPedidos();
    } catch (err) {
      console.error('Error al actualizar estado:', err);
      toast.error(err.message || 'Error al actualizar estado');
    }
  };

  if (loading) return <LoadingSpinner text="Cargando pedidos asignados..." />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID Pedido</TableHead>
            <TableHead>Cliente</TableHead>
            <TableHead>Fecha</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Estado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pedidos.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground py-12">
                <p className="font-medium text-lg">No tienes pedidos asignados</p>
                <p className="text-sm mt-1">Cuando se te asigne un pedido, aparecerá aquí.</p>
              </TableCell>
            </TableRow>
          ) : (
            pedidos.map((pedido) => (
              <TableRow key={pedido.id}>
                <TableCell className="font-medium text-muted-foreground">{pedido.id.slice(0, 8)}</TableCell>
                <TableCell className="font-semibold">
                  {pedido.expand?.cliente_id?.nombre || pedido.expand?.cliente_id?.email || 'N/A'}
                </TableCell>
                <TableCell className="text-muted-foreground">{format(new Date(pedido.created_at), 'dd/MM/yyyy')}</TableCell>
                <TableCell className="font-bold text-primary">{formatearPrecio(pedido.total)}</TableCell>
                <TableCell>
                  <Select
                    value={pedido.estado}
                    onValueChange={(val) => handleUpdateEstado(pedido.id, val)}
                  >
                    <SelectTrigger className="w-[160px] h-8 text-xs font-medium">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pendiente">Pendiente</SelectItem>
                      <SelectItem value="preparado">Preparado</SelectItem>
                      <SelectItem value="en_reparto">En reparto</SelectItem>
                      <SelectItem value="entregado">Entregado</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default PedidosAsignados;