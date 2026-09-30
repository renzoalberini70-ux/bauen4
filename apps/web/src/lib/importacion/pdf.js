import {
  filaVacia, limpiar, sinAcentos, esNumero, normalizarUnidad, unidadDeLeyenda,
  buscarFecha, formatoCategoria,
} from '@/lib/importacion/normalizar';

/**
 * Lectura de listas de precios en PDF (exportadas desde Excel).
 *
 * El PDF del proveedor no es una tabla única: son varias listas pegadas, con
 * columnas distintas en cada sección. Por eso no se asume ninguna posición
 * fija. Página por página:
 *
 *   1. Se agrupan los textos en renglones según su altura en la hoja.
 *   2. Cada renglón con "Código" y "Descripción" es un ENCABEZADO: define dónde
 *      está cada columna (por su posición horizontal) hasta el próximo encabezado.
 *   3. Cada renglón que empieza con un código de 6 dígitos es un PRODUCTO: cada
 *      texto se asigna a la columna del encabezado que tiene más cerca.
 *   4. Los renglones en MAYÚSCULAS sin código son títulos de sección (familia).
 *   5. Las GRILLAS (bulones, tarugos: largo x diámetro) no tienen encabezado de
 *      columnas: ahí cada código tiene su precio justo arriba, y el nombre se
 *      arma con el título de la grilla + la fila y la columna.
 *
 * Lo que no se puede leer con seguridad no se inventa: se informa como
 * "códigos no leídos" o se marca para revisar.
 */

const RE_CODIGO = /^\*?\s*(\d{6})$/;
// Palabras de los encabezados de las grillas, que no forman parte del nombre.
const RE_ROTULO_GRILLA = /^(di[aá]metro|diam\.?|largo|pulg\.?|mm\.?|medida|tipo)$/i;
const TOL_RENGLON = 2.5;

const ETIQUETAS = [
  [/^c[oó]d(igo)?\.?$/i, 'sku'],
  [/^descripci[oó]n$/i, 'nombre'],
  [/^(term\.?|termi\.?|terminaci[oó]n)$/i, 'terminacion'],
  [/^medidas?$/i, 'medida'],
  [/^(emp\.?|pack|master|uni\.?\s*x\s*paq\.?)$/i, 'empaque'],
  [/^uni\.?$/i, 'unidad'],
  [/^art[ií]culo$/i, 'articulo'],
  [/^(precio|\$\s*uni\.?|\$uni\.?|lista|precio de lista|de lista)$/i, 'precio'],
];

const etiquetaDe = (texto) => {
  const t = texto.trim();
  const hit = ETIQUETAS.find(([re]) => re.test(t));
  return hit ? hit[1] : null;
};

const esPie = (texto) => /precios?\s+sin\s+iva|^p[aá]gina\s*\d+$|^pag\.?\s*\d+$/i.test(texto.trim());

const esTitulo = (texto, minMayus = 0.85) => {
  const t = texto.trim();
  if (t.length < 5 || esPie(t) || /^lista de precios/i.test(t) || /comercial del plata/i.test(t)) return false;
  if (unidadDeLeyenda(t)) return false;
  const letras = t.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, '');
  if (letras.length < 4) return false;
  const mayus = letras.replace(/[^A-ZÁÉÍÓÚÑ]/g, '').length;
  return mayus / letras.length >= minMayus;
};

const normalizarItems = (items) =>
  items
    .filter((i) => i.str && i.str.trim())
    .flatMap((i) => {
      const x = i.transform[4];
      const y = i.transform[5];
      const w = i.width || 0;
      const s = i.str.replace(/\s+/g, ' ').trim();
      const item = (texto, x0, ancho) => ({ s: texto, x: x0, y, w: ancho, x2: x0 + ancho, cx: x0 + ancho / 2 });
      // Dos celdas pegadas que el PDF junta en un solo texto: "UNI $ 150.000,00".
      const m = s.match(/^(.*\S)\s+(\$\s*[\d.,]+)$/);
      if (m && w > 0) {
        const anchoLetra = w / s.length;
        const corte = s.length - m[2].length;
        return [item(m[1], x, m[1].length * anchoLetra), item(m[2], x + corte * anchoLetra, m[2].length * anchoLetra)];
      }
      return [item(s, x, w)];
    });

