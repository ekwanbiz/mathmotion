'use strict';
/* Tahun 2 · Bab 5: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Minit sentiasa gandaan 5, kecuali kira senggatan. */
latihan(({ R, ambil, px, kocok }) => {
  const NM = ['Aina', 'Wei Jie', 'Kavitha', 'Danish', 'Mei Ling', 'Arif', 'Devi', 'Siti', 'Raju', 'Jalil'];
  const WK = ['#8E5BD0', '#3C9FE0', '#5DBB4C', '#F0702A'], M2 = m => String(m).padStart(2, '0'), jam = (h, m, z = 320, o = {}) => muka(h, m, { z, k: ambil(WK), ...o });
  const m5 = (a = 5, b = 55) => R(a, b, 5), JM = '{0} <span>:</span> {1}';
  // jarum tidak bertindih rapat: elak minit yang sama arah dengan jarum jam
  const jauh = (h, m) => { const d = Math.abs(((h % 12) + m / 60) * 30 - m * 6); return Math.min(d, 360 - d) > 25; };
  const waktu = (M = null) => { let h, m; do { h = R(1, 12); m = M ? ambil(M) : m5(); } while (!jauh(h, m)); return [h, m]; };
  const sebS = (h, m) => m === 15 ? `pukul ${kataTeks(h)} suku` : m === 30 ? `pukul ${kataTeks(h)} setengah` : sebutJ(h, m);
  // salah baca biasa: jarum tertukar, minit dibaca sebagai nombor jam, jam lebih satu
  const pjam = (h, m, n = 3) => px(wkt(h, m), [wkt(m / 5 || 12, h % 12 * 5), wkt(h, m / 5), wkt(h % 12 + 1, m), wkt(h, (m + 5) % 60), wkt(h, (m + 30) % 60)], n);
  const besar = t => `<span style="font-size:44px;font-weight:900;line-height:1.3;text-align:center">${t}</span>`;
  const jad = (K, B) => `<table class="jd" style="border-spacing:6px"><tr>${K.map(x => `<th style="background:#D9E6F7;font-size:28px">${x}</th>`).join('')}</tr>${B.map(b => `<tr>${b.map(x => `<td style="background:#EEF3FA;font-size:28px;padding:8px 14px">${x}</td>`).join('')}</tr>`).join('')}</table>`;
  // aktiviti sehari: [nama, jam, had minit, waktu, tertib minit dari tengah malam]
  const AK = [['Bangun tidur', 6, 'pagi'], ['Sarapan', 7, 'pagi'], ['Belajar', 9, 'pagi'], ['Membaca', 10, 'pagi'], ['Main bola', 5, 'petang'], ['Siram pokok', 4, 'petang'], ['Berenang', 3, 'petang'], ['Makan malam', 7, 'malam'], ['Buat kerja rumah', 8, 'malam'], ['Tidur', 9, 'malam']];
  const tm = (h, m, w) => (w === 'pagi' ? h : h + 12) * 60 + m;
  const akt = n => ambil(AK, n).map(([a, h, w]) => { const m = m5(0); return { a, h, m, w, t: tm(h, m, w), s: `${wkt(h, m)} ${w}` }; });
  const tambahM = (h, m, d) => { const t = h * 60 + m + d; return [(Math.floor(t / 60) - 1) % 12 + 1, t % 60]; };
  const PG = [['pagi', [7, 8, 9, 10]], ['petang', [2, 3, 4, 5]], ['malam', [7, 8, 9]]], mulaJ = () => { const [w, H] = ambil(PG); return [ambil(H), w]; };
  const ACR = ['Kelas lukisan', 'Latihan badminton', 'Kelas memasak', 'Tayangan kartun', 'Latihan nyanyian', 'Kelas renang'];

  return [
/* 1. Kenali Minit */
{ m: [
  () => { const m = m5(5, 55); return { q: 'Bahagian hijau menunjukkan berapa minit?', g: jam(12, m, 330, { lor: [0, m] }).replace(/aria-label="[^"]*"/, `aria-label="hijau 0 hingga ${m} minit"`), f: '{0} minit', a: m, t: 'Bilang lima-lima dari 12.' }; },
  () => { const k = R(1, 11); return { q: `Jarum minit menunjuk angka ${k}. Berapa minit?`, a: `${k * 5} minit`, p: px(`${k * 5} minit`, [k, k * 5 + 5, k * 5 - 5, k * 5 + 10].filter(x => x > 0 && x < 60).map(x => `${x} minit`)), w: `${k} × 5 = ${k * 5}`, t: 'Bilang lima-lima dari 12.' }; },
  () => { const [m, n] = ambil([[15, 'suku jam'], [30, 'setengah jam'], [60, '1 pusingan lengkap']]); return { q: 'Apakah nama bahagian hijau?', g: jam(12, m % 60, 330, { lor: [0, m] }).replace(/aria-label="[^"]*"/, `aria-label="hijau 0 hingga ${m} minit"`), tetap: ['suku jam', 'setengah jam', '1 pusingan lengkap'], a: n, w: `${n} = ${m} minit` }; },
  () => { const n = R(1, 4); return { q: 'Jarum minit bergerak dari 12. Berapa minit?', g: jam(12, n, 340, { lor: [0, n] }).replace(/aria-label="[^"]*"/, `aria-label="${n} senggatan"`), f: '{0} minit', a: n, w: `${n} senggatan = ${n} minit`, t: 'Satu senggatan ialah 1 minit.' }; },
  () => { const [m, n] = ambil([[15, 'Suku jam'], [30, 'Setengah jam'], [60, 'Satu pusingan lengkap']]); return { q: `${n} ialah berapa minit?`, f: '{0} minit', a: m }; }
], s: [
  () => { const k = R(2, 11); return { q: `Untuk tunjuk ${k * 5} minit, jarum minit menunjuk angka berapa?`, f: 'angka {0}', a: k, w: Array.from({ length: k }, (_, i) => (i + 1) * 5).join(', '), t: 'Bilang lima-lima. Kira berapa kali.' }; },
  () => { const K = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 4); return { q: 'Jarum minit di angka ini. Padankan.', pasang: K.map(k => [`angka ${k}`, `${k * 5} minit`]), t: 'Bilang lima-lima.' }; },
  () => { const M = ambil([15, 30, 45, 10, 55], 3), lk = m => muka(12, m, { z: 175, k: '#3C9FE0', lor: [0, m] }); return { q: `Jam mana menunjukkan ${M[0]} minit?`, a: lk(M[0]), p: M.slice(1).map(lk), w: `Dari 12 hingga ${M[0] / 5}: ${M[0]} minit` }; },
  () => { const a = R(1, 8), b = a + 1; return { q: `Dari angka ${a} hingga angka ${b}, ada berapa senggatan minit?`, g: jam(12, b * 5, 330, { lor: [a * 5, b * 5] }).replace(/aria-label="[^"]*"/, `aria-label="hijau angka ${a} hingga ${b}"`), f: '{0} senggatan', a: 5, w: '5 senggatan = 5 minit' }; }
], k: [
  () => { const a = R(1, 5), b = a + R(3, 6); return { q: 'Bahagian hijau tidak bermula dari 12. Berapa minit?', g: jam(12, b * 5, 330, { lor: [a * 5, b * 5] }).replace(/aria-label="[^"]*"/, `aria-label="hijau angka ${a} hingga ${b}"`), f: '{0} minit', a: (b - a) * 5, w: [`Dari ${a} hingga ${b}`, Array.from({ length: b - a }, (_, i) => (i + 1) * 5).join(', ')], t: `Mula bilang dari ${a}.` }; },
  () => { const a = R(1, 5), d = R(2, 6); return { q: `Jarum minit di angka ${a}. Ia bergerak ${d * 5} minit. Sekarang jarum minit di angka berapa?`, f: 'angka {0}', a: a + d, w: [`${d * 5} minit = ${d} kali lima minit`, `${a} + ${d} = ${a + d}`], t: 'Satu angka ke angka seterusnya: 5 minit.' }; },
  () => { const k = R(2, 11); return { q: `${ambil(NM)} kata jarum minit di angka ${k} bermaksud ${k} minit. Tulis minit yang betul.`, f: '{0} minit', a: k * 5, w: `${k} × 5 = ${k * 5}`, t: 'Bilang lima-lima.' }; }
] },
/* 2. Sebut dan Tulis Waktu */
{ m: [
  () => { const [h, m] = waktu(); return { q: 'Jam menunjukkan pukul berapa?', g: jam(h, m), a: wkt(h, m), p: pjam(h, m), w: [`Jarum pendek: jam ${h}`, `Jarum panjang: ${m} minit`], t: 'Lihat jarum pendek dahulu.' }; },
  () => { const [h, m] = waktu(); return { q: 'Tulis waktu dalam angka.', g: jam(h, m), f: JM, a: [h, M2(m)], w: sebutJ(h, m), t: 'Jam dahulu, kemudian minit.' }; },
  () => { const h = R(1, 12), m = m5(); return { q: `Tulis dalam angka:<br>${sebutJ(h, m)}`, f: JM, a: [h, M2(m)] }; },
  () => { const h = R(1, 12), m = m5(), a = sebutJ(h, m); return { q: 'Bagaimana sebut waktu ini?', g: digital(h, m, 120), a, p: px(a, [sebutJ(h, m === 55 ? 50 : m + 5), sebutJ(h % 12 + 1, m), sebutJ(h, m === 5 ? 50 : m - 5)], 2) }; },
  () => { const h = R(1, 12); return { q: 'Jam menunjukkan pukul berapa?', g: jam(h, 0), a: sebutJ(h, 0), p: px(sebutJ(h, 0), [sebutJ(h % 12 + 1, 0), sebutJ((h + 10) % 12 + 1, 0), 'pukul dua belas'], 2), w: 'Jarum minit di 12: tepat', t: 'Lihat jarum pendek.' }; }
], s: [
  () => { const h = R(1, 12); return { q: 'Padankan angka dengan perkataan.', pasang: [[wkt(h, 15), `pukul ${kataTeks(h)} suku`], [wkt(h, 30), `pukul ${kataTeks(h)} setengah`], [wkt(h, 5), sebutJ(h, 5)], [wkt(h, 50), sebutJ(h, 50)]] }; },
  () => { const [h, m] = waktu([15, 30]), a = sebS(h, m); return { q: 'Bagaimana sebut waktu ini?', g: jam(h, m), a, p: [sebS(h, 45 - m), sebS(h % 12 + 1, m)], w: [`${wkt(h, m)}`, m === 15 ? '15 minit = suku' : '30 minit = setengah'] }; },
  () => { const [h, m] = waktu([10, 15, 20, 40, 45, 50]), lk = (a, b) => muka(a, b, { z: 200, k: '#3C9FE0' }); return { q: `Jam mana menunjukkan ${wkt(h, m)}?`, a: lk(h, m), p: [lk(m / 5, h % 12 * 5), lk(h, (m + 30) % 60)], w: [`Jarum pendek selepas ${h}`, `Jarum panjang di ${m / 5}`], t: 'Jarum pendek menunjukkan jam.' }; },
  () => { const H = ambil([1, 2, 4, 5, 7, 8, 10, 11], 3), M = [0, 15, 30], J = H.map((h, i) => jauh(h, M[i]) ? [h, M[i]] : [h, 45]); return { q: 'Padankan jam dengan waktu.', pasang: J.map(([h, m]) => [muka(h, m, { z: 112, k: '#3C9FE0' }), wkt(h, m)]) }; },
  () => { const h = R(1, 12), [m, n] = ambil([[15, 'suku'], [30, 'setengah']]); return { q: `Tulis dalam angka:<br>pukul ${kataTeks(h)} ${n}`, f: JM, a: [h, M2(m)], w: `${n} = ${m} minit`, t: 'Suku 15. Setengah 30.' }; }
], k: [
  () => { let h, m; do [h, m] = waktu([10, 15, 20, 25, 35, 40, 45, 50]); while (h === 12 || h * 5 === m); return { q: `${ambil(NM)} membaca jam ini sebagai ${wkt(m / 5, h * 5)}. Dia silap. Tulis waktu yang betul.`, g: jam(h, m), f: JM, a: [h, M2(m)], w: ['Jarum pendek: jam. Jarum panjang: minit.', sebutJ(h, m)], t: 'Mana jarum yang pendek?' }; },
  () => { const h = ambil([1, 2, 4, 5, 7, 8, 9, 10]), z = { z: 130, k: '#3C9FE0' }; return { q: `Pilih semua yang sama dengan ${wkt(h, 15)}.`, betul: [`pukul ${kataTeks(h)} suku`, muka(h, 15, z)], silap: [`pukul ${kataTeks(h)} setengah`, muka(h, 45, z), `pukul ${kataTeks(h)} lima minit`], t: 'Suku ialah 15 minit.' }; },
  () => { const h = R(1, 11), k = R(1, 11); return { q: `Jarum jam sudah lepas ${h} tetapi belum sampai ${h + 1}. Jarum minit di angka ${k}. Pukul berapa?`, f: JM, a: [h, M2(k * 5)], w: [`Jam: ${h}`, `Minit: ${k} × 5 = ${k * 5}`], t: 'Bilang minit lima-lima.' }; }
] },
/* 3. Rekod Waktu */
{ m: [
  () => { const [x] = akt(1); if (!jauh(x.h, x.m)) x.m = 0; return { q: `${x.a} waktu ${x.w}. Rekod waktunya.`, g: jam(x.h, x.m), f: `${JM} <span>${x.w}</span>`, a: [x.h, M2(x.m)], t: 'Jam dahulu, kemudian minit.' }; },
  () => { const X = akt(3).sort((a, b) => a.t - b.t), i = R(0, 2); return { q: `${X[i].a} pukul berapa?`, g: jad(['Waktu', 'Aktiviti'], X.map(x => [x.s, x.a])), a: X[i].s, p: X.filter((_, k) => k !== i).map(x => x.s) }; },
  () => { const X = akt(3).sort((a, b) => a.t - b.t), i = R(0, 2); return { q: `Apakah aktiviti pada pukul ${X[i].s}?`, g: jad(['Waktu', 'Aktiviti'], X.map(x => [x.s, x.a])), a: X[i].a, p: X.filter((_, k) => k !== i).map(x => x.a) }; },
  () => { const [a, h, m, w] = ambil([['Matahari terbit', 7, 0, 'pagi'], ['Sarapan sebelum ke sekolah', 6, 45, 'pagi'], ['Makan tengah hari', 12, 30, 'tengah hari'], ['Main layang-layang selepas sekolah', 5, 15, 'petang'], ['Tidur', 9, 30, 'malam'], ['Tengok bintang', 8, 45, 'malam']]); return { q: `${a}.<br>${wkt(h, m)} ____`, tetap: ['pagi', 'tengah hari', 'petang', 'malam'], a: w }; }
], s: [
  () => { const h0 = R(7, 8), Y = [[h0, m5(0, 15)], [h0, m5(30, 45)], [h0 + 1, m5(0, 25)], [h0 + 2, m5(0)]], N = ambil(['Bersenam', 'Menyanyi', 'Lari dalam guni', 'Lawan tali', 'Pecah belon', 'Mewarna'], 4).map((a, i) => [a, ...Y[i]]); return { q: 'Susun aktiviti daripada yang paling awal.', g: jad(['Aktiviti', 'Waktu'], kocok(N).map(([a, h, m]) => [a, `${wkt(h, m)} pagi`])), susun: N.map(x => x[0]), t: 'Banding jam dahulu, kemudian minit.' }; },
  () => { const X = akt(3).sort((a, b) => a.t - b.t), i = R(1, 2); return { q: `Apakah aktiviti selepas ${X[i - 1].a.toLowerCase()}?`, g: jad(['Waktu', 'Aktiviti'], X.map(x => [x.s, x.a])), a: X[i].a, p: [...X.filter((_, k) => k !== i).map(x => x.a)], w: `${X[i - 1].s}, kemudian ${X[i].s}` }; },
  () => { let X; do X = akt(3); while (new Set(X.map(x => x.s)).size < 3); return { q: 'Padankan aktiviti dengan rekod waktu.', pasang: X.map(x => [`${x.a}, ${sebutJ(x.h, x.m)}`, x.s]), t: 'Baca jam dahulu, kemudian minit.' }; },
  () => { let h, m; do { h = R(8, 10); m = m5(10, 35); } while (!jauh(h, m)); const X = ambil(['Bersenam', 'Mewarna', 'Berlari'], 3), M = [0, m, 45]; return { q: `Lihat jam. Lengkapkan rekod ${X[1].toLowerCase()}.`, g: `<div style="display:flex;gap:14px;align-items:center">${jad(['Waktu', 'Aktiviti'], X.map((x, i) => [i === 1 ? '?' : `${wkt(h, M[i])}`, x]))}${muka(h, m, { z: 200, k: '#3C9FE0' })}</div>`, f: `${JM} <span>pagi</span>`, a: [h, M2(m)], w: sebutJ(h, m) }; }
], k: [
  () => { const X = [['6:30 pagi', 390], ['7:15 pagi', 435], ['9:00 pagi', 540], ['12:00 tengah hari', 720], ['1:20 petang', 800], ['3:45 petang', 945], ['5:10 petang', 1030], ['7:30 malam', 1170], ['9:00 malam', 1260]]; return { q: 'Susun waktu dalam sehari. Mula daripada yang paling awal.', susun: ambil(X, 4).sort((a, b) => a[1] - b[1]).map(x => x[0]), t: 'Pagi, tengah hari, petang, malam.' }; },
  () => { let h, m; do [h, m] = waktu([10, 20, 25, 35, 40, 50]); while (h < 8 || h > 11 || h * 5 === m); return { q: `${ambil(NM)} merekod "Berkebun, ${wkt(h, m / 5)} pagi". Lihat jam. Tulis rekod yang betul.`, g: jam(h, m), f: `${JM} <span>pagi</span>`, a: [h, M2(m)], w: [`Jarum minit di ${m / 5}`, `${m / 5} × 5 = ${m} minit`], t: 'Bilang minit lima-lima.' }; },
  () => { const h = R(8, 9), N = ambil(['Bersenam', 'Menyanyi', 'Lawan tali', 'Mewarna'], 4), T = [[h - 1, 45], [h, m5(5, 25)], [h, m5(30, 50)], [h + 1, 10]]; return { q: `Pilih semua aktiviti antara ${wkt(h, 0)} pagi dengan ${wkt(h + 1, 0)} pagi.`, g: jad(['Waktu', 'Aktiviti'], N.map((x, i) => [`${wkt(...T[i])} pagi`, x])), betul: [N[1], N[2]], silap: [N[0], N[3]], t: `Cari waktu yang jamnya ${h}.` }; }
] },
/* 4. Hari, Jam dan Minit */
{ m: [
  () => { const [n, m] = ambil([['1 jam', 60], ['Setengah jam', 30], ['Suku jam', 15]]); return { q: `${n} = ? minit`, f: '{0} minit', a: m }; },
  () => ({ q: '1 hari = ? jam', f: '{0} jam', a: 24, w: '12 jam + 12 jam = 24 jam' }),
  () => { const h = R(1, 11), m = m5(0); return { q: `1 jam selepas ${wkt(h, m)} ialah pukul berapa?`, g: jam(h, m), a: wkt(h + 1, m), p: px(wkt(h + 1, m), [wkt(h, m), wkt(h, (m + 5) % 60), wkt((h + 1) % 12 + 1, m)]), w: `${h} + 1 = ${h + 1}`, t: 'Jam tambah 1. Minit sama.' }; },
  () => { const [a, b] = ambil([['1 hari = 24', 'jam'], ['1 jam = 60', 'minit'], ['Suku jam = 15', 'minit'], ['Setengah hari = 12', 'jam']]); return { q: `${a} ____`, tetap: ['minit', 'jam', 'hari'], a: b }; },
  () => ({ q: 'Padankan yang sama.', pasang: ambil([['1 jam', '60 minit'], ['1 hari', '24 jam'], ['suku jam', '15 minit'], ['setengah jam', '30 minit'], ['setengah hari', '12 jam']], 4) }),
  () => { const h = R(1, 11); return { q: `Jarum minit bergerak 1 pusingan dari ${wkt(h, 0)}. Pukul berapa sekarang?`, g: jam(h, 0), f: JM, a: [h + 1, '00'], w: '1 pusingan = 60 minit = 1 jam' }; }
], s: [
  () => { const k = R(2, 4); return { q: `${k} jam = ? minit`, f: '{0} minit', a: 60 * k, w: `${Array(k).fill(60).join(' + ')} = ${60 * k}`, t: 'Tambah 60 setiap jam.' }; },
  () => { const k = R(2, 3); return { q: `${k} hari = ? jam`, f: '{0} jam', a: 24 * k, w: `${Array(k).fill(24).join(' + ')} = ${24 * k}`, t: 'Tambah 24 setiap hari.' }; },
  () => { const n = ambil(NM), x = ambil(['tidur', 'berada di sekolah']), j = x === 'tidur' ? R(8, 10) : R(5, 7); return { q: `${n} ${x} selama ${j} jam. Berapa jam lagi dalam sehari?`, f: '{0} jam', a: 24 - j, w: `24 − ${j} = ${24 - j}`, t: '1 hari ada 24 jam.' }; },
  () => { const m = m5(5, 50); return { q: `Jarum minit sudah bergerak ${m} minit. Berapa minit lagi untuk cukup 1 jam?`, g: jam(12, m, 320, { lor: [0, m] }).replace(/aria-label="[^"]*"/, `aria-label="hijau 0 hingga ${m} minit"`), f: '{0} minit', a: 60 - m, w: `60 − ${m} = ${60 - m}`, t: '1 jam = 60 minit.' }; },
  () => ({ q: 'Pilih semua ayat yang betul.', betul: ambil(['1 jam = 60 minit', '1 hari = 24 jam', 'setengah jam = 30 minit', 'suku jam = 15 minit', '2 suku jam = 30 minit'], 2), silap: ambil(['1 jam = 100 minit', '1 hari = 12 jam', 'setengah jam = 50 minit', 'suku jam = 25 minit'], 2) })
], k: [
  () => { const [a, b] = ambil(NM, 2), m = m5(30, 55), x = ambil(['membaca', 'berenang', 'berbasikal']); return { q: `${a} ${x} 1 jam. ${b} ${x} ${m} minit. Berapa minit lebih lama ${a} ${x}?`, f: '{0} minit', a: 60 - m, w: ['1 jam = 60 minit', `60 − ${m} = ${60 - m}`], t: 'Tukar 1 jam kepada minit.' }; },
  () => { const N = ambil(NM, 3), T = kocok([['1 jam', 60], ['setengah jam', 30], [`${ambil([40, 45, 50])} minit`, 45]]), X = N.map((n, i) => [n, ...T[i]]); return { q: `Masa bermain: ${X.map(x => `${x[0]} ${x[1]}`).join(', ')}. Susun daripada paling singkat.`, susun: [...X].sort((a, b) => a[2] - b[2]).map(x => x[0]), t: 'Tukar semuanya kepada minit.' }; },
  () => { const m = m5(10, 30); return { q: `Tayangan kartun mengambil masa 1 jam ${m} minit. Berapa minit semuanya?`, f: '{0} minit', a: 60 + m, w: ['1 jam = 60 minit', `60 + ${m} = ${60 + m}`], t: 'Tukar 1 jam dahulu.' }; }
] },
/* 5. Selesaikan Masalah */
{ m: [
  () => { const [h, w] = mulaJ(), m = m5(10, 50); return { q: `${ambil(ACR)} bermula pukul ${wkt(h, 0)} ${w}. Tamat selepas ${m} minit. Pukul berapa tamat?`, g: jam(h, 0), f: JM, a: [h, M2(m)], w: `${wkt(h, 0)} tambah ${m} minit = ${wkt(h, m)}`.replace('=', 'ialah'), t: 'Bilang lima-lima dari 12.' }; },
  () => { const [h, w] = mulaJ(), m = m5(0, 45), a = wkt(h + 1, m); return { q: `${ambil(ACR)} bermula pukul ${wkt(h, m)} ${w}, selama 1 jam. Pukul berapa tamat?`, g: jam(h, m), a, p: px(a, [wkt(h + 1, m === 0 ? 30 : 0), wkt(h, m), wkt(h, m + 10), wkt(h + 2, m)]), w: '1 jam ialah 1 pusingan lengkap', t: 'Jam tambah 1.' }; },
  () => { const [h] = mulaJ(), k = R(1, 11); return { q: `${ambil(NM)} tiba selepas pukul ${kataTeks(h)}. Jarum minit di angka ${k}. Pukul berapa dia tiba?`, f: JM, a: [h, M2(k * 5)], w: `${k} × 5 = ${k * 5} minit`, t: 'Bilang minit lima-lima.' }; },
  () => { const [h, w] = mulaJ(), m = m5(5, 55), n = ambil(NM); return { q: `Jam di rumah ${n} menunjukkan waktu ${w}. Pukul berapa?`, g: jam(h, m), a: `${wkt(h, m)} ${w}`, p: pjam(h, m, 2).map(x => `${x} ${w}`), w: sebutJ(h, m) }; }
], s: [
  () => { const [h, w] = mulaJ(), a = m5(5, 25), d = m5(10, 55 - a); return { q: `${ambil(ACR)} bermula pukul ${wkt(h, a)} ${w}, selama ${d} minit. Pukul berapa tamat?`, g: jam(h, a), f: JM, a: [h, M2(a + d)], w: [`${a} + ${d} = ${a + d} minit`, `Tamat pukul ${wkt(h, a + d)} ${w}`], t: 'Tambah minit.' }; },
  () => { const [h] = mulaJ(), a = m5(0, 25), b = m5(a + 10, 55), z = 184; return { q: 'Berapa minit dari mula hingga tamat?', lebar: true, g: [[a, 'Mula'], [b, 'Tamat']].map(([m, t]) => `<div style="display:flex;align-items:center;gap:14px;padding:0 24px;font-size:32px;font-weight:900">${t}${muka(h, m, { z, k: '#3C9FE0' })}</div>`).join(''), f: '{0} minit', a: b - a, w: [`Mula ${wkt(h, a)}. Tamat ${wkt(h, b)}.`, `${b} − ${a} = ${b - a}`], t: 'Bilang lima-lima.' }; },
  () => { const [h, w] = mulaJ(), a = m5(5, 30), d = m5(5, 25); return { q: `${ambil(NM)} sampai pukul ${wkt(h, a)} ${w}. Bas tiba ${d} minit kemudian. Pukul berapa bas tiba?`, a: wkt(h, a + d), p: px(wkt(h, a + d), [wkt(h, d), wkt(h + 1, a), wkt(h, Math.min(55, a + d + 5)), wkt(h, a + d - 5)]), w: `${a} + ${d} = ${a + d} minit` }; },
  () => { const [h, w] = mulaJ(), X = ambil(NM, 4), M = ambil([0, 5, 10, 15, 20, 25, 30, 35, 40, 45], 4), P = X.map((x, i) => [x, M[i]]); return { q: 'Siapa tiba dahulu? Susun nama.', g: jad(['Nama', 'Tiba'], P.map(([x, m]) => [x, `${wkt(h, m)} ${w}`])), susun: [...P].sort((a, b) => a[1] - b[1]).map(p => p[0]), t: 'Jam sama. Banding minit.' }; }
], k: [
  () => { const [h, w] = mulaJ(), a = m5(35, 50), d = m5(60 - a + 5, 40), [x, y] = tambahM(h, a, d); return { q: `${ambil(NM)} mula melukis pukul ${wkt(h, a)} ${w}. Dia melukis selama ${d} minit. Pukul berapa dia berhenti?`, g: jam(h, a), f: JM, a: [x, M2(y)], w: [`${60 - a} minit untuk sampai ${wkt(h + 1, 0)}`, `${d} − ${60 - a} = ${d - 60 + a} minit lagi: ${wkt(x, y)}`], t: 'Kira sampai jam penuh dahulu.' }; },
  () => { const [h, w] = mulaJ(), d = m5(10, 25), b = m5(d + 5, 50); return { q: `Perjalanan ke perpustakaan ${d} minit. ${ambil(NM)} tiba pukul ${wkt(h, b)} ${w}. Pukul berapa dia bertolak?`, f: JM, a: [h, M2(b - d)], w: [`${b} − ${d} = ${b - d} minit`, `Bertolak pukul ${wkt(h, b - d)} ${w}`], t: 'Undur semula.' }; },
  () => { const [h] = mulaJ(), a = m5(0, 15), b = m5(a + 15, 45), d = b - a, [n, p] = ambil(NM, 2), u = R(0, 1), s = u ? d + 5 : d - 5; return { q: `${n} membaca dari ${wkt(h, a)} hingga ${wkt(h, b)}. ${p} membaca ${s} minit. Siapa membaca lebih lama?`, tetap: [n, p], a: u ? p : n, w: [`${n}: ${b} − ${a} = ${d} minit`, `${p}: ${s} minit`], t: `Cari masa ${n} dahulu.` }; }
] }
  ];
});
