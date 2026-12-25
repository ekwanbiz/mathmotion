// Pembina geometri: gabung primitif kepada satu BufferGeometry (warna bucu + nilai cahaya)
import * as THREE from 'three';

const _v = new THREE.Vector3(), _c = new THREE.Color(), _a = new THREE.Color(), _b = new THREE.Color();
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const GOLDEN = Math.PI * (3 - Math.sqrt(5));
export const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));

export class Builder {
  constructor(seed = 7) { this.p = []; this.n = []; this.c = []; this.g = []; this.r = rng(seed); }
  // c: warna bawah, c2: warna atas, glow 0..1, keep: kekalkan warna (abaikan tint instance)
  add(geo, m, c, { c2 = c, glow = 0, keep = false, smooth = false, jit = 0.09 } = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (!smooth) { g.deleteAttribute('normal'); g.computeVertexNormals(); }
    g.computeBoundingBox();
    const y0 = g.boundingBox.min.y, yh = Math.max(1e-5, g.boundingBox.max.y - y0);
    const pos = g.attributes.position, ys = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) ys[i] = (pos.getY(i) - y0) / yh;
    if (m) g.applyMatrix4(m);
    const P = g.attributes.position, N = g.attributes.normal;
    _a.set(c); _b.set(c2);
    let j = 1;
    for (let i = 0; i < P.count; i++) {
      if (i % 3 === 0) j = 1 + (this.r() - 0.5) * 2 * jit;
      this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i));
      _c.copy(_a).lerp(_b, ys[i]).multiplyScalar(j); this.c.push(_c.r, _c.g, _c.b); this.g.push(glow + (keep ? 10 : 0));
    }
    g.dispose(); geo.dispose(); return this;
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aGlow', new THREE.Float32BufferAttribute(this.g, 1));
    g.computeBoundingSphere(); this.p = this.n = this.c = this.g = null; return g;
  }
}

export function tris(list) { // [[ax,ay,az, bx.., cx..], ...]
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(list.flat(), 3)); return g;
}
// tiub bersegi sepanjang titik; r = jejari setiap titik
export function tube(pts, rad, seg = 5, twist = 0) {
  const out = [], rings = []; const t = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), ref = new THREE.Vector3(0.13, 0.2, 1).normalize();
  for (let i = 0; i < pts.length; i++) {
    t.copy(pts[Math.min(i + 1, pts.length - 1)]).sub(pts[Math.max(0, i - 1)]).normalize();
    u.crossVectors(ref, t).normalize(); w.crossVectors(t, u); const ring = [];
    for (let k = 0; k < seg; k++) { const a = k / seg * 6.28318 + twist * i; ring.push([pts[i].x + (u.x * Math.cos(a) + w.x * Math.sin(a)) * rad[i], pts[i].y + (u.y * Math.cos(a) + w.y * Math.sin(a)) * rad[i], pts[i].z + (u.z * Math.cos(a) + w.z * Math.sin(a)) * rad[i]]); }
    rings.push(ring);
  }
  for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < seg; k++) { const A = rings[i][k], B = rings[i][(k + 1) % seg], C = rings[i + 1][k], D = rings[i + 1][(k + 1) % seg]; out.push([...A, ...B, ...C], [...B, ...D, ...C]); }
  return tris(out);
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function rock(r, seed, det = 1) {
  const g = new THREE.IcosahedronGeometry(1, det), R = rng(seed), p = g.attributes.position, map = {};
  for (let i = 0; i < p.count; i++) { _v.fromBufferAttribute(p, i); const k = _v.toArray().map(q => q.toFixed(2)).join(); const s = map[k] ??= 0.8 + R() * 0.4; p.setXYZ(i, _v.x * s * r, _v.y * s * r, _v.z * s * r); }
  return g;
}
// kelopak berlipat: tapak di asal, memanjang +z (naik ikut lift)
function petal(len, wid, lift, dip = 0.12) {
  const m = len * 0.55; return tris([
    [0, 0, 0, 0, lift * .5 - dip, m, -wid, lift * .55, m], [0, 0, 0, wid, lift * .55, m, 0, lift * .5 - dip, m],
    [-wid, lift * .55, m, 0, lift * .5 - dip, m, 0, lift, len], [wid, lift * .55, m, 0, lift, len, 0, lift * .5 - dip, m]]);
}

