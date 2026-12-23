'use strict';
/* =================== TerokaMath SK · ENJIN SLAID NOTA ===================
   Dikongsi semua bab Sekolah Rendah. Untuk guru mengajar di hadapan kelas: slaid 1280x720 diskala ikut skrin.
   Setiap bab: index.html (muat nota.css, nota.js, bab.js) dan bab.js (BAB, A, SUB, kemudian mulaNota()).
   Panduan penuh: sk/PANDUAN.md */
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="b1000" viewBox="0 0 60 60"><path d="M4 18 20 4h36v36L40 56H4z" fill="#F2606E"/><path d="M4 18 20 4h36L40 18z" fill="#FF9AA3"/><path d="M40 18 56 4v36L40 56z" fill="#C93647"/><path d="M7.6 18v38M4 21.8h36M11.2 18v38M4 25.6h36M14.8 18v38M4 29.4h36M18.4 18v38M4 33.2h36M22 18v38M4 37h36M25.6 18v38M4 40.8h36M29.2 18v38M4 44.6h36M32.8 18v38M4 48.4h36M36.4 18v38M4 52.2h36" stroke="#C93647" stroke-width=".7"/></symbol>
<symbol id="b100" viewBox="0 0 50 50"><rect x="2" y="2" width="46" height="46" rx="4" fill="#5AA9F0"/><path d="M6.6 2v46M2 6.6h46M11.2 2v46M2 11.2h46M15.8 2v46M2 15.8h46M20.4 2v46M2 20.4h46M25 2v46M2 25h46M29.6 2v46M2 29.6h46M34.2 2v46M2 34.2h46M38.8 2v46M2 38.8h46M43.4 2v46M2 43.4h46" stroke="#1668B8" stroke-width=".7"/></symbol>
<symbol id="b10" viewBox="0 0 12 60"><rect x="1" y="1" width="10" height="58" rx="3" fill="#6CCB7E"/><path d="M1 7h10M1 13h10M1 19h10M1 25h10M1 30h10M1 36h10M1 42h10M1 48h10M1 53h10" stroke="#1F7A3A" stroke-width="1.3"/></symbol>
<symbol id="b1" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="3" fill="#FFB25C" stroke="#B65200" stroke-width="1.5"/></symbol>
<symbol id="katak" viewBox="0 0 60 50"><ellipse cx="30" cy="33" rx="22" ry="15" fill="#4FB83D"/><ellipse cx="30" cy="37" rx="13" ry="9" fill="#D6F5B8"/><circle cx="18" cy="15" r="9" fill="#4FB83D"/><circle cx="42" cy="15" r="9" fill="#4FB83D"/><circle cx="18" cy="14" r="5" fill="#fff"/><circle cx="42" cy="14" r="5" fill="#fff"/><circle cx="19" cy="14" r="2.6" fill="#23304A"/><circle cx="41" cy="14" r="2.6" fill="#23304A"/><path d="M22 29q8 7 16 0" stroke="#23304A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M8 46h12M40 46h12" stroke="#2F8A22" stroke-width="5" stroke-linecap="round"/></symbol>
</defs></svg>
<div class="tingkap"><div class="app">
 <div class="awan a"></div><div class="awan b"></div><div class="bkt"></div><div class="bkt b"></div>
 <header><button class="ik" id="rumah" type="button"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8M6 9v11h12V9"/></svg></button>
  <div class="kpl"><div><b id="nm"></b><span id="sp"></span></div><div class="laluan"><i></i></div></div>
  <button class="ik" id="ulang" type="button" aria-label="Ulang slaid ini"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg></button>
  <button class="ik" id="bunyi" type="button"></button>
  <button class="ik" id="penuh" type="button" aria-label="Skrin penuh"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button></header>
 <main class="pentas" id="pentas"></main>
 <footer>
  <svg class="tapir" id="tapir" viewBox="0 0 140 130" role="img" aria-label="Tapi si tapir"><ellipse cx="70" cy="122" rx="46" ry="7" fill="#00000022"/><path d="M30 118V84c0-22 18-36 40-36s40 14 40 36v34z" fill="#fff"/><path d="M30 118V98h22v20zM88 118V98h22v20z" fill="#2B3148"/><path d="M34 26 42 8q12 2 14 16zM106 26 98 8Q86 10 84 24z" fill="#2B3148"/><path d="M42 16l4-3q5 3 5 9zM98 16l-4-3q-5 3-5 9z" fill="#F7A6B8"/><ellipse cx="70" cy="48" rx="42" ry="34" fill="#2B3148"/><path d="M52 58q0-14 18-14t18 14v18q0 12-10 12-6 0-8-4-2 4-8 4-10 0-10-12z" fill="#4A5272"/><circle cx="66" cy="80" r="2.4" fill="#1B2034"/><circle cx="75" cy="80" r="2.4" fill="#1B2034"/><circle cx="50" cy="42" r="9" fill="#fff"/><circle cx="90" cy="42" r="9" fill="#fff"/><circle cx="51" cy="43" r="5" fill="#1B2034"/><circle cx="89" cy="43" r="5" fill="#1B2034"/><circle cx="53" cy="41" r="1.8" fill="#fff"/><circle cx="91" cy="41" r="1.8" fill="#fff"/><circle cx="40" cy="57" r="6" fill="#F7A6B8" opacity=".75"/><circle cx="100" cy="57" r="6" fill="#F7A6B8" opacity=".75"/></svg>
  <div class="cakap" id="cakap" role="status" aria-live="polite"></div>
  <div class="nav"><button class="bt" id="blk" type="button">Balik</button><button class="bt u" id="trs" type="button">Seterusnya</button></div>
 </footer>
