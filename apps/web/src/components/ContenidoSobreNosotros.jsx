import React from 'react';
import { motion } from 'framer-motion';
import Reveal, { StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import { CheckCircle2, ShieldCheck, TrendingUp } from 'lucide-react';

/**
 * Contenido de "Sobre nosotros".
 *
 * Es el MISMO contenido en los dos lugares donde aparece:
 *   · la página /sobre-nosotros (AboutPage.jsx)
 *   · la sección del Inicio (SeccionSobreNosotros.jsx)
 * Si cambiás un texto acá, se actualiza en los dos.
 *
 * enInicio: en el Inicio el título va como h2 (la página ya tiene su propio
 * título principal) y las animaciones arrancan al llegar con el scroll.
 */

// Texto de "La Empresa": cada elemento es un párrafo.
const PARRAFOS_EMPRESA = [
  'Comenzamos a crecer lentamente, hasta convertirnos hoy en una empresa con una identidad propia, sin renunciar a los valores éticos que nos propusimos respetar desde el inicio.',
  'Hoy seguimos trabajando junto a nuestros clientes, tratando de brindarles lo mejor de nosotros, dentro de un marco de respeto y sinceridad en nuestra relación comercial.',
  'Contamos con una gran cantidad de colaboradores y asesores que saben de nuestro pensar y encaran sus responsabilidades sin apartarse de estas premisas, trabajando en forma mancomunada para satisfacer las necesidades del cliente.',
  'Nos constituimos en una distribuidora lider de innumerables artículos en los que Ud. puede confiar y ofrecer a sus clientes, con suficiente stock para respaldarlo en sus operaciones.',
  'Somos distribuidores exclusivos de marcas que poco a poco se van afianzando en el mercado y que sirven al ferretero, la carpinteria y las industrias del aluminio y herreria como instrumento para hacer frente a la irracional instalación de megacentros de compras para la construcción.',
  'Espero que sigamos juntos en este camino, pudiendo sortear los escollos que se nos iran presentando',
];

const ContenidoSobreNosotros = ({ enInicio = false }) => {
  const Titulo = enInicio ? motion.h2 : motion.h1;
  // En la página se anima al cargar; en el Inicio, al aparecer con el scroll.
  const animar = enInicio
    ? { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 } }
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };

  return (
    <>
      {/* La Empresa */}
      <section className="relative bg-muted py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute -top-20 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-blob" />
          <div className="absolute -bottom-20 right-1/4 w-72 h-72 bg-secondary/30 rounded-full blur-3xl animate-blob" style={{ animationDelay: '3s' }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Titulo
            {...animar}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-8"
            style={{ letterSpacing: '-0.02em' }}
          >
            La <span className="text-gradient">Empresa</span>
          </Titulo>
          <motion.div
            {...animar}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="max-w-3xl mx-auto space-y-4 text-lg text-muted-foreground leading-relaxed"
          >
            {PARRAFOS_EMPRESA.map((parrafo, i) => (
              <p key={i}>{parrafo}</p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Historia y compromiso */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Fila 1 */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <Reveal direction="left" className="order-2 md:order-1">
              <h2 className="text-3xl font-semibold text-foreground mb-6 leading-snug">
                Nuestra historia y trayectoria
              </h2>
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                Fundada hace más de 30 años, BAUEN nació de la necesidad de establecer una cadena de suministro transparente y eficiente. Comenzamos como un pequeño negocio familiar y, gracias a nuestro compromiso con la calidad y la satisfacción del cliente, hemos crecido hasta convertirnos en un referente en el sector de importaciones y distribución.
              </p>
              <StaggerGroup className="space-y-4" stagger={0.1}>
                {['Más de 30 años en el mercado'].map((item, i) => (
                  <StaggerItem key={i} direction="left">
                    <div className="flex items-center text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </Reveal>
            <Reveal direction="right" className="order-1 md:order-2">
              <motion.img
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                src="/img/fachada.jpg"
                alt="Frente del edificio de BAUEN en Paraná"
                loading="lazy"
                className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
              />
            </Reveal>
          </div>

          {/* Fila 2 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <motion.img
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                src="/img/deposito-pasillo-1.jpg"
                alt="Centro de distribución de BAUEN"
                loading="lazy"
                className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
              />
            </Reveal>
            <Reveal direction="right">
              <h2 className="text-3xl font-semibold text-foreground mb-6 leading-snug">
                Compromiso con la excelencia
              </h2>
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                Productos de excelente calidad en nuestro catálogo oficial.
              </p>
              <StaggerGroup className="space-y-6 mt-8" stagger={0.15}>
                <StaggerItem direction="right">
                  <div className="flex gap-4 group">
                    <motion.div whileHover={{ rotate: 10, scale: 1.1 }} transition={{ type: 'spring', stiffness: 300 }}>
                      <ShieldCheck className="w-8 h-8 text-primary flex-shrink-0" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-medium text-foreground">Calidad garantizada</h3>
                      <p className="text-sm text-muted-foreground mt-1">Todos nuestros productos son de alta calidad y están sometidos a estrictos controles de calidad.</p>
                    </div>
                  </div>
                </StaggerItem>
                <StaggerItem direction="right">
                  <div className="flex gap-4 group">
                    <motion.div whileHover={{ rotate: 10, scale: 1.1 }} transition={{ type: 'spring', stiffness: 300 }}>
                      <TrendingUp className="w-8 h-8 text-primary flex-shrink-0" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-medium text-foreground">Excelencia en servicio</h3>
                      <p className="text-sm text-muted-foreground mt-1">Nos comprometemos a ofrecer un servicio excepcional en cada interacción con nuestros clientes.</p>
                    </div>
                  </div>
                </StaggerItem>
              </StaggerGroup>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContenidoSobreNosotros;
