'use strict';
/* =================== PERSAMAAN DAN KETAKSAMAAN LINEAR · SOALAN BAB 5 (Tingkatan 1, KP2027) =================== */
// Semua nama global berawalan "pl" / "PL". Gaya ayat: ikut cara buku teks bertanya (satu arahan, satu ayat).
// Masalah harian ditulis penuh satu per satu (PLB…, PLT…, PLS…, PLK…) bersama set nombor yang munasabah.

const plRG = { i: (a, b) => ri(a, b), p: a => pick(a) };
const plRW = { i: (a, b) => wri(a, b), p: a => wpick(a) };
const plNZ = (r, a, b) => { let v; do v = r.i(a, b); while (v === 0); return v; };
const plG = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const plBul = v => Math.round(v * 1000) / 1000;
const plNum = v => String(plBul(Math.abs(v))).replace(/\B(?=(\d{3})+(?!\d))(?<!\.\d*)/g, '\u00a0');
const plM = v => (v < 0 ? '−' : '') + plNum(v);
const plRM = v => 'RM' + (Number.isInteger(plBul(v)) ? plNum(v) : plBul(v).toFixed(2));
const plI = v => `<i>${v}</i>`;
// sebutan: plE([[3, 'x'], [-5, '']]) → 3x − 5
const plE = T => { let s = ''; T.forEach(([c, v]) => { if (!c) return; const a = Math.abs(c), t = v ? (a === 1 ? '' : plNum(a)) + plI(v) : plNum(a); s += s ? (c < 0 ? ' − ' : ' + ') + t : (c < 0 ? '−' : '') + t; }); return s || '0'; };
// ungkapan pv + q; sebutan positif ditulis dahulu (14 − 5x, bukan −5x + 14)
const plL = (p, v, q) => p < 0 && q > 0 ? plE([[q, ''], [p, v]]) : plE([[p, v], [q, '']]);
const plOp = (k, v) => `${k < 0 ? '−' : '+'} ${plE([[Math.abs(k), v || '']])}`;
const plPec = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = plG(n, d) || 1; n /= g; d /= g; return d === 1 ? plM(n) : (n < 0 ? '−' : '') + fr(plNum(n), plNum(d)); };
const plSym = { '=': '=', '<': '&lt;', '>': '&gt;', '<=': '≤', '>=': '≥' };
const plFlip = { '=': '=', '<': '>', '>': '<', '<=': '>=', '>=': '<=' };
const plTeks = { '<': 'kurang daripada', '>': 'lebih besar daripada', '<=': 'kurang daripada atau sama dengan', '>=': 'lebih besar daripada atau sama dengan' };
const plList = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1] : '' + a[0];
const plKocok = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r.i(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PLV = ['x', 'y', 'p', 'k', 'm', 'n', 'h', 'q'];
const PLNAMA = ['Aiman', 'Nurul', 'Wei Ling', 'Kok Wai', 'Kavitha', 'Suresh', 'Jeffrey', 'Melissa', 'Haziq', 'Devi'];
const PLKATA = { 2: 'Dua', 3: 'Tiga', 4: 'Empat', 5: 'Lima', 6: 'Enam', 7: 'Tujuh', 8: 'Lapan' };
// soalan panjang: ayat situasi, kemudian bahagian (a), (b), …
const plJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcd'[i]})</b> <span style="text-indent:0">${b}</span></span>`).join('')}</span>`;
// persamaan pendek dalam ayat tidak dipecahkan ke baris baharu
const plN = s => `<span style="white-space:nowrap">${s}</span>`;
const plA = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const plTbl = (kepala, baris) => `<table class="jd"><thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${baris.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

// jalan kerja: selesaikan ax + b (rel) cx + d dengan operasi yang sama pada kedua-dua belah
function plSol(a, b, c, d, v, rel = '=') {
  const L = [], R = [], S = (p, q) => plL(p, v, q), t = (x, y) => { L.push(x); if (y) R.push(y); };
  if (b) { t(`${S(a, b)} ${plOp(-b)} ${plSym[rel]} ${S(c, d)} ${plOp(-b)}`); d = plBul(d - b); const s = `${S(a, 0)} ${plSym[rel]} ${S(c, d)}`; t(s, s); }
  if (c) { t(`${S(a, 0)} ${plOp(-c, v)} ${plSym[rel]} ${S(c, d)} ${plOp(-c, v)}`); a = plBul(a - c); const s = `${S(a, 0)} ${plSym[rel]} ${plM(d)}`; t(s, s); }
  if (a !== 1) {
    if (a < 0 && rel !== '=') { t(`Bahagi kedua-dua belah dengan ${plM(a)} dan songsangkan simbol ketaksamaan.`); rel = plFlip[rel]; }
    t(`${fr(S(a, 0), plM(a))} ${plSym[rel]} ${fr(plM(d), plM(a))}`);
    const s = `${plI(v)} ${plSym[rel]} ${plPec(...plInt(d, a))}`; t(s, s);
  }
  return { L, R, n: d, d: a, X: d / a, rel, ans: `${plI(v)} ${plSym[rel]} ${plPec(...plInt(d, a))}` };
}
const plInt = (n, d) => { let k = 1; while ((!Number.isInteger(plBul(n * k)) || !Number.isInteger(plBul(d * k))) && k < 1000) k *= 10; return [plBul(n * k), plBul(d * k)]; };

/* =================== rajah =================== */
const plSvg = (W, H, isi, label) => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${isi}</svg>`;
const plTx = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 18}" font-weight="${o.w || 700}" fill="var(--${o.c || 'tx'})">${t}</text>`;
const plTI = v => `<tspan font-style="italic">${v}</tspan>`;
// garis asas berkepala anak panah di kedua-dua hujung
const plAsas = (y, W = 480) => `<path d="M18 ${y}H${W - 18}M28 ${y - 6}L18 ${y}L28 ${y + 6}M${W - 28} ${y - 6}L${W - 18} ${y}L${W - 28} ${y + 6}" fill="none" stroke="var(--mu)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
// garis nombor: nilai label N (menaik), sinar [{n, rel, t}], kosong = tanpa label
function plGN(N, sinar = [], kosong) {
  const K = N.length, X = k => 62 + k * (356 / (K - 1)), pos = n => X((n - N[0]) / (N[1] - N[0])), at = sinar.length ? 34 + sinar.length * 38 : 34;
  const rn = sinar.map((s, i) => { const y = 42 + i * 38, x = pos(s.n), ka = s.rel[0] === '>', e = ka ? 460 : 20, d = ka ? -10 : 10, c = i ? 'pk' : 'tr';
    return `<path d="M${x} ${y}H${e}M${e + d} ${y - 6}L${e} ${y}L${e + d} ${y + 6}" fill="none" stroke="var(--${c})" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="6.5" fill="var(--${s.rel[1] ? c : 'diag'})" stroke="var(--${c})" stroke-width="3"/><path d="M${x} ${y + 8}V${at}" stroke="var(--${c})" stroke-width="1.5" stroke-dasharray="4 4"/>${s.t ? plTx(ka ? Math.min(x + 60, 430) : Math.max(x - 60, 50), y - 12, s.t, { c, s: 17 }) : ''}`; }).join('');
  return plSvg(480, at + 44, `${plAsas(at)}${N.map((n, k) => `<path d="M${X(k)} ${at - 7}V${at + 7}" stroke="var(--mu)" stroke-width="2"/>${kosong ? '' : plTx(X(k), at + 30, N.some(z => z % 1) ? n.toFixed(1) : plM(n), { s: 16, w: 600 })}`).join('')}${rn}`, 'Garis nombor');
}
const plSk = (n, s = 1, k = 2) => Array.from({ length: 2 * k + 1 }, (_, i) => plBul(n + (i - k) * s));
const plJul = (a, b) => { const lo = a - 2, hi = b + 2, s = hi - lo > 12 ? 2 : 1, st = s === 2 && (a - lo) % 2 ? lo - 1 : lo, o = []; for (let v = st; v <= hi + (s - 1); v += s) o.push(v); return (b - st) % s ? plJul1(a, b) : o; };
const plJul1 = (a, b) => { const o = []; for (let v = a - 1; v <= b + 1; v++) o.push(v); return o; };
const plRy = (v, n, rel, tanda) => ({ n, rel, t: tanda ? `${plTI(v)} ${plSym[rel]} ${plM(n)}` : '' });
// penimbang: blok (x) dan bebola (1 unit); condong > 0 bermaksud sebelah kanan lebih berat
function plTimbang(kb, ko, nb, no, condong = 0, v = 'x') {
  const d = condong * 20, cx = [125, 355], py = [120 - d, 120 + d];
  const isi = (s, b, o) => { const y = py[s], n1 = Math.min(o, 5), n2 = o - n1, w = b * 36 + n1 * 23, x0 = cx[s] - w / 2; let h = '';
    for (let i = 0; i < b; i++) h += `<rect x="${x0 + i * 36 + 2}" y="${y - 44}" width="32" height="38" rx="4" fill="var(--tr)" fill-opacity=".28" stroke="var(--tr)" stroke-width="2"/>${plTx(x0 + i * 36 + 18, y - 19, plTI(v), { s: 19 })}`;
    for (let i = 0; i < n1; i++) h += `<circle cx="${x0 + b * 36 + 11.5 + i * 23}" cy="${y - 17}" r="10" fill="var(--pk)"/>`;
    for (let i = 0; i < n2; i++) h += `<circle cx="${x0 + b * 36 + 11.5 + (n1 - n2) * 11.5 + i * 23}" cy="${y - 38}" r="10" fill="var(--pk)"/>`;
    return h + `<path d="M${cx[s] - 88} ${y - 4}Q${cx[s]} ${y + 22} ${cx[s] + 88} ${y - 4}Z" fill="var(--mu)" fill-opacity=".45" stroke="var(--mu)" stroke-width="2"/><path d="M${cx[s]} ${y + 9}V${y + 28}" stroke="var(--mu)" stroke-width="4"/>`; };
  return plSvg(480, 225, `${isi(0, kb, ko)}${isi(1, nb, no)}<path d="M${cx[0]} ${py[0] + 28}L${cx[1]} ${py[1] + 28}" stroke="var(--mu)" stroke-width="7" stroke-linecap="round"/><path d="M240 148L212 205H268Z" fill="var(--mu)" fill-opacity=".45" stroke="var(--mu)" stroke-width="2"/><circle cx="240" cy="148" r="7" fill="var(--mu)"/>`, 'Penimbang');
}
// model bar: a petak x dan satu petak b, jumlah c
function plBar(a, X, b, c) {
  const u = 420 / c, w = X * u, p = (x, y, W, t, k) => `<rect x="${x}" y="${y}" width="${W}" height="46" fill="var(--${k})" fill-opacity=".24" stroke="var(--${k})" stroke-width="2"/>${plTx(x + W / 2, y + 30, t, { s: 19 })}`;
  return plSvg(480, 140, `${Array.from({ length: a }, (_, i) => p(30 + i * w, 20, w, plTI('x'), 'tr')).join('')}${p(30 + a * w, 20, b * u, b, 'pk')}${p(30, 74, 420, c, 'am')}`, 'Model bar');
}
// kaedah pematahbalikan: B = [songsang 2, nilai tengah, songsang 1, nilai awal] atau kosong
function plAlir(a, b, c, B) {
  const kt = (x, y, t, k) => `<rect x="${x - 42}" y="${y - 24}" width="84" height="48" rx="8" fill="var(--${k})" fill-opacity=".18" stroke="var(--${k})" stroke-width="2"${t ? '' : ' stroke-dasharray="5 4"'}/>${t ? plTx(x, y + 7, t, { s: 19 }) : ''}`;
  const pn = (x1, x2, y, t) => { const d = x2 > x1 ? -9 : 9, m = (x1 + x2) / 2; return `<path d="M${x1} ${y}H${x2}M${x2 + d} ${y - 6}L${x2} ${y}L${x2 + d} ${y + 6}" fill="none" stroke="var(--mu)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${t ? plTx(m, y - 14, t, { s: 17, c: 'am' }) : `<rect x="${m - 24}" y="${y - 38}" width="48" height="28" rx="6" fill="none" stroke="var(--pk)" stroke-width="2" stroke-dasharray="5 4"/>`}`; };
  const s = b > 0 ? `+ ${b}` : `− ${-b}`, [q2, tg, q1, X] = B || ['', '', '', ''];
  return plSvg(500, 200, `${kt(60, 55, plTI('x'), 'tr')}${pn(108, 200, 55, `× ${a}`)}${kt(250, 55, a + plTI('x'), 'tr')}${pn(298, 390, 55, s)}${kt(440, 55, plM(c), 'tr')}${kt(440, 150, plM(c), 'pk')}${pn(392, 300, 150, q2)}${kt(250, 150, tg, 'pk')}${pn(202, 110, 150, q1)}${kt(60, 150, X, 'pk')}`, 'Kaedah pematahbalikan');
}
function plPiramid(atas, tengah, bawah) {
  const k = (x, y, t, c) => `<rect x="${x}" y="${y}" width="130" height="50" fill="var(--${c})" fill-opacity=".2" stroke="var(--${c})" stroke-width="2"/>${t ? plTx(x + 65, y + 32, t, { s: 19 }) : ''}`;
  return plSvg(440, 190, `${k(155, 20, atas, 'am')}${[0, 1].map(i => k(90 + i * 130, 70, tengah[i], 'pk')).join('')}${[0, 1, 2].map(i => k(25 + i * 130, 120, bawah[i], 'tr')).join('')}`, 'Piramid algebra');
}
// teks <i> dalam SVG
const plS = s => s.replace(/<i>/g, '<tspan font-style="italic">').replace(/<\/i>/g, '</tspan>');
// papan tanda had (bulatan merah)
function plPapan(jenis, t, u) {
  const tg = jenis === 'tinggi' ? '<path d="M228 52h24l-12 17zM228 168h24l-12 -17z" fill="#111"/>' : '';
  return plSvg(480, 235, `<circle cx="240" cy="110" r="78" fill="#fff" stroke="#D42B2B" stroke-width="16"/>${tg}<text x="240" y="${jenis === 'laju' ? 130 : 121}" text-anchor="middle" font-size="${jenis === 'laju' ? 56 : 32}" font-weight="800" fill="#111">${t}${u ? ' ' + u : ''}</text>${plTx(240, 222, { laju: 'HAD LAJU (km/j)', tinggi: 'HAD TINGGI', berat: 'HAD BERAT' }[jenis], { s: 17 })}`, 'Papan tanda had ' + jenis);
}
// kad segi empat tepat dengan sudut dipotong
function plKad(lebar, h, s, label) {
  const u = Math.min(340 / lebar, 190 / h), W = lebar * u, H = h * u, x = (480 - W) / 2 - 20, y = 20, k = s * u;
  return plSvg(480, H + 70, `<path d="M${x + k} ${y}H${x + W}V${y + H}H${x}V${y + k}H${x + k}Z" fill="var(--tr)" fill-opacity=".22" stroke="var(--tr)" stroke-width="2.5"/><path d="M${x + k} ${y}H${x}V${y + k}" fill="none" stroke="var(--mu)" stroke-width="2" stroke-dasharray="6 5"/>${plTx(x + W / 2, y + H + 30, plS(label), { s: 19 })}${plTx(x + W + 12, y + H / 2 + 6, h + ' cm', { s: 19, a: 'start' })}`, 'Kad berbentuk segi empat tepat yang dipotong');
}
// pelan bilik: dua dinding dengan rak yang sama panjang
function plPelan(n1, e1, n2, e2, x) {
  const u = 440 / (n1 * x + e1), rak = (X, Y, n) => Array.from({ length: n }, (_, i) => `<rect x="${X + i * x * u}" y="${Y}" width="${x * u}" height="44" fill="var(--tr)" fill-opacity=".25" stroke="var(--tr)" stroke-width="2"/>${plTx(X + (i + .5) * x * u, Y + 28, 'Rak', { s: 12, w: 600 })}`).join('');
  const ru = (X, Y, w, t) => `<rect x="${X}" y="${Y}" width="${w * u}" height="44" fill="var(--am)" fill-opacity=".22" stroke="var(--am)" stroke-width="2"/>${plTx(X + w * u / 2, Y + 28, t, { s: 13, w: 600 })}`;
  const uk = (X, Y, w, t, yy) => `<path d="M${X + 3} ${Y}H${X + w * u - 3}M${X + 11} ${Y - 5}L${X + 3} ${Y}L${X + 11} ${Y + 5}M${X + w * u - 11} ${Y - 5}L${X + w * u - 3} ${Y}L${X + w * u - 11} ${Y + 5}" fill="none" stroke="var(--pk)" stroke-width="2"/>${plTx(X + w * u / 2, yy, t, { s: 16 })}`;
  return plSvg(480, 220, `<rect x="20" y="20" width="440" height="180" fill="none" stroke="var(--mu)" stroke-width="3"/>${rak(20, 20, n1)}${ru(20 + n1 * x * u, 20, e1, 'Sudut baca')}${uk(20 + n1 * x * u, 76, e1, e1 + ' m', 97)}${ru(20, 156, e2, 'Stor')}${uk(20, 144, e2, e2 + ' m', 133)}${rak(20 + e2 * u, 156, n2)}`, 'Pelan bilik bacaan');
}
const plSegi = (atas, tepi, W = 300, H = 140) => plSvg(480, H + 96, `<rect x="70" y="20" width="${W}" height="${H}" fill="var(--tr)" fill-opacity=".2" stroke="var(--tr)" stroke-width="2.5"/>${plTx(70 + W / 2, H + 50, plS(atas), { s: 19 })}${plTx(70 + W + 12, 20 + H / 2 + 6, plS(tepi), { s: 19, a: 'start' })}${plTx(240, H + 84, 'Rajah tidak mengikut skala', { s: 14, w: 500, c: 'mu' })}`, 'Segi empat tepat');
// kedudukan x dan satu nombor pada garis nombor
const plXN = (v, n, kiri) => plSvg(480, 90, `${plAsas(40)}<path d="M160 32V48M320 32V48" stroke="var(--mu)" stroke-width="2.5"/>${plTx(kiri ? 160 : 320, 74, plTI(v), { s: 20, c: 'tr' })}${plTx(kiri ? 320 : 160, 74, plM(n), { s: 19 })}`, 'Garis nombor');

