import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import supabase from '@/lib/supabaseClient';
import { toast } from 'sonner';

const ClienteForm = ({ open, onOpenChange, cliente, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nombre_empresa: '',
    contacto: '',
    email: '',
    telefono: '',
    direccion: '',
    ciudad: '',
    provincia: '',
    limite_credito: '',
    saldo_actual: '',
    estado: 'true'
  });

  useEffect(() => {
    if (open) {
      if (cliente) {
        setFormData({
          nombre_empresa: cliente.nombre_empresa || '',
          contacto: cliente.contacto || '',
          email: cliente.email || '',
          telefono: cliente.telefono || '',
          direccion: cliente.direccion || '',
          ciudad: cliente.ciudad || '',
          provincia: cliente.provincia || '',
          limite_credito: cliente.limite_credito !== undefined ? cliente.limite_credito.toString() : '',
          saldo_actual: cliente.saldo_actual !== undefined ? cliente.saldo_actual.toString() : '',
          estado: cliente.estado === false ? 'false' : 'true'
        });
      } else {
        setFormData({
          nombre_empresa: '',
          contacto: '',
          email: '',
          telefono: '',
          direccion: '',
          ciudad: '',
          provincia: '',
          limite_credito: '',
          saldo_actual: '0',
          estado: 'true'
        });
      }
    }
  }, [open, cliente]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.nombre_empresa.trim() || !formData.contacto.trim() || !formData.email.trim()) {
      toast.error('Nombre de empresa, contacto y email son requeridos');
      return;
    }

    setLoading(true);

    try {
      const data = {
        nombre_empresa: formData.nombre_empresa.trim(),
        contacto: formData.contacto.trim(),
        email: formData.email.trim(),
        telefono: formData.telefono.trim(),
        direccion: formData.direccion.trim(),
        ciudad: formData.ciudad.trim(),
        provincia: formData.provincia.trim(),
        limite_credito: formData.limite_credito ? Number(formData.limite_credito) : 0,
        saldo_actual: formData.saldo_actual ? Number(formData.saldo_actual) : 0,
        estado: formData.estado === 'true',
      };

      if (cliente) {
        const { error } = await supabase.from('clientes').update(data).eq('id', cliente.id);
        if (error) throw error;
        toast.success('Cliente actualizado correctamente');
      } else {
        const { error } = await supabase.from('clientes').insert(data);
        if (error) throw error;
        toast.success('Cliente creado correctamente');
      }

      onSuccess();
      onOpenChange(false);
    } catch (error) {
      console.error('Error al guardar el cliente:', error);
      
      const errorDetails = error.data && Object.keys(error.data).length > 0 
        ? JSON.stringify(error.data) 
        : error.message;
        
      toast.error(`Error al guardar cliente: ${errorDetails}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{cliente ? 'Editar cliente' : 'Nuevo cliente'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre_empresa">Nombre de empresa *</Label>
              <Input
                id="nombre_empresa"
                value={formData.nombre_empresa}
                onChange={(e) => setFormData({ ...formData, nombre_empresa: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contacto">Contacto *</Label>
              <Input
                id="contacto"
                value={formData.contacto}
                onChange={(e) => setFormData({ ...formData, contacto: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefono">Teléfono</Label>
              <Input
                id="telefono"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="direccion">Dirección</Label>
            <Input
              id="direccion"
              value={formData.direccion}
              onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ciudad">Ciudad</Label>
              <Input
                id="ciudad"
                value={formData.ciudad}
                onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="provincia">Provincia</Label>
              <Input
                id="provincia"
                value={formData.provincia}
                onChange={(e) => setFormData({ ...formData, provincia: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="limite_credito">Límite de crédito</Label>
              <Input
                id="limite_credito"
                type="number"
                step="0.01"
                min="0"
                value={formData.limite_credito}
                onChange={(e) => setFormData({ ...formData, limite_credito: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="saldo_actual">Saldo actual</Label>
              <Input
                id="saldo_actual"
                type="number"
                step="0.01"
                value={formData.saldo_actual}
                onChange={(e) => setFormData({ ...formData, saldo_actual: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="estado">Estado</Label>
              <Select value={formData.estado} onValueChange={(val) => setFormData({ ...formData, estado: val })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="true">Activo</SelectItem>
                  <SelectItem value="false">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Guardando...' : cliente ? 'Actualizar' : 'Crear'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ClienteForm;