'use strict';
/* Tahun 1 · Bab 3: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Wang kertas hingga RM10, syiling hingga RM1. */
latihan(({ R, ambil, px, kocok }) => {
  const NAMA = ['Aina', 'Lim', 'Ravi', 'Sara', 'Amir', 'Devi', 'Mei', 'Hadi'], NT = [100, 500, 1000], SY = [5, 10, 20, 50], WNS = { 5: 'perak', 10: 'perak', 20: 'emas', 50: 'emas' };
  const J = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), T = v => tl(v, !kts(v)), S = v => sb(v, !kts(v));
  // gambar wang besar untuk rajah; saiz ikut bilangan
  const W = a => lgk(a, kts(a[0]) ? [, 2.4, 1.5, 1.4, 1.4, 1, 1, .9, .9, .9, .9][a.length] : a.length < 2 ? 3.2 : a.length < 5 ? 2.1 : a.length < 7 ? 1.9 : 1.35, 470);
  // gambar wang kecil untuk kad pilihan
  const w = (a, m = 1) => { const K = kts(a[0]), k = (K ? a.length < 3 ? .9 : .7 : 1.15) * m, W0 = (K ? 158 : 72), H0 = K ? 88 : 72, l = Math.min(a.length, K ? 3 : 4), t = Math.ceil(a.length / l); return `<svg class="nt" style="margin:auto" width="${l * W0 * k}" height="${t * H0 * k}" viewBox="0 0 ${l * W0} ${t * H0}" role="img" aria-label="${keping(a)}">${a.map((v, i) => `<g transform="translate(${i % l * W0 + 4},${Math.floor(i / l) * H0 + 4})">${wg(v, .8).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`).join('')}</svg>`; };
  const kosong = n => `<svg class="gb" width="450" height="240" viewBox="0 0 150 80"><rect x="2" y="2" width="146" height="76" rx="10" fill="${WN[n]}"/><rect x="8" y="8" width="134" height="64" rx="6" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><circle cx="75" cy="40" r="31" fill="#fff"/>${teks(75, 56, '?', 45)}</svg>`;
  const duaB = (a, b, A = 'A', B = 'B') => `<div style="display:grid;gap:20px;width:100%">${[[A, a], [B, b]].map(([n, x]) => `<div style="display:flex;align-items:center;gap:14px;min-height:96px;background:#EEF5FF;border-radius:20px;padding:8px 14px"><b style="font-size:32px;min-width:${n.length > 1 ? 84 : 34}px;text-align:left">${n}</b><div class="lgk" style="gap:6px;justify-content:flex-start">${x.map(v => wg(v, kts(v) ? x.length > 3 ? .68 : .74 : x.length > 4 ? .95 : 1.1)).join('')}</div></div>`).join('')}</div>`;
  const kg = v => v < 1000 ? [...ulangW(500, Math.floor(v / 500)), ...ulangW(100, v % 500 / 100)] : [1000];
  // syiling paling sedikit untuk v sen
  const ks = v => { const a = []; for (const s of [50, 20, 10, 5]) while (v >= s) { a.push(s); v -= s; } return a; };
  const banding2 = (a, b) => a > b ? 'lebih daripada' : a < b ? 'kurang daripada' : 'sama dengan';
  const campur = (N, n) => { const a = N.slice(0, 2); while (a.length < n) a.push(ambil(N)); return kocok(a); };
  // barang dan julat harga (sen) yang munasabah
  const BR = { lemak: ['nasi lemak', 200, 400, .95], ayam: ['nasi ayam', 600, 900, .95], kek: ['kek', 300, 500, 1.3], buku: ['buku', 500, 900, 1.5], warna: ['pensel warna', 600, 900, 1.6], kereta: ['kereta mainan', 700, 1000, 1.5], air: ['air', 100, 200, 1.5], karipap: ['karipap', 50, 80, 1.1], pembaris: ['pembaris', 50, 90, 1.7], pengasah: ['pengasah', 40, 80, 1.6] };
  const gm = (b, k = 1) => { const [, , , z] = BR[b]; return b === 'buku' ? G.buku(z * k, '#3C8DDB', '') : G[b](z * k); }, hg = b => R(BR[b][1], BR[b][2], BR[b][1] < 100 ? 10 : 100);
  const tag = (b, h, k = 1) => brg(gm(b, k), h);
  const MAKAN = ['lemak', 'ayam', 'kek', 'buku', 'warna', 'kereta', 'air'];
  // keperluan dan kehendak
  const PER = { 'makanan': () => G.ayam(.62), 'air': () => G.air(.8), 'baju sekolah': () => G.baju(.8) }, KEH = { 'kereta mainan': () => G.kereta(.8), 'gula-gula': () => G.gula(.75), 'belon': () => G.belon(.66) };
  const kad = (n, g) => `<span style="display:grid;justify-items:center;align-content:space-between;gap:8px;height:150px">${g()}<span>${n}</span></span>`;

  return [
/* 1. Kenal Wang Kertas */
{ m: [
  () => { const v = ambil(NT); return { q: 'Berapa nilai wang ini?', g: W([v]), tetap: ['RM1', 'RM5', 'RM10'], a: T(v), t: 'Lihat nombornya.' }; },
  () => { const v = ambil(NT); return { q: 'Nombornya hilang. Wang apa?', g: kosong(v / 100), tetap: ['RM1', 'RM5', 'RM10'], a: T(v), t: 'Lihat warnanya.' }; },
  () => { const v = ambil(NT); return { q: `Apakah warna <b>${T(v)}</b>?`, tetap: ['biru', 'hijau', 'merah'], a: WNA[v / 100] }; },
  () => { const v = ambil(NT); return { q: `Mana <b>${S(v)}</b>?`, tetap: NT.map(x => nota(x / 100, 1.7)), a: nota(v / 100, 1.7), t: 'Lihat nombornya.' }; },
  () => { const v = ambil(NT); return { q: 'Sebut wang ini.', g: W([v]), tetap: NT.map(S), a: S(v), t: 'Baca nombornya.' }; }
], s: [
  () => ({ q: 'Padankan.', pasang: NT.map(v => [nota(v / 100, .95), S(v)]) }),
  () => ({ q: 'Padankan wang dengan warna.', pasang: NT.map(v => [T(v), WNA[v / 100]]) }),
  () => { const [v, x] = ambil(NT, 2); return { q: `Pilih semua tentang <b>${T(v)}</b>.`, betul: [`warna ${WNA[v / 100]}`, S(v), `nombor ${v / 100}`], silap: [`warna ${WNA[x / 100]}`, S(x)], t: 'Lihat nombor dan warna.' }; },
  () => { const A = campur(kocok(NT), 6), v = A[0], n = A.filter(x => x === v).length; return { q: `Ada berapa keping ${T(v)}?`, g: lgk(A, 1.05, 470), a: n, w: `${T(v)} warna ${WNA[v / 100]}: ${n} keping`, t: `Cari warna ${WNA[v / 100]}.` }; }
], k: [
  () => { const [v, x, y] = ambil(NT, 3); return { q: `Saya bukan warna ${WNA[x / 100]}. Saya bukan ${T(y)}. Siapakah saya?`, tetap: NT.map(z => nota(z / 100, 1.5)), a: nota(v / 100, 1.5), w: [`Warna ${WNA[x / 100]} ialah ${T(x)}`, `Tinggal ${T(v)}`], t: 'Buang dua wang dahulu.' }; },
  () => { const [v, x] = ambil(NT, 2), ya = R(0, 1); return { q: `${ambil(NAMA)} kata wang ${S(v)} warna ${WNA[(ya ? v : x) / 100]}. Betulkah?`, tetap: ['Betul', 'Salah'], a: ya ? 'Betul' : 'Salah', w: `${T(v)} warna ${WNA[v / 100]}`, t: `Ingat warna ${T(v)}.` }; },
  () => { const [v, x, y] = ambil(NT, 3), A = kocok([x, y, ambil([x, y]), ambil([x, y]), x]); return { q: 'Wang mana <b>tiada</b> di sini?', g: lgk(A, 1.05, 470), tetap: NT.map(T), a: T(v), w: `Ada ${T(Math.min(x, y))} dan ${T(Math.max(x, y))} sahaja`, t: 'Cari setiap warna.' }; }
] },
/* 2. Kenal Duit Syiling */
{ m: [
  () => { const v = ambil(SY); return { q: 'Berapa nilai syiling ini?', g: W([v]), tetap: SY.map(T), a: T(v), t: 'Lihat nombornya.' }; },
  () => { const v = ambil(SY); return { q: `Apakah warna syiling <b>${v} sen</b>?`, tetap: ['perak', 'emas'], a: WNS[v] }; },
  () => { const v = ambil(SY); return { q: `Mana <b>${S(v)}</b>?`, tetap: SY.map(x => syil(x, 2)), a: syil(v, 2), t: 'Lihat nombornya.' }; },
  () => { const s = R(0, 1), v = s ? ambil(SY) : ambil(NT); return { q: 'Ini wang apa?', g: W([v]), tetap: ['wang kertas', 'duit syiling'], a: s ? 'duit syiling' : 'wang kertas' }; }
], s: [
  () => ({ q: 'Padankan.', pasang: ambil(SY, 3).map(v => [syil(v, 1.3), S(v)]) }),
  () => { const e = R(0, 1), b = SY.filter(v => (WNS[v] === 'emas') === !!e), s = SY.filter(v => !b.includes(v)); return { q: `Pilih semua nilai syiling <b>${e ? 'emas' : 'perak'}</b>.`, betul: b.map(T), silap: s.map(T), t: e ? 'Emas warna kuning.' : 'Perak warna kelabu.' }; },
  () => { const A = campur(kocok(SY), 8), v = A[0], n = A.filter(x => x === v).length; return { q: `Ada berapa keping ${T(v)}?`, g: lgk(A, 1.5, 440), a: n, w: `${T(v)}: ${n} keping`, t: 'Lihat nombor pada syiling.' }; },
  () => { const s = R(0, 1), A = ambil(SY, 2).map(v => syil(v, 1.3)), B = ambil(NT, 2).map(v => nota(v / 100, .95)); return { q: `Pilih semua <b>${s ? 'duit syiling' : 'wang kertas'}</b>.`, betul: s ? A : B, silap: s ? B : A }; }
], k: [
  () => { const v = ambil(SY), [e, l] = { 5: ['perak', 'kurang daripada 10'], 10: ['perak', 'lebih daripada 5'], 20: ['emas', 'kurang daripada 50'], 50: ['emas', 'lebih daripada 20'] }[v]; return { q: `Saya warna ${e}. Nombor saya ${l}. Siapakah saya?`, tetap: SY.map(x => syil(x, 1.9)), a: syil(v, 1.9), w: [`Warna ${e}: ${e === 'perak' ? '5 sen, 10 sen' : '20 sen, 50 sen'}`, `Saya ${v} sen`], t: 'Lihat warna dahulu.' }; },
  () => { const e = ambil(['emas', 'perak']), A = campur(kocok(SY), 9), n = A.filter(v => WNS[v] === e).length; return n ? { q: `Ada berapa syiling warna <b>${e}</b>?`, g: lgk(A, 1.4, 440), a: n, w: `Warna ${e}: ${e === 'perak' ? '5 sen dan 10 sen' : '20 sen dan 50 sen'}`, t: 'Lihat warna, bukan nombor.' } : { q: 'Ada berapa syiling semuanya?', g: lgk(A, 1.4, 440), a: 9, w: '9 keping', t: 'Bilang satu-satu.' }; },
  () => { const v = ambil([5, 10]), s = R(0, 1); return { q: `Dua wang ini ada nombor ${v}. Mana <b>${s ? T(v) : 'RM' + v}</b>?`, tetap: [syil(v, 2.2), nota(v, 1.6)], a: s ? syil(v, 2.2) : nota(v, 1.6), w: s ? 'sen: duit syiling' : 'RM: wang kertas', t: 'Sen atau ringgit?' }; }
] },
/* 3. Nilai Wang */
{ m: [
  () => { const n = R(2, 6); return { q: 'Berapa ringgit?', g: W(ulangW(100, n)), f: 'RM {0}', a: n, t: 'Bilang satu-satu.' }; },
  () => { const n = R(2, 9); return { q: 'Berapa sen?', g: W(ulangW(10, n)), f: '{0} sen', a: n * 10, t: 'Bilang sepuluh-sepuluh.' }; },
  () => { const n = R(1, 4), A = [500, ...ulangW(100, n)]; return { q: 'Berapa ringgit?', g: W(A), a: `RM${5 + n}`, p: px(`RM${5 + n}`, [n + 1, 5 + n - 1, 5 + n + 1, 10].map(x => `RM${x}`)), t: 'Mula dengan RM5.' }; },
  () => { const s = ambil(SY), k = ambil(NT), O = kocok([syil(s, 2.2), nota(k / 100, 1.7)]); return { q: 'Nilai mana <b>lebih kecil</b>?', tetap: O, a: syil(s, 2.2), t: 'Sen lebih kecil daripada ringgit.' }; }
], s: [
  () => { const v = ambil([35, 65, 75, 80, 85, 70, 60, 55]), A = ks(v); return { q: 'Berapa sen?', g: W(A), f: '{0} sen', a: v, w: A.map((_, i) => jumW(A.slice(0, i + 1)) + ' sen').join(', '), t: 'Mula dengan nilai besar.' }; },
  () => { const s = R(0, 1); return { q: 'Susun: nilai kecil ke besar.', susun: s ? SY.map(v => syil(v, 1.4)) : NT.map(v => nota(v / 100, 1.1)), t: 'Lihat nombornya.' }; },
  () => { const N = ambil([200, 400, 600, 700, 20, 40, 60, 80], 3); return { q: 'Padankan.', pasang: N.map(v => [T(v), S(v)]) }; },
  () => { const b = ambil(['lemak', 'kek', 'buku', 'ayam']), h = hg(b), ada = ambil([h, h - 100, h + 100].filter(x => x >= 100 && x <= 900)), ya = ada >= h; return { q: `Cukupkah wang ini untuk beli ${BR[b][0]}?`, g: `${tag(b, T(h), .85)}${lgk(kg(ada), .8, 270)}`, tetap: ['Cukup', 'Tidak cukup'], a: ya ? 'Cukup' : 'Tidak cukup', w: `Ada ${T(ada)}. Harga ${T(h)}`, t: 'Bilang wang dahulu.' }; }
], k: [
  () => { const [a, b, c] = kocok([ulangW(10, R(3, 4)), ulangW(5, 5), [50]]), X = [a, b, c]; return { q: 'Nilai mana <b>paling besar</b>?', tetap: X.map(x => w(x)), a: w([50]), w: X.map(x => nl(x)).join(', '), t: 'Bilang nilai, bukan keping.' }; },
  () => { const s = ambil([10, 20]), n = s === 10 ? R(3, 8) : R(2, 4), A = ulangW(s, n); return { q: `${ambil(NAMA)} kata ini ${n} sen. Itu salah. Berapa sen?`, g: W(A), f: '{0} sen', a: s * n, w: A.map((_, i) => s * (i + 1)).join(', '), t: `Setiap syiling ${s} sen.` }; },
  () => { const n = R(2, 4); return { q: `Sebatang pensel 50 sen. Dapat beli berapa pensel?`, g: W(ulangW(100, n)), a: n * 2, w: [`RM1 dapat 2 pensel`, `RM${n} dapat ${n * 2} pensel`], t: '50 sen dan 50 sen ialah RM1.' }; }
] },
/* 4. Bina Nilai Wang */
{ m: [
  () => { const v = R(6, 9), k = v * 100; return { q: `Mana <b>RM${v}</b>?`, a: w(kg(k)), p: [w(ulangW(100, v - 4)), w(v < 9 ? kg(k + 100) : kg(k - 100))], t: 'Mula dengan RM5.' }; },
  () => { const n = R(2, 9); return { q: `Mahu buat RM${n}. Guna RM1 sahaja.`, g: `${nota(1, 2)}`, f: `{0} keping RM1`, a: n, t: 'Bilang satu-satu.' }; },
  () => { const s = ambil([50, 20, 10]), A = ulangW(s, 100 / s); return { q: 'Wang ini sama dengan RM1. RM1 ialah berapa sen?', g: W(A), f: 'RM1 = {0} sen', a: 100, t: `Bilang ${s}, ${s * 2}...` }; },
  () => { const n = R(2, 9); return { q: `Mahu buat ${n * 10} sen. Guna 10 sen sahaja.`, g: syil(10, 3), f: '{0} keping 10 sen', a: n, t: '10, 20, 30...' }; }
], s: [
  () => { const n = R(1, 4); return { q: `Lengkapkan. Mahu buat RM${5 + n}.`, g: W([500]), f: '1 keping RM5 dan <span style="width:100%"></span> {0} keping RM1', a: n, w: `RM5 tambah RM${n} ialah RM${5 + n}`, t: 'Mula dari RM5.' }; },
  () => { const v = ambil([35, 45, 65]), C = { 35: [[20, 10, 5], [10, 10, 10, 5], [20, 5, 5, 5]], 45: [[20, 20, 5], [20, 10, 10, 5]], 65: [[50, 10, 5], [20, 20, 20, 5], [50, 5, 5, 5]] }[v], X = { 35: [[20, 5], [20, 20, 5]], 45: [[20, 10, 5], [50, 5]], 65: [[50, 5], [50, 20]] }[v]; return { q: `Pilih semua yang jadi <b>${v} sen</b>.`, betul: ambil(C, 2).map(a => w(a)), silap: X.map(a => w(a)), t: 'Satu nilai, banyak cara.' }; },
  () => { const V = ambil([6, 7, 8, 9, 3], 3); return { q: 'Padankan.', pasang: V.map(v => [w(kg(v * 100), .7), `RM${v}`]), t: 'Mula dengan RM5.' }; },
  () => { const n = R(1, 5), v = 50 + n * 10; return { q: `Lengkapkan. Mahu buat ${v === 100 ? '100' : v} sen.`, g: W([50]), f: '1 keping 50 sen dan <span style="width:100%"></span> {0} keping 10 sen', a: n, w: [50, ...J(1, n).map(i => 50 + i * 10)].map(x => x + ' sen').join(', '), t: 'Mula dari 50 sen.' }; }
], k: [
  () => { const b = R(1, 4), v = 5 + b; return { q: `Buat RM${v} dengan <b>${b + 1} keping</b> wang kertas sahaja.`, f: '{0} keping RM5 dan {1} keping RM1', a: [1, b], w: `RM5 tambah RM${b} ialah RM${v}`, t: 'Berapa keping RM5 boleh guna?' }; },
  () => { const s = ambil([5, 10, 20]), A = ambil([[50], [50, 20], [20, 20], [50, 10]].filter(a => jumW(a) + s <= 100 && jumW(a) + s !== 100)), v = jumW(A) + s; return { q: `Tambah <b>satu</b> syiling untuk jadi ${v} sen. Yang mana?`, g: W(A), tetap: SY.map(x => syil(x, 1.5)), a: syil(s, 1.5), w: [`Ada ${jumW(A)} sen`, `${jumW(A)} + ${s} = ${v}`], t: 'Bilang wang yang ada dahulu.' }; },
  () => { const b = ambil(['ayam', 'warna', 'buku']), v = R(6, 9); return { q: 'Bayar dengan keping <b>paling sedikit</b>. Berapa keping wang kertas?', g: tag(b, `RM${v}`, 1.4), a: v - 4, w: [`1 keping RM5 dan ${v - 5} keping RM1`, `${v - 4} keping`], t: 'Guna RM5 dahulu. Bayar tepat.' }; }
] },
/* 5. Tukar Nilai Wang */
{ m: [
  () => { const [v, k, n] = ambil([[500, 100, 5], [1000, 500, 2], [1000, 100, 10]]); return { q: `Tukar ${T(v)}. Guna ${T(k)} sahaja.`, g: W([v]), f: `{0} keping ${T(k)}`, a: n, t: `Bilang ${T(k)} sampai ${T(v)}.` }; },
  () => { const [v, k] = ambil([[50, 10], [20, 10], [20, 5], [10, 5], [50, 5]]); return { q: `Tukar ${v} sen. Guna ${k} sen sahaja.`, g: W([v]), f: `{0} keping ${k} sen`, a: v / k, t: `Bilang ${k} sen sampai ${v} sen.` }; },
  () => { const [v, a, X] = ambil([[50, [20, 20, 10], [[20, 20, 20], [20, 10]]], [50, [10, 10, 10, 10, 10], [[10, 10, 10, 10], [20, 20]]], [20, [10, 10], [[10, 5], [5, 5]]], [500, ulangW(100, 5), [ulangW(100, 4), [500, 100]]], [1000, [500, 500], [[500, 100], [500]]]]); return { q: `Mana sama nilai dengan <b>${T(v)}</b>?`, a: w(a), p: X.map(x => w(x)), t: 'Bilang setiap kad.' }; }
], s: [
  () => { const [v, d, k, n] = ambil([[1000, 500, 100, 5], [50, 20, 10, 3], [50, 20, 5, 6], [20, 10, 5, 2]]); return { q: `Tukar ${T(v)}. Lengkapkan.`, g: W([v]), f: `1 keping ${T(d)} dan <span style="width:100%"></span> {0} keping ${T(k)}`, a: n, w: `${T(d)}, kemudian ${J(1, n).map(i => T(d + i * k)).join(', ')}`, t: `Mula dari ${T(d)}.` }; },
  () => { const P = ambil([[500, ulangW(100, 5)], [1000, [500, 500]], [50, [20, 20, 10]], [20, ulangW(5, 4)], [10, [5, 5]]], 3); return { q: 'Padankan sama nilai.', pasang: P.map(([v, a]) => [wg(v, kts(v) ? .85 : 1.1), w(a, kts(v) ? .7 : .75)]), t: 'Bilang setiap kad.' }; },
  () => ambil([
    { q: 'Pilih semua yang sama nilai dengan <b>50 sen</b>.', betul: [w([20, 20, 10]), w([20, 10, 10, 10]), w([20, 20, 5, 5])], silap: [w([20, 20, 5]), w([10, 10, 10, 10])], t: 'Bilang setiap kad.' },
    { q: 'Pilih semua yang sama nilai dengan <b>RM10</b>.', betul: [w([500, 500]), w([500, ...ulangW(100, 5)])], silap: [w([500, 100]), w(ulangW(100, 5))], t: 'Bilang setiap kad.' },
    { q: 'Pilih semua yang sama nilai dengan <b>20 sen</b>.', betul: [w([10, 10]), w([10, 5, 5]), w([5, 5, 5, 5])], silap: [w([10, 5]), w([5, 5, 5])], t: 'Bilang setiap kad.' }]),
  () => { const [v, a, j] = ambil([[50, [20, 20], 10], [20, [10, 5], 5], [50, [20, 10], 20], [100, [50, 20, 20], 10], [100, [50], 50]]); return { q: `Tukar ${v === 100 ? 'RM1' : v + ' sen'}. Satu syiling hilang. Yang mana?`, g: `${v === 100 ? nota(1, 1) : syil(v, 1.7)}<span style="font-size:44px;font-weight:900">=</span>${w([...a])}<span style="font-size:44px;font-weight:900">+ ?</span>`, tetap: SY.map(T), a: T(j), w: `${jumW(a)} + ${j} = ${v}`, t: 'Bilang syiling yang ada dahulu.' }; }
], k: [
  () => { const [v, n, k, h] = ambil([[500, 2, 100, 10], [20, 2, 10, 4], [20, 3, 10, 6], [50, 2, 10, 10], [10, 3, 5, 6], [20, 4, 10, 8]]); return { q: `${ambil(NAMA)} tukar semua wang ini kepada ${T(k)}. Dapat berapa keping?`, g: W(ulangW(v, n)), a: h, w: [`1 keping ${T(v)} jadi ${v / k} keping ${T(k)}`, `${n} keping ${T(v)} jadi ${h} keping`], t: 'Tukar satu demi satu.' }; },
  () => { const [v, k, n] = ambil([[500, 100, 5], [50, 10, 5], [1000, 500, 2], [20, 5, 4]]), x = ambil([n, n - 1, n + 1]); return { q: `Lim beri ${T(v)}. Mei beri ${x} keping ${T(k)}. Sama nilaikah?`, tetap: ['Sama nilai', 'Tidak sama'], a: x === n ? 'Sama nilai' : 'Tidak sama', w: `${x} keping ${T(k)} ialah ${T(x * k)}`, t: 'Bilang wang Mei.' }; },
  () => { const [d, k, n] = ambil([[[50, 20], 10, 3], [[50, 20, 20], 5, 2], [[50], 10, 5], [[20, 20], 20, 3]]); return { q: `Perlu berapa keping ${k} sen lagi untuk jadi RM1?`, g: W(d), a: n, w: [`Ada ${jumW(d)} sen. RM1 ialah 100 sen`, J(0, n).map(i => jumW(d) + i * k).join(', ')], t: 'RM1 ialah 100 sen.' }; }
] },
/* 6. Banding Nilai Wang */
{ m: [
  () => { const [a, b] = ambil(J(1, 10), 2); return { q: `<b>RM${a}</b> &nbsp;____&nbsp; <b>RM${b}</b>`, tetap: ['lebih daripada', 'kurang daripada'], a: banding2(a, b), t: 'Nombor mana lebih besar?' }; },
  () => { const [a, b] = ambil(J(1, 9), 2), l = R(0, 1); return { q: `Nilai mana <b>${l ? 'lebih' : 'kurang'}</b>?`, g: duaB(kg(a * 100), kg(b * 100)), tetap: ['A', 'B'], a: (a > b) === !!l ? 'A' : 'B', t: 'Bilang A. Kemudian bilang B.' }; },
  () => { const [a, b] = ambil(J(1, 9), 2); return { q: `<b>${a}0 sen</b> &nbsp;____&nbsp; <b>${b}0 sen</b>`, tetap: ['lebih daripada', 'kurang daripada'], a: banding2(a, b), t: 'Banding puluh.' }; },
  () => { const [a, b] = ambil(SY, 2), O = [syil(a, 2.2), syil(b, 2.2)]; return { q: 'Nilai mana <b>lebih besar</b>?', tetap: O, a: a > b ? O[0] : O[1], t: 'Lihat nombor pada syiling.' }; }
], s: [
  () => { const [A, B] = kocok(ambil([[[20, 20], [10, 10, 10, 10]], [[50], [20, 20, 10]], [[20, 10], [10, 10]], [[50, 5], [20, 20]], [[20, 5], [10, 10, 10]], [[50, 10], [50, 20]]])), a = jumW(A), b = jumW(B); return { q: 'Nilai A ____ nilai B', g: duaB(A, B), tetap: ['lebih daripada', 'sama dengan', 'kurang daripada'], a: banding2(a, b), w: `A ${a} sen, B ${b} sen`, t: 'Bilang dahulu.' }; },
  () => { const [x, y] = ambil(MAKAN, 2); let a, b; do { a = hg(x); b = hg(y); } while (a === b); const l = R(0, 1); return { q: `Harga mana <b>${l ? 'lebih' : 'kurang'}</b>?`, g: `<div style="display:flex;gap:26px;align-items:flex-end">${tag(x, T(a))}${tag(y, T(b))}</div>`, tetap: [BR[x][0], BR[y][0]], a: BR[(a > b) === !!l ? x : y][0], w: `${T(a)} ${banding2(a, b)} ${T(b)}`, t: 'Banding nombor.' }; },
  () => { const v = R(4, 8), b = ambil(J(1, v - 1), 2), s = ambil(J(v + 1, 10), 2); return { q: `Pilih semua yang kurang daripada <b>RM${v}</b>.`, betul: b.map(x => `RM${x}`), silap: s.map(x => `RM${x}`) }; },
  () => { const s = R(0, 1), N = ambil(J(1, 9), 4).sort((a, b) => a - b).map(x => s ? x * 10 : x * 100); return { q: 'Susun: kurang ke lebih.', susun: N.map(T), t: 'Cari paling kecil dahulu.' }; }
], k: [
  () => { const [n, m] = ambil(NAMA, 2), k = R(3, 5), [A, B] = ambil([[ulangW(5, k), [50]], [ulangW(10, 4), [50]], [ulangW(5, k), [20, 10]], [ulangW(10, 3), [20, 20]]]); return { q: `${n} ada lebih banyak keping. Siapa ada <b>nilai</b> lebih?`, g: duaB(A, B, n, m), tetap: [n, m], a: m, w: `${n} ${jumW(A)} sen, ${m} ${jumW(B)} sen`, t: 'Bilang nilai, bukan keping.' }; },
  () => { const a = R(2, 6), b = a + R(2, 3), n = R(a + 1, b - 1); return { q: `Wang ${ambil(NAMA)} lebih daripada RM${a}, tetapi kurang daripada RM${b}. Berapakah wangnya?`, a: `RM${n}`, p: px(`RM${n}`, [`RM${a}`, `RM${b}`, `RM${b + 1}`]), w: `RM${a}, ${J(a + 1, b - 1).map(x => 'RM' + x).join(', ')}, RM${b}`, t: `Bilang dari RM${a}.` }; },
  () => { const a = R(5, 9), b = R(2, a - 1); return { q: 'Berapa ringgit lagi supaya B sama dengan A?', g: duaB(kg(a * 100), kg(b * 100)), f: 'RM {0}', a: a - b, w: [`A RM${a}, B RM${b}`, `${b} + ${a - b} = ${a}`], t: 'Bilang A dan B dahulu.' }; }
] },
/* 7. Cerita Wang */
{ m: [
  () => { const b = ambil(['karipap', 'pembaris', 'pengasah']), h = b === 'karipap' ? ambil([60, 70, 80]) : ambil([50, 60, 70]), O = { 50: [20, 20, 10], 60: [50, 10], 70: [50, 20], 80: [50, 20, 10] }; return { q: `Beli ${BR[b][0]}. Mana wang yang tepat?`, g: tag(b, `${h} sen`, 1.5), a: w(O[h]), p: [w(O[h === 80 ? 70 : h + 10]), w(h === 50 ? [20, 10] : [20, 10, 10])], t: `Cari ${h} sen.` }; },
  () => { const p = R(0, 1), [n, g] = ambil(Object.entries(p ? PER : KEH)); return { q: `Ini <b>keperluan</b> atau <b>kehendak</b>?`, g: `<div style="zoom:1.7">${kad(n, g)}</div>`, tetap: ['keperluan', 'kehendak'], a: p ? 'keperluan' : 'kehendak', t: 'Keperluan: mesti ada.' }; },
  () => { const [x, y] = ambil(NAMA, 2), [a, b] = ambil(J(1, 9), 2); return { q: 'Siapa ada wang lebih?', g: duaB(kg(a * 100), kg(b * 100), x, y), tetap: [x, y], a: a > b ? x : y, w: `${x} RM${a}, ${y} RM${b}`, t: 'Bilang wang mereka.' }; },
  () => { const a = R(3, 6), s = R(1, 2); return { q: `Emak beri RM${a}. Simpan RM${s}. Tinggal berapa?`, g: W(ulangW(100, a)), f: 'RM {0}', a: a - s, w: `${a} − ${s} = ${a - s}`, t: `Ambil RM${s} keluar.` }; }
], s: [
  () => { const p = R(0, 1), A = p ? PER : KEH, B = p ? KEH : PER; return { q: `Pilih semua <b>${p ? 'keperluan' : 'kehendak'}</b>.`, betul: Object.entries(A).map(([n, g]) => kad(n, g)), silap: ambil(Object.entries(B), 2).map(([n, g]) => kad(n, g)), t: p ? 'Keperluan: mesti ada.' : 'Kehendak: mahu sahaja.' }; },
  () => { const v = ambil([500, 400]), [a, b, c] = [['air', hg('air')], ['ayam', hg('ayam')], ['kereta', hg('kereta')]]; return { q: `Ada RM${v / 100} sahaja. Boleh beli yang mana?`, tetap: kocok([a, b, c]).map(([n, h]) => `${BR[n][0]} ${T(h)}`), a: `${BR[a[0]][0]} ${T(a[1])}`, w: `${T(a[1])} kurang daripada RM${v / 100}`, t: `Cari harga kurang daripada RM${v / 100}.` }; },
  () => { const n = R(3, 9), x = ambil(NAMA); return { q: `${x} simpan RM1 setiap hari. Selepas ${n} hari, ada berapa?`, g: G.tabung(2.6, 0), f: 'RM {0}', a: n, w: J(1, n).map(i => 'RM' + i).join(', '), t: 'Satu hari RM1. Dua hari RM2.' }; },
  () => { const x = ambil(NAMA), b = ambil(['lemak', 'kek']), h = hg(b), a = h + R(1, 4) * 100; return { q: `${x} ada ${T(a)}. Dia beli ini. Tinggal berapa?`, g: tag(b, T(h), 1.5), f: 'RM {0}', a: (a - h) / 100, w: `${a / 100} − ${h / 100} = ${(a - h) / 100}`, t: 'Tinggal: kita tolak.' }; }
], k: [
  () => { const b = ambil(['kereta', 'buku', 'warna']), h = hg(b), a = R(2, h / 100 - 1); return { q: `${ambil(NAMA)} ada RM${a}. Dia mahu beli ini. Perlu simpan berapa lagi?`, g: tag(b, T(h), 1.3), f: 'RM {0}', a: h / 100 - a, w: `${a} + ${h / 100 - a} = ${h / 100}`, t: `Bilang dari RM${a} hingga RM${h / 100}.` }; },
  () => { const a = R(2, 4), b = R(1, 3), v = ambil([a + b, a + b - 1, a + b + 1]), ya = v >= a + b; return { q: `Ada RM${v}. Mahu beli nasi lemak RM${a} dan air RM${b}. Cukupkah?`, tetap: ['Cukup', 'Tidak cukup'], a: ya ? 'Cukup' : 'Tidak cukup', w: [`${a} + ${b} = ${a + b}`, `Jumlah harga RM${a + b}. Ada RM${v}`], t: 'Kira jumlah harga dahulu.' }; },
  () => { const p = ambil(['makanan', 'air']), k = ambil(['kereta mainan', 'gula-gula', 'belon'], 2), O = kocok([p, ...k]); return { q: `${ambil(NAMA)} belum makan dan minum. Wangnya cukup untuk satu sahaja. Beli mana dahulu?`, lebar: true, g: `<div style="display:flex;gap:70px;font-weight:900">${O.map(n => kad(n, PER[n] || KEH[n])).join('')}</div>`, tetap: O, a: p, w: `${Bsr(p)} ialah keperluan`, t: 'Beli keperluan dahulu.' }; }
] }
  ];
});
