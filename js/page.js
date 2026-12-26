// Privacy, Terms, Help ane darek app nu page. 3D vagar, tarat khule. Data e j live JSON mathi.
import { Live } from './data.js';
import { h, L, kit, paras, day, fill, status, paintAll, appLink, look, vt } from './ui.js';
import { actions } from './actions.js';
import { seam, garland, mark, stamp, deal } from './shapes.js';
let lang = null, state = null, first = true, result = null, phone = null, pick = null, me = '';
try { lang = localStorage.getItem('jk-lang'); } catch {}
const body = document.body, path = decodeURIComponent(location.pathname), kind = body.dataset.page === 'lost' ? (/\/app\/[\w.]+\/?$/.test(path) ? 'app' : 'lost') : body.dataset.page, id = kind === 'app' ? path.match(/\/app\/([\w.]+)/)?.[1] : '';
const ANDROID = { 21: '5', 22: '5.1', 23: '6', 24: '7', 25: '7.1', 26: '8', 27: '8.1', 28: '9', 29: '10', 30: '11', 31: '12', 32: '12L', 33: '13', 34: '14', 35: '15', 36: '16' };

function draw(quiet) {
  lang ||= state.site.site.language; const s = state, t = L(lang), k = kit(s, lang, false), { W } = k, D = d => day(d, lang), P = s.pages;
  const sheet = (color, ...kids) => h('main', { id: 'page', class: 'sheet' }, s.fest && garland(s.fest.id), h('div', { class: 'block t-' + color }, h('div', { class: 'in' }, h('div', { class: 'say' }, kids[0], kids[1]))), seam(color, 'paper', 5), h('div', { class: 'in text' }, ...kids.slice(2)));
  const code = v => h('code', null, v), mail = s.site.contact.email;
  const checker = h('section', { id: 'check', key: 'check' }, h('h2', null, W('real')), h('p', null, W('realText')), h('p', null, W('pickText')), h('label', { class: 'btn' }, W('pick'), h('input', { type: 'file', accept: '.apk,application/vnd.android.package-archive', id: 'apk' })), h('p', { id: 'result', role: 'status', class: result?.k }, result ? W(result.k, result) : ''));
  let page, title;
  if (kind === 'privacy' || kind === 'terms') {
    const d = P[kind]; title = t(d.title);
    page = sheet('teal', h('h1', null, title), h('p', { class: 'lead' }, t(d.lead)), h('p', { class: 'date' }, W('updated', { d: D(P.updated) })), d.parts.map((x, i) => h('section', { key: i }, h('h2', null, t(x.title)), paras(t(x.text)))), h('section', { key: 'c' }, h('h2', null, W('contact')), h('p', null, mail ? W('contactMail', { e: mail }) : W('contactText'))));
  } else if (kind === 'help') {
    title = t(P.help.title);
    page = sheet('amber', h('h1', null, title), h('p', { class: 'lead' }, t(P.help.lead)), P.help.parts.map((x, i) => h('details', { key: i }, h('summary', null, t(x.title)), paras(t(x.text)))), checker);
  } else if (kind === 'card') {
    pick ||= s.fest?.id || s.coming[0]?.id || 'diwali'; title = W('card'); const F = s.site.festivals.list;
    page = sheet('red', h('h1', null, title), h('p', { class: 'lead' }, W('cardText')), h('div', { class: 'make' },
      h('div', { class: 'form' }, h('label', null, W('yourName'), h('input', { id: 'me', type: 'text', maxlength: 30, autocomplete: 'given-name' })), h('label', null, W('festival'), h('select', { id: 'pick' }, Object.entries(F).map(([k, f]) => h('option', { value: k, key: k, selected: k === pick }, t(f.name))))), h('div', { class: 'acts' }, h('button', { type: 'button', class: 'btn', 'data-card': 'send' }, W('send')), h('button', { type: 'button', class: 'btn plain', 'data-card': 'save' }, W('save')))),
      h('canvas', { id: 'card', width: 1080, height: 1350, role: 'img', 'aria-label': `${t(F[pick].wish)}${me ? '. ' + W('from', { n: me }) : ''}` })));
  } else {
    const a = s.apps.find(x => x.id === id);
    if (!a) { title = W('missing'); page = sheet('navy', h('h1', null, title), h('p', { class: 'lead' }, kind === 'app' && !s.apps.length ? W('noApps') : W('missingText')), h('a', { class: 'btn', href: './' }, W('home'))); }
    else {
      title = `${a.name}: ${t(a.summary)}`; const c = look(s, a), film = a.video && /\.mp4(\?|$)/.test(a.video);
      page = h('main', { id: 'page', class: 'sheet' }, s.fest && garland(s.fest.id), h('div', { class: 'block t-' + c }, h('div', { class: 'in' }, h('div', { class: 'say' }, h('span', { class: 'tile' }, a.icon && h('img', { src: a.icon, alt: '', style: `view-transition-name:${vt(a.id)}` })), h('h1', null, a.name), h('p', { class: 'lead' }, t(a.summary)), k.facts(a), h('div', { class: 'acts' }, k.buttons(a), a.video && !film && h('a', { class: 'btn plain', href: a.video }, W('trailer'))), fits(a, W)),
        film && h('video', { key: 'v', src: a.video, controls: true, preload: 'none', playsinline: true, poster: a.poster || a.shots.find((_, i) => i === 1) || a.shots[0], 'aria-label': W('trailer') }))), seam(c, 'paper', 5), k.shots(a), h('div', { class: 'in text' },
        h('section', { key: 'd' }, h('h2', null, W('more')), paras(t(a.description)), ANDROID[a.minSdk] && h('p', null, h('b', null, W('needs', { v: ANDROID[a.minSdk] })))),
        a.permissions.length > 0 && h('section', { key: 'p' }, h('h2', null, W('allows')), h('ul', { class: 'perm' }, [...new Set(a.permissions.map(x => (P.permissions[x] ? t(P.permissions[x]) : x)))].map(x => h('li', { key: x }, x)))),
        h('section', { key: 'v' }, h('h2', null, W('versions')), h('ol', { class: 'line' }, a.history.map(v => h('li', { key: v.version }, h('h3', null, v.version), h('time', { datetime: v.date }, D(v.date)), paras(v.news), v.sha && h('details', null, h('summary', null, W('code')), v.size > 0 && h('p', null, W('size', { n: k.mb(v.size) })), h('p', null, code(v.sha))))))),
        h('details', { key: 'qr' }, h('summary', null, W('qr')), h('div', { class: 'qr', 'data-qr': appLink(a.id) }), h('p', null, W('qrText'))), checker));
    }
  }
  document.title = `${title} | ${s.site.site.name}`.replace(/^(.{0,90}).*( \| .*)$/, '$1$2'); paintAll(k.bar, page, k.foot, quiet); status(live, lang); if (kind === 'card') drawCard(); document.querySelector('.skip').href = location.pathname + '#page';
}
// Phone ma chalse ke nahi: Chrome Android nu sachu version ape che. Kyay mokalatu nathi.
(async () => { const u = navigator.userAgentData; if (/Android/.test(navigator.userAgent)) { try { const v = await u?.getHighEntropyValues(['platformVersion']); phone = { v: v?.platformVersion ? parseFloat(v.platformVersion) : null }; } catch { phone = { v: null }; } } else phone = { other: true }; if (state) draw(true); })();
const fits = (a, W) => { if (!phone) return null; if (phone.other) return h('p', { class: 'fits' }, W('worksOther')); if (!phone.v || !ANDROID[a.minSdk]) return null; const ok = phone.v >= parseFloat(ANDROID[a.minSdk]); return h('p', { class: 'fits ' + (ok ? 'yes' : 'no') }, W(ok ? 'worksYes' : 'worksNo', { v: phone.v })); };

