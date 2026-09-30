import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import ConfirmDialog from '@/components/ConfirmDialog.jsx';
import supabase from '@/lib/supabaseClient';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const GestionCategorias = () => {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [selectedCategoria, setSelectedCategoria] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [categoriaToDelete, setCategoriaToDelete] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formData, setFormData] = useState({ nombre: '', descripcion: '' });

  useEffect(() => {
    loadCategorias();
  }, []);

  useEffect(() => {
    if (formOpen) {
      if (selectedCategoria) {
        setFormData({
          nombre: selectedCategoria.nombre || '',
          descripcion: selectedCategoria.descripcion || '',
        });
      } else {
        setFormData({ nombre: '', descripcion: '' });
      }
    }
  }, [formOpen, selectedCategoria]);

  const loadCategorias = async () => {
    try {
      setLoading(true);
      setError('');
      const { data, error } = await supabase
        .from('categorias')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) throw error;
      setCategorias(data || []);
    } catch (err) {
      console.error('Error detallado al cargar categorías:', err);
      setError(err.message || 'Error al cargar las categorías');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nombre.trim()) {
      toast.error('El nombre de la categoría es requerido');
      return;
    }

    setFormLoading(true);

    try {
      const data = {
        nombre: formData.nombre.trim(),
        descripcion: formData.descripcion.trim(),
      };

      if (selectedCategoria) {
        const { error } = await supabase.from('categorias').update(data).eq('id', selectedCategoria.id);
        if (error) throw error;
        toast.success('Categoría actualizada correctamente');
      } else {
        const { error } = await supabase.from('categorias').insert(data);
        if (error) throw error;
        toast.success('Categoría creada correctamente');
      }
      loadCategorias();
      setFormOpen(false);
    } catch (err) {
      console.error('Error detallado al guardar categoría:', err);
      
      const errorDetails = err.data && Object.keys(err.data).length > 0 
        ? JSON.stringify(err.data) 
        : err.message;
        
      toast.error(`Error: ${errorDetails}`);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const { error } = await supabase.from('categorias').delete().eq('id', categoriaToDelete.id);
      if (error) throw error;
      toast.success('Categoría eliminada correctamente');
      loadCategorias();
    } catch (err) {
      console.error('Error detallado al eliminar categoría:', err);
      toast.error(err.message || 'Error al eliminar la categoría');
    } finally {
      setDeleteDialogOpen(false);
      setCategoriaToDelete(null);
    }
  };

  if (loading) return <LoadingSpinner text="Cargando categorías..." />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-foreground">Gestión de categorías</h2>
          <Button
            onClick={() => {
              setSelectedCategoria(null);
              setFormOpen(true);
            }}
            className="transition-all duration-200 active:scale-[0.98]"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nueva categoría
          </Button>
        </div>

        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categorias.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center text-muted-foreground py-12">
                    <p className="font-medium text-lg">No hay categorías</p>
                    <p className="text-sm mt-1">Crea una nueva categoría para organizar productos.</p>
                  </TableCell>
                </TableRow>
              ) : (
                categorias.map((categoria) => (
                  <TableRow key={categoria.id}>
                    <TableCell className="font-medium">{categoria.nombre}</TableCell>
                    <TableCell className="text-muted-foreground">{categoria.descripcion || 'N/A'}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => {
                            setSelectedCategoria(categoria);
                            setFormOpen(true);
                          }}
                          className="h-8 w-8 transition-all duration-200"
                        >
                          <Pencil className="w-4 h-4 text-muted-foreground" />
                        </Button>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => {
                            setCategoriaToDelete(categoria);
                            setDeleteDialogOpen(true);
                          }}
                          className="h-8 w-8 transition-all duration-200 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedCategoria ? 'Editar categoría' : 'Nueva categoría'}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre *</Label>
              <Input
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea
                id="descripcion"
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                rows={3}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setFormOpen(false)} disabled={formLoading}>
                Cancelar
              </Button>
              <Button type="submit" disabled={formLoading}>
                {formLoading ? 'Guardando...' : selectedCategoria ? 'Actualizar' : 'Crear'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Eliminar categoría"
        description={`¿Estás seguro de que deseas eliminar la categoría "${categoriaToDelete?.nombre}"?`}
        onConfirm={handleDelete}
        confirmText="Eliminar"
      />
    </>
  );
};

export default GestionCategorias;