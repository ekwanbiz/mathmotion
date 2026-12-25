// Training Arena: dek latihan terapung di atas lautan awan, pagi cerah.
import * as THREE from '../lib/three.js';
import { rawak, letak, suhu, panelLogam, dindingTenaga, cerah, FON, TAU } from './arena-asas.js';

const PUTIH = 0xf3f6fa, KUNING = 0xffc21f, BIRU = 0x2f7fe8, KELABU = 0x5d6b7e, GELAP = 0x2b3443, CYAN = 0x55dcff;

export function latihan(B, scene) {
  const R = 28, r = rawak(11), T = B.tinggi;
  scene.background = new THREE.Color(0xa9d3f2); scene.fog = new THREE.Fog(0x9fcdf0, 60, 230);
  B.langit(h => {
    h.gradien([[90, '#0a4fb8'], [45, '#1673dc'], [20, '#3f9cf0'], [8, '#86c6f8'], [1, '#d3ecfb'], [-8, '#c4e2f7'], [-90, '#8fc0e6']]);
    h.kabur(38, 26, 34, '#fff6d8', 0.75); h.kabur(38, 26, 9, '#fffdf2', 1); h.kabur(38, 26, 4.5, '#ffffff', 1); h.kabur(38, 26, 4.5, '#ffffff', 1);
    for (let i = 0; i < 26; i++) {               // gugus awan
      const az = r() * 360, el = r.antara(4, 34), z = r.antara(2, 5.5) * (1 - el / 80);
      for (let j = 0; j < 14; j++) { const u = r.antara(-1, 1); h.kabur(az + u * z * 3.4, el + (1 - u * u) * r() * z * 0.9, z * r.antara(0.4, 0.8), '#ffffff', 0.55, 1.3); }
    }
    for (let i = 0; i < 160; i++) h.kabur(r() * 360, r.antara(-3, 1.8), r.antara(2, 5), r() < 0.35 ? '#d5e8f6' : '#ffffff', 0.5, 2);
  }).material.color.setScalar(1.3);
  B.cahaya({ langit: 0xdff1ff, tanah: 0x8fa3b8, hemi: 0.72, suria: 0xfff1d2, kuat: 3.3, arah: [0.7, 1, -0.3] });
  B.jalur();
  B.bahanLantai('lantai', panelLogam(T ? 1024 : 512, { dasar: '#7f91a8', beza: 0.045, jahit: '#46536a', gril: 0.1, aksen: '#ffc21f', benih: 5 }), { metalness: 0.35 });
  B.atlas();

  // Dek
  B.lantai('lantai', new THREE.RingGeometry(0.01, 29, 72, 6), 0, 8, (x, z) => { const d = Math.hypot(x, z); return d > 26 ? 0.86 : 1.02 - d * 0.003; });
  B.decal(2048, 27, g => {
    const bul = (R, t, c, a = 0, b = TAU) => { g.strokeStyle = c; g.lineWidth = t; g.beginPath(); g.arc(0, 0, R, a, b); g.stroke(); };
    bul(12.6, 0.5, '#f4f7fa'); bul(11.95, 0.12, '#ffc21f');
    for (let i = 0; i < 4; i++) { bul(9.3, 0.16, '#ffffffcc', i * TAU / 4 + 0.2, i * TAU / 4 + TAU / 4 - 0.2); }
    for (let i = 0; i < 24; i++) { g.save(); g.rotate(i * TAU / 24); g.fillStyle = i % 6 ? '#f4f7fa' : '#ffc21f'; g.fillRect(-0.09, -11.75, 0.18, i % 6 ? 0.5 : 1.1); g.restore(); }
    g.fillStyle = '#2f7fe8'; g.beginPath(); g.arc(0, 0, 3.5, 0, TAU); g.fill();
    bul(3.5, 0.3, '#f4f7fa'); g.fillStyle = '#f4f7fa'; g.font = `2.6px ${FON}`; g.save(); g.scale(1, 1); g.fillText('MR', 0, 0.12); g.restore();
    ['+', '−', '×', '÷'].forEach((s, i) => { g.save(); g.rotate(i * TAU / 4 + TAU / 8); g.translate(0, -6.6); g.fillStyle = 'rgba(244,247,250,.92)'; g.beginPath(); g.roundRect(-1.35, -1.35, 2.7, 2.7, 0.45); g.fill(); g.fillStyle = '#2f7fe8'; g.font = `2.5px ${FON}`; g.fillText(s, 0, 0.1); g.restore(); });
    for (let q = 0; q < 4; q++) { g.save(); g.rotate(q * TAU / 4); g.fillStyle = '#ffc21f'; for (let i = 0; i < 3; i++) { g.beginPath(); const y = -4.4 - i * 0.95; g.moveTo(-0.8, y); g.lineTo(0, y - 0.7); g.lineTo(0.8, y); g.lineTo(0.8, y + 0.35); g.lineTo(0, y - 0.35); g.lineTo(-0.8, y + 0.35); g.fill(); } g.restore(); }
  });
  // Jalur cahaya terbenam + tepi kuning
  B.cincin('nyala', 15.2, 15.36, 0.012, CYAN, { kuat: 1.3, n: 96 });
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + TAU / 16; B.t('nyala', new THREE.PlaneGeometry(0.16, 10.2), { x: Math.sin(a) * 20.5, z: Math.cos(a) * 20.5, y: 0.012, rx: -Math.PI / 2, ry: a, w: CYAN, kuat: 1.3, bayang: false }); }
  B.cincin('cat', 25.6, 25.95, 0.012, KUNING, { n: 72 });
  B.putar('jalur', [[28.6, 0.014], [27.7, 0.014]], 0xffffff, { n: 96, bayang: false, m: 0.9 });
  // Bibir dek & badan bawah
  B.putar('cat', [[30.2, -1.2], [30.2, 0.45], [29.8, 0.8], [28.7, 0.8], [28.4, 0.55], [28.4, 0]], PUTIH, { n: 72 });
  B.putar('logam', [[0.1, -10], [10, -9], [22, -5], [29.4, -2.2], [30.2, -1.2]], [GELAP, KELABU], { n: 48, bayang: false });
  B.putar('nyala', [[30.24, -0.65], [30.24, -0.35]], CYAN, { n: 96, kuat: 1.4 });
  dindingTenaga(B, new THREE.CylinderGeometry(29.2, 29.2, 3.6, 96, 6, true).translate(0, 2.6, 0), 0x3fb8ff, { rx: 60, ry: 1.4, kuat: 0.32 });
  const tiangG = B.gabung(() => { B.k('cat', [0.9, 2.2, 0.8], 0, 0.4, 0, PUTIH, { r: 0.2 }); B.k('cat', [0.5, 1.5, 0.1], 0, 0.8, -0.42, BIRU, { r: 0.04 }); B.k('cat', [1.05, 0.35, 0.95], 0, 2.5, 0, KUNING, { r: 0.12 }); B.s('cat', [0.12, 0.2, 1.3], 0, 2.8, 0, KELABU, { n: 8 }); B.bola('cat', 0.22, 0, 4.2, 0, CYAN, { n: 10, nh: 6 }); });
  B.inst('cat', tiangG, suhu(24, 29.2, TAU / 48));

  // Pelantar rendah & penghadang
  const pel = (x, z, w, d, h) => {
    B.k('cat', [w, h - 0.14, d], x, 0, z, [0xb9c5d3, PUTIH], { r: 0.22 }); B.k('jalur', [w + 0.06, 0.26, d + 0.06], x, h - 0.44, z, 0xffffff, { r: 0.08, m: 0.9 });
    B.k('cat', [w - 0.1, 0.18, d - 0.1], x, h - 0.18, z, PUTIH, { r: 0.08 }); B.k('lantai', [w - 0.7, 0.02, d - 0.7], x, h - 0.005, z, 0xffffff, { m: 8, bayang: false });
    for (const s of [-1, 1]) { B.k('nyala', [w * 0.5, 0.1, 0.05], x, 0.25, z + s * (d / 2 + 0.01), CYAN, { kuat: 1.3 }); B.k('nyala', [0.05, 0.1, d * 0.5], x + s * (w / 2 + 0.01), 0.25, z, CYAN, { kuat: 1.3 }); }
    B.pepejal(x, z, w, d, h);
  };
  for (const s of [-1, 1]) { pel(s * 16.5, -5, 6, 6, 1.4); pel(s * 12.6, -6.3, 2, 3.4, 0.7); pel(s * 17, 9.5, 5, 3.4, 1.1); }
  pel(0, -19.5, 9, 4, 1.4); pel(0, -16.4, 4, 2.4, 0.7);
  // Dinding kecil berkusyen
  for (const [x, z, w, d] of [[-9.5, 13.5, 3.4, 0.9], [9.5, 13.5, 3.4, 0.9], [-10, -14, 0.9, 3.4], [10, -14, 0.9, 3.4]]) {
    B.k('cat', [w, 1.9, d], x, 0, z, [BIRU, 0x4a9bff], { r: 0.3, seg: 2 }); B.k('cat', [w + 0.14, 0.3, d + 0.14], x, 0, z, GELAP, { r: 0.1 }); B.k('cat', w > d ? [w * 0.94, 0.28, d + 0.08] : [w + 0.08, 0.28, d * 0.94], x, 1.3, z, PUTIH, { r: 0.08 }); B.pepejal(x, z, w, d, 1.9);
  }
  // Sasaran holo
  const cincinS = B.tanda(256, 256, (g, w) => { for (const [k, c] of [[0.48, '#2a9dff'], [0.37, '#04243f'], [0.29, '#8fe6ff'], [0.19, '#04243f'], [0.11, '#ffd23a']]) { g.fillStyle = c; g.beginPath(); g.arc(w / 2, w / 2, w * k, 0, TAU); g.fill(); } });
  [[-22, -13], [22, -13], [-23, 4], [23, 4], [-13, -22], [13, -22]].forEach(([x, z], i) => {
    B.s('cat', [0.75, 0.95, 0.35], x, 0, z, GELAP, { n: 12 }); B.s('cat', [0.5, 0.6, 0.35], x, 0.3, z, KUNING, { n: 12 }); B.s('holo', [1, 0.35, 1.7], x, 0.65, z, [CYAN, 0x000000], { n: 16, buka: true, kuat: 0.5 }); B.tiang(x, z, 0.95, 0.65);
    const g = B.alih(() => { B.papan(cincinS, 2.2, 2.2, { holo: true, kuat: 1.2 }); B.donat('cat', 1.22, 0.07, 0, 0, 0, PUTIH, { nt: 6, n: 28 }); });
    g.position.set(x, 2.5, z); g.rotation.y = Math.atan2(-x, -z);
    const y0 = g.rotation.y; B.anim.push((dt, t) => { g.position.y = 2.6 + Math.sin(t * 1.4 + i * 1.7) * 0.25; g.rotation.y = y0 + Math.sin(t * 0.8 + i) * 0.5; });
  });

  // Tribun terapung dengan penonton robot
  const penonton = [[], []];
  for (const s of [-1, 1]) {
    const mula = s > 0 ? Math.PI / 2 - 0.62 : -Math.PI / 2 - 0.62, pj = 1.24;
    for (let i = 0; i < 5; i++) {
      const a = 33 + i * 1.9, y = 0.6 + i * 1.25;
      B.putar('cat', [[a + 2, y], [a, y], [a, y - 1.6]], i % 2 ? 0xc3cfdd : 0xe6edf4, { n: 20, mula, panjang: pj, bayang: false });
      B.putar('cat', [[a - 0.02, y - 0.12], [a - 0.02, y - 0.36]], i % 2 ? BIRU : KUNING, { n: 20, mula, panjang: pj, bayang: false });
      for (let q = 0; q < (T ? 8 : 7); q++) if (r() < 0.86) { const th = mula + 0.05 + q / (T ? 7.6 : 6.6) * (pj - 0.1), rr = a + 1; penonton[q % 2].push({ x: Math.sin(th) * rr, z: Math.cos(th) * rr, y, ry: th + Math.PI, s: r.antara(1, 1.2), w: r.pilih([0xffffff, 0xffd24a, 0x5aa8ff, 0x8fe3ff, 0xff9d5a, 0x9df0b0]) }); }
    }
    B.putar('logam', [[33, -1], [36, -4.5], [41, -4], [43.5, 5.6], [43.5, 6.6], [42.5, 6.6]], [GELAP, 0x9fb0c4], { n: 20, mula, panjang: pj, bayang: false });
    B.putar('cat', [[35.5, 11.8], [44, 10], [44, 10.4], [35.5, 12.2]], [BIRU, 0x58a7ff], { n: 20, mula: mula - 0.03, panjang: pj + 0.06, bayang: false });
    B.putar('cat', [[35.3, 12.4], [35.3, 11.6]], PUTIH, { n: 20, mula: mula - 0.03, panjang: pj + 0.06, bayang: false });
    for (let i = 0; i < 4; i++) { const th = mula + 0.05 + i / 3 * (pj - 0.1); B.s('cat', [0.22, 0.28, 11], Math.sin(th) * 43, 0, Math.cos(th) * 43, PUTIH, { n: 8, bayang: false }); }
  }
  const bot = B.gabung(() => { B.t('cat', new THREE.CapsuleGeometry(0.42, 0.45, 3, 8), { y: 0.65 }); B.bola('cat', 0.36, 0, 1.45, 0, 0xffffff, { n: 8, nh: 6 }); B.k('cat', [0.5, 0.22, 0.2], 0, 1.36, 0.24, 0x122238, {}); B.s('cat', [0.03, 0.03, 0.4], 0, 1.75, 0, 0x888888, { n: 4 }); for (const s of [-1, 1]) B.s('cat', [0.11, 0.09, 0.7], s * 0.5, 1.1, 0, 0xffffff, { n: 5, rz: s * -0.5, rx: 0.001 }); });
  penonton.forEach((l, i) => { const m = B.inst('cat', bot, l, { terima: false }); B.anim.push((dt, t) => { m.position.y = Math.abs(Math.sin(t * 3.1 + i * 1.6)) * 0.28; }); });

  // Menara akademi di hadapan
  const sk = B.tanda(1024, 384, (g, w, h) => {
    const G = g.createLinearGradient(0, 0, 0, h); G.addColorStop(0, '#0b3b86'); G.addColorStop(1, '#0a1f4d'); g.fillStyle = G; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#2f7fe8'; g.lineWidth = 2; for (let i = 0; i < w; i += 48) { g.globalAlpha = 0.35; g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); } for (let i = 0; i < h; i += 48) { g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } g.globalAlpha = 1;
    g.fillStyle = '#ffffff'; g.font = `112px ${FON}`; g.fillText('DEK LATIHAN', w / 2, 128); g.fillStyle = '#ffd23a'; g.font = `92px ${FON}`; g.fillText('8 + 7 = 15', w / 2, 268); g.fillStyle = '#55dcff'; g.fillRect(60, 342, w - 120, 10);
  });
  const zM = -46;
  B.putar('logam', [[0.1, -12], [6, -8], [15, -1.4], [15.6, -0.4]], [GELAP, 0x8fa1b6], { n: 32, z: zM - 6, bayang: false });
  B.putar('cat', [[15.6, -0.5], [15.6, 0.3], [0.1, 0.3]], PUTIH, { n: 32, z: zM - 6, bayang: false });
  B.k('cat', [21, 9, 5], 0, 0.3, zM - 3, [0xc9d6e4, PUTIH], { r: 1.2, seg: 2, bayang: false });
  B.k('cat', [19.6, 7.9, 0.5], 0, 1.9, zM - 0.5, GELAP, { r: 0.24, bayang: false });
  B.papan(sk, 18.6, 7, { y: 5.85, z: zM - 0.2 });
  for (const s of [-1, 1]) {
    B.s('cat', [2.3, 2.9, 15], s * 11.5, 0.3, zM - 4, [0xc9d6e4, PUTIH], { n: 20, bayang: false }); B.s('cat', [2.45, 2.45, 1], s * 11.5, 11.5, zM - 4, KUNING, { n: 20, bayang: false });
    B.s('logam', [2.42, 2.5, 1.6], s * 11.5, 8.6, zM - 4, 0x2a6fc4, { n: 20, bayang: false }); B.bola('cat', 2.4, s * 11.5, 15.2, zM - 4, BIRU, { n: 20, nh: 6, sudut: Math.PI / 2, bayang: false });
  }
  B.s('cat', [2.6, 4.4, 26], 0, 0.3, zM - 9, [0xc3d2e2, PUTIH], { n: 24, bayang: false });
  B.putar('cat', [[2.6, 24], [6.4, 26.4], [7, 27.4]], PUTIH, { n: 32, z: zM - 9, bayang: false }); B.putar('logam', [[6.7, 27.4], [6.1, 30.4]], 0x1e5fb4, { n: 32, z: zM - 9, bayang: false });
  B.putar('cat', [[6.6, 30.4], [6.8, 31], [3, 32.6], [0.1, 33]], PUTIH, { n: 32, z: zM - 9, bayang: false }); B.s('cat', [0.1, 0.3, 8], 0, 33, zM - 9, KUNING, { n: 6, bayang: false });
  B.putar('nyala', [[7.05, 27.45], [7.05, 27.8]], CYAN, { n: 32, z: zM - 9, kuat: 1.5 });

  // Pulau terapung jauh
  const pulau = (x, y, z, s) => {
    B.putar('cat', [[0.1, -9], [3, -6], [6.5, -2], [8, 0]], [0x6f88a4, 0xb2c4d6], { x, y, z, s, n: 14, bayang: false }); B.putar('cat', [[8, 0], [7.7, 0.5], [0.1, 0.6]], 0xa8dba4, { x, y, z, s, n: 14, bayang: false });
    B.bola('cat', 3.2, x - 1 * s, y + 0.5 * s, z, PUTIH, { s, n: 16, nh: 6, sudut: Math.PI / 2, bayang: false }); B.s('logam', [3.25, 3.25, 0.7], x - s, y + 0.8 * s, z, 0x3b86d8, { s, n: 16, bayang: false });
    B.s('cat', [0.8, 1.1, 8], x + 3.6 * s, y + 4.3 * s, z, PUTIH, { s, n: 12, rx: 0.0001, bayang: false }); B.s('cat', [1.5, 1.1, 1.2], x + 3.6 * s, y + 8.8 * s, z, BIRU, { s, n: 12, rx: 0.0001, bayang: false });
    B.s('cat', [1, 1.2, 4.5], x + 0.6 * s, y + 2.6 * s, z + 3.4 * s, 0xffd76a, { s, n: 10, rx: 0.0001, bayang: false });
    for (let i = 0; i < 5; i++) { const a = i * 1.3; B.bola('cat', 0.9, x + Math.cos(a) * 6.2 * s, y + 1.3 * s, z + Math.sin(a) * 6.2 * s, 0x5fbf77, { s, n: 7, nh: 5, bayang: false }); }
  };
  pulau(-52, 5, -72, 1.5); pulau(50, 9, -80, 1.7); pulau(-80, 13, -6, 1.6); pulau(82, 1, 22, 1.6); pulau(26, 12, 84, 1.5); pulau(-40, 4, 78, 1.7); if (T) { pulau(-24, 20, -120, 1.6); pulau(108, 18, -62, 1.8); }

  // Lautan awan: gumpalan instanced
  const gA = new THREE.SphereGeometry(1, 10, 6); B.lis.set('x', []); B.t('x', gA, { w: [0x7fb2e0, 0xffffff], bayang: false }); B.lis.delete('x|'); B.lis.delete('x');
  B.bahan.awan = B.simpan(new THREE.MeshBasicMaterial({ vertexColors: true }));
  const aw = []; const nA = T ? 90 : 60;
  for (let i = 0; i < nA; i++) { const a = r() * TAU, d = 38 + Math.sqrt(r()) * 125, s = r.antara(7, 17); aw.push({ x: Math.sin(a) * d, z: Math.cos(a) * d, y: -15 - r() * 5 + d * 0.02, sx: s * 1.4, sy: s * 0.5, sz: s, ry: r() * 3 }); }
  const lautan = B.inst('awan', gA, aw); B.anim.push((dt, t) => { lautan.rotation.y = t * 0.004; });
  B.t('nyala', new THREE.CircleGeometry(190, 40), { y: -19, rx: -Math.PI / 2, w: 0xe4f1fb, bayang: false });

  // Dron & kapal udara
  const dron = B.gabung(() => { B.t('cat', new THREE.SphereGeometry(0.7, 12, 8), { sy: 0.6 }); B.k('cat', [0.7, 0.24, 0.3], 0, -0.1, 0.5, 0x10233c, { r: 0.08 }); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { B.k('cat', [0.9, 0.1, 0.14], x * 0.55, 0, z * 0.55, KELABU, { ry: x * z * -0.78 }); B.donat('cat', 0.42, 0.07, x * 0.95, 0.1, z * 0.95, KUNING, { rx: Math.PI / 2, nt: 5, n: 14 }); } });
  const nD = 7, dr = B.inst('cat', dron, Array.from({ length: nD }, () => ({})), { terima: false }), pD = {};
  B.anim.push((dt, t) => { for (let i = 0; i < nD; i++) { const a = t * (0.1 + i * 0.012) * (i % 2 ? 1 : -1) + i * 2.3, d = 31 + (i * 7) % 16; pD.x = Math.sin(a) * d; pD.z = Math.cos(a) * d; pD.y = 8 + (i * 2.3) % 7 + Math.sin(t * 1.2 + i) * 0.6; pD.ry = a + (i % 2 ? Math.PI / 2 : -Math.PI / 2); pD.s = 1.15; letak(dr, i, pD); } dr.instanceMatrix.needsUpdate = true; });
  const slog = B.tanda(768, 192, (g, w, h) => { g.fillStyle = '#ffc21f'; g.fillRect(0, 0, w, h); g.fillStyle = '#16325f'; g.font = `104px ${FON}`; g.fillText('JOM KIRA!', w / 2, h / 2 + 8); });
  const kapal = B.alih(() => {
    B.t('cat', new THREE.SphereGeometry(1, 24, 14), { sx: 9, sy: 3.1, sz: 3.1, w: [0xb8c8da, 0xffffff], bayang: false }); B.k('cat', [4.4, 1.3, 1.8], 0, -4.1, 0, BIRU, { r: 0.4, bayang: false });
    for (const s of [-1, 1]) { B.k('cat', [2.6, 2.2, 0.25], -7.8, s > 0 ? 1.2 : -3.4, 0, KUNING, { r: 0.1, bayang: false }); B.papan(slog, 7, 1.75, { z: s * 3.13, ry: s > 0 ? 0 : Math.PI }); }
  });
  B.anim.push((dt, t) => { const a = t * 0.02 - 0.42; kapal.position.set(Math.sin(a) * 72, 22 + Math.sin(t * 0.4), -Math.cos(a) * 72); kapal.rotation.y = -a; });

  return B.siap('latihan', {
    batas: { jenis: 'bulat', r: R }, mula: { x: 0, z: 19, yaw: Math.PI },
    titikMusuh: [{ x: 0, z: -11 }, { x: -9, z: -8 }, { x: 9, z: -8 }, { x: -18, z: 1.5 }, { x: 18, z: 1.5 }, { x: -7, z: -22 }, { x: 7, z: -22 }],
    titikKristal: [{ x: -16.5, z: -5, y: 1.4 }, { x: 16.5, z: -5, y: 1.4 }, { x: 0, z: -19.5, y: 1.4 }, { x: -8, z: 8 }, { x: 8, z: 8 }, { x: -20, z: -9.6 }, { x: 20, z: -9.6 }, { x: -13, z: 18 }, { x: 13, z: 18 }, { x: 0, z: 3 }, { x: 0, z: -7 }],
  });
}
