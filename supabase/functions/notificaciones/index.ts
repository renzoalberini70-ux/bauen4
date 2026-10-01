// ============================================================================
// BAUEN · Edge Function: notificaciones
// ----------------------------------------------------------------------------
// Todos los emails de la web salen de acá:
//
//   accion "contacto"            formulario de Contacto -> email a la empresa
//                                (lo puede usar cualquiera, sin sesión)
//   accion "solicitud_nueva"     un cliente envió una solicitud
//                                -> email a la empresa + confirmación al cliente
//   accion "solicitud_cancelada" el cliente canceló su solicitud -> email a la empresa
//   accion "estado_solicitud"    el admin/empleado cambió el estado -> email al cliente
//
// Seguridad: los destinatarios y el contenido se leen SIEMPRE de la base, nunca
// del cuerpo de la petición (salvo el formulario de contacto, que sólo puede
// escribirle a la empresa). Así nadie puede usar esta función para mandar
// correos a direcciones arbitrarias.
//
// Secretos (Dashboard > Edge Functions > Secrets):
//   RESEND_API_KEY   API key de Resend
//   EMAIL_FROM       remitente con dominio verificado, ej: BAUEN <avisos@comercialdelplatasrl.com>
//   EMAIL_VENTAS     a dónde llegan las solicitudes y los mensajes, ej: ventas@comercialdelplatasrl.com
//   SITIO_URL        dirección de la web, ej: https://bauen.com.ar (sin barra final)
//
// Deploy (IMPORTANTE el --no-verify-jwt: la función valida la sesión por su cuenta):
//   supabase functions deploy notificaciones --no-verify-jwt
// ============================================================================

import { createClient, type SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

// ── Utilidades ──────────────────────────────────────────────────────────────

const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const pesos = (n: unknown) => {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 2 }).format(v);
};

