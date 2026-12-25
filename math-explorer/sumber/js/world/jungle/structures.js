// Mercu tanda Mystery Jungle: kem, jambatan, menara, cendawan gergasi, gua, puncak tebing dan kuil.
// Semua jirim statik dibina terus sebagai segi tiga berwarna, satu mesh bagi setiap kawasan.
import * as THREE from 'three';
import { vtoon } from '../../core/mats.js';
import { rng, clamp, noise2 } from '../../core/util.js';
import * as L from './layout.js';

const hex = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const C = Object.fromEntries(Object.entries({
  s1: 0x97a39a, s2: 0xb5ab8f, s3: 0x7d8c86, s4: 0xa89f86, s5: 0x8b9a8a, dark: 0x4d5b58, deep: 0x2c3a3b, trim: 0xcdbb92, trimDk: 0x8d7f5f,
  moss: 0x6fa03c, mossDk: 0x4b8038, lime: 0x8cc63f, leaf: 0x3f9b46, leafDk: 0x1f6b45, bark: 0x7a4e2d, barkDk: 0x573620, root: 0xa08f72,
  wood: 0xb0713a, woodLt: 0xd39a55, woodDk: 0x7b4a26, rope: 0xd8b878, gold: 0xffc83d, goldDk: 0xc98412, coral: 0xf0603f, cream: 0xfff1d0, bone: 0xf3e4bf,
  canvas: 0xf0dcae, canvasDk: 0xc9a96c, river: 0x2bb3c0, orchid: 0xd9549b, ink: 0x1d2b2a, cave1: 0x4a6266, cave2: 0x3a5157, cave3: 0x5b6f6c, capR: 0xe2573a, capR2: 0xf58a4b, capU: 0xf6dfb0, stem: 0xf2e3c2, stemDk: 0xc8ab7c, iron: 0x3c4648,
}).map(([k, v]) => [k, hex(v)]));
const STONES = [C.s1, C.s2, C.s3, C.s4, C.s5];

// ---------- Pembina geometri ----------
class Build {
  constructor(seed) { this.p = []; this.n = []; this.c = []; this.r = rng(seed); this.m = new THREE.Matrix4(); this.a = new THREE.Vector3(); this.st = []; }
  push(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) { this.st.push(this.m.clone()); this.m.multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z)); return this; }
  pop() { this.m = this.st.pop(); return this; }
  w(v) { this.a.set(v[0], v[1], v[2]).applyMatrix4(this.m); return [this.a.x, this.a.y, this.a.z]; }
  // Titik sudah dalam ruang dunia; warna satu atau tiga; normal pilihan.
  raw(a, b, c, ca, cb = ca, cc = ca, na, nb, nc) {
    if (!na) { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = Math.hypot(x, y, z); if (l < 1e-9) return; na = nb = nc = [x / l, y / l, z / l]; }
    this.p.push(...a, ...b, ...c); this.n.push(...na, ...nb, ...nc); this.c.push(...ca, ...cb, ...cc);
  }
  tri(a, b, c, ca, cb, cc) { this.raw(this.w(a), this.w(b), this.w(c), ca, cb, cc); }
  quad(a, b, c, d, ca, cb = ca, cc = ca, cd = ca) { this.tri(a, b, c, ca, cb, cc); this.tri(a, c, d, ca, cc, cd); }
  // Bongkah bertepi serong dengan bucu tidak sekata. o: ry rx rz b j moss tx tz (tirus atas) plain
  block(x, y, z, w, h, d, col, o = {}) {
    const r = this.r, b = Math.min(w, h, d) < 0.27 && !(o.b > 0.1) ? 0 : Math.min(o.b ?? 0.09, w * 0.4, h * 0.4, d * 0.4), j = o.j ?? 0.05, moss = o.moss ?? 0, H = [w / 2, h / 2, d / 2];
    this.push(x, y, z, o.ry || 0, o.rx || 0, o.rz || 0);
    const base = mul(col, 0.92 + r() * 0.16), cor = [], V = {};
    for (let i = 0; i < 8; i++) { const s = [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1], top = s[1] > 0; cor.push({ s, o: [(r() - 0.5) * 2 * j, (r() - 0.5) * 2 * j * (o.flat ? 0 : 1), (r() - 0.5) * 2 * j], tx: top ? o.tx ?? 1 : 1, tz: top ? o.tz ?? 1 : 1 }); }
    const at = (i, ax) => { const k = i * 3 + ax; if (!V[k]) { const q = cor[i], e = [0, 1, 2].map((t) => q.s[t] * (H[t] - (t === ax ? 0 : b)) + q.o[t]); e[0] *= q.tx; e[2] *= q.tz; V[k] = e; } return V[k]; };
    const mc = moss ? mix(C.moss, C.mossDk, r()) : null, up = r() < moss;
    const face = (vs, n, edge) => { // n: arah kasar untuk susunan bucu
      const p = vs.map((v) => this.w(v)), nm = [0, 1, 2]; const ux = p[1].map((v, i) => v - p[0][i]), vx = p[2].map((v, i) => v - p[0][i]);
      nm[0] = ux[1] * vx[2] - ux[2] * vx[1]; nm[1] = ux[2] * vx[0] - ux[0] * vx[2]; nm[2] = ux[0] * vx[1] - ux[1] * vx[0];
      const q = this.a.set(n[0], n[1], n[2]).transformDirection(this.m); if (nm[0] * q.x + nm[1] * q.y + nm[2] * q.z < 0) { p.reverse(); vs = vs.slice().reverse(); }
      const cs = vs.map((v) => { let c = mul(base, (edge ? 1.13 : 1) * (0.74 + 0.28 * clamp((v[1] + H[1]) / h, 0, 1))); if (up && q.y > 0.35) c = mix(mc, c, o.flat ? 0.5 + r() * 0.3 : q.y > 0.8 ? 0 : 0.3); return c; });
      this.raw(p[0], p[1], p[2], cs[0], cs[1], cs[2]); if (p[3]) this.raw(p[0], p[2], p[3], cs[0], cs[2], cs[3]);
    };
    if (o.w) { // bongkah dinding: serong pada muka hadapan (w=2) atau kedua-dua muka (w=1) sahaja
      const pt = (i, ins) => { const q = cor[i]; return [(q.s[0] * (H[0] - ins) + q.o[0]) * q.tx, q.s[1] * (H[1] - ins) + q.o[1], (q.s[2] * (H[2] - (ins ? 0 : b)) + q.o[2]) * q.tz]; };
      for (const s of o.w === 2 ? [1] : [1, -1]) { const e = s > 0 ? 4 : 0, I = [e, e + 1, e + 3, e + 2], N = [[0, -1, s], [1, 0, s], [0, 1, s], [-1, 0, s]]; face(I.map((i) => pt(i, b)), [0, 0, s]); for (let k = 0; k < 4; k++) face([pt(I[k], 0), pt(I[(k + 1) % 4], 0), pt(I[(k + 1) % 4], b), pt(I[k], b)], N[k], true); }
      face([2, 3, 7, 6].map((i) => pt(i, 0)), [0, 1, 0]); if (!o.noBottom) face([0, 1, 5, 4].map((i) => pt(i, 0)), [0, -1, 0]); face([0, 2, 6, 4].map((i) => pt(i, 0)), [-1, 0, 0]); face([1, 3, 7, 5].map((i) => pt(i, 0)), [1, 0, 0]); this.pop(); return;
    }
    for (let ax = 0; ax < 3; ax++) for (const s of [-1, 1]) {
      if (o.noBottom && ax === 1 && s < 0) continue;
      const A = (ax + 1) % 3, D = (ax + 2) % 3, id = (a, d) => { const t = [0, 0, 0]; t[ax] = s; t[A] = a; t[D] = d; return (t[0] > 0 ? 1 : 0) + (t[1] > 0 ? 2 : 0) + (t[2] > 0 ? 4 : 0); }, n = [0, 0, 0]; n[ax] = s;
      face([at(id(-1, -1), ax), at(id(1, -1), ax), at(id(1, 1), ax), at(id(-1, 1), ax)], n);
    }
    if (b > 0.001) {
      for (let ax = 0; ax < 3; ax++) for (const a of [-1, 1]) for (const d of [-1, 1]) {
        const A = (ax + 1) % 3, D = (ax + 2) % 3, id = (e) => { const t = [0, 0, 0]; t[ax] = e; t[A] = a; t[D] = d; return (t[0] > 0 ? 1 : 0) + (t[1] > 0 ? 2 : 0) + (t[2] > 0 ? 4 : 0); }, n = [0, 0, 0]; n[A] = a; n[D] = d;
        if (o.noBottom && n[1] < 0) continue;
        face([at(id(-1), A), at(id(1), A), at(id(1), D), at(id(-1), D)], n, true);
      }
      for (let i = 0; i < 8; i++) if (!(o.noBottom && cor[i].s[1] < 0)) face([at(i, 0), at(i, 1), at(i, 2)], cor[i].s, true);
    }
    this.pop();
  }
  stone(x, y, z, w, h, d, o = {}) { this.block(x, y, z, w, h, d, o.col || this.r.pick(STONES), { b: 0.1, j: 0.05, moss: 0.35, ...o }); }
  // Batu bulat / gumpalan daun daripada ikosahedron terherot.
  blob(x, y, z, rx, ry, rz, col, o = {}) {
    const g = new THREE.IcosahedronGeometry(1, o.d ?? 1), p = g.attributes.position, s = this.r() * 90, j = o.j ?? 0.22, V = [], base = mul(col, 0.93 + this.r() * 0.14); this.push(x, y, z, o.ry ?? this.r() * 6, o.rx || 0, o.rz || 0);
    for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i), k = 1 + j * noise2(a * 1.7 + s + b * 2.1, c * 1.7 - s + b); V.push([a * rx * k, b * ry * k, c * rz * k]); }
    for (let i = 0; i < V.length; i += 3) {
      const A = this.w(V[i]), B = this.w(V[i + 1]), D = this.w(V[i + 2]), f = (v) => mul(base, 0.72 + 0.34 * clamp(v[1] / ry * 0.5 + 0.5, 0, 1)); let ca = f(V[i]), cb = f(V[i + 1]), cd = f(V[i + 2]);
      const my = (V[i][1] + V[i + 1][1] + V[i + 2][1]) / 3 / ry; if (o.moss && my > 0.62 - o.moss * 0.3) ca = cb = cd = mul(C.moss, 0.9 + this.r() * 0.2);
      if (o.smooth) { const n = (v) => { const q = new THREE.Vector3(v[0] / rx / rx, v[1] / ry / ry, v[2] / rz / rz).transformDirection(this.m); return [q.x, q.y, q.z]; }; this.raw(A, B, D, ca, cb, cd, n(V[i]), n(V[i + 1]), n(V[i + 2])); } else this.raw(A, B, D, ca, cb, cd);
    }
    this.pop(); g.dispose();
  }
  // Permukaan putaran: prof = [[r,y,warna],...] dari bawah ke atas. wob = ketidaksekataan jejari.
  lathe(x, y, z, prof, seg = 12, o = {}) {
    const s = this.r() * 50, wob = o.wob || 0, P = prof.map(([r, h, c], k) => Array.from({ length: seg }, (_, i) => { const a = (i + (o.twist || 0) * k) / seg * Math.PI * 2, q = r * (1 + wob * noise2(Math.cos(a) * 1.8 + s, Math.sin(a) * 1.8 + h * 0.5)); return { v: this.w([x + Math.sin(a) * q + (o.lean ? o.lean(h)[0] : 0), y + h, z + Math.cos(a) * q + (o.lean ? o.lean(h)[1] : 0)]), c: o.stripe && i % 2 ? mul(c, o.stripe) : c }; }));
    const norm = (k, i) => { const u = P[Math.min(P.length - 1, k + 1)][i].v, d = P[Math.max(0, k - 1)][i].v, l = P[k][(i + 1) % seg].v, m = P[k][(i + seg - 1) % seg].v, a = [l[0] - m[0], l[1] - m[1], l[2] - m[2]], b = [u[0] - d[0], u[1] - d[1], u[2] - d[2]], n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], q = Math.hypot(...n); return q < 1e-6 ? [0, k ? 1 : -1, 0] : n.map((v) => v / q); };
    const N = o.smooth ? P.map((ring, k) => ring.map((_, i) => norm(k, i))) : null;
    for (let k = 0; k < P.length - 1; k++) for (let i = 0; i < seg; i++) {
      const e = (i + 1) % seg, a = P[k][i], b = P[k][e], c = P[k + 1][e], d = P[k + 1][i];
      if (prof[k][0] > 1e-3) this.raw(a.v, b.v, c.v, a.c, o.stripe ? a.c : b.c, o.stripe ? d.c : c.c, N && N[k][i], N && N[k][e], N && N[k + 1][e]);
      if (prof[k + 1][0] > 1e-3) this.raw(a.v, c.v, d.v, a.c, o.stripe ? d.c : c.c, d.c, N && N[k][i], N && N[k + 1][e], N && N[k + 1][i]);
    }
  }
  tube(pts, r0, r1, col, sides = 5, col2 = col) {
    const V = pts.map((p) => new THREE.Vector3(...p)), rings = []; const t = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3();
    V.forEach((p, k) => {
      t.subVectors(V[Math.min(V.length - 1, k + 1)], V[Math.max(0, k - 1)]).normalize(); u.set(Math.abs(t.y) > 0.8 ? 1 : 0, Math.abs(t.y) > 0.8 ? 0 : 1, 0.01).cross(t).normalize(); v.crossVectors(t, u); const f = k / (V.length - 1), r = r0 + (r1 - r0) * f;
      rings.push({ c: mix(col, col2, f), q: Array.from({ length: sides }, (_, i) => { const a = i / sides * Math.PI * 2, cu = Math.cos(a) * r, sv = Math.sin(a) * r; return { v: this.w([p.x + u.x * cu + v.x * sv, p.y + u.y * cu + v.y * sv, p.z + u.z * cu + v.z * sv]), n: new THREE.Vector3(u.x * cu + v.x * sv, u.y * cu + v.y * sv, u.z * cu + v.z * sv).transformDirection(this.m).toArray() }; }) });
    });
    for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < sides; i++) { const e = (i + 1) % sides, A = rings[k], B = rings[k + 1]; this.raw(A.q[i].v, A.q[e].v, B.q[e].v, A.c, A.c, B.c, A.q[i].n, A.q[e].n, B.q[e].n); this.raw(A.q[i].v, B.q[e].v, B.q[i].v, A.c, B.c, B.c, A.q[i].n, B.q[e].n, B.q[i].n); }
  }
  cone(x, y, z, r, h, col, seg = 6, tip = 0) { this.lathe(x, y, z, h > 0 ? [[r, 0, mul(col, 0.8)], [r * 0.62, h * 0.55, col], [tip, h, col]] : [[tip, h, col], [r * 0.62, h * 0.55, col], [r, 0, mul(col, 0.85)]], seg, { smooth: true }); }
  leaf(x, y, z, yaw, s, col, tilt = 0.5, roll = 0) { // daun lipat menghadap arah yaw, hujung ke bawah
    this.push(x, y, z, yaw, -tilt, roll); const a = [0, 0.1 * s, 0], b = [0, -s, 0.05 * s], l = [-0.42 * s, -0.4 * s, 0.02], q = [0.42 * s, -0.4 * s, 0.02], d = mul(col, 0.78);
    a[2] = b[2] = 0.12 * s; this.tri(a, l, b, col, d, d); this.tri(a, b, q, mul(col, 1.1), col, col); this.pop();
  }
  // Sulur berjuntai di muka dinding yang menghadap yaw.
  vine(x, y, z, yaw, len, o = {}) {
    const r = this.r, sx = Math.cos(yaw), sz = -Math.sin(yaw), nx = Math.sin(yaw), nz = Math.cos(yaw), n = Math.max(3, Math.round(len / 0.9)), ph = r() * 6, off = (t) => Math.sin(t * 4 + ph) * 0.13 * (o.sway ?? 1), pts = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [x + sx * off(t) + nx * 0.05, y - len * t, z + sz * off(t) + nz * 0.05]; });
    this.tube(pts, 0.045, 0.02, C.leafDk, 3); const k = Math.round(len * (o.dens ?? 6.5)), S = o.size ?? 0.36;
    for (let i = 0; i < k; i++) { const t = (i + r() * 0.6) / k, side = i % 2 ? 1 : -1, e = off(t) + side * (0.04 + r() * 0.26 * (1.2 - t)); this.leaf(x + sx * e + nx * 0.09, y - len * t, z + sz * e + nz * 0.09, yaw + side * 0.35, S * (1.15 - t * 0.5) * (0.8 + r() * 0.4), r.pick([C.leaf, C.lime, C.leaf, C.mossDk]), 0.35 + r() * 0.3, side * 0.5); }
  }
  mesh(name, o = {}) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.computeBoundingSphere();
    const m = new THREE.Mesh(g, o.mat || vtoon()); m.name = name; m.castShadow = o.cast ?? true; m.receiveShadow = o.receive ?? true; m.matrixAutoUpdate = false; m.updateMatrix(); return m;
  }
}
const box = (x, z, hx, hz, y0, y1, rot = 0) => ({ type: 'box', x, z, hx, hz, rot, y0, y1 });
const cyl = (x, z, r, y0, y1) => ({ type: 'cyl', x, z, r, y0, y1 });
const G = L.heightAt;

