import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { formatearPrecio, unidadInfo } from '@/lib/formato';
import { Trash2, Plus, Minus, ShoppingBag, Send, FileText } from 'lucide-react';

/**
 * Carrito = borrador de la SOLICITUD DE COTIZACIÓN.
 *
 * No es una compra: no hay pago. El total es
 * informativo; el definitivo lo calcula PostgreSQL al recibir la solicitud.
 * Por eso se habla de "solicitud" y no de "total a pagar".
 */
const ShoppingCart = ({ items, onUpdateQuantity, onRemoveItem, onCheckout, enviando }) => {
  const [notas, setNotas] = useState('');

  const subtotal = items.reduce((s, i) => s + Number(i.precio || 0) * i.cantidad, 0);

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="py-16 text-center">
          <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-40" />
          <p className="text-muted-foreground font-medium">Todavía no agregaste productos</p>
          <p className="text-sm text-muted-foreground mt-2">
            Buscá en el catálogo y agregá los artículos que necesitás cotizar.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader className="border-b border-border bg-muted/30">
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          Solicitud de cotización
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {items.length} artículo{items.length === 1 ? '' : 's'} · los precios son sin IVA
        </p>
      </CardHeader>

      <CardContent className="space-y-3 pt-6">
        <AnimatePresence initial={false}>
          {items.map((item) => {
            const unidad = unidadInfo(item.unidad_venta);
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 bg-card border border-border rounded-lg shadow-sm"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="secondary" className="font-mono text-[11px]">{item.sku}</Badge>
                    {item.terminacion && (
                      <span className="text-xs text-muted-foreground">{item.terminacion}</span>
                    )}
                  </div>
                  <h4 className="font-semibold text-foreground truncate">{item.nombre}</h4>
                  <p className="text-sm text-muted-foreground">
                    {formatearPrecio(item.precio)} {unidad.porUnidad}
                    {item.medida ? ` · ${item.medida}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8"
                    onClick={() => onUpdateQuantity(item.id, item.cantidad - 1)}
                    disabled={item.cantidad <= 1}
                    aria-label="Quitar uno"
                  >
                    <Minus className="w-3 h-3" />
                  </Button>

                  <div className="relative">
                    <Input
                      type="number"
                      min="1"
                      value={item.cantidad}
                      onChange={(e) =>
                        onUpdateQuantity(item.id, Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-24 h-8 pr-11 text-center"
                      aria-label={`Cantidad en ${unidad.pide}`}
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-muted-foreground pointer-events-none">
                      {unidad.corto}
                    </span>
                  </div>

                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8"
                    onClick={() => onUpdateQuantity(item.id, item.cantidad + 1)}
                    aria-label="Agregar uno"
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>

                <div className="text-right sm:min-w-[110px]">
                  <p className="font-bold text-foreground">
                    {formatearPrecio(Number(item.precio) * item.cantidad)}
                  </p>
                </div>

                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => onRemoveItem(item.id)}
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive self-end sm:self-auto"
                  aria-label={`Quitar ${item.nombre}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        <div className="pt-2 space-y-2">
          <Label htmlFor="notas-solicitud">Comentarios para la empresa (opcional)</Label>
          <Textarea
            id="notas-solicitud"
            value={notas}
            onChange={(e) => setNotas(e.target.value)}
            placeholder="Plazo de entrega, forma de retiro, alguna aclaración sobre los artículos..."
            rows={3}
            className="resize-none"
          />
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-4 border-t border-border pt-6 bg-muted/30 rounded-b-xl">
        <div className="w-full flex justify-between items-baseline">
          <div>
            <span className="text-lg font-medium text-foreground">Total estimado</span>
            <p className="text-xs text-muted-foreground">Sin IVA · sujeto a confirmación</p>
          </div>
          <span className="text-2xl font-bold text-primary">{formatearPrecio(subtotal)}</span>
        </div>

        <Button
          onClick={() => onCheckout(notas)}
          size="lg"
          disabled={enviando}
          className="w-full text-base transition-all duration-200 active:scale-[0.98] hover:shadow-md hover:shadow-primary/20"
        >
          {enviando ? (
            <>
              <span className="w-4 h-4 mr-2 border-2 border-current border-t-transparent rounded-full animate-spin" />
              Enviando solicitud...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Enviar solicitud de cotización
            </>
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          Al enviarla, la empresa la revisa y te confirma precios y plazos.
          No se cobra nada en este paso.
        </p>
      </CardFooter>
    </Card>
  );
};

export default ShoppingCart;
