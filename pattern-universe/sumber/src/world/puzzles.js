// Pentas teka-teki. Semua susun atur dikira dalam PIKSEL skrin, kemudian diunjur ke satah 3D condong,
// supaya kedudukan, kawasan sentuh dan debug() sentiasa tepat pada mana-mana saiz skrin.
import * as THREE from 'three';
import * as G from './geo.js';
import { facetMat, gemMat, pathMat, sparkMat, Quads, GLOW, RING, RECT, NUM, CHEV, TRI } from './mats.js';
import { GEMCOL } from './env.js';

const D2R = Math.PI / 180, C = h => new THREE.Color(h);
const GOLD = C('#ffc53d'), CYAN = C('#67e8f9'), WHITE = C('#ffffff'), LILAC = C('#c9b8ff'), INK = C('#1a1040'), EMER = C('#2fe0a0'), ROSE = C('#ff7a9c'), PURP = C('#b56bff'), DARK = C('#0b0624'), SLATE = C('#8f86c8'), GEMC = GEMCOL.map(C);
const VIEW = { // kamera: kedudukan, dongak (darjah), fov, sudut pandang satah
  kristal: { pos: [0, 9.2, 15.5], pitch: -35, fov: 38, el: 37 }, bunga: { pos: [1, 9.6, 6.5], pitch: -31, fov: 42, el: 76 }, arca: { pos: [.6, 6.6, 4.5], pitch: 1, fov: 46, el: 80 },
};
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), damp = (r, dt) => 1 - Math.exp(-dt * r), smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const back = t => { t = clamp(t, 0, 1); const u = t - 1; return 1 + 2.4 * u * u * u + 1.4 * u * u; };
const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _s = new THREE.Vector3(), _m = new THREE.Matrix4(), _d = new THREE.Vector3(), _c = new THREE.Color();
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);

export class PInst {
  constructor(geo, mat, cap, order) { this.info = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.tint = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3); geo.setAttribute('aInfo', this.info); geo.setAttribute('aTint', this.tint); this.mesh = new THREE.InstancedMesh(geo, mat, cap); this.mesh.frustumCulled = false; this.mesh.renderOrder = order; this.n = 0; this.cap = cap; }
  begin() { this.n = 0; }
  put(p, q, sx, sy, sz, col, glow = 0) { if (this.n >= this.cap || sx < 1e-4) return; const i = this.n++; _m.compose(p, q, _s.set(sx, sy, sz)); _m.toArray(this.mesh.instanceMatrix.array, i * 16); this.info.setXYZW(i, 3, 0, 0, glow); this.tint.setXYZ(i, col.r, col.g, col.b); }
  end() { this.mesh.count = this.n; this.mesh.instanceMatrix.needsUpdate = this.info.needsUpdate = this.tint.needsUpdate = true; }
}

class Sparks {
  constructor(n = 420) {
    this.n = n; this.i = 0; const g = new THREE.BufferGeometry(); this.p = new Float32Array(n * 3); this.c = new Float32Array(n * 3); this.s = new Float32Array(n); this.v = new Float32Array(n * 3); this.l = new Float32Array(n); this.L = new Float32Array(n).fill(1); this.k = new Float32Array(n * 3); this.z = new Float32Array(n);
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.c, 3)); g.setAttribute('aS', new THREE.BufferAttribute(this.s, 1)); this.mesh = new THREE.Points(g, sparkMat()); this.mesh.frustumCulled = false; this.mesh.renderOrder = 30;
  }
  one(x, y, z, vx, vy, vz, col, size, life) { const i = this.i = (this.i + 1) % this.n, j = i * 3; this.p[j] = x; this.p[j + 1] = y; this.p[j + 2] = z; this.v[j] = vx; this.v[j + 1] = vy; this.v[j + 2] = vz; this.k[j] = col.r; this.k[j + 1] = col.g; this.k[j + 2] = col.b; this.z[i] = size; this.l[i] = this.L[i] = life; }
  update(dt, grav, ratio) {
    let any = false; for (let i = 0; i < this.n; i++) { if (this.l[i] <= 0) { this.s[i] = 0; continue; } any = true; const j = i * 3, f = Math.max(0, (this.l[i] -= dt) / this.L[i]), dr = Math.exp(-dt * 2.2); for (let k = 0; k < 3; k++) { this.v[j + k] *= dr; this.p[j + k] += this.v[j + k] * dt; this.c[j + k] = this.k[j + k] * Math.min(1, f * 1.8); } this.v[j + 1] -= grav * dt; this.s[i] = this.z[i] * ratio * (.35 + .65 * f); }
    this.mesh.visible = any; const a = this.mesh.geometry.attributes; a.position.needsUpdate = a.color.needsUpdate = a.aS.needsUpdate = true;
  }
}

