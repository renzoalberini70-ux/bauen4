import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import { traerClientesRegistrados, nombreCompleto, coincideBusqueda } from '@/lib/services/clientes';
import { formatearFecha, formatearNumero } from '@/lib/formato';
import { Search } from 'lucide-react';

/**
 * Clientes registrados.
 *
 * Sólo lectura: los clientes se dan de alta solos desde /signup y cada
 * solicitud que mandan queda asociada a su email. Para desactivar una cuenta
 * se usa la pestaña Usuarios.
 */
const GestionClientes = () => {
  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    traerClientesRegistrados()
      .then((data) => activo && setClientes(data))
      .catch((err) => activo && setError(err.message || 'Error al cargar los clientes'))
      .finally(() => activo && setLoading(false));
    return () => { activo = false; };
  }, []);

  if (loading) return <LoadingSpinner text="Cargando clientes..." />;
  if (error) return <ErrorAlert message={error} />;

  const visibles = clientes.filter((c) => coincideBusqueda(c, busqueda));

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold text-foreground">Clientes registrados</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {formatearNumero(clientes.length)} clientes · se registran solos desde la web y su email
          aparece en cada solicitud que envían.
        </p>
      </div>

      <div className="relative bg-card p-4 rounded-2xl border border-border shadow-sm">
        <Search className="absolute left-7 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Buscar por email, nombre, empresa o teléfono..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="pl-11 h-11 bg-background text-foreground"
        />
      </div>

      <div className="rounded-lg border border-border bg-card overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Empresa</TableHead>
              <TableHead>Teléfono</TableHead>
              <TableHead className="text-right">Solicitudes</TableHead>
              <TableHead>Registrado</TableHead>
              <TableHead>Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visibles.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-muted-foreground py-12">
                  {clientes.length === 0
                    ? 'Todavía no se registró ningún cliente.'
                    : 'Ningún cliente coincide con la búsqueda.'}
                </TableCell>
              </TableRow>
            ) : (
              visibles.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium text-foreground break-all">{c.email}</TableCell>
                  <TableCell>{nombreCompleto(c) || '—'}</TableCell>
                  <TableCell>{c.empresa || '—'}</TableCell>
                  <TableCell>{c.telefono || '—'}</TableCell>
                  <TableCell className="text-right">
                    <span className="font-semibold">{formatearNumero(c.solicitudes)}</span>
                    {c.ultima_solicitud && (
                      <span className="block text-xs text-muted-foreground">
                        última {formatearFecha(c.ultima_solicitud)}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-sm">{formatearFecha(c.created_at)}</TableCell>
                  <TableCell>
                    <Badge variant={c.estado ? 'default' : 'secondary'}>
                      {c.estado ? 'Activo' : 'Desactivado'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default GestionClientes;
