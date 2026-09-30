import supabase from '@/lib/supabaseClient';

/**
 * Capa de acceso al catálogo. Todo pasa por RPCs de PostgreSQL: el navegador
 * nunca trae los ~2.800 productos ni filtra en memoria.
 */

export const ORDENES = [
  { value: 'relevancia', label: 'Más relevantes' },
  { value: 'precio_asc', label: 'Precio: menor a mayor' },
  { value: 'precio_desc', label: 'Precio: mayor a menor' },
  { value: 'nombre_asc', label: 'Nombre: A → Z' },
  { value: 'nombre_desc', label: 'Nombre: Z → A' },
  { value: 'sku', label: 'Código (SKU)' },
  { value: 'recientes', label: 'Más recientes' },
];

export const POR_PAGINA = 24;

const limpiar = (valor) => (valor === 'all' || valor === '' || valor === undefined ? null : valor);

export const buscarProductos = async (filtros = {}) => {
  const { data, error } = await supabase.rpc('rpc_buscar_productos', {
    p_busqueda: limpiar(filtros.busqueda),
    p_categoria_id: limpiar(filtros.categoriaId),
    p_subcategoria: limpiar(filtros.subcategoria),
    p_unidad: limpiar(filtros.unidad),
    p_terminacion: limpiar(filtros.terminacion),
    p_precio_min: filtros.precioMin ?? null,
    p_precio_max: filtros.precioMax ?? null,
    // El catálogo público nunca muestra productos sin precio. El panel de admin
    // (incluirInactivos) sí los ve, para poder completarlos.
    p_solo_con_precio: filtros.incluirInactivos ? !!filtros.soloConPrecio : true,
    // El catálogo no maneja inventario: este filtro de la RPC queda siempre apagado.
    p_solo_con_stock: false,
    p_incluir_inactivos: !!filtros.incluirInactivos,
    p_orden: filtros.orden || 'relevancia',
    p_pagina: filtros.pagina || 1,
    p_por_pagina: filtros.porPagina || POR_PAGINA,
  });

  if (error) throw error;
  return data || { items: [], total: 0, pagina: 1, paginas: 1 };
};

export const traerFacetas = async () => {
  const { data, error } = await supabase.rpc('rpc_facetas_catalogo');
  if (error) throw error;
  return data || { categorias: [], subcategorias: [], terminaciones: [], unidades: [] };
};

export const traerProductoPorSku = async (sku) => {
  const { data, error } = await supabase
    .from('productos')
    .select('*, categorias(id, nombre)')
    .eq('sku', sku)
    .maybeSingle();
  if (error) throw error;
  return data;
};

export const traerRelacionados = async (producto, limite = 4) => {
  if (!producto?.categoria_id) return [];
  const { data, error } = await supabase
    .from('productos')
    .select('id, sku, nombre, precio, unidad_venta, imagen, terminacion, medida')
    .eq('categoria_id', producto.categoria_id)
    .eq('activo', true)
    .not('precio', 'is', null)
    .neq('id', producto.id)
    .limit(limite);
  if (error) return [];
  return data || [];
};
