// Penyelaras: gelung permainan, peraturan pusingan, dan sambungan antara modul.
import * as THREE from '../lib/three.js';
import { PEMAIN, SERANGAN, JARAK_SOALAN, JARAK_LEPAS, ARENA } from './config.js';
import { ciptaRobotPemain } from './robot.js';
import { binaArena } from './arena.js';
import { Kesan } from './kesan.js';
import { Kutipan } from './kutipan.js';
import { Bunyi } from './bunyi.js';
import { UI } from './ui.js';
import { Kawalan } from './kawalan.js';
import { Kamera } from './kamera.js';
import { gerakBadan, pisah, jarakBebas, jarakBatas } from './fizik.js';
import { Musuhan } from './ai.js';
import { janaSoalan } from './soalan.js';
import * as P from './peraturan.js';
import * as S from './simpan.js';
import { Paparan, TAHAP_AKHIR } from './paparan.js';

const ujian = new URLSearchParams(location.search).has('ujian');
const kanvas = document.getElementById('kanvas');
const data = S.muat();
const telefon = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 500;
const kualiti = data.kualiti === 'auto' ? (telefon ? 'rendah' : 'tinggi') : data.kualiti;
const tinggi = kualiti === 'tinggi';

const scene = new THREE.Scene();
const kam3 = new THREE.PerspectiveCamera(58, 1, 0.1, 260);
let paparan;
try {
  paparan = new Paparan({
    kanvas, scene, camera: kam3, tinggi, bloom: tinggi && !ujian,
    padaTukar(tahap, sebab) {
      kekal = false; cubaan = null; purata = 16;
      if (tahap < 0) ui.pesan('Grafik 3D gagal pada peranti ini. Cuba buka dalam Safari.', 6);
      else if (sebab !== 'manual') ui.pesan('Grafik ditukar ke mod ringan', 2);
    },
  });
} catch (e) {
  document.getElementById('ui').innerHTML = '<p class="tiada-webgl">Peranti ini tidak dapat memaparkan grafik 3D. Cuba buka dengan Chrome atau Safari versi terkini.</p>';
  throw e;
}
addEventListener('resize', () => paparan.saiz());

const bunyi = new Bunyi(); bunyi.senyap(!data.bunyi);
const kesan = new Kesan(scene, { kualiti });
const kutipan = new Kutipan(scene, { kualiti });
const kamera = new Kamera(kam3);
const robot = ciptaRobotPemain({ kualiti });
scene.add(robot.group);
const kawalan = new Kawalan(document.getElementById('lapis'), document.getElementById('kawalan'), { jawab: i => jawab(i), jeda: () => jeda() });
const musuhan = new Musuhan({ scene, kesan, bunyi, kualiti, padaKena, padaMati, goncang: k => kamera.goncang(k) });
const ui = new UI({
  main: () => mulaArena(Math.min(data.buka, ARENA.length) - 1),
  pilihArena: i => { if (i < data.buka) mulaArena(i); },
  beli(k) {
    const ok = S.beli(data, k);
    if (ok) { S.simpan(data); bunyi.main('naikTaraf'); robot.setTaraf(data.taraf); }
    return ok;
  },
  jawab: i => jawab(i), jeda, sambung, menu: keMenu,
  ulang: () => mulaArena(G.idx),
  seterusnya: () => mulaArena(Math.min(G.idx + 1, ARENA.length - 1)),
  bunyi(on) { data.bunyi = on; S.simpan(data); bunyi.mula(); bunyi.senyap(!on); },
  kualiti(q) { data.kualiti = q; S.simpan(data); location.reload(); },
  klik() { bunyi.mula(); bunyi.main('klik'); },
  tukarPaparan() { paparan.tukar((paparan.tahap + 1) % (TAHAP_AKHIR + 1), 'manual'); lukis(); return paparan.info(); },
  infoPaparan: () => paparan.info(),
  dataSimpan: () => data,
});

