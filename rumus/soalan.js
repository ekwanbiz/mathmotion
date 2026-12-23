'use strict';
/* =================== RUMUS · SOALAN BAB 3 RUMUS ALGEBRA (Tingkatan 2) =================== */
// Semua nama global berawalan "ru" / "RU". Gaya ayat: ikut cara buku teks bertanya (satu arahan, satu ayat).
// Masalah harian ditulis penuh satu per satu bersama set nombor yang munasabah (tiada ayat bercantum rawak).
// Notasi: teks di antara $…$ ialah matematik. {a|b} = pecahan, #{…} = punca kuasa dua, ^2 = kuasa, - = tanda tolak, huruf tunggal = condong.

/* =================== pembantu teks =================== */
const ruSUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', ruSUBS = '₀₁₂₃₄₅₆₇₈₉';
function ruM(s) {
  let i = 0;
  const baca = henti => {
    let o = '';
    while (i < s.length && !henti.includes(s[i])) {
      const c = s[i];
      if (c === '{') { i++; const a = baca('|'); i++; const b = baca('}'); i++; o += fr(a, b); }
      else if (c === '#') { i += 2; const a = baca('}'); i++; o += rt(a); }
      else if (c === '^') { o += ruSUP[+s[i + 1]]; i += 2; }
      else if (c === '_') { o += ruSUBS[+s[i + 1]]; i += 2; }
      else { o += c === '-' ? '−' : c === '*' ? '×' : /[a-zA-Z]/.test(c) ? `<i>${c}</i>` : c; i++; }
    }
    return o;
  };
  return baca('');
}
const ruX = s => String(s).replace(/\$([^$]+)\$/g, (_, m) => (m.includes('=') && m.length < 26 ? `<span style="white-space:nowrap">${ruM(m)}</span>` : ruM(m)));
const ruG = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const ruN = v => { v = Math.round(v * 1e4) / 1e4; const [b, p] = String(Math.abs(v)).split('.'); return (v < 0 ? '-' : '') + b.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + (p ? '.' + p : ''); };
const ruRM = v => 'RM' + (Math.abs(v - Math.round(v)) < 1e-9 ? ruN(Math.round(v)) : v.toFixed(2));
const ruSg = k => (k < 0 ? '- ' : '+ ') + ruN(Math.abs(k));                 // "+ 5" / "- 5"
const ruTol = k => (k < 0 ? '+ ' : '- ') + ruN(Math.abs(k));                // tolak k
const ruPc = (a, b) => { const g = ruG(a, b) * (b < 0 ? -1 : 1); a /= g; b /= g; return b === 1 ? ruN(a) : (a < 0 ? '-' : '') + `{${Math.abs(a)}|${b}}`; };
const ruCo = (a, v) => (a === 1 ? v : a === -1 ? '-' + v : ruN(a) + v);
const ruList = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1] : '' + a[0]);
const ruJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcd'[i]})</b> ${b}</span>`).join('')}</span>`;
const ruA = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const ruTbl = (kepala, baris) => ruX(`<table class="jd"><thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${baris.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
const ruRG = { i: (a, b) => ri(a, b), p: a => pick(a) };
const ruRW = { i: (a, b) => wri(a, b), p: a => wpick(a) };
const RUNAMA = ['Aina', 'Hakim', 'Mei Xin', 'Wei Jie', 'Kavitha', 'Arvind', 'Nurin', 'Jeffrey'];
const RUPOS = v => ` Diberi ${ruList(v.map(x => `$${x}$`))} ialah nombor positif.`;

const RU1 = d => ({ q: d.q });
const QV = { ru: [RU1] };
// soalan panjang atau berbahagian guna saiz fon soalan panjang (.qj)
const ruPanjang = q => (!q.includes('"qj"') && (q.includes('"bh"') || q.replace(/<[^>]+>/g, '').length > 135) ? `<span class="qj">${q}</span>` : q);
const ruQ = o => GEN_LQ('ru', { q: ruX(ruPanjang(o.q)), ans: ruX(o.ans), work: o.work.map(ruX) }, Object.assign({}, o.fig ? { fig: o.fig } : {}, o.figAns ? { figAns: o.figAns } : {}));
const ruPilih = (senarai, r, i) => ruQ(senarai[i == null ? r.i(0, senarai.length - 1) : i % senarai.length](r));

/* =================== rajah =================== */
const ruIt = s => String(s).replace(/(?<![a-zA-Z])(?<!\S )([a-zA-Z])(?![a-zA-Z])/g, '<tspan font-style="italic">$1</tspan>');
const ruL = (x, y, t, c = 'tx', a = 'middle', sz = 18) => `<text x="${x}" y="${y}" fill="var(--${c})" font-size="${sz}" font-weight="700" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${ruIt(t)}</text>`;
const ruSvg = (w, h, isi, nama) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${nama}">${isi}</svg>`;
const ruPoly = (p, c = 'tr') => `<polygon points="${p}" fill="var(--${c})" fill-opacity=".14" stroke="var(--${c})" stroke-width="3" stroke-linejoin="round"/>`;
const ruRajah = {
  tepat: (a, b) => ruSvg(320, 210, ruPoly('50,36 250,36 250,156 50,156') + ruL(150, 178, a) + ruL(262, 96, b, 'tx', 'start'), 'Segi empat tepat'),
  sama: a => ruSvg(320, 210, ruPoly('90,24 230,24 230,164 90,164', 'gr') + ruL(160, 186, a) + ruL(242, 94, a, 'tx', 'start'), 'Segi empat sama'),
  kaki: (a, b) => ruSvg(320, 210, ruPoly('160,22 250,168 70,168', 'pu') + ruL(160, 190, a) + ruL(100, 88, b, 'tx', 'end') + ruL(220, 88, b, 'tx', 'start') + '<path d="M109 91l12 8M211 91l-12 8" stroke="var(--tx)" stroke-width="2.5"/>', 'Segi tiga sama kaki'),
  tiga: (a, t) => ruSvg(320, 210, ruPoly('50,168 270,168 180,26', 'pu') + '<path d="M180 26V168M180 154H194V168" fill="none" stroke="var(--tx)" stroke-width="2" stroke-dasharray="6 5"/>' + ruL(160, 190, a) + ruL(170, 124, t, 'tx', 'end'), 'Segi tiga'),
  trap: (a, b, t) => ruSvg(320, 210, ruPoly('110,36 210,36 280,160 40,160', 'gr') + '<path d="M110 36V160M110 146H124V160" fill="none" stroke="var(--tx)" stroke-width="2" stroke-dasharray="6 5"/>' + ruL(160, 18, a) + ruL(160, 182, b) + ruL(120, 104, t, 'tx', 'start'), 'Trapezium'),
  taman: (p, l, w) => ruSvg(340, 206, ruPoly('24,24 296,24 296,184 24,184', 'am') + ruPoly('62,58 258,58 258,150 62,150', 'gr') + ruL(160, 104, 'Taman', 'gr') + ruL(160, 41, 'Laluan', 'am', 'middle', 16) + ruL(160, 136, p) + ruL(250, 86, l, 'tx', 'end') + `<path d="M258 118H296M264 112l-6 6 6 6M290 112l6 6-6 6" fill="none" stroke="var(--tx)" stroke-width="2"/>` + ruL(302, 118, w, 'tx', 'start', 16), 'Taman yang dikelilingi laluan'),
  bentukL: (a, b, x) => ruSvg(340, 230, ruPoly('60,30 250,30 250,102 156,102 156,192 60,192') + ruL(155, 15, a) + ruL(50, 111, b, 'tx', 'end') + ruL(108, 212, x) + ruL(260, 66, x, 'tx', 'start') + '<path d="M60 44H74V30M236 30V44H250M60 178H74V192M142 192V178H156M250 88H236V102" fill="none" stroke="var(--tx)" stroke-width="1.8"/>', 'Bentuk L'),
  // corak batang mancis: jenis 'petak' (3n + 1) atau 'tiga' (2n + 1)
  corak: jenis => {
    let s = '', x = 14; const G = (a, b, c, d) => `<path d="M${a} ${b}L${c} ${d}" stroke="var(--am)" stroke-width="4" stroke-linecap="round"/><circle cx="${c}" cy="${d}" r="4" fill="var(--rd)"/>`;
    for (let n = 1; n <= 3; n++) {
      const u = 38, w = jenis === 'petak' ? n * u : (n + 1) * u / 2;
      if (jenis === 'petak') { s += G(x, 74, x, 38); for (let k = 0; k < n; k++) s += G(x + k * u + 4, 34, x + (k + 1) * u - 3, 34) + G(x + k * u + 4, 78, x + (k + 1) * u - 3, 78) + G(x + (k + 1) * u, 74, x + (k + 1) * u, 38); }
      else { const h = 33, A = k => [x + k * u / 2, k % 2 ? 76 - h : 76]; const S = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), e = 4 / d; return G(+(p[0] + (q[0] - p[0]) * e).toFixed(1), +(p[1] + (q[1] - p[1]) * e).toFixed(1), +(q[0] - (q[0] - p[0]) * e).toFixed(1), +(q[1] - (q[1] - p[1]) * e).toFixed(1)); }; for (let k = 0; k <= n; k++) s += S(A(k), A(k + 1)); for (let k = 0; k < n; k++) s += S(A(k), A(k + 2)); }
      s += ruL(x + (jenis === 'petak' ? w : (n + 1) * u / 2) / 2, 106, 'Corak ' + n, 'mu', 'middle', 15); x += Math.max(w, 56) + 30;
    }
    return ruSvg(Math.round(x), 124, s, 'Tiga corak pertama');
  }
};

/* =================== 3.1.1 · mudah =================== */
const RU = {};
const RUKENAL = [
  ['P = 4s', 'P', ['P', 's'], ['4']], ['K = 2πj', 'K', ['K', 'j'], ['2', 'π']], ['y = 3x - 7', 'y', ['x', 'y'], ['3', '7']], ['z = 2x + 5y', 'z', ['x', 'y', 'z'], ['2', '5']],
  ['B = 50 - 6n', 'B', ['B', 'n'], ['50', '6']], ['T = 4 + 1.5j', 'T', ['T', 'j'], ['4', '1.5']], ['L = πj^2', 'L', ['L', 'j'], ['π']], ['h = 9k + 8m', 'h', ['h', 'k', 'm'], ['9', '8']]
];
RU.kenal = r => { const [f, s, v, p] = r.p(RUKENAL); return ruQ({ q: `Nyatakan perkara rumus, pemboleh ubah dan pemalar dalam rumus $${f}$.`, ans: `Perkara rumus: $${s}$<br>Pemboleh ubah: ${ruList(v.map(x => `$${x}$`))}<br>Pemalar: ${ruList(p)}`, work: [`$${s}$ diungkapkan dalam sebutan pemboleh ubah lain, maka $${s}$ ialah perkara rumus.`, 'Pemboleh ubah ialah kuantiti yang nilainya boleh berubah.', 'Pemalar ialah kuantiti yang nilainya tetap.'] }); };
const ruIkut = (r, i, a) => a[i == null ? r.i(0, a.length - 1) : i % a.length];
RU.bukan = (r, i) => {
  const a = r.i(2, 9), b = r.i(2, 9), [x, y] = r.p(['xy', 'mn', 'pq', 'hk', 'ab']), o = ruIkut(r, i, [
    [`${y} = ${a}${x} + ${b}`, 1, `Persamaan ini menghubungkan $${y}$ dengan $${x}$.`],
    [`${a}${x} + ${b}`, 0, `$${a}${x} + ${b}$ ialah ungkapan algebra kerana tidak mempunyai tanda "=".`],
    [`${y} = ${x}^2`, 1, `Persamaan ini menghubungkan $${y}$ dengan $${x}$.`],
    [`${a}${x} - ${b}${y}`, 0, `$${a}${x} - ${b}${y}$ ialah ungkapan algebra kerana tidak mempunyai tanda "=".`]]);
  return ruQ({ q: `Tentukan sama ada $${o[0]}$ ialah rumus algebra atau bukan. Berikan sebab untuk jawapan anda.`, ans: `${o[1] ? 'Ya' : 'Bukan'}. ${o[2]}`, work: ['Rumus algebra ialah persamaan yang menghubungkan beberapa pemboleh ubah.', o[2]] });
};
RU.nombor = (r, i) => {
  const a = r.i(2, 9), b = r.i(2, 12), [x, y] = r.p(['xy', 'mn', 'pq', 'hk', 'rs']), o = ruIkut(r, i, [
    [`Kuasa dua suatu nombor, $${x}$, ialah $${y}$.`, `${y} = ${x}^2`, [`Kuasa dua bagi $${x}$ ialah $${x}^2$.`]],
    [`Hasil tambah ${a} kali $${x}$ dan ${b} ialah $${y}$.`, `${y} = ${a}${x} + ${b}`, [`${a} kali $${x}$ ialah $${a}${x}$.`, `Tambahkan ${b}.`]],
    [`$${y}$ ialah ${b} kurang daripada ${a} kali $${x}$.`, `${y} = ${a}${x} - ${b}`, [`${a} kali $${x}$ ialah $${a}${x}$.`, `${b} kurang daripada $${a}${x}$ ialah $${a}${x} - ${b}$.`]],
    [`Punca kuasa dua bagi $${x}$ ialah $${y}$.`, `${y} = #{${x}}`, [`Punca kuasa dua bagi $${x}$ ditulis sebagai $#{${x}}$.`]],
    [`Apabila $${x}$ dibahagi dengan ${a}, hasilnya ialah $${y}$.`, `${y} = {${x}|${a}}`, [`$${x} ÷ ${a} = {${x}|${a}}$`]],
    [`Hasil darab ${a} dan kuasa dua bagi $${x}$ ialah $${y}$.`, `${y} = ${a}${x}^2`, [`Kuasa dua bagi $${x}$ ialah $${x}^2$.`, `Darabkan dengan ${a}.`]]]);
  return ruQ({ q: `Tulis rumus algebra bagi pernyataan yang berikut.<br>${o[0]}`, ans: `$${o[1]}$`, work: o[2].concat([`Maka, $${o[1]}$`]) });
};
const RUGEO = [
  r => { const [p, l] = r.p(['pl', 'xy', 'mn', 'ab']); return { q: `Gambar rajah menunjukkan sebuah segi empat tepat.<br>Tulis rumus bagi perimeter, $P$ cm, segi empat tepat itu.`, ans: `$P = 2${p} + 2${l}$`, work: ['Perimeter ialah hasil tambah panjang semua sisi.', `$P = ${p} + ${l} + ${p} + ${l}$`, `$= 2${p} + 2${l}$`], fig: ruRajah.tepat(`${p} cm`, `${l} cm`) }; },
  r => { const x = r.p(['x', 's', 'k']); return { q: `Gambar rajah menunjukkan sebuah segi empat sama.<br>Tulis rumus yang menghubungkan luas, $A$ cm², dengan $${x}$.`, ans: `$A = ${x}^2$`, work: ['Luas segi empat sama = panjang sisi × panjang sisi', `$A = ${x} * ${x} = ${x}^2$`], fig: ruRajah.sama(`${x} cm`) }; },
  r => { const [a, b] = r.p(['ab', 'mn', 'xy', 'hk']); return { q: `Gambar rajah menunjukkan sebuah segi tiga sama kaki.<br>Tulis rumus bagi perimeter, $P$ cm, dalam sebutan $${a}$ dan $${b}$.`, ans: `$P = ${a} + 2${b}$`, work: [`Dua sisi yang sama panjang ialah $${b}$ cm.`, `$P = ${a} + ${b} + ${b}$`, `$= ${a} + 2${b}$`], fig: ruRajah.kaki(`${a} cm`, `${b} cm`) }; },
  r => { const [a, t] = r.p(['at', 'bh', 'xy']); return { q: `Gambar rajah menunjukkan sebuah segi tiga.<br>Tulis rumus bagi luas, $L$ cm², segi tiga itu.`, ans: `$L = {1|2}${a}${t}$`, work: ['Luas segi tiga = $' + '{1|2}$ × tapak × tinggi', `$L = {1|2} * ${a} * ${t} = {1|2}${a}${t}$`], fig: ruRajah.tiga(`${a} cm`, `${t} cm`) }; }
];
RU.geo = (r, i) => ruPilih(RUGEO, r, i);
const RUBELI = [
  r => { const [a, b] = r.p([[2, 5], [3, 4], [2, 6], [3, 7]]), [x, y] = r.p(['xy', 'mn', 'pq']); return { q: `Harga sebatang pen ialah RM${a} dan harga sebuah buku nota ialah RM${b}. Tulis rumus bagi jumlah harga, RM$z$, untuk $${x}$ batang pen dan $${y}$ buah buku nota.`, ans: `$z = ${a}${x} + ${b}${y}$`, work: [`Harga $${x}$ batang pen = RM$${a}${x}$`, `Harga $${y}$ buah buku nota = RM$${b}${y}$`, `Maka, $z = ${a}${x} + ${b}${y}$`] }; },
  r => { const [a, b] = r.p([[20, 8], [25, 12], [30, 15], [18, 10]]), [x, y] = r.p(['pq', 'xy', 'mn']); return { q: `Harga tiket masuk ke sebuah zoo ialah RM${a} bagi seorang dewasa dan RM${b} bagi seorang kanak-kanak. Tulis rumus bagi jumlah bayaran, RM$J$, untuk $${x}$ orang dewasa dan $${y}$ orang kanak-kanak.`, ans: `$J = ${a}${x} + ${b}${y}$`, work: [`Bayaran bagi orang dewasa = RM$${a}${x}$`, `Bayaran bagi kanak-kanak = RM$${b}${y}$`, `Maka, $J = ${a}${x} + ${b}${y}$`] }; },
  r => { const [a, b] = r.p([[3, 5], [4, 6], [3, 7], [2, 5]]), [x, y] = r.p(['mn', 'xy', 'ab']); return { q: `Di gerainya, Puan Kavitha menjual nasi lemak pada harga RM${a} sebungkus dan mi goreng pada harga RM${b} sebungkus. Pada suatu pagi, dia menjual $${x}$ bungkus nasi lemak dan $${y}$ bungkus mi goreng. Tulis rumus bagi jumlah jualan, RM$J$, pada pagi itu.`, ans: `$J = ${a}${x} + ${b}${y}$`, work: [`Jualan nasi lemak = RM$${a}${x}$`, `Jualan mi goreng = RM$${b}${y}$`, `Maka, $J = ${a}${x} + ${b}${y}$`] }; },
  r => { const [a, b] = r.p([[30, 10], [24, 12], [30, 12], [20, 6]]), [x, y] = r.p(['ab', 'pq', 'hk']); return { q: `Sebuah dulang dapat memuatkan ${a} biji telur dan sebuah kotak dapat memuatkan ${b} biji telur. Tulis rumus bagi jumlah telur, $T$ biji, di dalam $${x}$ buah dulang dan $${y}$ buah kotak yang penuh.`, ans: `$T = ${a}${x} + ${b}${y}$`, work: [`Bilangan telur di dalam $${x}$ buah dulang = $${a}${x}$`, `Bilangan telur di dalam $${y}$ buah kotak = $${b}${y}$`, `Maka, $T = ${a}${x} + ${b}${y}$`] }; }
];
RU.beli = (r, i) => ruPilih(RUBELI, r, i);
const RUBAKI = [
  r => { const [M, a] = r.p([[50, 6], [80, 7], [100, 12], [60, 8]]), n = r.p(['n', 'x', 'k']); return { q: `Haziq mempunyai RM${M}. Dia membeli $${n}$ buah buku yang berharga RM${a} sebuah. Tulis rumus bagi baki wangnya, RM$B$.`, ans: `$B = ${M} - ${a}${n}$`, work: [`Harga $${n}$ buah buku = RM$${a}${n}$`, `Baki = RM${M} − RM$${a}${n}$`, `Maka, $B = ${M} - ${a}${n}$`] }; },
  r => { const [M, a] = r.p([[40, 5], [25, 10], [60, 8], [35, 4]]), n = r.p(['n', 'm', 'w']); return { q: `Mei Xin mempunyai simpanan sebanyak RM${M} di dalam tabungnya. Dia menyimpan RM${a} lagi pada setiap minggu. Tulis rumus bagi jumlah simpanannya, RM$S$, selepas $${n}$ minggu.`, ans: `$S = ${M} + ${a}${n}$`, work: [`Wang yang disimpan dalam $${n}$ minggu = RM$${a}${n}$`, `Maka, $S = ${M} + ${a}${n}$`] }; },
  r => { const [M, a] = r.p([[200, 5], [360, 12], [150, 3], [500, 20]]); return { q: `Sebuah tangki mengandungi ${M} liter air. Air mengalir keluar dari tangki itu sebanyak ${a} liter setiap minit. Tulis rumus bagi isi padu air yang tinggal, $V$ liter, selepas $t$ minit.`, ans: `$V = ${M} - ${a}t$`, work: [`Isi padu air yang mengalir keluar = $${a}t$ liter`, `Maka, $V = ${M} - ${a}t$`] }; },
  r => { const a = r.p([3, 4, 5, 6]), [x, y] = r.p(['xy', 'pq', 'mn']); return { q: `Encik Raju membahagikan RM$${x}$ sama rata kepada ${a} orang anaknya. Tulis rumus bagi jumlah wang, RM$${y}$, yang diterima oleh setiap anak.`, ans: `$${y} = {${x}|${a}}$`, work: [`Wang yang diterima oleh setiap anak = RM$${x}$ ÷ ${a}`, `Maka, $${y} = {${x}|${a}}$`] }; }
];
RU.baki = (r, i) => ruPilih(RUBAKI, r, i);

/* =================== 3.1.1 · sederhana =================== */
const RUSITU = [
  r => { const [t, a, b] = r.p([['sebuah gelanggang badminton', 12, 8], ['sebuah basikal di tepi tasik', 6, 4], ['sebuah bilik karaoke', 20, 15], ['sebuah kayak', 15, 10]]); return { q: `Bayaran sewa ${t} ialah RM${a} bagi satu jam yang pertama. Bayaran bagi setiap jam yang berikutnya ialah RM${b}. Tulis rumus yang menghubungkan jumlah bayaran, RM$p$, dengan bilangan jam sewa, $h$.`, ans: `$p = ${a} + ${b}(h - 1)$ atau $p = ${b}h + ${a - b}$`, work: [`Bilangan jam selepas satu jam yang pertama = $h - 1$`, `$p = ${a} + ${b}(h - 1)$`, `$= ${a} + ${b}h - ${b}$`, `$= ${b}h + ${a - b}$`] }; },
  r => { const [a, da, b, db] = r.p([[40, 10, 50, 20], [30, 20, 60, 15], [60, 25, 80, 10], [50, 30, 90, 20]]), A = a * (100 - da) / 100, B = b * (100 - db) / 100; return { q: `Harga sehelai baju-T ialah RM${a} manakala harga sehelai seluar sukan ialah RM${b}. Diskaun sebanyak ${da}% diberikan bagi baju-T dan ${db}% bagi seluar sukan. Tulis rumus bagi jumlah bayaran, RM$z$, untuk $x$ helai baju-T dan $y$ helai seluar sukan.`, ans: `$z = ${ruN(A)}x + ${ruN(B)}y$`, work: [`Harga baju-T selepas diskaun = ${100 - da}% × RM${a} = ${ruRM(A)}`, `Harga seluar selepas diskaun = ${100 - db}% × RM${b} = ${ruRM(B)}`, `Maka, $z = ${ruN(A)}x + ${ruN(B)}y$`] }; },
  r => { const [sen, b] = r.p([[60, 2], [80, 3], [50, 4], [90, 2]]); return { q: `Harga sebatang pensel ialah ${sen} sen dan harga sebuah fail ialah RM${b}. Tulis rumus bagi jumlah harga, RM$J$, untuk $x$ batang pensel dan $y$ buah fail.`, ans: `$J = ${ruN(sen / 100)}x + ${b}y$`, work: [`${sen} sen = ${ruRM(sen / 100)}`, `Harga $x$ batang pensel = RM$${ruN(sen / 100)}x$`, `Harga $y$ buah fail = RM$${b}y$`, `Maka, $J = ${ruN(sen / 100)}x + ${b}y$`] }; },
  r => { const [t, k, g] = r.p([['karton susu kotak', 24, 6], ['bekas gula-gula', 50, 8], ['karton air mineral', 24, 4], ['kotak biskut', 40, 5]]); const isi = { 'karton susu kotak': 'kotak susu', 'bekas gula-gula': 'biji gula-gula', 'karton air mineral': 'botol air mineral', 'kotak biskut': 'keping biskut' }[t], bj = { 'karton susu kotak': '', 'bekas gula-gula': 'buah ', 'karton air mineral': '', 'kotak biskut': 'buah ' }[t]; return { q: `Seorang guru membeli $p$ ${bj}${t} untuk jamuan kelas. Setiap ${t.split(' ')[0]} mengandungi ${k} ${isi}. Sebanyak ${g} ${isi} disimpan untuk guru dan selebihnya dibahagikan sama rata kepada $q$ orang murid. Tulis rumus bagi bilangan ${isi.replace(/^(biji|keping) /, '')}, $b$, yang diterima oleh setiap murid.`, ans: `$b = {${k}p - ${g}|q}$`, work: [`Jumlah = $${k}p$ ${isi}`, `Baki selepas ${g} ${isi} disimpan = $${k}p - ${g}$`, `Dibahagikan kepada $q$ orang murid: $b = {${k}p - ${g}|q}$`] }; },
  r => { const [a, b] = r.p([[4, 2], [5, 3], [6, 2], [3, 5]]), N = r.p(['Sarah', 'Chong', 'Priya', 'Danial']), k = a - b; return { q: `Umur ${N} ialah $x$ tahun. Kakaknya ${a} tahun lebih tua daripadanya manakala adiknya ${b} tahun lebih muda daripadanya. Tulis rumus bagi jumlah umur, $J$ tahun, tiga beradik itu.`, ans: `$J = 3x ${ruSg(k)}$`, work: [`Umur kakak = $(x + ${a})$ tahun`, `Umur adik = $(x - ${b})$ tahun`, `$J = x + (x + ${a}) + (x - ${b})$`, `$= 3x ${ruSg(k)}$`] }; },
  r => { const o = r.p([['reben', 'Seutas reben mempunyai panjang $p$ m. Sepanjang $q$ cm reben itu digunting untuk mengikat hadiah.'], ['tali', 'Seutas tali mempunyai panjang $p$ m. Sepanjang $q$ cm tali itu dipotong untuk mengikat kotak.'], ['kain', 'Sehelai kain mempunyai panjang $p$ m. Sepanjang $q$ cm kain itu dipotong untuk membuat alas meja.'], ['dawai', 'Seutas dawai mempunyai panjang $p$ m. Sepanjang $q$ cm dawai itu dipotong untuk membuat bingkai.']]); return { q: `${o[1]} Tulis rumus bagi panjang ${o[0]} yang tinggal, $b$ cm.`, ans: `$b = 100p - q$`, work: ['1 m = 100 cm, maka $p$ m = $100p$ cm', 'Panjang yang tinggal = panjang asal − panjang yang dipotong', '$b = 100p - q$'] }; }
];
RU.situ = (r, i) => ruPilih(RUSITU, r, i);
RU.jadual = r => {
  const [a, b, c] = r.p(['abc', 'xyz', 'mnk', 'hkm']), K = [r.i(2, 5), r.i(2, 5), r.i(2, 4), r.i(2, 5)];
  const [tj, kp, br, qs, qt] = r.p([
    ['Jadual menunjukkan bilangan murid dari tiga buah rumah sukan yang menyertai tiga acara. Bilangan murid diwakili oleh pemboleh ubah', ['Acara', 'Merah', 'Biru', 'Hijau'], ['Lari', 'Lompat jauh', 'Tarik tali'], 'jumlah murid dari Rumah Merah.', 'jumlah murid yang menyertai acara lompat jauh.'],
    ['Jadual menunjukkan bilangan pokok buah-buahan di tiga buah kebun, <i>P</i>, <i>Q</i> dan <i>R</i>. Bilangan pokok diwakili oleh pemboleh ubah', ['Pokok', '<i>P</i>', '<i>Q</i>', '<i>R</i>'], ['Durian', 'Rambutan', 'Manggis'], 'jumlah pokok di Kebun <i>P</i>.', 'jumlah pokok rambutan di ketiga-tiga kebun itu.']]);
  const sk = v => Object.entries(v).filter(x => x[1]).map(([h, n]) => ruCo(n, h)).join(' + ');
  const [k1, k2, k3, k4] = K, lj = { [a]: 1, [b]: k2, [c]: k3 }, br2 = k1 + k2 + k4 + 1;
  return ruQ({
    q: ruJ(`${tj} $${a}$, $${b}$ dan $${c}$. Tulis rumus bagi`, `$s$, ${qs}`, `$t$, ${qt}`),
    ans: ruA(`$s = ${sk(lj)}$`, `$t = ${br2}${b}$`), work: [`Tambahkan sebutan dalam lajur ${kp[1]}: $s = ${a} + ${k2}${b} + ${k3}${c}$`, `Tambahkan sebutan dalam baris ${br[1]}: $t = ${k2}${b} + ${b} + ${k1 + k4}${b} = ${br2}${b}$`],
    fig: ruTbl(kp, [[br[0], `$${a}$`, `$${k1}${c}$`, `$${k4}${a}$`], [br[1], `$${k2}${b}$`, `$${b}$`, `$${k1 + k4}${b}$`], [br[2], `$${k3}${c}$`, `$2${a}$`, `$${c}$`]])
  });
};
RU.padan = r => {
  const n = r.p([4, 5, 6, 8]), m = r.p([10, 12, 15, 20]);
  const S = [[`Harga bagi $x$ tiket yang berharga RM${n} sekeping, ditambah bayaran tempahan RM${m}`, `y = ${n}x + ${m}`], [`Baki bagi RM$x$ selepas membeli ${n} buah buku yang berharga RM${m} sebuah`, `y = x - ${n * m}`], [`Wang bagi setiap orang jika RM$x$ dan RM${m} dibahagikan sama rata kepada ${n} orang`, `y = {x + ${m}|${n}}`]];
  const t = r.p([[1, 2, 0], [2, 0, 1], [1, 0, 2], [2, 1, 0]]);   // rumus P, Q, R ialah bagi situasi t[0], t[1], t[2]
  return ruQ({ q: `Jadual menunjukkan tiga situasi dengan jawapan RM$y$. Padankan setiap situasi dengan rumus yang betul.<br>${[0, 1, 2].map(i => `$${'PQR'[i]}$: $${S[t[i]][1]}$`).join('<br>')}`, ans: [0, 1, 2].map(i => `Situasi ${i + 1}: rumus $${'PQR'[t.indexOf(i)]}$`).join('<br>'), work: S.map((s, i) => `Situasi ${i + 1}: $${s[1]}$`), fig: ruTbl(['', 'Situasi'], S.map((s, i) => [i + 1, s[0]])) });
};
const RUSILAP1 = [
  (r, N) => { const [h, d] = r.p([[12, 2], [25, 5], [40, 8], [30, 6]]); return { q: `Harga sekeping tiket ialah RM${h}. Setiap tiket diberikan potongan sebanyak RM${d}. ${N} menulis rumus bagi jumlah bayaran, RM$J$, untuk $n$ keping tiket sebagai $J = ${h}n - ${d}$.<br>Adakah rumus ${N} betul? Berikan sebab untuk jawapan anda.`, ans: `Tidak betul. Potongan RM${d} diberikan bagi setiap tiket, bukan sekali sahaja.<br>$J = ${h - d}n$`, work: [`Harga sekeping tiket selepas potongan = RM${h} − RM${d} = RM${h - d}`, `Harga $n$ keping tiket: $J = ${h - d}n$`] }; },
  (r, N) => { const [s, b] = r.p([[50, 3], [70, 2], [80, 5], [40, 4]]); return { q: `Harga sebiji pau ialah ${s} sen dan harga secawan teh ialah RM${b}. ${N} menulis rumus bagi jumlah harga, RM$J$, untuk $x$ biji pau dan $y$ cawan teh sebagai $J = ${s}x + ${b}y$.<br>Adakah rumus ${N} betul? Berikan sebab untuk jawapan anda.`, ans: `Tidak betul. ${s} sen perlu ditukar kepada ringgit terlebih dahulu.<br>$J = ${ruN(s / 100)}x + ${b}y$`, work: [`${s} sen = ${ruRM(s / 100)}`, `$J = ${ruN(s / 100)}x + ${b}y$`] }; },
  (r, N) => { const [a, b] = r.p([[5, 3], [8, 5], [10, 6], [4, 2]]); return { q: `Bayaran letak kereta ialah RM${a} bagi satu jam yang pertama dan RM${b} bagi setiap jam yang berikutnya. ${N} menulis rumus bagi jumlah bayaran, RM$p$, untuk $h$ jam sebagai $p = ${b}h + ${a - b}$.<br>Adakah rumus ${N} betul? Tunjukkan pengiraan anda.`, ans: `Betul. $p = ${a} + ${b}(h - 1) = ${b}h + ${a - b}$`, work: [`Bilangan jam selepas satu jam yang pertama = $h - 1$`, `$p = ${a} + ${b}(h - 1)$`, `$= ${a} + ${b}h - ${b} = ${b}h + ${a - b}$`] }; },
  (r, N) => { const [k, m] = r.p([[3, 5], [4, 7], [2, 9], [5, 4]]); return { q: `Panjang sebuah segi empat tepat ialah $(x + ${m})$ cm dan lebarnya ialah ${k} cm. ${N} menulis rumus bagi luasnya, $L$ cm², sebagai $L = ${k}x + ${m}$.<br>Adakah rumus ${N} betul? Berikan sebab untuk jawapan anda.`, ans: `Tidak betul. ${k} perlu didarab dengan kedua-dua sebutan dalam $x + ${m}$.<br>$L = ${k}x + ${k * m}$`, work: ['Luas = panjang × lebar', `$L = ${k}(x + ${m})$`, `$= ${k}x + ${k * m}$`] }; }
];
RU.silap1 = (r, i) => ruQ(RUSILAP1[i == null ? r.i(0, 3) : i % 4](r, r.p(RUNAMA)));

