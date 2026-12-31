// JK Volleyball invitations: ?r=ABCDE opens that room in the game, ?c=ABCDEFGHJK a clan, ?f=ABCDEFGHJK a friend
(() => {
  const q = new URLSearchParams(location.search), $ = i => document.getElementById(i);
  const kind = q.get('c') ? 'clan' : q.get('f') ? 'friend' : 'room', key = { room: 'r', clan: 'c', friend: 'f' }[kind];
  const code = (q.get(key) || '').trim().toUpperCase(), ok = (kind === 'room' ? /^[A-HJ-NP-Z2-9]{5}$/ : /^[A-HJ-NP-Z2-9]{10}$/).test(code), l = ['hi', 'en'].includes(q.get('l')) ? q.get('l') : 'gu', hi = l === 'hi', en = l === 'en', missing = q.get('n') === '1';
  const T = en ? {
    h: 'Come and play in my room', bad: 'This link is not complete', go: 'Open the room', cp: 'Copy the code', done: 'Copied', ht: 'If the game does not open',
    steps: ['Install JK Volleyball 0.4 or newer.', 'Open the game and tap Room.', 'Put in this code and join.'],
    ask: 'No game on your phone? Get it from the friend who called you.', store: 'Get the game from JK Store', phone: 'This game runs on Android phones only.', again: 'Ask your friend to send the link again.'
  } : hi ? {
    h: 'रूम में खेलने आओ', bad: 'लिंक अधूरी है', go: 'रूम खोलो', cp: 'कोड कॉपी करो', done: 'कॉपी हो गया', ht: 'गेम न खुले तो',
    steps: ['फ़ोन में JK Volleyball 0.4 या उससे नया डालो।', 'गेम खोलो और रूम दबाओ।', 'यह कोड डालकर जुड़ो।'],
    ask: 'गेम फ़ोन में नहीं है? जिसने बुलाया उससे लो।', store: 'JK Store से गेम लो', phone: 'यह गेम सिर्फ़ Android फ़ोन पर चलती है।', again: 'जिसने बुलाया उससे लिंक फिर से मँगवाओ।'
  } : {
    h: 'રૂમ માં રમવા આવો', bad: 'લિંક અધૂરી છે', go: 'રૂમ ખોલો', cp: 'કોડ કોપી કરો', done: 'કોપી થઈ ગયો', ht: 'ગેમ ન ખૂલે તો',
    steps: ['ફોન માં JK Volleyball 0.4 કે એનાથી નવી નાખો.', 'ગેમ ખોલો અને રૂમ દબાવો.', 'આ કોડ નાખી ને જોડાઓ.'],
    ask: 'ગેમ ફોન માં નથી? જેણે બોલાવ્યા એની પાસેથી લો.', store: 'JK Store માંથી ગેમ લો', phone: 'આ ગેમ ખાલી Android ફોન પર ચાલે છે.', again: 'જેણે બોલાવ્યા એની પાસે લિંક ફરી મંગાવો.'
  };
  if (kind !== 'room') Object.assign(T, en ? {
    h: kind === 'clan' ? 'Join my clan' : 'Be my friend', go: kind === 'clan' ? 'Open the clan' : 'Add friend',
    steps: ['Install JK Volleyball 0.5 or newer.', kind === 'clan' ? 'In the game, tap Clan, friends.' : 'In the game, tap Clan, friends, then Friends.', 'Put in this code.']
  } : hi ? {
    h: kind === 'clan' ? 'क्लान में आओ' : 'दोस्त बनाओ', go: kind === 'clan' ? 'क्लान खोलो' : 'दोस्त जोड़ो',
    steps: ['फ़ोन में JK Volleyball 0.5 या उससे नया डालो।', kind === 'clan' ? 'गेम में क्लान, दोस्त दबाओ।' : 'गेम में क्लान, दोस्त दबाओ, फिर दोस्त।', 'यह कोड डालो।']
  } : {
    h: kind === 'clan' ? 'ક્લાન માં આવો' : 'મિત્ર બનાવો', go: kind === 'clan' ? 'ક્લાન ખોલો' : 'મિત્ર ઉમેરો',
    steps: ['ફોન માં JK Volleyball 0.5 કે એનાથી નવી નાખો.', kind === 'clan' ? 'ગેમ માં ક્લાન, મિત્રો દબાવો.' : 'ગેમ માં ક્લાન, મિત્રો દબાવો, પછી મિત્રો.', 'આ કોડ નાખો.']
  });
  document.documentElement.lang = l;
  for (const e of ['contextmenu', 'dragstart']) addEventListener(e, x => x.preventDefault(), true);
  $('h').textContent = ok ? T.h : T.bad; $('ht').textContent = T.ht;
  if (!ok) { $('hl').remove(); $('ht').textContent = T.again; return; }
  if (code.length > 5) $('code').classList.add('ten');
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
  const back = `${location.origin}${location.pathname}?${key}=${code}${l === 'gu' ? '' : '&l=' + l}&n=1`;
  const open = `intent://${kind}/${code}#Intent;scheme=jkvb;S.browser_fallback_url=${encodeURIComponent(back)};end`;
  $('go').textContent = T.go; $('go').href = open; $('go').hidden = false;
  // once the new game is in JK Store this line turns into a link by itself
  fetch('https://raw.githubusercontent.com/jaytailor9395/JK-Store/main/store/apps.json', { cache: 'no-cache' }).then(r => r.json()).then(d => {
    const a = (Array.isArray(d) ? d : d.apps || []).find(x => x.package === 'com.jk.volleyball');
    if (a && Number(a.versionCode) >= (kind === 'room' ? 40 : 50)) { const l = document.createElement('a'); l.href = '../app/com.jk.volleyball/'; l.textContent = T.store; $('get').replaceChildren(l); }
  }).catch(() => {});
  if (missing) { $('help').classList.add('hot'); return; }
  let first = true; try { first = !sessionStorage.getItem('vb' + code); sessionStorage.setItem('vb' + code, '1'); } catch {}
  if (first) location.href = open; // straight into the game; the button is there if the browser wants a tap
})();