const badan = { pos: robot.group.position, vel: new THREE.Vector3(), jejari: PEMAIN.jejari, tinggi: PEMAIN.tinggi, diTanah: true };
const G = { mod: 'menu', idx: 0, badan, musuhan, data, kutipan };
let arena = null, stat = P.statistik(data.taraf), t = 0, tugas = [], lajuMasa = 1, masaPerlahan = 0;
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();

function muatArena(i) {
  musuhan.bersih(); kesan.bersih(); kutipan.bersih();
  if (!arena || arena.idx !== i) {
    arena?.dispose();
    arena = binaArena(ARENA[i].id, { scene, kualiti });
    arena.idx = i;
  }
  tugas = []; lajuMasa = 1; masaPerlahan = 0;
  badan.pos.set(arena.mula.x, 0, arena.mula.z); badan.vel.set(0, 0, 0); badan.diTanah = true;
  G.yaw = arena.mula.yaw || 0;
  robot.group.rotation.y = G.yaw;
  robot.pose(null); robot.kelip(false); robot.setTaraf(data.taraf);
  kamera.reset(badan.pos, G.yaw);
}

function keMenu() {
  if (G.mod === 'main' || G.mod === 'jeda') S.simpan(data);
  G.mod = 'menu'; kawalan.aktif(false);
  muatArena(0);
  ui.soalan(null); ui.sasaran(null); ui.petunjuk(null); ui.skrin('menu'); bunyi.muzik('menu');
}

function mulaArena(i) {
  bunyi.mula(); bunyi.senyap(!data.bunyi);
  stat = P.statistik(data.taraf);
  muatArena(i);
  Object.assign(G, {
    mod: 'main', idx: i, hp: stat.hpMaks, energy: stat.energyMaks, score: 0, combo: 0, comboMaks: 0, betul: 0, salah: 0,
    syiling: 0, gel: -1, soalan: null, lepas: null, sasaran: null, kunci: 0, sejukSerang: 0, sepanduk: 0, sejukDash: 0, dash: 0, kebal: 0, hadap: 0,
    masaKristal: 6, tamat: false, tut: data.sudahTutorial ? 9 : 0,
  });
  ui.soalan(null); ui.sasaran(null); ui.skrin('main'); kawalan.aktif(true); kawalan.setSoalan(false);
  bunyi.muzik(ARENA[i].id === 'titan' ? 'bos' : 'arena');
  for (const k of acak(arena.titikKristal).slice(0, 4)) kutipan.kristal(v1.set(k.x, k.y || 0, k.z));
  ui.pesan(ARENA[i].nama, 1.8);
  nanti(1.4, gelombangBaru);
}

const acak = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const nanti = (s, fn) => tugas.push({ s, fn });

function gelombangBaru() {
  if (G.mod !== 'main' || G.tamat) return;
  const A = ARENA[G.idx], n = ++G.gel;
  if (n > 0) G.hp = Math.min(stat.hpMaks, G.hp + 15);
  ui.gelombang(n + 1, A.gelombang.length); bunyi.main('gelombang');
  // Keluarkan musuh di titik yang tidak terlalu rapat dengan pemain.
  const titik = acak(arena.titikMusuh).sort((a, b) => (jarak2(b) > 144) - (jarak2(a) > 144));
  A.gelombang[n].forEach((jenis, k) => nanti(0.25 * k, () => musuhan.keluarkan(jenis, jenis === 'titan' ? { x: 0, z: 0 } : titik[k % titik.length], A)));
  G.sepanduk = 1.7;      // soalan menunggu sepanduk gelombang selesai
  G.menunggu = 0.25 * A.gelombang[n].length + 0.3;
}
const jarak2 = p => (p.x - badan.pos.x) ** 2 + (p.z - badan.pos.z) ** 2;

function jeda() {
  if (G.mod === 'jeda') return sambung();
  if (G.mod !== 'main' || G.tamat) return;
  G.mod = 'jeda'; kawalan.aktif(false); ui.skrin('jeda'); bunyi.muzik(null); S.simpan(data);
}
function sambung() {
  if (G.mod !== 'jeda') return;
  G.mod = 'main'; kawalan.aktif(true); ui.skrin('main'); bunyi.muzik(ARENA[G.idx].id === 'titan' ? 'bos' : 'arena');
}

