// GitHub Action ma chale: index, Privacy, Terms, Help ane darek app nu page banave (share karta naam ane photo dekhay).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const d = JSON.parse(readFileSync('data/site.json', 'utf8')), P = JSON.parse(readFileSync('data/pages.json', 'utf8'));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), root = d.site.address, base = new URL(root).pathname, share = new URL('images/share.jpg', root).href;
const fill = (f, v) => readFileSync(f, 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => (k === 'body' || k === 'robots' ? v[k] || '' : esc(v[k])))
  .replace('</head>', d.site.googleCode ? `<meta name="google-site-verification" content="${esc(d.site.googleCode)}">\n</head>` : '</head>');
writeFileSync('index.html', fill('tools/index.template.html', { title: d.site.title.en, description: d.site.description.en, address: root, image: share, name: d.site.name, h1: d.home.title.en, lead: d.home.text.en, color: d.colors.paper }));
const urls = [root], page = (dir, v) => { const address = new URL(dir, root).href; mkdirSync(dir, { recursive: true }); writeFileSync(dir + 'index.html', fill('tools/page.template.html', { base, name: d.site.name, color: d.colors.paper, image: share, card: 'summary_large_image', address, here: base + dir, ...v })); urls.push(address); };
const text = l => l.map(x => `<h2>${esc(x.title.en)}</h2><p>${esc(x.text.en)}</p>`).join('');
for (const k of ['privacy', 'terms', 'help']) page(k + '/', { page: k, title: `${P[k].title.en} | ${d.site.name}`, description: P[k].lead.en, h1: P[k].title.en, body: `<p class="lead">${esc(P[k].lead.en)}</p>` + text(P[k].parts) });
page('card/', { page: 'card', title: `${P.words.card.en} | ${d.site.name}`, description: P.words.cardText.en, h1: P.words.card.en, body: `<p class="lead">${esc(P.words.cardText.en)}</p>` });
try {
  const apps = d.apps.list ? (await (await fetch(d.apps.list, { cache: 'no-store' })).json()).apps : [];
  for (const a of apps) if (/^[\w.]+$/.test(a.package) && !d.apps.hide.includes(a.package)) {
    const w = d.apps.words?.[a.package] || {}, sum = w.summary?.en || a.summary || '', img = a.icon ? (a.icon.startsWith('https://') ? a.icon : d.apps.files + a.icon) : share;
    page(`app/${a.package}/`, { page: 'app', title: `${a.name}: ${sum}`, description: (w.description?.en || a.description || sum).split('\n')[0], h1: a.name, image: img, card: 'summary', body: `<p class="lead">${esc(sum)}</p>` });
  }
} catch (e) { console.log('::warning::App ni yaadi na mali, app na page JavaScript thi khulse: ' + e.message); }
writeFileSync('404.html', fill('tools/page.template.html', { base, name: d.site.name, color: d.colors.paper, image: share, card: 'summary_large_image', address: root, here: base, page: 'lost', title: d.site.name, description: d.site.description.en, h1: d.site.name, robots: '<meta name="robots" content="noindex">\n' }));
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${esc(u)}</loc></url>`).join('')}</urlset>\n`);
writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', root).href}\n`);
