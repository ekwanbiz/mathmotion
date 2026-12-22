'use strict';
/* Tahun 3 · Tajuk 1: Nombor Bulat hingga 10 000. Susunan dan nombor ikut buku teks Jilid 1 hlm 1–24.
   Untuk guru mengajar di kelas: 8 subtopik (SUB, di bawah). Slaid "belajar" didedah selangkah demi selangkah dengan Seterusnya,
   diikuti aktiviti yang murid buat di hadapan. sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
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
  const tanya = () => { const [t, j, p, tip] = soalan[q]; w.innerHTML = `<div class="tny">${t}</div><div class="baris">${p.map(x => `<button type="button" class="kad${String(x).length > 9 ? " kata" : ""}" data-v="${x}">${x}</button>`).join('')}</div>`;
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

/* ==================== SLAID ==================== */
const A = {
kenal: { tj: 'Sebut Nombor', sp: '1.1.1', hlm: 2, c: 'Tekan kad. Sebut nombor!', m() {
  papar(`<div class="baris">${[3589, 1000, 4230, 1013].map(n => `<button type="button" class="kad sebut" data-n="${n}"><span>${warna(n)}</span></button>`).join('')}</div>`);
  const b = new Set();
  klik('.sebut', k => { const n = +k.dataset.n; if (!b.has(n)) { b.add(n); k.classList.add('pilih'); k.insertAdjacentHTML('beforeend', `<small class="muncul">${kataHTML(n)}</small>`); } ton(600 + b.size * 60); sebut(n); if (b.size === 4) siap(); });
} },
padan: { tj: 'Padankan', sp: '1.1.1', hlm: 2, c: 'Tekan angka, kemudian perkataan.', m() {
  const N = [8000, 6502, 9104, 7031]; let a = null, j = 0;
  papar(`<div class="baris">${N.map(n => `<button type="button" class="kad a" data-n="${n}">${f(n)}</button>`).join('')}</div>`);
  papar(`<div class="baris">${kocok(N).map(n => `<button type="button" class="kad kata b" data-n="${n}">${kataTeks(n)}</button>`).join('')}</div>`);
  klik('.a', b => { if (b.disabled) return; P.querySelectorAll('.a').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); sebut(+b.dataset.n); });
  klik('.b', b => { if (b.disabled) return; if (!a) return cakap('Pilih angka dahulu.');
    if (a.dataset.n !== b.dataset.n) { goyang(b); return silap(); }
    [a, b].forEach(x => { x.classList.remove('pilih'); x.classList.add('ok'); x.disabled = true; }); b.innerHTML = kataHTML(+b.dataset.n); a = null; ++j === 4 ? siap() : betul(); });
} },
ribu: { tj: '10 Ratus', sp: '1.1.2', hlm: 5, c: 'Tambah ratus sampai 10!', m() {
  let n = 1;
  papar('<div class="ratusan"></div>'); papar('<div class="besar t" style="font-size:clamp(48px,7cqw,84px)"></div>'); papar('<button type="button" class="bt u" id="tb">+ 1 ratus</button>');
  const R = P.children[1], B = P.children[2], lukis = () => { R.innerHTML = blok('b100', n, 66, 66); B.textContent = f(n * 100); }; lukis();
  $('#tb').onclick = () => { n++; ton(400 + n * 45); lukis();
    if (n === 10) { $('#tb').remove(); setTimeout(() => { if (!R.isConnected) return; R.style.display = 'block'; R.innerHTML = blok('b1000', 1, 150, 150); B.className = 'hasil'; B.style.fontSize = ''; B.innerHTML = '<span class="t">10 ratus</span> = <span class="r">1 ribu</span>'; siap(); }, 700); } };
} },
bina: { tj: 'Bina Nombor', sp: '1.1.2', hlm: 5, c: '', m() {
  const SASAR = [2050, 1108, 4000]; let q = 0, d = [0, 0, 0, 0];
  const U = [['b1000', 40, 40], ['b100', 34, 34], ['b10', 10, 50], ['b1', 18, 18]];
  papar('<div class="hasil" id="ss"></div>');
  papar(`<div class="tiang">${TMP.map((t, i) => `<div class="tg"><h3 class="${KLS[i]}">${t}</h3><div class="isi"></div><div class="n ${KLS[i]}">0</div><div class="pm"><button type="button" data-i="${i}" data-a="-1" aria-label="Kurang ${t}">−</button><button type="button" data-i="${i}" data-a="1" aria-label="Tambah ${t}">+</button></div></div>`).join('')}</div>`);
  const baru = () => { d = [0, 0, 0, 0]; $('#ss').innerHTML = `Bina ${warna(SASAR[q])}`; cakap(`Bina ${f(SASAR[q])}. Tekan +`); lukis(); };
  const lukis = () => P.querySelectorAll('.tg').forEach((t, i) => { t.querySelector('.isi').innerHTML = blok(U[i][0], d[i], U[i][1], U[i][2]); t.querySelector('.n').textContent = d[i]; });
  let kunci = false;
  klik('.pm button', b => { if (kunci) return; const i = +b.dataset.i, v = d[i] + +b.dataset.a; if (v < 0 || v > 9) return; d[i] = v; ton(420 + v * 40); lukis();
    const n = d.reduce((a, x, k) => a + x * KUASA[k], 0);
    if (n === SASAR[q]) { kunci = true; sebut(n); $('#ss').innerHTML = kataHTML(n); if (++q === SASAR.length) siap(); else { betul(); setTimeout(() => { if (!$('#ss')) return; kunci = false; baru(); }, 1700); } } });
  baru();
} },
nilai: { tj: 'Nilai Digit', sp: '1.4.1', hlm: 7, c: 'Tekan setiap digit.', m() {
  const D = digit(1247), b = new Set();
  papar(`<div class="baris">${D.map((x, i) => `<button type="button" class="dg ${KLS[i]}"><b>${x}</b><span></span></button>`).join('')}</div>`);
  klik('.dg', (k, i) => { k.querySelector('span').innerHTML = `${TMP[i]}<br>${f(D[i] * KUASA[i])}`; k.style.background = '#FFF3B0'; b.add(i); ton(500 + i * 80); cakap(`Digit ${D[i]}: tempat ${TMP[i]}, nilai ${f(D[i] * KUASA[i])}.`);
    if (b.size === 4 && !P.querySelector('.hasil')) { papar(`<div class="hasil">${D.map((x, j) => `<span class="${KLS[j]}">${f(x * KUASA[j])}</span>`).join(' + ')}</div>`); siap(); } });
} },
cerakin: { tj: 'Cerakin 6 035', sp: '1.4.2', hlm: 7, c: 'Isi petak kosong.', m() {
  papar(`<div class="besar" style="font-size:clamp(48px,7cqw,84px)">${warna(6035)}</div>`);
  isi({ barisan: ['6 ribu', '0 ratus', { k: '3 puluh' }, '5 sa'], pilihan: ['3 ratus', '3 puluh', '3 sa'], antara: '+', petak: x => `<span>${x}</span>`, tamat() {
    betul('Sekarang, nilai digit!');
    isi({ barisan: [{ k: '6 000' }, '0', { k: '30' }, '5'], pilihan: ['6 000', '600', '30', '3'], antara: '+', petak: x => `<span>${x}</span>`, tamat: () => { P.querySelectorAll('.lb').forEach((l, i) => l.classList.add(KLS[i % 4])); siap(); } });
  } });
} },
banding: { tj: 'Mana Lebih Banyak?', sp: '1.1.2', hlm: 9, c: 'Mana lebih banyak?', m() {
  papar(`<div class="baris"><button type="button" class="kad sebut" data-n="967"><svg width="92" height="60" viewBox="0 0 92 60" aria-hidden="true"><path d="M14 40Q14 8 44 8t30 32z" fill="#E63946"/><path d="M44 8v32" stroke="#FFC21A" stroke-width="7"/><path d="M8 40h76q6 10-8 10H14Q4 50 8 40z" fill="#1D3F8F"/></svg><span>${f(967)}</span><small>topi</small></button>
  <button type="button" class="kad sebut" data-n="1835"><svg width="92" height="60" viewBox="0 0 92 60" aria-hidden="true"><path d="M12 4v54" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/><path d="M15 6h66v34H15z" fill="#fff"/><path d="M15 6h66v5H15zM15 16h66v5H15zM15 26h66v5H15zM15 36h66v4H15z" fill="#D62839"/><path d="M15 6h34v20H15z" fill="#1D3F8F"/><circle cx="30" cy="16" r="7" fill="#FFC21A"/><circle cx="33" cy="16" r="6" fill="#1D3F8F"/><circle cx="39" cy="16" r="4" fill="#FFC21A"/></svg><span>${f(1835)}</span><small>bendera</small></button></div>`);
  let s = false;
  klik('.sebut', k => { if (s) return; if (k.dataset.n !== '1835') { goyang(k); return silap('Kira bilangan digit!'); } s = true; k.classList.add('ok');
    P.querySelectorAll('small').forEach((x, i) => x.innerHTML = i ? '4 digit' : '3 digit'); papar(`<div class="hasil">1 835 lebih besar daripada 967</div>`); siap('4 digit lebih besar!'); });
} },
kecil: { tj: 'Mana Lebih Kecil?', sp: '1.1.2', hlm: 9, c: 'Banding dari ribu. Tekan!', m() {
  const A = digit(1835), B = digit(1249); let j = 0;
  papar(`<table><tr>${TMP.map((t, i) => `<th class="${KLS[i]}">${t}</th>`).join('')}</tr>${[A, B].map(R => `<tr>${R.map((x, i) => `<td><button type="button" class="tutup" data-i="${i}" aria-label="Buka ${TMP[i]}">${x}</button></td>`).join('')}</tr>`).join('')}</table>`);
  klik('td button', b => { const i = +b.dataset.i; if (i < j || j > 1) return; if (i !== j) { goyang(b); return silap(j ? 'Sekarang ratus.' : 'Ribu dahulu!'); }
    P.querySelectorAll(`td button[data-i="${i}"]`).forEach(x => { x.className = 'aktif ' + KLS[i]; }); j++; ton(560);
    if (j === 1) return cakap('Ribu sama. Tekan ratus!');
    P.querySelectorAll('.tutup').forEach(x => x.className = ''); cakap('2 ratus dan 8 ratus. Mana lebih kecil?');
    papar(`<div class="baris"><button type="button" class="kad q">1 835</button><button type="button" class="kad q">1 249</button></div>`);
    klik('.q', (k, n) => { if (!n) { goyang(k); return silap('Lihat ratus.'); } k.parentElement.outerHTML = '<div class="hasil">1 249 lebih kecil daripada 1 835</div>'; siap(); }); });
} },
susun: { tj: 'Susun Nombor', sp: '1.1.2', hlm: 11, c: 'Menaik: tekan yang paling kecil dahulu.', m(N = [3000, 3100, 2800, 2900]) {
  let naik = true, u;
  const mula = () => { P.querySelectorAll(':scope>:not(.tj)').forEach(e => e.remove()); u = [...N].sort((a, b) => naik ? a - b : b - a); let j = 0;
    papar('<div class="tangga"></div>'); papar(`<div class="baris">${N.map(n => `<button type="button" class="kad" data-n="${n}">${f(n)}</button>`).join('')}</div>`);
    P.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (+b.dataset.n !== u[j]) { goyang(b); return silap(naik ? 'Cari yang lebih kecil!' : 'Cari yang lebih besar!'); }
      P.querySelector('.tangga').insertAdjacentHTML('beforeend', `<div class="muncul" style="height:${40 + N.filter(x => x <= u[j]).length * 15}%">${f(u[j])}</div>`); b.style.visibility = 'hidden'; b.disabled = true; ton(480 + (naik ? j : 3 - j) * 90);
      if (++j === 4) { P.lastElementChild.remove(); papar(`<div class="hasil">Tertib ${naik ? 'menaik' : 'menurun'}</div>`);
        if (naik) { betul(); naik = false; setTimeout(() => { if (kini !== ini) return; mula(); cakap('Menurun: tekan yang paling besar dahulu.'); }, 1800); } else siap(); } }); };
  const ini = kini; mula();
} },
lompat: { tj: 'Bilang & Lompat', sp: '1.3.1', hlm: 12, c: 'Pilih, kemudian Lompat!', m() {
  const C = [[5821, 1, 'satu-satu'], [5821, 10, 'sepuluh-sepuluh'], [5840, -5, 'lima-lima'], [5826, 6, 'enam-enam'], [5730, 100, 'seratus-seratus'], [7930, -1000, 'seribu-seribu']];
  let c = 0, j = 0; const T = 4;
  papar(`<div class="baris" style="gap:8px">${C.map(([, l, t], i) => `<button type="button" class="bt pl">${l > 0 ? 'Menaik' : 'Menurun'} ${t}</button>`).join('')}</div>`);
  papar('<div style="width:100%;display:flex;justify-content:center"></div>'); papar('<button type="button" class="bt u" id="lp">Lompat!</button>');
  const G = P.children[2], X = i => { const k = C[c][1] > 0 ? i : T - i; return 90 + k * 180; };
  const lukis = () => { P.querySelectorAll('.pl').forEach((b, i) => { b.classList.toggle('on', i === c); b.setAttribute('aria-pressed', i === c); });
    G.innerHTML = `<svg class="garis" viewBox="0 0 900 190" role="img" aria-label="Garis nombor"><path d="M20 130H880" stroke="#23304A" stroke-width="5" stroke-linecap="round"/>${Array.from({ length: T + 1 }, (_, i) => `<path d="M${X(i)} 118v24" stroke="#23304A" stroke-width="4"/><text x="${X(i)}" y="176" text-anchor="middle" font-size="34" data-t="${i}" opacity="${i ? 0 : 1}">${f(C[c][0] + i * C[c][1])}</text>`).join('')}<g class="g" style="transform:translate(${X(0) - 45}px,46px)"><use href="#katak" width="90" height="75"/></g></svg>`; $('#lp').disabled = false; };
  klik('.pl', (b, i) => { c = i; j = 0; lukis(); ton(500); cakap(`Mula dari ${f(C[c][0])}.`); });
  $('#lp').onclick = () => { if (j >= T) return; j++; G.querySelector('.g').style.transform = `translate(${X(j) - 45}px,46px)`; G.querySelector(`[data-t="${j}"]`).setAttribute('opacity', 1); ton(400 + (C[c][1] > 0 ? j : T - j) * 70);
    const n = C[c][0] + j * C[c][1]; sebut(n); cakap(`${C[c][1] > 0 ? '+' : '−'}${f(Math.abs(C[c][1]))} → ${f(n)}`); if (j === T) { $('#lp').disabled = true; siap('Hebat! Cuba yang lain.'); } };
  lukis();
} },
anggar: { tj: 'Lebih atau Kurang?', sp: '1.5.1', hlm: 15, c: 'Bekas 2 ialah 1 500 g. Bekas 1 pula?', m() {
  const balang = (n, h, t) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><span>Bekas ${n}</span><svg width="130" viewBox="0 0 130 180" role="img" aria-label="Bekas ${n}"><rect x="28" y="4" width="74" height="20" rx="6" fill="#E63946"/><rect x="12" y="24" width="106" height="152" rx="20" fill="#ffffffc0" stroke="#fff" stroke-width="6"/><path d="M15 ${172 - h}q26-9 50 0t50 0V160q0 13-13 13H28q-13 0-13-13z" fill="#F4E3C1"/></svg><div class="lb" id="k${n}" style="min-width:0;font-size:clamp(17px,2cqw,26px);min-height:52px">${t}</div></div>`;
  papar(`<div class="baris" style="align-items:flex-end;flex-wrap:nowrap">${balang(1, 50, '?')}${balang(2, 72, '1 500 g')}${balang(3, 144, '?')}</div>`);
  papar(`<div class="baris"><button type="button" class="kad kata">kurang daripada 1 500 g</button><button type="button" class="kad kata">lebih daripada 1 500 g</button></div>`);
  let q = 0;
  klik('.kad', (b, i) => { if (q > 1) return; if (i !== q) { goyang(b); return silap('Lihat tinggi tepung.'); } $(q ? '#k3' : '#k1').innerHTML = q ? 'lebih' : 'kurang'; $(q ? '#k3' : '#k1').style.background = '#C9F2C2'; q++;
    if (q === 1) betul('Betul! Bekas 3 pula?'); else { b.parentElement.outerHTML = '<div class="hasil">Bekas 2 lebih kurang separuh Bekas 3</div>'; siap(); } });
} },
puluh: { tj: 'Bundar: Puluh Terdekat', sp: '1.6.1', hlm: 17, c: 'Tekan nombor. Ke mana bola bergolek?', m() {
  const X = i => 90 + i * 72, Y = i => 250 - (i <= 5 ? i : 10 - i) * 38, b = new Set(); let sb = false;
  papar(`<svg class="garis" viewBox="0 0 900 330" style="max-height:42cqh" role="group" aria-label="Bukit nombor 1 360 hingga 1 370"><path d="M40 276 ${X(5)} ${Y(5) + 14} 860 276z" fill="#A8703A" stroke="#7DC95E" stroke-width="16" stroke-linejoin="round"/>
  ${[[0, '#1F7A3A'], [10, '#C14A00']].map(([i, w]) => `<rect x="${X(i) - 62}" y="272" width="124" height="52" rx="26" fill="${w}"/><text x="${X(i)}" y="309" text-anchor="middle" font-size="32" style="fill:#fff">${f(1360 + i)}</text>`).join('')}
  ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<g class="no" data-i="${i}" role="button" tabindex="0" aria-label="${f(1360 + i)}" style="cursor:pointer"><circle cx="${X(i)}" cy="${Y(i) - 22}" r="33" fill="#fff" stroke="#23304A" stroke-width="3"/><text x="${X(i)}" y="${Y(i) - 14}" text-anchor="middle" font-size="22">${f(1360 + i)}</text></g>`).join('')}
  <circle id="bola" class="bola" r="17" cx="0" cy="0" fill="#FF5D73" stroke="#fff" stroke-width="4" style="transform:translate(-60px,-60px)"/></svg>`);
  papar('<div class="hasil" style="visibility:hidden">1 362 → 1 360</div>');
  const B = $('#bola'), H = P.querySelector('.hasil');
  P.querySelectorAll('.no').forEach(g => { const go = () => { if (sb) return; sb = true; const i = +g.dataset.i, k = i < 5 ? 0 : 10; B.style.transition = 'none'; B.style.transform = `translate(${X(i)}px,${Y(i) - 2}px)`; void B.getBoundingClientRect(); B.style.transition = ''; B.style.transform = `translate(${X(k)}px,252px)`; ton(700, 600, 500); g.querySelector('circle').setAttribute('fill', '#FFE27A');
    H.style.visibility = ''; H.textContent = `${f(1360 + i)} → ${f(1360 + k)}`; b.add(i); cakap(i === 5 ? 'Tengah-tengah? Naik!' : `Lebih dekat dengan ${f(1360 + k)}.`); setTimeout(() => { sb = false; if (b.size === 3 && kini === ini) siap('Hebat! Cuba 1 365.'); }, 1000); }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } }; });
  const ini = kini;
} },
ratusribu: { tj: 'Bundar: Ratus & Ribu', sp: '1.6.1', hlm: 18, c: '', m() {
  const Q = [[1350, 100], [5820, 1000], [4095, 1000]]; let q = 0; const ini = kini;
  const lukis = () => { P.querySelectorAll(':scope>:not(.tj)').forEach(e => e.remove()); const [n, k] = Q[q], a = Math.floor(n / k) * k, z = a + k, jwp = n - a >= k / 2 ? z : a, iw = k === 100 ? 2 : 1, d = digit(n), g = garis(a, z, k / 10, v => v === a || v === z || v === a + k / 2);
    papar(`<div class="besar" style="font-size:clamp(48px,7cqw,84px)">${d.map((x, i) => `<span${i === iw ? ' style="background:#FFE27A;border-radius:14px;padding:0 8px"' : ''}>${x}</span>${i ? '' : ' '}`).join('')}</div>`);
    papar(g.svg(`<circle cx="${g.x(n)}" cy="90" r="15" fill="#FF5D73" stroke="#fff" stroke-width="4"/><path d="M${g.x(n)} 66V44" stroke="#FF5D73" stroke-width="5"/><text x="${Math.max(60, g.x(n))}" y="34" text-anchor="middle" font-size="30">${f(n)}</text>`));
    papar(`<div class="baris">${[a, z].map(v => `<button type="button" class="kad" data-v="${v}">${f(v)}</button>`).join('')}</div>`); cakap(`${k === 100 ? 'Ratus' : 'Ribu'} terdekat?`);
    klik('.kad', b => { if (+b.dataset.v !== jwp) { goyang(b); return silap(`Lihat digit ${d[iw]}.`); } b.parentElement.outerHTML = `<div class="hasil">${f(n)} → ${f(jwp)}</div>`; const t = `Digit ${d[iw]}: ${d[iw] >= 5 ? 'tambah 1!' : 'kekal!'}`;
      if (++q === Q.length) siap(t); else { betul(t); setTimeout(() => { if (kini === ini) lukis(); }, 2200); } }); };
  lukis();
} },
naik: { tj: 'Pola Menaik', sp: '1.7.2', hlm: 20, c: 'Tambah lima-lima.', m() {
  papar('<div class="hasil p">setiap kali +5</div>');
  isi({ barisan: [1200, 1205, { k: 1210 }, 1215, { k: 1220 }, 1225], pilihan: [1210, 1211, 1220, 1216], petak: f, tamat() { papar('<div class="hasil">Pola menaik lima-lima</div>'); siap(); } });
  P.querySelectorAll('.lb').forEach(l => l.style.borderRadius = '60% 10px 60% 10px');
} },
turun: { tj: 'Pola Menurun', sp: '1.7.2', hlm: 20, c: 'Tolak enam-enam.', m() {
  papar('<svg width="150" height="96" viewBox="0 0 150 96" aria-hidden="true"><path d="M10 66h126V40H84V14H46v26H10z" fill="#E63946"/><rect x="52" y="20" width="26" height="20" rx="4" fill="#BFE9FF"/><path d="M112 40V22h14v18z" fill="#23304A"/><circle cx="119" cy="12" r="8" fill="#fff"/><circle cx="104" cy="5" r="5" fill="#fff"/><g fill="#23304A" stroke="#FFC21A" stroke-width="5"><circle cx="34" cy="76" r="13"/><circle cx="74" cy="76" r="13"/><circle cx="114" cy="76" r="13"/></g></svg>');
  isi({ barisan: [3076, 3070, { k: 3064 }, 3058, { k: 3052 }], pilihan: [3064, 3066, 3052, 3050], antara: '−6', petak: f, tamat() { papar('<div class="hasil">Pola menurun enam-enam</div>'); siap(); } });
} },
chalet: { tj: 'Nombor Chalet', sp: '1.8.1', hlm: 23, c: 'Apakah nombor chalet ungu? Lihat pola.', m() {
  const W = ['#F2C200', '#3FA84A', '#F58A1F', '#2F86DE', '#DB3A4A', '#8E5BD0'];
  isi({ barisan: [1302, 1304, 1306, { k: 1308 }, { k: 1310 }, { k: 1312 }], pilihan: [1308, 1309, 1310, 1312, 1314], petak: f, tamat() { papar('<div class="hasil">Chalet ungu: 1 312</div>'); siap('Menaik dua-dua!'); } });
  P.querySelectorAll('.lb').forEach((l, i) => { const k = document.createElement('div'); k.innerHTML = `<svg width="100%" viewBox="0 0 120 66" style="display:block" aria-hidden="true"><path d="M4 62 60 6l56 56z" fill="${W[i]}" stroke="${W[i]}" stroke-width="6" stroke-linejoin="round"/></svg>`; k.style.width = 'clamp(92px,13cqw,150px)'; l.replaceWith(k); k.append(l); l.style.cssText = 'display:grid;min-width:0;border-radius:0 0 14px 14px'; });
} },
/* ---------- slaid penerangan & Cuba Ini ---------- */
baca: { tj: 'Baca Nombor', sp: '1.1.1', hlm: 1, c: '2 780 peket coklat. Bagaimana sebut?', m() {
  belajar([B(warna(2780)), '<span class="kata r">dua ribu</span>', () => P.lastElementChild.insertAdjacentHTML('beforeend', '<span class="kata t muncul">tujuh ratus</span>'), () => { P.lastElementChild.insertAdjacentHTML('beforeend', '<span class="kata p muncul">lapan puluh</span>'); sebut(2780); }]);
} },
sifar: { tj: 'Ada Sifar', sp: '1.2.1', hlm: 3, c: '0 di tengah tidak disebut.', m() {
  const g = n => `<div class="kad sebut lebar"><span>${warna(n)}</span></div>`, w = (n, i) => () => { P.querySelectorAll('.sebut')[i].insertAdjacentHTML('beforeend', `<small class="muncul">${kataHTML(n)}</small>`); sebut(n); };
  belajar([g(3006) + g(9027) + g(1013), w(3006, 0), w(9027, 1), w(1013, 2)]);
} },
angka: { tj: 'Tulis Angka', sp: '1.2.1', hlm: 4, c: 'Tulis dalam angka.', m() {
  const N = [1500, 8203, 4060, 3004]; let q = 0, t = ''; const ini = kini;
  papar('<div class="tny"></div>'); papar('<div class="besar" style="min-height:1em"></div>'); papar(`<div class="baris kekunci">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(x => `<button type="button" class="bt" data-d="${x}">${x}</button>`).join('')}<button type="button" class="bt" data-d="x">Padam</button></div>`);
  const lukis = () => { P.children[1].innerHTML = kataTeks(N[q]); P.children[2].innerHTML = [0, 1, 2, 3].map(i => `<span class="${KLS[i]}">${t[i] || '_'}</span>${i ? '' : ' '}`).join(''); }; lukis();
  klik('.kekunci button', b => { if (t.length === 4) return; if (b.dataset.d === 'x') { t = t.slice(0, -1); return lukis(); } t += b.dataset.d; ton(500 + 30 * +b.dataset.d); lukis(); if (t.length < 4) return;
    const ok = +t === N[q]; if (ok && q === 3) return siap(); ok ? betul() : silap('Lihat ribu, ratus, puluh, sa.'); setTimeout(() => { if (kini !== ini) return; if (ok) { q++; cakap('Seterusnya!'); } t = ''; lukis(); }, 1300); });
} },
perkataan: { tj: 'Tulis Perkataan', sp: '1.2.1', hlm: 4, c: 'Tulis dahulu. Kemudian tekan kad.', m() { bukaKad([2380, 9518, 1642, 1090].map(n => [warna(n), kataHTML(n)])); } },
ribuan: { tj: 'Garis Nombor Ribu', sp: '1.1.2', hlm: 5, c: 'Setiap kotak ada 1 000 guli.', m() {
  let n = 0; const g = garis(0, 5000, 1000, v => v <= n * 1000), l = () => { P.children[1].innerHTML = g.svg('') ; P.children[1].querySelector('svg').insertAdjacentHTML('afterbegin', Array.from({ length: n }, (_, i) => `<use href="#b1000" x="${g.x(i * 1000) + 52}" y="8" width="60" height="60"/>`).join('')); };
  const naik = () => { n++; l(); sebut(n * 1000); if (n === 5) papar(H('<span class="r">5 ribu = 5 000</span>')); };
  belajar([() => { papar('<div style="width:100%;display:flex;justify-content:center"></div>'); l(); }, naik, naik, naik, naik, naik]);
} },
abakus: { tj: 'Abakus', sp: '1.1.2', hlm: 8, c: '', m() {
  // abakus 4:1: manik atas = 5, setiap manik bawah = 1; manik dikira apabila rapat ke palang
  const SASAR = [7812, 8923, 4650]; let q = 0, d = [0, 0, 0, 0]; const ini = kini;
  papar('<div class="hasil"></div>'); const W = papar('<div class="baris" style="gap:16px 40px"><svg class="abakus" viewBox="0 0 520 330" role="group" aria-label="Abakus"></svg><div class="besar"></div></div>'), V = W.children[0], O = W.children[1];
  const manik = (x, y, i, v, on, nm) => `<g role="button" tabindex="0" data-i="${i}" data-v="${v}" aria-label="${nm}" aria-pressed="${on}" style="cursor:pointer"><rect x="${x - 56}" y="${y - 3}" width="112" height="36" fill="transparent"/><path d="M${x - 46} ${y + 15}L${x - 20} ${y}h40l26 15-26 15h-40z" fill="${on ? ['#E0485A', '#2F80D0', '#35A05A', '#E8842A'][i] : '#D9A066'}" stroke="#6B3F1A" stroke-width="3"/></g>`;
  const lukis = () => { V.innerHTML = `<rect x="6" y="6" width="508" height="318" rx="18" fill="#FFF6E3" stroke="#8A5A2B" stroke-width="12"/>${d.map((n, i) => { const x = 80 + i * 120, a = n >= 5, b = n % 5; return `<path d="M${x} 12v306" stroke="#6B3F1A" stroke-width="6"/>` + manik(x, a ? 54 : 20, i, 'a', a, `Manik atas ${TMP[i]}`) + [1, 2, 3, 4].map(k => manik(x, (k <= b ? 106 : 150) + (k - 1) * 33 + 2, i, k, k <= b, `Manik bawah ${k} ${TMP[i]}`)).join(''); }).join('')}<rect x="6" y="90" width="508" height="13" fill="#8A5A2B"/>`; O.innerHTML = d.map((x, i) => `<span class="${KLS[i]}">${x}</span>${i ? '' : ' '}`).join('');
    V.querySelectorAll('g').forEach(g => { const go = () => { if (kunci) return; const i = +g.dataset.i, v = g.dataset.v, a = d[i] >= 5 ? 5 : 0, b = d[i] % 5; d[i] = v === 'a' ? (5 - a) + b : a + (+v <= b ? +v - 1 : +v); ton(420 + d[i] * 40); lukis(); semak(); }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const k = `[data-i="${g.dataset.i}"][data-v="${g.dataset.v}"]`; go(); P.querySelector(k)?.focus(); } }; }); };
  let kunci = false;
  const arah = () => { P.children[1].innerHTML = q === 1 ? 'Naikkan 1 manik di setiap tiang' : `Tunjukkan ${warna(SASAR[q])}`; cakap(q === 1 ? 'Apakah nombor itu?' : 'Manik atas 5. Manik bawah 1.'); };
  const semak = () => { if (+d.join('') !== SASAR[q]) return; kunci = true; sebut(SASAR[q]); P.children[1].innerHTML = kataHTML(SASAR[q]); if (++q === SASAR.length) return siap(); betul(); setTimeout(() => { if (kini !== ini) return; kunci = false; if (q === 2) { d = [0, 0, 0, 0]; lukis(); } arah(); }, 2200); };
  lukis(); arah();
} },
cerakin1: { tj: 'Cerakin 1 247', sp: '1.4.2', hlm: 7, c: 'Pecahkan ikut tempat.', m() {
  const D = digit(1247), k = v => D.map((x, i) => `<span class="lb ${KLS[i]}">${v(x, i)}</span>`).join('<span class="tmb">+</span>');
  belajar([B(warna(1247)), '<span class="lbl">nilai tempat</span>' + k((x, i) => `${x} ${TMP[i]}`), '<span class="lbl">nilai digit</span>' + k((x, i) => f(x * KUASA[i]))]);
} },
c2917: { tj: 'Cuba Ini', sp: '1.4.1', hlm: 8, c: 'Lihat 2 917.', m() {
  soal([['Nilai tempat 9?', 'ratus', TMP], ['Nilai digit 2?', '2 000', ['2', '200', '2 000']], ['7 di tempat apa?', 'sa', TMP], ['Nilai digit 1?', '10', ['1', '10', '100']]], B(warna(2917)));
} },
kanan: { tj: 'Lihat Garis Nombor', sp: '1.1.2', hlm: 10, c: '2 855 dan 2 858. Mana lebih besar?', m() {
  const g = garis(2854, 2860, 1, () => true), t = (n, w) => `<circle cx="${g.x(n)}" cy="90" r="17" fill="${w}" stroke="#fff" stroke-width="4"/>`, k = () => P.querySelector('svg');
  belajar([() => papar(g.svg('')), () => k().insertAdjacentHTML('beforeend', t(2855, '#1668B8')), () => k().insertAdjacentHTML('beforeend', t(2858, '#FF5D73')),
    () => { k().insertAdjacentHTML('beforeend', `<path d="M${g.x(2855)} 46H${g.x(2858) - 8}m-18-14 20 14-20 14" stroke="#23304A" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`); cakap('Semakin ke kanan, semakin besar.'); }, () => papar(H('2 858 lebih besar daripada 2 855'))]);
} },
cBanding: { tj: 'Cuba Ini', sp: '1.1.2', hlm: 10, c: 'Pilih satu.', m() { soal([['Mana lebih kecil?', '3 296', ['3 408', '3 296'], 'Ribu sama. Lihat ratus.'], ['Mana lebih kecil?', '5 670', ['5 670', '6 712'], 'Lihat ribu.'], ['Mana lebih besar?', '1 249', ['1 249', '1 217'], 'Ribu dan ratus sama. Lihat puluh.']]); } },
naikturun: { tj: 'Menaik & Menurun', sp: '1.1.2', hlm: 11, c: 'Empat jenis pokok. Mari susun.', m() {
  const t = (N, k) => `<div class="tangga">${N.map(n => `<div style="height:${40 + (n - 2700) / 100 * 15}%">${f(n)}</div>`).join('')}</div>`;
  belajar(['<div class="duo"></div>', () => { P.querySelector('.duo').insertAdjacentHTML('beforeend', `<div class="muncul">${t([2800, 2900, 3000, 3100])}${H('Tertib menaik')}</div>`); cakap('Kecil ke besar: menaik.'); }, () => { P.querySelector('.duo').insertAdjacentHTML('beforeend', `<div class="muncul">${t([3100, 3000, 2900, 2800])}${H('Tertib menurun')}</div>`); cakap('Besar ke kecil: menurun.'); }]);
  P.querySelector('.duo').innerHTML = `<div class="baris" style="width:100%">${[['bakau', 3000], ['kelapa sawit', 3100], ['getah', 2800], ['kelapa', 2900]].map(([n, v]) => `<div class="kad sebut"><span>${f(v)}</span><small>${n}</small></div>`).join('')}</div>`;
} },
cSusun: { tj: 'Cuba Ini', sp: '1.1.2', hlm: 13, c: 'Menaik: tekan yang paling kecil dahulu.', m() { A.susun.m([9026, 9018, 9042, 9034]); } },
cBilang: { tj: 'Lengkapkan', sp: '1.3.2', hlm: 13, c: 'Menaik seribu-seribu.', m() {
  isi({ barisan: [1720, 2720, { k: 3720 }, { k: 4720 }, 5720], pilihan: [3720, 3820, 4720, 2820], petak: f, tamat() { cakap('Menurun seratus-seratus.');
    isi({ barisan: [6209, { k: 6109 }, 6009, 5909, { k: 5809 }], pilihan: [6109, 6199, 5809, 5899], petak: f, tamat: () => siap() }); } });
} },
separuh: { tj: 'Lebih Kurang Separuh', sp: '1.5.1', hlm: 15, c: 'Botol penuh: 1 200 mℓ.', m() {
  const b = (h, t) => `<div class="tg" style="background:none;border:0"><svg width="130" height="190" viewBox="0 0 130 190" aria-hidden="true"><path d="M52 6h40v12H74v16H52z" fill="#8E5BD0"/><rect x="14" y="34" width="102" height="150" rx="26" fill="#ffffffc0" stroke="#fff" stroke-width="6"/><path d="M17 ${181 - h}h96V160q0 21-21 21H38q-21 0-21-21z" fill="#FF8FB3"/></svg><div class="lb">${t}</div></div>`;
  belajar([() => papar(`<div class="baris" style="flex-wrap:nowrap">${b(136, '1 200 mℓ')}</div>`), () => { P.lastElementChild.insertAdjacentHTML('beforeend', b(70, '?')); cakap('Tinggal separuh. Berapa?'); }, () => { P.querySelectorAll('.lb')[1].textContent = '600 mℓ'; papar(H('lebih kurang 600 mℓ')); }]);
} },
reben: { tj: 'Cuba Ini', sp: '1.5.1', hlm: 15, c: 'Anggarkan panjang reben merah.', m() {
  soal([['Reben merah?', 'lebih kurang 50 cm', ['lebih kurang 10 cm', 'lebih kurang 50 cm', 'lebih kurang 90 cm'], 'Banding dengan reben biru.']], `<svg class="garis" viewBox="0 0 900 150" role="img" aria-label="Reben biru 100 cm, reben merah kira-kira separuhnya"><path d="M30 14h700l-18 24 18 24H30z" fill="#3FA7F5"/><text x="745" y="49" font-size="34">100 cm</text><path d="M30 86h338l-18 24 18 24H30z" fill="#E63946"/><text x="385" y="121" font-size="34">? cm</text></svg>`);
} },
petua: { tj: 'Petua Bundar', sp: '1.6.1', hlm: 18, c: 'Ribu terdekat: lihat digit ratus.', m() {
  const k = a => a.map(x => `<span class="lb" style="min-width:0;width:clamp(48px,6cqw,78px)">${x}</span>`).join('');
  belajar([k([0, 1, 2, 3, 4]), H('Kekal', 'p'), () => { papar(`<div class="baris muncul">${k([5, 6, 7, 8, 9])}</div>`); }, () => { papar(H('Tambah 1', 'r')); }]);
} },
cBundar: { tj: 'Cuba Ini', sp: '1.6.1', hlm: 19, c: 'Bundarkan.', m() {
  const q = (n, t, j, p, tip) => [`${warna(n)} → ${t} terdekat`, j, p, tip];
  soal([q(7302, 'puluh', '7 300', ['7 300', '7 310'], 'Lihat digit sa.'), q(7302, 'ratus', '7 300', ['7 300', '7 400'], 'Lihat digit puluh.'), q(7302, 'ribu', '7 000', ['7 000', '8 000'], 'Lihat digit ratus.'), q(8519, 'puluh', '8 520', ['8 510', '8 520'], 'Lihat digit sa.'), q(8519, 'ratus', '8 500', ['8 500', '8 600'], 'Lihat digit puluh.'), q(8519, 'ribu', '9 000', ['8 000', '9 000'], 'Lihat digit ratus.')]);
} },
apaPola: { tj: 'Apa Itu Pola?', sp: '1.7.1', hlm: 20, c: 'Apa yang berubah?', m() {
  const k = (N, w) => `<div class="baris">${N.map((n, i) => (i ? `<span class="tmb ${w === '+10' ? 'p' : 'r'}">${w}</span>` : '') + `<span class="lb">${f(n)}</span>`).join('')}</div>`, a = [4130, 4140, 4150, 4160], b = [6269, 6260, 6251, 6242];
  const kosong = (N, id) => `<div class="baris" id="${id}">${N.map(n => `<span class="lb">${f(n)}</span>`).join('')}</div>`;
  belajar([kosong(a, 'pa'), () => { $('#pa').outerHTML = k(a, '+10'); papar(H('Menaik sepuluh-sepuluh', 'p')); }, () => { papar(kosong(b, 'pb')); cakap('Yang ini pula?'); }, () => { $('#pb').outerHTML = k(b, '−9'); papar(H('Menurun sembilan-sembilan', 'r')); }]);
} },
cPola: { tj: 'Cuba Ini', sp: '1.7.2', hlm: 21, c: 'Isi petak kosong.', m() {
  isi({ barisan: [8500, { k: 8400 }, { k: 8300 }, 8200, 8100], pilihan: [8400, 8490, 8300, 8290], petak: f, tamat() { cakap('Lagi satu!'); isi({ barisan: [1726, 1732, { k: 1738 }, { k: 1744 }, 1750], pilihan: [1738, 1742, 1744, 1748], petak: f, tamat: () => { papar(H('Menaik enam-enam')); siap(); } }); } });
} },
skor: { tj: 'Skor Permainan', sp: '1.8.1', hlm: 22, c: 'Skor siapa lebih kecil?', m() {
  const j = (n, i) => `<tr><td class="k">${n}</td>${digit(i).map((x, k) => `<td><span class="sel" data-k="${k}">${x}</span></td>`).join('')}</tr>`, tanda = k => P.querySelectorAll(`[data-k="${k}"]`).forEach(e => e.classList.add('aktif', KLS[k]));
  belajar([() => papar(`<div class="baris"><div class="kad sebut"><small>Juli</small><span>2 605</span></div><div class="kad sebut"><small>Stacy</small><span>2 719</span></div></div>`),
    () => { P.lastElementChild.outerHTML = `<table class="muncul"><tr><th></th>${TMP.map((t, i) => `<th class="${KLS[i]}">${t}</th>`).join('')}</tr>${j('Juli', 2605)}${j('Stacy', 2719)}</table>`; cakap('Buat jadual.'); },
    () => { tanda(0); cakap('Ribu sama.'); }, () => { tanda(1); cakap('6 ratus lebih kecil daripada 7 ratus.'); }, () => papar(H('Skor Juli lebih kecil'))]);
} },
penonton: { tj: 'Jumlah Penonton', sp: '1.8.1', hlm: 24, c: 'Dibundar ke puluh terdekat: 1 500. Berapa penonton sebenar?', m() {
  const g = garis(1490, 1510, 1, v => v % 5 === 0), z = (a, b, w) => `<path d="M${g.x(a)} 90H${g.x(b)}" stroke="${w}" stroke-width="14" stroke-linecap="round"/>`, k = () => P.querySelector('svg');
  belajar([() => papar(g.svg(`<circle cx="${g.x(1500)}" cy="90" r="13" fill="#23304A"/>`)), () => { k().insertAdjacentHTML('beforeend', z(1495, 1499, '#FF7A1A')); papar(H('1 495 hingga 1 499')); }, () => { k().insertAdjacentHTML('beforeend', z(1501, 1504, '#8E5BD0')); papar(H('1 501 hingga 1 504')); }, () => cakap('Semua ini jadi 1 500.')]);
} },
ingat1: { tj: 'Ingat!', sp: '1.2.1', hlm: 4, c: 'Salin dalam buku.', m() { ingat([`<span>${warna(2780)}</span> <span>${kataHTML(2780)}</span>`, `<span>${warna(3006)}</span> <span>${kataHTML(3006)}</span>`, '0 di tengah tidak disebut']); } },
ingat2: { tj: 'Ingat!', sp: '1.4.2', hlm: 7, c: 'Salin dalam buku.', m() { ingat(['<span><span class="t">10 ratus</span> = <span class="r">1 ribu</span></span>', `<span>${warna(1247)}</span> <span>${digit(1247).map((x, i) => `<span class="${KLS[i]}">${x} ${TMP[i]}</span>`).join(' + ')}</span>`, `<span>${warna(1247)}</span> <span>${digit(1247).map((x, i) => `<span class="${KLS[i]}">${f(x * KUASA[i])}</span>`).join(' + ')}</span>`]); } },
ingat3: { tj: 'Ingat!', sp: '1.1.2', hlm: 9, c: 'Salin dalam buku.', m() { ingat(['<mark>Lebih banyak digit</mark> lebih besar', '<mark>Digit sama banyak</mark> <span>banding <span class="r">ribu</span>, <span class="t">ratus</span>, <span class="p">puluh</span>, <span class="s">sa</span></span>', '1 835 lebih besar daripada 1 249']); } },
ingat4: { tj: 'Ingat!', sp: '1.1.2', hlm: 11, c: 'Salin dalam buku.', m() { ingat(['<mark>Tertib menaik</mark> kecil ke besar', '2 800, 2 900, 3 000, 3 100', '<mark>Tertib menurun</mark> besar ke kecil', '3 100, 3 000, 2 900, 2 800']); } },
ingat5: { tj: 'Ingat!', sp: '1.5.1', hlm: 15, c: 'Salin dalam buku.', m() { ingat(['<mark>lebih kurang</mark> hampir sama', '<mark>kurang daripada</mark> lebih sedikit', '<mark>lebih daripada</mark> lebih banyak']); } },
ingat6: { tj: 'Ingat!', sp: '1.6.1', hlm: 18, c: 'Salin dalam buku.', m() { ingat(['Ribu terdekat: lihat <span class="t">digit ratus</span>', '<mark>0, 1, 2, 3, 4</mark> kekal <span>4 <span class="t">0</span>95 → 4 000</span>', '<mark>5, 6, 7, 8, 9</mark> tambah 1 <span>5 <span class="t">8</span>20 → 6 000</span>']); } },
ingat7: { tj: 'Ingat!', sp: '1.7.1', hlm: 20, c: 'Salin dalam buku.', m() { ingat(['<mark>Pola menaik</mark> makin besar', '1 200, 1 205, 1 210 <span class="p">+5</span>', '<mark>Pola menurun</mark> makin kecil', '3 076, 3 070, 3 064 <span class="r">−6</span>']); } },
ingat8: { tj: 'Ingat!', sp: '1.8.1', hlm: 22, c: 'Salin dalam buku.', m() { ingat(['<mark>1</mark> Faham soalan', '<mark>2</mark> Pilih cara', '<mark>3</mark> Selesaikan', '<mark>4</mark> Semak jawapan']); } }
};