function tengah(m, out) { return out.copy(m.pos).setY(m.pos.y + m.tinggi * 0.55); }

function pandangKe(p) { G.yaw = Math.atan2(p.x - badan.pos.x, p.z - badan.pos.z); G.hadap = 0.45; }

function jawab(i) {
  if (G.mod !== 'main' || G.tamat || !G.soalan || G.kunci > 0 || !G.sasaran || !(i >= 0 && i < 3)) return;
  const q = G.soalan, m = G.sasaran, ok = i === q.betul;
  G.kunci = ok ? 0.75 : 1.5;                    // salah: beri masa melihat jawapan betul
  ui.keputusan(i, q.betul, ok);
  pandangKe(m.pos);
  if (ok) {
    G.betul++; G.combo++; G.comboMaks = Math.max(G.comboMaks, G.combo);
    G.score += P.mataJawapan(G.combo);
    bunyi.main('betul');
    robot.main('serangKuat'); kesan.cas(robot.muzzle, 0.18, 0x4fe3ff);
    nanti(0.18, () => {
      const cukup = G.energy >= SERANGAN.kuat.kos;
      G.energy = Math.max(0, G.energy - SERANGAN.kuat.kos);
      if (!cukup) ui.pesan('Energy rendah. Kutip kristal!', 1.4);
      const n = P.rosakKuat(stat, G.combo, cukup);
      robot.muzzle.getWorldPosition(v1); tengah(m, v2);
      kesan.laser(v1, v2, 'kuat'); bunyi.main('laserKuat');
      kesan.letupan(v2, { saiz: m.bos ? 1.5 : 0.8, warna: 0x4fe3ff });
      kesan.teks(v2.setY(m.pos.y + m.tinggi + 0.3), '-' + n, 0xffffff, 1.2);
      kamera.goncang(0.25);
      if (!m.mati) musuhan.cederakan(m, n);
    });
  } else {
    G.salah++; G.combo = 0;
    bunyi.main('salah'); robot.main('salah');
    nanti(0.35, () => { if (!m.mati && !G.tamat) musuhan.balas(m); });
  }
  if (G.tut < 3) { G.tut = 9; data.sudahTutorial = true; S.simpan(data); }
}

function padaKena(rosak) {
  if (G.mod !== 'main' || G.tamat) return;
  const n = P.rosakDiterima(rosak, stat);
  G.hp = Math.max(0, G.hp - n); G.kebal = 0.5;
  robot.main('kena'); bunyi.main('kena'); ui.kena(); kamera.goncang(0.4);
  v1.copy(badan.pos).setY(badan.pos.y + 2.5);
  kesan.teks(v1, '-' + n, 0xff5a5a, 1); kesan.percikan(v1.setY(badan.pos.y + 1.3), 0xff5a5a, 10);
  if (G.hp <= 0) tamat(false);
}

function padaMati(m) {
  G.score += m.mata || 0;
  tengah(m, v3); kesan.letupan(v3, { saiz: m.bos ? 3.2 : 1.5, warna: 0xff7a2a });
  kesan.gelombang(m.pos, m.bos ? 12 : 4, 0xffa040, 0.6);
  bunyi.main('letupan'); kamera.goncang(m.bos ? 1 : 0.5);
  kutipan.syiling(m.pos, m.syiling);
  perlahan(m.bos ? 0.25 : 0.12, m.bos ? 1.1 : 0.09);
  if (m.bos) for (let i = 1; i < 6; i++) nanti(i * 0.16, () => {
    v3.set(m.pos.x + (Math.random() - 0.5) * 4, 1 + Math.random() * 5, m.pos.z + (Math.random() - 0.5) * 4);
    kesan.letupan(v3, { saiz: 1.8, warna: 0xff5a2a }); bunyi.main('letupan');
  });
}
function perlahan(l, s) { lajuMasa = l; masaPerlahan = s; }

