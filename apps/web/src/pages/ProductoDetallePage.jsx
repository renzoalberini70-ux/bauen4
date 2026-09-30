import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProductoPlaceholder from '@/components/ProductoPlaceholder.jsx';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext.jsx';
import { traerProductoPorSku, traerRelacionados } from '@/lib/services/catalogo';
import { formatearPrecio, tienePrecio, unidadInfo } from '@/lib/formato';
import { ArrowLeft, ShoppingCart, MessageCircle } from 'lucide-react';

/**
 * Ficha de producto. URL limpia por SKU (/catalogo/128490): es lo que el
 * cliente tiene a mano del catálogo impreso y sirve para SEO.
 */
const ProductoDetallePage = () => {
  const { sku } = useParams();
  const navigate = useNavigate();
  const { agregar } = useCart();

  const [producto, setProducto] = useState(null);
  const [relacionados, setRelacionados] = useState([]);
  const [cantidad, setCantidad] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  // Igual que en la card: si la imagen real da error al cargar, se cae a la
  // ilustración por categoría en vez de dejar el ícono roto del navegador.
  const [imagenRota, setImagenRota] = useState(false);

  useEffect(() => {
    let activo = true;
    setLoading(true);
    setError('');
    setImagenRota(false);

    traerProductoPorSku(sku)
      .then(async (data) => {
        if (!activo) return;
        if (!data) {
          setError('No encontramos ese producto en el catálogo.');
          return;
        }
        setProducto(data);
        setRelacionados(await traerRelacionados(data));
      })
      .catch((err) => activo && setError(err.message || 'No se pudo cargar el producto'))
      .finally(() => activo && setLoading(false));

    return () => {
      activo = false;
    };
  }, [sku]);

  const unidad = unidadInfo(producto?.unidad_venta);
  const conPrecio = tienePrecio(producto);

  const ficha = producto
    ? [
        ['Código / SKU', producto.sku],
        ['Unidad de venta', `${producto.unidad_venta} · se solicita en ${unidad.pide}`],
        ['Terminación', producto.terminacion],
        ['Medida', producto.medida],
        ['Presentación', producto.empaque ? `${producto.empaque} por bulto` : null],
        ['Artículo del fabricante', producto.articulo],
        ['Familia', producto.subcategoria],
        ['Categoría', producto.categorias?.nombre],
        ['Origen del dato', producto.lista_origen
          ? `${producto.lista_origen}${producto.pagina_origen ? `, pág. ${producto.pagina_origen}` : ''}`
          : null],
      ].filter(([, v]) => v)
    : [];

  return (
    <>
      <Helmet>
        <title>{producto ? `${producto.nombre} (${producto.sku}) - BAUEN` : 'Producto - BAUEN'}</title>
        <meta
          name="description"
          content={producto ? `${producto.nombre}. Código ${producto.sku}. ${unidad.porUnidad}. Precio sin IVA.` : 'Catálogo BAUEN'}
        />
        <meta property="og:title" content={producto?.nombre || 'Catálogo BAUEN'} />
        <meta property="og:type" content="product" />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Header />

        <main className="flex-1 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6 -ml-2">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al catálogo
            </Button>

            {loading && <LoadingSpinner text="Cargando producto..." />}
            {error && !loading && (
              <div className="space-y-4">
                <ErrorAlert message={error} />
                <Button asChild variant="outline">
                  <Link to="/catalogo">Ir al catálogo</Link>
                </Button>
              </div>
            )}

            {producto && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10"
              >
                <Card className="overflow-hidden">
                  <div className="aspect-square bg-muted">
                    {producto.imagen && !imagenRota ? (
                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="w-full h-full object-cover"
                        onError={() => setImagenRota(true)}
                      />
                    ) : (
                      <ProductoPlaceholder producto={producto} />
                    )}
                  </div>
                  {(!producto.imagen || imagenRota) && (
                    <p className="text-xs text-muted-foreground text-center py-3 px-4">
                      Esta es una ilustración representativa de la categoría, todavía no tenemos la foto real de este artículo.
                    </p>
                  )}
                </Card>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <Badge variant="secondary" className="font-mono">{producto.sku}</Badge>
                    {producto.terminacion && <Badge variant="outline">{producto.terminacion}</Badge>}
                    {!producto.activo && <Badge variant="destructive">No disponible</Badge>}
                  </div>

                  <h1
                    className="text-3xl md:text-4xl font-bold text-foreground mb-4"
                    style={{ letterSpacing: '-0.02em' }}
                  >
                    {producto.nombre}
                  </h1>

                  {conPrecio ? (
                    <div className="mb-6">
                      <p className="text-4xl font-bold text-primary">
                        {formatearPrecio(producto.precio)}
                      </p>
                      <p className="text-sm font-medium text-foreground mt-1">
                        {unidad.porUnidad}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Precio de lista sin IVA. Los pedidos se envían como solicitud y la empresa
                        los confirma.
                      </p>
                    </div>
                  ) : (
                    <div className="mb-6 p-4 rounded-xl bg-muted border border-border">
                      <p className="text-lg font-semibold text-foreground">Consultar precio</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Este artículo figura en el catálogo sin precio de lista.
                      </p>
                    </div>
                  )}


                  {conPrecio ? (
                    <div className="flex flex-col sm:flex-row gap-3 mb-8">
                      <div className="relative">
                        <Input
                          type="number"
                          min="1"
                          value={cantidad}
                          onChange={(e) => setCantidad(Math.max(1, Number(e.target.value) || 1))}
                          aria-label={`Cantidad en ${unidad.pide}`}
                          className="w-full sm:w-32 h-12 pr-14 text-base"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted-foreground pointer-events-none">
                          {unidad.corto}
                        </span>
                      </div>
                      <Button
                        size="lg"
                        className="flex-1 h-12 transition-all duration-200 active:scale-[0.98] hover:shadow-md hover:shadow-primary/20"
                        onClick={() => agregar(producto, cantidad)}
                      >
                        <ShoppingCart className="w-5 h-5 mr-2" />
                        Agregar a la solicitud
                      </Button>
                    </div>
                  ) : (
                    <Button size="lg" variant="outline" asChild className="mb-8 h-12">
                      <Link to="/contacto">
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Consultar por este artículo
                      </Link>
                    </Button>
                  )}

                  <Card>
                    <CardContent className="p-0 divide-y divide-border">
                      {ficha.map(([etiqueta, valor]) => (
                        <div key={etiqueta} className="flex justify-between gap-4 px-4 py-3 text-sm">
                          <span className="text-muted-foreground">{etiqueta}</span>
                          <span className="font-medium text-foreground text-right">{valor}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}

            {relacionados.length > 0 && (
              <section className="mt-16">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Otros productos de la misma categoría
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {relacionados.map((r) => (
                    <Link key={r.id} to={`/catalogo/${r.sku}`}>
                      <Card className="h-full p-4 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
                        <p className="text-xs font-mono text-muted-foreground mb-1">{r.sku}</p>
                        <p className="text-sm font-medium text-foreground line-clamp-2">{r.nombre}</p>
                        <p className="text-primary font-bold mt-2">
                          {formatearPrecio(r.precio) || 'Consultar'}
                        </p>
                      </Card>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ProductoDetallePage;