// Kekisi akar berdaun: bahasa visual yang sama untuk semua dinding boleh panjat (muka tempatan z=0, menghadap +z).
function climbWall(b, half, h) {
  const r = b.r; b.push();
  for (let i = 0; i < 5; i++) { const x = -half + 0.12 + i * (half * 2 - 0.24) / 4, ph = r() * 6; b.tube(Array.from({ length: 8 }, (_, k) => [x + Math.sin(k * 1.3 + ph) * 0.1, h * k / 7, 0.07 + 0.03 * Math.sin(k + i)]), 0.085, 0.055, C.bark, 5, C.root); }
  for (let y = 0.45, k = 0; y < h - 0.15; y += 0.56, k++) b.tube([[-half, y + r.range(-0.06, 0.06), 0.08], [-half * 0.4, y - 0.05, 0.14], [half * 0.4, y + 0.04, 0.14], [half, y + r.range(-0.08, 0.08), 0.08]], 0.06, 0.05, C.root, 5, C.rope);
  for (let i = 0; i < h * 13; i++) { const y = r.range(0.2, h + 0.05), e = r() < 0.72 ? (r() < 0.5 ? -1 : 1) * r.range(half * 0.7, half * 1.2) : r.range(-half, half); b.leaf(e, y, 0.13, r.range(-0.5, 0.5), r.range(0.26, 0.44), r.pick([C.leaf, C.lime, C.lime, C.leafDk]), r.range(0.3, 0.7), r.range(-0.6, 0.6)); }
  for (let i = 0; i < 7; i++) { const s = i % 2 ? 1 : -1, y = h * (i + 0.6) / 7.2; b.push(s * half * r.range(0.85, 1.1), y, 0.2); for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; b.tri([0, 0, 0.05], [Math.cos(a - 0.5) * 0.16, Math.sin(a - 0.5) * 0.16, 0.1], [Math.cos(a + 0.5) * 0.16, Math.sin(a + 0.5) * 0.16, 0.1], C.gold, i % 3 ? C.orchid : C.coral, i % 3 ? C.orchid : C.coral); } b.pop(); }
  b.pop();
}
// Dinding bongkah di sepanjang garis tempatan x (0..len), berpusat pada z=0.
function courses(b, len, h, t, o = {}) {
  const r = b.r, n = Math.round(h / (o.ch || 1.1)), ch = h / n;
  for (let c = 0; c < n; c++) for (let x = c % 2 ? -0.35 : 0; x < len - 0.3;) {
    let w = r.range(1.5, 2.6); if (len - x - w < 0.9) w = len - x; const x0 = Math.max(0, x), x1 = Math.min(len, x + w); x += w;
    const mid = (x0 + x1) / 2, cut = o.ruin ? h - o.ruin(mid / len) : h; if ((c + 0.75) * ch > cut) continue;
    const band = o.band === c; if (!band && r() < 0.2) { const k = r.range(0.4, 0.6); for (const [q, e] of [[k / 2, k], [(1 + k) / 2, 1 - k]]) b.stone(mid, (c + q) * ch, r.range(-0.07, 0.07), x1 - x0 - 0.03, ch * e - 0.03, t * r.range(0.96, 1.08), { moss: 0.3, w: 1, b: 0.09 }); continue; } b.stone(mid, (c + 0.5) * ch, r.range(-0.05, 0.05), x1 - x0 - 0.03, ch - 0.03, t * (band ? 1.14 : r.range(0.94, 1.05)), { col: band ? r.pick([C.trim, C.s2]) : undefined, moss: (c + 1.8) * ch > cut ? 0.85 : 0.12, j: 0.045, w: 1, b: 0.12 });
    if (band) for (const s of [1, -1]) b.block(mid, (c + 0.5) * ch, s * t * 0.57, 0.42, 0.42, 0.12, r() < 0.5 ? C.dark : C.trimDk, { rz: Math.PI / 4, b: 0.05, j: 0.01 });
  }
}
function rubble(b, x, z, n, spread, s = 0.5) { for (let i = 0; i < n; i++) { const a = b.r() * 6.283, d = Math.sqrt(b.r()) * spread, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, k = s * b.r.range(0.5, 1); b.stone(px, G(px, pz) + k * 0.2, pz, k * 1.3, k * 0.75, k, { ry: b.r() * 3, rx: b.r.range(-0.2, 0.2), rz: b.r.range(-0.2, 0.2), moss: 0.5, b: 0.07 }); } }

