import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import EmpleadoNavigation from '@/components/EmpleadoNavigation.jsx';
import PedidosAsignados from '@/components/PedidosAsignados.jsx';
import GestionPedidos from '@/components/GestionPedidos.jsx';
import GestionProductos from '@/components/GestionProductos.jsx';
import DashboardMetrics from '@/components/DashboardMetrics.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext.jsx';

/**
 * Panel del empleado.
 *
 * Reutiliza los mismos componentes que el admin. No hace falta duplicar nada:
 * las diferencias de permiso las impone la base de datos. GestionProductos
 * oculta "Nuevo producto", editar y borrar cuando el rol no es admin, y aunque
 * alguien forzara esos botones, RLS rechaza la escritura.
 */
const EmpleadoDashboardPage = () => {
  const { currentUser } = useAuth();

  return (
    <>
      <Helmet>
        <title>Panel de empleado - BAUEN</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <EmpleadoNavigation />

        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-foreground mb-2" style={{ letterSpacing: '-0.02em' }}>
              Panel de <span className="text-gradient">empleado</span>
            </h1>
            <p className="text-muted-foreground">
              {currentUser?.nombre ? `Hola ${currentUser.nombre}. ` : ''}
              Gestioná solicitudes y consultá el catálogo. Los precios se muestran sin IVA.
            </p>
          </motion.div>

          <Tabs defaultValue="resumen" className="space-y-6">
            <TabsList className="grid w-full max-w-2xl grid-cols-4">
              <TabsTrigger value="resumen">Resumen</TabsTrigger>
              <TabsTrigger value="solicitudes">Solicitudes</TabsTrigger>
              <TabsTrigger value="mias">Asignadas</TabsTrigger>
              <TabsTrigger value="productos">Productos</TabsTrigger>
            </TabsList>

            <TabsContent value="resumen"><DashboardMetrics /></TabsContent>
            <TabsContent value="solicitudes"><GestionPedidos /></TabsContent>
            <TabsContent value="mias"><PedidosAsignados /></TabsContent>
            <TabsContent value="productos"><GestionProductos /></TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  );
};

export default EmpleadoDashboardPage;
