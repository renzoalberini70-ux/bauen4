/**
 * Normalización común a todos los formatos de importación (CSV, Excel, PDF).
 *
 * Todo lo que sale de acá va a la tabla de staging como TEXTO. La base vuelve a
 * validar (txt_a_numero, lista de unidades), pero conviene limpiar antes: una
 * fecha mal escrita o un número de página con letras hacía fallar la
 * importación entera.
 */

export const COLUMNAS_STAGING = [
  'sku', 'nombre', 'precio', 'unidad', 'terminacion', 'medida', 'empaque',
  'articulo', 'categoria', 'subcategoria', 'lista_origen', 'fecha_lista',
  'pagina_origen', 'unidad_inferida', 'columnas_crudas',
];

/** Fila con todas las columnas en null: PostgREST inserta mejor filas homogéneas. */
export const filaVacia = () => Object.fromEntries(COLUMNAS_STAGING.map((c) => [c, null]));

export const sinAcentos = (texto) =>
  String(texto ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '');

export const limpiar = (texto) => {
  const v = String(texto ?? '').replace(/\s+/g, ' ').trim();
  return v === '' ? null : v;
};

/**
 * Deja el número en el formato que entiende la base (coma o punto decimal,
 * sin separador de miles). "$ 11.129,931" -> "11129,931". "$ -" -> null.
 */
export const normalizarNumero = (valor) => {
  if (valor == null) return null;
  if (typeof valor === 'number') {
    return Number.isFinite(valor) ? String(valor).replace('.', ',') : null;
  }
  let v = String(valor).replace(/\$/g, '').replace(/\s/g, '');
  if (v === '' || /^-+$/.test(v)) return null;
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v)) v = v.replace(/\./g, '');
  return v;
};

export const esNumero = (texto) => /^\$?\s*\d[\d.,]*$/.test(String(texto ?? '').trim());

// ── Unidades de venta ────────────────────────────────────────────────────────
// Deben coincidir con el CHECK de productos (migración 07) y con UNIDADES de
// lib/formato.js.
export const UNIDADES_VALIDAS = ['MIL', 'CIENTO', 'UNI', 'KG', 'MTS', 'CAJA', 'BOLSA', 'GRUESA', 'PAR', 'JUEGO', 'ROLLO'];

const ALIAS_UNIDAD = {
  MIL: 'MIL', MILLAR: 'MIL', '1000': 'MIL', 'X1000': 'MIL',
  CIENTO: 'CIENTO', CTO: 'CIENTO', '100': 'CIENTO', 'X100': 'CIENTO',
  UNI: 'UNI', UN: 'UNI', UNID: 'UNI', UNIDAD: 'UNI', UNIDADES: 'UNI', U: 'UNI',
  KG: 'KG', KGS: 'KG', KILO: 'KG', KILOS: 'KG', KILOGRAMO: 'KG', KILOGRAMOS: 'KG',
  MTS: 'MTS', MT: 'MTS', M: 'MTS', METRO: 'MTS', METROS: 'MTS', MTRS: 'MTS',
  CAJA: 'CAJA', CAJAS: 'CAJA', CJA: 'CAJA', CJ: 'CAJA',
  BOL: 'BOLSA', BOLSA: 'BOLSA', BOLSAS: 'BOLSA',
  GRUESA: 'GRUESA', GRUESAS: 'GRUESA', GSA: 'GRUESA',
  PAR: 'PAR', PARES: 'PAR',
  JGO: 'JUEGO', JUEGO: 'JUEGO', JUEGOS: 'JUEGO',
  ROL: 'ROLLO', ROLLO: 'ROLLO', ROLLOS: 'ROLLO',
};

/** "Mil" -> "MIL", "Caja" -> "CAJA", "BOL" -> "BOLSA". Desconocida -> null. */
export const normalizarUnidad = (texto) => {
  if (texto == null) return null;
  const k = sinAcentos(texto).toUpperCase().replace(/[^A-Z0-9]/g, '');
  return ALIAS_UNIDAD[k] || null;
};

/**
 * Unidad a partir de una leyenda tipo "PRECIO POR 1000 UNIDADES",
 * "PRECIO POR GRUESA (144 UNIDADES)", "PRECIOx KILOGRAMO", "Precio por par.".
 * Devuelve { unidad, segura }. segura = false cuando la leyenda es ambigua.
 */
