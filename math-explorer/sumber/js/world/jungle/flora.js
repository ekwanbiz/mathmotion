// Flora Mystery Jungle: hutan hujan berlapis (tualang, meranti, ketapang, nibung, pisang, paku pakis, rafflesia).
// Satu bahan untuk semua. Atribut aW = (goyangan, warna instance, tunduk bila menghalang kamera).
import * as THREE from 'three';
import { mergeVertices } from '../../../vendor/BufferGeometryUtils.js';
import { toon } from '../../core/mats.js';
import { rng, noise2, smooth, clamp, lerp } from '../../core/util.js';
import * as L from './layout.js';

const { heightAt, isFree, pathDist, riverDist, gullyZ, cliffX } = L;
const PI = Math.PI, TAU = PI * 2;
const C = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

const K = {
  shade: C(0x135444), deep: C(0x20764a), leaf: C(0x379a45), lime: C(0x86c440), sun: C(0xb9dc55), teal: C(0x1c8068),
  tualang: C(0xc9b99a), tualangLo: C(0x8d7d63), meranti: C(0x8b6246), merantiLo: C(0x553a2a), bark: C(0x7a5a3c), barkLo: C(0x4a3526), palm: C(0xa58d6b),
  moss: C(0x5f9a3a), stone: C(0x8a968f), stoneLo: C(0x56655f), liana: C(0x4d6b32), coral: C(0xf0603f), gold: C(0xffc83d), orchid: C(0xe06aa8), cream: C(0xfff1d0), raff: C(0xe2492f), raffLo: C(0x9c2a22),
};

