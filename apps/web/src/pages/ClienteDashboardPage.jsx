import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ClienteNavigation from '@/components/ClienteNavigation.jsx';
import ProductCatalog from '@/components/ProductCatalog.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useCart } from '@/contexts/CartContext.jsx';
import { crearSolicitud, traerMisPedidos } from '@/lib/services/pedidos';
import { estadoPedido, formatearPrecio, formatearFecha } from '@/lib/formato';
import { toast } from 'sonner';
import { ClipboardList, ShoppingBag, PackageSearch } from 'lucide-react';

/**
 * Panel del cliente.
 *
 * Cambios de fondo:
 *   · El carrito ya no vive acá: es un contexto global, así que se arma desde
 *     el catálogo público y sobrevive a la navegación.
 *   · El checkout llama a rpc_crear_solicitud. El navegador manda sólo
 *     producto_id y cantidad: los precios y el total los calcula PostgreSQL.
 *     Antes el total viajaba desde el navegador y se podía manipular.
 *   · Se agregó un resumen de las últimas solicitudes.
 */
const ClienteDashboardPage = () => {
  const { currentUser } = useAuth();
  const { items, agregar, actualizarCantidad, quitar, vaciar, cantidadTotal } = useCart();
  const navigate = useNavigate();

  const [tab, setTab] = useState('catalogo');
  const [enviando, setEnviando] = useState(false);
  const [ultimos, setUltimos] = useState([]);

  useEffect(() => {
    if (!currentUser?.id) return;
    traerMisPedidos(currentUser.id)
      .then((data) => setUltimos(data.slice(0, 3)))
      .catch(() => {});
  }, [currentUser?.id]);

  const handleCheckout = async (notas) => {
    if (items.length === 0) {
      toast.error('Tu solicitud está vacía');
      return;
    }

    setEnviando(true);
    try {
      const pedido = await crearSolicitud(items, notas);
      vaciar();
      toast.success(`Solicitud N° ${pedido.numero} enviada`, {
        description: 'La empresa la va a revisar y te confirma precios y plazos.',
        action: { label: 'Ver', onClick: () => navigate('/cliente/pedidos') },
      });
      navigate('/cliente/pedidos');
    } catch (err) {
      toast.error(err.message || 'No se pudo enviar la solicitud');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Mi panel - BAUEN</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <ClienteNavigation />

        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-foreground mb-2" style={{ letterSpacing: '-0.02em' }}>
              Hola{currentUser?.nombre ? `, ${currentUser.nombre}` : ''}
            </h1>
            <p className="text-muted-foreground">
              Armá tu solicitud desde el catálogo. Los precios son de lista y no incluyen IVA.
            </p>
          </motion.div>

          {ultimos.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {ultimos.map((p) => {
                const est = estadoPedido(p.estado);
                return (
                  <Card key={p.id} className="transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-foreground">N° {p.numero}</span>
                        <Badge variant={est.variant}>{est.label}</Badge>
                      </div>
                      <p className="text-2xl font-bold text-primary">{formatearPrecio(p.total)}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatearFecha(p.created_at)} · {p.detalles_pedidos?.length || 0} artículos
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          <Tabs value={tab} onValueChange={setTab} className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="catalogo">
                <PackageSearch className="w-4 h-4 mr-2" />
                Catálogo
              </TabsTrigger>
              <TabsTrigger value="carrito">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Mi solicitud
                {cantidadTotal > 0 && (
                  <Badge className="ml-2 h-5 px-1.5 bg-secondary text-secondary-foreground">
                    {items.length}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="catalogo">
              <ProductCatalog onAddToCart={agregar} />
            </TabsContent>

            <TabsContent value="carrito">
              <ShoppingCart
                items={items}
                onUpdateQuantity={actualizarCantidad}
                onRemoveItem={quitar}
                onCheckout={handleCheckout}
                enviando={enviando}
              />

              <div className="mt-6 text-center">
                <Button variant="ghost" asChild>
                  <Link to="/cliente/pedidos">
                    <ClipboardList className="w-4 h-4 mr-2" />
                    Ver todas mis solicitudes
                  </Link>
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  );
};

export default ClienteDashboardPage;
