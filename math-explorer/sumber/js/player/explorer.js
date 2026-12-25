// Pengembara remaja: satu SkinnedMesh berwarna bucu (1 panggilan lukis), animasi prosedur dengan IK kaki dan tangan.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from '../../vendor/BufferGeometryUtils.js';
import { PAL, vtoon, paint, at } from '../core/mats.js';

const C = {
  skin: 0xc98658, skinHi: 0xdb9c6c, blush: 0xd4775a, hair: 0x2b1e1f, hairHi: 0x4a3230, hat: 0xcfa568, hatHi: 0xf0d195, band: 0x7a3d2a,
  shirt: 0xe9d8b4, shirtHi: 0xfff1d0, vest: 0x1d5f5c, vestHi: 0x2f8a80, pants: 0x2f4560, pantsHi: 0x3f5d7e, cuff: 0x5f7fa0,
  pack: 0xc9742a, packHi: 0xf0a03e, lid: 0x9c4f26, lidHi: 0xc46d33, leather: 0x5a3422, leatherHi: 0x7d4b2f, boot: 0x5b3420, bootHi: 0x8a5432, sole: 0x2a2224,
  scarf: 0xd8452f, scarfHi: 0xff7350, roll: 0x1b8088, rollHi: 0x3fc0bd, rope: 0xd9b778, ropeDk: 0xa9804a, gold: PAL.gold, cream: PAL.cream,
};
// Ukuran rangka (meter, posisi rehat, tangan ke bawah).
const HIP = 0.785, THIGH = 0.36, SHIN = 0.34, ANK = 0.085, BALL = 0.11, HX = 0.095, CH = 0.93, SHY = 1.185, SHX = 0.205, UA = 0.24, FA = 0.22, NECK = 1.275;

// ---------- Pembantu bentuk ----------
const q0 = (n, m = 5, k = 0.72) => Math.max(m, Math.round(n * k)); // jimat segi tiga
const spow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function mesh(pos, idx) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
// Baris: [y, rx, rz, cx=0, cz=0]. Dihaluskan dengan Catmull-Rom. sq<1 = lebih segi. arc = bukaan depan (radian).
function loft(rows, { n = 14, sub = 1, sq = 1, gap = 0, warp } = {}) {
  n = q0(n, 7, 0.78); const R = [], g = (i, k) => rows[Math.max(0, Math.min(rows.length - 1, i))][k] || 0;
  for (let i = 0; i < rows.length - 1; i++) for (let s = 0; s < sub; s++) {
    const t = s / sub, r = [];
    for (let k = 0; k < 5; k++) { const a = g(i - 1, k), b = g(i, k), c = g(i + 1, k), d = g(i + 2, k); let v = 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); if (k === 1 || k === 2) v = Math.max(0, v); r.push(v); }
    R.push(r);
  }
  R.push([0, 1, 2, 3, 4].map((k) => g(rows.length - 1, k)));
  const pos = [], idx = [], m = gap ? n + 1 : n, up = R[R.length - 1][0] >= R[0][0];
  for (const r of R) for (let j = 0; j < m; j++) {
    const a = gap + (j / n) * (Math.PI * 2 - 2 * gap), q = [r[3] + r[1] * spow(Math.sin(a), sq), r[0], r[4] + r[2] * spow(Math.cos(a), sq)];
    if (warp) warp(q, a, r); pos.push(...q);
  }
  for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * m + j, b = i * m + (j + 1) % m, c = a + m, d = b + m; up ? idx.push(a, b, c, b, d, c) : idx.push(a, c, b, b, c, d); }
  return mesh(pos, idx);
}
// Kotak bulat (superelips) dengan normal tepat.
function rbox(w, h, d, e = 0.45, u = 14, v = 8) {
  const g = new THREE.SphereGeometry(1, u > 12 ? 12 : u > 8 ? 8 : 6, v > 6 ? 5 : 4), p = g.attributes.position, n = g.attributes.normal, t = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z) || 1e-6, cx = x / r, cz = z / r, a = w / 2, b = h / 2, c = d / 2, R = Math.max(r, 1e-4);
    p.setXYZ(i, a * spow(R, e) * spow(cx, e), b * spow(y, e), c * spow(R, e) * spow(cz, e));
    t.set(spow(R, 2 - e) * spow(cx, 2 - e) / a, spow(y, 2 - e) / b, spow(R, 2 - e) * spow(cz, 2 - e) / c).normalize(); n.setXYZ(i, t.x, t.y, t.z);
  }
  return g;
}
const ball = (rx, ry, rz, u = 10, v = 7) => at(new THREE.SphereGeometry(1, q0(u), q0(v, 4, 0.75)), 0, 0, 0, 0, 0, 0, [rx, ry, rz]);
const disc = (rx, ry, rz, u = 10, v = 2) => at(new THREE.SphereGeometry(1, u, v, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0, 0, Math.PI / 2, 0, 0, 1).scale(rx, ry, rz); // separuh sfera leper menghadap +Z
const V = (a) => new THREE.Vector3(...a);
// Jalur (tali, reben, rambut) sepanjang lengkung; r(t) mengubah lebar.
function sweep(pts, w, th, { seg = 10, n = 6, axis = [1, 0, 0], r = () => 1 } = {}) {
  seg = q0(seg, 2, 0.7); n = n > 6 ? 6 : n > 4 ? 4 : n; const cu = new THREE.CatmullRomCurve3(pts.map(V)), pos = [], idx = [], X = new THREE.Vector3(), N = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const p = cu.getPoint(i / seg), T = cu.getTangent(i / seg), k = r(i / seg); X.set(...axis).addScaledVector(T, -T.dot(V(axis))).normalize(); N.crossVectors(T, X);
    for (let j = 0; j < n; j++) { const a = (j / n) * Math.PI * 2 + Math.PI / n, c = spow(Math.cos(a), 0.6) * w / 2 * k, s = spow(Math.sin(a), 0.6) * th / 2 * k; pos.push(p.x + X.x * c + N.x * s, p.y + X.y * c + N.y * s, p.z + X.z * c + N.z * s); }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; idx.push(a, b, a + n, b, b + n, a + n); }
  const e = seg * n; for (let j = 1; j < n - 1; j++) idx.push(0, j + 1, j, e, e + j, e + j + 1);
  return mesh(pos, idx);
}
const tuft = (pts, w, th, seg = 5) => sweep(pts, w, th, { seg, n: 5, r: (t) => 0.02 + Math.pow(1 - t, 0.65) * (0.75 + t) });

