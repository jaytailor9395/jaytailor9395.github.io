// Offline mate chhelli nakal rakhe. Internet hoy tyare hamesha navu j lave.
const C = 'jk-20';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', '404.html', 'help/', 'card/', 'privacy/', 'terms/', 'css/style.css', 'js/main.js', 'js/data.js', 'js/check.js', 'js/ui.js', 'js/actions.js', 'js/page.js', 'js/shapes.js', 'js/art.js',  'images/icon-192.png', 'data/site.json', 'data/pages.json', 'fonts/baloo-bhai-2-latin-wght-normal.woff2', 'fonts/baloo-bhai-2-gujarati-wght-normal.woff2'].map(u => new Request(u, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const key = r => { const u = new URL(r.url); u.search = ''; return u.href; };
async function fresh(r) {
  const c = await caches.open(C);
  try {
    const res = await fetch(r.url, { cache: 'no-cache', mode: r.mode === 'navigate' ? 'same-origin' : r.mode, credentials: 'omit' });
    if (res.ok) c.put(key(r), res.clone());
    return res;
  } catch (err) { const old = await c.match(key(r)); if (old) return old; if (r.mode === 'navigate' && /\/app\/[\w.]+\/?$/.test(new URL(r.url).pathname)) { const any = await c.match(new URL('404.html', self.registration.scope).href); if (any) return any; } throw err; }
}
async function saved(r) {
  const c = await caches.open(C), old = await c.match(key(r));
  const net = fetch(r.url, { mode: 'cors', credentials: 'omit', cache: 'no-cache' }).then(res => { if (res.ok) c.put(key(r), res.clone()); return res; });
  if (old) { net.catch(() => {}); return old; }
  return net;
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !u.protocol.startsWith('http')) return;
  // JSON ne page pote sambhale che (khari khabar pade ke internet che ke nahi)
  if (u.pathname.endsWith('.json')) return;
  if (u.origin === location.origin) return e.respondWith(/\/fonts\//.test(u.pathname) ? saved(r) : fresh(r));
  if (r.destination === 'image' && u.host === 'raw.githubusercontent.com') e.respondWith(saved(r));
});
