// Semua HTML di atas kanvas: menu, HUD, panel dan tutorial. Tiada peraturan permainan di sini.
import { fmt, fmtNombor, namaLokasi } from './logik.js';
import { ZON } from './misi.js';
import { ikon } from './ikon.js';

const OFSET_JARI = 56;          // titik letak berada di atas jari supaya nampak
const AMBANG_SERET = 8;         // px sebelum sentuhan dikira seretan
const TUNGGU_KLIK = 80;         // ms menunggu klik asli selepas jari diangkat
const TUNGGU_ULANG = 300;       // ms sebelum D-pad mula berulang
const SELANG_ULANG = 175;       // ms, hampir sama dengan satu langkah animasi
const BAKI_AMARAN = 3;       // baki langkah yang mula diberi amaran

const MODUL = {
  HUNTER: 'Coordinate Hunter', NAVIGATOR: 'Grid Navigator', GRAPH: 'Graph Builder', DISTANCE: 'Distance Mission', PORTAL: 'Portal Coordinates',
};
const TUGAS = {
  cari: 'Cari dan imbas', letak: 'Letak suar', navigasi: 'Cari laluan',
  graf: 'Plot dan sambung', jarak: 'Kira jarak', portal: 'Baca petunjuk',
};
const IKON_ZON = { grid: 'satah', graf: 'graf', jarak: 'jarak', portal: 'portal' };
// Kawalan bawah: berjalan dengan D-pad, senarai titik di atas meter, atau pad nombor.
const SUSUN = { cari: 'dpad', navigasi: 'dpad', portal: 'dpad', letak: 'dulang', graf: 'dulang', jarak: 'pad' };
const PAD = ['1', '2', '3', '4', '5', 'akar', '6', '7', '8', '9', '0', 'padam'];
const TELEGRAM = 'https://t.me/cgikhwann';

