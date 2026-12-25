// Alat bersama untuk membina arena: geometri dicantum ikut bahan supaya draw call kekal rendah.
import * as THREE from '../lib/three.js';

const D = new THREE.Object3D(), C1 = new THREE.Color(), C2 = new THREE.Color(), V = new THREE.Vector3();
export const TAU = Math.PI * 2;

export function rawak(benih) {               // mulberry32: susunan sama setiap kali
  let a = benih >>> 0;
  const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.antara = (x, y) => x + f() * (y - x);
  f.pilih = s => s[Math.floor(f() * s.length)];
  return f;
}
export function kanvas(w, h = w) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
export const FON = '"Russo One", "Rubik", Impact, sans-serif';

// Lukis tiga lapisan (warna, kekasaran, timbul) serentak supaya sambungan panel sepadan.
class Lapis {
  constructor(n) { this.n = n; [this.cw, this.w] = kanvas(n); [this.cr, this.r] = kanvas(n); [this.cb, this.b] = kanvas(n); }
  isi(c, r, b) { this.kotak(0, 0, this.n, this.n, c, r, b); }
  kotak(x, y, w, h, c, r, b) {
    if (c != null) { this.w.fillStyle = c; this.w.fillRect(x, y, w, h); }
    if (r != null) { this.r.fillStyle = kelabu(r); this.r.fillRect(x, y, w, h); }
    if (b != null) { this.b.fillStyle = kelabu(b); this.b.fillRect(x, y, w, h); }
  }
  bulat(x, y, j, c, r, b) { for (const [g, f] of [[this.w, c], [this.r, r != null && kelabu(r)], [this.b, b != null && kelabu(b)]]) if (f) { g.fillStyle = f; g.beginPath(); g.arc(x, y, j, 0, TAU); g.fill(); } }
  garis(pts, t, c, r, b, tutup) {
    for (const [g, f] of [[this.w, c], [this.r, r != null && kelabu(r)], [this.b, b != null && kelabu(b)]]) if (f) {
      g.strokeStyle = f; g.lineWidth = t; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if (tutup) g.closePath(); g.stroke();
    }
  }
}
const kelabu = v => { const n = Math.round(Math.max(0, Math.min(1, v)) * 255); return `rgb(${n},${n},${n})`; };
export function cerah(hex, k) { C1.set(hex); const h = {}; C1.getHSL(h, THREE.SRGBColorSpace); C1.setHSL(h.h, h.s, Math.max(0, Math.min(1, h.l * k)), THREE.SRGBColorSpace); return '#' + C1.getHexString(); }

