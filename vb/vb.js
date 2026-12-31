// JK Volleyball invitation: https://jaytailor9395.github.io/vb/?r=ABCDE opens that room in the game
(() => {
  const q = new URLSearchParams(location.search), $ = i => document.getElementById(i);
  const code = (q.get('r') || '').trim().toUpperCase(), ok = /^[A-HJ-NP-Z2-9]{5}$/.test(code), hi = q.get('l') === 'hi', missing = q.get('n') === '1';
  const T = hi ? {
    h: 'रूम में खेलने आओ', bad: 'लिंक अधूरी है', go: 'रूम खोलो', cp: 'कोड कॉपी करो', done: 'कॉपी हो गया', ht: 'गेम न खुले तो',
    steps: ['फ़ोन में JK Volleyball 0.4.1 या उससे नया डालो।', 'गेम खोलो और रूम दबाओ।', 'यह कोड डालकर जुड़ो।'],
    ask: 'गेम फ़ोन में नहीं है? जिसने बुलाया उससे लो।', store: 'JK Store से गेम लो', phone: 'यह गेम सिर्फ़ Android फ़ोन पर चलती है।', again: 'जिसने बुलाया उससे लिंक फिर से मँगवाओ।'
  } : {
    h: 'રૂમ માં રમવા આવો', bad: 'લિંક અધૂરી છે', go: 'રૂમ ખોલો', cp: 'કોડ કોપી કરો', done: 'કોપી થઈ ગયો', ht: 'ગેમ ન ખૂલે તો',
    steps: ['ફોન માં JK Volleyball 0.4.1 કે એનાથી નવી નાખો.', 'ગેમ ખોલો અને રૂમ દબાવો.', 'આ કોડ નાખી ને જોડાઓ.'],
    ask: 'ગેમ ફોન માં નથી? જેણે બોલાવ્યા એની પાસેથી લો.', store: 'JK Store માંથી ગેમ લો', phone: 'આ ગેમ ખાલી Android ફોન પર ચાલે છે.', again: 'જેણે બોલાવ્યા એની પાસે લિંક ફરી મંગાવો.'
  };
  document.documentElement.lang = hi ? 'hi' : 'gu';
  for (const e of ['contextmenu', 'dragstart']) addEventListener(e, x => x.preventDefault(), true);
  $('h').textContent = ok ? T.h : T.bad; $('ht').textContent = T.ht;
  if (!ok) { $('hl').remove(); $('ht').textContent = T.again; return; }
  for (const c of code) { const b = document.createElement('b'); b.textContent = c; $('code').append(b); }
  $('code').hidden = false; $('code').setAttribute('aria-label', code);
  for (const s of T.steps) { const l = document.createElement('li'); l.textContent = s; $('hl').append(l); }
  $('cp').textContent = T.cp; $('cp').hidden = false;
  $('cp').onclick = async () => {
    try { await navigator.clipboard.writeText(code); } catch { const t = document.createElement('textarea'); t.value = code; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
    $('cp').textContent = T.done; setTimeout(() => { $('cp').textContent = T.cp; }, 1800);
  };
  $('get').hidden = false; $('get').textContent = T.ask;
  if (!/android/i.test(navigator.userAgent)) { $('ht').textContent = T.phone; return; }
  const back = `${location.origin}${location.pathname}?r=${code}${hi ? '&l=hi' : ''}&n=1`;
  const open = `intent://room/${code}#Intent;scheme=jkvb;S.browser_fallback_url=${encodeURIComponent(back)};end`;
  $('go').textContent = T.go; $('go').href = open; $('go').hidden = false;
  // once the new game is in JK Store this line turns into a link by itself
  fetch('https://raw.githubusercontent.com/jaytailor9395/JK-Store/main/store/apps.json', { cache: 'no-cache' }).then(r => r.json()).then(d => {
    const a = (Array.isArray(d) ? d : d.apps || []).find(x => x.package === 'com.jk.volleyball');
    if (a && Number(a.versionCode) >= 41) { const l = document.createElement('a'); l.href = '../app/com.jk.volleyball/'; l.textContent = T.store; $('get').replaceChildren(l); }
  }).catch(() => {});
  if (missing) { $('help').classList.add('hot'); return; }
  let first = true; try { first = !sessionStorage.getItem('vb' + code); sessionStorage.setItem('vb' + code, '1'); } catch {}
  if (first) location.href = open; // straight into the game; the button is there if the browser wants a tap
})();
