import React from 'react';
import ContenidoSobreNosotros from '@/components/ContenidoSobreNosotros.jsx';

/**
 * Sección "Sobre nosotros" del Inicio.
 *
 * Muestra exactamente el mismo contenido que la página /sobre-nosotros:
 * los dos usan components/ContenidoSobreNosotros.jsx. Para cambiar textos o
 * fotos, editá ese archivo.
 */
const SeccionSobreNosotros = () => (
  <div id="sobre-nosotros">
    <ContenidoSobreNosotros enInicio />
  </div>
);

export default SeccionSobreNosotros;
