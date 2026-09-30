import React from 'react';

/**
 * Logo oficial de BAUEN.
 *
 *   variante="marca"     sólo "BAUEN®" (encabezados, barras de navegación)
 *   variante="completo"  con "PRODUCTOS DE IMPORTACIÓN" (pie, login, registro)
 *   tono="claro"         para fondos claros (la B en gris oscuro)
 *   tono="oscuro"        para fondos oscuros (la B en blanco, como el original)
 *
 * Los archivos están en /public: logo-bauen*.png (fondo transparente).
 */
const ARCHIVOS = {
  marca: { claro: '/logo-bauen-marca.png', oscuro: '/logo-bauen-marca-blanco.png' },
  completo: { claro: '/logo-bauen.png', oscuro: '/logo-bauen-blanco.png' },
};

const Logo = ({ variante = 'marca', tono = 'claro', className = 'h-8', ...props }) => (
  <img
    src={ARCHIVOS[variante]?.[tono] || ARCHIVOS.marca.claro}
    alt="BAUEN - Productos de importación"
    className={`w-auto select-none ${className}`}
    draggable={false}
    {...props}
  />
);

export default Logo;
