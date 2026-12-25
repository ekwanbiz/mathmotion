// Lapisan melukis di atas satah: garis selebar piksel tetap, penanda titik, isian bentuk dan lengkung graf.
// Semua bucu diberi dalam koordinat satah dan diunjur oleh kamera yang sama, jadi kedudukannya tepat.
import {
  BufferAttribute, BufferGeometry, DynamicDrawUsage, Group, InstancedBufferAttribute, InstancedBufferGeometry, Mesh,
  ShaderMaterial, ShapeUtils, Vector2, Vector3,
} from 'three';
import { fmtNombor } from '../logik.js';
import { WARNA, vek } from './warna.js';
import { bahagianKoordinat } from './label.js';
import { keluar, lantun, lembut } from './animasi.js';

const VERT_GARIS = `
attribute vec4 aHujung, aWarna; attribute vec3 aSifat; attribute vec2 aT;
uniform vec2 uSkrin; uniform float uSeparuh;
varying vec3 vS; varying vec3 vSifat; varying vec4 vWarna; varying float vT;
void main() {
  vec4 a = projectionMatrix * modelViewMatrix * vec4(aHujung.x, 0.0, -aHujung.y, 1.0);
  vec4 b = projectionMatrix * modelViewMatrix * vec4(aHujung.z, 0.0, -aHujung.w, 1.0);
  const float E = 0.05; // potong bahagian di belakang kamera
  if (a.w < E && b.w < E) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  if (a.w < E) a = mix(b, a, (b.w - E) / (b.w - a.w)); else if (b.w < E) b = mix(a, b, (a.w - E) / (a.w - b.w));
  vec2 pa = a.xy / a.w * 0.5 * uSkrin, pb = b.xy / b.w * 0.5 * uSkrin, d = pb - pa;
  float L = length(d), separuh = uSeparuh * aSifat.z, pad = separuh + 9.0;
  vec2 u = L > 0.001 ? d / L : vec2(1.0, 0.0);
  float s = position.x < 0.5 ? -pad : L + pad, l = position.y * pad;
  vS = vec3(s, l, L); vSifat = vec3(aSifat.xy, separuh); vWarna = aWarna;
  vT = mix(aT.x, aT.y, position.x);
  gl_Position = vec4((pa + u * s + vec2(-u.y, u.x) * l) * 2.0 / uSkrin, 0.0, 1.0);
}`;
const FRAG_GARIS = `
uniform float uDpr, uPotong;
varying vec3 vS; varying vec3 vSifat; varying vec4 vWarna; varying float vT;
void main() {
  // Hujung tanpa penutup bertindih separuh piksel sahaja dengan ruas sebelah, jadi tiada celah dan cahayanya tidak berganda
  if ((vS.x < -0.6 && vSifat.x < 0.5) || (vS.x > vS.z + 0.6 && vSifat.y < 0.5) || vT > uPotong) discard;
  float d = length(vec2(vS.x - clamp(vS.x, 0.0, vS.z), vS.y)) - vSifat.z;
  float teras = clamp(0.5 - d * uDpr, 0.0, 1.0), sarung = clamp(0.5 - (d - 1.4) * uDpr, 0.0, 1.0) * step(1.2, vSifat.z);
  float nyala = d < 0.0 ? 1.0 : exp(-d * 0.42) * smoothstep(9.0, 5.0, d);
  float kepala = uPotong < 1.0 ? exp((vT - uPotong) * 26.0) : 0.0;
  vec3 w = mix(vWarna.rgb, vec3(1.0), kepala);
  float a = max(teras, max(sarung * 0.72, nyala * 0.42 * step(1.2, vSifat.z)));
  gl_FragColor = vec4(mix(mix(w, vec3(0.02, 0.03, 0.12), sarung * 0.8), w, teras), a * vWarna.a);
}`;

