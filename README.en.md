<div align="center">
  <img src="public/img/dbeditor-flow-banner.png" alt="DBEditor Flow" width="100%">
</div>

# DBEditor Flow

**CSV & XLSX Editor**

![version](https://img.shields.io/badge/version-1.0.0-blue) ![license](https://img.shields.io/badge/license-AGPL--3.0-green) ![node](https://img.shields.io/badge/node-%3E%3D14-brightgreen)

**Versión en español:** [README.md](README.md)

A standalone editor for CSV, TSV and XLSX files. No npm dependencies, no build step — a minimal Node.js HTTP server serves a static frontend with native ES modules. Extracted from the integrated editor in DataB Flow.

---

## What it does

Load a CSV, TSV or XLSX file and edit it directly in a spreadsheet-style interface:

- Edit cells with a double-click
- Delete, add, reorder, rename, split and merge columns
- Clean values: case, spaces and HTML, find & replace, add or remove text
- Format numbers, amounts, percentages and dates, using the Argentine convention (`1.234,50`)
- Preview before applying, and undo / redo (up to 30 steps)
- Export to CSV or TSV; your original file is never modified
- Warns you before losing changes you have not downloaded
- Bilingual interface (**Spanish / English**) with **dark and light theme**

---

## Before you start: install Node.js

DBEditor Flow requires **Node.js v14 or higher**. If you already have it installed, skip this step.

### Mac

1. Open your browser and go to **https://nodejs.org**
2. Click the green **"LTS"** button (recommended version)
3. A `.pkg` file downloads — double-click it and follow the installer
4. To verify, open the **Terminal** app (`⌘ + Space`, type "Terminal") and run:
   ```bash
   node --version
   ```
   You should see something like `v22.0.0` or higher.

### Windows

1. Open your browser and go to **https://nodejs.org**
2. Click the green **"LTS"** button (recommended version)
3. A `.msi` file downloads — double-click it and follow the installer (keep all default options)
4. To verify, open **Command Prompt** (search "cmd" in the Start menu) and run:
   ```
   node --version
   ```
   You should see something like `v22.0.0` or higher.

### Linux (Ubuntu / Debian)

Open a terminal and run:

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

For other distros (Fedora, Arch, etc.), follow the instructions at **https://nodejs.org/en/download/package-manager**

---

## Downloading DBEditor Flow

### Option A — ZIP (easiest, no extra installs)

1. Go to the project's GitHub page
2. Click the green **"Code"** button
3. Select **"Download ZIP"**
4. Unzip the file into the folder of your choice (e.g. `Documents/dbeditor-flow`)

### Option B — git clone

```bash
git clone https://github.com/mdmarein/dbeditor-flow.git
cd dbeditor-flow
```

---

## Running the application

There are two ways to start DBEditor Flow: from the terminal, or as a desktop app with an icon.

---

### Option 1 — From the terminal

#### Mac / Linux

Open a terminal in the project folder and run:

```bash
node server.js
```

#### Windows

Open Command Prompt in the project folder and run:

```
node server.js
```

You can also use `bash start.sh` (Mac/Linux) or `start.bat` (Windows), which also check that Node.js is installed.

---

### Option 2 — Install as an app with an icon (recommended)

You can create a desktop shortcut with an icon to open DBEditor Flow with a double-click, without using the terminal.

#### Mac — Create "DBEditor Flow.app"

1. Open a terminal in the project folder
2. Run:
   ```bash
   bash tools/make-mac-app.sh
   ```
3. **"DBEditor Flow.app"** is created on your Desktop
4. **First time:** right-click the icon → **Open** (macOS asks for confirmation once)
5. **After that:** just double-click

> The app starts the server automatically and opens your browser at `http://localhost:3100`.  
> If the server is already running, it restarts it. If you move the project folder or update from an older version, run the script again.

#### Windows — Create a shortcut

1. Open the project folder in File Explorer
2. Go into the `tools` folder
3. Double-click **`make-win-shortcut.bat`**
4. **"DBEditor Flow"** is created on your Desktop
5. Double-click the icon to start the app

> If you get a permissions error, right-click → **Run as administrator**.

The shortcut reuses the server if it is already running. After updating the app, end `node.exe` from Task Manager (or restart your PC).
#### Linux — Create the icon shortcut

1. Open a terminal in the project folder
2. Run (no `sudo` needed):
   ```bash
   bash tools/make-linux-launcher.sh
   ```
3. **"DBEditor Flow"** is added to your applications menu and your desktop
4. **First time from the desktop:** if it does not open, right-click the icon → **Allow Launching** (the option name varies by desktop environment). Some GNOME versions do not show desktop icons: use the applications menu

> The icon starts the server and opens the browser at `http://localhost:3100`.  
> If the icon had already started it, it is restarted; if you started it from a terminal, that one is used. If you move the project folder or switch Node.js versions, run the script again.

To stop a server started with the icon:

```bash
kill $(cat ~/.local/share/dbeditor-flow/server.pid)
```

To uninstall:

```bash
bash tools/make-linux-launcher.sh --uninstall
```

---

### Opening the app in your browser

If you used the terminal option, with the server running open your browser and go to:

```
http://localhost:3100
```

If you used the installed icon, the browser opens automatically.

To stop the server from the terminal: press `Ctrl + C`. If you launched it with the icon on Mac:

```bash
kill $(lsof -i :3100 -sTCP:LISTEN -t)
```

**Change port (optional):**
```bash
PORT=8080 node server.js          # Mac / Linux
set PORT=8080 && node server.js   # Windows
```

---

## Usage guide

### Import a file

Drag your CSV, TSV or XLSX file onto the screen (or click to browse). The app automatically detects:
- The separator (comma `,`, semicolon `;` or tab `\t`) — for CSV/TSV
- The encoding (UTF-8, UTF-16 or Windows-1252) — for CSV/TSV

The first row with data is used as the header and empty rows are ignored. If a row has more cells than the header, columns (`Col N`) are added so no data is lost.

For **XLSX** files: the first sheet of the workbook is read. Formulas show their stored value. Dates appear as Excel serial numbers, and the format tool does not convert them. Requires Chrome 103+, Firefox 113+ or Safari 16.4+.

### Edit

The table is paginated (4, 8, 16, 32, 64 or all rows). Double-click a cell to edit it: `Enter` saves, `Esc` cancels and `Tab` moves to the next one.

For the sidebar tools, tick the column in the header and pick the tool:

| Tool | Columns | What it does |
|------|---------|--------------|
| **Delete** | One or more | Removes them; they stay struck through in red for reference and are not exported |
| **Add** | — | Inserts an empty column at the start |
| **Reorder** | All | By dragging or with the arrows |
| **Rename** | One | Changes the header |
| **Split** | One | Splits by space, line break, comma, semicolon or a custom delimiter, into as many columns as needed |
| **Merge** | Two or more | Joins them into a new column at the start with your separator; can skip empty cells and delete the originals |
| **Format** | One | Number, currency, percent or date, with built-in or custom patterns |
| **Case** | One | Seven upper/lowercase conversions |
| **Spaces** | One | Extra or all spaces, line breaks, HTML entities and tags, delimiters and non-printing characters |
| **Remove by position** | One | By range, first/last N characters, or before/after a text |
| **Add text** | One | At the start, at the end or every N characters |
| **Replace** | One | Finds an exact text (case-sensitive) and replaces it |

**Format** only converts cells that are entirely a number or a valid date (`dd/mm/yyyy`, `dd/mm/yy` or `yyyy-mm-dd`); everything else is left as is. An ambiguous value such as `1.234` is read in Argentine format (one thousand two hundred and thirty-four).

Added columns are highlighted in orange and manually edited cells in bold.

### Undo / redo

**Undo** and **Redo** buttons above the table, up to 30 steps.

### Export

Download button (**Save as CSV**). It creates `name_YYYYMMDDHHMM.csv` in UTF-8 with BOM (so Excel shows accents correctly) and keeps the original separator; TSV files come out as `.tsv`. Chrome and Edge let you choose where to save it; other browsers put it in Downloads.

If there are changes you have not downloaded, the app asks for confirmation before closing the file or reloading the page.

---

## Language and theme

- **Language**: `EN`/`ES` button in the header. Language changes instantly without reloading the page or losing the open file.
- **Theme**: sun/moon button in the header, dark by default. Does not reload the page.

Both preferences are saved in `localStorage` and persist across sessions.

---

## API

| Route | Method | Description |
|-------|--------|-------------|
| `/api/prep-formats` | GET | Returns format presets (number, currency, percent, date) |
| `/api/prep-formats` | POST | Saves/updates the presets |
| `/api/health` | GET | Health check |

`POST` requires `Content-Type: application/json`. The server listens on `127.0.0.1` only.

Any unrecognized route serves static files from `public/` with a fallback to `index.html`.

---

## Project structure

```
dbeditor-flow/
├── server.js                     HTTP server (no deps), 3 REST endpoints + static files
├── start.sh / start.bat          Manual start scripts (Mac/Linux · Windows)
├── tools/
│   ├── make-mac-app.sh           Creates DBEditor Flow.app on the Desktop (macOS)
│   ├── make-linux-launcher.sh    Installs the menu and desktop shortcut (Linux)
│   ├── make-win-shortcut.bat     Creates a Desktop shortcut (Windows)
│   ├── launch-windows.vbs        Silent launcher (used by the Windows shortcut)
│   └── icons/                    AppIcon.icns · dbeditor-flow.ico · dbeditor-flow_icon.png
├── test/                         Parser, formatting and translation tests (npm test, Node 18+)
├── data/
│   └── prep-formats.json         Your format presets (auto-created, not in git)
└── public/
    ├── index.html                 Shell: import screen + editor
    ├── css/styles.css
    ├── img/                       Favicons (16/32/192/512 + .ico) · logo · icon
    └── js/
        ├── editor-core.js         UI logic: table, sidebar, tools, inline editing
        └── modules/
            ├── parser.js           CSV parser/serializer (RFC 4180), auto-detects separator
            ├── xlsx-parser.js      Dependency-free XLSX parser (ZIP + native DecompressionStream)
            ├── prep.js             Pure column transformations (split, merge, format, etc.)
            ├── i18n.js             ES/EN dictionary
            └── utils.js            HTML escaping and toast messages
```

---

## Architecture

### What is it?

A standalone editor for CSV, TSV and XLSX files. Runs locally in the browser (`localhost:3100`), with a Node.js backend and a vanilla JavaScript frontend. No npm dependencies. Your data never leaves your computer (the only internet request is for Google Fonts) — the server only serves static files and saves format presets; all editing happens in the client.

### Tech stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Pure Node.js (no Express), CommonJS, 0 external dependencies, 3 REST endpoints |
| **Frontend** | JavaScript ES6 modules + Vanilla JS, CSS3 variables for dark/light themes |
| **XLSX** | Native ZIP + XML parser (`DecompressionStream` + `DOMParser`) — no external libraries |
| **Undo/Redo** | In-memory history of immutable CSV versions (up to 30 steps) |
| **Storage** | `data/prep-formats.json` for presets, `localStorage` for UI preferences |

### Data flow

```
CSV/TSV/XLSX → Client-side parsing → Paginated table
    → Editing tools (sidebar) → Pure transformations in prep.js
    → Undo/Redo (in-memory versions)
    → CSV export
```

### Key architecture decisions

- **Zero deps** — no `npm install`, easy to deploy on any Node.js environment
- **Everything client-side** — parsing, editing and export happen in the browser; the server only serves static files and persists format presets
- **XLSX without libraries** — the XLSX parser decompresses the `.xlsx` file (a ZIP) using the browser's native `DecompressionStream`; requires Chrome 103+, Firefox 113+ or Safari 16.4+
- **Pure transformations** — each operation is a `(csv) => newCsv` function in `prep.js`, never mutating state in place; makes undo/redo a matter of keeping references
- **Inherited localStorage keys** — `datab-lang`, `datab-theme`, `editor_*` are inherited from DataB Flow, kept for compatibility

---

## License

GNU Affero General Public License v3.0 — see [LICENSE.md](LICENSE.md).

---

*DBEditor Flow · CSV & XLSX Editor · © 2026 mdmarein · GNU AGPLv3*