// ---------- Pembina geometri ----------
let lite = false; // versi paling ringan untuk pokok jauh pada telefon rendah
function builder(seed) {
  const pos = [], nor = [], col = [], aw = [], r = rng(seed);
  const b = {
    r, tint: 0, duck: 0,
    // bucu: {p, n, c, s} (s = goyangan). Susunan bucu diselaraskan dengan arah normal.
    tri(u, v, w) {
      const g = cross(sub(v.p, u.p), sub(w.p, u.p)); if (!(dot(g, g) > 1e-12)) return;
      const q = add(add(u.n || g, v.n || g), w.n || g), f = norm(g), o = dot(g, q) < 0 ? [u, w, v] : [u, v, w];
      for (const e of o) { pos.push(...e.p); nor.push(...(e.n || f)); col.push(...e.c); aw.push(e.s || 0, b.tint, b.duck); }
    },
    quad(a, c, d, e) { b.tri(a, c, d); b.tri(a, d, e); },
    tube(pts, rad, seg, colour, o = {}) {
      if (lite) { if (seg < 5) return; seg = 4; if (pts.length > 4) { pts = pts.filter((_, i) => i % 2 === 0 || i === pts.length - 1); rad = rad.filter((_, i) => i % 2 === 0 || i === rad.length - 1); } }
      const rings = pts.map((p, i) => {
        const t = norm(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)])), x = norm(cross(t, Math.abs(t[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0])), y = cross(t, x);
        return Array.from({ length: seg }, (_, k) => { const a = k / seg * TAU, n = add(mul(x, Math.cos(a)), y, Math.sin(a)), w = o.wob ? 1 + o.wob * noise2(k * 1.7 + 5, i * 1.3) : 1; return { p: add(p, n, rad[i] * w), n, c: colour(i / (pts.length - 1), a, n), s: (o.sway || 0) * i / (pts.length - 1) }; });
      });
      for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < seg; k++) { const m = (k + 1) % seg; b.quad(rings[i][k], rings[i][m], rings[i + 1][m], rings[i + 1][k]); }
      return rings;
    },
    // Banir: plat akar tegak yang melengkung ke tanah.
    buttress(R, n, reach, high, thick, cTop, cLow, phase = 0) {
      for (let i = 0; i < n; i++) {
        const a0 = phase + i / n * TAU + r.range(-0.2, 0.2), k = r.range(0.75, 1.2), bend = r.range(-0.35, 0.35), S = lite ? 2 : 4, L0 = [], R0 = [], T = [];
        for (let j = 0; j <= S; j++) {
          const t = j / S, d = R * 0.7 + reach * k * t, a = a0 + bend * t * t, y = high * k * Math.pow(1 - t, 2.1) + 0.12 - 0.35 * t, o = [Math.sin(a), 0, Math.cos(a)], sd = [o[2], 0, -o[0]], th = thick * (1 - 0.45 * t);
          const cy = mix(cLow, cTop, clamp(y / high, 0, 1)), top = [o[0] * d, y, o[2] * d], nl = norm(add(sd, [0, 0.35, 0])), nr = norm(add(mul(sd, -1), [0, 0.35, 0]));
          T.push([top, add(mix(cy, K.moss, 0.35 * t), [0.03, 0.03, 0.02]), norm(add(o, [0, 1.4, 0]))]);
          L0.push({ p: add([top[0], -0.7, top[2]], sd, th), n: nl, c: mul(cLow, 0.8) }); R0.push({ p: add([top[0], -0.7, top[2]], sd, -th), n: nr, c: mul(cLow, 0.8) });
        }
        for (let j = 0; j < S; j++) for (const [E, s] of [[L0, 1], [R0, -1]]) { const n1 = E[j].n, u = { p: T[j][0], n: norm(add(n1, T[j][2], 0.5)), c: T[j][1] }, v = { p: T[j + 1][0], n: norm(add(n1, T[j + 1][2], 0.5)), c: T[j + 1][1] }; b.quad(E[j], E[j + 1], v, u); }
        b.tri(L0[S], R0[S], { p: T[S][0], n: null, c: T[S][1] });
      }
    },
    // Gumpalan daun: teras kubah gelap + helaian daun runcing di permukaan supaya siluetnya bergerigi.
    puff(c, rx, ry, leaves, lo, hi, o = {}) {
      if (lite) leaves = Math.ceil(leaves * 0.45);
      const seg = lite ? 4 : o.seg || 7, s = o.sway ?? 0.5, ph = r() * TAU, lean = o.lean || [0, 0];
      const pt = (th, a, k) => { const sn = Math.sin(th), n = [sn * Math.cos(a), Math.cos(th), sn * Math.sin(a)], y = n[1] * ry * k * (n[1] < 0 ? 0.55 : 1), x = n[0] * rx * k, z = n[2] * rx * k; return { p: [c[0] + x, c[1] + y + x * lean[0] + z * lean[1], c[2] + z], n }; };
      const shade = (n, j) => { const t = clamp(n[1] * 0.62 + 0.36 + j, 0, 1); return t < 0.5 ? mix(lo, mix(lo, hi, 0.45), t * 2) : mix(mix(lo, hi, 0.45), hi, t * 2 - 1); };
      const th = [0.85, 1.7], ring = th.map((t, i) => Array.from({ length: seg }, (_, k) => { const q = pt(t, ph + (k + (i % 2) * 0.5) / seg * TAU, r.range(0.82, 1.02)); return { p: q.p, n: q.n, c: shade(q.n, -0.24), s }; }));
      const top = { ...pt(0, 0, 0.94), s }, bot = { ...pt(PI, 0, 0.7), s }; top.c = shade(top.n, -0.22); bot.c = mul(lo, 0.8);
      for (let k = 0; k < seg; k++) {
        const m = (k + 1) % seg; b.tri(top, ring[0][k], ring[0][m]); b.tri(bot, ring[1][k], ring[1][m]); b.tri(ring[0][k], ring[1][k], ring[0][m]); b.tri(ring[0][m], ring[1][k], ring[1][m]);
      }
      for (let i = 0; i < leaves; i++) {
        const y = lerp(0.96, -0.62, (i + 0.5) / leaves), a = i * 2.39996 + ph, t0 = Math.acos(clamp(y, -1, 1)), len = (o.leaf || 0.62) * r.range(0.75, 1.3), da = len * 0.21;
        const p0 = pt(Math.max(0.05, t0 - len * 0.35), a, 0.93), p1 = pt(t0 + len * 0.7, a + r.range(-0.18, 0.18), 1.28 + 0.2 * r()), under = y < 0.12, f = 1 / Math.max(0.35, Math.sin(t0)), l = pt(t0 + len * 0.1, a - da * f, 1.07), q = pt(t0 + len * 0.1, a + da * f, 1.07), j = under ? r.range(-0.04, 0.1) : r.range(-0.1, 0.26); if (under) p1.p[1] -= ry * 0.28;
        const V = (e, k, sw) => ({ p: e.p, n: norm(add(e.n, p0.n, 1)), c: shade(e.n, j + k), s: s * sw }), P0 = V(p0, -0.12, 1), P1 = V(p1, 0.16, 1.7);
        b.tri(P0, V(l, 0.05, 1.2), P1); b.tri(P0, P1, V(q, 0, 1.2));
      }
    },
    // Garis tengah pelepah: naik kemudian melentur ke bawah.
    arc: (base, yaw, len, elev, droop) => (t) => { const h = len * t * (1 - 0.18 * droop * t) * Math.cos(elev), y = len * (Math.sin(elev) * t - droop * t * t); return [base[0] + Math.sin(yaw) * h, base[1] + y, base[2] + Math.cos(yaw) * h]; },
    // Pelepah menyirip (palma, paku pakis): sepasang anak daun setiap langkah.
    frond(base, yaw, len, elev, droop, pairs, lw, lo, hi, o = {}) {
      const f = b.arc(base, yaw, len, elev, droop), sd = [Math.cos(yaw), 0, -Math.sin(yaw)], out = [Math.sin(yaw), 0, Math.cos(yaw)], t0 = o.from ?? 0.12, sw = o.sway ?? 0.6, st = (1 - t0) / pairs;
      if (t0 > 0.05) { const w = o.rib || 0.03, u = f(0), v = f(t0 + st * 0.5), n = [0, 1, 0]; b.quad({ p: add(u, sd, w), n, c: lo }, { p: add(u, sd, -w), n, c: lo }, { p: add(v, sd, -w * 0.6), n, c: lo }, { p: add(v, sd, w * 0.6), n, c: lo }); }
      for (let i = 0; i < pairs; i++) {
        const t = t0 + (i + 0.5) * st, a = f(t - st * 0.52), d = f(Math.min(1.02, t + st * 0.52)), tg = norm(sub(d, a)), w = lw * Math.pow(Math.sin(PI * clamp(0.16 + t * 0.8, 0, 1)), 0.7), c0 = mix(lo, hi, 0.25 + t * 0.4);
        for (const q of [-1, 1]) {
          const tip = add(add(add(f(t), sd, q * w), tg, w * 0.5), [0, -1, 0], w * (o.hang ?? 0.3)), n = norm([sd[0] * q * 0.45 + out[0] * 0.25, 1, sd[2] * q * 0.45 + out[2] * 0.25]), c1 = mix(lo, hi, clamp(0.55 + t * 0.4 + r.range(-0.12, 0.12) + q * 0.06, 0, 1));
          b.tri({ p: a, n, c: c0, s: sw * t * t }, { p: d, n, c: c0, s: sw * t * t }, { p: tip, n, c: c1, s: sw * (t * t + 0.12) });
        }
      }
    },
    // Daun lebar berlipat di tulang tengah (pisang, helikonia, keladi).
    blade(base, yaw, len, elev, droop, width, seg, lo, hi, o = {}) {
      const f = b.arc(base, yaw, len, elev, droop), sd = [Math.cos(yaw), 0, -Math.sin(yaw)], out = [Math.sin(yaw), 0, Math.cos(yaw)], t0 = o.from ?? 0.15, sw = o.sway ?? 0.5, V = o.fold ?? 0.22, fat = o.fat ?? 1;
      if (t0 > 0.02) { const w = o.rib || 0.035, u = f(0), v = f(t0 + 0.02), n = norm(add(out, [0, 1, 0])), c = mix(lo, hi, 0.55); b.quad({ p: add(u, sd, w), n, c }, { p: add(u, sd, -w), n, c }, { p: add(v, sd, -w), n, c, s: sw * t0 * t0 }, { p: add(v, sd, w), n, c, s: sw * t0 * t0 }); }
      const row = []; for (let i = 0; i <= seg; i++) {
        const t = i / seg, T = t0 + (1 - t0) * t, m = f(T), w = i === seg ? 0 : width * 0.5 * (i === 0 ? 0.12 * fat * fat : Math.pow(Math.sin(PI * Math.pow(t, 1 / (1 + fat * 0.6))), 0.75)) * (o.rag ? r.range(0.86, 1.08) : 1), s = sw * T * T;
        const N = (q) => norm([sd[0] * q * 0.4 + out[0] * 0.3, 1, sd[2] * q * 0.4 + out[2] * 0.3]), E = (q) => ({ p: add(add(m, sd, q * w), [0, 1, 0], w * V - (o.hang || 0) * w), n: N(q), c: mix(lo, hi, clamp(0.35 + 0.5 * t + q * 0.13, 0, 1)), s });
        row.push({ m: (q) => ({ p: m, n: N(q * 0.4), c: mix(lo, hi, 0.78 + 0.2 * t), s }), l: E(-1), r: E(1) });
      }
      for (let i = 0; i < seg; i++) { const a = row[i], d = row[i + 1]; b.quad(a.l, a.m(-1), d.m(-1), d.l); b.quad(a.m(1), a.r, d.r, d.m(1)); }
    },
    // Gabung dengan pembina lain, dialih mengikut matriks (untuk mesh statik).
    stamp(q, m) {
      const nm = new THREE.Matrix3().getNormalMatrix(m), v = new THREE.Vector3();
      for (let i = 0; i < q.pos.length; i += 3) { v.fromArray(q.pos, i).applyMatrix4(m); pos.push(v.x, v.y, v.z); v.fromArray(q.nor, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z); }
      for (const x of q.col) col.push(x); for (const x of q.aw) aw.push(x);
    },
    pos, nor, col, aw,
    geo() {
      const g = new THREE.BufferGeometry();
      for (const [k, a] of [['position', pos], ['normal', nor], ['color', col], ['aW', aw]]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), 3));
      return mergeVertices(g, 1e-4);
    },
  };
  return b;
}
const hash = (i) => { const x = Math.sin(i * 127.1) * 43758.5; return x - Math.floor(x); };

