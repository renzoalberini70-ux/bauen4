import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, Package, Users, ShoppingCart, UserCog, FileSpreadsheet, LogOut, Tags } from 'lucide-react';
import Logo from '@/components/Logo.jsx';

const AdminNavigation = () => {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { path: '/admin/dashboard', label: 'Panel', icon: LayoutDashboard },
    { path: '/admin/productos', label: 'Productos', icon: Package },
    { path: '/admin/categorias', label: 'Categorías', icon: Tags },
    { path: '/admin/clientes', label: 'Clientes', icon: Users },
    { path: '/admin/pedidos', label: 'Solicitudes', icon: ShoppingCart },
    { path: '/admin/usuarios', label: 'Usuarios', icon: UserCog },
    { path: '/admin/importacion', label: 'Importar lista', icon: FileSpreadsheet },
  ];

  return (
    <div className="bg-card border-b border-border sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <Logo className="h-7" />
            </Link>

            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-foreground">{currentUser?.nombre || currentUser?.email}</p>
              <p className="text-xs text-muted-foreground">Administrador</p>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="transition-all duration-200">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminNavigation;