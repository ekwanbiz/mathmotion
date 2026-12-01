'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py matriks; jangan sunting dengan tangan. */
/* =================== MATRIKS · SOALAN BAB 2 MATRIKS (Tingkatan 5) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "mx" / "MX".

/* =================== pembantu =================== */
const mxGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const mxFr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = mxGcd(n, d) || 1; n /= g; d /= g; return (n < 0 ? '−' : '') + Math.abs(n) + (d === 1 ? '' : '/' + d); };
const mxV = v => (typeof v === 'string' ? v : fmt(v));
// matriks HTML sebaris
const mxH = (M, c) => `<span class="vec" style="display:inline-grid;grid-template-columns:repeat(${M[0].length},auto);gap:2px 12px;text-align:center;--c:var(--${c || 'tr'})">${M.map(r => r.map(v => `<span>${mxV(v)}</span>`).join('')).join('')}</span>`;
// matriks teks (untuk pilihan jawapan games)
const mxT = M => '[' + M.map(r => r.map(mxV).join('  ')).join(' ; ') + ']';
const mxMul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
const mxAdd = (A, B, s = 1) => A.map((r, i) => r.map((v, j) => v + s * B[i][j]));
const mxSc = (k, A) => A.map(r => r.map(v => k * v));
const mxDet = A => A[0][0] * A[1][1] - A[0][1] * A[1][0];
const mxAdj = A => [[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]];
const mxEq = (A, B) => JSON.stringify(A) === JSON.stringify(B);
const mxK = d => (d === 1 ? '' : d === -1 ? '−' : `${fr(1, par(d))} `);
const mxXY = [['<i>x</i>'], ['<i>y</i>']];
// songsang sebagai teks HTML
const mxInvH = A => { const d = mxDet(A), J = mxAdj(A); return J.every(r => r.every(v => v % d === 0)) ? mxH(mxSc(1 / d, J).map(r => r.map(v => v + 0))) : `${d < 0 ? '−' : ''}${fr(1, Math.abs(d))} ${mxH(J)}`; };
const mxInvT = A => { const d = mxDet(A), J = mxAdj(A); return J.every(r => r.every(v => v % d === 0)) ? mxT(mxSc(1 / d, J).map(r => r.map(v => v + 0))) : `${d < 0 ? '−' : ''}${fr(1, Math.abs(d))} ${mxT(J)}`; };
const mxRand = (r, m, n, lo = -6, hi = 9) => Array.from({ length: m }, () => Array.from({ length: n }, () => r.i(lo, hi)));
const MXRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random(), n: (a, b) => nz(a, b) };
const MXRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR(), n: (a, b) => wnz(a, b) };
const mxOrd = M => `${M.length} × ${M[0].length}`;
const MXJ = [['Shop A', 'Shop B', 'Shop C'], ['Class 5A', 'Class 5B', 'Class 5C'], ['Red Team', 'Blue Team', 'Green Team']];
const MXK = [['apples', 'oranges', 'bananas'], ['male', 'female', 'teachers'], ['gold', 'silver', 'bronze']];
// matriks 2 × 2 dengan penentu bukan sifar (penentu kecil)
function mxInv2(r, dets) { let A; do { A = [[r.n(-5, 6), r.i(-4, 5)], [r.i(-4, 5), r.n(-5, 6)]]; } while (!dets.includes(mxDet(A))); return A; }