const ESTADOS: Record<string, { titulo: string; texto: string }> = {
  pendiente: { titulo: 'Recibida', texto: 'Recibimos tu solicitud y la estamos revisando.' },
  confirmado: { titulo: 'Confirmada', texto: 'Confirmamos tu solicitud. Nos vamos a comunicar para coordinar el pago y la entrega.' },
  preparado: { titulo: 'En preparación', texto: 'Tu pedido ya está siendo preparado en nuestro depósito.' },
  en_reparto: { titulo: 'En reparto', texto: 'Tu pedido salió del depósito y está en camino.' },
  entregado: { titulo: 'Entregada', texto: 'Tu pedido fue entregado. ¡Gracias por confiar en BAUEN!' },
  cancelado: { titulo: 'Cancelada', texto: 'La solicitud fue cancelada.' },
  rechazado: { titulo: 'No aprobada', texto: 'No pudimos aprobar esta solicitud. Si querés, respondé este email y lo vemos.' },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Plantilla común con el logo de BAUEN. */
const plantilla = (sitio: string, titulo: string, cuerpo: string, boton?: { texto: string; url: string }) => `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#2b3440;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f7;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.08);">
        <tr><td style="background:#3b3a3f;padding:24px 32px;border-bottom:4px solid #ffc80b;">
          <img src="${sitio}/logo-bauen-blanco.png" alt="BAUEN" height="44" style="display:block;height:44px;border:0;">
        </td></tr>
        <tr><td style="padding:32px;">
          <h1 style="margin:0 0 20px;font-size:22px;line-height:1.3;color:#2b3440;">${titulo}</h1>
          ${cuerpo}
          ${boton ? `
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0 0;">
            <tr><td style="background:#3b3a3f;border-radius:10px;">
              <a href="${boton.url}" style="display:inline-block;padding:13px 28px;color:#ffffff;text-decoration:none;font-size:15px;font-weight:600;">${boton.texto}</a>
            </td></tr>
          </table>` : ''}
        </td></tr>
        <tr><td style="padding:20px 32px;background:#f8f9fa;text-align:center;">
          <p style="margin:0;font-size:12px;color:#8a94a3;">BAUEN · Comercial del Plata SRL · Paraná, Entre Ríos</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

const parrafo = (t: string) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;">${t}</p>`;

const tablaItems = (items: any[]) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:16px 0;border-collapse:collapse;font-size:13px;">
  <tr style="background:#f4f5f7;">
    <th align="left" style="padding:8px;border-bottom:1px solid #e5e7eb;">Código</th>
    <th align="left" style="padding:8px;border-bottom:1px solid #e5e7eb;">Artículo</th>
    <th align="right" style="padding:8px;border-bottom:1px solid #e5e7eb;">Cant.</th>
    <th align="right" style="padding:8px;border-bottom:1px solid #e5e7eb;">Subtotal</th>
  </tr>
  ${items.map((d) => `
  <tr>
    <td style="padding:8px;border-bottom:1px solid #f0f1f3;font-family:monospace;">${esc(d.sku_snapshot)}</td>
    <td style="padding:8px;border-bottom:1px solid #f0f1f3;">${esc(d.nombre_snapshot)}${d.medida_snapshot ? ` <span style="color:#8a94a3;">(${esc(d.medida_snapshot)})</span>` : ''}</td>
    <td align="right" style="padding:8px;border-bottom:1px solid #f0f1f3;white-space:nowrap;">${esc(d.cantidad)} ${esc(d.unidad_snapshot ?? '')}</td>
    <td align="right" style="padding:8px;border-bottom:1px solid #f0f1f3;white-space:nowrap;">${pesos(d.subtotal)}</td>
  </tr>`).join('')}
</table>`;

// ── Envío ───────────────────────────────────────────────────────────────────

type Correo = { to: string[]; subject: string; html: string; reply_to?: string };

const enviar = async (correo: Correo) => {
  const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
  const EMAIL_FROM = Deno.env.get('EMAIL_FROM') ?? 'BAUEN <onboarding@resend.dev>';
  if (!RESEND_API_KEY) {
    console.warn('notificaciones: RESEND_API_KEY no configurada, no se envía nada');
    return { ok: false, motivo: 'proveedor no configurado' };
  }
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: EMAIL_FROM, ...correo }),
  });
  if (!r.ok) {
    const detalle = await r.text();
    console.error('notificaciones: error del proveedor', r.status, detalle);
    return { ok: false, motivo: `proveedor ${r.status}` };
  }
  return { ok: true };
};

/** Usuario que llama (o null si no hay sesión). Funciona con claves nuevas y viejas. */
const usuarioQueLlama = async (admin: SupabaseClient, req: Request) => {
  const auth = req.headers.get('Authorization') ?? '';
  const token = auth.replace(/^Bearer\s+/i, '');
  if (token.split('.').length !== 3) return null; // no es un token de sesión
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data?.user) return null;
  const { data: perfil } = await admin
    .from('usuarios')
    .select('id, email, rol, estado')
    .eq('id', data.user.id)
    .maybeSingle();
  return perfil ?? null;
};

const esStaff = (p: any) => p && p.estado !== false && (p.rol === 'admin' || p.rol === 'empleado');

const traerPedido = async (admin: SupabaseClient, pedidoId: string) => {
  const { data: pedido } = await admin
    .from('pedidos')
    .select('id, numero, estado, total, notas, created_at, cliente_id, aviso_empresa_at, ultimo_estado_avisado')
    .eq('id', pedidoId)
    .maybeSingle();
  if (!pedido) return null;
  const [{ data: detalles }, { data: cliente }] = await Promise.all([
    admin
      .from('detalles_pedidos')
      .select('sku_snapshot, nombre_snapshot, medida_snapshot, unidad_snapshot, cantidad, subtotal')
      .eq('pedido_id', pedidoId),
    admin
      .from('usuarios')
      .select('email, nombre, apellido, empresa, telefono')
      .eq('id', pedido.cliente_id)
      .maybeSingle(),
  ]);
  return { pedido, detalles: detalles ?? [], cliente };
};

const nombreCliente = (c: any) =>
  [`${c?.nombre ?? ''} ${c?.apellido ?? ''}`.trim(), c?.empresa].filter(Boolean).join(' · ') || c?.email || 'Cliente';

// ── Servidor ────────────────────────────────────────────────────────────────

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Método no permitido' }, 405);

  const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
  const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? Deno.env.get('CLAVE_SECRETA');
  const SITIO = (Deno.env.get('SITIO_URL') ?? 'https://bauen.com.ar').replace(/\/+$/, '');
  const VENTAS = Deno.env.get('EMAIL_VENTAS');

  if (!SERVICE_KEY) return json({ error: 'Función sin configurar (falta la clave de servicio)' }, 500);

  const admin = createClient(SUPABASE_URL, SERVICE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  try {
    const body = await req.json().catch(() => ({}));
    const accion = String(body?.accion ?? '');

    // ═══════════════════════════ CONTACTO ═══════════════════════════
    if (accion === 'contacto') {
      // Campo trampa: los humanos no lo ven; los bots lo completan.
      if (String(body.sitio_web ?? '').trim()) return json({ ok: true });

      const nombre = String(body.nombre ?? '').trim().slice(0, 120);
      const email = String(body.email ?? '').trim().toLowerCase().slice(0, 200);
      const empresa = String(body.empresa ?? '').trim().slice(0, 150) || null;
      const mensaje = String(body.mensaje ?? '').trim().slice(0, 5000);

      if (!nombre || !mensaje) return json({ error: 'Completá tu nombre y el mensaje.' }, 400);
      if (!EMAIL_RE.test(email)) return json({ error: 'El email no es válido.' }, 400);

      // Límite simple anti-abuso: 3 mensajes cada 10 minutos por email.
      const desde = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      const { count } = await admin
        .from('mensajes_contacto')
        .select('id', { count: 'exact', head: true })
        .ilike('email', email)
        .gte('created_at', desde);
      if ((count ?? 0) >= 3) {
        return json({ error: 'Ya recibimos tus mensajes. Esperá unos minutos antes de mandar otro.' }, 429);
      }

      const { error: errIns } = await admin.from('mensajes_contacto').insert({ nombre, email, empresa, mensaje });
      if (errIns) {
        console.error('notificaciones/contacto: no se pudo guardar', errIns);
        return json({ error: 'No se pudo enviar el mensaje. Probá de nuevo.' }, 500);
      }

      let enviado = false;
      if (VENTAS) {
        const r = await enviar({
          to: [VENTAS],
          reply_to: email,
          subject: `Nuevo mensaje de contacto: ${nombre}`,
          html: plantilla(SITIO, 'Nuevo mensaje desde la web', [
            parrafo(`<strong>Nombre:</strong> ${esc(nombre)}`),
            parrafo(`<strong>Email:</strong> <a href="mailto:${esc(email)}">${esc(email)}</a>`),
            empresa ? parrafo(`<strong>Empresa:</strong> ${esc(empresa)}`) : '',
            `<div style="margin:16px 0;padding:16px;background:#f8f9fa;border-radius:10px;font-size:15px;line-height:1.6;white-space:pre-wrap;">${esc(mensaje)}</div>`,
            parrafo('<span style="color:#8a94a3;font-size:13px;">Respondé este email para contestarle directamente.</span>'),
          ].join('')),
        });
        enviado = r.ok;
      }
      // El mensaje quedó guardado aunque el email falle: para el visitante está enviado.
      return json({ ok: true, enviado });
    }

    // A partir de acá, todo requiere sesión.
    const quien = await usuarioQueLlama(admin, req);
    if (!quien) return json({ error: 'Sesión inválida' }, 401);

    const pedidoId = String(body.pedido_id ?? '');
    if (!pedidoId) return json({ error: 'Falta pedido_id' }, 400);

    const datos = await traerPedido(admin, pedidoId);
    if (!datos) return json({ error: 'Solicitud inexistente' }, 404);
    const { pedido, detalles, cliente } = datos;

    const esDueno = pedido.cliente_id === quien.id;
    const linkCliente = `${SITIO}/cliente/pedidos/${pedido.id}`;
    const linkAdmin = `${SITIO}/admin/pedidos`;

    // ═══════════════════════ SOLICITUD NUEVA ═══════════════════════
    if (accion === 'solicitud_nueva') {
      if (!esDueno && !esStaff(quien)) return json({ error: 'No autorizado' }, 403);
      if (pedido.aviso_empresa_at) return json({ ok: true, repetido: true });

      // Se marca ANTES de enviar: si la web reintenta, no se duplica.
      await admin.from('pedidos').update({ aviso_empresa_at: new Date().toISOString(), ultimo_estado_avisado: pedido.estado }).eq('id', pedido.id);

      const resultados: Record<string, boolean> = {};

      if (VENTAS) {
        const r = await enviar({
          to: [VENTAS],
          reply_to: cliente?.email ?? undefined,
          subject: `Nueva solicitud N° ${pedido.numero} · ${nombreCliente(cliente)}`,
          html: plantilla(SITIO, `Nueva solicitud N° ${pedido.numero}`, [
            parrafo(`<strong>Cliente:</strong> ${esc(nombreCliente(cliente))}`),
            parrafo(`<strong>Email:</strong> <a href="mailto:${esc(cliente?.email)}">${esc(cliente?.email)}</a>${cliente?.telefono ? ` · <strong>Tel:</strong> ${esc(cliente.telefono)}` : ''}`),
            tablaItems(detalles),
            parrafo(`<strong>Total estimado (sin IVA):</strong> ${pesos(pedido.total)}`),
            pedido.notas ? `<div style="margin:12px 0;padding:14px;background:#fff8e1;border-radius:10px;font-size:14px;line-height:1.6;white-space:pre-wrap;"><strong>Comentario del cliente:</strong><br>${esc(pedido.notas)}</div>` : '',
          ].join(''), { texto: 'Ver en el panel', url: linkAdmin }),
        });
        resultados.empresa = r.ok;
      }

      if (cliente?.email) {
        const r = await enviar({
          to: [cliente.email],
          subject: `Recibimos tu solicitud N° ${pedido.numero}`,
          html: plantilla(SITIO, `¡Recibimos tu solicitud N° ${pedido.numero}!`, [
            parrafo(`Hola${cliente?.nombre ? ` ${esc(cliente.nombre)}` : ''}:`),
            parrafo('Recibimos tu solicitud de cotización. La vamos a revisar y te avisamos por este medio cuando esté confirmada.'),
            tablaItems(detalles),
            parrafo(`<strong>Total estimado (sin IVA):</strong> ${pesos(pedido.total)}`),
            parrafo('<span style="color:#8a94a3;font-size:13px;">Los precios son de lista y no incluyen IVA. No se cobra nada desde la web.</span>'),
          ].join(''), { texto: 'Ver mi solicitud', url: linkCliente }),
        });
        resultados.cliente = r.ok;
      }

      return json({ ok: true, enviados: resultados });
    }

    // ═════════════════════ SOLICITUD CANCELADA ═════════════════════
    if (accion === 'solicitud_cancelada') {
      if (!esDueno && !esStaff(quien)) return json({ error: 'No autorizado' }, 403);
      if (pedido.estado !== 'cancelado' || pedido.ultimo_estado_avisado === 'cancelado') return json({ ok: true, repetido: true });
      await admin.from('pedidos').update({ ultimo_estado_avisado: 'cancelado' }).eq('id', pedido.id);

      if (!VENTAS) return json({ ok: true, enviado: false });
      const r = await enviar({
        to: [VENTAS],
        reply_to: cliente?.email ?? undefined,
        subject: `Solicitud N° ${pedido.numero} cancelada por el cliente`,
        html: plantilla(SITIO, `El cliente canceló la solicitud N° ${pedido.numero}`, [
          parrafo(`<strong>Cliente:</strong> ${esc(nombreCliente(cliente))} (${esc(cliente?.email)})`),
          tablaItems(detalles),
        ].join(''), { texto: 'Ver en el panel', url: linkAdmin }),
      });
      return json({ ok: true, enviado: r.ok });
    }

    // ═══════════════════════ CAMBIO DE ESTADO ═══════════════════════
    if (accion === 'estado_solicitud') {
      if (!esStaff(quien)) return json({ error: 'No autorizado' }, 403);
      if (pedido.ultimo_estado_avisado === pedido.estado) return json({ ok: true, repetido: true });
      await admin.from('pedidos').update({ ultimo_estado_avisado: pedido.estado }).eq('id', pedido.id);

      if (!cliente?.email) return json({ ok: true, enviado: false });
      const info = ESTADOS[pedido.estado] ?? { titulo: pedido.estado, texto: '' };
      const r = await enviar({
        to: [cliente.email],
        reply_to: VENTAS ?? undefined,
        subject: `Tu solicitud N° ${pedido.numero}: ${info.titulo}`,
        html: plantilla(SITIO, `Solicitud N° ${pedido.numero}: ${info.titulo}`, [
          parrafo(`Hola${cliente?.nombre ? ` ${esc(cliente.nombre)}` : ''}:`),
          parrafo(info.texto),
          tablaItems(detalles),
          parrafo(`<strong>Total (sin IVA):</strong> ${pesos(pedido.total)}`),
        ].join(''), { texto: 'Ver mi solicitud', url: linkCliente }),
      });
      return json({ ok: true, enviado: r.ok });
    }

    return json({ error: 'Acción desconocida' }, 400);
  } catch (e) {
    console.error('notificaciones:', e);
    return json({ error: 'Error interno' }, 500);
  }
});
