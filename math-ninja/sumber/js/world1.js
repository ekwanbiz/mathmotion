// Dunia 1: Hutan Buluh Jepun, pagi berkabus keemasan.
import * as THREE from '../vendor/three.module.min.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';
import { rng, noise, mat4 } from './kit.js';

export const OPTS = { amp: 0.32, rise: 6.5 };

const FOG = 0xefc988, SUN = [-0.55, 0.6, -0.58];
const ENV = {
  sky: { top: 0x5a9cbd, mid: 0xf7d692, bottom: FOG, sun: 0xfff0c4, sunSize: 0.05, stars: false },
  fog: { color: FOG, near: 14, far: 118 }, sunColor: 0xffdc9e, sunIntensity: 3.0, sunDir: SUN,
  hemiSky: 0xffecc8, hemiGround: 0x5c6b3e, hemiIntensity: 1.8, particles: 'leaves', exposure: 1.1,
};
const C = { wood: 0x4a3022, wood2: 0x6b4630, woodL: 0x9a6d45, plaster: 0xe9dcc0, tile: 0x3d4a55, tile2: 0x55646e, stone: 0x8c8f84, stoneD: 0x666a62, moss: 0x68803f,
  red: 0xc23a22, redD: 0x8f2618, black: 0x221d1c, paper: 0xffdf9e, gold: 0xd6a23c, thatch: 0x9b7a48, thatch2: 0x7f6138, indigo: 0x2b4468, rope: 0xd9c08a };

const lin = (() => { const m = new Map(); return h => m.get(h) || m.set(h, new THREE.Color(h)).get(h); })();
const UBOX = new THREE.BoxGeometry(1, 1, 1);
const cylCache = new Map(), cyl = (rt, rb, n = 8) => { const k = rt + '|' + rb + '|' + n; return cylCache.get(k) || cylCache.set(k, new THREE.CylinderGeometry(rt, rb, 1, n)).get(k); };
const BALL = new THREE.IcosahedronGeometry(1, 1), LANT = new THREE.SphereGeometry(1, 10, 6), CONE = new THREE.ConeGeometry(1, 1, 7);

// pengumpul segi tiga berwarna rata
class Tris {
  constructor() { this.p = []; this.c = []; }
  tri(a, b, d, col, k = 1) { this.p.push(...a, ...b, ...d); for (let i = 0; i < 3; i++) this.c.push(col.r * k, col.g * k, col.b * k); }
  // segi empat; dir = arah luar yang dikehendaki
  quad(a, b, c, d, dir, col, k = 1) {
    const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], vx = d[0] - b[0], vy = d[1] - b[1], vz = d[2] - b[2];
    const s = (uy * vz - uz * vy) * dir[0] + (uz * vx - ux * vz) * dir[1] + (ux * vy - uy * vx) * dir[2];
    if (s >= 0) { this.tri(a, b, c, col, k); this.tri(a, c, d, col, k); } else { this.tri(a, c, b, col, k); this.tri(a, d, c, col, k); }
  }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); return g; }
}

// bumbung limas melengkung dengan hujung cucuran terangkat, jalur genting
function roofGeo(W, D, h, { rx = W * .55, lift = .55, pow = 1.55, th = .2, N = 12, M = 4, a = C.tile, b = C.tile2, moss = 0 } = {}) {
  const T = new Tris(), ca = lin(a), cb = lin(b), cm = lin(C.moss), under = lin(C.wood), edge = lin(moss ? C.wood2 : 0x2c353d);
  const y = (s, t) => h * Math.pow(1 - t, pow) + lift * t * t * t * Math.pow(Math.abs(s), 4);
  const front = (s, t, q, o) => [s * (rx + (W - rx) * t), y(s, t) - o, q * t * D], side = (s, t, q, o) => [q * (rx + (W - rx) * t), y(s, t) - o, s * t * D];
  for (const [f, n, dirOf] of [[front, N, q => [0, 0, q]], [side, Math.max(4, Math.round(N * D / W)), q => [q, 0, 0]]]) for (const q of [-1, 1]) for (let i = 0; i < n; i++) {
    const s0 = -1 + 2 * i / n, s1 = -1 + 2 * (i + 1) / n;
    for (let j = 0; j < M; j++) { const t0 = j / M, t1 = (j + 1) / M, mossy = moss && noise(i * .9 + q * 7 + (f === side ? 31 : 0), j * 1.3) < moss;
      T.quad(f(s0, t0, q, 0), f(s1, t0, q, 0), f(s1, t1, q, 0), f(s0, t1, q, 0), [0, 1, 0], mossy ? cm : i % 2 ? ca : cb, .82 + .26 * t1); }
    T.quad(f(s0, .4, q, th), f(s1, .4, q, th), f(s1, 1, q, th), f(s0, 1, q, th), [0, -1, 0], under);
    T.quad(f(s0, 1, q, 0), f(s1, 1, q, 0), f(s1, 1, q, th), f(s0, 1, q, th), dirOf(q), edge);
  }
  return T.geo();
}
// rasuk melengkung (kasagi torii, susur jambatan)
function beamGeo(w, h, d, curve, n = 10, taper = 0) { const g = new THREE.BoxGeometry(w, h, d, n, 1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / (w / 2); p.setY(i, p.getY(i) + curve * u * u * Math.abs(u)); p.setX(i, p.getX(i) + Math.sign(u) * taper * (p.getY(i) > 0 ? 1 : 0) * u * u); } g.computeVertexNormals(); return g; }

function rockGeo(seed) {
  const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = .72 + .5 * noise(x * 1.7 + seed + 20, z * 1.7 + y * 2.1 + 20); p.setXYZ(i, x * k, Math.max(-.45, y * k * .8), z * k); }
  g.computeVertexNormals(); const n = g.attributes.normal, col = new Float32Array(p.count * 3), st = lin(C.stone), dk = lin(C.stoneD), ms = lin(0x7a9345), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const t = Math.min(1, Math.max(0, (n.getY(i) - .25) * 2)); c.copy(dk).lerp(st, Math.min(1, Math.max(0, p.getY(i) + .6))).lerp(ms, t * .9); col.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.deleteAttribute('uv'); return g;
}

// ATLAS: jalur kiri = batang beruas (berulang menegak), kanan = dua dahan daun
function bambooTexture(R) {
  const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d', { willReadFrequently: true });
  const lg = g.createLinearGradient(0, 0, 64, 0); lg.addColorStop(0, '#5f7d2c'); lg.addColorStop(.35, '#b5c667'); lg.addColorStop(.6, '#93ad48'); lg.addColorStop(1, '#4c6a26'); g.fillStyle = lg; g.fillRect(0, 0, 64, S);
  for (let i = 0; i < 90; i++) { g.fillStyle = R() < .5 ? 'rgba(60,80,20,.12)' : 'rgba(240,240,170,.12)'; g.fillRect(R() * 64, R() * S, 1.5, 20 + R() * 90); }
  for (const y of [10, 266]) { g.fillStyle = 'rgba(238,236,196,.95)'; g.fillRect(0, y, 64, 9); g.fillStyle = 'rgba(52,62,22,.95)'; g.fillRect(0, y + 9, 64, 6); g.fillStyle = 'rgba(238,236,196,.35)'; g.fillRect(0, y + 15, 64, 16); }
  const leaf = (x, y, a, l, w, col) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * .3, -w, l, 0); g.quadraticCurveTo(l * .3, w, 0, 0); g.fill(); g.restore(); };
  const cols = ['#4f7a2c', '#66923a', '#7fa848', '#98ba58', '#b6cc6c', '#5b8534'];
  for (const cy of [128, 384]) { g.save(); g.beginPath(); g.rect(76, cy - 122, 432, 244); g.clip(); g.strokeStyle = '#6a7d38'; g.lineWidth = 4;
    for (let b = 0; b < 5; b++) { const a = (b - 2) * .3; g.beginPath(); g.moveTo(80, cy); const L = 300 - Math.abs(b - 2) * 30, ex = 80 + Math.cos(a) * L, ey = cy + Math.sin(a) * L * .75; g.quadraticCurveTo((80 + ex) / 2, (cy + ey) / 2 - 14, ex, ey); g.stroke();
      for (let i = 0; i < 17; i++) { const t = .18 + .82 * i / 16, x = 80 + (ex - 80) * t, y = cy + (ey - cy) * t - 14 * 2 * t * (1 - t); leaf(x, y, a + (i % 2 ? 1 : -1) * (.35 + R() * .55), 62 + R() * 46, 7 + R() * 4, cols[Math.floor(R() * cols.length)]); } }
    g.restore(); }
  const im = g.getImageData(0, 0, S, S), d = im.data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 8) { d[i] = 112; d[i + 1] = 148; d[i + 2] = 62; d[i + 3] = 0; }
  const t = new THREE.DataTexture(new Uint8Array(d.buffer), S, S); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

