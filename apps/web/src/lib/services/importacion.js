import supabase from '@/lib/supabaseClient';
import { sanearFila } from '@/lib/importacion/normalizar';
import { tablaAFilas, columnasFaltantesMensaje } from '@/lib/importacion/tabla';
import { leerCsv, decodificarTexto } from '@/lib/importacion/csv';
import { leerXlsx } from '@/lib/importacion/xlsx';
import { extraerDePdf } from '@/lib/importacion/pdf';

/**
 * Importación de la lista de precios desde el panel.
 *
 * Acepta CSV/TXT, Excel (.xlsx) y PDF. Cada formato se convierte a las mismas
 * filas de staging y de ahí en más el circuito es el de la migración 05:
 *   1. Se vacía la tabla de staging (rpc_limpiar_staging).
 *   2. Se suben las filas a import_productos_raw.
 *   3. Se muestra la vista previa (vista_previa_importacion).
 *   4. Se ejecuta rpc_importar_catalogo (merge por SKU, no destructivo).
 *
 * RLS sigue exigiendo que quien lo haga sea admin.
 */

const TAM_LOTE = 500;
const MAX_BYTES = 40 * 1024 * 1024;

export const EXTENSIONES_ACEPTADAS = '.csv,.txt,.tsv,.xlsx,.xls,.pdf';

const extension = (nombre = '') => (nombre.split('.').pop() || '').toLowerCase();

const nombreSinExtension = (nombre = '') => nombre.replace(/\.[^.]+$/, '');

/**
 * pdf.js y jszip se cargan recién cuando hacen falta: el resto del sitio no
 * los descarga nunca. Se usa la build "legacy" de pdf.js, que funciona también
 * en navegadores no tan nuevos.
 */
const cargarPdfjs = async () => {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const worker = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url');
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  return pdfjs;
};

const cargarJszip = async () => {
  const mod = await import('jszip');
  return mod.default || mod;
};

/**
 * Si un código aparece más de una vez (el PDF repite artículos en secciones de
 * distinta fecha), gana automáticamente:
 *   1. la aparición con la fecha de lista más nueva;
 *   2. a igual fecha, la que tiene precio;
 *   3. si siguen empatadas, la última que aparece en el archivo.
 * Así una sección vieja nunca pisa un precio nuevo.
 */
const resolverDuplicados = (filas) => {
  const porSku = new Map();
  const sinSku = [];
  let repetidos = 0;
  for (const f of filas) {
    if (!f.sku) { sinSku.push(f); continue; }
    const k = f.sku.toLowerCase();
    const previa = porSku.get(k);
    if (!previa) { porSku.set(k, f); continue; }
    repetidos += 1;
    const fNueva = f.fecha_lista || '';
    const fPrevia = previa.fecha_lista || '';
    if (fNueva > fPrevia) porSku.set(k, f);
    else if (fNueva === fPrevia && (f.precio || !previa.precio)) porSku.set(k, f);
  }
  return { filas: [...porSku.values(), ...sinSku], repetidos };
};

const resumir = (filas) => ({
  sinSku: filas.filter((f) => !f.sku).length,
  sinPrecio: filas.filter((f) => f.sku && !f.precio).length,
  revisar: filas.filter((f) => f.sku && f.unidad_inferida === 'si').length,
});

/**
 * Lee el archivo elegido y devuelve las filas listas para subir.
 * onProgreso(texto) informa el avance (en un PDF de 90 páginas tarda unos segundos).
 */
