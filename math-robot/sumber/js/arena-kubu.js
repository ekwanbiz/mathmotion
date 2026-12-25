// Cyber Fortress: halaman dalam kubu ais, tembok tinggi, menara lampu sorot, salji.
import * as THREE from '../lib/three.js';
import { rawak, letak, Lapis, dindingTenaga, cerah, FON, TAU } from './arena-asas.js';

const TEAL = 0x1fe0c8, AIS = 0xbfeaf2, BATU = 0x7f97a6, BATU2 = 0xb3c6d0, GELAP = 0x2a3a48, BESI = 0x4c6272, SALJI = 0xf2fafd;

function lantaiHeks(n) {
  const L = new Lapis(n), r = rawak(5), k = n / 1024, R = n / 6, sy = 4 / (6 / Math.sqrt(3)) , dsr = '#7a909e'; L.isi('#33454f', 0.8, 0.1);
  const heks = (cx, cy, q, gy = 0) => Array.from({ length: 6 }, (_, a) => [cx + Math.cos(a * Math.PI / 3) * R * q, cy + gy + Math.sin(a * Math.PI / 3) * R * q / sy]);
  const isi = (p, c, rr, b) => { for (const [g, f] of [[L.w, c], [L.r, rr], [L.b, b]]) if (f) { g.fillStyle = f; g.beginPath(); p.forEach((v, i) => i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1])); g.fill(); } };
  for (let i = 0; i <= 4; i++) for (let j = -1; j <= 4; j++) {
    const ii = i % 4, jj = (j + 4) % 4, q = rawak(ii * 7 + jj * 31 + 3), cx = i * R * 1.5, cy = (j + (i % 2) * 0.5) * n / 4, f = q.antara(0.93, 1.08);
    isi(heks(cx, cy, 0.965), cerah(dsr, f * 1.22), '#666', '#d0d0d0'); isi(heks(cx, cy, 0.945, 2 * k), cerah(dsr, f), q() < 0.3 ? '#4a4a4a' : '#6a6a6a', '#a0a0a0');
    L.garis(heks(cx, cy, 0.72), 3 * k, 'rgba(20,34,44,.3)', 0.75, 0.4, true);
    if (q() < 0.3) { isi(heks(cx, cy, 0.36), '#2f414d', '#ccc', '#444'); L.garis(heks(cx, cy, 0.3), 5 * k, '#3fe8d2', 0.3, null, true); }
    else if (q() < 0.4) for (let s = -2; s <= 2; s++) L.garis([[cx - R * 0.3, cy + s * 15 * k], [cx + R * 0.3, cy + s * 15 * k]], 6 * k, 'rgba(20,32,42,.55)', 0.8, 0.2);
    for (let a = 0; a < 6; a++) { const e = heks(cx, cy, 0.84)[a]; L.bulat(e[0], e[1], 6 * k, 'rgba(15,28,38,.5)', 0.6, 0.35); L.bulat(e[0] - k, e[1] - k, 3 * k, 'rgba(255,255,255,.5)', 0.3, 0.7); }
  }
  for (let i = 0; i < 26; i++) { const x = r() * n, y = r() * n, q = r.antara(40, 130) * k; for (const a of [-n, 0, n]) for (const b of [-n, 0, n]) { const G = L.w.createRadialGradient(x + a, y + b, 0, x + a, y + b, q); G.addColorStop(0, 'rgba(236,248,252,.34)'); G.addColorStop(1, 'rgba(236,248,252,0)'); L.w.fillStyle = G; L.w.fillRect(x + a - q, y + b - q, q * 2, q * 2); } }   // embun beku
  L.sy = sy; return L;
}

