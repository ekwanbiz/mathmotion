// Benda kongsi Dunia 2–4: pembina geometri berwarna, bumbung, rumah, jambatan, gerbang, cecair, latar jauh.
import * as THREE from '../vendor/three.module.min.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';
import { mat4, noise, rng } from './kit.js';

const _c = new THREE.Color(), _d = new THREE.Color(), PI = Math.PI;
export const G = { // geometri asas yang dikongsi (diklon ketika digunakan)
  box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(1, 1, 1, 8), cyl6: new THREE.CylinderGeometry(1, 1, 1, 6),
  taper: new THREE.CylinderGeometry(.72, 1, 1, 7), cone: new THREE.ConeGeometry(1, 1, 7), cone4: new THREE.ConeGeometry(1, 1, 4),
  ico: new THREE.IcosahedronGeometry(1, 0), ico1: new THREE.IcosahedronGeometry(1, 1), sph: new THREE.SphereGeometry(1, 9, 6), disc: new THREE.CircleGeometry(1, 28),
};
export const lambert = () => new THREE.MeshLambertMaterial({ vertexColors: true });

// Kumpul bahagian -> satu geometri 'solid' dan satu 'glow'. Warna boleh kecerunan: color (atas) -> low (bawah).
export class Builder {
  constructor() { this.parts = { solid: [], glow: [] }; }
  add(geo, color, t = {}, { low = color, mat = 'solid', smooth = false, keep = false } = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
    const p = g.attributes.position;
    if (!keep || !g.attributes.color) { const a = new Float32Array(p.count * 3); let y0 = 1e9, y1 = -1e9; for (let i = 0; i < p.count; i++) { const y = p.getY(i); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      for (let i = 0; i < p.count; i++) { _c.set(low).lerp(_d.set(color), y1 > y0 ? (p.getY(i) - y0) / (y1 - y0) : 1); a.set([_c.r, _c.g, _c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
    g.applyMatrix4(mat4(t)); if (!smooth) g.computeVertexNormals(); this.parts[mat].push(g); return this;
  }
  box(w, h, d, x, y, z, color, o = {}) { return this.add(G.box, color, { x, y, z, sx: w, sy: h, sz: d, rx: o.rx, ry: o.ry, rz: o.rz }, o); }
  cyl(r, h, x, y, z, color, o = {}) { return this.add(o.geo || G.cyl, color, { x, y, z, sx: r, sy: h, sz: o.rz2 || r, rx: o.rx, ry: o.ry, rz: o.rz }, o); }
  // gabung hasil Builder lain
  use(b, t = {}) { const m = mat4(t); for (const k of ['solid', 'glow']) if (b[k]) this.parts[k].push(b[k].clone().applyMatrix4(m)); return this; }
  build(extra = {}) { const o = { ...extra }; for (const k of ['solid', 'glow']) o[k] = this.parts[k].length ? mergeGeometries(this.parts[k]) : null; this.parts = null; return o; }
}
// letak hasil Builder ke dalam kit
export function place(kit, b, t) { if (b.solid) kit.add(b.solid, 0xffffff, t); if (b.glow) kit.add(b.glow, 0xffffff, t, 'glow'); }

// Bumbung Jepun melengkung dengan sudut terangkat. y=0 di cucur atap.
export function roofGeo({ w, d, h, tx = w * .3, tz = .02, lift = .5, thick = .2, seg = 6, rings = 3, c1, c2, top = null, under = 0x2a2428 }) {
  const pos = [], col = [], P = (r, i) => { const t = r / rings, side = Math.floor(i / seg) % 4, s = (i % seg) / seg * 2 - 1, hx = (w / 2) * (1 - t) + tx * t, hz = (d / 2) * (1 - t) + tz * t, y = h * Math.pow(t, 1.4) + lift * Math.pow(Math.abs(s), 3) * (1 - t) * (1 - t);
    return side === 0 ? [s * hx, y, hz] : side === 1 ? [hx, y, -s * hz] : side === 2 ? [-s * hx, y, -hz] : [-hx, y, s * hz]; };
  const tri = (a, b, c, k) => { pos.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) col.push(k.r, k.g, k.b); };
  const A = new THREE.Color(c1), B = new THREE.Color(c2), T = top == null ? null : new THREE.Color(top), U = new THREE.Color(under), k = new THREE.Color(), n = seg * 4;
  for (let i = 0; i < n; i++) { for (let r = 0; r < rings; r++) { k.copy(i % 2 ? A : B); if (T) k.lerp(T, r === 0 ? .25 : .9); else k.multiplyScalar(.85 + .3 * r / rings); const a = P(r, i), b = P(r, i + 1), c = P(r + 1, i + 1), e = P(r + 1, i); tri(a, b, c, k); tri(a, c, e, k); }
    const a = P(0, i), b = P(0, i + 1), a2 = [a[0], a[1] - thick, a[2]], b2 = [b[0], b[1] - thick, b[2]]; k.copy(T || A).multiplyScalar(T ? .95 : 1.25); tri(a2, b2, b, k); tri(a2, b, a, k); tri(b2, a2, [0, -thick * .4, 0], U); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}

// Rumah / kedai kayu. Muka hadapan +Z, y=0 di tanah.
export function house({ w = 7, d = 5.5, h = 3, floors = 1, wall = 0x8a86a0, wallLow = 0x5a5670, wood = 0x3a2c34, roof = 0x3c4668, roof2 = 0x323a58, top = null, light = 0xffb45a, cloth = 0x9c2f3a, sign = true, seed = 1 } = {}) {
  const b = new Builder(), R = rng(seed * 71 + 5), bays = Math.max(3, Math.round(w / 2.2)); b.box(w + .5, 2.6, d + .5, 0, -1.05, 0, 0x6a6c80, { low: 0x40425a });
  let y = .25, fw = w, fd = d;
  for (let f = 0; f < floors; f++) { const bw = fw / bays, fz = fd / 2;
    b.box(fw, h, fd, 0, y + h / 2, 0, wall, { low: wallLow }); b.box(fw + .12, .24, fd + .12, 0, y + h - .12, 0, wood); b.box(fw + .1, .3, fd + .1, 0, y + .15, 0, wood);
    for (let i = 0; i <= bays; i++) b.box(.2, h, .2, -fw / 2 + i * bw, y + h / 2, fz + .03, wood); for (const s of [-1, 1]) b.box(.22, h, .22, s * fw / 2, y + h / 2, -fz, wood);
    const door = f ? -1 : Math.floor(R() * bays);
    for (let i = 0; i < bays; i++) { const x = -fw / 2 + (i + .5) * bw, lit = R() < .72 || i === door, ww = bw - .42;
      if (i === door) { b.box(ww, h - .7, .06, x, y + (h - .7) / 2 + .1, fz + .02, 0xffc980, { low: 0xc8622c, mat: 'glow' }); for (let q = 0; q < 3; q++) b.box(ww / 3 - .05, .95, .05, x + (q - 1) * ww / 3, y + h - .95, fz + .16, cloth, { low: cloth, rx: .08 * (q % 2 ? 1 : -1) }); b.box(ww + .5, .16, .7, x, .16, fz + .55, 0x77788c); continue; }
      const wy = y + h * .55, wh = h * .48; if (lit) b.box(ww, wh, .06, x, wy, fz + .02, light, { low: 0xd8742e, mat: 'glow' }); else b.box(ww, wh, .06, x, wy, fz + .02, 0x454766, { low: 0x2c2e48 });
      for (let q = 1; q < 3; q++) b.box(.06, wh, .07, x - ww / 2 + q * ww / 3, wy, fz + .06, wood); b.box(ww, .06, .07, x, wy + wh * .12, fz + .06, wood); b.box(ww + .1, .1, .22, x, wy - wh / 2 - .05, fz + .08, wood); }
    for (const s of [-1, 1]) { b.box(.06, h * .4, fd * .4, s * (fw / 2 + .02), y + h * .56, 0, light, { low: 0xc86a2c, mat: 'glow' }); for (let q = -1; q < 2; q++) b.box(.1, h * .42, .08, s * (fw / 2 + .04), y + h * .56, q * fd * .13, wood); }
    y += h;
    if (f < floors - 1) { b.add(roofGeo({ w: fw + 1.9, d: fd + 1.9, h: .75, tx: fw / 2 - .3, tz: fd / 2 - .3, lift: .3, rings: 1, c1: roof, c2: roof2, top }), roof, { y: y - .1 }, { keep: true }); y += .35; fw -= .7; fd -= .7; }
  }
  const rh = Math.min(2.6, fd * .42); b.add(roofGeo({ w: fw + 2, d: fd + 2, h: rh, tx: fw * .36, lift: .55, c1: roof, c2: roof2, top }), roof, { y: y - .1 }, { keep: true });
  b.box(fw * .74, .3, .42, 0, y + rh - .05, 0, top ?? 0x59658f, { low: roof2 }); for (const s of [-1, 1]) b.box(.34, .62, .5, s * fw * .37, y + rh + .08, 0, top ?? 0x6a78a4, { low: roof2 });
  if (sign && floors > 1) { b.box(.12, 1.7, .7, fw / 2 - .4, h + .4, fd / 2 + .8, 0xd8c8a0, { low: 0xa88a5c }); b.box(.14, 1.2, .3, fw / 2 - .4, h + .4, fd / 2 + .8, 0x2c1c20); }
  return b.build({ w: w + 1.2, d: d + 1, h: y + rh });
}

// Pagoda bertingkat
export function pagoda({ w = 8, tiers = 5, th = 3, wall = 0x7c3a44, wood = 0x3a2028, roof = 0x3a4568, roof2 = 0x303a58, top = null, light = 0xffa850, shrink = .8 } = {}) {
  const b = new Builder(); b.box(w + 3, 3, w + 3, 0, -.6, 0, 0x7a7e96, { low: 0x474a62 }); let y = .9, s = w;
  for (let i = 0; i < tiers; i++) { b.box(s, th, s, 0, y + th / 2, 0, wall, { low: wood }); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) b.box(.35, th, .35, x * s / 2, y + th / 2, z * s / 2, wood);
    for (let k = 0; k < 4; k++) { const a = k * PI / 2, sx = Math.sin(a), cz = Math.cos(a); for (const q of [-1, 0, 1]) b.box(s * .2, th * .5, .1, sx * (s / 2 + .02) + cz * q * s * .3, y + th * .48, cz * (s / 2 + .02) - sx * q * s * .3, light, { low: 0xc0502a, mat: 'glow', ry: a }); b.box(s + .5, .22, .22, sx * (s / 2 + .2), y + .55, cz * (s / 2 + .2), 0xb0483e, { ry: a }); }
    y += th; const last = i === tiers - 1, n = s * shrink; b.add(roofGeo({ w: s + 3.6, d: s + 3.6, h: last ? 2.8 : 1.3, tx: last ? .2 : n / 2, tz: last ? .2 : n / 2, lift: .8, rings: last ? 3 : 2, c1: roof, c2: roof2, top }), roof, { y: y - .15 }, { keep: true }); y += last ? 2.4 : .75; s = n; }
  b.cyl(.14, 5, 0, y + 2.4, 0, 0xc8a04a); for (let i = 0; i < 6; i++) b.cyl(.6 - i * .07, .12, 0, y + 1 + i * .5, 0, 0xd8b45a); b.add(G.sph, 0xffd880, { y: y + 5, s: .35 }, { mat: 'glow' }); return b.build({ w: w + 3, d: w + 3, h: y + 5 });
}

// Tanglung chochin: titik gantung di y=0
export function chochin(color = 0xff7a3a, s = 1) { const b = new Builder(), c = new THREE.Color(color); for (let i = 0; i < 5; i++) { const r = [.26, .38, .42, .38, .26][i]; b.add(G.cyl, c.clone().lerp(new THREE.Color(0xfff0b0), i === 2 ? .45 : .15).getHex(), { y: -.22 - i * .15, sx: r, sy: .15, sz: r }, { mat: 'glow', low: c.clone().multiplyScalar(.8).getHex() }); }
  b.cyl(.2, .1, 0, -.1, 0, 0x201418); b.cyl(.2, .1, 0, -.95, 0, 0x201418); b.cyl(.03, .3, 0, -1.12, 0, 0xc03a2a); if (s !== 1) for (const k of ['solid', 'glow']) b.parts[k].forEach(g => g.scale(s, s, s)); return b.build(); }
// tali kendur dari a ke b dengan n tanglung
export function lanternString(kit, a, b, n, items, { sag = 1.1, rope = 0x241a22, geo } = {}) {
  const m = new THREE.Vector3((a.x + b.x) / 2, (a.y + b.y) / 2 - sag * 2, (a.z + b.z) / 2), cv = new THREE.QuadraticBezierCurve3(new THREE.Vector3(a.x, a.y, a.z), m, new THREE.Vector3(b.x, b.y, b.z));
  kit.add(new THREE.TubeGeometry(cv, 10, .035, 3), rope); for (let i = 0; i < n; i++) { const p = cv.getPoint((i + .7) / (n + .4)); place(kit, items[i % items.length], { x: p.x, y: p.y, z: p.z, ry: i }); kit.glow(p.x, p.y - .5, p.z, i % items.length ? 0xffa050 : 0xff6a40, 2.4); }
}
export function stoneLantern({ stone = 0x8a8ea6, low = 0x565a72, light = 0xffb860, top = null } = {}) { const b = new Builder(), k = { geo: G.cyl6, low }; b.cyl(.55, .6, 0, .05, 0, stone, k); b.cyl(.2, 1.1, 0, .85, 0, stone, k); b.cyl(.46, .22, 0, 1.45, 0, stone, k); b.cyl(.3, .5, 0, 1.8, 0, light, { geo: G.cyl6, mat: 'glow' });
  for (let i = 0; i < 6; i++) b.box(.09, .5, .09, Math.sin(i * PI / 3 + .52) * .33, 1.8, Math.cos(i * PI / 3 + .52) * .33, low); b.add(new THREE.CylinderGeometry(.16, .72, .42, 6), top ?? stone, { y: 2.25 }, { low: stone }); b.add(G.sph, top ?? stone, { y: 2.55, s: .16 }); return b.build(); }

export function rockGeo(seed, color, low, top = null) { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, a = new Float32Array(p.count * 3), T = top == null ? null : new THREE.Color(top); // icosahedron tak berindeks: hash ikut kedudukan supaya bucu bersambung
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = .72 + .55 * noise(x * 1.7 + seed * 9.1 + 20, z * 1.7 + y * 2.3 + seed * 3.7 + 20); p.setXYZ(i, x * k, y * k * .8, z * k); } g.computeVertexNormals(); g.deleteAttribute('uv');
  const n = g.attributes.normal; for (let i = 0; i < p.count; i++) { _c.set(low).lerp(_d.set(color), Math.min(1, Math.max(0, p.getY(i) + .6))); if (T && n.getY(i) > .45) _c.copy(T); a.set([_c.r, _c.g, _c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }

// Pokok bersimpul (sakura / pokok mati). blobs=0 -> dahan sahaja
export function tree({ seed = 1, bark = 0x4a3442, barkLow = 0x2c2030, leaf = 0xb070a0, leafLow = 0x5a3868, blobs = 8, h = 5, spread = 2.4, tip = null } = {}) {
  const b = new Builder(), R = rng(seed * 331), limb = (a, c, r0, r1) => { const v = new THREE.Vector3().subVectors(c, a), L = v.length(), g = new THREE.CylinderGeometry(r1, r0, L, 5); g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize())); g.translate(a.x, a.y, a.z); b.add(g, tip ?? bark, {}, { low: barkLow }); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z), p1 = V((R() - .5) * 1.2, h * .4, (R() - .5)), p2 = V((R() - .5) * 1.8, h * .68, (R() - .5) * 1.6); limb(V(0, -.6, 0), p1, .42, .3); limb(p1, p2, .3, .18);
  const n = Math.max(5, blobs - 1); for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + R(), q = V(Math.cos(a) * spread * (.7 + R() * .5), h * (.72 + R() * .3), Math.sin(a) * spread * (.7 + R() * .5)), s = i % 2 ? p1 : p2; limb(s, q, .16, .06); if (!blobs) { limb(q.clone().lerp(s, .4), q.clone().add(V((R() - .5) * 2, .8, (R() - .5) * 2)), .07, .02); continue; }
    b.add(rockGeo(seed + i, leaf, leafLow), 0, { x: q.x, y: q.y + .3, z: q.z, s: 1.25 + R() * .75, ry: R() * 6 }, { keep: true }); }
  if (blobs) b.add(rockGeo(seed + 40, leaf, leafLow), 0, { x: p2.x, y: h * 1.08, z: p2.z, s: 1.9 }, { keep: true }); return b.build();
}
// serata garisan sempadan sd=target: [{x,z,nx,nz,rot}] (n = ke luar; rot = menghadap ke dalam)
export function contour(kit, target, step = .8) {
  const L = kit.layout, e = .2, out = [], p = { x: L.start.x, z: L.start.z + L.start.r + target }; let acc = step;
  for (let i = 0; i < 20000; i++) { let gx = kit.sd(p.x + e, p.z) - kit.sd(p.x - e, p.z), gz = kit.sd(p.x, p.z + e) - kit.sd(p.x, p.z - e); const l = Math.hypot(gx, gz) || 1; gx /= l; gz /= l; const s = kit.sd(p.x, p.z) - target; p.x -= gx * s; p.z -= gz * s;
    if (acc >= step) { out.push({ x: p.x, z: p.z, nx: gx, nz: gz, rot: Math.atan2(-gx, -gz) }); acc = 0; } p.x += gz * .2; p.z -= gx * .2; acc += .2; if (i > 200 && Math.hypot(p.x - L.start.x, p.z - L.start.z - L.start.r - target) < .3) break; }
  return out;
}
// Penempatan tanpa bertindih dan tanpa menceroboh kawasan main
export class Placer {
  constructor(kit) { this.kit = kit; this.list = []; const L = kit.layout; for (const g of L.gates) this.reserve(g.x, g.z, g.rot, 30, 3.2); this.river = L.river ? L.river.half * 1.35 + .8 : 0; }
  reserve(x, z, rot, w, d) { this.list.push({ x, z, c: Math.cos(rot), s: Math.sin(rot), hw: w / 2, hd: d / 2, r: Math.hypot(w, d) / 2 }); }
  fits(x, z, rot, w, d, sd = .5, water = false) { const k = this.kit, L = k.layout, a = { x, z, c: Math.cos(rot), s: Math.sin(rot), hw: w / 2, hd: d / 2, r: Math.hypot(w, d) / 2 };
    for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) { const X = x + u * a.hw * a.c + v * a.hd * a.s, Z = z - u * a.hw * a.s + v * a.hd * a.c; if (k.sd(X, Z) < sd) return false; if (!water && L.river && Math.abs(Z - L.river.z) < this.river) return false; }
    for (const b of this.list) if (Math.hypot(b.x - x, b.z - z) < a.r + b.r && overlap(a, b)) return false; return true; }
  put(x, z, rot, w, d, sd, water) { if (!this.fits(x, z, rot, w, d, sd, water)) return false; this.reserve(x, z, rot, w, d); return true; }
  // isi sepanjang kontur: pick(point) -> {b,w,d,...}|null ; emit(item,x,z,rot,point)
  fill(points, pick, emit, { gap = 0, sd = .5, water = false, tries = 2 } = {}) { let n = 0; for (const p of points) for (let t = 0; t < tries; t++) { const it = pick(p, t); if (!it) continue; const o = it.d / 2 + gap, x = p.x + p.nx * o, z = p.z + p.nz * o; if (this.put(x, z, p.rot, it.w, it.d, sd, water)) { emit(it, x, z, p.rot, p); n++; break; } } return n; }
}
function overlap(a, b) { const dx = b.x - a.x, dz = b.z - a.z, ax = [[a.c, -a.s], [a.s, a.c], [b.c, -b.s], [b.s, b.c]]; for (const [x, z] of ax) { const pr = q => q.hw * Math.abs(q.c * x - q.s * z) + q.hd * Math.abs(q.s * x + q.c * z); if (Math.abs(dx * x + dz * z) > pr(a) + pr(b) - .05) return false; } return true; }
export const areaOf = (kit, x, z, pad = 6) => kit.layout.areas.findIndex(a => Math.hypot(x - a.x, z - a.z) < a.r + pad);

// Jambatan pada layout.bridge: geladak melengkung + susur berpelanggaran
export function bridge(kit, { deck, deck2, rail, cap = rail, beam = deck2, railH = 1, thick = .22, stone = false }) {
  const B = kit.layout.bridge, L = B.len, H = L / 2, yN = kit.height(B.x, B.z + H), yF = kit.height(B.x, B.z - H), Y = v => { const s = Math.max(-1, Math.min(1, v / H)); return yF + (yN - yF) * (s + 1) / 2 + B.arch * (1 - s * s); };
  kit.addPlatform(B.x, B.z, B.w / 2 + .1, H + .35, 0, (u, v) => Y(v) + .02);
  const n = stone ? 15 : 30, dl = L / n, sl = v => -Math.atan2(Y(v + .1) - Y(v - .1), .2), R = kit.rand; // ry=0: rx negatif = hujung +Z naik
  for (let i = 0; i < n; i++) { const v = -H + (i + .5) * dl; kit.add(G.box, i % 2 ? deck : deck2, { x: B.x + (R() - .5) * .08, y: Y(v) - thick / 2, z: B.z + v, rx: sl(v), sx: B.w + (stone ? .5 : .15), sy: thick, sz: dl * (stone ? 1.02 : .93) }); }
  const top = Math.max(yN, yF) + B.arch;
  for (const s of [-1, 1]) { const X = B.x + s * B.w / 2; kit.addBox(X, B.z, .14, H, 0, -5, top + 5 + railH);
    for (let i = 0; i < 10; i++) { const v = -H + (i + .5) * L / 10, ln = L / 10 / Math.cos(sl(v)) + .05; kit.add(G.box, rail, { x: X, y: Y(v) + railH, z: B.z + v, rx: sl(v), sx: .2, sy: .17, sz: ln }); if (stone) kit.add(G.box, beam, { x: X, y: Y(v) + railH * .4, z: B.z + v, rx: sl(v), sx: .3, sy: railH * 1.1, sz: ln }); else kit.add(G.box, rail, { x: X, y: Y(v) + railH * .5, z: B.z + v, rx: sl(v), sx: .1, sy: .1, sz: ln }); kit.add(G.box, beam, { x: X, y: Y(v) - .4, z: B.z + v, rx: sl(v), sx: .34, sy: .5, sz: ln }); }
    for (let i = 0; i <= 6; i++) { const v = -H + i * L / 6, e = i % 6 === 0 ? 1.35 : 1; kit.add(G.box, rail, { x: X, y: Y(v) + railH * .5 * e, z: B.z + v, sx: .26 * e, sy: railH * 1.15 * e + .3, sz: .26 * e }); kit.add(G.cone, cap, { x: X, y: Y(v) + railH * 1.12 * e + .26, z: B.z + v, sx: .24, sy: .36, sz: .24 }); }
    for (const v of [-H * .42, H * .42]) kit.add(G.cyl, beam, { x: X - s * .3, y: Y(v) - 2.4, z: B.z + v, sx: .3, sy: 4.6, sz: .3 }); }
  return { Y, x: B.x, z: B.z, H, w: B.w };
}
// Gerbang + tembok penutup. frame/wall = hasil Builder (wall berpusat, panjang wl pada X)
export function gateway(kit, g, frame, wall, wl, { from = 3.5, post = .5, extra = 3 } = {}) {
  const c = Math.cos(g.rot), s = Math.sin(g.rot), at = u => ({ x: g.x + u * c, z: g.z - u * s }), y = kit.height(g.x, g.z); place(kit, frame, { x: g.x, y, z: g.z, ry: g.rot });
  for (const e of [-1, 1]) { let u = from; for (let i = 0; i < 12; i++) { const m = at(e * (u + wl / 2)); place(kit, wall, { x: m.x, y: kit.height(m.x, m.z), z: m.z, ry: g.rot }); u += wl; const q = at(e * u); if (kit.sd(q.x, q.z) > extra) break; }
    const m = at(e * (from - post + u) / 2); kit.addBox(m.x, m.z, (u - from + post) / 2, .55, g.rot); }
}
// Cincin / cakera hiasan yang ikut bentuk tanah
export function groundRing(kit, x, z, r0, r1, color, mat = 'solid', y = .07, seg = 56) { const g = new THREE.RingGeometry(r0, r1, seg, Math.max(1, Math.round((r1 - r0) / 1.5))); g.rotateX(-PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, kit.height(p.getX(i) + x, p.getZ(i) + z) + y); g.computeVertexNormals(); kit.add(g, color, { x, z }, mat); }
// Batu pijak sepanjang laluan
export function paving(kit, { colors, half = 3, gap = 1.15, chance = .8, size = [.9, .7], y = .03, glow = null }) {
  const R = kit.rand, L = kit.layout, P = L.path, g = new THREE.CylinderGeometry(.62, .68, .16, 6); if (kit.low) gap *= 1.35;
  for (let i = 1; i < P.length; i++) { const [ax, az] = P[i - 1], [bx, bz] = P[i], len = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / len, dz = (bz - az) / len;
    for (let t = 0; t < len; t += gap) for (let u = -half; u <= half; u += gap * 1.1) { if (R() > chance * (1 - .55 * Math.abs(u) / half)) continue; const x = ax + dx * t - dz * u + (R() - .5) * .4, z = az + dz * t + dx * u + (R() - .5) * .4; if (Math.abs(z - L.river.z) < L.bridge.len / 2 + .5) continue;
      kit.add(g, colors[Math.floor(R() * colors.length)], { x, y: kit.height(x, z) + y - .06, z, ry: R() * 6, sx: size[0] * (.8 + R() * .5), sz: size[1] * (.8 + R() * .5) }); } }
}
// serpihan kecil di atas tanah (kelopak, salji, arang) di dalam sempadan
export function litter(kit, pts, n, geo, colors, { y = .05, s = [.12, .3], mat = 'solid', inset = 7 } = {}) { const R = kit.rand; if (kit.low) n /= 2; for (let i = 0; i < n; i++) { const p = pts[Math.floor(R() * pts.length)], o = .5 + R() * R() * inset, x = p.x - p.nx * o + (R() - .5) * 2, z = p.z - p.nz * o + (R() - .5) * 2; if (Math.abs(z - kit.layout.river.z) < 7.5) continue; const q = s[0] + R() * (s[1] - s[0]); kit.add(geo, colors[Math.floor(R() * colors.length)], { x, y: kit.height(x, z) + y, z, ry: R() * 6, rx: (R() - .5) * .3, s: q }, mat); } }
// sembunyikan petak yang sudah hilang ditelan kabus (jimat draw call); panggil dalam update()
export function culler(kit, far) { let list = null, wait = 0; const v = new THREE.Vector3(); return (dt, p) => { if ((wait -= dt) > 0 || !p) return; wait = .25;
  if (!list) { kit.root.updateMatrixWorld(true); const br = new Map(kit.breakables.map(b => [b.mesh, b])); list = []; for (const o of kit.root.children) { if (!o.isMesh || !o.frustumCulled || !o.visible) continue; const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const s = o.isInstancedMesh ? o.boundingSphere : g.boundingSphere; v.copy(s.center).applyMatrix4(o.matrixWorld); list.push({ o, x: v.x, z: v.z, r: s.radius, b: br.get(o) }); } }
  for (const e of list) if (!e.b || e.b.alive) e.o.visible = Math.hypot(e.x - p.x, e.z - p.z) - e.r < (e.b ? 60 : far); }; }
// titik selamat di dalam sempadan (jauh daripada laluan tengah, musuh, pintu, sungai)
export function insideSpots(kit, points, n, { clear = 4.4, inset = 1.4 } = {}) { const L = kit.layout, out = [], R = kit.rand, ok = points.map(p => ({ x: p.x - p.nx * (inset + 1), z: p.z - p.nz * (inset + 1), rot: p.rot })).filter(q => kit.sd(q.x, q.z) < -1 && kit.pathDist(q.x, q.z) > clear && Math.abs(q.z - L.river.z) > 10 && L.areas.every(a => !a.enemies || a.enemies.every(e => Math.hypot(q.x - e[1], q.z - e[2]) > 4)) && L.gates.every(g => Math.hypot(q.x - g.x, q.z - g.z) > 5));
  const st = ok.length / n; for (let i = 0; i < n && ok.length; i++) out.push(ok[Math.min(ok.length - 1, Math.floor((i + R() * .7) * st))]); return out; }
export function breakables(kit, points, geos, n = 16) { const m = lambert(); insideSpots(kit, points, n).forEach((p, i) => { const o = new THREE.Mesh(geos[i % geos.length], m); o.castShadow = true; o.rotation.y = i * 1.7; if (!kit.near(p.x, p.z).some(c => c.r && Math.hypot(c.x - p.x, c.z - p.z) < c.r + .7)) kit.breakable(o, p.x, p.z); }); }
export function jarGeo(c = 0x8a5a48, low = 0x4a3038, band = 0xd8c0a0) { const b = new Builder(), g = new THREE.LatheGeometry([[0, 0], [.3, 0], [.44, .3], [.46, .55], [.32, .82], [.24, .88], [.3, .98]].map(q => new THREE.Vector2(...q)), 9); b.add(g, c, {}, { low }); b.cyl(.475, .1, 0, .5, 0, band); b.cyl(.27, .06, 0, .9, 0, 0x1c1418); return b.build().solid; }
export function crateGeo(c = 0x8a6a4c, low = 0x54402f, trim = 0x3a2a24) { const b = new Builder(); b.box(.78, .78, .78, 0, .4, 0, c, { low }); for (const s of [-1, 1]) for (const t of [-1, 1]) { b.box(.12, .84, .12, s * .37, .42, t * .37, trim); b.box(.84, .1, .12, 0, .42 + s * .37, t * .37, trim); b.box(.12, .1, .84, t * .37, .42 + s * .37, 0, trim); } return b.build().solid; }

const FLUID_N = 'float h2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}';
// Bahan air / lava / kabus beranimasi. uv dalam meter.
export function fluidMaterial(kit, kind, { deep, mid, hot, flow = [1, 0] }) {
  const u = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uD: { value: new THREE.Color(deep) }, uM: { value: new THREE.Color(mid) }, uH: { value: new THREE.Color(hot) }, uF: { value: new THREE.Vector2(...flow) } }]); u.uT = kit.time;
  const body = kind === 'lava' ? 'float a=ns(p*.42+uF*t*.35),b=ns(p*.95-uF*t*.2+a*2.),r=abs(a*.6+b*.4-.5)*2.;float k=smoothstep(.0,.5,r);vec3 c=mix(uH,uM,smoothstep(0.,.35,r));c=mix(c,uD,smoothstep(.38,.75,r)*.85);c+=uH*.35*pow(1.-k,3.);'
    : kind === 'mist' ? 'float a=ns(p*.09+uF*t*.12),b=ns(p*.23-uF*t*.1);vec3 c=mix(uD,uM,b);al=smoothstep(.28,.85,a*.6+b*.4)*vE;'
    : 'float a=ns(p*vec2(.5,1.1)+uF*t*.5),b=ns(p*vec2(1.3,2.6)-uF*t*.35+a);vec3 c=mix(uD,uM,smoothstep(.2,.85,a*.55+b*.45));c+=uH*smoothstep(.78,.9,b*.6+a*.45);';
  return new THREE.ShaderMaterial({ uniforms: u, fog: true, transparent: kind === 'mist', depthWrite: kind !== 'mist', side: THREE.DoubleSide,
    vertexShader: `${kind === 'mist' ? 'attribute float edge;' : ''}varying vec2 vP;varying float vE;\n#include <fog_pars_vertex>\nvoid main(){vP=uv;vE=${kind === 'mist' ? 'edge' : '1.'};vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}`,
    fragmentShader: `varying vec2 vP;varying float vE;uniform float uT;uniform vec3 uD,uM,uH;uniform vec2 uF;\n#include <fog_pars_fragment>\n${FLUID_N}\nvoid main(){vec2 p=vP;float t=uT,al=1.;${body}gl_FragColor=vec4(c,al);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n#include <fog_fragment>\n}` });
}
export function riverMesh(kit, mat, y = -.9) { const r = kit.layout.river, g = new THREE.PlaneGeometry(190, r.half * 2.7, 24, 1); g.rotateX(-PI / 2); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getZ(i)); const m = new THREE.Mesh(g, mat); m.position.set(0, y, r.z); kit.root.add(m); return m; }
export function mistMesh(kit, mat, x, z, r, y = .5, fade = .35) { const g = new THREE.RingGeometry(.1, r, 36, 8); g.rotateX(-PI / 2); const p = g.attributes.position, uv = g.attributes.uv, e = new Float32Array(p.count); for (let i = 0; i < p.count; i++) { const X = p.getX(i), Z = p.getZ(i); uv.setXY(i, X, Z); p.setY(i, kit.height(X + x, Z + z) + y); e[i] = fade * Math.min(1, (r - Math.hypot(X, Z)) / 5); } g.setAttribute('edge', new THREE.BufferAttribute(e, 1)); const m = new THREE.Mesh(g, mat); m.position.set(x, 0, z); m.renderOrder = 3; kit.root.add(m); return m; }