// ---------- Jenis tumbuhan (d: 1 = tinggi, 0 = rendah) ----------
function lianas(b, list, d) {
  if (lite) return;
  for (const [x, z, y0, y1, sag] of list.slice(0, d ? 9 : 4)) {
    const n = 4, w = 0.045; for (const [ax, az] of [[1, 0.3]]) for (let i = 0; i < n; i++) {
      const P = (t) => [x + Math.sin(t * 3 + x) * sag, lerp(y0, y1, t), z + Math.cos(t * 2.3 + z) * sag], a = P(i / n), c = P((i + 1) / n), nn = norm([az, 0.2, -ax]), k = mix(K.liana, K.leaf, i / n);
      const v = (p, q, s) => ({ p: [p[0] + ax * w * q, p[1], p[2] + az * w * q], n: nn, c: k, s }); b.quad(v(a, 1, i / n), v(a, -1, i / n), v(c, -1, (i + 1) / n), v(c, 1, (i + 1) / n));
      if (i > 0) { const q = i % 2 ? 1 : -1, e = { p: a, n: nn, c: K.leaf, s: i / n }; b.tri(e, { p: add(a, [ax * 0.32 * q, -0.12, az * 0.32 * q]), n: nn, c: K.leaf, s: i / n }, { p: add(a, [ax * 0.2 * q, -0.5, az * 0.2 * q]), n: nn, c: K.lime, s: i / n }); }
    }
  }
}
function birdNest(b, p, size, n) { b.tint = 0; for (let i = 0; i < n; i++) b.blade(p, i / n * TAU + 0.3, size * (0.85 + 0.3 * hash(i)), 0.85, 0.5, size * 0.26, 3, K.deep, K.sun, { from: 0, sway: 0.25 }); }
const barkCol = (lo, hi, moss = 0.5) => (t, a, n) => mix(mul(mix(lo, hi, smooth(0, 0.35, t)), 0.93 + 0.14 * hash(Math.round(a * 7) + t * 9)), K.moss, moss * (1 - smooth(0.05, 0.4, t)) * clamp(0.4 + n[2] * 0.7, 0, 1));