function fern(b, x, y, z, s) { const n = 7, a0 = b.r() * 6; for (let i = 0; i < n; i++) { const a = a0 + i / n * 6.283, c = b.r.pick([C.leaf, C.lime, C.leafDk]), k = s * b.r.range(0.75, 1.15), sx = Math.sin(a), cx = Math.cos(a), P = (d, h, w) => [x + sx * d * k + cx * w * k, y + h * k, z + cx * d * k - sx * w * k], m = P(0.5, 0.62, 0), e = P(1.0, 0.36, 0), o = P(0, 0, 0), l = P(0.5, 0.5, 0.17), q = P(0.5, 0.5, -0.17), d = mul(c, 0.7); for (const [u, v] of [[l, 1], [q, 0]]) if (v) { b.tri(o, u, m, d, c, c); b.tri(m, u, e, c); } else { b.tri(o, m, u, d, c, c); b.tri(m, e, u, c); } } }
// ---------- Kem ----------
function camp(b, col) {
  const T = L.CAMP.tent, F = L.CAMP.fire, K = L.CAMP.crates, r = b.r, y = G(T.x, T.z);
  b.push(T.x, y, T.z, T.yaw);
  const W = 1.55, H = 2.15, Z = 1.75, seg = 6, sag = (k) => Math.sin(k * Math.PI) * 0.12;
  for (const s of [-1, 1]) for (let i = 0; i < seg; i++) { // kanvas berjalur, sedikit melendut
    const z0 = -Z + 2 * Z * i / seg, z1 = -Z + 2 * Z * (i + 1) / seg, c = i === 1 || i === 4 ? C.coral : C.canvas, d = mul(c, 0.8), P = (k, z) => [s * (W * k + 0.04), H * (1 - k) - sag(k) - sag((z + Z) / (2 * Z)) * 0.7 * (1 - k * 0.6), z];
    for (let k = 0; k < 3; k++) { const a = P(k / 3, z0), e = P(k / 3, z1), f = P((k + 1) / 3, z1), g = P((k + 1) / 3, z0); if (s > 0) { b.quad(a, e, f, g, c, c, d, d); b.quad(g, f, e, a, C.canvasDk); } else { b.quad(g, f, e, a, d, d, c, c); b.quad(a, e, f, g, C.canvasDk); } }
  }
  b.tri([-W, 0, -Z + 0.05], [0, H - 0.1, -Z + 0.05], [W, 0, -Z + 0.05], C.canvasDk); b.tri([W, 0, -Z + 0.05], [0, H - 0.1, -Z + 0.05], [-W, 0, -Z + 0.05], C.canvas);
  for (const s of [-1, 1]) { b.quad([s * W, 0, Z], [s * 0.08, H - 0.15, Z], [s * 0.75, 1.0, Z + 0.32], [s * 1.0, 0, Z + 0.3], C.canvas); b.quad([s * 1.0, 0, Z + 0.3], [s * 0.75, 1.0, Z + 0.32], [s * 0.08, H - 0.15, Z], [s * W, 0, Z], C.canvasDk); b.block(s * 0.8, 0.98, Z + 0.3, 0.3, 0.09, 0.09, C.coral, { rz: s * 0.6 }); }
  b.tube([[0, H + 0.02, -Z - 0.25], [0, H - 0.09, 0], [0, H + 0.02, Z + 0.3]], 0.055, 0.055, C.woodDk);
  for (const z of [-Z - 0.08, Z + 0.1]) for (const s of [-1, 1]) b.tube([[s * W * 0.9, 0, z], [-s * 0.14, H + 0.3, z]], 0.06, 0.045, C.wood);
  for (const s of [-1, 1]) for (const z of [-1.3, 0, 1.3]) { b.tube([[s * W, 0.3, z], [s * (W + 0.65), 0.04, z * 1.15]], 0.018, 0.018, C.rope, 3); b.block(s * (W + 0.68), 0.09, z * 1.15, 0.09, 0.3, 0.09, C.woodDk, { rz: -s * 0.4, b: 0.02 }); }
  b.block(0, 0.05, 0.1, 2.3, 0.08, 3.1, C.river, { b: 0.03, j: 0.03 }); b.block(-0.45, 0.16, 0.1, 0.85, 0.16, 2.2, C.coral, { b: 0.06 }); b.block(-0.45, 0.28, -0.8, 0.65, 0.18, 0.4, C.cream, { b: 0.07 });
  b.push(0.65, 0.27, 1.2, 0, 0, Math.PI / 2); b.lathe(0, -0.38, 0, [[0, 0, C.leafDk], [0.2, 0, C.lime], [0.2, 0.76, C.leaf], [0, 0.76, C.leafDk]], 9); b.pop();
  b.pop(); col.push(box(T.x, T.z, 1.5, 1.8, y - 1, y + 2.2, T.yaw));
  // unggun api, tungku dan periuk
  const fy = G(F.x, F.z); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; b.blob(F.x + Math.cos(a) * 0.62, fy + 0.09, F.z + Math.sin(a) * 0.62, 0.2, 0.17, 0.18, r.pick([C.s3, C.s1, C.dark]), { d: 0, j: 0.3 }); }
  b.lathe(F.x, fy, F.z, [[0.5, 0.02, C.ink], [0.2, 0.09, C.deep], [0, 0.1, C.deep]], 8);
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + 0.3; b.tube([[F.x + Math.cos(a) * 0.48, fy + 0.07, F.z + Math.sin(a) * 0.48], [F.x - Math.cos(a) * 0.05, fy + 0.42, F.z - Math.sin(a) * 0.05]], 0.075, 0.055, C.woodDk, 5, C.ink); }
  for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + 0.9; b.tube([[F.x + Math.cos(a) * 0.95, fy, F.z + Math.sin(a) * 0.95], [F.x - Math.cos(a) * 0.1, fy + 1.75, F.z - Math.sin(a) * 0.1]], 0.045, 0.035, C.wood); }
  b.tube([[F.x, fy + 1.6, F.z], [F.x, fy + 1.24, F.z]], 0.015, 0.015, C.iron, 3);
  b.lathe(F.x, fy + 0.9, F.z, [[0, 0, C.ink], [0.17, 0.02, C.ink], [0.25, 0.14, C.iron], [0.24, 0.3, C.iron], [0.28, 0.34, C.s3], [0.21, 0.34, C.ink], [0, 0.28, C.capR2]], 10, { smooth: true });
  col.push(cyl(F.x, F.z, 0.72, fy - 0.5, fy + 0.9));
  for (const [x, z, ry] of [[-1.75, 50.1, 0.25], [2.6, 51.9, -0.7]]) { // balak tempat duduk
    const g = G(x, z); b.push(x, g + 0.24, z, ry, Math.PI / 2); b.lathe(0, -0.75, 0, [[0, 0, C.woodLt], [0.2, 0, C.woodLt], [0.26, 0.02, C.barkDk], [0.27, 0.75, C.bark], [0.25, 1.48, C.barkDk], [0.2, 1.5, C.woodLt], [0, 1.5, C.woodLt]], 9, { wob: 0.12 }); b.pop(); b.blob(x + 0.1, g + 0.46, z + 0.3, 0.2, 0.07, 0.24, C.moss, { d: 0 });
    col.push(box(x, z, 0.26, 0.75, g - 0.5, g + 0.5, ry));
  }
  // peti, tong, tanglung
  const crate = (x, z, s, ry, y0) => { b.block(x, y0 + s / 2, z, s * 0.93, s * 0.93, s * 0.93, C.wood, { ry, b: 0.02, j: 0 }); b.push(x, y0 + s / 2, z, ry); const h = s / 2; for (let f = 0; f < 4; f++) { b.push(0, 0, 0, f * Math.PI / 2); for (const e of [-1, 1]) { b.block(0, e * (h - 0.07), h - 0.03, s, 0.14, 0.07, C.woodLt, { b: 0.02, j: 0.005 }); b.block(e * (h - 0.07), 0, h - 0.03, 0.14, s - 0.28, 0.07, C.woodLt, { b: 0.02, j: 0.005 }); } b.block(0, 0, h - 0.03, 0.12, s * 1.05, 0.05, C.woodDk, { rz: Math.PI / 4, b: 0.01, j: 0 }); b.pop(); } for (let i = -1; i < 2; i++) b.block(i * s * 0.31, h - 0.01, 0, s * 0.29, 0.05, s * 0.96, i ? C.woodLt : C.wood, { b: 0.015, j: 0.005 }); b.pop(); col.push(box(x, z, s / 2, s / 2, y0 - 0.5, y0 + s, ry)); };
  const ky = G(K.x, K.z); crate(K.x, K.z, 1.05, 0.25, ky); crate(K.x + 1.15, K.z - 0.35, 0.8, -0.2, ky); crate(K.x + 0.05, K.z + 0.05, 0.7, 0.75, ky + 1.05);
  b.lathe(K.x - 0.2, ky, K.z + 1.2, [[0.33, 0, C.woodDk], [0.37, 0.12, C.iron], [0.38, 0.2, C.wood], [0.43, 0.5, C.wood], [0.38, 0.8, C.wood], [0.37, 0.88, C.iron], [0.33, 1, C.woodDk], [0.27, 1, C.woodDk], [0.26, 0.93, C.woodLt], [0, 0.93, C.woodLt]], 12, { stripe: 0.86 }); col.push(cyl(K.x - 0.2, K.z + 1.2, 0.42, ky - 0.5, ky + 1));
  b.push(K.x + 1.15, ky + 0.82, K.z - 0.35); b.lathe(0, 0, 0, [[0.15, 0, C.iron], [0.15, 0.06, C.iron], [0.11, 0.08, C.gold], [0.13, 0.2, C.cream], [0.1, 0.32, C.gold], [0.16, 0.34, C.iron], [0.05, 0.44, C.iron], [0, 0.45, C.iron]], 8); b.tube([[-0.12, 0.36, 0], [-0.1, 0.55, 0], [0.1, 0.55, 0], [0.12, 0.36, 0]], 0.014, 0.014, C.goldDk, 3); b.pop();
  // tiang bendera
  const px = FLAG_CAMP[0], pz = FLAG_CAMP[1], py = G(px, pz); b.tube([[px, py - 0.2, pz], [px + 0.03, py + 2.2, pz], [px, py + 4.5, pz]], 0.085, 0.05, C.woodDk, 6, C.woodLt); b.blob(px, py + 4.56, pz, 0.11, 0.11, 0.11, C.gold, { j: 0, smooth: true }); for (let i = 0; i < 5; i++) b.blob(px + Math.cos(i * 1.26) * 0.25, py + 0.08, pz + Math.sin(i * 1.26) * 0.25, 0.2, 0.16, 0.18, C.s1, { d: 0 }); col.push(cyl(px, pz, 0.15, py - 0.5, py + 4.5));
}
const FLAG_CAMP = [-8.2, 50.2], FLAG_LOOK = [61.7, -17.9];

// ---------- Jambatan ----------
const BR = L.BRIDGE, HX = BR.width / 2 + 0.15, handY = (z) => BR.deckY + 1.02 - 0.22 * Math.sin(Math.PI * (z - BR.z1) / (BR.z0 - BR.z1));
function bridgeBase(b, col) {
  const dy = BR.deckY;
  for (const [z, s] of [[BR.z0 + 0.25, 1], [BR.z1 - 0.25, -1]]) for (const e of [-1, 1]) {
    const x = e * (HX + 0.2), g = G(x, z); b.block(x, g + 0.95, z, 0.42, 2.9, 0.42, C.woodDk, { tx: 0.86, tz: 0.86, b: 0.07 }); b.block(x, g + 2.52, z, 0.58, 0.24, 0.58, C.woodLt, { b: 0.06 }); b.block(x, g + 2.8, z, 0.34, 0.36, 0.34, C.gold, { tx: 0.3, tz: 0.3, b: 0.04 });
    for (const y of [0.98, 1.08, 1.18, 1.9]) b.lathe(x, g + y, z, [[0.27, 0, C.rope], [0.31, 0.05, C.rope], [0.27, 0.1, C.trimDk]], 8);
    b.block(x, g + 1.55, z + s * 0.2, 0.22, 0.34, 0.08, C.coral, { b: 0.03 }); // tanda cat
    for (let i = 0; i < 3; i++) b.stone(x + b.r.range(-0.4, 0.4), g + 0.08, z + b.r.range(-0.35, 0.35), 0.5, 0.35, 0.45, { ry: b.r() * 3, moss: 0.6 });
    b.tube([[x, g + 1.1, z + s * 0.2], [x + e * 0.35, g + 0.04, z + s * 1.7]], 0.04, 0.04, C.rope, 4); b.block(x + e * 0.35, g + 0.1, z + s * 1.75, 0.12, 0.45, 0.12, C.woodDk, { rx: s * 0.4, b: 0.03 });
    col.push(cyl(x, z, 0.24, g - 1, g + 2.9));
  }
  for (const e of [-1, 1]) { // tali utama merentang sepanjang masa
    const line = (f, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const z = BR.z0 + 0.25 + (BR.z1 - BR.z0 - 0.5) * i / n; return [e * (HX + 0.02), f(z), z]; }); b.tube(line(handY), 0.055, 0.055, C.rope, 5); b.tube(line((z) => handY(z) - 0.48), 0.032, 0.032, C.trimDk, 4); b.tube(line((z) => dy - 0.3 - 0.1 * Math.sin(Math.PI * (z + 7) / 18)), 0.06, 0.06, C.rope, 5);
  }
  for (const z of [8, 5.1, -4.1]) { // cerucuk dalam sungai
    for (const e of [-1, 1]) { const x = e * 1.35, g = G(x, z); b.tube([[x + e * 0.28, g - 0.4, z], [x, dy - 0.32, z]], 0.21, 0.16, C.barkDk, 7, C.bark); b.lathe(x + e * 0.1, -0.98, z, [[0.24, 0, C.mossDk], [0.25, 0.2, C.moss], [0.18, 0.34, C.moss]], 7); }
    b.block(0, dy - 0.42, z, 3.3, 0.22, 0.24, C.woodDk, { b: 0.04 }); if (z !== 8) b.tube([[-1.5, -1.4, z], [1.35, dy - 0.5, z]], 0.075, 0.07, C.wood);
  }
  for (const [z, s] of [[5, -1], [-4, 1]]) for (let i = 0; i < 4; i++) { const x = -1.1 + i * 0.72, l = b.r.range(0.5, 1.15); if (i === 1) continue; b.block(x, dy - 0.3 - l * 0.42, z + s * 0.2, 0.32, l, 0.1, b.r.pick([C.wood, C.woodDk]), { rx: -s * b.r.range(0.1, 0.45), rz: b.r.range(-0.25, 0.25), tx: 0.8, b: 0.02 }); } // papan patah tergantung
  for (const i of [0, 1, 5]) bridgeSlot(b, i, true);
}
function bridgeSlot(b, i, full) {
  const z = BR.slots[i], dy = BR.deckY, l = BR.slotLen, top = full ? dy : dy - 0.05; // slot papan nombor: papan pemain menutup dek kita
  for (const e of [-1, 1]) b.block(e * 1.12, dy - 0.27, z, 0.2, 0.2, l + 0.05, C.woodDk, { b: 0.03, j: 0.01 });
  const n = 5; for (let k = 0; k < n; k++) { const w = l / n; b.block(b.r.range(-0.05, 0.05) * full, top - 0.08, z - l / 2 + w * (k + 0.5), full ? BR.width + b.r.range(0, 0.22) : BR.width - 0.12, 0.16, w - 0.05, b.r.pick([C.wood, C.woodLt, C.wood, mix(C.wood, C.woodLt, 0.5)]), { b: 0.03, j: 0.018, flat: true, ry: full ? b.r.range(-0.018, 0.018) : 0 }); if (full) for (const e of [-1, 1]) b.block(e * 1.12, dy + 0.005, z - l / 2 + w * (k + 0.5), 0.08, 0.03, 0.08, C.iron, { b: 0.01, j: 0 }); }
  for (const e of [-1, 1]) for (const dz of [-l / 2 + 0.12, 0]) { const x = e * (HX + 0.02), zz = z + dz; b.tube([[x, dy - 0.32, zz], [x, handY(zz), zz]], dz ? 0.06 : 0.026, dz ? 0.05 : 0.026, dz ? C.wood : C.rope, dz ? 5 : 3); if (dz) b.lathe(x, handY(zz) - 0.07, zz, [[0.075, 0, C.trimDk], [0.09, 0.07, C.rope], [0.075, 0.14, C.trimDk]], 6); }
}

