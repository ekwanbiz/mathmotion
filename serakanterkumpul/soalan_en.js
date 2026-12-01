'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py serakanterkumpul; jangan sunting dengan tangan. */
/* =================== SERAKAN TERKUMPUL · SOALAN BAB 7 (Tingkatan 5) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Semua nama global berawalan "st" / "ST".

/* =================== pembantu =================== */
const stRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const stRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const stN = v => { let x = Math.round(v * 100) / 100; if (Object.is(x, -0)) x = 0; return String(x); };
const stN2 = v => { const x = Math.round(v * 100) / 100; return (Object.is(x, -0) ? 0 : x).toFixed(2); };
const STCTX = [
  { v: 'Mass', u: 'kg', o: 'pupils', a: 'mass' },
  { v: 'Marks', u: 'marks', o: 'pupils', a: 'marks' },
  { v: 'Height', u: 'cm', o: 'seedlings', a: 'height' },
  { v: 'Time', u: 'minutes', o: 'participants', a: 'time' },
  { v: 'Speed', u: 'km/h', o: 'vehicles', a: 'speed' },
  { v: 'Length', u: 'cm', o: 'fish', a: 'length' }
];
// cond: 'q' (n/4 & 3n/4 pada sempadan), 'p' (ada persentil integer)
function stData(r, cond) {
  for (let t = 0; t < 4000; t++) {
    const w = r.p([5, 10]), K = r.i(5, 6);
    const lo0 = w === 5 ? 5 * r.i(0, 8) + 1 : 10 * r.i(1, 5);
    const f = Array.from({ length: K }, () => r.i(1, 12));
    const n = f.reduce((a, b) => a + b, 0);
    if (n > 48 || n < 16) continue;
    const cum = f.map((_, i) => f.slice(0, i + 1).reduce((a, b) => a + b, 0));
    if (cond === 'q' && !(n % 4 === 0 && cum.includes(n / 4) && cum.includes(3 * n / 4))) continue;
    if (cond === 'p' && !cum.slice(0, -1).some(c => (100 * c) % n === 0)) continue;
    const lo = f.map((_, i) => lo0 + i * w), hi = lo.map(l => l + w - 1);
    const d = { w, K, f, n, cum, lo, hi, lb: lo.map(l => l - 0.5), ub: hi.map(h => h + 0.5), mid: lo.map((l, i) => (l + hi[i]) / 2), c: r.p(STCTX) };
    d.lab = lo.map((l, i) => `${l} – ${hi[i]}`);
    d.sfx = d.f.reduce((a, x, i) => a + x * d.mid[i], 0);
    d.sfx2 = d.f.reduce((a, x, i) => a + x * d.mid[i] * d.mid[i], 0);
    d.mean = d.sfx / n; d.vr = d.sfx2 / n - d.mean * d.mean; d.sd = Math.sqrt(d.vr);
    return d;
  }
  return null;
}
/* ---------- rajah: jadual kekerapan (SVG) ---------- */
function stTable(d, cumCol) {
  const cw = 92, x0 = 150, w = x0 + d.K * cw + 6, rows = cumCol ? 3 : 2, h = rows * 50 + 4;
  const tx = (x, y, t, c, s) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${s || 17}" font-weight="700" font-family="Inter, sans-serif" text-anchor="middle" dominant-baseline="central">${t}</text>`;
  let s = `<rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="12" style="fill:var(--sf);stroke:var(--bd)" stroke-width="2"/>`;
  for (let i = 1; i < rows; i++) s += `<line x1="2" y1="${2 + i * 50}" x2="${w - 2}" y2="${2 + i * 50}" style="stroke:var(--bd)" stroke-width="2"/>`;
  for (let i = 0; i < d.K; i++) s += `<line x1="${x0 + i * cw}" y1="2" x2="${x0 + i * cw}" y2="${h - 2}" style="stroke:var(--bd)" stroke-width="${i ? 1 : 2}"/>`;
  s += tx(x0 / 2, 27, `${d.c.v} (${d.c.u})`, 'tr', 15) + tx(x0 / 2, 77, 'Frequency', 'pk', 15);
  if (cumCol) s += tx(x0 / 2, 127, 'Cum. frequency', 'am', 15);
  d.lab.forEach((t, i) => { const x = x0 + i * cw + cw / 2; s += tx(x, 27, t, 'tx', 16) + tx(x, 77, d.f[i], 'tx'); if (cumCol) s += tx(x, 127, cumCol === 'q' && i === cumCol.i ? '?' : d.cum[i], 'tx'); });
  return `<svg viewBox="0 0 ${w} ${h}" style="max-width:${w}px;width:100%" role="img" aria-label="Frequency table">${s}</svg>`;
}
/* ---------- rajah: ogif (SVG) ---------- */
function stOgif(d, guides) {
  const W = 520, H = 340, X0 = 58, X1 = 500, Y0 = 290, Y1 = 24;
  const xa = d.lb[0], xb = d.ub[d.K - 1];
  const r1 = v => Math.round(v * 10) / 10, gx = v => r1(X0 + (v - xa) / (xb - xa) * (X1 - X0)), gy = v => r1(Y0 - v / d.n * (Y0 - Y1));
  const step = d.n <= 24 ? 2 : 4;
  let s = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="14" style="fill:var(--sf);stroke:var(--bd)" stroke-width="2"/>`;
  for (let v = 0; v <= d.n; v++) s += `<line x1="${X0}" y1="${gy(v)}" x2="${X1}" y2="${gy(v)}" style="stroke:var(--bd)" stroke-width="${v % step ? 0.6 : 1.4}"/>`;
  for (let v = 0; v <= d.n; v += step) s += `<text x="${X0 - 8}" y="${gy(v)}" style="fill:var(--mu)" font-size="13" font-weight="700" font-family="Inter, sans-serif" text-anchor="end" dominant-baseline="central">${v}</text>`;
  const xs = [xa].concat(d.ub);
  xs.forEach(v => { s += `<line x1="${gx(v)}" y1="${Y1}" x2="${gx(v)}" y2="${Y0}" style="stroke:var(--bd)" stroke-width="1"/><text x="${gx(v)}" y="${Y0 + 17}" style="fill:var(--mu)" font-size="13" font-weight="700" font-family="Inter, sans-serif" text-anchor="middle">${stN(v)}</text>`; });
  s += `<line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" style="stroke:var(--mu)" stroke-width="2.5"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 6}" style="stroke:var(--mu)" stroke-width="2.5"/>`;
  const pts = [[xa, 0]].concat(d.ub.map((u, i) => [u, d.cum[i]]));
  s += `<path d="M${pts.map(p => gx(p[0]).toFixed(1) + ' ' + gy(p[1]).toFixed(1)).join(' L')}" fill="none" style="stroke:var(--pk)" stroke-width="3.5" stroke-linejoin="round"/>`;
  pts.forEach(p => { s += `<circle cx="${gx(p[0]).toFixed(1)}" cy="${gy(p[1]).toFixed(1)}" r="4.5" style="fill:var(--pk)"/>`; });
  (guides || []).forEach(([k]) => { s += `<line x1="${X0}" y1="${gy(k)}" x2="${X1}" y2="${gy(k)}" style="stroke:var(--am)" stroke-width="2" stroke-dasharray="6 5"/>`; });
  s += `<text x="${X1}" y="${H - 8}" style="fill:var(--mu)" font-size="13" font-weight="700" font-family="Inter, sans-serif" text-anchor="end">${d.c.v} (${d.c.u})</text><text x="${X0 + 6}" y="${Y1 - 10}" style="fill:var(--mu)" font-size="13" font-weight="700" font-family="Inter, sans-serif">Cumulative frequency</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" style="max-width:${W}px;width:100%" role="img" aria-label="Ogive">${s}</svg>`;
}

