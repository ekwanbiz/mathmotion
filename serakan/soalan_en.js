'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py serakan; jangan sunting dengan tangan. */
/* =================== SERAKAN · SOALAN BAB 8 SUKATAN SERAKAN DATA TAK TERKUMPUL (Tingkatan 4) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "sk" / "SK" supaya tidak bertembung dengan teras.
// Kuartil mengikut buku teks KSSM: Q1 = nilai tengah bahagian data sebelum median, Q3 = nilai tengah bahagian
// data selepas median (median tidak dimasukkan apabila n ganjil). Varians σ² = Σ(x − x̄)² ÷ N = Σx² ÷ N − x̄².

/* =================== pembantu nombor & statistik =================== */
const skN = x => { let v = Math.round(x * 100) / 100; if (Object.is(v, -0) || Math.abs(v) < 1e-9) v = 0; return (v < 0 ? '−' : '') + String(Math.abs(v)); };
const skClean = x => Math.abs(Math.round(x * 100) - x * 100) < 1e-7;
const skL = a => a.map(skN).join(', ');
const skSum = a => a.reduce((s, x) => s + x, 0);
const skSort = a => a.slice().sort((p, q) => p - q);
const skMean = a => skSum(a) / a.length;
const skMed = a => { const s = skSort(a), n = s.length; return (s[(n - 1) >> 1] + s[n >> 1]) / 2; };
const skLow = a => { const s = skSort(a); return s.slice(0, s.length >> 1); };
const skUp = a => { const s = skSort(a); return s.slice((s.length + 1) >> 1); };
const skQ1 = a => skMed(skLow(a));
const skQ3 = a => skMed(skUp(a));
const skJul = a => Math.max(...a) - Math.min(...a);
const skJak = a => skQ3(a) - skQ1(a);
const skVar = a => { const m = skMean(a); return skSum(a.map(x => (x - m) * (x - m))) / a.length; };
const skSq = a => skSum(a.map(x => x * x));
// sisihan piawai sebagai teks: tepat jika ≤ 2 t.p., jika tidak dibundarkan kepada 2 t.p.
const skSdT = v2 => { const s = Math.sqrt(v2); return skClean(s) ? skN(s) : (Math.round(s * 100) / 100).toFixed(2); };
const skSdV = v2 => Math.round(Math.sqrt(v2) * 100) / 100;
const skPlus = a => a.map(skN).join(' + ');
const skDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
// rawak: skRG untuk Latihan Kelas / games, skRW (berbenih) untuk Lembaran Kerja
const skRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const skRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const skShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// buang unit daripada jawapan jika ayat soalan tidak menyebut konteks (unit tidak diketahui murid)
const skFixU = (res, key, u) => { if (u && !res.q.includes(key)) { res.ans = res.ans.split(u).join(''); if (res.work) res.work = res.work.map(w => w.split(u).join('')); } return res; };
const SKQ1 = 'Q<sub>1</sub>', SKQ3 = 'Q<sub>3</sub>', SKV = 'σ<sup>2</sup>', SKXB = 'x̄';

/* =================== konteks data =================== */
const SKCTX = [
  { t: n => `the quiz marks of ${n} pupils`, lo: 3, hi: 20, u: '' },
  { t: n => `the number of books read by ${n} pupils in a month`, lo: 0, hi: 12, u: '' },
  { t: n => `the masses, in kg, of ${n} goats`, lo: 18, hi: 40, u: ' kg' },
  { t: n => `the time, in minutes, taken by ${n} pupils to walk to school`, lo: 4, hi: 25, u: ' min' },
  { t: n => `the temperature, in °C, in a town for ${n} days`, lo: 24, hi: 35, u: '°C' },
  { t: n => `the heights, in cm, of ${n} chilli plants`, lo: 20, hi: 45, u: ' cm' },
  { t: n => `the number of customers at a shop in ${n} hours`, lo: 5, hi: 30, u: '' },
  { t: n => `the scores of ${n} participants in an archery competition`, lo: 10, hi: 30, u: '' }
];
const SKPLOT = [ // plot titik / plot batang-dan-daun: [paksi, subjek]
  { x: 'Number of goals', who: 'matches' }, { x: 'Quiz marks', who: 'pupils' }, { x: 'Number of books', who: 'pupils' },
  { x: 'Number of cars', who: 'families' }, { x: 'Shoe size', who: 'pupils' }, { x: 'Number of fish caught', who: 'fishermen' }
];
const SKBD = [ // plot batang-dan-daun (data dua digit)
  { nm: 'test marks', who: 'pupils', u: '' }, { nm: 'masses, in kg,', who: 'pupils', u: ' kg' }, { nm: 'ages', who: 'visitors', u: ' years' },
  { nm: 'scores', who: 'players', u: '' }, { nm: 'jump heights, in cm,', who: 'athletes', u: ' cm' }
];
const SKBOX = [ // plot kotak: [nama, unit, subjek, lo, hi, langkah]
  { x: 'Marks', nm: 'test marks', u: '', who: 'pupils', lo: 20, hi: 100, st: 5 },
  { x: 'Mass (kg)', nm: 'masses', u: ' kg', who: 'pupils', lo: 30, hi: 70, st: 2 },
  { x: 'Time (min)', nm: 'running times', u: ' min', who: 'participants', lo: 10, hi: 50, st: 2 },
  { x: 'Height (cm)', nm: 'heights', u: ' cm', who: 'trees', lo: 10, hi: 50, st: 2 },
  { x: 'Age (years)', nm: 'ages', u: ' years', who: 'visitors', lo: 10, hi: 70, st: 5 }
];
const SKDUA = [ // dua kumpulan untuk dibanding
  ['Class Amanah', 'Class Bestari'], ['Team Helang', 'Team Harimau'], ['Factory P', 'Factory Q'],
  ['Ali', 'Bala'], ['Siti', 'Mei Ling'], ['Shop A', 'Shop B']
];

/* =================== rajah (SVG, warna var(--…)) =================== */
const skT = (x, y, t, c = 'tx', sz = 16, a = 'middle', w = 700) => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const skLn = (x1, y1, x2, y2, c = 'mu', w = 2.5, dash) => `<line x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"${dash ? ' stroke-dasharray="6 5"' : ''}/>`;
const skRect = (x, y, w, h, c = 'bd', fill = 'surf', op = 1, rx = 6) => `<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}" rx="${rx}" style="fill:var(--${fill});fill-opacity:${op};stroke:var(--${c})" stroke-width="2"/>`;
const skSvg = (w, h, s, label) => `<svg viewBox="0 0 ${Math.round(w)} ${Math.round(h)}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${s}</svg>`;
function skChipsFig(vals, label, hl) {
  const per = Math.min(6, vals.length), rows = Math.ceil(vals.length / per), cw = 48, gap = 8, W = Math.max(320, per * (cw + gap) + 24);
  let s = '';
  vals.forEach((v, i) => {
    const r = Math.floor(i / per), c = i % per, n = Math.min(per, vals.length - r * per), x0 = (W - (n * (cw + gap) - gap)) / 2, on = hl && hl.includes(i);
    s += skRect(x0 + c * (cw + gap), 14 + r * 52, cw, 42, on ? 'pa' : 'bd', on ? 'pa' : 'surf', on ? .2 : 1, 9) + skT(x0 + c * (cw + gap) + cw / 2, 35 + r * 52, skN(v), 'tx', 18);
  });
  return skSvg(W, rows * 52 + 20, s, label || 'Data set');
}
// garis nombor: pulangkan [svg, X]
function skAxis(lo, hi, L, R, y, st, lab) {
  const X = v => L + (v - lo) / (hi - lo) * (R - L);
  let s = skLn(L - 8, y, R + 8, y, 'mu', 2.5);
  const L0 = st * lab, isLab = v => Math.abs(v / L0 - Math.round(v / L0)) < 1e-9;
  for (let k = 0, v = lo; v <= hi + 1e-9; k++, v = lo + k * st) s += skLn(X(v), y - 5, X(v), y + 5, 'mu', 2) + (isLab(v) ? skT(X(v), y + 17, skN(v), 'mu', 12.5, 'middle', 600) : '');
  return [s, X];
}
// plot titik satu set
function skDotFig(data, lo, hi, xl, label) {
  const cnt = {}; data.forEach(v => (cnt[v] = (cnt[v] || 0) + 1));
  const mx = Math.max(...Object.values(cnt)), W = 340, L = 24, R = W - 24, gap = 16, base = 26 + mx * gap, H = base + (xl ? 54 : 32);
  const lab = hi - lo > 12 ? 2 : 1, [ax, X] = skAxis(lo, hi, L, R, base, 1, lab);
  let s = ax; const k = {};
  skSort(data).forEach(v => { const j = k[v] || 0; k[v] = j + 1; s += `<circle cx="${+X(v).toFixed(1)}" cy="${+(base - 13 - j * gap).toFixed(1)}" r="6.5" style="fill:var(--tr)"/>`; });
  if (xl) s += skT(W / 2, base + 40, xl, 'mu', 13, 'middle', 600);
  return skSvg(W, H, s, label || 'Dot plot');
}
// dua plot titik (set A di atas, set B di bawah)
function skDot2Fig(A, B, lo, hi, la, lb, xl) {
  const ca = {}, cb = {}; A.forEach(v => (ca[v] = (ca[v] || 0) + 1)); B.forEach(v => (cb[v] = (cb[v] || 0) + 1));
  const ma = Math.max(...Object.values(ca)), mb = Math.max(...Object.values(cb)), W = 340, L = 24, R = W - 24, gap = 15;
  const b1 = 34 + ma * gap, b2 = b1 + 62 + mb * gap, H = b2 + (xl ? 52 : 30), lab = hi - lo > 12 ? 2 : 1;
  const [a1, X] = skAxis(lo, hi, L, R, b1, 1, lab), [a2] = skAxis(lo, hi, L, R, b2, 1, lab);
  let s = a1 + a2 + skT(L - 6, 12, la, 'tr', 14, 'start') + skT(L - 6, b1 + 40, lb, 'pa', 14, 'start');
  const put = (D, base, c) => { const k = {}; skSort(D).forEach(v => { const j = k[v] || 0; k[v] = j + 1; s += `<circle cx="${+X(v).toFixed(1)}" cy="${+(base - 12 - j * gap).toFixed(1)}" r="6" style="fill:var(--${c})"/>`; }); };
  put(A, b1, 'tr'); put(B, b2, 'pa');
  if (xl) s += skT(W / 2, b2 + 38, xl, 'mu', 13, 'middle', 600);
  return skSvg(W, H, s, `Dot plots of ${la} and ${lb}`);
}
const skStems = d => { const o = {}; skSort(d).forEach(v => (o[Math.floor(v / 10)] = o[Math.floor(v / 10)] || []).push(v % 10)); return o; };
// plot batang-dan-daun
function skStemFig(data, label, unit) {
  const st = skStems(data), ks = Object.keys(st).map(Number), lo = Math.min(...ks), hi = Math.max(...ks), rows = hi - lo + 1;
  const W = Math.max(300, 140 + Math.max(...Object.values(st).map(a => a.length)) * 22), H = 58 + rows * 28 + 26;
  let s = skT(70, 18, 'Stem', 'mu', 13, 'middle', 600) + skT(170, 18, 'Leaf', 'mu', 13, 'middle', 600) + skLn(100, 32, 100, 32 + rows * 28, 'mu', 2.5);
  for (let k = lo; k <= hi; k++) { const y = 46 + (k - lo) * 28; s += skT(70, y, String(k), 'tx', 17); (st[k] || []).forEach((d, j) => { s += skT(122 + j * 22, y, String(d), 'tx', 17); }); }
  s += skT(W / 2, H - 14, `Key: ${lo} | ${st[lo][0]} means ${lo * 10 + st[lo][0]}${unit || ''}`, 'mu', 13, 'middle', 600);
  return skSvg(W, H, s, label || 'Stem-and-leaf plot');
}
// plot batang-dan-daun berganda (A kiri, B kanan)
function skStem2Fig(A, B, la, lb) {
  const sa = skStems(A), sb = skStems(B), ks = Object.keys(sa).concat(Object.keys(sb)).map(Number), lo = Math.min(...ks), hi = Math.max(...ks), rows = hi - lo + 1;
  const W = 340, H = 64 + rows * 28 + 46, cx = 170;
  let s = skT(80, 18, la, 'tr', 13) + skT(cx, 18, 'Stem', 'mu', 12, 'middle', 600) + skT(260, 18, lb, 'pa', 13);
  s += skLn(cx - 20, 32, cx - 20, 32 + rows * 28, 'mu', 2.5) + skLn(cx + 20, 32, cx + 20, 32 + rows * 28, 'mu', 2.5);
  for (let k = lo; k <= hi; k++) {
    const y = 46 + (k - lo) * 28; s += skT(cx, y, String(k), 'tx', 17);
    (sa[k] || []).slice().reverse().forEach((d, j) => { s += skT(cx - 38 - j * 20, y, String(d), 'tr', 17); });
    (sb[k] || []).forEach((d, j) => { s += skT(cx + 38 + j * 20, y, String(d), 'pa', 17); });
  }
  const ka = Object.keys(sa).map(Number)[0], kb = Object.keys(sb).map(Number)[0];
  s += skT(W / 2, H - 34, `Key: ${sa[ka][0]} | ${ka} | means ${ka * 10 + sa[ka][0]} (${la})`, 'mu', 12, 'middle', 600);
  s += skT(W / 2, H - 14, `| ${kb} | ${sb[kb][0]} means ${kb * 10 + sb[kb][0]} (${lb})`, 'mu', 12, 'middle', 600);
  return skSvg(W, H, s, `Back-to-back stem-and-leaf plot of ${la} and ${lb}`);
}
// plot kotak: sets = [{v:[min,Q1,med,Q3,maks], lab, c}]
function skBoxFig(sets, lo, hi, st, xl, label) {
  const W = 340, L = 26, R = W - 18, n = sets.length, top = sets.some(o => o.lab) ? 30 : 14, bh = 34, gapY = 62;
  const ay = top + n * gapY + 4, H = ay + (xl ? 50 : 30);
  const nt = Math.round((hi - lo) / st), lab = nt > 10 ? (nt > 20 ? 5 : 2) : 1, [ax, X] = skAxis(lo, hi, L, R, ay, st, lab);
  let s = ax;
  sets.forEach((o, i) => {
    const y = top + i * gapY + gapY / 2 - 6, [a, b, c, d, e] = o.v, cl = o.c || 'pu';
    s += skLn(X(a), y, X(b), y, cl, 2.5) + skLn(X(d), y, X(e), y, cl, 2.5) + skLn(X(a), y - 10, X(a), y + 10, cl, 2.5) + skLn(X(e), y - 10, X(e), y + 10, cl, 2.5);
    s += `<rect x="${+X(b).toFixed(1)}" y="${+(y - bh / 2).toFixed(1)}" width="${+(X(d) - X(b)).toFixed(1)}" height="${bh}" rx="4" style="fill:var(--${cl});fill-opacity:.2;stroke:var(--${cl})" stroke-width="2.5"/>`;
    s += skLn(X(c), y - bh / 2, X(c), y + bh / 2, 'am', 3);
    if (o.lab) s += skT(L - 8, y - bh / 2 - 10, o.lab, cl, 13, 'start');
  });
  if (xl) s += skT(W / 2, ay + 36, xl, 'mu', 13, 'middle', 600);
  return skSvg(W, H, s, label || 'Box plot');
}
// jadual kekerapan mengufuk
function skTabFig(xl, xs, fs, label) {
  const n = xs.length, c0 = 130, cw = 40, W = c0 + n * cw + 12;
  let s = skRect(6, 6, W - 12, 80, 'bd', 'surf', 1, 10) + skLn(6, 46, W - 6, 46, 'bd', 2) + skLn(c0, 6, c0, 86, 'bd', 2);
  s += skT(c0 / 2 + 3, 26, xl, 'tr', 13) + skT(c0 / 2 + 3, 66, 'Frequency', 'pa', 13);
  xs.forEach((x, i) => { s += skT(c0 + cw * i + cw / 2, 26, skN(x), 'tx', 15) + skT(c0 + cw * i + cw / 2, 66, skN(fs[i]), 'tx', 15); if (i) s += skLn(c0 + cw * i, 6, c0 + cw * i, 86, 'bd', 1); });
  return skSvg(W, 92, s, label || 'Frequency table');
}
// jadual ringkasan dua kumpulan (baris: [label, a, b])
function skCmpFig(la, lb, rows, label) {
  const W = 340, rh = 32, H = (rows.length + 1) * rh + 16;
  let s = skRect(6, 6, W - 12, H - 12, 'bd', 'surf', 1, 10) + skLn(130, 6, 130, H - 6, 'bd', 2) + skLn(235, 6, 235, H - 6, 'bd', 2) + skLn(6, 6 + rh, W - 6, 6 + rh, 'bd', 2);
  s += skT(183, 6 + rh / 2, la, 'tr', 13) + skT(288, 6 + rh / 2, lb, 'pa', 13);
  rows.forEach(([t, a, b], i) => { const y = 6 + rh * (i + 1) + rh / 2; s += skT(68, y, t, 'mu', 14) + skT(183, y, a, 'tx', 15) + skT(288, y, b, 'tx', 15); });
  return skSvg(W, H, s, label || 'Comparison table');
}
function skCardFig(lines, label) {
  const W = 340, H = 40 + lines.length * 34;
  let s = skRect(6, 6, W - 12, H - 12, 'bd', 'surf', 1, 16);
  lines.forEach(([t, c, sz], i) => { s += skT(W / 2, 38 + i * 34, t, c || 'tx', sz || 19); });
  return skSvg(W, H, s, label || 'Question information');
}