/* =================== 3.1.1 · sukar =================== */
const RUK1A = [
  r => { const [a, b, d, x, y] = r.p([[40, 60, 15, 2, 3], [50, 80, 20, 3, 1], [35, 90, 10, 2, 2], [60, 70, 25, 1, 3]]), k = (100 - d) / 100, v = k * (a * x + b * y); return { q: ruJ(`Sebuah kedai menjual kasut sekolah pada harga RM${a} sepasang dan kasut sukan pada harga RM${b} sepasang. Diskaun sebanyak ${d}% diberikan untuk pembelian dua pasang kasut atau lebih. Puan Mei Ling membeli $m$ pasang kasut sekolah dan $n$ pasang kasut sukan.`, 'Tulis rumus bagi jumlah bayaran selepas diskaun, RM$P$, dalam sebutan $m$ dan $n$.', `Hitung jumlah bayaran jika Puan Mei Ling membeli ${x > 1 ? x + ' ' : 'se'}pasang kasut sekolah dan ${y > 1 ? y + ' ' : 'se'}pasang kasut sukan.`), ans: ruA(`$P = ${ruN(k)}(${a}m + ${b}n)$`, ruRM(v)), work: [`Jumlah harga sebelum diskaun = RM$(${a}m + ${b}n)$`, `Selepas diskaun ${d}%, pelanggan membayar ${100 - d}% = ${ruN(k)} daripada jumlah harga.`, `$P = ${ruN(k)}(${a}m + ${b}n)$`, `$P = ${ruN(k)}[${a}(${x}) + ${b}(${y})] = ${ruN(k)}(${a * x + b * y}) = ${ruN(v)}$`] }; },
  r => { const [k, s, t] = r.p([[12, 180, 2], [15, 120, 2.05], [10, 250, 2], [14, 210, 2.1]]), c = s / k * t; return { q: ruJ(`Sebuah van boleh bergerak sejauh ${k} km dengan 1 liter petrol. Harga seliter petrol ialah RM$t$.`, 'Tulis rumus bagi kos petrol, RM$x$, untuk perjalanan sejauh $s$ km.', `Hitung kos petrol bagi perjalanan sejauh ${s} km jika harga seliter petrol ialah ${ruRM(t)}.`), ans: ruA(`$x = {st|${k}}$`, ruRM(c)), work: [`Isi padu petrol yang diperlukan = $s ÷ ${k} = {s|${k}}$ liter`, `$x = {s|${k}} * t = {st|${k}}$`, `$x = {${s}(${ruN(t)})|${k}} = ${ruN(c)}$`] }; },
  r => { const [a, xv, yv] = r.p([[2, 8, 160], [3, 9, 120], [4, 10, 100], [2, 12, 140]]), n = 2 * a - 1, v = n * xv * yv / 2; return { q: ruJ(`Upah seorang pekerja sambilan ialah RM$x$ sejam. Upah seorang penyelia ialah ${a} kali upah pekerja sambilan itu bagi setiap jam. Dalam sebulan, penyelia bekerja selama $y$ jam manakala pekerja sambilan bekerja selama separuh daripada masa itu.`, 'Tulis rumus bagi beza upah sebulan mereka, RM$z$, dalam sebutan $x$ dan $y$.', `Hitung beza upah mereka jika $x = ${xv}$ dan $y = ${yv}$.`), ans: ruA(`$z = {${n}|2}xy$`, ruRM(v)), work: [`Upah penyelia = RM$${a}x$ × $y$ = RM$${a}xy$`, `Upah pekerja sambilan = RM$x$ × $${'{y|2}'}$ = RM$${'{xy|2}'}$`, `$z = ${a}xy - {xy|2} = {${n}|2}xy$`, `$z = {${n}|2}(${xv})(${yv}) = ${ruN(v)}$`] }; }
];
const RUK1B = [
  r => { const [s, m, k, j] = r.p([[30, 50, 10, 1.5], [36, 40, 15, 2], [45, 60, 12.5, 2], [24, 25, 16, 0.5]]), N = r.p(['Julia', 'Kumar', 'Farid']); return { q: ruJ(`${N} mengambil masa ${s} saat untuk berjalan sejauh ${m} m. Dia berjalan pada kelajuan yang sama dari rumah ke sekolah.`, 'Tulis rumus bagi masa perjalanannya, $t$ minit, jika jarak dari rumah ke sekolah ialah $s$ km.', `Hitung masa perjalanan jika jarak itu ialah ${ruN(j)} km.`), ans: ruA(`$t = ${ruN(k)}s$`, `${ruN(k * j)} minit`), work: [`$s$ km = $1000s$ m`, `Masa = $1000s ÷ ${m} * ${s} = ${1000 / m * s}s$ saat`, `Tukar kepada minit: $t = ${1000 / m * s}s ÷ 60 = ${ruN(k)}s$`, `$t = ${ruN(k)}(${ruN(j)}) = ${ruN(k * j)}$`] }; },
  r => { const [p, l] = r.p([[20, 12], [15, 10], [25, 14], [18, 9]]), w = r.p([1, 2]), c = 4 * w * w; return { q: ruJ(`Gambar rajah menunjukkan sebuah taman berbentuk segi empat tepat yang dikelilingi oleh laluan selebar ${w} m.`, `Tunjukkan bahawa luas laluan itu, $L$ m², ialah $L = ${2 * w}p + ${2 * w}l + ${c}$.`, `Hitung luas laluan itu jika $p = ${p}$ dan $l = ${l}$.`), ans: ruA(`$L = (p + ${2 * w})(l + ${2 * w}) - pl = ${2 * w}p + ${2 * w}l + ${c}$`, `${2 * w * (p + l) + c} m²`), work: [`Panjang keseluruhan = $(p + ${2 * w})$ m, lebar keseluruhan = $(l + ${2 * w})$ m`, 'Luas laluan = luas keseluruhan − luas taman', `$L = (p + ${2 * w})(l + ${2 * w}) - pl$`, `$= pl + ${2 * w}p + ${2 * w}l + ${c} - pl = ${2 * w}p + ${2 * w}l + ${c}$`, `$L = ${2 * w}(${p}) + ${2 * w}(${l}) + ${c} = ${2 * w * (p + l) + c}$`], fig: ruRajah.taman('p m', 'l m', `${w} m`) }; },
  r => { const pt = r.i(0, 1), n = r.p([10, 12, 15, 20]), M = r.p([15, 18, 25, 30]), a = pt ? 3 : 2, T = a * M + 1; return { q: ruJ(`Gambar rajah menunjukkan tiga corak pertama yang dibina daripada batang mancis. Corak yang seterusnya dibina dengan cara yang sama.`, 'Tulis rumus bagi bilangan batang mancis, $B$, yang digunakan untuk membina Corak ke-$n$.', `Berapakah bilangan batang mancis yang diperlukan untuk Corak ke-${n}?`, `Corak ke berapakah yang menggunakan ${T} batang mancis?`), ans: ruA(`$B = ${a}n + 1$`, `${a * n + 1} batang`, `Corak ke-${M}`), work: [`Bilangan batang mancis bagi tiga corak pertama: ${a + 1}, ${2 * a + 1}, ${3 * a + 1}`, `Setiap corak bertambah sebanyak ${a} batang, maka $B = ${a}n + 1$`, `$B = ${a}(${n}) + 1 = ${a * n + 1}$`, `$${a}n + 1 = ${T}$, maka $n = {${T} - 1|${a}} = ${M}$`], fig: ruRajah.corak(pt ? 'petak' : 'tiga') }; }
];
const RUK1C = [
  r => { const [a, g, c, d] = r.p([[35, 10, 4, 16], [48, 20, 3, 28], [40, 15, 5, 21], [58, 30, 2, 45]]); return { q: ruJ(`Sebuah pelan telefon mengenakan bayaran RM${a} sebulan bagi ${g} GB data yang pertama. Setiap GB data tambahan dikenakan bayaran RM${c}.`, `Tulis rumus bagi bayaran sebulan, RM$B$, jika $d$ GB data digunakan dan $d$ lebih daripada ${g}.`, `Pada bulan ini, Jeffrey menggunakan ${d} GB data. Hitung bayaran yang dikenakan.`), ans: ruA(`$B = ${a} + ${c}(d - ${g})$`, ruRM(a + c * (d - g))), work: [`Data tambahan = $(d - ${g})$ GB`, `$B = ${a} + ${c}(d - ${g})$`, `$B = ${a} + ${c}(${d} - ${g}) = ${a} + ${c * (d - g)} = ${a + c * (d - g)}$`] }; },
  r => { const [a, b] = r.p([[3, 10], [5, 20], [8, 15], [12, 30]]); return { q: ruJ(`Diberi rumus $C = ${a}x + ${b}$.`, 'Tulis satu situasi harian yang boleh diwakili oleh rumus ini. Nyatakan maksud $C$ dan $x$ dalam situasi anda.', 'Pilih satu nilai yang sesuai bagi $x$, kemudian hitung nilai $C$.'), ans: ruA(`Contoh jawapan: Harga sekeping tiket pertunjukan ialah RM${a} dan bayaran tempahan ialah RM${b}. $C$ ialah jumlah bayaran, dalam RM, dan $x$ ialah bilangan tiket.`, `Contoh jawapan: Apabila $x = 4$, $C = ${4 * a + b}$`), work: [`$${a}x$ mewakili nilai yang berubah mengikut $x$, iaitu ${a} bagi setiap satu.`, `${b} ialah nilai tetap.`, `Apabila $x = 4$, $C = ${a}(4) + ${b} = ${4 * a + b}$`] }; },
  r => { const [a, b, x] = r.p([[14, 12, 4], [10, 9, 3], [16, 11, 5], [12, 10, 2]]), L = x * a + x * b - x * x; return { q: ruJ(`Gambar rajah menunjukkan sebuah bentuk L yang dipotong daripada sekeping kad.`, 'Tulis rumus bagi luas bentuk L itu, $A$ cm².', `Hitung luas bentuk L itu jika $a = ${a}$, $b = ${b}$ dan $x = ${x}$.`), ans: ruA('$A = ax + bx - x^2$', `${L} cm²`), work: ['Bahagikan bentuk L kepada dua buah segi empat tepat.', 'Luas bahagian atas = $ax$ cm²', 'Luas bahagian bawah = $x(b - x)$ cm²', '$A = ax + x(b - x) = ax + bx - x^2$', `$A = ${a}(${x}) + ${b}(${x}) - ${x}^2 = ${a * x} + ${b * x} - ${x * x} = ${L}$`], fig: ruRajah.bentukL('a cm', 'b cm', 'x cm') }; }
];
RU.k1a = (r, i) => ruPilih(RUK1A, r, i);
RU.k1b = (r, i) => ruPilih(RUK1B, r, i);
RU.k1c = (r, i) => ruPilih(RUK1C, r, i);

