// Updates (new versions) and patches (small fixes inside the app) of every JK app, as two separate lists.
// Everything comes from JK Store's own list, so a new version or patch shows up here by itself.
(() => {
  const RAW = 'https://raw.githubusercontent.com/jaytailor9395/JK-Store/main/', $ = i => document.getElementById(i), q = new URLSearchParams(location.search);
  const W = {
    en: { h: 'Updates and patches', u: 'Updates', p: 'Patches', uw: 'A new version is installed from JK Store and the number changes.', pw: 'A patch arrives by itself when the app opens. The version number stays the same.', all: 'All apps', ver: 'Version {v}', pat: 'Patch {n}', on: 'on version {v}', none: 'Nothing here yet.', fail: 'The list did not load. Check the internet and open the page again.', more: '{n} more', soon: 'Coming soon', wait: 'Loading…' },
    gu: { h: 'અપડેટ અને પેચ', u: 'અપડેટ', p: 'પેચ', uw: 'નવું વર્ઝન JK Store માંથી લાગે છે અને નંબર બદલાય છે.', pw: 'પેચ એપ ખૂલતાં જ જાતે આવે છે. વર્ઝનનો નંબર એ જ રહે છે.', all: 'બધી એપ', ver: 'વર્ઝન {v}', pat: 'પેચ {n}', on: 'વર્ઝન {v} પર', none: 'અહીં હજી કંઈ નથી.', fail: 'યાદી ન આવી. ઇન્ટરનેટ તપાસીને પેજ ફરી ખોલો.', more: 'બીજા {n}', soon: 'જલ્દી આવે છે', wait: 'આવે છે…' },
    hi: { h: 'अपडेट और पैच', u: 'अपडेट', p: 'पैच', uw: 'नया वर्ज़न JK Store से लगता है और नंबर बदलता है।', pw: 'पैच ऐप खुलते ही अपने आप आता है। वर्ज़न का नंबर वही रहता है।', all: 'सारे ऐप', ver: 'वर्ज़न {v}', pat: 'पैच {n}', on: 'वर्ज़न {v} पर', none: 'यहाँ अभी कुछ नहीं है।', fail: 'सूची नहीं आई। इंटरनेट देखकर पेज फिर खोलें।', more: 'और {n}', soon: 'जल्दी आ रहा है', wait: 'आ रहा है…' }
  };
  let lang = 'en', tab = q.get('t') === 'patch' ? 1 : 0, app = (q.get('a') || (/\/app\/([\w.]+)/.exec(q.get('p') || '') || [])[1] || ''), apps = null, bad = false;
  try { const s = localStorage.getItem('jk-lang'); lang = W[s] ? s : W[q.get('l')] ? q.get('l') : lang; } catch { /* storage may be closed */ }
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const f = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
  const lines = x => (Array.isArray(x) ? x : String(x || '').split(/\r?\n/)).map(s => String(s).replace(/^[-•*\s]+/, '').trim()).filter(Boolean);
  const day = d => { const t = new Date(d); return isNaN(t) ? '' : t.toLocaleDateString(lang === 'en' ? 'en-IN' : lang + '-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }); };
  const icon = a => { const i = el('img'); i.alt = ''; i.width = i.height = 48; i.loading = 'lazy'; i.src = a.icon ? new URL(a.icon, RAW).href : '../images/icon-192.png'; return i; };
  function rows() {
    const out = [];
    for (const a of apps) {
      if (app && a.package !== app) continue;
      if (tab === 0) for (const h of a.history || []) out.push({ a, date: h.updated, v: h.versionName, notes: h.words ? h.words[lang] || h.words.gu : lines(h.whatsNew) });
      else for (const p of a.patches || []) out.push({ a, date: p.date, v: p.v, n: p.n, notes: lines((p[lang] && p[lang].length ? p[lang] : p.en) || []) });
    }
    return out.sort((x, y) => String(y.date).localeCompare(String(x.date)) || (y.n || 0) - (x.n || 0));
  }
  function draw() {
    const T = W[lang]; document.documentElement.lang = lang; $('lang').value = lang; $('h').textContent = T.h; document.title = T.h + ' | JK Store';
    $('t0').textContent = T.u; $('t1').textContent = T.p; $('t0').setAttribute('aria-selected', tab === 0); $('t1').setAttribute('aria-selected', tab === 1); $('m').classList.toggle('patch', tab === 1); $('why').textContent = tab ? T.pw : T.uw;
    const L = $('list'); L.replaceChildren();
    if (!apps) { L.append(el('li', 'none', bad ? T.fail : T.wait)); return; }
    const C = $('apps'), at = C.scrollLeft; C.replaceChildren();
    for (const a of [null, ...apps]) { const b = el('button'); b.type = 'button'; if (a) b.append(icon(a)); b.append(a ? a.name : T.all); b.setAttribute('aria-pressed', (a ? a.package : '') === app); b.onclick = () => { app = a ? a.package : ''; go(); }; C.append(b); }
    C.scrollLeft = at;
    const R = rows(); if (!R.length) { L.append(el('li', 'none', T.none)); return; }
    for (const r of R) {
      const li = el('li', 'it'), h = el('h2', '', r.a.name), p = el('p'); if (r.a.soon) h.append(el('span', 'soon', T.soon));
      p.append(el('span', 'v', r.n ? f(T.pat, r) : f(T.ver, r)), (r.n ? '  ' + f(T.on, r) : '') + (day(r.date) ? '  ·  ' + day(r.date) : '')); li.append(icon(r.a), h, p);
      const U = xs => { const u = el('ul'); for (const x of xs) u.append(el('li', '', x)); return u; };
      if (r.notes.length > 6) { li.append(U(r.notes.slice(0, 5))); const d = el('details'); d.append(el('summary', '', f(T.more, { n: r.notes.length - 5 })), U(r.notes.slice(5))); li.append(d); } else if (r.notes.length) li.append(U(r.notes));
      L.append(li);
    }
  }
  function go() { const u = new URLSearchParams(); if (app) u.set('a', app); if (tab) u.set('t', 'patch'); history.replaceState(null, '', location.pathname + (u.size ? '?' + u : '')); draw(); }
  $('t0').onclick = () => { tab = 0; go(); }; $('t1').onclick = () => { tab = 1; go(); };
  $('lang').onchange = e => { lang = e.target.value; try { localStorage.setItem('jk-lang', lang); } catch { /* fine */ } draw(); };
  draw();
  const get = u => fetch(RAW + u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw r.status; return r.json(); });
  get('store/apps.json').then(async d => {
    const l = (d.apps || []).filter(a => /^[\w.]+$/.test(a.package));
    if (!l.some(a => a.package === 'com.jk.volleyball')) try { // the game is on its way to the store: its history is already there
      const v = await get('store/com.jk.volleyball/history.json');
      l.push({ package: 'com.jk.volleyball', name: 'JK Volleyball', icon: 'store/com.jk.volleyball/icon.png', soon: true, history: v.updates.map(x => ({ versionName: x.v, updated: x.date, words: { en: x.en, gu: x.gu, hi: x.hi } })), patches: v.patches });
    } catch { /* then without it */ }
    apps = l; if (app && !l.some(a => a.package === app)) app = ''; draw();
  }).catch(() => { bad = true; draw(); });
})();
