// Ninja pemain: satu SkinnedMesh (badan), satu reben kain (verlet) dan satu katana = 3 draw call.
// Semua pos ialah vektor sasaran (tangan, kaki, bilah, badan) yang diadun linear, kemudian diselesaikan dengan IK dua tulang.
// Ruang: hadap +Z, kiri watak = +X, kanan = -X.
import * as THREE from '../vendor/three.module.min.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion();
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const PI = Math.PI, TAU = PI * 2;

/* ---------- warna ---------- */
const INK = 0x2f3344, INK2 = 0x3e4358, INKD = 0x1b1c27, RED = 0xc9281e, REDD = 0x86161a, STEEL = 0x767d90, GOLD = 0xd8a33c,
  WRAP = 0x4a4d5e, WRAPD = 0x34374a, SKIN = 0xe3a577, LEATHER = 0x5a3426;

/* ---------- rangka ---------- */
const B = { hips: 0, spine: 1, chest: 2, head: 3, armR: 4, foreR: 5, handR: 6, armL: 7, foreL: 8, handL: 9, legR: 10, shinR: 11, footR: 12, legL: 13, shinL: 14, footL: 15 };
const SH = 0.212, HX = 0.1;
const JOINT = [[0, .9, 0, -1], [0, 1.0, 0, 0], [0, 1.16, 0, 1], [0, 1.43, 0, 2],
  [-SH, 1.375, 0, 2], [-SH, 1.105, 0, 4], [-SH, .86, 0, 5], [SH, 1.375, 0, 2], [SH, 1.105, 0, 7], [SH, .86, 0, 8],
  [-HX, .87, 0, 0], [-HX, .48, 0, 10], [-HX, .09, 0, 11], [HX, .87, 0, 0], [HX, .48, 0, 13], [HX, .09, 0, 14]];
const LA = .27, LB = .245, LT = .39, LS = .39;

/* ---------- pembina geometri ---------- */
const _c = new THREE.Color();
function finish(pos, col, idx) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
const pushC = (col, hex, k = 1) => { _c.setHex(hex); col.push(_c.r * k, _c.g * k, _c.b * k); };
// gelang: [y, rx, rz, warna | [bawah, atas], cx, cz, p]. Dua warna = sempadan tajam.
function loft(rings, { seg = 12, fold = 0, fk = 5, p = 2, mx = 1 } = {}) {
  const pos = [], col = [], idx = [], rows = [];
  for (const [y, rx, rz, c, cx = 0, cz = 0, pp = p] of rings) for (const [n, hex] of (Array.isArray(c) ? c : [c]).entries()) {
    if (n) rows.push(-1); rows.push(pos.length / 3);
    for (let i = 0; i < seg; i++) {
      const a = i / seg * TAU, s = Math.sin(a), k = Math.cos(a), f = 1 + fold * Math.sin(a * fk + y * 23);
      pos.push((cx + Math.sign(s) * Math.abs(s) ** (2 / pp) * rx * f) * mx, y, cz + Math.sign(k) * Math.abs(k) ** (2 / pp) * rz * f);
      pushC(col, hex, 1 - fold * 4 * (Math.sin(a * fk + y * 23) < 0 ? 1 : 0));
    }
  }
  const quad = (a, b, i, j) => mx > 0 ? idx.push(a + i, a + j, b + j, a + i, b + j, b + i) : idx.push(a + i, b + j, a + j, a + i, b + i, b + j);
  for (let r = 1; r < rows.length; r++) { if (rows[r] < 0 || rows[r - 1] < 0) continue; for (let i = 0; i < seg; i++) quad(rows[r - 1], rows[r], i, (i + 1) % seg); }
  for (const [k, up] of [[0, false], [rings.length - 1, true]]) { // penutup hujung
    const R = rings[k], base = up ? rows[rows.length - 1] : 0, o = pos.length / 3; pos.push((R[4] || 0) * mx, R[0], R[5] || 0);
    pushC(col, Array.isArray(R[3]) ? R[3][up ? R[3].length - 1 : 0] : R[3]);
    for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; (up === mx > 0) ? idx.push(o, base + i, base + j) : idx.push(o, base + j, base + i); }
  }
  return finish(pos, col, idx);
}
// tampalan grid pada permukaan fn(u,v) -> [x,y,z], warna cf(u,v)
function patch(fn, nu, nv, cf) {
  const pos = [], col = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { pos.push(...fn(i / nu, j / nv)); pushC(col, cf(i / nu, j / nv)); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; idx.push(a, a + 1, b + 1, a, b + 1, b); }
  return finish(pos, col, idx);
}
const rbox = (w, h, d, c, p = 4) => loft([[-h / 2, w * .42, d * .42, c], [-h * .4, w / 2, d / 2, c], [h * .4, w / 2, d / 2, c], [h / 2, w * .42, d * .42, c]], { seg: 12, p });
const surf = (rings, p) => (y, a, off = 0) => { // titik pada permukaan loft
  let i = 1; while (i < rings.length - 1 && rings[i][0] < y) i++;
  const A = rings[i - 1], C = rings[i], t = clamp((y - A[0]) / (C[0] - A[0]), 0, 1), s = Math.sin(a), k = Math.cos(a);
  const g = n => lerp(A[n] || 0, C[n] || 0, t);
  return [g(4) + Math.sign(s) * Math.abs(s) ** (2 / p) * (g(1) + off), y, g(5) + Math.sign(k) * Math.abs(k) ** (2 / p) * (g(2) + off)];
};

const TORSO = [[.83, .125, .11, INKD], [.9, .148, .125, INK], [.98, .132, .11, INK], [1.06, .137, .112, INK], [1.16, .163, .124, INK2], [1.27, .19, .132, INK2, 0, -.004],
  [1.345, .195, .124, INK2, 0, -.008], [1.4, .155, .1, INK, 0, -.012], [1.435, .085, .075, INK, 0, -.01], [1.47, .06, .06, INKD]];
const HEAD = []; for (let i = 0; i <= 12; i++) { const t = -1 + i / 6, r = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 2.5)), 1 / 2.3) || .02;
  HEAD.push([1.578 + t * .168, .137 * r * (t < 0 ? 1 - .1 * t * t : 1), .15 * r, t < -.6 ? INKD : INK2, 0, -.012 - .02 * ss(-.2, .8, t)]); }