class Stage {
  constructor(w, p, cb) {
    this.w = w; this.p = p; this.cb = cb || {}; this.t = 0; this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(40, 1, .1, 400); this.locked = false; this.glow = 0; this.shake = 0; this.dim = 0; this.h1 = -1; this.h2 = 0; this.h2on = false; this.rev = false; this.delay = 0; this.jobs = [];
    this.fm = facetMat(w.pu, { transparent: true, side: THREE.DoubleSide }); this.under = new Quads(240); this.over = new Quads(240); this.under.mesh.renderOrder = 12; this.over.mesh.renderOrder = 22; this.sp = new Sparks(); this.scene.add(this.under.mesh, this.over.mesh, this.sp.mesh);
    this.cbg = new THREE.Vector3(); this.resize();
  }
  pose() { const v = VIEW[this.p.type]; this.cam.position.set(...v.pos); this.cam.quaternion.setFromAxisAngle(X, v.pitch * D2R); this.cam.fov = v.fov; }
  resize() {
    const { W, H } = this.w, c = this.cam, el = (this.p.type === 'bunga' && W > H ? 87 : VIEW[this.p.type].el) * D2R; this.pose(); c.aspect = W / H; c.updateProjectionMatrix(); c.updateMatrixWorld();
    this.W = W; this.H = H; this.tan = Math.tan(c.fov * D2R / 2); this.sin = Math.sin(el); this.f = new THREE.Vector3(0, 0, -1).applyQuaternion(c.quaternion); this.r = new THREE.Vector3(1, 0, 0).applyQuaternion(c.quaternion); this.u = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion);
    this.N = this.u.clone().multiplyScalar(Math.cos(el)).addScaledVector(this.f, -Math.sin(el)); this.P0 = c.position.clone().addScaledVector(this.f, 11); const z = new THREE.Vector3().crossVectors(this.r, this.N);
    this.Q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(this.r, this.N, z)); this.QF = this.Q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(X, -Math.PI / 2)); this.QC = c.quaternion.clone();
    this.ppw = 11 * 2 * this.tan / H; const I = this.w.ins; this.A = { x0: 10, x1: W - 10, y0: I.top + 6, y1: H - I.bottom - 6 }; if (W > 1100) { this.A.x0 = W * .06; this.A.x1 = W * .94; } if (I.right) this.A.x1 = Math.min(this.A.x1, W - I.right - 16); this.layout();
  }
  // piksel -> dunia pada satah (lift px sepanjang normal); this.k = unit dunia per piksel di situ
  at(x, y, lift = 0, out = _p) { const nx = (x / this.W * 2 - 1) * this.tan * this.W / this.H, ny = (1 - y / this.H * 2) * this.tan; _d.copy(this.f).addScaledVector(this.r, nx).addScaledVector(this.u, ny); const s = (_p2.copy(this.P0).addScaledVector(this.N, lift * this.ppw).sub(this.cam.position).dot(this.N)) / _d.dot(this.N); this.k = s * 2 * this.tan / this.H; return out.copy(this.cam.position).addScaledVector(_d, s); }
  flat(q, x, y, lift, rpx, mode, col, add, a, p1, p2, p3, b1, b2, b3) { this.at(x, y, lift); q.put(_p, this.QF, rpx * this.k, rpx * this.k, mode, col, add, a, p1, p2, p3, b1, b2, b3); }
  face(q, x, y, lift, rx, ry, mode, col, add, a, p1, p2, p3, b1, b2, b3, rot = 0) { this.at(x, y, lift); let Q = this.QC; if (rot) Q = _q2.copy(Q).multiply(_q.setFromAxisAngle(Z, rot)); q.put(_p, Q, rx * this.k, ry * this.k, mode, col, add, a, p1, p2, p3, b1, b2, b3); }
  rect(q, x, y, w, h, col, add, a, rad = 3, line = 0, fill = 0, lift = 0) { this.face(q, x, y, lift, w / 2, h / 2, RECT, col, add, a, w / 2, h / 2, Math.min(rad, w / 2, h / 2), line, fill, 0); }
  num(q, x, y, r, n, col, a, ink = 0) { this.face(q, x, y, 2, r, r, NUM, col, 0, a, n, n > 9 ? 1.12 : .98, 0, ink, 0, 0); }
  // kepingan dipetakan terus ke piksel supaya bingkai sentiasa sejajar dengan isi
  slab(m, cx, cy, hh, drop) { const g = m.geometry, P = g.attributes.position, o = m.userData.o ??= P.array.slice(); for (let i = 0; i < P.count; i++) { const h = o[i * 3 + 1]; this.at(cx + o[i * 3] * hh, cy + o[i * 3 + 2] * hh + (h < -.1 ? drop : 0), -4 + h * 30); P.setXYZ(i, _p.x, _p.y, _p.z); } P.needsUpdate = true; { const N = g.attributes.normal, q = this.Q, n0 = m.userData.n ??= N.array.slice(); N.needsUpdate = true; for (let i = 0; i < N.count; i++) { _v.fromArray(n0, i * 3).applyQuaternion(q); N.setXYZ(i, _v.x, _v.y, _v.z); } } m.frustumCulled = false; }
  rise(m, e, px) { m.visible = e > 0; m.position.copy(this.u).multiplyScalar(-(1 - smooth(e)) * px * this.ppw); }
  burst(x, y, lift, col, n = 22, pow = 1) { this.at(x, y, lift, _b); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (1.2 + Math.random() * 3.4) * pow, up = .4 + Math.random() * 1.6; _v.copy(this.r).multiplyScalar(Math.cos(a) * v).addScaledVector(this.u, Math.sin(a) * v + up); this.sp.one(_b.x, _b.y, _b.z, _v.x, _v.y, _v.z, i % 3 ? col : WHITE, 9 + Math.random() * 15, .5 + Math.random() * .75); } }
  trail(x, y, lift, col) { this.at(x, y, lift, _b); const j = .25; this.sp.one(_b.x + (Math.random() - .5) * j, _b.y + (Math.random() - .5) * j, _b.z, (Math.random() - .5) * .5, -.1, 0, col, 7 + Math.random() * 10, .55); }
  after(t, fn) { this.jobs.push({ t: this.t + t, fn }); }
  pop(i) { return back((this.t - this.delay - i * .035) / .5); }
  sound(n) { this.w.sound(n); }
  ribbon(pts, wpx) { // pts [[x,y]..] piksel -> jalur talian cahaya
    const cv = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], 0)), false, 'centripetal'), n = pts.length * 10, P = cv.getSpacedPoints(n), pos = [], uv = [], ix = []; let L = 0;
    P.forEach((q, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1; if (i) L += q.distanceTo(P[i - 1]); for (const s of [-1, 1]) { this.at(q.x - dy / l * wpx * s, q.y + dx / l * wpx * s, 0); pos.push(_p.x, _p.y, _p.z); uv.push(L, s); } if (i < n) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
    if (!this.path) { this.path = new THREE.Mesh(g, pathMat()); this.path.frustumCulled = false; this.path.renderOrder = 9; this.scene.add(this.path); } else { this.path.geometry.dispose(); this.path.geometry = g; }
  }
  tick(dt) {
    this.t += dt; for (let i = this.jobs.length - 1; i >= 0; i--) if (this.jobs[i].t <= this.t) { const j = this.jobs[i]; this.jobs.splice(i, 1); j.fn(); }
    this.glow = Math.max(0, this.glow - dt * .45); this.shake = Math.max(0, this.shake - dt * 1.8); this.h2 += ((this.h2on ? 1 : 0) - this.h2) * damp(5, dt); if (this.h1 >= 0 && (this.h1 += dt) > this.h1len) this.h1 = -1;
    const sh = this.w.calm ? 0 : Math.sin(this.shake * 26) * this.shake * .13; this.scene.position.copy(this.r).multiplyScalar(sh);
    if (this.path) { this.path.material.uniforms.uTime.value = this.t; this.path.material.uniforms.uA.value = smooth((this.t - this.delay) / .8) * .9; }
    this.under.begin(); this.over.begin(); this.update(dt); this.under.end(); this.over.end(); this.sp.update(dt, 1.6, this.w.ratio);
  }
  hint(n) { if (n === 1) { this.h1 = 0; } else this.h2on = true; }
  cancel() {} down() {} move() {} up() {} busy() { return false; }
  dispose() { this.scene.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); this.under.dispose(); this.over.dispose(); }
}
const HOME = [0, 0], _p2 = new THREE.Vector3(), _b = new THREE.Vector3(), _v = new THREE.Vector3();

// susun n petak secara berliku (serpentin) dalam kawasan
function snake(n, x0, x1, y0, y1, ratio, cap, minCols = 2) {
  let best = null; const tie = x1 - x0 > y1 - y0 ? -1 : .5; for (let c = minCols; c <= n; c++) { const r = Math.ceil(n / c), s = Math.min((x1 - x0) / c, (y1 - y0) / r / ratio, cap); if (!best || s > best.s + tie) best = { c, r, s }; }
  const { c, r, s } = best, cw = Math.min((x1 - x0) / c, s * 1.32), ch = Math.min((y1 - y0) / r, s * ratio * 1.25), ox = (x0 + x1) / 2 - cw * c / 2, oy = (y0 + y1) / 2 - ch * r / 2, cells = [];
  for (let i = 0; i < n; i++) { const row = Math.floor(i / c), k = i % c, d = row % 2 ? -1 : 1; cells.push({ x: ox + cw * ((d > 0 ? k : c - 1 - k) + .5), y: oy + ch * (row + .5), row, dir: d }); }
  return { cells, s, cw, ch, cols: c };
}
function snakePath(L, dy) { // titik talian, melengkung di hujung baris
  const a = [], { cells, cw } = L; cells.forEach((q, i) => { const pv = cells[i - 1]; if (pv && pv.row !== q.row) { const e = Math.min(cw * .36, 34) * pv.dir; a.push([pv.x + e, pv.y + dy + (q.y - pv.y) * .28], [pv.x + e, pv.y + dy + (q.y - pv.y) * .72]); } a.push([q.x, q.y + dy]); }); return a;
}

