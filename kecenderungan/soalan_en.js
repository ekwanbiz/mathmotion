'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py kecenderungan; jangan sunting dengan tangan. */
/* =================== MIN MOD · SOALAN BAB 12 SUKATAN KECENDERUNGAN MEMUSAT (Tingkatan 2) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "kc" / "KC" supaya tidak bertembung dengan teras.

/* =================== pembantu nombor & statistik =================== */
// nombor kemas: bundar 2 t.p., tiada −0, tanda tolak sebenar
const kcN = x => { let v = Math.round(x * 100) / 100; if (Object.is(v, -0) || Math.abs(v) < 1e-9) v = 0; return (v < 0 ? '−' : '') + String(Math.abs(v)); };
const kcClean = x => Math.abs(Math.round(x * 100) - x * 100) < 1e-7;          // tepat ≤ 2 tempat perpuluhan
const kcL = a => a.map(kcN).join(', ');
const kcSum = a => a.reduce((s, x) => s + x, 0);
const kcSort = a => a.slice().sort((p, q) => p - q);
const kcMean = a => kcSum(a) / a.length;
const kcMed = a => { const s = kcSort(a), n = s.length; return (s[(n - 1) >> 1] + s[n >> 1]) / 2; };
const kcCount = a => { const m = new Map(); a.forEach(x => m.set(x, (m.get(x) || 0) + 1)); return m; };
// senarai mod (kosong jika semua nilai sama kerap)
const kcMod = a => { const m = kcCount(a), mx = Math.max(...m.values()); if ([...m.values()].every(c => c === mx) && m.size > 1) return []; return [...m.keys()].filter(k => m.get(k) === mx).sort((p, q) => p - q); };
const kcModTxt = ms => (ms.length ? ms.map(kcN).join(' and ') : 'no mode');
const kcDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
const kcGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
// rawak: kcRG untuk Latihan Kelas / games, kcRW (berbenih) untuk Lembaran Kerja
const kcRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const kcRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const kcShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kcPlus = a => a.map(kcN).join(' + ');
const kcKel = (a, b) => `${a} – ${b}`;

/* =================== konteks data =================== */
// t(n) → frasa huruf kecil; lo..hi julat nilai; u unit jawapan
const KCCTX = [
  { t: n => `the number of goals scored by a team in ${n} matches`, lo: 0, hi: 6, u: '' },
  { t: n => `the quiz marks of ${n} pupils`, lo: 2, hi: 10, u: '' },
  { t: n => `the number of siblings of ${n} pupils`, lo: 1, hi: 7, u: '' },
  { t: n => `the shoe sizes of ${n} pupils`, lo: 3, hi: 9, u: '' },
  { t: n => `the masses, in kg, of ${n} watermelons`, lo: 2, hi: 9, u: ' kg' },
  { t: n => `the number of hours ${n} pupils play sports in a week`, lo: 1, hi: 12, u: ' hours' },
  { t: n => `the temperatures, in °C, in a town for ${n} days`, lo: 24, hi: 34, u: '°C' },
  { t: n => `the number of books read by ${n} pupils in a month`, lo: 0, hi: 9, u: '' },
  { t: n => `the number of messages received by ${n} pupils in an hour`, lo: 2, hi: 15, u: '' }
];
const KCJCTX = [ // jadual kekerapan / plot titik: [paksi x, perkataan subjek]
  { x: 'Number of siblings', who: 'pupils', lo: 1 },
  { x: 'Quiz marks', who: 'pupils', lo: 3 },
  { x: 'Number of books read', who: 'pupils', lo: 0 },
  { x: 'Number of goals', who: 'matches', lo: 0 },
  { x: 'Shoe size', who: 'pupils', lo: 4 },
  { x: 'Number of cars', who: 'families', lo: 0 }
];
const KCGCTX = [ // data terkumpul: nama pemboleh ubah, unit, subjek, pilihan [saiz kelas, had bawah kelas pertama]
  { x: 'Mass (kg)', nm: 'mass', u: ' kg', who: 'pupils', g: [[5, [30, 35, 40]]] },
  { x: 'Marks', nm: 'marks', u: '', who: 'pupils', g: [[10, [1, 11, 21, 31, 41]], [5, [40, 45, 50, 55]]] },
  { x: 'Time (minutes)', nm: 'time', u: ' minutes', who: 'pupils', g: [[5, [5, 10, 15, 20]], [10, [1, 11, 21]]] },
  { x: 'Height (cm)', nm: 'height', u: ' cm', who: 'plants', g: [[10, [11, 21, 31, 41]], [5, [20, 25, 30]]] },
  { x: 'Age (years)', nm: 'age', u: ' years', who: 'visitors', g: [[10, [1, 11, 21]]] }
];

/* =================== rajah (SVG, warna var(--…)) =================== */
const kcT = (x, y, t, c = 'tx', sz = 16, a = 'middle', w = 700) => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const kcLn = (x1, y1, x2, y2, c = 'mu', w = 2.5, dash) => `<line x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"${dash ? ' stroke-dasharray="7 6"' : ''}/>`;
const kcRect = (x, y, w, h, c = 'bd', fill = 'surf', op = 1, rx = 6) => `<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}" rx="${rx}" style="fill:var(--${fill});fill-opacity:${op};stroke:var(--${c})" stroke-width="2"/>`;
const kcSvg = (w, h, s, label) => `<svg viewBox="0 0 ${Math.round(w)} ${Math.round(h)}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${s}</svg>`;
// cip data
function kcChipsFig(vals, label, hl) {
  const per = Math.min(6, vals.length), rows = Math.ceil(vals.length / per), cw = 48, gap = 8, W = Math.max(320, per * (cw + gap) + 24);
  let s = '';
  vals.forEach((v, i) => {
    const r = Math.floor(i / per), c = i % per, n = Math.min(per, vals.length - r * per), x0 = (W - (n * (cw + gap) - gap)) / 2;
    const on = hl && hl.includes(i);
    s += kcRect(x0 + c * (cw + gap), 14 + r * 52, cw, 42, on ? 'am' : 'bd', on ? 'am' : 'surf', on ? .2 : 1, 9) + kcT(x0 + c * (cw + gap) + cw / 2, 35 + r * 52, kcN(v), 'tx', 18);
  });
  return kcSvg(W, rows * 52 + 20, s, label || 'Set of data');
}
// plot titik
function kcDotFig(data, lo, hi, xl, label, mark) {
  const cnt = kcCount(data), mx = Math.max(...cnt.values()), W = 340, L = 26, R = W - 26, gap = 17;
  const base = 30 + mx * gap, H = base + (xl ? 58 : 34);
  const X = v => L + (v - lo) / (hi - lo) * (R - L);
  let s = kcLn(L - 10, base, R + 10, base, 'mu', 2.5);
  for (let v = lo; v <= hi; v++) s += kcLn(X(v), base - 5, X(v), base + 5, 'mu', 2) + ((hi - lo > 12 && (v - lo) % 2) ? '' : kcT(X(v), base + 19, kcN(v), 'mu', 13, 'middle', 600));
  const k = new Map();
  kcSort(data).forEach(v => { const j = k.get(v) || 0; k.set(v, j + 1); s += `<circle cx="${+X(v).toFixed(1)}" cy="${+(base - 14 - j * gap).toFixed(1)}" r="7" style="fill:var(--${mark && mark.includes(v) ? 'pk' : 'tr'})"/>`; });
  if (xl) s += kcT(W / 2, base + 44, xl, 'mu', 14, 'middle', 600);
  return kcSvg(W, H, s, label || 'Dot plot');
}
// jadual kekerapan mengufuk (x, f)
function kcTabFig(xl, xs, fs, fl = 'Frequency', label, xsTxt) {
  const n = xs.length, c0 = 150, cw = 42, W = c0 + n * cw + 12, H = 92, cell = v => (typeof v === 'string' ? `<tspan style="font-style:italic">${v}</tspan>` : kcN(v));
  let s = kcRect(6, 6, W - 12, 80, 'bd', 'surf', 1, 10) + kcLn(6, 46, W - 6, 46, 'bd', 2) + kcLn(c0, 6, c0, 86, 'bd', 2);
  s += kcT(c0 / 2 + 3, 26, xl, 'tr', 12.5) + kcT(c0 / 2 + 3, 66, fl, 'pa', 13);
  xs.forEach((x, i) => { s += kcT(c0 + cw * i + cw / 2, 26, xsTxt ? xsTxt[i] : kcN(x), 'tx', 15) + kcT(c0 + cw * i + cw / 2, 66, cell(fs[i]), 'tx', 15); if (i) s += kcLn(c0 + cw * i, 6, c0 + cw * i, 86, 'bd', 1); });
  return kcSvg(W, H, s, label || 'Frequency table');
}
// jadual data terkumpul menegak
function kcClassFig(xl, cls, fs, label, extra) {
  const n = cls.length, rh = 30, W = 300, H = (n + 1) * rh + 16;
  let s = kcRect(6, 6, W - 12, H - 12, 'bd', 'surf', 1, 10) + kcLn(W / 2, 6, W / 2, H - 6, 'bd', 2);
  s += kcT(W / 4 + 3, 6 + rh / 2 + 2, xl, 'pu', 14) + kcT(3 * W / 4 - 3, 6 + rh / 2 + 2, extra || 'Frequency', 'pa', 14) + kcLn(6, 6 + rh + 2, W - 6, 6 + rh + 2, 'bd', 2);
  cls.forEach(([a, b], i) => { const y = 6 + rh * (i + 1) + rh / 2 + 4; s += kcT(W / 4 + 3, y, kcKel(a, b), 'tx', 15) + kcT(3 * W / 4 - 3, y, fs[i] === null ? '<tspan style="font-style:italic">p</tspan>' : kcN(fs[i]), 'tx', 15); });
  return kcSvg(W, H, s, label || 'Frequency table of grouped data');
}
// jadual data terkumpul dua kumpulan
function kcClass2Fig(xl, cls, fA, fB, hA, hB) {
  const n = cls.length, rh = 30, W = 330, H = (n + 1) * rh + 16, c1 = 130, c2 = 230;
  let s = kcRect(6, 6, W - 12, H - 12, 'bd', 'surf', 1, 10) + kcLn(c1, 6, c1, H - 6, 'bd', 2) + kcLn(c2, 6, c2, H - 6, 'bd', 2) + kcLn(6, 6 + rh + 2, W - 6, 6 + rh + 2, 'bd', 2);
  s += kcT(c1 / 2 + 3, 23, xl, 'pu', 13) + kcT((c1 + c2) / 2, 23, hA, 'tr', 13) + kcT((c2 + W) / 2 - 3, 23, hB, 'pa', 13);
  cls.forEach(([a, b], i) => { const y = 6 + rh * (i + 1) + rh / 2 + 4; s += kcT(c1 / 2 + 3, y, kcKel(a, b), 'tx', 15) + kcT((c1 + c2) / 2, y, kcN(fA[i]), 'tx', 15) + kcT((c2 + W) / 2 - 3, y, kcN(fB[i]), 'tx', 15); });
  return kcSvg(W, H, s, 'Frequency table of two groups');
}
// carta palang / histogram
function kcBarFig(labels, vals, o) {
  o = o || {};
  const n = labels.length, W = 340, H = 236, L = 44, R = W - 12, T = 22, B = H - 46, mx = Math.max(...vals);
  const st = mx <= 6 ? 1 : mx <= 12 ? 2 : mx <= 30 ? 5 : 10, top = Math.ceil(mx / st) * st + (mx % st === 0 ? st : 0);
  const Y = v => B - v / top * (B - T), cw = (R - L) / n;
  let s = '';
  for (let v = 0; v <= top; v += st) s += kcLn(L, Y(v), R, Y(v), 'grid', 1.2) + kcT(L - 7, Y(v), kcN(v), 'mu', 12, 'end', 600);
  vals.forEach((v, i) => {
    const w = o.hist ? cw : cw * .62, x = L + i * cw + (cw - w) / 2, hl = o.hl === i;
    if (v > 0) s += `<rect x="${+x.toFixed(1)}" y="${+Y(v).toFixed(1)}" width="${+w.toFixed(1)}" height="${+(B - Y(v)).toFixed(1)}" style="fill:var(--${hl ? 'pk' : (o.c || 'tr')});fill-opacity:.8;stroke:var(--nav)" stroke-width="${o.hist ? 1.5 : 0}"/>`;
    s += kcT(L + i * cw + cw / 2, B + 15, labels[i], 'mu', n > 5 ? 11 : 12.5, 'middle', 600);
  });
  s += kcLn(L, B, R, B, 'mu', 2.5) + kcLn(L, B, L, T - 6, 'mu', 2.5);
  if (o.yl) s += kcT(L - 4, T - 12, o.yl, 'mu', 12, 'start', 600);
  if (o.xl) s += kcT((L + R) / 2, H - 10, o.xl, 'mu', 13, 'middle', 600);
  return kcSvg(W, H, s, o.label || (o.hist ? 'Histogram' : 'Bar chart'));
}
// plot batang-dan-daun
function kcStemFig(data, label) {
  const s0 = kcSort(data), st = {}; s0.forEach(v => (st[Math.floor(v / 10)] = st[Math.floor(v / 10)] || []).push(v % 10));
  const lo = Math.floor(s0[0] / 10), hi = Math.floor(s0[s0.length - 1] / 10), rows = hi - lo + 1, H = 58 + rows * 30 + 26, W = Math.max(320, 140 + Math.max(...Object.values(st).map(a => a.length)) * 22);
  let s = kcT(70, 20, 'Stem', 'mu', 13, 'middle', 600) + kcT(170, 20, 'Leaf', 'mu', 13, 'middle', 600) + kcLn(100, 34, 100, 34 + rows * 30, 'mu', 2.5);
  for (let k = lo; k <= hi; k++) { const y = 49 + (k - lo) * 30; s += kcT(70, y, String(k), 'tx', 18); (st[k] || []).forEach((d, j) => { s += kcT(122 + j * 22, y, String(d), 'tx', 18); }); }
  s += kcT(W / 2, H - 14, `Key: ${lo} | ${st[lo][0]} means ${lo * 10 + st[lo][0]}`, 'mu', 13, 'middle', 600);
  return kcSvg(W, H, s, label || 'Stem-and-leaf plot');
}
// kad teks besar (games tanpa rajah lain)
function kcCardFig(lines, label) {
  const W = 340, H = 40 + lines.length * 34;
  let s = kcRect(6, 6, W - 12, H - 12, 'bd', 'surf', 1, 16);
  lines.forEach(([t, c, sz], i) => { s += kcT(W / 2, 38 + i * 34, t, c || 'tx', sz || 19); });
  return kcSvg(W, H, s, label || 'Question information');
}