// ---------- pokok ----------
export function treeBroad(seed) {
  const b = new Builder(seed), R = b.r, pts = [], rad = [];
  for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push(V(Math.sin(t * 3 + seed) * .55 * t, t * 8.2, Math.cos(t * 2.3 + seed) * .4 * t)); rad.push(.95 * Math.pow(1 - t, 1.6) + .26); }
  b.add(tube(pts, rad, 6, .22), null, '#1c1440', { c2: '#5b3fa6' });
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28 + seed; b.add(tube([V(Math.cos(a) * .4, .9, Math.sin(a) * .4), V(Math.cos(a) * 1.1, .25, Math.sin(a) * 1.1), V(Math.cos(a) * 2, -.2, Math.sin(a) * 2)], [.34, .24, .05], 4), null, '#1a123c', { c2: '#3d2b78' }); }
  for (let i = 0; i < 4; i++) { const a = i * 1.7 + seed, y = 5 + i * .75, l = 1.9 - i * .15; b.add(tube([V(0, y, 0), V(Math.cos(a) * l * .6, y + .5, Math.sin(a) * l * .6), V(Math.cos(a) * l * 1.2, y + 1.5, Math.sin(a) * l * 1.2)], [.24, .16, .08], 4), null, '#3a2872', { c2: '#5b3fa6' }); }
  const blobs = [[0, 9.6, 0, 2.3], [1.7, 8.2, .5, 1.7], [-1.7, 8.5, .3, 1.75], [.3, 8, 1.7, 1.6], [-.3, 8.1, -1.8, 1.6], [.6, 11.3, .1, 1.35]];
  blobs.forEach((q, i) => b.add(rock(1, seed * 31 + i, 1), M(q[0], q[1], q[2], R(), R() * 6, 0, q[3] * 1.1, q[3] * .72, q[3] * 1.1), '#0c5450', { c2: i % 2 ? '#35d89a' : '#26c096', jit: .16 }));
  for (let i = 0; i < 9; i++) { const a = R() * 6.28, r = 1 + R() * 1.6; b.add(new THREE.OctahedronGeometry(.1), M(Math.cos(a) * r, 6 + R() * 1.1, Math.sin(a) * r, 0, 0, 0, 1, 2, 1), i % 3 ? '#67e8f9' : '#fbbf24', { glow: 1 }); }
  return b.build();
}
export function treePine(seed) { // piramid heksagon berpilin
  const b = new Builder(seed);
  b.add(tube([V(0, -.3, 0), V(.1, 2, 0), V(0, 4, 0)], [.6, .36, .3], 6), null, '#1c1440', { c2: '#4b3590' });
  const n = 8; for (let i = 0; i < n; i++) {
    const t = i / (n - 1), r = 2.5 * (1 - t * .8), y = 2.4 + i * 1.28, h = 2.5 - t * .7, rot = i * .36;
    b.add(new THREE.ConeGeometry(r, h, 6, 1), M(0, y + h / 2 - .3, 0, 0, rot, 0), i % 2 ? '#10485c' : '#1b3c7a', { c2: i % 2 ? '#27bfa4' : '#5a94d6', jit: .12 });
    if (i % 2 === 0) for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28318 + rot; b.add(new THREE.OctahedronGeometry(.085), M(Math.sin(a) * r, y - .32, Math.cos(a) * r, 0, 0, 0, 1, 1.8, 1), i % 4 ? '#a7f3d0' : '#c4b5fd', { glow: 1 }); }
  }
  b.add(new THREE.OctahedronGeometry(.3), M(0, 13.3, 0, 0, 0, 0, 1, 1.9, 1), '#fbbf24', { glow: 1 });
  return b.build();
}
export function fractalTree(depth, len, seed, spread = .52, tip = '#67e8f9', tip2 = '#a855f7') {
  const b = new Builder(seed);
  const go = (p, dir, l, r, d, roll) => {
    const e = p.clone().addScaledVector(dir, l);
    b.add(tube([p, e], [r, r * .68], d > 2 ? 5 : 3), null, d > 2 ? '#4a34a0' : '#6d4fd0', { c2: d > 2 ? '#7c5ce0' : '#a48bf5', glow: d > 2 ? .12 : .3 });
    if (d === 0) { b.add(new THREE.OctahedronGeometry(l * .34), new THREE.Matrix4().compose(e, new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), dir), V(1, 1.7, 1)), b.r() > .4 ? tip : tip2, { glow: .95 }); return; }
    const side = V(Math.cos(roll), 0, Math.sin(roll)); side.addScaledVector(dir, -side.dot(dir)).normalize();
    for (const s of [-1, 1]) go(e, dir.clone().multiplyScalar(Math.cos(spread)).addScaledVector(side, s * Math.sin(spread)).normalize(), l * .76, r * .66, d - 1, roll + 1.25);
  };
  go(V(0, 0, 0), V(0, 1, 0), len, len * .13, depth, .2); return b.build();
}

