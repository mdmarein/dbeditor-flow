/**
 * i18n.js — Internacionalización ES / EN
 * DBEditor Flow · © 2026 mdmarein · GNU AGPLv3
 *
 * window.__DATAB_LANG lo setea el inline <script> de index.html y el botón de idioma.
 */

const DICT = {
  es: {
    // ── Encabezado ────────────────────────────────────────────
    'header.theme_dark':    'Cambiar a modo claro',
    'header.theme_light':   'Cambiar a modo oscuro',
    'header.lang_title':    'Switch to English',
    'header.tagline':       'Editor de CSV y XLSX',
    'footer.tagline':       'Editor de CSV y XLSX',

    // ── Tarjetas de configuración ─────────────────────────────
    'card.import':          'A — Importar Archivo',

    // ── Paso 1: importar ──────────────────────────────────────
    'import.drag':          'Arrastrá el archivo CSV, TSV o XLSX aquí',
    'import.click_pre':     'o ',
    'import.click':         'hacé clic para seleccionar',

    // ── Toasts ────────────────────────────────────────────────
    'toast.csv_only':             'Solo se aceptan archivos .csv, .tsv o .xlsx',
    'toast.read_error':           'No se pudo leer el archivo',

    // ── Editor CSV ────────────────────────────────────────────
    'editor.confirm_discard':  'Hay cambios sin descargar. ¿Cerrar el archivo y descartarlos?',
    'editor.undo':             'Deshacer',
    'editor.undo_title':       'Deshacer última operación',
    'editor.redo':             'Rehacer',
    'editor.redo_title':       'Rehacer última operación',
    'editor.rows_total':       (n) => `${n} filas`,
    'editor.page_of':          (p, t) => `Pág ${p} / ${t}`,
    'editor.saveas_title':     'Guardar como CSV',
    'editor.sample_lbl':       'Muestra:',

    'editor.tool.split':       'Split',
    'editor.tool.delete':      'Eliminar',
    'editor.tool.add_col':     'Agregar',
    'editor.add_col.name_label': 'Nombre',
    'editor.add_col.name_ph':  'Nombre de la columna',
    'editor.add_col.apply':    'Aplicar',
    'editor.reorder.apply':    'Aplicar',
    'toast.editor_col_added':  '✓ Columna agregada',
    'editor.tool.reorder':     'Reordenar',
    'editor.tool.rename':      'Renombrar',
    'editor.tool.format':      'Formato',
    'editor.tool.spaces':      'Espacios',
    'editor.tool.remove_pos':  'Quitar por posición',
    'editor.tool.case':        'Case',
    'editor.tool.add_text':    'Agregar texto',
    'editor.tool.replace':     'Reemplazar',

    'editor.split.val_label':    'Valor',
    'editor.split.opt_space':    'Space',
    'editor.split.opt_linebreak':'Line Break',
    'editor.split.opt_comma':    'Comma',
    'editor.split.opt_semicolon':'Semicolon',
    'editor.split.opt_custom':   'Custom',
    'editor.split.custom_saved': 'Librería:',
    'editor.split.preview':      'Vista previa del split',
    'editor.split.apply':        'Aplicar',
    'editor.split.one_col':      'Seleccioná 1 columna',

    'editor.tool.merge':         'Merge',
    'editor.merge.need_cols':    'Seleccioná 2 o más columnas',
    'editor.merge.sep_label':    'Valor',
    'editor.merge.preview':      'Vista previa del merge',
    'editor.merge.sep_ph':       'ej: ", "  ó  "; "  ó  "/"  ó  " "',
    'editor.merge.skip_empty':   'Saltear celdas vacías',
    'editor.merge.del_sources':  'Eliminar columnas originales',
    'editor.merge.col_name':     'Nombre de columna',
    'editor.merge.apply':        'Aplicar',
    'editor.merge.sep_presets':  'Librería:',
    'toast.editor_merged':       '✓ Columnas unidas',

    'editor.delete.col_prefix':  'Columna:',
    'editor.delete.confirm':     'Aplicar',
    'editor.delete.none':        'Seleccioná 1 columna',

    'editor.rename.label':       'Nuevo nombre:',
    'editor.rename.apply':       'Aplicar',
    'editor.rename.ph':          'Nuevo nombre de columna',

    'editor.format.tab_text':     'Texto',
    'editor.format.tab_number':   '#',
    'editor.format.tab_currency': '$',
    'editor.format.tab_percent':  '%',
    'editor.format.tab_date':     'Fecha',
    'editor.format.apply':        'Aplicar',
    'editor.format.preview':      'Vista previa',

    'editor.spaces.leading':     'Quitar espacios al inicio y final',
    'editor.spaces.between':     'Reducir espacios entre palabras a 1',
    'editor.spaces.all':         'Quitar todos los espacios',
    'editor.spaces.linebreaks':  'Quitar saltos de línea',
    'editor.spaces.html_ent':    'Quitar entidades HTML',
    'editor.spaces.html_tags':   'Quitar etiquetas HTML',
    'editor.spaces.delimiters':  'Quitar todos los delimitadores',
    'editor.spaces.nonprint':    'Quitar caracteres no imprimibles',
    'editor.spaces.apply':       'Aplicar',

    'editor.rempos.from_to':     'Desde / Hasta posición',
    'editor.rempos.first_last':  'Primeros / Últimos N caracteres',
    'editor.rempos.before_after':'Antes / Después de texto',
    'editor.rempos.from':        'Desde',
    'editor.rempos.to':          'Hasta',
    'editor.rempos.first':       'Primeros',
    'editor.rempos.last':        'Últimos',
    'editor.rempos.before':      'Antes de',
    'editor.rempos.after':       'Después de',
    'editor.rempos.match_case':  'Distinguir mayúsculas',
    'editor.rempos.text_ph':     'Texto de referencia',
    'editor.rempos.apply':       'Aplicar',

    'editor.case.val_label':     'Conversión',
    'editor.case.sentence':      'Sentence case',
    'editor.case.capitalize':    'Capitalize Each Word',
    'editor.case.lower':         'lower case',
    'editor.case.lower_cap':     'lower & Capitalize',
    'editor.case.lower_cap_w':   'lower & Capitalize Words',
    'editor.case.upper':         'UPPER CASE',
    'editor.case.toggle':        'tOGGLE tEXT',
    'editor.case.apply':         'Aplicar',

    'editor.add.text_ph':        'Texto a agregar',
    'editor.add.start':          'Inicio',
    'editor.add.end':            'Final',
    'editor.add.between':        'Entre',
    'editor.add.skip_empty':     'Saltear celdas vacías',
    'editor.add.apply':          'Aplicar',

    'editor.replace.find_ph':    'Buscar',
    'editor.replace.replace_ph': 'Reemplazar por',
    'editor.replace.apply':      'Aplicar',

    'toast.editor_split_ok':    (n) => `Split aplicado — ${n} columna${n !== 1 ? 's' : ''} nueva${n !== 1 ? 's' : ''}`,
    'toast.editor_deleted':     (n) => `${n} columna${n !== 1 ? 's' : ''} eliminada${n !== 1 ? 's' : ''}`,
    'toast.editor_op_ok':       '✓ Operación aplicada',
    'toast.editor_undo_ok':     '↩ Operación deshecha',
    'toast.editor_undo_empty':  'Sin operaciones para deshacer',
    'toast.editor_redo_ok':     '↪ Operación rehecha',
    'toast.editor_redo_empty':  'Sin operaciones para rehacer',
    'toast.editor_saved':       '✓ CSV guardado',
    'toast.editor_save_error':  'Error al guardar el archivo',
  },

  en: {
    // ── Header ────────────────────────────────────────────────
    'header.theme_dark':    'Switch to light mode',
    'header.theme_light':   'Switch to dark mode',
    'header.lang_title':    'Cambiar a Español',
    'header.tagline':       'CSV & XLSX Editor',
    'footer.tagline':       'CSV & XLSX Editor',

    // ── Setup cards ───────────────────────────────────────────
    'card.import':          'A — Import File',

    // ── Step 1: import ────────────────────────────────────────
    'import.drag':          'Drag your CSV, TSV or XLSX file here',
    'import.click_pre':     'or ',
    'import.click':         'click to select',

    // ── Toasts ───────────────────────────────────────────────
    'toast.csv_only':             'Only .csv, .tsv or .xlsx files are accepted',
    'toast.read_error':           'Could not read the file',

    // ── CSV Editor ────────────────────────────────────────────
    'editor.confirm_discard':  'There are changes you have not downloaded. Close the file and discard them?',
    'editor.undo':             'Undo',
    'editor.undo_title':       'Undo last operation',
    'editor.redo':             'Redo',
    'editor.redo_title':       'Redo last operation',
    'editor.rows_total':       (n) => `${n} rows`,
    'editor.page_of':          (p, t) => `Page ${p} / ${t}`,
    'editor.saveas_title':     'Save as CSV',
    'editor.sample_lbl':       'Sample:',

    'editor.tool.split':       'Split',
    'editor.tool.delete':      'Delete',
    'editor.tool.add_col':     'Add',
    'editor.add_col.name_label': 'Name',
    'editor.add_col.name_ph':  'Column name',
    'editor.add_col.apply':    'Apply',
    'editor.reorder.apply':    'Apply',
    'toast.editor_col_added':  '✓ Column added',
    'editor.tool.reorder':     'Reorder',
    'editor.tool.rename':      'Rename',
    'editor.tool.format':      'Format',
    'editor.tool.spaces':      'Spaces',
    'editor.tool.remove_pos':  'Remove by position',
    'editor.tool.case':        'Case',
    'editor.tool.add_text':    'Add text',
    'editor.tool.replace':     'Replace',

    'editor.split.val_label':    'Value',
    'editor.split.opt_space':    'Space',
    'editor.split.opt_linebreak':'Line Break',
    'editor.split.opt_comma':    'Comma',
    'editor.split.opt_semicolon':'Semicolon',
    'editor.split.opt_custom':   'Custom',
    'editor.split.custom_saved': 'Library:',
    'editor.split.preview':      'Split preview',
    'editor.split.apply':        'Apply',
    'editor.split.one_col':      'Select 1 column',

    'editor.tool.merge':         'Merge',
    'editor.merge.need_cols':    'Select 2 or more columns',
    'editor.merge.sep_label':    'Value',
    'editor.merge.preview':      'Merge preview',
    'editor.merge.sep_ph':       'e.g. ", "  or  "; "  or  "/"  or  " "',
    'editor.merge.skip_empty':   'Skip empty cells',
    'editor.merge.del_sources':  'Delete original columns',
    'editor.merge.col_name':     'Column name',
    'editor.merge.apply':        'Apply',
    'editor.merge.sep_presets':  'Library:',
    'toast.editor_merged':       '✓ Columns merged',

    'editor.delete.col_prefix':  'Column:',
    'editor.delete.confirm':     'Apply',
    'editor.delete.none':        'Select 1 column',

    'editor.rename.label':       'New name:',
    'editor.rename.apply':       'Apply',
    'editor.rename.ph':          'New column name',

    'editor.format.tab_text':     'Text',
    'editor.format.tab_number':   '#',
    'editor.format.tab_currency': '$',
    'editor.format.tab_percent':  '%',
    'editor.format.tab_date':     'Date',
    'editor.format.apply':        'Apply',
    'editor.format.preview':      'Preview',

    'editor.spaces.leading':     'Remove leading and trailing spaces',
    'editor.spaces.between':     'Remove spaces between words to one',
    'editor.spaces.all':         'Remove all spaces',
    'editor.spaces.linebreaks':  'Remove line breaks',
    'editor.spaces.html_ent':    'Remove HTML entities',
    'editor.spaces.html_tags':   'Remove HTML tags',
    'editor.spaces.delimiters':  'Remove all delimiters',
    'editor.spaces.nonprint':    'Remove non-printing characters',
    'editor.spaces.apply':       'Apply',

    'editor.rempos.from_to':     'From / To position',
    'editor.rempos.first_last':  'First / Last N characters',
    'editor.rempos.before_after':'Before / After text',
    'editor.rempos.from':        'From',
    'editor.rempos.to':          'To',
    'editor.rempos.first':       'First',
    'editor.rempos.last':        'Last',
    'editor.rempos.before':      'Before',
    'editor.rempos.after':       'After',
    'editor.rempos.match_case':  'Match case',
    'editor.rempos.text_ph':     'Reference text',
    'editor.rempos.apply':       'Apply',

    'editor.case.val_label':     'Conversion',
    'editor.case.sentence':      'Sentence case',
    'editor.case.capitalize':    'Capitalize Each Word',
    'editor.case.lower':         'lower case',
    'editor.case.lower_cap':     'lower & Capitalize',
    'editor.case.lower_cap_w':   'lower & Capitalize Words',
    'editor.case.upper':         'UPPER CASE',
    'editor.case.toggle':        'tOGGLE tEXT',
    'editor.case.apply':         'Apply',

    'editor.add.text_ph':        'Text to add',
    'editor.add.start':          'Start',
    'editor.add.end':            'End',
    'editor.add.between':        'Between',
    'editor.add.skip_empty':     'Skip empty cells',
    'editor.add.apply':          'Apply',

    'editor.replace.find_ph':    'Find',
    'editor.replace.replace_ph': 'Replace with',
    'editor.replace.apply':      'Apply',

    'toast.editor_split_ok':    (n) => `Split applied — ${n} new column${n !== 1 ? 's' : ''}`,
    'toast.editor_deleted':     (n) => `${n} column${n !== 1 ? 's' : ''} deleted`,
    'toast.editor_op_ok':       '✓ Operation applied',
    'toast.editor_undo_ok':     '↩ Operation undone',
    'toast.editor_undo_empty':  'Nothing to undo',
    'toast.editor_redo_ok':     '↪ Operation redone',
    'toast.editor_redo_empty':  'Nothing to redo',
    'toast.editor_saved':       '✓ CSV saved',
    'toast.editor_save_error':  'Error saving file',
  },
};

/**
 * Obtiene la traducción de una clave. Si la traducción es una función,
 * la llama con los argumentos adicionales.
 * @param {string} key
 * @param {...any} args
 */
export function t(key, ...args) {
  const lang = (typeof window !== 'undefined' ? window.__DATAB_LANG : null) || 'es';
  const val = DICT[lang]?.[key] ?? DICT.es?.[key] ?? key;
  return typeof val === 'function' ? val(...args) : val;
}

/**
 * Aplica traducciones a elementos del DOM marcados con data-i18n.
 * Llamar desde DOMContentLoaded en main.js.
 */
export function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (val !== key) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    const val = t(key);
    if (val !== key) el.innerHTML = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const val = t(key);
    if (val !== key) el.placeholder = val;
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.dataset.i18nTitle;
    const val = t(key);
    if (val !== key) el.title = val;
  });
  document.querySelectorAll('[data-i18n-opt]').forEach(el => {
    const key = el.dataset.i18nOpt;
    const val = t(key);
    if (val !== key) el.textContent = val;
  });
}
