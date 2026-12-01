'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py peristiwa; jangan sunting dengan tangan. */
/* =================== PERISTIWA · SOALAN BAB 9 KEBARANGKALIAN PERISTIWA BERGABUNG (Tingkatan 4) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "pr" / "PR" (bukan "pr" sahaja: itu milik teras).

/* =================== pembantu nombor (pecahan tepat) =================== */
const prGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
// pecahan tepat sebagai [pengangka, penyebut] dalam bentuk termudah
const prQ = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } if (n === 0) return [0, 1]; const g = prGcd(n, d) || 1; return [n / g, d / g]; };
const prMul = (...qs) => qs.reduce((a, b) => prQ(a[0] * b[0], a[1] * b[1]), [1, 1]);
const prAdd = (...qs) => qs.reduce((a, b) => prQ(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), [0, 1]);
const prSub = (a, b) => prQ(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const prOneMinus = a => prSub([1, 1], a);
const prEqQ = (a, b) => a[0] === b[0] && a[1] === b[1];
// teks pecahan termudah ("0", "1", atau pecahan bertingkat fr())
const prF = q => (q[0] === 0 ? '0' : q[1] === 1 ? String(q[0]).replace(/^-/, '−') : (q[0] < 0 ? '−' : '') + fr(Math.abs(q[0]), q[1]));
const prFr = (n, d) => prF(prQ(n, d));
// n per d (bertingkat) diikuti bentuk termudah jika berbeza
const prEq = (n, d) => { const s = prFr(n, d), raw = fr(n, d); return s === raw ? raw : `${raw} = ${s}`; };
// perpuluhan tepat bagi pecahan berpenyebut 2^a 5^b (cth [23, 50] → "0.46")
function prDec(q) {
  for (let k = 0, p = 1; k <= 8; k++, p *= 10) {
    if (p % q[1] === 0) {
      const v = Math.abs(q[0]) * (p / q[1]); let s = String(v).padStart(k + 1, '0');
      if (k) s = s.slice(0, -k) + '.' + s.slice(-k);
      return (q[0] < 0 ? '−' : '') + s;
    }
  }
  return prF(q);
}
const prH = h => prQ(h, 100);                   // perseratus → pecahan
const prHs = h => prDec(prH(h));                // perseratus → teks perpuluhan
const prSum = a => a.reduce((x, y) => x + y, 0);
const prRange = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; };
const prPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const prSet = a => `{${a.join(', ')}}`;
const prPair = (...a) => `(${a.join(', ')})`;
const prDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
const prCap = s => s[0].toUpperCase() + s.slice(1);
const prAtau = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1]);
const prProd = (a, b) => { const o = []; a.forEach(x => b.forEach(y => o.push([x, y]))); return o; };
// rawak: prRG untuk Latihan Kelas / games, prRW (berbenih) untuk Lembaran Kerja
const prRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const prRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const prShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const prAt = (r, a, k) => (k == null ? r.p(a) : a[((k % a.length) + a.length) % a.length]);
const PRNAMA = ['Amir', 'Siti', 'Mei Ling', 'Ravi', 'Aisyah', 'Daniel', 'Farah', 'Kumar', 'Hafiz', 'Kavitha'];
const prNama2 = r => { const a = r.p(PRNAMA); let b; do b = r.p(PRNAMA); while (b === a); return [a, b]; };

/* =================== rajah (warna tema var(--…)) =================== */
const prT0 = (x, y, t, c = 'tx', sz = 15, a = 'middle', w = 700) => `<text x="${+(+x).toFixed(1)}" y="${+(+y).toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" font-family="Space Grotesk, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
// prT: jika teks ada fr() (pecahan bertingkat), lukis pecahan dengan svgFr
function prT(x, y, t, c = 'tx', sz = 15, a = 'middle', w = 700) {
  const raw = String(t);
  if (!/class="fr"/.test(raw)) return prT0(x, y, t, c, sz, a, w);
  const parts = mathPlain(raw).split(/(\d+\/\d+)/), fs = sz * .92, gap = sz * .12;
  const segs = parts.map((p, i) => {
    if (i % 2) { const [n, d] = p.split('/'); return { f: [n, d], w: Math.max(mathW(n, fs), mathW(d, fs)) + 10 + 2 * gap }; }
    const lead = p.length - p.trimStart().length, trail = p.length - p.trimEnd().length, core = p.trim();
    return { core, lead: lead * sz * .28, trail: trail * sz * .28, w: core ? mathW(core, sz) : 0 };
  });
  const tot = segs.reduce((v, g) => v + g.w + (g.lead || 0) + (g.trail || 0), 0);
  let cx = a === 'start' ? +x : a === 'end' ? x - tot : x - tot / 2, s = '';
  segs.forEach(g => {
    if (g.f) { s += svgFr(+(cx + gap).toFixed(1), +y, g.f[0], g.f[1], `var(--${c})`, fs, 'start'); cx += g.w; return; }
    cx += g.lead; if (g.core) s += prT0(cx, y, g.core, c, sz, 'start', w); cx += g.w + g.trail;
  });
  return s;
}
const prSvg = (W, H, s, label) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${s}</svg>`;
const prL = (x1, y1, x2, y2, c, w = 2.5) => `<line x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"/>`;
const PRCOL = { red: 'rd', blue: 'tr', green: 'gr', yellow: 'am', purple: 'pu', orange: 'pa' };
const PRCN = ['red', 'blue', 'green', 'yellow', 'purple'];   // tiada oren: sukar dibezakan daripada kuning/merah

// gambar rajah pokok dua peringkat: o = { s1:[{t,p,c}], s2:[[{t,p,c}]], outs?:[teks], hi?:[indeks daun], head?:[3 tajuk] }
function prTreeFig(o, label) {
  const L = prSum(o.s2.map(b => b.length)), top = o.head ? 30 : 10, isF = t => /class="fr"/.test(String(t || '')), hasF = o.s1.some(a => isF(a.p)) || o.s2.some(b => b.some(c => isF(c.p))), gap = (L > 6 ? 30 : 36) + (hasF ? 12 : 0), fo = hasF ? 6 : 0;
  const xr = 14, x1 = 122, x2 = 232, xo = 270;
  const ly = prRange(0, L - 1).map(i => top + gap * (i + .5));
  const ow = o.outs ? Math.max(...o.outs.map(t => mathPlain(String(t)).length), o.head ? String(o.head[2] || 'Outcome').length : 0) * 8.2 + 16 : 0;
  const W = o.outs ? xo + ow + 6 : x2 + 30, H = top + gap * L + 8;
  const hi = new Set(o.hi || []);
  let s = '', k = 0;
  const n1y = o.s2.map(b => { const ys = ly.slice(k, k + b.length); k += b.length; return prSum(ys) / ys.length; });
  const ry = prSum(n1y) / n1y.length;
  if (o.head) s += prT(x1, 12, o.head[0], 'mu', 13, 'middle', 600) + prT(x2, 12, o.head[1], 'mu', 13, 'middle', 600) + (o.outs ? prT(xo + 4, 12, o.head[2] || 'Outcome', 'mu', 13, 'start', 600) : '');
  k = 0;
  o.s1.forEach((a, i) => {
    const on1 = o.s2[i].some((_, j) => hi.has(k + j));
    s += prL(xr, ry, x1 - 14, n1y[i], hi.size && !on1 ? 'dim' : a.c, on1 ? 3.5 : 2.5);
    o.s2[i].forEach((b, j) => { const on = hi.has(k + j); s += prL(x1 + 14, n1y[i], x2 - 14, ly[k + j], hi.size && !on ? 'dim' : b.c, on ? 3.5 : 2.5); });
    k += o.s2[i].length;
  });
  s += `<circle cx="${xr}" cy="${+ry.toFixed(1)}" r="5" style="fill:var(--mu)"/>`;
  k = 0;
  o.s1.forEach((a, i) => {
    s += prT(x1, n1y[i], a.t, a.c, 17);
    if (a.p) s += prT((xr + x1) / 2 - 4, (ry + n1y[i]) / 2 + (n1y[i] < ry ? -11 - fo : 12 + fo), a.p, 'am', 13);
    o.s2[i].forEach((b, j) => {
      const y = ly[k + j];
      s += prT(x2, y, b.t, b.c, 17);
      if (b.p) s += prT((x1 + x2) / 2 + 2, (n1y[i] + y) / 2 + (y < n1y[i] - 1 ? -10 - fo : y > n1y[i] + 1 ? 11 + fo : -10 - fo), b.p, 'am', 13);
      if (o.outs) {
        if (hi.has(k + j)) s += `<rect x="${xo - 4}" y="${+(y - 13).toFixed(1)}" width="${+ow.toFixed(1)}" height="26" rx="7" style="fill:var(--gr);fill-opacity:.16;stroke:var(--gr)" stroke-width="1.5"/>`;
        s += prT(xo + 4, y, o.outs[k + j], hi.has(k + j) ? 'gr' : 'tx', 14, 'start', 600);
      }
    });
    k += o.s2[i].length;
  });
  return prSvg(W, H, s, label || 'Tree diagram');
}
// jadual ruang sampel: rows/cols = label, cell(i,j) = teks, hi = Set('i,j')
function prGridFig(rows, cols, cell, hi, head, label, cw) {
  const nr = rows.length, nc = cols.length, w = cw || 36, h = 30, W = w * (nc + 1) + 4, H = h * (nr + 1) + 4;
  hi = hi || new Set();
  let s = `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" style="fill:var(--surf);stroke:var(--bd)" stroke-width="2"/>`;
  s += `<rect x="2" y="2" width="${W - 4}" height="${h}" rx="8" style="fill:var(--tr);fill-opacity:.12"/><rect x="2" y="2" width="${w}" height="${H - 4}" rx="8" style="fill:var(--pk);fill-opacity:.12"/>`;
  rows.forEach((rl, i) => cols.forEach((cl, j) => {
    const x = 2 + w * (j + 1), y = 2 + h * (i + 1), on = hi.has(`${i},${j}`);
    if (on) s += `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="5" style="fill:var(--am);fill-opacity:.3;stroke:var(--am)" stroke-width="1.5"/>`;
    s += prT(x + w / 2, y + h / 2 + 1, cell(i, j), on ? 'am' : 'tx', 13, 'middle', on ? 800 : 500);
  }));
  for (let i = 1; i <= nr; i++) s += prL(2, 2 + h * i, W - 2, 2 + h * i, 'bd', 1);
  for (let j = 1; j <= nc; j++) s += prL(2 + w * j, 2, 2 + w * j, H - 2, 'bd', 1);
  rows.forEach((rl, i) => { s += prT(2 + w / 2, 2 + h * (i + 1.5) + 1, rl, 'pk', 14); });
  cols.forEach((cl, j) => { s += prT(2 + w * (j + 1.5), 2 + h / 2 + 1, cl, 'tr', 14); });
  if (head) s += prT(2 + w / 2, 2 + h / 2 + 1, head, 'mu', 13);
  return prSvg(W, H, s, label || 'Sample space table');
}
// gambar rajah Venn dua set: v = { a, i, b, o } (senarai unsur atau bilangan), la/lb = label
function prVennFig(v, la = 'A', lb = 'B', label, shade) {
  const W = 330, H = 214, xa = 122, xb = 208, cy = 112, R = 74;
  let s = '';
  if (shade === 'U') s += `<circle cx="${xa}" cy="${cy}" r="${R}" style="fill:var(--pu);fill-opacity:.25"/><circle cx="${xb}" cy="${cy}" r="${R}" style="fill:var(--pu);fill-opacity:.25"/>`;
  if (shade === 'I') s += `<clipPath id="prvc"><circle cx="${xa}" cy="${cy}" r="${R}"/></clipPath><circle cx="${xb}" cy="${cy}" r="${R}" clip-path="url(#prvc)" style="fill:var(--am);fill-opacity:.35"/>`;
  s += `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="10" style="fill:none;stroke:var(--tx)" stroke-width="2"/>`;
  s += `<circle cx="${xa}" cy="${cy}" r="${R}" style="fill:var(--tr);fill-opacity:.08;stroke:var(--tr)" stroke-width="2.5"/><circle cx="${xb}" cy="${cy}" r="${R}" style="fill:var(--pk);fill-opacity:.08;stroke:var(--pk)" stroke-width="2.5"/>`;
  const ly = la.length > 2 || lb.length > 2 ? 22 : 40;
  s += prT(22, 24, 'S', 'tx', 17) + prT(xa - 52, ly, la, 'tr', 17) + prT(xb + 52, ly, lb, 'pk', 17);
  const put = (items, x, wid, maxPer) => {
    if (typeof items === 'number' || typeof items === 'string') return prT(x, cy, items, 'tx', 18);
    const n = items.length; if (!n) return '';
    const per = Math.min(maxPer, Math.max(1, Math.ceil(n / 4))), rows = Math.ceil(n / per), lh = Math.min(22, 120 / rows);
    let o = '';
    items.forEach((t, k) => { const r = Math.floor(k / per), c = k % per, inr = Math.min(per, n - r * per); o += prT(x + (c - (inr - 1) / 2) * wid, cy + (r - (rows - 1) / 2) * lh, t, 'tx', String(t).length > 2 ? 12 : 14, 'middle', 600); });
    return o;
  };
  s += put(v.a, xa - 32, 24, 3) + put(v.i, (xa + xb) / 2, 22, 1) + put(v.b, xb + 32, 24, 3);
  if (typeof v.o === 'number' || typeof v.o === 'string') s += prT(W - 22, H - 22, v.o, 'tx', 18, 'end');
  else if (v.o && v.o.length) s += prT(W - 16, H - 20, v.o.join(', '), 'tx', v.o.length > 6 ? 11 : 13, 'end', 600);
  return prSvg(W, H, s, label || `Venn diagram of ${la} and ${lb}`);
}
// beg / kotak berisi objek berwarna: parts = [[warna, bilangan] …]
function prBagFig(parts, label) {
  const tot = prSum(parts.map(p => p[1])), cols = Math.min(7, Math.max(4, Math.ceil(Math.sqrt(tot * 1.7)))), rows = Math.ceil(tot / cols), d = 28;
  const jw = cols * d + 26, jh = rows * d + 26, W = Math.max(250, jw + 20), x0 = (W - jw) / 2;
  let s = `<rect x="${x0}" y="8" width="${jw}" height="${jh}" rx="20" style="fill:var(--surf);stroke:var(--mu)" stroke-width="2.5"/>`;
  const list = []; parts.forEach(([c, n]) => { for (let i = 0; i < n; i++) list.push(PRCOL[c]); });
  list.forEach((c, k) => { const row = rows - 1 - Math.floor(k / cols), col = k % cols, x = x0 + 13 + d / 2 + col * d, y = 8 + 13 + d / 2 + row * d; s += `<circle cx="${x}" cy="${y}" r="11" style="fill:var(--${c});stroke:var(--tx)" stroke-width="1" stroke-opacity=".5"/><circle cx="${x - 4}" cy="${y - 4}" r="3" style="fill:#fff" fill-opacity=".55"/>`; });
  let lx = 8, ly = jh + 28; const items = [];
  parts.forEach(([c, n]) => { const w = 26 + (c.length + String(n).length + 3) * 8; if (lx + w > W - 4) { lx = 8; ly += 22; } items.push([lx, ly, c, n]); lx += w; });
  items.forEach(([x, y, c, n]) => { s += `<circle cx="${x + 8}" cy="${y}" r="7" style="fill:var(--${PRCOL[c]})"/>` + prT(x + 20, y + 1, `${c} × ${n}`, 'mu', 13, 'start', 600); });
  return prSvg(W, ly + 14, s, label || 'Coloured objects in a container');
}