export class Bina {
  constructor(scene, kualiti) {
    this.scene = scene; this.kualiti = kualiti; this.tinggi = kualiti === 'tinggi';
    this.g = new THREE.Group(); this.g.name = 'arena'; scene.add(this.g);
    this.sisa = []; this.anim = []; this.colliders = []; this.bahan = {}; this.lis = new Map();
    this.sasaran = this.g; this.hidup = true;
    const M = o => this.simpan(new THREE.MeshStandardMaterial({ vertexColors: true, ...o }));
    this.bahan.cat = M({ roughness: 0.5, metalness: 0.12 });
    this.bahan.logam = M({ roughness: 0.36, metalness: 0.7 });
    this.bahan.nyala = this.simpan(new THREE.MeshBasicMaterial({ vertexColors: true }));
    this.bahan.holo = this.simpan(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  }
  simpan(x) { this.sisa.push(x); return x; }
  tekstur(c, { ulang = true, srgb = true, rx = 1, ry = 1, aniso = 8 } = {}) {
    const t = this.simpan(new THREE.CanvasTexture(c));
    if (ulang) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.repeat.set(rx, ry); t.anisotropy = this.tinggi ? aniso : Math.min(4, aniso); return t;
  }
  // Tambah geometri pada timbunan bahan. w = warna atau [bawah, atas]; m = meter setiap ulangan tekstur.
  t(mat, geo, o = {}) {
    const { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, sx = s, sy = s, sz = s, w = 0xffffff, kuat = 1, bayang = true, m, geser = 0, atasKosong } = o;
    if (!geo.index) { const n = geo.attributes.position.count, ix = new Uint32Array(n); for (let i = 0; i < n; i++) ix[i] = i; geo.setIndex(new THREE.BufferAttribute(ix, 1)); }
    for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'uv', o.kekal && 'color'].includes(k)) geo.deleteAttribute(k);
    geo.clearGroups(); geo.morphAttributes = {};
    const p = geo.attributes.position, nn = geo.attributes.normal, n = p.count, c = new Float32Array(n * 3);
    if (o.kekal) c.set(geo.attributes.color.array);
    else if (Array.isArray(w)) {
      geo.computeBoundingBox(); const { min, max } = geo.boundingBox, h = max.y - min.y || 1;
      C1.set(w[0]); C2.set(w[1]);
      for (let i = 0; i < n; i++) { const a = (p.getY(i) - min.y) / h; c[i * 3] = (C1.r + (C2.r - C1.r) * a) * kuat; c[i * 3 + 1] = (C1.g + (C2.g - C1.g) * a) * kuat; c[i * 3 + 2] = (C1.b + (C2.b - C1.b) * a) * kuat; }
    } else { C1.set(w); for (let i = 0; i < n; i++) { c[i * 3] = C1.r * kuat; c[i * 3 + 1] = C1.g * kuat; c[i * 3 + 2] = C1.b * kuat; } }
    geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
    if (m) {
      const uv = geo.attributes.uv;
      for (let i = 0; i < n; i++) {
        const ax = Math.abs(nn.getX(i)), ay = Math.abs(nn.getY(i)), az = Math.abs(nn.getZ(i));
        if (ay > ax && ay > az) atasKosong ? uv.setXY(i, 0, 0) : uv.setXY(i, p.getX(i) / m + geser, p.getZ(i) / m);
        else if (ax > az) uv.setXY(i, p.getZ(i) / m + geser, p.getY(i) / m + geser); else uv.setXY(i, p.getX(i) / m + geser, p.getY(i) / m + geser);
      }
    }
    D.position.set(x, y, z); D.rotation.set(rx, ry, rz, 'YXZ'); D.scale.set(sx, sy, sz); D.updateMatrix(); geo.applyMatrix4(D.matrix);
    const k = mat + (bayang ? '|b' : '|');
    if (!this.lis.has(k)) this.lis.set(k, []);
    this.lis.get(k).push(geo); return geo;
  }
  // Kotak: r > 0 = bucu bulat. (x,z) pusat, y = tapak.
  k(mat, [w, h, d], x, y, z, warna, o = {}) {
    const { r = 0, seg = 1 } = o;
    const g = r > 0 ? new THREE.RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d);
    if (!o.rx && !o.rz) return this.t(mat, g, { x, y: y + h / 2, z, w: warna, ...o });
    return this.t(mat, g, { x, y, z, w: warna, ...o });
  }
  // Silinder/tirus: y = tapak
  s(mat, [ra, rb, h], x, y, z, warna, o = {}) {
    return this.t(mat, new THREE.CylinderGeometry(ra, rb, h, o.n || 16, 1, !!o.buka), { x, y: o.rx || o.rz ? y : y + h / 2, z, w: warna, ...o });
  }
  bola(mat, r, x, y, z, warna, o = {}) { return this.t(mat, new THREE.SphereGeometry(r, o.n || 14, o.nh || 10, 0, TAU, 0, o.sudut || Math.PI), { x, y, z, w: warna, ...o }); }
  donat(mat, r, t, x, y, z, warna, o = {}) { return this.t(mat, new THREE.TorusGeometry(r, t, o.nt || 8, o.n || 40, o.lengkung || TAU), { x, y, z, w: warna, ...o }); }
  cincin(mat, r0, r1, y, warna, o = {}) { return this.t(mat, new THREE.RingGeometry(r0, r1, o.n || 72, 1, o.mula || 0, o.panjang || TAU), { y, rx: -Math.PI / 2, w: warna, bayang: false, ...o }); }
  // Pagar: bentuk profil [r,y] diputar
  putar(mat, titik, warna, o = {}) { return this.t(mat, new THREE.LatheGeometry(titik.map(p => new THREE.Vector2(p[0], p[1])), o.n || 72, o.mula || 0, o.panjang || TAU), { w: warna, ...o }); }
  paip(mat, pts, r, warna, o = {}) { return this.t(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', o.tegang ?? 0.08), o.seg || 24, r, o.n || 8), { w: warna, ...o }); }

  cantum(ke = this.g) {
    const hasil = [];
    for (const [k, l] of this.lis) {
      const [nm, b] = k.split('|'); const g = l.length > 1 ? THREE.mergeGeometries(l) : l[0];
      if (!g) throw new Error('cantum gagal ' + k);
      if (l.length > 1) l.forEach(x => x.dispose());
      const m = new THREE.Mesh(g, this.bahan[nm]), padat = !['nyala', 'holo', 'tanda', 'holoTanda'].includes(nm);
      m.castShadow = !!b && padat; m.receiveShadow = padat; m.name = k; ke.add(m); hasil.push(m);
    }
    this.lis = new Map(); return hasil;
  }
  // Bahagian bergerak: bina dalam kumpulan sendiri
  alih(fn, ke = this.g) { const dulu = this.lis; this.lis = new Map(); const g = new THREE.Group(); fn(g); this.cantum(g); this.lis = dulu; ke.add(g); return g; }
  // Satu geometri banyak warna untuk InstancedMesh
  gabung(fn) { const dulu = this.lis; this.lis = new Map(); fn(); const l = [...this.lis.values()].flat(); this.lis = dulu; const g = l.length > 1 ? THREE.mergeGeometries(l) : l[0]; return g; }
  inst(mat, geo, senarai, { bayang = false, terima = true } = {}) {
    const m = new THREE.InstancedMesh(geo, this.bahan[mat], senarai.length);
    senarai.forEach((o, i) => { letak(m, i, o); if (o.w != null) m.setColorAt(i, C1.set(o.w)); });
    m.castShadow = bayang; m.receiveShadow = terima && mat !== 'nyala' && mat !== 'holo'; m.frustumCulled = false; this.g.add(m); return m;
  }

  // Atlas tanda: semua papan tanda kongsi satu tekstur. `lukis(g,w,h)`
  atlas(n = this.tinggi ? 2048 : 1024) {
    const [c, g] = kanvas(n), k = n / 2048; let px = 0, py = 0, bh = 0; const semua = [];
    const tex = this.tekstur(c, { ulang: false });
    this.bahan.tanda = this.simpan(new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, side: THREE.DoubleSide }));
    this.bahan.holoTanda = this.simpan(new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    const lukis = s => { g.save(); g.scale(k, k); g.translate(s.x, s.y); g.beginPath(); g.rect(0, 0, s.w, s.h); g.clip(); g.fillStyle = '#000'; g.fillRect(0, 0, s.w, s.h); g.textAlign = 'center'; g.textBaseline = 'middle'; s.f(g, s.w, s.h); g.restore(); };
    this.tanda = (w, h, f) => {
      if (px + w > 2048) { px = 0; py += bh + 4; bh = 0; }
      if (py + h > 2048) console.warn('atlas penuh');
      const s = { x: px, y: py, w, h, f }; px += w + 4; bh = Math.max(bh, h); semua.push(s); lukis(s);
      s.uv = [(s.x + 1) / 2048, 1 - (s.y + h - 1) / 2048, (s.x + w - 1) / 2048, 1 - (s.y + 1) / 2048]; return s;
    };
    // Fon web mungkin lambat: lukis semula bila sudah sedia.
    document.fonts?.load?.('40px "Russo One"').then(l => { if (this.hidup && l.length) { semua.forEach(lukis); tex.needsUpdate = true; } }).catch(() => {});
  }
  papan(s, W, H, o = {}) {
    const g = o.geo || new THREE.PlaneGeometry(W, H), uv = g.attributes.uv, [a, b, c, d] = s.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, a + (c - a) * uv.getX(i), b + (d - b) * uv.getY(i));
    return this.t(o.holo ? 'holoTanda' : 'tanda', g, { bayang: false, ...o });
  }

  // Lantai: geometri rata pada XZ dengan UV meter
  lantai(mat, geo, y, m, warnaFn) {
    geo.rotateX(-Math.PI / 2); const p = geo.attributes.position, uv = geo.attributes.uv, c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { uv.setXY(i, p.getX(i) / m, p.getZ(i) / m); const k = warnaFn ? warnaFn(p.getX(i), p.getZ(i)) : 1; c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = k; }
    geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
    const me = new THREE.Mesh(geo, this.bahan[mat]); me.position.y = y; me.receiveShadow = true; this.g.add(me); return me;
  }
  bahanLantai(nm, L, o = {}) {
    const t = { map: this.tekstur(L.cw), roughnessMap: this.tekstur(L.cr, { srgb: false }) };
    if (this.tinggi) t.bumpMap = this.tekstur(L.cb, { srgb: false });
    return this.bahan[nm] = this.simpan(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.45, roughness: 1, bumpScale: 1.2, ...t, ...o }));
  }
  // Decal besar di lantai
  decal(nPx, meter, lukis, o = {}) {
    const n = this.tinggi ? nPx : nPx / 2, [c, g] = kanvas(n); g.scale(n / meter, n / meter); g.translate(meter / 2, meter / 2);
    g.textAlign = 'center'; g.textBaseline = 'middle'; lukis(g);
    const nm = 'decal' + this.sisa.length;
    this.bahan[nm] = this.simpan(new THREE.MeshStandardMaterial({ map: this.tekstur(c, { ulang: false }), transparent: true, depthWrite: false, roughness: 0.5, metalness: 0.2, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, ...o.bahan }));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(meter, meter).rotateX(-Math.PI / 2), this.bahan[nm]);
    m.position.set(o.x || 0, 0.008, o.z || 0); m.receiveShadow = true; m.renderOrder = 1; this.g.add(m); return m;
  }
  jalur(a = '#ffc21f', b = '#20242c', nm = 'jalur') {
    const [c, g] = kanvas(128); g.fillStyle = a; g.fillRect(0, 0, 128, 128); g.fillStyle = b;
    for (let i = -1; i < 2; i++) { g.beginPath(); const x = i * 128; g.moveTo(x, 128); g.lineTo(x + 64, 128); g.lineTo(x + 192, 0); g.lineTo(x + 128, 0); g.fill(); }
    this.bahan[nm] = this.simpan(new THREE.MeshStandardMaterial({ map: this.tekstur(c), vertexColors: true, roughness: 0.5, metalness: 0.15 }));
  }

  langit(lukis, { jejari = 200, w = 2048 } = {}) {
    if (!this.tinggi) w = 1024;
    const [c, g] = kanvas(w, w / 2), k = w / 2048; g.scale(k, k);
    const h = { g, W: 2048, H: 1024,
      gradien(st) { const G = g.createLinearGradient(0, 0, 0, 1024); st.forEach(([el, c]) => G.addColorStop(Math.min(1, Math.max(0, 0.5 - el / 180)), c)); g.fillStyle = G; g.fillRect(0, 0, 2048, 1024); },
      xy(az, el) { return [((az / 360 + 0.75) % 1 + 1) % 1 * 2048, 512 - el / 180 * 1024]; },      // az 0 = -Z, + ke kanan
      kabur(az, el, r, c, al = 1, ex = 1) {   // tompok lembut
        const [x, y] = h.xy(az, el), R = r / 180 * 1024;
        for (const dx of [-2048, 0, 2048]) { if (x + dx + R * ex < 0 || x + dx - R * ex > 2048) continue; g.save(); g.translate(x + dx, y); g.scale(ex, 1); const G = g.createRadialGradient(0, 0, 0, 0, 0, R); G.addColorStop(0, c + hx(al)); G.addColorStop(0.5, c + hx(al * 0.55)); G.addColorStop(1, c + '00'); g.fillStyle = G; g.fillRect(-R, -R, R * 2, R * 2); g.restore(); }
      } };
    lukis(h);
    const m = new THREE.Mesh(new THREE.SphereGeometry(jejari, 40, 24), this.simpan(new THREE.MeshBasicMaterial({ map: this.tekstur(c, { aniso: 1 }), side: THREE.BackSide, fog: false, depthWrite: false })));
    m.renderOrder = -10; m.frustumCulled = false; this.g.add(m); this.dom = m; return m;
  }

  cahaya({ langit, tanah, hemi, suria, kuat, arah, luas = 22 }) {
    this.g.add(new THREE.HemisphereLight(langit, tanah, hemi));
    const L = this.lampu = new THREE.DirectionalLight(suria, kuat), n = this.tinggi ? 2048 : 1024, c = L.shadow.camera;
    this.arah = new THREE.Vector3(...arah).normalize().multiplyScalar(60);
    L.castShadow = true; L.shadow.mapSize.set(n, n); c.left = c.bottom = -luas; c.right = c.top = luas; c.near = 5; c.far = 110;
    L.shadow.bias = -0.0004; L.shadow.normalBias = 0.04; L.shadow.radius = 2; this.langkahBayang = luas * 2 / n * 8;
    this.g.add(L, L.target); this.ikut(V.set(0, 0, 0));
  }
  ikut(p) {
    const s = this.langkahBayang, x = Math.round(p.x / s) * s, z = Math.round(p.z / s) * s;
    this.lampu.target.position.set(x, 0, z); this.lampu.position.set(x + this.arah.x, this.arah.y, z + this.arah.z);
    if (this.dom) this.dom.position.set(p.x, 0, p.z);
  }
  // Zarah sekeliling pemain (salji, bara, debu) dalam satu Points
  zarah(n, { luas = 50, tinggi = 16, warna = 0xffffff, saiz = 0.15, jatuh = -1, angin = 0.5, alfa = 0.9, tambah = false }) {
    const r = rawak(9), p = new Float32Array(n * 3), v = new Float32Array(n);
    for (let i = 0; i < n; i++) { p[i * 3] = r.antara(-luas / 2, luas / 2); p[i * 3 + 1] = r() * tinggi; p[i * 3 + 2] = r.antara(-luas / 2, luas / 2); v[i] = r.antara(0.6, 1.4); }
    const [c, g] = kanvas(32), G = g.createRadialGradient(16, 16, 0, 16, 16, 16); G.addColorStop(0, '#fff'); G.addColorStop(0.4, '#ffffffcc'); G.addColorStop(1, '#ffffff00'); g.fillStyle = G; g.fillRect(0, 0, 32, 32);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const m = new THREE.Points(geo, this.simpan(new THREE.PointsMaterial({ map: this.tekstur(c, { ulang: false }), size: saiz, color: warna, transparent: true, opacity: alfa, depthWrite: false, blending: tambah ? THREE.AdditiveBlending : THREE.NormalBlending })));
    m.frustumCulled = false; this.g.add(m);
    this.anim.push((dt, t) => { for (let i = 0; i < n; i++) { let y = p[i * 3 + 1] + jatuh * v[i] * dt; y = y < 0 ? y + tinggi : y > tinggi ? y - tinggi : y; p[i * 3 + 1] = y; p[i * 3] += Math.sin(t * 0.7 + i) * angin * dt; } geo.attributes.position.needsUpdate = true; });
    return m;
  }

  pepejal(x, z, sx, sz, y1, y0 = 0) { this.colliders.push({ jenis: 'kotak', x, z, sx, sz, y0, y1, yaw: 0 }); }
  tiang(x, z, r, y1, y0 = 0) { this.colliders.push({ jenis: 'silinder', x, z, r, y0, y1 }); }

  siap(id, o) {
    this.cantum();
    const A = { id, colliders: this.colliders, ...o,
      update: (dt, t, p) => { if (p) this.ikut(p); for (const f of this.anim) f(dt, t, p); },
      dispose: () => {
        if (!this.hidup) return; this.hidup = false;
        this.g.traverse(m => { m.geometry?.dispose(); if (m.isInstancedMesh) m.dispose(); if (m.isLight) m.dispose?.(); });
        this.sisa.forEach(x => x.dispose()); this.sisa.length = this.anim.length = 0; this.scene.remove(this.g);
        this.scene.background = null; this.scene.fog = null;
      } };
    A.update(0, 0, new THREE.Vector3(o.mula.x, 0, o.mula.z)); return A;
  }
}
const hx = a => Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');
export function letak(m, i, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, sx = s, sy = s, sz = s }) {
  D.position.set(x, y, z); D.rotation.set(rx, ry, rz, 'YXZ'); D.scale.set(sx, sy, sz); D.updateMatrix(); m.setMatrixAt(i, D.matrix);
}
export const suhu = (n, r, mula = 0, f) => Array.from({ length: n }, (_, i) => { const a = mula + i / n * TAU; return f ? f(a, i) : { x: Math.sin(a) * r, z: Math.cos(a) * r, ry: a }; });

