// GitHub Action ma chale: site.json khotu hoy to laal nishan, navi website mukay nahi.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { check, checkPages } from '../js/check.js';
const F = 'data/site.json', raw = readFileSync(F, 'utf8');
const fail = (m, line = 1) => { console.log(`::error file=${F},line=${line}::${m}`); process.exitCode = 1; };
let d;
try { d = JSON.parse(raw); } catch (err) {
  const pos = +(/position (\d+)/.exec(err.message)?.[1] ?? raw.length);
  const line = raw.slice(0, pos).split('\n').length;
  fail(`Line ${line} ni aaspas bhul che. Moto bhage , athva " rahi gayu hoy che, athva chhela item pachhi vadharano , hoy che.`, line);
}
if (d) {
  for (const m of check(d)) fail(m);
  const files = existsSync('images') ? readdirSync('images') : [];
  for (const p of d.gallery?.photos ?? []) if (p?.file && !files.includes(p.file)) fail(`images folder ma "${p.file}" nathi. Naam ma nana mota akshar pan sarkha joie.`, raw.slice(0, raw.indexOf(p.file)).split('\n').length);
}
try { for (const m of checkPages(JSON.parse(readFileSync('data/pages.json', 'utf8')))) console.log(`::error file=data/pages.json::${m}`), process.exitCode = 1; } catch (e) { console.log(`::error file=data/pages.json::pages.json ma bhul che: ${e.message}`); process.exitCode = 1; }
console.log(process.exitCode ? 'Bhul mali. Juni sachi website chalu j raheshe.' : 'site.json barabar che.');
