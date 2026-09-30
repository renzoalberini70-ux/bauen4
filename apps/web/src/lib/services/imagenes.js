import supabase from '@/lib/supabaseClient';

/**
 * Subida de imágenes de producto a Supabase Storage (bucket "productos").
 *
 * El bucket es público para lectura y sólo el staff puede subir (políticas de
 * la migración 05; el bucket lo crea la 06). Se devuelve la URL pública, que
 * se guarda en productos.imagen: así la card y el detalle la muestran sin
 * ningún cambio, igual que una URL pegada a mano.
 *
 * Nunca se sobrescribe ni se borra un archivo: cada subida tiene nombre único,
 * de modo que un error no puede dejar a otro producto sin su foto.
 */

const BUCKET = 'productos';
const MAX_BYTES = 5 * 1024 * 1024;
const TIPOS = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

const carpeta = (sku) =>
  String(sku || 'sin-sku')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'sin-sku';

export const validarImagen = (archivo) => {
  if (!archivo) return 'No se eligió ningún archivo.';
  if (!TIPOS[archivo.type]) return 'Formato no admitido. Usá JPG, PNG, WEBP o GIF.';
  if (archivo.size > MAX_BYTES) return 'La imagen pesa más de 5 MB. Achicala o exportala en menor calidad.';
  return null;
};

export const subirImagenProducto = async (archivo, sku) => {
  const invalida = validarImagen(archivo);
  if (invalida) throw new Error(invalida);

  const unico = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const ruta = `${carpeta(sku)}/${unico}.${TIPOS[archivo.type]}`;

  const { error } = await supabase.storage.from(BUCKET).upload(ruta, archivo, {
    cacheControl: '31536000',
    contentType: archivo.type,
    upsert: false,
  });

  if (error) {
    const msg = error.message || '';
    if (/bucket not found/i.test(msg)) {
      throw new Error('Falta crear el espacio de imágenes. Ejecutá la migración 06 en Supabase.');
    }
    if (/row-level security|unauthorized|not authorized|403/i.test(msg)) {
      throw new Error('Tu usuario no tiene permiso para subir imágenes.');
    }
    throw new Error(msg || 'No se pudo subir la imagen.');
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(ruta);
  return data.publicUrl;
};
