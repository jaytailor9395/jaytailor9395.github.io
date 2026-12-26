import { find } from './ui.js';
// Badha page par kaam karta button: bhasha, menu, share, QR, photo.
export function actions({ state, lang, setLang, draw }) {
  const body = document.body, $ = id => document.getElementById(id), full = u => new URL(u, document.baseURI).href.split('#')[0];
  const word = k => { const w = state().pages.words[k] || state().site.words[k]; return w[lang()] || w.en; };
  let add = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); add = e; body.classList.add('can-add'); });
  document.addEventListener('change', e => { if (e.target.id === 'lang') setLang(e.target.value); });
  document.addEventListener('input', e => { if (e.target.id === 'find') { find.q = e.target.value; draw(true); } });
  document.addEventListener('click', async e => {
    const b = e.target.closest('button,a'); if (!b) { if (e.target.id === 'photo') e.target.close(); return; } if (!state()) return;
    if (b.dataset.add) { add?.prompt(); add = null; body.classList.remove('can-add'); }
    else if (b.dataset.cat != null) { find.cat = b.dataset.cat; draw(true); }
    else if (b.dataset.share) {
      const url = full(b.dataset.share), title = b.dataset.name;
      if (navigator.share) return navigator.share({ title, url }).catch(() => {});
      try { await navigator.clipboard.writeText(url); const old = b.textContent; b.textContent = word('copied'); setTimeout(() => { b.textContent = word('share') || old; }, 1800); } catch { prompt(title, url); }
    } else if (b.dataset.src) {
      const d = $('photo'), i = new Image(), x = document.createElement('button'); i.src = b.dataset.src; i.alt = b.querySelector('img').alt; x.type = 'button'; x.className = 'btn'; x.textContent = word('close'); x.onclick = () => d.close(); d.replaceChildren(i, x); d.showModal();
    }
  });
  document.addEventListener('toggle', async e => {                    // QR kholo tyare j banave
    const q = e.target.open && e.target.querySelector?.('[data-qr]'); if (!q || q.firstChild) return;
    const { qrcode } = await import('../lib/qr.js'), c = qrcode(0, 'M'); c.addData(full(q.dataset.qr)); c.make(); const n = c.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (c.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    q.innerHTML = `<svg viewBox="-3 -3 ${n + 6} ${n + 6}" role="img" aria-label="QR"><path fill="#fff" d="M-3-3h${n + 6}v${n + 6}h-${n + 6}z"/><path d="${d}"/></svg>`;
  }, true);
}