function lapisanGaris(muat, seragam, uPotong) {
  const geo = new InstancedBufferGeometry(), atribut = {};
  geo.setAttribute('position', new BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  for (const [nama, n] of [['aHujung', 4], ['aWarna', 4], ['aSifat', 3], ['aT', 2]]) {
    atribut[nama] = new InstancedBufferAttribute(new Float32Array(muat * n), n).setUsage(DynamicDrawUsage);
    geo.setAttribute(nama, atribut[nama]);
  }
  geo.instanceCount = 0;
  const mesh = new Mesh(geo, new ShaderMaterial({
    vertexShader: VERT_GARIS, fragmentShader: FRAG_GARIS, uniforms: { ...seragam, uPotong },
    transparent: true, depthTest: false, depthWrite: false,
  }));
  mesh.frustumCulled = false; mesh.visible = false;
  return {
    mesh,
    // ruas: {a, b, warna: Vector3, alfa, tebal, penutup:[mula, akhir], t:[t0, t1]}
    tulis(ruas) {
      const n = Math.min(muat, ruas.length);
      for (let i = 0; i < n; i++) {
        const { a, b, warna, alfa = 1, tebal = 1, penutup = [1, 1], t = [0, 0] } = ruas[i];
        atribut.aHujung.setXYZW(i, a.x, a.y, b.x, b.y);
        atribut.aWarna.setXYZW(i, warna.x, warna.y, warna.z, alfa);
        atribut.aSifat.setXYZ(i, penutup[0], penutup[1], tebal);
        atribut.aT.setXY(i, t[0], t[1]);
      }
      for (const x of Object.values(atribut)) x.needsUpdate = true;
      geo.instanceCount = n; mesh.visible = n > 0;
    },
  };
}

// Penanda terbaring pada satah: teras penuh pada titik, dengan cincin pilihan.
function lapisanTitik(muat) {
  const geo = new InstancedBufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array([-1, 0, 1, 1, 0, 1, 1, 0, -1, -1, 0, -1]), 3));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  const aTitik = new InstancedBufferAttribute(new Float32Array(muat * 4), 4).setUsage(DynamicDrawUsage);
  const aWarna = new InstancedBufferAttribute(new Float32Array(muat * 4), 4).setUsage(DynamicDrawUsage);
  geo.setAttribute('aTitik', aTitik); geo.setAttribute('aWarna', aWarna);
  geo.instanceCount = 0;
  const mesh = new Mesh(geo, new ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `attribute vec4 aTitik, aWarna; varying vec2 vP; varying vec2 vJ; varying vec4 vWarna;
      void main() { float r = max(aTitik.z, aTitik.w) + 0.3; vP = position.xz * r; vJ = aTitik.zw; vWarna = aWarna;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(aTitik.x + position.x * r, 0.0, -aTitik.y + position.z * r, 1.0); }`,
    fragmentShader: `varying vec2 vP; varying vec2 vJ; varying vec4 vWarna;
      float isi(float d, float px) { return clamp(0.5 - d / px, 0.0, 1.0); }
      void main() { float r = length(vP), px = max(fwidth(vP.x), fwidth(vP.y)), teras = isi(r - vJ.x, px);
      float cincin = vJ.y > 0.0 ? isi(abs(r - vJ.y) - max(0.034, px * 0.8), px) : 0.0;
      float sarung = max(isi(r - vJ.x - 0.065, px) * step(0.1, vJ.x), vJ.y > 0.0 ? isi(abs(r - vJ.y) - 0.08, px) * 0.6 : 0.0);
      float luar = max(vJ.x, vJ.y), nyala = exp(-max(0.0, r - luar) * 9.0) * smoothstep(luar + 0.3, luar + 0.1, r) * 0.34 * step(0.1, vJ.x);
      float t = max(teras, cincin);
      gl_FragColor = vec4(mix(mix(vWarna.rgb, vec3(0.02, 0.03, 0.12), sarung), vWarna.rgb, t), max(t, max(sarung * 0.85, nyala)) * vWarna.a); }`,
  }));
  mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = 4.2;
  return {
    mesh,
    tulis(senarai) {
      const n = Math.min(muat, senarai.length);
      for (let i = 0; i < n; i++) {
        const { x, y, teras, cincin = 0, warna, skala = 1, alfa = 1 } = senarai[i];
        aTitik.setXYZW(i, x, y, teras * skala, cincin * skala);
        aWarna.setXYZW(i, warna.x, warna.y, warna.z, alfa);
      }
      aTitik.needsUpdate = aWarna.needsUpdate = true;
      geo.instanceCount = n; mesh.visible = n > 0;
    },
  };
}

const PUTIH = vek(WARNA.teks), EMAS = vek(WARNA.matlamat), BIRU = vek(WARNA.x), UNGU = vek(WARNA.y), GELAP = new Vector3(0.03, 0.05, 0.18);
const titikAntara = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