/* =================== QV: cara tanya =================== */
const QV = { soalan: [d => ({ q: d.q })] };
const plQ = (q, ans, work, fig, figAns, lain) => GEN_LQ('soalan', { q, ans, work }, Object.assign({}, fig ? { fig } : {}, figAns ? { figAns } : {}, lain || {}));
const plSenarai = A => (r, i) => { const o = A[i == null ? r.i(0, A.length - 1) : i % A.length](r); return plQ(o.q, o.ans, o.work, o.fig, o.figAns); };
const PL = {};

/* =================== 5.1 · mudah =================== */
const plYa = v => `kerana persamaan ini mempunyai satu pemboleh ubah, ${plI(v)}, dan kuasa tertinggi bagi ${plI(v)} ialah 1.`;
const PLLIN = [
  (r, v) => `${plE([[r.i(2, 9), v], [-r.i(1, 9), '']])} = 0`,
  (r, v) => `${fr(plI(v), r.i(2, 5))} − ${r.i(1, 8)} = ${plE([[r.i(2, 7), v]])}`,
  (r, v) => `${fr(plE([[1, v], [r.i(1, 9), '']]), r.i(3, 8))} = ${plE([[r.i(2, 5), v]])}`,
  (r, v) => `${r.i(2, 5)}(${plE([[1, v], [-r.i(1, 6), '']])}) = ${r.i(2, 9)}`,
  (r, v) => `${r.i(11, 30)} = ${plE([[r.i(2, 6), v], [r.i(1, 9), '']])}`
];
const PLBKN = [
  (r, v) => { const w = r.p(['a', 'b', 'c', 'w']); return [`${plE([[1, v], [r.i(2, 6), w]])} = ${r.i(4, 15)}`, `kerana persamaan ini mempunyai dua pemboleh ubah, ${plI(v)} dan ${plI(w)}.`]; },
  (r, v) => [`${plI(v)}² = ${plE([[r.i(2, 8), v], [r.i(1, 9), '']])}`, `kerana kuasa tertinggi bagi ${plI(v)} ialah 2.`],
  (r, v) => [`${plI(v)} = ${r.i(4, 15)} + ${plI(v)}³`, `kerana kuasa tertinggi bagi ${plI(v)} ialah 3.`],
  (r, v) => [`${fr(r.i(2, 9), plI(v))} + ${r.i(1, 5)} = ${r.i(6, 12)}`, `kerana ${plI(v)} berada pada penyebut, maka kuasa bagi ${plI(v)} bukan 1.`],
  (r, v) => { const w = r.p(['a', 'b', 'c']); return [`${r.i(2, 5)}${plI(w)} − ${r.i(1, 9)} = ${plI(v)}`, `kerana persamaan ini mempunyai dua pemboleh ubah, ${plI(w)} dan ${plI(v)}.`]; }
];
const plCiri = 'Persamaan linear dalam satu pemboleh ubah hanya mempunyai satu pemboleh ubah dan kuasa tertinggi pemboleh ubah itu ialah 1.';
PL.kenal = (r, i) => {
  const [v, w] = plKocok(r, PLV), a = (i == null ? r.p(PLLIN) : PLLIN[i % 5])(r, v), [b, s] = (i == null ? r.p(PLBKN) : PLBKN[[1, 0, 3][i % 3]])(r, w), tb = r.i(0, 1), B = [[a, 'Ya, ' + plYa(v)], [b, 'Bukan, ' + s]]; if (tb) B.reverse();
  return plQ(plJ('Tentukan sama ada persamaan yang berikut ialah persamaan linear dalam satu pemboleh ubah atau bukan. Berikan sebab untuk jawapan anda.', B[0][0], B[1][0]), plA(B[0][1], B[1][1]), [plCiri, 'Semak bilangan pemboleh ubah dan kuasa tertinggi pemboleh ubah dalam setiap persamaan.']);
};
PL.pilih = (r, i) => {
  const V = plKocok(r, PLV), n = i == null ? r.i(1, 2) : 2 - i % 2, L = plKocok(r, PLLIN).slice(0, n).map((f, i) => [f(r, V[i]), 1]), B = plKocok(r, PLBKN).slice(0, 4 - n).map((f, i) => { const x = f(r, V[i + 3]); return [x[0], 0, x[1]]; }), S = plKocok(r, L.concat(B));
  const ok = S.map((x, i) => x[1] ? `(${'abcd'[i]})` : '').filter(Boolean);
  return plQ(plJ('Antara persamaan yang berikut, yang manakah persamaan linear dalam satu pemboleh ubah?', ...S.map(x => x[0])), plList(ok), [plCiri, ...S.map((x, i) => x[1] ? '' : `(${'abcd'[i]}) Bukan, ${x[2]}`).filter(Boolean)]);
};
// UP S1: dua murid memberikan jawapan yang berbeza
PL.siapa = (r, i) => {
  const v = r.p(['x', 'y', 'p', 'm']), a = r.p(PLLIN.slice(0, 1).concat(PLLIN.slice(3)))(r, v), [b, s] = (i == null ? r.p(PLBKN) : PLBKN[[3, 1][i % 2]])(r, v), [A, B] = r.p([['Hui Min', 'Shanti'], ['Aisyah', 'Daniel'], ['Farhan', 'Jia Wen'], ['Priya', 'Izzat']]), P = r.i(0, 1), E = P ? [b, a] : [a, b], betul = r.i(0, 1), N = 'PQ'[P];
  return plQ(plJ(`Cikgu Zarina menulis dua persamaan pada papan putih.<br>Persamaan <i>P</i>: ${E[0]}<br>Persamaan <i>Q</i>: ${E[1]}<br>${betul ? A : B} berkata hanya persamaan <i>${N}</i> ialah persamaan linear dalam satu pemboleh ubah. ${betul ? B : A} pula berkata kedua-duanya ialah persamaan linear dalam satu pemboleh ubah.<br>Siapakah yang betul? Berikan sebab untuk jawapan anda.`), `${betul ? A : B} betul. Persamaan <i>${'QP'[P]}</i> bukan persamaan linear dalam satu pemboleh ubah ${s}`, [plCiri, `Persamaan <i>${N}</i>: Ya, ${plYa(v)}`, `Persamaan <i>${'QP'[P]}</i>: Bukan, ${s}`]);
};
const PLPN = [
  r => { const b = r.i(4, 15), X = r.i(3, 18); return [`Hasil tambah satu nombor dengan ${b} ialah ${X + b}.`, `${plE([[1, 'x'], [b, '']])} = ${X + b}`]; },
  r => { const b = r.i(3, 12), X = r.i(b + 2, 30); return [`Satu nombor ditolak dengan ${b}, hasilnya ialah ${X - b}.`, `${plE([[1, 'x'], [-b, '']])} = ${X - b}`]; },
  r => { const a = r.i(2, 6), X = r.i(3, 12), b = r.i(2, 5); return [`${PLKATA[a]} kali satu nombor ditolak dengan ${b}, hasilnya ialah ${a * X - b}.`, `${plE([[a, 'x'], [-b, '']])} = ${a * X - b}`]; },
  r => { const a = r.i(2, 9), X = r.i(2, 12), b = r.i(2, 15); return [`Hasil darab satu nombor dengan ${a} ditambah dengan ${b} ialah ${a * X + b}.`, `${plE([[a, 'x'], [b, '']])} = ${a * X + b}`]; },
  r => { const a = r.i(2, 8), c = r.i(3, 12); return [`Satu nombor dibahagi dengan ${a}, hasilnya ialah ${c}.`, `${fr(plI('x'), a)} = ${c}`]; }
];
PL.bentukP = (r, i) => { const [f, g] = plKocok(r, PLPN), A = f(r), B = g(r); return plQ(plJ('Bentukkan persamaan linear dalam satu pemboleh ubah bagi setiap yang berikut.', A[0], B[0]), plA(A[1], B[1]), ['Katakan nombor itu ialah <i>x</i>.', `(a) ${A[0].replace(/\.$/, '')}: ${A[1]}`, `(b) ${B[0].replace(/\.$/, '')}: ${B[1]}`]); };
const plBt = (cerita, ans, kerja) => ({ q: plJ(`Bentukkan persamaan linear dalam satu pemboleh ubah bagi situasi yang berikut.<br>${cerita}`), ans, work: kerja.concat([ans]) });
const PLB1 = [
  r => { const [a, b] = r.p([[46, 29], [52, 34], [60, 38], [48, 21]]); return plBt(`Sebuah feri membawa ${a} orang penumpang. Selepas <i>p</i> orang penumpang turun di jeti pertama, masih ada ${b} orang penumpang di dalam feri itu.`, `${a} − <i>p</i> = ${b}`, [`Bilangan penumpang asal − bilangan yang turun = bilangan yang tinggal`]); },
  r => { const [B, h, n] = r.p([['Jun', 30, 18], ['September', 30, 22], ['Julai', 31, 20], ['Mac', 31, 15]]); return plBt(`Sebuah bengkel menghasilkan <i>x</i> buah kerusi rotan sehari. Bengkel itu beroperasi setiap hari pada bulan ${B} dan menghasilkan ${h * n} buah kerusi rotan.`, `${h}<i>x</i> = ${h * n}`, [`Bulan ${B} mempunyai ${h} hari.`, 'Bilangan hari × bilangan kerusi sehari = jumlah kerusi']); },
  r => { const [n, c] = r.p([[5, 24], [6, 35], [4, 45], [8, 15]]); return plBt(`Seutas tali dengan panjang <i>y</i> cm dipotong kepada ${n} keratan yang sama panjang. Panjang setiap keratan tali ialah ${c} cm.`, `${fr('<i>y</i>', n)} = ${c}`, ['Panjang tali ÷ bilangan keratan = panjang setiap keratan']); },
  r => { const [a, c] = r.p([[6, 19], [4, 17], [8, 21], [5, 18]]); return plBt(`Umur Shanti sekarang ialah <i>u</i> tahun. ${PLKATA[a]} tahun lagi, umurnya ialah ${c} tahun.`, `<i>u</i> + ${a} = ${c}`, [`Umur sekarang + ${a} = umur ${PLKATA[a].toLowerCase()} tahun lagi`]); },
  r => { const [a, b] = r.p([[31, 19], [32, 18], [30, 17], [33, 20]]); return plBt(`Suhu di Kota Kinabalu ialah ${a}°C. Suhu di Kundasang pula ialah ${b}°C, iaitu <i>t</i>°C lebih rendah daripada suhu di Kota Kinabalu.`, `${a} − <i>t</i> = ${b}`, ['Suhu di Kota Kinabalu − beza suhu = suhu di Kundasang']); }
];
PL.bentukS = plSenarai(PLB1);
PL.tulisP = (r, i) => {
  const b = r.i(5, 18), X = r.i(4, 15), a = i == null ? r.i(2, 5) : 3 + i % 3, Y = r.i(4, 10), c = r.i(2, 7), [v, w] = r.p([['h', 'm'], ['p', 'k'], ['x', 'y']]);
  return plQ(plJ('Tulis pernyataan bagi setiap persamaan yang berikut.', `${plE([[1, v], [b, '']])} = ${X + b}, dengan keadaan ${plI(v)} ialah satu nombor.`, `${plE([[a, w], [-c, '']])} = ${a * Y - c}, dengan keadaan ${plI(w)} ialah satu nombor.`), plA(`Satu nombor ditambah dengan ${b}, hasilnya ialah ${X + b}.`, `${PLKATA[a]} kali satu nombor ditolak dengan ${c}, hasilnya ialah ${a * Y - c}.`), [`${plI(v)} + ${b} bermaksud satu nombor ditambah dengan ${b}.`, `${a}${plI(w)} − ${c} bermaksud ${PLKATA[a].toLowerCase()} kali satu nombor ditolak dengan ${c}.`]);
};
PL.neraca = r => {
  const [a, b, c] = r.p([[1, 5, 8], [1, 2, 9], [2, 1, 7], [2, 3, 9], [1, 3, 10], [2, 2, 10], [3, 1, 7], [3, 2, 8], [1, 6, 10], [2, 4, 10]]), kiri = r.i(0, 1), s = plSol(a, b, 0, c, 'x');
  return plQ(plJ('Gambar rajah menunjukkan sebuah penimbang yang seimbang. Jisim setiap blok ialah <i>x</i> unit dan jisim setiap bebola ialah 1 unit.', 'Bentukkan satu persamaan linear yang mewakili penimbang itu.', 'Cari nilai <i>x</i>.'), plA(`${plE([[a, 'x'], [b, '']])} = ${c}`, s.ans), ['Penimbang seimbang, maka jumlah jisim di kedua-dua belah adalah sama.', `${plE([[a, 'x'], [b, '']])} = ${c}`, ...s.L], kiri ? plTimbang(a, b, 0, c) : plTimbang(0, c, a, b));
};
PL.bar = r => {
  const [a, X, b] = r.p([[3, 4, 5], [2, 7, 4], [4, 3, 6], [3, 6, 4], [2, 9, 5], [4, 5, 3], [3, 5, 7], [2, 6, 7]]), c = a * X + b, s = plSol(a, b, 0, c, 'x');
  return plQ(plJ('Gambar rajah menunjukkan model bar bagi satu persamaan linear.', 'Tulis persamaan linear itu.', 'Selesaikan persamaan linear itu.'), plA(`${plE([[a, 'x'], [b, '']])} = ${c}`, s.ans), [`Jumlah bahagian di baris atas adalah sama dengan ${c}.`, `${plE([[a, 'x'], [b, '']])} = ${c}`, ...s.L], plBar(a, X, b, c));
};
const plMudah = [
  (r, v) => { const b = plNZ(r, -12, 12), X = plNZ(r, -8, 15), s = plSol(1, b, 0, X + b, v); return [`${plE([[1, v], [b, '']])} = ${plM(X + b)}`, s]; },
  (r, v) => { const a = r.i(2, 9), X = plNZ(r, -9, 12), s = plSol(a, 0, 0, a * X, v); return [`${plE([[a, v]])} = ${plM(a * X)}`, s]; },
  (r, v) => { const a = r.i(2, 8), c = r.p([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]); return [`${fr(plI(v), a)} = ${plM(c)}`, { L: [`${fr(plI(v), a)} × ${a} = ${plM(c)} × ${a}`, `${plI(v)} = ${plM(a * c)}`], ans: `${plI(v)} = ${plM(a * c)}` }]; },
  (r, v) => { const a = r.i(2, 7), X = plNZ(r, -6, 10), b = plNZ(r, -12, 12), s = plSol(a, b, 0, a * X + b, v); return [`${plE([[a, v], [b, '']])} = ${plM(a * X + b)}`, s]; },
  (r, v) => { const a = r.i(2, 6), X = r.i(2, 9), b = r.i(3, 20), s = plSol(-a, b, 0, b - a * X, v); return [`${plE([[b, ''], [-a, v]])} = ${plM(b - a * X)}`, { L: [`${plE([[b, ''], [-a, v]])} − ${b} = ${plM(b - a * X)} − ${b}`, ...s.L.slice(1)], ans: s.ans }]; }
];
const plDua = (arahan, A, B) => plQ(plJ(arahan, A[0], B[0]), plA(A[1].ans, B[1].ans), ['(a) ' + A[1].L[0], ...A[1].L.slice(1), '(b) ' + B[1].L[0], ...B[1].L.slice(1)]);
PL.selesai = (r, i) => { const [v, w] = plKocok(r, PLV); return plDua('Selesaikan persamaan linear yang berikut.', plMudah[i == null ? r.i(0, 2) : i % 3](r, v), plMudah[i == null ? r.i(3, 4) : 3 + i % 2](r, w)); };
PL.kurung = r => { const v = r.p(PLV), m = r.i(2, 6), b = plNZ(r, -8, 8), X = plNZ(r, -5, 10), c = m * (X + b), s = plSol(m, m * b, 0, c, v); return plQ(`Selesaikan persamaan linear yang berikut.<br>${m}(${plE([[1, v], [b, '']])}) = ${plM(c)}`, s.ans, ['Kembangkan kurungan.', `${plE([[m, v], [m * b, '']])} = ${plM(c)}`, ...s.L]); };
PL.semak = (r, i) => {
  const v = r.p(PLV), a = r.i(3, 8), c = r.i(1, a - 1), X = plNZ(r, -4, 9), b = plNZ(r, -9, 9), d = (a - c) * X + b, ok = i == null ? r.i(0, 1) : i % 2, Y = ok ? X : X + r.p([-2, -1, 1, 2]), k = a * Y + b, n = c * Y + d, G = (p, q) => `${p === 1 ? plM(Y) : `${p}(${plM(Y)})`}${q ? ` ${plOp(q)}` : ''}`;
  if (!Y || !d) return PL.semak(r, i);
  return plQ(`Tentukan sama ada ${plI(v)} = ${plM(Y)} ialah penyelesaian bagi persamaan ${plN(`${plE([[a, v], [b, '']])} = ${plE([[c, v], [d, '']])}`)} atau bukan. Tunjukkan semakan anda.`, ok ? `Ya. Nilai di kedua-dua belah persamaan adalah sama, iaitu ${plM(k)}.` : `Bukan. Nilai di sebelah kiri ialah ${plM(k)}, manakala nilai di sebelah kanan ialah ${plM(n)}.`, [`Gantikan ${plI(v)} = ${plM(Y)} ke dalam persamaan.`, `Sebelah kiri = ${G(a, b)} = ${plM(k)}`, `Sebelah kanan = ${G(c, d)} = ${plM(n)}`]);
};

