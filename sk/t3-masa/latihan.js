'use strict';
/* Tahun 3 · Bab 5: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Nombor rawak setiap kali.
   Nilai jam-minit dan minit-saat disimpan dalam unit kecil. n1(nilai, JM) memberi "2 jam 5 minit". */
latihan(({ R, ambil, px, f, kocok }) => {
  const nama = () => ambil(['Aina', 'Wei Ling', 'Kumar', 'Adam', 'Mei', 'Devi', 'Hakim', 'Siti', 'Jason', 'Anjali']);
  const n1 = nilai1, U2 = () => ambil([JM, MT]), fU = U => `{0} ${U.u[0]} {1} ${U.u[1]}`, ab = v => [Math.floor(v / 60), v % 60], sb = S2;
  // Bentuk lazim dua baris: potong ruang kerja tersembunyi supaya digit besar
  const lz = w => { const g = +w.svg.match(/M8 ([\d.]+)L/)[1], a = g - 104, h = 168; return w.svg.replace(/<svg class="lz" viewBox="[^"]*"/, `<svg class="lz" viewBox="0 ${a} ${w.w} ${h}" style="width:${Math.min(470, w.w * 1.45)}px;max-width:100%"`); };
  const lompat = L => { const s = lompatan(0, 8, L, 2); return L.some(x => x[3]) ? s : s.replace('height="252" viewBox="0 0 920 276"', 'height="183" viewBox="0 0 920 200"'); };
  const B = (...x) => `<div class="baris" style="gap:18px">${x.join('')}</div>`, d2 = n => String(n).padStart(2, '0');
  // Waktu daripada minit sejak tengah malam: "9:05 pagi"
  const bhg = t => t < 720 ? 'pagi' : t < 780 ? 'tengah hari' : t < 1140 ? 'petang' : 'malam', jd12 = t => `${Math.floor(t / 60) % 12 || 12}:${d2(t % 60)}`, wk = t => `${jd12(t)} ${bhg(t)}`;
  const jam = (t, z = 300) => muka(Math.floor(t / 60) % 12, t % 60, null, z), jdT = (k, b) => jdl(k, b).replace('<table class="jd "', '<table class="jd" style="font-size:26px"');
  const pilihW = (t, c, n = 3) => px(wk(t), c.map(wk), n);
  // Kalendar kecil. b = 0 hingga 11
  const hariB = (y, b) => new Date(y, b + 1, 0).getDate(), hari = (y, b, t) => HARI[new Date(y, b, t).getDay()];
  const kal = (y, b, tanda = []) => `<div style="font-weight:900;text-align:center;border-top:12px solid #E0485A;border-radius:16px;padding:4px 6px"><b style="font-size:28px">${BLN[b]} ${y}</b><div style="display:grid;grid-template-columns:repeat(7,64px);gap:2px">${['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'].map(h => `<i style="font-style:normal;font-size:22px;color:#B0123F">${h}</i>`).join('')}${'<span></span>'.repeat(new Date(y, b, 1).getDay())}${Array.from({ length: hariB(y, b) }, (_, i) => `<span style="font-size:24px;line-height:36px${tanda.includes(i + 1) ? ';background:#FFE27A;border-radius:10px' : ''}">${i + 1}</span>`).join('')}</div></div>`;
  const th = () => R(2026, 2028), ke = ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima', 'keenam', 'ketujuh', 'kelapan', 'kesembilan', 'kesepuluh', 'kesebelas', 'kedua belas'];
  // Jadual aktiviti berturutan: [nama, mula, tamat]
  const acara = (n = 4) => { const N = ambil(['Kraf tangan', 'Kembara hutan', 'Pertolongan cemas', 'Berkayak', 'Memanah', 'Permainan', 'Memasak'], n), L = []; let t = R(15, 18) * 30; for (const x of N) { const u = t + R(1, 3) * 30; L.push([x, t, u]); t = u; } return L; };
  const jA = L => jdT(['Aktiviti', 'Mula', 'Tamat'], L.map(x => [x[0], jd12(x[1]), jd12(x[2])]));
  // Jalan kerja
  const wT = (U, ...V) => { const K = V.reduce((a, v) => a + v % 60, 0), S = V.reduce((a, v) => a + Math.floor(v / 60), 0); return [`${V.map(v => v % 60).join(' + ')} = ${K}${K >= 60 ? ` ${U.u[1]} = ${n1(K, U)}` : ''}`, `${V.map(v => Math.floor(v / 60)).join(' + ')}${K >= 60 ? ` + ${Math.floor(K / 60)}` : ''} = ${S + Math.floor(K / 60)}`]; };
  const wO = (U, a, b) => { const p = a % 60 < b % 60; return p ? [`Tukar 1 ${U.u[0]}: ${n1(a, U)} = ${Math.floor(a / 60) - 1} ${U.u[0]} ${a % 60 + 60} ${U.u[1]}`, `${a % 60 + 60} − ${b % 60} = ${a % 60 + 60 - b % 60}, ${Math.floor(a / 60) - 1} − ${Math.floor(b / 60)} = ${Math.floor(a / 60) - 1 - Math.floor(b / 60)}`] : [`${a % 60} − ${b % 60} = ${a % 60 - b % 60}, ${Math.floor(a / 60)} − ${Math.floor(b / 60)} = ${Math.floor(a / 60) - Math.floor(b / 60)}`]; };
  const wD = (U, v, k) => { const [a, b] = ab(v); return [`${k} × ${b} = ${k * b}${k * b >= 60 ? ` ${U.u[1]} = ${n1(k * b, U)}` : ''}`, `${k} × ${a}${k * b >= 60 ? ` + ${Math.floor(k * b / 60)}` : ''} = ${Math.floor(v * k / 60)}`]; };
  const wB = (U, v, k) => { const [a, b] = ab(v), r = a % k; return r ? [`${a} ${U.u[0]} ÷ ${k} = ${Math.floor(a / k)} ${U.u[0]} baki ${r} ${U.u[0]}`, `${n1(r * 60 + b, U)} = ${r * 60 + b} ${U.u[1]}. ${r * 60 + b} ÷ ${k} = ${(r * 60 + b) / k}`] : [`${a} ÷ ${k} = ${a / k}, ${b} ÷ ${k} = ${b / k}`]; };
  const val = (a, b, c = 5, d = 55) => R(a, b) * 60 + R(c, d);
  const blok3 = (...X) => `<svg class="gb" width="480" height="130" viewBox="0 0 480 130" role="img" aria-label="Rajah bar">${(() => { const j = X.reduce((a, x) => a + Math.max(x[0], 0), 0); let p = 6; return X.map(([v, t, w]) => { const l = 468 * v / j, s = `<rect x="${p}" y="40" width="${l}" height="60" fill="${w}" stroke="${DK}" stroke-width="4"/>${teks(p + l / 2, 80, t, 26)}`; p += l; return s; }).join(''); })()}</svg>`;

  // Ulang jika jawapan ada petak 0 ("5 jam 0 minit"); nombor dan unit tidak putus baris
  const tanpa0 = t => () => { let x; do x = t(); while (Array.isArray(x.a) && x.a.some(v => +v === 0)); return { ...x, q: x.q.replace(/(\d) (?=jam|minit|saat)/g, '$1\u00a0') }; };

  return [
/* 1. Sebut dan Rekod Waktu */
{ m: [
  () => { const t = R(1, 12) * 60 + R(0, 11) * 5; return { q: 'Tulis waktu yang ditunjukkan.', g: jam(t), f: '{0} : {1}', a: [Math.floor(t / 60) % 12 || 12, d2(t % 60)], t: 'Jarum pendek: jam. Jarum panjang: minit.' }; },
  () => { let h, m; do { h = R(1, 11); m = R(1, 11); } while (h === m || m === 12); const x = (a, b) => `${a}:${d2(b)}`; return { q: 'Jam ini menunjukkan pukul berapa?', g: jam(h * 60 + m * 5), a: x(h, m * 5), p: px(x(h, m * 5), [x(m, h * 5), x(h + 1, m * 5), x(h, m), x(h, (m * 5 + 30) % 60)]), t: 'Jarum pendek menunjukkan jam.' }; },
  () => { const L = acara(), x = ambil(L), u = R(0, 1), t = x[1 + u]; return { q: `${x[0]} ${u ? 'tamat' : 'bermula'} pukul berapa?`, g: jA(L), a: jd12(t), p: px(jd12(t), kocok(L.flatMap(y => [jd12(y[1]), jd12(y[2])]))), t: `Cari baris ${x[0]}.` }; }
], s: [
  () => { const L = acara(), i = R(1, 2), u = R(0, 1); return { q: `Aktiviti apa ${u ? 'selepas' : 'sebelum'} ${L[i][0]}?`, g: jA(L), tetap: kocok(L.filter((_, j) => j !== i).map(x => x[0])), a: L[i + (u ? 1 : -1)][0], w: `Baris di ${u ? 'bawah' : 'atas'} ${L[i][0]}` }; },
  () => { const L = acara(), x = ambil(L), t = x[1] + ambil([5, 10, 15, 20, 25]); return { q: `Aktiviti apa sedang berlaku pada waktu ini?`, g: `<div class="baris" style="gap:10px">${jam(t, 150)}${jA(L).replace('font-size:26px', 'font-size:24px')}</div>`.replace(/class="jd"/, 'class="jd kcl"'), tetap: L.map(y => y[0]), a: x[0], w: [`Waktu sekarang ${jd12(t)}`, `${x[0]}: ${jd12(x[1])} hingga ${jd12(x[2])}`], t: 'Baca jam, kemudian cari antara mula dengan tamat.' }; },
  () => { const T = [R(12, 21) * 30 + 5, R(24, 25) * 30 + 10, R(28, 36) * 30 + 15, R(39, 44) * 30 + 20]; return { q: 'Susun waktu dalam sehari, dari awal hingga lewat.', susun: T.map(wk), t: 'Pagi, tengah hari, petang, malam.' }; },
  () => { const t = R(8, 11) * 60 + ambil([0, 5, 10, 15]), l = ambil([20, 25, 30, 35, 40]); return { q: `Latihan bermula pada waktu ini. Selepas ${l} minit, latihan tamat. Pukul berapa?`, g: jam(t), f: '{0} : {1}', a: [Math.floor(t / 60), d2(t % 60 + l)], w: `${jd12(t)}, tambah ${l} minit: ${jd12(t + l)}`, t: 'Kira 5 minit setiap nombor.' }; }
], k: [
  () => { let h, m; do { h = R(1, 11); m = R(1, 11); } while (Math.abs(h - m) < 2); return { q: `${nama()} membaca jam ini sebagai ${m}:${d2(h * 5)}. Dia tersilap jarum. Tulis waktu yang betul.`, g: jam(h * 60 + m * 5), f: '{0} : {1}', a: [h, d2(m * 5)], w: [`Jarum pendek melepasi ${h}: pukul ${h}`, `Jarum panjang di ${m}: ${m} × 5 = ${m * 5} minit`], t: 'Jarum pendek ialah jarum jam.' }; },
  () => { const s = R(16, 18) * 30, L = [0, 1, 2, 3].map(i => s + i * R(40, 44) + i * 5), i = R(1, 3), t = L[i] - R(3, 20); return { q: `${nama()} sampai di stesen pukul ${jd12(t)}. Bas paling awal yang boleh dinaiki bertolak pukul berapa?`, g: jdT(['Bas', 'Bertolak'], L.map((x, j) => ['ABCD'[j], jd12(x)])), a: jd12(L[i]), p: L.filter((_, j) => j !== i).map(jd12), w: [`Bas pukul ${jd12(L[i - 1])} sudah bertolak`, `Selepas ${jd12(t)}: bas ${'ABCD'[i]}, pukul ${jd12(L[i])}`], t: 'Bas mesti bertolak selepas waktu sampai.' }; },
  () => { const L = acara(), x = L.reduce((a, b) => b[2] - b[1] > a[2] - a[1] ? b : a), l = x[2] - x[1], sama = L.filter(y => y[2] - y[1] === l).length; if (sama > 1) { const y = ambil(L), d = y[2] - y[1]; return { q: `Berapa minit aktiviti ${y[0]} berlangsung?`, g: jA(L), f: '{0} minit', a: d, w: `Dari ${jd12(y[1])} hingga ${jd12(y[2])}: ${d} minit`, t: '1 jam = 60 minit.' }; } return { q: 'Aktiviti mana paling lama?', g: jA(L), tetap: L.map(y => y[0]), a: x[0], w: `${x[0]}: ${jd12(x[1])} hingga ${jd12(x[2])}, iaitu ${l} minit`, t: 'Cari tempoh setiap aktiviti.' }; }
] },
/* 2. Kalendar */
{ m: [
  () => { const y = th(), b = R(0, 11), t = R(1, hariB(y, b)), h = hari(y, b, t); return { q: `${t} ${BLN[b]} jatuh pada hari apa?`, g: kal(y, b, [t]), a: h, p: ambil(HARI.filter(x => x !== h), 3), t: 'Lihat nama hari di atas tarikh itu.' }; },
  () => { const y = th(), b = R(0, 11), n = hariB(y, b); return { q: `Berapa hari dalam bulan ${BLN[b]} ini?`, g: kal(y, b), f: '{0} hari', a: n, t: 'Lihat nombor yang terakhir.' }; },
  () => { const i = R(1, 10); return { q: `Bulan ${ke[i]} dalam setahun ialah`, a: BLN[i], p: px(BLN[i], [BLN[i - 1], BLN[i + 1], BLN[(i + 2) % 12]]) }; },
  () => { const [q, a, u] = ambil([['1 minggu', 7, 'hari'], ['1 tahun', 12, 'bulan']]); return { q: `${q} sama dengan berapa ${u}?`, f: `{0} ${u}`, a }; }
], s: [
  () => { const n = R(2, 4), t = R(1, 6); return { q: `${n} minggu ${t} hari = ? hari`, f: '{0} hari', a: n * 7 + t, w: [`${n} × 7 = ${n * 7}`, `${n * 7} + ${t} = ${n * 7 + t}`], t: '1 minggu = 7 hari.' }; },
  () => { const y = th(), b = R(0, 11), t = R(1, 14), h = hari(y, b, t); return { q: `Lawatan dibuat seminggu selepas ${t} ${BLN[b]}. Apakah tarikh lawatan?`, g: kal(y, b, [t]), f: `{0} ${BLN[b]}`, a: t + 7, w: `${t} + 7 = ${t + 7}, hari ${h} juga`, t: 'Turun satu baris dalam kalendar.' }; },
  () => { const y = th(), b = R(0, 11), d = R(0, 6), T = Array.from({ length: hariB(y, b) }, (_, i) => i + 1).filter(t => new Date(y, b, t).getDay() === d); return { q: `Ada berapa hari ${HARI[d]} dalam bulan ini?`, g: kal(y, b), a: T.length, w: `Tarikh: ${T.join(', ')}`, t: `Kira lajur ${HARI[d]}.` }; },
  () => { const i = R(0, 7); return { q: 'Susun bulan ikut turutan.', susun: [i, i + 1, i + 2 + R(0, 1), i + 4].map(x => BLN[x]) }; }
], k: [
  () => { const y = th(), b = R(0, 10), n = hariB(y, b), h = HARI[new Date(y, b + 1, 1).getDay()]; return { q: `Hari apakah 1 ${BLN[b + 1]} ${y}?`, g: kal(y, b), a: h, p: px(h, [HARI[new Date(y, b, 1).getDay()], hari(y, b, n), HARI[(new Date(y, b + 1, 1).getDay() + 1) % 7], HARI[(new Date(y, b + 1, 1).getDay() + 3) % 7]]), w: [`${n} ${BLN[b]} ialah hari ${hari(y, b, n)}`, `Hari berikutnya: ${h}`], t: 'Cari hari terakhir bulan ini.' }; },
  () => { const n = R(1, 3), b = R(2, 11), u = R(0, 1); return u ? { q: `Umur adik ${n} tahun ${b} bulan. Berapa bulan semuanya?`, f: '{0} bulan', a: n * 12 + b, w: [`${n} × 12 = ${n * 12}`, `${n * 12} + ${b} = ${n * 12 + b}`], t: '1 tahun = 12 bulan.' } : { q: `Projek mengambil masa ${n * 12 + b} bulan. Tulis dalam tahun dan bulan.`, f: '{0} tahun {1} bulan', a: [n, b], w: [`${n} tahun = ${n * 12} bulan`, `${n * 12 + b} − ${n * 12} = ${b}`], t: '1 tahun = 12 bulan.' }; },
  () => { const y = th(), b = R(0, 11), t = R(2, 10), n = R(8, 15); return { q: `Cuti bermula pada ${t} ${BLN[b]} selama ${n} hari. Apakah tarikh hari terakhir cuti?`, g: kal(y, b, [t]), f: `{0} ${BLN[b]}`, a: t + n - 1, w: [`Hari pertama ialah ${t} ${BLN[b]}`, `Kira ${n} hari: ${t} hingga ${t + n - 1}`], t: `${t} ${BLN[b]} dikira sebagai hari pertama.` }; }
] },
/* 3. Perkaitan dalam Masa */
{ m: [
  () => { const n = R(2, 6), [a, b] = ambil([['jam', 'minit'], ['minit', 'saat']]); return { q: `${n} ${a} = ? ${b}`, g: kembar(n, 60, [a, b], n - 1), lebar: true, f: `{0} ${b}`, a: n * 60, w: `${n} × 60 = ${n * 60}`, t: `1 ${a} = 60 ${b}. Tambah 60 lagi.` }; },
  () => { const [q, a, p] = ambil([['1 jam', '60 minit', ['100 minit', '24 minit', '60 saat']], ['1 minit', '60 saat', ['100 saat', '12 saat', '60 jam']], ['Setengah jam', '30 minit', ['15 minit', '50 minit', '60 minit']], ['Setengah minit', '30 saat', ['15 saat', '50 saat', '60 saat']]]); return { q: `${q} sama dengan`, a, p }; },
  () => { const s = R(1, 11) * 5; return { q: 'Jarum hijau ialah jarum saat. Berapakah saat yang ditunjukkan?', g: muka(R(1, 12), 0, s, 300), f: '{0} saat', a: s, w: `${s / 5} × 5 = ${s}`, t: 'Setiap nombor pada jam ialah 5 saat.' }; },
  () => { const [a, b, c] = ambil([2, 3, 4, 5, 6, 7, 8, 9], 3); return { q: 'Padankan masa yang sama.', pasang: [[`${a} jam`, `${a * 60} minit`], [`${b} jam`, `${b * 60} minit`], [`${c} jam`, `${c * 60} minit`]] }; }
], s: [
  () => { const U = U2(), v = val(1, 5); return { q: `${n1(v, U)} = ? ${U.u[1]}`, f: `{0} ${U.u[1]}`, a: v, w: [`${Math.floor(v / 60)} × 60 = ${v - v % 60}`, `${v - v % 60} + ${v % 60} = ${v}`], t: `1 ${U.u[0]} = 60 ${U.u[1]}.` }; },
  () => { const U = U2(), v = val(1, 6); return { q: `${v} ${U.u[1]} = ?`, f: fU(U), a: ab(v), w: [`${v} = ${v - v % 60} + ${v % 60}`, `${v - v % 60} ${U.u[1]} = ${Math.floor(v / 60)} ${U.u[0]}`], t: 'Cari gandaan 60 yang paling dekat.' }; },
  () => { const U = U2(), n = R(3, 9); return { q: `${n * 60} ${U.u[1]} = ?`, a: `${n} ${U.u[0]}`, p: [`${n * 6} ${U.u[0]}`, `${n + 1} ${U.u[0]}`, `${n - 1} ${U.u[0]}`], w: `${n * 60} ÷ 60 = ${n}`, t: 'Bahagi dengan 60.' }; },
  () => { const n = R(2, 4), x = n * 60 + ambil([-20, -10, 10, 20]); return { q: 'Masa mana lebih lama?', tetap: kocok([`${n} minit`, `${x} saat`]), a: x > n * 60 ? `${x} saat` : `${n} minit`, w: `${n} minit = ${n * 60} saat`, t: 'Tukar kepada unit yang sama.' }; }
], k: [
  () => { const n = R(1, 3), r = R(10, 50), J2 = n * 60 + r, n2 = nama(); return { q: `${n2} menulis ${n} jam ${r} minit = ${n * 100 + r} minit. Ini salah. Tulis jawapan yang betul.`, f: '{0} minit', a: J2, w: [`${n} jam = ${n * 60} minit, bukan ${n * 100} minit`, `${n * 60} + ${r} = ${J2}`], t: '1 jam bukan 100 minit.' }; },
  () => { const b = R(2, 3) * 60, V = [b - R(5, 25), b, b + R(5, 25), b + R(31, 50)]; return { q: 'Susun daripada masa paling singkat.', susun: [`${V[0]} saat`, `${b / 60} minit`, `${V[2]} saat`, n1(V[3], MT)], t: 'Tukar semua kepada saat.' }; },
  () => { const n = R(3, 6), s = 5 * R(3, 9), k = n * s, [a, b] = ab(k); return { q: `Satu pusingan padang mengambil masa ${s} saat. Berapa minit dan saat untuk ${n} pusingan?`, f: '{0} minit {1} saat', a: [a, b], w: [`${n} × ${s} = ${k} saat`, `${k} saat = ${a} minit ${b} saat`], t: 'Darab dahulu, kemudian tukar kepada minit.' }; }
] },
/* 4. Tambah Masa */
{ m: [
  () => { const a = R(1, 4), b = R(1, 3); return { q: `${a} jam + ${b} jam = ? jam`, g: lompat([[0, a, `${a} jam`], [a, a + b, `${b} jam`]]), lebar: true, f: '{0} jam', a: a + b }; },
  () => { const [u, x, y] = ambil([['minit', 'membaca', 'melukis'], ['saat', 'melompat', 'berlari']]), a = R(11, 28), b = R(11, 28); return { q: `${nama()} ${x} ${a} ${u} dan ${y} ${b} ${u}. Berapakah jumlah masa?`, f: `{0} ${u}`, a: a + b, w: `${a} + ${b} = ${a + b}` }; },
  () => { const U = U2(), a = R(1, 6) * 60 + R(5, 25), b = R(1, 5) * 60 + R(5, 30); return { q: 'Cari jumlah masa.', g: lz(tambah(U, a, b)), f: fU(U), a: ab(a + b), t: `Tambah ${U.u[1]} dengan ${U.u[1]}.` }; },
  () => { const a = R(5, 19), b = R(5, 19), c = R(5, 20), u = ambil(['minit', 'saat']); return { q: `${a} ${u} + ${b} ${u} + ${c} ${u} = ?`, a: `${a + b + c} ${u}`, p: px(a + b + c, [a + b + c + 10, a + b, a + b + c - 1, a + b + c - 10]).map(x => `${x} ${u}`), w: `${a} + ${b} + ${c} = ${a + b + c}` }; }
], s: [
  () => { const U = U2(), a = val(1, 6, 25, 55), b = val(1, 5, 36, 55); return { q: 'Cari jumlah masa.', g: lz(tambah(U, a, b)), f: fU(U), a: ab(a + b), w: wT(U, a, b), t: `Cukup 60 ${U.u[1]}? Tukar kepada 1 ${U.u[0]}.` }; },
  () => { let a, b; do { a = R(1, 3) * 60 + R(3, 8) * 5; b = 60 + R(5, 9) * 5; } while ((a + b) % 60 === 0); return { q: `Lawatan ke zoo ${n1(a, JM)}. Lawatan ke muzium ${n1(b, JM)}. Berapakah jumlah masa lawatan?`, f: '{0} jam {1} minit', a: ab(a + b), w: wT(JM, a, b) }; },
  () => { const U = U2(), a = val(1, 4, 5, 30), b = val(1, 4, 5, 30), c = val(1, 4, 5, 30); return { q: `${sb(n1(a, U))} + ${sb(n1(b, U))} + ${sb(n1(c, U))} = ?`, f: fU(U), a: ab(a + b + c), w: wT(U, a, b, c), t: `Tambah semua ${U.u[1]} dahulu.` }; },
  () => { const s = R(61, 95), m = R(4, 20); return { q: `${m} minit ${s} saat ditulis semula sebagai`, a: n1(m * 60 + s, MT), p: [`${m} minit ${s - 60} saat`, `${m + 1} minit ${s} saat`, `${m + 2} minit ${s - 60} saat`], w: [`${s} saat = 1 minit${s > 60 ? ` ${s - 60} saat` : ''}`, `${m} + 1 = ${m + 1} minit`], t: '60 saat = 1 minit.' }; }
], k: [
  () => { const a = R(1, 3) * 60 + R(6, 11) * 5, b = R(1, 3) * 60 + R(7, 11) * 5, j = a + b, n = nama(); return { q: `${n} menulis ${sb(n1(a, JM))} + ${sb(n1(b, JM))} = ${Math.floor(a / 60) + Math.floor(b / 60)} jam ${a % 60 + b % 60} minit. Tulis semula dengan betul.`, f: '{0} jam {1} minit', a: ab(j), w: [`${a % 60 + b % 60} minit = ${n1(a % 60 + b % 60, JM)}`, `Jumlah: ${n1(j, JM)}`], t: '60 minit = 1 jam.' }; },
  () => { const U = U2(), a = val(1, 4, 10, 40), b = val(1, 4, 25, 50); return { q: `${sb(n1(a, U))} + ? = ${sb(n1(a + b, U))}<br>Berapakah masa yang hilang?`, f: fU(U), a: ab(b), w: wO(U, a + b, a), t: 'Guna tolak.' }; },
  () => { let a, x, y; do { a = R(2, 4) * 60 + R(6, 11) * 5; x = R(3, 5) * 5; y = R(3, 7) * 5; } while ((a + x + y) % 60 === 0); return { q: `Bas bergerak selama ${n1(a, JM)}. Bas berhenti ${x} minit, kemudian ${y} minit lagi. Berapakah jumlah masa perjalanan?`, f: '{0} jam {1} minit', a: ab(a + x + y), w: [`${a % 60} + ${x} + ${y} = ${a % 60 + x + y} minit = ${n1(a % 60 + x + y, JM)}`, `Jumlah: ${n1(a + x + y, JM)}`], t: 'Tambah semua minit dahulu.' }; }
] },
/* 5. Tolak Masa, Tambah dan Tolak */
{ m: [
  () => { const a = R(4, 7), b = R(1, a - 2); return { q: `${a} jam − ${b} jam = ? jam`, g: lompat([[0, a, `${a} jam`], [a, a - b, `${b} jam`, 1]]), lebar: true, f: '{0} jam', a: a - b }; },
  () => { const a = R(35, 58), b = R(11, a - 12); return { q: `${nama()} berenang ${a} minit. Adiknya berenang ${b} minit. Berapakah beza masa?`, f: '{0} minit', a: a - b, w: `${a} − ${b} = ${a - b}`, t: 'Beza: tolak.' }; },
  () => { const U = U2(), a = R(5, 9) * 60 + R(35, 58), b = R(1, 4) * 60 + R(5, 30); return { q: 'Cari beza masa.', g: lz(tolak(U, a, b)), f: fU(U), a: ab(a - b), t: `Tolak ${U.u[1]} dahulu.` }; },
  () => { const a = R(20, 38), b = R(11, 20), c = R(4, 10), u = ambil(['minit', 'saat', 'jam']); return { q: `${a} ${u} + ${b} ${u} − ${c} ${u} = ?`, a: `${a + b - c} ${u}`, p: px(a + b - c, [a + b + c, a - b + c, a + b - c + 10, a + b]).map(x => `${x} ${u}`), w: `${a} + ${b} − ${c} = ${a + b - c}`, t: 'Kira dari kiri ke kanan.' }; }
], s: [
  () => { const U = U2(), a = R(5, 9) * 60 + R(5, 25), b = R(1, 3) * 60 + R(30, 55); return { q: 'Cari beza masa.', g: lz(tolak(U, a, b)), f: fU(U), a: ab(a - b), w: wO(U, a, b), t: `Tidak cukup? Tukar 1 ${U.u[0]} = 60 ${U.u[1]}.` }; },
  () => { const h = R(3, 9), m = R(5, 30), a = h * 60 + m; return { q: `${n1(a, JM)} sama dengan`, a: `${h - 1} jam ${m + 60} minit`, p: [`${h - 1} jam ${m + 100} minit`, `${h} jam ${m + 60} minit`, `${h - 1} jam ${m} minit`], w: `Tukar 1 jam kepada 60 minit: ${m} + 60 = ${m + 60}`, t: 'Pinjam 1 jam.' }; },
  () => { const a = R(6, 9) * 60 + R(20, 55), b = 60 + R(5, 18), c = 60 + R(20, 50); return { q: `${sb(n1(a, MT))} − ${sb(n1(b, MT))} − ${sb(n1(c, MT))} = ?`, f: '{0} minit {1} saat', a: ab(a - b - c), w: [`Tolak pertama: ${n1(a - b, MT)}`, ...wO(MT, a - b, c)], t: 'Tolak satu demi satu.' }; },
  () => { const a = R(3, 5) * 60 + R(10, 35), b = 60 + R(5, 20), c = 60 + R(10, 40); return { q: `${sb(n1(a, JM))} + ${sb(n1(b, JM))} − ${sb(n1(c, JM))} = ?`, f: '{0} jam {1} minit', a: ab(a + b - c), w: [`Tambah: ${n1(a + b, JM)}`, ...wO(JM, a + b, c)], t: 'Tambah dahulu, kemudian tolak.' }; }
], k: [
  () => { const a = R(3, 5) * 60, b = 60 + R(3, 10) * 5; return { q: `Latihan kebudayaan ${a / 60} jam. ${n1(b, JM)} sudah berlalu. Berapa lama lagi latihan tamat?`, g: blok3([1, n1(b, JM), '#FFC4D6'], [1, '?', '#FFE27A']), f: '{0} jam {1} minit', a: ab(a - b), w: wO(JM, a, b), t: `${a / 60} jam = ${a / 60 - 1} jam 60 minit.` }; },
  () => { const x = R(30, 50), m = R(5, 15), h = R(4, 7), a = h * 60 + m, b = 60 + x, n = nama(); return { q: `${n} menulis ${sb(n1(a, JM))} − ${sb(n1(b, JM))} = ${h - 1} jam ${x - m} minit. Ini salah. Tulis jawapan yang betul.`, f: '{0} jam {1} minit', a: ab(a - b), w: wO(JM, a, b), t: `${m} minit tidak cukup ditolak ${x} minit.` }; },
  () => { const U = MT, a = val(2, 4, 5, 30), b = val(1, 3, 35, 55); return { q: `? − ${sb(n1(b, U))} = ${sb(n1(a, U))}<br>Berapakah masa yang hilang?`, f: fU(U), a: ab(a + b), w: wT(U, a, b), t: 'Guna tambah.' }; }
] },
/* 6. Darab Masa */
{ m: [
  () => { const k = R(2, 4), n = R(6, 12); return { q: `Pasukan boling berlatih ${n} jam seminggu. Berapa jam dalam ${k} minggu?`, g: G.boling(1.2) + barM(Array.from({ length: k }, (_, i) => [`${n} jam`, `minggu ${i + 1}`]), 112), f: '{0} jam', a: k * n, w: `${k} × ${n} = ${k * n}` }; },
  () => { const k = R(2, 6), n = R(11, 40), u = ambil(['minit', 'saat', 'jam']); return { q: `${k} × ${n} ${u} = ?`, f: `{0} ${u}`, a: k * n, w: `${k} × ${n} = ${k * n}` }; },
  () => { const k = R(2, 4), U = U2(), v = R(1, 5) * 60 + R(2, Math.floor(58 / k)); return { q: 'Cari hasil darab.', g: lz(darab(U, v, k)), f: fU(U), a: ab(v * k), w: wD(U, v, k), t: `Darab ${U.u[1]} dahulu.` }; }
], s: [
  () => { const k = R(3, 7), U = U2(); let v; do v = R(1, 4) * 60 + R(12, 40); while (v % 60 * k < 60 || v % 60 * k % 60 === 0); return { q: `${k} × ${sb(n1(v, U))} = ?`, f: fU(U), a: ab(v * k), w: wD(U, v, k), t: `Cukup 60 ${U.u[1]}? Tukar kepada ${U.u[0]}.` }; },
  () => { const k = R(3, 6), v = 60 + R(2, 9); return { q: `Satu corak batik siap dalam ${n1(v, JM)}. Berapa lama untuk ${k} corak?`, g: B(...Array(k).fill(G.batik(k > 4 ? .9 : 1.05))), f: '{0} jam {1} minit', a: ab(v * k), w: wD(JM, v, k) }; },
  () => { const k = R(5, 9), n = R(105, 180), u = ambil(['saat', 'minit']); return { q: `${k} × ${n} ${u} = ?`, a: `${f(k * n)} ${u}`, p: px(k * n, [k * n - 10, k * n + 100, k * n - 100, k * n + k]).map(x => `${f(x)} ${u}`), w: [`${k} × 100 = ${k * 100}, ${k} × ${n - 100} = ${k * (n - 100)}`, `${k * 100} + ${k * (n - 100)} = ${f(k * n)}`] }; },
  () => { const [a, b, c] = ambil([2, 3, 4, 5], 3), x = R(3, 11), h = R(1, 3); return { q: 'Padankan dengan hasil darab.', pasang: [a, b, c].map(k => [`${k} × ${h} jam ${x} minit`, n1(k * (h * 60 + x), JM)]) }; }
], k: [
  () => { let k, v; do { k = R(3, 5); v = 60 + R(5, 11) * 5; } while (k * v % 60 === 0); const n = nama(); return { q: `${n} menulis ${k} × ${sb(n1(v, JM))} = ${k} jam ${v % 60} minit. Dia lupa darab minit. Tulis jawapan yang betul.`, f: '{0} jam {1} minit', a: ab(v * k), w: wD(JM, v, k), t: 'Jam dan minit perlu didarab.' }; },
  () => { let k, n; do { k = R(3, 6); n = R(5, 11) * 5; } while (k * n % 60 === 0); const v = k * n; return { q: `Sebiji kek dibakar ${n} minit. ${k} biji kek dibakar satu demi satu. Berapa jam dan minit semuanya?`, g: B(...Array(k).fill(G.kek(k > 4 ? .75 : .95))), f: '{0} jam {1} minit', a: ab(v), w: [`${k} × ${n} = ${v} minit`, `${v} minit = ${n1(v, JM)}`], t: 'Darab, kemudian tukar kepada jam.' }; },
  () => { const a = R(15, 30), b = R(35, 50), k = 5; return { q: `Isnin hingga Jumaat, ${nama()} membaca ${a} minit sehari. Pada hari Sabtu dia membaca ${b} minit. Berapa minit semuanya?`, f: '{0} minit', a: k * a + b, w: [`5 × ${a} = ${5 * a}`, `${5 * a} + ${b} = ${5 * a + b}`], t: 'Isnin hingga Jumaat ialah 5 hari.' }; }
] },
/* 7. Bahagi Masa */
{ m: [
  () => { const k = R(2, 4), n = R(6, 14); return { q: `Jumlah berbasikal dalam ${k} minggu ialah ${k * n} jam. Setiap minggu sama lama. Berapa jam seminggu?`, g: G.basikal(1.8), f: '{0} jam', a: n, w: `${k * n} ÷ ${k} = ${n}` }; },
  () => { const k = R(3, 9), n = R(5, 30), u = ambil(['minit', 'saat', 'jam']); return { q: `${k * n} ${u} ÷ ${k} = ?`, a: `${n} ${u}`, p: px(n, [n + 10, n - 1, n + 1, n * 10]).map(x => `${x} ${u}`), w: `Semak: ${k} × ${n} = ${k * n}` }; },
  () => { const k = R(2, 5), U = U2(), a = R(1, 6), b = R(2, Math.floor(58 / k)); return { q: `${n1(a * k * 60 + b * k, U)} ÷ ${k} = ?`, f: fU(U), a: [a, b], w: wB(U, (a * 60 + b) * k, k), t: `Bahagi ${U.u[0]} dahulu, kemudian ${U.u[1]}.` }; }
], s: [
  () => { const k = R(2, 6), a = R(1, 3), b = R(2, Math.floor(58 / k)); return { q: `${nama()} berkebun ${n1((a * 60 + b) * k, JM)} dalam ${k} hari. Setiap hari sama lama. Berapa lama sehari?`, g: G.pokok(2), f: '{0} jam {1} minit', a: [a, b], w: wB(JM, (a * 60 + b) * k, k) }; },
  () => { const U = U2(); let k, v; do { k = R(3, 6); v = R(1, 3) * 60 + R(15, 55); } while (Math.floor(v * k / 60) % k === 0 || v * k % 60 === 0); return { q: `${n1(v * k, U)} ÷ ${k} = ?`, f: fU(U), a: ab(v), w: wB(U, v * k, k), t: `Tukar baki ${U.u[0]} kepada ${U.u[1]}.` }; },
  () => { const [a, b, c] = ambil([2, 3, 4, 5, 6], 3), n = R(12, 30); return { q: 'Padankan dengan hasil bahagi.', pasang: [[`${a * n} minit ÷ ${a}`, `${n} minit`], [`${b * (n + 1)} minit ÷ ${b}`, `${n + 1} minit`], [`${c * (n + 10)} minit ÷ ${c}`, `${n + 10} minit`]] }; }
], k: [
  () => { const k = R(3, 6), n = R(12, 25), h = k * n; return { q: `Satu tayangan ${h >= 60 ? n1(h, JM) : h + ' minit'} dibahagi kepada ${k} bahagian sama panjang. Berapa minit setiap bahagian?`, f: '{0} minit', a: n, w: [h >= 60 ? `${n1(h, JM)} = ${h} minit` : `Jumlah ${h} minit`, `${h} ÷ ${k} = ${n}`], t: 'Tukar semua kepada minit dahulu.' }; },
  () => { const k = R(3, 7), v = 60 + R(5, 40), n = nama(); return { q: `? ÷ ${k} = ${sb(n1(v, MT))}<br>Berapakah masa yang hilang?`, f: '{0} minit {1} saat', a: ab(v * k), w: wD(MT, v, k), t: 'Songsangkan: darab.' }; },
  () => { let a, b, x, y; do { a = R(3, 5); b = R(3, 5); x = R(11, 19); y = R(11, 19); } while (a === b || x === y); return { q: `Ali melipat ${a} baju dalam ${a * x} saat. Bala melipat ${b} baju dalam ${b * y} saat. Siapa lebih pantas melipat sehelai baju?`, tetap: ['Ali', 'Bala'], a: x < y ? 'Ali' : 'Bala', w: [`Ali: ${a * x} ÷ ${a} = ${x} saat`, `Bala: ${b * y} ÷ ${b} = ${y} saat`], t: 'Cari masa bagi sehelai baju.' }; }
] },
/* 8. Selesaikan Masalah */
{ m: [
  () => { const a = R(5, 11) * 5, b = R(2, 4) * 5; return { q: `Membaca ${a} minit. Menyapu ${b} minit. Berapakah beza masa?`, f: '{0} minit', a: a - b, w: `${a} − ${b} = ${a - b}` }; },
  () => { const [q, a] = ambil([['Jumlah masa dua perjalanan', '+'], ['Beza masa dua larian', '−'], ['Masa untuk 4 kek, setiap satu sama lama', '×'], ['Masa sehari, jika jumlah 5 hari sama lama diberi', '÷']]); return { q: `${q}.<br>Operasi mana yang sesuai?`, tetap: ['+', '−', '×', '÷'], a }; },
  () => { const k = R(3, 5), n = R(20, 45); return { q: `${k} biji kek dibakar satu demi satu. Setiap satu ${n} minit. Berapa minit semuanya?`, g: B(...Array(k).fill(G.kek(k > 4 ? .75 : .95))), f: '{0} minit', a: k * n, w: `${k} × ${n} = ${k * n}` }; }
], s: [
  () => { const a = R(2, 5) * 60 + R(5, 28), b = R(2, 3) * 60 + R(5, 28); return { q: `Penerbangan pertama ${n1(a, JM)}. Penerbangan kedua ${n1(b, JM)}. Berapakah jumlah masa penerbangan?`, g: G.kapal(2), f: '{0} jam {1} minit', a: ab(a + b), w: wT(JM, a, b) }; },
  () => { const k = R(3, 7), a = 1, b = R(2, Math.floor(58 / k)); return { q: `${k} helai batik dicap dalam ${n1((a * 60 + b) * k, JM)}. Setiap helai sama lama. Berapa lama sehelai?`, g: B(...Array(k).fill(G.batik(k > 5 ? .75 : .9))), f: '{0} jam {1} minit', a: [a, b], w: wB(JM, (a * 60 + b) * k, k) }; },
  () => { const a = R(2, 4) * 60 + R(5, 25), b = 60 + R(5, 25), S = [`Ayah memandu ${sb(n1(a, JM))}, kemudian ${sb(n1(b, JM))} lagi.`, `Ayah memandu ${sb(n1(a, JM))}. Ibu memandu kurang ${sb(n1(b, JM))}.`, `Ayah memandu ${sb(n1(a, JM))} setiap hari.`]; return { q: `Cerita mana sesuai dengan<br>${sb(n1(a, JM))} + ${sb(n1(b, JM))}?`, a: S[0], p: S.slice(1), w: 'Lagi: masa ditambah' }; },
  () => { const a = R(5, 7) * 60 + R(5, 25), b = R(1, 3) * 60 + R(30, 50); return { q: `Dengan kereta api ${n1(a, JM)}. Dengan kapal terbang ${n1(b, JM)}. Berapakah beza masa perjalanan?`, f: '{0} jam {1} minit', a: ab(a - b), w: wO(JM, a, b), t: 'Beza: tolak.' }; }
], k: [
  () => { const t = R(8, 10) * 60 + R(0, 5) * 5, a = 60 + R(2, 5) * 5, b = R(2, 4) * 5, j = a + b; return { q: `Bengkel bermula pada waktu ini. Bengkel ${n1(a, JM)}, dengan rehat tambahan ${b} minit. Pukul berapa bengkel tamat?`, g: jam(t), f: '{0} : {1}', a: [Math.floor((t + j) / 60), d2((t + j) % 60)], w: [`${n1(a, JM)} + ${b} minit = ${n1(j, JM)}`, `${jd12(t)}, tambah ${n1(j, JM)}: ${jd12(t + j)}`], t: 'Tambah rehat dahulu.' }; },
  () => { let k, n, s, j; do { k = R(3, 5); n = R(20, 35); s = R(2, 5) * 5; j = k * n + s; } while (j % 60 === 0); return { q: `Cikgu menilai ${k} kumpulan, ${n} minit setiap satu. Kemudian ${s} minit untuk rumusan. Berapa jam dan minit semuanya?`, f: '{0} jam {1} minit', a: ab(j), w: [`${k} × ${n} = ${k * n}`, `${k * n} + ${s} = ${j} minit`, `${j} minit = ${n1(j, JM)}`] }; },
  () => { const a = R(3, 4) * 60 + R(30, 55), b = 60 + R(5, 20), c = 60 + R(5, 25); return { q: `Satu hari sukan ${n1(a, JM)}. Larian ${n1(b, JM)} dan lompatan ${n1(c, JM)}. Baki masa untuk acara lain?`, g: blok3([1.2, 'larian', '#FFC4D6'], [1.2, 'lompatan', '#BFE0FF'], [1, '?', '#FFE27A']), f: '{0} jam {1} minit', a: ab(a - b - c), w: [`Larian dan lompatan: ${n1(b + c, JM)}`, ...wO(JM, a, b + c)], t: 'Tolak dua masa daripada jumlah.' }; }
] }
  ].map((b, i) => i < 2 ? b : { m: b.m.map(tanpa0), s: b.s.map(tanpa0), k: b.k.map(tanpa0) });
});
