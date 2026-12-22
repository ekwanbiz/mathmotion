'use strict';
/* Tahun 1 · Bab 2: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Tambah dan tolak hingga 30, satu langkah. */
latihan(({ R, ambil, px, kocok }) => {
  const NAMA = ['Aina', 'Lim', 'Ravi', 'Sara', 'Amir', 'Devi', 'Mei', 'Hadi'], BUAH = ['oren', 'tomato', 'telur', 'guli', 'cili', 'manik'];
  const J = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const benda = (k, n, x = 0, s = 74, l = 5) => `<div style="display:grid;grid-template-columns:repeat(${Math.min(l, n)},auto);gap:10px;justify-content:center">${ulang(n, i => `<span class="${i >= n - x ? 'x2' : ''}" style="display:block">${ob(k, s)}</span>`)}</div>`;
  // dua kumpulan dalam bulatan
  const dua = (k, a, b) => { const z = Math.max(a, b) > 4 ? 50 : 62; return [a, b].map(n => `<div style="border:4px dashed #8FA6C4;border-radius:26px;padding:14px;min-width:200px;min-height:170px;display:grid;align-content:center">${benda(k, n, 0, z, n < 5 ? 2 : 3)}</div>`).join(''); };
  // baris bernama
  const baris = B => `<div style="display:grid;gap:18px;justify-items:start">${B.map(([n, h]) => `<div style="display:flex;gap:16px;align-items:center"><b style="font-size:30px;width:74px;text-align:left">${n}</b>${h}</div>`).join('')}</div>`;
  const hijau = (n, x = 0, z = 88, d = 0) => bingkai(n, { z, x: i => i >= n + d - x, d });
  // dua bingkai sepuluh untuk nombor 11 hingga 20; x = bilangan dipangkah dari belakang
  const bing2 = (n, x = 0) => `<div style="display:grid;gap:14px">${[0, 10].map(d => bingkai(Math.min(10, Math.max(0, n - d)), { d, z: 64, x: i => i >= n - x && i < n })).join('')}</div>`;
  const warna2 = (a, b, z = 88) => bingkai(a + b, { w: i => i < a ? U : K, z });
  const blk = (...a) => `<div style="zoom:.8">${papan(...a)}</div>`;
  const lz = (o, a, b) => Lazim(o, [a, b], { m: 0, c: 100, h: 70 }).html;
  // garis nombor 0 hingga 10 dengan n lompatan dari a
  const gn = (a, d, n) => { const x = i => 50 + i * 88; return `<svg width="980" height="190" viewBox="0 0 980 190" role="img" aria-label="Garis nombor, mula ${a}, ${n} lompatan"><path d="M20 120H966m-15-10 15 10-15 10" stroke="${DK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x(a)}" cy="158" r="26" fill="#FFE27A"/>${J(0, 10).map(i => `<path d="M${x(i)} 108v24" stroke="${DK}" stroke-width="5"/><text x="${x(i)}" y="170" font-size="36" text-anchor="middle" fill="${DK}">${i}</text>`).join('')}${ulang(n, i => { const p = x(a + d * i) + 6 * d, q = x(a + d * (i + 1)) - 6 * d; return `<path d="M${p} 98Q${(p + q) / 2} 20 ${q} 92m${-20 * d}-10 ${20 * d} 10 ${-2 * d}-22" stroke="${MR}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; })}</svg>`; };
  const T = (a, b) => `${a} + ${b} = ${a + b}`, K0 = (a, b) => `${a} − ${b} = ${a - b}`;
  const jl = (lo, hi) => { const n = R(lo, hi), a = R(1, n - 1); return [a, n - a]; };
  // pasangan ayat dengan hasil berbeza
  const beza = (n, buat) => { const S = new Map(); while (S.size < n) { const [t, h] = buat(); if (!S.has(h) && ![...S.values()].includes(t)) S.set(h, t); } return [...S].map(([h, t]) => [t, h]); };
  // tambah: s = perlu kumpul semula?
  const tb = (lo, hi, kum) => { let a, b; do { a = R(10, 28); b = R(2, 19); } while (a + b < lo || a + b > hi || (a % 10 + b % 10 > 9) !== kum || b === 10); return [a, b]; };
  const tk = (kum, hi = 29) => { let a, b; do { a = R(13, hi); b = R(2, 19); } while (a - b < 3 || (a % 10 < b % 10) !== kum || b % 10 === 0); return [a, b]; };
  const caraT = (a, b) => { const s = a % 10 + b % 10, p = Math.floor(a / 10) + Math.floor(b / 10); return [`Sa: ${a % 10} + ${b % 10} = ${s}`, `Puluh: ${p}${s > 9 ? ` dan 1 lagi, jadi ${p + 1}` : ''}`, T(a, b)]; };
  const caraK = (a, b) => { const l = a % 10 < b % 10, s = a % 10 + (l ? 10 : 0), p = Math.floor(a / 10) - (l ? 1 : 0); return [`${l ? 'Tukar 1 puluh. ' : ''}Sa: ${s} − ${b % 10} = ${s - b % 10}`, K0(a, b)]; };

  return [
/* 1. Kenal Tambah */
{ m: [
  () => { const a = R(1, 6), b = R(1, Math.min(6, 10 - a)); return { q: `${a} dan ${b} jadi berapa?`, g: dua(ambil([...BUAH, 'kumbang', 'harimau']), a, b), a: a + b, t: 'Bilang semuanya.' }; },
  () => { const [a, b] = jl(4, 10); return { q: `${a} dan ${b} jadi berapa?`, g: ikatan(a, b, '?', 1.35), a: a + b, p: px(a + b, kocok([a + b + 1, a + b - 1, a + b + 2]).concat([Math.abs(a - b), a + b - 2])), t: 'Gabungkan dua bahagian.' }; },
  () => { const s = ambil([['tambah', '+'], ['sama dengan', '=']]); return { q: `Mana simbol <b>${s[0]}</b>?`, tetap: ['+', '−', '='], a: s[1] }; },
  () => { const a = R(1, 5), b = R(1, 5); return { q: 'Berapa semua kiub?', g: `<div style="display:grid;gap:20px;justify-items:start">${kb(a, U, 76)}${kb(b, K, 76)}</div>`, a: a + b, f: `${a} + ${b} = {0}`, t: 'Bilang semua kiub.' }; }
], s: [
  () => { let a, b; do [a, b] = jl(4, 9); while (a === b); return { q: 'Ayat mana betul?', g: dua(ambil(BUAH), a > 6 ? 6 : a, b > 6 ? 6 : b), ...(() => { const x = Math.min(a, 6), y = Math.min(b, 6), c = x + y; return { a: `${x} + ${y} = ${c}`, p: [`${x} + ${c} = ${y}`, `${x} + ${y} = ${c + 1}`], w: `${x} dan ${y} jadi ${c}` }; })(), t: 'Bilang setiap kumpulan.' }; },
  () => { const P = beza(3, () => { const [a, b] = jl(4, 10); return [`${a} dan ${b} jadi ${a + b}`, T(a, b)]; }); return { q: 'Padankan.', pasang: P }; },
  () => { const a = R(1, 6), b = R(1, Math.min(6, 10 - a)); return { q: 'Lengkapkan ayat.', g: dua(ambil(['kumbang', 'harimau', 'ros']), a, b), f: `${a} + {0} = {1}`, a: [b, a + b], w: `${a} dan ${b} jadi ${a + b}`, t: 'Bilang kumpulan kanan.' }; },
  () => { const a = R(2, 6), b = R(1, Math.min(5, 9 - a)); return { q: `${b} kumbang datang lagi. Jadi berapa kumbang?`, g: benda('kumbang', a, 0, 84, 3), a: a + b, w: T(a, b), t: 'Datang lagi: tambah.' }; }
], k: [
  () => { const n = R(6, 10), [x, y, z] = ambil(J(1, n - 1), 3); return { q: `Pilih semua yang jadi <b>${n}</b>.`, betul: [`${x} + ${n - x}`, `${y} + ${n - y}`], silap: [`${z} + ${n - z + 1}`, `${x} + ${n - x > 1 ? n - x - 1 : n - x + 2}`], t: 'Kira setiap kad.' }; },
  () => { const [a, b] = jl(5, 10); return { q: 'Isi nombor yang hilang.', g: ikatan(a, '?', a + b, 1.35), f: `${a} + {0} = ${a + b}`, a: b, w: `${a} dan ${b} jadi ${a + b}`, t: `Bilang dari ${a} hingga ${a + b}.` }; },
  () => { const b = R(1, 4), a = R(b + 1, 9 - b), n = ambil(NAMA); return { q: `${n} tulis ${a} + ${b} = ${a - b}. Itu salah. Betulkan.`, f: `${a} + ${b} = {0}`, a: a + b, w: [`${a} dan ${b} jadi ${a + b}`, 'Tambah jadi semakin banyak'], t: 'Tambah jadi semakin banyak.' }; }
] },
/* 2. Tambah hingga 10 */
{ m: [
  () => { const [a, b] = jl(4, 10); return { q: 'Kira jumlah.', g: warna2(a, b), f: `${a} + ${b} = {0}`, a: a + b, t: 'Bilang semua biji.' }; },
  () => { const a = R(0, 5), b = R(2, Math.min(6, 10 - a)); return { q: `${a} + ${b} = ?`, lebar: true, g: gn(a, 1, b), a: a + b, p: px(a + b, [a + b - 1, a + b + 1, b, a + b + 2, a + b - 2]).filter(x => x <= 11), t: `Mula di ${a}. Ikut lompatan.` }; },
  () => { const [a, b] = jl(3, 10); return { q: 'Kira jumlah.', f: `${a} + ${b} = {0}`, a: a + b, t: 'Guna jari.' }; },
  () => { const a = R(2, 10), [x, y] = kocok([a, 0]); return { q: `${x} + ${y} = ?`, a, p: px(a, [0, a + 1, a - 1]), t: '0 maksudnya tiada.' }; }
], s: [
  () => ({ q: 'Padankan dengan jumlah.', pasang: beza(4, () => { const [a, b] = jl(3, 10); return [`${a} + ${b}`, a + b]; }) }),
  () => { const n = R(7, 10), A = ambil(J(1, n - 1), 3); return { q: `Pilih semua yang jumlahnya <b>${n}</b>.`, betul: [`${A[0]} + ${n - A[0]}`, `${A[1]} + ${n - A[1]}`], silap: [`${A[2]} + ${n - A[2] + 1}`, `${A[0]} + ${n - A[0] === 1 ? 3 : n - A[0] - 1}`], t: 'Kira setiap kad.' }; },
  () => { const [a, b] = jl(5, 9); return { q: 'Kira.', g: Lazim('+', [a, b], { m: 0, c: 110, h: 76 }).html, a: a + b, w: T(a, b), t: `Mula dari ${Math.max(a, b)}.` }; },
  () => { const a = R(3, 9); return { q: 'Tambah berapa untuk jadi 10?', g: bingkai(a, { z: 88 }), f: `${a} + {0} = 10`, a: 10 - a, w: T(a, 10 - a), t: 'Bilang petak kosong.' }; }
], k: [
  () => { const [a, b] = jl(6, 10); return { q: 'Isi nombor yang hilang.', f: `{0} + ${b} = ${a + b}`, a, w: T(a, b), t: `${b} dan berapa jadi ${a + b}?` }; },
  () => { const a = R(2, 5), n = R(a + 2, 10), k = ambil(BUAH); return { q: `${ambil(NAMA)} mahu ${n} ${k}. Perlu berapa lagi?`, g: benda(k, a, 0, 84, 3), a: n - a, w: T(a, n - a), t: `Sudah ada ${a}.` }; },
  () => { const n = R(6, 10), [a, c] = ambil(J(1, n - 1), 2); return { q: 'Kiri dan kanan mesti sama.', f: `${a} + ${n - a} = ${c} + {0}`, a: n - c, w: [T(a, n - a), T(c, n - c)], t: `Kira ${a} + ${n - a} dahulu.` }; }
] },
/* 3. Tambah hingga 30 */
{ m: [
  () => { const [a, b] = tb(12, 30, false); return { q: 'Kira jumlah.', g: blk([dgt(a)[0], dgt(b)[0]], [dgt(a)[1], dgt(b)[1]]), f: `${a} + ${b} = {0}`, a: a + b, t: 'Bilang sa. Kemudian puluh.' }; },
  () => { const [a, b] = tb(12, 30, false); return { q: 'Kira jumlah.', g: lz('+', a, b), a: a + b, t: 'Tambah sa dahulu.' }; },
  () => { const a = R(10, 18), b = R(4, Math.min(9, 24 - a)); return { q: `${a} + ${b} = ?`, g: barJ(a, b, '?', 470), a: a + b, p: px(a + b, [a + b + 1, a + b - 1, a - b, a + b + 10]), t: `Mula dari ${a}.` }; },
  () => { const b = R(1, 20); return { q: 'Kira jumlah.', f: `10 + ${b} = {0}`, a: 10 + b, t: 'Tambah 1 puluh.' }; }
], s: [
  () => { const a = R(6, 9), b = R(11 - a, 9); return { q: 'Kira jumlah.', g: `<div style="display:grid;gap:14px">${bingkai(a, { z: 64 })}${bingkai(b, { z: 64, w: () => K })}</div>`, f: `${a} + ${b} = {0}`, a: a + b, w: [T(a, 10 - a), T(10, a + b - 10)], t: 'Penuhkan 10 dahulu.' }; },
  () => { const [a, b] = tb(20, 30, true); return { q: 'Kira jumlah.', g: lz('+', a, b), a: a + b, w: caraT(a, b), t: '10 sa jadi 1 puluh.' }; },
  () => { const s = R(11, 18); return { q: `Kumpul 10 sa. ${s} sa ialah berapa?`, g: `<div style="display:grid;grid-template-columns:repeat(5,56px);gap:6px">${ulang(s, () => '<svg width="56" height="56" viewBox="0 0 48 48"><use href="#b1"/></svg>')}</div>`, f: '{0} puluh &nbsp; {1} sa', a: [1, s - 10], w: `${s} ialah 10 dan ${s - 10}`, t: '10 sa jadi 1 puluh.' }; },
  () => ({ q: 'Padankan dengan jumlah.', pasang: beza(4, () => { const [a, b] = tb(12, 30, R(0, 1) === 1); return [`${a} + ${b}`, a + b]; }) })
], k: [
  () => { let a, b; do [a, b] = tb(20, 30, true); while (a + b === 30 && a % 10 === 0); return { q: `${ambil(NAMA)} tulis ${a} + ${b} = ${a + b - 10}. Itu salah. Betulkan.`, f: `${a} + ${b} = {0}`, a: a + b, w: caraT(a, b), t: 'Jangan lupa 1 puluh baharu.' }; },
  () => { const s = R(3, 8), b = R(11 - s, 9), n = 10 + s + b; return { q: 'Apakah digit dalam ▢?', g: `<div style="font-size:64px;font-weight:900">1▢ + ${b} = ${n}</div>`, a: s, w: T(10 + s, b), t: `${b} dan berapa jadi ${n - 10}?` }; },
  () => { const n = ambil([20, 30, 25]), A = ambil(J(2, 9).filter(x => x !== 5), 3); return { q: `Pilih semua yang jumlahnya <b>${n}</b>.`, betul: [`${n - A[0]} + ${A[0]}`, `${n - A[1]} + ${A[1]}`], silap: [`${n - A[2] - 1} + ${A[2]}`, `${n - A[0] - 10} + ${A[0]}`], t: 'Tambah sa dahulu.' }; }
] },
/* 4. Selesaikan Tambah */
{ m: [
  () => { const [x, y] = ambil(NAMA, 2), k = ambil(BUAH), a = R(1, 5), b = R(1, 5); return { q: `Jumlah ${k} mereka?`, g: baris([[x, benda(k, a, 0, 62)], [y, benda(k, b, 0, 62)]]), a: a + b, w: T(a, b), t: 'Jumlah: kita tambah.' }; },
  () => { const a = R(5, 9), b = R(2, 9); return { q: `Congak: ${a} + ${b} = ?`, a: a + b, p: px(a + b, kocok([a + b + 1, a + b - 1, a + b + 2, Math.abs(a - b)])), t: `Mula dari ${Math.max(a, b)}.` }; },
  () => { const k = ambil(['oren', 'tomato', 'telur']), a = R(4, 8), b = R(1, 10 - a); return { q: `Ibu beli ${b} lagi. Jumlah ${k}?`, g: benda(k, a, 0, 80, 4), a: a + b, w: T(a, b), t: `Mula dari ${a}.` }; },
  () => { const a = R(11, 15), b = R(5, 9); return { q: 'Ayat mana sesuai?', g: barJ(a, b, '?', 470), a: `${a} + ${b}`, p: [`${a} − ${b}`, `${a + b} + ${b}`], t: 'Dua bahagian jadi satu.' }; }
], s: [
  () => { const [x, y] = ambil(NAMA, 2), [a, b] = (() => { let p; do p = tb(17, 30, R(0, 1) === 1); while (p[1] < 5); return p; })(), k = ambil(['guli', 'manik', 'cili']); return { q: `${x} ada ${a} ${k}. ${y} ada ${b} ${k}. Jumlah ${k}?`, g: barJ(a, b, '?', 470), a: a + b, w: caraT(a, b), t: 'Jumlah: kita tambah.' }; },
  () => { const [x, y] = ambil(NAMA, 2), a = R(7, 14), b = R(6, 12), k = ambil(['cili', 'guli', 'manik']); return { q: `${x} ada ${a} ${k}. ${y} ada ${b} lebih daripada ${x}. Berapa ${k} ${y}?`, g: barB(a, b, a, '?', `${b} lebih`, false, 470), a: a + b, w: T(a, b), t: 'Lebih daripada: tambah.' }; },
  () => { const x = ambil(NAMA), a = R(11, 18), b = R(3, 9); return { q: `${x} ada ${a} guli. Dia beli ${b} lagi. Ayat mana sesuai?`, a: `${a} + ${b} = ?`, p: [`${a} − ${b} = ?`, `${a + b} + ${b} = ?`], w: T(a, b), t: 'Beli lagi: semakin banyak.' }; },
  () => ({ q: 'Congak. Padankan.', pasang: beza(4, () => { const a = R(3, 9), b = R(3, 9); return [`${a} + ${b}`, a + b]; }) })
], k: [
  () => { const a = R(6, 9), b = R(3, 8); return { q: `Adam ${a} tahun. Abang ${b} tahun lebih tua. Berapa umur Abang?`, g: `<div style="display:flex;gap:40px;text-align:center;font-size:32px;font-weight:900">${[[AZ.adam, 'Adam', a], [AZ.abang, 'Abang', '?']].map(([m, n, u]) => `<div style="display:grid;justify-items:center;gap:6px">${m.replace('width="84" height="84"', 'width="150" height="150"')}<span>${n}</span><span>${u} tahun</span></div>`).join('')}</div>`, a: a + b, w: T(a, b), t: 'Lebih tua: tambah.' }; },
  () => { const a = R(9, 14), b = R(4, 9), n = ambil([15, 20]), ya = a + b <= n; return { q: `Kotak boleh isi ${n} telur sahaja. Ada ${a} telur dan ${b} telur lagi. Muat semua?`, tetap: ['Muat', 'Tidak muat'], a: ya ? 'Muat' : 'Tidak muat', w: [T(a, b), ya ? `${a + b} tidak lebih daripada ${n}` : `${a + b} lebih daripada ${n}`], t: 'Kira jumlah dahulu.' }; },
  () => { const n = ambil([15, 20, 25]), a = R(3, 7), b = n - a, c = ambil([a + 1, a + 2, b - 1, b - 2].filter(x => x !== a && x !== b && a + x !== n && b + x !== n && b + x < 41)), s = (x, y) => `${Math.min(x, y)} dan ${Math.max(x, y)}`; return { q: `Tiga kad: ${kocok([a, b, c]).join(', ')}. Dua kad mana jumlahnya ${n}?`, a: s(a, b), p: [s(a, c), s(b, c)], w: [T(b, a)], t: 'Cuba setiap pasangan.' }; }
] },
/* 5. Kenal Tolak */
{ m: [
  () => { const n = R(3, 10), b = R(1, n - 1); return { q: `${n} kurang ${b} jadi berapa?`, g: benda(ambil(BUAH), n, b), a: n - b, t: 'Bilang yang tidak dipangkah.' }; },
  () => { const [a, b] = jl(4, 10), c = a + b; return { q: `${c} kurang ${a} jadi berapa?`, g: ikatan(a, '?', c, 1.35), a: b, p: px(b, kocok([b + 1, c, a, b + 2]).concat([c + a, b + 3])), t: `${a} dan berapa jadi ${c}?` }; },
  () => { const s = ambil([['tolak', '−'], ['sama dengan', '=']]); return { q: `Mana simbol <b>${s[0]}</b>?`, tetap: ['+', '−', '='], a: s[1] }; },
  () => { const a = R(1, 5), b = R(1, 4); return { q: `Ada ${a + b} burung. ${b} terbang pergi. Tinggal berapa?`, g: `<div style="display:grid;gap:26px">${benda('terbang', b, 0, 70)}<div style="border-bottom:12px solid #8A5A2B;border-radius:6px;padding:0 20px 2px">${benda('burung', a, 0, 74)}</div></div>`, a, t: 'Bilang burung di dahan.' }; }
], s: [
  () => { let n, b; do { n = R(4, 10); b = R(1, n - 1); } while (n - b === b); return { q: 'Ayat mana sesuai?', g: benda(ambil(BUAH), n, b), a: K0(n, b), p: [`${n - b} − ${n} = ${b}`, `${n} + ${b} = ${n - b}`], w: `${n} kurang ${b} jadi ${n - b}`, t: 'Pangkah maksudnya tolak.' }; },
  () => ({ q: 'Padankan.', pasang: beza(3, () => { const n = R(4, 10), b = R(1, n - 1); return [`${n} kurang ${b} jadi ${n - b}`, K0(n, b)]; }) }),
  () => { let a, b; do [a, b] = jl(5, 10); while (a === b); return { q: 'Lihat ikatan. Kira.', g: ikatan(a, b, a + b, 1.3), f: `${a + b} − ${a} = {0} <span style="width:100%"></span> ${a + b} − ${b} = {1}`, a: [b, a], w: T(a, b), t: 'Buang satu bahagian.' }; },
  () => { const n = R(5, 10), b = R(1, n - 1); return { q: 'Lengkapkan ayat.', g: benda(ambil(BUAH), n, b), f: `${n} − {0} = {1}`, a: [b, n - b], w: `${n} kurang ${b} jadi ${n - b}`, t: 'Berapa dipangkah?' }; }
], k: [
  () => { let a, b; do [a, b] = jl(5, 10); while (a === b); const c = a + b; return { q: 'Pilih semua ayat yang betul.', g: ikatan(a, b, c, 1.2), betul: [T(a, b), K0(c, a), K0(c, b)], silap: [`${a} − ${c} = ${b}`, `${c} + ${a} = ${b}`], t: 'Nombor besar di depan simbol −.' }; },
  () => { const n = R(5, 10), b = R(1, n - 1); return { q: 'Isi nombor yang hilang.', g: ikatan('?', n - b, n, 1.35), f: `${n} − {0} = ${n - b}`, a: b, w: K0(n, b), t: `${n - b} dan berapa jadi ${n}?` }; },
  () => { const n = R(5, 9), b = R(1, 4); return { q: `${ambil(NAMA)} tulis ${n} − ${b} = ${n + b}. Itu salah. Betulkan.`, f: `${n} − ${b} = {0}`, a: n - b, w: [`${n} kurang ${b} jadi ${n - b}`, 'Tolak jadi semakin sedikit'], t: 'Tolak jadi semakin sedikit.' }; }
] },
/* 6. Tolak hingga 10 */
{ m: [
  () => { const n = R(4, 10), b = R(1, n - 1); return { q: 'Kira baki.', g: hijau(n, b), f: `${n} − ${b} = {0}`, a: n - b, t: 'Bilang yang tidak dipangkah.' }; },
  () => { const n = R(5, 10), b = R(2, Math.min(6, n)); return { q: `${n} − ${b} = ?`, lebar: true, g: gn(n, -1, b), a: n - b, p: px(n - b, [n - b + 1, n - b - 1, b, n - b + 2, n]), t: `Mula di ${n}. Lompat ke belakang.` }; },
  () => { const n = R(3, 10), b = R(1, n - 1); return { q: 'Kira baki.', f: `${n} − ${b} = {0}`, a: n - b, t: 'Guna jari.' }; },
  () => { const n = R(2, 10), s = R(0, 1); return { q: `${n} − ${s ? n : 0} = ?`, a: s ? 0 : n, p: px(s ? 0 : n, [0, n, 1, n + 1, 2]), t: s ? 'Buang semuanya.' : '0 maksudnya tiada dibuang.' }; }
], s: [
  () => ({ q: 'Padankan dengan baki.', pasang: beza(4, () => { const n = R(4, 10), b = R(1, n - 1); return [`${n} − ${b}`, n - b]; }) }),
  () => { const h = R(2, 5), A = ambil(J(1, 10 - h), 3); return { q: `Pilih semua yang bakinya <b>${h}</b>.`, betul: [`${h + A[0]} − ${A[0]}`, `${h + A[1]} − ${A[1]}`], silap: [`${h + A[2]} − ${A[2] - 1}`, `${h + A[0] - 1} − ${A[0]}`], t: 'Kira setiap kad.' }; },
  () => { const n = R(5, 9), b = R(2, n - 1); return { q: 'Kira.', g: Lazim('−', [n, b], { m: 0, c: 110, h: 76 }).html, a: n - b, w: K0(n, b), t: `Bilang ke belakang dari ${n}.` }; },
  () => { const n = R(6, 10), b = R(1, n - 2); return { q: `${b} telur menetas. Tinggal berapa telur?`, g: benda('telur', n, 0, 78), a: n - b, w: K0(n, b), t: `Pangkah ${b} telur.` }; }
], k: [
  () => { const n = R(6, 10), b = R(1, n - 1); return { q: 'Isi nombor yang hilang.', f: `${n} − {0} = ${n - b}`, a: b, w: K0(n, b), t: `${n - b} dan berapa jadi ${n}?` }; },
  () => { const n = R(6, 10), h = R(1, 4), k = ambil(['oren', 'tomato']); return { q: `Dahulu ada ${n} ${k}. Sekarang tinggal ini. Berapa sudah dimakan?`, g: benda(k, h, 0, 90, 2), a: n - h, w: K0(n, n - h), t: `${n} tolak berapa tinggal ${h}?` }; },
  () => { const h = R(2, 5), [a, c] = ambil(J(1, 10 - h), 2); return { q: 'Kiri dan kanan mesti sama.', f: `${h + a} − ${a} = ${h + c} − {0}`, a: c, w: [K0(h + a, a), K0(h + c, c)], t: `Kira ${h + a} − ${a} dahulu.` }; }
] },
/* 7. Tolak hingga 30 */
{ m: [
  () => { const p = R(1, 2), s = R(2, 9), b = R(1, s), n = p * 10 + s; return { q: 'Kira baki.', g: blk([p], [s], { xs: S0(b, s - b) }), f: `${n} − ${b} = {0}`, a: n - b, t: 'Bilang yang tidak dipangkah.' }; },
  () => { const [a, b] = tk(false); return { q: 'Kira baki.', g: lz('−', a, b), a: a - b, t: 'Tolak sa dahulu.' }; },
  () => { const s = R(3, 9), b = R(1, s), n = 10 + s; return { q: `${n} − ${b} = ?`, g: bing2(n, b), a: n - b, p: px(n - b, kocok([n - b + 1, n - b - 1, s - b, n + b])), t: 'Bilang yang tidak dipangkah.' }; },
  () => { const p = ambil([20, 30]), b = p === 30 ? ambil([10, 20]) : 10; return { q: 'Kira baki.', g: `<div style="display:flex;gap:14px">${ulang(p / 10, i => `<span class="${i >= (p - b) / 10 ? 'x2' : ''}" style="display:block"><svg width="54" height="270" viewBox="0 0 38 190"><use href="#b10"/></svg></span>`)}</div>`, f: `${p} − ${b} = {0}`, a: p - b, t: '1 batang ialah 10.' }; }
], s: [
  () => { const n = R(11, 17), b = R(n - 9, 9), s = n - 10; return { q: 'Kira baki.', g: bing2(n, b), f: `${n} − ${b} = {0}`, a: n - b, w: [K0(n, s), ...(b > s ? [K0(10, b - s)] : [])], t: 'Tolak hingga 10 dahulu.' }; },
  () => { const [a, b] = tk(true, 30); return { q: 'Kira baki.', g: lz('−', a, b), a: a - b, w: caraK(a, b), t: 'Sa tidak cukup? Tukar 1 puluh.' }; },
  () => { const p = R(1, 2), s = R(0, 8), n = p * 10 + s; return { q: `Tukar 1 puluh kepada sa. ${n} jadi berapa?`, g: blk([p], [s]), f: '{0} puluh &nbsp; {1} sa', a: [p - 1, 10 + s], w: `1 puluh jadi 10 sa. ${T(10, s)}`, t: '1 puluh ialah 10 sa.' }; },
  () => ({ q: 'Padankan dengan baki.', pasang: beza(4, () => { const [a, b] = tk(R(0, 1) === 1); return [`${a} − ${b}`, a - b]; }) })
], k: [
  () => { const a = R(2, 5) + 20, b = R(a % 10 + 1, 9), x = 20 + b - a % 10; return { q: `${ambil(NAMA)} tulis ${a} − ${b} = ${x}. Itu salah. Betulkan.`, f: `${a} − ${b} = {0}`, a: a - b, w: caraK(a, b), t: `${a % 10} sa tidak cukup. Tukar 1 puluh.` }; },
  () => { const s = R(1, 7), b = R(s + 1, 9), n = 20 + s; return { q: 'Apakah digit dalam ▢?', g: `<div style="font-size:64px;font-weight:900">2▢ − ${b} = ${n - b}</div>`, a: s, w: [T(n - b, b), K0(n, b)], t: `Cuba ${n - b} tambah ${b}.` }; },
  () => { const h = R(8, 14), A = ambil(J(3, 9), 3); return { q: `Pilih semua yang bakinya <b>${h}</b>.`, betul: [`${h + A[0]} − ${A[0]}`, `${h + A[1]} − ${A[1]}`], silap: [`${h + A[2] + 1} − ${A[2]}`, `${h + A[0] + 2} − ${A[0]}`], t: 'Tolak sa dahulu.' }; }
] },
/* 8. Selesaikan Tolak */
{ m: [
  () => { const n = R(5, 10), b = R(1, n - 1), k = ambil(['tomato', 'oren', 'cili']); return { q: `Ibu guna ${b} ${k}. Tinggal berapa?`, g: benda(k, n, b, 78), a: n - b, w: K0(n, b), t: 'Tinggal: kita tolak.' }; },
  () => { const b = R(2, 9), h = R(2, 9), n = b + h; return { q: `Congak: ${n} − ${b} = ?`, a: h, p: px(h, kocok([h + 1, h - 1, h + 2, n + b])), t: `${b} dan berapa jadi ${n}?` }; },
  () => { const [x, y] = ambil(NAMA, 2), [a, b] = ambil(J(1, 7), 2); return { q: 'Beza bilangan kiub?', g: baris([[x, kb(a, U, 50)], [y, kb(b, K, 50)]]), a: Math.abs(a - b), w: K0(Math.max(a, b), Math.min(a, b)), t: 'Beza: kita tolak.' }; },
  () => { const b = R(5, 9), a = R(5, 9), s = a + b; return { q: 'Ayat mana sesuai?', g: barJ(a, b, s, 470, 1), a: `${s} − ${a}`, p: [`${s} + ${a}`, `${a} − ${s}`], t: 'Buang satu bahagian.' }; }
], s: [
  () => { const [x, y] = ambil(NAMA, 2), [a, b] = tk(R(0, 1) === 1), k = ambil(['guli', 'manik', 'kambing']); return { q: `${x} ada ${a} ${k}. ${y} ada ${b} ${k}. Berapa bezanya?`, a: a - b, w: caraK(a, b), t: 'Beza: kita tolak.' }; },
  () => { const [x, y] = ambil(NAMA, 2), h = R(6, 13), b = R(8, 15); return { q: `${x} ada ${h + b} manik. ${y} ada ${b} kurang daripada ${x}. Berapa manik ${y}?`, g: barB(h, b, h + b, '?', `${b} kurang`, true, 470), a: h, w: K0(h + b, b), t: 'Kurang daripada: tolak.' }; },
  () => { const a = R(14, 25), b = R(3, 9), x = ambil(NAMA); return { q: `${x} ada ${a} guli. ${b} hilang. Ayat mana sesuai?`, a: `${a} − ${b} = ?`, p: [`${a} + ${b} = ?`, `${b} − ${a} = ?`], w: K0(a, b), t: 'Hilang: semakin sedikit.' }; },
  () => { const n = R(12, 20), b = R(3, 9), k = ambil(['tomato', 'oren', 'telur']); return { q: `Ada ${n} ${k}. ${b} sudah dijual. Tinggal berapa?`, g: benda(k, n, 0, 62), a: n - b, w: caraK(n, b).slice(-1), t: 'Tinggal: kita tolak.' }; }
], k: [
  () => { const k = R(8, 19), m = k + R(3, 9); return { q: `Ada ${m} murid dan ${k} kerusi. Berapa murid tiada kerusi?`, a: m - k, w: K0(m, k), t: 'Seorang satu kerusi.' }; },
  () => { const b = R(3, 9), h = R(6, 15), x = ambil(NAMA), k = ambil(['guli', 'manik']); return { q: `${x} beri ${b} ${k} kepada adik. Sekarang tinggal ${h}. Dahulu ada berapa?`, a: b + h, w: [T(h, b), `Semak: ${K0(b + h, b)}`], t: 'Dahulu lebih banyak.' }; },
  () => { const d = R(4, 8), a = R(9, 14), b = a + d, c = b + ambil([1, 2, 3].filter(x => x !== d)), s = (x, y) => `${x} dan ${y}`; return { q: `Tiga kad: ${kocok([a, b, c]).join(', ')}. Dua kad mana bezanya ${d}?`, a: s(b, a), p: [s(c, a), s(c, b)], w: K0(b, a), t: 'Tolak setiap pasangan.' }; }
] }
  ];
});
