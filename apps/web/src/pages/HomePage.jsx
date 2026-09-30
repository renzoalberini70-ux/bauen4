import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Reveal, { StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import AnimatedCounter from '@/components/motion/AnimatedCounter';
import SeccionSobreNosotros from '@/components/SeccionSobreNosotros.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Globe, Package, Shield, ArrowRight, LayoutDashboard } from 'lucide-react';

// Fotos reales del depósito de BAUEN (public/img).
const FOTOS_DEPOSITO = [
  '/img/deposito-pasillo-1.jpg',
  '/img/deposito-pasillo-2.jpg',
  '/img/deposito-pasillo-3.jpg',
];

// Mismo mapeo rol → panel que usa Header.jsx. Se repite acá (no se importa de
// Header) porque Header no lo expone como utilidad; son 4 líneas, no una
// segunda lógica de autenticación: la fuente de verdad sigue siendo
// exclusivamente `useAuth()` / AuthContext.

const rutaDelPanel = (rol) => {
  switch (rol) {
    case 'admin': return '/admin/dashboard';
    case 'empleado': return '/empleado/dashboard';
    case 'cliente': return '/cliente/dashboard';
    // rol todavía no cargado (ventana breve justo después del login): se
    // queda en Home en vez de mandar a /login a alguien que SÍ tiene sesión.
    default: return '/';
  }
};

const HomePage = () => {
  const { isAuthenticated, currentUser } = useAuth();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const features = [
    {
      icon: Globe,
      title: 'Importación directa desde China',
      description: 'Acceso a productos de calidad con precios competitivos directamente desde fabricantes chinos.',
    },
    {
      icon: Package,
      title: 'Distribución confiable',
      description: 'Logística eficiente y entregas puntuales para que tu negocio nunca se detenga.',
    },
    {
      icon: Shield,
      title: 'Catálogo amplio',
      description: 'Miles de productos en diversas categorías para satisfacer todas tus necesidades comerciales.',
    },
  ];

  const stats = [
    { value: 30, suffix: '+', label: 'Años en el mercado' },
    { value: 3000, suffix: '+', label: 'Productos catalogados' },
  ];

  return (
    <>
      <Helmet>
        <title>BAUEN - Importación y distribución de productos desde China</title>
        <meta name="description" content="Importación y distribución de productos de calidad desde China. Soluciones confiables para tu negocio." />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Header />

        <main className="flex-1">
          {/* HERO */}
          <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Blobs animados de fondo */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply blur-3xl animate-blob" />
              <div className="absolute top-1/3 -right-24 w-96 h-96 bg-secondary/30 rounded-full mix-blend-multiply blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
              <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
            </div>

            <motion.div className="absolute inset-0 z-0" style={{ y: heroImageY }}>
              <img
                src="/img/fachada.jpg"
                alt="Depósito de BAUEN con racks de productos importados"
                className="w-full h-full object-cover scale-110"
              />
               <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/25"></div>
            </motion.div>

            <motion.div
              className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
              style={{ y: heroTextY, opacity: heroOpacity }}
            >
              <div className="max-w-3xl">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="text-5xl md:text-6xl lg:text-7xl font-bold text-white drop-shadow-lg mb-6 leading-tight"
                  style={{ letterSpacing: '-0.02em' }}
                >
        Importación <span className="text-[#FFC80B]">profesional</span> desde China
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="text-xl md:text-2xl text-white/90 drop-shadow mb-8 leading-relaxed max-w-2xl"
                >
                  Conectamos tu negocio con productos de calidad. Distribución confiable, precios competitivos, servicio excepcional.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Button asChild size="lg" className="text-lg w-full sm:w-auto shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300">
                      {/* El catálogo es público: va siempre acá, sin importar
                          si hay sesión o no. Antes apuntaba a /cliente/dashboard
                          (una ruta protegida), así que a un visitante sin
                          sesión lo mandaba directo a /login en vez de dejarlo
                          ver productos. */}
                      <Link to="/catalogo">
                        Ver catálogo
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    {/* Este botón antes decía "Iniciar sesión" siempre, sin
                        mirar el estado real de auth: quedaba huérfano del
                        AuthContext desde el template original. Ahora usa la
                        misma fuente de verdad que el Header. */}
                    <Button asChild size="lg" variant="outline" className="text-lg w-full sm:w-auto transition-all duration-300">
                      {isAuthenticated ? (
                        <Link to={rutaDelPanel(currentUser?.rol)}>
                          <LayoutDashboard className="w-5 h-5 mr-2" />
                          Ir a mi panel
                        </Link>
                      ) : (
                        <Link to="/login">Iniciar sesión</Link>
                      )}
                    </Button>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            {/* Indicador de scroll */}
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center text-muted-foreground"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="text-xs uppercase tracking-widest mb-2">Descubrí más</span>
              <div className="w-5 h-9 rounded-full border-2 border-current flex items-start justify-center p-1">
                <motion.div
                  className="w-1 h-1.5 rounded-full bg-current"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            </motion.div>
          </section>

          {/* STATS */}
          <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <StaggerGroup className="grid grid-cols-2 gap-8 text-center max-w-md mx-auto" stagger={0.1}>
                {stats.map((stat, i) => (
                  <StaggerItem key={i}>
                    <div className="text-4xl md:text-5xl font-bold mb-2">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-sm md:text-base opacity-90">{stat.label}</p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </section>

          {/* WHY CHOOSE US */}
          <section className="py-24 bg-muted">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
                  Por qué elegir BAUEN
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Con más de 30 años de experiencia en importación y distribución, ofrecemos soluciones confiables y productos de calidad para tu negocio.
                </p>
              </Reveal>

              <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <Reveal direction="left">
                  <motion.img
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                    src="/img/deposito-pasillo-2.jpg"
                    alt="Pasillo del depósito de BAUEN con mercadería lista para despacho"
                    loading="lazy"
                    className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
                  />
                </Reveal>
                <StaggerGroup className="space-y-6" stagger={0.15}>
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <StaggerItem key={index} direction="right">
                        <div className="flex gap-4 group">
                          <motion.div
                            whileHover={{ rotate: 8, scale: 1.1 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                            className="flex-shrink-0"
                          >
                            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow duration-300">
                              <Icon className="w-6 h-6 text-primary-foreground" />
                            </div>
                          </motion.div>
                          <div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                          </div>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </StaggerGroup>
              </div>
            </div>
          </section>

                    {/* SOBRE NOSOTROS */}
          <SeccionSobreNosotros />

          {/* CTA */}
          <section className="relative py-24 bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-30">
              <div className="absolute top-10 right-10 w-64 h-64 bg-secondary rounded-full blur-3xl animate-pulse-glow" />
              <div className="absolute bottom-10 left-10 w-64 h-64 bg-secondary rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
            </div>

            <Reveal className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                ¿Listo para comenzar?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Únete a cientos de empresas que confían en BAUEN para sus necesidades de importación
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button asChild size="lg" variant="secondary" className="text-lg w-full sm:w-auto shadow-lg">
                    <Link to="/signup">Crear cuenta</Link>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button asChild size="lg" variant="outline" className="text-lg w-full sm:w-auto bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300">
                    <Link to="/contacto">Contactar ventas</Link>
                  </Button>
                </motion.div>
              </div>
            </Reveal>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