// ---------- tumbuhan geometri ----------
export function phylloHead(b, m, R, seeds, tiers, seedCol = '#fbbf24', keep = false) {
  const mm = new THREE.Matrix4();
  tiers.forEach(([n, len, wid, lift, c, c2, glow], ti) => { for (let i = 0; i < n; i++) b.add(petal(len, wid, lift, wid * .3), mm.copy(m).multiply(M(0, ti * .03 * R, 0, 0, i / n * 6.28318 + ti * .2, 0)).multiply(M(0, 0, R * .72)), c, { c2, glow, keep: false }); });
  b.add(new THREE.SphereGeometry(R, 13, 4, 0, 6.2832, 0, 1.57), mm.copy(m).multiply(M(0, -R * .05, 0, 0, 0, 0, 1, .32, 1)), '#6b3a06', { c2: '#a8650a', glow: .25, keep });
  for (let i = 0; i < seeds; i++) { const q = Math.sqrt((i + .5) / seeds), a = i * GOLDEN; b.add(new THREE.OctahedronGeometry(R * .95 / Math.sqrt(seeds)), mm.copy(m).multiply(M(Math.cos(a) * q * R * .95, R * .3 * Math.sqrt(Math.max(0, 1 - q * q * .9)), Math.sin(a) * q * R * .95, 0, a, 0)), i % 3 === 0 ? '#fff1b8' : seedCol, { glow: .85, keep }); }
}
export function plantFlower() {
  const b = new Builder(3);
  b.add(tube([V(0, -.1, 0), V(.12, .7, 0), V(0, 1.5, .1)], [.07, .05, .045], 4), null, '#0d5a4a', { c2: '#2dd4a0', glow: .15 });
  for (const s of [0, 2.1, 4.2]) b.add(petal(.75, .16, .35), M(0, .18 + s * .06, 0, 0, s, 0), '#0f766e', { c2: '#34d399', glow: .12 });
  phylloHead(b, M(0, 1.52, .1, .55, 0, 0), .3, 21, [[13, .62, .15, .05, '#6d28d9', '#d8b4fe', .45], [8, .42, .13, .22, '#8b5cf6', '#f0d9ff', .55]]);
  return b.build();
}
export function plantBud() { // polihedron pada tangkai
  const b = new Builder(4);
  [[0, 1.35, .3, 0], [.42, .85, .2, 1], [-.36, .65, .17, 2]].forEach(([x, y, r, i]) => {
    b.add(tube([V(0, -.1, 0), V(x * .4, y * .55, .05), V(x, y - r * .8, 0)], [.06, .045, .035], 4), null, '#0d5a4a', { c2: '#2dd4a0', glow: .15 });
    b.add(i === 1 ? new THREE.IcosahedronGeometry(r) : new THREE.DodecahedronGeometry(r), M(x, y, 0, .3, i, 0), i ? '#0891b2' : '#0ea5b7', { c2: '#c8fbff', glow: .75 });
    for (let k = 0; k < 5; k++) b.add(petal(r * 1.5, r * .4, r * .9), M(x, y - r * .95, 0, 0, k * 1.2566, 0), '#0f766e', { c2: '#5eead4', glow: .2 });
  }); return b.build();
}
export function plantFern() { // lingkaran logaritma
  const b = new Builder(5);
  for (let f = 0; f < 4; f++) {
    const pts = [], rad = [], N = 20, rot = M(0, 0, 0, 0, f * 1.571 + .4, 0), s = 1 - f * .12;
    for (let i = 0; i <= N; i++) { const t = i / N, a = 3.6 + t * 8.2, r = .95 * Math.exp(-.24 * t * 8.2) * s; pts.push(V(.72 * s + Math.cos(a) * r * .8 + (t < .15 ? 0 : 0), 1.05 * s + Math.sin(a) * r, 0)); rad.push(.055 * (1 - t * .75)); }
    pts.unshift(V(0, -.1, 0)); rad.unshift(.06);
    b.add(tube(pts, rad, 4), rot, '#0b6b52', { c2: '#6ee7b7', glow: .35 });
    for (let i = 2; i < 14; i++) for (const q of [-1, 1]) b.add(petal(.3 * (1 - i / 18), .06, .06, .01), rot.clone().multiply(new THREE.Matrix4().makeTranslation(pts[i].x, pts[i].y, 0)).multiply(M(0, 0, 0, 0, q < 0 ? Math.PI : 0, 0)), '#10b981', { c2: '#a7f3d0', glow: .3 });
  } return b.build();
}
export function plantShroom() {
  const b = new Builder(6);
  [[0, 0, 1], [.45, .2, .6], [-.3, .35, .45]].forEach(([x, z, s], i) => { b.add(new THREE.CylinderGeometry(.07 * s, .11 * s, .7 * s, 6), M(x, .32 * s, z), '#cdbcf7', { c2: '#8b7bd0', glow: .15 }); b.add(new THREE.ConeGeometry(.42 * s, .38 * s, 6), M(x, .8 * s, z, 0, i, 0), i ? '#0e9fb8' : '#c98a10', { c2: i ? '#d5fcff' : '#fff0b3', glow: .6 }); });
  return b.build();
}
export function plantLily() {
  const b = new Builder(8);
  const pad = (x, z, r, rot) => { const L = []; for (let k = 0; k < 6; k++) { if (k === 0) continue; const a = k * 1.0472, c = a + 1.0472; L.push([0, 0, 0, Math.sin(a) * r, .05, Math.cos(a) * r, Math.sin(c) * r, .05, Math.cos(c) * r]); } b.add(tris(L), M(x, 0, z, 0, rot, 0), '#0a6a4c', { c2: '#27a878', jit: .3 }); };
  pad(0, 0, .75, 0); pad(1, .45, .45, 2); pad(-.65, .85, .36, 4);
  phylloHead(b, M(-.05, .12, 0), .1, 8, [[8, .32, .09, .2, '#7c3aed', '#e9d5ff', .6], [5, .2, .08, .28, '#c4b5fd', '#ffffff', .7]]);
  return b.build();
}
export function plantGrass() {
  const b = new Builder(9), L = []; for (let i = 0; i < 7; i++) { const a = i * 2.4, r = .06 + i * .035, h = .45 + b.r() * .5, x = Math.cos(a) * r, z = Math.sin(a) * r; L.push([x - .05, 0, z, x + .05, 0, z, x + Math.cos(a) * .25, h, z + Math.sin(a) * .25]); }
  b.add(tris(L), null, '#0a3f45', { c2: '#2fb894', glow: .1, jit: .2 }); return b.build();
}
export function crystalCluster() {
  const b = new Builder(10);
  [[0, 0, 1, 0, 0], [.42, .1, .6, 0, -.42], [-.4, .15, .68, .1, .4], [.05, .42, .5, .5, 0], [-.1, -.35, .55, -.45, .1], [.62, .4, .3, .4, -.6]].forEach(([x, z, h, rx, rz], i) => {
    const r = .17 + h * .1; b.add(new THREE.CylinderGeometry(r, r * .8, h * 1.5, 6), M(x, h * .72, z, rx, i, rz), '#ffffff', { jit: .1 });
    const up = V(0, h * .75 + r * .6, 0).applyEuler(new THREE.Euler(rx, i, rz)); b.add(new THREE.ConeGeometry(r, r * 1.3, 6), M(x + up.x, h * .72 + up.y, z + up.z, rx, i, rz), '#ffffff', { jit: .1 });
  }); return b.build();
}

