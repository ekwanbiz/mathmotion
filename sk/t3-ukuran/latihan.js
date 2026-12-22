'use strict';
/* Tahun 3 · Bab 6: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Nombor rawak setiap kali.
   Nilai disimpan dalam unit kecil (cm, g, mℓ). MC, KG, LM ialah unit dalam bab.js; n1(nilai, U) memberi "2 m 5 cm". */
latihan(({ R, ambil, px, f, kocok }) => {
  const nama = () => ambil(['Aina', 'Wei Ling', 'Kumar', 'Adam', 'Mei', 'Devi', 'Hakim', 'Siti', 'Jason', 'Anjali']);
  const fU = U => `{0} ${U.u[0]} {1} ${U.u[1]}`, ab = (v, U) => [Math.floor(v / U.r), v % U.r], sb = S2, kc = (v, U) => `${f(v)} ${U.u[1]}`;
  const B = (...x) => `<div class="baris" style="gap:16px;align-items:flex-end">${x.join('')}</div>`;
  // Unit kecil: cm sebarang, g dan mℓ gandaan 10
  const kcl = (U, a = 5, b = 95) => U === MC ? R(a, b) : R(a, b) * 10, val = (U, a, b, c, d) => R(a, b) * U.r + kcl(U, c, d);
  // Bentuk lazim dua baris: potong ruang kerja tersembunyi supaya digit besar
  const lz = w => { const a = +w.svg.match(/M8 ([\d.]+)L/)[1] - 104; return w.svg.replace(/<svg class="lz" viewBox="[^"]*"/, `<svg class="lz" viewBox="0 ${a} ${w.w} 168" style="width:${Math.min(478, w.w * 1.4)}px;max-width:100%"`); };
  // Jalan kerja
  const wT = (U, ...V) => { const K = V.reduce((a, v) => a + v % U.r, 0), S = V.reduce((a, v) => a + Math.floor(v / U.r), 0), c = Math.floor(K / U.r), J = V.map(v => Math.floor(v / U.r)).filter(Boolean); return [`${V.map(v => f(v % U.r)).join(' + ')} = ${f(K)}${c ? ` ${U.u[1]} = ${n1(K, U)}` : ''}`].concat(J.length + (c ? 1 : 0) > 1 ? `${J.concat(c || []).join(' + ')} = ${S + c}` : []); };
  const wO = (U, a, b) => { const [x, y] = ab(a, U), [p, q] = ab(b, U); return y < q ? [`Tukar 1 ${U.u[0]}: ${n1(a, U)} = ${x - 1 ? `${x - 1} ${U.u[0]} ` : ''}${f(y + U.r)} ${U.u[1]}`, `${f(y + U.r)} − ${q} = ${y + U.r - q}${p || x - 1 ? `, ${x - 1} − ${p} = ${x - 1 - p}` : ''}`] : [`${y} − ${q} = ${y - q}, ${x} − ${p} = ${x - p}`]; };
  const wD = (U, v, k) => { const [a, b] = ab(v, U), c = Math.floor(k * b / U.r); return [`${k} × ${b} = ${f(k * b)}${c ? ` ${U.u[1]} = ${n1(k * b, U)}` : ''}`, `${k} × ${a}${c ? ` + ${c}` : ''} = ${k * a + c}`]; };
  const wB = (U, v, k) => { const [a, b] = ab(v, U), r = a % k; return r ? [`${a} ${U.u[0]} ÷ ${k} = ${Math.floor(a / k)} ${U.u[0]} baki ${r} ${U.u[0]}`, `${n1(r * U.r + b, U)} = ${kc(r * U.r + b, U)}`, `${f(r * U.r + b)} ÷ ${k} = ${(r * U.r + b) / k}`] : [`${a} ÷ ${k} = ${a / k}, ${b} ÷ ${k} = ${b / k}`]; };
  const wK = (v, U) => { const [a, b] = ab(v, U); return [`${a} ${U.u[0]} = ${kc(a * U.r, U)}`, `${f(a * U.r)} + ${b} = ${f(v)}`]; };
  const wN = (v, U) => { const [a, b] = ab(v, U); return [`${f(v)} = ${f(a * U.r)} + ${b}`, `${kc(a * U.r, U)} = ${a} ${U.u[0]}`]; };
  const cari = (fn, ok) => { let x; do x = fn(); while (!ok(x)); return x; };

  /* ---------- rajah ---------- */
  const W = ['#F2606E', '#3C8DDB', '#3FA84A', '#F0902A'], gmb = (w, h, d, l) => `<svg class="gb" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}">${d}</svg>`;
  // Pita ukur dari a meter hingga a + 1 meter, tanda setiap 10 cm
  const pita = (a, v) => { const X = c => 50 + c * 8; return gmb(900, 170, `<rect x="10" y="70" width="880" height="64" rx="10" fill="#FFE27A" stroke="${DK}" stroke-width="4"/>${Array.from({ length: 11 }, (_, i) => grs(X(i * 10), 70, X(i * 10), i % 5 ? 90 : 102, DK, i % 5 ? 3 : 5)).join('')}${teks(X(0) + 6, 128, a ? `${a} m` : '0', 28)}${teks(X(50), 128, `${a ? a + ' m ' : ''}50 cm`, 28)}${teks(X(100) - 6, 128, `${a + 1} m`, 28)}<path d="M${X(v)} 8v50m-13-15 13 15 13-15" stroke="#D62839" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, 'Pita ukur'); };
  // Laluan beberapa tempat dengan jarak
  const laluan = (N, L) => { const n = L.length, d = 364 / n; return gmb(480, 170, N.map((t, i) => { const x = 58 + i * d; return `${i < n ? grs(x, 80, x + d, 80, '#8895AE', 9) + teks(x + d / 2, 60, L[i], 24, '#B0123F') : ''}<circle cx="${x}" cy="80" r="15" fill="${W[i % 4]}" stroke="${DK}" stroke-width="4"/>${teks(x, 130, t, 24)}`; }).join(''), 'Laluan ' + N.join(', ')); };
  // Bar: [saiz, label, warna]; bawah = label jumlah
  const bar = (X, bawah) => { const j = X.reduce((a, x) => a + x[0], 0); let p = 6; return gmb(480, bawah ? 150 : 90, X.map(([v, t, w]) => { const l = 468 * v / j, s = `<rect x="${p}" y="12" width="${l}" height="60" fill="${w}" stroke="${DK}" stroke-width="4"/>${teks(p + l / 2, 51, t, 24)}`; p += l; return s; }).join('') + (bawah ? `<path d="M6 84v12h468V84" fill="none" stroke="${DK}" stroke-width="4"/>${teks(240, 132, bawah, 28)}` : ''), 'Rajah bar'); };
  const tiang = (n, t) => { const d = 440 / (n - 1); return gmb(480, 172, Array.from({ length: n }, (_, i) => { const x = 20 + i * d; return `${grs(x, 30, x, 110, '#8A5A2B', 11)}<rect x="${x - 17}" y="12" width="34" height="28" rx="5" fill="${W[i % 4]}"/>${i ? '' : grs(x + 10, 126, x + d - 10, 126, '#D62839') + `<path d="M${x + 18} 118l-9 8 9 8M${x + d - 18} 118l9 8-9 8" fill="none" stroke="#D62839" stroke-width="4"/>` + teks(x + d / 2, 160, t, 26)}`; }).join(''), `${n} batang tiang`); };
  const gerabak = n => { const d = 468 / n; return gmb(480, 80, Array.from({ length: n }, (_, i) => `<rect x="${6 + i * d}" y="10" width="${d - 7}" height="46" rx="8" fill="${W[i % 4]}"/><circle cx="${6 + i * d + d * .25}" cy="62" r="8" fill="${DK}"/><circle cx="${6 + i * d + d * .68}" cy="62" r="8" fill="${DK}"/>`).join(''), `${n} gerabak`); };
  const kecilSkala = (g, k) => g.replace(/width="([\d.]+)" height="([\d.]+)"/, (_, a, b) => `width="${a * k}" height="${b * k}"`), tb = (g, k = 1) => kecilSkala(timbang(g), k * .97), bk = (v, m = 1000, w = '#7CCBF2', k = 1) => kecilSkala(bikar(v, m, w), k * .97);
  const kotak = (s, w = '#F0902A') => gb(60, 96, `<path d="M8 20h44v72H8z" fill="${w}"/><path d="M8 20 16 6h28l8 14z" fill="#FFC27A"/><circle cx="30" cy="56" r="14" fill="#fff"/>`, s);

  /* ---------- templat yang sama bagi tiga jenis ukuran ---------- */
  const keKecil = U => () => { const n = R(2, 9), J = n * U.r; return { q: `${n} ${U.u[0]} = ?`, a: kc(J, U), p: px(J, [J / 10, J * 10, n + U.r, n * (U.r === 100 ? 1000 : 100)].filter(x => x !== J)).map(x => kc(x, U)), w: `${n} × ${f(U.r)} = ${f(J)}`, t: `1 ${U.u[0]} = ${kc(U.r, U)}` }; };
  const keBesar = U => () => { const n = R(2, 9); return { q: `${kc(n * U.r, U)} = ? ${U.u[0]}`, f: `{0} ${U.u[0]}`, a: n, w: `${f(n * U.r)} ÷ ${f(U.r)} = ${n}`, t: `Bahagi dengan ${f(U.r)}.` }; };
  const campurK = U => () => { const v = val(U, 2, 9); return { q: `${n1(v, U)} = ? ${U.u[1]}`, f: `{0} ${U.u[1]}`, a: v, w: wK(v, U), t: `1 ${U.u[0]} = ${kc(U.r, U)}` }; };
  const campurB = U => () => { const v = val(U, 2, 9); return { q: `${kc(v, U)} = ?`, f: fU(U), a: ab(v, U), w: wN(v, U), t: `Asingkan ${f(Math.floor(v / U.r) * U.r)} dahulu.` }; };
  const sifar = U => () => { const n = R(2, 9), k = R(2, 9), v = n * U.r + k; return { q: `${kc(v, U)} = ?`, a: n1(v, U), p: [`${n} ${U.u[0]} ${k * 10} ${U.u[1]}`, `${n * 10} ${U.u[0]} ${k} ${U.u[1]}`, `${n}${k} ${U.u[0]}`], w: wN(v, U), t: 'Perhatikan sifar.' }; };
  const padanU = U => () => { const [a, b] = ambil([2, 3, 4, 5, 6, 7, 8, 9], 2), k = R(1, 9); return { q: 'Padankan ukuran yang sama.', pasang: [[`${a} ${U.u[0]}`, kc(a * U.r, U)], [`${b} ${U.u[0]}`, kc(b * U.r, U)], [`${a} ${U.u[0]} ${k} ${U.u[1]}`, kc(a * U.r + k, U)], [`${a} ${U.u[0]} ${k * 10} ${U.u[1]}`, kc(a * U.r + k * 10, U)]] }; };
  const salahTukar = U => () => { const n = R(2, 9), k = R(2, 9) * (U === MC ? 1 : 10), v = n * U.r + k; return { q: `${nama()} menulis ${n} ${U.u[0]} ${k} ${U.u[1]} = ${n}${k} ${U.u[1]}. Ini salah. Tulis jawapan yang betul.`, f: `{0} ${U.u[1]}`, a: v, w: wK(v, U), t: `${n} ${U.u[0]} ialah ${kc(n * U.r, U)}.` }; };
  const susunU = (U, q) => () => { const n = R(2, 7), r = U.r, V = [n * r + R(1, 9) * r / 100, n * r + R(2, 4) * r / 10, n * r + R(6, 9) * r / 10, (n + 1) * r + R(1, 9) * r / 100], u = R(0, 1); return { q, susun: V.map((v, i) => i % 2 === u ? kc(v, U) : n1(v, U)), t: `Tukar semua kepada ${U.u[1]}.` }; };
  const lzT = (U, naik) => () => { const [a, b] = cari(() => [val(U, 1, 8), val(U, 1, 8)], ([a, b]) => naik ? a % U.r + b % U.r > U.r : a % U.r + b % U.r < U.r); return { q: `Cari hasil tambah.`, g: lz(tambah(U, a, b)), f: fU(U), a: ab(a + b, U), ...(naik ? { w: wT(U, a, b) } : {}), t: naik ? `Cukup ${kc(U.r, U)}? Tukar kepada 1 ${U.u[0]}.` : `Tambah ${U.u[1]} dahulu.` }; };
  const lzO = (U, pinjam) => () => { const [a, b] = cari(() => [val(U, 5, 9), val(U, 1, 4)], ([a, b]) => pinjam ? a % U.r < b % U.r : a % U.r > b % U.r); return { q: `Cari hasil tolak.`, g: lz(tolak(U, a, b)), f: fU(U), a: ab(a - b, U), ...(pinjam ? { w: wO(U, a, b) } : {}), t: pinjam ? `Tidak cukup? Tukar 1 ${U.u[0]} = ${kc(U.r, U)}.` : `Tolak ${U.u[1]} dahulu.` }; };
  const tigaT = U => () => { const [a, b, c] = [val(U, 1, 5), val(U, 1, 5), kcl(U, 30, 95)]; return { q: `${sb(n1(a, U))} + ${sb(n1(b, U))} + ${sb(n1(c, U))} = ?`, f: fU(U), a: ab(a + b + c, U), w: wT(U, a, b, c), t: `Tambah semua ${U.u[1]} dahulu.` }; };
  const tolak2 = U => () => { const a = R(5, 9), b = val(U, 1, 2), c = kcl(U, 40, 95); return { q: `${a} ${U.u[0]} − ${sb(n1(b, U))} − ${kc(c, U)} = ? ${U.u[1]}`, f: `{0} ${U.u[1]}`, a: a * U.r - b - c, w: [`Tukar: ${a} ${U.u[0]} = ${kc(a * U.r, U)}, ${n1(b, U)} = ${kc(b, U)}`, `${f(a * U.r)} − ${f(b)} = ${f(a * U.r - b)}`, `${f(a * U.r - b)} − ${c} = ${f(a * U.r - b - c)}`], t: `Tukar semua kepada ${U.u[1]} dahulu.` }; };
  const hilangT = U => () => { const a = val(U, 1, 4), b = val(U, 1, 4); return { q: `${sb(n1(a, U))} + ? = ${sb(n1(a + b, U))}<br>Cari ukuran yang hilang.`, f: fU(U), a: ab(b, U), w: wO(U, a + b, a), t: 'Guna tolak.' }; };
  const hilangO = U => () => { const a = val(U, 1, 4), b = val(U, 1, 4); return { q: `? − ${sb(n1(b, U))} = ${sb(n1(a, U))}<br>Cari ukuran yang hilang.`, f: fU(U), a: ab(a + b, U), w: wT(U, a, b), t: 'Guna tambah.' }; };
  const salahT = U => () => { const [a, b] = cari(() => [val(U, 2, 6, 40), val(U, 2, 6, 40)], ([a, b]) => a % U.r + b % U.r > U.r); return { q: `${nama()} menulis jawapan ${Math.floor(a / U.r) + Math.floor(b / U.r)} ${U.u[0]} ${kc(a % U.r + b % U.r, U)}. Tulis semula dengan betul.`, f: fU(U), a: ab(a + b, U), w: [`${kc(a % U.r + b % U.r, U)} = ${n1(a % U.r + b % U.r, U)}`, `Jumlah: ${n1(a + b, U)}`], t: `${kc(U.r, U)} = 1 ${U.u[0]}` }; };
  const lzD = U => () => { const k = R(2, 4), v = val(U, 1, 9, 5, Math.floor(98 / k)); return { q: 'Cari hasil darab.', g: lz(darab(U, v, k)), f: fU(U), a: ab(v * k, U), w: wD(U, v, k), t: `Darab ${U.u[1]} dahulu.` }; };
  const darabN = U => () => { const [k, v] = cari(() => [R(3, 9), val(U, 1, 6, 15, 95)], ([k, v]) => v % U.r * k > U.r); return { q: `${k} × ${sb(n1(v, U))} = ?`, f: fU(U), a: ab(v * k, U), w: wD(U, v, k), t: `Cukup ${kc(U.r, U)}? Tukar kepada ${U.u[0]}.` }; };
  const bahagiM = U => () => { const k = R(2, 5), a = R(1, 4), b = kcl(U, 3, Math.floor(98 / k)); return { q: `${sb(n1((a * U.r + b) * k, U))} ÷ ${k} = ?`, f: fU(U), a: [a, b], w: wB(U, (a * U.r + b) * k, k), t: `Bahagi ${U.u[0]} dahulu, kemudian ${U.u[1]}.` }; };
  const bahagiB = U => () => { const [k, v] = cari(() => [R(3, 7), val(U, 1, 3, 11, 95)], ([k, v]) => Math.floor(v * k / U.r) % k && v * k % U.r); return { q: `${sb(n1(v * k, U))} ÷ ${k} = ?`, f: fU(U), a: ab(v, U), w: wB(U, v * k, k), t: `Tukar baki ${U.u[0]} kepada ${U.u[1]}.` }; };
  const hilangB = U => () => { const [k, v] = [R(3, 6), val(U, 1, 3, 11, 95)]; return { q: `? ÷ ${k} = ${sb(n1(v, U))}<br>Cari ukuran yang hilang.`, f: fU(U), a: ab(v * k, U), w: wD(U, v, k), t: 'Songsangkan: darab.' }; };
  const padanD = U => () => { const [a, b, c] = ambil([2, 3, 4, 5, 6], 3), v = kcl(U, 11, 29); return { q: 'Padankan dengan jawapan.', pasang: [[`${a} × ${v} ${U.u[1]}`, kc(a * v, U)], [`${b} × ${v} ${U.u[1]}`, kc(b * v, U)], [`${c} × ${v} ${U.u[1]}`, kc(c * v, U)], [`${f(v * 8)} ${U.u[1]} ÷ 8`, kc(v, U)]] }; };
  // Ulang jika ada petak jawapan 0 ("5 m 0 cm"); nombor dan unit tidak putus baris
  const tanpa0 = t => () => { let x; do x = t(); while (Array.isArray(x.a) && x.a.some(v => +v === 0)); return { ...x, q: x.q.replace(/(\d) (?=(?:cm|m|kg|g|ℓ|mℓ)(?![a-z]))/g, '$1\u00a0') }; };

  return [
/* 1. Tukar Unit Panjang */
{ m: [
  () => { const n = R(2, 4); return { q: `Kura-kura berjalan sejauh ${n} m. Berapa cm?`, g: `<div style="display:grid;justify-items:center">${G.kura(1.2)}${laluan(Array.from({ length: n + 1 }, (_, i) => i ? `${i} m` : '0'), Array.from({ length: n }, () => '100 cm'))}</div>`, f: '{0} cm', a: n * 100, w: `${n} × 100 = ${n * 100}`, t: '1 m = 100 cm' }; },
  keKecil(MC), keBesar(MC),
  () => { const v = R(1, 9) * 10; return { q: 'Berapa cm yang ditunjukkan oleh anak panah?', g: pita(0, v), lebar: true, f: '{0} cm', a: v, w: `${v / 10} × 10 = ${v}`, t: 'Setiap tanda ialah 10 cm.' }; }
], s: [
  () => { const a = R(1, 4), v = ambil([1, 2, 3, 4, 6, 7, 8, 9]) * 10; return { q: 'Baca pita ukur ini.', g: pita(a, v), lebar: true, f: '{0} m {1} cm', a: [a, v], w: `${v / 10} tanda selepas ${a} m: ${v} cm`, t: 'Setiap tanda ialah 10 cm.' }; },
  campurK(MC), campurB(MC), sifar(MC),
  () => { const v = R(121, 165); return { q: `Tinggi ${nama()} ialah ${v} cm. Tulis dalam m dan cm.`, g: B(gmb(260, 250, `${grs(60, 10, 60, 240, '#D62839')}${grs(40, 10, 80, 10, '#D62839')}${grs(40, 240, 80, 240, '#D62839')}<circle cx="150" cy="42" r="30" fill="#F2C79A"/><path d="M118 84h64l10 78h-20v76h-20v-70h-4v70h-20v-76h-20z" fill="#3C8DDB"/>`, 'Tinggi murid'), `<b style="font-size:32px;align-self:center">${v} cm</b>`), f: '{0} m {1} cm', a: ab(v, MC), w: wN(v, MC) }; }
], k: [
  salahTukar(MC), susunU(MC, 'Susun daripada yang paling pendek.'),
  () => { const n = R(2, 8), k = R(2, 9); return { q: `Pilih semua yang sama dengan ${n * 100 + k} cm.`, betul: [`${n} m ${k} cm`, `${n} m + ${k} cm`], silap: [`${n} m ${k * 10} cm`, `${n * 10} m ${k} cm`, `${n} m ${k} m`], t: `${n * 100 + k} = ${n * 100} + ${k}` }; }
] },
/* 2. Tambah dan Tolak Panjang */
{ m: [
  lzT(MC), lzO(MC),
  () => { const [a, b] = [R(12, 48), R(12, 48)], N = ambil([['kuda', 'zirafah', 'gajah'], ['rumah', 'kedai', 'sekolah']]); return { q: `Berapakah jumlah jarak dari ${N[0]} ke ${N[2]}?`, g: laluan(N, [`${a} m`, `${b} m`]), f: '{0} m', a: a + b, w: `${a} + ${b} = ${a + b}` }; },
  () => { const a = R(1500, 2400), b = R(900, 1400); return { q: 'Berapakah beza tinggi dua gunung ini?', g: B(lbl(G.gunung('#5B8F5A', 170), `${f(a)} m`), lbl(G.gunung('#8A7A5A', 100), `${f(b)} m`)), f: '{0} m', a: a - b, w: `${f(a)} − ${f(b)} = ${f(a - b)}`, t: 'Beza: tolak.' }; }
], s: [
  lzT(MC, 1), lzO(MC, 1), tigaT(MC),
  () => { const a = val(MC, 1, 3, 30, 70), b = val(MC, 1, 3, 30, 70); return { q: 'Berapakah jumlah jarak dari A ke C?', g: laluan(['A', 'B', 'C'], [n1(a, MC), n1(b, MC)]), f: '{0} m {1} cm', a: ab(a + b, MC), w: wT(MC, a, b) }; }
], k: [
  tolak2(MC), hilangT(MC), salahT(MC),
  () => { const j = R(5, 8), a = val(MC, 1, 2, 15, 85); return { q: `Panjang papan ${j} m. ${n1(a, MC)} dipotong. Berapakah panjang yang tinggal?`, g: bar([[1, n1(a, MC), '#FFC4D6'], [1.4, '?', '#FFE27A']], `${j} m`), f: '{0} m {1} cm', a: ab(j * 100 - a, MC), w: wO(MC, j * 100, a), t: `${j} m = ${j - 1} m 100 cm` }; }
] },
/* 3. Darab dan Bahagi Panjang */
{ m: [
  () => { const k = R(3, 6), n = R(12, 30); return { q: `${k} papan disambung. Setiap satu ${n} cm. Berapakah jumlah panjang?`, g: bar(Array.from({ length: k }, (_, i) => [1, `${n} cm`, i % 2 ? '#FFD9A8' : '#BFE0FF']), '?'), f: '{0} cm', a: k * n, w: `${k} × ${n} = ${k * n}` }; },
  () => { const k = R(4, 7), n = R(2, 5); return { q: `Panjang ${k} gerabak yang sama ialah ${k * n} m. Berapa meter panjang satu gerabak?`, g: gerabak(k), f: '{0} m', a: n, w: `${k * n} ÷ ${k} = ${n}` }; },
  lzD(MC), padanD(MC)
], s: [
  darabN(MC), bahagiB(MC), bahagiM(MC),
  () => { const k = R(3, 7), n = R(35, 95), J = k * n; return { q: `${k} × ${n} cm = ?`, a: n1(J, MC), p: px(n1(J, MC), [n1(J + 100, MC), n1(J - 10, MC), n1(J + 10, MC), n1(J * 10, MC)]), w: [`${k} × ${n} = ${J}`, `${J} cm = ${n1(J, MC)}`], t: 'Tukar jawapan kepada m dan cm.' }; },
  () => { const k = 3, v = val(MC, 2, 6, 11, 33); return { q: `Pagar ${n1(v * k, MC)} dibahagi kepada 3 bahagian sama panjang. Berapakah panjang satu bahagian?`, g: bar([[1, '?', '#FFE27A'], [1, '?', '#FFE27A'], [1, '?', '#FFE27A']], n1(v * k, MC)), f: '{0} m {1} cm', a: ab(v, MC), w: wB(MC, v * k, k) }; }
], k: [
  () => { const n = R(5, 7), d = R(12, 35); return { q: `${n} tiang dipasang sebaris. Jarak dua tiang bersebelahan ${d} m. Berapakah jarak dari tiang pertama ke tiang terakhir?`, g: tiang(n, `${d} m`), f: '{0} m', a: (n - 1) * d, w: [`${n} tiang ada ${n - 1} jarak`, `${n - 1} × ${d} = ${(n - 1) * d}`], t: 'Kira jarak, bukan tiang.' }; },
  hilangB(MC),
  () => { const k = R(4, 5), n = cari(() => R(7, 24), n => n % k), J = n * 100 / k; return { q: `Tali ${n} m dipotong kepada ${k} bahagian sama panjang. Berapakah panjang satu bahagian?`, f: '{0} m {1} cm', a: ab(J, MC), w: [`${n} ÷ ${k} = ${Math.floor(n / k)} baki ${n % k}`, `${n % k} m = ${n % k * 100} cm. ${n % k * 100} ÷ ${k} = ${n % k * 100 / k}`], t: 'Tukar baki meter kepada cm.' }; }
] },
/* 4. Jisim: Tukar Unit, Tambah dan Tolak */
{ m: [
  () => { const v = R(1, 4) * 1000 + ambil([0, 500]); return v % 1000 ? { q: 'Baca penimbang ini.', g: tb(v), f: '{0} kg {1} g', a: ab(v, KG), w: 'Setengah kg = 500 g', t: 'Jarum berada di tengah dua nombor.' } : { q: 'Baca penimbang ini.', g: tb(v), f: '{0} kg', a: v / 1000 }; },
  keKecil(KG), keBesar(KG), lzT(KG),
  () => { const a = R(60, 95), b = R(35, 55); return { q: 'Berapakah beza jisim kambing dan biri-biri?', g: B(lbl(G.kambing(1.5), `${a} kg`), lbl(G.biri(1.4).replace('<g fill="#fff">', '<g fill="#DDE4EF">'), `${b} kg`)), f: '{0} kg', a: a - b, w: `${a} − ${b} = ${a - b}`, t: 'Beza: tolak.' }; }
], s: [
  campurK(KG), campurB(KG), sifar(KG), lzT(KG, 1), lzO(KG, 1),
  () => { const a = R(51, 97) * 10, b = R(51, 97) * 10; return { q: 'Berapakah jumlah jisim dua peket kerepek ini?', g: B(lbl(G.kerepek('#3FA84A', 1.6), `${a} g`), lbl(G.kerepek('#F0902A', 1.8), `${b} g`)), f: '{0} kg {1} g', a: ab(a + b, KG), w: [`${a} + ${b} = ${f(a + b)}`, `${f(a + b)} g = ${n1(a + b, KG)}`], t: '1 000 g = 1 kg' }; }
], k: [
  tolak2(KG), hilangO(KG), susunU(KG, 'Susun daripada yang paling ringan.'),
  () => { const v = R(2, 4) * 1000 + 500, b = R(2, 4) * 100 + 50 * R(0, 1); return { q: `Penimbang menunjukkan jisim bakul dan mangga. Bakul kosong ${b} g. Berapakah jisim mangga?`, g: tb(v), f: '{0} kg {1} g', a: ab(v - b, KG), w: [`Penimbang: ${n1(v, KG)}`, `500 − ${b} = ${500 - b}, jadi ${n1(v - b, KG)}`], t: 'Baca penimbang dahulu, kemudian tolak bakul.' }; }
] },
/* 5. Jisim: Darab dan Bahagi */
{ m: [
  () => { const k = R(2, 4), n = R(5, 15); return { q: `${k} kampit beras. Setiap kampit ${n} kg. Berapakah jumlah jisim?`, g: B(...Array(k).fill(lbl(G.beras(1.2), `${n} kg`))), f: '{0} kg', a: k * n, w: `${k} × ${n} = ${k * n}` }; },
  () => { const k = R(3, 5), n = R(2, 9); return { q: `${k * n} kg kacang hijau dibahagi sama banyak ke dalam ${k} bungkus. Berapa kg sebungkus?`, g: B(...Array(k).fill(gb(76, 96, '<path d="M20 26h36l14 66H6z" fill="#A9DC7A" stroke="#3FA02F" stroke-width="4"/><path d="M26 8h24l-4 18H30z" fill="#3FA02F"/>'))), f: '{0} kg', a: n, w: `${k * n} ÷ ${k} = ${n}` }; },
  lzD(KG), padanD(KG)
], s: [
  darabN(KG), bahagiM(KG), bahagiB(KG),
  () => { const [k, n] = ambil([[4, 250], [4, 1250], [8, 250], [2, 500], [6, 500], [4, 750], [5, 400], [5, 600], [8, 125]]), J = k * n; return { q: `${k} peket oat. Setiap peket ${f(n)} g. Berapa kg semuanya?`, g: B(...Array(k).fill(G.oat(k > 5 ? .75 : 1.1))), f: '{0} kg', a: J / 1000, w: [`${k} × ${f(n)} = ${f(J)}`, `${f(J)} g = ${J / 1000} kg`], t: '1 000 g = 1 kg' }; }
], k: [
  () => { const [n, k] = ambil([[5, 8], [3, 8], [3, 4], [2, 5], [3, 5], [4, 5], [6, 8], [2, 8]]), J = n * 1000 / k; return { q: `${n} kg lala dibungkus sama banyak ke dalam ${k} peket. Berapa gram sepeket?`, g: lbl(G.lala(2), `${n} kg`), f: '{0} g', a: J, w: [`${n} kg = ${f(n * 1000)} g`, `${f(n * 1000)} ÷ ${k} = ${J}`], t: `Tukar ${n} kg kepada g dahulu.` }; },
  hilangB(KG),
  () => { const k = R(3, 5), n = R(3, 7) * 100 + 50, b = R(2, 4) * 100, J = k * n + b; return { q: `${k} botol jem, setiap satu ${n} g. Botol disusun dalam kotak ${b} g. Berapakah jumlah jisim?`, g: B(...Array(k).fill(G.jem(1.05))), f: '{0} kg {1} g', a: ab(J, KG), w: [`${k} × ${n} = ${f(k * n)}`, `${f(k * n)} + ${b} = ${f(J)}`, `${f(J)} g = ${n1(J, KG)}`], t: 'Jisim jem dahulu, kemudian tambah kotak.' }; }
] },
/* 6. Isi Padu Cecair: Tukar, Tambah dan Tolak */
{ m: [
  () => { const [m, v] = ambil([[1000, R(1, 4) * 200], [500, R(1, 4) * 100]]); return { q: 'Baca isi padu air dalam bikar.', g: bk(v, m), f: '{0} mℓ', a: v, t: `Setiap tanda ialah ${m / 5} mℓ.` }; },
  keKecil(LM), keBesar(LM), lzT(LM), lzO(LM)
], s: [
  campurK(LM), campurB(LM), sifar(LM), lzT(LM, 1), lzO(LM, 1),
  () => { const a = R(3, 4) * 200, b = R(3, 4) * 200; return { q: 'Air dalam dua bikar dituang ke dalam satu baldi. Berapakah jumlahnya?', g: B(bk(a, 1000, '#7CCBF2', .66), bk(b, 1000, '#7CCBF2', .66)), f: '{0} ℓ {1} mℓ', a: ab(a + b, LM), w: [`${a} + ${b} = ${f(a + b)}`, `${f(a + b)} mℓ = ${n1(a + b, LM)}`], t: '1 000 mℓ = 1 ℓ' }; }
], k: [
  tolak2(LM), hilangT(LM), salahTukar(LM),
  () => { const v = R(1, 4) * 200, t = R(2, 4); return { q: `Botol ini boleh diisi ${t} ℓ. Air dalam bikar dituang ke dalamnya. Berapa lagi air untuk memenuhkan botol?`, g: B(bk(v, 1000, '#7CCBF2', .8), lbl(G.botol('#D8F2FF', 1.7), `${t} ℓ`)), f: '{0} ℓ {1} mℓ', a: ab(t * 1000 - v, LM), w: [`Bikar: ${v} mℓ`, ...wO(LM, t * 1000, v)], t: 'Baca bikar dahulu.' }; }
] },
/* 7. Isi Padu Cecair: Darab dan Bahagi */
{ m: [
  () => { const k = R(3, 5), n = ambil([2, 3, 4]); return { q: `${k} botol air. Setiap botol ${n} ℓ. Berapakah jumlah air?`, g: B(...Array(k).fill(lbl(G.botol('#8FD0F5', 1), `${n} ℓ`))), f: '{0} ℓ', a: k * n, w: `${k} × ${n} = ${k * n}` }; },
  () => { const k = R(3, 4), n = R(4, 9); return { q: `${k * n} ℓ air diisi sama banyak ke dalam ${k} baldi. Berapa liter dalam setiap baldi?`, g: B(...Array(k).fill(gb(96, 90, '<path d="M12 26h72l-10 60H22z" fill="#3C8DDB"/><path d="M12 26Q48-8 84 26" fill="none" stroke="#23304A" stroke-width="5"/>', k > 3 ? 1.05 : 1.35))), f: '{0} ℓ', a: n, w: `${k * n} ÷ ${k} = ${n}` }; },
  lzD(LM), padanD(LM)
], s: [
  darabN(LM), bahagiM(LM), bahagiB(LM),
  () => { const k = R(5, 7), n = R(21, 69) * 10, J = k * n; return { q: `${k} botol syampu. Setiap botol ${n} mℓ. Berapakah jumlahnya dalam ℓ dan mℓ?`, g: B(...Array(k).fill(G.botol('#F59AC0', .75))), f: '{0} ℓ {1} mℓ', a: ab(J, LM), w: [`${k} × ${n} = ${f(J)}`, `${f(J)} mℓ = ${n1(J, LM)}`] }; },
  () => { const k = R(4, 6), n = cari(() => R(11, 24) * 10, n => n * k > 1000 && n * k % 1000 || n * k < 1000), J = k * n; return { q: `${J > 1000 ? n1(J, LM) : J + ' mℓ'} jus diisi sama banyak ke dalam ${k} gelas. Berapa mℓ segelas?`, g: B(...Array(k).fill(G.gelas(1.1))), f: '{0} mℓ', a: n, w: [J > 1000 ? `${n1(J, LM)} = ${f(J)} mℓ` : `Jumlah ${J} mℓ`, `${f(J)} ÷ ${k} = ${n}`], t: 'Tukar kepada mℓ dahulu.' }; }
], k: [
  () => { const [n, k] = ambil([[11, 8], [9, 4], [7, 4], [7, 5], [9, 5], [13, 8], [11, 4], [17, 8]]), J = n * 1000 / k; return { q: `${n} ℓ sirap dituang sama banyak ke dalam ${k} jag. Berapakah isi padu sirap dalam satu jag?`, g: lbl(G.jag(1.9), `${k} jag`), f: '{0} ℓ {1} mℓ', a: ab(J, LM), w: [`${n} ÷ ${k} = ${Math.floor(n / k)} baki ${n % k}`, `${n % k} ℓ = ${f(n % k * 1000)} mℓ. ${f(n % k * 1000)} ÷ ${k} = ${n % k * 1000 / k}`], t: 'Tukar baki liter kepada mℓ.' }; },
  hilangB(LM),
  () => { const k = R(3, 6), n = ambil([200, 250, 300]), t = Math.floor(k * n / 1000) + 1; return { q: `Jag berisi ${t} ℓ jus. ${k} gelas ${n} mℓ diisi penuh. Berapa mℓ jus tinggal di dalam jag?`, g: B(lbl(G.jag(1.7), `${t} ℓ`), ...Array(k).fill(G.gelas(.65))), f: '{0} mℓ', a: t * 1000 - k * n, w: [`${k} × ${n} = ${f(k * n)}`, `${f(t * 1000)} − ${f(k * n)} = ${f(t * 1000 - k * n)}`], t: 'Cari jus yang dituang dahulu.' }; }
] },
/* 8. Selesaikan Masalah */
{ m: [
  () => { const a = R(120, 280), b = R(60, 110); return { q: `Reben merah ${a} cm. Reben biru ${b} cm. Berapakah jumlah panjang reben?`, g: B(lbl(G.reben('#E0303F', 1.6), `${a} cm`), lbl(G.reben('#2F9BC0', 1.3), `${b} cm`)), f: '{0} cm', a: a + b, w: `${a} + ${b} = ${a + b}` }; },
  () => { const [q, a, p] = ambil([['Jarak antara dua tiang diukur dalam', 'meter', ['kilogram', 'liter']], ['Jisim sekampit beras diukur dalam', 'kilogram', ['meter', 'liter']], ['Isi padu air dalam baldi diukur dalam', 'liter', ['kilogram', 'meter']], ['Panjang pensel diukur dalam', 'sentimeter', ['gram', 'mililiter']], ['Jisim sebiji telur diukur dalam', 'gram', ['sentimeter', 'mililiter']]]); return { q: `${q} unit apa?`, a, p }; },
  () => { const a = R(28, 40), b = R(2, 6); return { q: `Jisim Lily ${a} kg. Jisim Akmal ${b} kg kurang daripada Lily. Berapakah jisim Akmal?`, g: gmb(480, 170, `${teks(110, 62, 'Lily', 28, DK, 'end')}<rect x="124" y="30" width="340" height="44" fill="#F26FA8"/>${teks(294, 62, `${a} kg`, 26, '#fff')}${teks(110, 126, 'Akmal', 28, DK, 'end')}<rect x="124" y="94" width="250" height="44" fill="#8E5BD0"/><rect x="374" y="94" width="90" height="44" fill="none" stroke="${DK}" stroke-width="3" stroke-dasharray="8 6"/>${teks(419, 126, `${b} kg`, 26)}`, 'Rajah bar Lily dan Akmal'), f: '{0} kg', a: a - b, w: `${a} − ${b} = ${a - b}` }; },
  () => { const k = R(2, 6), n = ambil([200, 250, 100]), L = [`${k} ketul mentega. Setiap ketul ${n} g.`, `Mentega ${n} g ditambah ${k} g lagi.`, `${n} g mentega dibahagi kepada ${k}.`]; return { q: `Cerita mana sesuai dengan<br>${k} × ${n} g = ${f(k * n)} g?`, a: L[0], p: L.slice(1), t: 'Darab: setiap satu sama banyak.' }; }
], s: [
  () => { const [a, b] = cari(() => [R(3, 5) * 1000 + R(1, 9) * 50, R(12, 19) * 50], ([a, b]) => a % 1000 < b % 1000); return { q: `Jisim nangka ${n1(a, KG)}. Jisim nanas ${b} g. Berapakah beza jisim?`, f: '{0} kg {1} g', a: ab(a - b, KG), w: wO(KG, a, b), t: 'Beza: tolak.' }; },
  () => { const k = R(3, 5), v = 100 + R(21, 48); return { q: `Panjang paip kuning ${n1(v, MC)}. Paip hijau ${k} kali panjang paip kuning. Berapakah panjang paip hijau?`, g: gmb(480, 150, `<rect x="6" y="20" width="${460 / k}" height="30" rx="8" fill="#FFC21A"/>${Array.from({ length: k }, (_, i) => `<rect x="${6 + i * 460 / k}" y="86" width="${460 / k - 3}" height="30" rx="8" fill="#3FA84A"/>`).join('')}${teks(20 + 460 / k, 46, n1(v, MC), 26, DK, 'start')}${teks(240, 146, '?', 28)}`, 'Dua paip'), f: '{0} m {1} cm', a: ab(v * k, MC), w: wD(MC, v, k) }; },
  () => { const k = R(6, 8), n = R(21, 45) * 5, J = k * n; return { q: `${J > 999 ? n1(J, LM) : J + ' mℓ'} air koko dituang sama banyak ke dalam ${k} cawan. Berapa mℓ secawan?`, g: B(...Array(k).fill(G.gelas(.8))), f: '{0} mℓ', a: n, w: [J > 999 ? `${n1(J, LM)} = ${f(J)} mℓ` : `Jumlah ${J} mℓ`, `${f(J)} ÷ ${k} = ${n}`], t: 'Tukar kepada mℓ, kemudian bahagi.' }; },
  () => { const a = val(MC, 1, 4, 10, 45), b = val(MC, 1, 4, 10, 45), S = [`Aishah membeli ${n1(a, MC)} kain putih dan ${n1(b, MC)} kain biru.`, `Aishah ada ${n1(a, MC)} kain. ${n1(b, MC)} digunakan.`]; return { q: `Cerita mana sesuai dengan<br>${sb(n1(a, MC))} + ${sb(n1(b, MC))}?`, a: S[0], p: [S[1], `Kain ${n1(a, MC)} dipotong kepada beberapa bahagian.`], w: 'Dua panjang digabungkan: tambah' }; }
], k: [
  () => { const [k, v] = cari(() => [R(3, 5), ambil([200, 400, 600]) + R(1, 3) * 1000], ([k, v]) => k * v < 10000), J = v * k, j = ambil([4, 5].filter(x => x !== k)); return { q: `Sebaldi sirap ${n1(v, LM)}. ${k} baldi sirap dicampur, kemudian dituang sama banyak ke dalam ${j} jag. Berapa mℓ dalam satu jag?`, f: '{0} mℓ', a: J / j, w: [`${k} × ${f(v)} = ${f(J)}`, `${f(J)} ÷ ${j} = ${f(J / j)}`], t: 'Cari jumlah sirap dalam mℓ dahulu.' }; },
  () => { const a = R(3, 5) * 100, k = R(3, 6), b = k * a, t = Math.ceil((b + 1) / 1000); return { q: `Ibu ada ${t} kg tepung. Setiap kek perlu ${a} g. Ibu membuat ${k} biji kek. Berapa gram tepung tinggal?`, f: '{0} g', a: t * 1000 - b, w: [`${k} × ${a} = ${f(b)}`, `${f(t * 1000)} − ${f(b)} = ${f(t * 1000 - b)}`], t: 'Cari tepung yang digunakan dahulu.' }; },
  () => { const s = R(12, 40), k = R(3, 5); return { q: `Seutas tali dipotong kepada ${k} bahagian ${s} cm setiap satu. Tinggal ${100 - s} cm. Berapakah panjang tali asal?`, g: bar([...Array.from({ length: k }, () => [1, `${s} cm`, '#BFE0FF']), [1.3, `${100 - s} cm`, '#FFE27A']], '?'), f: '{0} m {1} cm', a: ab(k * s + 100 - s, MC), w: [`${k} × ${s} = ${k * s}`, `${k * s} + ${100 - s} = ${k * s + 100 - s}`, `${k * s + 100 - s} cm = ${n1(k * s + 100 - s, MC)}`], t: 'Tambah semua bahagian dan bakinya.' }; }
] }
  ].map(b => ({ m: b.m.map(tanpa0), s: b.s.map(tanpa0), k: b.k.map(tanpa0) }));
});
