import React, { Suspense, lazy } from 'react';
import { Route, Routes, BrowserRouter as Router, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import { CartProvider } from '@/contexts/CartContext.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import ScrollProgressBar from '@/components/ScrollProgressBar.jsx';
import { Toaster } from '@/components/ui/sonner';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// Públicas: se cargan de entrada porque son la puerta de entrada del sitio.
import HomePage from '@/pages/HomePage.jsx';
import LoginPage from '@/pages/LoginPage.jsx';
import SignupPage from '@/pages/SignupPage.jsx';
import CatalogPage from '@/pages/CatalogPage.jsx';
import ProductoDetallePage from '@/pages/ProductoDetallePage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';
import RecuperarContrasenaPage from '@/pages/RecuperarContrasenaPage.jsx';
import RestablecerContrasenaPage from '@/pages/RestablecerContrasenaPage.jsx';
import PrivacidadPage from '@/pages/PrivacidadPage.jsx';

// Paneles: lazy. Un cliente no necesita descargar el panel de administración,
// que es la parte más pesada del bundle.
const ClienteDashboardPage = lazy(() => import('@/pages/ClienteDashboardPage.jsx'));
const MisPedidosPage = lazy(() => import('@/pages/MisPedidosPage.jsx'));
const DetallesPedidoPage = lazy(() => import('@/pages/DetallesPedidoPage.jsx'));
const MiCuentaPage = lazy(() => import('@/pages/MiCuentaPage.jsx'));
const EmpleadoDashboardPage = lazy(() => import('@/pages/EmpleadoDashboardPage.jsx'));
const ConsultarClientesPage = lazy(() => import('@/pages/ConsultarClientesPage.jsx'));
const AdminDashboardPage = lazy(() => import('@/pages/AdminDashboardPage.jsx'));

const Cargando = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

/** Transición suave entre páginas, desactivada si el sistema pide menos movimiento. */
const Transicion = ({ children }) => {
  const reducido = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reducido ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducido ? 0.12 : 0.25, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

const protegida = (roles, Componente) => (
  <ProtectedRoute allowedRoles={roles}>
    <Transicion><Componente /></Transicion>
  </ProtectedRoute>
);

const RutasAnimadas = () => {
  const location = useLocation();

  return (
    <Suspense fallback={<Cargando />}>
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          {/* Públicas */}
          <Route path="/" element={<Transicion><HomePage /></Transicion>} />
          <Route path="/login" element={<Transicion><LoginPage /></Transicion>} />
          <Route path="/signup" element={<Transicion><SignupPage /></Transicion>} />
          <Route path="/catalogo" element={<Transicion><CatalogPage /></Transicion>} />
          <Route path="/catalogo/:sku" element={<Transicion><ProductoDetallePage /></Transicion>} />
          <Route path="/sobre-nosotros" element={<Transicion><AboutPage /></Transicion>} />
          <Route path="/contacto" element={<Transicion><ContactPage /></Transicion>} />
          <Route path="/recuperar-contrasena" element={<Transicion><RecuperarContrasenaPage /></Transicion>} />
          <Route path="/restablecer-contrasena" element={<RestablecerContrasenaPage />} />
          <Route path="/privacidad" element={<Transicion><PrivacidadPage /></Transicion>} />

          {/* Cliente */}
          <Route path="/cliente/dashboard" element={protegida(['cliente'], ClienteDashboardPage)} />
          <Route path="/cliente/pedidos" element={protegida(['cliente'], MisPedidosPage)} />
          <Route path="/cliente/pedidos/:id" element={protegida(['cliente'], DetallesPedidoPage)} />
          <Route path="/cliente/cuenta" element={protegida(['cliente'], MiCuentaPage)} />

          {/* Empleado */}
          <Route path="/empleado/dashboard" element={protegida(['empleado'], EmpleadoDashboardPage)} />
          <Route path="/empleado/clientes" element={protegida(['empleado'], ConsultarClientesPage)} />

          {/* Admin. Cada ruta abre el panel en su pestaña correspondiente, así
              los enlaces del menú dejan de llevar todos al mismo lugar. */}
          <Route path="/admin/dashboard" element={protegida(['admin'], AdminDashboardPage)} />
          <Route path="/admin/productos" element={protegida(['admin'], AdminDashboardPage)} />
          <Route path="/admin/categorias" element={protegida(['admin'], AdminDashboardPage)} />
          <Route path="/admin/clientes" element={protegida(['admin'], AdminDashboardPage)} />
          <Route path="/admin/pedidos" element={protegida(['admin'], AdminDashboardPage)} />
          <Route path="/admin/usuarios" element={protegida(['admin'], AdminDashboardPage)} />
          <Route path="/admin/importacion" element={protegida(['admin'], AdminDashboardPage)} />

          {/* 404 real: antes cualquier URL desconocida mostraba la home. */}
          <Route path="*" element={<Transicion><NotFoundPage /></Transicion>} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <ScrollProgressBar />
          <ScrollToTop />
          <RutasAnimadas />
          <Toaster />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
