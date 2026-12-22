'use strict';
/* Tahun 3 · Tajuk 1: Nombor Bulat hingga 10 000. Susunan dan nombor ikut buku teks Jilid 1 hlm 1–24.
   Setiap slaid: sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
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
const bintang = new Set();
function cakap(t) { $('#cakap').innerHTML = t; }
function gaya(k) { const m = $('#tapir'); m.classList.remove('suka', 'alamak'); void m.getBoundingClientRect(); m.classList.add(k); }
const PUJI = ['Hebat!', 'Pandai!', 'Syabas!', 'Betul!'];
function betul(t) { ton(523, 659, 784); gaya('suka'); cakap(t || PUJI[kini % PUJI.length]); }
function silap(t) { ton(220, 196); gaya('alamak'); cakap(t || 'Cuba lagi!'); }
function siap(t) {
  betul(t); $('#trs').classList.add('lagi');
  if (!bintang.has(kini)) { bintang.add(kini); $('#bil').textContent = bintang.size; hujan(16); }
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
const S = [
{ tj: 'Kenal Nombor', sp: '1.1.1', hlm: 2, w: '#8FD8F7', c: 'Tekan kad. Sebut nombor!', m() {
  papar(`<div class="baris">${[3589, 1000, 4230, 1013].map(n => `<button type="button" class="kad sebut" data-n="${n}"><span>${warna(n)}</span></button>`).join('')}</div>`);
  const b = new Set();
  klik('.sebut', k => { const n = +k.dataset.n; if (!b.has(n)) { b.add(n); k.classList.add('pilih'); k.insertAdjacentHTML('beforeend', `<small class="muncul">${kataHTML(n)}</small>`); } ton(600 + b.size * 60); sebut(n); if (b.size === 4) siap(); });
} },
{ tj: 'Padankan', sp: '1.1.1', hlm: 2, w: '#FFD98A', c: 'Tekan angka, kemudian perkataan.', m() {
  const N = [8000, 6502, 9104, 7031]; let a = null, j = 0;
  papar(`<div class="baris">${N.map(n => `<button type="button" class="kad a" data-n="${n}">${f(n)}</button>`).join('')}</div>`);
  papar(`<div class="baris">${kocok(N).map(n => `<button type="button" class="kad kata b" data-n="${n}">${kataTeks(n)}</button>`).join('')}</div>`);
  klik('.a', b => { if (b.disabled) return; P.querySelectorAll('.a').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); sebut(+b.dataset.n); });
  klik('.b', b => { if (b.disabled) return; if (!a) return cakap('Pilih angka dahulu.');
    if (a.dataset.n !== b.dataset.n) { goyang(b); return silap(); }
    [a, b].forEach(x => { x.classList.remove('pilih'); x.classList.add('ok'); x.disabled = true; }); b.innerHTML = kataHTML(+b.dataset.n); a = null; ++j === 4 ? siap() : betul(); });
} },
{ tj: 'Teroka Nombor', sp: '1.1.2', hlm: 5, w: '#BFE8A8', c: 'Tambah ratus sampai 10!', m() {
  let n = 1;
  papar('<div class="ratusan"></div>'); papar('<div class="besar t" style="font-size:clamp(48px,7vw,84px)"></div>'); papar('<button type="button" class="bt u" id="tb">+ 1 ratus</button>');
  const R = P.children[1], B = P.children[2], lukis = () => { R.innerHTML = blok('b100', n, 66, 66); B.textContent = f(n * 100); }; lukis();
  $('#tb').onclick = () => { n++; ton(400 + n * 45); lukis();
    if (n === 10) { $('#tb').remove(); setTimeout(() => { if (!R.isConnected) return; R.style.display = 'block'; R.innerHTML = blok('b1000', 1, 150, 150); B.className = 'hasil'; B.style.fontSize = ''; B.innerHTML = '<span class="t">10 ratus</span> = <span class="r">1 ribu</span>'; siap(); }, 700); } };
} },
{ tj: 'Bina Nombor', sp: '1.1.2', hlm: 5, w: '#FFC4D6', c: '', m() {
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
{ tj: 'Nilai Digit', sp: '1.4.1', hlm: 7, w: '#A9E4E8', c: 'Tekan setiap digit.', m() {
  const D = digit(1247), b = new Set();
  papar(`<div class="baris">${D.map((x, i) => `<button type="button" class="dg ${KLS[i]}"><b>${x}</b><span></span></button>`).join('')}</div>`);
  klik('.dg', (k, i) => { k.querySelector('span').innerHTML = `${TMP[i]}<br>${f(D[i] * KUASA[i])}`; k.style.background = '#FFF3B0'; b.add(i); ton(500 + i * 80); cakap(`Digit ${D[i]}: tempat ${TMP[i]}, nilai ${f(D[i] * KUASA[i])}.`);
    if (b.size === 4 && !P.querySelector('.hasil')) { papar(`<div class="hasil">${D.map((x, j) => `<span class="${KLS[j]}">${f(x * KUASA[j])}</span>`).join(' + ')}</div>`); siap(); } });
} },
{ tj: 'Cerakin 6 035', sp: '1.4.2', hlm: 7, w: '#FFE08A', c: 'Isi petak kosong.', m() {
  papar(`<div class="besar" style="font-size:clamp(48px,7vw,84px)">${warna(6035)}</div>`);
  isi({ barisan: ['6 ribu', '0 ratus', { k: '3 puluh' }, '5 sa'], pilihan: ['3 ratus', '3 puluh', '3 sa'], antara: '+', petak: x => `<span>${x}</span>`, tamat() {
    betul('Sekarang, nilai digit!');
    isi({ barisan: [{ k: '6 000' }, '0', { k: '30' }, '5'], pilihan: ['6 000', '600', '30', '3'], antara: '+', petak: x => `<span>${x}</span>`, tamat: () => { P.querySelectorAll('.lb').forEach((l, i) => l.classList.add(KLS[i % 4])); siap(); } });
  } });
} },
{ tj: 'Banding Nombor', sp: '1.1.2', hlm: 9, w: '#BFD9FF', c: 'Mana lebih banyak?', m() {
  papar(`<div class="baris"><button type="button" class="kad sebut" data-n="967"><svg width="92" height="60" viewBox="0 0 92 60" aria-hidden="true"><path d="M14 40Q14 8 44 8t30 32z" fill="#E63946"/><path d="M44 8v32" stroke="#FFC21A" stroke-width="7"/><path d="M8 40h76q6 10-8 10H14Q4 50 8 40z" fill="#1D3F8F"/></svg><span>${f(967)}</span><small>topi</small></button>
  <button type="button" class="kad sebut" data-n="1835"><svg width="92" height="60" viewBox="0 0 92 60" aria-hidden="true"><path d="M12 4v54" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/><path d="M15 6h66v34H15z" fill="#fff"/><path d="M15 6h66v5H15zM15 16h66v5H15zM15 26h66v5H15zM15 36h66v4H15z" fill="#D62839"/><path d="M15 6h34v20H15z" fill="#1D3F8F"/><circle cx="30" cy="16" r="7" fill="#FFC21A"/><circle cx="33" cy="16" r="6" fill="#1D3F8F"/><circle cx="39" cy="16" r="4" fill="#FFC21A"/></svg><span>${f(1835)}</span><small>bendera</small></button></div>`);
  let s = false;
  klik('.sebut', k => { if (s) return; if (k.dataset.n !== '1835') { goyang(k); return silap('Kira bilangan digit!'); } s = true; k.classList.add('ok');
    P.querySelectorAll('small').forEach((x, i) => x.innerHTML = i ? '4 digit' : '3 digit'); papar(`<div class="hasil">1 835 lebih besar daripada 967</div>`); siap('4 digit lebih besar!'); });
} },
{ tj: 'Mana Lebih Kecil?', sp: '1.1.2', hlm: 9, w: '#E3CCFF', c: 'Mula dari ribu. Tekan!', m() {
  const A = digit(1835), B = digit(1249); let j = 0;
  papar(`<table><tr>${TMP.map((t, i) => `<th class="${KLS[i]}">${t}</th>`).join('')}</tr>${[A, B].map(R => `<tr>${R.map((x, i) => `<td><button type="button" class="tutup" data-i="${i}" aria-label="Buka ${TMP[i]}">${x}</button></td>`).join('')}</tr>`).join('')}</table>`);
  klik('td button', b => { const i = +b.dataset.i; if (i < j || j > 1) return; if (i !== j) { goyang(b); return silap(j ? 'Sekarang ratus.' : 'Ribu dahulu!'); }
    P.querySelectorAll(`td button[data-i="${i}"]`).forEach(x => { x.className = 'aktif ' + KLS[i]; }); j++; ton(560);
    if (j === 1) return cakap('Ribu sama. Tekan ratus!');
    P.querySelectorAll('.tutup').forEach(x => x.className = ''); cakap('2 ratus dan 8 ratus. Mana lebih kecil?');
    papar(`<div class="baris"><button type="button" class="kad q">1 835</button><button type="button" class="kad q">1 249</button></div>`);
    klik('.q', (k, n) => { if (!n) { goyang(k); return silap('Lihat ratus.'); } k.parentElement.outerHTML = '<div class="hasil">1 249 lebih kecil daripada 1 835</div>'; siap(); }); });
} },
{ tj: 'Susun Nombor', sp: '1.1.2', hlm: 11, w: '#BFE8A8', c: 'Menaik: tekan yang paling kecil dahulu.', m() {
  const N = [3000, 3100, 2800, 2900]; let naik = true, u;
  const mula = () => { P.querySelectorAll(':scope>:not(.tj)').forEach(e => e.remove()); u = [...N].sort((a, b) => naik ? a - b : b - a); let j = 0;
    papar('<div class="tangga"></div>'); papar(`<div class="baris">${N.map(n => `<button type="button" class="kad" data-n="${n}">${f(n)}</button>`).join('')}</div>`);
    P.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (+b.dataset.n !== u[j]) { goyang(b); return silap(naik ? 'Cari yang lebih kecil!' : 'Cari yang lebih besar!'); }
      P.querySelector('.tangga').insertAdjacentHTML('beforeend', `<div class="muncul" style="height:${40 + N.filter(x => x <= u[j]).length * 15}%">${f(u[j])}</div>`); b.style.visibility = 'hidden'; b.disabled = true; ton(480 + (naik ? j : 3 - j) * 90);
      if (++j === 4) { P.lastElementChild.remove(); papar(`<div class="hasil">Tertib ${naik ? 'menaik' : 'menurun'}</div>`);
        if (naik) { betul(); naik = false; setTimeout(() => { if (kini !== ini) return; mula(); cakap('Menurun: tekan yang paling besar dahulu.'); }, 1800); } else siap(); } }); };
  const ini = kini; mula();
} },
{ tj: 'Bilang & Lompat', sp: '1.3.1', hlm: 12, w: '#A9E4E8', c: 'Pilih, kemudian Lompat!', m() {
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
{ tj: 'Anggar', sp: '1.5.1', hlm: 15, w: '#FFD98A', c: 'Bekas 2 ialah 1 500 g. Bekas 1 pula?', m() {
  const balang = (n, h, t) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><span>Bekas ${n}</span><svg width="${innerWidth < 560 ? 92 : 130}" viewBox="0 0 130 180" role="img" aria-label="Bekas ${n}"><rect x="28" y="4" width="74" height="20" rx="6" fill="#E63946"/><rect x="12" y="24" width="106" height="152" rx="20" fill="#ffffffc0" stroke="#fff" stroke-width="6"/><path d="M15 ${172 - h}q26-9 50 0t50 0V160q0 13-13 13H28q-13 0-13-13z" fill="#F4E3C1"/></svg><div class="lb" id="k${n}" style="min-width:0;font-size:clamp(17px,2vw,26px);min-height:52px">${t}</div></div>`;
  papar(`<div class="baris" style="align-items:flex-end;flex-wrap:nowrap">${balang(1, 50, '?')}${balang(2, 72, '1 500 g')}${balang(3, 144, '?')}</div>`);
  papar(`<div class="baris"><button type="button" class="kad kata">kurang daripada 1 500 g</button><button type="button" class="kad kata">lebih daripada 1 500 g</button></div>`);
  let q = 0;
  klik('.kad', (b, i) => { if (q > 1) return; if (i !== q) { goyang(b); return silap('Lihat tinggi tepung.'); } $(q ? '#k3' : '#k1').innerHTML = q ? 'lebih' : 'kurang'; $(q ? '#k3' : '#k1').style.background = '#C9F2C2'; q++;
    if (q === 1) betul('Betul! Bekas 3 pula?'); else { b.parentElement.outerHTML = '<div class="hasil">Bekas 2 lebih kurang separuh Bekas 3</div>'; siap(); } });
} },
{ tj: 'Bundar: Puluh Terdekat', sp: '1.6.1', hlm: 17, w: '#8FD8F7', c: 'Tekan nombor. Ke mana bola bergolek?', m() {
  const X = i => 90 + i * 72, Y = i => 250 - (i <= 5 ? i : 10 - i) * 38, b = new Set(); let sb = false;
  papar(`<svg class="garis" viewBox="0 0 900 330" style="max-height:52vh" role="group" aria-label="Bukit nombor 1 360 hingga 1 370"><path d="M40 276 ${X(5)} ${Y(5) + 14} 860 276z" fill="#A8703A" stroke="#7DC95E" stroke-width="16" stroke-linejoin="round"/>
  ${[[0, '#1F7A3A'], [10, '#C14A00']].map(([i, w]) => `<rect x="${X(i) - 62}" y="272" width="124" height="52" rx="26" fill="${w}"/><text x="${X(i)}" y="309" text-anchor="middle" font-size="32" style="fill:#fff">${f(1360 + i)}</text>`).join('')}
  ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<g class="no" data-i="${i}" role="button" tabindex="0" aria-label="${f(1360 + i)}" style="cursor:pointer"><circle cx="${X(i)}" cy="${Y(i) - 22}" r="33" fill="#fff" stroke="#23304A" stroke-width="3"/><text x="${X(i)}" y="${Y(i) - 14}" text-anchor="middle" font-size="22">${f(1360 + i)}</text></g>`).join('')}
  <circle id="bola" class="bola" r="17" cx="0" cy="0" fill="#FF5D73" stroke="#fff" stroke-width="4" style="transform:translate(-60px,-60px)"/></svg>`);
  // telefon: bulatan atas bukit terlalu kecil untuk ditekan, jadi beri butang besar
  if (innerWidth < 560) { papar(`<div class="baris" style="gap:8px">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<button type="button" class="bt pl" data-j="${i}">${f(1360 + i)}</button>`).join('')}</div>`); klik('.pl', b => P.querySelector(`.no[data-i="${b.dataset.j}"]`).onclick()); }
  papar('<div class="hasil" style="visibility:hidden">1 362 → 1 360</div>');
  const B = $('#bola'), H = P.querySelector('.hasil');
  P.querySelectorAll('.no').forEach(g => { const go = () => { if (sb) return; sb = true; const i = +g.dataset.i, k = i < 5 ? 0 : 10; B.style.transition = 'none'; B.style.transform = `translate(${X(i)}px,${Y(i) - 2}px)`; void B.getBoundingClientRect(); B.style.transition = ''; B.style.transform = `translate(${X(k)}px,252px)`; ton(700, 600, 500); g.querySelector('circle').setAttribute('fill', '#FFE27A');
    H.style.visibility = ''; H.textContent = `${f(1360 + i)} → ${f(1360 + k)}`; b.add(i); cakap(i === 5 ? 'Tengah-tengah? Naik!' : `Lebih dekat dengan ${f(1360 + k)}.`); setTimeout(() => { sb = false; if (b.size === 3 && kini === ini) siap('Hebat! Cuba 1 365.'); }, 1000); }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } }; });
  const ini = kini;
} },
{ tj: 'Bundar: Ratus & Ribu', sp: '1.6.1', hlm: 18, w: '#FFC4D6', c: '', m() {
  const Q = [[1350, 100, 1], [5820, 1000, 0], [4095, 1000, 0]]; let q = 0; const ini = kini;
  const lukis = () => { P.querySelectorAll(':scope>:not(.tj)').forEach(e => e.remove()); const [n, k] = Q[q], a = Math.floor(n / k) * k, z = a + k, jwp = n - a >= k / 2 ? z : a, iw = k === 100 ? 2 : 1, d = digit(n), g = garis(a, z, k / 10, v => v === a || v === z || v === a + k / 2);
    papar(`<div class="besar" style="font-size:clamp(48px,7vw,84px)">${d.map((x, i) => `<span${i === iw ? ' style="background:#FFE27A;border-radius:14px;padding:0 8px"' : ''}>${x}</span>${i ? '' : ' '}`).join('')}</div>`);
    papar(g.svg(`<circle cx="${g.x(n)}" cy="90" r="15" fill="#FF5D73" stroke="#fff" stroke-width="4"/><path d="M${g.x(n)} 66V44" stroke="#FF5D73" stroke-width="5"/><text x="${Math.max(60, g.x(n))}" y="34" text-anchor="middle" font-size="30">${f(n)}</text>`));
    papar(`<div class="baris">${[a, z].map(v => `<button type="button" class="kad" data-v="${v}">${f(v)}</button>`).join('')}</div>`); cakap(`${k === 100 ? 'Ratus' : 'Ribu'} terdekat?`);
    klik('.kad', b => { if (+b.dataset.v !== jwp) { goyang(b); return silap(`Lihat digit ${d[iw]}.`); } b.parentElement.outerHTML = `<div class="hasil">${f(n)} → ${f(jwp)}</div>`; const t = `Digit ${d[iw]}: ${d[iw] >= 5 ? 'tambah 1!' : 'kekal!'}`;
      if (++q === Q.length) siap(t); else { betul(t); setTimeout(() => { if (kini === ini) lukis(); }, 2200); } }); };
  lukis();
} },
{ tj: 'Pola Menaik', sp: '1.7.2', hlm: 20, w: '#BFE8A8', c: 'Tambah lima-lima.', m() {
  papar('<div class="hasil p">setiap kali +5</div>');
  isi({ barisan: [1200, 1205, { k: 1210 }, 1215, { k: 1220 }, 1225], pilihan: [1210, 1211, 1220, 1216], petak: f, tamat() { papar('<div class="hasil">Pola menaik lima-lima</div>'); siap(); } });
  P.querySelectorAll('.lb').forEach(l => l.style.borderRadius = '60% 10px 60% 10px');
} },
{ tj: 'Pola Menurun', sp: '1.7.2', hlm: 20, w: '#FFD98A', c: 'Tolak enam-enam.', m() {
  papar('<svg width="150" height="96" viewBox="0 0 150 96" aria-hidden="true"><path d="M10 66h126V40H84V14H46v26H10z" fill="#E63946"/><rect x="52" y="20" width="26" height="20" rx="4" fill="#BFE9FF"/><path d="M112 40V22h14v18z" fill="#23304A"/><circle cx="119" cy="12" r="8" fill="#fff"/><circle cx="104" cy="5" r="5" fill="#fff"/><g fill="#23304A" stroke="#FFC21A" stroke-width="5"><circle cx="34" cy="76" r="13"/><circle cx="74" cy="76" r="13"/><circle cx="114" cy="76" r="13"/></g></svg>');
  isi({ barisan: [3076, 3070, { k: 3064 }, 3058, { k: 3052 }], pilihan: [3064, 3066, 3052, 3050], antara: '−6', petak: f, tamat() { papar('<div class="hasil">Pola menurun enam-enam</div>'); siap(); } });
} },
{ tj: 'Selesaikan Masalah', sp: '1.8.1', hlm: 23, w: '#A9E4E8', c: 'Apakah nombor chalet ungu? Lihat pola.', m() {
  const W = ['#F2C200', '#3FA84A', '#F58A1F', '#2F86DE', '#DB3A4A', '#8E5BD0'];
  isi({ barisan: [1302, 1304, 1306, { k: 1308 }, { k: 1310 }, { k: 1312 }], pilihan: [1308, 1309, 1310, 1312, 1314], petak: f, tamat() { papar('<div class="hasil">Chalet ungu: 1 312</div>'); siap('Menaik dua-dua!'); } });
  P.querySelectorAll('.lb').forEach((l, i) => { const k = document.createElement('div'); k.innerHTML = `<svg width="100%" viewBox="0 0 120 66" style="display:block" aria-hidden="true"><path d="M4 62 60 6l56 56z" fill="${W[i]}" stroke="${W[i]}" stroke-width="6" stroke-linejoin="round"/></svg>`; k.style.width = 'clamp(92px,13vw,150px)'; l.replaceWith(k); k.append(l); l.style.cssText = 'display:grid;min-width:0;border-radius:0 0 14px 14px'; });
} },
{ tj: 'Tahniah!', w: '#FFE08A', c: 'Jumpa lagi!', m() {
  const j = S.length - 1;
  papar(`<div class="baris" style="max-width:760px;gap:6px">${Array.from({ length: j }, (_, i) => `<svg class="muncul" width="58" height="58" viewBox="0 0 24 24" fill="${i < bintang.size ? '#FFC21A' : '#ffffff90'}" stroke="#B98200" stroke-width="1.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.9z"/></svg>`).join('')}</div>`);
  papar(`<div class="besar" style="font-size:clamp(40px,6vw,72px)">${bintang.size} / ${j} bintang</div>`); papar('<button type="button" class="bt u">Main semula</button>'); papar('<div>TerokaMath · Cikgu Ikhwan</div>');
  P.querySelector('.bt').onclick = () => { bintang.clear(); $('#bil').textContent = 0; pergi(0); }; ton(523, 659, 784, 1047); gaya('suka'); hujan(40);
} }
];
let kini = 0;
function pergi(i) {
  if (i < 0 || i >= S.length) return;
  kini = i; const s = S[i]; if (window.speechSynthesis) speechSynthesis.cancel();
  document.body.style.background = s.w; P.innerHTML = `<h1 class="tj">${s.tj}</h1>`; $('#trs').classList.remove('lagi');
  cakap(s.c); s.m();
  $('.laluan i').style.width = (i + 1) / S.length * 100 + '%'; $('#blk').disabled = !i; $('#trs').disabled = i === S.length - 1;
  history.replaceState(null, '', '#' + (i + 1));
}
$('#blk').onclick = () => pergi(kini - 1); $('#trs').onclick = () => pergi(kini + 1);
addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'PageDown') pergi(kini + 1); if (e.key === 'ArrowLeft' || e.key === 'PageUp') pergi(kini - 1); });
if (window.speechSynthesis) speechSynthesis.getVoices();
lukisBunyi(); pergi(Math.min(S.length, Math.max(1, parseInt(location.hash.slice(1)) || 1)) - 1);
