'use strict';
/* Tahun 1 · Bab 4: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Bilangan sisi, bucu dan bentuk dikira daripada data. */
latihan(({ R, ambil, kocok }) => {
  const NAMA = ['Aina', 'Lim', 'Ravi', 'Sara', 'Amir', 'Devi', 'Mei', 'Hadi'], WR = ['biru', 'merah', 'kuning', 'hijau', 'ungu', 'jingga'], P3 = ['tiga', 'siku', 'condong'];
  const J = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), w1 = () => W[ambil(WR)], rp = k => k === 'tiga' ? ambil(P3) : k;
  const tgh2 = s => s.replace('<svg ', '<svg style="margin:auto" '), b2 = (...a) => tgh2(bt(...a));
  // isi SVG bentuk tanpa pembungkus, untuk disusun dalam satu gambar
  const dlm = s => s.replace(/^<svg[^>]*>|<\/svg>$/g, '');
  const lain = k => KN.filter(x => x !== k);
  // papan bentuk rawak. I: [jenis, warna, saiz (0 kecil, 1 besar), putar]
  const papanB = (I, l = 4, z = 104) => `<div style="display:grid;grid-template-columns:repeat(${l},${z}px);gap:10px;place-items:center">${I.map(([k, w, s, r]) => b2(k, s === 0 ? z * .5 : s === 1 ? z * .98 : z * .88, w ? W[w] || w : w1(), r || 0)).join('')}</div>`;
  // pola: U unit, n bilangan, kos = petak kosong, no = tulis nombor, tukar = {tempat: bentuk salah}
  const pita = (U, n, { kos = [], no = 0, tukar = {}, z = 92 } = {}) => `<svg class="gb" width="${n * (z + 12) + 8}" height="${z + (no ? 54 : 12)}" viewBox="0 0 ${n * (z + 12) + 8} ${z + (no ? 54 : 12)}" role="img" aria-label="Susunan ${n} bentuk">${J(0, n - 1).map(i => { const [k, w, r = 0] = tukar[i] || U[i % U.length], x = 10 + i * (z + 12); return (kos.includes(i) ? `<rect x="${x}" y="6" width="${z}" height="${z}" rx="16" fill="#FFF3B0" stroke="${DK}" stroke-width="4" stroke-dasharray="10 8"/>${teks(x + z / 2, z / 2 + 24, '?', 50)}` : `<g transform="translate(${x},6) scale(${z / 100})">${dlm(bt(k, 100, w, r))}</g>`) + (no ? teks(x + z / 2, z + 44, i + 1, 32) : ''); }).join('')}</svg>`;
  const unit = n => { const k = ambil(KN, n), w = ambil(WR, n); return k.map((x, i) => [x, W[w[i]]]); };
  const pu = ([k, w, r]) => b2(k, 104, w, r || 0);
  // objek: [nama, jenis]
  const O = { tingkap: ['tingkap', 'sama'], jubin: ['jubin', 'sama'], papan: ['papan tanda', 'tepat'], pintu: ['pintu', 'tepat'], surat: ['sampul surat', 'tepat'], tanda: ['tanda jalan', 'tiga'], panji: ['bendera', 'tiga'], lampu: ['lampu', 'bulat'], jam: ['jam', 'bulat'], pinggan: ['pinggan', 'bulat'] }, OK = Object.keys(O), oj = k => OK.filter(o => O[o][1] === k);
  const gbO = (o, s = 1) => tgh2(gb(140, 140, OB[o], s, O[o][0]));
  const RIDD = { sama: '4 sisi sama panjang', tiga: '3 sisi dan 3 bucu', bulat: '1 sisi melengkung' };
  // gambar gabungan sendiri: [lebar, tinggi, bentuk]
  const GK = {
    rumah: () => [200, 214, [T([[100, 8], [20, 88], [180, 88]], w1()), S(40, 88, 120, w1())]],
    aiskrim: () => [160, 220, [T([[30, 84], [130, 84], [80, 212]], '#E8B06A'), C(80, 58, 50, w1())]],
    lori: () => [300, 180, [R0(10, 30, 180, 100, w1()), S(200, 60, 70, w1()), C(70, 142, 28, W.biru), C(220, 142, 28, W.biru)]],
    pokok: () => [180, 230, [R0(74, 130, 34, 92, '#A8703A'), T([[90, 8], [14, 136], [166, 136]], W.hijau)]],
    bunga: () => [180, 230, [R0(82, 110, 16, 112, W.hijau), C(90, 66, 58, W[ambil(['merah', 'kuning', 'pink', 'ungu'])])]]
  };
  const R0 = (x, y, a, b, w) => ({ k: 'tepat', x, y, w: a, h: b, c: w });
  const gk = (n, z = 1.4) => { const [w, h, b] = GK[n](); return { g: gb(w, h, b.map(x => lukB(x)).join(''), z, n), k: [...new Set(b.map(x => x.k))], b }; };
  const GZ = { robot: 1, rumah: .88, gerabak: 1.1, roket: .92, ikan: 1.08, istana: .94 }, gz = n => lukG(n, GZ[n]);
  const kG = KN.flatMap(k => Object.keys(GB).map(n => [n, k, kiraG(n, k)])).filter(x => x[2] > 0 && x[2] < 6);
  // cantuman: [gambar bahagian, hasil, ayat]
  const gc = (w, h, b, z = 1.5) => gb(w, h, b.map(x => lukB(x)).join(''), z, 'cantuman');
  const CT = [
    () => { const c = ambil(WR, 2).map(x => W[x]); return [gc(300, 160, [S(20, 20, 120, c[0]), S(160, 20, 120, c[1])]), 'tepat', '2 segi empat sama', ['sama', 'tiga']]; },
    () => { const c = ambil(WR, 2).map(x => W[x]); return [gc(300, 160, [T([[20, 20], [140, 140], [20, 140]], c[0]), T([[160, 20], [280, 20], [280, 140]], c[1])]), 'sama', '2 segi tiga ini', ['tepat', 'bulat']]; },
    () => { const c = ambil(WR, 4).map(x => W[x]); return [gc(300, 280, [S(30, 10, 110, c[0]), S(160, 10, 110, c[1]), S(30, 150, 110, c[2]), S(160, 150, 110, c[3])], 1.1), 'sama', '4 segi empat sama', ['tiga', 'bulat']]; }
  ];

  return [
/* 1. Kenal Bentuk */
{ m: [
  () => { const k = ambil(KN); return { q: 'Apakah bentuk ini?', g: b2(rp(k), 270, w1()), a: NM[k], p: lain(k).map(x => NM[x]), t: 'Kira sisinya.' }; },
  () => { const k = ambil(KN); return { q: `Mana <b>${NM[k]}</b>?`, tetap: KN.map(x => b2(x, 130)), a: b2(k, 130), t: 'Lihat sisi dan bucunya.' }; },
  () => { const k = ambil(['sama', 'tepat', ...P3]); return { q: 'Ada berapa <b>sisi</b>?', g: b2(k, 280, w1()), a: V[k].length, t: 'Kira setiap garis tepi.' }; },
  () => { const k = ambil(['sama', 'tepat', ...P3]); return { q: 'Ada berapa <b>bucu</b>?', g: b2(k, 280, w1()), a: V[k].length, t: 'Bucu di hujung sisi.' }; },
  () => { const k = ambil(['bulat', ambil(['sama', 'tepat', 'tiga'])]); return { q: 'Ada <b>bucu</b> atau tidak?', g: b2(k, 270, w1()), tetap: ['ada bucu', 'tiada bucu'], a: k === 'bulat' ? 'tiada bucu' : 'ada bucu', t: 'Bucu di hujung sisi.' }; }
], s: [
  () => ({ q: 'Padankan.', pasang: KN.map(k => [b2(rp(k), 72, w1()), NM[k]]) }),
  () => { const s = ambil(lain('tiga'), 2); return { q: 'Pilih semua <b>segi tiga</b>.', betul: P3.map(k => b2(k, 104, w1(), R(0, 1) * 180)), silap: s.map(k => b2(k, 104, w1())), t: 'Segi tiga ada 3 sisi.' }; },
  () => ({ q: 'Padankan bentuk dengan ciri.', pasang: [[b2('sama', 80), '4 sisi sama panjang'], [b2(rp('tiga'), 80), '3 sisi, 3 bucu'], [b2('bulat', 80), 'tiada bucu']] }),
  () => { const [q, k] = ambil([['tiada bucu', 'bulat'], ['ada 3 bucu', 'tiga'], ['ada 4 sisi sama panjang', 'sama'], ['ada sisi melengkung', 'bulat'], ['ada 3 sisi', 'tiga']]); return { q: `Mana yang <b>${q}</b>?`, tetap: KN.map(x => b2(x, 130)), a: b2(k, 130), w: `${Bsr(NM[k])} ${q}`, t: 'Lihat sisi dan bucu.' }; }
], k: [
  () => { const [a, b] = ambil(['sama', 'tepat', 'tiga'], 2), s = ambil(['sisi', 'bucu']), x = V[a].length, y = V[b].length; return { q: `Ada berapa ${s} semuanya?`, g: `${b2(a, 200, w1())}${b2(b, 200, w1())}`, a: x + y, w: [`${Bsr(NM[a])}: ${x} ${s}`, `${x} + ${y} = ${x + y}`], t: 'Kira kedua-dua bentuk.' }; },
  () => { const ya = R(0, 1), r = ya ? 45 : ambil([25, 50, 90, -30]); return { q: 'Bentuk ini dipusing. Adakah ini segi empat <b>sama</b>?', g: b2(ya ? 'sama' : 'tepat', 290, w1(), r), tetap: ['Ya', 'Bukan'], a: ya ? 'Ya' : 'Bukan', w: ya ? '4 sisi sama panjang' : 'Ada sisi panjang dan sisi pendek', t: 'Banding panjang sisinya.' }; },
  () => { const k = ambil(['tiga', 'sama']), s = V[k].length, n = k === 'tiga' ? R(2, 4) : R(2, 3); return { q: `1 lidi untuk 1 sisi. Mahu buat ${n} ${NM[k]}. Perlu berapa lidi?`, g: J(1, n).map(() => `<svg class="gb" width="150" height="150" viewBox="0 0 100 100"><path d="${laluan(V[k])}" fill="none" stroke="#B9794A" stroke-width="7" stroke-linejoin="round"/></svg>`).join(''), a: n * s, w: [`1 ${NM[k]}: ${s} lidi`, J(1, n).map(i => i * s).join(', ')], t: 'Kira sisi semuanya.' }; }
] },
/* 2. Cari Bentuk */
{ m: [
  () => { const o = ambil(OK), k = O[o][1]; return { q: `Apakah bentuk ${O[o][0]} ini?`, g: gbO(o, 2.1), a: NM[k], p: lain(k).map(x => NM[x]), t: 'Lihat sisi dan bucunya.' }; },
  () => { const k = ambil(KN), a = ambil(oj(k)); return { q: `Mana bentuk <b>${NM[k]}</b>?`, a: gbO(a, 1.1), p: ambil(lain(k), 2).map(x => gbO(ambil(oj(x)), 1.1)), t: 'Lihat tepi benda itu.' }; },
  () => { const k = ambil(KN), n = R(2, 5), I = kocok([...J(1, n).map(() => [rp(k)]), ...J(1, 8 - n).map(() => [ambil(lain(k))])]); return { q: `Ada berapa <b>${NM[k]}</b>?`, g: papanB(I), a: n, t: `Cari ${NM[k]} sahaja.` }; },
  () => { const o = ambil(OK), k = O[o][1], x = ambil(lain(k), 2); return { q: 'Bentuk mana sama dengan benda ini?', g: gbO(o, 2.1), a: b2(k, 120), p: x.map(y => b2(y, 120)), t: 'Lihat tepi benda itu.' }; }
], s: [
  () => { const X = ambil(KN, 3).map(k => [gbO(ambil(oj(k)), .72), NM[k]]); return { q: 'Padankan benda dengan bentuk.', pasang: X }; },
  () => { const k = ambil(['tepat', 'bulat']), s = ambil(OK.filter(o => O[o][1] !== k), 2); return { q: `Pilih semua benda bentuk <b>${NM[k]}</b>.`, betul: oj(k).map(o => gbO(o, .95)), silap: s.map(o => gbO(o, .95)), t: 'Lihat tepi setiap benda.' }; },
  () => { const k = ambil(['sama', 'tepat', 'tiga']), n = R(2, 5), rt = k => k === 'bulat' ? 0 : k === 'sama' ? ambil([0, 45]) : ambil([0, 90, 180, 30]), I = kocok([...J(1, n).map(() => rp(k)), ...J(1, 8 - n).map(() => ambil(lain(k)))]).map(x => [x, 0, undefined, rt(x)]); return { q: `Ada berapa <b>${NM[k]}</b>? Ada yang dipusing.`, g: papanB(I), a: n, w: `${Bsr(NM[k])}: ${CR[k].join(', ')}`, t: 'Pusing tidak ubah bentuk.' }; },
  () => { const k = ambil(['tiga', 'bulat', 'sama']); return { q: `Saya ada ${RIDD[k]}. Siapakah saya?`, a: NM[k], p: lain(k).map(x => NM[x]), w: `${Bsr(NM[k])}: ${RIDD[k]}`, t: 'Kira sisi dan bucu.' }; }
], k: [
  () => { const [t, k] = ambil([['ada 3 bucu', 'tiga'], ['tiada bucu', 'bulat'], ['ada 4 sisi sama panjang', 'sama']]), a = ambil(oj(k)), X = kocok([a, ...ambil(lain(k), 2).map(x => ambil(oj(x)))]); return { q: `Saya ${t}. Benda manakah saya?`, tetap: X.map(o => gbO(o, 1.1)), a: gbO(a, 1.1), w: `${Bsr(O[a][0])}: ${NM[k]}`, t: 'Lihat tepi setiap benda.' }; },
  () => { const o = ambil(['pintu', 'jubin', 'tingkap', 'surat', 'papan', 'jubin']), k = O[o][1], ya = R(0, 1), s = ya ? k : k === 'sama' ? 'tepat' : 'sama'; return { q: `${ambil(NAMA)} kata ${O[o][0]} ini ${NM[s]}. Betulkah?`, g: gbO(o, 2.1), tetap: ['Betul', 'Salah'], a: ya ? 'Betul' : 'Salah', w: k === 'sama' ? `4 sisi sama panjang: ${NM.sama}` : `Ada sisi panjang dan sisi pendek: ${NM.tepat}`, t: 'Adakah semua sisi sama panjang?' }; },
  () => { const [a, b] = ambil([ambil(oj('tiga')), ambil(oj('sama')), ambil(oj('tepat')), ambil(oj('bulat'))], 2), x = O[a][1], y = O[b][1], [m, n] = [blg(x)[1], blg(y)[1]]; return { q: 'Kira bucu bentuk benda ini. Semuanya berapa?', g: `${gbO(a, 1.55)}${gbO(b, 1.55)}`, a: m + n, w: [`${Bsr(O[a][0])} ${m} bucu, ${O[b][0]} ${n} bucu`, `${m} + ${n} = ${m + n}`], t: 'Bulatan tiada bucu.' }; }
] },
/* 3. Kelaskan Bentuk */
{ m: [
  () => { const k = ambil(KN), b = R(0, 1), c = w1(), X = [b2(k, 170, c), b2(k, 80, c)]; return { q: `Mana <b>${b ? 'besar' : 'kecil'}</b>?`, tetap: R(0, 1) ? X : [X[1], X[0]], a: X[b ? 0 : 1] }; },
  () => { const [w, x, y] = ambil(WR.slice(0, 4), 3), n = R(2, 5), I = kocok([...J(1, n).map(() => [rp(ambil(KN)), w]), ...J(1, 8 - n).map(() => [rp(ambil(KN)), ambil([x, y])])]); return { q: `Ada berapa bentuk warna <b>${w}</b>?`, g: papanB(I), a: n, t: 'Lihat warna sahaja.' }; },
  () => { const k = ambil(KN), w = ambil(WR, 3); return { q: 'Mana boleh masuk kumpulan ini?', g: w.map(x => b2(k, 128, W[x])).join(''), a: b2(k, 110, W.pink), p: ambil(lain(k), 2).map(x => b2(x, 110, W.pink)), t: 'Kumpulan ini sama bentuk.' }; },
  () => { const c = ambil(['bentuk', 'warna']), k = ambil(KN, 3), w = ambil(WR, 3); return { q: 'Kumpulan ini <b>sama</b> apa?', g: J(0, 2).map(i => c === 'bentuk' ? b2(k[0], 128, W[w[i]]) : b2(k[i], 128, W[w[0]])).join(''), tetap: ['sama bentuk', 'sama warna'], a: `sama ${c}`, t: 'Lihat bentuk dan warna.' }; }
], s: [
  () => { const [w, x, y] = ambil(WR.slice(0, 4), 3), K = kocok(KN), n = R(2, 3); return { q: `Pilih semua warna <b>${w}</b>.`, betul: K.slice(0, n).map(k => b2(k, 104, W[w])), silap: [b2(K[0], 104, W[x]), b2(K[1], 104, W[y])], t: 'Lihat warna, bukan bentuk.' }; },
  () => { const b = R(0, 1), z = b ? 122 : 58, y = b ? 58 : 122, K = kocok(KN); return { q: `Pilih semua yang <b>${b ? 'besar' : 'kecil'}</b>.`, betul: [b2(K[0], z, w1()), b2(K[1], z, w1())], silap: [b2(K[2], y, w1()), b2(K[3], y, w1()), b2(K[0], y, w1())].slice(0, R(2, 3)), t: 'Lihat saiz, bukan bentuk.' }; },
  () => { const [k, x] = ambil(KN, 2), w = ambil(WR, 4), I = [...w.slice(0, 3).map(c => b2(k, 116, W[c])), b2(x, 116, W[w[3]])]; return { q: 'Mana yang <b>tidak sama bentuk</b>?', tetap: kocok(I), a: I[3], w: `Tiga ${NM[k]}, satu ${NM[x]}`, t: 'Kira sisinya.' }; },
  () => { const [a, b] = ambil(KN, 2), m = R(2, 4), n = R(2, 4); return { q: 'Kira ikut bentuk.', g: papanB(kocok([...J(1, m).map(() => [rp(a)]), ...J(1, n).map(() => [rp(b)])])), f: `${NM[a]}: {0} <span style="width:100%"></span> ${NM[b]}: {1}`, a: [m, n], w: `Semuanya ${m + n} bentuk`, t: 'Kira satu bentuk dahulu.' }; }
], k: [
  () => { const k = ambil(KN), [w, x] = ambil(WR.slice(0, 4), 2), n = R(2, 3), y = ambil(lain(k)); return { q: `Ada berapa <b>${NM[k]} warna ${w}</b>?`, g: papanB(kocok([...J(1, n).map(() => [k, w]), ...J(1, 2).map(() => [k, x]), ...J(1, 6 - n).map(() => [y, w])])), a: n, w: [`Cari ${NM[k]} dahulu`, `Kemudian cari warna ${w}: ${n}`], t: 'Dua syarat: bentuk dan warna.' }; },
  () => { const [w, x, y] = ambil(WR.slice(0, 4), 3), K = kocok(KN); return { q: 'Mana boleh masuk kumpulan ini?', g: K.slice(0, 3).map(k => b2(k, 128, W[w])).join(''), a: b2(K[3], 110, W[w]), p: [b2(K[0], 110, W[x]), b2(K[1], 110, W[y])], w: `Semua warna ${w}`, t: 'Bentuknya tidak sama. Apa yang sama?' }; },
  () => { const k = ambil(KN), [w, x] = ambil(WR.slice(0, 4), 2), y = ambil(lain(k)), b = R(0, 1), I = [b2(k, b ? 126 : 62, W[w]), b2(k, b ? 62 : 126, W[w]), b2(k, b ? 126 : 62, W[x]), b2(y, b ? 126 : 62, W[w])]; return { q: `Saya ${NM[k]}. Saya ${b ? 'besar' : 'kecil'}. Saya warna ${w}. Mana saya?`, tetap: kocok(I), a: I[0], w: `${Bsr(NM[k])}, ${b ? 'besar' : 'kecil'}, warna ${w}`, t: 'Semak satu demi satu.' }; }
] },
/* 4. Susunan Bentuk */
{ m: [
  () => { const U = unit(2); return { q: 'Apa seterusnya?', lebar: true, g: pita(U, 7, { kos: [6] }), a: pu(U[0]), p: [pu(U[1]), pu(ambil(unit(4).filter(x => !U.some(y => y[0] === x[0]))))], t: 'Baca pola dari kiri.' }; },
  () => { const U = unit(3); return { q: 'Apa seterusnya?', lebar: true, g: pita(U, 7, { kos: [6] }), a: pu(U[0]), p: [pu(U[1]), pu(U[2])], t: 'Tiga bentuk berulang.' }; },
  () => { const U = unit(2), i = R(2, 5); return { q: 'Bentuk mana yang hilang?', lebar: true, g: pita(U, 8, { kos: [i] }), tetap: U.map(pu), a: pu(U[i % 2]), t: 'Baca pola dari kiri.' }; },
  () => { const n = R(2, 3), U = unit(n); return { q: 'Berapa bentuk yang berulang?', lebar: true, g: pita(U, n * 3), tetap: [2, 3, 4], a: n, t: 'Cari di mana pola bermula semula.' }; }
], s: [
  () => { const U = unit(3), i = R(3, 7); return { q: 'Bentuk mana yang hilang?', lebar: true, g: pita(U, 9, { kos: [i] }), tetap: U.map(pu), a: pu(U[i % 3]), w: `Pola: ${U.map(x => NM[x[0]]).join(', ')}`, t: 'Lihat bentuk sebelum dan selepas.' }; },
  () => { const U = unit(3); return { q: 'Sambung pola. Tekan tiga bentuk seterusnya.', lebar: true, g: pita(U, 6), susun: U.map(pu), t: 'Baca pola dari kiri.' }; },
  () => { const k = ambil(KN), w = ambil(WR, 3), U = w.map(c => [k, W[c]]), i = R(6, 8); return { q: 'Warna mana yang hilang?', lebar: true, g: pita(U, 9, { kos: [i] }), tetap: w, a: w[i % 3], w: `Pola: ${w.join(', ')}`, t: 'Sebut warnanya dari kiri.' }; },
  () => { const [k, x] = ambil(['tiga', 'tepat', 'condong'], 2), c = ambil(WR, 2), U = [[k, W[c[0]]], [k, W[c[0]], k === 'tepat' ? 90 : 180]], i = R(3, 7); return { q: 'Bentuk mana yang hilang?', lebar: true, g: pita(U, 8, { kos: [i] }), tetap: [...U.map(pu), pu([x, W[c[0]]])], a: pu(U[i % 2]), w: 'Bentuk sama, arah berubah', t: 'Lihat arah bentuk.' }; }
], k: [
  () => { const U = unit(3), i = R(7, 9); return { q: `Pola ini bersambung. Apakah bentuk <b>${['kelapan', 'kesembilan', 'kesepuluh'][i - 7]}</b>?`, lebar: true, g: pita(U, 6, { no: 1 }), tetap: U.map(pu), a: pu(U[i % 3]), w: J(6, i).map(j => `${j + 1}: ${NM[U[j % 3][0]]}`).join(', '), t: 'Sambung dari nombor 7.' }; },
  () => { const n = R(2, 3), U = unit(n), i = R(n, 7), X = U[(i + 1) % n]; return { q: 'Satu bentuk salah tempat. Bentuk nombor berapa?', lebar: true, g: pita(U, 9, { no: 1, tukar: { [i]: X } }), a: i + 1, w: [`Pola: ${U.map(x => NM[x[0]]).join(', ')}`, `Nombor ${i + 1} patut ${NM[U[i % n][0]]}`], t: 'Baca pola dari kiri.' }; },
  () => { const U = unit(3); return { q: 'Apakah bentuk <b>pertama</b>?', lebar: true, g: pita(U, 8, { kos: [0] }), tetap: U.map(pu), a: pu(U[0]), w: `Selepas ${NM[U[2][0]]} ialah ${NM[U[0][0]]}`, t: 'Apa datang sebelum bentuk kedua?' }; }
] },
/* 5. Bentuk Asas */
{ m: [
  () => { const [n, k, b] = ambil(kG); return { q: `Ada berapa <b>${NM[k]}</b>?`, g: gz(n), a: b, t: 'Kira satu demi satu.' }; },
  () => { const [w, k] = ambil([['kuning', 'tepat'], ['merah', 'sama'], ['ungu', 'tiga'], ['biru', 'bulat']].filter(([w, k]) => GB.gerabak.b.filter(b => b.c === W[w]).every(b => b.k === k))); return { q: `Bahagian warna <b>${w}</b> bentuk apa?`, g: gz('gerabak'), a: NM[k], p: lain(k).map(x => NM[x]), t: `Cari warna ${w}.` }; },
  () => { const n = ambil(Object.keys(GK)), x = gk(n), a = ambil(KN.filter(k => !x.k.includes(k))); return { q: `Bentuk mana <b>tiada</b> pada ${n} ini?`, g: x.g, a: NM[a], p: x.k.map(k => NM[k]), t: 'Cari setiap bentuk.' }; },
  () => { const n = ambil(['rumah', 'aiskrim', 'pokok', 'bunga']), x = gk(n), k = x.b.reduce((a, b) => tgh(a)[1] < tgh(b)[1] ? a : b).k; return { q: `Apakah bentuk di <b>atas</b>?`, g: x.g, a: NM[k], p: lain(k).map(y => NM[y]), t: 'Lihat bahagian atas.' }; }
], s: [
  () => { const n = ambil(['gerabak', 'istana', 'rumah', 'ikan']), [a, b] = ambil(KN.filter(k => kiraG(n, k) > 0 && kiraG(n, k) < 6), 2), x = [a, b].map(k => kiraG(n, k)); return { q: 'Kira bentuk.', g: gz(n), f: `${NM[a]}: {0} <span style="width:100%"></span> ${NM[b]}: {1}`, a: x, w: `${x[0]} ${NM[a]}, ${x[1]} ${NM[b]}`, t: 'Kira satu bentuk dahulu.' }; },
  () => { const n = ambil(['lori', 'rumah', 'aiskrim', 'pokok', 'bunga']), x = gk(n, 1.3); return { q: `Pilih semua bentuk pada ${n} ini.`, g: x.g, betul: x.k.map(k => b2(k, 96, '#C9D6E6')), silap: KN.filter(k => !x.k.includes(k)).map(k => b2(k, 96, '#C9D6E6')), t: 'Cari setiap bentuk.' }; },
  () => { const [g, k, t, p] = ambil(CT)(); return { q: `Cantumkan ${t}. Boleh jadi bentuk apa?`, g, a: b2(k, 130), p: p.map(x => b2(x, 130)), w: `Jadi ${NM[k]}`, t: 'Bayangkan bentuk itu dirapatkan.' }; },
  () => { const n = ambil(['gerabak', 'ikan', 'istana']), A = KN.map(k => [k, kiraG(n, k)]), mx = Math.max(...A.map(x => x[1])), T1 = A.filter(x => x[1] === mx); return T1.length === 1 ? { q: 'Bentuk mana paling banyak?', g: gz(n), a: NM[T1[0][0]], p: lain(T1[0][0]).map(k => NM[k]), w: A.filter(x => x[1]).map(x => `${NM[x[0]]} ${x[1]}`).join(', '), t: 'Kira setiap bentuk.' } : { q: 'Ada berapa bulatan dan segi tiga semuanya?', g: gz(n), a: kiraG(n, 'bulat') + kiraG(n, 'tiga'), w: `${kiraG(n, 'bulat')} + ${kiraG(n, 'tiga')} = ${kiraG(n, 'bulat') + kiraG(n, 'tiga')}`, t: 'Kira bulatan dahulu.' }; }
], k: [
  () => { const n = ambil([2, 4]), c = w1(); return { q: 'Potong pada garis putus. Dapat berapa segi tiga?', g: gb(200, 200, `<path d="M15 15h170v170H15z" fill="${c}" stroke="${DK}" stroke-width="5"/><path d="M15 15L185 185${n === 4 ? 'M185 15L15 185' : ''}" stroke="${DK}" stroke-width="5" stroke-dasharray="12 9"/>`, 1.5), a: n, w: `${n} segi tiga`, t: 'Kira setiap keping.' }; },
  () => { const [n, b, k] = ambil([['rumah', '1 segi tiga dan 1 segi empat sama', ambil(['tiga', 'sama'])], ['lori', '2 bulatan, 1 segi empat sama dan 1 segi empat tepat', 'bulat'], ['aiskrim', '1 segi tiga dan 1 bulatan', ambil(['tiga', 'bulat'])]]), x = gk(n, 1.3), c = x.b.filter(y => y.k === k).length, m = R(2, 4); return { q: `Mahu buat ${m} ${n} seperti ini. Perlu berapa <b>${NM[k]}</b>?`, g: x.g, a: m * c, w: [`1 ${n}: ${c} ${NM[k]}`, `${m} ${n}: ${J(1, m).map(i => i * c).join(', ')}`], t: `Kira ${NM[k]} pada satu ${n}.` }; },
  () => { const n = ambil(['rumah', 'aiskrim', 'pokok', 'bunga']), x = gk(n, 1.4), [a, b] = x.k, y = ambil(KN.filter(k => !x.k.includes(k))), A = [a, b].map(k => NM[k]).join(' dan '), X = [[a, y], [b, y]].map(p => p.map(k => NM[k]).join(' dan ')); return { q: `Mahu buat ${n} ini. Perlu bentuk apa?`, g: x.g, a: A, p: X, w: Bsr(A), t: 'Lihat atas dan bawah.' }; }
] }
  ];
});
