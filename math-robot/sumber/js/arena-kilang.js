// Robot Factory: dalam dewan kilang, relau leburan, tali sawat bahagian robot.
import * as THREE from '../lib/three.js';
import { rawak, letak, panelLogam, kanvas, FON, TAU } from './arena-asas.js';

const JINGGA = 0xff8a1f, KUNING = 0xffbe1a, BESI = 0x5b5f68, GELAP = 0x2c2e36, KRIM = 0xe9dcc6, API = 0xff6a14, TEAL = 0x2f8f8a;

export function kilang(B, scene) {
  const r = rawak(41), T = B.tinggi, X = 30, Z = 26, WX = 42, WZ = 38, H = 24;
  scene.background = new THREE.Color(0x8a5a38); scene.fog = new THREE.Fog(0xa06a3e, 50, 150);
  B.cahaya({ langit: 0xffe2bd, tanah: 0x9a6a48, hemi: 1.2, suria: 0xffdba6, kuat: 3, arah: [-0.55, 1, 0.35], luas: 23 });
  const pR = new THREE.PointLight(0xff7420, 900, 55, 1.6); pR.position.set(0, 7, -30); B.g.add(pR);
  B.jalur('#ffbe1a', '#23242a'); B.atlas(T ? 1024 : 512);

  const L = panelLogam(T ? 1024 : 512, { dasar: '#77767a', beza: 0.06, jahit: '#3a3734', petak: 3, gril: 0.16, aksen: '#ff8a1f', benih: 17, licin: 0.42 });
  { const k = L.n / 1024, n = L.n; for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { if (((x / 32 * 3 | 0) + (y / 32 * 3 | 0)) % 2) continue; const cx = (x + 0.5) * n / 32, cy = (y + 0.5) * n / 32, a = (x + y) % 2 ? 0.8 : -0.8, dx = Math.cos(a) * 9 * k, dy = Math.sin(a) * 9 * k; L.garis([[cx - dx, cy - dy + k * 2], [cx + dx, cy + dy + k * 2]], 5 * k, 'rgba(0,0,0,.28)'); L.garis([[cx - dx, cy - dy], [cx + dx, cy + dy]], 4 * k, 'rgba(255,250,240,.38)', 0.3, 0.8); } }   // plat corak berlian
  B.bahanLantai('lantai', L, { metalness: 0.45 });
  B.lantai('lantai', new THREE.PlaneGeometry(WX * 2, WZ * 2, 14, 12), 0, 9, (x, z) => 1.04 - Math.max(0, Math.hypot(x, z) - 20) * 0.006);
  B.decal(2048, 40, g => {
    g.strokeStyle = '#ffbe1a'; g.lineWidth = 0.28; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 11.5, -20); g.lineTo(s * 11.5, 20); g.stroke(); }
    g.setLineDash([1.4, 0.9]); g.lineWidth = 0.16; g.strokeStyle = 'rgba(255,245,225,.85)'; g.beginPath(); g.moveTo(0, -19); g.lineTo(0, -8); g.moveTo(0, 8); g.lineTo(0, 19); g.stroke(); g.setLineDash([]);
    g.strokeStyle = 'rgba(255,245,225,.9)'; g.lineWidth = 0.35; g.beginPath(); g.arc(0, 0, 7, 0, TAU); g.stroke();
    g.fillStyle = 'rgba(255,245,225,.92)'; g.font = `2.1px ${FON}`; g.fillText('ZON', 0, -1.5); g.font = `4px ${FON}`; g.fillText('03', 0, 1.7);
    for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * TAU / 12); g.fillStyle = i % 3 ? 'rgba(255,245,225,.8)' : '#ff7a14'; g.beginPath(); g.moveTo(-0.5, -6.2); g.lineTo(0.5, -6.2); g.lineTo(0, -5.3); g.fill(); g.restore(); }
    for (const s of [-1, 1]) for (const z of [-13, 13]) { g.save(); g.translate(s * 5.6, z); g.strokeStyle = '#ff7a14'; g.lineWidth = 0.2; g.strokeRect(-2.6, -2.2, 5.2, 4.4); g.fillStyle = '#ff7a14'; g.font = `1.6px ${FON}`; g.fillText(s * z > 0 ? '×2' : '+5', 0, 0.1); g.restore(); }
  });
  for (const s of [-1, 1]) { B.t('nyala', new THREE.PlaneGeometry(0.14, 50), { x: s * 11.95, y: 0.012, rx: -Math.PI / 2, w: JINGGA, kuat: 1.7, bayang: false }); B.t('jalur', new THREE.PlaneGeometry(1.1, 52), { x: s * 28.7, y: 0.014, rx: -Math.PI / 2, m: 1.4, bayang: false }); }

  // Dinding, siling & tingkap
  const din = panelLogam(512, { dasar: '#a9773f', beza: 0.08, jahit: '#4a3018', petak: 4, gril: 0.05, benih: 4, licin: 0.6 });
  B.bahanLantai('dinding', din, { metalness: 0.2 });
  for (let q = 0; q < 4; q++) {
    const d = q % 2 ? WX : WZ, lebar = (q % 2 ? WZ : WX) * 2, c = Math.cos(q * Math.PI / 2), s = Math.sin(q * Math.PI / 2), ry = q * Math.PI / 2, P = (u, dd) => ({ x: u * c - dd * s, z: -u * s - dd * c, ry });
    B.t('dinding', new THREE.PlaneGeometry(lebar, H), { ...P(0, d), y: H / 2, m: 9, w: [0x9a8874, 0xffffff], bayang: false });
    let o = P(0, d - 0.3); B.k('cat', [lebar, 1.6, 0.6], o.x, 0, o.z, GELAP, { ry, bayang: false }); B.k('jalur', [lebar, 0.6, 0.66], o.x, 1.6, o.z, 0xffffff, { ry, m: 1.3, bayang: false });
    for (let u = -lebar / 2 + 4; u < lebar / 2; u += 9.6) {
      o = P(u, d - 0.7); B.k('cat', [1.3, H, 1.3], o.x, 0, o.z, [0x5a3a24, 0xb8703a], { ry, r: 0.18, bayang: false });
      if (q !== 0) { o = P(u + 4.8, d - 0.06); B.k('cat', [6.6, 7, 0.2], o.x, 12.5, o.z, GELAP, { ry, bayang: false }); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const w = P(u + 4.8 + (i - 1) * 2.05, d - 0.2); B.k('nyala', [1.8, 3, 0.1], w.x, 12.9 + j * 3.2, w.z, [0xffa94a, 0xffe7b4], { ry, kuat: 1.15 }); } }
    }
    for (const [y, rr, w] of [[9.6, 0.42, 0xd06a26], [10.7, 0.28, TEAL], [8.7, 0.2, 0xe8c24a]]) { if (q === 0) continue; const a = P(-lebar / 2, d - 1.7), b = P(lebar / 2, d - 1.7), len = lebar; B.t('logam', new THREE.CylinderGeometry(rr, rr, len, 10, 1, true), { x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, y, ry, rz: Math.PI / 2, w, bayang: false }); }
  }
  B.t('cat', new THREE.PlaneGeometry(WX * 2, WZ * 2), { y: H, rx: Math.PI / 2, w: 0x5a3b28, bayang: false });
  for (let i = -3; i <= 3; i++) { const z = i * 11; for (const y of [H - 0.6, H - 3.2]) B.k('cat', [WX * 2, 0.45, 0.5], 0, y, z, 0x8a5433, { bayang: false }); for (let u = -40; u < 40; u += 5) B.k('cat', [0.3, 4, 0.3], u + 2.5, H - 1.9, z, 0x8a5433, { rz: (u / 5) % 2 ? 0.8 : -0.8, bayang: false }); }
  for (let i = -1; i <= 1; i++) for (const s of [-1, 1]) { B.k('nyala', [10, 0.2, 1], s * 18, H - 4.1, i * 14, 0xffe2ad, { kuat: 1.5 }); B.k('cat', [10.6, 0.4, 1.5], s * 18, H - 3.9, i * 14, GELAP, { r: 0.1, bayang: false }); }

  // Relau besar di dinding hadapan
  const zR = -WZ + 2;
  const lv = kanvas(256); { const g = lv[1]; g.fillStyle = '#ff7a12'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 90; i++) { const x = r() * 256, y = r() * 256, R = r.antara(10, 34), c = r.pilih(['#ffd23a', '#fff0a0', '#ff4a08', '#d92b04']); for (const a of [-256, 0, 256]) for (const b of [-256, 0, 256]) { const G = g.createRadialGradient(x + a, y + b, 0, x + a, y + b, R); G.addColorStop(0, c); G.addColorStop(1, c + '00'); g.fillStyle = G; g.fillRect(x + a - R, y + b - R, R * 2, R * 2); } } }
  const tL = B.tekstur(lv[0]); B.bahan.lava = B.simpan(new THREE.MeshBasicMaterial({ map: tL, vertexColors: true })); B.anim.push((dt, t) => { tL.offset.set(Math.sin(t * 0.2) * 0.1, (t * 0.22) % 1); });
  const relau = (x, s) => {
    B.s('cat', [7.2, 8.2, 15], x, 0, zR - 1, [0x4a3a36, 0x8f5d40], { sx: s, sz: s * 0.7, n: 28, bayang: false }); B.s('cat', [3.6, 7.2, 5], x, 15, zR - 1, [0x8f5d40, 0x5a4038], { sx: s, sz: s * 0.7, n: 28, bayang: false });
    for (const y of [1.5, 9.2, 14.5]) B.s('logam', [8.15 - y * 0.055, 8.25 - y * 0.055, 0.9], x, y, zR - 1, 0xc97a34, { sx: s, sz: s * 0.7, n: 28, bayang: false });
    const zf = zR - 1 + 5.35 * s;
    B.donat('cat', 3.3 * s, 0.75 * s, x, 5.2, zf, 0x33292c, { n: 28, bayang: false }); B.t('lava', new THREE.CircleGeometry(3.3 * s, 28), { x, y: 5.2, z: zf + 0.05, kuat: 1.5, m: 5, bayang: false });
    for (let i = -2; i <= 2; i++) B.k('cat', [0.28, 6.4 * s, 0.3], x + i * 1.15 * s, 5.2 - 3.2 * s, zf + 0.35, 0x241d20, { bayang: false });
  };
  relau(0, 1.12); relau(-24, 0.8); relau(24, 0.8);
  // Saluran leburan jatuh ke kolam
  for (const s of [-1, 1]) { const x = s * 12; B.k('cat', [2.6, 0.9, 6], x, 11, zR + 2.4, 0x3d3335, { r: 0.2, bayang: false }); B.t('lava', new THREE.PlaneGeometry(1.5, 10.4), { x, y: 6, z: zR + 5.3, m: 3, kuat: 1.6, bayang: false }); B.k('cat', [7, 1.5, 4.4], x, 0, zR + 5.4, 0x443a3c, { r: 0.3, bayang: false }); B.t('lava', new THREE.PlaneGeometry(6, 3.5), { x, y: 1.52, z: zR + 5.4, rx: -Math.PI / 2, m: 4, kuat: 1.4, bayang: false }); }
  const nama = B.tanda(1000, 180, (g, w, h) => { g.fillStyle = '#26272d'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffbe1a'; g.lineWidth = 9; g.strokeRect(14, 14, w - 28, h - 28); g.fillStyle = '#ffbe1a'; g.font = `98px ${FON}`; g.fillText('KILANG ROBOT', w / 2, h / 2 + 6); });
  B.k('cat', [17, 3.4, 0.5], 0, 15.6, zR + 6.2, GELAP, { r: 0.15, bayang: false }); B.papan(nama, 16.4, 2.95, { y: 17.3, z: zR + 6.5 });
  for (const s of [-1, 1]) B.s('logam', [0.14, 0.14, 6], s * 7, 18, zR + 6.2, 0x7a6a5a, { n: 6, bayang: false });
  const pS = [['5 × 4 = 20', '#ff8a1f'], ['AWAS PANAS', '#ffe08a'], ['20 ÷ 5 = 4', '#7ff0e0'], ['SYIF PAGI', '#ff8a1f']].map(([t, c]) => B.tanda(480, 200, (g, w, h) => { g.fillStyle = '#1c1512'; g.fillRect(0, 0, w, h); g.fillStyle = c; g.font = `74px ${FON}`; g.fillText(t, w / 2, h / 2 + 4); g.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); }));
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const z = i ? 12 : -10; B.k('cat', [0.4, 4, 9], s * (WX - 2.4), 4.2, z, GELAP, { r: 0.15, bayang: false }); B.papan(pS[(i + (s > 0 ? 2 : 0)) % 4], 8.4, 3.5, { x: s * (WX - 2.65), y: 6.2, z, ry: -s * Math.PI / 2 }); }

  // Tali sawat kiri kanan membawa bahagian robot
  const bc = kanvas(64); bc[1].fillStyle = '#34363d'; bc[1].fillRect(0, 0, 64, 64); bc[1].fillStyle = '#4c4f58'; bc[1].fillRect(0, 0, 64, 10); bc[1].fillStyle = '#23252a'; bc[1].fillRect(0, 10, 64, 6);
  const tB = B.tekstur(bc[0]); B.bahan.sawat = B.simpan(new THREE.MeshStandardMaterial({ map: tB, vertexColors: true, roughness: 0.8 }));
  const LS = 60, V = 1.6;
  for (const s of [-1, 1]) {
    const x = s * 33.4;
    B.k('cat', [4.2, 1.2, LS], x, 0, 0, [0x3a3c45, 0x5d606b], { r: 0.2, bayang: false }); B.t('sawat', new THREE.PlaneGeometry(3.4, LS), { x, y: 1.36, rx: -Math.PI / 2, m: 1, bayang: false });
    for (const q of [-1, 1]) { B.k('cat', [0.42, 0.5, LS], x + q * 1.95, 1.05, 0, KUNING, { r: 0.12, bayang: false }); B.k('nyala', [0.06, 0.12, LS], x + q * 2.17, 0.75, 0, JINGGA, { kuat: 1.6 }); }
  }
  B.anim.push((dt, t) => { tB.offset.y = (t * V) % 1; });
  const M = 0xdfe3ea, bhg = [
    B.gabung(() => { B.t('cat', new THREE.RoundedBoxGeometry(1.5, 1.2, 1.3, 2, 0.35), { y: 0.65, w: [0xc3c9d4, 0xffffff] }); B.k('cat', [1.1, 0.4, 0.2], 0, 0.5, 0.6, 0x15181f, { r: 0.08 }); for (const s of [-1, 1]) { B.bola('cat', 0.13, s * 0.27, 0.72, 0.68, KUNING, { n: 8, nh: 5 }); B.s('cat', [0.25, 0.25, 0.2], s * 0.8, 0.65, 0, JINGGA, { n: 10, rz: Math.PI / 2 }); } B.s('cat', [0.05, 0.05, 0.5], 0, 1.2, 0, BESI, { n: 5 }); }),
    B.gabung(() => { B.t('cat', new THREE.RoundedBoxGeometry(2, 1.7, 1.3, 2, 0.4), { y: 0.88, w: [0x9aa2b0, 0xf6f8fb] }); B.s('cat', [0.4, 0.4, 0.2], 0, 1, 0.65, JINGGA, { n: 14, rx: Math.PI / 2 }); B.k('cat', [1.3, 0.3, 1.34], 0, 0.15, 0, 0x2a2d35, { r: 0.08 }); for (const s of [-1, 1]) B.bola('cat', 0.36, s * 1.05, 1.3, 0, 0x2a2d35, { n: 10, nh: 7 }); }),
    B.gabung(() => { for (const s of [-1, 1]) { B.bola('cat', 0.36, s * 0.5, 0.36, -0.9, M, { n: 10, nh: 7 }); B.s('cat', [0.22, 0.25, 1.1], s * 0.5, 0.36, -0.3, BESI, { n: 9, rx: Math.PI / 2 }); B.t('cat', new THREE.RoundedBoxGeometry(0.6, 0.6, 1, 1, 0.18), { x: s * 0.5, y: 0.36, z: 0.6, w: JINGGA }); } }),
  ];
  const bil = 9, brg = bhg.map((g, j) => B.inst('cat', g, Array.from({ length: bil }, () => ({})), { terima: false })), o = {};
  B.anim.push((dt, t) => { for (let j = 0; j < 3; j++) { for (let i = 0; i < bil; i++) { const s = i % 2 ? 1 : -1; o.x = s * 33.4; o.y = 1.38; o.z = (((i * 3 + j) * LS / (bil * 3) * 1.0 + j * 0.8 + t * V) % LS) - LS / 2; o.ry = -s * Math.PI / 2; o.s = 1.05; letak(brg[j], i, o); } brg[j].instanceMatrix.needsUpdate = true; } });
  // Terowong hujung sawat
  for (const s of [-1, 1]) for (const q of [-1, 1]) { B.k('cat', [6, 5, 5], s * 33.4, 0, q * 30, [0x8a4a22, JINGGA], { r: 0.4, bayang: false }); B.k('cat', [3.6, 2.6, 0.2], s * 33.4, 1.2, q * 27.45, 0x15110f, { bayang: false }); B.k('jalur', [5.2, 0.5, 0.2], s * 33.4, 4.1, q * 27.45, 0xffffff, { m: 1.1, bayang: false }); }

  // Lengan robot kimpal
  const lengan = [];
  for (const s of [-1, 1]) for (const z of [-15, 0, 15]) {
    B.s('cat', [1, 1.3, 1.4], s * 37.6, 0, z, GELAP, { n: 14, bayang: false });
    const g = B.alih(k => { B.s('cat', [0.8, 0.95, 0.9], 0, 0, 0, JINGGA, { n: 14, bayang: false }); });
    g.position.set(s * 37.6, 1.4, z); const a = B.alih(() => { B.k('cat', [0.7, 3.9, 0.8], 0, 0, 0, [JINGGA, 0xffb14a], { r: 0.28, bayang: false }); B.s('cat', [0.6, 0.6, 1.1], 0, 3.8, 0, GELAP, { n: 14, rx: Math.PI / 2, bayang: false }); B.k('cat', [3.4, 0.55, 0.6], -s * 1.6, 3.55, 0, KUNING, { r: 0.22, bayang: false }); B.s('cat', [0.22, 0.12, 1.1], -s * 3.2, 2.5, 0, BESI, { n: 9, bayang: false }); B.bola('nyala', 0.2, -s * 3.2, 2.4, 0, 0xbfe9ff, { n: 8, nh: 6, kuat: 2 }); }, g); a.position.y = 0.6; lengan.push([g, a, s]);
  }
  B.anim.push((dt, t) => lengan.forEach(([g, a, s], i) => { g.rotation.y = Math.sin(t * 0.9 + i * 1.9) * 0.5; a.rotation.z = s * (0.08 + Math.sin(t * 1.3 + i * 2.4) * 0.12); }));

  // Omboh penekan di dinding hadapan
  const omboh = [];
  for (const x of [-32, -17.5, 17.5, 32]) { B.k('cat', [3.6, 1.2, 3.4], x, 0, zR + 6.4, GELAP, { r: 0.2, bayang: false }); for (const s of [-1, 1]) B.k('cat', [0.6, 8, 0.8], x + s * 1.9, 0, zR + 6, TEAL, { r: 0.15, bayang: false }); B.k('cat', [5, 1.5, 2.2], x, 7.6, zR + 6, [0x1f6a66, 0x3fb0a8], { r: 0.25, bayang: false }); const g = B.alih(() => { B.s('logam', [0.5, 0.5, 5], 0, 1, 0, 0xd9dde4, { n: 12, bayang: false }); B.k('cat', [2.7, 1.1, 2.2], 0, 0, 0, KUNING, { r: 0.2, bayang: false }); }); g.position.set(x, 2, zR + 6); omboh.push(g); }
  B.anim.push((dt, t) => omboh.forEach((g, i) => { const f = (t * 0.55 + i * 0.27) % 1; g.position.y = 1.3 + 3.1 * (f < 0.12 ? 1 - f / 0.12 : f < 0.3 ? 0 : (f - 0.3) / 0.7); }));

  // Kren gantri
  for (const s of [-1, 1]) B.k('cat', [0.9, 0.9, WZ * 2], s * (WX - 2.6), 15.6, 0, 0xc08a16, { bayang: false });
  const kren = B.alih(() => { for (const z of [-1, 1]) B.k('cat', [WX * 2 - 5, 1.1, 0.6], 0, 16.5, z, KUNING, { bayang: false }); B.k('jalur', [WX * 2 - 6, 0.5, 0.1], 0, 16.8, 1.34, 0xffffff, { m: 1.3, bayang: false }); });
  const troli = B.alih(() => {
    B.k('cat', [3, 1.2, 3.2], 0, 17.4, 0, GELAP, { r: 0.2, bayang: false }); for (const s of [-1, 1]) B.s('cat', [0.06, 0.06, 5], s * 0.5, 12.4, 0, 0x222222, { n: 5, bayang: false }); B.k('cat', [2, 0.6, 0.9], 0, 12, 0, KUNING, { r: 0.2, bayang: false }); B.donat('logam', 0.45, 0.12, 0, 11.6, 0, 0xcccccc, { n: 14, nt: 6, lengkung: 4.6, bayang: false });
    B.t('cat', bhg[1].clone(), { y: 7.6, s: 2, kekal: true, bayang: false }); B.t('cat', bhg[0].clone(), { y: 10.6, s: 1.1, kekal: true, bayang: false });
  }, kren);
  B.anim.push((dt, t) => { kren.position.z = Math.sin(t * 0.13 - 1) * 20 - 8; troli.position.x = Math.sin(t * 0.21 + 0.6) * 22; });

  // Dalam arena: mesin, peti, pelantar
  const pel = (x, z, w, d, h) => { B.k('cat', [w, h - 0.1, d], x, 0, z, [0x4b4e58, 0x868b97], { r: 0.16 }); B.k('jalur', [w + 0.06, 0.24, d + 0.06], x, h - 0.4, z, 0xffffff, { r: 0.06, m: 0.9 }); B.k('lantai', [w - 0.15, 0.1, d - 0.15], x, h - 0.1, z, 0xffffff, { m: 9 }); for (const s of [-1, 1]) B.k('nyala', [0.05, 0.1, d * 0.6], x + s * (w / 2 + 0.01), 0.3, z, JINGGA, { kuat: 1.7 }); for (const s of [-1, 1]) B.k('nyala', [w * 0.6, 0.1, 0.05], x, 0.3, z + s * (d / 2 + 0.01), JINGGA, { kuat: 1.7 }); B.pepejal(x, z, w, d, h); };
  for (const s of [-1, 1]) { pel(s * 18, -6, 5, 11, 1.4); pel(s * 14.6, -6, 1.8, 4, 0.7); }
  pel(0, -19.5, 9, 4, 1.4); pel(0, -16.5, 4, 2, 0.7);
  const peti = (x, z, s, w) => { B.k('cat', [s, s, s], x, 0, z, w, { r: 0.12 }); for (const y of [0.08, s - 0.3]) B.k('cat', [s + 0.08, 0.22, s + 0.08], x, y, z, GELAP, { r: 0.05 }); for (const a of [-1, 1]) for (const b of [-1, 1]) B.k('cat', [0.24, s, 0.24], x + a * (s / 2 - 0.06), 0, z + b * (s / 2 - 0.06), GELAP, { r: 0.05 }); B.pepejal(x, z, s, s, s); };
  peti(-17, 10, 2.2, [0xb55a18, 0xff9a3c]); peti(-19.5, 10.4, 1.5, [0x1f6a66, 0x45b8ae]); peti(17, 10, 2.2, [0x1f6a66, 0x45b8ae]); peti(19.5, 10.4, 1.5, [0xb55a18, 0xff9a3c]); peti(-10.5, 19, 1.5, [0xb99b28, 0xffd95a]); peti(10.5, 19, 1.5, [0xb99b28, 0xffd95a]);
  for (const [x, z] of [[-23.5, -20], [23.5, -20], [-23.5, 20], [23.5, 20]]) {   // tangki
    B.s('logam', [1.5, 1.5, 4.2], x, 0.3, z, [0x9aa0aa, 0xe2e6ec], { n: 20 }); B.bola('logam', 1.5, x, 4.5, z, 0xe2e6ec, { n: 20, nh: 6, sudut: Math.PI / 2, sy: 0.6 }); B.s('cat', [1.62, 1.7, 0.4], x, 0, z, GELAP, { n: 20 }); B.s('cat', [1.54, 1.54, 0.7], x, 2.4, z, JINGGA, { n: 20 }); B.s('nyala', [1.56, 1.56, 0.12], x, 1.6, z, 0xffd06a, { n: 20, kuat: 1.6 }); B.s('cat', [0.3, 0.3, 0.8], x, 5.2, z, GELAP, { n: 8 }); B.tiang(x, z, 1.7, 5.4);
  }
  // Pagar sempadan
  const pagar = []; for (let i = 0; i <= 20; i++) { pagar.push({ x: -30.5 + i * 3.05, z: -26.6 }, { x: -30.5 + i * 3.05, z: 26.6 }); } for (let i = 1; i < 17; i++) pagar.push({ x: -30.5, z: -26.6 + i * 3.13 }, { x: 30.5, z: -26.6 + i * 3.13 });
  B.inst('cat', B.gabung(() => { B.s('cat', [0.11, 0.17, 1.35], 0, 0, 0, KUNING, { n: 7 }); B.bola('cat', 0.16, 0, 1.38, 0, GELAP, { n: 7, nh: 4 }); }), pagar);
  for (const y of [0.6, 1.2]) for (const s of [-1, 1]) { B.k('cat', [61, 0.12, 0.12], 0, y, s * 26.6, KUNING, { bayang: false }); B.k('cat', [0.12, 0.12, 53.2], s * 30.5, y, 0, KUNING, { bayang: false }); }
  // Lampu amaran berputar
  const lam = []; for (const [x, z] of [[-30.5, -26.6], [30.5, -26.6], [-30.5, 26.6], [30.5, 26.6]]) { B.s('cat', [0.3, 0.4, 2.2], x, 0, z, GELAP, { n: 10 }); B.bola('nyala', 0.36, x, 2.3, z, 0xffa21a, { n: 10, nh: 7, kuat: 1.7 }); const g = B.alih(() => { for (const s of [-1, 1]) B.t('holo', new THREE.ConeGeometry(0.9, 4, 12, 1, true), { x: s * 2, rz: s * Math.PI / 2, w: [0x000000, 0x9a5008] }); }); g.position.set(x, 2.35, z); lam.push(g); }
  B.anim.push((dt, t) => lam.forEach((g, i) => { g.rotation.y = t * 2.4 + i; }));
  B.zarah(T ? 130 : 60, { luas: 64, tinggi: 15, warna: 0xffa13a, saiz: 0.13, jatuh: 0.9, tambah: true });

  return B.siap('kilang', {
    batas: { jenis: 'kotak', x: X - 0.2, z: Z }, mula: { x: 0, z: 18, yaw: Math.PI },
    titikMusuh: [{ x: 0, z: -12 }, { x: -9, z: -9 }, { x: 9, z: -9 }, { x: -24, z: 3 }, { x: 24, z: 3 }, { x: -13, z: -20 }, { x: 13, z: -20 }],
    titikKristal: [{ x: -18, z: -6, y: 1.4 }, { x: 18, z: -6, y: 1.4 }, { x: 0, z: -19.5, y: 1.4 }, { x: -8, z: 8 }, { x: 8, z: 8 }, { x: -26, z: -8 }, { x: 26, z: -8 }, { x: -18, z: 21 }, { x: 18, z: 21 }, { x: 0, z: 2 }, { x: 0, z: 24 }],
  });
}