// satu rumpun: batang melengkung + kad daun
function clumpGeo(R, { stalks, spread, hMin, hMax, sides, seg, cards, size, low = 0, rad = .085 }) {
  const P = [], N = [], U = [], K = [], I = []; const v = (p, n, u, k) => { P.push(...p); N.push(...n); U.push(...u); K.push(...k); return P.length / 3 - 1; };
  const card = (o, yaw, pitch, L, W, row, k, roll) => { const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), d = [cy * cp, sp, sy * cp], w = [-sy * Math.cos(roll), Math.sin(roll), cy * Math.cos(roll)], v0 = row ? .52 : .02, v1 = v0 + .46;
    const n = [cy * .45, .85, sy * .45], q = []; for (const [a, b, uu, vv] of [[0, -.5, .155, v0], [0, .5, .155, v1], [1, -.5, .99, v0], [1, .5, .99, v1]]) q.push(v([o[0] + d[0] * L * a + w[0] * W * b, o[1] + d[1] * L * a + w[1] * W * b, o[2] + d[2] * L * a + w[2] * W * b], n, [uu, vv], a ? [k * 1.12, k * 1.08, k * .9] : [k * .72, k * .78, k * .72]));
    I.push(q[0], q[1], q[2], q[2], q[1], q[3]); };
  for (let s = 0; s < stalks; s++) {
    const a = s / stalks * 6.283 + R() * .9, r = spread * (s ? .35 + .65 * R() : .1), bx = Math.cos(a) * r, bz = Math.sin(a) * r, h = hMin + (hMax - hMin) * R(), lean = (.5 + R() * 1.5) * h / 11, la = a + (R() - .5), rr = rad * (.75 + .5 * R()), tint = .8 + .35 * R(), yel = R() < .2 ? 1.25 : 1;
    const at = t => [bx + Math.cos(la) * lean * t * t, h * t, bz + Math.sin(la) * lean * t * t], v0 = Math.floor(R() * 8) / 8; let prev = null;
    for (let j = 0; j <= seg; j++) { const t = j / seg, c = at(t), rad2 = rr * (1 - .72 * t), ring = []; for (let i = 0; i <= sides; i++) { const b = i / sides * 6.283, nx = Math.cos(b), nz = Math.sin(b); const k = tint * (.55 + .5 * Math.min(1, t * 4)); ring.push(v([c[0] + nx * rad2, c[1] - (j ? 0 : .4), c[2] + nz * rad2], [nx, .15, nz], [.008 + .105 * Math.abs(i / sides * 2 - 1), v0 + h * t / 1.25], [k * yel, k, k * .85])); }
      if (prev) for (let i = 0; i < sides; i++) I.push(prev[i], ring[i], prev[i + 1], prev[i + 1], ring[i], ring[i + 1]); prev = ring; }
    for (let i = 0; i < cards; i++) { const t = .3 + .7 * Math.pow((i + .6) / cards, .8), o = at(Math.min(1, t)), L = size * (.8 + .5 * R()) * (1.15 - .4 * t); card(o, a + i * 2.4 + R(), .15 - R() * .6, L, L * .62, i & 1, .72 + .42 * t + R() * .12, (R() - .5) * 1.2); }
  }
  for (let i = 0; i < low; i++) { const a = i / low * 6.283 + R(), L = 1.3 + R() * .8; card([Math.cos(a) * .25, .05, Math.sin(a) * .25], a, .45 + R() * .5, L, L * .7, i & 1, .62 + R() * .2, (R() - .5) * 1.4); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); return g;
}
function tuftGeo(R) { const P = [], N = [], K = []; for (let i = 0; i < 9; i++) { const a = i * .7 + R(), l = .2 + R() * .26, o = .03 + R() * .2, w = .022 + R() * .014, cx = Math.cos(a), sz = Math.sin(a), b = .12 + R() * .22; P.push(cx * o - sz * w, -.05, sz * o + cx * w, cx * o + sz * w, -.05, sz * o - cx * w, cx * (o + b), l, sz * (o + b)); for (let k = 0; k < 3; k++) N.push(cx * .2, .95, sz * .2); K.push(.17, .25, .06, .17, .25, .06, .5, .56, .17); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); return g; }
function mapleGeo(R) {
  const list = [], paint = (g, f) => { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, c = new Float32Array(p.count * 3), o = new THREE.Color(); for (let i = 0; i < p.count; i++) { f(p.getX(i), p.getY(i), p.getZ(i), o); c.set([o.r, o.g, o.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.deleteAttribute('uv'); list.push(g); };
  const bark = (x, y, z, o) => o.set(0x5a4030); const limb = (x0, y0, z0, x1, y1, z1, r0, r1) => { const a = new THREE.Vector3(x0, y0, z0), b = new THREE.Vector3(x1, y1, z1), d = b.clone().sub(a), g = new THREE.CylinderGeometry(r1, r0, d.length(), 6, 1, true); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); paint(g, bark); };
  limb(0, -.4, 0, .3, 2.4, .1, .3, .2); limb(.3, 2.4, .1, -1.3, 4, .5, .17, .08); limb(.3, 2.4, .1, 1.7, 3.9, -.6, .17, .08); limb(.3, 2.4, .1, .4, 4.8, .2, .16, .08);
  const lo = new THREE.Color(0x9c2f18), hi = new THREE.Color(0xf2a03a);
  for (const [x, y, z, s] of [[-1.7, 4.1, .6, 1.35], [1.9, 4, -.7, 1.45], [.3, 5.1, .2, 1.6], [-.5, 4.3, -1.5, 1.2], [.7, 4.2, 1.6, 1.25], [-2.7, 3.5, -.3, .85], [2.9, 3.4, .4, .9]]) { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), k = s * (.7 + .6 * noise(X * 2.3 + x + 40, Z * 2.3 + Y * 2.7 + 40)); p.setXYZ(i, X * k + x, Y * k * .62 + y, Z * k + z); } g.computeVertexNormals(); paint(g, (X, Y, Z, o) => o.copy(lo).lerp(hi, Math.min(1, Math.max(0, (Y - y) / s * .7 + .45)))); }
  return mergeGeometries(list);
}

// tekstur butiran tanah: R = bintik halus, G = tompok lembut, B = daun gugur
function groundTexture(R) {
  const S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d'); const d = new Uint8Array(S * S * 4);
  g.fillStyle = '#000'; g.fillRect(0, 0, S, S); g.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { const x = R() * S, y = R() * S, a = R() * 6.28, l = 6 + R() * 7; for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { g.save(); g.translate(x + ox, y + oy); g.rotate(a); g.beginPath(); g.moveTo(-l, 0); g.quadraticCurveTo(0, -l * .3, l, 0); g.quadraticCurveTo(0, l * .3, -l, 0); g.fill(); g.restore(); } }
  const lf = g.getImageData(0, 0, S, S).data, wrap = (x, y, n) => { const f = (a, b) => noise((a % n + n) % n + 3, (b % n + n) % n + 3), i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v); return (f(i, j) * (1 - s) + f(i + 1, j) * s) * (1 - t) + (f(i, j + 1) * (1 - s) + f(i + 1, j + 1) * s) * t; };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = (y * S + x) * 4, u = x / S, v = y / S; d[i] = 255 * (.5 * R() + .5 * wrap(u * 64, v * 64, 64)); d[i + 1] = 255 * (.6 * wrap(u * 8, v * 8, 8) + .4 * wrap(u * 20, v * 20, 20)); d[i + 2] = lf[i]; d[i + 3] = 255; }
  const t = new THREE.DataTexture(d, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

// daun dua muka tanpa sisi belakang yang gelap
function noFlip(m, key) { const pre = m.onBeforeCompile; m.onBeforeCompile = s => { pre(s); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - ?1\.0/, '1.0')); }; m.customProgramCacheKey = () => 'w1leaf' + key; return m; }