/* =================== data bersama =================== */
const PRD6 = [1, 2, 3, 4, 5, 6];
const PRDICE = prProd(PRD6, PRD6);
// peristiwa dua dadu: [nama, syarat(a,b)]
function prDiceEvs(r) {
  const s = r.i(3, 11), t = r.i(5, 9), p = r.p([4, 6, 12]), d = r.p([1, 2, 3, 4]);
  return [
    [`a sum of ${s}`, (a, b) => a + b === s],
    [`a sum greater than ${t}`, (a, b) => a + b > t],
    [`a sum less than ${t}`, (a, b) => a + b < t],
    ['a sum that is a prime number', (a, b) => prPrime(a + b)],
    ['a sum that is a multiple of 3', (a, b) => (a + b) % 3 === 0],
    ['both numbers the same', (a, b) => a === b],
    [`a product of ${p}`, (a, b) => a * b === p],
    ['a product that is an odd number', (a, b) => (a * b) % 2 === 1],
    [`a difference of ${d} between the two numbers`, (a, b) => Math.abs(a - b) === d],
    ['at least one number 6', (a, b) => a === 6 || b === 6],
    ['both numbers even', (a, b) => a % 2 === 0 && b % 2 === 0]
  ];
}
// peristiwa nombor bulat a..b: [nama, syarat]
function prNumEvs(r, a, b) {
  const k1 = r.i(a + 2, b - 3), k2 = r.i(a + 3, b - 2);
  return [
    ['an even number', n => n % 2 === 0], ['an odd number', n => n % 2 === 1], ['a prime number', prPrime],
    ['a multiple of 3', n => n % 3 === 0], ['a multiple of 4', n => n % 4 === 0], ['a multiple of 5', n => n % 5 === 0], ['a multiple of 6', n => n % 6 === 0], ['a multiple of 7', n => n % 7 === 0],
    ['a factor of 12', n => 12 % n === 0], ['a factor of 18', n => 18 % n === 0], ['a factor of 20', n => 20 % n === 0], ['a factor of 24', n => 24 % n === 0],
    ['a perfect square', n => Math.round(Math.sqrt(n)) ** 2 === n],
    [`a number greater than ${k1}`, n => n > k1], [`a number less than ${k2}`, n => n < k2]
  ].map(([nm, f]) => ({ nm, A: prRange(a, b).filter(f) }));
}
// pilih dua peristiwa A, B pada a..b; ex: true (saling eksklusif) | false | null
function prPair2(r, a, b, ex, minA = 2) {
  const E = prNumEvs(r, a, b).filter(e => e.A.length >= minA && e.A.length < b - a + 1);
  const P = [];
  E.forEach((e1, i) => E.forEach((e2, j) => {
    if (i >= j || e1.A.join() === e2.A.join()) return;
    const I = e1.A.filter(x => e2.A.includes(x));
    if (I.length === e1.A.length || I.length === e2.A.length) return;     // elak subset
    if (ex === true && I.length) return; if (ex === false && !I.length) return;
    P.push([e1, e2, I]);
  }));
  const [e1, e2, I] = r.p(P);
  const sw = r.f() < .5;
  const A = sw ? e2 : e1, B = sw ? e1 : e2;
  const U = prRange(a, b).filter(x => A.A.includes(x) || B.A.includes(x));
  return { S: prRange(a, b), A, B, I, U };
}
const PRCTXS = [  // objek dalam bekas
  { o: 'marble', cl: '', bk: 'bag' }, { o: 'ball', cl: '', bk: 'box' }, { o: 'card', cl: '', bk: 'box' },
  { o: 'pen', cl: '', bk: 'pencil case' }, { o: 'bead', cl: '', bk: 'jar' }
];
function prBag(r, two = true, maxT = 12) {
  const cx = r.p(PRCTXS), cs = prShuf(r, PRCN).slice(0, two ? 2 : 3);
  let n; do n = cs.map(() => r.i(2, 7)); while (prSum(n) > maxT || prSum(n) < 5);
  const parts = cs.map((c, i) => [c, n[i]]), t = prSum(n);
  return { cx, cs, n, parts, t, desc: prDan(parts.map(([c, k]) => `${k} ${c} ${cx.o}s`)), se: 'one' };
}

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 9.1 Peristiwa Bergabung ---------- */
  ruang: [
    ({ desc }) => ({ q: `${desc} List the sample space, S.` }),
    ({ desc }) => ({ q: `${desc} Write the sample space for this combined event in set notation.` }),
    ({ desc, Ss, n }) => ({ q: `${desc} List the sample space, S and state n(S).`, ans: `S = ${Ss}, n(S) = ${n}` }),
    ({ desc }) => ({ q: `${desc} By drawing a tree diagram or a table, list all the possible outcomes.` }),
    ({ desc, wrong, miss, ans }) => { const N = vnama(); return Object.assign({ q: `${desc} ${N} writes the sample space as S = ${wrong}. Is ${N} correct?` }, salah(N, ans, `The outcome ${miss} is missing. Each outcome of the first experiment must be paired with each outcome of the second experiment.`)); }
  ],
  nS: [
    ({ desc }) => ({ q: `${desc} State the number of possible outcomes, n(S).` }),
    ({ desc }) => ({ q: `${desc} What is the number of elements in the sample space for this combined event?` }),
    ({ desc }) => ({ q: `${desc} Without listing all the outcomes, calculate n(S).` }),
    ({ desc, wrong, ans, parts }) => { const N = vnama(); return Object.assign({ q: `${desc} ${N} says n(S) = ${wrong}. Is ${N} correct?` }, salah(N, `n(S) = ${ans}`, `${N} added ${parts.join(' + ')}. The number of outcomes of a combined event is the product, ${parts.join(' × ')}.`)); }
  ],
  senarai: [
    ({ desc, ev }) => ({ q: `${desc} List all the outcomes for the event of getting ${ev}.` }),
    ({ desc, ev, As, nA }) => ({ q: `${desc} A is the event of getting ${ev}. List the elements of A and state n(A).`, ans: `A = ${As}, n(A) = ${nA}` }),
    ({ desc, ev }) => ({ q: `${desc} Write the event of getting ${ev} in set notation.` }),
    ({ desc, ev, wrong, miss, ans, nA }) => { const N = vnama(); if (nA < 2) return { q: `${desc} List the outcomes for the event of getting ${ev}.` }; return Object.assign({ q: `${desc} ${N} lists the event of getting ${ev} as ${wrong}. Is ${N} correct?` }, salah(N, ans, `The outcome ${miss} is missing.`)); }
  ],
  pokok: [
    ({ desc, ev, Ss, p }) => ({ q: `${desc} The tree diagram below shows all the possible outcomes. (a) List the sample space, S. (b) Find the probability of ${ev}.`, ans: `(a) S = ${Ss} (b) ${p}` }),
    ({ desc, ev }) => ({ q: `${desc} Based on the tree diagram below, find the probability of ${ev}.` }),
    ({ desc, ev, As, p }) => ({ q: `${desc} By using the tree diagram below, list the outcomes for the event of ${ev} and calculate its probability.`, ans: `${As}, probability = ${p}` }),
    ({ desc, ev }) => { const N = vnama(); return { q: `${desc} ${N} draws the tree diagram below. What is the probability of ${ev}?` }; }
  ],
  jadual: [
    ({ op, ev }) => ({ q: `Two fair dice are rolled. The table below shows the ${op} of the two numbers obtained. Find the probability of getting ${ev}.` }),
    ({ op, ev }) => ({ q: `The table below shows the sample space when two dice are rolled; each cell is the ${op} of the two numbers. Calculate P(A), where A is the event of getting ${ev}.` }),
    ({ op, ev, nA, ans }) => ({ q: `Based on the table of the ${op} of two dice below, state n(A) and P(A) for event A, that is getting ${ev}.`, ans: `n(A) = ${nA}, P(A) = ${ans}` }),
    ({ op, ev, nA, ans }) => { const N = vnama(); return Object.assign({ q: `Two dice are rolled. The table below shows the ${op} of the two numbers. ${N} says the probability of getting ${ev} is ${fr(nA, 36 - nA)}. Is ${N} correct?` }, salah(N, ans, `The denominator must be n(S) = 36, not the number of cells that do not satisfy the condition (${36 - nA}).`)); }
  ],
  k91: [
    ({ c3 }) => ({ q: `Three coins are tossed at the same time. G represents the picture side and A represents the number side. (a) State n(S). (b) List the outcomes for the event of getting ${c3.ev}. (c) Find the probability of getting ${c3.ev}.`, ans: `(a) 8 (b) ${c3.As} (c) ${c3.p}`, work: ['(a) n(S) = 2 × 2 × 2 = 8', `(b) ${c3.As}, n = ${c3.k}`, `(c) P = ${prEq(c3.k, 8)}`] }),
    ({ dg }) => ({ q: `Four cards numbered ${prDan(dg.d.map(String))} are put into a box. Two cards are drawn one by one without replacement to form a two-digit number; the first card is the tens digit. (a) State n(S). (b) List all the ${dg.ev} numbers. (c) Find the probability that the number formed is ${dg.ev}.`, ans: `(a) 12 (b) ${dg.L} (c) ${dg.p}`, work: ['(a) Tens digit: 4 choices, units digit: 3 choices. n(S) = 4 × 3 = 12', `(b) ${dg.L}, n = ${dg.k}`, `(c) P = ${prEq(dg.k, 12)}`] }),
    ({ cd }) => ({ q: `A coin is tossed and a fair dice is rolled. G represents the picture side and A represents the number side. (a) State n(S). (b) List the outcomes for the event of getting ${cd.ev}. (c) Find the probability of the event.`, ans: `(a) 12 (b) ${cd.As} (c) ${cd.p}`, work: ['(a) n(S) = 2 × 6 = 12', `(b) ${cd.As}, n = ${cd.k}`, `(c) P = ${prEq(cd.k, 12)}`] }),
    ({ mn }) => ({ q: `${mn.desc} (a) List all the possible set choices. (b) Find the probability of ${mn.ev}.`, ans: `(a) S = ${mn.Ss} (b) ${mn.p}`, work: [`(a) n(S) = ${mn.a} × ${mn.b} = ${mn.n}`, `(b) ${mn.As}, n = ${mn.k}`, `P = ${prEq(mn.k, mn.n)}`] })
  ],

  /* ---------- 9.2 Bersandar & tak bersandar ---------- */
  jenis: [
    ({ s }) => ({ q: `State whether the two events in the following situation are dependent or independent: ${s}` }),
    ({ s, ans, why }) => ({ q: `${s} Are these events dependent or independent? Give a reason.`, ans: `${ans}. ${why}` }),
    ({ s }) => ({ q: `Classify the following situation as dependent events or independent events. ${s}` }),
    ({ s, dep, why }) => { const N = vnama(); const claim = VR() < .5 ? dep : !dep, cl = claim ? 'dependent' : 'independent'; return claim === dep ? { q: `${s} ${N} says these events are ${cl}. Is ${N} correct?`, ans: `Yes, ${N} is correct. ${why}` } : Object.assign({ q: `${s} ${N} says these events are ${cl}. Is ${N} correct?` }, salah(N, dep ? 'Dependent' : 'Independent', 'Ask: does the outcome of the first event affect the second event?')); }
  ],
  darab: [
    ({ x, ev }) => ({ q: `${x} Find the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} Calculate the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} By using the formula P(A ∩ B) = P(A) × P(B), calculate the probability of ${ev}.` }),
    ({ x, ev, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${x} ${N} says the probability of ${ev} is ${wrong}. Is ${N} correct?` }, salah(N, ans, `${N} added the two probabilities. For independent events, P(A ∩ B) = P(A) × P(B).`)); }
  ],
  dengan: [
    ({ B, ev }) => ({ q: `A ${B.cx.bk} contains ${B.desc}. One ${B.cx.o} is taken randomly, its colour is recorded and the ${B.cx.o} is returned. Then one ${B.cx.o} is taken again. Find the probability of ${ev}.` }),
    ({ B, ev }) => ({ q: `${prCap(B.desc)} are put into a ${B.cx.bk}. Two ${B.cx.o}s are taken randomly one by one with replacement. Calculate the probability of ${ev}.` }),
    ({ B, ev }) => { const N = vnama(); return { q: `${N} takes one ${B.cx.o} randomly from a ${B.cx.bk} that contains ${B.desc}, records its colour and puts it back. The step is repeated once more. What is the probability of ${ev}?` }; },
    ({ B, ev, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `A ${B.cx.bk} contains ${B.desc}. Two ${B.cx.o}s are taken one by one with replacement. ${N} says the probability of ${ev} is ${wrong}. Is ${N} correct?` }, salah(N, ans, `${N} calculated as if without replacement. With replacement, the number of ${B.cx.o}s does not change, so the probability of the second draw is the same as the first draw.`)); }
  ],
  tanpa: [
    ({ B, ev }) => ({ q: `A ${B.cx.bk} contains ${B.desc}. Two ${B.cx.o}s are taken randomly one by one without replacement. Find the probability of ${ev}.` }),
    ({ B, ev }) => ({ q: `One ${B.cx.o} is taken randomly from a ${B.cx.bk} that contains ${B.desc}. The ${B.cx.o} is not returned, then another ${B.cx.o} is taken. Calculate the probability of ${ev}.` }),
    ({ B, ev }) => { const N = vnama(); return { q: `${N} takes two ${B.cx.o}s one by one without replacement from a ${B.cx.bk} that contains ${B.desc}. What is the probability of ${ev}?` }; },
    ({ B, ev, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `A ${B.cx.bk} contains ${B.desc}. Two ${B.cx.o}s are taken one by one without replacement. ${N} says the probability of ${ev} is ${wrong}. Is ${N} correct?` }, salah(N, ans, `${N} did not reduce the number of ${B.cx.o}s after the first draw. Without replacement, these events are dependent.`)); }
  ],
  tiga: [
    ({ x, ev }) => ({ q: `${x} Find the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} By assuming the events are independent, calculate the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} What is the probability of ${ev}?` })
  ],
  semak: [
    ({ pa, pb, pi }) => ({ q: `Given P(A) = ${pa}, P(B) = ${pb} and P(A ∩ B) = ${pi}. Determine whether events A and B are dependent or independent.` }),
    ({ pa, pb, pi }) => ({ q: `For two events A and B, P(A) = ${pa}, P(B) = ${pb} and P(A ∩ B) = ${pi}. Are A and B independent events? Show your calculation.` }),
    ({ pa, pb, pi, indep, ans }) => { const N = vnama(); return indep ? Object.assign({ q: `P(A) = ${pa}, P(B) = ${pb} and P(A ∩ B) = ${pi}. ${N} says A and B are dependent. Is ${N} correct?` }, salah(N, ans, 'Check whether P(A) × P(B) = P(A ∩ B).')) : { q: `P(A) = ${pa}, P(B) = ${pb} and P(A ∩ B) = ${pi}. ${N} says A and B are dependent. Is ${N} correct?`, ans: `Yes, ${N} is correct. ${ans}` }; }
  ],
  k92: [
    ({ t }) => ({ q: `A ${t.B.cx.bk} contains ${t.B.desc}. Two ${t.B.cx.o}s are taken randomly one by one without replacement. (a) Complete the tree diagram below by writing the probability on each branch. (b) Find the probability that both ${t.B.cx.o}s are the same colour. (c) Find the probability that at least one ${t.B.cx.o} is ${t.c1}.`, ans: `(a) See the answer diagram (b) ${t.same} (c) ${t.atl}`, work: t.work }),
    ({ t }) => ({ q: `${prCap(t.B.desc)} are put into a ${t.B.cx.bk}. One ${t.B.cx.o} is taken, not returned, then another one is taken. (a) Complete the tree diagram below. (b) Calculate the probability that both ${t.B.cx.o}s are different colours. (c) Calculate the probability that at least one ${t.B.cx.o} is ${t.c1}.`, ans: `(a) See the answer diagram (b) ${t.diff} (c) ${t.atl}`, work: t.work2 })
  ],

  /* ---------- 9.3 Saling eksklusif ---------- */
  jenisSE: [
    ({ x, a, b }) => ({ q: `${x} A is the event of getting ${a} and B is the event of getting ${b}. Determine whether A and B are mutually exclusive.` }),
    ({ x, a, b }) => ({ q: `${x} Are the event of getting ${a} and the event of getting ${b} mutually exclusive? Explain.` }),
    ({ x, a, b, Is }) => ({ q: `${x} A = the event of getting ${a}, B = the event of getting ${b}. List A ∩ B. Hence, state whether A and B are mutually exclusive.` }),
    ({ x, a, b, ex, ans }) => { const N = vnama(); return Object.assign({ q: `${x} ${N} says the event of getting ${a} and the event of getting ${b} are ${ex ? 'not ' : ''}mutually exclusive. Is ${N} correct?` }, salah(N, ans, ex ? 'Both events have no common elements.' : 'Both events have common elements, so they can occur at the same time.')); }
  ],
  atauSE: [
    ({ x, ev }) => ({ q: `${x} Find the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} Calculate the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} What is the probability of ${ev}?` }),
    ({ x, ev, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${x} ${N} says the probability of ${ev} is ${wrong}. Is ${N} correct?` }, salah(N, ans, `${N} multiplied the two probabilities. For "or" with mutually exclusive events, add: P(A ∪ B) = P(A) + P(B).`)); }
  ],
  irisan: [
    ({ x, a, b }) => ({ q: `${x} A is the event of getting ${a} and B is the event of getting ${b}. List the elements of A ∩ B and A ∪ B.` }),
    ({ x, a, b, nI, nU }) => ({ q: `${x} A = the event of getting ${a}, B = the event of getting ${b}. State n(A ∩ B) and n(A ∪ B).`, ans: `n(A ∩ B) = ${nI}, n(A ∪ B) = ${nU}` }),
    ({ x, a, b, pI }) => ({ q: `${x} Find the probability of getting ${a} and ${b}.`, ans: pI }),
    ({ x, a, b, pU }) => ({ q: `${x} Find the probability of getting ${a} or ${b}, by listing the elements of A ∪ B.`, ans: pU })
  ],
  atauTSE: [
    ({ x, a, b }) => ({ q: `${x} Find the probability of getting ${a} or ${b}.` }),
    ({ x, a, b }) => ({ q: `${x} A = the event of getting ${a}, B = the event of getting ${b}. By using the formula P(A ∪ B) = P(A) + P(B) − P(A ∩ B), calculate P(A ∪ B).` }),
    ({ x, a, b }) => { const N = vnama(); return { q: `${x} ${N} wants to get ${a} or ${b}. What is the probability that ${N} succeeds?` }; },
    ({ x, a, b, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${x} ${N} says the probability of getting ${a} or ${b} is ${wrong}. Is ${N} correct?` }, salah(N, ans, `${N} did not subtract P(A ∩ B). The common elements have been counted twice.`)); }
  ],
  venn: [
    ({ x, ev }) => ({ q: `${x} A pupil is chosen randomly. Find the probability that the pupil is ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} Calculate the probability that a pupil chosen randomly is ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} If a pupil is chosen randomly, what is the probability that the pupil is ${ev}?` })
  ],
  cariI: [
    ({ pa, pb, pu }) => ({ q: `Given P(A) = ${pa}, P(B) = ${pb} and P(A ∪ B) = ${pu}. Find P(A ∩ B).` }),
    ({ pa, pb, pu }) => ({ q: `For two events A and B, P(A) = ${pa}, P(B) = ${pb} and P(A ∪ B) = ${pu}. Calculate P(A ∩ B) and state whether A and B are mutually exclusive.` }),
    ({ pa, pb, pu }) => ({ q: `P(A ∪ B) = ${pu}, P(A) = ${pa} and P(B) = ${pb}. What is the value of P(A ∩ B)?` })
  ],
  k93: [
    ({ c }) => ({ q: `A card is chosen randomly from cards numbered ${c.lo} to ${c.hi}. A = the event of getting ${c.a}, B = the event of getting ${c.b} and C = the event of getting ${c.c}. (a) List A ∩ B. (b) Find P(A ∪ B). (c) Are A and C mutually exclusive? Hence, find P(A ∪ C).`, ans: `(a) ${c.Is} (b) ${c.pU} (c) Yes, A ∩ C = ∅; P(A ∪ C) = ${c.pAC}`, work: c.work }),
    ({ v }) => ({ q: `In a class of ${v.t} pupils, ${v.A} pupils join the Science Club, ${v.B} pupils join the Mathematics Club and ${v.I} pupils join both clubs. (a) Draw a Venn diagram to represent this information. (b) A pupil is chosen randomly. Find the probability that the pupil joins the Science Club or the Mathematics Club. (c) Find the probability that the pupil does not join any club.`, ans: `(a) See the answer diagram (b) ${v.pU} (c) ${v.pO}`, work: v.work })
  ],

  /* ---------- 9.4 Aplikasi ---------- */
  keduaDua: [
    ({ x, ev }) => ({ q: `${x} Find the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} By multiplying the probabilities, calculate the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} What is the probability of ${ev}?` })
  ],
  skl: [
    ({ x, ev }) => ({ q: `${x} Find the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} By using the complementary event, calculate the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} What is the probability of ${ev}?` }),
    ({ x, ev, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${x} ${N} says the probability of ${ev} is ${wrong}. Is ${N} correct?` }, salah(N, ans, `${N} calculated 1 − P(both occur). It should be 1 − P(neither occurs).`)); }
  ],
  dadu2: [
    ({ ev }) => ({ q: `Two fair dice are rolled. Find the probability of getting ${ev}.` }),
    ({ ev }) => { const N = vnama(); return { q: `${N} rolls two fair dice at the same time. Calculate the probability of getting ${ev}.` }; },
    ({ ev }) => ({ q: `In a game, a player wins if ${ev} is obtained when two fair dice are rolled. What is the probability that a player wins?` })
  ],
  tepatSatu: [
    ({ x, ev }) => ({ q: `${x} Complete the tree diagram below, then find the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} Based on the tree diagram below, calculate the probability of ${ev}.` }),
    ({ x, ev, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${x} ${N} says the probability of ${ev} is ${wrong}. Is ${N} correct? Use the tree diagram below.` }, salah(N, ans, `${N} only counted one path. "Exactly one" has two paths that must be added.`)); }
  ],
  samaWarna: [
    ({ B, ev }) => ({ q: `A ${B.cx.bk} contains ${B.desc}. Two ${B.cx.o}s are taken randomly one by one without replacement. Find the probability of ${ev}.` }),
    ({ B, ev }) => { const N = vnama(); return { q: `${N} takes two ${B.cx.o}s randomly, one by one without replacement, from a ${B.cx.bk} that contains ${B.desc}. Calculate the probability of ${ev}.` }; },
    ({ B, ev, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `A ${B.cx.bk} contains ${B.desc}. Two ${B.cx.o}s are taken without replacement. ${N} says the probability of ${ev} is ${wrong}. Is ${N} correct?` }, salah(N, ans, `${N} only counted one path. Add the probabilities of all the paths that satisfy the condition.`)); }
  ],
  pemain: [
    ({ x, ev }) => ({ q: `${x} Find the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} Calculate the probability of ${ev}.` }),
    ({ x, ev }) => ({ q: `${x} What is the probability of ${ev}? Assume the events are independent.` })
  ],
  k94: [
    ({ w }) => ({ q: `The probability that it rains on a certain day is ${w.p}. If it rains, the probability that ${w.A} is late for school is ${w.q1}. If it does not rain, the probability of being late is ${w.q2}. (a) Complete the tree diagram below. (b) Find the probability that ${w.A} is late for school on that day. (c) Find the probability that ${w.A} is not late for school.`, ans: `(a) See the answer diagram (b) ${w.late} (c) ${w.ok}`, work: w.work }),
    ({ d }) => ({ q: `${d.x} (a) Find the probability of ${d.both}. (b) Find the probability of ${d.one}. (c) Find the probability of ${d.atl}.`, ans: `(a) ${d.pBoth} (b) ${d.pOne} (c) ${d.pAtl}`, work: d.work }),
    ({ b }) => ({ q: `A ${b.B.cx.bk} contains ${b.B.desc}. Two ${b.B.cx.o}s are taken randomly one by one without replacement. (a) Find the probability that both ${b.B.cx.o}s are ${b.c1}. (b) Find the probability that both ${b.B.cx.o}s are the same colour. (c) Find the probability that at least one ${b.B.cx.o} is ${b.c1}.`, ans: `(a) ${b.p11} (b) ${b.same} (c) ${b.atl}`, work: b.work })
  ]
};

/* =================== pembina soalan (r = prRG atau prRW) =================== */
const PR = {};

/* ---------- 9.1 ---------- */
const PREXP = [
  () => ({ desc: 'Two coins are tossed at the same time. G represents the picture side and A represents the number side.', A: ['G', 'A'], B: ['G', 'A'] }),
  r => { const L = r.p([['P', 'Q', 'R'], ['K', 'L', 'M'], ['P', 'Q', 'R', 'T'], ['X', 'Y', 'Z']]); return { desc: `A coin is tossed and a spinner labelled ${prDan(L)} is spun. G represents the picture side and A represents the number side.`, A: ['G', 'A'], B: L }; },
  r => { const a = r.i(1, 7), n = r.i(3, 4), L = prRange(a, a + n - 1); return { desc: `A coin is tossed and a card is drawn randomly from ${n} cards numbered ${a} to ${a + n - 1}. G represents the picture side and A represents the number side.`, A: ['G', 'A'], B: L }; },
  r => { const N = prShuf(r, prRange(1, 9)).slice(0, r.i(2, 3)).sort((x, y) => x - y), L = prShuf(r, ['K', 'L', 'M', 'X', 'Y', 'Z']).slice(0, r.i(2, 3)).sort(); return { desc: `Box P contains cards numbered ${prDan(N.map(String))}. Box Q contains letter cards ${prDan(L)}. A card is drawn randomly from each box, starting with box P.`, A: N, B: L }; },
  r => { const Bn = prShuf(r, ['Amir', 'Ravi', 'Daniel', 'Hafiz']).slice(0, 2), Gn = prShuf(r, ['Siti', 'Mei Ling', 'Farah', 'Aisyah']).slice(0, r.i(2, 3)); return { desc: `A boy is chosen from ${prDan(Bn)}, and a girl is chosen from ${prDan(Gn)} to represent the class in a quiz competition.`, A: Bn, B: Gn }; },
  r => { const D = prShuf(r, [['tea', 'T'], ['coffee', 'K'], ['juice', 'J'], ['milk', 'U']]).slice(0, r.i(2, 3)); return { desc: `A canteen offers nasi lemak (N) or fried noodles (M), and the drinks ${prAtau(D.map(d => `${d[0]} (${d[1]})`))}. A pupil chooses one food and one drink.`, A: ['N', 'M'], B: D.map(d => d[1]) }; },
  r => { const n = r.i(2, 3), L = r.p([['R', 'B'], ['R', 'B', 'G']]); return { desc: `The first spinner is labelled ${prDan(prRange(1, n).map(String))}, whereas the second spinner is coloured ${L.length === 2 ? 'red (R) and blue (B)' : 'red (R), blue (B) and green (G)'}. Both spinners are spun once.`, A: prRange(1, n), B: L }; }
];
PR.ruang = (r, k) => {
  const e = prAt(r, PREXP, k)(r), S = prProd(e.A, e.B).map(p => prPair(...p)), Ss = prSet(S), n = S.length;
  const mi = r.i(0, n - 1), wrong = prSet(S.filter((_, i) => i !== mi));
  return GEN_LQ('ruang', { desc: e.desc, Ss, n, wrong, miss: S[mi], ans: `S = ${Ss}`, work: ['Pair each outcome of the first experiment with each outcome of the second experiment.', `S = ${Ss}`, `n(S) = ${e.A.length} × ${e.B.length} = ${n}`] });
};
const PRNS = [
  () => ({ desc: 'A coin and a dice are tossed at the same time.', parts: [2, 6] }),
  () => ({ desc: 'Two fair dice are rolled at the same time.', parts: [6, 6] }),
  r => { const k = r.i(3, 8); return { desc: `A dice is rolled and a spinner divided into ${k} equal sectors is spun.`, parts: [6, k] }; },
  () => ({ desc: 'Three coins are tossed at the same time.', parts: [2, 2, 2] }),
  r => { const n = r.i(8, 20); return { desc: `A card is chosen randomly from ${n} cards numbered 1 to ${n}, and a coin is tossed.`, parts: [n, 2] }; },
  r => { const w = r.p(['BUKIT', 'PINTU', 'TIMUR', 'KOMPUTER', 'SEKOLAH']); return { desc: `Each letter of the word "${w}" is written on a card. A card is chosen randomly and a dice is rolled.`, parts: [w.length, 6] }; },
  r => { const m = r.i(3, 6), n = r.i(3, 6); return { desc: `Spinner P has ${m} equal sectors and spinner Q has ${n} equal sectors. Both spinners are spun once.`, parts: [m, n] }; },
  r => { const a = r.i(3, 5), b = r.i(2, 4); return { desc: `${r.p(PRNAMA)} has ${a} different shirts and ${b} different pairs of trousers. A shirt and a pair of trousers are chosen randomly.`, parts: [a, b] }; }
];
PR.nS = (r, k) => {
  const e = prAt(r, PRNS, k)(r), ans = e.parts.reduce((a, b) => a * b, 1), wrong = prSum(e.parts);
  return GEN_LQ('nS', { desc: e.desc, parts: e.parts, wrong, ans: String(ans), work: ['The number of outcomes of a combined event = the product of the number of outcomes of each experiment.', `n(S) = ${e.parts.join(' × ')} = ${ans}`] });
};
// [huraian, set A, set B, fmt, peristiwa{nm, f}]
const PRSEN = [
  r => { const E = prDiceEvs(r).filter(([, f]) => { const n = PRDICE.filter(([a, b]) => f(a, b)).length; return n >= 2 && n <= 8; }); const [nm, f] = r.p(E); return { desc: 'Two fair dice are rolled.', L: PRDICE.filter(([a, b]) => f(a, b)), nm }; },
  r => { const E = r.p([['a picture side and an even number', (c, d) => c === 'G' && d % 2 === 0], ['a number side and a prime number', (c, d) => c === 'A' && prPrime(d)], ['a picture side and a number greater than 3', (c, d) => c === 'G' && d > 3], ['a number side and an odd number', (c, d) => c === 'A' && d % 2 === 1], ['a picture side or the number 6', (c, d) => c === 'G' || d === 6], ['a number side and a factor of 6', (c, d) => c === 'A' && 6 % d === 0]]); return { desc: 'A coin and a dice are tossed. G represents the picture side and A represents the number side.', L: prProd(['G', 'A'], PRD6).filter(([c, d]) => E[1](c, d)), nm: E[0] }; },
  r => { const S3 = prProd(prProd(['G', 'A'], ['G', 'A']).map(p => p.join('')), ['G', 'A']).map(([p, c]) => [...p, c]); const E = r.p([['exactly two picture sides', a => a.filter(x => x === 'G').length === 2], ['at least two number sides', a => a.filter(x => x === 'A').length >= 2], ['exactly one picture side', a => a.filter(x => x === 'G').length === 1], ['the same side on the first and third coins', a => a[0] === a[2]]]); return { desc: 'Three coins are tossed at the same time. G represents the picture side and A represents the number side.', L: S3.filter(E[1]), nm: E[0] }; },
  r => { const N = prShuf(r, prRange(1, 9)).slice(0, 4).sort((x, y) => x - y), Lt = ['A', 'B', 'E', 'K']; const E = r.p([['an even number and a vowel', (n, l) => n % 2 === 0 && 'AEIOU'.includes(l)], ['an odd number and a consonant', (n, l) => n % 2 === 1 && !'AEIOU'.includes(l)], [`a number greater than ${N[1]} and a vowel`, (n, l) => n > N[1] && 'AEIOU'.includes(l)]]); const L = prProd(N, Lt).filter(([n, l]) => E[1](n, l)); return L.length >= 1 ? { desc: `Box P contains cards numbered ${prDan(N.map(String))}. Box Q contains letter cards A, B, E and K. A card is drawn from each box, starting with box P.`, L, nm: E[0] } : PRSEN[0](r); }
];
PR.senarai = (r, k) => {
  const e = prAt(r, PRSEN, k)(r), L = e.L.map(p => prPair(...p)), As = prSet(L), nA = L.length;
  const mi = r.i(0, nA - 1), wrong = prSet(L.filter((_, i) => i !== mi));
  return GEN_LQ('senarai', { desc: e.desc, ev: e.nm, As, nA, wrong, miss: L[mi], ans: As, work: ['Check each outcome in the sample space systematically.', `${As}`, `Number of outcomes = ${nA}`] });
};
const PRPOK = [
  r => { const B = [1, 2, 3, 4], E = r.p([['getting a number side and an odd number', (c, d) => c === 'A' && d % 2 === 1], ['getting a picture side and the number 4', (c, d) => c === 'G' && d === 4], ['getting a picture side or the number 1', (c, d) => c === 'G' || d === 1]]);
    return { desc: 'A coin is tossed and a spinner labelled 1, 2, 3 and 4 is spun. G represents the picture side and A represents the number side.', A: ['G', 'A'], B, cA: ['am', 'mu'], cB: ['tr', 'gr', 'pu', 'pk'], f: E[1], ev: E[0], head: ['Coin', 'Spinner'] }; },
  r => { const D = ['T', 'K', 'J'], E = r.p([['the pupil choosing nasi lemak with a hot drink (tea or coffee)', (a, b) => a === 'N' && b !== 'J'], ['the pupil choosing fried noodles', a => a === 'M'], ['the pupil not choosing coffee', (a, b) => b !== 'K']]);
    return { desc: 'A pupil randomly chooses one food, nasi lemak (N) or fried noodles (M), and one drink, tea (T), coffee (K) or juice (J).', A: ['N', 'M'], B: D, cA: ['am', 'pa'], cB: ['tr', 'pu', 'gr'], f: E[1], ev: E[0], head: ['Food', 'Drink'] }; },
  r => { const C = ['R', 'B', 'G'], E = r.p([['both marbles being the same colour', (a, b) => a === b], ['getting no red marble', (a, b) => a !== 'R' && b !== 'R'], ['the first marble being green', a => a === 'G']]);
    return { desc: 'A bag contains a red marble (R), a blue marble (B) and a green marble (G). A marble is taken, returned, then a marble is taken again.', A: C, B: C, cA: ['rd', 'tr', 'gr'], cB: ['rd', 'tr', 'gr'], f: E[1], ev: E[0], head: ['Draw 1', 'Draw 2'] }; },
  r => { const E = r.p([['getting at least one picture side', (a, b) => a === 'G' || b === 'G'], ['getting two number sides', (a, b) => a === 'A' && b === 'A'], ['getting two different sides', (a, b) => a !== b]]);
    return { desc: 'A coin is tossed twice. G represents the picture side and A represents the number side.', A: ['G', 'A'], B: ['G', 'A'], cA: ['am', 'mu'], cB: ['am', 'mu'], f: E[1], ev: E[0], head: ['Toss 1', 'Toss 2'] }; }
];
PR.pokok = (r, k) => {
  const e = prAt(r, PRPOK, k)(r), S = prProd(e.A, e.B), L = S.map(p => prPair(...p)), hiI = S.map((p, i) => (e.f(...p) ? i : -1)).filter(i => i >= 0);
  const As = prSet(hiI.map(i => L[i])), p = prFr(hiI.length, S.length);
  const o = { s1: e.A.map((t, i) => ({ t, c: e.cA[i] })), s2: e.A.map(() => e.B.map((t, j) => ({ t, c: e.cB[j] }))), outs: L, head: [e.head[0], e.head[1], 'Outcome'] };
  return GEN_LQ('pokok', { desc: e.desc, ev: e.ev, Ss: prSet(L), As, p, ans: p, work: [`n(S) = ${e.A.length} × ${e.B.length} = ${S.length}`, `Outcomes that satisfy: ${As}, n = ${hiI.length}`, `P = ${prEq(hiI.length, S.length)}`] },
    { fig: prTreeFig(o, 'Tree diagram'), figAns: prTreeFig(Object.assign({}, o, { hi: hiI }), 'Tree diagram with outcomes highlighted') });
};
PR.jadual = (r, k) => {
  const sum = k == null ? r.f() < .6 : k % 3 !== 2, op = sum ? 'sum' : 'product', g = sum ? (a, b) => a + b : (a, b) => a * b;
  const E = sum ? [[`a sum of ${r.i(4, 10)}`], [`a sum greater than ${r.i(7, 9)}`], ['a sum that is a prime number'], ['a sum that is a multiple of 4'], [`a sum less than ${r.i(5, 7)}`]]
    : [[`a product of ${r.p([6, 12, 4])}`], ['a product that is an odd number'], [`a product greater than ${r.p([15, 18, 20])}`], ['a product that is a multiple of 5'], ['a product that is a perfect square']];
  const nm = prAt(r, E, k == null ? null : Math.floor(k / 3) + k)[0];
  const test = v => { let m;
    if ((m = nm.match(/^hasil (?:tambah|darab) (\d+)$/))) return v === +m[1];
    if ((m = nm.match(/lebih besar daripada (\d+)/))) return v > +m[1];
    if ((m = nm.match(/kurang daripada (\d+)/))) return v < +m[1];
    if (/perdana/.test(nm)) return prPrime(v); if (/gandaan 4/.test(nm)) return v % 4 === 0; if (/gandaan 5/.test(nm)) return v % 5 === 0;
    if (/ganjil/.test(nm)) return v % 2 === 1; if (/kuasa dua/.test(nm)) return Math.round(Math.sqrt(v)) ** 2 === v; return false; };
  const hit = PRDICE.filter(([a, b]) => test(g(a, b))), nA = hit.length, ans = prFr(nA, 36);
  const cell = (i, j) => String(g(i + 1, j + 1)), hiS = new Set(hit.map(([a, b]) => `${a - 1},${b - 1}`)), D = PRD6.map(String);
  return GEN_LQ('jadual', { op, ev: nm, nA, ans, work: ['n(S) = 6 × 6 = 36', `Number of cells with ${nm} = ${nA}`, `P = ${prEq(nA, 36)}`] },
    { fig: prGridFig(D, D, cell, null, sum ? '+' : '×', `Table of the ${op} of two dice`), figAns: prGridFig(D, D, cell, hiS, sum ? '+' : '×', `Table of the ${op} of two dice with the event cells highlighted`) });
};
PR.k91 = r => {
  const S3 = []; ['G', 'A'].forEach(a => ['G', 'A'].forEach(b => ['G', 'A'].forEach(c => S3.push([a, b, c]))));
  const E3 = r.p([['exactly two picture sides', x => x.filter(y => y === 'G').length === 2], ['at least one number side', x => x.includes('A')], ['all three coins the same', x => x[0] === x[1] && x[1] === x[2]], ['exactly one number side', x => x.filter(y => y === 'A').length === 1]]);
  const L3 = S3.filter(E3[1]).map(x => prPair(...x)), c3 = { ev: E3[0], As: prSet(L3), k: L3.length, p: prFr(L3.length, 8) };
  const d = prShuf(r, prRange(1, 9)).slice(0, 4).sort((x, y) => x - y), nums = [];
  d.forEach(a => d.forEach(b => { if (a !== b) nums.push(10 * a + b); }));
  const thr = 10 * d[2];
  let DE = r.p([['even', n => n % 2 === 0], ['odd', n => n % 2 === 1], [`greater than ${thr}`, n => n > thr], ['a multiple of 3', n => n % 3 === 0]]);
  if (!nums.some(DE[1]) || nums.every(DE[1])) DE = [`greater than ${thr}`, n => n > thr];
  const Ld = nums.filter(DE[1]), dg = { d, ev: DE[0], L: prSet(Ld), k: Ld.length, p: prFr(Ld.length, 12) };
  const kk = r.i(2, 4), CE = r.p([[`a picture side and a number greater than ${kk}`, (c, n) => c === 'G' && n > kk], ['a number side and a prime number', (c, n) => c === 'A' && prPrime(n)], [`a picture side or the number ${kk}`, (c, n) => c === 'G' || n === kk]]);
  const Lc = prProd(['G', 'A'], PRD6).filter(([c, n]) => CE[1](c, n)).map(p => prPair(...p)), cd = { ev: CE[0], As: prSet(Lc), k: Lc.length, p: prFr(Lc.length, 12) };
  const F = [['nasi lemak', 'N'], ['roti canai', 'R'], ['fried noodles', 'M']], Dk = [['tea', 'T'], ['coffee', 'K'], ['syrup', 'P']];
  const fa = prShuf(r, F).slice(0, r.i(2, 3)), da = prShuf(r, Dk).slice(0, 3), Sm = prProd(fa.map(x => x[1]), da.map(x => x[1]));
  const ME = r.p([[`the pupil choosing ${fa[0][0]}`, (a) => a === fa[0][1]], [`the pupil not choosing ${da[0][0]}`, (a, b) => b !== da[0][1]], [`the pupil choosing ${fa[1][0]} with ${da[1][0]}`, (a, b) => a === fa[1][1] && b === da[1][1]]]);
  const Lm = Sm.filter(([a, b]) => ME[1](a, b)).map(p => prPair(...p));
  const mn = { desc: `A canteen offers a breakfast set that consists of one food, namely ${prAtau(fa.map(x => `${x[0]} (${x[1]})`))}, and one drink, namely ${prAtau(da.map(x => `${x[0]} (${x[1]})`))}. A pupil chooses one set randomly.`, Ss: prSet(Sm.map(p => prPair(...p))), a: fa.length, b: 3, n: Sm.length, ev: ME[0], As: prSet(Lm), k: Lm.length, p: prFr(Lm.length, Sm.length) };
  const v = vq('k91', { c3, dg, cd, mn });
  return { q: v.q, ans: v.ans, work: v.work };
};

/* ---------- 9.2 ---------- */
const PRJENIS = [
  ['A coin is tossed twice.', false, 'The outcome of the first toss does not affect the outcome of the second toss.'],
  ['A dice is rolled and a spinner is spun.', false, 'The outcome of the dice does not affect the outcome of the spinner.'],
  ['Two marbles are taken one by one from a bag with replacement.', false, 'The first marble is returned, so the probability of the second draw does not change.'],
  ['Two marbles are taken one by one from a bag without replacement.', true, 'The number of marbles in the bag changes after the first draw.'],
  ['A class monitor is chosen, then an assistant class monitor is chosen from the remaining pupils.', true, 'The pupil already chosen cannot be chosen again, so the number of choices changes.'],
  ['Heavy rain in the morning and the roads becoming congested.', true, 'Heavy rain affects the traffic conditions.'],
  ['A card is drawn, returned to the box, then another card is drawn.', false, 'The card is returned, so the probability of the second draw does not change.'],
  ['Amir gets the number 6 on his dice and Siti gets a picture side on her coin.', false, "Amir's roll does not affect Siti's toss."],
  ['A pupil does not revise and fails a test.', true, 'Not revising affects the chance of passing the test.'],
  ['Two sweets are taken from a jar and the first sweet is eaten.', true, 'The first sweet is not returned, so the contents of the jar change.'],
  ['Two pupils from different classes spin their own spinners.', false, "One pupil's spin does not affect the other pupil's spin."],
  ['Two cards are chosen at the same time from a set of cards.', true, 'The first card is not returned before the second card is chosen.']
];
PR.jenis = (r, k) => {
  const [s, dep, why] = prAt(r, PRJENIS, k), ans = dep ? 'Dependent' : 'Independent';
  return GEN_LQ('jenis', { s, dep, why, ans, work: [why, `Thus the events are ${ans.toLowerCase()}.`] });
};
const PRDEV = [['the number 6', 1], ['an even number', 3], ['a prime number', 3], ['a number greater than 4', 2], ['a multiple of 3', 2], ['a number less than 5', 4], ['a factor of 6', 4]];
const PRDARAB = [
  r => { const [nm, n] = r.p(PRDEV), c = r.p(['a picture side', 'a number side']); return { x: `A coin and a fair dice are tossed.`, ev: `getting ${c} and ${nm}`, pa: [1, 2], pb: prQ(n, 6), w0: [`P(${c}) = ${fr(1, 2)}`, `P(${nm}) = ${prEq(n, 6)}`] }; },
  r => { let a, b; do { a = r.i(10, 19) * 5; b = r.i(5, 9) * 10; } while (a === b); const [A, Bn] = prNama2(r); return { x: `The probability that ${A} passes the driving test is ${prHs(a)} and the probability that ${Bn} passes the driving test is ${prHs(b)}. Their results are independent.`, ev: `both of them passing`, pa: prH(a), pb: prH(b), dec: true, w0: [] }; },
  r => { const n1 = r.p([4, 5, 6, 8]), k1 = r.i(1, n1 - 1), n2 = r.p([3, 4, 5, 6]), k2 = r.i(1, n2 - 1); return { x: `Spinner P is divided into ${n1} equal sectors with ${k1} red sectors. Spinner Q is divided into ${n2} equal sectors with ${k2} red sectors. Both spinners are spun once.`, ev: 'both pointers stopping on red sectors', pa: prQ(k1, n1), pb: prQ(k2, n2), w0: [`P(P red) = ${prEq(k1, n1)}`, `P(Q red) = ${prEq(k2, n2)}`] }; },
  r => { let a, b; do { a = prQ(r.i(1, 6), r.p([3, 4, 5, 7])); b = prQ(r.i(1, 5), r.p([2, 3, 6, 8])); } while (a[0] >= a[1] || b[0] >= b[1]); return { x: `A and B are two independent events with P(A) = ${prF(a)} and P(B) = ${prF(b)}.`, ev: 'both events A and B occurring', pa: a, pb: b, w0: [] }; },
  r => { const a = r.p([10, 15, 20, 25, 30]), b = r.p([5, 10, 20, 40]), N = r.p(PRNAMA); return { x: `The probability that ${N} wakes up late is ${prHs(a)} and the probability that the school bus breaks down is ${prHs(b)}. These two events are independent.`, ev: `${N} waking up late and the school bus breaking down on the same day`, pa: prH(a), pb: prH(b), dec: true, w0: [] }; },
  r => { const [n1, k1] = r.p(PRDEV), [n2, k2] = r.p(PRDEV.filter(e => e[0] !== n1)); return { x: 'A red dice and a blue dice are rolled at the same time.', ev: `getting ${n1} on the red dice and ${n2} on the blue dice`, pa: prQ(k1, 6), pb: prQ(k2, 6), w0: [`P(${n1}) = ${prEq(k1, 6)}`, `P(${n2}) = ${prEq(k2, 6)}`] }; }
];
PR.darab = (r, k) => {
  const e = prAt(r, PRDARAB, k)(r), p = prMul(e.pa, e.pb), sm = prAdd(e.pa, e.pb), fm = e.dec ? prDec : prF;
  const ans = fm(p), wrong = fm(sm);
  return GEN_LQ('darab', { x: e.x, ev: e.ev, ans, wrong, work: e.w0.concat([`P = ${fm(e.pa)} × ${fm(e.pb)}`, `= ${ans}`]) });
};
function prDrawEv(r, B, kind) {
  const [c1, c2] = B.cs, [a, b] = B.n, t = B.t, o = B.cx.o;
  if (kind === 0) return { ev: `getting two ${c1} ${o}s`, f: [[a, t], [a, t]], g: [[a, t], [a - 1, t - 1]] };
  if (kind === 1) return { ev: `getting a ${c1} ${o} first and a ${c2} ${o} second`, f: [[a, t], [b, t]], g: [[a, t], [b, t - 1]] };
  return { ev: `getting two ${c2} ${o}s`, f: [[b, t], [b, t]], g: [[b, t], [b - 1, t - 1]] };
}
PR.dengan = (r, k) => {
  const B = prBag(r), D = prDrawEv(r, B, k == null ? r.i(0, 2) : k % 3);
  const p = prMul(prQ(...D.f[0]), prQ(...D.f[1])), w = prMul(prQ(...D.g[0]), prQ(...D.g[1]));
  const ans = prF(p), wrong = prEqQ(p, w) ? prF(prMul(prQ(...D.f[0]), prQ(D.f[1][0], D.f[1][1] + 1))) : prF(w);
  return GEN_LQ('dengan', { B, ev: D.ev, ans, wrong, work: [`Total ${B.cx.o}s = ${B.t}. With replacement, the events are independent.`, `P = ${fr(D.f[0][0], D.f[0][1])} × ${fr(D.f[1][0], D.f[1][1])}`, `= ${ans}`] }, { fig: prBagFig(B.parts) });
};
PR.tanpa = (r, k) => {
  const B = prBag(r), D = prDrawEv(r, B, k == null ? r.i(0, 2) : k % 3);
  const p = prMul(prQ(...D.g[0]), prQ(...D.g[1])), w = prMul(prQ(...D.f[0]), prQ(...D.f[1]));
  const ans = prF(p), wrong = prF(w), num = D.g[0][0] * D.g[1][0], den = D.g[0][1] * D.g[1][1];
  return GEN_LQ('tanpa', { B, ev: D.ev, ans, wrong, work: [`First draw: ${fr(D.g[0][0], D.g[0][1])}. Without replacement, ${B.t - 1} ${B.cx.o}s remain.`, `Second draw: ${fr(D.g[1][0], D.g[1][1])}`, `P = ${fr(D.g[0][0], D.g[0][1])} × ${fr(D.g[1][0], D.g[1][1])} = ${prEq(num, den)}`] }, { fig: prBagFig(B.parts) });
};
const PRTIGA = [
  r => { const c = r.p(['a picture side', 'a number side']); return { x: 'Three coins are tossed at the same time.', ev: `getting ${c} on all three coins`, ps: [[1, 2], [1, 2], [1, 2]] }; },
  r => { const [nm, n] = r.p(PRDEV); return { x: 'Three fair dice are rolled at the same time.', ev: `getting ${nm} on all three dice`, ps: [prQ(n, 6), prQ(n, 6), prQ(n, 6)] }; },
  r => { const N = prShuf(r, PRNAMA).slice(0, 3), v = N.map(() => r.i(5, 9) * 10); return { x: `The probabilities that ${prDan(N)} answer a quiz question correctly are ${prDan(v.map(prHs))} respectively.`, ev: 'all three of them answering correctly', ps: v.map(prH), dec: true }; },
  r => { const q = [r.p([[1, 2], [2, 3], [3, 4]]), r.p([[1, 3], [3, 5], [1, 2]]), r.p([[2, 5], [3, 4], [5, 6]])]; return { x: `A car passes through three traffic lights. The probabilities that the first, second and third traffic lights are green are ${prDan(q.map(prF))} respectively.`, ev: 'all three traffic lights being green', ps: q }; },
  r => { const v = [r.i(6, 9) * 10, r.i(6, 9) * 10, r.i(6, 9) * 10]; return { x: `A factory has three machines, X, Y and Z, which operate independently. The probabilities that machines X, Y and Z do not break down in a day are ${prDan(v.map(prHs))} respectively.`, ev: 'all three machines not breaking down in a day', ps: v.map(prH), dec: true }; }
];
PR.tiga = (r, k) => {
  const e = prAt(r, PRTIGA, k)(r), p = prMul(...e.ps), fm = e.dec ? prDec : prF;
  return GEN_LQ('tiga', { x: e.x, ev: e.ev, ans: fm(p), work: ['P(A ∩ B ∩ C) = P(A) × P(B) × P(C)', `= ${e.ps.map(fm).join(' × ')}`, `= ${fm(p)}`] });
};
PR.semak = (r, k) => {
  const indep = k == null ? r.f() < .5 : k % 2 === 0;
  let a, b, i;
  do { a = r.i(2, 9) * 10; b = r.i(2, 9) * 10; } while (a * b % 100 !== 0 || a === b);
  const prod = a * b / 100;
  if (indep) i = prod; else { let t = 0; do { i = prod + r.p([-10, -5, 5, 10]); t++; } while (t < 50 && (i <= 0 || i >= Math.min(a, b) || a + b - i > 100)); if (i <= 0 || i >= Math.min(a, b) || a + b - i > 100) i = prod + 5; }
  const pa = prHs(a), pb = prHs(b), pi = prHs(i), pp = prHs(prod);
  const ans = indep ? `Independent, because P(A) × P(B) = ${pp} = P(A ∩ B)` : `Dependent, because P(A) × P(B) = ${pp} ≠ P(A ∩ B) = ${pi}`;
  return GEN_LQ('semak', { pa, pb, pi, indep, ans, work: [`P(A) × P(B) = ${pa} × ${pb} = ${pp}`, indep ? `${pp} = P(A ∩ B), so A and B are independent.` : `${pp} ≠ ${pi}, so A and B are dependent.`] });
};
PR.k92 = r => {
  const B = prBag(r, true, 11), [c1, c2] = B.cs, [a, b] = B.n, t = B.t, o = B.cx.o, L1 = c1[0].toUpperCase(), L2 = c2[0].toUpperCase() === L1 ? c2.slice(0, 2).toUpperCase() : c2[0].toUpperCase();
  const p11 = prQ(a * (a - 1), t * (t - 1)), p22 = prQ(b * (b - 1), t * (t - 1)), p12 = prQ(a * b, t * (t - 1));
  const same = prAdd(p11, p22), diff = prAdd(p12, p12), atl = prOneMinus(p22);
  const lab = (n, d) => `${fr(n, d)}`;
  const s1 = [{ t: L1, p: lab(a, t), c: PRCOL[c1] }, { t: L2, p: lab(b, t), c: PRCOL[c2] }];
  const s2a = [[{ t: L1, p: '?', c: PRCOL[c1] }, { t: L2, p: '?', c: PRCOL[c2] }], [{ t: L1, p: '?', c: PRCOL[c1] }, { t: L2, p: '?', c: PRCOL[c2] }]];
  const s2b = [[{ t: L1, p: lab(a - 1, t - 1), c: PRCOL[c1] }, { t: L2, p: lab(b, t - 1), c: PRCOL[c2] }], [{ t: L1, p: lab(a, t - 1), c: PRCOL[c1] }, { t: L2, p: lab(b - 1, t - 1), c: PRCOL[c2] }]];
  const head = ['First', 'Second', 'Outcome'], outs = [`(${L1}, ${L1})`, `(${L1}, ${L2})`, `(${L2}, ${L1})`, `(${L2}, ${L2})`];
  const legend = `${L1} = ${c1}, ${L2} = ${c2}`;
  const tt = {
    B, c1, same: prF(same), diff: prF(diff), atl: prF(atl),
    work: [`(a) Second draw: after ${L1}: ${lab(a - 1, t - 1)} and ${lab(b, t - 1)}; after ${L2}: ${lab(a, t - 1)} and ${lab(b - 1, t - 1)}`,
      `(b) P(same colour) = ${fr(a, t)} × ${fr(a - 1, t - 1)} + ${fr(b, t)} × ${fr(b - 1, t - 1)} = ${fr(a * (a - 1), t * (t - 1))} + ${fr(b * (b - 1), t * (t - 1))} = ${prF(same)}`,
      `(c) P(at least one ${c1}) = 1 − P(${L2}, ${L2}) = 1 − ${fr(b * (b - 1), t * (t - 1))} = ${prF(atl)}`],
    work2: [`(a) Second draw: after ${L1}: ${lab(a - 1, t - 1)} and ${lab(b, t - 1)}; after ${L2}: ${lab(a, t - 1)} and ${lab(b - 1, t - 1)}`,
      `(b) P(different colours) = ${fr(a, t)} × ${fr(b, t - 1)} + ${fr(b, t)} × ${fr(a, t - 1)} = ${fr(2 * a * b, t * (t - 1))} = ${prF(diff)}`,
      `(c) P(at least one ${c1}) = 1 − P(${L2}, ${L2}) = 1 − ${fr(b * (b - 1), t * (t - 1))} = ${prF(atl)}`]
  };
  const v = vq('k92', { t: tt });
  return { q: v.q + ` (${legend})`, ans: v.ans, work: v.work, fig: prTreeFig({ s1, s2: s2a, outs, head }, 'Incomplete tree diagram'), figAns: prTreeFig({ s1, s2: s2b, outs, head }, 'Complete tree diagram') };
};

/* ---------- 9.3 ---------- */
function prSEx(r, k) {
  // konteks: dadu atau kad nombor
  const dice = k == null ? r.f() < .35 : k % 3 === 0;
  const lo = 1, hi = dice ? 6 : r.p([10, 12, 15, 16, 18, 20]);
  const x = dice ? 'A fair dice is rolled.' : `A card is chosen randomly from ${hi} cards numbered ${lo} to ${hi}.`;
  return { dice, lo, hi, x };
}
PR.jenisSE = (r, k) => {
  const c = prSEx(r, k), ex = k == null ? r.f() < .5 : k % 2 === 0, d = prPair2(r, c.lo, c.hi, ex, c.dice ? 1 : 2);
  const As = prSet(d.A.A), Is = d.I.length ? prSet(d.I) : '∅';
  const ans = ex ? 'Mutually exclusive, because A ∩ B = ∅' : `Not mutually exclusive, because A ∩ B = ${Is}`;
  return GEN_LQ('jenisSE', { x: c.x, a: d.A.nm, b: d.B.nm, ex, Is, ans, work: [`A = ${As}`, `B = ${prSet(d.B.A)}`, `A ∩ B = ${Is}`] });
};
const PRATAU = [
  r => { const c = prSEx(r, 1), d = prPair2(r, c.lo, c.hi, true, 2), n = c.hi; return { x: c.x, ev: `getting ${d.A.nm} or ${d.B.nm}`, pa: prQ(d.A.A.length, n), pb: prQ(d.B.A.length, n), w0: [`A = ${prSet(d.A.A)}, B = ${prSet(d.B.A)}, A ∩ B = ∅`, `P(A) = ${prEq(d.A.A.length, n)}, P(B) = ${prEq(d.B.A.length, n)}`] }; },
  r => { let a, b; do { a = prQ(r.i(1, 5), r.p([6, 8, 9, 10, 12])); b = prQ(r.i(1, 5), r.p([3, 4, 6, 12])); } while (a[0] * b[1] + b[0] * a[1] >= a[1] * b[1] || a[1] === 1 || b[1] === 1); return { x: `A and B are two mutually exclusive events with P(A) = ${prF(a)} and P(B) = ${prF(b)}.`, ev: 'A or B occurring', pa: a, pb: b, w0: [] }; },
  r => { const B = prBag(r, false, 15), [c1, c2] = B.cs; return { x: `A ${B.cx.bk} contains ${B.desc}. One ${B.cx.o} is taken randomly.`, ev: `getting a ${c1} or ${c2} ${B.cx.o}`, pa: prQ(B.n[0], B.t), pb: prQ(B.n[1], B.t), w0: [`P(${c1}) = ${prEq(B.n[0], B.t)}, P(${c2}) = ${prEq(B.n[1], B.t)}`], fig: prBagFig(B.parts) }; },
  r => { let w, s; do { w = r.i(6, 12) * 5; s = r.i(3, 8) * 5; } while (w + s >= 95); return { x: `In a football match, the probability that the school team wins is ${prHs(w)} and the probability of a draw is ${prHs(s)}.`, ev: 'the school team winning or drawing', pa: prH(w), pb: prH(s), dec: true, w0: ['Winning and drawing cannot occur at the same time: mutually exclusive.'] }; }
];
PR.atauSE = (r, k) => {
  const e = prAt(r, PRATAU, k)(r), fm = e.dec ? prDec : prF, p = prAdd(e.pa, e.pb), ans = fm(p), wrong = fm(prMul(e.pa, e.pb));
  return GEN_LQ('atauSE', { x: e.x, ev: e.ev, ans, wrong, work: e.w0.concat([`P(A ∪ B) = P(A) + P(B) = ${fm(e.pa)} + ${fm(e.pb)}`, `= ${ans}`]) }, e.fig ? { fig: e.fig } : {});
};
PR.irisan = (r, k) => {
  const c = prSEx(r, k == null ? null : k + 1), d = prPair2(r, c.lo, c.hi, false, 2), n = c.hi - c.lo + 1;
  const Is = prSet(d.I), Us = prSet(d.U);
  return GEN_LQ('irisan', { x: c.x, a: d.A.nm, b: d.B.nm, nI: d.I.length, nU: d.U.length, pI: prFr(d.I.length, n), pU: prFr(d.U.length, n), ans: `A ∩ B = ${Is}, A ∪ B = ${Us}`, work: [`A = ${prSet(d.A.A)}`, `B = ${prSet(d.B.A)}`, `A ∩ B = ${Is} (common elements), A ∪ B = ${Us} (all the elements of A or B)`, `n(A ∩ B) = ${d.I.length}, n(A ∪ B) = ${d.U.length}, n(S) = ${n}`, `P(A ∩ B) = ${prEq(d.I.length, n)}, P(A ∪ B) = ${prEq(d.U.length, n)}`] });
};
PR.atauTSE = (r, k) => {
  const c = prSEx(r, 1), d = prPair2(r, c.lo, c.hi, false, 2), n = c.hi;
  const nA = d.A.A.length, nB = d.B.A.length, nI = d.I.length, nU = d.U.length;
  if (nA + nB - nI !== nU) throw new Error('kesatuan');
  const ans = prFr(nU, n), wrong = prFr(nA + nB, n);
  return GEN_LQ('atauTSE', { x: c.x, a: d.A.nm, b: d.B.nm, ans, wrong, work: [`A = ${prSet(d.A.A)}, B = ${prSet(d.B.A)}, A ∩ B = ${prSet(d.I)}`, `P(A ∪ B) = ${fr(nA, n)} + ${fr(nB, n)} − ${fr(nI, n)}`, `= ${prEq(nU, n)}`] });
};
const PRVENN = [['interested in football', 'interested in badminton', 'Football', 'Badminton'], ['with a bicycle', 'with a smartphone', 'Bicycle', 'Phone'], ['in the Science Club', 'in the Art Club', 'Science', 'Art'], ['fond of reading novels', 'fond of reading comics', 'Novel', 'Comic']];
PR.venn = (r, k) => {
  const V = prAt(r, PRVENN, k == null ? null : k * 3 + 1);
  const a = r.i(3, 12), i = r.i(1, 8), b = r.i(3, 12), o = r.i(2, 10), t = a + i + b + o;
  const kind = k == null ? r.i(0, 2) : k % 3;
  const E = [[`${V[0]} or ${V[1]}`, a + i + b, `n(A ∪ B) = ${a} + ${i} + ${b} = ${a + i + b}`], [`${V[0]} and ${V[1]}`, i, `n(A ∩ B) = ${i}`], [`${V[0]} but not ${V[1]}`, a, `n(A only) = ${a}`]][kind];
  const x = `The Venn diagram below shows the number of pupils in a class. A = {pupils ${V[0]}} and B = {pupils ${V[1]}}.`;
  return GEN_LQ('venn', { x, ev: E[0], ans: prFr(E[1], t), work: [`n(S) = ${a} + ${i} + ${b} + ${o} = ${t}`, E[2], `P = ${prEq(E[1], t)}`] },
    { fig: prVennFig({ a, i, b, o }, 'A', 'B', 'Venn diagram of the number of pupils'), figAns: prVennFig({ a, i, b, o }, 'A', 'B', 'Venn diagram of the number of pupils', ['U', 'I', ''][kind] || '') });
};
PR.cariI = (r, k) => {
  const ex = k == null ? r.f() < .3 : k % 2 === 1;
  let a, b, i; do { a = r.i(2, 7) * 10 + r.p([0, 0, 5]); b = r.i(2, 6) * 10 + r.p([0, 5]); i = ex ? 0 : r.i(1, Math.min(a, b) / 5 - 1) * 5; } while (a + b - i >= 100 || i >= Math.min(a, b));
  const u = a + b - i, pi = prHs(i);
  return GEN_LQ('cariI', { pa: prHs(a), pb: prHs(b), pu: prHs(u), ans: ex ? '0; A and B are mutually exclusive' : `${pi}; A and B are not mutually exclusive`, work: ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', `${prHs(u)} = ${prHs(a)} + ${prHs(b)} − P(A ∩ B)`, `P(A ∩ B) = ${prHs(a + b)} − ${prHs(u)} = ${pi}`] });
};
PR.k93 = r => {
  let c, tries = 0;
  do {
    const hi = r.p([12, 15, 18, 20]), d = prPair2(r, 1, hi, false, 2);
    const E = prNumEvs(r, 1, hi).filter(e => e.A.length >= 2 && e.A.length < hi && !e.A.some(x => d.A.A.includes(x)) && e.nm !== d.A.nm && e.nm !== d.B.nm);
    tries++;
    if (!E.length) continue;
    const C = r.p(E), nA = d.A.A.length, nB = d.B.A.length, nI = d.I.length, nC = C.A.length;
    c = { lo: 1, hi, a: d.A.nm, b: d.B.nm, c: C.nm, Is: prSet(d.I), pU: prFr(d.U.length, hi), pAC: prFr(nA + nC, hi),
      work: [`A = ${prSet(d.A.A)}, B = ${prSet(d.B.A)}, C = ${prSet(C.A)}`, `(a) A ∩ B = ${prSet(d.I)}`, `(b) P(A ∪ B) = ${fr(nA, hi)} + ${fr(nB, hi)} − ${fr(nI, hi)} = ${prEq(d.U.length, hi)}`, `(c) A ∩ C = ∅, so P(A ∪ C) = ${fr(nA, hi)} + ${fr(nC, hi)} = ${prEq(nA + nC, hi)}`] };
  } while (!c && tries < 60);
  if (!c) c = { lo: 1, hi: 20, a: 'an even number', b: 'a multiple of 3', c: 'an odd multiple of 5', Is: '{6, 12, 18}', pU: fr(13, 20), pAC: fr(3, 5), work: ['A = {2, 4, 6, 8, 10, 12, 14, 16, 18, 20}, B = {3, 6, 9, 12, 15, 18}, C = {5, 15}', '(a) A ∩ B = {6, 12, 18}', `(b) P(A ∪ B) = ${fr(10, 20)} + ${fr(6, 20)} − ${fr(3, 20)} = ${fr(13, 20)}`, `(c) A ∩ C = ∅, so P(A ∪ C) = ${fr(10, 20)} + ${fr(2, 20)} = ${fr(12, 20)} = ${fr(3, 5)}`] };
  const t = r.p([30, 32, 35, 36, 40]), A = r.i(10, 18), B = r.i(8, 15), I = r.i(2, Math.min(A, B) - 3), o = t - (A + B - I);
  const v = { t, A, B, I, pU: prFr(A + B - I, t), pO: prFr(o, t), work: [`(a) Science only = ${A} − ${I} = ${A - I}, Mathematics only = ${B} − ${I} = ${B - I}, both = ${I}, no club = ${t} − ${A + B - I} = ${o}`, `(b) n(Science or Mathematics) = ${A} + ${B} − ${I} = ${A + B - I}, P = ${prEq(A + B - I, t)}`, `(c) P(no club) = ${prEq(o, t)}`] };
  const q = vq('k93', { c, v });
  const isV = /Kelab Sains/.test(q.q);
  return isV ? { q: q.q, ans: q.ans, work: q.work, figAns: prVennFig({ a: A - I, i: I, b: B - I, o }, 'Science', 'Mathematics', 'Venn diagram of the members of the Science Club and Mathematics Club') } : { q: q.q, ans: q.ans, work: q.work };
};

/* ---------- 9.4 ---------- */
// konteks dua peristiwa tak bersandar: p, q dalam perseratus
const PRDUA = [
  (p, q, r) => { const [A, B] = prNama2(r); return { x: `The probability that ${A} hits the target is ${prHs(p)} and the probability that ${B} hits the target is ${prHs(q)}. They each shoot once.`, both: 'both of them hitting the target', none: 'both of them missing the target', one: 'exactly one of them hitting the target', atl: 'at least one of them hitting the target', onlyA: `only ${A} hitting the target`, a: A, b: B, ya: 'K', no: 'K′', lab: 'K = hit, K′ = miss', h: [A, B] }; },
  (p, q) => ({ x: `The probability of rain on Saturday is ${prHs(p)} and the probability of rain on Sunday is ${prHs(q)}. The weather on the two days is independent.`, both: 'rain on both days', none: 'no rain on either day', one: 'rain on exactly one day', atl: 'rain on at least one day', onlyA: 'rain on Saturday only', ya: 'H', no: 'H′', lab: 'H = rain, H′ = no rain', h: ['Saturday', 'Sunday'] }),
  (p, q) => ({ x: `A shop has two photocopy machines, P and Q, which function independently. The probability that machine P functions is ${prHs(p)} and the probability that machine Q functions is ${prHs(q)}.`, both: 'both machines functioning', none: 'both machines not functioning', one: 'exactly one machine functioning', atl: 'at least one machine functioning', onlyA: 'only machine P functioning', ya: 'F', no: 'F′', lab: 'F = functions, F′ = does not function', h: ['Machine P', 'Machine Q'] }),
  (p, q, r) => { const [A, B] = prNama2(r); return { x: `The probability that ${A} passes the Mathematics test is ${prHs(p)} and the probability that ${B} passes the same test is ${prHs(q)}.`, both: 'both of them passing', none: 'both of them failing', one: 'exactly one of them passing', atl: 'at least one of them passing', onlyA: `only ${A} passing`, a: A, b: B, ya: 'L', no: 'L′', lab: 'L = pass, L′ = fail', h: [A, B] }; },
  (p, q) => ({ x: `The probability that the first bus arrives on time is ${prHs(p)} and the probability that the second bus arrives on time is ${prHs(q)}. The arrivals of the two buses are independent.`, both: 'both buses arriving on time', none: 'both buses not arriving on time', one: 'exactly one bus arriving on time', atl: 'at least one bus arriving on time', onlyA: 'only the first bus arriving on time', ya: 'T', no: 'T′', lab: 'T = on time, T′ = late', h: ['Bus 1', 'Bus 2'] })
];
function prDuaData(r, k) {
  let p, q; do { p = r.i(2, 9) * 10 + (r.f() < .25 ? 5 : 0); q = r.i(2, 9) * 10; } while (p === q || p > 95);
  const C = prAt(r, PRDUA, k)(p, q, r), P = prH(p), Q = prH(q), Pn = prOneMinus(P), Qn = prOneMinus(Q);
  const both = prMul(P, Q), none = prMul(Pn, Qn), oa = prMul(P, Qn), ob = prMul(Pn, Q), one = prAdd(oa, ob), atl = prOneMinus(none);
  return { C, p, q, P, Q, Pn, Qn, both, none, oa, ob, one, atl, d: prDec };
}
PR.keduaDua = (r, k) => {
  const D = prDuaData(r, k), nb = k == null ? r.f() < .5 : k % 2 === 0, d = prDec;
  const ev = nb ? D.C.both : D.C.none, ans = d(nb ? D.both : D.none);
  return GEN_LQ('keduaDua', { x: D.C.x, ev, ans, work: nb ? [`P = ${d(D.P)} × ${d(D.Q)}`, `= ${ans}`] : [`Complementary probabilities: 1 − ${d(D.P)} = ${d(D.Pn)}, 1 − ${d(D.Q)} = ${d(D.Qn)}`, `P = ${d(D.Pn)} × ${d(D.Qn)}`, `= ${ans}`] });
};
PR.skl = (r, k) => {
  const D = prDuaData(r, k), d = prDec, ans = d(D.atl), wrong = d(prOneMinus(D.both));
  return GEN_LQ('skl', { x: D.C.x, ev: D.C.atl, ans, wrong, work: [`P(${D.C.none}) = ${d(D.Pn)} × ${d(D.Qn)} = ${d(D.none)}`, `P(${D.C.atl}) = 1 − ${d(D.none)}`, `= ${ans}`] });
};
const PRDD = [
  r => { let s1, s2; do { s1 = r.i(2, 12); s2 = r.i(2, 12); } while (s1 === s2); return { ev: `a sum of ${s1} or a sum of ${s2}`, A: (a, b) => a + b === s1, B: (a, b) => a + b === s2, la: `a sum of ${s1}`, lb: `a sum of ${s2}` }; },
  r => { const s = r.p([3, 5, 7, 9, 11]); return { ev: `both numbers the same or a sum of ${s}`, A: (a, b) => a === b, B: (a, b) => a + b === s, la: 'the same numbers', lb: `a sum of ${s}` }; },
  () => ({ ev: 'at least one number 6 or both numbers the same', A: (a, b) => a === 6 || b === 6, B: (a, b) => a === b, la: 'at least one 6', lb: 'the same numbers' }),
  r => { const s = r.i(8, 10); return { ev: `a sum greater than ${s} or both numbers odd`, A: (a, b) => a + b > s, B: (a, b) => a % 2 === 1 && b % 2 === 1, la: `sum > ${s}`, lb: 'both odd' }; },
  r => { const t = r.p([1, 2, 3, 4, 5, 6]); return { ev: `the number ${t} on the first dice or the number ${t} on the second dice`, A: a => a === t, B: (a, b) => b === t, la: `first dice ${t}`, lb: `second dice ${t}` }; }
];
PR.dadu2 = (r, k) => {
  const e = prAt(r, PRDD, k)(r), nA = PRDICE.filter(([a, b]) => e.A(a, b)).length, nB = PRDICE.filter(([a, b]) => e.B(a, b)).length;
  const nI = PRDICE.filter(([a, b]) => e.A(a, b) && e.B(a, b)).length, nU = PRDICE.filter(([a, b]) => e.A(a, b) || e.B(a, b)).length;
  if (nA + nB - nI !== nU) throw new Error('dadu2');
  const ans = prFr(nU, 36);
  const work = [`n(S) = 36; n(${e.la}) = ${nA}, n(${e.lb}) = ${nB}`, nI ? `Not mutually exclusive: n(both) = ${nI}` : 'Mutually exclusive: no common outcomes', nI ? `P = ${fr(nA, 36)} + ${fr(nB, 36)} − ${fr(nI, 36)} = ${prEq(nU, 36)}` : `P = ${fr(nA, 36)} + ${fr(nB, 36)} = ${prEq(nU, 36)}`];
  return GEN_LQ('dadu2', { ev: e.ev, ans, work });
};
function prDuaTree(D, full, hiIdx) {
  const d = prDec, C = D.C;
  const s1 = [{ t: C.ya, p: d(D.P), c: 'tr' }, { t: C.no, p: d(D.Pn), c: 'pk' }];
  const s2 = [0, 1].map(() => [{ t: C.ya, p: full ? d(D.Q) : '?', c: 'tr' }, { t: C.no, p: full ? d(D.Qn) : '?', c: 'pk' }]);
  return prTreeFig({ s1, s2, outs: [`(${C.ya}, ${C.ya})`, `(${C.ya}, ${C.no})`, `(${C.no}, ${C.ya})`, `(${C.no}, ${C.no})`], hi: hiIdx, head: [C.h[0], C.h[1], 'Outcome'] }, `Tree diagram: ${C.lab}`);
}
PR.tepatSatu = (r, k) => {
  const D = prDuaData(r, k), d = prDec, ans = d(D.one), wrong = d(D.oa);
  return GEN_LQ('tepatSatu', { x: `${D.C.x} (${D.C.lab})`, ev: D.C.one, ans, wrong, work: [`Exactly one: (${D.C.ya}, ${D.C.no}) or (${D.C.no}, ${D.C.ya})`, `P = ${d(D.P)} × ${d(D.Qn)} + ${d(D.Pn)} × ${d(D.Q)}`, `= ${d(D.oa)} + ${d(D.ob)} = ${ans}`] },
    { fig: prDuaTree(D, false), figAns: prDuaTree(D, true, [1, 2]) });
};
PR.samaWarna = (r, k) => {
  const B = prBag(r, true, 12), [a, b] = B.n, t = B.t, [c1, c2] = B.cs, diff = k == null ? r.f() < .4 : k % 3 === 2;
  const pS = prQ(a * (a - 1) + b * (b - 1), t * (t - 1)), pD = prQ(2 * a * b, t * (t - 1));
  const ans = prF(diff ? pD : pS), wrong = prF(diff ? prQ(a * b, t * (t - 1)) : prQ(a * (a - 1), t * (t - 1)));
  const ev = diff ? `both ${B.cx.o}s being different colours` : `both ${B.cx.o}s being the same colour`;
  const work = diff ? [`Different colours: (${c1}, ${c2}) or (${c2}, ${c1})`, `P = ${fr(a, t)} × ${fr(b, t - 1)} + ${fr(b, t)} × ${fr(a, t - 1)}`, `= ${fr(a * b, t * (t - 1))} + ${fr(a * b, t * (t - 1))} = ${prEq(2 * a * b, t * (t - 1))}`]
    : [`Same colour: (${c1}, ${c1}) or (${c2}, ${c2})`, `P = ${fr(a, t)} × ${fr(a - 1, t - 1)} + ${fr(b, t)} × ${fr(b - 1, t - 1)}`, `= ${fr(a * (a - 1), t * (t - 1))} + ${fr(b * (b - 1), t * (t - 1))} = ${prEq(a * (a - 1) + b * (b - 1), t * (t - 1))}`];
  return GEN_LQ('samaWarna', { B, ev, ans, wrong: wrong === ans ? prF(prQ(b * (b - 1), t * (t - 1))) : wrong, work }, { fig: prBagFig(B.parts) });
};
PR.pemain = (r, k) => {
  const kind = k == null ? r.i(0, 2) : k % 3;
  if (kind === 2) {
    const [A, B] = prNama2(r), [nm, n] = r.p(PRDEV);
    const p = prMul(prQ(n, 6), prQ(6 - n, 6));
    return GEN_LQ('pemain', { x: `${A} and ${B} each roll a fair dice.`, ev: `${A} getting ${nm} but ${B} not getting ${nm}`, ans: prF(p), work: [`P(${A} gets ${nm}) = ${prEq(n, 6)}`, `P(${B} does not get ${nm}) = 1 − ${prFr(n, 6)} = ${prFr(6 - n, 6)}`, `P = ${prFr(n, 6)} × ${prFr(6 - n, 6)} = ${prF(p)}`] });
  }
  const D = prDuaData(r, kind === 0 ? 0 : 3), d = prDec;
  return GEN_LQ('pemain', { x: D.C.x, ev: D.C.onlyA, ans: d(D.oa), work: [`${prCap(D.C.onlyA)}: (${D.C.ya}, ${D.C.no})`, `P = ${d(D.P)} × (1 − ${d(D.Q)}) = ${d(D.P)} × ${d(D.Qn)}`, `= ${d(D.oa)}`] });
};
PR.k94 = r => {
  const d = prDec;
  let p, q1, q2; do { p = r.i(2, 7) * 10; q1 = r.i(4, 8) * 10; q2 = r.i(1, 3) * 10; } while (q1 <= q2);
  const P = prH(p), Pn = prOneMinus(P), Q1 = prH(q1), Q2 = prH(q2), late = prAdd(prMul(P, Q1), prMul(Pn, Q2)), A = r.p(PRNAMA);
  const w = { A, p: d(P), q1: d(Q1), q2: d(Q2), late: d(late), ok: d(prOneMinus(late)), work: [`(a) Branches: H ${d(P)}, H′ ${d(Pn)}; after H: L ${d(Q1)}, L′ ${d(prOneMinus(Q1))}; after H′: L ${d(Q2)}, L′ ${d(prOneMinus(Q2))}`, `(b) P(late) = ${d(P)} × ${d(Q1)} + ${d(Pn)} × ${d(Q2)} = ${d(prMul(P, Q1))} + ${d(prMul(Pn, Q2))} = ${d(late)}`, `(c) P(not late) = 1 − ${d(late)} = ${d(prOneMinus(late))}`] };
  const D = prDuaData(r, r.i(0, 4));
  const dd = { x: D.C.x, both: D.C.both, one: D.C.one, atl: D.C.atl, pBoth: d(D.both), pOne: d(D.one), pAtl: d(D.atl), work: [`(a) ${d(D.P)} × ${d(D.Q)} = ${d(D.both)}`, `(b) ${d(D.P)} × ${d(D.Qn)} + ${d(D.Pn)} × ${d(D.Q)} = ${d(D.oa)} + ${d(D.ob)} = ${d(D.one)}`, `(c) 1 − ${d(D.Pn)} × ${d(D.Qn)} = 1 − ${d(D.none)} = ${d(D.atl)}`] };
  const B = prBag(r, true, 12), [a, b] = B.n, t = B.t, [c1, c2] = B.cs;
  const p11 = prQ(a * (a - 1), t * (t - 1)), same = prQ(a * (a - 1) + b * (b - 1), t * (t - 1)), atl = prOneMinus(prQ(b * (b - 1), t * (t - 1)));
  const bb = { B, c1, p11: prF(p11), same: prF(same), atl: prF(atl), work: [`(a) ${fr(a, t)} × ${fr(a - 1, t - 1)} = ${prEq(a * (a - 1), t * (t - 1))}`, `(b) ${fr(a * (a - 1), t * (t - 1))} + ${fr(b, t)} × ${fr(b - 1, t - 1)} = ${fr(a * (a - 1), t * (t - 1))} + ${fr(b * (b - 1), t * (t - 1))} = ${prF(same)}`, `(c) 1 − P(both ${c2}) = 1 − ${fr(b * (b - 1), t * (t - 1))} = ${prF(atl)}`] };
  const v = vq('k94', { w, d: dd, b: bb });
  if (/lewat ke sekolah/.test(v.q)) {
    const s1 = [{ t: 'H', p: d(P), c: 'tr' }, { t: 'H′', p: d(Pn), c: 'pk' }];
    const mk = full => [[{ t: 'L', p: full ? d(Q1) : '?', c: 'am' }, { t: 'L′', p: full ? d(prOneMinus(Q1)) : '?', c: 'gr' }], [{ t: 'L', p: full ? d(Q2) : '?', c: 'am' }, { t: 'L′', p: full ? d(prOneMinus(Q2)) : '?', c: 'gr' }]];
    const head = ['Weather', A, 'Outcome'], outs = ['(H, L)', '(H, L′)', '(H′, L)', '(H′, L′)'];
    return { q: v.q + ' (H = rain, L = late)', ans: v.ans, work: v.work, fig: prTreeFig({ s1, s2: mk(false), outs, head }, 'Tree diagram of rain'), figAns: prTreeFig({ s1, s2: mk(true), outs, head, hi: [0, 2] }, 'Tree diagram of rain and lateness, complete') };
  }
  if (/sama warna/.test(v.q)) return { q: v.q, ans: v.ans, work: v.work, fig: prBagFig(B.parts) };
  return { q: v.q, ans: v.ans, work: v.work, figAns: prDuaTree(D, true, []) };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '9.1': {
    m: [() => PR.ruang(prRG), () => PR.nS(prRG), () => PR.senarai(prRG)],
    s: [() => PR.pokok(prRG), () => PR.jadual(prRG)],
    k: [() => PR.k91(prRG)]
  },
  '9.2': {
    m: [() => PR.jenis(prRG), () => PR.darab(prRG), () => PR.dengan(prRG)],
    s: [() => PR.tanpa(prRG), () => PR.tiga(prRG), () => PR.semak(prRG)],
    k: [() => PR.k92(prRG)]
  },
  '9.3': {
    m: [() => PR.jenisSE(prRG), () => PR.atauSE(prRG), () => PR.irisan(prRG)],
    s: [() => PR.atauTSE(prRG), () => PR.venn(prRG), () => PR.cariI(prRG)],
    k: [() => PR.k93(prRG)]
  },
  '9.4': {
    m: [() => PR.keduaDua(prRG), () => PR.skl(prRG), () => PR.dadu2(prRG)],
    s: [() => PR.tepatSatu(prRG), () => PR.samaWarna(prRG), () => PR.pemain(prRG)],
    k: [() => PR.k94(prRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
// 9.1
WG.ruang = i => PR.ruang(prRW, i);
WG.nS = i => PR.nS(prRW, i + 1);
WG.senarai = i => PR.senarai(prRW, i);
WG.pokok = i => PR.pokok(prRW, i);
WG.jadual = i => PR.jadual(prRW, i);
WG.k91 = () => PR.k91(prRW);
// 9.2
WG.jenis = i => PR.jenis(prRW, i * 5 + wri(0, 1));
WG.darab = i => PR.darab(prRW, i);
WG.dengan = i => PR.dengan(prRW, i);
WG.tanpa = i => PR.tanpa(prRW, i);
WG.tiga = i => PR.tiga(prRW, i * 2);
WG.semak = i => PR.semak(prRW, i);
WG.k92 = () => PR.k92(prRW);
// 9.3
WG.jenisSE = i => PR.jenisSE(prRW, i);
WG.atauSE = i => PR.atauSE(prRW, i);
WG.irisan = i => PR.irisan(prRW, i);
WG.atauTSE = i => PR.atauTSE(prRW, i);
WG.venn = i => PR.venn(prRW, i);
WG.cariI = i => PR.cariI(prRW, i);
WG.k93 = () => PR.k93(prRW);
// 9.4
WG.keduaDua = i => PR.keduaDua(prRW, i);
WG.skl = i => PR.skl(prRW, i);
WG.dadu2 = i => PR.dadu2(prRW, i);
WG.tepatSatu = i => PR.tepatSatu(prRW, i);
WG.samaWarna = i => PR.samaWarna(prRW, i);
WG.pemain = i => PR.pemain(prRW, i);
WG.k94 = () => PR.k94(prRW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '9.1': [['m', 'ruang', 7], ['m', 'nS', 5], ['m', 'senarai', 6], ['s', 'pokok', 5], ['s', 'jadual', 4], ['k', 'k91', 3]],
  '9.2': [['m', 'jenis', 5], ['m', 'darab', 7], ['m', 'dengan', 6], ['s', 'tanpa', 4], ['s', 'tiga', 3], ['s', 'semak', 2], ['k', 'k92', 3]],
  '9.3': [['m', 'jenisSE', 6], ['m', 'atauSE', 6], ['m', 'irisan', 6], ['s', 'atauTSE', 4], ['s', 'venn', 3], ['s', 'cariI', 2], ['k', 'k93', 3]],
  '9.4': [['m', 'keduaDua', 6], ['m', 'skl', 6], ['m', 'dadu2', 6], ['s', 'tepatSatu', 4], ['s', 'samaWarna', 3], ['s', 'pemain', 2], ['k', 'k94', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// pilihan pecahan: ans = [n, d]; cands = senarai [n, d]
function prOptsQ(ans, cands, fm = prF) {
  const A = fm(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (!c || c[1] <= 0 || c[0] < 0 || c[0] > c[1]) continue; const s = fm(prQ(c[0], c[1])); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 80; k++) { const v = ans[0] + (k % 2 ? 1 : -1) * Math.ceil(k / 2), dn = ans[1] * (k > 12 ? 2 : 1); if (v < 1 || v > dn) continue; const s = fm(prQ(v, dn)); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
function prOptsT(ans, cands) {
  const w = shuffle(cands.filter(c => c !== ans)).filter((c, i, a) => a.indexOf(c) === i).slice(0, 3), opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const prMcq = (q, fig, o) => ({ type: 'mcq', q, fig: fig || '', opts: o.opts, c: o.c });
const CQGEN = {
  gabung: [
    () => { const e = pick(PRNS)(prRG), n = e.parts.reduce((a, b) => a * b, 1), s = prSum(e.parts); return prMcq(`${e.desc} What is n(S)?`, '', prOptsT(String(n), [String(s), String(n * 2), String(n + 2), String(Math.max(...e.parts)), String(n - 1)])); },
    () => { const E = prDiceEvs(prRG).filter(([, f]) => { const c = PRDICE.filter(([a, b]) => f(a, b)).length; return c >= 1 && c <= 12; }), [nm, f] = pick(E), k = PRDICE.filter(([a, b]) => f(a, b)).length; return prMcq(`Two fair dice are rolled. What is the probability of getting ${nm}?`, '', prOptsQ(prQ(k, 36), [[k, 6], [k, 12], [k + 1, 36], [k - 1, 36], [36 - k, 36], [k, 36 - k]])); },
    () => { const e = pick(PRPOK)(prRG), S = prProd(e.A, e.B), k = S.filter(p => e.f(...p)).length, o = { s1: e.A.map((t, i) => ({ t, c: e.cA[i] })), s2: e.A.map(() => e.B.map((t, j) => ({ t, c: e.cB[j] }))), outs: S.map(p => prPair(...p)), head: [e.head[0], e.head[1], 'Outcome'] }; return prMcq(`${e.desc} What is the probability of ${e.ev}?`, prTreeFig(o), prOptsQ(prQ(k, S.length), [[k, S.length + 1], [k + 1, S.length], [S.length - k, S.length], [1, S.length], [k, e.A.length + e.B.length]])); }
  ],
  bersandar: [
    () => { const dep = shuffle(PRJENIS.filter(x => x[1])), ind = shuffle(PRJENIS.filter(x => !x[1])); const want = Math.random() < .5; const ans = (want ? dep : ind)[0][0], c = (want ? ind : dep).slice(0, 3).map(x => x[0]); return prMcq(`Which situation shows <b>${want ? 'dependent' : 'independent'}</b> events?`, '', prOptsT(ans, c)); },
    () => { const e = pick(PRDARAB)(prRG), fm = e.dec ? prDec : prF, p = prMul(e.pa, e.pb); return prMcq(`${e.x} What is the probability of ${e.ev}?`, '', prOptsQ(p, [prAdd(e.pa, e.pb), e.pa, e.pb, prMul(e.pa, prOneMinus(e.pb)), prOneMinus(p)].filter(q => q[0] <= q[1]), fm)); },
    () => { const B = prBag(prRG), D = prDrawEv(prRG, B, ri(0, 2)), p = prMul(prQ(...D.g[0]), prQ(...D.g[1])); return prMcq(`A ${B.cx.bk} contains ${B.desc}. Two ${B.cx.o}s are taken one by one without replacement. What is the probability of ${D.ev}?`, prBagFig(B.parts), prOptsQ(p, [prMul(prQ(...D.f[0]), prQ(...D.f[1])), prQ(D.g[0][0] * D.g[1][0], D.g[0][1] * D.g[0][1]), prQ(...D.g[1]), prQ(...D.g[0])])); }
  ],
  eksklusif: [
    () => { const want = Math.random() < .5; const P = []; for (let t = 0; t < 40 && P.length < 4; t++) { const d = prPair2(prRG, 1, 6, P.length === 0 ? want : !want, 1), s = `${d.A.nm} and ${d.B.nm}`; if (!P.includes(s)) P.push(s); } return prMcq(`A dice is rolled. Which pair of events is <b>${want ? '' : 'not '}mutually exclusive</b>?`, '', prOptsT(P[0], P.slice(1))); },
    () => { const e = pick(PRATAU)(prRG), fm = e.dec ? prDec : prF, p = prAdd(e.pa, e.pb); return prMcq(`${e.x} What is the probability of ${e.ev}?`, e.fig || '', prOptsQ(p, [prMul(e.pa, e.pb), e.pa, e.pb, prOneMinus(p), prSub(e.pa, prMul(e.pa, e.pb))].filter(q => q[0] >= 0 && q[0] <= q[1]), fm)); },
    () => { const a = ri(3, 10), i = ri(1, 6), b = ri(3, 10), o = ri(2, 8), t = a + i + b + o; return prMcq('Based on the Venn diagram of the number of pupils, a pupil is chosen randomly. What is P(A ∪ B)?', prVennFig({ a, i, b, o }), prOptsQ(prQ(a + i + b, t), [[a + 2 * i + b, t], [a + b, t], [i, t], [o, t], [a + i + b, t - o]])); }
  ],
  aplikasi: [
    () => { const D = prDuaData(prRG); return prMcq(`${D.C.x} What is the probability of ${D.C.atl}?`, '', prOptsQ(D.atl, [prOneMinus(D.both), D.both, D.none, D.one, prAdd(D.P, D.Q)].filter(q => q[0] <= q[1]), prDec)); },
    () => { const D = prDuaData(prRG); return prMcq(`${D.C.x} What is the probability of ${D.C.one}?`, '', prOptsQ(D.one, [D.oa, D.ob, D.both, D.none, D.atl], prDec)); },
    () => { const B = prBag(prRG, true, 12), [a, b] = B.n, t = B.t, p = prQ(a * (a - 1) + b * (b - 1), t * (t - 1)); return prMcq(`A ${B.cx.bk} contains ${B.desc}. Two ${B.cx.o}s are taken without replacement. What is the probability that both are the same colour?`, prBagFig(B.parts), prOptsQ(p, [[a * a + b * b, t * t], [a * (a - 1), t * (t - 1)], [2 * a * b, t * (t - 1)], [a + b - 2, t]])); }
  ]
};
const CQT = { gabung: 'Combined events', bersandar: 'Dependent & independent', eksklusif: 'Mutually exclusive', aplikasi: 'Applications' };
function prCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.gabung;
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['gabung', 'gabung', 'dependent', 'eksklusif', 'aplikasi'] : Object.keys(CQT);
  return prCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return prCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
