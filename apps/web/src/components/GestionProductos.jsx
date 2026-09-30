import React, { useCallback, useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import ProductForm from '@/components/ProductForm.jsx';
import ConfirmDialog from '@/components/ConfirmDialog.jsx';
import Paginacion from '@/components/Paginacion.jsx';
import supabase from '@/lib/supabaseClient';
import { buscarProductos } from '@/lib/services/catalogo';
import { formatearPrecio } from '@/lib/formato';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Plus, Pencil, Trash2, Search, AlertTriangle, EyeOff, Eye } from 'lucide-react';
import { toast } from 'sonner';

const POR_PAGINA = 20;

/**
 * Gestión de productos.
 *
 * Usa la misma RPC que el catálogo público, con búsqueda y paginación en el
 * servidor, e incluye los inactivos.
 *
 * No se maneja inventario: los productos se publican y los clientes mandan
 * solicitudes. Crear, editar precios y borrar es sólo del admin (lo impone RLS).
 */
const GestionProductos = () => {
  const { esAdmin } = useAuth();

  const [productos, setProductos] = useState([]);
  const [total, setTotal] = useState(0);
  const [paginas, setPaginas] = useState(1);
  const [pagina, setPagina] = useState(1);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [formOpen, setFormOpen] = useState(false);
  const [seleccionado, setSeleccionado] = useState(null);
  const [borrarOpen, setBorrarOpen] = useState(false);
  const [aBorrar, setABorrar] = useState(null);

  const cargar = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await buscarProductos({
        busqueda,
        orden: busqueda ? 'relevancia' : 'recientes',
        pagina,
        porPagina: POR_PAGINA,
        incluirInactivos: true,
        soloConPrecio: filtroEstado === 'con_precio',
      });

      let items = data.items || [];
      if (filtroEstado === 'inactivos') items = items.filter((p) => !p.activo);
      if (filtroEstado === 'sin_precio') items = items.filter((p) => p.precio === null);
      if (filtroEstado === 'revision') items = items.filter((p) => p.requiere_revision);

      setProductos(items);
      setTotal(data.total || 0);
      setPaginas(data.paginas || 1);
    } catch (err) {
      setError(err.message || 'Error al cargar los productos');
    } finally {
      setLoading(false);
    }
  }, [busqueda, pagina, filtroEstado]);

  useEffect(() => {
    const t = setTimeout(cargar, busqueda ? 350 : 0);
    return () => clearTimeout(t);
  }, [cargar, busqueda]);

  const alternarActivo = async (producto) => {
    try {
      const { error: err } = await supabase
        .from('productos')
        .update({ activo: !producto.activo })
        .eq('id', producto.id);
      if (err) throw err;
      toast.success(producto.activo ? 'Producto oculto del catálogo' : 'Producto publicado');
      cargar();
    } catch (err) {
      toast.error(err.message || 'No se pudo cambiar el estado');
    }
  };

  const borrar = async () => {
    const objetivo = aBorrar;
    setBorrarOpen(false);
    setABorrar(null);
    if (!objetivo) return;
    try {
      const { error: err } = await supabase.from('productos').delete().eq('id', objetivo.id);
      if (err) throw err;
      toast.success('Producto eliminado');
      cargar();
    } catch (err) {
      toast.error(
        err.code === '23503'
          ? 'No se puede borrar: el producto figura en solicitudes. Desactivalo en su lugar.'
          : err.message || 'Error al eliminar el producto'
      );
    }
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Gestión de productos</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {total.toLocaleString('es-AR')} productos en el catálogo · precios sin IVA
            </p>
          </div>

          {esAdmin && (
            <Button
              onClick={() => { setSeleccionado(null); setFormOpen(true); }}
              className="transition-all duration-200 active:scale-[0.98] hover:shadow-md hover:shadow-primary/20"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nuevo producto
            </Button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 bg-card p-4 rounded-2xl border border-border shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre o código..."
              value={busqueda}
              onChange={(e) => { setBusqueda(e.target.value); setPagina(1); }}
              className="pl-11 h-11 bg-background text-foreground"
            />
          </div>

          <Select value={filtroEstado} onValueChange={(v) => { setFiltroEstado(v); setPagina(1); }}>
            <SelectTrigger className="w-full sm:w-[220px] h-11 bg-background text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="con_precio">Con precio</SelectItem>
              <SelectItem value="sin_precio">Sin precio</SelectItem>
              <SelectItem value="inactivos">Ocultos del catálogo</SelectItem>
              <SelectItem value="revision">Requieren revisión</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {error && <ErrorAlert message={error} />}

        {loading ? (
          <LoadingSpinner text="Cargando productos..." />
        ) : (
          <div className="rounded-lg border border-border bg-card overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>Producto</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead>Unidad</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {productos.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground py-10">
                      No se encontraron productos con ese criterio
                    </TableCell>
                  </TableRow>
                ) : (
                  productos.map((p) => (
                    <TableRow key={p.id} className={!p.activo ? 'opacity-60' : ''}>
                      <TableCell className="font-mono text-xs">{p.sku}</TableCell>

                      <TableCell className="max-w-xs">
                        <p className="font-medium text-foreground truncate">{p.nombre}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {[p.terminacion, p.medida, p.categoria_nombre].filter(Boolean).join(' · ')}
                        </p>
                      </TableCell>

                      <TableCell>
                        {p.precio === null ? (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" />
                            Sin precio
                          </span>
                        ) : (
                          <span className="font-semibold">{formatearPrecio(p.precio)}</span>
                        )}
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline" className="text-[11px]">
                          {p.unidad_venta}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        {p.requiere_revision ? (
                          <Badge variant="destructive" className="text-[11px]">Revisar</Badge>
                        ) : p.activo ? (
                          <Badge variant="secondary" className="text-[11px]">Publicado</Badge>
                        ) : (
                          <Badge variant="outline" className="text-[11px]">Oculto</Badge>
                        )}
                      </TableCell>

                      <TableCell>
                        <div className="flex justify-end gap-1">
                          <Button
                            size="icon" variant="outline" className="h-8 w-8"
                            onClick={() => alternarActivo(p)}
                            title={p.activo ? 'Ocultar del catálogo' : 'Publicar en el catálogo'}
                          >
                            {p.activo ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </Button>

                          {esAdmin && (
                            <>
                              <Button
                                size="icon" variant="outline" className="h-8 w-8"
                                onClick={() => { setSeleccionado(p); setFormOpen(true); }}
                                title="Editar"
                              >
                                <Pencil className="w-4 h-4" />
                              </Button>
                              <Button
                                size="icon" variant="outline"
                                className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                                onClick={() => { setABorrar(p); setBorrarOpen(true); }}
                                title="Eliminar"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}

        <Paginacion
          pagina={pagina}
          paginas={paginas}
          total={total}
          porPagina={POR_PAGINA}
          onCambiar={setPagina}
        />
      </div>

      <ProductForm
        open={formOpen}
        onOpenChange={setFormOpen}
        producto={seleccionado}
        onGuardado={cargar}
      />

      <ConfirmDialog
        open={borrarOpen}
        onOpenChange={setBorrarOpen}
        title="Eliminar producto"
        description={`Se va a eliminar "${aBorrar?.nombre || ''}" (${aBorrar?.sku || ''}). Si figura en solicitudes anteriores, conviene ocultarlo en vez de borrarlo.`}
        onConfirm={borrar}
        confirmText="Eliminar"
      />
    </>
  );
};

export default GestionProductos;