/* =================== penjana data =================== */
// data rawak dengan sekurang-kurangnya 'dist' nilai berbeza
function skData(r, n, lo, hi, dist) {
  let d; do { d = []; for (let i = 0; i < n; i++) d.push(r.i(lo, hi)); } while (new Set(d).size < (dist || Math.min(n, 4)));
  return d;
}
// data dengan min integer dan varians tepat ≤ 2 t.p.
function skVarData(r, n, lo, hi) {
  let d, k = 0;
  do {
    d = skData(r, n, lo, hi, Math.min(n, 4));
    const rem = skSum(d) % n; if (rem) { d[n - 1] += n - rem; }
    k++;
  } while ((d[n - 1] > hi + n || !Number.isInteger(skMean(d)) || !skClean(skVar(d)) || !skClean(skSq(d) / n) || skVar(d) === 0) && k < 500);
  return skShuf(r, d);
}
// data dua digit untuk plot batang-dan-daun (3–4 batang)
function skBDData(r, n) {
  const s0 = r.i(2, 6), d = [];
  while (d.length < n) { const v = r.i(s0 * 10, s0 * 10 + r.i(25, 39)); if (d.filter(x => x === v).length < 2) d.push(v); }
  return d;
}
// lima nilai plot kotak
function skFive(r, c) {
  const st = c.st, span = c.hi - c.lo, u = Math.round(span / st);
  let v;
  do {
    const a = r.i(0, Math.floor(u * .3)), e = r.i(Math.ceil(u * .7), u);
    const b = r.i(a + 1, a + Math.max(2, Math.floor((e - a) * .4))), d = r.i(Math.max(b + 2, e - Math.max(2, Math.floor((e - a) * .4))), e - 1);
    const m = r.i(b + 1, d - 1);
    v = [a, b, m, d, e].map(k => c.lo + k * st);
  } while (!(v[0] < v[1] && v[1] < v[2] && v[2] < v[3] && v[3] < v[4]));
  return v;
}
const skFiveOf = d => [Math.min(...d), skQ1(d), skMed(d), skQ3(d), Math.max(...d)];

/* =================== jalan kerja =================== */
function skMedLine(s) {
  const n = s.length;
  return n % 2 ? `n = ${n}, median = ${(n + 1) / 2}th value = ${skN(skMed(s))}` : `n = ${n}, median = (${skN(s[n / 2 - 1])} + ${skN(s[n / 2])}) ÷ 2 = ${skN(skMed(s))}`;
}
function skHalfLine(h, Q) {
  const n = h.length;
  return n % 2 ? `${skL(h)} → ${Q} = ${skN(skMed(h))}` : `${skL(h)} → ${Q} = (${skN(h[n / 2 - 1])} + ${skN(h[n / 2])}) ÷ 2 = ${skN(skMed(h))}`;
}
function skQWork(d) {
  const s = skSort(d);
  return [`Arrange in ascending order: ${skL(s)}`, skMedLine(s),
    `Before the median: ${skHalfLine(skLow(d), SKQ1)}`, `After the median: ${skHalfLine(skUp(d), SKQ3)}`];
}
const skJulWork = d => [`Largest value = ${skN(Math.max(...d))}, smallest value = ${skN(Math.min(...d))}`, `Range = ${skN(Math.max(...d))} − ${skN(Math.min(...d))} = ${skN(skJul(d))}`];
function skVarWorkDef(d) {
  const m = skMean(d), n = d.length, t = skSum(d.map(x => (x - m) * (x - m)));
  return [`${SKXB} = ${fr(`${skN(skSum(d))}`, `${n}`)} = ${skN(m)}`,
    `Σ(x − ${SKXB})² = ${d.map(x => `(${skN(x)} − ${skN(m)})²`).join(' + ')}`,
    `= ${d.map(x => skN((x - m) * (x - m))).join(' + ')} = ${skN(t)}`,
    `${SKV} = ${fr(`${skN(t)}`, `${n}`)} = ${skN(skVar(d))}`];
}
function skVarWorkAlt(d) {
  const m = skMean(d), n = d.length, t = skSq(d);
  return [`Σx = ${skPlus(d)} = ${skN(skSum(d))}, ${SKXB} = ${fr(`${skN(skSum(d))}`, `${n}`)} = ${skN(m)}`,
    `Σx² = ${d.map(x => `${skN(x)}²`).join(' + ')} = ${skN(t)}`,
    `${SKV} = ${fr(`${skN(t)}`, `${n}`)} − ${skN(m)}² = ${skN(t / n)} − ${skN(m * m)} = ${skN(skVar(d))}`,
    `σ = ${rt(skN(skVar(d)))} = ${skSdT(skVar(d))}`];
}

