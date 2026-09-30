// ============================================================================
// BAUEN · Edge Function: admin-usuarios
// ----------------------------------------------------------------------------
// Única vía para:
//   · crear cuentas de EMPLEADO  (acción "crear_empleado")
//   · eliminar una cuenta por completo, perfil + Auth (acción "eliminar_usuario")
//
// Por qué hace falta: la service_role key NUNCA puede estar en el navegador.
// Esta función corre en el servidor de Supabase, valida que quien llama sea un
// administrador ACTIVO, y recién ahí usa la service_role.
//
// El rol 'empleado' se escribe en app_metadata, que sólo puede setearse con la
// service_role. El trigger fn_crear_perfil_usuario lo lee de ahí. Por eso un
// cliente no puede autoproclamarse empleado ni aunque manipule el signUp.
//
// Deploy:  supabase functions deploy admin-usuarios
// (instrucciones completas en la respuesta del chat)
// ============================================================================

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Método no permitido' }, 405);

  const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
  const ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')!;
  const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

  try {
    // ---------------------------------------------------------------- 1. Auth
    const authHeader = req.headers.get('Authorization') ?? '';
    if (!authHeader.startsWith('Bearer ')) {
      return json({ error: 'Falta el token de sesión' }, 401);
    }

    // Cliente "como el usuario": sólo sirve para saber QUIÉN llama.
    const userClient = createClient(SUPABASE_URL, ANON_KEY, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: { user }, error: userError } = await userClient.auth.getUser();
    if (userError || !user) return json({ error: 'Sesión inválida' }, 401);

    // Cliente con privilegios. A partir de acá todo se valida a mano.
    const admin = createClient(SUPABASE_URL, SERVICE_KEY, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // ------------------------------------------------- 2. ¿Es admin ACTIVO?
    const { data: perfil, error: perfilError } = await admin
      .from('usuarios')
      .select('id, email, rol, estado')
      .eq('id', user.id)
      .maybeSingle();

    if (perfilError) return json({ error: 'No se pudo verificar el perfil' }, 500);
    if (!perfil || perfil.rol !== 'admin' || perfil.estado !== true) {
      return json({ error: 'Acción reservada al administrador' }, 403);
    }

    // ------------------------------------------------------- 3. Despachador
    const body = await req.json().catch(() => ({}));
    const accion = body?.accion;

    // ============================ CREAR EMPLEADO ============================
    if (accion === 'crear_empleado') {
      const email = String(body.email ?? '').trim().toLowerCase();
      const password = String(body.password ?? '');

      if (!email || !email.includes('@')) return json({ error: 'Email inválido' }, 400);
      if (password.length < 8) {
        return json({ error: 'La contraseña debe tener al menos 8 caracteres' }, 400);
      }

      const { data: creado, error: createError } = await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true, // el admin da el alta: no hace falta que confirme mail
        app_metadata: { rol: 'empleado', creado_por: perfil.id },
        user_metadata: {
          nombre: String(body.nombre ?? ''),
          apellido: String(body.apellido ?? ''),
          empresa: String(body.empresa ?? ''),
          telefono: String(body.telefono ?? ''),
        },
      });

      if (createError) {
        const msg = /already been registered|already exists/i.test(createError.message)
          ? 'Ya existe una cuenta con ese email'
          : createError.message;
        return json({ error: msg }, 400);
      }

      // El trigger ya creó el perfil con rol 'empleado'. Reforzamos por si el
      // trigger no estuviera instalado todavía (idempotente).
      const { data: perfilNuevo } = await admin
        .from('usuarios')
        .update({ rol: 'empleado', estado: true, creado_por: perfil.id })
        .eq('id', creado.user.id)
        .select()
        .maybeSingle();

      await admin.from('auditoria').insert({
        actor_id: perfil.id,
        actor_email: perfil.email,
        accion: 'empleado_creado',
        tabla: 'usuarios',
        registro_id: creado.user.id,
        datos: { email },
      });

      return json({ ok: true, usuario: perfilNuevo ?? { id: creado.user.id, email, rol: 'empleado' } });
    }

    // =========================== ELIMINAR USUARIO ===========================
    if (accion === 'eliminar_usuario') {
      const id = String(body.id ?? '');
      if (!id) return json({ error: 'Falta el id del usuario' }, 400);
      if (id === perfil.id) return json({ error: 'No podés eliminar tu propia cuenta' }, 400);

      const { data: objetivo } = await admin
        .from('usuarios')
        .select('id, email, rol')
        .eq('id', id)
        .maybeSingle();

      if (objetivo?.rol === 'admin') {
        return json({ error: 'No se puede eliminar a un administrador desde el panel' }, 403);
      }

      // Borrar en Auth elimina el perfil por el ON DELETE CASCADE.
      const { error: delError } = await admin.auth.admin.deleteUser(id);
      if (delError) return json({ error: delError.message }, 400);

      await admin.from('auditoria').insert({
        actor_id: perfil.id,
        actor_email: perfil.email,
        accion: 'usuario_eliminado_completo',
        tabla: 'auth.users',
        registro_id: id,
        datos: { email: objetivo?.email ?? null, rol: objetivo?.rol ?? null },
      });

      return json({ ok: true });
    }

    return json({ error: 'Acción desconocida' }, 400);
  } catch (e) {
    console.error('admin-usuarios:', e);
    return json({ error: 'Error interno' }, 500);
  }
});