const KIND = {
  tualang(d) { // gergasi pucat, dahan tinggi
    const b = builder(11), H = 17; b.buttress(0.62, d ? 7 : 5, 2.1, 3.7, 0.15, K.tualang, K.tualangLo, 0.2);
    b.tube([[0, -0.6, 0], [0, 2.5, 0], [0.12, 6, 0.05], [0.05, 11, 0.2], [0.3, 15, 0.1], [0.3, H, 0.1]], [0.8, 0.66, 0.55, 0.46, 0.36, 0.12], d ? 9 : 6, barkCol(K.tualangLo, K.tualang, 0.45), { wob: 0.08 });
    const P = [[3.6, 14.2, 0.8, 2.1], [-3.4, 15.6, 1.5, 2.5], [0.5, 15, -3.7, 2.2], [-0.8, 14.6, 3.6, 1.9], [2.5, 17.4, -1.4, 2.5], [-1.9, 18, -1.3, 2.1], [0.6, 19.4, 0.9, 2.3]];
    for (const [x, y, z] of P.slice(0, 5)) b.tube([[0.2, y - 3.4, 0.1], [x * 0.55, y - 1.5, z * 0.55], [x * 0.9, y - 0.3, z * 0.9]], [0.2, 0.13, 0.05], 4, () => K.tualang);
    b.tint = 1; for (const [x, y, z, s] of P) { const k = clamp((y - 14) / 5, 0, 1); b.puff([x, y, z], s, s * 0.74, d ? 32 : 6, mix(K.shade, K.deep, k), mix(K.leaf, K.lime, k), { seg: d ? 7 : 5, sway: 0.35, leaf: d ? 0.72 : 1.15, lean: [-x * 0.05, -z * 0.05] }); }
    b.tint = 0.4; lianas(b, [[1.5, 1.2, 13.5, 5.8, 0.25], [-1.8, 0.6, 14, 6.6, 0.3], [0.4, -2, 14, 7, 0.3]], d); return b;
  },
  meranti(d) { // batang kemerahan, mahkota payung lebar, akar gantung dan paku langsuir
    const b = builder(23); b.buttress(0.6, d ? 6 : 4, 1.7, 2.3, 0.19, K.meranti, K.merantiLo, 0.9);
    b.tube([[0, -0.6, 0], [0.05, 1.8, 0], [-0.25, 5, 0.1], [0.1, 8.4, -0.1], [0.4, 10.6, 0.1]], [0.78, 0.6, 0.47, 0.38, 0.2], d ? 9 : 6, barkCol(K.merantiLo, K.meranti, 0.75), { wob: 0.13 });
    const P = [[4.1, 8.9, 0.8, 2.0], [1.3, 10.3, 3.7, 2.5], [-3.3, 9.0, 2.6, 2.1], [-3.4, 10.9, -1.7, 2.5], [0.4, 9.2, -4.0, 2.1], [2.7, 11.6, -2.0, 2.4], [-0.3, 13.1, 0.8, 2.7]];
    for (const [x, y, z] of P.slice(0, 6)) b.tube([[0, 6.9 + Math.abs(x) * 0.12, 0], [x * 0.5, y - 1.3, z * 0.5], [x * 0.92, y - 0.25, z * 0.92]], [0.2, 0.14, 0.06], 4, () => K.meranti);
    b.tint = 1; for (const [x, y, z, s] of P) { const k = clamp((y - 9) / 3, 0, 1); b.puff([x, y, z], s, s * 0.68, d ? 32 : 6, mix(K.shade, K.deep, k * 0.8), mix(K.leaf, K.lime, 0.25 + k * 0.6), { seg: d ? 7 : 5, sway: 0.4, leaf: d ? 0.72 : 1.15, lean: [-x * 0.05, -z * 0.05] }); }
    b.tint = 0.3; lianas(b, [[2.8, 1.1, 8.8, 3.6, 0.3], [-2.4, 2, 9, 3.2, 0.25], [1.2, -3.2, 9, 4, 0.3], [-2.9, -1.4, 9.4, 4.4, 0.2], [3.6, -1.6, 9, 5, 0.3], [0.8, 3.4, 9.3, 4.6, 0.25]], d);
    if (d) { birdNest(b, [-0.1, 4.5, 0.42], 1.25, 8); birdNest(b, [0.25, 6.6, -0.3], 1, 6); } return b;
  },
  ketapang(d) { // pokok lapis tengah: dahan bertingkat seperti pagoda
    const b = builder(37); b.buttress(0.2, 4, 0.55, 0.7, 0.08, K.bark, K.barkLo);
    b.tube([[0, -0.5, 0], [0.12, 2.4, 0.05], [-0.12, 5.2, 0.1], [0.05, 8.2, 0], [0, 9.8, 0]], [0.3, 0.21, 0.17, 0.11, 0.04], d ? 6 : 5, barkCol(K.barkLo, K.bark, 0.9), { wob: 0.1 });
    const T = [[1.9, 6.7, 0.7, 1.45], [-1.5, 7.3, 1.5, 1.6], [-0.7, 6.6, -1.8, 1.35], [1.1, 8.3, -0.9, 1.5], [-0.4, 9.4, 0.4, 1.6]];
    T.forEach(([x, y, z, s], i) => { const k = i / 4; if (d || i < 3) { b.tint = 0; b.tube([[0, y - 1.7, 0], [x * 0.6, y - 0.9, z * 0.6], [x * 0.95, y - 0.2, z * 0.95]], [0.09, 0.06, 0.03], 3, () => K.bark); } b.tint = 1; b.puff([x, y, z], s, s * 0.7, d ? 24 : 5, mix(K.shade, K.deep, k), mix(K.leaf, K.lime, 0.2 + k * 0.7), { seg: d ? 6 : 4, sway: 0.5, leaf: d ? 0.78 : 1.2 }); });
    return b;
  },
  palma(d) {
    const b = builder(41), pts = [0, 1, 2, 3, 4, 5].map((i) => { const t = i / 5; return [1.5 * t * t, -0.5 + 8.6 * t, 0.25 * Math.sin(t * 3)]; }), top = pts[5];
    b.tube(pts, [0.3, 0.19, 0.17, 0.155, 0.14, 0.13], d ? 6 : 5, (t) => mix(Math.round(t * 5) % 2 ? K.palm : mul(K.palm, 0.66), K.moss, 0.4 * (1 - smooth(0, 0.4, t))));
    b.tube([[top[0], top[1] - 0.1, top[2]], [top[0] + 0.08, top[1] + 0.9, top[2]]], [0.19, 0.06], 5, (t) => mix(K.leaf, K.lime, t));
    b.tint = 1; const n = d ? 11 : 8, q = add(top, [0.06, 0.7, 0]); for (let i = 0; i < n; i++) b.frond(q, i * 2.39996, b.r.range(2.9, 3.6), [0.95, 0.5, 0.15][i % 3], [0.55, 0.62, 0.55][i % 3], d ? 11 : 6, d ? 0.95 : 1.15, K.deep, i % 3 ? K.leaf : K.lime, { from: 0.1, sway: 0.7, hang: 0.45, rib: 0.05 });
    b.tint = 0; for (let i = 0; i < (d ? 5 : 3); i++) { const a = i * 1.26, p = add(top, [Math.sin(a) * 0.26, -0.12, Math.cos(a) * 0.26]), o = [[0, 0.11, 0], [0, -0.12, 0]].map((v) => ({ p: add(p, v), n: norm(add([Math.sin(a), 0, Math.cos(a)], v, 3)), c: mix(K.gold, K.raff, 0.5) })), rg = [0, 1, 2, 3].map((k) => { const n2 = [Math.sin(k * PI / 2), 0, Math.cos(k * PI / 2)]; return { p: add(p, n2, 0.1), n: n2, c: mix(K.gold, K.raff, 0.7) }; }); for (let k = 0; k < 4; k++) for (const e of o) b.tri(e, rg[k], rg[(k + 1) % 4]); }
    return b;
  },
  pisang(d) {
    const b = builder(53); b.duck = 1;
    const one = (x, z, h, s, n, ph) => {
      b.tint = 0; b.tube([[x, -0.3, z], [x + 0.05, h * 0.55, z], [x + 0.1, h, z]], [0.19 * s, 0.15 * s, 0.09 * s], d ? 6 : 4, (t) => mix(mix(K.palm, K.moss, 0.55), K.lime, t * 0.7), { sway: 0.1 }); b.tint = 1;
      for (let i = 0; i < n; i++) b.blade([x + 0.1, h - 0.1, z], ph + i * 2.39996, s * b.r.range(1.9, 2.5), i < 2 ? 1.25 : b.r.range(0.65, 1.0), i < 2 ? 0.25 : b.r.range(0.5, 0.78), 0.72 * s, d ? 4 : 2, i % 4 === 3 ? K.teal : K.deep, i % 3 ? K.lime : K.sun, { from: 0.14, sway: 0.55, rag: 1, hang: 0.25, fat: 0.6 });
    };
    one(0, 0, 2.1, 1, d ? 9 : 6, 0); one(0.95, 0.55, 1.3, 0.75, d ? 7 : 3, 1.1); if (d) one(-0.75, 0.75, 0.6, 0.55, 5, 2);
    b.tint = 0; b.tube([[0.1, 2, 0], [0.55, 1.95, 0.35], [0.72, 1.45, 0.48], [0.72, 1.12, 0.48]], [0.04, 0.045, 0.13, 0.02], 4, (t) => t > 0.5 ? mix(K.orchid, K.raffLo, 0.6) : K.lime, { sway: 0.15 }); return b;
  },
  pakuPokok(d) { // paku pokok: batang berbulu, payung pelepah
    const b = builder(61); b.duck = 1; b.tube([[0, -0.3, 0], [0.1, 1.2, 0], [0, 2.5, 0.05]], [0.2, 0.13, 0.15], 5, (t) => mix(K.barkLo, K.bark, t), { wob: 0.25 }); b.tint = 1;
    const n = d ? 11 : 7; for (let i = 0; i < n; i++) b.frond([0, 2.45, 0.05], i / n * TAU + (i % 2) * 0.1, b.r.range(1.9, 2.4), i % 2 ? 0.75 : 0.42, 0.5, d ? 9 : 6, d ? 0.52 : 0.62, K.deep, i % 2 ? K.lime : K.leaf, { from: 0.08, sway: 0.5, hang: 0.18 });
    for (let i = 0; i < 3; i++) b.blade([0, 2.5, 0.05], i * 2.1 + 0.5, 0.75, 1.45, -0.1, 0.12, 2, K.lime, K.sun, { from: 0, sway: 0.2 }); return b;
  },
  pakis(d) { // rumpun lantai hutan: pakis, keladi, orkid tanah
    const b = builder(71); b.duck = 1; b.tint = 1;
    const fern = (x, z, s, n, hi) => { for (let i = 0; i < n; i++) b.frond([x, 0, z], i / n * TAU + b.r.range(-0.2, 0.2) + x, s * b.r.range(0.85, 1.15), b.r.range(0.95, 1.25), 0.5, d ? 7 : 4, s * (d ? 0.3 : 0.36), K.deep, hi, { from: 0.1, sway: 0.4, hang: 0.12, rib: 0.02 }); };
    fern(0, 0, 1.5, d ? 9 : 6, K.lime); if (d) { fern(1.15, 0.5, 1.05, 7, K.leaf); fern(0.3, 1.25, 0.8, 5, K.sun); }
    for (let i = 0; i < (d ? 7 : 3); i++) b.blade([-0.6 + 0.1 * Math.sin(i * 2), 0, 0.55], i * 2.39996, b.r.range(1.05, 1.5), b.r.range(0.95, 1.25), 0.5, 0.72, d ? 3 : 2, K.shade, i % 2 ? K.leaf : K.teal, { from: 0.5, sway: 0.35, hang: 0.35, fat: 0.35, rib: 0.022 });
    b.tint = 0; for (let i = 0; i < (d ? 3 : 0); i++) { const p = [0.35 + i * 0.22, 0.62 + 0.16 * (i % 2), -0.6 - i * 0.12]; b.tri({ p: [p[0] - 0.015, 0, p[2]], n: [0, 1, 0], c: K.leaf }, { p: [p[0] + 0.015, 0, p[2]], n: [0, 1, 0], c: K.leaf }, { p, n: [0, 1, 0], c: K.lime, s: 0.2 }); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU, u = [Math.sin(a), 0.35, Math.cos(a)], v = [Math.sin(a + 0.9), 0.25, Math.cos(a + 0.9)]; b.tri({ p, n: [0, 1, 0], c: K.gold, s: 0.2 }, { p: add(p, u, 0.13), n: [0, 1, 0], c: K.orchid, s: 0.2 }, { p: add(p, v, 0.13), n: [0, 1, 0], c: K.orchid, s: 0.2 }); } } return b;
  },
  helikonia(d) { // semak rendang + helikonia berbunga merah kuning
    const b = builder(83); b.duck = 1; b.tint = 1;
    b.puff([0.5, 0.35, -0.35], 0.85, 0.75, d ? 34 : 7, mix(K.shade, K.deep, 0.4), K.leaf, { seg: d ? 6 : 4, sway: 0.18, leaf: d ? 0.72 : 1.1 }); if (d) b.puff([-0.55, 0.22, -0.55], 0.6, 0.5, 18, K.deep, K.lime, { seg: 5, sway: 0.15, leaf: 0.8 });
    for (let i = 0; i < (d ? 9 : 4); i++) b.blade([-0.15 + 0.2 * Math.sin(i * 2.1), 0, 0.4 + 0.15 * Math.cos(i * 2.1)], i * 2.39996, b.r.range(1.5, 2.15), b.r.range(1.12, 1.38), 0.32, d ? 0.38 : 0.5, d ? 3 : 2, K.deep, i % 2 ? K.lime : K.sun, { from: 0.38, sway: 0.4, fat: 0.7, rib: 0.022 });
    b.tint = 0; for (let j = 0; j < (d ? 2 : 1); j++) { const x = -0.45 + j * 0.65, z = 0.75 - j * 0.15, h = 1.5 - j * 0.3; b.tube([[x, 0, z], [x + 0.05, h, z + 0.05]], [0.022, 0.015], 3, () => K.lime, { sway: 0.2 }); for (let i = 0; i < (d ? 5 : 3); i++) { const q = i % 2 ? 1 : -1, y = h - 0.1 - i * 0.14, w = 0.3 - i * -0.02, p = [x + 0.04, y, z + 0.04], n = norm([0.2 * q, 0.6, 0.8]), c = mix(K.coral, K.raff, 0.25); for (const zz of [0.06, -0.06]) b.tri({ p: add(p, [0, 0.07, 0]), n, c, s: 0.2 }, { p: add(p, [0, -0.09, zz]), n, c, s: 0.2 }, { p: add(p, [q * w, 0.11, 0]), n, c: K.gold, s: 0.2 }); } } return b;
  },
  rumput(d) {
    const b = builder(97); b.tint = 1; const n = d ? 11 : 7; for (let i = 0; i < n; i++) { const a = i * 2.39996, R = 0.11 * Math.sqrt(i) + 0.03, h = b.r.range(0.28, 0.6), x = Math.sin(a) * R, z = Math.cos(a) * R, w = d ? 0.05 : 0.07, t = a + 1.3, l = h * 0.5, N = [0, 1, 0]; b.tri({ p: [x + Math.cos(t) * w, -0.08, z - Math.sin(t) * w], n: N, c: K.leaf }, { p: [x - Math.cos(t) * w, -0.08, z + Math.sin(t) * w], n: N, c: K.leaf }, { p: [x + Math.sin(a) * l, h, z + Math.cos(a) * l], n: N, c: i % 3 ? K.lime : K.sun, s: 0.35 }); } return b;
  },
  batu() { // batu bulat berlumut, jejari ~1, puncak y = 0.92
    const b = builder(101), g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; b.tint = 0.6;
    const V = (i) => { const v = [p.getX(i), p.getY(i), p.getZ(i)], k = 1 + 0.13 * noise2(v[0] * 1.9 + 7, v[2] * 1.9 + v[1] * 2.3); let y = v[1] * k; if (y > 0.6) y = 0.6 + (y - 0.6) * 0.75; return [v[0] * k, Math.min(0.92, y * 1.02), v[2] * k]; };
    for (let i = 0; i < p.count; i += 3) { const q = [V(i), V(i + 1), V(i + 2)], n = norm(cross(sub(q[1], q[0]), sub(q[2], q[0]))), my = (q[0][1] + q[1][1] + q[2][1]) / 3, w = q.map((e) => { const s = norm(e), c = mix(K.stoneLo, K.stone, clamp(e[1] * 0.6 + 0.55, 0, 1)); return { p: e, n: norm(add(n, s, 1.1)), c: mix(c, mix(K.moss, K.lime, clamp(e[1] - 0.4, 0, 0.5)), smooth(0.35, 0.7, n[1] * 0.75 + my * 0.25 + 0.15 * noise2(e[0] * 3, e[2] * 3))) }; }); b.tri(...w); } return b;
  },
  cenuram(d) { // pokok jauh di lereng gunung: murah tetapi berlapis
    const b = builder(113); b.tube([[0, -1.5, 0], [0.1, 6, 0]], [0.34, 0.2], 4, (t) => mix(K.barkLo, K.palm, t)); b.tint = 1;
    for (const [x, y, z, R, q, k] of [[1.5, 0.7, 0.6, 2.1, 0.9, 0], [-0.4, 5.2, 0, 2.6, 0.72, 0.35], [0.8, 7.6, 0.3, 2.1, 0.8, 0.8]]) b.puff([x, y, z], R, R * q, d ? 7 : 4, mix(K.shade, K.deep, k), mix(K.leaf, K.lime, k), { seg: 4, sway: 0.25, leaf: 1.05 }); return b;
  },
};
function fallenLog(b) { // sepanjang paksi x, 5 m
  b.tube([[-2.5, 0.36, 0], [-1, 0.4, 0.05], [0.8, 0.4, 0], [2.5, 0.44, -0.05]], [0.4, 0.43, 0.41, 0.46], 8, (t, a, n) => mix(mix(K.barkLo, K.bark, 0.5 + 0.4 * hash(Math.round(a * 5))), K.moss, smooth(0.3, 0.8, n[1]) * 0.85), { wob: 0.12 });
  for (const s of [-1, 1]) { const c = [s * 2.46, s < 0 ? 0.36 : 0.44, 0]; for (let k = 0; k < 8; k++) { const e = (q, R) => ({ p: [c[0], c[1] + Math.sin(q / 8 * TAU) * R, Math.cos(q / 8 * TAU) * R], n: [s, 0, 0], c: R > 0.3 ? K.palm : mul(K.barkLo, 0.7) }); b.quad(e(k, 0.24), e(k + 1, 0.24), e(k + 1, 0.42), e(k, 0.42)); b.tri({ p: [c[0] - s * 0.25, c[1], 0], n: [s, 0, 0], c: mul(K.barkLo, 0.35) }, e(k, 0.24), e(k + 1, 0.24)); } }
  for (let i = 0; i < 7; i++) { const x = -1.9 + i * 0.6 + (i % 2) * 0.12, z = i % 3 === 1 ? -0.36 : 0.36, y = 0.42 + 0.12 * (i % 2), s = 0.16 + 0.09 * hash(i + 3), q = Math.sign(z), c = i % 2 ? K.coral : K.gold; for (let k = 0; k < 4; k++) { const e = (j) => ({ p: [x + Math.cos(j / 4 * PI) * s, y, z + q * Math.sin(j / 4 * PI) * s], n: [0, 1, 0.3 * q], c: K.cream }); b.tri({ p: [x, y + 0.09, z], n: [0, 1, 0.2 * q], c }, e(k), e(k + 1)); b.tri({ p: [x, y - 0.09, z], n: [0, -1, 0.3 * q], c: K.palm }, e(k), e(k + 1)); } }
  for (let i = 0; i < 6; i++) b.frond([1.4, 0.8, 0], i / 6 * TAU, 0.75, 0.9, 0.55, 5, 0.19, K.deep, K.lime, { from: 0.05, sway: 0.2, hang: 0.1 });
}
function rafflesia(b) { // jejari ~0.7 m, lima kelopak tebal bertompok
  const D = 0.22; for (let i = 0; i < 5; i++) {
    const a0 = i / 5 * TAU, R = [0.26, 0.45, 0.64, 0.76], W = [0.42, 0.66, 0.62, 0.36], Y = [D + 0.02, D + 0.1, D + 0.03, D - 0.13], row = R.map((q, j) => [-1, 0, 1].map((s) => { const a = a0 + s * W[j], k = s ? 0.97 : 1; return { p: [Math.sin(a) * q * k, Y[j] - (s ? 0.05 : 0) + i * 0.012, Math.cos(a) * q * k], n: norm([Math.sin(a) * 0.4 * (j - 0.6), 1, Math.cos(a) * 0.4 * (j - 0.6)]), c: mix(K.raff, K.raffLo, j === 0 ? 0.6 : s ? 0.25 : 0) }; }));
    for (let j = 0; j < 3; j++) for (let s = 0; s < 2; s++) b.quad(row[j][s], row[j][s + 1], row[j + 1][s + 1], row[j + 1][s]);
    for (let k = 0; k < 7; k++) { // tompok krim mengikut lengkung kelopak
      const da = [-0.36, 0.3, 0.0, -0.22, 0.38, 0.12, -0.42][k], q0 = [0.44, 0.42, 0.52, 0.62, 0.57, 0.67, 0.55][k], z = [0.036, 0.03, 0.045, 0.034, 0.036, 0.026, 0.024][k], c = mix(K.cream, K.coral, 0.12);
      const e = (h) => { const u = Math.sin(h) * z, v = Math.cos(h) * z, q = q0 + v, g = da + u / q0, w = q < R[1] ? 0 : q < R[2] ? 1 : 2, t = (q - R[w]) / (R[w + 1] - R[w]); return { p: [Math.sin(a0 + g) * q, lerp(Y[w], Y[w + 1], t) - 0.05 * Math.abs(g) / lerp(W[w], W[w + 1], t) + i * 0.012 + 0.009, Math.cos(a0 + g) * q], n: [0, 1, 0], c }; };
      for (let h = 1; h < 5; h++) b.tri(e(0), e(h / 6 * TAU), e((h + 1) / 6 * TAU));
    }
  }
  const N = 10, ring = (R, y, c, n) => Array.from({ length: N }, (_, k) => { const a = k / N * TAU; return { p: [Math.sin(a) * R, y, Math.cos(a) * R], n: norm([Math.sin(a) * n, 1, Math.cos(a) * n]), c }; }), A = ring(0.33, D + 0.02, K.raffLo, 1.5), B = ring(0.27, D + 0.2, mix(K.raff, K.coral, 0.5), 0.3), E = ring(0.17, D + 0.17, K.raff, -0.6), F = ring(0.15, D + 0.02, mul(K.raffLo, 0.45), -1.5);
  for (let k = 0; k < N; k++) { const m = (k + 1) % N; for (const [p, q] of [[A, B], [B, E], [E, F]]) b.quad(p[k], p[m], q[m], q[k]); b.tri({ p: [0, D + 0.04, 0], n: [0, 1, 0], c: K.gold }, F[k], F[m]); }
}

