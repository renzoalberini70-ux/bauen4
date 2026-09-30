import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import { crearEmpleado } from '@/lib/adminApi';
import { UserPlus } from 'lucide-react';
import { toast } from 'sonner';

const ESTADO_INICIAL = {
  email: '',
  password: '',
  passwordConfirm: '',
  nombre: '',
  apellido: '',
  telefono: '',
};

/**
 * Alta de empleados. Sólo la ve el administrador y, aunque alguien montara
 * este componente a la fuerza, la Edge Function rechaza la llamada si quien
 * la hace no es admin activo.
 */
const CrearEmpleadoDialog = ({ open, onOpenChange, onCreado }) => {
  const [form, setForm] = useState(ESTADO_INICIAL);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (campo) => (e) => setForm((prev) => ({ ...prev, [campo]: e.target.value }));

  const cerrar = (abierto) => {
    if (!abierto) {
      setForm(ESTADO_INICIAL);
      setError('');
    }
    onOpenChange(abierto);
  };

  const handleSubmit = async () => {
    setError('');

    if (!form.email.includes('@')) {
      setError('Ingresá un email válido.');
      return;
    }
    if (form.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (form.password !== form.passwordConfirm) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setLoading(true);
    try {
      await crearEmpleado({
        email: form.email.trim(),
        password: form.password,
        nombre: form.nombre,
        apellido: form.apellido,
        telefono: form.telefono,
      });
      toast.success('Empleado creado correctamente');
      cerrar(false);
      onCreado?.();
    } catch (err) {
      setError(err.message || 'No se pudo crear el empleado');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={cerrar}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-primary" />
            Crear cuenta de empleado
          </DialogTitle>
          <DialogDescription>
            La cuenta se crea ya confirmada y con rol de empleado. Pasale estas credenciales a la
            persona para que inicie sesión y cambie la contraseña.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {error && <ErrorAlert message={error} />}

          <div className="space-y-2">
            <Label htmlFor="emp-email">Email *</Label>
            <Input
              id="emp-email"
              type="email"
              value={form.email}
              onChange={set('email')}
              placeholder="empleado@empresa.com"
              className="text-foreground"
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="emp-nombre">Nombre</Label>
              <Input id="emp-nombre" value={form.nombre} onChange={set('nombre')} className="text-foreground" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emp-apellido">Apellido</Label>
              <Input id="emp-apellido" value={form.apellido} onChange={set('apellido')} className="text-foreground" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="emp-telefono">Teléfono</Label>
            <Input id="emp-telefono" value={form.telefono} onChange={set('telefono')} className="text-foreground" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="emp-pass">Contraseña * (mín. 8)</Label>
              <Input
                id="emp-pass"
                type="password"
                value={form.password}
                onChange={set('password')}
                placeholder="••••••••"
                className="text-foreground"
                autoComplete="new-password"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emp-pass2">Repetir contraseña *</Label>
              <Input
                id="emp-pass2"
                type="password"
                value={form.passwordConfirm}
                onChange={set('passwordConfirm')}
                placeholder="••••••••"
                className="text-foreground"
                autoComplete="new-password"
              />
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => cerrar(false)} disabled={loading}>
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="transition-all duration-200 active:scale-[0.98]"
          >
            {loading ? 'Creando...' : 'Crear empleado'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CrearEmpleadoDialog;