let GEO = null; // dikongsi antara contoh
function buildGeo() {
  if (GEO) return GEO;
  const parts = [], X = (g, m) => g.applyMatrix4(m), T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  const E = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);
  // pemberat: fn(x,y,z) -> [[tulang, w]...]
  const add = (g, fn) => { const p = g.attributes.position, si = [], sw = []; if (typeof fn === 'number') { const b = fn; fn = () => [[b, 1]]; }
    for (let i = 0; i < p.count; i++) { const w = fn(p.getX(i), p.getY(i), p.getZ(i)); for (let k = 0; k < 4; k++) { si.push(w[k]?.[0] ?? 0); sw.push(w[k]?.[1] ?? 0); } }
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); parts.push(g); };
  const wT = (x, y) => { const a = ss(.94, 1.05, y), b = ss(1.08, 1.23, y); return [[B.hips, 1 - a], [B.spine, a * (1 - b)], [B.chest, a * b]]; };
  const wNeck = (x, y) => { const h = ss(1.41, 1.5, y) * .7; return [[B.chest, 1 - h], [B.head, h]]; };
  const tp = surf(TORSO, 2.3), hp = surf(HEAD, 2);

  /* torso + kain bersilang + tali */
  add(loft(TORSO, { seg: 18, p: 2.3 }), wT);
  const strip = (y0, a0, y1, a1, w, off, c, edge, n = 10) => patch((u, v) => { const y = lerp(y0, y1, u), a = lerp(a0, a1, u), l = Math.hypot(y1 - y0, (a1 - a0) * .15), k = (v - .5) * w;
    return tp(y + k * (a1 - a0) * .15 / l * -1, a + k * (y1 - y0) / l / .15, off + (v > .2 && v < .8 ? .006 : -.004)); }, n, 5, (u, v) => v < .22 || v > .78 ? edge : c);
  add(strip(1.43, -.95, 1.03, .5, .05, .008, RED, REDD), wT); add(strip(1.43, .95, 1.03, -.5, .05, .014, RED, REDD), wT);
  add(strip(1.4, PI + 1.15, 1.0, PI - 1.5, .05, .012, LEATHER, 0x3a2019), wT);         // tali sarung di belakang
  add(strip(1.4, -1.15, 1.04, 1.45, .045, .02, LEATHER, 0x3a2019), wT);               // sambungan di depan
  add(X(rbox(.05, .055, .02, GOLD), E(-.045, 1.255, .152, 0, -.2, -.75)), B.chest);
  // plat belakang berlapis: beri bentuk pada pandangan utama
  for (let k = 0; k < 3; k++) add(patch((u, v) => tp(1.335 - k * .085 - v * .1, PI + (u - .5) * (1.75 - k * .22), .012 + v * .014 - Math.abs(u - .5) ** 3 * .1), 8, 3, (u, v) => v > .8 ? REDD : v < .3 ? INKD : INK), wT);

  /* obi, simpul, tali emas */
  add(loft([[.935, .15, .128, REDD], [.945, .16, .138, [REDD, RED]], [.985, .158, .134, RED], [.99, .163, .139, [RED, GOLD]], [1.005, .163, .139, [GOLD, RED]], [1.01, .157, .133, RED], [1.045, .155, .13, [RED, REDD]], [1.055, .143, .118, REDD]], { seg: 18, p: 2.3 }), wT);
  add(X(rbox(.07, .075, .055, RED), T(0, .995, -.155)), B.hips);
  for (const s of [1, -1]) add(X(loft([[0, .02, .018, REDD], [.03, .042, .024, RED], [.075, .05, .026, RED], [.1, .03, .018, REDD]], { seg: 10 }), E(s * .02, .995, -.16, -.25, 0, -s * 1.25)), B.hips);

  /* skirt berbelah: 4 panel berjurai */
  const wS = (x, y) => { const t = ss(.93, .62, y) * .72, l = ss(-.07, .07, x); return [[B.hips, 1 - t], [B.legL, t * l], [B.legR, t * (1 - l)]]; };
  for (const [a, w, len] of [[0, .52, .3], [PI, .6, .36], [PI / 2, .72, .3], [-PI / 2, .72, .3]]) for (const o of [0, 1])
    add(patch((u, v) => { const q = a + (u - .5) * 2 * w * (1 + v * .1), L = len * (o ? .56 : 1), r = (o ? .012 : 0) + v * L * .26 + .012 * Math.sin(u * PI * 3) * v, d = Math.abs(u - .5) * 2;
      return [Math.sin(q) * (.15 + r), .955 - v * L + d ** 3 * .035 * v, Math.cos(q) * (.132 + r)]; }, 8, 5, (u, v) => v > .82 ? (o ? RED : REDD) : u < .12 || u > .88 ? INKD : o ? INK2 : INK), wS);

  /* kepala: tudung, topeng, mata, ikat kepala */
  add(loft(HEAD, { seg: 18 }), B.head);
  const eyeY = 1.572;
  add(patch((u, v) => hp(eyeY - .033 + v * .062, (u - .5) * 1.95, .001 + .003 * Math.sin(u * PI)), 12, 3, () => SKIN), B.head);
  add(patch((u, v) => { const a = (u - .5) * 2.5, y = 1.44 + v * (.108 - .02 * (1 - Math.abs(u - .5) * 2)) + .02 * Math.exp(-((a / .18) ** 2)) * v; const n = Math.exp(-((a / .24) ** 2)) * ss(.25, .9, v);
    return hp(y, a, .009 + .024 * n); }, 16, 6, (u, v) => v > .86 ? RED : v < .2 ? 0x5a1014 : REDD), B.head);
  for (const s of [1, -1]) {
    const eye = (c, w, h, off, dx = 0) => patch((u, v) => { const a = s * (.36 + dx + (u - .5) * w), top = lerp(.35, 1, u); return hp(eyeY - .008 + (v * top - .35) * h + u * .008, a, off); }, 4, 2, () => c);
    add(eye(0x14100f, .5, .036, .007), B.head); add(eye(0xffffff, .4, .026, .011), B.head); add(eye(0x2a1208, .13, .025, .014, -.03), B.head);
    add(patch((u, v) => hp(eyeY + .014 + u * .024 + v * .011, s * (.14 + u * .55), .012), 4, 1, () => INKD), B.head);
  }
  add(patch((u, v) => hp(1.598 + v * .05 - .008 * Math.sin(v * PI), u * TAU, .008 + .009 * Math.sin(v * PI)), 24, 3, (u, v) => v < .15 || v > .85 ? REDD : RED), B.head);
  add(patch((u, v) => hp(1.603 + v * .042, (u - .5) * 1.05, .02 + .004 * Math.sin(v * PI)), 6, 2, (u, v) => u < .1 || u > .9 ? GOLD : 0xaab2c4), B.head);
  for (const s of [1, -1]) add(patch((u, v) => hp(1.61 + v * .008 + s * 0 + (u) * .02, s * (.02 + u * .14), .026), 2, 1, () => INKD), B.head);
  add(X(rbox(.045, .05, .036, RED), T(0, 1.622, -.182)), B.head);
  add(loft([[1.4, .15, .115, INKD, 0, -.02], [1.43, .118, .115, INK, 0, -.018], [1.48, .098, .1, INK, 0, -.012]], { seg: 14 }), wNeck);
  add(patch((u, v) => [Math.sin((v - .5) * 1.5) * .02 * Math.sin(u * PI), 1.75 - u * .19 + .004, -.03 - Math.sin(u * PI * .5) * .148 - .006], 7, 2, () => INKD), B.head); // jahitan tudung

  /* selendang membalut leher */
  add(patch((u, v) => { const a = u * TAU, t = v * TAU, back = (1 - Math.cos(a)) / 2, r = .041 + .008 * Math.sin(a * 3 + 1), w = 1 + .16 * Math.sin(t * 2 + a * 2);
    return [Math.sin(a) * (.112 + Math.cos(t) * r * w), 1.442 + Math.sin(t) * r * 1.15 * w + .012 * back - .022 * (1 - back), -.008 + Math.cos(a) * (.105 + Math.cos(t) * r * w)]; }, 22, 9, (u, v) => (v * 9 + u * 4 | 0) % 3 ? RED : 0xa81f1c), wNeck);
  add(X(rbox(.085, .075, .06, RED), E(.045, 1.435, -.148, .3, 0, .3)), wNeck);

  /* lengan */
  for (const s of [1, -1]) {
    const L = s > 0, up = L ? B.armL : B.armR, fo = L ? B.foreL : B.foreR, ha = L ? B.handL : B.handR;
    const wA = (x, y) => { const e = ss(1.15, 1.06, y), sh = ss(1.36, 1.44, y) * .4; return [[up, (1 - e) * (1 - sh)], [fo, e], [B.chest, (1 - e) * sh]]; };
    add(loft([[1.435, .03, .04, INK2, SH - .02], [1.415, .062, .064, INK2, SH - .008], [1.36, .077, .078, INK2, SH], [1.28, .07, .073, INK, SH + .002], [1.18, .061, .065, INK, SH], [1.11, .062, .067, INK, SH], [1.075, .066, .07, INKD, SH], [1.06, .054, .058, [INKD, REDD], SH],
      [1.045, .053, .056, [RED, WRAPD], SH], [.99, .05, .055, WRAP, SH], [.93, .043, .047, [WRAP, WRAPD], SH], [.88, .037, .041, [WRAPD, RED], SH], [.86, .038, .042, [RED, INKD], SH], [.845, .03, .034, INKD, SH]].reverse().map(r => (Array.isArray(r[3]) && (r[3] = [r[3][1], r[3][0]]), r)), { seg: 12, fold: .02, mx: s }), wA);
    add(patch((u, v) => { const a = (u - .5) * 2.1, r = .061 - v * .012 + .006 * Math.cos(a * 1.4); return [s * SH + s * Math.cos(a) * r, 1.045 - v * .15 + Math.abs(u - .5) * .03 * (1 - 2 * v), Math.sin(a) * r * 1.08]; }, 6, 3, (u, v) => u < .15 || u > .85 || v < .15 || v > .85 ? GOLD : STEEL), fo);
    // penumbuk: tapak, buku jari, ibu jari
    add(X(loft([[-.052, .024, .03, INKD], [-.04, .036, .044, INK], [-.005, .041, .048, INK2], [.03, .033, .037, INK], [.048, .024, .026, INKD]], { seg: 10, p: 2.8 }), T(s * SH, .808, .003)), ha);
    for (let f = 0; f < 4; f++) add(X(loft([[-.02, .012, .008, INKD], [0, .017, .0115, INK2], [.022, .012, .008, INKD]], { seg: 6 }), E(s * (SH - .024), .785, -.031 + f * .0225, 0, 0, s * .4)), ha);
    add(X(loft([[-.026, .008, .009, INK], [0, .014, .014, INK2], [.026, .011, .012, INK]], { seg: 7 }), E(s * (SH - .034), .822, .036, .5, 0, s * .5)), ha);
    // plat bahu (sode) 3 lapis
    const wP = () => [[up, .62], [B.chest, .38]];
    for (let k = 2; k >= 0; k--) add(patch((u, v) => { const a = (u - .5) * 2.5, r = .09 + k * .011 + v * .026, y = 1.425 - k * .05 - v * .078 + .02 * Math.cos(a) * (1 - v); return [s * (SH - .022 + Math.cos(a) * r), y, Math.sin(a) * r * 1.02]; }, 9, 3, (u, v) => v > .75 ? RED : v < .25 ? INKD : INK2), wP);
    add(patch((u, v) => { const a = (u - .5) * 2.5, r = v * .094; return [s * (SH - .03 + Math.cos(a) * r), 1.462 - .03 * v * v + .012 * Math.cos(a) * v, Math.sin(a) * r]; }, 9, 3, (u, v) => v > .8 ? GOLD : INK2), wP);
  }

  /* kaki */
  for (const s of [1, -1]) {
    const L = s > 0, th = L ? B.legL : B.legR, sn = L ? B.shinL : B.shinR, fb = L ? B.footL : B.footR;
    const wL = (x, y) => { const h = ss(.84, .93, y) * .6, k = ss(.545, .425, y); return [[B.hips, h], [th, (1 - h) * (1 - k)], [sn, (1 - h) * k]]; };
    add(loft([[.075, .035, .042, INKD, HX], [.12, .042, .05, [INKD, RED], HX, -.004], [.145, .044, .053, [RED, WRAPD], HX, -.005], [.2, .051, .06, [WRAPD, WRAP], HX, -.01], [.26, .059, .069, [WRAP, WRAPD], HX, -.014], [.32, .063, .073, [WRAPD, WRAP], HX, -.013], [.365, .061, .069, [WRAP, RED], HX, -.008], [.395, .062, .068, [RED, INKD], HX, -.002],
      [.41, .083, .088, INKD, HX], [.45, .097, .102, INK, HX, .002], [.52, .098, .104, INK, HX, .004], [.62, .104, .11, INK, HX, .002], [.74, .11, .118, INK2, HX - .002], [.85, .1, .114, INK, HX - .008], [.93, .07, .09, INKD, HX - .02]], { seg: 14, fold: .022, fk: 6, mx: s }), wL);
    add(patch((u, v) => { const a = (u - .5) * 1.7, r = .078 - v * .012 - .1 * (u - .5) ** 2 * v; return [s * HX + Math.sin(a) * r, .375 - v * .2 + .02 * Math.cos(a * 2) * (1 - v), Math.cos(a) * (r + .004) - .006]; }, 6, 4, (u, v) => v < .15 ? GOLD : u < .14 || u > .86 || v > .88 ? INKD : STEEL), sn);
    add(X(loft([[-.08, .024, .024, INKD, 0, -.032], [-.066, .04, .042, INK, 0, -.045], [-.02, .046, .056, INK, 0, -.058], [.03, .047, .05, INK, 0, -.052], [.09, .054, .036, INK2, 0, -.038], [.145, .055, .028, INK2, 0, -.03], [.18, .04, .018, INK, 0, -.021]], { seg: 12, p: 2.4 }), E(s * HX, 0, 0, PI / 2, s * 0, 0)), fb);
    add(X(rbox(.112, .016, .26, REDD, 3), T(s * HX, .008, .05)), fb);
    add(X(rbox(.008, .03, .07, INKD), T(s * (HX - .014), .046, .145)), fb);
  }
  /* kantung kunai di pinggul kanan */
  add(X(loft([[-.06, .03, .02, LEATHER], [-.05, .04, .028, LEATHER], [.03, .043, .03, [LEATHER, 0x3a2019]], [.05, .04, .028, 0x3a2019]], { seg: 10, p: 3.5 }), E(-.195, .87, .03, 0, PI / 2, .18)), () => [[B.hips, .6], [B.legR, .4]]);
  for (let k = -1; k < 2; k++) add(X(loft([[0, .006, .006, STEEL], [.05, .006, .006, STEEL], [.052, .013, .005, STEEL], [.072, .013, .005, STEEL]], { seg: 6 }), E(-.187, .91, .03 + k * .022, 0, 0, .18)), () => [[B.hips, .6], [B.legR, .4]]);

  /* sarung pedang: ruang bilah (+Z) dengan lengkung sama, dipasang pada dada */
  const cur = z => .09 * (z / .86) ** 2;
  const saya = [[.055, .025, .034, GOLD], [.08, .025, .034, [GOLD, 0x7a1418]], [.2, .022, .031, [0x7a1418, GOLD]], [.225, .022, .031, [GOLD, 0x8f1a1c]], [.4, .021, .03, 0x8f1a1c], [.6, .02, .029, 0x8f1a1c], [.8, .019, .028, [0x7a1418, GOLD]], [.89, .017, .026, GOLD]].map(r => [r[0], r[1], r[2], r[3], 0, -cur(r[0])]);
  add(X(X(loft(saya, { seg: 10, p: 2.6 }), new THREE.Matrix4().makeRotationX(PI / 2)), MOUNT), B.chest);
  const body = mergeGeometries(parts); parts.forEach(g => g.dispose());

  /* katana: hulu -0.2..0.04, tsuba, bilah 0.06..0.88; mata bilah ke -Y */
  const RX = new THREE.Matrix4().makeRotationX(PI / 2), sp = [], hilt = [[-.2, .014, .019, GOLD], [-.18, .017, .023, [GOLD, RED]]];
  for (let k = 0; k < 7; k++) hilt.push([-.165 + k * .029, .0165, .022, k % 2 ? [INKD, RED] : [RED, INKD]]);
  hilt.push([.035, .017, .023, GOLD], [.045, .017, .023, GOLD]);
  sp.push(X(loft(hilt, { seg: 8, p: 2.6 }), RX), X(loft([[.045, .04, .046, GOLD], [.049, .05, .056, GOLD], [.056, .05, .056, 0xa87722], [.06, .04, .046, GOLD]], { seg: 12 }), RX));
  { const pos = [], col = [], idx = [], n = 9; for (let i = 0; i <= n; i++) { const t = i / n, z = .06 + t * .82, w = i === n ? .001 : .024 - .005 * t, y = cur(z) + (i === n ? .016 : 0), th = i === n ? .001 : .0065;
      for (const [x, yy, c] of [[0, w, 0x8f9bb3], [th, w * .3, 0xb9c5da], [0, -w * 1.15, 0xffffff], [-th, w * .3, 0xb9c5da]]) { pos.push(x, y + yy, z); pushC(col, c); }
      if (i) for (let k = 0; k < 4; k++) { const a = (i - 1) * 4 + k, b = (i - 1) * 4 + (k + 1) % 4; idx.push(a, b, b + 4, a, b + 4, a + 4); } }
    sp.push(finish(pos, col, idx)); }
  return GEO = { body, sword: mergeGeometries(sp) };
}
// kedudukan sarung: hulu terkeluar di bahu kanan, hujung di pinggul kiri
const MOUNT = (() => { const d = V(-.6, .8, -.06).normalize(), z = d.clone().negate(), x = V(0, 0, -1), y = V().crossVectors(z, x).normalize(); x.crossVectors(y, z);
  return new THREE.Matrix4().makeBasis(x, y, z).setPosition(-.3, 1.585, -.2); })();

