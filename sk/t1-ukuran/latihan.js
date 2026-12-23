'use strict';
/* Tahun 1 · Bab 6: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Rajah ikut skala: panjang dikira daripada data. */
latihan(({ R, ambil, px, kocok }) => {
  const NAMA = ['Aina', 'Lim', 'Ravi', 'Sara', 'Amir', 'Devi', 'Mei', 'Hadi'], J = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), Bs = t => t[0].toUpperCase() + t.slice(1);
  const tg = s => s.replace('<svg ', '<svg style="margin:auto" '), UB = ['depa', 'hasta', 'jengkal', 'tapak', 'langkah'];
  // objek dan panjang munasabah dalam cm: [nama, min, maks]
  const CM = { klip: ['klip', 3, 5], pemadam: ['pemadam', 4, 6], krayon: ['krayon', 6, 9], pensel: ['pensel', 9, 13], pen: ['pen', 11, 13], penanda: ['pen penanda', 10, 12], sikat: ['sikat', 10, 13], gunting: ['gunting', 10, 13], penyepit: ['penyepit', 2, 3], pengasah: ['pengasah', 2, 3], putik: ['putik kapas', 6, 8] }, CK = Object.keys(CM), nm = k => CM[k][0], pj = k => R(CM[k][1], CM[k][2]);
  const tinggiO = (k, L, mx) => Math.min(mx, L * 72 * OB[k][1] / OB[k][0]);
  // satu objek atas pembaris; mula = nombor permulaan
  const pb = (k, L, o = {}) => ukurB(k, L, { n: 14, atas: 98, s: 72, h: tinggiO(k, L, 70), ...o });
  // beberapa objek bertingkat atas satu pembaris. R1: [[kunci, panjang, mula]]
  const pbB = (R1, o = {}) => { const h = R1.length > 2 ? 44 : 54; return pembaris(o.n || 14, { s: 72, atas: R1.length * h + 6, isi: (X, a) => R1.map(([k, L, m = 0], i) => obj(k, X(m), i * h + h - 2, L * 72, tinggiO(k, L, h - 8)) + putus(X(m), i * h + 4, a) + putus(X(m + L), i * h + 4, a)).join('') }); };
  const ruang = (a, b, n = 14) => pembaris(n, { atas: 66, s: 72, isi: (X, y) => J(a, b - 1).map((i, k) => `<rect x="${X(i) + 2}" y="${y - 54}" width="68" height="48" rx="8" fill="${k % 2 ? '#8FC7F5' : '#F7A6C4'}" stroke="${DK}" stroke-width="2.5"/>`).join('') });
  // pembaris dengan nombor hilang
  const hilang = N => N.reduce((s, n) => s.replace(`>${n}</text>`, ' data-q="1">?</text>'), pembaris(13, { atas: 4, s: 76 })).replace(/fill="#23304A" text-anchor="middle" data-q="1"/g, 'fill="#C9202F" text-anchor="middle"');
  // pembaris kecil untuk kad pilihan: krayon dari a hingga b, n ruang
  const mini = (a, b, n = 8, k = 'krayon') => `<svg class="gb" style="margin:auto" width="${n * 40 + 26}" height="118" viewBox="0 0 ${n * 40 + 26} 118" role="img" aria-label="Pembaris"><rect x="2" y="56" width="${n * 40 + 22}" height="58" rx="6" fill="#CFE6FA" stroke="#2E6FA8" stroke-width="4"/>${J(0, n).map(i => grs(13 + i * 40, 58, 13 + i * 40, 76) + teks(13 + i * 40, 105, i, 26)).join('')}${obj(k, 13 + a * 40, 50, (b - a) * 40, 34)}${putus(13 + a * 40, 6, 76)}${putus(13 + b * 40, 6, 76)}</svg>`;
  // objek dan unit bukan piawai di bawahnya, unit boleh ditentukan tempatnya. A: [[x, w]]
  const cara = A => gb(330, 150, obj('krayon', 15, 62, 300) + putus(15, 8, 140) + putus(315, 8, 140) + A.map(([x, l]) => obj('klip', 15 + x, 118, l)).join(''), 'krayon dan klip', .95).replace('<svg ', '<svg style="margin:auto" ');
  const UN = [['klip', 'klip', 96], ['syiling', 'syiling', 72], ['pengasah', 'pengasah', 88]];
  const satu = (k, n, [u, , s]) => jajar([[k, n, CM[k] ? nm(k) : k]], n * s > 1000 ? 1000 / n : s, { u, hh: 84 });
  const meja = (n, s = 104) => gb(n * s + 60, 190, `<rect x="30" y="8" width="${n * s}" height="46" rx="8" fill="#C98A4B" stroke="${DK}" stroke-width="3"/>${teks(30 + n * s / 2, 42, 'meja', 32, '#fff')}${putus(30, 60, 184)}${putus(30 + n * s, 60, 184)}${J(0, n - 1).map(i => obj('tangan', 30 + i * s, 182, s, 110)).join('')}`, `meja, ${n} tapak tangan`);
  // objek berdiri dengan blok: [kunci, lebar, nama]
  const BD = [['bekas', 100, 'bekas', 2, 4], ['cawan', 100, 'cawan', 3, 5], ['botol', 70, 'botol', 6, 8], ['kon', 90, 'kon', 3, 6], ['bakul', 100, 'bakul', 3, 6]];
  const diri = X => { const m = Math.max(...X.map(x => x[1])); return berdiri(X.map(([o, v]) => [o[0], o[1], v, o[2]]), Math.min(34, 250 / m), { j: 14 }); };
  // tinggi dalam cm: [kunci, lebar, nama, min, maks] gandaan 10
  const TT = [['laci', 90, 'laci', 40, 60], ['meja', 150, 'meja', 60, 80], ['kerusi', 90, 'kerusi', 80, 90], ['bangku', 90, 'bangku', 50, 70], ['rak', 110, 'rak', 80, 100], ['penyapu', 90, 'penyapu', 90, 100], ['bakul', 100, 'bakul', 30, 40]];
  const tt = n => { let X; do X = ambil(TT, n).map(o => [o, R(o[3], o[4], 10)]); while (new Set(X.map(x => x[1])).size < n); return X; };
  const bl = X => bilik(X.map(([o, v]) => [o[0], o[1], v, o[2]]), { j: X.length > 2 ? 34 : 60 });
  const panjang2 = n => { let X; do X = ambil(CK, n).map(k => [k, pj(k)]); while (new Set(X.map(x => x[1])).size < n || X.filter(x => /^pen(anda)?$/.test(x[0])).length > 1); return X; };
  const urutN = X => [...X].sort((a, b) => a[1] - b[1]);
  // panjang dalam syiling, saiz ikut objek
  const syl = n => { const S = { klip: [2, 3], pemadam: [3, 4], krayon: [4, 5], pensel: [6, 9], pen: [7, 9], sikat: [5, 7], putik: [3, 5], berusgigi: [6, 8] }; let X; do X = ambil(Object.keys(S), n).map(k => [k, R(...S[k])]); while (new Set(X.map(x => x[1])).size < n); return X; }, ns = k => k === 'berusgigi' ? 'berus gigi' : nm(k);
  const jj = X => jajar(X.map(([k, v]) => [k, v, ns(k)]), X.length > 2 ? 54 : 66, { hh: X.length > 2 ? 52 : 66 });

  return [
/* 1. Ukur dengan Badan */
{ m: [
  () => { const n = ambil(UB); return { q: 'Ini satu apa?', g: bdn(n, 410), a: n, p: ambil(UB.filter(x => x !== n), 3), t: 'Tiru dengan badan.' }; },
  () => { const [n, a, b] = ambil(UB, 3); return { q: `Mana satu <b>${n}</b>?`, a: tg(bdn(n, 230)), p: [a, b].map(x => tg(bdn(x, 230))), t: 'Lihat anak panah merah.' }; },
  () => { const n = R(3, 9); return { q: 'Panjang meja ini berapa jengkal?', lebar: true, g: meja(n), f: '{0} jengkal', a: n, t: 'Kira tapak tangan.' }; },
  () => { const [a, b, w] = ambil([['gol', 'kon', 'tinggi'], ['kon', 'gol', 'rendah'], ['talipanjang', 'baton', 'panjang'], ['baton', 'talipanjang', 'pendek']]), N = { gol: 'tiang gol', kon: 'kon', talipanjang: 'tali', baton: 'baton' }, d = /tinggi|rendah/.test(w); return { q: `Mana yang <b>${w}</b>?`, g: d ? gb(400, 320, obj('gol', 60, 310, 120) + obj('kon', 260, 310, 90) + grs(20, 312, 380, 312)) : gb(470, 200, obj('talipanjang', 10, 60, 450, 26) + obj('baton', 10, 160, 120, 26)), tetap: kocok([N[a], N[b]]), a: N[a], t: d ? 'Lihat dari bawah ke atas.' : 'Lihat dari kiri ke kanan.' }; }
], s: [
  () => ({ q: 'Padankan.', pasang: ambil(UB, 3).map(n => [tg(bdn(n, 140)), n]), t: 'Tiru dengan badan.' }),
  () => { const [x, a] = ambil([['buku', 'jengkal'], ['padang', 'langkah'], ['meja', 'jengkal'], ['kelas', 'langkah']]); return { q: `Mahu ukur panjang <b>${x}</b>. Mana lebih sesuai?`, tetap: ['jengkal', 'langkah'], a, w: a === 'jengkal' ? `${Bs(x)} pendek: guna jengkal` : `${Bs(x)} panjang: guna langkah`, t: 'Benda itu panjang atau pendek?' }; },
  () => { const [a, b, c] = ambil(['A', 'B', 'C', 'D'], 3), m = R(150, 290), T = (x, l) => `<circle cx="${x}" cy="70" r="9" fill="#E0303F"/>${teks(x, 40, l, 38)}`; return { q: 'Mahu ukur panjang papan. Ukur dari mana ke mana?', g: gb(470, 200, `<rect x="30" y="70" width="410" height="110" rx="6" fill="#fff" stroke="#5B6680" stroke-width="7"/>${T(30, a)}${T(m, b)}${T(440, c)}`, 'papan putih'), a: `${a} ke ${c}`, p: [`${a} ke ${b}`, `${b} ke ${c}`], w: 'Dari hujung ke hujung', t: 'Cari dua hujung papan.' }; },
  () => ({ q: 'Pilih semua ukuran guna <b>badan</b>.', betul: ambil(UB, 3), silap: ambil(['klip', 'pensel', 'pemadam', 'buku'], 2), t: 'Tangan, kaki, langkah.' })
], k: [
  () => { const [x, y] = ambil(NAMA, 2), [a, b] = ambil(J(4, 9), 2), p = R(0, 1); return { q: `Meja yang sama. ${x} dapat ${a} jengkal. ${y} dapat ${b} jengkal. Jengkal siapa lebih <b>${p ? 'panjang' : 'pendek'}</b>?`, tetap: [x, y], a: (a < b) === !!p ? x : y, w: ['Jengkal panjang: bilangan sedikit', `${Math.min(a, b)} kurang daripada ${Math.max(a, b)}`], t: 'Tangan besar perlu sedikit jengkal.' }; },
  () => { const s = R(0, 1); return { q: `Ayah dan adik ukur bilik yang sama guna tapak kaki. Siapa dapat bilangan lebih <b>${s ? 'banyak' : 'sedikit'}</b>?`, tetap: ['ayah', 'adik'], a: s ? 'adik' : 'ayah', w: 'Tapak adik pendek: perlu lebih banyak tapak', t: 'Tapak siapa lebih pendek?' }; },
  () => { const a = R(5, 9), b = R(2, a - 2); return { q: `Panjang meja ${a} jengkal. Panjang buku ${b} jengkal. Meja lebih berapa jengkal?`, f: '{0} jengkal', a: a - b, w: `${a} − ${b} = ${a - b}`, t: 'Kira bezanya.' }; }
] },
/* 2. Ukur Guna Objek */
{ m: [
  () => { const u = UN[0], k = ambil(['pensel', 'krayon', 'pen', 'sikat']), n = R(3, 8); return { q: `Panjang ${nm(k)} berapa klip?`, lebar: true, g: satu(k, n, u), f: '{0} klip', a: n, t: 'Kira dari hujung kiri.' }; },
  () => { const u = UN[1], k = ambil(['pensel', 'krayon', 'penanda', 'putik']), n = R(3, 9); return { q: `Panjang ${nm(k)}?`, lebar: true, g: satu(k, n, u), a: `${n} syiling`, p: px(n, [n - 1, n + 1, n + 2, n - 2]).map(x => `${x} syiling`), t: 'Kira satu-satu.' }; },
  () => { const o = ambil(BD), n = R(o[3], o[4]); return { q: `Tinggi ${o[2]} berapa blok?`, g: diri([[o, n]]), f: '{0} blok', a: n, t: 'Kira dari bawah.' }; },
  () => { const u = UN[2], k = ambil(['pensel', 'pen', 'sikat']), n = R(4, 8); return { q: `Panjang ${nm(k)} berapa pengasah?`, lebar: true, g: satu(k, n, u), f: '{0} pengasah', a: n, t: 'Kira dari hujung kiri.' }; }
], s: [
  () => { const n = ambil([3, 4]), l = 300 / n, B = J(0, n - 1).map(i => [i * l, l]), X = [cara([[0, 60], [60, 110], [170, 50], [220, 80]]), cara(n === 4 ? [[0, 75], [112, 75], [225, 75]] : [[0, 75], [125, 75], [225, 75]])]; return { q: 'Cara ukur mana betul?', a: cara(B), p: X, w: 'Klip sama saiz dan rapat', t: 'Sama saiz? Ada ruang kosong?' }; },
  () => { const X = syl(3); return { q: 'Padankan.', lebar: true, g: jj(X), pasang: X.map(([k, v]) => [ns(k), `${v} syiling`]), t: 'Ikut garis merah ke bawah.' }; },
  () => { const X = syl(2); return { q: 'Kira syiling.', lebar: true, g: jj(X), f: X.map(([k], i) => `<span class="psg">${ns(k)}: {${i}}</span>`).join(' &nbsp; '), a: X.map(x => x[1]), w: X.map(([k, v]) => `${ns(k)} ${v} syiling`).join(', '), t: 'Ikut garis merah ke bawah.' }; },
  () => { const [x, y] = ambil([['pengasah', 'pen'], ['klip', 'sikat'], ['syiling', 'pensel']]); return { q: 'Mahu ukur krayon. Mana lebih sesuai?', g: gb(470, 120, obj('krayon', 60, 90, 340)), tetap: kocok([x, y]).map(k => `<span style="display:grid;justify-items:center;gap:6px;width:260px">${tg(gbo(k, k === x ? 60 : 240))}<span>${k}</span></span>`), a: `<span style="display:grid;justify-items:center;gap:6px;width:260px">${tg(gbo(x, 60))}<span>${x}</span></span>`, w: `${Bs(x)} lebih pendek daripada krayon`, t: 'Guna objek yang pendek.' }; }
], k: [
  () => { const s = R(0, 1); return { q: `Ukur meja guna klip. Kemudian guna pensel. Mana perlu lebih <b>${s ? 'banyak' : 'sedikit'}</b>?`, g: gb(470, 200, obj('klip', 20, 60, 100) + obj('pensel', 20, 160, 380)), tetap: ['klip', 'pensel'], a: s ? 'klip' : 'pensel', w: s ? 'Klip pendek: perlu lebih banyak' : 'Pensel panjang: perlu sedikit', t: 'Mana lebih pendek?' }; },
  () => { const n = R(2, 6), k = ambil(['krayon', 'pensel', 'sikat']); return { q: `Panjang 1 klip ialah 2 syiling. Panjang ${nm(k)} ${n} klip. Berapa syiling?`, g: jajar([['klip', 2, 'klip']], 150, { hh: 90 }), f: '{0} syiling', a: n * 2, w: J(1, n).map(i => i * 2).join(', '), t: 'Setiap klip, kira 2 syiling.' }; },
  () => { const n = 10, a = R(1, 3), L = R(3, 6), k = ambil(['krayon', 'pemadam', 'sikat']); return { q: `Panjang ${nm(k)} berapa syiling?`, lebar: true, g: gb(n * 74 + 40, 184, obj(k, 20 + a * 74, 86, L * 74, Math.min(74, L * 74 * OB[k][1] / OB[k][0])) + putus(20 + a * 74, 6, 176) + putus(20 + (a + L) * 74, 6, 176) + J(0, n - 1).map(i => obj('syiling', 20 + i * 74, 172, 74)).join(''), `${n} syiling`), f: '{0} syiling', a: L, w: `Kira antara dua garis merah: ${L}`, t: 'Kira syiling di bawahnya sahaja.' }; }
] },
/* 3. Banding Objek */
{ m: [
  () => { const X = syl(2), p = R(0, 1), u = urutN(X); return { q: `Mana lebih <b>${p ? 'panjang' : 'pendek'}</b>?`, lebar: true, g: jj(X), tetap: X.map(x => ns(x[0])), a: ns(u[p][0]), t: 'Banding bilangan syiling.' }; },
  () => { let X; do X = ambil(BD, 2).map(o => [o, R(o[3], o[4])]); while (X[0][1] === X[1][1]); const p = R(0, 1), u = urutN(X); return { q: `Mana lebih <b>${p ? 'tinggi' : 'rendah'}</b>?`, g: diri(X), tetap: X.map(x => x[0][2]), a: u[p][0][2], t: 'Banding bilangan blok.' }; },
  () => { const X = syl(3), p = R(0, 1), u = urutN(X); return { q: `Mana <b>paling ${p ? 'panjang' : 'pendek'}</b>?`, lebar: true, g: jj(X), tetap: X.map(x => ns(x[0])), a: ns(u[p ? 2 : 0][0]), t: 'Ikut garis merah.' }; },
  () => { const s = R(0, 1), a = R(3, 6), b = s ? a : a + 1, [x, y] = ambil(['krayon', 'putik', 'sikat', 'pemadam'], 2); return { q: 'Sama panjang atau tidak?', lebar: true, g: jj([[x, a], [y, b]]), tetap: ['sama panjang', 'tidak sama'], a: s ? 'sama panjang' : 'tidak sama', t: 'Lihat hujung kanan.' }; }
], s: [
  () => { const u = urutN(syl(2)), [a, b] = u; return { q: `${Bs(ns(b[0]))} lebih berapa syiling daripada ${ns(a[0])}?`, lebar: true, g: jj(u), f: '{0} syiling', a: b[1] - a[1], w: `${b[1]} − ${a[1]} = ${b[1] - a[1]}`, t: 'Kira syiling antara dua garis merah.' }; },
  () => { const X = syl(3), p = R(0, 1), u = urutN(X).map(x => ns(x[0])); return { q: p ? 'Susun: pendek ke panjang.' : 'Susun: panjang ke pendek.', lebar: true, g: jj(X), susun: p ? u : u.reverse(), t: 'Ikut garis merah.' }; },
  () => { const X = syl(2), [a, b] = X; return { q: `${Bs(ns(a[0]))} ____ ${ns(b[0])}.`, lebar: true, g: jj(X), tetap: ['lebih panjang daripada', 'lebih pendek daripada'], a: a[1] > b[1] ? 'lebih panjang daripada' : 'lebih pendek daripada', w: `${a[1]} syiling dan ${b[1]} syiling`, t: `Mula dengan ${ns(a[0])}.` }; },
  () => { let X; do X = ambil(BD, 3).map(o => [o, R(o[3], o[4])]); while (new Set(X.map(x => x[1])).size < 3); const p = R(0, 1), u = urutN(X); return { q: `Mana <b>paling ${p ? 'tinggi' : 'rendah'}</b>?`, g: diri(X), tetap: X.map(x => x[0][2]), a: u[p ? 2 : 0][0][2], w: X.map(([o, v]) => `${o[2]} ${v} blok`).join(', '), t: 'Kira blok setiap objek.' }; }
], k: [
  () => { const [a, b] = urutN(syl(2)); return { q: `${Bs(ns(a[0]))} kurang berapa syiling daripada ${ns(b[0])}?`, lebar: true, g: jj([a, b]), f: '{0} syiling', a: b[1] - a[1], w: `${a[1]} + ${b[1] - a[1]} = ${b[1]}`, t: `Bilang dari ${a[1]} hingga ${b[1]}.` }; },
  () => { const [x, y] = ambil(NAMA, 2), a = R(5, 12), d = R(2, 4), l = R(0, 1); return { q: `Reben ${x} ${a} klip. Reben ${y} ${d} klip lebih ${l ? 'panjang' : 'pendek'} daripada reben ${x}. Berapa klip reben ${y}?`, f: '{0} klip', a: l ? a + d : a - d, w: l ? `${a} + ${d} = ${a + d}` : `${a} − ${d} = ${a - d}`, t: l ? 'Lebih panjang: tambah.' : 'Lebih pendek: tolak.' }; },
  () => { const [a, b, c] = ambil(NAMA, 3), p = R(0, 1); return { q: `${a} lebih tinggi daripada ${b}. ${b} lebih tinggi daripada ${c}. Siapa <b>paling ${p ? 'tinggi' : 'rendah'}</b>?`, tetap: kocok([a, b, c]), a: p ? a : c, w: `Tinggi ke rendah: ${a}, ${b}, ${c}`, t: 'Lukis tiga garis.' }; }
] },
/* 4. Kenal Sentimeter */
{ m: [
  () => { const n = R(1, 12); return { q: 'Nombor apa yang hilang?', lebar: true, g: hilang([n]), a: n, t: `Baca nombor sebelumnya.` }; },
  () => { const a = R(0, 11), n = ambil([1, 1, 2, 3]), b = Math.min(13, a + n); return { q: `Dari ${a} hingga ${b}, berapa sentimeter?`, lebar: true, g: ruang(a, b, 13), f: '{0} cm', a: b - a, t: 'Satu ruang ialah 1 cm.' }; },
  () => { const k = ambil(CK), L = pj(k); return { q: `Panjang ${nm(k)} berapa cm?`, lebar: true, g: pb(k, L), f: '{0} cm', a: L, t: 'Baca nombor di hujung kanan.' }; },
  () => { const n = R(2, 15); return { q: `Mana <b>${kataTeks(n)} sentimeter</b>?`, a: `${n} cm`, p: px(n, [n + 1, n > 10 ? n - 10 : n + 10, n - 1, n + 2]).map(x => `${x} cm`), t: 'cm dibaca sentimeter.' }; }
], s: [
  () => ({ q: 'Padankan.', pasang: ambil(J(2, 15), 4).map(n => [`${kataTeks(n)} sentimeter`, `${n} cm`]) }),
  () => { const a = R(2, 6), L = R(3, 7); return { q: 'Kira ruang berwarna. Berapa cm?', lebar: true, g: ruang(a, a + L), f: '{0} cm', a: L, w: `Dari ${a} hingga ${a + L}: ${L} ruang`, t: 'Satu ruang ialah 1 cm.' }; },
  () => { const k = ambil(['pensel', 'pen', 'sikat', 'gunting', 'krayon', 'penanda']), L = pj(k); return { q: `Panjang ${nm(k)}?`, lebar: true, g: pb(k, L), a: `${L} cm`, p: px(L, [L - 1, L + 1, 14]).map(x => `${x} cm`), w: `Mula 0, tamat ${L}`, t: 'Ikut garis merah.' }; },
  () => { const a = R(1, 5), b = a + R(2, 6); return { q: 'Isi dua nombor yang hilang, dari kiri.', lebar: true, g: hilang([a, b]), f: '{0} dan {1}', a: [a, b], w: `${a} dan ${b}`, t: 'Baca dari 0.' }; }
], k: [
  () => { const a = R(1, 6), n = R(3, 7); return { q: `Semut mula di ${a}. Ia berjalan ${n} cm ke kanan. Berhenti di nombor berapa?`, lebar: true, g: pembaris(14, { atas: 10, s: 72, sorot: [a] }), a: a + n, w: `${a} + ${n} = ${a + n}`, t: `Lompat ${n} kali dari ${a}.` }; },
  () => { const a = R(1, 6), n = R(3, 7); return { q: `Semut berjalan ${n} cm ke kanan. Ia berhenti di ${a + n}. Mula di nombor berapa?`, lebar: true, g: pembaris(14, { atas: 10, s: 72, sorot: [a + n] }), a, w: `${a + n} − ${n} = ${a}`, t: `Lompat ke belakang dari ${a + n}.` }; },
  () => { const [x, y] = ambil(NAMA, 2), n = R(4, 12), s = ambil([n + 1, n - 1]); return { q: `Panjang krayon ${n} cm. ${x} tulis "${kataTeks(s)} sentimeter". ${y} tulis "${kataTeks(n)} sentimeter". Siapa betul?`, tetap: [x, y], a: y, w: `${n} cm: ${kataTeks(n)} sentimeter`, t: 'Baca nombornya.' }; }
] },
/* 5. Ukur dari 0 */
{ m: [
  () => { const k = ambil(CK), L = pj(k); return { q: `Panjang ${nm(k)}?`, lebar: true, g: pb(k, L), f: '{0} cm', a: L, t: 'Baca nombor di hujung kanan.' }; },
  () => { const k = ambil(CK), L = pj(k); return { q: `Panjang ${nm(k)}?`, lebar: true, g: pb(k, L), a: `${L} cm`, p: px(L, [L + 1, L - 1, L + 2, 14]).map(x => `${x} cm`), t: 'Ikut garis merah.' }; },
  () => { const k = ambil(['krayon', 'pemadam', 'klip']); return { q: `Mahu ukur ${nm(k)}. Letak hujungnya di nombor berapa dahulu?`, lebar: true, g: pembaris(12, { atas: 10, s: 76 }), tetap: [0, 1, 12], a: 0, t: 'Mula dari tanda sifar.' }; },
  () => { const k = ambil(['pensel', 'krayon', 'reben', 'tali']), L = R(5, 14); return { q: `${Bs(k)} mula di 0 dan tamat di ${L}. Berapa panjangnya?`, f: '{0} cm', a: L, t: 'Mula di 0: baca nombor hujung.' }; }
], s: [
  () => { const L = R(3, 5), [a, b] = ambil([1, 2, 3], 2); return { q: 'Mana cara ukur dari 0?', a: mini(0, L), p: [mini(a, a + L), mini(b, b + L)], w: `Mula di 0, tamat di ${L}`, t: 'Hujung kiri mesti di 0.' }; },
  () => { const X = panjang2(2); return { q: 'Tulis panjang setiap objek.', lebar: true, g: pbB(X), f: X.map(([k], i) => `<span class="psg">${nm(k)}: {${i}} cm</span>`).join(' &nbsp; '), a: X.map(x => x[1]), w: X.map(([k, L]) => `${nm(k)} ${L} cm`).join(', '), t: 'Ikut garis merah ke pembaris.' }; },
  () => { const [a, b, c] = ambil(J(3, 7), 3); return { q: `Krayon mana panjangnya <b>${a} cm</b>?`, a: mini(0, a), p: [mini(0, b), mini(0, c)], w: `Mula 0, tamat ${a}`, t: 'Lihat hujung kanan.' }; },
  () => { const n = R(6, 14), x = ambil(NAMA); return { q: `${x} mahu potong reben ${n} cm. Reben mula di 0. Potong di nombor berapa?`, lebar: true, g: pembaris(15, { atas: 60, s: 68, isi: (X, a) => obj('reben', X(0), a - 8, 15 * 68, 40) + putus(X(0), 4, a) }), a: n, w: `Dari 0 hingga ${n}: ${n} cm`, t: `Cari ${n} pada pembaris.` }; }
], k: [
  () => { const k = ambil(['klip', 'pemadam', 'pengasah']), L = k === 'pengasah' ? R(2, 3) : R(3, 4), n = L > 3 ? 3 : R(3, 4); return { q: `${n} ${nm(k)} disusun rapat. Berapa panjang semuanya?`, lebar: true, g: pembaris(14, { atas: 96, s: 72, isi: (X, a) => J(0, n - 1).map(i => obj(k, X(i * L), a - 8, L * 72, tinggiO(k, L, 74))).join('') + putus(X(0), 4, a) + putus(X(n * L), 4, a) }), f: '{0} cm', a: n * L, w: [`Satu ${nm(k)}: ${L} cm`, `Mula 0, tamat ${n * L}`], t: 'Baca nombor di hujung akhir.' }; },
  () => { const h = R(3, 7); return { q: 'Reben ini dipotong dua, sama panjang. Berapa panjang satu bahagian?', lebar: true, g: pembaris(14, { atas: 76, s: 72, isi: (X, a) => obj('reben', X(0), a - 8, h * 144, 46) + putus(X(0), 4, a) + putus(X(h * 2), 4, a) + `<path d="M${X(h)} 6V${a}" stroke="${DK}" stroke-width="5" stroke-dasharray="10 8"/>` }), f: '{0} cm', a: h, w: [`Potong di ${h}`, `${h} + ${h} = ${h * 2}`], t: 'Lihat garis hitam di tengah.' }; },
  () => { const k = ambil(['krayon', 'pensel', 'pen']), L = pj(k), d = R(1, 3); return { q: `Dahulu ${nm(k)} ini ${L + d} cm. Sudah pendek berapa cm?`, lebar: true, g: pb(k, L), f: '{0} cm', a: d, w: `${L + d} − ${L} = ${d}`, t: 'Ukur panjang sekarang dahulu.' }; }
] },
/* 6. Ukur Bukan dari 0 */
{ m: [
  () => { const k = ambil(['klip', 'pemadam', 'krayon', 'putik']), L = pj(k), m = R(1, 13 - L); return { q: `${Bs(nm(k))} ini mula di nombor berapa?`, lebar: true, g: pb(k, L, { mula: m }), a: m, t: 'Lihat hujung kiri.' }; },
  () => { const a = R(2, 7), L = R(2, 6); return { q: `Dari ${a} hingga ${a + L}, berapa cm?`, lebar: true, g: ruang(a, a + L), f: '{0} cm', a: L, t: 'Kira ruang berwarna.' }; },
  () => { const k = ambil(['klip', 'pemadam', 'penyepit', 'pengasah']), L = pj(k), m = R(1, 6); return { q: `Panjang ${nm(k)}?`, lebar: true, g: pb(k, L, { mula: m }), a: `${L} cm`, p: px(L, [m + L, m, L + 1, L - 1, L + 2]).map(x => `${x} cm`), t: 'Kira ruang, bukan nombor hujung.' }; }
], s: [
  () => { const k = ambil(['klip', 'pemadam', 'krayon', 'putik']), L = pj(k), m = R(1, 13 - L); return { q: `Ukur ${nm(k)} ini.`, lebar: true, g: pb(k, L, { mula: m }), f: 'mula {0} &nbsp; tamat {1} &nbsp; panjang {2} cm', a: [m, m + L, L], w: `${m + L} − ${m} = ${L}`, t: 'Kira ruang dari mula hingga tamat.' }; },
  () => { const d = R(2, 5), k = ambil(['krayon', 'pemadam', 'klip']), L = pj(k), m = d + R(0, 2); return { q: `Pembaris ini patah. Panjang ${nm(k)}?`, lebar: true, g: pembaris(d + 12, { dari: d, atas: 106, s: 76, isi: (X, a) => obj(k, X(m), a - 8, L * 76, tinggiO(k, L, 80)) + putus(X(m), 4, a) + putus(X(m + L), 4, a) }), f: '{0} cm', a: L, w: `Dari ${m} hingga ${m + L}: ${L} ruang`, t: `Mula kira dari ${m}.` }; },
  () => { const S = new Map(); while (S.size < 4) { const a = R(1, 8), L = R(2, 9); if (!S.has(L)) S.set(L, `dari ${a} hingga ${a + L}`); } return { q: 'Padankan dengan panjang.', pasang: [...S].map(([L, t]) => [t, `${L} cm`]), t: 'Kira lompatan.' }; },
  () => { const L = R(3, 5), m = R(1, 8 - L), x = [L - 1, L + 1].map(l => { const s = R(0, 8 - l); return mini(s, s + l); }); return { q: `Krayon mana panjangnya <b>${L} cm</b>?`, a: mini(m, m + L), p: x, w: `Kira ${L} ruang`, t: 'Kira ruang dari hujung ke hujung.' }; }
], k: [
  () => { const k = ambil(['krayon', 'pemadam', 'klip', 'putik']), L = pj(k), m = R(1, 13 - L); return { q: `${ambil(NAMA)} kata ini ${m + L} cm. Itu salah. Panjang sebenar?`, lebar: true, g: pb(k, L, { mula: m }), f: '{0} cm', a: L, w: [`Mula di ${m}, bukan 0`, `${m + L} − ${m} = ${L}`], t: 'Lihat nombor di hujung kiri.' }; },
  () => { const m = R(2, 6), L = R(3, 8); return { q: `Tali mula di ${m}. Panjang tali ${L} cm. Tamat di nombor berapa?`, lebar: true, g: pembaris(14, { atas: 10, s: 72, sorot: [m] }), a: m + L, w: `${m} + ${L} = ${m + L}`, t: `Kira ${L} ruang dari ${m}.` }; },
  () => { const k = ambil(['klip', 'pemadam', 'krayon']), L = pj(k), m = R(1, 4); return { q: `Alih ${nm(k)} supaya mula di 0. Tamat di nombor berapa?`, lebar: true, g: pb(k, L, { mula: m }), a: L, w: [`Panjang tetap: ${m + L} − ${m} = ${L}`, `Mula 0, tamat ${L}`], t: 'Panjangnya tidak berubah.' }; }
] },
/* 7. Banding Panjang */
{ m: [
  () => { const [a, b] = ambil(J(5, 13), 2), p = R(0, 1), N = ['reben merah', 'reben hijau']; return { q: `Mana lebih <b>${p ? 'panjang' : 'pendek'}</b>?`, lebar: true, g: pbB([['reben', a], ['reben2', b]]), tetap: N, a: (a > b) === !!p ? N[0] : N[1], t: 'Lihat hujung kanan.' }; },
  () => { const [a, b] = ambil(J(3, 25), 2); return { q: `<b>${a} cm</b> &nbsp;____&nbsp; <b>${b} cm</b>`, tetap: ['lebih panjang daripada', 'lebih pendek daripada'], a: a > b ? 'lebih panjang daripada' : 'lebih pendek daripada', t: 'Banding nombor.' }; },
  () => { const N = ambil(J(3, 25), 3), p = R(0, 1); return { q: `Mana <b>paling ${p ? 'panjang' : 'pendek'}</b>?`, tetap: N.map(x => `${x} cm`), a: `${p ? Math.max(...N) : Math.min(...N)} cm`, t: 'Banding nombor.' }; },
  () => { const a = R(5, 12), s = R(0, 1), b = s ? a : a + 1; return { q: 'Sama panjang atau tidak?', lebar: true, g: pbB(kocok([['reben', a], ['reben2', b]])), tetap: ['sama panjang', 'tidak sama'], a: s ? 'sama panjang' : 'tidak sama', t: 'Lihat hujung kanan.' }; }
], s: [
  () => { const [a, b] = urutN(panjang2(2)); return { q: `${Bs(nm(b[0]))} lebih berapa cm daripada ${nm(a[0])}?`, lebar: true, g: pbB([a, b]), f: '{0} cm', a: b[1] - a[1], w: [`${nm(b[0])} ${b[1]} cm, ${nm(a[0])} ${a[1]} cm`, `${b[1]} − ${a[1]} = ${b[1] - a[1]}`], t: 'Ukur dua-dua dahulu.' }; },
  () => { const X = panjang2(3), p = R(0, 1), u = urutN(X).map(x => nm(x[0])); return { q: p ? 'Susun: pendek ke panjang.' : 'Susun: panjang ke pendek.', lebar: true, g: pbB(X), susun: p ? u : u.reverse(), t: 'Lihat hujung kanan.' }; },
  () => { const X = panjang2(3), p = R(0, 1), u = urutN(X); return { q: `${Bs(X.map(([k, L]) => `${nm(k)} ${L} cm`).join(', '))}.<br>Mana <b>paling ${p ? 'panjang' : 'pendek'}</b>?`, tetap: X.map(x => nm(x[0])), a: nm(u[p ? 2 : 0][0]), w: u.map(x => `${x[1]} cm`).join(', '), t: 'Banding nombor.' }; },
  () => { const v = R(8, 20), p = R(0, 1), a = ambil(J(1, 6), 2).map(x => v - x), b = ambil(J(1, 6), 2).map(x => v + x); return { q: `Pilih semua yang lebih ${p ? 'panjang' : 'pendek'} daripada <b>${v} cm</b>.`, betul: (p ? b : a).map(x => `${x} cm`), silap: (p ? a : b).map(x => `${x} cm`), t: 'Banding nombor.' }; }
], k: [
  () => { const [x, y] = ambil(['pensel', 'pen', 'krayon', 'sikat'], 2), a = R(10, 18), d = R(2, 6), l = R(0, 1); return { q: `Panjang ${nm(x)} ${a} cm. ${Bs(nm(y))} ${d} cm lebih ${l ? 'panjang' : 'pendek'} daripada ${nm(x)}. Panjang ${nm(y)}?`, f: '{0} cm', a: l ? a + d : a - d, w: l ? `${a} + ${d} = ${a + d}` : `${a} − ${d} = ${a - d}`, t: l ? 'Lebih panjang: tambah.' : 'Lebih pendek: tolak.' }; },
  () => { let a, b, m, n; do { a = R(5, 8); b = R(5, 8); m = R(0, 2); n = R(3, 6); } while (a === b || n + b > 14 || n + b <= m + a); const N = ['reben merah', 'reben hijau']; return { q: 'Mana lebih panjang? Hujung kiri tidak sama.', lebar: true, g: pbB([['reben', a, m], ['reben2', b, n]]), tetap: N, a: a > b ? N[0] : N[1], w: `Merah ${a} cm, hijau ${b} cm`, t: 'Kira ruang setiap reben.' }; },
  () => { const [a, b] = urutN(ambil(J(4, 13), 2).map(x => [0, x])).map(x => x[1]); return { q: 'Reben merah kurang berapa cm daripada reben hijau?', lebar: true, g: pbB([['reben', a], ['reben2', b]]), f: '{0} cm', a: b - a, w: `${a} + ${b - a} = ${b}`, t: 'Kira ruang antara dua hujung kanan.' }; }
] },
/* 8. Banding Tinggi */
{ m: [
  () => { const X = tt(2), p = R(0, 1), u = urutN(X); return { q: `Mana lebih <b>${p ? 'tinggi' : 'rendah'}</b>?`, g: bl(X), tetap: X.map(x => x[0][2]), a: u[p][0][2], t: 'Ikut garis merah.' }; },
  () => { const X = tt(1), [o, v] = X[0]; return { q: `Tinggi ${o[2]} berapa cm?`, g: bl(X), f: '{0} cm', a: v, t: 'Ikut garis merah ke pembaris.' }; },
  () => { const X = tt(3), p = R(0, 1), u = urutN(X); return { q: `Mana <b>paling ${p ? 'tinggi' : 'rendah'}</b>?`, g: bl(X), tetap: X.map(x => x[0][2]), a: u[p ? 2 : 0][0][2], t: 'Lihat bahagian atas.' }; },
  () => { const [a, b] = ambil(J(4, 10), 2); return { q: `<b>${a * 10} cm</b> &nbsp;____&nbsp; <b>${b * 10} cm</b>`, tetap: ['lebih tinggi daripada', 'lebih rendah daripada'], a: a > b ? 'lebih tinggi daripada' : 'lebih rendah daripada', t: 'Banding puluh.' }; }
], s: [
  () => { const [a, b] = urutN(tt(2)); return { q: `${Bs(b[0][2])} lebih berapa cm daripada ${a[0][2]}?`, g: bl(kocok([a, b])), f: '{0} cm', a: b[1] - a[1], w: [`${a[0][2]} ${a[1]} cm, ${b[0][2]} ${b[1]} cm`, `Kira dari ${a[1]}: ${J(1, (b[1] - a[1]) / 10).map(i => a[1] + i * 10).join(', ')}`], t: 'Kira sepuluh-sepuluh.' }; },
  () => { const X = tt(3), p = R(0, 1), u = urutN(X).map(x => x[0][2]); return { q: p ? 'Susun: rendah ke tinggi.' : 'Susun: tinggi ke rendah.', g: bl(X), susun: p ? u : u.reverse(), t: 'Ikut garis merah.' }; },
  () => { const X = tt(2), [a, b] = X; return { q: `${Bs(a[0][2])} ____ ${b[0][2]}.`, g: bl(X), tetap: ['lebih tinggi daripada', 'lebih rendah daripada'], a: a[1] > b[1] ? 'lebih tinggi daripada' : 'lebih rendah daripada', w: `${a[1]} cm dan ${b[1]} cm`, t: `Mula dengan ${a[0][2]}.` }; },
  () => { const X = tt(3); return { q: 'Padankan dengan tinggi.', g: bl(X), pasang: X.map(([o, v]) => [o[2], `${v} cm`]), t: 'Ikut garis merah ke pembaris.' }; }
], k: [
  () => { const a = R(5, 7) * 10, d = R(1, 3) * 10, l = R(0, 1), [x, y] = ambil([['Meja', 'kerusi'], ['Rak', 'laci'], ['Bangku', 'meja']]), v = l ? a + d : a - d; return { q: `${x} ${a} cm. ${Bs(y)} ${d} cm lebih ${l ? 'tinggi' : 'rendah'} daripada ${x.toLowerCase()}. Berapa tinggi ${y}?`, f: '{0} cm', a: v, w: J(0, d / 10).map(i => a + (l ? 10 : -10) * i).join(', '), t: `Kira sepuluh-sepuluh dari ${a}.` }; },
  () => { const X = tt(3), u = urutN(X), [a, b, c] = u.map(x => x[0][2]); return { q: `Saya lebih tinggi daripada ${a}. Saya lebih rendah daripada ${c}. Siapakah saya?`, g: bl(X), tetap: X.map(x => x[0][2]), a: b, w: `${u.map(x => `${x[0][2]} ${x[1]} cm`).join(', ')}`, t: 'Cari yang di tengah.' }; },
  () => { const [a, b, c] = ambil(NAMA, 3), N = ambil(J(90, 100), 3).sort((x, y) => x - y), p = R(0, 1), O = kocok([[a, N[0]], [b, N[1]], [c, N[2]]]); return { q: `${O.map(([n, v]) => `${n} ${v} cm`).join(', ')}.<br>Siapa <b>paling ${p ? 'tinggi' : 'rendah'}</b>?`, tetap: O.map(o => o[0]), a: p ? c : a, w: `Rendah ke tinggi: ${N.join(', ')}`, t: 'Banding puluh, kemudian sa.' }; }
] }
  ];
});