function tamat(menang) {
  if (G.tamat) return;
  G.tamat = true; G.soalan = null; ui.soalan(null); ui.sasaran(null); ui.petunjuk(null); kawalan.aktif(false);
  bunyi.muzik(null); robot.kelip(false); badan.vel.set(0, badan.vel.y, 0);
  robot.pose(menang ? 'menang' : 'kalah');
  if (menang) kutipan.kutipSemua(); else { musuhan.raya(); perlahan(0.35, 0.5); }
  nanti(0.5, () => bunyi.main(menang ? 'menang' : 'kalah'));
  // Hadiah disimpan serta-merta supaya kemenangan tidak hilang jika halaman ditutup semasa animasi.
  let bintang = 0;
  if (menang) {
    data.coins += ARENA[G.idx].hadiah; G.syiling += ARENA[G.idx].hadiah;
    bintang = P.bintang({ hp: G.hp, hpMaks: stat.hpMaks, betul: G.betul, salah: G.salah });
    data.bintang[G.idx] = Math.max(data.bintang[G.idx], bintang);
    data.buka = Math.max(data.buka, Math.min(G.idx + 2, ARENA.length));
  }
  data.rekod = Math.max(data.rekod, G.score);
  S.simpan(data);
  G.pamer = sudutPamer(); G.yaw = G.pamer - 0.25;
  nanti(menang ? 3 : 2, () => {
    const h = { arena: G.idx, score: G.score, betul: G.betul, salah: G.salah, comboMaks: G.comboMaks, terakhir: G.idx === ARENA.length - 1 };
    if (menang) h.bintang = bintang;
    h.coins = G.syiling;
    S.simpan(data); G.mod = menang ? 'menang' : 'kalah'; ui.skrin(G.mod, h);
  });
}

function serangBiasa() {
  if (G.sejukSerang > 0) return;
  if (G.energy < SERANGAN.biasa.kos) { G.sejukSerang = 0.6; ui.pesan('Energy habis. Kutip kristal!', 1); return; }
  G.sejukSerang = SERANGAN.biasa.sela; G.energy -= SERANGAN.biasa.kos;
  let m = null, d = SERANGAN.biasa.jarak ** 2;
  for (const e of musuhan.senarai) { const j = jarak2(e.pos); if (j < d) { d = j; m = e; } }
  if (m) pandangKe(m.pos); else { G.yaw = kamera.yaw; G.hadap = 0.3; }
  robot.group.rotation.y = G.yaw;
  robot.main('serang'); bunyi.main('laser');
  robot.muzzle.getWorldPosition(v1);
  const bebas = m ? jarakBebas(v1, tengah(m, v2), arena.colliders) : 1;
  if (m && bebas >= 1) {
    const n = P.rosakBiasa(stat);
    kesan.laser(v1, v2, 'biasa'); kesan.percikan(v2, 0x4fe3ff, 6);
    kesan.teks(v2.setY(m.pos.y + m.tinggi + 0.2), '-' + n, 0x9fefff, 0.7);
    musuhan.cederakan(m, n);
  } else {
    if (!m) v2.set(v1.x + Math.sin(G.yaw) * 16, v1.y, v1.z + Math.cos(G.yaw) * 16);
    v2.lerpVectors(v1, v2, m ? bebas : jarakBebas(v1, v2, arena.colliders));      // berhenti pada halangan
    kesan.laser(v1, v2, 'biasa'); if (bebas < 1) kesan.percikan(v2, 0x4fe3ff, 5);
  }
}

