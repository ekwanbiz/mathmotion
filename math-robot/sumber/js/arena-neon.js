// Neon City: dataran bandar waktu malam, lantai basah memantulkan papan tanda.
import * as THREE from '../lib/three.js';
import { rawak, letak, panelLogam, kanvas, FON, TAU } from './arena-asas.js';

const PINK = 0xff3f9e, CYAN = 0x35e6ff, AMBER = 0xffb02e, HIJAU = 0x5cff9a, UNGU = 0x9a6bff, DIND = 0x2b2c55;

export function neon(B, scene) {
  const r = rawak(23), T = B.tinggi, X = 28;
  scene.background = new THREE.Color(0x2a1f58); scene.fog = new THREE.Fog(0x3a2a70, 45, 170);
  B.langit(h => {
    h.gradien([[90, '#060a24'], [45, '#0d1442'], [20, '#2a2270'], [7, '#7a2f8e'], [1, '#e0588f'], [-4, '#4a2468'], [-25, '#120f33'], [-90, '#0b0a22']]);
    for (let i = 0; i < 420; i++) { const [x, y] = h.xy(r() * 360, 12 + r() * 75); h.g.fillStyle = r.pilih(['#ffffff', '#cfe0ff', '#ffd9f0']); h.g.globalAlpha = r.antara(0.3, 1); const z = r.antara(0.8, 2.4); h.g.fillRect(x, y, z, z); } h.g.globalAlpha = 1;
    h.kabur(24, 27, 17, '#8f7bff', 0.5);
    { const [x, y] = h.xy(24, 27), g = h.g; g.fillStyle = '#fff3d9'; g.beginPath(); g.arc(x, y, 42, 0, TAU); g.fill(); g.fillStyle = '#ead8c0'; for (const [a, b, c] of [[-12, -10, 9], [14, 6, 12], [-8, 18, 6], [16, -20, 5]]) { g.beginPath(); g.arc(x + a, y + b, c, 0, TAU); g.fill(); } }
    for (let i = 0; i < 40; i++) h.kabur(r() * 360, r.antara(5, 22), r.antara(1.5, 4), r() < 0.5 ? '#ff7ab8' : '#6a4bd0', 0.22, 4);
  });
  B.cahaya({ langit: 0xa9b4ff, tanah: 0x5a3f86, hemi: 1.9, suria: 0xd9e2ff, kuat: 2.1, arah: [0.45, 1, -0.5] });
  const p1 = new THREE.PointLight(PINK, 260, 48, 1.7), p2 = new THREE.PointLight(CYAN, 260, 48, 1.7); p1.position.set(-20, 8, -14); p2.position.set(20, 8, -14); B.g.add(p1, p2);
  B.atlas();

  // Lantai basah: lopak lebih lutsinar supaya pantulan di bawah kelihatan
  const L = panelLogam(T ? 1024 : 512, { dasar: '#566196', beza: 0.06, jahit: '#1d2145', kilat: 'rgba(190,210,255,.35)', petak: 5, gril: 0.08, aksen: '#35e6ff', benih: 8, licin: 0.34 });
  { const n = L.n, k = n / 1024; for (const [g, mod] of [[L.w, 'destination-out'], [L.r, 'source-over']]) for (let i = 0; i < 9; i++) {
    const q = rawak(100 + i), x = q() * n, y = q() * n, R = q.antara(70, 150) * k;
    for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) for (let j = 0; j < 5; j++) { const u = rawak(i * 9 + j), px = x + dx + (u() - 0.5) * R * 1.6, py = y + dy + (u() - 0.5) * R * 1.1, G = g.createRadialGradient(px, py, R * 0.3, px, py, R); g.globalCompositeOperation = mod; const c = mod === 'source-over' ? '20,20,20' : '0,0,0', a = mod === 'source-over' ? 0.8 : 0.3; G.addColorStop(0, `rgba(${c},${a})`); G.addColorStop(0.75, `rgba(${c},${a * 0.8})`); G.addColorStop(1, `rgba(${c},0)`); g.fillStyle = G; g.fillRect(px - R, py - R, R * 2, R * 2); }
    g.globalCompositeOperation = 'source-over';
  } }
  B.bahanLantai('lantai', L, { transparent: true, opacity: 0.93, metalness: 0.4 });
  B.bahan.lantai2 = B.simpan(B.bahan.lantai.clone()); B.bahan.lantai2.transparent = false; B.bahan.lantai2.opacity = 1; B.bahan.lantai2.roughnessMap = null; B.bahan.lantai2.roughness = 0.75; B.bahan.lantai2.metalness = 0.15;
  const lt = B.lantai('lantai', new THREE.PlaneGeometry(76, 76, 10, 10), 0, 10); lt.renderOrder = 0;
  B.decal(2048, 38, g => {
    const bul = (R, t, c) => { g.strokeStyle = c; g.lineWidth = t; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke(); };
    for (let q = 0; q < 4; q++) { g.save(); g.rotate(q * TAU / 4); g.fillStyle = 'rgba(226,232,255,.8)'; for (let i = -3; i <= 3; i++) g.fillRect(i * 1.25 - 0.36, 13, 0.72, 4.4); g.restore(); }
    bul(11.3, 0.22, 'rgba(226,232,255,.75)'); bul(8, 0.12, 'rgba(226,232,255,.45)');
    g.strokeStyle = 'rgba(226,232,255,.5)'; g.lineWidth = 0.1; for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * TAU / 12); g.beginPath(); g.moveTo(0, 8); g.lineTo(0, 11.2); g.stroke(); g.restore(); }
    g.fillStyle = 'rgba(226,232,255,.6)'; g.font = `1.5px ${FON}`;['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].forEach((s, i) => { g.save(); g.rotate((i + 0.5) * TAU / 12); g.fillText(s, 0, -9.55); g.restore(); });
  }, { bahan: { opacity: 0.9 } });
  B.cincin('nyala', 11.75, 11.95, 0.012, PINK, { kuat: 1.6, n: 80 }); B.cincin('nyala', 5.2, 5.32, 0.012, CYAN, { kuat: 1.3, n: 60 });
  for (const s of [-1, 1]) for (const q of [0, 1]) { const o = { y: 0.012, rx: -Math.PI / 2, w: q ? CYAN : PINK, kuat: 1.5, bayang: false }; B.t('nyala', new THREE.PlaneGeometry(q ? 0.14 : 46, q ? 46 : 0.14), { ...o, x: q ? s * 23 : 0, z: q ? 0 : s * 23 }); }

  // Menara bertingkap
  const [wc, wg] = kanvas(T ? 1024 : 512); { const k = wc.width / 1024; wg.scale(k, k); wg.fillStyle = '#1c1d45'; wg.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 8; i++) { wg.fillStyle = i % 4 ? '#292a5c' : '#3a3b7c'; wg.fillRect(i * 128, 0, 10, 1024); }
    for (let j = 0; j < 8; j++) { wg.fillStyle = '#34356f'; wg.fillRect(0, j * 128 + 112, 1024, 12); for (let i = 0; i < 8; i++) { const on = r() < 0.6, x = i * 128 + 24, y = j * 128 + 18; if (on) { const c = r.pilih(['#ffe2a0', '#ffd07a', '#8fe9ff', '#ff9fd0', '#fff4da']); const G = wg.createLinearGradient(0, y, 0, y + 84); G.addColorStop(0, c); G.addColorStop(1, r() < 0.5 ? '#6a4a6a' : c); wg.fillStyle = G; } else wg.fillStyle = '#101233'; wg.fillRect(x, y, 88, 84); wg.fillStyle = '#1c1d45'; wg.fillRect(x + 41, y, 6, 84); if (on && r() < 0.35) { wg.fillStyle = 'rgba(20,16,50,.75)'; wg.fillRect(x + r() * 50, y + 34, 22, 50); } } }
    wg.fillStyle = '#24255a'; wg.fillRect(0, 1010, 14, 14); }
  B.bahan.menara = B.simpan(new THREE.MeshBasicMaterial({ map: B.tekstur(wc), vertexColors: true }));
  const menara = (x, z, w, d, h) => {
    const tn = r.pilih([0xffffff, 0xd6dcff, 0xffd3ec, 0xc9f4ff]), o = { m: 17, geser: r.pilih([0, 0.125, 0.25, 0.5, 0.625]), atasKosong: true, bayang: false };
    B.k('menara', [w, h, d], x, 0, z, tn, o); const nl = r.pilih([PINK, CYAN, AMBER, UNGU]);
    if (r() < 0.6) { const h2 = h * r.antara(0.15, 0.3); B.k('menara', [w * 0.62, h2, d * 0.62], x, h, z, tn, o); B.k('nyala', [w * 0.64, 0.5, d * 0.64], x, h + h2, z, nl, { kuat: 1.4 }); B.s('cat', [0.1, 0.25, 9], x, h + h2, z, 0x55588f, { n: 5, bayang: false }); B.bola('nyala', 0.45, x, h + h2 + 9, z, 0xff4a4a, { n: 6, nh: 5, kuat: 1.6 }); }
    B.k('nyala', [w + 0.3, 0.45, d + 0.3], x, h - 0.2, z, nl, { kuat: 1.4 });
    if (r() < 0.55) for (const [a, b] of [[-1, -1], [1, 1], [-1, 1], [1, -1]]) B.k('nyala', [0.3, h, 0.3], x + a * w / 2, 0, z + b * d / 2, nl, { kuat: 1.1 });
  };
  for (let q = 0; q < 4; q++) for (let i = 0; i < 5; i++) { const [x, z] = sisi(q)(-44 + i * 22 + r.antara(-3, 3), 55 + r() * 8); menara(x, z, r.antara(11, 16), r.antara(11, 16), r.antara(24, 56)); }
  for (let i = 0; i < (T ? 26 : 14); i++) { const a = i / (T ? 26 : 14) * TAU + r() * 0.1, d = r.antara(88, 125); menara(Math.sin(a) * d, Math.cos(a) * d, r.antara(14, 24), r.antara(14, 24), r.antara(40, 92)); }

  // Papan tanda
  const neonTeks = (t, c, o = {}) => B.tanda(o.w || 640, o.h || 150, (g, w, h) => {
    g.fillStyle = o.latar || '#150f33'; g.fillRect(0, 0, w, h); g.strokeStyle = c; g.lineWidth = 7; g.shadowColor = c; g.shadowBlur = 22; g.beginPath(); g.roundRect(13, 13, w - 26, h - 26, 22); g.stroke();
    const st = o.tegak ? [...t] : [t]; let f = o.f || 92; g.font = `${f}px ${FON}`; while (!o.tegak && g.measureText(t).width > w - 70) g.font = `${f -= 4}px ${FON}`;
    st.forEach((s, i) => { const y = o.tegak ? h * (i + 0.5) / st.length * 0.92 + h * 0.04 : h / 2 + 6; g.fillStyle = c; g.fillText(s, w / 2, y); g.shadowBlur = 8; g.fillStyle = '#ffffff'; g.globalAlpha = 0.72; g.fillText(s, w / 2, y); g.globalAlpha = 1; g.shadowBlur = 22; }); g.shadowBlur = 0;
  });
  const nama = [['KEDAI ROBOT', '#ff4fa8'], ['BATERI 24 JAM', '#5cff9a'], ['NASI LEMAK', '#ffb02e'], ['ARKED NOMBOR', '#35e6ff'], ['MINYAK & SKRU', '#ffb02e'], ['HOTEL CIP', '#b48bff'], ['KAFE SIFIR', '#ff4fa8'], ['BENGKEL LASER', '#35e6ff']].map(([t, c]) => [neonTeks(t, c), c]);
  const tegak = [['ROBOT', '#ff4fa8'], ['SIFIR', '#35e6ff'], ['KIRA', '#ffb02e'], ['TURBO', '#5cff9a']].map(([t, c]) => [neonTeks(t, c, { w: 150, h: 620, tegak: true, f: 104 }), c]);
  const simbol = ['+', '−', '×', '÷'].map((s, i) => neonTeks(s, ['#35e6ff', '#ff4fa8', '#5cff9a', '#ffb02e'][i], { w: 256, h: 256, f: 230, latar: '#000000' }));
  const besar = B.tanda(1000, 460, (g, w, h) => {
    const G = g.createLinearGradient(0, 0, w, h); G.addColorStop(0, '#ff2f92'); G.addColorStop(0.55, '#7a3cff'); G.addColorStop(1, '#12b9e6'); g.fillStyle = G; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(120 + i * 105, 420 - i * 34, 60 + i * 12, 0, TAU); g.fill(); }
    g.fillStyle = '#ffffff'; g.font = `150px ${FON}`; g.fillText('6 × 4 = 24', w / 2, 170); g.fillStyle = '#ffe98a'; g.font = `82px ${FON}`; g.fillText('NEON CITY', w / 2, 330); g.fillStyle = 'rgba(0,0,0,.13)'; for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2);
  });
  const etalase = [0, 1, 2].map(i => B.tanda(420, 260, (g, w, h) => {
    const G = g.createLinearGradient(0, 0, 0, h); G.addColorStop(0, ['#ffd58a', '#8ff0ff', '#ffa3d2'][i]); G.addColorStop(1, ['#a3602e', '#2e6aa8', '#8a3a86'][i]); g.fillStyle = G; g.fillRect(0, 0, w, h);
    const q = rawak(i + 60); for (let y = 0; y < 3; y++) { g.fillStyle = 'rgba(30,16,50,.75)'; g.fillRect(14, 82 + y * 68, w - 28, 8); for (let x = 0; x < 9; x++) { const a = q.antara(20, 48); g.fillStyle = q.pilih(['#2b2350', '#4e3a80', '#f3f6ff', '#ff6a5a', '#2f7fe8', '#ffd23a']); g.beginPath(); g.roundRect(26 + x * 42, 82 + y * 68 - a, 30, a, 7); g.fill(); } }
    g.fillStyle = '#241c46'; for (const x of [0, w / 2 - 6, w - 12]) g.fillRect(x, 0, 12, h); g.fillRect(0, 0, w, 12);
  }));
  let kn = 0;
  for (let q = 0; q < 4; q++) {
    const S = sisi(q), ry = q * Math.PI / 2; let u = -35;
    for (let i = 0; i < 6; i++) {
      const w = r.antara(11, 12), h = r.antara(8, 12.5), [tn, tc] = nama[kn++ % 8], c = new THREE.Color(tc).getHex(), uu = u + w / 2; u += w + 0.2;
      const P = (a, d) => { const [x, z] = S(uu + a, d); return { x, z, ry }; }; let o = P(0, 41);
      B.k('cat', [w, h, 9], o.x, 0, o.z, [0x3c3d78, DIND], { r: 0.35, ry, bayang: false });
      o = P(0, 36.42); B.papan(etalase[(i + q) % 3], w * 0.8, 3.5, { ...o, y: 2.2 }); B.papan(tn, w * 0.86, w * 0.2, { ...P(0, 35.9), y: 6.1 });
      o = P(0, 35.6); B.k('cat', [w * 0.9, 0.25, 2], o.x, 4.35, o.z, [c, 0x5b4f8c], { ry, r: 0.1, bayang: false }); o = P(0, 34.6); B.k('nyala', [w * 0.9, 0.12, 0.1], o.x, 4.32, o.z, c, { ry, kuat: 1.5 });
      o = P(0, 36.4); B.k('nyala', [w * 0.96, 0.16, 0.2], o.x, h - 0.8, o.z, c, { ry, kuat: 1.3 });
      if (i % 2) { const [vt, vc] = tegak[(i + q) % 4]; const v = P(w * 0.5, 35.2); B.papan(vt, 2.3, 9.4, { ...v, y: 13 }); B.papan(vt, 2.3, 9.4, { ...v, y: 13, ry: ry + Math.PI / 2, x: v.x, z: v.z }); }
      o = P(r.antara(-3, 3), 41); B.k('logam', [2.6, 1.5, 2], o.x, h, o.z, 0x6a6ea6, { ry, r: 0.15, bayang: false });
    }
  }
  // Skrin gergasi
  { const o = { y: 21, z: -47 }; B.k('cat', [28, 13.6, 1.2], 0, 14.2, -47.8, 0x1a1838, { r: 0.4, bayang: false }); B.papan(besar, 27, 12.6, { ...o, y: 21, z: -47.1 }); for (const s of [-1, 1]) B.s('logam', [0.5, 0.7, 14.5], s * 9, 0, -48, 0x5a5e98, { n: 8, bayang: false }); B.k('nyala', [28.6, 0.35, 0.5], 0, 13.9, -47.2, CYAN, { kuat: 1.6 }); B.k('nyala', [28.6, 0.35, 0.5], 0, 27.8, -47.2, PINK, { kuat: 1.6 }); }

  // Pagar neon di sempadan + ban lampu jalan
  for (const s of [-1, 1]) for (const q of [0, 1]) for (const [y, c] of [[0.75, CYAN], [1.5, PINK]]) B.k('nyala', q ? [0.13, 0.13, 57.6] : [57.6, 0.13, 0.13], q ? s * 28.8 : 0, y, q ? 0 : s * 28.8, c, { kuat: 1.7 });
  const [tp] = [[]]; for (let i = 0; i < 12; i++) { const u = -28.8 + i * 57.6 / 12; tp.push({ x: u, z: -28.8 }, { x: -u, z: 28.8 }, { x: -28.8, z: -u }, { x: 28.8, z: u }); }
  B.inst('logam', B.gabung(() => { B.s('logam', [0.24, 0.34, 1.9], 0, 0, 0, 0x4b4f86, { n: 8 }); B.bola('logam', 0.3, 0, 1.95, 0, 0xffffff, { n: 8, nh: 5 }); }), tp);
  for (const s of [-1, 1]) for (const q of [0, 1]) B.t('holo', new THREE.PlaneGeometry(57.6, 3.4), { x: q ? s * 28.8 : 0, z: q ? 0 : s * 28.8, y: 1.7, ry: q ? Math.PI / 2 : 0, w: [q ? 0x1c4f86 : 0x6a1f5e, 0x000000], bayang: false });
  for (const [x, z] of [[-26.6, -26.6], [26.6, -26.6], [-26.6, 26.6], [26.6, 26.6]]) {
    B.s('logam', [0.16, 0.3, 7], x, 0, z, 0x555a94, { n: 8 }); B.k('logam', [2.2, 0.22, 0.4], x - Math.sign(x) * 0.8, 6.9, z, 0x555a94, { r: 0.1 }); B.k('nyala', [1.7, 0.1, 0.32], x - Math.sign(x) * 0.9, 6.82, z, 0xffe9c0, { kuat: 1.7 });
    B.s('holo', [0.4, 2.6, 6.7], x - Math.sign(x) * 0.9, 0.1, z, [0x000000, 0x6a5a3c], { n: 14, buka: true }); B.tiang(x, z, 0.4, 7);
  }

  // Pentas & kiub: pelantar rendah
  const pentas = (x, z, w, d, h, c) => {
    B.k('cat', [w, h - 0.06, d], x, 0, z, [0x3b3d7a, 0x6d70b4], { r: 0.2 }); B.k('logam', [w - 0.3, 0.1, d - 0.3], x, h - 0.1, z, 0x8b90cc, { r: 0.04 });
    B.k('nyala', [w + 0.06, 0.12, d + 0.06], x, h - 0.32, z, c, { kuat: 1.6 }); B.k('lantai2', [w - 0.8, 0.02, d - 0.8], x, h - 0.012, z, 0xffffff, { m: 10, bayang: false }); B.pepejal(x, z, w, d, h);
  };
  for (const s of [-1, 1]) { pentas(s * 17, -3, 6, 7, 1.4, s > 0 ? CYAN : PINK); pentas(s * 13, -3, 2, 4, 0.7, s > 0 ? CYAN : PINK); pentas(s * 12, 18, 5, 3, 1, AMBER); }
  pentas(0, -20, 10, 4, 1.4, AMBER); pentas(0, -17, 4, 2.2, 0.7, AMBER);
  // Pasu pokok neon
  for (const [x, z] of [[-18, -16], [18, -16], [-21, 9], [21, 9]]) {
    B.s('cat', [1.7, 1.4, 0.9], x, 0, z, [0x44477f, 0x8487c4], { n: 8 }); B.s('nyala', [1.74, 1.74, 0.1], x, 0.66, z, HIJAU, { n: 8, kuat: 1.4 }); B.s('cat', [0.22, 0.36, 2.6], x, 0.8, z, 0x5c4a86, { n: 7 });
    for (const [a, b, c, q] of [[0, 4, 0, 1.45], [-1, 3.4, 0.4, 0.95], [0.9, 3.5, -0.5, 1.05], [0.2, 3.3, 1, 0.8]]) B.t('cat', new THREE.IcosahedronGeometry(q, 1), { x: x + a, y: b, z: z + c, w: [0xc03a92, 0xff9fd4], kuat: 1.2 }); B.tiang(x, z, 1.7, 0.9); B.tiang(x, z, 0.45, 4.5, 0.9);
  }
  // Mesin layan diri
  for (const s of [-1, 1]) { const x = s * 10.5, z = -23.5; B.k('cat', [2, 2.9, 1.3], x, 0, z, s > 0 ? [0x176c94, 0x2fb5dd] : [0xa8307a, 0xff62ad], { r: 0.16 }); B.papan(etalase[s > 0 ? 1 : 2], 1.5, 1.6, { x, y: 1.75, z: z + 0.67 }); B.pepejal(x, z, 2, 1.3, 2.9); }

  // Kereta terbang
  const kereta = (c) => B.gabung(() => {
    B.k('cat', [2, 0.75, 4.6], 0, 0.3, 0, c, { r: 0.34, seg: 2 }); B.k('cat', [1.55, 0.72, 2.3], 0, 0.92, -0.2, 0x141735, { r: 0.33, seg: 2 }); B.k('cat', [2.2, 0.2, 3.4], 0, 0.18, 0, 0x23264f, { r: 0.08 });
    for (const s of [-1, 1]) { B.k('cat', [0.5, 0.45, 1.2], s * 1.05, 0.15, 1.5, 0x3a3e78, { r: 0.15 }); B.k('cat', [0.5, 0.45, 1.2], s * 1.05, 0.15, -1.5, 0x3a3e78, { r: 0.15 }); }
    B.k('cat', [1.9, 0.12, 0.5], 0, 1.25, -2.05, c, { r: 0.05 });
  });
  const lampuK = B.gabung(() => { for (const s of [-1, 1]) { B.k('nyala', [0.5, 0.16, 0.1], s * 0.65, 0.65, 2.3, 0xfff2cf, { kuat: 2 }); B.k('nyala', [0.6, 0.14, 0.1], s * 0.6, 0.68, -2.3, 0xff2f4a, { kuat: 1.8 }); } B.k('nyala', [1.5, 0.08, 3], 0, 0.1, 0, CYAN, { kuat: 1.7 }); });
  const nK = T ? 22 : 12, bd = B.inst('cat', kereta(0xffffff), Array.from({ length: nK }, () => ({ w: r.pilih([0xffc23a, 0x3fc8ff, 0xffffff, 0xff72b6, 0x67e39a]) })), { terima: false }), lk = B.inst('nyala', lampuK, Array.from({ length: nK }, () => ({}))), o = {};
  const lorong = Array.from({ length: nK }, (_, i) => ({ q: i % 4, d: [32.4, 46, 33, 62][i % 4 === 0 ? 0 : i % 3 + 1] + (i % 2) * 1.2, y: i % 3 === 0 ? 0.5 : i % 4 === 0 ? r.antara(30, 38) : r.antara(14, 26), v: r.antara(9, 17), f: r() * 180, ar: i % 2 ? 1 : -1 }));
  B.anim.push((dt, t) => { for (let i = 0; i < nK; i++) { const l = lorong[i], u = ((l.f + t * l.v) % 180 - 90) * l.ar, S = l.q * Math.PI / 2, c = Math.cos(S), s = Math.sin(S); o.x = u * c - l.d * s; o.z = -u * s - l.d * c; o.y = l.y + Math.sin(t * 2 + i) * 0.15; o.ry = S + l.ar * Math.PI / 2; o.s = 1.15; letak(bd, i, o); letak(lk, i, o); } bd.instanceMatrix.needsUpdate = lk.instanceMatrix.needsUpdate = true; });
  // Kereta diletak dalam dataran
  B.t('cat', kereta(0xffc23a), { x: -14, z: 9.5, kekal: true }); B.t('nyala', lampuK.clone(), { x: -14, z: 9.5, kekal: true }); B.pepejal(-14, 9.5, 2.5, 4.8, 1.55);
  B.t('cat', kereta(0x3fc8ff), { x: 14, z: 9.5, kekal: true }); B.t('nyala', lampuK.clone(), { x: 14, z: 9.5, kekal: true }); B.pepejal(14, 9.5, 2.5, 4.8, 1.55);

  // Simbol hologram berputar di atas bangunan
  const hol = simbol.map((s, i) => { const g = B.alih(() => { B.papan(s, 7, 7, { holo: true, kuat: 1.25 }); }); g.position.set([-39, -20, 20, 39][i], 18, i % 3 ? -36 : -26); return g; });
  B.anim.push((dt, t) => hol.forEach((g, i) => { g.rotation.y = Math.sin(t * 0.6 + i) * 0.7; g.position.y = 18 + (i % 2) * 3 + Math.sin(t + i * 2) * 0.5; }));

  const A = B.siap('neon', {
    batas: { jenis: 'kotak', x: X, z: X }, mula: { x: 0, z: 19, yaw: Math.PI },
    titikMusuh: [{ x: 0, z: -12 }, { x: -10, z: -11 }, { x: 10, z: -11 }, { x: -24, z: 2 }, { x: 24, z: 2 }, { x: -23, z: -23 }, { x: 23, z: -23 }],
    titikKristal: [{ x: -17, z: -3, y: 1.4 }, { x: 17, z: -3, y: 1.4 }, { x: 0, z: -20, y: 1.4 }, { x: -7, z: 7 }, { x: 7, z: 7 }, { x: -24, z: 17 }, { x: 24, z: 17 }, { x: 0, z: 2 }, { x: -12, z: -20 }, { x: 12, z: -20 }, { x: 0, z: 25 }],
  });
  // Pantulan: salinan terbalik bahagian bercahaya di bawah lantai
  const cermin = new THREE.Group(); cermin.scale.y = -1;
  for (const m of [...B.g.children]) if (m.isMesh && !m.isInstancedMesh && /^(nyala|tanda|menara|cat)\|$/.test(m.name)) cermin.add(new THREE.Mesh(m.geometry, m.material));
  { const m = new THREE.InstancedMesh(lk.geometry, B.bahan.nyala, nK); m.instanceMatrix = lk.instanceMatrix; m.frustumCulled = false; cermin.add(m); }
  B.g.add(cermin); return A;
}
function sisi(q) { const c = Math.cos(q * Math.PI / 2), s = Math.sin(q * Math.PI / 2); return (u, d) => [u * c - d * s, -u * s - d * c]; }