/* =================== 5.1 · sederhana =================== */
PL.cuba = r => {
  const a = r.i(2, 6), X = r.i(4, 9), b = plNZ(r, -Math.min(9, a * X - 5), 9), c = a * X + b, T = r.p([[X - 3, X + 2, X], [X - 2, X - 1, X], [X + 3, X - 1, X], [X - 3, X + 1, X]]), e = plE([[a, 'x'], [b, '']]), n = x => a * x + b, B = x => n(x) < c ? `kurang daripada ${c}` : n(x) > c ? `lebih besar daripada ${c}` : `sama dengan ${c}`;
  const K = ['<i>x</i>', e, `Bandingkan dengan ${c}`];
  return plQ(`Jadual menunjukkan cara menyelesaikan persamaan ${plN(`${e} = ${c}`)} dengan kaedah cuba jaya.<br>Lengkapkan jadual itu. Seterusnya, nyatakan penyelesaian bagi persamaan tersebut.`, `Nilai ${e}: ${plList(T.map(x => plM(n(x))))}<br><i>x</i> = ${X}`, T.map(x => `Apabila <i>x</i> = ${x}, ${a}(${x}) ${plOp(b)} = ${plM(n(x))}, iaitu ${B(x)}.`).concat([`Maka, <i>x</i> = ${X} ialah penyelesaian.`]), plTbl(K, T.map((x, i) => [x, '', i ? '' : B(x)])), plTbl(K, T.map(x => [x, plM(n(x)), B(x)])));
};
PL.balik = r => {
  const a = r.i(2, 8), X = r.i(2, 12), b = plNZ(r, -12, 12), c = a * X + b, e = plE([[a, 'x'], [b, '']]); if (c <= 0) return PL.balik(r);
  const s2 = b > 0 ? `− ${b}` : `+ ${-b}`;
  return plQ(`Gambar rajah menunjukkan kaedah pematahbalikan bagi menyelesaikan persamaan ${plN(`${e} = ${c}`)}.<br>Lengkapkan petak kosong. Seterusnya, nyatakan nilai <i>x</i>.`, `${c} ${s2} = ${a * X}, ${a * X} ÷ ${a} = ${X}<br><i>x</i> = ${X}`, [`Lakukan proses berbalik bermula dengan ${c}.`, `${s2} ialah pembalikan bagi ${b > 0 ? '+' : '−'} ${Math.abs(b)}: ${c} ${s2} = ${a * X}`, `÷ ${a} ialah pembalikan bagi × ${a}: ${a * X} ÷ ${a} = ${X}`, `Maka, <i>x</i> = ${X}`], plAlir(a, b, c), plAlir(a, b, c, [s2, a * X, `÷ ${a}`, X]));
};
// pemboleh ubah pada kedua-dua belah
const PLD = [
  (r, v) => { let a, c, X, b, d; do { a = plNZ(r, 2, 9); c = plNZ(r, -5, 8); X = plNZ(r, -6, 8); b = plNZ(r, -30, 20); d = (a - c) * X + b; } while (a === c || !d || Math.abs(d) > 40); const s = plSol(a, b, c, d, v); return [b < 0 || d < 0 || r.i(0, 1) ? `${plL(a, v, b)} = ${plL(c, v, d)}` : `${plE([[b, ''], [a, v]])} = ${plE([[d, ''], [c, v]])}`, { ans: s.ans, L: [`${plL(a, v, b)} = ${plL(c, v, d)}`].concat(s.L) }]; },
  (r, v) => { let m, b, c, X, d, t; do { m = r.i(2, 6); t = r.p([1, -1]); b = plNZ(r, -8, 8); c = plNZ(r, -7, 8); X = plNZ(r, -8, 9); d = m * (t * X + b) - c * X; } while (m * t === c || !d || Math.abs(d) > 40 || (t < 0 && b < 0)); const s = plSol(m * t, m * b, c, d, v), ki = t < 0 ? plE([[b, ''], [-1, v]]) : plE([[1, v], [b, '']]); return [`${m}(${ki}) = ${plL(c, v, d)}`, { ans: s.ans, L: ['Kembangkan kurungan.', `${plL(m * t, v, m * b)} = ${plL(c, v, d)}`, ...s.L] }]; },
  (r, v) => { let m, n, a, b, c, d, X, k = 0; do { m = r.i(2, 5); n = r.i(2, 5); a = r.i(1, 5); c = r.i(1, 4); b = plNZ(r, -7, 7); d = plNZ(r, -7, 7); X = (n * d - m * b) / (m * a - n * c); } while (m === n || plG(a, b) > 1 || plG(c, d) > 1 || m * a === n * c || !Number.isInteger(X) || !X || Math.abs(X) > 10); const s = plSol(m * a, m * b, n * c, n * d, v); return [`${m}(${plE([[a, v], [b, '']])}) = ${n}(${plE([[c, v], [d, '']])})`, { ans: s.ans, L: ['Kembangkan kedua-dua kurungan.', `${plE([[m * a, v], [m * b, '']])} = ${plE([[n * c, v], [n * d, '']])}`, ...s.L] }]; }
];
PL.dua = (r, i) => { const [e, s] = PLD[i == null ? r.i(0, 2) : i % 3](r, r.p(PLV)); return plQ(`Selesaikan persamaan linear yang berikut.<br>${e}`, s.ans, s.L); };
// melibatkan pecahan (UK1 S5, Contoh 5)
const PLP = [
  (r, v) => { let a, b, k; do { a = r.i(2, 7); b = r.i(2, 9); k = r.i(1, 6); } while (plG(a, b) > 1); return [`${fr(plE([[a, v]]), b)} = ${a * k}`, plI(v) + ' = ' + b * k, [`${b}(${fr(plE([[a, v]]), b)}) = ${b}(${a * k})`, `${plE([[a, v]])} = ${a * b * k}`, `${plI(v)} = ${b * k}`]]; },
  (r, v) => { let a, b, c, d, X; do { b = r.i(2, 9); c = r.i(1, 5); d = r.i(2, 6); X = plNZ(r, -5, 6); a = X * (c * d - b); } while (!a || Math.abs(a) > 25 || c * d === b); const s = plSol(b, a, c * d, 0, v); return [`${fr(plE([[b, v], [a, '']]), d)} = ${plE([[c, v]])}`, s.ans, [`Darab kedua-dua belah dengan ${d}.`, `${plE([[b, v], [a, '']])} = ${plE([[c * d, v]])}`, ...s.L]]; },
  (r, v) => { let a, b, c; do { a = r.i(2, 9); c = r.i(2, 6); b = plNZ(r, -9, 9); } while (a * c === b || plG(1, c) > 1); const s = plSol(1, b, 0, a * c, v); return [`${fr(a, plE([[1, v], [b, '']]))} = ${fr(1, c)}`, s.ans, [`Darab kedua-dua belah dengan ${c}(${plE([[1, v], [b, '']])}).`, `${a} × ${c} = ${plE([[1, v], [b, '']])}`, `${plE([[1, v], [b, '']])} = ${a * c}`, ...s.L]]; },
  (r, v) => { let m, a, b, d, e, X; do { m = r.i(2, 4); a = r.i(1, 5); b = plNZ(r, -8, 9); d = r.i(3, 7); X = plNZ(r, -5, 7); e = m * (a * X + b) / d + X; } while (m === d || !Number.isInteger(e) || e <= 0 || e > 40 || plG(m, d) > 1); const s = plSol(m * a, m * b, -d, d * e, v); return [`${fr(`${m}(${plE([[a, v], [b, '']])})`, d)} = ${plE([[e, ''], [-1, v]])}`, s.ans, [`Darab kedua-dua belah dengan ${d}.`, `${m}(${plE([[a, v], [b, '']])}) = ${d}(${plE([[e, ''], [-1, v]])})`, `${plE([[m * a, v], [m * b, '']])} = ${plL(-d, v, d * e)}`, ...s.L]]; },
  (r, v) => { const [a, b, c, p, q] = r.p([[5, 2, 9, 2, 3], [3, 4, 10, 3, 5], [4, 7, 6, 3, 2], [7, 1, 8, 3, 4], [5, 3, 12, 7, 6], [3, 8, 14, 5, 7], [6, 1, 10, 4, 5], [2, 9, 8, 5, 4]]), t = c * p / q, s = plSol(a, b, 0, t, v); return [`${fr(plE([[a, v], [b, '']]), c)} = ${fr(p, q)}`, s.ans, [`Darab kedua-dua belah dengan ${c}.`, `${plE([[a, v], [b, '']])} = ${c}(${fr(p, q)})`, `${plE([[a, v], [b, '']])} = ${t}`, ...s.L]]; }
];
PL.pecah = (r, i) => { const [e, a, w] = PLP[i == null ? r.i(0, 4) : i % 5](r, r.p(PLV)); return plQ(`Selesaikan persamaan linear yang berikut.<br>${e}`, a, w); };
// kesilapan dalam jalan kerja
const PLSL = [
  r => { let a, b, X; do { a = r.i(2, 6); b = r.i(2, 12); X = r.i(2, 9); } while ((2 * b) % a); const c = a * X + b; return { e: [a, b, 0, c], J: [`${a}<i>x</i> = ${c} + ${b}`, `${a}<i>x</i> = ${c + b}`, `<i>x</i> = ${(c + b) / a}`], k: 1, s: `${b} sepatutnya ditolak daripada kedua-dua belah persamaan, iaitu ${a}<i>x</i> = ${c} − ${b}.` }; },
  r => { let m, b, X; do { m = r.i(2, 5); b = m * r.i(1, 3); X = r.i(b - 2, b + 7); } while (X === b || X < 1); const c = m * (X - b); return { t: `${m}(<i>x</i> − ${b}) = ${plM(c)}`, e: [m, -m * b, 0, c], J: [`${m}<i>x</i> − ${b} = ${plM(c)}`, `${m}<i>x</i> = ${plM(c + b)}`, `<i>x</i> = ${plM((c + b) / m)}`], k: 1, s: `${m} perlu didarab dengan setiap sebutan di dalam kurungan, iaitu ${m}<i>x</i> − ${m * b} = ${plM(c)}.` }; },
  r => { let a, c, X, b, d; do { a = r.i(3, 8); c = r.i(2, a - 1); X = r.i(2, 12); b = r.i(1, 12); d = (a - c) * X + b; } while ((a - c) * X % (a + c)); return { e: [a, b, c, d], J: [`${a}<i>x</i> = ${c}<i>x</i> + ${d - b}`, `${a + c}<i>x</i> = ${d - b}`, `<i>x</i> = ${(d - b) / (a + c)}`], k: 2, s: `${c}<i>x</i> sepatutnya ditolak daripada kedua-dua belah persamaan, iaitu ${a}<i>x</i> − ${c}<i>x</i> = ${d - b}.` }; },
  r => { const a = r.i(2, 6), b = r.i(6, 15), n = r.i(2, 9), d = b + n; return { e: [a, b, a + 1, d], J: [`${a}<i>x</i> = ${a + 1}<i>x</i> + ${n}`, `−<i>x</i> = ${n}`, `<i>x</i> = ${n}`], k: 3, s: `Kedua-dua belah persamaan perlu dibahagi dengan −1, iaitu <i>x</i> = −${n}.` }; }
];
PL.silap = (r, i) => {
  const o = PLSL[i == null ? r.i(0, 3) : i % 4](r), N = r.p(PLNAMA), [a, b, c, d] = o.e, t = o.t || `${plE([[a, 'x'], [b, '']])} = ${plE([[c, 'x'], [d, '']])}`, s = plSol(a, b, c, d, 'x');
  return plQ(plJ(`Jadual menunjukkan jalan kerja ${N} semasa menyelesaikan persamaan ${plN(t)}.`, `Pada langkah yang manakah ${N} mula melakukan kesilapan? Berikan sebab untuk jawapan anda.`, 'Selesaikan persamaan itu dengan betul.'), plA(`Langkah ${o.k}. ${o.s}`, s.ans), [t, ...(o.t ? [`${plE([[a, 'x'], [b, '']])} = ${plM(d)}`] : []), ...s.L], plTbl(['Langkah', 'Jalan kerja'], o.J.map((x, k) => [k + 1, x])));
};
PL.susun = r => {
  const v = r.p(['x', 'y', 'p', 'm']); let m, b, c, X, d; do { m = r.i(3, 7); b = plNZ(r, -6, 6); c = r.i(1, m - 2); X = r.i(2, 9); d = m * (X + b) - c * X; } while (!d || Math.abs(d) > 40);
  const s = plSol(m, m * b, c, d, v), L = [`${plE([[m, v], [m * b, '']])} = ${plE([[c, v], [d, '']])}`].concat(s.R); let U; do U = plKocok(r, [0, 1, 2, 3]); while (U.every((x, i) => x === i));
  const hur = 'PQRS', ur = [0, 1, 2, 3].map(k => plI(hur[U.indexOf(k)]));
  return plQ(`Jadual menunjukkan empat langkah untuk menyelesaikan persamaan ${plN(`${m}(${plE([[1, v], [b, '']])}) = ${plE([[c, v], [d, '']])}`)}. Langkah-langkah itu tidak disusun mengikut urutan.<br>Susun semula langkah <i>P</i>, <i>Q</i>, <i>R</i> dan <i>S</i> mengikut urutan yang betul.`, ur.join(', '), L.map((x, k) => `${ur[k]}: ${x}`), plTbl(['Langkah', 'Jalan kerja'], U.map((k, i) => [plI(hur[i]), L[k]])));
};
PL.piramid = r => {
  let a, b, c, X; do { a = r.i(2, 7); b = r.i(3, 12); c = plNZ(r, -4, 5); X = r.i(2, 8); } while (a + c < 2 || a === c); const t = (a + c) * X + 2 * b, k1 = plE([[a, 'm'], [b, '']]), k2 = c < 0 ? plE([[b, ''], [c, 'm']]) : plE([[c, 'm'], [b, '']]), bw = [plE([[a, 'm']]), '' + b, plE([[c, 'm']])].map(plS), s = plSol(a + c, 2 * b, 0, t, 'm');
  return plQ('Gambar rajah menunjukkan sebuah piramid algebra. Nilai pada setiap blok ialah hasil tambah dua blok di bawahnya.<br>Lengkapkan blok di baris tengah. Seterusnya, cari nilai <i>m</i>.', `Baris tengah: ${k1} dan ${k2}<br>${s.ans}`, [`Blok tengah: ${k1} dan ${k2}`, `(${k1}) + (${k2}) = ${t}`, `${plE([[a + c, 'm'], [2 * b, '']])} = ${t}`, ...s.L], plPiramid(t, ['', ''], bw), plPiramid(t, [plS(k1), plS(k2)], bw));
};
PL.kod = r => {
  const W = r.p(['BAS', 'PEN', 'KEK', 'TEH', 'BEG', 'IBU', 'JAM', 'ROS', 'KOD', 'API']), N = W.split('').map(h => h.charCodeAt(0) - 64), V = ['a', 'b', 'c'];
  const F = [(n, v) => { const a = r.i(2, 4), b = r.i(2, 15); return [a, -b, 0, a * n - b, v]; }, (n, v) => { const a = r.i(3, 6), c = r.i(1, a - 1), b = r.i(2, 15); return [a, b, c, (a - c) * n + b, v]; }, (n, v) => { const b = 2 * n + r.i(1, 9); return [-2, b, 0, b - 2 * n, v]; }];
  const E = plKocok(r, F).map((f, i) => f(N[i], V[i])), T = E.map(([a, b, c, d, v]) => a < 0 ? `${plM(d)} = ${plE([[b, ''], [a, v]])}` : `${plE([[a, v], [b, '']])} = ${plE([[c, v], [d, '']])}`), S = E.map(e => plSol(...e));
  return plQ(plJ(`Dalam satu permainan kod rahsia, setiap huruf diwakili oleh satu nombor, iaitu ${plN('A = 1')}, ${plN('B = 2')}, ${plN('C = 3')} dan seterusnya sehingga Z = 26.<br>Selesaikan setiap persamaan yang berikut mengikut turutan untuk mendapatkan satu perkataan.`, ...T), `${S.map(s => s.ans).join(', ')}<br>Perkataan itu ialah ${W}.`, S.map((s, i) => `(${'abc'[i]}) ${s.R.join(', ')}, maka hurufnya ialah ${W[i]}.`));
};
const plTs = (e, ket, contoh, kerja) => ({ q: plJ(`Tulis satu situasi bagi persamaan yang berikut.<br>${e}, dengan keadaan ${ket}.`), ans: 'Contoh jawapan:<br>' + contoh, work: kerja });
const PLT1 = [
  r => { const [n, c] = r.p([[4, 9], [5, 12], [3, 15], [6, 8]]); return plTs(`${fr('<i>p</i>', n)} = ${c}`, '<i>p</i> ialah jumlah bayaran makanan, dalam RM', `Jumlah bayaran makanan dibahagikan sama rata kepada ${n} orang dan setiap orang membayar RM${c}.`, [`${fr('<i>p</i>', n)} bermaksud jumlah bayaran dibahagikan kepada ${n} bahagian yang sama.`]); },
  r => { const [a, b] = r.p([[15, 8], [12, 6], [20, 5], [18, 4]]), N = r.p(['Melissa', 'Aqil', 'Suresh']); return plTs(`${a}<i>w</i> = ${a * b}`, `<i>w</i> ialah bilangan jam ${N} bekerja`, `${N} memperoleh RM${a * b} selepas bekerja selama <i>w</i> jam dengan kadar bayaran RM${a} sejam.`, [`${a}<i>w</i> bermaksud RM${a} sejam didarab dengan <i>w</i> jam.`]); },
  r => { const [a, b, x] = r.p([[3, 2, 4], [4, 3, 5], [5, 2, 3], [2, 6, 7]]), N = r.p(['Haziq', 'Mei Ling', 'Priya']); return plTs(`${a}<i>n</i> + ${b} = ${a * x + b}`, '<i>n</i> ialah harga, dalam RM, sebungkus nasi lemak', `${N} membeli ${a} bungkus nasi lemak dan segelas minuman yang berharga RM${b}. Dia membayar RM${a * x + b}.`, [`${a}<i>n</i> ialah harga ${a} bungkus nasi lemak.`, `${b} ialah harga minuman dan ${a * x + b} ialah jumlah bayaran.`]); },
  r => { const [a, b] = r.p([[40, 26], [36, 21], [32, 19], [38, 25]]); return plTs(`${a} − <i>y</i> = ${b}`, '<i>y</i> ialah bilangan murid yang pulang dengan menaiki bas', `Terdapat ${a} orang murid di dalam sebuah kelas. Selepas <i>y</i> orang murid pulang dengan menaiki bas, masih ada ${b} orang murid di sekolah.`, [`${a} ialah bilangan murid asal dan ${b} ialah bilangan murid yang tinggal.`]); }
];
PL.tulisS = plSenarai(PLT1);
const PLS1 = [
  r => { const [a, b, t] = r.p([[6, 4, 5], [8, 5, 4], [5, 3, 6], [10, 6, 4]]), J = a + b * (t - 1), s = plSol(b, a - b, 0, J, 'x'); return { q: plJ(`Sewa sebuah basikal ialah RM${a} bagi jam pertama dan RM${b} bagi setiap jam yang berikutnya. ${r.p(['Kavitha', 'Izzat', 'Jia Wen'])} membayar RM${J}.<br>Berapa jamkah dia menyewa basikal itu?`), ans: `${t} jam`, work: ['Katakan tempoh sewaan ialah <i>x</i> jam.', `${a} + ${b}(<i>x</i> − 1) = ${J}`, `${plE([[b, 'x'], [a - b, '']])} = ${J}`, ...s.L] }; },
  r => { const [V, R, I, X] = r.p([[12, 0.5, 2, 5.5], [9, 0.5, 3, 2.5], [6, 0.2, 1.5, 3.8], [12, 0.8, 2.5, 4]]), s = plSol(I, plBul(I * R), 0, V, 'x'); return { q: plJ(`Seorang juruteknik menyambungkan sebuah kipas kecil kepada bekalan bateri ${plN(V + ' V')}. Rintangan bateri ialah ${R} ohm dan arus yang melalui kipas itu ialah ${I} A. Voltan bateri adalah sama dengan hasil darab arus dengan jumlah rintangan bateri dan kipas, iaitu <i>V</i> = <i>IR</i>.<br>Hitung rintangan kipas itu, dalam ohm.`), ans: `${X} ohm`, work: ['Katakan rintangan kipas ialah <i>x</i> ohm.', `${V} = ${I}(${R} + <i>x</i>)`, `${plE([[I, 'x'], [plBul(I * R), '']])} = ${V}`, ...s.L.slice(0, -1), `<i>x</i> = ${X}`] }; },
  r => { const n = r.p([17, 23, 31, 38, 45]), J = 3 * n + 3, s = plSol(3, 3, 0, J, 'x'); return { q: plJ(`Hasil tambah tiga nombor bulat berturutan ialah ${J}.<br>Cari ketiga-tiga nombor itu.`), ans: `${n}, ${n + 1} dan ${n + 2}`, work: ['Katakan nombor yang paling kecil ialah <i>x</i>.', `<i>x</i> + (<i>x</i> + 1) + (<i>x</i> + 2) = ${J}`, `3<i>x</i> + 3 = ${J}`, ...s.L, `Tiga nombor itu ialah ${n}, ${n + 1} dan ${n + 2}.`] }; },
  r => { const [d, x, k] = r.p([[8, 14, 'Li Wei'], [6, 17, 'Amira'], [12, 19, 'Arvind'], [5, 21, 'Danish']]), J = 2 * x + d, s = plSol(2, d, 0, J, 'x'); return { q: plJ(`${k} dan abangnya mengutip ${J} biji cangkerang di Pantai Batu Buruk. Abangnya mengutip ${d} biji lebih banyak daripada ${k}.<br>Berapakah bilangan cangkerang yang dikutip oleh ${k}?`), ans: `${x} biji`, work: [`Katakan bilangan cangkerang ${k} ialah <i>x</i>.`, `<i>x</i> + (<i>x</i> + ${d}) = ${J}`, `2<i>x</i> + ${d} = ${J}`, ...s.L] }; },
  r => { const [h, b, m] = r.p([[360, 45, 90], [480, 60, 120], [280, 35, 105], [420, 70, 140]]), x = (h + m) / b, s = plSol(b, -h, 0, m, 'x'); return { q: plJ(`Puan Rohana memasang sebuah penapis air yang berharga RM${h}. Sejak itu, dia menjimatkan RM${b} sebulan kerana tidak perlu lagi membeli air botol. Selepas <i>x</i> bulan, jumlah penjimatannya ialah RM${m} selepas ditolak harga penapis air itu.`, 'Bentukkan satu persamaan linear dalam sebutan <i>x</i>.', 'Cari nilai <i>x</i>.'), ans: plA(`${b}<i>x</i> − ${h} = ${m}`, `<i>x</i> = ${x}`), work: [`Penjimatan selepas <i>x</i> bulan = ${b}<i>x</i>`, `${b}<i>x</i> − ${h} = ${m}`, ...s.L] }; }
];
PL.situasi1 = plSenarai(PLS1);