export function createPlot({ anim, label }) {
  const kumpulan = new Group();
  const seragam = { uSkrin: { value: new Vector2(1, 1) }, uSeparuh: { value: 1.8 }, uDpr: { value: 1 } };
  const uPotong = { value: 1 };
  const garis = lapisanGaris(48, seragam, { value: 9 }), lengkung = lapisanGaris(512, seragam, uPotong), titik = lapisanTitik(48);
  garis.mesh.renderOrder = 4; lengkung.mesh.renderOrder = 4.1;
  const isian = new Mesh(new BufferGeometry(), new ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    uniforms: { uPusat: { value: new Vector2() }, uJejari: { value: 0 }, uWarna: { value: EMAS } },
    vertexShader: 'varying vec2 vP; void main() { vP = vec2(position.x, -position.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec2 uPusat; uniform float uJejari; uniform vec3 uWarna; varying vec2 vP;
      void main() { float d = uJejari - length(vP - uPusat); if (d < 0.0) discard;
      gl_FragColor = vec4(uWarna, 0.27 + 0.4 * exp(-d * 2.2)); }`,
  }));
  isian.frustumCulled = false; isian.visible = false; isian.renderOrder = 3.5;
  kumpulan.add(isian, garis.mesh, lengkung.mesh, titik.mesh);

  const titikSet = new Map(), garisSet = new Map(), pin = new Map();
  let sementara = null, ukuran = [], kotor = false, siapT = 0;
  const kunciTitik = (id) => 'titik:' + id, kunciPin = (i) => 'pin:' + i;

  function titikPlot(id, x, y, teks) {
    const t = { x, y, skala: 0 };
    titikSet.set(id, t);
    if (teks) label.letak(kunciTitik(id), { jenis: 'huruf', bahagian: [[teks, WARNA.teks]], titik: t, jarak: 9 });
    else label.buang(kunciTitik(id));
    anim.main(360, (s) => { t.skala = Math.max(0.01, s); kotor = true; }, lantun);
  }
  function garisPlot(id, dari, ke, { warna = WARNA.teks } = {}) {
    const g = { a: { x: dari.x, y: dari.y }, b: { x: ke.x, y: ke.y }, warna: vek(warna), t: 0 };
    garisSet.set(id, g);
    anim.main(200, (s) => { g.t = s; kotor = true; }, keluar);
  }
  function garisSementara(dari, ke) {
    sementara = dari && ke ? { a: { x: dari.x, y: dari.y }, b: { x: ke.x, y: ke.y } } : null;
    kotor = true;
  }
  function lokasi(senarai) {
    for (let i = 0; i < pin.size; i++) label.buang(kunciPin(i));
    pin.clear(); kotor = true;
    senarai?.forEach(({ x, y, label: teks }, i) => {
      const t = { x, y, skala: 0 };
      pin.set(i, t);
      label.letak(kunciPin(i), { jenis: 'lokasi', bahagian: bahagianKoordinat({ x, y }, teks), titik: t, jarak: 13 });
      anim.main(420, (s) => { t.skala = Math.max(0.01, s); kotor = true; }, lantun);
    });
  }

  // Kaki mendatar = perubahan x (sian), kaki menegak = perubahan y (ungu).
  function garisJarak(a, b, pilihan) {
    for (const k of ['jarak', 'kakiX', 'kakiY']) label.buang(k);
    ukuran = []; kotor = true;
    if (!a || !b) return;
    const { segitiga = false, teks = null } = pilihan ?? {}, dx = Math.abs(b.x - a.x), dy = Math.abs(b.y - a.y);
    const c = { x: b.x, y: a.y }, serong = dx > 0 && dy > 0;
    const utama = { a, b, warna: teks ? EMAS : segitiga && !serong ? (dy ? UNGU : BIRU) : PUTIH, tebal: 1.1, unit: segitiga && !serong ? dx + dy : 0 };
    if (segitiga && serong) {
      ukuran.push({ a, b: c, warna: BIRU, unit: dx }, { a: c, b, warna: UNGU, unit: dy }, ...sikuTegak(a, b, c));
      label.letak('kakiX', { jenis: 'panjang', bahagian: [[fmtNombor(dx), WARNA.x]], garis: [a, c], jauhi: b });
      label.letak('kakiY', { jenis: 'panjang', bahagian: [[fmtNombor(dy), WARNA.y]], garis: [c, b], jauhi: a });
    }
    ukuran.push(utama);
    if (teks) label.letak('jarak', { jenis: 'jawapan', bahagian: [[teks, WARNA.matlamat]], garis: [a, b], jauhi: segitiga && serong ? c : null });
    for (const g of ukuran) g.t = 0;
    anim.main(480, (s) => { for (const g of ukuran) g.t = s; kotor = true; });
  }
  function sikuTegak(a, b, c) {
    const s = 0.4, kx = Math.sign(a.x - c.x) * s, ky = Math.sign(b.y - c.y) * s;
    const p = { x: c.x + kx, y: c.y }, q = { x: c.x + kx, y: c.y + ky }, r = { x: c.x, y: c.y + ky };
    return [{ a: p, b: q, warna: PUTIH, tebal: 0.45, alfa: 0.9 }, { a: q, b: r, warna: PUTIH, tebal: 0.45, alfa: 0.9 }];
  }

  function siapkan(ms) { return anim.main(ms, (t) => { siapT = t; kotor = true; }); }

  async function isiBentuk(bucu) {
    const v = bucu.map((p) => new Vector2(p.x, p.y)), segi = ShapeUtils.triangulateShape(v, []);
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(new Float32Array(v.flatMap((p) => [p.x, 0, -p.y])), 3));
    // Susun semula supaya semua segi tiga menghadap ke atas tanpa mengira arah bucu
    geo.setIndex(segi.flatMap(([i, j, k]) => (v[j].clone().sub(v[i]).cross(v[k].clone().sub(v[i])) > 0 ? [i, j, k] : [i, k, j])));
    isian.geometry.dispose(); isian.geometry = geo;
    const pusat = v.reduce((s, p) => s.add(p), new Vector2()).divideScalar(v.length), u = isian.material.uniforms;
    u.uPusat.value.copy(pusat);
    const jauh = Math.max(...v.map((p) => p.distanceTo(pusat))) + 1.6;
    isian.visible = true;
    siapkan(300);
    await anim.main(750, (t) => { u.uJejari.value = jauh * t; }, keluar).janji;
  }

  async function lukisGraf(sampel) {
    if (sampel.length < 2) return;
    const s = [...sampel].sort((p, q) => p.x - q.x), x0 = s[0].x, julat = s.at(-1).x - x0 || 1, n = s.length - 2;
    uPotong.value = 0;
    lengkung.tulis(s.slice(1).map((b, i) => ({
      a: s[i], b, warna: EMAS, tebal: 1.1, penutup: [+(i === 0), +(i === n)], t: [(s[i].x - x0) / julat, (b.x - x0) / julat],
    })));
    // Tali lurus antara titik bukan sebahagian daripada lengkung, jadi ia pudar apabila lengkung siap
    siapkan(1000);
    await anim.main(1100, (t) => {
      uPotong.value = t;
      for (const g of garisSet.values()) g.pudar = t;
      if (t >= 1) garisSet.clear();
      kotor = true;
    }, lembut).janji;
  }

  function tulisSemua() {
    const ruas = [], bulat = [];
    const warnaSiap = (w) => (siapT > 0 ? w.clone().lerp(EMAS, siapT) : w);
    for (const g of garisSet.values()) ruas.push({ a: g.a, b: titikAntara(g.a, g.b, g.t), warna: warnaSiap(g.warna), alfa: 1 - (g.pudar || 0) });
    for (const g of ukuran) {
      ruas.push({ ...g, b: titikAntara(g.a, g.b, g.t), t: undefined });
      for (let i = 1; i < (g.unit || 0); i++) if (i / g.unit <= g.t) bulat.push({ ...titikAntara(g.a, g.b, i / g.unit), teras: 0.07, warna: GELAP });
    }
    if (sementara) {
      ruas.push({ ...sementara, warna: PUTIH, alfa: 0.8 });
      bulat.push({ ...sementara.b, teras: 0.11, warna: PUTIH });
    }
    for (const t of titikSet.values()) bulat.push({ x: t.x, y: t.y, skala: t.skala, teras: 0.15, cincin: 0.29, warna: warnaSiap(PUTIH) });
    for (const t of pin.values()) bulat.push({ x: t.x, y: t.y, skala: t.skala, teras: 0.15, cincin: 0.36, warna: PUTIH });
    garis.tulis(ruas); titik.tulis(bulat);
    kotor = false;
  }

  function kosong() {
    for (const s of [titikSet, garisSet, pin]) s.clear();
    label.kosong();
    sementara = null; ukuran = []; siapT = 0;
    lengkung.tulis([]);
    isian.geometry.dispose(); isian.geometry = new BufferGeometry(); isian.visible = false;
    tulisSemua();
  }

  return {
    kumpulan, titikPlot, garisPlot, garisSementara, lokasi, garisJarak, isiBentuk, lukisGraf, kosong,
    kemas(lebar, tinggi, dpr, pxSeunit) {
      seragam.uSkrin.value.set(lebar, tinggi); seragam.uDpr.value = dpr;
      seragam.uSeparuh.value = Math.min(4, Math.max(1.75, pxSeunit * 0.062));
      if (kotor) tulisSemua();
    },
    // Benda yang label perlu elakkan
    halangan: () => ({ titik: [...titikSet.values(), ...pin.values()], garis: [...garisSet.values(), ...ukuran] }),
  };
}