export const procesarArchivo = async (archivo, onProgreso) => {
  if (archivo.size > MAX_BYTES) {
    throw new Error('El archivo supera los 40 MB. Revisá que sea la lista de precios y no otro archivo.');
  }
  const ext = extension(archivo.name);
  const lista_origen = nombreSinExtension(archivo.name);
  const buffer = await archivo.arrayBuffer();

  let crudas = [];
  let detalle = {};
  let columnas = [];
  let ignoradas = [];

  if (ext === 'pdf') {
    onProgreso?.('Abriendo PDF...');
    const pdfjs = await cargarPdfjs();
    let doc;
    try {
      doc = await pdfjs.getDocument({ data: new Uint8Array(buffer), verbosity: 0 }).promise;
    } catch {
      throw new Error('No se pudo abrir el PDF. Puede estar dañado o protegido con contraseña.');
    }
    try {
      const r = await extraerDePdf(doc, {
        lista_origen,
        onProgreso: (n, total) => onProgreso?.(`Leyendo página ${n} de ${total}...`),
      });
      crudas = r.filas;
      detalle = { formato: 'PDF', paginas: doc.numPages, noLeidos: r.noLeidos, vacios: r.vacios, paginasSinDatos: r.paginasSinDatos };
    } finally {
      doc.destroy?.();
    }
    if (!crudas.length) {
      throw new Error(
        'No se encontraron productos en el PDF. Si es un escaneo (una foto de la lista), no tiene texto ' +
        'para leer: pedile al proveedor el PDF original o el Excel.'
      );
    }
    columnas = ['sku', 'nombre', 'precio', 'unidad', 'terminacion', 'medida', 'empaque', 'articulo', 'categoria', 'subcategoria'];
  } else if (ext === 'xlsx' || ext === 'xlsm') {
    onProgreso?.('Leyendo Excel...');
    const hojas = await leerXlsx(buffer, await cargarJszip());
    const leidas = [];
    const vistos = [];
    for (const hoja of hojas) {
      const r = tablaAFilas(hoja.filas, { lista_origen, hoja: hojas.length > 1 ? hoja.nombre : null });
      if (r) {
        crudas.push(...r.filas);
        columnas = [...new Set([...columnas, ...r.columnas])];
        ignoradas = [...new Set([...ignoradas, ...r.ignoradas])];
        leidas.push(hoja.nombre);
      } else {
        vistos.push(...(hoja.filas.find((f) => f.some((c) => c != null && String(c).trim())) || []).filter(Boolean));
      }
    }
    if (!leidas.length) throw new Error(columnasFaltantesMensaje(vistos.slice(0, 12).join(', ')));
    detalle = { formato: 'Excel', hojas: leidas };
  } else if (ext === 'xls') {
    throw new Error('Los .xls (Excel 97-2003) no se pueden leer. Abrilo en Excel y usá "Guardar como" > Libro de Excel (.xlsx).');
  } else {
    const { filas, separador } = leerCsv(decodificarTexto(buffer));
    if (filas.length < 2) throw new Error('El archivo no tiene filas de datos (sólo encabezado o está vacío).');
    const r = tablaAFilas(filas, { lista_origen });
    if (!r) throw new Error(columnasFaltantesMensaje((filas[0] || []).join(', ')));
    crudas = r.filas;
    columnas = r.columnas;
    ignoradas = r.ignoradas;
    detalle = { formato: 'CSV', separador };
  }

  const saneadas = crudas.map(sanearFila);
  const { filas, repetidos } = resolverDuplicados(saneadas);

  return {
    filas,
    columnas,
    ignoradas,
    detalle,
    advertencias: { ...resumir(filas), duplicados: repetidos },
  };
};

/** Cuántas filas hay en staging y cuántas todavía no se importaron. */
export const estadoStaging = async () => {
  const [{ count: total, error: e1 }, { count: pendientes, error: e2 }] = await Promise.all([
    supabase.from('import_productos_raw').select('id', { count: 'exact', head: true }),
    supabase.from('import_productos_raw').select('id', { count: 'exact', head: true }).is('importado_at', null),
  ]);
  if (e1 || e2) throw e1 || e2;
  return { total: total || 0, pendientes: pendientes || 0 };
};

export const limpiarStaging = async () => {
  const { error } = await supabase.rpc('rpc_limpiar_staging');
  if (error) throw error;
};

/** Vacía el staging y sube las filas en lotes. onProgreso(subidas, total). */
export const subirAStaging = async (filas, onProgreso) => {
  await limpiarStaging();
  for (let i = 0; i < filas.length; i += TAM_LOTE) {
    const lote = filas.slice(i, i + TAM_LOTE);
    const { error } = await supabase.from('import_productos_raw').insert(lote);
    if (error) {
      throw new Error(
        `Falló la subida en las filas ${i + 1}–${i + lote.length}: ${error.message}. ` +
        'No se importó nada; podés volver a intentar.'
      );
    }
    onProgreso?.(Math.min(i + TAM_LOTE, filas.length), filas.length);
  }
};

const tipoDeAccion = (accion = '') => {
  if (accion.startsWith('ALTA')) return 'altas';
  if (accion.startsWith('ACTUALIZA')) return 'actualizaPrecio';
  if (accion.startsWith('DESCARTAR')) return 'descartadas';
  return 'sinCambios';
};

/** Resumen de la vista previa + una muestra de filas con cambios. */
export const traerVistaPrevia = async ({ muestra = 50 } = {}) => {
  const resumen = { altas: 0, actualizaPrecio: 0, descartadas: 0, sinCambios: 0 };
  const ejemplos = [];
  const PAGINA = 1000;

  for (let desde = 0; ; desde += PAGINA) {
    const { data, error } = await supabase
      .from('vista_previa_importacion')
      .select('sku, nombre, precio, unidad, accion, editado_manual')
      .range(desde, desde + PAGINA - 1);
    if (error) throw error;

    for (const fila of data || []) {
      const tipo = tipoDeAccion(fila.accion);
      resumen[tipo] += 1;
      if (tipo !== 'sinCambios' && ejemplos.length < muestra) ejemplos.push({ ...fila, tipo });
    }
    if (!data || data.length < PAGINA) break;
  }

  return { resumen, ejemplos };
};

export const importarCatalogo = async (etiqueta, desactivarFaltantes = false) => {
  const { data, error } = await supabase.rpc('rpc_importar_catalogo', {
    p_etiqueta: etiqueta,
    p_desactivar_faltantes: desactivarFaltantes,
  });
  if (error) throw error;
  return data;
};

export const traerHistorial = async (limite = 10) => {
  const { data, error } = await supabase
    .from('importaciones')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limite);
  if (error) throw error;
  return data || [];
};
