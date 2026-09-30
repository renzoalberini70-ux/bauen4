import supabase from '@/lib/supabaseClient';

/**
 * Llamadas a la Edge Function "admin-usuarios".
 *
 * Son las únicas operaciones que necesitan privilegios de servidor:
 * crear una cuenta de empleado y eliminar una cuenta por completo (perfil +
 * Auth). La service_role key vive sólo en el servidor de Supabase, nunca acá.
 *
 * La función valida del lado del servidor que quien llama sea un administrador
 * activo. Estas funciones no son una barrera de seguridad, son un transporte.
 */

const invocar = async (accion, payload = {}) => {
  const { data, error } = await supabase.functions.invoke('admin-usuarios', {
    body: { accion, ...payload },
  });

  if (error) {
    // La Edge Function devuelve el detalle en el cuerpo, no en el mensaje.
    let detalle = '';
    try {
      detalle = (await error.context?.json())?.error || '';
    } catch {
      /* sin cuerpo parseable */
    }
    throw new Error(detalle || error.message || 'Error al contactar el servidor');
  }

  if (data?.error) throw new Error(data.error);
  return data;
};

export const crearEmpleado = ({ email, password, nombre, apellido, empresa, telefono }) =>
  invocar('crear_empleado', { email, password, nombre, apellido, empresa, telefono });

export const eliminarUsuario = (id) => invocar('eliminar_usuario', { id });
