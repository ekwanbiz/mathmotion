// Mega Titan Arena: kolosium retak di atas kawah lava, langit merah gelap, gelang tenaga.
import * as THREE from '../lib/three.js';
import { rawak, letak, Lapis, kanvas, dindingTenaga, cerah, suhu, FON, TAU } from './arena-asas.js';

const BATU = 0x8d8793, BATU2 = 0xc9c0c4, GELAP = 0x35303c, EMAS = 0xd79a3a, API = 0xff7a1c, KUNING = 0xffc14a, UNGU = 0xb58cff;

function lantaiBatu(n) {      // jubin batu-logam berselang, retak halus
  const L = new Lapis(n), k = n / 1024, r = rawak(12), d = '#76727f'; L.isi('#3c3742', 0.85, 0.1);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) {
    const w = n / 2, h = n / 4, x = i * w + (j % 2) * w / 2, y = j * h, c = cerah(d, r.antara(0.92, 1.09)), rf = r.antara(0.42, 0.6);
    for (const a of [0, -n]) {
      const X = x + a + 4 * k, Y = y + 4 * k, W = w - 8 * k, H = h - 8 * k; L.kotak(X, Y, W, H, c, rf, 0.55); L.kotak(X, Y, W, 5 * k, 'rgba(255,248,240,.4)', null, 0.8); L.kotak(X, Y, 5 * k, H, 'rgba(255,248,240,.28)', null, 0.75); L.kotak(X, Y + H - 5 * k, W, 5 * k, 'rgba(20,12,24,.32)');
      if ((i + j) % 3 === 0) { const m = 26 * k; L.garis([[X + m, Y + m], [X + W - m, Y + m], [X + W - m, Y + H - m], [X + m, Y + H - m]], 7 * k, '#c08a3a', 0.28, 0.7, true); L.garis([[X + m, Y + m], [X + W - m, Y + m], [X + W - m, Y + H - m], [X + m, Y + H - m]], 2 * k, '#ffdf9a', 0.25, 0.8, true); }
      for (const [bx, by] of [[14, 14], [W / k - 14, 14], [14, H / k - 14], [W / k - 14, H / k - 14]]) L.bulat(X + bx * k, Y + by * k, 5 * k, 'rgba(25,16,30,.5)', 0.5, 0.3);
    }
  }
  for (let i = 0; i < 1400; i++) L.kotak(r() * n, r() * n, r.antara(1, 4) * k, r.antara(1, 3) * k, r() < 0.5 ? 'rgba(255,255,255,.14)' : 'rgba(20,10,20,.16)');
  for (let i = 0; i < 9; i++) { let x = r.antara(0.12, 0.88) * n, y = r.antara(0.12, 0.88) * n, a = r() * TAU; const p = [[x, y]]; for (let s = 0; s < 6; s++) { a += r.antara(-0.8, 0.8); x += Math.cos(a) * 22 * k; y += Math.sin(a) * 22 * k; p.push([x, y]); } L.garis(p, 3.5 * k, 'rgba(28,16,28,.65)', 0.9, 0.1); }
  return L;
}