// ---------- bentuk permata teka-teki (jejari lebih kurang 1) ----------
export function gemGeos() {
  const flat = g => { g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); return g; };
  const poly = (pts, depth, bev) => { const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 1, steps: 1 }); g.center(); return flat(g); };
  const cube = poly([[-.62, -.62], [.62, -.62], [.62, .62], [-.62, .62]], 1.24, .07);
  const star = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28318, r = i % 2 ? .47 : 1.12; star.push([Math.sin(a) * r, Math.cos(a) * r]); }
  // bintang bermuka timbul: puncak di tengah
  const L = []; for (let i = 0; i < 10; i++) { const p = star[i], q = star[(i + 1) % 10]; L.push([0, 0, .46, q[0], q[1], .1, p[0], p[1], .1], [0, 0, -.46, p[0], p[1], -.1, q[0], q[1], -.1], [p[0], p[1], .1, q[0], q[1], .1, q[0], q[1], -.1], [p[0], p[1], .1, q[0], q[1], -.1, p[0], p[1], -.1]); }
  const pyr = new THREE.ConeGeometry(1.12, 1.62, 4, 1); pyr.translate(0, .08, 0);
  const hexS = []; for (let i = 0; i < 6; i++) hexS.push([Math.sin(i * 1.0472) * .58, Math.cos(i * 1.0472) * .58]);
  const hex = poly(hexS, 2, .07); hex.rotateX(-Math.PI / 2);
  const sph = new THREE.IcosahedronGeometry(.92, 4); sph.computeVertexNormals(); { const p = sph.attributes.position, n = sph.attributes.normal; for (let i = 0; i < p.count; i++) { _v.fromBufferAttribute(p, i).normalize(); n.setXYZ(i, _v.x, _v.y, _v.z); } }
  return [sph, cube, flat(pyr), hex, flat(tris(L))];
}

