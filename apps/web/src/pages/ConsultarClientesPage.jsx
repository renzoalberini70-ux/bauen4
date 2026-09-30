import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import EmpleadoNavigation from '@/components/EmpleadoNavigation.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import { traerClientesRegistrados, nombreCompleto, coincideBusqueda } from '@/lib/services/clientes';
import { formatearFecha, formatearNumero } from '@/lib/formato';
import { Search, Mail, Phone, MapPin, Building, ClipboardList } from 'lucide-react';

const ConsultarClientesPage = () => {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let activo = true;
    traerClientesRegistrados()
      .then((data) => activo && setClientes(data))
      .catch((err) => {
        console.error('Error al cargar clientes:', err);
        if (activo) setError(err.message || 'Error al cargar los clientes');
      })
      .finally(() => activo && setLoading(false));
    return () => { activo = false; };
  }, []);

  const filteredClientes = clientes.filter((cliente) => coincideBusqueda(cliente, searchTerm));

  return (
    <>
      <Helmet>
        <title>Consultar clientes - BAUEN</title>
        <meta name="description" content="Consulta la información de los clientes." />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <EmpleadoNavigation />

        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2" style={{ letterSpacing: '-0.02em' }}>
              Consultar clientes
            </h1>
            <p className="text-muted-foreground">Clientes registrados en la web y sus solicitudes</p>
          </div>

          {loading ? (
            <LoadingSpinner text="Cargando clientes..." />
          ) : error ? (
            <ErrorAlert message={error} />
          ) : (
            <div className="space-y-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Buscar por email, nombre, empresa o teléfono..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-11 h-12 text-base text-foreground bg-card border-border"
                />
              </div>

              {filteredClientes.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Building className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-30" />
                    <p className="text-muted-foreground text-lg">No se encontraron clientes con esos términos.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredClientes.map((cliente) => (
                    <Card key={cliente.id} className="transition-all duration-200 hover:shadow-lg flex flex-col">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-lg leading-tight break-all">{cliente.email}</CardTitle>
                          <Badge variant={cliente.estado ? 'default' : 'secondary'}>
                            {cliente.estado ? 'Activo' : 'Inactivo'}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4 flex-1">
                        <div className="space-y-3 bg-muted/50 p-3 rounded-lg border border-border">
                          <div className="flex items-start gap-3">
                            <Mail className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Nombre</p>
                              <p className="text-sm font-medium truncate">{nombreCompleto(cliente) || '—'}</p>
                            </div>
                          </div>

                          {cliente.telefono && (
                            <div className="flex items-start gap-3">
                              <Phone className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Teléfono</p>
                                <p className="text-sm font-medium">{cliente.telefono}</p>
                              </div>
                            </div>
                          )}

                          {cliente.direccion && (
                            <div className="flex items-start gap-3">
                              <MapPin className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Dirección</p>
                                <p className="text-sm font-medium">
                                  {cliente.direccion}
                                  {cliente.ciudad && `, ${cliente.ciudad}`}
                                  {cliente.provincia && `, ${cliente.provincia}`}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="pt-2 border-t border-border grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Empresa</p>
                            <p className="text-sm font-medium">{cliente.empresa || '—'}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1">
                              <ClipboardList className="w-3 h-3" /> Solicitudes
                            </p>
                            <p className="text-sm font-bold text-primary">{formatearNumero(cliente.solicitudes)}</p>
                            {cliente.ultima_solicitud && (
                              <p className="text-xs text-muted-foreground">última {formatearFecha(cliente.ultima_solicitud)}</p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default ConsultarClientesPage;