/**
 * Formato de precios y unidades del catálogo BAUEN.
 *
 * Reglas del negocio, tomadas del PDF:
 *   · Los precios están SIN IVA y así se muestran.
 *   · La unidad de venta importa: un tornillo cotiza por MIL, no por unidad.
 *     Si esto no queda claro en pantalla, el cliente entiende mal el precio.
 *   · Un producto sin precio NO vale cero: se muestra "Consultar precio".
 */

export const UNIDADES = {
  MIL: { corto: 'MIL', etiqueta: 'el millar', porUnidad: 'por MIL unidades', pide: 'millares' },
  UNI: { corto: 'UNI', etiqueta: 'la unidad', porUnidad: 'por unidad', pide: 'unidades' },
  KG: { corto: 'KG', etiqueta: 'el kilo', porUnidad: 'por kilogramo', pide: 'kilos' },
  MTS: { corto: 'MTS', etiqueta: 'el metro', porUnidad: 'por metro', pide: 'metros' },
  CAJA: { corto: 'CAJA', etiqueta: 'la caja', porUnidad: 'por caja', pide: 'cajas' },
  BOLSA: { corto: 'BOLSA', etiqueta: 'la bolsa', porUnidad: 'por bolsa', pide: 'bolsas' },
  GRUESA: { corto: 'GRUESA', etiqueta: 'la gruesa (144 u.)', porUnidad: 'por gruesa (144 unidades)', pide: 'gruesas' },
  PAR: { corto: 'PAR', etiqueta: 'el par', porUnidad: 'por par', pide: 'pares' },
  CIENTO: { corto: 'x100', etiqueta: 'el ciento (100 u.)', porUnidad: 'por 100 unidades', pide: 'cientos' },
  JUEGO: { corto: 'JGO', etiqueta: 'el juego', porUnidad: 'por juego', pide: 'juegos' },
  ROLLO: { corto: 'ROLLO', etiqueta: 'el rollo', porUnidad: 'por rollo', pide: 'rollos' },
};

export const unidadInfo = (unidad) => UNIDADES[unidad] || UNIDADES.UNI;

const formateador = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatearPrecio = (precio) => {
  if (precio === null || precio === undefined || precio === '') return null;
  const numero = Number(precio);
  if (Number.isNaN(numero)) return null;
  return formateador.format(numero);
};

/** Precio listo para mostrar, con el texto de reemplazo cuando no hay precio. */
export const precioMostrable = (producto) => {
  const valor = formatearPrecio(producto?.precio);
  return valor ?? 'Consultar precio';
};

export const tienePrecio = (producto) =>
  producto?.precio !== null && producto?.precio !== undefined && Number(producto.precio) > 0;

/** "$ 11.129,93 por MIL unidades" */
export const precioConUnidad = (producto) => {
  if (!tienePrecio(producto)) return 'Consultar precio';
  return `${formatearPrecio(producto.precio)} ${unidadInfo(producto.unidad_venta).porUnidad}`;
};

export const formatearNumero = (n) =>
  new Intl.NumberFormat('es-AR').format(Number(n || 0));

export const formatearFecha = (fecha) => {
  if (!fecha) return '';
  return new Date(fecha).toLocaleDateString('es-AR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  });
};

export const ESTADOS_PEDIDO = {
  pendiente: { label: 'Pendiente', variant: 'secondary', color: 'text-amber-600' },
  confirmado: { label: 'Confirmada', variant: 'default', color: 'text-blue-600' },
  preparado: { label: 'Preparada', variant: 'default', color: 'text-indigo-600' },
  en_reparto: { label: 'En reparto', variant: 'default', color: 'text-cyan-600' },
  entregado: { label: 'Entregada', variant: 'outline', color: 'text-emerald-600' },
  cancelado: { label: 'Cancelada', variant: 'destructive', color: 'text-destructive' },
  rechazado: { label: 'Rechazada', variant: 'destructive', color: 'text-destructive' },
};

export const estadoPedido = (estado) =>
  ESTADOS_PEDIDO[estado] || { label: estado, variant: 'outline', color: '' };