/* =================== 5.1 · sukar =================== */
const PLK1A = [ // kewangan, sukan dan kehidupan harian
  r => { const [n, d, e, j, X] = r.p([[1, 2, 30, 3, 60], [2, 3, 20, 3, 60], [1, 4, 30, 2, 40], [1, 3, 40, 3, 60], [3, 4, 10, 2, 40]]), J = j * 60, a = 2 * d + n, N = r.p(['Hafiz', 'Xin Yi', 'Ravi']); return { q: plJ(`Jadual menunjukkan tempoh masa, dalam minit, bagi tiga sesi latihan badminton ${N}. Jumlah tempoh masa bagi ketiga-tiga sesi ialah ${j} jam.<br>Cari nilai <i>x</i>.`), ans: `<i>x</i> = ${X}`, work: [`${j} jam = ${j} × 60 minit = ${J} minit`, `<i>x</i> + (<i>x</i> + ${e}) + ${fr(n, d)}<i>x</i> = ${J}`, `${fr(a, d)}<i>x</i> + ${e} = ${J}`, `${fr(a, d)}<i>x</i> = ${J - e}`, `${a}<i>x</i> = ${(J - e) * d}`, `<i>x</i> = ${X}`], fig: plTbl(['Sesi', 'Tempoh masa latihan'], [[1, '<i>x</i> minit'], [2, `${e} minit lebih daripada sesi 1`], [3, `${fr(n, d)} kali tempoh masa sesi 1`]]) }; },
  r => { const [b, k, D, B] = r.p([[5, 2, 150, 'kasut sukan'], [4, 3, 160, 'beg sekolah'], [6, 2, 150, 'raket badminton'], [3, 4, 180, 'jam tangan']]), x = D / (b * (k - 1)), W = PLKATA[b].toLowerCase(); return { q: plJ(`Aqil menyimpan sejumlah wang setiap bulan. Kakaknya menyimpan ${PLKATA[k].toLowerCase()} kali jumlah simpanan Aqil setiap bulan. Selepas ${W} bulan, kakaknya mengeluarkan RM${D} daripada simpanannya untuk membeli ${B}. Kini, jumlah simpanan mereka adalah sama.<br>Berapakah simpanan Aqil pada setiap bulan?`), ans: plRM(x), work: [`Katakan simpanan Aqil setiap bulan ialah RM<i>x</i>.`, `Simpanan Aqil selepas ${W} bulan = ${b}<i>x</i>`, `Simpanan kakaknya = ${b}(${k}<i>x</i>) − ${D}`, `${b}<i>x</i> = ${b * k}<i>x</i> − ${D}`, `${D} = ${b * k - b}<i>x</i>`, `<i>x</i> = ${x}`, `Semak: ${b} × ${x} = ${b * x} dan ${b * k} × ${x} − ${D} = ${b * k * x - D}`] }; },
  r => { const [n, k, m] = r.p([[14, 2, 8], [16, 3, 9], [18, 4, 10], [12, 1, 7]]), s = n - k, J = 3 * m + (s - m); return { q: plJ(`Dalam satu liga bola sepak, sebuah pasukan mendapat 3 mata bagi setiap kemenangan, 1 mata bagi setiap keputusan seri dan tiada mata bagi setiap kekalahan. Pasukan SMK Seri Bayu telah bermain sebanyak ${n} perlawanan dan hanya tewas ${k} kali. Pasukan itu mengumpul ${J} mata.`, 'Berapakah bilangan perlawanan yang dimenangi oleh pasukan itu?', 'Berapakah bilangan perlawanan yang berkesudahan seri?'), ans: plA(`${m} perlawanan`, `${s - m} perlawanan`), work: [`Bilangan perlawanan yang menang atau seri = ${n} − ${k} = ${s}`, 'Katakan bilangan kemenangan ialah <i>x</i>.', `3<i>x</i> + (${s} − <i>x</i>) = ${J}`, `2<i>x</i> + ${s} = ${J}`, `2<i>x</i> = ${J - s}`, `<i>x</i> = ${m}`, `Seri = ${s} − ${m} = ${s - m}`] }; },
  r => { const [n, d, k, x] = r.p([[45, 12, 5, 18], [60, 15, 8, 25], [50, 10, 6, 32], [80, 20, 12, 35]]), J = d * x + k * (n - x); return { q: plJ(`Seramai ${n} orang pengunjung memasuki sebuah taman botani. Tiket dewasa berharga RM${d} manakala tiket kanak-kanak berharga RM${k}. Jumlah kutipan tiket ialah RM${plNum(J)}.<br>Berapakah bilangan pengunjung dewasa?`), ans: `${x} orang`, work: ['Katakan bilangan pengunjung dewasa ialah <i>x</i>.', `Bilangan kanak-kanak = ${n} − <i>x</i>`, `${d}<i>x</i> + ${k}(${n} − <i>x</i>) = ${plNum(J)}`, `${d - k}<i>x</i> + ${k * n} = ${plNum(J)}`, `${d - k}<i>x</i> = ${J - k * n}`, `<i>x</i> = ${x}`] }; },
  r => { const [k, n] = r.p([[3, 12], [3, 14], [4, 16], [4, 20], [5, 18]]), x = n / (k - 2); return { q: plJ(`Umur Encik Tan sekarang ialah ${PLKATA[k].toLowerCase()} kali umur anaknya. ${{ 12: 'Dua belas', 14: 'Empat belas', 16: 'Enam belas', 18: 'Lapan belas', 20: 'Dua puluh' }[n]} tahun lagi, umur Encik Tan ialah dua kali umur anaknya.<br>Berapakah umur Encik Tan sekarang?`), ans: `${k * x} tahun`, work: ['Katakan umur anaknya sekarang ialah <i>x</i> tahun.', `Umur Encik Tan sekarang = ${k}<i>x</i> tahun`, `${k}<i>x</i> + ${n} = 2(<i>x</i> + ${n})`, `${k}<i>x</i> + ${n} = 2<i>x</i> + ${2 * n}`, `${plE([[k - 2, 'x']])} = ${n}`, ...(k > 3 ? [`<i>x</i> = ${x}`] : []), `Umur Encik Tan sekarang = ${k} × ${x} = ${k * x} tahun`] }; }
];
const PLK1B = [ // rajah dan ukuran
  r => { const [h, s, a, p] = r.p([[8, 2, 3, 9], [5, 2, 4, 8], [7, 3, 2, 10], [10, 4, 6, 9]]), L = h * (p + a) - s * s; return { q: plJ(`Sebuah segi empat sama dengan luas ${s * s} cm² dipotong keluar daripada sekeping kad yang berbentuk segi empat tepat seperti yang ditunjukkan dalam gambar rajah. Luas kad yang tinggal ialah ${L} cm².<br>Hitung nilai <i>p</i>.`), ans: `<i>p</i> = ${p}`, work: [`Luas asal kad = ${L} + ${s * s} = ${L + s * s} cm²`, `${h}(<i>p</i> + ${a}) = ${L + s * s}`, `${h}<i>p</i> + ${h * a} = ${L + s * s}`, `${h}<i>p</i> = ${h * p}`, `<i>p</i> = ${p}`], fig: plKad(p + a, h, s, `(<i>p</i> + ${a}) cm`) }; },
  r => { const [n1, e1, n2, e2, x] = r.p([[4, 3, 6, 1.4, 0.8], [3, 4.5, 5, 2.1, 1.2], [4, 3.3, 5, 2.4, 0.9], [3, 5, 6, 2, 1]]), s = plSol(n1, e1, n2, e2, 'x'); return { q: plJ(`Gambar rajah menunjukkan pelan sebuah bilik bacaan yang berbentuk segi empat tepat. Di sepanjang satu dinding, terdapat ${n1} buah rak buku dan sudut baca. Di sepanjang dinding yang bertentangan pula, terdapat ${n2} buah rak buku dan stor. Setiap rak buku mempunyai panjang yang sama, iaitu <i>x</i> m.<br>Hitung nilai <i>x</i>.`), ans: `<i>x</i> = ${x}`, work: ['Panjang dua dinding yang bertentangan adalah sama.', `${n1}<i>x</i> + ${e1} = ${n2}<i>x</i> + ${e2}`, ...s.L.slice(0, -1), `<i>x</i> = ${x}`], fig: plPelan(n1, e1, n2, e2, x) }; },
  r => { const [d, w] = r.p([[5, 9], [3, 12], [4, 11], [6, 8]]), P = 2 * (3 * w + d); return { q: plJ(`Pak Samad memasang pagar di sekeliling kebunnya yang berbentuk segi empat tepat. Panjang kebun itu ialah ${d} m lebih daripada dua kali lebarnya. Panjang pagar yang digunakan ialah ${P} m.`, 'Cari lebar kebun itu, dalam m.', 'Seterusnya, hitung luas kebun itu, dalam m².'), ans: plA(`${w} m`, `${plNum(w * (2 * w + d))} m²`), work: ['Katakan lebar kebun ialah <i>x</i> m.', `Panjang kebun = (2<i>x</i> + ${d}) m`, `2(2<i>x</i> + ${d} + <i>x</i>) = ${P}`, `6<i>x</i> + ${2 * d} = ${P}`, `6<i>x</i> = ${6 * w}`, `<i>x</i> = ${w}`, `Panjang = 2(${w}) + ${d} = ${2 * w + d} m`, `Luas = ${2 * w + d} × ${w} = ${plNum(w * (2 * w + d))} m²`] }; },
  r => { const [a, p, b, q] = r.p([[120, 15, 300, 5], [80, 12, 240, 8], [150, 20, 430, 8], [200, 18, 500, 12]]), t = (b - a) / (p + q); return { q: plJ(`Tangki <i>P</i> mengandungi ${a} liter air dan sedang diisi dengan kadar ${p} liter seminit. Pada masa yang sama, air dikeluarkan daripada tangki <i>Q</i> yang mengandungi ${b} liter air dengan kadar ${q} liter seminit.`, 'Selepas berapa minitkah isi padu air di dalam kedua-dua tangki adalah sama?', 'Hitung isi padu air, dalam liter, di dalam setiap tangki pada masa itu.'), ans: plA(`${t} minit`, `${a + p * t} liter`), work: ['Katakan masa yang diambil ialah <i>t</i> minit.', `${a} + ${p}<i>t</i> = ${b} − ${q}<i>t</i>`, `${p + q}<i>t</i> = ${b - a}`, `<i>t</i> = ${t}`, `Isi padu air = ${a} + ${p}(${t}) = ${a + p * t} liter`, `Semak: ${b} − ${q}(${t}) = ${b - q * t} liter`] }; }
];
const PLK1C = [ // menaakul dan mencipta
  r => { let a, c, X, d, k; do { a = r.i(2, 6); c = r.i(2, 8); X = plNZ(r, -4, 7); d = plNZ(r, -9, 9); k = c * X + d - a * X; } while (a === c || !k); const S = plSol(1, a * X, 0, c * X + d, 'k'); return { q: plJ(`Diberi <i>x</i> = ${plM(X)} ialah penyelesaian bagi persamaan ${a}<i>x</i> + <i>k</i> = ${plE([[c, 'x'], [d, '']])}, dengan keadaan <i>k</i> ialah satu pemalar.<br>Cari nilai <i>k</i>.`), ans: `<i>k</i> = ${plM(k)}`, work: [`Gantikan <i>x</i> = ${plM(X)} ke dalam persamaan.`, `${a}(${plM(X)}) + <i>k</i> = ${c}(${plM(X)}) ${plOp(d)}`, `${plM(a * X)} + <i>k</i> = ${plM(c * X + d)}`, `<i>k</i> = ${plM(k)}`] }; },
  r => { const X = r.p([-5, -4, -3, -2, 2, 3, 4, 5, 6]), a = r.i(2, 4), b = r.i(1, 6), e1 = `${plE([[a, 'x'], [b, '']])} = ${plM(a * X + b)}`, e2 = `${plE([[a + 1, 'x'], [-b, '']])} = ${plE([[1, 'x'], [a * X - b, '']])}`; return { q: plJ(`Tulis dua persamaan linear yang berbeza tetapi mempunyai penyelesaian yang sama, iaitu <i>x</i> = ${plM(X)}. Salah satu daripadanya mesti mempunyai <i>x</i> pada kedua-dua belah persamaan.<br>Tunjukkan semakan bagi setiap persamaan anda.`), ans: `Contoh jawapan:<br>${e1}<br>${e2}`, work: ['Mulakan dengan nilai <i>x</i>, kemudian lakukan operasi yang sama pada kedua-dua belah.', `Semak persamaan pertama: ${a}(${plM(X)}) + ${b} = ${plM(a * X + b)}`, `Semak persamaan kedua: sebelah kiri = ${a + 1}(${plM(X)}) − ${b} = ${plM((a + 1) * X - b)}`, `Sebelah kanan = ${plM(X)}${a * X - b ? ' ' + plOp(a * X - b) : ''} = ${plM((a + 1) * X - b)}`] }; },
  r => { const [a, b, x, B, U] = r.p([[4, 6, 6, 'buah buku nota', 'pembaris'], [3, 5, 8, 'batang pen', 'fail'], [2, 9, 12, 'helai sapu tangan', 'topi']]), c = a * x + b; return { q: plJ(`Cipta satu situasi harian yang boleh diwakili oleh persamaan ${a}<i>x</i> + ${b} = ${c}.<br>Seterusnya, selesaikan persamaan itu dan terangkan maksud jawapan anda.`), ans: `Contoh jawapan:<br>Harga ${a} ${B} yang sama dan sebuah ${U} ialah RM${c}. Harga ${U} itu ialah RM${b}.<br><i>x</i> = ${x}, iaitu harga satu ${B} ialah RM${x}.`.replace('satu buah buku nota', 'sebuah buku nota').replace('satu batang pen', 'sebatang pen').replace('satu helai sapu tangan', 'sehelai sapu tangan').replace('sebuah pembaris', 'sebatang pembaris'), work: [`<i>x</i> mewakili kuantiti yang tidak diketahui, contohnya harga satu barang.`, `${a}<i>x</i> + ${b} = ${c}`, ...plSol(a, b, 0, c, 'x').L] }; }
];
PL.k1a = plSenarai(PLK1A); PL.k1b = plSenarai(PLK1B); PL.k1c = plSenarai(PLK1C);