// ---------- Bina rangka dan badan ----------
function build() {
  const bones = [], ix = {}, B = (name, parent, x, y, z) => { const b = new THREE.Bone(); b.name = name; b.userData.w = [x, y, z]; const q = parent ? parent.userData.w : [0, 0, 0]; b.position.set(x - q[0], y - q[1], z - q[2]); parent?.add(b); ix[name] = bones.length; bones.push(b); return b; };
  const rig = B('rig', null, 0, 0, 0), hips = B('hips', rig, 0, HIP, 0), chest = B('chest', hips, 0, CH, 0), head = B('head', chest, 0, NECK, 0.005), hat = B('hat', head, 0, NECK + 0.2, -0.01), eyes = B('eyes', head, 0, NECK + 0.155, 0.13), pack = B('pack', chest, 0, 1.16, -0.12);
  const S = {};
  for (const [k, s] of [['L', 1], ['R', -1]]) {
    const arm = B('arm' + k, chest, s * SHX, SHY, 0), fore = B('fore' + k, arm, s * SHX, SHY - UA, 0), hand = B('hand' + k, fore, s * SHX, SHY - UA - FA, 0);
    const thigh = B('thigh' + k, hips, s * HX, HIP, 0), shin = B('shin' + k, thigh, s * HX, HIP - THIGH, 0), foot = B('foot' + k, shin, s * HX, ANK, 0);
    const tail = [], tx = s > 0 ? 0.045 : -0.035; let q = chest; for (let i = 0; i < 4; i++) tail.push(q = B('tail' + k + i, q, tx, 1.315, -0.1 - i * 0.125));
    S[k] = { s, arm, fore, hand, thigh, shin, foot, tail };
  }
  const parts = [];
  // Tambah bahagian pada tulang; to+f = campuran licin ke tulang kedua (f(y,z) 0..1).
  const add = (geo, bone, c, c2, to, f) => {
    const g = paint(geo, c, c2 ?? c), n = g.attributes.position.count, si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), p = g.attributes.position;
    for (let i = 0; i < n; i++) {
      if (typeof to === 'function') { const [a, b, t] = to(p.getX(i), p.getY(i), p.getZ(i)); si[i * 4] = ix[a]; si[i * 4 + 1] = ix[b]; sw[i * 4] = 1 - t; sw[i * 4 + 1] = t; continue; }
      const t = to ? f(p.getY(i), p.getZ(i)) : 0; si[i * 4] = ix[bone]; si[i * 4 + 1] = ix[to || bone]; sw[i * 4] = 1 - t; sw[i * 4 + 1] = t;
    }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); parts.push(g);
  };
  const waist = (y) => 1 - smooth(0.88, 1.0, y);

  // Pinggul, tali pinggang, pouch
  add(loft([[0.72, 0.03, 0.05], [0.75, 0.1, 0.085], [0.81, 0.163, 0.118], [0.88, 0.16, 0.12], [0.93, 0.148, 0.108]]), 'hips', C.pants, C.pantsHi);
  add(loft([[0.884, 0.14, 0.1], [0.89, 0.18, 0.137], [0.928, 0.177, 0.134], [0.934, 0.14, 0.1]], { n: 16, sub: 1 }), 'hips', C.leather, C.leatherHi);
  add(at(rbox(0.062, 0.05, 0.02, 0.5, 10, 6), 0, 0.91, 0.136), 'hips', C.gold);
  add(at(disc(0.015, 0.011, 0.004, 6, 1), 0, 0.91, 0.1455), 'hips', C.leather);
  add(at(rbox(0.085, 0.095, 0.055, 0.5, 10, 6), -0.158, 0.85, 0.055, 0, -1.05), 'hips', C.leather, C.leatherHi); add(at(rbox(0.09, 0.042, 0.062, 0.5, 10, 6), -0.16, 0.885, 0.056, 0, -1.05), 'hips', C.lidHi); add(at(ball(0.009, 0.009, 0.008, 6, 4), -0.19, 0.868, 0.073), 'hips', C.gold);
  // Baju dan ves
  add(loft([[0.88, 0.14, 0.1], [0.98, 0.142, 0.104, 0, 0.004], [1.08, 0.158, 0.114, 0, 0.006], [1.17, 0.17, 0.112], [1.235, 0.135, 0.094, 0, -0.005], [1.275, 0.07, 0.066, 0, -0.005], [1.3, 0.055, 0.055]], { n: 16 }), 'chest', C.shirt, C.shirtHi, 'hips', waist);
  add(loft([[0.895, 0.166, 0.127], [0.98, 0.157, 0.119, 0, 0.004], [1.08, 0.172, 0.128, 0, 0.006], [1.17, 0.182, 0.125], [1.235, 0.148, 0.108, 0, -0.005], [1.268, 0.09, 0.085, 0, -0.005]], { n: 18, gap: 0.36 }), 'chest', C.vest, C.vestHi, 'hips', waist);
  for (const s of [1, -1]) {
    add(sweep([[s * 0.055, 0.9, 0.124], [s * 0.056, 0.99, 0.121], [s * 0.06, 1.09, 0.13], [s * 0.063, 1.18, 0.121], [s * 0.05, 1.245, 0.095]], 0.017, 0.012, { seg: 6, n: 5 }), 'chest', C.vestHi, C.rollHi, 'hips', waist);
    add(at(rbox(0.066, 0.062, 0.022, 0.4, 10, 6), s * 0.103, 0.985, 0.107, 0, s * 0.55), 'chest', C.vestHi); add(at(rbox(0.07, 0.022, 0.028, 0.45, 8, 5), s * 0.103, 1.015, 0.108, 0, s * 0.55), 'chest', C.vest);
    // Tali beg galas di bahu
    add(sweep([[s * 0.1, 1.2, -0.125], [s * 0.11, 1.272, -0.05], [s * 0.115, 1.262, 0.045], [s * 0.118, 1.18, 0.127], [s * 0.125, 1.06, 0.137], [s * 0.15, 0.965, 0.09], [s * 0.165, 0.95, -0.02], [s * 0.13, 0.95, -0.13]], 0.046, 0.022, { seg: 13 }), 'chest', C.leather, C.leatherHi);
    add(at(rbox(0.056, 0.03, 0.016, 0.5, 8, 5), s * 0.121, 1.115, 0.148, -0.05), 'chest', C.gold);
  }
  add(sweep([[-0.12, 1.145, 0.146], [0, 1.137, 0.142], [0.12, 1.145, 0.146]], 0.018, 0.01, { seg: 4, n: 5, axis: [0, 1, 0] }), 'chest', C.leather);

  // Beg galas
  const P = (g, c, c2) => add(g, 'pack', c, c2);
  P(loft([[0.865, 0.05, 0.03, 0, -0.245], [0.872, 0.15, 0.09, 0, -0.245], [0.92, 0.183, 0.112, 0, -0.247], [1.03, 0.19, 0.12, 0, -0.25], [1.15, 0.178, 0.112, 0, -0.245], [1.22, 0.16, 0.1, 0, -0.24]], { n: 20, sq: 0.55 }), C.pack, C.packHi);
  P(loft([[1.125, 0.17, 0.104, 0, -0.246], [1.13, 0.194, 0.128, 0, -0.248], [1.165, 0.198, 0.13, 0, -0.248], [1.225, 0.186, 0.118, 0, -0.243], [1.262, 0.13, 0.08, 0, -0.238], [1.275, 0.001, 0.001, 0, -0.235]], { n: 20, sq: 0.6, warp: (q, a) => { if (q[1] < 1.2) q[1] -= 0.045 * Math.pow(Math.max(0, -Math.cos(a)), 2) * (1.2 - q[1]) / 0.07; } }), C.lid, C.lidHi);
  P(at(rbox(0.225, 0.15, 0.075, 0.42, 14, 8), 0, 0.965, -0.374), C.pack, C.packHi); P(at(rbox(0.238, 0.06, 0.088, 0.45, 14, 6), 0, 1.025, -0.374), C.lid, C.lidHi);
  // Lencana kompas pada poket
  P(at(new THREE.CylinderGeometry(0.036, 0.038, 0.012, 14), 0, 0.957, -0.413, -Math.PI / 2), C.cream);
  for (let i = 0; i < 4; i++) P(at(at(new THREE.ConeGeometry(0.0095, 0.031, 4), 0, 0.0145, 0, 0, 0, 0, [1, 1, 0.45]), 0, 0.957, -0.42, 0, 0, i * Math.PI / 2), i % 2 ? C.vest : C.scarf);
  for (const s of [1, -1]) {
    P(sweep([[s * 0.132, 1.262, -0.2], [s * 0.134, 1.25, -0.315], [s * 0.136, 1.17, -0.378], [s * 0.138, 1.05, -0.378], [s * 0.138, 0.93, -0.368], [s * 0.135, 0.87, -0.32]], 0.032, 0.016, { seg: 10, n: 6 }), C.leather, C.leatherHi);
    P(at(rbox(0.05, 0.042, 0.016, 0.5, 10, 5), s * 0.137, 1.085, -0.388), C.gold); P(at(disc(0.013, 0.01, 0.004, 6, 1), s * 0.137, 1.085, -0.3955, 0, Math.PI), C.leather);
  }
  P(sweep([[-0.035, 1.262, -0.17], [-0.03, 1.31, -0.165], [0.03, 1.31, -0.165], [0.035, 1.262, -0.17]], 0.02, 0.014, { seg: 6, n: 5, axis: [0, 0, 1] }), C.leather);
  // Gulungan tidur di bawah beg
  const rol = (r, x0, x1, c, c2) => P(at(new THREE.CylinderGeometry(r, r, x1 - x0, 12, 1, true), (x0 + x1) / 2, 0.795, -0.262, 0, 0, Math.PI / 2), c, c2);
  P(at(loft([[-0.244, 0.001, 0.001], [-0.24, 0.058, 0.058], [-0.226, 0.075, 0.075], [-0.12, 0.08, 0.08], [0.12, 0.08, 0.08], [0.226, 0.075, 0.075], [0.24, 0.058, 0.058], [0.244, 0.001, 0.001]], { n: 16, sub: 1 }), 0, 0.795, -0.262, 0, 0, Math.PI / 2), C.roll, C.rollHi);
  rol(0.0815, -0.2, -0.165, C.cream); rol(0.0815, 0.165, 0.2, C.cream); rol(0.0815, -0.015, 0.015, C.cream);
  for (const s of [1, -1]) {
    P(at(new THREE.CylinderGeometry(0.088, 0.088, 0.03, 12, 1, true), s * 0.095, 0.795, -0.262, 0, 0, Math.PI / 2), C.leather, C.leatherHi); P(at(rbox(0.036, 0.034, 0.014, 0.5, 8, 5), s * 0.095, 0.795, -0.352), C.gold);
    for (const [a, b] of [[0.04, 0.054], [0.016, 0.028]]) P(at(new THREE.RingGeometry(a, b, 12, 1), s * (a > 0.03 ? 0.2445 : 0.247), 0.795, -0.262, 0, s * Math.PI / 2), C.cream);
  }
  // Tiub peta (kanan) dan gegelung tali (kiri)
  const tube = (g, c, c2) => P(at(g, -0.218, 1.1, -0.255, -0.12, 0, 0.13), c, c2);
  tube(new THREE.CylinderGeometry(0.041, 0.041, 0.43, 12, 1), C.shirt, C.shirtHi);
  for (const y of [-0.215, 0.215]) { tube(at(rbox(0.1, 0.05, 0.1, 0.7, 12, 6), 0, y, 0), C.leather, C.leatherHi); }
  for (const y of [-0.08, 0.08]) tube(at(new THREE.CylinderGeometry(0.044, 0.044, 0.022, 12, 1), 0, y, 0), C.scarf); tube(at(ball(0.016, 0.018, 0.016, 7, 5), 0, 0.247, 0), C.gold);
  for (let i = 0; i < 3; i++) P(at(new THREE.TorusGeometry(0.078 - i * 0.004, 0.0125, 4, 9), 0.2 + i * 0.017, 1.0 + (i - 1) * 0.005, -0.255 + (i - 1) * 0.006, 0.1 * (i - 1), Math.PI / 2 + 0.05 * (i - 1), 0, [1, 1.25, 1]), i % 2 ? C.ropeDk : C.rope, C.rope);
  P(sweep([[0.182, 1.08, -0.255], [0.215, 1.105, -0.255], [0.25, 1.07, -0.255], [0.248, 1.035, -0.255]], 0.034, 0.012, { seg: 6, n: 5, axis: [0, 0, 1] }), C.leather);
  P(tuft([[0.243, 0.92, -0.27], [0.25, 0.87, -0.275], [0.245, 0.815, -0.27]], 0.026, 0.024, 4), C.ropeDk, C.rope);

  // Kepala
  const H = (g, c, c2, b = 'head') => add(at(g, 0, NECK, 0.005), b, c, c2);
  H(loft([[-0.03, 0.052, 0.052, 0, -0.01], [0.03, 0.05, 0.05, 0, -0.01]], { n: 10, sub: 1 }), C.skin);
  H(loft([[0.008, 0.001, 0.001, 0, 0.035], [0.012, 0.045, 0.045, 0, 0.04], [0.045, 0.1, 0.102, 0, 0.022], [0.1, 0.14, 0.137, 0, 0.008], [0.165, 0.154, 0.152, 0, 0.0], [0.24, 0.146, 0.148, 0, -0.005], [0.3, 0.1, 0.1, 0, -0.005], [0.325, 0.001, 0.001, 0, -0.005]], { n: 17, sub: 2 }), C.skin, C.skinHi);
  for (const s of [1, -1]) { H(at(ball(0.022, 0.036, 0.026), s * 0.155, 0.132, -0.005, 0, s * 0.3), C.skin, C.skinHi); H(at(disc(0.014, 0.019, 0.006, 7), s * 0.1735, 0.132, 0.002, 0, s * 1.75), C.blush); }
  H(at(ball(0.018, 0.0165, 0.02, 8, 6), 0, 0.103, 0.146), C.skinHi);
  // Mata, kening, mulut (tulang 'eyes' dimampatkan untuk kelip)
  const E = (g, c) => H(g, c, c, 'eyes');
  for (const s of [1, -1]) {
    const ry = s * 0.4, X = (r, y, z, px, py, d, c) => E(at(at(disc(r, y, z, 12), px, py, d), s * 0.058, 0.15, 0.1355, -0.06, ry), c);
    X(0.029, 0.032, 0.0085, 0, 0, 0, 0xfffaf0); X(0.0215, 0.027, 0.006, -s * 0.003, 0.001, 0.0055, 0x5b3018); X(0.0125, 0.017, 0.005, -s * 0.003, 0.001, 0.0082, 0x150e10); X(0.0062, 0.0075, 0.003, s * 0.003, 0.011, 0.0118, 0xffffff);
    E(at(sweep([[-0.03, 0.008, 0.002], [-0.018, 0.023, 0.0085], [0.003, 0.029, 0.0105], [0.023, 0.02, 0.0075], [0.036, 0.011, 0]].map(([x, y, z]) => [s * x, y, z]), 0.013, 0.01, { seg: 7, n: 5, axis: [0, 1, 0.01], r: (t) => 0.55 + 0.6 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)) }), s * 0.058, 0.15, 0.1355, -0.06, ry), C.hair);
    H(at(tuft([[-0.03, 0, 0.004], [-0.008, 0.011, 0.009], [0.018, 0.012, 0.004], [0.036, 0.003, -0.006]].map(([x, y, z]) => [s * x, y, z]), 0.017, 0.012, 5), s * 0.06, 0.2, 0.137, 0, ry, s * -0.03), C.hair);
    H(at(disc(0.021, 0.0125, 0.004, 9), s * 0.09, 0.098, 0.114, -0.08, s * 0.68), C.blush);
  }
  H(sweep([[-0.033, 0.0645, 0.1235], [-0.014, 0.0555, 0.1335], [0.008, 0.0545, 0.1345], [0.036, 0.0675, 0.1225]], 0.008, 0.01, { seg: 6, n: 5, axis: [0, 1, 0.01], r: (t) => 0.6 + 0.6 * Math.sin(Math.PI * t) }), 0x7a3026);
  // Rambut: tempurung, jambul depan, tengkuk
  H(loft([[0.075, 0.001, 0.001, 0, -0.075], [0.08, 0.09, 0.06, 0, -0.075], [0.13, 0.15, 0.118, 0, -0.05], [0.2, 0.165, 0.142, 0, -0.03], [0.27, 0.15, 0.142, 0, -0.018], [0.32, 0.09, 0.09, 0, -0.01], [0.337, 0.001, 0.001, 0, -0.01]], { n: 16 }), C.hair, C.hairHi);
  for (const [x, y, dx, dy, w] of [[-0.115, 0.245, -0.022, -0.05, 0.05], [-0.075, 0.255, -0.03, -0.05, 0.058], [-0.03, 0.262, -0.03, -0.048, 0.06], [0.022, 0.262, -0.026, -0.056, 0.058], [0.07, 0.255, 0.024, -0.05, 0.058], [0.112, 0.245, 0.024, -0.06, 0.05]]) { const z = Math.sqrt(Math.max(0, 0.0225 - x * x * 0.92)); H(tuft([[x, y, z - 0.01], [x + dx * 0.5, y + dy * 0.5, z + 0.012], [x + dx, y + dy, z * 0.98 + 0.004]], w, 0.03), C.hairHi, C.hair); }
  for (const [a, l, w] of [[1.7, 0.085, 0.06], [2.2, 0.08, 0.075], [2.72, 0.095, 0.08], [3.2, 0.105, 0.08], [3.7, 0.085, 0.08], [4.2, 0.095, 0.07], [4.6, 0.08, 0.055]]) { const s = Math.sin(a), c = Math.cos(a), q = (r, y) => [s * r, y, c * r - 0.03]; H(sweep([q(0.135, 0.19), q(0.155, 0.12), q(0.158, 0.115 - l * 0.35), q(0.2, 0.115 - l * 0.7)], w, 0.04, { seg: 5, n: 5, axis: [c, 0, -s], r: (t) => 0.03 + Math.pow(1 - t, 0.6) * (0.8 + t) }), C.hair, C.hairHi); }
  // Topi penjelajah: tepi melentik, puncak berlekuk, reben dan bulu enggang
  const T = (g, c, c2) => add(at(g, 0, NECK + 0.232, -0.012, -0.1, 0, 0.035), 'hat', c, c2);
  const brim = (q, a, r) => { const k = Math.max(0, (Math.hypot(r[1], r[2]) / 1.4142 - 0.15) / 0.12); q[1] += k * k * (0.075 * Math.pow(Math.abs(Math.sin(a)), 2.4) - 0.022 * Math.pow(Math.abs(Math.cos(a)), 2)); };
  T(loft([[0.004, 0.14, 0.155], [-0.004, 0.2, 0.215], [-0.001, 0.254, 0.275], [0.008, 0.263, 0.285], [0.014, 0.254, 0.275], [0.014, 0.2, 0.215], [0.022, 0.152, 0.165]], { n: 24, warp: brim }), C.hat, C.hatHi);
  T(loft([[0.005, 0.156, 0.17], [0.05, 0.151, 0.165], [0.1, 0.141, 0.153], [0.14, 0.12, 0.132], [0.158, 0.085, 0.1], [0.15, 0.04, 0.06], [0.143, 0.001, 0.001]], { n: 20, warp: (q, a, r) => { if (q[1] > 0.09) { const f = Math.max(0, Math.cos(a)), k = (q[1] - 0.09) / 0.06; q[0] *= 1 - 0.3 * k * f * f; q[1] += 0.012 * k * Math.cos(a); } } }), C.hat, C.hatHi);
  T(loft([[0.018, 0.15, 0.163], [0.02, 0.1625, 0.1765], [0.055, 0.159, 0.173], [0.057, 0.145, 0.155]], { n: 20, sub: 1 }), C.band, C.scarf);
  T(at(sweep([[0, 0, 0], [0, 0.07, -0.012], [0, 0.14, -0.04], [0, 0.2, -0.085]], 0.044, 0.008, { seg: 8, n: 6, axis: [0, 0.35, 1], r: (t) => 0.12 + 1.05 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.88 + 0.06)), 0.7) }), 0.168, 0.03, -0.02, -0.55, 0, -0.2), 0xfffaf0);
  T(at(sweep([[0, 0.118, -0.03], [0, 0.145, -0.043], [0, 0.17, -0.06]], 0.049, 0.011, { seg: 3, n: 6, axis: [0, 0.35, 1] }), 0.168, 0.03, -0.02, -0.55, 0, -0.2), C.sole);
  T(at(ball(0.014, 0.019, 0.019, 8, 5), 0.168, 0.036, -0.022), C.gold);

  // Selendang: dua lilitan, lipatan depan, simpul dan dua ekor
  const ring = (y, R, r, rx, rz, c, c2) => add(at(new THREE.TorusGeometry(R, r, 5, 13), 0, y, 0.006, Math.PI / 2 + rx, rz, 0, [1.05, 1, 0.9]), 'chest', c, c2);
  ring(1.283, 0.096, 0.038, 0.16, 0.05, C.scarf, C.scarfHi); ring(1.318, 0.08, 0.034, -0.02, -0.1, C.scarf, C.scarfHi);
  add(sweep([[-0.03, 1.28, 0.105], [0, 1.235, 0.145], [0.012, 1.185, 0.15], [0.012, 1.135, 0.146]], 0.15, 0.036, { seg: 6, n: 8, r: (t) => 1 - 0.92 * t * t }), 'chest', C.scarf, C.scarfHi);
  add(at(rbox(0.07, 0.056, 0.055, 0.7, 10, 7), 0.006, 1.316, -0.103, 0.1, 0, 0.12), 'chest', C.scarf, C.scarfHi);
  for (const k of ['L', 'R']) {
    const x = bones[ix['tail' + k + 0]].userData.w[0], len = k === 'L' ? 0.52 : 0.43;
    const wt = (a, b, z) => { const u = (-0.1 - z) / 0.125 - 0.5, i = Math.floor(u); return i < 0 ? [`tail${k}0`, `tail${k}0`, 0] : i >= 3 ? [`tail${k}3`, `tail${k}3`, 0] : [`tail${k}${i}`, `tail${k}${i + 1}`, smooth(0, 1, u - i)]; };
    const rib = (z0, z1, w, th, c, c2, seg) => add(sweep([[x, 1.315, z0], [x, 1.315, (z0 + z1) / 2], [x, 1.315, z1]], 0.078, th, { seg, n: 6, r: (t) => w[0] + (w[1] - w[0]) * t }), null, c, c2, wt);
    const e = -0.1 - len; rib(-0.09, e, [0.62, 1.12], 0.015, C.scarf, C.scarfHi, 10); rib(e + 0.075, e + 0.05, [1.1, 1.12], 0.02, C.cream, C.cream, 2);
    for (let i = 0; i < 4; i++) add(tuft([[x - 0.031 + i * 0.0207, 1.315, e + 0.006], [x - 0.032 + i * 0.0215, 1.315, e - 0.016], [x - 0.035 + i * 0.023, 1.315, e - 0.036]], 0.018, 0.012, 3), 'tail' + k + 3, C.scarfHi);
  }

  // Tangan dan kaki
  for (const [k, s] of [['L', 1], ['R', -1]]) {
    const A = (g, b, c, c2, to, f) => add(at(g, s * SHX, 0, 0), b + k, c, c2, to && to + k, f), elbow = (y) => 1 - smooth(SHY - UA - 0.05, SHY - UA + 0.05, y);
    A(loft([[1.252, 0.001, 0.001, -s * 0.012], [1.245, 0.035, 0.04, -s * 0.012], [1.215, 0.063, 0.068, -s * 0.004], [1.15, 0.062, 0.066], [1.05, 0.054, 0.057], [0.985, 0.056, 0.058]], { n: 12 }), 'arm', C.shirt, C.shirtHi, 'fore', elbow);
    A(loft([[0.964, 0.036, 0.036, 0, 0], [0.9692, 0.0635, 0.0655, 0, 0], [1.0008, 0.0635, 0.0655, 0, 0], [1.006, 0.0515, 0.0535, 0, 0]], { n: 15 }), 'arm', C.shirtHi, C.cream, 'fore', elbow);
    A(loft([[1.02, 0.04, 0.04], [0.945, 0.041, 0.042], [0.88, 0.041, 0.042], [0.8, 0.034, 0.035], [0.72, 0.029, 0.031]], { n: 10 }), 'arm', C.skin, C.skinHi, 'fore', elbow);
    if (s > 0) { A(loft([[0.785, 0.034, 0.035], [0.78, 0.041, 0.042], [0.755, 0.041, 0.042], [0.75, 0.034, 0.035]], { n: 12, sub: 1 }), 'fore', C.leather); A(at(new THREE.CylinderGeometry(0.026, 0.028, 0.014, 12), 0.042, 0.767, 0, 0, 0, -Math.PI / 2), 'fore', C.gold); A(at(new THREE.CylinderGeometry(0.019, 0.019, 0.004, 10), 0.05, 0.767, 0, 0, 0, -Math.PI / 2), 'fore', C.cream); } else A(loft([[0.825, 0.034, 0.035], [0.82, 0.042, 0.043], [0.745, 0.037, 0.039], [0.74, 0.03, 0.03]], { n: 12, sub: 1 }), 'fore', C.leather, C.lidHi);
    // Sarung tangan tanpa jari, empat jari melengkung dan ibu jari
    A(at(rbox(0.05, 0.085, 0.082, 0.7, 10, 7), 0, 0.683, 0.002), 'hand', C.leather, C.leatherHi);
    for (let i = 0; i < 4; i++) A(tuft([[0, 0.658, 0.031 - i * 0.0195], [-s * 0.004, 0.625, 0.032 - i * 0.02], [-s * 0.022, 0.6 + (i === 3 ? 0.008 : 0), 0.03 - i * 0.019]], 0.023, 0.025, 4), 'hand', C.skinHi, C.skin);
    A(sweep([[-s * 0.008, 0.697, 0.032], [-s * 0.014, 0.672, 0.055], [-s * 0.02, 0.645, 0.058]], 0.027, 0.027, { seg: 4, n: 6, r: (t) => 1 - 0.35 * t * t }), 'hand', C.skinHi, C.skin);

    const L = (g, b, c, c2, to, f) => add(at(g, s * HX, 0, 0), b + k, c, c2, to && to + k, f), knee = (y) => 1 - smooth(0.36, 0.49, y);
    L(loft([[0.85, 0.03, 0.03, s * 0.005], [0.835, 0.074, 0.09, s * 0.002], [0.76, 0.092, 0.11, s * 0.004], [0.62, 0.086, 0.095], [0.5, 0.077, 0.083], [0.425, 0.074, 0.08], [0.35, 0.077, 0.081], [0.295, 0.08, 0.084]], { n: 14 }), 'thigh', C.pants, C.pantsHi, 'shin', knee);
    L(loft([[0.262, 0.05, 0.053, 0, 0], [0.2682, 0.09, 0.094, 0, 0], [0.3057, 0.09, 0.094, 0, 0], [0.312, 0.0770, 0.0810, 0, 0]], { n: 15 }), 'shin', C.cuff);
    L(at(rbox(0.032, 0.1, 0.09, 0.4, 10, 6), s * 0.083, 0.575, 0), 'thigh', C.pantsHi); L(at(rbox(0.036, 0.032, 0.096, 0.45, 10, 5), s * 0.084, 0.62, 0), 'thigh', C.pants);
    L(at(rbox(0.09, 0.085, 0.03, 0.55, 10, 6), 0, 0.425, 0.068), 'thigh', C.cuff, C.pantsHi, 'shin', () => 0.55);
    L(loft([[0.31, 0.05, 0.053], [0.21, 0.056, 0.06, 0, -0.003]], { n: 12, sub: 1 }), 'shin', C.shirt);
    L(loft([[0.20800000000000002, 0.0560, 0.0600, 0, -0.003], [0.2125, 0.07, 0.074, 0, -0.003], [0.2395, 0.07, 0.074, 0, -0.003], [0.244, 0.0560, 0.0600, 0, -0.003]], { n: 15 }), 'shin', C.cream);
    // But tegap: batang, kaki, penutup jari, tapak, tali
    const ank = (y) => 1 - smooth(0.07, 0.15, y);
    L(loft([[0.215, 0.055, 0.06, 0, -0.003], [0.21, 0.07, 0.076, 0, -0.003], [0.165, 0.066, 0.072, 0, -0.002], [0.11, 0.062, 0.07, 0, 0.0], [0.06, 0.05, 0.06, 0, 0]], { n: 14 }), 'shin', C.boot, C.bootHi, 'foot', ank);
    L(at(loft([[0.03, 0.075, 0.138, 0, 0.04], [0.06, 0.077, 0.136, 0, 0.04], [0.09, 0.07, 0.112, 0, 0.028], [0.118, 0.058, 0.082, 0, 0.01], [0.135, 0.001, 0.001, 0, 0.0]], { n: 16 })), 'foot', C.boot, C.bootHi);
    L(at(ball(0.071, 0.05, 0.068, 12, 7), 0, 0.054, 0.115), 'foot', C.leather, C.bootHi);
    L(loft([[0.0, 0.001, 0.001, 0, 0.042], [0.001, 0.072, 0.142, 0, 0.042], [0.012, 0.083, 0.156, 0, 0.042], [0.032, 0.082, 0.154, 0, 0.042], [0.037, 0.07, 0.135, 0, 0.042]], { n: 18, sub: 1, sq: 0.85 }), 'foot', C.sole);
    for (let i = 0; i < 3; i++) L(sweep([[-0.032, 0.093 + i * 0.022, 0.108 - i * 0.021], [0, 0.103 + i * 0.022, 0.112 - i * 0.021], [0.032, 0.093 + i * 0.022, 0.108 - i * 0.021]], 0.011, 0.011, { seg: 3, n: 4, axis: [0, 0.7, 0.7] }), 'foot', C.cream);
    L(loft([[0.16199999999999998, 0.0665, 0.0730, 0, -0.003], [0.1655, 0.0745, 0.081, 0, -0.003], [0.1865, 0.0745, 0.081, 0, -0.003], [0.19, 0.0665, 0.0730, 0, -0.003]], { n: 15 }), 'shin', C.leather);
  }
  // Buang segi tiga kempis di hujung loft.
  const geo = mergeVertices(mergeGeometries(parts), 1e-4), id = geo.index.array, ps = geo.attributes.position, keep = [], A = new THREE.Vector3(), D = new THREE.Vector3(), E2 = new THREE.Vector3();
  for (let i = 0; i < id.length; i += 3) { A.fromBufferAttribute(ps, id[i]); D.fromBufferAttribute(ps, id[i + 1]).sub(A); E2.fromBufferAttribute(ps, id[i + 2]).sub(A); if (D.cross(E2).lengthSq() > 1e-13) keep.push(id[i], id[i + 1], id[i + 2]); }
  geo.setIndex(keep);
  return { bones, rig, hips, chest, head, hat, eyes, pack, S, geo };
}

