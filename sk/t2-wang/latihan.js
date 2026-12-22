'use strict';
/* Tahun 2 · Bab 4: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Nilai wang dikira dalam sen; harga gandaan 10 sen. */
latihan(({ R, ambil, px, kocok }) => {
  const NM = ['Aina', 'Wei Jie', 'Kavitha', 'Danish', 'Mei Ling', 'Arif', 'Devi', 'Siti', 'Raju', 'Jalil'];
  const NT = [100, 50, 20, 10, 5, 1], WRN = { 1: 'biru', 5: 'hijau', 10: 'merah', 20: 'jingga', 100: 'ungu' }, NR = n => HRF[n] + ' ringgit';
  // nilai untuk petak jawapan: tanpa RM
  const d2 = s => s % 100 ? `${Math.floor(s / 100)}.${String(s % 100).padStart(2, '0')}` : String(s / 100);
  // pecah kepada wang kertas dan syiling, daripada nilai besar
  const pch = (s, N = [5000, 2000, 1000, 500, 100, 50, 20, 10, 5]) => N.flatMap(v => { const n = Math.floor(s / v); s -= n * v; return Array(n).fill(v); });
  const wang = (a, k = a.length > 6 ? 1.15 : a.length > 3 ? 1.35 : 1.9) => `<div class="lgk" role="img" aria-label="${a.map(namaW)}">${a.map(v => wg(v, k)).join('')}</div>`;
  const S = (a, b, l = 10) => R(a * 100, b * 100, l); // nilai rawak dalam sen
  const lzm = (o, h = 300) => o.svg.replace('<svg class="lz"', `<svg class="lz" style="height:${h}px;width:auto;max-width:100%"`);
  const BRG = [['hamper', 'bakul buah'], ['buku', 'buku'], ['beg', 'beg'], ['kamus', 'kamus'], ['pen', 'set pen'], ['kek', 'kek'], ['mainan', 'patung beruang'], ['kereta', 'kereta mainan'], ['raket', 'raket'], ['tshirt', 'baju'], ['kep', 'topi'], ['selipar', 'selipar'], ['seluar', 'seluar']].map(([k, n]) => ({ g: s => G[k](s), n }));
  const MRH = BRG.filter(b => ['buku', 'set pen', 'kereta mainan', 'topi'].includes(b.n)), MHL = BRG.filter(b => ['bakul buah', 'beg', 'kamus', 'kek', 'patung beruang', 'raket', 'baju'].includes(b.n)); // murah dan mahal
  const rak = (B, H, s = 1.15) => `<div class="baris" style="gap:22px;align-items:flex-end">${B.map((b, i) => brg(b.g(s), H[i] === null ? '?' : typeof H[i] === 'number' ? rs(H[i]) : H[i])).join('')}</div>`;
  const AB = (a, b) => ['A', 'B'].map((t, i) => `<div style="display:flex;align-items:center;gap:14px;padding:0 20px"><span class="lb" style="font-size:36px;min-width:62px;background:#FFE27A">${t}</span>${[a, b][i]}</div>`).join('');
  const jad = (K, B) => `<table class="jd" style="border-spacing:6px"><tr>${K.map(x => `<th style="min-width:180px">${x}</th>`).join('')}</tr>${B.map(b => `<tr>${b.map(x => `<td style="background:#EEF3FA;font-size:30px">${x}</td>`).join('')}</tr>`).join('')}</table>`;
  // tolak wang: keping terakhir dipangkah
  const pangkah = (a, x) => `<div class="lgk">${a.map((v, i) => `<span style="position:relative;display:grid;${x.includes(i) ? 'opacity:.55' : ''}">${wg(v, a.length > 6 ? 1.15 : 1.35)}${x.includes(i) ? '<svg viewBox="0 0 100 60" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><path d="M4 56 96 4" stroke="#D62839" stroke-width="7"/></svg>' : ''}</span>`).join('')}</div>`;
  const RMI = 'RM {0}';
  const bawaT = (a, b) => a % 100 + b % 100 >= 100;
  const psg = (bw, had = 9800) => { let a, b; do { a = S(11, 69); b = S(8, 60); } while (a + b > had || bawaT(a, b) !== bw || a % 100 === 0 || b % 100 === 0 || (a + b) % 100 === 0); return [a, b]; };
  const unik = K => new Set(K.map(k => k[1])).size === K.length;

  return [
/* 1. Kenali Wang */
{ m: [
  () => { const n = ambil(NT); return { q: 'Wang ini bernilai berapa?', g: nota(n, 3.4), a: NR(n), p: ambil(NT.filter(x => x !== n), 2).map(NR) }; },
  () => { const n = ambil([1, 5, 10, 20, 100]), g = `<svg width="380" height="210" viewBox="0 0 112 62" role="img" aria-label="Wang RM${n} tanpa warna"><rect x="2" y="2" width="108" height="58" rx="9" fill="#E4E9F0" stroke="${DK}" stroke-width="1.5"/><circle cx="56" cy="31" r="25" fill="#fff"/><text x="56" y="43" text-anchor="middle" font-size="${n > 99 ? 28 : 33}" font-weight="900" fill="${DK}">${n}</text></svg>`; return { q: `Apakah warna wang RM${n}?`, g, a: WRN[n], p: ambil([1, 5, 10, 20, 100].filter(x => x !== n), 3).map(x => WRN[x]) }; },
  () => { const n = ambil([5, 10, 20, 50]); return { q: 'Berapakah nilai syiling ini?', g: syil(n, 4).replace('<svg ', '<svg style="overflow:visible" '), f: '{0} sen', a: n }; },
  () => { const [n, a, b] = ambil(NT, 3); return { q: `Pilih ${NR(n)}.`, a: nota(n, 1.7), p: [nota(a, 1.7), nota(b, 1.7)] }; }
], s: [
  () => ({ q: 'Susun daripada nilai paling kecil.', susun: ambil(NT, 4).sort((a, b) => a - b).map(n => nota(n, 1.25)) }),
  () => ({ q: 'Padankan wang dengan nilainya.', pasang: [...ambil([5, 10, 20, 50], 2).map(n => [syil(n, 1.3), HRF[n] + ' sen']), ...ambil(NT, 2).map(n => [nota(n, 1.2), NR(n)])] }),
  () => { const [v, B, X] = ambil([[1000, [500, 100, 50, 20], [2000, 5000, 10000]], [2000, [1000, 500, 100, 50], [5000, 10000]], [5000, [2000, 1000, 500], [10000, 5000]], [100, [50, 20, 10, 5], [500, 1000]]]); return { q: `Pilih semua wang yang nilainya kurang daripada ${rs(v)}.`, betul: ambil(B, 3).map(x => wg(x, 1.4)), silap: ambil(X, 2).map(x => wg(x, 1.4)) }; },
  () => ({ q: 'Pilih semua wang yang ada di Malaysia.', betul: ambil(['RM1', 'RM5', 'RM10', 'RM20', 'RM50', 'RM100', '5 sen', '10 sen', '20 sen', '50 sen'], 3), silap: ambil(['RM3', 'RM30', 'RM40', 'RM60', '15 sen', '30 sen', '40 sen'], 2) }),
  () => { const n = R(2, 5), x = R(2, 4), a = ambil([5, 10, 20, 50], 1)[0], L = kocok([...Array(n).fill(0).map(() => ambil([100, 500, 1000, 2000])), ...Array(x).fill(a)]); return { q: 'Berapa keping wang kertas? Berapa keping syiling?', g: wang(L), f: 'kertas {0} &nbsp; syiling {1}', a: [n, x], w: 'Wang kertas ada nilai ringgit. Syiling ada nilai sen.' }; }
], k: [
  () => { const i = R(1, 4), N = [1, 5, 10, 20, 50, 100]; return { q: `Saya wang kertas. Nilai saya lebih daripada RM${N[i - 1]} dan kurang daripada RM${N[i + 1]}. Siapakah saya?`, a: `RM${N[i]}`, p: N.filter((_, k) => Math.abs(k - i) === 1).map(rm), w: `RM${N[i - 1]}, RM${N[i]}, RM${N[i + 1]}` }; },
  () => { const [k, h, n] = ambil([[2, 100, 50], [5, 100, 20], [10, 100, 10], [2, 20, 10], [2, 10, 5], [5, 50, 10], [4, 20, 5], [10, 50, 5]]); return { q: `${k} keping wang yang sama jumlahnya RM${h}. Wang apakah itu?`, a: nota(n, 1.7), p: ambil(NT.filter(x => x !== n && x < h), 2).map(x => nota(x, 1.7)).concat(h === 10 ? [nota(10, 1.7)] : []).slice(0, 2), w: `${k} × RM${n} = RM${h}`, t: `${k} darab berapa jadi ${h}?` }; }
] },
/* 2. Nilai Wang */
{ m: [
  () => { const a = [ambil([5000, 2000, 1000]), ...ambil([1000, 500, 100, 100], R(1, 3))].sort((x, y) => y - x); return { q: 'Berapakah jumlah wang ini?', g: wang(a), f: RMI, a: jumW(a) / 100, t: 'Mula dengan nilai paling besar.' }; },
  () => { const a = ambil([50, 20, 20, 10, 10, 5], R(2, 4)).sort((x, y) => y - x); if (jumW(a) >= 100) a.shift(); return { q: 'Berapakah jumlah syiling ini?', g: wang(a, 1.9), f: '{0} sen', a: jumW(a), t: 'Mula dengan nilai paling besar.' }; },
  () => { const s = R(1, 9) * 10; return { q: `${s} sen = ?`, a: `RM0.${s}`, p: [`RM${s}`, `RM${s / 10}.00`, `RM0.0${s / 10}`], w: '100 sen = RM1. Kurang 100 sen: RM0', t: 'Kurang daripada RM1.' }; },
  () => { const r = R(11, 95), c = R(1, 9) * 10, s = r * 100 + c, t = r % 10 * 10 + Math.floor(r / 10); return { q: `Mana RM${r}.${c}?`, a: sebutW(s), p: px(sebutW(s), [sebutW(c * 100 + r), sebutW(r * 100 + c / 10), sebutW(t * 100 + c)], 2) }; }
], s: [
  () => { const s = R(11, 89) * 100 + R(1, 19) * 5, a = pch(s); return { q: 'Berapakah jumlah wang ini?', g: wang(a), f: RMI, a: d2(s), w: [`Wang kertas: ${rs(s - s % 100)}`, `Syiling: ${s % 100} sen`], t: 'Kira wang kertas dahulu.' }; },
  () => { const s = R(11, 95) * 100 + R(1, 19) * 5; return { q: `Tulis dalam angka:<br>${sebutW(s)}`, f: RMI, a: d2(s), w: s % 100 < 10 ? `${s % 100} sen ditulis 0${s % 100}` : `Ringgit . sen: ${rs(s)}`, t: 'Titik di antara ringgit dan sen.' }; },
  () => { const s = R(11, 98) * 100 + R(1, 9) * 10; return { q: 'Berapakah nilai pada abakus?', g: `<div>${abk(dgt(s)).replace('width="330" height="218"', 'width="440" height="281"').replace('aria-label="Abakus"', `aria-label="Abakus ${dgt(s)}"`)}<div style="display:flex;justify-content:space-around;font-size:28px;font-weight:900">ringgit<span>sen</span></div></div>`, f: RMI, a: d2(s), w: ['Manik atas 5. Manik bawah 1.', sebutW(s)], t: 'Kiri titik ringgit. Kanan titik sen.' }; },
  () => { const [h, n] = ambil([[100, 50], [100, 20], [100, 10], [50, 10], [50, 5], [20, 5], [20, 10], [10, 5], [10, 1], [5, 1]]); return { q: `Berapa keping RM${n} sama nilai dengan RM${h}?`, g: `${nota(h, 1.9)}<span class="tmb">=</span>${nota(n, 1.4)}`, f: '{0} keping', a: h / n, w: `${h / n} × RM${n} = RM${h}`, t: `Bilang RM${n} sampai RM${h}.` }; },
  () => { const [a, b] = ambil([1, 2, 5, 6], 2), K = [a * 1000 + b * 100, b * 1000 + a * 100, a * 1000 + b * 10]; return { q: 'Padankan wang dengan nilainya.', pasang: K.map(s => [wang(pch(s), .95), rs(s)]), t: 'Kira wang kertas dahulu.' }; }
], k: [
  () => { const n = ambil([50, 20, 10, 5]), r = R(12, 49), x = ambil(NT.filter(z => z !== n && z < 100), 2); return { q: `Tambah satu wang supaya jumlahnya RM${r + n}. Wang mana?`, g: wang(pch(r * 100)), a: nota(n, 1.4), p: x.map(z => nota(z, 1.4)), w: [`Sekarang RM${r}`, `RM${r + n} − RM${r} = RM${n}`], t: 'Kira wang dalam gambar dahulu.' }; },
  () => { const r = ambil([R(16, 19), R(26, 48), R(61, 99)]), a = pch(r * 100); return { q: `Bayar RM${r} dengan bilangan wang kertas paling sedikit. Berapa keping?`, f: '{0} keping', a: a.length, w: a.map(v => rs(v)).join(' + '), t: 'Guna nilai paling besar dahulu.' }; },
  () => { const r = R(2, 9), c = 5, u = R(0, 1); return { q: `${ambil(NM)} menulis ${kataTeks(r)} ringgit ${kataTeks(u ? c : c * 10)} sen sebagai ${u ? `RM${r}.50` : `RM${r}.05`}. Tulis yang betul.`, f: RMI, a: u ? `${r}.05` : `${r}.50`, w: u ? 'lima sen: tulis 05 selepas titik' : 'lima puluh sen: tulis 50 selepas titik', t: 'Dua digit selepas titik.' }; }
] },
/* 3. Tambah Wang */
{ m: [
  () => { const [a, b] = [R(1, 5) * 10, R(1, 4) * 10]; return { q: `RM${a} + RM${b} = ?`, lebar: true, g: wang(pch(a * 100), 1.3) + '<span class="tmb">+</span>' + wang(pch(b * 100), 1.3), f: RMI, a: a + b }; },
  () => { const [a, b] = psg(false); return { q: `${rs(a)} + ${rs(b)} = ?`, g: lzm(tambah(RS, a, b), 230), f: RMI, a: d2(a + b), t: 'Tambah sen dahulu.' }; },
  () => { const a = R(2, 8) * 1000 + R(1, 9) * 100, b = R(2, 9) * 100, B = [ambil(MHL), ambil(MRH)]; return { q: 'Berapakah jumlah harga?', g: rak(B, [a, b], 1.3), f: RMI, a: (a + b) / 100, w: `${rs(a)} + ${rs(b)} = ${rs(a + b)}` }; },
  () => { const r = R(11, 88), c = R(1, 4) * 10, e = R(1, 5) * 10, s = r * 100 + c; return { q: `${rs(s)} + ${e} sen = ?`, a: rs(s + e), p: px(rs(s + e), [rs(s + e * 100 > 9999 ? s + 1000 : s + e * 100), rs(s + e / 10), rs(s + e + 100), rs(s + e + 10)]), w: `${c} sen + ${e} sen = ${c + e} sen`, t: `${e} sen = RM0.${e}` }; }
], s: [
  () => { const [a, b] = psg(true); return { q: `${rs(a)} + ${rs(b)} = ?`, g: lzm(tambah(RS, a, b), 230), f: RMI, a: d2(a + b), w: [`${a % 100} sen + ${b % 100} sen = ${a % 100 + b % 100} sen`, `${a % 100 + b % 100} sen = ${rs(a % 100 + b % 100)}`], t: '100 sen = RM1.' }; },
  () => { const a = S(5, 25), b = S(5, 25), c = R(5, 30) * 100; return { q: `${rs(a)} + ${rs(b)} + ${rs(c)} = ?`, f: RMI, a: d2(a + b + c), w: [`${rs(a)} + ${rs(b)} = ${rs(a + b)}`, `${rs(a + b)} + ${rs(c)} = ${rs(a + b + c)}`], t: 'Tambah dua dahulu.' }; },
  () => { const B = ambil(BRG, 3), H = [S(10, 30), S(8, 25), S(12, 30)], [i, j] = ambil([[0, 1], [1, 2], [0, 2]]), h = H[i] + H[j]; return { q: `Berapakah jumlah harga ${B[i].n} dan ${B[j].n}?`, lebar: true, g: rak(B, H), a: rs(h), p: px(rs(h), [h + 100, h - 100, h + 1000, h + 10].map(rs)), w: `${rs(H[i])} + ${rs(H[j])} = ${rs(h)}` }; },
  () => { let K; do K = [0, 1, 2].map(() => { const [a, b] = psg(false); return [`${rs(a)} + ${rs(b)}`, rs(a + b)]; }); while (!unik(K)); return { q: 'Padankan dengan jawapannya.', pasang: K }; }
], k: [
  () => { const h = R(5, 9) * 1000, a = S(12, 44); return { q: 'Isi nilai yang hilang.', f: `<span>${rs(a)} + RM</span> {0} <span>= ${rs(h)}</span>`, a: d2(h - a), w: `${rs(h)} − ${rs(a)} = ${rs(h - a)}`, t: 'Tolak untuk cari nilai itu.' }; },
  () => { let a, b; do [a, b] = psg(true); while ((a + b) % 100 < 10); const r = Math.floor(a / 100) + Math.floor(b / 100); return { q: `${ambil(NM)} mengira ${rs(a)} + ${rs(b)}. Jawapannya ${rs(r * 100 + (a + b) % 100)}. Tulis jawapan yang betul.`, f: RMI, a: d2(a + b), w: [`${a % 100} sen + ${b % 100} sen = ${a % 100 + b % 100} sen = ${rs(a % 100 + b % 100)}`, `RM${r} + ${rs(a % 100 + b % 100)} = ${rs(a + b)}`], t: 'Adakah 100 sen dibawa?' }; },
  () => { const h = 5000; let H; do { const x = S(12, 24, 50); H = [x, h - x, S(10, 38, 50), S(10, 38, 50)]; } while (new Set(H).size < 4 || H.flatMap((a, i) => H.slice(i + 1).map(b => a + b)).filter(s => s === h).length > 1); const B = ambil(BRG, 4), n = B.map((b, i) => `${b.n} ${rs(H[i])}`); return { q: 'Pilih dua barang yang jumlah harganya tepat RM50.', betul: n.slice(0, 2), silap: n.slice(2), t: 'Cuba tambah sen dahulu.' }; }
] },
/* 4. Tolak Wang */
{ m: [
  () => { const a = kocok([5000, 2000, 1000, 1000, 500, 500, 100, 100]).slice(0, R(4, 6)).sort((x, y) => y - x), x = ambil(a.map((_, i) => i), R(1, 2)), t = jumW(x.map(i => a[i])), h = jumW(a); return { q: 'Kira wang yang tinggal.', g: pangkah(a, x), f: `<span>${rs(h)} − ${rs(t)} = RM</span> {0}`, a: (h - t) / 100, t: 'Wang berpangkah sudah dikeluarkan.' }; },
  () => { let a, b; do { a = R(21, 99); b = R(11, 88); } while (a - b < 5 || a % 10 < b % 10); return { q: `RM${a} − RM${b} = ?`, g: lzm(tolak(RM, a, b), 230), f: RMI, a: a - b }; },
  () => { let a, b; do { a = S(31, 99); b = S(11, 80); } while (a - b < 500 || a % 100 <= b % 100 || b % 100 === 0); return { q: `${rs(a)} − ${rs(b)} = ?`, g: lzm(tolak(RS, a, b), 240), f: RMI, a: d2(a - b), t: 'Tolak sen dahulu.' }; },
  () => { const h = ambil([10, 20, 50]), v = R(h === 50 ? 21 : 3, h - 1), b = ambil(v > 20 ? MHL : MRH), n = ambil(NM); return { q: `${n} beli ${b.n}. Dia bayar RM${h}. Berapakah bakinya?`, g: rak([b], [v * 100], 1.5) + nota(h, 1.6), a: rm(h - v), p: px(rm(h - v), [h + v, h - v + 1, h - v - 1, h - v + 2].map(rm)), w: `RM${h} − RM${v} = RM${h - v}` }; }
], s: [
  () => { const a = R(3, 9) * 1000, b = R(11, a / 100 - 4) * 100 + R(1, 9) * 10; return { q: `${rs(a)} − ${rs(b)} = ?`, g: lzm(tolak(RS, a, b), 280), f: RMI, a: d2(a - b), w: [`${rs(a)} = ${rs(a - 100)} dan 100 sen`, `${rs(a)} − ${rs(b)} = ${rs(a - b)}`], t: 'Sen tidak cukup? Tukar RM1.' }; },
  () => { const a = R(6, 10) * 1000, b = R(11, 30) * 100, c = S(5, 25); return { q: `${rs(a)} − ${rs(b)} − ${rs(c)} = ?`, f: RMI, a: d2(a - b - c), w: [`${rs(a)} − ${rs(b)} = ${rs(a - b)}`, `${rs(a - b)} − ${rs(c)} = ${rs(a - b - c)}`], t: 'Tolak dua kali.' }; },
  () => { const B = ambil(MHL, 2); let a, b; do { a = S(20, 95); b = S(12, 60); } while (a - b < 300); const u = R(0, 1); return { q: 'Berapakah beza harga?', g: u ? rak(B, [a, b], 1.4) : rak(B, [b, a], 1.4), f: RMI, a: d2(a - b), w: `${rs(a)} − ${rs(b)} = ${rs(a - b)}`, t: 'Harga besar tolak harga kecil.' }; },
  () => { let K; do K = [0, 1, 2].map(() => { const a = R(3, 9) * 1000, b = S(5, 25); return [`${rs(a)} − ${rs(b)}`, rs(a - b)]; }); while (!unik(K)); return { q: 'Padankan dengan jawapannya.', pasang: K }; }
], k: [
  () => { const a = S(11, 45), b = S(11, 45); return { q: `${ambil(NM)} belanja ${rs(a)}. Baki wangnya ${rs(b)}. Berapakah wangnya pada mulanya?`, f: RMI, a: d2(a + b), w: `${rs(a)} + ${rs(b)} = ${rs(a + b)}`, t: 'Campur semula wang yang dibelanja.' }; },
  () => { const B = ambil(MRH, 2), a = S(5, 22), b = S(5, 22); return { q: `${ambil(NM)} beli kedua-dua barang ini. Dia bayar RM50. Berapakah bakinya?`, g: rak(B, [a, b], 1.4), f: RMI, a: d2(5000 - a - b), w: [`${rs(a)} + ${rs(b)} = ${rs(a + b)}`, `RM50 − ${rs(a + b)} = ${rs(5000 - a - b)}`], t: 'Cari jumlah harga dahulu.' }; },
  () => { const a = R(3, 9) * 10, r = R(11, a - 5), c = R(1, 9) * 10, b = r * 100 + c; return { q: `${ambil(NM)} mengira RM${a} − ${rs(b)}. Jawapannya ${rs((a - r) * 100 + 100 - c)}. Tulis jawapan yang betul.`, f: RMI, a: d2(a * 100 - b), w: [`RM${a} = RM${a - 1} dan 100 sen`, `RM${a} − ${rs(b)} = ${rs(a * 100 - b)}`], t: 'RM1 sudah ditukar kepada sen.' }; }
] },
/* 5. Darab Wang */
{ m: [
  () => { const v = ambil([1, 5, 10, 20]), k = R(2, v === 20 ? 4 : 6); return { q: `${k} × RM${v} = ?`, g: wang(Array(k).fill(v * 100)), f: RMI, a: k * v, t: `Bilang RM${v} setiap kali.` }; },
  () => { const a = R(2, 9), v = R(2, 5); return { q: `${a} × RM${v} = ?`, a: rm(a * v), p: px(rm(a * v), [a * v + v, a * v - v, a + v, a * v + 1].map(rm)), t: `Ingat sifir ${v}.` }; },
  () => { const v = R(2, 9), u = R(0, 1); return { q: `${u ? `10 × RM${v}` : `${v} × RM10`} = ?`, f: RMI, a: v * 10, t: 'Bilang sepuluh-sepuluh.' }; },
  () => { const b = ambil(MRH), k = R(2, 3), v = R(2, 9); return { q: `Harga satu ${b.n} RM${v}. Berapakah harga ${k}?`, g: Array(k).fill(brg(b.g(1.2), rm(v))).join(''), f: RMI, a: k * v, w: `${k} × RM${v} = RM${k * v}` }; }
], s: [
  () => { const a = R(3, 9), v = R(3, 9); return { q: 'Isi nombor yang hilang.', f: `{0} <span>× RM${v} = RM${a * v}</span>`, a, w: `${a} × RM${v} = RM${a * v}`, t: `Ingat sifir ${v}.` }; },
  () => { const k = R(3, 5), v = R(6, 9); return { q: 'Tulis sebagai darab. Berapakah jumlahnya?', f: `<span>${Array(k).fill(rm(v)).join(' + ')} =</span> {0} <span>× RM${v} = RM</span> {1}`, a: [k, k * v], w: `${k} kali RM${v}` }; },
  () => { const v = R(3, 9), K = ambil([2, 3, 4, 5, 6, 7, 8, 9], 4); return { q: 'Padankan dengan jawapannya.', pasang: K.map(k => [`${k} × RM${v}`, rm(k * v)]) }; },
  () => { const b = ambil(MRH), k = R(4, 10), v = R(6, 9); return { q: `${ambil(NM)} beli ${k} ${b.n}. Berapakah jumlah harga?`, g: brg(b.g(2.2), `RM${v} satu`), f: RMI, a: k * v, w: `${k} × RM${v} = RM${k * v}` }; }
], k: [
  () => { const [b, c] = ambil(MRH, 2), k = R(2, 5), v = R(3, 9), h = R(2, 4), w = R(3, 8); return { q: `Berapakah jumlah harga ${k} ${b.n} dan ${h} ${c.n}?`, g: rak([b, c], [v * 100, w * 100], 1.4), f: RMI, a: k * v + h * w, w: [`${k} × RM${v} = RM${k * v}, ${h} × RM${w} = RM${h * w}`, `RM${k * v} + RM${h * w} = RM${k * v + h * w}`], t: 'Darab setiap barang dahulu.' }; },
  () => { let a, b, c, d; do { a = R(3, 9); b = R(3, 9); c = R(3, 9); d = R(3, 9); } while (a === c || b === d || a * b === c * d || (a > c) === (b > d)); return { q: 'Bungkusan mana lebih murah?', lebar: true, g: AB(`<span class="nw" style="font-size:36px;font-weight:900">${a} pen, RM${b} satu</span>`, `<span class="nw" style="font-size:36px;font-weight:900">${c} pen, RM${d} satu</span>`), tetap: ['A', 'B'], a: a * b < c * d ? 'A' : 'B', w: [`A: ${a} × RM${b} = RM${a * b}`, `B: ${c} × RM${d} = RM${c * d}`], t: 'Kira harga setiap bungkusan.' }; },
  () => { const k = R(3, 9), v = R(3, 9), h = Math.ceil((k * v + 1) / 10) * 10 + ambil([0, 10]); return { q: `${ambil(NM)} beli ${k} buku. Harga satu buku RM${v}. Dia bayar RM${h}. Berapakah bakinya?`, f: RMI, a: h - k * v, w: [`${k} × RM${v} = RM${k * v}`, `RM${h} − RM${k * v} = RM${h - k * v}`], t: 'Cari jumlah harga dahulu.' }; }
] },
/* 6. Bahagi Wang */
{ m: [
  () => { let v, k, q; do { v = ambil([1, 5, 10, 20]); k = R(2, 4); q = R(1, 2); } while (v * k * q > 100); return { q: `${k} orang kongsi sama banyak. Setiap orang dapat berapa?`, g: wang(Array(k * q).fill(v * 100)), f: `<span>RM${k * q * v} ÷ ${k} = RM</span> {0}`, a: q * v, t: 'Agih satu demi satu.' }; },
  () => { const b = R(2, 5), q = R(2, 9); return { q: `RM${b * q} ÷ ${b} = ?`, a: rm(q), p: px(rm(q), [q + 1, q - 1, b * q - b, q + 2].map(rm)), w: `${b} × RM${q} = RM${b * q}`, t: `${b} × ? = ${b * q}` }; },
  () => { const q = R(2, 9); return { q: `RM${q * 10} ÷ 10 = ?`, g: wang(Array(q).fill(1000)), f: RMI, a: q, w: `10 × RM${q} = RM${q * 10}`, t: `10 × ? = ${q * 10}` }; }
], s: [
  () => { const b = R(3, 9), q = R(3, 9); return { q: 'Isi nombor yang hilang.', f: `<span>RM${b * q} ÷</span> {0} <span>= RM${q}</span>`, a: b, w: `${b} × RM${q} = RM${b * q}`, t: `? × ${q} = ${b * q}` }; },
  () => { const k = R(3, 9), v = R(3, 9), x = ambil([['kilogram durian', 'durian'], ['kilogram mangga', 'mangga'], ['kilogram rambutan', 'rambutan']]); return { q: `Harga ${k} ${x[0]} ialah RM${k * v}. Berapakah harga 1 kilogram?`, g: G[x[1]](2.4), f: RMI, a: v, w: `RM${k * v} ÷ ${k} = RM${v}`, t: 'Kongsi harga sama banyak.' }; },
  () => { const b = R(3, 9), K = ambil([2, 3, 4, 5, 6, 7, 8, 9], 4); return { q: 'Padankan dengan jawapannya.', pasang: K.map(q => [`RM${b * q} ÷ ${b}`, rm(q)]) }; },
  () => { const b = ambil(MRH), v = R(3, 9), k = R(3, 9); return { q: `${ambil(NM)} ada RM${k * v}. Berapa ${b.n} boleh dibeli?`, g: brg(b.g(2.2), `RM${v} satu`), f: `{0} ${b.n}`, a: k, w: `${k} × RM${v} = RM${k * v}`, t: `Berapa RM${v} dalam RM${k * v}?` }; }
], k: [
  () => { let a, p, b, q; do { a = R(2, 6); p = R(2, 9); b = R(2, 6); q = R(2, 9); } while (a === b || p === q || a * p === b * q || (a * p > b * q) === (p > q)); return { q: 'Dalam bungkusan mana, harga satu pen lebih murah?', lebar: true, g: AB(`<span class="nw" style="font-size:36px;font-weight:900">${a} pen, RM${a * p}</span>`, `<span class="nw" style="font-size:36px;font-weight:900">${b} pen, RM${b * q}</span>`), tetap: ['A', 'B'], a: p < q ? 'A' : 'B', w: [`A: RM${a * p} ÷ ${a} = RM${p}`, `B: RM${b * q} ÷ ${b} = RM${q}`], t: 'Cari harga satu pen dahulu.' }; },
  () => { const k = R(3, 6), q = R(5, 9), x = R(2, k * q - 3); return { q: `Hasil jualan pagi RM${x}. Hasil jualan petang RM${k * q - x}. Hasil dikongsi ${k} orang sama banyak. Seorang dapat berapa?`, f: RMI, a: q, w: [`RM${x} + RM${k * q - x} = RM${k * q}`, `RM${k * q} ÷ ${k} = RM${q}`], t: 'Cari jumlah hasil dahulu.' }; },
  () => { const k = R(3, 9), q = R(4, 9); return { q: `${k} adik-beradik kongsi duit raya sama banyak. Setiap orang dapat RM${q}. Berapakah duit raya semuanya?`, f: RMI, a: k * q, w: [`RM ? ÷ ${k} = RM${q}`, `${k} × RM${q} = RM${k * q}`], t: 'Guna darab.' }; }
] },
/* 7. Celik Wang */
{ m: [
  () => { const [t, j] = ambil([['Simpan wang dahulu, kemudian belanja.', 1], ['Belanja semua wang untuk mainan.', 0], ['Beli barang yang perlu sahaja.', 1], ['Pinjam wang kawan untuk beli mainan.', 0], ['Rancang sebelum membeli barang.', 1], ['Belanja lebih daripada wang yang ada.', 0], ['Banding harga sebelum membeli.', 1], ['Beli barang yang sudah ada di rumah.', 0]]); return { q: `${t}<br>Bijak atau tidak?`, g: ambil([G.tabung, G.dompet])(2.4), tetap: ['Bijak', 'Tidak bijak'], a: j ? 'Bijak' : 'Tidak bijak' }; },
  () => { const h = ambil([200, 300, 500]), s = R(5, h / 10 - 5) * 10; return { q: `${ambil(NM)} dapat duit raya RM${h}. Dia simpan RM${s}. Berapakah bakinya?`, g: G.tabung(2.4), f: RMI, a: h - s, w: `RM${h} − RM${s} = RM${h - s}` }; },
  () => ({ q: ambil(['Di manakah tempat paling selamat untuk menyimpan wang yang banyak?', 'Wang tabung sudah penuh. Di manakah patut disimpan?']), a: 'akaun bank', p: ambil(['bawah bantal', 'dalam beg sekolah', 'atas meja', 'dalam poket baju'], 2) }),
  () => { const [a, b] = [R(5, 30) * 10, R(5, 30) * 10]; return { q: 'Berapakah jumlah simpanan?', g: jad(['Bulan', 'Simpanan'], [['Mac', rm(a)], ['April', rm(b)]]), f: RMI, a: a + b, w: `RM${a} + RM${b} = RM${a + b}` }; }
], s: [
  () => { let h, s, b, d, m; do { h = ambil([200, 300, 400, 500]); s = h / 2 + R(0, 4) * 10; b = R(2, 5) * 10; d = R(1, 2) * 10; m = h - s - b - d; } while (m < 20 || m > 120); return { q: `Rancangan wang RM${h}. Berapakah wang untuk buku?`, g: jad(['Perkara', 'Wang'], [['Simpan', rm(s)], ['Makanan', rm(b)], ['Derma', rm(d)], ['Buku', '?']]), f: RMI, a: m, w: [`RM${s} + RM${b} + RM${d} = RM${s + b + d}`, `RM${h} − RM${s + b + d} = RM${m}`], t: 'Tambah yang sudah diketahui.' }; },
  () => { const v = R(2, 9) * 10, k = 3; return { q: `${ambil(NM)} simpan RM${v} setiap bulan. Berapakah simpanannya selepas ${k} bulan?`, g: G.tabung(2.4), f: RMI, a: v * k, w: `RM${v} + RM${v} + RM${v} = RM${v * k}`, t: 'Tambah berulang.' }; },
  () => ({ q: 'Pilih semua barang yang perlu untuk ke sekolah.', betul: ambil(['buku latihan', 'pensel', 'kasut sekolah', 'baju sekolah', 'beg sekolah'], 3), silap: ambil(['kereta mainan', 'patung beruang', 'gula-gula', 'belon'], 2) }),
  () => ({ q: 'Susun cara guna wang dengan bijak.', susun: ['Rancang', 'Simpan', 'Belanja baki'], t: 'Simpan dahulu sebelum belanja.' })
], k: [
  () => { const l = ambil([20, 50, 100]), k = R(2, 5), a = R(1, 5) * l; return { q: `Harga basikal RM${a + l * k}. ${ambil(NM)} ada RM${a}. Dia simpan RM${l} setiap bulan. Berapa bulan lagi dia boleh beli basikal itu?`, f: '{0} bulan', a: k, w: Array.from({ length: k + 1 }, (_, i) => rm(a + l * i)).join(', '), t: 'Bilang simpanan setiap bulan.' }; },
  () => { const N = ambil(NM, 3), M = ambil([20, 30, 40, 50, 60, 70, 80, 90], 3), B = ambil([100, 150, 200, 250], 3), m = Math.max(...M); return { q: 'Siapa dapat simpan paling banyak?', g: jad(['Nama', 'Dapat', 'Belanja'], N.map((n, i) => [n, rm(B[i] + M[i]), rm(B[i])])).replace(/min-width:180px/g, 'min-width:130px'), tetap: N, a: N[M.indexOf(m)], w: N.map((n, i) => `${n}: RM${B[i] + M[i]} − RM${B[i]} = RM${M[i]}`), t: 'Dapat tolak belanja.' }; },
  () => { const h = ambil([100, 200]), a = R(3, h / 10 - 5) * 10, u = R(0, 1), b = h - a + (u ? -10 : 10) * R(1, 2); return { q: `${ambil(NM)} ada RM${h}. Dia mahu beli beg RM${a} dan kasut RM${b}. Cukupkah wangnya?`, tetap: ['Cukup', 'Tidak cukup'], a: u ? 'Cukup' : 'Tidak cukup', w: [`RM${a} + RM${b} = RM${a + b}`, `RM${a + b} ${u ? 'kurang' : 'lebih'} daripada RM${h}`], t: 'Cari jumlah harga dahulu.' }; }
] },
/* 8. Selesaikan Masalah */
{ m: [
  () => { const a = R(12, 45) * 100 + 50, b = R(5, 40) * 100, n = ambil(NM); return { q: `${n} ada ${rs(a)}. Ayah beri ${rs(b)} lagi. Berapakah wang ${n} sekarang?`, g: G.tabung(2.4), f: RMI, a: d2(a + b), w: `${rs(a)} + ${rs(b)} = ${rs(a + b)}` }; },
  () => { const b = ambil(MHL), v = S(41, 89), n = ambil(NM), h = 10000 - v; return { q: `${n} ada RM100. Dia beli ${b.n}. Berapakah bakinya?`, g: brg(b.g(2.2), rs(v)), a: rs(h), p: px(rs(h), [h + 100, h + 1000, h - 100, h + 10].map(rs)), w: `RM100 − ${rs(v)} = ${rs(h)}` }; },
  () => { const k = R(2, 6), v = R(2, 9); return { q: `Upah cuci sebuah kereta RM${v}. Berapakah upah cuci ${k} buah kereta?`, g: G.kereta(2.4), f: RMI, a: k * v, w: `${k} × RM${v} = RM${k * v}` }; },
  () => { const T = [['Kongsi RM18 kepada 2 orang.', '÷'], ['Baki wang selepas membeli.', '−'], ['Jumlah harga dua barang.', '+'], ['Harga 4 buku yang sama harga.', '×']], [t, o] = ambil(T); return { q: `${t}<br>Guna operasi apa?`, tetap: ['+', '−', '×', '÷'], a: o }; }
], s: [
  () => { const a = S(11, 30), b = S(11, 30), c = R(5, 20) * 100; return { q: 'Berapakah jumlah simpanan tiga bulan?', g: jad(['Bulan', 'Simpanan'], [['Jun', rs(a)], ['Julai', rs(b)], ['Ogos', rs(c)]]), f: RMI, a: d2(a + b + c), w: [`${rs(a)} + ${rs(b)} = ${rs(a + b)}`, `${rs(a + b)} + ${rs(c)} = ${rs(a + b + c)}`] }; },
  () => { const k = R(3, 6), q = R(3, 9), x = ambil(['nasi lemak', 'kuih', 'bunga', 'air tebu']); return { q: `${k} orang jual ${x}. Untung RM${k * q} dikongsi sama banyak. Seorang dapat berapa?`, f: RMI, a: q, w: [`RM${k * q} ÷ ${k} = RM${q}`, `Semak: ${k} × RM${q} = RM${k * q}`] }; },
  () => { const B = ambil(MHL, 2), a = S(20, 45), b = S(14, 40); return { q: `${ambil(NM)} ada RM100. Dia beli kedua-dua barang ini. Berapakah bakinya?`, g: rak(B, [a, b], 1.3), f: RMI, a: d2(10000 - a - b), w: [`RM100 − ${rs(a)} = ${rs(10000 - a)}`, `${rs(10000 - a)} − ${rs(b)} = ${rs(10000 - a - b)}`], t: 'Tolak dua kali.' }; },
  () => { const n = ambil(NM), v = ambil([5, 10, 20]), k = R(3, 5), u = v * k, x = [[`${k} keping RM${v}`, rm(u)], [`${k + 1} keping RM${v}`, rm(u + v)], [`${k} keping RM${v} dan RM1`, rm(u + 1)]]; return { q: `${n} kira wangnya. Padankan.`, pasang: x }; }
], k: [
  () => { let a, b, h; do { a = R(4, 9); b = R(4, 9); h = a * 5 + b * 10; } while (h === 100); return { q: `Ada ${a} keping RM5 dan ${b} keping RM10. Adakah jumlahnya lebih daripada RM100?`, tetap: ['Ya', 'Tidak'], a: h > 100 ? 'Ya' : 'Tidak', w: [`${a} × RM5 = RM${a * 5}, ${b} × RM10 = RM${b * 10}`, `RM${a * 5} + RM${b * 10} = RM${h}`], t: 'Kira setiap jenis dahulu.' }; },
  () => { const [b, c] = ambil(MRH, 2), k = R(2, 5), v = R(4, 9), h = 50, w = R(2, h - k * v - 1 > 9 ? 9 : h - k * v - 1); return { q: `${ambil(NM)} beli ${k} ${b.n} dan 1 ${c.n}. Dia bayar RM50. Berapakah bakinya?`, g: rak([b, c], [v * 100, w * 100], 1.4), f: RMI, a: h - k * v - w, w: [`${k} × RM${v} = RM${k * v}`, `RM50 − RM${k * v} − RM${w} = RM${h - k * v - w}`], t: 'Cari harga semua barang dahulu.' }; },
  () => { const [a, b] = ambil(NM, 2), x = S(20, 44), d = S(3, 9); return { q: `${a} ada ${rs(x)}. Wang ${b} ${rs(d)} kurang daripada wang ${a}. Berapakah jumlah wang mereka?`, f: RMI, a: d2(x + x - d), w: [`${b}: ${rs(x)} − ${rs(d)} = ${rs(x - d)}`, `${rs(x)} + ${rs(x - d)} = ${rs(x + x - d)}`], t: `Cari wang ${b} dahulu.` }; }
] }
  ];
});
