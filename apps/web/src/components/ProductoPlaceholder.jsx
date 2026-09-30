import React from 'react';
import { Package, Wrench, DoorClosed, Paintbrush, Hammer, Ruler, ShoppingBag } from 'lucide-react';

/**
 * Ilustración de respaldo para productos sin foto.
 *
 * El PDF no trae fotos de producto, así que nunca se inventa una imagen real:
 * en su lugar se compone una ilustración intencional por categoría, para que
 * el cliente entienda que es una representación del tipo de producto, no la
 * foto exacta del artículo. Esto es a propósito más honesto que mostrar una
 * foto genérica de "una manija cualquiera" como si fuera la del catálogo.
 *
 * Regla dura: esta pieza SIEMPRE devuelve contenido visual. No hay ninguna
 * rama que retorne vacío, así que ningún producto puede quedar con el área de
 * imagen en blanco. Si el llamador ni siquiera pasa `producto`, cae en el
 * tema "general" (fallback de fallback).
 *
 * Sólo usa íconos de lucide-react que ya están importados y funcionando en
 * otras partes de este mismo proyecto (Wrench, Hammer, Ruler, Paintbrush,
 * DoorClosed, Package, ShoppingBag), para no depender de nombres de ícono
 * sin verificar.
 *
 * Paleta: sólo se usan los tokens de marca ya existentes (--primary,
 * --secondary, --muted). No se introduce ningún color nuevo; lo único que
 * cambia entre temas es la proporción de la mezcla y el ícono.
 */

// Un tema = un ícono + una mezcla de los colores de marca ya existentes.
const TEMAS = {
  herrajes: {
    Icon: DoorClosed,
    fondo: 'from-primary/15 via-primary/5 to-muted',
    acento: 'text-primary/50',
    halo: 'bg-primary/10',
  },
  tornilleria: {
    Icon: Wrench,
    fondo: 'from-secondary/25 via-secondary/8 to-muted',
    acento: 'text-secondary-foreground/60',
    halo: 'bg-secondary/15',
  },
  ferreteria: {
    Icon: Hammer,
    fondo: 'from-muted via-primary/8 to-muted',
    acento: 'text-primary/45',
    halo: 'bg-primary/10',
  },
  acabados: {
    Icon: Paintbrush,
    fondo: 'from-primary/10 via-secondary/10 to-muted',
    acento: 'text-primary/45',
    halo: 'bg-secondary/12',
  },
  medidas: {
    Icon: Ruler,
    fondo: 'from-muted via-secondary/8 to-primary/8',
    acento: 'text-primary/45',
    halo: 'bg-primary/10',
  },
  accesorios: {
    Icon: ShoppingBag,
    fondo: 'from-primary/10 via-muted to-secondary/10',
    acento: 'text-primary/45',
    halo: 'bg-primary/10',
  },
  general: {
    Icon: Package,
    fondo: 'from-muted via-muted/60 to-primary/10',
    acento: 'text-primary/40',
    halo: 'bg-primary/10',
  },
};

// Palabras del nombre del artículo: el nivel más específico de detección,
// porque "Cerradura Art.501" dice más que la categoría "Herrajes N01".
const PISTAS_NOMBRE = [
  { patron: /tornill|bulon|tuerca|arandela|clavo|remach|tirafondo|tarugo/i, tema: 'tornilleria' },
  { patron: /cerradur|manija|tirador|bisagra|pomo|pasador|cierre|picaporte|falleba|candado|llavin/i, tema: 'herrajes' },
  { patron: /adhesiv|pintur|protector|abrasiv|renovador|lija|esmalte/i, tema: 'acabados' },
  { patron: /rueda|corredera|carro|riel|guia|patin/i, tema: 'medidas' },
  { patron: /cortina|barral|zocalo|perfil|varilla/i, tema: 'medidas' },
  { patron: /gancho|precinto|soga|cadena/i, tema: 'ferreteria' },
];