/* =================== 3.1.2 · templat menukar perkara rumus =================== */
// setiap templat: t (huruf dicari), f (rumus asal), ans, w (jalan kerja), wr (pilihan salah lazim), pos (huruf bernilai positif)
const RUTA = [
  r => { const [z, m, p, q] = r.p(['zmpq', 'abcd', 'ykmn', 'whrs']); return { t: m, f: `${z} = ${m} - ${p}${q}`, ans: `${m} = ${z} + ${p}${q}`, w: [`${m} - ${p}${q} = ${z}`, `${m} - ${p}${q} + ${p}${q} = ${z} + ${p}${q}`], wr: [`${m} = ${z} - ${p}${q}`, `${m} = ${p}${q} - ${z}`, `${m} = {${z}|${p}${q}}`] }; },
  r => { const [v, u] = r.p(['vu', 'yx', 'pq', 'kh']), a = r.i(2, 15); return { t: u, f: `${v} = ${u} + ${a}`, ans: `${u} = ${v} - ${a}`, w: [`${u} + ${a} = ${v}`, `${u} + ${a} - ${a} = ${v} - ${a}`], wr: [`${u} = ${v} + ${a}`, `${u} = ${a} - ${v}`, `${u} = {${v}|${a}}`] }; },
  r => { const [p, n, k] = r.p(['Pnk', 'smt', 'Vht', 'ycx']), a = r.i(2, 9); return { t: n, f: `${p} = ${a}${n}${k}`, ans: `${n} = {${p}|${a}${k}}`, w: [`${a}${n}${k} = ${p}`, `{${a}${n}${k}|${a}${k}} = {${p}|${a}${k}}`], wr: [`${n} = ${a}${k}${p}`, `${n} = ${p} - ${a}${k}`, `${n} = {${a}${k}|${p}}`] }; },
  r => { const [t, n] = r.p(['tn', 'mp', 'xy', 'rs']), a = r.i(2, 9); return { t: n, f: `${t} = {${n}|${a}}`, ans: `${n} = ${a}${t}`, w: [`{${n}|${a}} = ${t}`, `{${n}|${a}} * ${a} = ${t} * ${a}`], wr: [`${n} = {${t}|${a}}`, `${n} = ${t} + ${a}`, `${n} = {${a}|${t}}`] }; },
  r => { const [b, s, m] = r.p(['bsm', 'yxk', 'pnr', 'akc']), a = r.i(2, 9); return { t: m, f: `${b} = ${a}${s} - ${m}`, ans: `${m} = ${a}${s} - ${b}`, w: [`${a}${s} - ${m} = ${b}`, `-${m} = ${b} - ${a}${s}`, 'Darabkan kedua-dua belah dengan −1.'], wr: [`${m} = ${b} - ${a}${s}`, `${m} = ${a}${s} + ${b}`, `${m} = {${b}|${a}${s}}`] }; },
  r => { const [y, x] = r.p(['yx', 'pq', 'mn', 'wt', 'Th']), a = r.i(2, 9), c = r.i(1, 12); return { t: x, f: `${y} = ${a}${x} + ${c}`, ans: `${x} = {${y} - ${c}|${a}}`, w: [`${a}${x} + ${c} = ${y}`, `${a}${x} = ${y} - ${c}`, `Bahagikan kedua-dua belah dengan ${a}.`], wr: [`${x} = {${y} + ${c}|${a}}`, `${x} = {${y}|${a}} - ${c}`, `${x} = ${a}(${y} - ${c})`] }; },
  r => { const [m, q, p] = r.p(['mqp', 'yxk', 'whg', 'anc']), a = r.i(2, 9); return { t: q, f: `${m} = -${a}${q} + ${p}`, ans: `${q} = {${p} - ${m}|${a}}`, w: [`-${a}${q} + ${p} = ${m}`, `-${a}${q} = ${m} - ${p}`, `${a}${q} = ${p} - ${m}`], wr: [`${q} = {${m} - ${p}|${a}}`, `${q} = {${m} + ${p}|${a}}`, `${q} = ${a}(${p} - ${m})`] }; },
  r => { const [e, g, h] = r.p(['egh', 'pmn', 'bcd', 'kxy']), [a, b, c] = r.p([[2, 5, 3], [3, 4, 5], [2, 7, 3], [5, 3, 2], [3, 2, 7]]); return { t: g, f: `${a}${e} = ${b}${g} + ${c}${h}`, ans: `${g} = {${a}${e} - ${c}${h}|${b}}`, w: [`${b}${g} + ${c}${h} = ${a}${e}`, `${b}${g} = ${a}${e} - ${c}${h}`, `Bahagikan kedua-dua belah dengan ${b}.`], wr: [`${g} = {${a}${e} + ${c}${h}|${b}}`, `${g} = {${c}${h} - ${a}${e}|${b}}`, `${g} = ${b}(${a}${e} - ${c}${h})`] }; },
  r => { const [x, p, w] = r.p(['xpw', 'ack', 'tmn']); return { t: w, f: `${x} = -${p} - ${w}`, ans: `${w} = -${p} - ${x}`, w: [`-${p} - ${w} = ${x}`, `-${w} = ${x} + ${p}`, 'Darabkan kedua-dua belah dengan −1.'], wr: [`${w} = ${x} + ${p}`, `${w} = ${p} - ${x}`, `${w} = ${x} - ${p}`] }; }
];
const RUTB = [
  r => { const [y, w, x] = r.p(['ywx', 'pqr', 'ahk', 'mnt']), [a, b] = r.p([[3, 7], [2, 5], [4, 9], [5, 6], [3, 8]]); return { t: x, f: `${a}${y} = {${b}${w}|${x}}`, ans: `${x} = {${b}${w}|${a}${y}}`, w: [`${a}${y} * ${x} = {${b}${w}|${x}} * ${x}`, `${a}${y}${x} = ${b}${w}`, `Bahagikan kedua-dua belah dengan $${a}${y}$.`], wr: [`${x} = {${a}${y}|${b}${w}}`, `${x} = ${b}${w} - ${a}${y}`, `${x} = {${a}${w}|${b}${y}}`] }; },
  r => { const [a, b] = r.p(['ab', 'pq', 'yx', 'mn']), [c, d, e] = r.p([[3, 4, 5], [2, 7, 3], [5, 6, 1], [3, 8, 2], [2, 9, 4]]); return { t: b, f: `${c}${a} = {${d}|${e} + ${b}}`, ans: `${b} = {${d}|${c}${a}} - ${e}`, w: [`${c}${a}(${e} + ${b}) = ${d}`, `${e} + ${b} = {${d}|${c}${a}}`], wr: [`${b} = {${d}|${c}${a}} + ${e}`, `${b} = {${d} - ${e}|${c}${a}}`, `${b} = {${c}${a}|${d}} - ${e}`] }; },
  r => { const [q, u] = r.p(['qu', 'pk', 'hm', 'yx']), [a, b, c] = r.p([[5, 3, 4], [2, 7, 3], [3, 5, 8], [4, 9, 7]]); return { t: u, f: `${a}${q} = {${b}|${u}} - ${c}`, ans: `${u} = {${b}|${a}${q} + ${c}}`, w: [`${a}${q} + ${c} = {${b}|${u}}`, `${u}(${a}${q} + ${c}) = ${b}`], wr: [`${u} = {${b}|${a}${q} - ${c}}`, `${u} = {${b}|${a}${q}} + ${c}`, `${u} = {${a}${q} + ${c}|${b}}`] }; },
  r => { const [t, m, n] = r.p(['tmn', 'kab', 'wxy', 'hpq']), a = r.i(2, 9); return { t: m, f: `${t} = {${m} - ${n}|${a}}`, ans: `${m} = ${a}${t} + ${n}`, w: [`{${m} - ${n}|${a}} * ${a} = ${t} * ${a}`, `${m} - ${n} = ${a}${t}`], wr: [`${m} = ${a}${t} - ${n}`, `${m} = ${a}(${t} + ${n})`, `${m} = {${t}|${a}} + ${n}`] }; },
  r => { const [m, p, q] = r.p(['mpq', 'abc', 'xyz', 'hkn']), [a, b, c] = r.p([[3, 4, 6], [2, 3, 4], [2, 5, 6], [3, 5, 9]]), k = b * c / a; return { t: q, f: `{${a}|${b}}${m} - ${c}${p} = {${a}|${b}}${q}`, ans: `${q} = ${m} - ${k}${p}`, w: [`Darabkan setiap sebutan dengan ${b}.`, `${a}${m} - ${b * c}${p} = ${a}${q}`, `Bahagikan setiap sebutan dengan ${a}.`], wr: [`${q} = ${m} - ${c}${p}`, `${q} = ${m} + ${k}${p}`, `${q} = ${a}${m} - ${k}${p}`] }; },
  r => { const [w, v] = r.p(['wv', 'yx', 'Eu', 'Ar']), a = r.i(2, 9); return { t: v, pos: [v], f: `${w} = ${a}${v}^2`, ans: `${v} = #{{${w}|${a}}}`, w: [`${a}${v}^2 = ${w}`, `${v}^2 = {${w}|${a}}`, 'Puncakuasaduakan kedua-dua belah.'], wr: [`${v} = {#{${w}}|${a}}`, `${v} = {${w}|${2 * a}}`, `${v} = #{${a}${w}}`] }; },
  r => { const [m, n] = r.p(['mn', 'pq', 'hk', 'yt']), [a, b, c] = r.p([[2, 3, 4], [3, 2, 5], [5, 2, 3], [2, 5, 6]]), g = ruG(a * c, b); return { t: n, pos: [n], f: `${a}${m} = {${b}|${c}}${n}^2`, ans: `${n} = #{{${a * c / g}${m}|${b / g}}}`, w: [`Darabkan kedua-dua belah dengan ${c}.`, `${a * c}${m} = ${b}${n}^2`, `${n}^2 = {${a * c / g}${m}|${b / g}}`], wr: [`${n} = #{{${a * b}${m}|${c}}}`, `${n} = {${a * c / g}${m}|${b / g}}`, `${n} = {#{${a * c / g}${m}}|${b / g}}`] }; },
  r => { const [s, p] = r.p(['sp', 'yx', 'kh', 'mn']), a = r.i(2, 15); return { t: p, pos: [p], f: `${s} = ${p}^2 - ${a}`, ans: `${p} = #{${s} + ${a}}`, w: [`${p}^2 = ${s} + ${a}`, 'Puncakuasaduakan kedua-dua belah.'], wr: [`${p} = #{${s} - ${a}}`, `${p} = #{${s}} + ${a}`, `${p} = {${s} + ${a}|2}`] }; },
  r => { const [q, p] = r.p(['qp', 'ab', 'vh', 'mk']), a = r.i(2, 9); return { t: p, f: `${q} = #{{${p}|${a}}}`, ans: `${p} = ${a}${q}^2`, w: ['Kuasaduakan kedua-dua belah.', `${q}^2 = {${p}|${a}}`, `Darabkan kedua-dua belah dengan ${a}.`], wr: [`${p} = {${q}^2|${a}}`, `${p} = ${a * a}${q}^2`, `${p} = ${a}#{${q}}`] }; },
  r => { const [a, b] = r.p(['ab', 'pq', 'wv', 'hk']), [c, d, e] = r.p([[2, 3, 5], [3, 2, 4], [2, 5, 7], [4, 3, 1]]); return { t: b, f: `${c}${a} = #{${d}${b}} + ${e}`, ans: `${b} = {(${c}${a} - ${e})^2|${d}}`, w: [`#{${d}${b}} = ${c}${a} - ${e}`, 'Kuasaduakan kedua-dua belah.', `${d}${b} = (${c}${a} - ${e})^2`], wr: [`${b} = {(${c}${a} + ${e})^2|${d}}`, `${b} = {${c * c}${a}^2 - ${e * e}|${d}}`, `${b} = {${c}${a} - ${e}|${d}}`] }; },
  r => { const [t, p] = r.p(['tp', 'kh', 'wr', 'yx']), a = r.i(2, 9); return { t: p, pos: [p], f: `${t} = {${a}|${p}^2}`, ans: `${p} = #{{${a}|${t}}}`, w: [`${t}${p}^2 = ${a}`, `${p}^2 = {${a}|${t}}`, 'Puncakuasaduakan kedua-dua belah.'], wr: [`${p} = {#{${a}}|${t}}`, `${p} = #{${a}${t}}`, `${p} = #{{${t}|${a}}}`] }; }
];
const RUTC = [
  r => { const [t, w] = r.p(['tw', 'pq', 'hk', 'mn']), [a, b] = r.p([[5, 6], [2, 7], [3, 4], [4, 5], [3, 8]]); return { t: w, pos: [t, w], f: `(-${a}${t})^2 = {${a * a}${w}^2|${b * b}}`, ans: `${w} = ${b}${t}`, w: [`${a * a}${t}^2 = {${a * a}${w}^2|${b * b}}`, `${w}^2 = ${b * b}${t}^2`, 'Puncakuasaduakan kedua-dua belah.'], wr: [`${w} = ${b * b}${t}`, `${w} = {${t}|${b}}`, `${w} = ${a * b}${t}`] }; },
  r => { const [m, p] = r.p(['mp', 'yx', 'hk', 'bc']), [a, b, c] = r.p([[3, 4, 7], [2, 5, 3], [5, 2, 9], [4, 3, 8]]); return { t: m, pos: [m], f: `(-${a}${m})^2 = ${b}${p} - ${c}`, ans: `${m} = {#{${b}${p} - ${c}}|${a}}`, w: [`${a * a}${m}^2 = ${b}${p} - ${c}`, `Puncakuasaduakan kedua-dua belah: $${a}${m} = #{${b}${p} - ${c}}$`, `Bahagikan kedua-dua belah dengan ${a}.`], wr: [`${m} = {#{${b}${p} - ${c}}|${a * a}}`, `${m} = {${b}${p} - ${c}|${a}}`, `${m} = {#{${b}${p} + ${c}}|${a}}`] }; },
  r => { const [q, s] = r.p(['rs', 'xy', 'pk', 'nh']), [a, b, c] = r.p([[3, 4, 7], [2, 5, 9], [5, 3, 8], [4, 7, 1]]); return { t: q, pos: [q], f: `#{${a * a}${q}^2} = ${b}${s} - ${c}`, ans: `${q} = {${b}${s} - ${c}|${a}}`, w: [`#{${a * a}${q}^2} = ${a}${q}`, `${a}${q} = ${b}${s} - ${c}`, `Bahagikan kedua-dua belah dengan ${a}.`], wr: [`${q} = {${b}${s} - ${c}|${a * a}}`, `${q} = {#{${b}${s} - ${c}}|${a}}`, `${q} = {(${b}${s} - ${c})^2|${a}}`] }; },
  r => { const [w, v] = r.p(['wv', 'pq', 'yx', 'ab']), [a, b, c] = r.p([[3, 2, 1], [2, 5, 4], [4, 3, 7], [2, 3, 5]]), k = a * b; return { t: v, f: `${a}${w} = {#{${v} + ${c}}|${b}}`, ans: `${v} = ${k * k}${w}^2 - ${c}`, w: [`${k}${w} = #{${v} + ${c}}`, 'Kuasaduakan kedua-dua belah.', `${k * k}${w}^2 = ${v} + ${c}`], wr: [`${v} = ${k}${w}^2 - ${c}`, `${v} = ${k * k}${w}^2 + ${c}`, `${v} = ${k * k}${w} - ${c}`] }; },
  r => { const [f, k] = r.p(['fk', 'mn', 'pq', 'hx']), [a, b, c] = r.p([[5, 4, 7], [3, 2, 5], [7, 3, 4], [2, 5, 9]]); return { t: k, f: `{${a}|${b}}${f} = {${a}|#{${k} - ${c}}}`, ans: `${k} = {${b * b}|${f}^2} + ${c}`, w: [`Bahagikan kedua-dua belah dengan ${a}: $${'{' + f + '|' + b + '}'} = {1|#{${k} - ${c}}}$`, `#{${k} - ${c}} = {${b}|${f}}`, 'Kuasaduakan kedua-dua belah.', `${k} - ${c} = {${b * b}|${f}^2}`], wr: [`${k} = {${b * b}|${f}^2} - ${c}`, `${k} = {${b}|${f}^2} + ${c}`, `${k} = {${f}^2|${b * b}} + ${c}`] }; },
  r => { const [m, p, q] = r.p(['mpq', 'yab', 'whk', 'txy']), a = r.p([2, 3, 5, 6]); return { t: q, lb: `$${p}$ lebih besar daripada $${q}$.`, f: `${m} = {1|${a}}(${p} - ${q})^2`, ans: `${q} = ${p} - #{${a}${m}}`, w: [`${a}${m} = (${p} - ${q})^2`, `Puncakuasaduakan kedua-dua belah: $${p} - ${q} = #{${a}${m}}$`, `-${q} = #{${a}${m}} - ${p}`], wr: [`${q} = #{${a}${m}} - ${p}`, `${q} = ${p} + #{${a}${m}}`, `${q} = ${p} - {#{${m}}|${a}}`] }; }
];
const ruSyarat = d => (d.pos ? RUPOS(d.pos) : d.lb ? ' Diberi ' + d.lb : '');
const ruKerja = w => w.map(x => (/[a-z]{3}|\$/.test(x) ? x : `$${x}$`));
const ruTukar = (senarai, r, i) => { const d = senarai[i == null ? r.i(0, senarai.length - 1) : i % senarai.length](r); return ruQ({ q: `Ungkapkan $${d.t}$ sebagai perkara rumus.${ruSyarat(d)}<br>$${d.f}$`, ans: `$${d.ans}$`, work: ruKerja(d.w).concat([`Maka, $${d.ans}$`]) }); };
RU.tukarA = (r, i) => ruTukar(RUTA, r, i);
RU.tukarB = (r, i) => ruTukar(RUTB, r, i);
RU.tukarC = (r, i) => ruTukar(RUTC, r, i);