/* =================== 5.2 · mudah =================== */
const PLBZ = [['350 g', `${fr(1, 4)} kg`, '>', '1/4 kg = 250 g'], ['15 mm', '2 cm', '<', '2 cm = 20 mm'], ['1 jam 10 minit', '80 minit', '<', '1 jam 10 minit = 70 minit'], ['0.6 m', '58 cm', '>', '0.6 m = 60 cm'], ['−2.5', '−2', '<', ''], [fr(3, 4), '0.8', '<', '3/4 = 0.75'], [`−${fr(1, 2)}`, `−${fr(1, 4)}`, '<', ''], ['750 m<i>l</i>', `${fr(3, 5)} <i>l</i>`, '>', '3/5 l = 600 ml'], ['−0.3', '−1', '>', ''], ['1.2 km', '1 050 m', '>', '1.2 km = 1 200 m']];
const plHr = s => s.replace(/(\d)\/(\d)/, (_, a, b) => fr(a, b)).replace('ml', 'm<i>l</i>').replace(/ l /, ' <i>l</i> ');
PL.banding = (r, i) => {
  let a, b; do { a = plNZ(r, -15, 9); b = r.i(-15, 9); } while (a === b || (a > 0 && b > 0)); const [p, q, s, t] = i == null ? r.p(PLBZ) : PLBZ[[0, 5, 4, 2, 1, 7][i % 6]], g = a < b ? '<' : '>';
  return plQ(plJ('Isikan tempat kosong dengan menggunakan “lebih besar daripada” atau “kurang daripada”.', `${plM(a)} ____________ ${plM(b)}`, `${p} ____________ ${q}`), plA(`${plM(a)} ${plTeks[g]} ${plM(b)}`, `${p} ${plTeks[s]} ${q}`), [`${plM(a)} berada di sebelah ${g === '<' ? 'kiri' : 'kanan'} ${plM(b)} pada garis nombor.`, t ? plHr(t) : `${p} berada di sebelah ${s === '<' ? 'kiri' : 'kanan'} ${q} pada garis nombor.`]);
};
PL.perihal = (r, i) => { const v = r.p(['x', 'y', 'p', 'm']), n = plNZ(r, -12, 15), k = i == null ? r.i(0, 1) : i % 2, g = k ? '<' : '>'; return plQ(plJ(`Garis nombor menunjukkan kedudukan ${plI(v)} dan ${plM(n)}.`, `Perihalkan perkaitan antara ${plI(v)} dengan ${plM(n)} dalam bentuk pernyataan.`, 'Bentukkan ketaksamaan algebra bagi perkaitan itu.'), plA(`${plI(v)} ${plTeks[g]} ${plM(n)}.`, `${plI(v)} ${plSym[g]} ${plM(n)}`), [`${plI(v)} berada di sebelah ${k ? 'kiri' : 'kanan'} ${plM(n)} pada garis nombor.`, `Maka, ${plI(v)} ${plSym[g]} ${plM(n)}.`], plXN(v, n, k)); };
const PLREL = ['<', '>', '<=', '>='];
const plTanda = (n, g) => `Simbol “${plSym[g]}”: bulatan ${g[1] ? 'berisi' : 'kosong'} pada ${plM(n)} dan anak panah ke ${g[0] === '>' ? 'kanan' : 'kiri'}.`;
PL.baca = (r, i) => { const v = r.p(['x', 'y', 'p', 'm', 'k']), n = r.i(-8, 12), g = i == null ? r.p(PLREL) : PLREL[(i * 3) % 4]; return plQ(`Garis nombor menunjukkan nilai-nilai bagi ${plI(v)}.<br>Bentukkan ketaksamaan algebra bagi ${plI(v)}.`, `${plI(v)} ${plSym[g]} ${plM(n)}`, [`Bulatan ${g[1] ? 'berisi' : 'kosong'} bermaksud ${plM(n)} ${g[1] ? 'termasuk' : 'tidak termasuk'} dalam nilai-nilai ${plI(v)}.`, `Anak panah ke ${g[0] === '>' ? 'kanan' : 'kiri'} bermaksud nilai ${plI(v)} ${plTeks[g[0]]}${g[1] ? ' atau sama dengan' : ''} ${plM(n)}.`], plGN(plSk(n), [plRy(v, n, g)])); };
PL.lukis = (r, i) => { const v = r.p(['h', 'k', 's', 't', 'm', 'q']), n = r.i(-10, 25), g = i == null ? r.p(PLREL) : PLREL[(i + 1) % 4]; return plQ(`Lukis garis nombor yang mewakili ketaksamaan ${plI(v)} ${plSym[g]} ${plM(n)}.`, `Bulatan ${g[1] ? 'berisi' : 'kosong'} pada ${plM(n)}, anak panah ke ${g[0] === '>' ? 'kanan' : 'kiri'}.`, [`Tandakan beberapa nombor bagi garis nombor, contohnya ${plM(n - 2)} hingga ${plM(n + 2)}.`, plTanda(n, g)], plGN(plSk(n), [], true), plGN(plSk(n), [plRy(v, n, g, 1)]), { kind: 'lukis' }); };
PL.timbang = r => {
  const [a, b, c] = r.p([[1, 1, 5], [1, 2, 7], [1, 3, 8], [2, 1, 9], [2, 2, 8], [1, 4, 9], [1, 1, 8], [2, 3, 9]]), s = plSol(a, b, 0, c, 'x', '<');
  return plQ(plJ('Penimbang dalam gambar rajah tidak seimbang. Jisim setiap blok ialah <i>x</i> kg dan jisim setiap bebola ialah 1 kg.', 'Bentukkan satu ketaksamaan yang mewakili situasi itu.', 'Selesaikan ketaksamaan itu.'), plA(`${plE([[a, 'x'], [b, '']])} &lt; ${c}`, s.ans), [`Sebelah kanan lebih berat, maka (${plE([[a, 'x'], [b, '']])}) kg kurang daripada ${c} kg.`, `${plE([[a, 'x'], [b, '']])} &lt; ${c}`, ...s.L], plTimbang(a, b, 0, c, 1));
};
PL.sifat = r => {
  let a, b, c; do { a = r.i(-9, 4); b = r.i(-6, 9); c = r.i(0, 15); } while (!(a < b && b < c)); const k = r.i(2, 9), t = r.i(0, 1), L = plM(a), M = plM(b), C = plM(c), o = t ? '+' : '−';
  return plQ(plJ('Lengkapkan petak dengan simbol “&lt;” atau “&gt;”.', `Jika ${L} &lt; ${M}, maka ${M} ☐ ${L}.`, `Jika ${L} &lt; ${M} dan ${M} &lt; ${C}, maka ${L} ☐ ${C}.`, `Jika ${L} &lt; ${M}, maka ${L} ${o} ${k} ☐ ${M} ${o} ${k}.`), plA(`${M} &gt; ${L}`, `${L} &lt; ${C}`, `${L} ${o} ${k} &lt; ${M} ${o} ${k}`), ['(a) Jika <i>a</i> &lt; <i>b</i>, maka <i>b</i> &gt; <i>a</i>.', '(b) Jika <i>a</i> &lt; <i>b</i> dan <i>b</i> &lt; <i>c</i>, maka <i>a</i> &lt; <i>c</i>.', `(c) Simbol ketaksamaan tidak berubah apabila kedua-dua belah ${t ? 'ditambah' : 'ditolak'} dengan nombor yang sama.`]);
};
const plKs = (cerita, ans, kerja) => ({ q: plJ(`Bentukkan satu ketaksamaan linear berdasarkan situasi yang berikut.<br>${cerita}`), ans, work: kerja.concat([ans]) });
const PLB2 = [
  r => { const n = r.p([45, 60, 75, 80]); return plKs(`Sebuah mesin boleh membungkus sekurang-kurangnya ${n} paket kerepek dalam seminit. Katakan <i>b</i> ialah bilangan paket kerepek yang dibungkus dalam seminit.`, `<i>b</i> ≥ ${n}`, [`“Sekurang-kurangnya ${n}” bermaksud lebih besar daripada atau sama dengan ${n}.`]); },
  r => { const n = r.p([5, 6, 7]); return plKs(`Kanak-kanak yang berumur kurang daripada ${n} tahun boleh memasuki sebuah zoo secara percuma. Katakan <i>u</i> tahun ialah umur kanak-kanak yang masuk secara percuma.`, `<i>u</i> &lt; ${n}`, [`Umur ${n} tahun tidak termasuk, maka gunakan simbol “&lt;”.`]); },
  r => { const n = r.p([600, 750, 900, 1000]); return plKs(`Sebuah lif boleh membawa muatan maksimum ${plNum(n)} kg. Katakan <i>m</i> kg ialah jumlah jisim penumpang di dalam lif itu.`, `<i>m</i> ≤ ${plNum(n)}`, [`“Maksimum ${plNum(n)}” bermaksud kurang daripada atau sama dengan ${plNum(n)}.`]); },
  r => { const n = r.p([-18, -15, -20]); return plKs(`Makanan laut sejuk beku perlu disimpan pada suhu tidak melebihi ${plM(n)}°C. Katakan <i>t</i>°C ialah suhu penyimpanan makanan laut itu.`, `<i>t</i> ≤ ${plM(n)}`, [`“Tidak melebihi ${plM(n)}” bermaksud kurang daripada atau sama dengan ${plM(n)}.`]); },
  r => { const n = r.p([120, 130, 140]); return plKs(`Pengunjung yang ingin menaiki kereta luncur di sebuah taman tema mestilah mempunyai ketinggian melebihi ${n} cm. Katakan <i>h</i> cm ialah ketinggian pengunjung yang dibenarkan.`, `<i>h</i> &gt; ${n}`, [`“Melebihi ${n}” bermaksud lebih besar daripada ${n}.`]); }
];
PL.bentukK = plSenarai(PLB2);
const PLKM = [
  (r, v) => { const b = plNZ(r, -12, 12), X = plNZ(r, -8, 14), g = r.p(PLREL); return [`${plE([[1, v], [b, '']])} ${plSym[g]} ${plM(X + b)}`, plSol(1, b, 0, X + b, v, g)]; },
  (r, v) => { const a = r.i(2, 9), X = plNZ(r, -8, 9), g = r.p(PLREL); return [`${plE([[a, v]])} ${plSym[g]} ${plM(a * X)}`, plSol(a, 0, 0, a * X, v, g)]; },
  (r, v) => { const a = r.i(2, 7), X = plNZ(r, -6, 9), b = plNZ(r, -12, 12), g = r.p(PLREL); return [`${plE([[a, v], [b, '']])} ${plSym[g]} ${plM(a * X + b)}`, plSol(a, b, 0, a * X + b, v, g)]; },
  (r, v) => { const a = r.i(2, 8), X = plNZ(r, -7, 7), g = r.p(PLREL), s = plSol(-a, 0, 0, -a * X, v, g); return [`${plE([[-a, v]])} ${plSym[g]} ${plM(-a * X)}`, s]; },
  (r, v) => { const a = r.i(2, 6), b = plNZ(r, -9, 9), q = plNZ(r, -4, 9), g = r.p(PLREL), G = plSym[g], x = fr(plI(v), a); return [`${x} ${plOp(b)} ${G} ${plM(q + b)}`, { L: [`${x} ${plOp(b)} ${plOp(-b)} ${G} ${plM(q + b)} ${plOp(-b)}`, `${x} ${G} ${plM(q)}`, `${x} × ${a} ${G} ${plM(q)} × ${a}`, `${plI(v)} ${G} ${plM(a * q)}`], ans: `${plI(v)} ${G} ${plM(a * q)}` }]; }
];
PL.selesaiK = (r, i) => { const [v, w] = plKocok(r, PLV); return plDua('Selesaikan setiap ketaksamaan yang berikut.', PLKM[i == null ? r.i(0, 1) : i % 2](r, v), PLKM[i == null ? r.i(2, 4) : 2 + i % 3](r, w)); };
const plUji = { '<': (a, b) => a < b, '>': (a, b) => a > b, '<=': (a, b) => a <= b, '>=': (a, b) => a >= b };
PL.nilai = r => {
  const a = r.i(2, 5), X = r.i(-3, 6), b = plNZ(r, -8, 8), g = r.p(PLREL), V = plKocok(r, [X - 3, X - 1, X, X + 1, X + 4]), s = plSol(a, b, 0, a * X + b, 'x', g), ok = V.filter(x => plUji[g](x, X)).sort((p, q) => p - q);
  return plQ(`Antara nombor ${plList(V.map(plM))}, yang manakah memuaskan ketaksamaan ${plE([[a, 'x'], [b, '']])} ${plSym[g]} ${plM(a * X + b)}?`, plList(ok.map(plM)), [...s.L, `Nombor yang memuaskan ${s.ans} ialah ${plList(ok.map(plM))}.`]);
};
// gabungkan dua sempadan: lo (rel >) dan hi (rel <)
const plGab = (v, lo, gl, hi, gh) => `${plM(lo)} ${plSym[plFlip[gl]]} ${plI(v)} ${plSym[gh]} ${plM(hi)}`;
PL.serentakM = r => { const v = r.p(['x', 'y', 'p']), lo = r.i(-6, 5), hi = lo + r.i(3, 8), gl = r.p(['>', '>=']), gh = r.p(['<', '<=']), A = [`${plI(v)} ${plSym[gl]} ${plM(lo)}`, `${plI(v)} ${plSym[gh]} ${plM(hi)}`]; if (r.i(0, 1)) A.reverse(); return plQ(`Selesaikan ketaksamaan linear serentak yang berikut.<br>${A[0]} dan ${A[1]}`, plGab(v, lo, gl, hi, gh), ['Lukis kedua-dua ketaksamaan pada satu garis nombor.', 'Penyelesaiannya ialah nilai-nilai sepunya bagi kedua-dua ketaksamaan.', plGab(v, lo, gl, hi, gh)], '', plGN(plJul(lo, hi), [plRy(v, lo, gl, 1), plRy(v, hi, gh, 1)])); };

