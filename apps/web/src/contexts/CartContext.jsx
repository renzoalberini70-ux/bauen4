import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { tienePrecio, unidadInfo } from '@/lib/formato';

/**
 * Carrito global.
 *
 * Antes vivía dentro de ClienteDashboardPage, así que al navegar a cualquier
 * otra página el estado se perdía y el ícono del carrito no podía existir en el
 * Header. Ahora es un contexto: se arma desde el catálogo público y se conserva
 * en toda la app.
 *
 * Sólo se guardan id, cantidad y unos pocos campos para poder dibujar la lista.
 * Los precios reales los vuelve a leer PostgreSQL al enviar la solicitud, así
 * que manipular el localStorage no sirve de nada.
 */

const CartContext = createContext(null);
const STORAGE_KEY = 'bauen_cart';

const leer = () => {
  try {
    const crudo = localStorage.getItem(STORAGE_KEY);
    const items = crudo ? JSON.parse(crudo) : [];
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(leer);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* sin storage disponible: el carrito vive sólo en memoria */
    }
  }, [items]);

  const agregar = (producto, cantidad = 1) => {
    if (!tienePrecio(producto)) {
      toast.info('Este producto no tiene precio de lista. Consultanos por él.');
      return;
    }

    setItems((prev) => {
      const existente = prev.find((i) => i.id === producto.id);
      if (existente) {
        return prev.map((i) =>
          i.id === producto.id ? { ...i, cantidad: i.cantidad + cantidad } : i
        );
      }
      return [
        ...prev,
        {
          id: producto.id,
          sku: producto.sku,
          nombre: producto.nombre,
          precio: producto.precio,
          unidad_venta: producto.unidad_venta,
          medida: producto.medida,
          terminacion: producto.terminacion,
          cantidad,
        },
      ];
    });

    const u = unidadInfo(producto.unidad_venta);
    toast.success(`Agregado: ${cantidad} ${u.pide} de ${producto.nombre}`);
  };

  const actualizarCantidad = (id, cantidad) => {
    if (cantidad <= 0) {
      quitar(id);
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, cantidad } : i)));
  };

  const quitar = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const vaciar = () => setItems([]);

  const total = useMemo(
    () => items.reduce((suma, i) => suma + Number(i.precio || 0) * i.cantidad, 0),
    [items]
  );

  const cantidadTotal = useMemo(
    () => items.reduce((suma, i) => suma + i.cantidad, 0),
    [items]
  );

  const value = { items, agregar, actualizarCantidad, quitar, vaciar, total, cantidadTotal };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
