// Label terapung bersaiz tetap (nama titik, koordinat pin, panjang). Satu tekstur, satu panggilan lukis.
// Setiap label memilih tempat yang paling kurang menindih titik, garis, nombor paksi dan label lain.
import { BufferAttribute, BufferGeometry, CanvasTexture, DynamicDrawUsage, Mesh, NoColorSpace, ShaderMaterial, Vector2 } from 'three';
import { fmt } from '../logik.js';
import { FON, WARNA, css } from './warna.js';

const LAJUR = 2, BARIS = 8, SEL_W = 512, SEL_H = 128, SKALA = 3.2; // piksel tekstur bagi satu piksel CSS
const GAYA = {
  huruf: { fon: 16, tinggi: 24, alas: 7, bingkai: 'rgba(234,240,255,0.42)' },
  lokasi: { fon: 15, tinggi: 26, alas: 9, bingkai: css(WARNA.teks) },
  panjang: { fon: 16, tinggi: 24, alas: 8, bingkai: null },
  jawapan: { fon: 17, tinggi: 29, alas: 11, bingkai: css(WARNA.matlamat) },
};
const ARAH = Array.from({ length: 16 }, (_, i) => [Math.cos(i * Math.PI / 8), Math.sin(i * Math.PI / 8)]);

// "(−3, 2)" dengan x sian dan y ungu, didahului nama titik jika ada.
export function bahagianKoordinat(p, nama) {
  const t = fmt(p), koma = t.indexOf(',');
  return [
    [nama ? nama + ' (' : '(', WARNA.teks], [t.slice(1, koma), WARNA.x], [', ', WARNA.teks],
    [t.slice(koma + 2, -1), WARNA.y], [')', WARNA.teks],
  ];
}

const luasTindih = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x - a.w, b.x - b.w))
  * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y - a.h, b.y - b.h));

// Panjang bahagian ruas p-q di dalam kotak k (w, h ialah separuh saiz).
function panjangDalam(k, p, q) {
  const d = [q.px - p.px, q.py - p.py], o = [p.px - k.x, p.py - k.y], s = [k.w, k.h];
  let t0 = 0, t1 = 1;
  for (let i = 0; i < 2; i++) {
    if (Math.abs(d[i]) < 1e-6) { if (Math.abs(o[i]) > s[i]) return 0; continue; }
    const a = (-s[i] - o[i]) / d[i], b = (s[i] - o[i]) / d[i];
    t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
  }
  return Math.max(0, t1 - t0) * Math.hypot(...d);
}