/* ==================== SUBTOPIK (ikut tajuk kecil buku teks) ==================== */
const SUB = [
  { nama: 'Kenal dan Tulis Nombor', w: '#8FD8F7', i: '123', s: ['baca', 'kenal', 'sifar', 'padan', 'angka', 'perkataan', 'ingat1'] },
  { nama: 'Teroka Nombor', w: '#FFC4D6', i: '1 000', s: ['ribu', 'ribuan', 'bina', 'abakus', 'nilai', 'cerakin1', 'cerakin', 'c2917', 'ingat2'] },
  { nama: 'Banding Nombor', w: '#BFD9FF', i: '<span><span style="font-size:1.4em">8</span> <span style="font-size:.7em">3</span></span>', s: ['banding', 'kecil', 'kanan', 'cBanding', 'ingat3'] },
  { nama: 'Susun dan Bilang Nombor', w: '#BFE8A8', i: '1 2 3', s: ['naikturun', 'susun', 'lompat', 'cSusun', 'cBilang', 'ingat4'] },
  { nama: 'Anggar Lebih atau Kurang', w: '#FFD98A', i: '<span style="font-size:.62em">lebih kurang</span>', s: ['separuh', 'anggar', 'reben', 'ingat5'] },
  { nama: 'Bundar Nombor', w: '#A9E4E8', i: '→ 0', s: ['puluh', 'petua', 'ratusribu', 'cBundar', 'ingat6'] },
  { nama: 'Pola Nombor', w: '#E3CCFF', i: '+5', s: ['apaPola', 'naik', 'turun', 'cPola', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['skor', 'chalet', 'penonton', 'ingat8'] }
];
let kini = 0, sub = -1, no = 0; // kini naik setiap kali slaid dilukis: pemasa slaid lama tahu ia sudah basi
function bersih(w) { kini++; raya = false; maju = null; if (window.speechSynthesis) speechSynthesis.cancel(); document.body.style.background = w; $('#trs').classList.remove('lagi'); }
function menu() {
  bersih('#8FD8F7'); sub = -1; document.body.classList.add('menu'); $('#nm').textContent = 'Tahun 3 · Bab 1'; $('#sp').textContent = ''; $('.laluan i').style.width = 0; $('#rumah').setAttribute('aria-label', 'Kembali ke TerokaMath');
  P.innerHTML = `<h1 class="tj">Nombor hingga 10 000</h1><div class="subs">${SUB.map((s, i) => `<button type="button" class="sb" style="--w:${s.w}"><span class="si" aria-hidden="true">${s.i}</span><b>${i + 1}. ${s.nama}</b></button>`).join('')}</div>`;
  klik('.sb', (b, i) => pergi(i, 0)); cakap('Pilih subtopik.'); history.replaceState(null, '', '#menu');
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
lukisBunyi(); { const m = location.hash.match(/^#s(\d)-(\d+)$/); m && SUB[m[1] - 1] ? pergi(m[1] - 1, m[2] - 1) : menu(); }
