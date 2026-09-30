import { useCallback, useEffect, useRef, useState } from 'react';
import { buscarProductos, traerFacetas, POR_PAGINA } from '@/lib/services/catalogo';

/**
 * Búsqueda del catálogo con debounce y cancelación de respuestas viejas.
 *
 * El "requestId" evita una condición de carrera clásica: si escribís rápido,
 * la respuesta de una búsqueda anterior puede llegar después de la última y
 * pisar los resultados. Sólo se acepta la respuesta de la petición más reciente.
 */
export const useProductos = (filtros, { debounce = 350 } = {}) => {
  const [productos, setProductos] = useState([]);
  const [total, setTotal] = useState(0);
  const [paginas, setPaginas] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const peticion = useRef(0);
  const clave = JSON.stringify(filtros);

  const cargar = useCallback(async () => {
    const id = ++peticion.current;
    setLoading(true);
    setError('');
    try {
      const data = await buscarProductos(filtros);
      if (id !== peticion.current) return; // llegó tarde: se descarta
      setProductos(data.items || []);
      setTotal(data.total || 0);
      setPaginas(data.paginas || 1);
    } catch (err) {
      if (id !== peticion.current) return;
      setError(err.message || 'No se pudo cargar el catálogo');
      setProductos([]);
      setTotal(0);
    } finally {
      if (id === peticion.current) setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave]);

  useEffect(() => {
    const t = setTimeout(cargar, filtros.busqueda ? debounce : 0);
    return () => clearTimeout(t);
  }, [cargar, debounce, filtros.busqueda]);

  return { productos, total, paginas, loading, error, recargar: cargar, porPagina: POR_PAGINA };
};

export const useFacetas = () => {
  const [facetas, setFacetas] = useState({
    categorias: [], subcategorias: [], terminaciones: [], unidades: [], precio_max: 0,
  });

  useEffect(() => {
    let activo = true;
    traerFacetas()
      .then((data) => activo && setFacetas(data))
      .catch(() => {});
    return () => {
      activo = false;
    };
  }, []);

  return facetas;
};