const agruparRenglones = (items) => {
  const orden = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
  const renglones = [];
  for (const it of orden) {
    const r = renglones[renglones.length - 1];
    if (r && Math.abs(r.y - it.y) <= TOL_RENGLON) r.items.push(it);
    else renglones.push({ y: it.y, items: [it] });
  }
  renglones.forEach((r) => r.items.sort((a, b) => a.x - b.x));
  return renglones;
};

const textoRenglon = (r) => r.items.map((i) => i.s).join(' ');

/**
 * Leyendas de precio de un renglón, cada una con su posición. Una página puede
 * tener dos tablas lado a lado con leyendas distintas ("POR KILO" | "POR MIL").
 * También reconoce la leyenda partida en celdas: "PRECIO" | "x 1000 uni" | "x 100 uni.".
 */
const leyendasDeRenglon = (r) => {
  const hayPalabraPrecio = r.items.some((i) => /^precios?$/i.test(i.s));
  return r.items
    .map((i) => {
      const l = unidadDeLeyenda(i.s)
        || (hayPalabraPrecio && /^(x|por)\s*\S/i.test(i.s) ? unidadDeLeyenda(`PRECIO ${i.s}`) : null);
      return l ? { ...l, x: i.x, x2: i.x2, cx: i.cx, y: r.y } : null;
    })
    .filter(Boolean);
};

/** La leyenda que corresponde a un ítem: la más cercana por encima, en su misma zona horizontal. */
const leyendaPara = (item, leyendas) => {
  const arriba = leyendas.filter((l) => l.y > item.y);
  if (!arriba.length) return null;
  // Dentro del ancho de la leyenda = 0; si no, distancia al borde más cercano.
  const distH = (l) => (item.cx >= l.x && item.cx <= l.x2 ? 0 : Math.min(Math.abs(item.cx - l.x), Math.abs(item.cx - l.x2)));
  return arriba.sort((a, b) => distH(a) - distH(b) || (a.y - item.y) - (b.y - item.y))[0];
};

/** Columnas a partir de un renglón de encabezado (+ el de abajo/arriba para "Precio / de Lista"). */
const leerEncabezado = (renglon, vecinos) => {
  const columnas = [];
  for (const it of [...renglon.items, ...vecinos.flatMap((v) => v.items)]) {
    const clave = etiquetaDe(it.s);
    if (!clave) continue;
    const ya = columnas.find((c) => c.clave === clave);
    if (ya) {
      // "PRECIO de" arriba y "LISTA" abajo: misma columna, se quedan con el centro promedio.
      if (Math.abs(ya.cx - it.cx) < 40) ya.cx = (ya.cx + it.cx) / 2;
      continue;
    }
    if (renglon.items.includes(it) || clave === 'precio') {
      columnas.push({ clave, x: it.x, x2: it.x2, cx: it.cx, texto: it.s });
    }
  }
  if (!columnas.some((c) => c.clave === 'sku') || !columnas.some((c) => c.clave === 'nombre')) return null;
  return columnas.sort((a, b) => a.cx - b.cx);
};

/** true si la columna de precio se llama "$ UNI" / "$UNI." (precio por unidad). */
const precioPorUnidad = (columnas) =>
  columnas.some((c) => c.clave === 'precio' && /\$\s*uni/i.test(c.texto || ''));

