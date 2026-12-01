'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py kuadratik; jangan sunting dengan tangan. */
/* =================== KUADRATIK · SOALAN BAB 1 FUNGSI DAN PERSAMAAN KUADRATIK (Tingkatan 4) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "kq" / "KQ" supaya tidak bertembung dengan teras.

/* =================== pembantu nombor & ungkapan =================== */
const kqGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
// pecahan termudah dengan tanda tolak sebenar (−)
const kqFr = (n, d = 1) => {
  if (d < 0) { n = -n; d = -d; }
  const g = kqGcd(n, d) || 1; n /= g; d /= g;
  return (n < 0 ? '−' : '') + (d === 1 ? String(Math.abs(n)) : fr(Math.abs(n), d));
};
const kqPm = s => (s[0] === '−' ? `(${s})` : s);
// sebutan [pekali, pemboleh ubah] → "2x² − 3x + 1" (ikut susunan yang diberi)
function kqT(cs) {
  let s = '';
  cs.forEach(([k, v]) => {
    if (!k) return;
    const a = Math.abs(k), body = (a === 1 && v ? '' : a) + v;
    s += s ? (k < 0 ? ' − ' : ' + ') + body : (k < 0 ? '−' : '') + body;
  });
  return s || '0';
}
const kqPoly = (a, b, c, v = 'x') => kqT([[a, v + '²'], [b, v], [c, '']]);
const kqFac = r => (r === 0 ? 'x' : `(x ${r > 0 ? '−' : '+'} ${Math.abs(r)})`);          // faktor bagi punca r
const kqFacA = (u, v) => `(${u === 1 ? '' : u}x ${v > 0 ? '−' : '+'} ${Math.abs(v)})`;     // faktor (ux − v), punca v/u
const kqOr = (rs) => { const u = rs.slice().sort((p, q) => p[0] / p[1] - q[0] / q[1]); return u.map(([n, d]) => `x = ${kqFr(n, d)}`).join(' or '); };
const kqOrI = (...xs) => kqOr(xs.map(x => [x, 1]));
// gantian: a(t)² + b(t) + c
function kqSub(a, b, c, t) {
  const T = `(${fmt(t)})`, out = [];
  out.push((a === 1 ? '' : a === -1 ? '−' : fmt(a)) + T + '²');
  if (b) out.push((b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + T);
  if (c) out.push((c < 0 ? ' − ' : ' + ') + Math.abs(c));
  return out.join('');
}
const kqSubV = (a, b, c, t) => kqT([[a * t * t, ''], [b * t, ''], [c, '']]);
const kqAv = a => (a === .5 ? fr(1, 2) : a === -.5 ? '−' + fr(1, 2) : fmt(a));
const kqVal = (a, b, c, t) => a * t * t + b * t + c;
// rawak: kqRG untuk Latihan Kelas / games, kqRW (berbenih) untuk Lembaran Kerja
const kqRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random(), n: (a, b) => nz(a, b) };
const kqRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR(), n: (a, b) => wnz(a, b) };
const kqShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kqTp = a => (a > 0 ? 'minimum' : 'maximum');
const kqShape = a => (a > 0 ? '∪' : '∩');
const kqSide = h => (h < 0 ? 'on the left of the y-axis' : h > 0 ? 'on the right of the y-axis' : 'on the y-axis');
// pekali a sebagai teks (termasuk ½)
const kqCa = a => (a === 1 ? '' : a === -1 ? '−' : a === .5 ? fr(1, 2) : a === -.5 ? '−' + fr(1, 2) : fmt(a));
const kqPolyA = (a, b, c) => kqCa(a) + 'x²' + kqT([[1, 'X'], [b, 'x'], [c, '']]).replace(/^X/, '');
const kqAbsA = a => (Math.abs(a) === .5 ? fr(1, 2) : String(Math.abs(a)));

/* =================== rajah =================== */
const kqStep = span => [1, 2, 5, 10, 20, 50, 100].find(s => span / s <= 8) || 200;
// o = { x0, x1, y0, y1, fns:[{f, c, w, dash}], pts:[{x, y, c, l, at}], vl:[{x, c, l}], nums, label, W, H }
function kqPlot(o) {
  const W = o.W || 340, H = o.H || 260, L = 34, R = W - 14, T = 14, B = H - 24;
  const { x0, x1, y0, y1 } = o, sx = (R - L) / (x1 - x0), sy = (B - T) / (y1 - y0);
  const X = x => +(L + (x - x0) * sx).toFixed(1), Y = y => +(B - (y - y0) * sy).toFixed(1);
  const xs = (x1 - x0) > 12 ? 2 : 1, ys = o.ys || kqStep(y1 - y0), nums = o.nums !== false;
  const tx = (x, y, t, c, sz, an) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${sz}" font-weight="700" text-anchor="${an || 'middle'}" dominant-baseline="central">${t}</text>`;
  let s = '';
  if (o.grid !== false) {
    for (let x = Math.ceil(x0); x <= x1; x++) s += `<line x1="${X(x)}" y1="${T}" x2="${X(x)}" y2="${B}" style="stroke:var(--grid)" stroke-width="1.2"/>`;
    for (let y = Math.ceil(y0 / ys) * ys; y <= y1; y += ys) s += `<line x1="${L}" y1="${Y(y)}" x2="${R}" y2="${Y(y)}" style="stroke:var(--grid)" stroke-width="1.2"/>`;
  }
  const ax = x0 <= 0 && 0 <= x1 ? X(0) : L, ay = y0 <= 0 && 0 <= y1 ? Y(0) : B;
  s += `<line x1="${L}" y1="${ay}" x2="${R}" y2="${ay}" style="stroke:var(--mu)" stroke-width="2.2"/><line x1="${ax}" y1="${T}" x2="${ax}" y2="${B}" style="stroke:var(--mu)" stroke-width="2.2"/>`;
  s += tx(R - 4, ay - 11, 'x', 'mu', 14, 'end') + tx(ax + 10, T + 4, 'y', 'mu', 14, 'start');
  if (nums) {
    for (let x = Math.ceil(x0); x <= x1; x++) if (x && x % xs === 0) s += tx(X(x), ay + 13, fmt(x), 'mu', 12);
    for (let y = Math.ceil(y0 / ys) * ys; y <= y1; y += ys) if (y) s += tx(ax - 5, Y(y), fmt(y), 'mu', 12, 'end');
    s += tx(ax - 5, ay + 12, '0', 'mu', 12, 'end');
  }
  (o.vl || []).forEach(v => { s += `<line x1="${X(v.x)}" y1="${T}" x2="${X(v.x)}" y2="${B}" style="stroke:var(--${v.c || 'pu'})" stroke-width="2.2" stroke-dasharray="7 6"/>`; if (v.l) s += tx(X(v.x) + 6, T + 10, v.l, v.c || 'pu', 14, 'start'); });
  (o.fns || []).forEach(fn => {
    let d = '', pen = false;
    for (let k = 0; k <= 200; k++) {
      const x = x0 + (x1 - x0) * k / 200, y = fn.f(x);
      if (y < y0 - .3 || y > y1 + .3) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + X(x) + ' ' + Y(y); pen = true;
    }
    s += `<path d="${d}" fill="none" style="stroke:var(--${fn.c || 'tr'})" stroke-width="${fn.w || 3.5}" stroke-linecap="round" stroke-linejoin="round"${fn.dash ? ' stroke-dasharray="8 6"' : ''}/>`;
  });
  (o.pts || []).forEach(p => {
    s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5.5" style="fill:var(--${p.c || 'am'})"/>`;
    if (p.l) { const at = p.at || 'n', dx = at.includes('e') ? 9 : at.includes('w') ? -9 : 0, dy = at.includes('n') ? -14 : at.includes('s') ? 15 : 0; s += `<text x="${X(p.x) + dx}" y="${Y(p.y) + dy}" style="fill:var(--${p.c || 'am'})" font-size="14" font-weight="700" text-anchor="${dx > 0 ? 'start' : dx < 0 ? 'end' : 'middle'}" dominant-baseline="central" paint-order="stroke" stroke-width="4" stroke-linejoin="round" stroke="var(--surf)">${p.l}</text>`; }
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || 'Graph of a quadratic function')}" font-family="Inter, sans-serif">${s}</svg>`;
}
// kotak paparan bagi f(x) = ax² + bx + c (merangkumi titik pusingan, pintasan dan punca)
function kqBox(a, b, c, xs) {
  const h = -b / (2 * a), k = kqVal(a, b, c, h), pts = [h, 0].concat(xs || []);
  let x0 = Math.floor(Math.min(...pts)) - 2, x1 = Math.ceil(Math.max(...pts)) + 2;
  while (x1 - x0 < 8) { x0--; if (x1 - x0 < 8) x1++; }
  const fe = Math.max(kqVal(a, b, c, x0), kqVal(a, b, c, x1)) * Math.sign(a), ys = [k, 0, c];
  let y0 = Math.min(...ys), y1 = Math.max(...ys);
  if (a > 0) y1 = Math.max(y1, Math.min(fe, k + Math.max(6, y1 - k + 2))); else y0 = Math.min(y0, -Math.min(fe, -k + Math.max(6, k - y0 + 2)));
  const pad = Math.max(1, Math.ceil((y1 - y0) * .1));
  return { x0, x1, y0: Math.floor(y0 - pad), y1: Math.ceil(y1 + pad) };
}
function kqGraf(a, b, c, o = {}) {
  const f = x => a * x * x + b * x + c, box = Object.assign(kqBox(a, b, c, o.xs), o.box || {});
  return kqPlot(Object.assign({}, box, { fns: [{ f, c: 'tr', w: 4 }], pts: o.pts || [], vl: o.vl || [], label: o.label || 'Graph of a quadratic function', nums: o.nums }));
}
// kad persamaan (games)
const kqCard = (t, sub) => `<svg viewBox="0 0 340 150" role="img" aria-label="${esc(t)}" font-family="Inter, sans-serif"><rect x="6" y="6" width="328" height="138" rx="20" style="fill:var(--surf);stroke:var(--bd)" stroke-width="2"/><text x="170" y="${sub ? 64 : 76}" style="fill:var(--tx)" font-size="${t.length > 22 ? 22 : 27}" font-weight="800" text-anchor="middle" dominant-baseline="central">${t}</text>${sub ? `<text x="170" y="108" style="fill:var(--mu)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="central">${sub}</text>` : ''}</svg>`;
// paksi kosong untuk soalan melukis
const kqBlank = () => kqPlot({ x0: -6, x1: 6, y0: -6, y1: 6, nums: false, grid: false, label: 'Axes for sketching the graph' });

