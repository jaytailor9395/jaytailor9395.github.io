import { mosaic, seam, garland, mark } from './shapes.js';
// Page nu lakhan. Navu data ave tyare khali badlayelo bhag j badle, animation sathe.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
export function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'key') e.dataset.key = v; else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat(9).filter(x => x != null && x !== false && x !== ''));
  return e;
}
const play = (e, f, o) => (calm.matches ? null : e.animate?.(f, { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)', ...o }));
const same = (a, b) => a.nodeType === b.nodeType && a.nodeName === b.nodeName && (a.dataset?.key || '') === (b.dataset?.key || '');

export function morph(old, now, quiet) {
  if (old.nodeType === 3) {
    if (old.data !== now.data) { old.data = now.data; if (!quiet && old.parentElement) play(old.parentElement, [{ transform: 'perspective(500px) rotateX(75deg)', transformOrigin: '50% 0', opacity: 0 }, { transform: 'none', transformOrigin: '50% 0', opacity: 1 }]); }
    return;
  }
  if (old.dataset.qr) { if (old.dataset.qr !== now.dataset.qr) { old.dataset.qr = now.dataset.qr; old.replaceChildren(); } return; }
  for (const a of [...old.attributes]) if (!now.hasAttribute(a.name) && a.name !== 'open') old.removeAttribute(a.name);
  if (old.nodeName === 'svg' && old.style.length && now.getAttribute('style')?.startsWith('--t')) return;
  for (const a of now.attributes) if (old.getAttribute(a.name) !== a.value) old.setAttribute(a.name, a.value);
  const pool = [...old.childNodes].filter(n => !n.leaving), used = new Set(); let at = null;
  for (const n of [...now.childNodes]) {
    const m = pool.find(o => !used.has(o) && same(o, n));
    const next = at ? at.nextSibling : old.firstChild;
    if (m) { used.add(m); if (m !== next) old.insertBefore(m, next); morph(m, n, quiet); at = m; }
    else { old.insertBefore(n, next); at = n; if (!quiet && n.nodeType === 1) { const H = n.offsetHeight; play(n, [{ height: 0, opacity: 0, overflow: 'hidden' }, { height: H + 'px', opacity: 1, overflow: 'hidden' }], { duration: 600 }); } }
  }
  for (const o of pool) if (!used.has(o)) {
    const a = !quiet && o.nodeType === 1 && play(o, [{ height: o.offsetHeight + 'px', opacity: 1, overflow: 'hidden' }, { height: 0, opacity: 0, overflow: 'hidden' }], { duration: 400 });
    if (a) { o.leaving = true; a.onfinish = () => o.remove(); } else o.remove();
  }
}

export const paras = s => s.split(/\n+/).filter(x => x.trim()).map(x => h('p', null, x.replace(/^\s*[-•]\s*/, '')));
export const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
export const L = lang => v => (v ? v[lang] || v.en || '' : '');

export const day = (d, lang) => (d ? new Intl.DateTimeFormat(lang + '-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z')) : '');
export const appLink = id => `app/${id}/`;

const ICON = {
  home: 'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1Z', apps: 'M4 4h7v7H4ZM13 4h7v7h-7ZM4 13h7v7H4ZM16.5 13v7M13 16.5h7', news: 'M6 17V10a6 6 0 0 1 12 0v7l1.5 2h-15ZM10 21h4', contact: 'M12 4v11M7 11l5 5 5-5M5 20h14', help: 'M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .8-1 1.7M12 17.5v.1M12 3a9 9 0 1 0 .1 0Z'
};
const icon = k => { const N = 'http://www.w3.org/2000/svg', s = document.createElementNS(N, 'svg'), p = document.createElementNS(N, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', ICON[k]); s.append(p); return s; };
export const look = (s, a) => { const l = s.site.apps.look || {}, order = ['teal', 'amber', 'red', 'navy']; return l[a.id] || order[s.apps.filter(x => !l[x.id]).findIndex(x => x.id === a.id) % 4] || 'navy'; };
export const vt = id => 'i-' + id.replace(/\W/g, '-');

/** Badha page par sarkhu: upar ni patti, niche na button ane chhello bhag. home = pehlu page. */
export function kit(s, lang, home) {
  const t = L(lang), { site } = s, w = site.words, pw = s.pages.words, W = (k, o) => fill(t(w[k] || pw[k]), o || {}), at = home ? '' : './', mb = n => (n / 1e6 < 10 ? (n / 1e6).toFixed(1) : Math.round(n / 1e6));
  document.documentElement.lang = lang; document.querySelector('meta[name=theme-color]').content = site.colors.paper; document.querySelector('.skip').textContent = W('skip');
  for (const [k, v] of Object.entries(site.colors)) document.documentElement.style.setProperty('--' + k, v);
  const here = document.body.dataset.at || (home ? 'home' : ''), tab = (k, href, name) => h('a', { href, key: k, 'aria-current': here === k ? 'true' : null }, h('i', null, icon(k)), h('span', null, name));
  const bar = h('header', { id: 'bar' },
    h('a', { class: 'brand', href: at + '#home' }, h('img', { src: 'images/icon-192.png', alt: '', width: 44, height: 44 }), h('span', null, h('b', null, site.site.name), h('small', { id: 'when', role: 'status' }, document.getElementById('when')?.textContent || ''))),
    h('nav', { id: 'nav' }, ['home', 'apps', 'news', 'contact'].map(k => tab(k, `${at}#${k}`, t(site.menu[k]))), tab('help', 'help/', W('help'))),
    h('select', { id: 'lang', 'aria-label': W('language') }, [['en', 'English'], ['gu', 'ગુજરાતી'], ['hi', 'हिन्दी']].map(([v, n]) => h('option', { value: v, selected: v === lang, key: v }, n))));
  const foot = h('footer', { id: 'foot' }, h('img', { src: 'images/icon-192.png', alt: '', width: 56, height: 56 }), h('nav', null, h('a', { href: 'privacy/' }, W('privacy')), h('a', { href: 'terms/' }, W('terms')), h('a', { href: 'help/' }, W('help')), h('a', { href: 'card/' }, W('card'))), h('b', null, t(site.footer.madeIn)), h('p', null, t(site.footer.credits)));
  const facts = a => h('p', { class: 'facts' }, h('span', { key: 'v' }, W('version', { v: a.version })), a.size > 0 && h('span', { key: 's' }, W('size', { n: mb(a.size) })), a.downloads > 0 && h('span', { key: 'd' }, W('downloads', { n: a.downloads })));
  const get = (cls = 'btn') => s.store?.apk && h('a', { class: cls, href: s.store.apk }, W('download', { name: s.store.name }));
  const share = (name, url) => h('button', { class: 'btn plain', type: 'button', 'data-share': url, 'data-name': name }, W('share'));
  const buttons = a => [a.id === s.store?.id || site.apps.directDownload ? a.apk && h('a', { class: 'btn', href: a.apk }, W('download', { name: a.name })) : h('a', { class: 'btn', href: at + '#contact' }, W('getInStore')), share(a.name, appLink(a.id))];
  const shots = a => a.shots.length > 0 && h('div', { class: 'strip', tabindex: 0, role: 'group', 'aria-label': W('photo', { name: a.name }), key: 'shots' }, a.shots.map(x => h('button', { type: 'button', key: x, 'data-src': x }, h('img', { src: x, alt: W('photo', { name: a.name }), loading: 'lazy' }))));
  return { t, W, mb, bar, foot, facts, get, buttons, share, shots };
}

export const find = { q: '', cat: '' };
export function render(s, lang, quiet) {
  const { site } = s, { t, W, bar, foot, facts, get, buttons, share, shots } = kit(s, lang, true), D = d => day(d, lang), c = site.contact;
  document.title = t(site.site.title); document.querySelector('meta[name=description]').content = t(site.site.description);
  const cats = [...new Set(s.apps.map(a => a.category).filter(Boolean))], norm = x => x.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ').trim(), q = norm(find.q);
  const hits = s.apps.filter(a => (!find.cat || a.category === find.cat) && q.split(' ').every(w => norm([a.name, ...Object.values(a.summary), a.category].join(' ')).includes(w)));
  const rows = [c.whatsapp && h('a', { key: 'w', href: 'https://wa.me/' + c.whatsapp.replace(/\D/g, '').replace(/^(\d{10})$/, '91$1') }, 'WhatsApp ' + c.whatsapp), c.email && h('a', { key: 'e', href: 'mailto:' + c.email }, c.email), c.links.map(l => h('a', { key: l.link, href: l.link }, l.name))].flat().filter(Boolean);
  const others = s.apps.filter(a => a !== s.store), tones = ['paper', ...others.map(a => look(s, a)), ...s.soon.map((_, i) => ['navy', 'red'][i % 2]), 'paper'];
  const block = a => h('article', { class: 'block t-' + look(s, a), key: a.id }, h('div', { class: 'in' }, h('div', { class: 'say' },
    h('a', { class: 'tile', href: appLink(a.id), 'aria-hidden': 'true', tabindex: -1 }, a.icon && h('img', { src: a.icon, alt: '', loading: 'lazy', style: `view-transition-name:${vt(a.id)}` })), h('h2', null, h('a', { href: appLink(a.id) }, a.name)), h('p', { class: 'lead' }, t(a.summary)), facts(a), h('div', { class: 'acts' }, buttons(a)), h('a', { class: 'more', href: appLink(a.id) }, W('appPage'))), shots(a)));
  const next = (x, i) => h('article', { class: 'block t-' + tones[1 + others.length + i], key: 'soon' + i }, h('div', { class: 'in' }, h('div', { class: 'say' }, h('span', { class: 'tile ask' }, '?'), h('h2', null, t(x.name)), h('p', { class: 'lead' }, t(x.text)), h('p', { class: 'facts' }, h('span', null, W('soon')), x.date && h('span', null, D(x.date))))));
  const mixed = [...others.map(block), ...s.soon.map(next)].flatMap((b, i) => [seam(tones[i], tones[i + 1], i + 1), b]);
  const byId = Object.fromEntries(s.apps.map(a => [a.id, a]));

  const page = h('main', { id: 'page' }, s.fest && garland(s.fest.id),
    h('section', { id: 'home', class: 'hero' }, mosaic(s, appLink, W('allApps')), h('div', { class: 'words' },
      s.fest && h('p', { class: 'wish', key: s.fest.id }, h('b', null, t(s.fest.wish)), h('span', null, t(s.fest.line)), h('a', { href: 'card/' }, W('card'))),
      h('h1', null, t(site.home.title)), h('p', { class: 'lead' }, t(site.home.text)), h('div', { class: 'acts' }, get(), h('a', { class: 'btn plain', href: '#apps' }, t(site.menu.apps))), h('p', { class: 'hint' }, t(site.home.hint)))),
    h('section', { id: 'apps' }, h('div', { class: 'in find' }, h('h2', null, t(site.apps.title)), site.apps.search && s.apps.length > 1 && [
      h('input', { id: 'find', type: 'search', placeholder: W('search'), 'aria-label': W('search'), autocomplete: 'off' }), cats.length > 1 && h('div', { class: 'cats' }, ['', ...cats].map(c => h('button', { type: 'button', key: 'c' + c, 'data-cat': c, 'aria-pressed': String(find.cat === c) }, c ? t(s.pages.categories?.[c]) || c : W('all')))),
      h('ul', { class: 'rows' }, hits.map(a => h('li', { key: a.id }, h('a', { href: appLink(a.id) }, h('span', { class: 'tile' }, a.icon && h('img', { src: a.icon, alt: '' })), h('span', null, h('b', null, a.name), t(a.summary)))))), !hits.length && h('p', { key: 'no' }, W('nothing'))]), !s.apps.length && h('p', { class: 'in', key: 'none' }, W('noApps')), mixed, seam(tones.at(-2), 'paper', 99)),
    h('section', { id: 'news', class: 'in two' }, h('div', null, h('h2', null, t(site.news.title)),
      s.news.length ? h('ul', { class: 'news' }, s.news.slice(0, 6).map(n => h('li', { key: n.id }, h('span', { class: 'tile' }, h('img', { src: byId[n.app]?.icon || 'images/icon-192.png', alt: '', loading: 'lazy' })), h('div', null, h('h3', null, t(n.title)), n.date && h('time', { datetime: n.date }, D(n.date)), paras(t(n.text)).filter(p => !/^what('s| is) new in/i.test(p.textContent)).slice(0, 3))))) : h('p', { key: 'none' }, t(site.news.empty))),
      s.coming.length > 0 && h('div', { key: 'fest' }, h('h2', null, W('festivals')), h('p', null, W('festText')),
        h('ul', { class: 'fests' }, s.coming.map(f => h('li', { key: f.id + f.a }, h('span', { style: `background:${site.festivals.list[f.id].color}` }, h('img', { src: mark(f.id), alt: '' })), h('div', null, h('h3', null, t(f.name)), h('time', { datetime: f.a }, D(f.a))), h('b', null, f.left === 0 ? W('now') : f.left === 1 ? W('inDay') : W('inDays', { n: f.left }))))), h('a', { class: 'btn plain', href: 'card/' }, W('card')))),
    s.photos.length > 0 && h('section', { id: 'gallery', class: 'in', key: 'gallery' }, h('h2', null, t(site.gallery.title)), h('div', { class: 'strip', tabindex: 0, role: 'group', 'aria-label': t(site.gallery.title) }, s.photos.map(p => h('button', { type: 'button', key: p.id, 'data-src': p.src }, h('img', { src: p.src, alt: t(p.caption), loading: 'lazy' }))))),
    h('section', { id: 'about', class: 'in' }, h('h2', null, t(site.about.title)), h('p', { class: 'lead' }, t(site.about.text)), h('dl', null, site.about.points.map((p, i) => h('div', { key: i }, h('dt', null, t(p.title)), h('dd', null, t(p.text)))))),
    h('section', { id: 'contact' }, seam('paper', 'red', 41), h('div', { class: 'block t-red' }, h('div', { class: 'in' }, h('div', { class: 'say' }, h('span', { class: 'tile' }, h('img', { src: s.store?.icon || 'images/icon-512.png', alt: '', loading: 'lazy', style: s.store ? `view-transition-name:${vt(s.store.id)}` : null })), h('h2', null, t(c.title)), h('p', { class: 'lead' }, t(c.text)), s.store && facts(s.store),
      h('div', { class: 'acts' }, get(), share(site.site.name, './'), h('button', { type: 'button', class: 'btn plain', 'data-add': '1' }, W('addHome')))), h('div', { class: 'how' }, h('ol', null, c.steps.map((x, i) => h('li', { key: i }, t(x)))),
      h('details', { key: 'qr' }, h('summary', null, W('qr')), h('div', { class: 'qr', 'data-qr': './' }), h('p', null, W('qrText'))), rows.length > 0 && h('div', { class: 'links', key: 'rows' }, rows)))), seam('red', 'navy', 23)));
  paintAll(bar, page, foot, quiet);
}
export function paintAll(bar, page, foot, quiet) {
  morph(document.getElementById('bar'), bar, quiet); document.getElementById('lang').value = document.documentElement.lang; morph(document.getElementById('page'), page, quiet); morph(document.getElementById('foot'), foot, quiet);
}

export function status(live, lang) {
  const e = document.getElementById('when'), s = live.good?.data; if (!e || !s) return;
  const t = L(lang), m = Math.max(0, Math.floor((Date.now() - live.when()) / 6e4));
  const [k, n] = !live.online ? ['offline'] : m < 1 ? ['justNow'] : m < 60 ? ['minutes', m] : m < 1440 ? ['hours', Math.floor(m / 60)] : ['days', Math.floor(m / 1440)];
  let txt = fill(t(s.words[k]), { n }); if (n === 1 && lang === 'en') txt = txt.replace(/(minute|hour|day)s/, '$1');
  if (e.textContent !== txt) e.textContent = txt;
}
