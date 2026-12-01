'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py koordinat; jangan sunting dengan tangan. */
/* =================== KOORDINAT · SOALAN BAB 7 KOORDINAT (Tingkatan 2) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "ko" / "KO" supaya tidak bertembung dengan teras.

/* =================== pembantu nombor =================== */
const koN = v => { v = Math.round(v * 1000) / 1000; if (Object.is(v, -0)) v = 0; return fmt(v); };   // nombor kemas
const koPr = v => (v < 0 ? `(${koN(v)})` : koN(v));                                                 // kurungan bagi negatif
const koP = (x, y) => `(${koN(x)}, ${koN(y)})`;
const koSq = n => { const s = Math.round(Math.sqrt(n)); return s * s === n ? String(s) : `√${n}`; }; // √n atau nombor bulat
const ko2 = v => (Math.round(v * 100) / 100).toFixed(2);                                              // 2 tempat perpuluhan
const ko3 = v => (Math.floor(v * 1000) / 1000).toFixed(3);
// rawak: koRG untuk Latihan Kelas / games, koRW (berbenih) untuk Lembaran Kerja
const koRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random(), n: (a, b) => nz(a, b) };
const koRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR(), n: (a, b) => wnz(a, b) };
const koSg = r => (r.f() < .5 ? -1 : 1);
const koShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* =================== data bersama =================== */
const KOTRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]];
const KOTRI6 = [[3, 4, 5], [6, 8, 10]];                       // muat dalam grid −6 hingga 6
const KOHUR2 = [['A', 'B'], ['P', 'Q'], ['M', 'N'], ['R', 'S'], ['C', 'D'], ['E', 'F'], ['K', 'L'], ['G', 'H']];
const KOHURT = KOHUR2.filter(h => h[0] !== 'M');                // tanpa M (M = titik tengah)
const KOTEMPAT = [['School', 'S'], ['Mosque', 'M'], ['Market', 'P'], ['Clinic', 'K'], ['Park', 'T'], ['Hospital', 'H'], ['Fire station', 'B'], ['Library', 'L'], ['Bus station', 'E'], ['Hall', 'D']];
const KONAMA2 = [['Ali', 'Mei'], ['Siti', 'Ravi'], ['Hana', 'Daniel'], ['Aisyah', 'Kumar'], ['Farid', 'Ling']];
const KOBS1 = [
  ['The distance between two points is always positive.', true, 'Distance is a length, so its value is always positive.'],
  ['The distance between A(1, 2) and B(1, 7) is 5 units.', true, 'The x-coordinates are the same, so AB = 7 − 2 = 5 units.'],
  ['The formula for the distance between two points is derived from the Pythagoras theorem.', true, 'The distance is the hypotenuse of a right-angled triangle with sides (x₂ − x₁) and (y₂ − y₁).'],
  ['The distance between the points (0, 0) and (6, 8) is 10 units.', true, '√(6² + 8²) = √100 = 10 units.'],
  ['The distance between P(−3, 4) and Q(5, 4) is 2 units.', false, 'PQ = 5 − (−3) = 8 units.'],
  ['The distance AB is different from the distance BA.', false, 'Distance AB = distance BA.'],
  ['The distance between (0, 0) and (3, 4) is 7 units.', false, 'Distance = √(3² + 4²) = √25 = 5 units, not 3 + 4.'],
  ['(−5)² = −25', false, '(−5)² = (−5) × (−5) = 25.']
];
const KOBS2 = [
  ['The midpoint divides a straight line into two parts of equal length.', true, 'If M is the midpoint of AB, then AM = MB.'],
  ['The midpoint of (2, 6) and (8, 6) is (5, 6).', true, '(2 + 8) ÷ 2 = 5 and the y-coordinate stays 6.'],
  ['The x-coordinate of the midpoint is the average of the x-coordinates of the two end points.', true, 'x = (x₁ + x₂) ÷ 2.'],
  ['The midpoint of (1, 3) and (1, 9) lies on the line x = 1.', true, 'Midpoint = (1, 6), and the x-coordinate is 1.'],
  ['The midpoint of (−4, 1) and (6, 5) is (5, 2).', false, 'Midpoint = ((−4 + 6) ÷ 2, (1 + 5) ÷ 2) = (1, 3).'],
  ['The midpoint of (0, 0) and (6, 10) is (6, 10).', false, 'Midpoint = (6 ÷ 2, 10 ÷ 2) = (3, 5).'],
  ['The midpoint formula uses the difference of the coordinates.', false, 'The midpoint formula uses the sum of the coordinates divided by 2.'],
  ['The midpoint of the line AB always lies outside the line AB.', false, 'The midpoint lies on the line AB, in the middle of it.']
];
const KOBS3 = [
  ['The diagonals of a parallelogram bisect each other.', true, 'The midpoints of both diagonals are the same.'],
  ['The centre of a circle is the midpoint of its diameter.', true, 'The diameter passes through the centre, and the centre divides the diameter into two radii of equal length.'],
  ['To prove an isosceles triangle, show that two of its sides are equal in length.', true, 'An isosceles triangle has two sides of equal length.'],
  ['The perimeter of a triangle is the sum of the lengths of its three sides.', true, 'Perimeter = total length of all the sides.'],
  ['A rectangle with vertices (0, 0), (4, 0), (4, 3) and (0, 3) has a perimeter of 12 units.', false, 'Perimeter = 2(4 + 3) = 14 units.'],
  ['The triangle with vertices (0, 0), (6, 0) and (3, 4) is an equilateral triangle.', false, 'Its sides are 6, 5 and 5 units, so it is an isosceles triangle.'],
  ['The area of the rectangle with vertices (1, 1), (5, 1), (5, 3) and (1, 3) is 12 unit².', false, 'Area = 4 × 2 = 8 unit².'],
  ['The straight-line distance between two places on a map is not longer than the distance along a winding road.', true, 'A straight line is the shortest path between two points.']
];

/* =================== rajah =================== */
function koBox(xs, ys) {
  let x0 = Math.min(0, ...xs) - 1, x1 = Math.max(0, ...xs) + 1, y0 = Math.min(0, ...ys) - 1, y1 = Math.max(0, ...ys) + 1;
  while (x1 - x0 < 8) { x0--; if (x1 - x0 < 8) x1++; }
  while (y1 - y0 < 6) { y0--; if (y1 - y0 < 6) y1++; }
  return { x0: Math.floor(x0), x1: Math.ceil(x1), y0: Math.floor(y0), y1: Math.ceil(y1) };
}
// o = { pts:[[x,y,label,col]], segs:[[a,b,col,dash,w]], polys:[[pts,col]], texts:[[x,y,s,col,size]], label }
function koFig(o) {
  const xs = [], ys = [];
  (o.pts || []).forEach(p => { xs.push(p[0]); ys.push(p[1]); });
  (o.polys || []).forEach(([ps]) => ps.forEach(p => { xs.push(p[0]); ys.push(p[1]); }));
  const b = koBox(xs.length ? xs : [0], ys.length ? ys : [0]), items = [];
  (o.polys || []).forEach(([pts, c]) => items.push({ t: 'poly', pts, c: c || 'pa' }));
  (o.segs || []).forEach(([a, q, c, dash, w]) => items.push({ t: 'line', a, b: q, c: c || 'am', w: w || 4, dash }));
  (o.texts || []).forEach(([x, y, s, c, size]) => items.push({ t: 'text', x, y, s, c: c || 'tx', size: size || 16 }));
  (o.pts || []).forEach(([x, y, l, c]) => {
    const right = x > (b.x0 + b.x1) / 2, top = y >= b.y1 - .6;
    items.push({ t: 'pt', x, y, c: c || 'tx', l, dx: right ? -12 : 12, dy: top ? 28 : -12, anchor: right ? 'end' : 'start' });
  });
  return plot(Object.assign({}, b, { items, label: o.label || 'Cartesian plane' }));
}
// kaki mengufuk & mencancang (untuk figAns)
const koLegs = (x1, y1, x2, y2) => ({
  segs: [[[x1, y1], [x2, y1], 'pk', true, 3], [[x2, y1], [x2, y2], 'tr', true, 3]],
  texts: [[(x1 + x2) / 2, y1 + (y2 > y1 ? -.35 : .75), koN(Math.abs(x2 - x1)), 'pk', 17], [x2 + (x2 > x1 ? .55 : -.55), (y1 + y2) / 2, koN(Math.abs(y2 - y1)), 'tr', 17]]
});
function koTwo(A, B, x1, y1, x2, y2, o = {}) {
  const lab = (L, x, y) => (o.coords === false ? L : `${L}${koP(x, y)}`);
  const f = { pts: [[x1, y1, lab(A, x1, y1), 'am'], [x2, y2, lab(B, x2, y2), 'pk']], segs: [[[x1, y1], [x2, y2], 'am', false, 3.5]], texts: [], label: o.label || `Straight line ${A}${B}` };
  if (o.legs) { const g = koLegs(x1, y1, x2, y2); f.segs = f.segs.concat(g.segs); f.texts = f.texts.concat(g.texts); }
  if (o.mid) f.pts.push([(x1 + x2) / 2, (y1 + y2) / 2, o.mid === true ? 'M' : o.mid, 'gr']);
  return koFig(f);
}
// rajah games (gSvg teras, R = 6)
const KOR = 6;
const koIn = (...v) => v.every(t => Math.abs(t) <= KOR - .5);
const koGFig = (pts, segs, label, polys) => gSvg(KOR, (polys || []).map(([p, c]) => gPoly(p, c || 'pa')).join('') + (segs || []).map(([a, b, c, d]) => gLine(a, b, c || 'am', .13, d)).join('') + (pts || []).map(([x, y, c, l]) => gPt(x, y, c, l)).join(''), label || 'Cartesian plane');
const koGTxt = (x, y, t, c) => `<text x="${+x.toFixed(3)}" y="${+(-y).toFixed(3)}" font-size=".55" font-weight="700" text-anchor="middle" dominant-baseline="central" style="fill:var(--${c})">${t}</text>`;
const koGLegs = (x1, y1, x2, y2) => gLine([x1, y1], [x2, y1], 'pk', .09, true) + gLine([x2, y1], [x2, y2], 'tr', .09, true) + koGTxt((x1 + x2) / 2, y1 + (y2 > y1 ? -.45 : .45), koN(Math.abs(x2 - x1)), 'pk') + koGTxt(x2 + (x2 > x1 ? .55 : -.55), (y1 + y2) / 2, koN(Math.abs(y2 - y1)), 'tr');

