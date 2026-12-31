import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatSample } from '../public/js/modules/prep.js';

const cases = (type, pattern, list) => () => {
  for (const [input, expected] of list)
    assert.equal(formatSample(input, type, pattern), expected, `${type} ${pattern} <- ${input}`);
};

test('número: formatos argentino, inglés y negativos', cases('number', '0.000,00', [
  ['1234.5', '1.234,50'], ['1.234', '1.234,00'], ['1.234,5', '1.234,50'],
  ['1,234.5', '1.234,50'], ['0.125', '0,13'], ['-5', '-5,00'],
]));

test('número: relleno con ceros conserva el signo', cases('number', '0000', [
  ['-5', '-0005'], ['7', '0007'],
]));

test('número: lo que no es un número queda intacto', cases('number', '0000', [
  ['12 cuotas', '12 cuotas'], ['15/03/2024', '15/03/2024'], ['$100', '$100'],
  ['50%', '50%'], ['1234567890123456789', '1234567890123456789'], ['', ''],
]));

test('moneda y porcentaje', () => {
  cases('currency', '$0.000,00', [['$ 1.500', '$1.500,00'], ['-20', '-$20,00'], ['USD 10', 'USD 10']])();
  cases('percent', '0000,00%', [['12,5%', '12,50%'], ['abc', 'abc']])();
});

test('fecha: convierte solo fechas válidas', cases('date', 'dd/mm/yyyy', [
  ['2026-09-01', '01/09/2026'], ['1/9/26', '01/09/2026'], ['01.09.2026', '01/09/2026'],
  ['2026-09-01T10:30:00', '01/09/2026'], ['45000', '45000'], ['Juan 1', 'Juan 1'],
  ['45/13/2024', '45/13/2024'], ['31/02/2026', '31/02/2026'],
]));