/* =================== 3.1.2 · mudah =================== */
RU.adakah = (r, i) => {
  const [y, x] = r.p(['yx', 'pq', 'mn', 'hk']), a = r.i(2, 9), b = r.i(2, 9), o = ruIkut(r, i, [
    [`${a}${y} = ${x} + ${b}`, 0, `Pekali bagi $${y}$ ialah ${a}, bukan 1.`, `${y} = {${x} + ${b}|${a}}`],
    [`${y} = ${a}${x} - ${b}`, 1, `$${y}$ mempunyai pekali 1 dan diungkapkan dalam sebutan $${x}$.`, ''],
    [`${y} = ${a}${x} + ${b}${y}`, 0, `$${y}$ masih terdapat di sebelah kanan persamaan.`, ''],
    [`-${y} = ${a} + ${b}${x}`, 0, `Pekali bagi $${y}$ ialah −1, bukan 1.`, `${y} = -${a} - ${b}${x}`],
    [`${y} = {${x}|${a}} + ${b}`, 1, `$${y}$ mempunyai pekali 1 dan diungkapkan dalam sebutan $${x}$.`, '']]);
  return ruQ({ q: `Adakah $${y}$ perkara rumus bagi $${o[0]}$? Berikan sebab untuk jawapan anda.`, ans: `${o[1] ? 'Ya' : 'Bukan'}. ${o[2]}`, work: ['Pekali bagi perkara rumus mesti bernilai 1, dan perkara rumus hanya terdapat di sebelah persamaan itu sahaja.'.replace('hanya terdapat di sebelah persamaan itu sahaja', 'tidak terdapat di kedua-dua belah persamaan'), o[2]].concat(o[3] ? [`Jika $${y}$ dijadikan perkara rumus, $${o[3]}$`] : []) });
};
RU.lengkap = (r, i) => {
  const [y, x] = r.p(['yx', 'pq', 'mn', 'wt', 'ab']), a = r.i(2, 9), b = r.i(2, 12), o = ruIkut(r, i, [
    [`${y} = ${a}${x} - ${b}`, [`${a}${x} = ${y} + ___`, `${x} = {${y} + ${b}|___}`], [b, a]],
    [`${y} = ${a}${x} + ${b}`, [`${a}${x} = ${y} - ___`, `${x} = {${y} - ${b}|___}`], [b, a]],
    [`${y} = {${x} + ${b}|${a}}`, [`___${y} = ${x} + ${b}`, `${x} = ${a}${y} - ___`], [a, b]],
    [`${y} = {${x}|${a}} - ${b}`, [`${y} + ___ = {${x}|${a}}`, `${x} = ___(${y} + ${b})`], [b, a]]]);
  let k = 0; const isi = o[1].map(s => s.replace('___', () => o[2][k++]));
  return ruQ({ q: `Lengkapkan jalan kerja untuk mengungkapkan $${x}$ sebagai perkara rumus.<br>$${o[0]}$<br>${o[1].map(s => `$${s.replace('___', '☐')}$`).join('<br>')}`, ans: `${o[2][0]} dan ${o[2][1]}`, work: isi.map(s => `$${s}$`) });
};
const RUBENTUK = [
  r => { const [a, b] = r.p(['ab', 'mn', 'xy']); return { q: `Perimeter, $P$ cm, bagi segi tiga sama kaki dalam gambar rajah ialah $P = ${a} + 2${b}$.<br>Ungkapkan $${b}$ sebagai perkara rumus.`, ans: `$${b} = {P - ${a}|2}$`, work: [`$${a} + 2${b} = P$`, `$2${b} = P - ${a}$`, `Maka, $${b} = {P - ${a}|2}$`], fig: ruRajah.kaki(`${a} cm`, `${b} cm`) }; },
  r => { const [a, t] = r.p(['at', 'bh', 'xy']); return { q: `Luas, $L$ cm², bagi segi tiga dalam gambar rajah ialah $L = {1|2}${a}${t}$.<br>Ungkapkan $${t}$ sebagai perkara rumus.`, ans: `$${t} = {2L|${a}}$`, work: [`$2L = ${a}${t}$`, `Bahagikan kedua-dua belah dengan $${a}$.`, `Maka, $${t} = {2L|${a}}$`], fig: ruRajah.tiga(`${a} cm`, `${t} cm`) }; },
  r => { const [p, l] = r.p(['pl', 'mn', 'xy']); return { q: `Perimeter, $K$ cm, bagi segi empat tepat dalam gambar rajah ialah $K = 2${p} + 2${l}$.<br>Ungkapkan $${p}$ sebagai perkara rumus.`, ans: `$${p} = {K - 2${l}|2}$`, work: [`$2${p} + 2${l} = K$`, `$2${p} = K - 2${l}$`, `Maka, $${p} = {K - 2${l}|2}$`], fig: ruRajah.tepat(`${p} cm`, `${l} cm`) }; }
];
RU.bentuk = (r, i) => ruPilih(RUBENTUK, r, i);

/* =================== 3.1.2 · sederhana =================== */
const RUSILAP2 = [
  r => { const [y, x] = r.p(['yx', 'pq', 'wt']), [a, b] = r.p([[3, 6], [4, 7], [5, 2], [2, 9]]); return { b: 0, t: x, L: [`${y} = ${a}${x} + ${b}`, `${y} + ${b} = ${a}${x}`, `${x} = {${y} + ${b}|${a}}`], s: `Pada langkah kedua, ${b} perlu ditolak daripada kedua-dua belah, bukan ditambah.`, j: `${x} = {${y} - ${b}|${a}}` }; },
  r => { const [y, x] = r.p(['Ax', 'yp', 'wv']), a = r.p([4, 9, 2, 5]); return { b: 0, t: x, pos: [x], L: [`${y} = ${a}${x}^2`, `#{${y}} = ${a}${x}`, `${x} = {#{${y}}|${a}}`], s: `Kedua-dua belah perlu dibahagi dengan ${a} dahulu sebelum dipuncakuasaduakan.`, j: `${x} = #{{${y}|${a}}}` }; },
  r => { const [y, x] = r.p(['mn', 'yx', 'pk']), [a, b] = r.p([[3, 5], [2, 7], [4, 3], [6, 1]]); return { b: 0, t: x, L: [`${y} = ${a}(${x} - ${b})`, `{${y}|${a}} = ${x} - ${b}`, `${x} = {${y}|${a}} - ${b}`], s: `Pada langkah ketiga, ${b} perlu ditambah pada kedua-dua belah, bukan ditolak.`, j: `${x} = {${y}|${a}} + ${b}` }; },
  r => { const [y, x] = r.p(['ab', 'hk', 'yx']), a = r.p([3, 5, 7, 4]); return { b: 1, t: x, L: [`${y} = #{${x} + ${a}}`, `${y}^2 = ${x} + ${a}`, `${x} = ${y}^2 - ${a}`] }; }
];
RU.silap2 = (r, i) => { const d = RUSILAP2[i == null ? r.i(0, 3) : i % 4](r), N = r.p(RUNAMA); return ruQ({ q: `${N} mengungkapkan $${d.t}$ sebagai perkara rumus seperti yang berikut.${d.pos ? RUPOS(d.pos) : ''}<br>$${d.L[0]}$<br>$${d.L[1]}$<br>$${d.L[2]}$<br>Adakah jalan kerja ${N} betul? Berikan sebab untuk jawapan anda.`, ans: d.b ? 'Betul. Operasi yang sama dilakukan pada kedua-dua belah persamaan dalam setiap langkah.' : `Tidak betul. ${d.s}<br>$${d.j}$`, work: d.b ? [`Kuasaduakan kedua-dua belah: $${d.L[1]}$`, `Tolak pemalar daripada kedua-dua belah: $${d.L[2]}$`] : [d.s, `Jawapan yang betul ialah $${d.j}$.`] }); };
const RUSAINS = [
  () => ({ c: 'Laju akhir sebuah objek, $v$, diberi oleh rumus $v = u + at$, dengan $u$ ialah laju awal, $a$ ialah pecutan dan $t$ ialah masa.', t: 'a', ans: 'a = {v - u|t}', w: ['$u + at = v$', '$at = v - u$'] }),
  () => ({ c: 'Isi padu sebuah silinder, $V$, diberi oleh rumus $V = πj^2t$, dengan $j$ ialah jejari dan $t$ ialah tinggi.', t: 'j', ans: 'j = #{{V|πt}}', w: ['$πj^2t = V$', '$j^2 = {V|πt}$', 'Jejari ialah nilai positif.'] }),
  () => ({ c: 'Suhu dalam darjah Fahrenheit, $F$, dan suhu dalam darjah Celsius, $C$, dihubungkan oleh rumus $F = {9|5}C + 32$.', t: 'C', ans: 'C = {5(F - 32)|9}', w: ['${9|5}C = F - 32$', '$9C = 5(F - 32)$'] }),
  () => ({ c: 'Luas sebuah trapezium, $L$, diberi oleh rumus $L = {1|2}(a + b)t$, dengan $a$ dan $b$ ialah panjang dua sisi yang selari dan $t$ ialah tinggi.', t: 'a', ans: 'a = {2L|t} - b', w: ['$2L = (a + b)t$', '$a + b = {2L|t}$'] }),
  () => ({ c: 'Luas sebuah bulatan, $L$, diberi oleh rumus $L = πj^2$, dengan $j$ ialah jejari bulatan.', t: 'j', ans: 'j = #{{L|π}}', w: ['$πj^2 = L$', '$j^2 = {L|π}$', 'Jejari ialah nilai positif.'] }),
  () => ({ c: 'Purata tiga nombor, $m$, diberi oleh rumus $m = {a + b + c|3}$, dengan $a$, $b$ dan $c$ ialah tiga nombor itu.', t: 'c', ans: 'c = 3m - a - b', w: ['$3m = a + b + c$', '$c = 3m - a - b$'] })
];
RU.sains = (r, i) => { const d = RUSAINS[i == null ? r.i(0, 5) : i % 6](); return ruQ({ q: `${d.c}<br>Ungkapkan $${d.t}$ sebagai perkara rumus.`.replace(/^/, '<span class="qj">') + '</span>', ans: `$${d.ans}$`, work: d.w.concat([`Maka, $${d.ans}$`]) }); };

/* =================== 3.1.2 · sukar =================== */
const RUK2 = [
  r => { const [a, b, n] = r.p([[80, 12, 15], [50, 9, 20], [120, 15, 12], [60, 8, 25]]), J = a + b * n; return { q: ruJ(`Kos menyewa sebuah dewan ialah RM${a}. Kos makanan bagi setiap tetamu ialah RM${b}.`, 'Tulis rumus bagi jumlah kos, RM$K$, untuk $n$ orang tetamu.', 'Ungkapkan $n$ sebagai perkara rumus.', `Jumlah kos suatu majlis ialah RM${J}. Berapakah bilangan tetamu yang hadir?`), ans: ruA(`$K = ${a} + ${b}n$`, `$n = {K - ${a}|${b}}$`, `${n} orang tetamu`), work: [`$K = ${a} + ${b}n$`, `$${b}n = K - ${a}$, maka $n = {K - ${a}|${b}}$`, `$n = {${J} - ${a}|${b}} = {${b * n}|${b}} = ${n}$`] }; },
  r => { const s = r.p([6, 8, 9, 12, 15]); return { q: ruJ('Luas sebuah segi empat sama ialah $L$ cm² dan perimeternya ialah $P$ cm.', 'Ungkapkan panjang sisi segi empat sama itu dalam sebutan $L$.', 'Seterusnya, ungkapkan $P$ dalam sebutan $L$.', `Hitung perimeter segi empat sama itu jika luasnya ialah ${s * s} cm².`), ans: ruA('Panjang sisi = $#{L}$ cm', '$P = 4#{L}$', `${4 * s} cm`), work: ['Luas = panjang sisi × panjang sisi, maka panjang sisi = $#{L}$ cm', 'Perimeter = 4 × panjang sisi, maka $P = 4#{L}$', `$P = 4#{${s * s}} = 4(${s}) = ${4 * s}$`] }; },
  r => { const [a, b, c] = r.p([[72, 85, 80], [68, 74, 75], [90, 81, 85], [64, 77, 72]]), x = 3 * c - a - b; return { q: ruJ('Markah Arvind dalam tiga ujian Matematik ialah $p$, $q$ dan $r$. Purata markahnya ialah $m$.', 'Tulis rumus bagi $m$ dalam sebutan $p$, $q$ dan $r$.', 'Ungkapkan $r$ sebagai perkara rumus.', `Arvind mendapat ${a} markah dan ${b} markah dalam dua ujian yang pertama. Berapakah markah yang perlu diperolehnya dalam ujian ketiga supaya puratanya ialah ${c} markah?`), ans: ruA('$m = {p + q + r|3}$', '$r = 3m - p - q$', `${x} markah`), work: ['Purata = jumlah markah ÷ bilangan ujian', '$3m = p + q + r$, maka $r = 3m - p - q$', `$r = 3(${c}) - ${a} - ${b} = ${3 * c} - ${a + b} = ${x}$`] }; },
  r => { const j = r.p([7, 14, 21]), t = r.p([5, 8, 10, 12]), V = 22 * j * j * t / 7; return { q: ruJ('Sebuah bekas berbentuk silinder mempunyai jejari $j$ cm, tinggi $t$ cm dan isi padu $V$ cm³.', 'Tulis rumus bagi $V$ dalam sebutan $j$ dan $t$.', 'Ungkapkan $j$ sebagai perkara rumus.', `Hitung jejari bekas itu jika isi padunya ialah ${ruN(V)} cm³ dan tingginya ialah ${t} cm. Gunakan $π = {22|7}$.`), ans: ruA('$V = πj^2t$', '$j = #{{V|πt}}$', `${j} cm`), work: ['Isi padu silinder = luas tapak × tinggi, maka $V = πj^2t$', '$j^2 = {V|πt}$, maka $j = #{{V|πt}}$', `$j^2 = ${ruN(V)} ÷ ({22|7} * ${t}) = ${j * j}$`, `$j = #{${j * j}} = ${j}$`] }; }
];
RU.k2 = (r, i) => ruPilih(RUK2, r, i);
RU.k2setara = r => {
  const [y, x] = r.p(['yx', 'pq', 'mn', 'hk']), [a, b, c] = r.p([[2, 3, 5], [3, 4, 6], [2, 5, 8], [4, 3, 2]]), N = r.p([['Aina', 'Wei Jie', 'Kavitha'], ['Hakim', 'Mei Xin', 'Arvind']]), g = ruG(c, a);
  const P = [[`${x} = {${b}${y} - ${c}|${a}}`, 1], [`${x} = {${b}|${a}}${y} - ${c}`, 0], [`${x} = {${b}|${a}}${y} - ${ruPc(c, a)}`, 1]], t = r.p([[0, 1, 2], [1, 0, 2], [2, 0, 1], [1, 2, 0]]), ok = N.filter((_, i) => P[t[i]][1]);
  return ruQ({ q: ruJ(`Tiga orang murid mengungkapkan $${x}$ sebagai perkara rumus bagi $${b}${y} = ${a}${x} + ${c}$. Jadual menunjukkan jawapan mereka.<br>Siapakah yang memberikan jawapan yang betul? Berikan sebab untuk jawapan anda.`), ans: `${ruList(ok)}. Kedua-dua jawapan itu setara kerana setiap sebutan bagi $${b}${y} - ${c}$ dibahagi dengan ${a}.`, work: [`$${a}${x} = ${b}${y} - ${c}$`, `$${x} = {${b}${y} - ${c}|${a}}$`, `$= {${b}|${a}}${y} - ${ruPc(c, a)}$`, `${N.find(n => !ok.includes(n))} tidak membahagikan ${c} dengan ${a}.`], fig: ruTbl(['Murid', 'Jawapan'], N.map((n, i) => [n, `$${P[t[i]][0]}$`])) });
};