/* =================== penjana data =================== */
// set data dengan SATU mod (muncul 3 kali, nilai lain ≤ 2 kali)
function kcModeData(r, n, lo, hi) {
  let d, mo;
  do {
    mo = r.i(lo, hi); d = [mo, mo, mo];
    while (d.length < n) { const v = r.i(lo, hi); if (v !== mo && d.filter(x => x === v).length < 2) d.push(v); }
  } while (kcMod(d).length !== 1);
  return { d: kcShuf(r, d), mo };
}
// set data bebas dengan min tepat ≤ 2 t.p. (laraskan nilai terakhir)
function kcMeanData(r, n, lo, hi) {
  let d;
  do {
    d = []; for (let i = 0; i < n; i++) d.push(r.i(lo, hi));
    let k = 0; while (!kcClean(kcMean(d)) && k < 12) { d[n - 1]++; k++; }
  } while (!kcClean(kcMean(d)) || d[n - 1] > hi + 4 || new Set(d).size < 3);
  return kcShuf(r, d);
}
// jadual kekerapan x lo..lo+4 dengan min tepat
function kcFreqData(r, lo, needMed) {
  let xs, fs, data;
  do {
    xs = [0, 1, 2, 3, 4].map(k => lo + k); fs = xs.map(() => r.i(1, 9));
    data = []; xs.forEach((x, i) => { for (let k = 0; k < fs[i]; k++) data.push(x); });
  } while (!kcClean(kcMean(data)) || kcMod(data).length !== 1 || (needMed && false));
  return { xs, fs, data };
}
// data terkumpul: kelas bersaiz w bermula a0, k kelas
function kcGroupData(r, ctx, kk) {
  const [w, a0s] = r.p(ctx.g), k = kk || r.i(4, 5), a0 = r.p(a0s);
  const cls = []; for (let i = 0; i < k; i++) cls.push([a0 + i * w, a0 + i * w + w - 1]);
  let fs, mids, sf, sfx;
  do {
    fs = cls.map(() => r.i(1, 10)); mids = cls.map(([a, b]) => (a + b) / 2);
    sf = kcSum(fs); sfx = kcSum(fs.map((f, i) => f * mids[i]));
  } while (!kcClean(sfx / sf) || fs.filter(f => f === Math.max(...fs)).length !== 1);
  return { w, cls, fs, mids, sf, sfx, mean: sfx / sf, ctx };
}
const kcFxWork = g => [
  `Midpoint, x: ${kcDan(g.mids.map(kcN))}`,
  `Σf = ${kcPlus(g.fs)} = ${g.sf}`,
  `Σfx = ${g.fs.map((f, i) => `${f}(${kcN(g.mids[i])})`).join(' + ')} = ${kcN(g.sfx)}`,
  `Mean = Σfx ÷ Σf = ${kcN(g.sfx)} ÷ ${g.sf} = ${kcN(g.mean)}`
];
// kerja median
function kcMedWork(d) {
  const s = kcSort(d), n = s.length;
  const w = [`Arrange in ascending order: ${kcL(s)}`, `Number of data, n = ${n}`];
  if (n % 2) w.push(`n is odd: the median is the ${(n + 1) / 2}th value = ${kcN(s[(n - 1) / 2])}`);
  else w.push(`n is even: median = average of the ${n / 2}th and ${n / 2 + 1}th values`, `= (${kcN(s[n / 2 - 1])} + ${kcN(s[n / 2])}) ÷ 2 = ${kcN(kcMed(s))}`);
  return w;
}
const kcMeanWork = d => [`Sum = ${kcPlus(d)} = ${kcN(kcSum(d))}`, `Number of data = ${d.length}`, `Mean = ${kcN(kcSum(d))} ÷ ${d.length} = ${kcN(kcMean(d))}`];
function kcModWork(d) {
  const c = kcCount(d), ms = kcMod(d), mx = Math.max(...c.values());
  return [`Count the frequency of each value: ${kcSort([...c.keys()]).map(k => `${kcN(k)} (${c.get(k)})`).join(', ')}`, ms.length ? `The highest frequency is ${mx}, so mode = ${kcModTxt(ms)}` : 'All values are equally frequent, so there is no mode'];
}

