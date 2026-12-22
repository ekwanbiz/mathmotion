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
</div><div class="pusing">Pusingkan telefon untuk slaid lebih besar</div>`);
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
const BHG = ['Nota', 'Latihan', 'Game'];
function menu(t = 0) {
  bersih('#8FD8F7'); sub = -1; document.body.classList.add('menu'); $('#nm').textContent = BAB.label; $('#sp').textContent = ''; $('.laluan i').style.width = 0; $('#rumah').setAttribute('aria-label', 'Kembali ke TerokaMath');
  P.innerHTML = `<h1 class="tj">${BAB.tajuk}</h1><div class="bhg" role="group" aria-label="Bahagian">${BHG.map((x, i) => `<button type="button" aria-pressed="${i === t}">${x}</button>`).join('')}</div>${t ? `<div class="nanti"><b>${BHG[t]} akan datang</b><span>Buat masa ini, guna Nota dahulu.</span></div>` : `<div class="subs">${SUB.map((s, i) => `<button type="button" class="sb" style="--w:${s.w}"><span class="si" aria-hidden="true">${s.i}</span><b>${i + 1}. ${s.nama}</b></button>`).join('')}</div>`}`;
  klik('.bhg button', (b, i) => menu(i)); klik('.sb', (b, i) => pergi(i, 0)); cakap(t ? 'Nantikan!' : 'Pilih subtopik.'); history.replaceState(null, '', '#menu');
}
function pergi(a, i) {
  if (a < 0) return menu(); const u = SUB[a]; if (i < 0 || i >= u.s.length) return menu();
  sub = a; no = i; const s = A[u.s[i]]; bersih(u.w); document.body.classList.remove('menu');
  P.innerHTML = `<h1 class="tj">${s.tj}</h1>`; cakap(s.c); s.m();
  $('#nm').textContent = `${a + 1}. ${u.nama}`; $('#sp').textContent = `${i + 1}/${u.s.length} · SP ${s.sp}`; $('.laluan i').style.width = (i + 1) / u.s.length * 100 + '%';
  $('#trs').textContent = i === u.s.length - 1 ? 'Tamat' : 'Seterusnya'; $('#rumah').setAttribute('aria-label', 'Senarai subtopik'); history.replaceState(null, '', `#s${a + 1}-${i + 1}`);
}
const depan = () => { if (sub >= 0 && !(maju && maju())) pergi(sub, no + 1); }, balik = () => { if (sub >= 0) pergi(sub, no - 1); };
$('#trs').onclick = depan; $('#blk').onclick = balik; $('#ulang').onclick = () => pergi(sub, no);
$('#rumah').onclick = () => { if (sub >= 0) menu(); else location.href = '/'; };
$('#penuh').onclick = () => { const d = document; (d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen().then(() => screen.orientation?.lock?.('landscape').catch(() => {})))?.catch(() => cakap('Skrin penuh tidak dibenarkan di sini.')); };
if (!document.documentElement.requestFullscreen) $('#penuh').hidden = true;
addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'PageDown') depan(); if (e.key === 'ArrowLeft' || e.key === 'PageUp') balik(); });
if (window.speechSynthesis) speechSynthesis.getVoices();
const skala = () => document.documentElement.style.setProperty('--sk', Math.min(innerWidth / 1280, innerHeight / 720));
addEventListener('resize', skala); skala();
function mulaNota() {
  lukisBunyi(); const m = location.hash.match(/^#s(\d)-(\d+)$/); m && SUB[m[1] - 1] ? pergi(m[1] - 1, m[2] - 1) : menu();
}