export function kubu(B, scene) {
  const r = rawak(77), T = B.tinggi, X = 28, W = 31;
  scene.background = new THREE.Color(0x86b4bf); scene.fog = new THREE.Fog(0x8fbcc6, 48, 175);
  B.langit(h => {
    h.gradien([[90, '#0f3448'], [50, '#1f5a70'], [22, '#4a94a4'], [6, '#a4d3d6'], [0, '#d3ecea'], [-90, '#8fb8c0']]);
    for (let i = 0; i < 46; i++) { const a = i / 46 * 150 - 80, el = 46 + Math.sin(i * 0.34) * 7; h.kabur(a, el, 10, '#4dffc4', 0.2, 0.32); h.kabur(a + 3, el + 7, 9, '#58c6ff', 0.13, 0.32); }   // aurora
    for (let i = 0; i < 44; i++) h.kabur(r() * 360, r.antara(6, 26), r.antara(3, 7), r() < 0.5 ? '#e6f5f4' : '#5f9dab', 0.3, 4.5);
    const g = h.g; for (const [c, c2, m, z, y0] of [['#86b2bf', '#dcf0f2', 7, 1, 0], ['#5b8a9b', '#c6e3e8', 5, 2, -1]]) {     // gunung bersalji
      const q = rawak(z * 13), pts = []; let x = 0; while (x < 2048) { const hh = (q.antara(m * 0.5, m * 1.5)) / 180 * 1024; pts.push([x, hh]); x += q.antara(50, 110); }
      const yb = 512 - y0 / 180 * 1024 + 14; g.fillStyle = c; g.beginPath(); g.moveTo(0, yb); pts.forEach(([px, hh], i) => { g.lineTo(px, yb - hh); const n = pts[i + 1]; if (n) g.lineTo((px + n[0]) / 2, yb - Math.min(hh, n[1]) * 0.42); }); g.lineTo(2048, yb - pts[0][1]); g.lineTo(2048, yb); g.fill();
      g.fillStyle = c2; pts.forEach(([px, hh]) => { g.beginPath(); g.moveTo(px, yb - hh); g.lineTo(px + 17, yb - hh * 0.62); g.lineTo(px + 6, yb - hh * 0.7); g.lineTo(px - 3, yb - hh * 0.56); g.lineTo(px - 15, yb - hh * 0.66); g.fill(); });
    }
  });
  B.cahaya({ langit: 0xd5f2fa, tanah: 0x6f8a96, hemi: 1.15, suria: 0xeefaff, kuat: 2.8, arah: [-0.7, 1, -0.35] });
  B.jalur('#1fd8c2', '#223440'); B.atlas(T ? 1024 : 512);
  const L = lantaiHeks(T ? 1024 : 512); B.bahanLantai('lantai', L, { metalness: 0.4 }); for (const k of ['map', 'roughnessMap', 'bumpMap']) B.bahan.lantai[k]?.repeat.set(1, L.sy > 1 ? 1 / L.sy : L.sy);
  B.lantai('lantai', new THREE.PlaneGeometry(66, 66, 12, 12), 0, 9, (x, z) => 1.03 - Math.max(0, Math.max(Math.abs(x), Math.abs(z)) - 22) * 0.02);
  B.decal(2048, 34, g => {
    const bul = (R, t, c) => { g.strokeStyle = c; g.lineWidth = t; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke(); }, heks = (R, a0 = 0) => { g.beginPath(); for (let a = 0; a < 6; a++) g.lineTo(Math.cos(a * TAU / 6 + a0) * R, Math.sin(a * TAU / 6 + a0) * R); g.closePath(); };
    g.fillStyle = 'rgba(38,56,70,.88)'; heks(8.6); g.fill(); g.strokeStyle = '#d9f3f6'; g.lineWidth = 0.28; heks(8.6); g.stroke(); g.strokeStyle = '#1fd8c2'; g.lineWidth = 0.16; heks(7.9); g.stroke();
    g.fillStyle = '#7f97a6'; heks(6.6); g.fill(); g.fillStyle = 'rgba(38,56,70,.9)'; heks(4.2, TAU / 12); g.fill(); g.strokeStyle = '#1fd8c2'; g.lineWidth = 0.22; heks(3.6, TAU / 12); g.stroke();
    g.fillStyle = '#e8f8fa'; g.beginPath(); g.moveTo(0, -2.5); g.lineTo(2, -1.6); g.lineTo(1.7, 0.9); g.lineTo(0, 2.6); g.lineTo(-1.7, 0.9); g.lineTo(-2, -1.6); g.fill(); g.fillStyle = '#263846'; g.font = `2.3px ${FON}`; g.fillText('M', 0, -0.1);
    for (let i = 0; i < 6; i++) { g.save(); g.rotate(i * TAU / 6 + TAU / 12); g.fillStyle = '#e8f8fa'; g.font = `1.2px ${FON}`; g.fillText(['+', '×', '−', '÷', '=', '×'][i], 0, -6.95 * 0.9 + 1); g.restore(); }
    for (let q = 0; q < 4; q++) { g.save(); g.rotate(q * TAU / 4); g.fillStyle = 'rgba(217,243,246,.85)'; for (const s of [-1, 1]) g.fillRect(s * 2.4 - 0.12, 9.2, 0.24, 7.6); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(31,216,194,.9)'; g.beginPath(); const y = 10.2 + i * 1.7; g.moveTo(-0.9, y + 0.8); g.lineTo(0, y); g.lineTo(0.9, y + 0.8); g.lineTo(0.9, y + 1.15); g.lineTo(0, y + 0.35); g.lineTo(-0.9, y + 1.15); g.fill(); } g.restore(); }
    bul(16.7, 0.14, 'rgba(217,243,246,.6)');
  });
  for (const s of [-1, 1]) for (const q of [0, 1]) B.t('nyala', new THREE.PlaneGeometry(q ? 0.16 : 50, q ? 50 : 0.16), { x: q ? s * 25 : 0, z: q ? 0 : s * 25, y: 0.012, rx: -Math.PI / 2, w: TEAL, kuat: 1.4, bayang: false });

  // Tembok bertingkat dengan gerigi
  const gerigi = [], tiangT = [], Ht = 9.5;
  const L2 = new Lapis(512); { const q = rawak(8); L2.isi('#5d7280', 0.8, 0.1); for (let j = 0; j < 4; j++) for (let i = -1; i < 3; i++) { const x = (i + (j % 2) * 0.5) * 512 / 2.0, y = j * 128, w = 256, ii = ((i + 2) % 2), f = rawak(ii * 5 + j * 3)() * 0.16 + 0.92; L2.kotak(x + 4, y + 4, w - 8, 120, cerah('#a3b7c3', f), 0.6, 0.6); L2.kotak(x + 4, y + 4, w - 8, 5, 'rgba(255,255,255,.55)', null, 0.8); L2.kotak(x + 4, y + 118, w - 8, 6, 'rgba(20,40,52,.35)'); if (q() < 0.35) L2.garis([[x + 26, y + 26], [x + w - 26, y + 26], [x + w - 26, y + 100], [x + 26, y + 100]], 3, 'rgba(20,40,52,.3)', 0.7, 0.45, true); } }
  B.bahanLantai('tembok', L2, { metalness: 0.1 });
  for (let q = 0; q < 4; q++) {
    const c = Math.cos(q * Math.PI / 2), s = Math.sin(q * Math.PI / 2), ry = q * Math.PI / 2, P = (u, d) => ({ x: u * c - d * s, z: -u * s - d * c, ry });
    const kt = (mat, sz, u, d, y, w, o = {}) => { const p = P(u, d); B.k(mat, sz, p.x, y, p.z, w, { ry, bayang: false, ...o }); };
    const bahagi = q === 0 ? [[-19.5, 25], [19.5, 25]] : [[0, 64]];
    for (const [u, w] of bahagi) {
      kt('tembok', [w, Ht, 3.4], u, W + 1.5, 0, [0xb4c6cf, 0xffffff], { m: 6 }); kt('cat', [w, 1.1, 0.7], u, W - 0.4, 0, GELAP, { r: 0.2 }); kt('nyala', [w, 0.14, 0.1], u, W - 0.78, 0.75, TEAL, { kuat: 1.5 });
      kt('cat', [w, 0.7, 4.2], u, W + 1.4, Ht - 0.35, BATU2, { r: 0.15 }); kt('nyala', [w, 0.16, 0.1], u, W - 0.24, Ht - 0.9, TEAL, { kuat: 1.4 });
      for (let i = 0; i < w / 3.05 - 0.5; i++) gerigi.push({ ...P(u - w / 2 + 1.6 + i * 3.05, W - 0.2), y: Ht + 0.3 });
      for (let v = -w / 2 + 3.5; v < w / 2; v += 8.2) tiangT.push(P(u + v, W - 0.3));
    }
  }
  B.inst('cat', B.gabung(() => { B.t('cat', new THREE.RoundedBoxGeometry(1.8, 1.7, 0.9, 1, 0.12), { y: 0.8, w: [BATU, BATU2] }); B.k('cat', [1.9, 0.22, 1], 0, 1.6, 0, SALJI, { r: 0.09 }); }), gerigi);
  B.inst('cat', B.gabung(() => { B.k('cat', [1.5, Ht - 0.6, 1], 0, 0, 0, [0x3a4e5c, 0x6f8898], { r: 0.2 }); B.k('cat', [0.9, 3.6, 0.2], 0, 3.6, 0.5, GELAP, { r: 0.08 }); }), tiangT);
  B.inst('nyala', B.gabung(() => { B.k('nyala', [0.34, 3, 0.1], 0, 3.9, 0.64, TEAL, { kuat: 1.6 }); }), tiangT);

  // Pintu tenaga
  for (const s of [-1, 1]) { B.k('cat', [3.6, 14, 5.4], s * 8.6, 0, -W - 1.2, [0x44596a, 0x9db3c0], { r: 0.45, bayang: false }); B.k('cat', [4.2, 1, 6], s * 8.6, 13.6, -W - 1.2, BATU2, { r: 0.25, bayang: false }); B.k('nyala', [0.3, 9.5, 0.12], s * 8.6, 2, -W + 1.55, TEAL, { kuat: 1.7 }); B.s('cat', [0.1, 1.7, 3.4], s * 8.6, 14.6, -W - 1.2, 0x2f8f92, { n: 4, ry: Math.PI / 4, bayang: false }); }
  B.k('cat', [15, 2.8, 4.4], 0, 10.2, -W - 1.2, [0x55707f, 0xa9bec9], { r: 0.4, bayang: false }); B.k('cat', [13.8, 0.7, 1], 0, 0, -W, GELAP, { r: 0.1, bayang: false });
  const tnd = B.tanda(1000, 160, (g, w, h) => { g.fillStyle = '#132531'; g.fillRect(0, 0, w, h); g.fillStyle = '#7ffbe9'; g.font = `94px ${FON}`; g.fillText('KUBU SIBER', w / 2, h / 2 + 5); g.fillStyle = '#1fe0c8'; g.fillRect(30, 20, 26, h - 40); g.fillRect(w - 56, 20, 26, h - 40); });
  B.papan(tnd, 11.5, 1.84, { y: 11.6, z: -W + 1.05 });
  const pj = B.tanda(512, 384, (g, w, h) => { const G = g.createLinearGradient(0, 0, 0, h); G.addColorStop(0, '#0a5a5c'); G.addColorStop(0.5, '#0fa79a'); G.addColorStop(1, '#5ff5df'); g.fillStyle = G; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8fff4'; g.lineWidth = 4; for (let i = 0; i < 7; i++) { g.globalAlpha = 1 - i * 0.12; g.beginPath(); g.ellipse(w / 2, h / 2, 34 + i * 34, 26 + i * 27, 0, 0, TAU); g.stroke(); } g.globalAlpha = 1; });
  const pintu = B.alih(() => { B.papan(pj, 13.8, 9.8, { holo: true, y: 5.3, z: -W - 0.4, kuat: 0.6 }); }); B.anim.push((dt, t) => { pintu.position.z = 0; B.bahan.holoTanda.color.setScalar(0.85 + Math.sin(t * 2.2) * 0.2); });
  B.t('nyala', new THREE.PlaneGeometry(14, 10), { y: 5.2, z: -W - 2.4, w: [0x1a8f8c, 0x0c3a46], bayang: false });

  // Menara penjuru dengan lampu sorot
  const sorot = [];
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const x = a * (W + 1.6), z = b * (W + 1.6), o = { n: 16, bayang: false };
    B.s('tembok', [4.2, 5, 17], x, 0, z, [0xa7bac5, 0xffffff], { ...o, m: 6 }); B.s('cat', [5.4, 4.3, 1.8], x, 17, z, [BATU, BATU2], o); B.s('nyala', [4.36, 4.36, 0.3], x, 16.4, z, TEAL, { ...o, kuat: 1.5 });
    for (let i = 0; i < 10; i++) { const q = i * TAU / 10; B.k('cat', [1.6, 1.5, 0.8], x + Math.sin(q) * 4.9, 18.8, z + Math.cos(q) * 4.9, BATU2, { ry: q, r: 0.1, bayang: false }); }
    B.s('cat', [1.7, 2, 3.2], x, 18.8, z, GELAP, { ...o, n: 10 }); B.s('cat', [0.1, 4.3, 5], x, 24.6, z, [0x3aa3a5, 0x1c5f6c], { ...o, n: 8 }); B.s('cat', [4.3, 4.1, 0.5], x, 24.2, z, SALJI, { ...o, n: 8 }); for (let i = 0; i < 4; i++) { const q = i * TAU / 4 + 0.78; B.s('cat', [0.2, 0.2, 5.6], x + Math.sin(q) * 3.3, 18.8, z + Math.cos(q) * 3.3, BESI, { n: 6, bayang: false }); }
    B.s('cat', [0.06, 0.12, 5], x, 29.4, z, GELAP, { n: 5, bayang: false });
    const g = B.alih(() => { B.s('logam', [1, 0.75, 1.5], 0, 0, 0, 0xc7d6de, { n: 14, rx: Math.PI / 2, bayang: false }); B.t('nyala', new THREE.CircleGeometry(0.88, 16), { z: 0.78, w: 0xffffff, kuat: 1.8 }); B.t('holo', new THREE.CylinderGeometry(4.6, 0.8, 44, 20, 1, true).translate(0, 22, 0), { z: 0.7, rx: Math.PI / 2, w: [0x8fd8e0, 0x000000], kuat: 0.2 }); });
    g.position.set(x, 22.4, z); g.rotation.order = 'YXZ'; sorot.push([g, Math.atan2(-x, -z)]);
  }
  B.anim.push((dt, t) => sorot.forEach(([g, y], i) => { g.rotation.y = y + Math.sin(t * 0.42 + i * 1.9) * 0.75; g.rotation.x = 0.36 + Math.sin(t * 0.3 + i) * 0.12; }));

  // Turet atas tembok
  const turet = [];
  for (const [x, z] of [[-17, -W - 1], [17, -W - 1], [-W - 1, -9], [W + 1, -9], [-W - 1, 12], [W + 1, 12], [0, W + 1]]) {
    B.s('cat', [1.6, 1.9, 1.1], x, Ht + 0.3, z, GELAP, { n: 12, bayang: false });
    const g = B.alih(() => { B.t('cat', new THREE.RoundedBoxGeometry(2.6, 1.7, 2.8, 2, 0.5), { y: 0.9, w: [0x5b7484, 0xd3e2e8], bayang: false }); for (const s of [-1, 1]) { B.s('cat', [0.26, 0.32, 3.2], s * 0.75, 1, 2.4, BESI, { n: 9, rx: Math.PI / 2, bayang: false }); B.s('nyala', [0.34, 0.34, 0.2], s * 0.75, 1, 3.9, TEAL, { n: 9, rx: Math.PI / 2, kuat: 1.6 }); } B.k('nyala', [1.3, 0.24, 0.1], 0, 1.3, 1.41, TEAL, { kuat: 1.6 }); });
    g.position.set(x, Ht + 1.4, z); turet.push([g, Math.atan2(-x, -z)]);
  }
  const bz = { x: 0, z: 0 };
  B.anim.push((dt, t, p) => { if (p) { bz.x = p.x; bz.z = p.z; } turet.forEach(([g], i) => { const y = Math.atan2(bz.x - g.position.x, bz.z - g.position.z) + Math.sin(t * 0.7 + i) * 0.25; g.rotation.y = y; }); });

  // Istana utama di belakang pintu
  const zI = -72; const menara = (x, z, a, b, h, puncak) => { B.s('tembok', [a, b, h], x, 0, z, [0x8fa7b4, 0xe6f0f4], { n: 10, m: 7, bayang: false }); B.s('cat', [a * 1.25, a, 1.6], x, h, z, BATU2, { n: 10, bayang: false }); B.s('cat', [0.1, a * 1.2, puncak], x, h + 1.6, z, [0x3fb0b0, 0x175766], { n: 8, bayang: false }); B.s('nyala', [a * 1.03, a * 1.03, 0.5], x, h * 0.8, z, TEAL, { n: 10, kuat: 1.4 }); for (let i = 0; i < 3; i++) B.k('nyala', [0.7, 2.2, 0.2], x + (i - 1) * a * 0.5, h * 0.55, z + a * (i === 1 ? 1.03 : 0.93), 0xd8fff8, { ry: (i - 1) * 0.5, kuat: 1.2 }); };
  menara(0, zI - 6, 6.5, 8, 44, 18); menara(-13, zI, 4.5, 5.6, 31, 12); menara(13, zI, 4.5, 5.6, 31, 12); menara(-26, zI - 4, 4, 5, 22, 9); menara(26, zI - 4, 4, 5, 22, 9); B.k('tembok', [54, 17, 10], 0, 0, zI, [0x8fa7b4, 0xe6f0f4], { m: 7, bayang: false }); B.k('cat', [55, 1, 11], 0, 17, zI, SALJI, { r: 0.3, bayang: false });
  menara(-60, 10, 5, 6.5, 26, 11); menara(64, -14, 5, 6.5, 30, 12); menara(40, 62, 5, 6.5, 26, 11); menara(-34, 66, 5, 6.5, 30, 12);
  // Gunung ais geometri di luar tembok
  for (let i = 0; i < (T ? 16 : 9); i++) { const a = i / (T ? 16 : 9) * TAU + 0.25, d = r.antara(88, 118), h = r.antara(22, 44); B.t('cat', new THREE.ConeGeometry(h * 0.8, h, 6, 1), { x: Math.sin(a) * d, y: h / 2 - 3, z: Math.cos(a) * d, ry: r() * 3, w: [0x6f9fb0, 0xffffff], bayang: false }); }
  B.t('cat', new THREE.RingGeometry(33, 170, 40, 1), { y: -0.6, rx: -Math.PI / 2, w: 0xcfe6ec, bayang: false });

  // Dalam halaman
  const pel = (x, z, w, d, h) => { B.k('tembok', [w, h - 0.1, d], x, 0, z, [0xa9bcc8, 0xffffff], { m: 5, r: 0.14 }); B.k('cat', [w + 0.16, 0.26, d + 0.16], x, h - 0.28, z, GELAP, { r: 0.09 }); B.k('cat', [w - 0.1, 0.12, d - 0.1], x, h - 0.12, z, 0xd4e5eb, { r: 0.05 }); B.k('lantai', [w - 0.8, 0.02, d - 0.8], x, h - 0.012, z, 0xffffff, { m: 9, bayang: false }); for (const s of [-1, 1]) { B.k('nyala', [w * 0.6, 0.12, 0.05], x, 0.4, z + s * (d / 2 + 0.01), TEAL, { kuat: 1.6 }); B.k('nyala', [0.05, 0.12, d * 0.6], x + s * (w / 2 + 0.01), 0.4, z, TEAL, { kuat: 1.6 }); } B.pepejal(x, z, w, d, h); };
  for (const s of [-1, 1]) { pel(s * 18, -5, 5, 9, 1.5); pel(s * 14.6, -5, 1.8, 4, 0.75); pel(s * 16, 13, 6, 3, 1.2); }
  pel(0, -20, 9, 3.6, 1.5); pel(0, -17.2, 4, 2, 0.75);
  for (const [x, z] of [[-11.5, -14], [11.5, -14], [-22, 6], [22, 6]]) {   // obelisk
    B.s('cat', [1.25, 1.5, 0.7], x, 0, z, GELAP, { n: 6 }); B.s('cat', [0.75, 1.05, 4], x, 0.7, z, [BATU, 0xd6e6ec], { n: 6 }); B.s('nyala', [0.86, 0.9, 0.24], x, 2.9, z, TEAL, { n: 6, kuat: 1.6 }); B.s('cat', [0.95, 0.75, 0.4], x, 4.7, z, BESI, { n: 6 }); B.t('cat', new THREE.OctahedronGeometry(0.7), { x, y: 6, z, sy: 1.5, w: [0x35bfc6, 0xd8ffff] }); B.tiang(x, z, 1.4, 5);
  }
  const ais = (x, z, s) => { for (const [a, b, h, q, rz] of [[0, 0, 3, 0.75, 0.05], [0.8, 0.3, 2, 0.5, -0.35], [-0.75, 0.2, 1.7, 0.5, 0.38], [0.1, -0.7, 1.5, 0.45, 0.15]]) B.t('cat', new THREE.CylinderGeometry(0.06, q, h, 6).translate(0, h / 2, 0), { x: x + a * s, z: z + b * s, y: -0.1, s, rz, w: [0x4fa9bd, 0xe9ffff] }); B.tiang(x, z, 1.2 * s, 2.6 * s); };
  ais(-25.5, -25.5, 1.2); ais(25.5, -25.5, 1.2); ais(-25.8, 25.8, 1.2); ais(25.8, 25.8, 1.2); ais(-9.5, 21, 0.75); ais(9.5, 21, 0.75);
  const tim = (x, z, sx, sz) => B.t('cat', new THREE.SphereGeometry(1, 12, 4, 0, TAU, 0, Math.PI / 2), { x, z, y: -0.05, sx, sz, sy: 0.35, w: SALJI, bayang: false });
  for (const [x, z, a, b] of [[-27, -14, 2, 4], [27, -16, 2, 4], [-27, 14, 2, 5], [27, 15, 2, 4.4], [-14, 28, 5, 1.6], [13, 28, 4.6, 1.6], [-16, -28.4, 4, 1.4], [17, -28.4, 4, 1.4]]) tim(x, z, a, b);
  dindingTenaga(B, new THREE.CylinderGeometry(40.24, 40.24, 3, 4, 4, true).rotateY(Math.PI / 4).translate(0, 1.5, 0), 0x1fd8c2, { rx: 48, ry: 0.8, kuat: 0.3 });
  // Panji
  const pnj = B.tanda(200, 460, (g, w, h) => { g.fillStyle = '#17697a'; g.fillRect(0, 0, w, h); g.fillStyle = '#dff7f7'; g.fillRect(10, 0, 8, h); g.fillRect(w - 18, 0, 8, h); g.beginPath(); g.moveTo(w / 2, 90); g.lineTo(w - 46, 130); g.lineTo(w - 54, 230); g.lineTo(w / 2, 300); g.lineTo(54, 230); g.lineTo(46, 130); g.fill(); g.fillStyle = '#17697a'; g.font = `110px ${FON}`; g.fillText('M', w / 2, 192); });
  for (const s of [-1, 1]) for (const u of [-14, 0, 14]) B.papan(pnj, 2.6, 6, { x: s * (W - 0.86), y: 5.6, z: u + (u ? 0 : 1), ry: -s * Math.PI / 2 }); for (const s of [-1, 1]) B.papan(pnj, 2.6, 6, { x: s * 13.6, y: 5.6, z: -W + 0.86 });
  B.zarah(T ? 420 : 180, { luas: 60, tinggi: 18, saiz: 0.14, jatuh: -1.5, angin: 0.8, alfa: 0.95 });

  return B.siap('kubu', {
    batas: { jenis: 'kotak', x: X, z: X }, mula: { x: 0, z: 19, yaw: Math.PI },
    titikMusuh: [{ x: 0, z: -12.5 }, { x: -8, z: -9 }, { x: 8, z: -9 }, { x: -24, z: -14 }, { x: 24, z: -14 }, { x: -14, z: 4 }, { x: 14, z: 4 }],
    titikKristal: [{ x: -18, z: -5, y: 1.5 }, { x: 18, z: -5, y: 1.5 }, { x: 0, z: -20, y: 1.5 }, { x: -16, z: 13, y: 1.2 }, { x: 16, z: 13, y: 1.2 }, { x: -8, z: 8 }, { x: 8, z: 8 }, { x: -15, z: -21 }, { x: 15, z: -21 }, { x: 0, z: 2 }, { x: 0, z: 25 }],
  });
}