/* =================== QV: cara tanya =================== */
const QV = {
  titik: [
    d => ({ q: `Find the midpoint of the class interval ${d.kl}.` }),
    d => ({ q: `A set of grouped data has a class interval of ${d.kl}. Calculate the midpoint of the class.` }),
    d => ({ q: `Determine the midpoint of the class ${d.kl} in the table of the ${d.a} of the ${d.o}.` }),
    d => ({ q: `What is the midpoint of the class ${d.kl}?` })
  ],
  sempadan: [
    d => ({ q: `For the class interval ${d.kl}, state the lower boundary, upper boundary and size of the class interval.` }),
    d => ({ q: `A frequency table has the class ${d.kl}. Find its lower boundary, upper boundary and size of the class interval.` }),
    d => ({ q: `Determine the class boundaries and the size of the class interval of the class ${d.kl}.` })
  ],
  longgokan: [
    d => ({ q: `The table shows the distribution of the ${d.a} of ${d.n} ${d.o}. Find the cumulative frequency of the class ${d.kl}.` }),
    d => ({ q: `Based on the frequency table, calculate the cumulative frequency of the class ${d.kl}.` }),
    d => ({ q: `How many ${d.o} have ${d.a} from ${d.u0} to ${d.kh}? Use the table.` }),
    d => ({ q: `Complete: the cumulative frequency of the class ${d.kl} is ___ (refer to the table).` })
  ],
  ogifTitik: [
    d => ({ q: `The table shows the distribution of the ${d.a} of ${d.n} ${d.o}. List all the points that need to be plotted to draw the ogive.` }),
    d => ({ q: `To draw the ogive for the data in the table, write the coordinates (upper boundary, cumulative frequency) that need to be plotted.` }),
    d => ({ q: `Aisyah wants to draw the ogive for the data in the table. State the points that she needs to plot, including the starting point.` })
  ],
  poligon: [
    d => ({ q: `The table shows the distribution of the ${d.a} of ${d.n} ${d.o}. List the points for the frequency polygon, including the classes with zero frequency at both ends.` }),
    d => ({ q: `Write the coordinates (midpoint, frequency) that need to be plotted to draw the frequency polygon for the data in the table.` }),
    d => ({ q: `Ravi wants to draw the frequency polygon for the data in the table. State all the points that need to be plotted.` })
  ],
  bacaOgif: [
    d => ({ q: `The ogive shows the distribution of the ${d.a} of ${d.n} ${d.o}. How many ${d.o} have ${d.a} less than ${d.x} ${d.u}? How many have more than ${d.x} ${d.u}?` }),
    d => ({ q: `Based on the ogive, find the number of ${d.o} with ${d.a} more than ${d.x} ${d.u}.`, ans: d.ansM }),
    d => ({ q: `From the ogive of the ${d.a} of ${d.n} ${d.o}, calculate the percentage of ${d.o} with ${d.a} less than ${d.x} ${d.u}.`, ans: d.ansP })
  ],
  julat: [
    d => ({ q: `The table shows the distribution of the ${d.a} of ${d.n} ${d.o}. Calculate the range of the data.` }),
    d => ({ q: `Based on the frequency table, find the range of the ${d.a} of the ${d.o}.` }),
    d => ({ q: `Find the range of the grouped data in the table.` }),
    d => ({ q: `Siti says the range of the data in the table is ${d.wrong}. Is Siti correct?`, ans: `Not correct. Range = ${d.ans}`, pre: ['The range of grouped data uses the midpoints, not the class limits.'] })
  ],
  min: [
    d => ({ q: `The table shows the distribution of the ${d.a} of ${d.n} ${d.o}. Calculate the mean of the data.` }),
    d => ({ q: `Calculate the mean ${d.a} of the ${d.o} based on the table. Give the answer correct to two decimal places.` }),
    d => ({ q: `Using the midpoints, find the mean of the grouped data in the table.` })
  ],
  jak: [
    d => ({ q: `The ogive shows the distribution of the ${d.a} of ${d.n} ${d.o}. Find the first quartile, the third quartile and the interquartile range.` }),
    d => ({ q: `Based on the ogive, calculate the interquartile range of the ${d.a} of the ${d.o}.`, ans: d.ansJ }),
    d => ({ q: `Use the ogive to find Q₁ and Q₃. Hence, find the interquartile range.` }),
    d => ({ q: `From the ogive of the ${d.a} of ${d.n} ${d.o}, determine the interquartile range.`, ans: d.ansJ })
  ],
  varians: [
    d => ({ q: `The table shows the distribution of the ${d.a} of ${d.n} ${d.o}. Calculate the variance of the data.` }),
    d => ({ q: `Calculate the variance of the grouped data in the table. Give the answer correct to two decimal places.` }),
    d => ({ q: `Using the formula σ² = ${fr('Σfx²', 'Σf')} − x̄², find the variance of the ${d.a} of the ${d.o}.` })
  ],
  sisihan: [
    d => ({ q: `The table shows the distribution of the ${d.a} of ${d.n} ${d.o}. Calculate the standard deviation of the data.` }),
    d => ({ q: `Find the standard deviation of the grouped data in the table, correct to two decimal places.` }),
    d => ({ q: `Calculate the standard deviation of the ${d.a} of the ${d.o} based on the frequency table.` })
  ],
  persentil: [
    d => ({ q: `The ogive shows the distribution of the ${d.a} of ${d.n} ${d.o}. Find the ${d.k}${[11, 12, 13].includes(d.k % 100) ? 'th' : ['th', 'st', 'nd', 'rd'][d.k % 10] || 'th'} percentile, P${d.ks}, and interpret the value.` }),
    d => ({ q: `Based on the ogive, determine the value of P${d.ks}. What does this value mean?` }),
    d => ({ q: `From the ogive of the ${d.a} of ${d.n} ${d.o}, find the ${d.k}${[11, 12, 13].includes(d.k % 100) ? 'th' : ['th', 'st', 'nd', 'rd'][d.k % 10] || 'th'} percentile and explain its meaning.` })
  ]
};

