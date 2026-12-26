// Tahevar na chitra: JK Store app na j (Scenery.java) chitra, canvas par.
export const K = { SNOW: 0, BALL: 1, TREE: 2, HAT: 3, GIFT: 4, STAR: 5, KITE: 6, FLAG: 7, BALLOON: 8, MOON: 9, LAMP: 10, TRISHUL: 11, DAMRU: 12, LEAF: 13, SPLAT: 14, THREAD: 15, FEATHER: 16, POT: 17, MODAK: 18, FLOWER: 19, STICKS: 20, GARBO: 21, BOW: 22, DIYA: 23, RANGOLI: 24, CONE: 25, BIT: 26, PETAL: 27, FIRE: 28 };
const { SNOW, BALL, TREE, HAT, GIFT, STAR, KITE, FLAG, BALLOON, MOON, LAMP, TRISHUL, DAMRU, LEAF, SPLAT, THREAD, FEATHER, POT, MODAK, FLOWER, STICKS, GARBO, BOW, DIYA, RANGOLI, CONE, BIT, PETAL } = K;
export const GAY = [0xFFE5383B, 0xFFFFB703, 0xFF2A9D5B, 0xFF1D8FE1, 0xFFB5179E, 0xFFFF7A1A, 0xFF14B8A6];
const SAFFRON = 0xFFFF671F, WHITE = 0xFFFFFFFF, GREEN = 0xFF046A38, NAVY = 0xFF06038D, GOLD = 0xFFF6C445, PI = Math.PI, { sin, cos } = Math, snow = WHITE;
let g, path, stroke;
const css = c => `rgba(${c >>> 16 & 255},${c >>> 8 & 255},${c & 255},${(c >>> 24) / 255})`;
const fill = c => { stroke = false; g.fillStyle = css(c); }, line = (c, w) => { stroke = true; g.strokeStyle = css(c); g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; };
const put = p => (stroke ? g.stroke(p) : g.fill(p));
const c = { save: () => g.save(), restore: () => g.restore(), translate: (x, y) => g.translate(x, y), rotate: d => g.rotate(d * PI / 180), scale: (x, y) => g.scale(x, y) };
const q = { rewind() { path = new Path2D(); }, moveTo(x, y) { path.moveTo(x, y); }, lineTo(x, y) { path.lineTo(x, y); }, cubicTo(...a) { path.bezierCurveTo(...a); return q; }, quadTo(...a) { path.quadraticCurveTo(...a); return q; }, close() { path.closePath(); } };
const draw = () => put(path), to = (x, y) => { q.rewind(); q.moveTo(x, y); return q; };
const dot = (x, y, r) => { const p = new Path2D(); p.arc(x, y, Math.max(0, r), 0, PI * 2); put(p); }, seg = (x, y, u, v) => { const p = new Path2D(); p.moveTo(x, y); p.lineTo(u, v); g.stroke(p); };
const box = (l, t, r, b, k) => { const p = new Path2D(); p.roundRect(l, t, r - l, b - t, k); put(p); }, rect = (l, t, r, b) => { const p = new Path2D(); p.rect(l, t, r - l, b - t); put(p); };
const poly = (...f) => { q.rewind(); q.moveTo(f[0], f[1]); for (let i = 2; i < f.length; i += 2) q.lineTo(f[i], f[i + 1]); q.close(); draw(); };
export const rnd = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
/** ctx ma ek chitra. half = ketla ekam sudhi (chitra 24 ekam nu che). */
export function art(ctx, size, kind, seed = 0, half = 13, t = 2.6) { g = ctx; g.save(); g.translate(size / 2, size / 2); sprite(kind, 0, 0, size / 2 / half * 24, 0, t, seed); g.restore(); }


