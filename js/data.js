// site.json ane apps.json lave, tapase, chhelli sachi nakal rakhe.
import { check, checkPages, isLink, FESTIVALS } from './check.js';
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

async function get(url) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
  try {
    const r = await fetch(`${url}${url.includes('?') ? '&' : '?'}t=${Date.now()}`, { cache: 'no-store', signal: c.signal });
    if (!r.ok) throw Error(r.status);
    const text = await r.text(); if (!url.startsWith('http')) heard(Date.parse(r.headers.get('date')));
    return { text, when: Date.parse(r.headers.get('last-modified')) || 0 };
  } finally { clearTimeout(t); }
}

const clean = (raw, site) => {
  const base = site.apps.files, file = p => typeof p === 'string' && !p.includes('..') ? (isLink(p) ? p : base + p) : null;
  return raw.apps.filter(a => a && typeof a.package === 'string' && typeof a.name === 'string' && !site.apps.hide.includes(a.package)).map(a => {
    const w = site.apps.words?.[a.package] || {}, own = s => ({ en: s || '' });
    return {
      id: a.package, name: a.name, version: String(a.versionName || ''), size: +a.size || 0, downloads: +a.downloads || 0,
      updated: a.updated || '', apk: isLink(a.apk) ? a.apk : null, icon: file(a.icon),
      sha: a.sha256 || '', category: String(a.category || ''), abis: Array.isArray(a.abis) ? a.abis : [], video: typeof a.video === 'string' && a.video ? file(a.video) : null, minSdk: +a.minSdk || 0, permissions: Array.isArray(a.permissions) ? a.permissions.map(x => String(x).split('.').pop()) : [],
      history: (Array.isArray(a.history) ? a.history : []).map(v => ({ version: String(v.versionName || ''), date: String(v.updated || '').slice(0, 10), size: +v.size || 0, sha: v.sha256 || '', news: (v.whatsNew || '').replace(/\r/g, '') })),
      // icon badlay pan naam e j rahe to pan navo ave
      summary: w.summary || own(a.summary), description: w.description || own(a.description), whatsNew: own((a.whatsNew || '').replace(/\r/g, '')),
      shots: (Array.isArray(a.screenshots) ? a.screenshots : []).map(file).filter(Boolean)
    };
  });
};

// Samay website na server mathi ave che, phone ni ghadiyal mathi nahi. Pachhi India na samay ma ganay che.
let server = read('jk-time') || 0, at = null;
function heard(ms) { if (!(ms > 1.76e12)) return; server = ms; at = performance.now(); save('jk-time', ms); }
export const now = () => (at == null ? server : server + performance.now() - at);
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date(now() || Date.now()));

const num = s => Date.parse(s + 'T00:00:00Z') / 864e5;
/** Badha tahevar na divas: site.json, ane JK-Store repo ni festivals.json no sudharo. */
function days(site, extra) {
  const F = site.festivals;
  let l = Object.entries(F.list).flatMap(([id, f]) => f.dates.map(x => { const [a, b = a] = x.split(' '); return { id, a, b }; }));
  for (const x of Array.isArray(extra) ? extra : []) {
    if (!x || !FESTIVALS.includes(x.id) || !F.list[x.id] || !/^\d{4}-\d\d-\d\d$/.test(x.date)) continue; const b = x.end || x.date; if (!(num(b) >= num(x.date) && num(b) - num(x.date) <= 30)) continue;
    l = l.filter(d => !(d.id === x.id && d.a.slice(0, 4) === x.date.slice(0, 4))); l.push({ id: x.id, a: x.date, b });
  }
  return l.sort((x, y) => x.a.localeCompare(y.a));
}
/** Aaj no tahevar: app jevo j niyam. Be paase hoy to vadhu najik no, sarkha hoy to avnaro. */
export function festival(site, extra) {
  const F = site.festivals, want = new URLSearchParams(location.search).get('fest'), shape = (id, line) => ({ id, ...F.list[id], line });
  if (want) return F.list[want] ? shape(want, F.words.today) : null;                      // ?fest=diwali thi joi shakay
  if (!F.show || !now()) return null;
  const t = num(today()); let best = null, far = 1e9;
  for (const d of days(site, extra)) { const a = num(d.a), b = num(d.b), f = t < a ? a - t : t > b ? t - b : 0; if (f <= F.daysAround && f <= far) { best = d; far = f; } }
  if (!best) return null; const w = F.words, n = num(best.a) - t;
  return shape(best.id, n > 1 ? Object.fromEntries(['en', 'gu', 'hi'].map(l => [l, (w.days[l] || w.days.en).replace('{n}', n)])) : n === 1 ? w.tomorrow : far === 0 ? w.today : w.after);
}
/** Avnara char tahevar. */
const coming = (site, extra) => { if (!site.festivals.show) return []; const t = num(today()); return days(site, extra).filter(d => num(d.b) >= t).slice(0, 4).map(d => ({ ...d, name: site.festivals.list[d.id].name, left: Math.max(0, num(d.a) - t) })); };

