import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProductCatalog from '@/components/ProductCatalog.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useCart } from '@/contexts/CartContext.jsx';
import { toast } from 'sonner';

const CatalogPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { agregar } = useCart();

  // El catálogo y los precios son públicos. Para armar una solicitud sí hace
  // falta cuenta: el carrito se conserva y se retoma después del login.
  const handleAddToCart = (producto, cantidad) => {
    if (!isAuthenticated) {
      toast.info('Necesitás una cuenta para enviar solicitudes', {
        action: { label: 'Iniciar sesión', onClick: () => navigate('/login') },
      });
      return;
    }
    agregar(producto, cantidad);
  };

  return (
    <>
      <Helmet>
        <title>Catálogo de productos - BAUEN</title>
        <meta
          name="description"
          content="Catálogo completo de tornillería, herrajes, ferretería y accesorios. Precios de lista sin IVA, búsqueda por código y familia."
        />
        <meta property="og:title" content="Catálogo de productos - BAUEN" />
        <meta property="og:description" content="Tornillería, herrajes y ferretería. Precios de lista sin IVA." />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Header />

        <main className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <h1
                className="text-4xl md:text-5xl font-bold text-foreground mb-4"
                style={{ letterSpacing: '-0.02em' }}
              >
                Catálogo de <span className="text-gradient">Productos</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Tornillería, herrajes, ferretería y accesorios. Buscá por nombre o por el código de
                6 dígitos de la lista. Todos los precios son de lista y no incluyen IVA.
              </p>
            </motion.div>

            <ProductCatalog onAddToCart={handleAddToCart} />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default CatalogPage;
