import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useCart } from '@/contexts/CartContext.jsx';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  LogOut, LayoutDashboard, Menu, X, ShoppingCart, User, Package, Users, Tags, ClipboardList,
} from 'lucide-react';
import Logo from '@/components/Logo.jsx';

const NAV_PUBLICOS = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/sobre-nosotros', label: 'Sobre nosotros' },
  { to: '/contacto', label: 'Contacto' },
];

// Accesos rápidos según el rol. Se suman a los públicos, no los reemplazan:
// el usuario logueado sigue pudiendo navegar toda la web institucional.
const NAV_POR_ROL = {
  cliente: [
    { to: '/cliente/pedidos', label: 'Mis solicitudes', icon: ClipboardList },
    { to: '/cliente/cuenta', label: 'Mi cuenta', icon: User },
  ],
  empleado: [
    { to: '/empleado/dashboard', label: 'Panel', icon: LayoutDashboard },
    { to: '/empleado/clientes', label: 'Clientes', icon: Users },
  ],
  admin: [
    { to: '/admin/dashboard', label: 'Panel', icon: LayoutDashboard },
    { to: '/admin/productos', label: 'Productos', icon: Package },
    { to: '/admin/categorias', label: 'Categorías', icon: Tags },
    { to: '/admin/pedidos', label: 'Solicitudes', icon: ClipboardList },
    { to: '/admin/usuarios', label: 'Usuarios', icon: Users },
  ],
};

const NavLink = ({ to, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link to={to} className="relative text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200 group py-2">
      <span className={isActive ? 'text-primary' : ''}>{label}</span>
      <span
        className={`absolute left-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-300 ease-out ${
          isActive ? 'w-full' : 'w-0 group-hover:w-full'
        }`}
      />
    </Link>
  );
};

const Header = () => {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const { cantidadTotal } = useCart();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const getDashboardPath = () => {
    if (!currentUser) return '/';
    switch (currentUser.rol) {
      case 'admin': return '/admin/dashboard';
      case 'empleado': return '/empleado/dashboard';
      case 'cliente': return '/cliente/dashboard';
      default: return '/';
    }
  };

  const accesosRol = NAV_POR_ROL[currentUser?.rol] || [];
  const esCliente = currentUser?.rol === 'cliente';

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-panel border-b border-border shadow-sm'
          : 'bg-background border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
              <Logo className="h-8 sm:h-9" />
            </motion.div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {NAV_PUBLICOS.map((link) => (
              <NavLink key={link.to} {...link} />
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-3">
            {/* El carrito sólo tiene sentido para el cliente: el staff carga
                solicitudes desde su panel. */}
            {isAuthenticated && esCliente && (
              <Button
                variant="ghost"
                asChild
                className="relative transition-all duration-200"
                aria-label={`Solicitud en curso: ${cantidadTotal} ítems`}
              >
                <Link to="/cliente/dashboard">
                  <ShoppingCart className="w-5 h-5" />
                  <AnimatePresence>
                    {cantidadTotal > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute -top-0.5 -right-0.5"
                      >
                        <Badge className="h-5 min-w-[20px] px-1 bg-secondary text-secondary-foreground">
                          {cantidadTotal}
                        </Badge>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              </Button>
            )}

            {!isAuthenticated ? (
              <>
                <Button variant="ghost" asChild className="transition-all duration-200">
                  <Link to="/login">Iniciar sesión</Link>
                </Button>
                <Button asChild className="transition-all duration-200 active:scale-[0.98] hover:shadow-md hover:shadow-primary/20">
                  <Link to="/signup">Registrarse</Link>
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" asChild className="transition-all duration-200">
                  <Link to={getDashboardPath()}>
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Panel
                  </Link>
                </Button>
                <Button variant="ghost" onClick={handleLogout} className="transition-all duration-200 active:scale-[0.98]">
                  <LogOut className="w-4 h-4 mr-2" />
                  Salir
                </Button>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menú"
            aria-expanded={mobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X className="w-6 h-6" />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu className="w-6 h-6" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden glass-panel border-b border-border"
          >
            <div className="px-4 py-4 space-y-3">
              {NAV_PUBLICOS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="block text-base font-medium text-foreground py-2 hover:text-primary hover:translate-x-1 transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {isAuthenticated && accesosRol.length > 0 && (
                <div className="pt-3 border-t border-border space-y-1">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">
                    Mi cuenta
                  </p>
                  {accesosRol.map(({ to, label, icon: Icon }) => (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 text-base font-medium text-foreground py-2 hover:text-primary hover:translate-x-1 transition-all duration-200"
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </Link>
                  ))}
                  {esCliente && (
                    <Link
                      to="/cliente/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 text-base font-medium text-foreground py-2 hover:text-primary hover:translate-x-1 transition-all duration-200"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Mi solicitud
                      {cantidadTotal > 0 && (
                        <Badge className="ml-1 h-5 px-1.5 bg-secondary text-secondary-foreground">
                          {cantidadTotal}
                        </Badge>
                      )}
                    </Link>
                  )}
                </div>
              )}

              <div className="pt-3 border-t border-border flex flex-col gap-2">
                {!isAuthenticated ? (
                  <>
                    <Button variant="outline" asChild className="w-full">
                      <Link to="/login" onClick={() => setMobileOpen(false)}>Iniciar sesión</Link>
                    </Button>
                    <Button asChild className="w-full">
                      <Link to="/signup" onClick={() => setMobileOpen(false)}>Registrarse</Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" asChild className="w-full">
                      <Link to={getDashboardPath()} onClick={() => setMobileOpen(false)}>
                        <LayoutDashboard className="w-4 h-4 mr-2" />
                        Panel
                      </Link>
                    </Button>
                    <Button variant="ghost" onClick={() => { setMobileOpen(false); handleLogout(); }} className="w-full">
                      <LogOut className="w-4 h-4 mr-2" />
                      Salir
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
