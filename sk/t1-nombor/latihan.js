'use strict';
/* Tahun 1 · Bab 1: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Nombor rawak setiap kali. */
latihan(({ R, ambil, px, kocok }) => {
  const kt = kataTeks, HAIWAN = ['penyu', 'pari', 'ikan', 'kuning', 'camar', 'sotong', 'kuda', 'siput', 'obor', 'tapak', 'udang', 'ketam'], PEKAT = HAIWAN.filter(x => x !== 'camar'), NAMA = ['Aina', 'Lim', 'Ravi', 'Sara', 'Amir', 'Devi', 'Mei', 'Hadi'];
  const J = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), D9 = J(1, 9);
  // n gambar kecil dalam kad pilihan: k gambar sebaris
  const kmp = (id, n, z = 50, k = 3) => { const l = Math.min(k, n) * 66, t = Math.ceil(n / k) * 66; return `<svg style="margin:auto" width="${l * z / 60}" height="${t * z / 60}" viewBox="0 0 ${l} ${t}" role="img" aria-label="${n}">${J(0, n - 1).map(i => h1(id, 60, i % k * 66 + 3, Math.floor(i / k) * 66 + 3)).join('')}</svg>`; };
  const jujuk = (a, kos) => a.map((x, i) => kos.includes(i) ? `{${kos.indexOf(i)}}` : `<span>${x}</span>`).join('<span style="margin-left:-8px">,</span>');
  const pola = (a, l, n = 5) => Array.from({ length: n }, (_, i) => a + l * i);
  const puluhSa = n => `${Math.floor(n / 10)} puluh${n % 10 ? ` ${n % 10} sa` : ''}`;
  // dua digit berbeza, supaya nombor terbalik tidak sama
  const beza2 = () => { const [a, b] = ambil(D9, 2); return a * 10 + b; };
  const balik = n => (n % 10) * 10 + Math.floor(n / 10);
  const warna2 = (a, b) => [...Array(a).fill(KNG), ...Array(b).fill(UNGU)];
  // dua baris berlabel A dan B
  const dua = (a, b) => `<div style="display:grid;gap:24px;justify-items:start">${[['A', a], ['B', b]].map(([t, x]) => `<div style="display:flex;align-items:center;gap:16px"><b style="font-size:38px;width:32px">${t}</b><span style="display:flex;gap:4px">${x}</span></div>`).join('')}</div>`;
  // barisan murid dari pintu "Depan". I = nombor orang, O = {nama, tanda}
  const brs = (I, O = {}) => { const L = 98, w = 130 + I.length * L + 10; return `<svg width="${w * 1.02}" height="214" viewBox="0 0 ${w} 210" role="img" aria-label="${I.length} murid berbaris">${GURU.replace('width="150" height="230"', 'x="0" y="36" width="112" height="172"')}${I.map((i, k) => { const x = 128 + k * L; return `<svg x="${x}" y="${O.nama ? 26 : 50}" width="94" height="150" viewBox="0 0 100 160">${orang(i)}</svg>${O.nama ? `<rect x="${x + 2}" y="176" width="90" height="32" rx="10" fill="#FFF3B0"/><text x="${x + 47}" y="200" text-anchor="middle" font-size="25" fill="#23304A">${O.nama[k]}</text>` : ''}${O.tanda === k ? `<path d="M${x + 47} 4v34m-13-14 13 14 13-14" stroke="#D62839" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}`; }).join('')}</svg>`; };
  // rupa ikut nama
  const RUPA = { Aina: 2, Sara: 5, Devi: 3, Mei: 7, Lim: 1, Amir: 0, Hadi: 4, Ravi: 8 }, rupa = N => N.map(n => RUPA[n]);
  const ramai = n => ambil(J(0, 9), n);
  // perlumbaan: nama ikut turutan depan ke belakang, penamat di kanan
  const lumba = N => `<svg width="1040" height="214" viewBox="0 0 1040 214" role="img" aria-label="Lumba lari ke kanan"><rect y="20" width="1040" height="194" rx="20" fill="#F0855A"/><path d="M0 84h1040M0 150h1040" stroke="#ffffff90" stroke-width="4"/>${Array.from({ length: 19 }, (_, i) => `<rect x="${990 + i % 2 * 12}" y="${22 + i * 10}" width="12" height="10" fill="#fff"/><rect x="${1002 - i % 2 * 12}" y="${22 + i * 10}" width="12" height="10" fill="#23304A"/>`).join('')}<rect x="900" y="0" width="140" height="36" rx="10" fill="#23304A"/><text x="970" y="27" text-anchor="middle" font-size="25" fill="#fff">Penamat</text>${N.map((n, k) => { const x = 850 - k * (N.length > 4 ? 190 : 240); return `<g transform="translate(${x},24)">${orang(RUPA[n], true)}</g><rect x="${x + 4}" y="178" width="92" height="33" rx="10" fill="#FFF3B0"/><text x="${x + 50}" y="203" text-anchor="middle" font-size="25" fill="#23304A">${n}</text>`; }).join('')}</svg>`;
  const pOrd = (i, n = 3) => ambil([i - 2, i - 1, i + 1, i + 2].filter(x => x >= 0 && x <= 9), Math.min(n, 3)).map(x => ORD[x]);

  return [
/* 1. 1 hingga 9 */
{ m: [
  () => { const n = R(2, 9); return { q: 'Ada berapa?', g: KOLAM(ambil(HAIWAN), n, 440), a: n, t: 'Bilang satu-satu.' }; },
  () => { const n = R(1, 9); return { q: 'Ada berapa biji?', g: BK(n, 86), a: kt(n), p: px(kt(n), kocok([n - 1, n + 1, n + 2, n - 2].filter(x => x > 0 && x < 10)).map(kt), 3), t: 'Bilang satu-satu.' }; },
  () => { const n = R(1, 9); return { q: `Mana nombor <b>${kt(n)}</b>?`, a: n, p: ambil(D9.filter(x => x !== n), 3) }; },
  () => { const [n, a, b] = ambil(J(1, 6), 3), id = ambil(PEKAT); return { q: `Mana ada ${n}?`, a: kmp(id, n, 64), p: [kmp(id, a, 64), kmp(id, b, 64)], t: 'Bilang setiap gambar.' }; }
], s: [
  () => ({ q: 'Padankan.', pasang: ambil(D9, 3).map(n => [BK(n, 34), kt(n)]) }),
  () => { const [n, a, b] = ambil(J(2, 6), 3), H4 = ambil(PEKAT, 4); return { q: `Pilih semua yang ada ${n}.`, betul: [kmp(H4[0], n), kmp(H4[1], n)], silap: [kmp(H4[2], a), kmp(H4[3], b)], t: 'Bilang satu-satu.' }; },
  () => { const n = R(2, 8), id = ambil(HAIWAN); return { q: 'Seekor lagi datang. Jadi berapa ekor?', g: KOLAM(id, n, 440), a: n + 1, w: `${n}, kemudian ${n + 1}`, t: `Bilang dahulu. Kemudian satu lagi.` }; }
], k: [
  () => { const a = R(2, 5), b = R(2, 9 - a), X = ambil(['penyu', 'ketam', 'udang', 'sotong'], 2), S = kocok([...Array(a).fill(X[0]), ...Array(b).fill(X[1])]); return { q: `Ada berapa ${X[0]}?`, g: `<div style="display:grid;grid-template-columns:repeat(${S.length < 5 ? 2 : 3},auto);gap:10px 26px">${S.map(x => HS(x, 88)).join('')}</div>`, a, w: `${a} ${X[0]}, ${b} ${X[1]}`, t: `Bilang ${X[0]} sahaja.` }; },
  () => { const n = R(3, 7), m = R(n + 1, 9); return { q: `Berapa biji lagi untuk jadi ${m}?`, g: BK(n, 86), a: m - n, w: [`Sudah ada ${n}`, `Tambah lagi: ${J(n + 1, m).join(', ')}`], t: `Bilang petak kosong hingga ${m}.` }; },
  () => { const n = R(3, 9), s = ambil([n, n - 1, n + 1].filter(x => x < 10)), ya = s === n; return { q: `${ambil(NAMA)} kata ada ${s}. Betulkah?`, g: KOLAM(ambil(HAIWAN), n, 440), tetap: ['Betul', 'Salah'], a: ya ? 'Betul' : 'Salah', w: `Ada ${n}`, t: 'Bilang sekali lagi.' }; }
] },
/* 2. Sifar dan Sepuluh */
{ m: [
  () => { const [a, b] = ambil([1, 2, 3, 4, 5], 2); return { q: 'Bakul mana ada 0 epal?', a: BAKUL(0), p: [BAKUL(a), BAKUL(b)], t: '0 maksudnya tiada.' }; },
  () => { const n = ambil([0, 0, R(1, 6)]); return { q: 'Ada berapa gula-gula?', g: BLG(n), a: n, p: px(n, [0, n + 1, n - 1, n + 2, 10]), t: 'Tiada maksudnya sifar.' }; },
  () => { const n = ambil([0, 10]); return { q: `Apakah <b style="font-size:1.4em">${n}</b> dalam perkataan?`, tetap: ['sifar', 'satu', 'sepuluh'], a: kt(n) }; },
  () => { const n = ambil([10, 10, 9, 8]); return { q: 'Ada berapa?', g: KOLAM(ambil(HAIWAN), n, 440), a: n, t: 'Bilang satu-satu.' }; }
], s: [
  () => { const n = R(4, 9); return { q: 'Berapa biji lagi untuk jadi 10?', g: BK(n, 86), a: 10 - n, w: `${n} dan ${10 - n} ialah 10`, t: 'Bilang petak kosong.' }; },
  () => { const n = R(2, 5); return { q: 'Semua epal ini dimakan. Tinggal berapa?', g: BAKUL(n), a: 0, p: [n, 1, 10], w: 'Tiada epal: 0', t: 'Bakul jadi kosong.' }; },
  () => { const n = R(1, 9); return { q: 'Padankan.', pasang: [[BK(0, 34), 'sifar'], [BK(n, 34), kt(n)], [BK(10, 34), 'sepuluh']] }; },
  () => { const n = ambil([9, 8]); return { q: 'Pilih semua yang sama dengan 10.', betul: ambil([BK(10, 34), '1 puluh', 'sepuluh', '10 sa'], 3), silap: [BK(n, 34), '1 sa'], t: '10 sa ialah 1 puluh.' }; }
], k: [
  () => { const k = R(1, 3); return { q: `Mana perlu ${k} lagi untuk jadi 10?`, a: BK(10 - k, 46), p: [BK(9 - k, 46), BK(k === 1 ? 7 : 11 - k, 46)], w: `${10 - k} dan ${k} ialah 10`, t: 'Bilang petak kosong.' }; },
  () => { const n = R(3, 5), id = ambil(['camar', 'kuning', 'penyu']), r = id === 'camar' ? 'terbang pergi' : 'berenang pergi'; return { q: `${n} ekor ${r}. Tinggal berapa ekor?`, g: KOLAM(id, n, 440), a: 0, w: `Semua sudah pergi: 0`, t: 'Ada berapa mula-mula?' }; },
  () => { const n = ambil([10, 5]); return n === 10 ? { q: 'Nombor 10: ada berapa puluh, berapa sa?', g: BN(10, 26), f: '{0} puluh &nbsp; {1} sa', a: [1, 0], w: '10 ialah 1 puluh, tiada sa', t: 'Tiada sa: tulis 0.' } : { q: 'Bilang ke belakang.', f: jujuk([4, 3, 2, 1, 0], [2, 4]), a: [2, 0], w: '4, 3, 2, 1, 0', t: 'Kurang 1 setiap kali.' }; }
] },
/* 3. 11 hingga 20 */
{ m: [
  () => { const n = R(11, 20); return { q: 'Ada berapa biji?', g: BK2(n, 62), a: n, t: 'Satu bingkai penuh ada 10.' }; },
  () => { const n = R(11, 20); return { q: 'Ada berapa?', g: BN(n, 28), a: n, p: px(n, [...kocok([n + 1, n - 10, balik(n)]), n - 1, n + 10]), t: 'Batang panjang ialah 10.' }; },
  () => { const n = R(11, 20); return { q: `Tulis dalam angka:<br>${kt(n)}`, a: n }; },
  () => { const n = R(11, 19); return { q: `Apakah <b style="font-size:1.3em">${n}</b> dalam perkataan?`, a: kt(n), p: [kt(n - 10), kt(n === 19 ? 18 : n + 1), kt(20)] }; }
], s: [
  () => { const n = R(11, 19); return { q: `${n} ialah 1 puluh dan berapa sa?`, g: BN(n, 28), f: '1 puluh {0} sa', a: n % 10, w: `10 dan ${n % 10} ialah ${n}`, t: 'Bilang kotak kecil.' }; },
  () => ({ q: 'Padankan.', pasang: ambil(J(11, 20), 4).map(n => [n, kt(n)]) }),
  () => { const n = R(12, 19), s = n % 10; return { q: `Pilih semua yang sama dengan ${n}.`, betul: [BK2(n, 24), kt(n), `1 puluh ${s} sa`], silap: [BK2(n - 1, 24), `${s} puluh 1 sa`, `${kt(s)} puluh`], t: '1 puluh dahulu, kemudian sa.' }; },
  () => { const a = R(11, 16); return { q: 'Isi nombor yang hilang.', f: jujuk(pola(a, 1), [2, 4]), a: [a + 2, a + 4], w: pola(a, 1).join(', '), t: 'Bilang satu-satu.' }; }
], k: [
  () => { const n = R(12, 19); return { q: `${ambil(NAMA)} tulis "${kt(n)}" sebagai ${balik(n)}. Tulis nombor yang betul.`, a: n, w: [`${kt(n)}: 1 puluh ${n % 10} sa`, `${balik(n)} ialah ${n % 10} puluh 1 sa`], t: 'Tulis puluh dahulu.' }; },
  () => { const n = R(11, 18); return { q: 'Berapa biji lagi untuk jadi 20?', g: BK2(n, 62), a: 20 - n, w: `Petak kosong: ${20 - n}`, t: 'Bilang petak kosong.' }; },
  () => { const n = R(12, 19); return { q: `Saya selepas ${n - 1}. Saya sebelum ${n + 1}. Nombor apakah saya?`, a: n, w: `${n - 1}, ${n}, ${n + 1}`, t: 'Bilang satu-satu.' }; }
] },
/* 4. 21 hingga 100 */
{ m: [
  () => { const n = beza2(); return { q: 'Ada berapa?', g: BN(n < 21 ? n + 20 : n, 25), a: n < 21 ? n + 20 : n, t: 'Bilang sepuluh-sepuluh dahulu.' }; },
  () => { const n = R(3, 6); return { q: '1 ikat ada 10 batang. Ada berapa batang?', g: `<div style="display:grid;grid-template-columns:repeat(3,auto);gap:10px 18px">${IKAT.repeat(n)}</div>`, a: n * 10, p: px(n * 10, [n, n * 10 + 10, n * 10 - 10]), t: 'Bilang sepuluh-sepuluh.' }; },
  () => { const n = R(21, 99); return { q: `${puluhSa(n)} ialah berapa?`, a: n, t: 'Tulis puluh dahulu.' }; },
  () => { const a = R(1, 6) * 10; return { q: 'Bilang sepuluh-sepuluh.', f: jujuk(pola(a, 10), [3]), a: a + 30, t: 'Tambah 10 setiap kali.' }; },
  () => ({ q: 'Ada berapa petak?', g: RA(27), a: 100, p: [10, 90, 1], t: '10 puluh ialah 100.' })
], s: [
  () => { const l = ambil([1, 10]), a = l === 1 ? R(3, 9) * 10 + R(0, 3) : R(6, 10) * 10, k = l === 1 ? [1, 3] : [2, 4]; return { q: `Bilang ke belakang ${l === 1 ? 'satu-satu' : 'sepuluh-sepuluh'}.`, f: jujuk(pola(a, -l), k), a: k.map(i => a - i * l), w: pola(a, -l).join(', '), t: `Kurang ${l} setiap kali.` }; },
  () => { const n = R(21, 99); return { q: `${n} ada berapa puluh dan sa?`, f: '{0} puluh &nbsp; {1} sa', a: [Math.floor(n / 10), n % 10], w: `${Math.floor(n / 10) * 10} dan ${n % 10} ialah ${n}`, t: 'Digit kiri ialah puluh.' }; },
  () => { let n; do n = beza2(); while (n < 21 || n > 69); const p = Math.floor(n / 10), s = n % 10; return { q: `Pilih semua yang sama dengan ${n}.`, betul: [BN(n, 10), `${p} puluh ${s} sa`, `${p * 10} dan ${s}`], silap: [BN(n + 10, 10), `${s} puluh ${p} sa`, `${s * 10} dan ${p}`], t: 'Lihat puluh dahulu.' }; },
  () => { const s = R(2, 5), P = ambil([2, 3, 4, 5, 6], 2), N = [P[0] * 10 + s, P[1] * 10 + s, P[0] * 10 + s + 2]; return { q: 'Padankan.', pasang: N.map(n => [BN(n, 9), n]) }; }
], k: [
  () => { const p = R(2, 4), s = R(2, 6), t = `<svg width="40" height="50" viewBox="0 0 40 50"><ellipse cx="20" cy="25" rx="16" ry="21" fill="#F0B98C" stroke="#B9794A" stroke-width="2.5"/></svg>`; return { q: 'Satu kotak ada 10 telur. Ada berapa telur?', g: `<div style="display:grid;grid-template-columns:repeat(${p > 2 ? 2 : 1},auto);gap:6px 10px;justify-items:center">${TELUR.replace('width="250" height="112"', 'width="220" height="99"').repeat(p)}</div><div style="display:flex;gap:6px;width:100%;justify-content:center">${t.repeat(s)}</div>`, a: p * 10 + s, w: [`Kotak: ${pola(10, 10, p).join(', ')}`, `${p * 10} dan ${s} ialah ${p * 10 + s}`], t: 'Bilang kotak dahulu.' }; },
  () => { const [a, b] = ambil([2, 3, 4, 5, 6, 7, 8, 9], 2), b1 = Math.max(a, b), k1 = Math.min(a, b), besar = R(0, 1); return { q: `Guna kad <b>${a}</b> dan <b>${b}</b>. Tulis nombor paling ${besar ? 'besar' : 'kecil'}.`, a: besar ? b1 * 10 + k1 : k1 * 10 + b1, w: `${b1}${k1} lebih daripada ${k1}${b1}`, t: `Pilih digit ${besar ? 'besar' : 'kecil'} untuk puluh.` }; },
  () => { const n = R(4, 8); return { q: '1 batang ialah 10. Berapa batang lagi untuk jadi 100?', g: `<div class="rod" style="display:flex;gap:12px">${PU(26).repeat(n)}</div>`, a: 10 - n, w: ['100 ialah 10 batang', `Ada ${n}. Perlu ${10 - n} lagi`], t: `Sambung bilang daripada ${n * 10}.` }; }
] },
/* 5. Banding Nombor */
{ m: [
  () => { const [a, b] = ambil(J(1, 8), 2), l = R(0, 1); return { q: `Mana lebih ${l ? 'banyak' : 'sedikit'}?`, g: dua(kbn(a, 48), kbn(b, 48)), tetap: ['A', 'B'], a: (a > b) === !!l ? 'A' : 'B', t: 'Bilang kiub.' }; },
  () => { const a = R(3, 5), b = ambil([a, a, a - 1, a + 1]); return { q: 'Sama banyak atau tidak?', g: dua(HS('kucing', 62).repeat(a), HS('ikan', 62).repeat(b)), tetap: ['sama banyak', 'tidak sama'], a: a === b ? 'sama banyak' : 'tidak sama', t: 'Padankan satu-satu.' }; },
  () => { const [a, b] = ambil(J(11, 99), 2), j = a > b ? 'lebih daripada' : 'kurang daripada'; return { q: `<b>${a}</b> &nbsp;____&nbsp; <b>${b}</b>`, tetap: ['lebih daripada', 'kurang daripada'], a: j, t: 'Banding puluh dahulu.' }; },
  () => { const p = R(1, 5), [x, y] = ambil(D9, 2), a = p * 10 + x, b = p * 10 + y; return { q: 'Nombor mana lebih besar?', g: `<div style="display:grid;gap:18px">${[a, b].map(n => `<div style="display:flex;gap:26px;align-items:center;justify-content:space-between"><b style="font-size:46px;width:60px">${n}</b><div style="width:230px">${BN(n, 13)}</div></div>`).join('')}</div>`, tetap: [a, b], a: Math.max(a, b), t: 'Puluh sama. Banding sa.' }; }
], s: [
  () => { const N = ambil(J(1, 9), 3).map(p => p * 10 + R(0, 9)), b = R(0, 1), a = b ? Math.max(...N) : Math.min(...N); return { q: `Nombor mana paling ${b ? 'besar' : 'kecil'}?`, tetap: N, a, w: `Puluh ${b ? 'paling besar' : 'paling kecil'}: ${Math.floor(a / 10)} puluh`, t: 'Banding puluh.' }; },
  () => { const p = R(1, 8) * 10 + R(4, 6), b = ambil([1, 2, 3, 12], 2).map(x => p - x).filter(x => x > 0), s = [p + R(1, 3), p + 10]; return { q: `Pilih semua yang kurang daripada ${p}.`, betul: b, silap: s, t: 'Banding puluh, kemudian sa.' }; },
  () => { const N = ambil(J(11, 99), 3).sort((x, y) => x - y); return { q: `${kocok(N).join(', ')}<br>Padankan.`, pasang: [['paling kecil', N[0]], ['di tengah', N[1]], ['paling besar', N[2]]] }; },
  () => { const n = R(2, 8) * 10 + R(3, 6), a = n - ambil([1, 2, 10]); return { q: `${n} lebih daripada nombor mana?`, a, p: [n + 1, n + 10, n + 3], w: `${a} kurang daripada ${n}`, t: `Cari nombor yang kurang.` }; }
], k: [
  () => { const p = R(2, 9), s = R(2, 7); return { q: `${p}▢ lebih daripada ${p}${s}. Apakah digit <b>paling kecil</b> untuk ▢?`, a: s + 1, w: [`${p}${s} sama banyak, belum lebih`, `${p}${s + 1} lebih daripada ${p}${s}`], t: `Nombor selepas ${p}${s}?` }; },
  () => { const [a, b, c] = ambil(NAMA, 3), k = R(0, 1); return { q: `Guli ${a} lebih daripada guli ${b}. Guli ${b} lebih daripada guli ${c}. Siapa ada paling ${k ? 'banyak' : 'sedikit'}?`, tetap: kocok([a, b, c]), a: k ? a : c, w: `Banyak ke sedikit: ${a}, ${b}, ${c}`, t: 'Lukis tiga menara.' }; },
  () => { const a = R(2, 8) * 10 + R(1, 9), b = a + R(4, 6), n = a + R(1, 3); return { q: `Lebih daripada ${a}, kurang daripada ${b}. Nombor mana?`, a: n, p: [a - R(1, 3), b + R(1, 3), a + 20], w: `${a}, ${n}, ${b}`, t: `Bilang dari ${a} hingga ${b}.` }; }
] },
/* 6. Susun Nombor */
{ m: [
  () => { const a = R(1, 5); return { q: 'Susun <b>menaik</b>.', susun: pola(a, 1, 4).map(n => `<span style="display:grid;justify-items:center;align-content:end;height:178px;gap:6px">${kbn(n, 18, true)}${n}</span>`), t: 'Kecil ke besar.' }; },
  () => { const N = ambil(J(1, 9), 4).sort((a, b) => a - b).map(p => p * 10 + R(0, 9)); return { q: 'Susun <b>menaik</b>.', susun: N, t: 'Kecil ke besar.' }; },
  () => { const a = R(21, 90); return { q: 'Isi nombor yang hilang.', f: jujuk(pola(a, 1), [3]), a: a + 3, t: 'Bilang satu-satu.' }; },
  () => { const l = ambil([1, 10]), a = l === 1 ? R(20, 90) : R(1, 6) * 10, N = pola(a, l, 5), u = R(0, 1); return { q: `${(u ? N : [...N].reverse()).join(', ')}<br>Menaik atau menurun?`, tetap: ['menaik', 'menurun'], a: u ? 'menaik' : 'menurun', t: 'Menaik: kecil ke besar.' }; },
  () => { const a = R(2, 5); return { q: 'Susun <b>menurun</b>.', susun: pola(a + 3, -1, 4).map(n => `<span style="display:grid;justify-items:center;align-content:end;height:178px;gap:6px">${kbn(n, 18, true)}${n}</span>`), t: 'Besar ke kecil.' }; }
], s: [
  () => { const p = R(1, 9) * 10; return { q: 'Susun <b>menurun</b>.', susun: ambil(J(0, 9), 5).sort((a, b) => b - a).map(s => p + s), t: 'Puluh sama. Banding sa.' }; },
  () => { const l = ambil([1, 10]), a = l === 1 ? R(3, 9) * 10 + R(1, 3) : R(6, 10) * 10; return { q: 'Isi. Tertib menurun.', f: jujuk(pola(a, -l), [1, 4]), a: [a - l, a - 4 * l], w: pola(a, -l).join(', '), t: `Kurang ${l} setiap kali.` }; },
  () => { const n = R(12, 89), a = `${n}, ${n + 3}, ${n + 8}`, u = R(0, 1), b = `${n + 8}, ${n + 3}, ${n}`; return { q: `Mana tertib ${u ? 'menaik' : 'menurun'}?`, a: u ? a : b, p: [u ? b : a, `${n + 3}, ${n}, ${n + 8}`], w: u ? 'Menaik: kecil ke besar' : 'Menurun: besar ke kecil', t: 'Lihat nombor pertama dan akhir.' }; },
  () => { const N = ambil(J(1, 9), 3).map(p => p * 10 + R(1, 9)), s = N[0] % 10 === 9 ? N[0] - 1 : N[0] + 1; return { q: 'Susun <b>menaik</b>.', susun: [...N, s].sort((a, b) => a - b), t: 'Banding puluh, kemudian sa.' }; }
], k: [
  () => { const a = R(2, 9) * 10 + R(1, 4), i = R(1, 2), N = pola(a, 1), T = [...N]; [T[i], T[i + 1]] = [T[i + 1], T[i]]; return { q: `Tertib menaik: ${T.join(', ')}<br>Mana perlu bertukar tempat?`, a: `${T[i]} dan ${T[i + 1]}`, p: [`${T[0]} dan ${T[4]}`, i === 1 ? `${T[3]} dan ${T[4]}` : `${T[0]} dan ${T[1]}`], w: N.join(', '), t: 'Baca dari kiri.' }; },
  () => { const l = ambil([1, 10]), a = l === 1 ? R(3, 9) * 10 + R(1, 3) : R(5, 10) * 10; return { q: 'Isi nombor pertama dan akhir.', f: jujuk(pola(a, -l), [0, 4]), a: [a, a - 4 * l], w: pola(a, -l).join(', '), t: 'Menaik atau menurun?' }; },
  () => { const a = R(1, 7) * 10 + R(1, 9), b = a + R(3, 5), c = b + R(6, 9), d = c + R(2, 4), n = b + R(1, 5); return { q: `Tertib menaik: ${a}, ${b}, ▢, ${c}, ${d}<br>Nombor mana boleh isi ▢?`, a: n, p: [a + 1, c + 1, d + 5], w: `${a}, ${b}, ${n}, ${c}, ${d}`, t: `Lebih daripada ${b}, kurang daripada ${c}.` }; }
] },
/* 7. Kedudukan */
{ m: [
  () => { const i = R(0, 9); return { q: 'Kedudukan murid ini?', lebar: true, g: brs(ramai(10), { tanda: i }), a: ORD[i], p: pOrd(i), t: 'Kira dari depan.' }; },
  () => { const N = ambil(NAMA, 6), i = R(0, 5); return { q: `Siapa murid <b>${ORD[i]}</b>?`, lebar: true, g: brs(rupa(N), { nama: N }), a: N[i], p: ambil(N.filter((_, k) => k !== i), 3), t: 'Kira dari depan.' }; },
  () => { const i = R(0, 8); return { q: `Apa selepas <b>${ORD[i]}</b>?`, a: ORD[i + 1], p: px(ORD[i + 1], kocok([i - 1, i + 2, i + 3, i]).filter(x => x >= 0 && x < 10).map(x => ORD[x])) }; },
  () => { const i = R(0, 6); return { q: 'Susun kedudukan dari depan.', susun: ORD.slice(i, i + 4) }; }
], s: [
  () => { const N = ambil(NAMA, 6), K = ambil(J(0, 5), 3); return { q: 'Padankan.', lebar: true, g: brs(rupa(N), { nama: N }), pasang: K.map(k => [N[k], ORD[k]]) }; },
  () => { const N = ambil(NAMA, 5), i = R(0, 4); return { q: `Siapa di tempat <b>${ORD[i]}</b>?`, lebar: true, g: lumba(N), a: N[i], p: ambil(N.filter((_, k) => k !== i), 3), w: N.map((n, k) => `${n} ${ORD[k]}`).slice(0, i + 1).join(', '), t: 'Paling dekat penamat ialah pertama.' }; },
  () => { const N = ambil(NAMA, 6), i = R(1, 4), b = R(0, 1), j = b ? i + 1 : i - 1; return { q: `Siapa di ${b ? 'belakang' : 'depan'} murid <b>${ORD[i]}</b>?`, lebar: true, g: brs(rupa(N), { nama: N }), a: N[j], p: [N[i], N[b ? i - 1 : i + 1]], w: `Murid ${ORD[i]}: ${N[i]}`, t: `Cari murid ${ORD[i]} dahulu.` }; },
  () => { const n = R(5, 10); return { q: 'Kedudukan murid <b>paling belakang</b>?', lebar: true, g: brs(ramai(n)), a: ORD[n - 1], p: pOrd(n - 1), w: `Ada ${n} murid`, t: 'Kira dari depan.' }; }
], k: [
  () => { const i = R(3, 9), n = ambil(NAMA); return { q: `${n} murid <b>${ORD[i]}</b>. Ada berapa murid di depan ${n}?`, a: i, w: [`Di depan: pertama hingga ${ORD[i - 1]}`, `${i} murid`], t: 'Jangan kira dia.' }; },
  () => { const i = R(2, 8), n = ambil(NAMA); return { q: `Ada ${i} murid di depan ${n}. Kedudukan ${n}?`, a: ORD[i], p: px(ORD[i], [ORD[i - 1], i < 9 ? ORD[i + 1] : ORD[0], ORD[i - 2]]), w: `Selepas ${ORD[i - 1]} ialah ${ORD[i]}`, t: `Lukis ${i} murid dahulu.` }; },
  () => { const N = ambil(NAMA, 4), i = R(1, 3); return { q: `${N[i]} memotong ${N[i - 1]}. Kedudukan ${N[i]} sekarang?`, lebar: true, g: lumba(N), a: ORD[i - 1], p: px(ORD[i - 1], [ORD[i], ORD[i + 1], ORD[i === 1 ? 3 : 0]], 2), w: `Dahulu ${ORD[i]}. Sekarang ${ORD[i - 1]}`, t: `${N[i]} maju satu tempat.` }; }
] },
/* 8. Ikatan Nombor */
{ m: [
  () => { const a = R(1, 7), b = R(1, 9 - a); return { q: `${a} dan ${b} ialah berapa?`, g: IK2(a, b, '?', false, 1.3), a: a + b, t: 'Gabungkan dua bahagian.' }; },
  () => { const n = R(4, 8), a = R(1, n - 1); return { q: `${n} ialah ${a} dan berapa?`, g: `<div style="display:flex">${KB([...Array(a).fill('#8FD14F'), ...Array(n - a).fill('#45B8E8')], 52)}</div>`, a: n - a, t: 'Bilang kiub biru.' }; },
  () => { const a = R(1, 6), b = R(1, 6); return { q: `${a} dan ${b} ialah berapa?`, g: DOM(a, b), a: a + b, p: px(a + b, kocok([a + b + 1, a + b - 1, a + b + 2]).concat([10, 3])), t: 'Bilang semua titik.' }; },
  () => { const a = R(1, 9), [x, y] = kocok([a, 0]); return { q: `Congak: ${x} dan ${y} ialah berapa?`, a, p: px(a, [0, a + 1, 10 * a, a - 1]), t: '0 maksudnya tiada.' }; }
], s: [
  () => { const n = R(5, 10), b = R(1, n - 1), l = R(0, 1); return { q: 'Isi nombor yang hilang.', g: l ? IK2(b, '?', n, true, 1.3) : IK2('?', b, n, false, 1.3), a: n - b, w: `${b} dan ${n - b} ialah ${n}`, t: `${b} dan berapa ialah ${n}?` }; },
  () => { const n = ambil([10, 10, 9, 8]); return { q: `Padankan supaya jadi <b>${n}</b>.`, pasang: ambil(J(1, n - 1), 4).map(a => [a, n - a]), t: 'Guna jari.' }; },
  () => { const a = R(6, 9), b = R(11 - a, 9); return { q: `${a} dan ${b} ialah berapa?`, g: `<div style="display:grid;gap:14px">${BK(warna2(a, 0), 62)}${BK(warna2(0, b), 62)}</div>`, a: a + b, w: [`Penuhkan 10: ${a} dan ${10 - a} ialah 10`, `10 dan ${b - 10 + a} ialah ${a + b}`], t: 'Penuhkan 10 dahulu.' }; },
  () => { const n = R(5, 10), A = ambil(J(1, Math.floor(n / 2)), 2), b = A.map(a => `${a} dan ${n - a}`); return { q: `Pilih semua ikatan bagi <b>${n}</b>.`, betul: [...b, `${n} dan 0`], silap: [`${A[0]} dan ${n - A[0] + 1}`, `${A[1]} dan ${n - A[1] - 1}`], t: 'Gabungkan setiap pasangan.' }; }
], k: [
  () => { const n = R(12, 17), b = R(n - 9, 9); return { q: `${n} ekor ikan. ${b} dalam kolam. Yang lain dalam baldi. Berapa dalam baldi?`, g: IK2(b, '?', n, true, 1.3), a: n - b, w: `${b} dan ${n - b} ialah ${n}`, t: `${b} dan berapa ialah ${n}?` }; },
  () => { const n = R(11, 17), [a, c] = ambil(J(n - 9, 9), 2), A = [a, n - a]; return { q: `${A[0]} dan ${A[1]} sama banyak dengan ${c} dan berapa?`, a: n - c, w: [`${A[0]} dan ${A[1]} ialah ${n}`, `${c} dan ${n - c} ialah ${n}`], t: `Cari jumlah ${A[0]} dan ${A[1]} dahulu.` }; },
  () => { const n = R(8, 16), l = Math.max(1, n - 9), X = ambil(J(l, Math.min(9, n - 1)), 3), s = X[2], sl = n - X[2] > 1 ? n - X[2] - 1 : n - X[2] + 1; return { q: `Ikatan bagi ${n}. Mana yang <b>salah</b>?`, a: `${s} dan ${sl}`, p: [`${X[0]} dan ${n - X[0]}`, `${X[1]} dan ${n - X[1]}`], w: [`${s} dan ${sl} ialah ${s + sl}`, `Betul: ${s} dan ${n - s} ialah ${n}`], t: 'Gabungkan setiap pasangan.' }; }
] }
  ];
});
