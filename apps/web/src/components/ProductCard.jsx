import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { formatearPrecio, tienePrecio, unidadInfo } from '@/lib/formato';
import { ShoppingCart, Check, MessageCircle } from 'lucide-react';

/**
 * Card de producto.
 *
 * Cambios respecto de la versión anterior, todos por fidelidad al catálogo:
 *   · Se muestra el SKU: en ferretería el cliente busca por código.
 *   · La unidad de venta es protagonista. "$12.320 por MIL unidades" no es lo
 *     mismo que "$12.320". Sin esto el precio se malinterpreta.
 *   · Sin precio no es precio cero: se muestra "Consultar precio" y el botón
 *     cambia a consulta.
 *   · No se muestra inventario: todo producto publicado se puede pedir con una
 *     solicitud de cotización.
 *
 * La estética, el hover con y:-6, el glow-on-hover y el feedback de "¡Agregado!"
 * se conservan tal cual estaban.
 */
const ProductCard = ({ product, onAddToCart }) => {
  const [cantidad, setCantidad] = useState(1);
  const [recienAgregado, setRecienAgregado] = useState(false);
  // Si la URL de la imagen real falla (404, dominio caído, etc.), la foto se
  // oculta y la tarjeta queda sólo con texto, sin ícono de "imagen rota".
  const [imagenRota, setImagenRota] = useState(false);

  const unidad = unidadInfo(product.unidad_venta);
  const conPrecio = tienePrecio(product);
  const hayImagenReal = !!product.imagen && !imagenRota;

  const handleAdd = () => {
    if (cantidad < 1) return;
    onAddToCart(product, cantidad);
    setCantidad(1);
    setRecienAgregado(true);
    setTimeout(() => setRecienAgregado(false), 1200);
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl glow-on-hover">
        {/* Foto: sólo si el producto tiene una real. Sin foto, la tarjeta
            muestra directamente código, nombre y precio. */}
        {hayImagenReal && (
          <Link to={`/catalogo/${product.sku}`} className="block">
            <div className="aspect-square overflow-hidden rounded-t-xl relative bg-muted">
              <motion.img
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                src={product.imagen}
                alt={product.nombre}
                loading="lazy"
                className="w-full h-full object-cover"
                onError={() => setImagenRota(true)}
              />
              {product.activo === false && (
                <div className="absolute inset-0 bg-background/70 flex items-center justify-center backdrop-blur-[1px]">
                  <Badge variant="destructive">No disponible</Badge>
                </div>
              )}
            </div>
          </Link>
        )}

        <CardContent className="flex-1 p-4">
          <div className="flex flex-wrap gap-1.5 mb-3">
            <Badge variant="secondary" className="font-mono text-[11px]">
              {product.sku}
            </Badge>
            {product.terminacion && (
              <Badge variant="outline" className="text-[11px]">
                {product.terminacion}
              </Badge>
            )}
            {product.activo === false && !hayImagenReal && (
              <Badge variant="destructive" className="text-[11px]">No disponible</Badge>
            )}
          </div>

          <Link to={`/catalogo/${product.sku}`}>
            <h3 className="text-base font-semibold text-foreground mb-1 leading-snug line-clamp-2 hover:text-primary transition-colors">
              {product.nombre}
            </h3>
          </Link>

          <div className="flex flex-wrap gap-1.5 mb-3 text-xs text-muted-foreground">
            {product.medida && <span className="bg-muted px-2 py-0.5 rounded">{product.medida}</span>}
            {product.empaque && (
              <span className="bg-muted px-2 py-0.5 rounded">x{product.empaque} por bulto</span>
            )}
          </div>

          {conPrecio ? (
            <div>
              <p className="text-2xl font-bold text-primary leading-tight">
                {formatearPrecio(product.precio)}
              </p>
              <p className="text-xs font-medium text-secondary-foreground bg-secondary/20 inline-block px-2 py-0.5 rounded mt-1">
                {unidad.porUnidad} · sin IVA
              </p>
            </div>
          ) : (
            <p className="text-lg font-semibold text-muted-foreground">Consultar precio</p>
          )}
        </CardContent>

        <CardFooter className="p-4 pt-0 flex flex-col gap-3">
          {conPrecio ? (
            <div className="flex items-center gap-2 w-full">
              <div className="relative">
                <Input
                  type="number"
                  min="1"
                  value={cantidad}
                  onChange={(e) => setCantidad(Math.max(1, Number(e.target.value) || 1))}
                  aria-label={`Cantidad en ${unidad.pide}`}
                  className="w-24 pr-11 transition-all duration-200"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-muted-foreground pointer-events-none">
                  {unidad.corto}
                </span>
              </div>

              <Button
                onClick={handleAdd}
                className="flex-1 relative overflow-hidden transition-all duration-200 active:scale-[0.96]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {recienAgregado ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-center"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      ¡Agregado!
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-center"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Agregar
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </div>
          ) : (
            <Button variant="outline" asChild className="w-full transition-all duration-200">
              <Link to="/contacto">
                <MessageCircle className="w-4 h-4 mr-2" />
                Consultar precio
              </Link>
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