/** Asigna los textos de un renglón de producto a las columnas del encabezado vigente. */
const leerProducto = (renglon, codigoItem, columnas) => {
  const desc = columnas.find((c) => c.clave === 'nombre');
  const otras = columnas.filter((c) => c.clave !== 'nombre' && c.clave !== 'sku');
  const siguiente = otras.filter((c) => c.cx > desc.cx).sort((a, b) => a.cx - b.cx)[0];
  // La descripción está alineada a la izquierda y puede venir partida en varios
  // textos (negritas). Todo lo que termina antes de la columna siguiente es descripción.
  const limiteDesc = siguiente ? siguiente.cx - Math.max(22, (siguiente.x2 - siguiente.x) / 2 + 8) : Infinity;

  const valores = {};
  const agregar = (clave, texto) => {
    valores[clave] = valores[clave] ? `${valores[clave]} ${texto}` : texto;
  };

  // El primer texto a la derecha del código SIEMPRE es la descripción, aunque
  // sea tan larga que se meta debajo de la columna siguiente.
  const primeroDesc = renglon.items.find((i) => i !== codigoItem && i.s !== '*' && i.s !== '$' && i.x >= codigoItem.x2 - 1);
  const esPrimeroDesc = primeroDesc && primeroDesc.x < limiteDesc && !esNumero(primeroDesc.s);

  for (const it of renglon.items) {
    if (it === codigoItem || it.s === '*') continue;
    if ((esPrimeroDesc && it === primeroDesc) || (it.x >= codigoItem.x2 - 1 && it.x2 <= limiteDesc + 4)) {
      agregar('nombre', it.s);
      continue;
    }
    if (it.s === '$') continue;
    let mejor = null;
    let dist = Infinity;
    for (const c of otras) {
      const d = Math.abs(c.cx - it.cx);
      if (d < dist) { dist = d; mejor = c; }
    }
    if (mejor && dist <= 55) agregar(mejor.clave, it.s);
  }
  return valores;
};

/**
 * Grillas: cada código tiene el precio en la celda de arriba. Devuelve los
 * productos armados y los ítems de código que se usaron.
 */