// ---------- Menara ----------
function tower(b, col) {
  const T = L.TOWER, h = T.half, top = 0.4 + T.h, r = b.r, n = 5, ch = top / n; b.push(T.x, 0, T.z);
  for (let c = 0; c < n; c++) for (let f = 0; f < 4; f++) { b.push(0, 0, 0, f * Math.PI / 2); const cut = c % 2 ? [-h, -0.75, 0.9, h] : [-h, -1.15, 0.45, h]; for (let k = 0; k < 3; k++) { let a = cut[k], e = cut[k + 1]; if (k === (c + f) % 2 * 2) { if (k) e -= 0.7; else a += 0.7; } const t = r.range(1.1, 1.3), out = c === 0 ? 0.1 : 0; b.stone((a + e) / 2, (c + 0.5) * ch - (c === n - 1 ? 0.03 : 0), h - t / 2 + out + r.range(-0.05, 0.03), e - a - 0.02, ch - 0.03, t, { moss: c === n - 1 ? 0.6 : 0.2, w: 2, b: 0.12, col: c === 3 ? r.pick([C.trim, C.s2]) : undefined }); } b.pop(); }
  for (let i = 0; i < 4; i++) for (let c = 0; c < n; c++) { const sx = i & 1 ? 1 : -1, sz = i & 2 ? 1 : -1; b.stone(sx * (h - 0.4), (c + 0.5) * ch - 0.02, sz * (h - 0.4), 0.9 + (c % 2) * 0.12, ch - 0.02, 0.98 - (c % 2) * 0.12, { w: 1, b: 0.12, col: r.pick([C.s3, C.s1, C.s4]), moss: 0.4 }); }
  for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { const s = (h * 2 - 0.3) / 4; b.block(-h + 0.15 + s * (i + 0.5), top - 0.08, -h + 0.15 + s * (k + 0.5), s - 0.04, 0.2, s - 0.04, r.pick(STONES), { b: 0, noBottom: true, j: 0.012, flat: true, moss: 0.22 }); }
  b.block(0, top - 0.2, h - 0.02, 5.1, 0.24, 0.28, C.trim, { b: 0.06 }); for (const s of [-1, 1]) b.block(s * (h - 0.02), top - 0.2, 0, 0.28, 0.24, 5.1, C.trim, { b: 0.06 });
  // sisa benteng di atas: sudut dan belakang sahaja, laluan panjat bersih
  for (const [x, z, w, d, hh] of [[-1.9, -1.9, 1.05, 1.05, 3.2], [-1.95, -0.9, 0.85, 0.95, 2.0], [-1.98, -0.05, 0.75, 0.8, 0.8], [1.95, -1.95, 0.95, 0.95, 1.9], [-0.8, -2.0, 1.2, 0.8, 1.5], [0.6, -2.02, 1.5, 0.75, 0.6], [-1.98, 1.95, 0.8, 0.85, 1.0], [1.98, 1.9, 0.8, 0.9, 0.62], [2.0, 0.5, 0.75, 1.1, 0.5]]) {
    let y = top; const m = Math.max(1, Math.round(hh / 0.7)); for (let k = 0; k < m; k++) { b.stone(x + r.range(-0.03, 0.03), y + hh / m / 2, z, w - k * 0.07, hh / m - 0.01, d - k * 0.07, { ry: r.range(-0.06, 0.06), moss: k === m - 1 ? 0.9 : 0.2 }); y += hh / m; } col.push(box(T.x + x, T.z + z, w / 2, d / 2, top - 0.2, top + hh));
  }
  for (const f of [1, 3]) { b.push(0, 0, 0, f * Math.PI / 2); b.block(0, 3.0, h + 0.02, 1.0, 1.9, 0.2, C.deep, { b: 0.04, j: 0 }); for (const s of [-1, 1]) b.stone(s * 0.68, 2.95, h + 0.06, 0.36, 2.0, 0.34, { col: C.trim, moss: 0 }); b.stone(0, 4.12, h + 0.08, 1.9, 0.42, 0.42, { col: C.trim, moss: 1 }); b.stone(0, 1.88, h + 0.1, 1.8, 0.3, 0.5, { col: C.s2, moss: 1 }); b.vine(0.75, 5.3, h + 0.1, 0, 2.4); b.vine(-1.7, 5.2, h + 0.05, 0, 3.6); b.pop(); }
  b.push(0, 0, 0, Math.PI); eye(b, 0, 3.1, h + 0.06, 0.95); b.vine(-1.6, 5.3, h, 0, 3.2); b.vine(1.8, 5.3, h, 0, 1.9); b.pop();
  b.push(0, 0.3, h + 0.02); climbWall(b, 1.1, top - 0.35); b.pop();
  // pokok kecil berakar di sudut barat laut
  b.push(0, 0.9, 0); b.tube([[-1.9, top + 2.1, -1.9], [-2.1, top + 3.0, -2.0], [-1.7, top + 3.7, -2.2]], 0.17, 0.08, C.root, 6, C.bark); for (const [x, y, z, s] of [[-1.7, 4.1, -2.2, 0.95], [-2.5, 3.8, -2.0, 0.65], [-1.2, 3.8, -2.7, 0.7]]) b.blob(x, top + y, z, s, s * 0.7, s, r.pick([C.leaf, C.lime]), { j: 0.35 }); b.pop();
  for (const [ax, az] of [[-2.45, -1.6], [-1.7, -2.5], [-2.5, -2.1]]) b.tube([[-1.9, top + 3.2, -1.9], [ax, top + 2.4, az], [ax * 1.02, top + 1.0, az * 1.1], [ax * 1.04, top - 0.6, az * 1.04], [ax * 1.08, 1.6, az * 1.05], [ax * 1.25, 0.1, az * 1.2]], 0.12, 0.05, C.root, 5, C.bark);
  b.pop(); col.push(box(T.x, T.z, h, h, -1, top));
  for (const [x, z, s] of [[-37.6, 36.3, 0.95], [-30.6, 32.2, 1.1], [-31, 31.2, 0.7]]) { const g = G(x, z); b.stone(x, g + s * 0.36, z, s * 1.3, s * 0.85, s, { ry: s * 5, moss: 0.9 }); col.push(box(x, z, s * 0.65, s * 0.5, g - 0.5, g + s * 0.78, s * 5)); } rubble(b, -30.4, 33.6, 7, 1.2, 0.5); rubble(b, -37.6, 34.5, 5, 0.9, 0.45);
}
// Lambang Mata Rimba: mata harimau, berulang di menara, pintu gully dan kuil.
function eye(b, x, y, z, s) {
  b.push(x, y, z); const N = 14, up = (t) => Math.sin(Math.PI * t) ** 0.8, ring = (k, zz) => Array.from({ length: N * 2 }, (_, i) => { const t = i < N ? i / N : 2 - i / N, sg = i < N ? 1 : -1; return [(t - 0.5) * 2.3 * s * k, sg * up(t) * 0.62 * s * k, zz]; });
  const A = ring(1.18, 0), B = ring(1.1, 0.16 * s), D = ring(0.9, 0.16 * s), E = ring(0.84, 0.04 * s); for (let i = 0; i < N * 2; i++) { const e = (i + 1) % (N * 2); b.quad(A[e], A[i], B[i], B[e], C.trimDk); b.quad(B[e], B[i], D[i], D[e], C.trim); b.quad(D[e], D[i], E[i], E[e], C.trimDk); b.tri(E[e], E[i], [0, 0, 0.05 * s], C.deep); }
  b.push(0, 0, 0.05 * s, 0, Math.PI / 2); b.lathe(0, 0, 0, [[0.5 * s, 0, C.goldDk], [0.46 * s, 0.13 * s, C.gold], [0.2 * s, 0.22 * s, C.gold], [0, 0.23 * s, C.gold]], 14, { smooth: true }); b.pop();
  b.block(0, 0, 0.24 * s, 0.17 * s, 0.86 * s, 0.1 * s, C.ink, { b: 0.05 * s, j: 0, tx: 0.55 }); b.pop();
}

// ---------- Cendawan gergasi ----------
function mushroom(b, col, x, z, r, h, tone) {
  const g = G(x, z), top = 0.4 + h, ct = clamp(r * 0.5, 0.55, 1.35), R = r + 0.12, sr = r * 0.42, sh = top - ct * 0.8, lx = b.r.range(-0.12, 0.12) * r, lean = (y) => { const t = clamp((y - g) / (top - g), 0, 1); return [lx * Math.sin(t * Math.PI), 0]; };
  b.lathe(x, 0, z, [[sr * 1.7, g - 0.3, C.stemDk], [sr * 1.35, g + 0.12, C.stemDk], [sr * 1.02, g + (sh - g) * 0.35, C.stem], [sr * 0.9, g + (sh - g) * 0.68, C.stem], [sr * 1.05, sh, C.stemDk]], 12, { smooth: true, wob: 0.08, lean });
  if (top - g > 2) { const y = sh - ct * 0.35; b.lathe(x, y - 0.32, z, [[sr * 1.62, -0.05, C.stem], [sr * 1.3, 0.12, C.capU], [sr * 0.95, 0.3, C.stem]], 14, { wob: 0.1, stripe: 0.9 }); b.lathe(x, y - 0.32, z, [[sr * 0.9, 0.05, C.stemDk], [sr * 1.62, -0.05, C.stemDk]], 14, { wob: 0.1 }); }
  const lip = top - ct; b.lathe(x, 0, z, [[sr * 0.9, sh - ct * 0.02, C.stemDk], [R * 0.55, lip + ct * 0.32, C.capU], [R * 0.93, lip + 0.02, C.capU]], 28, { stripe: 0.8 });
  const a = tone[0], c = tone[1]; b.lathe(x, 0, z, [[R * 0.93, lip + 0.02, C.capU], [R * 1.0, lip + ct * 0.1, a], [R * 1.03, lip + ct * 0.36, a], [R * 0.985, lip + ct * 0.68, mix(a, c, 0.35)], [R * 0.88, top - ct * 0.1, mix(a, c, 0.7)], [R * 0.68, top - 0.015, c], [0, top, c]], 24, { smooth: true, wob: 0.02 });
  const spots = Math.round(5 + r * 4.5); for (let i = 0; i < spots; i++) { const t = i / spots * 6.283 + b.r() * 0.5, low = i % 2, d = low ? R * 1.015 : R * b.r.range(0.3, 0.7), s = b.r.range(0.09, 0.15) * (1 + r * 0.55), y = low ? lip + ct * 0.5 : top - 0.035; b.push(x + Math.sin(t) * d, y, z + Math.cos(t) * d, t, low ? Math.PI / 2 : 0); b.lathe(0, 0, 0, low ? [[s, -0.03, C.capU], [s * 0.85, 0.045, C.cream], [0, 0.06, C.cream]] : [[s * 1.3, -0.02, C.capU], [s * 1.15, 0.055, C.cream], [0, 0.065, C.cream]], 9, { wob: 0.16 }); b.pop(); }
  const ch = Math.min(lip + 0.02, top - 0.3); col.push(cyl(x, z, r, ch, top), cyl(x, z, sr * 1.15, g - 1, ch + 0.05)); // topi dan batang berasingan: pemain boleh lalu di bawah topi tinggi
}
function stump(b, col) {
  const S = L.STUMP, r = b.r; mushroom(b, col, S.x, S.z, S.r, S.h, [C.capR, C.capR2]); const T = [[C.gold, hex(0xffde7a)], [C.capR2, hex(0xffb067)], [C.capR, C.capR2]]; S.steps.forEach((s, i) => mushroom(b, col, s.x, s.z, s.r, s.h, T[i]));
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.4; b.tube([[S.x + Math.cos(a) * 0.9, 1.1, S.z + Math.sin(a) * 0.9], [S.x + Math.cos(a) * 1.55, 0.55, S.z + Math.sin(a) * 1.55], [S.x + Math.cos(a + 0.2) * 2.4, 0.22, S.z + Math.sin(a + 0.2) * 2.4]], 0.24, 0.05, C.stemDk, 6, C.stem); }
  for (let i = 0; i < 16; i++) { const a = r() * 6.283, d = r.range(2.2, 3.6), x = S.x + Math.cos(a) * d, z = S.z + Math.sin(a) * d, h = r.range(0.18, 0.5), g = G(x, z); b.lathe(x, g, z, [[h * 0.2, -0.05, C.stemDk], [h * 0.14, h * 0.7, C.stem]], 6); b.lathe(x, g + h * 0.62, z, [[h * 0.14, 0.02, C.capU], [h * 0.46, 0, C.capU], [h * 0.4, h * 0.22, r.pick([C.capR, C.gold, C.capR2])], [0, h * 0.4, C.capR2]], 8); }
}

