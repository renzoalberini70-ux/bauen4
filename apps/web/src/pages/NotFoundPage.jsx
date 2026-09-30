import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Home, Search } from 'lucide-react';

/**
 * 404 real. Antes, cualquier URL desconocida renderizaba la home, lo que
 * escondía enlaces rotos y confundía a Google.
 */
const NotFoundPage = () => (
  <>
    <Helmet>
      <title>Página no encontrada - BAUEN</title>
      <meta name="robots" content="noindex" />
    </Helmet>

    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
        >
          <p className="text-8xl font-bold text-gradient mb-4">404</p>
          <h1 className="text-2xl font-bold text-foreground mb-3">Esta página no existe</h1>
          <p className="text-muted-foreground mb-8">
            Puede que el enlace esté viejo o que el producto ya no figure en la lista.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild>
              <Link to="/"><Home className="w-4 h-4 mr-2" />Ir al inicio</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/catalogo"><Search className="w-4 h-4 mr-2" />Ver el catálogo</Link>
            </Button>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  </>
);

export default NotFoundPage;
