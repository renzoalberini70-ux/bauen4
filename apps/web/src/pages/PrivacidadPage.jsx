import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

/**
 * Página /privacidad — Política de privacidad (Ley 25.326 de Protección de
 * Datos Personales, República Argentina).
 *
 * Para cambiar datos de la empresa, editar EMPRESA. Para cambiar la fecha,
 * editar ACTUALIZADA.
 */
const EMPRESA = {
  razonSocial: 'Comercial del Plata SRL',
  marca: 'BAUEN',
  domicilio: 'Antonio Crespo 1744, Paraná, Entre Ríos, Argentina',
  email: 'ventas@comercialdelplatasrl.com',
};
const ACTUALIZADA = 'septiembre de 2026';

const Seccion = ({ titulo, children }) => (
  <section className="space-y-3">
    <h2 className="text-xl font-bold text-foreground">{titulo}</h2>
    <div className="space-y-3 text-muted-foreground leading-relaxed">{children}</div>
  </section>
);

const Mail = () => (
  <a href={`mailto:${EMPRESA.email}`} className="text-primary hover:underline font-medium">
    {EMPRESA.email}
  </a>
);

const PrivacidadPage = () => (
  <>
    <Helmet>
      <title>Política de privacidad - BAUEN</title>
      <meta
        name="description"
        content="Cómo BAUEN (Comercial del Plata SRL) recolecta, usa y protege tus datos personales."
      />
    </Helmet>

    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl space-y-10">
          <header className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Política de privacidad</h1>
            <p className="text-sm text-muted-foreground">Última actualización: {ACTUALIZADA}</p>
          </header>

          <p className="text-muted-foreground leading-relaxed">
            En {EMPRESA.marca} cuidamos los datos que nos confiás. Esta política explica qué datos
            recolectamos cuando usás este sitio, para qué los usamos y qué derechos tenés sobre ellos, de
            acuerdo con la Ley 25.326 de Protección de los Datos Personales de la República Argentina.
          </p>

          <Seccion titulo="1. Quién es responsable de tus datos">
            <p>
              El responsable de la base de datos es <strong className="text-foreground">{EMPRESA.razonSocial}</strong>{' '}
              ({EMPRESA.marca}), con domicilio en {EMPRESA.domicilio}. Para cualquier consulta sobre tus datos
              podés escribirnos a <Mail />.
            </p>
          </Seccion>

          <Seccion titulo="2. Qué datos recolectamos">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Al crear una cuenta:</strong> tu email y una contraseña. La
                contraseña se guarda cifrada; nadie de nuestro equipo puede verla.
              </li>
              <li>
                <strong className="text-foreground">Si completás tu perfil:</strong> nombre, teléfono y los datos
                que decidas agregar. Son opcionales.
              </li>
              <li>
                <strong className="text-foreground">Al enviar una solicitud:</strong> los productos, cantidades y
                notas que incluyas, junto con la fecha y el estado de la solicitud.
              </li>
              <li>
                <strong className="text-foreground">Al usar el formulario de contacto:</strong> tu nombre, email,
                empresa (si la indicás) y el mensaje.
              </li>
              <li>
                <strong className="text-foreground">Datos técnicos mínimos:</strong> los necesarios para mantener
                tu sesión iniciada y proteger el sitio contra abusos.
              </li>
            </ul>
            <p>No pedimos datos sensibles ni datos de tarjetas de crédito o cuentas bancarias.</p>
          </Seccion>

          <Seccion titulo="3. Para qué los usamos">
            <ul className="list-disc pl-5 space-y-2">
              <li>Darte acceso a tu cuenta y permitirte recuperar la contraseña.</li>
              <li>Recibir, preparar y hacer el seguimiento de tus solicitudes de productos.</li>
              <li>Enviarte emails sobre tus solicitudes (confirmación y cambios de estado).</li>
              <li>Responder las consultas que nos hagas por el formulario de contacto.</li>
              <li>Mantener la seguridad del sitio y prevenir usos indebidos.</li>
            </ul>
            <p>
              No vendemos, alquilamos ni cedemos tus datos a terceros con fines comerciales, y no te vamos a
              enviar publicidad sin tu consentimiento.
            </p>
          </Seccion>

          <Seccion titulo="4. Con quién los compartimos">
            <p>
              Para que el sitio funcione usamos proveedores que procesan datos por cuenta nuestra y sólo para
              prestarnos su servicio:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Supabase</strong>: aloja la base de datos y gestiona las
                cuentas de usuario.
              </li>
              <li>
                <strong className="text-foreground">Proveedor de envío de emails</strong>: entrega los correos
                de la cuenta y de las solicitudes.
              </li>
            </ul>
            <p>
              Estos servicios pueden almacenar la información en servidores ubicados fuera de la Argentina, con
              medidas de seguridad adecuadas. Fuera de estos casos, sólo compartiremos datos si una autoridad
              competente lo exige por ley.
            </p>
          </Seccion>

          <Seccion titulo="5. Almacenamiento en tu navegador">
            <p>
              El sitio guarda en tu navegador la sesión iniciada y el contenido de tu carrito de solicitud, para
              que no se pierdan al recargar la página. No usamos cookies de publicidad ni herramientas de
              seguimiento de terceros. Podés borrar estos datos en cualquier momento desde la configuración de
              tu navegador (se cerrará tu sesión y se vaciará el carrito).
            </p>
          </Seccion>

          <Seccion titulo="6. Cuánto tiempo los guardamos">
            <p>
              Conservamos los datos de tu cuenta mientras la tengas activa, y el historial de solicitudes el
              tiempo necesario para la relación comercial y las obligaciones legales que correspondan. Los
              mensajes de contacto se conservan mientras sean útiles para responder tu consulta.
            </p>
          </Seccion>

          <Seccion titulo="7. Cómo los protegemos">
            <p>
              Las comunicaciones con el sitio viajan cifradas (HTTPS), las contraseñas se guardan cifradas y el
              acceso a la información está restringido: cada cliente ve sólo sus propios datos y únicamente el
              personal autorizado accede a las solicitudes.
            </p>
          </Seccion>

          <Seccion titulo="8. Tus derechos">
            <p>
              Podés pedirnos en cualquier momento <strong className="text-foreground">acceder</strong> a tus
              datos, <strong className="text-foreground">rectificarlos</strong>,{' '}
              <strong className="text-foreground">actualizarlos</strong> o{' '}
              <strong className="text-foreground">suprimirlos</strong>, escribiendo a <Mail /> desde el email de
              tu cuenta. Respondemos los pedidos de acceso dentro de los 10 días corridos y los de rectificación,
              actualización o supresión dentro de los 5 días hábiles, según la Ley 25.326. Algunos datos de tu
              perfil también podés modificarlos vos mismo desde <em>Mi cuenta</em>.
            </p>
            <p className="rounded-lg border border-border bg-muted/40 p-4 text-sm">
              El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos
              en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés
              legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley Nº 25.326. La
              AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley Nº
              25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten
              afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de
              datos personales.
            </p>
          </Seccion>

          <Seccion titulo="9. Menores de edad">
            <p>
              Este sitio está dirigido a comercios y profesionales. No está pensado para menores de 18 años y no
              recolectamos a sabiendas datos de menores.
            </p>
          </Seccion>

          <Seccion titulo="10. Cambios en esta política">
            <p>
              Podemos actualizar esta política. Cuando lo hagamos, vas a ver la nueva fecha arriba de esta página.
              Si el cambio es importante, te lo vamos a avisar por email o con un aviso en el sitio.
            </p>
          </Seccion>

          <p className="text-muted-foreground">
            ¿Dudas? Escribinos a <Mail /> o usá el{' '}
            <Link to="/contacto" className="text-primary hover:underline font-medium">
              formulario de contacto
            </Link>
            .
          </p>
        </div>
      </main>

      <Footer />
    </div>
  </>
);

export default PrivacidadPage;