// ---------- Tebing panjat dan puncak ----------
function cliff(b, col) {
  const c = L.CLIMBS[1], z = c.base[2], r = b.r, fx = c.base[0] + 0.42, top = c.top[1]; // muka batu tegak supaya tangan benar-benar menyentuh sulur
  for (let k = 0; k < 6; k++) { const h = top / 6, y = (k + 0.5) * h; b.block(fx + 1.45 + k * 0.03, y - (k === 5 ? 0.02 : 0), z, 2.9, h + 0.08, 4.3 - k * 0.1, r.pick([C.s3, C.s4, C.s1]), { b: 0.16, j: k === 5 ? 0.03 : 0.08, flat: k === 5, moss: k === 5 ? 1 : 0.4 }); for (const s of [-1, 1]) { const w = 1.6 - k * 0.13; b.stone(fx + 1.0 + k * 0.22, y - 0.12 - r() * 0.3, z + s * (2.5 - k * 0.04), w * 1.5, h + 0.3, w, { b: 0.2, j: 0.16, ry: s * r.range(-0.2, 0.35), moss: 0.8, col: r.pick([C.s3, C.s4, C.s5]) }); } }
  b.push(fx, 0.2, z, -Math.PI / 2); climbWall(b, 1.6, top - 0.25); b.pop(); for (const s of [-1, 1]) { b.vine(fx - 0.05, top - 0.1, z + s * 2.0, -Math.PI / 2, 4.5, { size: 0.42 }); b.vine(fx - 0.02, top - 0.1, z + s * 1.75, -Math.PI / 2, 2.5, { size: 0.42 }); }
  col.push(box(fx + 1.5, z, 1.5, 2.15, -1, top));
  for (const s of [-1, 1]) { const g = G(52.3, z + s * 3.1); b.blob(52.6, g + 0.35, z + s * 3.2, 0.95, 0.75, 0.85, C.s1, { moss: 0.7 }); col.push(cyl(52.6, z + s * 3.2, 0.8, g - 1, g + 0.95)); }
  // dua cerucuk tanda di bibir tebing, mengapit pintu keluar
  for (const s of [-1, 1]) { const px = 56.3, pz = z + s * 2.4, g = G(px, pz); for (let k = 0; k < 4; k++) b.stone(px + r.range(-0.05, 0.05), g + 0.17 + k * 0.32, pz, 0.8 - k * 0.15, 0.32, 0.7 - k * 0.13, { ry: r() * 3, moss: 0.4, b: 0.07 }); b.blob(px, g + 1.45, pz, 0.14, 0.16, 0.14, C.coral, { d: 0, j: 0.1 }); col.push(cyl(px, pz, 0.42, g - 1, g + 1.5)); }
}
function lookout(b, col) {
  const { x, z } = L.LOOKOUT, g = G(x, z), r = b.r; // lantai batu bulat rendah
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283; b.push(x, g, z, a); b.block(0, 0.03, 1.72, 1.06, 0.2, 0.9, r.pick(STONES), { b: 0.05, j: 0.03, flat: true, tx: 0.98, moss: 0.3 }); b.pop(); } b.lathe(x, g, z, [[1.34, -0.05, C.s3], [1.3, 0.13, C.trim], [0, 0.13, C.s2]], 11); col.push(cyl(x, z, 2.12, g - 1, g + 0.13));
  b.push(x, g + 0.12, z); b.stone(0, 0.18, 0, 0.95, 0.36, 0.95, { col: C.s3, moss: 0 }); b.block(0, 0.68, 0, 0.58, 0.72, 0.58, C.s2, { tx: 0.82, tz: 0.82, b: 0.08 }); b.stone(0, 1.1, 0, 0.74, 0.18, 0.74, { col: C.trim, moss: 0, j: 0.02 });
  b.push(0, 1.48, 0, -2.05, 0.05); // teropong batu dan loyang menghala ke lembah dan kuil
  for (const s of [-1, 1]) b.block(s * 0.25, -0.16, 0, 0.08, 0.46, 0.2, C.goldDk, { b: 0.0, j: 0, tz: 0.6 }); b.push(0, 0.05, 0, 0, Math.PI / 2);
  b.lathe(0, -0.85, 0, [[0, 0.03, C.ink], [0.1, 0, C.goldDk], [0.15, 0.02, C.gold], [0.15, 0.14, C.goldDk], [0.12, 0.16, C.s3], [0.15, 0.55, C.s1], [0.2, 0.57, C.gold], [0.2, 0.68, C.goldDk], [0.17, 0.7, C.s3], [0.21, 1.4, C.s1], [0.28, 1.42, C.gold], [0.29, 1.62, C.gold], [0.23, 1.63, C.goldDk], [0.22, 1.52, C.river], [0, 1.54, C.river]], 12); b.pop(); b.pop(); b.pop(); col.push(box(x, z, 0.46, 0.46, g - 0.5, g + 1.35));
  const [fx, fz] = FLAG_LOOK, fg = G(fx, fz); b.tube([[fx, fg - 0.2, fz], [fx, fg + 4.5, fz]], 0.09, 0.05, C.woodDk, 6, C.woodLt); b.blob(fx, fg + 4.55, fz, 0.12, 0.12, 0.12, C.gold, { j: 0, smooth: true }); for (let i = 0; i < 6; i++) b.stone(fx + Math.cos(i * 1.05) * 0.3, fg + 0.1 + (i % 2) * 0.15, fz + Math.sin(i * 1.05) * 0.3, 0.42, 0.32, 0.36, { ry: i, moss: 0.5 }); col.push(cyl(fx, fz, 0.45, fg - 0.5, fg + 0.42), cyl(fx, fz, 0.12, fg, fg + 4.5));
  for (const [a, k] of [[0.2, 1], [-0.75, 0.8]]) { const bx = x + Math.sin(a) * 3.1, bz = z + Math.cos(a) * 3.1, h = G(bx, bz); b.stone(bx, h + 0.38, bz, 1.5 * k, 0.2, 0.55, { ry: a, col: C.trim, moss: 0.3 }); for (const s of [-1, 1]) b.stone(bx + Math.cos(a) * s * 0.5 * k, h + 0.13, bz - Math.sin(a) * s * 0.5 * k, 0.3, 0.36, 0.45, { ry: a, moss: 0 }); col.push(box(bx, bz, 0.75 * k, 0.28, h - 0.5, h + 0.48, a)); }
}

// ---------- Gua ----------
function cave(b, glow, col) {
  const K = L.CAVE, r = b.r, z0 = K.z, cc = K.chamber, inside = (x, z, m) => Math.hypot(x - cc.x, z - cc.z) < cc.r + m || (x < cc.x && Math.abs(z - z0) < K.half + m);
  // lapisan batu gelap mengikut tepat segi tiga rupa bumi
  // dinding dipecah kecil dan dibengkokkan ke dalam supaya nampak batu semula jadi (tiada retak kerana anjakan bergantung pada kedudukan sahaja)
  const bend = (p) => { const k = clamp((p[1] - 0.7) / 1.6, 0, 1) * clamp((9 - p[1]) / 1.5, 0, 1); let dx = clamp(p[0], 54, cc.x) - p[0], dz = z0 - p[2]; const l = Math.hypot(dx, dz) || 1, d = k * (0.12 + 0.62 * Math.abs(noise2(p[0] * 0.8 + p[1] * 0.35, p[2] * 0.8 - p[1] * 0.5))); return [p[0] + dx / l * d, Math.min(8.9, p[1] + 0.03), p[2] + dz / l * d]; };
  const wall = (t) => {
    let e = 0, m = 0; for (let k = 0; k < 3; k++) { const a = t[k], c = t[(k + 1) % 3], q = Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]); if (q > m + 1e-6) { m = q; e = k; } }
    if (m > 2.1) { const a = t[e], c = t[(e + 1) % 3], o = t[(e + 2) % 3], h = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2]; wall([a, h, o]); wall([h, c, o]); return; }
    const h = (t[0][1] + t[1][1] + t[2][1]) / 3, s = noise2(h * 1.1, t[0][0] * 0.2) * 0.5 + 0.5; b.raw(...t.map(bend), mul(mix(mix(C.cave2, C.cave1, s), C.cave3, clamp(h / 9, 0, 1) * 0.5), 1.15 + r() * 0.3));
  };
  for (let x = 54; x < 71; x++) for (let z = 1; z < 14; z++) {
    if (!inside(x + 0.5, z + 0.5, 1.6)) continue; const a = [x, G(x, z), z], e = [x, G(x, z + 1), z + 1], c = [x + 1, G(x + 1, z + 1), z + 1], d = [x + 1, G(x + 1, z), z]; if (Math.min(a[1], e[1], c[1], d[1]) > 8.6) continue;
    for (const t of [[a, e, d], [e, c, d]]) if (Math.max(t[0][1], t[1][1], t[2][1]) < 0.7) b.raw(...t.map((p) => [p[0], p[1] + 0.03, p[2]]), mul(mix(C.cave3, C.s4, 0.25), 0.85 + r() * 0.14)); else wall(t);
  }
  // siling bergerigi (tidak lebih rendah daripada roofY0) dan bumbung rata dengan dataran
  const cy = new Map(), ceil = (x, z) => { const k = x + ',' + z; if (!cy.has(k)) cy.set(k, K.roofY0 + 0.08 + Math.abs(noise2(x * 0.6, z * 0.6)) * 1.1 + r() * 0.35); return cy.get(k); }, tp = (x, z) => { const h = G(x, z); return h > 8.9 ? h - 0.06 : 9.0; }, RX0 = 53;
  for (let x = RX0; x < 71; x++) for (let z = 1; z < 14; z++) {
    if (!inside(x + 0.5, z + 0.5, 1.7)) continue; b.quad([x, ceil(x, z), z], [x + 1, ceil(x + 1, z), z], [x + 1, ceil(x + 1, z + 1), z + 1], [x, ceil(x, z + 1), z + 1], mul(r.pick([C.cave2, C.cave1]), 0.75 + r() * 0.25));
    b.quad([x, tp(x, z), z], [x, tp(x, z + 1), z + 1], [x + 1, tp(x + 1, z + 1), z + 1], [x + 1, tp(x + 1, z), z], mul(mix(C.moss, C.s5, r() * 0.45), 0.92 + r() * 0.14));
  }
  for (let i = 0; i < 26; i++) { const ch = i < 11, a = r() * 6.283, x = ch ? cc.x + Math.cos(a) * r() * 3.4 : r.range(55, 63), z = ch ? cc.z + Math.sin(a) * r() * 3.4 : z0 + r.range(-2.2, 2.2); b.cone(x, K.roofY0 + 0.9, z, r.range(0.2, 0.42), -r.range(0.5, 0.88), r.pick([C.cave1, C.cave3]), 6, 0.02); } // stalaktit pendek, kekal atas 5.2
  // batu terbenam di kaki dinding, di luar koridor
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const x = 55.2 + i * 0.86; if (x > 61.5) continue; if ((i + (s > 0)) % 2) b.blob(x, r.range(0.5, 1.0), z0 + s * (2.95 + r() * 0.2), r.range(0.5, 0.75), r.range(0.6, 1.1), 0.62, r.pick([C.cave1, C.cave2, C.cave3]), { j: 0.3, ry: 0, d: i % 2 }); }
  for (let i = 0; i < 9; i++) { const a = -2.3 + i / 8 * 4.6; b.blob(cc.x + Math.cos(a) * 4.75, r.range(0.4, 0.9), cc.z + Math.sin(a) * 4.75, 0.85, r.range(0.7, 1.4), 0.8, r.pick([C.cave1, C.cave2, C.cave3]), { j: 0.3, d: i % 2 }); }
  b.push(cc.x + 3.6, 2.6, cc.z, -Math.PI / 2, -0.06); b.stone(0, 0, -0.55, 2.9, 2.0, 1.2, { col: C.cave3, moss: 1 }); eye(b, 0, 0, 0.06, 0.95); b.pop(); // ukiran rahsia di dinding hujung
  // cendawan bercahaya
  const shroom = (x, y, z, h, c) => { b.lathe(x, y, z, [[h * 0.13, -0.08, C.cave3], [h * 0.09, h * 0.75, C.stem]], 5); glow.lathe(x, y + h * 0.66, z, [[h * 0.08, 0.03, mul(c, 1)], [h * 0.42, 0, mul(c, 0.72)], [h * 0.34, h * 0.2, c], [0, h * 0.36, mix(c, C.cream, 0.55)]], 6); }, GC = [hex(0x5be7ff), hex(0x7dffc9), hex(0x5be7ff)];
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const x = 54.9 + i * 0.85 + r() * 0.3; if (x > 61.4) continue; for (let k = 0; k < 2; k++) { const z = z0 + s * r.range(2.02, 2.5), xx = x + r.range(-0.2, 0.2); shroom(xx, G(xx, z), z, r.range(0.18, 0.5), r.pick(GC)); } }
  for (let i = 0; i < 24; i++) { const a = -2.4 + i / 23 * 4.8, d = r.range(3.35, 3.95), x = cc.x + Math.cos(a) * d, z = cc.z + Math.sin(a) * d; shroom(x, G(x, z), z, r.range(0.2, 0.75), r.pick(GC)); }
  // gerbang batu di mulut gua
  const ax = 53.55, R = 2.72, sy = 2.5; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) b.stone(ax + r.range(-0.08, 0.08), 0.05 + (k + 0.5) * 0.86, z0 + s * (R + 0.72 + r() * 0.05), 1.55, 0.88, 1.36, { col: r.pick([C.s3, C.s4, C.s1]), moss: 0.5, b: 0.14, j: 0.06 });
  for (let i = 0; i < 9; i++) { const a = (i + 0.5) / 9 * Math.PI, key = i === 4, t = key ? 1.55 : r.range(1.1, 1.4), q = R + 0.06 + t / 2; b.push(ax - (key ? 0.12 : 0), sy + Math.sin(a) * q + 0.02, z0 - Math.cos(a) * q, 0, Math.PI / 2 - a); b.stone(0, 0, 0, 1.55 + (key ? 0.25 : r.range(-0.1, 0.12)), t, (R + t / 2) * Math.PI / 9 * 1.02, { col: key ? C.trim : r.pick([C.s3, C.s4, C.s1, C.s5]), moss: 0.5, b: 0.13, j: 0.05 }); b.pop(); }
  b.push(ax - 0.98, sy + R + 0.9, z0, -Math.PI / 2); eye(b, 0, 0, 0, 0.5); b.pop();
  for (const [z, y, s] of [[-3.7, 5.0, 1.2], [-4.0, 6.7, 1.25], [-2.3, 7.7, 1.3], [-0.6, 8.0, 1.05], [0.9, 7.9, 1.15], [2.4, 7.6, 1.3], [3.8, 6.5, 1.35], [3.9, 4.8, 1.2], [-4.2, 3.2, 1.1], [4.2, 3.1, 1.2]]) b.blob(ax + 0.65 + r() * 0.2 + (Math.abs(z) > 3.6 ? 0.55 : 0), Math.min(y, 8.9 - s * 0.95), z0 + z, s * 1.2, s, s * 1.15, r.pick([C.s3, C.s4, C.s1]), { moss: 0.55, j: 0.25 });
  for (const [z, l] of [[-3.4, 2.6], [-2.5, 1.6], [2.2, 1.5], [2.9, 2.4], [3.6, 3.2]]) b.vine(ax - 0.95, 7.2, z0 + z, -Math.PI / 2, l, { size: 0.42 });
  for (const s of [-1, 1]) col.push(box(ax, z0 + s * (R + 0.72), 0.78, 0.68, -1, K.roofY1));
  col.push(box((52.9 + 66) / 2, z0, (66 - 52.9) / 2, 4, K.roofY0, K.roofY1), box(cc.x + 0.1, cc.z, 5.3, 5.2, K.roofY0, K.roofY1));
}