// ---------- kepingan teka-teki ----------
export function stoneTop(seed = 2) { // batu pijak berapung: atas di y=0
  const b = new Builder(seed);
  b.add(new THREE.CylinderGeometry(.93, 1, .12, 8), M(0, -.06, 0, 0, .39, 0), '#6f6898', { c2: '#a59dc9', jit: .07 });
  b.add(new THREE.CylinderGeometry(1, .72, .3, 8), M(0, -.27, 0, 0, .39, 0), '#332a5e', { c2: '#6b628f', jit: .12 });
  b.add(new THREE.ConeGeometry(.72, .55, 8), M(0, -.69, 0, Math.PI, .39, 0), '#1c1444', { c2: '#2f2368', jit: .15 });
  b.add(new THREE.CylinderGeometry(.74, .74, .012, 24), M(0, .004, 0), '#544b80', { jit: .03 });
  return b.build();
}
export function traySlab(len, ch = .35) { // len = panjang / separuh-lebar
  const b = new Builder(12), h = len;
  const shape = (hx, hz, c) => [[-hx + c, -hz], [hx - c, -hz], [hx, -hz + c], [hx, hz - c], [hx - c, hz], [-hx + c, hz], [-hx, hz - c], [-hx, -hz + c]];
  const ext = (hx, hz, c, d) => { const s = new THREE.Shape(); shape(hx, hz, c).forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.rotateX(-Math.PI / 2); return g; };
  b.add(ext(h, 1, ch, .3), M(0, -.34, 0), '#332a5e', { c2: '#8a80b8' });
  b.add(ext(h - .1, .9, ch * .9, .03), M(0, -.045, 0), '#1c1540', { c2: '#2a2154', jit: .02 });
  return b.build();
}
export function tileGeo() { const b = new Builder(14); b.add(new THREE.CylinderGeometry(.655, .7, .16, 4), M(0, -.08, 0, 0, Math.PI / 4, 0), '#8f86c8', { c2: '#ffffff', jit: .03 }); return b.build(); }
export function bloomGeo() {
  const b = new Builder(15);
  const T = (n, len, wid, lift, c, c2, g, rot, y) => { for (let i = 0; i < n; i++) b.add(petal(len, wid, lift, wid * .25), M(0, y, 0, 0, i / n * 6.28318 + rot, 0), c, { c2, glow: g }); };
  T(8, .47, .15, .1, '#8f8f8f', '#ffffff', .5, 0, .02); T(5, .32, .12, .2, '#d8d8d8', '#ffffff', .62, .3, .06);
  b.add(new THREE.IcosahedronGeometry(.105), M(0, .14, 0), '#fbbf24', { c2: '#fff3c4', glow: .8, keep: true }); return b.build();
}
const tick = (b, a, r0, r1, w, c, glow, y = .012) => { const s = Math.sin(a), k = -Math.cos(a), P = (r, o) => [s * r - k * o, y, k * r + s * o]; b.add(tris([[...P(r0, -w), ...P(r1, -w), ...P(r1, w)], [...P(r0, -w), ...P(r1, w), ...P(r0, w)]].map(t => { return t; })), null, c, { glow, keep: true, jit: 0 }); };
export function dialBase(nt) {
  const b = new Builder(16);
  b.add(new THREE.CylinderGeometry(1.13, 1.2, .2, 32), M(0, -.2, 0), '#362d60', { c2: '#8b82b4', jit: .05 });
  b.add(new THREE.CylinderGeometry(1.03, 1.03, .02, 32), M(0, -.1, 0), '#120c30', { jit: 0 });
  for (let i = 0; i < nt; i++) tick(b, i / nt * 6.28318, 1.055, 1.12, i % (nt / 4) ? .012 : .024, i ? '#b9acf0' : '#fff2c2', i ? .3 : .9, -.09);
  b.add(new THREE.ConeGeometry(.085, .16, 3), M(0, -.06, -1.2, Math.PI / 2, 0, 0, 1, 1, .5).multiply(M(0, 0, 0, 0, Math.PI, 0)), '#fff2c2', { glow: .8, keep: true });
  return b.build();
}
// anak panah pada satah XZ menghala -z; from..to jejari
function arrow(b, r0, neck, tip, w, head, c, c2) {
  { const o = .035, y = .034, k = '#140c33', B = -r0 + (r0 < 0 ? o : -.0), n = -neck + o * .7, L = [[-head - o * 1.6, y, n, head + o * 1.6, y, n, 0, y, -tip - o * 1.7]]; if (neck > r0) L.push([-w - o, y, B, w + o, y, B, w + o, y, n], [-w - o, y, B, w + o, y, n, -w - o, y, n]); b.add(tris(L), M(0, r0 < -.5 ? .04 : 0, 0), k, { glow: .9, keep: true, jit: 0 }); }
  const lift = r0 < -.5 ? .04 : 0, y = .06 + lift, h = .13 + lift, g = [];
  const quad = (a, B, C, D) => { g.push([...a, ...B, ...C], [...a, ...C, ...D]); };
  // batang berpermatang
  if (neck > r0) { quad([-w, y, -r0], [0, h, -r0], [0, h, -neck], [-w, y, -neck]); quad([0, h, -r0], [w, y, -r0], [w, y, -neck], [0, h, -neck]); }
  g.push([-head, y, -neck, 0, h + .03, -neck - .02, 0, y, -tip], [0, h + .03, -neck - .02, head, y, -neck, 0, y, -tip]);
  g.push([-head, y, -neck, head, y, -neck, 0, h + .03, -neck - .02]);
  b.add(tris(g), null, c, { c2, glow: .92, keep: true, jit: .02 });
}
function annulus(r1, r0, opt, n = 40) { const P = r => { const a = []; for (let i = 0; i < n; i++) a.push(new THREE.Vector2(Math.cos(i / n * 6.283185) * r, Math.sin(i / n * 6.283185) * r)); return a; }; const s = new THREE.Shape(P(r1)); s.holes.push(new THREE.Path(P(r0).reverse())); const g = new THREE.ExtrudeGeometry(s, opt); g.rotateX(-Math.PI / 2); return g; }
export function dialDisc(kind, stone = '#a9a2c4', stone0 = '#7c7598') { // 'solo' | 'outer' | 'inner'
  const b = new Builder(17);
  if (kind === 'outer') {
    const g = annulus(1, .565, { depth: .1, bevelEnabled: true, bevelSize: .015, bevelThickness: .02, bevelSegments: 1 });
    b.add(g, M(0, -.09, 0), '#7c7598', { c2: '#a9a2c4', jit: .06 });
    arrow(b, .6, .64, .98, .06, .27, '#f59e0b', '#ffe08a');
    for (let i = 3; i < 22; i++) tick(b, i / 24 * 6.28318, .74, .82, .008, '#c9bdf5', .12, .035);
  } else {
    const R = kind === 'solo' ? 1 : .53;
    b.add(new THREE.CylinderGeometry(R * .96, R, .12, 28), M(0, -.03, 0), stone0, { c2: kind === 'solo' ? stone : '#8b87b8', jit: .05 });
    if (kind === 'solo') { for (const [r0, r1, h] of [[.86, .97, .045], [.7, .735, .02]]) { const g = annulus(r1, r0, { depth: h, bevelEnabled: false }); b.add(g, M(0, .025, 0), stone0, { c2: new THREE.Color(stone).multiplyScalar(1.15), jit: .1 }); }
      arrow(b, -.62, .4, .95, .085, .3, '#f59e0b', '#ffe08a'); for (const q of [-1, 1]) for (let i = 0; i < 4; i++) { const x = q * .1, z = .5 - i * .2; b.add(tris([q > 0 ? [x, .05, z, x + q * .26, .05, z - .06, x, .05, z - .1] : [x, .05, z, x, .05, z - .1, x + q * .26, .05, z - .06]]), null, '#d99a1b', { glow: .5, keep: true, jit: 0 }); } }
    else arrow(b, -.33, .17, .5, .06, .2, '#22b8d4', '#d9fbff');
  }
  return b.build();
}
