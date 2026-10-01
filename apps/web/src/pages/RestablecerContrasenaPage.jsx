import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import Logo from '@/components/Logo.jsx';
import supabase from '@/lib/supabaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';

const MIN_CARACTERES = 8;

/**
 * Paso 2 de "Olvidé mi contraseña": la persona llega desde el enlace del email.
 *
 * El enlace de Supabase puede traer la sesión de tres formas según cómo esté
 * configurado el proyecto, y se aceptan todas:
 *   · #access_token=...&refresh_token=...&type=recovery   (flujo implícito)
 *   · ?code=...                                           (flujo PKCE)
 *   · ?token_hash=...&type=recovery                       (plantilla de email personalizada)
 */
const leerEnlace = async () => {
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const query = new URLSearchParams(window.location.search);

  const errorEnlace = hash.get('error_description') || query.get('error_description');
  if (errorEnlace) {
    throw new Error('El enlace venció o ya se usó. Pedí uno nuevo.');
  }

  if (hash.get('access_token') && hash.get('refresh_token')) {
    const { error } = await supabase.auth.setSession({
      access_token: hash.get('access_token'),
      refresh_token: hash.get('refresh_token'),
    });
    if (error) throw error;
    return true;
  }

  if (query.get('code')) {
    const { error } = await supabase.auth.exchangeCodeForSession(query.get('code'));
    if (error) throw error;
    return true;
  }

  if (query.get('token_hash')) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: query.get('token_hash'),
      type: query.get('type') || 'recovery',
    });
    if (error) throw error;
    return true;
  }

  // Sin datos en la URL: sirve sólo si ya hay una sesión (p. ej. se recargó la página).
  const { data } = await supabase.auth.getSession();
  return !!data.session;
};

const RestablecerContrasenaPage = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [verificando, setVerificando] = useState(true);
  const [enlaceValido, setEnlaceValido] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmacion, setConfirmacion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    leerEnlace()
      .then((ok) => {
        if (!activo) return;
        setEnlaceValido(ok);
        if (!ok) setError('El enlace no es válido o ya venció. Pedí uno nuevo.');
      })
      .catch((err) => {
        if (!activo) return;
        setEnlaceValido(false);
        setError(
          /expired|invalid|venci/i.test(err.message)
            ? 'El enlace venció o ya se usó. Pedí uno nuevo.'
            : err.message || 'No se pudo validar el enlace.'
        );
      })
      .finally(() => {
        if (!activo) return;
        // Se limpian los datos del enlace de la barra de direcciones.
        window.history.replaceState(null, '', window.location.pathname);
        setVerificando(false);
      });
    return () => { activo = false; };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < MIN_CARACTERES) {
      setError(`La contraseña tiene que tener al menos ${MIN_CARACTERES} caracteres.`);
      return;
    }
    if (password !== confirmacion) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    setLoading(true);
    try {
      const { error: err } = await supabase.auth.updateUser({ password });
      if (err) {
        if (/different from the old|same/i.test(err.message)) {
          throw new Error('La contraseña nueva tiene que ser distinta de la anterior.');
        }
        throw err;
      }
      toast.success('Listo, ya podés iniciar sesión con tu contraseña nueva.');
      await logout();
      navigate('/login', { replace: true });
    } catch (err) {
      setError(err.message || 'No se pudo cambiar la contraseña.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Nueva contraseña - BAUEN</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Logo variante="completo" className="h-16" />
            </div>
            <CardTitle className="text-2xl font-bold">Crear contraseña nueva</CardTitle>
            <CardDescription>Elegí una contraseña de al menos {MIN_CARACTERES} caracteres</CardDescription>
          </CardHeader>

          <CardContent>
            {verificando ? (
              <LoadingSpinner text="Verificando el enlace..." />
            ) : !enlaceValido ? (
              <div className="space-y-4">
                <ErrorAlert message={error} />
                <Button asChild className="w-full">
                  <Link to="/recuperar-contrasena">Pedir un enlace nuevo</Link>
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && <ErrorAlert message={error} />}
                <div className="space-y-2">
                  <Label htmlFor="password">Contraseña nueva</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoFocus
                    autoComplete="new-password"
                    placeholder="••••••••"
                    className="text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmacion">Repetí la contraseña</Label>
                  <Input
                    id="confirmacion"
                    type="password"
                    value={confirmacion}
                    onChange={(e) => setConfirmacion(e.target.value)}
                    required
                    autoComplete="new-password"
                    placeholder="••••••••"
                    className="text-foreground"
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Guardando...' : 'Guardar contraseña'}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default RestablecerContrasenaPage;
