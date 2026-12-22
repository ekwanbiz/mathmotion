'use strict';
/* Tahun 2 · Bab 2: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Nombor rawak setiap kali. */
latihan(({ R, ambil, px, f, kocok }) => {
  const NM = ['Aina', 'Wei Jie', 'Kavitha', 'Danish', 'Mei Ling', 'Arif', 'Devi', 'Siti', 'Raju', 'Jalil'];
  const d3 = n => String(n).padStart(3, '0').split('').map(Number), T3 = ['ratus', 'puluh', 'sa'];
  // berapa kali bawa (tambah) atau tukar (tolak)
  const bawa = (a, b) => { let c = 0, n = 0; for (let k = 0; k < 3; k++) { c = Math.floor(a / 10 ** k) % 10 + Math.floor(b / 10 ** k) % 10 + c > 9 ? 1 : 0; n += c; } return n; };
  const tukar = (a, b) => bawa(a - b, b);
  const psgT = (n, bmin = 101, bmax = 799) => { let a, b; do { a = R(111, 879); b = R(bmin, bmax); } while (a + b > 989 || bawa(a, b) !== n || b % 10 === 0 || a % 10 === 0); return [a, b]; };
  const psgO = (n, bmin = 101, bmax = 799) => { let a, b; do { a = R(211, 989); b = R(bmin, bmax); } while (a - b < 21 || tukar(a, b) !== n || b % 10 === 0 || a % 10 === b % 10); return [a, b]; };
  // bentuk lazim tanpa langkah. h = baris jawapan (boleh kosong)
  const lz = (op, N, h = '') => petak('l' + R(1, 1e6), 3, [...N.map((x, i) => ({ d: x, s: i === N.length - 1 ? op : '' })), { d: h, g: true }], { m: 0, c: 92, h: N.length > 2 ? 60 : 68 });
  const AB = (a, b) => ['A', 'B'].map((t, i) => `<div class="kerja" style="gap:14px;padding:0 24px"><span class="lb" style="font-size:36px;min-width:62px;background:#FFE27A">${t}</span>${[a, b][i]}</div>`).join('');
  // blok; sl = blok yang disilang bagi setiap tempat
  const blk = (n, z = 1, sl = [0, 0, 0]) => { const d = d3(n); return `<div style="display:flex;gap:14px;align-items:center" role="img" aria-label="blok ${d}${sl.some(Boolean) ? ' silang ' + sl : ''}">${d.map((x, i) => x ? `<div style="display:${i === 2 ? 'grid;grid-template-rows:repeat(5,auto);grid-auto-flow:column' : 'flex'};gap:5px">${Array.from({ length: x }, (_, k) => k < x - sl[i] ? bl(i + 1, z) : `<span style="position:relative;display:grid"><span style="opacity:.35;display:grid">${bl(i + 1, z)}</span><svg viewBox="0 0 20 20" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><path d="M1 19 19 1" stroke="#D62839" stroke-width="3"/></svg></span>`).join('')}</div>` : '').join('')}</div>`; };
  const tambahG = h => `<span style="font-size:60px;font-weight:900;padding:0 10px">${h}</span>`;
  // garis nombor berlompatan: nombor null ditulis ?
  const lompatG = (N, l) => { const X = i => 90 + i * 720 / (N.length - 1); return `<svg class="garis" viewBox="0 0 900 190" style="width:1000px" role="img" aria-label="Garis lompat ${N.map(v => v ?? '?').join(' ')}"><path d="M20 124H880" stroke="#23304A" stroke-width="5" stroke-linecap="round"/>${N.map((v, i) => `<path d="M${X(i)} 112v24" stroke="#23304A" stroke-width="4"/><text x="${X(i)}" y="176" text-anchor="middle" font-size="38">${v === null ? '?' : v}</text>${i ? `<path d="M${X(i - 1)} 106Q${(X(i - 1) + X(i)) / 2} 34 ${X(i) - 3} 104" fill="none" stroke="#E0325C" stroke-width="5"/><text x="${(X(i - 1) + X(i)) / 2}" y="52" text-anchor="middle" font-size="28" style="fill:#A81C63">${l > 0 ? '+' : '−'}${Math.abs(l)}</text>` : ''}`).join('')}</svg>`; };
  const pola = (a, l, n) => Array.from({ length: n }, (_, i) => a + l * i);
  const ttk = (n, k, s = 88) => TITIK(n, s).repeat(k);
  // susunan b baris, l lajur
  const petakG = (b, l, s = 46) => `<svg width="${l * s}" height="${b * s}" viewBox="0 0 ${l * 50} ${b * 50}" role="img" aria-label="${b} baris, ${l} setiap baris">${Array.from({ length: b * l }, (_, i) => `<circle cx="${i % l * 50 + 25}" cy="${Math.floor(i / l) * 50 + 25}" r="20" fill="#F2606E" stroke="#A82537" stroke-width="3"/>`).join('')}</svg>`;
  const BND = [['kek', 'biji'], ['mangga', 'biji'], ['ikan', 'ekor'], ['agar', 'keping', 'agar-agar'], ['kad', 'keping']].map(([k, j, n]) => ({ g: OB[k], j, n: n || k }));
  const MKN = BND.filter(o => ['kek', 'mangga', 'agar-agar'].includes(o.n));
  const PIR = PIRING('').replace(/104px/, '92px').replace(/78px/, '66px');
  const bg2 = (a, b, q) => BG(a, b, q).replace('width="230" height="230"', 'width="200" height="200"');
  const baris = h => `<div class="baris" style="gap:8px;width:100%">${h}</div>`;
  const F = a => a.map(f);
  const padanS = K => { const u = new Set(); return K.filter(k => !u.has(k[1]) && u.add(k[1])); };

  return [
/* 1. Tambah Dua Nombor (tanpa bawa) */
{ m: [
  () => { const l = ambil([1, 10, 100]), k = R(2, 4), a = l === 100 ? R(1, 5) * 100 + R(1, 9) * 10 : R(1, 9) * 100 + (l === 10 ? R(1, 4) * 10 : R(1, 9) * 10 + R(0, 3)); return { q: `${a} + ${k * l} = ?`, lebar: true, g: lompatG([...pola(a, l, k), null], l), a: a + k * l }; },
  () => { const [a, b] = psgT(0, 11, 88); return { q: `${a} + ${b} = ?`, g: lz('+', [a, b]), a: a + b, t: 'Mula tambah dari sa.' }; },
  () => { let a, b; do { a = R(1, 3) * 100 + R(1, 4) * 10 + R(1, 4); b = R(1, 2) * 100 + R(1, 4) * 10 + R(1, 4); } while (bawa(a, b)); return { q: 'Berapakah jumlahnya?', lebar: true, g: blk(a, 1.15) + tambahG('+') + blk(b, 1.15), a: a + b, w: `${a} + ${b} = ${a + b}` }; },
  () => { const a = R(1, 9) * 100 + R(1, 9) * 10 + R(1, 4), b = R(1, 5), h = a + b; return { q: `${a} + ${b} = ?`, a: h, p: px(h, [a + b * 10, a + b * 100, h + 10]), t: 'Tambah di tempat sa.' }; }
], s: [
  () => { const [a, b] = psgT(0); return { q: `${a} + ${b} = ?`, g: lz('+', [a, b]), a: a + b, w: d3(a).map((x, i) => `${x} + ${d3(b)[i]} = ${x + d3(b)[i]} ${T3[i]}`).reverse() }; },
  () => { const [a, b] = psgT(0, 11, 399); return { q: 'Isi nombor yang hilang.', f: `<span>${a} +</span> {0} <span>= ${a + b}</span>`, a: b, w: `${a + b} − ${a} = ${b}`, t: 'Tolak untuk cari nombor itu.' }; },
  () => { const a = R(21, 79), b = R(1, 8) * 100 + R(1, 9), s = [petak('sa', 3, [{ d: a }, { d: b, s: '+' }], { m: 0, c: 78, h: 60 }), petak('sb', 3, [{ d: a + ' ' }, { d: b, s: '+' }], { m: 0, c: 78, h: 60 })], u = R(0, 1); return { q: `${a} + ${b}. Susunan mana betul?`, lebar: true, g: u ? AB(s[1], s[0]) : AB(...s), tetap: ['A', 'B'], a: u ? 'B' : 'A', w: `${a} ialah ${Math.floor(a / 10)} puluh ${a % 10} sa`, t: 'Lihat nama setiap lajur.' }; },
  () => { const N = [0, 1, 2].map(() => psgT(0, 11, 399)), K = N.map(([a, b]) => [`${a} + ${b}`, a + b]); return padanS(K).length < 3 ? { q: 'Padankan dengan jawapannya.', pasang: [['120 + 35', 155], ['210 + 35', 245], ['120 + 53', 173]] } : { q: 'Padankan dengan jawapannya.', pasang: K }; }
], k: [
  () => { const [a, b] = psgT(0), A = d3(a), B = d3(b); return { q: 'Isi digit yang hilang.', g: lz('+', [`${A[0]}▢${A[2]}`, `${B[0]}${B[1]}▢`], a + b), f: 'Puluh: {0} &nbsp; Sa: {1}', a: [A[1], B[2]], w: [`${A[1]} + ${B[1]} = ${A[1] + B[1]} puluh`, `${A[2]} + ${B[2]} = ${A[2] + B[2]} sa`], t: 'Sa: tambah berapa untuk dapat jumlah itu?' }; },
  () => { let a, b; do { a = R(11, 49); b = R(1, 4) * 100 + R(1, 4) * 10 + R(1, 4); } while (bawa(a, b) || bawa(a * 10, b)); return { q: `${ambil(NM)} mengira ${a} + ${b}. Susunannya salah. Tulis jawapan yang betul.`, g: petak('sl', 3, [{ d: a + ' ' }, { d: b, s: '+' }, { d: a * 10 + b, g: true }], { m: 0, c: 92, h: 68 }), a: a + b, w: [`${a}: ${Math.floor(a / 10)} puluh ${a % 10} sa`, `${a} + ${b} = ${a + b}`], t: 'Susun puluh di bawah puluh.' }; },
  () => { const h = R(4, 9) * 100 + R(5, 9) * 10 + R(5, 9), b = ambil([12, 23, 134, 241, 203, 120, 314], 3), x = ambil([102, 21, 113, 220], 2); return { q: `Pilih semua ayat yang jumlahnya ${h}.`, betul: b.map(v => `${h - v} + ${v}`), silap: x.map((v, i) => `${h - v + (i ? 10 : -100)} + ${v}`) }; }
] },
/* 2. Tambah Lagi (bawa, tiga nombor) */
{ m: [
  () => { let a, b; do { a = R(111, 889); b = R(3, 9); } while (bawa(a, b) !== 1); return { q: `${a} + ${b} = ?`, g: lz('+', [a, b]), a: a + b, w: `${a % 10} sa + ${b} sa = 1 puluh ${a % 10 + b - 10} sa`, t: 'Sa lebih 9? Bawa 1 puluh.' }; },
  () => { const n = R(11, 18); return { q: `Tukar ${n} sa kepada puluh dan sa.`, g: `<div style="display:grid;grid-template-columns:repeat(5,auto);gap:8px" role="img" aria-label="${n} blok sa">${bl(3, 1.7).repeat(n)}</div>`, f: '{0} puluh {1} sa', a: [1, n - 10], t: '10 sa = 1 puluh.' }; },
  () => { const r = R(1, 8) * 100 + R(1, 8) * 10, b = R(4, 8); return { q: `${r + 9} + ${b} = ${r + 10} + ?`, a: b - 1, p: px(b - 1, [b, b + 1, b - 2]), w: `Beri 1 kepada ${r + 9} supaya jadi ${r + 10}`, t: `${r + 9} perlu 1 lagi untuk jadi ${r + 10}.` }; },
  () => { let a, b; do { a = R(111, 859); b = R(12, 89); } while (bawa(a, b) !== 1 || a % 10 + b % 10 < 10); const h = a + b; return { q: `${a} + ${b} = ?`, a: h, p: [h - 10, h + 10, h + 1], t: 'Jangan lupa nombor yang dibawa.' }; }
], s: [
  () => { const [a, b] = psgT(2), A = d3(a), B = d3(b); return { q: `${a} + ${b} = ?`, g: lz('+', [a, b]), a: a + b, w: [`Sa: ${A[2]} + ${B[2]} = ${A[2] + B[2]}, bawa 1`, `Puluh: 1 + ${A[1]} + ${B[1]} = ${1 + A[1] + B[1]}, bawa 1`, `Ratus: 1 + ${A[0]} + ${B[0]} = ${1 + A[0] + B[0]}`] }; },
  () => { const [x, y] = ambil([[1, 9], [2, 8], [3, 7], [4, 6]]), z = R(1, 9), a = R(1, 3) * 100 + R(1, 3) * 10 + x, b = R(1, 3) * 100 + R(1, 3) * 10 + z, c = R(1, 2) * 10 + y; return { q: `${a} + ${b} + ${c} = ?`, g: lz('+', [a, b, c]), a: a + b + c, w: [`Jadikan 10 dahulu: ${x} + ${y} = 10`, `${a} + ${b} + ${c} = ${a + b + c}`], t: 'Cari dua digit sa yang jadi 10.' }; },
  () => { const b = R(1, 4) * 100, a = R(1, 5) * 100 + R(2, 9) * 10 + R(2, 8); return { q: `Cara mudah: ${a} + ${b + 99}`, f: `<span>${a - 1} + ${b + 100} =</span> {0}`, a: a + b + 99, w: [`${b + 99} tambah 1 jadi ${b + 100}. ${a} tolak 1 jadi ${a - 1}.`, `${a - 1} + ${b + 100} = ${a + b + 99}`] }; },
  () => { const K = [0, 1, 2].map(() => psgT(1, 11, 299)).map(([a, b]) => [`${a} + ${b}`, a + b]); return padanS(K).length < 3 ? { q: 'Padankan dengan jawapannya.', pasang: [['128 + 35', 163], ['218 + 35', 253], ['128 + 53', 181]] } : { q: 'Padankan dengan jawapannya.', pasang: K }; },
  () => { const a = R(11, 40) * 10, b = ambil([5, 25, 45, 65], 3).sort((x, y) => x - y); return { q: 'Kira. Susun daripada jumlah paling kecil.', susun: b.map(x => `${a + 5} + ${x}`) }; }
], k: [
  () => { let a, b; do [a, b] = psgT(1, 101, 499); while (a % 10 + b % 10 < 10); return { q: `${ambil(NM)} terlupa sesuatu. Tulis jawapan yang betul.`, g: lz('+', [a, b], a + b - 10), a: a + b, w: [`${a % 10} + ${b % 10} = ${a % 10 + b % 10}, bawa 1 puluh`, `${a} + ${b} = ${a + b}`], t: 'Adakah 1 puluh dibawa?' }; },
  () => { const h = R(4, 9) * 100, a = R(10, 18) * 10, b = R(10, 18) * 10; return { q: `Tiga nombor berjumlah ${h}. Apakah nombor ketiga?`, f: `<span>${a} + ${b} +</span> {0} <span>= ${h}</span>`, a: h - a - b, w: [`${a} + ${b} = ${a + b}`, `${h} − ${a + b} = ${h - a - b}`], t: 'Tambah dua nombor dahulu.' }; },
  () => { let a, b; do [a, b] = psgT(1, 101, 499); while (a % 10 + b % 10 < 10); const A = d3(a), B = d3(b); return { q: 'Isi digit yang hilang.', g: lz('+', [`${A[0]}${A[1]}▢`, `${B[0]}▢${B[2]}`], a + b), f: 'Sa: {0} &nbsp; Puluh: {1}', a: [A[2], B[1]], w: [`${A[2]} + ${B[2]} = ${A[2] + B[2]}, bawa 1`, `1 + ${A[1]} + ${B[1]} = ${1 + A[1] + B[1]} puluh`], t: 'Ingat puluh yang dibawa.' }; }
] },
/* 3. Tolak (tanpa tukar) */
{ m: [
  () => { const l = ambil([1, 10, 100]), k = R(2, 4), a = l === 100 ? R(5, 9) * 100 + R(1, 9) * 10 : R(1, 9) * 100 + (l === 10 ? R(5, 9) * 10 : R(1, 9) * 10 + R(5, 9)); return { q: `${a} − ${k * l} = ?`, lebar: true, g: lompatG([...pola(a, -l, k), null], -l), a: a - k * l }; },
  () => { const [a, b] = psgO(0, 11, 88); return { q: `${a} − ${b} = ?`, g: lz('−', [a, b]), a: a - b, t: 'Mula tolak dari sa.' }; },
  () => { const r = R(1, 2), p = R(3, 6), s = R(3, 6), x = R(1, p - 1), y = R(1, s - 1), n = r * 100 + p * 10 + s; return { q: 'Kira blok yang tinggal.', g: blk(n, 1.4, [0, x, y]), f: `<span>${n} − ${x * 10 + y} =</span> {0}`, a: n - x * 10 - y, t: 'Blok bersilang sudah ditolak.' }; },
  () => { const a = R(1, 9) * 100 + R(1, 9) * 10 + R(5, 9), b = R(1, 4), h = a - b; return { q: `${a} − ${b} = ?`, a: h, p: px(h, [a + b, h - 10, h + 1]), t: 'Tolak di tempat sa.' }; }
], s: [
  () => { const [a, b] = psgO(0); return { q: `${a} − ${b} = ?`, g: lz('−', [a, b]), a: a - b, w: [...d3(a).map((x, i) => `${x} − ${d3(b)[i]} = ${x - d3(b)[i]} ${T3[i]}`).reverse()] }; },
  () => { const [a, b] = psgO(0); return { q: `Berapakah beza antara ${a} dengan ${b}?`, g: bar([[b, b, '#CDE9FF'], [a - b, 'beza', '#FFE27A']], a), a: a - b, w: `${a} − ${b} = ${a - b}`, t: 'Beza: nombor besar tolak nombor kecil.' }; },
  () => { const [a, b] = psgO(0); return { q: `${a} − ${b} = ${a - b}. Semak dengan tambah.`, f: `<span>${a - b} +</span> {0} <span>=</span> {1}`, a: [b, a], w: `${a - b} + ${b} = ${a}` }; },
  () => { const K = [0, 1, 2].map(() => psgO(0, 11, 499)).map(([a, b]) => [`${a} − ${b}`, a - b]); return padanS(K).length < 3 ? { q: 'Padankan dengan jawapannya.', pasang: [['187 − 35', 152], ['287 − 35', 252], ['187 − 53', 134]] } : { q: 'Padankan dengan jawapannya.', pasang: K }; }
], k: [
  () => { const [a, b] = psgO(0, 11, 399); return { q: 'Isi nombor yang hilang.', f: `{0} <span>− ${b} = ${a - b}</span>`, a, w: `${a - b} + ${b} = ${a}`, t: 'Guna tambah.' }; },
  () => { const [a, b] = psgO(0), A = d3(a), B = d3(b); return { q: 'Isi digit yang hilang.', g: lz('−', [`${A[0]}${A[1]}▢`, `${B[0]}▢${B[2]}`], a - b), f: 'Sa: {0} &nbsp; Puluh: {1}', a: [A[2], B[1]], w: [`${A[2] - B[2]} + ${B[2]} = ${A[2]} sa`, `${A[1]} − ${B[1]} = ${A[1] - B[1]} puluh`], t: 'Sa: guna tambah.' }; },
  () => { const h = R(1, 4) * 100 + R(1, 4) * 10 + R(1, 4), b = ambil([12, 23, 134, 241, 203, 120, 314], 3), x = ambil([102, 21, 113, 220], 2); return { q: `Pilih semua ayat yang jawapannya ${h}.`, betul: b.map(v => `${h + v} − ${v}`), silap: x.map((v, i) => `${h + v + (i ? 10 : 100)} − ${v}`) }; }
] },
/* 4. Tolak Lagi (tukar, tolak berturut-turut) */
{ m: [
  () => { let a, b; do { a = R(121, 999); b = R(2, 9); } while (a % 10 >= b || a % 100 < 10); return { q: `${a} − ${b} = ?`, g: lz('−', [a, b]), a: a - b, w: `${a % 10 + 10} − ${b} = ${a % 10 + 10 - b} sa`, t: 'Sa tidak cukup. Tukar 1 puluh.' }; },
  () => { const p = R(3, 9), s = R(1, 8); return { q: `Tukar 1 puluh kepada 10 sa.`, f: `<span>${p} puluh ${s} sa =</span> {0} puluh {1} sa`, a: [p - 1, s + 10], w: `10 sa + ${s} sa = ${s + 10} sa`, t: 'Puluh kurang 1. Sa tambah 10.' }; },
  () => { let a, b; do { a = R(131, 989); b = R(12, 89); } while (tukar(a, b) !== 1 || a % 10 >= b % 10 || b % 10 - a % 10 === 5); const h = a - b, x = a % 10, y = b % 10; return { q: `${a} − ${b} = ?`, a: h, p: px(h, [h + 10, h - h % 10 + (y - x) + (y - x > 0 ? 10 : 0), h - 10, h + 1]), t: 'Sa tidak cukup? Tukar 1 puluh.' }; },
  () => { const r = R(2, 9) * 100, k = R(2, 4), l = 10; return { q: `${r} − ${k * l} = ?`, lebar: true, g: lompatG([...pola(r, -l, k), null], -l), a: r - k * l }; }
], s: [
  () => { const [a, b] = psgO(ambil([1, 1, 2])); return { q: `${a} − ${b} = ?`, g: lz('−', [a, b]), a: a - b, w: [`${a} − ${b} = ${a - b}`, `Semak: ${a - b} + ${b} = ${a}`], t: 'Tidak cukup? Tukar.' }; },
  () => { const a = R(2, 9) * 100; let b; do b = R(111, a - 21); while (b % 10 === 0 || Math.floor(b / 10) % 10 === 0); return { q: `${a} − ${b} = ?`, g: lz('−', [a, b]), a: a - b, w: [`Tukar 1 ratus: ${a / 100 - 1} ratus 9 puluh 10 sa`, `${a} − ${b} = ${a - b}`], t: 'Tukar dari ratus.' }; },
  () => { const a = R(40, 90) * 10 + R(5, 9), b = R(2, 9) * 10, c = R(101, 199); return { q: `${a} − ${b} − ${c} = ?`, a: a - b - c, w: [`${a} − ${b} = ${a - b}`, `${a - b} − ${c} = ${a - b - c}`], t: 'Tolak dua kali.' }; },
  () => { const k = R(1, 2), b = R(1, 3) * 100 + R(1, 8) * 10 + 10 - k; let a; do a = R(420, 949); while (a % 10 > 9 - k || a % 10 === 0); return { q: `Cara mudah: ${a} − ${b}`, f: `<span>${a + k} − ${b + k} =</span> {0}`, a: a - b, w: [`Tambah ${k} pada dua-dua nombor`, `${a + k} − ${b + k} = ${a - b}`] }; },
  () => { const K = [0, 1, 2].map(() => psgO(1, 11, 299)).map(([a, b]) => [`${a} − ${b}`, a - b]); return padanS(K).length < 3 ? { q: 'Padankan dengan jawapannya.', pasang: [['182 − 35', 147], ['282 − 35', 247], ['182 − 53', 129]] } : { q: 'Padankan dengan jawapannya.', pasang: K }; }
], k: [
  () => { let a, b; do [a, b] = psgO(1); while (a % 10 >= b % 10); return { q: `${ambil(NM)} terlupa sesuatu. Tulis jawapan yang betul.`, g: lz('−', [a, b], a - b + 10), a: a - b, w: [`Tukar 1 puluh: ${d3(a)[1]} puluh jadi ${d3(a)[1] - 1} puluh`, `${a} − ${b} = ${a - b}`], t: 'Puluh sudah ditukar. Tinggal berapa?' }; },
  () => { const c = R(5, 15) * 10, b = R(5, 15) * 10, h = R(5, 30) * 10, a = b + c + h; return { q: 'Isi nombor yang hilang.', f: `<span>${a} − ${b} −</span> {0} <span>= ${h}</span>`, a: c, w: [`${a} − ${b} = ${a - b}`, `${a - b} − ${h} = ${c}`], t: 'Tolak sekali dahulu.' }; },
  () => { let a, b; do [a, b] = psgO(1); while (a % 10 >= b % 10); const A = d3(a), B = d3(b); return { q: 'Isi digit yang hilang.', g: lz('−', [a, `${B[0]}▢▢`], a - b), f: 'Puluh: {0} &nbsp; Sa: {1}', a: [B[1], B[2]], w: [`${a} − ${a - b} = ${b}`], t: 'Nombor besar tolak jawapan.' }; }
] },
/* 5. Darab dan Sifir */
{ m: [
  () => { const n = R(2, 5), k = R(2, 6); return { q: `${k} kad. Setiap kad ada ${n} titik. Berapakah jumlah titik?`, g: ttk(n, k), f: `<span>${k} × ${n} =</span> {0}`, a: k * n, t: `Bilang ${n}, ${2 * n}, ${3 * n}.` }; },
  () => { const n = R(2, 5), k = R(3, 6); return { q: 'Tulis sebagai darab.', f: `<span>${Array(k).fill(n).join(' + ')} =</span> {0} <span>× ${n}</span>`, a: k, w: `${k} kumpulan ${n}` }; },
  () => { const a = R(2, 9), b = R(2, 5), h = a * b; return { q: `${a} × ${b} = ?`, a: h, p: px(h, [h + b, h - b, a + b, h + 1]), t: 'Ingat sifir.' }; },
  () => { const a = R(2, 9), b = ambil([0, 1, 10]); return { q: `${a} × ${b} = ?`, tetap: ['0', String(a), String(a * 10)], a: String(a * b), w: { 0: 'Darab 0: sentiasa 0', 1: 'Darab 1: nombor itu sendiri', 10: 'Bilang sepuluh-sepuluh' }[b] }; },
  () => { const n = R(2, 5), k = R(2, 5), p = n === k ? n + 1 : k; return { q: 'Ayat matematik mana betul?', g: ttk(n, p), a: `${p} × ${n} = ${p * n}`, p: px(`${p} × ${n} = ${p * n}`, [`${p} + ${n} = ${p + n}`, `${p + 1} × ${n} = ${(p + 1) * n}`]), w: `${p} kumpulan ${n}` }; }
], s: [
  () => { const a = R(3, 9), b = R(3, 9); return { q: 'Isi nombor yang hilang.', f: `<span>${a} ×</span> {0} <span>= ${a * b}</span>`, a: b, w: `${a} × ${b} = ${a * b}`, t: `Ingat sifir ${a}.` }; },
  () => { const [b, l] = ambil([2, 3, 4, 5, 6], 2); return { q: `${b} baris. Setiap baris ${l}. Isi nombor yang hilang.`, g: petakG(b, l), f: `<span>${b} × ${l} = ${l} ×</span> {0}`, a: b, w: [`${b} × ${l} = ${b * l}`, `${l} × ${b} = ${b * l}`], t: 'Pusingkan. Jumlah tetap sama.' }; },
  () => { const g = R(2, 9), k = R(2, 5); return { q: 'Tulis ayat darab bagi lompatan ini.', lebar: true, g: NL(g, 6, k, { w: 1000 }), f: `{0} <span>× ${g} =</span> {1}`, a: [k, k * g], w: `${k} lompatan, setiap satu ${g}`, t: 'Kira bilangan lompatan.' }; },
  () => { const n = R(3, 9), K = ambil([2, 3, 4, 5, 6, 7, 8, 9], 4); return { q: 'Padankan dengan jawapannya.', pasang: K.map(k => [`${k} × ${n}`, k * n]) }; },
  () => { const n = R(3, 9), k = R(4, 8); return { q: `${k} × ${n} = ${k * n}. Berapakah ${k + 1} × ${n}?`, a: (k + 1) * n, w: `${k * n} + ${n} = ${(k + 1) * n}`, t: `Tambah satu kumpulan ${n} lagi.` }; }
], k: [
  () => { const [h, y, x] = ambil([[24, ['3 × 8', '4 × 6', '8 + 8 + 8'], ['4 × 8', '3 × 6']], [36, ['4 × 9', '6 × 6', '9 + 9 + 9 + 9'], ['3 × 9', '6 × 9']], [12, ['2 × 6', '3 × 4', '4 + 4 + 4'], ['6 × 6', '2 × 4']], [18, ['2 × 9', '3 × 6', '6 + 6 + 6'], ['3 × 9', '6 × 6']], [40, ['5 × 8', '4 × 10', '8 × 5'], ['4 × 8', '6 × 8']]]); return { q: `Pilih semua yang jawapannya ${h}.`, betul: y, silap: x }; },
  () => { let a, b, c, d; do { a = R(2, 5); b = R(3, 9); c = R(2, 5); d = R(3, 9); } while (a === c || b === d || a * b === c * d || (a > c) === (b > d)); return { q: 'Kad mana ada lebih banyak titik?', lebar: true, g: AB(ttk(b, a, 74), ttk(d, c, 74)).replace(/gap:14px/g, 'gap:8px'), tetap: ['A', 'B'], a: a * b > c * d ? 'A' : 'B', w: [`A: ${a} × ${b} = ${a * b}`, `B: ${c} × ${d} = ${c * d}`], t: 'Kira kedua-duanya dahulu.' }; },
  () => { const [a, b, c, x] = ambil([[2, 3, 4, 6], [4, 6, 2, 3], [3, 6, 2, 4], [6, 3, 4, 2], [4, 3, 8, 6], [8, 4, 6, 3], [6, 4, 9, 6], [9, 3, 6, 2], [2, 4, 9, 18], [3, 4, 6, 8], [6, 3, 8, 4]].filter(z => z[3] < 10)); return { q: 'Dua-dua belah mesti sama.', f: `<span>${a} ×</span> {0} <span>= ${b} × ${c}</span>`, a: b * c / a, w: [`${b} × ${c} = ${b * c}`, `${a} × ${b * c / a} = ${b * c}`], t: 'Kira sebelah kanan dahulu.' }; }
] },
/* 6. Bahagi dan Sifir Bahagi */
{ m: [
  () => { const o = ambil(MKN), k = R(2, 4), q = R(2, 4); return { q: `Kongsi sama banyak dalam ${k} piring. Setiap piring dapat berapa?`, g: baris(o.g.repeat(k * q)) + baris(PIR.repeat(k)), f: `<span>${k * q} ÷ ${k} =</span> {0}`, a: q, t: 'Agih satu demi satu.' }; },
  () => { const g = R(2, 9), k = R(2, 6); return { q: `${g * k} ÷ ${g} = ?`, lebar: true, g: NL(g, 6, k, { mundur: true, w: 1000 }), a: k, w: `Lompat ${k} kali sampai 0`, t: 'Kira bilangan lompatan.' }; },
  () => { const b = R(2, 5), q = R(2, 9); return { q: `${b * q} ÷ ${b} = ?`, a: q, p: px(q, [q + 1, q - 1, b * q - b, b]), t: `? × ${b} = ${b * q}` }; },
  () => { const j = R(0, 2), n = R(2, 9), T = [[`${n} ÷ 1`, n, 'Bahagi 1: nombor itu sendiri'], [`0 ÷ ${n}`, 0, 'Tiada apa-apa untuk dikongsi'], [`${n}0 ÷ 10`, n, `${n} × 10 = ${n * 10}`]][j]; return { q: `${T[0]} = ?`, a: T[1], p: px(T[1], j === 1 ? [n, 1, 10] : j ? [n * 10, 10, 1, n - 1] : [1, 0, n - 1, n + 1]), w: T[2] }; }
], s: [
  () => { const b = R(3, 9), q = R(3, 9); return { q: 'Isi nombor yang hilang.', f: `<span>${b * q} ÷</span> {0} <span>= ${q}</span>`, a: b, w: `${q} × ${b} = ${b * q}`, t: `${q} darab berapa jadi ${b * q}?` }; },
  () => { const b = R(3, 9), q = R(4, 9); return { q: `${q} × ${b} = ${b * q}. Tulis ayat bahagi.`, f: `<span>${b * q} ÷ ${b} =</span> {0}`, a: q, w: 'Bahagi ialah songsangan darab' }; },
  () => { const b = R(3, 9), k = R(2, 4); return { q: `${b * k}${` − ${b}`.repeat(k)} = 0<br>Tulis sebagai bahagi.`, f: `<span>${b * k} ÷</span> {0} <span>=</span> {1}`, a: [b, k], w: `Tolak ${b} sebanyak ${k} kali`, t: 'Berapa kali tolak?' }; },
  () => { const b = R(3, 9), K = ambil([2, 3, 4, 5, 6, 7, 8, 9], 4); return { q: 'Padankan dengan jawapannya.', pasang: K.map(k => [`${k * b} ÷ ${b}`, k]) }; },
  () => { const o = ambil(MKN), g = R(2, 5), k = R(2, 4); return { q: `Letak ${g} ${o.j} ${o.n} dalam setiap piring. Berapa piring perlu?`, g: o.g.repeat(g * k), f: '{0} piring', a: k, w: `${g * k} ÷ ${g} = ${k}`, t: 'Kira semua dahulu.' }; }
], k: [
  () => { const q = R(3, 8), b = ambil([2, 3, 4, 5, 6, 7, 8, 9], 4); return { q: `Pilih semua ayat yang jawapannya ${q}.`, betul: b.slice(0, 3).map(v => `${v * q} ÷ ${v}`), silap: [`${b[3] * (q + 1)} ÷ ${b[3]}`, `${b[0] * (q - 1)} ÷ ${b[0]}`] }; },
  () => { const [n, a, b] = ambil([[12, 2, 3], [12, 3, 4], [24, 3, 4], [24, 4, 6], [18, 3, 6], [18, 2, 3], [30, 5, 6], [36, 4, 6], [20, 4, 5]]); return { q: `${n} cucuk sate. Jika ${a} orang kongsi, setiap orang dapat berapa lebih daripada jika ${b} orang kongsi?`, a: n / a - n / b, f: '{0} cucuk', w: [`${n} ÷ ${a} = ${n / a}, ${n} ÷ ${b} = ${n / b}`, `${n / a} − ${n / b} = ${n / a - n / b}`], t: 'Bahagi dua kali, kemudian cari beza.' }; },
  () => { const b = R(3, 8), q = R(4, 9), x = R(2, b * q - 3); return { q: `${x} epal hijau dan ${b * q - x} epal merah dicampur. Setiap bakul diisi ${b} biji. Berapa bakul?`, a: q, f: '{0} bakul', w: [`${x} + ${b * q - x} = ${b * q}`, `${b * q} ÷ ${b} = ${q}`], t: 'Cari jumlah epal dahulu.' }; }
] },
/* 7. Bahagi Lagi (berbaki) */
{ m: [
  () => { const o = ambil(BND), g = R(2, 5), k = R(2, 3), r = R(1, g - 1), n = g * k + r; return { q: `Kumpul ${g} ${o.j} setiap kali. Dapat berapa kumpulan? Berapakah baki?`, g: o.g.repeat(n), f: `<span>${n} ÷ ${g} =</span> {0} baki {1}`, a: [k, r], w: `${k} × ${g} = ${k * g}` }; },
  () => { const k = R(2, 9), r = R(1, 9); return { q: `${k * 10 + r} ÷ 10 = ?`, f: '{0} baki {1}', a: [k, r], w: `${k} × 10 = ${k * 10}`, t: 'Berapa sepuluh dalam nombor itu?' }; },
  () => { const b = R(3, 5), q = R(2, 6), r = R(1, b - 1), n = b * q + r; return { q: `${n} ÷ ${b} = ?`, a: `${q} baki ${r}`, p: [`${q + 1} baki ${r}`, `${q} baki ${r + 1}`, `${q - 1} baki ${r}`], w: `${q} × ${b} = ${q * b}`, t: `Ingat sifir ${b}.` }; }
], s: [
  () => { const b = R(6, 9), q = R(3, 9), r = R(1, b - 1), n = b * q + r; return { q: `${n} ÷ ${b} = ?`, f: '{0} baki {1}', a: [q, r], w: [`${q} × ${b} = ${q * b}`, `${n} − ${q * b} = ${r}`], t: `Sifir ${b}: cari yang hampir ${n}.` }; },
  () => { const b = R(4, 8), q = R(4, 9), r = R(1, b - 2), n = b * q + r, u = R(0, 1), g = [bg2(n, b, q), bg2(n, b, q - 1)]; return { q: `${n} ÷ ${b}. Kiraan mana betul?`, lebar: true, g: u ? AB(g[1], g[0]) : AB(...g), tetap: ['A', 'B'], a: u ? 'B' : 'A', w: `Baki mesti kurang daripada ${b}`, t: 'Lihat baki.' }; },
  () => { const [k, nm] = ambil([[2, 'basikal'], [3, 'beca'], [4, 'kereta']]), q = R(3, 8), r = R(1, k - 1), n = k * q + r; return { q: `Ada ${n} roda. Berapa buah ${nm}? Berapakah baki roda?`, g: RODA(k, nm), f: '{0} buah, baki {1}', a: [q, r], w: [`Satu ${nm} ada ${k} roda`, `${n} ÷ ${k} = ${q} baki ${r}`], t: 'Kira roda satu kenderaan.' }; },
  () => { const b = R(4, 9), Q = ambil([2, 3, 4, 5, 6, 7, 8], 3), rr = Q.map(() => R(1, b - 1)); return { q: 'Padankan dengan jawapannya.', pasang: Q.map((q, i) => [`${q * b + rr[i]} ÷ ${b}`, `${q} baki ${rr[i]}`]) }; }
], k: [
  () => { const b = R(3, 9), q = R(3, 8), r = R(1, b - 1); return { q: 'Isi nombor yang hilang.', f: `{0} <span>÷ ${b} = ${q} baki ${r}</span>`, a: b * q + r, w: [`${q} × ${b} = ${q * b}`, `${q * b} + ${r} = ${q * b + r}`], t: 'Darab dahulu, kemudian tambah baki.' }; },
  () => { const b = R(4, 6), q = R(3, 7), r = R(1, b - 1), n = b * q + r; return { q: `${n} orang murid naik kereta. Satu kereta muat ${b} orang. Berapa kereta perlu supaya semua dapat naik?`, a: q + 1, f: '{0} buah', w: [`${n} ÷ ${b} = ${q} baki ${r}`, `Baki ${r} orang perlu 1 kereta lagi`], t: 'Yang baki pun mesti naik.' }; },
  () => { const b = R(4, 9), q = R(3, 8), r = R(1, b - 1), n = b * q + r; return { q: `${n} biji telur disusun ${b} biji sebekas. Berapa biji lagi perlu supaya tiada baki?`, a: b - r, f: '{0} biji', w: [`${n} ÷ ${b} = ${q} baki ${r}`, `${b} − ${r} = ${b - r}`], t: 'Bekas terakhir perlu berapa lagi?' }; }
] },
/* 8. Selesaikan Masalah */
{ m: [
  () => { const [a, b] = psgT(0, 101, 399); return { q: `Ada ${a} tin biskut keju dan ${b} tin biskut coklat. Berapakah jumlahnya?`, g: bar([[a, a, '#CDE9FF'], [b, b, '#C7A6F0']], 'jumlah'), f: '{0} tin', a: a + b, w: `${a} + ${b} = ${a + b}` }; },
  () => { const [n, k] = [R(3, 5), R(2, 4)]; return { q: `${k} balang. Setiap balang ada ${n} ekor ikan. Berapakah jumlah ikan?`, g: BALANGI(OB.ikan.replace('width="56" height="34"', 'width="40" height="25"').repeat(n)).repeat(k), f: '{0} ekor', a: k * n, w: `${k} × ${n} = ${k * n}` }; },
  () => { const b = R(12, 48), a = R(150, 480), T = [[`Ada ${a} belon. ${b} belon pecah.<br>Berapakah baki?`, '−'], [`${a} murid lelaki. ${b} murid perempuan.<br>Berapakah jumlahnya?`, '+']][R(0, 1)]; return { q: T[0], tetap: [`${a} + ${b}`, `${a} − ${b}`], a: `${a} ${T[1]} ${b}`, t: 'Bertambah atau berkurang?' }; },
  () => { const o = ambil(BND), k = R(2, 4), q = R(2, 4), n = ambil(NM); return { q: `${n} beri ${k * q} ${o.j} ${o.n} kepada ${k} orang kawan. Setiap kawan dapat sama banyak. Berapa ${o.j} seorang?`, g: o.g.repeat(k * q), f: `{0} ${o.j}`, a: q, w: `${k * q} ÷ ${k} = ${q}` }; }
], s: [
  () => { const [a, b] = psgO(ambil([0, 1])); return { q: `Pak Din petik ${a} biji kelapa. Dia jual ${b} biji. Berapakah baki kelapa?`, g: bar([[b, b, '#CDE9FF'], [a - b, 'baki', '#C7A6F0']], a), f: '{0} biji', a: a - b, w: [`${a} − ${b} = ${a - b}`, `Semak: ${a - b} + ${b} = ${a}`] }; },
  () => { const [a, b] = psgO(0); return { q: `${a} − ${b} = ${a - b}. Isi cerita ini.`, f: 'Ada {0} buah buku. {1} buah dipinjam. Baki {2} buah.', a: [a, b, a - b], w: `${a} − ${b} = ${a - b}`, t: 'Nombor paling besar ditulis dahulu.' }; },
  () => { const k = R(3, 6), n = R(7, 9), h = k * n, C = { '×': `${k} kotak, setiap kotak ${n} biji kek. Jumlah kek?`, '+': `${n} kek coklat dan ${k} kek keju. Jumlah kek?`, '−': `Ada ${n} kek. ${k} dimakan. Baki kek?` }, o = ambil(['×', '+', '−']); return { q: `Cerita mana bagi <span class="nw">${o === '×' ? `${k} × ${n}` : `${n} ${o} ${k}`}</span>?`, a: C[o], p: Object.keys(C).filter(x => x !== o).map(x => C[x]), w: { '×': 'Setiap kotak sama banyak: darab', '+': 'Cari jumlah: tambah', '−': 'Cari baki: tolak' }[o] }; },
  () => ({ q: 'Padankan soalan dengan operasi.', pasang: [['Berapakah jumlah semua?', '+'], ['Berapakah bakinya?', '−'], [ambil(['Kongsi sama banyak', 'Bungkus lima-lima']), '÷']] }),
  () => { const q = R(4, 8), r = R(1, 9), n = q * 10 + r; return { q: `${n} biji manggis diikat sepuluh-sepuluh. Berapa ikat? Berapakah baki?`, f: '{0} ikat, baki {1} biji', a: [q, r], w: `${n} ÷ 10 = ${q} baki ${r}` }; }
], k: [
  () => { const [a, b] = ambil(NM, 2), x = R(12, 40) * 10, y = R(3, 9) * 10; return { q: `${a} ada ${x} setem. ${b} ada ${y} setem kurang daripada ${a}. Berapakah jumlah setem mereka?`, a: x + x - y, f: '{0} keping', w: [`${b}: ${x} − ${y} = ${x - y}`, `${x} + ${x - y} = ${x + x - y}`], t: `Cari setem ${b} dahulu.` }; },
  () => { const h = R(5, 9) * 100, a = R(11, 20) * 10, b = R(11, 20) * 10; return { q: `Kantin ada ${h} biji karipap. Pagi jual ${a} biji. Petang jual ${b} biji. Berapakah baki karipap?`, a: h - a - b, f: '{0} biji', g: bar([[a, a, '#CDE9FF'], [b, b, '#FFE3BD'], [h - a - b, 'baki', '#C7A6F0']], h), w: [`${h} − ${a} = ${h - a}`, `${h - a} − ${b} = ${h - a - b}`], t: 'Tolak dua kali.' }; },
  () => { const b = R(5, 8), q = R(3, 7), r = R(1, b - 1), n = b * q + r; return { q: `${n} keping gambar. Satu muka album muat ${b} keping. Berapa muka perlu untuk semua gambar?`, a: q + 1, f: '{0} muka', w: [`${n} ÷ ${b} = ${q} baki ${r}`, `Baki ${r} keping perlu 1 muka lagi`], t: 'Yang baki pun perlu tempat.' }; },
  () => { const n = ambil(NM), b = R(11, 40) * 10, c = R(11, 40) * 10; return { q: `${n} beri ${b} guli kepada adik. Bakinya ${c} guli. Berapakah guli ${n} pada mulanya?`, g: bar([[b, b, '#CDE9FF'], [c, c, '#C7A6F0']], '?'), f: '{0} biji', a: b + c, w: `${b} + ${c} = ${b + c}`, t: 'Campur semula guli yang diberi.' }; }
] }
  ];
});
