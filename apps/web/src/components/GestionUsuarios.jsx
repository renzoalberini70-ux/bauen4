import React, { useState, useEffect, useCallback } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import ConfirmDialog from '@/components/ConfirmDialog.jsx';
import CrearEmpleadoDialog from '@/components/CrearEmpleadoDialog.jsx';
import supabase from '@/lib/supabaseClient';
import { eliminarUsuario } from '@/lib/adminApi';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Trash2, UserPlus, Search, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

const LIMITE = 50;

const badgePorRol = {
  admin: { label: 'Administrador', variant: 'default' },
  empleado: { label: 'Empleado', variant: 'secondary' },
  cliente: { label: 'Cliente', variant: 'outline' },
};

const GestionUsuarios = () => {
  const { currentUser } = useAuth();

  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [filtroRol, setFiltroRol] = useState('all');

  const [crearOpen, setCrearOpen] = useState(false);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [usuarioToDelete, setUsuarioToDelete] = useState(null);

  const [roleChangeDialogOpen, setRoleChangeDialogOpen] = useState(false);
  const [usuarioToChangeRole, setUsuarioToChangeRole] = useState(null);
  const [newRoleToSet, setNewRoleToSet] = useState('');

  const loadUsuarios = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      let query = supabase
        .from('usuarios')
        .select('id, email, nombre, apellido, empresa, rol, estado, created_at, ultimo_acceso')
        .order('created_at', { ascending: false })
        .limit(LIMITE);

      if (filtroRol !== 'all') query = query.eq('rol', filtroRol);

      const termino = busqueda.trim();
      if (termino) {
        query = query.or(
          `email.ilike.%${termino}%,nombre.ilike.%${termino}%,apellido.ilike.%${termino}%,empresa.ilike.%${termino}%`
        );
      }

      const { data, error: queryError } = await query;
      if (queryError) throw queryError;

      setUsuarios(data || []);
    } catch (err) {
      setError(err.message || 'Error al cargar los usuarios');
    } finally {
      setLoading(false);
    }
  }, [busqueda, filtroRol]);

  useEffect(() => {
    const t = setTimeout(loadUsuarios, busqueda ? 300 : 0);
    return () => clearTimeout(t);
  }, [loadUsuarios, busqueda]);

  // Estado: ya no es un UPDATE directo. La RPC valida en la base que quien
  // llama sea admin, que no se desactive a sí mismo y que no toque a un admin.
  const handleToggleEstado = async (usuario, nextState) => {
    try {
      const { error: rpcError } = await supabase.rpc('rpc_cambiar_estado', {
        p_usuario_id: usuario.id,
        p_estado: nextState === true,
      });
      if (rpcError) throw rpcError;

      toast.success(`Cuenta ${nextState ? 'activada' : 'desactivada'}`);
      loadUsuarios();
    } catch (err) {
      toast.error(err.message || 'Error al cambiar el estado del usuario');
    }
  };

  // Eliminación completa: perfil + cuenta de Auth, vía Edge Function.
  const handleDelete = async () => {
    const objetivo = usuarioToDelete;
    setDeleteDialogOpen(false);
    setUsuarioToDelete(null);
    if (!objetivo) return;

    try {
      await eliminarUsuario(objetivo.id);
      toast.success('Usuario eliminado por completo (perfil y acceso)');
      loadUsuarios();
    } catch (err) {
      toast.error(err.message || 'Error al eliminar el usuario');
    }
  };

  const handleConfirmRoleChange = async () => {
    const objetivo = usuarioToChangeRole;
    const rol = newRoleToSet;
    setRoleChangeDialogOpen(false);
    setUsuarioToChangeRole(null);
    setNewRoleToSet('');
    if (!objetivo || !rol) return;

    try {
      const { error: rpcError } = await supabase.rpc('rpc_cambiar_rol', {
        p_usuario_id: objetivo.id,
        p_nuevo_rol: rol,
      });
      if (rpcError) throw rpcError;

      toast.success('Rol actualizado correctamente');
      loadUsuarios();
    } catch (err) {
      toast.error(err.message || 'Error al actualizar el rol');
    }
  };

  const cancelRoleChange = () => {
    setRoleChangeDialogOpen(false);
    setUsuarioToChangeRole(null);
    setNewRoleToSet('');
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Gestión de usuarios</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Sólo el administrador puede crear empleados o cambiar roles.
            </p>
          </div>

          <Button
            onClick={() => setCrearOpen(true)}
            className="transition-all duration-200 active:scale-[0.98] hover:shadow-md hover:shadow-primary/20"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Crear empleado
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 bg-card p-4 rounded-2xl border border-border shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Buscar por email, nombre o empresa..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="pl-11 h-11 text-foreground bg-background"
            />
          </div>

          <Select value={filtroRol} onValueChange={setFiltroRol}>
            <SelectTrigger className="w-full sm:w-[200px] h-11 text-foreground bg-background">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los roles</SelectItem>
              <SelectItem value="admin">Administradores</SelectItem>
              <SelectItem value="empleado">Empleados</SelectItem>
              <SelectItem value="cliente">Clientes</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {error && <ErrorAlert message={error} />}

        {loading ? (
          <LoadingSpinner text="Cargando usuarios..." />
        ) : (
          <div className="rounded-lg border border-border bg-card overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usuarios.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                      No se encontraron usuarios
                    </TableCell>
                  </TableRow>
                ) : (
                  usuarios.map((usuario) => {
                    const esAdmin = usuario.rol === 'admin';
                    const esYo = usuario.id === currentUser?.id;
                    // Los administradores no se editan desde el panel: ni rol,
                    // ni estado, ni borrado. Es a propósito.
                    const bloqueado = esAdmin || esYo;

                    return (
                      <TableRow key={usuario.id}>
                        <TableCell className="font-medium">
                          <span className="flex items-center gap-2">
                            {usuario.email}
                            {esYo && (
                              <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                                vos
                              </Badge>
                            )}
                          </span>
                        </TableCell>
                        <TableCell>
                          {usuario.nombre || 'N/A'} {usuario.apellido || ''}
                        </TableCell>
                        <TableCell className="text-muted-foreground">{usuario.empresa || 'N/A'}</TableCell>

                        <TableCell>
                          {bloqueado ? (
                            <Badge
                              variant={badgePorRol[usuario.rol]?.variant || 'outline'}
                              className="flex items-center gap-1 w-fit"
                            >
                              {esAdmin && <ShieldCheck className="w-3 h-3" />}
                              {badgePorRol[usuario.rol]?.label || usuario.rol}
                            </Badge>
                          ) : (
                            <Select
                              value={usuario.rol}
                              onValueChange={(val) => {
                                if (val !== usuario.rol) {
                                  setUsuarioToChangeRole(usuario);
                                  setNewRoleToSet(val);
                                  setRoleChangeDialogOpen(true);
                                }
                              }}
                            >
                              <SelectTrigger className="w-[140px] h-8 text-xs">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {/* "admin" no está disponible a propósito:
                                    se asigna sólo desde el SQL Editor. */}
                                <SelectItem value="empleado">Empleado</SelectItem>
                                <SelectItem value="cliente">Cliente</SelectItem>
                              </SelectContent>
                            </Select>
                          )}
                        </TableCell>

                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Switch
                              checked={usuario.estado !== false}
                              disabled={bloqueado}
                              onCheckedChange={(checked) => handleToggleEstado(usuario, checked)}
                              id={`status-${usuario.id}`}
                            />
                            <Label htmlFor={`status-${usuario.id}`} className="text-xs">
                              {usuario.estado !== false ? 'Activo' : 'Inactivo'}
                            </Label>
                          </div>
                        </TableCell>

                        <TableCell>
                          <Button
                            size="icon"
                            variant="outline"
                            disabled={bloqueado}
                            onClick={() => {
                              setUsuarioToDelete(usuario);
                              setDeleteDialogOpen(true);
                            }}
                            className="transition-all duration-200 h-8 w-8 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 disabled:opacity-40"
                            title={
                              bloqueado
                                ? 'Los administradores no se eliminan desde el panel'
                                : 'Eliminar usuario'
                            }
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        )}

        {usuarios.length >= LIMITE && (
          <p className="text-xs text-muted-foreground text-center">
            Mostrando los primeros {LIMITE} resultados. Afiná la búsqueda para ver otros usuarios.
          </p>
        )}
      </div>

      <CrearEmpleadoDialog open={crearOpen} onOpenChange={setCrearOpen} onCreado={loadUsuarios} />

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Eliminar usuario"
        description={`Se va a eliminar la cuenta de ${usuarioToDelete?.email || ''} por completo, incluido su acceso. Esta acción no se puede deshacer.`}
        onConfirm={handleDelete}
        confirmText="Eliminar"
      />

      <ConfirmDialog
        open={roleChangeDialogOpen}
        onOpenChange={(open) => {
          if (!open) cancelRoleChange();
        }}
        title="Confirmar cambio de rol"
        description={`¿Cambiar el rol de ${usuarioToChangeRole?.email || ''} a ${newRoleToSet}?`}
        onConfirm={handleConfirmRoleChange}
        confirmText="Confirmar"
        cancelText="Cancelar"
      />
    </>
  );
};

export default GestionUsuarios;
