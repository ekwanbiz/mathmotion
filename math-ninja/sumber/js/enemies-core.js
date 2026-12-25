// Teras musuh: pembina geometri setiap tulang, sistem pose + klip kerangka kekunci, denyar, fasa.
// Semua putaran tulang berjujukan YXZ. Tangan kanan di -X (model hadap +Z). Nilai pose: [rx,ry,rz, px,py,pz, skala] relatif kepada rehat.
import * as THREE from '../vendor/three.module.min.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';

const N = 7, sm = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

// ---- bentuk asas ----
export const G = {
  // kotak tirus: tw/td = skala muka atas
  box(w, h, d, tw = 1, td = tw) { const g = new THREE.BoxGeometry(w, h, d), p = g.attributes.position; if (tw !== 1 || td !== 1) { for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setX(i, p.getX(i) * tw); p.setZ(i, p.getZ(i) * td); } g.computeVertexNormals(); } return g; },
  cyl: (rt, rb, h, n = 10, open = false) => new THREE.CylinderGeometry(rt, rb, h, n, 1, open),
  cone: (r, h, n = 8) => new THREE.ConeGeometry(r, h, n),
  ball: (r, w = 12, h = 9) => new THREE.SphereGeometry(r, w, h),
  half: (r, w = 12, h = 6, a = Math.PI / 2) => new THREE.SphereGeometry(r, w, h, 0, Math.PI * 2, 0, a),
  tor: (r, t, n = 16, m = 6, arc = Math.PI * 2) => new THREE.TorusGeometry(r, t, m, n, arc),
  ring: (r, t, n = 16, m = 5) => new THREE.TorusGeometry(r, t, m, n).rotateX(Math.PI / 2), // gelang mendatar
  lathe: (pts, n = 14) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n),
  // batu bersegi; bintik tetap supaya bucu tidak pecah
  rock(r, d = 1, amt = .22, seed = 1) { const g = new THREE.IcosahedronGeometry(r, d), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = v => Math.round(v / r * 50), h = Math.sin(q(x) * 12.9 + q(y) * 78.2 + q(z) * 37.7 + seed * 5.1) * 437.5, k = 1 - amt * (h - Math.floor(h)); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; },
  // tiub tirus melalui titik [x,y,z,jejari]
  tube(pts, n = 7) {
    const pos = [], idx = [], T = new THREE.Vector3(), U = new THREE.Vector3(), V = new THREE.Vector3(), up = new THREE.Vector3(0, 0, 1), L = pts.length;
    pts.forEach((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(L - 1, i + 1)]; T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); if (i === 0 && Math.abs(T.z) > .9) up.set(0, 1, 0);
      U.crossVectors(up, T).normalize(); V.crossVectors(T, U); for (let j = 0; j < n; j++) { const f = j / n * 6.28318, c = Math.cos(f) * q[3], s = Math.sin(f) * q[3]; pos.push(q[0] + U.x * c + V.x * s, q[1] + U.y * c + V.y * s, q[2] + U.z * c + V.z * s); } });
    for (let i = 0; i < L - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; idx.push(a, b, a + n, b, b + n, a + n); }
    for (const [o, i] of [[0, 0], [(L - 1) * n, L - 1]]) if (pts[i][3] > .004) { const c = pos.length / 3; pos.push(pts[i][0], pts[i][1], pts[i][2]); for (let j = 0; j < n; j++) i ? idx.push(o + j, o + (j + 1) % n, c) : idx.push(o + (j + 1) % n, o + j, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  },
  // bilah melengkung sepanjang +Y
  blade: (len, w = .05, curve = .08) => { const p = []; for (let i = 0; i <= 6; i++) { const u = i / 6; p.push([0, u * len, -curve * u * u, i === 6 ? .001 : w * (1 - .25 * u)]); } return G.tube(p, 4).scale(.3, 1, 1); },
  // poligon segi tiga bebas (sayap, bendera)
  tri(pts, tris) { const a = []; for (const t of tris) for (const i of t) a.push(...pts[i]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); g.computeVertexNormals(); return g; },
  // hujung kain koyak pada lathe bersegmen n
  hem(g, n, amp) { const p = g.attributes.position; g.computeBoundingBox(); const y0 = g.boundingBox.min.y + .001; for (let i = 0; i < p.count; i++) if (p.getY(i) <= y0) { const k = Math.round(Math.atan2(p.getX(i), p.getZ(i)) / 6.28318 * n + n) % n; p.setY(i, p.getY(i) + (k % 2 ? amp : amp * .3 * (k % 4 ? 1 : 0))); } g.computeVertexNormals(); return g; },
  // lidah api keliling: bawah terang, atas pudar (untuk bahan aura)
  flames(r, h, n = 14, flare = 1.25) { const a = []; for (let i = 0; i < n; i++) { const f0 = i / n * 6.28318, f1 = (i + 1) / n * 6.28318, fm = (f0 + f1) / 2 + .1, H = h * (.6 + .4 * Math.abs(Math.sin(i * 2.7))); a.push(Math.cos(f0) * r, 0, Math.sin(f0) * r, Math.cos(f1) * r, 0, Math.sin(f1) * r, Math.cos(fm) * r * flare, H, Math.sin(fm) * r * flare); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); g.computeVertexNormals(); return g; },
};