const RANGKA = `
<main class="menu" data-el="menu" aria-label="Menu utama">
  <section class="muka" data-el="muka">
    <button type="button" class="kaca bulat tetapan" data-klik="bukaJeda" aria-label="Tetapan">${ikon('tetapan')}</button>
    <header class="jenama" data-el="jenama">
      <h1><span>COORDINATE</span> <span>WORLD</span></h1>
      <p>Navigate the Mathematical Universe</p>
    </header>
    <div class="dok" data-el="dok">
      <div class="profil">
        <p class="tahap"><b data-el="mLevel"></b><span data-el="mGelaran"></span></p>
        <p class="kira"><span class="emas">${ikon('bintang')}</span><span data-el="mBintang"></span></p>
        <div class="bar" role="progressbar" aria-label="XP dalam level ini" aria-valuemin="0" data-el="mBar"><i></i></div>
        <p class="xp" data-el="mXp"></p>
      </div>
      <div class="zon" role="group" aria-label="Pilih zon">${ZON.map((z) => `
        <button type="button" data-zon="${z.id}">${ikon(IKON_ZON[z.id])}<span class="dua"><b>${z.nama}</b><small>${ikon('bintang')}<span></span></small></span></button>`).join('')}
      </div>
      <div class="mula">
        <button type="button" class="utama besar" data-el="mSambung" data-klik="sambung">${ikon('main')}<span class="dua"><b data-el="mSambungA"></b><small data-el="mSambungB"></small></span></button>
        <button type="button" class="kedua besar" data-klik="misiRawak">${ikon('rawak')}<span>Misi Rawak</span></button>
      </div>
    </div>
  </section>
  <div class="isi">
    <h2 data-el="zNama"></h2>
    <p class="ringkas" data-el="zRingkas"></p>
    <div class="modul" data-el="modul"></div>
    <footer class="milik">
      <div class="mk">
        <a class="tgk" href="${TELEGRAM}" target="_blank" rel="noopener" aria-label="Komuniti Telegram Cg. Ikhwan"><svg viewBox="0 0 240 240" aria-hidden="true"><defs><linearGradient id="tgg" x1=".5" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#2AABEE"/><stop offset="1" stop-color="#229ED9"/></linearGradient></defs><circle cx="120" cy="120" r="120" fill="url(#tgg)"/><path fill="#fff" d="M54.3 118.8c35-15.2 58.3-25.3 70-30.2 33.3-13.9 40.3-16.3 44.8-16.4 1 0 3.2.2 4.7 1.4 1.2 1 1.5 2.3 1.7 3.3.2 1 .4 3.1.2 4.7-1.8 19-9.6 65.1-13.6 86.3-1.7 9-5 12-8.2 12.3-7 .6-12.3-4.6-19-9-10.6-6.9-16.5-11.2-26.8-18-11.9-7.8-4.2-12.1 2.6-19.1 1.8-1.8 32.5-29.8 33.1-32.3.1-.3.1-1.5-.6-2.1-.7-.6-1.7-.4-2.5-.2-1.1.2-17.9 11.4-50.6 33.5-4.8 3.3-9.1 4.9-13 4.8-4.3-.1-12.5-2.4-18.7-4.4-7.5-2.4-13.5-3.7-13-7.9.3-2.2 3.3-4.4 8.9-6.7z"/></svg></a>
        <div><b class="mn">COORDINATE <span>WORLD</span></b><span class="mp">Cikgu Ikhwan</span><a class="tgt" href="${TELEGRAM}" target="_blank" rel="noopener">Sertai komuniti di Telegram →</a></div>
      </div>
      <p class="mc">© 2026 COORDINATE WORLD · Hak cipta terpelihara</p>
      <p class="mc mj">Percuma untuk guru dan murid · Dilarang dijual</p>
    </footer>
  </div>
</main>

<div class="hud" data-el="hud" hidden>
  <button type="button" class="kaca kad" data-el="kad" data-klik="togolArahan" aria-expanded="false" aria-controls="arahan">
    <span class="kad-atas"><span class="kad-tajuk" data-el="kTajuk"></span><span class="kad-status"><span class="ralat" data-el="kSilapAtas"></span><span><span data-el="kPusingan"></span><span class="unit" data-el="kUnit"></span></span></span>${ikon('bantuan')}</span>
    <span class="kad-sasaran" data-el="kSasaran"></span>
    <span class="kad-kira"><span data-el="kLangkah"></span><span class="ralat" data-el="kSilap"></span></span>
  </button>
  <button type="button" class="kaca bulat jeda" data-el="jeda" data-klik="bukaJeda" aria-label="Jeda dan tetapan">${ikon('jeda')}</button>
  <div class="notis" data-el="notis"><p class="kaca" id="arahan" data-el="arahan" hidden></p></div>
  <div class="kaca alat" data-el="alat" role="group" aria-label="Pandangan">
    <button type="button" data-klik="zumKeluar" aria-label="Zum keluar">${ikon('tolak')}</button>
    <button type="button" data-klik="zumMasuk" aria-label="Zum masuk">${ikon('tambah')}</button>
    <button type="button" data-klik="pusatkan" aria-label="Pusatkan semula satah">${ikon('pusat')}</button>
    <button type="button" data-klik="togolPandangan" data-el="pandangan"></button>
  </div>
  <div class="dpad" data-el="dpad" role="group" aria-label="Gerakkan peneroka">
    <button type="button" class="atas" data-arah="0,1" aria-label="Atas, y tambah 1">${ikon('arah')}</button>
    <button type="button" class="kiri" data-arah="-1,0" aria-label="Kiri, x tolak 1">${ikon('arah')}</button>
    <button type="button" class="kanan" data-arah="1,0" aria-label="Kanan, x tambah 1">${ikon('arah')}</button>
    <button type="button" class="bawah" data-arah="0,-1" aria-label="Bawah, y tolak 1">${ikon('arah')}</button>
  </div>
  <div class="dulang" data-el="dulang" role="group" aria-label="Suar untuk diletak"></div>
  <ol class="kaca titik" data-el="titik" aria-label="Titik untuk diplot"></ol>
  <div class="jawab" data-el="jawab">
    <p class="kaca jawapan" data-el="jawapan" role="status"><span class="akar"><svg class="ikon" viewBox="0 0 20 36" fill="none" stroke="currentColor" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 20.5 5.5 18 11 34 17.5 1.3H20.5"/></svg><b data-el="jNilai"></b></span><span>unit</span></p>
    <button type="button" class="kaca besar bantu" data-el="bantu" data-klik="togolBantuan"><span class="dua"><span>Bantuan</span><small data-el="bantuNota">Had 2 bintang</small></span></button>
    <button type="button" class="utama besar" data-el="hantar" data-klik="hantar"><span>Hantar</span></button>
  </div>
  <div class="pad" data-el="pad" role="group" aria-label="Pad nombor">${PAD.map((n) => {
    const [isi, sebut] = { akar: [ikon('akar'), 'Punca kuasa dua'], padam: [ikon('undur'), 'Padam satu digit'] }[n] ?? [n, n];
    return `<button type="button" class="kaca" data-taip="${n}" aria-label="${sebut}">${isi}</button>`;
  }).join('')}</div>
  <div class="baca" data-el="baca">
    <div class="kaca meter" data-el="meter" aria-hidden="true">
      <p class="nilai x" data-el="mx"><span>X</span><b data-el="nx"></b></p>
      <p class="nilai y" data-el="my"><span>Y</span><b data-el="ny"></b></p>
      <p class="lokasi" data-el="lokasi"></p>
    </div>
    <div class="tindakan" data-el="tindakan">
      <button type="button" class="utama besar" data-el="imbas" data-klik="imbas">${ikon('imbas')}<span>Imbas</span></button>
      <button type="button" class="utama besar" data-el="pergi" data-klik="pergi"><span class="dua"><b data-el="pergiTeks"></b><span data-el="pergiKoord"></span></span></button>
      <button type="button" class="kaca besar batal" data-el="batal" data-klik="batal" aria-label="Batal pilihan">${ikon('tutup')}</button>
      <p class="petunjuk" data-el="petunjuk"></p>
    </div>
  </div>
</div>

<div class="mesej" data-el="mesej" role="status" aria-live="polite"></div>
<p class="sr" data-el="suara" aria-live="polite"></p>

<div class="tabir" data-el="tabir" hidden>
  <section class="panel" data-panel="jeda" role="dialog" aria-modal="true" tabindex="-1" aria-labelledby="p-jeda" hidden>
    <h2 id="p-jeda" data-el="jTajuk"></h2>
    <button type="button" class="utama besar" data-el="jSambung" data-klik="tutupPanel">${ikon('main')}<span data-el="jSambungTeks"></span></button>
    <div class="senarai">
      <button type="button" role="switch" data-el="jBunyi" data-klik="togolBunyi"><span data-el="jBunyiIkon"></span><span>Bunyi</span><em data-el="jBunyiTeks"></em></button>
      <button type="button" data-el="jUlang" data-klik="ulang">${ikon('ulang')}<span>Ulang misi</span></button>
      <button type="button" data-klik="bukaTutorial">${ikon('bantuan')}<span>Cara main</span></button>
      <button type="button" data-el="jMenu" data-klik="keMenu">${ikon('senarai')}<span>Menu utama</span></button>
      <button type="button" class="bahaya" data-el="jPadam" data-klik="mintaPadam">${ikon('padam')}<span>Padam kemajuan</span></button>
    </div>
    <p class="kekunci">Papan kekunci: anak panah atau WASD untuk bergerak, Enter untuk imbas, pergi atau hantar, + dan − untuk zum. Dalam Distance Mission, taip nombor terus dan R untuk punca kuasa dua.</p>
  </section>

  <section class="panel" data-panel="padam" role="alertdialog" aria-modal="true" tabindex="-1" aria-labelledby="p-padam" aria-describedby="p-padam-t" hidden>
    <h2 id="p-padam">Padam semua kemajuan?</h2>
    <p id="p-padam-t">Semua XP, level dan bintang pada peranti ini akan hilang. Misi 2 dan seterusnya dalam setiap zon akan berkunci semula.</p>
    <div class="baris">
      <button type="button" class="kedua besar" data-klik="batalPadam" data-fokus><span>Batal</span></button>
      <button type="button" class="padam besar" data-klik="sahPadam"><span>Padam</span></button>
    </div>
  </section>

  <section class="panel ajar" data-panel="tutorial" role="dialog" aria-modal="true" tabindex="-1" aria-labelledby="p-ajar" hidden>
    <p class="ajar-no" data-el="ajarNo"></p>
    <div class="ajar-gambar" data-el="ajarGambar"></div>
    <div class="ajar-teks"><h2 id="p-ajar" data-el="ajarTajuk"></h2><p data-el="ajarTeks"></p></div>
    <div class="baris">
      <button type="button" class="kedua besar" data-klik="tamatTutorial" data-el="ajarLangkau"><span>Langkau</span></button>
      <button type="button" class="utama besar" data-klik="tutorialSeterusnya" data-fokus><span data-el="ajarButang"></span></button>
    </div>
  </section>

  <section class="panel hasil" data-panel="tamat" role="dialog" aria-modal="true" tabindex="-1" aria-labelledby="p-hasil" hidden>
    <div class="hasil-atas">
      <p class="hasil-misi" data-el="hMisi"></p>
      <h2 id="p-hasil" data-el="hTajuk"></h2>
      <p class="bintang3" data-el="hBintang" role="img">${ikon('bintang')}${ikon('bintang')}${ikon('bintang')}</p>
      <p class="hasil-xp" data-el="hXp"></p>
      <p class="hasil-naik" data-el="hNaik"></p>
    </div>
    <div class="hasil-bawah">
      <dl data-el="hAngka"></dl>
      <p class="hasil-nota" data-el="hNota"></p>
      <button type="button" class="utama besar" data-el="hUtama" data-fokus></button>
      <div class="baris">
        <button type="button" class="kedua besar" data-el="hUlang" data-klik="ulang">${ikon('ulang')}<span>Ulang</span></button>
        <button type="button" class="kedua besar" data-klik="keMenu">${ikon('senarai')}<span>Menu</span></button>
      </div>
    </div>
  </section>
</div>`;

