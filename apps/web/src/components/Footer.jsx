import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, Globe } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import Logo from '@/components/Logo.jsx';

const FooterLink = ({ to, children }) => (
  <Link to={to} className="text-sm inline-block hover:text-primary transition-colors duration-200 hover:translate-x-1 transform-gpu">
    {children}
  </Link>
);

const Footer = () => {
  return (
    <footer className="relative bg-muted text-muted-foreground mt-auto overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Reveal direction="up" delay={0}>
            <div className="mb-4">
              <Logo variante="completo" className="h-14" />
            </div>
            <p className="text-sm leading-relaxed mb-3">
              BAUEN es la marca comercial de <strong className="text-foreground font-medium">Comercial del Plata SRL</strong>,
              distribuidor mayorista con más de <strong className="text-foreground font-medium">30 años de trayectoria</strong>.
            </p>
            <p className="text-sm leading-relaxed mb-3">
              Herrajes · Ferretería · Abrasivos · Adhesivos · Bulonería · Cortinería
            </p>
            <p className="text-sm leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
              Antonio Crespo 1744 - Parana, Entre Ríos
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <h3 className="text-sm font-semibold text-foreground mb-4 tracking-wide uppercase">Enlaces rápidos</h3>
            <ul className="space-y-2">
              <li><FooterLink to="/">Inicio</FooterLink></li>
              <li><FooterLink to="/catalogo">Catálogo</FooterLink></li>
              <li><FooterLink to="/sobre-nosotros">Sobre nosotros</FooterLink></li>
              <li><FooterLink to="/contacto">Contacto</FooterLink></li>
            </ul>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <h3 className="text-sm font-semibold text-foreground mb-4 tracking-wide uppercase">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 group">
                <Phone className="w-4 h-4 mt-0.5 text-primary transition-transform duration-200 group-hover:scale-125" />
                <a href="tel:+543434330066" className="text-sm hover:text-primary transition-colors">
                  0343 4330-066
                </a>
              </li>
              <li className="flex items-start space-x-3 group">
                <Phone className="w-4 h-4 mt-0.5 text-primary/60 transition-transform duration-200 group-hover:scale-125" />
                <span className="text-sm">
                  <a href="tel:+543436100933" className="hover:text-primary transition-colors">
                    343 610-0933
                  </a>
                  <span className="text-muted-foreground/70"> · pago a proveedores</span>
                </span>
              </li>
              <li className="flex items-start space-x-3 group">
                <MessageCircle className="w-4 h-4 mt-0.5 text-primary transition-transform duration-200 group-hover:scale-125" />
                <a
                  href="https://wa.me/5493435235781"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-primary transition-colors"
                >
                  WhatsApp: 343-5-235781
                </a>
              </li>
              <li className="flex items-start space-x-3 group">
                <Mail className="w-4 h-4 mt-0.5 text-primary transition-transform duration-200 group-hover:scale-125" />
                <a href="mailto:ventas@comercialdelplatasrl.com" className="text-sm hover:text-primary transition-colors">
                  ventas@comercialdelplatasrl.com
                </a>
              </li>
              <li className="flex items-start space-x-3 group">
                <Globe className="w-4 h-4 mt-0.5 text-primary transition-transform duration-200 group-hover:scale-125" />
                <a
                  href="https://www.comercialdelplatasrl.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-primary transition-colors"
                >
                  www.comercialdelplatasrl.com
                </a>
              </li>
              <li className="flex items-start space-x-3 group text-sm">
                <span className="w-4 h-4 mt-0.5 flex items-center justify-center text-[10px] font-bold text-primary flex-shrink-0" aria-hidden="true">
                  f
                </span>
                {/* Sin URL exacta de Facebook confirmada: se muestra el nombre
                    de la página como texto, no como enlace, para no inventar
                    una dirección que podría no corresponder. */}
                <span>Facebook: ComercialdelPlataSRL</span>
              </li>
            </ul>
          </Reveal>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">© 2026 Comercial del Plata SRL — BAUEN. Todos los derechos reservados.</p>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