function sprite(kind, x, y, size, turn, t, seed) {
    c.save();
    c.translate(x, y);
    if (turn != 0) c.rotate(turn);
    let s = size / 24;
    c.scale(s, s);
    let col = GAY[Math.abs(seed) % GAY.length], col2 = GAY[Math.abs(seed + 3) % GAY.length];
    switch (kind) {
        case SNOW:
            line(snow, 1.5);
            for (let i = 0; i < 6; i++) {
                c.save(); c.rotate(i * 60); seg(0, 0, 0, -10); seg(0, -6, -3, -9); seg(0, -6, 3, -9); c.restore();
            }
            break;
        case BALL:
            line(GOLD, 1); seg(0, -12, 0, -8);
            fill(GOLD); box(-2.2, -9, 2.2, -6, 1);
            fill(col); dot(0, 1, 7.6);
            line(0x66FFFFFF, 1.6); q.rewind(); q.moveTo(-4.6, -.5); q.cubicTo(-4.2, -3, -2.6, -4.4, -1, -4.8); draw();
            break;
        case TREE:
            fill(0xFF7A4A21); box(-1.8, 7, 1.8, 12, .5);
            fill(0xFF1E8A50); poly(0, -11, 5.5, -3, -5.5, -3); poly(0, -6, 7.5, 3, -7.5, 3); poly(0, 0, 9.5, 9, -9.5, 9);
            for (let i = 0; i < 7; i++) { fill(GAY[i]); dot(-6 + rnd(i + 3) * 12 * (.4 + i / 11), -4 + i * 1.9, .85 + .35 * sin(t * 5 + i * 2)); }
            fill(GOLD); star(0, -11.4, 2.8, 1.2, 5);
            break;
        case HAT:
            fill(0xFFD62828); to(-9, 5).cubicTo(-7, -6, -1, -11, 5, -9); q.cubicTo(9, -8, 10.5, -4, 10, -.5); q.cubicTo(8, -3.5, 6, -4, 5.5, -3); q.cubicTo(8, 0, 8.6, 3, 9, 5); q.close(); draw();
            fill(WHITE); box(-11, 3.4, 11, 8.6, 2.6); dot(10, .8, 2.7);
            break;
        case GIFT:
            fill(col); box(-9, -3, 9, 10, 1.4); box(-10, -6, 10, -1.5, 1.2);
            fill(GOLD); rect(-1.6, -6, 1.6, 10);
            line(GOLD, 1.8); to(0, -6).cubicTo(-8, -13, -9, -5, 0, -6); q.cubicTo(8, -13, 9, -5, 0, -6); draw();
            break;
        case STAR:
            let tw = .65 + .35 * sin(t * 4 + seed);
            fill(GOLD); star(0, 0, 9 * tw, 2.6 * tw, 4);
            break;
        case KITE:
            line(0x99FFFFFF, .7); to(0, 9).cubicTo(3 + 2 * sin(t * 3 + seed), 14, -4, 17, 1 + 3 * sin(t * 3 + seed), 24); draw();
            fill(col); poly(0, -11, 9, -1, 0, 9, -9, -1);
            fill(col2); poly(0, -11, 9, -1, 0, -1); poly(0, 9, -9, -1, 0, -1);
            line(0x88FFFFFF, .8); seg(0, -11, 0, 9); to(-9, -1).quadTo(0, -6, 9, -1); draw();
            fill(col2); poly(0, 9, 2.6, 13, -2.6, 13);
            break;
        case FLAG:
            let w0 = .7 * sin(t * 4 + seed);
            fill(SAFFRON); q.rewind(); band(-9, w0); draw(); fill(WHITE); q.rewind(); band(-4.4, w0); draw(); fill(GREEN); q.rewind(); band(.2, w0); draw();
            line(NAVY, .5); dot(1.6, -2, 1.75); for (let i = 0; i < 12; i++) seg(1.6, -2, 1.6 + 1.7 * cos(i * PI / 6), -2 + 1.7 * sin(i * PI / 6));
            line(0xFFE9D8B4, 1.4); seg(-9, -10.5, -9, 12);
            break;
        case BALLOON:
            let b = seed % 3 == 0 ? SAFFRON : seed % 3 == 1 ? WHITE : 0xFF138A4B;
            line(0x88FFFFFF, .6); to(0, 7).cubicTo(2, 10, -2, 13, sin(t * 2 + seed), 18); draw();
            fill(b); to(0, 7).cubicTo(-6, 3, -8, -1, -7, -5); q.cubicTo(-6, -12, 6, -12, 7, -5); q.cubicTo(8, -1, 6, 3, 0, 7); draw(); poly(-1.4, 8.4, 1.4, 8.4, 0, 6);
            fill(0x55FFFFFF); c.save(); c.rotate(-25); c.scale(.55, 1); dot(-6, -7, 2.4); c.restore();
            break;
        case MOON:
            fill(0xFFFFE08A); to(4, -10).cubicTo(-12, -12, -13, 10, 4, 10); q.cubicTo(-4, 5, -4, -5, 4, -10); q.close(); draw();
            fill(GOLD); star(6, 0, 3.6, 1.5, 5);
            break;
        case LAMP:
            line(GOLD, 1); seg(0, -12, 0, -8.5);
            fill(GOLD); poly(-3, -6, 3, -6, 0, -9.5); box(-5, -6.4, 5, -4.8, .5); box(-5, 6.4, 5, 8, .5); poly(-1.6, 8, 1.6, 8, 0, 11);
            fill(0xFFFFF0B8); to(-4, -5).cubicTo(-7.5, -1, -7.5, 3, -4, 6.6); q.lineTo(4, 6.6); q.cubicTo(7.5, 3, 7.5, -1, 4, -5); q.close(); draw();
            fill(0xFFFF9F1C); flame(0, 3.4, 3.4, t, seed);
            line(GOLD, .8); seg(0, -5, 0, -2); to(-4, -5).cubicTo(-7.5, -1, -7.5, 3, -4, 6.6); draw(); to(4, -5).cubicTo(7.5, -1, 7.5, 3, 4, 6.6); draw();
            break;
        case TRISHUL:
            line(0xFFFFD36B, 1.7); seg(0, -10, 0, 12); to(-6, -8).cubicTo(-7, 0, -4, 1.5, 0, 1.5); q.cubicTo(4, 1.5, 7, 0, 6, -8); draw();
            fill(0xFFFFD36B); poly(0, -12.5, 1.9, -8, -1.9, -8); poly(-6.2, -11, -4.6, -6.6, -8, -7); poly(6.2, -11, 8, -7, 4.6, -6.6);
            break;
        case DAMRU:
            c.rotate(sin(t * 9 + seed) * 12);
            fill(0xFFB5541C); poly(-8, -7, 0, 0, -8, 7); poly(8, -7, 0, 0, 8, 7);
            line(0xFFFFE3B0, .7); for (let i = -2; i < 3; i++) { seg(-8, i * 3, 0, 0); seg(8, i * 3, 0, 0); }
            fill(0xFFFFF1D6); box(-9.6, -7.8, -7.4, 7.8, 1); box(7.4, -7.8, 9.6, 7.8, 1);
            line(0xFFFFD36B, 1); seg(0, 0, 4 * sin(t * 9 + seed), 7); fill(0xFFFFD36B); dot(4 * sin(t * 9 + seed), 7.6, 1.4);
            break;
        case LEAF:
            for (let i = -1; i < 2; i++) {
                c.save(); c.translate(0, 4); c.rotate(i * 62);
                fill(i == 0 ? 0xFF4FB46A : 0xFF378F52); to(0, 0).cubicTo(-5, -5, -4, -10, 0, -14); q.cubicTo(4, -10, 5, -5, 0, 0); draw();
                line(0x55FFFFFF, .5); seg(0, -1, 0, -11); c.restore();
            }
            line(0xFF378F52, 1); seg(0, 4, 0, 10);
            break;
        case SPLAT:
            fill(col); q.rewind();
            for (let i = 0; i <= 48; i++) { let z = i * PI / 24; let r = 7 + 1.9 * sin(z * 5 + seed) + 1.3 * sin(z * 3 + seed * 2); if (i == 0) q.moveTo(r, 0); else q.lineTo(r * cos(z), r * sin(z)); }
            q.close(); draw();
            for (let i = 0; i < 6; i++) { let z = i * 1.05 + seed; dot(11 * cos(z), 11 * sin(z), .7 + 1.2 * rnd(seed + i)); }
            break;
        case THREAD:
            line(0xFFFFC53D, 1.5); to(-16, 2).quadTo(-10, -2, -6, 0); draw(); to(16, 2).quadTo(10, -2, 6, 0); draw();
            fill(0xFFFFC53D); for (let i = 0; i < 12; i++) dot(6.6 * cos(i * PI / 6), 6.6 * sin(i * PI / 6), 1.9);
            fill(0xFFD62246); dot(0, 0, 5.8); fill(0xFFFFE9A8); for (let i = 0; i < 8; i++) dot(3.8 * cos(i * PI / 4), 3.8 * sin(i * PI / 4), .9);
            fill(0xFF2BA36A); dot(0, 0, 2);
            break;
        case FEATHER:
            line(0xFF7CC26B, .9); to(0, 13).quadTo(1.5, 4, 0, -4); draw();
            for (let i = 0; i < 9; i++) { let y0 = 11 - i * 1.7, l = 3 + i * .55; seg(.6, y0, -l, y0 - 3.4); seg(.6, y0, l + .8, y0 - 3.4); }
            fill(0xFF2F9E61); drop(0, -4.5, 7.6); fill(0xFFD9A441); drop(0, -4, 5.7); fill(0xFF1D9BD1); drop(0, -3.4, 4.1); fill(0xFF14246B); drop(0, -2.8, 2.4);
            break;
        case POT:
            line(0xFFE9D8B4, .9); seg(-5.5, -12, -5, -6); seg(5.5, -12, 5, -6);
            fill(0xFFFFF7E0); dot(-2.8, -7, 2.8); dot(2.4, -7.4, 3); dot(0, -8.6, 2.8);
            fill(0xFFC4622D); to(-5, -5).cubicTo(-13, -1, -10, 11, 0, 11); q.cubicTo(10, 11, 13, -1, 5, -5); q.close(); draw();
            fill(0xFFA84E20); box(-7, -7, 7, -4, 1.4);
            line(0xFFFFE3B0, .9); to(-9.4, 2).quadTo(-6, 5, -3, 2); q.quadTo(0, 5, 3, 2); q.quadTo(6, 5, 9.4, 2); draw();
            break;
        case MODAK:
            fill(0xFFFFF2D2); to(0, -10).cubicTo(1.6, -4, 10, -1, 9.4, 5); q.cubicTo(9, 10, -9, 10, -9.4, 5); q.cubicTo(-10, -1, -1.6, -4, 0, -10); draw();
            line(0xFFE0B877, .9); for (let i = -2; i < 3; i++) { to(i * .5, -7).quadTo(i * 3.6, -1, i * 3.4, 7); draw(); }
            break;
        case FLOWER:
            for (let k = 0; k < 3; k++) { fill(k == 0 ? 0xFFE8590C : k == 1 ? 0xFFFF922B : 0xFFFFC53D); let n = 11 - k * 2; for (let i = 0; i < n; i++) { let z = i * 2 * PI / n + k; dot((7 - k * 2.5) * cos(z), (7 - k * 2.5) * sin(z), 3 - k * .4); } }
            fill(0xFFE8590C); dot(0, 0, 1.7);
            break;
        case STICKS:
            let hit = 8 * Math.abs(sin(t * 5 + seed));
            for (let i = -1; i < 2; i += 2) {
                c.save(); c.rotate(i * (38 + hit)); fill(i < 0 ? 0xFFE5383B : 0xFF14A673); box(-1.7, -12, 1.7, 12, 1.6);
                fill(GOLD); for (let k = -2; k < 3; k++) rect(-1.7, k * 4.4 - .7, 1.7, k * 4.4 + .7); c.restore();
            }
            break;
        case GARBO:
            fill(0x44FFC53D); dot(0, 1, 11.5);
            fill(0xFFBF5324); to(-4, -6).cubicTo(-13, -2, -10, 11, 0, 11); q.cubicTo(10, 11, 13, -2, 4, -6); q.close(); draw(); box(-5.6, -8.4, 5.6, -5.4, 1.2);
            fill(0xFFFFE07A); for (let k = 0; k < 3; k++) for (let i = -2; i < 3; i++) if (Math.abs(i) + (k == 2 ? 1 : 0) < 3) dot(i * 3.1, -1.6 + k * 3.8, .95 + .3 * sin(t * 6 + i + k * 2));
            fill(0xFFFF9F1C); flame(0, -8.4, 3, t, seed);
            break;
        case BOW:
            line(0xFFFFC53D, 1.8); to(-3, -11).cubicTo(9, -8, 9, 8, -3, 11); draw(); line(0xCCFFFFFF, .6); seg(-3, -11, -6, 0); seg(-6, 0, -3, 11);
            line(0xFFFFE9B0, 1.2); seg(-9, 0, 11, 0); fill(0xFFFFE9B0); poly(14, 0, 9.6, -2.6, 9.6, 2.6); poly(-10, 0, -7, -2.4, -5.6, 0, -7, 2.4);
            break;
        case DIYA:
            fill(0x33FFC53D); dot(0, -3.5, 9 + sin(t * 7 + seed));
            flame(0, 1.6, 5.4, t, seed);
            fill(0xFFC4622D); to(-10.5, 1).cubicTo(-7, 11, 7, 11, 10.5, 1); q.cubicTo(5, 3.6, -5, 3.6, -10.5, 1); draw();
            fill(0xFFE38B4F); c.save(); c.scale(1, .22); dot(0, 8, 9.4); c.restore();
            fill(GOLD); for (let i = -2; i < 3; i++) dot(i * 3, 6 - Math.abs(i) * .7, .75);
            break;
        case RANGOLI:
            for (let k = 3; k > 0; k--) { fill(GAY[(k + seed) % GAY.length]); let n = 8; for (let i = 0; i < n; i++) { c.save(); c.rotate(i * 45 + k * 22.5 + turn); to(0, 0).cubicTo(-2.2, -1.6 * k, -2, -3.2 * k, 0, -3.9 * k); q.cubicTo(2, -3.2 * k, 2.2, -1.6 * k, 0, 0); draw(); c.restore(); } }
            fill(WHITE); dot(0, 0, 1.5);
            break;
        case CONE:
            fill(0xFF7C4DFF); poly(0, -11, 8, 8, -8, 8); line(GOLD, 1.6); seg(-2.6, -4, 3.8, -1.6); seg(-5, 1.8, 5.8, 4.6);
            fill(0xFFFF5D8F); dot(0, -11, 3); fill(WHITE); box(-9.4, 6.4, 9.4, 9.6, 1.6);
            break;
        case BIT:
            fill(col); c.save(); c.scale(1, cos(t * 4 + seed)); box(-6, -3.4, 6, 3.4, 1.2); c.restore();
            break;
        case PETAL:
            fill(seed % 2 == 0 ? 0xFFFF8A3D : 0xFFFFC53D); c.save(); c.scale(1, .55 + .45 * sin(t * 2.4 + seed)); to(0, -8).cubicTo(-7, -3, -5, 6, 0, 8); q.cubicTo(5, 6, 7, -3, 0, -8); draw(); c.restore();
            break;
        default: // FIRE: udti chingaari
            fill(0x44FF9F1C); dot(0, 0, 8); fill(0xFFFFD166); dot(0, 0, 3.4);
    }
    c.restore();
}

