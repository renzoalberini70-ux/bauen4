import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import ClienteNavigation from '@/components/ClienteNavigation.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { estadoPedido, formatearPrecio, unidadInfo } from '@/lib/formato';
import { Button } from '@/components/ui/button';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import supabase from '@/lib/supabaseClient';
import { format } from 'date-fns';
import { ArrowLeft, Download } from 'lucide-react';

const DetallesPedidoPage = () => {
  const { id } = useParams();
  const [pedido, setPedido] = useState(null);
  const [detalles, setDetalles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPedido();
  }, [id]);

  const loadPedido = async () => {
    try {
      setLoading(true);
      const [pedidoRes, detallesRes] = await Promise.all([
        supabase.from('pedidos').select('*').eq('id', id).single(),
        supabase
          .from('detalles_pedidos')
          .select('*, expand_producto:productos(*)')
          .eq('pedido_id', id),
      ]);

      if (pedidoRes.error) throw pedidoRes.error;
      if (detallesRes.error) throw detallesRes.error;

      const detallesData = (detallesRes.data || []).map((d) => ({ ...d, expand: { producto_id: d.expand_producto } }));

      setPedido(pedidoRes.data);
      setDetalles(detallesData);
    } catch (err) {
      setError(err.message || 'Error al cargar el pedido');
    } finally {
      setLoading(false);
    }
  };

  // Mismo criterio que MisPedidosPage: los estados salen de lib/formato.js.
    // Mismo criterio que MisPedidosPage: los estados salen de lib/formato.js.
  const getEstadoBadge = (estado) => {
    const est = estadoPedido(estado);
    return <Badge variant={est.variant}>{est.label}</Badge>;
  };

  const estadoTimeline = [
    { key: 'pendiente', label: 'Pendiente' },
    { key: 'preparado', label: 'Preparado' },
    { key: 'en_reparto', label: 'En reparto' },
    { key: 'entregado', label: 'Entregado' },
  ];

  const getCurrentStepIndex = () => {
    return estadoTimeline.findIndex((step) => step.key === pedido?.estado);
  };

  if (loading) {
    return (
      <>
        <Helmet>
          <title>Detalles del pedido - BAUEN</title>
        </Helmet>
        <div className="min-h-screen bg-background flex flex-col">
          <ClienteNavigation />
          <main className="flex-1 flex items-center justify-center">
            <LoadingSpinner text="Cargando detalles del pedido..." />
          </main>
        </div>
      </>
    );
  }

  if (error || !pedido) {
    return (
      <>
        <Helmet>
          <title>Detalles del pedido - BAUEN</title>
        </Helmet>
        <div className="min-h-screen bg-background flex flex-col">
          <ClienteNavigation />
          <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <ErrorAlert message={error || 'Pedido no encontrado'} />
          </main>
        </div>
      </>
    );
  }

  const currentStepIndex = getCurrentStepIndex();

  return (
    <>
      <Helmet>
        <title>{`Pedido #${pedido.id.slice(0, 8)} - BAUEN`}</title>
        <meta name="description" content="Detalles de tu pedido." />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <ClienteNavigation />

        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <Button variant="ghost" asChild className="mb-6 transition-all duration-200">
            <Link to="/cliente/pedidos">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver a mis pedidos
            </Link>
          </Button>

          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">Pedido #{pedido.id.slice(0, 8)}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Realizado el {format(new Date(pedido.created_at), 'dd/MM/yyyy HH:mm')}
                    </p>
                  </div>
                  {getEstadoBadge(pedido.estado)}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between py-4 border-t border-border">
                  {estadoTimeline.map((step, index) => (
                    <div key={step.key} className="flex-1 relative">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-200 ${
                            index <= currentStepIndex
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {index + 1}
                        </div>
                        <p className={`text-xs mt-2 text-center ${index <= currentStepIndex ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                          {step.label}
                        </p>
                      </div>
                      {index < estadoTimeline.length - 1 && (
                        <div
                          className={`absolute top-5 left-1/2 w-full h-0.5 transition-all duration-200 ${
                            index < currentStepIndex ? 'bg-primary' : 'bg-muted'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>

                {pedido.fecha_entrega_estimada && (
                  <div className="bg-muted rounded-lg p-4">
                    <p className="text-sm font-medium text-foreground">Fecha de entrega estimada</p>
                    <p className="text-lg font-semibold text-primary mt-1">
                      {format(new Date(pedido.fecha_entrega_estimada), 'dd/MM/yyyy')}
                    </p>
                  </div>
                )}

                {pedido.notas && (
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">Notas</p>
                    <p className="text-sm text-muted-foreground">{pedido.notas}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Productos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {detalles.map((detalle) => (
                    <div key={detalle.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{detalle.nombre_snapshot || detalle.expand?.producto_id?.nombre || 'Producto'}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatearPrecio(detalle.precio_unitario)} × {detalle.cantidad} {unidadInfo(detalle.unidad_snapshot).corto}
                        </p>
                      </div>
                      <p className="font-semibold text-foreground">{formatearPrecio(detalle.subtotal)}</p>
                    </div>
                  ))}

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <p className="text-lg font-semibold text-foreground">Total</p>
                    <p className="text-2xl font-bold text-primary">{formatearPrecio(pedido.total)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button variant="outline" className="w-full transition-all duration-200 active:scale-[0.98]">
              <Download className="w-4 h-4 mr-2" />
              Descargar factura
            </Button>
          </div>
        </main>
      </div>
    </>
  );
};

export default DetallesPedidoPage;