// Tahevar card: phone ma j bane che
const pic = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
async function drawCard() {
  const c = document.getElementById('card'), F = state.site.festivals.list[pick], t = L(lang), id = pick, name = me.trim(), g = c.getContext('2d'); await document.fonts.load('800 90px "Baloo Bhai 2"', t(F.wish) + name).catch(() => {});
  const N = 216, cols = 5, art = { 6: -1, 3: 0, 10: 1, 13: 2, 0: 9, 9: 0, 12: 1 }, imgs = {}; for (const k of Object.keys(art)) imgs[k] = await pic(mark(id, art[k], k % 7)); const logo = await pic('images/icon-192.png'); if (id !== pick || name !== me.trim()) return;
  const css = k => state.site.colors[k], next = deal(id.length * 37 + id.charCodeAt(0)); g.fillStyle = F.color; g.fillRect(0, 0, 1080, 1350);
  for (let i = 0; i < 15; i++) { const x = i % cols * N, y = Math.floor(i / cols) * N, [bg, fg, shape, turn] = next(i, cols); if (imgs[i]) { g.fillStyle = i % 2 ? F.sign : F.color; g.fillRect(x, y, N + 1, N + 1); g.drawImage(imgs[i], x + 14, y + 14, N - 28, N - 28); } else stamp(g, x, y, N, bg, fg, shape, turn, css); }
  const put = (x, y, s, w = 800, max = 960) => { do g.font = `${w} ${s}px "Baloo Bhai 2",sans-serif`; while (g.measureText(x).width > max && (s -= 4) > 24); g.fillText(x, 540, y); }; g.textAlign = 'center'; g.fillStyle = '#fff'; put(t(F.wish), name ? 860 : 910, 150); if (name) put(fill(t(state.pages.words.from), { n: name }), 980, 74, 700);
  if (logo) { g.save(); g.beginPath(); g.roundRect(492, 1090, 96, 96, 24); g.clip(); g.drawImage(logo, 492, 1090, 96, 96); g.restore(); } put(state.site.site.name, 1240, 48, 800); g.globalAlpha = .9; put(new URL(state.site.site.address).host, 1292, 34, 600); g.globalAlpha = 1;
}
document.addEventListener('input', e => { if (e.target.id === 'me') { me = e.target.value.replace(/[\u0000-\u001f]/g, ''); drawCard(); } if (e.target.id === 'pick') { pick = e.target.value; draw(true); } });
document.addEventListener('click', async e => {
  const how = e.target.closest('[data-card]')?.dataset.card; if (!how) return; await drawCard(); const wish = L(lang)(state.site.festivals.list[pick].wish), blob = await new Promise(r => document.getElementById('card').toBlob(r, 'image/jpeg', .9)), file = new File([blob], `jk-store-${pick}.jpg`, { type: 'image/jpeg' });
  if (how === 'send' && navigator.canShare?.({ files: [file] })) return navigator.share({ files: [file], text: `${wish} ${state.site.site.address}` }).catch(() => {});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000);
});
const live = new Live(s => { const q = first; state = s; first = false; draw(q); }, () => state && status(live, lang));
actions({ state: () => state, lang: () => lang, setLang: l => { lang = l; try { localStorage.setItem('jk-lang', l); } catch {} draw(true); }, draw });

// APK phone ma j tapasay che, kyay mokalay nahi
document.addEventListener('change', async e => {
  if (e.target.id !== 'apk' || !e.target.files[0]) return; const f = e.target.files[0]; result = { k: 'checking' }; draw(true);
  try { const d = await crypto.subtle.digest('SHA-256', await f.arrayBuffer()), sha = [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, '0')).join(''); result = { k: 'bad' }; for (const a of state.apps) for (const v of [{ sha: a.sha, version: a.version }, ...a.history]) if (v.sha === sha) result = { k: 'good', name: a.name, v: v.version }; } catch { result = { k: 'failed' }; }
  e.target.value = ''; draw(true);
});

if (state === null) live.emit(); live.tick();
setInterval(() => { if (!document.hidden) live.tick(); }, 60000); addEventListener('online', () => live.tick()); addEventListener('offline', () => { live.online = false; live.emit(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