const leerGrilla = (renglones, codigosLibres, contexto) => {
  const todos = renglones.flatMap((r) => r.items);
  // En las grillas los precios siempre traen decimales ("1264,93"); así no se
  // confunden con los rótulos numéricos de filas y columnas ("14", "3/4").
  const precios = todos.filter((i) => /^\d{1,3}(\.\d{3})*,\d{2,3}$|^\d+,\d{2,3}$/.test(i.s.replace(/^\$\s*/, '')));
  const usados = new Set();
  const productos = [];

  const buscarPrecio = (cod) => precios
    .filter((p) => !usados.has(p) && Math.abs(p.cx - cod.cx) < 22 && p.y > cod.y && p.y - cod.y < 16)
    .sort((a, b) => (a.y - cod.y) - (b.y - cod.y))[0];

  // Distancia típica precio -> código en esta grilla, para ubicar la fila de
  // los códigos que tienen la casilla de precio vacía.
  const distancias = codigosLibres
    .map((c) => { const p = buscarPrecio(c); return p ? p.y - c.y : null; })
    .filter((d) => d != null)
    .sort((a, b) => a - b);
  const distanciaTipica = distancias.length ? distancias[Math.floor(distancias.length / 2)] : null;

  for (const cod of codigosLibres) {
    const encontrado = buscarPrecio(cod);
    // Sin precio arriba: se toma como producto "sin precio" sólo si la página es
    // realmente una grilla (otros códigos sí tienen su precio encima).
    if (!encontrado && distanciaTipica == null) continue;
    if (encontrado) usados.add(encontrado);
    const candidato = encontrado || { y: cod.y + distanciaTipica, s: null };

    // Rótulo de columna: se sube desde el precio del producto, renglón por
    // renglón, hasta la fila anterior de la misma columna (o el título de la
    // grilla). De cada renglón de encabezado se toma el texto más cercano a esta
    // columna: "GROWER", "CIEGAS" / "Bronce", "en Caja" / "N 06", "TC6 G".
    const tituloObj = (contexto.titulos || []).filter((t) => t.y > cod.y).sort((a, b) => a.y - b.y)[0];
    const limiteSup = Math.min(tituloObj ? tituloObj.y : Infinity, (contexto.cabeceraY ?? Infinity) - 20);
    const tituloGrilla = (tituloObj?.texto || contexto.titulo || '').toLowerCase();
    const izquierdaGrilla = Math.min(...codigosLibres.map((c) => c.x)) - 30;
    // Renglones de arriba, agrupando los que están casi a la misma altura
    // (los subtítulos combinados no quedan perfectamente alineados).
    const renglonesArriba = [];
    for (const r of renglones.filter((x) => x.y > candidato.y + 1 && x.y < limiteSup - 1).sort((a, b) => a.y - b.y)) {
      const ult = renglonesArriba[renglonesArriba.length - 1];
      if (ult && r.y - ult.y < 6) ult.items.push(...r.items);
      else renglonesArriba.push({ y: r.y, items: [...r.items] });
    }
    const partesCol = [];
    for (const r of renglonesArriba) {
      r.items.sort((a, b) => a.x - b.x);
      // "Uni. x Caja": fin de la grilla anterior (grillas apiladas bajo un mismo título).
      // Fila de cantidades "Uni. x Caja  200 200 100": si ya se encontró el rótulo,
      // es el final de la grilla de arriba; si no, está entre el encabezado y los datos.
      const esFilaCantidades = /^uni\.?\s*x/i.test(r.items[0].s) && r.items[0].x < izquierdaGrilla + 30
        && r.items.some((i) => /^\d+$/.test(i.s));
      if (esFilaCantidades) {
        if (partesCol.length) break;
        continue;
      }
      if (r.items.some((i) => precios.includes(i) || RE_CODIGO.test(i.s))) continue; // fila de datos
      if (/^terminaci/i.test(r.items[0].s)) continue;
      const utiles = r.items.filter((i) => i.x > izquierdaGrilla && i.s.length <= 24 && /[A-Za-z0-9]/.test(i.s)
        && !/^uni\.?\s*x/i.test(i.s) && !/unii?dades/i.test(i.s)
        && !unidadDeLeyenda(i.s) && !/^(x|por)\s/i.test(i.s) && !/^precios?$/i.test(i.s)
        && !RE_ROTULO_GRILLA.test(i.s) && !buscarFecha(i.s) && i.s.toLowerCase() !== tituloGrilla);
      // Renglones con pocas celdas son rótulos combinados ("en Caja" | "en Bolsa"): se aceptan más lejos.
      const umbral = utiles.length <= 3 ? 110 : 45;
      let mejor = null;
      for (const i of utiles) {
        const dx = (i.x - 4 <= cod.cx && i.x2 + 4 >= cod.cx) ? 0 : Math.abs(i.cx - cod.cx);
        if (dx <= umbral && (!mejor || dx < mejor.dx)) mejor = { i, dx };
      }
      if (mejor) partesCol.push(mejor.i.s);
      if (partesCol.length >= 3) break;
    }
    const rotuloCol = partesCol.reverse().join(' ');

    // Rótulo de fila: textos a la izquierda de la grilla a la altura del producto.
    const izquierda = Math.min(...codigosLibres.map((c) => c.x)) - 4;
    // La columna "Uni. x Caja" de la izquierda es una cantidad por caja, no una medida.
    const colCantidad = todos.find((i) => /^uni\.?\s*x/i.test(i.s) && i.x2 <= izquierda && i.y > cod.y && i.y < limiteSup);
    const rotuloFila = todos
      .filter((i) => i.x2 <= izquierda && i.y <= candidato.y + 10 && i.y >= cod.y - 10 && !RE_CODIGO.test(i.s) && i.s.length <= 12
        && !RE_ROTULO_GRILLA.test(i.s) && !(colCantidad && /^\d+$/.test(i.s) && Math.abs(i.cx - colCantidad.cx) < 20))
      .sort((a, b) => a.x - b.x)
      .map((i) => i.s)
      .join(' ');

    const titulo = tituloObj?.texto || contexto.titulo;
    let leyenda = leyendaPara(cod, contexto.leyendas || []) || contexto.unidad;
    // "PRECIO POR CAJA o BOLSA": se resuelve con el rótulo de la columna
    // ("en Caja" / "en Bolsa") o con la fila "Uni. x Caja" / "Uni. x Bolsa" de
    // esa misma grilla (la más cercana, arriba o abajo).
    if (leyenda && !leyenda.segura) {
      let u = /bolsa/i.test(rotuloCol) ? 'BOLSA' : /caja/i.test(rotuloCol) ? 'CAJA' : null;
      if (!u) {
        const filaCant = todos
          .filter((i) => /^uni\.?\s*x\s*(caja|bolsa)/i.test(i.s) && i.y < limiteSup && Math.abs(i.y - cod.y) < 45)
          .sort((a, b) => Math.abs(a.y - cod.y) - Math.abs(b.y - cod.y))[0];
        if (filaCant) u = /bolsa/i.test(filaCant.s) ? 'BOLSA' : 'CAJA';
      }
      if (u) leyenda = { unidad: u, segura: true };
    }
    const partes = [titulo, rotuloCol && `${rotuloCol}`, rotuloFila && `x ${rotuloFila}`].filter(Boolean);
    const fila = filaVacia();
    fila.sku = cod.s.match(RE_CODIGO)[1];
    fila.nombre = limpiar(partes.join(' ')) || `Artículo ${fila.sku}`;
    fila.precio = candidato.s;
    fila.unidad = leyenda?.unidad || null;
    fila.subcategoria = titulo || null;
    // Sólo queda para revisar si la página no dice con claridad la unidad
    // ("PRECIO POR 1000 UNIDADES" sí; "PRECIO POR CAJA o BOLSA" no).
    if (!leyenda?.segura) fila.unidad_inferida = 'si';
    fila.columnas_crudas = `grilla: ${[rotuloCol, rotuloFila].filter(Boolean).join(' | ')}`;
    productos.push({ fila, item: cod });
  }
  return productos;
};