/* =================== 5.2 · sederhana =================== */
PL.sifatC = r => {
  const [a, b] = r.p([[9, 4], [8, 3], [7, 2], [12, 5], [10, 6], [11, 8], [15, 7]]), c = r.p([['c', 'k'], ['p', 'q'], ['m', 'n']]), f = (n, v) => fr(n, plI(v));
  return plQ(plJ('Lengkapkan setiap petak dengan simbol “&lt;” atau “&gt;”.', `Jika ${a} &gt; ${b} dan ${plI(c[0])} &gt; 0, maka ${a}${plI(c[0])} ☐ ${b}${plI(c[0])} dan ${f(a, c[0])} ☐ ${f(b, c[0])}.`, `Jika ${a} &gt; ${b} dan ${plI(c[1])} &lt; 0, maka ${a}${plI(c[1])} ☐ ${b}${plI(c[1])} dan ${f(a, c[1])} ☐ ${f(b, c[1])}.`, `Jika ${b} &lt; ${a}, maka ${fr(1, b)} ☐ ${fr(1, a)}.`), plA(`${a}${plI(c[0])} &gt; ${b}${plI(c[0])} dan ${f(a, c[0])} &gt; ${f(b, c[0])}`, `${a}${plI(c[1])} &lt; ${b}${plI(c[1])} dan ${f(a, c[1])} &lt; ${f(b, c[1])}`, `${fr(1, b)} &gt; ${fr(1, a)}`), ['(a) Darab atau bahagi dengan nombor positif: simbol tidak berubah.', '(b) Darab atau bahagi dengan nombor negatif: simbol disongsangkan.', '(c) Operasi salingan pada dua nombor positif: simbol disongsangkan.']);
};
const PLSF = [
  k => ['−<i>a</i> ☐ −<i>b</i>', '>', 'Kedua-dua belah didarab dengan −1, maka simbol disongsangkan.'],
  k => [`0 ☐ <i>b</i> − <i>a</i>`, '<', 'Tolak <i>a</i> daripada kedua-dua belah: 0 &lt; <i>b</i> − <i>a</i>.'],
  k => [`${fr(1, '<i>a</i>')} ☐ ${fr(1, '<i>b</i>')}`, '>', 'Operasi salingan pada dua nombor positif, maka simbol disongsangkan.'],
  k => [`<i>a</i> − ${k} ☐ <i>b</i> − ${k}`, '<', `Kedua-dua belah ditolak dengan ${k}, maka simbol tidak berubah.`],
  k => [`−${k}<i>a</i> ☐ −${k}<i>b</i>`, '>', `Kedua-dua belah didarab dengan −${k}, maka simbol disongsangkan.`],
  k => [`${fr('<i>a</i>', k)} ☐ ${fr('<i>b</i>', k)}`, '<', `Kedua-dua belah dibahagi dengan ${k}, maka simbol tidak berubah.`]
];
PL.sifatU = r => { const k = r.i(2, 9), S = plKocok(r, PLSF).slice(0, 4).map(f => f(k)); return plQ(plJ('Diberi <i>a</i> &lt; <i>b</i>, dengan keadaan <i>a</i> dan <i>b</i> ialah nombor positif.<br>Lengkapkan petak dengan simbol “&lt;” atau “&gt;”.', ...S.map(s => s[0])), plA(...S.map(s => s[0].replace('☐', plSym[s[1]]))), S.map((s, i) => `(${'abcd'[i]}) ${s[2]}`)); };
// papan tanda jalan raya (PKJR)
PL.papan = (r, i) => {
  const k = i == null ? r.i(0, 2) : i % 3, N = r.p(['Encik Chong', 'Puan Aminah', 'Encik Ganesan']);
  const [jenis, n, st, v, t, u, apa] = k === 0 ? ['tinggi', r.p([3.5, 4.2, 4.5, 4.8]), 0.1, 'h', '', 'm', `ketinggian lori ${N}, dalam m`] : k === 1 ? ['laju', r.p([30, 60, 70, 90]), 10, 'v', '', '', `kelajuan kereta ${N}, dalam km/j`] : ['berat', r.p([5, 10, 15, 20]), 1, 'w', '', 'tan', `berat lori ${N}, dalam tan`];
  const di = ['di pintu masuk sebuah terowong', 'di sebatang jalan', 'di sebuah jambatan'][k];
  return plQ(plJ(`Gambar rajah menunjukkan papan tanda had ${jenis} ${di}. Katakan ${plI(v)} ialah ${apa}, yang mematuhi had itu.`, `Perihalkan situasi tersebut dalam perkataan.`, 'Wakilkan situasi itu pada garis nombor.', 'Bentukkan ketaksamaan algebra bagi situasi itu.'), plA(`${plI(v)} kurang daripada atau sama dengan ${n}.`, `Bulatan berisi pada ${n}, anak panah ke kiri.`, `${plI(v)} ≤ ${n}`), [`Had ${jenis} ${n}${u ? ' ' + u : ' km/j'} bermaksud nilai ${plI(v)} tidak boleh melebihi ${n}.`, `${n} masih mematuhi had itu, maka gunakan bulatan berisi.`], plPapan(jenis, jenis === 'tinggi' ? n.toFixed(1) : n, u), plGN(plSk(n, st), [plRy(v, n, '<=', 1)]));
};
PL.dwi = r => {
  const v = r.p(['x', 'y', 'k']), lo = r.i(-6, 3), hi = lo + r.i(3, 6), gl = r.p(['>', '>=']), gh = r.p(['<', '<=']), I = []; for (let x = lo; x <= hi; x++) if (plUji[gl](x, lo) && plUji[gh](x, hi)) I.push(plM(x));
  return plQ(plJ(`Garis nombor menunjukkan dua ketaksamaan linear bagi ${plI(v)}.`, 'Tulis kedua-dua ketaksamaan itu.', 'Gabungkan kedua-dua ketaksamaan itu.', `Senaraikan semua integer ${plI(v)} yang memuaskan kedua-dua ketaksamaan itu.`), plA(`${plI(v)} ${plSym[gl]} ${plM(lo)} dan ${plI(v)} ${plSym[gh]} ${plM(hi)}`, plGab(v, lo, gl, hi, gh), I.join(', ')), [plTanda(lo, gl), plTanda(hi, gh), 'Integer yang dicari terletak dalam bahagian sepunya kedua-dua garis.'], plGN(plJul(lo, hi), [plRy(v, lo, gl), plRy(v, hi, gh)]));
};
// pemboleh ubah pada kedua-dua belah, kurungan dan pecahan
const PLKS = [
  (r, v) => { let a, c, X, b, d; do { a = plNZ(r, 1, 8); c = plNZ(r, 1, 8); X = plNZ(r, -6, 8); b = plNZ(r, -20, 20); d = (a - c) * X + b; } while (a === c || !d || Math.abs(d) > 40); const g = r.p(PLREL); return [`${plE([[a, v], [b, '']])} ${plSym[g]} ${plE([[c, v], [d, '']])}`, plSol(a, b, c, d, v, g)]; },
  (r, v) => { let m, b, c, X, k = 0; do { m = r.i(2, 6); b = plNZ(r, -9, 9); c = r.i(1, 8); X = m * b / (c - m); } while (c === m || !Number.isInteger(X) || Math.abs(X) > 20); const g = r.p(PLREL), s = plSol(m, m * b, c, 0, v, g); return [`${m}(${plE([[1, v], [b, '']])}) ${plSym[g]} ${plE([[c, v]])}`, Object.assign(s, { L: ['Kembangkan kurungan.', `${plE([[m, v], [m * b, '']])} ${plSym[g]} ${plE([[c, v]])}`, ...s.L] })]; },
  (r, v) => { const d = r.i(2, 7), b = plNZ(r, -9, 9), c = plNZ(r, -3, 5), g = r.p(PLREL), s = plSol(1, b, 0, c * d, v, g), e = plE([[1, v], [b, '']]); return [`${fr(e, d)} ${plSym[g]} ${plM(c)}`, Object.assign(s, { L: [`Darab kedua-dua belah dengan ${d}.`, `${e} ${plSym[g]} ${plM(c * d)}`, ...s.L] })]; },
  (r, v) => { let m, b, d, X; do { m = r.i(2, 6); b = plNZ(r, 1, 6); d = plNZ(r, -8, 20); X = (d - m * b) / (m - 1); } while (!Number.isInteger(X) || !X); const g = r.p(PLREL), s = plSol(1, d, m, m * b, v, g); return [`${plE([[1, v], [d, '']])} ${plSym[g]} ${m}(${plE([[b, ''], [1, v]])})`, Object.assign(s, { L: ['Kembangkan kurungan.', `${plE([[1, v], [d, '']])} ${plSym[g]} ${plE([[m, v], [m * b, '']])}`, ...s.L] })]; },
  (r, v) => { let a, b, X, d, c; do { a = r.i(2, 5); b = r.i(1, 12); d = r.i(2, 5); X = plNZ(r, -6, 6); c = (b - a * X) / d; } while (!Number.isInteger(c) || plG(a, d) > 1); const g = r.p(PLREL), s = plSol(-a, b, 0, c * d, v, g), e = plE([[b, ''], [-a, v]]); return [`${fr(e, d)} ${plSym[g]} ${plM(c)}`, Object.assign(s, { L: [`Darab kedua-dua belah dengan ${d}.`, `${e} ${plSym[g]} ${plM(c * d)}`, `${e} − ${b} ${plSym[g]} ${plM(c * d)} − ${b}`, ...s.L.slice(1)] })]; }
];
PL.selesaiD = (r, i) => { const [e, s] = PLKS[i == null ? r.i(0, 4) : i % 5](r, r.p(PLV)); return plQ(`Selesaikan ketaksamaan yang berikut.<br>${e}`, s.ans, s.L); };
// satu ketaksamaan dengan penyelesaian v (g) X
function plCari(r, X, g, v) {
  const k = r.i(0, 3);
  if (k === 0) { const a = r.i(2, 6), b = plNZ(r, -12, 12); return [`${plE([[a, v], [b, '']])} ${plSym[g]} ${plM(a * X + b)}`, plSol(a, b, 0, a * X + b, v, g)]; }
  if (k === 1) { let a, c, b, d; do { a = r.i(3, 8); c = r.i(1, a - 1); b = plNZ(r, -12, 12); d = (a - c) * X + b; } while (!d); return [`${plE([[a, v], [b, '']])} ${plSym[g]} ${plE([[c, v], [d, '']])}`, plSol(a, b, c, d, v, g)]; }
  if (k === 2) { const a = r.i(2, 6), b = r.i(1, 15), h = plFlip[g], s = plSol(-a, b, 0, b - a * X, v, h), e = plE([[b, ''], [-a, v]]); return [`${e} ${plSym[h]} ${plM(b - a * X)}`, Object.assign(s, { L: [`${e} − ${b} ${plSym[h]} ${plM(b - a * X)} − ${b}`, ...s.L.slice(1)] })]; }
  let d, b; do { d = r.i(2, 5); b = plNZ(r, -9, 9); } while ((X + b) % d); const e = plE([[1, v], [b, '']]), s = plSol(1, b, 0, X + b, v, g); return [`${fr(e, d)} ${plSym[g]} ${plM((X + b) / d)}`, Object.assign(s, { L: [`${e} ${plSym[g]} ${plM(X + b)}`, ...s.L] })];
}
function plSer(r, sama) {
  const v = r.p(['x', 'y', 'n', 'p']); let lo, hi, gl, gh;
  if (sama) { const s = r.p(['>', '<']); lo = plNZ(r, -5, 5); hi = lo + r.i(2, 6); if (!hi) hi = lo + 7; gl = s + r.p(['', '=']); gh = s + r.p(['', '=']); }
  else { lo = r.i(-6, 4); hi = lo + r.i(3, 8); gl = r.p(['>', '>=']); gh = r.p(['<', '<=']); }
  const A = plCari(r, lo, gl, v), B = plCari(r, hi, gh, v), ans = sama ? (gl[0] === '>' ? B[1].ans : A[1].ans) : plGab(v, lo, gl, hi, gh), P = r.i(0, 1) ? [A, B] : [B, A];
  return { v, lo, hi, gl, gh, P, ans, W: ['(1) ' + P[0][1].L[0], ...P[0][1].L.slice(1), '(2) ' + P[1][1].L[0], ...P[1][1].L.slice(1), `Nilai-nilai sepunya: ${ans}`], fig: plGN(plJul(lo, hi), [plRy(v, lo, gl, 1), plRy(v, hi, gh, 1)]) };
}
PL.serentak = (r, i) => { const o = plSer(r, i == null ? r.i(0, 2) === 0 : i % 3 === 1); return plQ(`Selesaikan ketaksamaan linear serentak yang berikut.<br>${o.P[0][0]} dan ${o.P[1][0]}`, o.ans, o.W, '', o.fig); };
PL.silapK = (r, i) => {
  const k = i == null ? r.i(0, 2) : i % 3, N = r.p(PLNAMA), g = r.p(PLREL), X = r.i(2, 7), a = r.i(2, 6), b = r.i(1, 12);
  // k0: lupa songsangkan simbol; k1: songsangkan simbol sedangkan pembahagi positif; k2: betul
  const p = k === 1 ? a : -a, Y = k === 1 ? -X : X * r.p([1, -1]), s = plSol(p, b, 0, p * Y + b, 'x', g), T = k === 2 ? s.ans : `<i>x</i> ${plSym[plFlip[s.rel]]} ${plM(Y)}`, e = p < 0 ? plE([[b, ''], [p, 'x']]) : plE([[p, 'x'], [b, '']]);
  const L = [`${e} − ${b} ${plSym[g]} ${plM(p * Y + b)} − ${b}`, ...s.L.slice(1)];
  return plQ(plJ(`Jadual menunjukkan jalan kerja ${N} semasa menyelesaikan ketaksamaan ${plN(`${e} ${plSym[g]} ${plM(p * Y + b)}`)}.<br>Adakah penyelesaian ${N} betul? Berikan sebab untuk jawapan anda.`), k === 2 ? `Betul. Simbol ketaksamaan perlu disongsangkan kerana kedua-dua belah dibahagi dengan nombor negatif, ${plM(p)}.` : k === 0 ? `Tidak betul. Simbol ketaksamaan sepatutnya disongsangkan kerana kedua-dua belah dibahagi dengan nombor negatif, ${plM(p)}.<br>Jawapan yang betul ialah ${s.ans}.` : `Tidak betul. Simbol ketaksamaan tidak berubah kerana kedua-dua belah dibahagi dengan nombor positif, ${p}.<br>Jawapan yang betul ialah ${s.ans}.`, L, plTbl(['Langkah', 'Jalan kerja'], [[1, `${plE([[p, 'x']])} ${plSym[g]} ${plM(p * Y)}`], [2, T]]));
};
const plTk = (e, ket, contoh, kerja) => ({ q: plJ(`Tulis satu situasi berdasarkan ketaksamaan linear yang berikut.<br>${e}, dengan keadaan ${ket}.`), ans: 'Contoh jawapan:<br>' + contoh, work: kerja });
const PLT2 = [
  r => { const n = r.p([18, 16, 21]); return plTk(`<i>u</i> ≥ ${n}`, '<i>u</i> ialah umur, dalam tahun, peserta sebuah acara larian', `Peserta acara larian itu mestilah berumur sekurang-kurangnya ${n} tahun.`, [`“≥ ${n}” bermaksud ${n} atau lebih, iaitu sekurang-kurangnya ${n}.`]); },
  r => { const n = r.p([200, 250, 180]), N = r.p(['Puan Kamala', 'Encik Lim', 'Puan Salmah']); return plTk(`<i>x</i> &lt; ${n}`, `<i>x</i> ialah bil elektrik bulanan ${N}, dalam RM`, `Bil elektrik ${N} dalam sebulan adalah kurang daripada RM${n}.`, [`“&lt; ${n}” bermaksud kurang daripada ${n} dan ${n} tidak termasuk.`]); },
  r => { const n = r.p([40, 44, 30]); return plTk(`<i>p</i> ≤ ${n}`, '<i>p</i> ialah bilangan penumpang sebuah bas', `Sebuah bas boleh membawa tidak lebih daripada ${n} orang penumpang.`, [`“≤ ${n}” bermaksud ${n} atau kurang, iaitu tidak lebih daripada ${n}.`]); },
  r => { const [a, n] = r.p([[5, 60], [8, 100], [6, 90], [12, 150]]), N = r.p(['Haziq', 'Mei Ling', 'Arvind']); return plTk(`${a}<i>n</i> ≤ ${n}`, `<i>n</i> ialah bilangan buku yang dibeli oleh ${N}`, `${N} membeli <i>n</i> buah buku yang berharga RM${a} sebuah. Jumlah bayarannya tidak melebihi RM${n}.`, [`${a}<i>n</i> ialah harga <i>n</i> buah buku yang berharga RM${a} sebuah.`, `“≤ ${n}” bermaksud tidak melebihi RM${n}.`]); }
];
PL.tulisK = plSenarai(PLT2);
const PLB3 = [
  r => { const n = r.p([3600, 2400, 4800, 1800]), N = r.p(['Puan Halimah', 'Encik Muthu', 'Mei Yee']); return plKs(`${N} ingin menyimpan RM<i>y</i> setiap bulan supaya jumlah simpanannya sekurang-kurangnya RM${plNum(n)} selepas setahun.`, `12<i>y</i> ≥ ${plNum(n)}`, ['Setahun = 12 bulan, maka jumlah simpanan = 12<i>y</i>.']); },
  r => { const [k, n] = r.p([[6, 25], [5, 40], [4, 35], [8, 20]]); return plKs(`Sekeping papan dengan panjang <i>y</i> cm dipotong kepada ${k} bahagian yang sama panjang. Panjang setiap bahagian mestilah melebihi ${n} cm.`, `${fr('<i>y</i>', k)} &gt; ${n}`, [`Panjang setiap bahagian = ${fr('<i>y</i>', k)} cm`]); },
  r => { const [k, n] = r.p([[22, 900], [25, 1200], [18, 700], [28, 1000]]); return plKs(`Persatuan Matematik menempah <i>x</i> helai baju-T yang berharga RM${k} sehelai. Jumlah bayaran tidak boleh melebihi RM${plNum(n)}.`, `${k}<i>x</i> ≤ ${plNum(n)}`, [`Jumlah bayaran = RM${k} × <i>x</i>`]); },
  r => { const [k, p, n] = r.p([[50, 300, 1000], [40, 250, 900], [25, 400, 1500], [50, 450, 2000]]); return plKs(`Sebuah lori sudah membawa ${p} kg pasir. Pekerja ingin memuatkan <i>n</i> beg simen dengan jisim ${k} kg sebeg ke dalam lori itu. Muatan maksimum lori ialah ${plNum(n)} kg.`, `${k}<i>n</i> + ${p} ≤ ${plNum(n)}`, [`Jisim simen = ${k}<i>n</i> kg`, 'Jumlah jisim simen dan pasir tidak boleh melebihi muatan maksimum.']); }
];
PL.bentukD = plSenarai(PLB3);
const plMaks = (x, ada) => ada ? Math.floor(plBul(x)) : Math.ceil(plBul(x)) - 1, plMin = (x, ada) => ada ? Math.ceil(plBul(x)) : Math.floor(plBul(x)) + 1;
const PLS2 = [
  r => { const [d, J] = r.p([[3, 25], [5, 29], [2, 30], [6, 34]]), x = (J - d) / 2, m = plMaks(x), s = plSol(2, d, 0, J, 'x', '<'), N = r.p(['Jia Wen', 'Alia', 'Danish']); return { q: plJ(`Umur ${N} sekarang ialah ${d} tahun lebih muda daripada kakaknya. Jumlah umur mereka adalah kurang daripada ${J} tahun.<br>Cari umur maksimum ${N}.`), ans: `${m} tahun`, work: [`Katakan umur ${N} ialah <i>x</i> tahun dan umur kakaknya ialah (<i>x</i> + ${d}) tahun.`, `<i>x</i> + <i>x</i> + ${d} &lt; ${J}`, `2<i>x</i> + ${d} &lt; ${J}`, ...s.L, `Maka, umur maksimum ${N} ialah ${m} tahun.`] }; },
  r => { const [w, a, b] = r.p([[30, 4, 6], [40, 5, 8], [25, 3, 7], [50, 6, 9]]), m = plMaks((w - a) / b, 1), s = plSol(b, a, 0, w, 'x', '<='), N = r.p(['Amir', 'Shanti', 'Kok Wai']); return { q: plJ(`${N} mempunyai RM${w}. Dia membeli segelas air tebu yang berharga RM${a} dan beberapa biji burger yang berharga RM${b} sebiji.<br>Berapakah bilangan maksimum burger yang boleh dibeli oleh ${N}?`), ans: `${m} biji`, work: ['Katakan bilangan burger ialah <i>x</i>.', `${b}<i>x</i> + ${a} ≤ ${w}`, ...s.L, ...(Number.isInteger(s.X) ? [] : ['Bilangan burger mestilah nombor bulat.']), `Maka, bilangan maksimum burger ialah ${m} biji.`] }; },
  r => { const [a, b, J] = r.p([[60, 15, 250], [45, 20, 200], [80, 25, 300], [30, 12, 180]]), m = plMin((J - a) / b, 1), s = plSol(b, a, 0, J, 'x', '>='), N = r.p(['Farhana', 'Wei Jie', 'Kavitha']); return { q: plJ(`${N} sudah mempunyai simpanan sebanyak RM${a}. Dia bercadang untuk menyimpan RM${b} setiap minggu bagi membeli sebuah basikal terpakai yang berharga RM${J}.<br>Berapakah bilangan minggu minimum yang diperlukan supaya simpanannya mencukupi?`), ans: `${m} minggu`, work: ['Katakan bilangan minggu ialah <i>x</i>.', `${b}<i>x</i> + ${a} ≥ ${J}`, ...s.L, ...(Number.isInteger(s.X) ? [] : ['Bilangan minggu mestilah nombor bulat.']), `Maka, bilangan minggu minimum ialah ${m}.`] }; },
  r => { const [M, k, j] = r.p([[600, 40, 65], [750, 60, 70], [500, 30, 60], [900, 90, 75]]), m = plMaks((M - k) / j, 1), s = plSol(j, k, 0, M, 'x', '<='); return { q: plJ(`Sebuah lif boleh membawa muatan maksimum ${M} kg. Sebuah troli berjisim ${k} kg sudah berada di dalam lif itu. Purata jisim bagi seorang penumpang ialah ${j} kg.<br>Berapakah bilangan maksimum penumpang yang boleh menaiki lif itu bersama-sama troli tersebut?`), ans: `${m} orang`, work: ['Katakan bilangan penumpang ialah <i>x</i>.', `${j}<i>x</i> + ${k} ≤ ${M}`, ...s.L, ...(Number.isInteger(s.X) ? [] : ['Bilangan penumpang mestilah nombor bulat.']), `Maka, bilangan maksimum penumpang ialah ${m} orang.`] }; }
];
PL.situasi2 = plSenarai(PLS2);

