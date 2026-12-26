import { Live } from './data.js';
import { render, status } from './ui.js';
import { actions } from './actions.js';
import { alive } from './shapes.js';
let lang = null, state = null, first = true; try { lang = localStorage.getItem('jk-lang'); } catch {}
const body = document.body, draw = quiet => { lang ||= state.site.site.language; render(state, lang, quiet); status(live, lang); if (!watching) watch(); };
const live = new Live(s => { const q = first; state = s; first = false; draw(q); }, () => state && status(live, lang));
let watching = false;
// niche na button ma atyare kya cho e dekhay
function watch() {
  watching = true; const ids = ['home', 'apps', 'news', 'contact'], mark = () => { const y = innerHeight * .45; let at = 'home'; for (const i of ids) { const e = document.getElementById(i); if (e && e.getBoundingClientRect().top <= y) at = i; } if (body.dataset.at === at) return; body.dataset.at = at; for (const a of document.querySelectorAll('#nav a')) a.dataset.key === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); };
  let t = 0; addEventListener('scroll', () => { t ||= requestAnimationFrame(() => { t = 0; mark(); }); }, { passive: true }); mark();
}
async function start() {
  if (live.good) live.emit(); await live.tick();
  let every = 0, timer; const loop = () => { const n = state?.site.site.checkEverySeconds || 60; if (n === every) return; clearInterval(timer); every = n; timer = setInterval(async () => { if (!document.hidden) { await live.tick(); loop(); } }, n * 1000); }; loop();
  setInterval(() => live.emit(), 20000);   // tarikh badlay to news ane tahevar jate badlay
  document.addEventListener('visibilitychange', () => { if (!document.hidden) live.tick(); }); addEventListener('online', () => live.tick()); addEventListener('offline', () => { live.online = false; live.emit(); });
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
}
actions({ state: () => state, lang: () => lang, setLang: l => { lang = l; try { localStorage.setItem('jk-lang', l); } catch {} draw(true); }, draw });
alive(); if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
start();
