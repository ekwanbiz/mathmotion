// Kristal tenaga dan syiling. Tiga draw call: kristal, syiling, halo/letup.
import * as THREE from '../lib/three.js';

const TAU = Math.PI * 2, rawak = (a, b) => a + Math.random() * (b - a);
const MAGNET = 3.5, KUTIP = 1.1, G = 22;

function rata(g, warna) {   // samakan atribut supaya boleh digabung
  g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv');
  if (warna) {
    const n = g.attributes.position.count, c = new Float32Array(n * 3), w = new THREE.Color();
    for (let i = 0; i < n; i++) { w.set(warna[Math.floor(i / 3) % warna.length]).toArray(c, i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  }
  return g;
}
function geoKristal() {
  const W = [0x18c4ff, 0x0070f0, 0x00a2ff, 0x7deeff, 0x0052d6], b = [];
  const satu = (r, h, x, y, z, rz) => {
    const g = new THREE.LatheGeometry([[0, -h * 0.5], [r, -h * 0.12], [r * 0.92, h * 0.2], [0, h * 0.5]].map(p => new THREE.Vector2(...p)), 6);
    g.rotateZ(rz); g.translate(x, y, z); b.push(rata(g, W));
  };
  satu(0.34, 1.15, 0, 0, 0, 0); satu(0.16, 0.56, 0.36, -0.16, 0.08, -0.5); satu(0.14, 0.46, -0.33, -0.2, -0.1, 0.55);
  const g = THREE.mergeGeometries(b); g.computeVertexNormals(); return g;
}
function geoSyiling() {
  const lathe = new THREE.LatheGeometry([[0, -0.03], [0.21, -0.03], [0.23, -0.05], [0.3, -0.05], [0.3, 0.05], [0.23, 0.05], [0.21, 0.03], [0, 0.03]]
    .map(p => new THREE.Vector2(...p)), 14);
  const b = [rata(lathe, [0xffb012])];
  for (const s of [-1, 1]) {   // kilat timbul di kedua-dua muka
    const f = new THREE.Shape([[0.03, 0.17], [-0.12, -0.02], [-0.01, -0.02], [-0.04, -0.17], [0.12, 0.03], [0.01, 0.03]].map(p => new THREE.Vector2(...p)));
    const g = new THREE.ShapeGeometry(f); g.rotateX(-Math.PI / 2); g.translate(0, 0.042, 0); if (s < 0) g.rotateX(Math.PI);
    b.push(rata(g, [0xfff0a0]));
  }
  return THREE.mergeGeometries(b).rotateX(Math.PI / 2);
}
// jenis 0 halo lantai, 1 sinar belakang, 2 letup kutipan
const HALO_V = `
attribute vec4 aPos, aCol, aHid; varying vec2 vUv; varying vec4 vCol; varying float vT, vB;
void main(){
  vUv = position.xy; vCol = aCol; vT = aHid.x; vB = aHid.y; vec4 mv;
  if (aCol.a < .5) mv = modelViewMatrix * vec4(aPos.xyz + vec3(position.x, 0., -position.y) * aPos.w, 1.);
  else { mv = modelViewMatrix * vec4(aPos.xyz, 1.); mv.xy += position.xy * aPos.w; mv.z += aCol.a > 1.5 ? .4 : -.35; }
  gl_Position = projectionMatrix * mv;
}`;
const HALO_F = `
varying vec2 vUv; varying vec4 vCol; varying float vT, vB;
void main(){
  float r = length(vUv), sd = atan(vUv.y, vUv.x), a, tambah; vec3 w = vCol.rgb, c = w;
  if (vCol.a < .5) {
    float d = .5 + .5 * sin(vT * 3.);
    float luar = smoothstep(.72, .75, r) * (1. - smoothstep(.82, .85, r)) * step(.28, fract(sd / 6.28318 * 6. + vT * .16));
    float dalam = smoothstep(.5, .52, r) * (1. - smoothstep(.55, .57, r));
    a = max(max(luar * .95, dalam * .7), pow(max(0., 1. - r), 1.4) * (.55 + .2 * d)); c = mix(w * .9, vec3(1.), dalam * .5); tambah = .15;
  } else if (vCol.a < 1.5) {
    a = pow(max(0., 1. - r), 2.) * .75; c = w * 1.4; tambah = .75;
  } else {
    float k = 1. - pow(1. - vT, 3.), tb = .22 * (1. - vT);
    float cin = smoothstep(k * .8 - tb - .02, k * .8 - tb, r) * (1. - smoothstep(k * .8, k * .8 + .02, r));
    float jr = abs(fract(sd / 6.28318 * 8. + vB) - .5) * r * 5.;
    float sinar = (1. - smoothstep(.1, .22, jr + vT * .15)) * step(k * .5, r) * step(r, k);
    float kilat = (1. - smoothstep(.2, .5, r)) * max(0., 1. - vT * 3.);
    a = max(max(cin, sinar), kilat) * (1. - vT * vT); c = mix(w * 1.2, vec3(1.8), max(kilat, sinar * .6)); tambah = .1;
  }
  if (a < .005) discard;
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1. - tambah));
}`;

export class Kutipan {
  constructor(scene, { kualiti = 'tinggi' } = {}) {
    const T = kualiti === 'tinggi';
    this.nK = 16; this.nS = T ? 220 : 150; this.nH = this.nK * 2 + 24;
    const jala = (g, m, n) => {
      const x = new THREE.InstancedMesh(g, m, n); x.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      x.frustumCulled = false; x.count = 0; x.visible = false; scene.add(x); return x;
    };
    this.jk = jala(geoKristal(), new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.12, metalness: 0.05, emissive: 0x0078ff, emissiveIntensity: 0.6 }), this.nK);
    this.js = jala(geoSyiling(), new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.24, metalness: 0.7, emissive: 0xff8a00, emissiveIntensity: 0.45 }), this.nS);
    this.jk.castShadow = true;

    const L = 12, p = new THREE.PlaneGeometry(2, 2), g = new THREE.InstancedBufferGeometry();
    this.dH = new Float32Array(this.nH * L);
    this.bH = new THREE.InstancedInterleavedBuffer(this.dH, L, 1).setUsage(THREE.DynamicDrawUsage);
    g.index = p.index; g.setAttribute('position', p.attributes.position);
    ['aPos', 'aCol', 'aHid'].forEach((n, i) => g.setAttribute(n, new THREE.InterleavedBufferAttribute(this.bH, 4, i * 4)));
    this.gH = g;
    this.jh = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: HALO_V, fragmentShader: HALO_F, transparent: true, depthWrite: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }));
    this.jh.frustumCulled = false; this.jh.visible = false; this.jh.renderOrder = 1; scene.add(this.jh);

    const buat = n => Array.from({ length: n }, () => ({ hidup: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, dasar: 0, t: 0, fasa: 0, laju: 0, tarik: false, diam: false }));
    this.k = buat(this.nK); this.s = buat(this.nS);
    this.pop = Array.from({ length: 24 }, () => ({ t: 1, x: 0, y: 0, z: 0, s: 1, k: false, b: 0 })); this.iPop = 0;
    this.hasil = []; this.simpanan = Array.from({ length: this.nS + this.nK + 8 }, () => ({ jenis: '', pos: new THREE.Vector3() }));
    this.hutang = 0;   // syiling yang ditolak keluar bila pool penuh: nilainya tetap diberi
    this.semua = false; this.t = 0; this.akhir = new THREE.Vector3();
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(0, 0, 0, 'YXZ'); this.v = new THREE.Vector3(); this.sk = new THREE.Vector3();
    this.cK = new THREE.Color(0x12b8ff); this.cS = new THREE.Color(0xffb010);
  }
  get bilKristal() { let n = 0; for (const o of this.k) if (o.hidup) n++; return n; }

  kristal(pos) {
    const o = this.k.find(o => !o.hidup); if (!o) return;
    o.hidup = true; o.x = pos.x; o.y = o.dasar = pos.y; o.z = pos.z; o.y += 1.05; o.t = 0; o.fasa = Math.random() * TAU; o.laju = 0; o.tarik = false;
  }
  syiling(pos, n = 1) {
    const kosong = this.s;
    for (let i = 0, c = 0; i < n; i++) {
      while (c < kosong.length && kosong[c].hidup) c++;
      if (c >= kosong.length) { this.hutang += n - i; return; }
      const o = kosong[c], a = i / n * TAU * 2.4 + rawak(-0.3, 0.3), l = rawak(1.8, 5.2);
      o.hidup = true; o.dasar = Math.max(0, Math.min(1.7, pos.y)); o.x = pos.x; o.y = o.dasar + rawak(0.8, 1.5); o.z = pos.z;
      o.vx = Math.cos(a) * l; o.vz = Math.sin(a) * l; o.vy = rawak(6, 11); o.t = 0; o.fasa = Math.random() * TAU; o.laju = 0; o.tarik = this.semua; o.diam = false;
    }
  }
  kutipSemua() { this.semua = true; for (const o of this.s) if (o.hidup) o.tarik = true; }

  _kutip(jenis, x, y, z) {
    const r = this.simpanan[this.hasil.length]; if (!r) return false;
    r.jenis = jenis; r.pos.set(x, y, z); this.hasil.push(r);
    const p = this.pop[this.iPop = (this.iPop + 1) % this.pop.length], k = jenis === 'kristal';
    p.t = 0; p.x = x; p.y = y; p.z = z; p.k = k; p.s = k ? 1.5 : 0.6; p.b = Math.random();
    return true;
  }
  // Tarik ke dada pemain; laju meningkat supaya pasti sampai. true jika dikutip.
  _tarik(o, dt, pp, jenis) {
    const dx = pp.x - o.x, dy = pp.y + 1.1 - o.y, dz = pp.z - o.z, d = Math.hypot(dx, dy, dz);
    o.laju = Math.min(60, o.laju + dt * (18 + o.laju * 2.5));
    const s = o.laju * dt;
    if (d <= Math.max(KUTIP * 0.6, s)) { if (this._kutip(jenis, o.x, o.y, o.z)) o.hidup = false; return true; }
    o.x += dx / d * s; o.y += dy / d * s; o.z += dz / d * s; return false;
  }

  update(dt, posPemain) {
    this.hasil.length = 0; this.t += dt;
    if (posPemain) this.akhir.copy(posPemain);
    const pp = this.akhir;
    while (this.hutang > 0 && this._kutip('syiling', pp.x, pp.y + 1.1, pp.z)) this.hutang--;
    let nk = 0, h = 0;
    for (const o of this.k) {
      if (!o.hidup) continue;
      o.t += dt;
      const d = Math.hypot(o.x - pp.x, o.z - pp.z), dy = Math.abs(o.y - pp.y - 1.1);
      if (d < KUTIP && dy < 2) { if (this._kutip('kristal', o.x, o.y, o.z)) { o.hidup = false; continue; } }
      if (d < MAGNET && dy < 2.5) o.tarik = true;
      if (o.tarik && this._tarik(o, dt, pp, 'kristal')) continue;
      const masuk = Math.min(1, o.t * 3), sk = masuk * (1 + 0.5 * Math.sin(masuk * Math.PI)) * (o.tarik ? 0.8 : 1);
      if (!o.tarik) o.y = o.dasar + 1.05 + Math.sin(o.t * 2.2 + o.fasa) * 0.14;
      this.e.set(0, o.t * 1.6 + o.fasa, Math.sin(o.t * 1.3 + o.fasa) * 0.1);
      this.jk.setMatrixAt(nk++, this.m.compose(this.v.set(o.x, o.y, o.z), this.q.setFromEuler(this.e), this.sk.setScalar(sk)));
      if (!o.tarik) h = this._halo(h, 0, o.x, o.dasar + 0.07, o.z, 0.95 * masuk, this.cK, o.t + o.fasa, 0);
      h = this._halo(h, 1, o.x, o.y, o.z, 1.15 * sk, this.cK, 0, 0);
    }
    let ns = 0;
    for (const o of this.s) {
      if (!o.hidup) continue;
      o.t += dt;
      if (!o.tarik && o.t > 0.45 && Math.hypot(o.x - pp.x, o.z - pp.z) < MAGNET && Math.abs(o.y - pp.y) < 3) o.tarik = true;
      if (o.tarik && o.t > 0.45) { if (this._tarik(o, dt, pp, 'syiling')) continue; }
      else if (!o.diam) {
        o.vy -= G * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt;
        const y0 = o.dasar + 0.36;
        if (o.y < y0 && o.vy < 0) {
          o.y = y0; o.vy *= -0.52; o.vx *= 0.62; o.vz *= 0.62;
          if (o.vy < 1.3) { o.diam = true; o.vy = 0; }
        }
      }
      const jatuh = o.diam ? 0 : Math.min(1, Math.abs(o.vy) * 0.12);
      this.e.set(jatuh * Math.sin(o.t * 9 + o.fasa) * 1.4, o.t * (o.diam ? 3.2 : 9) + o.fasa, 0);
      this.v.set(o.x, o.y + (o.diam ? Math.sin(o.t * 3 + o.fasa) * 0.05 + 0.04 : 0), o.z);
      this.js.setMatrixAt(ns++, this.m.compose(this.v, this.q.setFromEuler(this.e), this.sk.setScalar(Math.min(1, 0.3 + o.t * 6))));
    }
    for (const p of this.pop) {
      if (p.t >= 1) continue;
      p.t += dt / (p.k ? 0.42 : 0.26); if (p.t >= 1) continue;
      h = this._halo(h, 2, p.x, p.y, p.z, p.s, p.k ? this.cK : this.cS, p.t, p.b);
    }
    this._siap(nk, ns, h);
    return this.hasil;
  }
  _halo(i, jenis, x, y, z, s, w, t, b) {
    const d = this.dH, o = i * 12; if (i >= this.nH) return i;
    d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = s; d[o + 4] = w.r; d[o + 5] = w.g; d[o + 6] = w.b; d[o + 7] = jenis; d[o + 8] = t; d[o + 9] = b;
    return i + 1;
  }
  _siap(nk, ns, h) {
    this.jk.count = nk; this.jk.visible = nk > 0; this.js.count = ns; this.js.visible = ns > 0; this.gH.instanceCount = h; this.jh.visible = h > 0;
    if (nk) this.jk.instanceMatrix.needsUpdate = true;
    if (ns) this.js.instanceMatrix.needsUpdate = true;
    if (h) { this.bH.clearUpdateRanges(); this.bH.addUpdateRange(0, h * 12); this.bH.needsUpdate = true; }
  }
  bersih() {
    for (const o of this.k) o.hidup = false;
    for (const o of this.s) o.hidup = false;
    for (const p of this.pop) p.t = 1;
    this.semua = false; this.hutang = 0; this.hasil.length = 0; this._siap(0, 0, 0);
  }
}
