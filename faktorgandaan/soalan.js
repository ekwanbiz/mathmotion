'use strict';
/* =================== FAKTOR DAN GANDAAN · SOALAN BAB 2 (Tingkatan 1, KP2027) =================== */
// Semua nama global berawalan "fg" / "FG". Gaya ayat: ikut cara buku teks bertanya (satu arahan, satu ayat).
// Masalah harian ditulis penuh satu per satu dalam FGK / FGS bersama set nombor yang munasabah (tiada ayat bercantum rawak).

const fgG = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const fgL = (a, b) => a / fgG(a, b) * b;
const fgGs = a => a.reduce(fgG), fgLs = a => a.reduce(fgL);
const fgPf = n => { const f = []; let d = 2; while (n > 1) { while (n % d === 0) { f.push(d); n /= d; } d++; } return f; };
const fgPrime = n => n > 1 && fgPf(n).length === 1;
const fgFac = n => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const fgIdx = n => { const c = {}; fgPf(n).forEach(p => c[p] = (c[p] || 0) + 1); return Object.keys(c).map(p => p + (c[p] > 1 ? String(c[p]).split('').map(d => SUP[d]).join('') : '')).join(' × '); };
const fgRG = { i: (a, b) => ri(a, b), p: a => pick(a) };
const fgRW = { i: (a, b) => wri(a, b), p: a => wpick(a) };
const fgList = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1] : '' + a[0];
const fgPfS = n => fgPf(n).join(' × ');
const fgNum = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
const FGRM = v => 'RM' + fgNum(v);
const fgTime = t => { const h = Math.floor(t / 60) % 24, m = t % 60; return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, '0')} ${h < 12 ? 'pagi' : h < 13 ? 'tengah hari' : h < 19 ? 'petang' : 'malam'}`; };
// soalan panjang: ayat situasi, kemudian bahagian (a), (b), …
const fgJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcd'[i]})</b> ${b}</span>`).join('')}</span>`;
const fgA = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const fgTbl = (kepala, baris) => `<table class="jd"><thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${baris.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
// pembahagian berulang (teks jalan kerja)
const fgUlang = (ns, sepunya) => { let v = ns.slice(), d = 2; const D = [], R = [v];
  while (sepunya ? fgGs(v) > 1 : v.some(x => x > 1)) { while (sepunya ? fgGs(v) % d : !v.some(x => x % d === 0)) d++; D.push(d); const w = v.map(x => x % d ? x : x / d); v = w; R.push(w); }
  const L = [`<table class="ld"><tbody>${R.map((b, i) => `<tr><td>${D[i] || ''}</td>${b.map((x, j) => `<td>${x}${j < b.length - 1 ? ',' : ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`];
  return { L, D }; };
const fgFSTB = ns => { const u = fgUlang(ns, true), g = fgGs(ns); return u.D.length > 1 ? `FSTB = ${u.D.join(' × ')} = ${g}` : `FSTB = ${g}`; };
const fgGSTK = ns => { const u = fgUlang(ns, false), l = fgLs(ns); return u.D.length > 1 ? `GSTK = ${u.D.join(' × ')} = ${l}` : `GSTK = ${l}`; };

const FGN = [18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 64, 66, 70, 72, 75, 80, 84, 90, 96, 100];
const FGNAMA = ['Aina', 'Hakim', 'Mei Xin', 'Wei Jie', 'Kavitha', 'Arvind', 'Nurin', 'Jeffrey'];

/* =================== rajah: pokok faktor =================== */
// nod: { t: teks, x: true (diserlah), k: [kiri, kanan] }
function fgPokok(akar) {
  let W = 0; const N = [], E = [], bulat = 21;
  const lebar = n => n.k ? lebar(n.k[0]) + lebar(n.k[1]) : 64;
  const letak = (n, x0, y) => { const w = lebar(n); let x = x0 + w / 2; if (n.k) { const a = letak(n.k[0], x0, y + 62), b = letak(n.k[1], x0 + lebar(n.k[0]), y + 62); x = (a + b) / 2; [[a, n.k[0]], [b, n.k[1]]].forEach(([u, m]) => { const g = m.k ? 18 : 22, d = Math.hypot(u - x, 62); E.push([x + (u - x) * 16 / d, y + 62 * 16 / d, u - (u - x) * g / d, y + 62 - 62 * g / d]); }); } N.push([x, y, n]); W = Math.max(W, y); return x; };
  const w = lebar(akar); letak(akar, 20, 34); const H = W + 40, WW = Math.max(w + 40, 300), dx = (WW - w - 40) / 2;
  return `<svg viewBox="0 0 ${WW} ${H}" role="img" aria-label="Pokok faktor"><g transform="translate(${dx} 0)">${E.map(e => `<line x1="${e[0]}" y1="${e[1]}" x2="${e[2]}" y2="${e[3]}" stroke="var(--mu)" stroke-width="2"/>`).join('')}${N.map(([x, y, n]) => `${n.k ? '' : `<circle cx="${x}" cy="${y}" r="${bulat}" fill="none" stroke="var(--${n.x ? 'pk' : 'tr'})" stroke-width="2"/>`}<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="var(--${n.x ? 'pk' : 'tx'})"${n.x ? ' font-style="italic"' : ''}>${n.t}</text>`).join('')}</g></svg>`;
}

/* =================== QV: cara tanya =================== */
const FG1 = d => ({ q: d.q });
const QV = { faktor: [FG1], lengkap: [FG1], perdana: [FG1], pfp: [FG1], fstb: [FG1], koperdana: [FG1], pokok: [FG1], silap: [FG1], teka: [FG1], cerita: [FG1], gandaan: [FG1], ulang: [FG1], n: [FG1] };
const fgQ = (key, q, ans, work, fig, figAns) => GEN_LQ(key, { q, ans, work }, Object.assign({}, fig ? { fig } : {}, figAns ? { figAns } : {}));

/* =================== 2.1 · mudah =================== */
const FG = {};
const fgPasang = n => fgFac(n).filter(a => a * a <= n).map(a => `${n} = ${a} × ${n / a}`);
FG.lengkap = r => {
  const n = r.p([28, 32, 36, 40, 42, 45, 48, 50, 54, 56, 63, 66, 70, 75, 80, 84, 90]), f = fgFac(n);
  const buka = f.map((v, i) => i === 0 || (i > 0 && i < f.length - 1 && r.i(0, 9) < 4)); if (buka.filter(Boolean).length > f.length - 2) buka[f.length - 2] = false; buka[1] = false;
  return fgQ('lengkap', `Lengkapkan semua faktor bagi ${n}.<br>${f.map((v, i) => buka[i] ? v : '___').join(', ')}`, f.join(', '), fgPasang(n).concat([`Faktor bagi ${n} ialah ${fgList(f)}.`]));
};
FG.faktor = r => { const n = r.p(FGN), f = fgFac(n); return fgQ('faktor', `Senaraikan semua faktor bagi ${n}.`, fgList(f), fgPasang(n).concat([`Faktor bagi ${n} ialah ${fgList(f)}.`])); };
FG.perdana = r => {
  const n = r.p([30, 36, 42, 45, 48, 50, 54, 56, 60, 63, 66, 70, 72, 75, 78, 84, 90, 96, 100, 110]), f = fgFac(n), p = f.filter(fgPrime);
  const ans = p.join(' dan ').replace(/ dan (?=.* dan )/g, ', ');
  return fgQ('perdana', r.i(0, 1) ? `Senaraikan semua faktor perdana bagi ${n}.` : `Berikut ialah semua faktor bagi ${n}.<br>${f.join(', ')}<br>Antara faktor ini, yang manakah faktor perdana?`, ans, [`Faktor bagi ${n} ialah ${fgList(f)}.`, 'Nombor perdana hanya mempunyai dua faktor, iaitu 1 dan nombor itu sendiri.', `Maka, faktor perdana bagi ${n} ialah ${ans}.`]);
};
FG.pfp = r => {
  const n = r.p([36, 40, 45, 48, 52, 54, 60, 63, 68, 72, 75, 76, 84, 88, 90, 98, 99, 100, 105, 108, 120, 125, 126, 135, 140, 147, 150, 165, 180, 196]);
  return fgQ('pfp', `Ungkapkan ${n} dalam bentuk pemfaktoran perdana.`, `${n} = ${fgPfS(n)}`, (() => { let v = n; return fgPf(n).map(p => { const s = `${v} ÷ ${p} = ${v / p}`; v /= p; return s; }); })().concat([`Maka, ${n} = ${fgPfS(n)}`]));
};
const FG2 = [[21, 49], [20, 33], [12, 30], [18, 27], [16, 40], [24, 36], [28, 42], [30, 45], [32, 48], [15, 28], [35, 50], [36, 54], [40, 60], [42, 70], [18, 48], [27, 45], [24, 56], [33, 55]];
FG.fstb2 = r => { const ns = r.p(FG2), c = fgFac(fgGs(ns)); return fgQ('fstb', `Cari faktor sepunya dan faktor sepunya terbesar (FSTB) bagi ${fgList(ns)}.`, `Faktor sepunya: ${c.join(', ')}<br>FSTB: ${fgGs(ns)}`, ns.map(n => `Faktor bagi ${n}: ${fgFac(n).join(', ')}`).concat([`Faktor sepunya bagi ${fgList(ns)} ialah ${fgList(c)}.`, `Maka, FSTB bagi ${fgList(ns)} ialah ${fgGs(ns)}.`])); };
FG.koperdana = r => {
  const [a, b] = r.p([[7, 10], [16, 21], [8, 15], [9, 20], [14, 25], [12, 35], [27, 32], [10, 27], [10, 25], [12, 18], [14, 21], [15, 24], [20, 28], [22, 33], [18, 35], [26, 39]]), c = fgFac(fgG(a, b)), ok = c.length === 1;
  return fgQ('koperdana', `Tentukan sama ada ${a} dan ${b} ialah nombor koperdana atau bukan. Berikan sebab untuk jawapan anda.`, ok ? `Ya. Faktor sepunya bagi ${a} dan ${b} hanyalah 1.` : `Bukan. ${a} dan ${b} mempunyai faktor sepunya selain 1, iaitu ${fgList(c.slice(1))}.`, [`Faktor bagi ${a}: ${fgFac(a).join(', ')}`, `Faktor bagi ${b}: ${fgFac(b).join(', ')}`, `Faktor sepunya: ${c.join(', ')}`]);
};

/* =================== 2.1 · sederhana =================== */
const FG3 = [[15, 30, 45], [32, 48, 64], [12, 18, 30], [24, 36, 60], [28, 42, 70], [36, 54, 90], [40, 60, 100], [16, 24, 56], [27, 45, 63], [48, 72, 120], [30, 75, 105], [36, 60, 84], [42, 63, 105], [54, 72, 126]];
FG.fstb3 = r => { const ns = r.p(FG3), cara = r.p(['pembahagian berulang', 'pemfaktoran perdana']), u = fgUlang(ns, true); return fgQ('fstb', `Cari FSTB bagi ${fgList(ns)} dengan menggunakan kaedah ${cara}.`, `FSTB = ${fgGs(ns)}`, (cara[2] === 'm' && cara[3] === 'b' ? u.L : ns.map(n => `${n} = ${fgPfS(n)}`)).concat([fgFSTB(ns)])); };
FG.pokok = r => {
  // n = a × b, a = p × q', b = perdana × perdana / tiga nilai disorok
  const [n, a, a1, a2, b, b1, b2] = r.p([[84, 6, 2, 3, 14, 2, 7], [60, 6, 2, 3, 10, 2, 5], [90, 9, 3, 3, 10, 2, 5], [140, 10, 2, 5, 14, 2, 7], [126, 9, 3, 3, 14, 2, 7], [150, 6, 2, 3, 25, 5, 5], [36, 4, 2, 2, 9, 3, 3], [100, 4, 2, 2, 25, 5, 5], [210, 14, 2, 7, 15, 3, 5], [132, 6, 2, 3, 22, 2, 11], [196, 14, 2, 7, 14, 2, 7], [225, 15, 3, 5, 15, 3, 5]]);
  const tp = (h, q) => fgPokok({ t: h ? n : n, k: [{ t: a, k: [{ t: a1 }, { t: q[0], x: 1 }] }, { t: q[1], x: 1, k: [{ t: q[2], x: 1 }, { t: b2 }] }] });
  return fgQ('pokok', `Gambar rajah menunjukkan pokok faktor bagi ${n}.<br>Cari nilai <i>p</i>, <i>q</i> dan <i>r</i>. Seterusnya, ungkapkan ${n} dalam bentuk pemfaktoran perdana.`, `<i>p</i> = ${a2}, <i>q</i> = ${b}, <i>r</i> = ${b1}<br>${n} = ${fgPfS(n)}`, [`${a} = ${a1} × <i>p</i>, maka <i>p</i> = ${a2}`, `${n} = ${a} × <i>q</i>, maka <i>q</i> = ${n} ÷ ${a} = ${b}`, `${b} = <i>r</i> × ${b2}, maka <i>r</i> = ${b1}`, `${n} = ${fgPfS(n)}`], tp(0, ['p', 'q', 'r']), tp(1, [a2, b, b1]));
};
FG.silap = (r, i) => {
  const salahS = i == null ? r.i(0, 2) > 0 : i % 2 === 0, N = r.p(FGNAMA), [n, a, b, c, d, betul] = r.p([[120, 2, 2, 5, 6, 0], [72, 2, 2, 2, 9, 0], [90, 2, 3, 3, 5, 1], [108, 3, 3, 3, 4, 0], [84, 2, 2, 3, 7, 1], [100, 2, 5, 1, 10, 0], [150, 2, 5, 1, 15, 0], [126, 2, 3, 3, 7, 1], [180, 2, 3, 5, 6, 0], [60, 2, 2, 3, 5, 1]].filter(x => !x[5] === salahS));
  const f = [a, b, c, d].filter(v => v > 1), pohon = (h, i) => i === f.length - 1 ? { t: f[i] } : { t: h, k: [{ t: f[i] }, pohon(h / f[i], i + 1)] };
  return fgQ('silap', `${N} menggunakan pokok faktor untuk mengungkapkan ${n} dalam bentuk pemfaktoran perdana. Jawapan ${N} ialah ${f.join(' × ')}.<br>Adakah jawapan ${N} betul? Berikan sebab untuk jawapan anda.`, betul ? 'Betul. Semua nombor di hujung cabang ialah nombor perdana.' : `Tidak betul. ${d} bukan nombor perdana, jadi pokok faktor itu belum lengkap.<br>${n} = ${fgPfS(n)}`, [`Semak hasil darab: ${f.join(' × ')} = ${n}`, betul ? `${fgList([...new Set(f)])} ialah nombor perdana.` : `${d} masih boleh difaktorkan: ${d} = ${fgPfS(d)}`, `Pemfaktoran perdana bagi ${n} ialah ${fgPfS(n)}.`], pohon && fgPokok(pohon(n, 0)));
};
FG.teka = r => {
  const [a, b] = r.p([[4, 6], [4, 10], [6, 9], [4, 14], [9, 15], [8, 12], [6, 15], [10, 25], [6, 8], [4, 9], [10, 14], [12, 16]]), n = fgL(a, b), f = fgFac(n), KATA = { 6: 'enam', 8: 'lapan', 9: 'sembilan', 10: 'sepuluh' };
  return fgQ('teka', `Satu nombor mempunyai tepat ${KATA[f.length]} faktor. Dua daripada faktornya ialah ${a} dan ${b}.<br>Senaraikan semua faktor bagi nombor tersebut.`, fgList(f), [`Nombor itu boleh dibahagi tepat dengan ${a} dan ${b}.`, `Nombor terkecil yang boleh dibahagi tepat dengan ${a} dan ${b} ialah ${n}.`, `Faktor bagi ${n}: ${f.join(', ')} (${KATA[f.length]} faktor)`]);
};
// masalah harian dua langkah
const FGS1 = [
  r => { const [a, b] = r.p([[48, 36], [60, 45], [72, 54], [56, 42]]), g = fgG(a, b); return { q: fgJ(`Puan Salmah membuat ${a} biji karipap dan ${b} biji kuih seri muka untuk jamuan kelas. Semua kuih itu diisi ke dalam beberapa buah bekas. Setiap bekas mengandungi bilangan karipap yang sama dan bilangan kuih seri muka yang sama.<br>Berapakah bilangan bekas yang paling banyak boleh disediakan?`), ans: `${g} buah bekas`, work: [`Cari FSTB bagi ${a} dan ${b}.`, ...fgUlang([a, b], true).L, fgFSTB([a, b]), `Setiap bekas mengandungi ${a / g} biji karipap dan ${b / g} biji kuih seri muka.`] }; },
  r => { const [a, b] = r.p([[90, 120], [84, 126], [96, 144], [75, 105]]), g = fgG(a, b); return { q: fgJ(`${r.p(['Hui Min', 'Farhana', 'Shanti'])} mempunyai dua utas reben yang panjangnya ${a} cm dan ${b} cm. Dia ingin memotong kedua-dua reben itu kepada beberapa keratan yang sama panjang tanpa sebarang baki.<br>Cari panjang maksimum, dalam cm, setiap keratan reben.`), ans: `${g} cm`, work: [`Cari FSTB bagi ${a} dan ${b}.`, ...fgUlang([a, b], true).L, fgFSTB([a, b]), `Bilangan keratan: ${a} ÷ ${g} = ${a / g} dan ${b} ÷ ${g} = ${b / g}`] }; },
  r => { const n = r.p([48, 60, 72, 80, 90]), [lo, hi] = [6, 12], f = fgFac(n).filter(v => v >= lo && v <= hi); return { q: fgJ(`Seramai ${n} orang murid akan berbaris dalam beberapa barisan untuk acara pembukaan Hari Sukan. Setiap barisan mesti mempunyai bilangan murid yang sama, iaitu antara ${lo} hingga ${hi} orang.<br>Nyatakan semua bilangan murid yang mungkin dalam satu barisan.`), ans: `${fgList(f)} orang`, work: [`Faktor bagi ${n}: ${fgFac(n).join(', ')}`, `Faktor antara ${lo} hingga ${hi} ialah ${fgList(f)}.`] }; }
];
FG.situasi1 = (r, i) => { const o = FGS1[i == null ? r.i(0, FGS1.length - 1) : i % FGS1.length](r); return fgQ('cerita', o.q, o.ans, o.work); };

/* =================== 2.1 · sukar =================== */
const FGK1 = [
  r => { const ns = r.p([[96, 144, 240], [90, 126, 198], [120, 180, 300], [84, 140, 196]]), g = fgGs(ns), s = ns.map(v => v / g); return { q: fgJ(`Sebuah pusat pemindahan banjir menerima ${ns[0]} helai selimut, ${ns[1]} bungkus biskut dan ${ns[2]} botol air mineral. Sukarelawan ingin menyediakan pek bantuan yang sama untuk setiap keluarga. Semua barang itu mesti habis diagihkan.`, 'Berapakah bilangan maksimum pek bantuan yang boleh disediakan?', 'Berapakah bilangan setiap barang dalam satu pek bantuan?'), ans: fgA(`${g} pek`, `${s[0]} helai selimut, ${s[1]} bungkus biskut dan ${s[2]} botol air mineral`), work: [`Cari FSTB bagi ${fgList(ns)}.`, ...fgUlang(ns, true).L, fgFSTB(ns), ...ns.map(v => `${v} ÷ ${g} = ${v / g}`)] }; },
  r => { const ns = r.p([[1200, 1800, 3000], [900, 1500, 2100], [800, 1200, 2000], [1500, 2000, 3500]]), g = fgGs(ns), s = ns.map(v => v / g); return { q: fgJ('Jadual menunjukkan isi padu baja cecair yang diperlukan untuk tiga batas sayur di kebun sekolah. Encik Raju ingin menggunakan sebuah bekas penyukat yang sama untuk ketiga-tiga batas itu.', 'Tentukan isi padu terbesar, dalam m<i>l</i>, bekas penyukat yang boleh digunakan supaya setiap isi padu dapat disukat dengan tepat.', 'Berapa kalikah bekas itu perlu digunakan bagi setiap batas?'), ans: fgA(`${g} m<i>l</i>`, `Batas <i>P</i>: ${s[0]} kali, Batas <i>Q</i>: ${s[1]} kali, Batas <i>R</i>: ${s[2]} kali`), work: [`Cari FSTB bagi ${ns.map(fgNum).join(', ').replace(/, ([^,]*)$/, ' dan $1')}.`, `FSTB = ${g}`, ...ns.map((v, i) => `Batas <i>${'PQR'[i]}</i>: ${fgNum(v)} ÷ ${g} = ${s[i]}`)], fig: fgTbl(['Batas', 'Isi padu baja cecair (m<i>l</i>)'], ns.map((v, i) => [`<i>${'PQR'[i]}</i>`, fgNum(v)])) }; },
  r => { const L = r.p([24, 36, 48]), f = fgFac(L).filter(a => a * a <= L), a = f[f.length - 1], b = L / a, P = 2 * (a + b); return { q: fgJ(`Sempena Malam Kebudayaan, ${r.p(['Mei Mei', 'Suhana', 'Devi'])} perlu menghias sebuah pentas berbentuk segi empat tepat dengan luas ${L} m². Lampu bertali akan dipasang di sekeliling pentas itu. Panjang dan lebar pentas ialah nombor bulat, dalam m.<br>Cari panjang minimum, dalam m, lampu bertali yang diperlukan.`), ans: `${P} m`, work: [`Faktor bagi ${L} memberi panjang dan lebar yang mungkin.`, ...f.map(x => `${L / x} m × ${x} m: perimeter = 2 × (${L / x} + ${x}) = ${2 * (L / x + x)} m`), `Perimeter yang paling kecil ialah ${P} m.`] }; },
  r => { const [a, b, h] = r.p([[360, 300, 4], [480, 360, 5], [420, 300, 6], [400, 320, 8]]), g = fgG(a, b), n = a / g * (b / g); return { q: fgJ(`Lantai sebuah wakaf berbentuk segi empat tepat dengan ukuran ${a} cm × ${b} cm. Lantai itu akan dipasang dengan jubin berbentuk segi empat sama yang sama besar tanpa memotong mana-mana jubin.`, 'Cari panjang sisi, dalam cm, jubin terbesar yang boleh digunakan.', `Jika harga sekeping jubin itu ialah RM${h}, hitung jumlah harga jubin yang diperlukan.`), ans: fgA(`${g} cm`, FGRM(n * h)), work: [`Cari FSTB bagi ${a} dan ${b}.`, `FSTB = ${g}`, `Bilangan jubin = (${a} ÷ ${g}) × (${b} ÷ ${g}) = ${a / g} × ${b / g} = ${n}`, `Jumlah harga = ${n} × RM${h} = ${FGRM(n * h)}`] }; },
  r => { const [a, b, t] = r.p([[42, 28, 7], [45, 30, 5], [54, 36, 6], [40, 32, 8]]), g = fgG(a, b); const k = g / 2 === Math.floor(g / 2) ? g / 2 : g; return { q: fgJ(`Kelab Pengakap mempunyai ${a} orang ahli lelaki dan ${b} orang ahli perempuan. Semua ahli akan dibahagikan kepada beberapa kumpulan. Setiap kumpulan mesti mempunyai bilangan ahli lelaki yang sama dan bilangan ahli perempuan yang sama.`, 'Berapakah bilangan maksimum kumpulan yang boleh dibentuk?', `Cikgu Zainal mahu setiap kumpulan mempunyai lebih daripada ${t} orang ahli. Adakah bilangan kumpulan di (a) masih boleh digunakan? Tunjukkan pengiraan anda.`), ans: fgA(`${g} kumpulan`, (a + b) / g > t ? `Ya. Setiap kumpulan mempunyai ${(a + b) / g} orang ahli.` : `Tidak. Setiap kumpulan hanya mempunyai ${(a + b) / g} orang ahli.`), work: [`Cari FSTB bagi ${a} dan ${b}.`, fgFSTB([a, b]), `Ahli setiap kumpulan = ${a} ÷ ${g} + ${b} ÷ ${g} = ${a / g} + ${b / g} = ${(a + b) / g}`, `${(a + b) / g} ${(a + b) / g > t ? 'lebih daripada' : 'tidak lebih daripada'} ${t}`] }; },
  r => { const [p, x, y] = r.p([[6, 5, 7], [8, 3, 5], [12, 2, 3], [9, 4, 5]]), a = p * x, b = p * y; return { q: fgJ(`Dua nombor mempunyai FSTB ${p}. Hasil tambah dua nombor itu ialah ${a + b} dan bezanya ialah ${b - a}.<br>Cari dua nombor tersebut.`), ans: `${a} dan ${b}`, work: [`Nombor yang lebih besar = (${a + b} + ${b - a}) ÷ 2 = ${b}`, `Nombor yang lebih kecil = ${a + b} − ${b} = ${a}`, `Semak: FSTB bagi ${a} dan ${b} ialah ${p}.`] }; },
  r => { const [a, b, s] = r.p([[48, 60, 3], [40, 56, 2], [54, 72, 4], [60, 84, 5]]), g = fgG(a, b), x = a + s, y = b + s; return { q: fgJ(`${r.p(['Cikgu Lim', 'Cikgu Farah', 'Cikgu Kumar'])} mempunyai ${x} batang pen dan ${y} batang pensel. Selepas dibahagikan sama rata kepada semua murid di dalam kelasnya, masih ada ${s} batang pen dan ${s} batang pensel yang tertinggal.<br>Cari bilangan maksimum murid di dalam kelas itu.`), ans: `${g} orang murid`, work: [`Bilangan pen yang diagihkan = ${x} − ${s} = ${a}`, `Bilangan pensel yang diagihkan = ${y} − ${s} = ${b}`, `Cari FSTB bagi ${a} dan ${b}.`, fgFSTB([a, b])] }; },
  r => { const [A, B] = r.p([[24, 36], [30, 45], [32, 40], [36, 48]]), g = fgG(A, B), f = fgFac(g); return { q: fgJ(`Sebuah kedai buku ingin membungkus ${A} buah buku cerita dan ${B} buah buku latihan sebagai set hadiah. Setiap set mesti sama dan tiada buku yang tertinggal.`, 'Senaraikan semua bilangan set hadiah yang mungkin.', 'Bilangan set yang manakah patut dipilih jika kedai itu ingin memberikan hadiah kepada seramai mungkin pelanggan? Berikan sebab untuk jawapan anda.'), ans: fgA(`${fgList(f)} set`, `${g} set, kerana ${g} ialah bilangan set yang paling banyak.`), work: [`Faktor bagi ${A}: ${fgFac(A).join(', ')}`, `Faktor bagi ${B}: ${fgFac(B).join(', ')}`, `Faktor sepunya: ${f.join(', ')}`, `Setiap set mengandungi ${A / g} buah buku cerita dan ${B / g} buah buku latihan.`] }; }
];
FG.k21 = (r, i) => { const o = FGK1[i == null ? r.i(0, FGK1.length - 1) : i % FGK1.length](r); return fgQ('cerita', o.q, o.ans, o.work, o.fig); };

/* =================== 2.2 · mudah =================== */
FG.gandaan = r => { const n = r.i(3, 25), m = [1, 2, 3, 4, 5].map(k => k * n); return fgQ('gandaan', `Senaraikan lima gandaan pertama bagi ${n}.`, fgList(m), [`Darab ${n} dengan 1, 2, 3, 4 dan 5.`, m.map((v, i) => `${n} × ${i + 1} = ${v}`).join(', ')]); };
FG.lengkapG = r => { const n = r.p([6, 7, 8, 9, 11, 12, 13, 14, 15, 18, 25]), k = r.i(1, 3), v = [0, 1, 2, 3, 4, 5].map(i => n * (k + i)), s = r.p([[1, 4], [2, 5], [1, 3], [2, 4], [3, 5]]); return fgQ('gandaan', `Berikut ialah gandaan bagi ${n} yang disusun mengikut tertib menaik. Lengkapkan tempat kosong.<br>${v.map((x, i) => s.includes(i) ? '___' : x).join(', ')}`, fgList(s.map(i => v[i])), [`Setiap gandaan bertambah sebanyak ${n}.`, ...s.map(i => `${v[i - 1]} + ${n} = ${v[i]}`)]); };
const FG2L = [[2, 6], [16, 20], [4, 10], [6, 8], [9, 12], [10, 15], [8, 20], [12, 18], [6, 14], [15, 20], [14, 21], [5, 7], [8, 12], [10, 25], [12, 16], [18, 24]];
FG.sepunya2 = r => { const ns = r.p(FG2L), l = fgLs(ns); return fgQ('gandaan', `Tentukan tiga gandaan sepunya pertama bagi ${fgList(ns)}.`, `${l}, ${2 * l} dan ${3 * l}`, ns.map(n => `Gandaan bagi ${n}: ${Array.from({ length: Math.min(l / n + 1, 12) }, (_, i) => n * (i + 1)).join(', ')}, …`).concat([`Gandaan sepunya pertama ialah ${l}.`, `${l} × 2 = ${2 * l}, ${l} × 3 = ${3 * l}`])); };
FG.gstk2 = r => { const ns = r.p([[5, 8], [12, 15], [6, 9], [8, 10], [9, 15], [10, 14], [12, 20], [15, 18], [16, 24], [18, 30], [20, 25], [14, 35], [12, 28], [21, 28], [24, 36]]), u = fgUlang(ns, false); return fgQ('gandaan', `Tentukan gandaan sepunya terkecil (GSTK) bagi ${fgList(ns)}.`, `GSTK = ${fgLs(ns)}`, u.L.concat([fgGSTK(ns)])); };
FG.adakah = r => { const [a, b] = r.p([[4, 6], [6, 9], [8, 12], [5, 8], [6, 10], [9, 12]]), l = fgL(a, b), ok = r.i(0, 1), v = ok ? l * r.i(2, 4) : (() => { let x; do x = a * r.i(3, 15); while (x % b === 0); return x; })(); return fgQ('gandaan', `Adakah ${v} gandaan sepunya bagi ${a} dan ${b}? Berikan sebab untuk jawapan anda.`, ok ? `Ya. ${v} boleh dibahagi tepat dengan ${a} dan ${b}.` : `Bukan. ${v} boleh dibahagi tepat dengan ${a}, tetapi tidak dengan ${b}.`, [`${v} ÷ ${a} = ${v / a}`, v % b ? `${v} ÷ ${b} = ${Math.floor(v / b)} baki ${v % b}` : `${v} ÷ ${b} = ${v / b}`]); };

/* =================== 2.2 · sederhana =================== */
const FG3L = [[6, 9, 12], [12, 21, 36], [4, 6, 15], [8, 12, 20], [10, 12, 15], [6, 8, 18], [9, 12, 30], [12, 16, 24], [15, 20, 30], [8, 14, 28], [18, 24, 36], [6, 14, 21]];
FG.gstk3 = r => { const ns = r.p(FG3L), cara = r.i(0, 1), u = fgUlang(ns, false); return fgQ('gandaan', `Cari GSTK bagi ${fgList(ns)} dengan menggunakan kaedah ${cara ? 'pembahagian berulang' : 'pemfaktoran perdana'}.`, `GSTK = ${fgLs(ns)}`, (cara ? u.L : ns.map(n => `${n} = ${fgPfS(n)}`)).concat([fgGSTK(ns)])); };
FG.sepunya3 = r => { const ns = r.p([[3, 8, 12], [8, 15, 20], [4, 5, 6], [6, 9, 12], [2, 5, 7], [4, 6, 9], [3, 10, 15], [6, 8, 12]]), l = fgLs(ns); return fgQ('gandaan', `Tentukan tiga gandaan sepunya pertama bagi ${fgList(ns)}.`, `${l}, ${2 * l} dan ${3 * l}`, fgUlang(ns, false).L.concat([fgGSTK(ns), `Gandaan sepunya yang seterusnya: ${l} × 2 = ${2 * l}, ${l} × 3 = ${3 * l}`])); };
const FGBIL = ['tiada', 'satu', 'dua', 'tiga', 'empat', 'lima'];
const fgBeza = (a, l) => [...new Set(fgPf(l))].map(p => [p, fgPf(l).filter(x => x === p).length, fgPf(a).filter(x => x === p).length]).filter(x => x[1] > x[2]).map(([p, x, y]) => `${l} mempunyai ${FGBIL[x]} faktor ${p} tetapi ${a} ${y ? `hanya mempunyai ${FGBIL[y]}` : 'tidak mempunyai faktor ' + p}. Jadi, <i>n</i> mesti mempunyai ${FGBIL[x]} faktor ${p}.`);
FG.n = r => {
  const [a, l] = r.p([[6, 24], [10, 40], [12, 36], [15, 45], [14, 56], [12, 60], [35, 175], [9, 72], [20, 100], [18, 90], [8, 56], [21, 63]]); let n = 1; while (fgL(n, a) !== l) n++;
  return fgQ('n', `Diberi gandaan sepunya terkecil bagi satu nombor <i>n</i> dan ${a} ialah ${l}.<br>Cari nilai yang paling kecil bagi <i>n</i>.`, `<i>n</i> = ${n}`, [`${a} = ${fgPfS(a)}`, `${l} = ${fgPfS(l)}`, ...fgBeza(a, l), `Maka, nilai <i>n</i> yang paling kecil ialah ${fgPf(n).length > 1 ? fgPfS(n) + ' = ' : ''}${n}.`, `Semak: GSTK bagi ${n} dan ${a} ialah ${l}.`]);
};
FG.ulang = r => {
  const ns = r.p([[12, 18], [20, 30], [15, 25], [18, 27], [12, 20], [28, 42], [30, 45], [18, 30]]); const u = fgUlang(ns, false), rows = [ns.slice()]; let v = ns.slice(); u.D.forEach(d => { v = v.map(x => x % d ? x : x / d); rows.push(v.slice()); });
  // sorok: satu pembahagi (p) dan satu hasil bahagi (q)
  const ip = r.i(1, u.D.length - 1), iq = r.i(1, rows.length - 2), jq = rows[iq][0] !== rows[iq - 1][0] ? 0 : 1, nilP = u.D[ip], nilQ = rows[iq][jq];
  const T = buka => { const H = rows.length * 44 + 14, X = [96, 210]; return `<svg viewBox="0 0 300 ${H}" role="img" aria-label="Pembahagian berulang">${rows.map((b, i) => `${b.map((x, j) => { const s = i === iq && j === jq && !buka; return `<text x="${X[j] + 24}" y="${i * 44 + 34}" text-anchor="middle" font-size="22" font-weight="700" fill="var(--${i === iq && j === jq ? 'pk' : 'tx'})"${s ? ' font-style="italic"' : ''}>${s ? 'q' : x}</text>`; }).join('')}${i < u.D.length ? `<text x="60" y="${i * 44 + 34}" text-anchor="middle" font-size="22" font-weight="700" fill="var(--${i === ip ? 'pk' : 'tr'})"${i === ip && !buka ? ' font-style="italic"' : ''}>${i === ip && !buka ? 'p' : u.D[i]}</text><path d="M84 ${i * 44 + 10}V${i * 44 + 44}H270" fill="none" stroke="var(--mu)" stroke-width="2"/>` : ''}`).join('')}</svg>`; };
  return fgQ('ulang', `Gambar rajah menunjukkan kaedah pembahagian berulang untuk mencari GSTK bagi ${fgList(ns)}.<br>Cari nilai <i>p</i> dan nilai <i>q</i>. Seterusnya, cari GSTK bagi ${fgList(ns)}.`, `<i>p</i> = ${nilP}, <i>q</i> = ${nilQ}<br>GSTK = ${fgLs(ns)}`, [...u.L, `Maka, <i>p</i> = ${nilP} dan <i>q</i> = ${nilQ}.`, fgGSTK(ns)], T(false), T(true));
};
const FGS2 = [
  r => { const [a, b] = r.p([[12, 18], [15, 20], [8, 12], [10, 25]]), l = fgL(a, b); return { q: fgJ(`Semasa berjalan di tepi Tasik Titiwangsa, ${r.p(['Sarah', 'Daniel', 'Priya'])} memerhatikan dua buah lampu hiasan. Lampu merah berkelip setiap ${a} saat manakala lampu biru berkelip setiap ${b} saat. Kedua-dua lampu itu baru sahaja berkelip serentak.<br>Selepas berapa saatkah kedua-dua lampu itu akan berkelip serentak sekali lagi?`), ans: `${l} saat`, work: [`Cari GSTK bagi ${a} dan ${b}.`, ...fgUlang([a, b], false).L, fgGSTK([a, b])] }; },
  r => { const [a, b] = r.p([[6, 8], [10, 12], [8, 20], [9, 12]]), l = fgL(a, b); return { q: fgJ(`Roti burger dijual dalam bungkusan ${a} biji manakala daging burger dijual dalam bungkusan ${b} keping. Encik Azman ingin membeli bilangan roti dan daging yang sama tanpa sebarang baki.<br>Berapakah bilangan minimum bungkusan roti dan bungkusan daging yang perlu dibeli?`), ans: `${l / a} bungkusan roti dan ${l / b} bungkusan daging`, work: [`Cari GSTK bagi ${a} dan ${b}.`, fgGSTK([a, b]), `Roti: ${l} ÷ ${a} = ${l / a} bungkusan`, `Daging: ${l} ÷ ${b} = ${l / b} bungkusan`] }; },
  r => { const [a, b] = r.p([[4, 6], [3, 5], [6, 8], [5, 4]]), l = fgL(a, b), N = r.p(['Haziq', 'Jia Hao', 'Suresh']); return { q: fgJ(`${N} bermain badminton setiap ${a} hari sekali dan berenang setiap ${b} hari sekali. Hari ini, dia melakukan kedua-dua aktiviti itu.<br>Selepas berapa harikah ${N} akan melakukan kedua-dua aktiviti itu pada hari yang sama sekali lagi?`), ans: `${l} hari`, work: [`Gandaan bagi ${a}: ${Array.from({ length: l / a }, (_, i) => a * (i + 1)).join(', ')}, …`, `Gandaan bagi ${b}: ${Array.from({ length: l / b }, (_, i) => b * (i + 1)).join(', ')}, …`, `GSTK = ${l}`] }; }
];
FG.situasi2 = (r, i) => { const o = FGS2[i == null ? r.i(0, FGS2.length - 1) : i % FGS2.length](r); return fgQ('cerita', o.q, o.ans, o.work); };

/* =================== 2.2 · sukar =================== */
const BLN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
const FGK2 = [
  r => { const ns = r.p([[10, 15, 25], [12, 15, 20], [15, 20, 30], [10, 12, 15]]), l = fgLs(ns), t = r.p([390, 400, 420]), jam = Math.floor(l / 60), min = l % 60; return { q: fgJ(`Jadual menunjukkan selang masa bertolak bagi tiga buah bas dari sebuah terminal. Ketiga-tiga bas bertolak serentak pada pukul ${fgTime(t)}.`, 'Pada pukul berapakah ketiga-tiga bas akan bertolak serentak sekali lagi?', `Berapa kalikah Bas <i>K</i> bertolak dari pukul ${fgTime(t)} hingga waktu di (a), termasuk kedua-dua waktu itu?`), ans: fgA(`Pukul ${fgTime(t + l)}`, `${l / ns[0] + 1} kali`), work: [`Cari GSTK bagi ${fgList(ns)}.`, fgGSTK(ns), `${l} minit${jam ? ` = ${jam} jam${min ? ` ${min} minit` : ''}` : ''} selepas pukul ${fgTime(t)} ialah pukul ${fgTime(t + l)}.`, `${l} ÷ ${ns[0]} = ${l / ns[0]}, maka ${l / ns[0]} + 1 = ${l / ns[0] + 1} kali`], fig: fgTbl(['Bas', 'Selang masa bertolak (minit)'], ns.map((v, i) => [`<i>${'KLM'[i]}</i>`, v])) }; },
  r => { const [ns, h] = r.p([[[20, 30, 40], [6, 5, 4]], [[24, 36, 48], [9, 7, 5]], [[25, 50, 40], [8, 12, 6]], [[12, 30, 20], [4, 7, 5]]]), l = fgLs(ns), b = ns.map(v => l / v), k = b.reduce((s, v, i) => s + v * h[i], 0); return { q: fgJ('Jadual menunjukkan bilangan dan harga sepeket peralatan makan. Puan Rokiah ingin membeli bilangan peket yang minimum supaya setiap tetamu kenduri mendapat 1 pinggan, 1 cawan dan 1 sudu tanpa sebarang baki.', 'Tentukan bilangan peket setiap jenis peralatan makan yang perlu dibeli.', 'Hitung jumlah kos minimum.'), ans: fgA(`Pinggan: ${b[0]} peket, cawan: ${b[1]} peket, sudu: ${b[2]} peket`, FGRM(k)), work: [`Cari GSTK bagi ${fgList(ns)}.`, fgGSTK(ns), ...ns.map((v, i) => `${['Pinggan', 'Cawan', 'Sudu'][i]}: ${l} ÷ ${v} = ${b[i]} peket`), `Jumlah kos = ${b.map((v, i) => `${v} × RM${h[i]}`).join(' + ')} = ${FGRM(k)}`], fig: fgTbl(['Peralatan', 'Bilangan sepeket', 'Harga sepeket'], ['Pinggan kertas', 'Cawan kertas', 'Sudu kayu'].map((n, i) => [n, ns[i], `RM${h[i]}`])) }; },
  r => { const [a, b, c, d] = r.p([[4, 6, 3, 4], [6, 4, 2, 3], [3, 4, 6, 6], [2, 6, 4, 4]]); const l = fgLs([a, b, c]), m = r.i(0, 2), T = m + l; return { q: fgJ(`Penghawa dingin di sebuah perpustakaan diservis setiap ${a} bulan sekali, lif diperiksa setiap ${b} bulan sekali dan alat pemadam api diperiksa setiap ${c} bulan sekali. Ketiga-tiga kerja itu dilakukan serentak pada bulan ${BLN[m]} 2027.`, 'Hitung bilangan bulan minimum sebelum ketiga-tiga kerja itu dilakukan serentak sekali lagi.', 'Nyatakan bulan dan tahun bagi kerja serentak yang seterusnya.'), ans: fgA(`${l} bulan`, `${BLN[T % 12]} ${2027 + Math.floor(T / 12)}`), work: [`Cari GSTK bagi ${fgList([a, b, c])}.`, fgGSTK([a, b, c]), `${l} bulan selepas ${BLN[m]} 2027 ialah ${BLN[T % 12]} ${2027 + Math.floor(T / 12)}.`] }; },
  r => { const [a, b, k, m] = r.p([[8, 12, 3, 30], [9, 12, 2, 20], [10, 15, 4, 24], [12, 16, 3, 27]]), c = m / k, l = fgLs([a, b, c]), t = r.p([560, 570, 600]); return { q: fgJ(`Aiman, Chong dan Muthu berbasikal mengelilingi sebuah tasik. Aiman mengambil masa ${a} minit dan Chong mengambil masa ${b} minit untuk melengkapkan satu pusingan. Muthu pula melengkapkan ${k} pusingan dalam masa ${m} minit.<br>Jika mereka bertiga bertolak dari garisan permulaan pada pukul ${fgTime(t)}, pada pukul berapakah mereka akan bertemu semula di garisan permulaan?`), ans: `Pukul ${fgTime(t + l)}`, work: [`Masa satu pusingan bagi Muthu = ${m} ÷ ${k} = ${c} minit`, `Cari GSTK bagi ${fgList([a, b, c])}.`, fgGSTK([a, b, c]), `${l} minit selepas pukul ${fgTime(t)} ialah pukul ${fgTime(t + l)}.`] }; },
  r => { const [a, b, n] = r.p([[12, 20, 300], [15, 20, 360], [10, 16, 400], [12, 18, 360]]), l = fgL(a, b); return { q: fgJ(`Di sepanjang sebatang jalan lurus, pokok hiasan ditanam setiap ${a} m dan tiang lampu dipasang setiap ${b} m. Pokok pertama dan tiang lampu pertama berada di titik permulaan yang sama. Panjang jalan itu ialah ${n} m.`, 'Berapakah jarak, dalam m, dari titik permulaan ke tempat seterusnya yang mempunyai pokok dan tiang lampu?', 'Berapakah bilangan tempat di sepanjang jalan itu yang mempunyai pokok dan tiang lampu, termasuk titik permulaan?'), ans: fgA(`${l} m`, `${Math.floor(n / l) + 1} tempat`), work: [`Cari GSTK bagi ${a} dan ${b}.`, fgGSTK([a, b]), `Tempat yang sama: 0 m, ${l} m, ${2 * l} m, …, ${Math.floor(n / l) * l} m`, `Bilangan tempat = ${Math.floor(n / l)} + 1 = ${Math.floor(n / l) + 1}`] }; },
  r => { const [x, y, p, q] = r.p([[36, 60, 9, 6], [48, 72, 8, 12], [45, 60, 6, 10], [54, 90, 12, 9]]), g = fgG(x, y), l = fgL(p, q); return { q: fgJ(`Cikgu Farah menyimpan ${x} biji bola tampar dan ${y} buah kon latihan di dalam stor sukan.`, 'Semua peralatan itu diagihkan sama rata kepada beberapa pasukan. Cari bilangan maksimum pasukan yang boleh menerima peralatan tersebut.', `Bola tampar dijual dalam set ${p} biji dan kon latihan dijual dalam set ${q} buah. Cikgu Farah ingin membeli bilangan bola dan kon yang sama. Cari bilangan minimum set bagi setiap peralatan yang perlu dibeli.`), ans: fgA(`${g} pasukan`, `${l / p} set bola tampar dan ${l / q} set kon latihan`), work: [`(a) Cari FSTB bagi ${x} dan ${y}. ${fgFSTB([x, y])}`, `(b) Cari GSTK bagi ${p} dan ${q}. ${fgGSTK([p, q])}`, `${l} ÷ ${p} = ${l / p}, ${l} ÷ ${q} = ${l / q}`] }; },
  r => { const [ns, b, had] = r.p([[[4, 6, 8], 3, 60], [[5, 6, 10], 2, 50], [[6, 8, 12], 5, 80], [[4, 9, 12], 1, 60]]), l = fgLs(ns), v = Math.floor((had - b) / l) * l + b; return { q: fgJ(`Bilangan guli di dalam sebuah balang adalah kurang daripada ${had} biji. Apabila guli itu dikira ${ns[0]} biji, ${ns[1]} biji atau ${ns[2]} biji setiap kali, bakinya sentiasa ${b} biji.<br>Berapakah bilangan guli yang paling banyak di dalam balang itu?`), ans: `${v} biji guli`, work: [`Cari GSTK bagi ${fgList(ns)}.`, fgGSTK(ns), `Bilangan guli = gandaan bagi ${l}, kemudian tambah ${b}: ${Array.from({ length: Math.floor((had - b) / l) }, (_, i) => l * (i + 1) + b).join(', ')}`, `Bilangan paling banyak yang kurang daripada ${had} ialah ${v}.`] }; },
  r => { const [a, b, c] = r.p([[6, 8, 12], [8, 10, 16], [9, 12, 18], [10, 15, 20]]), l = fgL(a, b), m = fgL(c, b), N = r.p(['Encik Raj', 'Puan Liyana', 'Encik Tan']); return { q: fgJ(`${N} menyiram pokok orkid setiap ${a} hari sekali dan membubuh baja setiap ${b} hari sekali. Hari ini, dia melakukan kedua-dua kerja itu.`, 'Selepas berapa harikah dia akan melakukan kedua-dua kerja itu pada hari yang sama sekali lagi?', `${N} bercadang menukar jadual siraman kepada setiap ${c} hari sekali. Adakah jawapan di (a) akan berubah? Tunjukkan pengiraan anda.`), ans: fgA(`${l} hari`, m === l ? `Tidak berubah. GSTK bagi ${c} dan ${b} juga ialah ${m}.` : `Ya. Tempohnya berubah kepada ${m} hari.`), work: [`(a) Cari GSTK bagi ${a} dan ${b}. ${fgGSTK([a, b])}`, `(b) Cari GSTK bagi ${c} dan ${b}. ${fgGSTK([c, b])}`] }; }
];
FG.k22 = (r, i) => { const o = FGK2[i == null ? r.i(0, FGK2.length - 1) : i % FGK2.length](r); return fgQ('cerita', o.q, o.ans, o.work, o.fig); };

/* =================== GEN / WG / WSPLAN =================== */
const fgGen = (...k) => k.map(n => () => FG[n](fgRG));
const GEN = {
  '2.1': { m: fgGen('lengkap', 'faktor', 'perdana', 'pfp', 'fstb2', 'koperdana'), s: fgGen('fstb3', 'pokok', 'silap', 'teka', 'situasi1'), k: fgGen('k21') },
  '2.2': { m: fgGen('gandaan', 'lengkapG', 'sepunya2', 'gstk2', 'adakah'), s: fgGen('gstk3', 'sepunya3', 'n', 'ulang', 'situasi2'), k: fgGen('k22') }
};
const WG = {};
Object.keys(FG).forEach(n => { WG[n] = i => FG[n](fgRW, i); });
// 40 soalan setiap subtopik: 20 mudah, 12 sederhana, 8 sukar
const WSPLAN = {
  '2.1': [['m', 'lengkap', 3], ['m', 'faktor', 3], ['m', 'perdana', 3], ['m', 'pfp', 4], ['m', 'fstb2', 4], ['m', 'koperdana', 3], ['s', 'fstb3', 3], ['s', 'pokok', 2], ['s', 'silap', 2], ['s', 'teka', 2], ['s', 'situasi1', 3], ['k', 'k21', 8]],
  '2.2': [['m', 'gandaan', 4], ['m', 'lengkapG', 4], ['m', 'sepunya2', 4], ['m', 'gstk2', 4], ['m', 'adakah', 4], ['s', 'gstk3', 3], ['s', 'sepunya3', 2], ['s', 'n', 2], ['s', 'ulang', 2], ['s', 'situasi2', 3], ['k', 'k22', 8]]
};

/* =================== GAMES =================== */
// pilihan salah = kesilapan lazim; tambahan dijana hanya jika kurang daripada tiga
function fgMcq(q, ans, wrongs, lebih) {
  const A = String(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(wrongs.map(String))) { if (seen.has(c) || c === 'NaN' || c === '0') continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const c = String(lebih ? lebih(k) : +ans + k); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([A, ...w]); return { type: 'mcq', q, fig: '', opts, c: opts.indexOf(A) };
}
const CQGEN = {
  faktor: L => {
    if (L === 0) { const n = pick(FGN), f = fgFac(n), non = []; for (let v = 3; v < n / 2 + 2 && non.length < 12; v++) if (n % v) non.push(v); return fgMcq(`Antara berikut, yang manakah faktor bagi ${n}?`, pick(f.slice(2, -1)), non); }
    if (L === 1) { const n = pick([30, 42, 45, 60, 66, 70, 84, 90, 105]), p = [...new Set(fgPf(n))]; return fgMcq(`Antara berikut, yang manakah faktor perdana bagi ${n}?`, pick(p), fgFac(n).filter(v => !fgPrime(v)).concat([11, 13, 17].filter(v => n % v)).slice(0, 9)); }
    const v = pick([36, 48, 60, 72, 84, 90, 100, 120]), d = fgPf(v), g = d.slice(2); return fgMcq(`Pemfaktoran perdana bagi ${v} ialah`, fgPfS(v), [`${d[0] * d[1]} × ${g.join(' × ')}`, fgPfS(v / 2), fgPfS(v * 2), fgPfS(v / d[d.length - 1] * (d[d.length - 1] === 5 ? 3 : 5))]);
  },
  fstb: L => { const ns = L === 2 ? pick(FG3) : L === 1 ? pick([[24, 36], [30, 45], [36, 54], [40, 60], [42, 70], [48, 72], [56, 84], [60, 90]]) : pick([[8, 12], [6, 9], [10, 15], [12, 18], [14, 21], [16, 20], [9, 15]]), g = fgGs(ns); return fgMcq(`FSTB bagi ${fgList(ns)} ialah`, g, [fgLs(ns), Math.min(...ns), g * 2, g / fgPf(g)[0]].filter(v => v !== g)); },
  gstk: L => {
    if (L === 0) { const n = ri(4, 12), k = ri(4, 9); return fgMcq(`Antara berikut, yang manakah gandaan bagi ${n}?`, n * k, [n * k + 1, n * k - 1, n * k + 2, n * k - 2].filter(v => v % n)); }
    const ns = L === 2 ? pick(FG3L) : pick(FG2L.filter(a => a[1] % a[0])), l = fgLs(ns), h = ns.reduce((a, b) => a * b, 1);
    return fgMcq(`GSTK bagi ${fgList(ns)} ialah`, l, [fgGs(ns), l * 2, L === 2 ? ns[0] * ns[1] : h, Math.max(...ns)].filter(v => v !== l), k => l + ns[0] * k);
  }
};
const CQT = { faktor: 'Faktor & faktor perdana', fstb: 'FSTB', gstk: 'Gandaan & GSTK' };
function gq(level) { return CQGEN[pick(Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