const GAMBAR_PLOT = `<svg viewBox="0 0 220 132" aria-hidden="true">
  <path class="g-grid" d="M20 12v108M45 12v108M95 12v108M120 12v108M145 12v108M170 12v108M195 12v108M10 16h200M10 41h200M10 66h200M10 116h200"/>
  <path class="g-x" d="M8 91h204m-7-5 7 5-7 5"/><path class="g-y" d="M70 124V8m-5 7 5-7 5 7"/>
  <path class="g-lx" pathLength="1" d="M70 91h75"/><path class="g-ly" pathLength="1" d="M145 91V41"/>
  <circle class="g-titik" cx="145" cy="41" r="6"/>
  <text class="g-tx" x="107" y="109" text-anchor="middle">3</text><text class="g-ty" x="157" y="72">2</text>
</svg><p class="g-kod">(<b class="x">3</b>, <b class="y">2</b>)</p>`;

const TUTORIAL = [
  {
    tajuk: 'x dahulu, kemudian y',
    teks: 'Bermula dari asalan, (3, 2) ialah 3 ke kanan dan 2 ke atas. Nilai x negatif ke kiri. Nilai y negatif ke bawah.',
    gambar: GAMBAR_PLOT,
  },
  {
    tajuk: 'Bergerak dan melihat',
    teks: 'Setiap tekanan ialah satu langkah. Sentuh mana-mana titik untuk melihat koordinatnya.',
    gambar: `<ul class="g-cara"><li><span class="g-silang">${ikon('arah').repeat(4)}</span>Tekan untuk bergerak</li><li>${ikon('jari')}Seret untuk menggeser</li><li>${ikon('cubit')}Cubit untuk zum</li></ul>`,
  },
  {
    tajuk: 'Imbas untuk mencari',
    teks: 'Objek tersembunyi di dalam tanah. Apabila X dan Y kamu sama dengan koordinat sasaran, tekan Imbas.',
    gambar: `<div class="g-imbas"><p>Sasaran<span>(<b class="x">−3</b>, <b class="y">4</b>)</span></p><p>Kamu<span><b class="x">X −3</b> <b class="y">Y 4</b></span></p><i>${ikon('imbas')}Imbas</i></div>`,
  },
];

function el(tag, kelas, teks) {
  const e = document.createElement(tag);
  if (kelas) e.className = kelas;
  if (teks !== undefined) e.textContent = teks;
  return e;
}

// Koordinat berwarna ikut paksi. x dan y ialah teks daripada fmtNombor, atau "?".
function koordinatTeks({ x, y }) {
  const e = el('span', 'koord');
  e.append('(', el('b', 'x', x), ', ', el('b', 'y', y), ')');
  return e;
}
function koordinat(p) {
  return koordinatTeks({ x: fmtNombor(p.x), y: fmtNombor(p.y) });
}

// Persamaan dengan huruf x dan y berwarna ikut paksi.
function persamaan(ayat) {
  const e = el('span', 'koord');
  for (const huruf of ayat.split(/([xy])/)) e.append(/^[xy]$/.test(huruf) ? el('b', huruf, huruf) : huruf);
  return e;
}

// Titik yang belum ditemui tidak boleh membocorkan nilainya, termasuk kepada pembaca skrin.
function nilaiTitik(t) {
  const sorokkan = (paksi) => !t.selesai && t.sembunyi?.includes(paksi);
  return { x: sorokkan('x') ? '?' : fmtNombor(t.x), y: sorokkan('y') ? '?' : fmtNombor(t.y) };
}

// Koordinat, "paksi-x" dan "nilai x" dalam ayat tidak terpotong pada hujung baris.
function padu(ayat) {
  return ayat
    .replace(/\(([−\d]+), ([−\d]+)\)/g, '($1,\u00A0$2)')
    .replace(/paksi-([xy])/g, 'paksi-\u2060$1')
    .replace(/nilai ([xy])\b/gi, (s) => s.replace(' ', '\u00A0'));
}

function teks(e, nilai) {
  if (e.textContent !== nilai) e.textContent = nilai;
}
function atribut(e, nama, nilai) {
  if (e.getAttribute(nama) !== nilai) e.setAttribute(nama, nilai);
}
function sorok(e, ya) {
  if (e.hidden !== ya) e.hidden = ya;
}

