import supabase from '@/lib/supabaseClient';

/**
 * Llamadas a la Edge Function "notificaciones" (emails).
 *
 * avisar(): para avisos que no deben frenar nada. Si el email falla, la
 * solicitud o el cambio de estado ya quedaron guardados igual: sólo se deja
 * constancia en la consola.
 */
export const avisar = (accion, payload = {}) => {
  supabase.functions
    .invoke('notificaciones', { body: { accion, ...payload } })
    .then(({ error }) => {
      if (error) console.warn(`[avisos] No se pudo enviar "${accion}":`, error.message);
    })
    .catch((err) => console.warn(`[avisos] No se pudo enviar "${accion}":`, err?.message));
};

/** Formulario de contacto: acá sí interesa el resultado para mostrarlo. */
export const enviarContacto = async ({ nombre, email, empresa, mensaje, sitio_web }) => {
  const { data, error } = await supabase.functions.invoke('notificaciones', {
    body: { accion: 'contacto', nombre, email, empresa, mensaje, sitio_web },
  });

  if (error) {
    let detalle = '';
    try {
      detalle = (await error.context?.json())?.error || '';
    } catch {
      /* sin cuerpo */
    }
    throw new Error(detalle || 'No se pudo enviar el mensaje. Probá de nuevo o escribinos por WhatsApp.');
  }
  if (data?.error) throw new Error(data.error);
  return data;
};
