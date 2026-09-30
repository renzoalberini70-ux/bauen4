import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '@/components/ProductCard.jsx';
import CatalogFilters from '@/components/CatalogFilters.jsx';
import Paginacion from '@/components/Paginacion.jsx';
import ProductoSkeleton from '@/components/ProductoSkeleton.jsx';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import { Button } from '@/components/ui/button';
import { useProductos, useFacetas } from '@/hooks/useProductos';
import { useReducedMotion, variantesGrilla, variantesItem } from '@/hooks/useReducedMotion';
import { PackageSearch, RefreshCw } from 'lucide-react';

const FILTROS_INICIALES = {
  busqueda: '',
  categoriaId: 'all',
  subcategoria: 'all',
  unidad: 'all',
  terminacion: 'all',
  precioMin: null,
  precioMax: null,
  soloConPrecio: false,
  orden: 'relevancia',
  pagina: 1,
};

/**
 * Catálogo.
 *
 * Reescrito para que escale a los ~2.800 productos del PDF:
 *   · Búsqueda, filtros, orden y conteo se resuelven en PostgreSQL.
 *   · Se piden 24 productos por página, nunca la tabla entera.
 *   · El stagger de Framer Motion se limita a los primeros 12 elementos: con
 *     24 cards animadas a la vez, un celular de gama media se traba.
 *   · Se respeta prefers-reduced-motion.
 */
const ProductCatalog = ({ onAddToCart, filtrosIniciales = {} }) => {
  const [filtros, setFiltros] = useState({ ...FILTROS_INICIALES, ...filtrosIniciales });
  const facetas = useFacetas();
  const reducido = useReducedMotion();
  const { productos, total, paginas, loading, error, recargar, porPagina } = useProductos(filtros);

  const grilla = variantesGrilla(reducido);
  const item = variantesItem(reducido);

  return (
    <div className="space-y-6">
      <CatalogFilters
        filtros={filtros}
        setFiltros={setFiltros}
        facetas={facetas}
        total={total}
        loading={loading}
      />

      {error && (
        <div className="space-y-3">
          <ErrorAlert message={error} />
          <Button variant="outline" onClick={recargar}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Reintentar
          </Button>
        </div>
      )}

      {!error && !loading && (
        <p className="text-sm text-muted-foreground">
          {total.toLocaleString('es-AR')} producto{total === 1 ? '' : 's'}
          {filtros.busqueda ? ` para "${filtros.busqueda}"` : ''}
          <span className="ml-2 text-xs">· Precios sin IVA</span>
        </p>
      )}

      {loading ? (
        <ProductoSkeleton cantidad={8} />
      ) : (
        <AnimatePresence mode="wait">
          {productos.length === 0 && !error ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="text-center py-20 bg-muted/30 rounded-2xl border border-dashed border-border"
            >
              <PackageSearch className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-30" />
              <p className="text-xl font-medium text-foreground">No encontramos productos</p>
              <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                Probá con el código de 6 dígitos del catálogo, o quitá alguno de los filtros.
              </p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => setFiltros(FILTROS_INICIALES)}
              >
                Ver todo el catálogo
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key={`grid-${filtros.pagina}-${filtros.orden}`}
              initial="hidden"
              animate="show"
              variants={grilla}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {productos.map((producto, i) => (
                <motion.div
                  key={producto.id}
                  variants={item}
                  // Sólo se animan las primeras 12: el resto aparece directo.
                  custom={i}
                  initial={i < 12 ? 'hidden' : false}
                  animate="show"
                >
                  <ProductCard product={producto} onAddToCart={onAddToCart} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      <Paginacion
        pagina={filtros.pagina}
        paginas={paginas}
        total={total}
        porPagina={porPagina}
        onCambiar={(p) => setFiltros((prev) => ({ ...prev, pagina: p }))}
      />
    </div>
  );
};

export default ProductCatalog;