/* =================== 5.2 · sukar =================== */
const PLK2A = [ // kewangan dan perniagaan
  r => { const [c, s, T, P, N] = r.p([[0.6, 1.8, 36, 120, 'air balang'], [0.9, 2.5, 40, 200, 'jus tembikai'], [1.5, 4, 50, 250, 'teh ais boba'], [0.8, 2.4, 45, 150, 'air sirap selasih']]), u = plBul(s - c), x = (P + T) / u, m = plMin(x, 1), sen = c < 1 ? `${Math.round(c * 100)} sen` : plRM(c), w = plSol(u, -T, 0, P, 'x', '>='); return { q: plJ(`Kelab Keusahawanan menjual ${N} pada Hari Kantin. Kelab itu membelanjakan RM${T} untuk membeli peralatan. Kos bahan bagi secawan minuman ialah ${sen} dan harga jualnya ialah ${plRM(s)} secawan.<br>Berapakah bilangan cawan minimum yang perlu dijual supaya kelab itu memperoleh keuntungan sekurang-kurangnya RM${P}?`), ans: `${m} cawan`, work: ['Katakan bilangan cawan yang dijual ialah <i>x</i>.', 'Keuntungan = hasil jualan − perbelanjaan', `${s}<i>x</i> − (${c}<i>x</i> + ${T}) ≥ ${P}`, `${u}<i>x</i> − ${T} ≥ ${P}`, `${u}<i>x</i> ≥ ${P + T}`, Number.isInteger(plBul(x)) ? `<i>x</i> ≥ ${m}` : `<i>x</i> ≥ ${plBul(x)}`, ...(Number.isInteger(plBul(x)) ? [] : ['Bilangan cawan mestilah nombor bulat.']), `Semak: apabila <i>x</i> = ${m}, keuntungan = ${plRM(u * m - T)}`] }; },
  r => { const [a, b, t] = r.p([[120, 90, 150], [100, 75, 90], [150, 110, 200], [80, 60, 70]]), x = t / (a - b), m = plMin(x); return { q: plJ('Jadual menunjukkan kadar sewa dua buah dewan untuk majlis hari jadi. Bayaran pembersihan bagi Dewan Mawar dikenakan sekali sahaja.<br>Hitung bilangan jam minimum supaya sewa Dewan Mawar lebih murah daripada sewa Dewan Melati. Bayaran dikenakan mengikut jam penuh.'), ans: `${m} jam`, work: ['Katakan tempoh sewaan ialah <i>x</i> jam.', `${b}<i>x</i> + ${t} &lt; ${a}<i>x</i>`, `${t} &lt; ${a - b}<i>x</i>`, `<i>x</i> &gt; ${plPec(t, a - b)}`, `Maka, bilangan jam minimum ialah ${m}.`, `Semak: ${b}(${m}) + ${t} = ${b * m + t} dan ${a}(${m}) = ${a * m}`], fig: plTbl(['Dewan', 'Sewa sejam', 'Bayaran pembersihan'], [['Melati', `RM${a}`, 'Tiada'], ['Mawar', `RM${b}`, `RM${t}`]]) }; },
  r => { const [c, s, R, B, P, N] = r.p([[4, 7, 45, 320, 150, 'kuih bahulu'], [5, 9, 80, 450, 200, 'biskut raya'], [8, 14, 90, 600, 240, 'kek batik'], [3, 5, 40, 360, 120, 'kerepek pisang']]), hi = B / c, lo = (P + R) / (s - c); return { q: plJ(`Puan Zaiton menjual ${N} di pasar tani. Kos bahan bagi sebekas ${N} ialah RM${c} dan harga jualnya ialah RM${s}. Sewa tapak ialah RM${R}. Puan Zaiton mahu jumlah kos bahan tidak melebihi RM${B} dan keuntungan sekurang-kurangnya RM${P}.<br>Cari julat bilangan bekas ${N} yang perlu dibuat dan dijual.`), ans: `${lo} ≤ <i>x</i> ≤ ${hi}, iaitu ${lo} hingga ${hi} bekas`, work: [`Katakan bilangan bekas ialah <i>x</i>.`, `Kos bahan: ${c}<i>x</i> ≤ ${B}, maka <i>x</i> ≤ ${hi}`, `Keuntungan: ${s}<i>x</i> − ${c}<i>x</i> − ${R} ≥ ${P}`, `${s - c}<i>x</i> ≥ ${P + R}, maka <i>x</i> ≥ ${lo}`, `Nilai-nilai sepunya: ${lo} ≤ <i>x</i> ≤ ${hi}`] }; },
  r => { const [a, k, b, W] = r.p([[5, 3, 1.2, 23], [6, 2, 1.5, 24], [4, 1, 1.25, 19], [8, 4, 1.6, 40]]), x = plBul((W - a) / b + k); return { q: plJ(`Tambang sebuah teksi ialah RM${a} bagi ${k === 1 ? '1 km' : k + ' km'} pertama dan ${plRM(b)} bagi setiap km yang berikutnya. ${r.p(['Mei Xin', 'Hakim', 'Priya'])} mempunyai RM${W} untuk membayar tambang.<br>Cari jarak maksimum, dalam km, yang boleh dilalui dengan wang itu.`), ans: `${x} km`, work: [`Katakan jarak perjalanan ialah <i>x</i> km, dengan keadaan <i>x</i> &gt; ${k}.`, `${a} + ${b}(<i>x</i> − ${k}) ≤ ${W}`, `${b}(<i>x</i> − ${k}) ≤ ${W - a}`, `<i>x</i> − ${k} ≤ ${plBul((W - a) / b)}`, `<i>x</i> ≤ ${x}`] }; }
];
const PLK2B = [ // sukan, sekolah, alam sekitar dan ukuran
  r => { const [M, a, b, c] = r.p([[75, 72, 68, 81], [80, 76, 85, 74], [70, 58, 73, 66], [65, 61, 54, 70]]), J = a + b + c, m = 4 * M - J; return { q: plJ(`${r.p(['Hafiz', 'Xin Yi', 'Devi'])} memperoleh ${a}, ${b} dan ${c} markah dalam tiga ujian Matematik. Dia ingin memperoleh purata markah sekurang-kurangnya ${M} bagi empat ujian.<br>Berapakah markah minimum yang perlu diperoleh dalam ujian keempat?`), ans: `${m} markah`, work: ['Katakan markah ujian keempat ialah <i>x</i>.', `${fr(`${a} + ${b} + ${c} + <i>x</i>`, 4)} ≥ ${M}`, `${J} + <i>x</i> ≥ ${4 * M}`, `<i>x</i> ≥ ${m}`] }; },
  r => { const [S, a, n] = r.p([[40, 22, 8], [45, 24, 9], [38, 20, 7], [50, 31, 8]]), x = (S - a - n) / 2, m = plMin(x, 1); return { q: plJ(`Dalam satu liga hoki, 3 mata diberikan bagi setiap kemenangan dan 1 mata bagi setiap keputusan seri. Sebuah pasukan telah mengumpul ${a} mata dan masih mempunyai ${n} perlawanan. Pasukan itu perlu mengumpul sekurang-kurangnya ${S} mata untuk layak ke separuh akhir.<br>Jika pasukan itu tidak tewas dalam semua perlawanan yang tinggal, berapakah bilangan kemenangan minimum yang diperlukan?`), ans: `${m} kemenangan`, work: ['Katakan bilangan kemenangan ialah <i>x</i>.', `Bilangan keputusan seri = ${n} − <i>x</i>`, `${a} + 3<i>x</i> + (${n} − <i>x</i>) ≥ ${S}`, `2<i>x</i> + ${a + n} ≥ ${S}`, `2<i>x</i> ≥ ${S - a - n}`, `<i>x</i> ≥ ${plBul(x)}`, `Maka, bilangan kemenangan minimum ialah ${m}.`] }; },
  r => { const [d, P, L] = r.p([[4, 40, 9], [3, 50, 10], [5, 54, 14], [6, 44, 11]]), hi = (P / 2 - d) / 2, lo = L - d, I = []; for (let x = lo + 1; x <= hi; x++) I.push(x); return { q: plJ(`Gambar rajah menunjukkan sebuah segi empat tepat. Perimeter segi empat tepat itu tidak melebihi ${P} cm dan panjangnya melebihi ${L} cm.`, 'Bentukkan dua ketaksamaan linear dalam sebutan <i>x</i>.', 'Senaraikan semua nilai <i>x</i> yang mungkin jika <i>x</i> ialah integer.'), ans: plA(`2(<i>x</i> + <i>x</i> + ${d}) ≤ ${P} dan <i>x</i> + ${d} &gt; ${L}`, I.join(', ')), work: [`Perimeter: 2(2<i>x</i> + ${d}) ≤ ${P}`, `4<i>x</i> + ${2 * d} ≤ ${P}`, `4<i>x</i> ≤ ${P - 2 * d}, maka <i>x</i> ≤ ${hi}`, `Panjang: <i>x</i> + ${d} &gt; ${L}, maka <i>x</i> &gt; ${lo}`, `Nilai-nilai sepunya: ${lo} &lt; <i>x</i> ≤ ${hi}`], fig: plSegi(`(<i>x</i> + ${d}) cm`, '<i>x</i> cm') }; },
  r => { const v = r.p([118, 126, 135, 142, 157]); return { q: plJ(`Jadual menunjukkan status kualiti udara berdasarkan bacaan Indeks Pencemaran Udara (IPU), <i>x</i>. Bacaan IPU ialah nombor bulat.`, 'Tulis julat nilai <i>x</i> bagi status Sederhana sebagai satu ketaksamaan.', `Pada suatu hari, bacaan IPU di Klang ialah ${v}. Berapakah penurunan minimum bacaan IPU supaya statusnya berubah kepada Sederhana?`), ans: plA('51 ≤ <i>x</i> ≤ 100', `${v - 100}`), work: ['Status Sederhana: <i>x</i> ≥ 51 dan <i>x</i> ≤ 100, maka 51 ≤ <i>x</i> ≤ 100.', 'Katakan penurunan bacaan IPU ialah <i>y</i>.', `${v} − <i>y</i> ≤ 100`, `−<i>y</i> ≤ ${plM(100 - v)}`, `<i>y</i> ≥ ${v - 100}`], fig: plTbl(['Bacaan IPU', 'Status'], [['0 hingga 50', 'Baik'], ['51 hingga 100', 'Sederhana'], ['101 hingga 200', 'Tidak sihat']]) }; }
];
const PLK2C = [ // menaakul dan mencipta
  r => { let o, I; do { o = plSer(r, false); I = []; for (let x = o.lo; x <= o.hi; x++) if (plUji[o.gl](x, o.lo) && plUji[o.gh](x, o.hi)) I.push(x); } while (I.length < 3); const a = I[I.length - 1], b = I[0]; return { q: plJ(`Diberi ${plI(o.v)} ialah integer yang memuaskan kedua-dua ketaksamaan ${o.P[0][0]} dan ${o.P[1][0]}.`, `Cari julat nilai ${plI(o.v)}.`, `Seterusnya, cari beza antara nilai terbesar dengan nilai terkecil bagi ${plI(o.v)}.`), ans: plA(o.ans, `${a - b}`), work: [...o.W, `Integer: ${I.map(plM).join(', ')}`, `Beza = ${plM(a)} − ${b < 0 ? `(${plM(b)})` : b} = ${a - b}`], figAns: o.fig }; },
  r => { const a = r.i(2, 5), X = r.p([-6, -5, -4, -3, 2, 3, 4, 5]), g = r.p(['<', '>', '<=', '>=']), b = r.i(1, 9), h = plFlip[g]; return { q: plJ(`Tulis satu ketaksamaan linear yang mempunyai penyelesaian <i>x</i> ${plSym[g]} ${plM(X)}. Simbol ketaksamaan itu mesti disongsangkan semasa anda menyelesaikannya.<br>Tunjukkan jalan kerja anda.`), ans: `Contoh jawapan:<br>${plE([[b, ''], [-a, 'x']])} ${plSym[h]} ${plM(b - a * X)}`, work: ['Pekali <i>x</i> mestilah nombor negatif supaya simbol disongsangkan.', `${plE([[b, ''], [-a, 'x']])} ${plSym[h]} ${plM(b - a * X)}`, ...plSol(-a, b, 0, b - a * X, 'x', h).L.slice(1)] }; },
  r => { const N = r.p(PLNAMA), [a, b] = r.p([[-2, 5], [-3, 4], [-4, 2], [-5, 6]]); return { q: plJ(`${N} berkata, “Jika <i>a</i> &lt; <i>b</i>, maka ${fr(1, '<i>a</i>')} &gt; ${fr(1, '<i>b</i>')} bagi semua nilai <i>a</i> dan <i>b</i> yang bukan sifar.”`, `Semak pernyataan ${N} dengan menggunakan <i>a</i> = 2 dan <i>b</i> = ${b + 3}.`, `Semak sekali lagi dengan menggunakan <i>a</i> = ${plM(a)} dan <i>b</i> = ${b}.`, `Adakah ${N} betul? Berikan sebab untuk jawapan anda.`), ans: plA(`${fr(1, 2)} &gt; ${fr(1, b + 3)}, maka pernyataan itu benar bagi nilai ini.`, `−${fr(1, -a)} &lt; ${fr(1, b)}, maka pernyataan itu tidak benar bagi nilai ini.`, `Tidak betul. Pernyataan itu hanya benar jika <i>a</i> dan <i>b</i> kedua-duanya positif atau kedua-duanya negatif.`), work: [`2 &lt; ${b + 3} dan ${fr(1, 2)} &gt; ${fr(1, b + 3)}`, `${plM(a)} &lt; ${b}, tetapi −${fr(1, -a)} ialah nombor negatif dan ${fr(1, b)} ialah nombor positif.`, `Maka, −${fr(1, -a)} &lt; ${fr(1, b)}.`] }; },
  r => { const a = r.i(2, 6), X = r.i(2, 8), k = r.i(1, 12), g = r.p(PLREL), J = a * X + k; return { q: plJ(`Diberi penyelesaian bagi ketaksamaan ${a}<i>x</i> + <i>k</i> ${plSym[g]} ${J} ialah <i>x</i> ${plSym[g]} ${X}, dengan keadaan <i>k</i> ialah satu pemalar.<br>Cari nilai <i>k</i>.`), ans: `<i>k</i> = ${k}`, work: [`${a}<i>x</i> ${plSym[g]} ${J} − <i>k</i>`, `<i>x</i> ${plSym[g]} ${fr(`${J} − <i>k</i>`, a)}`, `${fr(`${J} − <i>k</i>`, a)} = ${X}`, `${J} − <i>k</i> = ${a * X}`, `<i>k</i> = ${k}`] }; }
];
PL.k2a = plSenarai(PLK2A); PL.k2b = plSenarai(PLK2B); PL.k2c = plSenarai(PLK2C);

