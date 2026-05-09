/* ============================================================
   state.js – Gestion du state partagé entre pages (sessionStorage)
              + utilitaires communs (toast, shake)
   ============================================================ */

const STATE_KEY = 'attt_state';

function getState() {
  try {
    return JSON.parse(sessionStorage.getItem(STATE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveState(obj) {
  sessionStorage.setItem(STATE_KEY, JSON.stringify(obj));
}

/* ── Toast notification ─────────────────────────────────── */
let _toastTimer;
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ── Shake animation ────────────────────────────────────── */
function shake(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  el.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(-8px)' },
    { transform: 'translateX(8px)' },
    { transform: 'translateX(-6px)' },
    { transform: 'translateX(0)' },
  ], { duration: 400, easing: 'ease-out' });
}
