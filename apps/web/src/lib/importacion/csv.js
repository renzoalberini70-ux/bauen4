/**
 * Lectura de CSV / TXT (separado por ";", "," o tabulación).
 * Devuelve la tabla cruda; la interpretación la hace tabla.js.
 */

/** Detecta el separador mirando la primera línea con contenido (Excel en español usa ";"). */
const detectarSeparador = (texto) => {
  const linea = texto.split(/\r?\n/).find((l) => l.trim()) || '';
  let mejor = ',';
  let max = -1;
  for (const c of [';', ',', '\t']) {
    const n = linea.split(c).length;
    if (n > max) { max = n; mejor = c; }
  }
  return mejor;
};

/** Parser con soporte de comillas, comillas dobles escapadas y saltos de línea dentro de campos. */
const parsearFilas = (texto, sep) => {
  const filas = [];
  let fila = [];
  let campo = '';
  let enComillas = false;

  for (let i = 0; i < texto.length; i += 1) {
    const c = texto[i];
    if (enComillas) {
      if (c === '"') {
        if (texto[i + 1] === '"') { campo += '"'; i += 1; } else { enComillas = false; }
      } else {
        campo += c;
      }
    } else if (c === '"') {
      enComillas = true;
    } else if (c === sep) {
      fila.push(campo); campo = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && texto[i + 1] === '\n') i += 1;
      fila.push(campo); campo = '';
      filas.push(fila); fila = [];
    } else {
      campo += c;
    }
  }
  if (campo !== '' || fila.length) { fila.push(campo); filas.push(fila); }

  return filas.filter((f) => f.some((v) => String(v).trim() !== ''));
};

/** Decodifica como UTF-8 y, si hay caracteres rotos, como Windows-1252 (CSV guardado por Excel). */
export const decodificarTexto = (buffer) => {
  let texto = new TextDecoder('utf-8').decode(buffer);
  if (texto.includes('�')) {
    try { texto = new TextDecoder('windows-1252').decode(buffer); } catch { /* queda utf-8 */ }
  }
  return texto.replace(/^﻿/, '');
};

export const leerCsv = (texto) => {
  const sep = detectarSeparador(texto);
  return {
    filas: parsearFilas(texto, sep),
    separador: sep === '\t' ? 'tabulación' : `"${sep}"`,
  };
};
