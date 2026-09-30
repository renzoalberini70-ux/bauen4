import React, { useEffect, useRef, useState } from 'react';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import supabase from '@/lib/supabaseClient';
import { UNIDADES } from '@/lib/formato';
import { subirImagenProducto } from '@/lib/services/imagenes';
import { ImagePlus, X } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Alta y edición de productos.
 *
 * Usa EXACTAMENTE la misma estructura que los productos importados del PDF, así
 * que lo que se crea acá aparece en el catálogo, la búsqueda, los filtros y el
 * detalle sin ningún paso extra. Antes "Nuevo producto" escribía un subconjunto
 * de campos y el producto quedaba a medias.
 *
 * Al guardar se marca editado_manual = true: la próxima importación mensual
 * actualiza el precio pero no pisa el nombre ni los atributos que cargó el
 * administrador a mano.
 */
const VACIO = {
  sku: '', nombre: '', descripcion: '', categoria_id: '', subcategoria: '',
  precio: '', unidad_venta: 'UNI', terminacion: '', medida: '', empaque: '',
  articulo: '', imagen: '', activo: true, destacado: false,
};

const ProductForm = ({ open, onOpenChange, producto, onGuardado }) => {
  const [form, setForm] = useState(VACIO);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [subiendoImagen, setSubiendoImagen] = useState(false);
  const [previewRota, setPreviewRota] = useState(false);
  const inputImagenRef = useRef(null);

  const esEdicion = !!producto?.id;

  useEffect(() => {
    if (!open) return;
    setError('');
    setPreviewRota(false);
    setForm(
      producto
        ? {
            ...VACIO,
            ...producto,
            precio: producto.precio ?? '',
            empaque: producto.empaque ?? '',
            categoria_id: producto.categoria_id || '',
          }
        : VACIO
    );

    supabase
      .from('categorias')
      .select('id, nombre')
      .order('nombre')
      .then(({ data }) => setCategorias(data || []));
  }, [open, producto]);

  const set = (campo) => (valor) => setForm((prev) => ({ ...prev, [campo]: valor }));
  const setInput = (campo) => (e) => set(campo)(e.target.value);

  const elegirImagen = async (e) => {
    const archivo = e.target.files?.[0];
    if (inputImagenRef.current) inputImagenRef.current.value = '';
    if (!archivo) return;
    setError('');
    setSubiendoImagen(true);
    try {
      const url = await subirImagenProducto(archivo, form.sku);
      setPreviewRota(false);
      set('imagen')(url);
      toast.success('Imagen subida. Guardá el producto para aplicarla.');
    } catch (err) {
      setError(err.message || 'No se pudo subir la imagen');
    } finally {
      setSubiendoImagen(false);
    }
  };

  const guardar = async () => {
    setError('');

    if (!form.sku.trim()) return setError('El código/SKU es obligatorio: es lo que identifica al producto.');
    if (!form.nombre.trim()) return setError('El nombre es obligatorio.');
    if (form.precio !== '' && Number(form.precio) < 0) return setError('El precio no puede ser negativo.');

    const payload = {
      sku: form.sku.trim(),
      codigo_producto: form.sku.trim(),
      nombre: form.nombre.trim(),
      descripcion: form.descripcion?.trim() || null,
      categoria_id: form.categoria_id || null,
      subcategoria: form.subcategoria?.trim() || null,
      // Vacío = sin precio de lista ("Consultar precio"), no precio cero.
      precio: form.precio === '' ? null : Number(form.precio),
      unidad_venta: form.unidad_venta,
      terminacion: form.terminacion?.trim() || null,
      medida: form.medida?.trim() || null,
      empaque: form.empaque === '' ? null : Number(form.empaque),
      articulo: form.articulo?.trim() || null,
      imagen: form.imagen?.trim() || null,
      activo: !!form.activo,
      destacado: !!form.destacado,
      editado_manual: true,
      requiere_revision: false,
    };


    setLoading(true);
    try {
      const { error: err } = esEdicion
        ? await supabase.from('productos').update(payload).eq('id', producto.id)
        : await supabase.from('productos').insert(payload);

      if (err) {
        if (err.code === '23505') throw new Error('Ya existe un producto con ese código/SKU.');
        throw err;
      }

      toast.success(esEdicion ? 'Producto actualizado' : 'Producto creado y publicado en el catálogo');
      onOpenChange(false);
      onGuardado?.();
    } catch (err) {
      setError(err.message || 'No se pudo guardar el producto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{esEdicion ? 'Editar producto' : 'Nuevo producto'}</DialogTitle>
          <DialogDescription>
            Los campos siguen la misma estructura de la lista de precios, así el producto queda
            integrado al catálogo, a la búsqueda y a los filtros.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {error && <ErrorAlert message={error} />}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sku">Código / SKU *</Label>
              <Input id="sku" value={form.sku} onChange={setInput('sku')} placeholder="128490" className="font-mono" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="nombre">Nombre / descripción del artículo *</Label>
              <Input id="nombre" value={form.nombre} onChange={setInput('nombre')} placeholder="Tornillo FIX Cza.Philips Pta.Aguja 3.5x16mm" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="categoria">Categoría</Label>
              <Select value={form.categoria_id} onValueChange={set('categoria_id')}>
                <SelectTrigger id="categoria"><SelectValue placeholder="Sin categoría" /></SelectTrigger>
                <SelectContent className="max-h-72">
                  {categorias.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subcategoria">Familia</Label>
              <Input id="subcategoria" value={form.subcategoria} onChange={setInput('subcategoria')} placeholder="TORNILLOS PARA DURLOCK" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="precio">Precio de lista (sin IVA)</Label>
              <Input id="precio" type="number" step="0.001" min="0" value={form.precio} onChange={setInput('precio')} placeholder="Vacío = consultar precio" />
              <p className="text-xs text-muted-foreground">Dejalo vacío si el artículo no tiene precio publicado.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="unidad">Unidad de venta *</Label>
              <Select value={form.unidad_venta} onValueChange={set('unidad_venta')}>
                <SelectTrigger id="unidad"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(UNIDADES).map(([codigo, info]) => (
                    <SelectItem key={codigo} value={codigo}>{codigo} · {info.etiqueta}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">El precio se entiende {UNIDADES[form.unidad_venta]?.porUnidad}.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="empaque">Cantidad por bulto</Label>
              <Input id="empaque" type="number" step="0.01" min="0" value={form.empaque} onChange={setInput('empaque')} placeholder="20" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="terminacion">Terminación</Label>
              <Input id="terminacion" value={form.terminacion} onChange={setInput('terminacion')} placeholder="Cincado / Negro / Mate" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="medida">Medida</Label>
              <Input id="medida" value={form.medida} onChange={setInput('medida')} placeholder="3,5x16mm" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="articulo">Artículo del fabricante</Label>
              <Input id="articulo" value={form.articulo} onChange={setInput('articulo')} placeholder="PLN2AN" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción ampliada</Label>
            <Textarea id="descripcion" rows={3} value={form.descripcion} onChange={setInput('descripcion')} className="resize-none" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="imagen">Imagen</Label>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="w-24 h-24 shrink-0 rounded-lg border border-border bg-muted/40 overflow-hidden flex items-center justify-center">
                {form.imagen && !previewRota ? (
                  <img
                    src={form.imagen}
                    alt="Vista previa"
                    className="w-full h-full object-cover"
                    onError={() => setPreviewRota(true)}
                  />
                ) : (
                  <ImagePlus className="w-6 h-6 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <input
                  ref={inputImagenRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="hidden"
                  onChange={elegirImagen}
                />
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={subiendoImagen || loading}
                    onClick={() => inputImagenRef.current?.click()}
                  >
                    <ImagePlus className="w-4 h-4 mr-2" />
                    {subiendoImagen ? 'Subiendo...' : form.imagen ? 'Cambiar imagen' : 'Subir imagen'}
                  </Button>
                  {form.imagen && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={subiendoImagen || loading}
                      onClick={() => { set('imagen')(''); setPreviewRota(false); }}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Quitar
                    </Button>
                  )}
                </div>
                <Input
                  id="imagen"
                  value={form.imagen || ''}
                  onChange={(e) => { setPreviewRota(false); setInput('imagen')(e); }}
                  placeholder="O pegá una URL: https://..."
                />
                <p className="text-xs text-muted-foreground">
                  JPG, PNG, WEBP o GIF de hasta 5 MB. {previewRota && 'No se pudo cargar la imagen de esa URL: en el catálogo se va a ver la ilustración genérica.'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-2">
            <div className="flex items-center gap-3">
              <Switch id="activo" checked={form.activo} onCheckedChange={set('activo')} />
              <Label htmlFor="activo">Visible en el catálogo</Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch id="destacado" checked={form.destacado} onCheckedChange={set('destacado')} />
              <Label htmlFor="destacado">Destacado</Label>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>Cancelar</Button>
          <Button onClick={guardar} disabled={loading || subiendoImagen} className="transition-all duration-200 active:scale-[0.98]">
            {loading ? 'Guardando...' : esEdicion ? 'Guardar cambios' : 'Crear producto'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProductForm;
