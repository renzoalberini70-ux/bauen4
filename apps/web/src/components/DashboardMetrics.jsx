import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import { traerMetricas } from '@/lib/services/pedidos';
import { estadoPedido, formatearPrecio, formatearFecha, formatearNumero } from '@/lib/formato';
import { useReducedMotion, variantesGrilla, variantesItem } from '@/hooks/useReducedMotion';
import {
  Package, AlertTriangle, Users, UserCog, ClipboardList,
  TrendingUp, CircleDollarSign, RefreshCw, UserPlus,
} from 'lucide-react';

/**
 * Métricas del panel.
 *
 * Todo sale de una sola llamada (rpc_metricas_dashboard): antes habrían sido
 * diez consultas desde el navegador. Las tarjetas usan el gradiente de marca y
 * los mismos radios y sombras del resto del sitio, no un dashboard genérico.
 */
const TARJETAS = [
  { clave: 'productos_activos', label: 'Productos publicados', Icon: Package, acento: 'from-primary/15 to-primary/5', color: 'text-primary' },
  { clave: 'productos_sin_precio', label: 'Sin precio de lista', Icon: CircleDollarSign, acento: 'from-amber-500/15 to-amber-500/5', color: 'text-amber-600' },
  { clave: 'pedidos_pendientes', label: 'Solicitudes pendientes', Icon: ClipboardList, acento: 'from-secondary/25 to-secondary/10', color: 'text-secondary-foreground' },
  { clave: 'pedidos_mes', label: 'Solicitudes del mes', Icon: TrendingUp, acento: 'from-primary/15 to-secondary/10', color: 'text-primary' },
  { clave: 'clientes', label: 'Clientes registrados', Icon: Users, acento: 'from-primary/10 to-primary/5', color: 'text-primary' },
  { clave: 'empleados', label: 'Empleados', Icon: UserCog, acento: 'from-muted to-muted/40', color: 'text-foreground' },
];

const DashboardMetrics = ({ onIrA }) => {
  const [metricas, setMetricas] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const reducido = useReducedMotion();

  const cargar = () => {
    setLoading(true);
    traerMetricas()
      .then(setMetricas)
      .catch((err) => setError(err.message || 'No se pudieron cargar las métricas'))
      .finally(() => setLoading(false));
  };

  useEffect(cargar, []);

  if (error) return <ErrorAlert message={error} />;

  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}><CardContent className="p-5"><div className="h-16 bg-muted rounded animate-pulse" /></CardContent></Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        variants={variantesGrilla(reducido)}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {TARJETAS.map(({ clave, label, Icon, acento, color }) => (
          <motion.div key={clave} variants={variantesItem(reducido)}>
            <Card className={`relative overflow-hidden border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-gradient-to-br ${acento}`}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <p className="text-3xl font-bold text-foreground leading-none">
                  {formatearNumero(metricas?.[clave] ?? 0)}
                </p>
                <p className="text-xs text-muted-foreground mt-2 leading-tight">{label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-lg">Últimas solicitudes</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => onIrA?.('pedidos')}>Ver todas</Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {(metricas?.ultimos_pedidos || []).length === 0 && (
              <p className="text-sm text-muted-foreground py-6 text-center">Todavía no hay solicitudes.</p>
            )}
            {(metricas?.ultimos_pedidos || []).map((p) => {
              const est = estadoPedido(p.estado);
              return (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      N° {p.numero} · {p.cliente_email || 'Cliente'}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {[formatearFecha(p.created_at), p.cliente_empresa].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-sm font-semibold">{formatearPrecio(p.total)}</span>
                    <Badge variant={est.variant} className="text-[11px]">{est.label}</Badge>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-primary" />
              Últimos clientes registrados
            </CardTitle>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={() => onIrA?.('clientes')}>Ver todos</Button>
              <Button variant="ghost" size="sm" onClick={cargar} aria-label="Actualizar">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {(metricas?.ultimos_clientes || []).length === 0 && (
              <p className="text-sm text-muted-foreground py-6 text-center">
                Todavía no se registró ningún cliente.
              </p>
            )}
            {(metricas?.ultimos_clientes || []).map((c) => (
              <div key={c.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{c.email}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {[`${c.nombre || ''} ${c.apellido || ''}`.trim(), c.empresa, formatearFecha(c.created_at)]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>
                <Badge variant="secondary" className="shrink-0 text-[11px]">
                  {formatearNumero(c.solicitudes || 0)} {Number(c.solicitudes) === 1 ? 'solicitud' : 'solicitudes'}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {metricas?.productos_revision > 0 && (
        <Card className="border-amber-500/40 bg-amber-500/5">
          <CardContent className="p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="font-medium text-foreground">
                {formatearNumero(metricas.productos_revision)} productos necesitan revisión
              </p>
              <p className="text-sm text-muted-foreground">
                Son artículos importados sin precio o con la unidad de venta a confirmar. Los que no
                tienen precio están ocultos del catálogo hasta que los completes.
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={() => onIrA?.('productos')}>Revisar</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default DashboardMetrics;
