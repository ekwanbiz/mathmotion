'use strict';
/* Tahun 3 · Bab 9: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Data rawak setiap kali.
   Data D: [[nama, bilangan, warna]] seperti dalam bab.js. Semua carta dilukis ikut skala daripada data yang sama. */
latihan(({ R, ambil, px, kocok }) => {
  const nama = () => ambil(['Aina', 'Wei Ling', 'Kumar', 'Adam', 'Mei', 'Devi', 'Hakim', 'Siti', 'Jason', 'Anjali']);
  const kc2 = t => t[0].toLowerCase() + t.slice(1), pn = (a, c, n) => px(a, c.filter(x => x > 0), n).map(String);
  // Tema: tajuk, unit, simbol piktograf, kategori
  const TEMA = [
    ['Buah-buahan yang Dijual', 'biji', 'bulat', [['Epal', '#D8202F'], ['Oren', '#F0902A'], ['Kiwi', '#3F9A3A'], ['Mangga', '#FFC21A']], x => `${kc2(x)} yang dijual`],
    ['Haiwan Peliharaan Murid', 'ekor', 'bulat', [['Kucing', '#F0902A'], ['Arnab', '#F26FB0'], ['Ikan', '#5AB4F0'], ['Burung', '#3F9A3A']], x => kc2(x)],
    ['Sukan Kegemaran', 'orang', 'orang', [['Bola', '#5AB4F0'], ['Renang', '#8E6BC8'], ['Larian', '#FFC21A'], ['Catur', '#D8202F']], x => `murid yang suka ${kc2(x)}`],
    ['Buku yang Dibaca', 'buah', 'buku', [['Alif', '#FFC21A'], ['Sara', '#5AB4F0'], ['Lim', '#D8202F'], ['Mohan', '#3F9A3A']], x => `buku yang dibaca oleh ${x}`]
  ];
  // Data rawak dengan bilangan berbeza. sama: dua kategori sama banyak
  const data = (lo = 2, hi = 8, sama) => { const [t, u, s, K, a] = ambil(TEMA), N = ambil(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), 4); if (sama) N[1] = N[0]; return { t, u, s, ayat: a, D: kocok(kocok(K).map(([n, w], i) => [n, N[i], w])) }; };
  const urut = D => [...D].sort((a, b) => a[1] - b[1]), tj = (t, h) => `<div style="display:grid;justify-items:center;gap:8px"><b style="font-size:26px">${t}</b>${h}</div>`;
  const gPai = (x, o = {}) => tj(x.t, `<div style="display:flex;gap:14px;align-items:center">${pai(x.D, { z: 262, ...o })}${petunjuk(x.D)}</div>`);
  // Carta pai dengan nombor pada bahagian tertentu sahaja; lain(d) memberi teks
  const gPaiT = (x, lain) => { let k = -1; return gPai(x, { kosong: 1 }).replace(/<g class="nb"><\/g><desc>([\d.]+) ([\d.]+)<\/desc>/g, (_, X, Y) => { const d = x.D[++k]; return teks(X, +Y + 12, lain(d), 36, terang(d[2]) ? DK : '#fff'); }); };
  const gPal = x => tj(x.t, palang(x.D, { b: 106, s: Math.max(...x.D.map(d => d[1])) > 6 ? 24.5 : 30 })), gPik = x => tj(x.t, `<div>${pikto(x.D, x.s, `1 ${x.u}`, { z: 38 })}</div>`);
  // Kereta berwarna yang belum disusun
  const W4 = [['Merah', '#D8202F'], ['Biru', '#5AB4F0'], ['Hitam', '#2B2F3A'], ['Putih', '#FFFFFF']];
  const kira = (lo = 2, hi = 6, n = 4) => { const N = ambil(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), n), K = ambil(W4, n); return K.map(([a, w], i) => [a, N[i], w]); };
  const longgok2 = D => `<div style="display:grid;grid-template-columns:repeat(6,68px);gap:12px 8px;background:#E9EEF5;border-radius:16px;padding:14px">${kocok(D.flatMap(d => Array(d[1]).fill(d[2]))).map(kereta).join('')}</div>`;
  const semua3 = ['piktograf', 'carta palang', 'carta pai'];

  return [
/* 1. Kumpul, Kelas dan Susun Data */
{ m: [
  () => { const n = R(6, 14); return { q: 'Berapakah bilangan yang ditunjukkan oleh gundal ini?', g: `<div style="zoom:1.7">${gundal(n)}</div>`, a: n, w: `${Math.floor(n / 5)} kumpulan 5${n % 5 ? ` dan ${n % 5} lagi` : ''}`, t: 'Satu kumpulan gundal ialah 5.' }; },
  () => { const n = R(6, 13), P = px(n, kocok([n + 1, n - 1, n + 5, n - 5]).filter(x => x > 0), 2); return { q: `Pilih gundal bagi ${n}.`, a: gundal(n), p: P.map(gundal), t: 'Yang kelima dipalang.' }; },
  () => { const D = kira(), x = ambil(D); return { q: `Berapakah bilangan kereta berwarna ${kc2(x[0])}?`, g: longgok2(D), a: x[1], t: 'Kira satu warna sahaja dahulu.' }; },
  () => { const x = data(3, 11), y = ambil(x.D); return { q: `Lihat gundal. Berapakah bilangan ${x.ayat(y[0])}?`, g: tj(x.t, `<table class="jd">${x.D.map(d => `<tr><td>${d[0]}</td><td>${gundal(d[1])}</td></tr>`).join('')}</table>`), a: y[1], t: `Cari baris ${y[0]}.` }; }
], s: [
  () => { const D = kira(2, 6, 3); return { q: 'Kelas dan kira kereta ikut warna.', g: longgok2(D), f: D.map((d, i) => `<span style="display:inline-flex;align-items:center;gap:10px;margin:0 8px">${d[0]} {${i}}</span>`).join(''), a: D.map(d => d[1]), w: `${D.map(d => d[1]).join(' + ')} = ${jum(D)} kereta`, t: 'Buat gundal untuk setiap warna.' }; },
  () => { const x = data(3, 9), U = urut(x.D); return { q: 'Susun kategori daripada bilangan paling sedikit.', g: tj(x.t, `<table class="jd">${x.D.map(d => `<tr><td>${d[0]}</td><td>${gundal(d[1])}</td></tr>`).join('')}</table>`), susun: U.map(d => d[0]), t: 'Tukar gundal kepada nombor.' }; },
  () => { const D = kira(), [a, b] = ambil(D, 2).sort((p, q) => q[1] - p[1]); return { q: `Kereta ${kc2(a[0])} lebih berapa daripada kereta ${kc2(b[0])}?`, g: longgok2(D), a: a[1] - b[1], w: [`${a[0]} ${a[1]}, ${kc2(b[0])} ${b[1]}`, `${a[1]} − ${b[1]} = ${a[1] - b[1]}`], t: 'Kira setiap warna dahulu.' }; },
  () => ({ q: 'Susun langkah mengurus data.', susun: ['Kumpul data', 'Kelas data yang sama', 'Susun dalam jadual', 'Baca maklumat'], t: 'Data perlu dikumpul dahulu.' })
], k: [
  () => { const x = data(3, 9), i = R(0, 3), T = jum(x.D), l = x.D.filter((_, k) => k !== i); return { q: `Jumlah semua data ialah ${T}. Berapakah bilangan ${x.ayat(x.D[i][0])}?`, g: tj(x.t, `<table class="jd">${x.D.map((d, k) => `<tr><td>${d[0]}</td><td>${k === i ? '?' : gundal(d[1])}</td></tr>`).join('')}</table>`), a: x.D[i][1], w: [`${l.map(d => d[1]).join(' + ')} = ${T - x.D[i][1]}`, `${T} − ${T - x.D[i][1]} = ${x.D[i][1]}`], t: 'Jumlahkan data yang diketahui dahulu.' }; },
  () => { const D = kira(2, 6, 3), i = R(0, 2), s = D.map((d, k) => k === i ? d[1] + ambil([1, -1]) : d[1]); return { q: `Jadual ${nama()} ada satu kesilapan. Warna mana salah dikira?`, g: `<div style="display:grid;gap:12px;justify-items:center">${longgok2(D)}<table class="jd"><tr>${D.map(d => `<th>${d[0]}</th>`).join('')}</tr><tr>${s.map(v => `<td>${v}</td>`).join('')}</tr></table></div>`, tetap: D.map(d => d[0]), a: D[i][0], w: `${D[i][0]} sebenarnya ${D[i][1]}, bukan ${s[i]}`, t: 'Kira semula setiap warna.' }; },
  () => { const x = data(3, 8), U = urut(x.D), a = U[3], b = U[0]; return { q: `Berapa data lagi perlu ditambah supaya ${b[0]} sama banyak dengan ${a[0]}?`, g: tj(x.t, `<table class="jd">${x.D.map(d => `<tr><td>${d[0]}</td><td>${gundal(d[1])}</td></tr>`).join('')}</table>`), a: a[1] - b[1], w: [`${a[0]} ${a[1]}, ${b[0]} ${b[1]}`, `${a[1]} − ${b[1]} = ${a[1] - b[1]}`], t: 'Cari beza dua bilangan.' }; }
] },
/* 2. Carta Pai */
{ m: [
  () => { const x = data(3, 14), y = ambil(x.D); return { q: `Berapakah bilangan ${x.ayat(y[0])}?`, g: gPai(x), a: y[1], t: 'Cari warnanya dalam petunjuk.' }; },
  () => { const x = data(3, 14), U = urut(x.D), u = R(0, 1); return { q: `Kategori mana paling ${u ? 'banyak' : 'sedikit'}?`, g: gPai(x), tetap: x.D.map(d => d[0]), a: U[u ? 3 : 0][0], t: `Cari bahagian paling ${u ? 'besar' : 'kecil'}.` }; },
  () => { const x = data(3, 14), T = TEMA.filter(k => k[0] !== x.t).map(k => k[0]); return { q: 'Carta pai ini tentang apa?', g: gPai(x), a: x.t, p: ambil(T, 2), t: 'Baca tajuk carta.' }; }
], s: [
  () => { const x = data(3, 12); return { q: 'Berapakah jumlah semua data?', g: gPai(x), a: jum(x.D), w: `${x.D.map(d => d[1]).join(' + ')} = ${jum(x.D)}`, t: 'Tambah semua bahagian.' }; },
  () => { const x = data(3, 14), [a, b] = ambil(x.D, 2).sort((p, q) => q[1] - p[1]); return { q: `Berapakah beza bilangan antara ${a[0]} dengan ${b[0]}?`, g: gPai(x), a: a[1] - b[1], w: `${a[1]} − ${b[1]} = ${a[1] - b[1]}`, t: 'Beza: tolak.' }; },
  () => { const x = data(3, 14), U = urut(x.D), n = U[1][1]; return { q: `Pilih semua kategori yang bilangannya lebih daripada ${n}.`, g: gPai(x), betul: U.slice(2).map(d => d[0]), silap: U.slice(0, 2).map(d => d[0]), t: 'Baca nombor pada setiap bahagian.' }; },
  () => { const x = data(3, 14); return { q: 'Susun kategori daripada paling banyak.', g: gPai(x), susun: urut(x.D).reverse().map(d => d[0]), t: 'Mula dengan bahagian paling besar.' }; }
], k: [
  () => { const x = data(3, 12), i = R(0, 3), T = jum(x.D), l = x.D.filter((_, k) => k !== i); return { q: `Jumlah semua data ialah ${T}. Berapakah nilai bahagian ${x.D[i][0]}?`, g: gPaiT(x, d => d === x.D[i] ? '?' : d[1]), a: x.D[i][1], w: [`${l.map(d => d[1]).join(' + ')} = ${T - x.D[i][1]}`, `${T} − ${T - x.D[i][1]} = ${x.D[i][1]}`], t: 'Jumlahkan tiga bahagian lain dahulu.' }; },
  () => { const [t, u, s, K] = ambil(TEMA), N = ambil([[10, 5, 3, 2], [12, 6, 4, 2], [9, 4, 3, 2], [15, 7, 5, 3], [20, 10, 6, 4], [14, 8, 4, 2]]), D = kocok(kocok(K).map(([n, w], i) => [n, N[i], w])), a = urut(D)[3]; return { q: `Bahagian ${a[0]} ialah separuh bulatan. Berapakah jumlah semua data?`, g: gPaiT({ t, D }, d => d === a ? a[1] : ''), a: a[1] * 2, w: [`Separuh: ${a[1]}`, `Semua: 2 × ${a[1]} = ${a[1] * 2}`], t: 'Dua separuh jadi satu bulatan.' }; },
  () => { const x = data(4, 12), U = urut(x.D), [a, b, c, d] = U, h = b[1] + c[1], B2 = [`${d[0]} paling banyak`, `Jumlah ${b[0]} dan ${c[0]} ialah ${h}`], S = [`${b[0]} lebih banyak daripada ${c[0]}`, `${a[0]} dan ${b[0]} sama banyak`]; return { q: 'Pilih semua ayat yang benar.', g: gPai(x), betul: B2, silap: S, t: 'Semak setiap ayat dengan carta.' }; }
] },
/* 3. Piktograf, Carta Palang dan Carta Pai */
{ m: [
  () => { const x = data(2, 8), i = R(0, 2); return { q: 'Apakah nama carta ini?', g: [gPik, gPal, gPai][i](x), tetap: semua3, a: semua3[i], t: 'Lihat: simbol, palang atau bulatan?' }; },
  () => { const x = data(2, 8), y = ambil(x.D); return { q: `Berapakah bilangan ${x.ayat(y[0])}?`, g: gPik(x), a: y[1], w: `${y[1]} simbol, setiap satu mewakili 1 ${x.u}`, t: 'Kira simbol dalam baris itu.' }; },
  () => { const x = data(2, 8), y = ambil(x.D); return { q: `Berapakah bilangan ${x.ayat(y[0])}?`, g: gPal(x), a: y[1], t: 'Baca nombor di tepi, pada hujung palang.' }; },
  () => ({ q: 'Padankan carta dengan cara data ditunjukkan.', pasang: [['piktograf', 'simbol'], ['carta palang', 'palang'], ['carta pai', 'bahagian bulatan']] })
], s: [
  () => { const x = data(2, 8); return { q: 'Data ini hendak ditukar kepada carta palang. Isi tinggi setiap palang.', g: gPik(x), f: x.D.slice(0, 3).map((d, i) => `<span style="display:inline-flex;align-items:center;gap:10px;margin:0 8px">${d[0]} {${i}}</span>`).join(''), a: x.D.slice(0, 3).map(d => d[1]), w: 'Bilangan simbol = tinggi palang', t: 'Data sama, cara tunjuk berbeza.' }; },
  () => { const x = data(2, 8, 1), S = x.D.filter(d => x.D.filter(e => e[1] === d[1]).length === 2), L = x.D.filter(d => !S.includes(d)); return { q: 'Jika data ini dilukis sebagai carta pai, dua bahagian mana sama besar?', g: gPal(x), a: `${S[0][0]} dan ${S[1][0]}`, p: [`${L[0][0]} dan ${L[1][0]}`, `${S[0][0]} dan ${L[0][0]}`, `${S[1][0]} dan ${L[1][0]}`], w: `${S[0][0]} dan ${S[1][0]}: ${S[0][1]} ${x.u}`, t: 'Cari palang yang sama tinggi.' }; },
  () => { let x; do x = data(1, 8); while (urut(x.D)[3][1] - urut(x.D)[0][1] < 5 || urut(x.D)[2][1] - urut(x.D)[1][1] < 2); const V = x.D.map(d => d[1]), ps = V2 => pai(x.D.map((d, i) => [d[0], V2[i], d[2]]), { z: 150, kosong: 1 }), U = urut(x.D).map(d => d[1]), t1 = V.map(v => v === U[0] ? U[3] : v === U[3] ? U[0] : v), t2 = V.map(v => v === U[1] ? U[3] : v === U[3] ? U[1] : v); return { q: 'Carta pai mana mewakili data yang sama?', g: gPal(x), a: ps(V), p: [ps(t1), ps(t2)], w: `Palang paling tinggi: ${urut(x.D)[3][0]}. Bahagian itu paling besar.`, t: 'Cari warna palang paling tinggi.' }; },
  () => { const x = data(2, 8); return { q: `Berapakah jumlah semua data dalam piktograf ini?`, g: gPik(x), a: jum(x.D), w: `${x.D.map(d => d[1]).join(' + ')} = ${jum(x.D)}`, t: 'Kira semua simbol.' }; }
], k: [
  () => { const x = data(2, 7), i = R(0, 3), v = x.D[i][1], z = v > 5 ? v - 2 : v + 2, D2 = x.D.map((d, k) => k === i ? [d[0], z, d[2]] : d); return { q: 'Dua carta ini sepatutnya sama. Kategori mana tidak sama?', g: `<div style="display:grid;gap:4px;justify-items:center">${pikto(x.D, x.s, `1 ${x.u}`, { z: 26 })}${palang(D2, { ufuk: 1, maks: 8, s: 34, k: .98 })}</div>`, tetap: x.D.map(d => d[0]), a: x.D[i][0], w: `${x.D[i][0]}: piktograf ${v}, carta palang ${z}`, t: 'Banding satu demi satu.' }; },
  () => { const x = data(2, 7), U = urut(x.D), n = R(1, 2), a = U[0]; return { q: `${n} ${x.u} lagi ditambah pada ${a[0]}. Berapakah jumlah semua data sekarang?`, g: gPal(x), a: jum(x.D) + n, w: [`${x.D.map(d => d[1]).join(' + ')} = ${jum(x.D)}`, `${jum(x.D)} + ${n} = ${jum(x.D) + n}`], t: 'Cari jumlah asal dahulu.' }; },
  () => { const x = data(2, 8), U = urut(x.D), a = U[3], b = U[2]; return { q: `${nama()} berkata bahagian ${b[0]} paling besar dalam carta pai bagi data ini. Bahagian mana yang sebenarnya paling besar?`, g: gPik(x), tetap: x.D.map(d => d[0]), a: a[0], w: `${a[0]} ${a[1]}, ${b[0]} ${b[1]}. Paling banyak simbol, paling besar bahagiannya.`, t: 'Cari simbol paling banyak.' }; }
] },
/* 4. Selesaikan Masalah */
{ m: [
  () => { const x = data(2, 8), U = urut(x.D); return { q: 'Kategori mana paling banyak?', g: gPal(x), tetap: x.D.map(d => d[0]), a: U[3][0], t: 'Cari palang paling tinggi.' }; },
  () => { const D = ambil([['Matematik', '#5AB4F0'], ['Sains', '#F0902A'], ['Sejarah', '#D8202F'], ['Muzik', '#A9DC5A']], 4).map(([n, w], i) => [n, [40, 30, 20, 10][i], w]), y = ambil(D); return { q: `100 orang murid memilih mata pelajaran kesukaan. Berapa orang memilih ${y[0]}?`, g: gPai({ t: 'Mata Pelajaran Kesukaan', D: kocok(D) }), f: '{0} orang', a: y[1], t: 'Cari warnanya dalam petunjuk.' }; },
  () => { const S = [['Strawberi', '#F26F9A'], ['Coklat', '#6B3A1E'], ['Vanila', '#FFD23F']], N = ambil([2, 3, 4, 5, 6], 3), D = S.map(([n, w], i) => [n, N[i], w]); return { q: 'Kira aiskrim. Perisa mana paling digemari?', g: `<div style="display:grid;gap:10px;justify-items:center"><div style="display:grid;grid-template-columns:repeat(8,50px);gap:6px">${kocok(D.flatMap(d => Array(d[1]).fill(d[2]))).map(kon).join('')}</div>${petunjuk(D)}</div>`, tetap: S.map(s => s[0]), a: urut(D)[2][0], w: D.map(d => `${d[0]} ${d[1]}`).join(', '), t: 'Kira setiap warna.' }; }
], s: [
  () => { const x = data(2, 8), [a, b] = ambil(x.D, 2); return { q: `Berapakah jumlah ${a[0]} dan ${b[0]}?`, g: gPal(x), a: a[1] + b[1], w: `${a[1]} + ${b[1]} = ${a[1] + b[1]}` }; },
  () => { const [a, b, c] = ambil([10, 15, 20, 25, 30], 3), d = 100 - a - b - c, D = [['Bas', a, '#D8202F'], ['Kereta', b, '#5AB4F0'], ['Basikal', c, '#FFC21A'], ['Jalan', d, '#3F9A3A']]; return { q: 'Ini cara 100 orang murid ke sekolah. Berapa orang tidak menaiki bas?', g: gPai({ t: 'Cara ke Sekolah', D }), f: '{0} orang', a: 100 - a, w: `100 − ${a} = ${100 - a}`, t: 'Semua murid tolak yang menaiki bas.' }; },
  () => { const x = data(2, 8), U = urut(x.D); return { q: 'Berapakah beza antara kategori paling banyak dengan paling sedikit?', g: gPik(x), a: U[3][1] - U[0][1], w: [`${U[3][0]} ${U[3][1]}, ${U[0][0]} ${U[0][1]}`, `${U[3][1]} − ${U[0][1]} = ${U[3][1] - U[0][1]}`] }; }
], k: [
  () => { const K = [['Kuih lapis', '#F26FB0'], ['Karipap', '#F0902A'], ['Donat', '#8A4B2A'], ['Apam', '#A9DC5A']], N = ambil([2, 3, 4, 5, 6, 7], 4), h = R(2, 3), D = K.map(([n, w], i) => [n, N[i], w]), y = ambil(D); return { q: `Setiap satu berharga RM${h}. Berapakah wang diterima daripada jualan ${kc2(y[0])}?`, g: gPai({ t: 'Kuih yang Dijual', D }), f: 'RM {0}', a: y[1] * h, w: [`${y[1]} biji ${kc2(y[0])}`, `${y[1]} × RM${h} = RM${y[1] * h}`], t: 'Baca bilangan dahulu, kemudian darab.' }; },
  () => { const N = ambil([3, 4, 5, 6, 7, 8], 4), x = { t: 'Sukan Kegemaran', D: [['Bola', '#5AB4F0'], ['Renang', '#8E6BC8'], ['Larian', '#FFC21A'], ['Catur', '#D8202F']].map(([n, w], i) => [n, N[i], w]) }, T = R(28, 32), a = T - jum(x.D); return { q: `Kelas ada ${T} orang murid. Carta menunjukkan murid yang sudah memilih sukan. Berapa orang belum memilih?`, g: gPal(x), f: '{0} orang', a, w: [`${N.join(' + ')} = ${jum(x.D)}`, `${T} − ${jum(x.D)} = ${a}`], t: 'Cari jumlah murid dalam carta dahulu.' }; },
  () => { const N = ambil([2, 3, 4, 5, 6, 7, 8], 4), D = TEMA[0][3].map(([n, w], i) => [n, N[i], w]), [a, b, c, d] = urut(D), y = (p, q) => `Tambah ${kc2(p[0])}, kurangkan ${kc2(q[0])}`; return { q: 'Kedai mahu menambah stok buah paling laris dan mengurangkan yang paling kurang laris. Apakah keputusannya?', g: gPal({ t: TEMA[0][0], D }), a: y(d, a), p: [y(a, d), y(c, b)], w: `${d[0]} ${d[1]} biji, ${kc2(a[0])} ${a[1]} biji`, t: 'Laris: paling banyak dijual.' }; }
] }
  ];
});