/**
 * @param {object} doc  documento de pdf.js (getDocument(...).promise)
 * @param {object} opciones { lista_origen, onProgreso(pagina, total) }
 */
export const extraerDePdf = async (doc, { lista_origen = null, onProgreso } = {}) => {
  const filas = [];
  const noLeidos = []; // { sku, pagina }: códigos con datos que no se pudieron ubicar
  const vacios = [];   // { sku, pagina }: el PDF trae el código solo, sin descripción ni precio
  const paginasSinDatos = [];
  let columnasPrevias = null;
  let categoria = null;
  let fechaPrevia = null;

  for (let n = 1; n <= doc.numPages; n += 1) {
    const pagina = await doc.getPage(n);
    const contenido = await pagina.getTextContent();
    const renglones = agruparRenglones(normalizarItems(contenido.items));
    pagina.cleanup?.();

    // ── Datos de la página: título de la lista y fecha ──
    const idxLista = renglones.findIndex((r) => /lista de precios/i.test(textoRenglon(r)));
    let tituloPagina = null;
    if (idxLista >= 0) {
      const cab = renglones[idxLista];
      const debajo = renglones
        .slice(idxLista + 1, idxLista + 3)
        .filter((r) => cab.y - r.y < 26)
        .flatMap((r) => r.items)
        .filter((i) => !buscarFecha(i.s) && i.s.length > 3 && !/^\d+$/.test(i.s));
      if (debajo.length) tituloPagina = debajo.map((i) => i.s).join(' ');
    }
    if (tituloPagina) tituloPagina = tituloPagina.replace(/comercial del plata\s*(s\.?\s*r\.?\s*l\.?)?/i, '').trim() || null;
    if (tituloPagina) categoria = formatoCategoria(tituloPagina);

    const fechaPagina = renglones.slice(0, 6).map((r) => buscarFecha(textoRenglon(r))).find(Boolean) || fechaPrevia;
    fechaPrevia = fechaPagina;

    let columnas = columnasPrevias;
    let seccion = null;
    let fechaSeccion = null;
    let unidadSeccion = null;
    let titulosSeguidos = [];
    const libres = [];
    const solos = new Set();
    const leyendasPagina = [];
    const titulosPagina = [];
    let leidosEnPagina = 0;

    for (let k = 0; k < renglones.length; k += 1) {
      const r = renglones[k];
      const texto = textoRenglon(r);

      const codigos = r.items.filter((i) => RE_CODIGO.test(i.s));

      if (!codigos.length) {
        const vecinos = [renglones[k - 1], renglones[k + 1]].filter((v) => v && Math.abs(v.y - r.y) < 16);
        const enc = r.items.some((i) => etiquetaDe(i.s) === 'sku') ? leerEncabezado(r, vecinos) : null;
        if (enc) { columnas = enc; titulosSeguidos = []; continue; }

        const enRenglon = leyendasDeRenglon(r);
        if (enRenglon.length) leyendasPagina.push(...enRenglon);
        const leyenda = enRenglon.length === 1 ? enRenglon[0] : unidadDeLeyenda(texto);
        if (leyenda) { unidadSeccion = leyenda; continue; }

        // Títulos de sección: en mayúsculas. Si el renglón es una sola celda
        // larga (banda de título de grilla), se aceptan partes en minúscula:
        // "TARUGO DE NYLON STANDARD en CAJA (Crecchio)".
        const unaCelda = r.items.filter((i) => !buscarFecha(i.s)).length === 1;
        if ((esTitulo(texto) || (unaCelda && texto.length >= 20 && esTitulo(texto, 0.6))) && r.items[0].x < 200) {
          let t = texto.replace(/\s+\b(ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic)-\d{2}\b.*$/i, '').trim();
          fechaSeccion = buscarFecha(texto) || fechaSeccion;
          t = t.replace(/^[A-Z]\d{2,4}-/, '');
          // "FERRETERIA - PRECINTOS DE NYLON": si la primera parte es la categoría, sobra.
          const partes = t.split(/\s+-\s+/);
          if (partes.length > 1 && categoria &&
              sinAcentos(partes[0]).toLowerCase() === sinAcentos(categoria).toLowerCase()) {
            t = partes.slice(1).join(' - ');
          }
          titulosSeguidos.push(t);
          // Título "de grilla": una sola celda larga (no los subtítulos de columnas).
          const celdas = r.items.filter((i) => !buscarFecha(i.s));
          if (celdas.length === 1 && t.length >= 12) titulosPagina.push({ y: r.y, texto: t });
          // Dos títulos seguidos sin productos en el medio y sin título de página:
          // el primero es la categoría (ej. "TORNILLERIA Y BULONERIA" / "TORNILLO DRY ...").
          if (titulosSeguidos.length >= 2 && !tituloPagina) categoria = formatoCategoria(titulosSeguidos[0]);
          seccion = t;
          unidadSeccion = null;
        }
        continue;
      }

      titulosSeguidos = [];
      const primero = r.items.slice(0, 3).find((i) => RE_CODIGO.test(i.s));
      const esRenglonDeTabla = codigos.length === 1 && primero && columnas;

      // Renglón con el código y nada más: puede ser parte de una grilla (el precio
      // está en el renglón de arriba) o una fila vacía de la lista del proveedor.
      // Se decide después de intentar leer la grilla.
      if (esRenglonDeTabla && r.items.filter((i) => i !== primero && i.s !== '*').length === 0) {
        solos.add(primero);
        libres.push(primero);
        continue;
      }

      if (!esRenglonDeTabla) {
        libres.push(...codigos);
        continue;
      }

      const v = leerProducto(r, primero, columnas);
      // Una descripción siempre tiene letras. Si no, es una grilla (código + cantidad).
      if (!v.nombre || !/[A-Za-zÁÉÍÓÚÑáéíóúñ]{2,}/.test(v.nombre)) { libres.push(...codigos); continue; }

      const fila = filaVacia();
      fila.sku = primero.s.match(RE_CODIGO)[1];
      fila.nombre = v.nombre;
      const precio = v.precio ? v.precio.replace(/\$/g, '').trim() : null;
      // Texto en la columna de precio ("-", "Lista N1A", "Consultar"): sin precio.
      fila.precio = precio && /^\d[\d.,]*$/.test(precio) ? precio : null;
      fila.terminacion = v.terminacion || null;
      fila.medida = v.medida || null;
      fila.articulo = v.articulo || null;

      // Unidad y bulto: a veces "Caja" viene en la columna de bulto y "6" en la de unidad.
      let unidad = v.unidad || null;
      let empaque = v.empaque || null;
      if (unidad && esNumero(unidad) && empaque && normalizarUnidad(empaque)) [unidad, empaque] = [empaque, unidad];
      if (empaque && !esNumero(empaque)) {
        if (!unidad && normalizarUnidad(empaque)) unidad = empaque;
        empaque = null;
      }
      if (unidad && normalizarUnidad(unidad)) {
        fila.unidad = unidad;
      } else if (precioPorUnidad(columnas)) {
        // El encabezado de la columna de precio dice "$ UNI": el precio es por unidad.
        // (En esas secciones la columna "UNI." a veces trae una cantidad, no una unidad.)
        fila.unidad = 'UNI';
        if (unidad && esNumero(unidad) && !empaque) empaque = unidad;
      } else if (unidad) {
        fila.unidad_inferida = 'si';
      } else if (unidadSeccion) {
        fila.unidad = unidadSeccion.unidad;
        if (!unidadSeccion.segura) fila.unidad_inferida = 'si';
      } else if (!columnas.some((c) => c.clave === 'unidad')) {
        // Secciones sin columna de unidad (herrajes): el precio es por unidad y "Pack" es el bulto.
        fila.unidad = 'UNI';
      }
      fila.empaque = empaque;

      fila.categoria = categoria;
      fila.subcategoria = seccion;
      fila.lista_origen = lista_origen;
      fila.fecha_lista = fechaSeccion || fechaPagina;
      fila.pagina_origen = String(n);
      filas.push(fila);
      leidosEnPagina += 1;
    }

    // ── Grillas ──
    if (libres.length) {
      const titulo = seccion || tituloPagina;
      const armados = leerGrilla(renglones, libres, {
        titulo, unidad: unidadSeccion, leyendas: leyendasPagina, titulos: titulosPagina,
        cabeceraY: idxLista >= 0 ? renglones[idxLista].y : undefined,
      });
      const usados = new Set(armados.map((a) => a.item));
      for (const { fila } of armados) {
        fila.categoria = categoria;
        fila.subcategoria = fila.subcategoria || titulo;
        fila.lista_origen = lista_origen;
        fila.fecha_lista = fechaSeccion || fechaPagina;
        fila.pagina_origen = String(n);
        filas.push(fila);
        leidosEnPagina += 1;
      }
      libres
        .filter((c) => !usados.has(c))
        .forEach((c) => (solos.has(c) ? vacios : noLeidos).push({ sku: c.s.match(RE_CODIGO)[1], pagina: n }));
    }

    if (!leidosEnPagina) paginasSinDatos.push(n);
    columnasPrevias = columnas;
    onProgreso?.(n, doc.numPages);
  }

  return { filas, noLeidos, vacios, paginasSinDatos };
};