/* =================== pernyataan betul / salah =================== */
const KCBS2 = [
  ['If each value in a set of data is added by 5, the mean of the set of data also increases by 5.', true, 'Add the same number to each value: the mode, median and mean increase by that number.'],
  ['If each value in a set of data is multiplied by 2, the median of the set of data does not change.', false, 'Each value is multiplied by 2, so the median is also multiplied by 2.'],
  ['An extreme value affects the mean the most compared to the mode and median.', true, 'The mean uses all the data values, so an extreme value pulls the mean towards it.'],
  ['If 3 is subtracted from each value, the mode of the set of data increases by 3.', false, '3 is subtracted from each value, so the mode also decreases by 3.'],
  ['Adding a data value equal to the mean does not change the mean of the set of data.', true, 'The sum increases by the mean and the number of data increases by 1, so the mean stays the same.'],
  ['If each value is divided by 4, the mean of the set of data is also divided by 4.', true, 'Divide each value by 4, so the mode, median and mean are also divided by 4.'],
  ['Removing a data value that is greater than the mean will increase the mean.', false, 'Removing a data value that is greater than the mean will decrease the mean.'],
  ['An extreme value does not change the mean of a set of data.', false, 'An extreme value changes the mean a lot because the mean uses all the data.']
];
const KCBS3 = [
  ['The midpoint of the class 20 – 29 is 24.5.', true, 'Midpoint = (20 + 29) ÷ 2 = 24.5'],
  ['The modal class is the class with the highest frequency.', true, 'The modal class is the class interval with the highest frequency.'],
  ['The mean of grouped data is calculated using the upper limit of each class.', false, 'The mean of grouped data uses the midpoint of each class.'],
  ['The size of the class interval for the classes 10 – 14, 15 – 19, 20 – 24 is 4.', false, 'Size of the class interval = 15 − 10 = 5.'],
  ['The mean calculated from grouped data is an estimated value.', true, 'The actual value of each data in a class is not known, so the mean is an estimate.'],
  ['In a histogram, the modal class is represented by the tallest bar.', true, 'The tallest bar has the highest frequency.'],
  ['The class intervals in a frequency table can overlap, for example 10 – 20 and 20 – 30.', false, 'Class intervals cannot overlap so that each data is counted only once.'],
  ['Mean of grouped data = Σfx ÷ number of classes.', false, 'Mean = Σfx ÷ Σf, that is the total frequency, not the number of classes.']
];
const KCBS4 = [
  ['The mode is the most suitable measure for categorical data such as favourite colours.', true, 'Categorical data are not numbers, so only the mode can be determined.'],
  ['The mean is the most suitable measure if there is an extreme value.', false, 'An extreme value affects the mean; the median is more suitable.'],
  ['The median is not much affected by an extreme value.', true, 'The median only depends on the position of the value in the middle.'],
  ['The mean uses all the values in a set of data.', true, 'Mean = sum of all values ÷ number of data.'],
  ['The mean can be calculated for shirt size data S, M, L and XL.', false, 'Shirt size is categorical data; only the mode can be determined.'],
  ['The combined mean of two classes is always equal to the average of the two means.', false, 'The combined mean depends on the number of pupils in each class.'],
  ['The median is suitable to represent the house prices in an area that has a few very expensive houses.', true, 'The very expensive houses are extreme values, so the median is more suitable.'],
  ['A set of data always has only one mode.', false, 'A set of data can have more than one mode or no mode.']
];
const KCPILIH = [
  ['A shop owner wants to know the shirt size that sells the most.', 'Mode', 'shirt size is categorical data and the owner wants to know the size bought most often'],
  ['A teacher wants to represent the test marks of 30 pupils. The marks are between 45 and 85 with no extreme value.', 'Mean', 'numerical data with no extreme value and the mean uses all the marks'],
  ['The monthly salaries of 8 workers of a company, including the salary of the manager which is much higher than the other workers.', 'Median', "the manager's salary is an extreme value that affects the mean"],
  ['The most popular car colour in a car park.', 'Mode', 'colour is categorical data'],
  ['The house prices in a housing estate that has a few very expensive bungalows.', 'Median', 'the prices of the very expensive bungalows are extreme values'],
  ['The daily temperatures of a town for a week: 30°C, 31°C, 29°C, 32°C, 30°C, 31°C, 30°C.', 'Mean', 'numerical data with no extreme value'],
  ['The favourite ice cream flavours of Form 2 pupils.', 'Mode', 'flavour is categorical data'],
  ['The running times of 10 participants, with one injured participant taking a very long time.', 'Median', 'the time of the injured participant is an extreme value'],
  ['The masses of 20 eggs that are almost the same as one another.', 'Mean', 'numerical data with no extreme value and the mean uses all the data'],
  ['The brand of smartphone used by the most teachers in a school.', 'Mode', 'brand is categorical data'],
  ['The number of daily visitors to a museum in a month, including one public holiday with very many visitors.', 'Median', 'the number of visitors on the public holiday is an extreme value'],
  ['The heights of 25 seedlings in an experiment that grew uniformly.', 'Mean', 'numerical data with no extreme value']
];

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 12.1.1 Mod, Median dan Min ---------- */
  modS: [
    ({ L }) => ({ q: `Find the mode of the following set of data.<br>${L}` }),
    ({ L, ctx }) => ({ q: `The data below show ${ctx}.<br>${L}<br>State the mode of the data.` }),
    ({ L }) => ({ q: `What is the most frequent value in the set of data ${L}?` }),
    ({ L, mc, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the mode of the data ${L} is ${mc} because the mode appears ${mc} times. Is ${N} correct?` }, salah(N, ans, 'The mode is the data value that appears most often, not the number of times it appears.')); },
    ({ L, ctx }) => ({ q: `${vcap(ctx)} are ${L}. Determine the mode.` })
  ],
  medS: [
    ({ L }) => ({ q: `Find the median of the following set of data.<br>${L}` }),
    ({ L, ctx }) => ({ q: `The data below show ${ctx}.<br>${L}<br>Determine the median of the data.` }),
    ({ L }) => ({ q: `Arrange the following data in ascending order, then state the median.<br>${L}` }),
    ({ L, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the median of the data ${L} is ${wrong}, which is the value in the middle of the list. Is ${N} correct?` }, salah(N, ans, 'The data must be arranged in order first before finding the value in the middle.')); }
  ],
  minS: [
    ({ L }) => ({ q: `Calculate the mean of the following set of data.<br>${L}` }),
    ({ L, ctx }) => ({ q: `The data below show ${ctx}.<br>${L}<br>Calculate the mean of the data.` }),
    ({ L, n }) => ({ q: `Find the mean of the following ${n} numbers: ${L}` }),
    ({ L, n, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} calculated the mean of the data ${L} and got ${wrong}. Is ${N} correct?` }, salah(N, ans, `${N} divided the sum by ${n - 1}. It should be divided by the number of data, which is ${n}.`)); },
    ({ L, ctx }) => ({ q: `${vcap(ctx)} are ${L}. What is the mean?` })
  ],
  plotS: [
    ({ what, who }) => ({ q: `The dot plot below shows data for a number of ${who}. Find the ${what} of the data.` }),
    ({ what }) => ({ q: `Based on the dot plot below, determine the ${what}.` }),
    ({ what, who }) => ({ q: `Each ● in the dot plot below represents one of the ${who}. What is the ${what} of the data?` })
  ],
  jMod: [
    ({ x }) => ({ q: `The frequency table below shows the ${x.toLowerCase()} of a group of pupils. State the mode.` }),
    () => ({ q: 'Based on the frequency table below, what is the mode of the data?' }),
    ({ mf, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the mode of the data in the table below is ${mf}. Is ${N} correct?` }, salah(N, ans, `${mf} is the highest frequency. The mode is the data value that has that frequency.`)); },
    () => ({ q: 'Determine the mode of the data represented by the frequency table below.' })
  ],
  jMin: [
    () => ({ q: 'Calculate the mean of the data in the frequency table below.' }),
    ({ x }) => ({ q: `The frequency table below shows the ${x.toLowerCase()} of a group of pupils. Find the mean.` }),
    () => ({ q: 'Based on the frequency table below, complete: Mean = Σfx ÷ Σf = ___ ÷ ___ = ___' })
  ],
  jMed: [
    () => ({ q: 'Find the median of the data in the frequency table below.' }),
    ({ x }) => ({ q: `The frequency table below shows the ${x.toLowerCase()} of a group of pupils. Determine the median.` }),
    () => ({ q: 'Based on the frequency table below, what is the median of the data?' })
  ],
  cariNilai: [
    ({ Lx, m }) => ({ q: `The mean of the set of data ${Lx} is ${m}. Find the value of x.` }),
    ({ Lx, m, n }) => ({ q: `The ${n} numbers ${Lx} have a mean of ${m}. Calculate the value of x.` }),
    ({ Lk, m, n, u }) => ({ q: `The mean mass of ${n} packets of rice is ${m} kg. The masses of ${n - 1} packets are ${Lk} kg. What is the mass of the last packet?`, ans: undefined, unit: u }),
    ({ Lx, m }) => ({ q: `Given the mean of ${Lx} is ${m}. Determine the value of x.` })
  ],
  k1211: [
    d => ({ q: d.q0, ans: d.a0, work: d.w0 }),
    d => ({ q: d.q1, ans: d.a1, work: d.w1 }),
    d => ({ q: d.q2, ans: d.a2, work: d.w2 })
  ],

  /* ---------- 12.1.2 Kesan Perubahan Data ---------- */
  tambahK: [
    ({ mo, me, mn, opTxt }) => ({ q: `The mode, median and mean of a set of data are ${mo}, ${me} and ${mn} respectively. If each value is ${opTxt}, find the new mode, median and mean.` }),
    ({ mo, me, mn, opTxt }) => ({ q: `A set of data has a mode of ${mo}, a median of ${me} and a mean of ${mn}. Each data value is ${opTxt}. State the new mode, median and mean.` }),
    ({ mo, me, mn, k, add }) => ({ q: add ? `The mode, median and mean of the marks of a quiz are ${mo}, ${me} and ${mn}. The teacher gives a bonus of ${k} marks to each pupil. Find the new mode, median and mean of the marks.` : `The mode, median and mean of the prices of several types of books are RM${mo}, RM${me} and RM${mn}. During a sale, the price of each book is reduced by RM${k}. Find the new mode, median and mean of the prices.`, ans: undefined }),
    ({ mo, me, mn, opTxt, ans }) => { const N = vnama(); return Object.assign({ q: `A set of data has a mode of ${mo}, a median of ${me} and a mean of ${mn}. Each value is ${opTxt}. ${N} says the mode, median and mean do not change. Is ${N} correct?` }, salah(N, ans, 'When each value is added or subtracted by the same number, the mode, median and mean also change by that number.')); }
  ],
  darabK: [
    ({ mo, me, mn, opTxt }) => ({ q: `The mode, median and mean of a set of data are ${mo}, ${me} and ${mn} respectively. If each value is ${opTxt}, find the new mode, median and mean.` }),
    ({ mo, me, mn, opTxt }) => ({ q: `Each value in a set of data is ${opTxt}. Before that, mode = ${mo}, median = ${me} and mean = ${mn}. Determine the new mode, median and mean.` }),
    ({ L, opTxt, k, mul }) => ({ q: `Original data: ${L}. Each value is ${opTxt}. Without listing the new data, find the new mean and median.` }),
    ({ mo, me, mn, k, mul }) => ({ q: mul ? `The mode, median and mean of the marks of a quiz are ${mo}, ${me} and ${mn}. The teacher multiplies each mark by ${k} to change it into an examination mark. Find the new mode, median and mean of the marks.` : `The mode, median and mean of the masses of several sacks of fertiliser are ${mo} kg, ${me} kg and ${mn} kg. Each sack is divided equally into ${k} small bags. Find the mode, median and mean of the mass of a small bag.` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `State whether the following statement is true or false: "${s}"`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => ({ q: `True or false? ${s}`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => { const N = vnama(); return { q: `${N} says, "${s}" Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; }
  ],
  tambahData: [
    ({ n, m, x }) => ({ q: `The mean of ${n} numbers is ${m}. The number ${x} is added to the set. Find the new mean.` }),
    ({ n, m, x }) => ({ q: `The mean mark of ${n} pupils is ${m}. A new pupil with a mark of ${x} joins the group. Calculate the new mean mark.` }),
    ({ n, m, x }) => ({ q: `The mean mass of ${n} boxes of books is ${m} kg. Another box with a mass of ${x} kg is added. What is the new mean mass?` })
  ],
  buangData: [
    ({ n, m, m2 }) => ({ q: `The mean of ${n} numbers is ${m}. When one number is removed, the mean of the remaining numbers is ${m2}. Find the number removed.` }),
    ({ n, m, m2 }) => ({ q: `The mean age of ${n} members of a club is ${m} years. One member leaves and the mean age of the remaining members becomes ${m2} years. What is the age of the member who left?` }),
    ({ n, m, m2 }) => ({ q: `The mean score of ${n} players is ${m}. After the score of one player is cancelled, the mean score becomes ${m2}. What is the score cancelled?` })
  ],
  ekstrem: [
    ({ L, X }) => ({ q: `Data: ${L}. The value ${X} is added to the set of data. Calculate the mean and median before and after ${X} is added. Which measure is more affected?` }),
    ({ L, X }) => ({ q: `The times, in minutes, taken by several pupils to walk to school are ${L}. Another pupil takes ${X} minutes. Compare the mean and median before and after the data ${X} is added.` }),
    ({ L, X }) => ({ q: `An extreme value, ${X}, is added to the set of data ${L}. Find the new mean and median, and state the measure that is more affected.` })
  ],
  k1212: [
    d => ({ q: d.q0, ans: d.a0, work: d.w0 }),
    d => ({ q: d.q1, ans: d.a1, work: d.w1 }),
    d => ({ q: d.q2, ans: d.a2, work: d.w2 })
  ],

  /* ---------- 12.1.3 Data Terkumpul ---------- */
  titikTengah: [
    ({ a, b }) => ({ q: `Find the midpoint of the class interval ${kcKel(a, b)}.` }),
    ({ a, b, nm }) => ({ q: `In a frequency table of ${nm}, one of the classes is ${kcKel(a, b)}. Calculate the midpoint of the class.` }),
    ({ a, b, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the midpoint of the class ${kcKel(a, b)} is ${kcN(b - a)}. Is ${N} correct?` }, salah(N, ans, `${N} subtracted the lower limit from the upper limit. Midpoint = (lower limit + upper limit) ÷ 2.`)); },
    ({ a, b }) => ({ q: `Complete: Midpoint of the class ${kcKel(a, b)} = (${a} + ${b}) ÷ 2 = ___` }),
    ({ a, b, w }) => ({ q: `The classes in a table are ${kcKel(a, b)}, ${kcKel(a + w, b + w)}, ${kcKel(a + 2 * w, b + 2 * w)}. State the size of the class interval and the midpoint of the class ${kcKel(a, b)}.`, ans: `Size of the class interval = ${w}, midpoint = ${kcN((a + b) / 2)}`, work: [`Size of the class interval = ${a + w} − ${a} = ${w}`, `Midpoint = (${a} + ${b}) ÷ 2 = ${kcN((a + b) / 2)}`] })
  ],
  kelasMod: [
    ({ nm, who }) => ({ q: `The frequency table below shows the ${nm} of a group of ${who}. State the modal class.` }),
    () => ({ q: 'Based on the frequency table below, determine the modal class.' }),
    ({ mf, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the modal class of the data in the table below is ${mf}. Is ${N} correct?` }, salah(N, ans, `${mf} is the highest frequency. The modal class is the class interval that has that frequency.`)); },
    () => ({ q: 'What is the modal class of the grouped data below?' })
  ],
  kelasModH: [
    ({ nm, who }) => ({ q: `The histogram below shows the ${nm} of a group of ${who}. State the modal class.` }),
    () => ({ q: 'Based on the histogram below, determine the modal class.' }),
    ({ who }) => ({ q: `The histogram below represents data for a number of ${who}. Which class is the modal class?` })
  ],
  minTerkumpul: [
    ({ nm, who }) => ({ q: `The frequency table below shows the ${nm} of a group of ${who}. Calculate the mean ${nm}.` }),
    () => ({ q: 'Calculate the estimated mean of the grouped data in the table below.' }),
    () => ({ q: 'By using the midpoint of each class, find the mean of the data in the table below.' }),
    ({ nm }) => ({ q: `Find the mean ${nm} based on the frequency table below.` })
  ],
  kiraF: [
    ({ L, nm, who, cls }) => ({ q: `The data below show the ${nm} of ${who}.<br>${L}<br>By using the classes ${kcDan(cls.map(c => kcKel(c[0], c[1])))}, construct a frequency table. State the frequency of each class.` }),
    ({ L, cls }) => ({ q: `Group the following data into the classes ${kcDan(cls.map(c => kcKel(c[0], c[1])))}, then state the frequency of each class and the modal class.<br>${L}` }),
    ({ L, cls }) => ({ q: `Tally the following data using the classes ${kcDan(cls.map(c => kcKel(c[0], c[1])))}. What is the frequency of each class?<br>${L}` })
  ],
  k1213: [
    d => ({ q: d.q0, ans: d.a0, work: d.w0 }),
    d => ({ q: d.q1, ans: d.a1, work: d.w1 }),
    d => ({ q: d.q2, ans: d.a2, work: d.w2 })
  ],

  /* ---------- 12.1.4 Memilih Sukatan ---------- */
  pilih: [
    ({ sc }) => ({ q: `${sc} Which measure of central tendency is the most suitable to use? Justify your answer.` }),
    ({ sc }) => ({ q: `${sc} Choose the most suitable measure (mode, median or mean) and give a reason.` }),
    ({ sc, wrongM, ans }) => { const N = vnama(); return Object.assign({ q: `${sc} ${N} says the ${wrongM.toLowerCase()} is the most suitable measure. Is ${N} correct?` }, salah(N, ans, `The ${wrongM.toLowerCase()} is less suitable for this situation.`)); }
  ],
  batangDaun: [
    ({ what }) => ({ q: `The stem-and-leaf plot below shows the test marks of a group of pupils. Find the ${what}.` }),
    ({ what }) => ({ q: `Based on the stem-and-leaf plot below, determine the ${what} of the data.` }),
    ({ what, n }) => ({ q: `The stem-and-leaf plot below represents ${n} data. What is the ${what}?` })
  ],
  ekstremPilih: [
    ({ L, u }) => ({ q: `The data below show the daily wages${u} of several workers: ${L}. Calculate the mean and median. Which measure is more suitable to represent the data? Justify.` }),
    ({ L }) => ({ q: `For the set of data ${L}, find the mean and median. Then, choose the more suitable measure to represent the data and give a reason.` }),
    ({ L }) => ({ q: `The prices, in RM thousand, of several houses in a housing estate are ${L}. Which measure, the mean or the median, is more suitable to represent the house prices? Show your calculations.` })
  ],
  sasaran: [
    ({ n, m, T }) => ({ q: `The mean mark of ${n} tests of a pupil is ${m}. What mark does he need to obtain in test ${n + 1} so that the mean of the ${n + 1} tests becomes ${T}?` }),
    ({ n, m, T }) => ({ q: `A basketball team scored a mean of ${m} points in ${n} matches. How many points need to be scored in the next match so that the mean becomes ${T} points?` }),
    ({ n, m, T }) => ({ q: `The mean sales of a stall for ${n} days is RM${m}. What are the sales on day ${n + 1} so that the mean sales for the ${n + 1} days become RM${T}?`, rm: true })
  ],
  gabungan: [
    ({ na, ma, nb, mb }) => ({ q: `The mean mark of ${na} pupils of Class A is ${ma} and the mean mark of ${nb} pupils of Class B is ${mb}. Find the mean mark of all the pupils in both classes.` }),
    ({ na, ma, nb, mb }) => ({ q: `A group of ${na} boys has a mean mass of ${ma} kg and a group of ${nb} girls has a mean mass of ${mb} kg. Calculate the mean mass of all of them.` }),
    ({ na, ma, nb, mb, ans }) => { const N = vnama(); return Object.assign({ q: `The mean mark of ${na} pupils is ${ma} and the mean mark of ${nb} other pupils is ${mb}. ${N} says the mean mark of all the pupils is ${kcN((ma + mb) / 2)}. Is ${N} correct?` }, salah(N, ans, 'The numbers of pupils in the two groups are not the same, so the combined mean is not the average of the two means.')); }
  ],
  k1214: [
    d => ({ q: d.q0, ans: d.a0, work: d.w0 }),
    d => ({ q: d.q1, ans: d.a1, work: d.w1 }),
    d => ({ q: d.q2, ans: d.a2, work: d.w2 })
  ]
};

/* =================== penjana soalan =================== */
const KC = {};
/* ---------- 12.1.1 ---------- */
KC.modS = r => {
  const c = r.p(KCCTX), n = r.i(7, 10);
  let D; do { D = kcModeData(r, n, c.lo, c.hi); } while (D.mo === 3);
  return GEN_LQ('modS', { L: kcL(D.d), ctx: c.t(n), mc: 3, ans: kcN(D.mo) + c.u, work: kcModWork(D.d) });
};
KC.medS = (r, k) => {
  const c = r.p(KCCTX), n = k == null ? r.i(5, 10) : (k % 2 ? r.p([6, 8, 10]) : r.p([5, 7, 9]));
  let d, wrong;
  do {
    d = []; for (let i = 0; i < n; i++) d.push(r.i(c.lo, c.hi));
    wrong = (d[(n - 1) >> 1] + d[n >> 1]) / 2;
  } while (wrong === kcMed(d) || new Set(d).size < 4);
  return GEN_LQ('medS', { L: kcL(d), ctx: c.t(n), wrong: kcN(wrong), ans: kcN(kcMed(d)) + c.u, work: kcMedWork(d) });
};
KC.minS = r => {
  const c = r.p(KCCTX), n = r.i(4, 8), d = kcMeanData(r, n, c.lo, c.hi);
  return GEN_LQ('minS', { L: kcL(d), n, ctx: c.t(n), wrong: kcN(kcSum(d) / (n - 1)), ans: kcN(kcMean(d)) + c.u, work: kcMeanWork(d) });
};
KC.plotS = (r, k) => {
  const c = r.p(KCJCTX), lo = Math.max(c.lo, 1), hi = lo + r.i(7, 8), n = r.i(9, 12);
  let d; do { d = kcModeData(r, n, lo, hi).d; } while (!kcClean(kcMean(d)) || kcCount(d).get(kcMod(d)[0]) > 5);
  const what = ['mode', 'median', 'mean'][k == null ? r.i(0, 2) : k % 3];
  const work = ['Count the number of dots: n = ' + n].concat(what === 'mode' ? kcModWork(d).slice(1) : what === 'median' ? kcMedWork(d).slice(2) : kcMeanWork(d));
  const ans = what === 'mode' ? kcModTxt(kcMod(d)) : what === 'median' ? kcN(kcMed(d)) : kcN(kcMean(d));
  return GEN_LQ('plotS', { what, who: c.who, ans, work }, { fig: kcDotFig(d, lo, hi, c.x, `Dot plot of ${c.x.toLowerCase()}`) });
};
KC.jMod = r => {
  const c = r.p(KCJCTX); let F;
  do { F = kcFreqData(r, c.lo); } while (F.xs.includes(Math.max(...F.fs)));
  const mo = kcMod(F.data), mf = Math.max(...F.fs);
  return GEN_LQ('jMod', { x: c.x, mf, ans: kcModTxt(mo), work: [`The highest frequency is ${mf}.`, `The value with a frequency of ${mf} is ${kcModTxt(mo)}, so mode = ${kcModTxt(mo)}.`] }, { fig: kcTabFig(c.x, F.xs, F.fs) });
};
KC.jMin = r => {
  const c = r.p(KCJCTX), F = kcFreqData(r, c.lo), sf = kcSum(F.fs), sfx = kcSum(F.xs.map((x, i) => x * F.fs[i]));
  return GEN_LQ('jMin', { x: c.x, ans: kcN(sfx / sf), work: [`Σf = ${kcPlus(F.fs)} = ${sf}`, `Σfx = ${F.xs.map((x, i) => `${x}(${F.fs[i]})`).join(' + ')} = ${sfx}`, `Mean = ${sfx} ÷ ${sf} = ${kcN(sfx / sf)}`] }, { fig: kcTabFig(c.x, F.xs, F.fs) });
};
KC.jMed = r => {
  const c = r.p(KCJCTX), F = kcFreqData(r, c.lo), n = F.data.length, cum = []; let t = 0;
  F.fs.forEach(f => { t += f; cum.push(t); });
  const s = kcSort(F.data), med = kcMed(s);
  const pos = n % 2 ? `the ${(n + 1) / 2}th value` : `the average of the ${n / 2}th and ${n / 2 + 1}th values`;
  const work = [`Σf = ${n}, so the median is ${pos}.`, `Cumulative frequencies: ${cum.join(', ')}`];
  if (n % 2) work.push(`The ${(n + 1) / 2}th value is ${kcN(s[(n - 1) / 2])}`);
  else work.push(`The ${n / 2}th value = ${kcN(s[n / 2 - 1])}, the ${n / 2 + 1}th value = ${kcN(s[n / 2])}`, `Median = ${kcN(med)}`);
  return GEN_LQ('jMed', { x: c.x, ans: kcN(med), work }, { fig: kcTabFig(c.x, F.xs, F.fs) });
};
KC.cariNilai = r => {
  let n, d, m, x, j;
  do { n = r.i(4, 7); m = r.i(5, 15); d = []; for (let i = 0; i < n - 1; i++) d.push(r.i(m - 5, m + 6)); x = m * n - kcSum(d); } while (x < 1 || x > m + 10 || d.includes(x));
  j = r.i(0, n - 1); const full = d.slice(); full.splice(j, 0, 'x');
  const Lx = full.map(v => (v === 'x' ? 'x' : kcN(v))).join(', ');
  const v = vq('cariNilai', { Lx, Lk: kcL(d), m, n });
  const isKg = /beras/.test(v.q);
  return { q: v.q, ans: isKg ? `${x} kg` : `x = ${x}`, work: [`Sum = mean × number of data = ${m} × ${n} = ${m * n}`, `${kcPlus(d)} + ${isKg ? 'last mass' : 'x'} = ${m * n}`, `${kcSum(d)} + ${isKg ? 'last mass' : 'x'} = ${m * n}`, `${isKg ? 'Last mass' : 'x'} = ${m * n} − ${kcSum(d)} = ${x}${isKg ? ' kg' : ''}`] };
};
KC.k1211 = (r, k) => {
  // (0) kekerapan tidak diketahui daripada min
  let xs, fs, p, j, m, sf, sfx;
  do { xs = [1, 2, 3, 4, 5]; fs = xs.map(() => r.i(1, 8)); j = r.i(0, 4); p = r.i(2, 9); fs[j] = p; sf = kcSum(fs); sfx = kcSum(xs.map((x, i) => x * fs[i])); m = sfx / sf; }
  while (!kcClean(m) || Math.abs(xs[j] - m) < 1e-9 || Number.isInteger(m) === false && r.f() < .5);
  const S0 = sfx - p * xs[j], N0 = sf - p;
  const d = {
    f0: kcTabFig('Number of books', xs, fs.map((f, i) => (i === j ? 'p' : f)), 'Frequency', 'Frequency table with frequency p'),
    q0: `The frequency table below shows the number of books read by a group of pupils. Given the mean number of books is ${kcN(m)}, find the value of p.`,
    a0: `p = ${p}`,
    w0: [`Σf = ${N0} + p`, `Σfx = ${S0} + ${xs[j]}p`, `(${S0} + ${xs[j]}p) ÷ (${N0} + p) = ${kcN(m)}`, `${S0} + ${xs[j]}p = ${kcN(m * N0)} + ${kcN(m)}p`, `${kcN(xs[j] - m)}p = ${kcN(m * N0 - S0)}`, `p = ${p}`]
  };
  // (1) set data algebra x, x+a, ...
  let off, x0, M;
  do { off = [0, r.i(1, 3), r.i(4, 6), r.i(7, 9), r.i(10, 14)]; x0 = r.i(3, 15); M = kcSum(off.map(o => x0 + o)) / 5; } while (!Number.isInteger(M));
  const terms = off.map(o => (o ? `x + ${o}` : 'x'));
  d.q1 = `The mean of the set of data ${terms.join(', ')} is ${M}. Find the value of x, then determine the median of the set of data.`;
  d.a1 = `x = ${x0}, median = ${x0 + off[2]}`;
  d.w1 = [`Sum = 5x + ${kcSum(off)}`, `(5x + ${kcSum(off)}) ÷ 5 = ${M}`, `5x + ${kcSum(off)} = ${5 * M}`, `5x = ${5 * M - kcSum(off)}, x = ${x0}`, `Data: ${kcL(off.map(o => x0 + o))}`, `Median = the 3rd value = ${x0 + off[2]}`];
  // (2) plot titik: tambah satu murid supaya min menjadi nombor bulat
  let dd, add;
  do { dd = kcModeData(r, r.i(7, 9), 2, 9).d; add = (Math.floor(kcMean(dd)) + 1) * (dd.length + 1) - kcSum(dd); } while (Number.isInteger(kcMean(dd)) || add < 1 || add > 10);
  const M2 = (kcSum(dd) + add) / (dd.length + 1);
  d.q2 = `The dot plot below shows the quiz marks of ${dd.length} pupils. Another pupil takes the quiz and the mean mark of all the pupils becomes ${M2}. (a) Find the mode and median of the ${dd.length} pupils. (b) What is the mark of the new pupil?`;
  d.f2 = kcDotFig(dd, 1, 10, 'Quiz marks');
  d.a2 = `(a) Mode = ${kcModTxt(kcMod(dd))}, median = ${kcN(kcMed(dd))} (b) ${add}`;
  d.w2 = [`(a) ${kcModWork(dd)[1]}`].concat(kcMedWork(dd).slice(1).map(w => '(a) ' + w), [`(b) Original sum = ${kcSum(dd)}`, `New sum = ${M2} × ${dd.length + 1} = ${M2 * (dd.length + 1)}`, `Mark of the new pupil = ${M2 * (dd.length + 1)} − ${kcSum(dd)} = ${add}`]);
  const kk = (k == null ? r.i(0, 2) : k) % 3, v = QV.k1211[kk](d);
  return { q: v.q, ans: v.ans, work: v.work, fig: d['f' + kk] || '' };
};

/* ---------- 12.1.2 ---------- */
// statistik permulaan yang kemas
function kcStats(r, half) {
  const mo = r.i(4, 20), me = mo + r.i(-2, 4) + (half && r.f() < .5 ? .5 : 0), mn = me + r.p([-1.5, -1, -.5, .5, 1, 1.5, 2, 2.5]);
  return { mo, me, mn };
}
KC.tambahK = (r, i) => {
  const add = i == null ? r.f() < .55 : i % 2 === 0, k = r.i(2, 9);
  let s; do { s = kcStats(r, true); } while (!add && Math.min(s.mo, s.me, s.mn) - k < 1);
  const sg = add ? 1 : -1, opTxt = add ? `added by ${k}` : `subtracted by ${k}`;
  const nm = [s.mo + sg * k, s.me + sg * k, s.mn + sg * k].map(kcN);
  const v = vq('tambahK', { mo: kcN(s.mo), me: kcN(s.me), mn: kcN(s.mn), k, add, opTxt, ans: `Mode = ${nm[0]}, median = ${nm[1]}, mean = ${nm[2]}` });
  const rm = /RM/.test(v.q);
  return { q: v.q, ans: rm ? `Mode = RM${nm[0]}, median = RM${nm[1]}, mean = RM${nm[2]}` : (v.ans || `Mode = ${nm[0]}, median = ${nm[1]}, mean = ${nm[2]}`), work: (/do not change/.test(v.q) ? ['When each value is added or subtracted by the same number, the mode, median and mean also change by that number.'] : []).concat([`Each value is ${opTxt}, so each measure is ${opTxt}.`, `Mode = ${kcN(s.mo)} ${add ? '+' : '−'} ${k} = ${nm[0]}`, `Median = ${kcN(s.me)} ${add ? '+' : '−'} ${k} = ${nm[1]}`, `Mean = ${kcN(s.mn)} ${add ? '+' : '−'} ${k} = ${nm[2]}`]) };
};
KC.darabK = (r, i) => {
  const mul = i == null ? r.f() < .55 : i % 2 === 0, k = mul ? r.i(2, 5) : r.p([2, 4, 5, 10]);
  let s; do { s = kcStats(r, mul); } while (!mul && ![s.mo, s.me, s.mn].every(v => kcClean(v / k)));
  const f = v => (mul ? v * k : v / k), sym = mul ? '×' : '÷', opTxt = mul ? `multiplied by ${k}` : `divided by ${k}`;
  // data asal untuk varian senarai
  let d; do { d = kcMeanData(r, 5, 2, 12); } while (!kcClean(kcMean(d) / k) || !kcClean(kcMed(d) / k));
  const v = vq('darabK', { mo: kcN(s.mo), me: kcN(s.me), mn: kcN(s.mn), k, mul, opTxt, L: kcL(d) });
  if (/Data asal/.test(v.q)) {
    return { q: v.q, ans: `Mean = ${kcN(f(kcMean(d)))}, median = ${kcN(f(kcMed(d)))}`, work: [`Original mean = ${kcN(kcSum(d))} ÷ 5 = ${kcN(kcMean(d))}`, `Original median = ${kcN(kcMed(d))} (arranged: ${kcL(kcSort(d))})`, `New mean = ${kcN(kcMean(d))} ${sym} ${k} = ${kcN(f(kcMean(d)))}`, `New median = ${kcN(kcMed(d))} ${sym} ${k} = ${kcN(f(kcMed(d)))}`] };
  }
  const u = /baja/.test(v.q) ? ' kg' : '';
  const nm = [s.mo, s.me, s.mn].map(v2 => kcN(f(v2)) + u);
  return { q: v.q, ans: `Mode = ${nm[0]}, median = ${nm[1]}, mean = ${nm[2]}`, work: [`Each value is ${opTxt}, so the mode, median and mean are also ${opTxt}.`, `Mode = ${kcN(s.mo)} ${sym} ${k} = ${nm[0]}`, `Median = ${kcN(s.me)} ${sym} ${k} = ${nm[1]}`, `Mean = ${kcN(s.mn)} ${sym} ${k} = ${nm[2]}`] };
};
KC.bs = (r, list, k) => { const [s, ok, why] = k == null ? r.p(list) : list[k % list.length]; return GEN_LQ('bs', { s, ok, work: [why] }); };
KC.tambahData = r => {
  let n, m, M, x; do { n = r.i(4, 9); m = r.i(5, 20); M = m + r.p([-2, -1, 1, 2, 3]); x = M * (n + 1) - n * m; } while (x < 1);
  return GEN_LQ('tambahData', { n, m, x, ans: kcN(M), work: [`Original sum = ${n} × ${m} = ${n * m}`, `New sum = ${n * m} + ${x} = ${n * m + x}`, `New mean = ${n * m + x} ÷ ${n + 1} = ${kcN(M)}`] });
};
KC.buangData = r => {
  let n, m, m2, x; do { n = r.i(5, 10); m = r.i(8, 40); m2 = m + r.p([-3, -2, -1, 1, 2]); x = n * m - (n - 1) * m2; } while (x < 1);
  return GEN_LQ('buangData', { n, m, m2, ans: kcN(x), work: [`Original sum = ${n} × ${m} = ${n * m}`, `Sum after removal = ${n - 1} × ${m2} = ${(n - 1) * m2}`, `Value removed = ${n * m} − ${(n - 1) * m2} = ${x}`] });
};
KC.ekstrem = r => {
  let d, X;
  do {
    const n = r.i(4, 5); d = kcMeanData(r, n, 5, 15);
    X = r.i(5, 8) * Math.max(...d); let t = 0; while (!kcClean((kcSum(d) + X) / (d.length + 1)) && t < 10) { X++; t++; }
  } while (!kcClean((kcSum(d) + X) / (d.length + 1)) || !kcClean(kcMean(d)));
  const e = d.concat([X]), m0 = kcMean(d), m1 = kcMean(e), d0 = kcMed(d), d1 = kcMed(e);
  return GEN_LQ('ekstrem', { L: kcL(d), X, ans: `Mean: ${kcN(m0)} → ${kcN(m1)}; median: ${kcN(d0)} → ${kcN(d1)}. The mean is more affected.`, work: [`Before: mean = ${kcN(kcSum(d))} ÷ ${d.length} = ${kcN(m0)}, median = ${kcN(d0)}`, `After: mean = ${kcN(kcSum(e))} ÷ ${e.length} = ${kcN(m1)}`, `Arranged: ${kcL(kcSort(e))}, median = ${kcN(d1)}`, `The mean changes by ${kcN(m1 - m0)}, the median only changes by ${kcN(d1 - d0)}.`] });
};
KC.k1212 = (r, k) => {
  const d = {};
  // (0) data tersalah catat
  let n, m, a, b, M; do { n = r.i(6, 10); m = r.i(12, 30); a = r.i(10, 40); b = a + r.p([-9, -6, 6, 9, 10, 12, 15]); M = (n * m - b + a) / n; } while (!kcClean(M) || b < 1);
  d.q0 = `The mean mark of ${n} pupils was calculated as ${m}. Later, it was found that a mark of ${a} had been wrongly recorded as ${b}. Find the correct mean mark.`;
  d.a0 = kcN(M);
  d.w0 = [`Sum calculated = ${n} × ${m} = ${n * m}`, `Correct sum = ${n * m} − ${b} + ${a} = ${n * m - b + a}`, `Correct mean = ${n * m - b + a} ÷ ${n} = ${kcN(M)}`];
  // (1) dua data ditambah
  let n1, m1, M1, p, q; do { n1 = r.i(5, 10); m1 = r.i(10, 25); M1 = m1 + r.p([-1, 1, 2]); p = r.i(5, 30); q = M1 * (n1 + 2) - n1 * m1 - p; } while (q < 1 || q === p);
  d.q1 = `The mean of ${n1} numbers is ${m1}. When two numbers, ${p} and y, are added, the mean of the ${n1 + 2} numbers becomes ${M1}. Find the value of y.`;
  d.a1 = `y = ${q}`;
  d.w1 = [`Original sum = ${n1} × ${m1} = ${n1 * m1}`, `New sum = ${n1 + 2} × ${M1} = ${(n1 + 2) * M1}`, `${p} + y = ${(n1 + 2) * M1} − ${n1 * m1} = ${(n1 + 2) * M1 - n1 * m1}`, `y = ${q}`];
  // (2) darab kemudian tolak
  const s = { mo: r.i(4, 12), me: 0, mn: 0 }; s.me = s.mo + r.i(1, 3); s.mn = s.me + r.p([.5, 1, 1.5, 2]);
  const A = r.i(2, 4), Bv = r.i(1, 6), f = v => v * A - Bv;
  d.q2 = `The mode, median and mean of a set of data are ${kcN(s.mo)}, ${kcN(s.me)} and ${kcN(s.mn)} respectively. Each value in the set of data is multiplied by ${A} and then subtracted by ${Bv}. Find the new mode, median and mean.`;
  d.a2 = `Mode = ${kcN(f(s.mo))}, median = ${kcN(f(s.me))}, mean = ${kcN(f(s.mn))}`;
  d.w2 = [`Each measure is multiplied by ${A} and then subtracted by ${Bv}.`, `Mode = ${kcN(s.mo)} × ${A} − ${Bv} = ${kcN(f(s.mo))}`, `Median = ${kcN(s.me)} × ${A} − ${Bv} = ${kcN(f(s.me))}`, `Mean = ${kcN(s.mn)} × ${A} − ${Bv} = ${kcN(f(s.mn))}`];
  const v = QV.k1212[(k == null ? r.i(0, 2) : k) % 3](d);
  return { q: v.q, ans: v.ans, work: v.work };
};

/* ---------- 12.1.3 ---------- */
KC.titikTengah = r => {
  const w = r.p([5, 10]), a = w === 5 ? r.p([15, 20, 25, 30, 35, 40, 45, 50, 55, 60]) + r.p([0, 1]) : r.p([10, 20, 30, 40, 50, 60]) + r.p([0, 1]), b = a + w - 1;
  const c = r.p(KCGCTX);
  return GEN_LQ('titikTengah', { a, b, w, nm: c.nm, ans: kcN((a + b) / 2), work: ['Midpoint = (lower limit + upper limit) ÷ 2', `= (${a} + ${b}) ÷ 2`, `= ${kcN((a + b) / 2)}`] });
};
KC.kelasMod = r => {
  const c = r.p(KCGCTX), g = kcGroupData(r, c), mf = Math.max(...g.fs), j = g.fs.indexOf(mf), ans = kcKel(...g.cls[j]) + c.u;
  return GEN_LQ('kelasMod', { nm: c.nm, who: c.who, mf, ans, work: [`The highest frequency is ${mf}.`, `The class with a frequency of ${mf} is ${kcKel(...g.cls[j])}.`] }, { fig: kcClassFig(c.x, g.cls, g.fs) });
};
KC.kelasModH = r => {
  const c = r.p(KCGCTX), g = kcGroupData(r, c), mf = Math.max(...g.fs), j = g.fs.indexOf(mf), ans = kcKel(...g.cls[j]) + c.u;
  return GEN_LQ('kelasModH', { nm: c.nm, who: c.who, ans, work: [`The tallest bar represents a frequency of ${mf}.`, `Modal class = ${kcKel(...g.cls[j])}`] }, { fig: kcBarFig(g.cls.map(([a, b]) => `${a}–${b}`), g.fs, { hist: true, c: 'pu', xl: c.x, yl: 'Frequency', label: `Histogram of ${c.nm}` }), figAns: kcBarFig(g.cls.map(([a, b]) => `${a}–${b}`), g.fs, { hist: true, c: 'pu', hl: j, xl: c.x, yl: 'Frequency', label: `Histogram of ${c.nm}, modal class highlighted` }) });
};
KC.minTerkumpul = r => {
  const c = r.p(KCGCTX), g = kcGroupData(r, c);
  return GEN_LQ('minTerkumpul', { nm: c.nm, who: c.who, ans: kcN(g.mean) + c.u, work: kcFxWork(g) }, { fig: kcClassFig(c.x, g.cls, g.fs) });
};
KC.kiraF = r => {
  const c = r.p(KCGCTX), [w, a0s] = r.p(c.g), a0 = r.p(a0s), k = 4;
  const cls = []; for (let i = 0; i < k; i++) cls.push([a0 + i * w, a0 + i * w + w - 1]);
  let d, fs;
  do { const n = r.i(14, 18); d = []; for (let i = 0; i < n; i++) d.push(r.i(a0, a0 + k * w - 1)); fs = cls.map(([a, b]) => d.filter(v => v >= a && v <= b).length); } while (fs.some(f => f === 0) || fs.filter(f => f === Math.max(...fs)).length !== 1);
  const j = fs.indexOf(Math.max(...fs));
  const v = vq('kiraF', { L: kcL(d), nm: c.nm, who: `${d.length} ${c.who}`, cls });
  const ft = cls.map(([a, b], i) => `${kcKel(a, b)}: ${fs[i]}`).join('; ');
  return { q: v.q, ans: /modal class/.test(v.q) ? `${ft}. Modal class = ${kcKel(...cls[j])}` : ft, work: cls.map(([a, b], i) => `${kcKel(a, b)}: ${kcL(kcSort(d.filter(x => x >= a && x <= b)))} → ${fs[i]}`).concat([`Check: ${kcPlus(fs)} = ${d.length} data`]) };
};
KC.k1213 = (r, k) => {
  const d = {};
  // (0) kekerapan p daripada min
  let g, j, p, m;
  do { g = kcGroupData(r, KCGCTX[1]); j = r.i(0, g.cls.length - 1); p = g.fs[j]; m = g.mean; } while (Math.abs(g.mids[j] - m) < 1e-9);
  const S0 = g.sfx - p * g.mids[j], N0 = g.sf - p;
  d.q0 = `The frequency table below shows the marks of a group of pupils. Given the mean mark is ${kcN(m)}, find the value of p.`;
  d.f0 = kcClassFig('Marks', g.cls, g.fs.map((f, i) => (i === j ? null : f)));
  d.a0 = `p = ${p}`;
  d.w0 = [`Midpoints: ${kcDan(g.mids.map(kcN))}`, `Σf = ${N0} + p, Σfx = ${kcN(S0)} + ${kcN(g.mids[j])}p`, `${kcN(S0)} + ${kcN(g.mids[j])}p = ${kcN(m)}(${N0} + p) = ${kcN(m * N0)} + ${kcN(m)}p`, `${kcN(g.mids[j] - m)}p = ${kcN(m * N0 - S0)}`, `p = ${p}`];
  // (1) histogram: kelas mod, min, peratus
  const c = KCGCTX[2]; let h; do { h = kcGroupData(r, c); } while (!kcClean(100 * kcSum(h.fs.slice(-2)) / h.sf));
  const jj = h.fs.indexOf(Math.max(...h.fs)), lim = h.cls[h.cls.length - 2][0], pc = 100 * kcSum(h.fs.slice(-2)) / h.sf;
  d.q1 = `The histogram below shows the time, in minutes, taken by a group of pupils to complete a task. (a) State the modal class. (b) Calculate the mean time. (c) What percentage of the pupils took at least ${lim} minutes?`;
  d.f1 = kcBarFig(h.cls.map(([a, b]) => `${a}–${b}`), h.fs, { hist: true, c: 'pu', xl: 'Time (minutes)', yl: 'Number of pupils' });
  d.a1 = `(a) ${kcKel(...h.cls[jj])} minutes (b) ${kcN(h.mean)} minutes (c) ${kcN(pc)}%`;
  d.w1 = [`(a) Tallest bar: ${kcKel(...h.cls[jj])}`].concat(kcFxWork(h).map(w => '(b) ' + w), [`(c) Pupils ≥ ${lim} minutes = ${kcPlus(h.fs.slice(-2))} = ${kcSum(h.fs.slice(-2))}`, `Percentage = ${kcSum(h.fs.slice(-2))} ÷ ${h.sf} × 100% = ${kcN(pc)}%`]);
  // (2) bandingkan dua kumpulan
  let gA, gB; do { gA = kcGroupData(r, KCGCTX[0], 5); gB = kcGroupData(r, KCGCTX[0], 5); gB.cls = gA.cls; gB.mids = gA.mids; gB.sfx = kcSum(gB.fs.map((f, i) => f * gA.mids[i])); gB.mean = gB.sfx / gB.sf; }
  while (gA.cls.length !== gB.fs.length || !kcClean(gB.mean) || Math.abs(gA.mean - gB.mean) < .5);
  const hi = gA.mean > gB.mean ? 'A' : 'B';
  d.f2 = kcClass2Fig('Mass (kg)', gA.cls, gA.fs, gB.fs, 'Group A', 'Group B');
  d.q2 = 'The table below shows the masses, in kg, of the pupils in Group A and Group B. Calculate the mean mass of each group. Which group has the higher mean mass?';
  d.a2 = `Mean of A = ${kcN(gA.mean)} kg, mean of B = ${kcN(gB.mean)} kg. Group ${hi} is higher.`;
  d.w2 = kcFxWork(gA).map(w => 'A: ' + w).concat(kcFxWork(gB).map(w => 'B: ' + w), [`${kcN(Math.max(gA.mean, gB.mean))} > ${kcN(Math.min(gA.mean, gB.mean))}, so Group ${hi}.`]);
  const kk = (k == null ? r.i(0, 2) : k) % 3, v = QV.k1213[kk](d);
  return { q: v.q, ans: v.ans, work: v.work, fig: d['f' + kk] || '' };
};

/* ---------- 12.1.4 ---------- */
KC.pilih = (r, k) => {
  const [sc, ans, why] = k == null ? r.p(KCPILIH) : KCPILIH[k % KCPILIH.length];
  const wrongM = r.p(['Mode', 'Median', 'Mean'].filter(m => m !== ans));
  return GEN_LQ('pilih', { sc, wrongM, ans: `${ans}, because ${why}`, work: [`Situation: ${why}.`, `So the ${ans.toLowerCase()} is the most suitable measure.`] });
};
KC.batangDaun = (r, k) => {
  let d; do { const n = r.i(9, 12), base = r.i(3, 5) * 10; d = []; const mo = base + r.i(5, 25); d.push(mo, mo, mo); while (d.length < n) { const v = base + r.i(0, 39); if (d.filter(x => x === v).length < 1) d.push(v); } }
  while (kcMod(d).length !== 1 || !kcClean(kcMean(d)));
  const what = ['mode', 'median', 'mean'][k == null ? r.i(0, 2) : k % 3];
  const ans = what === 'mode' ? kcModTxt(kcMod(d)) : what === 'median' ? kcN(kcMed(d)) : kcN(kcMean(d));
  const work = [`Read the data (already arranged): ${kcL(kcSort(d))}`].concat(what === 'mode' ? kcModWork(d).slice(1) : what === 'median' ? kcMedWork(d).slice(1) : kcMeanWork(d));
  return GEN_LQ('batangDaun', { what, n: d.length, ans, work }, { fig: kcStemFig(d) });
};
KC.ekstremPilih = r => {
  let d, X;
  do { d = kcMeanData(r, r.i(4, 6), 60, 120); X = r.i(5, 9) * 100; } while (!kcClean((kcSum(d) + X) / (d.length + 1)));
  const e = kcShuf(r, d.concat([X])), mn = kcMean(e), md = kcMed(e);
  return GEN_LQ('ekstremPilih', { L: kcL(e), u: ', in RM,', ans: `Mean = ${kcN(mn)}, median = ${kcN(md)}. The median is more suitable because ${X} is an extreme value.`, work: [`Mean = ${kcN(kcSum(e))} ÷ ${e.length} = ${kcN(mn)}`].concat(kcMedWork(e).slice(0, 1), kcMedWork(e).slice(2), [`${X} is much larger than the other values (an extreme value), making the mean larger than most of the data.`]) });
};
KC.sasaran = r => {
  let n, m, T, x; do { n = r.i(3, 6); m = r.i(55, 80); T = m + r.i(1, 5); x = (n + 1) * T - n * m; } while (x > 100);
  const v = vq('sasaran', { n, m, T });
  const rm = /RM/.test(v.q);
  return { q: v.q, ans: rm ? `RM${x}` : `${x}`, work: [`Current total of ${n} = ${n} × ${m} = ${n * m}`, `Total of ${n + 1} needed = ${n + 1} × ${T} = ${(n + 1) * T}`, `Needed = ${(n + 1) * T} − ${n * m} = ${rm ? 'RM' : ''}${x}`] };
};
KC.gabungan = r => {
  let na, ma, nb, mb, M; do { na = r.i(10, 40); nb = r.i(10, 40); ma = r.i(40, 80); mb = ma + r.p([-8, -6, -5, -4, 4, 5, 6, 8, 10]); M = (na * ma + nb * mb) / (na + nb); } while (!kcClean(M) || na === nb);
  return GEN_LQ('gabungan', { na, ma, nb, mb, ans: kcN(M), work: [`First total = ${na} × ${ma} = ${na * ma}`, `Second total = ${nb} × ${mb} = ${nb * mb}`, `Combined mean = (${na * ma} + ${nb * mb}) ÷ ${na + nb} = ${kcN(M)}`] });
};
KC.k1214 = (r, k) => {
  const d = {};
  // (0) dua pemain
  let A, Bp; do { A = kcMeanData(r, 5, 12, 20); Bp = kcMeanData(r, 4, 8, 14).concat([r.i(35, 45)]); } while (!kcClean(kcMean(Bp)) || kcMean(Bp) <= kcMean(A) || kcMed(Bp) >= kcMed(A));
  Bp = kcShuf(r, Bp);
  d.q0 = `The points scored by two basketball players in 5 matches are shown below.<br>Player P: ${kcL(A)}<br>Player Q: ${kcL(Bp)}<br>(a) Calculate the mean and median for each player. (b) The coach wants to choose the player who more consistently scores high points. Which player should be chosen? Justify.`;
  d.a0 = `(a) P: mean ${kcN(kcMean(A))}, median ${kcN(kcMed(A))}; Q: mean ${kcN(kcMean(Bp))}, median ${kcN(kcMed(Bp))} (b) Player P, because the mean of Q is affected by the extreme value ${Math.max(...Bp)}; the median of P is higher.`;
  d.w0 = [`P: mean = ${kcSum(A)} ÷ 5 = ${kcN(kcMean(A))}; arranged ${kcL(kcSort(A))}, median = ${kcN(kcMed(A))}`, `Q: mean = ${kcSum(Bp)} ÷ 5 = ${kcN(kcMean(Bp))}; arranged ${kcL(kcSort(Bp))}, median = ${kcN(kcMed(Bp))}`, `Q has an extreme value of ${Math.max(...Bp)}, so the median is more suitable for comparing.`, `Median of P (${kcN(kcMed(A))}) > median of Q (${kcN(kcMed(Bp))}), so choose P.`];
  // (1) boleh capai sasaran?
  let n, m, T, x; do { n = r.i(3, 5); m = r.i(55, 75); T = m + r.i(4, 12); x = (n + 1) * T - n * m; } while (Math.abs(x - 100) < 3);
  d.q1 = `The mean mark of Daniel's ${n} tests is ${m}. He hopes the mean of ${n + 1} tests will become ${T}. The maximum mark of each test is 100. Can Daniel's hope be achieved? Show your calculations.`;
  d.a1 = x <= 100 ? `Yes, Daniel needs to get ${x} marks (≤ 100)` : `No, because Daniel needs to get ${x} marks (> 100)`;
  d.w1 = [`Current total = ${n} × ${m} = ${n * m}`, `Total needed = ${n + 1} × ${T} = ${(n + 1) * T}`, `Mark of the next test = ${(n + 1) * T} − ${n * m} = ${x}`, x <= 100 ? `${x} ≤ 100, so it can be achieved.` : `${x} > 100, so it cannot be achieved.`];
  // (2) cari bilangan kumpulan kedua
  let na, ma, mb, M, nb; do { na = r.i(10, 30); ma = r.i(50, 75); mb = ma + r.p([-10, -8, -6, 6, 8, 10, 12]); M = ma + (mb > ma ? 1 : -1) * r.i(2, 4); nb = na * (ma - M) / (M - mb); } while (!Number.isInteger(nb) || nb < 5 || nb > 60);
  d.q2 = `The mean mark of ${na} pupils of Class Bestari is ${ma}. The mean mark of the pupils of Class Cemerlang is ${mb}. When both classes are combined, the mean mark becomes ${M}. How many pupils are there in Class Cemerlang?`;
  d.a2 = `${nb} pupils`;
  d.w2 = [`Let the number of pupils of Class Cemerlang = n.`, `(${na} × ${ma} + ${mb}n) ÷ (${na} + n) = ${M}`, `${na * ma} + ${mb}n = ${na * M} + ${M}n`, `${kcN(mb - M)}n = ${kcN(na * M - na * ma)}`, `n = ${nb}`];
  const v = QV.k1214[(k == null ? r.i(0, 2) : k) % 3](d);
  return { q: v.q, ans: v.ans, work: v.work };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '12.1.1': {
    m: [() => KC.modS(kcRG), () => KC.medS(kcRG), () => KC.minS(kcRG), () => KC.plotS(kcRG), () => KC.jMod(kcRG)],
    s: [() => KC.jMin(kcRG), () => KC.jMed(kcRG), () => KC.cariNilai(kcRG)],
    k: [() => KC.k1211(kcRG)]
  },
  '12.1.2': {
    m: [() => KC.tambahK(kcRG), () => KC.darabK(kcRG), () => KC.bs(kcRG, KCBS2)],
    s: [() => KC.tambahData(kcRG), () => KC.buangData(kcRG), () => KC.ekstrem(kcRG)],
    k: [() => KC.k1212(kcRG)]
  },
  '12.1.3': {
    m: [() => KC.titikTengah(kcRG), () => KC.kelasMod(kcRG), () => KC.kelasModH(kcRG), () => KC.bs(kcRG, KCBS3)],
    s: [() => KC.minTerkumpul(kcRG), () => KC.minTerkumpul(kcRG), () => KC.kiraF(kcRG)],
    k: [() => KC.k1213(kcRG)]
  },
  '12.1.4': {
    m: [() => KC.pilih(kcRG), () => KC.batangDaun(kcRG), () => KC.bs(kcRG, KCBS4)],
    s: [() => KC.ekstremPilih(kcRG), () => KC.sasaran(kcRG), () => KC.gabungan(kcRG)],
    k: [() => KC.k1214(kcRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
// 12.1.1
WG.modS = () => KC.modS(kcRW);
WG.medS = i => KC.medS(kcRW, i);
WG.minS = () => KC.minS(kcRW);
WG.plotS = i => KC.plotS(kcRW, i);
WG.jMod = () => KC.jMod(kcRW);
WG.jMin = () => KC.jMin(kcRW);
WG.jMed = () => KC.jMed(kcRW);
WG.cariNilai = () => KC.cariNilai(kcRW);
WG.k1211 = i => KC.k1211(kcRW, i);
// 12.1.2
WG.tambahK = i => KC.tambahK(kcRW, i);
WG.darabK = i => KC.darabK(kcRW, i);
WG.bs2 = i => KC.bs(kcRW, KCBS2, i * 2 + (i > 1 ? 1 : 0));
WG.tambahData = () => KC.tambahData(kcRW);
WG.buangData = () => KC.buangData(kcRW);
WG.ekstrem = () => KC.ekstrem(kcRW);
WG.k1212 = i => KC.k1212(kcRW, i);
// 12.1.3
WG.titikTengah = () => KC.titikTengah(kcRW);
WG.kelasMod = () => KC.kelasMod(kcRW);
WG.kelasModH = () => KC.kelasModH(kcRW);
WG.bs3 = i => KC.bs(kcRW, KCBS3, [2, 4, 7][i % 3]);
WG.minTerkumpul = () => KC.minTerkumpul(kcRW);
WG.kiraF = () => KC.kiraF(kcRW);
WG.k1213 = i => KC.k1213(kcRW, i);
// 12.1.4
WG.pilih = i => KC.pilih(kcRW, [0, 2, 1, 3, 4, 5, 9, 10][i % 8]);
WG.bs4 = i => KC.bs(kcRW, KCBS4, [1, 2, 4, 5][i % 4]);
WG.batangDaun = i => KC.batangDaun(kcRW, i);
WG.ekstremPilih = () => KC.ekstremPilih(kcRW);
WG.sasaran = () => KC.sasaran(kcRW);
WG.gabungan = () => KC.gabungan(kcRW);
WG.k1214 = i => KC.k1214(kcRW, i);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '12.1.1': [['m', 'modS', 5], ['m', 'medS', 5], ['m', 'minS', 4], ['m', 'plotS', 2], ['m', 'jMod', 2], ['s', 'jMin', 3], ['s', 'jMed', 3], ['s', 'cariNilai', 3], ['k', 'k1211', 3]],
  '12.1.2': [['m', 'tambahK', 7], ['m', 'darabK', 7], ['m', 'bs2', 4], ['s', 'tambahData', 3], ['s', 'buangData', 3], ['s', 'ekstrem', 3], ['k', 'k1212', 3]],
  '12.1.3': [['m', 'titikTengah', 6], ['m', 'kelasMod', 5], ['m', 'kelasModH', 4], ['m', 'bs3', 3], ['s', 'minTerkumpul', 6], ['s', 'kiraF', 3], ['k', 'k1213', 3]],
  '12.1.4': [['m', 'pilih', 8], ['m', 'bs4', 4], ['m', 'batangDaun', 6], ['s', 'ekstremPilih', 3], ['s', 'sasaran', 3], ['s', 'gabungan', 3], ['k', 'k1214', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// pilihan nombor unik: jawapan + calon kesilapan biasa, diisi dengan jiran terdekat
function kcOptsN(ans, cands, f, step) {
  f = f || kcN; step = step || 1;
  const A = f(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (c == null || !isFinite(c) || c < 0) continue; const s = f(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 80; k++) { const v = ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * step; if (v < 0) continue; const s = f(v); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
function kcOptsT(ans, cands) {
  const w = shuffle(cands.filter(c => c !== ans)).filter((c, i, a) => a.indexOf(c) === i).slice(0, 3), opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const kcMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const KCCQ = {
  mod: [
    () => { const { d, mo } = kcModeData(kcRG, ri(7, 9), 1, 9); return kcMcq('What is the mode of this set of data?', kcChipsFig(d), kcOptsN(mo, [3, kcMed(d), Math.round(kcMean(d)), Math.max(...d), d[0]])); },
    () => { const c = pick(KCJCTX); let F; do { F = kcFreqData(kcRG, c.lo); } while (F.xs.includes(Math.max(...F.fs))); const mo = kcMod(F.data)[0]; return kcMcq('Based on the frequency table, what is the mode?', kcTabFig(c.x, F.xs, F.fs), kcOptsN(mo, [Math.max(...F.fs), F.xs[F.fs.indexOf(Math.min(...F.fs))], F.xs[2], F.xs[4]])); },
    () => { const lo = 1, hi = 9; let d; do { d = kcModeData(kcRG, ri(9, 13), lo, hi).d; } while (kcCount(d).get(kcMod(d)[0]) > 5); const mo = kcMod(d)[0]; return kcMcq('The dot plot shows quiz marks. What is the mode?', kcDotFig(d, lo, hi, 'Quiz marks'), kcOptsN(mo, [kcCount(d).get(mo), Math.round(kcMed(d)), Math.max(...d), Math.min(...d)])); }
  ],
  median: [
    () => { const n = pick([5, 7]); let d; do { d = []; for (let i = 0; i < n; i++) d.push(ri(1, 15)); } while (new Set(d).size < n || d[(n - 1) / 2] === kcMed(d)); return kcMcq('What is the median of this set of data?', kcChipsFig(d), kcOptsN(kcMed(d), [d[(n - 1) / 2], kcMean(d), kcSort(d)[(n - 1) / 2 + 1], kcSort(d)[(n - 1) / 2 - 1]])); },
    () => { const n = pick([6, 8]); let d; do { d = []; for (let i = 0; i < n; i++) d.push(ri(2, 20)); } while (new Set(d).size < n || kcMed(d) % 1 === 0); const s = kcSort(d); return kcMcq('What is the median of this set of data?', kcChipsFig(d), kcOptsN(kcMed(d), [s[n / 2 - 1], s[n / 2], (d[n / 2 - 1] + d[n / 2]) / 2, kcMean(d)], kcN, .5)); },
    () => { const c = pick(KCJCTX), F = kcFreqData(kcRG, c.lo), m = kcMed(F.data); return kcMcq('Based on the frequency table, what is the median?', kcTabFig(c.x, F.xs, F.fs), kcOptsN(m, [F.xs[2], kcMod(F.data)[0], F.fs[2], kcMean(F.data)], kcN, .5)); }
  ],
  min: [
    () => { const d = kcMeanData(kcRG, pick([4, 5]), 2, 12); return kcMcq('What is the mean of this set of data?', kcChipsFig(d), kcOptsN(kcMean(d), [kcSum(d) / (d.length - 1), kcMed(d), kcSum(d) / (d.length + 1)], kcN, .5)); },
    () => { const n = ri(4, 6), m = ri(5, 12), tot = m * n; return kcMcq(`The mean of ${n} numbers is ${m}. What is the sum of the numbers?`, kcCardFig([[`n = ${n}`, 'tr'], [`mean = ${m}`, 'gr'], ['sum = ?', 'am']]), kcOptsN(tot, [m + n, tot + n, tot - m, m * (n - 1)])); },
    () => { const c = pick(KCJCTX), F = kcFreqData(kcRG, c.lo), sf = kcSum(F.fs), sfx = kcSum(F.xs.map((x, i) => x * F.fs[i])); return kcMcq('Based on the frequency table, what is the mean?', kcTabFig(c.x, F.xs, F.fs), kcOptsN(sfx / sf, [sfx / 5, kcSum(F.xs) / 5, kcMed(F.data), sf / 5], kcN, .25)); }
  ],
  perubahan: [
    () => { const add = Math.random() < .5, k = ri(2, 9), m = ri(10, 30); return kcMcq(`The mean of a set of data is ${m}. Each value is ${add ? 'added by' : 'subtracted by'} ${k}. What is the new mean?`, kcCardFig([[`mean = ${m}`, 'gr'], [`each value ${add ? '+' : '−'} ${k}`, 'pa']]), kcOptsN(add ? m + k : m - k, [m, add ? m - k : m + k, m * k, m + 2 * k])); },
    () => { const mul = Math.random() < .5, k = mul ? ri(2, 5) : pick([2, 4, 5]), m = ri(4, 12) * (mul ? 1 : k), md = m + (mul ? 1 : k); return kcMcq(`The median of a set of data is ${md}. Each value is ${mul ? 'multiplied by' : 'divided by'} ${k}. What is the new median?`, kcCardFig([[`median = ${md}`, 'am'], [`each value ${mul ? '×' : '÷'} ${k}`, 'pa']]), kcOptsN(mul ? md * k : md / k, [md, md + k, Math.abs(md - k), mul ? md / k : md * k])); },
    () => {
      if (Math.random() < .5) { let n, m, M, x; do { n = ri(4, 8); m = ri(5, 15); M = m + pick([-1, 1, 2]); x = M * (n + 1) - n * m; } while (x < 1); return kcMcq(`The mean of ${n} numbers is ${m}. The number ${x} is added. What is the new mean?`, kcCardFig([[`${n} numbers, mean ${m}`, 'gr'], [`+ ${x}`, 'pa']]), kcOptsN(M, [(m + x) / 2, m, (n * m + x) / n, M + 1], kcN, 1)); }
      const opts = ['Mean', 'Median', 'Mode', 'All the same']; const o = kcOptsT('Mean', opts);
      let d; do { d = kcMeanData(kcRG, 5, 5, 12); } while (kcMod(d).length !== 1);
      return kcMcq(`The value ${Math.max(...d) * 8} is added to this set of data. Which measure changes the most?`, kcChipsFig(d), o);
    }
  ],
  terkumpul: [
    () => { const w = pick([5, 10]), a = pick([10, 15, 20, 30, 40, 50]) + pick([0, 1]), b = a + w - 1; return kcMcq(`What is the midpoint of the class ${kcKel(a, b)}?`, kcCardFig([[`class ${kcKel(a, b)}`, 'pu', 26]]), kcOptsN((a + b) / 2, [b - a, a + b, (a + b) / 2 + .5, a + w / 2], kcN, .5)); },
    () => { const c = pick(KCGCTX), g = kcGroupData(kcRG, c), mf = Math.max(...g.fs), j = g.fs.indexOf(mf), L = g.cls.map(([a, b]) => kcKel(a, b)); return kcMcq('Based on the histogram, what is the modal class?', kcBarFig(g.cls.map(([a, b]) => `${a}–${b}`), g.fs, { hist: true, c: 'pu', xl: c.x }), kcOptsT(L[j], L.concat([String(mf)]))); },
    () => { const c = pick(KCGCTX), g = kcGroupData(kcRG, c), sfxU = kcSum(g.fs.map((f, i) => f * g.cls[i][1])); return kcMcq('What is the estimated mean of this grouped data?', kcClassFig(c.x, g.cls, g.fs), kcOptsN(g.mean, [sfxU / g.sf, g.sfx / g.cls.length, g.mids[g.fs.indexOf(Math.max(...g.fs))]], kcN, .5)); }
  ],
  pilih: [
    () => { const [sc, ans] = pick(KCPILIH); return kcMcq(`${sc} Which measure is the most suitable?`, kcCardFig([['Mode?', 'pk'], ['Median?', 'am'], ['Mean?', 'gr']]), kcOptsT(ans, ['Mode', 'Median', 'Mean', 'All three are equally suitable'])); },
    () => { const d = kcMeanData(kcRG, 5, 60, 120), X = ri(6, 9) * 100, e = shuffle(d.concat([X])); return kcMcq(`The daily wages (RM) of 6 workers are shown. Which measure is the most suitable to represent their wages?`, kcChipsFig(e), kcOptsT('Median', ['Mode', 'Median', 'Mean', 'All three are equally suitable'])); },
    () => { let n, m, T, x; do { n = ri(3, 5); m = ri(55, 80); T = m + ri(1, 5); x = (n + 1) * T - n * m; } while (x > 100); return kcMcq(`The mean of ${n} tests is ${m}. What mark is needed in test ${n + 1} so that the mean becomes ${T}?`, kcCardFig([[`${n} tests: mean ${m}`, 'tr'], [`target: mean ${T}`, 'gr']]), kcOptsN(x, [T, T + (T - m), (n + 1) * T - m, x - T + m])); }
  ]
};
const CQT = { mod: 'Mode', median: 'Median', min: 'Mean', perubahan: 'Effect of changes', terkumpul: 'Grouped data', pilih: 'Choosing a measure' };
function kcCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = KCCQ[ty] || KCCQ.mod;
  // aras lebih tinggi kadang-kadang mengulang soalan aras lebih rendah supaya pelbagai
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['mod', 'median', 'min', 'min', 'perubahan', 'terkumpul'] : Object.keys(CQT);
  return kcCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => KCCQ[t]);
  return kcCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
