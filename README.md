<div align="center">
  <img src="public/img/dbeditor-flow-banner.png" alt="DBEditor Flow" width="100%">
</div>

# DBEditor Flow

**Editor de CSV y XLSX**

![version](https://img.shields.io/badge/version-1.0.0-blue) ![license](https://img.shields.io/badge/license-AGPL--3.0-green) ![node](https://img.shields.io/badge/node-%3E%3D14-brightgreen)

**English version:** [README.en.md](README.en.md)

Editor standalone de archivos CSV, TSV y XLSX. Sin dependencias npm, sin build step — un servidor HTTP mínimo en Node.js sirve un frontend estático con módulos ES nativos. Extraído del editor integrado de DataB Flow.

---

## ¿Qué hace?

Cargás un archivo CSV, TSV o XLSX y lo editás directamente en una interfaz tipo planilla:

- Editá celdas con doble clic
- Eliminá, agregá, reordená, renombrá, dividí y uní columnas
- Limpiá valores: mayúsculas/minúsculas, espacios y HTML, buscar y reemplazar, agregar o quitar texto
- Dale formato a números, montos, porcentajes y fechas, con convención argentina (`1.234,50`)
- Vista previa antes de aplicar, y deshacer / rehacer (hasta 30 pasos)
- Exportá a CSV o TSV; tu archivo original no se modifica
- Aviso antes de perder cambios sin descargar
- Interfaz bilingüe (**español / inglés**) y con **tema claro y oscuro**

---

## Antes de empezar: instalar Node.js

DBEditor Flow necesita **Node.js v14 o superior**. Si ya lo tenés instalado, podés saltar este paso.

### Mac

1. Abrí el navegador y entrá a **https://nodejs.org**
2. Hacé clic en el botón verde **"LTS"** (versión recomendada)
3. Se descarga un archivo `.pkg` — hacé doble clic y seguí el instalador
4. Para verificar, abrí la app **Terminal** (`⌘ + Espacio`, escribí "Terminal") y ejecutá:
   ```bash
   node --version
   ```
   Tiene que aparecer algo como `v22.0.0` o superior.

### Windows

1. Abrí el navegador y entrá a **https://nodejs.org**
2. Hacé clic en el botón verde **"LTS"** (versión recomendada)
3. Se descarga un archivo `.msi` — hacé doble clic y seguí el instalador (dejá todas las opciones por defecto)
4. Para verificar, abrí el **Símbolo del sistema** (buscá "cmd" en el menú Inicio) y ejecutá:
   ```
   node --version
   ```
   Tiene que aparecer algo como `v22.0.0` o superior.

### Linux (Ubuntu / Debian)

Abrí una terminal y ejecutá:

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Para otras distros (Fedora, Arch, etc.), seguí las instrucciones en **https://nodejs.org/en/download/package-manager**

---

## Descargar DBEditor Flow

### Opción A — ZIP (más fácil, sin instalar nada extra)

1. Entrá a la página del proyecto en GitHub
2. Hacé clic en el botón verde **"Code"**
3. Seleccioná **"Download ZIP"**
4. Descomprimí el archivo en la carpeta que prefieras (ej: `Documentos/dbeditor-flow`)

### Opción B — git clone

```bash
git clone https://github.com/mdmarein/dbeditor-flow.git
cd dbeditor-flow
```

---

## Cómo correr la aplicación

Hay dos formas de iniciar DBEditor Flow: desde la terminal o como una app con ícono en el escritorio.

---

### Opción 1 — Desde la terminal

#### Mac / Linux

Abrí una terminal en la carpeta del proyecto y escribí:

```bash
node server.js
```

#### Windows

Abrí el Símbolo del sistema en la carpeta del proyecto y escribí:

```
node server.js
```

También podés usar `bash start.sh` (Mac/Linux) o `start.bat` (Windows), que además verifican que Node.js esté instalado.

---

### Opción 2 — Instalar como app con ícono (recomendado)

Podés crear un acceso directo con ícono en tu escritorio para abrir DBEditor Flow con doble clic, sin necesidad de usar la terminal.

#### Mac — Crear "DBEditor Flow.app"

1. Abrí una terminal en la carpeta del proyecto
2. Ejecutá:
   ```bash
   bash tools/make-mac-app.sh
   ```
3. Se crea **"DBEditor Flow.app"** en tu escritorio
4. **Primera vez:** clic derecho sobre el ícono → **Abrir** (macOS pide confirmación una sola vez)
5. **Las siguientes veces:** doble clic normal

> El app inicia el servidor automáticamente y abre el navegador en `http://localhost:3100`.  
> Si el servidor ya está corriendo, lo reinicia. Si movés la carpeta del proyecto o actualizás desde una versión anterior, volvé a ejecutar el script.

#### Windows — Crear acceso directo

1. Abrí la carpeta del proyecto en el Explorador de archivos
2. Entrá a la carpeta `tools`
3. Hacé doble clic en **`make-win-shortcut.bat`**
4. Se crea **"DBEditor Flow"** en tu escritorio
5. Doble clic en el ícono para iniciar la app

> Si aparece un error de permisos, clic derecho → **Ejecutar como administrador**.

El acceso directo reutiliza el servidor si ya está corriendo. Después de actualizar la app, cerrá `node.exe` desde el Administrador de tareas (o reiniciá la PC).
#### Linux — Crear el acceso con ícono

1. Abrí una terminal en la carpeta del proyecto
2. Ejecutá (sin `sudo`):
   ```bash
   bash tools/make-linux-launcher.sh
   ```
3. **"DBEditor Flow"** queda en el menú de aplicaciones y en tu escritorio
4. **Primera vez desde el escritorio:** si no abre, clic derecho sobre el ícono → **Permitir ejecutar** (el nombre de la opción cambia según el escritorio). Algunas versiones de GNOME no muestran íconos en el escritorio: usá el menú de aplicaciones

> El ícono inicia el servidor y abre el navegador en `http://localhost:3100`.  
> Si ya lo había iniciado el ícono, lo reinicia; si lo abriste a mano desde la terminal, usa ese. Si movés la carpeta del proyecto o cambiás de versión de Node.js, volvé a ejecutar el script.

Para cerrar el servidor iniciado con el ícono:

```bash
kill $(cat ~/.local/share/dbeditor-flow/server.pid)
```

Para desinstalar:

```bash
bash tools/make-linux-launcher.sh --uninstall
```

---

### Abrir la aplicación en el navegador

Si usás la opción terminal, con el servidor corriendo abrí tu navegador y entrá a:

```
http://localhost:3100
```

Si usás el ícono instalado, el navegador se abre automáticamente.

Para cerrar el servidor desde la terminal: presioná `Ctrl + C`. Si lo abriste con el ícono en Mac:

```bash
kill $(lsof -i :3100 -sTCP:LISTEN -t)
```

**Cambiar puerto (opcional):**
```bash
PORT=8080 node server.js          # Mac / Linux
set PORT=8080 && node server.js   # Windows
```

---

## Guía de uso

### Importar archivo

Arrastrá tu archivo CSV, TSV o XLSX a la pantalla (o hacé clic para buscarlo). La app detecta automáticamente:
- El separador (coma `,`, punto y coma `;` o tabulación `\t`) — para CSV/TSV
- La codificación (UTF-8, UTF-16 o Windows-1252) — para CSV/TSV

La primera fila con datos se usa como encabezado y las filas vacías se ignoran. Si una fila tiene más celdas que el encabezado, se agregan columnas (`Col N`) para no perder datos.

Para archivos **XLSX**: se lee la primera hoja del libro. Las fórmulas muestran el valor guardado. Las fechas aparecen como número serial de Excel y la herramienta de formato no las convierte. Requiere Chrome 103+, Firefox 113+ o Safari 16.4+.

### Editar

La tabla aparece paginada (4, 8, 16, 32, 64 o todas las filas). Editá una celda con doble clic: `Enter` guarda, `Esc` cancela y `Tab` pasa a la siguiente.

Para las herramientas del sidebar, tildá la columna en el encabezado y elegí la herramienta:

| Herramienta | Columnas | Qué hace |
|-------------|----------|----------|
| **Eliminar** | Una o varias | Las quita; quedan tachadas en rojo a modo de referencia y no se exportan |
| **Agregar** | — | Inserta una columna vacía al principio |
| **Reordenar** | Todas | Arrastrando o con las flechas |
| **Renombrar** | Una | Cambia el encabezado |
| **Split** | Una | Divide por espacio, salto de línea, coma, punto y coma o un delimitador propio, en tantas columnas como haga falta |
| **Merge** | Dos o más | Las une en una columna nueva al principio, con el separador que elijas; puede saltear vacías y eliminar las originales |
| **Formato** | Una | Número, moneda, porcentaje o fecha, con patrones predefinidos o propios |
| **Case** | Una | Siete conversiones de mayúsculas y minúsculas |
| **Espacios** | Una | Espacios sobrantes o todos, saltos de línea, entidades y etiquetas HTML, delimitadores y caracteres no imprimibles |
| **Quitar por posición** | Una | Por rango, primeros/últimos N caracteres, o antes/después de un texto |
| **Agregar texto** | Una | Al inicio, al final o cada N caracteres |
| **Reemplazar** | Una | Busca un texto exacto (distingue mayúsculas) y lo reemplaza |

**Formato** solo convierte las celdas que enteras son un número o una fecha válida (`dd/mm/aaaa`, `dd/mm/aa` o `aaaa-mm-dd`); el resto queda como está. Un valor ambiguo como `1.234` se interpreta en formato argentino (mil doscientos treinta y cuatro).

Las columnas agregadas se marcan en naranja y las celdas editadas a mano, en negrita.

### Deshacer / rehacer

Botones **Deshacer** y **Rehacer** sobre la tabla, hasta 30 pasos.

### Exportar

Botón de descarga (**Guardar como CSV**). Genera `nombre_AAAAMMDDHHMM.csv` en UTF-8 con BOM (para que Excel muestre bien los acentos) y conserva el separador original; los TSV salen como `.tsv`. En Chrome y Edge podés elegir dónde guardarlo; en otros navegadores va a Descargas.

Si hay cambios sin descargar, la app pide confirmación antes de cerrar el archivo o recargar la página.

---

## Idioma y tema

- **Idioma**: botón `EN`/`ES` en el header. El idioma cambia al instante sin recargar la página ni perder el archivo abierto.
- **Tema**: botón de sol/luna en el header, oscuro por defecto. No recarga la página.

Ambas preferencias se guardan en `localStorage` y persisten entre sesiones.

---

## API

| Ruta | Método | Descripción |
|------|--------|-------------|
| `/api/prep-formats` | GET | Devuelve presets de formato (número, moneda, porcentaje, fecha) |
| `/api/prep-formats` | POST | Guarda/actualiza los presets |
| `/api/health` | GET | Health check |

El `POST` exige `Content-Type: application/json`. El servidor escucha solo en `127.0.0.1`.

Cualquier ruta no reconocida sirve estáticos desde `public/` con fallback a `index.html`.

---

## Estructura del proyecto

```
dbeditor-flow/
├── server.js                     Servidor HTTP (sin deps), 3 endpoints REST + estáticos
├── start.sh / start.bat          Arranque manual (Mac/Linux · Windows)
├── tools/
│   ├── make-mac-app.sh           Genera DBEditor Flow.app para el Desktop (macOS)
│   ├── make-linux-launcher.sh    Instala el acceso en el menú y el escritorio (Linux)
│   ├── make-win-shortcut.bat     Genera acceso directo para el Desktop (Windows)
│   ├── launch-windows.vbs        Lanzador silencioso (usado por el acceso directo de Windows)
│   └── icons/                    AppIcon.icns · dbeditor-flow.ico · dbeditor-flow_icon.png
├── test/                         Pruebas de parser, formatos y traducciones (npm test, Node 18+)
├── data/
│   └── prep-formats.json         Tus presets de formato (se crea solo, fuera de git)
└── public/
    ├── index.html                 Shell: pantalla de import + editor
    ├── css/styles.css
    ├── img/                       Favicons (16/32/192/512 + .ico) · logo · ícono
    └── js/
        ├── editor-core.js         Lógica de la UI: tabla, sidebar, herramientas, edición inline
        └── modules/
            ├── parser.js           Parser/serializer CSV (RFC 4180), auto-detección de separador
            ├── xlsx-parser.js      Parser XLSX sin dependencias (ZIP + DecompressionStream nativo)
            ├── prep.js             Transformaciones puras de columnas (split, merge, formato, etc.)
            ├── i18n.js             Diccionario ES/EN
            └── utils.js            Escapado HTML y avisos (toast)
```

---

## Arquitectura

### ¿Qué es?

Un editor standalone de archivos CSV, TSV y XLSX. Corre localmente en el navegador (`localhost:3100`), con backend Node.js y frontend en JavaScript vanilla. Sin dependencias npm. Tus datos no salen de tu computadora (lo único que se pide a internet son las tipografías de Google Fonts) — el servidor solo sirve archivos estáticos y guarda presets de formato; toda la edición ocurre en el cliente.

### Tech Stack

| Capa | Tecnología |
|------|-----------|
| **Backend** | Node.js puro (sin Express), CommonJS, 0 dependencias externas, 3 endpoints REST |
| **Frontend** | JavaScript ES6 modules + Vanilla JS, CSS3 con variables para temas claro/oscuro |
| **XLSX** | Parser ZIP + XML nativo (`DecompressionStream` + `DOMParser`) — sin librerías externas |
| **Undo/Redo** | Historial en memoria de versiones inmutables del CSV (hasta 30 pasos) |
| **Storage** | `data/prep-formats.json` para presets, `localStorage` para preferencias de UI |

### Flujo de datos

```
CSV/TSV/XLSX → Parsing client-side → Tabla paginada
    → Herramientas de edición (sidebar) → Transformaciones puras en prep.js
    → Undo/Redo (versiones en memoria)
    → Export CSV
```

### Decisiones de arquitectura clave

- **Zero deps** — sin `npm install`, fácil de deployar en cualquier entorno con Node.js
- **Todo client-side** — parsing, edición y export ocurren en el browser; el servidor solo sirve archivos estáticos y persiste presets de formato
- **XLSX sin librerías** — el parser XLSX descomprime el `.xlsx` (que es un ZIP) usando `DecompressionStream` nativo del browser; requiere Chrome 103+, Firefox 113+ o Safari 16.4+
- **Transformaciones puras** — cada operación es una función `(csv) => newCsv` en `prep.js`, nunca muta el estado en su lugar; facilita undo/redo guardando referencias
- **Keys de localStorage heredadas** — `datab-lang`, `datab-theme`, `editor_*` son herencia de DataB Flow, mantenidas por compatibilidad

---

## Licencia

GNU Affero General Public License v3.0 — ver [LICENSE.md](LICENSE.md).

---

*DBEditor Flow · Editor de CSV y XLSX · © 2026 mdmarein · GNU AGPLv3*