export const unidadDeLeyenda = (texto) => {
  const t = sinAcentos(texto).toUpperCase();
  if (!/PRECIOS?\s*(POR|X)/.test(t)) return null;
  const resto = t.replace(/^.*?PRECIOS?\s*(POR|X)\s*/, '');
  // Una cantidad manda sobre la palabra "unidades": "POR 1000 UNIDADES" es por mil,
  // "POR GRUESA (144 UNIDADES)" es por gruesa.
  if (/GRUESA/.test(resto)) return { unidad: 'GRUESA', segura: !/CAJA|BOLSA/.test(resto) };
  if (/\b(1000|MIL)\b/.test(resto)) return { unidad: 'MIL', segura: !/\b100\b/.test(resto) };
  if (/\b100\b/.test(resto)) return { unidad: 'CIENTO', segura: true };
  if (/KILO/.test(resto)) return { unidad: 'KG', segura: true };
  const caja = /CAJA/.test(resto);
  const bolsa = /BOLSA/.test(resto);
  if (caja && bolsa) return { unidad: 'CAJA', segura: false };
  if (caja) return { unidad: 'CAJA', segura: true };
  if (bolsa) return { unidad: 'BOLSA', segura: true };
  if (/\bPAR(ES)?\b/.test(resto)) return { unidad: 'PAR', segura: true };
  if (/METRO/.test(resto)) return { unidad: 'MTS', segura: true };
  if (/JUEGO/.test(resto)) return { unidad: 'JUEGO', segura: true };
  if (/ROLLO/.test(resto)) return { unidad: 'ROLLO', segura: true };
  if (/UNIDAD|\bUNI\b/.test(resto)) return { unidad: 'UNI', segura: true };
  return null;
};

// ── Fechas ───────────────────────────────────────────────────────────────────
const MESES = {
  ene: 1, enero: 1, feb: 2, febrero: 2, mar: 3, marzo: 3, abr: 4, abril: 4,
  may: 5, mayo: 5, jun: 6, junio: 6, jul: 7, julio: 7, ago: 8, agosto: 8,
  sep: 9, sept: 9, set: 9, septiembre: 9, setiembre: 9, oct: 10, octubre: 10,
  nov: 11, noviembre: 11, dic: 12, diciembre: 12,
};

const iso = (anio, mes, dia = 1) => {
  if (!(mes >= 1 && mes <= 12) || !(dia >= 1 && dia <= 31)) return null;
  const a = anio < 100 ? 2000 + anio : anio;
  if (a < 2000 || a > 2100) return null;
  return `${a}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
};

/**
 * "Julio 2026" / "1-ago-26" / "may-26" / "24/08/2026" / "2026-08-01" -> "YYYY-MM-DD".
 * Si no se reconoce, null (nunca un texto que la base no pueda convertir).
 */
export const normalizarFecha = (texto) => {
  if (texto == null) return null;
  const t = sinAcentos(texto).toLowerCase().trim();
  let m;
  if ((m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return iso(+m[1], +m[2], +m[3]);
  if ((m = t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})$/))) return iso(+m[3], +m[2], +m[1]);
  if ((m = t.match(/^(\d{1,2})[\s-]+([a-z]+)\.?[\s-]+(\d{2,4})$/)) && MESES[m[2]]) return iso(+m[3], MESES[m[2]], +m[1]);
  if ((m = t.match(/^([a-z]+)\.?[\s-]+(?:de\s+)?(\d{2,4})$/)) && MESES[m[1]]) return iso(+m[2], MESES[m[1]]);
  return null;
};

/** Busca una fecha dentro de un texto más largo ("... may-26", "Julio 2026"). */
export const buscarFecha = (texto) => {
  const t = sinAcentos(texto).toLowerCase();
  const patrones = [
    /\b\d{1,2}-[a-z]{3,10}-\d{2,4}\b/,
    /\b[a-z]{3,10}\.?[\s-]+(?:de\s+)?\d{4}\b/,
    /\b[a-z]{3}-\d{2}\b/,
  ];
  for (const re of patrones) {
    const m = t.match(re);
    if (m) {
      const f = normalizarFecha(m[0]);
      if (f) return f;
    }
  }
  return null;
};

export const normalizarEntero = (valor) => {
  const m = String(valor ?? '').match(/\d+/);
  return m ? m[0] : null;
};

/** "TORNILLERIA Y BULONERIA" -> "Tornilleria y buloneria" (las categorías se comparan sin mayúsculas). */
export const formatoCategoria = (texto) => {
  const t = limpiar(texto);
  if (!t) return null;
  const minus = t.toLowerCase();
  return minus.charAt(0).toUpperCase() + minus.slice(1);
};

/**
 * Última defensa antes de mandar a staging: fechas, páginas y unidades en un
 * formato que la base siempre acepta.
 */
export const sanearFila = (fila) => {
  const f = { ...filaVacia(), ...fila };
  for (const c of COLUMNAS_STAGING) {
    if (f[c] != null) f[c] = limpiar(f[c]);
  }
  if (f.sku) f.sku = f.sku.replace(/^\*+\s*/, '');
  f.precio = normalizarNumero(f.precio);
  // Texto en la columna de precio ("Lista N1A", "Consultar"): sin precio.
  if (f.precio && !/^\d[\d.,]*$/.test(f.precio)) f.precio = null;
  f.empaque = normalizarNumero(f.empaque);
  f.fecha_lista = f.fecha_lista ? normalizarFecha(f.fecha_lista) : null;
  f.pagina_origen = normalizarEntero(f.pagina_origen);
  if (f.unidad) {
    const u = normalizarUnidad(f.unidad);
    if (u) {
      f.unidad = u;
    } else {
      f.unidad = 'UNI';
      f.unidad_inferida = 'si';
    }
  }
  if (f.unidad_inferida && f.unidad_inferida !== 'si') f.unidad_inferida = null;
  return f;
};