export function createLabel() {
  const c = document.createElement('canvas');
  c.width = LAJUR * SEL_W; c.height = BARIS * SEL_H;
  const g = c.getContext('2d'), peta = new CanvasTexture(c), muat = LAJUR * BARIS;
  peta.colorSpace = NoColorSpace; peta.anisotropy = 4;
  const geo = new BufferGeometry(), indeks = [];
  const dinamik = (n) => new BufferAttribute(new Float32Array(muat * 4 * n), n).setUsage(DynamicDrawUsage);
  const kedudukan = dinamik(3), uv = dinamik(2), alfa = dinamik(1);
  for (let i = 0; i < muat; i++) indeks.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
  geo.setAttribute('position', kedudukan); geo.setAttribute('uv', uv); geo.setAttribute('aAlfa', alfa); geo.setIndex(indeks);
  const mesh = new Mesh(geo, new ShaderMaterial({
    uniforms: { uPeta: { value: peta }, uSkrin: { value: new Vector2(1, 1) } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `uniform vec2 uSkrin; attribute float aAlfa; varying vec2 vUv; varying float vA;
      void main() { vUv = uv; vA = aAlfa; gl_Position = vec4(position.x / uSkrin.x * 2.0 - 1.0, 1.0 - position.y / uSkrin.y * 2.0, 0.0, 1.0); }`,
    fragmentShader: 'uniform sampler2D uPeta; varying vec2 vUv; varying float vA; void main() { vec4 t = texture2D(uPeta, vUv); gl_FragColor = vec4(t.rgb, t.a * vA); }',
  }));
  mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = 15;

  const set = new Map(), bebas = Array.from({ length: muat }, (_, i) => muat - 1 - i);

  const akar = /\u221a(\d+)/; // tanda punca dilukis sendiri supaya garis atasnya menutup nombor
  function ukur(bahagian) {
    return bahagian.reduce((w, [t]) => w + g.measureText(t.replace('√', '')).width + (akar.test(t) ? 46 : 0), 0);
  }
  function tulisBahagian(teks, x, y, tinggi) {
    const m = teks.match(akar);
    if (!m) { g.fillText(teks, x, y); return x + g.measureText(teks).width; }
    const depan = teks.slice(0, m.index), a = x + g.measureText(depan).width + 4, w = g.measureText(m[1]).width, h = tinggi * 0.47;
    g.fillText(depan, x, y);
    g.lineWidth = 5; g.beginPath();
    g.moveTo(a, y + 2); g.lineTo(a + 9, y - 3); g.lineTo(a + 20, y + h * 0.74); g.lineTo(a + 34, y - h); g.lineTo(a + 42 + w, y - h);
    g.stroke();
    g.fillText(m[1], a + 40, y);
    const ekor = teks.slice(m.index + m[0].length);
    g.fillText(ekor, a + 42 + w, y);
    return a + 42 + w + g.measureText(ekor).width;
  }
  function lukis(l) {
    const { fon, tinggi, alas, bingkai } = GAYA[l.jenis], X = (l.slot % LAJUR) * SEL_W, Y = Math.floor(l.slot / LAJUR) * SEL_H;
    g.clearRect(X, Y, SEL_W, SEL_H);
    g.font = `700 ${fon * SKALA}px ${FON}`; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round';
    const teks = ukur(l.bahagian), w = Math.max(tinggi * SKALA, teks + alas * 2 * SKALA), h = tinggi * SKALA;
    g.beginPath(); g.roundRect(X + (SEL_W - w) / 2, Y + (SEL_H - h) / 2, w, h, h * 0.32);
    g.fillStyle = 'rgba(8,11,38,0.9)'; g.fill();
    if (bingkai) { g.strokeStyle = bingkai; g.lineWidth = 1.5 * SKALA; g.stroke(); }
    let x = X + (SEL_W - teks) / 2;
    for (const [t, warna] of l.bahagian) { g.fillStyle = g.strokeStyle = css(warna); x = tulisBahagian(t, x, Y + SEL_H / 2 + 3, fon * SKALA); }
    peta.needsUpdate = true;
    l.w = w / 2 / SKALA; l.h = tinggi / 2; // separuh saiz
  }

  // {jenis, bahagian:[[teks, warna]], titik:{x,y}, jarak} atau {jenis, bahagian, garis:[a, b], jauhi}
  function letak(id, isi) {
    buang(id);
    if (!bebas.length) return;
    const l = { ...isi, slot: bebas.pop(), alfa: 0, dx: 0, dy: 0, baharu: true, calon: -1 };
    lukis(l); set.set(id, l);
  }
  function buang(id) {
    const l = set.get(id);
    if (l) { set.delete(id); bebas.push(l.slot); }
  }

  function* calon(l, kam) {
    if (l.titik) {
      const s = kam.keSkrin(l.titik.x, l.titik.y);
      for (const tambah of [0, 9, 20]) for (const [i, [ax, ay]] of ARAH.entries()) {
        // Jarak supaya tepi kotak, bukan pusatnya, berada di luar penanda
        const j = Math.min(l.w / Math.max(1e-6, Math.abs(ax)), l.h / Math.max(1e-6, Math.abs(ay)));
        yield { s, x: s.px + ax * (j + l.jarak + tambah), y: s.py - ay * (j + l.jarak + tambah), kos: tambah * 5 + [2, 4, 6, 6, 5, 6, 6, 4, 3, 6, 10, 12, 12, 12, 10, 6][i] };
      }
      return;
    }
    const [a, b] = l.garis;
    for (const t of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8, 0.1, 0.9]) {
      const s = kam.keSkrin(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t), p = kam.keSkrin(a.x, a.y), q = kam.keSkrin(b.x, b.y);
      const d = Math.hypot(q.px - p.px, q.py - p.py) || 1, n = [-(q.py - p.py) / d, (q.px - p.px) / d];
      const luar = l.jauhi && kam.keSkrin(l.jauhi.x, l.jauhi.y);
      for (const sisi of [1, -1]) for (const tambah of [5, 14]) {
        const j = Math.abs(n[0]) * l.w + Math.abs(n[1]) * l.h + tambah, x = s.px + n[0] * j * sisi, y = s.py + n[1] * j * sisi;
        const kedalam = luar && (luar.px - s.px) * n[0] * sisi + (luar.py - s.py) * n[1] * sisi > 0;
        yield { s, x, y, kos: Math.abs(t - 0.5) * 60 + tambah * 2 + (kedalam ? 40 : 0) };
      }
    }
  }

  function susun({ kam, benda, nombor, elak, dt }) {
    mesh.visible = set.size > 0;
    if (!set.size) return;
    mesh.material.uniforms.uSkrin.value.set(kam.lebar, kam.tinggi);
    const { inset, lebar, tinggi, pxSeunit } = kam;
    const titik = benda.titik.map((p) => { const s = kam.keSkrin(p.x, p.y); return { x: s.px, y: s.py, w: pxSeunit * 0.32, h: pxSeunit * 0.26 }; });
    const garis = benda.garis.map(({ a, b }) => [kam.keSkrin(a.x, a.y), kam.keSkrin(b.x, b.y)]);
    const siap = [];
    alfa.array.fill(0);
    // Panjang dahulu: tempatnya terhad di tepi garis, sedangkan label titik boleh mengelak ke mana-mana arah
    for (const l of [...set.values()].sort((p, q) => !!p.titik - !!q.titik)) {
      let pilih = null, kosPilih = Infinity, i = -1, nPilih = -1;
      for (const k of calon(l, kam)) {
        i++;
        const kotak = { x: k.x, y: k.y, w: l.w + 2, h: l.h + 2 };
        let kos = k.kos - (i === l.calon ? 24 : 0);
        for (const o of siap) kos += luasTindih(kotak, o) * 8;
        for (const o of titik) kos += luasTindih(kotak, o) * 3;
        for (const o of nombor) kos += luasTindih(kotak, o) * 0.9;
        for (const o of elak) kos += luasTindih(kotak, o) * 1.2;
        for (const [p, q] of garis) kos += panjangDalam(kotak, p, q) * 5;
        const luar = Math.max(inset.left + 4 - k.x + l.w, k.x + l.w - lebar + inset.right + 4, 0) + Math.max(inset.top + 4 - k.y + l.h, k.y + l.h - tinggi + inset.bottom + 4, 0);
        kos += luar * 60;
        if (kos < kosPilih) { kosPilih = kos; pilih = { ...k, luar }; nPilih = i; }
      }
      l.calon = nPilih;
      siap.push({ x: pilih.x, y: pilih.y, w: l.w + 2, h: l.h + 2 });
      const k = l.baharu ? 1 : 1 - Math.exp(-dt * 12), hx = pilih.x - pilih.s.px, hy = pilih.y - pilih.s.py;
      l.dx += (hx - l.dx) * k; l.dy += (hy - l.dy) * k; l.baharu = false;
      l.alfa = Math.max(0, Math.min(1, l.alfa + (pilih.luar < 24 ? dt * 5 : -dt * 8)));
      const px = pilih.s.px + l.dx, py = pilih.s.py + l.dy, W = SEL_W / 2 / SKALA, H = SEL_H / 2 / SKALA, v = l.slot * 4;
      const u0 = (l.slot % LAJUR) / LAJUR, v1 = 1 - Math.floor(l.slot / LAJUR) / BARIS;
      [[-1, 1], [1, 1], [1, -1], [-1, -1]].forEach(([sx, sy], n) => {
        kedudukan.setXYZ(v + n, px + sx * W, py + sy * H, 0);
        uv.setXY(v + n, u0 + (sx > 0 ? 1 / LAJUR : 0), v1 - (sy > 0 ? 1 / BARIS : 0));
        alfa.setX(v + n, l.alfa);
      });
    }
    kedudukan.needsUpdate = uv.needsUpdate = alfa.needsUpdate = true;
  }

  return {
    mesh, letak, buang, susun,
    kosong() { for (const id of [...set.keys()]) buang(id); },
    lukisSemula() { for (const l of set.values()) lukis(l); },
  };
}