// ---------- Penempatan ----------
function plan() {
  const r = rng(20260), out = Object.fromEntries(Object.keys(KIND).map((k) => [k, []])), colliders = [], big = [], statics = [];
  const tintLeaf = (x, z, wild = 0.1) => { const n = noise2(x * 0.06 + 40, z * 0.06), w = r.range(-wild, wild), k = r.range(0.86, 1.12); return [k * (1 + n * 0.16 + w), k * (1 + n * 0.03), k * (1 - n * 0.14 - w * 0.6)]; };
  const clear = (x, z, d) => big.every((o) => (o.x - x) ** 2 + (o.z - z) ** 2 > (d + o.r) ** 2);
  const edge = (x, z) => Math.abs(x) < 80 && Math.abs(z) < 80 && riverDist(x, z) > 10 && Math.abs(z - gullyZ(x)) > 10.5;
  const put = (k, x, z, s, o = {}) => out[k].push({ x, z, y: heightAt(x, z) - (o.sink ?? 0.05), yaw: o.yaw ?? r() * TAU, s, sy: o.sy ?? s * r.range(0.9, 1.12), c: o.c || tintLeaf(x, z, o.wild), up: o.up || 0 });
  const trunk = (x, z, rad, h = 9) => { if (Math.hypot(x, z) < 76) { const y = heightAt(x, z); colliders.push({ type: 'cyl', x, z, r: rad, y0: y - 1, y1: y + h }); } };
  const grid = (cell, jit, fn, rank) => { const pts = []; for (let x = -78; x <= 78; x += cell) for (let z = -78; z <= 78; z += cell) pts.push([x + r.range(-jit, jit) * cell, z + r.range(-jit, jit) * cell]); const o = r.shuffle(pts); if (rank) { const v = new Map(o.map((p) => [p, rank(...p) + r.range(-0.3, 0.3)])); o.sort((a, b) => v.get(b) - v.get(a)); } for (const [x, z] of o) fn(x, z); };
  const glade = (x, z) => noise2(x * 0.07 + 3, z * 0.07 + 11) < -0.42; // tempat lapang semula jadi
  const inner = (x, z) => Math.hypot(x, z) < 71;

  // Gelung batu bulat di Lembah Batu Bulat, terbuka ke timur (denai) dan bercelah.
  const boulder = (x, z, s, sy, yaw = r() * TAU, sink = 0.25) => {
    const g = r.range(0.85, 1.12), e = s * 0.7, y = Math.min(heightAt(x, z), Math.min(heightAt(x + e, z), heightAt(x - e, z), heightAt(x, z + e), heightAt(x, z - e)) + 0.15 * s); out.batu.push({ x, z, y: y - sink * s, yaw, s, sy: s * sy, c: [g, g * 1.01, g * r.range(0.94, 1.06)], up: 0 });
    if (s > 0.55) { colliders.push({ type: 'cyl', x, z, r: s * 0.9, y0: y - 1, y1: y - sink * s + 0.92 * s * sy }); big.push({ x, z, r: s }); }
  };
  // Pusat dan arah pintu masuk dibaca dari pelan; batu dibuang jika tebing sungai atau jurang terlalu dekat.
  const GX = L.CHEST.x, GZ = L.CHEST.z + 1.5, gp = L.PATHS.find((p) => Math.hypot(p[p.length - 1][0] - GX, p[p.length - 1][1] - GZ) < 8), gq = gp ? gp[gp.length - 2] : [GX + 1, GZ], ga = Math.atan2(gq[1] - GZ, gq[0] - GX);
  [[38, 1.5, 0.95], [66, 2.2, 1.2], [98, 1.55, 1.0], [130, 2.4, 1.35], [165, 1.7, 0.9], [196, 2.1, 1.25], [232, 2.5, 1.3], [262, 1.5, 1.0], [292, 2.2, 1.15], [322, 1.55, 0.95]].forEach(([deg, s, sy], i) => { const a = ga + deg * PI / 180, R = 9.2 + (i % 3) * 0.5, x = GX + Math.cos(a) * R, z = GZ + Math.sin(a) * R; if (riverDist(x, z) > 8 && Math.abs(z - gullyZ(x)) > 8.6 && pathDist(x, z) > s + 1.6) boulder(x, z, s, sy, i * 1.9); });

  const giant = (k, x, z, s, rad) => { put(k, x, z, s, { sink: 0.1, wild: k === 'meranti' && r() < 0.2 ? 0.3 : 0.1 }); trunk(x, z, rad * s, 14); big.push({ x, z, r: 1.7 * s }); };
  const nT = { tualang: 16, meranti: 26, ketapang: 60, palma: 36, pisang: 52, pakuPokok: 42 };
  grid(9, 0.42, (x, z) => { if (out.tualang.length < nT.tualang && inner(x, z) && isFree(x, z, 2.6) && x < 50 && clear(x, z, 8.5) && !glade(x, z)) giant('tualang', x, z, r.range(0.85, 1.15), 0.95); });
  grid(6, 0.42, (x, z) => { if (out.meranti.length < nT.meranti && inner(x, z) && isFree(x, z, 2.2) && x < 50 && clear(x, z, 4.6) && !glade(x, z)) giant('meranti', x, z, r.range(0.85, 1.12), 0.88); });
  grid(5, 0.45, (x, z) => { if (out.ketapang.length < nT.ketapang && inner(x, z) && isFree(x, z, 1.6) && clear(x, z, 2.1) && !glade(x, z)) { put('ketapang', x, z, r.range(0.9, 1.15), { wild: 0.16 }); trunk(x, z, 0.36); big.push({ x, z, r: 0.8 }); } });
  grid(5.5, 0.45, (x, z) => { if (out.palma.length < nT.palma && inner(x, z) && isFree(x, z, 0.9) && clear(x, z, 1.6)) { put('palma', x, z, r.range(0.85, 1.15)); trunk(x, z, 0.28); big.push({ x, z, r: 0.6 }); } });

  // Balak tumbang dan bunga rafflesia: hadiah kecil bagi yang menjelajah.
  const near = (x, z, m, d, ok = () => true) => { for (let i = 0; i < 240; i++) { const a = i * 2.39996, R = 0.35 * Math.sqrt(i) * 1.6, X = x + Math.sin(a) * R, Z = z + Math.cos(a) * R; if (isFree(X, Z, m) && clear(X, Z, d) && ok(X, Z)) return [X, Z]; } return null; };
  for (const [x, z, yaw] of [[-16, 30, 0.4], [18, 32, -0.7], [-30, 22, 1.2], [-26, -17, 0.2], [30, -4, -0.4], [22, 52, 0.9], [-52, 28, -0.3], [40, 24, 1.4]]) {
    const p = near(x, z, 2.4, 2.6, (X, Z) => L.slopeAt(X, Z) < 0.22); if (!p) continue; const [X, Z] = p, dx = Math.cos(yaw), dz = -Math.sin(yaw), h1 = heightAt(X + dx * 2.2, Z + dz * 2.2), h0 = heightAt(X - dx * 2.2, Z - dz * 2.2), y = (h0 + h1) / 2 - 0.08;
    statics.push([fallenLog, new THREE.Matrix4().makeTranslation(X, y, Z).multiply(new THREE.Matrix4().makeRotationY(yaw)).multiply(new THREE.Matrix4().makeRotationZ(Math.atan2(h1 - h0, 4.4)))]);
    colliders.push({ type: 'box', x: X, z: Z, hx: 2.45, hz: 0.38, rot: yaw, y0: y - 1, y1: y + 0.82 }); for (const t of [-1.7, 0, 1.7]) big.push({ x: X + dx * t, z: Z + dz * t, r: 0.7 });
  }
  for (const [x, z] of [[-55, -21], [-42, 41], [41, 31], [-14, 23]]) { const p = near(x, z, 0.6, 1.1); if (!p) continue; const s = r.range(1.05, 1.35); statics.push([rafflesia, new THREE.Matrix4().makeTranslation(p[0], heightAt(...p) - 0.08, p[1]).multiply(new THREE.Matrix4().makeRotationY(r() * 6)).multiply(new THREE.Matrix4().makeScale(s, s, s))]); big.push({ x: p[0], z: p[1], r: 1 }); }

  // Batu di hutan dan di tebing sungai.
  grid(9, 0.45, (x, z) => { if (out.batu.length < 34 && inner(x, z) && isFree(x, z, 1.8) && clear(x, z, 1.6)) { const s = r.range(0.7, 1.7); boulder(x, z, s, r.range(0.7, 1.05)); for (let i = 0; i < 2; i++) { const a = r() * TAU, X = x + Math.sin(a) * s * 1.4, Z = z + Math.cos(a) * s * 1.4; if (isFree(X, Z, 0.6)) boulder(X, Z, s * r.range(0.25, 0.4), 0.8); } } });
  for (let x = -70; x < 40; x += 5.2) for (const q of [-1, 1]) { const X = x + r.range(-2, 2), Z = L.riverZ(X) + q * r.range(6.6, 8.4); if (Math.abs(X) > 6 && r() < 0.62 && pathDist(X, Z) > 3) boulder(X, Z, r.range(0.4, 1.05), 0.75, undefined, 0.3); }

  // Lapisan bawah. Lebih tebal berhampiran barang tersembunyi, pangkal pokok dan tebing sungai.
  const thicket = (x, z) => 0.35 * noise2(x * 0.11 + 20, z * 0.11) + 0.5 * (1 - smooth(3, 9, pathDist(x, z))) + 0.3 * (1 - smooth(9, 14, riverDist(x, z)));
  for (const t of [L.CRYSTALS[0], L.CRYSTALS[2]]) for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, R = r.range(3.3, 4.4), x = t.x + Math.sin(a) * R, z = t.z + Math.cos(a) * R; if (i !== 2 && isFree(x, z, 0.4) && clear(x, z, 0.4)) { put(['pisang', 'helikonia', 'pakuPokok'][i % 3], x, z, r.range(0.95, 1.2)); big.push({ x, z, r: 0.6 }); } }
  grid(4.6, 0.45, (x, z) => { if (out.pisang.length < nT.pisang && Math.hypot(x, z) < 75 && isFree(x, z, 1) && clear(x, z, 1.1) && thicket(x, z) > 0.12) { put('pisang', x, z, r.range(0.9, 1.35)); big.push({ x, z, r: 0.9 }); } }, thicket);
  grid(4.8, 0.45, (x, z) => { if (out.pakuPokok.length < nT.pakuPokok && Math.hypot(x, z) < 75 && isFree(x, z, 0.9) && clear(x, z, 0.9) && thicket(x, z) > -0.05) { put('pakuPokok', x, z, r.range(0.85, 1.3)); big.push({ x, z, r: 0.8 }); } }, thicket);
  grid(2.5, 0.48, (x, z) => { const h = r() < 0.42 ? 'helikonia' : 'pakis'; if (out[h].length < (h === 'pakis' ? 210 : 150) && Math.hypot(x, z) < 77 && isFree(x, z, 0.35) && clear(x, z, 0.1) && thicket(x, z) > -0.12) { put(h, x, z, r.range(0.95, 1.6), { up: 0.8 }); big.push({ x, z, r: 0.55 }); } }, thicket);

  // Rumput: tepi denai, tepi kem, celah hutan.
  const grassOk = (x, z) => { if (pathDist(x, z) < 1.7 || riverDist(x, z) < 8.6 || (Math.abs(z - gullyZ(x)) < 8.6 && x < cliffX(z)) || Math.hypot(x, z) > 74 || (x > cliffX(z) - 2.5 && x < cliffX(z) + 2) || (x > 50 && Math.abs(z - L.CAVE.z) < 8)) return false; for (const p of L.PADS) if (Math.hypot(x - p.x, z - p.z) < p.r - 1.6) return false; for (const s of L.STUMP.steps) if (Math.hypot(x - s.x, z - s.z) < 1.5) return false; for (const s of [...L.PLANKS, L.LOOKOUT]) if (Math.hypot(x - s.x, z - s.z) < 1.6) return false; return true; };
  grid(2.05, 0.5, (x, z) => { const p = pathDist(x, z), w = p < 5 ? 0.95 : 0.12 + 0.4 * smooth(-0.1, 0.5, -noise2(x * 0.07 + 3, z * 0.07 + 11)); if (out.rumput.length < 900 && r() < w && grassOk(x, z)) put('rumput', x, z, r.range(0.8, 1.6), { up: 1, sink: 0 }); });

  // Dinding hutan di lereng gunung sempadan.
  for (let ring = 0; ring < 3; ring++) { const R0 = [73.5, 78, 83.5][ring], n = Math.round(R0 * TAU / [5.2, 4.8, 5.6][ring]); for (let i = 0; i < n; i++) { const a = (i + ring * 0.5 + r.range(-0.3, 0.3)) / n * TAU, R = R0 + r.range(-1.2, 1.4), x = Math.cos(a) * R, z = Math.sin(a) * R; if (edge(x, z) && clear(x, z, 0.8) && !(x > 66 && Math.abs(z - L.CAVE.z) < 5 && R < 75)) { put('cenuram', x, z, r.range(0.85, 1.4), { sink: 0.3, wild: 0.16 }); trunk(x, z, 0.4, 7); } } }
  out.cenuram = r.shuffle(out.cenuram);
  return { out, colliders, statics };
}

