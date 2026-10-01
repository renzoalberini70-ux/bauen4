import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import Logo from '@/components/Logo.jsx';
import supabase from '@/lib/supabaseClient';
import { MailCheck } from 'lucide-react';

/**
 * Paso 1 de "Olvidé mi contraseña": se pide el email y Supabase manda un
 * enlace que lleva a /restablecer-contrasena.
 *
 * Por seguridad el mensaje final es el mismo exista o no la cuenta: así nadie
 * puede usar esta pantalla para averiguar qué emails están registrados.
 */
const RecuperarContrasenaPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/restablecer-contrasena`,
      });
      if (err) {
        if (err.status === 429 || /rate limit|too many/i.test(err.message)) {
          throw new Error('Pediste demasiados enlaces seguidos. Esperá unos minutos y probá de nuevo.');
        }
        // Cualquier otro error (p. ej. email inexistente) no se muestra: mismo mensaje final.
        console.warn('[recuperar contraseña]', err.message);
      }
      setEnviado(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Recuperar contraseña - BAUEN</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Logo variante="completo" className="h-16" />
            </div>
            <CardTitle className="text-2xl font-bold">Recuperar contraseña</CardTitle>
            <CardDescription>
              {enviado
                ? 'Revisá tu correo'
                : 'Ingresá tu email y te mandamos un enlace para crear una contraseña nueva'}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {enviado ? (
              <div className="space-y-4 text-center">
                <MailCheck className="w-12 h-12 mx-auto text-primary" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Si <strong className="text-foreground">{email}</strong> está registrado, te llegó un email con un
                  enlace para crear una contraseña nueva. Si no lo ves en unos minutos, revisá la carpeta de spam.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/login">Volver a iniciar sesión</Link>
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && <ErrorAlert message={error} />}
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoFocus
                    placeholder="tu@email.com"
                    className="text-foreground"
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Enviando...' : 'Enviar enlace'}
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  <Link to="/login" className="text-primary hover:underline font-medium">
                    Volver a iniciar sesión
                  </Link>
                </p>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default RecuperarContrasenaPage;