// ---------- Laluan nombor ----------
export const SIGN = { x: L.TILES.signX, z: L.TILES.signZ, w: 2.7, h: 0.9, y: 1.75, front: 0.12 }; // papan kosong menghadap selatan (+z)
function gully(b, col) {
  const T = L.TILES, r = b.r, totem = (x, z, yaw, h) => {
    const g = G(x, z); b.push(x, g, z, yaw); b.stone(0, 0.2, 0, 1.55, 0.6, 1.55, { col: C.s3, moss: 0.7 }); b.stone(0, 0.62, 0, 1.25, 0.32, 1.25, { col: C.trim, moss: 0.3 }); const n = 3, s = (h - 1.6) / n; for (let k = 0; k < n; k++) b.stone(0, 0.78 + (k + 0.5) * s, 0, 1.0 - k * 0.04, s - 0.02, 1.0 - k * 0.04, { col: r.pick([C.s1, C.s2, C.s4]), moss: 0.1, ry: r.range(-0.05, 0.05) });
    b.stone(0, h - 0.68, 0, 1.3, 0.26, 1.3, { col: C.trim, moss: 0.4 }); b.block(0, h - 0.3, 0, 1.0, 0.52, 1.0, C.s2, { tx: 0.62, tz: 0.62, b: 0.08, moss: 1 }); for (const f of [0, Math.PI]) { b.push(0, 0, 0, f); eye(b, 0, 0.78 + s * 2.35, 0.5, 0.36); for (let k = 0; k < 3; k++) b.block(0, 0.78 + s * 1.5 - k * 0.3, 0.52, 0.62 - k * 0.14, 0.11, 0.1, C.dark, { b: 0.03, j: 0.01 }); b.pop(); }
    b.vine(0.56, h - 0.6, 0.1, Math.PI / 2, 1.5); b.vine(-0.3, h - 0.62, 0.64, 0, 0.9); b.pop(); col.push(box(x, z, 0.74, 0.74, g - 1, g + 0.78, yaw), box(x, z, 0.5, 0.5, g, g + h, yaw));
  };
  totem(-7.3, -20.4, 0.08, 4.1); totem(7.3, -19.6, -0.1, 4.3); totem(-7.3, -41, 0.05, 3.6); totem(7.3, -39.4, -0.12, 2.9);
  for (const [z, n] of [[-20.6, 8], [-39.6, 8]]) for (let i = 0; i < n; i++) { const x = -5.6 + i * 1.6, zz = z + r.range(-0.12, 0.12) + (z < -30 ? 0.3 : 0), g = Math.min(G(x - 0.6, zz - 0.4), G(x + 0.6, zz + 0.4), G(x, zz)); b.block(x, g - 0.05, zz, 1.5, 0.22, 1.05, r.pick(STONES), { b: 0, noBottom: true, j: 0.04, flat: true, moss: 0.35 }); } // bibir berturap
  // bingkai papan tanda
  const S = SIGN, g = G(S.x, S.z); b.push(S.x, g, S.z); const y = S.y - g; for (const s of [-1, 1]) { b.stone(s * (S.w / 2 + 0.2), y / 2 + 0.25, 0, 0.42, y + 1.0, 0.46, { col: C.s1, moss: 0.4, b: 0.08, j: 0.03 }); b.stone(s * (S.w / 2 + 0.2), 0.12, 0, 0.75, 0.34, 0.8, { moss: 0.8 }); b.block(s * (S.w / 2 + 0.2), y + S.h / 2 + 0.52, 0, 0.36, 0.28, 0.36, C.goldDk, { tx: 0.4, tz: 0.4, b: 0.05 }); }
  b.block(0, y, 0, S.w + 0.1, S.h + 0.06, 0.2, C.deep, { b: 0.03, j: 0 }); b.stone(0, y + S.h / 2 + 0.14, 0, S.w + 0.1, 0.24, 0.42, { col: C.trim, moss: 0.8, j: 0.02 }); b.stone(0, y - S.h / 2 - 0.12, 0, S.w + 0.1, 0.22, 0.42, { col: C.trim, moss: 0, j: 0.02 }); b.vine(-1.1, y + S.h / 2 + 0.2, 0.2, 0, 0.45, { size: 0.2 }); b.pop(); col.push(box(S.x, S.z, S.w / 2 + 0.42, 0.23, g - 0.5, S.y + S.h / 2 + 0.3));
}