/* =================== 3.1.3 · mudah =================== */
RU.ganti = r => {
  const [w, t, u] = r.p(['wtu', 'ypq', 'kmn', 'Txy', 'cab']), a = r.i(2, 9), b = r.i(2, 7), tk = r.p([1, -1]); let x, y; do { x = r.i(-6, 8); y = r.i(-6, 8); } while (!x || !y);
  const v = a * x + tk * b * y, S = tk > 0 ? '+' : '-';
  return ruQ({ q: `Diberi $${w} = ${a}${t} ${S} ${b}${u}$, hitung nilai $${w}$ apabila $${t} = ${x}$ dan $${u} = ${y}$.`, ans: `$${w} = ${ruN(v)}$`, work: [`Gantikan $${t} = ${x}$ dan $${u} = ${y}$ ke dalam rumus.`, `$${w} = ${a}(${x}) ${S} ${b}(${y})$`, `$= ${a * x} ${ruSg(tk * b * y)}$`, `$= ${ruN(v)}$`] });
};
RU.ganti2 = (r, i) => {
  const [y, x] = r.p(['yx', 'pq', 'sn', 'kh']), a = r.i(2, 6), b = r.i(1, 9), o = ruIkut(r, i, [
    () => { const v = r.p([-5, -4, -3, -2, 3, 4, 5]); return [`${y} = ${a}${x}^2 - ${b}`, v, a * v * v - b, [`${y} = ${a}(${v})^2 - ${b}`, `= ${a}(${v * v}) - ${b}`]]; },
    () => { const k = r.i(2, 9), v = a * k - b; return [`${y} = {${x} + ${b}|${a}}`, v, k, [`${y} = {${v} + ${b}|${a}}`, `= {${v + b}|${a}}`]]; },
    () => { const k = r.i(2, 9), v = k * k - b; return [`${y} = #{${x} + ${b}}`, v, k, [`${y} = #{${v} + ${b}}`, `= #{${k * k}}`]]; },
    () => { let v; do v = r.i(-6, 9); while (!v || v === b); return [`${y} = ${a}(${x} - ${b})`, v, a * (v - b), [`${y} = ${a}(${v} - ${b})`, `= ${a}(${v - b})`]]; },
    () => { const v = r.p([1, 2, 3, 4, 6]), c = v * r.i(2, 6); return [`${y} = {${c}|${x}} + ${b}`, v, c / v + b, [`${y} = {${c}|${v}} + ${b}`, `= ${c / v} + ${b}`]]; }])();
  return ruQ({ q: `Diberi $${o[0]}$, hitung nilai $${y}$ apabila $${x} = ${o[1]}$.`, ans: `$${y} = ${o[2]}$`, work: [`Gantikan $${x} = ${o[1]}$ ke dalam rumus.`, ...o[3].map(s => `$${s}$`), `$= ${o[2]}$`] });
};
RU.cari = r => {
  const [c, d, e] = r.p(['cde', 'yxk', 'pqr', 'mnt']), a = r.i(2, 8), b = r.i(2, 12); let v; do v = r.i(-6, 9); while (!v);
  if (r.i(0, 1)) { const y = a * v + b; return ruQ({ q: `Diberi $${c} = ${a}${d} + ${b}$, hitung nilai $${d}$ apabila $${c} = ${y}$.`, ans: `$${d} = ${v}$`, work: [`Gantikan $${c} = ${y}$ ke dalam rumus.`, `$${y} = ${a}${d} + ${b}$`, `$${a}${d} = ${y} - ${b} = ${y - b}$`, `$${d} = {${y - b}|${a}} = ${v}$`] }); }
  const k = r.i(2, 6), u = r.i(2, 5), y = a * v - k * u;
  return ruQ({ q: `Diberi $${c} = ${a}${d} - ${k}${e}$, hitung nilai $${d}$ apabila $${c} = ${y}$ dan $${e} = ${u}$.`, ans: `$${d} = ${v}$`, work: [`Gantikan $${c} = ${y}$ dan $${e} = ${u}$ ke dalam rumus.`, `$${a}${d} - ${k}(${u}) = ${y}$`, `$${a}${d} = ${y} + ${k * u} = ${y + k * u}$`, `$${d} = {${y + k * u}|${a}} = ${v}$`] });
};
RU.nilai = r => {
  const [y, x] = r.p(['yx', 'qp', 'nm', 'th']), a = r.i(2, 7), b = r.i(1, 9), k = r.p([1, -1]), X = r.p([[-2, 0, 3, 5], [-1, 2, 4, 6], [-3, 1, 4, 7], [0, 2, 5, 8]]), Y = X.map(v => a * v + k * b), f = `${y} = ${a}${x} ${k > 0 ? '+' : '-'} ${b}`;
  return ruQ({ q: `Lengkapkan jadual berdasarkan rumus $${f}$.`, ans: `Apabila $${x} = ${X[0]}$, $${y} = ${Y[0]}$<br>Apabila $${x} = ${X[2]}$, $${y} = ${Y[2]}$<br>Apabila $${y} = ${Y[3]}$, $${x} = ${X[3]}$`, work: [`$${y} = ${a}(${X[0]}) ${k > 0 ? '+' : '-'} ${b} = ${Y[0]}$`, `$${y} = ${a}(${X[2]}) ${k > 0 ? '+' : '-'} ${b} = ${Y[2]}$`, `$${Y[3]} = ${a}${x} ${k > 0 ? '+' : '-'} ${b}$, maka $${x} = {${Y[3]} ${k > 0 ? '-' : '+'} ${b}|${a}} = ${X[3]}$`], fig: ruTbl([`$${x}$`, X[0], X[1], X[2], ''].map(v => typeof v === 'number' ? `$${v}$` : v), [[`$${y}$`, '', `$${Y[1]}$`, '', `$${Y[3]}$`]]) });
};
const RUHM = [
  r => { const [a, b, h] = r.p([[10, 20, 6], [12, 30, 8], [9, 15, 7], [11, 25, 5]]); return { q: `Upah sehari seorang pekerja sambilan, RM$G$, dihitung dengan rumus $G = ${a}h + ${b}$, dengan $h$ ialah bilangan jam bekerja. Hitung upah pekerja itu jika dia bekerja selama ${h} jam.`, ans: ruRM(a * h + b), work: [`Gantikan $h = ${h}$ ke dalam rumus.`, `$G = ${a}(${h}) + ${b} = ${a * h} + ${b} = ${a * h + b}$`] }; },
  r => { const C = r.p([25, 30, 35, 40, 100, 15]), F = 9 * C / 5 + 32; return { q: `Suhu dalam darjah Fahrenheit, $F$, diberi oleh rumus $F = {9|5}C + 32$, dengan $C$ ialah suhu dalam darjah Celsius. Tukarkan ${C}°C kepada darjah Fahrenheit.`, ans: `${F}°F`, work: [`Gantikan $C = ${C}$ ke dalam rumus.`, `$F = {9|5}(${C}) + 32 = ${9 * C / 5} + 32 = ${F}$`] }; },
  r => { const j = r.p([7, 14, 21, 28]), L = 22 * j * j / 7; return { q: `Luas sebuah bulatan, $L$ cm², diberi oleh rumus $L = πj^2$, dengan $j$ cm ialah jejari bulatan. Hitung luas bulatan yang berjejari ${j} cm. Gunakan $π = {22|7}$.`, ans: `${ruN(L)} cm²`, work: [`Gantikan $j = ${j}$ ke dalam rumus.`, `$L = {22|7} * ${j}^2 = ${ruN(L)}$`] }; },
  r => { const [M, a, t] = r.p([[300, 12, 15], [240, 8, 20], [450, 15, 12], [180, 6, 25]]); return { q: `Isi padu air di dalam sebuah tangki, $V$ liter, selepas $t$ minit diberi oleh rumus $V = ${M} - ${a}t$. Hitung isi padu air yang tinggal selepas ${t} minit.`, ans: `${M - a * t} liter`, work: [`Gantikan $t = ${t}$ ke dalam rumus.`, `$V = ${M} - ${a}(${t}) = ${M} - ${a * t} = ${M - a * t}$`] }; }
];
RU.harianM = (r, i) => ruPilih(RUHM, r, i);