/* =================== GEN / WG / WSPLAN =================== */
const plGen = (...k) => k.map(n => () => PL[n](plRG));
const GEN = {
  '5.1': { m: plGen('kenal', 'pilih', 'siapa', 'bentukP', 'bentukS', 'tulisP', 'neraca', 'bar', 'selesai', 'kurung', 'semak'), s: plGen('cuba', 'balik', 'dua', 'pecah', 'silap', 'susun', 'piramid', 'kod', 'tulisS', 'situasi1'), k: plGen('k1a', 'k1b', 'k1c') },
  '5.2': { m: plGen('banding', 'perihal', 'baca', 'lukis', 'timbang', 'sifat', 'bentukK', 'selesaiK', 'nilai', 'serentakM'), s: plGen('sifatC', 'sifatU', 'papan', 'dwi', 'selesaiD', 'serentak', 'silapK', 'tulisK', 'bentukD', 'situasi2'), k: plGen('k2a', 'k2b', 'k2c') }
};
const WG = {};
Object.keys(PL).forEach(n => { WG[n] = i => PL[n](plRW, i); });
const WSPLAN = {
  '5.1': [['m', 'kenal', 3], ['m', 'pilih', 2], ['m', 'siapa', 2], ['m', 'bentukP', 3], ['m', 'bentukS', 5], ['m', 'tulisP', 2], ['m', 'neraca', 3], ['m', 'bar', 2], ['m', 'selesai', 5], ['m', 'kurung', 2], ['m', 'semak', 2],
    ['s', 'cuba', 2], ['s', 'balik', 2], ['s', 'dua', 3], ['s', 'pecah', 5], ['s', 'silap', 4], ['s', 'susun', 2], ['s', 'piramid', 2], ['s', 'kod', 2], ['s', 'tulisS', 3], ['s', 'situasi1', 5], ['k', 'k1a', 5], ['k', 'k1b', 4], ['k', 'k1c', 3]],
  '5.2': [['m', 'banding', 4], ['m', 'perihal', 2], ['m', 'baca', 3], ['m', 'lukis', 4], ['m', 'timbang', 2], ['m', 'sifat', 3], ['m', 'bentukK', 5], ['m', 'selesaiK', 5], ['m', 'nilai', 2], ['m', 'serentakM', 2],
    ['s', 'sifatC', 2], ['s', 'sifatU', 2], ['s', 'papan', 3], ['s', 'dwi', 2], ['s', 'selesaiD', 5], ['s', 'serentak', 4], ['s', 'silapK', 3], ['s', 'tulisK', 3], ['s', 'bentukD', 4], ['s', 'situasi2', 4], ['k', 'k2a', 4], ['k', 'k2b', 4], ['k', 'k2c', 4]]
};

/* =================== GAMES =================== */
// pilihan salah = kesilapan lazim; tambahan dijana hanya jika kurang daripada tiga
function plMcq(q, ans, wrongs, lebih, fig) {
  const A = String(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(wrongs.map(String))) { if (seen.has(c) || /NaN|undefined/.test(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const c = String(lebih(k)); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([A, ...w]); return { type: 'mcq', q, fig: fig || '', opts, c: opts.indexOf(A) };
}
const plPil = (X, W, f) => [f(X), W.filter(v => Number.isInteger(plBul(v)) && v !== X).map(f), k => f(X + (k % 2 ? (k + 1) / 2 : -k / 2))];
const CQGEN = {
  persamaan: L => {
    const f = v => `<i>x</i> = ${plM(v)}`;
    if (L === 0) { const X = ri(2, 12), a = ri(2, 9), t = ri(0, 2), [e, W] = t === 0 ? [`<i>x</i> + ${a} = ${X + a}`, [X + 2 * a, X + a, a]] : t === 1 ? [`<i>x</i> − ${a} = ${plM(X - a)}`, [X - 2 * a, X - a, a]] : [`${a}<i>x</i> = ${a * X}`, [a * X - a, a * X, a * X + a]], [A, B, C] = plPil(X, W, f); return plMcq(`Selesaikan ${e}.`, A, B, C); }
    if (L === 1) { const X = nz(-5, 9), a = ri(2, 6), b = nz(-9, 9), c = a * X + b, [A, B, C] = plPil(X, [(c + b) / a, c - b, a * X - a, -X], f); return plMcq(`Selesaikan ${plE([[a, 'x'], [b, '']])} = ${plM(c)}.`, A, B, C); }
    if (ri(0, 1)) { const X = nz(-5, 8), m = ri(2, 5), b = nz(-6, 6), c = m * (X + b), [A, B, C] = plPil(X, [(c - b) / m, X + 2 * b, c - b, -X], f); return plMcq(`Selesaikan ${m}(${plE([[1, 'x'], [b, '']])}) = ${plM(c)}.`, A, B, C); }
    let a, c, X, b, d; do { a = ri(3, 8); c = ri(2, 7); X = nz(-6, 8); b = nz(-9, 9); d = (a - c) * X + b; } while (a === c || !d); const [A, B, C] = plPil(X, [(d - b) / (a + c), (d + b) / (a - c), d - b, -X], f); return plMcq(`Selesaikan ${plE([[a, 'x'], [b, '']])} = ${plE([[c, 'x'], [d, '']])}.`, A, B, C);
  },
  simbol: L => {
    const S = ['<', '>', '<=', '>='];
    if (L === 0) { const n = ri(5, 90), [t, g] = pick([[`tidak melebihi ${n}`, '<='], [`sekurang-kurangnya ${n}`, '>='], [`kurang daripada ${n}`, '<'], [`lebih besar daripada ${n}`, '>'], [`maksimum ${n}`, '<='], [`minimum ${n}`, '>='], [`melebihi ${n}`, '>']]); return plMcq(`Nilai <i>x</i> ${/imum/.test(t) ? 'ialah ' : ''}${t}. Ketaksamaannya ialah`, `<i>x</i> ${plSym[g]} ${n}`, S.map(s => `<i>x</i> ${plSym[s]} ${n}`)); }
    if (L === 1) { const n = ri(-7, 9), g = pick(S); return plMcq('Garis nombor ini mewakili', `<i>x</i> ${plSym[g]} ${plM(n)}`, S.map(s => `<i>x</i> ${plSym[s]} ${plM(n)}`), null, plGN(plSk(n), [plRy('x', n, g)])); }
    const k = ri(2, 6), B = [`−${k}<i>a</i> &gt; −${k}<i>b</i>`, `−<i>a</i> &gt; −<i>b</i>`, `<i>a</i> − ${k} &lt; <i>b</i> − ${k}`, `<i>b</i> &gt; <i>a</i>`, `0 &lt; <i>b</i> − <i>a</i>`, `${k}<i>a</i> &lt; ${k}<i>b</i>`], T = [`−${k}<i>a</i> &lt; −${k}<i>b</i>`, `−<i>a</i> &lt; −<i>b</i>`, `<i>a</i> − ${k} &gt; <i>b</i> − ${k}`, `<i>a</i> + ${k} &gt; <i>b</i> + ${k}`, `<i>b</i> − <i>a</i> &lt; 0`, `${k}<i>a</i> &gt; ${k}<i>b</i>`];
    return plMcq('Jika <i>a</i> &lt; <i>b</i>, yang manakah benar?', pick(B), T);
  },
  ketaksamaan: L => {
    const g = pick(['<', '>', '<=', '>=']), f = (s, n) => `<i>x</i> ${plSym[s]} ${plM(n)}`;
    if (L === 0) { const X = ri(2, 9), a = ri(2, 6), t = ri(0, 1), W = t ? X + 2 * a : a * X - a; return plMcq(`Selesaikan ${t ? `<i>x</i> + ${a}` : a + '<i>x</i>'} ${plSym[g]} ${t ? X + a : a * X}.`, f(g, X), [f(plFlip[g], X), f(g, W), f(plFlip[g], W)], k => f(g, X + k)); }
    const X = nz(-4, 7), a = ri(2, 5), b = nz(-8, 8);
    if (L === 1) { const c = a * X + b, W = Number.isInteger((c + b) / a) ? (c + b) / a : c - b; return plMcq(`Selesaikan ${plE([[a, 'x'], [b, '']])} ${plSym[g]} ${plM(c)}.`, f(g, X), [f(plFlip[g], X), f(g, W), f(g, -X)], k => f(g, X + k)); }
    if (ri(0, 1)) { const B = Math.abs(b), c = B - a * X; return plMcq(`Selesaikan ${plE([[B, ''], [-a, 'x']])} ${plSym[g]} ${plM(c)}.`, f(plFlip[g], X), [f(g, X), f(g, -X), f(plFlip[g], -X)], k => f(g, X + k)); }
    const lo = ri(-5, 3), hi = lo + ri(3, 7), gl = pick(['>', '>=']), gh = pick(['<', '<=']), t = gl[1] ? '>' : '>=', h = gh[1] ? '<' : '<='; return plMcq(`Penyelesaian bagi ${plE([[1, 'x'], [2, '']])} ${plSym[gl]} ${plM(lo + 2)} dan 2<i>x</i> ${plSym[gh]} ${plM(2 * hi)} ialah`, plGab('x', lo, gl, hi, gh), [plGab('x', lo, t, hi, h), plGab('x', lo + 4, gl, 2 * hi + 4, gh), plGab('x', lo, t, hi, gh), plGab('x', lo, gl, hi, h)]);
  }
};
const CQT = { persamaan: 'Selesaikan persamaan linear', simbol: 'Simbol & garis nombor', ketaksamaan: 'Selesaikan ketaksamaan' };
function gq(level) { return CQGEN[pick(Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