/* =================== jalan kerja bersama =================== */
const koWJ = (L, x1, y1, x2, y2, unit = 'units') => {
  const dx = x2 - x1, dy = y2 - y1, s = dx * dx + dy * dy, r = koSq(s);
  const w = [`${L} = √((x₂ − x₁)² + (y₂ − y₁)²)`, `= √((${koN(x2)} − ${koPr(x1)})² + (${koN(y2)} − ${koPr(y1)})²)`, `= √(${koPr(dx)}² + ${koPr(dy)}²)`, `= √(${dx * dx} + ${dy * dy}) = √${s}`];
  w.push(r[0] === '√' ? `= ${ko3(Math.sqrt(s))}… ≈ ${ko2(Math.sqrt(s))} ${unit}` : `= ${r} ${unit}`);
  return w;
};
const koWM = (x1, y1, x2, y2) => [
  'Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2)',
  `= ((${koN(x1)} + ${koPr(x2)})/2, (${koN(y1)} + ${koPr(y2)})/2)`,
  `= (${koN(x1 + x2)}/2, ${koN(y1 + y2)}/2)`,
  `= ${koP((x1 + x2) / 2, (y1 + y2) / 2)}`
];
const koWH = (x1, y1, mx, my, L = 'B') => [
  `Let ${L}(x, y). Midpoint = ((${koN(x1)} + x)/2, (${koN(y1)} + y)/2) = ${koP(mx, my)}`,
  `${koN(x1)} + x = 2 × ${koPr(mx)} = ${koN(2 * mx)}, so x = ${koN(2 * mx - x1)}`,
  `${koN(y1)} + y = 2 × ${koPr(my)} = ${koN(2 * my)}, so y = ${koN(2 * my - y1)}`,
  `${L}${koP(2 * mx - x1, 2 * my - y1)}`
];

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 7.1 Jarak ---------- */
  jarakLurus: [
    ({ A, B, x1, y1, x2, y2 }) => ({ q: `Calculate the distance between the point ${A}${P(x1, y1)} and the point ${B}${P(x2, y2)}.` }),
    ({ A, B, x1, y1, x2, y2, dir }) => ({ q: `The points ${A}${P(x1, y1)} and ${B}${P(x2, y2)} lie on a ${dir} line. Find the length of ${A}${B}.` }),
    ({ A, B, x1, y1, x2, y2, d, work }) => ({ q: `An ant crawls straight from the point ${A}${P(x1, y1)} to the point ${B}${P(x2, y2)} on a Cartesian plane. Each unit represents 1 cm. What is the distance travelled by the ant?`, ans: `${d} cm`, work: work.concat([`Distance travelled = ${d} × 1 cm = ${d} cm`]) }),
    ({ A, B }) => ({ q: `The diagram below shows the straight line ${A}${B} on a Cartesian plane. Find the distance ${A}${B}.` }),
    ({ A, B, x1, y1, x2, y2, claim, ans, ax }) => { const N = vnama(); return Object.assign({ q: `${N} says the distance between ${A}${P(x1, y1)} and ${B}${P(x2, y2)} is ${claim} units. Is ${N} correct?` }, salah(N, ans, `${N} ignored the negative sign. Distance = difference of the ${ax}-coordinates = larger value − smaller value.`)); }
  ],
  jarakRumus: [
    ({ A, B, x1, y1, x2, y2 }) => ({ q: `Calculate the distance between the point ${A}${P(x1, y1)} and the point ${B}${P(x2, y2)}.` }),
    ({ A, B, x1, y1, x2, y2 }) => ({ q: `Find the length of the straight line ${A}${B}, where ${A}${P(x1, y1)} and ${B}${P(x2, y2)}.` }),
    ({ A, B, x1, y1, x2, y2, d, work }) => ({ q: `On a grid map, Lim's house is at ${A}${P(x1, y1)} and the playground is at ${B}${P(x2, y2)}. Each unit represents 1 km. What is the straight-line distance between Lim's house and the playground?`, ans: `${d} km`, work: work.concat([`Actual distance = ${d} × 1 km = ${d} km`]) }),
    ({ A, B, x1, y1, x2, y2, adx, ady, ans }) => { const N = vnama(); return Object.assign({ q: `${N} calculated the distance between ${A}${P(x1, y1)} and ${B}${P(x2, y2)} as ${adx} + ${ady} = ${adx + ady} units. Is ${N} correct?` }, salah(N, ans, `${N} added the horizontal distance and the vertical distance directly. Use the distance formula (Pythagoras theorem).`)); },
    ({ x1, y1, x2, y2 }) => ({ q: `Complete: √((${fmt(x2)} − ${par(x1)})² + (${fmt(y2)} − ${par(y1)})²) = ___` })
  ],
  jarakRajah: [
    ({ A, B }) => ({ q: `The diagram below shows the point ${A} and the point ${B} on a Cartesian plane. Calculate the distance ${A}${B}.` }),
    ({ A, B, x1, y1, x2, y2, d }) => ({ q: `Based on the diagram below, state the coordinates of ${A} and ${B}, then find the distance ${A}${B}.`, ans: `${A}${P(x1, y1)}, ${B}${P(x2, y2)}; ${A}${B} = ${d} units` }),
    ({ A, B, d, work }) => ({ q: `A drone flies straight from the point ${A} to the point ${B} as shown in the diagram below. Each unit represents 1 m. What is the flying distance of the drone?`, ans: `${d} m`, work: work.concat([`Flying distance = ${d} × 1 m = ${d} m`]) }),
    ({ A, B, adx, ady, d }) => ({ q: `Count the boxes in the diagram below. State the horizontal distance and the vertical distance from ${A} to ${B}, then calculate the distance ${A}${B}.`, ans: `Horizontal ${adx} units, vertical ${ady} units; ${A}${B} = ${d} units` })
  ],
  jarakDp: [
    ({ A, B, x1, y1, x2, y2 }) => ({ q: `Calculate the distance between ${A}${P(x1, y1)} and ${B}${P(x2, y2)}, correct to two decimal places.` }),
    ({ A, B, x1, y1, x2, y2 }) => ({ q: `Find the length of the straight line ${A}${B} with ${A}${P(x1, y1)} and ${B}${P(x2, y2)}. Give the answer correct to two decimal places.` }),
    ({ A, B, x1, y1, x2, y2, v, work }) => ({ q: `A robot moves straight from ${A}${P(x1, y1)} to ${B}${P(x2, y2)} on a grid floor. Each unit represents 1 m. What is the distance moved by the robot, correct to two decimal places?`, ans: `${v} m`, work: work.concat([`Distance moved ≈ ${v} m`]) }),
    ({ A, B, x1, y1, x2, y2, s, v }) => ({ q: `State the distance between ${A}${P(x1, y1)} and ${B}${P(x2, y2)} in the form √n, then give its value correct to two decimal places.`, ans: `√${s} ≈ ${v} units` })
  ],
  cariKoordJ: [
    ({ desc, D, cond, v }) => ({ q: `Given ${desc}, where AB = ${D} units and ${cond}. Find the value of ${v}.` }),
    ({ desc, D, cond, v }) => ({ q: `The distance between the points ${desc} is ${D} units. If ${cond}, calculate the value of ${v}.` }),
    ({ desc, D, cond, v }) => ({ q: `The points ${desc} are ${D} units apart, where ${cond}. Determine the value of ${v}.` })
  ],
  dekat: [
    ({ X, Y, C, px, qx, cx }) => ({ q: `Between the points ${X}${px} and ${Y}${qx}, which point is nearer to the point ${C}${cx}?` }),
    ({ X, Y, C, n1, n2, px, qx, cx, nw, dP, dQ }) => ({ q: `${n1} is at ${X}${px} and ${n2} is at ${Y}${qx} on a grid map. A library is located at ${C}${cx}. Who is nearer to the library?`, ans: `${nw} (${n1}: ${dP} units, ${n2}: ${dQ} units)` }),
    ({ X, Y, C, px, qx, cx, dP, dQ, far }) => ({ q: `Given ${X}${px}, ${Y}${qx} and ${C}${cx}. Calculate ${X}${C} and ${Y}${C}, then state which point is further from ${C}.`, ans: `${X}${C} = ${dP} units, ${Y}${C} = ${dQ} units; ${far} is further` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `State whether the following statement is true or false: "${s}"`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => ({ q: `True or false? ${s}`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => { const N = vnama(); return { q: `${N} says, "${s}" Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; }
  ],
  k71: [
    ({ t }) => ({ q: `The distance between A(${fmt(t.x1)}, k) and B${P(t.x2, t.y2)} is ${t.c} units. Find the possible values of k.`, ans: `k = ${fmt(Math.min(t.k1, t.k2))} or k = ${fmt(Math.max(t.k1, t.k2))}`, work: [`√((${fmt(t.x2)} − ${par(t.x1)})² + (${fmt(t.y2)} − k)²) = ${t.c}`, `${t.a * t.a} + (${fmt(t.y2)} − k)² = ${t.c * t.c}`, `(${fmt(t.y2)} − k)² = ${t.c * t.c - t.a * t.a}`, `${fmt(t.y2)} − k = ${t.b} or ${fmt(t.y2)} − k = −${t.b}`, `k = ${fmt(t.k1)} or k = ${fmt(t.k2)}`] }),
    ({ g }) => ({ q: `Given P${P(g.P[0], g.P[1])}, Q${P(g.Q[0], g.Q[1])} and R${P(g.R[0], g.R[1])}. Using the converse of the Pythagoras theorem, show that the triangle PQR is a right-angled triangle.`, ans: `PQ² + QR² = ${g.pq} + ${g.qr} = ${g.pr} = PR², so ∠PQR = 90°`, work: [`PQ² = ${koPr(g.Q[0] - g.P[0])}² + ${koPr(g.Q[1] - g.P[1])}² = ${g.pq}`, `QR² = ${koPr(g.R[0] - g.Q[0])}² + ${koPr(g.R[1] - g.Q[1])}² = ${g.qr}`, `PR² = ${koPr(g.R[0] - g.P[0])}² + ${koPr(g.R[1] - g.P[1])}² = ${g.pr}`, `PQ² + QR² = ${g.pq + g.qr} = PR², so the triangle PQR is right-angled at Q.`] }),
    ({ m }) => ({ q: `On a grid map, 1 unit represents ${m.s} km. Encik Ravi drives from A${P(m.A[0], m.A[1])} to B${P(m.B[0], m.B[1])}, then to C${P(m.C[0], m.C[1])} along straight roads. (a) Calculate the total distance of his journey. (b) What distance can be saved if he drives directly from A to C?`, ans: `(a) ${m.tot} km (b) ${m.tot - m.ac} km`, work: [`AB = ${m.a} units = ${m.a * m.s} km, BC = ${m.b} units = ${m.b * m.s} km`, `(a) Total = ${m.a * m.s} + ${m.b * m.s} = ${m.tot} km`, `AC = √(${m.a}² + ${m.b}²) = ${m.c} units = ${m.ac} km`, `(b) Saved = ${m.tot} − ${m.ac} = ${m.tot - m.ac} km`] })
  ],

  /* ---------- 7.2 Titik Tengah ---------- */
  ttLurus: [
    ({ A, B, x1, y1, x2, y2 }) => ({ q: `Find the coordinates of the midpoint of the straight line joining ${A}${P(x1, y1)} and ${B}${P(x2, y2)}.` }),
    ({ A, B, x1, y1, x2, y2, dir }) => ({ q: `The ${dir} line ${A}${B} joins ${A}${P(x1, y1)} and ${B}${P(x2, y2)}. State the coordinates of the midpoint of ${A}${B}.` }),
    ({ x1, y1, x2, y2 }) => ({ q: `Two lamp posts are at ${P(x1, y1)} and ${P(x2, y2)} on a grid plan. A dustbin will be placed exactly in the middle between the two posts. Find the coordinates of the dustbin.` }),
    ({ A, B, x1, y1, x2, y2, claim, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the midpoint of ${A}${P(x1, y1)} and ${B}${P(x2, y2)} is ${claim}. Is ${N} correct?` }, salah(N, ans, `${N} forgot to divide the sum of the coordinates by 2.`)); }
  ],
  ttRumus: [
    ({ A, B, x1, y1, x2, y2 }) => ({ q: `Find the midpoint of the straight line connecting ${A}${P(x1, y1)} and ${B}${P(x2, y2)}.` }),
    ({ A, B, x1, y1, x2, y2 }) => ({ q: `M is the midpoint of ${A}${B}, where ${A}${P(x1, y1)} and ${B}${P(x2, y2)}. Find the coordinates of M.` }),
    ({ x1, y1, x2, y2 }) => ({ q: `Two friends live at ${P(x1, y1)} and ${P(x2, y2)} on a grid map. They agree to meet exactly in the middle between their houses. State the coordinates of the meeting place.` }),
    ({ A, B, x1, y1, x2, y2, claim, ans }) => { const N = vnama(); return Object.assign({ q: `${N} calculated the midpoint of ${A}${P(x1, y1)} and ${B}${P(x2, y2)} as ${claim}. Is ${N} correct?` }, salah(N, ans, `${N} subtracted the coordinates. The midpoint formula uses the sum of the coordinates divided by 2.`)); },
    ({ x1, y1, x2, y2 }) => ({ q: `Complete: Midpoint = ((${fmt(x1)} + ${par(x2)})/2, (${fmt(y1)} + ${par(y2)})/2) = ___` })
  ],
  ttRajah: [
    ({ A, B }) => ({ q: `The diagram below shows the straight line ${A}${B} on a Cartesian plane. Find the coordinates of the midpoint of ${A}${B}.` }),
    ({ A, B, x1, y1, x2, y2, ans }) => ({ q: `Based on the diagram below, state the coordinates of ${A} and ${B}, then find the midpoint of ${A}${B}.`, ans: `${A}${P(x1, y1)}, ${B}${P(x2, y2)}; midpoint = ${ans}` }),
    ({ A, B }) => ({ q: `A straight pipe is installed from ${A} to ${B} as shown in the diagram below. A valve will be installed exactly in the middle of the pipe. Find the coordinates of the valve.` })
  ],
  ttDp: [
    ({ A, B, x1, y1, x2, y2 }) => ({ q: `Find the coordinates of the midpoint of ${A}${P(x1, y1)} and ${B}${P(x2, y2)}. Give the answer in decimal form.` }),
    ({ A, B, x1, y1, x2, y2 }) => ({ q: `Calculate the coordinates of the midpoint of the straight line joining ${A}${P(x1, y1)} and ${B}${P(x2, y2)}.` }),
    ({ x1, y1, x2, y2 }) => ({ q: `A straight bridge connects ${P(x1, y1)} and ${P(x2, y2)} on a grid plan. Where is the midpoint of the bridge?` })
  ],
  cariHujung: [
    ({ x1, y1, mx, my }) => ({ q: `M${koP(mx, my)} is the midpoint of the straight line AB. Given A${P(x1, y1)}, find the coordinates of B.` }),
    ({ x1, y1, mx, my }) => ({ q: `The midpoint of the straight line AB is ${koP(mx, my)}. If A${P(x1, y1)}, find the coordinates of the point B.` }),
    ({ x1, y1, mx, my }) => ({ q: `A rope is stretched from post A${P(x1, y1)} to post B. The midpoint of the rope is at ${koP(mx, my)}. Find the position of post B.` }),
    ({ x1, y1, mx, my, ans }) => { const N = vnama(); return Object.assign({ q: `M${koP(mx, my)} is the midpoint of AB and A${P(x1, y1)}. ${N} says B is ${koP((x1 + mx) / 2, (y1 + my) / 2)}. Is ${N} correct?` }, salah(N, ans, `${N} found the midpoint of AM. B is the other end, that is B = (2 × xM − x₁, 2 × yM − y₁).`)); }
  ],
  cariHK: [
    ({ x1, y2, mx, my, yA, xB }) => ({ q: `The midpoint of A(h, ${fmt(yA)}) and B(${fmt(xB)}, k) is M${koP(mx, my)}. Find the value of h and the value of k.` }),
    ({ mx, my, yA, xB }) => ({ q: `Given M${koP(mx, my)} is the midpoint of the straight line joining P(h, ${fmt(yA)}) and Q(${fmt(xB)}, k). Calculate the values of h and k.` }),
    ({ mx, my, yA, xB }) => ({ q: `Complete: (h + ${par(xB)})/2 = ${koN(mx)} and (${fmt(yA)} + k)/2 = ${koN(my)}, so h = ___ and k = ___.` })
  ],
  k72: [
    ({ c }) => ({ q: `AB is the diameter of a circle, where A${P(c.A[0], c.A[1])} and B${P(c.B[0], c.B[1])}. Find (a) the coordinates of the centre of the circle, (b) the radius of the circle.`, ans: `(a) ${koP(c.M[0], c.M[1])} (b) ${c.r} units`, work: [`(a) Centre = midpoint of AB = ((${fmt(c.A[0])} + ${par(c.B[0])})/2, (${fmt(c.A[1])} + ${par(c.B[1])})/2) = ${koP(c.M[0], c.M[1])}`, `(b) AB = √(${koPr(c.B[0] - c.A[0])}² + ${koPr(c.B[1] - c.A[1])}²) = √${c.d * c.d} = ${c.d} units`, `Radius = ${c.d} ÷ 2 = ${c.r} units`] }),
    ({ m }) => ({ q: `Given P${P(m.P[0], m.P[1])}, Q${P(m.Q[0], m.Q[1])} and R${P(m.R[0], m.R[1])}. M is the midpoint of PQ. Calculate (a) the coordinates of M, (b) the distance MR.`, ans: `(a) M${koP(m.M[0], m.M[1])} (b) ${m.d} units`, work: [`(a) M = ((${fmt(m.P[0])} + ${par(m.Q[0])})/2, (${fmt(m.P[1])} + ${par(m.Q[1])})/2) = ${koP(m.M[0], m.M[1])}`, `(b) MR = √((${fmt(m.R[0])} − ${koPr(m.M[0])})² + (${fmt(m.R[1])} − ${koPr(m.M[1])})²)`, `= √(${koPr(m.R[0] - m.M[0])}² + ${koPr(m.R[1] - m.M[1])}²) = √${m.d * m.d} = ${m.d} units`] }),
    ({ x }) => ({ q: `The midpoint of A(${fmt(x.x1)}, k) and B${P(x.x2, x.y2)} lies on the x-axis. Find (a) the value of k, (b) the coordinates of the midpoint of AB.`, ans: `(a) k = ${fmt(x.k)} (b) ${koP(x.mx, 0)}`, work: ['A point on the x-axis has a y-coordinate = 0.', `(a) (k + ${par(x.y2)})/2 = 0, so k = ${fmt(x.k)}`, `(b) x = (${fmt(x.x1)} + ${par(x.x2)})/2 = ${koN(x.mx)}, so the midpoint = ${koP(x.mx, 0)}`] }),
    ({ e }) => ({ q: `The points P, M and Q divide the straight line AB into four parts of equal length, in the order A, P, M, Q, B. Given A${P(e.A[0], e.A[1])} and B${P(e.B[0], e.B[1])}, find the coordinates of P, M and Q.`, ans: `P${koP(e.P[0], e.P[1])}, M${koP(e.M[0], e.M[1])}, Q${koP(e.Q[0], e.Q[1])}`, work: [`M is the midpoint of AB: M = ${koP(e.M[0], e.M[1])}`, `P is the midpoint of AM: P = ((${fmt(e.A[0])} + ${koPr(e.M[0])})/2, (${fmt(e.A[1])} + ${koPr(e.M[1])})/2) = ${koP(e.P[0], e.P[1])}`, `Q is the midpoint of MB: Q = ((${koN(e.M[0])} + ${par(e.B[0])})/2, (${koN(e.M[1])} + ${par(e.B[1])})/2) = ${koP(e.Q[0], e.Q[1])}`] })
  ],

  /* ---------- 7.3 Sistem Koordinat Cartes ---------- */
  perimSE: [
    ({ L, pts, per }) => ({ q: `The vertices of a rectangle ${L} are ${pts}. Calculate the perimeter of the rectangle.`, ans: `${per} units` }),
    ({ L, per, luas }) => ({ q: `The diagram below shows the rectangle ${L} on a Cartesian plane. Find the perimeter and the area of ${L}.`, ans: `Perimeter = ${per} units, area = ${luas} unit²` }),
    ({ pts, per, work }) => ({ q: `A rectangular garden has vertices at ${pts} on a grid plan. Each unit represents 10 m. What is the length of fence needed to surround the garden?`, ans: `${per * 10} m`, work: work.slice(0, 3).concat([`Length of fence = ${per} × 10 m = ${per * 10} m`]) }),
    ({ L, pts, luas }) => ({ q: `On a Cartesian plane, the rectangle ${L} has vertices ${pts}. Calculate the area of ${L}.`, ans: `${luas} unit²` })
  ],
  petaJarak: [
    ({ n1, n2, p1, p2, s }) => ({ q: `The diagram below is a grid map. The ${n1.toLowerCase()} is at ${p1} and the ${n2.toLowerCase()} is at ${p2}. If 1 unit represents ${s} km, calculate the straight-line distance between the two places.` }),
    ({ n1, n2, s }) => ({ q: `A helicopter flies straight from the ${n1.toLowerCase()} to the ${n2.toLowerCase()} as shown in the map below. Each unit represents ${s} km. What is the flying distance of the helicopter?` }),
    ({ n1, n2, s }) => ({ q: `On the map below, each unit represents ${s} km. What is the shortest distance (straight line) from the ${n1.toLowerCase()} to the ${n2.toLowerCase()}?` }),
    ({ n1, n2, s, adx, ady, ans }) => { const N = vnama(); return Object.assign({ q: `Based on the map below (1 unit = ${s} km), ${N} says the straight-line distance from the ${n1.toLowerCase()} to the ${n2.toLowerCase()} is ${(adx + ady) * s} km. Is ${N} correct?` }, salah(N, ans, `${N} added the horizontal and vertical distances. The straight-line distance is calculated with the distance formula.`)); }
  ],
  petaTengah: [
    ({ n1, n2, p1, p2 }) => ({ q: `The ${n1.toLowerCase()} is at ${p1} and the ${n2.toLowerCase()} is at ${p2} on a grid map. A bus stop will be built exactly in the middle between the two places. Find the coordinates of the bus stop.` }),
    ({ p1, p2 }) => ({ q: `Two scout troops camp at ${p1} and ${p2}. They agree to meet at the midpoint between the two camps. State the coordinates of the meeting point.` }),
    ({ n1, n2 }) => ({ q: `Based on the map below, find the coordinates of the midpoint of the straight road from the ${n1.toLowerCase()} to the ${n2.toLowerCase()}.` })
  ],
  perimTiga: [
    ({ pts, per }) => ({ q: `The vertices of the triangle ABC are ${pts}. Calculate the perimeter of the triangle ABC.`, ans: `${per} units` }),
    ({ per, luas }) => ({ q: 'The diagram below shows the triangle ABC on a Cartesian plane. Find the perimeter and the area of the triangle.', ans: `Perimeter = ${per} units, area = ${luas} unit²` }),
    ({ pts, per, work }) => ({ q: `A triangular garden has vertices at ${pts} on a grid plan. Each unit represents 1 m. What is the length of fence needed to fence the garden?`, ans: `${per} m`, work: work.slice(0, 3).concat([`Length of fence = ${per} × 1 m = ${per} m`]) })
  ],
  samaKaki: [
    ({ pts, c }) => ({ q: `Show that the triangle PQR with ${pts} is an isosceles triangle.`, ans: `PR = QR = ${c} units, so PQR is an isosceles triangle` }),
    ({ pts, per }) => ({ q: `The triangle PQR has vertices ${pts}. Determine the type of triangle (equilateral, isosceles or scalene) and calculate its perimeter.`, ans: `Isosceles; perimeter = ${per} units` }),
    ({ pts, c }) => ({ q: `A triangular signboard has vertices ${pts} on a grid plan. Is the signboard in the shape of an isosceles triangle? Prove it.`, ans: `Yes, because PR = QR = ${c} units` })
  ],
  bucuKeempat: [
    ({ pts }) => ({ q: `ABCD is a parallelogram with ${pts}. Using the midpoints of the diagonals, find the coordinates of D.` }),
    ({ pts }) => ({ q: `Three vertices of a parallelogram ABCD are ${pts}. Find the coordinates of the fourth vertex, D.` }),
    ({ pts, M, ans }) => ({ q: `The diagonals of the parallelogram ABCD intersect at the point M. Given ${pts}, find the coordinates of M and D.`, ans: `M${M}, ${ans}` })
  ],
  pusatBulatan: [
    ({ A, B }) => ({ q: `AB is the diameter of a circle with A${A} and B${B}. Find the coordinates of the centre and the radius of the circle.` }),
    ({ A, B }) => ({ q: `A circle has a diameter PQ with P${A} and Q${B}. State the coordinates of the centre of the circle and calculate its radius.` }),
    ({ A, B, M, r, work }) => ({ q: `A circular pond is drawn on a grid plan. The ends of one of its diameters are ${A} and ${B}. Each unit represents 1 m. Find the position of the centre of the pond and its radius.`, ans: `Centre ${M}, radius ${r} m`, work: work.concat([`Radius of pond = ${r} × 1 m = ${r} m`]) })
  ],
  k73: [
    ({ h }) => ({ q: `ABCD is a rhombus with A${P(h.A[0], h.A[1])}, B${P(h.B[0], h.B[1])}, C${P(h.C[0], h.C[1])} and D${P(h.D[0], h.D[1])}. (a) Show that the diagonals AC and BD bisect each other. (b) Calculate the perimeter of the rhombus.`, ans: `(a) Midpoint of AC = midpoint of BD = ${P(h.M[0], h.M[1])} (b) ${4 * h.c} units`, work: [`(a) Midpoint of AC = ((${fmt(h.A[0])} + ${par(h.C[0])})/2, (${fmt(h.A[1])} + ${par(h.C[1])})/2) = ${P(h.M[0], h.M[1])}`, `Midpoint of BD = ((${fmt(h.B[0])} + ${par(h.D[0])})/2, (${fmt(h.B[1])} + ${par(h.D[1])})/2) = ${P(h.M[0], h.M[1])}`, 'The midpoints are the same, so the diagonals bisect each other.', `(b) AB = √(${h.a}² + ${h.b}²) = ${h.c} units`, `Perimeter = 4 × ${h.c} = ${4 * h.c} units`] }),
    ({ s }) => ({ q: `The triangle ABC is an isosceles triangle with AC = BC. Given A${P(s.A[0], s.A[1])}, B${P(s.B[0], s.B[1])}, C(${fmt(s.x0)}, k) and AC = ${s.c} units, where k > ${fmt(s.y0)}. Find (a) the value of k, (b) the perimeter of the triangle ABC.`, ans: `(a) k = ${fmt(s.k)} (b) ${2 * s.c + 2 * s.a} units`, work: [`(a) AC = √((${fmt(s.x0)} − ${par(s.A[0])})² + (k − ${par(s.y0)})²) = ${s.c}`, `${s.a * s.a} + (k − ${par(s.y0)})² = ${s.c * s.c}, so (k − ${par(s.y0)})² = ${s.b * s.b}`, `k − ${par(s.y0)} = ${s.b} (because k > ${fmt(s.y0)}), so k = ${fmt(s.k)}`, `(b) AB = ${fmt(s.B[0])} − ${par(s.A[0])} = ${2 * s.a} units`, `Perimeter = ${s.c} + ${s.c} + ${2 * s.a} = ${2 * s.c + 2 * s.a} units`] }),
    ({ j }) => ({ q: `On a grid map, 1 unit represents ${j.s} km. Hafiz cycles from his house at R${P(j.R[0], j.R[1])} directly to the school at S${P(j.S[0], j.S[1])}, then to the shop at T${P(j.T[0], j.T[1])}. (a) Calculate the total distance of Hafiz's journey. (b) A stall is located in the middle of the straight road RS. State the coordinates of the stall.`, ans: `(a) ${j.tot} km (b) ${koP(j.M[0], j.M[1])}`, work: [`RS = √(${j.a}² + ${j.b}²) = ${j.c} units = ${j.c * j.s} km`, `ST = ${j.e} units = ${j.e * j.s} km (${j.dir} line)`, `(a) Total = ${j.c * j.s} + ${j.e * j.s} = ${j.tot} km`, `(b) Stall = ((${fmt(j.R[0])} + ${par(j.S[0])})/2, (${fmt(j.R[1])} + ${par(j.S[1])})/2) = ${koP(j.M[0], j.M[1])}`] }),
    ({ o }) => ({ q: `The centre of a circle is C${P(o.C[0], o.C[1])}. AB is the diameter of the circle with A${P(o.A[0], o.A[1])}. Find (a) the coordinates of B, (b) the radius of the circle.`, ans: `(a) B${P(o.B[0], o.B[1])} (b) ${o.r} units`, work: [`(a) C is the midpoint of AB: ((${fmt(o.A[0])} + x)/2, (${fmt(o.A[1])} + y)/2) = ${P(o.C[0], o.C[1])}`, `x = 2 × ${par(o.C[0])} − ${par(o.A[0])} = ${fmt(o.B[0])}, y = 2 × ${par(o.C[1])} − ${par(o.A[1])} = ${fmt(o.B[1])}`, `(b) Radius = AC = √(${koPr(o.C[0] - o.A[0])}² + ${koPr(o.C[1] - o.A[1])}²) = √${o.r * o.r} = ${o.r} units`] })
  ]
};

/* =================== pembina data =================== */
// dua titik dengan jarak integer (tigaan Pythagoras); lim = had koordinat
function koPy(r, lim = 8, tri = KOTRI) {
  let x1, y1, x2, y2, a, b, c;
  do {
    [a, b, c] = r.p(tri); if (r.f() < .5) [a, b] = [b, a];
    const sx = koSg(r), sy = koSg(r);
    x1 = r.i(-lim, lim); y1 = r.i(-lim, lim); x2 = x1 + sx * a; y2 = y1 + sy * b;
  } while (Math.abs(x2) > lim || Math.abs(y2) > lim || (x1 === 0 && y1 === 0) || (x2 === 0 && y2 === 0));
  return { x1, y1, x2, y2, dx: x2 - x1, dy: y2 - y1, d: c };
}
function koStr(pts) { const a = pts.map(([L, x, y]) => `${L}${P(x, y)}`); return a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }

/* =================== pembina soalan (r = koRG atau koRW) =================== */
const KO = {};
/* ---------- 7.1 ---------- */
KO.jarakLurus = (r, k) => {
  const dirH = k == null ? r.f() < .5 : k % 2 === 0, [A, B] = r.p(KOHUR2);
  let a, b; do { a = r.i(-7, -1); b = r.i(1, 7); } while (b === -a || b - a < 3);
  if (r.f() < .5) [a, b] = [b, a];
  const c0 = r.i(-6, 6), d = Math.abs(b - a), ans = `${d} units`;
  const [x1, y1, x2, y2] = dirH ? [a, c0, b, c0] : [c0, a, c0, b];
  const ax = dirH ? 'x' : 'y', hi = Math.max(a, b), lo = Math.min(a, b);
  const work = [dirH ? `The y-coordinates are the same (${fmt(c0)}), so ${A}${B} is a horizontal line.` : `The x-coordinates are the same (${fmt(c0)}), so ${A}${B} is a vertical line.`, `${A}${B} = ${fmt(hi)} − ${par(lo)} = ${d} units`];
  return GEN_LQ('jarakLurus', { A, B, x1, y1, x2, y2, d, ans, ax, dir: dirH ? 'horizontal' : 'vertical', claim: Math.abs(Math.abs(b) - Math.abs(a)), work }, { fig: koTwo(A, B, x1, y1, x2, y2) });
};
KO.jarakRumus = r => {
  const t = koPy(r, 9), [A, B] = r.p(KOHUR2), ans = `${t.d} units`;
  return GEN_LQ('jarakRumus', Object.assign({ A, B, ans, adx: Math.abs(t.dx), ady: Math.abs(t.dy), work: koWJ(A + B, t.x1, t.y1, t.x2, t.y2) }, t));
};
KO.jarakRajah = r => {
  const t = koPy(r, 6, KOTRI6), [A, B] = r.p(KOHUR2), ans = `${t.d} units`;
  const work = [`From the diagram, ${A}${P(t.x1, t.y1)} and ${B}${P(t.x2, t.y2)}.`].concat(koWJ(A + B, t.x1, t.y1, t.x2, t.y2));
  return GEN_LQ('jarakRajah', Object.assign({ A, B, ans, adx: Math.abs(t.dx), ady: Math.abs(t.dy), work }, t), { fig: koTwo(A, B, t.x1, t.y1, t.x2, t.y2, { coords: false }), figAns: koTwo(A, B, t.x1, t.y1, t.x2, t.y2, { legs: true }) });
};
KO.bs = (r, list, k) => { const [s, ok, why] = k == null ? r.p(list) : list[k % list.length]; return GEN_LQ('bs', { s, ok, work: [why] }); };
KO.jarakDp = r => {
  let x1, y1, x2, y2, s;
  do { x1 = r.i(-7, 7); y1 = r.i(-7, 7); x2 = x1 + koSg(r) * r.i(1, 7); y2 = y1 + koSg(r) * r.i(1, 7); s = (x2 - x1) ** 2 + (y2 - y1) ** 2; }
  while (Math.abs(x2) > 9 || Math.abs(y2) > 9 || koSq(s)[0] !== '√');
  const [A, B] = r.p(KOHUR2), v = ko2(Math.sqrt(s));
  return GEN_LQ('jarakDp', { A, B, x1, y1, x2, y2, s, v, ans: `${v} units`, work: koWJ(A + B, x1, y1, x2, y2) });
};
KO.cariKoordJ = (r, k) => {
  const py = k == null ? r.f() < .5 : k % 2 === 1;
  if (!py) {
    const hor = r.f() < .5, c0 = r.n(-5, 5), b = r.i(-6, 6), D = r.i(3, 9), up = r.f() < .5, h = up ? b + D : b - D;
    const desc = hor ? `A(h, ${fmt(c0)}) and B(${fmt(b)}, ${fmt(c0)})` : `A(${fmt(c0)}, h) and B(${fmt(c0)}, ${fmt(b)})`;
    const cond = `h ${up ? '>' : '<'} ${fmt(b)}`;
    const work = [`A and B have the same ${hor ? 'y' : 'x'}-coordinate, so AB = difference of the ${hor ? 'x' : 'y'}-coordinates.`, up ? `h − ${par(b)} = ${D}` : `${fmt(b)} − h = ${D}`, `h = ${fmt(h)}`];
    return GEN_LQ('cariKoordJ', { desc, D, cond, v: 'h', ans: `h = ${fmt(h)}`, work });
  }
  let a, b, c, x1, x2, y2; do { [a, b, c] = r.p(KOTRI6); if (r.f() < .5) [a, b] = [b, a]; x1 = r.i(-6, 6); x2 = x1 + koSg(r) * a; y2 = r.i(-5, 5); } while (Math.abs(x2) > 8);
  const up = r.f() < .5, kk = up ? y2 + b : y2 - b, k2 = up ? y2 - b : y2 + b;
  const desc = `A(${fmt(x1)}, k) and B${P(x2, y2)}`, cond = `k ${up ? '>' : '<'} ${fmt(y2)}`;
  const work = [`√((${fmt(x2)} − ${par(x1)})² + (${fmt(y2)} − k)²) = ${c}`, `${a * a} + (${fmt(y2)} − k)² = ${c * c}`, `(${fmt(y2)} − k)² = ${c * c - a * a}`, `${fmt(y2)} − k = ±${b}, so k = ${fmt(Math.min(kk, k2))} or k = ${fmt(Math.max(kk, k2))}`, `Since ${cond}, k = ${fmt(kk)}`];
  return GEN_LQ('cariKoordJ', { desc, D: c, cond, v: 'k', ans: `k = ${fmt(kk)}`, work });
};
KO.dekat = r => {
  let C, Pp, Qp, sP, sQ;
  do { C = [r.i(-4, 4), r.i(-4, 4)]; Pp = [r.i(-7, 7), r.i(-7, 7)]; Qp = [r.i(-7, 7), r.i(-7, 7)]; sP = (Pp[0] - C[0]) ** 2 + (Pp[1] - C[1]) ** 2; sQ = (Qp[0] - C[0]) ** 2 + (Qp[1] - C[1]) ** 2; }
  while (sP === sQ || sP < 5 || sQ < 5 || Math.abs(sP - sQ) > 30);
  const [X, Y] = r.p([['P', 'Q'], ['D', 'E'], ['K', 'L'], ['M', 'N']]), Cl = 'C', [n1, n2] = r.p(KONAMA2);
  const near = sP < sQ ? X : Y, far = sP < sQ ? Y : X, dP = koSq(sP), dQ = koSq(sQ);
  const work = koWJ(X + Cl, Pp[0], Pp[1], C[0], C[1]).slice(1, 4).map((w, i) => (i ? w : `${X}${Cl} ${w}`)).concat(koWJ(Y + Cl, Qp[0], Qp[1], C[0], C[1]).slice(1, 4).map((w, i) => (i ? w : `${Y}${Cl} ${w}`)), [`√${Math.min(sP, sQ)} < √${Math.max(sP, sQ)}, so ${near} is nearer to ${Cl}.`]);
  return GEN_LQ('dekat', { X, Y, C: Cl, px: P(...Pp), qx: P(...Qp), cx: P(...C), n1, n2, nw: sP < sQ ? n1 : n2, dP, dQ, far, ans: `Point ${near} (${X}${Cl} = ${dP} units, ${Y}${Cl} = ${dQ} units)`, work });
};
KO.k71 = r => {
  // (1) dua nilai k
  let a, b, c, x1, x2, y2; do { [a, b, c] = r.p(KOTRI6); if (r.f() < .5) [a, b] = [b, a]; x1 = r.i(-5, 5); x2 = x1 + koSg(r) * a; y2 = r.i(-4, 4); } while (Math.abs(x2) > 8);
  const t = { x1, x2, y2, a, b, c, k1: y2 - b, k2: y2 + b };
  // (2) akas Pythagoras: PQ ⟂ QR
  let g; do {
    const Q = [r.i(-3, 3), r.i(-3, 3)], u = [r.n(-3, 3), r.n(-3, 3)], kk = r.p([1, 2]), sg = koSg(r);
    const Pq = [Q[0] + u[0], Q[1] + u[1]], R = [Q[0] - sg * kk * u[1], Q[1] + sg * kk * u[0]];
    const sq = (A, B) => (A[0] - B[0]) ** 2 + (A[1] - B[1]) ** 2;
    g = { P: Pq, Q, R, pq: sq(Pq, Q), qr: sq(Q, R), pr: sq(Pq, R) };
  } while ([...g.P, ...g.R].some(v => Math.abs(v) > 8) || g.pq + g.qr !== g.pr);
  // (3) peta: A → B (mengufuk) → C (mencancang)
  const [ta, tb, tc] = r.p(KOTRI6.concat([[5, 12, 13]])), s = r.p([1, 2, 3, 5]);
  const A0 = [r.i(-6, 0), r.i(-6, 0)], sx = 1, sy = 1;
  const m = { s, a: ta, b: tb, c: tc, A: A0, B: [A0[0] + sx * ta, A0[1]], C: [A0[0] + sx * ta, A0[1] + sy * tb], tot: (ta + tb) * s, ac: tc * s };
  return GEN_LQ('k71', { t, g, m });
};

/* ---------- 7.2 ---------- */
KO.ttLurus = (r, k) => {
  const dirH = k == null ? r.f() < .5 : k % 2 === 0, [A, B] = r.p(KOHURT);
  let a, b; do { a = r.i(-8, 8); b = r.i(-8, 8); } while ((a + b) % 2 !== 0 || a === b || a + b === 0 || Math.abs(a - b) < 4);
  const c0 = r.i(-6, 6), m = (a + b) / 2;
  const [x1, y1, x2, y2] = dirH ? [a, c0, b, c0] : [c0, a, c0, b];
  const ans = dirH ? P(m, c0) : P(c0, m), claim = dirH ? P(a + b, c0) : P(c0, a + b);
  const work = [dirH ? `The y-coordinates are the same (${fmt(c0)}), so the midpoint also has y = ${fmt(c0)}.` : `The x-coordinates are the same (${fmt(c0)}), so the midpoint also has x = ${fmt(c0)}.`, `${dirH ? 'x' : 'y'} = (${fmt(a)} + ${par(b)})/2 = ${fmt(a + b)}/2 = ${fmt(m)}`, `Midpoint = ${ans}`];
  return GEN_LQ('ttLurus', { A, B, x1, y1, x2, y2, ans, claim, dir: dirH ? 'horizontal' : 'vertical', work }, { fig: koTwo(A, B, x1, y1, x2, y2), figAns: koTwo(A, B, x1, y1, x2, y2, { mid: ans }) });
};
function koMidPts(r, lim, parity) {
  let x1, y1, x2, y2;
  do { x1 = r.i(-lim, lim); y1 = r.i(-lim, lim); x2 = r.i(-lim, lim); y2 = r.i(-lim, lim); }
  while (x1 === x2 || y1 === y2 || x1 === 0 || Math.abs(x1 - x2) + Math.abs(y1 - y2) < 5 ||
    (parity === 'even' ? ((x1 + x2) % 2 !== 0 || (y1 + y2) % 2 !== 0) : ((x1 + x2) % 2 === 0 && (y1 + y2) % 2 === 0)));
  return { x1, y1, x2, y2, mx: (x1 + x2) / 2, my: (y1 + y2) / 2 };
}
KO.ttRumus = r => {
  const t = koMidPts(r, 8, 'even'), [A, B] = r.p(KOHURT), ans = koP(t.mx, t.my);
  return GEN_LQ('ttRumus', Object.assign({ A, B, ans, claim: koP((t.x2 - t.x1) / 2, (t.y2 - t.y1) / 2), work: koWM(t.x1, t.y1, t.x2, t.y2) }, t));
};
KO.ttRajah = r => {
  const t = koMidPts(r, 5, 'even'), [A, B] = r.p(KOHURT), ans = koP(t.mx, t.my);
  const work = [`From the diagram, ${A}${P(t.x1, t.y1)} and ${B}${P(t.x2, t.y2)}.`].concat(koWM(t.x1, t.y1, t.x2, t.y2));
  return GEN_LQ('ttRajah', Object.assign({ A, B, ans, work }, t), { fig: koTwo(A, B, t.x1, t.y1, t.x2, t.y2, { coords: false }), figAns: koTwo(A, B, t.x1, t.y1, t.x2, t.y2, { mid: ans }) });
};
KO.ttDp = r => {
  const t = koMidPts(r, 8, 'odd'), [A, B] = r.p(KOHURT), ans = koP(t.mx, t.my);
  return GEN_LQ('ttDp', Object.assign({ A, B, ans, work: koWM(t.x1, t.y1, t.x2, t.y2) }, t));
};
KO.cariHujung = r => {
  let x1, y1, mx, my, x2, y2;
  do { x1 = r.i(-7, 7); y1 = r.i(-7, 7); mx = r.i(-4, 4); my = r.i(-4, 4); x2 = 2 * mx - x1; y2 = 2 * my - y1; }
  while (Math.abs(x2) > 9 || Math.abs(y2) > 9 || x1 === mx || y1 === my);
  const ans = `B${P(x2, y2)}`;
  return GEN_LQ('cariHujung', { x1, y1, mx, my, ans, work: koWH(x1, y1, mx, my) }, { fig: koFig({ pts: [[x1, y1, `A${P(x1, y1)}`, 'am'], [mx, my, `M${P(mx, my)}`, 'gr']], segs: [[[x1, y1], [mx, my], 'am', false, 3.5]] }), figAns: koFig({ pts: [[x1, y1, 'A', 'am'], [mx, my, 'M', 'gr'], [x2, y2, `B${P(x2, y2)}`, 'pk']], segs: [[[x1, y1], [x2, y2], 'am', false, 3.5]] }) });
};
KO.cariHK = r => {
  let xA, yA, xB, yB; do { xA = r.i(-8, 8); yA = r.i(-8, 8); xB = r.i(-8, 8); yB = r.i(-8, 8); } while ((xA + xB) % 2 !== 0 || (yA + yB) % 2 !== 0 || xA === xB || yA === yB || xA === 0 || yB === 0);
  const mx = (xA + xB) / 2, my = (yA + yB) / 2;
  const work = [`(h + ${par(xB)})/2 = ${koN(mx)} → h + ${par(xB)} = ${koN(2 * mx)} → h = ${fmt(xA)}`, `(${fmt(yA)} + k)/2 = ${koN(my)} → ${fmt(yA)} + k = ${koN(2 * my)} → k = ${fmt(yB)}`];
  return GEN_LQ('cariHK', { mx, my, yA, xB, ans: `h = ${fmt(xA)}, k = ${fmt(yB)}`, work });
};
KO.k72 = r => {
  // (1) diameter → pusat & jejari
  const DI = [[6, 8], [8, 6], [0, 10], [10, 0], [6, 0], [0, 8]];
  let c; do { let [a, b] = r.p(DI); a *= koSg(r); b *= koSg(r); const A = [r.i(-6, 6), r.i(-6, 6)], B = [A[0] + a, A[1] + b], d = Math.hypot(a, b); c = { A, B, M: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d, r: d / 2 }; } while (Math.abs(c.B[0]) > 9 || Math.abs(c.B[1]) > 9);
  // (2) titik tengah lalu jarak
  let m; do { const M = [r.i(-4, 4), r.i(-4, 4)], v = [r.n(-4, 4), r.n(-4, 4)], [a, b, cc] = r.p(KOTRI6), sw = r.f() < .5; const R = [M[0] + koSg(r) * (sw ? b : a), M[1] + koSg(r) * (sw ? a : b)]; m = { M, P: [M[0] - v[0], M[1] - v[1]], Q: [M[0] + v[0], M[1] + v[1]], R, d: cc }; } while ([...m.P, ...m.Q, ...m.R].some(t => Math.abs(t) > 9) || (m.R[0] === m.P[0] && m.R[1] === m.P[1]) || (m.R[0] === m.Q[0] && m.R[1] === m.Q[1]));
  // (3) titik tengah pada paksi-x
  let x; do { x = { x1: r.i(-8, 8), x2: r.i(-8, 8), y2: r.n(-7, 7) }; } while ((x.x1 + x.x2) % 2 !== 0 || x.x1 === x.x2);
  x.k = -x.y2; x.mx = (x.x1 + x.x2) / 2;
  // (4) empat bahagian sama
  let e; do { const A = [r.i(-8, 8), r.i(-8, 8)], v = [koSg(r) * r.p([4, 8, 12]), koSg(r) * r.p([0, 4, 8])], B = [A[0] + v[0], A[1] + v[1]]; e = { A, B, M: [A[0] + v[0] / 2, A[1] + v[1] / 2], P: [A[0] + v[0] / 4, A[1] + v[1] / 4], Q: [A[0] + 3 * v[0] / 4, A[1] + 3 * v[1] / 4] }; } while (Math.abs(e.B[0]) > 10 || Math.abs(e.B[1]) > 10);
  return GEN_LQ('k72', { c, m, x, e });
};

/* ---------- 7.3 ---------- */
KO.perimSE = r => {
  let x1, y1, w, h; do { x1 = r.i(-6, 3); y1 = r.i(-6, 3); w = r.i(2, 8); h = r.i(2, 7); } while (w === h || x1 + w > 7 || y1 + h > 7);
  const L = r.p(['ABCD', 'PQRS', 'KLMN', 'EFGH']), V = [[x1, y1], [x1 + w, y1], [x1 + w, y1 + h], [x1, y1 + h]];
  const pts = koStr(V.map((p, i) => [L[i], p[0], p[1]])), per = 2 * (w + h), luas = w * h;
  const work = [`${L[0]}${L[1]} = ${fmt(x1 + w)} − ${par(x1)} = ${w} units`, `${L[1]}${L[2]} = ${fmt(y1 + h)} − ${par(y1)} = ${h} units`, `Perimeter = 2(${w} + ${h}) = ${per} units`, `Area = ${w} × ${h} = ${luas} unit²`];
  return GEN_LQ('perimSE', { L, pts, per, luas, work }, { fig: koFig({ polys: [[V, 'pa']], pts: V.map((p, i) => [p[0], p[1], `${L[i]}${P(p[0], p[1])}`, 'tx']), label: `Rectangle ${L}` }) });
};
function koPeta(r, lim) {
  const [t1, t2] = koShuf(r, KOTEMPAT).slice(0, 2);
  let t; do { t = koPy(r, lim, lim <= 6 ? KOTRI6 : KOTRI); } while (t.x1 < -1 && t.x2 < -1);
  return { t1, t2, t };
}
const koPetaFig = (t1, t2, x1, y1, x2, y2, mid, legs) => koFig({ pts: [[x1, y1, `${t1[1]}${P(x1, y1)}`, 'tr'], [x2, y2, `${t2[1]}${P(x2, y2)}`, 'rd']].concat(mid ? [[(x1 + x2) / 2, (y1 + y2) / 2, `${koP((x1 + x2) / 2, (y1 + y2) / 2)}`, 'gr']] : []), segs: [[[x1, y1], [x2, y2], 'am', true, 3]].concat(legs ? koLegs(x1, y1, x2, y2).segs : []), texts: legs ? koLegs(x1, y1, x2, y2).texts : [], label: `Grid map: ${t1[0]} and ${t2[0]}` });
KO.petaJarak = r => {
  const { t1, t2, t } = koPeta(r, 6), s = r.p([1, 2, 3, 5]), D = t.d * s;
  const work = koWJ(t1[1] + t2[1], t.x1, t.y1, t.x2, t.y2).concat([`Actual distance = ${t.d} × ${s} = ${D} km`]);
  return GEN_LQ('petaJarak', { n1: t1[0], n2: t2[0], p1: P(t.x1, t.y1), p2: P(t.x2, t.y2), s, adx: Math.abs(t.dx), ady: Math.abs(t.dy), ans: `${D} km`, work }, { fig: koPetaFig(t1, t2, t.x1, t.y1, t.x2, t.y2), figAns: koPetaFig(t1, t2, t.x1, t.y1, t.x2, t.y2, false, true) });
};
KO.petaTengah = r => {
  const [t1, t2] = koShuf(r, KOTEMPAT).slice(0, 2), m = koMidPts(r, 6, 'even'), ans = koP(m.mx, m.my);
  return GEN_LQ('petaTengah', { n1: t1[0], n2: t2[0], p1: P(m.x1, m.y1), p2: P(m.x2, m.y2), ans, work: koWM(m.x1, m.y1, m.x2, m.y2) }, { fig: koPetaFig(t1, t2, m.x1, m.y1, m.x2, m.y2), figAns: koPetaFig(t1, t2, m.x1, m.y1, m.x2, m.y2, true) });
};
KO.perimTiga = r => {
  let A, Bv, Cv, a, b, c; do { [a, b, c] = r.p(KOTRI6.concat([[5, 12, 13]])); if (r.f() < .5) [a, b] = [b, a]; const sx = koSg(r), sy = koSg(r); A = [r.i(-7, 7), r.i(-7, 7)]; Bv = [A[0] + sx * a, A[1]]; Cv = [Bv[0], A[1] + sy * b]; } while ([...Bv, ...Cv].some(v => Math.abs(v) > 8));
  const pts = koStr([['A', ...A], ['B', ...Bv], ['C', ...Cv]]), per = a + b + c, luas = a * b / 2;
  const work = [`AB = ${a} units (horizontal), BC = ${b} units (vertical)`, `AC = √(${a}² + ${b}²) = √${c * c} = ${c} units`, `Perimeter = ${a} + ${b} + ${c} = ${per} units`, `Area = ½ × ${a} × ${b} = ${luas} unit²`];
  return GEN_LQ('perimTiga', { pts, per, luas, work }, { fig: koFig({ polys: [[[A, Bv, Cv], 'pa']], pts: [[A[0], A[1], `A${P(...A)}`, 'tx'], [Bv[0], Bv[1], `B${P(...Bv)}`, 'tx'], [Cv[0], Cv[1], `C${P(...Cv)}`, 'tx']], label: 'Triangle ABC' }) });
};
KO.samaKaki = r => {
  let Pp, Qp, Rp, a, b, c; do { [a, b, c] = r.p(KOTRI6.concat([[5, 12, 13]])); const x0 = r.i(-4, 4), y0 = r.i(-5, 5), sg = koSg(r); if (r.f() < .5) { Pp = [x0 - a, y0]; Qp = [x0 + a, y0]; Rp = [x0, y0 + sg * b]; } else { Pp = [y0, x0 - a]; Qp = [y0, x0 + a]; Rp = [y0 + sg * b, x0]; } } while ([...Pp, ...Qp, ...Rp].some(v => Math.abs(v) > 9));
  const pts = koStr([['P', ...Pp], ['Q', ...Qp], ['R', ...Rp]]), per = 2 * c + 2 * a;
  const work = koWJ('PR', Pp[0], Pp[1], Rp[0], Rp[1]).concat(koWJ('QR', Qp[0], Qp[1], Rp[0], Rp[1]), [`PQ = ${2 * a} units`, `PR = QR, so PQR is an isosceles triangle. Perimeter = ${c} + ${c} + ${2 * a} = ${per} units`]);
  return GEN_LQ('samaKaki', { pts, c, per, work });
};
KO.bucuKeempat = r => {
  let A, Bv, Cv, Dv; do { A = [r.i(-7, 4), r.i(-7, 4)]; Bv = [A[0] + r.i(2, 7), A[1] + r.i(-2, 2)]; const v = [r.i(-3, 4), r.i(2, 6)]; Cv = [Bv[0] + v[0], Bv[1] + v[1]]; Dv = [A[0] + v[0], A[1] + v[1]]; } while ([...Bv, ...Cv, ...Dv].some(t => Math.abs(t) > 9));
  const M = [(A[0] + Cv[0]) / 2, (A[1] + Cv[1]) / 2], pts = koStr([['A', ...A], ['B', ...Bv], ['C', ...Cv]]), ans = `D${P(...Dv)}`;
  const work = [`Midpoint of AC = ((${fmt(A[0])} + ${par(Cv[0])})/2, (${fmt(A[1])} + ${par(Cv[1])})/2) = ${koP(...M)}`, 'The diagonals of a parallelogram bisect each other, so this point is also the midpoint of BD.'].concat(koWH(Bv[0], Bv[1], M[0], M[1], 'D').slice(1));
  work[2] = `Let D(x, y): ${work[2]}`;
  return GEN_LQ('bucuKeempat', { pts, M: koP(...M), ans, work }, { fig: koFig({ pts: [[A[0], A[1], 'A', 'tx'], [Bv[0], Bv[1], 'B', 'tx'], [Cv[0], Cv[1], 'C', 'tx']], segs: [[A, Bv, 'pa', false, 3.5], [Bv, Cv, 'pa', false, 3.5]], label: 'Three vertices of the parallelogram ABCD' }), figAns: koFig({ polys: [[[A, Bv, Cv, Dv], 'pa']], segs: [[A, Cv, 'mu', true, 2], [Bv, Dv, 'mu', true, 2]], pts: [[A[0], A[1], 'A', 'tx'], [Bv[0], Bv[1], 'B', 'tx'], [Cv[0], Cv[1], 'C', 'tx'], [Dv[0], Dv[1], `D${P(...Dv)}`, 'pk'], [M[0], M[1], '', 'gr']], label: 'Parallelogram ABCD' }) });
};
KO.pusatBulatan = r => {
  const DI = [[6, 8], [8, 6], [0, 8], [6, 0], [0, 10], [10, 0], [0, 4], [4, 0]];
  let A, Bv, a, b; do { [a, b] = r.p(DI); a *= koSg(r); b *= koSg(r); A = [r.i(-7, 7), r.i(-7, 7)]; Bv = [A[0] + a, A[1] + b]; } while (Math.abs(Bv[0]) > 9 || Math.abs(Bv[1]) > 9);
  const d = Math.hypot(a, b), rr = d / 2, M = [(A[0] + Bv[0]) / 2, (A[1] + Bv[1]) / 2];
  const work = koWM(A[0], A[1], Bv[0], Bv[1]).map((w, i) => (i ? w : 'Centre = midpoint of the diameter = ((x₁ + x₂)/2, (y₁ + y₂)/2)')).concat([`Length of diameter = √(${koPr(a)}² + ${koPr(b)}²) = √${d * d} = ${d} units`, `Radius = ${d} ÷ 2 = ${rr} units`]);
  return GEN_LQ('pusatBulatan', { A: P(...A), B: P(...Bv), M: koP(...M), r: rr, ans: `Centre ${koP(...M)}, radius ${rr} units`, work });
};
KO.k73 = r => {
  // (1) rombus
  let h; do { const [a, b, c] = r.p(KOTRI6), M = [r.i(-2, 2), r.i(-2, 2)]; h = { a, b, c, M, A: [M[0] - a, M[1]], B: [M[0], M[1] - b], C: [M[0] + a, M[1]], D: [M[0], M[1] + b] }; } while ([...h.A, ...h.B, ...h.C, ...h.D].some(v => Math.abs(v) > 9));
  // (2) sama kaki, cari k
  let s; do { const [a, b, c] = r.p(KOTRI6.concat([[5, 12, 13]])), x0 = r.i(-3, 3), y0 = r.i(-5, 2); s = { a, b, c, x0, y0, A: [x0 - a, y0], B: [x0 + a, y0], k: y0 + b }; } while (Math.abs(s.A[0]) > 9 || Math.abs(s.B[0]) > 9 || s.k > 10);
  // (3) perjalanan R → S → T
  let j; do { const [a, b, c] = r.p(KOTRI6), R = [r.i(-6, 0), r.i(-6, 0)], S = [R[0] + a, R[1] + b], e = r.p([2, 4, 6]), hor = r.f() < .5, T = hor ? [S[0] + e, S[1]] : [S[0], S[1] + e], sc = r.p([1, 2, 3]); j = { a, b, c, R, S, T, e, s: sc, dir: hor ? 'horizontal' : 'vertical', M: [(R[0] + S[0]) / 2, (R[1] + S[1]) / 2], tot: (c + e) * sc }; } while ([...j.S, ...j.T].some(v => Math.abs(v) > 9));
  // (4) pusat & satu hujung diameter
  let o; do { const C = [r.i(-3, 3), r.i(-3, 3)], [a, b, c] = r.p(KOTRI6), sw = r.f() < .5, A = [C[0] + koSg(r) * (sw ? b : a), C[1] + koSg(r) * (sw ? a : b)]; o = { C, A, B: [2 * C[0] - A[0], 2 * C[1] - A[1]], r: c }; } while ([...o.A, ...o.B].some(v => Math.abs(v) > 9));
  return GEN_LQ('k73', { h, s, j, o });
};

/* ---------- pecahan bertingkat & punca kuasa (25 Nov) ----------
   Penjana di atas menulis teks biasa: √(…), √n, (…)/d, a/b, ½. koFx menukarnya kepada fr()/rt()
   pada output akhir sahaja (logik dalaman yang membanding teks kekal teks biasa). Rajah SVG tidak disentuh. */
const koFx = s => {
  if (typeof s !== 'string' || s.includes('<svg')) return s;
  const close = (t, i) => { let d = 0; for (let j = i; j < t.length; j++) { if (t[j] === '(') d++; else if (t[j] === ')' && --d === 0) return j; } return -1; };
  const open = (t, i) => { let d = 0; for (let j = i; j >= 0; j--) { if (t[j] === ')') d++; else if (t[j] === '(' && --d === 0) return j; } return -1; };
  s = s.replace(/½/g, () => fr(1, 2));
  // pecahan dahulu: kiri = (…) atau token, kanan = (…) atau token
  const TOK = /[\w.₀-₉²³π]/;
  for (let k = 0, i = 0; k < 80; k++) {
    i = s.indexOf('/', i); if (i < 0) break;
    if (s[i - 1] === '<' || s[i + 1] === '>' || s[i - 1] === ' ' || s[i + 1] === ' ') { i++; continue; }
    let a0, num, b1, den;
    if (s[i - 1] === ')') { a0 = open(s, i - 1); if (a0 < 0) { i++; continue; } num = s.slice(a0 + 1, i - 1); if (s[a0 - 1] === '√') num = s.slice(--a0, i); else if (TOK.test(s[a0 - 1] || '')) { while (a0 > 0 && TOK.test(s[a0 - 1])) a0--; num = s.slice(a0, i); } } // 8(z − 2)/7: pekali ikut pengangka
    else { a0 = i; while (a0 > 0 && TOK.test(s[a0 - 1])) a0--; if (s[a0 - 1] === '√') a0--; num = s.slice(a0, i); }
    if (s[i + 1] === '(') { b1 = close(s, i + 1); if (b1 < 0) { i++; continue; } den = s.slice(i + 2, b1); b1++; }
    else { b1 = i + 1; while (b1 < s.length && TOK.test(s[b1])) b1++; den = s.slice(i + 1, b1); }
    if (!num || !den || /[<>]/.test(num + den) || /^[a-zA-Z]{3,}$/.test(num) && /^[a-zA-Z]{3,}$/.test(den) || /^(km|cm|mm|RM)$/.test(num) || num === 'm' && den === 's') { i++; continue; } // perkataan (dan/atau) & unit (km/j) kekal
    const f = fr(num, den); s = s.slice(0, a0) + f + s.slice(b1); i = a0 + f.length;
  }
  // kemudian punca kuasa (termasuk di dalam pecahan): √(…) → rt(…), √n → rt(n)
  for (let k = 0, i; k < 60 && (i = s.search(/√(?!<)/)) >= 0; k++) {
    if (s[i + 1] === '(') { const j = close(s, i + 1); if (j < 0) break; s = s.slice(0, i) + rt(s.slice(i + 2, j)) + s.slice(j + 1); }
    else { const m = /^[\d.]*[a-zA-Zπ]*/.exec(s.slice(i + 1)); if (!m[0]) break; s = s.slice(0, i) + rt(m[0]) + s.slice(i + 1 + m[0].length); }
  }
  return s;
};
const koFixQ = q => {
  if (typeof q === 'string') return koFx(q);
  if (Array.isArray(q)) return q.map(koFixQ);
  if (q && typeof q === 'object') Object.keys(q).forEach(k => { if (k === 'fig' || k === 'figAns') return; q[k] = koFixQ(q[k]); });
  return q;
};
Object.keys(KO).forEach(k => { const f = KO[k]; KO[k] = (...a) => koFixQ(f(...a)); });

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '7.1': {
    m: [() => KO.jarakLurus(koRG), () => KO.jarakRumus(koRG), () => KO.jarakRumus(koRG), () => KO.jarakRajah(koRG), () => KO.bs(koRG, KOBS1)],
    s: [() => KO.jarakDp(koRG), () => KO.cariKoordJ(koRG), () => KO.dekat(koRG)],
    k: [() => KO.k71(koRG)]
  },
  '7.2': {
    m: [() => KO.ttLurus(koRG), () => KO.ttRumus(koRG), () => KO.ttRumus(koRG), () => KO.ttRajah(koRG), () => KO.bs(koRG, KOBS2)],
    s: [() => KO.cariHujung(koRG), () => KO.cariHK(koRG), () => KO.ttDp(koRG)],
    k: [() => KO.k72(koRG)]
  },
  '7.3': {
    m: [() => KO.perimSE(koRG), () => KO.petaJarak(koRG), () => KO.petaTengah(koRG), () => KO.bs(koRG, KOBS3)],
    s: [() => KO.perimTiga(koRG), () => KO.samaKaki(koRG), () => KO.bucuKeempat(koRG), () => KO.pusatBulatan(koRG)],
    k: [() => KO.k73(koRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
// 7.1
WG.jarakLurus = i => KO.jarakLurus(koRW, i);
WG.jarakRumus = () => KO.jarakRumus(koRW);
WG.jarakRajah = () => KO.jarakRajah(koRW);
WG.bs1 = i => KO.bs(koRW, KOBS1, [0, 4][i % 2] + wri(0, 3));
WG.jarakDp = () => KO.jarakDp(koRW);
WG.cariKoordJ = i => KO.cariKoordJ(koRW, i);
WG.dekat = () => KO.dekat(koRW);
WG.k71 = () => KO.k71(koRW);
// 7.2
WG.ttLurus = i => KO.ttLurus(koRW, i);
WG.ttRumus = () => KO.ttRumus(koRW);
WG.ttRajah = () => KO.ttRajah(koRW);
WG.bs2 = i => KO.bs(koRW, KOBS2, [0, 4][i % 2] + wri(0, 3));
WG.cariHujung = () => KO.cariHujung(koRW);
WG.cariHK = () => KO.cariHK(koRW);
WG.ttDp = () => KO.ttDp(koRW);
WG.k72 = () => KO.k72(koRW);
// 7.3
WG.perimSE = () => KO.perimSE(koRW);
WG.petaJarak = () => KO.petaJarak(koRW);
WG.petaTengah = () => KO.petaTengah(koRW);
WG.bs3 = i => KO.bs(koRW, KOBS3, [[0, 1, 2, 3], [4, 5, 6], [7, 0, 1]][i % 3][wri(0, 2)]);
WG.perimTiga = () => KO.perimTiga(koRW);
WG.samaKaki = () => KO.samaKaki(koRW);
WG.bucuKeempat = () => KO.bucuKeempat(koRW);
WG.pusatBulatan = () => KO.pusatBulatan(koRW);
WG.k73 = () => KO.k73(koRW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '7.1': [['m', 'jarakLurus', 5], ['m', 'jarakRumus', 7], ['m', 'jarakRajah', 4], ['m', 'bs1', 2], ['s', 'jarakDp', 3], ['s', 'cariKoordJ', 3], ['s', 'dekat', 3], ['k', 'k71', 3]],
  '7.2': [['m', 'ttLurus', 5], ['m', 'ttRumus', 7], ['m', 'ttRajah', 4], ['m', 'bs2', 2], ['s', 'cariHujung', 4], ['s', 'cariHK', 3], ['s', 'ttDp', 2], ['k', 'k72', 3]],
  '7.3': [['m', 'perimSE', 5], ['m', 'petaJarak', 5], ['m', 'petaTengah', 5], ['m', 'bs3', 3], ['s', 'perimTiga', 3], ['s', 'samaKaki', 2], ['s', 'bucuKeempat', 2], ['s', 'pusatBulatan', 2], ['k', 'k73', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// 4 pilihan unik: jawapan + calon kesilapan biasa, kemudian isian automatik
function koOpts(ans, cands, fill) {
  const seen = new Set([ans]), w = [];
  for (const c of shuffle(cands)) { if (c == null || /NaN|undefined/.test(c)) continue; if (!seen.has(c)) { seen.add(c); w.push(c); } if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 80; k++) { const c = fill(k); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const koKs = k => (k % 2 ? 1 : -1) * Math.ceil(k / 2);
const koMcq = (q, fig, o, reveal) => Object.assign({ type: 'mcq', q, fig, opts: o.opts, c: o.c }, reveal ? { reveal } : {});
const koU = v => `${v} units`;
const CQGEN = {
  jarak: [
    () => {
      const hor = Math.random() < .5; let a, b; do { a = ri(-5, 5); b = ri(-5, 5); } while (Math.abs(a - b) < 2);
      const c0 = ri(-5, 5), [x1, y1, x2, y2] = hor ? [a, c0, b, c0] : [c0, a, c0, b], d = Math.abs(b - a);
      return koMcq(`What is the distance between A${P(x1, y1)} and B${P(x2, y2)}?`, koGFig([[x1, y1, 'am', 'A'], [x2, y2, 'pk', 'B']], [[[x1, y1], [x2, y2], 'am']]), koOpts(koU(d), [koU(Math.abs(Math.abs(a) - Math.abs(b))), koU(Math.abs(a + b)), koU(d + 1), koU(d * 2)].filter(s => s !== '0 units'), k => koU(Math.max(1, d + koKs(k)))));
    },
    () => {
      const t = koPy(koRG, 5, KOTRI6), ad = Math.abs(t.dx), ay = Math.abs(t.dy);
      return koMcq(`Find the distance between A${P(t.x1, t.y1)} and B${P(t.x2, t.y2)}.`, koGFig([[t.x1, t.y1, 'am', 'A'], [t.x2, t.y2, 'pk', 'B']], [[[t.x1, t.y1], [t.x2, t.y2], 'am']]), koOpts(koU(t.d), [koU(ad + ay), koU(`√${Math.abs(ad * ad - ay * ay)}`), koU(Math.abs(ad - ay) || t.d + 2), koU(t.d * t.d)], k => koU(t.d + koKs(k))), koGLegs(t.x1, t.y1, t.x2, t.y2));
    },
    () => {
      if (Math.random() < .5) {
        let x1, y1, x2, y2, s; do { x1 = ri(-5, 5); y1 = ri(-5, 5); x2 = ri(-5, 5); y2 = ri(-5, 5); s = (x2 - x1) ** 2 + (y2 - y1) ** 2; } while (x1 === x2 || y1 === y2 || koSq(s)[0] !== '√');
        const ad = Math.abs(x2 - x1), ay = Math.abs(y2 - y1), v = Math.sqrt(s);
        return koMcq(`The distance between P${P(x1, y1)} and Q${P(x2, y2)}, correct to two decimal places, is`, koGFig([[x1, y1, 'am', 'P'], [x2, y2, 'pk', 'Q']], [[[x1, y1], [x2, y2], 'am']]), koOpts(ko2(v), [ko2(ad + ay), ko2(Math.sqrt(Math.abs(ad * ad - ay * ay))), ko2(s / 2), ko2(v + 1)], k => ko2(v + koKs(k) * .5)), koGLegs(x1, y1, x2, y2));
      }
      const t = koPy(koRG, 5, KOTRI6), up = t.y2 > t.y1;
      return koMcq(`The distance between A(${fmt(t.x1)}, k) and B${P(t.x2, t.y2)} is ${t.d} units and k ${up ? '<' : '>'} ${fmt(t.y2)}. Find the value of k.`, koGFig([[t.x2, t.y2, 'pk', 'B']], [[[t.x1, -KOR], [t.x1, KOR], 'mu', true]]), koOpts(`k = ${fmt(t.y1)}`, [`k = ${fmt(2 * t.y2 - t.y1)}`, `k = ${fmt(t.y2 + t.d)}`, `k = ${fmt(t.y2 - t.d)}`, `k = ${fmt(t.dy)}`], k => `k = ${fmt(t.y1 + koKs(k))}`), gPt(t.x1, t.y1, 'gr', 'A') + koGLegs(t.x1, t.y1, t.x2, t.y2));
    }
  ],
  tengah: [
    () => {
      const hor = Math.random() < .5; let a, b; do { a = ri(-5, 5); b = ri(-5, 5); } while ((a + b) % 2 || Math.abs(a - b) < 2);
      const c0 = ri(-5, 5), [x1, y1, x2, y2] = hor ? [a, c0, b, c0] : [c0, a, c0, b], m = (a + b) / 2, ans = hor ? P(m, c0) : P(c0, m);
      return koMcq(`What is the midpoint of A${P(x1, y1)} and B${P(x2, y2)}?`, koGFig([[x1, y1, 'am', 'A'], [x2, y2, 'pk', 'B']], [[[x1, y1], [x2, y2], 'am']]), koOpts(ans, [hor ? P(a + b, c0) : P(c0, a + b), hor ? P((b - a) / 2, c0) : P(c0, (b - a) / 2), hor ? P(c0, m) : P(m, c0)], k => (hor ? P(m + koKs(k), c0) : P(c0, m + koKs(k)))), gPt(hor ? m : c0, hor ? c0 : m, 'gr'));
    },
    () => {
      const t = koMidPts(koRG, 5, 'even'), ans = koP(t.mx, t.my);
      return koMcq('Based on the diagram, what are the coordinates of the midpoint of AB?', koGFig([[t.x1, t.y1, 'am', 'A'], [t.x2, t.y2, 'pk', 'B']], [[[t.x1, t.y1], [t.x2, t.y2], 'am']]), koOpts(ans, [koP(t.x1 + t.x2, t.y1 + t.y2), koP((t.x2 - t.x1) / 2, (t.y2 - t.y1) / 2), koP(t.my, t.mx)], k => koP(t.mx + koKs(k), t.my)), gPt(t.mx, t.my, 'gr', 'M'));
    },
    () => {
      const t = koMidPts(koRG, 8, Math.random() < .5 ? 'odd' : 'even'), ans = koP(t.mx, t.my);
      const fig = koIn(t.x1, t.y1, t.x2, t.y2) ? koGFig([[t.x1, t.y1, 'am', 'P'], [t.x2, t.y2, 'pk', 'Q']], [[[t.x1, t.y1], [t.x2, t.y2], 'am']]) : koGFig([], []);
      return koMcq(`Find the midpoint of P${P(t.x1, t.y1)} and Q${P(t.x2, t.y2)}.`, fig, koOpts(ans, [koP(t.x1 + t.x2, t.y1 + t.y2), koP((t.x2 - t.x1) / 2, (t.y2 - t.y1) / 2), koP(t.my, t.mx), koP((t.x1 - t.x2) / 2, (t.y1 - t.y2) / 2)], k => koP(t.mx, t.my + koKs(k))), koIn(t.mx, t.my) ? gPt(t.mx, t.my, 'gr', Number.isInteger(t.mx) && Number.isInteger(t.my) ? 'M' : '') : '');
    }
  ],
  hujung: [
    () => {
      let x1, y1, mx, my, x2, y2; do { x1 = ri(-5, 5); y1 = ri(-5, 5); mx = ri(-3, 3); my = ri(-3, 3); x2 = 2 * mx - x1; y2 = 2 * my - y1; } while (!koIn(x2, y2) || (x1 === mx && y1 === my));
      return koMcq(`M${P(mx, my)} is the midpoint of AB and A${P(x1, y1)}. Find the coordinates of B.`, koGFig([[x1, y1, 'am', 'A'], [mx, my, 'gr', 'M']], [[[x1, y1], [mx, my], 'am']]), koOpts(P(x2, y2), [koP((x1 + mx) / 2, (y1 + my) / 2), P(mx - x1, my - y1), P(x1 + mx, y1 + my), P(-x2, -y2)], k => P(x2 + koKs(k), y2)), gPt(x2, y2, 'pk', 'B') + gLine([mx, my], [x2, y2], 'am', .1, true));
    },
    () => {
      let xA, yA, xB, yB; do { xA = ri(-7, 7); yA = ri(-7, 7); xB = ri(-7, 7); yB = ri(-7, 7); } while ((xA + xB) % 2 || (yA + yB) % 2 || xA === xB || yA === yB);
      const mx = (xA + xB) / 2, my = (yA + yB) / 2, ans = `h = ${fmt(xA)}, k = ${fmt(yB)}`;
      return koMcq(`The midpoint of A(h, ${fmt(yA)}) and B(${fmt(xB)}, k) is ${P(mx, my)}. Find h and k.`, koGFig([], []), koOpts(ans, [`h = ${fmt(mx - xB)}, k = ${fmt(my - yA)}`, `h = ${fmt(2 * mx + xB)}, k = ${fmt(2 * my + yA)}`, `h = ${fmt(yB)}, k = ${fmt(xA)}`, `h = ${koN((mx + xB) / 2)}, k = ${koN((my + yA) / 2)}`], k => `h = ${fmt(xA + koKs(k))}, k = ${fmt(yB)}`), koIn(xA, yA, xB, yB) ? gPt(xA, yA, 'am', 'A') + gPt(xB, yB, 'pk', 'B') + gPt(mx, my, 'gr') : '');
    },
    () => {
      let A, Bv, Cv, Dv; do { A = [ri(-5, 1), ri(-5, 0)]; Bv = [A[0] + ri(2, 5), A[1] + ri(-1, 1)]; const v = [ri(-2, 3), ri(2, 5)]; Cv = [Bv[0] + v[0], Bv[1] + v[1]]; Dv = [A[0] + v[0], A[1] + v[1]]; } while (!koIn(...Bv, ...Cv, ...Dv));
      return koMcq(`ABCD is a parallelogram with A${P(...A)}, B${P(...Bv)} and C${P(...Cv)}. Find the coordinates of D.`, koGFig([[A[0], A[1], 'tx', 'A'], [Bv[0], Bv[1], 'tx', 'B'], [Cv[0], Cv[1], 'tx', 'C']], [[A, Bv, 'pa'], [Bv, Cv, 'pa']]), koOpts(P(...Dv), [P(Bv[0] + Cv[0] - A[0], Bv[1] + Cv[1] - A[1]), P(A[0] + Bv[0] - Cv[0], A[1] + Bv[1] - Cv[1]), koP((A[0] + Cv[0]) / 2, (A[1] + Cv[1]) / 2)], k => P(Dv[0] + koKs(k), Dv[1])), gPt(Dv[0], Dv[1], 'pk', 'D') + gLine(Cv, Dv, 'pa', .1, true) + gLine(Dv, A, 'pa', .1, true));
    }
  ],
  masalah: [
    () => {
      let x1, y1, w, h; do { x1 = ri(-5, 1); y1 = ri(-5, 1); w = ri(2, 6); h = ri(2, 5); } while (w === h || !koIn(x1 + w, y1 + h));
      const V = [[x1, y1], [x1 + w, y1], [x1 + w, y1 + h], [x1, y1 + h]], per = Math.random() < .5;
      return koMcq(`What is the ${per ? 'perimeter' : 'area'} of the rectangle ABCD?`, koGFig(V.map((p, i) => [p[0], p[1], 'tx', 'ABCD'[i]]), [], 'Rectangle ABCD', [[V, 'pa']]), per ? koOpts(koU(2 * (w + h)), [koU(w + h), koU(w * h), koU(4 * w)], k => koU(2 * (w + h) + 2 * koKs(k))) : koOpts(`${w * h} unit²`, [`${2 * (w + h)} unit²`, `${w + h} unit²`, `${(w + 1) * (h + 1)} unit²`], k => `${w * h + koKs(k)} unit²`));
    },
    () => {
      let A, Bv, Cv, a, b, c; do { [a, b, c] = pick(KOTRI6); if (Math.random() < .5) [a, b] = [b, a]; A = [ri(-5, 5), ri(-5, 5)]; Bv = [A[0] + (Math.random() < .5 ? -a : a), A[1]]; Cv = [Bv[0], A[1] + (Math.random() < .5 ? -b : b)]; } while (!koIn(...Bv, ...Cv));
      return koMcq('What is the perimeter of the triangle ABC?', koGFig([[A[0], A[1], 'tx', 'A'], [Bv[0], Bv[1], 'tx', 'B'], [Cv[0], Cv[1], 'tx', 'C']], [], 'Triangle ABC', [[[A, Bv, Cv], 'pa']]), koOpts(koU(a + b + c), [koU(a + b), koU(2 * (a + b)), koU(a * b / 2), koU(a + b + a + b)], k => koU(a + b + c + koKs(k))));
    },
    () => {
      if (Math.random() < .5) {
        const DI = [[6, 8], [8, 6], [0, 8], [6, 0], [0, 10], [10, 0], [0, 4], [4, 0]];
        let A, Bv, a, b; do { [a, b] = pick(DI); a *= Math.random() < .5 ? -1 : 1; b *= Math.random() < .5 ? -1 : 1; A = [ri(-5, 5), ri(-5, 5)]; Bv = [A[0] + a, A[1] + b]; } while (!koIn(...Bv));
        const d = Math.hypot(a, b), M = [(A[0] + Bv[0]) / 2, (A[1] + Bv[1]) / 2], ans = `Centre ${koP(...M)}, radius ${d / 2}`;
        return koMcq(`AB is the diameter of a circle, where A${P(...A)} and B${P(...Bv)}. State its centre and radius.`, koGFig([[A[0], A[1], 'am', 'A'], [Bv[0], Bv[1], 'pk', 'B']], [[A, Bv, 'am']]), koOpts(ans, [`Centre ${koP(...M)}, radius ${d}`, `Centre ${koP(a / 2, b / 2)}, radius ${d / 2}`, `Centre ${koP(A[0] + Bv[0], A[1] + Bv[1])}, radius ${d}`], k => `Centre ${koP(M[0] + koKs(k), M[1])}, radius ${d / 2}`), gPt(M[0], M[1], 'gr', 'O'));
      }
      const [a, b, c] = pick(KOTRI6.concat([[5, 12, 13]])), x0 = ri(-2, 2), y0 = ri(-6, 0), Pp = [x0 - a, y0], Qp = [x0 + a, y0], Rp = [x0, y0 + b];
      return koMcq(`The triangle PQR with P${P(...Pp)}, Q${P(...Qp)} and R${P(...Rp)}. What is the length of PR?`, koGFig(koIn(...Pp, ...Qp, ...Rp) ? [[Pp[0], Pp[1], 'tx', 'P'], [Qp[0], Qp[1], 'tx', 'Q'], [Rp[0], Rp[1], 'tx', 'R']] : [], [], 'Triangle PQR', koIn(...Pp, ...Qp, ...Rp) ? [[[Pp, Qp, Rp], 'pu']] : []), koOpts(koU(c), [koU(a + b), koU(2 * a), koU(b), koU(2 * c)], k => koU(c + koKs(k))));
    }
  ]
};
Object.keys(CQGEN).forEach(t => { CQGEN[t] = CQGEN[t].map(f => (...a) => koFixQ(f(...a))); });
const CQT = { jarak: 'Distance between two points', tengah: 'Midpoint', hujung: 'End point', masalah: 'Shapes & maps' };
function koCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.jarak;
  // aras lebih tinggi kadang-kadang mengulang soalan aras lebih rendah supaya pelbagai
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['jarak', 'jarak', 'tengah', 'tengah', 'masalah'] : Object.keys(CQT);
  return koCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return koCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
