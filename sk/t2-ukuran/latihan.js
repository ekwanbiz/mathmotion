'use strict';
/* Tahun 2 · Bab 6: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Semua alat pengukur dilukis ikut skala (pembantu dalam bab.js). */
latihan(({ R, ambil, px, f, kocok }) => {
  const NM = ['Aina', 'Wei Jie', 'Kavitha', 'Danish', 'Mei Ling', 'Arif', 'Devi', 'Siti', 'Raju', 'Jalil'];
  const u = (n, s) => `${f(n)} ${s}`, U = (a, C, s, n = 3) => px(u(a, s), C.filter(x => x > 0).map(x => u(x, s)), n);
  const MAL = { cm: 'sentimeter', m: 'meter', g: 'gram', kg: 'kilogram', 'mℓ': 'mililiter', 'ℓ': 'liter' };
  const SLH = { cm: 'sm', m: 'mt', g: 'gm', kg: 'kgm', 'mℓ': 'mil', 'ℓ': 'lt' }; // simbol yang murid biasa tersilap
  // benda dengan ukuran biasa: [nama, nilai, unit, gambar]
  const bdw = (n, ...z) => bd(n, ...z).replace('rx="4" fill="#fff"', 'rx="4" fill="#F7A6C4"'); // pemadam: bahagian putih tidak nampak di atas kad putih
  const bj = n => gb(400, 130, bdw(n, 0, 0, 400, 130)), gm = n => gbn(n, 2.5);
  const PJ = [['krayon', 8, 'cm', bj('krayon')], ['pemadam', 3, 'cm', bj('pemadam')], ['sikat', 12, 'cm', bj('sikat')], ['hos getah', 5, 'm', gm('hos')], ['tinggi pintu', 2, 'm', gm('pintu')], ['lebar lukisan', 25, 'cm', gm('lukisan')]];
  const JS = [['durian', 2, 'kg', gm('durian')], ['lobak', 300, 'g', gm('lobak')], ['kek cawan', 60, 'g', gm('kekc')], ['labu', 4, 'kg', gm('labu')], ['guni beras', 10, 'kg', gm('guni')], ['biskut', 200, 'g', gm('biskut')], ['coklat', 120, 'g', gm('coklat')], ['susu tepung', 1, 'kg', gm('susu')]];
  const IP = [['secawan kopi', 150, 'mℓ', gm('cawan')], ['tong air', 10, 'ℓ', gm('tongair')], ['losyen', 200, 'mℓ', gm('losyen')], ['segelas jus', 350, 'mℓ', gm('jus')], ['susu kotak besar', 1, 'ℓ', gm('susuk')], ['sebaldi air', 8, 'ℓ', baldi(2, .85)]];
  const pilihUnit = (P, S) => () => { const [n, v, x, g] = ambil(P); return { q: `${n[0].toUpperCase() + n.slice(1)}:<br>${v} ____`, g, tetap: S, a: x, w: `${v} ${MAL[x]} ditulis ${v} ${x}`, t: 'Bayangkan benda sebenar.' }; };
  const padanSimbol = (S, a = [2, 9], b = [11, 95]) => () => { const x = R(...a), y = R(...b), z = ambil([10, 40, 100, 200]); return { q: 'Padankan dengan simbolnya.', pasang: [[x, 0], [x, 1], [y, 0], [z, 1]].filter(([n, k], i, A) => A.findIndex(q => q[0] === n && q[1] === k) === i).map(([n, k]) => [`${n} ${MAL[S[k]]}`, u(n, S[k])]) }; };
  const tulisSimbol = S => () => { const n = R(2, 95), k = R(0, 1); return { q: `Tulis dengan simbol:<br>${n} ${MAL[S[k]]}`, a: u(n, S[k]), p: [u(n, S[1 - k]), u(n, SLH[S[k]])] }; };
  const salahUnit = (P, S) => () => { const [n, v, x] = ambil(P), z = S.find(s => s !== x); return { q: `${ambil(NM)} menulis: ${n} ${v} ${z}. Unitnya salah. Mana yang betul?`, a: u(v, x), p: [u(v * 10, z), u(v, S.includes('cm') ? 'kg' : 'cm')], w: `${v} ${MAL[z]} ${z === S[0] ? 'terlalu sedikit' : 'terlalu banyak'} untuk ${n}`, t: 'Bayangkan benda sebenar.' }; };
  // pembaris dengan benda dari a hingga b
  const ukur = (n, a, b, o = {}) => pembaris(15, { atas: 100, ...o, isi: (X, y) => bdw(n, X(a), y - 88, X(b) - X(a), 66) + putus(X(a), y - 96, y) + putus(X(b), y - 96, y) }).replace(/aria-label="[^"]*"/, `aria-label="${n} dari ${a} hingga ${b}"`);
  const grsP = L => pembaris(15, { atas: 40 + L.length * 40, isi: (X, y) => L.map(([a, b, w, t], i) => { const h = 26 + i * 40; return grs(X(a), h, X(b), h, w, 9) + putus(X(b), h, y) + (t ? teks(X(b) + 14, h + 11, t, 30, w, 'start') : ''); }).join('') }).replace(/aria-label="[^"]*"/, `aria-label="garis ${L.map(l => l[3] + ' ' + l[0] + '-' + l[1])}"`);
  const BDA = ['pemadam', 'daun', 'pen', 'sikat', 'krayon', 'pensel', 'penanda', 'berus'], JNG = { pemadam: [2, 5], daun: [4, 11], pen: [9, 14], sikat: [9, 14], krayon: [5, 10], pensel: [6, 14], penanda: [9, 14], berus: [10, 14] };
  const bnd = () => { const n = ambil(BDA); return [n, R(...JNG[n])]; };
  const pita = (a, L) => `<svg class="gb" width="720" height="170" viewBox="0 0 720 170" role="img" aria-label="Pita ukur, anak panah pada ${L} cm"><rect x="0" y="60" width="600" height="90" fill="#FFD23F" stroke="#C98A00" stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => grs(50 + i * 100, 62, 50 + i * 100, 94, DK, 5) + teks(50 + i * 100, 134, a + i, 34)).join('')}${teks(560, 88, 'cm', 26)}<rect x="590" y="40" width="126" height="126" rx="26" fill="#3A4668"/><path d="M${50 + (L - a) * 100} 8V58m-14-14 14 16 14-16" stroke="#E0303F" stroke-width="7" fill="none"/></svg>`;
  const jalur2 = (a, b, ut = 'cm') => { const s = 420 / Math.max(a, b); return `<svg class="gb" width="480" height="230" viewBox="0 0 480 230" role="img" aria-label="Jalur ${a} dan jalur ? (${b})"><rect x="10" y="10" width="${a * s}" height="54" rx="8" fill="#D9A066"/>${teks(12, 98, `${a} ${ut}`, 34, DK, 'start')}<rect x="10" y="126" width="${b * s}" height="54" rx="8" fill="#1668B8"/>${teks(12, 216, `? ${ut}`, 34, MR, 'start')}</svg>`; };
  const AB = (a, b) => ['A', 'B'].map((t, i) => `<div style="display:flex;align-items:center;gap:12px;padding:0 24px"><span class="lb" style="font-size:36px;min-width:62px;background:#FFE27A">${t}</span>${[a, b][i]}</div>`).join('');
  const WT = ['#3FA87A', '#3C9FE0', '#8E5BD0'];
  const tbG = (v, b = '', o = {}) => timbang(v, { maks: 1000, sg: 100, lb: 200, fs: 28, w: ambil(WT), b, ...o }), tbK = (v, b = '', o = {}) => timbang(v, { maks: 10, sg: 1, lb: 1, u: 'kg', fs: 28, w: '#E0303F', b, ...o });
  const kcl = (v, b) => tbK(v, b, { lb: 2, z: .54, fs: 46 }); // penimbang kecil untuk dibanding
  const bk = (j, v, o = {}) => bekas(j, v, { fs: 27, w: ambil(['#8FD0F5', '#F5B04A', '#F58AA0', '#A9DC5A']), ...o });
  const jad = (K, B) => `<table class="jd" style="border-spacing:6px"><tr>${K.map(x => `<th style="background:#D9E6F7;font-size:28px;min-width:130px">${x}</th>`).join('')}</tr>${B.map(b => `<tr>${b.map(x => `<td style="background:#EEF3FA;font-size:28px;padding:8px 14px">${x}</td>`).join('')}</tr>`).join('')}</table>`;
  // siapa paling hampir: beza semua berlainan
  const hampir = (v, l, s, nm = 'Panjang') => { const N = ambil(NM, 3), D = ambil([[1, -3, 5], [-1, 3, -4], [1, 3, -4], [-1, -3, 4]]), O = kocok(D.map(d => v + d * l)), i = O.findIndex(x => Math.abs(x - v) === l); return { q: `${nm} sebenar ${u(v, s)}. Anggaran siapa paling hampir?`, g: jad(['Nama', 'Anggaran'], N.map((n, k) => [n, u(O[k], s)])), tetap: N, a: N[i], w: `Beza ${u(l, s)} sahaja`, t: 'Cari beza dengan ukuran sebenar.' }; };

  return [
/* 1. Sentimeter dan Meter */
{ m: [
  () => { const k = R(2, 14); return { q: 'Berapa sentimeter bahagian berwarna?', lebar: true, g: pembaris(15, { atas: 60, isi: (X, a) => Array.from({ length: k }, (_, i) => `<rect x="${X(i) + 2}" y="${a - 44}" width="${X(1) - X(0) - 4}" height="38" rx="6" fill="${i % 2 ? '#8FC7F5' : '#F7A6C4'}"/>`).join('') }).replace(/aria-label="[^"]*"/, `aria-label="Pembaris, berwarna 0 hingga ${k}"`), f: '{0} cm', a: k, t: 'Setiap senggatan 1 cm.' }; },
  pilihUnit(PJ, ['cm', 'm']),
  tulisSimbol(['cm', 'm']),
  () => { const n = ambil([['pen', 0], ['papan hitam', 1], ['bas sekolah', 1], ['buku tulis', 0], ['tiang bendera', 1], ['sudu', 0], ['padang', 1], ['kad nama', 0]]); return { q: `Unit apa sesuai untuk mengukur panjang ${n[0]}?`, tetap: ['sentimeter', 'meter'], a: ['sentimeter', 'meter'][n[1]], t: 'Pendek guna cm. Panjang guna m.' }; }
], s: [
  padanSimbol(['cm', 'm']),
  () => { const k = R(2, 5); return { q: `${k} m = ? cm`, f: '{0} cm', a: k * 100, w: `${Array(k).fill(100).join(' + ')} = ${k * 100}`, t: '1 m = 100 cm.' }; },
  () => ({ q: 'Pilih semua yang diukur dalam meter.', betul: ambil(['panjang padang', 'tinggi pokok kelapa', 'panjang bas', 'panjang dewan', 'tinggi rumah'], 3), silap: ambil(['panjang pensel', 'lebar buku', 'panjang jari', 'panjang sikat'], 2) }),
  () => { const v = ambil([R(7, 9) * 10, R(11, 15) * 10]); return { q: `Mana lebih panjang, ${v} cm atau 1 m?`, tetap: [`${v} cm`, '1 m'], a: v > 100 ? `${v} cm` : '1 m', w: '1 m = 100 cm', t: 'Tukar 1 m kepada cm.' }; }
], k: [
  () => { const v = R(2, 8) * 10 + ambil([0, 5]); return { q: `Panjang reben 1 m. ${ambil(NM)} potong ${v} cm. Berapa sentimeter lagi yang tinggal?`, f: '{0} cm', a: 100 - v, w: ['1 m = 100 cm', `100 − ${v} = ${100 - v}`], t: 'Tukar 1 m kepada cm dahulu.' }; },
  () => { const K = [[R(3, 9), 'cm'], [R(2, 9) * 10, 'cm'], [1, 'm'], [ambil([120, 150, 180]), 'cm'], [R(2, 9), 'm']]; return { q: 'Susun daripada ukuran paling pendek.', susun: K.map(([n, s]) => u(n, s)), t: '1 m = 100 cm.' }; },
  salahUnit(PJ, ['cm', 'm'])
] },
/* 2. Ukur Panjang dan Lukis Garis */
{ m: [
  () => { const [n, L] = bnd(); return { q: `Berapakah panjang ${n}?`, lebar: true, g: ukur(n, 0, L), f: '{0} cm', a: L, t: 'Mula 0. Lihat hujung kanan.' }; },
  () => { const [n, L] = bnd(); return { q: `Berapakah panjang ${n}?`, lebar: true, g: ukur(n, 0, L), a: u(L, 'cm'), p: [...U(L, [L - 1, L + 1], 'cm', 2), `${L} m`], t: 'Lihat nombor dan unit.' }; },
  () => { const L = R(4, 14); return { q: `Lukis garis ${L} cm. Titik pertama pada 0. Titik kedua pada nombor berapa?`, a: L, w: `Dari 0 hingga ${L}: ${L} cm`, t: 'Garis mula dari 0.' }; },
  () => { const L = R(5, 9), k = R(0, 1), g = a => pembaris(12, { s: 28, lb: 2, atas: 74, isi: (X, y) => bdw('krayon', X(a), y - 62, X(L) - X(0), 50) + putus(X(a), y - 70, y) }).replace(/aria-label="[^"]*"/, `aria-label="krayon mula di ${a}"`); return { q: 'Mana cara mengukur yang betul?', lebar: true, g: k ? AB(g(2), g(0)) : AB(g(0), g(2)), tetap: ['A', 'B'], a: k ? 'B' : 'A', w: 'Mesti mula dari 0', t: 'Lihat hujung kiri krayon.' }; }
], s: [
  () => { const a = R(6, 14), b = R(3, a - 2); return { q: 'Berapakah beza panjang dua garis ini?', lebar: true, g: grsP([[0, a, '#C9202F', 'merah'], [0, b, '#1668B8', 'biru']]), f: '{0} cm', a: a - b, w: [`Merah ${a} cm. Biru ${b} cm.`, `${a} − ${b} = ${a - b}`], t: 'Baca panjang setiap garis dahulu.' }; },
  () => { const a = ambil([R(20, 90), R(95, 140)]), L = a + R(1, 4); return { q: 'Baca pita ukur pada anak panah merah.', lebar: true, g: pita(a, L), a: u(L, 'cm'), p: [u(L - 1, 'cm'), u(L + 1, 'cm'), u(L, 'm')], w: `Anak panah pada ${L}`, t: 'Lihat nombor di bawah anak panah.' }; },
  () => { const L = ambil([4, 5, 6, 7, 8, 9, 10, 11, 12, 13], 3), N = kocok([['merah', '#C9202F'], ['biru', '#1668B8'], ['hijau', '#1F7A3A']]), P = N.map(([n, w], i) => [0, L[i], w, n]); return { q: 'Ukur. Susun warna daripada garis paling pendek.', lebar: true, g: grsP(P), susun: [...P].sort((a, b) => a[1] - b[1]).map(p => p[3]) }; },
  () => { const a = R(4, 7), b = R(4, 7); return { q: `Lukis garis ${a} cm, kemudian sambung ${b} cm lagi. Berapakah panjang semuanya?`, lebar: true, g: grsP([[0, a, '#C9202F', '']]), f: '{0} cm', a: a + b, w: `${a} + ${b} = ${a + b}`, t: `Mula dari ${a}. Tambah ${b}.` }; }
], k: [
  () => { const a = R(1, 5), L = R(4, 9), n = ambil(['pensel', 'krayon', 'daun']); return { q: `${n[0].toUpperCase() + n.slice(1)} ini tidak mula dari 0. Berapakah panjangnya?`, lebar: true, g: ukur(n, a, a + L), f: '{0} cm', a: L, w: [`Mula ${a}. Tamat ${a + L}.`, `${a + L} − ${a} = ${L}`], t: `Kira senggatan dari ${a}.` }; },
  () => { const a = R(6, 12), b = R(2, a - 3); return { q: `Garis merah ${a} cm. Garis biru ${b} cm lebih pendek daripada garis merah. Berapakah jumlah panjang dua garis?`, f: '{0} cm', a: a + a - b, w: [`Biru: ${a} − ${b} = ${a - b} cm`, `${a} + ${a - b} = ${a + a - b}`], t: 'Cari panjang garis biru dahulu.' }; },
  () => { const a = R(1, 4), L = R(4, 9), n = ambil(NM); return { q: `${n} kata pensel ini ${a + L} cm. Berapakah panjang yang betul?`, lebar: true, g: ukur('pensel', a, a + L), f: '{0} cm', a: L, w: `Pensel mula dari ${a}. ${a + L} − ${a} = ${L}`, t: 'Lihat hujung kiri pensel.' }; }
] },
/* 3. Anggar Panjang */
{ m: [
  () => { const a = R(3, 9), k = R(2, 3); return { q: 'Anggarkan panjang jalur biru.', g: jalur2(a, a * k), a: `lebih kurang ${a * k} cm`, p: px(`lebih kurang ${a * k} cm`, [a, a * k * 3, a * (k === 2 ? 5 : 1)].map(x => `lebih kurang ${x} cm`), 2), w: `${k} kali ${a} cm`, t: 'Berapa jalur coklat muat?' }; },
  () => { const [n, k, g] = ambil([['klip kertas', 0, bj('klip')], ['pemadam', 0, bj('pemadam')], ['krayon', 0, bj('krayon')], ['lebar pintu', 1, gm('pintu')], ['hos getah', 1, gm('hos')]]); return { q: `Anggarkan: ${n}`, g, tetap: ['kurang daripada 15 cm', 'lebih daripada 15 cm'], a: k ? 'lebih daripada 15 cm' : 'kurang daripada 15 cm', t: 'Banding dengan pembaris 15 cm.' }; },
  () => { const [n, a, p] = ambil([['panjang pensel baharu', '18 cm', ['2 cm', '3 m']], ['tinggi pintu', '2 m', ['20 cm', '20 m']], ['lebar jari', '1 cm', ['1 m', '30 cm']], ['panjang meja murid', '60 cm', ['6 cm', '6 m']], ['panjang buku teks', '25 cm', ['2 cm', '5 m']]]); return { q: `Anggaran sesuai bagi ${n}?`, a, p, t: 'Bayangkan benda sebenar.' }; }
], s: [
  () => { const c = R(3, 5), k = R(3, 5), s = 440 / (c * k); return { q: `Panjang satu pemadam ${c} cm. Anggarkan panjang berus.`, g: `<svg class="gb" width="480" height="190" viewBox="0 0 480 190" role="img" aria-label="Berus sama panjang dengan ${k} pemadam">${bdw('berus', 20, 6, 440, 80)}${Array.from({ length: k }, (_, i) => bdw('pemadam', 22 + i * c * s, 112, c * s - 4, 60)).join('')}</svg>`, f: 'lebih kurang {0} cm', a: c * k, w: `${Array(k).fill(c).join(' + ')} = ${c * k}`, t: 'Kira berapa pemadam muat.' }; },
  () => hampir(R(7, 40), 1, 'cm'),
  () => { const v = R(8, 30), d = R(1, 3), z = v + ambil([-d, d]), n = ambil(NM); return { q: `${n} menganggar panjang daun ${z} cm. Ukuran sebenar ${v} cm. Berapakah bezanya?`, f: '{0} cm', a: d, w: `${Math.max(v, z)} − ${Math.min(v, z)} = ${d}`, t: 'Nombor besar tolak nombor kecil.' }; },
  () => ({ q: 'Padankan dengan anggaran yang sesuai.', pasang: ambil([['lebar jari', '1 cm'], ['panjang sikat', '15 cm'], ['tinggi pintu', '2 m'], ['panjang bas', '10 m']], 3) })
], k: [
  () => { const a = ambil([4, 6, 8, 10, 12]); return { q: 'Anggarkan panjang jalur biru.', g: jalur2(a * 2, a), a: `lebih kurang ${a} cm`, p: [a * 2, a * 4].map(x => `lebih kurang ${x} cm`), w: [`Separuh jalur coklat`, `Separuh daripada ${a * 2} cm ialah ${a} cm`], t: 'Jalur biru separuh sahaja.' }; },
  () => { const c = ambil([40, 50]), k = R(3, 6); return { q: `Satu langkah ${ambil(NM)} lebih kurang ${c} cm. Dia melangkah ${k} kali. Anggarkan jaraknya.`, f: 'lebih kurang {0} cm', a: c * k, w: `${Array(k).fill(c).join(' + ')} = ${c * k}`, t: 'Tambah berulang.' }; },
  () => ({ q: 'Pilih semua yang lebih daripada 1 m.', betul: ambil(['panjang tali skipping', 'tinggi pintu', 'panjang kereta', 'panjang katil'], 2), silap: ambil(['panjang kasut', 'panjang sudu', 'lebar buku teks', 'panjang sikat'], 3), t: '1 m = 100 cm. Lebih kurang tinggi murid Tahun 2.' })
] },
/* 4. Gram dan Kilogram */
{ m: [
  pilihUnit(JS, ['g', 'kg']),
  tulisSimbol(['g', 'kg']),
  () => { const [o, j, p] = ambil([[{ maks: 1000, sg: 50, lb: 200 }, 0, 0], [{ maks: 1000, sg: 100, lb: 200 }, 0, 0], [{ maks: 10, sg: 1, lb: 1, u: 'kg' }, 0, 0], [{ maks: 2000, sg: 100, lb: 500 }, 0, 0]].map(([o]) => [o, `${o.sg} ${o.u || 'g'}`, o.u ? ['1 g', '10 kg'] : [`${o.lb} g`, `${o.sg === 50 ? 100 : 50} g`]])); return { q: 'Setiap senggatan bernilai berapa?', g: timbang(0, { fs: 28, w: '#8E5BD0', ...o }), a: j, p, w: `Dari 0 ke garis seterusnya: ${j}`, t: 'Bilang garis antara dua nombor.' }; },
  () => { const [n, k] = ambil([['kapas', 0], ['sekampit beras', 1], ['tembikai', 1], ['pensel', 0], ['basikal', 1], ['sebiji telur', 0], ['almari', 1], ['sebatang coklat', 0]]); return { q: `Unit apa sesuai untuk jisim ${n}?`, tetap: ['gram', 'kilogram'], a: ['gram', 'kilogram'][k], t: 'Ringan guna gram. Berat guna kilogram.' }; }
], s: [
  padanSimbol(['g', 'kg']),
  () => { const v = R(1, 9) * 100; return { q: `Berapa gram lagi untuk cukup 1 kg?`, g: tbG(v), f: '{0} g', a: 1000 - v, w: ['1 kg = 1 000 g', `1 000 − ${v} = ${1000 - v}`], t: '1 kg = 1 000 g.' }; },
  () => ({ q: 'Pilih semua yang jisimnya dalam kilogram.', betul: ambil(['guni beras', 'basikal', 'kerusi', 'tembikai', 'seorang murid'], 3), silap: ambil(['sekeping biskut', 'pemadam', 'sebiji telur', 'pen'], 2) }),
  () => { const v = R(6, 9) * 100 + ambil([0, 50]); const h = R(0, 1); return { q: `Mana lebih ${h ? 'berat' : 'ringan'}, ${v} g atau 1 kg?`, tetap: [`${v} g`, '1 kg'], a: h ? '1 kg' : `${v} g`, w: `1 kg = 1 000 g. ${v} g kurang daripada 1 000 g.`, t: 'Tukar 1 kg kepada gram.' }; }
], k: [
  () => { const [a, b] = [R(2, 4) * 100, R(2, 4) * 100]; return { q: `Bakul boleh isi 1 kg sahaja. Sudah ada ${a} g cili dan ${b} g bawang. Berapa gram lagi boleh diisi?`, f: '{0} g', a: 1000 - a - b, w: [`${a} + ${b} = ${a + b}`, `1 000 − ${a + b} = ${1000 - a - b}`], t: '1 kg = 1 000 g.' }; },
  () => { const K = [[R(3, 9) * 10, 'g'], [R(2, 5) * 100, 'g'], [R(6, 9) * 100, 'g'], [1, 'kg'], [R(2, 9), 'kg']]; return { q: 'Susun daripada jisim paling ringan.', susun: K.map(([n, s]) => u(n, s)), t: '1 kg = 1 000 g.' }; },
  salahUnit(JS, ['g', 'kg'])
] },
/* 5. Timbang dan Anggar Jisim */
{ m: [
  () => { const [n, b] = ambil([['labu', 'labu'], ['durian', 'durian'], ['guni beras', 'guni'], ['akhbar', 'akhbar']]), v = R(2, 9); return { q: `Berapakah jisim ${n}?`, g: tbK(v, GB[b]), f: '{0} kg', a: v, t: 'Baca hujung jarum.' }; },
  () => { const [n, b] = ambil([['garam', 'garam'], ['lemon', 'lemon'], ['anggur', 'anggur'], ['epal', 'epal'], ['biskut', 'biskut'], ['limau', 'limau']]), v = R(2, 9) * 100; return { q: `Berapakah jisim ${n}?`, g: tbG(v, GB[b]), a: u(v, 'g'), p: [...U(v, [v + 100, v - 100], 'g', 2), `${v} kg`], w: `Jarum pada ${v}`, t: 'Lihat nombor dan unit.' }; },
  () => { const v = ambil([0, 0, 100, 200, 300]); return { q: 'Tiada benda di atas dulang. Bolehkah mula menimbang?', g: tbG(v), tetap: ['Boleh', 'Tidak boleh'], a: v ? 'Tidak boleh' : 'Boleh', w: v ? `Jarum di ${v}. Mesti di 0 dahulu.` : 'Jarum di 0', t: 'Jarum mesti mula di 0.' }; },
  () => { const [n, b, a, p] = ambil([['epal', 'epal', '500 g', ['5 g', '50 kg']], ['durian', 'durian', '2 kg', ['2 g', '20 kg']], ['kek cawan', 'kekc', '60 g', ['60 kg', '1 kg']], ['guni beras', 'guni', '10 kg', ['10 g', '100 g']], ['coklat', 'coklat', '100 g', ['1 g', '10 kg']]]); return { q: `Anggarkan jisim ${n}.`, g: gm(b), a: `lebih kurang ${a}`, p: p.map(x => `lebih kurang ${x}`), t: 'Bayangkan benda sebenar.' }; }
], s: [
  () => { const v = R(1, 8) * 100 + 50; return { q: 'Berapakah bacaan penimbang ini?', g: tbG(v, GB.lobak, { sg: 50 }), f: '{0} g', a: v, w: ['Setiap senggatan 50 g', `Jarum antara ${v - 50} dengan ${v + 50}`], t: 'Setiap senggatan 50 g.' }; },
  () => { const [a, b] = ambil([1, 2, 3, 4, 5, 6, 7, 8, 9], 2), h = R(0, 1); return { q: `Mana lebih ${h ? 'berat' : 'ringan'}?`, lebar: true, g: AB(kcl(a, GB.labu), kcl(b, GB.durian)), tetap: ['A', 'B'], a: (h ? a > b : a < b) ? 'A' : 'B', w: `A ${a} kg. B ${b} kg.`, t: 'Baca setiap jarum.' }; },
  () => { const v = R(6, 12) * 10, k = R(2, 3); return { q: `Jisim sebiji ciku ${v} g. Berapakah jisim ${k} biji ciku yang sama?`, g: gm(k === 2 ? 'ciku2' : 'ciku'), f: '{0} g', a: v * k, w: `${Array(k).fill(v).join(' + ')} = ${v * k}`, t: 'Tambah berulang.' }; },
  () => hampir(R(3, 7) * 100, 50, 'g', 'Jisim')
], k: [
  () => { const k = R(2, 5), v = ambil([100, 200].filter(x => x * k <= 1000)); return { q: `${k} biji oren yang sama jisim ditimbang. Berapakah jisim sebiji oren?`, g: tbG(k * v, Array.from({ length: k }, (_, i) => `<circle cx="${k < 4 ? 65 + (i - (k - 1) / 2) * 42 : i < 3 ? 23 + i * 42 : 44 + (i - 3) * 42}" cy="${i < 3 ? 88 : 50}" r="20" fill="#F0902A" stroke="#B65200" stroke-width="3"/>`).join('')), f: '{0} g', a: v, w: [`Semua ${k * v} g`, `${Array(k).fill(v).join(' + ')} = ${k * v}`], t: 'Baca jarum. Kemudian bahagi sama banyak.' }; },
  () => { const s = ambil([100, 200]), v = R(2, 6) * 100; return { q: `Sebelum menimbang, jarum sudah di ${s}. Selepas letak epal, jarum di ${s + v}. Berapakah jisim epal sebenar?`, g: tbG(s + v, GB.epal), f: '{0} g', a: v, w: `${s + v} − ${s} = ${v}`, t: 'Jarum tidak mula dari 0.' }; },
  () => { const t = R(1, 2) * 100, v = R(3, 7) * 100; return { q: `Balang kosong ${t} g. Balang berisi biskut ditunjukkan. Berapakah jisim biskut sahaja?`, g: tbG(t + v, GB.biskutb), f: '{0} g', a: v, w: [`Balang dan biskut: ${t + v} g`, `${t + v} − ${t} = ${v}`], t: 'Tolak jisim balang.' }; }
] },
/* 6. Mililiter dan Liter */
{ m: [
  pilihUnit(IP, ['mℓ', 'ℓ']),
  tulisSimbol(['mℓ', 'ℓ']),
  () => { const [j, m, s, p] = ambil([['bikar', 100, 20, [10, 100]], ['bikar', 250, 50, [20, 250]], ['silinder', 100, 10, [1, 20]], ['silinder', 1000, 100, [10, 50]], ['bikar', 500, 100, [50, 500]]]); return { q: 'Setiap senggatan bernilai berapa?', g: bekas(j, 0, { maks: m, sg: s, fs: 27 }), a: u(s, 'mℓ'), p: p.map(x => u(x, 'mℓ')), w: `Dari 0 ke garis pertama: ${s} mℓ`, t: 'Lihat dua nombor berturut-turut.' }; },
  () => { const [n, k] = ambil([['sesudu ubat', 0], ['sekolam air', 1], ['sekotak minuman kecil', 0], ['setong air', 1], ['sebotol losyen', 0], ['air dalam tab mandi', 1]]); return { q: `Unit apa sesuai untuk ${n}?`, tetap: ['mililiter', 'liter'], a: ['mililiter', 'liter'][k], t: 'Sedikit guna mililiter. Banyak guna liter.' }; }
], s: [
  padanSimbol(['mℓ', 'ℓ']),
  () => { const v = R(1, 9) * 100; return { q: 'Berapa mililiter lagi untuk cukup 1 ℓ?', g: bk('silinder', v), f: '{0} mℓ', a: 1000 - v, w: ['1 ℓ = 1 000 mℓ', `1 000 − ${v} = ${1000 - v}`], t: '1 ℓ = 1 000 mℓ.' }; },
  () => ({ q: 'Pilih semua yang sesuai disukat dalam liter.', betul: ambil(['air dalam kolam', 'air dalam tong', 'minyak kereta', 'air dalam baldi', 'air tangki rumah'], 3), silap: ambil(['ubat batuk', 'titisan mata', 'secawan teh', 'sebotol minyak wangi'], 2) }),
  () => { const v = R(5, 9) * 100 + ambil([0, 50]); const h = R(0, 1); return { q: `Mana lebih ${h ? 'banyak' : 'sedikit'}, ${v} mℓ atau 1 ℓ?`, tetap: [`${v} mℓ`, '1 ℓ'], a: h ? '1 ℓ' : `${v} mℓ`, w: `1 ℓ = 1 000 mℓ. ${v} mℓ kurang daripada 1 000 mℓ.`, t: 'Tukar 1 ℓ kepada mililiter.' }; }
], k: [
  () => { const [v, k] = ambil([[200, 5], [500, 2], [250, 4], [100, 10]]); return { q: `Satu cawan muat ${v} mℓ. Berapa cawan air untuk penuhkan jag 1 ℓ?`, f: '{0} cawan', a: k, w: ['1 ℓ = 1 000 mℓ', k > 5 ? `Tambah 100 sebanyak 10 kali` : `${Array(k).fill(v).join(' + ')} = 1 000`], t: `Tambah ${v} sampai 1 000.` }; },
  () => { const K = [[R(3, 9) * 10, 'mℓ'], [R(2, 5) * 100, 'mℓ'], [R(6, 9) * 100, 'mℓ'], [1, 'ℓ'], [R(2, 9), 'ℓ']]; return { q: 'Susun daripada isi padu paling sedikit.', susun: K.map(([n, s]) => u(n, s)), t: '1 ℓ = 1 000 mℓ.' }; },
  salahUnit(IP, ['mℓ', 'ℓ'])
] },
/* 7. Sukat dan Anggar Isi Padu */
{ m: [
  () => { const [j, m, s] = ambil([['bikar', 100, 20], ['silinder', 1000, 100], ['bikar', 250, 50], ['bikar', 500, 100]]), v = R(1, m / s) * s; return { q: 'Berapakah isi padu cecair?', g: bk(j, v, { maks: m, sg: s }), f: '{0} mℓ', a: v, t: 'Baca di permukaan cecair.' }; },
  () => { const v = R(2, 9) * 100; return { q: 'Berapakah isi padu air?', g: bk('silinder', v), a: u(v, 'mℓ'), p: [...U(v, [v - 100, v + 100], 'mℓ', 2), u(v, 'ℓ')], w: `Permukaan air pada ${v}`, t: 'Lihat nombor dan unit.' }; },
  () => { const h = ambil([2, 4, 5]), k = ambil([[.45, .92, 1], [.92, .4, 0]]); return { q: `Baldi pertama ada ${h} ℓ air. Anggarkan air dalam baldi kedua.`, g: brg(baldi(1.4, k[0]), `${h} ℓ`) + brg(baldi(1.4, k[1]), '?'), tetap: [`kurang daripada ${h} ℓ`, `lebih daripada ${h} ℓ`], a: `${k[2] ? 'lebih' : 'kurang'} daripada ${h} ℓ`, t: 'Banding aras air.' }; },
  () => ({ q: 'Di mana mata patut berada semasa membaca sukatan?', a: 'sama aras dengan cecair', p: ['lebih tinggi daripada cecair', 'lebih rendah daripada cecair'], t: 'Mata mesti lurus dengan permukaan cecair.' })
], s: [
  () => { const v = R(1, 7) * 250; return { q: 'Berapakah isi padu cecair dalam jag?', g: bk('jag', v, { maks: 2000, sg: 250, lb: 500 }), f: '{0} mℓ', a: v, w: ['Setiap senggatan 250 mℓ', `Permukaan cecair pada ${f(v)}`], t: 'Setiap senggatan 250 mℓ.' }; },
  () => { const [a, b] = ambil([100, 200, 300, 400, 500], 2), o = { maks: 500, sg: 100, z: .58, fs: 42, w: '#8FD0F5' }; return { q: 'Berapakah beza isi padu air A dan B?', lebar: true, g: AB(bekas('bikar', a, o), bekas('bikar', b, o)), a: u(Math.abs(a - b), 'mℓ'), p: U(Math.abs(a - b), [a + b, Math.abs(a - b) + 100, Math.max(a, b), Math.min(a, b)], 'mℓ', 2), w: `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}`, t: 'Baca setiap bikar dahulu.' }; },
  () => { const v = R(1, 6) * 100, d = R(1, 3) * 100; return { q: `Tuang ${d} mℓ lagi. Berapakah isi padu air sekarang?`, g: bk('silinder', v), f: '{0} mℓ', a: v + d, w: [`Mula: ${v} mℓ`, `${v} + ${d} = ${v + d}`], t: 'Baca isi padu mula dahulu.' }; },
  () => hampir(R(3, 7) * 100, 50, 'mℓ', 'Isi padu')
], k: [
  () => { const v = R(5, 9) * 100, k = R(2, 3), d = k === 3 ? 100 : ambil([100, 200]); return { q: `${k} orang minum air ini. Setiap orang minum ${d} mℓ. Berapakah baki air?`, g: bk('silinder', v), f: '{0} mℓ', a: v - k * d, w: [`${Array(k).fill(d).join(' + ')} = ${k * d}`, `${v} − ${k * d} = ${v - k * d}`], t: 'Cari jumlah yang diminum dahulu.' }; },
  () => { const a = R(1, 7) * 250; return { q: `2 ℓ susu dituang ke dalam dua jag. Jag pertama ditunjukkan. Berapa mililiter dalam jag kedua?`, g: bk('jag', a, { maks: 2000, sg: 250, lb: 500, w: '#FFE9B8' }), f: '{0} mℓ', a: 2000 - a, w: ['2 ℓ = 2 000 mℓ', `2 000 − ${f(a)} = ${f(2000 - a)}`], t: '2 ℓ = 2 000 mℓ.' }; },
  () => { const s = ambil([20, 50]), m = s * 5, k = R(1, 4), v = k * s; return { q: `${ambil(NM)} membaca ${k} mℓ kerana air di senggatan ke-${k}. Dia silap. Tulis isi padu yang betul.`, g: bekas('bikar', v, { maks: m, sg: s, fs: 27 }), f: '{0} mℓ', a: v, w: [`Setiap senggatan ${s} mℓ`, `${Array(k).fill(s).join(' + ')}${k > 1 ? ' = ' + v : ' mℓ'}`], t: 'Setiap senggatan bukan 1 mℓ.' }; }
] },
/* 8. Selesaikan Masalah */
{ m: [
  () => { const a = R(5, 13); let b; do b = R(4, 14); while (b === a); return { q: 'Benang mana lebih panjang?', lebar: true, g: grsP([[0, a, '#C9202F', 'merah'], [0, b, '#1668B8', 'biru']]), tetap: ['merah', 'biru'], a: a > b ? 'merah' : 'biru', w: `Merah ${a} cm. Biru ${b} cm.` }; },
  () => { const [n, b] = ambil([['anggur', 'anggur'], ['limau', 'limau'], ['lobak', 'lobak']]), v = R(2, 6) * 100, d = R(1, 3) * 100; return { q: `Ibu beli ${n} ini dan ${d} g cili. Berapakah jumlah jisim?`, g: tbG(v, GB[b]), f: '{0} g', a: v + d, w: `${v} + ${d} = ${v + d}`, t: 'Baca jarum dahulu.' }; },
  () => { const v = ambil([[350, 'gelas'], [2, 'jag']]), k = v[0] === 2; return { q: `${ambil(NM)} mahu sediakan ${k ? '2 ℓ' : '350 mℓ'} jus. Bekas mana sesuai?`, tetap: ['gelas', 'jag besar', 'sudu'], a: k ? 'jag besar' : 'gelas', t: 'Sedikit atau banyak?' }; },
  () => { const [q, a] = ambil([['panjang tali', 'cm atau m'], ['jisim ayam', 'g atau kg'], ['isi padu susu', 'mℓ atau ℓ'], ['tinggi pokok', 'cm atau m'], ['jisim tepung', 'g atau kg'], ['isi padu minyak masak', 'mℓ atau ℓ']]); return { q: `Unit apa untuk ${q}?`, tetap: ['cm atau m', 'g atau kg', 'mℓ atau ℓ'], a }; }
], s: [
  () => { const [n, a, b] = [ambil(NM), R(21, 29), R(2, 6)]; return { q: `Jisim ${n} ${a} kg. Jisim kakaknya ${b} kg lebih. Berapakah jisim kakaknya?`, f: '{0} kg', a: a + b, w: `${a} + ${b} = ${a + b}`, t: 'Lebih: tambah.' }; },
  () => { const h = ambil([80, 90, 100]), N = ambil(NM, 3), H = [h - R(1, 9), h + R(1, 9), h + R(10, 20)], P = kocok(N.map((n, i) => [n, H[i]])); return { q: `Tinggi kurang daripada ${h} cm: masuk percuma. Siapa masuk percuma?`, g: jad(['Nama', 'Tinggi'], P.map(([n, x]) => [n, u(x, 'cm')])), tetap: P.map(p => p[0]), a: N[0], w: `${H[0]} kurang daripada ${h}` }; },
  () => { const L = R(1, 4), v = R(2, 9), i = R(1, 9) * 100; return { q: 'Padankan dengan ukurannya.', pasang: [[pembaris(5, { s: 44, atas: 60, isi: (X, a) => bdw('biru', X(0), a - 50, X(L) - X(0), 60) }).replace(/width="308" height="158"/, 'width="230" height="118"'), u(L, 'cm')], [tbK(v, '', { lb: 2, z: .38, fs: 46 }), u(v, 'kg')], [`${kataTeks(i)} mililiter`, u(i, 'mℓ')]] }; },
  () => { const v = ambil([5, 10]), k = R(2, 3), h = R(2, 5); return { q: `Ubat diminum ${k} kali sehari, setiap kali ${v} mℓ. Berapakah ubat untuk ${h} hari?`, g: bekas('cawan', v, { maks: 20, sg: 5, w: '#F5B04A', fs: 27 }), f: '{0} mℓ', a: v * k * h, w: [`Sehari: ${k} × ${v} = ${k * v} mℓ`, `${h} hari: ${Array(h).fill(k * v).join(' + ')} = ${h * k * v}`], t: 'Cari jumlah sehari dahulu.' }; }
], k: [
  () => { const a = R(24, 27), b = a + 2, [x, y, z] = ambil(NM, 3); return { q: `Jisim ${x} ${a} kg. Jisim ${y} ${b} kg. Jisim ${z} lebih daripada ${x} dan kurang daripada ${y}. Berapa kilogram jisim ${z}?`, f: '{0} kg', a: a + 1, w: `${a}, ${a + 1}, ${b}`, t: 'Cari nombor di antara dua jisim itu.' }; },
  () => { const a = R(2, 4) * 10, b = R(1, 3) * 10; return { q: `${ambil(NM)} ada reben 1 m. Dia guna ${a} cm untuk hadiah dan ${b} cm untuk bunga. Berapa sentimeter lagi yang tinggal?`, f: '{0} cm', a: 100 - a - b, w: ['1 m = 100 cm', `100 − ${a} − ${b} = ${100 - a - b}`], t: 'Tukar 1 m kepada cm.' }; },
  () => { const v = ambil([200, 250, 500]), k = R(2, 1000 / v), s = 1000 - v * k; if (!s) return { q: '4 cawan air dituang ke dalam jag kosong. Setiap cawan 200 mℓ. Berapa mililiter lagi untuk cukup 1 ℓ?', f: '{0} mℓ', a: 200, w: ['200 + 200 + 200 + 200 = 800', '1 000 − 800 = 200'], t: '1 ℓ = 1 000 mℓ.' }; return { q: `${k} cawan air dituang ke dalam jag kosong. Setiap cawan ${v} mℓ. Berapa mililiter lagi untuk cukup 1 ℓ?`, f: '{0} mℓ', a: s, w: [`${Array(k).fill(v).join(' + ')} = ${v * k}`, `1 000 − ${v * k} = ${s}`], t: '1 ℓ = 1 000 mℓ.' }; }
] }
  ];
});