// ---------- Kuil ----------
const FLOOR = 0.68; // lantai berturap dalam kuil
function temple(b, col) {
  const T = L.TEMPLE, r = b.r, hw = T.wallT / 2, w = T.x1 - T.x0, d = T.z1 - T.z0, H = T.wallH;
  // tiga dinding dan sayap depan
  b.push(T.x0, 0.5, T.z1 - 1, Math.PI / 2); courses(b, d - 1, H, T.wallT, { band: 3, ruin: (t) => t > 0.3 && t < 0.52 ? 2.6 : t > 0.7 ? 1.2 : 0 }); b.pop();
  b.push(T.x1, 0.5, T.z1 - 1, Math.PI / 2); courses(b, d - 1, H, T.wallT, { band: 3, ruin: (t) => t > 0.55 && t < 0.86 ? 3.3 - Math.abs(t - 0.7) * 6 : t < 0.2 ? 1.2 : 0 }); b.pop();
  b.push(T.x0, 0.5, T.z0); courses(b, w, H, T.wallT, { band: 3, ruin: (t) => t > 0.78 ? 2.2 : 0 }); b.pop();
  for (const s of [-1, 1]) { b.push(s > 0 ? 4.6 : -9, 0.35, T.z1); courses(b, 4.4, H, T.wallT, { band: 3, ruin: (t) => s > 0 && t > 0.45 ? 1.3 : 0 }); b.pop(); }
  const W = (x, z, hx, hz) => col.push(box(x, z, hx, hz, -1, 0.5 + H)); W(T.x0, (T.z0 + T.z1) / 2, hw, d / 2 + hw); W(T.x1, (T.z0 + T.z1) / 2, hw, d / 2 + hw); W(0, T.z0, w / 2, hw); W(-6.8, T.z1, 2.2, hw); W(6.8, T.z1, 2.2, hw);
  // menara sudut bertingkat
  for (const [x, z, h] of [[T.x0, T.z1, 8.6], [T.x1, T.z1, 7.2], [T.x0, T.z0, 7.6], [T.x1, T.z0, 5.6]]) {
    const n = Math.round(h / 1.25), c = h / n; for (let k = 0; k < n; k++) for (const e of [-1, 1]) { const s = 2.5 - k * 0.09, alt = k % 2; b.stone(x + (alt ? e * s / 4 : 0), 0.2 + (k + 0.5) * c, z + (alt ? 0 : e * s / 4), alt ? s / 2 - 0.02 : s, c - 0.02, alt ? s : s / 2 - 0.02, { moss: k === n - 1 ? 0.9 : 0.15, b: 0.13, w: 1, noBottom: true }); }
    b.stone(x, 0.2 + h + 0.12, z, 2.6, 0.32, 2.6, { col: C.trim, moss: 0.5 }); if (h > 7) { b.stone(x, 0.2 + h + 0.62, z, 1.7, 0.75, 1.7, { moss: 0.8, tx: 0.85, tz: 0.85 }); b.stone(x, 0.2 + h + 1.25, z, 1.0, 0.6, 1.0, { col: C.s2, moss: 1, tx: 0.5, tz: 0.5 }); } else rubble(b, x, z + 2, 0, 0); col.push(box(x, z, 1.25, 1.25, -1, h));
  }
  facade(b, col);
  // lantai halaman
  for (let z = T.z0 + hw + 0.05, i = 0; z < T.z1 - hw - 0.4; i++) { const l = Math.min(1.75, T.z1 - hw - 0.3 - z); for (let x = -8.4 - (i % 2) * 0.7; x < 8.3;) { const q = r.range(1.4, 2.1), a = Math.max(-8.4, x), e = Math.min(8.4, x + q); x += q; if (e - a < 0.3) continue; const mid = Math.abs((a + e) / 2) < 1.4; b.block((a + e) / 2, FLOOR - 0.15 - (r() < 0.2 ? 0.03 : 0), z + l / 2, e - a - 0.05, 0.3, l - 0.05, mid ? r.pick([C.trim, C.s2]) : r.pick(STONES), { b: 0, j: 0.012, flat: true, moss: mid ? 0.05 : 0.22, noBottom: true }); } z += l; }
  b.quad([-8.4, 0.64, T.z0 + hw], [-8.4, 0.64, T.z1 - hw - 0.35], [8.4, 0.64, T.z1 - hw - 0.35], [8.4, 0.64, T.z0 + hw], C.dark); // celah gelap antara turapan
  col.push(box(0, (T.z0 + T.z1) / 2 - 0.15, 8.4, d / 2 - hw - 0.15, -1, FLOOR));
  // laluan masuk
  for (let i = 0; i < 4; i++) for (const s of [-1, 0, 1]) { const z = -42.3 - i * 1.12, x = s * 1.5 + r.range(-0.06, 0.06); if (i === 3 && s) continue; b.block(x, G(x, z) - 0.07, z, 1.4, 0.2, 1.02, r.pick(STONES), { ry: r.range(-0.05, 0.05), b: 0.05, j: 0.04, flat: true, moss: 0.3 }); }
  b.block(0, 0.34, T.z1 + 0.05, T.doorW - 0.02, 0.18, 1.5, C.s3, { b: 0.03, j: 0, flat: true });
  // tiang
  for (const [x, z, h] of [[-5.3, -52.6, 5.2], [5.3, -52.6, 2.4], [-5.3, -56.4, 3.4], [5.3, -56.4, 5.2], [-5.3, -59.9, 5.2], [5.3, -59.9, 4.3]]) {
    b.stone(x, FLOOR + 0.2, z, 1.55, 0.42, 1.55, { col: C.trim, moss: 0.4 }); const n = Math.round((h - 0.4) / 0.95), c = (h - 0.4) / n; for (let k = 0; k < n; k++) { const q = 0.56 - k * 0.012, y = FLOOR + 0.4 + k * c, cc = r.pick([C.s1, C.s2, C.s4]); b.lathe(x + r.range(-0.03, 0.03), y, z + r.range(-0.03, 0.03), [[q * 0.93, 0, mul(cc, 0.75)], [q, 0.07, cc], [q, c - 0.07, cc], [q * 0.93, c, mul(cc, 1.1)], [0, c + (k === n - 1 ? 0.05 : 0), k === n - 1 ? C.moss : cc]], 8, { wob: 0.04 }); }
    if (h > 5) { b.stone(x, FLOOR + h + 0.14, z, 1.3, 0.3, 1.3, { col: C.trim, moss: 0 }); b.stone(x, FLOOR + h + 0.5, z, 1.7, 0.42, 1.7, { col: C.s2, moss: 1 }); b.vine(x * 0.985, FLOOR + h + 0.3, z + 0.86, 0, r.range(1.4, 2.6)); } else b.blob(x + 0.1, FLOOR + h, z, 0.42, 0.16, 0.4, C.leaf, { d: 0, j: 0.5 }); col.push(box(x, z, 0.76, 0.76, 0, FLOOR + 0.41), cyl(x, z, 0.56, 0, FLOOR + h));
  }
  b.push(6.7, FLOOR + 0.5, -54.4, 0.35, Math.PI / 2); for (let k = 0; k < 2; k++) b.lathe(0, -1.05 + k * 1.1, 0, [[0, 0, C.s2], [0.44, 0, C.s2], [0.5, 0.07, C.s1], [0.5, 0.95, C.s1], [0.44, 1.02, C.s2], [0, 1.02, C.s2]], 9, { wob: 0.05 }); b.pop(); col.push(box(6.7, -54.4, 0.5, 1.05, 0, FLOOR + 1, 0.35)); // tiang tumbang
  // tapak artifak
  const A = L.ARTIFACT, pt = A.y - 0.6; for (let i = 0; i < 12; i++) { b.push(A.x, 0, A.z, i / 12 * 6.283); b.block(0, FLOOR - 0.07, 1.9, 0.94, 0.2, 0.42, i % 3 ? C.trim : C.goldDk, { b: 0.04, j: 0.01, flat: true }); b.pop(); }
  b.lathe(A.x, 0, A.z, [[1.6, FLOOR - 0.06, C.dark], [1.56, FLOOR + 0.025, C.s3], [0, FLOOR + 0.03, C.dark]], 24); b.lathe(A.x, 0, A.z, [[0.98, FLOOR, C.s3], [0.98, FLOOR + 0.12, C.trim], [0.78, FLOOR + 0.17, C.s1], [0.68, pt - 0.16, C.s2], [0.86, pt - 0.12, C.goldDk], [0.88, pt - 0.03, C.gold], [0.8, pt, C.trim], [0, pt, C.s3]], 8); col.push(cyl(A.x, A.z, 0.86, 0, pt));
  for (let i = 0; i < 4; i++) { b.push(A.x, FLOOR, A.z, i * Math.PI / 2 + Math.PI / 4); b.block(0, 0.3, 0.8, 0.2, 0.46, 0.2, C.trim, { tx: 0.6, tz: 0.6, b: 0.04 }); b.pop(); }
  // relief besar di dinding utara
  b.push(0, 0, T.z0 + hw); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) b.stone(s * 3.1, FLOOR + 0.65 + k * 1.3, 0.25, 0.95 - k * 0.05, 1.28, 0.7, { col: r.pick([C.s1, C.s2]), moss: 0.1 }); b.stone(0, 6.15, 0.3, 7.6, 0.55, 0.95, { col: C.trim, moss: 1 }); b.stone(0, 6.75, 0.15, 5.4, 0.65, 0.8, { moss: 1 }); b.stone(0, 7.35, 0.1, 3.2, 0.6, 0.7, { col: C.s2, moss: 1 }); b.block(0, 3.3, 0.02, 5.3, 5.2, 0.16, C.dark, { b: 0.03, j: 0 }); eye(b, 0, 3.75, 0.12, 1.55);
  for (let i = 0; i < 9; i++) { const a = Math.PI * (i + 0.5) / 9; b.push(Math.cos(a) * 2.1, 3.75 + Math.sin(a) * 1.55, 0.12, 0, 0, a - Math.PI / 2); b.block(0, 0.1, 0, 0.26, 0.5, 0.14, i % 2 ? C.gold : C.trim, { tx: 0.4, b: 0.04, j: 0 }); b.pop(); } for (let i = 0; i < 5; i++) b.block((i - 2) * 0.85, 1.75, 0.12, 0.5, 0.5, 0.14, i % 2 ? C.goldDk : C.trim, { rz: Math.PI / 4, b: 0.05, j: 0 }); b.pop(); col.push(box(-3.1, T.z0 + hw + 0.25, 0.48, 0.35, 0, 6), box(3.1, T.z0 + hw + 0.25, 0.48, 0.35, 0, 6));
  // sulur pada dinding, luar dan dalam
  for (let i = 0; i < 12; i++) { const z = -50.5 - i * 1.25, s = i % 2 ? 1 : -1; if (i !== 5 && i !== 6) b.vine(s * (9 - hw - 0.03), r.range(4.6, 6.4), z, -s * Math.PI / 2, r.range(1.6, 4), { size: 0.42 }); if (i % 3 === 0) b.vine(s * (9 + hw + 0.03), 5.6, z, s * Math.PI / 2, 3, { size: 0.42 }); }
  for (const [x, y, l] of [[5.7, 6.6, 2.8], [6.4, 5.2, 1.7], [7.3, 5.3, 2.7], [-7.4, 6.8, 2.0], [-5.5, 6.9, 3.6]]) b.vine(x, y, T.z1 + hw + 0.05, 0, l, { size: 0.46 }); rubble(b, 10.9, -57.5, 9, 1.4, 0.9); rubble(b, -10.8, -54, 6, 1.1, 0.8); rubble(b, 7.6, -62.8, 5, 0.7, 0.55); rubble(b, 7.6, -45.9, 6, 0.9, 0.6);
  for (const [x, z, s] of [[-7.8, -50.2, 1], [-7.9, -58.2, 1.1], [-7.6, -64.4, 1.2], [7.9, -60.4, 0.9], [7.8, -50.4, 1.1], [7.4, -64.6, 1], [4.3, -64.7, 0.8], [-4.4, -64.8, 0.9], [-6.4, -53.4, 0.7]]) fern(b, x, FLOOR - 0.05, z, s);
  for (const [x, z, s] of [[-5.4, -46.6, 0.9], [5.5, -46.5, 1.1], [7.1, -46.7, 0.8], [10.9, -47.2, 1.2], [-11.6, -50, 1.2], [11, -53, 1], [-10.9, -60, 1.1], [10.8, -63, 1.2]]) fern(b, x, G(x, z) - 0.05, z, s);
  fig(b);
}
// Pokok ara mencengkam menara kiri.
function fig(b) {
  const r = b.r, x = -8.6, y = 9.4, z = -48; b.tube([[x, y - 0.6, z], [x + 0.1, y + 1.0, z + 0.1], [x - 0.35, y + 2.3, z], [x - 0.2, y + 3.4, z - 0.3]], 0.75, 0.3, C.root, 8, C.bark); for (const [a, e, s] of [[1.7, 3.0, 0.5], [-2.2, 3.2, -0.2], [0.2, 3.5, -1.7]]) b.tube([[x - 0.1, y + 1.5, z], [x + a * 0.5, y + e * 0.75, z + s * 0.5], [x + a, y + e, z + s]], 0.26, 0.1, C.root, 6, C.bark);
  for (const [a, e, c, s] of [[-0.2, 4.2, -0.3, 2.2], [1.9, 3.6, 0.6, 1.65], [-2.4, 3.8, -0.1, 1.75], [0.2, 4.1, -2.1, 1.7], [-0.9, 3.7, 1.4, 1.45], [0.9, 5.0, -0.7, 1.4]]) b.blob(x + a, y + e, z + c, s, s * 0.62, s, r.pick([C.leaf, C.lime, C.leafDk, C.leaf]), { d: 2, j: 0.55 });
  // akar berliku: mengalir di muka batu, bercabang dan bertemu semula
  const root = (face, list, ra, rb) => b.tube(list.map(([u, h, o = 0]) => face ? [-10.32 - o - Math.max(0, 1.2 - h) * 0.5, h, u] : [u, h, -46.66 + o + Math.max(0, 1.2 - h) * 0.6]), ra, rb, C.root, 6, mix(C.root, C.bark, 0.55));
  root(0, [[-8.8, 9.7, -0.5], [-9.2, 8.9, 0.1], [-9.7, 7.6], [-9.3, 6.2], [-9.75, 4.6], [-9.5, 2.8], [-10.2, 1.2], [-10.9, 0.3]], 0.42, 0.13); root(0, [[-8.5, 9.7, -0.5], [-8.5, 8.9, 0.1], [-8.9, 7.8], [-8.35, 6.4], [-8.75, 5.0], [-8.2, 3.4], [-8.55, 1.7], [-8.1, 0.3]], 0.38, 0.15);
  root(0, [[-8.3, 9.6, -0.4], [-7.9, 8.8, 0.05], [-7.75, 7.4], [-7.2, 6.3, -0.55], [-7.3, 5.0, -0.6], [-6.5, 3.7, -0.6], [-6.7, 2.2, -0.6], [-6.0, 0.35, -0.5]], 0.3, 0.09); root(0, [[-9.3, 6.2], [-8.9, 5.6, 0.06], [-8.72, 5.0]], 0.17, 0.12); root(0, [[-9.55, 3.2], [-9.0, 2.2, 0.03], [-9.15, 1.1], [-9.3, 0.25]], 0.17, 0.08); root(0, [[-8.25, 3.5], [-7.7, 2.6], [-7.6, 1.2], [-7.1, 0.3]], 0.16, 0.07); root(0, [[-7.75, 7.4], [-8.2, 6.9, 0.05], [-8.4, 6.4]], 0.14, 0.1);
  root(1, [[-47.8, 9.6, -0.5], [-47.6, 8.9, 0.1], [-47.2, 7.2], [-47.7, 5.4], [-47.3, 3.4], [-47.7, 1.5], [-47.2, 0.3]], 0.36, 0.13); root(1, [[-48.3, 9.5, -0.5], [-48.6, 8.7, 0.1], [-48.9, 6.8], [-48.5, 4.9], [-49.0, 3.0], [-48.8, 1.4], [-49.6, 0.3]], 0.3, 0.1);
}
// Muka harimau penjaga: mulutnya ialah pintu.
function facade(b, col) {
  const T = L.TEMPLE, r = b.r, dw = T.doorW / 2, dh = T.doorH; b.push(T.doorX, 0.4, T.z1 + T.wallT / 2);
  const row = (y, h, hx, zf, n, o = {}) => { let x = -hx; for (let i = 0; i < n; i++) { const w = i === n - 1 ? hx - x : (2 * hx / n) * r.range(0.86, 1.14); const dd = zf + 1.35 + r.range(-0.05, 0.05); b.stone(x + w / 2, y + h / 2, zf - dd / 2, w - 0.03, h - 0.02, dd, { b: 0.13, moss: 0.1, w: 2, ...o }); x += w; } }, trim = (y, hx, zf, h = 0.3) => { const n = Math.round(hx * 0.9); for (let i = 0; i < n; i++) b.stone(-hx + (i + 0.5) * 2 * hx / n, y + h / 2, zf - 0.75, 2 * hx / n - 0.02, h, 1.7, { col: C.trim, b: 0.07, j: 0.025, moss: 0.45, w: 2 }); };
  for (const s of [-1, 1]) { // rahang
    for (let k = 0; k < 4; k++) { const h = dh / 4, a = dw + 0.42, e = 4.75, m = a + (e - a) * (k % 2 ? 0.42 : 0.58); b.stone(s * (a + m) / 2, (k + 0.5) * h, -0.35, m - a - 0.02, h - 0.02, 1.9 + r() * 0.08, { b: 0.13, moss: 0.05, w: 1 }); b.stone(s * (m + e) / 2, (k + 0.5) * h, -0.4, e - m - 0.02, h - 0.02, 1.75 + r() * 0.1, { b: 0.13, moss: 0.25, w: 1 }); }
    for (let k = 0; k < 3; k++) { b.stone(s * (dw + 0.23), (k + 0.5) * dh / 3, -0.2, 0.44, dh / 3 - 0.02, 2.0, { col: C.trim, moss: 0, j: 0.006, b: 0.06 }); b.block(s * (dw + 0.23), (k + 0.5) * dh / 3, 0.82, 0.26, 0.26, 0.09, k % 2 ? C.goldDk : C.dark, { rz: Math.PI / 4, b: 0.04, j: 0 }); }
    col.push(box(T.doorX + s * (dw + 4.75) / 2, T.z1 - 0.05, (4.75 - dw) / 2, 1.3, -1, 0.4 + dh));
    // alas bertingkat dan cakar
    b.stone(s * 3.45, 0.22, 0.98, 2.3, 0.5, 0.95, { col: C.s3, moss: 0.6 }); for (let k = 0; k < 3; k++) { b.blob(s * (2.75 + k * 0.66), 0.62, 1.12, 0.35, 0.34, 0.5, r.pick([C.s2, C.s1]), { ry: 0, j: 0.08 }); b.push(s * (2.75 + k * 0.66), 0.55, 1.52, 0, 0.9); b.cone(0, 0, 0, 0.1, 0.3, C.bone, 5); b.pop(); } col.push(box(s * 3.45, T.z1 + 0.6 + 0.98, 1.15, 0.52, -1, 1.25));
  }
  row(dh + 0.02, 1.05, 4.6, 0.62, 5, { j: 0.03 }); trim(dh + 1.05, 4.85, 0.75); row(dh + 1.35, 1.15, 4.35, 0.35, 5); row(dh + 2.5, 1.15, 4.2, 0.3, 4); trim(dh + 3.65, 4.4, 0.5); row(dh + 3.95, 1.05, 3.3, 0.15, 4, { moss: 0.5 }); trim(dh + 5.0, 3.4, 0.35, 0.26); row(dh + 5.26, 0.95, 2.1, 0, 3, { moss: 0.5 }); b.stone(-0.25, dh + 6.45, -0.6, 2.5, 0.5, 1.3, { col: C.trim, moss: 1 }); b.stone(-0.55, dh + 6.95, -0.6, 1.2, 0.6, 0.95, { col: C.s2, moss: 1, tx: 0.7, tz: 0.7 });
  col.push(box(T.doorX, T.z1 - 0.05, 4.7, 1.3, 0.4 + dh + 0.02, 0.4 + dh + 5));
  // ---- wajah ----
  const F1 = hex(0xb9a57a), F2 = hex(0xcdb98a), E = dh;
  for (const s of [-1, 1]) {
    b.push(s * 1.0, E + 0.92, 0.92, s * 0.12); b.block(0, 0.06, 0, 1.96, 1.24, 1.15, F2, { b: 0.34, j: 0.05, moss: 0.15 }); b.block(s * 0.1, -0.52, 0.02, 1.7, 0.24, 1.0, F1, { b: 0.11, j: 0.03 });
    for (let k = 0; k < 3; k++) { b.push(s * 0.26, 0.24 - k * 0.24, 0.585, 0, 0, s * (0.16 - k * 0.16)); b.block(0, 0, 0, 0.86, 0.075, 0.05, C.dark, { b: 0, j: 0.01 }); b.pop(); } b.pop();
    b.push(s * 2.05, E + 0.62, 0.98, 0, 0.06); b.lathe(0, 0, 0, [[0.02, -1.75, C.bone], [0.13, -1.3, C.bone], [0.25, -0.6, C.cream], [0.32, 0.05, C.cream], [0.3, 0.3, C.trimDk]], 9, { smooth: true }); b.pop(); // taring atas, di luar bukaan pintu
    b.lathe(s * 2.12, 0, 0.98, [[0.3, 0.1, C.trimDk], [0.25, 0.7, C.cream], [0.12, 1.25, C.bone], [0.02, 1.6, C.bone]], 8, { smooth: true });
    // soket, mata, kelopak
    b.push(s * 2.12, E + 2.55, 0.5, 0, 0, s * 0.24); b.blob(0, 0, -0.05, 1.42, 0.98, 0.42, C.dark, { d: 1, j: 0.05, ry: 0 }); b.blob(0, -0.02, 0.18, 1.08, 0.62, 0.42, C.gold, { d: 2, j: 0, ry: 0, smooth: true }); b.blob(-s * 0.08, -0.02, 0.44, 0.44, 0.5, 0.2, C.goldDk, { d: 1, j: 0, ry: 0, smooth: true }); b.block(-s * 0.08, -0.02, 0.64, 0.17, 0.82, 0.1, C.ink, { b: 0.06, j: 0 }); b.block(-s * 0.02, 0.2, 0.63, 0.13, 0.13, 0.12, C.cream, { b: 0.04, j: 0 });
    for (let k = 0; k < 7; k++) { const a = Math.PI * (k + 0.5) / 7; b.push(Math.cos(a) * 1.12, -Math.sin(a) * 0.66, 0.34, 0, 0, Math.atan2(-Math.cos(a) * 0.66, -Math.sin(a) * 1.12) * 0 + (a - Math.PI / 2) * -0.62); b.block(0, 0, 0, 0.5, 0.2, 0.42, F2, { b: 0.06, j: 0.015 }); b.pop(); }
    b.pop();
    b.push(s * 1.95, E + 3.28, 0.75, 0, 0.12, s * 0.36); b.block(-s * 0.72, 0, 0.1, 1.25, 0.5, 0.95, F1, { b: 0.14, j: 0.05, moss: 0.4 }); b.block(s * 0.6, 0.06, 0.02, 1.5, 0.46, 0.85, F1, { b: 0.14, j: 0.05, moss: 1 }); b.pop(); // kening
    // misai batu / jambang bertingkat
    for (let k = 0; k < 4; k++) { const a = [0.62, 0.22, -0.18, -0.58][k], L2 = [2.2, 2.5, 2.4, 1.9][k]; b.push(s * 3.35, E + 1.95 - k * 0.72, 0.28 - k * 0.03, 0, 0, s * a); b.block(s * L2 * 0.42, 0, 0, L2, 0.58, 0.62, k % 2 ? F1 : C.s2, { b: 0.13, j: 0.05, moss: k ? 0.25 : 0.8 }); b.block(s * L2 * 0.98, 0.0, 0, 0.62, 0.42, 0.46, k % 2 ? F1 : C.s2, { rz: Math.PI / 4, b: 0.1, j: 0.04 }); b.block(s * L2 * 0.45, 0, 0.32, L2 * 0.62, 0.13, 0.08, C.dark, { b: 0.03, j: 0.015 }); b.pop(); }
    // telinga
    b.push(s * 3.55, E + 4.75, -0.2, 0, 0, -s * 0.32); b.blob(0, 0, 0, 0.98, 1.15, 0.5, F1, { d: 1, j: 0.08, ry: 0 }); b.blob(0, -0.06, 0.32, 0.62, 0.78, 0.3, C.dark, { d: 1, j: 0.06, ry: 0 }); b.pop();
    for (let k = 0; k < 3; k++) { b.push(s * (0.62 + k * 0.42), E + 4.48 - k * 0.12, 0.2, 0, 0, s * (-0.5 - k * 0.2)); b.block(0, 0, 0, 0.2, 0.86 - k * 0.12, 0.14, C.dark, { tx: 0.4, b: 0.04, j: 0.01 }); b.pop(); } // belang dahi
  }
  b.block(0, E + 2.55, 0.72, 1.0, 1.9, 0.95, F1, { b: 0.2, j: 0.04, tx: 0.72, rx: -0.08 }); b.block(0, E + 1.62, 1.42, 0.62, 0.52, 0.72, hex(0x8f4a3a), { b: 0.14, j: 0.02, tx: 2.0, tz: 1.05 }); for (const s of [-1, 1]) b.blob(s * 0.34, E + 1.55, 1.78, 0.13, 0.09, 0.08, C.ink, { d: 1, j: 0, ry: 0 }); b.block(0, E + 1.12, 1.6, 0.1, 0.5, 0.16, C.dark, { b: 0.03, j: 0 });
  // permata mahkota
  b.push(0, E + 4.62, 0.3, 0, 0, Math.PI / 4); b.block(0, 0, 0, 0.98, 0.98, 0.3, C.trim, { b: 0.1, j: 0.01 }); b.block(0, 0, 0.16, 0.66, 0.66, 0.24, C.river, { b: 0.18, j: 0 }); b.pop(); for (const s of [-1, 0, 1]) b.block(s * 1.25, E + 5.72, 0.06, 0.46, 0.46, 0.14, s ? C.trimDk : C.goldDk, { rz: Math.PI / 4, b: 0.06, j: 0 });
  for (const [x, y, z, l] of [[-3.0, E + 5.1, 0.4, 1.3], [-2.55, E + 5.1, 0.42, 0.8], [3.15, E + 5.1, 0.4, 0.9], [4.4, E + 3.8, 0.55, 2.6], [-4.35, E + 3.8, 0.55, 3.4], [-3.95, E + 3.9, 0.58, 1.1], [1.6, E + 6.1, 0.05, 0.9], [4.6, E + 1.2, 0.8, 2.4], [-4.7, E + 1.2, 0.85, 3.0]]) b.vine(x, y, z, 0, l, { size: 0.42 });
  for (const [x, y, s] of [[2.2, E + 5.4, 0.62], [2.8, E + 5.3, 0.45], [-2.3, E + 5.5, 0.5], [0.8, E + 6.5, 0.55], [4.1, E + 4.1, 0.5]]) b.blob(x, y, -0.3, s, s * 0.7, s, r.pick([C.leaf, C.lime, C.leafDk]), { j: 0.4 });
  b.pop();
}