/* ---------- bahan: Lambert + cahaya tepi + kilat ---------- */
function makeMat(rim) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  m.userData.u = { uRim: { value: new THREE.Color(rim) }, uFlash: { value: new THREE.Color(0xffffff) }, uF: { value: 0 }, uGlow: { value: new THREE.Color(0) } };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, m.userData.u);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uRim,uFlash,uGlow;uniform float uF;')
      .replace('#include <opaque_fragment>', `float rm=1.-saturate(dot(normal,normalize(vViewPosition)));rm=smoothstep(.45,1.,rm)*(.45+.55*saturate(dot(normal,normalize((viewMatrix*vec4(.3,1.,.2,0.)).xyz))));
      outgoingLight+=uRim*rm+diffuseColor.rgb*uGlow+uGlow*.15;outgoingLight=mix(outgoingLight,uFlash*1.4,uF);\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'ninja-rim'; return m;
}

/* ---------- pos ---------- */
const P = { hip: 0, hr: 3, tor: 6, head: 9, rh: 12, lh: 15, bl: 18, lf: 21, rf: 24, two: 27, grip: 28, lp: 29, rp: 30, spin: 31, pitch: 32, eoR: 33, eoL: 34, ko: 35, ly: 36, ry: 37 }, N = 38;
const LEGS = [P.lf, P.lf + 1, P.lf + 2, P.rf, P.rf + 1, P.rf + 2, P.lp, P.rp, P.ko, P.ly, P.ry, P.hip, P.hip + 1, P.hip + 2];
const mk = (o, base) => { const a = base ? base.slice() : new Float32Array(N); for (const k in o) { if (!(k in P)) continue; const v = o[k]; Array.isArray(v) ? v.forEach((x, i) => a[P[k] + i] = x) : a[P[k]] = v; } return a; };
const mix = (out, b, t) => { if (t <= 0) return; for (let i = 0; i < N; i++) out[i] += (b[i] - out[i]) * t; };

// tangan & bilah dalam ruang dada (asal di sendi dada, bahu pada y+0.215); kaki & pinggul dalam ruang watak
const IDLE = mk({ hip: [.012, .885, 0], hr: [0, .1, 0], tor: [.03, -.12, 0], head: [.02, 0, 0], rh: [-.285, -.245, .07], lh: [.285, -.245, .06], bl: [-.35, -.7, .6], lf: [.13, .09, .07], rf: [-.14, .09, -.06], eoR: .5, eoL: .5, ko: .12, ly: .2, ry: -.3 });
const IDLEB = mk({ rh: [-.34, -.2, .02], bl: [-.4, -.72, .35], grip: 1 }, IDLE);
const BATTLE = mk({ hip: [-.02, .745, -.02], hr: [.1, -.35, 0], tor: [.16, -.3, 0], head: [.04, .1, 0], rh: [-.5, -.03, -.06], lh: [.14, .1, .4], bl: [-.78, .42, .3], grip: 1, lf: [.15, .09, .31], rf: [-.2, .09, -.29], eoR: .9, eoL: .7, ko: .35, ly: .1, ry: -.75, rp: .12 });
const UP = mk({ hip: [0, .92, 0], hr: [.12, 0, 0], tor: [.12, -.15, 0], rh: [-.42, -.06, -.2], lh: [.3, .16, .3], bl: [-.5, -.5, -.7], lf: [.11, .5, .2], rf: [-.12, .24, -.24], lp: .55, rp: 1.1, eoR: .8, eoL: .6, ko: .2 });
const FALL = mk({ hip: [0, .9, 0], hr: [.06, 0, 0], tor: [.2, .1, 0], rh: [-.56, .33, -.06], lh: [.56, .36, .02], bl: [-.75, .55, -.4], lf: [.17, .3, .14], rf: [-.17, .2, -.12], lp: .35, rp: .7, eoR: .6, eoL: .6, ko: .35 });
const DASH = mk({ hip: [0, .66, .02], hr: [.62, 0, 0], tor: [.5, 0, 0], head: [-.1, 0, 0], rh: [-.33, -.08, -.4], lh: [.33, -.08, -.4], bl: [-.35, .05, -.95], lf: [.12, .24, .4], rf: [-.12, .3, -.66], lp: -.1, rp: 1.35, eoR: .9, eoL: .9, ko: .25 });

const io = t => t * t * (3 - 2 * t), snap = t => 1 - (1 - t) ** 2.2, acc = t => t * t;
// setiap kunci mewarisi kunci sebelumnya; e = lengkung menuju kunci itu
const clip = (dur, hit, swing, keys, o = {}) => { let p = BATTLE; return { dur, hit, swing, ...o, keys: keys.map(k => ({ t: k.t, e: k.e || io, p: p = mk(k, p) })) }; };
const LUNGE = { lf: [.17, .09, -.33], rf: [-.13, .09, .42], lp: .75, rp: 0, ly: .5, ry: -.05, hip: [0, .68, .1] };
const CLIPS = {
  // 1: tetak pepenjuru, kanan atas -> kiri bawah
  attack1: clip(.45, .19, [.12, .28], [
    { t: 0 }, { t: .1, e: snap, hip: [-.02, .78, -.06], hr: [0, -.35, 0], tor: [-.06, -.65, -.1], rh: [-.3, .5, -.1], bl: [-.3, .62, -.72], lh: [.2, .12, .34], eoR: 1 },
    { t: .19, e: acc, ...LUNGE, hr: [.12, .1, 0], tor: [.22, -.02, .05], rh: [-.12, .2, .47], bl: [.12, .34, .93], lh: [.3, -.05, .12] },
    { t: .26, hr: [.18, .3, 0], tor: [.3, .5, .1], rh: [.2, -.16, .36], bl: [.72, -.42, .5], lh: [.38, -.02, -.16] },
    { t: .34, hr: [.18, .34, 0], tor: [.3, .58, .1], rh: [.23, -.2, .3], bl: [.9, -.4, .1] }, { t: .45, hr: [.12, .2, 0], tor: [.22, .4, .05], bl: [.88, -.2, -.1] }]),
  // 2: tetak mendatar balas, kiri -> kanan
  attack2: clip(.42, .18, [.1, .27], [
    { t: 0, ...LUNGE, hr: [.14, .25, 0], tor: [.2, .45, 0], rh: [.2, -.05, .28], bl: [.88, 0, .1], lh: [.36, 0, 0] },
    { t: .09, e: snap, hr: [.1, .4, 0], tor: [.12, .68, 0], rh: [.25, .1, .24], bl: [.72, .16, -.66], lh: [.22, .02, .26], hip: [.03, .72, .06] },
    { t: .18, e: acc, lf: [.15, .09, .4], rf: [-.2, .09, -.34], lp: 0, rp: .7, ly: .05, ry: -.6, hip: [0, .67, .1], hr: [.12, 0, 0], tor: [.16, .05, 0], rh: [-.08, .13, .48], bl: [.12, .04, .99], lh: [.34, -.02, .02] },
    { t: .26, hr: [.1, -.3, 0], tor: [.14, -.5, 0], rh: [-.52, .15, .22], bl: [-.97, .06, .2], lh: [.4, .05, .06] },
    { t: .33, tor: [.12, -.6, 0], rh: [-.58, .16, .1], bl: [-.85, .16, -.5] }, { t: .42, tor: [.14, -.45, 0], rh: [-.54, .08, 0], bl: [-.75, .24, -.6] }]),
  // 3: lompat kecil, hentak dua tangan dari atas
  attack3: clip(.5, .27, [.18, .35], [
    { t: 0 }, { t: .15, e: snap, hip: [0, 1.0, .02], hr: [-.12, 0, 0], tor: [-.3, 0, 0], rh: [-.05, .56, .02], bl: [-.05, .42, -.9], two: 1, lf: [.14, .36, .08], rf: [-.13, .3, -.2], lp: .5, rp: .9, eoR: 1.2, eoL: 1.2, ly: .1, ry: -.2 },
    { t: .27, e: acc, hip: [0, .66, .14], hr: [.25, 0, 0], tor: [.34, 0, 0], rh: [-.03, .16, .44], bl: [0, .3, .95], lf: [.16, .09, .46], rf: [-.16, .09, -.4], lp: 0, rp: .75, eoR: .7, eoL: .7 },
    { t: .33, hip: [0, .56, .14], hr: [.34, 0, 0], tor: [.48, 0, 0], rh: [-.03, -.1, .4], bl: [0, -.3, .95] }, { t: .42, hip: [0, .57, .14], bl: [0, -.33, .94] }, { t: .5, hip: [0, .64, .1], hr: [.22, -.1, 0], tor: [.3, -.1, 0], bl: [-.15, -.1, .95] }]),
  // super: dua pusingan penuh dengan bilah terhulur, diakhiri hentakan
  super: clip(.9, .66, [.14, .74], [
    { t: 0, spin: 0 }, { t: .14, e: snap, spin: -.5, hip: [0, .62, 0], hr: [.15, -.3, 0], tor: [.2, -.6, 0], rh: [-.5, .02, -.12], bl: [-.8, 0, -.6], lf: [.2, .09, .2], rf: [-.22, .09, -.18] },
    { t: .26, e: acc, spin: 2.6, hip: [0, .98, 0], hr: [.1, 0, 0], tor: [.08, .1, -.12], rh: [-.6, .24, .14], bl: [-.98, .02, .16], lh: [.55, .16, -.12], lf: [.14, .34, .06], rf: [-.12, .5, -.1], lp: .7, rp: .9 },
    { t: .52, e: t => t, spin: TAU * 2 - .5, hip: [0, 1.12, 0], lf: [.13, .46, .06], rf: [-.12, .62, -.1] },
    { t: .585, e: snap, spin: TAU * 2, hip: [0, 1.12, .02], hr: [-.15, 0, 0], tor: [-.3, 0, 0], rh: [-.05, .56, .02], bl: [-.05, .45, -.88], two: 1, eoR: 1.2, eoL: 1.2 }, { t: .5851, spin: 0 },
    { t: .66, e: acc, hip: [0, .62, .14], hr: [.3, 0, 0], tor: [.4, 0, 0], rh: [-.03, .1, .44], bl: [0, .1, .99], lf: [.17, .09, .46], rf: [-.17, .09, -.42], lp: 0, rp: .75 },
    { t: .72, hip: [0, .52, .14], hr: [.36, 0, 0], tor: [.52, 0, 0], rh: [-.03, -.12, .4], bl: [0, -.34, .94] }, { t: .82, hip: [0, .53, .14] }, { t: .9, hip: [0, .62, .1], tor: [.36, -.1, 0], bl: [-.1, -.15, .98] }]),
  hit: clip(.38, .001, null, [{ t: 0 }, { t: .07, e: snap, hip: [.02, .76, -.17], hr: [-.22, .15, .08], tor: [-.42, .4, .12], head: [-.5, .35, .1], rh: [-.5, .02, .16], lh: [.44, .12, .26], bl: [-.8, .5, .2], lf: [.15, .13, .26], lp: -.35, rf: [-.2, .09, -.36], rp: .2 },
    { t: .18, hip: [.02, .7, -.14], hr: [.08, .05, .04], tor: [.3, .15, .05], head: [.15, .1, 0], rh: [-.42, -.12, .12], lh: [.22, -.06, .3], lp: 0, lf: [.15, .09, .26] }, { t: .38 }], { noGrip: true }),
  die: clip(1.15, .001, null, [{ t: 0 }, { t: .12, e: snap, hip: [0, .78, -.1], hr: [-.2, .1, 0], tor: [-.5, .3, .1], head: [-.5, 0, 0], rh: [-.52, .1, .1], lh: [.5, .2, .2], bl: [-.7, .5, .3] },
    { t: .45, hip: [0, .47, -.02], hr: [.1, 0, 0], tor: [.35, -.1, .1], head: [.5, 0, .1], rh: [-.36, -.25, .1], lh: [.3, -.24, .14], bl: [-.6, -.1, .8], lf: [.17, .09, .12], rf: [-.17, .1, -.38], lp: .1, rp: 1.3, ko: .4 },
    { t: .62, hip: [0, .46, .0], tor: [.3, -.2, .1] },
    { t: .92, e: acc, pitch: -1.5, hip: [0, .62, .2], hr: [-.05, .1, 0], tor: [-.04, .12, .06], head: [-.1, .4, .1], rh: [-.5, .02, -.06], lh: [.46, .28, -.06], bl: [-.85, .4, .05], lf: [.2, .16, .1], rf: [-.16, .32, .32], lp: -.1, rp: .1, ko: .5 },
    { t: 1.0, pitch: -1.42, e: snap }, { t: 1.1, pitch: -1.52, e: acc }, { t: 1.15 }], { hold: true, noGrip: true }),
  victory: clip(1.9, .001, null, [{ t: 0 }, { t: .22, hip: [0, .78, 0], hr: [.08, -.2, 0], tor: [.2, -.5, 0], rh: [-.36, -.1, .2], bl: [-.5, -.7, .5], lh: [.3, -.14, .1], lf: [.17, .09, .1], rf: [-.19, .09, -.08], rp: 0 },
    { t: .5, e: snap, hip: [.02, .87, 0], hr: [0, .05, 0], tor: [-.12, -.1, .05], head: [-.2, 0, 0], rh: [-.27, .69, .04], bl: [-.12, .98, .12], lh: [.3, -.13, .02], eoL: 1.6, eoR: .8 }, { t: 1.65, hip: [.02, .88, 0], tor: [-.14, -.12, .05] }, { t: 1.9, rh: [-.35, .2, .1] }]),
};
const ATTACK = { attack1: 1, attack2: 1, attack3: 1, super: 1 };

/* ---------- kain verlet ---------- */
// [tulang jangkar, x,y,z (ruang ikat), nod, panjang, lebar, ruang gerak, sisi]
const CLOTH = [[B.chest, .035, 1.435, -.17, 11, 1.12, .185, .13, .5], [B.chest, .085, 1.43, -.155, 9, .8, .16, .13, 1], [B.head, -.012, 1.62, -.2, 6, .36, .05, .2, -.5], [B.head, .014, 1.615, -.2, 6, .44, .05, .2, .4],
  [B.hips, -.03, .975, -.18, 5, .36, .066, .16, -.4], [B.hips, .03, .975, -.18, 5, .43, .066, .16, .4]];

const ONE = V(1, 1, 1), I = Q();
const t1 = V(), t2 = V(), t3 = V(), t4 = V(), t5 = V(), t6 = V(), t7 = V(), m1 = new THREE.Matrix4(), q1 = Q(), q2 = Q(), q3 = Q(), eu = new THREE.Euler(0, 0, 0, 'YXZ');

export class Ninja {
  constructor() {
    const G = buildGeo(); this.group = new THREE.Group(); this.rig = new THREE.Group(); this.group.add(this.rig);
    this.mat = makeMat(0x5d6a8c); this.bladeMat = makeMat(0x9fb4d8); this.bladeMat.userData.u.uGlow.value.setScalar(.25); this.clothMat = makeMat(0x7a2a20); this.clothMat.userData.u.uGlow.value.setRGB(.12, .02, .02);
    this.bones = JOINT.map(() => new THREE.Bone());
    JOINT.forEach(([x, y, z, p], i) => { const b = this.bones[i], q = JOINT[p]; if (q) { b.position.set(x - q[0], y - q[1], z - q[2]); this.bones[p].add(b); } else { b.position.set(x, y, z); this.rig.add(b); } });
    this.body = new THREE.SkinnedMesh(G.body, this.mat); this.body.castShadow = true; this.body.receiveShadow = false; this.body.frustumCulled = false; this.rig.add(this.body);
    this.group.updateMatrixWorld(true); this.body.bind(new THREE.Skeleton(this.bones));
    this.sword = new THREE.Mesh(G.sword, this.bladeMat); this.sword.castShadow = true; this.sword.frustumCulled = false; this.sword.matrixAutoUpdate = false;
    this._mount = MOUNT.clone().premultiply(m1.makeTranslation(0, -1.16, 0)); this._inHand = new THREE.Matrix4().makeTranslation(0, -.055, 0);
    this._initCloth();
    this.pose = new Float32Array(N); this.tgt = new Float32Array(N); this.from = new Float32Array(N); this.mv = new Float32Array(N); this.ck = new Float32Array(N);
    this._prev = V(); this._tint = new THREE.Color(0); this.reset();
  }
  _initCloth() {
    let n = 0; const col = [], idx = []; this.cloth = CLOTH.map(([b, x, y, z, cnt, len, w, flut, side], ci) => { const base = n; n += cnt * 3;
      for (let i = 0; i < cnt; i++) for (let k = 0; k < 3; k++) { const t = i / (cnt - 1); pushC(col, k === 1 ? RED : 0xae211c, (1.05 - .3 * t) * (t > .8 && ci < 2 ? .5 : 1)); }
      for (let i = 1; i < cnt; i++) for (let k = 0; k < 2; k++) { const a = base + (i - 1) * 3 + k; idx.push(a, a + 1, a + 4, a, a + 4, a + 3); }
      const j = JOINT[b]; return { bone: this.bones[b], a: V(x - j[0], y - j[1], z - j[2]), n: cnt, seg: len / (cnt - 1), w, flut, side, base, ph: ci * 1.7, p: Array.from({ length: cnt }, () => V()), o: Array.from({ length: cnt }, () => V()) }; });
    const g = new THREE.BufferGeometry(); this._cp = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage); this._cn = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this._cp); g.setAttribute('normal', this._cn); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
    this.ribbon = new THREE.Mesh(g, this.clothMat); this.ribbon.castShadow = true; this.ribbon.frustumCulled = false; this.group.add(this.ribbon);
  }

  /* ---------- API ---------- */
  get busy() { return !!this._cur && !!ATTACK[this._cur.name]; }
  get current() { return this._cur ? this._cur.name : null; }
  get swinging() { const c = this._cur, w = c && c.clip.swing; return !!w && c.t >= w[0] && c.t <= w[1]; }
  play(name, { onHit, onEnd } = {}) {
    const clip = CLIPS[name];
    if (!clip || (this._cur && this._cur.name === 'die')) { onHit && onHit(); onEnd && onEnd(); return false; }
    for (let i = 0; this._cur && i < 4; i++) this._finish(); // yang diganggu tetap dapat onHit/onEnd
    this._cur = { name, clip, t: 0, onHit, onEnd, hitDone: false }; this._fade(ATTACK[name] ? .05 : .08);
    if (ATTACK[name] || name === 'victory') this._draw(true);
    return true;
  }
  _hit(c) { if (c.hitDone) return; c.hitDone = true; const f = c.onHit; c.onHit = null; f && f(); }
  _finish() { const c = this._cur; this._cur = null; if (!c) return; this._hit(c); const f = c.onEnd; c.onEnd = null; f && f(); }
  blade(a, b) { this.sword.updateWorldMatrix(true, false); a.set(0, .003, .1).applyMatrix4(this.sword.matrixWorld); b.set(0, .1, .88).applyMatrix4(this.sword.matrixWorld); }
  flash(color = 0xffffff, dur = .12) { for (const m of [this.mat, this.clothMat, this.bladeMat]) m.userData.u.uFlash.value.set(color); this._flash = this._flashDur = Math.max(.001, dur); }
  // tahap tinggi: bilah bertenaga (5+ emas, 10+ biru ais, 15+ merah)
  setTint(level = 1) { this._tint.setHex(level >= 15 ? 0xff4a2a : level >= 10 ? 0x59c8ff : level >= 5 ? 0xffb83a : 0).multiplyScalar(.35); }
  reset() { // buang one-shot tanpa memanggil balik (permulaan semula)
    this._cur = null; this._flash = 0; this._flashDur = 1; this._ft = 1; this._fd = 1; this.phase = 0; this.time = 0; this.spd = 0; this.wMove = 0; this.wAir = 0; this.wDash = 0; this.wBat = 0; this.wFall = 0; this.land = 0; this.landV = 0;
    this._gr = true; this._vy = 0; this._quiet = 0; this._reach = -1; this._yaw = null; this._bank = 0; this._draw(false); this.pose.set(IDLE); this._clothReset = true; for (const m of [this.mat, this.clothMat, this.bladeMat]) m.userData.u.uF.value = 0;
    this._solve(this.pose); 
  }
  dispose() { for (const m of [this.mat, this.clothMat, this.bladeMat]) m.dispose(); this.ribbon.geometry.dispose(); this.body.skeleton.dispose(); }

  _fade(d) { this.from.set(this.pose); const s = this.from[P.spin]; this.from[P.spin] = s - Math.round(s / TAU) * TAU; this._ft = 0; this._fd = d; }
  _draw(on) { this.drawn = on; this._reach = -1; this._quiet = 0; const b = this.bones[on ? B.handR : B.chest]; if (this.sword.parent !== b) b.add(this.sword); this.sword.matrix.copy(on ? this._inHand : this._mount); this.sword.matrixWorldNeedsUpdate = true; }

  /* ---------- kemas kini ---------- */
  update(dt, { speed = 0, grounded = true, vy = 0, dashing = false, battle = false } = {}) {
    dt = clamp(dt, 0, .1); this.time += dt; const T = this.time, p = this.tgt, c = this._cur, g = this.group;
    // pemberat pergerakan
    this.spd = damp(this.spd, speed, 12, dt); this.wMove = damp(this.wMove, speed > .25 ? 1 : 0, 13, dt); this.wAir = damp(this.wAir, grounded ? 0 : 1, grounded ? 20 : 16, dt);
    this.wFall = damp(this.wFall, vy < -1 ? 1 : 0, 9, dt); this.wDash = damp(this.wDash, dashing ? 1 : 0, dashing ? 30 : 12, dt); this.wBat = damp(this.wBat, battle ? 1 : 0, 9, dt);
    if (grounded && !this._gr) this.landV = -clamp(-this._vy * .22, .6, 2.6); this._gr = grounded; if (!grounded) this._vy = vy;
    this.landV += (-this.land * 260 - this.landV * 22) * dt; this.land = clamp(this.land + this.landV * dt, -.26, .08); // spring mendarat
    // hunus / sarung
    if (battle || c) this._quiet = 0; else this._quiet += dt;
    if (!c && this._reach < 0 && (battle ? !this.drawn : this.drawn && this._quiet > 1.6)) this._reach = 0;
    if (this._reach >= 0) { const r = this._reach; this._reach += dt / .34; if (r < .5 && this._reach >= .5) { const k = this._reach; this._draw(!this.drawn); this._reach = k; } if (this._reach >= 1) this._reach = -1; }

    // asas: melahu -> bertarung -> gerak -> udara -> dash
    p.set(this.drawn ? IDLEB : IDLE); const br = Math.sin(T * 2.1), sw = Math.sin(T * .7);
    p[P.hip] += sw * .012; p[P.hip + 1] += br * .006; p[P.tor] += br * .022; p[P.rh + 1] += br * .007; p[P.lh + 1] += br * .007; p[P.head + 1] += .28 * ss(.55, .95, Math.sin(T * .43)) - .28 * ss(.55, .95, Math.sin(T * .43 + 2.6)); p[P.hr + 2] += sw * .015;
    if (this.wBat > .001) { mix(p, BATTLE, this.wBat); const k = this.wBat, b = Math.sin(T * 3.4); p[P.hip + 1] += b * .012 * k; p[P.tor] += b * .02 * k; p[P.rh + 1] += Math.sin(T * 3.4 - .7) * .014 * k; p[P.lh + 1] += Math.sin(T * 3.4 - .4) * .012 * k; p[P.bl + 1] += Math.sin(T * 3.4 - 1) * .05 * k; }
    if (this.wMove > .001) { this._gait(dt); mix(p, this.mv, this.wMove); }
    if (this.wAir > .001) { const A = this.ck; A.set(UP); mix(A, FALL, this.wFall); A[P.lh] += Math.sin(T * 9) * .015; A[P.rh + 1] += Math.sin(T * 9 + 1) * .02; A[P.grip] = +this.drawn; mix(p, A, this.wAir); }
    if (this.wDash > .001) { this.ck.set(DASH); this.ck[P.grip] = +this.drawn; mix(p, this.ck, this.wDash); }
    if (this._reach >= 0) { const w = Math.sin(this._reach * PI) ** .6; for (const [i, v] of REACH) p[i] = lerp(p[i], v, w); }

    // one-shot
    let fire = 0;
    if (c) {
      c.t += dt; const t = Math.min(c.t, c.clip.dur), K = c.clip.keys; let i = 1; while (i < K.length - 1 && K[i].t < t) i++;
      const a = K[i - 1], b = K[i], u = b.e(clamp((t - a.t) / (b.t - a.t), 0, 1)), k = this.ck; for (let n = 0; n < N; n++) k[n] = lerp(a.p[n], b.p[n], u);
      if (c.clip.noGrip) k[P.grip] = +this.drawn;
      const legs = c.name === 'die' ? 1 : (1 - ss(.8, 3.5, this.spd)) * (1 - this.wAir) * (1 - this.wDash); // kaki terus berlari/terbang jika bergerak
      if (legs < 1) for (const n of LEGS) k[n] = lerp(p[n], k[n], legs);
      p.set(k); if (c.t >= c.clip.hit) fire = 1; if (c.t >= c.clip.dur) fire = c.clip.hold ? 3 : 2;
    }
    if (this._ft < 1) { this._ft = Math.min(1, this._ft + dt / this._fd); const u = io(this._ft); for (let n = 0; n < N; n++) p[n] = lerp(this.from[n], p[n], u); }
    this.pose.set(p);

    // condong ketika membelok
    const yaw = g.rotation.y, dy = this._yaw === null || dt <= 0 ? 0 : Math.atan2(Math.sin(yaw - this._yaw), Math.cos(yaw - this._yaw)) / dt; this._yaw = yaw;
    this._bank = damp(this._bank, clamp(-dy * .055 * this.spd / 8, -.3, .3), 8, dt);
    this._solve(p, this.land, this._bank);

    // kilat & cahaya bilah
    if (this._flash > 0) this._flash = Math.max(0, this._flash - dt); const f = this._flash / this._flashDur * .85; for (const m of [this.mat, this.clothMat, this.bladeMat]) m.userData.u.uF.value = f;
    const gl = this.bladeMat.userData.u.uGlow.value, w = this.swinging ? 1.1 : .22; gl.setRGB(w + this._tint.r, w + this._tint.g, w + this._tint.b);

    g.updateMatrixWorld(true); this._cloth(dt);
    // panggil balik paling akhir supaya boleh play()/reset() dengan selamat
    if (fire && this._cur === c) { this._hit(c); if (this._cur === c) { if (fire === 2) { this._fade(.17); this._finish(); } else if (fire === 3 && c.onEnd) { const e = c.onEnd; c.onEnd = null; e(); } } }
  }

  // kitar langkah: kaki berpijak bergerak ke belakang selaju tanah supaya tidak menggelongsor
  _gait(dt) {
    const v = Math.max(this.spd, .6), run = ss(4.8, 7.4, v), jog = ss(1.2, 3.6, v), cyc = lerp(lerp(1.15, 2.15, jog), 3.1, run), tr = lerp(lerp(.6, .82, jog), 1.0, run), duty = tr / cyc, m = this.mv;
    this.phase = (this.phase + dt * v / cyc) % 1; const ph = this.phase, s = Math.sin(ph * TAU), c2 = Math.cos((ph - duty / 2) * TAU * 2), D = this.drawn ? 1 : 0;
    const foot = (o, pi, x, q) => { let z, y, pt; const lift = lerp(lerp(.1, .2, jog), .3, run);
      if (q < duty) { const u = q / duty; z = tr * (.5 - u); pt = lerp(-.12, .75, u ** 2.2); y = .09 + Math.max(0, Math.sin(pt)) * .13; }
      else { const u = (q - duty) / (1 - duty), e = io(u); z = tr * (e - .5); y = .09 + .09 * (1 - u) + Math.sin(PI * u ** .8) * lift; pt = lerp(.75, -.12, ss(.25, 1, u)) + .55 * Math.sin(PI * clamp(u * 1.7, 0, 1)) * jog; }
      m[o] = x; m[o + 1] = y; m[o + 2] = z - .02 + run * .02; m[pi] = pt; };
    const fx = lerp(.1, .065, run); foot(P.lf, P.lp, fx, ph); foot(P.rf, P.rp, -fx, (ph + .5) % 1);
    const sL = Math.cos((ph - .02) * TAU); // +1 bila kaki kiri di depan
    m[P.hip] = Math.sin((ph + .25 - duty / 2) * TAU) * .014; m[P.hip + 1] = lerp(lerp(.87, .815, jog), .765, run) - c2 * lerp(.018, .042, jog); m[P.hip + 2] = lerp(0, .03, run);
    m[P.hr] = lerp(lerp(.03, .16, jog), .34, run); m[P.hr + 1] = -sL * lerp(.1, .2, jog); m[P.hr + 2] = Math.sin((ph - duty / 2 + .25) * TAU) * -.045;
    m[P.tor] = lerp(lerp(.04, .16, jog), .4, run) + c2 * .02; m[P.tor + 1] = sL * lerp(.2, .42, jog) * (1 - run * .35); m[P.tor + 2] = -m[P.hr + 2] * 1.3; m[P.head] = -.05; m[P.head + 1] = 0; m[P.head + 2] = 0;
    // jogging: ayunan lengan berlawanan; larian penuh: lengan ditarik ke belakang gaya ninja
    const am = lerp(.12, .24, jog), rz = sL * am, lz = -sL * am, bob = Math.cos(ph * TAU * 2) * .018;
    const set = (o, x, y, z) => { m[o] = x; m[o + 1] = y; m[o + 2] = z; };
    set(P.rh, lerp(-.29 + Math.max(0, rz) * .3, -.37, run), lerp(lerp(-.23, -.1, jog) + Math.abs(rz) * .2, -.06 + bob, run), lerp(.07 + rz, -.4 + sL * .035, run));
    set(P.lh, lerp(.29 - Math.max(0, lz) * .3, .37, run), lerp(lerp(-.23, -.1, jog) + Math.abs(lz) * .2, -.06 + bob, run), lerp(.07 + lz, -.4 - sL * .035, run));
    if (D) { m[P.rh] = lerp(-.42, -.43, run); m[P.rh + 1] = -.08 + bob; m[P.rh + 2] = -.12 - .14 * run + sL * .05; } set(P.bl, -.5, -.12 + bob * 2, -.85);
    m[P.two] = 0; m[P.grip] = D; m[P.spin] = 0; m[P.pitch] = 0; m[P.eoR] = lerp(.55, .9, run); m[P.eoL] = m[P.eoR]; m[P.ko] = .06; m[P.ly] = .06; m[P.ry] = -.06;
  }

  _solve(p, land = 0, bank = 0) {
    const b = this.bones, Tq = this._tq || (this._tq = { h: Q(), u: Q(), l: Q() });
    this.rig.rotation.set(p[P.pitch], p[P.spin], 0, 'YXZ');
    const hy = Math.max(.3, p[P.hip + 1] + land), hipQ = b[0].quaternion.setFromEuler(eu.set(p[P.hr] - land * .5, p[P.hr + 1], p[P.hr + 2] + bank));
    b[0].position.set(p[P.hip], hy, p[P.hip + 2]);
    const tx = p[P.tor] - land * 1.3, ty = p[P.tor + 1], tz = p[P.tor + 2];
    b[1].quaternion.setFromEuler(eu.set(tx * .5, ty * .45, tz * .5)); b[2].quaternion.setFromEuler(eu.set(tx * .5, ty * .55, tz * .5));
    b[3].quaternion.setFromEuler(eu.set(p[P.head] - (p[P.hr] + tx) * .78, p[P.head + 1] - (p[P.hr + 1] + ty) * .8, p[P.head + 2] - (p[P.hr + 2] + tz + bank) * .7));
    // lengan
    const d = t6.set(p[P.bl], p[P.bl + 1], p[P.bl + 2]); d.lengthSq() < 1e-4 ? d.set(0, 0, 1) : d.normalize();
    const rh = t5.set(p[P.rh], p[P.rh + 1], p[P.rh + 2]), two = p[P.two];
    this._limb(B.armR, t7.copy(rh), LA, LB, t4.set(-p[P.eoR], -.75, -.6), 1, Tq); this._grip(B.handR, d, p[P.grip], Tq);
    t7.copy(rh).addScaledVector(d, -.105).lerp(t3.set(p[P.lh], p[P.lh + 1], p[P.lh + 2]), 1 - two);
    this._limb(B.armL, t7, LA, LB, t4.set(p[P.eoL], -.75, -.6), 1, Tq); this._grip(B.handL, d, two, Tq);
    // kaki
    q3.copy(hipQ).invert();
    for (const [o, pi, yi, bone, s] of FEET) {
      t7.set(p[o], p[o + 1], p[o + 2]).sub(b[0].position).applyQuaternion(q3); t4.set(s * p[P.ko], .1, 1).applyQuaternion(q3); this._limb(bone, t7, LT, LS, t4, -1, Tq);
      q1.setFromEuler(eu.set(p[pi], p[yi], 0)); q2.copy(hipQ).multiply(Tq.u).multiply(b[bone + 1].quaternion).invert(); b[bone + 2].quaternion.copy(q2.multiply(q1));
    }
  }
  // IK dua tulang dalam ruang induk. sg: arah engsel (siku +1, lutut -1)
  _limb(i, tgt, la, lb, pole, sg, out) {
    const b = this.bones[i], d = t1.copy(tgt).sub(b.position); let L = d.length(); d.divideScalar(L || 1); L = clamp(L, .12, (la + lb) * .998);
    const pp = pole.addScaledVector(d, -pole.dot(d)); pp.lengthSq() < 1e-6 ? pp.set(0, 0, 1) : pp.normalize();
    const h = (la * la - lb * lb + L * L) / (2 * L), r = Math.sqrt(Math.max(0, la * la - h * h)), x = t2.crossVectors(d, pp).multiplyScalar(sg);
    const basis = (q, y) => { t3.crossVectors(x, y); q.setFromRotationMatrix(m1.makeBasis(x, y, t3)); };
    const y1 = _y.copy(d).multiplyScalar(-h).addScaledVector(pp, -r).divideScalar(la); basis(b.quaternion, y1); out.u.copy(b.quaternion);
    const y2 = _y.copy(d).multiplyScalar(h - L).addScaledVector(pp, r).divideScalar(lb); out.f = out.f || V(); out.f.copy(y2).negate(); basis(out.l, y2);
    this.bones[i + 1].quaternion.copy(out.u).invert().multiply(out.l);
  }
  _grip(i, d, w, out) { // genggaman: paksi penumbuk = bilah, mata bilah searah lengan bawah
    const h = this.bones[i]; if (w <= .001) { h.quaternion.copy(I); return; }
    const e = t1.copy(out.f); e.y -= .12; e.addScaledVector(d, -e.dot(d)); if (e.lengthSq() < 1e-4) e.set(0, -1, 0).addScaledVector(d, d.y); e.normalize().negate();
    t2.crossVectors(e, d); q1.setFromRotationMatrix(m1.makeBasis(t2, e, d)); q2.copy(out.l).invert().multiply(q1); h.quaternion.copy(I).slerp(q2, w);
  }

  _cloth(dt) {
    const g = this.group, inv = this._inv || (this._inv = new THREE.Matrix4()); inv.copy(g.matrixWorld).invert(); g.getWorldPosition(t1);
    const tele = this._clothReset || t1.distanceToSquared(this._prev) > 9; this._prev.copy(t1); this._clothReset = false;
    const back = _b.set(0, 0, -1).transformDirection(g.matrixWorld), side = _s.set(1, 0, 0).transformDirection(g.matrixWorld), gy = t1.y;
    const h0 = _h0.setFromMatrixPosition(this.bones[0].matrixWorld), h1 = _h1.setFromMatrixPosition(this.bones[3].matrixWorld), ax = _ax.copy(h1).sub(h0), al = ax.lengthSq();
    const steps = tele ? 1 : clamp(Math.round(dt * 60), 1, 4), h = dt / steps, P3 = this._cp.array, N3 = this._cn.array, T = this.time;
    for (const c of this.cloth) {
      const a0 = t7.copy(c.a).applyMatrix4(c.bone.matrixWorld), big = c.w > .1;
      if (tele) for (let i = 0; i < c.n; i++) { c.p[i].copy(a0).addScaledVector(back, i * c.seg * .7).addScaledVector(side, i * c.seg * .3 * c.side); c.p[i].y -= i * c.seg * .6; c.o[i].copy(c.p[i]); }
      const a1 = t6.copy(c.p[0]);
      for (let s = 1; s <= steps && dt > 0; s++) {
        c.o[0].copy(c.p[0]); c.p[0].lerpVectors(a1, a0, s / steps);
        const dr = Math.exp(-3.2 * h), tt = T - dt + h * s;
        for (let i = 1; i < c.n; i++) { const q = c.p[i], o = c.o[i], u = i / c.n; t2.copy(q).sub(o).multiplyScalar(dr); o.copy(q); q.add(t2);
          const w1 = Math.sin(tt * 5.3 - i * .75 + c.ph), w2 = Math.sin(tt * 3.1 - i * .5 + c.ph * 2), gust = .75 + .25 * Math.sin(tt * .9);
          q.addScaledVector(back, ((big ? 5.2 : 2.6) * gust + w2 * 3 * u) * h * h); q.addScaledVector(side, ((big ? 3.4 : 1.2) * c.side * gust + w1 * 7 * c.flut * 5 * u) * h * h); q.y += (-7.5 + w1 * 5 * u + (big ? 2.2 * gust : 0)) * h * h; }
        for (let it = 0; it < 5; it++) for (let i = 1; i < c.n; i++) { const A = c.p[i - 1], q = c.p[i]; t2.copy(q).sub(A); const l = t2.length() || 1, e = (l - c.seg) / l; i === 1 ? q.addScaledVector(t2, -e) : (q.addScaledVector(t2, -e * .5), A.addScaledVector(t2, e * .5)); }
        for (let i = 1; i < c.n; i++) { const q = c.p[i], u = clamp(t2.copy(q).sub(h0).dot(ax) / al, -.5, 1); t2.copy(h0).addScaledVector(ax, u); t3.copy(q).sub(t2); const l = t3.length(), R = big ? .215 + .02 * Math.min(i, 3) : .19; if (l < R) { t3.addScaledVector(back, .06); q.copy(t2).addScaledVector(t3.normalize(), R); } if (q.y < gy + .03) q.y = gy + .03;
          t2.copy(q).sub(c.p[i - 1]); const l2 = t2.length(); if (l2 > c.seg * 1.05) q.addScaledVector(t2, c.seg * 1.05 / l2 - 1); }
      }
      // reben: 3 titik melintang (lipatan tengah), lebar mengembang lalu meruncing
      for (let i = 0; i < c.n; i++) {
        const tn = t2.copy(c.p[Math.min(i + 1, c.n - 1)]).sub(c.p[Math.max(i - 1, 0)]).normalize(), u = i / (c.n - 1), tw = Math.sin(T * 4.2 - i * .7 + c.ph) * .55 * u;
        const wd = t3.crossVectors(tn, t4.copy(back).setY(back.y + .85).addScaledVector(side, tw)).normalize(), nm = t4.crossVectors(wd, tn).normalize();
        const w = c.w * .5 * (big ? lerp(.5, 1, ss(0, .35, u)) : lerp(.7, 1, u)), k0 = (c.base + i * 3) * 3;
        for (let k = 0; k < 3; k++) { const e = k - 1; t5.copy(c.p[i]).addScaledVector(wd, e * w).addScaledVector(nm, k === 1 ? w * .22 : 0); if (i === c.n - 1) t5.addScaledVector(tn, k === 1 ? -c.w * .35 : c.w * .12); t5.applyMatrix4(inv); t5.toArray(P3, k0 + k * 3); _n.copy(nm).addScaledVector(wd, e * .45).normalize().transformDirection(inv).toArray(N3, k0 + k * 3); }
      }
    }
    this._cp.needsUpdate = this._cn.needsUpdate = true;
  }
}
const FEET = [[P.lf, P.lp, P.ly, B.legL, 1], [P.rf, P.rp, P.ry, B.legR, -1]];
const REACH = [[P.rh, -.3], [P.rh + 1, .4], [P.rh + 2, -.17], [P.bl, .6], [P.bl + 1, -.8], [P.bl + 2, .06], [P.eoR, 1.6], [P.tor + 1, -.25]];
const _y = V(), _b = V(), _s = V(), _h0 = V(), _h1 = V(), _ax = V(), _n = V();