function urusSoalan(dt) {
  G.kunci = Math.max(0, G.kunci - dt); G.sepanduk -= dt;
  let m = G.sasaran;
  if (m && (m.mati || jarak2(m.pos) > JARAK_LEPAS ** 2) && G.kunci <= 0) m = null;
  if (!m || G.kunci <= 0) {
    let d = m ? jarak2(m.pos) * 0.6 : JARAK_SOALAN ** 2;      // tukar sasaran hanya bila musuh lain jelas lebih dekat
    for (const e of musuhan.senarai) { const j = jarak2(e.pos); if (e !== m && j < d) { d = j; m = e; } }
  }
  G.sasaran = m;
  if (G.kunci <= 0) {
    if (m && (!G.soalan || G.jawabSudah) && G.sepanduk <= 0) { G.soalan = G.lepas = janaSoalan(Math.random, G.lepas); G.jawabSudah = false; ui.soalan(G.soalan); }
    else if (G.soalan && (!m || G.jawabSudah)) { G.soalan = null; ui.soalan(null); }
  } else G.jawabSudah = true;
  kawalan.setSoalan(!!G.soalan);
  const bos = musuhan.senarai.find(e => e.bos), papar = bos || m;
  ui.sasaran(papar && !papar.mati ? papar : null);
}

function tutorial() {
  if (G.tut > 2) return ui.petunjuk(null);
  if (G.tut === 0 && Math.hypot(badan.pos.x - arena.mula.x, badan.pos.z - arena.mula.z) > 3) G.tut = 1;
  if (G.soalan) G.tut = 2; else if (G.tut === 2) G.tut = 1;
  ui.petunjuk(G.tut === 0 ? (kawalan.sentuh ? 'Tolak joystick kiri untuk bergerak' : 'Tekan W A S D untuk bergerak')
    : G.tut === 1 ? 'Dekati robot merah untuk dapatkan soalan'
      : kawalan.sentuh ? 'Tekan jawapan betul untuk tembak laser' : 'Klik jawapan atau tekan 1, 2, 3');
}