export function titan(B, scene) {
  const r = rawak(91), T = B.tinggi, R = 30;
  scene.background = new THREE.Color(0x5a1712); scene.fog = new THREE.Fog(0x6e2016, 50, 180);
  B.langit(h => {
    h.gradien([[90, '#12050f'], [55, '#2a0813'], [28, '#5f1016'], [14, '#86180f'], [5, '#c23a16'], [0, '#ff8a34'], [-6, '#a82c10'], [-90, '#5a1208']]);
    h.kabur(0, 6, 40, '#ff8a3a', 0.4, 1.8);
    for (let i = 0; i < 90; i++) { const el = r.antara(12, 62); h.kabur(r() * 360, el, r.antara(4, 10), r() < 0.55 ? '#1c0810' : '#8a2418', 0.42, 3); }
    for (let i = 0; i < 40; i++) h.kabur(r() * 360, r.antara(5, 16), r.antara(1.5, 3.5), '#ff6a2a', 0.16, 6);
    const g = h.g; for (const az of [-48, 62, 160]) for (let q = 0; q < 2; q++) { let [x, y] = h.xy(az + q * 5, 46); g.strokeStyle = '#ffd9b0'; g.shadowColor = '#ff7a4a'; g.shadowBlur = 16; g.lineWidth = 3.4 - q; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 12; i++) { x += r.antara(-15, 15); y += r.antara(9, 19); g.lineTo(x, y); if (i === 5 + q) { g.moveTo(x, y); } } g.stroke(); } g.shadowBlur = 0;
    for (const [az, w, hh] of [[-20, 17, 19], [40, 11, 11], [118, 14, 13], [-110, 15, 14]]) {     // gunung berapi
      const [x, y] = h.xy(az, -2), a = w / 180 * 1024, b = hh / 180 * 1024; g.fillStyle = '#2c0d14'; g.beginPath(); g.moveTo(x - a * 1.5, y); g.quadraticCurveTo(x - a * 0.4, y - b * 0.5, x - a * 0.2, y - b); g.lineTo(x + a * 0.2, y - b * 0.96); g.quadraticCurveTo(x + a * 0.4, y - b * 0.5, x + a * 1.5, y); g.fill();
      h.kabur(az, hh, 7, '#ff9a3a', 0.8); g.strokeStyle = '#ff8a2a'; g.lineCap = 'round'; for (const s of [-0.1, 0.03, 0.12]) { g.lineWidth = r.antara(3, 7); g.beginPath(); let px = x + s * a, py = y - b * 0.95; g.moveTo(px, py); for (let i = 0; i < 5; i++) { px += s * a * 0.6 + r.antara(-7, 7); py += b * 0.15; g.lineTo(px, py); } g.stroke(); }
    }
  });
  B.cahaya({ langit: 0xffc9ae, tanah: 0xa85a48, hemi: 1.05, suria: 0xffe0c2, kuat: 3, arah: [0.5, 1, -0.6], luas: 24 });
  B.atlas(T ? 1024 : 512);
  B.bahanLantai('lantai', lantaiBatu(T ? 1024 : 512), { metalness: 0.38 });
  B.lantai('lantai', new THREE.RingGeometry(0.01, 32.5, 80, 6), 0, 8, (x, z) => { const d = Math.hypot(x, z); return 1.02 - Math.max(0, d - 22) * 0.02; });

  // Bulatan rune
  const rune = '+−×÷=1234567890'; let warnaR = '#ffb347';
  B.decal(2048, 44, g => {
    const bul = (q, t, c) => { g.strokeStyle = c; g.lineWidth = t; g.beginPath(); g.arc(0, 0, q, 0, TAU); g.stroke(); };
    bul(18.2, 3.2, 'rgba(48,40,56,.82)'); bul(20, 0.24, '#d79a3a'); bul(16.4, 0.24, '#d79a3a'); g.fillStyle = 'rgba(48,40,56,.8)'; g.beginPath(); g.arc(0, 0, 6.2, 0, TAU); g.fill(); bul(6.2, 0.28, '#d79a3a');
    for (let i = 0; i < 8; i++) { g.save(); g.rotate(i * TAU / 8); g.fillStyle = 'rgba(48,40,56,.75)'; g.beginPath(); g.moveTo(-0.9, -7); g.lineTo(0.9, -7); g.lineTo(0.35, -15.6); g.lineTo(-0.35, -15.6); g.fill(); g.restore(); }
  });
  const rn = B.decal(1024, 44, g => {
    g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.font = `2.1px ${FON}`; for (let i = 0; i < 40; i++) { g.save(); g.rotate(i * TAU / 40); g.fillText(rune[i % 15], 0, -18.1); g.restore(); }
    for (const [q, t] of [[4.9, 0.18], [10.9, 0.14]]) { g.lineWidth = t; g.beginPath(); g.arc(0, 0, q, 0, TAU); g.stroke(); } for (const a of [0, TAU / 6]) { g.lineWidth = 0.18; g.beginPath(); for (let i = 0; i < 3; i++) g.lineTo(Math.sin(a + i * TAU / 3) * 4.9, -Math.cos(a + i * TAU / 3) * 4.9); g.closePath(); g.stroke(); }
    for (let i = 0; i < 8; i++) { g.save(); g.rotate((i + 0.5) * TAU / 8); g.lineWidth = 0.13; g.beginPath(); g.moveTo(0, -11); g.lineTo(0, -16.2); g.stroke(); g.restore(); }
  });
  { const l = rn.material, m = rn.material = B.simpan(new THREE.MeshBasicMaterial({ map: l.map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); rn.position.y = 0.012; rn.renderOrder = 2; B.anim.push((dt, t) => { const k = 1.15 + Math.sin(t * 1.6) * 0.35; m.color.setRGB(1.5 * k, 0.55 * k, 0.12 * k); rn.rotation.y = t * 0.03; }); }

  // Lava
  const [lc, g] = kanvas(T ? 1024 : 512); { const n = lc.width, k = n / 1024; g.fillStyle = '#e8460c'; g.fillRect(0, 0, n, n); const tom = (x, y, q, c) => { for (const a of [-n, 0, n]) for (const b of [-n, 0, n]) { if (x + a + q < 0 || x + a - q > n || y + b + q < 0 || y + b - q > n) continue; const G = g.createRadialGradient(x + a, y + b, 0, x + a, y + b, q); G.addColorStop(0, c); G.addColorStop(1, c.slice(0, 7) + '00'); g.fillStyle = G; g.fillRect(x + a - q, y + b - q, q * 2, q * 2); } };
    for (let i = 0; i < 70; i++) tom(r() * n, r() * n, r.antara(50, 140) * k, r.pilih(['#ffb52a', '#ff7a14', '#ffe07a', '#ff5a0a']));
    for (let i = 0; i < 60; i++) { const x = r() * n, y = r() * n, q = r.antara(26, 78) * k, s = 7 + Math.floor(r() * 4), v = Array.from({ length: s }, (_, j) => { const a = j / s * TAU, e = q * r.antara(0.7, 1.1); return [Math.cos(a) * e, Math.sin(a) * e]; }); for (const a of [-n, 0, n]) for (const b of [-n, 0, n]) { g.fillStyle = '#4a1410'; g.strokeStyle = '#ffd05a'; g.lineWidth = 5 * k; g.beginPath(); v.forEach((p, j) => j ? g.lineTo(x + a + p[0], y + b + p[1]) : g.moveTo(x + a + p[0], y + b + p[1])); g.closePath(); g.stroke(); g.fill(); } } }
  const tL = B.tekstur(lc); B.bahan.lava = B.simpan(new THREE.MeshBasicMaterial({ map: tL, vertexColors: true }));
  const lava = B.lantai('lava', new THREE.RingGeometry(20, 190, 48, 4), -7, 34, (x, z) => 1.35); lava.receiveShadow = false; B.anim.push((dt, t) => { tL.offset.set(t * 0.008, t * 0.005); lava.position.y = -7 + Math.sin(t * 0.5) * 0.25; });

  // Bibir gelanggang + badan batu
  B.putar('cat', [[32.6, -1.6], [32.6, 0.5], [32.2, 0.9], [31, 0.9], [30.6, 0.55], [30.6, 0]], [GELAP, BATU2], { n: 80 }); B.putar('nyala', [[32.64, -0.7], [32.64, -0.4]], API, { n: 80, kuat: 1.7 }); B.putar('nyala', [[30.58, 0.36], [30.58, 0.24]], API, { n: 80, kuat: 1.8 });
  B.putar('cat', [[24, -8], [28, -4.6], [30, -4], [31, -2], [32.6, -1.6]], [0x6a2a1c, GELAP], { n: 36, bayang: false });
  dindingTenaga(B, new THREE.CylinderGeometry(31.6, 31.6, 4.2, 80, 6, true).translate(0, 2.9, 0), 0xff6a1a, { rx: 54, ry: 1.5, kuat: 0.42 });
  B.inst('cat', B.gabung(() => { B.s('cat', [0.75, 1, 1.2], 0, 0.5, 0, GELAP, { n: 6 }); B.t('cat', new THREE.ConeGeometry(0.62, 3.6, 6), { y: 3.4, w: [BATU, BATU2] }); B.donat('cat', 0.66, 0.12, 0, 1.9, 0, EMAS, { rx: Math.PI / 2, n: 12, nt: 5 }); }), suhu(16, 31.7, TAU / 32));
  B.inst('nyala', B.gabung(() => { B.t('nyala', new THREE.OctahedronGeometry(0.42), { y: 5.9, sy: 1.5, w: KUNING, kuat: 1.8 }); }), suhu(16, 31.7, TAU / 32));

  // Kolosium: dua tingkat gerbang pecah
  const gb = new THREE.Shape(); gb.moveTo(-3.3, 0); gb.lineTo(3.3, 0); gb.lineTo(3.3, 9); gb.lineTo(-3.3, 9); gb.closePath(); { const l = new THREE.Path(); l.moveTo(-2, 0.01); l.lineTo(-2, 4.6); l.absarc(0, 4.6, 2, Math.PI, 0, true); l.lineTo(2, 0.01); l.closePath(); gb.holes.push(l); }
  const gerbang = B.gabung(() => { B.t('cat', new THREE.ExtrudeGeometry(gb, { depth: 2.6, bevelEnabled: false, curveSegments: 7 }).translate(0, 0, -1.3), { w: [0x6d5c66, 0xb8a6a8] }); B.k('cat', [7.1, 0.8, 3.4], 0, 9, 0, 0xc9b6b2, { r: 0.12 }); for (const s of [-1, 1]) B.s('cat', [0.45, 0.55, 8.2], s * 3.2, 0.4, 1.5, 0xc2b0b0, { n: 8 }); B.k('cat', [7, 0.6, 3.2], 0, 0, 0, 0x4a3c48, {}); });
  const l1 = [], l2 = [], api = [], N = 40;
  for (let i = 0; i < N; i++) { const a = i / N * TAU, d = 46, dpn = Math.abs(a - Math.PI) < 0.3; const o = { x: Math.sin(a) * d, z: Math.cos(a) * d, ry: a + Math.PI, y: -1 }; if (dpn) continue; const pecah = r() < 0.16; if (!pecah) { l1.push(o); api.push({ ...o, y: 0 }); } if (!pecah && Math.sin(a * 2.5 + 1) + r() * 0.9 > 0.05) l2.push({ ...o, y: 8.8, x: Math.sin(a) * 47.4, z: Math.cos(a) * 47.4, sy: r.antara(0.85, 1), w: 0xe8dcdc }); }
  B.inst('cat', gerbang, [...l1.map(o => ({ ...o, w: 0xffffff })), ...l2], { terima: false });
  B.inst('nyala', B.gabung(() => { B.t('nyala', new THREE.PlaneGeometry(4.2, 7), { y: 3.5, z: -1.25, w: [0xff8a24, 0x5a140a] }); }), [...api, ...l2.map(o => ({ ...o }))]);
  B.putar('cat', [[52, -8], [43.4, -8], [43.4, -1], [50.5, -1]].reverse(), [GELAP, 0x7d6a70], { n: 48, bayang: false }); B.putar('cat', [[52, -1], [43.4, -1], [43.4, -8]], [0x5a2018, 0x7d6a70], { n: 48, bayang: false });

  // Tiang gergasi patah
  const tiangG = (x, z, h, q, miring = 0, y0 = -8) => { const o = { bayang: false, n: 14, rz: miring, rx: miring * 0.4 + 0.0001 }, sn = Math.sin(miring); const S = (a, b, hh, y, w) => B.s('cat', [a, b, hh], x - sn * (y + hh / 2), y0 + (y + hh / 2) * Math.cos(miring), z, w, o); S(q * 1.5, q * 1.7, 2, 0, GELAP); S(q, q * 1.15, h, 2, [0x5f4a52, 0xc4b2b2]); for (const f of [0.3, 0.62]) S(q * 1.12, q * 1.12, 0.8, 2 + h * f, EMAS); B.t('cat', new THREE.ConeGeometry(q * 0.98, q * 1.6, 7), { x: x - sn * (h + 2 + q * 0.6), y: y0 + (h + 2 + q * 0.6) * Math.cos(miring), z, rz: miring + 0.3, w: [0xc4b2b2, 0x8a7880], bayang: false }); B.s('nyala', [q * 1.04, q * 1.05, 0.35], x - sn * (2 + h * 0.46), y0 + (2 + h * 0.46) * Math.cos(miring), z, API, { ...o, kuat: 1.7 }); };
  tiangG(-15, -39, 30, 2.4); tiangG(15, -39, 24, 2.4, -0.08); tiangG(-38, -16, 22, 2.2, 0.1); tiangG(38.5, -15, 31, 2.3); tiangG(-38, 17, 28, 2.2); tiangG(38, 18, 17, 2.2, -0.12); tiangG(16, 39, 26, 2.3); tiangG(-16, 39, 18, 2.3, 0.1);
  // Takhta titan / gerbang utama
  B.k('cat', [21, 13, 6], 0, -3, -47, [0x4a3640, 0x9a868c], { r: 0.8, bayang: false }); B.s('cat', [3.4, 4.6, 20], -9.8, -3, -46.5, [0x4a3640, 0xb09ca0], { n: 8, bayang: false }); B.s('cat', [3.4, 4.6, 20], 9.8, -3, -46.5, [0x4a3640, 0xb09ca0], { n: 8, bayang: false });
  for (const s of [-1, 1]) { B.t('cat', new THREE.ConeGeometry(2.6, 11, 8), { x: s * 9.8, y: 22, z: -46.5, w: [EMAS, 0x7a3a1c], bayang: false }); B.t('cat', new THREE.TorusGeometry(7, 1.1, 7, 16, 1.9), { x: s * 6.5, y: 13.5, z: -45.5, rz: s > 0 ? -0.35 : Math.PI - 1.9 + 0.35, w: [0x9a868c, 0xe6d8d2], bayang: false }); }
  // Muka titan pada gerbang
  B.k('cat', [11, 9, 2.4], 0, 5.5, -43.6, [0x241d27, 0x5a4852], { r: 1.2, seg: 2, bayang: false }); for (const s of [-1, 1]) B.k('nyala', [3, 0.95, 0.4], s * 2.5, 10.6, -42.4, 0xffb03a, { rz: s * 0.24, kuat: 2 }); for (let i = 0; i < 5; i++) B.k('nyala', [1.1, 1.5, 0.3], (i - 2) * 1.5, 6.6, -42.4, API, { kuat: 1.7 });
  const tn = B.tanda(1000, 150, (g, w, h) => { g.fillStyle = '#1d1218'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffb347'; g.font = `104px ${FON}`; g.fillText('MEGA TITAN', w / 2, h / 2 + 6); }); B.k('cat', [15.4, 2.9, 0.6], 0, 1.35, -43.2, EMAS, { r: 0.2, bayang: false }); B.papan(tn, 14.6, 2.2, { y: 2.8, z: -42.85 });
  // Air terjun lava
  for (const s of [-1, 1]) B.t('lava', new THREE.PlaneGeometry(4, 20), { x: s * 18.5, y: 2, z: -47.5, m: 12, kuat: 1.5, bayang: false });

  // Gelang tenaga
  const gel = [[17, 0.32, 21, 0xff8a2a], [13.2, 0.2, 23, 0xffd27a], [21, 0.18, 19, 0xff5a1a]].map(([q, t, y, w], i) => { const g = B.alih(() => { B.donat('nyala', q, t, 0, 0, 0, w, { rx: Math.PI / 2, n: 80, nt: 6, kuat: 1.6 }); if (i === 0) for (let j = 0; j < 12; j++) { const a = j * TAU / 12; B.k('cat', [1.6, 1.5, 1], Math.sin(a) * q, -0.75, Math.cos(a) * q, EMAS, { ry: a, r: 0.2, bayang: false }); } }); g.position.y = y; return g; });
  B.anim.push((dt, t) => gel.forEach((g, i) => { g.rotation.y = t * (0.12 + i * 0.05) * (i % 2 ? -1 : 1); g.rotation.x = Math.sin(t * 0.25 + i * 2) * 0.14 + (i - 1) * 0.1; g.rotation.z = Math.cos(t * 0.21 + i) * 0.12; }));

  // Batu terapung
  const bt = new THREE.IcosahedronGeometry(1, 1); { const p = bt.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.86 + 0.24 * Math.sin(x * 5.1 + y * 3.7 + z * 4.3) + (y > 0.3 ? -0.18 : 0); p.setXYZ(i, x * k, y * k * (y < 0 ? 1.35 : 0.8), z * k); } bt.computeVertexNormals(); }
  const btg = B.gabung(() => { B.t('cat', bt, { w: [0x7a2c1c, 0x9c8c94] }); }), nB = T ? 34 : 20, bs = Array.from({ length: nB }, (_, i) => ({ a: r() * TAU, d: r.antara(36, 78), y0: r.antara(4, 27), q: r.antara(0.7, 3.6), v: r.antara(0.01, 0.04) })), bi = B.inst('cat', btg, bs, { terima: false }), o = {};
  B.anim.push((dt, t) => { for (let i = 0; i < nB; i++) { const b = bs[i], a = b.a + t * b.v; o.x = Math.sin(a) * b.d; o.z = Math.cos(a) * b.d; o.y = b.y0 + Math.sin(t * 0.6 + i) * 0.9; o.ry = t * 0.12 + i; o.rx = Math.sin(t * 0.2 + i) * 0.3; o.s = b.q; letak(bi, i, o); } bi.instanceMatrix.needsUpdate = true; });

  // Dalam gelanggang: papak rebah, tunggul tiang
  const pel = (x, z, w, d, h) => { B.k('cat', [w, h - 0.1, d], x, 0, z, [0x5b4d59, BATU2], { r: 0.2 }); B.k('cat', [w + 0.14, 0.26, d + 0.14], x, h - 0.46, z, EMAS, { r: 0.09 }); B.k('lantai', [w - 0.24, 0.1, d - 0.24], x, h - 0.1, z, 0xffffff, { m: 8, bayang: false }); for (const s of [-1, 1]) { B.k('nyala', [w * 0.6, 0.12, 0.05], x, 0.35, z + s * (d / 2 + 0.01), API, { kuat: 1.8 }); B.k('nyala', [0.05, 0.12, d * 0.6], x + s * (w / 2 + 0.01), 0.35, z, API, { kuat: 1.8 }); } B.pepejal(x, z, w, d, h); };
  for (const s of [-1, 1]) { pel(s * 20.5, -5, 5, 7, 1.5); pel(s * 17.2, -5, 1.6, 3.6, 0.75); pel(s * 14.5, 18, 5, 3, 1.2); }
  pel(0, -23, 9, 4, 1.5); pel(0, -20.1, 4, 1.8, 0.75);
  for (const [x, z, h] of [[-14, -17.5, 3.6], [14, -17.5, 2.6], [-22, 8.5, 2.8], [22, 8.5, 4]]) { B.s('cat', [1.7, 1.8, 0.6], x, 0, z, GELAP, { n: 12 }); B.s('cat', [1.25, 1.35, h - 0.6], x, 0.6, z, [0x6d5d68, BATU2], { n: 12 }); B.s('cat', [1.4, 1.4, 0.35], x, 1.5, z, EMAS, { n: 12 }); B.t('cat', new THREE.ConeGeometry(1.2, 1.3, 6), { x: x + 0.1, y: h + 0.5, z, rz: 0.25, w: [BATU2, 0x8a7a84] }); B.tiang(x, z, 1.7, h + 0.4); }
  for (let i = 0; i < 26; i++) { const a = r() * TAU, d = r.antara(27.5, 30), q = r.antara(0.25, 0.7); B.t('cat', new THREE.DodecahedronGeometry(q), { x: Math.sin(a) * d, y: q * 0.4, z: Math.cos(a) * d, rx: r() * 3, ry: r() * 3, w: [0x6d5d68, BATU2] }); }
  for (const [x, z] of [[-26, -13], [26, -13], [-25, 16], [25, 16]]) { B.s('cat', [1.1, 0.5, 1], x, 0.9, z, EMAS, { n: 10 }); B.s('cat', [0.4, 0.9, 0.9], x, 0, z, GELAP, { n: 10 }); B.t('nyala', new THREE.ConeGeometry(0.75, 2.4, 8), { x, y: 3, z, w: [0xffd45a, 0xff4a10], kuat: 1.7 }); B.t('nyala', new THREE.ConeGeometry(0.4, 1.4, 7), { x: x + 0.45, y: 2.5, z: z + 0.2, w: [0xffe89a, 0xff7a1a], kuat: 1.7 }); B.tiang(x, z, 1, 1.9); }
  B.zarah(T ? 240 : 110, { luas: 62, tinggi: 20, warna: 0xffa040, saiz: 0.17, jatuh: 1.9, angin: 1.1, tambah: true });

  return B.siap('titan', {
    batas: { jenis: 'bulat', r: R }, mula: { x: 0, z: 21, yaw: Math.PI },
    titikMusuh: [{ x: -8, z: -11 }, { x: 8, z: -11 }, { x: 0, z: -15 }, { x: -13, z: 5 }, { x: 13, z: 5 }, { x: -8, z: -24 }, { x: 8, z: -24 }],
    titikKristal: [{ x: -20.5, z: -5, y: 1.5 }, { x: 20.5, z: -5, y: 1.5 }, { x: 0, z: -23, y: 1.5 }, { x: -14.5, z: 18, y: 1.2 }, { x: 14.5, z: 18, y: 1.2 }, { x: -10, z: 9 }, { x: 10, z: 9 }, { x: -20, z: -14 }, { x: 20, z: -14 }, { x: -18, z: 3 }, { x: 18, z: 3 }, { x: 0, z: 26 }],
  });
}
