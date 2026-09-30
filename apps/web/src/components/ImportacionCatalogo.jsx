import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import ErrorAlert from '@/components/ErrorAlert.jsx';
import ConfirmDialog from '@/components/ConfirmDialog.jsx';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import {
  procesarArchivo, subirAStaging, traerVistaPrevia, importarCatalogo,
  traerHistorial, estadoStaging, limpiarStaging, EXTENSIONES_ACEPTADAS,
} from '@/lib/services/importacion';
import { formatearFecha, formatearNumero } from '@/lib/formato';
import { FileSpreadsheet, Upload, CheckCircle2, AlertTriangle, RefreshCw, X } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Importación mensual de la lista de precios.
 *
 * Pasos: elegir archivo (PDF, Excel o CSV) -> revisar -> subir a staging ->
 * vista previa -> importar.
 * Nada toca la tabla de productos hasta el último paso, y ese paso es el
 * mismo rpc_importar_catalogo de la migración 05 (merge por SKU, no destructivo).
 */

const etiquetaPorDefecto = () => {
  const mes = new Date().toLocaleDateString('es-AR', { month: 'long', year: 'numeric' });
  return `Lista ${mes}`;
};

const RESUMEN = [
  { clave: 'altas', label: 'Productos nuevos', color: 'text-primary' },
  { clave: 'actualizaPrecio', label: 'Cambian de precio', color: 'text-amber-600' },
  { clave: 'sinCambios', label: 'Sin cambios', color: 'text-muted-foreground' },
  { clave: 'descartadas', label: 'Se descartan (sin SKU)', color: 'text-destructive' },
];

const BADGE_TIPO = {
  altas: { texto: 'Nuevo', variant: 'default' },
  actualizaPrecio: { texto: 'Precio', variant: 'secondary' },
  descartadas: { texto: 'Descarta', variant: 'destructive' },
};

const mensajeError = (err, porDefecto) => {
  const msg = err?.message || '';
  if (/does not exist|could not find|schema cache/i.test(msg)) {
    return 'La base de datos no tiene las tablas de importación. Ejecutá la migración 05_importacion_catalogo.sql en Supabase.';
  }
  if (err?.code === '42501' || /permission denied|row-level security/i.test(msg)) {
    return 'Tu usuario no tiene permiso para importar. Sólo un administrador activo puede hacerlo.';
  }
  return msg || porDefecto;
};

