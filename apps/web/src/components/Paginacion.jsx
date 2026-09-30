import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Paginación compacta: primeras/últimas páginas siempre visibles y una ventana
 * alrededor de la actual. Con ~120 páginas de catálogo, listarlas todas sería
 * ilegible en mobile.
 */
const construirRango = (actual, total) => {
  const paginas = new Set([1, total, actual, actual - 1, actual + 1]);
  if (actual <= 3) [2, 3, 4].forEach((p) => paginas.add(p));
  if (actual >= total - 2) [total - 3, total - 2, total - 1].forEach((p) => paginas.add(p));
  return [...paginas].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
};

const Paginacion = ({ pagina, paginas, onCambiar, total, porPagina }) => {
  if (paginas <= 1) return null;

  const rango = construirRango(pagina, paginas);
  const desde = (pagina - 1) * porPagina + 1;
  const hasta = Math.min(pagina * porPagina, total);

  const ir = (p) => {
    onCambiar(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
      <p className="text-sm text-muted-foreground order-2 sm:order-1">
        Mostrando {desde.toLocaleString('es-AR')}–{hasta.toLocaleString('es-AR')} de{' '}
        {total.toLocaleString('es-AR')}
      </p>

      <nav className="flex items-center gap-1 order-1 sm:order-2" aria-label="Paginación">
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9"
          onClick={() => ir(pagina - 1)}
          disabled={pagina <= 1}
          aria-label="Página anterior"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>

        {rango.map((p, i) => (
          <React.Fragment key={p}>
            {i > 0 && rango[i - 1] !== p - 1 && (
              <span className="px-1 text-muted-foreground">…</span>
            )}
            <Button
              variant={p === pagina ? 'default' : 'outline'}
              size="icon"
              className="h-9 w-9 transition-all duration-200"
              onClick={() => ir(p)}
              aria-current={p === pagina ? 'page' : undefined}
            >
              {p}
            </Button>
          </React.Fragment>
        ))}

        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9"
          onClick={() => ir(pagina + 1)}
          disabled={pagina >= paginas}
          aria-label="Página siguiente"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </nav>
    </div>
  );
};

export default Paginacion;
