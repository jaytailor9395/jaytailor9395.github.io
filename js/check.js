// site.json ni tapas. Website ane GitHub Action banne aa j file vapre che.
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const PAGE_WORDS = ["updated", "contact", "contactText", "contactMail", "help", "privacy", "terms", "appPage", "share", "copied", "qr", "qrText", "needs", "allows", "real", "realText", "pick", "pickText", "checking", "good", "bad", "failed", "versions", "code", "missing", "missingText", "home", "festivals", "festText", "now", "inDays", "inDay", "soon", "addHome", "search", "all", "nothing", "trailer", "worksYes", "worksNo", "worksOther", "card", "cardText", "yourName", "festival", "from", "send", "save", "language", "allApps"];
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const realDate = s => { const d = new Date(s + 'T00:00:00Z'); return !isNaN(d) && d.toISOString().slice(0, 10) === s; };
export const FESTIVALS = ["newyear", "uttarayan", "republic", "eid", "shivratri", "holi", "independence", "rakhi", "janmashtami", "ganesh", "navratri", "dussehra", "diwali", "christmas"];
export const isLink = s => typeof s === 'string' && /^https:\/\/[^\s"'<>]+$/.test(s);

export function check(d) {
  const e = [];
  if (!isObj(d)) return ['site.json khali che athva { } ni andar nathi'];
  const get = p => p.split('.').reduce((o, k) => (o == null ? undefined : o[k]), d);
  const text = (v, p) => {
    if (!isObj(v)) return e.push(`${p}: { "en": "...", "gu": "..." } hovu joie`);
    if (typeof v.en !== 'string' || !v.en.trim()) e.push(`${p}.en: English lakhan khali che`);
    for (const l of ['gu', 'hi']) if (l in v && typeof v[l] !== 'string') e.push(`${p}.${l}: lakhan " " ni andar hovu joie`);
  };
  const list = p => { const v = get(p); if (!Array.isArray(v)) { e.push(`${p}: [ ] list hovi joie`); return []; } return v; };
  const num = (p, a, b) => { const v = get(p); if (typeof v !== 'number' || v < a || v > b) e.push(`${p}: ${a} thi ${b} vachche no aankdo joie, " " vagar`); };
  const bool = p => { if (typeof get(p) !== 'boolean') e.push(`${p}: true athva false joie, " " vagar`); };

  for (const s of ['site', 'colors', 'menu', 'home', 'about', 'apps', 'news', 'gallery', 'contact', 'footer', 'words', 'festivals'])
    if (!isObj(d[s])) e.push(`"${s}" no akho bhag nathi`);
  if (e.length) return e;

  bool('festivals.show'); num('festivals.daysAround', 0, 15); for (const k of ['today', 'tomorrow', 'days', 'after']) text(get('festivals.words.' + k), 'festivals.words.' + k);
  if (!isObj(d.festivals.list)) e.push('festivals.list nathi');
  for (const [k, f] of Object.entries(d.festivals.list || {})) {
    const p = `festivals.list.${k}`; if (!FESTIVALS.includes(k)) e.push(`${p}: aa naam ni design nathi`); text(f?.wish, `${p}.wish`); text(f?.name, `${p}.name`);
    for (const c of ['color', 'sign']) if (!/^#[0-9a-f]{6}$/i.test(f?.[c] || '')) e.push(`${p}.${c}: rang "#C8321A" jevo hovo joie`);
    if (!Array.isArray(f?.dates)) e.push(`${p}.dates: [ ] list hovi joie`); else for (const x of f.dates) { const [a, b = a] = String(x).split(' '); if (![a, b].every(y => DATE.test(y) && realDate(y)) || b < a) e.push(`${p}.dates: "${x}" barabar nathi. "2027-01-14" athva "2027-10-29 2027-10-30" jevu joie`); }
  }
  if (typeof d.site.name !== 'string' || !d.site.name.trim()) e.push('site.name: naam khali che');
  text(d.site.title, 'site.title'); text(d.site.description, 'site.description');
  if (!isLink(d.site.address)) e.push('site.address: https:// thi sharu thati link joie');
  if (!['en', 'gu', 'hi'].includes(d.site.language)) e.push('site.language: "en", "gu" athva "hi" joie');
  if (d.site.googleCode && !/^[\w-]{20,100}$/.test(d.site.googleCode)) e.push('site.googleCode: Google e apelo khali code joie, <meta ...> nahi');
  num('site.checkEverySeconds', 20, 3600);
  for (const k of ['red', 'amber', 'teal', 'navy', 'soft', 'text', 'paper'])
    if (!/^#[0-9a-f]{6}$/i.test(d.colors[k] || '')) e.push(`colors.${k}: rang "#C8321A" jevo hovo joie`);
  bool('apps.search');
  for (const [k, v] of Object.entries(d.apps.look || {})) if (!['red', 'amber', 'teal', 'navy'].includes(v)) e.push(`apps.look.${k}: "red", "amber", "teal" athva "navy" joie`);
  for (const k of ['home', 'about', 'apps', 'news', 'gallery', 'contact']) text(d.menu[k], `menu.${k}`);
  for (const p of ['home.title', 'home.text', 'home.hint', 'about.title', 'about.text', 'apps.title', 'news.title', 'news.empty', 'gallery.title', 'contact.title', 'contact.text', 'footer.madeIn', 'footer.credits']) text(get(p), p);
  for (const k of ['menu', 'close', 'skip', 'download', 'getInStore', 'version', 'downloads', 'size', 'more', 'whatsNew', 'newVersion', 'noApps', 'justNow', 'minutes', 'hours', 'days', 'offline', 'photo']) text(d.words[k], `words.${k}`);
  list('about.points').forEach((x, i) => { text(x?.title, `about.points[${i + 1}].title`); text(x?.text, `about.points[${i + 1}].text`); });
  if (d.apps.list && !isLink(d.apps.list)) e.push('apps.list: https:// link joie');
  if (d.apps.list && !(isLink(d.apps.files) && d.apps.files.endsWith('/'))) e.push('apps.files: https:// link joie, chhele / sathe');
  bool('apps.directDownload'); list('apps.hide'); bool('news.fromApps'); bool('gallery.fromApps');
  for (const [k, w] of Object.entries(d.apps.words || {})) for (const f of ['summary', 'description']) if (w?.[f]) text(w[f], `apps.words.${k}.${f}`);
  list('news.items').forEach((x, i) => {
    const p = `news.items[${i + 1}]`; text(x?.title, `${p}.title`); text(x?.text, `${p}.text`);
    for (const k of ['start', 'end']) if (x?.[k] && !(DATE.test(x[k]) && realDate(x[k]))) e.push(`${p}.${k}: tarikh "2026-12-25" jevi joie (varsh-mahino-divas)`);
    if (x?.start && x?.end && x.start > x.end) e.push(`${p}: bandh tarikh sharu tarikh pehla che`);
  });
  list('soon').forEach((x, i) => { const p = `soon[${i + 1}]`; text(x?.name, `${p}.name`); text(x?.text, `${p}.text`); if (x?.date && !(DATE.test(x.date) && realDate(x.date))) e.push(`${p}.date: tarikh "2027-01-31" jevi joie`); });
  list('gallery.photos').forEach((x, i) => {
    const p = `gallery.photos[${i + 1}]`;
    if (typeof x?.file !== 'string' || !/^[^/\\:?#]+\.(jpe?g|png|webp)$/i.test(x.file)) e.push(`${p}.file: "photo.jpg" jevu khali file nu naam joie`);
    text(x?.caption, `${p}.caption`);
  });
  list('contact.steps').forEach((x, i) => text(x, `contact.steps[${i + 1}]`));
  if (d.contact.whatsapp && !/^\+?\d{10,15}$/.test(d.contact.whatsapp)) e.push('contact.whatsapp: khali aankda joie, jem ke "919876543210"');
  if (d.contact.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.contact.email)) e.push('contact.email: email barabar nathi');
  list('contact.links').forEach((x, i) => { if (!x?.name || !isLink(x?.link)) e.push(`contact.links[${i + 1}]: "name" ane https:// "link" joie`); });
  return e;
}

/** data/pages.json: Privacy, Terms, Help ane app page na shabdo. */
export function checkPages(d) {
  const e = [], text = (v, p) => { if (!isObj(v) || typeof v.en !== 'string' || !v.en.trim() || ['gu', 'hi'].some(l => l in v && typeof v[l] !== 'string')) e.push(`${p}: { "en": "...", "gu": "..." } hovu joie`); };
  if (!isObj(d)) return ['pages.json khali che athva { } ni andar nathi'];
  if (!DATE.test(d.updated || '') || !realDate(d.updated)) e.push('updated: tarikh "2026-12-25" jevi joie');
  for (const k of ['privacy', 'terms', 'help']) { text(d[k]?.title, `${k}.title`); text(d[k]?.lead, `${k}.lead`); if (!Array.isArray(d[k]?.parts)) e.push(`${k}.parts: [ ] list hovi joie`); else d[k].parts.forEach((x, i) => { text(x?.title, `${k}.parts[${i + 1}].title`); text(x?.text, `${k}.parts[${i + 1}].text`); }); }
  for (const k of PAGE_WORDS) text(d.words?.[k], `words.${k}`);
  for (const [k, v] of Object.entries(d.permissions || {})) text(v, `permissions.${k}`);
  return e;
}