/* =================== pernyataan betul / salah =================== */
const SKBS1 = [
  ['Dispersion shows how far the values in a data set are spread out.', true, 'Dispersion measures how far the data are spread out or concentrated.'],
  ['Two data sets that have the same mean must have the same dispersion.', false, 'The same mean does not mean the same dispersion; the range or distribution can be different.'],
  ['The key in a stem-and-leaf plot explains the value represented by the stem and the leaf.', true, 'For example, the key 4 | 5 means 45.'],
  ['A data set that has a smaller range is less dispersed.', true, 'A small range shows the data are more concentrated.'],
  ['In a dot plot, each dot represents one data value.', true, 'Each ● is marked above the value of one data.'],
  ['The leaves in a stem-and-leaf plot do not need to be arranged.', false, 'The leaves need to be arranged in ascending order.'],
  ['Data that are more dispersed show a more consistent performance.', false, 'Data that are less dispersed (more concentrated) show a more consistent performance.'],
  ['A dot plot helps us see values that are far from the other data.', true, 'An isolated value is clearly seen on a dot plot.']
];
const SKBS2 = [
  ['The range only uses the largest value and the smallest value in a data set.', true, 'Range = largest value − smallest value.'],
  ['The interquartile range is badly affected by outliers.', false, 'The interquartile range does not use the largest and smallest values, so it is less affected by outliers.'],
  ['The standard deviation uses all the values in a data set.', true, 'Every value is used to calculate Σ(x − x̄)².'],
  ['The unit of variance is the same as the unit of the data.', false, 'The unit of variance is the square of the unit of the data. The standard deviation has the same unit as the data.'],
  ['The variance can have a negative value.', false, 'The variance is a mean of squares, so it cannot be negative.'],
  ['The standard deviation is the square root of the variance.', true, 'σ = ' + rt('σ²')],
  ['A small standard deviation shows the data are concentrated close to the mean.', true, 'The difference between each data and the mean is small.'],
  ['If all the values in a data set are the same, the standard deviation is 0.', true, 'Every x − x̄ = 0, so σ² = 0 and σ = 0.']
];
const SKBS3 = [
  ['A box plot is constructed using the minimum value, Q1, the median, Q3 and the maximum value.', true, 'A box plot uses these five values.'],
  ['The length of the box in a box plot represents the range.', false, 'The length of the box represents the interquartile range, Q3 − Q1.'],
  ['About 50% of the data lie inside the box.', true, 'The box starts at Q1 and ends at Q3.'],
  ['The median line is always in the middle of the box.', false, 'The median can be closer to Q1 or Q3.'],
  ['A longer part of a box plot contains more data.', false, 'Each part contains about 25% of the data; a long part means the data are more dispersed.'],
  ['Box plots can be used to compare the dispersion of two data sets.', true, 'Compare the length of the boxes (IQR) and the overall length (range).']
];
const SKBS4 = [
  ['If each value is increased by 5, the standard deviation also increases by 5.', false, 'Adding a constant does not change the standard deviation.'],
  ['If each value is multiplied by 3, the variance becomes 9 times as large.', true, 'The variance is multiplied by 3² = 9.'],
  ['If each value is decreased by 2, the interquartile range does not change.', true, 'Subtracting a constant only shifts the data.'],
  ['If each value is divided by 2, the standard deviation is also divided by 2.', true, 'The standard deviation changes by the same ratio.'],
  ['An outlier has a big effect on the range.', true, 'The range uses the largest or smallest value, that is the outlier itself.'],
  ['If each value is multiplied by 2, the range does not change.', false, 'The range is also multiplied by 2.'],
  ['Adding one value that is equal to the mean increases the standard deviation.', false, 'A value equal to the mean makes the data more concentrated, so the standard deviation decreases.'],
  ['If each value is increased by 4, the variance increases by 16.', false, 'Adding a constant does not change the variance.']
];

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 8.1.1 Serakan ---------- */
  plotJulat: [
    ({ who, n }) => ({ q: `The dot plot below shows the data for ${n} ${who}. State the largest value, the smallest value and the range of the data.` }),
    ({ n }) => ({ q: `Based on the dot plot below (${n} data), calculate the range.` }),
    ({ who, n }) => ({ q: `Each ● in the dot plot below represents one data value. There are ${n} data values in all. What is the range of the data?` }),
    ({ wrong, ans, n }) => { const N = vnama(); return Object.assign({ q: `${N} says the range of the ${n}-point data in the plot below is ${wrong}, that is the number of dots in the tallest column. Is ${N} correct?` }, salah(N, ans, 'The range is the largest value minus the smallest value, not the frequency.')); }
  ],
  bdBaca: [
    ({ nm, who, what }) => ({ q: `The stem-and-leaf plot below shows the ${nm} of a group of ${who}. State ${what}.` }),
    ({ what }) => ({ q: `Based on the stem-and-leaf plot below, determine ${what}.` }),
    ({ what, who }) => ({ q: `The stem-and-leaf plot below represents the data of several ${who}. What is ${what}?` })
  ],
  bandingTitik: [
    ({ la, lb, xl }) => ({ q: `The dot plots below show the ${xl.toLowerCase()} of ${la} and ${lb}. Calculate the range of each data set. Which data set is more dispersed?` }),
    ({ la, lb }) => ({ q: `Compare the dispersion of the data of ${la} and ${lb} in the dot plots below by using the range.` }),
    ({ la, lb }) => ({ q: `Based on the dot plots below, which data are more concentrated, ${la} or ${lb}? Give a reason.` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `State whether the following statement is true or false: "${s}"`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => ({ q: `True or false? ${s}`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => { const N = vnama(); return { q: `${N} says, "${s}" Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; }
  ],
  binaBD: [
    ({ L, nm, who }) => ({ q: `The following data show the ${nm} of a group of ${who}.<br>${L}<br>Construct a stem-and-leaf plot for the data and state its range.` }),
    ({ L }) => ({ q: `Represent the following data with a stem-and-leaf plot. Then, calculate the range.<br>${L}` }),
    ({ L }) => ({ q: `Draw a stem-and-leaf plot for the data ${L}. Include a key and state the range.` })
  ],
  binaTitik: [
    ({ L, ctx }) => ({ q: `The following data show ${ctx}.<br>${L}<br>Draw a dot plot for the data and state its range.` }),
    ({ L }) => ({ q: `Construct a dot plot for the data ${L}. Describe the dispersion of the data.` }),
    ({ L }) => ({ q: `Represent the following data with a dot plot, then calculate the range.<br>${L}` })
  ],
  bandingBD: [
    ({ la, lb, nm }) => ({ q: `The back-to-back stem-and-leaf plot below shows the ${nm} of ${la} and ${lb}. Calculate the range of each data set and state the more consistent set.` }),
    ({ la, lb }) => ({ q: `Based on the back-to-back stem-and-leaf plot below, compare the dispersion of the data of ${la} and ${lb}.` }),
    ({ la, lb }) => ({ q: `The plot below compares the data of ${la} (left leaves) with ${lb} (right leaves). Which data are more dispersed? Justify your answer.` })
  ],
  k811: [d => ({ q: d.q0, ans: d.a0, work: d.w0 }), d => ({ q: d.q1, ans: d.a1, work: d.w1 }), d => ({ q: d.q2, ans: d.a2, work: d.w2 })],

  /* ---------- 8.2.1 Julat & JAK ---------- */
  julat: [
    ({ L }) => ({ q: `Calculate the range of the following data set.<br>${L}` }),
    ({ L, ctx }) => ({ q: `The following data show ${ctx}.<br>${L}<br>Find the range of the data.` }),
    ({ L, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the range of the data ${L} is ${wrong}, that is the last value minus the first value. Is ${N} correct?` }, salah(N, ans, 'Range = largest value − smallest value, not the last value − the first value.')); },
    ({ L, ctx }) => ({ q: `${vcap(ctx)} are ${L}. What is the range?` })
  ],
  kuartil: [
    ({ L, Q }) => ({ q: `Find ${Q} for the following data set.<br>${L}` }),
    ({ L, Q, ctx }) => ({ q: `The following data show ${ctx}.<br>${L}<br>Determine ${Q}.` }),
    ({ L, Q }) => ({ q: `Arrange the data ${L} in ascending order, then state ${Q}.` }),
    ({ L, Q }) => ({ q: `Determine the ${Q === SKQ1 ? 'first' : 'third'} quartile, ${Q}, of the data: ${L}` })
  ],
  jakS: [
    ({ L }) => ({ q: `Calculate the interquartile range of the following data set.<br>${L}` }),
    ({ L, ctx }) => ({ q: `The following data show ${ctx}.<br>${L}<br>Find the interquartile range.` }),
    ({ L }) => ({ q: `Find ${SKQ1}, ${SKQ3} and the interquartile range of the data ${L}.` }),
    ({ L, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} calculates the interquartile range of the data ${L} and gets ${wrong}. Is ${N} correct?` }, salah(N, ans, `${N} added ${SKQ1} and ${SKQ3}. Interquartile range = ${SKQ3} − ${SKQ1}.`)); }
  ],
  jakBD: [
    ({ nm, who }) => ({ q: `The stem-and-leaf plot below shows the ${nm} of a group of ${who}. Calculate the range and the interquartile range.` }),
    ({ n }) => ({ q: `Based on the stem-and-leaf plot below (${n} data), find ${SKQ1}, ${SKQ3} and the interquartile range.` }),
    ({ who }) => ({ q: `The data of several ${who} are shown in the stem-and-leaf plot below. Determine the range and the interquartile range.` })
  ],
  cariJulat: [
    ({ Lx, J }) => ({ q: `The range of the data set ${Lx} is ${J}. Given x is the largest value, find the value of x.` }),
    ({ Lx, J }) => ({ q: `The data set ${Lx} has a range of ${J}. If x is greater than all the other values, calculate x.` }),
    ({ Lx, J }) => ({ q: `Given the range of ${Lx} is ${J} and x is the smallest value, determine the value of x.` })
  ],
  bandingJak: [
    ({ la, lb, LA, LB, nm }) => ({ q: `${vcap(nm)} of ${la}: ${LA}<br>${vcap(nm)} of ${lb}: ${LB}<br>Calculate the interquartile range of each set. Which set is more concentrated?` }),
    ({ la, lb, LA, LB }) => ({ q: `Compare the dispersion of the data of ${la} (${LA}) and ${lb} (${LB}) using the interquartile range.` }),
    ({ la, lb, LA, LB, nm }) => ({ q: `The following data are the ${nm} of ${la} and ${lb}.<br>${la}: ${LA}<br>${lb}: ${LB}<br>Which data are more dispersed based on the interquartile range?` })
  ],
  k821: [d => ({ q: d.q0, ans: d.a0, work: d.w0 }), d => ({ q: d.q1, ans: d.a1, work: d.w1 }), d => ({ q: d.q2, ans: d.a2, work: d.w2 })],

  /* ---------- 8.2.2 Varians & sisihan piawai ---------- */
  varS: [
    ({ L }) => ({ q: `Calculate the variance of the following data set.<br>${L}` }),
    ({ L, ctx }) => ({ q: `The following data show ${ctx}.<br>${L}<br>Find the variance of the data.` }),
    ({ L }) => ({ q: `By using the formula ${SKV} = ${fr(`Σ(x − ${SKXB})²`, `N`)}, find the variance of ${L}.` }),
    ({ L, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} finds that the variance of the data ${L} is ${wrong}. Is ${N} correct?` }, salah(N, ans, `${N} did not square the differences (x − ${SKXB}). The variance is the mean of the squares of the differences between each data and the mean.`)); }
  ],
  sdS: [
    ({ L }) => ({ q: `Calculate the standard deviation of the following data set.<br>${L}` }),
    ({ L, ctx }) => ({ q: `The following data show ${ctx}.<br>${L}<br>Find the variance and the standard deviation.` }),
    ({ L }) => ({ q: `By using the formula ${SKV} = ${fr(`Σx²`, `N`)} − ${SKXB}², find the standard deviation of ${L}.` }),
    ({ L, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the standard deviation of the data ${L} is ${wrong}. Is ${N} correct?` }, salah(N, ans, `${wrong} is the variance. The standard deviation is the square root of the variance.`)); }
  ],
  dariJum: [
    ({ n, sx, sx2 }) => ({ q: `For a set of ${n} data, Σx = ${sx} and Σx² = ${sx2}. Calculate the mean, variance and standard deviation.` }),
    ({ n, sx, sx2 }) => ({ q: `Given N = ${n}, Σx = ${sx} and Σx² = ${sx2}. Find the variance and standard deviation of the data set.` }),
    ({ n, sx, sx2 }) => ({ q: `The sum of ${n} numbers is ${sx} and the sum of the squares of the numbers is ${sx2}. Determine the standard deviation.` })
  ],
  varJadual: [
    ({ x }) => ({ q: `The frequency table below shows the ${x.toLowerCase()} of a group of pupils. Calculate the variance and standard deviation.` }),
    () => ({ q: 'Find the mean, variance and standard deviation of the data in the frequency table below.' }),
    () => ({ q: `By using ${SKV} = ${fr(`Σfx²`, `Σf`)} − ${SKXB}², calculate the variance of the data in the table below.` })
  ],
  bandingSd: [
    ({ la, lb, LA, LB, nm }) => ({ q: `${vcap(nm)} of ${la}: ${LA}<br>${vcap(nm)} of ${lb}: ${LB}<br>Calculate the standard deviation of each set. Which data are more consistent?` }),
    ({ la, lb, LA, LB }) => ({ q: `By using the standard deviation, compare the dispersion of the data of ${la} (${LA}) and ${lb} (${LB}).` }),
    ({ la, lb, LA, LB, nm }) => ({ q: `The following data are the ${nm} of ${la} and ${lb} in 5 trials.<br>${la}: ${LA}<br>${lb}: ${LB}<br>Which data are less dispersed? Show the calculation.` })
  ],
  cariSumX2: [
    ({ n, m, s }) => ({ q: `The mean and standard deviation of ${n} numbers are ${m} and ${s} respectively. Find Σx and Σx².` }),
    ({ n, m, s }) => ({ q: `A set of ${n} data has a mean of ${m} and a standard deviation of ${s}. Calculate the sum of the squares of the data, Σx².` }),
    ({ n, m, v }) => ({ q: `For ${n} data, mean = ${m} and variance = ${v}. Determine the value of Σx².` })
  ],
  k822: [d => ({ q: d.q0, ans: d.a0, work: d.w0 }), d => ({ q: d.q1, ans: d.a1, work: d.w1 }), d => ({ q: d.q2, ans: d.a2, work: d.w2 })],

  /* ---------- 8.2.3 Plot kotak ---------- */
  bacaKotak: [
    ({ nm, who, what }) => ({ q: `The box plot below shows the ${nm} of a group of ${who}. State ${what}.` }),
    ({ what }) => ({ q: `Based on the box plot below, what is ${what}?` }),
    ({ what, who }) => ({ q: `The box plot below represents the data of several ${who}. Determine ${what}.` })
  ],
  julatKotak: [
    ({ nm, who }) => ({ q: `The box plot below shows the ${nm} of a group of ${who}. Calculate the range and the interquartile range.` }),
    () => ({ q: 'Based on the box plot below, find the range and the interquartile range.' }),
    ({ who }) => ({ q: `The box plot below represents the data of several ${who}. Determine the range and the interquartile range of the data.` }),
    ({ wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the interquartile range of the data in the box plot below is ${wrong}, that is the overall length of the plot. Is ${N} correct?` }, salah(N, ans, `The overall length is the range. The interquartile range is the length of the box, ${SKQ3} − ${SKQ1}.`)); }
  ],
  limaNilai: [
    ({ L }) => ({ q: `Determine the minimum value, ${SKQ1}, the median, ${SKQ3} and the maximum value of the following data.<br>${L}` }),
    ({ L, ctx }) => ({ q: `The following data show ${ctx}.<br>${L}<br>State the five values needed to construct a box plot.` }),
    ({ L }) => ({ q: `Before constructing a box plot for the data ${L}, find the five values needed.` })
  ],
  binaKotak: [
    ({ L, ctx }) => ({ q: `The following data show ${ctx}.<br>${L}<br>Construct a box plot for the data.` }),
    ({ L }) => ({ q: `Draw a box plot for the data ${L}. State the interquartile range.` }),
    ({ L }) => ({ q: `Represent the following data with a box plot above a scaled number line.<br>${L}` })
  ],
  bandingKotak: [
    ({ la, lb, nm }) => ({ q: `The box plots below show the ${nm} of ${la} and ${lb}. Compare the medians and the interquartile ranges. Which group is more consistent?` }),
    ({ la, lb }) => ({ q: `Based on the two box plots below, compare the dispersion of the data of ${la} and ${lb}.` }),
    ({ la, lb }) => ({ q: `The two box plots below represent ${la} and ${lb}. State the group that has a higher median and the group that is less dispersed.` })
  ],
  peratus: [
    ({ N, who, what }) => ({ q: `The box plot below shows the data of ${N} ${who}. Estimate the number of ${who} who ${what}.` }),
    ({ N, who, what }) => ({ q: `A total of ${N} ${who} are involved. Based on the box plot below, how many ${who} ${what}?` }),
    ({ N, who, what }) => ({ q: `The box plot below represents ${N} ${who}. About how many ${who} ${what}?` })
  ],
  k823: [d => ({ q: d.q0, ans: d.a0, work: d.w0 }), d => ({ q: d.q1, ans: d.a1, work: d.w1 }), d => ({ q: d.q2, ans: d.a2, work: d.w2 })],

  /* ---------- 8.2.4 Perubahan & perbandingan ---------- */
  tambahK: [
    ({ m, J, Q, s, opTxt }) => ({ q: `A data set has a mean of ${m}, a range of ${J}, an interquartile range of ${Q} and a standard deviation of ${s}. Each value ${opTxt}. Find the new mean, range, interquartile range and standard deviation.` }),
    ({ m, J, Q, s, opTxt }) => ({ q: `Mean = ${m}, range = ${J}, interquartile range = ${Q}, standard deviation = ${s}. If each data ${opTxt}, state the new values.` }),
    ({ m, J, Q, s, k, add }) => ({ q: add ? `The marks of a quiz have a mean of ${m}, a range of ${J}, an interquartile range of ${Q} and a standard deviation of ${s}. The teacher adds ${k} bonus marks to every pupil. Find the new mean, range, interquartile range and standard deviation.` : `The running times of a group of pupils have a mean of ${m} minutes, a range of ${J} minutes, an interquartile range of ${Q} minutes and a standard deviation of ${s} minutes. After training, the time of every pupil decreases by ${k} minutes. Find the new values.` }),
    ({ m, J, Q, s, opTxt, ans }) => { const N = vnama(); return Object.assign({ q: `A data set has a mean of ${m}, a range of ${J}, an interquartile range of ${Q} and a standard deviation of ${s}. Each value ${opTxt}. ${N} says all these values also change. Is ${N} correct?` }, salah(N, ans, 'Adding or subtracting a constant only changes the mean; the measures of dispersion do not change.')); }
  ],
  darabK: [
    ({ J, Q, s, opTxt }) => ({ q: `A data set has a range of ${J}, an interquartile range of ${Q} and a standard deviation of ${s}. Each value ${opTxt}. Find the new range, interquartile range, standard deviation and variance.` }),
    ({ J, Q, s, opTxt }) => ({ q: `Range = ${J}, interquartile range = ${Q} and standard deviation = ${s}. If each data ${opTxt}, determine the new range, interquartile range, standard deviation and variance.` }),
    ({ J, Q, s, k, mul }) => ({ q: mul ? `The masses of some parcels have a range of ${J} kg, an interquartile range of ${Q} kg and a standard deviation of ${s} kg. The mass of each parcel is multiplied ${k} times. Find the new range, interquartile range, standard deviation and variance.` : `The lengths of some sticks have a range of ${J} cm, an interquartile range of ${Q} cm and a standard deviation of ${s} cm. Each stick is cut into ${k} equal parts. Find the range, interquartile range, standard deviation and variance of the length of one part.` }),
    ({ J, Q, s, opTxt, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `A data set has a range of ${J}, an interquartile range of ${Q} and a standard deviation of ${s}. Each value ${opTxt}. ${N} says the new variance is ${wrong}. Is ${N} correct?` }, salah(N, ans, 'The variance changes by a factor of k², not k.')); }
  ],
  pencilanKenal: [
    ({ L }) => ({ q: `Identify the outlier in the following data set. Which measure of dispersion, the range or the interquartile range, is more suitable to be used?<br>${L}` }),
    ({ L, ctx }) => ({ q: `The following data show ${ctx}.<br>${L}<br>State the outlier and the most suitable measure of dispersion.` }),
    ({ L }) => ({ q: `The data set ${L} contains an outlier. State the outlier and explain the measure of dispersion that should be chosen.` })
  ],
  gabungK: [
    ({ m, s, a, b }) => ({ q: `The mean and standard deviation of a data set are ${m} and ${s} respectively. Each value is multiplied by ${a}, then ${b} is added. Find the new mean, standard deviation and variance.` }),
    ({ m, s, a, b }) => ({ q: `A data set has a mean of ${m} and a standard deviation of ${s}. Each data is changed to ${a}x + ${b}. Calculate the mean, standard deviation and variance of the new data set.` }),
    ({ m, s, a, b }) => ({ q: `The marks of a test have a mean of ${m} and a standard deviation of ${s}. For scaling, each mark is multiplied by ${a} and ${b} is added. Determine the new mean, standard deviation and variance.` })
  ],
  pencilanKira: [
    ({ L, X }) => ({ q: `Data: ${L}. The value ${X} is added to the data set. Calculate the range and the interquartile range before and after ${X} is added. Which measure is more affected?` }),
    ({ L, X }) => ({ q: `The times, in minutes, taken by some pupils to complete an assignment are ${L}. Another pupil takes ${X} minutes. Compare the range and the interquartile range before and after the data ${X} is added.` }),
    ({ L, X }) => ({ q: `An outlier, ${X}, is added to the data set ${L}. Find the new range and interquartile range and state the measure that is less affected.` })
  ],
  bandingMinSd: [
    ({ la, lb, LA, LB, nm }) => ({ q: `${vcap(nm)} of ${la}: ${LA}<br>${vcap(nm)} of ${lb}: ${LB}<br>Calculate the mean and standard deviation of each set. Who should be chosen to represent the school if the coach wants a consistent participant?` }),
    ({ la, lb, LA, LB, nm }) => ({ q: `The following data are the ${nm} of ${la} and ${lb}.<br>${la}: ${LA}<br>${lb}: ${LB}<br>Compare the mean and standard deviation, then make a conclusion.` }),
    ({ la, lb, LA, LB }) => ({ q: `By using the mean and standard deviation, compare the performance of ${la} (${LA}) and ${lb} (${LB}).` })
  ],
  k824: [d => ({ q: d.q0, ans: d.a0, work: d.w0 }), d => ({ q: d.q1, ans: d.a1, work: d.w1 }), d => ({ q: d.q2, ans: d.a2, work: d.w2 })]
};