</div>
</div>`);
const $ = q => document.querySelector(q), P = $('#pentas');
const f = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const KLS = ['r', 't', 'p', 's'], TMP = ['ribu', 'ratus', 'puluh', 'sa'], KUASA = [1000, 100, 10, 1];
const digit = n => String(n).padStart(4, '0').split('').map(Number);
const SAT = ['sifar', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan'];
function sebutan(n) {
  if (n === 10000) return [['sepuluh ribu', 'r']];
  const [r, t, p, s] = digit(n), k = [];
  if (r) k.push([r === 1 ? 'seribu' : SAT[r] + ' ribu', 'r']);
  if (t) k.push([t === 1 ? 'seratus' : SAT[t] + ' ratus', 't']);
  if (p === 1) k.push([s === 0 ? 'sepuluh' : s === 1 ? 'sebelas' : SAT[s] + ' belas', 'p']);
  else { if (p) k.push([SAT[p] + ' puluh', 'p']); if (s) k.push([SAT[s], 's']); }
  return k.length ? k : [['sifar', 's']];
}
/* Nombor besar (Tahun 4 ke atas, hingga 999 999): warnaB digit berwarna, kataB perkataan biasa */
const KLSB = ['rr', 'pr', 'r', 't', 'p', 's'], TMPB = ['ratus ribu', 'puluh ribu', 'ribu', 'ratus', 'puluh', 'sa'];
const warnaB = n => { const d = String(n).split(''), L = d.length; return d.map((x, i) => `<span class="${KLSB[6 - L + i]}">${x}</span>${L > 3 && L - i === 4 ? ' ' : ''}`).join(''); };
const kataB = n => { const r = Math.floor(n / 1000), b = n % 1000; return [r && (r === 1 ? 'seribu' : kataTeks(r) + ' ribu'), (b || !r) && kataTeks(b)].filter(Boolean).join(' '); };
const kataTeks = n => sebutan(n).map(k => k[0]).join(' ');
const kataHTML = n => sebutan(n).map(([k, c]) => `<span class="${c}">${k}</span>`).join(' ');
const warna = n => { const d = String(n).split(''); return d.map((x, i) => `<span class="${KLS[4 - d.length + i]}">${x}</span>${d.length === 4 && i === 0 ? ' ' : ''}`).join(''); };

/* ---------- bunyi ---------- */
let senyap = false, ac;
try { senyap = localStorage.getItem('terokamath-sk-senyap') === '1'; } catch (e) {}
function ton(...nada) {
  if (senyap) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    nada.forEach((h, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .11; o.type = 'triangle'; o.frequency.value = h; g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24); });
  } catch (e) {}
}
// Suara: Melayu, atau Indonesia jika peranti tiada suara Melayu. Tiada kedua-duanya: senyap sahaja.
function sebut(n) {
  if (senyap || !window.speechSynthesis) return;
  const v = speechSynthesis.getVoices(), s = v.find(x => /^ms/i.test(x.lang)) || v.find(x => /^id/i.test(x.lang));
  if (!s) return;
  const u = new SpeechSynthesisUtterance(kataTeks(n)); u.voice = s; u.lang = s.lang; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const IK = d => `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${d}</svg>`;
function lukisBunyi() { const b = $('#bunyi'); b.innerHTML = IK(senyap ? '<path d="M17 9l5 6M22 9l-5 6"/>' : '<path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a9 9 0 0 1 0 12"/>'); b.setAttribute('aria-label', senyap ? 'Hidupkan bunyi' : 'Tutup bunyi'); }
$('#bunyi').onclick = () => { senyap = !senyap; try { localStorage.setItem('terokamath-sk-senyap', senyap ? '1' : '0'); } catch (e) {} if (senyap && window.speechSynthesis) speechSynthesis.cancel(); lukisBunyi(); ton(660); };

/* ---------- maskot & bintang ---------- */
let raya = false, maju = null;
function cakap(t) { $('#cakap').innerHTML = t; }
function gaya(k) { const m = $('#tapir'); m.classList.remove('suka', 'alamak'); void m.getBoundingClientRect(); m.classList.add(k); }
const PUJI = ['Hebat!', 'Pandai!', 'Syabas!', 'Betul!'];
function betul(t) { ton(523, 659, 784); gaya('suka'); cakap(t || PUJI[kini % PUJI.length]); }
function silap(t) { ton(220, 196); gaya('alamak'); cakap(t || 'Cuba lagi!'); }
function siap(t) {
  betul(t); $('#trs').classList.add('lagi');
  if (!raya) { raya = true; hujan(16); }
}
function hujan(n) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const w = ['#FF5D73', '#FFC21A', '#3FA7F5', '#58C458', '#B57BFF'];
  for (let i = 0; i < n; i++) { const e = document.createElement('i'); e.className = 'cf'; e.style.cssText = `left:${(i + .5) / n * 100}%;background:${w[i % 5]};--x:${(i % 3 - 1) * 60}px;animation-delay:${i % 5 * .08}s`; document.body.append(e); setTimeout(() => e.remove(), 2400); }
}
const kocok = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const blok = (id, n, w, h) => Array.from({ length: n }, () => `<svg class="muncul" width="${w}" height="${h}" aria-hidden="true"><use href="#${id}"/></svg>`).join('');
const papar = h => { P.insertAdjacentHTML('beforeend', h); return P.lastElementChild; };
const klik = (q, fn) => P.querySelectorAll(q).forEach((b, i) => b.onclick = () => fn(b, i));
const goyang = b => { b.classList.add('salah'); setTimeout(() => b.classList.remove('salah'), 650); };

/* ---------- komponen: penerangan guru, selangkah demi selangkah ---------- */
function belajar(langkah) {
  let i = 0;
  const buka = () => { const x = langkah[i++]; if (typeof x === 'function') x(); else papar(`<div class="muncul baris">${x}</div>`); };
  buka();
  maju = () => { if (i >= langkah.length) return false; buka(); ton(520 + i * 60); if (i === langkah.length) $('#trs').classList.add('lagi'); return true; };
}
const H = (t, k = '') => `<div class="hasil ${k}">${t}</div>`, B = h => `<div class="besar">${h}</div>`;
// Slaid penutup subtopik: isi penting untuk murid salin
function ingat(baris) { belajar([() => papar(`<div class="ingat"><div>${baris[0]}</div></div>`), ...baris.slice(1).map(b => () => P.querySelector('.ingat').insertAdjacentHTML('beforeend', `<div>${b}</div>`))]); }
/* ---------- komponen: soalan pilihan ---------- */
// soalan: [[teks, jawapan, pilihan, petunjuk]]
function soal(soalan, atas = '') {
  let q = 0; const ini = kini;
  if (atas) papar(atas);
  const w = papar('<div style="display:contents"></div>');
  const tanya = () => { const [t, j, p, tip] = soalan[q]; w.innerHTML = `<div class="tny">${t}</div><div class="baris">${p.map(x => `<button type="button" class="kad${p.some(y => String(y).length > 9) ? " kata" : ""}" data-v="${x}">${x}</button>`).join('')}</div>`;
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (w.dataset.k) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(tip); } w.dataset.k = 1; b.classList.add('ok');
      if (++q === soalan.length) siap(); else { betul(); setTimeout(() => { if (kini !== ini) return; delete w.dataset.k; tanya(); }, 1300); } }); };
  tanya();
}
/* ---------- komponen: kad jawapan (murid jawab dahulu, guru buka) ---------- */
function bukaKad(kad) {
  const b = new Set();
  papar(`<div class="baris">${kad.map(([d]) => `<button type="button" class="kad sebut"><span>${d}</span></button>`).join('')}</div>`);
  klik('.sebut', (k, i) => { if (b.has(i)) return; b.add(i); k.classList.add('pilih'); k.insertAdjacentHTML('beforeend', `<small class="muncul">${kad[i][1]}</small>`); ton(600 + i * 60); if (b.size === kad.length) siap(); });
}
/* ---------- komponen: isi petak kosong ---------- */
// barisan: senarai petak; {k: jawapan} = kosong. pilihan: kad jawapan. Petak diisi dari kiri.
function isi({ barisan, pilihan, antara = '', petak = x => x, tamat }) {
  const kos = barisan.filter(b => b && b.k !== undefined);
  let j = 0;
  papar(`<div class="baris">${barisan.map((b, i) => (i && antara ? `<span class="tmb">${antara}</span>` : '') + (b.k !== undefined ? `<span class="lb kos">?</span>` : `<span class="lb">${petak(b)}</span>`)).join('')}</div>`);
  const L = [...P.lastElementChild.querySelectorAll('.kos')]; L[0].classList.add('kini');
  const w = papar(`<div class="baris">${kocok(pilihan).map(p => `<button type="button" class="kad kata" data-v="${p}">${petak(p)}</button>`).join('')}</div>`);
  w.querySelectorAll('button').forEach(b => b.onclick = () => {
    if (j >= kos.length || b.disabled) return;
    if (b.dataset.v !== String(kos[j].k)) { goyang(b); return silap(); }
    L[j].className = 'lb muncul'; L[j].style.background = '#C9F2C2'; L[j].innerHTML = b.innerHTML; b.disabled = true; b.style.visibility = 'hidden'; j++;
    if (j < kos.length) { L[j].classList.add('kini'); betul(); } else { w.remove(); tamat(); }
  });
}

/* ---------- komponen: garis nombor ---------- */
function garis(a, b, langkah, tanda) {
  const x = n => 50 + (n - a) / (b - a) * 800, n = Math.round((b - a) / langkah);
  return { x, svg: isiDlm => `<svg class="garis" viewBox="0 0 900 150" role="img" aria-label="Garis nombor ${f(a)} hingga ${f(b)}"><path d="M20 90H880" stroke="#23304A" stroke-width="5" stroke-linecap="round"/>${Array.from({ length: n + 1 }, (_, i) => { const v = a + i * langkah; return `<path d="M${x(v)} 78v24" stroke="#23304A" stroke-width="4"/>${tanda(v) ? `<text x="${x(v)}" y="134" text-anchor="middle" font-size="28">${f(v)}</text>` : ''}`; }).join('')}${isiDlm}</svg>` };
}

/* ---------- menu, slaid dan navigasi ---------- */
let kini = 0, sub = -1, no = 0; // kini naik setiap kali slaid dilukis: pemasa slaid lama tahu ia sudah basi
function bersih(w) { kini++; raya = false; maju = null; if (window.speechSynthesis) speechSynthesis.cancel(); document.body.style.background = w; $('#trs').classList.remove('lagi'); }
/* Halaman bab: susunan sama dengan bab SMK (bar atas, tab, kad subtopik). Tambah kandungan Latihan dan Games di mkISI. */
let mkMod = null; const mkMula = {}; // latihan.js: mod semasa dan pemula tab
const mkM = document.body.appendChild(document.createElement('div')); mkM.id = 'muka';
const mkTAB = [['nota', 'NOTA', '<path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z"/>'], ['latihan', 'LATIHAN', '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'], ['games', 'GAMES', '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>']];
const mkWK = ['#0284C7', '#059669', '#EA580C', '#7C3AED', '#DB2777', '#0F766E', '#B45309', '#4F46E5'], mkIkon = (d, z = 22) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const mkGelap = () => { try { const m = localStorage.getItem('mathmotion-mode'); return m ? m !== 'cerah' : !matchMedia('(prefers-color-scheme: light)').matches; } catch (e) { return false; } };
const mkAkan = (nm, ayat) => `<div class="mk-kosong">${$('#tapir').outerHTML.replace(' id="tapir"', '')}<b>${nm} akan datang</b><span>${ayat}</span></div>`;
const mkISI = {
  nota: b => `<div class="mk-grid${SUB.length > 6 ? ' b4' : ''}">${SUB.map((s, i) => `<button type="button" class="mk-kad" style="--c:${mkWK[i % 8]};--w:${s.w}"><span class="mk-top"><span class="mk-no">${b}.${i + 1}</span><span class="mk-bil">${s.s.length} slaid</span></span><b class="mk-nm">${s.nama}</b><span class="si" aria-hidden="true">${s.i}</span></button>`).join('')}</div>`,
  latihan: () => mkAkan('Latihan', 'Buat masa ini, guna Nota dahulu.'),
  games: () => mkAkan('Games', 'Buat masa ini, guna Nota dahulu.')
};
function menu(t = 'nota') {
  bersih(''); sub = -1; mkMod = null; $('#blk').textContent = 'Balik'; $('#blk').disabled = false; P.innerHTML = ''; document.body.classList.add('menu'); const [th, b] = BAB.label.match(/\d+/g), g = mkGelap(), x = mkTAB.find(k => k[0] === t);
  mkM.className = 'y' + th + (g ? ' gelap' : '');
  mkM.innerHTML = `<div class="mk-bar"><a class="mk-logo" href="/" aria-label="Kembali ke TerokaMath (semua bab)"><svg class="logoM" width="40" height="40" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#15162A"/><circle cx="256" cy="256" r="178" fill="none" stroke="#2B2C4A" stroke-width="14"/><polygon points="256,62 290,222 256,256 222,222" fill="#2EE6A6"/><polygon points="450,256 290,290 256,256 290,222" fill="#FF8A3D"/><polygon points="256,450 222,290 256,256 290,290" fill="#B57BFF"/><polygon points="62,256 222,222 256,256 222,290" fill="#FFC93C"/><circle cx="256" cy="256" r="24" fill="#FFFFFF"/></svg></a><a class="mk-jen" href="/" tabindex="-1" aria-hidden="true"><b>Teroka<i>Math</i></b><small><b>Bab ${b}</b> : ${BAB.tajuk}</small></a>
