/**
 * Lectura de Excel (.xlsx) sin librerías pesadas.
 *
 * Un .xlsx es un ZIP con XML adentro. Se lee con jszip (ya probado y liviano)
 * y se extraen sólo los valores de las celdas de cada hoja: no hace falta
 * fórmulas, estilos ni gráficos. jszip se carga recién cuando el admin elige
 * un Excel, así no pesa en el resto del sitio.
 *
 * El formato viejo .xls (Excel 97-2003) es binario y no se soporta: se pide
 * guardarlo como .xlsx o CSV.
 */

const ENTIDADES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

const decodificarXml = (t) =>
  t.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, e) => {
    if (e[0] === '#') {
      const cod = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return String.fromCodePoint(cod);
    }
    return ENTIDADES[e.toLowerCase()];
  });

/** Texto de un nodo <si> o <is>: concatena todos los <t>, incluidos los de texto enriquecido. */
const textoDeNodo = (xml) => {
  let salida = '';
  const re = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g;
  let m;
  while ((m = re.exec(xml))) salida += m[1];
  return decodificarXml(salida);
};

const columnaAIndice = (ref) => {
  const letras = ref.replace(/\d+/g, '');
  let n = 0;
  for (const ch of letras) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
};

const leerHoja = (xml, compartidos) => {
  const filas = [];
  // <row .../> (fila vacía) o <row ...>...</row>
  const reFila = /<row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g;
  let mf;
  let ultima = 0;
  while ((mf = reFila.exec(xml))) {
    const r = (mf[1].match(/\sr="(\d+)"/) || [])[1];
    const numero = r ? parseInt(r, 10) : ultima + 1;
    ultima = numero;
    const celdas = [];
    const reCelda = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
    let mc;
    let col = 0;
    while ((mc = reCelda.exec(mf[2] || ''))) {
      const attrs = mc[1];
      const cuerpo = mc[2] || '';
      const ref = (attrs.match(/\sr="([A-Z]+)\d+"/) || [])[1];
      if (ref) col = columnaAIndice(ref);
      const tipo = (attrs.match(/\st="([^"]+)"/) || [])[1];
      const v = (cuerpo.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
      let valor = null;
      if (tipo === 's') valor = v != null ? compartidos[parseInt(v, 10)] ?? null : null;
      else if (tipo === 'inlineStr') valor = textoDeNodo(cuerpo);
      else if (tipo === 'str' || tipo === 'e') valor = v != null ? decodificarXml(v) : null;
      else if (tipo === 'b') valor = v === '1' ? 'VERDADERO' : 'FALSO';
      else if (v != null) {
        const n = Number(v);
        valor = Number.isFinite(n) ? n : decodificarXml(v);
      }
      celdas[col] = valor;
      col += 1;
    }
    filas[numero - 1] = Array.from(celdas, (c) => (c === undefined ? null : c));
  }
  return Array.from(filas, (f) => f || []);
};

/**
 * @param {ArrayBuffer} buffer
 * @param {typeof import('jszip')} JSZip  inyectado para poder cargarlo bajo demanda
 * @returns {Promise<{ nombre: string, filas: any[][] }[]>}
 */
export const leerXlsx = async (buffer, JSZip) => {
  let zip;
  try {
    zip = await JSZip.loadAsync(buffer);
  } catch {
    throw new Error('El archivo no es un Excel .xlsx válido. Si es un .xls viejo, abrilo en Excel y guardalo como .xlsx o CSV.');
  }

  const leer = async (ruta) => {
    const f = zip.file(ruta);
    return f ? f.async('string') : null;
  };

  const workbook = await leer('xl/workbook.xml');
  if (!workbook) throw new Error('El archivo no parece un Excel (.xlsx).');

  const compartidosXml = (await leer('xl/sharedStrings.xml')) || '';
  const compartidos = [];
  const reSi = /<si\b[^>]*>([\s\S]*?)<\/si>/g;
  let ms;
  while ((ms = reSi.exec(compartidosXml))) compartidos.push(textoDeNodo(ms[1]));

  const relsXml = (await leer('xl/_rels/workbook.xml.rels')) || '';
  const rels = {};
  const reRel = /<Relationship\b([^>]*)\/?>/g;
  let mr;
  while ((mr = reRel.exec(relsXml))) {
    const id = (mr[1].match(/\sId="([^"]+)"/) || [])[1];
    const target = (mr[1].match(/\sTarget="([^"]+)"/) || [])[1];
    if (id && target) rels[id] = target.replace(/^\/?xl\//, '').replace(/^\//, '');
  }

  const hojas = [];
  const reHoja = /<sheet\b([^>]*)\/?>/g;
  let mh;
  while ((mh = reHoja.exec(workbook))) {
    const nombre = decodificarXml((mh[1].match(/\sname="([^"]*)"/) || [])[1] || `Hoja ${hojas.length + 1}`);
    const rid = (mh[1].match(/\sr:id="([^"]+)"/) || [])[1];
    const destino = rels[rid] || `worksheets/sheet${hojas.length + 1}.xml`;
    const xml = await leer(`xl/${destino}`);
    if (xml) hojas.push({ nombre, filas: leerHoja(xml, compartidos) });
  }

  if (!hojas.length) throw new Error('El Excel no tiene hojas con datos.');
  return hojas;
};
