// ============================================================================
// BAUEN · Edge Function: email-bienvenida
// ----------------------------------------------------------------------------
// Envía el correo de bienvenida cuando alguien se registra.
//
// Por qué una Edge Function y no el navegador: la API key del proveedor de
// email es un secreto. Si viviera en el frontend, cualquiera podría usarla para
// mandar correos en nombre de la empresa. Acá vive en los secretos de Supabase
// y nunca sale del servidor.
//
// Proveedor: Resend (https://resend.com). Se eligió por ser el más simple de
// operar con Supabase, tener plan gratuito suficiente para este volumen y no
// requerir servidor SMTP propio. Si mañana se cambia de proveedor, sólo cambia
// el bloque del fetch.
//
// Secretos necesarios (Dashboard > Edge Functions > Secrets):
//   RESEND_API_KEY   la API key de Resend
//   EMAIL_FROM       remitente verificado, ej: BAUEN <ventas@tudominio.com>
//   SITIO_URL        ej: https://www.tudominio.com
//
// Deploy:  supabase functions deploy email-bienvenida
//
// Nota: esta función NO reemplaza el mail de confirmación de cuenta de Supabase
// Auth. Si tenés activada la confirmación por email, ese lo manda Supabase y se
// personaliza en Authentication > Email Templates.
// ============================================================================

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

const plantilla = (nombre: string, sitio: string) => `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f5f7;font-family:'DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#2b3440;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f7;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.08);">

        <tr><td style="background:linear-gradient(135deg,#4a5568 0%,#ffc400 160%);padding:32px;text-align:center;">
          <div style="display:inline-block;width:48px;height:48px;line-height:48px;background:rgba(255,255,255,.18);border-radius:12px;color:#ffffff;font-size:24px;font-weight:700;">B</div>
          <h1 style="margin:16px 0 0;color:#ffffff;font-size:26px;letter-spacing:-.02em;">¡Bienvenido a BAUEN!</h1>
        </td></tr>

        <tr><td style="padding:32px;">
          <p style="margin:0 0 16px;font-size:16px;line-height:1.6;">Hola${nombre ? ` ${nombre}` : ''}:</p>

          <p style="margin:0 0 16px;font-size:16px;line-height:1.6;">
            Tu cuenta quedó creada. Ya podés entrar al catálogo completo, consultar precios de lista
            y armar solicitudes de cotización desde la web.
          </p>

          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;background:#f8f9fa;border-radius:12px;">
            <tr><td style="padding:20px;">
              <p style="margin:0 0 12px;font-size:14px;font-weight:600;color:#2b3440;">Cómo funciona</p>
              <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#5a6472;">
                1. Buscás los artículos por nombre o por su código de 6 dígitos.
              </p>
              <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#5a6472;">
                2. Los agregás a tu solicitud indicando la cantidad en la unidad de venta que
                corresponda (MIL, UNI, KG o MTS).
              </p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#5a6472;">
                3. Nos la enviás y te confirmamos disponibilidad, precios y plazos. No se cobra nada
                desde la web.
              </p>
            </td></tr>
          </table>

          <p style="margin:0 0 24px;font-size:13px;line-height:1.6;color:#8a94a3;">
            Todos los precios publicados son de lista y <strong>no incluyen IVA</strong>.
          </p>

          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto;">
            <tr><td style="background:#4a5568;border-radius:10px;">
              <a href="${sitio}/catalogo" style="display:inline-block;padding:14px 32px;color:#ffffff;text-decoration:none;font-size:15px;font-weight:600;">Ver el catálogo</a>
            </td></tr>
          </table>
        </td></tr>

        <tr><td style="padding:24px 32px;background:#f8f9fa;text-align:center;">
          <p style="margin:0 0 4px;font-size:13px;color:#8a94a3;">BAUEN · Importación y distribución</p>
          <p style="margin:0;font-size:12px;color:#a8b0bd;">
            Si no creaste esta cuenta, ignorá este mensaje.
          </p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Método no permitido' }, 405);

  const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
  const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
  const EMAIL_FROM = Deno.env.get('EMAIL_FROM') ?? 'BAUEN <onboarding@resend.dev>';
  const SITIO_URL = Deno.env.get('SITIO_URL') ?? 'https://bauen.com.ar';

  try {
    const { user_id } = await req.json().catch(() => ({ user_id: null }));
    if (!user_id) return json({ error: 'Falta user_id' }, 400);

    if (!RESEND_API_KEY) {
      // Sin proveedor configurado no es un error del usuario: el registro es
      // válido igual. Se deja constancia y se responde ok.
      console.warn('email-bienvenida: RESEND_API_KEY no configurada, no se envía nada');
      return json({ ok: true, enviado: false, motivo: 'proveedor no configurado' });
    }

    const admin = createClient(SUPABASE_URL, SERVICE_KEY, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // El destinatario se lee de la base con el user_id, nunca del cuerpo de la
    // petición: así nadie puede usar esta función para mandar correos a
    // direcciones arbitrarias.
    const { data: perfil } = await admin
      .from('usuarios')
      .select('email, nombre, created_at')
      .eq('id', user_id)
      .maybeSingle();

    if (!perfil?.email) return json({ error: 'Usuario inexistente' }, 404);

    // Sólo se envía para cuentas recién creadas (ventana de 10 minutos). Evita
    // que la función se use para spamear a un cliente existente.
    const edadMin = (Date.now() - new Date(perfil.created_at).getTime()) / 60000;
    if (edadMin > 10) return json({ ok: true, enviado: false, motivo: 'cuenta no reciente' });

    const respuesta = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [perfil.email],
        subject: '¡Bienvenido a BAUEN!',
        html: plantilla(perfil.nombre ?? '', SITIO_URL),
      }),
    });

    if (!respuesta.ok) {
      const detalle = await respuesta.text();
      console.error('email-bienvenida: error del proveedor', detalle);
      return json({ ok: false, enviado: false }, 502);
    }

    await admin.from('auditoria').insert({
      accion: 'email_bienvenida_enviado',
      tabla: 'usuarios',
      registro_id: user_id,
      datos: { email: perfil.email },
    });

    return json({ ok: true, enviado: true });
  } catch (e) {
    console.error('email-bienvenida:', e);
    return json({ error: 'Error interno' }, 500);
  }
});