/* =================== 3.1.3 · sederhana =================== */
const ruDua = (f, a, b, work) => ({ q: `Diberi $${f}$, hitung<span class="bh"><b>(a)</b> ${a[0]}</span><span class="bh"><b>(b)</b> ${b[0]}</span>`, ans: ruA(`$${a[1]}$`, `$${b[1]}$`), work });
const RUDUA = [
  r => { const [p, q] = r.p(['pq', 'mn', 'hk']), [a, b, c, q1, q2] = r.p([[4, 18, 5, 2, -6], [3, 20, 4, 2, 5], [2, 15, 3, 1, 7], [5, 21, 2, 3, -2]]), p1 = (b - c * q1) / a, p2 = (b - c * q2) / a; return ruDua(`${a}${p} = ${b} - ${c}${q}`, [`nilai $${p}$ apabila $${q} = ${q1}$`, `${p} = ${p1}`], [`nilai $${q}$ apabila $${p} = ${p2}$`, `${q} = ${q2}`], [`$${a}${p} = ${b} - ${c}(${q1}) = ${b - c * q1}$, maka $${p} = ${p1}$`, `$${a}(${p2}) = ${b} - ${c}${q}$`, `$${c}${q} = ${b} - ${a * p2} = ${b - a * p2}$, maka $${q} = ${q2}$`.replace('- -', '+ ')]); },
  r => { const [m, n] = r.p(['mn', 'xy', 'pk']), [a, b, k, n1, n2] = r.p([[3, 2, 4, -9, 6], [4, 3, 5, -8, 2], [5, 2, 3, -5, 10], [5, 3, 2, -10, 5]]), F = v => b * v + a * k; return ruDua(`{1|${a}}${m} = {${b}|${a}}${n} + ${k}`, [`nilai $${m}$ apabila $${n} = ${n1}$`, `${m} = ${F(n1)}`], [`nilai $${n}$ apabila $${m} = ${F(n2)}$`, `${n} = ${n2}`], [`Darabkan setiap sebutan dengan ${a}: $${m} = ${b}${n} + ${a * k}$`, `$${m} = ${b}(${n1}) + ${a * k} = ${F(n1)}$`, `$${F(n2)} = ${b}${n} + ${a * k}$, maka $${n} = {${F(n2)} - ${a * k}|${b}} = ${n2}$`]); },
  r => { const [c, m1, n1, m2, n2] = r.p([[5, 1, 3, 25, 5], [1, 4, 3, 36, 5], [4, 9, 4, 64, 6], [9, 16, 5, 100, 7], [5, 25, 5, 121, 7]]), s1 = Math.sqrt(m1); const o = ruDua(`#{4m} = {n^2 - ${c}|2}`, [`nilai $n$ apabila $m = ${m1}$, dengan $n$ ialah nombor positif`, `n = ${n1}`], [`nilai $m$ apabila $n = ${n2}$`, `m = ${m2}`], [`$#{4(${m1})} = {n^2 - ${c}|2}$`, `$${2 * s1} * 2 = n^2 - ${c}$, maka $n^2 = ${n1 * n1}$ dan $n = ${n1}$`, `$#{4m} = {${n2}^2 - ${c}|2} = ${(n2 * n2 - c) / 2}$`, `Kuasaduakan kedua-dua belah: $4m = ${((n2 * n2 - c) / 2) ** 2}$, maka $m = ${m2}$`]); return o; },
  r => { const [k, y] = r.p([[4, 2], [3, 4], [2, 3], [5, 1]]), [m1, z] = r.p([[1, 3], [2, 3], [1, 4], [2, 5]]); return ruDua(`m = {1|${k}}(p - q)^2`, [`nilai $m$ apabila $p = ${2 * k * m1 + y}$ dan $q = ${y}$`, `m = ${4 * k * m1 * m1}`], [`nilai $p$ apabila $m = ${k * z * z}$ dan $q = ${y}$, dengan $p$ lebih besar daripada $q$`, `p = ${k * z + y}`], [`$m = {1|${k}}(${2 * k * m1 + y} - ${y})^2 = {1|${k}}(${2 * k * m1})^2 = ${4 * k * m1 * m1}$`, `$(p - ${y})^2 = ${k * z * z} * ${k} = ${ruN(k * k * z * z)}$`, `$p - ${y} = ${k * z}$, maka $p = ${k * z + y}$`]); }
];
RU.dua = (r, i) => ruPilih(RUDUA, r, i);
const ruTiga = (f, S, work) => ({ q: `Diberi $${f}$, hitung${S.map((s, i) => `<span class="bh"><b>(${'abc'[i]})</b> ${s[0]}</span>`).join('')}`, ans: ruA(...S.map(s => `$${s[1]}$`)), work });
const RUTIGA = [
  r => { const [u, v, s] = r.p(['urs', 'pqk', 'xyz']), [a, b, T] = r.p([[3, 4, [[6, 5, -2], [5, 3, 3], [2, 1, 2]]], [2, 5, [[4, 2, -2], [7, 3, -1], [6, 1, 7]]], [5, 2, [[3, 6, 3], [2, 4, 2], [4, 9, 2]]]]), [A, B, C] = T; return ruTiga(`${a}${u} = ${b}${v} + ${s}`, [[`nilai $${u}$ apabila $${v} = ${A[1]}$ dan $${s} = ${A[2]}$`, `${u} = ${A[0]}`], [`nilai $${v}$ apabila $${u} = ${B[0]}$ dan $${s} = ${B[2]}$`, `${v} = ${B[1]}`], [`nilai $${s}$ apabila $${u} = ${C[0]}$ dan $${v} = ${C[1]}$`, `${s} = ${C[2]}`]], [`$${a}${u} = ${b}(${A[1]}) ${ruSg(A[2])} = ${a * A[0]}$, maka $${u} = ${A[0]}$`, `$${a}(${B[0]}) = ${b}${v} ${ruSg(B[2])}$, $${b}${v} = ${b * B[1]}$, maka $${v} = ${B[1]}$`, `$${a}(${C[0]}) = ${b}(${C[1]}) + ${s}$, maka $${s} = ${a * C[0]} - ${b * C[1]} = ${C[2]}$`]); },
  r => { const P = (q, x) => 4 * q / 3 - x / 2, [q1, r1, q2, r2, q3, r3] = r.p([[3, 8, 6, -4, 9, 12], [6, 4, 3, -8, 12, 8], [9, 4, 6, 12, 3, -12]]), p = [P(q1, r1), P(q2, r2), P(q3, r3)]; return ruTiga('{1|2}p = {2|3}q - {1|4}r', [[`nilai $p$ apabila $q = ${q1}$ dan $r = ${r1}$`, `p = ${p[0]}`], [`nilai $q$ apabila $r = ${r2}$ dan $p = ${p[1]}$`, `q = ${q2}`], [`nilai $r$ apabila $p = ${p[2]}$ dan $q = ${q3}$`, `r = ${r3}`]], ['Darabkan setiap sebutan dengan 12: $6p = 8q - 3r$', `$6p = 8(${q1}) - 3(${r1}) = ${6 * p[0]}$, maka $p = ${p[0]}$`, `$8q = 6(${p[1]}) + 3(${r2}) = ${8 * q2}$, maka $q = ${q2}$`, `$3r = 8(${q3}) - 6(${p[2]}) = ${3 * r3}$, maka $r = ${r3}$`]); },
  r => { const [t1, u1, t2, u2, t3, u3] = r.p([[-5, 3, 5, 6, 10, 3], [5, -6, 10, 6, 5, 3], [-10, 3, 5, 9, 10, 6]]), S = (t, u) => 2 * (3 * t * t / 5 + u * u / 3), s = [S(t1, u1), S(t2, u2), S(t3, u3)]; return ruTiga('{1|2}s = {3|5}t^2 + {1|3}u^2', [[`nilai $s$ apabila $t = ${t1}$ dan $u = ${u1}$`, `s = ${s[0]}`], [`nilai positif bagi $t$ apabila $u = ${u2}$ dan $s = ${s[1]}$`, `t = ${t2}`], [`nilai positif bagi $u$ apabila $s = ${s[2]}$ dan $t = ${t3}$`, `u = ${u3}`]], [`$` + `{1|2}s = {3|5}(${t1})^2 + {1|3}(${u1})^2 = ${3 * t1 * t1 / 5} + ${u1 * u1 / 3} = ${s[0] / 2}$, maka $s = ${s[0]}$`, `$` + `{3|5}t^2 = ${s[1] / 2} - ${u2 * u2 / 3} = ${3 * t2 * t2 / 5}$, $t^2 = ${t2 * t2}$, maka $t = ${t2}$`, `$` + `{1|3}u^2 = ${s[2] / 2} - ${3 * t3 * t3 / 5} = ${u3 * u3 / 3}$, $u^2 = ${u3 * u3}$, maka $u = ${u3}$`]); }
];
RU.tiga = (r, i) => ruPilih(RUTIGA, r, i);
const RUSILAP3 = [
  (r, N) => { const [a, b, x, y] = r.p([[5, 2, 3, -4], [4, 3, 2, -5], [6, 5, 1, -2], [3, 4, 5, -3]]), s = a * x + b * y, v = a * x - b * y; return { q: `Diberi $w = ${a}t - ${b}u$, $t = ${x}$ dan $u = ${y}$. ${N} menghitung nilai $w$ seperti yang berikut.<br>$w = ${a}(${x}) - ${b * -y}$<br>$= ${s}$<br>Kenal pasti kesilapan ${N}. Seterusnya, hitung nilai $w$ yang betul.`, ans: `$-${b}(${y})$ bersamaan dengan $+${-b * y}$, bukan $-${-b * y}$.<br>$w = ${v}$`, work: [`$w = ${a}(${x}) - ${b}(${y})$`, `$= ${a * x} + ${-b * y}$`, `$= ${v}$`] }; },
  (r, N) => { const [a, x, c] = r.p([[2, -3, 5], [3, -2, 4], [4, -5, 7], [2, -6, 1]]), v = a * x * x + c; return { q: `Diberi $y = ${a}x^2 + ${c}$. ${N} menghitung nilai $y$ apabila $x = ${x}$ seperti yang berikut.<br>$y = (${a * x})^2 + ${c}$<br>$= ${a * a * x * x + c}$<br>Kenal pasti kesilapan ${N}. Seterusnya, hitung nilai $y$ yang betul.`, ans: `Hanya $x$ dikuasaduakan, bukan $${a}x$.<br>$y = ${v}$`, work: [`$y = ${a}(${x})^2 + ${c}$`, `$= ${a}(${x * x}) + ${c}$`, `$= ${v}$`] }; },
  (r, N) => { const [a, b, p, q] = r.p([[3, 6, 12, 2], [4, 8, 28, 5], [2, 10, 18, 4], [5, 15, 25, 2]]); return { q: `Diberi $p = ${a}q + ${b}$. ${N} mencari nilai $q$ apabila $p = ${p}$ seperti yang berikut.<br>$${p} = ${a}q + ${b}$<br>$${ruN(p / a)} = q + ${b}$<br>$q = ${ruN(p / a - b)}$<br>Kenal pasti kesilapan ${N}. Seterusnya, cari nilai $q$ yang betul.`, ans: `${N} tidak membahagikan ${b} dengan ${a}.<br>$q = ${q}$`, work: [`$${a}q = ${p} - ${b} = ${p - b}$`, `$q = {${p - b}|${a}} = ${q}$`] }; }
];
RU.silap3 = (r, i) => ruQ(RUSILAP3[i == null ? r.i(0, 2) : i % 3](r, r.p(RUNAMA)));
const RUHS = [
  r => { const [a, b, j, k] = r.p([[4, 1.5, 12, 20], [3, 2, 9, 16], [5, 1.2, 15, 25], [3, 1.5, 8, 22]]); return { q: ruJ(`Tambang teksi, RM$T$, bagi perjalanan sejauh $j$ km dihitung dengan rumus $T = ${a} + ${ruN(b)}j$.`, `Hitung tambang bagi perjalanan sejauh ${j} km.`, `Puan Aminah membayar tambang sebanyak ${ruRM(a + b * k)}. Berapakah jarak perjalanannya?`), ans: ruA(ruRM(a + b * j), `${k} km`), work: [`$T = ${a} + ${ruN(b)}(${j}) = ${ruN(a + b * j)}$`, `$${ruN(a + b * k)} = ${a} + ${ruN(b)}j$`, `$j = {${ruN(b * k)}|${ruN(b)}} = ${k}$`] }; },
  r => { const [C, D] = r.p([[35, 20], [40, 15], [30, 5], [45, 25]]), F = c => 9 * c / 5 + 32; return { q: ruJ('Suhu dalam darjah Fahrenheit, $F$, dan suhu dalam darjah Celsius, $C$, dihubungkan oleh rumus $F = {9|5}C + 32$.', `Suhu maksimum di sebuah bandar ialah ${C}°C. Tukarkan suhu itu kepada darjah Fahrenheit.`, `Suhu di puncak sebuah bukit ialah ${F(D)}°F. Tukarkan suhu itu kepada darjah Celsius.`), ans: ruA(`${F(C)}°F`, `${D}°C`), work: [`$F = {9|5}(${C}) + 32 = ${9 * C / 5} + 32 = ${F(C)}$`, `$${F(D)} = {9|5}C + 32$`, `$` + `{9|5}C = ${F(D) - 32}$, maka $C = ${F(D) - 32} * {5|9} = ${D}$`] }; },
  r => { const [a, b, p] = r.p([[10, 12, 38], [14, 9, 40], [8, 15, 34], [16, 11, 42]]), k = (p - a) / 2; return { q: ruJ('Gambar rajah menunjukkan sebuah segi tiga sama kaki. Perimeternya, $P$ cm, ialah $P = a + 2b$.', `Hitung nilai $P$ apabila $a = ${a}$ dan $b = ${b}$.`, `Hitung nilai $b$ jika perimeter segi tiga itu ialah ${p} cm dan $a = ${a}$.`), ans: ruA(`$P = ${a + 2 * b}$`, `$b = ${k}$`), work: [`$P = ${a} + 2(${b}) = ${a + 2 * b}$`, `$${p} = ${a} + 2b$`, `$b = {${p} - ${a}|2} = ${k}$`], fig: ruRajah.kaki('a cm', 'b cm') }; },
  r => { const [v, t, d, u] = r.p([[80, 1.5, 300, 100], [90, 2, 240, 80], [60, 2.5, 270, 90], [70, 3, 220, 110]]); return { q: ruJ('Jarak yang dilalui oleh sebuah kereta, $d$ km, diberi oleh rumus $d = vt$, dengan $v$ ialah laju dalam km/j dan $t$ ialah masa dalam jam.', `Hitung jarak yang dilalui jika kereta itu bergerak dengan laju ${v} km/j selama ${t} jam.`, `Berapakah masa yang diambil untuk melalui jarak ${d} km dengan laju ${u} km/j?`), ans: ruA(`${ruN(v * t)} km`, `${ruN(d / u)} jam`), work: [`$d = ${v}(${t}) = ${ruN(v * t)}$`, '$t = {d|v}$', `$t = {${d}|${u}} = ${ruN(d / u)}$`] }; }
];
RU.harianS = (r, i) => ruPilih(RUHS, r, i);

