'use strict';
/* Tahun 2 · Bab 5: Masa dan Waktu. Buku teks Jilid 2 hlm 39–52.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 2 · Bab 5', tajuk: 'Masa dan Waktu' };
/* ==================== ALAT KECIL (sama dalam bab-bab t2) ==================== */
const MR = '#C4006E', DK = '#23304A', BI = '#1668B8';
const teks = (x, y, t, z = 40, w = DK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="${w}" text-anchor="${a}">${t}</text>`;
const grs = (x1, y1, x2, y2, w = DK, t = 4) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${w}" stroke-width="${t}" stroke-linecap="round" fill="none"/>`;
const KT = '<span class="ktk">?</span>', S2 = t => `<span style="white-space:nowrap">${t}</span>`;
const gb = (w, h, d, s = 1, l = '') => `<svg class="gb" width="${w * s}" height="${h * s}" viewBox="0 0 ${w} ${h}" ${l ? `role="img" aria-label="${l}"` : 'aria-hidden="true"'}>${d}</svg>`;
const brg = (g, h) => `<div class="brg">${g}<span class="hrg">${h}</span></div>`;
const tx = t => typeof pr === 'function' ? pr(t) : t; // pecahan bertingkat jika bab ada pr()
const dua = (kiri, kanan, w = 460) => papar(`<div class="ss"><div class="sk">${kiri}</div><div class="kn" style="width:${w}px">${kanan}</div></div>`);
const tekan = (g, fn) => { g.onclick = fn; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(); } }; };
const BTG = 'role="button" tabindex="0" style="cursor:pointer"';
/* soalan bergambar. Q: { g gambar, t teks, p pilihan, j jawapan, tip petunjuk, r rumusan }. o.sisi: gambar di kiri */
function pilih(Q, o = {}) {
  let q = 0; const ini = kini, w = papar(`<div class="${o.sisi ? 'ss' : 'plh'}"></div>`);
  const tanya = () => { const { g = '', t, p, j, tip, r } = Q[q]; let kunci = false; if (q) cakap(Q[q].c || 'Seterusnya!');
    w.innerHTML = `<div class="sk">${g}</div><div class="kn" style="width:${o.sisi ? (o.w || 560) + 'px' : 'auto'}"><div class="tny">${tx(t)}</div><div class="baris op">${p.map(x => `<button type="button" class="kad" data-v="${x}">${o.lukis ? o.lukis(x) : tx(x)}</button>`).join('')}</div></div>`;
    if (!g) w.querySelector('.sk').remove(); const z = Math.max(...p.map(x => String(x).length)); if (!o.lukis && z > 6) w.querySelectorAll('.op .kad').forEach(b => b.style.fontSize = z > 9 ? '32px' : '37px');
    w.querySelectorAll('.op .kad').forEach(b => b.onclick = () => { if (kunci) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(tip); } kunci = true; b.classList.add('ok'); if (r) w.querySelector('.tny').innerHTML = H(tx(r)); if (++q === Q.length) siap(o.c); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, r ? 2000 : 1300); } }); };
  tanya();
}
/* padankan: X: [[kunci, kiri, kanan]] tekan atas, kemudian bawah */
function padan(X, kls = '') {
  let a = null, j = 0;
  papar(`<div class="baris">${X.map(x => `<button type="button" class="kad a ${kls}" data-n="${x[0]}">${tx(x[1])}</button>`).join('')}</div>`); papar(`<div class="baris">${kocok(X).map(x => `<button type="button" class="kad b ${kls}" data-n="${x[0]}">${tx(x[2])}</button>`).join('')}</div>`);
  klik('.a', b => { P.querySelectorAll('.a').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); });
  klik('.b', b => { if (!a) return cakap('Pilih yang di atas dahulu.'); if (a.dataset.n !== b.dataset.n) { goyang(b); return silap(); }
    a.classList.remove('pilih'); a.classList.add('ok', 'jadi'); a.disabled = true; a.insertAdjacentHTML('beforeend', `<div class="muncul jd2">${b.innerHTML}</div>`); b.style.visibility = 'hidden'; a = null; if (++j === X.length) { P.lastElementChild.remove(); siap('Baca semua pasangan!'); } else betul(); });
}
/* ---------- muka jam (dari t3-masa), dengan lorekan minit dan gelang 5 hingga 60 ----------
   o: z saiz, k warna bingkai, lor [dari minit, hingga minit], gel bilangan nombor minit di luar, tk nombor boleh ditekan */
