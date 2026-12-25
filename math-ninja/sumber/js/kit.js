// WorldKit: rupa bumi, pelanggaran (collision), penggabungan geometri dan instancing.
import * as THREE from '../vendor/three.module.min.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';
import { HALF } from './config.js';

const CELL = 48, HC = 8;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const rng = (seed) => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, z) { const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b; }

export class WorldKit {
  constructor(layout, opts = {}) {
    this.layout = layout; this.root = new THREE.Group();
    this.amp = opts.amp ?? 0.5; this.rise = opts.rise ?? 6; this.low = !!opts.low; this.rand = rng(layout.id * 977);
    this.time = { value: 0 }; this._batch = new Map(); this._inst = []; this._glow = []; this._grid = new Map();
    this.platforms = []; this.breakables = []; this.gates = layout.gates.map(g => this.addBox(g.x, g.z, HALF + 3, 0.8, g.rot, -5, 40));
  }
  // jarak bertanda ke kawasan boleh dilalui: negatif = di dalam
  sd(x, z) {
    const L = this.layout, p = L.path; let d = Math.hypot(x - L.start.x, z - L.start.z) - L.start.r;
    for (const a of L.areas) d = Math.min(d, Math.hypot(x - a.x, z - a.z) - a.r);
    for (let i = 1; i < p.length; i++) { const [ax, az] = p[i - 1], dx = p[i][0] - ax, dz = p[i][1] - az;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
      d = Math.min(d, Math.hypot(x - ax - dx * t, z - az - dz * t) - HALF); }
    return d;
  }
  // jarak ke garisan tengah laluan tanah (untuk warna laluan)
  pathDist(x, z) { const p = this.layout.path; let d = 1e9; for (let i = 1; i < p.length; i++) { const [ax, az] = p[i - 1], dx = p[i][0] - ax, dz = p[i][1] - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); d = Math.min(d, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return d; }
  height(x, z) {
    const r = this.layout.river, s = this.sd(x, z);
    let h = (noise(x * .09, z * .09) - .5) * 2 * this.amp + smooth(1, 26, s) * this.rise * (.6 + .8 * noise(x * .05 + 9, z * .05));
    if (r) { const k = 1 - smooth(r.half * .45, r.half * 1.35, Math.abs(z - r.z)); h = h * (1 - k) - r.depth * k; }
    return h;
  }
  // permukaan berdiri: rupa bumi atau platform (jambatan, pelantar) yang tidak lebih tinggi daripada kaki + 0.7
  ground(x, z, y = 1e9) {
    let g = this.height(x, z);
    for (const p of this.platforms) { const dx = x - p.x, dz = z - p.z, c = Math.cos(p.rot), s = Math.sin(p.rot), u = dx * c - dz * s, v = dx * s + dz * c;
      if (Math.abs(u) <= p.hw && Math.abs(v) <= p.hd) { const t = p.top(u, v); if (t <= y + .7 && t > g) g = t; } }
    return g;
  }
  // platform berorientasi; top = nombor atau fungsi (u,v) setempat -> ketinggian dunia
  addPlatform(x, z, hw, hd, rot, top) { this.platforms.push({ x, z, hw, hd, rot, top: typeof top === 'function' ? top : () => top }); }
  _put(c, rad) { const a = Math.floor((c.x - rad) / HC), b = Math.floor((c.x + rad) / HC), d = Math.floor((c.z - rad) / HC), e = Math.floor((c.z + rad) / HC);
    for (let i = a; i <= b; i++) for (let j = d; j <= e; j++) { const k = i + ',' + j; (this._grid.get(k) || this._grid.set(k, []).get(k)).push(c); } c.on = true; return c; }
  addCircle(x, z, r, y0 = -5, h = 40) { return this._put({ x, z, r, y0, y1: y0 + h }, r + 1); }
  addBox(x, z, hw, hd, rot = 0, y0 = -5, h = 40) { return this._put({ x, z, hw, hd, c: Math.cos(rot), s: Math.sin(rot), y0, y1: y0 + h }, Math.hypot(hw, hd) + 1); }
  near(x, z) { return this._grid.get(Math.floor(x / HC) + ',' + Math.floor(z / HC)) || []; }
  // tolak pos (Vector3) keluar daripada halangan dan kekalkan dalam sempadan. Pulangkan true jika melanggar.
  resolve(pos, r = .45, tall = 1.6) {
    let hit = false;
    for (let it = 0; it < 2; it++) for (const c of this.near(pos.x, pos.z)) {
      if (!c.on || pos.y > c.y1 - .15 || pos.y + tall < c.y0) continue;
      const dx = pos.x - c.x, dz = pos.z - c.z;
      if (c.r) { const d = Math.hypot(dx, dz), m = c.r + r; if (d < m) { const k = d > 1e-4 ? m / d : 0; pos.x = c.x + (k ? dx * k : m); pos.z = c.z + dz * k; hit = true; } }
      else { const u = dx * c.c - dz * c.s, v = dx * c.s + dz * c.c, cu = Math.max(-c.hw, Math.min(c.hw, u)), cv = Math.max(-c.hd, Math.min(c.hd, v)); let nu = u, nv = v;
        if (u === cu && v === cv) { const pu = c.hw - Math.abs(u), pv = c.hd - Math.abs(v); if (pu < pv) nu = Math.sign(u || 1) * (c.hw + r); else nv = Math.sign(v || 1) * (c.hd + r); }
        else { const d = Math.hypot(u - cu, v - cv); if (d >= r) continue; nu = cu + (u - cu) * r / d; nv = cv + (v - cv) * r / d; }
        pos.x = c.x + nu * c.c + nv * c.s; pos.z = c.z - nu * c.s + nv * c.c; hit = true; }
    }
    for (let i = 0; i < 4; i++) { const s = this.sd(pos.x, pos.z) + r; if (s <= 0) break; const e = .05, gx = (this.sd(pos.x + e, pos.z) - s + r) / e, gz = (this.sd(pos.x, pos.z + e) - s + r) / e, l = Math.hypot(gx, gz) || 1; pos.x -= gx / l * s; pos.z -= gz / l * s; hit = true; }
    return hit;
  }
  blocked(x, y, z, pad = .25) { for (const c of this.near(x, z)) { if (!c.on || this.gates.includes(c) || y > c.y1 || y < c.y0) continue; const dx = x - c.x, dz = z - c.z;
    if (c.r) { if (c.r > .3 && Math.hypot(dx, dz) < c.r + pad) return true; } else if (Math.abs(dx * c.c - dz * c.s) < c.hw + pad && Math.abs(dx * c.s + dz * c.c) < c.hd + pad) return true; } return false; }

  // GEOMETRI STATIK: digabung ikut petak 48 m supaya sedikit draw call.
  // t = {x,y,z,rx,ry,rz,s,sx,sy,sz}; color = hex; mat = 'solid' | 'glow' (tidak terkesan cahaya) ; parent Matrix4 pilihan
  add(geo, color, t = {}, mat = 'solid', parent = null) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
    const m = mat4(t); if (parent) m.premultiply(parent); g.applyMatrix4(m);
    if (!g.attributes.color) { const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
    const e = m.elements, k = mat + '|' + Math.floor(e[12] / CELL) + ',' + Math.floor(e[14] / CELL); (this._batch.get(k) || this._batch.set(k, []).get(k)).push(g);
  }
  // INSTANCING: items [{x,y,z,rx,ry,rz,s,sx,sy,sz,color}] dipecah ikut petak untuk culling
  instance(geo, material, items, { cast = false, receive = true } = {}) {
    const cells = new Map(); for (const it of items) { const k = Math.floor(it.x / CELL) + ',' + Math.floor(it.z / CELL); (cells.get(k) || cells.set(k, []).get(k)).push(it); }
    const c = new THREE.Color(); for (const list of cells.values()) { const m = new THREE.InstancedMesh(geo, material, list.length); list.forEach((it, i) => { m.setMatrixAt(i, mat4(it)); if (it.color !== undefined) m.setColorAt(i, c.set(it.color)); });
      m.castShadow = cast; m.receiveShadow = receive; m.computeBoundingSphere(); this.root.add(m); }
  }
  // Lambert dengan goyangan angin (makin tinggi puncak setempat makin goyang)
  wind(params = {}, strength = .12) { const m = new THREE.MeshLambertMaterial(params); m.onBeforeCompile = s => { s.uniforms.uT = this.time; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    #ifdef USE_INSTANCING
    vec3 ip = instanceMatrix[3].xyz; float sw = sin(uT*1.3+ip.x*.35+ip.z*.27)+.5*sin(uT*2.7+ip.x); transformed.x += sw*position.y*${(strength * .1).toFixed(4)}; transformed.z += sw*position.y*${(strength * .06).toFixed(4)};
    #endif`); }; m.customProgramCacheKey = () => 'wind' + strength; return m; }
  // cahaya palsu lembut (additive) untuk tanglung/obor, murah untuk telefon
  glow(x, y, z, color = 0xffa040, size = 3) { this._glow.push([x, y, z, color, size]); }
  // objek boleh pecah (tempayan, peti): mesh diletak oleh kit, dipecahkan oleh pedang
  breakable(mesh, x, z, r = .45) { const y = this.ground(x, z); mesh.position.set(x, y, z); this.root.add(mesh); this.breakables.push({ mesh, x, y, z, r, col: this.addCircle(x, z, r, y - 1, 2.2), alive: true }); }
  // rupa bumi berwarna: colorFn(x,z,h,sd,pathDist,outColor)
  terrain(colorFn, { x0 = -90, x1 = 90, z0 = 60, z1 = -310, step = this.low ? 2.6 : 2 } = {}) {
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), c = new THREE.Color(), S = 62;
    for (let bx = x0; bx < x1; bx += S) for (let bz = z1; bz < z0; bz += S) { const w = Math.min(S, x1 - bx), d = Math.min(S, z0 - bz), nx = Math.ceil(w / step), nz = Math.ceil(d / step), g = new THREE.PlaneGeometry(w, d, nx, nz); g.rotateX(-Math.PI / 2); g.translate(bx + w / 2, 0, bz + d / 2);
      const p = g.attributes.position, nrm = g.attributes.normal, col = new Float32Array(p.count * 3), n = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), h = this.height(x, z); p.setY(i, h);
        n.set(this.height(x - .8, z) - this.height(x + .8, z), 1.6, this.height(x, z - .8) - this.height(x, z + .8)).normalize(); nrm.setXYZ(i, n.x, n.y, n.z);
        colorFn(x, z, h, this.sd(x, z), this.pathDist(x, z), c); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3)); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; this.root.add(m); }
  }
  finish() {
    const solid = new THREE.MeshLambertMaterial({ vertexColors: true }), glow = new THREE.MeshBasicMaterial({ vertexColors: true });
    for (const [k, list] of this._batch) { const g = mergeGeometries(list), m = new THREE.Mesh(g, k.startsWith('glow') ? glow : solid); if (!k.startsWith('glow')) m.castShadow = m.receiveShadow = true; this.root.add(m); list.forEach(x => x.dispose()); }
    this._batch.clear();
    if (this._glow.length) { const n = this._glow.length, p = new Float32Array(n * 3), c = new Float32Array(n * 3), s = new Float32Array(n), col = new THREE.Color(); this._glow.forEach((q, i) => { p.set(q.slice(0, 3), i * 3); col.set(q[3]); c.set([col.r, col.g, col.b], i * 3); s[i] = q[4]; });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('size', new THREE.BufferAttribute(s, 1));
      const m = new THREE.ShaderMaterial({ uniforms: { uT: this.time, uH: { value: 800 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: 'attribute float size;attribute vec3 color;varying vec3 vC;varying float vF;uniform float uT,uH;void main(){vC=color;vec4 v=modelViewMatrix*vec4(position,1.);vF=(.85+.15*sin(uT*5.+position.x*3.))*exp(v.z*.012);gl_PointSize=min(size*uH/max(1.,-v.z),260.);gl_Position=projectionMatrix*v;}',
        fragmentShader: 'varying vec3 vC;varying float vF;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.2)*.55*vF;gl_FragColor=vec4(vC*a,a);\n#include <colorspace_fragment>\n}' });
      const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 5; this.glowMat = m; this.root.add(pts); }
  }
  dispose() { this.root.traverse(o => { o.geometry?.dispose(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach(x => { x.map?.dispose(); x.userData.tex?.dispose(); x.uniforms?.tG?.value?.dispose(); x.dispose(); }); o.isInstancedMesh && o.dispose(); }); this.root.removeFromParent(); }
}
const _o = new THREE.Object3D();
export function mat4(t) { _o.position.set(t.x || 0, t.y || 0, t.z || 0); _o.rotation.set(t.rx || 0, t.ry || 0, t.rz || 0, 'YXZ'); const s = t.s ?? 1; _o.scale.set(s * (t.sx ?? 1), s * (t.sy ?? 1), s * (t.sz ?? 1)); _o.updateMatrix(); return _o.matrix.clone(); }
