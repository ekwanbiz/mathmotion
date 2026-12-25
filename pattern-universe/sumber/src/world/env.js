// Persekitaran: rupa bumi, tasik, hutan, gua kristal, tumbuhan, stesen
import * as THREE from 'three';
import * as G from './geo.js';
import { M, Builder, rng } from './geo.js';
import { facetMat, gemMat, skyMat, waterMat, glowMat, Quads, GLOW, BEAM, RING } from './mats.js';

export const TYPES = ['kristal', 'bunga', 'arca'];
export const GEMCOL = ['#a855f7', '#10b981', '#67e8f9', '#fbbf24'];
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const LAY = { // kedudukan stesen: potret / landskap
  p: { kristal: [-.4, 3.6], bunga: [2.1, -6.2], arca: [-.9, -16.5] },
  l: { kristal: [-6.4, 2.2], bunga: [1.2, -4], arca: [9.2, -7] },
};
const FLATS = [[...LAY.p.bunga, 4.2], [...LAY.p.arca, 5.2], [...LAY.l.bunga, 4], [...LAY.l.arca, 5]];
const raw = (x, z) => ss(1, -27, z) * 7.4 + ss(12, 27, Math.abs(x)) * 3 + (Math.sin(x * .7 + z * .3) + Math.sin(z * .9 - x * .4)) * .22;
const flatH = FLATS.map(f => raw(f[0], f[1]) + .1);
const WATER = -.1;
export function height(x, z) {
  let h = raw(x, z);
  FLATS.forEach((f, i) => { const d = Math.hypot(x - f[0], z - f[1]); h += (flatH[i] - h) * ss(f[2], f[2] * .45, d); });
  const e = Math.hypot(x / 9.6, (z - 5) / 6.4) + Math.sin(Math.atan2(z - 5, x) * 5) * .05; return h + (-1.6 - h) * ss(1.12, .8, e);
}
const _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4(), _e = new THREE.Euler(), _c = new THREE.Color();

class Inst { // InstancedMesh dengan aInfo + aTint
  constructor(geo, mat, cap) { this.g = geo; this.info = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.tint = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3); geo.setAttribute('aInfo', this.info); geo.setAttribute('aTint', this.tint); this.mesh = new THREE.InstancedMesh(geo, mat, cap); this.mesh.frustumCulled = false; this.cap = cap; this.n = 0; }
  put(x, y, z, ry, s, st = 3, ph = 0, sway = 0, th = 0, tint = null, sy = s, rx = 0, rz = 0) { const i = this.n; if (i >= this.cap) return; this.n++; _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(s, sy, s)); this.mesh.setMatrixAt(i, _m); this.info.setXYZW(i, st, ph, sway, th); if (tint) { _c.set(tint); this.tint.setXYZ(i, _c.r, _c.g, _c.b); } else this.tint.setXYZ(i, 1, 1, 1); }
  end() { this.mesh.count = this.n; this.mesh.instanceMatrix.needsUpdate = this.info.needsUpdate = this.tint.needsUpdate = true; return this; }
}