// Banjaran gunung jauh (ikut pemain, tanpa kabus). layers: [{r,h,base,color,low,seed,freq,snow}]
export function mountains(layers) { const pos = [], col = [], N = 120, A = new THREE.Color(), B = new THREE.Color(), S = new THREE.Color();
  for (const l of layers) { A.set(l.color); B.set(l.low); const H = i => { const a = (i % N) / N * PI * 2, x = Math.cos(a) * (l.freq || 4) + 30, z = Math.sin(a) * (l.freq || 4) + 30 + l.seed * 7; return l.h * (.25 + .75 * Math.pow(1 - Math.abs(noise(x, z) * 2 - 1), 1.3) + .25 * noise(x * 3, z * 3)); };
    for (let i = 0; i < N; i++) { const a = i / N * PI * 2, b = (i + 1) / N * PI * 2, p = [Math.cos(a) * l.r, Math.sin(a) * l.r], q = [Math.cos(b) * l.r, Math.sin(b) * l.r], h1 = H(i), h2 = H(i + 1), shade = .92 + .16 * (h2 > h1), P = (v, y, c, f = 1) => { pos.push(v[0], y, v[1]); col.push(c.r * f, c.g * f, c.b * f); };
      const m1 = h1 * .72, m2 = h2 * .72; P(p, -14, B); P(p, m1, A, shade); P(q, m2, A, shade); P(p, -14, B); P(q, m2, A, shade); P(q, -14, B); if (l.snow) S.set(l.snow); else S.copy(A); P(p, m1, S, shade); P(p, h1, S, shade); P(q, h2, S, shade); P(p, m1, S, shade); P(q, h2, S, shade); P(q, m2, S, shade); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.frustumCulled = false; m.renderOrder = -5; return m; }
export const flat = (geo) => new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
