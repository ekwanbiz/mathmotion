'use strict';
/* Tahun 3 · Bab 1: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Nombor rawak setiap kali. */
latihan(({ R, ambil, px, f, kocok }) => {
  const T4 = ['ribu', 'ratus', 'puluh', 'sa'], KU = [1000, 100, 10, 1];
  const nom = () => R(1, 9) * 1000 + R(1, 9) * 100 + R(1, 9) * 10 + R(1, 9);
  const lain = n => { let x; do x = nom(); while (x === n); return x; };
  // Nombor dengan digit berbeza, supaya setiap digit ada satu tempat sahaja
  const beza = () => +ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 4).join('');
  const tukar = n => { const d = String(n).split(''); [d[1], d[2]] = [d[2], d[1]]; return +d.join(''); };
  const F = a => a.map(f), kt = kataTeks;
  const blokG = (r, t, p, s) => `<div class="baris">${blok('b1000', r, 74, 74)}</div><div class="baris">${blok('b100', t, 54, 54)}</div><div class="baris">${blok('b10', p, 14, 66)}</div><div class="baris">${blok('b1', s, 22, 22)}</div>`;
  const cerakin = n => digit(n).map((d, i) => d * KU[i]).filter(Boolean).map(f).join(' + ');
  const pola = (a, l, n = 5) => Array.from({ length: n }, (_, i) => a + l * i);
  const jujuk = (a, kos) => a.map((x, i) => kos.includes(i) ? `{${kos.indexOf(i)}}` : `<span>${f(x)}</span>`).join('<span style="margin-left:-8px">,</span>');
  // Garis nombor a hingga b dengan penanda pada n
  const gn = (a, b, n) => { const g = garis(a, b, (b - a) / 10, v => v === a || v === b); return g.svg(`<path d="M${g.x(n)} 26v44m-13-15 13 15 13-15" stroke="#D62839" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`); };
  const bundar = (n, k) => Math.round(n / k) * k;
  // Cari n supaya tidak jatuh tepat pada gandaan k
  const takBulat = k => { let n; do n = R(1001, 9899); while (n % k === 0); return n; };

  return [
/* 1. Kenal dan Tulis Nombor */
{ m: [
  () => { const n = beza(); return { q: `Pilih nombor bagi<br>${kt(n)}.`, a: f(n), p: F(px(n, [tukar(n), n + 1000 > 9999 ? n - 1000 : n + 1000, n - n % 1000 + n % 100])) }; },
  () => { const n = beza(); return { q: `Tulis dalam angka:<br>${kt(n)}`, a: n }; },
  () => { const n = R(1, 9) * 1000 + R(1, 9) * 10; return { q: `Tulis dalam angka:<br>${kt(n)}`, a: n, w: 'Tiada ratus dan sa: tulis 0', t: 'Tempat yang kosong ditulis 0.' }; }
], s: [
  () => { const n = R(1, 9) * 1000 + R(1, 9), a = String(n)[0], b = n % 10; return { q: `${f(n)} dalam perkataan`, a: kt(n), p: [kt(a * 1000 + b * 100), kt(a * 1000 + b * 10), kt(a * 100 + b)], w: `${a} ribu, 0 ratus, 0 puluh, ${b} sa` }; },
  () => { const r = R(1, 9), t = R(1, 9), s = R(1, 9), N = [r * 1000 + t * 100 + s, r * 1000 + t * 10 + s, r * 1000 + t * 100 + s * 10]; const P = [...new Set(N)].map(n => [f(n), kt(n)]); return { q: 'Padankan angka dengan perkataan.', pasang: P }; },
  () => { const n = R(1, 9) * 1000 + R(11, 19); return { q: `Tulis dalam angka:<br>${kt(n)}`, a: n, w: `${kt(n - n % 100)} = ${f(n - n % 100)}<br>${kt(n % 100)} = ${n % 100}`, t: 'Tiada ratus. Tulis 0.' }; }
], k: [
  () => { const n = R(1, 8) * 1000 + R(1, 9) * 100 + R(1, 9), s = +(String(n)[0] + '0' + String(n)[1] + String(n)[3]); return { q: `Adam menulis "${kt(n)}" sebagai ${f(s)}. Tulis nombor yang betul.`, a: n, w: `${f(s)} ialah ${kt(s)}`, t: 'Semak digit ratus dan puluh.' }; },
  () => { const d = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => b - a), n = +(d.join('') + '0'); return { q: `Guna semua kad ${kocok([...d, 0]).join(', ')}. Tulis nombor empat digit yang paling besar.`, a: n, w: ['Susun digit daripada besar kepada kecil', kt(n)], t: 'Digit paling besar di tempat ribu.' }; }
] },
/* 2. Teroka Nombor */
{ m: [
  () => { const [r, t, p, s] = [R(1, 3), R(1, 5), R(1, 6), R(1, 7)]; return { q: 'Apakah nombor ini?', g: blokG(r, t, p, s), a: r * 1000 + t * 100 + p * 10 + s, w: `${r} ribu ${t} ratus ${p} puluh ${s} sa` }; },
  () => { const n = beza(), i = R(0, 3), d = digit(n)[i]; return { q: `Nilai tempat bagi digit <span style="color:#D62839">${d}</span> dalam ${f(n)}`, tetap: T4, a: T4[i] }; },
  () => { const n = beza(), i = R(0, 3), d = digit(n)[i]; return { q: `Nilai digit <span style="color:#D62839">${d}</span> dalam ${f(n)}`, a: f(d * KU[i]), p: KU.filter((_, k) => k !== i).map(k => f(d * k)), w: `Digit ${d} di tempat ${T4[i]}` }; }
], s: [
  () => { const n = beza(), d = digit(n); return { q: `Cerakinkan ${f(n)} ikut nilai digit.`, f: '{0} + {1} + {2} + {3}', a: d.map((x, i) => x * KU[i]), w: d.map((x, i) => `${x} ${T4[i]}`).join(', ') }; },
  () => { const n = beza(), d = digit(n); return { q: `Cerakinkan ${f(n)} ikut nilai tempat.`, f: '{0} ribu + {1} ratus + {2} puluh + {3} sa', a: d, w: cerakin(n) }; },
  () => { const r = R(1, 9), p = R(1, 9), s = R(1, 9), n = r * 1000 + p * 10 + s; return { q: `${f(r * 1000)} + ${p * 10} + ${s} = ?`, a: n, w: 'Tiada ratus: tulis 0 di tempat ratus', t: 'Ratus tiada. Apa yang ditulis?' }; }
], k: [
  () => { const r = R(1, 8), t = R(11, 19), n = r * 1000 + t * 100; return { q: `${r} ribu dan ${t} ratus. Apakah nombornya?`, a: n, w: [`${t} ratus = 1 ribu ${t - 10} ratus`, `${r} ribu + 1 ribu ${t - 10} ratus = ${f(n)}`], t: '10 ratus = 1 ribu.' }; },
  () => { const d = R(2, 9), [a, b] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d), 2), n = +`${d}${a}${d}${b}`; return { q: `Beza antara nilai dua digit ${d} dalam ${f(n)}`, a: d * 1000 - d * 10, w: [`Nilai digit ${d}: ${f(d * 1000)} dan ${d * 10}`, `${f(d * 1000)} − ${d * 10} = ${f(d * 990)}`], t: 'Cari nilai setiap digit dahulu.' }; }
] },
/* 3. Banding Nombor */
{ m: [
  () => { const a = nom(), b = lain(a); return { q: 'Nombor mana lebih besar?', tetap: [f(a), f(b)], a: f(Math.max(a, b)) }; },
  () => { const a = nom(), b = lain(a); return { q: `${f(a)} ialah ____ ${f(b)}.`, tetap: ['lebih besar daripada', 'lebih kecil daripada'], a: a > b ? 'lebih besar daripada' : 'lebih kecil daripada' }; },
  () => { const r = R(1, 9) * 1000, t = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 2), a = r + t[0] * 100 + R(1, 99), b = r + t[1] * 100 + R(1, 99); return { q: 'Nombor mana lebih kecil?', tetap: [f(a), f(b)], a: f(Math.min(a, b)), w: 'Ribu sama. Banding ratus.' }; }
], s: [
  () => { const h = R(10, 99) * 100, [x, y] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 2), a = h + x * 10 + R(0, 9), b = h + y * 10 + R(0, 9); return { q: 'Nombor mana lebih besar?', tetap: [f(a), f(b)], a: f(Math.max(a, b)), w: [`Ribu dan ratus sama. Banding puluh.`, `${Math.max(x, y)} puluh lebih besar daripada ${Math.min(x, y)} puluh`] }; },
  () => { const n = R(1500, 9400), b = [0, 1, 2].map(i => n + i * 90 + R(5, 80)), s = [0, 1].map(i => n - i * 90 - R(5, 80)); return { q: `Pilih semua nombor yang lebih besar daripada ${f(n)}.`, betul: F(b), silap: F(s) }; },
  () => { const n = R(20, 90) * 100 + R(20, 70), a = n - R(1, 9), b = n + R(1, 9); return { q: `Nombor mana berada di antara ${f(a)} dengan ${f(b)}?`, a: f(n), p: F([a - R(2, 9), b + R(2, 9), n + 100]), w: `${f(a)}, ${f(n)}, ${f(b)}` }; }
], k: [
  () => { const r = R(2, 9), a = R(1, 8), p = R(1, 8); return { q: `${r} ${a}▢2 lebih besar daripada ${r} ${a}${p}5. Digit paling kecil untuk ▢?`, a: p + 1, w: [`Jika ▢ = ${p}: ${r} ${a}${p}2 lebih kecil`, `Jika ▢ = ${p + 1}: ${r} ${a}${p + 1}2 lebih besar`], t: 'Banding puluh, kemudian sa.' }; },
  () => { const x = R(31, 48) * 100 + R(10, 90), b = R(1, 9) * 10, c = b + ambil([-30, -20, -10, 10, 20, 30].filter(k => b + k > 0)), y = x + b, z = y - c, N = [['Aina', x], ['Budi', y], ['Chong', z]]; return { q: `Aina ada ${f(x)} manik. Budi ada ${b} lebih daripada Aina. Chong ada ${c} kurang daripada Budi. Siapa ada paling sedikit?`, tetap: N.map(k => k[0]), a: N.sort((p, q) => p[1] - q[1])[0][0], w: [`Budi: ${f(x)} + ${b} = ${f(y)}`, `Chong: ${f(y)} − ${c} = ${f(z)}`] }; }
] },
/* 4. Susun dan Bilang Nombor */
{ m: [
  () => ({ q: 'Susun secara tertib menaik.', susun: F(pola(R(10, 80) * 100, R(3, 9) * 100, 4).map((x, i) => x + i).filter(x => x < 10000).slice(0, 4)) }),
  () => { const a = R(10, 80) * 100 + R(0, 9) * 10; return { q: 'Bilang seratus-seratus.', f: jujuk(pola(a, 100), [3, 4]), a: [a + 300, a + 400] }; },
  () => { const a = R(1, 5) * 1000 + R(0, 9) * 100; return { q: 'Bilang seribu-seribu.', f: jujuk(pola(a, 1000), [2, 4]), a: [a + 2000, a + 4000] }; }
], s: [
  () => { const r = R(1, 9) * 1000, t = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 4).sort((a, b) => b - a); return { q: 'Susun secara tertib menurun.', susun: F(t.map(x => r + x * 100 + R(0, 99))) }; },
  () => { const a = R(20, 90) * 100 + R(1, 9) * 10; return { q: 'Bilang menurun sepuluh-sepuluh.', f: jujuk(pola(a, -10), [2, 3]), a: [a - 20, a - 30], w: 'Setiap nombor kurang 10' }; },
  () => { const a = R(20, 95) * 100 + R(1, 9), d = [a, a + 90, a + 9 * 9, a + 18]; return { q: 'Nombor mana paling besar?', a: f(a + 90), p: F(px(a + 90, [a, a + 81, a + 18])), w: 'Ribu dan ratus sama. Banding puluh.' }; }
], k: [
  () => { const [a, b, c, d] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 4), n = R(1, 9), N = [a, b, c].map(x => n * 1000 + x * 100 + d * 10 + x).sort((x, y) => x - y), i = R(0, 1); return { q: `${kocok(N).map(f).join(', ')}<br>Nombor yang di tengah apabila disusun?`, a: N[1], w: N.map(f).join(', ') }; },
  () => { const a = R(6, 9) * 1000 + 200, l = 100; return { q: `Bilang menurun seratus-seratus.`, f: jujuk(pola(a, -l), [2, 3, 4]), a: [a - 200, a - 300, a - 400], w: `${f(a - 200)} kurang 100 ialah ${f(a - 300)}`, t: 'Ribu berubah selepas ratus menjadi 0.' }; }
] },
/* 5. Anggar Lebih atau Kurang */
{ m: [
  () => { const r = R(2, 8) * 1000, n = R(1, 9) * 10, up = R(0, 1); return { q: `Rujukan ${f(r)}. Adakah ${f(up ? r + n : r - n)} lebih atau kurang?`, tetap: [`lebih daripada ${f(r)}`, `kurang daripada ${f(r)}`], a: `${up ? 'lebih' : 'kurang'} daripada ${f(r)}` }; },
  () => { const r = R(1, 4) * 1000; return { q: `Satu balang penuh ada ${f(r * 2)} manik. Anggarkan bilangan manik dalam separuh balang.`, a: f(r), p: F([r * 2, r * 3, r / 10]) , w: `Separuh daripada ${f(r * 2)} ialah ${f(r)}` }; },
  () => { const r = R(1, 4) * 1000; return { q: `Satu kotak ada ${f(r)} butang. Anggarkan bilangan butang dalam 2 kotak yang sama.`, a: f(r * 2), p: F([r, r / 2, r * 4]), w: `${f(r)} + ${f(r)} = ${f(r * 2)}` }; }
], s: [
  () => { const r = R(2, 9) * 1000, b = R(1, 4) * 10; return { q: `Bilangan guli hampir ${f(r)}, tetapi kurang sedikit. Anggaran yang munasabah?`, a: f(r - b), p: F([r + b, r / 2, r - 1000 + b]), w: `${f(r - b)} kurang sedikit daripada ${f(r)}` }; },
  () => { const r = R(1, 3) * 1000; return { q: `Satu rak ada ${f(r)} buku. Rak kedua separuh penuh. Anggarkan jumlah buku.`, a: f(r * 1.5), p: F([r / 2, r * 2, r * 3]), w: [`Separuh rak: ${f(r / 2)}`, `${f(r)} + ${f(r / 2)} = ${f(r * 1.5)}`] }; },
  () => { const r = R(1, 2) * 1000; return { q: `Satu balang ada ${f(r)} gula-gula. Anggarkan bilangan gula-gula dalam 3 balang yang sama.`, a: r * 3, w: `${f(r)} + ${f(r)} + ${f(r)} = ${f(r * 3)}` }; }
], k: [
  () => { const r = R(1, 4) * 2000; return { q: `Tangki penuh berisi ${f(r)} bola kecil. Sekarang tinggal suku. Anggarkan bola yang tinggal.`, a: r / 4, w: [`Separuh: ${f(r / 2)}`, `Separuh lagi: ${f(r / 4)}`], t: 'Suku ialah separuh daripada separuh.' }; },
  () => { const r = R(2, 4) * 1000, n = R(1, 4) * 100; return { q: `Beg A ada ${f(r)} biji beras. Beg B dua kali Beg A, tetapi kurang ${n}. Berapakah biji beras dalam Beg B?`, a: r * 2 - n, w: [`Dua kali: ${f(r * 2)}`, `${f(r * 2)} − ${n} = ${f(r * 2 - n)}`] }; }
] },
/* 6. Bundar Nombor */
{ m: [
  () => { const n = takBulat(10); return { q: `Bundarkan ${f(n)} kepada puluh terdekat.`, lebar: true, g: gn(Math.floor(n / 10) * 10, Math.floor(n / 10) * 10 + 10, n), a: bundar(n, 10), t: 'Lihat digit sa.' }; },
  () => { const n = takBulat(100); return { q: `Bundarkan ${f(n)} kepada ratus terdekat.`, a: f(bundar(n, 100)), p: F(px(bundar(n, 100), [Math.floor(n / 100) * 100, Math.ceil(n / 100) * 100, bundar(n, 10), bundar(n, 100) + 100, bundar(n, 100) - 100])), w: `Digit puluh ialah ${digit(n)[2]}`, t: 'Lihat digit puluh.' }; },
  () => { const n = takBulat(1000), i = R(1, 3); return { q: `Untuk membundarkan ${f(n)} kepada ${T4[i - 1]} terdekat, lihat digit di tempat mana?`, tetap: ['ratus', 'puluh', 'sa'], a: T4[i] }; }
], s: [
  () => { const n = takBulat(1000), d = digit(n)[1]; return { q: `Bundarkan ${f(n)} kepada ribu terdekat.`, a: bundar(n, 1000), w: [`Digit ratus ialah ${d}`, d >= 5 ? '5 atau lebih: tambah 1 ribu' : 'Kurang daripada 5: ribu kekal'], t: 'Lihat digit ratus.' }; },
  () => { let n; do n = beza(); while (new Set([bundar(n, 10), bundar(n, 100), bundar(n, 1000)]).size < 3 || bundar(n, 1000) > 9999); return { q: `Bundarkan ${f(n)}. Padankan.`, pasang: [['puluh terdekat', f(bundar(n, 10))], ['ratus terdekat', f(bundar(n, 100))], ['ribu terdekat', f(bundar(n, 1000))]] }; },
  () => { const b = R(12, 98) * 100, y = ambil([-48, -31, -12, 7, 23, 49, 45, -50], 3), x = ambil([-51, -63, 50, 58, 71], 2); return { q: `Pilih semua nombor yang menjadi ${f(b)} apabila dibundarkan kepada ratus terdekat.`, betul: F(y.map(k => b + k)), silap: F(x.map(k => b + k)), t: 'Lihat digit puluh.' }; }
], k: [
  () => { const b = R(12, 98) * 100; return { q: `Satu nombor menjadi ${f(b)} apabila dibundarkan kepada ratus terdekat. Apakah nombor yang paling kecil?`, a: b - 50, w: [`${f(b - 50)} menjadi ${f(b)}`, `${f(b - 51)} menjadi ${f(b - 100)}`], t: 'Digit puluh mesti 5 atau lebih.' }; },
  () => { const b = R(12, 98) * 100; return { q: `Satu nombor menjadi ${f(b)} apabila dibundarkan kepada ratus terdekat. Apakah nombor yang paling besar?`, a: b + 49, w: [`${f(b + 49)} menjadi ${f(b)}`, `${f(b + 50)} menjadi ${f(b + 100)}`], t: 'Digit puluh mesti kurang daripada 5.' }; }
] },
/* 7. Pola Nombor */
{ m: [
  () => { const l = ambil([10, 100, 1000]), a = l === 1000 ? R(1, 5) * 1000 : R(10, 80) * 100; return { q: 'Lengkapkan pola.', f: jujuk(pola(a, l), [4]), a: a + l * 4 }; },
  () => { const a = R(11, 90) * 100, l = ambil([1, 10, 100]); return { q: `${pola(a, l).map(f).join(', ')}<br>Apakah pola ini?`, tetap: ['tambah 1', 'tambah 10', 'tambah 100'], a: `tambah ${l}` }; },
  () => { const a = R(20, 90) * 100, l = ambil([1, 10, 100]); const u = ambil([1, -1]); return { q: `${pola(a, u * l).map(f).join(', ')}<br>Pola menaik atau menurun?`, tetap: ['menaik', 'menurun'], a: u > 0 ? 'menaik' : 'menurun' }; }
], s: [
  () => { const l = R(2, 9), a = R(100, 900) * 10; return { q: 'Lengkapkan pola.', f: jujuk(pola(a, l), [2, 4]), a: [a + l * 2, a + l * 4], w: `Tambah ${l} setiap kali` }; },
  () => { const l = R(2, 9), a = R(120, 900) * 10; return { q: 'Lengkapkan pola.', f: jujuk(pola(a, -l), [3, 4]), a: [a - l * 3, a - l * 4], w: `Tolak ${l} setiap kali` }; },
  () => { const l = ambil([10, 100]), a = R(20, 80) * 100 + 50; return { q: `${pola(a, -l, 4).map(f).join(', ')}<br>Pola ini menurun berapa setiap kali?`, a: l, w: `${f(a)} − ${f(a - l)} = ${l}` }; }
], k: [
  () => { const l = R(3, 9), a = R(100, 900) * 10; return { q: 'Cari nombor pertama dan nombor terakhir.', f: jujuk(pola(a, l), [0, 4]), a: [a, a + l * 4], w: [`Pola: tambah ${l}`, `${f(a + l)} − ${l} = ${f(a)}`], t: 'Cari beza dua nombor bersebelahan.' }; },
  () => { const l = ambil([5, 10, 100]), a = R(20, 80) * 100, i = R(1, 3), p = pola(a, l), x = p[i] + (l === 100 ? 10 : 1), q = [...p]; q[i] = x; return { q: `${q.map(f).join(', ')}<br>Satu nombor salah dalam pola tambah ${l}. Tulis nombor yang betul untuk menggantikannya.`, a: p[i], w: [`${f(x)} salah`, `${f(p[i - 1])} + ${l} = ${f(p[i])}`] }; }
] },
/* 8. Selesaikan Masalah */
{ m: [
  () => { const N = ambil([['Aina', nom()], ['Wei Ling', nom()], ['Kumar', nom()]], 3); if (new Set(N.map(k => k[1])).size < 3) N[0][1] = 9999; const m = [...N].sort((a, b) => b[1] - a[1])[0]; return { q: `Skor permainan:<br>${N.map(k => `${k[0]} ${f(k[1])}`).join(', ')}<br>Siapa dapat skor paling tinggi?`, tetap: N.map(k => k[0]), a: m[0] }; },
  () => { const n = takBulat(1000); return { q: `${f(n)} orang menonton perlawanan. Bilangan itu kira-kira berapa ribu?`, a: f(bundar(n, 1000)), p: F(px(bundar(n, 1000), [Math.floor(n / 1000) * 1000, Math.ceil(n / 1000) * 1000, bundar(n, 1000) + 2000, bundar(n, 1000) + 1000].filter(Boolean))), w: `Bundarkan kepada ribu terdekat` }; },
  () => { const r = R(1, 9), t = R(1, 9), s = R(1, 9); return { q: `Kedai ada ${r} kotak 1 000 butang, ${t} beg 100 butang dan ${s} biji butang. Jumlah butang?`, a: r * 1000 + t * 100 + s, w: `${f(r * 1000)} + ${t * 100} + ${s}` }; }
], s: [
  () => { const a = R(11, 60) * 100, l = R(2, 9) * 10; return { q: `Tabung kelas ada ${f(a)} sen pada minggu pertama. Setiap minggu bertambah ${l} sen. Berapa sen pada minggu keempat?`, a: a + 3 * l, w: pola(a, l, 4).map(f).join(', ') , t: 'Tulis pola untuk empat minggu.' }; },
  () => { const n = R(2, 8) * 1000 + R(1, 9) * 100, x = n + R(1, 49), y = n - R(1, 49); return { q: `Sekolah A ada ${f(x)} murid. Sekolah B ada ${f(y)} murid. Bundarkan setiap satu kepada ratus terdekat.`, f: 'A: {0} &nbsp; B: {1}', a: [n, n], w: 'Dua sekolah: anggaran yang sama' }; },
  () => { const r = R(1, 8) * 1000, N = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).map(x => r + x * 100 + R(0, 99)), K = ['Kampung Damai', 'Kampung Jati', 'Kampung Melor'], P = K.map((k, i) => [k, N[i]]).sort((a, b) => a[1] - b[1]); return { q: `Penduduk: ${K.map((k, i) => `${k} ${f(N[i])}`).join(', ')}. Susun daripada paling sedikit.`, susun: P.map(p => p[0]) }; }
], k: [
  () => { const [a, b, c, d] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 4); return { q: `Saya nombor empat digit. Digit ribu ${a}. Digit sa ${d}. Nilai digit ratus ialah ${b}00. Nilai digit puluh ialah ${c}0. Siapakah saya?`, a: +`${a}${b}${c}${d}`, w: `${a} ribu ${b} ratus ${c} puluh ${d} sa` }; },
  () => { const a = R(3, 8) * 1000, l = R(2, 4) * 100, n = R(3, 4); return { q: `Kilang ada ${f(a)} botol. Setiap hari ${l} botol dijual. Berapa botol tinggal selepas ${n} hari?`, a: a - l * n, w: pola(a, -l, n + 1).map(f).join(', '), t: 'Bilang menurun setiap hari.' }; }
] }
  ];
});
