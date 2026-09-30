import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';

const panelPorRol = {
  admin: '/admin/dashboard',
  empleado: '/empleado/dashboard',
  cliente: '/cliente/dashboard',
};

const Cargando = ({ texto }) => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
      <p className="text-muted-foreground">{texto}</p>
    </div>
  </div>
);

/**
 * Misma API que siempre: <ProtectedRoute allowedRoles={['admin']}>.
 *
 * Importante: esto es UX, no seguridad. La protección real vive en las policies
 * de RLS y en los triggers de PostgreSQL. Si alguien fuerza la URL, la base no
 * le devuelve datos.
 *
 * Cambio clave: si hay sesión pero el perfil todavía está cargando (rol null),
 * se muestra un loader en vez de redirigir al login. Antes, esa ventana de unos
 * milisegundos expulsaba al usuario de su propio panel.
 */
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { currentUser, isAuthenticated, loading, perfilListo } = useAuth();
  const location = useLocation();

  if (loading) return <Cargando texto="Verificando sesión..." />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!perfilListo || !currentUser?.rol) {
    return <Cargando texto="Cargando tu cuenta..." />;
  }

  if (currentUser.estado === false) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(currentUser.rol)) {
    return <Navigate to={panelPorRol[currentUser.rol] || '/'} replace />;
  }

  return children;
};

export default ProtectedRoute;