/* =================== penjana teras =================== */
const ST = {};
const stBase = d => ({ a: d.c.a, o: d.c.o, u: d.c.u, n: d.n });
const stSub = n => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
ST.titik = r => {
  const d = stData(r), i = r.i(0, d.K - 1);
  return GEN_LQ('titik', Object.assign(stBase(d), { kl: d.lab[i], ans: stN(d.mid[i]), work: [`Midpoint = (lower limit + upper limit) ÷ 2`, `= (${d.lo[i]} + ${d.hi[i]}) ÷ 2 = ${stN(d.mid[i])}`] }));
};
ST.sempadan = r => {
  const d = stData(r), i = r.i(0, d.K - 1);
  return GEN_LQ('sempadan', Object.assign(stBase(d), { kl: d.lab[i], ans: `lower boundary = ${stN(d.lb[i])}, upper boundary = ${stN(d.ub[i])}, size of class interval = ${d.w}`, work: [`Lower boundary = ${d.lo[i]} − 0.5 = ${stN(d.lb[i])}`, `Upper boundary = ${d.hi[i]} + 0.5 = ${stN(d.ub[i])}`, `Size of class interval = ${stN(d.ub[i])} − ${stN(d.lb[i])} = ${d.w}`] }));
};
ST.longgokan = r => {
  const d = stData(r), i = r.i(1, d.K - 1);
  return GEN_LQ('longgokan', Object.assign(stBase(d), { kl: d.lab[i], u0: d.lo[0], kh: d.hi[i], ans: String(d.cum[i]), work: [`Cumulative frequency = ${d.f.slice(0, i + 1).join(' + ')} = ${d.cum[i]}`] }), { fig: stTable(d) });
};
ST.ogifTitik = r => {
  const d = stData(r), pts = [`(${stN(d.lb[0])}, 0)`].concat(d.ub.map((u, i) => `(${stN(u)}, ${d.cum[i]})`));
  return GEN_LQ('ogifTitik', Object.assign(stBase(d), { ans: pts.join(', '), work: [`Cumulative frequencies: ${d.cum.join(', ')}`, `Upper boundaries: ${d.ub.map(stN).join(', ')}`, `The starting point is the lower boundary of the first class with a cumulative frequency of 0: (${stN(d.lb[0])}, 0)`] }), { fig: stTable(d) });
};
ST.poligon = r => {
  const d = stData(r), a = d.mid[0] - d.w, b = d.mid[d.K - 1] + d.w;
  const pts = [`(${stN(a)}, 0)`].concat(d.mid.map((m, i) => `(${stN(m)}, ${d.f[i]})`)).concat([`(${stN(b)}, 0)`]);
  return GEN_LQ('poligon', Object.assign(stBase(d), { ans: pts.join(', '), work: [`Midpoints: ${d.mid.map(stN).join(', ')}`, `Add zero classes: midpoints ${stN(d.mid[0])} − ${d.w} = ${stN(a)} and ${stN(d.mid[d.K - 1])} + ${d.w} = ${stN(b)}`] }), { fig: stTable(d) });
};
ST.bacaOgif = r => {
  const d = stData(r), i = r.i(1, d.K - 2), x = d.ub[i], kc = d.cum[i], lb = d.n - kc;
  const pc = stN(kc / d.n * 100);
  return GEN_LQ('bacaOgif', Object.assign(stBase(d), { x: stN(x), ans: `less than ${stN(x)}: ${kc}; more than ${stN(x)}: ${lb}`, ansM: String(lb), ansP: `${pc}%`, work: [`From the ogive, the cumulative frequency at ${stN(x)} is ${kc}.`, `More than ${stN(x)} = ${d.n} − ${kc} = ${lb}`, `Percentage less than ${stN(x)} = ${fr(kc, d.n)} × 100% = ${pc}%`] }), { fig: stOgif(d) });
};
ST.julat = r => {
  const d = stData(r), J = d.mid[d.K - 1] - d.mid[0];
  return GEN_LQ('julat', Object.assign(stBase(d), { ans: stN(J), wrong: stN(d.hi[d.K - 1] - d.lo[0]), work: [`Midpoint of the highest class = ${stN(d.mid[d.K - 1])}`, `Midpoint of the lowest class = ${stN(d.mid[0])}`, `Range = ${stN(d.mid[d.K - 1])} − ${stN(d.mid[0])} = ${stN(J)}`] }), { fig: stTable(d) });
};
ST.min = r => {
  const d = stData(r);
  return GEN_LQ('min', Object.assign(stBase(d), { ans: `x̄ = ${stN(d.mean)}`, work: [`Midpoints, x: ${d.mid.map(stN).join(', ')}`, `Σfx = ${stN(d.sfx)}, Σf = ${d.n}`, `x̄ = ${stN(d.sfx)} ÷ ${d.n} = ${stN(d.mean)}`] }), { fig: stTable(d) });
};
ST.jak = r => {
  const d = stData(r, 'q'), q1 = d.ub[d.cum.indexOf(d.n / 4)], q3 = d.ub[d.cum.indexOf(3 * d.n / 4)];
  return GEN_LQ('jak', Object.assign(stBase(d), { ans: `Q₁ = ${stN(q1)}, Q₃ = ${stN(q3)}, interquartile range = ${stN(q3 - q1)}`, ansJ: stN(q3 - q1), work: [`Position of Q₁ = ${fr(1, 4)} × ${d.n} = ${d.n / 4} → Q₁ = ${stN(q1)}`, `Position of Q₃ = ${fr(3, 4)} × ${d.n} = ${3 * d.n / 4} → Q₃ = ${stN(q3)}`, `Interquartile range = ${stN(q3)} − ${stN(q1)} = ${stN(q3 - q1)}`] }), { fig: stOgif(d, [[d.n / 4], [3 * d.n / 4]]) });
};
const stVarWork = d => [`Σf = ${d.n}, Σfx = ${stN(d.sfx)}, Σfx² = ${stN(d.sfx2)}`, `x̄ = ${stN(d.sfx)} ÷ ${d.n} = ${stN(d.mean)}`, `σ² = ${fr(stN(d.sfx2), d.n)} − (${fr(stN(d.sfx), d.n)})² = ${stN2(d.vr)}`];
ST.varians = r => { const d = stData(r); return GEN_LQ('varians', Object.assign(stBase(d), { ans: `σ² = ${stN2(d.vr)}`, work: stVarWork(d) }), { fig: stTable(d) }); };
ST.sisihan = r => { const d = stData(r); return GEN_LQ('sisihan', Object.assign(stBase(d), { ans: `σ = ${stN2(d.sd)}`, work: stVarWork(d).concat([`σ = ${rt(stN2(d.vr))} = ${stN2(d.sd)}`]) }), { fig: stTable(d) }); };
ST.persentil = r => {
  const d = stData(r, 'p'), ok = d.cum.slice(0, -1).map((c, i) => [c, i]).filter(([c]) => (100 * c) % d.n === 0), [c, i] = r.p(ok), k = 100 * c / d.n;
  return GEN_LQ('persentil', Object.assign(stBase(d), { k, ks: stSub(k), ans: `P${stSub(k)} = ${stN(d.ub[i])}; ${k}% of the ${d.c.o} have ${d.c.a} less than ${stN(d.ub[i])} ${d.c.u}`, work: [`Position = ${fr(k, 100)} × ${d.n} = ${c}`, `From the ogive, the cumulative frequency ${c} corresponds to ${stN(d.ub[i])}`] }), { fig: stOgif(d, [[c]]) });
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '7.1': { m: [() => ST.titik(stRG), () => ST.sempadan(stRG), () => ST.longgokan(stRG)], s: [() => ST.ogifTitik(stRG), () => ST.poligon(stRG)], k: [() => ST.bacaOgif(stRG)] },
  '7.2': { m: [() => ST.julat(stRG), () => ST.min(stRG), () => ST.jak(stRG)], s: [() => ST.varians(stRG), () => ST.sisihan(stRG)], k: [() => ST.persentil(stRG)] }
};