// Nivel intermedio: la categoría real que quedó grabada en la importación
// (viene de las 10 sub-listas del PDF). Cubre todos los casos del pedido.
const PISTAS_CATEGORIA = [
  { patron: /manija|tirador/i, tema: 'herrajes' },
  { patron: /herraje.*forjad|tiranteria/i, tema: 'herrajes' },
  { patron: /herraje/i, tema: 'herrajes' },
  { patron: /tornilleria|buloneria/i, tema: 'tornilleria' },
  { patron: /ferreteria/i, tema: 'ferreteria' },
  { patron: /cortiner/i, tema: 'medidas' },
  { patron: /abrasivo/i, tema: 'acabados' },
  { patron: /accesorio/i, tema: 'accesorios' },
  { patron: /maderplast/i, tema: 'acabados' },
];

const elegirTema = (producto) => {
  const nombre = producto?.nombre || '';
  // Distintas pantallas traen la categoría de forma distinta: el catálogo
  // (rpc_buscar_productos) manda `categoria_nombre`; el detalle hace un join
  // anidado (`categorias.nombre`); el panel de admin a veces sólo tiene el
  // texto crudo importado (`categoria`). Se contemplan las tres.
  const categoria =
    producto?.categoria_nombre || producto?.categorias?.nombre || producto?.categoria || '';
  const subcategoria = producto?.subcategoria || '';

  // Paso 1 -- lo más específico: el nombre del artículo.
  const porNombre = PISTAS_NOMBRE.find(({ patron }) => patron.test(nombre));
  if (porNombre) return TEMAS[porNombre.tema];

  // Paso 2 -- la categoría/subcategoría real de la importación.
  const textoCategoria = `${categoria} ${subcategoria}`;
  const porCategoria = PISTAS_CATEGORIA.find(({ patron }) => patron.test(textoCategoria));
  if (porCategoria) return TEMAS[porCategoria.tema];

  // Paso 3 -- no se pudo determinar nada: ilustración general de ferretería/BAUEN.
  return TEMAS.general;
};

// Posiciones fijas para el patrón decorativo de fondo: da sensación de
// ilustración "compuesta" en vez de un ícono solo flotando en el medio.
const PATRON = [
  { top: '8%', left: '10%', size: 22, rot: -18, op: 0.12 },
  { top: '15%', left: '78%', size: 16, rot: 12, op: 0.10 },
  { top: '72%', left: '14%', size: 18, rot: 8, op: 0.10 },
  { top: '80%', left: '82%', size: 24, rot: -10, op: 0.12 },
  { top: '45%', left: '4%', size: 14, rot: 20, op: 0.08 },
  { top: '38%', left: '90%', size: 14, rot: -15, op: 0.08 },
];

const ProductoPlaceholder = ({ producto, className = '' }) => {
  const { Icon, fondo, acento, halo } = elegirTema(producto);

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${fondo} ${className}`}
      role="img"
      aria-label={`Ilustración representativa${producto?.nombre ? ` de ${producto.nombre}` : ' del producto'}, no es la foto real del artículo`}
    >
      {/* Patrón decorativo: mismo ícono repetido tenue, nunca vacío ni plano */}
      {PATRON.map((p, i) => (
        <Icon
          key={i}
          aria-hidden="true"
          className={`absolute ${acento} pointer-events-none`}
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            opacity: p.op,
            transform: `rotate(${p.rot}deg)`,
          }}
          strokeWidth={1.5}
        />
      ))}

      {/* Ícono principal, en un halo circular para que se lea como pieza de
          diseño y no como un ícono de "falta contenido". */}
      <div className={`relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full ${halo} shadow-sm`}>
        <Icon className={`w-8 h-8 sm:w-10 sm:h-10 ${acento}`} strokeWidth={1.4} aria-hidden="true" />
      </div>

      {producto?.sku && (
        <span className="mt-3 text-[10px] sm:text-[11px] font-mono tracking-widest text-muted-foreground/70 bg-background/40 px-2 py-0.5 rounded-full">
          {producto.sku}
        </span>
      )}
    </div>
  );
};

export default ProductoPlaceholder;
