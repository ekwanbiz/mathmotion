'use strict';
/* =================== UNGKAPAN ALGEBRA · SOALAN BAB 4 (Tingkatan 1, KP2027) =================== */
// Semua nama global berawalan "ua" / "UA". Gaya ayat: ikut cara buku teks bertanya (satu arahan, satu ayat).
// Situasi ditulis penuh satu per satu bersama set nombor yang munasabah (tiada ayat bercantum rawak).

const uaRG = { i: (a, b) => ri(a, b), p: a => pick(a) };
const uaRW = { i: (a, b) => wri(a, b), p: a => wpick(a) };
const uaNZ = (r, a, b) => { let v; do v = r.i(a, b); while (v === 0); return v; };
const uaG = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const uaM = s => String(s).replace(/-/g, '−');
const uaN = v => { const [a, b] = String(+(+v).toFixed(6)).split('.'); return uaM(a.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + (b ? '.' + b : '')); };
const uaV = s => s.replace(/[a-z]+/gi, '<i>$&</i>');
// pekali: nombor atau pecahan [a, b]; sebutan: [pekali, 'x²y']; ungkapan: senarai sebutan
const uaQ = c => { if (!Array.isArray(c)) return [c, 1]; const g = uaG(c[0], c[1]); return [c[0] / g, c[1] / g]; };
const uaTam = (x, y) => { const [a, b] = uaQ(x), [c, d] = uaQ(y); const q = uaQ([a * d + c * b, b * d]); return q[1] === 1 ? q[0] : q; };
const uaDar = (x, y) => { const [a, b] = uaQ(x), [c, d] = uaQ(y); const q = uaQ([a * c, b * d]); return q[1] === 1 ? q[0] : q; };
const uaT = (c, v, awal) => {
  const [a, b] = uaQ(c); if (a === 0) return '';
  const m = Math.abs(a), k = b === 1 ? (m === 1 && v ? '' : uaN(m)) : fr(m, b);
  return (awal ? (a < 0 ? '−' : '') : (a < 0 ? ' − ' : ' + ')) + k + uaV(v || '');
};
const uaE = T => { let s = ''; T.forEach(([c, v]) => { s += uaT(c, v, !s); }); return s || '0'; };
const uaKum = T => { const o = [], m = {}; T.forEach(([c, v]) => { if (!(v in m)) { m[v] = 0; o.push(v); } m[v] = uaTam(m[v], c); }); return o.sort((a, b) => (a === '') - (b === '')).map(v => [m[v], v]).filter(x => uaQ(x[0])[0] !== 0); };
const uaSus = T => { const o = []; T.forEach(t => { const i = o.map(x => x[1]).lastIndexOf(t[1]); i < 0 ? o.push(t) : o.splice(i + 1, 0, t); }); return o.sort((a, b) => (a[1] === '') - (b[1] === '')); };  // susun sebutan serupa bersebelahan
const uaKali = (k, T) => T.map(([c, v]) => [uaDar(c, k), v]);
const uaK = s => `(${s})`;
const uaI = s => `<i>${s}</i>`;
const UANAMA = ['Aina', 'Hakim', 'Mei Xin', 'Wei Jie', 'Kavitha', 'Arvind', 'Nurin', 'Danish'];
const UAP = [['x', 'y'], ['a', 'b'], ['p', 'q'], ['m', 'n'], ['h', 'k'], ['r', 't']];
const uaKocok = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r.i(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uaAmbil = (r, i, a, k = 1) => i == null ? r.p(a) : a[i * k % a.length];  // bank: ambil berselang supaya tidak berulang

// soalan panjang: ayat situasi, kemudian bahagian (a), (b), …
const uaJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcd'[i]})</b> ${b}</span>`).join('')}</span>`;
const uaA = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const uaTbl = (kepala, baris) => `<table class="jd">${kepala ? `<thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead>` : ''}<tbody>${baris.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

/* =================== rajah =================== */
const uaTx = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 18}" font-weight="600" fill="var(--${o.c || 'tx'})">${t.replace(/<i>/g, '<tspan font-style="italic">').replace(/<\/i>/g, '</tspan>')}</text>`;
const UAW = ['tr', 'am', 'pk', 'gr'];
// balang berlabel x dan guli
function uaBalang(j, g, v) {
  const L = Math.max(j * 92 + (g ? Math.ceil(g / 2) * 30 + 26 : 0) + 20, 230), x0 = (L - (j * 92 + (g ? Math.ceil(g / 2) * 30 + 20 : 0))) / 2; let s = '';
  for (let k = 0; k < j; k++) { const x = x0 + k * 92 + 8; s += `<rect x="${x + 12}" y="8" width="52" height="13" rx="4" fill="none" stroke="var(--tx)" stroke-width="2"/><rect x="${x}" y="21" width="76" height="86" rx="17" fill="var(--tr)" fill-opacity=".2" stroke="var(--tx)" stroke-width="2"/>${uaTx(x + 38, 72, uaI(v), { s: 26 })}`; }
  for (let k = 0; k < g; k++) s += `<circle cx="${x0 + j * 92 + 32 + Math.floor(k / 2) * 30}" cy="${62 + (k % 2) * 32}" r="11" fill="var(--${UAW[k % 4]})" fill-opacity=".65" stroke="var(--tx)" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 ${L} 116" role="img" aria-label="Balang dan guli">${s}</svg>`;
}
// jubin algebra: senarai [bilangan, 'x' | '1']
function uaJubin(G) {
  let x = 12, s = '';
  G.forEach(([n, t], k) => { if (k) { s += uaTx(x + 12, 60, '+', { s: 22 }); x += 26; }
    if (t !== '1') for (let q = 0; q < n; q++) { s += `<rect x="${x}" y="14" width="24" height="80" rx="3" fill="var(--gr)" fill-opacity=".4" stroke="var(--tx)" stroke-width="1.5"/>${uaTx(x + 12, 60, uaI(t), { s: 17 })}`; x += 27; }
    else { const kol = Math.ceil(n / 3); for (let q = 0; q < n; q++) s += `<rect x="${x + Math.floor(q / 3) * 27}" y="${14 + (q % 3) * 28}" width="24" height="24" rx="3" fill="var(--am)" fill-opacity=".4" stroke="var(--tx)" stroke-width="1.5"/>${uaTx(x + Math.floor(q / 3) * 27 + 12, 31 + (q % 3) * 28, '1', { s: 15 })}`; x += kol * 27; } });
  const W = Math.max(x + 10, 300), dx = (W - x - 10) / 2;
  return `<svg viewBox="${-dx} 0 ${W} 108" role="img" aria-label="Jubin algebra">${s}</svg>`;
}
// model bar: k baris, setiap baris a petak v dan satu petak b
function uaBar(k, a, b, v) {
  const u = 52, w = 118, L = a * u + w, x0 = (400 - L) / 2, H = k * 38 + 20; let s = '';
  for (let j = 0; j < k; j++) { const y = 10 + j * 38; for (let q = 0; q < a; q++) s += `<rect x="${x0 + q * u}" y="${y}" width="${u}" height="38" fill="var(--am)" fill-opacity=".35" stroke="var(--tx)" stroke-width="1.5"/>${uaTx(x0 + (q + .5) * u, y + 25, uaI(v))}`; s += `<rect x="${x0 + a * u}" y="${y}" width="${w}" height="38" fill="var(--gr)" fill-opacity=".35" stroke="var(--tx)" stroke-width="1.5"/>${uaTx(x0 + a * u + w / 2, y + 25, String(b))}`; }
  return `<svg viewBox="0 0 400 ${H}" role="img" aria-label="Model bar">${s}</svg>`;
}
// kawasan bentuk L (tidak mengikut skala)
function uaL(bawah, kanan, tingkat) {
  return `<svg viewBox="0 0 476 268" role="img" aria-label="Kawasan berbentuk L"><path d="M60 24H210V104H350V204H60Z" fill="var(--gr)" fill-opacity=".22" stroke="var(--tx)" stroke-width="2.5" stroke-linejoin="round"/>${uaTx(205, 228, bawah + ' m', { s: 17 })}${uaTx(358, 160, kanan + ' m', { a: 'start', s: 17 })}${uaTx(218, 68, tingkat + ' m', { a: 'start', s: 17 })}${uaTx(220, 258, 'Rajah tidak mengikut skala', { s: 14, c: 'mu' })}</svg>`;
}
// segi empat tepat besar dengan bahagian yang dipotong
function uaPotong(P, L, p, l) {
  return `<svg viewBox="0 0 440 256" role="img" aria-label="Kad dengan bahagian yang dipotong"><rect x="60" y="34" width="300" height="156" fill="var(--tr)" fill-opacity=".28" stroke="var(--tx)" stroke-width="2.5"/><rect x="100" y="76" width="130" height="82" fill="var(--diag)" stroke="var(--tx)" stroke-width="2" stroke-dasharray="7 5"/>${uaTx(210, 24, P + ' cm', { s: 17 })}${uaTx(368, 118, L + ' cm', { a: 'start', s: 17 })}${uaTx(165, 68, p + ' cm', { s: 16 })}${uaTx(238, 122, l + ' cm', { a: 'start', s: 16 })}${uaTx(210, 238, 'Rajah tidak mengikut skala', { s: 14, c: 'mu' })}</svg>`;
}
// corak batang mancis: n bentuk bersisi s bersambung (s = 3 atau 4)
function uaCorak(s) {
  const u = 34, seg = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="var(--am)" stroke-width="4.5" stroke-linecap="round"/>`; let x = 24, o = '';
  for (let n = 1; n <= 3; n++) {
    const w = s === 4 ? n * u : (n + 1) * u / 2, c = x + w / 2;
    if (s === 4) for (let k = 0; k <= n; k++) { o += seg(x + k * u, 26, x + k * u, 26 + u); if (k < n) o += seg(x + k * u, 26, x + (k + 1) * u, 26) + seg(x + k * u, 26 + u, x + (k + 1) * u, 26 + u); }
    else { const h = u * .866, P = k => [x + k * u / 2, k % 2 ? 60 - h : 60]; for (let k = 0; k <= n; k++) o += seg(...P(k), ...P(k + 1)); for (let k = 0; k < n; k++) o += seg(...P(k), ...P(k + 2)); }
    o += uaTx(c, 92, 'Corak ' + n, { s: 15 }); x += w + 58;
  }
  return `<svg viewBox="0 0 ${x - 34} 104" role="img" aria-label="Corak batang mancis">${o}</svg>`;
}

/* =================== QV: cara tanya =================== */
const QV = { soalan: [d => ({ q: d.q })] };
const uaPjg = q => q.includes('class="qj"') || q.replace(/<[^>]*>/g, '').length < 150 ? q : uaJ(q);
const uaS = (q, ans, work, fig, figAns) => GEN_LQ('soalan', { q: uaPjg(q), ans, work }, Object.assign({}, fig ? { fig } : {}, figAns ? { figAns } : {}));
const uaD = senarai => (r, i) => { const o = senarai[i == null ? r.i(0, senarai.length - 1) : i % senarai.length](r); return uaS(o.q, o.ans, o.work, o.fig, o.figAns); };

const UA = {};
/* =================== mudah =================== */
const UAWK = [['n', 'bilangan pelawat ke Zoo Negara setiap hari'], ['x', 'umur jurulatih pasukan bola jaring sekolah'], ['θ', 'sudut bukaan tingkap bilik Puan Lim'], ['m', 'jisim seekor anak gajah'], ['h', 'tinggi pokok kelapa di hadapan rumah Encik Muthu'], ['n', 'bilangan gula-gula di dalam sebuah balang'], ['t', 'masa yang diambil oleh Hana untuk menyiapkan kerja rumah'], ['θ', 'perubahan suhu di Cameron Highlands'], ['y', 'harga sebiji durian di pasar tani']];
UA.wakil = (r, i) => { const [v, k] = uaAmbil(r, i, UAWK, 2); return uaS(`Wakilkan pemboleh ubah dalam pernyataan yang berikut dengan menggunakan huruf atau simbol yang sesuai.<br>${k[0].toUpperCase() + k.slice(1)}.`, `Contoh jawapan: ${uaI(v)} = ${k}`, ['Kuantiti itu tidak diketahui atau berubah-ubah nilainya.', v === 'θ' ? 'Simbol <i>θ</i> sering digunakan untuk mewakili sudut atau perubahan suhu.' : 'Pilih mana-mana huruf untuk mewakili kuantiti itu.']); };
const UAPM = [[0, 'Bilangan hari dalam seminggu.', 'bilangan hari dalam seminggu sentiasa 7 hari'], [1, 'Bilangan penumpang di dalam sebuah tren LRT.', 'bilangan penumpang berbeza pada setiap masa'], [0, 'Tinggi Menara Kuala Lumpur.', 'tinggi menara itu tidak berubah'], [1, 'Suhu air yang sedang dipanaskan di dalam cerek.', 'suhu air meningkat semasa dipanaskan'], [1, 'Jisim seorang bayi dari bulan pertama hingga bulan keenam.', 'jisim bayi bertambah apabila bayi itu membesar'], [0, 'Jarak antara dua batang tiang gol di padang sekolah.', 'kedudukan tiang gol itu tidak berubah'], [1, 'Paras air sungai sepanjang musim tengkujuh.', 'paras air berbeza mengikut jumlah hujan'], [0, 'Bilangan minit dalam satu jam.', 'satu jam sentiasa 60 minit'], [1, 'Masa yang diambil oleh Syamil untuk berjalan ke sekolah setiap hari.', 'masa yang diambil berbeza pada setiap hari']];
UA.pemalar = (r, i) => { const [v, k, s] = uaAmbil(r, i, UAPM); return uaS(`Tentukan sama ada kuantiti yang berikut ialah pemalar atau pemboleh ubah. Berikan sebab untuk jawapan anda.<br>${k}`, `${v ? 'Pemboleh ubah' : 'Pemalar'}. Mempunyai nilai yang ${v ? 'berubah' : 'tetap'} kerana ${s}.`, ['Pemalar mempunyai nilai yang tetap.', 'Pemboleh ubah mempunyai nilai yang berubah-ubah mengikut masa atau keadaan.']); };
UA.guli = (r, i) => { const [j, g] = uaAmbil(r, i, [[1, 7], [3, 0], [2, 5], [2, 8], [3, 4], [1, 9], [3, 6], [4, 0]], 2), v = r.p(['x', 'y', 'n']); return uaS(`Setiap balang mengandungi ${uaI(v)} biji guli.<br>Tulis satu ungkapan algebra bagi jumlah guli dalam gambar rajah.`, `${g ? uaK(uaE([[j, v], [g, '']])) : uaE([[j, v]])} biji guli`, [`${j} buah balang = ${j === 1 ? '' : `${j} × ${uaI(v)} = `}${uaE([[j, v]])} biji guli`, g ? `Guli di luar balang = ${g} biji` : '', g ? `Jumlah = ${uaE([[j, v], [g, '']])}` : ''].filter(Boolean), uaBalang(j, g, v)); };
UA.bentuk = (r, i) => {
  const v = r.p(['x', 'y', 'p', 'k', 'm', 'w']), n = r.i(3, 15), k = r.i(2, 6), x = uaI(v), K = ['', '', 'dua', 'tiga', 'empat', 'lima', 'enam'][k];
  const [a, e] = uaAmbil(r, i, [[`${x} ditolak daripada ${n}.`, `${n} − ${x}`], [`Hasil tambah ${K} kali ${x} dan ${n}.`, `${k}${x} + ${n}`], [`Nilai ${x} ditambah kepada ${n}.`, `${x} + ${n}`], [`${x} dibahagi dengan ${n}.`, fr(x, n)], [`${n} kurang daripada ${x}.`, `${x} − ${n}`], [`Hasil darab ${x} dan ${n}.`, `${n}${x}`], [`${n} ditolak daripada ${K} kali ${x}.`, `${k}${x} − ${n}`], [`${n} lebih daripada ${x}.`, `${x} + ${n}`], [`Separuh daripada ${x} ditambah dengan ${n}.`, `${fr(x, 2)} + ${n}`]]);
  const nota = /ditolak daripada|kurang daripada/.test(a) ? 'Perhatikan tertib penolakan. Nilai yang dikurangkan ditulis dahulu.' : /kali|darab/.test(a) ? `${k > 1 && /kali/.test(a) ? k : n} × ${x} ditulis ${/kali/.test(a) ? k : n}${x}.` : 'Kenal pasti operasi yang digunakan: tambah, tolak, darab atau bahagi.';
  return uaS(`Bentukkan satu ungkapan algebra bagi pernyataan yang berikut.<br>${a}`, e, [nota, `Ungkapan algebra: ${e}`]);
};
const uaBlk = (e, j, w) => ({ q: `Tuliskan satu pernyataan atau situasi bagi ungkapan algebra yang berikut.<br>${e}`, ans: `Contoh jawapan: ${j}`, work: w });
UA.balik = uaD([
  r => { const k = r.p([3, 4, 6]), n = r.i(2, 9), K = { 3: 'tiga', 4: 'empat', 6: 'enam' }[k]; return uaBlk(`${k}${uaI('w')} − ${n}, dengan keadaan ${uaI('w')} ialah satu nombor.`, `${n} ditolak daripada ${K} kali nombor ${uaI('w')}.`, [`${k}${uaI('w')} bermaksud ${K} kali ${uaI('w')}.`, `− ${n} bermaksud ditolak ${n}.`]); },
  r => { const n = r.i(3, 8), N = r.p(['Syahmi', 'Jia Wen', 'Prakash']); return uaBlk(`Umur ${N} ialah (${uaI('y')} + ${n}) tahun, dengan keadaan ${uaI('y')} tahun ialah umur adiknya.`, `${N} berumur ${n} tahun lebih tua daripada adiknya.`, [`+ ${n} bermaksud ${n} lebih daripada ${uaI('y')}.`]); },
  r => { const n = r.p([5, 8, 10]); return uaBlk(`Harga sehelai baju ialah RM(2${uaI('s')} − ${n}), dengan keadaan RM${uaI('s')} ialah harga sehelai tudung.`, `Harga sehelai baju ialah RM${n} kurang daripada dua kali harga sehelai tudung.`, [`2${uaI('s')} bermaksud dua kali harga sehelai tudung.`, `− ${n} bermaksud RM${n} kurang.`]); },
  r => { const n = r.p([12, 15, 20]); return uaBlk(`${n}(${uaI('j')} − ${uaI('k')}), dengan keadaan RM${uaI('j')} dan RM${uaI('k')} masing-masing ialah harga jual dan harga kos bagi sebungkus kuih.`, `Jumlah keuntungan, dalam RM, bagi jualan ${n} bungkus kuih.`, ['Keuntungan = harga jual − harga kos', `Keuntungan bagi sebungkus kuih = RM(${uaI('j')} − ${uaI('k')})`, `Darab dengan ${n} bagi ${n} bungkus.`]); },
  r => { const n = r.p([4, 5, 8]); return uaBlk(`Setiap orang murid menerima ${fr(uaI('x'), n)} keping biskut, dengan keadaan ${uaI('x')} ialah jumlah biskut.`, `Sebanyak ${uaI('x')} keping biskut dibahagikan sama banyak kepada ${n} orang murid.`, [`${fr(uaI('x'), n)} bermaksud ${uaI('x')} dibahagi dengan ${n}.`]); }
]);
// [ungkapan, serupa?, sebab]
const UASR = [
  r => [uaE([[r.i(5, 9), 't'], [-1, 't']]).replace('− <i>t', '− 0.5<i>t'), 1, 'Pemboleh ubah yang sama dan kuasa yang sama.'], r => [uaE([[1, 'y²'], [[1, 3], 'y']]), 0, `Pemboleh ubah ${uaI('y')} mempunyai kuasa yang berbeza.`],
  r => [uaE([[r.i(3, 9), 'ab'], [r.i(2, 6), 'ba']]), 1, `Pemboleh ubah ${uaI('ab')} sama dengan ${uaI('ba')} dan kuasa yang sama.`], r => [uaE([[r.i(3, 8), 'mn'], [-1, 'mk']]), 0, `Pemboleh ubah ${uaI('mn')} tidak sama dengan ${uaI('mk')}.`],
  r => [uaE([[-r.i(3, 9), 'k'], [[3, 4], 'k']]), 1, 'Pemboleh ubah yang sama dan kuasa yang sama.'], r => { const n = r.i(4, 9); return [uaE([[n, 'c'], [n, 'd']]), 0, `Pemboleh ubah ${uaI('c')} tidak sama dengan pemboleh ubah ${uaI('d')}.`]; },
  r => [uaE([[r.i(2, 7), 'p²q'], [-r.i(2, 7), 'qp²']]), 1, `Pemboleh ubah ${uaV('p²q')} sama dengan ${uaV('qp²')} dan kuasa yang sama.`], r => [uaE([[r.i(2, 7), 'x²y'], [r.i(2, 7), 'xy²']]), 0, `Pemboleh ubah ${uaI('x')} dan ${uaI('y')} mempunyai kuasa yang berbeza.`]
];
UA.serupa = (r, i) => { const [e, s, b] = uaAmbil(r, i, UASR, 3)(r); return uaS(`Tentukan sama ada sebutan-sebutan dalam ungkapan algebra yang berikut ialah sebutan serupa atau sebutan tak serupa. Berikan sebab untuk jawapan anda.<br>${e}`, `Sebutan ${s ? 'serupa' : 'tak serupa'}. ${b}`, ['Bandingkan pemboleh ubah dan kuasanya. Pekali tidak perlu dibandingkan.', b]); };
UA.kumpul = r => {
  const [u, w] = r.p(UAP), g = [[uaT(r.i(2, 9), u + w, 1), uaT(-r.i(2, 9), w + u, 1)], [uaT(-r.i(2, 9), u + '²', 1), uaT([1, r.i(2, 5)], u + '²', 1)], [uaT(r.i(2, 9), w, 1), uaT(1, w, 1)]], a = uaKocok(r, g.flat());
  return uaS('Kenal pasti dan nyatakan sebutan serupa bagi sebutan-sebutan algebra dalam jadual.', g.map(x => x.join(' dan ')).join('<br>'), ['Sebutan serupa mempunyai pemboleh ubah yang sama dan kuasa yang sama.', `${uaI(u + w)} = ${uaI(w + u)} mengikut hukum kalis tukar tertib.`], uaTbl(null, [a.slice(0, 3), a.slice(3)]));
};
// [pekali, sebutan, bahagian yang ditanya, baki faktor] : sebutan = baki × bahagian
UA.pekali = (r, i) => {
  const c = r.i(2, 12), [u, w] = r.p(UAP), t = uaAmbil(r, i, [[c, u + w, u, uaT(c, w, 1)], [-c, u + w, u + w, uaM(-c)], [c, u + w, c + w, uaI(u)], [c, u + '²' + w, u + '²', uaT(c, w, 1)], [r.p([[5, 4], [2, 3], [3, 8], [4, 9]]), u, u, 0], [-c, u + w + '²', w + '²', uaT(-c, u, 1)]]), S = uaT(t[0], t[1], 1), b = t[3] || fr(...uaQ(t[0]));
  return uaS(`Diberi ${S}, tentukan pekali bagi ${uaV(String(t[2]))}.`, b, [`${S} = ${b} × ${uaV(String(t[2]))}`, `Maka, pekali bagi ${uaV(String(t[2]))} ialah ${b}.`]);
};
UA.sebutan = r => { const [u, w] = r.p(UAP), a = r.i(2, 9), b = uaNZ(r, -9, -1), c = r.i(2, 12), tuk = r.i(0, 1), T = tuk ? [[b, u], [a, w], [c, '']] : [[a, u], [b, w], [c, '']]; return uaS(uaJ(`Diberi ungkapan algebra ${uaE(T)}.`, 'Berapakah bilangan sebutan dalam ungkapan itu?', `Nyatakan pekali bagi ${uaI(u)} dan pekali bagi ${uaI(w)}.`), uaA('3', `Pekali bagi ${uaI(u)} ialah ${uaM(T[0][0])}, pekali bagi ${uaI(w)} ialah ${uaM(T[1][0])}`), [`Sebutan-sebutannya ialah ${uaT(...T[0], 1)}, ${uaT(...T[1], 1)} dan ${c}.`, `${uaT(...T[0], 1)} = ${uaM(T[0][0])} × ${uaI(u)}`, `${uaT(...T[1], 1)} = ${uaM(T[1][0])} × ${uaI(w)}`]); };
const uaRing = (T, tajuk) => uaS(`Permudahkan ${uaE(T)}.`, uaE(uaKum(T)), [`Kumpulkan sebutan serupa: ${uaE(uaSus(T))}`, `= ${uaE(uaKum(T))}`]);
UA.tambah = (r, i) => {
  const [u, w] = r.p(UAP), k = i == null ? r.i(0, 2) : i % 3, a = r.i(3, 9), c = r.i(1, 6), b = r.i(2, 9), d = r.i(2, 9);
  if (k === 0) return uaRing([[a, u], [-b, ''], [c, u], [d + b, '']]);
  if (k === 1) return uaRing([[a + c, u], [b, w], [-c, u], [d, w]]);
  return uaRing([[a, u], [b, ''], [-c - a, u], [-d, '']].map((t, j) => j === 3 && b === d ? [-d - 1, ''] : t));
};
UA.darab = (r, i) => {
  const [u, w] = r.p(UAP), k = i == null ? r.i(0, 3) : i % 4, a = r.i(2, 9), b = r.i(2, 9);
  if (k === 0) return uaS(`Permudahkan ${uaM(-a)} × ${b}${uaI(u)}.`, uaT(-a * b, u, 1), [`${uaM(-a)} × ${b} = ${uaM(-a * b)}`, `Maka, ${uaM(-a)} × ${b}${uaI(u)} = ${uaT(-a * b, u, 1)}`]);
  if (k === 1) return uaS(`Permudahkan ${uaT(a * b, u + '²', 1)} ÷ ${a}.`, uaT(b, u + '²', 1), [`= ${fr(a * b, a)}${uaV(u + '²')}`, `= ${uaT(b, u + '²', 1)}`]);
  if (k === 2) return uaS(`Permudahkan ${a} × (${uaM(-b)}${uaI(u + w)}).`, uaT(-a * b, u + w, 1), [`${a} × (${uaM(-b)}) = ${uaM(-a * b)}`, `Maka, jawapannya ialah ${uaT(-a * b, u + w, 1)}.`]);
  return uaS(`Permudahkan ${uaT(-a * b, u + w, 1)} ÷ ${a}.`, uaT(-b, u + w, 1), [`= ${fr(uaM(-a * b), a)}${uaI(u + w)}`, `= ${uaT(-b, u + w, 1)}`]);
};
UA.jubin = (r, i) => { const [a, b, c, d] = uaAmbil(r, i, [[2, 1, 3, 2], [1, 3, 4, 1], [3, 2, 2, 2], [4, 1, 1, 3], [2, 3, 1, 1], [5, 1, 2, 2]]), v = r.p(['x', 'y', 'p']), o = r.i(0, 1), G = o ? [[a, '1'], [b, v], [c, '1'], [d, v]] : [[b, v], [a, '1'], [d, v], [c, '1']], T = G.map(([n, t]) => [n, t === '1' ? '' : t]); return uaS(uaJ('Gambar rajah menunjukkan jubin algebra.', 'Tulis satu ungkapan algebra yang diwakili oleh jubin itu.', 'Seterusnya, permudahkan ungkapan itu.'), uaA(uaE(T), uaE(uaKum(T))), ['Susun semula jubin yang serupa.', `${uaE(T)} = ${uaE(uaSus(T))}`, `= ${uaE(uaKum(T))}`], uaJubin(G), uaJubin([[b + d, v], [a + c, '1']])); };
UA.nilai = (r, i) => {
  const [u, w] = r.p([['x', 'y'], ['a', 'b'], ['p', 'q'], ['h', 'k']]), a = r.i(2, 7), b = r.i(2, 6), c = r.i(1, 12), X = r.i(2, 8), Y = uaNZ(r, -5, 6), dua = i == null ? r.i(0, 1) : i % 2, kr = v => v < 0 ? uaM(v) : v;
  if (!dua) return uaS(`Diberi ${uaI(u)} = ${X}, cari nilai ${uaE([[a, u], [-c, '']])}.`, uaM(a * X - c), [`${uaE([[a, u], [-c, '']])} = ${a}(${X}) − ${c}`, `= ${a * X} − ${c}`, `= ${uaM(a * X - c)}`]);
  return uaS(`Diberi ${uaI(u)} = ${X} dan ${uaI(w)} = ${uaM(Y)}, cari nilai ${uaE([[a, u], [b, w], [c, '']])}.`, uaM(a * X + b * Y + c), [`= ${a}(${X}) + ${b}(${uaM(Y)}) + ${c}`, `= ${a * X} ${Y < 0 ? '−' : '+'} ${Math.abs(b * Y)} + ${c}`, `= ${uaM(a * X + b * Y + c)}`]);
};

/* =================== sederhana =================== */
UA.ungkap = (r, i) => {
  const [u, w] = r.p(UAP), k = i == null ? r.i(0, 3) : i % 4, n = (a, b) => uaNZ(r, a, b); let A, B, tolak, W = null;
  if (k === 0) { A = [[r.i(2, 9), u], [n(-9, 9), '']]; B = [[r.i(2, 9), u], [n(-9, 9), '']]; tolak = 0; }
  else if (k === 1) { A = [[r.i(1, 9), u], [-r.i(1, 9), w]]; B = [[r.i(1, 9), u], [r.i(1, 9), w]]; tolak = 1; }
  else if (k === 2) { A = [[r.i(3, 9), u + w], [r.i(1, 9), '']]; B = [[r.i(1, 8), w + u], [n(-9, 9), '']]; tolak = 1; W = u + w; }
  else { A = [[r.i(3, 9), u], [n(-9, 9), w], [r.i(1, 9), '']]; B = [[r.i(1, 9), u], [-r.i(1, 9), w], [n(-9, 9), '']]; tolak = 1; }
  if (tolak && A[0][0] === B[0][0]) A[0][0] += 1;
  const B2 = uaKali(tolak ? -1 : 1, B), B3 = W ? B2.map(([c, v]) => [c, v ? W : '']) : B2, T = A.concat(B3), J = uaKum(T);
  return uaS(`Permudahkan (${uaE(A)}) ${tolak ? '−' : '+'} (${uaE(B)}).`, uaE(J), [W ? `${uaI(w + u)} = ${uaI(u + w)} mengikut hukum kalis tukar tertib.` : '', `= ${uaE(T)}`, `= ${uaE(uaSus(T))}`, `= ${uaE(J)}`].filter((x, j, a) => x && a.indexOf(x) === j));
};
const uaPj = (u, n) => Array(n).fill(uaI(u)).join(' × ');
UA.darabB = (r, i) => {
  const [u, w] = r.p(UAP), k = i == null ? r.i(0, 4) : i % 5, a = r.i(2, 7), b = r.i(2, 7);
  if (k === 0) { const [p, q] = r.p([[3, 2], [2, 3], [3, 4], [5, 2], [2, 5]]), c = q * r.i(2, 4), t = -p * c / q; return uaS(`Permudahkan ${uaT([p, q], u, 1)} × (${uaM(-c)}${uaI(w)}).`, uaT(t, u + w, 1), [`${fr(p, q)} × (${uaM(-c)}) = ${uaM(t)}`, `${uaI(u)} × ${uaI(w)} = ${uaI(u + w)}`, `Maka, jawapannya ialah ${uaT(t, u + w, 1)}.`]); }
  if (k === 1) return uaS(`Permudahkan ${uaT(a * b, u + '²' + w, 1)} ÷ ${uaT(a, u, 1)}.`, uaT(b, u + w, 1), [`= ${fr(`${a * b} × ${uaPj(u, 2)} × ${uaI(w)}`, `${a} × ${uaI(u)}`)}`, `= ${b} × ${uaI(u)} × ${uaI(w)}`, `= ${uaT(b, u + w, 1)}`]);
  if (k === 2) return uaS(`Permudahkan ${uaT(a, u, 1)} × (${uaM(-b)}${uaI(u)}).`, uaT(-a * b, u + '²', 1), [`= ${a} × (${uaM(-b)}) × ${uaPj(u, 2)}`, `= ${uaM(-a * b)} × ${uaV(u + '²')}`, `= ${uaT(-a * b, u + '²', 1)}`]);
  if (k === 3) return uaS(`Permudahkan ${uaT(a * b, u + w + '³', 1)} ÷ ${uaT(a, w, 1)}.`, uaT(b, u + w + '²', 1), [`= ${fr(`${a * b} × ${uaI(u)} × ${uaPj(w, 3)}`, `${a} × ${uaI(w)}`)}`, `= ${b} × ${uaI(u)} × ${uaPj(w, 2)}`, `= ${uaT(b, u + w + '²', 1)}`]);
  return uaS(`Permudahkan ${uaT(-a * b, u + '²' + w, 1)} ÷ (${uaM(-a)}${uaI(u + w)}).`, uaT(b, u, 1), [`= ${fr(`${uaM(-a * b)} × ${uaPj(u, 2)} × ${uaI(w)}`, `${uaM(-a)} × ${uaI(u)} × ${uaI(w)}`)}`, `= ${b} × ${uaI(u)}`, `= ${uaT(b, u, 1)}`]);
};
UA.kembang = (r, i) => {
  const [u, w] = r.p(UAP), k = i == null ? r.i(0, 3) : i % 4, a = r.i(2, 9), b = r.i(2, 9), m = r.i(2, 6);
  if (k === 0) { const T = [[a, u], [-b, w]]; return uaS(`Permudahkan ${m}(${uaE(T)}).`, uaE(uaKali(m, T)), [`= ${m} × ${a}${uaI(u)} − ${m} × ${b}${uaI(w)}`, `= ${uaE(uaKali(m, T))}`]); }
  if (k === 1) { const T = [[a * m, u], [b * m, '']]; return uaS(`Permudahkan ${fr(uaE(T), m)}.`, uaE([[a, u], [b, '']]), [`= ${fr(`${a * m}${uaI(u)}`, m)} + ${fr(b * m, m)}`, `= ${uaE([[a, u], [b, '']])}`]); }
  if (k === 2) { const T = [[a, u], [-b, '']]; return uaS(`Permudahkan ${uaM(-m)}(${uaE(T)}).`, uaE(uaKali(-m, T)), [`= ${uaM(-m)} × ${a}${uaI(u)} + (${uaM(-m)}) × (${uaM(-b)})`, `= ${uaE(uaKali(-m, T))}`]); }
  const T = [[a * m, u + w], [-b * m, w]]; return uaS(`Permudahkan ${fr(uaE(T), m)}.`, uaE([[a, u + w], [-b, w]]), [`= ${fr(`${a * m}${uaI(u + w)}`, m)} − ${fr(`${b * m}${uaI(w)}`, m)}`, `= ${uaE([[a, u + w], [-b, w]])}`]);
};
UA.modelbar = (r, i) => { const [k, a, b] = uaAmbil(r, i, [[3, 2, 4], [2, 3, 7], [4, 1, 6], [3, 3, 5], [4, 2, 9], [2, 4, 8]]), v = r.p(['x', 'y', 'n']), T = [[a, v], [b, '']]; return uaS(uaJ(`Gambar rajah menunjukkan model bar yang terdiri daripada ${k} baris yang sama.`, 'Tulis satu ungkapan algebra bagi satu baris model bar itu.', `Seterusnya, permudahkan ${k}(${uaE(T)}) dengan menggunakan model bar itu.`.replace(`${k}(${uaE(T)})`, `ungkapan bagi ${k} baris`)), uaA(uaE(T), `${k}(${uaE(T)}) = ${uaE(uaKali(k, T))}`), [`Satu baris = ${uaE(T)}`, `${k} baris = ${k}(${uaE(T)})`, `Terdapat ${k * a} petak ${uaI(v)} dan ${k} petak ${b}.`, `${k}(${uaE(T)}) = ${uaE(uaKali(k, T))}`], uaBar(k, a, b, v)); };
UA.situasi = uaD([
  r => { const [N, M] = r.p([['Kamal', 'Yi Ling'], ['Letchumi', 'Badrul']]), k = r.i(2, 5); return { q: `Wang simpanan ${N} dan ${M} masing-masing ialah RM${uaI('p')} dan RM${k}${uaI('q')}.<br>Berapakah beza simpanan mereka jika wang simpanan ${N} lebih banyak daripada ${M}?`, ans: `RM(${uaI('p')} − ${k}${uaI('q')})`, work: ['Beza = nilai yang lebih besar − nilai yang lebih kecil', `Beza simpanan (RM) = ${uaI('p')} − ${k}${uaI('q')}`] }; },
  r => { const [t, h] = r.p([[8, 2], [6, 3], [12, 4], [10, 2]]); return { q: `Salina dapat membungkus ${uaI('x')} kotak kuih dalam masa satu jam, manakala Devi dapat membungkus ${uaI('y')} kotak kuih dalam masa ${h} jam.<br>Berapakah jumlah kotak kuih yang dapat dibungkus oleh mereka dalam masa ${t} jam?`, ans: `(${t}${uaI('x')} + ${t / h}${uaI('y')}) kotak`, work: [`Salina: ${t} × ${uaI('x')} = ${t}${uaI('x')}`, `Devi: ${fr(t, h)} × ${uaI('y')} = ${t / h}${uaI('y')}`, `Jumlah = ${t}${uaI('x')} + ${t / h}${uaI('y')}`] }; },
  r => { const [a, b, T] = r.p([[14, 32, 200], [18, 25, 250], [12, 28, 150]]); return { q: `Encik Omar membeli ${uaI('x')} kg ikan dan ${uaI('y')} kg udang di pasar. Harga sekilogram ikan ialah RM${a} dan harga sekilogram udang ialah RM${b}. Dia mempunyai wang sebanyak RM${T}.<br>Berapakah baki wang Encik Omar, dalam sebutan ${uaI('x')} dan ${uaI('y')}, selepas membeli ikan dan udang itu?`, ans: `RM(${T} − ${a}${uaI('x')} − ${b}${uaI('y')})`, work: [`Jumlah harga ikan (RM) = ${uaI('x')} × ${a} = ${a}${uaI('x')}`, `Jumlah harga udang (RM) = ${uaI('y')} × ${b} = ${b}${uaI('y')}`, `Baki wang (RM) = ${T} − ${a}${uaI('x')} − ${b}${uaI('y')}`] }; },
  r => { const n = r.i(4, 12); return { q: `Terdapat ${uaI('h')} orang penumpang di dalam sebuah bas. Di sebuah hentian, ${n} orang penumpang turun dan ${uaI('k')} orang penumpang naik.<br>Berapakah bilangan penumpang di dalam bas itu sekarang?`, ans: `(${uaI('h')} + ${uaI('k')} − ${n}) orang`, work: [`Selepas ${n} orang turun: ${uaI('h')} − ${n}`, `Selepas ${uaI('k')} orang naik: ${uaI('h')} − ${n} + ${uaI('k')} = ${uaI('h')} + ${uaI('k')} − ${n}`] }; },
  r => { const [a, b] = r.p([[3, 4], [5, 6], [2, 5], [4, 3]]); return { q: `Panjang seutas tali ialah ${uaI('y')} m. Puan Fatimah memotong ${a} m daripada tali itu untuk mengikat kotak. Baki tali itu dipotong kepada ${b} bahagian yang sama panjang.<br>Berapakah panjang, dalam m, setiap bahagian itu?`, ans: `${fr(`${uaI('y')} − ${a}`, b)} m`, work: [`Baki tali = (${uaI('y')} − ${a}) m`, `Panjang setiap bahagian = (${uaI('y')} − ${a}) ÷ ${b} = ${fr(`${uaI('y')} − ${a}`, b)} m`] }; }
]);
UA.pekaliJ = r => {
  const [u, w] = r.p(UAP), c = r.i(2, 9), d = r.i(2, 9), z = r.p([[5, 4], [2, 3], [3, 5]]), n = r.p([1.5, 2.5, 3.5]), B = [[uaT(-c, u + w + 'c', 1), uaV(u + w), uaT(-c, 'c', 1)], [uaT(z, u, 1), uaI(u), fr(...z)], [`${n}${uaV(u + '²' + w)}`, `${n}${uaI(u)}`, uaI(u + w)], [uaT(d, u + w + '²', 1), uaI(w), uaT(d, u + w, 1)]], p = r.i(0, 1) ? [0, 1, 2] : [1, 3, 2];
  return uaS('Lengkapkan jadual yang berikut.', uaA(...p.map(j => B[j][2])), p.map((j, k) => `(${'abc'[k]}) ${B[j][0]} = ${B[j][2]} × ${B[j][1]}`), uaTbl(['Sebutan algebra', 'Pemboleh ubah / Sebutan algebra', 'Pekali'], p.map((j, k) => [B[j][0], B[j][1], `(${'abc'[k]})`])));
};
const uaSl = (N, e, s, betul, sebab, kerja) => ({ q: `${N} mempermudahkan ${e}. Jawapan ${N} ialah ${s.replace(/ ([+−]) /g, '\u00a0$1\u00a0')}.<br>Adakah jawapan ${N} betul? Berikan sebab untuk jawapan anda.`, ans: `${betul ? 'Betul' : 'Tidak betul'}. ${sebab}`, work: kerja });
UA.silap = uaD([
  r => { const [u, w] = r.p(UAP), a = r.i(2, 6), b = r.i(2, 6); return uaSl(r.p(UANAMA), `${a}${uaI(u)} + ${b}${uaI(w)}`, `${a + b}${uaI(u + w)}`, 0, `${a}${uaI(u)} dan ${b}${uaI(w)} ialah sebutan tak serupa, jadi ${a}${uaI(u)} + ${b}${uaI(w)} tidak boleh dipermudahkan lagi.`, ['Penambahan dan penolakan hanya boleh dilakukan ke atas sebutan serupa.', `Pemboleh ubah ${uaI(u)} tidak sama dengan pemboleh ubah ${uaI(w)}.`]); },
  r => { const [u, w] = r.p(UAP), a = r.i(5, 9), c = r.i(1, 4), b = r.i(3, 8), d = r.i(1, b - 1), A = [[a, u], [b, w]], B = [[c, u], [-d, w]], J = uaKum(A.concat(uaKali(-1, B))); return uaSl(r.p(UANAMA), `(${uaE(A)}) − (${uaE(B)})`, uaE([[a - c, u], [b - d, w]]), 0, `Tanda − di hadapan kurungan mengubah tanda setiap sebutan di dalam kurungan.<br>Jawapan yang betul ialah ${uaE(J)}.`, [`= ${uaE(A.concat(uaKali(-1, B)))}`, `= ${uaE(J)}`]); },
  r => { const [u] = r.p(UAP), m = r.i(2, 6), a = r.i(2, 6), b = r.i(2, 9), T = [[a, u], [-b, '']]; return uaSl(r.p(UANAMA), `${m}(${uaE(T)})`, uaE([[a * m, u], [-b, '']]), 0, `Setiap sebutan di dalam kurungan mesti didarab dengan ${m}.<br>Jawapan yang betul ialah ${uaE(uaKali(m, T))}.`, [`= ${m} × ${a}${uaI(u)} − ${m} × ${b}`, `= ${uaE(uaKali(m, T))}`]); },
  r => { const [u] = r.p(UAP), a = r.i(3, 9), s = r.i(0, 1); return s ? uaSl(r.p(UANAMA), `${a}${uaI(u)} + ${uaI(u)}`, `${a + 1}${uaI(u)}`, 1, `Pekali bagi ${uaI(u)} ialah 1, maka ${a}${uaI(u)} + 1${uaI(u)} = ${a + 1}${uaI(u)}.`.replace(`+ 1${uaI(u)} `, `+ ${uaI(u)} `), [`${a} + 1 = ${a + 1}`, `${a}${uaI(u)} + ${uaI(u)} = ${a + 1}${uaI(u)}`]) : uaSl(r.p(UANAMA), `${a}${uaI(u)} × ${a - 1}${uaI(u)}`, `${a * (a - 1)}${uaI(u)}`, 0, `${uaI(u)} × ${uaI(u)} = ${uaV(u + '²')}, bukan ${uaI(u)}.<br>Jawapan yang betul ialah ${a * (a - 1)}${uaV(u + '²')}.`, [`= ${a} × ${a - 1} × ${uaI(u)} × ${uaI(u)}`, `= ${a * (a - 1)}${uaV(u + '²')}`]); },
  r => { const [u] = r.p(UAP), m = r.i(2, 5), a = r.i(2, 6), b = r.i(2, 6); return uaSl(r.p(UANAMA), fr(`${a * m}${uaI(u)} + ${b * m}`, m), `${a}${uaI(u)} + ${b * m}`, 0, `Kedua-dua sebutan mesti dibahagi dengan ${m}.<br>Jawapan yang betul ialah ${a}${uaI(u)} + ${b}.`, [`= ${fr(`${a * m}${uaI(u)}`, m)} + ${fr(b * m, m)}`, `= ${a}${uaI(u)} + ${b}`]); }
]);

/* =================== sukar =================== */
UA.gabung = (r, i) => {
  const [u, w] = r.p(UAP), k = i == null ? r.i(0, 3) : i % 4, n = (a, b) => uaNZ(r, a, b);
  const siap = (e, T) => { const J = uaKum(T); return uaS(`Permudahkan ${e}.`, uaE(J), [`= ${uaE(T)}`, `= ${uaE(uaSus(T))}`, `= ${uaE(J)}`]); };
  if (k === 0) { const m = r.i(2, 5), p = r.i(2, 4), A = [[r.i(2, 6), u], [-r.i(1, 6), w], [r.i(1, 6), '']], B = [[r.i(1, 5), u], [n(-6, 6), w], [-r.i(1, 6), '']]; if (m * A[0][0] === p * B[0][0]) A[0][0] += 1; return siap(`${m}(${uaE(A)}) − ${p}(${uaE(B)})`, uaKali(m, A).concat(uaKali(-p, B))); }
  if (k === 1) { const m = r.i(2, 5), q = r.p([2, 3]), A = [[r.i(3, 6), u + '²'], [-r.i(1, 5), u]], b = r.i(2, 5), c = r.i(1, 5), B = [[b * q, u + '²'], [-c * q, u]]; if (m * A[1][0] + c === 0) A[1][0] -= 1; return siap(`${m}(${uaE(A)}) − ${fr(uaE(B), q)}`, uaKali(m, A).concat([[-b, u + '²'], [c, u]])); }
  if (k === 2) { const [p, q] = r.p([[2, 3], [3, 4], [1, 2], [3, 5]]), A = [[q * r.i(2, 4), u + w], [q * r.i(1, 4), 'c']], B = [[1, 'c'], [-r.i(2, 6), u + w], [r.i(2, 9), '']], d = r.p([2, 3]), C = [[d * r.i(2, 5), u + w], [d * r.i(1, 4), 'c'], [-d * r.i(1, 6), '']]; return siap(`${fr(p, q)}(${uaE(A)}) − (${uaE(B)}) + ${fr(uaE(C), d)}`, uaKali([p, q], A).concat(uaKali(-1, B), uaKali([1, d], C))); }
  const A = [[r.i(2, 6), u + w], [r.i(2, 7), w], [-r.i(1, 9), '']], B = [[r.i(3, 9), u], [-r.i(1, 6), u + w], [r.i(1, 3), w]], C = [[r.i(1, 2), u], [-r.i(1, 4), w], [n(-9, 9), '']]; return siap(`(${uaE(A)}) − (${uaE(B)}) + (${uaE(C)})`, A.concat(uaKali(-1, B), C));
};
const uaX = uaI('x'), uaY = uaI('y');
UA.k41 = uaD([
  r => { const [d, k, c] = r.p([[6, 2, 3], [5, 2, -7], [4, 3, -11], [8, 2, 2]]), n = 'n', T = [[2 + k, n], [c - d, '']], J = uaKali([1, 3], T), N = r.p(['Balqis', 'Xiu Mei', 'Tharani']); return { q: uaJ(`${N} membaca ${uaI(n)} muka surat sebuah novel pada hari pertama. Pada hari kedua, dia membaca ${d} muka surat kurang daripada hari pertama. Bilangan muka surat yang dibaca pada hari ketiga ialah (${uaE([[k, n], [c, '']])}).<br>Cari purata bilangan muka surat yang dibaca oleh ${N} dalam sehari dalam sebutan ${uaI(n)}.`), ans: `(${uaE(J)}) muka surat`, work: [`Hari kedua = ${uaI(n)} − ${d}`, `Jumlah = ${uaI(n)} + (${uaI(n)} − ${d}) + (${uaE([[k, n], [c, '']])}) = ${uaE(T)}`, `Purata = ${fr(uaE(T), 3)} = ${uaE(J)}`] }; },
  r => { const [a, b, s] = r.p([[8, 16, 25], [10, 25, 20], [6, 20, 50], [5, 15, 40]]), T = [[a, 'p'], [b, 'q']], J = uaKali([100 - s, 100], T), p = uaQ([100 - s, 100]); return { q: uaJ(`Jadual menunjukkan harga tiket masuk ke sebuah pusat sains. Seramai ${uaI('p')} orang murid dan ${uaI('q')} orang guru dari sebuah sekolah telah menyertai lawatan ke pusat sains itu. Sebuah syarikat menaja ${s}% daripada jumlah harga tiket dan selebihnya ditanggung oleh pihak sekolah.<br>Berapakah jumlah bayaran, dalam RM, yang ditanggung oleh pihak sekolah dalam sebutan ${uaI('p')} dan ${uaI('q')}?`), ans: `RM(${uaE(J)})`, work: [`Jumlah harga tiket (RM) = ${uaE(T)}`, `Bahagian pihak sekolah = 100% − ${s}% = ${100 - s}%`, `Bayaran pihak sekolah (RM) = ${fr(...p)}(${uaE(T)}) = ${uaE(J)}`], fig: uaTbl(['Kategori', 'Harga tiket'], [['Murid', 'RM' + a], ['Guru', 'RM' + b]]) }; },
  r => { const [A, B, k] = r.p([[[4, 3], [6, -1], 2], [[2, 5], [7, -4], 3], [[5, -2], [3, 8], 2], [[3, 1], [5, -3], 3]]), U = v => [[v[0], 'x'], [v[1], 'y']], K = uaKali(k, U(A)), T = U(A).concat(U(B), K); return { q: uaJ(`Jadual menunjukkan jisim rambutan yang dikutip dari sebuah dusun dalam 3 minggu yang berturutan.<br>Tentukan jumlah jisim, dalam kg, rambutan yang dikutip dalam 3 minggu itu dalam sebutan ${uaX} dan ${uaY}.`), ans: `(${uaE(uaKum(T))}) kg`, work: [`Minggu ketiga = ${k}(${uaE(U(A))}) = ${uaE(K)}`, `Jumlah = ${uaE(U(A))} + ${uaE(U(B))} + ${uaE(K)}`, `= ${uaE(uaKum(T))}`], fig: uaTbl(['Minggu', 'Jisim rambutan (kg)'], [['Pertama', uaE(U(A))], ['Kedua', uaE(U(B))], ['Ketiga', `${k === 2 ? 'Dua' : 'Tiga'} kali jisim rambutan pada minggu pertama`]]) }; },
  r => { const [a, g, b, m, s] = r.p([[3, 800, 650, 6, 5], [4, 900, 700, 6, 2], [2, 1200, 950, 6, 7]]), T = [[a - 1, 'y'], [g - b, '']], K = uaKali(m, T); return { q: uaJ(`Encik Haris bekerja sebagai pemandu van dengan gaji bulanan RM(${uaE([[a, 'y'], [g, '']])}). Setiap bulan, dia menggunakan RM(${uaE([[1, 'y'], [b, '']])}) untuk perbelanjaan dan bakinya disimpan.<br>Jika simpanan Encik Haris pada awal bulan Mac ialah RM${s}${uaY}, berapakah jumlah simpanannya, dalam RM, pada akhir bulan Ogos tahun yang sama dalam sebutan ${uaY}?`), ans: `RM(${uaE([[K[0][0] + s, 'y'], K[1]])})`, work: [`Simpanan sebulan (RM) = (${uaE([[a, 'y'], [g, '']])}) − (${uaE([[1, 'y'], [b, '']])}) = ${uaE(T)}`, `Mac hingga Ogos = ${m} bulan`, `Simpanan dalam ${m} bulan (RM) = ${m}(${uaE(T)}) = ${uaE(K)}`, `Jumlah simpanan (RM) = ${s}${uaY} + ${uaE(K)} = ${uaE([[K[0][0] + s, 'y'], K[1]])}`] }; },
  r => { const [W, h, d] = r.p([[[6, 5], [2, 1], [3, -1]], [[7, 2], [3, -2], [2, 3]], [[5, 4], [1, 3], [4, -1]], [[8, 3], [4, 1], [2, -1]]]), U = v => [[v[0], 'p'], [v[1], 'q']], H = uaKum(U(h).concat(U(d))), J = uaKum(uaKali(2, U(W)).concat(uaKali(2, H))); return { q: uaJ(`Gambar rajah menunjukkan sebuah kebun sayur. Semua bucu kebun itu bersudut tegak.<br>Tentukan panjang dawai pagar, dalam m, yang diperlukan untuk memagari seluruh kebun itu dalam sebutan ${uaI('p')} dan ${uaI('q')}.`), ans: `(${uaE(J)}) m`, work: [`Panjang sisi kiri = (${uaE(U(d))}) + (${uaE(U(h))}) = ${uaE(H)}`, `Jumlah sisi mendatar = 2(${uaE(U(W))}) = ${uaE(uaKali(2, U(W)))}`, `Jumlah sisi menegak = 2(${uaE(H)}) = ${uaE(uaKali(2, H))}`, `Panjang dawai pagar = ${uaE(J)}`], fig: uaL(`(${uaE(U(W))})`, `(${uaE(U(h))})`, `(${uaE(U(d))})`) }; },
  r => { const [a, b, c, X, Y, W] = r.p([[25, 12, 20, 14, 15, 600], [30, 15, 18, 12, 14, 580], [28, 10, 15, 15, 12, 550], [22, 14, 25, 20, 10, 620]]), V = a * X + b * Y + c, ok = W >= V; return { q: uaJ(`Kelab Memanah ingin menempah ${uaX} helai baju dan ${uaY} biji topi. Harga sehelai baju ialah RM${a} dan harga sebiji topi ialah RM${b}. Bayaran penghantaran ialah RM${c}.`, `Tulis jumlah bayaran, dalam RM, dalam sebutan ${uaX} dan ${uaY}.`, `Kelab itu mempunyai wang sebanyak RM${W}. Adakah wang itu mencukupi untuk menempah ${X} helai baju dan ${Y} biji topi? Tunjukkan pengiraan anda.`), ans: uaA(`RM(${uaE([[a, 'x'], [b, 'y'], [c, '']])})`, `${ok ? 'Ya' : 'Tidak'}. Jumlah bayaran ialah RM${V}.`), work: [`(a) Harga baju (RM) = ${a}${uaX}, harga topi (RM) = ${b}${uaY}`, `(b) ${uaX} = ${X} dan ${uaY} = ${Y}`, `${a}(${X}) + ${b}(${Y}) + ${c} = ${a * X} + ${b * Y} + ${c} = ${V}`, `RM${V} ${ok ? (V === W ? '=' : '&lt;') : '&gt;'} RM${W}`] }; },
  r => { const [s, h, c, T] = r.p([[6, 2, .8, 9], [9, 3, .5, 15], [12, 2, 1.5, 9], [5, 4, .6, 20]]); return { q: uaJ(`Sofea merekodkan tinggi sebatang anak pokok cili setiap ${h} hari seperti dalam jadual. Pertambahan tinggi anak pokok itu adalah malar.`, 'Berapakah pertambahan tinggi, dalam cm, anak pokok itu bagi setiap hari?', `Tulis satu ungkapan algebra bagi tinggi, dalam cm, anak pokok itu selepas ${uaI('t')} hari.`, `Seterusnya, anggarkan tinggi anak pokok itu selepas ${T} hari.`), ans: uaA(`${c} cm`, `${s} + ${c}${uaI('t')}`, `${uaN(s + c * T)} cm`), work: [`(a) Tinggi bertambah ${uaN(c * h)} cm setiap ${h} hari.`, `Pertambahan setiap hari = ${fr(uaN(c * h), h)} = ${c} cm`, `(b) Tinggi = tinggi awal + pertambahan tinggi = ${s} + ${c}${uaI('t')}`, `(c) ${s} + ${c}(${T}) = ${s} + ${uaN(c * T)} = ${uaN(s + c * T)}`], fig: uaTbl([`Masa, ${uaI('t')} (hari)`, 0, h, 2 * h, 3 * h], [['Tinggi (cm)', ...[0, 1, 2, 3].map(k => (s + c * h * k).toFixed(1))]]) }; },
  r => { const [s, h, c, T] = r.p([[24, 10, .2, 45], [18, 5, .4, 30], [30, 20, .15, 80]]); return { q: uaJ(`Sebatang lilin dinyalakan. Jadual menunjukkan panjang lilin itu yang direkodkan setiap ${h} minit. Lilin itu terbakar pada kadar yang malar.`, `Tulis satu ungkapan algebra bagi panjang, dalam cm, lilin itu selepas ${uaI('t')} minit dinyalakan.`, `Cari panjang lilin itu selepas ${T} minit.`, `Adakah ungkapan di (a) boleh digunakan bagi ${uaI('t')} = ${s / c + 40}? Berikan sebab untuk jawapan anda.`), ans: uaA(`${s} − ${c}${uaI('t')}`, `${uaN(s - c * T)} cm`, `Tidak. Lilin itu telah habis terbakar selepas ${uaN(s / c)} minit.`), work: [`(a) Panjang lilin berkurang ${uaN(c * h)} cm setiap ${h} minit.`, `Pengurangan setiap minit = ${fr(uaN(c * h), h)} = ${c} cm`, `(b) ${s} − ${c}(${T}) = ${s} − ${uaN(c * T)} = ${uaN(s - c * T)}`, `(c) ${s} ÷ ${c} = ${uaN(s / c)}`], fig: uaTbl([`Masa, ${uaI('t')} (minit)`, 0, h, 2 * h, 3 * h], [['Panjang (cm)', ...[0, 1, 2, 3].map(k => (s - c * h * k).toFixed(1))]]) }; },
  r => { const s = r.p([3, 4]), N = r.p([15, 20, 25, 30]), k = s - 1; return { q: uaJ(`Gambar rajah menunjukkan tiga corak pertama yang dibentuk dengan batang mancis. Setiap corak mempunyai satu ${s === 3 ? 'segi tiga' : 'segi empat sama'} lebih banyak daripada corak sebelumnya.`, 'Berapakah bilangan batang mancis bagi Corak 4?', `Tulis satu ungkapan algebra bagi bilangan batang mancis dalam Corak ${uaI('n')}.`, `Cari bilangan batang mancis bagi Corak ${N}.`), ans: uaA(`${4 * k + 1} batang`, `${k}${uaI('n')} + 1`, `${N * k + 1} batang`), work: [`Corak 1, 2 dan 3 mempunyai ${k + 1}, ${2 * k + 1} dan ${3 * k + 1} batang mancis.`, `Setiap corak bertambah ${k} batang.`, `(a) ${3 * k + 1} + ${k} = ${4 * k + 1}`, `(b) ${k} × ${uaI('n')} + 1 = ${k}${uaI('n')} + 1`, `(c) ${k}(${N}) + 1 = ${N * k + 1}`], fig: uaCorak(s) }; },
  r => { const [a, k, b] = r.p([[5, 2, 4], [6, 3, 9], [4, 5, 15], [7, 4, 12]]), J = a - b / k; return { q: uaJ(`Aiman bermain teka nombor dengan rakannya. Arahannya adalah seperti yang berikut.<br>Fikirkan satu nombor. Tambah ${a}. Darab hasilnya dengan ${k}. Tolak ${b}. Bahagi hasilnya dengan ${k}. Akhir sekali, tolak nombor asal.`, `Jika nombor asal ialah ${uaX}, tulis ungkapan bagi hasil selepas setiap langkah dalam bentuk termudah.`, 'Mengapakah jawapan akhir sentiasa sama bagi sebarang nombor asal?'), ans: uaA(`${uaX} + ${a}, ${k}${uaX} + ${a * k}, ${k}${uaX} + ${a * k - b}, ${uaX} + ${J}, ${J}`, `Jawapan akhir ialah ${J}, iaitu satu pemalar yang tidak mengandungi ${uaX}.`), work: [`Tambah ${a}: ${uaX} + ${a}`, `Darab ${k}: ${k}(${uaX} + ${a}) = ${k}${uaX} + ${a * k}`, `Tolak ${b}: ${k}${uaX} + ${a * k} − ${b} = ${k}${uaX} + ${a * k - b}`, `Bahagi ${k}: ${fr(`${k}${uaX} + ${a * k - b}`, k)} = ${uaX} + ${J}`, `Tolak nombor asal: ${uaX} + ${J} − ${uaX} = ${J}`] }; },
  r => { const [k, d, t] = r.p([[4, 3, 5], [3, 2, 4], [5, 4, 6]]), K = { 3: 'tiga', 4: 'empat', 5: 'lima' }[k], T = [[1 + 2 * k, 'y'], [d, '']]; return { q: uaJ(`Umur Suria ialah ${uaY} tahun. Umur ibunya ialah ${K} kali umur Suria. Bapanya pula ${d} tahun lebih tua daripada ibunya.`, `Cari jumlah umur mereka bertiga dalam sebutan ${uaY}.`, `Cari jumlah umur mereka bertiga ${t} tahun dari sekarang dalam sebutan ${uaY}.`), ans: uaA(`(${uaE(T)}) tahun`, `(${uaE([T[0], [d + 3 * t, '']])}) tahun`), work: [`Umur ibu = ${k}${uaY}, umur bapa = ${k}${uaY} + ${d}`, `(a) ${uaY} + ${k}${uaY} + ${k}${uaY} + ${d} = ${uaE(T)}`, `(b) Umur setiap orang bertambah ${t} tahun: 3 × ${t} = ${3 * t}`, `${uaE(T)} + ${3 * t} = ${uaE([T[0], [d + 3 * t, '']])}`] }; },
  r => { const [a, b, L, c, d, l] = r.p([[3, 8, 6, 1, 2, 4], [2, 9, 8, 1, 1, 3], [4, 5, 7, 2, 1, 2], [3, 10, 9, 1, 4, 5]]), A = [[a, 'x'], [b, '']], B = [[c, 'x'], [d, '']], J = uaKum(uaKali(L, A).concat(uaKali(-l, B))); return { q: uaJ(`Gambar rajah menunjukkan sekeping kad berbentuk segi empat tepat. Satu bahagian berbentuk segi empat tepat telah dipotong daripada kad itu.<br>Cari luas, dalam cm², baki kad itu dalam sebutan ${uaX}.`), ans: `(${uaE(J)}) cm²`, work: [`Luas kad = ${L}(${uaE(A)}) = ${uaE(uaKali(L, A))}`, `Luas bahagian yang dipotong = ${l}(${uaE(B)}) = ${uaE(uaKali(l, B))}`, `Luas baki = (${uaE(uaKali(L, A))}) − (${uaE(uaKali(l, B))})`, `= ${uaE(J)}`], fig: uaPotong(`(${uaE(A)})`, String(L), `(${uaE(B)})`, String(l)) }; },
  r => { const [c, a, b, n] = r.p([[12, 4, 6, 8], [15, 5, 8, 4], [10, 3, 5, 6], [18, 6, 9, 5]]), P = c + a * n, Q = b * n; return { q: uaJ(`Kedai ${uaI('P')} mengenakan bayaran tetap RM${c} dan bayaran tambahan RM${a} bagi setiap jam sewaan basikal. Kedai ${uaI('Q')} mengenakan bayaran RM${b} bagi setiap jam tanpa bayaran tetap.`, `Tulis ungkapan bagi bayaran, dalam RM, di setiap kedai untuk menyewa sebuah basikal selama ${uaI('n')} jam.`, `Mei Ling ingin menyewa sebuah basikal selama ${n} jam. Kedai yang manakah patut dipilih? Tunjukkan pengiraan anda.`), ans: uaA(`Kedai ${uaI('P')}: ${c} + ${a}${uaI('n')}, Kedai ${uaI('Q')}: ${b}${uaI('n')}`, `Kedai ${uaI(P < Q ? 'P' : 'Q')}, kerana bayarannya lebih rendah, iaitu RM${Math.min(P, Q)}.`), work: [`(a) Kedai ${uaI('P')} (RM) = ${c} + ${a} × ${uaI('n')}, Kedai ${uaI('Q')} (RM) = ${b} × ${uaI('n')}`, `(b) Kedai ${uaI('P')}: ${c} + ${a}(${n}) = ${P}`, `Kedai ${uaI('Q')}: ${b}(${n}) = ${Q}`, `RM${Math.min(P, Q)} &lt; RM${Math.max(P, Q)}`] }; }
]);

/* =================== GEN / WG / WSPLAN =================== */
const uaGen = (...k) => k.map(n => () => UA[n](uaRG));
const GEN = {
  '4.1': { m: uaGen('wakil', 'pemalar', 'guli', 'bentuk', 'balik', 'serupa', 'kumpul', 'pekali', 'sebutan', 'tambah', 'darab', 'jubin', 'nilai'), s: uaGen('ungkap', 'darabB', 'kembang', 'modelbar', 'situasi', 'pekaliJ', 'silap'), k: uaGen('gabung', 'k41', 'k41', 'k41') }
};
const WG = {};
Object.keys(UA).forEach(n => { WG[n] = i => UA[n](uaRW, i); });
const WSPLAN = {
  '4.1': [['m', 'wakil', 2], ['m', 'pemalar', 3], ['m', 'guli', 2], ['m', 'bentuk', 5], ['m', 'balik', 3], ['m', 'serupa', 3], ['m', 'kumpul', 2], ['m', 'pekali', 3], ['m', 'sebutan', 2], ['m', 'tambah', 3], ['m', 'darab', 4], ['m', 'jubin', 2], ['m', 'nilai', 2],
    ['s', 'ungkap', 4], ['s', 'darabB', 4], ['s', 'kembang', 4], ['s', 'modelbar', 2], ['s', 'situasi', 5], ['s', 'pekaliJ', 2], ['s', 'silap', 5], ['k', 'gabung', 4], ['k', 'k41', 13]]
};

/* =================== GAMES =================== */
// pilihan salah = kesilapan lazim; tambahan dijana hanya jika kurang daripada tiga
function uaMcq(q, ans, wrongs) {
  const A = String(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(wrongs.map(String))) { if (seen.has(c) || !c) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 40; k++) { const c = A.replace(/\d+/, m => String(+m + k)); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([A, ...w]); return { type: 'mcq', q, fig: '', opts, c: opts.indexOf(A) };
}
const CQGEN = {
  bentuk: L => {
    const v = pick(['x', 'y', 'p', 'k', 'm']), x = uaI(v), n = ri(3, 9);
    if (L === 0) return ri(0, 1) ? uaMcq(`${n} lebih daripada ${x} ialah`, `${x} + ${n}`, [`${n}${x}`, `${x} − ${n}`, `${n} − ${x}`]) : uaMcq(`Hasil darab ${x} dan ${n} ialah`, `${n}${x}`, [`${x} + ${n}`, fr(x, n), `${x} − ${n}`]);
    if (L === 1) return ri(0, 1) ? uaMcq(`${x} ditolak daripada ${n} ialah`, `${n} − ${x}`, [`${x} − ${n}`, `${n}${x}`, fr(x, n)]) : uaMcq(`${n} ditolak daripada tiga kali ${x} ialah`, `3${x} − ${n}`, [`${n} − 3${x}`, `3(${x} − ${n})`, `${x} − ${3 * n}`]);
    const m = ri(3, 9), d = pick([5, 10, 15]); return ri(0, 1) ? uaMcq(`Harga sebuah beg ialah RM${x}. Harga ${m} buah beg selepas potongan RM${d} ialah`, `RM(${m}${x} − ${d})`, [`RM${m}(${x} − ${d})`, `RM(${d} − ${m}${x})`, `RM(${x} − ${m * d})`]) : uaMcq(`Baki RM${d * 10} selepas membeli ${m} batang pen berharga RM${x} sebatang ialah`, `RM(${d * 10} − ${m}${x})`, [`RM(${m}${x} − ${d * 10})`, `RM${m}(${d * 10} − ${x})`, `RM(${d * 10} + ${m}${x})`]);
  },
  ringkas: L => {
    const [u, w] = pick(UAP), a = ri(3, 9), b = ri(2, 6), c = ri(2, 6);
    if (L === 0) return ri(0, 1) ? uaMcq(`${a}${uaI(u)} + ${b}${uaI(u)} =`, `${a + b}${uaI(u)}`, [`${a + b}${uaV(u + '²')}`, `${a * b}${uaI(u)}`, `${a + b}`]) : uaMcq(`${a + b}${uaI(u)} − ${uaI(u)} =`, `${a + b - 1}${uaI(u)}`, [`${a + b}`, `${a + b + 1}${uaI(u)}`, `${a + b - 1}`]);
    if (L === 1) return ri(0, 1) ? uaMcq(`${c}(${a}${uaI(u)} − ${b}) =`, `${a * c}${uaI(u)} − ${b * c}`, [`${a * c}${uaI(u)} − ${b}`, `${a + c}${uaI(u)} − ${b + c}`, `${a * c}${uaI(u)} + ${b * c}`]) : uaMcq(`${a}${uaI(u)} × (−${b}${uaI(u)}) =`, `−${a * b}${uaV(u + '²')}`, [`−${a * b}${uaI(u)}`, `${a * b}${uaV(u + '²')}`, uaT(a - b, u + '²', 1)]);
    const A = [[a + b, u], [b, w]], B = [[b, u], [-c, w]], J = uaKum(A.concat(uaKali(-1, B))); return uaMcq(`(${uaE(A)}) − (${uaE(B)}) =`, uaE(J), [uaE(uaKum([[a, u], [b - c, w]])), uaE(uaKum(A.concat(B))), uaE([[a, u], [-b - c, w]]), uaE([[a + 2 * b, u], [b + c, w]])]);
  },
  nilai: L => {
    const a = ri(2, 6), c = ri(2, 9), X = L === 0 ? ri(2, 7) : -ri(2, 5), x = uaI('x'), y = uaI('y');
    if (L === 0) return uaMcq(`Jika ${x} = ${X}, nilai ${a}${x} + ${c} ialah`, a * X + c, [a + X + c, Number(`${a}${X}`) + c, a * (X + c), uaM(a * X - c)]);
    if (L === 1) return uaMcq(`Jika ${x} = ${uaM(X)}, nilai ${a}${x} + ${c} ialah`, uaM(a * X + c), [uaM(-a * X + c), uaM(a * X - c), uaM(a + X + c)]);
    const b = ri(2, 5), Y = ri(2, 6); return uaMcq(`Jika ${x} = ${Y} dan ${y} = ${uaM(X)}, nilai ${a}${x} − ${b}${y} ialah`, uaM(a * Y - b * X), [uaM(a * Y + b * X), uaM(-a * Y - b * X), uaM(a * X - b * Y)]);
  },
  sebutan: L => {
    const [u, w] = pick(UAP), a = ri(3, 9), b = ri(2, 8);
    if (L === 0) return uaMcq(`Antara berikut, yang manakah sebutan serupa bagi ${a}${uaI(u)}?`, uaT(-b, u, 1), [`${a}${uaI(w)}`, `${b}${uaV(u + '²')}`, String(a), `${b}${uaI(u + w)}`]);
    if (L === 1) return uaMcq(`Antara berikut, yang manakah sebutan serupa bagi ${a}${uaV(u + '²' + w)}?`, `${b}${uaV(w + u + '²')}`, [`${a}${uaV(u + w + '²')}`, `${b}${uaI(u + w)}`, `${a}${uaV(u + '²')}`]);
    return ri(0, 1) ? uaMcq(`Pekali bagi ${uaI(u)} dalam ${a}${uaV(u + '²' + w)} ialah`, `${a}${uaI(u + w)}`, [String(a), `${a}${uaI(w)}`, `${a}${uaV(u + '²')}`]) : uaMcq(`Pekali bagi ${uaI(w)} dalam −${a}${uaV(u + w)} ialah`, `−${a}${uaI(u)}`, [`−${a}`, `${a}${uaI(u)}`, uaI(u)]);
  }
};
const CQT = { bentuk: 'Membentuk ungkapan', ringkas: 'Permudahkan ungkapan', nilai: 'Nilai ungkapan', sebutan: 'Sebutan serupa & pekali' };
function gq(level) { return CQGEN[pick(Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