function kemasMain(dt) {
  const k = kawalan.baca(), b = badan, hidup = !G.tamat;
  G.sejukSerang -= dt; G.sejukDash -= dt; G.dash -= dt; G.kebal -= dt; G.hadap -= dt;
  G.energy = Math.min(stat.energyMaks, G.energy + PEMAIN.energyPulih * dt);
  const maks = PEMAIN.lari * stat.laju;
  if (hidup) {
    const s = Math.sin(kamera.yaw), c = Math.cos(kamera.yaw);
    let dx = s * k.y - c * k.x, dz = c * k.y + s * k.x; const p = Math.hypot(dx, dz);
    if (p > 1) { dx /= p; dz /= p; }
    const laju = (k.lari ? PEMAIN.lari : PEMAIN.jalan) * stat.laju;
    if (k.dash && G.sejukDash <= 0) {
      G.dash = PEMAIN.dashMasa; G.sejukDash = PEMAIN.dashSejuk; G.kebal = Math.max(G.kebal, PEMAIN.kebal);
      const a = p > 0.15 ? Math.atan2(dx, dz) : G.yaw;
      G.dashX = Math.sin(a); G.dashZ = Math.cos(a); G.yaw = a; G.hadap = 0; bunyi.main('dash');
    }
    if (G.dash > 0) {
      b.vel.x = G.dashX * PEMAIN.dashLaju; b.vel.z = G.dashZ * PEMAIN.dashLaju;
      if ((G.selaJejak = (G.selaJejak || 0) - dt) <= 0) { G.selaJejak = 0.05; kesan.jejak(b.pos, G.yaw); }
    } else {
      const a = 1 - Math.exp(-(b.diTanah ? 14 : 5) * dt);
      b.vel.x += (dx * laju - b.vel.x) * a; b.vel.z += (dz * laju - b.vel.z) * a;
    }
    if (k.lompat && b.diTanah) { b.vel.y = PEMAIN.lompat; b.diTanah = false; bunyi.main('lompat'); }
    if (k.serang) serangBiasa();
    if (G.hadap <= 0) {
      if (p > 0.15) G.yaw = Math.atan2(dx, dz);
      else if (G.sasaran) G.yaw = Math.atan2(G.sasaran.pos.x - b.pos.x, G.sasaran.pos.z - b.pos.z);
    }
  } else { b.vel.x *= 0.85; b.vel.z *= 0.85; }
  b.vel.y -= PEMAIN.graviti * dt;
  gerakBadan(b, dt, arena);
  const beza = Math.atan2(Math.sin(G.yaw - robot.group.rotation.y), Math.cos(G.yaw - robot.group.rotation.y));
  robot.group.rotation.y += beza * (1 - Math.exp(-14 * dt));
  robot.kelip(hidup && G.kebal > 0 && G.dash <= 0);

  musuhan.update(dt, { pos: b.pos, vel: b.vel, kebal: G.kebal > 0, hidup, tenang: !!G.soalan }, arena);
  pisah([b, ...musuhan.senarai]);

  for (const x of kutipan.update(dt, b.pos)) {
    if (x.jenis === 'kristal') { G.energy = Math.min(stat.energyMaks, G.energy + 30); G.score += 10; bunyi.main('kristal'); kesan.teks(v1.copy(x.pos).setY(2.4), '+30 Energy', 0x4fe3ff, 0.8); }
    else { data.coins++; G.syiling++; bunyi.main('syiling'); }
  }
  if (hidup) {
    if ((G.masaKristal -= dt) <= 0) {
      G.masaKristal = 7;
      if (kutipan.bilKristal < 5) { const q = acak(arena.titikKristal).find(q => jarak2(q) > 25); if (q) kutipan.kristal(v1.set(q.x, q.y || 0, q.z)); }
    }
    urusSoalan(dt); tutorial();
    if (G.menunggu > 0) G.menunggu -= dt;
    else if (G.gel >= 0 && !musuhan.senarai.length) {
      if (G.gel + 1 >= ARENA[G.idx].gelombang.length) { G.menunggu = 99; nanti(ARENA[G.idx].id === 'titan' ? 1.6 : 0.6, () => tamat(true)); }
      else { G.menunggu = 99; ui.pesan('Gelombang selesai. HP +15', 1.4); nanti(1.8, gelombangBaru); }
    }
  }
  if (G.tamat) putar(dt, 5.5); else {
    v2.set(0, 0, 0); if (G.sasaran) v2.copy(G.sasaran.pos);
    kamera.update(dt, { pos: b.pos, yaw: G.yaw, laju: Math.hypot(b.vel.x, b.vel.z), kamX: k.kamX, kamY: k.kamY, sasaran: G.sasaran ? v2 : null, tinggiSasaran: musuhan.senarai.find(e => e.bos)?.tinggi || 0 }, arena.colliders);
  }
  ui.hud({ hp: G.hp, hpMaks: stat.hpMaks, energy: G.energy, energyMaks: stat.energyMaks, score: G.score, coins: data.coins, combo: G.combo });
  kawalan.setSejuk(Math.max(0, G.sejukDash / PEMAIN.dashSejuk));
  robot.update(dt, { laju: Math.hypot(b.vel.x, b.vel.z), maks, diTanah: b.diTanah, vy: b.vel.y, dash: G.dash > 0 });
}

