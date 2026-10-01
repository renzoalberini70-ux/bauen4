import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Reveal, { StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Send, Loader2, MessageCircle, Globe, Building } from 'lucide-react';
import { toast } from 'sonner';
import { enviarContacto } from '@/lib/services/notificaciones';

const ContactPage = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    sitio_web: '', // campo trampa anti-spam: los humanos no lo ven
  });

  // Antes el formulario simulaba el envío y el mensaje no llegaba a ningún
  // lado. Ahora lo guarda en la base y le manda un email a ventas.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await enviarContacto({
        nombre: formData.name,
        email: formData.email,
        empresa: formData.company,
        mensaje: formData.message,
        sitio_web: formData.sitio_web,
      });
      toast.success('Mensaje enviado. Nos pondremos en contacto pronto.');
      setFormData({ name: '', email: '', company: '', message: '', sitio_web: '' });
    } catch (err) {
      toast.error(err.message || 'No se pudo enviar el mensaje. Probá de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contacto - BAUEN</title>
        <meta name="description" content="Ponte en contacto con nuestro equipo de ventas y soporte." />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Header />

        <main className="flex-1 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
                Contáctanos
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                ¿Tienes dudas sobre nuestros productos o servicios de importación? Nuestro equipo está listo para ayudarte a encontrar la mejor solución para tu negocio.
              </p>
            </Reveal>

            <div className="grid lg:grid-cols-3 gap-12">
              <Reveal direction="left" className="lg:col-span-1 space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Información directa</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Comercial del Plata SRL · Distribuidor mayorista con más de 30 años de trayectoria
                  </p>
                  <StaggerGroup className="space-y-6" stagger={0.12}>
                    <StaggerItem>
                      <div className="flex items-start gap-4 group">
                        <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                          <Building className="w-5 h-5 text-foreground transition-colors duration-300 group-hover:text-primary-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Especialidades</p>
                          <p className="text-muted-foreground">Herrajes, Ferretería, Abrasivos,</p>
                          <p className="text-muted-foreground">Adhesivos, Bulonería y Cortinería</p>
                        </div>
                      </div>
                    </StaggerItem>

                    <StaggerItem>
                      <div className="flex items-start gap-4 group">
                        <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                          <MapPin className="w-5 h-5 text-foreground transition-colors duration-300 group-hover:text-primary-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Sucursales</p>
                          <p className="text-muted-foreground">Antonio Crespo 1744 - Parana, Entre Ríos</p>
                        </div>
                      </div>
                    </StaggerItem>

                    <StaggerItem>
                      <div className="flex items-start gap-4 group">
                        <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                          <Phone className="w-5 h-5 text-foreground transition-colors duration-300 group-hover:text-primary-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Teléfono</p>
                          <a href="tel:+543434330066" className="block text-muted-foreground hover:text-primary transition-colors">
                            0343 4330-066
                          </a>
                          <a href="tel:+543436100933" className="block text-muted-foreground hover:text-primary transition-colors">
                            343 610-0933 <span className="text-xs">(pago a proveedores)</span>
                          </a>
                        </div>
                      </div>
                    </StaggerItem>

                    <StaggerItem>
                      <div className="flex items-start gap-4 group">
                        <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                          <MessageCircle className="w-5 h-5 text-foreground transition-colors duration-300 group-hover:text-primary-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">WhatsApp</p>
                          <a
                            href="https://wa.me/5493435235781"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            343-5-235781
                          </a>
                        </div>
                      </div>
                    </StaggerItem>

                    <StaggerItem>
                      <div className="flex items-start gap-4 group">
                        <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                          <Mail className="w-5 h-5 text-foreground transition-colors duration-300 group-hover:text-primary-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Correo electrónico</p>
                          <a href="mailto:ventas@comercialdelplatasrl.com" className="text-muted-foreground hover:text-primary transition-colors">
                            ventas@comercialdelplatasrl.com
                          </a>
                        </div>
                      </div>
                    </StaggerItem>

                    <StaggerItem>
                      <div className="flex items-start gap-4 group">
                        <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                          <Globe className="w-5 h-5 text-foreground transition-colors duration-300 group-hover:text-primary-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Sitio web</p>
                          <a
                            href="https://www.comercialdelplatasrl.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            www.comercialdelplatasrl.com
                          </a>
                        </div>
                      </div>
                    </StaggerItem>

                    <StaggerItem>
                      <div className="flex items-start gap-4 group">
                        <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                          <span className="text-lg font-bold text-foreground transition-colors duration-300 group-hover:text-primary-foreground" aria-hidden="true">
                            f
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Facebook</p>
                          {/* Sin URL confirmada de la página: se muestra el
                              nombre como texto plano, no como enlace, para no
                              inventar una dirección que podría no corresponder. */}
                          <p className="text-muted-foreground">ComercialdelPlataSRL</p>
                        </div>
                      </div>
                    </StaggerItem>
                  </StaggerGroup>
                </div>
              </Reveal>

              <Reveal direction="right" className="lg:col-span-2">
                <Card className="shadow-lg border-0 bg-card glow-on-hover">
                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Campo trampa: invisible para las personas, los bots de spam lo completan. */}
                      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                        <label htmlFor="sitio_web">No completar</label>
                        <input
                          id="sitio_web"
                          name="sitio_web"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={formData.sitio_web}
                          onChange={(e) => setFormData({ ...formData, sitio_web: e.target.value })}
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Nombre completo</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            placeholder="Ej. Carlos Rodríguez"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="company">Empresa (Opcional)</Label>
                          <Input
                            id="company"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="Ej. Soluciones SRL"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Correo electrónico</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          placeholder="tu@email.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Mensaje</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          required
                          placeholder="¿En qué podemos ayudarte hoy?"
                          rows={6}
                        />
                      </div>

                      <motion.div whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: loading ? 1 : 0.97 }} className="w-full sm:w-auto inline-block">
                        <Button type="submit" disabled={loading} className="w-full sm:w-auto transition-all duration-200 overflow-hidden">
                          <AnimatePresence mode="wait" initial={false}>
                            {loading ? (
                              <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center">
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                Enviando...
                              </motion.span>
                            ) : (
                              <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center">
                                <Send className="w-4 h-4 mr-2" />
                                Enviar mensaje
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </Button>
                      </motion.div>
                    </form>
                  </CardContent>
                </Card>
              </Reveal>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ContactPage;