// ---------- Bendera dan api ----------
const FN = 9;
function flagGeo() { const g = new THREE.PlaneGeometry(1.7, 1, FN, 1).toNonIndexed(), p = g.attributes.position, c = new Float32Array(p.count * 3), x0 = new Float32Array(p.count), y0 = new Float32Array(p.count); for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 0.85, t = x / 1.7, y = p.getY(i) * (1 - t * 0.72); x0[i] = x; y0[i] = y; p.setXYZ(i, x, y, 0); } for (let i = 0; i < p.count; i += 3) { const k = Math.min(x0[i], x0[i + 1], x0[i + 2]), q = k < 0.3 || (k > 0.7 && k < 1) ? C.gold : C.coral; for (let j = 0; j < 3; j++) c.set(q, (i + j) * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.userData = { x0, y0 }; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0.85, 0, 0), 1.6); return g; }

export function createStructures(scene) {
  const colliders = [], group = new THREE.Group(); group.name = 'structures'; scene.add(group);
  const part = (name, seed, fn, o) => { const b = new Build(seed); fn(b, colliders); const m = b.mesh(name, o); group.add(m); return m; };
  part('camp', 11, camp); part('bridge', 12, bridgeBase); part('tower', 13, tower); part('stump', 14, stump); part('cliff', 15, cliff); part('lookout', 16, lookout); part('gully', 17, gully); part('temple', 18, temple);
  const glow = new Build(20), basic = new THREE.MeshBasicMaterial({ vertexColors: true }); part('cave', 19, (b, c) => cave(b, glow, c)); group.add(glow.mesh('glow', { mat: basic, cast: false, receive: false }));

  // Slot jambatan: satu pelanggar dek setiap slot, rel tepi hidup bersama dek supaya rel tidak jadi jalan pintas.
  const slotMesh = {}, rails = [], gaps = {}, bridgeSlotColliders = BR.slots.map((z, i) => {
    const on = !BR.missing.includes(i), c = { ...box(0, z, BR.width / 2 + 0.06, BR.slotLen / 2, BR.deckY - 0.3, BR.deckY), enabled: on, slot: i }; colliders.push(c);
    rails[i] = [-1, 1].map((s) => { const q = { ...box(s * (HX + 0.04), z, 0.08, BR.slotLen / 2, BR.deckY - 0.3, BR.deckY + 0.95), enabled: on }; colliders.push(q); return q; });
    if (!on) { gaps[i] = { ...box(0, z - BR.slotLen / 2, 3, 0.1, -3, BR.deckY + 5), enabled: true, gap: i }; colliders.push(gaps[i]); } // celah kosong tidak boleh dilompat: setiap papan perlu dipasang
    if (!on) { slotMesh[i] = part('slot' + i, 30 + i, (b) => bridgeSlot(b, i, false)); slotMesh[i].visible = false; } return c;
  });
  function setBridgePlank(i, v) { if (!bridgeSlotColliders[i]) return; bridgeSlotColliders[i].enabled = v; rails[i].forEach((q) => { q.enabled = v; }); if (slotMesh[i]) { slotMesh[i].visible = v; gaps[i].enabled = !v; } }

  const fg = flagGeo(), fm = vtoon({ side: THREE.DoubleSide }), fp = fg.attributes.position, { x0, y0 } = fg.userData;
  for (const [x, z] of [FLAG_CAMP, FLAG_LOOK]) { const m = new THREE.Mesh(fg, fm); m.position.set(x + 0.05, G(x, z) + 3.9, z); m.rotation.y = 0.35; m.castShadow = true; group.add(m); }
  const fb = new Build(21), fy = G(L.CAMP.fire.x, L.CAMP.fire.z) + 0.2; // api berlapis: lidah luar, tengah, teras
  for (const [x, z, s, h] of [[0, 0, 0.27, 0.72], [0.17, 0.08, 0.15, 0.48], [-0.15, 0.1, 0.16, 0.42], [0.02, -0.17, 0.15, 0.5]]) { fb.lathe(x, 0, z, [[s * 0.6, 0, hex(0xff5a1f)], [s, h * 0.25, hex(0xff7a26)], [s * 0.55, h * 0.62, hex(0xffa62e)], [0, h, hex(0xffd24a)]], 6, { twist: 0.5 }); }
  fb.lathe(0, 0.02, 0.17, [[0.1, 0, C.cream], [0.15, 0.1, hex(0xffe88a)], [0, 0.34, C.cream]], 6); const flame = fb.mesh('flame', { mat: basic, cast: false, receive: false }); flame.matrixAutoUpdate = true; flame.position.set(L.CAMP.fire.x, fy, L.CAMP.fire.z); group.add(flame);

  return {
    colliders, setBridgePlank, bridgeSlotColliders, group,
    update(dt, t) {
      flame.scale.set(1 + 0.08 * Math.sin(t * 9.1), 1 + 0.16 * Math.sin(t * 11.3) + 0.08 * Math.sin(t * 23.7), 1 + 0.08 * Math.cos(t * 8.3)); flame.rotation.y = t * 1.7; flame.rotation.x = 0.06 * Math.sin(t * 6.1);
      for (let i = 0; i < x0.length; i++) { const x = x0[i]; fp.setXYZ(i, x, y0[i] - x * x * 0.05 + 0.05 * x * Math.sin(t * 4 - x * 3), 0.2 * x * Math.sin(t * 5.2 - x * 3.6)); } fp.needsUpdate = true;
    },
  };
}
