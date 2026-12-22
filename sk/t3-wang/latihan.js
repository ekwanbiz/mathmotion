'use strict';
/* Tahun 3 · Bab 4: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Nombor rawak setiap kali.
   Nilai wang disimpan dalam sen. rs(sen) memberi teks RM. */
latihan(({ R, ambil, px, f, kocok }) => {
  const nama = () => ambil(['Aina', 'Wei Ling', 'Kumar', 'Adam', 'Mei', 'Devi', 'Hakim', 'Siti', 'Jason', 'Anjali']);
  const as = s => s % 100 ? (s / 100).toFixed(2) : String(s / 100), rp = (a, c, n) => px(a, c.filter(x => x > 0), n).map(rs), W = v => S2(v);
  const lz = (w, h = 230) => w.svg.replace('<svg class="lz"', `<svg class="lz" style="height:${h}px;max-width:100%"`);
  const B = (...x) => `<div class="baris" style="gap:16px">${x.join('')}</div>`, tg = (n, h, s = .9) => brg(n(s), h), duit = v => longgok(pecahNota(v), .85);
  const jd = (k, b) => jadual(k, b).replace('<table class="jd"', '<table class="jd" style="font-size:26px"');
  // Nilai sen: gandaan 5 sen
  const sen = (a, b) => R(a * 20, b * 20) * 5, adaSen = (a, b) => { let x; do x = sen(a, b); while (x % 100 === 0); return x; };
  const BRG = [[G.basikal, 'basikal', 250, 900], [G.gitar, 'gitar', 180, 700], [G.jersi, 'jersi', 40, 120], [G.kipas, 'kipas', 60, 190], [G.periuk, 'periuk', 80, 260], [G.jam, 'jam tangan', 60, 300], [G.kamera, 'kamera', 700, 1900], [G.beg, 'beg', 45, 160]];
  const jenis2 = () => { const [x, y] = ambil(BRG, 2); return [[x[0], x[1], R(x[2], x[3])], [y[0], y[1], R(y[2], y[3])]]; };
  const wS = (a, b) => (a % 100 + b % 100 >= 100 ? [`${a % 100} sen + ${b % 100} sen = ${rs(a % 100 + b % 100)}`] : []).concat(`${rs(a)} + ${rs(b)} = ${rs(a + b)}`);
  const wO = (a, b) => (a % 100 < b % 100 ? [`Tukar RM1 = 100 sen: ${a % 100 + 100} sen − ${b % 100} sen = ${a % 100 + 100 - b % 100} sen`] : []).concat(`${rs(a)} − ${rs(b)} = ${rs(a - b)}`);
  // Mata wang
  const MW = [['Malaysia', 'ringgit'], ['Thailand', 'baht'], ['Indonesia', 'rupiah'], ['Filipina', 'peso'], ['Vietnam', 'dong'], ['Laos', 'kip'], ['Kemboja', 'riel'], ['Myanmar', 'kyat'], ['Singapura', 'dolar'], ['Brunei', 'dolar']], ML = [['Jepun', 'yen'], ['Arab Saudi', 'riyal'], ['Great Britain', 'pound'], ['Australia', 'dolar'], ['Amerika Syarikat', 'dolar']];
  const tukaran = K => jd(['Negara', 'RM1 bernilai'], K.map(k => [k[0], `${k[2]} ${k[1]}`])), kad = (g, t) => `<div style="display:grid;justify-items:center;gap:8px;font-weight:900;font-size:28px">${g}<span>${t}</span></div>`;
  const PL = [[G.makan, 'makanan'], [G.rumah, 'tempat tinggal'], [G.baju, 'pakaian']], KH = [[G.mainan, 'anak patung'], [G.aiskrim, 'aiskrim'], [G.jam, 'jam tangan mahal']];

  return [
/* 1. Tambah Wang */
{ m: [
  () => { let v; do v = R(112, 498); while (pecahNota(v).length > 9); return { q: 'Berapakah jumlah wang ini?', g: duit(v), f: 'RM {0}', a: v, t: 'Mula dengan nilai paling besar.' }; },
  () => { const [x, y] = jenis2(); return { q: `Berapakah jumlah harga ${x[1]} dan ${y[1]}?`, g: B(tg(x[0], rm(x[2])), tg(y[0], rm(y[2]))), f: 'RM {0}', a: x[2] + y[2], w: `${rm(x[2])} + ${rm(y[2])} = ${rm(x[2] + y[2])}` }; },
  () => { const a = R(11, 60) * 100, b = R(11, 39) * 100; return { q: `${rm(a)} + ${rm(b)} = ?`, a: rm(a + b), p: px(a + b, [a + b + 1000, a + b - 100, (a + b) / 10, a + b + 100]).map(rm) }; },
  () => { const a = R(2, 60) * 100 + R(1, 4) * 10, b = R(2, 30) * 100 + R(1, 5) * 10; return { q: `${rs(a)} + ${rs(b)} = ?`, f: 'RM {0}', a: as(a + b), w: `${rs(a)} + ${rs(b)} = ${rs(a + b)}`, t: 'Titik ditulis selajur.' }; }
], s: [
  () => { let a, b; do { a = adaSen(1100, 4900); b = adaSen(300, 4000); } while (a % 100 + b % 100 <= 100); return { q: 'Cari jumlah wang.', g: lz(tambah(RS, a, b)), f: 'RM {0}', a: as(a + b), w: wS(a, b), t: '100 sen = RM1. Bawa ke ringgit.' }; },
  () => { const a = adaSen(110, 3000), b = adaSen(110, 900), c = sen(11, 99); return { q: `${W(rs(a))} + ${W(rs(b))} + ${W(rs(c))} = ?`, f: 'RM {0}', a: as(a + b + c), w: [`${rs(a)} + ${rs(b)} = ${rs(a + b)}`, `${rs(a + b)} + ${rs(c)} = ${rs(a + b + c)}`] }; },
  () => { const n = R(2, 40) * 100 + R(1, 9) * 10; return { q: `${f(n)} sen sama dengan berapa ringgit?`, a: rs(n), p: rp(n, [n * 100, n * 10, n % 100 * 100 + Math.floor(n / 100), n + 100].filter(x => x <= 1000000)), w: [`${f(n - n % 100)} sen = ${rs(n - n % 100)}`, `Tambah ${n % 100} sen: ${rs(n)}`], t: '100 sen = RM1.' }; },
  () => { const a = R(210, 890), b = R(1, 9) * 100 + 5 * R(1, 19), c = b % 100, A = a * 100, h = A + b; return { q: `${W(rs(A))} + ${W(rs(b))} = ?`, a: rs(h), p: rp(h, [a + b, A + b * 10, h + 1000, h - 100]), w: [`${rs(A)} = RM${a}.00`, `${rs(A)} + ${rs(b)} = ${rs(h)}`], t: `${rs(A)} ditulis RM${a}.00.` }; }
], k: [
  () => { const b = R(11, 45) * 100 + R(1, 9) * 10, h = b + R(11, 45) * 100; return { q: `${W(rm(b) + ' + ?')} = ${W(rm(h))}<br>Berapakah nilai yang hilang?`, f: 'RM {0}', a: h - b, w: `${rm(h)} − ${rm(b)} = ${rm(h - b)}`, t: '3 + ? = 7. Guna tolak.' }; },
  () => { const a = R(3, 9) * 100 + 5 * R(1, 9) * 2, s = R(3, 9) * 5, n = nama(); return { q: `${n} menulis ${rs(a)} + ${s} sen = ${rs(a + s * 100)}. Ini salah. Tulis jawapan yang betul.`, f: 'RM {0}', a: as(a + s), w: [`${s} sen = ${rs(s)}`, `${rs(a)} + ${rs(s)} = ${rs(a + s)}`], t: 'Sen ditambah dengan sen.' }; },
  () => { const T = R(6, 9) * 50; let H; do { const x = R(6, T / 10 - 6) * 10; H = [x, T - x, R(6, 28) * 10, R(6, 28) * 10]; } while (new Set(H).size < 4 || H.some((p, i) => H.some((q, j) => j > i && i + j > 1 && p + q === T))); const N = ambil(['kasut', 'jam tangan', 'periuk', 'beg', 'kipas', 'radio', 'meja'], 4), t = H.map((h, i) => `${N[i]} ${rm(h)}`); return { q: `Baucar bernilai tepat ${rm(T)}. Pilih dua barang yang jumlah harganya tepat ${rm(T)}.`, betul: t.slice(0, 2), silap: t.slice(2), t: 'Cuba pasangkan harga.' }; }
] },
/* 2. Tolak Wang */
{ m: [
  () => { const x = ambil(BRG.filter(b => b[2] > 100)), a = R(x[2], x[3]), p = Math.ceil((a + 1) / 100) * 100; return { q: `Encik Raju bayar ${rm(p)} untuk satu ${x[1]}. Berapakah bakinya?`, g: tg(x[0], rm(a), 1.4), f: 'RM {0}', a: p - a, w: `${rm(p)} − ${rm(a)} = ${rm(p - a)}`, t: 'Baki: wang dibayar tolak harga.' }; },
  () => { let x, y; do [x, y] = jenis2(); while (x[2] <= y[2] + 9); return { q: 'Berapakah beza harga?', g: B(tg(x[0], rm(x[2])), tg(y[0], rm(y[2]))), f: 'RM {0}', a: x[2] - y[2], w: `${rm(x[2])} − ${rm(y[2])} = ${rm(x[2] - y[2])}` }; },
  () => { const a = R(50, 95) * 100, b = R(11, 45) * 100; return { q: `${rm(a)} − ${rm(b)} = ?`, a: rm(a - b), p: px(a - b, [a - b + 1000, a - b - 100, a + b > 10000 ? a - b + 200 : a + b, a - b + 100]).map(rm) }; }
], s: [
  () => { let a, b; do { a = adaSen(1500, 6000); b = adaSen(300, 1400); } while (a % 100 >= b % 100); return { q: 'Cari baki wang.', g: lz(tolak(RS, a, b)), f: 'RM {0}', a: as(a - b), w: wO(a, b), t: 'Sen tidak cukup. Tukar RM1 = 100 sen.' }; },
  () => { const a = R(20, 60) * 100, b = R(210, 990), c = R(110, 790); return { q: `${rm(a)} − ${rm(b)} − ${rm(c)} = ?`, f: 'RM {0}', a: a - b - c, w: [`${rm(a)} − ${rm(b)} = ${rm(a - b)}`, `${rm(a - b)} − ${rm(c)} = ${rm(a - b - c)}`] }; },
  () => { const a = R(3, 9) * 10000, b = adaSen(110, a / 100 - 60); return { q: `${W(rs(a))} − ${W(rs(b))} = ?`, a: rs(a - b), p: rp(a - b, [a - b + 100, a - b + 1000, a - b - 100, a - Math.floor(b / 100) * 100 + b % 100]), w: wO(a, b), t: `${rs(a)} ditulis ${rs(a)}.00.` }; },
  () => { const b = R(12, 28) * 100 + 50, c = adaSen(1, 9), a = Math.ceil((b + c) / 1000) * 1000 + R(0, 2) * 1000; return { q: `Puan Lim ada ${rs(a)}. Dia membeli buku ${rs(b)} dan pen ${rs(c)}. Berapakah baki wangnya?`, g: B(tg(G.buku, rs(b), 1.1), tg(G.pen, rs(c), 1.2)), f: 'RM {0}', a: as(a - b - c), w: [`${rs(a)} − ${rs(b)} = ${rs(a - b)}`, `${rs(a - b)} − ${rs(c)} = ${rs(a - b - c)}`] }; }
], k: [
  () => { const b = R(11, 45) * 100 + R(1, 9) * 10, h = R(5, 30) * 100 + R(1, 9) * 10; return { q: `${W('? − ' + rm(b))} = ${W(rm(h))}<br>Berapakah nilai yang hilang?`, f: 'RM {0}', a: h + b, w: `${rm(h)} + ${rm(b)} = ${rm(h + b)}`, t: 'Guna tambah.' }; },
  () => { const h = R(1100, 1950), u = R(6, 19) * 100; return { q: `Harga kamera ${rm(h)}. ${nama()} ada ${rm(u)}. Cukupkah wangnya? Pilih yang betul.`, g: tg(G.kamera, rm(h), 1.5), a: u >= h ? `lebih ${rm(u - h)}` : `kurang ${rm(h - u)}`, p: u >= h ? [`kurang ${rm(u - h)}`, `lebih ${rm(u - h + 100)}`] : [`lebih ${rm(h - u)}`, `kurang ${rm(h - u + 100)}`], w: u >= h ? `${rm(u)} − ${rm(h)} = ${rm(u - h)}` : `${rm(h)} − ${rm(u)} = ${rm(h - u)}`, t: 'Banding wang dengan harga dahulu.' }; },
  () => { let a, b; do { a = adaSen(20, 90); b = adaSen(5, 18); } while (a % 100 >= b % 100); const n = nama(), sl = Math.floor(a / 100) * 100 - Math.floor(b / 100) * 100 + b % 100 - a % 100; return { q: `${n} menulis ${rs(a)} − ${rs(b)} = ${rs(sl)}. Ini salah. Tulis jawapan yang betul.`, f: 'RM {0}', a: as(a - b), w: wO(a, b), t: `${a % 100} sen tidak cukup ditolak ${b % 100} sen.` }; }
] },
/* 3. Tambah dan Tolak Wang */
{ m: [
  () => { const [x, y] = ambil([['Wang masuk', 'tambah'], ['Lebih mahal', 'tambah'], ['Wang keluar', 'tolak'], ['Lebih murah', 'tolak'], ['Dapat hadiah wang', 'tambah'], ['Membeli barang', 'tolak']]); return { q: `${x}.<br>Tambah atau tolak?`, tetap: ['tambah', 'tolak'], a: y }; },
  () => { const a = R(3, 8) * 100, b = R(1, 9) * 10, c = R(1, 9) * 10; return { q: `${rm(a)} + ${rm(b)} − ${rm(c)} = ?`, f: 'RM {0}', a: a + b - c, w: [`${rm(a)} + ${rm(b)} = ${rm(a + b)}`, `${rm(a + b)} − ${rm(c)} = ${rm(a + b - c)}`], t: 'Kira dari kiri ke kanan.' }; },
  () => { const a = R(2, 9) * 100, b = R(1, 9) * 10, c = R(1, 9) * 10; return { q: `Simpanan ${nama()} pada mulanya ${rm(a)}. Isi baki.`, g: jd(['Wang masuk', 'Wang keluar', 'Baki'], [['', '', rm(a)], [rm(b), '', '?'], ['', rm(c), '?']]), f: 'RM {0} &nbsp; RM {1}', a: [a + b, a + b - c], w: [`${rm(a)} + ${rm(b)} = ${rm(a + b)}`, `${rm(a + b)} − ${rm(c)} = ${rm(a + b - c)}`], t: 'Masuk: tambah. Keluar: tolak.' }; }
], s: [
  () => { const a = adaSen(1200, 3500), b = adaSen(110, 900), c = adaSen(110, 900); return { q: `${W(rs(a))} − ${W(rs(b))} + ${W(rs(c))} = ?`, f: 'RM {0}', a: as(a - b + c), w: [`${rs(a)} − ${rs(b)} = ${rs(a - b)}`, `${rs(a - b)} + ${rs(c)} = ${rs(a - b + c)}`], t: 'Tolak dahulu, kemudian tambah.' }; },
  () => { const a = R(12, 30) * 100, b = R(11, 49) * 10, c = R(11, 90) * 10; return { q: 'Berapakah harga tablet C?', g: `<div style="display:grid;grid-template-columns:auto auto;gap:12px 20px;align-items:center;font-weight:900;font-size:26px;text-align:left">${[['#E0303F', `A: ${rm(a)}`], ['#F0902A', `B: ${rm(b)} lebih murah<br>daripada A`], ['#9FE0A0', `C: ${rm(c)} lebih mahal<br>daripada B`]].map(([w, t]) => `${G.tablet(.75, w)}<span>${t}</span>`).join('')}</div>`, f: 'RM {0}', a: a - b + c, w: [`B: ${rm(a)} − ${rm(b)} = ${rm(a - b)}`, `C: ${rm(a - b)} + ${rm(c)} = ${rm(a - b + c)}`], t: 'Cari harga B dahulu.' }; },
  () => { const a = R(11, 40) * 100 + R(1, 4) * 10 + 5, b = R(2, 9) * 100 + R(1, 4) * 10 + 5, u = v => Math.round(v / 100) * 100; return { q: `Bundar kepada ratus terdekat untuk menganggar ${W(rm(a) + ' + ' + rm(b))}.`, a: rm(u(a) + u(b)), p: px(u(a) + u(b), [u(a) + u(b) + 100, u(a) + u(b) - 100, u(a) + u(b) + 1000]).map(rm), w: [`${rm(a)} hampir ${rm(u(a))}, ${rm(b)} hampir ${rm(u(b))}`, `${rm(u(a))} + ${rm(u(b))} = ${rm(u(a) + u(b))}`], t: 'Lihat digit puluh.' }; },
  () => { const a = R(5, 9) * 100, b = R(1, 9) * 100 + 50, s = 5 * R(3, 19); return { q: `${W(rm(a) + ' + ' + rm(b))} − ${s} sen = ?`, a: rs((a + b) * 100 - s), p: rp((a + b) * 100 - s, [(a + b) * 100 + s, (a + b - s) * 100, (a + b) * 100 - s + 100]), w: [`${rm(a)} + ${rm(b)} = ${rm(a + b)}, ${s} sen = ${rs(s)}`, `${rm(a + b)} − ${rs(s)} = ${rs((a + b) * 100 - s)}`], t: `${s} sen = ${rs(s)}` }; }
], k: [
  () => { const a = R(20, 60) * 100, x = R(11, 19) * 100, c = R(3, 9) * 100, h = a + x - c; return { q: `${W(rm(a) + ' + ? − ' + rm(c))} = ${W(rm(h))}<br>Berapakah nilai yang hilang?`, f: 'RM {0}', a: x, w: [`${rm(h)} + ${rm(c)} = ${rm(h + c)}`, `${rm(h + c)} − ${rm(a)} = ${rm(x)}`], t: 'Songsangkan: mula dari jawapan.' }; },
  () => { const a = R(3, 9) * 100, c = R(11, 25) * 10, x = R(11, 29) * 10, h = a + x - c; return { q: 'Berapakah wang masuk pada bulan Mac?', g: jd(['Bulan', 'Masuk', 'Keluar', 'Baki'], [['Feb', '', '', rm(a)], ['Mac', '?', rm(c), rm(h)]]), f: 'RM {0}', a: x, w: [`${rm(h)} + ${rm(c)} = ${rm(h + c)}`, `${rm(h + c)} − ${rm(a)} = ${rm(x)}`], t: 'Kembalikan wang keluar kepada baki dahulu.' }; },
  () => { const a = R(60, 95), b = R(15, 29), c = R(12, 28), n = nama(), A = `${rm(a)} − ${rm(b)} + ${rm(c)}`, C = `${rm(a)} − ${rm(b)} − ${rm(c)}`, D = `${rm(a)} + ${rm(b)} − ${rm(c)}`; return { q: `${n} ada ${rm(a)}. Dia membeli buku ${rm(b)}. Kemudian nenek memberi ${rm(c)}. Pilih ayat matematik.`, a: A, p: [C, D], w: ['Membeli: tolak. Diberi: tambah.', `${A} = ${rm(a - b + c)}`] }; }
] },
/* 4. Darab Wang */
{ m: [
  () => { const k = R(2, 4), h = +[R(1, 2), R(0, 2), R(1, 2)].join(''); return { q: `${k} hamper. Setiap satu ${rm(h)}. Berapakah jumlah harga?`, g: B(...Array(k).fill(tg(G.hamper, rm(h), k > 3 ? .62 : 1))), f: 'RM {0}', a: k * h, w: `${k} × ${rm(h)} = ${rm(k * h)}` }; },
  () => { const [k, h] = ambil([[10, R(12, 99)], [100, R(12, 99)], [1000, R(2, 9)]]), H = h % 10 ? h : h + 1; return { q: `${f(k)} × ${rm(H)} = ?`, a: rm(k * H), p: px(k * H, [k * H / 10, k * H * 10, H, H + k].filter(x => x <= 10000)).map(rm), t: `Ada berapa sifar pada ${f(k)}?` }; },
  () => { const k = R(2, 5), n = ambil([5, 10, 20, 50]); return { q: `${k} keping wang kertas ${rm(n)}. Berapakah jumlahnya?`, g: longgok(Array(k).fill(n), 1.2), f: 'RM {0}', a: k * n, w: `${k} × ${rm(n)} = ${rm(k * n)}` }; }
], s: [
  () => { let k, h; do { k = R(3, 8); h = adaSen(21, 180); } while (h % 100 * k < 100); return { q: 'Cari hasil darab.', g: lz(darab(RS, h, k)), f: 'RM {0}', a: as(k * h), w: [`${k} × ${h % 100} sen = ${rs(k * (h % 100))}`, `${k} × ${rs(h - h % 100)} = ${rs(k * (h - h % 100))}`, `${rs(k * (h - h % 100))} + ${rs(k * (h % 100))} = ${rs(k * h)}`], t: 'Darab sen dahulu.' }; },
  () => { const k = R(3, 5), h = R(30, 90) * 100 + ambil([20, 30, 40, 60, 70, 80]); return { q: `${k} utas jam. Seutas ${rs(h)}. Berapakah jumlah harga?`, g: tg(G.jam, rs(h), 1.6), f: 'RM {0}', a: as(k * h), w: [`${k} × ${rs(h - h % 100)} = ${rs(k * (h - h % 100))}, ${k} × ${h % 100} sen = ${rs(k * (h % 100))}`, `Jumlah: ${rs(k * h)}`] }; },
  () => { const a = adaSen(11, 90), b = R(1, 9) * 100 + 50, c = R(1, 9) * 10; return { q: 'Padankan dengan hasil darab.', pasang: [[`10 × ${rs(a)}`, rs(a * 10)], [`100 × ${rs(b)}`, rs(b * 100)], [`100 × ${rs(a + 100)}`, rs(a * 100 + 10000)], [`1 000 × ${rs(c)}`, rs(c * 1000)]] }; },
  () => { const k = R(4, 9), h = R(110, 990); return { q: `${k} × ${rm(h)} = ?`, a: rm(k * h), p: px(k * h, [k * h - 100, k * h + 10, [100, 10, 1].reduce((t, z) => t + Math.floor(h / z) % 10 * k % 10 * z, 0) + Math.floor(Math.floor(h / 100) * k / 10) * 1000, k * h + 100]).map(rm), w: [`${k} × ${rm(h - h % 100)} = ${rm(k * (h - h % 100))}, ${k} × ${rm(h % 100)} = ${rm(k * (h % 100))}`, `Jumlah: ${rm(k * h)}`] }; }
], k: [
  () => { const p = R(12, 30), q = R(5, 12), a = R(2, 4), b = R(2, 5); return { q: `Tiket dewasa ${rm(p)}, kanak-kanak ${rm(q)}. ${a} orang dewasa dan ${b} orang kanak-kanak masuk. Berapakah jumlah bayaran?`, f: 'RM {0}', a: a * p + b * q, w: [`Dewasa: ${a} × ${rm(p)} = ${rm(a * p)}`, `Kanak-kanak: ${b} × ${rm(q)} = ${rm(b * q)}`, `${rm(a * p)} + ${rm(b * q)} = ${rm(a * p + b * q)}`] }; },
  () => { const h = R(12, 40) * 100 + 50, k = R(3, 6), T = Math.ceil(k * h / 10000) * 10000; return { q: `${k} jersi berharga ${rs(h)} sehelai. Jurulatih bayar ${rs(T)}. Berapakah bakinya?`, g: tg(G.jersi, rs(h), 1.6), f: 'RM {0}', a: as(T - k * h), w: [`${k} × ${rs(h)} = ${rs(k * h)}`, `${rs(T)} − ${rs(k * h)} = ${rs(T - k * h)}`], t: 'Cari jumlah harga dahulu.' }; },
  () => { const h = 5 * R(3, 9) * 2 + R(2, 9) * 100, n = nama(); return { q: `${n} menulis 10 × ${rs(h)} = ${rs(h)}0. Ini salah. Tulis jawapan yang betul.`, f: 'RM {0}', a: as(h * 10), w: [`${rs(h)} = ${h} sen`, `10 × ${h} sen = ${f(h * 10)} sen, iaitu ${rs(h * 10)}`], t: 'Tukar kepada sen dahulu.' }; }
] },
/* 5. Bahagi Wang */
{ m: [
  () => { const k = R(2, 4), n = ambil([10, 20, 50, 100]), e = R(1, 2); return { q: `Bahagikan wang ini sama banyak kepada ${k} orang. Seorang dapat berapa?`, g: longgok(Array(k * e).fill(n), e * k > 6 ? .95 : 1.2), f: 'RM {0}', a: e * n, w: `${rm(k * e * n)} ÷ ${k} = ${rm(e * n)}` }; },
  () => { const [k, h] = ambil([[10, R(12, 99)], [100, R(12, 99)], [1000, R(2, 9)]]), H = h % 10 ? h : h + 1; return { q: `${rm(k * H)} ÷ ${f(k)} = ?`, a: rm(H), p: px(H, [H * 10, H * 100, k * H].filter(x => x <= 10000)).map(rm), t: `Buang sifar sebanyak sifar pada ${f(k)}.` }; },
  () => { const k = R(2, 4), h = R(1, 2) * 100 + R(1, 2) * 10; return { q: `${rm(k * h)} ÷ ${k} = ?`, f: 'RM {0}', a: h, w: `Semak: ${k} × ${rm(h)} = ${rm(k * h)}` }; }
], s: [
  () => { let k, h; do { k = ambil([2, 4, 5, 8]); h = R(11, 39) * 10; } while (k * h % 100 || h % 100 === 0); const n = k * h; return { q: `${k} biji mangga berharga ${rs(n)}. Berapakah harga sebiji?`, g: tg(G.mangga, `${k} biji ${rs(n)}`, 1.8), f: 'RM {0}', a: as(h), w: [`${rs(n)} = ${f(n)} sen`, `${f(n)} ÷ ${k} = ${h}, iaitu ${rs(h)}`], t: 'Tukar RM kepada sen.' }; },
  () => { const k = R(3, 8), h = adaSen(12, 95); return { q: `${rs(k * h)} ÷ ${k} = ?`, f: 'RM {0}', a: as(h), w: `Semak: ${k} × ${rs(h)} = ${rs(k * h)}`, t: 'Bahagi ringgit dahulu. Tukar baki ringgit kepada sen.' }; },
  () => { const a = adaSen(11, 95), b = adaSen(2, 9), n = R(2, 9); return { q: 'Padankan dengan hasil bahagi.', pasang: [[`${rs(a * 10)} ÷ 10`, rs(a)], [`${rs(b * 100)} ÷ 100`, rs(b)], [`${rm(n * 1000)} ÷ 1 000`, rm(n)]], t: '÷ 10: titik gerak 1 tempat ke kiri.' }; },
  () => { const k = R(3, 9), h = R(1, 9) * 100 + R(1, 9), b = k * h; return { q: `${rm(b)} ÷ ${k} = ?`, a: rm(h), p: px(h, [Math.floor(h / 100) * 10 + h % 10, h % 100 * 10 + Math.floor(h / 100) * 100, h + 10, h * 10].filter(x => x <= 10000)).map(rm), w: `Semak: ${k} × ${rm(h)} = ${rm(b)}`, t: 'Tidak cukup? Tulis 0.' }; }
], k: [
  () => { const [a, b] = ambil([2, 3, 4, 5, 6], 2); let x, y; do { x = R(8, 30) * 10; y = R(8, 30) * 10; } while (x === y); return { q: 'Kedai mana menjual oren dengan harga sebiji lebih murah?', g: B(tg(G.oren, `Kedai A<br>${a} biji ${rs(a * x)}`, 1.2), tg(G.oren, `Kedai B<br>${b} biji ${rs(b * y)}`, 1.2)), tetap: ['Kedai A', 'Kedai B'], a: x < y ? 'Kedai A' : 'Kedai B', w: [`A: ${rs(a * x)} ÷ ${a} = ${rs(x)}`, `B: ${rs(b * y)} ÷ ${b} = ${rs(y)}`], t: 'Cari harga sebiji di setiap kedai.' }; },
  () => { const k = R(3, 6), e = R(110, 480), s = R(1, 9) * 100; return { q: `Hasil jualan ${rm(k * e + s)}. ${rm(s)} disimpan untuk tabung kelas. Bakinya dibahagi sama banyak kepada ${k} orang murid. Seorang dapat berapa?`, f: 'RM {0}', a: e, w: [`${rm(k * e + s)} − ${rm(s)} = ${rm(k * e)}`, `${rm(k * e)} ÷ ${k} = ${rm(e)}`], t: 'Tolak simpanan dahulu.' }; },
  () => { const k = R(3, 8), h = R(110, 590); return { q: `${W('? ÷ ' + k)} = ${W(rm(h))}<br>Berapakah nilai yang hilang?`, f: 'RM {0}', a: k * h, w: `${k} × ${rm(h)} = ${rm(k * h)}`, t: 'Songsangkan: darab.' }; }
] },
/* 6. Mata Wang */
{ m: [
  () => { const [n, w] = ambil(MW); return { q: `Apakah mata wang ${n}?`, a: w, p: px(w, ambil(MW, 6).map(x => x[1])), t: 'Ingat semula peta negara ASEAN.' }; },
  () => { const [n, w] = ambil(MW.slice(0, 8)); return { q: `Negara mana menggunakan ${w}?`, a: n, p: px(n, ambil(MW, 5).map(x => x[0])) }; },
  () => ({ q: 'Padankan negara dengan mata wang.', pasang: ambil(MW.slice(1, 8), 4) }),
  () => { const K = ambil(KADAR.filter(k => k[0] !== 'Brunei'), 4), x = ambil(K); return { q: `Lihat contoh kadar ini. RM1 sama dengan berapa ${x[1]} ${x[0]}?`, g: tukaran(K), a: x[2], p: px(x[2], K.map(k => k[2])), t: `Cari baris ${x[0]}.` }; }
], s: [
  () => ({ q: 'Padankan negara dengan mata wang.', pasang: kocok([...ambil(ML.slice(0, 3), 2), ...ambil(MW.slice(1, 8), 2)]) }),
  () => ({ q: 'Pilih semua negara yang mata wangnya bernama dolar.', betul: ambil(['Singapura', 'Brunei', 'Australia', 'Amerika Syarikat'], 3), silap: ambil(['Thailand', 'Indonesia', 'Jepun', 'Laos', 'Vietnam'], 3) }),
  () => { const K = ambil(KADAR.filter(k => k[0] !== 'Brunei' && k[0] !== 'Singapura'), 4), x = ambil(K); return { q: `RM1 ditukar kepada ${x[2]}. Apakah mata wang itu?`, g: tukaran(K), a: x[1], p: px(x[1], K.map(k => k[1])), w: `${x[0]}: RM1 = ${x[2]} ${x[1]}`, t: 'Cari nilai itu dalam jadual.' }; },
  () => { const [n, w, x] = ambil([['Kemboja', 'riel', 'riyal'], ['Laos', 'kip', 'kyat'], ['Myanmar', 'kyat', 'kip'], ['Indonesia', 'rupiah', 'ringgit'], ['Thailand', 'baht', 'dong'], ['Filipina', 'peso', 'pound'], ['Vietnam', 'dong', 'baht']]); return { q: `${nama()} berkata mata wang ${n} ialah ${x}. Ini salah. Apakah mata wang ${n}?`, a: w, p: px(w, ambil(MW, 7).map(k => k[1]).filter(k => k !== x)), w: `Mata wang ${n} ialah ${w}` }; }
], k: [
  () => { const n = v => +v.replace(/ /g, ''), K = ambil(KADAR.filter(k => k[0] !== 'Brunei'), 4); return { q: 'Lihat contoh kadar. Susun negara daripada nombor kadar paling kecil.', g: tukaran(K), susun: [...K].sort((a, b) => n(a[2]) - n(b[2])).map(k => k[0]), t: 'Banding nombor dalam lajur kanan.' }; },
  () => { const X = ambil(MW.slice(1, 8), 5), L = X.slice(0, 2); return { q: `Keluarga ${nama()} melawat ${L[0][0]}, kemudian ${L[1][0]}. Pilih semua mata wang yang diperlukan di sana.`, betul: L.map(x => x[1]), silap: X.slice(2).map(x => x[1]) }; },
  () => { const K = ambil(KADAR.filter(k => k[0] !== 'Brunei'), 4), n = v => +v.replace(/ /g, ''), s = [...K].sort((a, b) => n(b[2]) - n(a[2]))[0]; return { q: `Dengan contoh kadar ini, RM1 ditukar kepada nombor paling besar di negara mana?`, g: tukaran(K), tetap: K.map(k => k[0]), a: s[0], w: `${s[0]}: ${s[2]} ${s[1]}, nombor paling besar` }; }
] },
/* 7. Celik Wang */
{ m: [
  () => { const u = R(0, 1), [g, n] = ambil(u ? PL : KH); return { q: `${n[0].toUpperCase() + n.slice(1)} ialah`, g: g(2.2), tetap: ['keperluan', 'kehendak'], a: u ? 'keperluan' : 'kehendak', t: 'Adakah kita mesti memilikinya untuk hidup?' }; },
  () => ({ q: 'Pilih semua keperluan.', betul: ambil(['makanan', 'pakaian', 'tempat tinggal', 'air minuman'], 2), silap: ambil(['anak patung', 'aiskrim', 'tiket wayang', 'permainan video'], 2), t: 'Keperluan mesti ada untuk hidup.' }),
  () => { const [g, q, a] = ambil([[G.tabung, `${nama()} memasukkan RM${R(2, 9) * 5} ke dalam tabung setiap bulan.`, 'menyimpan'], [G.hati, `Puan Lim memberi RM${R(2, 9) * 10} kepada mangsa banjir.`, 'menderma'], [G.graduan, `Ayah meletakkan ${rm(R(2, 9) * 1000)} dalam dana pendidikan anak supaya wang itu bertambah.`, 'melabur']]); return { q: `${q} Ini ialah`, g: g(1.8), tetap: ['menyimpan', 'melabur', 'menderma'], a }; }
], s: [
  () => { const m = ambil([2, 5, 10]), n = R(4, 9); return { q: `${nama()} menyimpan ${rm(m)} setiap minggu. Berapakah simpanannya selepas ${n} minggu?`, g: B(G.tabung(1.4), nota(m > 2 ? m : 1, 1.3), m > 2 ? '' : nota(1, 1.3)), f: 'RM {0}', a: m * n, w: `${n} × ${rm(m)} = ${rm(m * n)}` }; },
  () => ({ q: 'Padankan tindakan dengan tujuannya.', pasang: [['menyimpan', 'guna wang itu pada masa hadapan'], ['melabur', 'supaya wang bertambah'], ['menderma', 'bantu orang yang memerlukan']] }),
  () => { const a = R(2, 9) * 50, b = R(1, 4) * 50, c = R(1, 3) * 10; return { q: `Tabung ada ${rm(a)}. ${rm(b)} dimasukkan lagi. ${rm(c)} didermakan. Berapakah baki tabung?`, g: G.tabung(2), f: 'RM {0}', a: a + b - c, w: [`${rm(a)} + ${rm(b)} = ${rm(a + b)}`, `${rm(a + b)} − ${rm(c)} = ${rm(a + b - c)}`] }; },
  () => ({ q: 'Wang tidak cukup untuk semua. Apakah yang perlu dibeli dahulu?', a: ambil(['beras', 'pakaian sekolah', 'ubat demam']), p: ambil(['anak patung', 'aiskrim', 'permainan video', 'tiket wayang'], 3), w: 'Keperluan dahulu, kemudian kehendak' })
], k: [
  () => { const m = ambil([5, 10, 20]), n = R(5, 9), h = m * n; return { q: `Harga beg ${rm(h)}. ${nama()} menyimpan ${rm(m)} setiap bulan. Berapa bulan diperlukan?`, g: tg(G.beg, rm(h), 1.8), f: '{0} bulan', a: n, w: `${h} ÷ ${m} = ${n}`, t: 'Berapa kali simpanan untuk cukup harga?' }; },
  () => { const w = R(6, 9) * 10, a = R(20, 30), b = R(15, 25), s = w - a - b; return { q: `Belanja bulan ini ${rm(w)}. Keperluan: makanan ${rm(a)} dan buku ${rm(b)}. Bakinya disimpan. Berapakah simpanan?`, f: 'RM {0}', a: s, w: [`${rm(a)} + ${rm(b)} = ${rm(a + b)}`, `${rm(w)} − ${rm(a + b)} = ${rm(s)}`], t: 'Beli keperluan dahulu. Simpan bakinya.' }; },
  () => { const w = R(5, 7) * 10, B1 = R(28, 35), b2 = R(8, 12), k = R(20, 29); return { q: `Ada ${rm(w)}. Senarai: pakaian ${rm(B1)}, makanan ${rm(b2)}, anak patung ${rm(k)}. Pilihan mana paling bijak?`, a: 'pakaian dan makanan', p: ['pakaian dan anak patung', 'anak patung sahaja'], w: [`Keperluan: ${rm(B1)} + ${rm(b2)} = ${rm(B1 + b2)}`, `Baki ${rm(w - B1 - b2)} boleh disimpan`], t: 'Keperluan dahulu.' }; }
] },
/* 8. Selesaikan Masalah */
{ m: [
  () => { const a = R(11, 45) * 100, b = R(11, 45) * 100; return { q: `Encik Azri menderma ${rm(a)}. Puan Sim menderma ${rm(b)}. Berapakah jumlah derma?`, g: G.hati(1.8), f: 'RM {0}', a: a + b, w: `${rm(a)} + ${rm(b)} = ${rm(a + b)}` }; },
  () => { const [q, a] = ambil([['Harga dua barang berbeza. Cari jumlahnya.', '+'], ['Harga sebuah kipas diketahui. Cari harga 6 buah.', '×'], ['Jumlah bayaran 5 orang sama banyak. Cari bayaran seorang.', '÷'], ['Wang dibayar lebih daripada harga. Cari bakinya.', '−']]); return { q: `${q} Operasi mana?`, tetap: ['+', '−', '×', '÷'], a }; },
  () => { const h = R(60, 190), k = R(2, 5); return { q: `Harga sebuah kipas ${rm(h)}. Berapakah harga ${k} buah kipas?`, g: tg(G.kipas, rm(h), 1.8), f: 'RM {0}', a: k * h, w: `${k} × ${rm(h)} = ${rm(k * h)}` }; },
  () => { const a = R(20, 60) * 100, b = R(5, 15) * 100, L = [`Ibu ada ${rm(a)}. Ibu membelanjakan ${rm(b)}.`, `Ibu ada ${rm(a)}. Ayah memberi ${rm(b)} lagi.`, `Ibu ada ${rm(b)}. Ibu membelanjakan ${rm(a)}.`]; return { q: `Cerita mana sesuai dengan<br>${rm(a)} − ${rm(b)} = ${rm(a - b)}?`, a: L[0], p: L.slice(1) }; }
], s: [
  () => { const h = R(210, 480) * 100 + 5 * R(1, 19), k = 3; return { q: `Harga komputer riba ialah ${k} kali harga mesin pencetak. Berapakah harga komputer riba?`, g: B(tg(G.pencetak, rs(h), 1.1), tg(G.riba, `${k} kali`, 1.1)), f: 'RM {0}', a: as(k * h), w: [`${k} × ${rs(h - h % 100)} = ${rs(k * (h - h % 100))}, ${k} × ${h % 100} sen = ${rs(k * (h % 100))}`, `Jumlah: ${rs(k * h)}`] }; },
  () => { const h = R(700, 990), b = R(110, 390); return { q: `Harga beg ${rm(b)} kurang daripada harga kamera. Berapakah jumlah harga kamera dan beg?`, g: B(tg(G.kamera, rm(h), 1.1), tg(G.beg, `kurang ${rm(b)}`, 1.1)), f: 'RM {0}', a: 2 * h - b, w: [`Beg: ${rm(h)} − ${rm(b)} = ${rm(h - b)}`, `Jumlah: ${rm(h)} + ${rm(h - b)} = ${rm(2 * h - b)}`], t: 'Cari harga beg dahulu.' }; },
  () => { const k = R(4, 8), h = R(210, 990); return { q: `Pakej percutian untuk ${k} orang berharga ${rm(k * h)}. Bayaran dibahagi sama banyak. Seorang bayar berapa?`, g: G.kapal(1.9), f: 'RM {0}', a: h, w: `${rm(k * h)} ÷ ${k} = ${rm(h)}` }; },
  () => { const a = R(4, 9), h = R(12, 25), L = [`Harga sebuah buku ${rm(h)}. Cikgu membeli ${a} buah buku.`, `Cikgu membeli buku ${rm(h)} dan pen ${rm(a)}.`, `${rm(h)} dibahagi sama banyak kepada ${a} orang.`]; return { q: `Cerita mana sesuai dengan<br>${a} × ${rm(h)} = ${rm(a * h)}?`, a: L[0], p: L.slice(1), w: `${a} buah buku, setiap satu ${rm(h)}` }; }
], k: [
  () => { const p = R(12, 30) * 100, k = R(5, 9), b = R(110, 190) * k; return { q: `Harga peti sejuk ${rm(p + b)}. Bayar ${rm(p)} dahulu. Bakinya dibayar sama banyak dalam ${k} bulan. Berapakah bayaran sebulan?`, f: 'RM {0}', a: b / k, w: [`${rm(p + b)} − ${rm(p)} = ${rm(b)}`, `${rm(b)} ÷ ${k} = ${rm(b / k)}`], t: 'Cari baki bayaran dahulu.' }; },
  () => { const a = R(3, 6), h = R(11, 19) * 100 + 50, b = R(1, 2) * 1000 + 500, j = a * h + b, T = (Math.floor(j / 5000) + 1) * 5000; return { q: `${nama()} membeli ${a} buah buku dan sebuah beg. Dia bayar ${rs(T)}. Berapakah bakinya?`, g: B(tg(G.buku, `${rs(h)}<br>sebuah`, 1.1), tg(G.beg, rs(b), 1.1)), f: 'RM {0}', a: as(T - j), w: [`${a} × ${rs(h)} = ${rs(a * h)}`, `${rs(a * h)} + ${rs(b)} = ${rs(j)}`, `${rs(T)} − ${rs(j)} = ${rs(T - j)}`] }; },
  () => { const z = R(20, 48) * 10, k = R(5, 15) * 10; return { q: `Simpanan Zara ${rm(z)}. Simpanan Aisya kurang ${rm(k)} daripada Zara. Simpanan Lim dua kali simpanan Aisya. Berapakah simpanan Lim?`, f: 'RM {0}', a: 2 * (z - k), w: [`Aisya: ${rm(z)} − ${rm(k)} = ${rm(z - k)}`, `Lim: 2 × ${rm(z - k)} = ${rm(2 * (z - k))}`] }; }
] }
  ];
});