const LOR = '#BFE89A', jt = m => [Math.floor(m / 60) % 12 || 12, m % 60];
function muka(h, m, o = {}) {
  const { z = 260, k = '#8E5BD0', lor, gel, tk } = o, R = gel === undefined ? 140 : 176, p = (a, r) => [R + r * Math.sin(a * Math.PI / 180), R - r * Math.cos(a * Math.PI / 180)].map(x => x.toFixed(1)).join(' '), kcl = z < 200;
  const sek = lor && lor[1] > lor[0] ? (lor[1] - lor[0] >= 60 ? `<circle cx="${R}" cy="${R}" r="124" fill="${LOR}"/>` : `<path d="M${R} ${R}L${p(lor[0] * 6, 124)}A124 124 0 ${lor[1] - lor[0] > 30 ? 1 : 0} 1 ${p(lor[1] * 6, 124)}z" fill="${LOR}"/>`) : '';
  return `<svg class="gb mj" width="${z}" height="${z}" viewBox="0 0 ${2 * R} ${2 * R}" role="${tk ? 'group' : 'img'}" aria-label="Jam menunjukkan ${h}:${String(m).padStart(2, '0')}"><circle cx="${R}" cy="${R}" r="132" fill="#fff" stroke="${k}" stroke-width="14"/>${sek}${Array.from({ length: 60 }, (_, i) => `<path d="M${p(i * 6, i % 5 ? 114 : 109)}L${p(i * 6, 123)}" stroke="${DK}" stroke-width="${i % 5 ? 2.5 : 5}"/>`).join('')}${Array.from({ length: 12 }, (_, i) => { if (kcl && (i + 1) % 3) return ''; const [x, y] = p((i + 1) * 30, 93).split(' '); return `<g class="nbj" data-i="${i + 1}" ${tk ? `${BTG} aria-label="Nombor ${i + 1}"` : ''}>${tk ? `<circle cx="${x}" cy="${y}" r="24" fill="#FFE27A" fill-opacity="${i + 1 <= gel ? .9 : .35}"/>` : ''}${teks(x, +y + (kcl ? 13 : 10), i + 1, kcl ? 38 : gel === undefined ? 28 : 30)}</g>`; }).join('')}${Array.from({ length: gel || 0 }, (_, i) => { const [x, y] = p((i + 1) * 30, 158).split(' '); return teks(x, +y + 9, (i + 1) * 5, 30, MR); }).join('')}<path d="M${R} ${R}L${p(((h % 12) + m / 60) * 30, 50)}" stroke="#E0303F" stroke-width="12" stroke-linecap="round"/><path d="M${R} ${R}L${p(m * 6, 77)}" stroke="${DK}" stroke-width="8" stroke-linecap="round"/><circle cx="${R}" cy="${R}" r="9" fill="${DK}"/></svg>`;
}
const digital = (h, m, k = 58) => `<span class="dgt" style="font-size:${k}px">${h}:${String(m).padStart(2, '0')}</span>`, wkt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
const sebutJ = (h, m) => `pukul ${kataTeks(h)}${m ? ' ' + kataTeks(m) : ''}${m === 5 ? ' minit' : ''}`;
/* ---------- putar jarum: seret atau tekan. Q: [{ t arahan, h, m, tip, mula minit, r }] ---------- */
function putar(Q, o = {}) {
  let q = 0, t = 0, kunci = false; const ini = kini, e = dua('<div class="jmt" style="touch-action:none;cursor:grab"></div>', `<div class="tny"></div><div class="dg1" style="min-height:84px"></div>${o.minit ? '' : '<div class="baris"><button type="button" class="bt" data-t="-60">− 1 jam</button><button type="button" class="bt" data-t="60">+ 1 jam</button></div>'}<div class="baris"><button type="button" class="bt" data-t="-5">− 5 minit</button><button type="button" class="bt" data-t="5">+ 5 minit</button></div><button type="button" class="bt u" id="smk">Semak</button>`, 480);
  const K = e.querySelector('.jmt'), l = () => { t = (t + 1440) % 720; const [h, m] = jt(t); K.innerHTML = muka(h, m, { z: 396, lor: o.minit ? [0, m] : null }); e.querySelector('.dg1').innerHTML = o.minit ? H(`${m} minit`) : digital(h, m); };
  const mula = () => { t = Q[q].mula ?? 720; kunci = false; e.querySelector('.tny').innerHTML = Q[q].t; l(); };
  e.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (kunci) return; const d = +b.dataset.t; if (o.minit && (t % 60 + d < 0 || t % 60 + d > 55)) return goyang(b); t += d; ton(500); l(); });
  let seret = 0; const sudut = v => { const r = K.getBoundingClientRect(); return (Math.round(Math.atan2(v.clientX - r.left - r.width / 2, -(v.clientY - r.top - r.height / 2)) * 180 / Math.PI / 30) * 5 + 60) % 60; };
  K.onpointerdown = v => { if (!kunci) { seret = 1; K.setPointerCapture(v.pointerId); K.onpointermove(v); } }; K.onpointerup = K.onpointercancel = () => { seret = 0; };
  K.onpointermove = v => { if (!seret) return; let d = sudut(v) - t % 60; if (!o.minit) { if (d > 30) d -= 60; if (d < -30) d += 60; } if (d) { t += d; l(); } };
  $('#smk').onclick = () => { if (kunci) return; const c = Q[q]; if (t % 720 !== ((c.h % 12) * 60 + c.m) % 720) { goyang($('#smk')); return silap(c.tip || 'Lihat jarum minit.'); } kunci = true; e.querySelector('.tny').innerHTML = H(c.r); if (++q === Q.length) siap(o.c); else { betul(); setTimeout(() => { if (kini === ini) { mula(); cakap('Putar lagi!'); } }, 2000); } };
  mula();
}
/* ---------- gerakkan jarum setiap 5 minit dari waktu mula ---------- */
function gerak({ dari, n, l = 5, atas, akhir, r, c, btn }) {
  let j = 0; const e = dua('<div class="jmk"></div>', `<div class="tny">${atas}</div><div class="dg1"></div><button type="button" class="bt u" id="gk">${btn || `+ ${l} minit`}</button>`, 480);
  const s = () => { const [h, m] = jt(dari + j * l); e.querySelector('.jmk').innerHTML = muka(h, m, { z: 408, lor: [dari % 60, dari % 60 + j * l], gel: Math.min(12, Math.floor((dari % 60 + j * l) / 5)) }); e.querySelector('.dg1').innerHTML = digital(h, m); }; s();
  $('#gk').onclick = () => { if (j === n) return; j++; ton(420 + j * 35); s(); cakap(`${j * l} minit`); if (j === n) { $('#gk').outerHTML = H(r); if (akhir) e.querySelector('.tny').innerHTML = akhir; siap(c); } };
}
/* ---------- tulis waktu dalam angka: jam dahulu, kemudian minit. Q: [{ g, t, h, m, r }] ---------- */
function tulisJam(Q) {
  let q = 0, h = 0, kunci = false; const ini = kini, e = dua('', '<div class="tny"></div><div class="dg1"></div><div class="pdj"></div>', 560);
  const pad = () => { const M = h ? Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0')) : Array.from({ length: 12 }, (_, i) => i + 1); e.querySelector('.pdj').innerHTML = M.map(x => `<button type="button" class="bt" data-d="${+x}">${x}</button>`).join(''); e.querySelector('.dg1').innerHTML = `<span class="dgt">${h || '?'}:${'??'}</span>`;
    e.querySelectorAll('.pdj .bt').forEach(b => b.onclick = () => { if (kunci) return; const c = Q[q], d = +b.dataset.d; if (d !== (h ? c.m : c.h)) { goyang(b); return silap(h ? c.tm || 'Lihat jarum minit.' : c.tj || 'Lihat jarum jam (merah).'); } ton(560); if (!h) { h = d; pad(); return cakap('Sekarang minit.'); } kunci = true; e.querySelector('.dg1').innerHTML = digital(c.h, c.m); e.querySelector('.tny').innerHTML = H(c.r || sebutJ(c.h, c.m)); e.querySelector('.pdj').style.visibility = 'hidden'; if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 2100); } }); };
  const mula = () => { h = 0; kunci = false; const c = Q[q]; e.children[0].innerHTML = c.g; e.querySelector('.tny').innerHTML = c.t; e.querySelector('.pdj').style.visibility = ''; pad(); if (q) cakap('Jam dahulu.'); }; mula();
}
const jdl = (k, B) => `<table class="jd"><tr>${k.map(x => `<th>${x}</th>`).join('')}</tr>${B.map(b => `<tr>${b.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const langit = (w, d) => gb(130, 110, `<rect width="130" height="110" rx="20" fill="${w}"/>${d}`), MT = (y, w = '#FFD23F') => `<circle cx="65" cy="${y}" r="22" fill="${w}"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return grs(65 + 28 * Math.cos(a), y + 28 * Math.sin(a), 65 + 36 * Math.cos(a), y + 36 * Math.sin(a), w, 5); }).join('')}`;
const HR = [['Pagi', langit('#CFEFFF', MT(66) + '<path d="M0 74q65-20 130 0v16q0 20-20 20H20q-20 0-20-20z" fill="#7ED36B"/>'), 7, 45, 'Senaman'], ['Tengah hari', langit('#8FD8F7', MT(50)), 12, 0, 'Makan'], ['Petang', langit('#FFD9A0', MT(66, '#F0702A') + '<path d="M0 84q65-14 130 0v6q0 20-20 20H20q-20 0-20-20z" fill="#5DBB4C"/>'), 3, 25, 'Main congkak'], ['Malam', langit('#23304A', '<path d="M74 24a32 32 0 1 0 22 50 26 26 0 0 1-22-50z" fill="#FFE27A"/><g fill="#fff"><circle cx="24" cy="26" r="3"/><circle cx="104" cy="28" r="3"/><circle cx="26" cy="82" r="3"/></g>'), 8, 0, 'Jamuan']];
const lang = (e, h, c) => () => { e().insertAdjacentHTML('beforeend', `<div class="muncul">${h}</div>`); cakap(c); };
/* ==================== SLAID ==================== */
const A = {
/* 1 minit */
mSenggat: { tj: 'Senggatan Minit', sp: '5.1.1', hlm: 40, c: '1 senggatan ialah 1 minit. Tekan!', m() {
  let n = 0; const e = dua('<div class="jmk"></div>', '<div class="besar" style="font-size:76px"></div><button type="button" class="bt u" id="gk">+ 1 minit</button>', 480), s = () => { e.querySelector('.jmk').innerHTML = muka(12, n, { z: 408, lor: [0, n], gel: n === 5 ? 1 : 0 }); e.querySelector('.besar').textContent = `${n} minit`; }; s();
  $('#gk').onclick = () => { if (n === 5) return; n++; ton(430 + n * 60); s(); cakap(`${n} senggatan, ${n} minit.`); if (n === 5) { $('#gk').outerHTML = H('12 hingga 1: 5 minit'); siap('Ada 5 senggatan antara 12 dengan 1.'); } };
} },
mLima: { tj: 'Bilang Lima-lima', sp: '5.1.1', hlm: 41, c: 'Tekan 1, 2, 3 ... hingga 12.', m() {
  let n = 0; const e = dua('<div class="jmk"></div>', '<div class="besar" style="font-size:76px"></div><div class="hasil">Tekan nombor 1</div>', 460), s = () => { e.querySelector('.jmk').innerHTML = muka(n === 12 ? 1 : 12, n * 5 % 60, { z: 412, lor: [0, n * 5], gel: n, tk: 1 }); e.querySelector('.besar').textContent = `${n * 5} minit`; e.querySelectorAll('.nbj').forEach(g => tekan(g, () => { const i = +g.dataset.i; if (n === 12 || i <= n) return; if (i !== n + 1) return silap(`Tekan nombor ${n + 1}.`); n++; ton(400 + n * 40); s(); cakap(`${n * 5}`); e.querySelector('.hasil').textContent = n === 12 ? '1 pusingan = 60 minit' : `Tekan nombor ${n + 1}`; if (n === 12) siap('Sama seperti sifir 5!'); })); }; s();
} },
mSuku: { tj: 'Suku, Setengah, Sepusingan', sp: '5.1.1', hlm: 40, c: 'Lihat bahagian hijau.', m() {
  const X = [[12, 15, 'suku jam', '15 minit', '5, 10, 15.'], [2, 30, 'setengah jam', '30 minit', 'Dari 12 hingga 6.'], [3, 60, '1 pusingan lengkap', '60 minit', 'Jarum minit kembali ke 12.']];
  belajar([() => papar('<div class="baris sq" style="gap:24px;min-height:380px"></div>'), ...X.map(([h, m, n, t, c]) => () => { P.querySelector('.sq').insertAdjacentHTML('beforeend', `<div class="kjm muncul">${muka(h, m % 60, { z: 262, lor: [0, m], gel: m / 5 })}<b>${n}</b><span>= ${t}</span></div>`); cakap(c); })]);
} },
mPutar: { tj: 'Putar Jarum Minit', sp: '5.1.1', hlm: 40, c: 'Tarik jarum minit atau tekan butang.', m() { putar([10, 25, 40, 55].map(m => ({ t: `Tunjuk ${m} minit`, h: 12, m, r: `12 hingga ${m / 5}: ${m} minit`, tip: 'Bilang lima-lima dari 12.' })), { minit: 1 }); } },
mCuba: { tj: 'Cuba Jawab', sp: '5.1.1', hlm: 41, c: 'Bilang lima-lima dari 12.', m() {
  const q = (h, m, p, t) => ({ g: muka(h, m, { z: 400, lor: [0, m] }), t: t || 'Berapa minit?', p: p.map(x => x + ' minit'), j: m + ' minit', r: `12 hingga ${m / 5}: ${m} minit`, tip: '5, 10, 15, 20 ...', c: 'Berapa minit pula?' }); pilih([q(10, 20, [4, 15, 20]), q(6, 45, [9, 40, 45]), q(5, 50, [10, 50, 55]), q(1, 35, [7, 30, 35], 'Jarum minit di 7'), q(2, 55, [11, 50, 55], 'Jarum minit di 11')], { sisi: 1 });
} },
mCabar: { tj: 'Cabar Minda', sp: '5.1.1', hlm: 41, c: 'Lihat baik-baik. Mula dari mana?', m() { const g = muka(3, 45, { z: 400, lor: [10, 40] }); pilih([{ g, t: 'Adakah bahagian hijau 40 minit?', p: ['Ya', 'Tidak'], j: 'Tidak', r: 'Mula dari 2, bukan dari 12', tip: 'Bilang dari 2 hingga 8.' }, { g, t: 'Jadi, berapa minit?', p: ['30 minit', '35 minit', '45 minit'], j: '30 minit', r: '2 hingga 8: 30 minit', c: 'Bilang lima-lima dari 2.' }], { sisi: 1 }); } },
ingat1: { tj: 'Ingat!', sp: '5.1.1', hlm: 41, c: 'Salin dalam buku.', m() { ingat(['<mark>1 senggatan</mark> = 1 minit', '<mark>Suku jam</mark> = 15 minit', '<mark>Setengah jam</mark> = 30 minit', '<mark>1 pusingan lengkap</mark> = 60 minit']); } },
/* 2 sebut dan tulis */
sLima: { tj: 'Sekarang Pukul Berapa?', sp: '5.1.2', hlm: 42, c: 'Lihat jarum jam dahulu.', m() {
  let e; const k = () => e.querySelector('.kn'); belajar([() => { e = dua(muka(5, 15, { z: 404, k: '#5DBB4C' }), '', 520); }, lang(k, '<span class="tnd" style="color:#C9202F">jarum jam: 5</span>', 'Jarum merah lepas angka 5.'), lang(k, '<span class="tnd">jarum minit: 3 → 15 minit</span>', '5, 10, 15 minit.'), lang(k, digital(5, 15, 72), 'Tulis dalam angka.'), lang(k, H('pukul lima lima belas<br>pukul lima suku'), 'Kedua-dua cara betul. Sebut!')]);
} },
sTiga: { tj: 'Sebut Waktu', sp: '5.1.2', hlm: 42, c: 'Sebut dahulu. Kemudian tekan kad.', m() { bukaKad([[8, 5, 'pukul lapan lima minit'], [10, 0, 'pukul sepuluh'], [2, 30, 'pukul dua setengah']].map(([h, m, t]) => [muka(h, m, { z: 240 }), `<span class="kwt">${wkt(h, m)}<br>${t}</span>`])); } },
sPutar: { tj: 'Tunjuk Waktu', sp: '5.1.2', hlm: 43, c: 'Tarik jarum atau tekan butang.', m() { putar([[5, 15, 'pukul lima suku'], [2, 30, 'pukul dua setengah'], [4, 40], [7, 55]].map(([h, m, t]) => ({ t: `<span style="font-size:33px;white-space:nowrap">${t || sebutJ(h, m)}</span>`, h, m, r: t || sebutJ(h, m) }))); } },
sSebut: { tj: 'Cuba Jawab', sp: '5.1.2', hlm: 44, c: 'Jam dahulu, kemudian minit.', m() { const q = (h, m, p) => ({ g: muka(h, m, { z: 400, k: '#3C9FE0' }), t: 'Pukul berapa?', p: p.map(x => wkt(...x)), j: wkt(h, m), r: sebutJ(h, m), tip: 'Jarum jam pendek dan merah.' }); pilih([q(7, 30, [[6, 35], [7, 30], [8, 30]]), q(5, 20, [[4, 25], [5, 4], [5, 20]]), q(9, 25, [[5, 45], [9, 5], [9, 25]])], { sisi: 1 }); } },
sPadan: { tj: 'Angka dan Perkataan', sp: '5.1.3', hlm: 43, c: 'Tekan angka, kemudian perkataan.', m() { padan([[12, 5], [4, 40], [7, 55], [2, 30]].map(([h, m]) => [`${h}-${m}`, wkt(h, m), `<span class="kt2">${sebutJ(h, m)}</span>`]), 'pd2'); } },
sAngka: { tj: 'Tulis dalam Angka', sp: '5.1.3', hlm: 44, c: 'Tulis jam dahulu.', m() { tulisJam([[11, 20, 'pukul sebelas dua puluh'], [2, 15, 'pukul dua suku'], [12, 5, 'pukul dua belas lima minit'], [6, 30, 'pukul enam setengah']].map(([h, m, t]) => ({ g: `<div class="kad kt3">${t}</div>`, t: '', h, m, r: wkt(h, m), tj: 'Baca jamnya semula.', tm: 'Suku 15, setengah 30.' }))); } },
sKata: { tj: 'Tulis dalam Perkataan', sp: '5.1.3', hlm: 44, c: 'Baca jam digital.', m() { const q = (h, m, p) => ({ g: digital(h, m, 130), t: 'Dalam perkataan?', p, j: sebutJ(h, m), r: `${wkt(h, m)} &nbsp;${sebutJ(h, m)}`, tip: 'Jam dahulu, kemudian minit.' }); pilih([q(8, 55, ['pukul lapan lima puluh', 'pukul lapan lima puluh lima']), q(12, 30, ['pukul dua belas tiga puluh', 'pukul dua tiga puluh']), q(11, 5, ['pukul sebelas lima minit', 'pukul sebelas lima puluh'])]); } },
sBeza: { tj: 'Cabar Minda', sp: '5.1.2', hlm: 44, c: 'Adakah dua waktu ini sama?', m() { const g = `<div class="baris" style="gap:40px;flex-wrap:nowrap">${digital(3, 45, 84)}${muka(9, 15, { z: 330, k: '#3C9FE0' })}</div>`; pilih([{ g, t: 'Sama?', p: ['Ya', 'Tidak'], j: 'Tidak', r: 'Tidak sama', tip: 'Mana jarum jam yang pendek?' }, { g, t: 'Jam analog pukul berapa?', p: ['3:45', '9:15', '9:03'], j: '9:15', r: 'pukul sembilan suku', c: 'Jarum pendek menunjukkan jam.' }], { sisi: 1, w: 500 }); } },
ingat2: { tj: 'Ingat!', sp: '5.1.3', hlm: 43, c: 'Salin dalam buku.', m() { ingat(['Jarum <mark>pendek</mark> jam, jarum <mark>panjang</mark> minit', '5:15 <mark>pukul lima suku</mark>', '2:30 <mark>pukul dua setengah</mark>', '8:05 <mark>pukul lapan lima minit</mark>']); } },
/* 3 rekod */
rHari: { tj: 'Pagi, Tengah Hari, Petang, Malam', sp: '5.1.4', hlm: 45, c: 'Bila kita buat aktiviti ini?', m() {
  belajar([() => papar('<div class="baris hr" style="gap:16px;min-height:390px;align-items:stretch"></div>'), ...HR.map(([n, g, h, m, a]) => () => { P.querySelector('.hr').insertAdjacentHTML('beforeend', `<div class="kjm muncul" style="width:270px">${g}<b>${n}</b>${muka(h, m, { z: 164 })}<span>${wkt(h, m)} ${a}</span></div>`); cakap(`${a} pukul ${wkt(h, m)} ${n.toLowerCase()}.`); })]);
} },
rSuka: { tj: 'Sukaneka Sekolahku', sp: '5.1.4', hlm: 45, c: 'Lihat jam. Lengkapkan jadual.', m() {
  const X = [[7, 45, 'pagi', 'Senaman', 0], [8, 30, 'pagi', 'Tiup belon', 1], [12, 0, 'tengah hari', 'Makan', 2], [3, 25, 'petang', 'Main congkak', 2], [5, 20, 'petang', 'Cari harta karun', 1]], K = X.filter(x => x[4]).map(x => x[4] === 1 ? `${wkt(x[0], x[1])} ${x[2]}` : x[3]); let j = 0;
  papar(`<div class="ss" style="gap:36px"><table class="jd rk"><tr><th></th><th>Waktu</th><th>Aktiviti</th></tr>${X.map(([h, m, w, a, k]) => `<tr><td style="padding:3px 10px">${muka(h, m, { z: 60, k: '#3C9FE0' }).replace(/<g class="nbj"[\s\S]*?<\/g>/g, '')}</td><td>${k === 1 ? '<span class="ksg"></span>' : `${wkt(h, m)} ${w}`}</td><td>${k === 2 ? '<span class="ksg"></span>' : a}</td></tr>`).join('')}</table><div class="kn" style="width:330px">${kocok(K).map(x => `<button type="button" class="kad kata pl4" data-v="${x}">${x}</button>`).join('')}</div></div>`);
  const S = P.querySelectorAll('.ksg'); S[0].classList.add('kini'); klik('.pl4', b => { if (b.dataset.v !== K[j]) { goyang(b); return silap(/\d/.test(K[j]) ? 'Baca jam di sebelahnya.' : 'Baca waktu di sebelahnya.'); } S[j].outerHTML = `<b class="muncul" style="color:${MR}">${b.dataset.v}</b>`; b.style.visibility = 'hidden'; if (++j === K.length) { P.querySelector('.kn').innerHTML = H('Jadual lengkap!') + '<div>Pagi hingga petang</div>'; siap('Baca jadual bersama-sama.'); } else { S[j].classList.add('kini'); betul(); } });
} },
rKanak: { tj: 'Hari Kanak-kanak', sp: '5.1.4', hlm: 46, c: 'Rekod waktu. Jam dahulu.', m() { tulisJam([[8, 15], [9, 30], [10, 10], [11, 25], [12, 30]].map(([h, m]) => ({ g: muka(h, m, { z: 400, k: '#3C9FE0' }), t: 'Rekod waktu', h, m }))); } },
rKeluarga: { tj: 'Hari Keluarga', sp: '5.1.4', hlm: 46, c: 'Baca jadual.', m() { const g = jdl(['Waktu', 'Aktiviti'], [['8:45 pagi', 'Bersenam'], ['9:00 pagi', 'Pecah belon'], ['9:30 pagi', 'Lari ikat kaki']]).replace('class="jd"', 'class="jd bsr"'); pilih([{ g, t: 'Pecah belon pukul berapa?', p: ['8:45', '9:00', '9:30'], j: '9:00', r: 'Pecah belon pukul 9:00 pagi' }, { g, t: 'Aktiviti pukul 9:30 pagi?', p: ['Bersenam', 'Lari ikat kaki'], j: 'Lari ikat kaki', r: 'Lari ikat kaki pukul 9:30 pagi' }, { g, t: 'Aktiviti pertama?', p: ['Bersenam', 'Pecah belon'], j: 'Bersenam', r: 'Bersenam pukul 8:45 pagi' }], { sisi: 1, w: 540, c: 'Sekarang rancang aktiviti kamu!' }); } },
ingat3: { tj: 'Ingat!', sp: '5.1.4', hlm: 45, c: 'Salin dalam buku.', m() { ingat(['Rekod <mark>waktu</mark> dan <mark>aktiviti</mark>', '7:45 <mark>pagi</mark> <span>Senaman</span>', '12:00 <mark>tengah hari</mark> <span>Makan</span>', '3:25 <mark>petang</mark> <span>Main congkak</span>']); } },
/* 4 perkaitan */
pJam: { tj: '1 Jam Ada Berapa Minit?', sp: '5.2.1', hlm: 47, c: 'Kelas mula 3:00. Gerakkan jarum!', m() { gerak({ dari: 180, n: 12, atas: '3:00 hingga 4:00', r: '60 minit = 1 jam', c: 'Jarum jam bergerak dari 3 ke 4.' }); } },
pHari: { tj: '1 Hari Ada Berapa Jam?', sp: '5.2.1', hlm: 48, c: 'Mula 12:00 tengah malam. Tekan!', m() {
  let n = 0; const e = dua('<div class="jmk"></div>', '<div class="tny"></div><div class="brh"></div><button type="button" class="bt u" id="gk">+ 3 jam</button>', 620);
  const s = () => { const h = n * 3; e.querySelector('.jmk').innerHTML = muka(h % 12 || 12, 0, { z: 390, k: h > 12 ? '#F0702A' : '#3A4668' }); e.querySelector('.tny').textContent = `${h} jam`; e.querySelector('.brh').innerHTML = `<svg class="gb" width="600" height="130" viewBox="0 0 600 130" role="img" aria-label="Bar 24 jam">${[0, 1].map(k => `<rect x="${8 + k * 292}" y="30" width="${Math.max(0, Math.min(12, h - k * 12)) / 12 * 292}" height="50" fill="${k ? '#FFC27A' : '#9FB6E8'}"/><rect x="${8 + k * 292}" y="30" width="292" height="50" fill="none" stroke="${DK}" stroke-width="4"/>${h >= (k + 1) * 12 ? teks(154 + k * 292, 66, '12 jam', 32) : ''}`).join('')}${teks(86, 116, 'tengah malam', 23)}${teks(300, 116, 'tengah hari', 23)}${teks(512, 116, 'tengah malam', 23)}</svg>`; }; s();
  $('#gk').onclick = () => { if (n === 8) return; n++; ton(420 + n * 45); s(); cakap(n === 4 ? '1 pusingan: 12 jam. Tengah hari!' : `${n * 3} jam`); if (n === 8) { $('#gk').outerHTML = H('24 jam = 1 hari'); siap('12 jam + 12 jam = 24 jam'); } };
} },
pSelepas: { tj: '1 Jam Selepas Itu', sp: '5.2.1', hlm: 47, c: 'Jarum minit bergerak 1 pusingan.', m() { putar([[12, 0, 1], [3, 0, 4], [8, 30, 9]].map(([h, m, k]) => ({ t: `1 jam selepas ${wkt(h, m)}`, mula: h % 12 * 60 + m, h: k, m, r: `${sebutJ(k, m)}`, tip: 'Tambah 1 jam sahaja.' }))); } },
pPadan: { tj: 'Cuba Jawab', sp: '5.2.1', hlm: 48, c: 'Tekan atas, kemudian bawah.', m() { padan([['a', '1 jam', '60 minit'], ['b', '1 hari', '24 jam'], ['c', 'suku jam', '15 minit'], ['d', 'setengah jam', '30 minit']].map(([k, a, b]) => [k, `<span class="kt5">${a}</span>`, `<span class="kt5">${b}</span>`]), 'pd2'); } },
ingat4: { tj: 'Ingat!', sp: '5.2.1', hlm: 48, c: 'Salin dalam buku.', m() { ingat(['<mark>1 jam</mark> = 60 minit', '<mark>1 hari</mark> = 24 jam', '12 jam + 12 jam = 24 jam']); } },
/* 5 masalah */
xAlex: { tj: 'Alex ke Sekolah', sp: '5.3.1', hlm: 49, c: 'Bertolak 7:00. Tiba: jarum minit di 4.', m() { putar([{ t: 'Jarum minit di 4', mula: 420, h: 7, m: 20, r: 'Alex tiba pukul 7:20 pagi', tip: 'Jarum minit di 4.' }], { c: '4 × 5 minit = 20 minit' }); } },
xNaveena: { tj: 'Jamuan Naveena', sp: '5.3.1', hlm: 49, c: 'Sampai 8:00 malam. Tunggu 25 minit.', m() { gerak({ dari: 480, n: 5, atas: 'Bermula selepas 25 minit', r: 'Bermula 8:25 malam', c: 'Bilang lima-lima. Berhenti di 5.' }); } },
xCerita: { tj: 'Aktiviti Bercerita', sp: '5.3.1', hlm: 50, c: 'Mula pukul dua. Selama 1 jam.', m() { gerak({ dari: 120, n: 4, l: 15, atas: 'Mula 2:00, selama 1 jam', r: 'Tamat pukul 3:00', c: '1 jam ialah 1 pusingan lengkap.' }); } },
xCuba: { tj: 'Cuba Jawab', sp: '5.3.1', hlm: 51, c: 'Fikir dahulu.', m() {
  const q = (g, t, p, j, r, tip) => ({ g, t: `<span class="s38">${t}</span>`, p, j, r, tip }); pilih([q(muka(9, 30, { z: 360 }), 'Gotong-royong bermula 9:30 pagi.', ['pukul sembilan', 'pukul sembilan setengah'], 'pukul sembilan setengah', 'pukul sembilan tiga puluh'), q(muka(4, 0, { z: 360 }), 'Catur mula 4:00. Tamat: jarum minit di 8. Pukul berapa?', ['4:08', '4:40', '8:00'], '4:40', 'Tamat pukul 4:40 petang', '8 × 5 minit'), q(muka(12, 0, { z: 360, lor: [0, 60] }), 'Nani mewarna selama 1 jam. Berapa minit?', ['12 minit', '30 minit', '60 minit'], '60 minit', '1 jam = 60 minit'), q(digital('?', '??', 120), 'Masuk Mega Aquaria pukul tiga suku petang.', ['3:04', '3:15', '3:45'], '3:15', '3:15 petang', 'Suku ialah 15 minit.')], { sisi: 1, w: 640 });
} },
xRoda: { tj: 'Roda Masa', sp: '5.3.1', hlm: 52, c: 'Tekan Putar. Sebut waktunya!', m() {
  let n = 0, ada = 0, t = 125; const e = dua('<div class="jmk"></div>', '<div class="tny">Pukul berapa?</div><div class="dg1" style="min-height:150px;display:grid;gap:12px;justify-items:center;align-content:center"></div><div class="baris"><button type="button" class="bt u" id="pt">Putar</button><button type="button" class="bt" id="jw">Jawapan</button></div>', 520), s = () => { const [h, m] = jt(t); e.querySelector('.jmk').innerHTML = muka(h, m, { z: 408, gel: 12 }); e.querySelector('.dg1').innerHTML = `<span class="dgt">?:??</span>`; ada = 0; }; s();
  $('#pt').onclick = () => { let b; do b = Math.floor(Math.random() * 144) * 5; while (b === t); t = b; s(); ton(500, 600, 700); cakap('Sebut waktunya!'); };
  $('#jw').onclick = () => { if (ada) return; ada = 1; const [h, m] = jt(t); e.querySelector('.dg1').innerHTML = digital(h, m) + H(sebutJ(h, m)); ton(660); if (++n === 3) siap('Hebat! Boleh main lagi.'); else cakap('Betul? Putar lagi!'); };
} },
ingat5: { tj: 'Ingat!', sp: '5.3.1', hlm: 50, c: 'Salin dalam buku.', m() { ingat(['<mark>Baca</mark> waktu mula', '<mark>Bilang lima-lima</mark> pada jam', '1 jam = <mark>1 pusingan lengkap</mark>', '<mark>Tulis</mark> pagi, petang atau malam']); } }
};
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Kenali Minit', w: '#BFE8A8', i: muka(12, 15, { z: 84, lor: [0, 15] }), s: ['mSenggat', 'mLima', 'mSuku', 'mPutar', 'mCuba', 'mCabar', 'ingat1'] },
  { nama: 'Sebut dan Tulis Waktu', w: '#8FD8F7', i: digital(5, 15, 34), s: ['sLima', 'sTiga', 'sPutar', 'sSebut', 'sPadan', 'sAngka', 'sKata', 'sBeza', 'ingat2'] },
  { nama: 'Rekod Waktu', w: '#FFD98A', i: HR[0][1].replace('width="130" height="110"', 'width="98" height="83"'), s: ['rHari', 'rSuka', 'rKanak', 'rKeluarga', 'ingat3'] },
  { nama: 'Perkaitan Waktu', w: '#E3CCFF', i: '<span style="font-size:.75em">24 jam</span>', s: ['pJam', 'pHari', 'pSelepas', 'pPadan', 'ingat4'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['xAlex', 'xNaveena', 'xCerita', 'xCuba', 'xRoda', 'ingat5'] }
];
mulaNota();
