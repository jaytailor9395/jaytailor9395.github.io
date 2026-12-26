// Website no aakaar: badhi app na icon je 4 rang ane saral aakaar thi banya che e j. Nana chorsa bhega thai ne chitra bane.
import { art, K } from './art.js';
import { h } from './ui.js';
// darek aakaar 100x100 ma, kai icon mathi avyo e baju ma
const S = {
  quarter: 'M0 0H100A100 100 0 0 1 0 100Z', half: 'M0 50A50 50 0 0 1 100 50V100H0Z', dot: 'M50 14A36 36 0 1 1 49.9 14Z', wedge: 'M0 100L100 0V100Z',
  plus: 'M42 20h16v22h22v16H58v22H42V58H20V42h22Z', equal: 'M20 30h60v15H20ZM20 55h60v15H20Z', cross: 'M30 19L50 39 70 19 81 30 61 50 81 70 70 81 50 61 30 81 19 70 39 50 19 30Z',   // JK Calculator
  dice: [[27, 27], [73, 27], [50, 50], [27, 73], [73, 73]].map(([x, y]) => `M${x} ${y - 10}a10 10 0 1 1-.1 0Z`).join(''), pawn: 'M50 12A19 19 0 0 1 61 47L78 88H22L39 47A19 19 0 0 1 50 12Z',         // JK Ludo
  lights: 'M22 36a14 14 0 1 1-.1 0ZM78 36a14 14 0 1 1-.1 0ZM42 44h16a6 6 0 0 1 0 12H42a6 6 0 0 1 0-12Z', hood: 'M0 100V62A34 34 0 0 1 34 28H66A34 34 0 0 1 100 62V100Z',                    // JK Car Game
  arch: 'M14 100V54A36 36 0 0 1 86 54V100H66V56A16 16 0 0 0 34 56V100Z', leaf: 'M0 0H50A50 50 0 0 1 100 50V100H50A50 50 0 0 1 0 50Z'                                                    // JK Store ni bag
};
const NAMES = Object.keys(S), COLORS = ['red', 'amber', 'teal', 'navy', 'soft'], FRONT = { red: ['amber', 'soft', 'navy'], amber: ['red', 'navy', 'teal'], teal: ['amber', 'soft', 'red'], navy: ['amber', 'red', 'soft'], soft: ['red', 'teal', 'navy', 'amber'] };
const random = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
const NS = 'http://www.w3.org/2000/svg';
const svg = (name, fg, turn) => { const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'); s.setAttribute('viewBox', '0 0 100 100'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('style', `--t:${turn * 90}deg`); p.setAttribute('d', S[name]); p.setAttribute('fill', `var(--${fg})`); s.append(p); return s; };

const MARK = { newyear: K.CONE, uttarayan: K.KITE, republic: K.FLAG, eid: K.MOON, shivratri: K.TRISHUL, holi: K.SPLAT, independence: K.FLAG, rakhi: K.THREAD, janmashtami: K.FEATHER, ganesh: K.MODAK, navratri: K.STICKS, dussehra: K.BOW, diwali: K.DIYA, christmas: K.HAT };
const MORE = { newyear: [K.BALLOON, K.STAR, K.BALL], uttarayan: [K.KITE, K.KITE, K.KITE], republic: [K.BALLOON, K.FLAG, K.PETAL], eid: [K.LAMP, K.STAR, K.MOON], shivratri: [K.DAMRU, K.LEAF, K.MOON], holi: [K.SPLAT, K.BALLOON, K.SPLAT], independence: [K.FLAG, K.BALLOON, K.PETAL], rakhi: [K.THREAD, K.GIFT, K.FLOWER], janmashtami: [K.POT, K.FEATHER, K.MOON], ganesh: [K.FLOWER, K.MODAK, K.DIYA], navratri: [K.GARBO, K.FLOWER, K.STICKS], dussehra: [K.FLOWER, K.BOW, K.DIYA], diwali: [K.RANGOLI, K.DIYA, K.STAR], christmas: [K.TREE, K.GIFT, K.BALL] };
const HANG = { newyear: K.BALL, uttarayan: K.KITE, republic: K.FLAG, eid: K.LAMP, shivratri: K.LEAF, holi: K.SPLAT, independence: K.FLAG, rakhi: K.FLOWER, janmashtami: K.POT, ganesh: K.FLOWER, navratri: K.GARBO, dussehra: K.FLOWER, diwali: K.DIYA, christmas: K.BALL };
const FIT = { [K.KITE]: 21, [K.THREAD]: 18, [K.BALLOON]: 19, [K.BOW]: 16, [K.FEATHER]: 15, [K.TREE]: 15, [K.RANGOLI]: 14 }, drawn = {};
/** Tahevar nu ek chitra (app na j). */
export const mark = (id, n = -1, seed = 4) => { const k = n < 0 ? MARK[id] : n === 9 ? HANG[id] : MORE[id][n % 3]; return drawn[k + ':' + seed] ||= (() => { const c = document.createElement('canvas'); c.width = c.height = 200; art(c.getContext('2d'), 200, k, seed, FIT[k] || 14); return c.toDataURL(); })(); };

/** Aakaar ne lgta chorsa: aajubaju sarkho rang na ave. */
function pick(r, avoid) { let bg; do bg = COLORS[Math.floor(r() * 5)]; while (avoid.includes(bg)); const f = FRONT[bg]; return [bg, f[Math.floor(r() * f.length)], NAMES[Math.floor(r() * NAMES.length)], Math.floor(r() * 4)]; }

/** Pehli screen: badhi app na icon ane aakaar ek j chitra ma. Navi app ave etle jate ek chorso le. */
export function mosaic(s, link, label) {
  const cols = 6, cells = [], r = random(77), slots = [6, 3, 13, 9, 0, 14, 11, 4, 15, 2, 8, 17, 20, 23, 26, 29, 18, 21], art3 = s.fest ? [1, 10, 12, 19, 27] : [], N = 30, apps = {}; s.apps.slice(0, slots.length).forEach((a, i) => { apps[slots[i]] = a; });
  const bgs = []; for (let i = 0; i < N; i++) {
    const up = bgs[i - cols], left = i % cols ? bgs[i - 1] : '', phone = bgs[i - 4]; const [bg, fg, name, turn] = pick(r, [up, left, phone]);
    if (apps[i]) { const a = apps[i]; bgs.push('paper'); cells.push(h('a', { class: 'cell app', key: 'a' + a.id, href: link(a.id), 'aria-label': a.name, style: `--i:${i}` }, a.icon && h('img', { src: a.icon, alt: '' }))); }
    else if (art3.includes(i)) { bgs.push('fest'); cells.push(h('span', { class: 'cell fest', key: 'f' + i + s.fest.id, style: `--i:${i};background:${s.fest.color}` }, h('img', { src: mark(s.fest.id, art3.indexOf(i) - 1 < 0 ? -1 : art3.indexOf(i) - 1, i % 6), alt: '' }))); }
    else { bgs.push(bg); cells.push(h('button', { class: 'cell', type: 'button', tabindex: -1, key: 's' + i, style: `--i:${i};background:var(--${bg})`, 'data-turn': '' }, svg(name, fg, turn))); }
  }
  return h('div', { class: 'mosaic', role: 'group', 'aria-label': label }, cells);
}
/** Be rang vachche no patto: ek app no rang bija ma bhale. */
export function seam(a, b, seed) {
  const r = random(seed * 991 + 7), kinds = ['quarter', 'half', 'dot', 'wedge', 'leaf', 'quarter', 'arch', 'half']; let last = '';
  return h('div', { class: 'seam', 'aria-hidden': 'true', key: `m${seed}` }, Array.from({ length: 16 }, (_, i) => { let k; do k = kinds[Math.floor(r() * 8)]; while (k === last); last = k; const flip = i % 2; return h('i', { style: `background:var(--${flip ? a : b})` }, svg(k, flip ? b : a, Math.floor(r() * 4))); }));
}
/** Header niche latakti mala. */
export const garland = id => h('div', { class: 'garland', 'aria-hidden': 'true', key: 'g' + id }, Array.from({ length: 30 }, (_, i) => h('i', { style: `--i:${i}` }, h('img', { src: mark(id, 9, i % 7), alt: '' }))));

/** Ek chorso canvas par (card mate). */
export function stamp(g, x, y, n, bg, fg, name, turn, css) { g.save(); g.fillStyle = css(bg); g.fillRect(x, y, n + 1, n + 1); g.translate(x + n / 2, y + n / 2); g.rotate(turn * Math.PI / 2); g.scale(n / 100, n / 100); g.translate(-50, -50); g.fillStyle = css(fg); g.fill(new Path2D(S[name])); g.restore(); }
export const deal = seed => { const r = random(seed), b = []; return (i, cols) => { const c = pick(r, [b[i - cols], i % cols ? b[i - 1] : '']); b[i] = c[0]; return c; }; };

// ---- halan chalan: adke to fare, ane vachche vachche ek pote fare ----
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const turn = c => { const s = c?.querySelector('svg'); if (!s) return; const t = (parseFloat(s.style.getPropertyValue('--t')) || 0) + 90; s.style.setProperty('--t', t + 'deg'); };
export function alive() {
  document.addEventListener('click', e => { const c = e.target.closest('[data-turn]'); if (!c) return; turn(c); const all = [...c.parentElement.children], i = all.indexOf(c), n = getComputedStyle(c.parentElement).gridTemplateColumns.split(' ').length; for (const [j, ms] of [[i - n, 90], [i + n, 90], [i % n ? i - 1 : -1, 130], [(i + 1) % n ? i + 1 : -1, 130]]) if (all[j]) setTimeout(() => turn(all[j]), ms); navigator.vibrate?.(8); });
  setInterval(() => { if (document.hidden || calm.matches || scrollY > innerHeight * .7) return; const l = document.querySelectorAll('.mosaic [data-turn]'); turn(l[Math.floor(Math.random() * l.length)]); }, 1900);
}