const ImportacionCatalogo = () => {
  const inputRef = useRef(null);

  const [archivo, setArchivo] = useState(null);
  const [parseado, setParseado] = useState(null);
  const [leyendo, setLeyendo] = useState(false);
  const [estadoLectura, setEstadoLectura] = useState('');

  const [subiendo, setSubiendo] = useState(false);
  const [progreso, setProgreso] = useState(0);

  const [staging, setStaging] = useState({ total: 0, pendientes: 0 });
  const [vistaPrevia, setVistaPrevia] = useState(null);
  const [cargandoPrevia, setCargandoPrevia] = useState(false);

  const [etiqueta, setEtiqueta] = useState(etiquetaPorDefecto);
  const [desactivarFaltantes, setDesactivarFaltantes] = useState(false);
  const [importando, setImportando] = useState(false);
  const [confirmarOpen, setConfirmarOpen] = useState(false);
  const [resultado, setResultado] = useState(null);

  const [historial, setHistorial] = useState([]);
  const [error, setError] = useState('');

  const cargarPrevia = useCallback(async () => {
    setCargandoPrevia(true);
    try {
      setVistaPrevia(await traerVistaPrevia());
    } catch (err) {
      setError(mensajeError(err, 'No se pudo armar la vista previa'));
    } finally {
      setCargandoPrevia(false);
    }
  }, []);

  const refrescar = useCallback(async () => {
    setError('');
    try {
      const [estado, hist] = await Promise.all([estadoStaging(), traerHistorial()]);
      setStaging(estado);
      setHistorial(hist);
      // Si quedó una carga subida y sin importar, se retoma desde la vista previa.
      if (estado.pendientes > 0) await cargarPrevia();
      else setVistaPrevia(null);
    } catch (err) {
      setError(mensajeError(err, 'No se pudo consultar el estado de la importación'));
    }
  }, [cargarPrevia]);

  useEffect(() => { refrescar(); }, [refrescar]);

  const reiniciarArchivo = () => {
    setArchivo(null);
    setParseado(null);
    setProgreso(0);
    if (inputRef.current) inputRef.current.value = '';
  };

  const elegirArchivo = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setError('');
    setResultado(null);
    setParseado(null);
    setArchivo(f);
    setLeyendo(true);
    setEstadoLectura('Leyendo archivo...');
    try {
      setParseado(await procesarArchivo(f, setEstadoLectura));
    } catch (err) {
      setError(err.message || 'No se pudo leer el archivo');
      reiniciarArchivo();
    } finally {
      setLeyendo(false);
    }
  };

  const subir = async () => {
    if (!parseado) return;
    setError('');
    setSubiendo(true);
    setProgreso(0);
    try {
      await subirAStaging(parseado.filas, (hechas, total) => setProgreso(Math.round((hechas / total) * 100)));
      toast.success(`${formatearNumero(parseado.filas.length)} filas listas para revisar`);
      reiniciarArchivo();
      await refrescar();
    } catch (err) {
      setError(mensajeError(err, 'No se pudo subir el archivo'));
    } finally {
      setSubiendo(false);
    }
  };

  const importar = async () => {
    setConfirmarOpen(false);
    setError('');
    setImportando(true);
    try {
      const res = await importarCatalogo(etiqueta.trim() || etiquetaPorDefecto(), desactivarFaltantes);
      setResultado(res);
      toast.success('Lista importada');
      await refrescar();
    } catch (err) {
      setError(mensajeError(err, 'No se pudo importar la lista'));
    } finally {
      setImportando(false);
    }
  };

  const descartarCarga = async () => {
    setError('');
    try {
      await limpiarStaging();
      toast.success('Carga descartada. No se modificó ningún producto.');
      await refrescar();
    } catch (err) {
      setError(mensajeError(err, 'No se pudo descartar la carga'));
    }
  };

  const hayPendientes = staging.pendientes > 0;
  const cambios = vistaPrevia
    ? vistaPrevia.resumen.altas + vistaPrevia.resumen.actualizaPrecio
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Importar lista de precios</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Actualiza precios y agrega productos nuevos por código. Nunca borra productos,
            imágenes ni solicitudes.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={refrescar} className="self-start sm:self-auto">
          <RefreshCw className="w-4 h-4 mr-2" />
          Actualizar
        </Button>
      </div>

      {error && <ErrorAlert message={error} />}

      {resultado && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="p-5 flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-foreground">«{resultado.etiqueta}» importada</p>
              <p className="text-muted-foreground mt-1">
                {formatearNumero(resultado.productos_nuevos)} nuevos ·{' '}
                {formatearNumero(resultado.productos_actualizados)} actualizados ·{' '}
                {formatearNumero(resultado.productos_desactivados)} ocultados ·{' '}
                {formatearNumero(resultado.filas_descartadas)} filas descartadas
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Paso 1: archivo */}
      {!hayPendientes && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">1. Elegí la lista de precios</CardTitle>
            <CardDescription>
              Sirve el <strong>PDF</strong> que manda el proveedor, un <strong>Excel</strong> (.xlsx) o un{' '}
              <strong>CSV</strong>. En Excel y CSV tiene que haber una columna de código y otra de
              descripción; precio, unidad, terminación, medida y bulto se toman si están.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <input
              ref={inputRef}
              type="file"
              accept={EXTENSIONES_ACEPTADAS}
              onChange={elegirArchivo}
              className="hidden"
              id="archivo-lista"
              disabled={subiendo || leyendo}
            />
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="outline" disabled={subiendo || leyendo}>
                <label htmlFor="archivo-lista" className="cursor-pointer">
                  <FileSpreadsheet className="w-4 h-4 mr-2" />
                  {archivo ? 'Elegir otro archivo' : 'Elegir archivo'}
                </label>
              </Button>
              {archivo && (
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  {archivo.name}
                  {!subiendo && (
                    <button type="button" onClick={reiniciarArchivo} aria-label="Quitar archivo" className="hover:text-foreground">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </span>
              )}
            </div>

            {leyendo && <LoadingSpinner text={estadoLectura || 'Leyendo archivo...'} />}

            {parseado && (
              <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-3 text-sm">
                <p className="text-foreground">
                  <strong>{formatearNumero(parseado.filas.length)}</strong> productos encontrados ·{' '}
                  {parseado.detalle.formato}
                  {parseado.detalle.paginas ? ` de ${parseado.detalle.paginas} páginas` : ''}
                  {parseado.detalle.separador ? ` · separador ${parseado.detalle.separador}` : ''}
                  {parseado.detalle.hojas?.length > 1 ? ` · hojas: ${parseado.detalle.hojas.join(', ')}` : ''}
                </p>
                {parseado.detalle.formato !== 'PDF' && (
                  <p className="text-muted-foreground">
                    Columnas reconocidas: <span className="font-mono">{parseado.columnas.join(', ')}</span>
                  </p>
                )}
                {parseado.ignoradas.length > 0 && (
                  <p className="text-muted-foreground">
                    Se ignoran: <span className="font-mono">{parseado.ignoradas.join(', ')}</span>
                  </p>
                )}
                {parseado.advertencias.duplicados > 0 && (
                  <p className="text-muted-foreground">
                    {formatearNumero(parseado.advertencias.duplicados)} códigos aparecen más de una vez en la lista:
                    se usa automáticamente el precio más actualizado.
                  </p>
                )}
                {parseado.advertencias.sinSku > 0 && (
                  <p className="text-amber-700 dark:text-amber-500 flex gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{formatearNumero(parseado.advertencias.sinSku)} filas sin código: se descartan.</span>
                  </p>
                )}
                {parseado.advertencias.sinPrecio > 0 && (
                  <p className="text-muted-foreground">
                    {formatearNumero(parseado.advertencias.sinPrecio)} productos vienen sin precio en la lista: no se
                    muestran en el catálogo hasta que tengan precio.
                  </p>
                )}
                {parseado.advertencias.revisar > 0 && (
                  <p className="text-muted-foreground">
                    {formatearNumero(parseado.advertencias.revisar)}{' '}
                    {parseado.advertencias.revisar === 1 ? 'producto' : 'productos'} donde la lista no dice si el precio es
                    por caja o por bolsa: se publican igual y quedan marcados en Productos para que lo confirmes.
                  </p>
                )}
                {parseado.detalle.vacios?.length > 0 && (
                  <p className="text-muted-foreground">
                    {parseado.detalle.vacios.length === 1 ? 'El código' : 'Los códigos'}{' '}
                    {parseado.detalle.vacios.map((c) => `${c.sku} (pág. ${c.pagina})`).join(', ')}{' '}
                    {parseado.detalle.vacios.length === 1 ? 'aparece' : 'aparecen'} en la lista sin descripción ni precio:
                    no hay nada que importar.
                  </p>
                )}
                {parseado.detalle.noLeidos?.length > 0 && (
                  <details className="text-amber-700 dark:text-amber-500">
                    <summary className="cursor-pointer flex gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        {formatearNumero(parseado.detalle.noLeidos.length)} códigos del PDF no se pudieron leer con
                        seguridad (no se importan). Ver cuáles.
                      </span>
                    </summary>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      {parseado.detalle.noLeidos.map((c) => `${c.sku} (pág. ${c.pagina})`).join(' · ')}
                    </p>
                  </details>
                )}

                {subiendo ? (
                  <div className="space-y-2">
                    <Progress value={progreso} />
                    <p className="text-xs text-muted-foreground">Subiendo... {progreso}%</p>
                  </div>
                ) : (
                  <Button onClick={subir} className="transition-all duration-200 active:scale-[0.98]">
                    <Upload className="w-4 h-4 mr-2" />
                    Subir y ver vista previa
                  </Button>
                )}
                <p className="text-xs text-muted-foreground">
                  Subir no modifica ningún producto: sólo prepara la vista previa.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Paso 2: vista previa + importar */}
      {hayPendientes && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">2. Revisá los cambios antes de importar</CardTitle>
            <CardDescription>
              Hay {formatearNumero(staging.pendientes)} filas cargadas esperando. Todavía no se modificó
              ningún producto.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {cargandoPrevia || !vistaPrevia ? (
              <LoadingSpinner text="Calculando cambios..." />
            ) : (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {RESUMEN.map(({ clave, label, color }) => (
                    <div key={clave} className="rounded-xl border border-border p-4 bg-card">
                      <p className={`text-2xl font-bold ${color}`}>{formatearNumero(vistaPrevia.resumen[clave])}</p>
                      <p className="text-xs text-muted-foreground mt-1">{label}</p>
                    </div>
                  ))}
                </div>

                {vistaPrevia.ejemplos.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      {vistaPrevia.ejemplos.length < cambios + vistaPrevia.resumen.descartadas
                        ? `Primeros ${vistaPrevia.ejemplos.length} cambios:`
                        : 'Cambios:'}
                    </p>
                    <div className="rounded-lg border border-border bg-card overflow-x-auto max-h-96">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>SKU</TableHead>
                            <TableHead>Producto</TableHead>
                            <TableHead>Cambio</TableHead>
                            <TableHead>Detalle</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {vistaPrevia.ejemplos.map((f, i) => (
                            <TableRow key={`${f.sku}-${i}`}>
                              <TableCell className="font-mono text-xs">{f.sku || '—'}</TableCell>
                              <TableCell className="max-w-xs truncate">{f.nombre || '—'}</TableCell>
                              <TableCell>
                                <Badge variant={BADGE_TIPO[f.tipo]?.variant || 'outline'}>
                                  {BADGE_TIPO[f.tipo]?.texto || f.tipo}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-xs text-muted-foreground">
                                {f.tipo === 'actualizaPrecio' ? f.accion.replace(/^ACTUALIZA PRECIO:\s*/, '') : f.precio || 'sin precio'}
                                {f.unidad ? ` · ${f.unidad}` : ''}
                                {f.editado_manual && ' · editado a mano (sólo cambia el precio)'}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="etiqueta-lista">Nombre de esta importación</Label>
                    <Input id="etiqueta-lista" value={etiqueta} onChange={(e) => setEtiqueta(e.target.value)} />
                  </div>
                  <div className="flex items-start gap-3 md:pt-7">
                    <Switch id="desactivar" checked={desactivarFaltantes} onCheckedChange={setDesactivarFaltantes} />
                    <div>
                      <Label htmlFor="desactivar">Ocultar productos que no están en esta lista</Label>
                      <p className="text-xs text-muted-foreground mt-1">
                        Se ocultan del catálogo, no se borran. Dejalo apagado si el archivo es sólo una parte de la lista.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={() => setConfirmarOpen(true)}
                    disabled={importando}
                    className="transition-all duration-200 active:scale-[0.98] hover:shadow-md hover:shadow-primary/20"
                  >
                    {importando ? 'Importando...' : 'Importar lista'}
                  </Button>
                  <Button variant="outline" onClick={descartarCarga} disabled={importando}>
                    Descartar esta carga
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Historial */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Importaciones anteriores</CardTitle>
        </CardHeader>
        <CardContent>
          {historial.length === 0 ? (
            <p className="text-sm text-muted-foreground">Todavía no se importó ninguna lista.</p>
          ) : (
            <div className="rounded-lg border border-border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Lista</TableHead>
                    <TableHead className="text-right">Nuevos</TableHead>
                    <TableHead className="text-right">Actualizados</TableHead>
                    <TableHead className="text-right">Ocultados</TableHead>
                    <TableHead className="text-right">Descartadas</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {historial.map((h) => (
                    <TableRow key={h.id}>
                      <TableCell>{formatearFecha(h.created_at)}</TableCell>
                      <TableCell>{h.etiqueta}</TableCell>
                      <TableCell className="text-right">{formatearNumero(h.productos_nuevos)}</TableCell>
                      <TableCell className="text-right">{formatearNumero(h.productos_actualizados)}</TableCell>
                      <TableCell className="text-right">{formatearNumero(h.productos_desactivados)}</TableCell>
                      <TableCell className="text-right">{formatearNumero(h.filas_descartadas)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={confirmarOpen}
        onOpenChange={setConfirmarOpen}
        title="¿Importar la lista?"
        description={
          vistaPrevia
            ? `Se crean ${formatearNumero(vistaPrevia.resumen.altas)} productos y se actualizan los precios de ` +
              `${formatearNumero(vistaPrevia.resumen.actualizaPrecio)}.` +
              (desactivarFaltantes ? ' Los productos que no están en la lista se van a ocultar del catálogo.' : '') +
              ' Las imágenes y las solicitudes no se tocan.'
            : ''
        }
        confirmText="Importar"
        onConfirm={importar}
      />
    </div>
  );
};

export default ImportacionCatalogo;
