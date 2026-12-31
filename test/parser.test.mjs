import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCSV, toCSV, decodeText } from '../public/js/modules/parser.js';

test('comilla suelta dentro de un campo es literal', () => {
  assert.deepEqual(parseCSV('a,b\n5" caño,x\nfila2,y\n').rows, [['5" caño', 'x'], ['fila2', 'y']]);
});

test('comilla sin cierre al inicio no se come el resto del archivo', () => {
  assert.deepEqual(parseCSV('a,b\n"abc,x\nfila2,y').rows, [['"abc', 'x'], ['fila2', 'y']]);
});

test('campos quoted con separador, salto de línea y comillas escapadas', () => {
  assert.deepEqual(parseCSV('a,b\n"x, y","l1\nl2 ""z"""').rows, [['x, y', 'l1\nl2 "z"']]);
});

test('filas más largas que el header no pierden celdas', () => {
  const csv = parseCSV('a,b\n1,2,3\n4,5,,,');
  assert.deepEqual(csv.headers, ['a', 'b', 'Col 3']);
  assert.deepEqual(csv.rows, [['1', '2', '3'], ['4', '5', '']]);
});

test('título arriba del header: conserva las columnas y detecta el separador', () => {
  const csv = parseCSV('Reporte\nfecha;clics\n1;2');
  assert.equal(csv.sep, ';');
  assert.deepEqual(csv.rows, [['fecha', 'clics'], ['1', '2']]);
});

test('ida y vuelta', () => {
  const csv = parseCSV('a,b\n"1,5",""""');
  assert.deepEqual(parseCSV(toCSV(csv.headers, csv.rows, csv.sep)).rows, csv.rows);
});

test('codificaciones: UTF-8, Windows-1252 y UTF-16', () => {
  const text = 'año;ñandú';
  assert.equal(decodeText(new TextEncoder().encode(text).buffer), text);
  assert.equal(decodeText(Uint8Array.from(Buffer.from(text, 'latin1')).buffer), text);
  assert.equal(decodeText(Uint8Array.from(Buffer.from('\ufeff' + text, 'utf16le')).buffer), text);
});