const _c0 = new THREE.Color(), _c1 = new THREE.Color(), _c = new THREE.Color(), _o = new THREE.Object3D(); _o.rotation.order = 'YXZ';

class Builder {
  constructor(rig) { this.rig = rig; this.lists = new Map(); }
  // tulang baharu. s=0 -> tersembunyi sehingga klip/asas menaikkan skala (skala = nilai pose ke-7)
  bone(name, parent, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) {
    const g = new THREE.Group(); g.name = name; g.rotation.order = 'YXZ'; const b = { g, r: [rx, ry, rz, x, y, z, s], v: new Float32Array(N), out: new Float32Array(N), snap: new Float32Array(N) };
    this.rig.bones[name] = b; this.rig.list.push(b); (parent ? this.rig.bones[parent].g : this.rig.group).add(g); return this;
  }
  // tambah geometri pada tulang. col = hex atau [bawah, atas] (gradien ikut Y setempat); s = nombor atau [x,y,z]; mat solid|glow|aura
  a(bone, geo, col, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, mat = 'solid') {
    const g = geo.index ? geo.toNonIndexed() : geo; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    const p = g.attributes.position, n = p.count, c = new Float32Array(n * 3), two = Array.isArray(col); _c0.set(two ? col[0] : col); _c1.set(two ? col[1] : col);
    let lo = 0, hi = 1; if (two) { g.computeBoundingBox(); lo = g.boundingBox.min.y; hi = Math.max(lo + 1e-4, g.boundingBox.max.y); }
    for (let i = 0; i < n; i++) { _c.lerpColors(_c0, _c1, (p.getY(i) - lo) / (hi - lo)); c[i * 3] = _c.r; c[i * 3 + 1] = _c.g; c[i * 3 + 2] = _c.b; }
    _o.position.set(x, y, z); _o.rotation.set(rx, ry, rz); Array.isArray(s) ? _o.scale.set(...s) : _o.scale.setScalar(s); _o.updateMatrix(); g.applyMatrix4(_o.matrix);
    if (mat === 'solid') { const q = g.attributes.normal; for (let i = 0; i < n; i++) { const k = .8 + .2 * Math.min(1, q.getY(i) + 1); c[i * 3] *= k; c[i * 3 + 1] *= k; c[i * 3 + 2] *= k; } } // teduhan palsu di bawah
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); const k = bone + '|' + mat; (this.lists.get(k) || this.lists.set(k, []).get(k)).push(g); return this;
  }
  // mata: sklera menyala + anak mata + kelopak marah
  eye(bone, x, y, z, r, white, pupil, tilt = .35, lid = null, ry = 0) {
    const s = Math.sign(x) || 1; this.a(bone, G.ball(r, 8, 6), white, x, y, z, 0, ry || s * .3, s * tilt, [1.25, .85, .5], 'glow'); this.a(bone, G.ball(r * .48, 6, 5), pupil, x - s * r * .22, y - r * .05, z + r * .42, 0, 0, 0, [.8, 1.1, .5], 'glow');
    if (lid !== null) this.a(bone, G.box(r * 3, r * .7, r * 1.1, .8), lid, x, y + r * .95, z + r * .12, 0, ry || s * .3, s * tilt); return this;
  }
  finish() {
    for (const [k, list] of this.lists) { const [bone, mat] = k.split('|'), m = new THREE.Mesh(mergeGeometries(list), this.rig.mats[mat]); list.forEach(g => g.dispose()); m.castShadow = mat === 'solid' || (mat === 'glow' && !!this.rig.def.glowCast); m.receiveShadow = mat === 'solid'; if (mat === 'aura') m.renderOrder = 4; this.rig.bones[bone].g.add(m); this.rig.meshes++; }
  }
}