// ==================== KRISTAL ====================
export class Kristal extends Stage {
  constructor(w, p, cb) {
    super(w, p, cb); this.geos = G.gemGeos(); this.st = new PInst(G.stoneTop(), this.fm, 14, 10); this.scene.add(this.st.mesh);
    this.blank = new Set(p.blanks); this.filled = {}; this.gems = []; this.sel = null; this.drag = null; this.sc = {}; this.h1len = 5;
    p.seq.forEach((c, i) => { if (!this.blank.has(i)) this.gems.push(this.mk(c, 'seq', i)); }); p.tray.forEach((c, i) => this.gems.push(this.mk(c, 'tray', i)));
    const m = p.tray.length; this.tray = new THREE.Mesh(G.traySlab(m * 1.04, .3), this.fm); this.tray.renderOrder = 10; this.scene.add(this.tray); this.ready = true; this.layout();
    const q = p.periods; this.multi = p.level > 1 || (q && new Set([q.shape, q.color].filter(v => v > 1)).size > 1); this.sizes = p.seq.some(c => c.size === 0);
  }
  mk(c, kind, i) { const m = new THREE.Mesh(this.geos[c.shape], gemMat(this.w.pu, GEMCOL[c.color], { transparent: true })); m.renderOrder = 16; m.frustumCulled = false; this.scene.add(m); return { c, kind, i, m, x: 0, y: 0, lift: 0, tl: 0, s: 1, ph: i * .8 + (kind === 'tray' ? 3 : 0), grey: 0, g: 0, used: false, k: 1, sh: 0 }; }
  layout() {
    if (!this.ready) return; const p = this.p, n = p.seq.length, A = this.A, m = p.tray.length, land = this.W > this.H; const slot = Math.min(land ? 96 : 76, (this.W - 28) / m); this.slot = slot; const th = this.th = slot * 1.06; this.ty = A.y1 - th / 2 - 2;
    const L = this.L = snake(n, A.x0, A.x1, A.y0, this.ty - th / 2 - (land ? 14 : 12), this.sizes ? 1.42 : p.level > 1 ? 1.34 : 1.26, land ? 128 : 112, 3); this.gr = Math.min(L.s * .285, slot * .37);
    for (const q of L.cells) q.y0 = q.y; if (!land) L.cells.forEach((q, i) => { q.y0 = q.y; q.y += Math.sin(i * 2.1) * Math.min(4, (L.ch - L.s * 1.2) * .3); });
    this.tx = i => this.W / 2 + (i - (m - 1) / 2) * slot; this.ribbon(snakePath(L, L.s * .16), 13); this.slab(this.tray, this.W / 2, this.ty + 1, slot * .5, 7);
    for (const g of this.gems) { const [x, y] = this.home(g); if (this.drag?.g !== g) { g.x = x; g.y = y; } }
  }
  cy(i) { return this.L.cells[i].y - this.L.s * .13; }
  home(g) { const o = HOME; if (g.kind === 'seq') { o[0] = this.L.cells[g.i].x; o[1] = this.cy(g.i); } else { o[0] = this.tx(g.i); o[1] = this.ty - this.slot * .04; } return o; }
  sockets() { return this.p.blanks.filter(i => !this.filled[i]); }
  nearSocket(x, y, r) { let b = -1, bd = r; for (const i of this.p.blanks) if (!this.filled[i]) { const d = Math.hypot(this.L.cells[i].x - x, this.cy(i) + this.L.s * .06 - y); if (d < bd) { bd = d; b = i; } } return b; }
  trayAt(x, y) { let b = null, bd = Math.max(24, this.slot * .56); if (Math.abs(y - this.ty) > this.th * .7) return null; for (const g of this.gems) if (g.kind === 'tray' && !g.used) { const d = Math.abs(this.tx(g.i) - x); if (d < bd) { bd = d; b = g; } } return b; }
  busy() { return !!this.pr?.g; }
  tetap(x, y) { return this.L.cells.some((q, i) => (!this.blank.has(i) || this.filled[i]) && Math.hypot(q.x - x, this.cy(i) - y) < this.L.s * .42); }
  down(x, y) { const g = this.trayAt(x, y); this.pr = { x, y, g, moved: false }; if (g) { g.g = 1; } }
  move(x, y) { const q = this.pr; if (!q) return; if (!q.moved && Math.hypot(x - q.x, y - q.y) > 8) { q.moved = true; if (q.g) { this.drag = { g: q.g, x, y, t: this.t }; this.sel = null; this.sound('pick'); } else if (this.tetap(q.x, q.y)) this.cb.onFixed?.('kristal'); } if (this.drag) { this.drag.x = x; this.drag.y = y; } }
  up(x, y) {
    const q = this.pr; this.pr = null; if (!q) return; const r = Math.max(40, this.L.s * .62);
    if (q.moved && Math.hypot(x - q.x, y - q.y) <= 18) { q.moved = false; this.drag = null; } // jari bergoyang semasa mengetik
    if (this.drag) { const g = this.drag.g; this.drag = null; let i = this.nearSocket(x, y - this.off(), r); if (i < 0) i = this.nearSocket(x, y, r); if (i >= 0) this.tryPlace(g, i); else { this.sound('drop'); if (this.tetap(x, y - this.off()) || this.tetap(x, y)) this.cb.onFixed?.('penuh'); } return; }
    if (q.moved) return; const g = this.trayAt(x, y); if (g) { this.sel = this.sel === g ? null : g; this.sound(this.sel ? 'pick' : 'drop'); return; }
    const i = this.nearSocket(x, y, r); if (i >= 0) { if (this.sel) { const s = this.sel; this.sel = null; this.tryPlace(s, i); } else { this.pulse = 1; this.sound('tap'); this.cb.onFixed?.('kosong'); } } else if (this.tetap(x, y)) this.cb.onFixed?.('kristal');
  }
  cancel() { this.pr = null; this.drag = null; }
  off() { return Math.min(34, this.L.s * .38); }
  tryPlace(g, i) { const ok = this.cb.onPlace ? this.cb.onPlace(i, g.c) : false; if (ok) this.stick(g, i); else { g.hold = i; g.sh = 1; this.after(.34, () => { this.sound('bad'); g.grey = 1; const q = this.L.cells[i]; this.burst(q.x, this.cy(i), 10, SLATE, 9, .5); }); this.after(.75, () => { g.hold = null; }); } }
  stick(g, i) { g.used = true; g.kind = 'seq'; g.i = i; this.filled[i] = g; if (this.sel === g) this.sel = null; this.after(.24, () => { this.sound('drop'); g.g = 1.6; g.k = 1.3; const q = this.L.cells[i]; this.burst(q.x, this.cy(i), 10, GEMC[g.c.color], 26); this.sc[i] = 1; }); }
  solve() { this.sel = null; this.drag = null; let d = 0; for (const i of this.sockets()) { const c = this.p.seq[i]; const g = this.gems.find(q => q.kind === 'tray' && !q.used && !q.res && q.c.shape === c.shape && q.c.color === c.color && q.c.size === c.size) || (() => { const n = this.mk(c, 'tray', 0); this.gems.push(n); [n.x, n.y] = [this.W / 2, this.ty]; return n; })(); g.res = true; this.after(d, () => { if (!this.filled[i]) this.stick(g, i); }); d += .35; } }
  reveal() { this.h2on = this.rev = true; if (this.sockets().length) this.solve(); }
  good() { this.L.cells.forEach((q, i) => this.after(i * .07, () => { const g = this.gems.find(g => g.kind === 'seq' && g.i === i); if (g) { g.g = 1.4; g.k = 1.25; this.burst(q.x, this.cy(i), 10, GEMC[g.c.color], 9, .8); } })); }
  unit() { const p = this.p, n = p.seq.length; return p.period <= n / 2 ? p.period : (p.periods?.shape || p.period); }
  update(dt) {
    const { L, p, t } = this, s = L.s, n = p.seq.length, calm = this.w.calm ? 0 : 1, U = this.under, O = this.over; this.pulse = Math.max(0, (this.pulse || 0) - dt);
    // petunjuk 1: dua unit pertama menyala ikut turutan
    let hi = -1; if (this.h1 >= 0) { const u = this.unit(), k = Math.floor(this.h1 / .32), c = u * 2 + 3; if (k % c < u * 2) hi = k % c; this.h1len = Math.max(5, c * .32 * 2 - .5); }
    this.st.begin(); for (let i = 0; i < n; i++) {
      const q = L.cells[i], e = this.pop(i), b = this.blank.has(i) && !this.filled[i]; this.sc[i] = Math.max(0, (this.sc[i] || 0) - dt * 1.2); this.at(q.x, q.y + s * .13 + Math.sin(t * 1.1 + i) * 1 * calm, 0); const r = s * .4 * this.k * Math.max(0, e); this.st.put(_p, _q.copy(this.Q).multiply(_q2.setFromAxisAngle(Y, i * 1.9)), r, r, r, b ? SKT : i === 0 ? ST0 : ST1, .08 + this.sc[i] + (hi === i ? .8 : 0));
      const y = q.y + s * .13, a = clamp(e, 0, 1);
      if (b) { const pl = .5 + .5 * Math.sin(t * 3), on = this.sel || this.drag ? 1 : 0; this.flat(U, q.x, y, 1, s * .4, GLOW, GOLD, 1, a * (.5 + pl * .3 + on * .25)); this.flat(U, q.x, y, 1, s * .31, RING, GOLD, .6, a * (.75 + pl * .25), .82, .97, 0, t * .5 * calm, 7, 8); this.face(U, q.x, this.cy(i), 6, s * .3, s * .3, GLOW, GOLD, 1, a * (.22 + pl * .2 + this.pulse * .4 + on * .2)); this.face(O, q.x, this.cy(i), 6, s * (.225 + .012 * pl), s * (.225 + .012 * pl), RING, GOLDW, .4, a * (.6 + on * .3), .86, .97, 0, -t * .35 * calm, 7, 12); }
      else { if (i === 0) this.flat(U, q.x, y, 1, s * .36, RING, GOLD, .5, a * .9, .86, .98, 0, 0, 7); }
      this.num(O, q.x, q.y + s * .4, Math.max(9, s * .115), i + 1, i === 0 ? GOLD : b ? GOLDD : CHIP, a, i === 0 || b ? .1 : 1);
      if (hi === i) this.flat(U, q.x, y, 1, s * .44, RING, WHITE, 1, .9, .84, .98, 0, 0, 7);
      if (i < n - 1 && L.cells[i + 1].row === q.row) { const f = (t * .8 + i * .13) % 1; this.face(U, (q.x + L.cells[i + 1].x) / 2, (q.y + L.cells[i + 1].y) / 2 + s * .15, 1, 5.5, 5.5, CHEV, WHITE, .5, a * (.5 + .4 * Math.sin(f * 3.14)), 0, 0, 0, 0, 0, 0, -q.dir * Math.PI / 2); }
    } this.st.end();
    { const e = clamp((t - this.delay - .25) / .5, 0, 1); this.rise(this.tray, e, 60); }
    for (const g of this.gems) {
      const D = this.drag?.g === g, S = this.sel === g; this.home(g); let x = HOME[0], y = HOME[1], lift = 6;
      if (D) { x = this.drag.x; y = this.drag.y - this.off(); lift = 60; } else if (g.hold != null) { x = L.cells[g.hold].x; y = this.cy(g.hold); } else if (S) { y -= this.slot * .13; lift = 30; }
      const rate = D ? 1 - (1 - damp(26, dt)) * clamp(1 - (t - this.drag.t) / .12, 0, 1) : damp(g.used || g.hold != null ? 11 : 9, dt); g.x += (x - g.x) * rate; g.y += (y - g.y) * rate; const dist = Math.hypot(x - g.x, y - g.y); if (!D && dist > 20) lift += Math.min(50, dist * .3); g.lift += (lift - g.lift) * damp(10, dt);
      g.g = Math.max(D ? .55 : S ? .5 + .2 * Math.sin(t * 6) : hi >= 0 && g.kind === 'seq' && g.i === hi ? 1.1 : 0, g.g - dt * 1.5); g.grey = Math.max(0, g.grey - dt * .9); g.k += ((D ? 1.16 : S ? 1.1 : 1) - g.k) * damp(8, dt);
      const e = Math.max(0, g.kind === 'seq' && !g.used ? this.pop(g.i + 2) : g.res && g.used ? 1 : this.pop(g.i * 1.5 + 9)), base = this.gr * (g.c.size === 0 ? .6 : 1) * e * g.k;
      const jx = g.grey > 0 && calm ? Math.sin(t * 42) * g.grey * 5 : 0, bob = D ? 0 : Math.sin(t * 1.7 + g.ph) * 1.4 * calm;
      if (D) { this.trail(g.x, g.y, g.lift, GEMC[g.c.color]); if (Math.random() < .5) this.trail(g.x, g.y, g.lift, WHITE); }
      this.at(g.x + jx, g.y + bob + (g.c.size === 0 ? this.gr * .28 : 0), g.lift); g.m.position.copy(_p); const r = base * this.k * SCL[g.c.shape]; g.m.scale.setScalar(Math.max(1e-4, r)); g.m.visible = r > 1e-3;
      const yaw = YAW[g.c.shape] + Math.sin(t * .8 + g.ph) * (g.c.shape === 4 ? .3 : g.c.shape === 2 ? .1 : .2) * calm + (D ? Math.sin(t * 5) * .15 : 0); g.m.quaternion.copy(this.Q).multiply(_q.setFromAxisAngle(Y, yaw)); if (g.c.shape === 4) g.m.quaternion.multiply(_q.setFromAxisAngle(X, -.42)); else if (g.c.shape === 2) g.m.quaternion.multiply(_q.setFromAxisAngle(X, .06));
      const u = g.m.material.uniforms; u.uGlow.value = .16 + g.g * .75 + this.glow * .4 + .05 * Math.sin(t * 2 + g.ph); u.uGrey.value = g.grey * .85;
      const gx = g.x, gy = D ? g.y : g.kind === 'seq' ? L.cells[g.i].y + s * .13 : g.y + this.slot * .2; this.flat(U, gx, gy, D ? g.lift - 10 : 1, base * (1.5 + g.g * .5), GLOW, GEMC[g.c.color], 1, .5 + g.g * .4);
      if (S) { this.flat(U, this.tx(g.i), this.ty + this.slot * .25, 2, this.slot * .46, RING, WHITE, .5, .95, .86, .98, 0, 0, 7); }
    }
    // petunjuk 2 / penerangan: kurungan setiap unit
    if (this.h2 > .01) {
      const a = this.h2, y0 = s * .6, gap = Math.max(6.5, s * .085); const Q = p.periods || {};
      if (!this.multi) this.band(y0, p.period, 0, a, 4); else { const ps = this.bands ??= [[Q.color, 1], [Q.shape, 2], ...(this.sizes ? [[Q.size, 3]] : [])]; for (let r = 0; r * L.cols < p.seq.length; r++) { const q = L.cells[r * L.cols], e = L.cells[Math.min(p.seq.length, (r + 1) * L.cols) - 1]; this.rect(O, (q.x + e.x) / 2, q.y0 + y0 + (ps.length - 1) * gap / 2 - .5, Math.abs(q.x - e.x) + L.cw, ps.length * gap + 5, DARK, 0, a * .6, 5); } for (let k = 0; k < ps.length; k++) this.band(y0 + k * gap, ps[k][0] || p.period, ps[k][1], a, Math.max(3, gap * .5)); }
    }
  }
  band(dy, per, kind, a, h) {
    const { L, p } = this, O = this.over, n = p.seq.length, pad = L.cw * .13; for (let i = 0; i < n; i++) {
      const q = L.cells[i], st = i % per === 0, en = i % per === per - 1, d = q.dir; let l = q.x - L.cw / 2, r = q.x + L.cw / 2; if (d > 0) { if (st) l += pad; if (en) r -= pad; } else { if (st) r -= pad; if (en) l += pad; }
      const hid = this.blank.has(i) && !this.filled[i], u = Math.floor(i / per), c = p.seq[i]; const col = hid ? SLATE : kind === 0 ? (u % 2 ? CYAN : GOLD) : kind === 1 ? GEMC[c.color] : kind === 2 ? (u % 2 ? SHB : WHITE) : GOLDW, hh = kind === 3 && !hid ? (c.size ? h * 1.4 : h * .4) : h, al = a * (hid ? .4 : 1), y = q.y0 + dy;
      this.rect(O, (l + r) / 2, y, r - l, hh, col, 0, al, 1.5); const e0 = d > 0 ? l : r, e1 = d > 0 ? r : l; if (st) this.rect(O, e0 + d * 1.25, y - h * .4, 2.5, h * 1.9, kind === 1 ? WHITE : col, 0, a, 1); if (en) this.rect(O, e1 - d * 1.25, y - h * .7, 2.5, h * 2, kind === 1 ? WHITE : col, 0, a, 1);
    }
  }
  debug() { return { tray: this.p.tray.map((c, i) => { const g = this.gems.find(g => g.c === c); return { x: this.tx(i), y: this.ty, crystal: c, used: g.used }; }), sockets: this.sockets().map(i => ({ idx: i, x: this.L.cells[i].x, y: this.cy(i) + this.L.s * .06 })), items: this.L.cells.map((q, i) => ({ idx: i, x: q.x, y: this.cy(i) })) }; }
}
const SCL = [1, 1.0, 1.02, 1, 1.12], YAW = [0, .62, .32, .26, 0], SKT = C('#c9a8ff'), ST0 = C('#ffe9b0'), ST1 = C('#d2d0f2'), GOLDW = C('#ffe7a3'), GOLDD = C('#e8b64a'), CHIP = C('#3b2c86'), SHB = C('#9a8cff');