function band(y, w) {
    q.moveTo(-9, y); q.cubicTo(-4, y - 2.2 - w, 3, y + 2.2 + w, 11, y - .4); q.lineTo(11, y + 4.3); q.cubicTo(3, y + 6.9 + w, -4, y + 2.5 - w, -9, y + 4.7); q.close();
}
function star(x, y, R, r, n) {
    q.rewind();
    for (let i = 0; i < n * 2; i++) { let z = -PI / 2 + i * PI / n; let k = i % 2 == 0 ? R : r; if (i == 0) q.moveTo(x + k * cos(z), y + k * sin(z)); else q.lineTo(x + k * cos(z), y + k * sin(z)); }
    q.close(); draw();
}
function drop(x, y, s) { to(x, y - s).cubicTo(x + s, y - s * .6, x + s, y + s * .7, x, y + s * .85); q.cubicTo(x - s, y + s * .7, x - s, y - s * .6, x, y - s); draw(); }
function flame(x, y, s, t, seed) {
    let k = 1 + .1 * sin(t * 11 + seed * 2), lean = s * .16 * sin(t * 6 + seed);
    fill(0xFFFF9F1C); to(x, y).cubicTo(x - s * .95, y - s * .5, x - s * .35, y - s * 1.2, x + lean, y - s * 2 * k); q.cubicTo(x + s * .35, y - s * 1.2, x + s * .95, y - s * .5, x, y); draw();
    fill(0xFFFFF3B0); to(x, y - s * .1).cubicTo(x - s * .45, y - s * .45, x - s * .15, y - s * .8, x + lean * .5, y - s * 1.2 * k); q.cubicTo(x + s * .15, y - s * .8, x + s * .45, y - s * .45, x, y - s * .1); draw();
}