export class Env {
  constructor(u) {
    this.u = u; this.scene = new THREE.Scene(); this.st = {}; this.vis = 1; this.orient = '';
    this.fm = facetMat(u); this.fm2 = facetMat(u, { side: THREE.DoubleSide }); this.gm = gemMat(u);
    const add = (o, order = 0) => { o.renderOrder = order; this.scene.add(o); return o; };
    const sky = add(new THREE.Mesh(new THREE.SphereGeometry(190, 24, 16), skyMat(u)), -5); sky.frustumCulled = false;
    this.terrain(add); this.forest(add); this.cave(add);
    this.plants = {
      flower: new Inst(G.plantFlower(), this.fm2, 34), bud: new Inst(G.plantBud(), this.fm2, 44), fern: new Inst(G.plantFern(), this.fm2, 26),
      sap: new Inst(G.fractalTree(4, .75, 5, .5), this.fm, 22), lily: new Inst(G.plantLily(), this.fm2, 34), grass: new Inst(G.plantGrass(), this.fm2, 620), shroom: new Inst(G.plantShroom(), this.fm2, 36),
    };
    this.cry = new Inst(G.crystalCluster(), this.gm, 60);
    for (const k in this.plants) add(this.plants[k].mesh); add(this.cry.mesh);
    // titik cahaya
    this.NF = 70; this.NG = 190; const n = this.NF + this.NG, pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); pg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); pg.setAttribute('aK', new THREE.BufferAttribute(new Float32Array(n * 4), 4));
    this.pts = new THREE.Points(pg, glowMat(u)); this.pts.frustumCulled = false; add(this.pts, 5);
    const R = rng(77); for (let i = 0; i < this.NF; i++) { const a = R() * 6.28, r = 2 + R() * 17, x = Math.cos(a) * r, z = Math.sin(a) * r - 5; this.pt(i, x, height(x, z) + .8 + R() * 3.5, z, i % 3 ? '#c9ffd9' : '#ffdf80', .16 + R() * .14, R() * 6.28, 3, 0); }
    this.fx = new Quads(24, true); add(this.fx.mesh, 4);
    this.stations(add);
  }
  pt(i, x, y, z, col, size, ph, st, w) { const g = this.pts.geometry.attributes; g.position.setXYZ(i, x, y, z); _c.set(col); g.color.setXYZ(i, _c.r, _c.g, _c.b); g.aK.setXYZW(i, size, ph, st, w); }

  terrain(add) {
    const N = 74, S = 84, g = new THREE.PlaneGeometry(S, S, N, N); g.rotateX(-Math.PI / 2); g.translate(0, 0, -12); const p = g.attributes.position, R = rng(5);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + (R() - .5) * .55, z = p.getZ(i) + (R() - .5) * .55; p.setXYZ(i, x, height(x, z), z); }
    const f = g.toNonIndexed(); f.computeVertexNormals(); const P = f.attributes.position, n = P.count, c = new Float32Array(n * 3), gl = new Float32Array(n);
    const A = new THREE.Color('#123f4c'), B = new THREE.Color('#1b7560'), C = new THREE.Color('#3b2a80'), D = new THREE.Color('#0e2340'), k = new THREE.Color();
    for (let i = 0; i < n; i += 3) {
      const x = (P.getX(i) + P.getX(i + 1) + P.getX(i + 2)) / 3, y = (P.getY(i) + P.getY(i + 1) + P.getY(i + 2)) / 3, z = (P.getZ(i) + P.getZ(i + 1) + P.getZ(i + 2)) / 3;
      const t = .5 + .5 * Math.sin(x * .45 + Math.sin(z * .4) * 2); k.copy(A).lerp(B, t * .8 + R() * .2).lerp(C, ss(.55, 1, .5 + .5 * Math.sin(x * .3 - z * .35 + 1)) * .65); if (y < .12) k.lerp(D, ss(.15, -.5, y));
      k.multiplyScalar(.86 + R() * .28); for (let j = 0; j < 3; j++) { c[(i + j) * 3] = k.r; c[(i + j) * 3 + 1] = k.g; c[(i + j) * 3 + 2] = k.b; }
    }
    f.setAttribute('color', new THREE.BufferAttribute(c, 3)); f.setAttribute('aGlow', new THREE.BufferAttribute(gl, 1)); f.deleteAttribute('uv'); add(new THREE.Mesh(f, this.fm));
    const w = new THREE.Mesh(new THREE.CircleGeometry(1, 40), waterMat(this.u)); w.rotation.x = -Math.PI / 2; w.scale.set(10.8, 7.8, 1); w.position.set(0, WATER, 5); add(w, 1);
  }
  forest(add) {
    const R = rng(21), A = new Inst(G.treeBroad(1), this.fm, 30), P = new Inst(G.treePine(2), this.fm, 34), F = new Inst(G.fractalTree(6, 2.7, 9, .46, '#7df3ff', '#d18bff'), this.fm, 7);
    const put = (I, x, z, s, tint) => I.put(x, height(x, z) - .25, z, R() * 6.28, s, 3, R() * 6, .0012, 0, tint, s * (.92 + R() * .22));
    // pembingkai rapat, kemudian barisan belakang
    put(A, -8.6, -13, 1.05); put(P, 8.4, -14.5, 1.1); put(A, 11.6, -20, 1.35); put(P, -12.6, -9, 1.15); put(F, 6.6, -21, 1.1, '#e9d5ff'); put(F, 15.5, -13, 1.1); put(F, -16, -5, 1);
    put(A, -12.5, -26, 1.35); put(A, -14.8, -15.5, 1.3); put(A, 17, -8.5, 1.2); put(P, 18.5, -4.5, 1.05); put(P, -15.8, .5, .95); put(A, 16.6, 1.5, .95); put(A, -17.8, 5.5, 1);
    for (let i = 0; i < 38; i++) { const a = -Math.PI * (.02 + .96 * (i + R() * .7) / 38), r = 26 + R() * 9 + (i % 2) * 5, x = Math.cos(a) * r, z = Math.sin(a) * r * .82 - 5; const gap = Math.abs(x - 2.2 + (z + 30) * .05) < 5.5; put(i % 5 < 2 ? P : A, x, z, (1.05 + R() * .65) * (gap ? .42 : 1), R() > .5 ? '#c3c0ff' : null); }
    add(A.end().mesh); add(P.end().mesh); add(F.end().mesh);
  }
  cave(add) {
    const b = new Builder(41), R = rng(43), cx = -6.6, cz = -24.5, y = height(cx, cz) - .4; this.caveP = new THREE.Vector3(cx, y, cz);
    for (let layer = 0; layer < 2; layer++) for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI, r = 4 + layer * 1.5, s = 1.35 + R() * .75 + layer * .35; b.add(G.rock(s, i + layer * 20 + 3, 1), M(cx + Math.cos(a) * r, y + Math.sin(a) * r * 1.12, cz - layer * 1.6 + R() * .5), '#221850', { c2: '#6b57b8', jit: .13 }); }
    b.add(new THREE.CircleGeometry(3.9, 12), M(cx, y + .2, cz - 1.6), '#a6fff6', { c2: '#123a7a', glow: .9, jit: .05 });
    b.add(new THREE.CircleGeometry(2.5, 6), M(cx, y + .1, cz - 1.45), '#e6fffb', { c2: '#2fb8d8', glow: 1, jit: 0 });
    const C = new Inst(G.crystalCluster(), this.gm, 26), cols = ['#67e8f9', '#a855f7', '#8be9ff', '#b98bff', '#10b981'];
    for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI, r = 5; C.put(cx + Math.cos(a) * r, y + Math.sin(a) * r * 1.1, cz + 1, R() * 6, 1 + R() * .9, 3, 0, 0, 0, cols[i % 5], undefined, 0, a - Math.PI / 2); }
    for (let i = 0; i < 12; i++) { const a = R() * 3.3 - .1, r = 3.4 + R() * 3.6, x = cx + Math.cos(a) * r, z = cz + 1.5 + Math.sin(a) * 2.2; C.put(x, height(x, z) - .1, z, R() * 6, 1.1 + R() * 1.5, 3, 0, 0, 0, cols[i % 5]); }
    add(C.end().mesh); add(new THREE.Mesh(b.build(), this.fm2));
  }
  stations(add) {
    const S = this.st, fm = this.fm2, gem = this.gems = G.gemGeos(); this.gem = [];
    for (const t of TYPES) { S[t] = { g: add(new THREE.Group()), p: new THREE.Vector3(), i: TYPES.indexOf(t) }; }
    { // laluan kristal berliku
      const g = S.kristal.g, b = new Builder(51), pts = [], n = 7, kinds = [0, 1, 2, 3, 4, 0, 1];
      const path = t => new THREE.Vector3(Math.sin(t * 5.6 + .5) * 2.7, .5 + t * .5, 4.6 - t * 9.4);
      for (let i = 0; i <= 40; i++) pts.push(path(i / 40)); b.add(G.tube(pts, pts.map(() => .09), 4), new THREE.Matrix4().makeTranslation(0, .16, 0), '#67e8f9', { c2: '#c9fbff', glow: 1 });
      for (let i = 0; i < n; i++) {
        const p = path((i + .15) / (n - .6)), r = .98;
        b.add(new THREE.CylinderGeometry(r, r * .92, .16, 6), M(p.x, p.y + .05, p.z, 0, .3 * i, 0), '#4c3f94', { c2: '#6f60bd' }); b.add(new THREE.ConeGeometry(r * .9, .95, 6), M(p.x, p.y - .5, p.z, Math.PI, .3 * i, 0), '#1e1548', { c2: '#4a3a92' });
        const m = new THREE.Mesh(gem[kinds[i]], gemMat(this.u, GEMCOL[[0, 2, 3][i % 3]])); m.material.uniforms.uGlow.value = .08; m.position.set(p.x, p.y + .9, p.z); m.userData = { y: p.y + .9, k: kinds[i], i }; m.scale.setScalar(.66); g.add(m); this.gem.push(m);
      }
      g.add(new THREE.Mesh(b.build(), fm)); S.kristal.top = 1.6;
    }
    { // bunga gergasi filotaksis dikelilingi petak membesar
      const g = S.bunga.g, b = new Builder(52);
      b.add(new THREE.CylinderGeometry(2.7, 2.95, .3, 8), M(0, .12, 0), '#2b2160', { c2: '#6e60b4' }); b.add(new THREE.CylinderGeometry(2.45, 2.45, .05, 8), M(0, .29, 0), '#0f4a46', { c2: '#146055' });
      for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 13 + ring * 8; i++) { const a = i / (13 + ring * 8) * 6.28318, r = 1.75 + ring * .5; b.add(new THREE.OctahedronGeometry(.13), M(Math.cos(a) * r, .42, Math.sin(a) * r, 0, a, 0, 1, 1.7, 1), ring ? '#34d399' : '#67e8f9', { c2: '#eafffb', glow: .9 }); }
      const T = (a, b2, c) => new THREE.Vector3(a, b2, c); b.add(G.tube([T(0, .2, -.3), T(.18, 1.1, -.4), T(0, 2.1, -.15)], [.24, .17, .15], 6), null, '#0d5a4a', { c2: '#2dd4a0', glow: .15 });
      for (let k = 0; k < 5; k++) b.add(new THREE.ConeGeometry(.3, 1.9, 4), M(Math.cos(k * 1.257 + .3) * .95, .75, Math.sin(k * 1.257 + .3) * .95, Math.sin(k * 1.257 + .3) * .95, 0, -Math.cos(k * 1.257 + .3) * .95, 1, 1, .35), '#0c6b58', { c2: '#4ade9a', glow: .12 });
      g.add(new THREE.Mesh(b.build(), fm));
      const h = new Builder(53); G.phylloHead(h, M(), .82, 89, [[21, 1.75, .3, .1, '#4c1d95', '#b06bff', .4], [13, 1.3, .3, .5, '#6d28d9', '#d29bff', .5], [8, .8, .25, .7, '#8b3ff0', '#f3dcff', .6]]);
      const head = new THREE.Mesh(h.build(), fm); head.position.set(0, 2.2, -.1); head.rotation.set(.82, 0, 0); g.add(head); this.head = head; S.bunga.top = 2.6;
    }
    { // tiga cakera batu
      const g = S.arca.g, b = new Builder(54); b.add(new THREE.CylinderGeometry(3.6, 3.9, .3, 6), M(0, .1, 0, 0, .52, 0), '#241a55', { c2: '#5d4fa3' }); b.add(new THREE.CylinderGeometry(3, 3.2, .3, 6), M(0, .38, 0, 0, .52, 0), '#33276e', { c2: '#7a6bc4' });
      this.dials = []; const spec = [[0, 2.75, -.5, 1.95], [-2.55, 1.75, .9, 1.15], [2.55, 1.75, .9, 1.15]];
      spec.forEach(([x, y, z, r], i) => { b.add(new THREE.CylinderGeometry(r * .24, r * .5, y - r * .8, 6), M(x, (y - r * .8) / 2 + .3, z - .1), '#2b2160', { c2: '#6e60b4' }); const yaw = -x * .1; b.add(new THREE.TorusGeometry(r * 1.1, r * .11, 5, 24), M(x, y, z, 0, yaw, 0), '#3a2d80', { c2: '#8d7fd6' }); for (let k = 0; k < 8; k++) { const a = k * .7854; b.add(new THREE.OctahedronGeometry(r * .055), M(x + Math.sin(a) * r * 1.1 * Math.cos(yaw), y + Math.cos(a) * r * 1.1, z + r * .13), '#fbbf24', { glow: 1 }); }
        const d = new THREE.Mesh(this.dg ??= G.dialDisc('solo', '#4a4290', '#2c2460'), fm); d.position.set(x, y, z); d.scale.setScalar(r); d.rotation.set(Math.PI / 2, 0, 0); g.add(d); this.dials.push(d); d.userData.yaw = yaw; });
      g.add(new THREE.Mesh(b.build(), fm)); S.arca.top = 3.6;
    }
  }
  place(portrait) { // susun stesen dan tumbuhan ikut orientasi
    const key = portrait ? 'p' : 'l'; if (key === this.orient) return; this.orient = key; const L = LAY[key], P = this.plants, R = rng(99), cry = this.cry;
    for (const k in P) P[k].n = 0; cry.n = 0; let gi = this.NF; const glow = (x, y, z, c, s, st, th) => { if (gi < this.NF + this.NG) this.pt(gi++, x, y, z, c, s, R() * 6.28, st, 1 + th); };
    const spots = []; const free = (x, z, r) => { for (const q of spots) if (Math.hypot(q[0] - x, q[1] - z) < q[2] + r) return false; spots.push([x, z, r]); return true; };
    const cols = ['#67e8f9', '#b98bff', '#6ee7b7', '#a855f7', '#fbbf24'];
    const plant = (x, z, s, st, th, pick) => {
      const h = height(x, z), y = h - .04; const ph = R() * 6;
      if (h < WATER + .02) { P.lily.put(x, WATER + .03, z, ph, s * (.95 + R() * .5), st, ph, 0, th); glow(x, WATER + .35, z, '#c4a1ff', 1.1 * s, st, th); return; }
      const k = pick ?? Math.floor(R() * 6);
      if (k === 0) { P.flower.put(x, y, z, (R() - .5) * 1.2, s * (.95 + R() * .6), st, ph, .012, th, R() > .4 ? null : '#c5d9ff'); glow(x, y + 1.6 * s, z + .2, '#b56bff', 1.9 * s, st, th); }
      else if (k === 1) { P.bud.put(x, y, z, ph, s * (.9 + R() * .5), st, ph, .015, th); glow(x, y + 1.3 * s, z, '#4be3f5', 1.7 * s, st, th); }
      else if (k === 2) P.fern.put(x, y, z, ph, s * (.8 + R() * .5), st, ph, .015, th);
      else if (k === 3) { P.sap.put(x, y, z, ph, s * (.8 + R() * .45), st, ph, .006, th); glow(x, y + 2 * s, z, '#8f7bff', 2.3 * s, st, th); }
      else if (k === 4) { cry.put(x, y, z, ph, s * (.75 + R() * .55), st, 0, 0, th, cols[Math.floor(R() * 4)]); glow(x, y + .7 * s, z, '#7fd8ff', 1.8 * s, st, th); }
      else { P.shroom.put(x, y, z, ph, s * (.8 + R() * .5), st, 0, 0, th); glow(x, y + .8 * s, z, '#ffd873', 1.2 * s, st, th); }
    };
    for (const t of TYPES) { const [x, z] = L[t], s = this.st[t], y = t === 'kristal' ? WATER : height(x, z); s.p.set(x, y, z); s.g.position.copy(s.p); s.g.rotation.y = portrait ? 0 : t === 'kristal' ? .95 : t === 'arca' ? -.3 : 0; if (t === 'kristal') { for (let i = -3; i <= 3; i++) spots.push(portrait ? [x + Math.sin(i) * 1.2, z + i * 1.2, 2.3] : [x + i * 1.2, z + i * .7, 2.4]); } else spots.push([x, z, t === 'arca' ? 3.7 : 3]); this.u.uPool.value[s.i].set(x, y + 2.6, z + 1.6, .95); }
    const pref = { kristal: [4, 1, 4, 5, 0], bunga: [0, 0, 1, 2, 5], arca: [3, 2, 4, 3, 5] };
    for (const t of TYPES) { const [x, z] = L[t], st = this.st[t].i; let made = 0; for (let k = 0; k < 400 && made < 27; k++) { const a = R() * 6.28, r = 3 + R() * 3.4, px = x + Math.cos(a) * r * (portrait ? .92 : 1.15), pz = z + Math.sin(a) * r; if (free(px, pz, .55)) { plant(px, pz, .82 + R() * .25, st, (made % 3) + (made / 27) * .5 - .25, pref[t][Math.floor(R() * 5)]); made++; } } }
    for (let k = 0, m = 0; k < 600 && m < 58; k++) { const x = (R() - .5) * 36, z = 11 - R() * 33; if (free(x, z, .9)) { plant(x, z, .9 + R() * .6, 3, 0); m++; } }
    for (let k = 0; k < 1500 && P.grass.n < 600; k++) { const x = (R() - .5) * 34, z = 13 - R() * 34, h = height(x, z); if (h < 0) continue; let ok = 1; for (const t of TYPES) if (t !== 'kristal' && Math.hypot(x - L[t][0], z - L[t][1]) < 3) ok = 0; if (ok) P.grass.put(x, h - .04, z, R() * 6, .7 + R() * .9, 3, R() * 6, .05, 0, R() > .7 ? '#b9a4ff' : null); }
    for (const k in P) P[k].end(); cry.end(); const g = this.pts.geometry.attributes; for (let i = gi; i < this.NF + this.NG; i++) g.aK.setX(i, 0); g.position.needsUpdate = g.color.needsUpdate = g.aK.needsUpdate = true;
  }
  update(t, cam, sway) {
    const v = this.vis; for (const k of TYPES) { const g = this.st[k].g; g.visible = v > .01; g.scale.setScalar(Math.max(.001, v)); }
    if (v > .01) {
      for (const m of this.gem) { const d = m.userData; m.position.y = d.y + Math.sin(t * 1.4 + d.i * .9) * .1 * sway; m.rotation.y = d.k === 4 ? Math.sin(t * .7 + d.i) * .5 : .5 + Math.sin(t * .6 + d.i) * .35 * sway; }
      const br = 1 + Math.sin(t * .9) * .035 * sway; this.head.scale.set(br, 1, br); this.head.rotation.set(.82 + Math.sin(t * .5) * .05 * sway, 0, 0);
      for (let i = 0; i < 3; i++) { const d = this.dials[i], step = Math.floor(t / 1.8 + i * .3), f = Math.min(1, ((t / 1.8 + i * .3) % 1) * 2.6), e = f * f * (3 - 2 * f); _q.setFromEuler(_e.set(Math.PI / 2, 0, 0)); d.quaternion.setFromEuler(_e.set(0, d.userData.yaw, 0)).multiply(_q).multiply(_q2.setFromAxisAngle(_y, -(step + e) * (i ? 1.0472 : .7854))); }
    }
    // cahaya udara
    const f = this.fx, q = cam.quaternion; f.begin(); const dim = this.u.uDim.value; _p.copy(this.caveP); _p.y += 2.6; _p.z += 2.5; f.put(_p, q, 9, 8, GLOW, CY, 1, .5 * dim);
    for (let i = 0; i < 5; i++) { _p.set(SH[i][0], SH[i][1], SH[i][2]); _q.setFromEuler(_e.set(0, 0, SH[i][3])); f.put(_p, _q, SH[i][4], 11, BEAM, i % 2 ? MO : VI, 1, (.13 + .05 * Math.sin(t * .4 + i * 2)) * dim, .7); }
    if (v > .01) for (const k of TYPES) { const s = this.st[k], c = this.u.uPoolC.value[s.i]; _p.copy(s.p); _p.y += .32; f.put(_p, FLAT, 5.2, 5.2, GLOW, c, 1, .3 * v); const pr = (t * .22 + s.i * .33) % 1; f.put(_p, FLAT, 3 + pr * 2.4, 3 + pr * 2.4, RING, c, 1, .5 * (1 - pr) * v, .96, 1, 0, 0, 7); _p.y += 1.8; _p.z -= 2.6; f.put(_p, q, 5.6, 5.2, GLOW, c, 1, .22 * v); _p.y += 5; f.put(_p, UP, 1.6, 6.8, BEAM, c, 1, .13 * v, .9); }
    f.end();
  }
}
const _q2 = new THREE.Quaternion(), _y = new THREE.Vector3(0, 1, 0), UP = new THREE.Quaternion(), FLAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)), CY = new THREE.Color('#3fd0ea'), VI = new THREE.Color('#9a7bff'), MO = new THREE.Color('#8fd6ff');
const SH = [[-6, 12, -15, -.3, 2.2], [5, 13, -19, -.22, 2.8], [1, 12, -11, -.34, 1.5], [12, 12, -13, -.28, 2.4], [-12, 12, -9, -.3, 2.2]];