// ==================== BUNGA ====================
const key = c => c[0] + ',' + c[1];
export class Bunga extends Stage {
  constructor(w, p, cb) {
    super(w, p, cb); const { w: gw, h: gh } = p.grid; this.tiles = new PInst(G.tileGeo(), this.fm, gw * gh * 4, 11); this.fl = new PInst(G.bloomGeo(), this.fm, gw * gh * 4, 14); this.scene.add(this.tiles.mesh, this.fl.mesh);
    this.h1len = 6; this.first = p.stages.map(s => new Set(s.map(key))); const level = k => { for (let i = 0; i < 3; i++) if (this.first[i].has(k)) return i; return 3; };
    this.cells = []; const giv = new Set(p.given.map(key)), tar = new Set(p.target.cells.map(key));
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const k = x + ',' + y; this.cells.push({ cell: [x, y], k, given: giv.has(k), on: giv.has(k), e: 0, lv: level(k), t: tar.has(k), px: 0, py: 0, bad: 0, g: 0 }); }
    this.mini = []; p.stages.forEach((s, i) => { const S = this.first[i]; for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const k = x + ',' + y; this.mini.push({ i, x, y, on: S.has(k), lv: level(k), px: 0, py: 0 }); } });
    const mk = r => { const m = new THREE.Mesh(G.traySlab(r, .1), this.fm); m.renderOrder = 10; this.scene.add(m); return m; }; const r = (gw + .5) / (gh + .5); this.slabs = [0, 1, 2, 3].map(() => mk(r)); this.ready = true; this.layout();
  }
  layout() {
    if (!this.ready) return; const { w: gw, h: gh } = this.p.grid, A = this.A, land = this.W > this.H, aw = A.x1 - A.x0, ah = A.y1 - A.y0; let ms, cs, boxes;
    if (land) { const lw = aw * .57; ms = Math.min((lw / 3 - 26) / (gw + .6), ah * .7 / (gh + .6), 30); cs = Math.min((aw * .42) / (gw + .6), ah / (gh + .8), 74); const y = (A.y0 + A.y1) / 2; boxes = [0, 1, 2].map(i => [A.x0 + lw / 3 * (i + .5), y]); boxes.push([A.x0 + aw * .79, y]); }
    else { const gx = 10, sw = (aw - gx * 2) / 3; ms = Math.min((sw - 4) / (gw + .6), ah * .27 / (gh + .6), 20); cs = Math.min(aw / (gw + .55), (ah - ms * (gh + .6) - 34) / (gh + .6), 68); const mh = ms * (gh + .6), bh = cs * (gh + .6), gapY = Math.min(56, (ah - mh - bh) / 3), y = A.y0 + gapY * .7 + mh / 2 + 6; boxes = [0, 1, 2].map(i => [A.x0 + sw * (i + .5) + gx * i, y]); boxes.push([this.W / 2, y + mh / 2 + Math.max(20, gapY) + bh / 2]); }
    this.ms = ms; this.cs = cs; this.boxes = boxes; const [bx, by] = boxes[3]; this.slabs.forEach((m, i) => { const s = i < 3 ? ms : cs; this.slab(m, boxes[i][0], boxes[i][1], (gh + .5) / 2 * s, i < 3 ? 5 : 10); });
    for (const c of this.cells) { c.px = bx + (c.cell[0] - (gw - 1) / 2) * cs; c.py = by - (c.cell[1] - (gh - 1) / 2) * cs; } for (const c of this.mini) { const b = boxes[c.i]; c.px = b[0] + (c.x - (gw - 1) / 2) * ms; c.py = b[1] - (c.y - (gh - 1) / 2) * ms; }
  }
  hit(x, y) { const { w, h } = this.p.grid, [bx, by] = this.boxes[3], cs = this.cs, i = Math.floor((x - bx) / cs + w / 2), j = Math.floor(-(y - by) / cs + h / 2); return i >= 0 && j >= 0 && i < w && j < h ? this.cells[j * w + i] : null; }
  busy() { return !!this.paint?.c; }
  // Ketik: tanam atau cabut satu petak. Sapu: sentiasa menanam, walaupun bermula di petak yang sudah menyala atau di luar grid.
  down(x, y) { const c = this.hit(x, y); this.paint = { c, x, y, x0: x, y0: y, sapu: false, cabut: !!c && !c.given && c.on }; if (!c) return; c.g = 1; if (c.given) this.sound('tap'); else if (!c.on) this.set(c, true); }
  move(x, y) { const P = this.paint; if (!P) return; if (!P.sapu) { if (Math.hypot(x - P.x0, y - P.y0) < Math.max(12, this.cs * .3)) return; P.sapu = true; } const n = Math.ceil(Math.hypot(x - P.x, y - P.y) / (this.cs * .4)) || 1; for (let i = 1; i <= n; i++) { const c = this.hit(P.x + (x - P.x) * i / n, P.y + (y - P.y) * i / n); if (c) P.c = c; if (c && !c.given && !c.on) this.set(c, true); } P.x = x; P.y = y; }
  up() { const P = this.paint; this.paint = null; if (!P?.c || P.sapu) return; if (P.cabut) this.set(P.c, false); else if (P.c.given) this.cb.onFixed?.('petak'); } cancel() { this.paint = null; }
  set(c, on, quiet) { c.on = on; c.bad = 0; if (on) { c.g = 1; this.burst(c.px, c.py, 8, PURP, 8, .5); } this.sound(on ? 'grow' : 'drop'); if (!quiet) this.cb.onCells?.(this.filled()); }
  filled() { return this.cells.filter(c => c.on).map(c => [c.cell[0], c.cell[1]]); }
  bad(info) { const E = new Set((info?.extra || []).map(key)); for (const c of this.cells) if (E.has(c.k)) c.bad = 3; }
  good() { let i = 0; for (const c of this.cells) if (c.on) this.after(.04 * i++, () => { c.g = 1.6; this.burst(c.px, c.py, 8, c.given ? EMER : GOLD, 5, .7); }); }
  solve() { let i = 0; for (const c of this.cells) if (c.on !== c.t) this.after(.09 * i++, () => { if (c.on !== c.t) this.set(c, c.t, true); }); }
  reveal() { this.h2on = this.rev = true; if (this.cells.some(c => c.on !== c.t)) this.solve(); }
  update(dt) {
    const { t, cs, ms } = this, calm = this.w.calm ? 0 : 1, U = this.under, O = this.over, T = this.tiles, F = this.fl; let act = -1; if (this.h1 >= 0) act = Math.floor(this.h1 / .8) % 4;
    const { w: gw, h: gh } = this.p.grid;
    this.slabs.forEach((m, i) => { const [x, y] = this.boxes[i], s = i < 3 ? ms : cs, e = clamp((t - this.delay - i * .08) / .5, 0, 1); this.rise(m, e, 70); const nx = x - (gw + .5) / 2 * s + (i < 3 ? 5 : 7), ny = y - (gh + .5) / 2 * s - (i < 3 ? 2 : 1), nr = i < 3 ? 11 : 14; this.num(O, nx, ny, nr, i + 1, i < 3 ? act === i ? WHITE : CHIP2 : GOLD, clamp(e, 0, 1), i < 3 && act !== i ? 1 : .1); if (act === i) this.rect(U, x, y, (gw + .9) * s, (gh + .9) * s, GOLDW, .7, .9, 10, 2.5, 0); });
    this.rect(U, this.boxes[3][0], this.boxes[3][1], (gw + .72) * cs, (gh + .72) * cs, GOLD, .7, (.32 + .12 * Math.sin(t * 2)) * smooth(t - this.delay), 12, 2, 0);
    for (let i = 0; i < 2; i++) { const a = this.boxes[i], b = this.boxes[i + 1]; this.face(O, (a[0] + b[0]) / 2, a[1], 4, 9, 9, CHEV, GOLDW, .4, .9 * smooth(t - this.delay), 0, 0, 0, 0, 0, 0, -Math.PI / 2); }
    { const L = this.W > this.H, a = this.boxes[2], b = this.boxes[3], mx = L ? (a[0] + ms * gw / 2 + b[0] - cs * gw / 2) / 2 : this.W / 2, my = L ? a[1] : (a[1] + ms * gh / 2 + b[1] - cs * gh / 2) / 2; this.face(O, mx, my + Math.sin(t * 3) * 1.5 * calm, 4, 11, 11, CHEV, GOLDW, .4, .9 * smooth(t - this.delay), 0, 0, 0, 0, 0, 0, L ? -Math.PI / 2 : Math.PI); }
    T.begin(); F.begin(); const h2 = this.h2;
    for (const c of this.mini) { const e = clamp((t - this.delay - .1 - c.i * .12 - (c.x + c.y) * .02) / .4, 0, 1); if (e <= 0) continue; this.at(c.px, c.py, 0); const s = ms * this.k * smooth(e); _c.copy(c.on ? TON : TOFF); if (c.on && h2 > .01) _c.lerp(_t.copy(LVC[c.lv]).multiplyScalar(.55), h2); T.put(_p, this.Q, s, s, s / this.sin, _c, act === c.i && c.on ? .5 : 0); if (c.on) { _c.copy(FST).lerp(LVC[c.lv], h2); this.at(c.px, c.py, 2); F.put(_p, this.Q, s * 1.02, s, s * 1.02 / this.sin, _c, (act === c.i ? .8 : .3)); } }
    const Bk = .6 + .4 * Math.sin(t * 9);
    for (const c of this.cells) {
      const e = clamp((t - this.delay - .3 - (c.cell[0] + c.cell[1]) * .025) / .45, 0, 1); if (e <= 0) continue; c.e += ((c.on ? 1 : 0) - c.e) * damp(c.on ? 11 : 16, dt); c.g = Math.max(0, c.g - dt * 1.4); c.bad = Math.max(0, c.bad - dt);
      const blink = c.bad > 0 ? Bk * Math.min(1, c.bad * 2) : 0, col = c.given ? GIV : NEW; this.at(c.px, c.py, c.on ? 1.5 : 0); const s = cs * this.k * smooth(e); _c.copy(c.on ? c.given ? TGIV : TNEW : TOFF2); if (h2 > .01 && c.on && c.t && (c.given || this.rev)) _c.lerp(_t.copy(LVC[c.lv]).multiplyScalar(.5), h2); if (blink) _c.lerp(ROSE, blink); T.put(_p, this.Q, s, s, s / this.sin, _c, c.g * .5);
      if (c.e > .02) { _c.copy(col); if (h2 > .01 && c.t && (c.given || this.rev)) _c.lerp(LVC[c.lv], h2); if (blink) _c.lerp(ROSE, blink); this.at(c.px, c.py, 3); const k = s * 1.04 * (c.e + Math.sin(c.e * 3.14) * .25) * (1 + Math.sin(t * 1.5 + c.px + c.py) * .02 * calm), wob = c.given ? Math.sin(c.g * 18) * c.g * .15 : (1 - c.e) * 2; F.put(_p, _q.copy(this.Q).multiply(_q2.setFromAxisAngle(Y, wob)), k, k, k, _c, .28 + c.g * .5 + this.glow * .3); this.flat(U, c.px, c.py, 1, cs * (.62 + c.g * .3), GLOW, _c, 1, (.32 + c.g * .4) * c.e); }
      else if (!c.on) this.flat(U, c.px, c.py, 1, cs * .1, GLOW, LILAC, 1, .55 * e);
    } T.end(); F.end();
  }
  debug() { return { cells: this.cells.map(c => ({ x: c.px, y: c.py, cell: [...c.cell], on: c.on, given: c.given })), size: this.cs, stages: this.boxes.slice(0, 3).map(b => ({ x: b[0], y: b[1] })) }; }
}
const _t = new THREE.Color(), TON = C('#1d6a68'), TOFF = C('#40347c'), TOFF2 = C('#6a5fa0'), TGIV = C('#177a70'), TNEW = C('#6a3bb8'), FST = C('#3df0b4'), GIV = C('#2ee6b0'), NEW = C('#c98bff'), CHIP2 = C('#4b3a9e'), LVC = ['#67e8f9', '#10d090', '#ffb92e', '#c07bff'].map(C);