/* =================== penjana soalan =================== */
const SK = {};
SK.bs = (r, list, k) => { const [s, ok, why] = k == null ? r.p(list) : list[k % list.length]; return GEN_LQ('bs', { s, ok, work: [why] }); };

/* ---------- 8.1.1 ---------- */
SK.plotJulat = (r) => {
  const c = r.p(SKPLOT), lo = r.i(0, 4), hi = lo + r.i(8, 10), n = r.i(9, 14);
  let d, mf; do { d = skData(r, n, lo, hi, 5); const cn = {}; d.forEach(v => (cn[v] = (cn[v] || 0) + 1)); mf = Math.max(...Object.values(cn)); } while (mf > 5 || mf === skJul(d));
  const ans = `Largest value = ${Math.max(...d)}, smallest value = ${Math.min(...d)}, range = ${skJul(d)}`;
  return GEN_LQ('plotJulat', { who: c.who, n, wrong: mf, ans, work: [`Read the leftmost and rightmost dots on the plot.`].concat(skJulWork(d)) }, { fig: skDotFig(d, lo, hi, c.x, `Dot plot of ${c.x.toLowerCase()}`) });
};
SK.bdBaca = (r, k) => {
  const c = r.p(SKBD), n = r.i(10, 14), d = skBDData(r, n), s = skSort(d);
  const kk = (k == null ? r.i(0, 3) : k) % 4;
  const what = ['the largest value and the smallest value', 'the range of the data', 'the number of data and the range', 'the smallest value and the range'][kk];
  const ans = [`Largest value = ${s[n - 1]}${c.u}, smallest value = ${s[0]}${c.u}`, `Range = ${skJul(d)}${c.u}`, `Number of data = ${n}, range = ${skJul(d)}${c.u}`, `Smallest value = ${s[0]}${c.u}, range = ${skJul(d)}${c.u}`][kk];
  const work = (kk === 2 ? [`Count the number of leaves: n = ${n}`] : []).concat([`Smallest value: first stem, first leaf = ${s[0]}`, `Largest value: last stem, last leaf = ${s[n - 1]}`], kk ? [`Range = ${s[n - 1]} − ${s[0]} = ${skJul(d)}${c.u}`] : []);
  return skFixU(GEN_LQ('bdBaca', { nm: c.nm, who: c.who, what, ans, work }, { fig: skStemFig(d, `Stem-and-leaf plot of ${c.nm}`, c.u) }), c.nm, c.u);
};
SK.bandingTitik = (r) => {
  const [la, lb] = r.p(SKDUA), c = r.p(SKPLOT), lo = r.i(0, 3), hi = lo + 10;
  let A, B; do { A = skData(r, r.i(8, 10), lo, hi, 4); B = skData(r, r.i(8, 10), lo, hi, 4); } while (Math.abs(skJul(A) - skJul(B)) < 3);
  const more = skJul(A) > skJul(B) ? la : lb, less = more === la ? lb : la;
  return GEN_LQ('bandingTitik', { la, lb, xl: c.x, ans: `Range of ${la} = ${skJul(A)}, range of ${lb} = ${skJul(B)}. The data of ${more} are more dispersed; the data of ${less} are more concentrated.`,
    work: [`Range of ${la} = ${Math.max(...A)} − ${Math.min(...A)} = ${skJul(A)}`, `Range of ${lb} = ${Math.max(...B)} − ${Math.min(...B)} = ${skJul(B)}`, `The range of ${more} is larger, so the data of ${more} are more dispersed.`] },
  { fig: skDot2Fig(A, B, lo, hi, la, lb, c.x) });
};
SK.binaBD = (r) => {
  const c = r.p(SKBD), n = r.i(10, 13), d = skShuf(r, skBDData(r, n)), st = skStems(d), ks = Object.keys(st).map(Number);
  const rows = []; for (let k = Math.min(...ks); k <= Math.max(...ks); k++) rows.push(`${k} | ${(st[k] || []).join(' ')}`);
  const v = vq('binaBD', { L: skL(d), nm: c.nm, who: c.who }), u = v.q.includes(c.nm) ? c.u : '';
  return { q: v.q, ans: `Range = ${skJul(d)}${u}`, kind: 'lukis', work: ['Stem = tens digit, leaf = units digit (arranged in ascending order):'].concat(rows, [`Key: ${Math.min(...ks)} | ${st[Math.min(...ks)][0]} means ${Math.min(...ks) * 10 + st[Math.min(...ks)][0]}`, `Range = ${Math.max(...d)} − ${Math.min(...d)} = ${skJul(d)}${u}`]), figAns: skStemFig(d, 'Stem-and-leaf plot (answer)', u) };
};
SK.binaTitik = (r) => {
  const c = r.p(SKCTX.slice(0, 2)), n = r.i(10, 14), lo = r.i(1, 4), hi = lo + r.i(6, 8);
  let d; do { d = skData(r, n, lo, hi, 5); } while (Math.max(...Object.values(d.reduce((o, v) => (o[v] = (o[v] || 0) + 1, o), {}))) > 5);
  const v = vq('binaTitik', { L: skL(d), ctx: c.t(n) });
  const s = skSort(d), mid = s.slice(Math.floor(n * .25), Math.ceil(n * .75));
  return { q: v.q, ans: `Range = ${skJul(d)}`, kind: 'lukis', work: [`Draw a number line from ${Math.min(...d)} to ${Math.max(...d)} and mark one ● for each data.`].concat(skJulWork(d), [`The middle half of the data lies between ${mid[0]} and ${mid[mid.length - 1]}.`]), figAns: skDotFig(d, Math.min(...d), Math.max(...d), '', 'Dot plot (answer)') };
};
SK.bandingBD = (r) => {
  const [la, lb] = r.p(SKDUA), c = r.p(SKBD);
  let A, B; do { A = skBDData(r, r.i(8, 10)); B = skBDData(r, r.i(8, 10)); } while (Math.abs(skJul(A) - skJul(B)) < 5 || Math.abs(Math.floor(Math.min(...A) / 10) - Math.floor(Math.min(...B) / 10)) > 1);
  const more = skJul(A) > skJul(B) ? la : lb, less = more === la ? lb : la;
  return skFixU(GEN_LQ('bandingBD', { la, lb, nm: c.nm, ans: `Range of ${la} = ${skJul(A)}${c.u}, range of ${lb} = ${skJul(B)}${c.u}. The data of ${less} are less dispersed, so they are more consistent.`,
    work: [`${la}: ${Math.max(...A)} − ${Math.min(...A)} = ${skJul(A)}`, `${lb}: ${Math.max(...B)} − ${Math.min(...B)} = ${skJul(B)}`, `The range of ${less} is smaller → the data of ${less} are more concentrated and consistent; the data of ${more} are more dispersed.`] },
  { fig: skStem2Fig(A, B, la, lb) }), c.nm, c.u);
};
SK.k811 = (r, k) => {
  const d = {};
  // (0) daun tidak diketahui dalam plot batang-dan-daun, julat diberi
  let A; do { A = skBDData(r, 9); } while (skSort(A)[8] % 10 > 6);
  const s = skSort(A), top = s[8], st0 = Math.floor(top / 10), x = r.i(top % 10 + 1, 9), J = st0 * 10 + x - s[0];
  const A2 = s.slice(0, 8).concat([st0 * 10 + x]);
  d.q0 = `The following data show the marks of 9 pupils: ${skL(s.slice(0, 8))} and ${st0}x, where ${st0}x is a two-digit number with tens digit ${st0} and units digit x. Given the range of the data is ${J} and ${st0}x is the highest mark. (a) Find the value of x. (b) Construct a stem-and-leaf plot for the data.`;
  d.a0 = `(a) x = ${x} (b) stem-and-leaf plot as in the working`;
  const stA = skStems(A2), ksA = Object.keys(stA).map(Number);
  d.w0 = [`Highest mark − ${s[0]} = ${J}`, `Highest mark = ${J} + ${s[0]} = ${J + s[0]}, so x = ${x}`].concat(ksA.map(kk => `${kk} | ${stA[kk].join(' ')}`), [`Key: ${ksA[0]} | ${stA[ksA[0]][0]} means ${ksA[0] * 10 + stA[ksA[0]][0]}`]);
  d.f0 = '';
  // (1) tambah satu data supaya julat dua set sama
  let P, Q; do { P = skData(r, 8, 2, 9, 4); Q = skData(r, 8, 0, 12, 5); } while (skJul(Q) - skJul(P) < 3 || Math.max(...P) + (skJul(Q) - skJul(P)) > 14);
  const need = Math.max(...P) + skJul(Q) - skJul(P);
  d.q1 = `The dot plots below show the number of books read by the pupils of Group P and Group Q. (a) Calculate the range of each group. (b) A new pupil joins Group P and the range of Group P becomes equal to the range of Group Q. The pupil reads more books than all the other pupils in Group P. How many books did the pupil read?`;
  d.f1 = skDot2Fig(P, Q, 0, 14, 'Group P', 'Group Q', 'Number of books');
  d.a1 = `(a) Range of P = ${skJul(P)}, range of Q = ${skJul(Q)} (b) ${need} books`;
  d.w1 = [`(a) Range of P = ${Math.max(...P)} − ${Math.min(...P)} = ${skJul(P)}`, `Range of Q = ${Math.max(...Q)} − ${Math.min(...Q)} = ${skJul(Q)}`, `(b) New value − ${Math.min(...P)} = ${skJul(Q)}`, `New value = ${skJul(Q)} + ${Math.min(...P)} = ${need}`];
  // (2) dua kelas: julat sama tetapi taburan berbeza
  let C1, C2; do { C1 = skData(r, 10, 3, 13, 6); const lo = Math.min(...C1), hi = Math.max(...C1); C2 = skShuf(r, skData(r, 8, lo + 1, hi - 1, 3).concat([lo, hi])); } while (skJul(C1) < 6 || Math.abs(skJak(C1) - skJak(C2)) < 2);
  const tA = skJak(C1) < skJak(C2) ? 'A' : 'B';
  d.q2 = `The dot plots below show the scores of 10 players of Team A and 10 players of Team B. (a) Show that both teams have the same range. (b) Is the range alone enough to compare the dispersion? Use the interquartile range to determine the team whose scores are more concentrated.`;
  d.f2 = skDot2Fig(C1, C2, 2, 14, 'Team A', 'Team B', 'Score');
  d.a2 = `(a) Range of A = range of B = ${skJul(C1)} (b) Not enough. IQR of A = ${skN(skJak(C1))}, IQR of B = ${skN(skJak(C2))}, so the scores of Team ${tA} are more concentrated.`;
  d.w2 = [`(a) A: ${Math.max(...C1)} − ${Math.min(...C1)} = ${skJul(C1)}; B: ${Math.max(...C2)} − ${Math.min(...C2)} = ${skJul(C2)}`,
    `(b) A: ${SKQ1} = ${skN(skQ1(C1))}, ${SKQ3} = ${skN(skQ3(C1))}, IQR = ${skN(skJak(C1))}`,
    `B: ${SKQ1} = ${skN(skQ1(C2))}, ${SKQ3} = ${skN(skQ3(C2))}, IQR = ${skN(skJak(C2))}`,
    `The range only uses two values. A smaller IQR shows that the middle 50% of the data are more concentrated.`];
  const kk = (k == null ? r.i(0, 2) : k) % 3, v = QV.k811[kk](d);
  return { q: v.q, ans: v.ans, work: v.work, fig: d['f' + kk] || '' };
};

