import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import ClienteNavigation from '@/components/ClienteNavigation.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import supabase from '@/lib/supabaseClient';
import { format } from 'date-fns';
import { Package, Eye, XCircle } from 'lucide-react';
import { estadoPedido, formatearPrecio } from '@/lib/formato';
import { cancelarSolicitud } from '@/lib/services/pedidos';
import { toast } from 'sonner';

const MisPedidosPage = () => {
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
      const { data, error } = await supabase
        .from('pedidos')
        .select('*')
        .eq('cliente_id', currentUser.id)
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) throw error;
      setPedidos(data || []);
    } catch (err) {
      setError(err.message || 'Error al cargar los pedidos');
    } finally {
      setLoading(false);
    }
  };

  // Los estados viven en lib/formato.js, así todas las pantallas muestran lo
  // mismo y los estados nuevos (confirmada, cancelada, rechazada) no quedan sin
  // traducir en ninguna parte.
  const getEstadoBadge = (estado) => {
    const est = estadoPedido(estado);
    return <Badge variant={est.variant}>{est.label}</Badge>;
  };

  const handleCancelar = async (pedido) => {
    try {
      await cancelarSolicitud(pedido.id);
      toast.success(`Solicitud N° ${pedido.numero ?? ''} cancelada`);
      loadPedidos();
    } catch (err) {
      toast.error(err.message || 'No se pudo cancelar la solicitud');
    }
  };

  return (
    <>
      <Helmet>
        <title>Mis pedidos - BAUEN</title>
        <meta name="description" content="Consulta el estado de tus pedidos." />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <ClienteNavigation />

        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2" style={{ letterSpacing: '-0.02em' }}>
              Mis pedidos
            </h1>
            <p className="text-muted-foreground">Consulta el estado de tus pedidos</p>
          </div>

          {loading ? (
            <LoadingSpinner text="Cargando pedidos..." />
          ) : error ? (
            <ErrorAlert message={error} />
          ) : pedidos.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">No tienes pedidos aún</p>
                <Button asChild className="transition-all duration-200 active:scale-[0.98]">
                  <Link to="/cliente/dashboard">Ver catálogo</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {pedidos.map((pedido) => (
                <Card key={pedido.id} className="transition-all duration-200 hover:shadow-lg">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">
                          Solicitud N° {pedido.numero ?? pedido.id.slice(0, 8)}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          {format(new Date(pedido.created_at), 'dd/MM/yyyy HH:mm')}
                        </p>
                      </div>
                      {getEstadoBadge(pedido.estado)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-primary">{formatearPrecio(pedido.total)}</p>
                        <p className="text-xs text-muted-foreground">Sin IVA · sujeto a confirmación</p>
                        {pedido.fecha_entrega_estimada && (
                          <p className="text-sm text-muted-foreground mt-1">
                            Entrega estimada: {format(new Date(pedido.fecha_entrega_estimada), 'dd/MM/yyyy')}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {pedido.estado === 'pendiente' && (
                          <Button
                            variant="ghost"
                            onClick={() => handleCancelar(pedido)}
                            className="text-destructive hover:bg-destructive/10 hover:text-destructive transition-all duration-200"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Cancelar
                          </Button>
                        )}
                        <Button variant="outline" asChild className="transition-all duration-200">
                          <Link to={`/cliente/pedidos/${pedido.id}`}>
                            <Eye className="w-4 h-4 mr-2" />
                            Ver detalles
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default MisPedidosPage;