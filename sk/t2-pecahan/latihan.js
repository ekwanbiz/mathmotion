'use strict';
/* Tahun 2 · Bab 3: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Nombor rawak setiap kali. */
latihan(({ R, ambil, pc, px, kocok }) => {
  const NM = ['Aina', 'Wei Jie', 'Kavitha', 'Danish', 'Mei Ling', 'Arif', 'Devi', 'Siti', 'Raju', 'Jalil'];
  const WN = [['merah', MH], ['biru', BR], ['kuning', KN], ['hijau', HJ], ['ungu', UNG], ['jingga', JG]];
  const fpb = (a, b) => b ? fpb(b, a % b) : a, julat = n => Array.from({ length: n }, (_, i) => i), nilai = ([a, b]) => a / b;
  // bentuk yang boleh dibahagi n sama besar
  const BTK = n => ['bulat', 'baris', ...(n > 2 ? ['poli'] : ['hati']), ...(n > 5 ? ['bunga'] : []), ...(n === 5 || n === 6 ? ['bintang'] : []), ...(n === 4 ? ['tiga4'] : []), ...(n === 6 ? ['condong'] : []), ...(n === 9 ? ['tiga9'] : []), ...(n === 5 ? ['belah'] : []), ...(n % 2 || n < 6 ? [] : ['petak']), ...(n === 10 ? ['jam', 'lima10'] : [])];
  // rajah n bahagian, k berwarna di tempat rawak
  const rj = (n, k, w = ambil(WN)[1], z = 300, l = '#fff', j = ambil(BTK(n))) => rajah({ j, n, k: z > 100 ? ambil(julat(n), k) : k, w, l, z }).replace(/aria-label="[^"]*"/, `aria-label="${k} daripada ${n} berwarna"`);
  // pengganggu pecahan: tidak sama nilai dengan jawapan
  const ppc = (a, b, C, n = 3) => { const V = [a / b], o = []; for (const [x, y] of C) if (x > 0 && y > 1 && y <= 10 && x < y && V.every(v => Math.abs(v - x / y) > 1e-9)) { V.push(x / y); o.push(pc(x, y)); } return o.slice(0, n); };
  const calon = (k, n) => [[n - k, n], [k, n - k], [k + 1, n], [k - 1, n], [k, n + 1], [k, n - 1], [1, n]];
  // k/n dalam bentuk termudah sahaja, supaya hanya satu cara menulisnya
  const mudah = (n0 = 3, n1 = 10) => { let a, b; do { b = R(n0, n1); a = R(1, b - 1); } while (fpb(a, b) > 1 || a * 2 === b); return [a, b]; };
  const PCI = pc('{0}', '{1}'), pp = k => '0.' + k;
  const jl2 = (...B) => `<div class="pp">${B.map(([n, k, w, t]) => brs(jalur(n, k, w, { L: 640, h: 82 }), t)).join('')}</div>`;
  const dw = () => ambil(WN, 2).map(w => w[1]);
  const AB = (a, b) => ['A', 'B'].map((t, i) => `<div style="display:flex;align-items:center;gap:14px;padding:0 24px"><span class="lb" style="font-size:36px;min-width:62px;background:#FFE27A">${t}</span>${[a, b][i]}</div>`).join('');
  // segi empat dipotong n: sama besar atau tidak
  const potong = (n, sama, k = 0, w = KN, z = 260) => { const W = julat(n).map(i => sama || !(i % 2) ? 1 : 2.3), J = W.reduce((a, b) => a + b), T = julat(n + 1).map(i => W.slice(0, i).reduce((a, b) => a + b, 0) / J); return gb(200, 150, T.slice(0, -1).map((x, i) => `<rect x="${6 + x * 188}" y="10" width="${(T[i + 1] - x) * 188}" height="130" fill="${i < k ? w : '#fff'}" stroke="${DK}" stroke-width="4"/>`).join(''), z / 200, `Dipotong ${n}, ${sama ? 'sama besar' : 'tidak sama besar'}`); };
  // garis nombor perpuluhan dengan titik; T = label yang dipapar
  const titik = (K, T = i => i % 5 === 0, W = [MH, BR]) => gnom({ p: 0, t: T, isi: (X, y) => K.map((k, i) => `<circle cx="${X(k)}" cy="${y - 30}" r="16" fill="${W[i]}" stroke="${DK}" stroke-width="3"/>`).join('') }).replace(/aria-label="Garis[^"]*"/, `aria-label="Garis nombor, titik di ${K.map(pp)}"`);
  const coklat = (n, k) => { const l = n / 2, s = 440 / l; return gb(460, 230, julat(n).map(i => `<rect x="${10 + i % l * s}" y="${10 + Math.floor(i / l) * 105}" width="${s}" height="105" fill="${i < k ? '#fff' : '#7A4A22'}" stroke="${DK}" stroke-width="4" ${i < k ? 'stroke-dasharray="9 7"' : ''}/>`).join(''), 1, `Coklat ${n} bahagian, ${k} dimakan`); };

  return [
/* 1. Kenali Pecahan */
{ m: [
  () => { const n = R(2, 10), [nm, w] = ambil(WN); return { q: `Apakah pecahan bahagian ${nm}?`, g: rj(n, 1, w), a: pc(1, n), p: ppc(1, n, [[1, n - 1], [1, n + 1], [n - 1, n], [1, n + 2], [1, n - 2]]), w: `1 daripada ${n} bahagian: ${namaPc(1, n)}`, t: 'Kira semua bahagian.' }; },
  () => { const [k, n] = mudah(4), [nm, w] = ambil(WN); return { q: `Apakah pecahan bahagian ${nm}?`, g: rj(n, k, w), a: pc(k, n), p: ppc(k, n, calon(k, n)), w: `${k} daripada ${n} bahagian`, t: `Kira yang ${nm} dahulu.` }; },
  () => { const n = R(2, 10); return { q: 'Berapa bahagian sama besar?', g: rj(n, 1), f: '{0} bahagian', a: n }; },
  () => { const n = R(2, 10), P = [2, 3, 4, 5, 6, 7, 8, 9, 10].filter(x => x !== n); return { q: 'Bagaimana sebut pecahan ini?', g: `<span style="font-size:120px;font-weight:900">${pc(1, n)}</span>`, a: namaPc(1, n), p: ambil(P, 2).map(x => namaPc(1, x)) }; }
], s: [
  () => { const n = R(3, 5), u = R(0, 1), g = [potong(n, 1), potong(n, 0)]; return { q: 'Kertas mana dipotong sama besar?', lebar: true, g: u ? AB(g[1], g[0]) : AB(...g), tetap: ['A', 'B'], a: u ? 'B' : 'A', w: `${n} bahagian mesti sama besar`, t: 'Lihat lebar setiap bahagian.' }; },
  () => { const N = ambil([2, 3, 4, 5, 6, 8, 10], 3); return { q: 'Padankan rajah dengan pecahan.', pasang: N.map(n => [rj(n, 1, undefined, 100, '#fff', ambil(BTK(n).filter(j => j !== 'petak'))), pc(1, n)]), t: 'Kira semua bahagian.' }; },
  () => { const [k, n] = mudah(4), u = R(0, 1); return { q: `Apakah ${u ? 'penyebut' : 'pengangka'} bagi pecahan ini?`, g: `<span style="font-size:120px;font-weight:900">${pc(k, n)}</span>`, a: u ? n : k, w: ['Atas: pengangka', 'Bawah: penyebut'] }; },
  () => { const n = R(4, 10), k = R(2, n - 1); return { q: 'Apakah pecahan bahagian putih?', g: rj(n, k), f: pc('{0}', n), a: n - k, w: `Putih: ${n - k} daripada ${n} bahagian`, t: 'Kira yang tidak berwarna.' }; },
  () => { const n = R(3, 8), w = ambil(WN)[1], j = ambil(BTK(n), 2), m = n + 1; return { q: `Pilih semua rajah yang menunjukkan ${namaPc(1, n)}.`, betul: [rj(n, 1, w, 130, '#fff', j[0]), rj(n, 1, w, 130, '#fff', j[1])], silap: [rj(m, 1, w, 130), rj(n, 2, w, 130)] }; }
], k: [
  () => { const n = ambil([6, 8, 10]), [a, b] = ambil(NM, 2), x = R(1, 3), y = R(1, n - x - 1); return { q: `Coklat ada ${n} bahagian. ${a} makan ${x}. ${b} makan ${y}. Apakah pecahan yang tinggal?`, g: coklat(n, 0), f: pc('{0}', n), a: n - x - y, w: [`${x} + ${y} = ${x + y} bahagian dimakan`, `${n} − ${x + y} = ${n - x - y} bahagian tinggal`], t: 'Kira bahagian yang dimakan dahulu.' }; },
  () => { const n = R(3, 5), u = R(0, 1); return { q: `Adakah bahagian kuning ${namaPc(1, n)}?`, g: potong(n, u, 1, KN, 400), tetap: ['Ya', 'Tidak'], a: u ? 'Ya' : 'Tidak', w: u ? `${n} bahagian sama besar` : 'Bahagiannya tidak sama besar', t: 'Adakah semua bahagian sama besar?' }; },
  () => { let a, b, n; do { a = R(2, 4); b = R(2, 5); n = a + b + 1; } while (fpb(a, n) > 1); return { q: `Bendera ada ${a} jalur merah, ${b} jalur biru dan 1 jalur kuning. Semua sama besar. Apakah pecahan jalur merah?`, f: PCI, a: [a, n], w: [`${a} + ${b} + 1 = ${n} jalur`, `Merah: ${a} daripada ${n}`], t: 'Kira semua jalur dahulu.' }; }
] },
/* 2. Tulis Pecahan */
{ m: [
  () => { const [k, n] = mudah(3), [nm, w] = ambil(WN); return { q: `Tulis pecahan bahagian ${nm}.`, g: rj(n, k, w), f: PCI, a: [k, n], w: `${k} daripada ${n} bahagian`, t: 'Atas: berwarna. Bawah: semua.' }; },
  () => { const n = R(3, 10), k = R(1, n - 1); return { q: `Tulis dalam angka:<br>${namaPc(k, n)}`, f: PCI, a: [k, n], t: 'Pengangka di atas.' }; },
  () => { const n = R(4, 10), k = R(2, n - 1), m = n === 10 ? 9 : n + 1; return { q: 'Bagaimana tulis dalam perkataan?', g: `<span style="font-size:120px;font-weight:900">${pc(k, n)}</span>`, a: namaPc(k, n), p: [namaPc(k, m), namaPc(k - 1, n)] }; },
  () => { const n = R(3, 8), k = R(1, n - 1), w = ambil(WN)[1], j = ambil(BTK(n)), P = [k + 1, k - 1, n - k, k + 2].filter((x, i, A) => x > 0 && x < n && x !== k && A.indexOf(x) === i).slice(0, 2); if (P.length < 2) P.push(n); return { q: `Mana rajah bagi ${pc(k, n)}?`, a: rj(n, k, w, 170, '#fff', j), p: P.map(x => rj(n, x, w, 170, '#fff', j)), t: 'Kira bahagian berwarna.' }; }
], s: [
  () => { const [a, b] = ambil([3, 4, 5, 6, 7, 8, 9], 2), k = R(1, 2); return { q: 'Padankan angka dengan perkataan.', pasang: [[k, a], [k, b], [k + 1, Math.max(a, b)], [1, 10]].map(([x, y]) => [pc(x, y), namaPc(x, y)]) }; },
  () => { const n = R(5, 10), k = R(3, n - 1), c = R(1, k - 1), w = ambil(WN)[1]; return { q: `Perlu warnakan berapa bahagian lagi untuk tunjuk ${pc(k, n)}?`, g: rj(n, c, w), f: '{0} bahagian', a: k - c, w: [`Perlu ${k}. Sudah ada ${c}.`, `${k} − ${c} = ${k - c}`] }; },
  () => { const n = R(4, 8), k = R(2, n - 1), w = ambil(WN)[1], j = ambil(BTK(n), 2); return { q: `Pilih semua rajah yang menunjukkan ${pc(k, n)}.`, betul: [rj(n, k, w, 130, '#fff', j[0]), rj(n, k, w, 130, '#fff', j[1])], silap: [rj(n, k - 1, w, 130), rj(n + 1, k, w, 130)] }; },
  () => { const n = R(5, 10), k = R(2, n - 2), [a, b] = ambil(WN, 2); return { q: `Tulis pecahan ${a[0]} dan pecahan ${b[0]}.`, g: rj(n, k, a[1], 300, b[1]), f: `<span>${a[0]}</span> ${pc('{0}', n)} &nbsp; <span>${b[0]}</span> ${pc('{1}', n)}`, a: [k, n - k], w: [`${a[0]}: ${k} daripada ${n}`, `${b[0]}: ${n - k} daripada ${n}`] }; }
], k: [
  () => { let k, n; do { k = R(2, 5); n = k + R(2, 5); } while (n > 10 || fpb(k, n) > 1 || k >= n - k); return { q: `${ambil(NM)} menulis ${pc(k, n - k)} bagi rajah ini. Tulis pecahan berwarna yang betul.`, g: rj(n, k), f: PCI, a: [k, n], w: ['Penyebut: kira semua bahagian', `${k} daripada ${n} bahagian`], t: 'Penyebut ialah semua bahagian.' }; },
  () => { const n = R(5, 10), d = R(1, n - 2); return { q: `Penyebut saya ${n}. Pengangka saya ${d} kurang daripada penyebut. Tulis pecahan saya.`, f: PCI, a: [n - d, n], w: [`Pengangka: ${n} − ${d} = ${n - d}`, namaPc(n - d, n)] }; },
  () => { const n = ambil([6, 8, 10]), k = R(1, n - 3), y = R(1, n - k - 1); return { q: `Kertas ada ${n} petak. Pagi warnakan ${k} petak. Petang warnakan ${y} petak lagi. Apakah pecahan yang sudah berwarna?`, g: rajah({ j: 'petak', n, k: 0, z: 300 }), f: pc('{0}', n), a: k + y, w: [`${k} + ${y} = ${k + y} petak`, `${k + y} daripada ${n}`] }; }
] },
/* 3. Banding Pecahan */
{ m: [
  () => { const n = R(5, 10), [x, y] = ambil(julat(n - 1).map(i => i + 1), 2), [v, w] = dw(), u = R(0, 1); return { q: `Mana lebih ${u ? 'besar' : 'kecil'}?`, lebar: true, g: jl2([n, x, v, `${x}/${n}`], [n, y, w, `${y}/${n}`]), tetap: [pc(x, n), pc(y, n)], a: pc(u ? Math.max(x, y) : Math.min(x, y), n), t: 'Lihat bahagian berwarna.' }; },
  () => { const [x, y] = ambil([2, 3, 4, 5, 6, 8], 2), [v, w] = dw(), u = R(0, 1); return { q: `Mana lebih ${u ? 'besar' : 'kecil'}?`, lebar: true, g: jl2([x, 1, v, `1/${x}`], [y, 1, w, `1/${y}`]), tetap: [pc(1, x), pc(1, y)], a: pc(1, u ? Math.min(x, y) : Math.max(x, y)), t: 'Lihat bahagian berwarna.' }; },
  () => { const n = R(5, 10), [x, y] = ambil(julat(n - 1).map(i => i + 1), 2); return { q: 'Mana lebih besar?', tetap: [pc(x, n), pc(y, n)], a: pc(Math.max(x, y), n), w: 'Penyebut sama: lihat pengangka', t: 'Penyebut sama. Lihat pengangka.' }; },
  () => { const n = R(4, 8), [x, y] = ambil(julat(n - 1).map(i => i + 1), 2), w = ambil(WN)[1]; return { q: 'Rajah mana menunjukkan pecahan lebih besar?', lebar: true, g: AB(rajah({ n, k: x, w, z: 210 }), rajah({ n, k: y, w, z: 210 })), tetap: ['A', 'B'], a: x > y ? 'A' : 'B', w: `A: ${x} daripada ${n}. B: ${y} daripada ${n}.` }; }
], s: [
  () => { let a, b; do { a = [R(1, 4), R(3, 6)]; b = [R(1, 5), R(4, 8)]; } while (a[0] >= a[1] || b[0] >= b[1] || a[1] === b[1] || Math.abs(nilai(a) - nilai(b)) < .12); const [v, w] = dw(), l = nilai(a) > nilai(b); return { q: `${pc(...a)} ____ ${pc(...b)}`, lebar: true, g: jl2([a[1], a[0], v, `${a[0]}/${a[1]}`], [b[1], b[0], w, `${b[0]}/${b[1]}`]), tetap: ['lebih besar daripada', 'lebih kecil daripada'], a: `lebih ${l ? 'besar' : 'kecil'} daripada`, w: `Jalur ${l ? 'pertama' : 'kedua'} lebih panjang`, t: 'Banding jalur berwarna.' }; },
  () => { const n = R(6, 10); return { q: 'Susun daripada pecahan paling kecil.', susun: ambil(julat(n - 1).map(i => i + 1), 4).sort((a, b) => a - b).map(k => pc(k, n)), t: 'Penyebut sama. Lihat pengangka.' }; },
  () => { const N = ambil([2, 3, 4, 5, 6, 7, 8, 9, 10], 3).sort((a, b) => b - a); return { q: 'Susun daripada pecahan paling kecil.', susun: N.map(n => pc(1, n)), t: 'Makin banyak bahagian, makin kecil.' }; },
  () => { const n = R(7, 10), k = R(3, n - 3); return { q: `Pilih semua pecahan yang lebih besar daripada ${pc(k, n)}.`, betul: [pc(k + 1, n), pc(k + 2, n)], silap: [pc(k - 1, n), pc(k - 2, n)], t: 'Lihat pengangka.' }; },
  () => { const [x, y] = ambil([2, 3, 4, 5, 6, 7, 8, 9, 10], 2); return { q: 'Mana lebih besar?', tetap: [pc(1, x), pc(1, y)], a: pc(1, Math.min(x, y)), w: ['Makin banyak bahagian, makin kecil', `${Math.min(x, y)} bahagian: setiap satu lebih besar`], t: 'Bayangkan kek dipotong.' }; }
], k: [
  () => { const [x, y] = ambil([2, 3, 4, 5, 6], 2), [v, w] = dw(), b = Math.max(x, y); return { q: 'Mana lebih besar?', lebar: true, g: AB(rajah({ n: x, k: x - 1, w: v, z: 180 }), rajah({ n: y, k: y - 1, w, z: 180 })), tetap: [pc(x - 1, x), pc(y - 1, y)], a: pc(b - 1, b), w: ['Banding bahagian putih', `Putih bagi ${namaPc(b - 1, b)} lebih kecil`], t: 'Bahagian putih mana lebih kecil?' }; },
  () => { const n = R(6, 10), k = R(1, n - 3); return { q: `Pecahan ini lebih besar daripada ${pc(k, n)} tetapi lebih kecil daripada ${pc(k + 2, n)}. Tulis pengangkanya.`, f: pc('{0}', n), a: k + 1, w: `${namaPc(k, n)}, ${namaPc(k + 1, n)}, ${namaPc(k + 2, n)}` }; },
  () => { const [a, b, c] = ambil(NM, 3), N = ambil([3, 4, 5, 6, 8, 10], 3), m = Math.max(...N); return { q: `Tiga roti sama besar. ${a} makan ${pc(1, N[0])}, ${b} makan ${pc(1, N[1])}, ${c} makan ${pc(1, N[2])}. Siapa makan paling sedikit?`, tetap: [a, b, c], a: [a, b, c][N.indexOf(m)], w: ['Makin banyak bahagian, makin kecil', `Paling kecil: ${namaPc(1, m)}`], t: 'Penyebut mana paling besar?' }; }
] },
/* 4. Tukar Pecahan kepada Perpuluhan */
{ m: [
  () => { const k = R(1, 9), [nm, w] = ambil(WN); return { q: `Bahagian ${nm} dalam perpuluhan?`, g: rj(10, k, w), a: pp(k), p: px(pp(k), [10 - k, k + 1, k - 1, k + 2, k - 2].filter(x => x > 0 && x < 10).map(pp)), w: `${k} daripada 10 bahagian`, t: 'Berapa daripada 10?' }; },
  () => { const k = R(1, 9); return { q: 'Tulis dalam perpuluhan.', f: `${pc(k, 10)} <span>=</span> {0}`, a: pp(k), t: 'Mula dengan 0 dan titik.' }; },
  () => { const k = ambil([1, 2, 3, 4, 6, 7, 8, 9]); return { q: 'Titik merah menunjukkan perpuluhan apa?', lebar: true, g: titik([k]), a: pp(k), w: `Kira dari 0: ${k} langkah`, t: 'Kira dari 0.' }; },
  () => { const [a, b, c] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 3); return { q: 'Bagaimana sebut perpuluhan ini?', g: `<span style="font-size:130px;font-weight:900">${pp(a)}</span>`, a: namaPp(a), p: [namaPp(b), namaPp(c)] }; },
  () => { const k = R(1, 9); return { q: `Tulis dalam angka:<br>${namaPp(k)}`, a: pp(k) }; }
], s: [
  () => { const K = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 4); return { q: 'Padankan pecahan dengan perpuluhan.', pasang: K.map(k => [pc(k, 10), pp(k)]) }; },
  () => { const K = ambil([2, 3, 5, 7, 8], 3); return { q: 'Padankan rajah dengan perpuluhan.', pasang: K.map(k => [rj(10, k, undefined, 100, '#fff', ambil(['lima10', 'poli', 'bulat'])), pp(k)]) }; },
  () => { const k = R(3, 9), c = R(1, k - 1); return { q: `Perlu warnakan berapa bahagian lagi untuk tunjuk ${pp(k)}?`, g: rj(10, c), f: '{0} bahagian', a: k - c, w: [`${pp(k)} ialah ${k} daripada 10`, `${k} − ${c} = ${k - c}`] }; },
  () => { const k = R(2, 8), w = ambil(WN)[1]; return { q: `Pilih semua rajah yang menunjukkan ${pp(k)}.`, betul: [rj(10, k, w, 130, '#fff', 'bulat'), rj(10, k, w, 130, '#fff', 'petak')], silap: [rj(10, k + 1, w, 130), rj(10, k - 1, w, 130)] }; },
  () => { const k = R(2, 8); return { q: 'Bahagian putih dalam perpuluhan?', g: rj(10, k), a: pp(10 - k), w: [`Putih: ${10 - k} daripada 10`, `${pc(10 - k, 10)} = ${pp(10 - k)}`], t: 'Kira yang tidak berwarna.' }; }
], k: [
  () => { const k = R(2, 9), u = R(0, 1); return { q: `${ambil(NM)} menulis ${pc(k, 10)} sebagai ${u ? k + '.10' : k + '.0'}. Tulis perpuluhan yang betul.`, a: pp(k), w: [namaPp(k), `${k} daripada 10 bahagian`], t: 'Pecahan ini kurang daripada 1.' }; },
  () => { const [a, b] = ambil(NM, 2), x = R(1, 4), y = R(1, 4); return { q: `Reben dipotong 10 bahagian. ${a} guna ${x}. ${b} guna ${y}. Tulis baki reben dalam perpuluhan.`, g: jalur(10, 0, KN, { L: 480, h: 90 }), a: pp(10 - x - y), w: [`${x} + ${y} = ${x + y} bahagian diguna`, `Baki ${10 - x - y} daripada 10: ${pp(10 - x - y)}`] }; },
  () => { const k = R(1, 4), [a, b] = ambil(WN, 2); return { q: `Rajah ada ${a[0]} dan ${b[0]} sahaja. Bahagian ${a[0]} ialah ${pp(k)}. Bahagian ${b[0]} dalam perpuluhan?`, a: pp(10 - k), w: [`${a[0]}: ${k} daripada 10`, `${b[0]}: ${10 - k} daripada 10`], t: 'Semuanya 10 bahagian.' }; }
] },
/* 5. Banding Perpuluhan dan Pecahan */
{ m: [
  () => { const [x, y] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 2), [v, w] = dw(), u = R(0, 1); return { q: `Mana lebih ${u ? 'besar' : 'kecil'}?`, lebar: true, g: jl2([10, x, v, pp(x)], [10, y, w, pp(y)]), tetap: [pp(x), pp(y)], a: pp(u ? Math.max(x, y) : Math.min(x, y)), t: 'Banding jalur berwarna.' }; },
  () => { const [x, y] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 2); return { q: 'Titik mana menunjukkan perpuluhan lebih besar?', lebar: true, g: titik([x, y], () => true), tetap: ['merah', 'biru'], a: x > y ? 'merah' : 'biru', w: `Merah ${pp(x)}. Biru ${pp(y)}.`, t: 'Semakin ke kanan, semakin besar.' }; },
  () => { const [x, y] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 2); return { q: `${pp(x)} ____ ${pp(y)}`, tetap: ['lebih besar daripada', 'lebih kecil daripada'], a: `lebih ${x > y ? 'besar' : 'kecil'} daripada`, w: `${x} daripada 10 dan ${y} daripada 10` }; },
  () => { const [x, y] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 2), [v, w] = dw(); return { q: 'Mana lebih besar?', lebar: true, g: jl2([10, x, v, `${x}/10`], [10, y, w, pp(y)]), tetap: [pc(x, 10), pp(y)], a: x > y ? pc(x, 10) : pp(y), t: 'Banding jalur berwarna.' }; }
], s: [
  () => { const x = R(1, 9), y = ambil([x, R(1, 9), R(1, 9)]), u = R(0, 1), P = ['kurang daripada', 'sama dengan', 'lebih daripada']; return { q: `${u ? pc(x, 10) : pp(x)} ____ ${u ? pp(y) : pc(y, 10)}`, lebar: true, g: gnom(), tetap: P, a: P[Math.sign(x - y) + 1], w: `${u ? pc(x, 10) + ' = ' + pp(x) : pc(y, 10) + ' = ' + pp(y)}`, t: 'Cari kedua-duanya pada garis.' }; },
  () => ({ q: 'Susun daripada perpuluhan paling kecil.', susun: ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 4).sort((a, b) => a - b).map(pp) }),
  () => { const k = R(3, 7); return { q: `Pilih semua yang lebih besar daripada ${pp(k)}.`, betul: [pc(k + 1, 10), pp(k + 2)], silap: [pp(k - 1), pc(k - 2, 10), pc(k, 10)], t: 'Tukar pecahan kepada perpuluhan.' }; },
  () => { const k = R(1, 7); return { q: `Perpuluhan mana di antara ${pp(k)} dengan ${pp(k + 2)}?`, lebar: true, g: titik([k, k + 2], i => i === k || i === k + 2 || i % 10 === 0), a: pp(k + 1), w: `${pp(k)}, ${pp(k + 1)}, ${pp(k + 2)}`, t: 'Lihat tanda di tengah.' }; }
], k: [
  () => { const K = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 4).sort((a, b) => a - b), u = R(0, 1); return { q: 'Susun daripada paling kecil.', susun: K.map((k, i) => i % 2 === u ? pc(k, 10) : pp(k)), t: 'Tukar pecahan kepada perpuluhan.' }; },
  () => { const N = ambil(NM, 3), K = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 3), m = Math.max(...K); return { q: `Botol sama besar. Air ${N[0]} ${pp(K[0])} botol. Air ${N[1]} ${pc(K[1], 10)} botol. Air ${N[2]} ${pp(K[2])} botol. Air siapa paling banyak?`, tetap: N, a: N[K.indexOf(m)], w: [`${pc(K[1], 10)} = ${pp(K[1])}`, `Paling besar: ${pp(m)}`], t: 'Tukar pecahan kepada perpuluhan.' }; },
  () => { const [a, b, c, d] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 4).sort((x, y) => x - y); return { q: 'Pilih semua ayat yang betul.', betul: [`${pp(c)} lebih daripada ${pc(a, 10)}`, `${pc(b, 10)} sama dengan ${pp(b)}`], silap: [`${pp(a)} lebih daripada ${pc(d, 10)}`, `${pc(c, 10)} kurang daripada ${pp(b)}`] }; }
] },
/* 6. Selesaikan Masalah */
{ m: [
  () => { const n = ambil([6, 8, 10]), k = R(1, n - 1), a = ambil(NM); return { q: `${a} makan ${k} daripada ${n} bahagian coklat. Apakah pecahan yang dimakan?`, g: coklat(n, k), a: pc(k, n), p: ppc(k, n, calon(k, n)), w: `${k} daripada ${n}: ${namaPc(k, n)}` }; },
  () => { const [x, y] = ambil([3, 4, 5, 6, 8], 2), N = ambil(NM, 2); return { q: 'Piza sama besar. Bahagian merah dimakan. Siapa makan lebih banyak?', lebar: true, g: [x, y].map((n, i) => `<div style="display:flex;align-items:center;gap:14px;padding:0 20px"><span class="nm">${N[i]}</span>${rajah({ n, k: 1, w: MH, l: '#FFE9B0', z: 200 })}</div>`).join(''), tetap: N, a: x < y ? N[0] : N[1], w: `${pc(1, Math.min(x, y))} lebih besar daripada ${pc(1, Math.max(x, y))}`, t: 'Lihat potongan merah.' }; },
  () => { const k = ambil([1, 2, 3, 4, 6, 7, 8, 9]), [a, b] = ambil(WN, 2); return { q: `Ini corak tikar. Bahagian ${a[0]} dalam perpuluhan?`, g: rj(10, k, a[1], 300, b[1], 'petak'), a: pp(k), p: px(pp(k), [10 - k, k + 1, k - 1, k + 2, k - 2].filter(x => x > 0 && x < 10).map(pp)), w: `${k} daripada 10` }; }
], s: [
  () => { const [x, y] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 2), N = ambil(NM, 2); return { q: `Reben ${N[0]} ${pc(x, 10)} meter. Reben ${N[1]} ${pp(y)} meter. Reben siapa lebih panjang?`, lebar: true, g: gnom(), tetap: N, a: x > y ? N[0] : N[1], w: `${pc(x, 10)} = ${pp(x)}`, t: 'Cari pada garis nombor.' }; },
  () => { const n = R(5, 10), k = R(3, n - 1), d = R(1, k - 1), [a, b] = ambil(NM, 2); return { q: `${a} mewarna ${k} bahagian. ${b} mewarna ${d} kurang daripada ${a}. Apakah pecahan ${b}?`, g: rj(n, k), f: pc('{0}', n), a: k - d, w: [`${k} − ${d} = ${k - d} bahagian`, `${k - d} daripada ${n}`] }; },
  () => { const n = R(5, 10), k = R(2, n - 2); return { q: `Kek dipotong ${n} bahagian sama besar. ${k} bahagian dimakan. Apakah pecahan kek yang tinggal?`, a: pc(n - k, n), p: ppc(n - k, n, [[k, n], [n - k + 1, n], [n - k - 1, n], [k, n - k], [n - k, k], [1, n]]), w: [`${n} − ${k} = ${n - k} bahagian`, `${n - k} daripada ${n}`] }; },
  () => { const N = ambil(NM, 4), K = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 4), P = N.map((x, i) => [x, K[i]]); return { q: `Lompatan siput (meter): ${P.map(([x, k]) => `${x} ${pp(k)}`).join(', ')}. Susun daripada paling dekat.`, susun: [...P].sort((a, b) => a[1] - b[1]).map(p => p[0]) }; }
], k: [
  () => { const x = R(2, 4), y = R(1, 4), t = 10 - x - y; return { q: `Kebun ada 10 bahagian sama besar. ${x} ditanam sayur. ${y} ditanam bunga. Tulis bahagian kosong dalam perpuluhan.`, g: rajah({ j: 'petak', n: 10, k: 0, z: 320 }), a: pp(t), w: [`10 − ${x} − ${y} = ${t} bahagian`, `${t} daripada 10: ${pp(t)}`] }; },
  () => { const x = R(5, 9), y = R(1, x - 2); return { q: `Ada ${pp(x)} balang air. ${pc(y, 10)} balang dituang keluar. Tulis baki air dalam perpuluhan.`, g: gb(200, 280, `<rect x="30" y="20" width="110" height="250" rx="10" fill="#fff" stroke="${DK}" stroke-width="5"/><rect x="33" y="${267 - x * 24}" width="104" height="${x * 24}" fill="${BR}"/>${julat(9).map(i => grs(116, 267 - (i + 1) * 24, 138, 267 - (i + 1) * 24, DK, 4)).join('')}`, 1.1, `Balang 10 senggatan, air ${x}`), a: pp(x - y), w: [`${x} bahagian − ${y} bahagian = ${x - y} bahagian`, `${x - y} daripada 10: ${pp(x - y)}`], t: 'Kira bahagian daripada 10.' }; },
  () => { const N = ambil(NM, 3), [a, b, c] = ambil([2, 3, 4, 5, 6, 8, 9, 10], 3), m = Math.min(a, b, c); return { q: `Kuih lapis sama besar. Setiap orang ambil 1 potong. ${N[0]} potong kepada ${a}, ${N[1]} ${b}, ${N[2]} ${c}. Siapa dapat potongan paling besar?`, tetap: N, a: N[[a, b, c].indexOf(m)], w: ['Makin sedikit bahagian, makin besar', `Paling besar: ${namaPc(1, m)}`], t: 'Potong banyak, jadi kecil.' }; }
] }
  ];
});
