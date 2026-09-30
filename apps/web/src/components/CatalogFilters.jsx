import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { ORDENES } from '@/lib/services/catalogo';
import { unidadInfo } from '@/lib/formato';
import { Search, SlidersHorizontal, X } from 'lucide-react';

/**
 * Filtros del catálogo. Todos viajan a PostgreSQL (rpc_buscar_productos); acá
 * sólo se arma el estado. Mismo lenguaje visual que la barra que ya existía:
 * card redondeada, borde, controles de h-12.
 */
const CatalogFilters = ({ filtros, setFiltros, facetas, total, loading }) => {
  const [abierto, setAbierto] = React.useState(false);

  const set = (campo) => (valor) =>
    setFiltros((prev) => ({ ...prev, [campo]: valor, pagina: 1 }));

  const limpiar = () =>
    setFiltros({
      busqueda: '', categoriaId: 'all', subcategoria: 'all', unidad: 'all',
      terminacion: 'all', precioMin: null, precioMax: null,
      soloConPrecio: false, orden: 'relevancia', pagina: 1,
    });

  const activos = [
    filtros.categoriaId !== 'all' && 'categoría',
    filtros.subcategoria !== 'all' && 'familia',
    filtros.unidad !== 'all' && 'unidad',
    filtros.terminacion !== 'all' && 'terminación',
    (filtros.precioMin || filtros.precioMax) && 'precio',
  ].filter(Boolean);

  return (
    <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
      <div className="p-4 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o código (ej. 128490, tornillo trompeta)"
            value={filtros.busqueda}
            onChange={(e) => set('busqueda')(e.target.value)}
            className="pl-11 h-12 text-base text-foreground bg-background"
          />
          {filtros.busqueda && (
            <button
              onClick={() => set('busqueda')('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Limpiar búsqueda"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <Select value={filtros.orden} onValueChange={set('orden')}>
          <SelectTrigger className="w-full lg:w-[210px] h-12 text-foreground bg-background">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ORDENES.map((o) => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          variant={abierto ? 'default' : 'outline'}
          onClick={() => setAbierto((v) => !v)}
          className="h-12 transition-all duration-200 active:scale-[0.98]"
        >
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filtros
          {activos.length > 0 && (
            <Badge variant="secondary" className="ml-2 h-5 px-1.5">{activos.length}</Badge>
          )}
        </Button>
      </div>

      <AnimatePresence initial={false}>
        {abierto && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-border bg-muted/30"
          >
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Categoría</Label>
                <Select value={filtros.categoriaId} onValueChange={set('categoriaId')}>
                  <SelectTrigger className="h-11 bg-background text-foreground">
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas las categorías</SelectItem>
                    {(facetas.categorias || []).map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.nombre} ({c.total})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Familia</Label>
                <Select value={filtros.subcategoria} onValueChange={set('subcategoria')}>
                  <SelectTrigger className="h-11 bg-background text-foreground">
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent className="max-h-72">
                    <SelectItem value="all">Todas las familias</SelectItem>
                    {(facetas.subcategorias || []).slice(0, 200).map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Unidad de venta</Label>
                <Select value={filtros.unidad} onValueChange={set('unidad')}>
                  <SelectTrigger className="h-11 bg-background text-foreground">
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    {(facetas.unidades || []).map((u) => (
                      <SelectItem key={u} value={u}>
                        {u} · {unidadInfo(u).etiqueta}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Terminación</Label>
                <Select value={filtros.terminacion} onValueChange={set('terminacion')}>
                  <SelectTrigger className="h-11 bg-background text-foreground">
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent className="max-h-72">
                    <SelectItem value="all">Todas</SelectItem>
                    {(facetas.terminaciones || []).slice(0, 200).map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Precio desde</Label>
                <Input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={filtros.precioMin ?? ''}
                  onChange={(e) => set('precioMin')(e.target.value ? Number(e.target.value) : null)}
                  className="h-11 bg-background text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Precio hasta</Label>
                <Input
                  type="number"
                  min="0"
                  placeholder="Sin tope"
                  value={filtros.precioMax ?? ''}
                  onChange={(e) => set('precioMax')(e.target.value ? Number(e.target.value) : null)}
                  className="h-11 bg-background text-foreground"
                />
              </div>

            </div>

            <div className="px-4 pb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {loading ? 'Buscando...' : `${total.toLocaleString('es-AR')} productos`}
              </p>
              {activos.length > 0 && (
                <Button variant="ghost" size="sm" onClick={limpiar}>
                  <X className="w-4 h-4 mr-1" />
                  Limpiar filtros
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CatalogFilters;