export function build(kit, L) {
  const R = rng(4711), low = kit.low, H = (x, z) => kit.height(x, z), occ = [], foes = L.areas.flatMap(a => a.enemies || []), boss = L.areas[3], WATER = -.9, RZ = L.river.z;
  const occupied = (x, z, r) => occ.some(o => Math.hypot(x - o[0], z - o[1]) < o[2] + r), clear = (x, z, r) => kit.pathDist(x, z) > 3 + r && foes.every(f => Math.hypot(x - f[1], z - f[2]) > 3 + r) && !occupied(x, z, r);
  // pembina bahagian dalam rangka setempat
  const at = (x, y, z, ry = 0, s = 1) => { const M = mat4({ x, y, z, ry, s }); const o = { M,
    box: (c, w, h, d, px, py, pz, r = {}, m) => (kit.add(UBOX, c, { x: px, y: py, z: pz, sx: w, sy: h, sz: d, ...r }, m, M), o),
    cyl: (c, rt, rb, h, px, py, pz, n = 8, r = {}, m) => (kit.add(cyl(rt, rb, n), c, { x: px, y: py, z: pz, sy: h, ...r }, m, M), o),
    geo: (g, c, t = {}, m) => (kit.add(g, c, t, m, M), o), glow: (px, py, pz, c, sz) => { const v = new THREE.Vector3(px, py, pz).applyMatrix4(M); kit.glow(v.x, v.y, v.z, c, sz); return o; },
    pt: (px, pz) => { const v = new THREE.Vector3(px, 0, pz).applyMatrix4(M); return [v.x, v.z]; } }; return o; };

  // ---------- RUPA BUMI ----------
  { const a = new THREE.Color(0x5d7a36), b = new THREE.Color(0x7f9443), dk = new THREE.Color(0x44592b), bed = new THREE.Color(0x6b6446), n0 = kit.root.children.length;
    kit.terrain((x, z, h, sd, pd, o) => { o.copy(a).lerp(b, noise(x * .13, z * .13)); o.lerp(dk, Math.min(1, Math.max(0, sd / 6)) * .75); if (h < -.35) o.lerp(bed, Math.min(1, (-.35 - h) * 1.6)); });
    const terr = kit.root.children.slice(n0), mat = terr[0].material, tex = groundTexture(R); mat.userData.tex = tex;
    for (const m of terr) { const p = m.geometry.attributes.position, d = new Float32Array(p.count); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); let v = kit.pathDist(x, z); for (const [k, r] of [[0, 4.5], [1, 6]]) { const c = k ? L.areas[k] : L.start; v = Math.min(v, Math.max(0, Math.hypot(x - c.x, z - c.z) - r)); } d[i] = v; } m.geometry.setAttribute('aPD', new THREE.BufferAttribute(d, 1)); m.geometry.deleteAttribute('uv'); }
    mat.onBeforeCompile = s => { s.uniforms.tG = { value: tex };
      s.vertexShader = 'attribute float aPD;varying float vPD;varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvPD=aPD;vW=position;');
      s.fragmentShader = 'uniform sampler2D tG;varying float vPD;varying vec3 vW;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        vec3 g1=texture2D(tG,vW.xz*.21).rgb, g2=texture2D(tG,vW.zx*.053).rgb, g3=texture2D(tG,vW.xz*.013+.3).rgb;
        float pm=1.-smoothstep(-.35,.35,vPD-2.35-(g2.g-.5)*3.4-(g1.g-.5)*1.1); pm*=smoothstep(-.8,-.3,vW.y);
        vec3 dirt=mix(vec3(.36,.225,.115),vec3(.56,.385,.215),g1.g*.6+g3.g*.4); float rut=smoothstep(.55,.0,abs(abs(vPD)-.95)); dirt*=1.-rut*.16;
        vec3 grass=diffuseColor.rgb*(.68+.62*g1.g)*(.8+.4*g3.g);
        vec3 base=mix(grass,dirt,pm)*(.8+.4*g1.r); float edge=pm*(1.-pm)*4.; base*=1.-edge*.28;
        float lf=g1.b*smoothstep(.42,.6,g2.g+.12*(1.-pm)); base=mix(base,mix(vec3(.62,.43,.13),vec3(.52,.5,.16),g2.r),lf*.75); diffuseColor.rgb=base;`); };
    mat.customProgramCacheKey = () => 'w1terrain'; }

  // ---------- STRUKTUR ----------
  const ridge = (o, y, rx, col) => { o.box(col, rx * 2 + .5, .34, .42, 0, y + .1, 0).box(C.tile2, rx * 2 + .7, .12, .56, 0, y + .32, 0); for (const q of [-1, 1]) o.box(col, .22, .75, .5, q * (rx + .28), y + .28, 0, { rz: -q * .18 }); };
  const chochin = (o, x, y, z, s = 1, col = 0xffa648) => { o.geo(LANT, col, { x, y, z, sx: .26 * s, sy: .34 * s, sz: .26 * s }, 'glow').cyl(C.black, .13 * s, .13 * s, .08 * s, x, y + .34 * s, z, 6).cyl(C.black, .13 * s, .13 * s, .08 * s, x, y - .34 * s, z, 6).box(C.black, .02, .25 * s, .02, x, y + .48 * s, z); for (const k of [-.12, .12]) o.cyl(0xd9702a, .262 * s, .262 * s, .02, x, y + k * s, z, 10, {}, 'glow'); o.glow(x, y, z, 0xff9a3c, 2.1 * s); };

  function house(x, z, face, { w = 8, d = 6, h = 2.9, rh = 2.9, thatch = false, shop = false, wall = C.plaster } = {}) {
    const fx = Math.sin(face), fz = Math.cos(face), y = Math.max(H(x, z) - .4, H(x + fx * (d / 2 + 1.3), z + fz * (d / 2 + 1.3))), o = at(x, y, z, face), F = .55, top = F + h, hw = w / 2, hd = d / 2; occ.push([x, z, Math.hypot(hw, hd) + .8]);
    o.box(C.stoneD, w + .5, 3, d + .5, 0, F - 1.6, 0).box(C.woodL, w + 1.2, .14, d + .3, 0, F - .07, 0).box(C.woodL, w + 1.2, .14, 1.5, 0, F - .07, hd + .7).box(C.wood, w + 1.24, .2, .12, 0, F - .12, hd + 1.42);
    for (let i = 0; i < 5; i++) o.box(C.stone, .3, .9, .3, -hw + i * w / 4, .02, hd + 1.25); for (let i = 1; i < 8; i++) o.box(C.wood2, .025, .02, 1.45, -hw + i * w / 8, F + .005, hd + .7);
    o.box(C.stone, 1.7, .28, .7, 0, .12, hd + 1.85).box(wall, w, h, d, 0, F + h / 2, 0).box(C.wood2, w + .03, .9, d + .03, 0, F + .45, 0);
    for (const u of [-1, 1]) { for (const v of [-1, 1]) o.box(C.wood, .26, h, .26, u * hw, F + h / 2, v * hd); for (const q of [-.33, .33]) o.box(C.wood, .06, h, .2, u * (hw + .01), F + h / 2, q * d); for (const yy of [.95, 2.05]) o.box(C.wood, .06, .16, d, u * (hw + .02), F + yy, 0);
      o.box(C.paper, .05, .85, 1.3, u * (hw + .03), F + 1.5, 0, {}, 'glow'); for (let i = -2; i <= 2; i++) o.box(C.wood, .07, .95, .05, u * (hw + .05), F + 1.5, i * .27); }
    o.box(C.wood, w, .2, .08, 0, F + 2.3, hd + .03).box(C.wood, w, .16, .06, 0, F + 2.0, -hd - .02); for (let i = 1; i < 4; i++) o.box(C.wood, .2, h, .06, -hw + i * w / 4, F + h / 2, -hd - .02);
    // pintu shoji
    const n = 4, pw = (w - .6) / n; for (let i = 0; i < n; i++) { const px = -w / 2 + .3 + pw * (i + .5); if (shop && i === 1) { o.box(0x2a1d16, pw - .1, 2.1, .06, px, F + 1.1, hd + .02); continue; }
      o.box(i % 2 ? 0xffd88e : 0xffe6b4, pw - .1, 1.5, .05, px, F + 1.42, hd + .03, {}, 'glow').box(C.woodL, pw - .06, .62, .08, px, F + .34, hd + .03); for (let k = 0; k <= 4; k++) o.box(C.wood, k % 4 ? .035 : .1, 2.15, .05, px + (k / 4 - .5) * (pw - .06), F + 1.12, hd + .07); for (let k = 0; k < 4; k++) o.box(C.wood, pw - .06, .035, .05, px, F + .85 + k * .44, hd + .07); }
    for (const u of [-1, -.36, .36, 1]) o.box(C.wood, .16, h - .1, .16, u * (hw + .35), F + h / 2, hd + 1.2); o.box(C.wood, w + 1.1, .2, .2, 0, top - .12, hd + 1.2);
    const rw = hw + 1.5, rd = hd + 1.9, rx = hw * .62; o.geo(roofGeo(rw, rd, rh, thatch ? { rx, lift: .2, pow: 1.12, th: .45, a: C.thatch, b: C.thatch2, moss: .25, M: 5 } : { rx, lift: .75 }), 0, { y: top - .1 }); ridge(o, top - .1 + rh, rx, thatch ? C.wood : C.tile);
    if (thatch) for (let i = -2; i <= 2; i++) o.box(C.woodL, .14, .14, 1.5, i * rx * .45, top + rh + .22, 0, { rx: .0 }).box(C.wood2, .1, .1, 1.3, i * rx * .45, top + rh + .05, .42, { rx: .8 }).box(C.wood2, .1, .1, 1.3, i * rx * .45, top + rh + .05, -.42, { rx: -.8 });
    chochin(o, -hw * .62, top - .75, hd + 1.45, 1.05, shop ? 0xff6a3a : 0xffb25a); chochin(o, hw * .62, top - .75, hd + 1.45, 1.05, shop ? 0xff6a3a : 0xffb25a); o.glow(0, F + 1.4, hd + .5, 0xffb866, 5.5);
    if (shop) { for (let i = 0; i < 5; i++) o.box(i % 2 ? 0x34527c : C.indigo, .72, .8, .04, -1.5 + i * .75, top - .62, hd + 1.28, { rx: .06 }); o.box(C.wood2, 2.6, .7, .14, 0, top + .55, hd + 1.75, { rx: -.12 }).box(C.gold, 2.3, .06, .05, 0, top + .78, hd + 1.84).box(C.gold, 2.3, .06, .05, 0, top + .33, hd + 1.88);
      for (let i = -1; i <= 1; i++) o.box(C.gold, .34, .08, .05, i * .7, top + .55, hd + 1.87).box(C.gold, .08, .34, .05, i * .7, top + .55, hd + 1.87); o.box(C.woodL, 1.8, .5, .8, hw - 1.3, F + .28, hd + .6); for (let i = 0; i < 6; i++) o.geo(BALL, i % 2 ? 0xe07b2c : 0xb9382a, { x: hw - 1.95 + (i % 3) * .5, y: F + .62, z: hd + .42 + (i > 2 ? .36 : 0), s: .17 }); }
    const [cx, cz] = o.pt(0, 0), [px, pz] = o.pt(0, hd + .7); kit.addBox(cx, cz, hw + .1, hd + .1, face, y - 3, 12); kit.addPlatform(px, pz, hw + .6, .75, face, y + F); for (const u of [-1, -.36, .36, 1]) { const [a, b] = o.pt(u * (hw + .35), hd + 1.2); kit.addCircle(a, b, .12, y - 1, 5); } return o;
  }

  const kasagi = beamGeo(9.4, .42, .62, .42, 10, .25), kasagi2 = beamGeo(9.9, .2, .82, .46, 10, .25);
  function torii(x, z, rot, { y = Math.min(H(x, z), H(x + 3, z), H(x - 3, z)), s = 1, half = 3.5, stone = false, plaque = true, col = true } = {}) {
    const o = at(x, y, z, rot, s), r = stone ? C.stone : C.red, k = stone ? C.moss : C.black, h = 5.6, sx = half / 3.5;
    for (const u of [-1, 1]) { o.cyl(r, .24, .3, h, u * (half - .06), h / 2, 0, 10, { rz: u * .035 }).cyl(k, .36, .4, .7, u * (half + .05), .2, 0, 10).cyl(C.stoneD, .55, .62, .3, u * (half + .05), .02, 0, 10); if (col) { const [a, b] = o.pt(u * half, 0); kit.addCircle(a, b, .42 * s, y - 2, 9); occ.push([a, b, .8]); } }
    o.box(r, half * 2 + 1.5, .36, .3, 0, 4.35, 0).geo(kasagi, r, { y: 5.62, sx }).geo(kasagi2, k, { y: 5.92, sx }); for (const u of [-1, 1]) o.box(k, .14, .28, .5, u * (half - .35), 4.62, 0);
    if (plaque) o.box(C.black, .8, 1, .16, 0, 5, .05).box(C.gold, .64, .84, .06, 0, 5, .13).box(C.redD, .5, .7, .05, 0, 5, .16).box(C.gold, .34, .06, .04, 0, 4.84, .19).box(C.gold, .06, .36, .04, 0, 5.0, .19).box(C.gold, .06, .2, .04, -.15, 4.92, .19).box(C.gold, .06, .2, .04, .15, 4.92, .19); return o;
  }
  function toro(x, z, s = 1, ry = 0) { const y = H(x, z); const o = at(x, y, z, ry, s); o.cyl(C.stoneD, .42, .5, .3, 0, .1, 0, 6).cyl(C.stone, .17, .22, 1, 0, .7, 0, 8).cyl(C.stoneD, .4, .22, .2, 0, 1.28, 0, 6).box(C.stone, .52, .44, .52, 0, 1.6, 0).cyl(C.stone, .1, .62, .34, 0, 1.98, 0, 6).cyl(C.moss, .06, .42, .12, 0, 2.1, 0, 6).geo(BALL, C.stone, { y: 2.26, s: .12 });
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) o.box(0xffc25e, a ? .03 : .28, .26, a ? .28 : .03, a * .26, 1.6, b * .26, {}, 'glow'); o.glow(0, 1.6, 0, 0xffa040, 2.6); kit.addCircle(x, z, .42 * s, y - 1, 4); occ.push([x, z, .7]); }
  function jizo(x, z, ry) { const y = H(x, z), o = at(x, y, z, ry, 1.15); o.box(C.stoneD, .6, .3, .5, 0, .1, 0).cyl(C.stone, .17, .27, .62, 0, .55, 0, 8).geo(BALL, 0xa0a297, { y: 1, s: .2 }).cyl(C.red, .19, .3, .2, 0, .76, .02, 8).cyl(C.redD, .15, .215, .13, 0, 1.13, 0, 8).box(C.stoneD, .05, .02, .02, -.07, 1.0, .19).box(C.stoneD, .05, .02, .02, .07, 1.0, .19); kit.addCircle(x, z, .4, y - 1, 2.5); occ.push([x, z, .6]); }
  function plank(o, a, b, y0, y1, w, d, c, m) { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz, y1 - y0); const M = new THREE.Matrix4().lookAt(new THREE.Vector3(a[0], y0, a[1]), new THREE.Vector3(b[0], y1, b[1]), new THREE.Vector3(0, 1, 0)); M.setPosition((a[0] + b[0]) / 2, (y0 + y1) / 2, (a[1] + b[1]) / 2); if (o) M.premultiply(o.M); kit.add(UBOX, c, { sx: w, sy: d, sz: l }, m, M); }
  function fence(pts) { for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(len / 1.1)), P = k => [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]; let p = P(0); for (let k = 0; k <= n; k++) { const q = P(k), y = H(q[0], q[1]); kit.add(cyl(.055, .06, 5), 0xa89a55, { x: q[0], y: y + .5, z: q[1], sy: 1.15 }); if (k) for (const r of [.35, .85]) plank(null, p, q, H(p[0], p[1]) + r, y + r, .05, .05, 0xc0b069); p = q; } } }
  function rope(a, ya, b, yb, sag, n, col = C.rope, th = .1, shide = false) { let p = a, py = ya; for (let i = 1; i <= n; i++) { const t = i / n, q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], y = ya + (yb - ya) * t - sag * 4 * t * (1 - t); plank(null, p, q, py, y, th, th, col); if (shide && i < n) kit.add(UBOX, 0xf6f0e0, { x: q[0], y: y - .3, z: q[1], sx: .2, sy: .46, sz: .2, ry: .7, rz: .12 }); p = q; py = y; } }

  // MULA: torii besar, kedai teh, tanglung batu
  torii(0, -19, 0, { s: 1.12, half: 3.9 }); toro(-4.4, -9, 1.1); toro(4.4, -9, 1.1); toro(-4.6, -22.5); toro(4.6, -22.5);
  house(-14.6, -5.5, 1.15, { w: 7.5, d: 5, shop: true }); fence([[7.6, 9], [11, 5], [12, 0], [11, -5], [8, -9]]);

  // LALUAN: tanglung batu berselang & jizo
  for (const [x, z] of [[3.6, -36], [12.6, -39.5], [9.6, -80], [18.6, -80], [9.8, -104], [3.2, -108], [-6.6, -159], [-17.6, -157]]) toro(x, z);
  for (let i = 0; i < 5; i++) jizo(1.2 + i * 1.05, -46.6 - i * 2.05, 1.15);

  // DENAI BULUH: batu keramat bertali
  { const x = 28.4, z = -47, y = H(x, z); occ.push([x, z, 4.6]); const g = rockGeo(3); kit.add(g, 0, { x, y: y + 1.6, z, sx: 4.2, sy: 4.4, sz: 3.8, ry: .6 }); kit.add(rockGeo(9), 0, { x: x - 2.6, y: y + .4, z: z + 3.2, s: 1.7 }); kit.add(rockGeo(5), 0, { x: x - 2.4, y: y + .3, z: z - 3.6, s: 1.3, ry: 2 }); kit.addCircle(x, z, 3.7); kit.addCircle(x - 2.6, z + 3.2, 1.4, -5, 7); kit.addCircle(x - 2.4, z - 3.6, 1.1, -5, 7);
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, b = (i + 1) / 16 * 6.283, f = q => [x + Math.cos(q) * 3.85, z + Math.sin(q) * 3.55]; plank(null, f(a), f(b), y + 2.2, y + 2.2, .32, .32, C.rope); if (i % 2) kit.add(UBOX, 0xf8f2e2, { x: f(a)[0] * 1.0, y: y + 1.75, z: f(a)[1], sx: .28, sy: .7, sz: .28, ry: .8 }); }
    for (const s of [-1, 1]) toro(x - 5.4, z + s * 2.3, .9); }

  // PINTU GERBANG: torii + tembok berbumbung
  for (const g of L.gates) { const o = torii(g.x, g.z, g.rot, { y: H(g.x, g.z) - .05 });
    for (const u of [-1, 1]) { for (let i = 0; i < 4; i++) { const w = 2.9, uu = u * (3.75 + w * (i + .5)), [x, z] = o.pt(uu, 0), y = H(x, z), q = at(x, y, z, g.rot); q.box(C.stoneD, w + .02, 2.4, .95, 0, -.7, 0).box(C.plaster, w, 2.1, .6, 0, 1.45, 0).box(C.wood, .22, 2.2, .72, -u * w / 2, 1.45, 0).box(C.wood, w, .14, .68, 0, .62, 0).box(C.wood, w, .12, .68, 0, 2.36, 0);
        const T = new Tris(); for (let k = 0; k < 7; k++) for (const s of [-1, 1]) { const a = -w / 2 - .02 + k * (w + .04) / 7, b = a + (w + .04) / 7; T.quad([a, .5, 0], [b, .5, 0], [b, .02, s * .75], [a, .02, s * .75], [0, 1, 0], lin(k % 2 ? C.tile : C.tile2)); T.quad([a, .02, s * .75], [b, .02, s * .75], [b, -.08, s * .7], [a, -.08, s * .7], [0, 0, s], lin(C.black)); } q.geo(T.geo(), 0, { y: 2.5 }).box(C.tile, w, .18, .26, 0, 3.02, 0); occ.push([x, z, 1.7]); }
      const [cx, cz] = o.pt(u * (3.75 + 5.8), 0); kit.addBox(cx, cz, 5.85, .48, g.rot); chochin(o, u * 2.55, 3.55, 0, 1.15, 0xff7a3c); } }

  // SUNGAI & JAMBATAN
  { const b = L.bridge, l = b.len / 2, hw = b.w / 2, h0 = H(b.x, b.z + l) + .04, h1 = H(b.x, b.z - l) + .04, top = v => { const t = (v + l) / b.len; return h1 + (h0 - h1) * t + b.arch * (1 - (v / l) ** 2); };
    kit.addPlatform(b.x, b.z, hw, l + .15, 0, (u, v) => top(Math.max(-l, Math.min(l, v)))); occ.push([b.x, b.z, 8]); const o = at(b.x, 0, b.z), n = 30, zs = i => -l + i * b.len / n;
    for (let i = 0; i < n; i++) { const z0 = zs(i), z1 = zs(i + 1), zm = (z0 + z1) / 2, sl = Math.atan2(top(z1) - top(z0), z1 - z0); o.box([0xa8542f, 0xb5613a, 0x9a4a2a][i % 3], b.w + .3, .12, b.len / n - .045, 0, top(zm) - .06, zm, { rx: -sl }); }
    for (const s of [-1, 1]) { const X = s * (hw + .02), m = 12; for (let i = 0; i < m; i++) { const z0 = -l + i * b.len / m, z1 = -l + (i + 1) * b.len / m; plank(o, [X, z0], [X, z1], top(z0) - .28, top(z1) - .28, .34, .4, C.redD); plank(o, [X, z0], [X, z1], top(z0) + 1.02, top(z1) + 1.02, .17, .15, C.red); plank(o, [X, z0], [X, z1], top(z0) + .55, top(z1) + .55, .09, .12, C.red); if (i % 2) o.box(C.red, .1, .9, .1, X, top(z0) + .5, z0); }
      for (const v of [-l, -l / 3, l / 3, l]) { o.cyl(C.red, .15, .15, 1.6, X, top(v) + .5, v, 8).cyl(C.black, .17, .17, .12, X, top(v) + 1.28, v, 8).geo(BALL, C.gold, { x: X, y: top(v) + 1.48, z: v, s: .17, sy: 1.3 }); if (Math.abs(v) < l) o.cyl(C.redD, .2, .24, 4, X * .92, top(v) - 2.2, v, 8); }
      for (let i = 0; i < 5; i++) { const v = -l + (i + .5) * b.len / 5; kit.addBox(b.x + s * (hw + .08), b.z + v, .1, b.len / 10, 0, Math.max(-.2, top(v) - .6), 1.55 + .5); }
      for (const v of [-1, 1]) { const x = b.x + s * (hw + 1), z = b.z + v * (l + .9); toro(x + s * 1.1, z + v * .5, .95);
        const p = [s * hw, v * l], q = [s * (hw + 1.5), v * (l + 1.5)], yq = H(b.x + q[0], b.z + q[1]); plank(o, p, q, top(v * l) + 1.02, yq + .8, .15, .13, C.red); plank(o, p, q, top(v * l) + .5, yq + .4, .09, .1, C.red); o.cyl(C.red, .12, .13, 1.2, q[0], yq + .4, q[1], 8).cyl(C.black, .14, .14, .1, q[0], yq + 1, q[1], 8);
        for (let i = 1; i < 5; i++) kit.addCircle(b.x + s * (hw + .1 + i * .36), b.z + v * (l + i * .36), .16, yq - 1, 2.2); } }
    for (const v of [-l / 3, l / 3]) o.box(C.redD, b.w, .26, .26, 0, top(v) - .75, v); }
  // air
  let water; { const g = new THREE.PlaneGeometry(180, 13.4, 90, 8); g.rotateX(-Math.PI / 2); g.translate(0, WATER, RZ); const p = g.attributes.position, d = new Float32Array(p.count); for (let i = 0; i < p.count; i++) d[i] = WATER - H(p.getX(i), p.getZ(i)); g.setAttribute('aD', new THREE.BufferAttribute(d, 1));
    const m = new THREE.ShaderMaterial({ fog: true, transparent: true, depthWrite: false, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uT: kit.time, uS: { value: new THREE.Vector3(...SUN).normalize() }, tG: { value: groundTexture(R) } },
      vertexShader: 'attribute float aD;varying float vD;varying vec3 vW;\n#include <fog_pars_vertex>\nvoid main(){vD=aD;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
      fragmentShader: `uniform float uT;uniform vec3 uS;uniform sampler2D tG;varying float vD;varying vec3 vW;\n#include <fog_pars_fragment>\nvoid main(){vec2 p=vW.xz; float a=texture2D(tG,p*vec2(.035,.09)+vec2(-uT*.05,uT*.004)).g, b=texture2D(tG,p*vec2(.07,.15)+vec2(-uT*.085,-uT*.007)).g;
        vec3 n=normalize(vec3((a-.5)*.55,1.,(b-.5)*.8)); vec3 v=normalize(cameraPosition-vW); float f=.12+.88*pow(1.-max(0.,dot(n,v)),3.);
        vec3 c=mix(vec3(.10,.27,.22),vec3(.03,.14,.14),smoothstep(.1,1.1,vD)); c=mix(c,vec3(.8,.62,.36),f*.55); float r=a*.6+b*.4; c+=vec3(.5,.42,.25)*smoothstep(.62,.74,r)*.28;
        c+=vec3(1.,.85,.5)*pow(max(0.,dot(reflect(-uS,n),v)),160.)*.7; float e=vD+(a-.5)*.35; float foam=smoothstep(.3,.02,e)*smoothstep(.35,.6,b+.25*sin(vD*22.-uT*2.)); c=mix(c,vec3(.95,.93,.82),clamp(foam,0.,1.)*.8);
        gl_FragColor=vec4(c,clamp(.55+vD*.6,0.,.93)*smoothstep(-.02,.06,vD));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n#include <fog_fragment>\n}` });
    water = new THREE.Mesh(g, m); water.renderOrder = 1; kit.root.add(water); }
  // kilang air dengan roda berputar
  let wheel; { const hx = -2.5, hz = -101.5; house(hx, hz, 0, { w: 6.5, d: 5, rh: 3.1, thatch: true }); const g = [], put = (geo, c, t) => { const q = geo.toNonIndexed(); q.deleteAttribute('uv'); q.applyMatrix4(mat4(t)); const n = q.attributes.position.count, a = new Float32Array(n * 3), k = lin(c); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); q.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.push(q); };
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, y = Math.sin(a), x = Math.cos(a); put(UBOX, C.wood2, { x: x * 2, y: y * 2, sx: .7, sy: .07, sz: 1, rz: a }); for (const s of [-.5, .5]) { put(UBOX, C.wood, { x: x * 1.95, y: y * 1.95, z: s, sx: .2, sy: 1.06, sz: .1, rz: a }); if (i % 2) put(UBOX, C.woodL, { x: x, y: y, z: s, sx: 2, sy: .12, sz: .1, rz: a }); } } put(new THREE.CylinderGeometry(.18, .18, 1.6, 8), C.wood, { rx: Math.PI / 2 });
    wheel = new THREE.Mesh(mergeGeometries(g), new THREE.MeshLambertMaterial({ vertexColors: true })); wheel.position.set(3.4, .5, RZ - 4.6); wheel.castShadow = true; kit.root.add(wheel); occ.push([3.4, RZ - 4.6, 3]); const o = at(3.4, 0, RZ - 4.6); for (const s of [-.75, .75]) o.box(C.wood, .2, 2.8, .2, -.5, -.7, s, { rz: -.35 }).box(C.wood, .2, 2.8, .2, .5, -.7, s, { rz: .35 }); plank(null, [-2.5, -98], [3.2, RZ - 6.2], 1.2, .9, .5, .25, C.wood2); }

  // KAMPUNG SUNGAI
  house(-10.5, -106.2, -.05, { w: 8, d: 6, thatch: true }); house(-32.6, -122, 1.35, { w: 9, d: 6, rh: 3.2, shop: true }); house(-33, -137, 1.9, { w: 7, d: 5.5, thatch: true }); house(5.4, -141.5, -.92, { w: 8.5, d: 6, rh: 3.3, shop: true }); house(10.4, -127, -1.5, { w: 7, d: 5.5 });
  { // perigi, ampaian tanglung, pagar
    const x = -20.5, z = -121, y = H(x, z), o = at(x, y, z, .5); o.cyl(C.stone, .95, 1.05, .9, 0, .35, 0, 10).cyl(0x14201e, .75, .75, .04, 0, .81, 0, 10).box(C.wood, .16, 2.6, .16, -1, 1.3, 0).box(C.wood, .16, 2.6, .16, 1, 1.3, 0).box(C.wood, 2.2, .12, .12, 0, 2.3, 0).cyl(C.wood2, .16, .13, .3, .1, 1.35, 0, 8).box(C.rope, .03, .9, .03, .1, 1.85, 0).geo(roofGeo(1.7, 1.1, .8, { N: 8, M: 2, lift: .2, th: .1 }), 0, { y: 2.5 }); kit.addCircle(x, z, 1.15, y - 1, 5); occ.push([x, z, 1.8]);
    const pole = (px, pz) => { const py = H(px, pz); kit.add(cyl(.09, .12, 6), C.wood, { x: px, y: py + 2.2, z: pz, sy: 4.8 }); kit.addCircle(px, pz, .2, py - 1, 6); occ.push([px, pz, .5]); return [px, pz, py + 4.4]; };
    const span = (a, b, n) => { const G = at(0, 0, 0); rope(a, a[2], b, b[2], .7, 8, C.black, .035); for (let i = 1; i < n; i++) { const t = i / n; chochin(G, a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t - .7 * 4 * t * (1 - t) - .55, a[1] + (b[1] - a[1]) * t, 1.1, i % 2 ? 0xff7040 : 0xffb050); } };
    const p1 = pole(-1.6, -108.5), p2 = pole(3.8, -122), p3 = pole(-23.8, -130), p4 = pole(-4.6, -138), p5 = pole(-13, -112.6); span(p1, p2, 7); span(p5, p2, 8); span(p3, p4, 9);
    fence([[-23, -147], [-27, -142.5]]); fence([[-4, -146.2], [1, -144]]); }

  // KUIL LAMA: lorong torii merah, kuil di atas tangga batu, pagoda
  { const d = Math.atan2(10, -24), P = [[-12, -159], [-10.8, -163], [-9.2, -168], [-7.4, -172.3], [-5.7, -176.4]]; P.forEach(([x, z], i) => torii(x, z, i < 2 ? -.3 : Math.PI - d, { s: .8, half: 5.4, plaque: i === 0 || i === 4 }));
    const x = 15.3, z = -195.8, face = Math.atan2(-20, 13), fx = Math.sin(face), fz = Math.cos(face), y = Math.max(H(x, z) - .3, .1), F = 1.5, o = at(x, y, z, face); occ.push([x, z, 9]);
    o.box(C.stoneD, 12.4, 3.4, 10.4, 0, F - 1.7, 0).box(C.stone, 12.7, .22, 10.7, 0, F - .06, 0); for (let i = 0; i < 9; i++) o.box(C.moss, .9 + R(), .05, .5 + R() * .5, -5.5 + R() * 11, F + .06, 4.7 - R() * .4, { ry: R() }); for (let i = 0; i < 5; i++) o.box(i % 2 ? C.stone : 0x7d8176, 4.6, .3, .5, 0, F - .15 - i * .3, 5.55 + i * .46);
    o.box(0x8d6d50, 8, 3.2, 5.6, 0, F + 1.7, -1); for (const u of [-4, -1.35, 1.35, 4]) { o.cyl(C.redD, .22, .22, 3.4, u, F + 1.7, 3.4, 10).cyl(C.stone, .34, .38, .2, u, F + .1, 3.4, 10).box(C.redD, .3, 3.3, .3, u, F + 1.7, 1.85); } o.box(C.redD, 8.9, .3, .3, 0, F + 3.2, 3.4).box(C.redD, 8.4, .26, .2, 0, F + 2.75, 1.9);
    for (const u of [-2.7, 0, 2.7]) { o.box(0xffcf7a, 1.9, 1.7, .05, u, F + 1.5, 1.84, {}, 'glow'); for (let k = -3; k <= 3; k++) o.box(C.wood, .05, 1.8, .06, u + k * .3, F + 1.5, 1.88); for (let k = 0; k < 4; k++) o.box(C.wood, 1.95, .05, .06, u, F + .75 + k * .5, 1.88); } o.glow(0, F + 1.6, 2.4, 0xffb050, 7);
    o.box(C.wood2, 1.7, .7, .8, 0, F + .4, 4.1); for (let k = -3; k <= 3; k++) o.box(C.wood, .06, .06, .8, k * .22, F + .78, 4.1); // tabung derma
    o.geo(roofGeo(6.6, 6, 3.9, { rx: 3.4, lift: 1.1, moss: .42, N: 14, M: 5, th: .28, a: 0x4a5048, b: 0x5b6156 }), 0, { y: F + 3.35 }); ridge(o, F + 7.25, 3.4, 0x4a5048); for (const q of [-1, 1]) for (const s of [-1, 1]) o.box(C.gold, .14, 2, .16, q * 3.5, F + 8, s * .35, { rx: s * .6 });
    { const [a, b] = [o.pt(-3.8, 3.75), o.pt(3.8, 3.75)]; rope(a, y + F + 2.9, b, y + F + 2.9, .5, 8, C.rope, .3, true); } for (const u of [-2.7, 2.7]) chochin(o, u, F + 2.45, 3.7, 1.5, 0xff8a3c);
    { // pelanggaran kuil: badan, pelantar (boleh dinaiki) & tangga
      const b = o.pt(0, -1); kit.addBox(b[0], b[1], 4.1, 2.9, face, y - 3, 14); kit.addPlatform(x, z, 6.3, 5.3, face, y + F + .05); for (let i = 0; i < 5; i++) { const s = o.pt(0, 5.55 + i * .46); kit.addPlatform(s[0], s[1], 2.3, .26, face, y + F - i * .3); } for (const u of [-1, 1]) { const w = o.pt(u * 4.3, 5.25); kit.addBox(w[0], w[1], 2, .1, face, y - 3, 3 + F - .1); } for (const u of [-4, -1.35, 1.35, 4]) { const p = o.pt(u, 3.4); kit.addCircle(p[0], p[1], .25, y, 8); } for (const u of [-1, 1]) { const w = o.pt(u * 6.2, 0); kit.addBox(w[0], w[1], .1, 5.2, face, y - 3, 3 + F - .1); } const q = o.pt(0, 4.1); kit.addBox(q[0], q[1], .85, .4, face, y - 1, y + F + 1.8 - y); }
    for (const u of [-3.6, 3.6]) { const p = o.pt(u, 8.3); toro(p[0], p[1], 1.25, face); }
    // pagoda tiga tingkat
    const px = -27, pz = -197, py = H(px, pz) - .3, q = at(px, py, pz, .5, 1.15); occ.push([px, pz, 6.5]); q.box(C.stoneD, 7, 3, 7, 0, -.6, 0); let yy = .9; for (let i = 0; i < 3; i++) { const w = 4.6 - i * .8, h = 2.5 - i * .2; q.box(0xd8c7a2, w, h, w, 0, yy + h / 2, 0).box(C.redD, w + .9, .14, w + .9, 0, yy + .05, 0).box(C.red, w + .1, .2, w + .1, 0, yy + h - .3, 0); for (const u of [-1, 1]) for (const v of [-1, 1]) q.box(C.red, .26, h, .26, u * w / 2, yy + h / 2, v * w / 2); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) q.box(0xffc66e, a ? .06 : 1.1, 1.2, a ? 1.1 : .06, a * w / 2, yy + 1.05, b * w / 2, {}, 'glow').box(C.redD, a ? .08 : .08, 1.3, a ? .08 : .08, a * w / 2, yy + 1.05, b * w / 2).box(C.redD, a ? .05 : w + .9, .08, a ? w + .9 : .05, a * (w / 2 + .45), yy + .62, b * (w / 2 + .45));
      q.geo(roofGeo(w / 2 + 1.7, w / 2 + 1.7, 1.5, { rx: .5, lift: .6, N: 8, M: 3 }), 0, { y: yy + h - .1 }); yy += h + .85; } q.cyl(C.gold, .07, .1, 3.4, 0, yy + 1.5, 0, 6); for (let i = 0; i < 6; i++) q.cyl(C.gold, .36 - i * .04, .36 - i * .04, .08, 0, yy + .9 + i * .33, 0, 8); q.glow(0, 2.2, 3, 0xffb050, 5);
    for (const [a, b] of [[-18.4, -180], [-18.8, -187], [7.2, -206.4 + 4.6]]) toro(a, b, 1.15); for (let i = 0; i < 4; i++) jizo(12.2 - i * .15, -176.2 - i * 1.5, -1.5); }

  // GELANGGANG ONI
  { const { x, z } = boss; let mx = -9; for (let a = 0; a < 6.28; a += .2) for (let r = 0; r <= 18; r += 2) mx = Math.max(mx, H(x + Math.cos(a) * r, z + Math.sin(a) * r)); const top = mx + .06, RA = 17; kit.addPlatform(x, z, RA + 1, RA + 1, 0, (u, v) => { const r = Math.hypot(u, v); return r < RA ? top : r < RA + .9 ? top - .3 : -99; }); occ.push([x, z, RA + 1.2]);
    const T = new Tris(), rings = [0, 2.2, 2.7, 4.8, 6.9, 9, 11.1, 11.6, 13.4, 15.2, 17], NS = [1, 24, 12, 16, 20, 26, 40, 30, 34, 40], sc = [0xa33a28, 0x3d3b38, 0xa39c86, 0x918b78, 0x9f9882, 0x8c8776, 0x8f2f20, 0x9a937f, 0x868271, 0x958f7c].map(lin), mo = lin(0x7c8a4c), gap = lin(0x4b4a3a), pt = (r, a, y = top) => [x + Math.cos(a) * r, y, z + Math.sin(a) * r];
    // papak batu berselang dengan celah gelap berlumut
    for (let k = 0; k < 48; k++) T.tri(pt(0, 0, top - .035), pt(RA, (k + 1) / 48 * 6.2832, top - .035), pt(RA, k / 48 * 6.2832, top - .035), gap);
    for (let i = 0; i < NS.length; i++) { const n = NS[i], flat = i === 0, sub = flat ? 24 : i === 1 || i === 6 ? 1 : 2, r0 = rings[i] + (i > 1 ? .045 : 0), r1 = rings[i + 1] - (i > 1 ? .045 : 0), off = i * .37; for (let k = 0; k < n; k++) { const key = noise(k * 3.7 + i * 11, i * 5.1), k2 = R(), g0 = flat || i === 1 || i === 6 ? 0 : .05 / r1; for (let q = 0; q < sub; q++) { const w = 6.2832 / n, a = off + k * w + g0 + (w - 2 * g0) * q / sub, b = off + k * w + g0 + (w - 2 * g0) * (q + 1) / sub; T.quad(pt(r0, a), pt(r1, a), pt(r1, b), pt(r0, b), [0, 1, 0], i > 6 && key < .24 ? mo : sc[i], flat ? 1 : .78 + .24 * key + k2 * .16); } } }
    for (let k = 0; k < 48; k++) { const a = k / 48 * 6.2832, b = (k + 1) / 48 * 6.2832, o = [Math.cos(a), 0, Math.sin(a)]; T.quad(pt(RA, a), pt(RA, b), pt(RA, b, top - .3), pt(RA, a, top - .3), o, lin(C.stoneD)); T.quad(pt(RA, a, top - .3), pt(RA + .9, a, top - .3), pt(RA + .9, b, top - .3), pt(RA, b, top - .3), [0, 1, 0], lin(k % 2 ? C.stone : 0x7b7e72)); T.quad(pt(RA + .9, a, top - .3), pt(RA + .9, b, top - .3), pt(RA + .9, b, top - 1.4), pt(RA + .9, a, top - 1.4), o, lin(C.stoneD)); }
    kit.add(T.geo(), 0, {}); // celah batu + lambang tomoe
    for (let k = 0; k < 3; k++) { const a = k * 2.094, X = x + Math.cos(a) * 1, Z = z + Math.sin(a) * 1; kit.add(cyl(.5, .5, 14), 0xe9d8b0, { x: X, y: top + .012, z: Z, sy: .02 }); for (let i = 1; i < 5; i++) { const b = a + i * .36; kit.add(cyl(.5 - i * .1, .5 - i * .1, 8), 0xe9d8b0, { x: x + Math.cos(b) * (1 + i * .17), y: top + .012, z: z + Math.sin(b) * (1 + i * .17), sy: .02 }); } }
    const pil = []; for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + (i + .5) / 12 * 6.2832, px = x + Math.cos(a) * 20.3, pz = z + Math.sin(a) * 20.3; if (kit.pathDist(px, pz) < 4.5) { pil.push(null); continue; } const y = H(px, pz), o = at(px, y, pz, -a); o.cyl(C.stoneD, .85, .95, .5, 0, .15, 0, 8).cyl(C.stone, .52, .64, 3, 0, 1.8, 0, 8).cyl(C.stoneD, .8, .6, .35, 0, 3.4, 0, 8).cyl(C.rope, .6, .6, .22, 0, 2.55, 0, 8); if (i % 2) { o.cyl(C.black, .62, .4, .4, 0, 3.75, 0, 8).geo(CONE, 0xff7a22, { y: 4.3, sx: .42, sy: 1.1, sz: .42 }, 'glow').geo(CONE, 0xffd060, { y: 4.15, sx: .25, sy: .75, sz: .25, ry: .5 }, 'glow').glow(0, 4.3, 0, 0xff7a2a, 6); } else o.geo(BALL, C.stone, { y: 3.75, s: .42 }); kit.addCircle(px, pz, .8); occ.push([px, pz, 1.2]); pil.push([px, pz, y + 2.7]); }
    for (let i = 0; i < 12; i++) { const a = pil[i], b = pil[(i + 1) % 12]; if (a && b && i !== 5) rope(a, a[2], b, b[2], .8, 8, C.rope, .16, true); }
    // topeng oni gergasi di belakang gelanggang
    const o = at(x, H(x, z - 27.5) - .4, z - 27.5, 0, 1.35); occ.push([x, z - 27.5, 8.5]); o.box(C.stoneD, 9, 2, 4, 0, .4, 0).box(C.stone, 9.6, .4, 4.6, 0, 1.4, 0).geo(BALL, 0xa92e1e, { y: 4.4, sx: 3.1, sy: 3.1, sz: 1.9 }).geo(BALL, 0xbf3a24, { y: 3.1, z: .5, sx: 2.6, sy: 1.6, sz: 1.7 }).geo(BALL, 0xcc4930, { y: 4.1, z: 1.75, sx: .75, sy: .7, sz: .8 });
    for (const u of [-1, 1]) { o.geo(CONE, 0xe8d7a8, { x: u * 1.7, y: 7.9, sx: .55, sy: 2.6, sz: .55, rz: -u * .35 }).cyl(C.black, .62, .7, .35, u * 1.35, 6.75, 0, 8, { rz: -u * .35 }).geo(BALL, 0x1c0d0a, { x: u * 1.15, y: 4.95, z: 1.45, sx: .72, sy: .45, sz: .4 }).geo(BALL, 0xffc23a, { x: u * 1.12, y: 4.95, z: 1.78, sx: .34, sy: .26, sz: .16 }, 'glow').box(0x3a120c, 1.7, .42, .6, u * 1.2, 5.6, 1.5, { rz: u * .38 }).geo(CONE, 0xf4e8c8, { x: u * 1.25, y: 2.95, z: 2.05, sx: .24, sy: 1.1, sz: .24 }).geo(BALL, 0xcc4930, { x: u * 1.75, y: 3.9, z: 1.15, sx: .8, sy: .65, sz: .7 }).glow(u * 1.5, 6.7, 2.6, 0xffa030, 3.4); }
    o.box(0x1c0d0a, 3, .75, .5, 0, 2.55, 1.95); for (let i = 0; i < 6; i++) o.box(0xf4e8c8, .36, .32, .2, -1.05 + i * .42, 2.8, 2.18); for (let i = 0; i < 5; i++) o.geo(CONE, C.black, { x: -1.6 + i * .8, y: 7 + (i === 2 ? .4 : 0), z: -.2, sx: .55, sy: 1.6, sz: .6, rz: (2 - i) * .25 });
    // gendang taiko
    for (const u of [-1, 1]) { const dx = x + u * 13.4, dz = z - 16.8, y = Math.max(H(dx, dz), 0), q = at(dx, y, dz, -u * .55); q.geo(cyl(1.15, 1.15, 14), C.redD, { y: 1.9, sy: 1.5, rx: Math.PI / 2 }).geo(cyl(1.02, 1.02, 14), 0xf0dfb8, { y: 1.9, sy: 1.62, rx: Math.PI / 2 }).geo(cyl(1.2, 1.2, 14), C.black, { y: 1.9, z: .62, sy: .12, rx: Math.PI / 2 }).geo(cyl(1.2, 1.2, 14), C.black, { y: 1.9, z: -.62, sy: .12, rx: Math.PI / 2 }); for (const s of [-1, 1]) q.box(C.wood, .22, 2, .22, s * .95, .8, .4, { rz: s * .25 }).box(C.wood, .22, 2, .22, s * .95, .8, -.4, { rz: s * .25 }); q.box(C.wood, 2.4, .22, .22, 0, .75, .4).box(C.wood, 2.4, .22, .22, 0, .75, -.4); kit.addCircle(dx, dz, 1.4); occ.push([dx, dz, 1.8]); } }

  // panji berkibar (instanced)
  { const g = [], T = (w, h, x, y, c, z = 0) => { const q = new THREE.BoxGeometry(w, h, .04).toNonIndexed(); q.translate(x, y, z); q.deleteAttribute('uv'); const n = q.attributes.position.count, a = new Float32Array(n * 3), k = lin(c); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); q.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.push(q); };
    T(.08, 4.8, -.45, 2.3, C.wood); T(.95, .07, 0, 4.62, C.wood); T(.8, 3.2, 0, 2.95, C.red); T(.8, .2, 0, 4.42, 0xf3e6c8, .005); T(.8, .2, 0, 1.45, 0xf3e6c8, .005); T(.44, .44, 0, 3.5, 0xf3e6c8, .01); T(.24, .24, 0, 3.5, C.redD, .02); T(.12, .9, 0, 2.5, 0xf3e6c8, .01);
    const items = []; for (const [x, z, ry] of [[-6, -210.5, 0], [6, -210.5, 0], [-15, -214.5, .6], [15, -214.5, -.6], [-21.8, -226, 1.3], [21.8, -226, -1.3], [-5.5, -27.5, .1], [5.5, -27.5, -.1], [-15.8, -112, .7], [-6.5, -203.6, 0], [6.8, -169, -.6]]) { items.push({ x, y: H(x, z), z, ry }); occ.push([x, z, .6]); }
    kit.instance(mergeGeometries(g), kit.wind({ vertexColors: true }, .28), items, { cast: true }); }

  // BOLEH PECAH
  { const paint = (geo, f) => { const g = geo.index ? geo.toNonIndexed() : geo; g.deleteAttribute('uv'); const p = g.attributes.position, a = new Float32Array(p.count * 3), c = new THREE.Color(); for (let i = 0; i < p.count; i++) { f(p.getX(i), p.getY(i), p.getZ(i), c); a.set([c.r, c.g, c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
    const jar = paint(new THREE.LatheGeometry([[0, 0], [.26, 0], [.42, .3], [.4, .58], [.24, .78], [.3, .88], [.22, .88], [.18, .7]].map(p => new THREE.Vector2(...p)), 10), (x, y, z, c) => c.set(y > .74 ? 0x4a2c1c : y > .5 ? 0x3f6f73 : 0xa8623a));
    const barrel = paint(new THREE.CylinderGeometry(.38, .38, .95, 10, 5).translate(0, .475, 0), (x, y, z, c) => c.set(Math.abs(y - .19) < .02 || Math.abs(y - .76) < .02 ? 0xc9a659 : 0x8a5b36)); { const p = barrel.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .14 * (1 - ((p.getY(i) - .475) / .475) ** 2); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } }
    const cr = [], cb = (w, h, d, x, y, z, c) => cr.push(paint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), (a, b, e, o) => o.set(c))); cb(.74, .74, .74, 0, .4, 0, 0xa9794a); for (const u of [-1, 1]) { for (const v of [-1, 1]) cb(.1, .84, .1, u * .37, .42, v * .37, 0x6b4630); for (const y of [.06, .78]) { cb(.84, .1, .1, 0, y, u * .37, 0x6b4630); cb(.1, .1, .84, u * .37, y, 0, 0x6b4630); } } const crate = mergeGeometries(cr), mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    [[-7, -8.6, 0], [8.8, -3.5, 2], [8.2, -2.4, 0], [22.5, -42.8, 1], [22, -65.2, 0], [6, -62.5, 0], [18.4, -103, 2], [-11.4, -114.6, 1], [-12.5, -114.2, 2], [-25.8, -118.2, 0], [-24.6, -138.4, 1], [2.2, -132, 2], [1.6, -133.3, 0], [-14.3, -176, 0], [-15.4, -191, 1], [9.5, -183.6, 0], [-9.5, -199, 2], [-12, -218, 0], [12, -218, 0], [-17.8, -242, 1], [17.6, -242.4, 0]].forEach(([x, z, k]) => { if (kit.sd(x, z) > -.7) { console.warn('pecah luar', x, z); } const m = new THREE.Mesh([jar, barrel, crate][k], mat); m.rotation.y = R() * 6; m.castShadow = true; kit.breakable(m, x, z, .45); occ.push([x, z, .8]); }); }

  // ---------- TUMBUHAN ----------
  { const tex = bambooTexture(R), mk = (k, at_) => noFlip(kit.wind({ vertexColors: true, map: tex, alphaTest: at_, side: THREE.DoubleSide }, k), k);
    const near = clumpGeo(R, { stalks: 6, spread: 1.05, hMin: 7.5, hMax: 12.5, sides: 5, seg: 4, cards: 8, size: 2.5, low: 4 }), far = clumpGeo(R, { stalks: 5, spread: 1.9, hMin: 8, hMax: 13, sides: 3, seg: 2, cards: 6, size: 3.7, rad: .12 }), A = [], B = [], tint = () => { const k = .58 + .34 * R(), y = R() * .12 - .1; return new THREE.Color(k * (1 + y), k, k * (.92 - y)); };
    const riverGap = z => Math.abs(z - RZ) < 6.4, st = low ? 3.5 : 2.6;
    for (let x = -46; x < 50; x += st) for (let z = 27; z > -282; z -= st) { const X = x + (R() - .5) * st * .9, Z = z + (R() - .5) * st * .9, s = kit.sd(X, Z); if (s < 1.25 || s > 6.8 || riverGap(Z) || occupied(X, Z, 1.1) || (s > 3.6 && R() < .35)) continue; A.push({ x: X, y: H(X, Z), z: Z, ry: R() * 6.28, s: .8 + R() * .4, sy: .9 + R() * .3, color: tint() }); }
    const sf = low ? 6.6 : 5.15; for (let x = -70; x < 72; x += sf) for (let z = 42; z > -300; z -= sf) { const X = x + (R() - .5) * sf, Z = z + (R() - .5) * sf, s = kit.sd(X, Z); if (s < 6.8 || s > 36 || riverGap(Z) || occupied(X, Z, 1.8)) continue; B.push({ x: X, y: H(X, Z) - .1, z: Z, ry: R() * 6.28, s: .9 + R() * .4, color: tint() }); }
    kit.instance(near, mk(.16, .4), A, { cast: true }); kit.instance(far, mk(.161, .3), B, { cast: false }); 
    // maple emas di kuil & gelanggang
    const M = []; for (const [x, z, s] of [[14.5, -9, 1], [-22, -112, 1.05], [31, -58, 1], [-24, -174, 1.15], [-23, -186, 1.1], [18.4, -180, 1.1], [9, -209.5, .95], [-15.5, -207, 1.15], [27, -206, 1.1], [-26, -222, 1.2], [-26.5, -236, 1.1], [-21, -249, 1.2], [26, -222, 1.15], [26.8, -237, 1.2], [21, -250, 1.15], [-12, -258.5, 1.1], [12.5, -259, 1.1], [27, -99.5, 1], [-14, -97.5, 1], [28, -80, .9]]) { if (occupied(x, z, 0) && z > -245) continue; M.push({ x, y: H(x, z), z, ry: R() * 6.28, s, color: new THREE.Color(1, .75 + R() * .4, .8) }); if (kit.sd(x, z) < 1) kit.addCircle(x, z, .4 * s); }
    kit.instance(mapleGeo(R), kit.wind({ vertexColors: true }, .1), M, { cast: true });
    // batu berlumut
    const rocks = []; const rock = (x, z, s, col = false) => { rocks.push({ x, y: H(x, z) + s * .12, z, ry: R() * 6.28, s, sy: .7 + R() * .5, sx: .85 + R() * .4 }); if (col) kit.addCircle(x, z, s * .85, -5, 5 + H(x, z) + s * .8); occ.push([x, z, s]); };
    for (let i = 0; i < (low ? 500 : 900) && rocks.length < (low ? 90 : 170); i++) { const x = -45 + R() * 95, z = 16 - R() * 280, s = kit.sd(x, z), r = .3 + R() * R() * 1.1; if (s < -1.6 || s > 4) continue; if (!clear(x, z, r + .3) || riverGap(z)) continue; rock(x, z, r, s < .8 && r > .4); }
    for (let i = 0; i < 46; i++) { const x = -40 + R() * 92, e = R() < .5 ? -1 : 1, z = RZ + e * (3.4 + R() * 3), r = .35 + R() * .75; if (Math.abs(x - L.bridge.x) < 5.5 || Math.hypot(x - 3.4, z - RZ + 4.6) < 3) continue; rock(x, z, r, kit.sd(x, z) < 1); }
    kit.instance(rockGeo(1), new THREE.MeshLambertMaterial({ vertexColors: true }), rocks, { cast: !low });
    // rumput
    const G = [], n = low ? 1500 : 3000; for (let i = 0; i < n * 5 && G.length < n; i++) { const x = -42 + R() * 84, z = 14 - R() * 274, s = kit.sd(x, z), p = kit.pathDist(x, z); if (s > 2.2 || p < 2.4 + R() * 1.6 || riverGap(z) || noise(x * .22, z * .22) < .36 || occupied(x, z, 0) || Math.hypot(x - L.start.x, z - L.start.z) < 5) continue; G.push({ x, y: H(x, z), z, ry: R() * 6.28, s: .75 + R() * .9, sy: .8 + R() * .7, color: R() < .1 ? 0xffc070 : 0xffffff }); }
    kit.instance(tuftGeo(R), noFlip(kit.wind({ vertexColors: true, side: THREE.DoubleSide }, 2.2), 'g'), G); }

  // ---------- ATMOSFERA ----------
  // gunung berlapis yang mengikut pemain
  const hills = new THREE.Group(); { const P = [], K = [], I = [], fog = lin(FOG), cc = new THREE.Color(), n = 120;
    const layer = (rad, base, amp, f, seed, col, fuji) => { const top = lin(col), snow = lin(0xfff6e4), start = P.length / 3; for (let i = 0; i <= n; i++) { const a = i / n * 6.2832, cx = Math.cos(a), sz = Math.sin(a); let da = a - (4.7124 + .17); let h = base + amp * (noise(cx * f + seed, sz * f + seed) + .35 * noise(cx * f * 3.1 + seed, sz * f * 3.1 + seed)); let pk = 0; if (fuji) { const w = Math.abs(da); pk = Math.max(0, 132 * Math.exp(-w * 3.9) - 10 - 3 * noise(i * 1.3, 2)); if (w < .06) pk = Math.min(pk, 94 + 2.5 * noise(i, 9)); h = Math.max(h, pk); }
      [[-14, 0], [h * .3, .35], [h * (fuji ? .7 : .68), .85], [h, 1]].forEach(([y, t]) => { P.push(cx * rad, y, sz * rad); cc.copy(fog).lerp(top, t * .95); if (fuji && y > 66) cc.lerp(snow, Math.min(1, (y - 66) / 14)); K.push(cc.r, cc.g, cc.b); }); if (i) for (let j = 0; j < 3; j++) { const b = start + i * 4 + j, c = b - 4; I.push(c, b, c + 1, b, b + 1, c + 1); } } };
    layer(262, 20, 26, 2.2, 5, 0x5f86a3, true); layer(225, 14, 40, 3, 17, 0x7b9f9c); layer(188, 6, 32, 4.2, 40, 0x567f70);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.frustumCulled = false; hills.add(m); kit.root.add(hills); }
  // sinar matahari menembusi buluh
  { const P = [], U = [], I = [], S = [], d = new THREE.Vector3(...SUN).normalize(); const spots = [[-5, -14], [3, -24], [-3, -32], [7, -40], [12, -47], [21, -52], [8, -58], [17, -66], [10, -78], [17, -107], [5, -113], [-6, -118], [-16, -126], [-9, -134], [-18, -146], [-12, -160], [-6, -170], [2, -178], [-9, -188], [4, -196], [-3, -212], [-12, -226], [10, -230], [-4, -244]];
    for (const [x, z] of spots) { const w = .7 + R() * 1.1, l = 15, y = H(x, z) - .3, b = P.length / 3; for (const [u, t] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) { P.push(x + u * w + d.x * l * t, y + d.y * l * t, z + u * .3 + d.z * l * t); U.push(u, t); S.push(x * .7 + z); } I.push(b, b + 1, b + 2, b + 2, b + 1, b + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 1)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: kit.time }, vertexShader: 'attribute float aS;varying vec2 vU;varying float vF;uniform float uT;void main(){vU=uv;vec4 v=modelViewMatrix*vec4(position,1.);vF=smoothstep(3.,10.,-v.z)*exp(v.z*.022)*(.7+.3*sin(uT*.5+aS));gl_Position=projectionMatrix*v;}', fragmentShader: 'varying vec2 vU;varying float vF;void main(){float a=pow(1.-abs(vU.x),1.6)*smoothstep(0.,.25,vU.y)*smoothstep(1.,.45,vU.y)*vF*.55;gl_FragColor=vec4(vec3(1.,.83,.5)*a,a);}' });
    const s = new THREE.Mesh(g, m); s.renderOrder = 4; s.frustumCulled = false; kit.root.add(s); }
  // gumpalan kabus rendah
  { const P = [], U = [], I = [], S = []; for (let i = 0; i < (low ? 18 : 34); i++) { const riv = i % 4 === 0, x = riv ? -45 + R() * 95 : 0, z = riv ? RZ + (R() - .5) * 8 : 6 - R() * 262; let X = x; if (!riv) { for (let k = 0; k < 20; k++) { X = -40 + R() * 80; const s = kit.sd(X, z); if (s > 0 && s < 9) break; } } const w = (riv ? 5 : 7) + R() * 7, h = (riv ? .7 : 1.6) + R() * (riv ? .7 : 1.6), y = riv ? -.4 : Math.max(0, H(X, z)) + .7, b = P.length / 3; for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { P.push(X, y, z); U.push(u, v); S.push(w, h, R() * 6); } I.push(b, b + 1, b + 2, b + 2, b + 1, b + 3); }
    for (let i = 0; i < S.length; i += 12) for (let k = 1; k < 4; k++) S[i + k * 3 + 2] = S[i + 2];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 3)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: kit.time, uC: { value: new THREE.Color(0xf6e2b8) } }, vertexShader: 'attribute vec3 aS;varying vec2 vU;varying float vF;uniform float uT;void main(){vU=uv;vec4 v=modelViewMatrix*vec4(position+vec3(sin(uT*.12+aS.z)*3.,0.,0.),1.);vF=smoothstep(5.,16.,-v.z)*(1.-smoothstep(60.,110.,-v.z));v.xy+=uv*aS.xy;gl_Position=projectionMatrix*v;}', fragmentShader: 'uniform vec3 uC;varying vec2 vU;varying float vF;void main(){float d=length(vU);float a=pow(max(0.,1.-d),1.5)*vF*.5;gl_FragColor=vec4(uC,a);\n#include <colorspace_fragment>\n}' });
    const s = new THREE.Mesh(g, m); s.renderOrder = 3; s.frustumCulled = false; kit.root.add(s); }

  // sel yang sudah ditelan kabus tidak dilukis langsung
  let cells = null, wait = 0; const cull = p => { if (!cells) { cells = []; for (const m of kit.root.children) { if (m === hills || !m.isMesh || !m.frustumCulled || m === water || m === wheel) continue; const s = m.isInstancedMesh ? m.boundingSphere : (m.geometry.boundingSphere || m.geometry.computeBoundingSphere(), m.geometry.boundingSphere); cells.push([m, s.center.x + m.position.x, s.center.z + m.position.z, m.geometry.boundingSphere && kit.breakables.some(b => b.mesh === m) ? -40 : s.radius]); } }
    for (const c of cells) { const v = Math.hypot(c[1] - p.x, c[2] - p.z) < ENV.fog.far + 6 + c[3]; if (c[3] > 0) c[0].visible = v; else c[0].layers.mask = v ? 1 : 0; } };
  return { env: ENV, update(dt, t, p) { wheel.rotation.z = -t * .5; if (p) { hills.position.set(p.x * .96, 0, p.z * .96); if ((wait -= dt) <= 0) { wait = .5; cull(p); } } } };
}
