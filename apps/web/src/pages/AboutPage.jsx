import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ContenidoSobreNosotros from '@/components/ContenidoSobreNosotros.jsx';

/**
 * Página /sobre-nosotros.
 * Los textos y las fotos están en components/ContenidoSobreNosotros.jsx,
 * que también usa la sección "Sobre nosotros" del Inicio.
 */
const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>Sobre Nosotros - BAUEN</title>
        <meta name="description" content="Conoce la historia, misión y visión detrás de BAUEN, tu socio estratégico en importaciones." />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Header />

        <main className="flex-1">
          <ContenidoSobreNosotros />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
