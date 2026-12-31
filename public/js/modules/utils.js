/**
 * utils.js — Helpers de UI del editor
 * DBEditor Flow · © 2026 mdmarein · GNU AGPLv3
 */

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

let _toastTimer;
export function toast(msg, type = 'default') {
  const el = document.getElementById('toast');
  if (!el) return;
  const dot = el.querySelector('.toast-dot');
  el.querySelector('#tmsg').textContent = msg;
  if (dot) dot.style.background = type === 'warn' ? 'var(--warn)' : type === 'error' ? 'var(--red)' : 'var(--accent)';
  el.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.remove('show'), type === 'error' ? 5000 : 3000);
}