// ---------- Pose ----------
// Saluran: pinggul 0-5, dada 6-8, kepala 9-11, tangan 12-23 (posisi, arah siku), pergelangan 24-27, kaki 28-37 (bebola kaki, cengkam, arah), bahu 38
const N = 39, HL = 12, HR = 18, FL = 28, FR = 33;
const damp = (a, b, k, dt) => b + (a - b) * Math.exp(-k * dt), cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2, { sin, cos, PI, abs, max, min } = Math;

// Isi tangan dari sudut ayunan (FK) supaya boleh dicampur dengan sasaran IK.
function arm(P, o, s, swing, out, bend, inn = 0) {
  const so = sin(out), co = cos(out), ux = s * so * UA, uy = -co * cos(swing) * UA, uz = co * sin(swing) * UA, a = swing + bend, i = sin(out - inn), ci = Math.sqrt(1 - i * i);
  const x = ux + s * i * FA, y = uy - ci * cos(a) * FA, z = uz + ci * sin(a) * FA; P[o] = x; P[o + 1] = y; P[o + 2] = z;
  P[o + 3] = ux - x * 0.52 + s * 0.012; P[o + 4] = uy - y * 0.52; P[o + 5] = uz - z * 0.52 - 0.02;
}
const reach = (P, o, x, y, z, px, py, pz) => { P[o] = x; P[o + 1] = y; P[o + 2] = z; P[o + 3] = px; P[o + 4] = py; P[o + 5] = pz; };
const foot = (P, o, x, y, z, pitch = 0, yaw = 0) => { P[o] = x; P[o + 1] = y; P[o + 2] = z; P[o + 3] = pitch; P[o + 4] = yaw; };

