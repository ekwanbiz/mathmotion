'use strict';
/* Tahun 1 · Bab 7: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. 1 simbol mewakili 1 atau 10 sahaja; data rawak. */
latihan(({ R, ambil, px, kocok }) => {
  const NAMA = ['Aina', 'Lim', 'Ravi', 'Sara', 'Amir', 'Devi', 'Mei', 'Hadi'], J = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), tg = s => s.replace('<svg ', '<svg style="margin:auto" ');
  // konteks: t tajuk, N nama baris, s simbol, u unit, q soalan bagi satu baris, w kata tanya, p kata banding
  const SATU = [
    { t: 'Buah Dijual', N: ['Betik', 'Durian', 'Manggis', 'Nanas'], s: 'tiga', u: 'biji', q: x => `Berapa biji ${x.toLowerCase()} dijual?`, w: 'Buah mana' },
    { t: 'Haiwan Kesukaan Murid', N: ['Kucing', 'Arnab', 'Ikan', 'Burung'], s: 'orang', u: 'murid', q: x => `Berapa murid suka ${x.toLowerCase()}?`, w: 'Haiwan mana' },
    { t: 'Warna Kereta', N: ['Merah', 'Biru', 'Putih', 'Hitam'], s: 'tayar', u: 'kereta', q: x => `Berapa kereta warna ${x.toLowerCase()}?`, w: 'Warna mana' },
    { t: 'Pokok Bunga di Taman', N: ['Mawar', 'Orkid', 'Melur', 'Teratai'], s: 'bunga', u: 'pokok', q: x => `Berapa pokok ${x.toLowerCase()}?`, w: 'Bunga mana' },
    { t: 'Buku Dibaca', N: ['Aina', 'Lim', 'Ravi', 'Sara'], s: 'buku', u: 'buah', q: x => `Berapa buah buku ${x} baca?`, w: 'Siapa' }
  ], SPLH = [
    { t: 'Makanan Kesukaan Murid', N: ['Nasi', 'Roti', 'Mi', 'Bubur'], s: 'orang', u: 'murid', q: x => `Berapa murid suka ${x.toLowerCase()}?`, w: 'Makanan mana' },
    { t: 'Donat Dijual', N: ['Isnin', 'Selasa', 'Rabu', 'Khamis'], s: 'donat', u: 'biji', q: x => `Berapa biji donat dijual pada hari ${x}?`, w: 'Hari mana' },
    { t: 'Warna Kesukaan Murid', N: ['Biru', 'Merah', 'Hijau', 'Ungu'], s: 'enam', u: 'murid', q: x => `Berapa murid suka warna ${x.toLowerCase()}?`, w: 'Warna mana' },
    { t: 'Buku di Perpustakaan', N: ['Cerita', 'Sains', 'Sukan', 'Kamus'], s: 'buku', u: 'buah', q: x => `Berapa buah buku ${x.toLowerCase()}?`, w: 'Buku mana' },
    { t: 'Wang Simpanan', N: ['Amir', 'Devi', 'Mei', 'Hadi'], s: 'wang', u: 'RM', q: x => `Berapa wang ${x}?`, w: 'Siapa' }
  ];
  // data: k = 1 atau 10, n baris, sama = dua baris sama banyak, m = bilangan simbol paling banyak
  const dt = (k, { n = R(3, 4), sama = 0, m = k === 1 ? 8 : 5, rm = 1 } = {}) => { const c = ambil((k === 1 ? SATU : SPLH).filter(x => rm || x.u !== 'RM')), N = ambil(c.N, n); let v = ambil(J(1, m), n); if (sama) v = kocok([v[0], v[0], ...v.slice(2)]); return { ...c, k, D: N.map((x, i) => [x, v[i]]) }; };
  const nl = (c, i) => c.D[i][1] * c.k, un = (c, v) => c.u === 'RM' ? `RM${v}` : `${v} ${c.u}`, fU = c => c.u === 'RM' ? 'RM {0}' : `{0} ${c.u}`, urut = c => [...c.D].sort((a, b) => a[1] - b[1]);
  const S = (n, x, y, z) => `<g transform="translate(${x} ${y}) scale(${z / 40})">${SB[n]}</g>`;
  const tj = c => teks(243, 27, c.t, 27), pt = (c, y) => { const t = `mewakili ${un(c, c.k)}`; return `<rect x="70" y="${y}" width="346" height="44" rx="14" fill="#FFF3B0"/>${S(c.s, 96, y + 5, 34)}${teks(146, y + 32, t, 27, DK, 'start')}`; };
  // piktograf mendatar. kos = nama baris yang kosong
  const pk = (c, { kos = [] } = {}) => { const h = c.D.length > 3 ? 54 : 62, z = 38; return `<svg class="gb" width="486" height="${92 + c.D.length * h}" viewBox="0 0 486 ${92 + c.D.length * h}" role="img" aria-label="Piktograf ${c.t}">${tj(c)}${c.D.map(([n, v], i) => { const y = 38 + i * h; return `<rect x="2" y="${y}" width="124" height="${h - 5}" rx="10" fill="#FFE9C4"/>${teks(64, y + h / 2 + 7, n, 26)}<rect x="131" y="${y}" width="353" height="${h - 5}" rx="10" fill="#F3F6FB"/>${kos.includes(n) ? teks(307, y + h / 2 + 10, '?', 38, MR) : J(0, v - 1).map(j => S(c.s, 137 + j * 43, y + (h - 5 - z) / 2, z)).join('')}`; }).join('')}${pt(c, 44 + c.D.length * h)}</svg>`; };
  // piktograf menegak, paling banyak 5 simbol
  const pkT = c => { const L = 482 / c.D.length; return `<svg class="gb" width="486" height="326" viewBox="0 0 486 326" role="img" aria-label="Piktograf ${c.t}">${tj(c)}${c.D.map(([n, v], i) => { const x = 2 + i * L; return `<rect x="${x}" y="36" width="${L - 5}" height="198" rx="10" fill="#F3F6FB"/>${J(0, v - 1).map(j => S(c.s, x + L / 2 - 20, 194 - j * 38, 35)).join('')}<rect x="${x}" y="237" width="${L - 5}" height="38" rx="10" fill="#FFE9C4"/>${teks(x + L / 2 - 2, 265, n, 25)}`; }).join('')}${pt(c, 280)}</svg>`; };
  const pg = c => Math.max(...c.D.map(x => x[1])) < 6 && R(0, 1) ? pkT(c) : pk(c);
  // satu baris simbol untuk kad pilihan
  const brs = (s, n, z = 40) => `<svg class="gb" style="margin:auto" width="${n * (z + 6)}" height="${z}" viewBox="0 0 ${n * (z + 6)} ${z}" role="img" aria-label="${n} simbol">${J(0, n - 1).map(i => S(s, i * (z + 6) + 3, 0, z)).join('')}</svg>`;
  const simbol = (s, n, k, u) => `<div style="display:grid;gap:26px;justify-items:center">${`<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;max-width:400px">${sb(s, 86).repeat(n)}</div>`}${petunjuk(s, k, u)}</div>`;
  // benda bercampur. I: [nama GB]
  const GW = { gelung: 'gelung', bola: 'bola', kon: 'kon', pensel: 'pensel', pengasah: 'pengasah', pemadam: 'pemadam' }, GK = Object.keys(GW);
  const campur = B => `<div style="display:grid;grid-template-columns:repeat(4,96px);gap:14px 18px;place-items:center">${kocok(B.flatMap(([n, v]) => Array(v).fill(n))).map(n => g1(n, 80)).join('')}</div>`;
  const G = (n, s = 1) => tg(gundal(n, s));
  // jadual: h kepala, B baris (setiap sel ialah HTML)
  const jad = (h, B) => `<div style="${h.length > 2 ? 'zoom:.88;' : ''}display:grid;grid-template-columns:repeat(${h.length},auto);gap:6px;font-weight:900;font-size:29px;line-height:1">${[h, ...B].map((b, i) => b.map(x => `<span ${i ? '' : 'class="jh" '}style="background:${i ? '#F3F6FB' : '#CFE4FF'};border-radius:10px;min-height:58px;padding:5px 16px;display:grid;place-items:center">${x}</span>`).join('')).join('')}</div>`;
  const BW = ['Merah', 'Biru', 'Hijau', 'Kuning'], KT = ['L', 'P', 'T'];
  const kelas = W => `<div style="display:grid;grid-template-columns:repeat(5,84px);gap:10px 8px">${W.map((m, i) => murid(m, i).replace('width="72" height="76"', 'width="84" height="89"')).join('')}</div>`;
  const wm = (B) => kocok(B.flatMap(([w, v]) => J(1, v).map(() => ambil(KT) + WK[w])));
  const beza = (n, a, b) => ambil(J(a, b), n);

  return [
/* 1. Kumpul Maklumat */
{ m: [
  () => { const [a, b, c] = ambil(GK, 3), n = R(2, 5), m = R(2, 4), o = R(1, 3); return { q: `Ada berapa <b>${a}</b>?`, g: campur([[a, n], [b, m], [c, o]]), a: n, t: `Kira ${a} sahaja.` }; },
  () => { const n = R(1, 12); return { q: 'Gundal ini berapa?', g: gundal(n, n > 10 ? 1.9 : 2.5), a: n, t: 'Yang dipalang ialah 5.' }; },
  () => { const n = R(2, 9); return { q: `Mana gundal <b>${n}</b>?`, a: G(n, 1.4), p: px(n, kocok([n - 1, n + 1, n + 2])).slice(0, 2).map(x => G(x, 1.4)), t: 'Yang dipalang ialah 5.' }; },
  () => { const n = R(4, 10); return { q: 'Gundal ini berapa?', g: gundal(n, 2.5), a: n, p: px(n, [n - 1, n + 1, n + 5, n - 2]), t: 'Mula kira dari 5.' }; }
], s: [
  () => ({ q: 'Padankan.', pasang: beza(4, 2, 10).map(n => [G(n), n]), t: 'Yang dipalang ialah 5.' }),
  () => { const A = ambil(GK, 3), v = beza(3, 2, 9); return { q: 'Tulis bilangan.', g: jad(['Benda', 'Gundal'], A.map((x, i) => [x, gundal(v[i], 1.2)])), f: `${A[0]}: {0} &nbsp; ${A[2]}: {1}`, a: [v[0], v[2]], w: `${A[0]} ${v[0]}, ${A[2]} ${v[2]}`, t: 'Baca gundal.' }; },
  () => { const [a, b] = ambil(GK, 2), n = R(4, 7), m = R(2, 4); return { q: `Mana gundal untuk <b>${a}</b>?`, g: campur([[a, n], [b, m]]), a: G(n, 1.3), p: [G(n + 1, 1.3), G(n - 1, 1.3)], w: `Ada ${n} ${a}`, t: `Kira ${a} dahulu.` }; },
  () => { const A = ambil(GK, 3), v = beza(3, 2, 10), p = R(0, 1), i = v.indexOf(p ? Math.max(...v) : Math.min(...v)); return { q: `Mana <b>paling ${p ? 'banyak' : 'sedikit'}</b>?`, g: jad(['Benda', 'Gundal'], A.map((x, i) => [x, gundal(v[i], 1.2)])), tetap: A, a: A[i], w: A.map((x, j) => `${x} ${v[j]}`).join(', '), t: 'Baca setiap gundal.' }; }
], k: [
  () => { const [a, b] = ambil(GK, 2), n = R(5, 8), g = n - R(1, 3), m = R(2, 4); return { q: `Gundal ${a} belum siap. Perlu tambah berapa garis lagi?`, g: `${campur([[a, n], [b, m]])}<div style="display:flex;align-items:center;gap:16px;font-weight:900">${a}: ${gundal(g)}</div>`, a: n - g, w: [`Ada ${n} ${a}. Gundal baru ${g}`, `${g} + ${n - g} = ${n}`], t: `Kira ${a} dahulu.` }; },
  () => { const A = ambil(GK, 3), v = beza(3, 2, 9); return { q: `Jumlah ${A[0]} dan ${A[1]}?`, g: jad(['Benda', 'Gundal'], A.map((x, i) => [x, gundal(v[i], 1.2)])), a: v[0] + v[1], w: `${v[0]} + ${v[1]} = ${v[0] + v[1]}`, t: 'Baca dua gundal dahulu.' }; },
  () => { const v = beza(3, 3, 10), i = R(0, 2), s = v[i] + (v[i] === 10 ? -1 : ambil([1, -1])), A = ambil(GK, 3); return { q: 'Gundal mana <b>tidak sama</b> dengan bilangan?', g: jad(['Benda', 'Gundal', 'Bilangan'], A.map((x, j) => [x, gundal(j === i ? s : v[j]), v[j]])), tetap: A, a: A[i], w: `${A[i]}: gundal ${s}, bilangan ${v[i]}`, t: 'Semak setiap baris.' }; }
] },
/* 2. Jadual Kelas */
{ m: [
  () => { const [a, b, c] = ambil(BW, 3), n = R(2, 6), m = R(2, 5), o = R(1, 4); return { q: `Berapa murid baju <b>${a.toLowerCase()}</b>?`, g: kelas(wm([[a, n], [b, m], [c, o]])), a: n, t: `Kira baju ${a.toLowerCase()} sahaja.` }; },
  () => { const v = beza(4, 2, 10), i = R(0, 3); return { q: `Berapa murid baju <b>${BW[i].toLowerCase()}</b>?`, g: jad(['Baju', 'Gundal', 'Murid'], BW.map((x, j) => [x, gundal(v[j], .9), v[j]])), a: v[i], p: px(v[i], v.filter((_, j) => j !== i)), t: `Cari baris ${BW[i].toLowerCase()}.` }; },
  () => { const v = beza(4, 2, 10), p = R(0, 1), i = v.indexOf(p ? Math.max(...v) : Math.min(...v)); return { q: `Warna mana <b>paling ${p ? 'banyak' : 'sedikit'}</b>?`, g: jad(['Baju', 'Murid'], BW.map((x, j) => [x, v[j]])), tetap: BW, a: BW[i], t: `Cari nombor paling ${p ? 'besar' : 'kecil'}.` }; },
  () => { const l = R(3, 7), p = R(3, 7), s = R(0, 1), M = kocok([...J(1, l).map(() => 'L'), ...J(1, p).map(() => ambil(['P', 'T']))]).map(x => x + ambil(['M', 'B', 'H', 'K'])); return { q: `Ada berapa murid <b>${s ? 'lelaki' : 'perempuan'}</b>?`, g: kelas(M), a: s ? l : p, t: 'Kira satu-satu.' }; }
], s: [
  () => { const [a, b] = ambil(BW, 2), n = R(3, 7), m = R(3, 7); return { q: 'Lengkapkan bilangan.', g: kelas(wm([[a, n], [b, m]])), f: `${a.toLowerCase()}: {0} &nbsp; ${b.toLowerCase()}: {1}`, a: [n, m], w: `Semuanya ${n + m} murid`, t: 'Kira satu warna dahulu.' }; },
  () => { const v = beza(4, 2, 12), o = BW.map((x, i) => [x, v[i]]).sort((a, b) => a[1] - b[1]).map(x => x[0]); return { q: 'Susun warna: sedikit ke banyak.', g: jad(['Baju', 'Murid'], BW.map((x, j) => [x, v[j]])), susun: o, t: 'Cari nombor paling kecil dahulu.' }; },
  () => { const [a, b] = ambil(BW, 2), n = R(4, 7), m = R(2, 5); return { q: `Mana gundal untuk baju <b>${a.toLowerCase()}</b>?`, g: kelas(wm([[a, n], [b, m]])), a: G(n, 1.3), p: [G(n - 1, 1.3), G(n + 1, 1.3)], w: `Baju ${a.toLowerCase()}: ${n} murid`, t: 'Kira murid dahulu.' }; },
  () => { const v = beza(3, 4, 10), i = R(0, 2), W1 = ambil(BW, 3); return { q: 'Nombor apa yang hilang?', g: jad(['Baju', 'Gundal', 'Murid'], W1.map((x, j) => [x, gundal(v[j], 1), j === i ? `<span style="color:${MR}">?</span>` : v[j]])), a: v[i], w: `Gundal ${W1[i].toLowerCase()}: ${v[i]}`, t: 'Baca gundalnya.' }; }
], k: [
  () => { const n = R(12, 20), l = R(5, 9), x = ambil(['Lelaki', 'Perempuan']), y = x === 'Lelaki' ? 'Perempuan' : 'Lelaki'; return { q: `Kelas ini ada ${n} murid. Berapa murid ${y.toLowerCase()}?`, g: jad(['Murid', 'Bilangan'], [[x, l], [y, `<span style="color:${MR}">?</span>`]]), a: n - l, w: `${n} − ${l} = ${n - l}`, t: `${l} dan berapa jadi ${n}?` }; },
  () => { const v = beza(3, 2, 10), W1 = ambil(BW, 3), l = x => x.toLowerCase(), o = W1.map((x, i) => [x, v[i]]).sort((a, b) => a[1] - b[1]); return { q: 'Pilih semua ayat yang betul.', g: jad(['Baju', 'Murid'], W1.map((x, j) => [x, v[j]])), betul: [`${o[2][0]} paling banyak`, `${o[1][0]} lebih daripada ${l(o[0][0])}`], silap: [`${o[1][0]} paling sedikit`, `${o[0][0]} lebih daripada ${l(o[2][0])}`], t: 'Semak nombor dalam jadual.' }; },
  () => { const v = beza(4, 2, 12), x = Math.max(...v), y = Math.min(...v); return { q: 'Warna paling banyak lebih berapa murid daripada warna paling sedikit?', g: jad(['Baju', 'Murid'], BW.map((x, j) => [x, v[j]])), f: '{0} murid', a: x - y, w: [`Paling banyak ${x}, paling sedikit ${y}`, `${x} − ${y} = ${x - y}`], t: 'Cari nombor paling besar dan paling kecil.' }; }
] },
/* 3. Kenal Piktograf */
{ m: [
  () => { const c = dt(1), n = c.D[0][1]; return { q: '1 simbol mewakili berapa?', g: pg(c), tetap: [un(c, 1), un(c, 5), un(c, 10)], a: un(c, 1), t: 'Lihat petunjuk di bawah.' }; },
  () => { const c = ambil(SATU), n = R(2, 6); return { q: `Ini berapa ${c.u}?`, g: simbol(c.s, n, 1, c.u), f: `{0} ${c.u}`, a: n, t: 'Kira setiap simbol.' }; },
  () => { const c = dt(1), i = R(0, c.D.length - 1); return { q: c.q(c.D[i][0]), g: pg(c), f: fU(c), a: nl(c, i), t: `Kira simbol pada ${c.D[i][0]}.` }; },
  () => { const c = dt(1); return { q: 'Piktograf ini tentang apa?', g: pg(c), a: c.t, p: ambil(SATU.filter(x => x.t !== c.t), 2).map(x => x.t), t: 'Baca tajuk di atas.' }; }
], s: [
  () => { const c = ambil(SATU), n = R(3, 6), x = ambil(c.N); return { q: `${x}: ${n} ${c.u}. Mana baris yang betul?`, g: `<div style="font-weight:900">${petunjuk(c.s, 1, c.u)}</div>`, a: brs(c.s, n), p: [brs(c.s, n - 1), brs(c.s, n + 1)], w: `${n} simbol: ${n} ${c.u}`, t: '1 simbol untuk 1.' }; },
  () => { const c = dt(1, { n: 4 }); return { q: 'Padankan.', g: pk(c), pasang: c.D.map(([x, v]) => [x, un(c, v)]), t: 'Kira simbol setiap baris.' }; },
  () => { const c = dt(1), S1 = ['tajuk', 'petunjuk', 'simbol']; return { q: 'Pilih semua yang ada pada piktograf ini.', g: pg(c), betul: S1, silap: ambil(['gundal', 'pembaris', 'jam', 'duit syiling'], 2), t: 'Lihat atas, tengah dan bawah.' }; },
  () => { const c = ambil(SATU), n = R(3, 9), x = ambil(c.N); return { q: `Dalam jadual, ${x} ${n} ${c.u}. Perlu berapa simbol?`, g: petunjuk(c.s, 1, c.u), f: '{0} simbol', a: n, w: `1 simbol: 1 ${c.u}. ${n} simbol: ${n} ${c.u}`, t: 'Baca petunjuk.' }; }
], k: [
  () => { const c = dt(1, { n: 3, m: 7 }), i = R(0, 2), v = c.D[i][1], s = v === 1 ? 2 : v + ambil([1, -1]); return { q: 'Satu baris piktograf tidak sama dengan jadual. Yang mana?', lebar: true, g: `<div style="display:flex;gap:40px;align-items:center;justify-content:center;zoom:.86">${jad(['Nama', 'Bilangan'], c.D)}${pk({ ...c, D: c.D.map((x, j) => j === i ? [x[0], s] : x) })}</div>`, tetap: c.D.map(x => x[0]), a: c.D[i][0], w: `${c.D[i][0]}: jadual ${v}, piktograf ${s}`, t: 'Kira simbol. Banding dengan jadual.' }; },
  () => { const c = dt(1, { n: 4 }), [i, j] = ambil([0, 1, 2, 3], 2); return { q: `${c.D[i][0]} sama banyak dengan ${c.D[j][0]}. Baris ${c.D[i][0]} perlu berapa simbol?`, g: pk(c, { kos: [c.D[i][0]] }), f: '{0} simbol', a: c.D[j][1], w: `${c.D[j][0]}: ${c.D[j][1]} simbol`, t: `Kira simbol ${c.D[j][0]}.` }; },
  () => { const c = dt(1, { n: 3, m: 6 }), i = R(0, 2), t = R(1, 3); return { q: `${c.D[i][0]} bertambah ${t} ${c.u} lagi. Barisnya jadi berapa simbol?`, g: pk(c), f: '{0} simbol', a: c.D[i][1] + t, w: `${c.D[i][1]} + ${t} = ${c.D[i][1] + t}`, t: `Kira simbol ${c.D[i][0]} dahulu.` }; }
] },
/* 4. Satu Simbol Sepuluh */
{ m: [
  () => { const c = ambil(SPLH.filter(x => x.u !== 'RM')), n = R(2, 6); return { q: `Ini berapa ${c.u}?`, g: simbol(c.s, n, 10, c.u), f: `{0} ${c.u}`, a: n * 10, t: 'Kira 10, 20, 30...' }; },
  () => { const c = dt(ambil([1, 10, 10])); return { q: '1 simbol mewakili berapa?', g: pg(c), tetap: [un(c, 1), un(c, 10), un(c, 100)], a: un(c, c.k), t: 'Lihat petunjuk di bawah.' }; },
  () => { const c = dt(10), i = R(0, c.D.length - 1), v = nl(c, i); return { q: c.q(c.D[i][0]), g: pg(c), a: un(c, v), p: px(v, [v / 10, v + 10, v - 10 || 60, v + 20]).map(x => un(c, x)), t: 'Kira sepuluh-sepuluh.' }; },
  () => { const c = ambil(SPLH.filter(x => x.u !== 'RM')), n = R(2, 9); return { q: `${n * 10} ${c.u} perlu berapa simbol?`, g: petunjuk(c.s, 10, c.u), f: '{0} simbol', a: n, t: 'Kira 10, 20, 30...' }; }
], s: [
  () => { const c = ambil(SPLH.filter(x => x.u !== 'RM')), n = R(2, 6), k = ambil([1, 10]); return { q: `Baca petunjuk. Ini berapa ${c.u}?`, g: simbol(c.s, n, k, c.u), a: `${n * k} ${c.u}`, p: [`${n * (11 - k)} ${c.u}`, `${10 + n} ${c.u}`].filter(x => x !== `${n * k} ${c.u}`), w: `${n} simbol: ${J(1, n).map(i => i * k).join(', ')}`, t: `1 simbol ialah ${k}.` }; },
  () => { const c = dt(10, { n: 4 }); return { q: 'Padankan.', g: pk(c), pasang: c.D.map(([x, v]) => [x, un(c, v * 10)]), t: 'Kira sepuluh-sepuluh.' }; },
  () => { const c = ambil(SPLH.filter(x => x.u !== 'RM')), n = R(2, 5), x = ambil(c.N); return { q: `${x}: ${n * 10} ${c.u}. Mana baris yang betul?`, g: petunjuk(c.s, 10, c.u), a: brs(c.s, n), p: [brs(c.s, n + 1), brs(c.s, n - 1)], w: `${n} simbol: ${J(1, n).map(i => i * 10).join(', ')}`, t: '1 simbol untuk 10.' }; },
  () => { const c = dt(10), [i, j] = ambil(J(0, c.D.length - 1), 2); return { q: 'Tulis nilai.', g: pg(c), f: [i, j].map((x, n) => `${c.D[x][0]}: ${fU(c).replace('{0}', `{${n}}`)}`).join(' <span style="width:100%"></span> '), a: [nl(c, i), nl(c, j)], w: `${c.D[i][1]} simbol dan ${c.D[j][1]} simbol`, t: 'Kira sepuluh-sepuluh.' }; }
], k: [
  () => { const c = dt(10, { rm: 0 }), i = R(0, c.D.length - 1), v = c.D[i][1]; return { q: `${ambil(NAMA)} jawab ${v} ${c.u} bagi ${c.D[i][0]}. Itu salah. Berapa sebenarnya?`, g: pg(c), f: fU(c), a: v * 10, w: [`1 simbol: 10 ${c.u}`, `${v} simbol: ${v * 10} ${c.u}`], t: 'Baca petunjuk dahulu.' }; },
  () => { const c = ambil(SPLH.filter(x => x.u !== 'RM')), n = R(2, 6), k = ambil([1, 10]), P = [1, 10, 100].map(x => `1 simbol: ${x} ${c.u}`); return { q: `Gambar ini ialah ${n * k} ${c.u}. Petunjuk mana betul?`, g: `<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;max-width:400px">${sb(c.s, 86).repeat(n)}</div>`, tetap: P, a: P[k === 1 ? 0 : 1], w: `${n} simbol: ${J(1, n).map(i => i * k).join(', ')}`, t: `Kira simbol: ada ${n}.` }; },
  () => { const c = dt(10, { n: 4 }), [i, j] = ambil([0, 1, 2, 3], 2); return { q: `${c.D[i][0]} sama banyak dengan ${c.D[j][0]}. Berapa nilai ${c.D[i][0]}?`, g: pk(c, { kos: [c.D[i][0]] }), f: fU(c), a: nl(c, j), w: `${c.D[j][0]}: ${c.D[j][1]} simbol, ${un(c, nl(c, j))}`, t: `Kira simbol ${c.D[j][0]}.` }; }
] },
/* 5. Baca Piktograf */
{ m: [
  () => { const c = dt(ambil([1, 10])), p = R(0, 1), u = urut(c); return { q: `${c.w}${c.w === 'Siapa' ? ' ada' : ''} <b>paling ${p ? 'banyak' : 'sedikit'}</b>?`, g: pg(c), tetap: c.D.map(x => x[0]), a: u[p ? u.length - 1 : 0][0], t: 'Banding bilangan simbol.' }; },
  () => { const c = dt(ambil([1, 10])), i = R(0, c.D.length - 1); return { q: c.q(c.D[i][0]), g: pg(c), f: fU(c), a: nl(c, i), t: 'Baca petunjuk dahulu.' }; },
  () => { const c = dt(ambil([1, 10])), [i, j] = ambil(J(0, c.D.length - 1), 2); return { q: `Mana lebih banyak: <b>${c.D[i][0]}</b> atau <b>${c.D[j][0]}</b>?`, g: pg(c), tetap: [c.D[i][0], c.D[j][0]], a: c.D[i][1] > c.D[j][1] ? c.D[i][0] : c.D[j][0], t: 'Banding simbol.' }; }
], s: [
  () => { const c = dt(ambil([1, 10]), { n: 4, sama: 1 }), v = c.D.find((x, i) => c.D.some((y, j) => j !== i && y[1] === x[1]))[1], [a, b] = kocok(c.D.filter(x => x[1] === v)); return { q: `${a[0]} <b>sama banyak</b> dengan?`, g: pg(c), a: b[0], p: c.D.filter(x => x !== a && x !== b).map(x => x[0]), w: `Dua-dua ada ${v} simbol`, t: `Kira simbol ${a[0]}.` }; },
  () => { const c = dt(ambil([1, 10])), [i, j] = ambil(J(0, c.D.length - 1), 2); return { q: `${c.D[i][0]} ____ ${c.D[j][0]}`, g: pg(c), tetap: ['lebih daripada', 'kurang daripada'], a: c.D[i][1] > c.D[j][1] ? 'lebih daripada' : 'kurang daripada', w: `${un(c, nl(c, i))} dan ${un(c, nl(c, j))}`, t: `Mula dengan ${c.D[i][0]}.` }; },
  () => { const c = dt(ambil([1, 10]), { n: 4 }), p = R(0, 1), u = urut(c).map(x => x[0]); return { q: p ? 'Susun: sedikit ke banyak.' : 'Susun: banyak ke sedikit.', g: pg(c), susun: p ? u : u.reverse(), t: 'Banding bilangan simbol.' }; },
  () => { const c = dt(ambil([1, 10]), { n: 3 }), i = R(0, 2), v = nl(c, i), ya = R(0, 1), s = ya ? v : c.k === 10 ? v / 10 : v + 1; return { q: `${c.D[i][0]}: ${un(c, s)}. Betul atau salah?`, g: pg(c), tetap: ['Betul', 'Salah'], a: ya ? 'Betul' : 'Salah', w: `${c.D[i][0]}: ${c.D[i][1]} simbol, ${un(c, v)}`, t: 'Baca petunjuk dahulu.' }; }
], k: [
  () => { const c = dt(ambil([1, 10]), { n: 3 }), [a, b, d] = urut(c); return { q: 'Pilih semua ayat yang betul.', g: pg(c), betul: [`${d[0]} paling banyak`, `${b[0]}: ${un(c, b[1] * c.k)}`], silap: [`${b[0]} paling sedikit`, `${a[0]}: ${un(c, c.k === 10 ? a[1] : a[1] + 1)}`], t: 'Baca petunjuk. Semak setiap ayat.' }; },
  () => { const c = dt(ambil([1, 10]), { n: 4 }), u = urut(c), i = R(1, 2); return { q: `Saya lebih daripada ${u[i - 1][0]}. Saya kurang daripada ${u[i + 1][0]}. Siapakah saya?`, g: pg(c), tetap: c.D.map(x => x[0]), a: u[i][0], w: [i - 1, i, i + 1].map(j => `${u[j][0]} ${u[j][1]}`).join(', ') + ' simbol', t: 'Cari bilangan di tengah.' }; },
  () => { const c = dt(10, { n: 4 }), v = urut(c)[R(1, 2)][1], n = c.D.filter(x => x[1] > v).length; return { q: `Ada berapa baris yang <b>lebih daripada ${un(c, v * 10)}</b>?`, g: pk(c), a: n, w: c.D.filter(x => x[1] > v).map(x => `${x[0]} ${un(c, x[1] * 10)}`).join(', '), t: `${un(c, v * 10)} ialah ${v} simbol.` }; }
] },
/* 6. Selesaikan */
{ m: [
  () => { const c = dt(1, { m: 7 }), [i, j] = ambil(J(0, c.D.length - 1), 2); return { q: `Jumlah ${c.D[i][0]} dan ${c.D[j][0]}?`, g: pg(c), f: fU(c), a: nl(c, i) + nl(c, j), w: `${nl(c, i)} + ${nl(c, j)} = ${nl(c, i) + nl(c, j)}`, t: 'Kira simbol dua baris itu.' }; },
  () => { const c = dt(1), u = urut(c), [a, b] = [u[0], u[R(1, u.length - 1)]]; return { q: `Beza ${b[0]} dengan ${a[0]}?`, g: pg(c), f: fU(c), a: b[1] - a[1], w: `${b[1]} − ${a[1]} = ${b[1] - a[1]}`, t: 'Kira simbol yang lebih.' }; },
  () => { const c = dt(10), [i, j] = ambil(J(0, c.D.length - 1), 2), v = nl(c, i) + nl(c, j); return { q: `Jumlah ${c.D[i][0]} dan ${c.D[j][0]}?`, g: pg(c), a: un(c, v), p: px(v, [v / 10, v + 10, v - 10, v + 20]).map(x => un(c, x)), w: `${c.D[i][1] + c.D[j][1]} simbol: ${un(c, v)}`, t: 'Kira sepuluh-sepuluh.' }; }
], s: [
  () => { const c = dt(10), u = urut(c), a = u[0], b = u[R(1, u.length - 1)], d = b[1] - a[1]; return { q: `${b[0]} lebih berapa daripada ${a[0]}?`, g: pg(c), f: fU(c), a: d * 10, w: [`Lebih ${d} simbol`, `${J(1, d).map(i => i * 10).join(', ')}: ${un(c, d * 10)}`], t: 'Kira simbol yang lebih.' }; },
  () => { const c = dt(1, { n: 3, m: 7 }), v = c.D.map(x => x[1]), s = v.reduce((a, b) => a + b); return { q: 'Jumlah semuanya?', g: pg(c), f: fU(c), a: s, w: `Kira semua simbol: ${s}`, t: 'Kira semua simbol.' }; },
  () => { const c = dt(10, { n: 3, m: 4 }), s = c.D.reduce((a, b) => a + b[1], 0); return { q: 'Jumlah semuanya?', g: pg(c), f: fU(c), a: s * 10, w: [`Ada ${s} simbol`, `${s} simbol: ${un(c, s * 10)}`], t: 'Kira semua simbol sepuluh-sepuluh.' }; },
  () => { const c = dt(10, { n: 4, sama: R(0, 1) }), [i, j] = ambil([0, 1, 2, 3], 2), a = c.D[i], b = c.D[j], T = ['lebih', 'sama banyak', 'kurang']; return { q: `Banding ${a[0]} dengan ${b[0]}. ${a[0]} ialah`, g: pg(c), tetap: T, a: a[1] > b[1] ? T[0] : a[1] < b[1] ? T[2] : T[1], w: `${a[0]} ${un(c, a[1] * 10)}, ${b[0]} ${un(c, b[1] * 10)}`, t: 'Kira simbol dua baris itu.' }; }
], k: [
  () => { const c = dt(ambil([1, 10])), u = urut(c), a = u[0], b = u[u.length - 1], d = b[1] - a[1]; return { q: `${a[0]} perlu berapa lagi supaya sama banyak dengan ${b[0]}?`, g: pg(c), f: fU(c), a: d * c.k, w: [`Kurang ${d} simbol`, `${a[1] * c.k} + ${d * c.k} = ${b[1] * c.k}`], t: 'Kira simbol yang kurang.' }; },
  () => { const c = dt(ambil([1, 10]), { n: 3, m: 5 }), i = R(0, 2), L = c.D.filter((_, j) => j !== i), s = L[0][1] + L[1][1]; return { q: `Jumlah semua <b>kecuali ${c.D[i][0]}</b>?`, g: pg(c), f: fU(c), a: s * c.k, w: [`Kira ${L[0][0]} dan ${L[1][0]}`, `${L[0][1] * c.k} + ${L[1][1] * c.k} = ${s * c.k}`], t: `Jangan kira ${c.D[i][0]}.` }; },
  () => { const c = dt(10, { n: 3 }), P = [[0, 1], [0, 2], [1, 2]].map(([a, b]) => [`${c.D[a][0]} dan ${c.D[b][0]}`, c.D[a][1] + c.D[b][1]]), i = R(0, 2); return { q: `Dua baris mana jumlahnya <b>${un(c, P[i][1] * 10)}</b>?`, g: pk(c), a: P[i][0], p: P.filter((_, j) => j !== i).map(x => x[0]), w: `${P[i][1]} simbol: ${un(c, P[i][1] * 10)}`, t: `${un(c, P[i][1] * 10)} ialah ${P[i][1]} simbol.` }; }
] }
  ];
});