export function createUI({ root, aksi }) {
  root.innerHTML = RANGKA;
  const $ = {};
  for (const e of root.querySelectorAll('[data-el]')) $[e.dataset.el] = e;
  const panel = {};
  for (const e of root.querySelectorAll('[data-panel]')) panel[e.dataset.panel] = e;
  const kanvas = document.getElementById('dunia');

  let k = null;               // keadaan terakhir
  let lapis = null;           // panel yang dibuka oleh UI sendiri: jeda | padam | tutorial
  let panelNampak = null;
  let fokusAsal = null;
  let inputKekunci = false;   // gelang fokus hanya untuk pengguna papan kekunci
  let arahanBuka = false;
  let langkahAjar = 0;
  let selepasAjar = null;     // panel untuk kembali selepas tutorial
  let pemasaMesej = 0;
  let pemasaSuara = 0;
  let kunciSasaran = '';
  let kunciHasil = null;
  let kunciTitik = '';
  let zonLukis = null;
  let barisMisi = new Map();
  const jubinZon = [...root.querySelectorAll('[data-zon]')];
  const cip = new Map();

  // ---------- D-pad: tekan, tahan, dan luncur antara arah ----------
  const tekan = { id: null, kekunci: null, pemasa: 0 };

  function arahkan(kekunci) {
    const [dx, dy] = kekunci.dataset.arah.split(',').map(Number);
    aksi.arah(dx, dy);
  }
  function ulangArah() {
    arahkan(tekan.kekunci);
    tekan.pemasa = setTimeout(ulangArah, SELANG_ULANG);
  }
  function tekanKekunci(kekunci) {
    clearTimeout(tekan.pemasa);
    tekan.kekunci?.classList.remove('ditekan');
    tekan.kekunci = kekunci;
    kekunci.classList.add('ditekan');
    tekan.pemasa = setTimeout(ulangArah, TUNGGU_ULANG);
    arahkan(kekunci);
  }
  function lepasDpad() {
    clearTimeout(tekan.pemasa);
    tekan.kekunci?.classList.remove('ditekan');
    tekan.id = tekan.kekunci = null;
  }
  function kekunciDi(cx, cy) {
    const r = $.dpad.getBoundingClientRect();
    const dx = cx - (r.left + r.width / 2);
    const dy = cy - (r.top + r.height / 2);
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 16) return tekan.kekunci;
    const nama = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'kanan' : 'kiri') : (dy > 0 ? 'bawah' : 'atas');
    return $.dpad.querySelector(`.${nama}`);
  }
  $.dpad.addEventListener('pointerdown', (e) => {
    const kekunci = e.target.closest('[data-arah]');
    if (!kekunci || tekan.id !== null || e.button !== 0) return;
    tekan.id = e.pointerId;
    $.dpad.setPointerCapture(e.pointerId);
    tekanKekunci(kekunci);
  });
  $.dpad.addEventListener('pointermove', (e) => {
    if (e.pointerId !== tekan.id) return;
    const kekunci = kekunciDi(e.clientX, e.clientY);
    if (kekunci !== tekan.kekunci) tekanKekunci(kekunci);
  });
  for (const jenis of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    $.dpad.addEventListener(jenis, (e) => { if (e.pointerId === tekan.id) lepasDpad(); });
  }
  // detail 0 = klik daripada papan kekunci atau pembaca skrin
  $.dpad.addEventListener('click', (e) => {
    const kekunci = e.target.closest('[data-arah]');
    if (kekunci && e.detail === 0) arahkan(kekunci);
  });

  // ---------- Dulang suar: seret atau sentuh ----------
  let seret = null;           // {id, pointerId, x0, y0, aktif, hantu}
  let baruSeret = false;      // telan klik yang menyusul seretan

  function titikKanvas(e) {
    const r = kanvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - OFSET_JARI - r.top];
  }
  function alihHantu(e) {
    seret.hantu.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  }
  function mulaHantu() {
    const hantu = el('div', 'hantu');
    const badan = el('span', 'hantu-cip');
    badan.append(cip.get(seret.id).querySelector('.koord').cloneNode(true));
    hantu.append(el('i'), badan);
    root.append(hantu);
    return hantu;
  }
  function tamatSeret(fasa, e) {
    if (!seret) return;
    const s = seret;
    seret = null;
    cip.get(s.id)?.classList.remove('diseret');
    if (!s.aktif) return;
    s.hantu.remove();
    baruSeret = true;
    aksi.seret(s.id, fasa, ...(e ? titikKanvas(e) : [0, 0]));
  }
  $.dulang.addEventListener('pointerdown', (e) => {
    baruSeret = false;
    const butang = e.target.closest('[data-suar]');
    if (!butang || butang.disabled || seret || e.button !== 0) return;
    butang.setPointerCapture(e.pointerId);
    seret = { id: k.suar.find((s) => String(s.id) === butang.dataset.suar).id, pointerId: e.pointerId, x0: e.clientX, y0: e.clientY, aktif: false, hantu: null };
  });
  $.dulang.addEventListener('pointermove', (e) => {
    if (!seret || e.pointerId !== seret.pointerId) return;
    if (!seret.aktif) {
      if (Math.hypot(e.clientX - seret.x0, e.clientY - seret.y0) < AMBANG_SERET) return;
      seret.aktif = true;
      seret.hantu = mulaHantu();
      cip.get(seret.id).classList.add('diseret');
      tutupArahan();
      alihHantu(e);
      aksi.seret(seret.id, 'mula', ...titikKanvas(e));
      return;
    }
    alihHantu(e);
    aksi.seret(seret.id, 'gerak', ...titikKanvas(e));
  });
  $.dulang.addEventListener('pointerup', (e) => { if (e.pointerId === seret?.pointerId) tamatSeret('tamat', e); });
  for (const jenis of ['pointercancel', 'lostpointercapture']) {
    $.dulang.addEventListener(jenis, (e) => { if (e.pointerId === seret?.pointerId) tamatSeret('batal', e); });
  }
  $.dulang.addEventListener('click', (e) => {
    const butang = e.target.closest('[data-suar]');
    if (!butang || (baruSeret && e.detail > 0)) return;
    aksi.pilihSuar(k.suar.find((s) => String(s.id) === butang.dataset.suar).id);
  });

  function lepasSemua() {
    lepasDpad();
    tamatSeret('batal');
  }
  window.addEventListener('blur', lepasSemua);
  document.addEventListener('visibilitychange', () => { if (document.hidden) lepasSemua(); });

  // ---------- Butang ----------
  const klik = {
    sambung: () => aksi.mulaMisi(k.misiSeterusnya),
    misiRawak: () => aksi.misiRawak(k.skrin === 'menu' ? k.zonDipilih : k.misi.zon),
    togolBantuan: () => { tutupMesej(); aksi.togolBantuan(); },
    hantar: () => aksi.hantarJawapan(),
    bukaJeda: () => bukaLapis('jeda'),
    tutupPanel: () => bukaLapis(null),
    togolArahan: () => { arahanBuka = !arahanBuka; tutupMesej(); lukisArahan(); },
    zumMasuk: () => aksi.zum(1.25),
    zumKeluar: () => aksi.zum(0.8),
    pusatkan: () => aksi.pusatkan(),
    togolPandangan: () => aksi.togolPandangan(),
    imbas: () => aksi.imbas(),
    pergi: () => aksi.pergi(),
    batal: () => aksi.batal(),
    togolBunyi: () => aksi.togolBunyi(),
    ulang: () => { bukaLapis(null); aksi.ulang(); },
    seterusnya: () => aksi.seterusnya(),
    keMenu: () => { bukaLapis(null); aksi.keMenu(); },
    mintaPadam: () => bukaLapis('padam'),
    batalPadam: () => bukaLapis('jeda'),
    sahPadam: () => { bukaLapis(null); aksi.resetKemajuan(); },
    bukaTutorial: () => { selepasAjar = 'jeda'; mulaAjar(); },
    tutorialSeterusnya: () => {
      if (langkahAjar === TUTORIAL.length - 1) return tamatAjar();
      langkahAjar += 1;
      lukisAjar();
    },
    tamatTutorial: () => tamatAjar(),
  };
  root.addEventListener('click', (e) => {
    const misi = e.target.closest('[data-misi]');
    if (misi) return aksi.mulaMisi(misi.dataset.misi);
    const zon = e.target.closest('[data-zon]');
    if (zon) return aksi.pilihZon(zon.dataset.zon);
    const kekunci = e.target.closest('[data-taip]');
    if (kekunci) return aksi.taip(kekunci.dataset.taip);
    const butang = e.target.closest('[data-klik]');
    if (butang) klik[butang.dataset.klik]();
  });
  // Selepas seretan pantas, pelayar boleh menelan klik bagi sentuhan berikutnya walaupun jari
  // turun dan naik pada butang yang sama. Jika klik tidak tiba, kita hantar sendiri sekali sahaja.
  // D-pad tidak termasuk kerana ia bertindak terus pada pointerdown.
  let sentuhan = null;        // {id, butang, x, y}
  let klikTertunda = null;    // {butang, pemasa}
  let klikGanti = null;       // {butang, masa} klik asli yang lewat mesti diabaikan
  root.addEventListener('pointerdown', (e) => {
    const butang = e.pointerType === 'touch' && e.target.closest('button:not([data-arah])');
    sentuhan = butang ? { id: e.pointerId, butang, x: e.clientX, y: e.clientY } : null;
  }, true);
  root.addEventListener('pointercancel', () => { sentuhan = null; }, true);
  root.addEventListener('pointerup', (e) => {
    const s = sentuhan;
    sentuhan = null;
    if (!s || s.id !== e.pointerId || Math.hypot(e.clientX - s.x, e.clientY - s.y) >= AMBANG_SERET) return;
    clearTimeout(klikTertunda?.pemasa);
    klikTertunda = {
      butang: s.butang,
      pemasa: setTimeout(() => {
        klikTertunda = null;
        if (!s.butang.isConnected || s.butang.disabled || !s.butang.offsetParent) return;
        klikGanti = { butang: s.butang, masa: performance.now() };
        s.butang.click();
      }, TUNGGU_KLIK),
    };
  }, true);
  root.addEventListener('click', (e) => {
    if (!e.isTrusted) return;
    const butang = e.target.closest('button');
    if (klikTertunda && klikTertunda.butang === butang) {
      clearTimeout(klikTertunda.pemasa);
      klikTertunda = null;
    }
    if (klikGanti && klikGanti.butang === butang && performance.now() - klikGanti.masa < 400) {
      e.stopPropagation();
      e.preventDefault();
    }
    klikGanti = null;
  }, true);
  // Klik tetikus pada HUD tidak mengambil fokus, jadi Space dan Enter kekal milik permainan.
  $.hud.addEventListener('mousedown', (e) => e.preventDefault());
  root.addEventListener('contextmenu', (e) => { if (!e.target.closest('a')) e.preventDefault(); });
  // Enter/Space pada butang berfokus menekan butang itu sahaja.
  root.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('button, a')) e.stopPropagation();
  });

  // ---------- Panel ----------
  function bukaLapis(nama) {
    lapis = nama;
    lukisPanel();
  }
  function lukisPanel() {
    const nama = lapis ?? (k?.skrin === 'tamat' ? 'tamat' : null);
    if (nama === panelNampak) return;
    if (!panelNampak) fokusAsal = document.activeElement;
    if (nama) lepasSemua();
    panelNampak = nama;
    for (const [n, p] of Object.entries(panel)) p.hidden = n !== nama;
    $.tabir.hidden = !nama;
    $.menu.inert = $.hud.inert = Boolean(nama);
    if (nama) {
      tutupMesej();
      panel[nama].scrollTop = 0;
      const butang = panel[nama].querySelector('[data-fokus]') ?? panel[nama].querySelector('button');
      (inputKekunci ? butang : panel[nama]).focus({ preventScroll: true });
    } else if (fokusAsal?.isConnected && fokusAsal !== document.body) {
      fokusAsal.focus({ preventScroll: true });
    } else {
      document.activeElement?.blur();
    }
  }
  $.tabir.addEventListener('click', (e) => { if (e.target === $.tabir && lapis === 'jeda') bukaLapis(null); });
  window.addEventListener('pointerdown', () => { inputKekunci = false; }, true);
  // Semasa panel terbuka, kekunci tidak sampai ke permainan di belakang.
  window.addEventListener('keydown', (e) => {
    inputKekunci = true;
    if (!panelNampak) return;
    e.stopPropagation();
    if (e.key === 'Escape') {
      if (lapis === 'jeda') bukaLapis(null);
      else if (lapis === 'padam') bukaLapis('jeda');
      else if (lapis === 'tutorial') tamatAjar();
    } else if (e.key === 'Tab') {
      const boleh = [...panel[panelNampak].querySelectorAll('button')].filter((b) => b.offsetParent);
      const i = boleh.indexOf(document.activeElement);
      e.preventDefault();
      boleh[i < 0 ? 0 : (i + (e.shiftKey ? -1 : 1) + boleh.length) % boleh.length].focus();
    }
  }, true);

  function mulaAjar() {
    langkahAjar = 0;
    lukisAjar();
    bukaLapis('tutorial');
  }
  function tamatAjar() {
    bukaLapis(selepasAjar);
    selepasAjar = null;
    aksi.tutorialSelesai();
  }
  function lukisAjar() {
    const t = TUTORIAL[langkahAjar];
    const akhir = langkahAjar === TUTORIAL.length - 1;
    $.ajarNo.textContent = `Cara main ${langkahAjar + 1} / ${TUTORIAL.length}`;
    $.ajarGambar.innerHTML = t.gambar;
    $.ajarTajuk.textContent = t.tajuk;
    $.ajarTeks.textContent = t.teks;
    $.ajarButang.textContent = akhir ? 'Faham' : 'Seterusnya';
    $.ajarLangkau.hidden = akhir;
  }

  // ---------- Mesej ----------
  function mesej({ jenis, teks: isi }) {
    clearTimeout(pemasaMesej);
    tutupArahan();
    const kotak = el('p', `kaca ${jenis}`);
    kotak.innerHTML = ikon({ betul: 'semak', salah: 'amaran', info: 'maklumat' }[jenis]);
    kotak.append(el('span', '', padu(isi)));
    if (k?.skrin === 'main') $.mesej.style.setProperty('--kad-bawah', `${$.kad.getBoundingClientRect().bottom}px`);
    $.mesej.replaceChildren(kotak);
    pemasaMesej = setTimeout(tutupMesej, 2600 + isi.length * 55);
  }
  function tutupMesej() {
    clearTimeout(pemasaMesej);
    $.mesej.replaceChildren();
  }

  // ---------- Arahan ----------
  function lukisArahan() {
    sorok($.arahan, !arahanBuka);
    atribut($.kad, 'aria-expanded', String(arahanBuka));
  }
  function tutupArahan() {
    if (!arahanBuka) return;
    arahanBuka = false;
    lukisArahan();
  }

  // ---------- Lukis menu ----------
  function lukisMenu() {
    const { profil, senaraiMisi, misiSeterusnya, zonDipilih } = k;
    teks($.mLevel, `Level ${profil.level}`);
    teks($.mGelaran, profil.gelaran);
    teks($.mBintang, `${profil.bintangJumlah} / ${profil.bintangMaks}`);
    teks($.mXp, `${profil.xpDalamLevel} / ${profil.xpPerluLevel} XP`);
    atribut($.mBar, 'aria-valuemax', String(profil.xpPerluLevel));
    atribut($.mBar, 'aria-valuenow', String(profil.xpDalamLevel));
    $.mBar.firstElementChild.style.transform = `scaleX(${Math.min(1, profil.xpDalamLevel / profil.xpPerluLevel)})`;

    const seterusnya = senaraiMisi.find((m) => m.id === misiSeterusnya);
    sorok($.mSambung, !seterusnya);
    if (seterusnya) {
      teks($.mSambungA, profil.xp > 0 ? 'Sambung' : 'Mula');
      teks($.mSambungB, `Misi ${seterusnya.nombor}: ${seterusnya.tajuk}`);
    }
    for (const b of jubinZon) {
      const misiZon = senaraiMisi.filter((m) => m.zon === b.dataset.zon);
      const dapat = misiZon.reduce((n, m) => n + m.bintang, 0);
      atribut(b, 'aria-pressed', String(b.dataset.zon === zonDipilih));
      atribut(b, 'aria-label', `${b.querySelector('b').textContent}, ${dapat} daripada ${misiZon.length * 3} bintang`);
      teks(b.querySelector('small span'), `${dapat} / ${misiZon.length * 3}`);
    }
    if (zonLukis !== zonDipilih) binaSenarai();
    for (const [id, baris] of barisMisi) {
      const m = senaraiMisi.find((s) => s.id === id);
      const kini = id === misiSeterusnya;
      const kunci = `${m.terkunci}|${m.bintang}|${kini}`;
      if (kunci === baris.kunci) continue;
      baris.kunci = kunci;
      baris.b.disabled = m.terkunci;
      baris.b.classList.toggle('kini', kini);
      baris.b.setAttribute('aria-label', `Misi ${m.nombor}: ${m.tajuk}. ${m.terkunci ? 'Berkunci' : `${m.bintang} daripada 3 bintang`}`);
      baris.kanan.innerHTML = m.terkunci ? ikon('kunci') : ikon('bintang').repeat(3);
      if (!m.terkunci) [...baris.kanan.children].forEach((s, i) => s.classList.toggle('dapat', i < m.bintang));
    }
  }
  // Senarai misi zon dipilih, satu bahagian bagi setiap modulnya.
  function binaSenarai() {
    zonLukis = k.zonDipilih;
    barisMisi = new Map();
    const zon = ZON.find((z) => z.id === zonLukis);
    $.zNama.textContent = zon.nama;
    $.zRingkas.textContent = zon.ringkas;
    $.modul.classList.toggle('satu', zon.modul.length === 1);
    $.modul.replaceChildren(...zon.modul.map((modul) => {
      const bahagian = el('section');
      if (zon.modul.length > 1) bahagian.append(el('h3', '', MODUL[modul]));
      const ol = el('ol');
      for (const m of k.senaraiMisi.filter((s) => s.zon === zonLukis && s.modul === modul)) ol.append(binaBaris(m));
      bahagian.append(ol);
      return bahagian;
    }));
  }
  function binaBaris(m) {
    const li = el('li');
    const b = el('button', 'misi');
    b.type = 'button';
    b.dataset.misi = m.id;
    const nama = el('span', 'dua');
    nama.append(el('b', '', m.tajuk), el('small', '', TUGAS[m.jenis]));
    const kanan = el('span', 'markah');
    b.append(el('span', 'no', String(m.nombor)), nama, kanan);
    li.append(b);
    barisMisi.set(m.id, { b, kanan, kunci: '' });
    return li;
  }

  // ---------- Lukis HUD ----------
  function butirSasaran(p, namaIkon, label, siap, gred) {
    const e = el('span', `butir ${gred}${siap ? ' siap' : ''}`);
    e.innerHTML = ikon(siap ? 'semak' : namaIkon);
    e.append(el('span', 'sr', siap ? `${label}, selesai` : label), koordinat(p));
    return e;
  }
  function lukisSasaran() {
    const { misi, sasaran, suar, gerbangBuka, graf, jarak, portal } = k;
    const kunci = JSON.stringify([
      misi.id, misi.jenis, misi.destinasi, sasaran, suar.map((s) => s.selesai), gerbangBuka, graf?.nama, jarak?.a, jarak?.b, portal?.petunjuk,
    ]);
    if (kunci === kunciSasaran) return;
    kunciSasaran = kunci;
    const isi = [];
    if (misi.jenis === 'letak') {
      const siap = suar.filter((s) => s.selesai).length;
      const e = el('span', 'butir ayat');
      e.innerHTML = ikon('suar');
      e.append(el('span', '', `${siap} / ${suar.length} suar diletak`));
      isi.push(e);
    } else if (misi.jenis === 'graf') {
      const bentuk = graf.bentuk === 'bentuk';
      const e = el('span', `butir ${bentuk ? 'ayat' : 'agung'}`);
      e.innerHTML = ikon('graf');
      e.append(bentuk ? el('span', '', graf.nama) : persamaan(graf.nama));
      isi.push(e);
    } else if (misi.jenis === 'jarak') {
      for (const label of ['A', 'B']) {
        const e = el('span', 'butir hujung');
        e.append(el('b', 'label', label), koordinat(jarak[label.toLowerCase()]));
        isi.push(e);
      }
    } else if (misi.jenis === 'portal') {
      portal.petunjuk.forEach((ayat, i) => {
        const e = el('span', 'klu');
        e.append(el('b', '', String(i + 1)), el('span', '', padu(ayat)));
        isi.push(e);
      });
    } else {
      if (misi.destinasi) {
        isi.push(butirSasaran(misi.destinasi, gerbangBuka ? 'gerbangBuka' : 'kunci', gerbangBuka ? 'Gerbang terbuka' : 'Gerbang berkunci', false, 'agung'));
      }
      const gred = !misi.destinasi && sasaran.length === 1 ? 'agung' : 'kecil';
      for (const s of sasaran) isi.push(butirSasaran(s, misi.jenis === 'cari' ? 'sasaran' : 'hablur', misi.jenis === 'cari' ? 'Cari di' : 'Kutip di', s.selesai, gred));
    }
    $.kSasaran.replaceChildren(...isi);
  }

  function denyut(e, warna) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.animate([{ backgroundColor: warna }, { backgroundColor: 'transparent' }], { duration: 320, easing: 'ease-out' });
  }
  function lukisMeter() {
    const { posisiPapar: p } = k;
    for (const [paksi, nilai] of [['x', fmtNombor(p.x)], ['y', fmtNombor(p.y)]]) {
      const n = $[`n${paksi}`];
      if (n.textContent === nilai) continue;
      const pertama = n.textContent === '';
      n.textContent = nilai;
      if (!pertama) denyut($[`m${paksi}`], paksi === 'x' ? 'rgba(53, 230, 255, .34)' : 'rgba(181, 140, 255, .34)');
    }
    const lokasi = namaLokasi(p);
    teks($.lokasi, lokasi);
    const sebutan = `x ${fmtNombor(p.x)}, y ${fmtNombor(p.y)}, ${lokasi}`;
    if (sebutan === $.suara.dataset.kata) return;
    $.suara.dataset.kata = sebutan;
    clearTimeout(pemasaSuara);
    pemasaSuara = setTimeout(() => { $.suara.textContent = sebutan; }, 450);
  }

  function lukisTindakan() {
    const { misi, pilihan, posisi, suarDipilih, graf, portal } = k;
    const letak = misi.jenis === 'letak';
    const diPortal = !pilihan && Boolean(portal?.diPortal);
    sorok($.imbas, misi.jenis !== 'cari' || Boolean(pilihan));
    sorok($.pergi, !pilihan && !diPortal);
    sorok($.batal, !pilihan && !(letak && suarDipilih !== null));
    let petunjuk = '';
    if (pilihan) {
      if ($.pergi.disabled === pilihan.boleh) $.pergi.disabled = !pilihan.boleh;
      if (pilihan.tindakan === 'letak') teks($.pergiTeks, pilihan.boleh ? 'Letak di sini' : 'Pilih suar dahulu');
      else if (pilihan.tindakan === 'plot') teks($.pergiTeks, 'Plot di sini');
      else if (pilihan.tindakan === 'masuk') teks($.pergiTeks, 'Masuk portal');
      else if (pilihan.boleh) teks($.pergiTeks, 'Pergi');
      else if (fmt(pilihan) === fmt(posisi)) teks($.pergiTeks, 'Kamu di sini');
      else teks($.pergiTeks, misi.jenis === 'navigasi' ? 'Tiada laluan lurus' : 'Tidak boleh dituju');
      const ke = { pergi: `ke ${fmt(pilihan)}`, masuk: fmt(pilihan), plot: fmt(pilihan) }[pilihan.tindakan];
      teks($.pergiKoord, (pilihan.boleh && ke) || '');
    } else if (diPortal) {
      $.pergi.disabled = false;
      teks($.pergiTeks, 'Masuk portal');
      teks($.pergiKoord, fmt(posisi));
    } else if (letak) {
      petunjuk = suarDipilih === null ? 'Seret suar ke satah, atau sentuh satu suar.' : 'Sekarang sentuh titiknya pada satah.';
    } else if (misi.jenis === 'navigasi') {
      petunjuk = 'Sentuh titik sebaris untuk bergerak terus.';
    } else if (misi.jenis === 'portal') {
      petunjuk = 'Pilih portal yang memenuhi semua petunjuk.';
    } else if (graf) {
      petunjuk = petunjukGraf(graf);
    }
    teks($.petunjuk, petunjuk);
    sorok($.petunjuk, !petunjuk);
  }

  function petunjukGraf({ fasa, bentuk, titik, dari }) {
    if (fasa === 'plot') return bentuk === 'bentuk' ? 'Sentuh kedudukan titik pada satah.' : 'Cari nilai y, kemudian sentuh titiknya.';
    if (fasa !== 'sambung') return '';
    if (bentuk !== 'bentuk') return dari === null ? 'Seret melalui semua titik, dari hujung ke hujung.' : `Teruskan dari ${fmt(titik[dari])}.`;
    return dari === null ? 'Seret garis dari titik ke titik, ikut turutan huruf.' : `Dari ${titik[dari].label}, seret ke titik seterusnya.`;
  }

  // Bentuk: senarai titik berlabel. Garis dan lengkung: jadual nilai x dan y.
  function lukisTitik() {
    const { graf, pilihan } = k;
    const jadual = graf.bentuk !== 'bentuk';
    const pilihX = jadual && graf.fasa === 'plot' ? pilihan?.x : undefined;
    const kunci = JSON.stringify([k.misi.id, graf.titik, graf.fasa, graf.dari, pilihX]);
    if (kunci === kunciTitik) return;
    kunciTitik = kunci;
    $.titik.classList.toggle('jadual', jadual);
    const n = graf.titik.length;
    $.titik.style.setProperty('--n', String(n));
    $.titik.style.setProperty('--lajur-n', String(n <= 4 ? n : n <= 6 ? 3 : 4));
    const isi = graf.titik.map((t, i) => {
      const li = el('li', t.selesai ? 'siap' : '');
      const nilai = nilaiTitik(t);
      if (jadual) li.append(el('b', 'x', nilai.x), el('b', 'y', nilai.y));
      else li.append(el('b', 'label', t.label), koordinatTeks(nilai));
      li.append(el('span', 'sr', t.selesai ? 'sudah diplot' : 'belum diplot'));
      li.classList.toggle('kini', graf.fasa === 'sambung' ? i === graf.dari : t.x === pilihX);
      return li;
    });
    if (jadual) {
      const kepala = el('li', 'kepala');
      kepala.append(el('b', 'x', 'x'), el('b', 'y', 'y'));
      isi.unshift(kepala);
    }
    $.titik.replaceChildren(...isi);
  }

  function lukisJawab() {
    const { teks: angka, akar, betul, bantuan, nampak } = k.jarak;
    teks($.jNilai, angka || '?');
    $.jawapan.classList.toggle('kosong', !angka);
    $.jawapan.classList.toggle('berakar', akar);
    $.jawapan.classList.toggle('betul', betul);
    atribut($.jawapan, 'aria-label', angka ? `Jawapan ${akar ? 'punca kuasa dua ' : ''}${angka} unit` : 'Jawapan belum diisi');
    $.hantar.disabled = !angka || betul;
    $.bantu.disabled = betul;
    atribut($.bantu, 'aria-pressed', String(bantuan));
    // Bantuan pada titik tersembunyi mengehadkan bintang, jadi beritahu sebelum ditekan.
    sorok($.bantuNota, nampak || bantuan);
    for (const b of $.pad.children) {
      if (b.dataset.taip === 'akar') atribut(b, 'aria-pressed', String(akar));
      if (b.disabled !== betul) b.disabled = betul;
    }
  }

  function lukisDulang() {
    for (const [id, b] of cip) {
      if (k.suar.some((s) => s.id === id && b.dataset.koord === fmt(s))) continue;
      if (seret?.id === id) tamatSeret('batal');
      b.remove();
      cip.delete(id);
    }
    for (const s of k.suar) {
      let b = cip.get(s.id);
      if (!b) {
        b = el('button', 'kaca cip');
        b.type = 'button';
        b.dataset.suar = s.id;
        b.dataset.koord = fmt(s);
        b.innerHTML = `<span class="cip-ikon">${ikon('suar')}${ikon('semak')}</span>`;
        b.append(koordinat(s));
        $.dulang.append(b);
        cip.set(s.id, b);
      }
      if (b.disabled !== s.selesai) b.disabled = s.selesai;
      atribut(b, 'aria-pressed', String(s.id === k.suarDipilih));
      atribut(b, 'aria-label', `Suar ${fmt(s)}${s.selesai ? ', sudah diletak' : ''}`);
    }
  }

  function lukisHud() {
    const { misi, langkah, silap, graf } = k;
    const susun = SUSUN[misi.jenis];
    const pusingan = k.jarak ?? k.portal;
    atribut($.hud, 'data-jenis', misi.jenis);
    atribut($.hud, 'data-susun', susun);
    teks($.kTajuk, misi.rawak ? misi.tajuk : `${misi.nombor}. ${misi.tajuk}`);
    teks($.arahan, padu(misi.arahan));
    lukisSasaran();
    const letak = misi.jenis === 'letak';
    let maju = ['', ''];
    if (graf?.fasa === 'plot') maju = [`${graf.titik.filter((t) => t.selesai).length} / ${graf.titik.length}`, ' titik'];
    else if (graf) maju = [`${graf.disambung} / ${graf.jumlahGaris}`, ' garis'];
    else if (pusingan) maju = [`${pusingan.nombor} / ${pusingan.jumlah}`, ''];
    teks($.kPusingan, maju[0]);
    teks($.kUnit, maju[1]);
    const berlangkah = susun === 'dpad' && !pusingan;
    teks($.kLangkah, berlangkah ? `Langkah ${langkah}${misi.hadLangkah ? ` / ${misi.hadLangkah}` : ''}` : '');
    $.kLangkah.classList.toggle('ralat', Boolean(misi.hadLangkah) && misi.hadLangkah - langkah <= BAKI_AMARAN);
    // Kad graf, jarak dan portal penuh, jadi silap duduk di sebelah tajuk dan tinggi kad tidak berubah.
    const silapAtas = Boolean(graf ?? pusingan);
    teks($.kSilap, !silapAtas && (silap || letak) ? `Silap ${silap}` : '');
    $.kSilap.classList.toggle('ralat', silap > 0);
    teks($.kSilapAtas, silapAtas && silap ? `Silap ${silap}` : '');
    sorok($.dpad, susun !== 'dpad');
    sorok($.dulang, !letak);
    sorok($.titik, !graf);
    sorok($.jawab, susun !== 'pad');
    sorok($.pad, susun !== 'pad');
    sorok($.tindakan, susun === 'pad');
    if (letak) lukisDulang();
    if (graf) lukisTitik();
    if (k.jarak) lukisJawab();
    lukisMeter();
    lukisTindakan();
    const atas = k.pandangan === 'atas';
    teks($.pandangan, atas ? '3D' : 'Atas');
    atribut($.pandangan, 'aria-label', atas ? 'Tukar ke pandangan 3D' : 'Tukar ke pandangan atas');
  }

  // ---------- Lukis panel ----------
  function lukisJeda() {
    const main = k.skrin !== 'menu';
    teks($.jTajuk, main ? 'Jeda' : 'Tetapan');
    teks($.jSambungTeks, main ? 'Sambung main' : 'Kembali ke menu');
    sorok($.jSambung.querySelector('svg'), !main);
    sorok($.jUlang, !main);
    sorok($.jMenu, !main);
    sorok($.jPadam, main);
    atribut($.jBunyi, 'aria-checked', String(k.bunyi));
    if ($.jBunyiIkon.dataset.hidup !== String(k.bunyi)) {
      $.jBunyiIkon.dataset.hidup = String(k.bunyi);
      $.jBunyiIkon.innerHTML = ikon(k.bunyi ? 'bunyi' : 'bisu');
    }
    teks($.jBunyiTeks, k.bunyi ? 'Hidup' : 'Mati');
  }

  const NOTA = {
    letak: ['Semua suar tepat pada cubaan pertama.', 'Untuk 3 bintang, letak semua suar tanpa silap.'],
    graf: ['Semua titik dan garis tepat pada cubaan pertama.', 'Untuk 3 bintang, plot dan sambung tanpa silap.'],
    jarak: ['Semua jarak tepat pada cubaan pertama.', 'Untuk 3 bintang, jawab semua soalan tanpa silap.'],
    portal: ['Setiap portal tepat pada cubaan pertama.', 'Untuk 3 bintang, semak setiap petunjuk sebelum masuk.'],
  };
  function notaHasil({ berjaya, bintang, langkahMin, silap }, jenis) {
    if (!berjaya) return `Laluan paling pendek ialah ${langkahMin} langkah. Rancang dahulu, kemudian bergerak.`;
    if (jenis === 'jarak' && bintang === 2 && silap === 0) return 'Tiada silap. Untuk 3 bintang, jawab titik tersembunyi tanpa Bantuan.';
    if (NOTA[jenis]) return NOTA[jenis][bintang === 3 ? 0 : 1];
    return bintang === 3 ? 'Tepat, tanpa langkah berlebihan.' : `Untuk 3 bintang, siapkan dalam ${langkahMin} langkah tanpa silap.`;
  }
  function lukisHasil() {
    if (k.keputusan === kunciHasil) return;
    kunciHasil = k.keputusan;
    const { misi, profil, keputusan: h } = k;
    const kuantiti = {
      letak: ['Suar', k.suar.length], graf: ['Titik', k.graf?.titik.length], jarak: ['Soalan', k.jarak?.jumlah], portal: ['Portal', k.portal?.jumlah],
    }[misi.jenis];
    $.hMisi.textContent = misi.rawak ? misi.tajuk : `Misi ${misi.nombor}: ${misi.tajuk}`;
    $.hTajuk.textContent = h.berjaya ? 'Misi selesai' : 'Had langkah habis';
    panel.tamat.classList.toggle('gagal', !h.berjaya);
    $.hBintang.hidden = !h.berjaya;
    $.hBintang.setAttribute('aria-label', `${h.bintang} daripada 3 bintang`);
    [...$.hBintang.children].forEach((s, i) => s.classList.toggle('dapat', i < h.bintang));
    $.hXp.textContent = h.berjaya ? `+${h.xpDapat} XP` : '';
    $.hNaik.textContent = h.levelNaik ? `Naik ke Level ${h.levelNaik}: ${profil.gelaran}` : '';
    const angka = kuantiti ? [kuantiti, ['Silap', h.silap]]
      : [['Langkah', h.langkah], ['Paling sedikit', h.langkahMin], ['Silap', h.silap]];
    $.hAngka.replaceChildren(...angka.map(([nama, nilai]) => {
      const d = el('div');
      d.append(el('dt', '', nama), el('dd', '', nilai));
      return d;
    }));
    $.hNota.textContent = notaHasil(h, misi.jenis);
    let [nama, gambar, tindakan] = ['Misi seterusnya', 'pergi', 'seterusnya'];
    if (!h.berjaya) [nama, gambar, tindakan] = ['Cuba lagi', 'ulang', 'ulang'];
    else if (misi.rawak || !h.seterusnya) [nama, gambar, tindakan] = ['Misi Rawak', 'rawak', 'misiRawak'];
    $.hUtama.innerHTML = ikon(gambar);
    $.hUtama.append(el('span', '', nama));
    $.hUtama.dataset.klik = tindakan;
    $.hUlang.hidden = !h.berjaya;
  }

  function sudahBertindak(s) {
    return !s?.misi || s.langkah > 0 || s.silap > 0 || Boolean(s.pilihan) || s.suarDipilih !== null
      || Boolean(s.jarak && (s.jarak.teks || s.jarak.bantuan || s.jarak.akar || s.jarak.nombor > 1)) || Boolean(s.graf && s.graf.fasa !== 'plot');
  }
  // Mesej lama tidak patut menutup satah apabila pemain sudah memilih titik atau menaip jawapan baharu.
  function cubaSemula(dulu) {
    const { pilihan, jarak } = k;
    return Boolean(pilihan && !dulu?.pilihan) || Boolean(jarak?.teks && jarak.teks !== dulu?.jarak?.teks);
  }
  function papar(keadaan) {
    const dulu = k;
    k = keadaan;
    const menu = k.skrin === 'menu';
    if (dulu?.skrin !== k.skrin) {
      lepasSemua();
      root.dataset.skrin = k.skrin;
      sorok($.menu, !menu);
      sorok($.hud, menu);
      if (menu) {
        $.menu.scrollTop = 0;
        tutupMesej();
      }
    }
    if (menu) {
      lukisMenu();
    } else {
      const misiBaharu = k.skrin === 'main' && (dulu?.skrin !== 'main' || dulu.misi?.id !== k.misi.id);
      if (misiBaharu) {
        tutupMesej();
        arahanBuka = true;
        lukisArahan();
      } else if (sudahBertindak(k) && !sudahBertindak(dulu)) {
        // Selepas pemain mula bertindak, arahan hanya kekal jika dibuka semula melalui kad.
        tutupArahan();
      }
      if (cubaSemula(dulu)) tutupMesej();
      lukisHud();
    }
    lukisJeda();
    if (k.skrin === 'tamat' && k.keputusan) lukisHasil();
    lukisPanel();
  }

  // Ruang (px CSS) yang ditutup UI pada setiap sisi, supaya satah dibingkai di bahagian bebas.
  function inset() {
    const w = root.clientWidth;
    const h = root.clientHeight;
    const rebah = matchMedia('(orientation: landscape)').matches;
    const kotak = (e) => e.getBoundingClientRect();
    if (!k || k.skrin === 'menu') {
      return rebah
        ? { top: 0, right: 0, bottom: h - kotak($.muka).bottom - $.menu.scrollTop, left: kotak($.dok).right }
        : { top: kotak($.jenama).bottom + $.menu.scrollTop, right: 0, bottom: h - kotak($.dok).top - $.menu.scrollTop, left: 0 };
    }
    // Dalam landskap, dua lajur tepi sama lebar dan kad mengisi lajur kiri.
    return rebah
      ? { top: 8, right: w - kotak(SUSUN[k.misi.jenis] === 'pad' ? $.pad : $.baca).left, bottom: 8, left: kotak($.kad).right }
      : { top: kotak($.kad).bottom, right: 0, bottom: h - kotak($.alat).top, left: 0 };
  }

  return { papar, mesej, inset, tunjukTutorial: mulaAjar };
}
