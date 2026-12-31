import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { t } from '../public/js/modules/i18n.js';

const read = p => readFileSync(new URL('../public/' + p, import.meta.url), 'utf8');

test('toda clave usada por la interfaz existe en español e inglés', () => {
  const code = read('index.html') + read('js/editor-core.js');
  const keys = new Set([...code.matchAll(/['"]((?:header|footer|card|import|editor|toast)\.[\w.]*\w)['"]/g)].map(m => m[1]));
  for (const type of ['number', 'currency', 'percent', 'date']) keys.add('editor.format.tab_' + type);
  keys.delete('editor.format.tab_');
  assert.ok(keys.size > 50);
  for (const lang of ['es', 'en']) {
    globalThis.window = { __DATAB_LANG: lang };
    for (const key of keys) assert.notEqual(t(key), key, `${lang}: falta ${key}`);
  }
});
