'use strict';
/* Tahun 1 · Bab 5: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Masa dalam jam sahaja; kalendar 2027 dikira oleh kod. */
latihan(({ R, ambil, px, kocok }) => {
  const NAMA = ['Aina', 'Lim', 'Ravi', 'Sara', 'Amir', 'Devi', 'Mei', 'Hadi'], J = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const w12 = h => (h + 23) % 12 + 1, tgh = s => s.replace('<svg ', '<svg style="margin:auto" ');
  const pJam = (h, x = []) => px(h, [...x, ...kocok([w12(h + 1), w12(h - 1), w12(h + 2), 12, w12(h + 6)])]);
  // jam dengan tambahan: sorok = nombor yang disorok, tanya = nombor diganti '?'
  const jamS = (o, sorok, tanya = sorok) => jam(10, 330, { l: 'Muka jam', ...o, nb: n => !sorok.includes(n) }).replace('</svg>', tanya.map(n => { const a = n * Math.PI / 6, x = 140 + 90 * Math.sin(a), y = 140 - 90 * Math.cos(a); return `<circle cx="${x}" cy="${y}" r="21" fill="${KN}" stroke="${DK}" stroke-width="3" stroke-dasharray="6 5"/>${teks(x, y + 11, '?', 32)}`; }).join('') + '</svg>');
  const TJ = { jj: 0, jm: 0 };
  // aktiviti: [jam, waktu, nama, gambar, susunan dalam sehari]
  const AK = [[6, 'pagi', 'bangun tidur', 'bangun', 6], [7, 'pagi', 'pergi ke sekolah', 'kumpul', 7], [1, 'tengah hari', 'makan tengah hari', 'makan', 13], [5, 'petang', 'bermain basikal', 'basikal', 17], [8, 'malam', 'menonton televisyen', 'tv', 20], [9, 'malam', 'bermain catur', 'catur', 21], [10, 'malam', 'tidur', 'tidur', 22]];
  const WKT = LG.map(x => x[0]), ms = a => `${a[0]} ${a[1]}`;
  const kad = (a, w = 150) => `<span style="display:grid;justify-items:center;gap:6px">${tgh(gb(a[3], w))}<span>${a[2]}</span></span>`;
  const jadual = (A, sorok = -1) => `<div style="display:grid;grid-template-columns:auto auto;gap:5px;font-weight:900;font-size:25px;line-height:1.2">${[['Masa', 'Aktiviti'], ...A.map((a, i) => [ms(a), i === sorok ? '?' : a[2]])].map(([x, y], i) => `<span style="background:${i ? '#EEF3FA' : KN};border-radius:10px;padding:9px 16px">${x}</span><span style="background:${i ? '#EEF3FA' : KN};border-radius:10px;padding:9px 16px">${y}</span>`).join('')}</div>`;
  const pilihAk = n => ambil(AK, n).sort((a, b) => a[4] - b[4]);
  // kalendar satu bulan 2027, baris ialah hari seperti dalam nota. b = 0 hingga 11
  const TH = 2027, mula = b => new Date(TH, b, 1).getDay(), bil = b => new Date(TH, b + 1, 0).getDate(), hari = (b, t) => HARI[(mula(b) + t - 1) % 7];
  const kalB = (b, tanda = []) => { const n = Math.ceil((mula(b) + bil(b)) / 7), L = 356 / n; return `<svg class="gb" width="486" height="330" viewBox="0 0 486 330" role="img" aria-label="Kalendar ${BLN[b]} ${TH}"><rect width="486" height="46" rx="12" fill="#2F5FB8"/>${teks(20, 34, BLN[b], 32, '#fff', 'start')}${teks(466, 34, TH, 32, '#fff', 'end')}${HARI.map((h, r) => { const y = 50 + r * 40, w = r ? DK : '#D62839'; return `${teks(6, y + 29, h, 26, w, 'start')}${J(0, n - 1).map(c => { const t = c * 7 + r - mula(b) + 1; return t > 0 && t <= bil(b) ? `<rect x="${122 + c * L}" y="${y + 1}" width="${L - 3}" height="37" rx="7" fill="${tanda.includes(t) ? KN : '#F3F6FB'}"/>${teks(122 + c * L + L / 2 - 2, y + 29, t, 27, w)}` : ''; }).join('')}`; }).join('')}</svg>`; };
  const bul = () => R(0, 11), selepas = (X, i, l) => X[(i + l + X.length) % X.length];

  return [
/* 1. Kenal Jam */
{ m: [
  () => { const i = R(0, 2), P = ['jarum jam', 'jarum minit', 'jarum saat']; return { q: 'Ini jarum apa?', g: jam(ambil([1, 2, 4, 5, 7, 8, 10, 11]), 330, { ...[{ jm: 0 }, { jj: 0 }, { ...TJ, saat: ambil([60, 120, 240, 300]) }][i], l: 'Jam dengan satu jarum' }), tetap: P, a: P[i], t: ['Pendek dan merah.', 'Panjang dan biru.', 'Nipis.'][i] }; },
  () => { const n = R(1, 12); return { q: 'Nombor apa yang hilang?', g: jamS(TJ, [n]), a: n, t: 'Baca nombor sebelumnya.' }; },
  () => { const i = R(0, 1); return { q: `Jarum <b>${i ? 'panjang' : 'pendek'}</b> ini jarum apa?`, g: jam(ambil([2, 4, 8, 10]), 330, { ...(i ? { jj: 0 } : { jm: 0 }), l: 'Jam dengan satu jarum' }), tetap: ['jarum jam', 'jarum minit'], a: i ? 'jarum minit' : 'jarum jam' }; },
  () => { const n = R(1, 12); return { q: `Pada jam, apa <b>selepas ${n}</b>?`, a: w12(n + 1), p: px(w12(n + 1), [...(n === 12 ? [13] : []), w12(n - 1), w12(n + 2), w12(n + 3)]), t: n === 12 ? 'Selepas 12, mula semula.' : 'Ikut arah jam.' }; }
], s: [
  () => ({ q: 'Padankan.', pasang: [['jarum jam', 'pendek'], ['jarum minit', 'panjang'], ['jarum saat', 'nipis dan laju']] }),
  () => { const n = R(1, 12); return { q: `Jarum saat di ${n}. Kemudian ke nombor mana dahulu?`, g: jam(10, 330, { ...TJ, saat: n * 30, l: `Jarum saat di ${n}` }), tetap: kocok([w12(n + 1), w12(n - 1)]), a: w12(n + 1), w: `Ikut arah jam: ${n}, ${w12(n + 1)}, ${w12(n + 2)}`, t: 'Jarum pusing ke kanan dari 12.' }; },
  () => { const [a, b] = ambil([[1, 5], [2, 8], [3, 10], [4, 11], [7, 12], [6, 9], [5, 10], [2, 11]]); return { q: 'Isi dua nombor yang hilang. Tulis yang kecil dahulu.', g: jamS(TJ, [a, b]), f: '{0} dan {1}', a: [a, b], w: `${a} dan ${b}`, t: 'Baca dari 1 hingga 12.' }; },
  () => { const n = R(7, 10); return { q: `Susun nombor ikut arah jam. Mula dari ${n}.`, susun: J(0, 4).map(i => w12(n + i)), t: 'Selepas 12 ialah 1.' }; }
], k: [
  () => { const n = ambil([1, 2, 4, 5, 7, 8, 10, 11]); return { q: 'Nombor apa di tempat kuning?', g: jamS(TJ, J(1, 12).filter(x => x % 3), [n]), a: n, w: `Bilang dari ${n - n % 3 || 12}: ${J(n - n % 3, n).map(x => x || 12).join(', ')}`, t: 'Bilang dari nombor yang ada.' }; },
  () => { const a = ambil([1, 2, 4, 5, 7, 8]), b = a + 1, s = jam(10, 330, { ...TJ, l: 'Muka jam' }).replace(`>${a}</text>`, '>@</text>').replace(`>${b}</text>`, `>${a}</text>`).replace('>@</text>', `>${b}</text>`), P = [[a, b], [b + 1, b + 2], [w12(a - 2), w12(a - 1)]].map(p => p.sort((m, n) => m - n).join(' dan ')); return { q: 'Dua nombor bertukar tempat. Yang mana?', g: s, a: P[0], p: P.slice(1), w: `Patut: ${w12(a - 1)}, ${a}, ${b}, ${b + 1}`, t: 'Baca dari 12 ikut arah jam.' }; },
  () => { const n = R(1, 12); return { q: `Jarum saat di ${n}. Ia pusing satu pusingan penuh. Sekarang di nombor berapa?`, g: jam(10, 330, { ...TJ, saat: n * 30, l: `Jarum saat di ${n}` }), a: n, w: `Satu pusingan: balik ke ${n}`, t: 'Ikut dengan jari hingga cukup satu pusingan.' }; }
] },
/* 2. Masa dalam Jam */
{ m: [
  () => { const h = R(1, 12); return { q: 'Pukul berapa?', g: jam(h, 330), f: 'Pukul {0}', a: h, t: 'Lihat jarum pendek.' }; },
  () => { const h = R(1, 12); return { q: 'Pukul berapa?', g: jam(h, 330), a: pkt(h), p: pJam(h, [12]).map(pkt), t: 'Lihat jarum pendek.' }; },
  () => { const h = R(1, 12), P = pJam(h, [w12(h + 6)]).slice(0, 2); return { q: `Mana <b>pukul ${h}</b>?`, a: tgh(jam(h, 200)), p: P.map(x => tgh(jam(x, 200))), t: 'Cari jarum pendek.' }; },
  () => { const h = R(1, 12); return { q: `Selepas pukul ${h} ialah pukul berapa?`, g: jam(h, 330), a: pk(w12(h + 1)), p: px(w12(h + 1), [w12(h - 1), h, w12(h + 2)]).map(pk), t: 'Gerak satu nombor ke depan.' }; }
], s: [
  () => { const h = R(1, 12); return { q: `Sebelum pukul ${h} ialah pukul berapa?`, g: jam(h, 330), f: 'Pukul {0}', a: w12(h - 1), w: `${w12(h - 1)}, kemudian ${h}`, t: 'Gerak satu nombor ke belakang.' }; },
  () => ({ q: 'Padankan.', pasang: ambil(J(1, 12), 3).map(h => [tgh(jam(h, 118)), pkt(h)]), t: 'Lihat jarum pendek.' }),
  () => { const h = R(1, 11); return { q: `Jarum minit di 12. Jarum jam di ${h}. Pukul berapa?`, f: 'Pukul {0}', a: h, w: `Jarum jam di ${h}: pukul ${h}`, t: 'Baca nombor pada jarum jam.' }; },
  () => { const h = R(1, 12); return { q: `Mahu tunjuk <b>${pkt(h).toLowerCase()}</b>. Jarum jam di nombor berapa?`, g: jam(h, 330, { jj: 0, l: 'Jam tanpa jarum jam' }), a: h, w: `Jarum minit di 12, jarum jam di ${h}`, t: 'Jarum pendek tunjuk jam.' }; },
  () => { const h = R(1, 9); return { q: 'Susun masa: awal ke lewat.', susun: J(0, 3).map(i => pk(h + i)), t: 'Pukul mana dahulu?' }; }
], k: [
  () => { const h = R(1, 11), n = ambil(NAMA); return { q: `${n} kata ini pukul 12. Itu salah. Pukul berapa?`, g: jam(h, 330), f: 'Pukul {0}', a: h, w: [`Jarum panjang di 12: jarum minit`, `Jarum pendek di ${h}: pukul ${h}`], t: 'Baca jarum pendek.' }; },
  () => { const h = R(1, 12), n = R(2, 3); return { q: `Sekarang jam menunjukkan masa ini. ${n} jam lagi, pukul berapa?`, g: jam(h, 330), f: 'Pukul {0}', a: w12(h + n), w: J(0, n).map(i => pk(w12(h + i))).join(', '), t: `Gerak ${n} nombor ke depan.` }; },
  () => { const h = R(1, 8), n = R(2, 4), k = ambil(['Kelas', 'Latihan', 'Lawatan']); return { q: `${k} mula pukul ${h}. Tamat pukul ${h + n}. Berapa jam?`, g: `${jam(h, 230)}${jam(h + n, 230)}`, f: '{0} jam', a: n, w: `Dari ${h}: ${J(1, n).map(i => h + i).join(', ')}. ${n} jam`, t: `Bilang lompatan dari ${h} ke ${h + n}.` }; }
] },
/* 3. Masa dalam Sehari */
{ m: [
  () => { const i = R(0, 3); return { q: 'Lihat langit. Ini waktu apa?', g: gbl(i, 380), tetap: WKT, a: WKT[i], t: 'Di mana matahari?' }; },
  () => { const a = ambil([AK[0], AK[2], AK[6], [8, 'pagi', 'sarapan', 'sarapan']]); return { q: `Bila kita ${a[2]}?`, g: gb(a[3], 380), a: a[1], p: ambil(WKT.filter(w => w !== a[1]), 2), t: 'Lihat gambar.' }; },
  () => { const a = ambil(AK), W = a[1] === 'pagi' ? ['malam'] : ['pagi']; return { q: `${besarH(a[2])}. Pukul berapa?`, g: `<div style="display:flex;gap:16px;align-items:center">${gb(a[3], 236)}${jam(a[0], 206)}</div>`, tetap: kocok([ms(a), `${a[0]} ${W[0]}`]), a: ms(a), t: 'Lihat gambar dan jam.' }; },
  () => { const i = R(0, 2); return { q: `Apa selepas <b>${WKT[i]}</b>?`, a: WKT[i + 1], p: WKT.filter((_, k) => k !== i + 1 && k !== i), t: 'Pagi, tengah hari, petang, malam.' }; }
], s: [
  () => { const X = ambil([AK[0], AK[2], AK[3], AK[6]], 3); return { q: 'Padankan aktiviti dengan masa.', pasang: X.map(a => [`<span style="display:flex;gap:14px;align-items:center">${gb(a[3], 96)}${a[2]}</span>`, ms(a)]), t: 'Lihat gambar.' }; },
  () => { const X = pilihAk(3); return { q: 'Susun aktiviti: pagi ke malam.', lebar: true, g: `<div style="display:flex;gap:40px">${kocok(X).map(a => `<div style="display:grid;justify-items:center;gap:4px;font-weight:900;font-size:27px">${gb(a[3], 150)}${ms(a)}</div>`).join('')}</div>`, susun: X.map(a => a[2]), t: 'Mana paling awal?' }; },
  () => { const X = pilihAk(4), a = ambil(X); return { q: `Bila ${ambil(NAMA)} ${a[2]}?`, g: jadual(X), a: ms(a), p: X.filter(x => x !== a).map(ms).slice(0, 3), w: `${besarH(a[2])}: ${ms(a)}`, t: 'Cari aktiviti itu dalam jadual.' }; },
  () => { const M = AK.filter(a => a[1] === 'malam'), P = AK.filter(a => a[1] !== 'malam'); return { q: 'Pilih semua waktu <b>malam</b>.', betul: ambil(M, 2).map(ms), silap: ambil([...P.map(ms), '9 pagi', '10 pagi'], 3) }; },
  () => ({ q: 'Susun waktu dalam sehari.', susun: [...WKT], t: 'Mula dengan pagi.' })
], k: [
  () => { const X = pilihAk(4), i = R(0, 2), s = R(0, 1), a = X[s ? i : i + 1], b = X[s ? i + 1 : i]; return { q: `Apa aktiviti ${s ? 'selepas' : 'sebelum'} <b>${a[2]}</b>?`, g: jadual(X), a: b[2], p: X.filter(x => x !== a && x !== b).map(x => x[2]), w: s ? `${ms(a)}, kemudian ${ms(b)}` : `${ms(b)}, kemudian ${ms(a)}`, t: `Lihat baris ${s ? 'di bawahnya' : 'di atasnya'}.` }; },
  () => { const h = R(7, 8), [n, w] = ambil([['Matahari baru naik', 'pagi'], ['Langit gelap. Ada bulan', 'malam']]); return { q: `${n}. Jam menunjukkan masa ini. Pukul berapa?`, g: jam(h, 330), tetap: [`${h} pagi`, `${h} malam`], a: `${h} ${w}`, w: `${n}: waktu ${w}`, t: 'Bayangkan langit.' }; },
  () => { const S = ambil([['tidur', '10 malam'], ['makan tengah hari', '1 tengah hari'], ['bangun tidur', '6 pagi'], ['bermain di padang', '5 petang'], ['pergi ke sekolah', '7 pagi']], 3), x = { '10 malam': '10 pagi', '1 tengah hari': '1 pagi', '6 pagi': '6 malam', '5 petang': '5 pagi', '7 pagi': '7 malam' }[S[0][1]].replace('6 malam', '9 malam'); return { q: `Jadual ini ada satu masa yang salah. Aktiviti mana?`, g: `<div style="display:grid;gap:8px;font-weight:900;font-size:27px">${kocok([[S[0][0], x], S[1], S[2]]).map(([a, t]) => `<span style="background:#EEF3FA;border-radius:12px;padding:12px 20px;display:flex;justify-content:space-between;gap:26px"><span>${a}</span><span>${t}</span></span>`).join('')}</div>`, a: S[0][0], p: [S[1][0], S[2][0]], w: `Patut ${S[0][1]}`, t: 'Semak pagi, petang atau malam.' }; }
] },
/* 4. Kenal Kalendar */
{ m: [
  () => { const i = R(0, 6), a = selepas(HARI, i, 1); return { q: `Selepas hari <b>${HARI[i]}</b>, hari apa?`, a, p: [selepas(HARI, i, -1), selepas(HARI, i, 2), selepas(HARI, i, 3)], t: 'Sebut hari ikut urutan.' }; },
  () => { const i = R(0, 10); return { q: `Selepas bulan <b>${BLN[i]}</b>, bulan apa?`, a: BLN[i + 1], p: px(BLN[i + 1], [selepas(BLN, i, -1), selepas(BLN, i, 2), selepas(BLN, i, 3)]), t: 'Sebut bulan ikut urutan.' }; },
  () => { const b = bul(); return { q: 'Ini kalendar bulan apa?', g: kalB(b), a: BLN[b], p: ambil(BLN.filter((_, i) => i !== b), 2), t: 'Baca di atas kalendar.' }; },
  () => { const s = R(0, 1); return { q: s ? 'Seminggu ada berapa hari?' : 'Setahun ada berapa bulan?', f: s ? '{0} hari' : '{0} bulan', a: s ? 7 : 12, t: s ? 'Sebut dari Ahad hingga Sabtu.' : 'Sebut dari Januari hingga Disember.' }; },
  () => { const b = bul(), t = R(1, bil(b)); return { q: `<b>${t} ${BLN[b]}</b> ialah hari apa?`, g: kalB(b, [t]), a: hari(b, t), p: ambil(HARI.filter(h => h !== hari(b, t)), 3), t: 'Cari tarikh kuning. Lihat ke kiri.' }; }
], s: [
  () => { const i = R(0, 3); return { q: 'Susun hari ikut urutan.', susun: HARI.slice(i, i + 4), t: 'Ahad, Isnin, Selasa...' }; },
  () => { const i = R(0, 8); return { q: 'Susun bulan ikut urutan.', susun: BLN.slice(i, i + 4), t: 'Mula dari Januari.' }; },
  () => { const b = bul(); return { q: `Bulan ${BLN[b]} ada berapa hari?`, g: kalB(b), f: '{0} hari', a: bil(b), w: `Tarikh akhir: ${bil(b)} ${BLN[b]}`, t: 'Cari nombor paling besar.' }; },
  () => { const b = bul(), r = R(0, 6), T = J(1, bil(b)).filter(t => hari(b, t) === HARI[r]); return { q: `Ada berapa hari <b>${HARI[r]}</b> dalam bulan ini?`, g: kalB(b), a: T.length, w: `${HARI[r]}: ${T.join(', ')}`, t: `Bilang dalam baris ${HARI[r]}.` }; },
  () => { const b = bul(); return { q: `Hari pertama bulan ${BLN[b]} ialah hari apa?`, g: kalB(b), a: hari(b, 1), p: ambil(HARI.filter(h => h !== hari(b, 1)), 3), w: `1 ${BLN[b]} ialah hari ${hari(b, 1)}`, t: 'Cari nombor 1.' }; }
], k: [
  () => { const b = bul(), t = R(1, bil(b) - 7); return { q: `Hari ini ${t} ${BLN[b]}. Seminggu lagi hari jadi ${ambil(NAMA)}. Berapa tarikhnya?`, g: kalB(b, [t]), f: `{0} ${BLN[b]}`, a: t + 7, w: [`Seminggu ada 7 hari`, `${t} + 7 = ${t + 7}`], t: 'Gerak satu petak ke kanan.' }; },
  () => { const i = R(0, 6), h = HARI[i]; return { q: `Hari ini hari ${h}. Semalam hari apa? Esok hari apa?`, a: `Semalam ${selepas(HARI, i, -1)}, esok ${selepas(HARI, i, 1)}`, p: [`Semalam ${selepas(HARI, i, 1)}, esok ${selepas(HARI, i, -1)}`, `Semalam ${selepas(HARI, i, -2)}, esok ${selepas(HARI, i, 2)}`], w: `${selepas(HARI, i, -1)}, ${h}, ${selepas(HARI, i, 1)}`, t: 'Semalam ialah sebelum hari ini.' }; },
  () => { const b = bul(), r = R(0, 6), T = J(1, bil(b)).filter(t => hari(b, t) === HARI[r]), k = R(1, 2); return { q: `Kelab bertemu pada hari ${HARI[r]} yang <b>${['pertama', 'kedua', 'ketiga'][k]}</b>. Berapa tarikhnya?`, g: kalB(b), f: `{0} ${BLN[b]}`, a: T[k], w: `${HARI[r]}: ${T.slice(0, k + 1).join(', ')}`, t: `Bilang dalam baris ${HARI[r]}.` }; }
] }
  ];
});