/* =================== WG + WSPLAN =================== */
const WG = {};
['titik', 'sempadan', 'longgokan', 'ogifTitik', 'poligon', 'bacaOgif', 'julat', 'min', 'jak', 'varians', 'sisihan', 'persentil'].forEach(k => { WG[k] = () => ST[k](stRW); });
const WSPLAN = {
  '7.1': [['m', 'titik', 6], ['m', 'sempadan', 6], ['m', 'longgokan', 6], ['s', 'ogifTitik', 5], ['s', 'poligon', 4], ['k', 'bacaOgif', 3]],
  '7.2': [['m', 'julat', 6], ['m', 'min', 6], ['m', 'jak', 6], ['s', 'varians', 5], ['s', 'sisihan', 4], ['k', 'persentil', 3]]
};

/* =================== GAMES: pilih jawapan =================== */
function stOpts(ans, cands) {
  const seen = new Set([ans]), w = [];
  for (const c of shuffle(cands)) { if (c == null || c === 'NaN' || seen.has(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const c = stN(parseFloat(ans) + (k % 2 ? 1 : -1) * Math.ceil(k / 2)); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([ans, ...w]);
  return { type: 'mcq', fig: '', opts, c: opts.indexOf(ans) };
}
const CQGEN = {
  titik: () => { const d = stData(stRG), i = ri(0, d.K - 1); return Object.assign(stOpts(stN(d.mid[i]), [stN(d.mid[i] + 0.5), stN(d.mid[i] - 0.5), stN(d.lo[i] + d.w / 2), stN(d.hi[i] - 1)]), { q: `The midpoint of the class ${d.lab[i]} is` }); },
  sempadan: () => { const d = stData(stRG), i = ri(0, d.K - 1); return Object.assign(stOpts(stN(d.ub[i]), [String(d.hi[i]), stN(d.hi[i] + 1), stN(d.lb[i]), stN(d.ub[i] + 1)]), { q: `The upper boundary of the class ${d.lab[i]} is` }); },
  longgokan: () => { const d = stData(stRG), i = ri(1, d.K - 1); return Object.assign(stOpts(String(d.cum[i]), [String(d.f[i]), String(d.cum[i - 1]), String(d.cum[i] + d.f[i]), String(d.n)]), { q: `The frequencies of consecutive classes are ${d.f.join(', ')}. The cumulative frequency of class ${i + 1} is` }); },
  julat: () => { const d = stData(stRG), J = d.mid[d.K - 1] - d.mid[0]; return Object.assign(stOpts(stN(J), [stN(d.hi[d.K - 1] - d.lo[0]), stN(d.ub[d.K - 1] - d.lb[0]), stN(J - d.w), stN(J + d.w)]), { q: `The lowest class is ${d.lab[0]} and the highest class is ${d.lab[d.K - 1]}. The range of the data is` }); },
  jak: () => { const q1 = ri(4, 30) + 0.5, g = ri(4, 25), q3 = q1 + g; return Object.assign(stOpts(stN(g), [stN(q3 + q1), stN(g / 2), stN(q3), stN(g + 1)]), { q: `From the ogive, Q₁ = ${stN(q1)} and Q₃ = ${stN(q3)}. The interquartile range is` }); },
  varians: () => { const n = pick([10, 20, 25, 40, 50]), m = ri(5, 20), v = ri(2, 30), s2 = n * (v + m * m); return Object.assign(stOpts(String(v), [String(s2 / n), String(v + m), String(s2 / n - m), String(m * m)]), { q: `Given Σf = ${n}, Σfx² = ${s2} and mean x̄ = ${m}. The variance of the data is` }); },
  sisihan: () => { const s = ri(2, 12), v = s * s; return Object.assign(stOpts(String(s), [String(v), String(v * 2), String(s * 2), String(v / 2)]), { q: `The variance of a set of grouped data is ${v}. Its standard deviation is` }); }
};
const CQT = { titik: 'Midpoint', sempadan: 'Class boundaries', longgokan: 'Cumulative frequency', julat: 'Range', jak: 'Interquartile range', varians: 'Variance', sisihan: 'Standard deviation' };
function gq(level) {
  const pool = level === 0 ? ['titik', 'sempadan', 'longgokan', 'julat'] : level === 1 ? ['longgokan', 'julat', 'jak', 'sisihan'] : ['jak', 'varians', 'sisihan', 'julat'];
  return CQGEN[pick(pool)]();
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return CQGEN[pick(pool.length ? pool : Object.keys(CQT))]();
}