<nav class="mk-tab" aria-label="Tab utama">${mkTAB.map(([k, n, d]) => `<button type="button" data-tab="${k}"${k === t ? ' aria-current="page"' : ''}>${mkIkon(d)}<span>${n}</span></button>`).join('')}</nav>
<div class="mk-end"><button type="button" class="mk-ib" id="mk-mod" aria-label="${g ? 'Tukar ke mod cerah' : 'Tukar ke mod gelap'}">${mkIkon(g ? '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>' : '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', 20)}</button><button type="button" class="mk-ib mk-fs" id="mk-fs" aria-label="Skrin penuh"${document.documentElement.requestFullscreen ? '' : ' hidden'}>${mkIkon('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', 20)}</button></div></div>
<main class="mk-isi"><p class="mk-eb">BAB ${b} · TAHUN ${th}</p><h1>${BAB.tajuk}</h1><p class="mk-ld">${t === 'nota' ? 'Pilih subtopik untuk mula mengajar.' : t === 'latihan' ? 'Pilih subtopik. Setiap set ada 10 soalan.' : 'Pilih cara bermain yang sesuai dengan kelas hari ini.'}</p>${mkISI[t](b)}</main>`;
  mkM.querySelectorAll('[data-tab]').forEach(e => e.onclick = () => menu(e.dataset.tab)); mkM.querySelectorAll('.mk-kad').forEach((e, i) => e.onclick = () => (mkMula[t] || (x => pergi(x, 0)))(i));
  mkM.querySelector('#mk-mod').onclick = () => { try { localStorage.setItem('mathmotion-mode', g ? 'cerah' : 'gelap'); } catch (e) {} menu(t); }; mkM.querySelector('#mk-fs').onclick = () => $('#penuh').click();
  mkM.scrollTop = 0; history.replaceState(null, '', t === 'nota' ? '#menu' : '#' + t);
}
function pergi(a, i) {
  if (a < 0) return menu(); const u = SUB[a]; if (i < 0 || i >= u.s.length) return menu();
  sub = a; no = i; mkMod = null; $('#blk').textContent = 'Balik'; $('#blk').disabled = false; $('#ulang').setAttribute('aria-label', 'Ulang slaid ini'); const s = A[u.s[i]]; bersih(u.w); document.body.classList.remove('menu');
  P.innerHTML = `<h1 class="tj">${s.tj}</h1>`; cakap(s.c); s.m();
  $('#nm').textContent = `${a + 1}. ${u.nama}`; $('#sp').textContent = `${i + 1}/${u.s.length} · SP ${s.sp}`; $('.laluan i').style.width = (i + 1) / u.s.length * 100 + '%';
  $('#trs').textContent = i === u.s.length - 1 ? 'Tamat' : 'Seterusnya'; $('#rumah').setAttribute('aria-label', 'Senarai subtopik'); history.replaceState(null, '', `#s${a + 1}-${i + 1}`);
}
const depan = () => { if (mkMod) return mkMod.depan(); if (sub >= 0 && !(maju && maju())) pergi(sub, no + 1); }, balik = () => { if (mkMod) return mkMod.balik(); if (sub >= 0) pergi(sub, no - 1); };
$('#trs').onclick = depan; $('#blk').onclick = balik; $('#ulang').onclick = () => mkMod ? mkMod.ulang() : pergi(sub, no);
$('#rumah').onclick = () => { if (mkMod) mkMod.rumah(); else if (sub >= 0) menu(); else location.href = '/'; };
$('#penuh').onclick = () => { const d = document; (d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen().then(() => screen.orientation?.lock?.('landscape').catch(() => {})))?.catch(() => cakap('Skrin penuh tidak dibenarkan di sini.')); };
if (!document.documentElement.requestFullscreen) $('#penuh').hidden = true;
addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'PageDown') depan(); if (e.key === 'ArrowLeft' || e.key === 'PageUp') balik(); });
if (window.speechSynthesis) speechSynthesis.getVoices();
/* Komputer, TV dan telefon melintang: slaid 1280x720. Telefon tegak: halaman 560 lebar yang boleh ditatal, isi disusun semula oleh susunHP. */
const APP = document.querySelector('.app'), adaHP = () => document.body.classList.contains('hp');
const skala = () => {
  const hp = innerWidth <= 700 && innerHeight > innerWidth, sk = hp ? innerWidth / 560 : Math.min(innerWidth / 1280, innerHeight / 720), w = hp ? 560 : 1280, h = hp ? innerHeight / sk : 720;
  document.body.classList.toggle('hp', hp); document.documentElement.style.setProperty('--sk', sk); APP.style.cssText = hp ? `width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px` : ''; susunHP();
};
const ubahHP = []; let slaidHP = -1;
function setHP(e, o) { for (const k in o) { ubahHP.push([e, k, e.style[k]]); e.style[k] = o[k]; } }
function susunHP() {
  while (ubahHP.length) { const [e, k, v] = ubahHP.pop(); e.style[k] = v; }
  if (!adaHP() || document.body.classList.contains('menu')) return;
  const skl = APP.getBoundingClientRect().width / 560, lebar = e => e.getBoundingClientRect().width / skl, px = v => parseFloat(v) || 0, kls = x => (x.getAttribute('class') || '').split(' ')[0];
  const kecil = (e, had) => { const w = Math.max(e.offsetWidth || 0, e.scrollWidth || 0); if (w <= had + 1) return; let z = had / w;
    setHP(e, { maxWidth: 'none', flexShrink: '0', zoom: z }); if (e.scrollWidth > e.offsetWidth + 1 && ![...e.children].some(x => getComputedStyle(x).position === 'absolute')) setHP(e, { width: 'max-content' });
    for (let i = 0; i < 3; i++) { const n = Math.max(lebar(e), e.scrollWidth * z); if (n <= had + 1) break; z *= had / n; e.style.zoom = z; } };
  const muat = (e, had) => {
    if (e.namespaceURI !== 'http://www.w3.org/1999/xhtml') { // SVG
      const w = lebar(e); if (w > had + 1) e.getAttribute('viewBox') ? setHP(e, { width: had + 'px', height: 'auto', maxWidth: 'none' }) : setHP(e, { zoom: had / w }); return;
    }
    if (e.matches('.lz')) { if (e.offsetWidth > had + 1) kecil(e, had); return; } // bentuk lazim: kecilkan sebagai satu unit supaya lajur tidak lari
    const c = getComputedStyle(e), A = [...e.children].filter(x => getComputedStyle(x).display !== 'none');
    if (c.display === 'inline' || !A.length) return kecil(e, had);
    if (/table/.test(c.display) || A.some(x => getComputedStyle(x).position === 'absolute')) return kecil(e, had);
    const g = px(c.columnGap), tepi = px(c.paddingLeft) + px(c.paddingRight) + px(c.borderLeftWidth) + px(c.borderRightWidth);
    if (/flex/.test(c.display) && c.flexDirection.startsWith('row')) {
      const bungkus = c.flexWrap !== 'nowrap', titik = A.some(x => /^[.,]$/.test(x.textContent.trim())), petak = titik || !A.some(x => x.matches('button,svg') || x.querySelector('button')), rantai = A.some(x => x.matches('.anr,.mst')); // rantai a → b → c: kekal sebaris
      const lama = A.map(x => x.style.flexShrink); A.forEach(x => { x.style.flexShrink = 0; }); const W = A.map(x => lebar(x)), jum = W.reduce((a, b) => a + b, 0) + g * (A.length - 1); A.forEach((x, i) => { x.style.flexShrink = lama[i]; });
      if (jum > had - tepi + 1 && (rantai || !(bungkus && !(petak && (titik || Math.max(...W) < 150 && jum < (had - tepi) * 1.8))))) { if (!titik && !rantai && Math.max(...W) >= 150 && (jum > (had - tepi) * 1.18 || A.some(x => x.matches('.pdk') || x.querySelector('.pdk')))) setHP(e, { flexWrap: 'wrap', justifyContent: 'center', rowGap: Math.min(Math.max(g, 10), 18) + 'px' }); else { setHP(e, { width: 'max-content', flexWrap: 'nowrap' }); A.forEach(x => setHP(x, { flexShrink: '0' })); return kecil(e, had); } }
    } else if (/grid/.test(c.display)) {
      const K = c.gridTemplateColumns.split(' ').map(px), jum = K.reduce((a, b) => a + b, 0) + g * (K.length - 1);
      if (jum > had - tepi + 1) { const baris = Math.ceil(A.length / K.length), sama = A.every(x => kls(x) === kls(A[0]) && x.tagName === A[0].tagName);
        if ((baris === 1 || sama && A[0].tagName !== 'SPAN') && Math.max(...K) >= 110) setHP(e, { gridTemplateColumns: `repeat(${Math.max(1, Math.floor((had - tepi + g) / (Math.max(...K) + g))) },minmax(0,max-content))`, gridAutoFlow: 'row', justifyContent: 'center' }); else return kecil(e, had); }
    }
    if (lebar(e) > had + 1) setHP(e, { width: had + 'px', minWidth: '0', maxWidth: 'none' });
    const dlm = (e.clientWidth || had) - px(c.paddingLeft) - px(c.paddingRight); A.forEach(x => muat(x, dlm)); if (e.scrollHeight > e.clientHeight + 6 && c.overflowY === 'visible') setHP(e, { height: 'auto', maxHeight: 'none' }); kecil(e, had);
  };
  // kiraan lazim: telefon boleh ditatal, jadi tidak perlu dikecilkan ikut tinggi slaid
  P.querySelectorAll('.kr svg.lz').forEach(s => setHP(s, { height: s.viewBox.baseVal.height * 1.35 + 'px', width: 'auto', maxWidth: 'none' }));
  // nombor besar tidak terputus di hujung baris
  document.querySelectorAll('.cakap,.pentas .ingat,.pentas .ayt,.pentas .tny,.pentas .tmb,.pentas .soal,.pentas .hasil').forEach(e => { const t = document.createTreeWalker(e, 4); while (t.nextNode()) { const v = t.currentNode.data, n = v.replace(/(\d) (?=(?:\d{3}(?!\d)|(?:cm|mm|km|m|kg|g|mℓ|ℓ|sen|saat|minit|jam|hari|minggu|bulan|tahun|dekad|abad|Januari|Februari|Mac|April|Mei|Jun|Julai|Ogos|September|Oktober|November|Disember)(?![\wℓ])))/g, '$1\u00a0').replace(/(\d\u00a0(?:cm|mm|km|m|kg|g|mℓ|ℓ|sen|saat|minit|jam|hari|minggu|bulan|tahun|dekad|abad)) (?=\d+ ?\u00a0?(?:cm|mm|km|m|kg|g|mℓ|ℓ|sen|saat|minit|jam|hari|minggu|bulan|tahun|dekad|abad)(?![\wℓ]))/g, '$1\u00a0'); if (n !== v) t.currentNode.data = n; } });
  [...P.children].forEach(e => { if (!e.matches('.tj,.lt')) muat(e, 532); });
  // anak panah: tunjuk ke bawah bila bahagian seterusnya turun ke baris lain
  P.querySelectorAll('.arw,.apn').forEach(x => { const n = x.nextElementSibling, q = x.previousElementSibling, b = x.getBoundingClientRect(); if (n && b.width && getComputedStyle(x).rotate === 'none' && (n.getBoundingClientRect().top >= b.bottom - 2 || q && q.getBoundingClientRect().bottom <= b.top + 2)) setHP(x, { rotate: '90deg', margin: '4px calc(50% - 30px)' }); });
  // anak panah di hadapan kerja yang turun ke baris sendiri: letak di atasnya, tunjuk ke bawah
  P.querySelectorAll('.apn:first-child,.arw:first-child').forEach(x => { const k = x.parentElement, q = k !== P && k.previousElementSibling, b = k.getBoundingClientRect(); if (q && b.width && /flex/.test(getComputedStyle(k).display) && b.top >= q.getBoundingClientRect().bottom - 2) { setHP(k, { flexDirection: 'column', flexBasis: '100%' }); setHP(x, { rotate: '90deg', margin: '6px 0' }); } });
  // tanda + − × ÷ = yang tertinggal di hujung baris: letak sebaris sendiri di tengah
  P.querySelectorAll('*').forEach(x => { if (x.children.length || !/^[+−×÷=]$/.test(x.textContent.trim()) || !/flex/.test(getComputedStyle(x.parentElement).display) || getComputedStyle(x.parentElement).flexWrap === 'nowrap') return; const n = x.nextElementSibling, q = x.previousElementSibling?.previousElementSibling, b = x.getBoundingClientRect(); if (n && b.width && !(q && q.getBoundingClientRect().bottom > b.top) && n.getBoundingClientRect().top >= b.bottom - 2) setHP(x, { margin: `0 calc(50% - ${Math.ceil(lebar(x) / 2) + 1}px)` }); });
  P.querySelectorAll('.lt-g,.lt-j,.lt-kn').forEach(k => { const c = getComputedStyle(k), had = k.clientWidth - px(c.paddingLeft) - px(c.paddingRight); [...k.children].forEach(x => { if (!x.matches('.lt-j,.lt-q')) muat(x, had); }); });
  // nombor bercampur yang terputus (8 | 4/5): balut supaya nombor bulat dan pecahan sebaris
  document.querySelectorAll('.cakap .pc,.pentas .pc').forEach(k => { const c = k.previousSibling, m = c?.nodeType === 3 && /(?<![\d.])\d+\s?$/.exec(c.data); if (!m || /flex|grid/.test(getComputedStyle(k.parentElement).display)) return;
    const R = document.createRange(); R.setStart(c, m.index); R.setEnd(c, m.index + 1); const r = R.getBoundingClientRect(); if (!r.width || k.getBoundingClientRect().top < r.bottom - 2) return;
    const w = document.createElement('span'); w.style.whiteSpace = 'nowrap'; w.append(c.splitText(m.index)); k.before(w); w.append(k); });
  // label terapung yang terkeluar ke tepi: kecilkan bahagian itu
  const p = P.getBoundingClientRect(), tgh = p.left + p.width / 2;
  [...P.children].forEach(e => { const j = Math.max(0, ...[...e.querySelectorAll('*')].filter(x => !(x instanceof SVGElement) && getComputedStyle(x).position === 'absolute').map(x => { const b = x.getBoundingClientRect(); return b.width ? Math.max(b.right - tgh, tgh - b.left) : 0; })); if (j > p.width / 2 + 1) setHP(e, { zoom: (+getComputedStyle(e).zoom || 1) * (p.width / 2 - 4) / j }); });
  // tulisan dalam rajah lebar jadi terlalu kecil: ajak pusingkan telefon
  P.classList.toggle('kecil', [...P.querySelectorAll('svg text')].some(t => t.textContent.trim() && t.getBoundingClientRect().width && parseFloat(getComputedStyle(t).fontSize) * (t.getScreenCTM()?.a || 1) < 9));
}
const lihatHP = new MutationObserver(r => {
  if (!adaHP() || r.every(x => x.type === 'attributes' && x.target instanceof SVGElement)) return; susunHP(); lihatHP.takeRecords(); if (slaidHP !== kini) { slaidHP = kini; P.scrollTop = 0; return; }
  const b = r.flatMap(x => x.target === P ? [...x.addedNodes] : []).filter(n => n.isConnected && n.scrollIntoView).pop(); if (b && P.scrollHeight > P.clientHeight + 4) b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});
lihatHP.observe(P, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] }); lihatHP.observe(document.querySelector('.cakap'), { childList: true, characterData: true, subtree: true });
addEventListener('resize', skala); skala();
function mulaNota() {
  lukisBunyi(); const m = location.hash.match(/^#s(\d)-(\d+)$/); m && SUB[m[1] - 1] ? pergi(m[1] - 1, m[2] - 1) : menu(mkTAB.some(k => '#' + k[0] === location.hash) ? location.hash.slice(1) : 'nota');
}
