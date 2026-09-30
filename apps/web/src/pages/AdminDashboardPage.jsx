import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AdminNavigation from '@/components/AdminNavigation.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DashboardMetrics from '@/components/DashboardMetrics.jsx';
import GestionProductos from '@/components/GestionProductos.jsx';
import GestionCategorias from '@/components/GestionCategorias.jsx';
import GestionClientes from '@/components/GestionClientes.jsx';
import GestionPedidos from '@/components/GestionPedidos.jsx';
import GestionUsuarios from '@/components/GestionUsuarios.jsx';
import ImportacionCatalogo from '@/components/ImportacionCatalogo.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';

// Cada ruta del menú abre su propia pestaña. Antes las seis rutas de /admin
// renderizaban exactamente lo mismo, así que los enlaces no llevaban a ningún
// lado distinto.
const TAB_POR_RUTA = {
  '/admin/dashboard': 'resumen',
  '/admin/productos': 'productos',
  '/admin/categorias': 'categorias',
  '/admin/clientes': 'clientes',
  '/admin/pedidos': 'pedidos',
  '/admin/usuarios': 'usuarios',
  '/admin/importacion': 'importacion',
};

const RUTA_POR_TAB = Object.fromEntries(
  Object.entries(TAB_POR_RUTA).map(([ruta, tab]) => [tab, ruta])
);

const AdminDashboardPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [tab, setTab] = useState(TAB_POR_RUTA[location.pathname] || 'resumen');

  useEffect(() => {
    const nuevo = TAB_POR_RUTA[location.pathname];
    if (nuevo && nuevo !== tab) setTab(nuevo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const cambiarTab = (valor) => {
    setTab(valor);
    const ruta = RUTA_POR_TAB[valor];
    if (ruta && ruta !== location.pathname) navigate(ruta, { replace: true });
  };

  return (
    <>
      <Helmet>
        <title>Panel de administración - BAUEN</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <AdminNavigation />

        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-foreground mb-2" style={{ letterSpacing: '-0.02em' }}>
              Panel de <span className="text-gradient">administración</span>
            </h1>
            <p className="text-muted-foreground">
              {currentUser?.nombre ? `${currentUser.nombre}, t` : 'T'}odo el sistema en un solo lugar.
              Los precios se muestran sin IVA.
            </p>
          </motion.div>

          <Tabs value={tab} onValueChange={cambiarTab} className="space-y-6">
            <TabsList className="grid w-full h-auto grid-cols-4 md:grid-cols-7">
              <TabsTrigger value="resumen">Resumen</TabsTrigger>
              <TabsTrigger value="productos">Productos</TabsTrigger>
              <TabsTrigger value="categorias">Categorías</TabsTrigger>
              <TabsTrigger value="clientes">Clientes</TabsTrigger>
              <TabsTrigger value="pedidos">Solicitudes</TabsTrigger>
              <TabsTrigger value="usuarios">Usuarios</TabsTrigger>
              <TabsTrigger value="importacion">Importar</TabsTrigger>
            </TabsList>

            <TabsContent value="resumen"><DashboardMetrics onIrA={cambiarTab} /></TabsContent>
            <TabsContent value="productos"><GestionProductos /></TabsContent>
            <TabsContent value="categorias"><GestionCategorias /></TabsContent>
            <TabsContent value="clientes"><GestionClientes /></TabsContent>
            <TabsContent value="pedidos"><GestionPedidos /></TabsContent>
            <TabsContent value="usuarios"><GestionUsuarios /></TabsContent>
            <TabsContent value="importacion"><ImportacionCatalogo /></TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  );
};

export default AdminDashboardPage;