/* =================== data bersama =================== */
const KQBS = [
  ['If the value of c in f(x) = ax² + bx + c increases, the graph moves up.', true, 'The value of c is the y-intercept; as c increases, the graph moves up.'],
  ['Changing the value of c changes the position of the axis of symmetry of the graph.', false, `The axis of symmetry x = −${fr('b', '2a')} does not depend on c.`],
  ['The graph of y = 3x² is narrower than the graph of y = x².', true, '3 > 1, so the graph of y = 3x² is narrower.'],
  ['The graph of y = −4x² is wider than the graph of y = 2x².', false, 'Ignore the sign: 4 > 2, so the graph of y = −4x² is narrower.'],
  ['If a and b have the same sign, the axis of symmetry is on the left of the y-axis.', true, `x = −${fr('b', '2a')} is negative when a and b have the same sign.`],
  ['If b = 0, the axis of symmetry of the graph is the y-axis.', true, `x = −${fr(0, '2a')} = 0, that is the y-axis.`],
  ['A negative value of a produces a ∪-shaped graph.', false, 'a < 0 produces a ∩-shaped graph.'],
  ['Changing the value of b does not change the y-intercept of the graph.', true, 'The y-intercept is c, so changing b does not change it.'],
  ['The graph of y = x² + 5 is the graph of y = x² moved 5 units to the right.', false, 'The graph moves 5 units up, not to the right.'],
  ['The graph of y = 2x² − 3 cuts the y-axis at the point (0, −3).', true, 'y-intercept = c = −3.']
];

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 1.1.1 Ungkapan & Fungsi Kuadratik ---------- */
  kenal: [
    ({ e }) => ({ q: `Determine whether ${e} is a quadratic expression in one variable. Give a reason.` }),
    ({ e }) => ({ q: `Is ${e} a quadratic expression in one variable? Explain.` }),
    ({ e }) => ({ q: `The expression ${e} is given. State whether the expression is a quadratic expression in one variable and give a reason.` }),
    ({ e, ok, ans, why }) => { const N = vnama(); return Object.assign({ q: `${N} says ${e} ${ok ? 'is not' : 'is'} a quadratic expression in one variable. Is ${N} correct?` }, salah(N, ans, 'Check the number of variables and the highest power of the variable.')); }
  ],
  abc: [
    ({ e }) => ({ q: `State the values of a, b and c for the quadratic expression ${e} when written in the form ax² + bx + c.` }),
    ({ e }) => ({ q: `Compare ${e} with ax² + bx + c. Identify the values of a, b and c.` }),
    ({ e }) => ({ q: `The quadratic function f(x) = ${e}. State the values of a, b and c.` }),
    ({ e, b, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says that for the expression ${e}, the value of b = ${fmt(-b)}. Is ${N} correct?` }, salah(N, ans, 'The sign in front of the x term must be taken together as part of the value of b.')); }
  ],
  nilaiF: [
    ({ e, t }) => ({ q: `Given f(x) = ${e}. Find the value of f(${fmt(t)}).` }),
    ({ e, t }) => ({ q: `Calculate the value of the quadratic function f(x) = ${e} when x = ${fmt(t)}.` }),
    ({ e, t }) => ({ q: `Complete: If f(x) = ${e}, then f(${fmt(t)}) = ___` }),
    ({ e, t }) => ({ q: `Find the image of ${fmt(t)} under the quadratic function f(x) = ${e}.` })
  ],
  bentuk: [
    ({ e }) => ({ q: `State the shape of the graph of f(x) = ${e} and whether the graph has a maximum point or a minimum point.` }),
    ({ e }) => ({ q: `Without drawing, determine whether the graph of y = ${e} is ∪-shaped or ∩-shaped. Hence, state whether the graph has a maximum or minimum point.` }),
    ({ e }) => ({ q: `The quadratic function f(x) = ${e} is given. Does the graph of f have a maximum or minimum point? Give a reason.` }),
    ({ e, a, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the graph of f(x) = ${e} has a ${kqTp(-a)} point. Is ${N} correct?` }, salah(N, ans, `The coefficient of x² is ${fmt(a)}, which is ${a > 0 ? 'positive' : 'negative'}.`)); }
  ],
  paksi: [
    ({ e, tp }) => ({ q: `Find the equation of the axis of symmetry and the coordinates of the ${tp} point of the graph of f(x) = ${e}.` }),
    ({ e, tp }) => ({ q: `For the quadratic function f(x) = ${e}, determine the axis of symmetry of the graph and its ${tp} point.` }),
    ({ e, tp, h, k }) => ({ q: `The graph of y = ${e} has a ${tp} point. Find the coordinates of the point and state the ${tp} value of y.`, ans: `${vcap(tp)} point (${fmt(h)}, ${fmt(k)}); ${tp} value ${fmt(k)}` }),
    ({ e, h, ans }) => { const N = vnama(); return Object.assign({ q: `${N} found that the axis of symmetry of the graph of f(x) = ${e} is x = ${fmt(-h)}. Is ${N} correct? Hence, find the maximum or minimum point of the graph.` }, salah(N, ans, `The formula of the axis of symmetry is x = −${fr('b', '2a')}; the negative sign must not be left out.`)); }
  ],
  banyakSatu: [
    ({ e, t }) => ({ q: `Given f(x) = ${e}. Find another value of x, other than ${fmt(t)}, such that f(x) = f(${fmt(t)}).` }),
    ({ e, t }) => ({ q: `The function f(x) = ${e} is a many-to-one relation. Find another value of x that has the same image as the image of x = ${fmt(t)}.` }),
    ({ e, t, v, t2 }) => ({ q: `The point (${fmt(t)}, ${fmt(v)}) lies on the graph of y = ${e}. State the coordinates of another point on the graph that has the same value of y.`, ans: `(${fmt(t2)}, ${fmt(v)})` })
  ],
  grafBaca: [
    () => ({ q: 'The diagram below shows the graph of a quadratic function. State the equation of the axis of symmetry and the coordinates of the maximum or minimum point of the graph.' }),
    () => ({ q: 'Based on the graph below, state (a) the equation of the axis of symmetry, (b) the coordinates of the maximum or minimum point.' }),
    ({ tp }) => ({ q: `The graph of y = f(x) is shown below. Does the graph have a maximum or minimum point? State its coordinates and the equation of the axis of symmetry.` })
  ],
  k111: [
    ({ v1 }) => ({ q: `Given the quadratic function f(x) = ${v1.e}. State (a) the shape of the graph, (b) the y-intercept, (c) the equation of the axis of symmetry, (d) the coordinates of the ${kqTp(v1.a)} point.`, ans: `(a) ${kqShape(v1.a)} (b) ${fmt(v1.c)} (c) x = ${fmt(v1.h)} (d) (${fmt(v1.h)}, ${fmt(v1.k)})`, work: [`(a) a = ${fmt(v1.a)} ${v1.a > 0 ? ' > 0, ∪-shaped' : ' < 0, ∩-shaped'}`, `(b) y-intercept = c = ${fmt(v1.c)}`, `(c) x = ${fr(`−(${fmt(v1.b)})`, `2 × ${par(v1.a)}`)} = ${fmt(v1.h)}`, `(d) f(${fmt(v1.h)}) = ${kqSub(v1.a, v1.b, v1.c, v1.h)} = ${fmt(v1.k)}`] }),
    ({ v2 }) => ({ q: `The graph of the function f(x) = x² + px + q has a minimum point (${fmt(v2.h)}, ${fmt(v2.k)}). Find the values of p and q.`, ans: `p = ${fmt(v2.p)}, q = ${fmt(v2.q)}`, work: [`Axis of symmetry: x = −${fr('p', '2 × 1')} = ${fmt(v2.h)}`, `p = ${fmt(v2.p)}`, `f(${fmt(v2.h)}) = ${fmt(v2.k)}: (${fmt(v2.h)})² ${v2.p < 0 ? '−' : '+'} ${Math.abs(v2.p)}(${fmt(v2.h)}) + q = ${fmt(v2.k)}`, `${fmt(v2.h * v2.h + v2.p * v2.h)} + q = ${fmt(v2.k)}, so q = ${fmt(v2.q)}`] }),
    ({ v3 }) => ({ q: `The points (${fmt(v3.x1)}, m) and (${fmt(v3.x2)}, m) lie on the graph of f(x) = x² + bx + c. The minimum value of f is ${fmt(v3.k)}. Find (a) the equation of the axis of symmetry, (b) the values of b and c, (c) the value of m.`, ans: `(a) x = ${fmt(v3.h)} (b) b = ${fmt(v3.b)}, c = ${fmt(v3.c)} (c) m = ${fmt(v3.m)}`, work: [`(a) The axis of symmetry is in the middle: x = (${fmt(v3.x1)} + ${par(v3.x2)}) ÷ 2 = ${fmt(v3.h)}`, `(b) −${fr('b', 2)} = ${fmt(v3.h)} → b = ${fmt(v3.b)}`, `f(${fmt(v3.h)}) = ${fmt(v3.k)}: ${fmt(v3.h * v3.h + v3.b * v3.h)} + c = ${fmt(v3.k)} → c = ${fmt(v3.c)}`, `(c) m = f(${fmt(v3.x1)}) = ${kqSub(1, v3.b, v3.c, v3.x1)} = ${fmt(v3.m)}`] }),
    ({ v4 }) => ({ q: `Given f(x) = ${kqT([[v4.a, 'x²'], [v4.b, 'x']])} + c. The ${kqTp(v4.a)} value of f is ${fmt(v4.k)}. Find the value of c and the coordinates of the ${kqTp(v4.a)} point.`, ans: `c = ${fmt(v4.c)}; ${kqTp(v4.a)} point (${fmt(v4.h)}, ${fmt(v4.k)})`, work: [`Axis of symmetry: x = ${fr(`−(${fmt(v4.b)})`, `2 × ${par(v4.a)}`)} = ${fmt(v4.h)}`, `f(${fmt(v4.h)}) = ${kqSub(v4.a, v4.b, 0, v4.h)} + c = ${fmt(v4.k)}`, `${fmt(v4.a * v4.h * v4.h + v4.b * v4.h)} + c = ${fmt(v4.k)} → c = ${fmt(v4.c)}`] })
  ],

  /* ---------- 1.1.3 Kesan a, b, c ---------- */
  kesanA: [
    ({ e1, e2, w }) => ({ q: `The graphs of f(x) = ${e1} and g(x) = ${e2} are drawn on the same plane. Which graph is ${w}? Give a reason.` }),
    ({ e1, e2, w }) => ({ q: `Between the graph of f(x) = ${e1} and the graph of g(x) = ${e2}, which one is ${w}?` }),
    ({ e1, e2 }) => ({ q: `Compare the widths of the graph of f(x) = ${e1} and the graph of g(x) = ${e2}. State the graph that is narrower.` }),
    ({ e1, e2, w, other, ans }) => { const N = vnama(); return Object.assign({ q: `Given f(x) = ${e1} and g(x) = ${e2}. ${N} says the graph of ${other} is ${w}. Is ${N} correct?` }, salah(N, ans, 'The width of the graph depends on the value of a (ignore the sign).')); }
  ],
  kesanC: [
    ({ e1, e2 }) => ({ q: `The graph of f(x) = ${e1} changes to the graph of g(x) = ${e2}. Describe the change in the graph.` }),
    ({ e1, c2 }) => ({ q: `The constant c in the function f(x) = ${e1} is changed to ${fmt(c2)}. State the effect of this change on the graph of f.` }),
    ({ e1, e2, c1, c2, d }) => ({ q: `Compare the graph of y = ${e1} and the graph of y = ${e2}. What is the same and what is different?`, ans: `The shape and axis of symmetry are the same; the y-intercepts are different (${fmt(c1)} and ${fmt(c2)}): the second graph is ${Math.abs(d)} units ${d > 0 ? 'up' : 'down'} from the first graph` }),
    ({ e1, c2 }) => ({ q: `Complete: If c in f(x) = ${e1} is changed to ${fmt(c2)}, the graph moves ___ units ___ and the y-intercept becomes ___.` })
  ],
  tandaA: [
    ({ e1, a2 }) => ({ q: `The value of a in f(x) = ${e1} is changed to ${a2}. What is the effect of this change on the shape of the graph?` }),
    ({ e1, e2, ans2 }) => ({ q: `The graphs of f(x) = ${e1} and g(x) = ${e2} are compared. State two differences between the two graphs.`, ans: ans2 }),
    ({ e1, a2 }) => ({ q: `If the coefficient of x² in y = ${e1} is changed to ${a2}, is the new graph ∪-shaped or ∩-shaped, and is it wider or narrower?` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `State whether the following statement is true or false: "${s}"`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => ({ q: `True or false? ${s}`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => { const N = vnama(); return { q: `${N} says, "${s}" Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; }
  ],
  kesanB: [
    ({ e1, b1, b2 }) => ({ q: `The value of b in f(x) = ${e1} is changed from ${fmt(b1)} to ${fmt(b2)}. Describe the effect of this change on the axis of symmetry of the graph.` }),
    ({ e1, e2 }) => ({ q: `The graphs of f(x) = ${e1} and g(x) = ${e2} are drawn on the same plane. Compare the axes of symmetry and the y-intercepts of both graphs.` }),
    ({ e1, b2, h2 }) => ({ q: `Given f(x) = ${e1}. If the value of b is changed to ${fmt(b2)}, where is the axis of symmetry of the new graph? State its equation.`, ans: `x = ${kqFr(h2[0], h2[1])}, ${kqSide(h2[0])}` })
  ],
  tandaRajah: [
    () => ({ q: 'The diagram below shows the graph of f(x) = ax² + bx + c. State (a) whether a is positive or negative, (b) the value of c, (c) whether b is positive or negative.' }),
    () => ({ q: 'Based on the graph of y = ax² + bx + c below, determine the sign of a, the value of c and the sign of b. Give a reason for each answer.' }),
    () => ({ q: 'The graph of the quadratic function f(x) = ax² + bx + c is shown below. What can be concluded about a, b and c?' })
  ],
  fungsiBaru: [
    ({ e1, d }) => ({ q: `The graph of f(x) = ${e1} is moved ${Math.abs(d)} units ${d > 0 ? 'up' : 'down'}. Write the quadratic function of the new graph.` }),
    ({ e1, c2 }) => ({ q: `The graph of f(x) = ${e1} is changed so that the y-intercept becomes ${fmt(c2)}, without changing its shape and axis of symmetry. Write the function of the new graph.` }),
    ({ e1, d, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `The graph of f(x) = ${e1} is moved ${Math.abs(d)} units ${d > 0 ? 'up' : 'down'}. ${N} says the new function is g(x) = ${wrong}. Is ${N} correct?` }, salah(N, ans, 'Moving up or down only changes the constant c.')); }
  ],
  k113: [
    ({ v1 }) => ({ q: `The graph of f(x) = x² ${v1.b < 0 ? '−' : '+'} ${Math.abs(v1.b)}x + c has a minimum point (${fmt(v1.h)}, ${fmt(v1.k)}). (a) Find the value of c. (b) The value of c is changed so that the graph only touches the x-axis. Find the new value of c. (c) Describe the change in the graph.`, ans: `(a) c = ${fmt(v1.c)} (b) c = ${fmt(v1.c2)} (c) the graph moves ${Math.abs(v1.k)} units up`, work: [`(a) f(${fmt(v1.h)}) = ${fmt(v1.h * v1.h + v1.b * v1.h)} + c = ${fmt(v1.k)} → c = ${fmt(v1.c)}`, `(b) The graph touches the x-axis when the minimum value = 0: ${fmt(v1.h * v1.h + v1.b * v1.h)} + c = 0 → c = ${fmt(v1.c2)}`, `(c) c increases by ${fmt(v1.c2 - v1.c)}, the graph moves ${Math.abs(v1.k)} units up; the shape and the axis of symmetry x = ${fmt(v1.h)} do not change.`] }),
    ({ v2 }) => ({ q: `Given f(x) = ${v2.e1} and g(x) = ${v2.e2}. Compare (a) the shapes of the graphs, (b) the axes of symmetry, (c) the y-intercepts of both graphs.`, ans: `(a) f: ∪, g: ∩ (b) f: x = ${fmt(v2.h1)}, g: x = ${fmt(v2.h2)} (c) the same, that is ${fmt(v2.c)}`, work: [`(a) Coefficient of x²: f is 1 > 0 (∪); g is −1 < 0 (∩).`, `(b) f: x = ${fr(`−(${fmt(v2.b)})`, `2 × 1`)} = ${fmt(v2.h1)}; g: x = ${fr(`−(${fmt(v2.b)})`, `2 × (−1)`)} = ${fmt(v2.h2)}`, `(c) Both graphs have c = ${fmt(v2.c)}.`] }),
    ({ v3 }) => ({ q: `The graph of y = ${v3.e1} changes to the graph of y = ${v3.e2}. (a) Which coefficient changes? (b) Find the axis of symmetry of each graph. (c) State the relationship between the two graphs.`, ans: `(a) b (b) x = ${fmt(v3.h)} and x = ${fmt(-v3.h)} (c) the second graph is the reflection of the first graph in the y-axis`, work: [`(a) Only b changes: ${fmt(v3.b)} → ${fmt(-v3.b)}`, `(b) x = ${fr(`−(${fmt(v3.b)})`, `2 × ${v3.a}`)} = ${fmt(v3.h)}; x = ${fr(`−(${fmt(-v3.b)})`, `2 × ${v3.a}`)} = ${fmt(-v3.h)}`, `(c) The shape and the y-intercept (${fmt(v3.c)}) are the same, the axes of symmetry are opposite: the second graph is the reflection of the first graph in the y-axis.`] }),
    ({ v4 }) => ({ q: `The graph of f(x) = −x² + ${2 * v4.h}x + c passes through the point (${fmt(v4.x1)}, ${fmt(v4.y1)}). (a) Find the value of c. (b) Find the maximum point of the graph. (c) If c increases by ${v4.d}, state the new maximum point.`, ans: `(a) c = ${fmt(v4.c)} (b) (${fmt(v4.h)}, ${fmt(v4.k)}) (c) (${fmt(v4.h)}, ${fmt(v4.k + v4.d)})`, work: [`(a) ${fmt(v4.y1)} = −(${fmt(v4.x1)})² + ${2 * v4.h}(${fmt(v4.x1)}) + c → c = ${fmt(v4.c)}`, `(b) x = ${fr(`−${2 * v4.h}`, '2 × (−1)')} = ${fmt(v4.h)}; f(${fmt(v4.h)}) = ${fmt(v4.k)}`, `(c) The graph moves ${v4.d} units up: (${fmt(v4.h)}, ${fmt(v4.k + v4.d)})`] })
  ],

  /* ---------- 1.1.4 Persamaan & Punca ---------- */
  bentukAm: [
    ({ eq }) => ({ q: `Express the equation ${eq} in the general form ax² + bx + c = 0.` }),
    ({ eq, A, B, C, ans }) => ({ q: `Write the equation ${eq} in the general form, then state the values of a, b and c.`, ans: `${ans}; a = ${fmt(A)}, b = ${fmt(B)}, c = ${fmt(C)}` }),
    ({ eq }) => ({ q: `Rearrange the quadratic equation ${eq} so that the right-hand side is zero and a is positive.` }),
    ({ eq, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} writes ${eq} in the general form as ${wrong}. Is ${N} correct?` }, salah(N, ans, 'When a term is moved to the other side, its sign changes.')); }
  ],
  semakPunca: [
    ({ e, t }) => ({ q: `Determine whether x = ${fmt(t)} is a root of the equation ${e} = 0.` }),
    ({ e, t }) => ({ q: `Is ${fmt(t)} a root of the quadratic equation ${e} = 0? Show your calculation.` }),
    ({ e, t }) => ({ q: `By the substitution method, verify whether ${fmt(t)} is a root of ${e} = 0.` }),
    ({ e, t, ok, v }) => { const N = vnama(); return { q: `${N} says ${fmt(t)} is a root of ${e} = 0. Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct because the result of the substitution is 0` : `Not correct because the result of the substitution is ${fmt(v)} ≠ 0` }; }
  ],
  fungsiSituasi: [
    ({ sit, what, fn }) => ({ q: `${sit} Form a quadratic function for ${what}, ${fn}.` }),
    ({ sit, what }) => ({ q: `${sit} Express ${what} in terms of x as a quadratic function.` }),
    ({ sit, what, fn, poly }) => ({ q: `${sit} Show that ${what}, ${fn} = ${poly}.` })
  ],
  puncaGraf: [
    () => ({ q: 'The diagram below shows the graph of y = f(x). State the roots of the equation f(x) = 0.' }),
    () => ({ q: 'Based on the graph of the quadratic function below, what are the roots of the equation f(x) = 0? Explain.' }),
    ({ ans }) => ({ q: 'The graph below cuts the x-axis at two points. What is the relationship between these points and the roots of the equation f(x) = 0? State the roots.', ans: `The x-intercepts are the roots: ${ans}` })
  ],
  cariK: [
    ({ e, r }) => ({ q: `Given x = ${fmt(r)} is a root of the equation ${e} = 0, where k is a constant. Find the value of k.` }),
    ({ e, r }) => ({ q: `The quadratic equation ${e} = 0 has a root of ${fmt(r)}. Calculate the value of k.` }),
    ({ e, r, k, s }) => ({ q: `If ${fmt(r)} is one of the roots of ${e} = 0, find the value of k and hence the other root.`, ans: `k = ${fmt(k)}; the other root is ${fmt(s)}` })
  ],
  bentukPers: [
    ({ sit }) => ({ q: `${sit} Form a quadratic equation and express it in the general form.` }),
    ({ sit }) => ({ q: `${sit} Write a quadratic equation for this situation in the form ax² + bx + c = 0.` }),
    ({ sit, ans }) => ({ q: `${sit} Show that ${ans}.` })
  ],
  k114: [
    ({ v1 }) => ({ q: `The length of a rectangular garden is ${v1.p} m more than its width, x m. The area of the garden is ${v1.q} m². (a) Form the area function, L(x). (b) Form a quadratic equation in the general form. (c) Verify that x = ${v1.r} is a root and explain why the root ${fmt(v1.s)} is rejected.`, ans: `(a) L(x) = x² + ${v1.p}x (b) x² + ${v1.p}x − ${v1.q} = 0 (c) ${v1.r}² + ${v1.p}(${v1.r}) − ${v1.q} = 0; ${fmt(v1.s)} is rejected because the width cannot be negative`, work: [`(a) L(x) = x(x + ${v1.p}) = x² + ${v1.p}x`, `(b) x² + ${v1.p}x = ${v1.q} → x² + ${v1.p}x − ${v1.q} = 0`, `(c) ${v1.r * v1.r} + ${v1.p * v1.r} − ${v1.q} = 0 ✓`, `x = ${fmt(v1.s)} also satisfies the equation but the width must be positive.`] }),
    ({ v2 }) => ({ q: `Given ${fmt(v2.r)} is a root of the equation 2x² + px ${v2.r < 0 ? '−' : '+'} ${Math.abs(v2.r)} = 0. (a) Find the value of p. (b) Verify that x = ${fr(1, 2)} is also a root of the equation.`, ans: `(a) p = ${fmt(v2.p)} (b) 2(${fr(1, 2)})² ${v2.p < 0 ? '−' : '+'} ${Math.abs(v2.p)}(${fr(1, 2)}) ${v2.r < 0 ? '−' : '+'} ${Math.abs(v2.r)} = 0`, work: [`(a) 2(${fmt(v2.r)})² + p(${fmt(v2.r)}) ${v2.r < 0 ? '−' : '+'} ${Math.abs(v2.r)} = 0`, `${2 * v2.r * v2.r + v2.r} ${v2.r < 0 ? '−' : '+'} ${Math.abs(v2.r)}p = 0 → p = ${fmt(v2.p)}`, `(b) 2(${fr(1, 4)}) ${v2.p < 0 ? '−' : '+'} ${kqFr(Math.abs(v2.p), 2)} ${v2.r < 0 ? '−' : '+'} ${Math.abs(v2.r)} = ${fr(1, 2)} ${v2.p < 0 ? '−' : '+'} ${kqFr(Math.abs(v2.p), 2)} ${v2.r < 0 ? '−' : '+'} ${Math.abs(v2.r)} = 0 ✓`] }),
    ({ v3 }) => ({ q: `The quadratic equation x² + bx + c = 0 has roots ${fmt(v3.r)} and ${fmt(v3.s)}. (a) Find the values of b and c. (b) State the y-intercept and the x-intercepts of the graph of y = x² + bx + c. (c) Find the equation of the axis of symmetry of the graph.`, ans: `(a) b = ${fmt(v3.b)}, c = ${fmt(v3.c)} (b) y-intercept ${fmt(v3.c)}; x-intercepts ${fmt(v3.r)} and ${fmt(v3.s)} (c) x = ${v3.hs}`, work: [`(a) ${kqFac(v3.r)}${kqFac(v3.s)} = 0 → ${kqPoly(1, v3.b, v3.c)} = 0`, `(b) y-intercept = c = ${fmt(v3.c)}; the roots are the x-intercepts.`, `(c) x = (${fmt(v3.r)} + ${par(v3.s)}) ÷ 2 = ${v3.hs}`] }),
    ({ v4 }) => ({ q: `The sum of the squares of two consecutive positive integers is ${v4.q}. Let the smaller number be x. (a) Show that x² + x − ${(v4.q - 1) / 2} = 0. (b) Verify that x = ${v4.r} is a root. (c) State both numbers.`, ans: `(a) x² + (x + 1)² = ${v4.q} (b) ${v4.r}² + ${v4.r} − ${(v4.q - 1) / 2} = 0 (c) ${v4.r} and ${v4.r + 1}`, work: [`(a) x² + (x + 1)² = ${v4.q} → 2x² + 2x + 1 − ${v4.q} = 0 → 2x² + 2x − ${v4.q - 1} = 0`, `Divide by 2: x² + x − ${(v4.q - 1) / 2} = 0`, `(b) ${v4.r * v4.r} + ${v4.r} − ${(v4.q - 1) / 2} = 0 ✓`, `(c) ${v4.r} and ${v4.r + 1}; check: ${v4.r * v4.r} + ${(v4.r + 1) ** 2} = ${v4.q}`] })
  ],

  /* ---------- 1.1.6 Pemfaktoran & Masalah ---------- */
  faktorA1: [
    ({ e }) => ({ q: `Solve the quadratic equation ${e} = 0.` }),
    ({ e }) => ({ q: `Find the roots of ${e} = 0 by factorisation.` }),
    ({ e }) => ({ q: `By factorising, solve ${e} = 0.` }),
    ({ e }) => ({ q: `Complete: ${e} = 0 → (x ___)(x ___) = 0, so x = ___ or x = ___` }),
    ({ e, p, q, ans }) => { const N = vnama(); return Object.assign({ q: `${N} solves ${e} = 0 and obtains x = ${fmt(-p)} or x = ${fmt(-q)}. Is ${N} correct?` }, salah(N, ans, 'If (x − p)(x − q) = 0, then x = p or x = q. The sign of the root is opposite to the sign of the number in the factor.')); }
  ],
  faktorSepunya: [
    ({ eq }) => ({ q: `Solve ${eq}.` }),
    ({ eq }) => ({ q: `Find the roots of the equation ${eq} by factorising the common factor.` }),
    ({ eq }) => ({ q: `Solve the quadratic equation ${eq}.` }),
    ({ eq, r, ans }) => { const N = vnama(); return { q: `${N} divides both sides of ${eq} by x and obtains x = ${r} only. Is ${N}'s answer complete?`, ans: `Not complete. Full answer: ${ans}`, pre: ['Dividing by x removes the root x = 0. Factorise x as a common factor.'] }; }
  ],
  bezaKD: [
    ({ eq }) => ({ q: `Solve ${eq}.` }),
    ({ eq }) => ({ q: `Find the roots of ${eq} using the difference of two squares.` }),
    ({ eq }) => ({ q: `By factorisation, solve the equation ${eq}.` }),
    ({ eq, pos, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the root of ${eq} is x = ${pos} only. Is ${N} correct?` }, salah(N, ans, 'This equation has two roots, one positive and one negative.')); }
  ],
  faktorA: [
    ({ e }) => ({ q: `Solve the quadratic equation ${e} = 0.` }),
    ({ e }) => ({ q: `Using the factorisation method, find the roots of ${e} = 0.` }),
    ({ e }) => ({ q: `Factorise ${e}, hence solve ${e} = 0.` })
  ],
  susun: [
    ({ eq }) => ({ q: `Solve the equation ${eq}.` }),
    ({ eq }) => ({ q: `Write ${eq} in the general form, then solve by factorisation.` }),
    ({ eq }) => ({ q: `Find the values of x that satisfy ${eq}.` })
  ],
  lakar: [
    ({ e, tp }) => ({ q: `Sketch the graph of f(x) = ${e}. Mark the x-intercepts, y-intercept, axis of symmetry and ${tp} point.` }),
    ({ e }) => ({ q: `For the function f(x) = ${e}, (a) solve f(x) = 0, (b) hence sketch the graph of y = f(x).` }),
    ({ e }) => ({ q: `Sketch the graph of y = ${e} showing all the important points.` })
  ],
  k116: [
    ({ v1 }) => ({ q: `The length of a rectangular notice board is ${v1.p} cm more than its width. Its area is ${v1.q} cm². Find the length and width of the notice board.`, ans: `Width = ${v1.r} cm, length = ${v1.r + v1.p} cm`, work: [`Let width = x cm: x(x + ${v1.p}) = ${v1.q}`, `x² + ${v1.p}x − ${v1.q} = 0`, `(x − ${v1.r})(x + ${v1.r + v1.p}) = 0`, `x = ${v1.r} or x = −${v1.r + v1.p} (rejected because the width must be positive)`, `Check: ${v1.r} × ${v1.r + v1.p} = ${v1.q} ✓`] }),
    ({ v2 }) => ({ q: `The height of a ball, h m, t seconds after being thrown upwards is h(t) = −5t² + ${v2.u}t. (a) When is the ball at a height of ${v2.H} m? (b) Find the maximum height of the ball. (c) When does the ball fall back to the ground?`, ans: `(a) t = ${v2.t1} s and t = ${v2.t2} s (b) ${v2.hm} m (c) t = ${v2.tl} s`, work: [`(a) −5t² + ${v2.u}t = ${v2.H} → −5t² + ${v2.u}t − ${v2.H} = 0`, `Divide by −5: t² − ${v2.u / 5}t + ${v2.H / 5} = 0 → (t − ${v2.t1})(t − ${v2.t2}) = 0`, `t = ${v2.t1} (going up) or t = ${v2.t2} (coming down)`, `(b) Axis of symmetry t = ${fr(`−${v2.u}`, '2 × (−5)')} = ${v2.tm}; h(${v2.tm}) = ${v2.hm} m`, `(c) −5t² + ${v2.u}t = 0 → −5t(t − ${v2.tl}) = 0 → t = ${v2.tl} s (t = 0 is the time it is thrown)`] }),
    ({ v3 }) => ({ q: `The sides of a right-angled triangle are x cm, (x + ${v3.k}) cm and its hypotenuse is (x + ${2 * v3.k}) cm. (a) Show that x² − ${2 * v3.k}x − ${3 * v3.k * v3.k} = 0. (b) Find the value of x. (c) Calculate the perimeter of the triangle.`, ans: `(b) x = ${3 * v3.k} (c) ${12 * v3.k} cm`, work: [`(a) x² + (x + ${v3.k})² = (x + ${2 * v3.k})²`, `x² + x² + ${2 * v3.k}x + ${v3.k * v3.k} = x² + ${4 * v3.k}x + ${4 * v3.k * v3.k}`, `x² − ${2 * v3.k}x − ${3 * v3.k * v3.k} = 0`, `(b) (x − ${3 * v3.k})(x + ${v3.k}) = 0 → x = ${3 * v3.k} (x = −${v3.k} is rejected)`, `(c) Sides: ${3 * v3.k}, ${4 * v3.k}, ${5 * v3.k}; perimeter = ${12 * v3.k} cm`] }),
    ({ v4 }) => ({ q: `A pool of ${v4.m} m × ${v4.n} m is surrounded by a path of the same width, x m. The total area of the pool and the path is ${v4.A} m². (a) Show that 2x² + ${v4.m + v4.n}x − ${v4.C} = 0. (b) Find the width of the path.`, ans: `(b) ${v4.r} m`, work: [`(a) (${v4.m} + 2x)(${v4.n} + 2x) = ${v4.A}`, `4x² + ${2 * (v4.m + v4.n)}x + ${v4.m * v4.n} − ${v4.A} = 0 → 4x² + ${2 * (v4.m + v4.n)}x − ${2 * v4.C} = 0`, `Divide by 2: 2x² + ${v4.m + v4.n}x − ${v4.C} = 0`, `(b) (x − ${v4.r})(2x + ${2 * v4.r + v4.m + v4.n}) = 0`, `x = ${v4.r} or x = ${kqFr(-(2 * v4.r + v4.m + v4.n), 2)} (rejected)`] })
  ]
};

/* =================== pembina soalan (r = kqRG atau kqRW) =================== */
const KQ = {};
/* ---------- 1.1.1 ---------- */
KQ.kenal = (r, k) => {
  const ok = k == null ? r.f() < .5 : k % 2 === 0;
  const a = r.n(-6, 6), b = r.n(-9, 9), c = r.n(-9, 9);
  let e, why;
  if (ok) {
    const t = r.i(0, 3);
    if (t === 0) { e = kqPoly(a, b, c); why = 'There is one variable, x, and its highest power is 2.'; }
    else if (t === 1) { e = kqT([[c, ''], [a, 'x²']]); why = `There is one variable, x, and its highest power is 2 (a = ${fmt(a)}, b = 0).`; }
    else if (t === 2) { e = kqPoly(a, b, 0, 'y'); why = 'There is one variable, y, and its highest power is 2.'; }
    else { e = `x(${kqT([[1, 'x'], [b, '']])})`; why = `x(${kqT([[1, 'x'], [b, '']])}) = ${kqPoly(1, b, 0)}; the highest power of x is 2.`; }
  } else {
    const t = r.i(0, 4);
    if (t === 0) { e = kqT([[a, 'x³'], [b, 'x²'], [c, '']]); why = 'The highest power of x is 3, not 2.'; }
    else if (t === 1) { e = kqT([[a, 'x'], [c, '']]); why = 'There is no x² term; the highest power of x is 1.'; }
    else if (t === 2) { e = `${kqT([[a, 'x²']])} ${b < 0 ? '−' : '+'} ${fr(Math.abs(b), 'x')}`; why = 'There is a variable x in the denominator (power −1).'; }
    else if (t === 3) { e = kqT([[a, 'x²'], [b, 'y'], [c, '']]); why = 'There are two variables, x and y.'; }
    else { e = `${kqT([[a, 'x²']])} ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}${rt('x')}`; why = `The power of x in ${rt('x')} is ${fr(1, 2)}, not a whole number.`; }
  }
  const ans = ok ? `Ya. ${why}` : `No. ${why}`;
  return GEN_LQ('kenal', { e, ok, why, ans, work: [why] });
};
KQ.abc = r => {
  const a = r.n(-6, 6), b = r.n(-9, 9), c = r.i(-9, 9);
  const order = r.p([[0, 1, 2], [2, 1, 0], [1, 0, 2], [2, 0, 1], [1, 2, 0], [0, 1, 2]]), terms = [[a, 'x²'], [b, 'x'], [c, '']];
  const e = kqT(order.map(i => terms[i])), std = kqPoly(a, b, c);
  const ans = `a = ${fmt(a)}, b = ${fmt(b)}, c = ${fmt(c)}`;
  const work = (e === std ? [] : [`Arrange in descending powers: ${std}`]).concat(['Compare with ax² + bx + c; the sign in front of each term is taken together.', ans]);
  return GEN_LQ('abc', { e, b, ans, work });
};
KQ.nilaiF = r => {
  const a = r.n(-4, 4), b = r.i(-8, 8), c = r.i(-9, 9), t = r.n(-4, 4), v = kqVal(a, b, c, t);
  const e = kqPoly(a, b, c);
  return GEN_LQ('nilaiF', { e, t, ans: fmt(v), work: [`f(${fmt(t)}) = ${kqSub(a, b, c, t)}`, `= ${kqSubV(a, b, c, t)}`, `= ${fmt(v)}`] });
};
KQ.bentuk = r => {
  const a = r.n(-5, 5), b = r.i(-9, 9), c = r.n(-9, 9), order = r.p([[0, 1, 2], [2, 1, 0], [1, 0, 2], [2, 0, 1]]), terms = [[a, 'x²'], [b, 'x'], [c, '']];
  const e = kqT(order.map(i => terms[i])), ans = `${kqShape(a)}-shaped; has a ${kqTp(a)} point`;
  const fig = kqGraf(a, b, c, { label: 'Sketch of the shape of the graph' });
  return GEN_LQ('bentuk', { e, a, ans, work: [`Coefficient of x², a = ${fmt(a)} ${a > 0 ? '> 0' : '< 0'}.`, a > 0 ? 'a > 0: the graph is ∪-shaped and has a minimum point.' : 'a < 0: the graph is ∩-shaped and has a maximum point.'] }, { figAns: fig });
};
function kqVtx(r, as, hr) {
  let a, h, k, b, c; do { a = r.p(as); h = r.i(-hr, hr); k = r.i(-8, 8); b = -2 * a * h; c = k + a * h * h; } while (!h || Math.abs(c) > 20 || Math.abs(b) > 16);
  return { a, h, k, b, c };
}
KQ.paksi = r => {
  const { a, h, k, b, c } = kqVtx(r, [1, 1, 2, -1, -2, 3, -3], 4), tp = kqTp(a), e = kqPoly(a, b, c);
  const ans = `Axis of symmetry x = ${fmt(h)}; ${tp} point (${fmt(h)}, ${fmt(k)})`;
  const work = [`a = ${fmt(a)}, b = ${fmt(b)}`, `x = −${fr('b', '2a')} = ${fr(`−(${fmt(b)})`, `2 × ${par(a)}`)} = ${fmt(h)}`, `f(${fmt(h)}) = ${kqSub(a, b, c, h)} = ${fmt(k)}`, `a ${a > 0 ? '> 0' : '< 0'}, so (${fmt(h)}, ${fmt(k)}) is the ${tp} point.`];
  const figAns = kqGraf(a, b, c, { vl: [{ x: h, l: `x = ${fmt(h)}` }], pts: [{ x: h, y: k, l: `(${fmt(h)}, ${fmt(k)})`, at: a > 0 ? 's' : 'n' }] });
  return GEN_LQ('paksi', { e, tp, h, k, ans, work }, { figAns });
};
KQ.banyakSatu = r => {
  const { a, h, b, c } = kqVtx(r, [1, 1, -1, 2], 3);
  let t; do { t = r.i(h - 4, h + 4); } while (t === h);
  const t2 = 2 * h - t, v = kqVal(a, b, c, t), e = kqPoly(a, b, c);
  const work = [`f(${fmt(t)}) = ${kqSub(a, b, c, t)} = ${fmt(v)}`, `Axis of symmetry: x = ${fr(`−(${fmt(b)})`, `2 × ${par(a)}`)} = ${fmt(h)}`, `${fmt(t)} is ${Math.abs(t - h)} units from the axis of symmetry, so the other value of x = ${fmt(h)} ${t2 > h ? '+' : '−'} ${Math.abs(t - h)} = ${fmt(t2)}`, `Check: f(${fmt(t2)}) = ${kqSub(a, b, c, t2)} = ${fmt(kqVal(a, b, c, t2))}`, 'Two values of x have the same image: a many-to-one relation.'];
  return GEN_LQ('banyakSatu', { e, t, t2, v, ans: `x = ${fmt(t2)}`, work });
};
KQ.grafBaca = r => {
  let a, h, k; do { a = r.p([1, -1, 1, -1, 2, -2]); h = r.i(-3, 3); k = r.i(-5, 5); } while (Math.abs(k) < 1 || (a > 0 && k > 3) || (a < 0 && k < -3));
  const b = -2 * a * h, c = k + a * h * h, tp = kqTp(a);
  const fig = kqGraf(a, b, c, { label: 'Graph of a quadratic function' });
  const figAns = kqGraf(a, b, c, { vl: [{ x: h, l: `x = ${fmt(h)}` }], pts: [{ x: h, y: k, l: `(${fmt(h)}, ${fmt(k)})`, at: a > 0 ? 's' : 'n' }] });
  return GEN_LQ('grafBaca', { tp, ans: `Axis of symmetry x = ${fmt(h)}; ${tp} point (${fmt(h)}, ${fmt(k)})`, work: [`The graph is ${kqShape(a)}-shaped, so the graph has a ${tp} point.`, `The ${tp} point is (${fmt(h)}, ${fmt(k)}).`, `The axis of symmetry is the vertical line that passes through the point: x = ${fmt(h)}.`] }, { fig, figAns });
};
KQ.k111 = r => {
  const p1 = kqVtx(r, [1, 2, -1, -2, 3], 3), v1 = Object.assign(p1, { e: kqPoly(p1.a, p1.b, p1.c) });
  let h, k; do { h = r.n(-4, 4); k = r.i(-9, 6); } while (h * h + k === 0);
  const v2 = { h, k, p: -2 * h, q: k + h * h };
  let v3; do { const hh = r.i(-3, 3), d = r.i(1, 4), kk = r.i(-8, 2); v3 = { h: hh, x1: hh - d, x2: hh + d, k: kk, b: -2 * hh, c: kk + hh * hh, m: kk + d * d }; } while (!v3.b || !v3.c);
  let v4; do { const a = r.p([1, 2, 3, -1, -2]), hh = r.n(-3, 3), kk = r.i(-9, 9); v4 = { a, h: hh, k: kk, b: -2 * a * hh, c: kk + a * hh * hh }; } while (!v4.c);
  return GEN_LQ('k111', { v1, v2, v3, v4 });
};

/* ---------- 1.1.3 ---------- */
const KQAV = [.5, 1, 2, 3, 4, 5];
KQ.kesanA = (r, k) => {
  let a1, a2; do { a1 = r.p(KQAV) * (r.f() < .7 ? 1 : -1); a2 = r.p(KQAV) * (r.f() < .7 ? 1 : -1); } while (Math.abs(a1) === Math.abs(a2));
  const b = r.p([0, 0, r.n(-6, 6)]), c = r.i(-6, 6), wide = k == null ? r.f() < .5 : k % 2 === 1, w = wide ? 'wider' : 'narrower';
  const e1 = kqPolyA(a1, b, c), e2 = kqPolyA(a2, b, c), fNarrow = Math.abs(a1) > Math.abs(a2), pickF = wide ? !fNarrow : fNarrow;
  const nm = pickF ? 'f' : 'g', other = pickF ? 'g' : 'f', aa = pickF ? a1 : a2, ab = pickF ? a2 : a1;
  const ans = `The graph of ${nm}, because the value of a (ignore the sign) ${kqAbsA(aa)} ${wide ? '<' : '>'} ${kqAbsA(ab)}`;
  const narrowName = fNarrow ? 'f' : 'g';
  return GEN_LQ('kesanA', { e1, e2, w, other, ans, work: [`Coefficient of x²: f → ${kqAv(a1)}, g → ${kqAv(a2)}`, `Ignore the sign: ${kqAbsA(a1)} and ${kqAbsA(a2)}.`, `The larger the value of a (ignore the sign), the narrower the graph. So the graph of ${narrowName} is narrower and the graph of ${narrowName === 'f' ? 'g' : 'f'} is wider.`] }, {});
};
KQ.kesanC = r => {
  const a = r.n(-3, 3), b = r.i(-6, 6), c1 = r.i(-8, 8); let c2; do { c2 = r.i(-8, 8); } while (c2 === c1);
  const d = c2 - c1, e1 = kqPoly(a, b, c1), e2 = kqPoly(a, b, c2);
  const ans = `The graph moves ${Math.abs(d)} units ${d > 0 ? 'up' : 'down'}; the y-intercept changes from ${fmt(c1)} to ${fmt(c2)}`;
  const box = kqBox(a, b, Math.min(c1, c2)), box2 = kqBox(a, b, Math.max(c1, c2));
  const figAns = kqPlot({ x0: box.x0, x1: box.x1, y0: Math.min(box.y0, box2.y0), y1: Math.max(box.y1, box2.y1), fns: [{ f: x => a * x * x + b * x + c1, c: 'mu', dash: true }, { f: x => a * x * x + b * x + c2, c: 'tr', w: 4 }], pts: [{ x: 0, y: c1, c: 'mu' }, { x: 0, y: c2, c: 'pu' }], label: 'Original graph (dashed) and new graph' });
  return GEN_LQ('kesanC', { e1, e2, c1, c2, d, ans, work: [`Only c changes: ${fmt(c1)} → ${fmt(c2)} (${d > 0 ? 'increases by' : 'decreases by'} ${Math.abs(d)}).`, `y-intercept = c, so the graph moves ${Math.abs(d)} units ${d > 0 ? 'up' : 'down'}.`, 'a and b do not change, so the shape and the axis of symmetry remain.'] }, { figAns });
};
KQ.tandaA = r => {
  const a1 = r.p(KQAV) * (r.f() < .5 ? 1 : -1), a2 = -Math.sign(a1) * r.p(KQAV);
  const b = r.p([0, r.n(-5, 5)]), c = r.i(-6, 6), e1 = kqPolyA(a1, b, c), e2 = kqPolyA(a2, b, c);
  const wd = Math.abs(a2) > Math.abs(a1) ? 'narrower' : Math.abs(a2) < Math.abs(a1) ? 'wider' : 'the same width';
  const ans = `The shape of the graph changes from ${kqShape(a1)} to ${kqShape(a2)} (the ${kqTp(a1)} point becomes a ${kqTp(a2)} point); the new graph is ${wd}`;
  const wg = wd === 'narrower' ? 'g is narrower' : wd === 'wider' ? 'g is wider' : 'both graphs have the same width';
  const ans2 = `f is ${kqShape(a1)}-shaped (${kqTp(a1)} point), g is ${kqShape(a2)}-shaped (${kqTp(a2)} point); ${wg}`;
  return GEN_LQ('tandaA', { e1, e2, a2: kqAv(a2), ans, ans2, work: [`a: ${kqAv(a1)} → ${kqAv(a2)}; the sign of a changes.`, `${a2 > 0 ? 'a > 0: ∪-shaped, minimum point' : 'a < 0: ∩-shaped, maximum point'}.`, `Ignore the sign: ${kqAbsA(a1)} → ${kqAbsA(a2)}, so the graph is ${wd}.`] });
};
KQ.bs = (r, k) => { const [s, ok, why] = k == null ? r.p(KQBS) : KQBS[k % KQBS.length]; return GEN_LQ('bs', { s, ok, work: [why] }); };
KQ.kesanB = r => {
  let a, h1, h2; do { a = r.p([1, 1, -1, 2]); h1 = r.i(-3, 3); h2 = r.i(-3, 3); } while (h1 === h2);
  const b1 = -2 * a * h1, b2 = -2 * a * h2, c = r.i(-6, 6), e1 = kqPoly(a, b1, c), e2 = kqPoly(a, b2, c), d = h2 - h1;
  const ans = `The axis of symmetry shifts from x = ${fmt(h1)} to x = ${fmt(h2)} (${Math.abs(d)} units to the ${d > 0 ? 'right' : 'left'}); the shape and the y-intercept (${fmt(c)}) do not change`;
  const figAns = kqPlot(Object.assign(kqBox(a, Math.abs(b1) > Math.abs(b2) ? b1 : b2, c, [h1, h2]), { fns: [{ f: x => a * x * x + b1 * x + c, c: 'mu', dash: true }, { f: x => a * x * x + b2 * x + c, c: 'tr', w: 4 }], vl: [{ x: h1, c: 'mu' }, { x: h2, c: 'pu', l: `x = ${fmt(h2)}` }], label: 'Original graph and new graph with their axes of symmetry' }));
  return GEN_LQ('kesanB', { e1, e2, b1, b2, h2: [h2, 1], ans, work: [`f: x = ${fr(`−(${fmt(b1)})`, `2 × ${par(a)}`)} = ${fmt(h1)}`, `New: x = ${fr(`−(${fmt(b2)})`, `2 × ${par(a)}`)} = ${fmt(h2)}`, `Changing b only shifts the axis of symmetry; a and c do not change.`] }, { figAns });
};
KQ.tandaRajah = r => {
  let a, h, k, c; do { a = r.p([1, -1, .5, -.5]); h = r.n(-3, 3); k = r.i(-5, 5); c = k + a * h * h; } while (!Number.isInteger(c) || !c || Math.abs(c) > 8 || (a > 0 && k >= c) || (a < 0 && k <= c) || !k);
  const b = -2 * a * h, sb = b > 0 ? 'positive' : 'negative';
  const fig = kqGraf(a, b, c, { xs: [h], pts: [{ x: 0, y: c, c: 'pu' }] });
  const ans = `a ${a > 0 ? 'positive' : 'negative'}; c = ${fmt(c)}; b ${sb}`;
  return GEN_LQ('tandaRajah', { ans, work: [`The graph is ${kqShape(a)}-shaped, so a is ${a > 0 ? 'positive' : 'negative'}.`, `The graph cuts the y-axis at ${fmt(c)}, so c = ${fmt(c)}.`, `The axis of symmetry x = ${fmt(h)} is ${kqSide(h)}, so a and b have ${h < 0 ? 'the same sign' : 'different signs'}: b is ${sb}.`] }, { fig });
};
KQ.fungsiBaru = r => {
  const a = r.n(-4, 4), b = r.i(-7, 7), c = r.i(-8, 8); let d; do { d = r.n(-6, 6); } while (Math.abs(c + d) > 12);
  const e1 = kqPoly(a, b, c), ans = `g(x) = ${kqPoly(a, b, c + d)}`, wrong = b + d === 0 ? kqPoly(a + d, b, c) : kqPoly(a, b + d, c);
  return GEN_LQ('fungsiBaru', { e1, d, c2: c + d, wrong, ans, work: [`Moving ${Math.abs(d)} units ${d > 0 ? 'up' : 'down'} changes the y-intercept: c = ${fmt(c)} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${fmt(c + d)}.`, 'a and b do not change.', ans] });
};
KQ.k113 = r => {
  let v1; do { const h = r.n(-4, 4), k = r.i(-9, -1); v1 = { h, k, b: -2 * h, c: k + h * h, c2: h * h }; } while (!v1.c);
  const bb = 2 * r.n(-4, 4), c = r.n(-8, 8);
  const v2 = { b: bb, c, e1: kqPoly(1, bb, c), e2: kqPoly(-1, bb, c), h1: -bb / 2, h2: bb / 2 };
  const a3 = r.p([1, 2, 3]), h3 = r.n(-3, 3), b3 = -2 * a3 * h3, c3 = r.n(-9, 9);
  const v3 = { a: a3, b: b3, c: c3, h: h3, e1: kqPoly(a3, b3, c3), e2: kqPoly(a3, -b3, c3) };
  const h4 = r.i(1, 4); let x1; do { x1 = r.i(-2, 5); } while (x1 === h4);
  const y1 = r.i(-6, 8), c4 = y1 + x1 * x1 - 2 * h4 * x1;
  const v4 = { h: h4, x1, y1, c: c4, k: h4 * h4 + c4, d: r.i(2, 6) };
  return GEN_LQ('k113', { v1, v2, v3, v4 });
};

/* ---------- 1.1.4 ---------- */
KQ.bentukAm = r => {
  const t = r.i(0, 4); let eq, A, B, C, ex;
  if (t === 0) { const p = r.n(-7, 7), q = r.n(2, 30); eq = `x(${kqT([[1, 'x'], [p, '']])}) = ${q}`; A = 1; B = p; C = -q; ex = `Expand: ${kqPoly(1, p, 0)} = ${q}`; }
  else if (t === 1) { const p = r.n(-5, 5); let q; do { q = r.i(1, 20); } while (q === p * p); eq = `(${kqT([[1, 'x'], [p, '']])})² = ${q}`; A = 1; B = 2 * p; C = p * p - q; ex = `Expand: ${kqPoly(1, 2 * p, p * p)} = ${q}`; }
  else if (t === 2) { const a = r.i(2, 5), b = r.n(-9, 9), c = r.n(-9, 9); eq = `${a}x² = ${kqT([[b, 'x'], [c, '']])}`; A = a; B = -b; C = -c; ex = 'Move all the terms to the left-hand side and change their signs.'; }
  else if (t === 3) { const p = r.n(-6, 6), q = r.n(-6, 6); let v; do { v = r.n(-12, 12); } while (v === p * q); eq = `(${kqT([[1, 'x'], [p, '']])})(${kqT([[1, 'x'], [q, '']])}) = ${fmt(v)}`; A = 1; B = p + q; C = p * q - v; ex = `Expand: ${kqPoly(1, p + q, p * q)} = ${fmt(v)}`; }
  else { const p = r.i(2, 9), q = r.n(-9, 9); eq = `x(${p} − x) = ${fmt(q)}`; A = 1; B = -p; C = q; ex = `Expand: ${kqT([[p, 'x'], [-1, 'x²']])} = ${fmt(q)}; move all the terms to the right-hand side so that a is positive.`; }
  const ans = `${kqPoly(A, B, C)} = 0`, wrong = C ? `${kqPoly(A, B, -C)} = 0` : `${kqPoly(A, -B, C)} = 0`;
  return GEN_LQ('bentukAm', { eq, A, B, C, ans, wrong, work: [ex, ans] });
};
KQ.semakPunca = (r, k) => {
  let p, q; do { p = r.i(-7, 7); q = r.i(-7, 7); } while (p === q || (!p && !q));
  const a = r.p([1, 1, 1, 2, -1]), A = a, B = -a * (p + q), C = a * p * q, e = kqPoly(A, B, C);
  const ok = k == null ? r.f() < .5 : k % 2 === 0;
  let t; if (ok) t = r.p([p, q]); else { do { t = r.i(-6, 6); } while (t === p || t === q); }
  const v = kqVal(A, B, C, t);
  const ans = ok ? `Yes, x = ${fmt(t)} is a root because the result of the substitution is 0` : `No, because the result of the substitution is ${fmt(v)} ≠ 0`;
  return GEN_LQ('semakPunca', { e, t, ok, v, ans, work: [`Substitute x = ${fmt(t)}: ${kqSub(A, B, C, t)}`, `= ${kqSubV(A, B, C, t)}`, `= ${fmt(v)}${ok ? '' : ' ≠ 0'}`, ok ? `Hence ${fmt(t)} is a root.` : `Hence ${fmt(t)} is not a root.`] });
};
KQ.fungsiSituasi = r => {
  const t = r.i(0, 4); let sit, what, fn, poly, work;
  if (t === 0) { const p = r.i(2, 9); sit = `The length of a rectangle is ${p} cm more than its width, x cm.`; what = 'the area of the rectangle'; fn = 'L(x)'; poly = kqPoly(1, p, 0); work = [`Length = (x + ${p}) cm`, `L(x) = x(x + ${p})`, `= ${poly}`]; }
  else if (t === 1) { const p = r.i(1, 7); sit = `The length of a room is ${p} m less than twice its width, x m.`; what = 'the floor area of the room'; fn = 'L(x)'; poly = kqPoly(2, -p, 0); work = [`Length = (2x − ${p}) m`, `L(x) = x(2x − ${p})`, `= ${poly}`]; }
  else if (t === 2) { const p = r.i(1, 6); sit = `The side of a square plot is (x + ${p}) m.`; what = 'the area of the plot'; fn = 'L(x)'; poly = kqPoly(1, 2 * p, p * p); work = [`L(x) = (x + ${p})²`, `= (x + ${p})(x + ${p})`, `= ${poly}`]; }
  else if (t === 3) { const p = r.i(1, 8); sit = `The base of a triangle is 2x cm and its height is (x + ${p}) cm.`; what = 'the area of the triangle'; fn = 'L(x)'; poly = kqPoly(1, p, 0); work = [`L(x) = ${fr(1, 2)} × 2x × (x + ${p})`, `= x(x + ${p})`, `= ${poly}`]; }
  else { const m = r.p([10, 12, 15, 20]), n = r.p([6, 8, 9, 10]); sit = `A picture measuring ${m} cm × ${n} cm is placed in a frame with a width of x cm on each side.`; what = 'the total area of the picture and the frame'; fn = 'J(x)'; poly = kqPoly(4, 2 * (m + n), m * n); work = [`Overall measurements: (${m} + 2x) cm × (${n} + 2x) cm`, `J(x) = (${m} + 2x)(${n} + 2x)`, `= ${m * n} + ${2 * m}x + ${2 * n}x + 4x²`, `= ${poly}`]; }
  return GEN_LQ('fungsiSituasi', { sit, what, fn, poly, ans: `${fn} = ${poly}`, work });
};
KQ.puncaGraf = r => {
  let p, q; do { p = r.i(-5, 4); q = r.i(-4, 5); } while (q - p < 2 || q - p > 7 || !p || !q);
  const a = r.p([1, -1, 1]), B = -a * (p + q), C = a * p * q, ans = `x = ${fmt(p)} and x = ${fmt(q)}`;
  const fig = kqGraf(a, B, C, { xs: [p, q] });
  const figAns = kqGraf(a, B, C, { xs: [p, q], pts: [{ x: p, y: 0, c: 'pk', l: fmt(p), at: a > 0 ? 'nw' : 'sw' }, { x: q, y: 0, c: 'pk', l: fmt(q), at: a > 0 ? 'ne' : 'se' }] });
  return GEN_LQ('puncaGraf', { ans, work: [`The graph cuts the x-axis at x = ${fmt(p)} and x = ${fmt(q)}.`, 'At these points, y = f(x) = 0, so these values of x are the roots of f(x) = 0.'] }, { fig, figAns });
};
KQ.cariK = (r, k) => {
  let rr, s; do { rr = r.n(-6, 6); s = r.n(-6, 6); } while (rr === s || rr + s === 0);
  const t = k == null ? r.i(0, 1) : k % 2;
  if (t === 0) {   // x² + kx + c = 0, c diketahui
    const c = rr * s, kk = -(rr + s), e = `x² + kx ${c < 0 ? '−' : '+'} ${Math.abs(c)}`;
    return GEN_LQ('cariK', { e, r: rr, k: kk, s, ans: `k = ${fmt(kk)}`, work: [`Substitute x = ${fmt(rr)}: (${fmt(rr)})² + k(${fmt(rr)}) ${c < 0 ? '−' : '+'} ${Math.abs(c)} = 0`, `${fmt(rr * rr + c)} ${rr < 0 ? '−' : '+'} ${Math.abs(rr) === 1 ? '' : Math.abs(rr)}k = 0`, `k = ${fmt(kk)}`, `Check: ${kqPoly(1, kk, c)} = ${kqFac(rr)}${kqFac(s)}; the other root is ${fmt(s)}.`] });
  }
  const b = -(rr + s), kk = rr * s, e = `${kqPoly(1, b, 0)} + k`;
  return GEN_LQ('cariK', { e, r: rr, k: kk, s, ans: `k = ${fmt(kk)}`, work: [`Substitute x = ${fmt(rr)}: ${kqSub(1, b, 0, rr)} + k = 0`, `${fmt(rr * rr + b * rr)} + k = 0`, `k = ${fmt(kk)}`, `Check: ${kqPoly(1, b, kk)} = ${kqFac(rr)}${kqFac(s)}; the other root is ${fmt(s)}.`] });
};
KQ.bentukPers = r => {
  const t = r.i(0, 4); let sit, A, B, C, work;
  if (t === 0) { const p = r.i(2, 8), x = r.i(3, 12), q = x * (x + p); sit = `The length of a rectangle is (x + ${p}) cm and its width is x cm. Its area is ${q} cm².`; A = 1; B = p; C = -q; work = [`x(x + ${p}) = ${q}`, `x² + ${p}x = ${q}`]; }
  else if (t === 1) { const x = r.i(4, 20), q = x * (x + 1); sit = `The product of two consecutive positive integers is ${q}. Let the smaller number be x.`; A = 1; B = 1; C = -q; work = [`x(x + 1) = ${q}`, `x² + x = ${q}`]; }
  else if (t === 2) { const p = r.i(3, 6), s = r.i(1, 2), x = r.i(5, 10), q = (x + p) * (x - s); sit = `The side of a square is x cm. Its length is increased by ${p} cm and its width is decreased by ${s} cm to form a rectangle with an area of ${q} cm².`; A = 1; B = p - s; C = -p * s - q; work = [`(x + ${p})(x − ${s}) = ${q}`, `${kqPoly(1, p - s, -p * s)} = ${q}`]; }
  else if (t === 3) { const t1 = r.i(1, 2), t2 = r.i(3, 4), u = 5 * (t1 + t2), H = 5 * t1 * t2; sit = `The height of a ball, h m, after t seconds is h = −5t² + ${u}t. The ball is at a height of ${H} m. (Use the variable t.)`; A = 5; B = -u; C = H; work = [`−5t² + ${u}t = ${H}`, `Move all the terms to the right-hand side so that a is positive.`]; }
  else { const k = r.i(1, 4); sit = `The sides of a right-angled triangle are x cm and (x + ${k}) cm, whereas its hypotenuse is (x + ${2 * k}) cm.`; A = 1; B = -2 * k; C = -3 * k * k; work = [`x² + (x + ${k})² = (x + ${2 * k})²`, `2x² + ${2 * k}x + ${k * k} = x² + ${4 * k}x + ${4 * k * k}`]; }
  const v = t === 3 ? 't' : 'x', ans = `${kqPoly(A, B, C, v)} = 0`;
  return GEN_LQ('bentukPers', { sit, ans, work: work.concat([ans]) });
};
KQ.k114 = r => {
  const p = r.i(2, 6), rr = r.i(3, 9), v1 = { p, r: rr, q: rr * (rr + p), s: -(rr + p) };
  const r2 = r.n(-5, 5), v2 = { r: r2, p: -(2 * r2 + 1) };
  let a3, b3; do { a3 = r.n(-6, 6); b3 = r.n(-6, 6); } while (a3 === b3);
  const v3 = { r: Math.min(a3, b3), s: Math.max(a3, b3), b: -(a3 + b3), c: a3 * b3, hs: kqFr(a3 + b3, 2) };
  const r4 = r.i(3, 12), v4 = { r: r4, q: r4 * r4 + (r4 + 1) ** 2 };
  return GEN_LQ('k114', { v1, v2, v3, v4 });
};

/* ---------- 1.1.6 ---------- */
KQ.faktorA1 = r => {
  let p, q; do { p = r.n(-9, 9); q = r.n(-9, 9); } while (p === q || p + q === 0 || Math.abs(p * q) > 60);
  const B = -(p + q), C = p * q, e = kqPoly(1, B, C), ans = kqOrI(p, q);
  return GEN_LQ('faktorA1', { e, p, q, ans, work: [`Find two numbers with a product of ${fmt(C)} and a sum of ${fmt(B)}: ${fmt(-p)} and ${fmt(-q)}.`, `${kqFac(p)}${kqFac(q)} = 0`, `${kqFac(p).replace(/[()]/g, '')} = 0 or ${kqFac(q).replace(/[()]/g, '')} = 0`, ans] });
};
KQ.faktorSepunya = r => {
  const a = r.p([1, 2, 3, 4, 5, -1, -2]); let b; do { b = r.n(-12, 12); } while (Math.abs(b) === Math.abs(a));
  const form = r.f() < .6, eq = form ? `${kqPoly(a, b, 0)} = 0` : `${kqT([[a, 'x²']])} = ${kqT([[-b, 'x']])}`;
  const rtv = kqFr(-b, a), g = kqGcd(a, b) * Math.sign(a), ans = `x = 0 or x = ${rtv}`;
  const inner = kqT([[a / g, 'x'], [b / g, '']]);
  const sorted = kqOr([[0, 1], [-b, a]]);
  return GEN_LQ('faktorSepunya', { eq, r: rtv, ans: sorted, work: (form ? [] : [`General form: ${kqPoly(a, b, 0)} = 0`]).concat([`Common factor ${g === 1 ? '' : g === -1 ? '−' : fmt(g)}x: ${g === 1 ? '' : g === -1 ? '−' : fmt(g)}x(${inner}) = 0`, `x = 0 or ${inner} = 0`, sorted]) });
};
KQ.bezaKD = r => {
  const t = r.i(0, 2); let eq, n, m, work;
  if (t === 0) { m = r.i(2, 12); n = 1; eq = `x² − ${m * m} = 0`; work = [`x² − ${m}² = 0`, `(x − ${m})(x + ${m}) = 0`]; }
  else if (t === 1) { do { n = r.i(2, 5); m = r.i(1, 9); } while (kqGcd(n, m) !== 1); eq = `${n * n}x² − ${m * m} = 0`; work = [`(${n}x)² − ${m}² = 0`, `(${n}x − ${m})(${n}x + ${m}) = 0`]; }
  else { const k = r.i(2, 5); m = r.i(2, 6); n = 1; eq = `${k}x² − ${k * m * m} = 0`; work = [`Common factor ${k}: ${k}(x² − ${m * m}) = 0`, `${k}(x − ${m})(x + ${m}) = 0`]; }
  const pos = kqFr(m, n), ans = `x = ${kqFr(-m, n)} or x = ${pos}`;
  return GEN_LQ('bezaKD', { eq, pos, ans, work: work.concat([ans]) });
};
KQ.faktorA = r => {
  let u, v, s; do { u = r.p([2, 3, 2, 5]); v = r.n(-7, 7); s = r.n(-5, 5); } while (kqGcd(u, v) !== 1 || v === u * s);
  const A = u, B = -(u * s + v), C = v * s, e = kqPoly(A, B, C), ans = kqOr([[v, u], [s, 1]]);
  return GEN_LQ('faktorA', { e, ans, work: [`a = ${A}, c = ${fmt(C)}: use the cross method (${u}x and x; ${fmt(-v)} and ${fmt(-s)}).`, `Check the middle term: ${u}x × ${par(-s)} + x × ${par(-v)} = ${fmt(B)}x ✓`, `${kqFacA(u, v)}${kqFac(s)} = 0`, ans] });
};
KQ.susun = r => {
  let p, q; do { p = r.n(-7, 7); q = r.n(-7, 7); } while (p === q || p + q === 0);
  const S = p + q, Pr = p * q, t = r.i(0, 3); let eq, work = [];
  if (t === 0) { eq = `x(${kqT([[1, 'x'], [-S, '']])}) = ${fmt(-Pr)}`; work.push(`Expand: ${kqPoly(1, -S, 0)} = ${fmt(-Pr)}`); }
  else if (t === 1) { eq = `x² = ${kqT([[S, 'x'], [-Pr, '']])}`; work.push('Move all the terms to the left-hand side.'); }
  else if (t === 2) { let m, n, R; do { m = r.n(-4, 4); n = -S - m; R = m * n - Pr; } while (!R || !n); eq = `(${kqT([[1, 'x'], [m, '']])})(${kqT([[1, 'x'], [n, '']])}) = ${fmt(R)}`; work.push(`Expand: ${kqPoly(1, m + n, m * n)} = ${fmt(R)}`); }
  else { eq = `${kqT([[1, 'x²'], [Pr, '']])} = ${kqT([[S, 'x']])}`; work.push(`Move ${kqT([[S, 'x']])} to the left-hand side.`); }
  const ans = kqOrI(p, q);
  return GEN_LQ('susun', { eq, ans, work: work.concat([`General form: ${kqPoly(1, -S, Pr)} = 0`, `${kqFac(p)}${kqFac(q)} = 0`, ans]) });
};
KQ.lakar = r => {
  let p, q; do { p = r.i(-6, 3); q = r.i(-2, 6); } while (q - p < 2 || (p + q) % 2 || q - p > 8 || !p || !q);
  const a = r.p([1, 1, -1]), B = -a * (p + q), C = a * p * q, h = (p + q) / 2, k = kqVal(a, B, C, h), tp = kqTp(a), e = kqPoly(a, B, C);
  const figAns = kqGraf(a, B, C, { xs: [p, q], nums: false, vl: [{ x: h, l: `x = ${fmt(h)}` }], pts: [{ x: p, y: 0, c: 'pk', l: fmt(p), at: a > 0 ? 'nw' : 'sw' }, { x: q, y: 0, c: 'pk', l: fmt(q), at: a > 0 ? 'ne' : 'se' }, { x: 0, y: C, c: 'pu', l: fmt(C), at: h > 0 ? 'w' : 'e' }, { x: h, y: k, l: `(${fmt(h)}, ${fmt(k)})`, at: a > 0 ? 's' : 'n' }], label: `Sketch of the graph of y = ${e}` });
  const ans = `${kqShape(a)}-shaped; x-intercepts ${fmt(p)} and ${fmt(q)}; y-intercept ${fmt(C)}; axis of symmetry x = ${fmt(h)}; ${tp} point (${fmt(h)}, ${fmt(k)})`;
  const v = GEN_LQ('lakar', { e, tp, ans, work: [`a = ${fmt(a)} ${a > 0 ? '> 0: ∪-shaped' : '< 0: ∩-shaped'}; y-intercept = ${fmt(C)}`, `${e} = 0 → ${a < 0 ? '−' : ''}${kqFac(p)}${kqFac(q)} = 0 → x = ${fmt(p)} or x = ${fmt(q)}`, `Axis of symmetry: x = (${fmt(p)} + ${par(q)}) ÷ 2 = ${fmt(h)}`, `f(${fmt(h)}) = ${fmt(k)} → ${tp} point (${fmt(h)}, ${fmt(k)})`] }, { fig: kqBlank(), figAns });
  return Object.assign(v, { kind: 'lukis' });
};
KQ.k116 = r => {
  const p = r.i(2, 9), rr = r.i(4, 15), v1 = { p, r: rr, q: rr * (rr + p) };
  const t1 = r.i(1, 2), t2 = r.i(3, 5), u = 5 * (t1 + t2), tm = (t1 + t2) / 2;
  const v2 = { t1, t2, u, H: 5 * t1 * t2, tm: String(tm).replace('-', '−'), hm: String(-5 * tm * tm + u * tm), tl: u / 5 };
  const v3 = { k: r.i(1, 5) };
  const m = r.p([6, 8, 10, 12]), n = r.p([4, 6, 8]), x = r.i(1, 3), A = (m + 2 * x) * (n + 2 * x);
  const v4 = { m, n, r: x, A, C: (A - m * n) / 2 };
  return GEN_LQ('k116', { v1, v2, v3, v4 });
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '1.1.1': {
    m: [() => KQ.kenal(kqRG), () => KQ.abc(kqRG), () => KQ.nilaiF(kqRG), () => KQ.bentuk(kqRG)],
    s: [() => KQ.paksi(kqRG), () => KQ.paksi(kqRG), () => KQ.banyakSatu(kqRG), () => KQ.grafBaca(kqRG)],
    k: [() => KQ.k111(kqRG)]
  },
  '1.1.3': {
    m: [() => KQ.kesanA(kqRG), () => KQ.kesanC(kqRG), () => KQ.tandaA(kqRG), () => KQ.bs(kqRG)],
    s: [() => KQ.kesanB(kqRG), () => KQ.tandaRajah(kqRG), () => KQ.fungsiBaru(kqRG)],
    k: [() => KQ.k113(kqRG)]
  },
  '1.1.4': {
    m: [() => KQ.bentukAm(kqRG), () => KQ.semakPunca(kqRG), () => KQ.fungsiSituasi(kqRG), () => KQ.puncaGraf(kqRG)],
    s: [() => KQ.cariK(kqRG), () => KQ.bentukPers(kqRG)],
    k: [() => KQ.k114(kqRG)]
  },
  '1.1.6': {
    m: [() => KQ.faktorA1(kqRG), () => KQ.faktorA1(kqRG), () => KQ.faktorSepunya(kqRG), () => KQ.bezaKD(kqRG)],
    s: [() => KQ.faktorA(kqRG), () => KQ.susun(kqRG), () => KQ.lakar(kqRG)],
    k: [() => KQ.k116(kqRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
// 1.1.1
WG.kenal = i => KQ.kenal(kqRW, i);
WG.abc = () => KQ.abc(kqRW);
WG.nilaiF = () => KQ.nilaiF(kqRW);
WG.bentuk = () => KQ.bentuk(kqRW);
WG.paksi = () => KQ.paksi(kqRW);
WG.banyakSatu = () => KQ.banyakSatu(kqRW);
WG.grafBaca = () => KQ.grafBaca(kqRW);
WG.k111 = () => KQ.k111(kqRW);
// 1.1.3
WG.kesanA = i => KQ.kesanA(kqRW, i);
WG.kesanC = () => KQ.kesanC(kqRW);
WG.tandaA = () => KQ.tandaA(kqRW);
WG.bs = i => KQ.bs(kqRW, [0, 3, 6, 9][i % 4] + wri(0, 1) * [1, 1, 1, -1][i % 4]);
WG.kesanB = () => KQ.kesanB(kqRW);
WG.tandaRajah = () => KQ.tandaRajah(kqRW);
WG.fungsiBaru = () => KQ.fungsiBaru(kqRW);
WG.k113 = () => KQ.k113(kqRW);
// 1.1.4
WG.bentukAm = () => KQ.bentukAm(kqRW);
WG.semakPunca = i => KQ.semakPunca(kqRW, i);
WG.fungsiSituasi = () => KQ.fungsiSituasi(kqRW);
WG.puncaGraf = () => KQ.puncaGraf(kqRW);
WG.cariK = i => KQ.cariK(kqRW, i);
WG.bentukPers = () => KQ.bentukPers(kqRW);
WG.k114 = () => KQ.k114(kqRW);
// 1.1.6
WG.faktorA1 = () => KQ.faktorA1(kqRW);
WG.faktorSepunya = () => KQ.faktorSepunya(kqRW);
WG.bezaKD = () => KQ.bezaKD(kqRW);
WG.faktorA = () => KQ.faktorA(kqRW);
WG.susun = () => KQ.susun(kqRW);
WG.lakar = () => KQ.lakar(kqRW);
WG.k116 = () => KQ.k116(kqRW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '1.1.1': [['m', 'kenal', 5], ['m', 'abc', 5], ['m', 'nilaiF', 4], ['m', 'bentuk', 4], ['s', 'paksi', 4], ['s', 'banyakSatu', 2], ['s', 'grafBaca', 3], ['k', 'k111', 3]],
  '1.1.3': [['m', 'kesanA', 5], ['m', 'kesanC', 5], ['m', 'tandaA', 4], ['m', 'bs', 4], ['s', 'kesanB', 3], ['s', 'tandaRajah', 3], ['s', 'fungsiBaru', 3], ['k', 'k113', 3]],
  '1.1.4': [['m', 'bentukAm', 5], ['m', 'semakPunca', 5], ['m', 'fungsiSituasi', 4], ['m', 'puncaGraf', 4], ['s', 'cariK', 4], ['s', 'bentukPers', 5], ['k', 'k114', 3]],
  '1.1.6': [['m', 'faktorA1', 8], ['m', 'faktorSepunya', 5], ['m', 'bezaKD', 5], ['s', 'faktorA', 3], ['s', 'susun', 3], ['s', 'lakar', 3], ['k', 'k116', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// pilihan unik: jawapan + calon salah (teks), ditambah pengisi jika kurang
function kqOpts(ans, cands, fill) {
  const seen = new Set([ans]), w = [];
  for (const c of shuffle(cands)) { if (c == null || seen.has(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 80; k++) { const c = fill(k); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const kqMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const kqNumFill = v => k => `x = ${fmt(v + (k % 2 ? 1 : -1) * Math.ceil(k / 2))}`;
const kqPairs = (p, q) => `x = ${fmt(Math.min(p, q))}, ${fmt(Math.max(p, q))}`;
const CQGEN = {
  bentuk: [
    () => {
      const a = nz(-5, 5), b = ri(-8, 8), c = nz(-9, 9), e = kqPoly(a, b, c), A = a > 0 ? '∪, minimum point' : '∩, maximum point';
      return kqMcq(`What is the shape of the graph of f(x) = ${e}?`, kqCard(`f(x) = ${e}`), kqOpts(A, ['∪, minimum point', '∩, maximum point', '∪, maximum point', '∩, minimum point'], k => `${k}`));
    },
    () => {
      const a = nz(-6, 6), b = nz(-9, 9), c = nz(-9, 9), ord = pick([[2, 1, 0], [1, 0, 2], [2, 0, 1]]), terms = [[a, 'x²'], [b, 'x'], [c, '']];
      const e = kqT(ord.map(i => terms[i])), which = pick(['a', 'b', 'c']), val = { a, b, c }[which];
      return kqMcq(`For ${e}, what is the value of <b>${which}</b> in the form ax² + bx + c?`, kqCard(e), kqOpts(fmt(val), [fmt(-val), fmt(a), fmt(b), fmt(c), fmt(-a), fmt(-c)], k => fmt(val + k + 1)));
    },
    () => {
      const a = pick([1, -1]), h = nz(-3, 3), k = a > 0 ? ri(-4, -1) : ri(1, 4), b = -2 * a * h, c = k + a * h * h, ok = `${a > 0 ? 'a > 0' : 'a < 0'}, c ${c > 0 ? '> 0' : c < 0 ? '< 0' : '= 0'}`;
      const fig = kqGraf(a, b, c, { xs: [h] });
      const all = ['a > 0, c > 0', 'a > 0, c < 0', 'a < 0, c > 0', 'a < 0, c < 0', 'a > 0, c = 0', 'a < 0, c = 0'];
      return kqMcq('The graph of y = ax² + bx + c is shown. Which is <b>true</b>?', fig, kqOpts(ok, all, k => all[k % 6]));
    }
  ],
  paksi: [
    () => {
      const h = nz(-5, 5), b = -2 * h, c = ri(-9, 9), e = kqPoly(1, b, c);
      return kqMcq(`What is the axis of symmetry of the graph of y = ${e}?`, kqCard(`y = ${e}`), kqOpts(`x = ${fmt(h)}`, [`x = ${fmt(-h)}`, `x = ${fmt(b)}`, `x = ${fmt(-b)}`, `x = ${fmt(c)}`], kqNumFill(h)));
    },
    () => {
      const { a, h, k, b, c } = kqVtx(kqRG, [1, -1, 2, -2], 4), e = kqPoly(a, b, c), tp = kqTp(a);
      return kqMcq(`The ${tp} point of the graph of f(x) = ${e} is`, kqCard(`f(x) = ${e}`), kqOpts(`(${fmt(h)}, ${fmt(k)})`, [`(${fmt(-h)}, ${fmt(k)})`, `(${fmt(h)}, ${fmt(c)})`, `(${fmt(-h)}, ${fmt(kqVal(a, b, c, -h))})`, `(${fmt(k)}, ${fmt(h)})`], kk => `(${fmt(h)}, ${fmt(k + kk)})`));
    },
    () => {
      const h = ri(-4, 4), d = ri(1, 4), y = ri(-6, 6), x1 = h - d, x2 = h + d;
      const fig = kqPlot({ x0: Math.min(x1, 0) - 1, x1: Math.max(x2, 0) + 1, y0: Math.min(y, 0) - 2, y1: Math.max(y, 0) + 2, pts: [{ x: x1, y, c: 'pk', l: `(${fmt(x1)}, ${fmt(y)})`, at: 'n' }, { x: x2, y, c: 'pk', l: `(${fmt(x2)}, ${fmt(y)})`, at: 'n' }], label: 'Two points on the graph with the same value of y' });
      return kqMcq(`The points (${fmt(x1)}, ${fmt(y)}) and (${fmt(x2)}, ${fmt(y)}) lie on the graph of a quadratic function. Its axis of symmetry is`, fig, kqOpts(`x = ${fmt(h)}`, [`x = ${fmt(y)}`, `x = ${fmt(d)}`, `x = ${fmt(x2 - x1)}`, `x = ${fmt(-h)}`], kqNumFill(h)));
    }
  ],
  kesan: [
    () => {
      const vals = shuffle(KQAV).slice(0, 4).map(v => v * (Math.random() < .3 ? -1 : 1)), big = vals.reduce((b, v, i) => (Math.abs(v) > Math.abs(vals[b]) ? i : b), 0);
      const fs = vals.map(v => `y = ${kqCa(v) === '' ? '' : kqCa(v)}x²`);
      const o = shuffle(fs);
      return { type: 'mcq', q: 'Which graph is the <b>narrowest</b>?', fig: kqPlot({ x0: -4, x1: 4, y0: -6, y1: 6, fns: vals.map((v, i) => ({ f: x => v * x * x, c: ['tr', 'pk', 'am', 'gr'][i], w: 3 })), label: 'Four graphs of y = ax²' }), opts: o, c: o.indexOf(fs[big]) };
    },
    () => {
      const a = pick([1, -1, 2]), b = ri(-5, 5), c1 = ri(-6, 6); let c2; do { c2 = ri(-6, 6); } while (c2 === c1);
      const d = c2 - c1, A = `${Math.abs(d)} units ${d > 0 ? 'up' : 'down'}`;
      return kqMcq(`The graph of y = ${kqPoly(a, b, c1)} changes to y = ${kqPoly(a, b, c2)}. The graph moves`, kqCard(`c: ${fmt(c1)} → ${fmt(c2)}`, 'a and b do not change'), kqOpts(A, [`${Math.abs(d)} units ${d > 0 ? 'down' : 'up'}`, `${Math.abs(d)} units to the right`, `${Math.abs(d)} units to the left`, `${Math.abs(c2)} units up`], k => `${Math.abs(d) + k} units ${d > 0 ? 'up' : 'down'}`));
    },
    () => {
      let h1, h2; do { h1 = ri(-3, 3); h2 = ri(-3, 3); } while (h1 === h2);
      const c = ri(-5, 5), b2 = -2 * h2;
      return kqMcq(`The value of b in y = ${kqPoly(1, -2 * h1, c)} is changed to ${fmt(b2)}. The new axis of symmetry is`, kqCard(`b: ${fmt(-2 * h1)} → ${fmt(b2)}`, 'a and c do not change'), kqOpts(`x = ${fmt(h2)}`, [`x = ${fmt(-h2)}`, `x = ${fmt(b2)}`, `x = ${fmt(h1)}`, `x = ${fmt(c)}`], kqNumFill(h2)));
    }
  ],
  punca: [
    () => {
      let p, q; do { p = nz(-7, 7); q = nz(-7, 7); } while (p === q);
      return kqMcq(`The roots of ${kqFac(p)}${kqFac(q)} = 0 are`, kqCard(`${kqFac(p)}${kqFac(q)} = 0`), kqOpts(kqPairs(p, q), [kqPairs(-p, -q), kqPairs(p, -q), kqPairs(-p, q), `x = ${fmt(p * q)}`], k => kqPairs(p + k, q)));
    },
    () => {
      let p, q; do { p = nz(-8, 8); q = nz(-8, 8); } while (p === q || p + q === 0);
      const e = kqPoly(1, -(p + q), p * q);
      return kqMcq(`Solve ${e} = 0.`, kqCard(`${e} = 0`), kqOpts(kqPairs(p, q), [kqPairs(-p, -q), kqPairs(p, -q), kqPairs(-p, q), kqPairs(p + q, p * q)], k => kqPairs(p + k, q - k)));
    },
    () => {
      let rr, s; do { rr = nz(-6, 6); s = nz(-6, 6); } while (rr === s || rr + s === 0);
      const c = rr * s, kk = -(rr + s), e = `x² + kx ${c < 0 ? '−' : '+'} ${Math.abs(c)} = 0`;
      return kqMcq(`Given ${fmt(rr)} is a root of ${e}. The value of k is`, kqCard(e, `root x = ${fmt(rr)}`), kqOpts(`k = ${fmt(kk)}`, [`k = ${fmt(-kk)}`, `k = ${fmt(s)}`, `k = ${fmt(rr)}`, `k = ${fmt(c)}`], k => `k = ${fmt(kk + (k % 2 ? 1 : -1) * Math.ceil(k / 2))}`));
    }
  ]
};
const CQT = { bentuk: 'Shapes & coefficients', paksi: 'Axis of symmetry & points', kesan: 'Effects of a, b, c', punca: 'Roots & factorisation' };
function kqCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.bentuk;
  // aras lebih tinggi kadang-kadang mengulang soalan aras lebih rendah supaya pelbagai
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['bentuk', 'bentuk', 'paksi', 'kesan', 'punca'] : Object.keys(CQT);
  return kqCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return kqCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