/* ---------- 8.2.1 ---------- */
SK.julat = (r) => {
  const c = r.p(SKCTX), n = r.i(6, 10);
  let d; do { d = skData(r, n, c.lo, c.hi, 5); } while (d[n - 1] - d[0] === skJul(d) || d[n - 1] - d[0] <= 0);
  return skFixU(GEN_LQ('julat', { L: skL(d), ctx: c.t(n), wrong: skN(d[n - 1] - d[0]), ans: `Range = ${skN(skJul(d))}${c.u}`, work: skJulWork(d) }), c.t(n), c.u);
};
SK.kuartil = (r, k) => {
  const c = r.p(SKCTX), n = k == null ? r.i(7, 12) : [7, 8, 9, 10, 11, 12][k % 6], Q = (k == null ? r.f() < .5 : k % 2 === 0) ? SKQ1 : SKQ3;
  const d = skData(r, n, c.lo, c.hi, Math.min(n, 6)), val = Q === SKQ1 ? skQ1(d) : skQ3(d);
  const w = skQWork(d);
  return skFixU(GEN_LQ('kuartil', { L: skL(d), Q, ctx: c.t(n), ans: `${Q} = ${skN(val)}${c.u}`, work: Q === SKQ1 ? w.slice(0, 3) : [w[0], w[1], w[3]] }), c.t(n), c.u);
};
SK.jakS = (r, k) => {
  const c = r.p(SKCTX), n = k == null ? r.i(7, 12) : [8, 11, 9, 12, 7, 10][k % 6];
  const d = skData(r, n, c.lo, c.hi, Math.min(n, 6));
  return skFixU(GEN_LQ('jakS', { L: skL(d), ctx: c.t(n), wrong: skN(skQ1(d) + skQ3(d)), ans: `${SKQ1} = ${skN(skQ1(d))}, ${SKQ3} = ${skN(skQ3(d))}, interquartile range = ${skN(skJak(d))}${c.u}`,
    work: skQWork(d).concat([`Interquartile range = ${skN(skQ3(d))} − ${skN(skQ1(d))} = ${skN(skJak(d))}`]) }), c.t(n), c.u);
};
SK.jakBD = (r) => {
  const c = r.p(SKBD), n = r.i(11, 15), d = skBDData(r, n), s = skSort(d);
  return skFixU(GEN_LQ('jakBD', { nm: c.nm, who: c.who, n, ans: `Range = ${skJul(d)}${c.u}, interquartile range = ${skN(skJak(d))}${c.u}`,
    work: [`Range = ${s[n - 1]} − ${s[0]} = ${skJul(d)}`, skMedLine(s), `Before the median: ${skHalfLine(skLow(d), SKQ1)}`, `After the median: ${skHalfLine(skUp(d), SKQ3)}`, `IQR = ${skN(skQ3(d))} − ${skN(skQ1(d))} = ${skN(skJak(d))}`] },
  { fig: skStemFig(d, `Stem-and-leaf plot of ${c.nm}`, c.u) }), c.nm, c.u);
};
SK.cariJulat = (r) => {
  const n = r.i(5, 7);
  let d; do { d = skData(r, n - 1, 5, 30, n - 1); } while (new Set(d).size < n - 1);
  const mn = Math.min(...d), mx = Math.max(...d), J = r.i(skJul(d) + 2, Math.min(skJul(d) + 15, mx - 1));
  const all = skShuf(r, d.concat(['x'])), Lx = all.map(v => (v === 'x' ? 'x' : skN(v))).join(', ');
  const v = vq('cariJulat', { Lx, J }), big = /terbesar|lebih besar/.test(v.q), x = big ? mn + J : mx - J;
  return { q: v.q, ans: `x = ${x}`, work: big ? [`x is the largest value, smallest value = ${mn}`, `x − ${mn} = ${J}`, `x = ${J} + ${mn} = ${x}`] : [`x is the smallest value, largest value = ${mx}`, `${mx} − x = ${J}`, `x = ${mx} − ${J} = ${x}`] };
};
SK.bandingJak = (r) => {
  const [la, lb] = r.p(SKDUA), c = r.p(SKCTX);
  let A, B; do { A = skData(r, r.i(7, 9), c.lo, c.hi, 5); B = skData(r, r.i(7, 9), c.lo, c.hi, 5); } while (Math.abs(skJak(A) - skJak(B)) < 2);
  const less = skJak(A) < skJak(B) ? la : lb, more = less === la ? lb : la;
  const wA = skQWork(A), wB = skQWork(B);
  return GEN_LQ('bandingJak', { la, lb, LA: skL(A), LB: skL(B), nm: r.p(['quiz marks', 'scores', 'times, in minutes,', 'daily sales, in RM,']),
    ans: `IQR of ${la} = ${skN(skJak(A))}, IQR of ${lb} = ${skN(skJak(B))}. The data of ${less} are more concentrated; the data of ${more} are more dispersed.`,
    work: [`${la}: ${wA[0].replace('Arrange in ascending order', 'susun')}`, `${SKQ1} = ${skN(skQ1(A))}, ${SKQ3} = ${skN(skQ3(A))}, IQR = ${skN(skJak(A))}`,
      `${lb}: ${wB[0].replace('Arrange in ascending order', 'susun')}`, `${SKQ1} = ${skN(skQ1(B))}, ${SKQ3} = ${skN(skQ3(B))}, IQR = ${skN(skJak(B))}`, `The IQR of ${less} is smaller, so the middle 50% of the data of ${less} are more concentrated.`] });
};
SK.k821 = (r, k) => {
  const d = {};
  // (0) JAK diberi, cari x (x ialah Q3 dalam set 7 data)
  let s0, x, J; do { s0 = skSort(skData(r, 6, 3, 30, 6)); x = r.i(s0[4] + 1, s0[5] - 1); } while (!(x > s0[4] && x < s0[5]) || new Set(s0).size < 6);
  const full = s0.slice(0, 5).concat([x, s0[5]]);
  J = x - full[1];
  d.q0 = `The following data have been arranged in ascending order: ${skL(full.slice(0, 5))}, x, ${s0[5]}. Given the interquartile range is ${J}, find the value of x. Hence, calculate the range.`;
  d.a0 = `x = ${x}, range = ${s0[5] - full[0]}`;
  d.w0 = [`n = 7, median = 4th value = ${full[3]}`, `${SKQ1} = 2nd value = ${full[1]}, ${SKQ3} = 6th value = x`, `x − ${full[1]} = ${J}`, `x = ${x}`, `Range = ${s0[5]} − ${full[0]} = ${s0[5] - full[0]}`];
  // (1) jadual kekerapan kecil (n = 4k + 3 supaya kedudukan jelas)
  let xs, fs, data; do { const lo = r.i(1, 3); xs = [0, 1, 2, 3, 4, 5].map(t => lo + t); fs = xs.map(() => r.i(1, 5)); data = []; xs.forEach((v, i) => { for (let t = 0; t < fs[i]; t++) data.push(v); }); } while (data.length % 4 !== 3 || data.length < 11);
  d.f1 = skTabFig('Number of siblings', xs, fs);
  const n1 = data.length;
  d.q1 = `The frequency table below shows the number of siblings of ${n1} pupils. Find the range, ${SKQ1}, ${SKQ3} and the interquartile range.`;
  d.a1 = `Range = ${skJul(data)}, ${SKQ1} = ${skN(skQ1(data))}, ${SKQ3} = ${skN(skQ3(data))}, interquartile range = ${skN(skJak(data))}`;
  const cum = []; let t0 = 0; fs.forEach(f => { t0 += f; cum.push(t0); });
  d.w1 = [`Range = ${Math.max(...data)} − ${Math.min(...data)} = ${skJul(data)}`, `n = ${n1}: median = ${(n1 + 1) / 2}th value`, `The part before the median has ${(n1 - 1) / 2} data → ${SKQ1} = ${(n1 + 1) / 4}th value`, `${SKQ3} = ${3 * (n1 + 1) / 4}th value`, `Cumulative frequency: ${cum.join(', ')}`, `${SKQ1} = ${skN(skQ1(data))}, ${SKQ3} = ${skN(skQ3(data))}`, `IQR = ${skN(skQ3(data))} − ${skN(skQ1(data))} = ${skN(skJak(data))}`];
  // (2) julat lawan JAK apabila pencilan ditambah
  let D; do { D = skData(r, 7, 10, 25, 6); } while (new Set(D).size < 6);
  const X = Math.max(...D) + r.i(25, 40), D2 = D.concat([X]);
  d.q2 = `The times, in seconds, taken by 7 participants to solve a puzzle are ${skL(D)}. Another participant takes ${X} seconds. (a) Calculate the range and interquartile range for the 7 participants. (b) Calculate the range and interquartile range for the 8 participants. (c) Which measure is more suitable to represent the dispersion of the data of the 8 participants? Give a reason.`;
  d.a2 = `(a) Range = ${skJul(D)}, IQR = ${skN(skJak(D))} (b) Range = ${skJul(D2)}, IQR = ${skN(skJak(D2))} (c) The interquartile range, because ${X} is an outlier that affects the range greatly.`;
  d.w2 = [`(a) ${skQWork(D)[0]}`, `Range = ${skJul(D)}; ${SKQ1} = ${skN(skQ1(D))}, ${SKQ3} = ${skN(skQ3(D))}, IQR = ${skN(skJak(D))}`, `(b) ${skQWork(D2)[0]}`, `Range = ${X} − ${Math.min(...D)} = ${skJul(D2)}; ${SKQ1} = ${skN(skQ1(D2))}, ${SKQ3} = ${skN(skQ3(D2))}, IQR = ${skN(skJak(D2))}`, `(c) The range changes ${skJul(D)} → ${skJul(D2)}, the IQR only changes ${skN(skJak(D))} → ${skN(skJak(D2))}.`];
  const kk = (k == null ? r.i(0, 2) : k) % 3, v = QV.k821[kk](d);
  return { q: v.q, ans: v.ans, work: v.work, fig: d['f' + kk] || '' };
};

