'use strict';
/* Tahun 3 · Bab 3: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Nombor rawak setiap kali. */
latihan(({ R, ambil, pc, px, kocok }) => {
  const nama = () => ambil(['Aina', 'Wei Ling', 'Kumar', 'Adam', 'Mei', 'Devi', 'Hakim', 'Siti', 'Jason', 'Anjali']);
  let _n = 0;
  // Pecahan: termudah, dan pengganggu yang tidak sama nilai dengan jawapan
  const mud = (a, b) => { const g = fpb(a, b); return [a / g, b / g]; }, pm = (a, b) => pc(...mud(a, b));
  const pf = (J, C, n = 3) => { const ada = [J], o = []; for (const c of C) if (c[0] > 0 && c[1] > 0 && !ada.some(x => x[0] * c[1] === x[1] * c[0])) { ada.push(c); o.push(pc(...c)); } return o.slice(0, n); };
  // Pecahan wajar termudah berpenyebut b
  const atas = (b, hi = b - 1) => { let a; do a = R(1, hi); while (fpb(a, b) > 1); return a; };
  const PAS = [[2, 4], [2, 6], [2, 8], [2, 10], [3, 6], [3, 9], [5, 10], [4, 8]];
  // a/b dan c/d, d gandaan b. tolak: a/b besar atau c/d besar
  const tambah2 = () => { let b, d, a, c; do { [b, d] = ambil(PAS); a = atas(b); c = atas(d); } while (a * d / b + c >= d); return { b, d, a, c, m: d / b, h: a * d / b + c }; };
  const tolak2 = () => { let b, d, a, c; do { [b, d] = ambil(PAS); a = atas(b); c = atas(d); } while (a * d / b === c); const m = d / b; return a * m > c ? { q: `${pc(a, b)} − ${pc(c, d)}`, s: `${pc(a * m, d)} − ${pc(c, d)}`, b, d, a, c, m, h: a * m - c, dulu: 1 } : { q: `${pc(c, d)} − ${pc(a, b)}`, s: `${pc(c, d)} − ${pc(a * m, d)}`, b, d, a, c, m, h: c - a * m, dulu: 0 }; };
  const kali = (a, b, m) => `${pc(a, b)} = ${pc(`${a} × ${m}`, `${b} × ${m}`)} = ${pc(a * m, b * m)}`, bagi = (a, b) => { const g = fpb(a, b); return g > 1 ? `${pc(a, b)} = ${pc(`${a} ÷ ${g}`, `${b} ÷ ${g}`)} = ${pc(a / g, b / g)}` : `${pc(a, b)} sudah termudah`; };
  // Perpuluhan
  const d2 = n => (n / 100).toFixed(2), d1 = n => (n / 10).toFixed(1), dp = n => n % 10 ? d2(n) : d1(n / 10), kata = t => 'sifar perpuluhan ' + t.split('.')[1].split('').map(x => kataTeks(+x)).join(' ');
  const lz = (op, N, h = '') => petak('lt' + ++_n, 3, [...N.map((x, i) => { const s = x.replace('.', ''); return { d: s.padEnd(3, '0'), z: s.length < 3 ? s.length - 1 : 0, s: i ? op : '' }; }), h ? { d: h.replace('.', ''), g: true } : { g: true, kosong: true }], { m: 0, c: 124, h: 62 });
  // Rajah
  const J = (b, w, h = 84) => jalur(b, w, { w: 470, h, fs: 26, lbl: b < 9 }), dua = (...x) => `<div style="display:grid;gap:16px">${x.join('')}</div>`;
  const bola = (B, z = 62) => { const L = kocok(B.flatMap(([n, w]) => Array(n).fill(w))), k = L.length > 6 ? 5 : L.length > 4 ? 3 : L.length, r = Math.ceil(L.length / k); return `<svg width="${k * z}" height="${r * z}" viewBox="0 0 ${k * z} ${r * z}" role="img" aria-label="${L.length} biji bola">${L.map((w, i) => `<circle cx="${(i % k + .5) * z}" cy="${(Math.floor(i / k) + .5) * z}" r="${z * .4}" fill="${w}" stroke="#23304A" stroke-width="4"/>`).join('')}</svg>`; };
  const M = '#E63946', BR = '#2F86DE', K = '#FFC21A', PT = '#fff';
  const campur = (w, k, b, s = w > 1 ? 145 : 200, c = '#F2A65A') => Array.from({ length: w }, () => bulat(b, b, { s, w: c })).join('') + bulat(b, k, { s, w: c });
  const undur = (b, a, c) => grs(b, lp(b), x => Array.from({ length: c }, (_, i) => `<path d="M${x(a - i) - 4} 72Q${x(a - .5 - i)} 14 ${x(a - 1 - i) + 4} 72" fill="none" stroke="#D62839" stroke-width="5"/>`).join('') + `<circle cx="${x(a)}" cy="90" r="11" fill="#1668B8"/>`, { t: 154, a: 26 }).svg;
  const gp = (n, seratus) => { const g = grs(10, (i, x) => i % 5 && !seratus || seratus && i % 10 ? '' : `<text x="${x}" y="138" text-anchor="middle" font-size="30">${seratus ? d2(seratus + i) : ['0', '', '', '', '', '0.5', '', '', '', '', '1'][i]}</text>`, x => `<path d="M${x(n)} 24v44m-13-15 13 15 13-15" stroke="#D62839" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { t: 142, a: 8 }); return g.svg; };

  return [
/* 1. Pecahan Wajar, Setara dan Termudah */
{ m: [
  () => { const n = R(4, 9), k = atas(n); return { q: 'Berapa bahagian daripada semua bola berwarna merah?', g: bola([[k, M], [n - k, PT]]), f: pc('{0}', '{1}'), a: [k, n], w: `${k} daripada ${n}`, t: 'Bawah: jumlah semua bola.' }; },
  () => { let b, k; do { b = R(3, 9); k = atas(b); } while (k * 2 === b); return { q: 'Apakah pecahan bahagian berwarna?', g: bulat(b, k, { s: 280 }), a: pc(k, b), p: pf([k, b], [[b - k, b], [k, b - k], [b, k], [k, b + 1]]), w: `${k} daripada ${b} bahagian`, t: `Ada ${b} bahagian sama besar.` }; },
  () => { const [b, d] = ambil(PAS), a = atas(b), m = d / b; return { q: 'Bahagian berwarna sama besar. Lengkapkan.', g: dua(J(b, [[a, W1]]), J(d, [[a * m, W1]])), f: `${pc(a, b)} = ${pc('{0}', d)}`, a: a * m, w: kali(a, b, m) }; },
  () => { const b = R(3, 9), a = R(1, b - 1); return { q: 'Pilih pecahan wajar.', a: pc(a, b), p: [pc(b, a), pc(b, b), pc(a, b, R(1, 3))], t: 'Pengangka lebih kecil daripada penyebut.' }; }
], s: [
  () => { const b = R(2, 5), m = R(2, Math.floor(10 / b)), a = atas(b), u = R(0, 1); return { q: 'Lengkapkan pecahan setara.', f: u ? `${pc(a, b)} = ${pc('{0}', b * m)}` : `${pc(a, b)} = ${pc(a * m, '{0}')}`, a: u ? a * m : b * m, w: kali(a, b, m), t: 'Darab atas dan bawah dengan nombor yang sama.' }; },
  () => { let a, b; do { b = ambil([4, 6, 8, 9, 10]); a = R(2, b - 1); } while (fpb(a, b) === 1); const [x, y] = mud(a, b); return { q: `Tulis ${pc(a, b)} dalam bentuk termudah.`, g: J(b, [[a, W4]], 110), f: pc('{0}', '{1}'), a: [x, y], w: bagi(a, b), t: `Bahagi atas dan bawah dengan ${fpb(a, b)}.` }; },
  () => { const [a, b, S, T] = ambil([[1, 2, [[2, 4], [3, 6], [4, 8], [5, 10]], [[2, 6], [3, 8], [4, 10], [3, 5]]], [1, 3, [[2, 6], [3, 9]], [[3, 6], [1, 6], [2, 9], [3, 10]]], [2, 3, [[4, 6], [6, 9]], [[2, 6], [3, 6], [4, 9], [5, 6]]]]); return { q: `Pilih semua pecahan yang setara dengan ${pc(a, b)}.`, betul: ambil(S, 2).map(x => pc(...x)), silap: ambil(T, 3).map(x => pc(...x)), t: 'Tukar kepada bentuk termudah.' }; },
  () => { const P = ambil([[2, 4], [3, 9], [8, 10], [6, 8], [4, 6], [2, 8], [6, 10]], 4); return { q: 'Padankan dengan bentuk termudah.', pasang: P.map(x => [pc(...x), pm(...x)]) }; }
], k: [
  () => { let m, k, h; do { m = R(2, 4); k = R(1, 4); h = R(1, 4); } while (![6, 8, 9, 10].includes(m + k + h) || fpb(m, m + k + h) === 1); const n = m + k + h; return { q: 'Berapa bahagian daripada semua bola berwarna merah? Tulis bentuk termudah.', g: bola([[m, M], [k, K], [h, BR]]), f: pc('{0}', '{1}'), a: mud(m, n), w: [`Merah ${m} daripada ${n}`, bagi(m, n)], t: 'Kira semua bola dahulu.' }; },
  () => { const b = R(3, 5), m = 2, a = atas(b); return { q: `${nama()} menulis ${pc(a, b)} = ${pc(a * m, b)}. Penyebutnya salah. Betulkan.`, f: `${pc(a, b)} = ${pc(a * m, '{0}')}`, a: b * m, w: [`Pengangka didarab ${m}, penyebut juga didarab ${m}`, kali(a, b, m)] }; },
  () => { const [a, b, p, q] = ambil([[1, 2, 2, 3], [1, 2, 3, 4], [1, 2, 4, 5], [1, 3, 2, 3], [2, 3, 2, 3], [1, 2, 2, 5]]); return { q: 'Ketiga-tiga pecahan ini setara. Lengkapkan.', f: `${pc(a, b)} = ${pc('{0}', b * p)} = ${pc(a * q, '{1}')}`, a: [a * p, b * q], w: [kali(a, b, p), kali(a, b, q)], t: 'Banding setiap satu dengan pecahan pertama.' }; }
] },
/* 2. Pecahan Tak Wajar dan Nombor Bercampur */
{ m: [
  () => { const w = R(1, 2), b = R(3, 8), k = atas(b); return { q: 'Pilih nombor bercampur bagi bahagian berwarna.', g: campur(w, k, b), a: pc(k, b, w), p: px(pc(k, b, w), [pc(k, b, w + 1), pc(b - k, b, w), pc(w, b, k), pc(k, b)]), w: `${w} penuh dan ${pc(k, b)}`, t: 'Berapa bulatan penuh?' }; },
  () => { const w = R(1, 2), b = R(3, 8), k = atas(b); return { q: `Setiap bulatan ada ${b} bahagian. Tulis pecahan tak wajar.`, g: campur(w, k, b), f: pc('{0}', b), a: w * b + k, w: `${Array(w).fill(b).join(' + ')} + ${k} = ${w * b + k}`, t: 'Kira semua bahagian berwarna.' }; },
  () => { const b = R(3, 9), a = R(1, b - 1), i = R(0, 2), T = ['pecahan wajar', 'pecahan tak wajar', 'nombor bercampur']; return { q: `${[pc(a, b), pc(b + R(0, 6), b), pc(a, b, R(1, 4))][i]}<br>Ini ialah`, tetap: T, a: T[i], t: 'Banding pengangka dengan penyebut.' }; }
], s: [
  () => { const w = R(1, 2), b = R(3, 6), k = atas(b); return { q: 'Tukar kepada pecahan tak wajar.', g: campur(w, k, b), f: `${pc(k, b, w)} = ${pc('{0}', b)}`, a: w * b + k, w: [`${w} = ${pc(w * b, b)}`, `${pc(w * b, b)} + ${pc(k, b)} = ${pc(w * b + k, b)}`] }; },
  () => { const w = R(1, 3), b = R(3, 9), k = atas(b); return { q: 'Tukar kepada nombor bercampur.', f: `${pc(w * b + k, b)} = {0} ${pc('{1}', b)}`, a: [w, k], w: [`${pc(b, b)} = 1, jadi ${pc(w * b, b)} = ${w}`, `Tinggal ${pc(k, b)}`], t: `Setiap ${b} bahagian jadi 1.` }; },
  () => { const [b, c, d, e] = ambil([3, 4, 5, 6, 7, 8, 9], 4); return { q: 'Pilih semua pecahan tak wajar.', betul: [pc(b + R(1, 5), b), pc(c, c)], silap: [pc(R(1, d - 1), d), pc(R(1, e - 1), e, R(1, 3))], t: 'Pengangka sama atau lebih besar daripada penyebut.' }; },
  () => { const b = R(4, 9), k = R(1, b - 2), P = [[1, k], [2, k], [1, k + 1]]; return { q: 'Padankan nilai yang sama.', pasang: P.map(([w, x]) => [pc(x, b, w), pc(w * b + x, b)]) }; }
], k: [
  () => { const b = ambil([6, 8]), w = R(2, 3), k = atas(b); return { q: `Satu piza dipotong ${b} keping sama besar. Ada ${w * b + k} keping. Tulis bilangan piza sebagai nombor bercampur.`, f: `{0} ${pc('{1}', b)}`, a: [w, k], w: [`${b} keping = 1 piza`, `${w * b + k} ÷ ${b} = ${w} baki ${k}`] }; },
  () => { const b = ambil([4, 6, 8]), w = R(2, 4), k = atas(b); return { q: `Ibu ada ${pc(k, b, w)} biji kek. Satu kek penuh dipotong ${b} keping sama besar. Berapa keping kek semuanya?`, a: w * b + k, w: [`${w} × ${b} = ${w * b}`, `${w * b} + ${k} = ${w * b + k}`], t: `Satu kek ada ${b} keping.` }; },
  () => { const b = R(4, 9); return { q: `Apakah pecahan tak wajar yang paling kecil dengan penyebut ${b}?`, f: pc('{0}', b), a: b, w: [`${pc(b - 1, b)} ialah pecahan wajar`, `${pc(b, b)} ialah pecahan tak wajar`], t: 'Pengangka boleh sama dengan penyebut.' }; }
] },
/* 3. Tambah Pecahan */
{ m: [
  () => { const b = R(4, 8), a = R(1, b - 3), c = R(1, b - 1 - a); return { q: 'Tambah dua warna.', g: J(b, [[a, W1], [c, W2]], 120), f: `${pc(a, b)} + ${pc(c, b)} = ${pc('{0}', b)}`, a: a + c, t: 'Penyebut sama. Tambah pengangka sahaja.' }; },
  () => { const b = ambil([5, 7, 9, 10]), a = R(1, 3), c = R(1, b - 1 - a); return { q: `${pc(a, b)} + ${pc(c, b)} = ?`, a: pc(a + c, b), p: pf([a + c, b], [[a + c, 2 * b], [a * c, b], [a + c + 1, b], [Math.abs(a - c), b]]), t: 'Penyebut tidak ditambah.' }; },
  () => { const b = ambil([5, 7, 8]), a = R(1, 2), c = R(1, b - 2 - a); return { q: `Adik makan ${pc(a, b)} kek. Abang makan ${pc(c, b)} kek. Berapa bahagian kek dimakan?`, g: bulat(b, a + c, { s: 270, w: '#F2A65A' }), f: pc('{0}', b), a: a + c, w: `${pc(a, b)} + ${pc(c, b)} = ${pc(a + c, b)}` }; }
], s: [
  () => { const x = tambah2(); return { q: 'Samakan penyebut, kemudian tambah.', g: dua(J(x.b, [[x.a, W5]]), J(x.d, [[x.c, W3]])), f: `${pc(x.a, x.b)} + ${pc(x.c, x.d)} = ${pc('{0}', x.d)} + ${pc(x.c, x.d)} = ${pc('{1}', x.d)}`, a: [x.a * x.m, x.h], w: kali(x.a, x.b, x.m) }; },
  () => { const x = tambah2(); return { q: `${pc(x.a, x.b)} + ${pc(x.c, x.d)} = ?`, a: pc(x.h, x.d), p: pf([x.h, x.d], [[x.a + x.c, x.b + x.d], [x.a + x.c, x.d], [x.h + 1, x.d], [x.h - 1, x.d], [x.h, x.d + x.b]]), w: [kali(x.a, x.b, x.m), `${pc(x.a * x.m, x.d)} + ${pc(x.c, x.d)} = ${pc(x.h, x.d)}`], t: `Tukar penyebut ${x.b} kepada ${x.d}.` }; },
  () => { let b, a, c; do { b = ambil([4, 6, 8, 9, 10]); a = R(1, b - 2); c = R(1, b - 1 - a); } while (fpb(a + c, b) === 1); return { q: `${pc(a, b)} + ${pc(c, b)} = ?<br>Tulis bentuk termudah.`, f: pc('{0}', '{1}'), a: mud(a + c, b), w: [`${pc(a, b)} + ${pc(c, b)} = ${pc(a + c, b)}`, bagi(a + c, b)] }; }
], k: [
  () => { let x; do x = tambah2(); while (x.a + x.c >= x.d || x.a === x.a * x.m); return { q: `${nama()} menulis ${pc(x.a, x.b)} + ${pc(x.c, x.d)} = ${pc(x.a, x.d)} + ${pc(x.c, x.d)}. Ini salah. Berapakah hasil tambah yang betul?`, f: pc('{0}', x.d), a: x.h, t: 'Pengangka juga perlu didarab.', w: [kali(x.a, x.b, x.m), `${pc(x.a * x.m, x.d)} + ${pc(x.c, x.d)} = ${pc(x.h, x.d)}`] }; },
  () => { const x = tambah2(); return { q: 'Cari pengangka yang hilang.', f: `${pc(x.a, x.b)} + ${pc('{0}', x.d)} = ${pc(x.h, x.d)}`, a: x.c, w: [kali(x.a, x.b, x.m), `${x.a * x.m} + ${x.c} = ${x.h}`], t: `Tukar ${pc(x.a, x.b)} kepada penyebut ${x.d} dahulu.` }; },
  () => { let x; do x = tambah2(); while (fpb(x.h, x.d) === 1); return { q: `Berbasikal ${pc(x.a, x.b)} km, berjalan ${pc(x.c, x.d)} km. Berapakah jumlah jarak? Tulis bentuk termudah.`, f: `${pc('{0}', '{1}')} km`, a: mud(x.h, x.d), w: [`${pc(x.a * x.m, x.d)} + ${pc(x.c, x.d)} = ${pc(x.h, x.d)}`, bagi(x.h, x.d)] }; }
] },
/* 4. Tolak Pecahan */
{ m: [
  () => { const b = R(5, 8), a = R(3, b - 1), c = R(1, a - 1); return { q: `Ada ${pc(a, b)} piza. ${pc(c, b)} dimakan. Berapa yang tinggal?`, g: bulat(b, a, { s: 270, w: W2 }), f: `${pc(a, b)} − ${pc(c, b)} = ${pc('{0}', b)}`, a: a - c, t: 'Penyebut sama. Tolak pengangka sahaja.' }; },
  () => { const b = R(6, 9), a = R(4, b - 1), c = R(2, a - 1); return { q: 'Lompat ke belakang. Isi jawapan.', g: undur(b, a, c), lebar: true, f: `${pc(a, b)} − ${pc(c, b)} = ${pc('{0}', b)}`, a: a - c }; },
  () => { const b = ambil([5, 7, 9, 10]), a = R(3, b - 1), c = R(1, a - 1); return { q: `${pc(a, b)} − ${pc(c, b)} = ?`, a: pc(a - c, b), p: pf([a - c, b], [[a + c, b], [a - c + 1, b], [a - c, 2 * b], [a, b], [c, b]]), t: 'Penyebut tidak ditolak.' }; }
], s: [
  () => { const x = tolak2(); return { q: `Samakan penyebut, kemudian tolak.<br>${x.q}`, g: x.dulu ? dua(J(x.b, [[x.a, W5]]), J(x.d, [[x.c, W3]])) : dua(J(x.d, [[x.c, W3]]), J(x.b, [[x.a, W5]])), f: x.dulu ? `${pc('{0}', x.d)} − ${pc(x.c, x.d)} = ${pc('{1}', x.d)}` : `${pc(x.c, x.d)} − ${pc('{0}', x.d)} = ${pc('{1}', x.d)}`, a: [x.a * x.m, x.h], w: kali(x.a, x.b, x.m) }; },
  () => { const x = tolak2(); return { q: `${x.q} = ?`, a: pc(x.h, x.d), p: pf([x.h, x.d], [[Math.abs(x.a - x.c), x.d], [Math.abs(x.a - x.c), x.d - x.b], [x.h + 1, x.d], [x.a * x.m + x.c, x.d], [x.h + 2, x.d]]), w: [kali(x.a, x.b, x.m), `${x.s} = ${pc(x.h, x.d)}`], t: `Tukar penyebut ${x.b} kepada ${x.d}.` }; },
  () => { let b, a, c; do { b = ambil([4, 6, 8, 9, 10]); a = R(3, b - 1); c = R(1, a - 1); } while (fpb(a - c, b) === 1); return { q: `${pc(a, b)} − ${pc(c, b)} = ?<br>Tulis bentuk termudah.`, f: pc('{0}', '{1}'), a: mud(a - c, b), w: [`${pc(a, b)} − ${pc(c, b)} = ${pc(a - c, b)}`, bagi(a - c, b)] }; }
], k: [
  () => { const b = R(6, 9), h = R(1, 3), c = R(1, b - h - 1), a = h + c; return { q: 'Cari pengangka yang hilang.', f: `${pc('{0}', b)} − ${pc(c, b)} = ${pc(h, b)}`, a, w: [`Songsangkan: ${pc(h, b)} + ${pc(c, b)} = ${pc(a, b)}`], t: 'Semak dengan tambah.' }; },
  () => { let x; do x = tolak2(); while (fpb(x.h, x.d) === 1 || !x.dulu); return { q: `Ada ${pc(x.a, x.b)} m reben. ${pc(x.c, x.d)} m digunakan. Berapakah panjang yang tinggal? Tulis bentuk termudah.`, g: dua(J(x.b, [[x.a, W2]]), J(x.d, [[x.c, W3]])), f: `${pc('{0}', '{1}')} m`, a: mud(x.h, x.d), w: [`${x.s} = ${pc(x.h, x.d)}`, bagi(x.h, x.d)] }; },
  () => { let x; do x = tolak2(); while (!x.dulu); return { q: `Botol A berisi ${pc(x.a, x.b)} ℓ jus. Botol B berisi ${pc(x.c, x.d)} ℓ jus. Botol mana lebih banyak, dan berapa bezanya?`, a: `A, ${pc(x.h, x.d)} ℓ`, p: [`B, ${pc(x.h, x.d)} ℓ`, `A, ${pc(x.a * x.m + x.c, x.d)} ℓ`], w: [kali(x.a, x.b, x.m), `${x.s} = ${pc(x.h, x.d)}`], t: 'Samakan penyebut dahulu.' }; }
] },
/* 5. Perseratus dan Perpuluhan */
{ m: [
  () => { const n = R(11, 89); return { q: 'Tulis perpuluhan bagi bahagian berwarna.', g: p100([[n, W1]], 310), a: d2(n), w: `${n} petak daripada 100 = ${pc(n, 100)}`, t: 'Satu lajur ada 10 petak.' }; },
  () => { const n = R(3, 97); return { q: 'Tulis pecahan perseratus bagi bahagian berwarna.', g: p100([[n, W2]], 310), f: pc('{0}', 100), a: n, w: `${n} petak daripada 100` }; },
  () => { const [a, b] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 2), n = a * 10 + b; return { q: `Pilih perpuluhan bagi<br>${kata(d2(n))}.`, a: d2(n), p: [d2(b * 10 + a), `${a}.${b}`, d2(a)], t: 'Baca digit satu demi satu.' }; },
  () => { const a = R(11, 98); let b; do b = R(11, 98); while (Math.abs(a - b) < 5); return { q: 'Perpuluhan mana lebih besar?', tetap: [d2(a), d2(b)], a: d2(Math.max(a, b)), g: `<div style="display:flex;gap:26px;justify-content:center;text-align:center;font-weight:900;font-size:30px"><div>${p100([[a, W1]], 210)}${d2(a)}</div><div>${p100([[b, W2]], 210)}${d2(b)}</div></div>` }; }
], s: [
  () => { const n = R(2, 9); return { q: `${pc(n, 100)} = ?`, a: d2(n), p: [d1(n), `${n}.0`, `0.00${n}`], w: `${n} di tempat perseratus, 0 di tempat persepuluh`, t: `Hanya ${n} petak daripada 100.` }; },
  () => { const a = R(2, 8), b = (a + ambil([1, -1])) * 10 + R(1, 9), x = d1(a), y = d2(b); return { q: 'Perpuluhan mana lebih besar?', tetap: kocok([x, y]), a: a * 10 > b ? x : y, w: [`${x} = ${x}0`, 'Banding digit persepuluh dahulu'], t: `${x} sama dengan ${x}0.` }; },
  () => { const [a, b, c] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 3); return { q: 'Padankan nilai yang sama.', pasang: [[pc(a * 10 + b, 100), d2(a * 10 + b)], [pc(b, 100), d2(b)], [pc(b * 10, 100), d1(b)], [kata(d2(c * 10 + a)), d2(c * 10 + a)]] }; },
  () => { const u = R(0, 1), s = R(1, 8) * 10, n = R(1, 9); return { q: 'Apakah perpuluhan yang ditunjukkan?', g: u ? gp(n, s) : gp(n === 5 ? 6 : n), lebar: true, a: u ? d2(s + n) : d1(n === 5 ? 6 : n), w: u ? `Mula ${d2(s)}, setiap selang 0.01` : 'Setiap selang 0.1' }; }
], k: [
  () => { const a = R(2, 7), N = [d2(a), d2(a * 10 - R(1, 5)), d1(a), d2(a * 10 + R(1, 9))].sort((x, y) => x - y); return { q: 'Susun daripada nilai paling kecil.', susun: N, t: `Tulis ${d1(a)} sebagai ${d1(a)}0.` }; },
  () => { const m = R(15, 40), b = R(15, 40), p = 100 - m - b; return { q: '100 keping jubin: merah, biru dan putih. Tulis perpuluhan bagi jubin putih.', g: p100([[m, W2], [b, W1]], 300), a: d2(p), w: [`${m} + ${b} = ${m + b} jubin berwarna`, `100 − ${m + b} = ${p}, iaitu ${pc(p, 100)}`], t: 'Kira petak yang tidak berwarna.' }; },
  () => { const a = R(3, 7); return { q: `Pilih semua yang lebih besar daripada ${d1(a)}.`, betul: [d2(a * 10 + R(1, 9)), d1(a + 1), pc(a * 10 + R(10, 19), 100)], silap: [d2(a + 1), d2(a * 10 - R(1, 9)), pc(a, 100)], t: `${d1(a)} = ${pc(a * 10, 100)}` }; }
] },
/* 6. Tambah dan Tolak Perpuluhan */
{ m: [
  () => { const a = R(1, 6), b = R(1, 9 - a), h = a + b; return { q: `${d1(a)} + ${d1(b)} = ?`, g: jalur(10, [[a, W1], [b, W2]], { w: 470, h: 120, lbl: false }), a: d1(h), w: `${a} persepuluh + ${b} persepuluh = ${h} persepuluh` }; },
  () => { const x = R(1, 4), y = R(1, 5), p = R(1, 4), q = R(1, 4), a = x * 10 + y, b = p * 10 + q; return { q: 'Cari hasil tambah.', g: lz('+', [d2(a), d2(b)]), a: d2(a + b), t: 'Titik perpuluhan mesti selajur.' }; },
  () => { const x = R(4, 9), y = R(4, 9), p = R(1, 3), q = R(1, 3), a = x * 10 + y, b = p * 10 + q; return { q: 'Cari hasil tolak.', g: lz('−', [d2(a), d2(b)]), a: d2(a - b), t: 'Mula menolak daripada perseratus.' }; },
  () => { const a = R(4, 9), b = R(1, a - 2); return { q: `${d1(a)} − ${d1(b)} = ?`, a: d1(a - b), p: [d2(a - b), `${a - b}.0`, a + b < 10 && b * 2 !== a ? d1(a + b) : d1(a - b + 1)], w: `${a} persepuluh − ${b} persepuluh = ${a - b} persepuluh` }; }
], s: [
  () => { let a, b; do { a = R(15, 69); b = R(15, 95 - a); } while (a % 10 + b % 10 < 10 || (a + b) % 10 === 0); return { q: 'Cari hasil tambah.', g: lz('+', [d2(a), d2(b)]), a: d2(a + b), w: [`Perseratus: ${a % 10} + ${b % 10} = ${a % 10 + b % 10}, bawa 1`, `${d2(a)} + ${d2(b)} = ${d2(a + b)}`] }; },
  () => { const a = R(1, 4), b = R(11, 49); return { q: `${d1(a)} + ${d2(b)} = ?`, g: p100([[a * 10, W2], [b, W1]], 300), a: d2(a * 10 + b), w: [`${d1(a)} = ${d1(a)}0`, `${d2(a * 10)} + ${d2(b)} = ${d2(a * 10 + b)}`], t: `Tulis ${d1(a)} sebagai ${d1(a)}0.` }; },
  () => { const a = R(5, 9), b = R(11, a * 10 - 11); return { q: 'Cari hasil tolak.', g: lz('−', [d1(a), dp(b)]), a: dp(a * 10 - b), w: [`${d1(a)} = ${d1(a)}0`, `${d2(a * 10)} − ${d2(b)} = ${d2(a * 10 - b)}`], t: 'Tukar 1 persepuluh kepada 10 perseratus.' }; },
  () => { let a, b; do { a = R(41, 95); b = R(12, a - 12); } while (a % 10 >= b % 10 || (a - b) % 10 === 0); return { q: `${d2(a)} − ${d2(b)} = ?`, a: d2(a - b), p: px(d2(a - b), [d2(a - b + 10), d2(Math.floor(a / 10) * 10 - Math.floor(b / 10) * 10 + b % 10 - a % 10), d2(a - b - 1), d2(a - b + 1)]), w: [`Tukar: ${a % 10 + 10} − ${b % 10} = ${a % 10 + 10 - b % 10}`, `${d2(a)} − ${d2(b)} = ${d2(a - b)}`] }; }
], k: [
  () => { const a = R(2, 5) * 10 + R(1, 5), c = R(1, 4), n = nama(); return { q: `${n} menulis ${d2(a)} + ${d1(c)} = ${d2(a + c)}. Ini salah. Tulis jawapan yang betul.`, a: d2(a + c * 10), w: [`${d1(c)} ialah ${c} persepuluh: ${d1(c)} = ${d1(c)}0`, `${d2(a)} + ${d1(c)}0 = ${d2(a + c * 10)}`], t: 'Titik perpuluhan mesti selajur.' }; },
  () => { let a, b; do { a = R(15, 69); b = R(15, 95 - a); } while (!(a % 10) || !(b % 10) || (a + b) % 10 === 0); return { q: 'Cari nombor yang hilang.', f: `${d2(a)} + {0} = ${d2(a + b)}`, a: d2(b), w: `${d2(a + b)} − ${d2(a)} = ${d2(b)}`, t: 'Tolak untuk mencari pasangannya.' }; },
  () => { const t = R(7, 9), a = R(21, 38), h = t * 10 - a; return { q: `Botol berisi ${d1(t)} ℓ air. ${nama()} minum ${d2(a)} ℓ. Adakah bakinya lebih daripada 0.5 ℓ?`, tetap: ['Ya', 'Tidak'], a: h > 50 ? 'Ya' : 'Tidak', w: [`${d1(t)}0 − ${d2(a)} = ${d2(h)}`, h > 50 ? `${d2(h)} lebih besar daripada 0.50` : `${d2(h)} tidak lebih besar daripada 0.50`] }; }
] },
/* 7. Peratus */
{ m: [
  () => { const n = R(6, 95); return { q: 'Berapa peratus petak berwarna?', g: p100([[n, W5]], 310), f: '{0}%', a: n, w: `${n} daripada 100 = ${n}%` }; },
  () => { const [a, b] = ambil([2, 3, 4, 5, 6, 7, 8, 9], 2), n = a * 10 + b; return { q: `Pilih peratus bagi<br>${kataTeks(n)} peratus.`, a: n + '%', p: [b * 10 + a + '%', `0.${n}%`, n * 10 + '%'] }; },
  () => { const n = R(2, 99); return { q: `${pc(n, 100)} = ?`, f: '{0}%', a: n, w: 'Peratus bermaksud daripada 100' }; },
  () => { const n = R(11, 89), P = [100 - n, n + 10, n - 10]; return { q: `Petak mana menunjukkan ${n}%?`, a: p100([[n, W4]], 170), p: px(n, P, 2).map(x => p100([[x, W4]], 170)), w: `${n} petak daripada 100` }; }
], s: [
  () => { const n = R(12, 97); return { q: `Tulis ${n}% sebagai perpuluhan.`, a: d2(n), w: `${n}% = ${pc(n, 100)} = ${d2(n)}` }; },
  () => { const n = R(2, 9); return { q: `${n}% = ?`, a: d2(n), p: [d1(n), `${n}.0`, d2(n * 10 + n)], w: `${n}% = ${pc(n, 100)} = ${d2(n)}`, t: `${n} daripada 100.` }; },
  () => { const [a, b, c] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 3); return { q: 'Padankan nilai yang sama.', pasang: kocok([[`${a * 10 + b}%`, d2(a * 10 + b)], [`${b}%`, d2(b)], [`${b * 10}%`, d1(b)], [`${c * 10 + a}%`, pc(c * 10 + a, 100)]]) }; },
  () => { const n = R(12, 88); return { q: 'Berapa peratus petak yang tidak berwarna?', g: p100([[n, W3]], 310), f: '{0}%', a: 100 - n, w: [`Berwarna: ${n}%`, `100 − ${n} = ${100 - n}`], t: 'Semua petak ialah 100%.' }; }
], k: [
  () => { const m = R(15, 40), b = R(15, 40); return { q: `100 biji guli: ${m} merah, ${b} biru dan yang lain hijau. Berapa peratus guli hijau?`, f: '{0}%', a: 100 - m - b, w: [`${m} + ${b} = ${m + b}`, `100 − ${m + b} = ${100 - m - b}, iaitu ${100 - m - b}%`], t: 'Cari bilangan guli hijau dahulu.' }; },
  () => { const a = R(2, 7) * 10, N = [[a - R(1, 9), x => pc(x, 100)], [a, x => d1(x / 10)], [a + R(1, 9), x => x + '%']]; return { q: 'Susun daripada nilai paling kecil.', susun: [d2(a / 10), ...N.map(([x, k]) => k(x))], t: 'Tukar semua kepada peratus.' }; },
  () => { const a = R(2, 9); return { q: `Pilih semua yang sama nilai dengan ${a * 10}%.`, betul: [pc(a * 10, 100), d1(a), d2(a * 10)], silap: [d2(a), pc(a, 100), `${a}.0`], t: `${a * 10} daripada 100.` }; }
] },
/* 8. Selesaikan Masalah */
{ m: [
  () => { const n = R(11, 60); return { q: `100 orang murid. ${n} orang menyertai kelab catur. Berapa peratus menyertai kelab catur?`, f: '{0}%', a: n, w: `${n} daripada 100 = ${n}%` }; },
  () => { const b = ambil([5, 7, 9]), a = R(1, 3), c = R(1, b - 1 - a); return { q: `Pagi: ${pc(a, b)} pagar dicat. Petang: ${pc(c, b)} pagar dicat. Berapa bahagian sudah dicat?`, g: jalur(b, [[a, W1], [c, W3]], { w: 470, h: 120, fs: 26 }), f: pc('{0}', b), a: a + c, w: `${pc(a, b)} + ${pc(c, b)} = ${pc(a + c, b)}` }; },
  () => { const a = R(5, 9), b = R(1, a - 2); return { q: `Jisim udang ${d1(a)} kg. ${d1(b)} kg dimasak. Berapakah baki udang?`, f: '{0} kg', a: d1(a - b), w: `${d1(a)} − ${d1(b)} = ${d1(a - b)}` }; },
  () => { const b = R(5, 8), a = R(3, b - 1), c = R(1, a - 1), i = R(0, 1), L = [`Ada ${pc(a, b)} kek. ${pc(c, b)} dimakan.`, `${pc(a, b)} kek dan ${pc(c, b)} kek digabungkan.`]; return { q: `Cerita mana sesuai dengan<br>${pc(a, b)} − ${pc(c, b)}?`, a: L[0], p: [L[1], `Ada ${pc(c, b)} kek. ${pc(a, b)} dimakan.`], t: 'Tolak: ada yang berkurang.' }; }
], s: [
  () => { const x = tambah2(); return { q: `${pc(x.a, x.b)} kg tomato dan ${pc(x.c, x.d)} kg bawang dibuat sos. Berapakah jumlah jisim?`, g: dua(J(x.b, [[x.a, W2]]), J(x.d, [[x.c, W3]])), f: `${pc('{0}', x.d)} kg`, a: x.h, w: [kali(x.a, x.b, x.m), `${pc(x.a * x.m, x.d)} + ${pc(x.c, x.d)} = ${pc(x.h, x.d)}`] }; },
  () => { const a = R(6, 9), b = R(11, 39); return { q: `Bakul A ${d1(a)} kg. Bakul B ${d2(b)} kg. Berapakah beza jisim dua bakul itu?`, f: '{0} kg', a: dp(a * 10 - b), w: [`${d1(a)} = ${d1(a)}0`, `${d1(a)}0 − ${d2(b)} = ${d2(a * 10 - b)}`], t: 'Samakan bilangan tempat perpuluhan.' }; },
  () => { const n = R(12, 45); return { q: `Dalam satu dewan ada 100 kerusi. ${n}% kerusi berwarna merah. Berapakah perpuluhan bagi kerusi yang bukan merah?`, a: d2(100 - n), p: px(d2(100 - n), [d2(n), `${100 - n}.0`, d2(100 - n - 10), d2(100 - n + 1)]), g: p100([[n, W2]], 290), w: [`100 − ${n} = ${100 - n} kerusi`, `${pc(100 - n, 100)} = ${d2(100 - n)}`] }; }
], k: [
  () => { const m = R(20, 40), b = R(20, 35), k = 100 - m - b; return { q: 'Petak seratus ini menunjukkan warna baju 100 orang murid. Lengkapkan bahagian tidak berwarna.', g: p100([[m, W2], [b, W1]], 300), f: `{0}% = {1}`, a: [k, d2(k)], w: [`${m} + ${b} = ${m + b}`, `100 − ${m + b} = ${k}, iaitu ${k}% = ${d2(k)}`], t: 'Kira petak putih. Tulis peratus, kemudian perpuluhan.' }; },
  () => { const b = ambil([7, 8, 9]), a = R(1, 3), c = R(1, 3); return { q: `Sebuku roti. ${pc(a, b)} dimakan pada waktu pagi, ${pc(c, b)} pada waktu petang. Berapa bahagian tinggal?`, g: jalur(b, [], { w: 470, h: 120, lbl: false }), f: pc('{0}', b), a: b - a - c, w: [`Dimakan: ${pc(a, b)} + ${pc(c, b)} = ${pc(a + c, b)}`, `Tinggal: ${pc(b, b)} − ${pc(a + c, b)} = ${pc(b - a - c, b)}`], t: `Sebuku roti ialah ${pc(b, b)}.` }; },
  () => { const a = R(2, 4) * 10, [A, B, C] = kocok(['Aina', 'Kumar', 'Mei']), N = [[A, a + R(1, 5), x => d2(x)], [B, a + R(6, 9), x => x + '%'], [C, a, x => pc(x, 100)]], S = kocok(N), u = R(0, 1), j = u ? B : C; return { q: `Bahagian buku yang sudah dibaca:<br>${S.map(([n, x, k]) => `${n} ${k(x)}`).join(', ')}<br>Siapa membaca paling ${u ? 'banyak' : 'sedikit'}?`, tetap: ['Aina', 'Kumar', 'Mei'], a: j, w: S.map(([n, x]) => `${n} ${x}%`).join(', '), t: 'Tukar semua kepada peratus.' }; }
] }
  ];
});