// klip: K(tempoh, saatPukulan|null, [[masa,{tulang:pose},'in'?],...], {hold, shake:[t0,t1,amp]})
export const K = (dur, hit, keys, o = {}) => ({ dur, hit, keys, ...o });

export class Rig {
  constructor(type, def) {
    this.type = type; this.def = def; this.radius = def.radius; this.height = def.height; this.boss = !!def.boss; this.group = new THREE.Group(); this.group.name = type;
    this.bones = {}; this.list = []; this.meshes = 0; this.phase = 1; this.current = null; this.dead = false; this._gone = false;
    this.mats = { solid: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, flatShading: !!def.flat }), glow: new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }),
      aura: new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }) };
    const b = new Builder(this); b.bone('root', null, 0, 0, 0, 0, 0, 0, def.scale || 1); def.build(b, this); b.finish();
    if (def.boss) for (const m of Object.values(this.mats)) m.color.setRGB(1, 1, 1);
    this.clips = {}; for (const [n, c] of Object.entries(def.clips)) this.clips[n] = this._compile(c);
    this.t = Math.random() * 9; this.dt = 0; this.ph = Math.random() * 6; this.w = 0; this.bt = 0; this._clip = null; this._ct = 0; this._cb = null; this._hitDone = true; this._endDone = true; this._x = 1; this._xd = .1;
    this._fl = 0; this._fd = 1; this._fc = new THREE.Color(); this._em = new THREE.Color(0); this._gl = new THREE.Color(1, 1, 1); this._emT = new THREE.Color(0); this._glT = new THREE.Color(1, 1, 1); this._pulse = 0;
    this.update(0, {}); this._x = 1;
  }
  get busy() { return !!this._clip && !this._endDone; }
  _compile(c) {
    const m = new Map(); for (const [t, pose, ease] of c.keys) for (const n in pose) { const b = this.bones[n]; if (!b) continue; const v = new Float32Array(N); v.set(pose[n]); let q = m.get(b); if (!q) m.set(b, q = { b, k: [] }); q.k.push({ t, v, e: ease === 'in' }); }
    return { ...c, tracks: [...m.values()] };
  }
  // pose asas (panggil dari def.base)
  P(n, rx = 0, ry = 0, rz = 0, px = 0, py = 0, pz = 0, s = 0) { const b = this.bones[n]; if (!b) return; const v = b.v; v[0] += rx; v[1] += ry; v[2] += rz; v[3] += px; v[4] += py; v[5] += pz; v[6] += s; }
  pose(map, k) { for (const n in map) { const b = this.bones[n], a = map[n]; if (b) for (let i = 0; i < a.length; i++) b.v[i] += a[i] * k; } }

  play(name, cb = {}) {
    const c = this.clips[name]; if (this._gone) return false;
    if (!c || (this.dead && name !== 'die') || (this.dead && this.current === 'die')) { cb?.onEnd?.(); return false; }
    this._interrupt(); // boleh memanggil onEnd lama
    this._clip = c; this._ct = 0; this._cb = cb || {}; this._hitDone = c.hit == null; this._endDone = false; this.current = name; if (name === 'die') this.dead = true; this._cross(.09); return true;
  }
  stop() { this._interrupt(); this._cross(.2); }
  reset() { this._interrupt(); this.dead = false; this._fl = 0; this._cross(0); }
  _interrupt() { const cb = this._cb, need = this._clip && !this._endDone; this._clip = null; this._cb = null; this.current = null; this._endDone = this._hitDone = true; if (need) cb?.onEnd?.(); }
  _cross(d) { for (const b of this.list) b.snap.set(b.out); this._x = d ? 0 : 1; this._xd = d || 1; }

  update(dt, { speed = 0, battle = false } = {}) {
    if (this._gone) return; this.dt = dt; this.t += dt; this.w = damp(this.w, Math.min(1, speed / 2), 9, dt); this.bt = damp(this.bt, battle ? 1 : 0, 6, dt); this.ph += dt * speed * (this.def.stride || 3.2);
    const L = this.list; for (let i = 0; i < L.length; i++) L[i].v.fill(0);
    this.def.base(this);
    const c = this._clip; let fireHit = false, fireEnd = false;
    if (c) {
      const t = this._ct = Math.min(c.dur, this._ct + dt);
      for (const tr of c.tracks) { const k = tr.k, v = tr.b.v, f = k[0], l = k[k.length - 1];
        if (t < f.t) { const u = sm(t / f.t); for (let i = 0; i < N; i++) v[i] += (f.v[i] - v[i]) * u; }
        else if (t >= l.t) { const u = c.hold ? 1 : 1 - sm((t - l.t) / Math.max(.001, c.dur - l.t)); for (let i = 0; i < N; i++) v[i] += (l.v[i] - v[i]) * u; }
        else { let j = 0; while (t >= k[j + 1].t) j++; const a = k[j], b = k[j + 1]; let u = (t - a.t) / (b.t - a.t); u = b.e ? u * u : sm(u); for (let i = 0; i < N; i++) v[i] = a.v[i] + (b.v[i] - a.v[i]) * u; } }
      if (c.shake && t > c.shake[0] && (t < c.shake[1] || (c.hold && c.shake[1] >= c.dur))) { const v = this.bones.root.v, a = c.shake[2]; v[3] += Math.sin(this.t * 71) * a; v[2] += Math.sin(this.t * 57) * a * .35; }
      if (!this._hitDone && t >= c.hit) { this._hitDone = true; fireHit = true; }
      if (!this._endDone && t >= c.dur) { this._endDone = true; fireEnd = true; }
    }
    const cb = this._cb; if (fireEnd) { this._cb = null; if (!c.hold) { this._clip = null; this.current = null; } }
    if (this._x < 1) { this._x = Math.min(1, this._x + dt / this._xd); const u = sm(this._x); for (const b of L) for (let i = 0; i < N; i++) b.v[i] = b.snap[i] + (b.v[i] - b.snap[i]) * u; }
    if (this.plant) this._plant();
    for (let i = 0; i < L.length; i++) { const { g, r, v, out } = L[i]; out.set(v); g.rotation.set(r[0] + v[0], r[1] + v[1], r[2] + v[2]); g.position.set(r[3] + v[3], r[4] + v[4], r[5] + v[5]); const s = r[6] ? r[6] * (1 + v[6]) : v[6]; g.visible = s > .004; g.scale.setScalar(Math.max(.001, s)); }
    this._colour(dt);
    // panggil balik selepas pose digunakan; keadaan sudah konsisten jadi play() dari dalamnya selamat
    if (fireHit) cb?.onHit?.(); if (fireEnd) cb?.onEnd?.();
  }
  // tapak kaki kekal di tanah: tinggi pinggul dikira daripada sudut kaki (kaki paling rendah menyentuh y=0 akar)
  _plant() { const q = this.plant, B = this.bones; let m = 0; for (const [l, s] of q.legs) { const a = B[l].v[0], k = a + B[s].v[0], n = Math.sin(k); m = Math.max(m, Math.cos(a) * q.leg + Math.cos(k) * q.shin + Math.max(n * q.toe, -n * q.toe * .4)); } B.hips.v[4] = m - q.hip; }
  _colour(dt) {
    const m = this.mats; this._em.lerp(this._emT, 1 - Math.exp(-4 * dt)); this._gl.lerp(this._glT, 1 - Math.exp(-4 * dt));
    this._fl = Math.max(0, this._fl - dt); const f = this._fl / this._fd, p = 1 + this._pulse * Math.sin(this.t * 7);
    m.solid.emissive.copy(this._em).multiplyScalar(p); if (f > 0) { m.solid.emissive.r += this._fc.r * f; m.solid.emissive.g += this._fc.g * f; m.solid.emissive.b += this._fc.b * f; }
    m.glow.color.copy(this._gl).multiplyScalar(p + f);
  }
  flash(color = 0xffffff, dur = .12) { this._fc.set(color); this._fl = this._fd = Math.max(.01, dur); }
  setPhase(n) {
    this.phase = n = Math.max(1, Math.min(3, n | 0)); const p = this.def.phases?.[n - 1]; if (!p) return;
    this._emT.set(p.em || 0); this._glT.setRGB(...(p.glow || [1, 1, 1])); this._pulse = p.pulse || 0;
  }
  // kedudukan dunia asal serangan (mulut/tangan) untuk projektil
  origin(out) { this.group.updateWorldMatrix(true, false); const b = this.bones[this.def.origin || 'head'].g; b.updateWorldMatrix(true, false); return b.getWorldPosition(out); }
  dispose() { if (this._gone) return; this._gone = true; this._clip = null; this._cb = null; this._endDone = true; this.group.traverse(o => o.geometry?.dispose()); for (const m of Object.values(this.mats)) m.dispose(); this.group.removeFromParent(); }
}