// ---------- Bahan ----------
function floraMaterial(uniforms) {
  const m = new THREE.MeshToonMaterial({ color: 0xffffff, vertexColors: true, gradientMap: toon().gradientMap, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aW; uniform float uT; uniform vec3 uP;')
      .replace('#include <color_vertex>', `#include <color_vertex>
        vColor.rgb = color.rgb;
        #ifdef USE_INSTANCING_COLOR
          vColor.rgb *= mix(vec3(1.), instanceColor.rgb, aW.y);
        #endif`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 o = instanceMatrix[3].xyz;
        #else
          vec3 o = floor(position * .2);
        #endif
        float ph = o.x * .35 + o.z * .27, gust = .6 + .4 * sin(uT * .45 + o.x * .06 + o.z * .04);
        transformed.x += aW.x * gust * (sin(uT * 1.5 + ph + position.y * .7) * .16 + sin(uT * 3.7 + position.x * 2.1 + position.z * 1.7) * .045);
        transformed.z += aW.x * gust * (cos(uT * 1.2 + ph * 1.3 + position.y * .6) * .12);
        #ifdef USE_INSTANCING
          // Daun rendah menyelak apabila pemain lalu.
          vec3 away = o + mat3(instanceMatrix) * vec3(position.x, 0., position.z) - uP; float near = (1. - smoothstep(.3, 1.3, length(away.xz))) * step(abs(o.y - uP.y), 2.5) * step(position.y, 2.2);
          transformed += (vec3(away.x, -.35, away.z) * mat3(instanceMatrix)) * near * min(aW.x * 1.6, .7);
          // Tumbuhan rendah merunduk jika berada di antara kamera dan pemain.
          if (aW.z > .5) {
            vec2 ab = uP.xz - cameraPosition.xz; float L2 = dot(ab, ab), k = L2 < 170. ? clamp(dot(o.xz - cameraPosition.xz, ab) / max(L2, .01), 0., .72) : 0.;
            transformed.y *= mix(.12, 1., smoothstep(1., 2.6, distance(o.xz, cameraPosition.xz + ab * k)));
          }
        #endif`);
    // Tiada pusingan normal di belakang daun: cahaya kelihatan menembusi, cuma digelapkan sedikit.
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <color_fragment>', '#include <color_fragment>\nif (!gl_FrontFacing) diffuseColor.rgb *= vec3(.8, .9, .74);');
  };
  m.customProgramCacheKey = () => 'flora1'; return m;
}

// Setiap jenis: satu mesh dekat (geometri penuh, berbayang) + dua mesh jauh (utara/selatan, geometri ringan).
// Dibahagi semula hanya apabila pemain bergerak beberapa meter. cut = jarak hilang untuk tumbuhan rendah.
const NEAR = { high: 20, low: 10 }, MOVE = 4;
const CUT = { high: { pakis: 56, helikonia: 58, rumput: 44 }, low: { pakis: 30, helikonia: 36, rumput: 22, pisang: 48, pakuPokok: 44 } };
const FIXED = { batu: 1, cenuram: 4 }, NOSHADOW = new Set(['pakis', 'helikonia', 'rumput', 'cenuram']);

export function createFlora(scene, { quality = 'high' } = {}) {
  const { out, colliders, statics } = plan(), uniforms = { uT: { value: 0 }, uP: { value: new THREE.Vector3(0, -99, 0) } }, mat = floraMaterial(uniforms), group = new THREE.Group(), lods = [], ring = [], geos = {}; group.name = 'flora';
  const geo = (k, d, l = false) => { if (!geos[k + d + l]) { lite = l; geos[k + d + l] = KIND[k](d).geo(); lite = false; } return geos[k + d + l]; };
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), QY = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), N = new THREE.Vector3(), col = new THREE.Color();
  const make = (k, list, d, shadow) => {
    const m = new THREE.InstancedMesh(geo(k, d), mat, Math.max(1, list.length)); m.name = k; m.castShadow = shadow; m.receiveShadow = k !== 'cenuram';
    list.forEach((i, j) => {
      QY.setFromAxisAngle(UP, i.yaw); if (i.up) { const e = 0.6; N.set(heightAt(i.x - e, i.z) - heightAt(i.x + e, i.z), 2 * e, heightAt(i.x, i.z - e) - heightAt(i.x, i.z + e)).normalize().lerp(UP, 1 - i.up).normalize(); Q.setFromUnitVectors(UP, N).multiply(QY); } else Q.copy(QY);
      m.setMatrixAt(j, M.compose(P.set(i.x, i.y, i.z), Q, S.set(i.s, i.sy, i.s))); m.setColorAt(j, col.setRGB(i.c[0], i.c[1], i.c[2], THREE.LinearSRGBColorSpace));
    });
    m.computeBoundingSphere(); group.add(m); return m;
  };
  for (const k in KIND) {
    const list = out[k]; if (FIXED[k]) { const n = FIXED[k]; for (let c = 0; c < n; c++) { const m = make(k, n === 1 ? list : list.filter((i) => (i.x > 0) + 2 * (i.z > 0) === c), 1, !NOSHADOW.has(k)); if (k === 'cenuram') ring.push(m); } continue; }
    const near = make(k, list, 1, !NOSHADOW.has(k)), mats = near.instanceMatrix.array.slice(), cols = near.instanceColor.array.slice(), far = k === 'rumput' ? null : [0, 1].map((h) => make(k, list.filter((i) => (i.z > 0 ? 1 : 0) === h), 0, false));
    lods.push({ k, list, mats, cols, near, far });
  }
  const fixed = builder(7), done = new Map(); for (const [fn, m] of statics) { if (!done.has(fn)) { const b = builder(5); fn(b); done.set(fn, b); } fixed.stamp(done.get(fn), m); }
  const sm = new THREE.Mesh(fixed.geo(), mat); sm.name = 'balak'; sm.castShadow = sm.receiveShadow = true; group.add(sm);
  scene.add(group);

  let mode = quality === 'low' ? 'low' : 'high', lx = 1e9, lz = 1e9;
  const copy = (L0, i, m) => { const a = m.instanceMatrix.array, c = m.instanceColor.array, n = m.count++; for (let q = 0; q < 16; q++) a[n * 16 + q] = L0.mats[i * 16 + q]; for (let q = 0; q < 3; q++) c[n * 3 + q] = L0.cols[i * 3 + q]; };
  const flush = (m) => { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true; };
  function sort(x, z) {
    lx = x; lz = z; const R = NEAR[mode] ** 2;
    for (const o of lods) {
      const cut = (CUT[mode][o.k] || 999) ** 2; o.near.count = 0; if (o.far) o.far[0].count = o.far[1].count = 0;
      for (let i = 0; i < o.list.length; i++) { const p = o.list[i], d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d > cut) continue; if (!o.far || d < R) copy(o, i, o.near); else copy(o, i, o.far[p.z > 0 ? 1 : 0]); }
      const s = o.near.boundingSphere; s.center.set(x, heightAt(x, z) + 6, z); s.radius = (o.far ? NEAR[mode] : CUT[mode][o.k]) + 16;
      flush(o.near); if (o.far) { flush(o.far[0]); flush(o.far[1]); }
    }
  }
  const setQuality = (q) => { mode = q === 'low' ? 'low' : 'high'; const low = mode === 'low'; for (const m of ring) { m.geometry = geo('cenuram', 0, low); m.count = Math.ceil(m.instanceColor.count * (low ? 0.8 : 1)); } for (const o of lods) o.far?.forEach((m) => { m.geometry = geo(o.k, 0, low); }); sort(lx > 1e8 ? L.SPAWN.x : lx, lx > 1e8 ? L.SPAWN.z : lz); };
  setQuality(mode);
  return {
    colliders, group, setQuality,
    update(dt, t, playerPos) { uniforms.uT.value = t; if (!playerPos) return; uniforms.uP.value.copy(playerPos); if ((playerPos.x - lx) ** 2 + (playerPos.z - lz) ** 2 > MOVE * MOVE) sort(playerPos.x, playerPos.z); },
  };
}
