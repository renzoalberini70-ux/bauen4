import { useEffect, useState } from 'react';

/**
 * Respeta prefers-reduced-motion. Si el sistema pide menos movimiento, las
 * animaciones de la app se reducen a un fade mínimo.
 */
export const useReducedMotion = () => {
  const [reducido, setReducido] = useState(
    () => typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const alCambiar = (e) => setReducido(e.matches);
    mq.addEventListener('change', alCambiar);
    return () => mq.removeEventListener('change', alCambiar);
  }, []);

  return reducido;
};

/** Variantes de stagger listas para listas de cards. */
export const variantesGrilla = (reducido) => ({
  hidden: {},
  show: { transition: { staggerChildren: reducido ? 0 : 0.04 } },
});

export const variantesItem = (reducido) => ({
  hidden: { opacity: 0, y: reducido ? 0 : 16 },
  show: { opacity: 1, y: 0, transition: { duration: reducido ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] } },
});
