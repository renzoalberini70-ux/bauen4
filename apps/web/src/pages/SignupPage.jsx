import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import { Helmet } from 'react-helmet';
import { toast } from 'sonner';
import Logo from '@/components/Logo.jsx';

const SignupPage = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    passwordConfirm: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.passwordConfirm) {
      setError('Las contraseñas no coinciden');
      setLoading(false);
      return;
    }

    if (formData.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres');
      setLoading(false);
      return;
    }

    try {
      // El rol NO se envía desde el navegador. Toda cuenta creada desde acá
      // nace como CLIENTE por decisión de la base de datos (trigger
      // fn_crear_perfil_usuario). Mandar rol desde el frontend no tendría
      // ningún efecto.
      const resultado = await signup({
        email: formData.email,
        password: formData.password,
      });

      if (resultado?.requiereConfirmacion) {
        toast.success('Cuenta creada. Revisá tu email para confirmarla antes de iniciar sesión.');
      } else {
        toast.success('Cuenta creada correctamente. Por favor inicia sesión.');
      }
      navigate('/login');
    } catch (err) {
      const traducciones = {
        'User already registered': 'Ya existe una cuenta registrada con ese email.',
        'Password should be at least 6 characters': 'La contraseña debe tener al menos 6 caracteres.',
        'Signup requires a valid password': 'Ingresá una contraseña válida.',
      };
      setError(traducciones[err.message] || err.message || 'Error al crear la cuenta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Registrarse - BAUEN</title>
        <meta name="description" content="Crea tu cuenta en BAUEN para comenzar a realizar pedidos." />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Logo variante="completo" className="h-16" />
            </div>
            <CardTitle className="text-2xl font-bold">Crear cuenta</CardTitle>
            <CardDescription>Sólo necesitás tu email y una contraseña</CardDescription>
            <p className="text-xs text-muted-foreground mt-2">
              Las cuentas de empleado las crea únicamente el administrador.
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <ErrorAlert message={error} />}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  autoComplete="email"
                  placeholder="tu@email.com"
                  className="text-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  autoComplete="new-password"
                  placeholder="Mínimo 8 caracteres"
                  className="text-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="passwordConfirm">Repetí la contraseña</Label>
                <Input
                  id="passwordConfirm"
                  type="password"
                  value={formData.passwordConfirm}
                  onChange={(e) => setFormData({ ...formData, passwordConfirm: e.target.value })}
                  required
                  autoComplete="new-password"
                  placeholder="••••••••"
                  className="text-foreground"
                />
              </div>

              <p className="text-xs text-muted-foreground">
                Al crear tu cuenta aceptás nuestra{' '}
                <Link to="/privacidad" className="text-primary hover:underline">
                  Política de privacidad
                </Link>
                .
              </p>

              <Button type="submit" className="w-full transition-all duration-200 active:scale-[0.98]" disabled={loading}>
                {loading ? 'Creando cuenta...' : 'Crear cuenta'}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                ¿Ya tienes cuenta?{' '}
                <Link to="/login" className="text-primary hover:underline font-medium">
                  Inicia sesión aquí
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default SignupPage;