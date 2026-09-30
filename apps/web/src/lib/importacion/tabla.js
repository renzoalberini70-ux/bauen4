import {
  COLUMNAS_STAGING, filaVacia, limpiar, sinAcentos, normalizarNumero,
  normalizarUnidad, esNumero, unidadDeLeyenda, formatoCategoria,
} from '@/lib/importacion/normalizar';

/**
 * Convierte una tabla (filas x celdas, venga de un CSV o de una hoja de Excel)
 * en filas de staging.
 *
 * Tolera planillas "de proveedor", no sólo CSV prolijos:
 *   · el encabezado puede no estar en la primera fila (títulos, logo, fecha arriba);
 *   · filas con una sola celda de texto en MAYÚSCULAS se toman como título de
 *     sección y pasan a ser la familia (subcategoría) de los productos de abajo;
 *   · "PRECIO POR CAJA" y similares definen la unidad si no hay columna de unidad.
 */

const ALIAS = {
  sku: 'sku', codigo: 'sku', cod: 'sku', codigo_producto: 'sku', cod_articulo: 'sku', codigo_articulo: 'sku',
  nombre: 'nombre', descripcion: 'nombre', producto: 'nombre', detalle: 'nombre', articulo_descripcion: 'nombre',
  precio: 'precio', precio_lista: 'precio', precio_de_lista: 'precio', uni: null, precio_unitario: 'precio',
  lista: 'precio', importe: 'precio', precio_sin_iva: 'precio',
  unidad: 'unidad', unidad_venta: 'unidad', unidad_de_venta: 'unidad', u_m: 'unidad', um: 'unidad',
  terminacion: 'terminacion', term: 'terminacion', termi: 'terminacion', color: 'terminacion', acabado: 'terminacion',
  medida: 'medida', medidas: 'medida',
  empaque: 'empaque', emp: 'empaque', pack: 'empaque', master: 'empaque', bulto: 'empaque', cantidad_por_bulto: 'empaque',
  articulo: 'articulo', art: 'articulo', modelo: 'articulo',
  categoria: 'categoria', rubro: 'categoria',
  subcategoria: 'subcategoria', familia: 'subcategoria', linea: 'subcategoria',
  lista_origen: 'lista_origen',
  fecha_lista: 'fecha_lista', fecha: 'fecha_lista',
  pagina_origen: 'pagina_origen', pagina: 'pagina_origen',
  unidad_inferida: 'unidad_inferida',
  columnas_crudas: 'columnas_crudas',
};

export const normalizarEncabezado = (texto) =>
  sinAcentos(texto)
    .trim()
    .toLowerCase()
    .replace(/\$/g, ' precio ')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

const columnaDe = (encabezado) => {
  const n = normalizarEncabezado(encabezado);
  if (!n) return null;
  if (n in ALIAS) return ALIAS[n];
  if (COLUMNAS_STAGING.includes(n)) return n;
  if (/^precio/.test(n) || /_precio$/.test(n) || n === 'precio_uni' || n === 'precio_uni_') return 'precio';
  if (/^uni(dad)?$/.test(n)) return 'unidad';
  return null;
};

/** Busca la fila de encabezados en las primeras filas. Devuelve { indice, columnas } o null. */
const buscarEncabezado = (filas, maxFilas = 40) => {
  for (let i = 0; i < Math.min(filas.length, maxFilas); i += 1) {
    const cols = filas[i].map(columnaDe);
    // "UNI" suelto es ambiguo (unidad o precio unitario): si ya hay precio, es unidad.
    filas[i].forEach((h, j) => {
      if (cols[j] === null && /^uni\.?$/i.test(String(h).trim())) cols[j] = 'unidad';
    });
    if (cols.includes('sku') && cols.includes('nombre')) return { indice: i, columnas: cols };
  }
  return null;
};

const esTituloDeSeccion = (celdas) => {
  const llenas = celdas.map(limpiar).filter(Boolean);
  if (llenas.length !== 1) return null;
  const t = llenas[0];
  const letras = t.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, '');
  if (letras.length < 4) return null;
  const mayus = letras.replace(/[^A-ZÁÉÍÓÚÑ]/g, '').length;
  return mayus / letras.length >= 0.8 ? t : null;
};

/**
 * @param {string[][]} filas  celdas como texto (o número, en Excel)
 * @param {object} contexto   { lista_origen, hoja }
 */
export const tablaAFilas = (filas, contexto = {}) => {
  const enc = buscarEncabezado(filas);
  if (!enc) return null;

  const { indice, columnas } = enc;
  const reconocidas = [...new Set(columnas.filter(Boolean))];
  const ignoradas = filas[indice]
    .map((h, j) => (columnas[j] ? null : limpiar(h)))
    .filter(Boolean);

  const salida = [];
  let seccion = null;
  let unidadSeccion = null;

  for (let i = indice + 1; i < filas.length; i += 1) {
    const celdas = filas[i] || [];
    if (!celdas.some((c) => limpiar(c))) continue;

    const leyenda = celdas.map((c) => unidadDeLeyenda(String(c ?? ''))).find(Boolean);
    if (leyenda) { unidadSeccion = leyenda; continue; }

    const titulo = esTituloDeSeccion(celdas);
    if (titulo) { seccion = titulo; unidadSeccion = null; continue; }

    const fila = filaVacia();
    columnas.forEach((col, j) => {
      if (!col) return;
      const v = celdas[j];
      if (v == null || String(v).trim() === '') return;
      const texto = typeof v === 'number' && (col === 'precio' || col === 'empaque')
        ? normalizarNumero(v)
        : String(v);
      fila[col] = fila[col] ? `${fila[col]} ${texto}` : texto;
    });

    // Filas sin código ni descripción (subtotales, notas): se ignoran.
    if (!limpiar(fila.sku) && !limpiar(fila.nombre)) continue;

    // Unidad y bulto a veces vienen invertidos ("Caja" en bulto, "6" en unidad).
    if (fila.unidad && esNumero(fila.unidad) && fila.empaque && normalizarUnidad(fila.empaque)) {
      [fila.unidad, fila.empaque] = [fila.empaque, fila.unidad];
    }
    if (fila.unidad && !normalizarUnidad(fila.unidad)) {
      if (esNumero(fila.unidad) && !fila.empaque) fila.empaque = fila.unidad;
      fila.unidad = null;
      fila.unidad_inferida = 'si';
    }
    if (!fila.unidad && unidadSeccion) {
      fila.unidad = unidadSeccion.unidad;
      if (!unidadSeccion.segura) fila.unidad_inferida = 'si';
    }

    if (!fila.subcategoria && seccion) fila.subcategoria = seccion;
    if (fila.categoria) fila.categoria = formatoCategoria(fila.categoria);
    if (!fila.lista_origen && contexto.lista_origen) fila.lista_origen = contexto.lista_origen;
    if (!fila.columnas_crudas && contexto.hoja) fila.columnas_crudas = `hoja: ${contexto.hoja}`;

    salida.push(fila);
  }

  return { filas: salida, columnas: reconocidas, ignoradas };
};

export const columnasFaltantesMensaje = (encabezadosVistos) =>
  'No se encontró una fila de encabezados con columnas de código (sku / código) y ' +
  `descripción (nombre / descripción). Encabezados vistos: ${encabezadosVistos || '(ninguno)'}.`;
