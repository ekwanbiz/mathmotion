'use strict';
/* Tahun 3 · Bab 7: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar.
   Bilangan bucu, tepi dan permukaan dikira daripada data bentuk dalam bab.js (BTK), bukan ditaip. */
latihan(({ R, ambil, px, kocok }) => {
  const nama = () => ambil(['Aina', 'Wei Ling', 'Kumar', 'Adam', 'Mei', 'Devi', 'Hakim', 'Siti', 'Jason', 'Anjali']);
  const B = (...x) => `<div class="baris" style="gap:14px;flex-wrap:nowrap">${x.join('')}</div>`, tgh = g => `<span style="display:grid;justify-items:center">${g}</span>`, besar = t => t[0].toUpperCase() + t.slice(1);
  /* ---------- bentuk tiga dimensi ---------- */
  const NP = { kubus: 'prisma segi empat sama', kuboid: 'prisma segi empat tepat', prisma3: 'prisma segi tiga', baring3: 'prisma segi tiga' }, NT = { kubus: 'segi empat sama', kuboid: 'segi empat tepat', prisma3: 'segi tiga', baring3: 'segi tiga' };
  const PR = Object.keys(NP), BP = ['sfera', 'kon', 'silinder', 'piramid'], bil = n => ({ bucu: BTK[n].V.length, tepi: tepi3(BTK[n]).length, permukaan: BTK[n].F.length });
  const g3 = (n, s = 290) => lukis3(n, { s, telus: true }), P3 = ['prisma segi empat sama', 'prisma segi empat tepat', 'prisma segi tiga'];
  // Tiga prisma berlainan jenis
  const tiga = () => ['kubus', 'kuboid', ambil(['prisma3', 'baring3'])];
  /* ---------- bentuk dua dimensi: titik bucu, bilangan paksi ---------- */
  const D2 = {
    'segi empat tepat': [[[-90, -50], [90, -50], [90, 50], [-90, 50]], 2, '#5AB4F0', 0],
    'segi empat sama': [[[-70, -70], [70, -70], [70, 70], [-70, 70]], 4, '#FF9F45', 0],
    'segi tiga sama kaki': [[[0, -85], [55, 80], [-55, 80]], 1, '#8FD14F', Math.PI / 2],
    'anak panah': [[[0, -90], [70, -10], [30, -10], [30, 85], [-30, 85], [-30, -10], [-70, -10]], 1, '#F2606E', Math.PI / 2],
    'tambah': [[[-28, -84], [28, -84], [28, -28], [84, -28], [84, 28], [28, 28], [28, 84], [-28, 84], [-28, 28], [-84, 28], [-84, -28], [-28, -28]], 4, '#B78BEA', 0],
    'segi empat selari': [[[-90, 50], [-40, -50], [90, -50], [40, 50]], 0, '#FFC857', null],
    'huruf L': [[[-60, -85], [-10, -85], [-10, 35], [65, 35], [65, 85], [-60, 85]], 0, '#8FA8F0', null],
    'segi tiga tidak sama': [[[-85, 70], [-40, -75], [85, 70]], 0, '#4FB88A', null]
  };
  const lukis = (A, w, s = 200, isi = '') => `<svg class="rj" width="${s}" height="${s}" viewBox="-108 -108 216 216" role="img" aria-label="bentuk"><path d="${garisP(A)}" fill="${w}" stroke="#23304A" stroke-width="5" stroke-linejoin="round"/>${isi}</svg>`;
  const d2 = (n, s, isi) => lukis(D2[n][0], D2[n][2], s, isi), garisB = t => paksi(t, 100).replace(' class="muncul"', '');
  // Heksagon dan pentagon tidak sekata
  const TS = [[[-90, -30], [-20, -70], [70, -60], [90, 10], [20, 70], [-60, 55]], [[-80, 60], [-60, -40], [10, -85], [85, -20], [40, 70]], [[-90, -40], [90, -40], [90, 40], [0, 85], [-90, 40]], [[-85, 0], [-50, -45], [50, -45], [85, 0], [50, 45], [-50, 45]], [[-40, -80], [40, -80], [85, -20], [70, 60], [10, 85], [-60, 60], [-90, -10]]];
  const tsek = s => ambil(TS, 2).map(A => lukis(A, '#FFD9A8', s)), WR = ['#FF9F45', '#5AB4F0', '#8FD14F', '#B78BEA', '#F2606E'];
  const barisan = (L, s = 74) => `<div style="display:flex;gap:8px;align-items:center">${L.map(n => n ? pol(n, s) : `<b style="width:${s}px;height:${s}px;border:4px dashed #23304A;border-radius:14px;display:grid;place-items:center;font-size:36px;background:#FFE27A">?</b>`).join('')}</div>`;
  // Petak simetri: kiri = senarai [lajur, baris]; kanan = petak yang sudah diwarnakan. 3 lajur setiap sebelah paksi tegak
  const petakS = (K, N) => { const z = 48, ada = (L, a, b) => L.some(([x, y]) => x === a && y === b); return `<svg class="rj" width="330" height="270" viewBox="-18 -20 330 270" role="img" aria-label="Petak dengan paksi simetri">${Array.from({ length: 30 }, (_, i) => { const x = i % 6, y = Math.floor(i / 6), w = x < 3 ? ada(K, x, y) : ada(N, 5 - x, y); return `<rect x="${x * z}" y="${y * z}" width="${z}" height="${z}" fill="${w ? '#5AB4F0' : '#fff'}" stroke="#8895AE" stroke-width="3"/>`; }).join('')}<path d="M${3 * z} -16V${5 * z + 8}" stroke="#D62839" stroke-width="7" stroke-dasharray="14 9"/></svg>`; };
  const petakRawak = n => ambil(Array.from({ length: 15 }, (_, i) => [i % 3, Math.floor(i / 3)]), n);

  return [
/* 1. Prisma dan Bukan Prisma */
{ m: [
  () => { const n = ambil(PR); return { q: 'Apakah nama bentuk ini?', g: b3(n, 300), tetap: P3, a: NP[n], t: 'Nama prisma ikut bentuk tapaknya.' }; },
  () => { const n = ambil(PR), u = ambil(['bucu', 'tepi', 'permukaan']), a = bil(n)[u]; return { q: `Berapakah bilangan ${u} bentuk ini?`, g: g3(n), a, t: 'Garis putus-putus ialah tepi di belakang.' }; },
  () => { const u = R(0, 1), n = ambil(u ? PR : BP); return { q: 'Bentuk ini prisma atau bukan prisma?', g: b3(n, 300), tetap: ['prisma', 'bukan prisma'], a: u ? 'prisma' : 'bukan prisma', t: 'Prisma: semua permukaan rata, 2 tapak yang sama.' }; },
  () => { const n = ambil(PR); return { q: 'Apakah bentuk tapak prisma ini?', g: g3(n), tetap: ['segi empat sama', 'segi empat tepat', 'segi tiga'], a: NT[n], t: 'Tapak ialah dua permukaan bertentangan yang sama.' }; }
], s: [
  () => ({ q: 'Padankan bentuk dengan nama.', pasang: tiga().map(n => [tgh(b3(n, 104)), NP[n]]) }),
  () => ({ q: 'Pilih semua prisma.', betul: ambil(tiga(), 2).map(n => b3(n, 150)), silap: ambil(BP, 3).map(n => b3(n, 150)), t: 'Cari dua tapak yang sama dan permukaan rata.' }),
  () => { const n = ambil(['silinder', 'kon', 'sfera', 'piramid']), L = ['ada permukaan melengkung', 'tiada dua tapak yang sama', 'ada terlalu banyak bucu']; return n === 'piramid' ? { q: 'Mengapa piramid ini bukan prisma?', g: b3(n, 290), a: L[1], p: [L[0], L[2]], w: 'Tapaknya satu sahaja. Permukaan lain segi tiga.' } : { q: `Mengapa ${n} bukan prisma?`, g: b3(n, 290), a: L[0], p: ['ada dua tapak segi tiga', L[2]], w: 'Prisma hanya ada permukaan rata' }; },
  () => { const n = ambil(['kubus', 'kuboid', 'prisma3']), b = bil(n); return { q: `Lengkapkan ciri ${NP[n]}.`, g: g3(n), f: 'bucu {0} &nbsp; tepi {1}', a: [b.bucu, b.tepi], w: `${b.permukaan} permukaan, ${b.bucu} bucu, ${b.tepi} tepi` }; }
], k: [
  () => { const [n, a, p] = ambil([['6 bucu, 9 tepi dan 5 permukaan rata', 'prisma segi tiga', ['kubus', 'piramid', 'silinder']], ['8 bucu, 12 tepi dan 6 permukaan yang sama besar', 'kubus', ['kuboid', 'prisma segi tiga', 'piramid']], ['5 bucu, 8 tepi dan 5 permukaan rata', 'piramid', ['kubus', 'prisma segi tiga', 'kon']]]); return { q: `Saya ada ${n}. Siapakah saya?`, a, p, w: a === 'piramid' ? 'Piramid: 1 tapak dan 4 permukaan segi tiga' : a === 'kubus' ? 'Semua permukaan kubus segi empat sama' : '2 tapak segi tiga dan 3 permukaan segi empat', t: 'Bayangkan dan kira setiap ciri.' }; },
  () => { const [a, b] = ambil([['kubus', 'prisma3'], ['kuboid', 'prisma3'], ['kubus', 'piramid'], ['prisma3', 'piramid']]), u = ambil(['tepi', 'bucu']), x = bil(a)[u], y = bil(b)[u]; return { q: `Berapakah beza bilangan ${u} dua bentuk ini?`, g: B(g3(a, 225), g3(b, 225)), a: x - y, w: [`${x} ${u} dan ${y} ${u}`, `${x} − ${y} = ${x - y}`], t: `Kira ${u} setiap bentuk.` }; },
  () => ({ q: 'Prisma segi tiga dan piramid dibandingkan. Pilih semua ayat yang benar.', g: B(g3('baring3', 215), g3('piramid', 215)), betul: ['Kedua-duanya ada 5 permukaan', 'Prisma ada 2 tapak yang sama'], silap: ['Bilangan bucu sama', ambil(['Piramid ada 2 tapak yang sama', 'Piramid ada permukaan melengkung'])], t: 'Kira permukaan dan bucu.' })
] },
/* 2. Poligon Sekata */
{ m: [
  () => { const n = R(5, 8); return { q: 'Apakah nama poligon sekata ini?', g: pol(n, 280), tetap: [5, 6, 7, 8].map(x => POL[x]), a: POL[n], t: 'Kira sisi lurus.' }; },
  () => { const n = R(5, 8), u = ambil(['sisi', 'bucu']); return { q: `Berapakah bilangan ${u} poligon ini?`, g: pol(n, 280, ambil(WR)), a: n, w: `${besar(POL[n])}: ${n} sisi, ${n} bucu`, t: 'Tanda titik mula sebelum mengira.' }; },
  () => ({ q: 'Padankan poligon dengan nama.', pasang: ambil([5, 6, 7, 8], 3).map(n => [tgh(pol(n, 96)), POL[n]]) }),
  () => { const n = R(5, 8), L = px(n, kocok([5, 6, 7, 8]), 3); return { q: `Pilih ${POL[n]}.`, a: pol(n, 150, '#5AB4F0'), p: L.map(x => pol(x, 150, '#5AB4F0')), t: `${besar(POL[n])} ada ${n} sisi.` }; }
], s: [
  () => ({ q: 'Pilih semua poligon sekata.', betul: ambil([5, 6, 7, 8], 2).map(n => pol(n, 150, '#FFD9A8')), silap: tsek(150), t: 'Semua sisi mesti sama panjang.' }),
  () => { const [a, b] = ambil([5, 6, 7, 8], 2); return { q: 'Berapakah jumlah sisi dua poligon ini?', g: B(pol(a, 215), pol(b, 215)), a: a + b, w: [`${POL[a]} ${a} sisi, ${POL[b]} ${b} sisi`, `${a} + ${b} = ${a + b}`] }; },
  () => { const [a, b] = ambil([5, 6, 7, 8], 2), L = [a, b, a, b, a, b].slice(0, R(4, 5)), j = L.length % 2 ? b : a; return { q: 'Corak ini berulang. Apakah bentuk seterusnya?', g: barisan([...L, 0], L.length > 4 ? 72 : 82), tetap: [5, 6, 7, 8].map(x => POL[x]), a: POL[j], w: `Corak: ${POL[a]}, ${POL[b]}`, t: 'Sebut nama bentuk satu demi satu.' }; },
  () => { const n = R(5, 8), c = R(2, 9); return { q: `Setiap sisi ${POL[n]} sekata ini ${c} cm. Berapakah jumlah panjang semua sisi?`, g: pol(n, 260), f: '{0} cm', a: n * c, w: `${n} sisi. ${n} × ${c} = ${n * c}`, t: 'Semua sisi sama panjang.' }; }
], k: [
  () => { const p = ambil([5, 6, 7, 8], 3), n = R(8, 11), a = p[(n - 1) % 3]; return { q: `Corak ini berulang. Apakah bentuk ke-${n}?`, g: barisan([...p, ...p, 0].slice(0, 6), 70), tetap: [5, 6, 7, 8].map(x => POL[x]), a: POL[a], w: [`Setiap kumpulan: ${p.map(x => POL[x]).join(', ')}`, `${n} ÷ 3 = ${Math.floor(n / 3)} baki ${n % 3}`], t: 'Corak berulang setiap 3 bentuk.' }; },
  () => { const [a, b] = ambil([5, 6, 7, 8], 2), x = R(2, 3), y = R(2, 3); return { q: `${nama()} menggunting ${x} ${POL[a]} dan ${y} ${POL[b]} untuk membuat corak. Berapakah jumlah bucu semua bentuk?`, a: x * a + y * b, w: [`${x} × ${a} = ${x * a}, ${y} × ${b} = ${y * b}`, `${x * a} + ${y * b} = ${x * a + y * b}`], t: 'Ingat bilangan bucu setiap poligon.' }; },
  () => { const n = R(5, 7), m = 8 - n; const k = R(1, m); return { q: `Saya poligon sekata. Bilangan sisi saya ${k} lebih daripada ${POL[n]}. Siapakah saya?`, a: POL[n + k], p: px(POL[n + k], [5, 6, 7, 8].map(x => POL[x])), w: [`${besar(POL[n])} ada ${n} sisi`, `${n} + ${k} = ${n + k} sisi: ${POL[n + k]}`] }; }
] },
/* 3. Paksi Simetri */
{ m: [
  () => { const u = R(0, 1); let g; if (u) { const n = ambil(['segi empat tepat', 'segi empat sama', 'segi tiga sama kaki', 'anak panah']); g = d2(n, 290, garisB(D2[n][3])); } else { const n = ambil(['segi empat tepat', 'segi empat selari', 'anak panah']), t = { 'segi empat tepat': Math.atan2(50, 90), 'segi empat selari': Math.PI / 2, 'anak panah': 0 }[n]; g = d2(n, 290, garisB(t)); } return { q: 'Adakah garis biru ini paksi simetri?', g, tetap: ['Ya', 'Tidak'], a: u ? 'Ya' : 'Tidak', t: 'Bayangkan bentuk dilipat pada garis biru.' }; },
  () => { const n = R(5, 8); return { q: `Berapakah bilangan paksi simetri ${POL[n]} sekata ini?`, g: pol(n, 280), a: n, w: `${n} sisi, ${n} paksi simetri`, t: 'Sama dengan bilangan sisi.' }; },
  () => { const n = ambil(['segi empat tepat', 'segi tiga sama kaki', 'anak panah']), A = D2[n][0], t = D2[n][3], T = [.35, .8, 1.9, 2.4].map(x => t + x).filter(x => !simetri(A, x)); return { q: 'Gambar mana menunjukkan paksi simetri yang betul?', a: d2(n, 170, garisB(t)), p: ambil(T, 2).map(x => d2(n, 170, garisB(x))), t: 'Dua bahagian mesti bertindih tepat.' }; }
], s: [
  () => { const n = ambil(['segi empat tepat', 'segi empat sama', 'segi tiga sama kaki', 'anak panah', 'tambah']), a = D2[n][1]; return { q: 'Berapakah bilangan paksi simetri bentuk ini?', g: d2(n, 290), a, w: a === 4 ? 'Tegak, mendatar dan dua serong' : a === 2 ? 'Tegak dan mendatar sahaja' : 'Tegak sahaja', t: 'Cuba lipat tegak, mendatar dan serong.' }; },
  () => ({ q: 'Pilih semua bentuk yang ada paksi simetri.', betul: ambil(['segi empat tepat', 'segi tiga sama kaki', 'anak panah', 'tambah'], 2).map(n => d2(n, 150)), silap: ambil(['segi empat selari', 'huruf L', 'segi tiga tidak sama'], 2).map(n => d2(n, 150)), t: 'Bolehkah bentuk itu dilipat supaya bertindih tepat?' }),
  () => ({ q: 'Padankan bentuk dengan bilangan paksi simetri.', pasang: ambil([['segi empat tepat', 2], ['segi empat sama', 4], [ambil(['segi tiga sama kaki', 'anak panah']), 1], [0, 6]], 3).map(([n, a]) => [tgh(n ? d2(n, 96) : pol(6, 96)), `${a} paksi`]) }),
  () => { const n = R(4, 7), K = petakRawak(n); return { q: 'Garis merah ialah paksi simetri. Berapa petak perlu diwarnakan di sebelah kanan?', g: petakS(K, []), a: n, w: `Sebelah kiri ada ${n} petak berwarna`, t: 'Kedua-dua belah mesti sama.' }; }
], k: [
  () => { const n = R(5, 8), s = R(2, n - 2), K = petakRawak(n); return { q: 'Garis merah ialah paksi simetri. Berapa petak lagi perlu diwarnakan di sebelah kanan?', g: petakS(K, K.slice(0, s)), a: n - s, w: [`Kiri ${n} petak, kanan ${s} petak`, `${n} − ${s} = ${n - s}`], t: 'Banding kiri dengan kanan.' }; },
  () => { const s = nama(); return { q: `${s} berkata garis biru ini paksi simetri segi empat tepat. Apakah kesilapannya?`, g: d2('segi empat tepat', 290, garisB(Math.atan2(50, 90))), a: 'Apabila dilipat, bahagian tidak bertindih tepat', p: ['Garis itu tidak lurus', 'Dua bahagian itu tidak sama besar'], w: 'Paksi yang betul: tegak dan mendatar', t: 'Bayangkan bucu selepas dilipat.' }; },
  () => { const [a, b] = ambil([5, 6, 7, 8], 2), c = ambil(['segi empat sama', 'segi empat tepat']), j = a + D2[c][1]; return { q: 'Berapakah jumlah paksi simetri dua bentuk ini?', g: B(pol(a, 215), d2(c, 215)), a: j, w: [`${besar(POL[a])} sekata ${a} paksi, ${c} ${D2[c][1]} paksi`, `${a} + ${D2[c][1]} = ${j}`] }; }
] },
/* 4. Selesaikan Masalah */
{ m: [
  () => { const [q, n] = ambil([['Kotak hadiah ini berbentuk kubus.', 'kubus'], ['Kotak susu ini berbentuk kuboid.', 'kuboid'], ['Khemah ini berbentuk prisma segi tiga.', 'baring3']]), a = bil(n).permukaan; return { q: `${q} Berapakah bilangan permukaannya?`, g: g3(n), a, t: 'Kira juga permukaan di belakang dan di bawah.' }; },
  () => { const n = R(5, 8); return { q: `Taman berbentuk ${POL[n]} sekata. Satu lampu dipasang pada setiap bucu. Berapa lampu diperlukan?`, g: pol(n, 270), a: n, w: `${besar(POL[n])} ada ${n} bucu` }; },
  () => { const [q, a, p] = ambil([['Tin minuman', 'silinder', ['kubus', 'kon', 'sfera']], ['Dadu', 'kubus', ['silinder', 'kon', 'piramid']], ['Bola', 'sfera', ['silinder', 'kubus', 'kon']], ['Kotak kasut', 'kuboid', ['kon', 'sfera', 'silinder']], ['Kon aiskrim', 'kon', ['sfera', 'kubus', 'kuboid']]]); return { q: `${q} berbentuk apa?`, a: b3(a, 150), p: ambil(p, 2).map(x => b3(x, 150)), w: `${q}: ${a}` }; }
], s: [
  () => { const n = ambil(['kubus', 'kuboid', 'prisma3']), k = R(2, 4), e = bil(n).tepi; return { q: `Satu lidi untuk satu tepi. Berapa lidi untuk membuat ${k} rangka seperti ini?`, g: g3(n), a: k * e, w: [`Satu rangka: ${e} tepi`, `${k} × ${e} = ${k * e}`], t: 'Kira tepi satu rangka dahulu.' }; },
  () => { const n = ambil(['kubus', 'prisma3', 'piramid']), b = bil(n), j = R(20, 40); return { q: `Satu biji tanah liat dipasang pada setiap bucu. Ada ${j} biji. Berapa biji tinggal selepas membuat satu rangka?`, g: g3(n), a: j - b.bucu, w: [`Bentuk ini ada ${b.bucu} bucu`, `${j} − ${b.bucu} = ${j - b.bucu}`] }; },
  () => { const [n, k] = ambil([[5, 2], [5, 3], [6, 2], [5, 1], [6, 1], [7, 1]]); return { q: `Bentuk saya ada ${k} bucu lebih daripada ${POL[n]}. Pilih bentuk saya.`, a: pol(n + k, 140, '#8FD14F'), p: px(n + k, [5, 6, 7, 8]).map(x => pol(x, 140, '#8FD14F')), w: `${n} + ${k} = ${n + k} bucu: ${POL[n + k]}` }; },
  () => ({ q: 'Pilih semua bentuk yang ada lebih daripada 1 paksi simetri.', betul: [d2(ambil(['segi empat tepat', 'segi empat sama']), 145), ambil([pol(6, 145), pol(5, 145), d2('tambah', 145)])], silap: [d2(ambil(['segi tiga sama kaki', 'anak panah']), 145), d2(ambil(['segi empat selari', 'huruf L']), 145)], t: 'Lukis paksi satu demi satu.' })
], k: [
  () => { const [a, b] = ambil([['kubus', 'prisma3'], ['kuboid', 'prisma3'], ['kubus', 'piramid']]), x = bil(a).permukaan, y = bil(b).permukaan, p = R(2, 3), q = R(2, 4); return { q: `Setiap permukaan dicat satu warna. Ada ${p} bentuk kiri dan ${q} bentuk kanan. Berapa permukaan perlu dicat?`, g: B(g3(a, 225), g3(b, 225)), a: p * x + q * y, w: [`${p} × ${x} = ${p * x}, ${q} × ${y} = ${q * y}`, `${p * x} + ${q * y} = ${p * x + q * y}`], t: 'Kira permukaan setiap bentuk dahulu.' }; },
  () => { const e = ambil([[12, 'kubus', 8], [9, 'prisma segi tiga', 6], [8, 'piramid', 5]]), k = R(2, 4), b = R(1, e[0] - 1); return { q: `Ada ${k * e[0] + b} lidi. Berapa rangka ${e[1]} yang lengkap boleh dibuat?`, g: g3({ kubus: 'kubus', 'prisma segi tiga': 'prisma3', piramid: 'piramid' }[e[1]], 280), a: k, w: [`Satu ${e[1]} perlu ${e[0]} lidi`, `${k * e[0] + b} ÷ ${e[0]} = ${k} baki ${b}`], t: 'Satu tepi, satu lidi. Lidi baki tidak cukup.' }; },
  () => { const L = kocok([['A', pol(6, 112), 6, 1], ['B', d2('segi empat tepat', 112), 2, 0], ['C', pol(5, 112), 5, 1], ['D', d2('segi tiga sama kaki', 112), 1, 0]]).map((x, i) => ['ABCD'[i], ...x.slice(1)]), u = R(0, 1), a = L.find(x => x[2] === (u ? 6 : 5))[0]; return { q: `Kad saya poligon sekata. Bilangan paksi simetrinya nombor ${u ? 'genap' : 'ganjil'}. Kad mana?`, g: `<div style="display:grid;grid-template-columns:auto auto;gap:6px 40px;font-weight:900;font-size:28px;text-align:center">${L.map(x => `<div>${x[1]}${x[0]}</div>`).join('')}</div>`, tetap: ['A', 'B', 'C', 'D'], a, w: [`Poligon sekata: heksagon 6 paksi, pentagon 5 paksi`, `${u ? '6 ialah nombor genap' : '5 ialah nombor ganjil'}`], t: 'Buang kad yang bukan sekata dahulu.' }; }
] }
  ];
});