// ---- rangka manusia ----
// o: {hip, waist, chest(tinggi kepala dari torso), sx, sy, arm, fore, hx, leg}
export function human(b, o) {
  b.rig.plant = { hip: o.hip + (o.ly || 0), leg: o.leg, shin: o.hip + (o.ly || 0) - o.leg, toe: o.toe || .2, legs: [['legR', 'shinR'], ['legL', 'shinL']] };
  b.bone('hips', 'root', 0, o.hip, 0).bone('torso', 'hips', 0, o.waist ?? .06, 0).bone('head', 'torso', 0, o.neck, o.nz || 0);
  for (const [n, s] of [['R', -1], ['L', 1]]) { b.bone('arm' + n, 'torso', s * o.sx, o.sy, 0, 0, 0, s * (o.splay ?? .16)).bone('fore' + n, 'arm' + n, 0, -o.arm, 0, -.18).bone('leg' + n, 'hips', s * o.hx, o.ly || 0, 0, 0, 0, s * (o.lsplay ?? .05)).bone('shin' + n, 'leg' + n, 0, -o.leg, 0); }
}
export function humanBase(e) {
  const { t, w, bt, ph, def } = e, i = 1 - w, s = Math.sin(ph), c = Math.cos(ph), br = Math.sin(t * 2.2), st = def.stance, A = def.gait || .62;
  if (st.idle) e.pose(st.idle, 1 - bt); if (st.battle) e.pose(st.battle, bt * (1 - w * .4)); if (st.walk) e.pose(st.walk, w);
  e.P('root', 0, 0, 0, 0, Math.abs(c) * .05 * w); e.P('hips', .02 * w, s * .1 * w, 0, 0, br * .012 * i - .02 * bt * i, 0);
  e.P('torso', br * .025 + .1 * w, -s * .16 * w, Math.sin(t * 1.1) * .02 * i); e.P('head', -br * .02 - .06 * w, Math.sin(t * .63) * .14 * i * (1 - bt), 0);
  e.P('legR', -s * A * w); e.P('legL', s * A * w); e.P('shinR', Math.max(0, c) * .95 * w + .06); e.P('shinL', Math.max(0, -c) * .95 * w + .06);
  e.P('armR', s * .5 * w * (def.armSwing ?? 1) + br * .03, 0, -Math.abs(br) * .02); e.P('armL', -s * .55 * w + br * .03, 0, Math.abs(br) * .02); e.P('foreR', -.2 * w - .05 * br * i); e.P('foreL', -.35 * w - .05 * br * i);
}