export function createExplorer() {
  const R = build(), { S, hips, chest, head, hat, eyes, pack, rig } = R, object = new THREE.Group(); object.name = 'explorer';
  const mat = vtoon().clone(), body = new THREE.SkinnedMesh(R.geo, mat); body.castShadow = body.receiveShadow = true; body.frustumCulled = false;
  object.add(rig, body); object.updateMatrixWorld(true); body.bind(new THREE.Skeleton(R.bones));
  const handR = new THREE.Object3D(); handR.position.set(0.02, -0.075, 0.01); S.R.hand.add(handR);
  const carryAnchor = new THREE.Object3D(); carryAnchor.position.set(0, 1.855 - CH, 0.03); chest.add(carryAnchor);

  const poses = Array.from({ length: 6 }, () => new Float32Array(N)), W = new Float32Array(6), F = new Float32Array(N), SHOT = new Float32Array(N); W[0] = 1;
  const ID = { idle: 0, walk: 1, run: 1, jump: 2, fall: 3, climb: 4, mantle: 5 };
  let T = 0, ph = 0, cph = 0.12, gait = 0, airT = 0, manT = 0, fallV = 0, wasLanded = false, prev = 0, sq = 0, sqV = 0, carry = 0, lookY = 0, lookX = 0, lookT = 2, tgtY = 0, tgtX = 0, seed = 7, blink = 2.4, strap = 0, turnLean = 0;
  let shot = null, shotT = 0, shotD = 1, packY = 0, packV = 0, hipPrev = 0, hatY = 0; const tv = [new Float32Array(4), new Float32Array(4)], ta = [new Float32Array(4), new Float32Array(4)];
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  function idle(P) {
    P.fill(0); const b = sin(T * 1.9), sw = sin(T * 0.55), w = sw * (1.5 - 0.5 * sw * sw);
    P[0] = w * 0.028; P[1] = -0.009 + b * 0.003; P[4] = w * 0.05; P[5] = w * -0.035; P[6] = 0.035 + b * 0.014; P[7] = -w * 0.03; P[8] = w * 0.05; P[9] = 0.0 - b * 0.012 + lookX; P[10] = lookY; P[11] = -w * 0.03 + lookY * 0.06;
    arm(P, HL, 1, 0.06 + b * 0.018, 0.2, 0.42, 0.22); arm(P, HR, -1, 0.04 - b * 0.018, 0.2, 0.4, 0.2); P[24] = P[26] = 0.06; P[38] = b * 0.006;
    if (strap > 0.001) { const k = strap; for (let i = 0; i < 6; i++) P[HL + i] = lerp(P[HL + i], GRIP[i], k); }
    foot(P, FL, 0.12, 0, 0.125, 0, 0.2); foot(P, FR, -0.12, 0, 0.09, 0, -0.26);
  }
  const GRIP = [-0.055, -0.07, 0.2, 0.5, -0.9, -0.2];
  // Berjalan dan berlari: satu kitaran berterusan mengikut kelajuan; tapak kaki melekat di tanah semasa sentuhan.
  let gA = 0.3, gD = 0.6;
  function gaitParams(v) { const r = cl((v - 1) / 2.6), q = cl((v - 3.6) / 3.6); gA = lerp(lerp(0.2, 0.35, r), 0.4, q); gD = lerp(lerp(0.62, 0.43, r), 0.25, q); return q; }
  function leg(P, o, s, p, v, q) {
    const st = p < gD, lift = lerp(lerp(0.05, 0.12, cl(v / 3.6)), 0.27, q), off = lerp(lerp(0.5, 0.85, cl(v / 3.6)), 1.12, q), strike = lerp(-0.24, -0.1, q), c = 0.045; let z, y = 0, pi;
    if (st) { const u = p / gD; z = gA - 2 * gA * u; pi = u < 0.2 ? strike * (1 - u / 0.2) : off * smooth(0.45, 1, u) * smooth(0.4, 1.05, u); }
    else {
      const u = (p - gD) / (1 - gD), u2 = u * u, u3 = u2 * u, m = -2 * gA * (1 - gD) / gD * 0.42; z = (2 * u3 - 3 * u2 + 1) * -gA + (u3 - 2 * u2 + u) * m + (3 * u2 - 2 * u3) * gA + (u3 - u2) * m;
      y = lift * Math.pow(sin(PI * Math.pow(u, 0.72)), 1.25); pi = lerp(off, strike, smooth(0.12, 0.92, u)) + sin(PI * min(1, u * 2)) * 0.3 * (0.4 + q);
    }
    if (pi < 0) y += sin(-pi) * 0.2; foot(P, o, s * lerp(0.085, 0.055, q), y, z + c, pi, s * 0.06);
  }
  function loco(P) {
    P.fill(0); const v = gait, q = gaitParams(v), r = cl(v / 3.6), a = TAU * (ph - 0.02), mid = TAU * (ph - gD / 2), c1 = cos(a), bob = lerp(lerp(-0.012, 0.022, cl((v - 1.6) / 1.6)), 0.036, q);
    P[0] = cos(mid) * lerp(0.022, 0.012, q); P[1] = lerp(lerp(-0.03, -0.035, r), -0.028, q) - bob * cos(2 * mid); P[2] = lerp(0, 0.045, q);
    P[3] = lerp(0.03, 0.13, q) * r; P[4] = -c1 * lerp(0.13, 0.22, q) * r; P[5] = -cos(mid) * 0.045 * r;
    P[6] = lerp(0.07 * r, 0.21, q) + cos(2 * mid) * 0.025 * r; P[7] = c1 * lerp(0.24, 0.42, q) * r; P[8] = cos(mid) * 0.05 * r + turnLean;
    P[9] = -(P[3] + P[6]) * 0.72 + cos(2 * mid + 0.7) * 0.02; P[10] = -c1 * lerp(0.09, 0.17, q) * r; P[11] = -P[8] * 0.5;
    const A = lerp(0.2 + 0.36 * r, 0.82, q), be = lerp(0.35 + 0.5 * r, 1.55, q), lag = cos(a - 0.35);
    arm(P, HL, 1, -lag * A - 0.08 * q, lerp(0.19, 0.24, q), be - lag * 0.28, lerp(0.22, 0.42, q)); arm(P, HR, -1, lag * A - 0.08 * q, lerp(0.19, 0.24, q), be + lag * 0.28, lerp(0.22, 0.42, q));
    P[24] = P[26] = 0.1; P[38] = 0.012 * q;
    leg(P, FL, 1, ph, v, q); leg(P, FR, -1, (ph + 0.5) % 1, v, q);
  }
  function jump(P, vy) {
    P.fill(0); const k = cl(vy / 6), t = 1 - k; P[1] = 0.02; P[3] = 0.08; P[4] = -0.16; P[6] = lerp(0.2, 0.05, k); P[7] = 0.22; P[9] = lerp(-0.1, -0.3, k); P[10] = -0.06;
    arm(P, HL, 1, lerp(-0.5, -0.75, k), 0.45, 0.7, 0.1); arm(P, HR, -1, lerp(1.5, 2.45, k), 0.32, lerp(0.7, 0.35, k), 0.1); P[38] = 0.02;
    foot(P, FL, 0.085, lerp(0.24, 0.36, k), lerp(0.24, 0.26, k), 0.35, 0.05); foot(P, FR, -0.08, lerp(0.17, 0.03, k), lerp(-0.22, -0.24, k), lerp(1.0, 1.25, k), -0.05);
  }
  function fall(P, vy) {
    P.fill(0); const k = cl((-vy - 3) / 9), f = 0.3 + 0.7 * k, w = T * lerp(6, 13, k); P[1] = 0.0; P[3] = 0.06; P[6] = 0.1 + 0.1 * k; P[8] = sin(w * 0.5) * 0.09 * f; P[9] = 0.1 + 0.12 * k; P[7] = sin(w * 0.5 + 1) * 0.12 * f;
    arm(P, HL, 1, 0.35 + sin(w) * 0.55 * f, 1.35 + 0.5 * k + cos(w) * 0.32 * f, 0.55, -0.35); arm(P, HR, -1, 0.35 + sin(w + 2.4) * 0.55 * f, 1.35 + 0.5 * k + cos(w + 2.4) * 0.32 * f, 0.55, -0.35); P[38] = 0.035;
    foot(P, FL, 0.12, 0.12 + sin(w * 0.8) * 0.07 * f, 0.18 + cos(w * 0.8) * 0.13 * f, 0.4, 0.1); foot(P, FR, -0.12, 0.13 - sin(w * 0.8) * 0.07 * f, -0.02 - cos(w * 0.8) * 0.13 * f, 0.7, -0.1);
  }
  // Memanjat: tangan dan kaki berselang; separuh kitaran melekat pada dinding.
  const CL = 0.76;
  function limbClimb(p, lo, out) { if (p < 0.5) { out[0] = lo + CL * (0.5 - p); out[1] = 0; } else { const u = (p - 0.5) * 2; out[0] = lo + CL * 0.5 * smooth(0, 1, u); out[1] = sin(PI * u); } }
  const lc = new Float32Array(2);
  function climb(P) {
    P.fill(0); const a = TAU * (cph - 0.25), s = cos(a); P[0] = s * 0.035; P[1] = 0.0; P[2] = 0.0; P[3] = -0.04; P[4] = s * 0.07; P[5] = -s * 0.075; P[6] = 0.06; P[7] = -s * 0.13; P[8] = s * 0.06; P[9] = -0.38; P[10] = s * 0.16; P[38] = 0.03;
    limbClimb(cph, 0.03, lc); reach(P, HL, 0.03, lc[0], 0.27 - lc[1] * 0.09, 0.8, -0.75, -0.25); limbClimb((cph + 0.5) % 1, 0.03, lc); reach(P, HR, -0.03, lc[0], 0.27 - lc[1] * 0.09, -0.8, -0.75, -0.25); P[24] = P[26] = 0.15;
    limbClimb((cph + 0.5) % 1, 0.02, lc); foot(P, FL, 0.15, lc[0], 0.33 - lc[1] * 0.08, 0.1, 0.35); limbClimb(cph, 0.02, lc); foot(P, FR, -0.15, lc[0], 0.33 - lc[1] * 0.08, 0.1, -0.35);
  }
  function mantle(P) {
    P.fill(0); const u = cl(manT / 0.45), e = smooth(0, 0.7, u), x = smooth(0.55, 1, u); P[1] = -0.05 - 0.14 * sin(PI * cl(u * 1.15)); P[2] = 0.05; P[3] = 0.32 * sin(PI * u); P[6] = lerp(0.1, 0.5, sin(PI * u)); P[9] = -0.35 * (1 - x); P[38] = 0.05 * sin(PI * u);
    const y = lerp(0.36, -0.36, e), z = lerp(0.24, 0.16, e); reach(P, HL, 0.05, y, z, 0.9, 0.1, -0.5); reach(P, HR, -0.05, y, z, -0.9, 0.1, -0.5); P[24] = P[26] = -1.1 * sin(PI * u);
    foot(P, FL, 0.12, 0.42 * sin(PI * cl(u * 1.1)), lerp(0.1, 0.2, sin(PI * u)), 0.15 * sin(PI * u), 0.15); foot(P, FR, -0.1, lerp(0.05, 0, x) + 0.18 * sin(PI * x), lerp(-0.12, 0.1, x), 0.9 * (1 - x), -0.15);
  }
  // Aksi sekali: kembalikan berat campuran.
  function oneShot(P, u) {
    P.set(poses[0]);
    if (shot === 'interact') { const k = smooth(0, 0.35, u), pu = sin(PI * cl((u - 0.3) / 0.4)); P[2] = 0.03 * k; P[6] = 0.14 + 0.08 * pu; P[7] = 0.32 * k; P[9] = -0.05; P[10] = -0.22; reach(P, HR, 0.06, 0.0 + 0.03 * pu, 0.33 + 0.12 * pu, -0.6, -0.8, -0.2); P[26] = -1.15; foot(P, FR, -0.12, 0, 0.09, 0, -0.26); }
    else if (shot === 'cheer') { const h = abs(sin(PI * cl(u / 0.86) * 2)), n = sin(u * 22) * 0.06; P[1] = 0.17 * h - 0.05 * (1 - h); P[3] = -0.04; P[6] = -0.12; P[8] = n * 0.6; P[9] = -0.22; P[10] = 0; P[11] = n; arm(P, HL, 1, 2.75 - 0.25 * (1 - h), 0.42, 0.25 + 0.7 * (1 - h), 0.2); arm(P, HR, -1, 2.85 - 0.25 * (1 - h), 0.38, 0.2 + 0.7 * (1 - h), 0.2); P[38] = 0.05; foot(P, FL, 0.13, 0.19 * h, 0.12 - 0.12 * h, 0.75 * h, 0.2); foot(P, FR, -0.13, 0.15 * h, 0.1 - 0.02 * h, 0.55 * h, -0.2); }
    else { const k = smooth(0, 0.42, u) * (1 - smooth(0.58, 1, u)); P[1] = -0.4 * k; P[2] = -0.06 * k; P[3] = 0.38 * k; P[6] = 0.52 * k; P[7] = 0.28 * k; P[9] = -0.25 * k; reach(P, HR, lerp(-0.04, 0.05, k), lerp(-0.42, -0.2, k), lerp(0.1, 0.4, k), -0.5, 0.2, -0.8); reach(P, HL, 0.02, lerp(-0.4, -0.2, k), lerp(0.12, 0.26, k), 0.7, 0.1, -0.8); foot(P, FL, 0.13, 0, 0.2, 0, 0.2); foot(P, FR, -0.13, 0, 0.02, 0.55 * k, -0.2); }
    return smooth(0, shot === 'cheer' ? 0.12 : 0.2, u) * (1 - smooth(0.78, 1, u));
  }

  // ---------- IK ----------
  const d = new THREE.Vector3(), pr = new THREE.Vector3(), U = new THREE.Vector3(), Xa = new THREE.Vector3(), Ya = new THREE.Vector3(), Za = new THREE.Vector3(), M = new THREE.Matrix4(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), qi = new THREE.Quaternion(), eu = new THREE.Euler(), O = new THREE.Vector3();
  function solve(a, b, l1, l2, tx, ty, tz, px, py, pz, sg) {
    d.set(tx, ty, tz); const len = cl(d.length(), abs(l1 - l2) + 0.03, (l1 + l2) * 0.998); d.normalize(); pr.set(px, py, pz).addScaledVector(d, -d.dot(pr)).normalize();
    const c = (l1 * l1 + len * len - l2 * l2) / (2 * l1 * len), s = Math.sqrt(max(0, 1 - c * c)); U.copy(d).multiplyScalar(c).addScaledVector(pr, s);
    Xa.crossVectors(d, pr).multiplyScalar(-sg); Ya.copy(U).negate(); Za.crossVectors(Xa, Ya); M.makeBasis(Xa, Ya, Za); a.quaternion.setFromRotationMatrix(M);
    b.rotation.x = sg * (PI - Math.acos(cl((l1 * l1 + l2 * l2 - len * len) / (2 * l1 * l2), -1, 1)));
  }
  function legIK(L, o) {
    const p = F[o + 3], ya = F[o + 4], c = cos(p), s = sin(p), ay = ANK * c + BALL * s, az = ANK * s - BALL * c; // buku lali dari bebola kaki
    O.set(F[o] + az * sin(ya), F[o + 1] + ay, F[o + 2] + az * cos(ya)).sub(hips.position).applyQuaternion(qi).sub(L.thigh.position);
    pr.set(L.s * 0.12 + sin(ya) * 0.5, 0.12, 1).applyQuaternion(qi); solve(L.thigh, L.shin, THIGH, SHIN, O.x, O.y, O.z, pr.x, pr.y, pr.z, 1);
    q1.copy(hips.quaternion).multiply(L.thigh.quaternion).multiply(L.shin.quaternion).invert(); eu.set(p, ya, 0, 'YXZ'); L.foot.quaternion.copy(q1).multiply(q2.setFromEuler(eu));
  }

  function update(dt, st) {
    dt = min(dt, 0.05); T += dt; const id = ID[st.state] ?? 0, vy = st.vy || 0, sp = st.speed || 0;
    // Berat keadaan
    const rate = id === 2 ? 22 : id === 1 ? 12 : id === 5 ? 20 : id === 3 ? 8 : 11; let sum = 0; for (let i = 0; i < 6; i++) sum += W[i] = damp(W[i], i === id ? 1 : 0, rate, dt); for (let i = 0; i < 6; i++) W[i] /= sum;
    if (id !== prev) { if (id === 5) manT = 0; if (id === 1 && W[1] < 0.2) ph = 0.92; } if (id === 5) manT += dt;
    if (id === 2 || id === 3) { airT += dt; fallV = max(fallV, -vy); }
    // Mendarat: spring mampat. `landed` boleh jadi boolean atau laju hentaman.
    const land = !!st.landed, air = prev === 2 || prev === 3, ground = id < 2; if ((land && !wasLanded) || (air && ground && !land && !wasLanded)) { const v = max(typeof st.landed === 'number' && st.landed > 1 ? st.landed : 0, fallV, 4); sqV += cl(v / 9, 0.35, 1.15) * 11; fallV = 0; airT = 0; } if (id > 3) fallV = 0;
    wasLanded = land || (air && ground); prev = id;
    sqV += (-sq * 260 - sqV * 19) * dt; sq += sqV * dt; sq = cl(sq, -0.12, 0.62);
    // Fasa langkah = jarak sebenar / panjang langkah
    gait = damp(gait, id === 1 ? max(sp, 0.6) : gait, 10, dt); gaitParams(gait); if (id === 1) ph = (ph + sp * dt * gD / (2 * gA)) % 1;
    if (id === 4) { cph = (cph + vy * dt / CL) % 1; if (cph < 0) cph += 1; }
    // Lirikan, kelip mata, tangan pada tali beg
    if ((lookT -= dt) < 0) { lookT = 1.4 + rnd() * 2.8; const r = rnd(); tgtY = r < 0.4 ? 0 : (rnd() - 0.5) * 1.5; tgtX = (rnd() - 0.6) * 0.22; } lookY = damp(lookY, tgtY, 5, dt); lookX = damp(lookX, tgtX, 5, dt);
    strap = damp(strap, (T % 13) > 6.5 ? 1 : 0, 5, dt); if ((blink -= dt) < -0.15) blink = 1.6 + rnd() * 3.2; eyes.scale.y = blink < 0 ? max(0.08, abs(blink + 0.075) / 0.075) : 1;

    F.fill(0);
    if (W[0] > 0.002 || shot) idle(poses[0]); if (W[1] > 0.002) loco(poses[1]); if (W[2] > 0.002) jump(poses[2], vy); if (W[3] > 0.002) fall(poses[3], vy); if (W[4] > 0.002) climb(poses[4]); if (W[5] > 0.002) mantle(poses[5]);
    for (let k = 0; k < 6; k++) if (W[k] > 0.002) { const P = poses[k], w = W[k]; for (let i = 0; i < N; i++) F[i] += P[i] * w; }
    if (shot) {
      shotT += dt; const u = shotT / shotD; if (u >= 1) shot = null;
      else { const w = oneShot(SHOT, u), lw = w * W[0]; for (let i = 0; i < N; i++) { const lower = i < 6 || i >= FL && i < 38; F[i] = lerp(F[i], SHOT[i], lower ? lw : i < 9 ? w * lerp(0.35, 1, W[0]) : w); } }
    }
    // Menjulang papan: kedua tangan pada tepi papan, badan lebih tegak
    carry = damp(carry, st.carrying ? 1 : 0, 10, dt);
    if (carry > 0.002) { const k = carry; F[6] = lerp(F[6], F[6] * 0.35, k); F[7] *= 1 - 0.65 * k; F[8] *= 1 - 0.5 * k; F[3] *= 1 - 0.5 * k; F[9] = lerp(F[9], 0.02, k); for (let s = 1, o = HL; o <= HR; o += 6, s = -1) { F[o] = lerp(F[o], s * 0.1, k); F[o + 1] = lerp(F[o + 1], 0.435, k); F[o + 2] = lerp(F[o + 2], 0.03, k); F[o + 3] = lerp(F[o + 3], s, k); F[o + 4] = lerp(F[o + 4], -0.2, k); F[o + 5] = lerp(F[o + 5], 0.25, k); } F[24] = lerp(F[24], 0, k); F[26] = lerp(F[26], 0, k); F[38] = lerp(F[38], 0.05, k); }

    // Guna pada tulang
    const s = max(0, sq); rig.scale.set(1 + sq * 0.1, 1 - sq * 0.13, 1 + sq * 0.1);
    hips.position.set(F[0], HIP + F[1] - s * 0.3, F[2] - s * 0.05); hips.rotation.set(F[3] + s * 0.25, F[4], F[5]); chest.rotation.set(F[6] + s * 0.4, F[7], F[8]); head.rotation.set(F[9] - s * 0.35, F[10], F[11], 'YXZ');
    qi.copy(hips.quaternion).invert(); legIK(S.L, FL); legIK(S.R, FR);
    S.L.arm.position.y = S.R.arm.position.y = SHY - CH + F[38]; const ao = s * 0.12;
    solve(S.L.arm, S.L.fore, UA, FA, F[12] + ao, F[13], F[14], F[15], F[16], F[17], -1); solve(S.R.arm, S.R.fore, UA, FA, F[18] - ao, F[19], F[20], F[21], F[22], F[23], -1);
    S.L.hand.rotation.set(F[24], 0, F[25]); S.R.hand.rotation.set(F[26], 0, F[27]);

    // Gerakan susulan: beg, topi, ekor selendang
    const hv = (hips.position.y - hipPrev) / max(dt, 1e-3); hipPrev = hips.position.y; packV += (-(packY) * 420 - packV * 16 - cl(hv, -2, 2) * 26) * dt; packY = cl(packY + packV * dt, -0.03, 0.03);
    const lift = cl(-vy / 12) * W[3]; pack.position.y = 1.16 - CH + packY * 0.7 + lift * 0.02; pack.rotation.x = packY * 1.6 - lift * 0.1; pack.rotation.z = -F[8] * 0.35 - F[5] * 0.5;
    hatY = damp(hatY, lift * 0.045 + max(0, -sq) * 0.06, 12, dt); hat.position.y = 0.2 + hatY;
    const wind = cl((id === 1 || id === 2 || id === 3 ? sp : 0) / 7.2), lean = F[3] + F[6], up = cl(-vy / 9) * (W[3] + W[2]), dn = cl(vy / 9) * (W[2] + W[3]);
    for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) {
      const rest = i === 0 ? 0.05 + k * 0.03 : i === 1 ? -0.12 : i === 2 ? -0.98 : -0.42, wv = sin(T * (3 + 11 * wind) - i * 1.1 + k * 1.9), fl = (i === 0 ? -0.06 : -0.09) + lean * (i === 0 ? 0.6 : 0) + wv * (0.1 + i * 0.07);
      let g = lerp(rest + wv * 0.015, fl, Math.pow(wind, 0.8) * 0.94) + up * (i === 0 ? 0.75 : 0.22) - dn * 0.12 * (i > 1 ? 1 : 0); tv[k][i] += ((g - ta[k][i]) * (120 - i * 18) - tv[k][i] * (13 - i)) * dt; ta[k][i] += tv[k][i] * dt; if (i < 2) ta[k][i] = max(ta[k][i], rest - 0.05);
      const b = S[k ? 'R' : 'L'].tail[i]; b.rotation.set(ta[k][i], i === 0 ? (k ? 0.2 : -0.12) + wv * 0.05 * wind : wv * 0.05 * wind, (k ? 1 : -1) * 0.05 * i * wind);
    }
  }
  function play(name) { shot = name; shotT = 0; shotD = name === 'cheer' ? 1.5 : name === 'pickup' ? 0.85 : 0.75; }
  function setOpacity(a) { const t = a < 0.995; if (mat.transparent !== t) { mat.transparent = t; mat.needsUpdate = true; } mat.opacity = a; body.visible = a > 0.02; body.castShadow = a > 0.4; }
  update(1 / 60, { state: 'idle', speed: 0, vy: 0, landed: 0, carrying: false });
  return { object, handR, carryAnchor, update, play, setOpacity };
}
