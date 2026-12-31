#!/bin/bash
# ─────────────────────────────────────────────────────────────
#  DBEditor Flow — Instala el acceso con ícono en Linux
#  (menú de aplicaciones y escritorio). No necesita sudo.
#  Uso: bash tools/make-linux-launcher.sh              instalar
#       bash tools/make-linux-launcher.sh --uninstall  desinstalar
# ─────────────────────────────────────────────────────────────

set -e

if [ "$(uname -s)" != "Linux" ]; then
  echo "Este instalador es para Linux. En Mac usá tools/make-mac-app.sh."
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
APP_NAME="DBEditor Flow"
DATA_HOME="${XDG_DATA_HOME:-$HOME/.local/share}"
APP_DIR="$DATA_HOME/dbeditor-flow"
MENU_DIR="$DATA_HOME/applications"
DESKTOP_FILE="$MENU_DIR/dbeditor-flow.desktop"

if [ "${1:-}" = "--uninstall" ]; then
  DESKTOP_DIR="$(xdg-user-dir DESKTOP 2>/dev/null || true)"
  [ -n "$DESKTOP_DIR" ] || DESKTOP_DIR="$HOME/Desktop"
  rm -f "$DESKTOP_FILE" "$DESKTOP_DIR/dbeditor-flow.desktop"
  rm -rf "$APP_DIR"
  echo "✅ Desinstalado. (La carpeta del proyecto no se toca.)"
  exit 0
fi

# La ruta de node se guarda ahora: los lanzadores de escritorio no cargan
# el PATH de la terminal (por ejemplo, el que arma nvm).
NODE="$(command -v node || true)"
if [ -z "$NODE" ]; then
  echo "No se encontró Node.js. Instalalo desde https://nodejs.org y volvé a ejecutar el script."
  exit 1
fi

echo "📦 Instalando ${APP_NAME}..."
mkdir -p "$APP_DIR" "$MENU_DIR"
cp "$SCRIPT_DIR/icons/dbeditor-flow_icon.png" "$APP_DIR/icon.png"

# ── Lanzador ──────────────────────────────────────────────────
{
  echo '#!/bin/bash'
  printf 'PROJECT_DIR=%q\n' "$PROJECT_DIR"
  printf 'APP_DIR=%q\n' "$APP_DIR"
  printf 'NODE_AT_INSTALL=%q\n' "$NODE"
  cat << 'LAUNCHER'
PORT=3100
URL="http://localhost:$PORT"
PID_FILE="$APP_DIR/server.pid"

fail() {
  echo "$1" >&2
  if command -v notify-send >/dev/null 2>&1; then
    notify-send "DBEditor Flow" "$1"
  elif command -v zenity >/dev/null 2>&1; then
    zenity --error --title="DBEditor Flow" --text="$1"
  fi
  exit 1
}

NODE="$NODE_AT_INSTALL"
[ -x "$NODE" ] || NODE="$(command -v node)"
[ -n "$NODE" ] || fail "No se encontró Node.js. Volvé a ejecutar tools/make-linux-launcher.sh."
[ -f "$PROJECT_DIR/server.js" ] || fail "No se encontró la carpeta del proyecto. Volvé a ejecutar tools/make-linux-launcher.sh."

server_up() {
  "$NODE" -e 'require("http").get(process.argv[1], r => process.exit(r.statusCode === 200 ? 0 : 1)).on("error", () => process.exit(1))' "$URL/api/health"
}

# Reiniciar solo el servidor que arrancó este lanzador
if [ -f "$PID_FILE" ]; then
  OLD_PID="$(cat "$PID_FILE")"
  case "$(ps -p "$OLD_PID" -o args= 2>/dev/null)" in
    *"$PROJECT_DIR/server.js"*)
      kill "$OLD_PID" 2>/dev/null
      for i in {1..10}; do
        kill -0 "$OLD_PID" 2>/dev/null || break
        sleep 0.2
      done
      ;;
  esac
  rm -f "$PID_FILE"
fi

# Si el puerto ya responde (servidor abierto a mano), se usa ese
if server_up; then
  xdg-open "$URL"
  exit 0
fi

LAUNCHED_BY_APP=1 nohup "$NODE" "$PROJECT_DIR/server.js" >> "$PROJECT_DIR/server.log" 2>&1 &
SERVER_PID=$!
echo "$SERVER_PID" > "$PID_FILE"

# Esperar a que el servidor levante (max 8 segundos)
for i in {1..16}; do
  sleep 0.5
  kill -0 "$SERVER_PID" 2>/dev/null || break
  if server_up; then
    xdg-open "$URL"
    exit 0
  fi
done

fail "El servidor no arrancó. Revisá server.log en la carpeta del proyecto."
LAUNCHER
} > "$APP_DIR/launch.sh"
chmod +x "$APP_DIR/launch.sh"

# ── Acceso en el menú ─────────────────────────────────────────
cat > "$DESKTOP_FILE" << DESKTOP
[Desktop Entry]
Type=Application
Version=1.0
Name=${APP_NAME}
Comment=Editor de CSV y XLSX
Exec="${APP_DIR}/launch.sh"
Icon=${APP_DIR}/icon.png
Terminal=false
Categories=Office;Utility;
DESKTOP
chmod +x "$DESKTOP_FILE"
command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$MENU_DIR" >/dev/null 2>&1 || true

# ── Acceso en el escritorio ───────────────────────────────────
DESKTOP_DIR="$(xdg-user-dir DESKTOP 2>/dev/null || true)"
[ -n "$DESKTOP_DIR" ] || DESKTOP_DIR="$HOME/Desktop"

echo ""
echo "✅ Agregado al menú de aplicaciones"
if [ -d "$DESKTOP_DIR" ] && [ "$DESKTOP_DIR" != "$HOME" ]; then
  cp "$DESKTOP_FILE" "$DESKTOP_DIR/"
  chmod +x "$DESKTOP_DIR/dbeditor-flow.desktop"
  # GNOME exige marcarlo como confiable para abrirlo con doble clic
  gio set "$DESKTOP_DIR/dbeditor-flow.desktop" metadata::trusted true >/dev/null 2>&1 || true
  echo "✅ Creado en el escritorio: $DESKTOP_DIR/dbeditor-flow.desktop"
else
  echo "ℹ️  No se encontró la carpeta del escritorio: abrila desde el menú de aplicaciones."
fi
