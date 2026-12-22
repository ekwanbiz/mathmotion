'use strict';
/* Tahun 3 · Bab 8: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Kedudukan rawak setiap kali.
   Petak disimpan sebagai [lajur, baris] bermula 0. kd(i, j) memberi "D4". */
latihan(({ R, ambil, px, kocok }) => {
  const nama = () => ambil(['Aina', 'Wei Ling', 'Kumar', 'Adam', 'Mei', 'Devi', 'Hakim', 'Siti', 'Jason', 'Anjali']);
  const L = 5, T = 4, kd = (i, j) => HRF[i] + (j + 1), dlm = (i, j) => i >= 0 && i < L && j >= 0 && j < T;
  const OB = { bas: I.bas, kek: I.kek, belon: I.belon, gajah: I.gajah, harimau: I.harimau, gasing: I.gasing, hadiah: I.hadiah, biskut: I.biskut, cawan: I.cawan, itik: I.itik };
  const TP = { 'taman bunga': I.taman, muzium: I.muzium, 'taman burung': I.burung, 'taman tema': I.tema, 'pusat sains': I.sains, 'roda gergasi': I.roda, 'rumah hantu': I.hantu, 'pondok': I.pondok };
  const BK = ['#F0902A', '#3C9FE0', '#3FA84A', '#8E5BD0', '#F26F9A'], semuaP = Array.from({ length: L * T }, (_, n) => [n % L, Math.floor(n / L)]);
  // O: [[nama, lajur, baris]]. t: petak yang diserlahkan
  const g = (O, ...t) => grid(Object.fromEntries(O.map(([n, i, j]) => [kd(i, j), [OB[n] || TP[n]]])), { l: L, b: T, w: 84, h: 66, bk: BK[O.length % 5], latar: t.map(p => `<rect x="${54 + p[0] * 84}" y="${10 + (T - 1 - p[1]) * 66}" width="84" height="66" fill="#FFE27A"/>`).join('') });
  const rawak = (n, S = OB) => { const N = ambil(Object.keys(S), n), Q = ambil(semuaP, n); return N.map((x, k) => [x, ...Q[k]]); };
  const besar = t => t[0].toUpperCase() + t.slice(1);
  // Pengganggu kedudukan: lajur jiran, baris jiran, huruf dan nombor tertukar
  const pk = (i, j, n = 3) => px(kd(i, j), [[j, i], [i + 1, j], [i, j + 1], [i - 1, j], [i, j - 1], [i + 1, j + 1], [i - 1, j - 1]].filter(x => dlm(...x)).map(x => kd(...x)), n);
  const ar = (x, y, k = 0) => { const N = k ? ['timur', 'barat', 'utara', 'selatan'] : ['kanan', 'kiri', 'atas', 'bawah']; return [x && `${Math.abs(x)} petak ke ${x > 0 ? N[0] : N[1]}`, y && `${Math.abs(y)} petak ke ${y > 0 ? N[2] : N[3]}`].filter(Boolean).join(' dan '); };
  // Dua objek dengan beza lajur dan baris yang sah
  const pasangan = (n = 5) => { let O; do O = rawak(n); while (O[0][1] === O[1][1] || O[0][2] === O[1][2]); return O; };
  // Ladang: pondok ialah titik rujukan di luar petak, di penjuru kiri bawah
  const ladang = (n, i, j) => { const w = 78, h = 62, x0 = 84, X = a => x0 + (a - .5) * w, Y = b => 8 + (4.5 - b) * h; return `<svg class="gb" width="486" height="326" viewBox="0 0 486 326" role="img" aria-label="Ladang dan pondok">${Array.from({ length: 20 }, (_, q) => `<rect x="${x0 + q % 5 * w}" y="${8 + Math.floor(q / 5) * h}" width="${w}" height="${h}" fill="${(q + Math.floor(q / 5)) % 2 ? '#BFE39A' : '#CFEBB0'}" stroke="#7A9A4A" stroke-width="3"/>`).join('')}<svg x="8" y="258" width="64" height="64" viewBox="0 0 48 48">${I.pondok}</svg>${teks(136, 300, 'pondok', 26)}<svg x="${X(i) - 26}" y="${Y(j) - 26}" width="52" height="52" viewBox="0 0 48 48">${OB[n]}</svg></svg>`; };
  // Mata angin; d = arah yang ditanya (0 utara, 1 timur, 2 selatan, 3 barat)
  const angin = d => { const N = ['utara', 'timur', 'selatan', 'barat'], P4 = [[150, 34], [252, 160], [150, 288], [48, 160]]; return `<svg class="gb" width="300" height="312" viewBox="0 0 300 312" role="img" aria-label="Mata angin">${[0, 1, 2, 3].map(k => `<path transform="translate(150 156) rotate(${k * 90})" d="M0-96 26-58H9V-14H-9V-58H-26z" fill="${k === d ? '#D62839' : '#A9C4F0'}"/>`).join('')}<circle cx="150" cy="156" r="12" fill="${DK}"/>${N.map((n, k) => k === d ? teks(...P4[k], '?', 40, '#D62839') : k === 0 ? teks(...P4[k], n, 28) : '').join('')}</svg>`; };

  return [
/* 1. Kenal Kedudukan */
{ m: [
  () => { const O = rawak(5), x = O[0]; return { q: `Apakah objek di ${kd(x[1], x[2])}?`, g: g(O), a: x[0], p: O.slice(1, 4).map(o => o[0]), t: 'Lihat lajur dahulu, kemudian baris.' }; },
  () => { const [a, b] = ambil([['kanan', 'timur'], ['atas', 'utara'], ['kiri', 'barat'], ['bawah', 'selatan']]); return { q: `Pada peta, ke ${a} sama dengan ke`, tetap: ['utara', 'selatan', 'timur', 'barat'], a: b, t: 'Utara di atas, timur di kanan.' }; },
  () => { const d = R(1, 3), N = ['utara', 'timur', 'selatan', 'barat']; return { q: 'Utara di atas. Apakah arah anak panah merah?', g: angin(d), tetap: ['timur', 'selatan', 'barat'], a: N[d], t: 'Timur di sebelah kanan.' }; },
  () => { const n = ambil(Object.keys(OB)), i = R(1, 5), j = R(1, 4); return { q: `Mula dari pondok. Berapa petak untuk sampai ke ${n}?`, g: ladang(n, i, j), f: '{0} ke kanan, {1} ke atas', a: [i, j], t: 'Kira petak ke kanan dahulu.' }; },
  () => { const u = R(0, 1); return { q: `${u ? 'Huruf A hingga E' : 'Nombor 1 hingga 4'} terletak pada`, g: g(rawak(3)), tetap: ['paksi mengufuk', 'paksi mencancang'], a: u ? 'paksi mengufuk' : 'paksi mencancang', t: 'Mengufuk: melintang. Mencancang: menegak.' }; }
], s: [
  () => { const c = R(0, 4), J = ambil([0, 1, 2, 3], 2), lain = ambil(semuaP.filter(p => p[0] !== c), 3), N = ambil(Object.keys(OB), 5), O = [...J.map((j, k) => [N[k], c, j]), ...lain.map((p, k) => [N[k + 2], ...p])]; return { q: `Pilih semua objek di lajur ${HRF[c]}.`, g: g(O), betul: N.slice(0, 2), silap: N.slice(2), t: `Cari ${HRF[c]} di bawah, kemudian lihat ke atas.` }; },
  () => { let O; do O = pasangan(); while (O[1][1] < O[0][1] || O[1][2] < O[0][2]); const [a, b] = O, x = b[1] - a[1], y = b[2] - a[2]; return { q: `Dari ${a[0]}, di manakah ${b[0]}?`, g: g(O), f: '{0} petak ke kanan, {1} petak ke atas', a: [x, y], w: `${besar(a[0])} di ${kd(a[1], a[2])}, ${b[0]} di ${kd(b[1], b[2])}`, t: `Letak jari pada ${a[0]} dan kira petak.` }; },
  () => { const O = pasangan(), [a, b] = O, x = b[1] - a[1], y = b[2] - a[2]; return { q: `Mula dari ${a[0]}. Gerak ${ar(x, y, 1)}. Jumpa apa?`, g: g(O), a: b[0], p: O.slice(2, 5).map(o => o[0]), w: `${kd(a[1], a[2])} ke ${kd(b[1], b[2])}`, t: 'Timur kanan, barat kiri, utara atas, selatan bawah.' }; }
], k: [
  () => { const O = pasangan(), [a, b] = O, x = b[1] - a[1], y = b[2] - a[2]; return { q: `Pilih jalan yang betul dari ${a[0]} ke ${b[0]}.`, g: g(O), a: ar(x, y, 1), p: [ar(-x, y, 1), ar(x, -y, 1), ar(-x, -y, 1)], w: `${kd(a[1], a[2])} ke ${kd(b[1], b[2])}: ${ar(x, y)}`, t: 'Tentukan arah dahulu, kemudian kira petak.' }; },
  () => { let O, a, b, u, v, d; do { O = pasangan(); [a, b] = O; u = b[1] - a[1]; v = b[2] - a[2]; d = R(1, 2); } while (u <= 0 || v <= 0 || !dlm(b[1] + d, b[2])); return { q: `Mula dari ${a[0]}. Gerak ${u + d} petak ke timur, ${v} petak ke utara, ${d} petak ke barat. Jumpa apa?`, g: g(O), a: b[0], p: O.slice(2, 5).map(o => o[0]), w: [`${kd(a[1], a[2])} ke ${kd(b[1] + d, a[2])} ke ${kd(b[1] + d, b[2])}`, `Akhirnya ${kd(b[1], b[2])}: ${b[0]}`], t: 'Ikut satu arahan demi satu.' }; }
] },
/* 2. Tentukan Kedudukan */
{ m: [
  () => { const O = rawak(5), [n, i, j] = O[0]; return { q: `Apakah kedudukan ${n}?`, g: g(O), a: kd(i, j), p: pk(i, j), t: 'Huruf dahulu, kemudian nombor.' }; },
  () => { const O = rawak(4), P3 = O.slice(0, 3); return { q: 'Padankan objek dengan kedudukannya.', g: g(O), pasang: P3.map(([n, i, j]) => [n, kd(i, j)]) }; },
  () => { const i = R(0, 4), j = R(0, 3); return { q: `Lajur ${HRF[i]}, baris ${j + 1} ditulis sebagai`, a: kd(i, j), p: [`${j + 1}${HRF[i]}`, kd((i + 1) % L, j), kd(i, (j + 1) % T)], t: 'Huruf dahulu, kemudian nombor.' }; },
  () => { const O = rawak(4), [n, i, j] = O[0]; return { q: `${besar(n)} berada di lajur ${HRF[i]}. Baris berapa?`, g: g(O), f: 'baris {0}', a: j + 1, t: 'Baca nombor di tepi.' }; }
], s: [
  () => { const O = rawak(5), S = O.slice(0, 3).map(o => kd(o[1], o[2])), K = ambil(semuaP.filter(([i, j]) => !O.some(o => o[1] === i && o[2] === j)), 3).map(p => kd(...p)); return { q: 'Pilih semua kedudukan yang ada objek.', g: g(O), betul: S, silap: K, t: 'Semak setiap petak: lajur, kemudian baris.' }; },
  () => { let O, x, y, a; do { O = rawak(4); a = O[0]; x = R(-2, 2); y = R(-2, 2); } while (!x || !y || !dlm(a[1] + x, a[2] + y)); const i = a[1] + x, j = a[2] + y; return { q: `Letak bola ${ar(x, y)} dari ${a[0]}. Apakah kedudukan bola?`, g: g(O), a: kd(i, j), p: pk(i, j), w: `${besar(a[0])} di ${kd(a[1], a[2])}. ${besar(ar(x, y))}: ${kd(i, j)}`, t: `Mula dari ${a[0]}.` }; },
  () => { const c = R(0, 3), J = ambil([0, 1, 2, 3, 4], 2), lain = ambil(semuaP.filter(p => p[1] !== c), 3), N = ambil(Object.keys(OB), 5), O = [...J.map((i, k) => [N[k], i, c]), ...lain.map((p, k) => [N[k + 2], ...p])]; return { q: `Objek mana sama baris dengan ${N[0]}?`, g: g(O), a: `${N[1]} di ${kd(J[1], c)}`, p: lain.map((p, k) => `${N[k + 2]} di ${kd(...p)}`), w: `${besar(N[0])} dan ${N[1]} di baris ${c + 1}`, t: 'Baris: lihat ke tepi, bukan ke atas.' }; },
  () => { const a = R(0, 4), P = Array.from({ length: 4 }, (_, j) => kd(a, j)); return { q: `Semut mula di ${P[0]} dan naik satu petak setiap kali. Susun kedudukannya.`, susun: P, t: 'Lajur kekal. Baris bertambah 1.' }; }
], k: [
  () => { let O; do O = rawak(5); while (O[0][1] === O[0][2] || O[0][1] > 3); const [n, i, j] = O[0], s = kd(j, i); return { q: `${nama()} berkata ${n} di ${s}. Dia tertukar lajur dan baris. Apakah kedudukan yang betul?`, g: g(O), a: kd(i, j), p: px(kd(i, j), [`${j + 1}${HRF[i]}`, ...pk(i, j, 5).filter(x => x !== s)], 3), w: `Lajur ${HRF[i]}, baris ${j + 1}: ${kd(i, j)}`, t: 'Lajur ialah huruf di bawah.' }; },
  () => { const [a, c] = ambil([0, 1, 2, 3, 4], 2).sort(), [b, d] = ambil([0, 1, 2, 3], 2).sort(), N = ambil(Object.keys(OB), 3), O = [[N[0], a, b], [N[1], c, b], [N[2], a, d]]; return { q: 'Tiga objek berada di penjuru sebuah segi empat tepat. Apakah kedudukan penjuru keempat?', g: g(O), a: kd(c, d), p: px(kd(c, d), kocok(semuaP.filter(([i, j]) => (i === c || j === d) && !O.some(o => o[1] === i && o[2] === j))).map(x => kd(...x))), w: [`Sama lajur dengan ${N[1]}: ${HRF[c]}`, `Sama baris dengan ${N[2]}: ${d + 1}`], t: 'Lukis segi empat dengan jari.' }; },
  () => { const i = R(0, 4), n = ambil(Object.keys(OB)), m = ambil(Object.keys(OB).filter(x => x !== n)), j = R(1, 2), i2 = (i + R(1, 4)) % L, O = [[n, i, 0], [m, i2, j]]; return { q: `Bola diletak sama lajur dengan ${n} dan sama baris dengan ${m}. Apakah kedudukan bola?`, g: g(O), a: kd(i, j), p: [kd(i2, 0), kd(i2, 3), kd(i, 3)], w: [`Lajur ${n}: ${HRF[i]}`, `Baris ${m}: ${j + 1}`], t: 'Cari huruf dahulu, kemudian nombor.' }; }
] },
/* 3. Selesaikan Masalah */
{ m: [
  () => { const O = rawak(4, TP), x = O[0]; return { q: `Keluarga ${nama()} melawat ${kd(x[1], x[2])}. Ke manakah mereka pergi?`, g: g(O), a: x[0], p: O.slice(1).map(o => o[0]), t: 'Lajur dahulu, kemudian baris.' }; },
  () => { const O = rawak(5), [n, i, j] = O[0]; return { q: `${nama()} mahu mengambil ${n}. Petak mana perlu dibuka?`, g: g(O), a: kd(i, j), p: pk(i, j), t: 'Huruf dahulu, kemudian nombor.' }; },
  () => { const i = R(0, 4), j = R(0, 3); return { q: `Petak kuning ialah tempat duduk ${ambil(['Ali', 'Mei', 'Raju'])}. Apakah kedudukannya?`, g: g([], [i, j]), a: kd(i, j), p: pk(i, j), t: 'Baca huruf di bawah dan nombor di tepi.' }; }
], s: [
  () => { const S = rawak(2, TP), Q = pasangan(2).map(o => o.slice(1)), P = [[S[0][0], ...Q[0]], [S[1][0], ...Q[1]]], x = Q[1][0] - Q[0][0], y = Q[1][1] - Q[0][1]; return { q: `Bas dari ${P[0][0]} bergerak ${ar(x, y, 1)}. Di manakah bas berhenti?`, g: g(P), a: kd(...Q[1]), p: pk(...Q[1]), w: `${besar(P[0][0])} di ${kd(...Q[0])}. Bas berhenti di ${P[1][0]}, ${kd(...Q[1])}`, t: 'Ikut arah satu demi satu.' }; },
  () => { const O = pasangan(4), [a, b] = O, x = Math.abs(b[1] - a[1]), y = Math.abs(b[2] - a[2]); return { q: `Semut berjalan mengikut petak dari ${a[0]} ke ${b[0]}, melintang kemudian menegak. Berapa petak semuanya?`, g: g(O), f: '{0} petak', a: x + y, w: [`Melintang ${x} petak, menegak ${y} petak`, `${x} + ${y} = ${x + y}`], t: 'Jangan kira petak permulaan.' }; },
  () => { const O = rawak(5), x = O.slice(0, 3); return { q: `${nama()} mengambil barang di ${x.map(o => kd(o[1], o[2])).join(', ')}. Susun barang ikut turutan itu.`, g: g(O), susun: x.map(o => o[0]), t: 'Cari kedudukan pertama dahulu.' }; }
], k: [
  () => { const O = rawak(5, TP), [n, i, j] = O[0]; return { q: `Saya di lajur ${HRF[i]}. Nombor baris saya ${j ? `1 lebih daripada ${j}` : '1 kurang daripada 2'}. Tempat apakah saya?`, g: g(O), a: n, p: O.slice(1, 4).map(o => o[0]), w: [`Baris ${j + 1}, jadi kedudukan ${kd(i, j)}`, `${kd(i, j)}: ${n}`], t: 'Cari nombor baris dahulu.' }; },
  () => { let O, a, x, y; do { O = rawak(4, TP); a = O[0]; x = R(1, 3); y = R(1, 2); } while (!dlm(a[1] - x, a[2] - y)); const i = a[1] - x, j = a[2] - y; return { q: `${nama()} bergerak ${x} petak ke timur dan ${y} petak ke utara, lalu sampai di ${a[0]}. Di manakah dia bermula?`, g: g(O), a: kd(i, j), p: px(kd(i, j), [[a[1] + x, a[2] + y], [i, a[2]], [a[1], j], [i + 1, j], [i, j + 1]].filter(p => dlm(...p)).map(p => kd(...p))), w: [`${besar(a[0])} di ${kd(a[1], a[2])}`, `Undur ${x} petak ke barat dan ${y} petak ke selatan: ${kd(i, j)}`], t: 'Songsangkan arah.' }; },
  () => { const d = R(1, 2), a = R(0, 4 - 2 * d), j = R(0, 1), e = 1, P = [0, 1, 2].map(k => [a + k * d, j + k * e]); return { q: `Katak melompat ke ${P.slice(0, 2).map(p => kd(...p)).join(', ')}. Lompatan seterusnya sama arah dan jarak. Di manakah katak mendarat?`, g: g([], P[0], P[1]), a: kd(...P[2]), p: px(kd(...P[2]), [[P[2][0], P[1][1]], [P[1][0], P[2][1]], [P[2][0] - 1, P[2][1]], [P[2][0], P[2][1] + 1], [P[0][0], P[2][1]]].filter(p => dlm(...p)).map(p => kd(...p))), w: [`Setiap lompatan: ${ar(d, e)}`, `${kd(...P[1])} ke ${kd(...P[2])}`], t: 'Banding dua kedudukan pertama.' }; }
] }
  ];
});