/* ---------- 8.2.2 ---------- */
SK.varS = (r, k) => {
  const c = r.p(SKCTX), n = k == null ? r.p([4, 5, 5, 6]) : [4, 5, 6][k % 3];
  let d, m, wrong; do { d = skVarData(r, n, c.lo, c.lo + 12); m = skMean(d); wrong = skSum(d.map(x => Math.abs(x - m))) / n; } while (Math.abs(wrong - skVar(d)) < 1e-9);
  return GEN_LQ('varS', { L: skL(d), ctx: c.t(n), wrong: skN(wrong), ans: `Variance = ${skN(skVar(d))}`, work: skVarWorkDef(d) });
};
SK.sdS = (r, k) => {
  const c = r.p(SKCTX), n = k == null ? r.p([4, 5, 5]) : [5, 4][k % 2];
  let d; do { d = skVarData(r, n, c.lo, c.lo + 12); } while (skVar(d) < 1.5);
  return GEN_LQ('sdS', { L: skL(d), ctx: c.t(n), wrong: skN(skVar(d)), ans: `Variance = ${skN(skVar(d))}, standard deviation = ${skSdT(skVar(d))}`, work: skVarWorkAlt(d) });
};
SK.dariJum = (r) => {
  let n, m, K, v; do { n = r.p([4, 5, 8, 10]); m = r.i(4, 20); K = r.i(n * 2, n * 30); v = K / n; } while (!skClean(v) || !skClean(skSdV(v)));
  const sx = n * m, sx2 = n * m * m + K;
  return GEN_LQ('dariJum', { n, sx, sx2, ans: `Mean = ${m}, variance = ${skN(v)}, standard deviation = ${skSdT(v)}`,
    work: [`${SKXB} = ${fr(`Σx`, `N`)} = ${fr(`${sx}`, `${n}`)} = ${m}`, `${SKV} = ${fr(`Σx²`, `N`)} − ${SKXB}² = ${fr(`${sx2}`, `${n}`)} − ${m}²`, `= ${skN(sx2 / n)} − ${m * m} = ${skN(v)}`, `σ = ${rt(skN(v))} = ${skSdT(v)}`] });
};
SK.varJadual = (r) => {
  const ctxs = ['Number of siblings', 'Number of books read', 'Number of goals', 'Shoe size'];
  let xs, fs, sf, sfx, sfx2, m, v; do {
    const lo = r.i(1, 5); xs = [0, 1, 2, 3, 4].map(t => lo + t); fs = xs.map(() => r.i(1, 9));
    sf = skSum(fs); sfx = skSum(xs.map((x, i) => x * fs[i])); sfx2 = skSum(xs.map((x, i) => x * x * fs[i])); m = sfx / sf; v = sfx2 / sf - m * m;
  } while (!Number.isInteger(m) || !skClean(sfx2 / sf) || !skClean(v));
  const x = r.p(ctxs);
  return GEN_LQ('varJadual', { x, ans: `Mean = ${m}, variance = ${skN(v)}, standard deviation = ${skSdT(v)}`,
    work: [`Σf = ${skPlus(fs)} = ${sf}`, `Σfx = ${xs.map((t, i) => `${t}(${fs[i]})`).join(' + ')} = ${sfx}, ${SKXB} = ${fr(`${sfx}`, `${sf}`)} = ${m}`,
      `Σfx² = ${xs.map((t, i) => `${t}²(${fs[i]})`).join(' + ')} = ${sfx2}`, `${SKV} = ${fr(`${sfx2}`, `${sf}`)} − ${m}² = ${skN(sfx2 / sf)} − ${m * m} = ${skN(v)}`, `σ = ${rt(skN(v))} = ${skSdT(v)}`] },
  { fig: skTabFig(x, xs, fs) });
};
SK.bandingSd = (r) => {
  const [la, lb] = r.p(SKDUA), nm = r.p(['scores', 'times, in seconds,', 'throwing distances, in m,']);
  let A, B; do { A = skVarData(r, 5, 10, 20); B = skVarData(r, 5, 8, 24); } while (Math.abs(skVar(A) - skVar(B)) < 3);
  const less = skVar(A) < skVar(B) ? la : lb;
  return GEN_LQ('bandingSd', { la, lb, LA: skL(A), LB: skL(B), nm, ans: `σ of ${la} = ${skSdT(skVar(A))}, σ of ${lb} = ${skSdT(skVar(B))}. ${less} is more consistent (less dispersed).`,
    work: [`${la}: ${SKXB} = ${skN(skMean(A))}, ${SKV} = ${fr(`${skN(skSq(A))}`, `5`)} − ${skN(skMean(A))}² = ${skN(skVar(A))}, σ = ${skSdT(skVar(A))}`,
      `${lb}: ${SKXB} = ${skN(skMean(B))}, ${SKV} = ${fr(`${skN(skSq(B))}`, `5`)} − ${skN(skMean(B))}² = ${skN(skVar(B))}, σ = ${skSdT(skVar(B))}`,
      `The standard deviation of ${less} is smaller, so the data of ${less} are more concentrated around the mean.`] });
};
SK.cariSumX2 = (r) => {
  const n = r.i(5, 12), m = r.i(5, 25), s = r.i(2, 6), v = s * s;
  const q = vq('cariSumX2', { n, m, s, v });
  const sx2 = n * (v + m * m);
  return { q: q.q, ans: /Σx dan/.test(q.q) ? `Σx = ${n * m}, Σx² = ${sx2}` : `Σx² = ${sx2}`,
    work: [`Σx = N × ${SKXB} = ${n} × ${m} = ${n * m}`, `${SKV} = ${v}`, `${fr(`Σx²`, `${n}`)} − ${m}² = ${v}`, `${fr(`Σx²`, `${n}`)} = ${v + m * m}`, `Σx² = ${n} × ${v + m * m} = ${sx2}`] };
};
SK.k822 = (r, k) => {
  const d = {};
  // (0) cari x daripada min, kemudian sisihan piawai
  let D, x, j; do { D = skVarData(r, 5, 4, 16); j = r.i(0, 4); x = D[j]; } while (D.filter(t => t === x).length > 1);
  const Lx = D.map((t, i) => (i === j ? 'x' : skN(t))).join(', '), m = skMean(D), rest = D.filter((_, i) => i !== j);
  d.q0 = `The mean of the data set ${Lx} is ${m}. (a) Find the value of x. (b) Calculate the standard deviation of the data set.`;
  d.a0 = `(a) x = ${x} (b) σ = ${skSdT(skVar(D))}`;
  d.w0 = [`(a) ${skPlus(rest)} + x = ${m} × 5 = ${5 * m}`, `x = ${5 * m} − ${skSum(rest)} = ${x}`].concat(skVarWorkAlt(D).slice(1).map((w, i) => (i ? '' : '(b) ') + w));
  // (1) gabung dua kumpulan
  let nA, nB, mA, mB, vA, vB, N, SX, SX2, M, V; do {
    nA = r.p([4, 5, 6]); nB = r.p([4, 5, 6]); mA = r.i(8, 15); mB = r.i(8, 15); vA = r.i(2, 9); vB = r.i(2, 9);
    N = nA + nB; SX = nA * mA + nB * mB; SX2 = nA * (vA + mA * mA) + nB * (vB + mB * mB); M = SX / N; V = SX2 / N - M * M;
  } while (!Number.isInteger(M) || !skClean(V) || !skClean(SX2 / N) || mA === mB);
  d.q1 = `Group A consists of ${nA} pupils with a mean score of ${mA} and a variance of ${vA}. Group B consists of ${nB} pupils with a mean score of ${mB} and a variance of ${vB}. Calculate the mean and standard deviation of the scores of the combined groups.`;
  d.a1 = `Mean = ${M}, standard deviation = ${skSdT(V)}`;
  d.w1 = [`A: Σx = ${nA} × ${mA} = ${nA * mA}, Σx² = ${nA}(${vA} + ${mA}²) = ${nA * (vA + mA * mA)}`, `B: Σx = ${nB} × ${mB} = ${nB * mB}, Σx² = ${nB}(${vB} + ${mB}²) = ${nB * (vB + mB * mB)}`,
    `Combined: N = ${N}, Σx = ${SX}, Σx² = ${SX2}`, `${SKXB} = ${fr(`${SX}`, `${N}`)} = ${M}`, `${SKV} = ${fr(`${SX2}`, `${N}`)} − ${M}² = ${skN(SX2 / N)} − ${M * M} = ${skN(V)}`, `σ = ${rt(skN(V))} = ${skSdT(V)}`];
  // (2) buang satu nilai
  let n2, m2, v2, y, SXa, SX2a, M2, V2; do {
    n2 = r.p([6, 8, 9, 11]); m2 = r.i(10, 20); v2 = r.i(3, 12); y = r.i(m2 - 6, m2 + 8);
    SXa = n2 * m2; SX2a = n2 * (v2 + m2 * m2); M2 = (SXa - y) / (n2 - 1); V2 = (SX2a - y * y) / (n2 - 1) - M2 * M2;
  } while (!Number.isInteger(M2) || !skClean(V2) || !skClean((SX2a - y * y) / (n2 - 1)) || V2 <= 0 || y === m2);
  d.q2 = `The mean and variance of ${n2} numbers are ${m2} and ${v2} respectively. (a) Find Σx and Σx². (b) The number ${y} is removed from the set. Calculate the mean and variance of the remaining numbers.`;
  d.a2 = `(a) Σx = ${SXa}, Σx² = ${SX2a} (b) Mean = ${M2}, variance = ${skN(V2)}`;
  d.w2 = [`(a) Σx = ${n2} × ${m2} = ${SXa}`, `Σx² = ${n2}(${v2} + ${m2}²) = ${SX2a}`, `(b) New Σx = ${SXa} − ${y} = ${SXa - y}, new Σx² = ${SX2a} − ${y}² = ${SX2a - y * y}`, `${SKXB} = ${fr(`${SXa - y}`, `${n2 - 1}`)} = ${M2}`, `${SKV} = ${fr(`${SX2a - y * y}`, `${n2 - 1}`)} − ${M2}² = ${skN(V2)}`];
  const kk = (k == null ? r.i(0, 2) : k) % 3, v = QV.k822[kk](d);
  return { q: v.q, ans: v.ans, work: v.work, fig: '' };
};

/* ---------- 8.2.3 ---------- */
const SKWHAT = [['the median', 2], ['the first quartile, Q<sub>1</sub>', 1], ['the third quartile, Q<sub>3</sub>', 3], ['the minimum value and the maximum value', -1], ['the median and Q<sub>3</sub>', -2]];
SK.bacaKotak = (r, k) => {
  const c = r.p(SKBOX), v = skFive(r, c), [what, i] = SKWHAT[(k == null ? r.i(0, 4) : k) % 5];
  const ans = i >= 0 ? `${vcap(what.replace(/, Q<sub>\d<\/sub>/, ''))} = ${skN(v[i])}${c.u}` : i === -1 ? `Minimum value = ${v[0]}${c.u}, maximum value = ${v[4]}${c.u}` : `Median = ${v[2]}${c.u}, Q<sub>3</sub> = ${v[3]}${c.u}`;
  return GEN_LQ('bacaKotak', { nm: c.nm, who: c.who, what, ans, work: [`Five values of the box plot: minimum ${v[0]}, Q<sub>1</sub> ${v[1]}, median ${v[2]}, Q<sub>3</sub> ${v[3]}, maximum ${v[4]}`, i === 2 || i === -2 ? 'The median is the line inside the box.' : i === -1 ? 'The minimum and maximum values are the ends of the whiskers.' : 'Q<sub>1</sub> is the left edge of the box and Q<sub>3</sub> is the right edge of the box.'] },
  { fig: skBoxFig([{ v }], c.lo, c.hi, c.st, c.x, `Box plot of ${c.nm}`) });
};
SK.julatKotak = (r) => {
  const c = r.p(SKBOX), v = skFive(r, c);
  return GEN_LQ('julatKotak', { nm: c.nm, who: c.who, wrong: skN(v[4] - v[0]), ans: `Range = ${v[4] - v[0]}${c.u}, interquartile range = ${v[3] - v[1]}${c.u}`,
    work: [`Minimum = ${v[0]}, maximum = ${v[4]} → range = ${v[4]} − ${v[0]} = ${v[4] - v[0]}`, `Q<sub>1</sub> = ${v[1]}, Q<sub>3</sub> = ${v[3]} → IQR = ${v[3]} − ${v[1]} = ${v[3] - v[1]}`] },
  { fig: skBoxFig([{ v }], c.lo, c.hi, c.st, c.x, `Box plot of ${c.nm}`) });
};
SK.limaNilai = (r, k) => {
  const c = r.p(SKCTX), n = k == null ? r.i(7, 12) : [9, 10, 11, 8][k % 4], d = skData(r, n, c.lo, c.hi, Math.min(n, 6)), f = skFiveOf(d);
  return GEN_LQ('limaNilai', { L: skL(d), ctx: c.t(n), ans: `Minimum = ${skN(f[0])}, ${SKQ1} = ${skN(f[1])}, median = ${skN(f[2])}, ${SKQ3} = ${skN(f[3])}, maximum = ${skN(f[4])}`,
    work: skQWork(d).concat([`Minimum value = ${skN(f[0])}, maximum value = ${skN(f[4])}`]) });
};
SK.binaKotak = (r) => {
  const c = r.p(SKCTX), n = r.i(9, 12), d = skData(r, n, c.lo, c.hi, 6), f = skFiveOf(d);
  const lo = Math.floor(f[0] / 2) * 2 - 2, hi = Math.ceil(f[4] / 2) * 2 + 2;
  const v = vq('binaKotak', { L: skL(d), ctx: c.t(n) });
  return { q: v.q, ans: `Minimum = ${skN(f[0])}, ${SKQ1} = ${skN(f[1])}, median = ${skN(f[2])}, ${SKQ3} = ${skN(f[3])}, maximum = ${skN(f[4])}; IQR = ${skN(f[3] - f[1])}`, kind: 'lukis',
    work: skQWork(d).concat([`Draw a scaled number line from ${lo} to ${hi}.`, `Draw a box from ${skN(f[1])} to ${skN(f[3])}, a median line at ${skN(f[2])}, and whiskers to ${skN(f[0])} and ${skN(f[4])}.`]),
    figAns: skBoxFig([{ v: f }], lo, hi, 1, '', 'Box plot (answer)') };
};
SK.bandingKotak = (r) => {
  const [la, lb] = r.p(SKDUA), c = r.p(SKBOX);
  let A, B; do { A = skFive(r, c); B = skFive(r, c); } while (A[2] === B[2] || Math.abs((A[3] - A[1]) - (B[3] - B[1])) < 2 * c.st);
  const hiM = A[2] > B[2] ? la : lb, lessQ = (A[3] - A[1]) < (B[3] - B[1]) ? la : lb;
  return GEN_LQ('bandingKotak', { la, lb, nm: c.nm, ans: `Median of ${la} = ${A[2]}, median of ${lb} = ${B[2]}; IQR of ${la} = ${A[3] - A[1]}, IQR of ${lb} = ${B[3] - B[1]}. ${hiM} has a higher median; ${lessQ} is more consistent (smaller IQR).`,
    work: [`${la}: median = ${A[2]}, IQR = ${A[3]} − ${A[1]} = ${A[3] - A[1]}, range = ${A[4] - A[0]}`, `${lb}: median = ${B[2]}, IQR = ${B[3]} − ${B[1]} = ${B[3] - B[1]}, range = ${B[4] - B[0]}`, `A shorter box (small IQR) means the middle 50% of the data are more concentrated.`] },
  { fig: skBoxFig([{ v: A, lab: la, c: 'tr' }, { v: B, lab: lb, c: 'pa' }], c.lo, c.hi, c.st, c.x, `Box plots of ${la} and ${lb}`) });
};
SK.peratus = (r, k) => {
  const c = r.p(SKBOX), v = skFive(r, c), N = r.p([40, 60, 80, 100, 120, 200]);
  const opts = [[`recorded a value of more than ${v[3]}${c.u}`, 25, `More than ${SKQ3}: about 25% of the data`], [`recorded a value between ${v[1]}${c.u} and ${v[3]}${c.u}`, 50, `Between ${SKQ1} and ${SKQ3}: about 50% of the data`],
    [`recorded a value of less than ${v[2]}${c.u}`, 50, 'Less than the median: about 50% of the data'], [`recorded a value of more than ${v[1]}${c.u}`, 75, `More than ${SKQ1}: about 75% of the data`], [`recorded a value of less than ${v[1]}${c.u}`, 25, `Less than ${SKQ1}: about 25% of the data`]];
  const [what, p, w] = opts[(k == null ? r.i(0, 4) : k) % 5], a = p * N / 100;
  return GEN_LQ('peratus', { N, who: c.who, what, ans: `About ${a}`, work: [`Five values: ${v.join(', ')}`, w, `${p}% × ${N} = ${a}`] },
  { fig: skBoxFig([{ v }], c.lo, c.hi, c.st, c.x, `Box plot of ${c.nm}`) });
};
SK.k823 = (r, k) => {
  const d = {};
  // (0) plot batang-dan-daun → plot kotak
  const D = skBDData(r, 15), f = skFiveOf(D);
  d.f0 = skStemFig(D, 'Stem-and-leaf plot of the masses of 15 pupils', ' kg');
  d.q0 = `The stem-and-leaf plot below shows the masses, in kg, of 15 pupils. (a) Find ${SKQ1}, the median and ${SKQ3}. (b) Construct a box plot for the data. (c) Calculate the interquartile range.`;
  d.a0 = `(a) ${SKQ1} = ${skN(f[1])} kg, median = ${skN(f[2])} kg, ${SKQ3} = ${skN(f[3])} kg (b) box plot (c) IQR = ${skN(f[3] - f[1])} kg`;
  d.w0 = [`(a) n = 15: median = 8th value = ${skN(f[2])}`, `${SKQ1} = 4th value = ${skN(f[1])}, ${SKQ3} = 12th value = ${skN(f[3])}`, `(b) Minimum = ${f[0]}, maximum = ${f[4]}; draw a box from ${skN(f[1])} to ${skN(f[3])} with a median line at ${skN(f[2])}`, `(c) IQR = ${skN(f[3])} − ${skN(f[1])} = ${skN(f[3] - f[1])} kg`];
  // (1) plot kotak + data dengan nilai hilang
  let s, x; do { s = skSort(skData(r, 11, 10, 40, 9)); } while (new Set(s).size < 10 || s[8] - s[7] < 2);
  x = s[8]; const shown = s.map((t, i) => (i === 8 ? 'x' : skN(t))).join(', ');
  const f1 = skFiveOf(s);
  d.q1 = `The following data have been arranged in ascending order: ${shown}. Given the interquartile range is ${skN(f1[3] - f1[1])}. (a) Find the value of x. (b) State the five values to construct a box plot.`;
  d.a1 = `(a) x = ${x} (b) ${skN(f1[0])}, ${skN(f1[1])}, ${skN(f1[2])}, ${skN(f1[3])}, ${skN(f1[4])}`;
  d.w1 = [`(a) n = 11: median = 6th value = ${s[5]}`, `${SKQ1} = 3rd value = ${s[2]}, ${SKQ3} = 9th value = x`, `x − ${s[2]} = ${skN(f1[3] - f1[1])}, so x = ${x}`, `(b) Minimum ${s[0]}, ${SKQ1} ${s[2]}, median ${s[5]}, ${SKQ3} ${x}, maximum ${s[10]}`];
  // (2) banding dua plot kotak dengan pencilan
  const c = SKBOX[0];
  let A, B; do { A = skFive(r, c); B = skFive(r, c); } while (Math.abs((A[3] - A[1]) - (B[3] - B[1])) < 10 || (A[4] - A[0]) === (B[4] - B[0]) || Math.sign((A[4] - A[0]) - (B[4] - B[0])) === Math.sign((A[3] - A[1]) - (B[3] - B[1])));
  d.f2 = skBoxFig([{ v: A, lab: 'Class A', c: 'tr' }, { v: B, lab: 'Class B', c: 'pa' }], c.lo, c.hi, c.st, 'Marks');
  const jA = A[4] - A[0], jB = B[4] - B[0], qA = A[3] - A[1], qB = B[3] - B[1];
  d.q2 = `The box plots below show the test marks of Class A and Class B. (a) Calculate the range and interquartile range of each class. (b) Which class is more dispersed if judged using the range? Using the interquartile range? (c) Which measure is better for comparing dispersion if there are outliers? Explain.`;
  d.a2 = `(a) A: range ${jA}, IQR ${qA}; B: range ${jB}, IQR ${qB} (b) Range: Class ${jA > jB ? 'A' : 'B'}; IQR: Class ${qA > qB ? 'A' : 'B'} (c) The interquartile range, because it is not affected by the minimum or maximum values that may be outliers.`;
  d.w2 = [`(a) A: ${A[4]} − ${A[0]} = ${jA}; ${A[3]} − ${A[1]} = ${qA}`, `B: ${B[4]} − ${B[0]} = ${jB}; ${B[3]} − ${B[1]} = ${qB}`, `(b) The two measures give different conclusions because the range depends on extreme values.`, `(c) The IQR measures the dispersion of the middle 50% of the data.`];
  const kk = (k == null ? r.i(0, 2) : k) % 3, v = QV.k823[kk](d);
  return { q: v.q, ans: v.ans, work: v.work, fig: d['f' + kk] || '' };
};