// ==================== ARCA ====================
const mod = a => ((a % 360) + 360) % 360, sgn = a => { a = mod(a); return a > 180 ? a - 360 : a; };
function deltas(list) { // pilih arah pusingan yang konsisten untuk lengkung
  const d = []; for (let i = 1; i < list.length; i++) d.push(mod(list[i] - list[i - 1])); if (d.every(v => v === d[0])) return d.map(sgn);
  const ap = a => a.every((v, i) => i < 2 || v - a[i - 1] === a[1] - a[0]) && a[1] > a[0]; if (ap(d)) return d; const n = d.map(v => mod(-v)); if (ap(n)) return n.map(v => -v); return d.map(sgn);
}
export class Arca extends Stage {
  constructor(w, p, cb) {
    super(w, p, cb); const n = p.items.length; this.two = p.items.some(i => i.inner != null); this.h1len = 6; const nt = p.snap % 45 === 0 ? 8 : p.snap % 30 === 0 ? 12 : 24;
    this.bs = new PInst(G.dialBase(nt), this.fm, n, 10); this.od = new PInst(G.dialDisc(this.two ? 'outer' : 'solo'), this.fm, n, 13); this.scene.add(this.bs.mesh, this.od.mesh); if (this.two) { this.id = new PInst(G.dialDisc('inner'), this.fm, n, 13); this.scene.add(this.id.mesh); }
    const B = new Set(p.blanks); this.d = p.items.map((it, i) => { const b = B.has(i), s = b ? p.start : it; return { i, b, o: s.outer, n: s.inner ?? 0, vo: s.outer, vn: s.inner ?? 0, x: 0, y: 0, wrong: 0, g: 0, act: 0 }; });
    this.do = deltas(p.items.map(i => i.outer)); this.dn = this.two ? deltas(p.items.map(i => i.inner)) : null; this.ready = true; this.layout();
  }
  layout() { if (!this.ready) return; const A = this.A, land = this.W > this.H, L = this.L = snake(this.d.length, A.x0, A.x1, A.y0, A.y1, 1.06, land ? 230 : 190); this.R = L.s * .4; if (!land && L.cells.length % L.cols === 1) { const q = L.cells[L.cells.length - 1]; q.x = q.x + (this.W / 2 - q.x) * .5; } this.d.forEach((d, i) => { d.x = L.cells[i].x; d.y = L.cells[i].y + 3; }); this.ribbon(snakePath(L, 3), 12); }
  find(x, y) { for (const d of this.d) if (d.b) { const r = Math.hypot(x - d.x, y - d.y); if (r < Math.max(this.R * 1.24, 24)) return [d, r]; } return null; }
  busy() { return !!this.g; }
  down(x, y) { const f = this.find(x, y); if (!f) { if (this.d.some(d => Math.hypot(x - d.x, y - d.y) < this.R)) this.cb.onFixed?.('arca'); return; } const [d, r] = f, inn = this.two && r < this.R * .48, tengah = r < (this.two ? 10 : Math.max(12, this.R * .28)); this.g = { d, inn, tengah, a: tengah ? null : Math.atan2(x - d.x, d.y - y), acc: 0, s: inn ? d.n : d.o, last: 0, x, y, far: 0, t: performance.now() }; d.wrong = 0; this.sound('pick'); }
  move(x, y) { const g = this.g; if (!g) return; const d = g.d; g.far = Math.max(g.far, Math.hypot(x - g.x, y - g.y)); if (Math.hypot(x - d.x, y - d.y) < 12) { g.a = null; return; } const a = Math.atan2(x - d.x, d.y - y); if (g.tengah) { g.tengah = false; g.acc = sgn(a / D2R - g.s); } else if (g.a != null) { let v = a - g.a; v -= Math.round(v / 6.28318) * 6.28318; g.acc += v / D2R; } g.a = a; const sn = this.p.snap; let k = g.last; if (Math.abs(g.acc - k * sn) > sn / 2 + 4) k = Math.round(g.acc / sn); this.show(g, g.s + g.acc); if (k !== g.last) { g.last = k; this.put(g, g.s + k * sn); } }
  show(g, v) { if (g.inn) g.d.vn = v; else g.d.vo = v; }
  put(g, v) { if (g.inn) g.d.n = v; else g.d.o = v; this.sound('turn'); this.cb.onAngles?.(this.angles()); }
  up() { const g = this.g; this.g = null; if (!g) return; if (g.far < 12 && g.last === 0) { if (performance.now() - g.t < 600) this.put(g, g.s + this.p.snap); } else this.sound('drop'); g.d.g = .6; }
  cancel() { this.g = null; }
  angles() { const o = {}; for (const d of this.d) if (d.b) o[d.i] = { outer: Math.round(mod(d.o)) % 360, inner: this.two ? Math.round(mod(d.n)) % 360 : null }; return o; }
  bad(info) { for (const i of info?.wrong || []) if (this.d[i]) this.d[i].wrong = 2.6; }
  good() { this.d.forEach((d, i) => this.after(i * .12, () => { d.g = 1.4; this.burst(d.x, d.y, 12, i % 2 ? CYAN : GOLD, 16, 1.1); })); }
  solve() { this.g = null; this.d.filter(d => d.b).forEach((d, k) => this.after(k * .3, () => { const it = this.p.items[d.i]; d.o += sgn(it.outer - d.o); if (this.two) d.n += sgn(it.inner - d.n); d.wrong = 0; d.g = 1; this.sound('turn'); })); }
  reveal() { this.h2on = this.rev = true; if (this.d.some(d => d.b && (mod(d.o) !== mod(this.p.items[d.i].outer) || (this.two && mod(d.n) !== mod(this.p.items[d.i].inner))))) this.solve(); }
  update(dt) {
    const { t, R } = this, U = this.under, O = this.over, n = this.d.length, calm = this.w.calm ? 0 : 1; this.bs.begin(); this.od.begin(); this.id?.begin(); const step = this.h1 >= 0 ? Math.floor(this.h1 / 1.1) % (n - 1) : -1; if (this.h1 >= 0) this.h1len = Math.max(5, (n - 1) * 1.1);
    for (const d of this.d) {
      const a = Math.max(0, this.pop(d.i * 3)), al = clamp(a, 0, 1), drag = this.g?.d === d; if (!(drag && !this.g.inn)) d.vo += (d.o - d.vo) * damp(12, dt); if (!(drag && this.g.inn)) d.vn += (d.n - d.vn) * damp(12, dt); d.g = Math.max(0, d.g - dt * 1.2); d.wrong = Math.max(0, d.wrong - dt); d.act += ((drag ? 1 : 0) - d.act) * damp(10, dt);
      const hl = step >= 0 && (d.i === step || d.i === step + 1) ? .6 : 0, wr = d.wrong > 0 ? .5 + .5 * Math.sin(t * 10) : 0, jx = d.wrong > 2 && calm ? Math.sin(t * 40) * 3 : 0; this.at(d.x + jx, d.y, d.act * 8); const r = R * this.k * a; if (r < 1e-4) continue;
      this.bs.put(_p, this.Q, r, r, r, d.b ? BB : BN, d.g * .4); const col = wr > 0 ? _c.copy(d.b ? DB : DN).lerp(ROSE, wr * .8) : d.b ? DB : DN;
      _q.copy(this.Q).multiply(_q2.setFromAxisAngle(Y, -d.vo * D2R)); this.od.put(_p, _q, r, r, r, col, .02 + d.g * .4 + hl + (drag && !this.g.inn ? .22 : 0) + this.glow * .3);
      if (this.two) { _q.copy(this.Q).multiply(_q2.setFromAxisAngle(Y, -d.vn * D2R)); this.id.put(_p, _q, r, r, r, wr > 0 ? col : d.b ? IB : IN, .02 + d.g * .4 + hl + (drag && this.g.inn ? .22 : 0) + this.glow * .3); }
      const pl = .5 + .5 * Math.sin(t * 2.6 + d.i); this.flat(U, d.x, d.y, -4, R * 1.7, GLOW, d.b ? GOLD : VIO, 1, al * (d.b ? .5 + pl * .25 : .34) + d.g * .3); if (d.b) { this.flat(O, d.x, d.y, 2, R * 1.22, RING, GOLD, .5, al * (.65 + .35 * pl) * (this.glow > .1 ? .4 : 1), .955, .995, 0, 0, 7); if (!drag && this.glow < .1 && !this.rev) { const s0 = t * .9 * calm; for (let k = 0; k < 2; k++) this.flat(O, d.x, d.y, 2, R * 1.22, RING, WHITE, .6, al * .8, .945, 1, 0, s0 + k * 3.1416, .55); } }
      if (d.wrong > 0) this.flat(O, d.x, d.y, 2, R * 1.22, RING, ROSE, .2, Math.min(1, d.wrong), .93, 1, 0, 0, 7);
      if (hl) this.flat(O, d.x, d.y, 2, R * 1.2, RING, WHITE, .6, .9, .95, 1, 0, 0, 7);
      const nr = Math.max(10, R * .16), ny = Math.max(this.A.y0 + nr - 4, d.y - R * .93 - nr * .3); this.num(O, d.x - R * .93 - nr * .3, ny, nr, d.i + 1, d.b ? GOLD : CHIP, al, d.b ? .1 : 1);
      // lengkung sudut daripada arca sebelumnya
      if (d.i > 0) { const pv = this.d[d.i - 1], known = this.rev || (!d.b && !pv.b); let k = known ? this.h2 : 0, f = 1; if (step === d.i - 1 && known !== false) { k = Math.max(k, .95); f = smooth((this.h1 % 1.1) / .7); } else if (known && this.h2on) f = smooth((t * .45 + d.i * .1) % 1.6 / .8); if (k > .02) { this.arc(d, this.p.items[d.i - 1].outer, this.do[d.i - 1], f, k, 1.135, .1, GOLD); if (this.two) this.arc(d, this.p.items[d.i - 1].inner, this.dn[d.i - 1], f, k, .635, .085, CYAN); } }
    } this.bs.end(); this.od.end(); this.id?.end();
  }
  arc(d, from, dl, f, a, rad, w, col) { // dari arah arca sebelumnya (titik) hingga arah arca ini (mata panah)
    const { R } = this, O = this.over, a0 = from * D2R, sw = dl * f * D2R, up = 7; if (Math.abs(dl) < .5) return; const r = rad * R, in0 = 1 - w / rad, hd = Math.min(Math.abs(sw) * .5, w * 1.1 / rad), sg = Math.sign(dl), rm = r - w * R / 2;
    this.flat(O, d.x, d.y, up, r + 1.5, RING, INK, 0, a * .8, in0 - .02, 1, 0, a0, dl * D2R); this.flat(O, d.x, d.y, up, r, RING, col, 0, a, in0, .985, 0, a0, (sw - sg * hd) || .01);
    const an = a0 + sw - sg * hd * .8, q = (an, s, rot, m, c) => { this.at(d.x + Math.sin(an) * rm, d.y - Math.cos(an) * rm * this.sin, up); O.put(_p, _q.copy(this.QF).multiply(_q2.setFromAxisAngle(Z, rot)), s * this.k, s * this.k, m, c, 0, a); };
    q(an, w * R * 1.5, -an - sg * Math.PI / 2, TRI, WHITE); this.at(d.x, d.y, up); q(a0, w * R * .75, 0, RING, WHITE);
  }
  debug() { return { dials: this.d.map(d => ({ idx: d.i, x: d.x, y: d.y, rOuter: this.R * (this.two ? .78 : .7), rInner: this.two ? this.R * .3 : null, R: this.R, blank: d.b, outer: Math.round(mod(d.o)) % 360, inner: this.two ? Math.round(mod(d.n)) % 360 : null })) }; }
}
const BB = C('#c79bff'), BN = C('#b3b6d0'), DB = C('#c99cff'), DN = C('#b4bbd2'), IB = C('#8a62d8'), IN = C('#62809e'), VIO = C('#6b5cff');