export function build(site, raw, pages) {
  const rawApps = raw, fest = festival(site, raw?.festivals);
  const apps = rawApps ? clean(rawApps, site) : [], t = today();
  const news = site.news.items.filter(n => (!n.start || n.start <= t) && (!n.end || n.end >= t)).map(n => ({ id: 'n:' + (n.start || '') + n.title.en, title: n.title, text: n.text, date: n.start || '' }));
  if (site.news.fromApps) for (const a of apps) news.push({
    id: `a:${a.id}`, app: a.id, date: a.updated.slice(0, 10), text: a.whatsNew,
    title: Object.fromEntries(['en', 'gu', 'hi'].map(l => [l, (site.words.newVersion[l] || site.words.newVersion.en).replace('{name}', a.name).replace('{v}', a.version)]))
  });
  news.sort((a, b) => b.date.localeCompare(a.date));
  const photos = site.gallery.photos.map(p => ({ id: 'p:' + p.file, src: 'images/' + encodeURIComponent(p.file), caption: p.caption }));
  if (site.gallery.fromApps) {
    const max = Math.max(0, ...apps.map(a => a.shots.length));
    for (let i = 0; i < max; i++) for (const a of apps) if (a.shots[i]) photos.push({ id: 's:' + a.shots[i], src: a.shots[i], caption: Object.fromEntries(['en', 'gu', 'hi'].map(l => [l, (site.words.photo[l] || site.words.photo.en).replace('{name}', a.name)])) });
  }
  return { site, pages, fest, coming: coming(site, raw?.festivals), soon: site.soon.filter(x => !apps.some(a => a.name.toLowerCase() === x.name.en.toLowerCase())), apps, news, photos, store: apps.find(a => a.id === site.apps.storeApp) };
}

export class Live {
  constructor(onChange, onStatus) { this.onChange = onChange; this.onStatus = onStatus; this.good = read('jk-site'); this.apps = read('jk-apps'); this.pages = read('jk-pages'); this.last = ''; this.online = true;
    if (this.good && check(this.good.data).length) this.good = null; if (this.pages && checkPages(this.pages).length) this.pages = null; }
  when() { return Math.max(this.good?.when || 0, ...(this.apps?.apps || []).map(a => Date.parse(a.updated) || 0)); }
  async tick() {
    let ok = true;
    try {
      const r = await get('data/site.json'); let d = null;
      try { d = JSON.parse(r.text); } catch { console.warn('site.json ma bhul che, chhelli sachi mahiti rakhi che'); }
      const bad = d ? check(d) : [];
      if (bad.length) console.warn('site.json ma bhul che, chhelli sachi mahiti rakhi che:\n' + bad.join('\n'));
      if (d && (!bad.length || !this.good)) {
        const same = this.good && JSON.stringify(this.good.data) === JSON.stringify(d);
        this.good = { data: d, when: r.when || (same ? this.good.when : Date.now()) };
        if (!bad.length) save('jk-site', this.good);
      }
    } catch { ok = false; }
    try { const d = JSON.parse((await get('data/pages.json')).text), bad = checkPages(d); if (bad.length) console.warn('pages.json ma bhul che:\n' + bad.join('\n')); if (!bad.length || !this.pages) this.pages = d; if (!bad.length) save('jk-pages', d); } catch { if (!this.pages) ok = false; }
    if (this.good?.data.apps?.list) try {
      const d = JSON.parse((await get(this.good.data.apps.list)).text);
      if (Array.isArray(d.apps)) { this.apps = { festivals: d.festivals, apps: d.apps.map(({ package: p, name, versionName, size, downloads, updated, apk, icon, summary, description, whatsNew, screenshots, sha256, minSdk, permissions, category, abis, video, history }) => ({ package: p, name, versionName, size, downloads, updated, apk, icon, summary, description, whatsNew, screenshots, sha256, minSdk, permissions, category, abis, video, history: (history || []).slice(0, 30).map(v => ({ versionName: v.versionName, updated: v.updated, size: v.size, sha256: v.sha256, whatsNew: v.whatsNew })) })) }; save('jk-apps', this.apps); }
    } catch { if (!navigator.onLine) ok = false; } else this.apps = null;
    this.online = ok; this.emit();
  }
  emit() {
    if (this.good && this.pages) { const s = build(this.good.data, this.apps, this.pages), k = JSON.stringify(s); if (k !== this.last) { this.last = k; this.onChange(s); } }
    this.onStatus();
  }
}