/* ---------- 8.2.4 ---------- */
function skStat(r) {
  const s = r.i(2, 9), Q = s + r.i(1, 5), J = Q + r.i(4, 15), m = r.i(20, 60) + (r.f() < .3 ? .5 : 0);
  return { s, Q, J, m };
}
SK.tambahK = (r, i) => {
  const add = i == null ? r.f() < .55 : i % 2 === 0, k = r.i(2, 9), S = skStat(r), opTxt = add ? `is increased by ${k}` : `is decreased by ${k}`;
  const nm = skN(add ? S.m + k : S.m - k), ans = `Mean = ${nm}, range = ${S.J}, interquartile range = ${S.Q}, standard deviation = ${S.s}`;
  const v = vq('tambahK', { m: skN(S.m), J: S.J, Q: S.Q, s: S.s, k, add, opTxt, ans });
  return { q: v.q, ans: v.ans, work: (v.work.length && /Tambah atau tolak pemalar hanya/.test(v.work[0]) ? [v.work[0]] : []).concat([`Mean ${opTxt}: ${skN(S.m)} ${add ? '+' : '−'} ${k} = ${nm}`, `Each value shifts by ${k}, the distances between the data do not change.`, `Range = ${S.J}, interquartile range = ${S.Q}, standard deviation = ${S.s} (unchanged)`]) };
};
SK.darabK = (r, i) => {
  const mul = i == null ? r.f() < .55 : i % 2 === 0, k = mul ? r.i(2, 5) : r.p([2, 4, 5]);
  let S; do { S = skStat(r); } while (!mul && ![S.J, S.Q, S.s].every(t => skClean(t / k) && skClean((t / k) * (t / k))));
  const f = t => (mul ? t * k : t / k), opTxt = mul ? `is multiplied by ${k}` : `is divided by ${k}`, sym = mul ? '×' : '÷';
  const sn = f(S.s), ans = `Range = ${skN(f(S.J))}, interquartile range = ${skN(f(S.Q))}, standard deviation = ${skN(sn)}, variance = ${skN(sn * sn)}`;
  const v = vq('darabK', { J: S.J, Q: S.Q, s: S.s, k, mul, opTxt, wrong: skN(mul ? S.s * S.s * k : S.s * S.s / k), ans });
  return { q: v.q, ans: v.ans, work: (/faktor k²/.test(v.work[0] || '') ? [v.work[0]] : []).concat([`Range = ${S.J} ${sym} ${k} = ${skN(f(S.J))}`, `Interquartile range = ${S.Q} ${sym} ${k} = ${skN(f(S.Q))}`, `Standard deviation = ${S.s} ${sym} ${k} = ${skN(sn)}`, `Variance = ${skN(sn)}² = ${skN(sn * sn)} (or ${S.s * S.s} ${sym} ${k}²)`]) };
};
SK.pencilanKenal = (r) => {
  const c = r.p([SKCTX[0], SKCTX[3], SKCTX[6], SKCTX[7]]), n = r.i(7, 9);
  const d = skData(r, n - 1, c.lo, c.lo + 8, 5), X = Math.max(...d) + r.i(20, 40);
  const all = skShuf(r, d.concat([X]));
  return GEN_LQ('pencilanKenal', { L: skL(all), ctx: c.t(n), ans: `Outlier = ${X}${c.u}. The interquartile range is more suitable.`,
    work: [`The other data lie between ${Math.min(...d)} and ${Math.max(...d)}; ${X} is much larger, so ${X} is an outlier.`, `Range = ${X} − ${Math.min(...d)} = ${X - Math.min(...d)} (affected by the outlier)`, `IQR = ${skN(skQ3(all))} − ${skN(skQ1(all))} = ${skN(skJak(all))} (does not use extreme values)`, 'Thus the interquartile range is more suitable.'] });
};
SK.gabungK = (r) => {
  const a = r.i(2, 5), b = r.i(1, 20), m = r.i(10, 40), s = r.i(2, 8);
  return GEN_LQ('gabungK', { a, b, m, s, ans: `Mean = ${a * m + b}, standard deviation = ${a * s}, variance = ${a * a * s * s}`,
    work: [`New mean = ${a}(${m}) + ${b} = ${a * m + b}`, `Multiply by ${a}: standard deviation = ${a} × ${s} = ${a * s}`, `Add ${b}: no effect on the standard deviation`, `Variance = ${a * s}² = ${a * a * s * s}`] });
};
SK.pencilanKira = (r) => {
  const n = r.p([6, 7, 8]);
  let d, X; do { d = skData(r, n, 8, 25, 5); X = Math.max(...d) + r.i(20, 45); } while (skJak(d.concat([X])) === skJak(d) && r.f() < .2);
  const d2 = d.concat([X]);
  return GEN_LQ('pencilanKira', { L: skL(d), X, ans: `Before: range = ${skJul(d)}, IQR = ${skN(skJak(d))}. After: range = ${skJul(d2)}, IQR = ${skN(skJak(d2))}. The range is more affected.`,
    work: [`Before: ${skQWork(d)[0]}`, `Range = ${skJul(d)}, ${SKQ1} = ${skN(skQ1(d))}, ${SKQ3} = ${skN(skQ3(d))}, IQR = ${skN(skJak(d))}`, `After: ${skQWork(d2)[0]}`, `Range = ${X} − ${Math.min(...d)} = ${skJul(d2)}, ${SKQ1} = ${skN(skQ1(d2))}, ${SKQ3} = ${skN(skQ3(d2))}, IQR = ${skN(skJak(d2))}`, `The range changes by ${skJul(d2) - skJul(d)}, the IQR changes by ${skN(Math.abs(skJak(d2) - skJak(d)))}.`] });
};
SK.bandingMinSd = (r) => {
  const [la, lb] = r.p(SKDUA.slice(3)), nm = r.p(['shot put scores, in m,', 'quiz marks', '100 m running times, in seconds,']);
  let A, B; do { A = skVarData(r, 5, 10, 18); B = skVarData(r, 5, 8, 22); } while (Math.abs(skVar(A) - skVar(B)) < 4 || Math.abs(skMean(A) - skMean(B)) > 2);
  const less = skVar(A) < skVar(B) ? la : lb;
  return GEN_LQ('bandingMinSd', { la, lb, LA: skL(A), LB: skL(B), nm,
    ans: `${la}: mean = ${skN(skMean(A))}, σ = ${skSdT(skVar(A))}; ${lb}: mean = ${skN(skMean(B))}, σ = ${skSdT(skVar(B))}. ${less} is more consistent because the standard deviation is smaller.`,
    work: [`${la}: ${SKXB} = ${fr(`${skSum(A)}`, `5`)} = ${skN(skMean(A))}, ${SKV} = ${fr(`${skN(skSq(A))}`, `5`)} − ${skN(skMean(A))}² = ${skN(skVar(A))}, σ = ${skSdT(skVar(A))}`,
      `${lb}: ${SKXB} = ${fr(`${skSum(B)}`, `5`)} = ${skN(skMean(B))}, ${SKV} = ${fr(`${skN(skSq(B))}`, `5`)} − ${skN(skMean(B))}² = ${skN(skVar(B))}, σ = ${skSdT(skVar(B))}`,
      `The means are almost the same. The standard deviation of ${less} is smaller, so ${less} is more consistent.`] });
};
SK.k824 = (r, k) => {
  const d = {};
  // (0) tambah satu nombor kepada Σx, Σx²
  let n, m, v, y, M, V; do { n = r.p([5, 7, 9, 11]); m = r.i(6, 15); v = r.i(2, 10); y = r.i(m - 5, m + 15); M = (n * m + y) / (n + 1); V = (n * (v + m * m) + y * y) / (n + 1) - M * M; } while (!Number.isInteger(M) || !skClean(V) || !skClean((n * (v + m * m) + y * y) / (n + 1)) || y === m);
  const SX = n * m, SX2 = n * (v + m * m);
  d.q0 = `For ${n} numbers, Σx = ${SX} and Σx² = ${SX2}. (a) Calculate the mean and variance. (b) The number ${y} is added to the set. Calculate the new mean and variance. (c) Is the new data set more dispersed? Explain.`;
  d.a0 = `(a) Mean = ${m}, variance = ${v} (b) Mean = ${M}, variance = ${skN(V)} (c) ${V > v ? 'Yes, the variance increases' : 'No, the variance decreases'}`;
  d.w0 = [`(a) ${SKXB} = ${fr(`${SX}`, `${n}`)} = ${m}; ${SKV} = ${fr(`${SX2}`, `${n}`)} − ${m}² = ${v}`, `(b) Σx = ${SX} + ${y} = ${SX + y}, Σx² = ${SX2} + ${y}² = ${SX2 + y * y}`, `${SKXB} = ${fr(`${SX + y}`, `${n + 1}`)} = ${M}`, `${SKV} = ${fr(`${SX2 + y * y}`, `${n + 1}`)} − ${M}² = ${skN(V)}`, `(c) Variance ${v} → ${skN(V)}`];
  // (1) penskalaan ax + b dan Σx²
  const a = r.i(2, 4), b = r.i(1, 10), m1 = r.i(5, 15), s1 = r.i(2, 5), n1 = r.p([10, 20, 25]);
  const M1 = a * m1 + b, S1 = a * s1;
  d.q1 = `A set of ${n1} data has a mean of ${m1} and a standard deviation of ${s1}. Each data is multiplied by ${a}, then ${b} is added. (a) Find the mean and standard deviation of the new data set. (b) Calculate Σx² of the new data set.`;
  d.a1 = `(a) Mean = ${M1}, standard deviation = ${S1} (b) Σx² = ${n1 * (S1 * S1 + M1 * M1)}`;
  d.w1 = [`(a) Mean = ${a}(${m1}) + ${b} = ${M1}`, `Standard deviation = ${a} × ${s1} = ${S1} (adding ${b} has no effect)`, `(b) ${SKV} = ${S1}² = ${S1 * S1}`, `${fr(`Σx²`, `${n1}`)} − ${M1}² = ${S1 * S1}`, `Σx² = ${n1}(${S1 * S1} + ${M1 * M1}) = ${n1 * (S1 * S1 + M1 * M1)}`];
  // (2) pilih wakil: min dan σ dua atlet
  let A, B; do { A = skVarData(r, 5, 11, 17); B = skVarData(r, 5, 10, 20); } while (skMean(B) <= skMean(A) || skVar(B) <= skVar(A) + 3 || skMean(B) - skMean(A) > 2);
  d.q2 = `The times, in seconds, of 5 runs of Athlete P are ${skL(A)} and of Athlete Q are ${skL(B)}. (a) Calculate the mean and standard deviation of the times of each athlete. (b) A shorter time is better. Which athlete should be chosen? Justify your answer using the mean and standard deviation.`;
  d.a2 = `(a) P: mean = ${skN(skMean(A))} s, σ = ${skSdT(skVar(A))} s; Q: mean = ${skN(skMean(B))} s, σ = ${skSdT(skVar(B))} s (b) Athlete P, because the mean time is shorter and the standard deviation is smaller (more consistent).`;
  d.w2 = [`(a) P: ${SKXB} = ${fr(`${skSum(A)}`, `5`)} = ${skN(skMean(A))}, ${SKV} = ${fr(`${skN(skSq(A))}`, `5`)} − ${skN(skMean(A))}² = ${skN(skVar(A))}, σ = ${skSdT(skVar(A))}`, `Q: ${SKXB} = ${fr(`${skSum(B)}`, `5`)} = ${skN(skMean(B))}, ${SKV} = ${fr(`${skN(skSq(B))}`, `5`)} − ${skN(skMean(B))}² = ${skN(skVar(B))}, σ = ${skSdT(skVar(B))}`, `(b) Mean of P < mean of Q and σ of P < σ of Q.`];
  const kk = (k == null ? r.i(0, 2) : k) % 3, v2 = QV.k824[kk](d);
  return { q: v2.q, ans: v2.ans, work: v2.work, fig: '' };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '8.1.1': {
    m: [() => SK.plotJulat(skRG), () => SK.bdBaca(skRG), () => SK.bandingTitik(skRG), () => SK.bs(skRG, SKBS1)],
    s: [() => SK.binaBD(skRG), () => SK.bandingBD(skRG), () => SK.binaTitik(skRG)],
    k: [() => SK.k811(skRG)]
  },
  '8.2.1': {
    m: [() => SK.julat(skRG), () => SK.kuartil(skRG), () => SK.jakS(skRG)],
    s: [() => SK.jakBD(skRG), () => SK.cariJulat(skRG), () => SK.bandingJak(skRG)],
    k: [() => SK.k821(skRG)]
  },
  '8.2.2': {
    m: [() => SK.varS(skRG), () => SK.sdS(skRG), () => SK.dariJum(skRG), () => SK.bs(skRG, SKBS2)],
    s: [() => SK.varJadual(skRG), () => SK.bandingSd(skRG), () => SK.cariSumX2(skRG)],
    k: [() => SK.k822(skRG)]
  },
  '8.2.3': {
    m: [() => SK.bacaKotak(skRG), () => SK.julatKotak(skRG), () => SK.limaNilai(skRG), () => SK.bs(skRG, SKBS3)],
    s: [() => SK.binaKotak(skRG), () => SK.bandingKotak(skRG), () => SK.peratus(skRG)],
    k: [() => SK.k823(skRG)]
  },
  '8.2.4': {
    m: [() => SK.tambahK(skRG), () => SK.darabK(skRG), () => SK.pencilanKenal(skRG), () => SK.bs(skRG, SKBS4)],
    s: [() => SK.gabungK(skRG), () => SK.pencilanKira(skRG), () => SK.bandingMinSd(skRG)],
    k: [() => SK.k824(skRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
// 8.1.1
WG.plotJulat = () => SK.plotJulat(skRW);
WG.bdBaca = i => SK.bdBaca(skRW, i);
WG.bandingTitik = () => SK.bandingTitik(skRW);
WG.bs1 = i => SK.bs(skRW, SKBS1, [1, 5, 6][i % 3]);
WG.binaBD = () => SK.binaBD(skRW);
WG.bandingBD = () => SK.bandingBD(skRW);
WG.binaTitik = () => SK.binaTitik(skRW);
WG.k811 = i => SK.k811(skRW, i);
// 8.2.1
WG.julat = () => SK.julat(skRW);
WG.kuartil = i => SK.kuartil(skRW, i);
WG.jakS = i => SK.jakS(skRW, i);
WG.jakBD = () => SK.jakBD(skRW);
WG.cariJulat = () => SK.cariJulat(skRW);
WG.bandingJak = () => SK.bandingJak(skRW);
WG.k821 = i => SK.k821(skRW, i);
// 8.2.2
WG.varS = i => SK.varS(skRW, i);
WG.sdS = i => SK.sdS(skRW, i);
WG.dariJum = () => SK.dariJum(skRW);
WG.bs2 = i => SK.bs(skRW, SKBS2, [3, 4][i % 2]);
WG.varJadual = () => SK.varJadual(skRW);
WG.bandingSd = () => SK.bandingSd(skRW);
WG.cariSumX2 = () => SK.cariSumX2(skRW);
WG.k822 = i => SK.k822(skRW, i);
// 8.2.3
WG.bacaKotak = i => SK.bacaKotak(skRW, i);
WG.julatKotak = () => SK.julatKotak(skRW);
WG.limaNilai = i => SK.limaNilai(skRW, i);
WG.bs3 = i => SK.bs(skRW, SKBS3, [1, 4][i % 2]);
WG.binaKotak = () => SK.binaKotak(skRW);
WG.bandingKotak = () => SK.bandingKotak(skRW);
WG.peratus = i => SK.peratus(skRW, i);
WG.k823 = i => SK.k823(skRW, i);
// 8.2.4
WG.tambahK = i => SK.tambahK(skRW, i);
WG.darabK = i => SK.darabK(skRW, i);
WG.pencilanKenal = () => SK.pencilanKenal(skRW);
WG.bs4 = i => SK.bs(skRW, SKBS4, [0, 1, 6][i % 3]);
WG.gabungK = () => SK.gabungK(skRW);
WG.pencilanKira = () => SK.pencilanKira(skRW);
WG.bandingMinSd = () => SK.bandingMinSd(skRW);
WG.k824 = i => SK.k824(skRW, i);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '8.1.1': [['m', 'plotJulat', 6], ['m', 'bdBaca', 5], ['m', 'bandingTitik', 4], ['m', 'bs1', 3], ['s', 'binaBD', 3], ['s', 'bandingBD', 3], ['s', 'binaTitik', 3], ['k', 'k811', 3]],
  '8.2.1': [['m', 'julat', 6], ['m', 'kuartil', 6], ['m', 'jakS', 6], ['s', 'jakBD', 3], ['s', 'cariJulat', 3], ['s', 'bandingJak', 3], ['k', 'k821', 3]],
  '8.2.2': [['m', 'varS', 6], ['m', 'sdS', 6], ['m', 'dariJum', 4], ['m', 'bs2', 2], ['s', 'varJadual', 3], ['s', 'bandingSd', 3], ['s', 'cariSumX2', 3], ['k', 'k822', 3]],
  '8.2.3': [['m', 'bacaKotak', 6], ['m', 'julatKotak', 6], ['m', 'limaNilai', 4], ['m', 'bs3', 2], ['s', 'binaKotak', 3], ['s', 'bandingKotak', 3], ['s', 'peratus', 3], ['k', 'k823', 3]],
  '8.2.4': [['m', 'tambahK', 6], ['m', 'darabK', 6], ['m', 'pencilanKenal', 3], ['m', 'bs4', 3], ['s', 'gabungK', 3], ['s', 'pencilanKira', 3], ['s', 'bandingMinSd', 3], ['k', 'k824', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function skOptsN(ans, cands, step) {
  step = step || 1;
  const A = skN(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (c == null || !isFinite(c) || c < 0) continue; const s = skN(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 80; k++) { const v = ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * step; if (v < 0) continue; const s = skN(v); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
function skOptsT(ans, cands) {
  const w = shuffle(cands.filter(c => c !== ans)).filter((c, i, a) => a.indexOf(c) === i).slice(0, 3), opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const skMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const SKCQ = {
  serakan: [
    () => { const d = skData(skRG, ri(6, 8), 2, 20, 5); return skMcq('What is the range of this data set?', skChipsFig(d), skOptsN(skJul(d), [d[d.length - 1] - d[0], Math.max(...d), Math.max(...d) + Math.min(...d), skJul(d) + 1].map(Math.abs))); },
    () => { let A, B; do { A = skData(skRG, 8, 1, 11, 4); B = skData(skRG, 8, 1, 11, 4); } while (Math.abs(skJul(A) - skJul(B)) < 3); return skMcq('Which data set is more dispersed?', skDot2Fig(A, B, 0, 12, 'Set A', 'Set B'), skOptsT(skJul(A) > skJul(B) ? 'Set A' : 'Set B', ['Set A', 'Set B', 'Equally dispersed', 'Cannot be determined'])); },
    () => { const d = skBDData(skRG, 10); return skMcq('Based on the stem-and-leaf plot, what is the range?', skStemFig(d), skOptsN(skJul(d), [Math.max(...d), Math.floor(Math.max(...d) / 10) - Math.floor(Math.min(...d) / 10), skJul(d) + 10, skJul(d) - 1])); }
  ],
  kuartil: [
    () => { let d; do { d = skData(skRG, 7, 1, 20, 7); } while (new Set(d).size < 7); const s = skSort(d); return skMcq('What is the first quartile, Q₁, of this data?', skChipsFig(d), skOptsN(skQ1(d), [d[1], s[1] === skQ1(d) ? s[2] : s[1], skMed(d), skQ3(d), s[0]])); },
    () => { let d; do { d = skData(skRG, 8, 1, 25, 8); } while (new Set(d).size < 8); const s = skSort(d); return skMcq('What is the third quartile, Q₃, of this data?', skChipsFig(d), skOptsN(skQ3(d), [s[5], s[6], skMed(d), (d[5] + d[6]) / 2], .5)); },
    () => { let d; do { d = skData(skRG, ri(7, 8), 1, 25, 7); } while (new Set(d).size < 7); return skMcq('What is the interquartile range of this data?', skChipsFig(d), skOptsN(skJak(d), [skJul(d), skQ1(d) + skQ3(d), skQ3(d), skJak(d) + 1], .5)); }
  ],
  varians: [
    () => { const d = skVarData(skRG, 4, 1, 12), m = skMean(d); return skMcq('What is the variance of this data?', skChipsFig(d), skOptsN(skVar(d), [Math.sqrt(skVar(d)), skSum(d.map(x => Math.abs(x - m))) / 4, skSq(d) / 4 - m, skVar(d) * 4 / 3], .5)); },
    () => { const s = ri(2, 12); return skMcq(`The variance of a data set is ${s * s}. What is its standard deviation?`, skCardFig([[`σ² = ${s * s}`, 'pk', 24], ['σ = ?', 'am']]), skOptsN(s, [s * s / 2, s * s * s, s + 1, 2 * s])); },
    () => { let n, m, K; do { n = pick([4, 5, 10]); m = ri(3, 12); K = ri(n, n * 20); } while (!skClean(K / n)); const sx = n * m, sx2 = n * m * m + K; return skMcq('What is the variance?', skCardFig([[`N = ${n}`, 'tr'], [`Σx = ${sx}`, 'gr'], [`Σx² = ${sx2}`, 'pu']]), skOptsN(K / n, [sx2 / n, sx2 / n - m, K, sx2 / n - sx], .5)); }
  ],
  plotkotak: [
    () => { const c = pick(SKBOX), v = skFive(skRG, c); return skMcq('What is the median?', skBoxFig([{ v }], c.lo, c.hi, c.st, c.x), skOptsN(v[2], [v[1], v[3], (v[0] + v[4]) / 2, v[4] - v[0]], c.st)); },
    () => { const c = pick(SKBOX), v = skFive(skRG, c); return skMcq('What is the interquartile range?', skBoxFig([{ v }], c.lo, c.hi, c.st, c.x), skOptsN(v[3] - v[1], [v[4] - v[0], v[3] - v[2], v[2] - v[1], v[3] + v[1]], c.st)); },
    () => { const c = pick(SKBOX), v = skFive(skRG, c), N = pick([40, 80, 120, 200]); return skMcq(`${N} ${c.who}: how many exceed ${v[3]}?`, skBoxFig([{ v }], c.lo, c.hi, c.st, c.x), skOptsN(N / 4, [N / 2, 3 * N / 4, N / 5, N / 10])); }
  ],
  perubahan: [
    () => { const s = ri(2, 9), k = ri(2, 9), add = Math.random() < .5; return skMcq(`Standard deviation = ${s}. Each value is ${add ? 'increased' : 'decreased'} by ${k}. New standard deviation?`, skCardFig([[`σ = ${s}`, 'pk'], [`each value ${add ? '+' : '−'} ${k}`, 'pa']]), skOptsN(s, [add ? s + k : Math.abs(s - k), s * k, s + 2 * k])); },
    () => { const v = ri(2, 12), k = ri(2, 4); return skMcq(`Variance = ${v}. Each value is multiplied by ${k}. New variance?`, skCardFig([[`σ² = ${v}`, 'pk'], [`each value × ${k}`, 'pa']]), skOptsN(v * k * k, [v * k, v, v + k, v * 2 * k])); },
    () => { const d = skData(skRG, 7, 10, 20, 5), X = Math.max(...d) + ri(25, 40); return skMcq(`The value ${X} is added to this data set. Which measure is the least affected?`, skChipsFig(d), skOptsT('Interquartile range', ['Range', 'Interquartile range', 'Standard deviation', 'Variance'])); }
  ]
};
const CQT = { serakan: 'Dispersion', kuartil: 'Quartiles & IQR', varians: 'Variance & standard deviation', plotkotak: 'Box plot', perubahan: 'Effects of changes' };
function skCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = SKCQ[ty] || SKCQ.serakan;
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['serakan', 'serakan', 'kuartil', 'varians', 'plotkotak', 'perubahan'] : Object.keys(CQT);
  return skCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => SKCQ[t]);
  return skCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
