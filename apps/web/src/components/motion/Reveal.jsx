import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reveal
 * Envuelve cualquier contenido y lo anima suavemente cuando entra en pantalla.
 * Uso: <Reveal delay={0.1} direction="up"><Card ... /></Reveal>
 */
const directionOffset = {
  up: { y: 32, x: 0 },
  down: { y: -32, x: 0 },
  left: { y: 0, x: 32 },
  right: { y: 0, x: -32 },
  none: { y: 0, x: 0 },
};

const Reveal = ({
  children,
  delay = 0,
  duration = 0.6,
  direction = 'up',
  className = '',
  once = true,
  amount = 0.2,
  as: Wrapper = motion.div,
}) => {
  const offset = directionOffset[direction] || directionOffset.up;

  return (
    <Wrapper
      className={className}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Wrapper>
  );
};

/**
 * StaggerGroup
 * Anima a los hijos directos en cascada. Los hijos deben ser <StaggerItem>.
 */
export const StaggerGroup = ({ children, className = '', stagger = 0.12, once = true, amount = 0.2 }) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="show"
    viewport={{ once, amount }}
    variants={{
      hidden: {},
      show: { transition: { staggerChildren: stagger } },
    }}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className = '', direction = 'up' }) => {
  const offset = directionOffset[direction] || directionOffset.up;
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, x: offset.x, y: offset.y },
        show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