/* =================== rajah (SVG, var(--…)) =================== */
function mxSvgM(M, x, y, c, hl) {
  const cw = 46, rh = 40, w = M[0].length * cw + 16, h = M.length * rh;
  let s = `<path d="M${x + 9} ${y}H${x}V${y + h}H${x + 9}M${x + w - 9} ${y}H${x + w}V${y + h}H${x + w - 9}" fill="none" style="stroke:var(--${c || 'tr'})" stroke-width="3" stroke-linecap="round"/>`;
  M.forEach((r, i) => r.forEach((v, j) => { const k = hl && hl.some(([a, b]) => a === i && b === j); s += `<text x="${x + 8 + cw * j + cw / 2}" y="${y + rh * i + rh / 2}" style="fill:var(--${k ? 'am' : 'tx'})" font-size="21" font-weight="800" text-anchor="middle" dominant-baseline="central">${mxV(v)}</text>`; }));
  return { s, w, h };
}
// kad: senarai [label, matriks] sebaris
function mxCard(items, sub, hl) {
  let x = 16, s = '';
  const tot = items.reduce((t, [l, M]) => t + (l ? l.length * 13 + 14 : 0) + M[0].length * 46 + 16 + 18, 0) - 18;
  x = Math.max(12, (340 - tot) / 2);
  items.forEach(([l, M]) => {
    if (l) { s += `<text x="${x}" y="72" style="fill:var(--tx)" font-size="21" font-weight="800" dominant-baseline="central">${l}</text>`; x += l.length * 13 + 14; }
    const o = mxSvgM(M, x, 72 - M.length * 20, 'tr', hl); s += o.s; x += o.w + 18;
  });
  const W = Math.max(340, x + 4);
  return `<svg viewBox="0 0 ${W} 150" role="img" aria-label="Matrix" font-family="Inter, sans-serif"><rect x="4" y="4" width="${W - 8}" height="142" rx="20" style="fill:var(--surf);stroke:var(--bd)" stroke-width="2"/>${s}${sub ? `<text x="${W / 2}" y="130" style="fill:var(--mu)" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">${sub}</text>` : ''}</svg>`;
}
// jadual data (SVG)
function mxTab(rows, cols, M) {
  const cw = 92, rh = 36, L = 120, W = L + cols.length * cw + 10, Hh = 40 + rows.length * rh + 10;
  let s = cols.map((c, j) => `<text x="${L + cw * j + cw / 2}" y="22" style="fill:var(--pk)" font-size="14" font-weight="800" text-anchor="middle" dominant-baseline="central">${c}</text>`).join('');
  rows.forEach((r, i) => {
    s += `<text x="10" y="${40 + rh * i + rh / 2}" style="fill:var(--tr)" font-size="14" font-weight="800" dominant-baseline="central">${r}</text>`;
    M[i].forEach((v, j) => { s += `<rect x="${L + cw * j + 4}" y="${40 + rh * i + 3}" width="${cw - 8}" height="${rh - 6}" rx="7" style="fill:var(--surf);stroke:var(--bd)" stroke-width="1.5"/><text x="${L + cw * j + cw / 2}" y="${40 + rh * i + rh / 2}" style="fill:var(--tx)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="central">${v}</text>`; });
  });
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Jadual data" font-family="Inter, sans-serif">${s}</svg>`;
}
// dua garis lurus dan titik persilangan
function mxGraf(A, b, x, y) {
  const W = 340, H = 260, x0 = Math.min(x, 0) - 4, x1 = Math.max(x, 0) + 4, y0 = Math.min(y, 0) - 4, y1 = Math.max(y, 0) + 4;
  const X = v => 20 + (v - x0) * (W - 40) / (x1 - x0), Y = v => H - 20 - (v - y0) * (H - 40) / (y1 - y0);
  let s = `<line x1="20" y1="${Y(0)}" x2="${W - 20}" y2="${Y(0)}" style="stroke:var(--mu)" stroke-width="2"/><line x1="${X(0)}" y1="20" x2="${X(0)}" y2="${H - 20}" style="stroke:var(--mu)" stroke-width="2"/>`;
  [[0, 'tr'], [1, 'pk']].forEach(([i, c]) => {
    const [p, q] = A[i], k = b[i][0]; let pts;
    if (q !== 0) pts = [[x0, (k - p * x0) / q], [x1, (k - p * x1) / q]]; else pts = [[k / p, y0], [k / p, y1]];
    s += `<line x1="${X(pts[0][0]).toFixed(1)}" y1="${Y(pts[0][1]).toFixed(1)}" x2="${X(pts[1][0]).toFixed(1)}" y2="${Y(pts[1][1]).toFixed(1)}" style="stroke:var(--${c})" stroke-width="3.5"/>`;
  });
  s += `<circle cx="${X(x)}" cy="${Y(y)}" r="6" style="fill:var(--am)"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Dua garis lurus bersilang" font-family="Inter, sans-serif"><defs><clipPath id="mxc"><rect x="20" y="20" width="${W - 40}" height="${H - 40}"/></clipPath></defs><g clip-path="url(#mxc)">${s}</g></svg>`;
}

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 2.1.1 ---------- */
  peringkat: [
    ({ A }) => ({ q: `State the order of the matrix ${mxH(A)}.` }),
    ({ A }) => ({ q: `How many rows and columns does the matrix ${mxH(A)} have? Hence, state its order.` }),
    ({ A }) => ({ q: `Determine the order of the matrix <i>P</i> = ${mxH(A)}.` }),
    ({ A, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the order of the matrix ${mxH(A)} is ${A[0].length} × ${A.length}. Is ${N} correct?` }, salah(N, ans, 'The order is written as number of rows × number of columns.')); }
  ],
  unsur: [
    ({ A, i, j }) => ({ q: `Given <i>A</i> = ${mxH(A)}. State the element <i>a</i><sub>${i}${j}</sub>.` }),
    ({ A, i, j }) => ({ q: `For the matrix <i>A</i> = ${mxH(A)}, what is the element in row ${i} and column ${j}?` }),
    ({ A, i, j }) => ({ q: `Matrix <i>A</i> = ${mxH(A)}. Find the value of <i>a</i><sub>${i}${j}</sub>.` }),
    ({ A, v }) => ({ q: `Given <i>A</i> = ${mxH(A)}. Identify the position of the element ${fmt(v)} in the form <i>a</i><sub>ij</sub>.`, rev: true })
  ],
  wakil: [
    ({ what }) => ({ q: `The table below shows ${what}. Represent the information in the form of a matrix and state its order.` }),
    ({ what }) => ({ q: `Write a matrix that represents ${what} in the table below. What is the order of the matrix?` }),
    ({ what }) => ({ q: `Based on the table below about ${what}, form matrix <i>M</i> and state the order of <i>M</i>.` })
  ],
  sama: [
    ({ L, R }) => ({ q: `Given ${mxH(L)} = ${mxH(R)}. Find the value of <i>x</i> and of <i>y</i>.` }),
    ({ L, R }) => ({ q: `Two matrices ${mxH(L)} and ${mxH(R)} are equal. Calculate the values of <i>x</i> and <i>y</i>.` }),
    ({ L, R }) => ({ q: `If ${mxH(L)} = ${mxH(R)}, determine the values of <i>x</i> and <i>y</i>.` })
  ],
  bina: [
    ({ m, n, rule }) => ({ q: `Construct matrix <i>A</i> of order ${m} × ${n} with <i>a</i><sub>ij</sub> = ${rule}.` }),
    ({ m, n, rule }) => ({ q: `Matrix <i>A</i> of order ${m} × ${n} has elements <i>a</i><sub>ij</sub> = ${rule}. Write matrix <i>A</i>.` }),
    ({ m, n, rule }) => ({ q: `Write the ${m} × ${n} matrix whose elements are given by <i>a</i><sub>ij</sub> = ${rule}.` })
  ],
  k211: [
    ({ L, R }) => ({ q: `Given ${mxH(L)} = ${mxH(R)}. (a) State the order of the matrix. (b) Find the values of <i>x</i>, <i>y</i> and <i>z</i>.` }),
    ({ L, R }) => ({ q: `The matrices ${mxH(L)} and ${mxH(R)} are equal. Find the values of <i>x</i>, <i>y</i> and <i>z</i>, then state the element <i>a</i><sub>22</sub> of the matrix.` }),
    ({ L, R }) => ({ q: `If ${mxH(L)} = ${mxH(R)}, calculate the values of <i>x</i>, <i>y</i> and <i>z</i>. Show your working.` })
  ],
  /* ---------- 2.2.1 ---------- */
  tambah: [
    ({ A, B }) => ({ q: `Calculate ${mxH(A)} + ${mxH(B, 'pu')}.` }),
    ({ A, B }) => ({ q: `Given <i>A</i> = ${mxH(A)} and <i>B</i> = ${mxH(B, 'pu')}. Find <i>A</i> + <i>B</i>.` }),
    ({ A, B }) => ({ q: `Simplify ${mxH(A)} + ${mxH(B, 'pu')}.` })
  ],
  tolak: [
    ({ A, B }) => ({ q: `Calculate ${mxH(A)} − ${mxH(B, 'pu')}.` }),
    ({ A, B }) => ({ q: `Given <i>P</i> = ${mxH(A)} and <i>Q</i> = ${mxH(B, 'pu')}. Find <i>P</i> − <i>Q</i>.` }),
    ({ A, B }) => ({ q: `Find the difference ${mxH(A)} − ${mxH(B, 'pu')}.` }),
    ({ A, B, ans, wrong }) => { const N = vnama(); return Object.assign({ q: `${N} calculated ${mxH(A)} − ${mxH(B, 'pu')} and obtained ${mxH(wrong, 'rd')}. Is ${N} correct?` }, salah(N, ans, 'Subtract each corresponding element and be careful with negative numbers.')); }
  ],
  skalar: [
    ({ k, A }) => ({ q: `Calculate ${fmt(k)}${mxH(A)}.` }),
    ({ k, A }) => ({ q: `Given <i>A</i> = ${mxH(A)}. Find ${fmt(k)}<i>A</i>.` }),
    ({ k, A }) => ({ q: `Multiply the matrix ${mxH(A)} by the scalar ${fmt(k)}.` })
  ],
  gabung: [
    ({ p, q, A, B }) => ({ q: `Given <i>A</i> = ${mxH(A)} and <i>B</i> = ${mxH(B, 'pu')}. Find ${p}<i>A</i> − ${q === 1 ? '' : q}<i>B</i>.` }),
    ({ p, q, A, B }) => ({ q: `Calculate ${p}${mxH(A)} − ${q === 1 ? '' : q}${mxH(B, 'pu')}.` }),
    ({ p, q, A, B }) => ({ q: `If <i>A</i> = ${mxH(A)} and <i>B</i> = ${mxH(B, 'pu')}, express ${p}<i>A</i> − ${q === 1 ? '' : q}<i>B</i> as a single matrix.` })
  ],
  persX: [
    ({ k, A, B }) => ({ q: `Find matrix <i>X</i> if ${k}<i>X</i> + ${mxH(A)} = ${mxH(B, 'pu')}.` }),
    ({ k, A, B }) => ({ q: `Solve the matrix equation ${k}<i>X</i> + ${mxH(A)} = ${mxH(B, 'pu')}.` }),
    ({ k, A, B }) => ({ q: `Given ${k}<i>X</i> + ${mxH(A)} = ${mxH(B, 'pu')}. Determine matrix <i>X</i>.` })
  ],
  k221: [
    ({ L1, L2, R }) => ({ q: `Given ${L1} + ${L2} = ${R}. Find the values of <i>x</i>, <i>y</i> and <i>z</i>.` }),
    ({ L1, L2, R }) => ({ q: `The matrix equation ${L1} + ${L2} = ${R} is given. Calculate the values of <i>x</i>, <i>y</i> and <i>z</i>.` }),
    ({ L1, L2, R }) => ({ q: `Determine the values of <i>x</i>, <i>y</i> and <i>z</i> that satisfy ${L1} + ${L2} = ${R}.` })
  ],
  /* ---------- 2.2.3 ---------- */
  perAB: [
    ({ a, b }) => ({ q: `Matrix <i>A</i> has the order ${a} and matrix <i>B</i> has the order ${b}. Is <i>AB</i> defined? If yes, state the order of <i>AB</i>.` }),
    ({ a, b }) => ({ q: `Given the order of <i>A</i> is ${a} and the order of <i>B</i> is ${b}. Determine whether the product <i>AB</i> can be performed and its order.` }),
    ({ a, b }) => ({ q: `Can a ${a} matrix be multiplied by a ${b} matrix (in that order)? State the order of the product if possible.` })
  ],
  darabV: [
    ({ A, B }) => ({ q: `Calculate ${mxH(A)}${mxH(B, 'pk')}.` }),
    ({ A, B }) => ({ q: `Find the product ${mxH(A)} × ${mxH(B, 'pk')}.` }),
    ({ A, B }) => ({ q: `Given <i>A</i> = ${mxH(A)} and <i>B</i> = ${mxH(B, 'pk')}. Find <i>AB</i>.` })
  ],
  darab22: [
    ({ A, B }) => ({ q: `Calculate ${mxH(A)}${mxH(B, 'pk')}.` }),
    ({ A, B }) => ({ q: `Given <i>P</i> = ${mxH(A)} and <i>Q</i> = ${mxH(B, 'pk')}. Find <i>PQ</i>.` }),
    ({ A, B }) => ({ q: `Multiply ${mxH(A)} by ${mxH(B, 'pk')} (in that order).` })
  ],
  kuasa: [
    ({ A }) => ({ q: `Given <i>A</i> = ${mxH(A)}. Find <i>A</i>².` }),
    ({ A }) => ({ q: `Calculate <i>A</i>² for <i>A</i> = ${mxH(A)}.` }),
    ({ A, ans, wrong }) => { const N = vnama(); return Object.assign({ q: `${N} says if <i>A</i> = ${mxH(A)}, then <i>A</i>² = ${mxH(wrong, 'rd')}. Is ${N} correct?` }, salah(N, ans, '<i>A</i>² = <i>A</i> × <i>A</i> using row × column, not the square of each element.')); }
  ],
  identiti: [
    ({ A }) => ({ q: `Given <i>A</i> = ${mxH(A)} and <i>I</i> is the 2 × 2 identity matrix. Find <i>AI</i> − <i>A</i> + 2<i>I</i>.` }),
    ({ A }) => ({ q: `If <i>I</i> is the identity matrix and <i>A</i> = ${mxH(A)}, calculate <i>IA</i> + 2<i>I</i> − <i>A</i>.` }),
    ({ A }) => ({ q: `Simplify <i>AI</i> + 2<i>I</i> − <i>IA</i> with <i>A</i> = ${mxH(A)}.` })
  ],
  k223: [
    ({ A, B, R }) => ({ q: `Given ${mxH(A)}${mxH(B, 'pk')} = ${mxH(R, 'am')}. Find the value of <i>h</i> and of <i>k</i>.` }),
    ({ A, B, R }) => ({ q: `The product ${mxH(A)}${mxH(B, 'pk')} is ${mxH(R, 'am')}. Calculate the values of <i>h</i> and <i>k</i>.` }),
    ({ A, B, R }) => ({ q: `Find the values of <i>h</i> and <i>k</i> if ${mxH(A)}${mxH(B, 'pk')} = ${mxH(R, 'am')}.` })
  ],
  /* ---------- 2.2.5 ---------- */
  penentu: [
    ({ A }) => ({ q: `Find the determinant of the matrix ${mxH(A)}.` }),
    ({ A }) => ({ q: `Calculate |<i>A</i>| if <i>A</i> = ${mxH(A)}. Does <i>A</i> have an inverse?` }),
    ({ A }) => ({ q: `Determine whether the matrix ${mxH(A)} has an inverse matrix. Give a reason.` })
  ],
  songsang: [
    ({ A }) => ({ q: `Find the inverse matrix of ${mxH(A)}.` }),
    ({ A }) => ({ q: `Given <i>A</i> = ${mxH(A)}. Find <i>A</i><sup>−1</sup>.` }),
    ({ A }) => ({ q: `Determine the inverse of the matrix <i>M</i> = ${mxH(A)}.` })
  ],
  semakS: [
    ({ A, B }) => ({ q: `Determine whether ${mxH(B, 'pu')} is the inverse matrix of ${mxH(A)}.` }),
    ({ A, B }) => ({ q: `Is <i>B</i> = ${mxH(B, 'pu')} the inverse of <i>A</i> = ${mxH(A)}? Show by multiplying.` }),
    ({ A, B }) => { const N = vnama(); return { q: `${N} says ${mxH(B, 'pu')} is the inverse of ${mxH(A)}. Check ${N}’s claim by finding the product of both matrices.` }; }
  ],
  bentukMx: [
    ({ e1, e2 }) => ({ q: `Write the simultaneous linear equations ${e1} and ${e2} in the form of matrices.` }),
    ({ e1, e2 }) => ({ q: `Express ${e1}, ${e2} in the form <i>AX</i> = <i>B</i>.` }),
    ({ e1, e2 }) => ({ q: `The equations ${e1} and ${e2} are given. Form the equivalent matrix equation.` })
  ],
  serentak: [
    ({ e1, e2 }) => ({ q: `Using the matrix method, solve the simultaneous linear equations ${e1} and ${e2}.` }),
    ({ e1, e2 }) => ({ q: `Use the inverse matrix to find <i>x</i> and <i>y</i> that satisfy ${e1} and ${e2}.` }),
    ({ e1, e2 }) => ({ q: `Solve ${e1} and ${e2} using the matrix method. Hence, state the point of intersection of the two lines.` })
  ],
  masalah: [
    ({ sit }) => ({ q: `${sit} Form a matrix equation and use the matrix method to find the answer.` }),
    ({ sit }) => ({ q: `${sit} Solve this problem using the matrix method.` }),
    ({ sit }) => ({ q: `${sit} Write two linear equations, express them in the form of matrices and solve.` })
  ]
};

/* =================== pembina soalan (r = MXRG atau MXRW) =================== */
const MX = {};
const mxDim = r => { let m, n; do { m = r.i(1, 3); n = r.i(1, 3); } while (m * n === 1); return [m, n]; };
MX.peringkat = r => {
  const [m, n] = mxDim(r), A = mxRand(r, m, n, -9, 12), ans = `${m} × ${n}`;
  return GEN_LQ('peringkat', { A, ans, work: [`Number of rows = ${m}, number of columns = ${n}.`, `Order = ${m} × ${n}`] });
};
MX.unsur = r => {
  const m = r.i(2, 3), n = r.i(2, 3); let A; do { A = mxRand(r, m, n, -9, 12); } while (new Set(A.flat()).size < m * n);
  const i = r.i(1, m), j = r.i(1, n), v = A[i - 1][j - 1];
  const o = GEN_LQ('unsur', { A, i, j, v, ans: fmt(v), work: [`Row ${i}, column ${j}.`, `<i>a</i><sub>${i}${j}</sub> = ${fmt(v)}`] });
  if (o.q.includes('Identify')) { o.ans = `<i>a</i><sub>${i}${j}</sub>`; o.work = [`${fmt(v)} is in row ${i} and column ${j}.`]; }
  return o;
};
MX.wakil = r => {
  const t = r.i(0, 2), m = r.i(2, 3), n = r.i(2, 3), rows = MXJ[t].slice(0, m), cols = MXK[t].slice(0, n), M = mxRand(r, m, n, 3, 48);
  const what = ['the number of fruits sold by several shops', 'the number of pupils in several classes', 'the number of medals won by several teams'][t];
  const fig = mxTab(rows, cols, M);
  return GEN_LQ('wakil', { what, ans: `<i>M</i> = ${mxH(M)}, order ${m} × ${n}`, work: ['Each row of the table becomes a row of the matrix; each column of the table becomes a column of the matrix.', `Order = ${m} rows × ${n} columns = ${m} × ${n}`] }, { fig });
};
MX.sama = r => {
  const x = r.n(-6, 8), y = r.n(-6, 8), p = r.i(2, 4), a = r.i(-6, 6), b = r.n(-5, 7), c = r.i(-9, 9), d = r.i(-9, 9);
  const L = [[`${p}<i>x</i> ${a < 0 ? '−' : '+'} ${Math.abs(a)}`.replace(' + 0', '').replace(' − 0', ''), c], [d, `<i>y</i> ${b < 0 ? '−' : '+'} ${Math.abs(b)}`]];
  const R = [[p * x + a, c], [d, y + b]];
  return GEN_LQ('sama', { L, R, ans: `<i>x</i> = ${fmt(x)}, <i>y</i> = ${fmt(y)}`, work: [`Equate the corresponding elements: ${p}<i>x</i>${a ? (a < 0 ? ' − ' : ' + ') + Math.abs(a) : ''} = ${fmt(p * x + a)}`, `${p}<i>x</i> = ${fmt(p * x)} → <i>x</i> = ${fmt(x)}`, `<i>y</i> ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${fmt(y + b)} → <i>y</i> = ${fmt(y)}`] });
};
MX.bina = r => {
  const m = r.i(2, 3), n = r.i(2, 3), p = r.i(1, 3), q = r.n(-3, 3), t = r.i(0, 1);
  const f = t ? (i, j) => p * i + q * j : (i, j) => p * i * j + q;
  const rule = t ? `${p === 1 ? '' : p}<i>i</i> ${q < 0 ? '−' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}<i>j</i>` : `${p === 1 ? '' : p}<i>ij</i> ${q < 0 ? '−' : '+'} ${Math.abs(q)}`;
  const A = Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => f(i + 1, j + 1)));
  return GEN_LQ('bina', { m, n, rule, ans: `<i>A</i> = ${mxH(A)}`, work: [`<i>a</i><sub>11</sub> = ${fmt(f(1, 1))}, <i>a</i><sub>12</sub> = ${fmt(f(1, 2))}, <i>a</i><sub>21</sub> = ${fmt(f(2, 1))}, …`, `<i>A</i> = ${mxH(A)}`] });
};
MX.k211 = r => {
  const x = r.n(-5, 6), y = r.n(-5, 6), z = r.n(-5, 6), a = r.i(2, 4), b = r.i(2, 5), c = r.i(-8, 8);
  // [ax  c ; x + y  z − y] = [a*x  c ; x+y  z−y]
  const L = [[`${a}<i>x</i>`, c], [`<i>x</i> + <i>y</i>`, `${b}<i>z</i> − <i>y</i>`]], R = [[a * x, c], [x + y, b * z - y]];
  return GEN_LQ('k211', { L, R, ans: `2 × 2; <i>x</i> = ${fmt(x)}, <i>y</i> = ${fmt(y)}, <i>z</i> = ${fmt(z)}`, work: ['Order 2 × 2.', `${a}<i>x</i> = ${fmt(a * x)} → <i>x</i> = ${fmt(x)}`, `<i>x</i> + <i>y</i> = ${fmt(x + y)} → <i>y</i> = ${fmt(x + y)} − ${par(x)} = ${fmt(y)}`, `${b}<i>z</i> − <i>y</i> = ${fmt(b * z - y)} → ${b}<i>z</i> = ${fmt(b * z)} → <i>z</i> = ${fmt(z)}`, `<i>a</i><sub>22</sub> = ${fmt(b * z - y)}`] });
};
/* 2.2.1 */
const mx2 = r => { const m = r.i(1, 3), n = r.i(m === 1 ? 2 : 1, 3); return [m, n]; };
MX.tambah = r => {
  const [m, n] = mx2(r), A = mxRand(r, m, n, -8, 9), B = mxRand(r, m, n, -8, 9), S = mxAdd(A, B);
  return GEN_LQ('tambah', { A, B, ans: mxH(S), work: ['Add the corresponding elements.', `= ${mxH(A.map((row, i) => row.map((v, j) => `${fmt(v)} + ${par(B[i][j])}`)))}`, `= ${mxH(S)}`] });
};
MX.tolak = r => {
  const [m, n] = mx2(r), A = mxRand(r, m, n, -8, 9); let B; do { B = mxRand(r, m, n, -8, 9); } while (!B.flat().some(v => v < 0));
  const D = mxAdd(A, B, -1), wrong = A.map((row, i) => row.map((v, j) => v - Math.abs(B[i][j])));
  return GEN_LQ('tolak', { A, B, wrong, ans: mxH(D), work: ['Subtract the corresponding elements.', `= ${mxH(A.map((row, i) => row.map((v, j) => `${fmt(v)} − ${par(B[i][j])}`)))}`, `= ${mxH(D)}`] });
};
MX.skalar = r => {
  const [m, n] = mx2(r), A = mxRand(r, m, n, -6, 9), k = r.p([2, 3, 4, 5, -2, -3, -1]), K = mxSc(k, A);
  return GEN_LQ('skalar', { k, A, ans: mxH(K), work: [`Multiply each element by ${fmt(k)}.`, `= ${mxH(A.map(row => row.map(v => `${fmt(k)} × ${par(v)}`)))}`, `= ${mxH(K)}`] });
};
MX.gabung = r => {
  const A = mxRand(r, 2, 2, -5, 7), B = mxRand(r, 2, 2, -5, 7), p = r.i(2, 3), q = r.i(1, 3), R = mxAdd(mxSc(p, A), mxSc(q, B), -1);
  return GEN_LQ('gabung', { p, q, A, B, ans: mxH(R), work: [`${p}<i>A</i> = ${mxH(mxSc(p, A))}`, `${q === 1 ? '' : q}<i>B</i> = ${mxH(mxSc(q, B))}`, `${p}<i>A</i> − ${q === 1 ? '' : q}<i>B</i> = ${mxH(R)}`] });
};
MX.persX = r => {
  const k = r.i(2, 4), X = mxRand(r, 1 + r.i(0, 1), 2, -5, 6), A = mxRand(r, X.length, 2, -8, 8), B = mxAdd(mxSc(k, X), A);
  return GEN_LQ('persX', { k, A, B, ans: `<i>X</i> = ${mxH(X)}`, work: [`${k}<i>X</i> = ${mxH(B)} − ${mxH(A)} = ${mxH(mxSc(k, X))}`, `<i>X</i> = ${fr(1, k)} × ${mxH(mxSc(k, X))} = ${mxH(X)}`] });
};
MX.k221 = r => {
  const x = r.n(-5, 6), y = r.n(-5, 6), z = r.n(-4, 5), k = r.i(2, 3), a = r.i(-6, 6), b = r.i(-6, 6), c = r.n(1, 4);
  // k[x 3 ; a 2] + [b y ; z c] = [kx+b  3k+y ; ka+z  2k+c]
  const L1 = `${k}${mxH([['<i>x</i>', 3], [a, 2]])}`, L2 = mxH([[b, '<i>y</i>'], ['<i>z</i>', c]], 'pu'), R = mxH([[k * x + b, 3 * k + y], [k * a + z, 2 * k + c]], 'am');
  return GEN_LQ('k221', { L1, L2, R, ans: `<i>x</i> = ${fmt(x)}, <i>y</i> = ${fmt(y)}, <i>z</i> = ${fmt(z)}`, work: [`${k}${mxH([['<i>x</i>', 3], [a, 2]])} = ${mxH([[`${k}<i>x</i>`, 3 * k], [k * a, 2 * k]])}`, `${k}<i>x</i> + ${par(b)} = ${fmt(k * x + b)} → <i>x</i> = ${fmt(x)}`, `${3 * k} + <i>y</i> = ${fmt(3 * k + y)} → <i>y</i> = ${fmt(y)}`, `${fmt(k * a)} + <i>z</i> = ${fmt(k * a + z)} → <i>z</i> = ${fmt(z)}`] });
};
/* 2.2.3 */
MX.perAB = (r, i) => {
  const ok = i == null ? r.f() < .65 : i % 3 !== 2, m = r.i(1, 4), n = r.i(1, 4), p = r.i(1, 4); let n2 = n;
  if (!ok) do { n2 = r.i(1, 4); } while (n2 === n);
  const a = `${m} × ${n}`, b = `${n2} × ${p}`;
  return GEN_LQ('perAB', { a, b, ans: ok ? `Yes, <i>AB</i> is of order ${m} × ${p}` : 'Not defined', work: [ok ? `Columns of <i>A</i> = ${n} = rows of <i>B</i>.` : `Columns of <i>A</i> = ${n} ≠ rows of <i>B</i> = ${n2}.`, ok ? `Order of <i>AB</i> = ${m} × ${p}` : '<i>AB</i> cannot be calculated.'] });
};
MX.darabV = r => {
  const t = r.i(0, 2); let A, B;
  if (t === 0) { A = mxRand(r, 1, 2, -5, 6); B = mxRand(r, 2, 1, -5, 6); }
  else if (t === 1) { A = mxRand(r, 2, 2, -5, 6); B = mxRand(r, 2, 1, -5, 6); }
  else { A = mxRand(r, 1, 2, -5, 6); B = mxRand(r, 2, 2, -5, 6); }
  const R = mxMul(A, B);
  return GEN_LQ('darabV', { A, B, ans: mxH(R), work: [`(${mxOrd(A)})(${mxOrd(B)}) → ${mxOrd(R)}`].concat(R.map((row, i) => row.map((v, j) => `(${i + 1}, ${j + 1}): ${A[i].map((a, k) => `(${fmt(a)})(${fmt(B[k][j])})`).join(' + ')} = ${fmt(v)}`).join('; '))).concat([`= ${mxH(R)}`]) });
};
MX.darab22 = r => {
  const A = mxRand(r, 2, 2, -4, 6), B = mxRand(r, 2, 2, -4, 6), R = mxMul(A, B);
  return GEN_LQ('darab22', { A, B, ans: mxH(R), work: R.map((row, i) => row.map((v, j) => `(${i + 1}, ${j + 1}): (${fmt(A[i][0])})(${fmt(B[0][j])}) + (${fmt(A[i][1])})(${fmt(B[1][j])}) = ${fmt(v)}`).join('; ')).concat([`= ${mxH(R)}`]) });
};
MX.kuasa = r => {
  const A = mxRand(r, 2, 2, -4, 5), R = mxMul(A, A), wrong = mxSc(1, A.map(row => row.map(v => v * v)));
  if (mxEq(R, wrong)) A[0][1] = A[0][1] + 1;
  const R2 = mxMul(A, A), W2 = A.map(row => row.map(v => v * v));
  return GEN_LQ('kuasa', { A, wrong: W2, ans: `<i>A</i>² = ${mxH(R2)}`, work: [`<i>A</i>² = ${mxH(A)}${mxH(A)}`].concat(R2.map((row, i) => row.map((v, j) => `(${fmt(A[i][0])})(${fmt(A[0][j])}) + (${fmt(A[i][1])})(${fmt(A[1][j])}) = ${fmt(v)}`).join('; '))).concat([`= ${mxH(R2)}`]) });
};
MX.identiti = r => {
  const A = mxRand(r, 2, 2, -6, 9), R = [[2, 0], [0, 2]];
  return GEN_LQ('identiti', { A, ans: mxH(R), work: ['<i>AI</i> = <i>IA</i> = <i>A</i>', '<i>A</i> − <i>A</i> + 2<i>I</i> = 2<i>I</i>', `= ${mxH(R)}`] });
};
MX.k223 = r => {
  const A = [[r.n(1, 4), r.n(-3, 4)], [r.n(-3, 4), r.n(1, 5)]], h = r.n(-4, 5), k = r.n(-4, 5), Bv = [[h], [k]], R = mxMul(A, Bv);
  if (mxDet(A) === 0) A[1][1]++;
  const R2 = mxMul(A, Bv);
  return GEN_LQ('k223', { A, B: [['<i>h</i>'], ['<i>k</i>']], R: R2, ans: `<i>h</i> = ${fmt(h)}, <i>k</i> = ${fmt(k)}`, work: [`${fmt(A[0][0])}<i>h</i> ${A[0][1] < 0 ? '−' : '+'} ${Math.abs(A[0][1])}<i>k</i> = ${fmt(R2[0][0])} … (1)`, `${fmt(A[1][0])}<i>h</i> ${A[1][1] < 0 ? '−' : '+'} ${Math.abs(A[1][1])}<i>k</i> = ${fmt(R2[1][0])} … (2)`, `Solve simultaneously: <i>h</i> = ${fmt(h)}, <i>k</i> = ${fmt(k)}`, `Check: ${fmt(A[0][0])}(${fmt(h)}) + ${par(A[0][1])}(${fmt(k)}) = ${fmt(R2[0][0])} ✓`] });
};
/* 2.2.5 */
MX.penentu = (r, i) => {
  let A; const zero = i == null ? r.f() < .25 : i % 4 === 3;
  if (zero) { const a = r.n(1, 5), b = r.n(-4, 5), t = r.n(-3, 3); A = [[a, b], [t * a, t * b]]; } else do { A = mxRand(r, 2, 2, -6, 8); } while (mxDet(A) === 0);
  const d = mxDet(A);
  return GEN_LQ('penentu', { A, ans: `|<i>A</i>| = ${fmt(d)}; ${d ? 'has an inverse' : 'no inverse'}`, work: [`<i>ad</i> − <i>bc</i> = (${fmt(A[0][0])})(${fmt(A[1][1])}) − (${fmt(A[0][1])})(${fmt(A[1][0])})`, `= ${fmt(A[0][0] * A[1][1])} − ${par(A[0][1] * A[1][0])} = ${fmt(d)}`, d ? `${fmt(d)} ≠ 0, hence the inverse exists.` : 'Determinant = 0, hence there is no inverse.'] });
};
MX.songsang = r => {
  const A = mxInv2(r, [1, -1, 2, -2, 3, 4, 5]), d = mxDet(A);
  return GEN_LQ('songsang', { A, ans: mxInvH(A), work: [`Determinant = (${fmt(A[0][0])})(${fmt(A[1][1])}) − (${fmt(A[0][1])})(${fmt(A[1][0])}) = ${fmt(d)}`, `Interchange <i>a</i> ↔ <i>d</i>, change the signs of <i>b</i> and <i>c</i>: ${mxH(mxAdj(A))}`, `<i>A</i><sup>−1</sup> = ${mxK(d)}${mxH(mxAdj(A))}` + (mxInvH(A).startsWith('1/') || mxInvH(A).startsWith('−1/') ? '' : ` = ${mxInvH(A)}`)] });
};
MX.semakS = (r, i) => {
  const A = mxInv2(r, [1, -1]), ok = i == null ? r.f() < .5 : i % 2 === 0, J = mxSc(mxDet(A), mxAdj(A)).map(row => row.map(v => v + 0));
  const B = ok ? J : [[J[0][0], -J[0][1] || 1], [-J[1][0] || 1, J[1][1]]], P = mxMul(A, B), isI = mxEq(P, [[1, 0], [0, 1]]);
  return GEN_LQ('semakS', { A, B, ans: isI ? `Yes, the product = <i>I</i> ${mxH([[1, 0], [0, 1]])}` : `No, the product = ${mxH(P)} ≠ <i>I</i>`, work: [`${mxH(A)}${mxH(B, 'pu')} = ${mxH(P)}`, isI ? 'The product is the identity matrix, hence it is the inverse.' : 'The product is not the identity matrix, hence it is not the inverse.'] });
};
const mxEqn = (p, q, k, u = 'x', v = 'y') => `${p === 1 ? '' : p === -1 ? '−' : fmt(p)}<i>${u}</i> ${q < 0 ? '−' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}<i>${v}</i> = ${fmt(k)}`;
function mxSys(r, dets) { const A = mxInv2(r, dets), x = r.n(-5, 6), y = r.n(-5, 6), b = mxMul(A, [[x], [y]]); return { A, x, y, b, e1: mxEqn(A[0][0], A[0][1], b[0][0]), e2: mxEqn(A[1][0], A[1][1], b[1][0]) }; }
MX.bentukMx = r => {
  const s = mxSys(r, [1, -1, 2, -2, 3, -3, 5, 7]);
  return GEN_LQ('bentukMx', { e1: s.e1, e2: s.e2, ans: `${mxH(s.A)}${mxH(mxXY, 'pk')} = ${mxH(s.b, 'am')}`, work: ['Coefficients of <i>x</i> and <i>y</i> → matrix <i>A</i>; variables → <i>X</i>; constants → <i>B</i>.'] });
};
MX.serentak = r => {
  const s = mxSys(r, [1, -1, 2, -2, 3, -3, 4]), d = mxDet(s.A), J = mxAdj(s.A), Jb = mxMul(J, s.b);
  return GEN_LQ('serentak', { e1: s.e1, e2: s.e2, ans: `<i>x</i> = ${fmt(s.x)}, <i>y</i> = ${fmt(s.y)}`, work: [`${mxH(s.A)}${mxH(mxXY, 'pk')} = ${mxH(s.b, 'am')}`, `Determinant = ${fmt(d)}`, `${mxH(mxXY, 'pk')} = ${mxK(d)}${mxH(J)}${mxH(s.b, 'am')} = ${mxK(d)}${mxH(Jb)}`, `= ${mxH([[s.x], [s.y]])}; point of intersection (${fmt(s.x)}, ${fmt(s.y)})`] }, { figAns: mxGraf(s.A, s.b, s.x, s.y) });
};
const MXSIT = [
  (a, b, c, d, x, y) => [`${vnama()} bought ${a} books and ${b} pens for RM${a * x + b * y}. ${vnama()} bought ${c} books and ${d} pens for RM${c * x + d * y}.`, `The price of a book is RM${x}, a pen is RM${y}`, 'the price of a book (RM<i>x</i>) and a pen (RM<i>y</i>)'],
  (a, b, c, d, x, y) => [`A shop sold ${a} cakes and ${b} loaves of bread for a total of RM${a * x + b * y}. The next day, ${c} cakes and ${d} loaves of bread were sold for a total of RM${c * x + d * y}.`, `The price of a cake is RM${x}, a loaf of bread is RM${y}`, 'the price of a cake (RM<i>x</i>) and a loaf of bread (RM<i>y</i>)'],
  (a, b, c, d, x, y) => [`Tickets for ${a} adults and ${b} children cost RM${a * x + b * y}. Tickets for ${c} adults and ${d} children cost RM${c * x + d * y}.`, `Adult ticket RM${x}, child ticket RM${y}`, 'the price of an adult ticket (RM<i>x</i>) and a child ticket (RM<i>y</i>)']
];
MX.masalah = (r, i) => {
  let A; do { A = [[r.i(1, 5), r.i(1, 5)], [r.i(1, 5), r.i(1, 5)]]; } while (![1, -1, 2, -2, 3, -3].includes(mxDet(A)));
  const x = r.i(4, 15), y = r.i(2, 9), b = mxMul(A, [[x], [y]]), t = i == null ? r.i(0, 2) : i % 3, [sit, ans, what] = MXSIT[t](A[0][0], A[0][1], A[1][0], A[1][1], x, y), d = mxDet(A);
  return GEN_LQ('masalah', { sit: sit + ` Find ${what}.`, ans, work: [`${mxEqn(A[0][0], A[0][1], b[0][0])}, ${mxEqn(A[1][0], A[1][1], b[1][0])}`, `${mxH(A)}${mxH(mxXY, 'pk')} = ${mxH(b, 'am')}; determinant = ${fmt(d)}`, `${mxH(mxXY, 'pk')} = ${mxK(d)}${mxH(mxAdj(A))}${mxH(b, 'am')} = ${mxH([[x], [y]])}`, ans] });
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '2.1.1': { m: [() => MX.peringkat(MXRG), () => MX.unsur(MXRG), () => MX.wakil(MXRG)], s: [() => MX.sama(MXRG), () => MX.bina(MXRG)], k: [() => MX.k211(MXRG)] },
  '2.2.1': { m: [() => MX.tambah(MXRG), () => MX.tolak(MXRG), () => MX.skalar(MXRG)], s: [() => MX.gabung(MXRG), () => MX.persX(MXRG)], k: [() => MX.k221(MXRG)] },
  '2.2.3': { m: [() => MX.perAB(MXRG), () => MX.darabV(MXRG), () => MX.identiti(MXRG)], s: [() => MX.darab22(MXRG), () => MX.kuasa(MXRG)], k: [() => MX.k223(MXRG)] },
  '2.2.5': { m: [() => MX.penentu(MXRG), () => MX.songsang(MXRG), () => MX.semakS(MXRG)], s: [() => MX.bentukMx(MXRG), () => MX.serentak(MXRG)], k: [() => MX.masalah(MXRG)] }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja =================== */
const WG = {};
['peringkat', 'unsur', 'wakil', 'sama', 'bina', 'k211', 'tambah', 'tolak', 'skalar', 'gabung', 'persX', 'k221', 'darabV', 'darab22', 'kuasa', 'identiti', 'k223', 'songsang', 'bentukMx', 'serentak'].forEach(k => { WG[k] = () => MX[k](MXRW); });
['perAB', 'penentu', 'semakS', 'masalah'].forEach(k => { WG[k] = i => MX[k](MXRW, i); });
// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '2.1.1': [['m', 'peringkat', 6], ['m', 'unsur', 6], ['m', 'wakil', 6], ['s', 'sama', 5], ['s', 'bina', 4], ['k', 'k211', 3]],
  '2.2.1': [['m', 'tambah', 6], ['m', 'tolak', 6], ['m', 'skalar', 6], ['s', 'gabung', 5], ['s', 'persX', 4], ['k', 'k221', 3]],
  '2.2.3': [['m', 'perAB', 6], ['m', 'darabV', 6], ['m', 'identiti', 3], ['m', 'darab22', 3], ['s', 'darab22', 4], ['s', 'kuasa', 5], ['k', 'k223', 3]],
  '2.2.5': [['m', 'penentu', 6], ['m', 'songsang', 6], ['m', 'semakS', 6], ['s', 'bentukMx', 4], ['s', 'serentak', 5], ['k', 'masalah', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function mxOpts(ans, cands, fill) {
  const seen = new Set([ans]), w = [];
  for (const c of shuffle(cands)) { if (c == null || seen.has(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 80; k++) { const c = fill(k); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const mxMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  asas: [
    () => { const [m, n] = mxDim(MXRG), A = mxRand(MXRG, m, n, -9, 9); return mxMcq('What is the order of this matrix?', mxCard([['', A]]), mxOpts(`${m} × ${n}`, [`${n} × ${m}`, `${m * n} × 1`, `${m} × ${m}`, `${n} × ${n}`], k => `${m + k} × ${n}`)); },
    () => { const A = mxRand(MXRG, 2, 3, -9, 9), i = ri(1, 2), j = ri(1, 3), v = A[i - 1][j - 1]; return mxMcq(`For matrix <i>A</i>, what is the element <i>a</i><sub>${i}${j}</sub>?`, mxCard([['A =', A]]), mxOpts(fmt(v), A.flat().map(fmt).concat(j <= 2 && i <= 3 ? [] : []), k => fmt(v + k))); },
    () => { const x = nz(-6, 7), p = ri(2, 4), a = ri(-6, 6); return mxMcq(`Given [${p}x ${a < 0 ? '−' : '+'} ${Math.abs(a)}  5] = [${fmt(p * x + a)}  5]. The value of x is`, mxCard([['', [[`${p}x${a ? (a < 0 ? '−' : '+') + Math.abs(a) : ''}`, 5]]], ['=', [[p * x + a, 5]]]]), mxOpts(`x = ${fmt(x)}`, [`x = ${fmt(-x)}`, `x = ${fmt(p * x + a)}`, `x = ${fmt(x + 1)}`], k => `x = ${fmt(x + k + 1)}`)); }
  ],
  tambah: [
    () => { const A = mxRand(MXRG, 1, 2, -6, 9), B = mxRand(MXRG, 1, 2, -6, 9), S = mxAdd(A, B); return mxMcq('Calculate A + B.', mxCard([['A =', A], ['B =', B]]), mxOpts(mxT(S), [mxT(mxAdd(A, B, -1)), mxT(mxAdd(B, A, -1)), mxT([[S[0][0] + 1, S[0][1]]])], k => mxT([[S[0][0], S[0][1] + k]]))); },
    () => { const A = mxRand(MXRG, 2, 2, -5, 6), k = pick([2, 3, -2]); return mxMcq(`Calculate ${fmt(k)}A.`, mxCard([['A =', A]]), mxOpts(mxT(mxSc(k, A)), [mxT(mxSc(-k, A)), mxT([[k * A[0][0], A[0][1]], [k * A[1][0], A[1][1]]]), mxT(A.map(r => r.map(v => v + k)))], kk => mxT(mxSc(k + kk, A)))); },
    () => { const A = mxRand(MXRG, 2, 2, -6, 8), B = mxRand(MXRG, 2, 2, -6, 8), D = mxAdd(A, B, -1); return mxMcq('Calculate A − B.', mxCard([['A =', A], ['B =', B]]), mxOpts(mxT(D), [mxT(mxAdd(B, A, -1)), mxT(mxAdd(A, B)), mxT(D.map(r => r.map(v => Math.abs(v))))], k => mxT(mxAdd(D, [[k, 0], [0, 0]])))); }
  ],
  darab: [
    () => { const m = ri(1, 3), n = ri(1, 3), p = ri(1, 3); return mxMcq(`A is of order ${m} × ${n} and B is of order ${n} × ${p}. The order of AB is`, mxCard([['', [[`${m} × ${n}`]]], ['×', [[`${n} × ${p}`]]]]), mxOpts(`${m} × ${p}`, [`${n} × ${n}`, `${p} × ${m}`, `${m} × ${n}`, 'Not defined'], k => `${m + k} × ${p}`)); },
    () => { const A = mxRand(MXRG, 1, 2, -4, 5), B = mxRand(MXRG, 2, 1, -4, 5), R = mxMul(A, B)[0][0]; return mxMcq('Calculate AB.', mxCard([['A =', A], ['B =', B]]), mxOpts(`[${fmt(R)}]`, [`[${fmt(A[0][0] * B[0][0])}  ${fmt(A[0][1] * B[1][0])}]`, `[${fmt(A[0][0] * B[1][0] + A[0][1] * B[0][0])}]`, `[${fmt(-R)}]`], k => `[${fmt(R + k)}]`)); },
    () => { const A = mxRand(MXRG, 2, 2, -3, 4), B = mxRand(MXRG, 2, 2, -3, 4), R = mxMul(A, B), v = R[0][0]; return mxMcq('What is the element in row 1, column 1 of AB?', mxCard([['A =', A], ['B =', B]], '', [[0, 0], [0, 1]]), mxOpts(fmt(v), [fmt(A[0][0] * B[0][0]), fmt(A[0][0] * B[0][0] + A[0][1] * B[0][1]), fmt(mxMul(B, A)[0][0]), fmt(-v)], k => fmt(v + k))); }
  ],
  songsang: [
    () => { let A; do { A = mxRand(MXRG, 2, 2, -5, 7); } while (!mxDet(A)); const d = mxDet(A); return mxMcq('The determinant of this matrix is', mxCard([['', A]]), mxOpts(fmt(d), [fmt(A[0][0] * A[1][1] + A[0][1] * A[1][0]), fmt(A[0][1] * A[1][0] - A[0][0] * A[1][1]), fmt(A[0][0] * A[0][1] - A[1][0] * A[1][1])], k => fmt(d + k))); },
    () => { const A = mxInv2(MXRG, [1]), J = mxAdj(A); return mxMcq('The inverse matrix of A is', mxCard([['A =', A]], 'determinant = 1'), mxOpts(mxT(J), [mxT([[A[1][1], A[0][1]], [A[1][0], A[0][0]]]), mxT(mxSc(-1, J).map(r => r.map(v => v + 0))), mxT([[A[0][0], -A[0][1]], [-A[1][0], A[1][1]]])], k => mxT([[J[0][0] + k, J[0][1]], J[1]]))); },
    () => { const s = mxSys(MXRG, [1, -1, 2, -2]); return mxMcq(`Solve: ${s.e1.replace(/<\/?i>/g, '')}, ${s.e2.replace(/<\/?i>/g, '')}`, mxGraf(s.A, s.b, s.x, s.y), mxOpts(`x = ${fmt(s.x)}, y = ${fmt(s.y)}`, [`x = ${fmt(s.y)}, y = ${fmt(s.x)}`, `x = ${fmt(-s.x)}, y = ${fmt(s.y)}`, `x = ${fmt(s.x)}, y = ${fmt(-s.y)}`], k => `x = ${fmt(s.x + k)}, y = ${fmt(s.y)}`)); }
  ]
};
const CQT = { asas: 'Order & elements', tambah: 'Addition, subtraction, scalar', darab: 'Matrix multiplication', songsang: 'Determinant & inverse' };
function mxCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.asas;
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) { return mxCqMake(pick(level === 0 ? ['asas', 'asas', 'tambah', 'darab', 'songsang'] : Object.keys(CQT)), level); }
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return mxCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
