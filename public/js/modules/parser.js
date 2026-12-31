/**
 * parser.js — Parser y serializer CSV (RFC 4180)
 * Soporta: \n dentro de campos quoted, separador auto-detectado (, o ;)
 * DataB Flow · Cleaning | Transformation | Governance · © 2026 mdmarein · GNU AGPLv3
 */

/**
 * Parsear texto CSV a { headers, rows }
 * Maneja campos con saltos de línea internos (RFC 4180 compliant)
 */
export function parseCSV(text, startRow = 0) {
  const raw = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // Auto-detectar separador: tab (TSV) > punto y coma > coma.
  // Se mira la primera línea que tenga alguno, ignorando lo que va entre comillas (salta títulos).
  const probe = raw.split('\n')
    .map(l => l.replace(/"[^"]*"/g, ''))
    .find(l => /[\t;,]/.test(l)) || '';
  const tabs   = (probe.match(/\t/g) || []).length;
  const semis  = (probe.match(/;/g)  || []).length;
  const commas = (probe.match(/,/g)  || []).length;
  const sep = tabs > 0 && tabs >= semis && tabs >= commas ? '\t'
            : semis > commas ? ';' : ',';

  // Autómata de estados RFC 4180
  const rows = [];
  let row  = [];
  let cell = '';
  let inQ  = false;
  let open = null;   // dónde se abrió la comilla actual, para volver si nunca cierra
  let i    = 0;

  while (i < raw.length || inQ) {
    if (i >= raw.length) {
      // Comilla sin cierre: es un carácter literal, no el inicio de un campo quoted
      i = open.index + 1; cell = open.cell + '"'; inQ = false;
      continue;
    }
    const ch = raw[i];
    if (inQ) {
      if (ch === '"') {
        if (raw[i + 1] === '"') { cell += '"'; i += 2; } // "" → literal "
        else                    { inQ = false; i++;     } // cierre
      } else {
        cell += ch; i++; // incluye \n internos
      }
    } else {
      // Solo abre campo quoted al principio de la celda: en '5" caño' es literal
      if      (ch === '"' && !cell.trim()) { open = { index: i, cell }; inQ = true; i++; }
      else if (ch === sep)  { row.push(cell); cell = ''; i++; }
      else if (ch === '\n') { row.push(cell); cell = ''; rows.push(row); row = []; i++; }
      else                  { cell += ch; i++; }
    }
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }

  const nonempty = rows.filter(r => r.some(c => c.trim()));
  if (!nonempty.length) return { headers: [], rows: [], sep };

  const headerIdx = Math.min(Math.max(0, startRow), nonempty.length - 1);
  const header    = nonempty[headerIdx];
  const body      = nonempty.slice(headerIdx + 1);

  // Ninguna celda con datos se descarta: si una fila es más larga que el header, se agregan columnas
  const ncols = body.reduce((max, r) => {
    let last = r.length;
    while (last > max && !r[last - 1].trim()) last--;
    return Math.max(max, last);
  }, header.length);

  const headers = Array.from({ length: ncols }, (_, c) => header[c] ?? `Col ${c + 1}`);
  const dataRows = body.map(r => Array.from({ length: ncols }, (_, c) => r[c] ?? ''));

  return { headers, rows: dataRows, sep };
}

/**
 * Decodificar los bytes de un CSV/TSV: UTF-16 con BOM, UTF-8 o, si no es UTF-8 válido, Windows-1252
 */
export function decodeText(buffer) {
  const [b0, b1] = new Uint8Array(buffer);
  if (b0 === 0xFF && b1 === 0xFE) return new TextDecoder('utf-16le').decode(buffer);
  if (b0 === 0xFE && b1 === 0xFF) return new TextDecoder('utf-16be').decode(buffer);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buffer);
  } catch {
    return new TextDecoder('windows-1252').decode(buffer);
  }
}

/**
 * Serializar { headers, rows } a string CSV
 */
export function toCSV(headers, rows, sep = ',') {
  const escapeCell = v => {
    const s = String(v ?? '');
    const needsQuote = s.includes(sep) || s.includes('"') || s.includes('\n') || s.includes('\r') || s.startsWith('+');
    return needsQuote ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  return [headers, ...rows].map(row => row.map(escapeCell).join(sep)).join('\n');
}

/**
 * Generar un hash simple del esquema (lista de columnas)
 * Usado para recordar preferencias de duplicados por esquema
 */
export function schemaHash(headers) {
  const str = headers.map(h => h.trim().toLowerCase()).join('|');
  // FNV-1a 32-bit: mejor distribución que djb2 para strings cortas con mismo prefijo
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = (hash * 0x01000193) >>> 0;
  }
  return hash.toString(36);
}

/**
 * Detectar columnas que parecen IDs auto-incrementales
 */
export function detectIdColumns(headers, rows) {
  const idCols = new Set();
  headers.forEach((h, i) => {
    const name = h.trim().toLowerCase();
    if (/^id$/i.test(name) || /_id$/i.test(name)) { idCols.add(i); return; }
    if (rows.length < 2) return;
    const vals = rows.map(r => (r[i] || '').trim());
    const hasValues  = vals.filter(v => v).length;
    const allNumeric = vals.every(v => !v || /^\d+$/.test(v));
    const allUnique  = new Set(vals.filter(v => v)).size === hasValues;
    if (allNumeric && allUnique && hasValues > rows.length * 0.85) idCols.add(i);
  });
  return idCols;
}