// Kamera pameran: di hadapan robot (menu, menang, kalah).
let sudut = 0;
// Sudut kamera pameran yang paling lapang: jauh dari dinding, dan tiada musuh antara kamera dengan robot.
function sudutPamer() {
  let pilih = G.yaw + 0.25, terbaik = -1;
  for (let i = 0; i < 16; i++) {
    const a = G.yaw + 0.25 + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * Math.PI / 8, s = Math.sin(a), c = Math.cos(a);
    v1.copy(badan.pos).setY(badan.pos.y + 1.7); v2.set(v1.x + s * 7, v1.y, v1.z + c * 7);
    let nilai = Math.min(jarakBebas(v1, v2, arena.colliders, 0.5), jarakBatas(v1, v2, arena.batas, 0.5));
    for (const m of musuhan.senarai) {
      const x = m.pos.x - v1.x, z = m.pos.z - v1.z, depan = x * s + z * c;
      if (depan > -0.5 && depan < 9 && Math.abs(x * c - z * s) < m.jejari + 1.6) nilai -= 0.5;
    }
    if (nilai > terbaik + 0.02) { terbaik = nilai; pilih = a; }
  }
  return pilih;
}
function putar(dt, r) {
  sudut += dt * 0.25;
  const potret = kam3.aspect < 1, a = G.mod === 'menu' ? robot.group.rotation.y + Math.sin(sudut) * 0.5 + 0.25 : G.pamer + Math.sin(sudut) * 0.12;
  if (G.mod !== 'menu') {
    v1.copy(badan.pos).setY(badan.pos.y + 1.7); v2.set(v1.x + Math.sin(a) * r, v1.y + 0.2, v1.z + Math.cos(a) * r);
    r *= Math.max(0.35, Math.min(jarakBebas(v1, v2, arena.colliders, 0.35), jarakBatas(v1, v2, arena.batas, 0.4)));
  }
  v1.set(badan.pos.x + Math.sin(a) * r, badan.pos.y + 1.9, badan.pos.z + Math.cos(a) * r);
  kam3.position.lerp(v1, G.mod === 'main' ? 1 - Math.exp(-3 * dt) : 1);
  v2.copy(badan.pos); v2.y += !potret ? 1.25 : G.mod === 'menu' ? 0.4 : -0.7;
  if (!potret) { const s = G.mod === 'main' ? 0 : 2.2; v2.x -= Math.cos(a) * s; v2.z += Math.sin(a) * s; }  // robot di sebelah kanan panel
  kam3.lookAt(v2);
}

function langkah(dt) {
  t += dt;
  if (G.mod === 'jeda') return;
  if (masaPerlahan > 0) { masaPerlahan -= dt; dt *= lajuMasa; }
  for (let i = tugas.length - 1; i >= 0; i--) if ((tugas[i].s -= dt) <= 0) tugas.splice(i, 1)[0].fn();
  if (G.mod === 'main') kemasMain(dt);
  else {
    robot.update(dt, { laju: 0, maks: 1, diTanah: true, vy: 0, dash: false });
    musuhan.update(dt, { pos: badan.pos, vel: badan.vel, kebal: true, hidup: false, tenang: true }, arena);
    kutipan.update(dt, badan.pos);
    putar(dt, G.mod === 'menu' ? 5.6 : kam3.aspect < 1 ? 7 : 5.5);
  }
  arena.update(dt, t, badan.pos);
  kesan.update(dt);
}
const lukis = () => paparan.lukis();

let akhir = 0, purata = 16, semak = 0, cubaan = null, kekal = false;
function bingkai(kini) {
  requestAnimationFrame(bingkai);
  const ms = kini - akhir; akhir = kini;
  if (ms > 0 && ms < 200) purata += (ms - purata) * 0.05;
  langkah(Math.min(0.05, ms / 1000)); lukis();
  // Turunkan resolusi jika peranti tidak mampu 40 fps. Jika itu tidak mempercepat (contoh: telefon dihadkan 30 fps), pulihkan ketajaman.
  if ((semak += ms) > 2500 && !kekal) {
    semak = 0;
    if (cubaan && purata > cubaan.purata * 0.92) { paparan.nisbah = cubaan.nisbah; kekal = true; paparan.saiz(); }
    else if (purata > 25 && paparan.nisbah > 0.8) { cubaan = { purata, nisbah: paparan.nisbah }; paparan.nisbah = Math.max(0.8, paparan.nisbah * 0.75); paparan.saiz(); }
    else cubaan = null;
  }
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (G.mod === 'main') jeda(); S.simpan(data); bunyi.senyap(true); } else bunyi.senyap(!data.bunyi); });
addEventListener('pagehide', () => S.simpan(data));

keMenu();
langkah(0.016);
window.__game = { bunyi, langkah: (dt = 0.033, n = 1) => { for (let i = 0; i < n; i++) langkah(dt); }, lukis, G, data, robot, kamera, kam3, scene, paparan, get renderer() { return paparan.renderer; }, mulaArena, jawab, get arena() { return arena; } };
lukis();
window.sedia = true;
if (!ujian) requestAnimationFrame(x => { akhir = x; bingkai(x); });