// Lantai panel logam: petak dipecah rawak, jahitan jelas, bolt, gril. Boleh diulang (tileable).
export function panelLogam(n, o) {
  const L = new Lapis(n), r = rawak(o.benih || 3), k = n / 1024, { dasar, beza = 0.05, jahit = '#2a3038', kilat = 'rgba(255,255,255,.35)', petak = 4, gril = 0.12, aksen, licin = 0.38 } = o;
  L.isi(dasar, licin, 0.5); const q = n / petak, isi = Array.from({ length: petak }, () => Array(petak).fill(0));
  for (let j = 0; j < petak; j++) for (let i = 0; i < petak; i++) {
    if (isi[j][i]) continue;
    let a = 1, b = 1; const u = r();
    if (u < 0.3 && i + 1 < petak && !isi[j][i + 1]) a = 2; else if (u < 0.55 && j + 1 < petak) b = 2; else if (u < 0.7 && i + 1 < petak && j + 1 < petak && !isi[j][i + 1]) a = b = 2;
    for (let y = 0; y < b; y++) for (let x = 0; x < a; x++) isi[j + y][i + x] = 1;
    const x = i * q, y = j * q, w = a * q, h = b * q, f = r.antara(1 - beza, 1 + beza);
    L.kotak(x, y, w, h, cerah(dasar, f), licin + r.antara(-0.07, 0.1), 0.5 + r.antara(-0.03, 0.03));
    for (let s = 0; s < 26; s++) { const yy = y + r() * h; L.w.globalAlpha = 0.05; L.kotak(x + r() * w * 0.5, yy, w * r() * 0.5, k * 1.5, r() < 0.5 ? '#fff' : '#000'); L.w.globalAlpha = 1; }   // berus halus
    const t = 5 * k, e = 3 * k;
    L.kotak(x, y, w, t, jahit, 0.8, 0.12); L.kotak(x, y, t, h, jahit, 0.8, 0.12);
    L.kotak(x + t, y + t, w - t, e, kilat, null, 0.7); L.kotak(x + t, y + t, e, h - t, kilat, null, 0.7);
    L.kotak(x + t, y + h - e, w - t, e, 'rgba(0,0,0,.18)'); L.kotak(x + w - e, y + t, e, h - t, 'rgba(0,0,0,.18)');
    if (r() < gril) { const gw = Math.min(w, h) * 0.5, gx = x + (w - gw) / 2, gy = y + (h - gw) / 2; for (let s = 0; s < 6; s++) L.kotak(gx, gy + s * gw / 6, gw, gw / 13, jahit, 0.9, 0.05); }
    else if (r() < 0.3) { const m = 34 * k; L.garis([[x + m, y + m], [x + w - m, y + m], [x + w - m, y + h - m], [x + m, y + h - m]], 3 * k, 'rgba(0,0,0,.22)', 0.7, 0.25, true); if (aksen && r() < 0.6) L.kotak(x + m + 8 * k, y + m + 8 * k, 46 * k, 12 * k, aksen, 0.4); }
    const m = 18 * k; for (const [bx, by] of [[x + m, y + m], [x + w - m, y + m], [x + m, y + h - m], [x + w - m, y + h - m]]) { L.bulat(bx, by, 6 * k, 'rgba(0,0,0,.4)', 0.6, 0.2); L.bulat(bx - k, by - k, 3.5 * k, 'rgba(255,255,255,.35)', 0.3, 0.75); }
  }
  return L;
}
export { Lapis };
// Tekstur medan tenaga heksagon untuk sempadan
export function medanHeks(warna) {
  const [c, g] = kanvas(256, 256); g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); g.strokeStyle = warna; g.lineWidth = 3;
  const R = 256 / 6, hh = 256 / 6;
  for (let i = 0; i < 6; i++) for (let j = -1; j < 7; j++) { const cx = i * 256 / 4, cy = j * hh * 2 / 1.5 + (i % 2) * hh / 1.5; g.globalAlpha = 0.55; g.beginPath(); for (let a = 0; a < 6; a++) { const q = a * Math.PI / 3; g.lineTo(cx + Math.cos(q) * R, cy + Math.sin(q) * R * 0.77); } g.closePath(); g.stroke(); }
  g.globalAlpha = 1; return c;
}
// Dinding tenaga lutsinar: geometri + animasi
export function dindingTenaga(B, geo, warna, { rx = 40, ry = 2, kuat = 1, nm = 'medan' } = {}) {
  const tex = B.tekstur(medanHeks('#ffffff'), { rx, ry });
  B.bahan[nm] = B.simpan(new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  const p = geo.attributes.position, c = new Float32Array(p.count * 3); geo.computeBoundingBox(); const { min, max } = geo.boundingBox; C1.set(warna);
  for (let i = 0; i < p.count; i++) { const a = 1 - (p.getY(i) - min.y) / (max.y - min.y), k = (0.1 + a * a * 0.9) * kuat; c[i * 3] = C1.r * k; c[i * 3 + 1] = C1.g * k; c[i * 3 + 2] = C1.b * k; }
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const m = new THREE.Mesh(geo, B.bahan[nm]); m.renderOrder = 3; B.g.add(m);
  B.anim.push((dt, t) => { tex.offset.y = -(t * 0.06) % 1; B.bahan[nm].color.setScalar(0.85 + Math.sin(t * 1.7) * 0.15); }); return m;
}
