// Robot pemain: biru + putih. Satu SkinnedMesh tegar (satu tulang setiap bahagian), jadi semua perisai = 1 draw call.
import * as THREE from '../lib/three.js';
import { WARNA, PEMAIN } from './config.js';

const PI = Math.PI, { sin, cos, abs, min, max, exp } = Math;
const had = (v, a, b) => v < a ? a : v > b ? b : v;
const licin = (a, b, x) => { x = had((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const PAHA = 0.36, BETIS = 0.36, TAPAK = 0.205, PINGGUL = 0.92;

// nama: [induk, x, y, z]. Kanan robot = -X (robot menghadap +Z).
const TULANG = {
  akar: [null, 0, 0, 0], pinggul: ['akar', 0, PINGGUL, 0], dada: ['pinggul', 0, 0.1, 0],
  teras: ['dada', 0, 0.4, 0.3], beg: ['dada', 0, 0.42, -0.3], tangki: ['beg', 0, 0.2, -0.08],
  kepala: ['dada', 0, 0.63, 0.02], telingaL: ['kepala', 0.35, 0.34, -0.02], telingaR: ['kepala', -0.35, 0.34, -0.02],
  mataL: ['kepala', 0.125, 0.345, 0.352], mataR: ['kepala', -0.125, 0.345, 0.352],
  riangL: ['kepala', 0.125, 0.305, 0.352], riangR: ['kepala', -0.125, 0.305, 0.352],
  sayapL: ['beg', 0.2, 0.14, -0.06], sayapR: ['beg', -0.2, 0.14, -0.06],
  pendL: ['beg', 0.25, -0.02, -0.14], pendR: ['beg', -0.25, -0.02, -0.14],
  apiL: ['pendL', 0, -0.27, 0], apiR: ['pendR', 0, -0.27, 0],
  platL: ['dada', 0.52, 0.5, 0], platR: ['dada', -0.52, 0.5, 0],
  tampalL: ['platL', 0.08, 0.14, 0], tampalR: ['platR', -0.08, 0.14, 0],
  bahuL: ['dada', 0.52, 0.47, 0], bahuR: ['dada', -0.52, 0.47, 0],
  sikuL: ['bahuL', 0, -0.36, 0], sikuR: ['bahuR', 0, -0.36, 0],
  jari: ['sikuL', 0, -0.5, 0.02],
  meriam: ['sikuR', 0, -0.06, 0], laras: ['meriam', 0, -0.4, 0], rel: ['meriam', 0, -0.25, 0], kilat: ['laras', 0, -0.32, 0],
  pahaL: ['pinggul', 0.21, 0, 0], pahaR: ['pinggul', -0.21, 0, 0],
  lututL: ['pahaL', 0, -PAHA, 0], lututR: ['pahaR', 0, -PAHA, 0],
  kakiL: ['lututL', 0, -BETIS, 0], kakiR: ['lututR', 0, -BETIS, 0],
};

const BIRU = new THREE.Color(WARNA.biru).multiplyScalar(.82), PUTIH = new THREE.Color(WARNA.putih), CYAN = new THREE.Color(0x22cfff);
const TUA = new THREE.Color(0x12369a), GELAP = new THREE.Color(0x252d3d), VISOR = new THREE.Color(0x060a16);
const KELABU = new THREE.Color(0xa9b6c9);

/* ---------- pembantu geometri ---------- */
function sudutBulat(t, r) { // poligon dengan bucu dibulatkan
  const s = new THREE.Shape(), n = t.length;
  for (let i = 0; i < n; i++) {
    const a = t[(i + n - 1) % n], b = t[i], c = t[(i + 1) % n];
    const ab = Math.hypot(a[0] - b[0], a[1] - b[1]), cb = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const ra = min(r, ab * 0.45) / ab, rc = min(r, cb * 0.45) / cb;
    s[i ? 'lineTo' : 'moveTo'](b[0] + (a[0] - b[0]) * ra, b[1] + (a[1] - b[1]) * ra);
    s.quadraticCurveTo(b[0], b[1], b[0] + (c[0] - b[0]) * rc, b[1] + (c[1] - b[1]) * rc);
  }
  return s;
}
function tirus(g, bawah, atas) { // lebar x/z berubah ikut ketinggian
  g.computeBoundingBox();
  const p = g.attributes.position, { min: a, max: b } = g.boundingBox;
  for (let i = 0; i < p.count; i++) {
    const k = bawah + (atas - bawah) * (p.getY(i) - a.y) / (b.y - a.y);
    p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k);
  }
  return g;
}

function binaGeometri(tinggi, asal, indeks) {
  const S = tinggi ? 1 : 0.62, seg = n => max(6, Math.round(n * S));
  const kotak = (x, y, z, r) => new THREE.RoundedBoxGeometry(x, y, z, min(x, y, z) > .25 ? (tinggi ? 3 : 2) : min(x, y, z) > .06 && tinggi ? 2 : 1, r);
  const bola = r => new THREE.SphereGeometry(r, seg(16), seg(10));
  const kapsul = (r, l) => new THREE.CapsuleGeometry(r, l, tinggi ? 3 : 2, seg(12));
  const larik = (t, n = 24, ikut = false) => { // profil dipusing; arah titik dibetulkan supaya muka sentiasa ke luar
    let luas = 0; const u = [...t, [0, t.at(-1)[1]], [0, t[0][1]]];
    u.forEach((p, i) => { const k = u[(i + 1) % u.length]; luas += p[0] * k[1] - k[0] * p[1]; });
    const v = t.map(p => new THREE.Vector2(p[0], p[1]));
    return new THREE.LatheGeometry(!ikut && luas < 0 ? v.reverse() : v, seg(n));
  };
  const cincin = (r, t, a = PI * 2) => new THREE.TorusGeometry(r, t, 6, seg(20), a);
  const plat = (t, tebal, bev = 0.02, r = 0.04) => {
    const g = new THREE.ExtrudeGeometry(sudutBulat(t, r), { depth: tebal, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: tinggi ? 2 : 1, curveSegments: tinggi ? 2 : 1 });
    return g.translate(0, 0, -tebal / 2);
  };
  const tambah = () => plat([[-.02, .07], [.02, .07], [.02, .02], [.07, .02], [.07, -.02], [.02, -.02], [.02, -.07], [-.02, -.07], [-.02, -.02], [-.07, -.02], [-.07, .02], [-.02, .02]], 0.02, 0.006, 0.008);

  const kump = { cat: [], hias: [], mata: [], tenaga: [], api: [] };
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sk = new THREE.Vector3(), ps = new THREE.Vector3();
  function letak(jenis, tulang, g, warna, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
    if (g.index) g = g.toNonIndexed();
    m.compose(ps.fromArray(p), q.setFromEuler(e.set(r[0], r[1], r[2])), sk.fromArray(s));
    g.applyMatrix4(m);
    const pos = g.attributes.position, nor = g.attributes.normal, n = pos.count, o = asal[tulang];
    if (m.determinant() < 0) for (const a of [pos, nor]) for (let i = 0; i < n; i += 3) for (let k = 0; k < 3; k++) {
      const j = a.array[(i + 1) * 3 + k]; a.array[(i + 1) * 3 + k] = a.array[(i + 2) * 3 + k]; a.array[(i + 2) * 3 + k] = j;
    }
    if (!g.attributes.color) {
      const w = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { // teduhan lembut di bahagian bawah
        const k = 0.86 + 0.14 * nor.getY(i); w[i * 3] = warna.r * k; w[i * 3 + 1] = warna.g * k; w[i * 3 + 2] = warna.b * k;
      }
      g.setAttribute('color', new THREE.BufferAttribute(w, 3));
    }
    g.deleteAttribute('uv'); g.translate(o.x, o.y, o.z);
    const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { si[i * 4] = indeks[tulang]; sw[i * 4] = 1; }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    g.morphAttributes = {}; g.groups = [];
    kump[jenis].push(g);
  }
  const cat = (...a) => letak('cat', ...a), hias = (t, g, ...a) => letak('hias', t, g, PUTIH, ...a), tenaga = (t, g, ...a) => letak('tenaga', t, g, PUTIH, ...a);

  /* Kepala */
  cat('kepala', larik([[.13, -.08], [.13, -.03], [.1, -.01], [.12, .02], [.1, .05], [.12, .09]], 18), GELAP);
  cat('kepala', kotak(.64, .54, .58, .22), PUTIH, [0, .32, 0]);
  cat('kepala', kotak(.68, .32, .63, .155), BIRU, [0, .475, -.035]);
  cat('kepala', kotak(.6, .34, .14, .065), BIRU, [0, .33, -.27]);
  cat('kepala', kotak(.15, .1, .6, .045), PUTIH, [0, .625, -.03]);
  cat('kepala', plat([[-.09, 0], [.09, 0], [.045, .1], [-.045, .1]], .05, .02), PUTIH, [0, .53, .265], [-.3, 0, 0]);
  cat('kepala', kotak(.58, .31, .2, .1), KELABU, [0, .335, .215]);
  cat('kepala', kotak(.52, .25, .2, .1), VISOR, [0, .34, .247]);
  cat('kepala', tirus(kotak(.4, .15, .24, .06), .75, 1), PUTIH, [0, .105, .175]);
  for (const x of [-.07, 0, .07]) cat('kepala', kotak(.028, .07, .03, .012), GELAP, [x, .1, .287]);
  cat('kepala', plat([[-.13, .14], [.13, .14], [.17, .02], [.1, -.13], [-.1, -.13], [-.17, .02]], .04, .022), PUTIH, [0, .35, -.335]);
  cat('kepala', plat([[-.07, .1], [.07, .1], [.1, .02], [.055, -.09], [-.055, -.09], [-.1, .02]], .04, .012), GELAP, [0, .35, -.36]);
  for (const s of [1, -1]) hias('kepala', kotak(.028, .14, .03, .011), [s * .035, .355, -.39], [0, 0, s * .12]);
  hias('kepala', plat([[-.03, 0], [.03, 0], [0, .05]], .015, .006, .01), [0, .565, .315], [-.3, 0, 0]);
  for (const s of [1, -1]) {
    const T = s > 0 ? 'L' : 'R';
    cat('kepala', larik([[0, .1], [.09, .1], [.135, .07], [.15, .02], [.15, -.03], [.1, -.05]]), PUTIH, [s * .31, .34, -.01], [0, 0, -s * PI / 2]);
    // Sirip telinga bertulang sendiri: tegak bila gembira, layu bila sedih.
    cat('telinga' + T, larik([[0, .075], [.06, .075], [.085, .05], [.085, 0]]), BIRU, [s * .035, 0, .01], [0, 0, -s * PI / 2]);
    cat('telinga' + T, plat([[-.07, -.04], [.09, -.05], [.27, .4], [.2, .42], [.02, .22]], .035, .018, .05), BIRU, [s * .045, 0, 0], [0, PI / 2, 0]);
    cat('telinga' + T, plat([[0, .06], [.075, .05], [.2, .34], [.05, .18]], .03, .01, .03), PUTIH, [s * .07, 0, 0], [0, PI / 2, 0]);
    hias('telinga' + T, larik([[0, .02], [.03, .02], [.042, 0]], 16), [s * .105, 0, .01], [0, 0, -s * PI / 2]);
    hias('telinga' + T, kapsul(.018, .07), [s * .045, .415, -.235], [-.42, 0, 0]);
    letak('mata', 'mata' + T, bola(1), PUTIH, [0, 0, 0], [0, s * .12, 0], [.066, .088, .02]);
    letak('mata', 'riang' + T, cincin(.062, .021, PI), PUTIH, [0, 0, 0], [0, s * .12, 0]);
  }

  /* Badan */
  cat('pinggul', larik([[.17, .02], [.2, .05], [.17, .08], [.2, .11], [.17, .14], [.2, .17], [.18, .22]], 22), GELAP);
  cat('pinggul', kotak(.4, .2, .32, .09), GELAP, [0, 0, 0]);
  cat('pinggul', plat([[-.17, .11], [.17, .11], [.13, -.05], [.05, -.17], [-.05, -.17], [-.13, -.05]], .06, .025), PUTIH, [0, 0, .16], [.12, 0, 0]);
  cat('pinggul', plat([[-.07, .06], [.07, .06], [.03, -.1], [-.03, -.1]], .04, .018), BIRU, [0, 0, .2], [.12, 0, 0]);
  cat('pinggul', plat([[-.19, .11], [.19, .11], [.14, -.1], [-.14, -.1]], .06, .025), BIRU, [0, 0, -.165], [-.12, 0, 0]);
  hias('pinggul', kotak(.2, .032, .03, .013), [0, .02, -.222], [-.12, 0, 0]);
  cat('dada', tirus(kotak(.86, .56, .54, .2), .68, 1), PUTIH, [0, .36, 0]);
  cat('dada', tirus(kotak(.34, .2, .16, .06), .8, 1), KELABU, [0, .15, .16], [.1, 0, 0]);
  cat('dada', larik([[.17, 0], [.27, 0], [.29, .04], [.26, .09], [.18, .1]]), TUA, [0, .56, .01], [0, 0, 0], [1, 1, .88]);
  for (const s of [1, -1]) {
    cat('dada', plat([[.03, .13], [.3, .1], [.34, -.02], [.24, -.15], [.12, -.17], [.03, -.08]], .09, .032, .06), BIRU, [s * .03, .46, .235], [-.1, s * .2, 0], [s, 1, 1]);
    cat('dada', kotak(.13, .04, .04, .015), PUTIH, [s * .27, .53, .285], [0, s * .25, -s * .1]);
    cat('dada', kotak(.07, .2, .26, .03), GELAP, [s * .315, .25, 0], [0, 0, -s * .28]);
    hias('dada', kotak(.03, .035, .17, .012), [s * .355, .26, 0], [0, 0, -s * .28]);
  }
  cat('teras', larik([[.1, -.06], [.155, -.06], [.16, .02], [.13, .05], [.108, .03], [.1, 0]]), PUTIH, [0, 0, 0], [PI / 2, 0, 0]);
  cat('teras', larik([[.112, .005], [0, .005]], 24, true), VISOR, [0, 0, 0], [PI / 2, 0, 0]);
  tenaga('teras', cincin(.092, .013), [0, 0, .022]);
  tenaga('teras', tambah(), [0, 0, .022], [0, 0, 0], [.85, .85, 1]);

  /* Beg pendorong: rupa utama dari kamera belakang */
  cat('beg', tirus(kotak(.54, .5, .28, .11), .8, 1), BIRU, [0, 0, -.02]);
  cat('beg', kotak(.42, .12, .3, .05), PUTIH, [0, .22, -.03]);
  cat('beg', plat([[-.1, .17], [.1, .17], [.12, .02], [.07, -.2], [-.07, -.2], [-.12, .02]], .05, .025), GELAP, [0, -.03, -.155]);
  for (let i = 0; i < 4; i++) { // anak panah tenaga bertingkat
    const l = .078 - i * .01;
    tenaga('beg', plat([[-l, -.018], [0, .022], [l, -.018], [l, .012], [0, .052], [-l, .012]], .02, .005, .006), [0, .068 - i * .07, -.21]);
  }
  for (const s of [1, -1]) {
    cat('tangki', kapsul(.05, .12), KELABU, [s * .1, .05, 0]);
    tenaga('tangki', larik([[.053, -.03], [.058, -.02], [.058, .02], [.053, .03]], 16), [s * .1, .05, 0]);
    const T = s > 0 ? 'L' : 'R', P = 'pend' + T;
    cat(P, larik([[0, .28], [.05, .27], [.1, .22], [.125, .13], [.125, .06]]), BIRU);
    cat(P, larik([[.125, .07], [.138, .06], [.142, -.04], [.125, -.1], [.1, -.12]]), PUTIH);
    cat(P, larik([[.09, -.1], [.085, -.14], [.105, -.2], [.13, -.27], [.112, -.27], [.07, -.18], [0, -.17]]), GELAP);
    cat(P, kotak(.05, .24, .06, .02), BIRU, [0, .03, -.125]);
    hias(P, larik([[.088, -.118], [.1, -.13], [.1, -.15], [.088, -.16]], 20));
    tenaga(P, larik([[0, -.19], [.07, -.2]], 18, true));
    // Sayap kecil menyapu ke atas dan luar
    cat('sayap' + T, plat([[0, -.08], [.14, -.06], [.44, .2], [.5, .36], [.36, .3], [.05, .12]], .035, .018, .04), PUTIH, [0, 0, 0], [0, s * .35, 0], [s, 1, 1]);
    cat('sayap' + T, plat([[.12, -.02], [.2, .02], [.42, .22], [.45, .31], [.34, .26]], .05, .015, .03), BIRU, [0, 0, 0], [0, s * .35, 0], [s, 1, 1]);
    hias('sayap' + T, plat([[.02, -.09], [.13, -.085], [.4, .14], [.385, .15], [.12, -.06], [.02, -.065]], .03, .008, .008), [0, 0, 0], [0, s * .35, 0], [s, 1, 1]);
    // Nyalaan: warna memudar ke hitam (campuran tambah)
    const g = larik([[0, 0], [.075, -.01], [.09, -.1], [.06, -.3], [0, -.62]], 14).toNonIndexed(), p = g.attributes.position, w = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const k = (1 + p.getY(i) / .62) ** 1.6; w[i * 3] = .1 * k * k; w[i * 3 + 1] = .45 * k; w[i * 3 + 2] = .95 * k; }
    g.setAttribute('color', new THREE.BufferAttribute(w, 3));
    letak('api', 'api' + T, g, PUTIH);
  }

  /* Tangan */
  for (const s of [1, -1]) {
    const T = s > 0 ? 'L' : 'R';
    cat('plat' + T, larik([[0, .2], [.09, .19], [.17, .14], [.215, .05], [.222, -.05], [.2, -.05], [.12, .02]]), BIRU, [s * .03, .02, 0], [0, 0, -s * .3], [1, 1.05, 1.12]);
    cat('plat' + T, larik([[.215, .02], [.235, .01], [.24, -.06], [.225, -.085], [.2, -.07]]), PUTIH, [s * .03, .02, 0], [0, 0, -s * .3], [1, 1, 1.12]);
    hias('plat' + T, tambah(), [s * .232, .125, 0], [0, s * PI / 2, s * .62], [.75, .75, 1]);
    cat('tampal' + T, plat([[-.15, -.12], [.15, -.12], [.18, .02], [.09, .13], [-.09, .13], [-.18, .02]], .04, .022), PUTIH, [s * .055, .02, 0], [0, s * PI / 2, s * .75]);
    cat('tampal' + T, plat([[-.09, -.07], [.09, -.07], [.1, .02], [0, .09], [-.1, .02]], .04, .015), TUA, [s * .085, .045, 0], [0, s * PI / 2, s * .75]);
    cat('bahu' + T, bola(.125), GELAP);
    cat('bahu' + T, larik([[.09, -.06], [.115, -.1], [.118, -.2], [.1, -.27], [.07, -.3]], 20), PUTIH);
    cat('siku' + T, bola(.1), GELAP);
    cat('siku' + T, larik([[0, .025], [.05, .025], [.065, 0]], 16), KELABU, [s * .085, 0, 0], [0, 0, -s * PI / 2]);
  }
  cat('sikuL', larik([[.08, -.07], [.12, -.1], [.15, -.2], [.165, -.32], [.15, -.36], [.09, -.37]]), PUTIH);
  cat('sikuL', larik([[.158, -.24], [.178, -.26], [.186, -.35], [.17, -.39], [.13, -.4]]), BIRU);
  hias('sikuL', larik([[.155, -.215], [.166, -.222], [.168, -.24], [.158, -.248]]));
  cat('sikuL', plat([[-.06, .12], [.06, .12], [.08, -.06], [0, -.13], [-.08, -.06]], .03, .018), BIRU, [.15, -.2, 0], [0, PI / 2, .12]);
  cat('sikuL', kotak(.17, .15, .13, .05), GELAP, [0, -.445, .01]);
  cat('sikuL', kotak(.1, .12, .15, .035), PUTIH, [.055, -.45, .01]);
  cat('sikuL', kapsul(.034, .07), GELAP, [-.03, -.47, .11], [-.5, 0, .3]);
  for (const z of [-.062, .002, .066]) { // jari menghala ke bawah, melengkung ke dalam
    cat('jari', kapsul(.036, .05), GELAP, [.01, -.035, z - .012]);
    cat('jari', kapsul(.033, .045), PUTIH, [-.012, -.11, z - .012], [0, 0, -.45]);
  }

  /* Meriam laser (tangan kanan), laras menghala -Y; jadi +Z bila lengan diangkat */
  cat('meriam', larik([[.09, .02], [.15, 0], [.2, -.06], [.215, -.16], [.21, -.3], [.185, -.37], [.13, -.39]]), PUTIH);
  cat('meriam', larik([[.2, -.055], [.225, -.07], [.236, -.14], [.225, -.19], [.205, -.2]]), BIRU);
  tenaga('meriam', larik([[.208, -.225], [.223, -.232], [.223, -.258], [.206, -.265]]));
  cat('meriam', plat([[-.06, .2], [.06, .2], [.085, -.05], [.045, -.2], [-.045, -.2], [-.085, -.05]], .06, .025), BIRU, [0, -.2, -.215], [0, 0, 0]);
  tenaga('meriam', kotak(.035, .2, .03, .012), [0, -.2, -.268]);
  cat('meriam', plat([[-.05, .13], [.05, .13], [.065, -.05], [0, -.16], [-.065, -.05]], .04, .02), TUA, [-.215, -.2, 0], [0, PI / 2, 0]);
  cat('laras', larik([[.12, .04], [.12, -.02], [.145, -.04], [.145, -.09], [.12, -.11], [.12, -.16], [.15, -.19], [.185, -.25], [.19, -.31], [.17, -.335], [.135, -.33], [.115, -.26], [0, -.24]]), GELAP);
  cat('laras', larik([[.158, -.2], [.19, -.225], [.205, -.27], [.2, -.3], [.188, -.31]]), BIRU);
  tenaga('laras', larik([[.12, -.112], [.133, -.12], [.133, -.148], [.12, -.156]]));
  tenaga('laras', larik([[0, -.25], [.05, -.25], [.112, -.262]], 20, true));
  tenaga('laras', cincin(.158, .012), [0, -.337, 0], [PI / 2, 0, 0]);
  for (const s of [1, -1]) {
    cat('rel', plat([[0, .17], [.05, .12], [.06, -.2], [.03, -.36], [0, -.3]], .03, .015), PUTIH, [s * .205, 0, -.06], [0, s > 0 ? 0 : PI, 0]);
    tenaga('rel', kotak(.02, .22, .045, .008), [s * .275, -.05, -.06]);
  }
  { // kilat muncung: bintang + kon
    const w = [.25, .75, 1.1];
    for (const g of [larik([[0, 0], [.16, -.04], [.1, -.22], [0, -.6]], 12), larik([[0, -.03], [.27, 0], [0, .03]], 6)]) {
      const h = g.toNonIndexed(), n = h.attributes.position.count, c = new Float32Array(n * 3);
      const q = h.attributes.position;
      for (let i = 0; i < n; i++) { // terang di muncung, pudar ke hujung
        const k = g.parameters.points.length > 3 ? (1 + q.getY(i) / .6) ** 2 : (1 - Math.hypot(q.getX(i), q.getZ(i)) / .27) ** 1.5 || 0;
        for (let j = 0; j < 3; j++) c[i * 3 + j] = w[j] * k;
      }
      h.setAttribute('color', new THREE.BufferAttribute(c, 3)); letak('api', 'kilat', h, PUTIH);
    }
  }

  /* Kaki */
  for (const s of [1, -1]) {
    const T = s > 0 ? 'L' : 'R', P = 'paha' + T, L = 'lutut' + T, K = 'kaki' + T;
    cat(P, bola(.13), GELAP);
    cat(P, larik([[0, .045], [.07, .045], [.1, .02], [.105, -.02]], 20), BIRU, [s * .1, 0, 0], [0, 0, -s * PI / 2]);
    cat(P, larik([[.09, -.03], [.145, -.08], [.15, -.16], [.125, -.26], [.08, -.3]]), PUTIH);
    cat(P, plat([[-.085, .11], [.085, .11], [.07, -.08], [0, -.12], [-.07, -.08]], .03, .02), BIRU, [s * .01, -.16, .13], [.08, 0, 0]);
    cat(L, bola(.105), GELAP);
    cat(L, bola(1), BIRU, [0, .01, .075], [0, 0, 0], [.115, .125, .085]);
    cat(L, bola(1), PUTIH, [0, .01, .11], [0, 0, 0], [.06, .07, .065]);
    cat(L, larik([[.08, -.06], [.13, -.09], [.165, -.17], [.18, -.27], [.17, -.34], [.11, -.36]]), PUTIH, [0, 0, -.01]);
    cat(L, plat([[-.09, .12], [.09, .12], [.1, -.05], [.05, -.13], [-.05, -.13], [-.1, -.05]], .04, .024), BIRU, [0, -.215, .15], [-.12, 0, 0]);
    cat(L, plat([[-.085, .1], [.085, .1], [.09, -.08], [-.09, -.08]], .04, .022), TUA, [0, -.2, -.165], [.12, 0, 0]);
    hias(L, kotak(.04, .15, .03, .012), [0, -.2, -.212], [.12, 0, 0]);
    hias(L, kotak(.03, .1, .06, .012), [s * .172, -.23, 0]);
    cat(K, bola(.1), GELAP, [0, .01, 0]);
    cat(K, kotak(.34, .07, .56, .03), GELAP, [0, -.165, .06]);
    cat(K, tirus(kotak(.35, .19, .5, .08), 1, .8), BIRU, [0, -.07, .04]);
    cat(K, kotak(.33, .13, .22, .06), PUTIH, [0, -.09, .225]);
    cat(K, kotak(.24, .13, .14, .05), PUTIH, [0, -.07, -.18]);
    cat(K, kotak(.13, .07, .2, .03), PUTIH, [0, .02, .13], [.35, 0, 0]);
    cat(K, kotak(.22, .03, .2, .012), BIRU, [0, -.193, .2]); cat(K, kotak(.22, .03, .13, .012), BIRU, [0, -.193, -.1]);
    hias(K, kotak(.18, .02, .035, .008), [0, -.196, .035]);
    hias(K, kotak(.13, .03, .03, .012), [0, -.07, -.248]);
  }
  const hasil = {};
  for (const k in kump) { hasil[k] = THREE.mergeGeometries(kump[k]); kump[k].forEach(g => g.dispose()); }
  return hasil;
}

/* ---------- saluran pose ---------- */
const DAMAI = {
  y: 0, z: 0, akX: 0, akY: 0, akZ: 0, pgX: 0, pgY: 0, pgZ: 0, ddX: 0, ddY: 0, ddZ: 0, kpX: 0, kpY: 0, kpZ: 0,
  bLx: 0.05, bLy: 0, bLz: 0.2, sL: -0.35, bRx: 0.08, bRy: 0, bRz: -0.24, sR: -0.3,
  pLx: -0.06, pLz: 0.1, lL: 0.14, kL: -0.08, pRx: -0.06, pRz: -0.1, lR: 0.14, kR: -0.08,
  jari: 0.35, telinga: 0, sayap: 0, api: 0.12,
};
const KUNCI = Object.keys(DAMAI);
const kaku = (P, T, w) => { if (w > 0.001) for (const k of KUNCI) P[k] += (T[k] - P[k]) * w; };
const AKSI = { serang: 0.25, serangKuat: 0.7, kena: 0.4, salah: 0.6 };
class Pegas { // pegas teredam untuk gerakan sekunder
  constructor(k, d) { this.k = k; this.d = d; this.x = 0; this.v = 0; }
  langkah(sasar, dt) { for (let i = 0; i < 2; i++) { const h = dt / 2; this.v += ((sasar - this.x) * this.k - this.v * this.d) * h; this.x += this.v * h; } return this.x; }
}

export function ciptaRobotPemain({ kualiti = 'tinggi' } = {}) {
  const tinggi = kualiti !== 'rendah';
  const group = new THREE.Group(); group.name = 'robotPemain';
  const B = {}, senarai = [], asal = {}, indeks = {};
  for (const n in TULANG) {
    const [induk, x, y, z] = TULANG[n], b = B[n] = new THREE.Bone();
    b.name = n; b.position.set(x, y, z); b.userData.asal = b.position.clone();
    (induk ? B[induk] : group).add(b); indeks[n] = senarai.push(b) - 1;
    asal[n] = induk ? asal[induk].clone().add(b.position) : b.position.clone();
  }
  B.bahuL.rotation.order = B.bahuR.rotation.order = 'YXZ';
  group.updateMatrixWorld(true);
  const rangka = new THREE.Skeleton(senarai), geo = binaGeometri(tinggi, asal, indeks);

  const uRim = { value: new THREE.Color() }, uKilat = { value: new THREE.Color() };
  const mCat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.12, roughness: 0.33 });
  mCat.onBeforeCompile = s => {
    s.uniforms.uRim = uRim; s.uniforms.uKilat = uKilat;
    s.fragmentShader = 'uniform vec3 uRim; uniform vec3 uKilat;\n' + s.fragmentShader
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        float terang = max(vColor.r, max(vColor.g, vColor.b)), logam = smoothstep(.09, .03, terang) * step(.012, terang);
        metalnessFactor = mix(metalnessFactor, .7, logam); roughnessFactor = mix(roughnessFactor, .42, logam);
        if (terang < .012) roughnessFactor = .12;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float tepi = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 3.);
        totalEmissiveRadiance += uRim * tepi + uKilat;`);
  };
  const mHias = new THREE.MeshBasicMaterial(), mMata = new THREE.MeshBasicMaterial(), mTenaga = new THREE.MeshBasicMaterial();
  const mApi = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const bahan = { cat: mCat, hias: mHias, mata: mMata, tenaga: mTenaga, api: mApi }, jaring = {};
  for (const k in geo) {
    const m = jaring[k] = new THREE.SkinnedMesh(geo[k], bahan[k]);
    m.frustumCulled = false; group.add(m); m.updateMatrixWorld(true); m.bind(rangka);
  }
  jaring.cat.castShadow = true; jaring.cat.receiveShadow = tinggi;
  const muzzle = new THREE.Object3D(); muzzle.position.set(0, -0.36, 0); muzzle.rotation.x = PI / 2; B.laras.add(muzzle);

  /* ---------- keadaan ---------- */
  const P = { ...DAMAI }, T = { ...DAMAI };
  const A = {}; for (const k in AKSI) A[k] = { t: 9, w: 0 };
  const taraf = { laser: 0, armor: 0, tenaga: 0, laju: 0 }, paparT = { ...taraf };
  const w = { gerak: 0, lari: 0, udara: 0, dash: 0, menang: 0, kalah: 0, bidik: 0, semak: 0 };
  const pTelinga = new Pegas(210, 11), pSayap = new Pegas(150, 9), pPicit = new Pegas(330, 17), pKepala = new Pegas(190, 13), pGoyang = new Pegas(120, 10);
  let t = 0, fasa = 0, nama = null, tPose = 0, kelip = false, tKedip = 1.5, kedip = 0, tPandang = 1, pandang = 0, pandangS = 0, dongak = 0, dongakS = 0;
  let yawLama = null, lajuLama = 0, vyLama = 0, tanahLama = true, tSemak = 7, tahan = 0, ayunan = 0;

  const dekat = (k, s, r, dt) => { w[k] += (s - w[k]) * (1 - exp(-r * dt)); };
  const mulaT = () => { for (const k of KUNCI) T[k] = DAMAI[k]; };

  function poseDiam() {
    const n = sin(t * 2.1), g = sin(t * 0.8);
    T.y = 0; T.ddX = 0.02 + n * 0.018; T.pgZ = g * 0.022; T.ddZ = -g * 0.035; T.ddY = pandangS * 0.22; T.pgY = 0.12;
    T.kpX = -0.03 - n * 0.02 + dongakS; T.kpY = pandangS - 0.1; T.kpZ = -pandangS * 0.12 + g * 0.02;
    T.bLx = 0.06 + n * 0.03; T.bLz = 0.24 + n * 0.025; T.sL = -0.5 - n * 0.04; T.bLy = -0.15;
    T.bRx = 0.1 - n * 0.02; T.bRz = -0.3 - n * 0.02; T.sR = -0.42;
    T.pLx = -0.17; T.pRx = 0.05; T.pLz = 0.12; T.pRz = -0.14; T.lL = 0.22 - n * 0.02; T.lR = 0.2 - n * 0.02; T.kL = -0.05; T.kR = -0.25;
    T.jari = 0.35 + n * 0.08;
  }
  function langkahKaki(u, L, A, K, asas, condong) {
    const paha = -A * sin(u) - asas, lutut = 0.12 + K * (0.5 + 0.5 * cos(u + 0.4)) ** 1.7;
    const tolak = max(0, -sin(u + 0.25)); // hujung kaki menolak lantai
    T['p' + L + 'x'] = paha; T['l' + L] = lutut; T['k' + L] = -(paha + lutut + condong) * 0.75 * (1 - tolak) + tolak * 0.5;
  }
  function poseJalan(l) { // l: 0 jalan, 1 lari
    const s = sin(fasa), c2 = cos(fasa * 2), c = (a, b) => a + (b - a) * l;
    T.pgX = c(0.05, 0.16); T.ddX = c(0.06, 0.24) + c2 * 0.03; T.kpX = c(-0.07, -0.3) - c2 * 0.03;
    langkahKaki(fasa, 'L', c(0.62, 0.98), c(0.95, 1.75), c(0.04, 0.22), T.pgX);
    langkahKaki(fasa + PI, 'R', c(0.62, 0.98), c(0.95, 1.75), c(0.04, 0.22), T.pgX);
    T.pLz = 0.05; T.pRz = -0.05;
    T.pgY = -s * c(0.12, 0.2) * -1; T.ddY = -s * c(0.26, 0.42); T.kpY = s * c(0.13, 0.2); T.pgZ = cos(fasa) * c(0.05, 0.035); T.ddZ = -T.pgZ * 1.3;
    T.y = s * s * c(0.045, 0.16);
    T.bLx = s * c(0.6, 1.1) + c(0, 0.25); T.sL = c(-0.6, -1.55) + s * c(0.15, 0.3); T.bLz = c(0.2, 0.26); T.bLy = -0.15;
    T.bRx = -s * c(0.45, 0.75) + c(0, 0.25); T.sR = c(-0.55, -1.15) - s * 0.2; T.bRz = c(-0.26, -0.36);
    T.jari = c(0.6, 1.35); T.api = c(0.2, 0.6); T.telinga = c(-0.05, -0.3); T.sayap = c(0, -0.12);
  }
  function poseUdara(vy) {
    const n = had(vy / 9, -1, 1), a = max(0, n), b = max(0, -n);
    T.pgX = 0.12 * a - 0.02; T.ddX = 0.14 * a + 0.16 * b; T.kpX = -0.22 * a + 0.3 * b;
    T.pLx = -1.25 + 0.75 * b; T.lL = 1.5 - 0.95 * b; T.kL = 0.2 - 0.3 * b; T.pRx = 0.35 - 0.45 * b; T.lR = 0.75 - 0.25 * b; T.kR = 0.5 - 0.6 * b;
    T.pLz = 0.12 + 0.1 * b; T.pRz = -0.12 - 0.12 * b;
    T.bLx = -0.7 + b * 0.3; T.bLz = 0.5 + b * 0.85; T.sL = -0.7; T.bRx = 0.25 - b * 0.3; T.bRz = -0.5 - b * 0.65; T.sR = -0.5;
    T.jari = 0.15; T.api = 0.95 * a + 0.35; T.telinga = -0.25 * a + 0.3 * b; T.sayap = 0.25 * b - 0.1 * a;
  }
  function poseDash() {
    T.pgX = 0.55; T.ddX = 0.5; T.kpX = -0.85; T.y = 0.06;
    T.pLx = 0.25; T.lL = 0.75; T.kL = 0.6; T.pRx = -1.35; T.lR = 1.5; T.kR = -0.2;
    T.bLx = 1.25; T.bLz = 0.45; T.sL = -0.2; T.bRx = 1.0; T.bRz = -0.45; T.sR = -0.3; T.jari = 1.3; T.api = 1.9; T.telinga = -0.75; T.sayap = -0.35;
  }
  function poseMenang() { // cangkung, lompat sambil menumbuk langit, mendarat, goyang
    const q = (tPose % 1.5) / 1.5, cang = licin(0, .16, q) * (1 - licin(.18, .27, q)), n = had((q - .2) / .32, 0, 1), udara = sin(n * PI);
    const darat = licin(.5, .55, q) * (1 - licin(.56, .72, q)), pam = licin(.12, .3, q), g = sin(tPose * 8.4) * licin(.62, .72, q) * (1 - licin(.93, 1, q));
    const c = cang + darat * .7;
    T.y = udara * .5; T.pgX = c * .25; T.ddX = c * .3 - udara * .18; T.kpX = -.15 - udara * .25 + c * .2; T.kpZ = g * .16; T.ddZ = g * .1; T.pgZ = -g * .09; T.ddY = .25 * pam - g * .1; T.kpY = -.15 * pam;
    T.pLx = -.12 - c * .8 - udara * 1.15; T.lL = .2 + c * 1.5 + udara * 1.6; T.kL = -.08 - c * .62; T.pRx = -.08 - c * .8 + udara * .3; T.lR = .18 + c * 1.5 + udara * .9; T.kR = -.08 - c * .62 + udara * .5;
    T.pLz = .14; T.pRz = -.16;
    const atas = licin(.14, .28, q) * (1 - licin(.95, 1, q));
    T.bLx = -1.0 - atas * 1.95 ; T.bLz = .3 - atas * .1; T.sL = -1.9 + atas * 1.7 - abs(g) * .75; T.jari = 1.5;
    T.bRx = -.2 - udara * .5; T.bRz = -.6 - udara * .55; T.sR = -1.35 + udara * .5; T.bRy = .3;
    T.telinga = .25; T.sayap = .3; T.api = .15 + 1.1 * udara;
  }
  function poseKalah() { // lutut kiri mencecah lantai, kepala tunduk
    const n = sin(t * 1.3) * .015, j = licin(0, .7, tPose), h = exp(-max(0, tPose - .55) * 5) * sin(max(0, tPose - .55) * 13) * .14;
    T.pgX = .12; T.ddX = .42 * j + n + h; T.kpX = .52 * j - n + h; T.kpZ = .12; T.ddZ = -.06; T.pgY = -.12;
    T.pLx = .06; T.lL = 1.5; T.kL = .3; T.pRx = -1.85; T.lR = 1.72; T.kR = 0; T.pLz = .1; T.pRz = -.14;
    T.bLx = -.42; T.bLz = .14; T.sL = -.5; T.bRx = -.8; T.bRz = -.24; T.sR = -.3; T.jari = .12;
    T.telinga = -1.05; T.sayap = -.55; T.api = 0;
  }

  // Titik terendah kaki relatif pinggul (kinematik ke depan) supaya tapak sentiasa mencecah lantai.
  function rendahKaki(px, l, k, pz) {
    const a = P.pgX + P.akX + px, b = a + l, c = b + k, lut = -PAHA * cos(a), buku = lut - BETIS * cos(b), dasar = buku - TAPAK * cos(c);
    return min(lut - 0.13, dasar - 0.33 * sin(c), dasar + 0.21 * sin(c)) * cos(pz);
  }

  function terap(dt) {
    const b = B, Tr = paparT;
    // Bidik: lengan kanan mesti tepat ke +Z walau badan condong atau berpusing.
    if (w.bidik > .001) {
      const k = w.bidik, pitch = P.akX + P.pgX + P.ddX, yaw = P.akY + P.pgY + P.ddY;
      P.bRx += (-PI / 2 - pitch - ayunan * .22 - P.bRx) * k; P.bRy += (-yaw - P.bRy) * k; P.bRz += (-P.ddZ - P.bRz) * k; P.sR += (0 - P.sR) * k;
    }
    const lantai = -min(rendahKaki(P.pLx, P.lL, P.kL, P.pLz), rendahKaki(P.pRx, P.lR, P.kR, P.pRz));
    const hy = lantai + (PINGGUL - .02 - lantai) * w.udara;
    const s = pPicit.x;
    b.akar.scale.set(1 - s * .45, 1 + s, 1 - s * .45);
    b.akar.position.set(0, P.y, P.z); b.akar.rotation.set(P.akX, P.akY, P.akZ);
    b.pinggul.position.y = hy; b.pinggul.rotation.set(P.pgX, P.pgY, P.pgZ);
    b.dada.rotation.set(P.ddX, P.ddY, P.ddZ);
    b.kepala.rotation.set(P.kpX + pKepala.x, P.kpY, P.kpZ);
    b.bahuL.rotation.set(P.bLx, P.bLy, P.bLz); b.bahuR.rotation.set(P.bRx, P.bRy, P.bRz);
    b.sikuL.rotation.x = P.sL; b.sikuR.rotation.x = P.sR; b.jari.rotation.z = -P.jari;
    b.pahaL.rotation.set(P.pLx, 0, P.pLz); b.pahaR.rotation.set(P.pRx, 0, P.pRz);
    b.lututL.rotation.x = P.lL; b.lututR.rotation.x = P.lR;
    b.kakiL.rotation.set(P.kL, 0, -P.pLz * .8); b.kakiR.rotation.set(P.kR, 0, -P.pRz * .8);
    b.platL.rotation.set(P.bLx * .3, 0, (P.bLz - .2) * .45 + max(0, -P.bLx - 1.6) * .35); b.platR.rotation.set(P.bRx * .3, 0, (P.bRz + .24) * .45);
    const te = pTelinga.x, sy = pSayap.x;
    b.telingaL.rotation.set(te * .9, 0, -abs(min(0, te)) * .35 - .12); b.telingaR.rotation.set(te * .9, 0, abs(min(0, te)) * .35 + .12);
    b.sayapL.rotation.set(0, -sy * .5, sy); b.sayapR.rotation.set(0, sy * .5, -sy);
    b.pendL.rotation.set(.18 + P.pgX * .8, 0, .1 + pGoyang.x * .3); b.pendR.rotation.set(.18 + P.pgX * .8, 0, -.1 + pGoyang.x * .3);
    // Meriam: laras tersentak ke belakang
    b.laras.position.y = b.laras.userData.asal.y + ayunan * .13;
    const m = 1 + Tr.laser * .04; b.meriam.scale.set(m, 1 + Tr.laser * .025, m);
    const r = min(1, Tr.laser) * (.75 + .06 * Tr.laser); b.rel.scale.setScalar(max(.001, r));
    const ar = max(.001, min(1, Tr.armor) * (.72 + .11 * Tr.armor)); b.tampalL.scale.setScalar(ar); b.tampalR.scale.setScalar(ar);
    b.teras.scale.setScalar(1 + Tr.tenaga * .055); b.tangki.scale.setScalar(max(.001, min(1, Tr.tenaga) * (.75 + .1 * Tr.tenaga)));
    const pd = 1 + Tr.laju * .05; b.pendL.scale.setScalar(pd); b.pendR.scale.setScalar(pd); b.sayapL.scale.setScalar(1 + Tr.laju * .045); b.sayapR.scale.setScalar(1 + Tr.laju * .045);
  }

  function cahaya(dt) {
    const kuat = A.serangKuat, cas = kuat.t < .18 ? kuat.t / .18 : exp(-(kuat.t - .18) * 7), ringan = exp(-A.serang.t * 12);
    const sedih = max(w.kalah, A.salah.w * .75), malap = 1 - .8 * w.kalah;
    const denyut = 1 + .1 * sin(t * 3.2);
    mHias.color.copy(CYAN).multiplyScalar((1.05 + w.dash * .8) * malap * denyut);
    mTenaga.color.copy(CYAN).multiplyScalar((1.15 + paparT.tenaga * .07 + max(cas * (kuat.w > .01 ? 2.2 : 0), ringan * .9)) * malap * denyut);
    const kerlip = sedih > .3 && sin(t * 37) * sin(t * 13.3) > .55 ? .45 : 1;
    mMata.color.copy(CYAN).multiplyScalar((1.5 + cas * kuat.w) * (1 - .78 * w.kalah) * (1 - .4 * A.salah.w) * kerlip);
    // Mata: kelopak, sipi bila sakit atau membidik, lengkung bila menang
    const sepet = 1 - .5 * max(A.kena.w * 1.5 * (A.kena.t < .3 ? 1 : 0), w.bidik * .55, sedih);
    const buka = max(.06, (1 - kedip) * sepet), riang = licin(.4, .7, w.menang);
    for (const L of ['L', 'R']) {
      const m = B['mata' + L], r = B['riang' + L], s = L === 'L' ? 1 : -1;
      m.scale.set((1 + kedip * .15) * (1 - riang) + .001, buka * (1 - riang) + .001, 1);
      m.position.x = m.userData.asal.x + had(P.kpY, -.7, .7) * .05; m.position.y = m.userData.asal.y - sedih * .03;
      m.rotation.z = s * (w.bidik * .3 - sedih * .35) * (1 - kedip); r.scale.setScalar(max(.001, riang));
    }
    // Pendorong
    const f = (P.api + .02) * (1 + paparT.laju * .07);
    for (const [L, o] of [['apiL', 0], ['apiR', 2]]) { const k = f * (.9 + .16 * sin(t * 47 + o) + .08 * sin(t * 83 + o)); B[L].scale.set(.55 + min(.6, f * .4), max(.001, k), .55 + min(.6, f * .4)); }
    const tembak = max(A.serang.w > .01 ? 1 - A.serang.t / .07 : 0, kuat.w > .01 && kuat.t >= .18 ? 1.7 * (1 - (kuat.t - .18) / .12) : 0, kuat.t < .18 ? cas * .22 : 0);
    B.kilat.scale.setScalar(max(.001, tembak * .8)); B.kilat.rotation.y = t * 31;
    // Cahaya tepi, kilat sakit, kelipan kebal
    const sakit = A.kena.t < .4 ? exp(-A.kena.t * 11) : 0, kb = kelip ? .5 + .5 * sin(t * 26) : 0;
    uRim.value.setRGB(.05 + sakit * 1.2, .13 + kb * 1.5 + w.dash * .5, .26 + kb * 1.9 + w.dash * .9).multiplyScalar(1 - .6 * w.kalah);
    uKilat.value.setRGB(sakit * .6 + kb * .03, sakit * .1 + kb * .13, sakit * .1 + kb * .2);
  }

  function update(dt, { laju = 0, maks = PEMAIN.lari, diTanah = true, vy = 0, dash = false } = {}) {
    if (!(dt > 0)) return;
    t += dt; tPose += dt; tahan -= dt;
    const yaw = group.rotation.y; if (yawLama === null) yawLama = yaw;
    const pusing = had(Math.atan2(sin(yaw - yawLama), cos(yaw - yawLama)) / dt, -9, 9); yawLama = yaw;
    const pecut = had((laju - lajuLama) / dt, -60, 60); lajuLama = laju;

    for (const k in A) { const a = A[k]; a.t += dt; const on = a.t < AKSI[k]; a.w += ((on ? 1 : 0) - a.w) * (1 - exp(-(on ? 28 : 9) * dt)); }
    const gerak = licin(.15, 1.6, laju), nisbah = maks > 1.5 ? laju / maks : 0;
    dekat('gerak', gerak, 13, dt); dekat('lari', licin(.62, .95, nisbah), 8, dt); dekat('udara', diTanah || nama ? 0 : 1, diTanah ? 22 : 16, dt);
    dekat('dash', dash ? 1 : 0, dash ? 30 : 11, dt); dekat('menang', nama === 'menang' ? 1 : 0, 10, dt); dekat('kalah', nama === 'kalah' ? 1 : 0, 8, dt);
    const kuatAktif = A.serangKuat.t < AKSI.serangKuat - .08;
    dekat('bidik', kuatAktif || tahan > 0 ? 1 : 0, kuatAktif || tahan > 0 ? 38 : 8, dt);
    fasa += dt * PI * 2 * (.8 + .22 * min(laju, 11)) * (diTanah ? 1 : .35) * gerak;
    if (w.gerak < .02) fasa = 0;
    for (const k in taraf) paparT[k] += (taraf[k] - paparT[k]) * (1 - exp(-6 * dt));

    // Kedip dan pandang sekeliling
    if ((tKedip -= dt) < 0) tKedip = Math.random() < .2 ? .24 : 1.8 + Math.random() * 3;
    kedip = tKedip < .13 ? sin(had(tKedip / .13, 0, 1) * PI) : 0;
    if ((tPandang -= dt) < 0) { tPandang = 1.2 + Math.random() * 2.6; pandang = Math.random() < .35 ? 0 : (Math.random() - .5) * 1.3; dongak = (Math.random() - .6) * .22; }
    pandangS += (pandang - pandangS) * (1 - exp(-7 * dt)); dongakS += (dongak - dongakS) * (1 - exp(-6 * dt));
    if (w.gerak > .1 || w.bidik > .1 || nama) tSemak = 7; else if ((tSemak -= dt) < -1.8) tSemak = 8 + Math.random() * 5;
    dekat('semak', tSemak < 0 ? 1 : 0, 7, dt);

    // Lapisan asas
    mulaT(); poseDiam(); for (const k of KUNCI) P[k] = T[k];
    if (w.semak > .001) { P.bRx += -.75 * w.semak; P.sR += -.85 * w.semak; P.bRy += .5 * w.semak; P.kpY += (-.35 - P.kpY) * w.semak; P.kpX += .3 * w.semak; P.kpZ += .12 * w.semak; }
    if (w.gerak > .001) { mulaT(); poseJalan(w.lari); kaku(P, T, w.gerak); }
    if (w.udara > .001) { mulaT(); poseUdara(vy); kaku(P, T, w.udara); }
    if (w.dash > .001) { mulaT(); poseDash(); kaku(P, T, w.dash); }
    P.akZ += had(-pusing * .035, -.24, .24) * w.gerak; P.kpY += had(pusing * .05, -.35, .35) * w.gerak;

    // Aksi
    const kt = A.serangKuat.t, kw = A.serangKuat.w;
    const cas = kt < .18 ? licin(0, .16, kt) : 0, h = kt - .18, hentak = h >= 0 && kw > .001 ? exp(-h * 7.5) * cos(h * 15) : 0;
    const sentak = A.serang.t < .4 ? exp(-A.serang.t * 15) : 0;
    ayunan = max(0, sentak * .6, hentak) - cas * .12;
    if (w.bidik > .001) { // kuda-kuda menembak, lebih rendah bila diam
      const b = w.bidik, d = 1 - w.gerak;
      P.ddY += (.14 - P.ddY * .6 - sentak * .2) * b; P.pgY *= 1 - b * .5; P.kpY += (-P.kpY - .1) * b; P.kpX += (-P.ddX - P.pgX - P.kpX) * b * .8; P.ddX -= sentak * .09;
      P.pLx -= .22 * b * d; P.lL += .22 * b * d; P.pRx += .2 * b * d; P.lR += .1 * b * d; P.kR -= .3 * b * d;
      P.bLx += .25 * b * d; P.bLz += .25 * b; P.jari += .8 * b;
    }
    if (kw > .001) {
      const d = kw * (1 - w.gerak * .6);
      P.pLx -= (.4 + cas * .25) * d; P.lL += (.55 + cas * .3) * d; P.pRx += .22 * d; P.lR += (.42 + cas * .3) * d; P.kR -= .55 * d; P.kL -= .2 * d;
      P.ddX += (cas * .2 - hentak * .3) * kw; P.ddY += (-cas * .16 - hentak * .34) * kw; P.z -= max(0, hentak) * .2 * kw; P.kpX += hentak * .16 * kw;
      // tangan kiri menyokong meriam
      P.bLx += (-1.12 - P.ddX - P.bLx) * kw; P.bLy += (-.72 - P.bLy) * kw; P.bLz += (.1 - P.bLz) * kw; P.sL += (-.42 - P.sL) * kw; P.api += hentak * .7 * kw;
      P.telinga -= max(0, hentak) * .7; P.sayap += (cas * .3 - hentak * .3) * kw;
    }
    const nt = A.kena.t, nw = nt < .8 ? A.kena.w : 0;
    if (nw > .001) {
      const g = exp(-nt * 6) * cos(nt * 13) * nw;
      P.ddX -= g * .5; P.pgX -= g * .14; P.kpX += g * .42; P.kpZ += sin(nt * 32) * exp(-nt * 7) * .22 * nw; P.ddY += g * .35; P.z -= max(0, g) * .22;
      P.bLz += max(0, g) * .8; P.bRz -= max(0, g) * .6; P.bLx -= g * .4; P.sL -= g * .5; P.pLx -= g * .2; P.lL += abs(g) * .5; P.lR += abs(g) * .4; P.telinga -= g; P.sayap -= g * .4;
    }
    const sw = A.salah.w;
    if (sw > .001) { // bahu jatuh, kepala menggeleng
      P.ddX += .3 * sw; P.kpX += .34 * sw; P.kpY += sin(A.salah.t * 17) * .34 * sw; P.bLz -= .12 * sw; P.bRz += .12 * sw; P.bLx -= .22 * sw; P.bRx -= .22 * sw; P.sL += .3 * sw; P.sR += .25 * sw;
      P.pLx -= .22 * sw; P.pRx -= .22 * sw; P.lL += .42 * sw; P.lR += .42 * sw; P.kL -= .2 * sw; P.kR -= .2 * sw; P.telinga -= 1.1 * sw; P.sayap -= .5 * sw; P.jari = P.jari * (1 - sw) + .1 * sw; P.api *= 1 - sw;
    }
    if (w.menang > .001) { mulaT(); poseMenang(); kaku(P, T, w.menang); }
    if (w.kalah > .001) { mulaT(); poseKalah(); kaku(P, T, w.kalah); }

    // Gerakan sekunder
    if (diTanah && !tanahLama) { pPicit.v -= min(3.6, abs(vyLama) * .24); pKepala.v += min(5, abs(vyLama) * .35); }
    if (!diTanah && tanahLama && vy > 1) { pPicit.v += 2.6; }
    tanahLama = diTanah; if (!diTanah) vyLama = vy;
    pPicit.langkah(diTanah ? 0 : had(abs(vy) * .006, 0, .06), dt); pPicit.x = had(pPicit.x, -.24, .2);
    pKepala.langkah(had(-pecut * .004, -.12, .12), dt);
    pTelinga.langkah(P.telinga - had(pecut * .012, -.3, .3) + had(vy * -.02, -.25, .25) + sin(t * 2.1 - .6) * .03 + sin(fasa * 2) * .07 * w.gerak, dt);
    pSayap.langkah(P.sayap + sin(t * 2.1 - .9) * .035 + sin(fasa * 2 - .6) * .06 * w.gerak - had(vy * .012, -.15, .15), dt);
    pGoyang.langkah(had(pusing * .08, -.5, .5) + sin(fasa) * .25 * w.gerak, dt);
    terap(dt); cahaya(dt);
  }

  const R = {
    group, muzzle, tinggi: PEMAIN.tinggi, jejari: PEMAIN.jejari, update,
    main(aksi) {
      const a = A[aksi]; if (!a) return;
      a.t = 0; pPicit.v -= aksi === 'kena' ? 1.2 : aksi === 'serang' ? .35 : 0;
      if (aksi === 'serang') { // laser keluar pada bingkai yang sama: angkat meriam serta-merta
        a.w = 1; tahan = .42; w.bidik = 1; ayunan = 0; terap(0); group.updateMatrixWorld(true);
      }
    },
    pose(n) { if (n === nama) return; nama = n || null; tPose = 0; if (nama) { tahan = 0; for (const k in A) A[k].t = 9; } },
    setTaraf(d = {}) { for (const k in taraf) if (k in d) taraf[k] = had(+d[k] || 0, 0, 5); },
    kelip(on) { kelip = !!on; },
    dispose() { group.removeFromParent(); for (const k in geo) { geo[k].dispose(); bahan[k].dispose(); } rangka.dispose(); },
  };
  update(1 / 60, {});
  return R;
}