/* =================== 3.1.3 · sukar =================== */
const RUKN = [
  r => { const [w, x, y, w2, x2] = r.p([[3, 4, 11, 5, 6], [4, 5, 19, 2, 7], [2, 7, 9, 6, 3], [5, 6, 29, 3, 8]]), y2 = w2 * (1 + x2) - x2; return ruTiga('w = {x + y|1 + x}', [[`nilai $y$ apabila $w = ${w2}$ dan $x = ${x2}$`, `y = ${y2}`], [`nilai $x$ apabila $w = ${w}$ dan $y = ${y}$`, `x = ${x}`]], [`$${w2}(1 + ${x2}) = ${x2} + y$, maka $y = ${w2 * (1 + x2)} - ${x2} = ${y2}$`, `$${w}(1 + x) = x + ${y}$`, `$${w} + ${w}x = x + ${y}$`, `$${w - 1 === 1 ? '' : w - 1}x = ${y - w}$, maka $x = ${x}$`]); },
  r => { const [a, A, B, C] = r.p([[2, [1, 8, 100], [2, 5, 169], [3, 1, 325]], [1, [4, 5, 169], [1, 4, 25], [3, 12, 225]], [4, [1, 5, 169], [0.5, 8, 100], [2, 1, 577]]]), k = 9 * a * a; return ruTiga(`${ruCo(a, 'b')} = #{{c - d^2|9}}`, [[`nilai $b$ jika $c = ${A[2]}$ dan $d = ${A[1]}$`, `b = ${A[0]}`], [`nilai $c$ jika $b = ${C[0]}$ dan $d = ${C[1]}$`, `c = ${C[2]}`], [`nilai positif bagi $d$ jika $b = ${B[0]}$ dan $c = ${B[2]}$`, `d = ${B[1]}`]], [`$${ruCo(a, 'b')} = #{{${A[2]} - ${A[1] ** 2}|9}} = #{${(A[2] - A[1] ** 2) / 9}} = ${a * A[0]}$, maka $b = ${A[0]}$`, `Kuasaduakan kedua-dua belah: $${a * a === 1 ? '' : a * a}b^2 = {c - d^2|9}$, maka $c = ${k}b^2 + d^2$`, `$c = ${k}(${C[0]})^2 + ${C[1]}^2 = ${C[2]}$`, `$d^2 = c - ${k}b^2 = ${B[2]} - ${k}(${B[0]})^2 = ${B[1] ** 2}$, maka $d = ${B[1]}$`]); },
  r => { const q = r.p([1, 3, 2, 4]), [ps, Q] = r.p([['-1', [1, 5]], ['-{1|2}', [1, 2]], ['-{1|3}', [1, 1]], ['-{1|4}', [2, 1]]]), kq = { '-1': '6', '-{1|2}': '3', '-{1|3}': '2', '-{1|4}': '{3|2}' }[ps]; return ruTiga('-2p = {q + 1|r + q}', [[`nilai $p$ jika $q = ${q}$ dan $r = 3q$`, `p = ${ruPc(-(q + 1), 8 * q)}`], [`nilai $q$ jika $p = ${ps}$ dan $r = 2q$`, `q = ${ruPc(Q[0], Q[1])}`]], [`Apabila $q = ${q}$, $r = 3(${q}) = ${3 * q}$`, `$-2p = {${q} + 1|${3 * q} + ${q}} = ${ruPc(q + 1, 4 * q)}$, maka $p = ${ruPc(-(q + 1), 8 * q)}$`, `Gantikan $p = ${ps}$ dan $r = 2q$: $-2(${ps}) = {q + 1|3q}$`, `$${kq === '6' ? '6q' : kq + 'q'} = q + 1$, maka $q = ${ruPc(Q[0], Q[1])}$`]); }
];
RU.k3nilai = (r, i) => ruPilih(RUKN, r, i);
const RUK3A = [
  r => { const [k, x, W, B, n] = r.p([[3, 6, 40, 10, 4], [3, 8, 50, 10, 3], [2, 10, 50, 10, 4], [4, 5, 50, 20, 5]]), W2 = 2 * x + k * x * n, KK = { 2: 'dua', 3: 'tiga', 4: 'empat' }[k]; return { q: ruJ(`Harga sebuah novel ialah ${KK} kali harga sebuah komik. Dengan wang sebanyak RM${W}, Suria membeli dua buah komik dan sebuah novel. Baki wangnya ialah RM${B}.`, 'Cari harga sebuah komik dan harga sebuah novel.', `Jika Suria mempunyai RM${W2}, berapa buah novelkah yang dapat dibelinya bersama-sama dua buah komik?`), ans: ruA(`Komik: RM${x}, novel: RM${k * x}`, `${n} buah novel`), work: [`Katakan harga sebuah komik ialah RM$x$. Maka, harga sebuah novel ialah RM$${k}x$.`, `$2x + ${k}x + ${B} = ${W}$`, `$${k + 2}x = ${W - B}$, maka $x = ${x}$`, `Katakan $y$ ialah bilangan novel.`, `$2(${x}) + ${k * x}y = ${W2}$`, `$y = {${W2} - ${2 * x}|${k * x}} = ${n}$`] }; },
  r => { const [h, L, s] = r.p([[6, 48, 10], [5, 50, 13], [8, 64, 11], [4, 34, 12]]), y = 2 * L / h - s, x = s - y; return { q: ruJ(`Gambar rajah menunjukkan sebuah trapezium. Luas trapezium itu ialah ${L} cm².<br>Jika $x + y = ${s}$, hitung nilai $x$ dan nilai $y$.`), ans: `$x = ${x}$ dan $y = ${y}$`, work: [`Luas trapezium: $` + `{1|2}(x + 2y)(${h}) = ${L}$`, `$x + 2y = ${2 * L / h}$`, `$x + 2y = (x + y) + y = ${s} + y$`, `$y = ${2 * L / h} - ${s} = ${y}$`, `$x = ${s} - ${y} = ${x}$`], fig: ruRajah.trap('x cm', '2y cm', `${h} cm`) }; },
  r => { const [a, b, c, n, m] = r.p([[100, 15, 20, 20, 30], [60, 12, 18, 10, 25], [120, 14, 20, 20, 15], [90, 16, 22, 15, 10]]), A = a + b * m, B = c * m; return { q: ruJ(`Dua buah kedai menawarkan perkhidmatan mencetak baju kelas. Kedai <i>A</i> mengenakan bayaran tetap RM${a} dan RM${b} bagi setiap helai baju. Kedai <i>B</i> mengenakan bayaran RM${c} bagi setiap helai baju tanpa bayaran tetap.`, 'Tulis rumus bagi jumlah bayaran di Kedai <i>A</i>, RM$P$, dan di Kedai <i>B</i>, RM$Q$, untuk $n$ helai baju.', 'Berapakah bilangan baju jika bayaran di kedua-dua kedai itu adalah sama?', `Kedai yang manakah lebih murah untuk mencetak ${m} helai baju? Tunjukkan pengiraan anda.`), ans: ruA(`$P = ${a} + ${b}n$, $Q = ${c}n$`, `${n} helai`, `Kedai <i>${A < B ? 'A' : 'B'}</i>, kerana RM${Math.min(A, B)} lebih murah daripada RM${Math.max(A, B)}.`), work: [`$P = ${a} + ${b}n$ dan $Q = ${c}n$`, `$${a} + ${b}n = ${c}n$, $${c - b}n = ${a}$, maka $n = ${n}$`, `Kedai <i>A</i>: $P = ${a} + ${b}(${m}) = ${A}$`, `Kedai <i>B</i>: $Q = ${c}(${m}) = ${B}$`] }; }
];
const RUK3B = [
  r => { const [M, k, j, U] = r.p([[120, 2, 5, 150], [90, 3, 7, 110], [200, 4, 9, 100], [150, 2, 6, 90]]), u = j - k, n = (M + U) / u; return { q: ruJ(`Kelab Keusahawanan menjual kek cawan di Hari Kantin. Bayaran sewa gerai ialah RM${M}. Kos membuat sebiji kek cawan ialah RM${k} dan harga jualannya ialah RM${j}.`, 'Tulis rumus bagi keuntungan, RM$U$, jika $n$ biji kek cawan dijual.', `Berapakah bilangan kek cawan yang perlu dijual untuk memperoleh keuntungan sebanyak RM${U}?`), ans: ruA(`$U = ${u}n - ${M}$`, `${n} biji`), work: [`Untung bagi sebiji kek cawan = RM${j} − RM${k} = RM${u}`, `$U = ${u}n - ${M}$`, `$${U} = ${u}n - ${M}$`, `$n = {${U} + ${M}|${u}} = ${n}$`] }; },
  r => { const [a, g, c, d] = r.p([[90, 100, 0.5, 180], [120, 150, 0.4, 250], [80, 80, 0.6, 130], [100, 120, 0.5, 200]]), T = a + c * (d - g); return { q: ruJ(`Bayaran sewa sebuah kereta ialah RM${a} sehari bagi ${g} km yang pertama. Setiap km yang berikutnya dikenakan bayaran ${ruN(c * 100)} sen.`, `Tulis rumus bagi bayaran sehari, RM$B$, jika jarak perjalanan ialah $j$ km dan $j$ lebih daripada ${g}.`, `Encik Tan membayar ${ruRM(T)} bagi sewa sehari. Hitung jarak perjalanannya.`), ans: ruA(`$B = ${a} + ${c}(j - ${g})$`, `${d} km`), work: [`${ruN(c * 100)} sen = ${ruRM(c)}`, `Jarak tambahan = $(j - ${g})$ km, maka $B = ${a} + ${c}(j - ${g})$`, `$${ruN(T)} = ${a} + ${c}(j - ${g})$`, `$j - ${g} = {${ruN(T - a)}|${c}} = ${d - g}$, maka $j = ${d}$`] }; },
  r => { const [x, k, N1] = r.p([[12, 3, 5], [15, 5, 4], [10, 4, 6], [18, 6, 3]]), L = (x + 2 * k) ** 2 - x * x; return { q: ruJ(`Sekeping gambar berbentuk segi empat sama dengan panjang sisi $x$ cm dilekatkan di tengah-tengah sekeping kad yang juga berbentuk segi empat sama. Lebar kad yang tidak dilitupi di setiap tepi gambar ialah ${k} cm.`, 'Tulis rumus bagi panjang sisi kad, $y$ cm, dalam sebutan $x$.', `Luas kad itu ialah ${ruN((x + 2 * k) ** 2)} cm². Hitung nilai $x$.`, 'Hitung luas kad yang tidak dilitupi oleh gambar.'), ans: ruA(`$y = x + ${2 * k}$`, `$x = ${x}$`, `${ruN(L)} cm²`), work: [`Lebar ${k} cm terdapat di kedua-dua belah gambar, maka $y = x + ${2 * k}$`, `$y = #{${(x + 2 * k) ** 2}} = ${x + 2 * k}$`, `$x = ${x + 2 * k} - ${2 * k} = ${x}$`, `Luas yang tidak dilitupi = $${(x + 2 * k) ** 2} - ${x}^2 = ${L}$ cm²`] }; }
];
RU.k3a = (r, i) => ruPilih(RUK3A, r, i);
RU.k3b = (r, i) => ruPilih(RUK3B, r, i);

/* =================== GEN / WG / WSPLAN =================== */
const ruGen = (...k) => k.map(n => () => RU[n](ruRG));
const GEN = {
  '3.1.1': { m: ruGen('kenal', 'bukan', 'nombor', 'geo', 'beli', 'baki'), s: ruGen('situ', 'situ', 'jadual', 'padan', 'silap1'), k: ruGen('k1a', 'k1b', 'k1c') },
  '3.1.2': { m: ruGen('tukarA', 'tukarA', 'tukarA', 'adakah', 'lengkap', 'bentuk'), s: ruGen('tukarB', 'tukarB', 'tukarB', 'silap2', 'sains'), k: ruGen('tukarC', 'k2', 'k2setara') },
  '3.1.3': { m: ruGen('ganti', 'ganti2', 'cari', 'nilai', 'harianM'), s: ruGen('dua', 'tiga', 'silap3', 'harianS'), k: ruGen('k3nilai', 'k3a', 'k3b') }
};
const WG = {};
Object.keys(RU).forEach(n => { WG[n] = i => RU[n](ruRW, i); });
const WSPLAN = {
  '3.1.1': [['m', 'kenal', 2], ['m', 'bukan', 2], ['m', 'nombor', 5], ['m', 'geo', 4], ['m', 'beli', 4], ['m', 'baki', 4], ['s', 'situ', 6], ['s', 'jadual', 2], ['s', 'padan', 1], ['s', 'silap1', 4], ['k', 'k1a', 3], ['k', 'k1b', 3], ['k', 'k1c', 3]],
  '3.1.2': [['m', 'tukarA', 9], ['m', 'adakah', 3], ['m', 'lengkap', 4], ['m', 'bentuk', 3], ['s', 'tukarB', 11], ['s', 'silap2', 4], ['s', 'sains', 4], ['k', 'tukarC', 6], ['k', 'k2', 4], ['k', 'k2setara', 1]],
  '3.1.3': [['m', 'ganti', 5], ['m', 'ganti2', 4], ['m', 'cari', 5], ['m', 'nilai', 2], ['m', 'harianM', 4], ['s', 'dua', 4], ['s', 'tiga', 3], ['s', 'silap3', 3], ['s', 'harianS', 4], ['k', 'k3nilai', 3], ['k', 'k3a', 3], ['k', 'k3b', 3]]
};

/* =================== GAMES =================== */
// pilihan salah = kesilapan lazim; tambahan dijana hanya jika kurang daripada tiga
function ruMcq(q, ans, salahS, lebih) {
  const A = ruX(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(salahS)) { const h = ruX(c); if (seen.has(h)) continue; seen.add(h); w.push(h); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const h = ruX(lebih(k)); if (!seen.has(h)) { seen.add(h); w.push(h); } }
  const opts = shuffle([A, ...w]); return { type: 'mcq', q: ruX(q), fig: '', opts, c: opts.indexOf(A) };
}
const ruMv = (q, h, v, s) => ruMcq(q, `$${h} = ${v}$`, s.filter(x => x !== v && Number.isInteger(x)).map(x => `$${h} = ${x}$`), k => `$${h} = ${v + (k % 2 ? 1 : -1) * Math.ceil(k / 2)}$`);
const CQGEN = {
  tulis: L => {
    const a = ri(2, 6), b = a + ri(1, 4), D = s => `$${s}$`;
    if (L === 0) {
      if (ri(0, 1)) return ruMcq(`Harga sebatang pen ialah RM${a} dan harga sebuah buku ialah RM${b}. Jumlah harga, RM$z$, untuk $x$ batang pen dan $y$ buah buku ialah`, D(`z = ${a}x + ${b}y`), [D(`z = ${b}x + ${a}y`), D(`z = ${a + b}xy`), D(`z = ${a}x - ${b}y`)]);
      const M = pick([50, 60, 80, 100]); return ruMcq(`Hana mempunyai RM${M}. Dia membeli $n$ buah buku yang berharga RM${b} sebuah. Baki wangnya, RM$B$, ialah`, D(`B = ${M} - ${b}n`), [D(`B = ${b}n - ${M}`), D(`B = ${M} + ${b}n`), D(`B = ${M}n - ${b}`)]);
    }
    if (L === 1) {
      if (ri(0, 1)) { const s = pick([40, 50, 60, 80]); return ruMcq(`Harga sebatang pensel ialah ${s} sen dan harga sebuah fail ialah RM${a}. Jumlah harga, RM$J$, untuk $x$ batang pensel dan $y$ buah fail ialah`, D(`J = ${s / 100}x + ${a}y`), [D(`J = ${s}x + ${a}y`), D(`J = ${s}x + ${a * 100}y`), D(`J = ${s / 100}y + ${a}x`)]); }
      const k = pick([24, 30, 40]); return ruMcq(`Sebuah kotak mengandungi ${k} biji oren. ${b} biji daripada $p$ kotak oren rosak dan bakinya dibahagikan sama rata kepada $q$ orang. Bilangan oren bagi setiap orang, $n$, ialah`, D(`n = {${k}p - ${b}|q}`), [D(`n = ${k}p - {${b}|q}`), D(`n = {${k}p + ${b}|q}`), D(`n = q(${k}p - ${b})`)]);
    }
    if (ri(0, 1)) { const c = b + ri(2, 6); return ruMcq(`Bayaran sewa ialah RM${c} bagi satu jam yang pertama dan RM${b} bagi setiap jam yang berikutnya. Bayaran, RM$p$, untuk $h$ jam ialah`, D(`p = ${b}h + ${c - b}`), [D(`p = ${b}h + ${c}`), D(`p = ${c}h + ${b}`), D(`p = ${c}h - ${c - b}`)]); }
    const d = pick([10, 20, 30]), m = pick([40, 50]), n = pick([60, 80]), k = (100 - d) / 100; return ruMcq(`Harga sehelai baju ialah RM${m} dan harga sehelai seluar ialah RM${n}. Selepas diskaun ${d}%, jumlah harga, RM$z$, untuk $x$ helai baju dan $y$ helai seluar ialah`, D(`z = ${k}(${m}x + ${n}y)`), [D(`z = ${d / 100}(${m}x + ${n}y)`), D(`z = ${m}x + ${n}y - ${d}`), D(`z = ${ruN(m * k)}x + ${n}y`)]);
  },
  perkara: L => { const d = pick([RUTA, RUTB, RUTC][L])(ruRG); return ruMcq(`Ungkapkan $${d.t}$ sebagai perkara rumus bagi $${d.f}$.${ruSyarat(d)}`, `$${d.ans}$`, d.wr.map(x => `$${x}$`)); },
  ganti: L => {
    const a = ri(2, 6), b = ri(2, 5);
    if (L === 0) { const x = ri(2, 8), c = ri(1, 9), v = a * x + c; return ruMv(`Diberi $y = ${a}x + ${c}$. Nilai $y$ apabila $x = ${x}$ ialah`, 'y', v, [a * (x + c), a * x - c, a + x + c, 10 * a + x + c]); }
    if (L === 1) { const x = ri(2, 6), y = -ri(2, 6), v = a * x - b * y; return ruMv(`Diberi $w = ${a}t - ${b}u$. Nilai $w$ apabila $t = ${x}$ dan $u = ${y}$ ialah`, 'w', v, [a * x + b * y, -a * x - b * y, a * x - b + y, -v]); }
    const x = -ri(2, 5), c = ri(1, 9), v = a * x * x - c; return ruMv(`Diberi $p = ${a}q^2 - ${c}$. Nilai $p$ apabila $q = ${x}$ ialah`, 'p', v, [-a * x * x - c, a * a * x * x - c, 2 * a * x - c, a * x * x + c]);
  },
  cari: L => {
    const a = ri(2, 6);
    if (L === 0) { const x = ri(2, 9), c = ri(1, 9), y = a * x + c; return ruMv(`Diberi $y = ${a}x + ${c}$. Nilai $x$ apabila $y = ${y}$ ialah`, 'x', x, [(y + c) / a, y - c, a * (y - c), x + c, x - 1]); }
    if (L === 1) { const x = -ri(2, 6), b = ri(2, 5), u = ri(2, 5), y = a * x + b * u; return ruMv(`Diberi $p = ${a}q + ${b}r$. Nilai $q$ apabila $p = ${y}$ dan $r = ${u}$ ialah`, 'q', x, [-x, (y + b * u) / a, y - b * u, x + 1]); }
    if (ri(0, 1)) { const x = ri(2, 9), c = ri(1, 9), y = a * x * x + c; return ruMv(`Diberi $m = ${a}n^2 + ${c}$. Nilai positif bagi $n$ apabila $m = ${y}$ ialah`, 'n', x, [x * x, a * x, a * x * x / 2, 2 * x]); }
    const k = ri(2, 7), c = ri(1, 9), x = k * k - c; return ruMv(`Diberi $k = #{h + ${c}}$. Nilai $h$ apabila $k = ${k}$ ialah`, 'h', x, [k * k + c, k - c, 2 * k - c, k * k]);
  }
};
const CQT = { tulis: 'Menulis rumus', perkara: 'Perkara rumus', ganti: 'Gantian nilai', cari: 'Cari pemboleh ubah' };
const ruAras = L => Math.max(0, Math.min(2, L | 0));
function gq(level) { return CQGEN[pick(Object.keys(CQT))](ruAras(level)); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](ruAras(level)); }
