'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py logik; jangan sunting dengan tangan. */
/* =================== LOGIK · SOALAN BAB 3 PENAAKULAN LOGIK (Tingkatan 4) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "lg" / "LG" supaya tidak bertembung dengan teras.

/* =================== pembantu =================== */
// rawak: lgRG untuk Latihan Kelas / games, lgRW (berbenih) untuk Lembaran Kerja
const lgRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random(), n: (a, b) => nz(a, b) };
const lgRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR(), n: (a, b) => wnz(a, b) };
const lgShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const lgBP = v => (v ? 'True' : 'False');
const lgB1 = v => (v ? 'T' : 'F');
// huruf kecil/besar pada perkataan pertama sahaja; nama khas, label (PQRS) dan pemboleh ubah (x) tidak diubah
const LGNAMA = ['Amir', 'Siti', 'Mei', 'Ravi', 'Aisyah', 'Daniel', 'Aina', 'Kuala', 'Malaysia', 'Pak', 'Kelantan'];
const lgW1 = s => (s.match(/^[^\s,.]+/) || [''])[0];
const lgLow = s => { const w = lgW1(s); return /^[A-Z][a-z]+$/.test(w) && !LGNAMA.includes(w) ? s.charAt(0).toLowerCase() + s.slice(1) : s; };
const lgCap = s => (/^[a-z][a-z]+$/.test(lgW1(s)) ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const lgSup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
const lgPr = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const lgPm = c => (c === 0 ? '' : c > 0 ? ` + ${c}` : ` − ${-c}`);   // " + c" / " − c"
const lgDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);

/* =================== pernyataan mudah (nilai kebenaran dikira) =================== */
const LGGEO = [
  ['A triangle has three sides', 'A triangle does not have three sides', true, 'Every triangle has exactly three sides.'],
  ['A pentagon has six sides', 'A pentagon does not have six sides', false, 'A pentagon has five sides.'],
  ['A square has four axes of symmetry', 'A square does not have four axes of symmetry', true, 'The two diagonals and the two midlines are the axes of symmetry of a square.'],
  ['The sum of the interior angles of a triangle is 180°', 'The sum of the interior angles of a triangle is not 180°', true, 'The sum of the three interior angles of a triangle is 180°.'],
  ['A cube has eight faces', 'A cube does not have eight faces', false, 'A cube has six faces (and eight vertices).'],
  ['A hexagon has six vertices', 'A hexagon does not have six vertices', true, 'A hexagon has six sides and six vertices.'],
  ['A right angle is 90°', 'A right angle is not 90°', true, 'A right angle is a 90° angle.'],
  ['A cone has two vertices', 'A cone does not have two vertices', false, 'A cone has only one vertex.'],
  ['An octagon has eight sides', 'An octagon does not have eight sides', true, 'An octagon is an eight-sided polygon.'],
  ['A cylinder has three flat faces', 'A cylinder does not have three flat faces', false, 'A cylinder has two flat faces (and one curved surface).'],
  ['A reflex angle is smaller than 90°', 'A reflex angle is not smaller than 90°', false, 'A reflex angle is greater than 180° and less than 360°.'],
  ['The sum of the interior angles of a quadrilateral is 360°', 'The sum of the interior angles of a quadrilateral is not 360°', true, '(4 − 2) × 180° = 360°.']
];
const LGKINDS = ['perdana', 'genap', 'faktor', 'gandaan', 'kuasa2', 'banding', 'kuasa', 'punca', 'geo'];
function lgSt(r, kind, want) {
  kind = kind || r.p(LGKINDS);
  for (let t = 0; t < 60; t++) {
    const o = lgSt1(r, kind);
    if (want == null || o.v === want) return o;
  }
  return lgSt1(r, kind);
}
function lgSt1(r, kind) {
  if (kind === 'perdana') {
    const n = r.i(2, 49), v = lgPr(n); let d = 2; while (!v && n % d) d++;
    return { s: `${n} is a prime number`, ns: `${n} is not a prime number`, v, why: v ? `${n} has only two factors, namely 1 and ${n}.` : `${n} = ${d} × ${n / d}, so ${n} has factors other than 1 and ${n}.` };
  }
  if (kind === 'genap') {
    const n = r.i(11, 99), v = n % 2 === 0;
    return { s: `${n} is an even number`, ns: `${n} is not an even number`, v, why: v ? `${n} ÷ 2 = ${n / 2}` : `${n} ÷ 2 = ${Math.floor(n / 2)} remainder 1` };
  }
  if (kind === 'faktor' || kind === 'gandaan') {
    const a = r.i(3, 12), b = a * r.i(2, 9) + (r.f() < .5 ? 0 : r.i(1, a - 1)), v = b % a === 0;
    const why = v ? `${b} ÷ ${a} = ${b / a}` : `${b} ÷ ${a} = ${Math.floor(b / a)} remainder ${b % a}`;
    if (kind === 'faktor') return { s: `${a} is a factor of ${b}`, ns: `${a} is not a factor of ${b}`, v, why };
    return { s: `${b} is a multiple of ${a}`, ns: `${b} is not a multiple of ${a}`, v, why };
  }
  if (kind === 'kuasa2') {
    const k = r.i(3, 12), n = r.f() < .5 ? k * k : k * k + r.i(1, 2 * k), v = Number.isInteger(Math.sqrt(n));
    return { s: `${n} is a perfect square`, ns: `${n} is not a perfect square`, v, why: v ? `${k}² = ${n}` : `${k}² = ${k * k} and ${k + 1}² = ${(k + 1) * (k + 1)}, there is no integer whose square is ${n}.` };
  }
  if (kind === 'banding') {
    let a, b; do { a = r.i(-12, 12); b = r.i(-12, 12); } while (a === b || (a >= 0 && b >= 0));
    const v = a > b;
    return { s: `${fmt(a)} is greater than ${fmt(b)}`, ns: `${fmt(a)} is not greater than ${fmt(b)}`, v, why: `On the number line, ${fmt(a)} is on the ${v ? 'right' : 'left'} of ${fmt(b)}.` };
  }
  if (kind === 'kuasa') {
    const a = r.i(2, 6), e = a > 4 ? 2 : r.p([2, 3]), t = Math.pow(a, e), c = r.f() < .5 ? t : r.p([a * e, t + a, t - 1, t + 1]), v = c === t;
    return { s: `${a}${lgSup(e)} = ${c}`, ns: `${a}${lgSup(e)} ≠ ${c}`, v, why: `${a}${lgSup(e)} = ${Array(e).fill(a).join(' × ')} = ${t}` };
  }
  if (kind === 'punca') {
    const k = r.i(2, 13), n = k * k, c = r.f() < .5 ? k : r.p([2 * k, k + 1, n / 2 | 0]), v = c === k;
    return { s: `${rt(n)} = ${c}`, ns: `${rt(n)} ≠ ${c}`, v, why: `${k} × ${k} = ${n}, so ${rt(n)} = ${k}.` };
  }
  const [s, ns, v, why] = r.p(LGGEO);
  return { s, ns, v, why };
}
function lgSt2(r, va, vb) {   // dua pernyataan berbeza jenis
  const [ka, kb] = lgShuf(r, LGKINDS).slice(0, 2);
  return [lgSt(r, ka, va), lgSt(r, kb, vb)];
}

/* bukan pernyataan */
const LGNOT = [
  ['Is 15 an odd number?', 'a question'], ['Solve 2x + 3 = 9.', 'an instruction'], ['Draw an equilateral triangle.', 'an instruction'],
  ['Wow, what a beautiful pattern!', 'an exclamation'], ['x + 5 = 12', 'its truth value depends on the value of x'], ['2y is greater than 10', 'its truth value depends on the value of y'],
  ['What is the value of 3²?', 'a question'], ['Calculate the area of the rectangle.', 'an instruction'], ['k is a prime number', 'its truth value depends on the value of k'],
  ['Please close the window.', 'an instruction'], ['How difficult this question is!', 'an exclamation'], ['Does a square have four sides?', 'a question'],
  ['3m − 1 = 8', 'its truth value depends on the value of m'], ['List all the factors of 12.', 'an instruction'], ['p² is an even number', 'its truth value depends on the value of p']
];
/* pengkuantiti: [pernyataan, nilai, sebab, pembetulan (atau '')] */
const LGQ = [
  ['All squares are rectangles', true, 'Every square has four right angles.', ''],
  ['All rectangles are squares', false, 'A 2 cm × 5 cm rectangle is not a square.', 'Some rectangles are squares'],
  ['Some rectangles are squares', true, 'A 3 cm × 3 cm rectangle is a square, but a 2 cm × 5 cm rectangle is not.', ''],
  ['All multiples of 10 are multiples of 5', true, '10 = 2 × 5, so every multiple of 10 is also a multiple of 5.', ''],
  ['All multiples of 5 are multiples of 10', false, '15 is a multiple of 5 but not a multiple of 10.', 'Some multiples of 5 are multiples of 10'],
  ['All prime numbers are odd numbers', false, '2 is a prime number but it is even.', ''],
  ['Some odd numbers are prime numbers', true, '3 is an odd number and a prime number, but 9 is an odd number that is not prime.', ''],
  ['All odd numbers are prime numbers', false, '9 is an odd number but 9 = 3 × 3 is not a prime number.', 'Some odd numbers are prime numbers'],
  ['All triangles have a right angle', false, 'An equilateral triangle has three 60° angles.', 'Some triangles have a right angle'],
  ['All even numbers are multiples of 4', false, '6 is an even number but not a multiple of 4.', 'Some even numbers are multiples of 4'],
  ['Some even numbers are multiples of 4', true, '8 is a multiple of 4 but 6 is not.', ''],
  ['All factors of 6 are factors of 12', true, 'The factors of 6 (1, 2, 3, 6) all divide 12 exactly.', ''],
  ['All factors of 12 are factors of 6', false, '4 is a factor of 12 but not a factor of 6.', 'Some factors of 12 are factors of 6'],
  ['All hexagons have six sides', true, 'A hexagon is a six-sided polygon.', ''],
  ['Some pentagons have six sides', false, 'Every pentagon has five sides; there is no pentagon with six sides.', ''],
  ['All perfect squares are even numbers', false, '9 = 3² is a perfect square but it is odd.', 'Some perfect squares are even numbers']
];

/* =================== implikasi (nilai: [implikasi, akas, songsangan, kontrapositif]) =================== */
const LGIMN = ['implication', 'converse', 'inverse', 'contrapositive'];
const LGIMK = [['p', 'q'], ['q', 'p'], ['np', 'nq'], ['nq', 'np']];
function lgImp(r, t) {
  t = t == null ? r.i(0, 8) : t;
  if (t === 0) { const k = r.i(2, 9); return { p: `x = ${k}`, np: `x ≠ ${k}`, q: `x² = ${k * k}`, nq: `x² ≠ ${k * k}`, v: [1, 0, 0, 1], ce: ['', `x = −${k}: x² = ${k * k} but x ≠ ${k}`, `x = −${k}: x ≠ ${k} but x² = ${k * k}`, ''] }; }
  if (t === 1) { const a = r.p([2, 3, 4, 5]), m = r.p([2, 3]), A = a * m; return { p: `n is a multiple of ${A}`, np: `n is not a multiple of ${A}`, q: `n is a multiple of ${a}`, nq: `n is not a multiple of ${a}`, v: [1, 0, 0, 1], ce: ['', `n = ${a}: a multiple of ${a} but not a multiple of ${A}`, `n = ${a}: not a multiple of ${A} but a multiple of ${a}`, ''] }; }
  if (t === 2) { const b = r.i(0, 6), a = b + r.i(2, 5); return { p: `x > ${a}`, np: `x ≤ ${a}`, q: `x > ${b}`, nq: `x ≤ ${b}`, v: [1, 0, 0, 1], ce: ['', `x = ${b + 1}: ${b + 1} > ${b} but ${b + 1} ≤ ${a}`, `x = ${b + 1}: ${b + 1} ≤ ${a} but ${b + 1} > ${b}`, ''] }; }
  if (t === 3) { const M = r.p([4, 6, 8, 9, 10]), k = r.p([2, 3]); return { p: `y is a factor of ${M}`, np: `y is not a factor of ${M}`, q: `y is a factor of ${k * M}`, nq: `y is not a factor of ${k * M}`, v: [1, 0, 0, 1], ce: ['', `y = ${k * M}: a factor of ${k * M} but not a factor of ${M}`, `y = ${k * M}: not a factor of ${M} but a factor of ${k * M}`, ''] }; }
  if (t === 4) { const a = r.i(2, 6), b = r.i(2, 9); return { p: `${a}x = ${a * b}`, np: `${a}x ≠ ${a * b}`, q: `x = ${b}`, nq: `x ≠ ${b}`, v: [1, 1, 1, 1], ce: ['', '', '', ''] }; }
  if (t === 5) { const a = r.i(2, 9), c = r.i(1, 12); return { p: `x + ${a} = ${a + c}`, np: `x + ${a} ≠ ${a + c}`, q: `x = ${c}`, nq: `x ≠ ${c}`, v: [1, 1, 1, 1], ce: ['', '', '', ''] }; }
  if (t === 6) { const k = r.i(2, 9); return { p: `x² = ${k * k}`, np: `x² ≠ ${k * k}`, q: `x = ${k}`, nq: `x ≠ ${k}`, v: [0, 1, 1, 0], ce: [`x = −${k}: x² = ${k * k} but x ≠ ${k}`, '', '', `x = −${k}: x ≠ ${k} but x² = ${k * k}`] }; }
  if (t === 7) return r.p([
    { p: 'ABCD is a square', np: 'ABCD is not a square', q: 'ABCD has four sides of equal length', nq: 'ABCD does not have four sides of equal length', v: [1, 0, 0, 1], ce: ['', 'a rhombus with angles of 60° and 120° has four sides of equal length but is not a square', 'a rhombus with angles of 60° and 120° is not a square but its four sides are equal in length', ''] },
    { p: 'PQR is an equilateral triangle', np: 'PQR is not an equilateral triangle', q: 'each interior angle of PQR is 60°', nq: 'not every interior angle of PQR is 60°', v: [1, 1, 1, 1], ce: ['', '', '', ''] },
    { p: 'a polygon is a hexagon', np: 'a polygon is not a hexagon', q: 'the polygon has six sides', nq: 'the polygon does not have six sides', v: [1, 1, 1, 1], ce: ['', '', '', ''] }]);
  return { p: 'n is a prime number', np: 'n is not a prime number', q: 'n is an odd number', nq: 'n is not an odd number', v: [0, 0, 0, 0], ce: ['n = 2: a prime number but not odd', 'n = 9: odd but not prime', 'n = 9: not prime but odd', 'n = 2: not odd but prime'] };
}
const lgImpTxt = (I, j) => `If ${I[LGIMK[j][0]]}, then ${I[LGIMK[j][1]]}`;

/* contoh penyangkal: [pernyataan, jawapan, kerja] */
function lgCe(r, t) {
  t = t == null ? r.i(0, 6) : t;
  if (t === 0) return ['All prime numbers are odd numbers.', '2', ['2 is a prime number (its factors are 1 and 2 only).', '2 is an even number, not odd.', 'Hence the statement is false.']];
  if (t === 1) { const a = r.p([2, 3, 4, 5, 6]), m = r.p([2, 3]); return [`All multiples of ${a} are multiples of ${a * m}.`, `${a * (m + 1)} (a multiple of ${a} but not a multiple of ${a * m})`, [`${a * (m + 1)} = ${a} × ${m + 1}, so ${a * (m + 1)} is a multiple of ${a}.`, `${a * (m + 1)} ÷ ${a * m} is not a whole number, so ${a * (m + 1)} is not a multiple of ${a * m}.`, `Other accepted answers: ${a}, ${a * (2 * m + 1)}, ...`]]; }
  if (t === 2) { const k = r.i(2, 9); return [`If x² = ${k * k}, then x = ${k}.`, `x = −${k}`, [`(−${k})² = ${k * k}, so the antecedent is true.`, `But −${k} ≠ ${k}, so the consequent is false.`]]; }
  if (t === 3) { const b = r.i(1, 6), a = b + r.i(2, 4); return [`If x > ${b}, then x > ${a}.`, `x = ${b + 1}`, [`${b + 1} > ${b}, so the antecedent is true.`, `${b + 1} ≤ ${a}, so the consequent is false.`, `Other accepted answers: any x with ${b} < x ≤ ${a}.`]]; }
  if (t === 4) { const M = r.p([4, 6, 9, 10]), k = r.p([2, 3]); return [`All factors of ${k * M} are factors of ${M}.`, `${k * M}`, [`${k * M} is a factor of ${k * M}.`, `${k * M} > ${M}, so ${k * M} is not a factor of ${M}.`]]; }
  if (t === 5) return ['If n is an even number, then n is a multiple of 4.', 'n = 6', ['6 is an even number, so the antecedent is true.', '6 ÷ 4 = 1 remainder 2, so 6 is not a multiple of 4.', 'Other accepted answers: 2, 10, 14, ...']];
  return r.p([['All odd numbers are prime numbers.', '9', ['9 is an odd number.', '9 = 3 × 3, so 9 is not a prime number.', 'Other accepted answers: 15, 21, 25, ...']],
    ['All rectangles are squares.', 'a 2 cm × 5 cm rectangle', ['A 2 cm × 5 cm rectangle has four right angles.', 'Its sides are not equal in length, so it is not a square.']],
    ['If x is a whole number, then x² > x.', 'x = 1 (or x = 0)', ['1² = 1, and 1 is not greater than 1.', 'Hence the consequent is false even though the antecedent is true.']]]);
}

/* =================== hujah deduktif =================== */
const LGPOLI = [[5, 'pentagon'], [6, 'hexagon'], [7, 'heptagon'], [8, 'octagon'], [9, 'nonagon'], [10, 'decagon']];
// Bentuk I: { p1, p2, k, A } (Semua A ...)
function lgFormI(r) {
  const t = r.i(0, 4);
  if (t === 0) { const a = r.p([2, 3, 4, 5]), m = r.p([2, 3, 5]), C = a * m * r.i(2, 9); return { p1: `All multiples of ${a * m} are multiples of ${a}.`, p2: `${C} is a multiple of ${a * m}.`, k: `${C} is a multiple of ${a}.`, nb: `${C} is not a multiple of ${a}.`, na: `${C} is not a multiple of ${a * m}.` }; }
  if (t === 1) { const [n, nm] = r.p(LGPOLI), o = 'ABCDEFGHIJ'.slice(0, n); return { p1: `All ${nm}s have ${n} sides.`, p2: `${o} is ${/^[aeiou]/.test(nm) ? 'an' : 'a'} ${nm}.`, k: `${o} has ${n} sides.`, nb: `${o} does not have ${n} sides.`, na: `${o} is not ${/^[aeiou]/.test(nm) ? 'an' : 'a'} ${nm}.` }; }
  if (t === 2) { const o = r.p(['PQRS', 'KLMN', 'ABCD']); return r.p([
    { p1: 'All squares have four axes of symmetry.', p2: `${o} is a square.`, k: `${o} has four axes of symmetry.`, nb: `${o} does not have four axes of symmetry.`, na: `${o} is not a square.` },
    { p1: 'All rectangles have two diagonals of equal length.', p2: `${o} is a rectangle.`, k: `The diagonals of ${o} are equal in length.`, nb: `The diagonals of ${o} are not equal in length.`, na: `${o} is not a rectangle.` }]); }
  if (t === 3) { const o = r.p(['KLM', 'PQR', 'XYZ']); return { p1: 'All equilateral triangles have three axes of symmetry.', p2: `${o} is an equilateral triangle.`, k: `${o} has three axes of symmetry.`, nb: `${o} does not have three axes of symmetry.`, na: `${o} is not an equilateral triangle.` }; }
  const N = vnama(); return r.p([
    { p1: 'All pupils of Form 4 Cerdik take the subject Mathematics.', p2: `${N} is a pupil of Form 4 Cerdik.`, k: `${N} takes the subject Mathematics.`, nb: `${N} does not take the subject Mathematics.`, na: `${N} is not a pupil of Form 4 Cerdik.` },
    { p1: 'All members of the robotics club join the science competition.', p2: `${N} is a member of the robotics club.`, k: `${N} joins the science competition.`, nb: `${N} does not join the science competition.`, na: `${N} is not a member of the robotics club.` }]);
}
// Bentuk II / III: implikasi dengan objek khusus { p1, p, q, np, nq }
function lgB23(r) {
  const t = r.i(0, 5);
  if (t === 0) { const a = r.i(2, 9), b = r.i(2, 5), c = r.i(1, 9); return { p1: `If x = ${a}, then ${b}x + ${c} = ${a * b + c}.`, p: `x = ${a}`, q: `${b}x + ${c} = ${a * b + c}`, np: `x ≠ ${a}`, nq: `${b}x + ${c} ≠ ${a * b + c}` }; }
  if (t === 1) { const [n, nm] = r.p(LGPOLI), o = 'PQRSTUVWXY'.slice(0, n), S = (n - 2) * 180; return { p1: `If a polygon is ${/^[aeiou]/.test(nm) ? 'an' : 'a'} ${nm}, then the sum of its interior angles is ${S}°.`, p: `${o} is ${/^[aeiou]/.test(nm) ? 'an' : 'a'} ${nm}`, q: `the sum of the interior angles of ${o} is ${S}°`, np: `${o} is not ${/^[aeiou]/.test(nm) ? 'an' : 'a'} ${nm}`, nq: `the sum of the interior angles of ${o} is not ${S}°` }; }
  if (t === 2) { const a = r.p([2, 3, 5]), m = r.p([2, 3]), C = a * m * r.i(2, 9); return { p1: `If a number is a multiple of ${a * m}, then the number is a multiple of ${a}.`, p: `${C} is a multiple of ${a * m}`, q: `${C} is a multiple of ${a}`, np: `${C} is not a multiple of ${a * m}`, nq: `${C} is not a multiple of ${a}` }; }
  if (t === 3) return r.p([
    { p1: 'If it rains today, then the school field is wet.', p: 'it rains today', q: 'the school field is wet', np: 'it does not rain today', nq: 'the school field is not wet' },
    { p1: 'If Aisyah passes the driving test, then Aisyah gets a driving licence.', p: 'Aisyah passes the driving test', q: 'Aisyah gets a driving licence', np: 'Aisyah does not pass the driving test', nq: 'Aisyah does not get a driving licence' },
    { p1: 'If water is heated to 100°C, then the water boils.', p: 'the water in the kettle is heated to 100°C', q: 'the water in the kettle boils', np: 'the water in the kettle is not heated to 100°C', nq: 'the water in the kettle does not boil' }]);
  if (t === 4) { const o = r.p(['ABCD', 'PQRS', 'EFGH']); return { p1: 'If a quadrilateral is a square, then the quadrilateral has four axes of symmetry.', p: `${o} is a square`, q: `${o} has four axes of symmetry`, np: `${o} is not a square`, nq: `${o} does not have four axes of symmetry` }; }
  const k = r.i(2, 9); return { p1: `If m = ${k}, then m² = ${k * k}.`, p: `m = ${k}`, q: `m² = ${k * k}`, np: `m ≠ ${k}`, nq: `m² ≠ ${k * k}` };
}
// hujah lengkap: f = 1/2/3 (sah) atau 'ak'/'na'/'b1' (tidak sah)
function lgArg(r, f) {
  if (f === 1 || f === 'b1') { const a = lgFormI(r); return f === 1 ? { P1: a.p1, P2: a.p2, K: a.k, f, sah: true } : { P1: a.p1, P2: lgCap(a.k), K: a.p2, f, sah: false }; }
  const b = lgB23(r);
  if (f === 2) return { P1: b.p1, P2: lgCap(b.p) + '.', K: lgCap(b.q) + '.', f, sah: true };
  if (f === 3) return { P1: b.p1, P2: lgCap(b.nq) + '.', K: lgCap(b.np) + '.', f, sah: true };
  if (f === 'ak') return { P1: b.p1, P2: lgCap(b.q) + '.', K: lgCap(b.p) + '.', f, sah: false };
  return { P1: b.p1, P2: lgCap(b.np) + '.', K: lgCap(b.nq) + '.', f, sah: false };
}
const LGBN = { 1: 'Form I', 2: 'Form II', 3: 'Form III' };
const LGBW = {
  1: 'Premise 1 is of the form "All A are B" and premise 2 is "C is A", so the conclusion is "C is B" (Form I).',
  2: 'Premise 1 is of the form "If p, then q" and premise 2 confirms p, so the conclusion is q (Form II).',
  3: 'Premise 1 is of the form "If p, then q" and premise 2 denies q, so the conclusion is ~p (Form III).',
  ak: 'Premise 2 confirms the consequent q, not the antecedent p. This is not Form II, so the conclusion is not necessarily true.',
  na: 'Premise 2 denies the antecedent p, not the consequent q. This is not Form III, so the conclusion is not necessarily true.',
  b1: 'Premise 2 states that C has property B, not "C is A". This is not Form I, so the conclusion is not necessarily true.'
};
// hujah untuk sah & munasabah: { P1, P2, K, sah, mun, why[] }
function lgMun(r) {
  const t = r.i(0, 5);
  if (t === 0) return { P1: 'All prime numbers are odd numbers.', P2: '2 is a prime number.', K: '2 is an odd number.', sah: true, mun: false, why: ['The argument follows Form I, so the argument is valid.', 'Premise 1 is false (2 is prime but even), so the argument is not sound.'] };
  if (t === 1) { const a = r.p([2, 3, 5]), m = r.p([2, 3]), C = a * m * r.i(2, 9); return { P1: `All multiples of ${a * m} are multiples of ${a}.`, P2: `${C} is a multiple of ${a * m}.`, K: `${C} is a multiple of ${a}.`, sah: true, mun: true, why: ['The argument follows Form I, so the argument is valid.', `Premise 1 is true and premise 2 is true (${C} = ${a * m} × ${C / (a * m)}), so the argument is sound.`] }; }
  if (t === 2) { const a = r.p([2, 3, 5]), m = r.p([2, 3]); let C; do C = a * r.i(3, 19); while (C % (a * m) === 0); return { P1: `If a number is a multiple of ${a * m}, then the number is a multiple of ${a}.`, P2: `${C} is a multiple of ${a * m}.`, K: `${C} is a multiple of ${a}.`, sah: true, mun: false, why: ['The argument follows Form II, so the argument is valid.', `Premise 2 is false (${C} ÷ ${a * m} is not a whole number), so the argument is not sound.`] }; }
  if (t === 3) { const a = r.p([2, 3, 5]), m = r.p([2, 3]); let C; do C = r.i(11, 59); while (C % a === 0); return { P1: `If a number is a multiple of ${a * m}, then the number is a multiple of ${a}.`, P2: `${C} is not a multiple of ${a}.`, K: `${C} is not a multiple of ${a * m}.`, sah: true, mun: true, why: ['The argument follows Form III, so the argument is valid.', `Premise 1 is true and premise 2 is true (${C} ÷ ${a} is not a whole number), so the argument is sound.`] }; }
  if (t === 4) return r.p([
    { P1: 'All rectangles are squares.', P2: 'PQRS is a rectangle.', K: 'PQRS is a square.', sah: true, mun: false, why: ['The argument follows Form I, so the argument is valid.', 'Premise 1 is false (a 2 cm × 5 cm rectangle is not a square), so the argument is not sound.'] },
    { P1: 'All pentagons have five sides.', P2: 'ABCDE is a pentagon.', K: 'ABCDE has five sides.', sah: true, mun: true, why: ['The argument follows Form I, so the argument is valid.', 'Both premises are true, so the argument is sound.'] }]);
  const a = lgArg(r, r.p(['ak', 'na', 'b1'])); return { P1: a.P1, P2: a.P2, K: a.K, sah: false, mun: false, why: [LGBW[a.f], 'An argument that is not valid is also not sound.'] };
}

/* =================== hujah induktif =================== */
// pola: { g:'lin'|'kuad'|'eksp', k, c, b }
function lgPola(r, g) {
  g = g || r.p(['lin', 'lin', 'kuad', 'eksp']);
  if (g === 'lin') return { g, k: r.i(2, 9), c: r.n(-6, 12) };
  if (g === 'kuad') return { g, k: r.p([1, 1, 2, 3]), c: r.n(-4, 9) };
  return { g, k: r.i(1, 5), c: r.p([0, 0, 1, -1, 2]), b: r.p([2, 2, 3]) };
}
const lgTv = (o, n) => (o.g === 'lin' ? o.k * n + o.c : o.g === 'kuad' ? o.k * n * n + o.c : o.k * Math.pow(o.b, n) + o.c);
function lgExpr(o) {
  const kk = o.k === 1 ? '' : o.k;
  if (o.g === 'lin') return `${kk}n${lgPm(o.c)}`;
  if (o.g === 'kuad') return `${kk}n²${lgPm(o.c)}`;
  return (o.k === 1 ? `${o.b}ⁿ` : `${o.k}(${o.b}ⁿ)`) + lgPm(o.c);
}
function lgRow(o, n) {   // "5 = 4(1) + 1"
  let m;
  if (o.g === 'lin') m = `${o.k}(${n})`;
  else if (o.g === 'kuad') m = o.k === 1 ? `${n}²` : `${o.k}(${n}²)`;
  else m = o.k === 1 ? `${o.b}${lgSup(n)}` : `${o.k}(${o.b}${lgSup(n)})`;
  return `${fmt(lgTv(o, n))} = ${m}${lgPm(o.c)}`;
}
function lgSub(o, N) {    // gantian n = N
  let m;
  if (o.g === 'lin') m = `${o.k}(${N})`;
  else if (o.g === 'kuad') m = o.k === 1 ? `${N}²` : `${o.k}(${N}²)`;
  else m = o.k === 1 ? `${o.b}${lgSup(N)}` : `${o.k}(${o.b}${lgSup(N)})`;
  return `${m}${lgPm(o.c)} = ${fmt(lgTv(o, N))}`;
}
const lgSeq = (o, m = 4) => [1, 2, 3, 4, 5].slice(0, m).map(n => fmt(lgTv(o, n)));
// hujah induktif: [teks, kuat?, premis benar?, sebab]
const LGIND = [
  ['For the past 10 years, heavy rain has fallen in Kelantan every December. Hence heavy rain will fall in Kelantan in December this year.', true, true, 'Repeated observations over 10 years make the conclusion very likely to be true.'],
  ['Two pupils of Form 4 Bestari like playing football. Hence all the pupils in the school like playing football.', false, true, 'Only two cases out of hundreds of pupils; the evidence is too little.'],
  ['The sums of the interior angles of 50 triangles measured are 180°. Hence the sum of the interior angles of all triangles is 180°.', true, true, 'Many cases were checked and all of them match.'],
  ['A cat seen by Ravi is black. Hence all cats are black.', false, true, 'One observation alone is not enough.'],
  ['The sun has risen in the east every day recorded in history. Hence the sun will rise in the east tomorrow.', true, true, 'Very many and consistent records.'],
  ['The price of petrol rose in January. Hence the price of petrol will rise every month.', false, true, 'One month alone does not show a pattern.'],
  ['The school bus arrived late on Monday and Tuesday. Hence the school bus always arrives late.', false, true, 'Two days alone is too small a sample.'],
  ['In 200 tosses, the coin showed heads in about half of the tosses. Hence the probability of getting heads for the coin is about ' + fr(1, 2) + '.', true, true, 'A large sample gives a reliable estimate.'],
  ['Two basketball players of the school are taller than 180 cm. Hence all the pupils in the school are taller than 180 cm.', false, true, 'Two basketball players do not represent all the pupils.'],
  ["Every week last year, Pak Ali's shop sold more than 100 books. Hence next week Pak Ali's shop will sell more than 100 books.", true, true, 'A consistent pattern for 52 weeks.'],
  ['Every one of the 100 sharks studied breathes using lungs. Hence all sharks breathe using lungs.', true, false, 'If the premises were true, the conclusion would very likely be true (strong argument). But the premise is false because sharks breathe using gills.'],
  ['Every year since 2000, snow has fallen in Kuala Lumpur in July. Hence snow will fall in Kuala Lumpur in July next year.', true, false, 'The pattern repeating every year makes the argument strong, but the premise is false because snow does not fall in Kuala Lumpur.'],
  ['Every time Siti planted bean seeds in the dark in 20 trials, the seeds germinated. Hence bean seeds can germinate in the dark.', true, true, '20 trials with the same result.'],
  ["Daniel's car broke down once in 2020. Hence Daniel's car will break down every year.", false, true, 'Only one occurrence.'],
  ['The moon has been a full moon about every 29 days since records were made. Hence the next full moon will occur in about 29 days.', true, true, 'Very many and consistent observations.'],
  ['Five whales studied breathe using lungs. Hence all whales breathe using gills.', false, true, 'The conclusion contradicts the premises.'],
  ['Every pupil in the 12 classes surveyed has at least one sibling. Hence every pupil in Malaysia is an only child.', false, true, 'The conclusion contradicts the premises.']
];

/* =================== rajah =================== */
const lgTx = (x, y, t, c = 'tx', sz = 15, a = 'start', w = 700) => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
function lgWrap(t, max) { const w = String(t).split(' '), L = []; let c = ''; w.forEach(x => { if ((c + ' ' + x).trim().length > max) { L.push(c.trim()); c = x; } else c += ' ' + x; }); if (c.trim()) L.push(c.trim()); return L; }
// satu baris teks rajah; √n dilukis dengan garis atas penuh (svgRt)
function lgMix(x, y, t, c, sz, w) {
  const parts = String(t).split(/(√(?:\d+|\([^()]*\)))/);
  if (parts.length === 1) return lgTx(x, y, t, c, sz, 'start', w);
  let cx = x, s = '';
  parts.forEach((p, i) => {
    if (!p) return;
    if (i % 2) { const r = p.slice(1).replace(/^\((.*)\)$/, '$1'); s += svgRt(cx, y + sz * .35, r, `var(--${c})`, sz, 'start'); cx += sz * .62 + mathW(r, sz) + 4 + sz * .1; return; }
    const lead = p.length - p.trimStart().length, core = p.trim();
    cx += lead * sz * .28;
    if (core) { s += lgTx(cx, y, core, c, sz, 'start', w); cx += mathW(core, sz); }
    cx += (p.length - p.trimEnd().length) * sz * .28;
  });
  return s;
}
// kad bertindan: rows = [[label, teks, warna, nilai?]]
function lgCards(rows, label) {
  let y = 8, s = '';
  rows.forEach(([lab, txt, c, v]) => {
    const L = lgWrap(mathPlain(txt), 38), h = 30 + L.length * 20;
    s += `<rect x="6" y="${y}" width="348" height="${h}" rx="12" style="fill:var(--surf);stroke:var(--${c})" stroke-width="2.5"/>`;
    s += lgTx(18, y + 14, lab, c, 12.5, 'start', 800);
    if (v != null) s += lgTx(342, y + 14, v === true ? 'T' : v === false ? 'F' : v, v === true ? 'gr' : v === false ? 'rd' : 'mu', 15, 'end', 800);
    L.forEach((l, i) => { s += lgMix(18, y + 36 + i * 20, l, 'tx', 15, 600); });
    y += h + 8;
  });
  return `<svg viewBox="0 0 360 ${y}" role="img" aria-label="${esc(label || 'Statement cards')}" font-family="Inter, sans-serif">${s}</svg>`;
}
// jadual kebenaran: head [..], rows [[...]] (true/false/'?'/teks), hl = lajur diserlahkan
function lgTT(head, rows, hl, label) {
  const cw = head.map(h => Math.max(62, h.length * 9 + 22)), W = cw.reduce((a, b) => a + b, 0), RH = 34, H = RH * (rows.length + 1);
  let s = `<rect x="1" y="1" width="${W}" height="${H}" rx="10" style="fill:var(--surf);stroke:var(--bd)" stroke-width="2"/>`;
  if (hl != null) { const x = cw.slice(0, hl).reduce((a, b) => a + b, 0); s += `<rect x="${x + 3}" y="3" width="${cw[hl] - 6}" height="${H - 4}" rx="8" style="fill:var(--am);fill-opacity:.12;stroke:var(--am)" stroke-width="1.5"/>`; }
  s += `<line x1="1" y1="${RH}" x2="${W + 1}" y2="${RH}" style="stroke:var(--bd)" stroke-width="2"/>`;
  let x = 1;
  head.forEach((h, i) => { if (i) s += `<line x1="${x}" y1="4" x2="${x}" y2="${H - 2}" style="stroke:var(--bd)" stroke-width="1.5"/>`; s += lgTx(x + cw[i] / 2, RH / 2 + 1, h, i < 2 ? 'tr' : 'pa', 14, 'middle', 800); x += cw[i]; });
  rows.forEach((row, j) => { x = 1; row.forEach((v, i) => { const y = RH * (j + 1.5) + 1; s += lgTx(x + cw[i] / 2, y, v === true ? 'T' : v === false ? 'F' : v, v === true ? 'gr' : v === false ? 'rd' : 'mu', 16, 'middle', 800); x += cw[i]; }); });
  return `<svg viewBox="0 0 ${W + 2} ${H + 2}" role="img" aria-label="${esc(label || 'Truth table')}" font-family="Inter, sans-serif">${s}</svg>`;
}
// carta bar pola
function lgBars(vals, label, hide) {
  const n = vals.length, mx = Math.max(...vals, 1), mn = Math.min(0, ...vals), bw = 46, gap = 18, W = n * (bw + gap) + gap, Hc = 150, sc = Hc / (mx - mn || 1), y0 = 24 + mx * sc;
  let s = `<line x1="4" y1="${+y0.toFixed(1)}" x2="${W - 4}" y2="${+y0.toFixed(1)}" style="stroke:var(--mu)" stroke-width="2"/>`;
  vals.forEach((v, i) => {
    const x = gap + i * (bw + gap), h = Math.max(2, Math.abs(v) * sc), y = v >= 0 ? y0 - h : y0;
    const q = hide && i === n - 1;
    s += `<rect x="${x}" y="${+y.toFixed(1)}" width="${bw}" height="${+h.toFixed(1)}" rx="6" style="fill:var(--${q ? 'dim' : 'pk'});fill-opacity:.35;stroke:var(--${q ? 'mu' : 'pk'})" stroke-width="2"${q ? ' stroke-dasharray="5 4"' : ''}/>`;
    s += lgTx(x + bw / 2, v >= 0 ? y - 12 : y + h + 12, q ? '?' : fmt(v), q ? 'mu' : 'pk', 15, 'middle', 800);
    s += lgTx(x + bw / 2, y0 + (v >= 0 ? 16 : -14), `n = ${i + 1}`, 'mu', 12, 'middle', 700);
  });
  return `<svg viewBox="0 0 ${W} ${Math.ceil(y0 + 30 + (mn < 0 ? -mn * sc : 0))}" role="img" aria-label="${esc(label || 'Pattern chart')}" font-family="Inter, sans-serif">${s}</svg>`;
}
const lgArgFig = (a, show) => lgCards([['PREMISE 1', a.P1, 'tr'], ['PREMISE 2', a.P2 || '______', 'pu'], ['CONCLUSION', a.K || '______', 'am']], 'Argument: premises and conclusion');

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 3.1.1 Pernyataan & Penafian ---------- */
  kenal: [
    ({ a }) => ({ q: `Determine whether the following sentence is a statement or not a statement: "${a}"` }),
    ({ a }) => ({ q: `Is the sentence "${a}" a statement? If yes, state its truth value.` }),
    ({ a }) => ({ q: `State whether the sentence below is a statement. Give a reason.<br>"${a}"` }),
    ({ a, isSt, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the sentence "${a}" ${isSt ? 'is not a statement' : 'is a statement'}. Is ${N} correct?` }, salah(N, ans, isSt ? 'The sentence can be determined as true or false, so it is a statement.' : 'A statement must be able to be determined as true or false.')); }
  ],
  nilai: [
    ({ s }) => ({ q: `Determine the truth value of the following statement: ${s}.` }),
    ({ s }) => ({ q: `Is the statement "${s}" true or false?` }),
    ({ s }) => ({ q: `State whether the following statement is true or false.<br>${s}.` }),
    ({ s, v, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the statement "${s}" is ${v ? 'false' : 'true'}. Is ${N} correct?` }, salah(N, ans, 'Check the mathematical facts of the statement.')); }
  ],
  nafi: [
    ({ s }) => ({ q: `Write the negation of the statement <i>p</i>: ${s}. Hence, state the truth value of ~<i>p</i>.` }),
    ({ s }) => ({ q: `Given <i>p</i>: ${s}. Write ~<i>p</i> and determine whether ~<i>p</i> is true or false.` }),
    ({ s }) => ({ q: `Form the negation of the statement "${s}" using the word "not" or "no". State the truth value of the negation.` }),
    ({ s }) => ({ q: `Statement <i>p</i>: ${s}. State the truth values of <i>p</i> and ~<i>p</i>, then write ~<i>p</i>.` })
  ],
  kuant: [
    ({ s }) => ({ q: `Determine the truth value of the following statement. Give a reason.<br>${s}.` }),
    ({ s }) => ({ q: `Is the statement "${s}" true or false? Explain.` }),
    ({ s, ans }) => { const N = vnama(); return { q: `${N} says, "${s}." Is ${N} correct? Give a reason.`, ans: ans.startsWith('True') ? `Yes, ${N} is correct. ` + ans : `No, ${N} is not correct. ` + ans }; }
  ],
  betul: [
    ({ s }) => ({ q: `The statement "${s}" is false. Change the quantifier "all" to "some" so that the statement becomes true.` }),
    ({ s }) => ({ q: `Determine the truth value of "${s}". If false, rewrite it with a suitable quantifier so that the statement is true.` }),
    ({ s }) => ({ q: `Use the quantifier "some" to correct the following false statement: ${s}.` })
  ],
  nafiSemua: [
    ({ s }) => ({ q: `Write the negation of the statement <i>p</i>: ${s}. State the truth values of <i>p</i> and ~<i>p</i>.` }),
    ({ s }) => ({ q: `Given <i>p</i>: ${s}. Form ~<i>p</i> and determine its truth value.` }),
    ({ s, ns, v }) => { const N = vnama(); return Object.assign({ q: `${N} writes the negation of "${s}" as "${s.replace('All ', 'All ').replace(' are ', ' are not ').replace(' have ', ' do not have ')}". Is ${N} correct?` }, salah(N, `~p: ${ns} (${lgBP(!v)})`, 'The negation of "all" is "not all", not "all ... are not".')); }
  ],
  k111: [
    ({ A, B }) => ({ q: `Given <i>p</i>: ${A.s} and <i>q</i>: ${B.s}.<br>(a) State the truth values of <i>p</i> and <i>q</i>.<br>(b) Write ~<i>p</i> and ~<i>q</i>, and their truth values.`, ans: `(a) p: ${lgBP(A.v)}, q: ${lgBP(B.v)} (b) ~p: ${A.ns} (${lgBP(!A.v)}); ~q: ${B.ns} (${lgBP(!B.v)})`, work: [`p: ${A.why}`, `q: ${B.why}`, 'Negation reverses the truth value.'] }),
    ({ L }) => ({ q: `From the following sentences, identify the sentences that are statements and state their truth values.<br>${L.map((x, i) => `(${['i', 'ii', 'iii', 'iv'][i]}) ${x.a}`).join('<br>')}`, ans: L.map((x, i) => `(${['i', 'ii', 'iii', 'iv'][i]}) ${x.ans}`).join('; '), work: L.map((x, i) => `(${['i', 'ii', 'iii', 'iv'][i]}) ${x.why}`) }),
    ({ fx, okv, bad }) => ({ q: `Given the sentence "x is a factor of ${fx}".<br>(a) Is this sentence a statement? Give a reason.<br>(b) Replace x with a value so that the sentence becomes a true statement, and another value so that it becomes a false statement.`, ans: `(a) Not a statement (b) Example: x = ${okv} (true), x = ${bad} (false)`, work: ['(a) The truth value depends on the value of x.', `(b) ${fx} ÷ ${okv} = ${fx / okv}, so "${okv} is a factor of ${fx}" is true.`, `${fx} ÷ ${bad} is not a whole number, so "${bad} is a factor of ${fx}" is false.`] })
  ],

  /* ---------- 3.1.3 Pernyataan Majmuk ---------- */
  majNilai: [
    ({ txt }) => ({ q: `Determine the truth value of the following compound statement:<br>${txt}.` }),
    ({ txt }) => ({ q: `Is the compound statement "${txt}" true or false?` }),
    ({ txt }) => ({ q: `State whether the following statement is true or false. Show the truth value of each component.<br>${txt}.` }),
    ({ txt, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the statement "${txt}" is ${ans === 'True' ? 'false' : 'true'}. Is ${N} correct?` }, salah(N, ans, 'Evaluate each statement first, then use the rule of "and" or "or".')); }
  ],
  pecah: [
    ({ txt }) => ({ q: `Identify two statements, <i>p</i> and <i>q</i>, in the following compound statement. Hence, determine the truth value of the compound statement.<br>${txt}.` }),
    ({ txt }) => ({ q: `Break the compound statement "${txt}" into two simple statements and determine its truth value.` }),
    ({ txt }) => ({ q: `Write the two statements that form "${txt}". Is the compound statement true?` })
  ],
  bina: [
    ({ A, B, c }) => ({ q: `Given <i>p</i>: ${A.s} and <i>q</i>: ${B.s}. Construct a compound statement using the word "${c}". State its truth value.` }),
    ({ A, B, c }) => ({ q: `Combine the following two statements with the word "${c}", then determine whether the compound statement is true or false.<br><i>p</i>: ${A.s}<br><i>q</i>: ${B.s}` }),
    ({ A, B, c }) => ({ q: `Write "<i>p</i> ${c} <i>q</i>" for <i>p</i>: ${A.s} and <i>q</i>: ${B.s}. Is the statement true?` })
  ],
  pilih: [
    ({ A, B, want }) => ({ q: `Complete with "and" or "or" so that the following compound statement is ${want}:<br>${A.s} ___ ${B.s}.` }),
    ({ A, B, want }) => ({ q: `Choose "and" or "or" to form a compound statement that is ${want}.<br><i>p</i>: ${A.s}<br><i>q</i>: ${B.s}` }),
    ({ A, B, want }) => ({ q: `Which connective, "and" or "or", makes the statement "${A.s} ___ ${B.s}" ${want}?` })
  ],
  majNeg: [
    ({ A, B, form }) => ({ q: `Given <i>p</i>: ${A.s} and <i>q</i>: ${B.s}. Determine the truth value of "${form}".` }),
    ({ A, B, form }) => ({ q: `Statement <i>p</i>: ${A.s}. Statement <i>q</i>: ${B.s}. Write the statement "${form}" and state its truth value.`, ans: null }),
    ({ A, B, form }) => ({ q: `If <i>p</i>: ${A.s} and <i>q</i>: ${B.s}, is "${form}" true or false?` })
  ],
  jadual: [
    ({ form }) => ({ q: `Complete the column "${form}" in the truth table below.` }),
    ({ form }) => ({ q: `Copy and complete the truth table for "${form}".` }),
    ({ form }) => ({ q: `Determine the truth value of "${form}" for each row of the table below.` })
  ],
  k113: [
    ({ a, m, sDan, sAtauP }) => ({ q: `Given x is an integer with 1 ≤ x ≤ 12, <i>p</i>: x > ${a} and <i>q</i>: x is a multiple of ${m}.<br>(a) List all the values of x that make "<i>p</i> and <i>q</i>" true.<br>(b) List all the values of x that make "<i>p</i> or <i>q</i>" false.`, ans: `(a) ${sDan.join(', ')} (b) ${sAtauP.join(', ')}`, work: [`Multiples of ${m} from 1 to 12: ${[...Array(12)].map((_, i) => i + 1).filter(x => x % m === 0).join(', ')}`, `(a) "and" is true if x > ${a} AND x is a multiple of ${m}: ${sDan.join(', ')}`, `(b) "or" is false if both are false: x ≤ ${a} and x is not a multiple of ${m}: ${sAtauP.join(', ')}`] }),
    ({ f1, f2, c1, c2 }) => ({ q: `Complete the truth table for "${f1}" and "${f2}" in the truth table below.`, ans: `${f1}: ${c1.join(', ')}; ${f2}: ${c2.join(', ')}`, work: ['Write ~p and ~q first by reversing the values of p and q.', `${f1}: ${c1.join(', ')}`, `${f2}: ${c2.join(', ')}`] }),
    ({ A, B }) => ({ q: `Given <i>p</i>: ${A.s} and <i>q</i>: ${B.s}.<br>Determine the truth value of (a) <i>p</i> and <i>q</i> (b) <i>p</i> or <i>q</i> (c) ~<i>p</i> or <i>q</i> (d) <i>p</i> and ~<i>q</i>.`, ans: `(a) ${lgBP(A.v && B.v)} (b) ${lgBP(A.v || B.v)} (c) ${lgBP(!A.v || B.v)} (d) ${lgBP(A.v && !B.v)}`, work: [`p: ${lgBP(A.v)} (${A.why}) · q: ${lgBP(B.v)} (${B.why})`, `~p: ${lgBP(!A.v)} · ~q: ${lgBP(!B.v)}`, '"and" is true only if both are true; "or" is false only if both are false.'] })
  ],

  /* ---------- 3.1.4 Implikasi ---------- */
  tulisImp: [
    ({ p, q }) => ({ q: `Given <i>p</i>: ${p} and <i>q</i>: ${q}. Construct the implication "if <i>p</i>, then <i>q</i>".` }),
    ({ p, q }) => ({ q: `Write an implication with the antecedent "${p}" and the consequent "${q}".` }),
    ({ p, q }) => ({ q: `Combine the following two statements in the form "if <i>p</i>, then <i>q</i>".<br><i>p</i>: ${p}<br><i>q</i>: ${q}` })
  ],
  ante: [
    ({ imp }) => ({ q: `Identify the antecedent and the consequent of the following implication:<br>${imp}.` }),
    ({ imp }) => ({ q: `In the implication "${imp}", state the antecedent and the consequent.` }),
    ({ imp, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the antecedent of the implication "${imp}" is the part after the word "then". Is ${N} correct?` }, salah(N, ans, 'The antecedent is the part after "if"; the consequent is the part after "then".')); }
  ],
  dwiPecah: [
    ({ p, q }) => ({ q: `Write two implications based on the following statement:<br>${lgCap(p)} if and only if ${q}.` }),
    ({ p, q }) => ({ q: `The statement "${lgCap(p)} if and only if ${q}" consists of two implications. Write both of them.` }),
    ({ p, q }) => ({ q: `State implication 1 and implication 2 for "${p} if and only if ${q}".` })
  ],
  dwiGabung: [
    ({ p, q }) => ({ q: `Combine the following two implications into one statement in the form "<i>p</i> if and only if <i>q</i>".<br>Implication 1: If ${p}, then ${q}.<br>Implication 2: If ${q}, then ${p}.` }),
    ({ p, q }) => ({ q: `Write one "if and only if" statement from: "If ${p}, then ${q}" and "If ${q}, then ${p}".` }),
    ({ p, q }) => ({ q: `The implication "If ${p}, then ${q}" and its converse are both true. Write both as one biconditional statement.` })
  ],
  nilaiImp: [
    ({ imp }) => ({ q: `Determine the truth value of the following implication:<br>${imp}.` }),
    ({ imp }) => ({ q: `Is the implication "${imp}" true or false? Give a reason.` }),
    ({ imp, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the implication "${imp}" is ${ans === 'True' ? 'false' : 'true'}. Is ${N} correct?` }, salah(N, ans, 'An implication is false only when the antecedent is true and the consequent is false.')); }
  ],
  akasDll: [
    ({ imp, nm }) => ({ q: `Write the ${nm} of the following implication and state its truth value.<br>${imp}.` }),
    ({ imp, nm }) => ({ q: `Given the implication "${imp}". Construct its ${nm}. Is the ${nm} true?` }),
    ({ imp, nm }) => ({ q: `Form the ${nm} of "${imp}", then determine its truth value.` }),
    ({ imp, nm, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} writes the ${nm} of "${imp}" as "${wrong}". Is ${N} correct?` }, salah(N, ans, `That is not the ${nm}. Check whether you need to swap, negate or both.`)); }
  ],
  penyangkal: [
    ({ st }) => ({ q: `Give one counter-example for the following statement:<br>${st}` }),
    ({ st }) => ({ q: `Show that the statement "${st.replace(/\.$/, '')}" is false by giving one counter-example.` }),
    ({ st }) => ({ q: `The following statement is false. State one counter-example.<br>${st}` })
  ],
  k114: [
    ({ I }) => ({ q: `Given the implication: If ${I.p}, then ${I.q}.<br>Write (a) the converse, (b) the inverse, (c) the contrapositive of the implication, and state the truth value of each one.` }),
    ({ I }) => ({ q: `For the implication "If ${I.p}, then ${I.q}":<br>(a) Construct its converse, inverse and contrapositive.<br>(b) Determine the truth value of each one. Give a counter-example for those that are false.` }),
    ({ I }) => ({ q: `Implication: If ${I.p}, then ${I.q}.<br>(a) Is this implication true? (b) Write its converse and contrapositive and their respective truth values.` })
  ],

  /* ---------- 3.2.1 Hujah Deduktif ---------- */
  jenisHujah: [
    ({ t }) => ({ q: `Determine whether the following argument is a deductive argument or an inductive argument.<br>${t}` }),
    ({ t }) => ({ q: `Is the argument below deductive or inductive? Give a reason.<br>${t}` }),
    ({ t, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the following argument is ${ans === 'Deductive' ? 'an inductive' : 'a deductive'} argument. Is ${N} correct?<br>${t}` }, salah(N, ans, 'Deductive: general → specific. Inductive: specific → general.')); }
  ],
  lengkapK: [
    ({ a }) => ({ q: `Complete the following argument.<br>Premise 1: ${a.P1}<br>Premise 2: ${a.P2}<br>Conclusion: ______`, rev: true }),
    () => ({ q: 'Based on the premises in the diagram below, write a valid conclusion.' }),
    ({ a }) => ({ q: `Make a conclusion deductively from the following two premises.<br>Premise 1: ${a.P1}<br>Premise 2: ${a.P2}`, rev: true }),
    ({ a, bn }) => ({ q: 'Write the conclusion for the argument in the diagram below and state the form of the argument.', ans: `Conclusion: ${a.K} (${bn})` })
  ],
  kenalBentuk: [
    () => ({ q: 'State the form of the deductive argument in the diagram below (Form I, II or III).' }),
    ({ a }) => ({ q: `Which form does the following argument follow?<br>Premise 1: ${a.P1}<br>Premise 2: ${a.P2}<br>Conclusion: ${a.K}`, rev: true }),
    () => ({ q: 'Identify whether the argument below is Form I, Form II or Form III.' })
  ],
  lengkapP: [
    ({ a, which }) => ({ q: `Complete the missing premise in the following argument.<br>Premise 1: ${which === 1 ? '______' : a.P1}<br>Premise 2: ${which === 2 ? '______' : a.P2}<br>Conclusion: ${a.K}`, rev: true }),
    () => ({ q: 'Write the missing premise so that the argument in the diagram below is valid.' }),
    ({ which }) => ({ q: `The diagram below shows a valid argument. State the missing premise ${which}.` })
  ],
  sah: [
    () => ({ q: 'Is the argument in the diagram below valid? Give a reason.' }),
    ({ a }) => ({ q: `Determine whether the following argument is valid or not valid. Explain.<br>Premise 1: ${a.P1}<br>Premise 2: ${a.P2}<br>Conclusion: ${a.K}`, rev: true }),
    ({ ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the argument in the diagram below is ${ans.startsWith('Valid') ? 'not valid' : 'valid'}. Is ${N} correct?` }, salah(N, ans, 'Check whether the argument follows Form I, II or III.')); }
  ],
  mun: [
    () => ({ q: 'Determine whether the argument in the diagram below is valid and sound. Give a reason.' }),
    ({ a }) => ({ q: `Is the following argument valid? Is the argument sound?<br>Premise 1: ${a.P1}<br>Premise 2: ${a.P2}<br>Conclusion: ${a.K}`, rev: true }),
    () => ({ q: 'Evaluate the argument below: valid or not valid, sound or not sound.' })
  ],
  dedNum: [
    ({ p1, p2 }) => ({ q: `Make a conclusion deductively.<br>Premise 1: ${p1}<br>Premise 2: ${p2}` }),
    ({ p1, p2 }) => ({ q: `Complete the following deductive argument with a suitable conclusion.<br>Premise 1: ${p1}<br>Premise 2: ${p2}<br>Conclusion: ______` }),
    ({ p1, p2 }) => ({ q: `Use deductive reasoning to write the conclusion for:<br>${p1} ${p2}` })
  ],
  k121: [
    ({ S, n }) => ({ q: `Premise 1: The sum of the interior angles of an <i>n</i>-sided polygon is (<i>n</i> − 2) × 180°.<br>Premise 2: The sum of the interior angles of polygon P is ${S}°.<br>Make a conclusion deductively about the number of sides of polygon P.`, ans: `Polygon P has ${n} sides`, work: [`(n − 2) × 180° = ${S}°`, `n − 2 = ${S} ÷ 180 = ${n - 2}`, `n = ${n}`] }),
    ({ b, f }) => ({ q: `Given premise 1: ${b.p1}<br>(a) Write premise 2 and the conclusion to form a valid ${LGBN[f]} argument.<br>(b) State why the argument is not valid if premise 2 is "${lgCap(b.q)}".`, ans: f === 2 ? `(a) Premise 2: ${lgCap(b.p)}. Conclusion: ${lgCap(b.q)}. (b) It confirms the consequent; the conclusion "${lgCap(b.p)}" is not necessarily true` : `(a) Premise 2: ${lgCap(b.nq)}. Conclusion: ${lgCap(b.np)}. (b) It confirms the consequent; the conclusion "${lgCap(b.p)}" is not necessarily true`, work: [f === 2 ? 'Form II: premise 2 confirms the antecedent p, conclusion q.' : 'Form III: premise 2 denies the consequent q, conclusion ~p.', 'Premise 2 that confirms q does not ensure p is true (not valid).'] }),
    ({ m }) => ({ q: `Premise 1: ${m.P1}<br>Premise 2: ${m.P2}<br>Conclusion: ${m.K}<br>(a) Is this argument valid? (b) Is this argument sound? Give a reason for each answer.`, ans: `(a) ${m.sah ? 'Valid' : 'Not valid'} (b) ${m.mun ? 'Sound' : 'Not sound'}`, work: m.why })
  ],

  /* ---------- 3.2.4 Hujah Induktif ---------- */
  umum: [
    ({ rows }) => ({ q: `Make a general conclusion inductively for the list of numbers that follows the pattern below:<br>${rows.join(', &nbsp;')}, ...` }),
    ({ rows, seq }) => ({ q: `The list of numbers ${seq.join(', ')}, ... follows the pattern ${rows.join('; ')}. Write a general conclusion for the pattern.` }),
    ({ rows }) => ({ q: `Observe this pattern: ${rows.join(', ')}. What general conclusion can be made inductively?` })
  ],
  umumNom: [
    ({ seq }) => ({ q: `Make a general conclusion inductively for the list of numbers ${seq.join(', ')}, ...` }),
    ({ seq }) => ({ q: 'The diagram below shows the first to fourth terms of a pattern. Write a general conclusion for the pattern.', rev: false }),
    ({ seq }) => ({ q: `The list of numbers ${seq.join(', ')}, ... can be written in a general form. Determine the general form.` })
  ],
  sebutan: [
    ({ rows, N }) => ({ q: `Given ${rows.join(', ')}, ...<br>(a) Make a general conclusion inductively. (b) Calculate the ${N}th term.` }),
    ({ ex, N }) => ({ q: `The general conclusion of a number pattern is ${ex}, n = 1, 2, 3, ... Calculate the ${N}th term.`, ans: null }),
    ({ seq, N }) => ({ q: `The pattern ${seq.join(', ')}, ... in the diagram below follows a general formula. Find the formula and the ${N}th term.` })
  ],
  kuat: [
    ({ t }) => ({ q: `Determine whether the following inductive argument is strong or weak.<br>${t}` }),
    ({ t }) => ({ q: `Is this argument strong or weak? Give a reason.<br>${t}` }),
    ({ t, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the following argument is a ${ans === 'Strong' ? 'weak' : 'strong'} inductive argument. Is ${N} correct?<br>${t}` }, salah(N, ans, 'Strong argument: the conclusion is very likely to be true based on the premises.')); }
  ],
  yakin: [
    ({ t }) => ({ q: `Determine whether the following inductive argument is strong or weak, and whether it is cogent.<br>${t}` }),
    ({ t }) => ({ q: `Evaluate the argument below: strong or weak? Cogent or not cogent?<br>${t}` }),
    ({ t }) => ({ q: `Is the following argument cogent? Explain by referring to the strength of the argument and the truth of the premises.<br>${t}` })
  ],
  masalah: [
    ({ c }) => ({ q: c.q1 }),
    ({ c }) => ({ q: c.q2 }),
    ({ c }) => ({ q: c.q3 })
  ]
};

/* =================== pembina soalan (r = lgRG atau lgRW) =================== */
const LG = {};
/* ---------- 3.1.1 ---------- */
LG.kenal = (r, k) => {
  const mode = k == null ? r.i(0, 2) : k % 3;
  if (mode === 0) { const [a, why] = r.p(LGNOT); return GEN_LQ('kenal', { a, isSt: false, ans: 'Not a statement', work: [`This sentence ${why.startsWith('its truth value') ? 'does not have a fixed truth value because ' + why : 'is ' + why}, so it is not a statement.`] }); }
  const o = lgSt(r, null, mode === 1);
  return GEN_LQ('kenal', { a: o.s + '.', isSt: true, ans: `A statement (${lgLow(lgBP(o.v))})`, work: ['This sentence can be determined as true or false, so it is a statement.', `${o.why} Hence this statement is ${lgLow(lgBP(o.v))}.`] });
};
LG.nilai = (r, k) => {
  const o = lgSt(r, k == null ? null : LGKINDS[k % LGKINDS.length]);
  return GEN_LQ('nilai', { s: o.s, v: o.v, ans: lgBP(o.v), work: [o.why] });
};
LG.nafi = (r, k) => {
  const o = lgSt(r, k == null ? null : LGKINDS[(k * 2 + 1) % LGKINDS.length]);
  return GEN_LQ('nafi', { s: o.s, ans: `~p: ${o.ns} (${lgLow(lgBP(!o.v))})`, work: [`p ${lgLow(lgBP(o.v))}: ${o.why}`, 'Add the word "not" or "no" to form ~p.', `Negation reverses the truth value, so ~p is ${lgLow(lgBP(!o.v))}.`] }, { fig: lgCards([['p', o.s, 'tr', o.v], ['~p', '?', 'pk']], 'Statement p and its negation'), figAns: lgCards([['p', o.s, 'tr', o.v], ['~p', o.ns, 'pk', !o.v]], 'Statement p and its negation') });
};
LG.kuant = (r, k) => {
  const L = k == null ? LGQ : LGQ.filter((x, i) => i % 2 === k % 2), [s, v, why] = r.p(L);
  return GEN_LQ('kuant', { s, ans: `${lgBP(v)}. ${why}`, work: [s.startsWith('All') ? '"All" is true only if every object satisfies the condition.' : '"Some" is true if at least one object satisfies the condition.', why] });
};
LG.betul = r => {
  const [s, , why, fix] = r.p(LGQ.filter(x => x[3]));
  return GEN_LQ('betul', { s, ans: fix + '.', work: [`The original statement is false: ${why}`, `Change "All" to "Some": ${fix}.`] });
};
LG.nafiSemua = r => {
  const [s, v, why] = r.p(LGQ.filter(x => x[0].startsWith('All'))), ns = 'Not all ' + lgLow(s.replace(/^All /, ''));
  return GEN_LQ('nafiSemua', { s, ns, v, ans: `~p: ${ns} (${lgLow(lgBP(!v))})`, work: [`p ${lgLow(lgBP(v))}: ${why}`, 'The negation of "all" is "not all".', `~p ${lgLow(lgBP(!v))}.`] });
};
LG.k111 = r => {
  const [A, B] = lgSt2(r);
  const L = lgShuf(r, [0, 1, 2, 3].map(i => {
    if (i < 2) { const [a, why] = r.p(LGNOT.slice(i * 7, i * 7 + 7)); return { a, ans: 'Not a statement', why: `${why}, not a statement` }; }
    const o = lgSt(r, null, i === 2); return { a: o.s, ans: `A ${lgLow(lgBP(o.v))} statement`, why: o.why };
  }));
  const fx = r.p([12, 18, 20, 24, 30, 36]), fs = [...Array(fx)].map((_, i) => i + 1).filter(d => fx % d === 0 && d > 1 && d < fx), okv = r.p(fs);
  let bad; do bad = r.i(5, 11); while (fx % bad === 0);
  return GEN_LQ('k111', { A, B, L, fx, okv, bad });
};
/* ---------- 3.1.3 ---------- */
const LGPROP = [
  ['an even number', n => n % 2 === 0], ['an odd number', n => n % 2 === 1], ['a prime number', lgPr], ['a perfect square', n => Number.isInteger(Math.sqrt(n))],
  ['a multiple of 3', n => n % 3 === 0], ['a multiple of 4', n => n % 4 === 0], ['a multiple of 5', n => n % 5 === 0], ['a factor of 36', n => 36 % n === 0], ['a factor of 48', n => 48 % n === 0]
];
LG.majNilai = (r, k) => {
  const c = k == null ? r.p(['and', 'or']) : ['and', 'or'][k % 2];
  const [A, B] = lgSt2(r, r.f() < .5, r.f() < .6);
  const v = c === 'and' ? A.v && B.v : A.v || B.v, txt = `${A.s} ${c} ${lgLow(B.s)}`;
  return GEN_LQ('majNilai', { txt, ans: lgBP(v), work: [`p: ${A.s} → ${lgBP(A.v)} (${A.why})`, `q: ${B.s} → ${lgBP(B.v)} (${B.why})`, c === 'and' ? `"and" is true only if both are true → ${lgBP(v)}` : `"or" is false only if both are false → ${lgBP(v)}`] }, { fig: lgTT(['p', 'q', `p ${c} q`], [[A.v, B.v, '?']], null, 'Truth values of p and q'), figAns: lgTT(['p', 'q', `p ${c} q`], [[A.v, B.v, v]], 2, 'Truth value of the compound statement') });
};
LG.pecah = r => {
  let n, a, b; do { n = r.i(2, 48); [a, b] = lgShuf(r, LGPROP).slice(0, 2); } while ((a[0].includes('even') && b[0].includes('odd')) || (a[0].includes('odd') && b[0].includes('even')));
  const c = r.p(['and', 'or']), va = a[1](n), vb = b[1](n), v = c === 'and' ? va && vb : va || vb;
  const txt = `${n} is ${a[0]} ${c} ${b[0]}`;
  return GEN_LQ('pecah', { txt, ans: `p: ${n} is ${a[0]} (${lgB1(va)}); q: ${n} is ${b[0]} (${lgB1(vb)}); compound statement: ${lgBP(v)}`, work: [`p: ${n} is ${a[0]} → ${lgBP(va)}`, `q: ${n} is ${b[0]} → ${lgBP(vb)}`, `p ${c} q → ${lgBP(v)}`] });
};
LG.bina = (r, k) => {
  const c = k == null ? r.p(['and', 'or']) : ['or', 'and'][k % 2];
  const [A, B] = lgSt2(r), v = c === 'and' ? A.v && B.v : A.v || B.v;
  return GEN_LQ('bina', { A, B, c, ans: `${A.s} ${c} ${lgLow(B.s)} (${lgLow(lgBP(v))})`, work: [`p ${lgLow(lgBP(A.v))}: ${A.why}`, `q ${lgLow(lgBP(B.v))}: ${B.why}`, `p ${c} q → ${lgBP(v)}`] });
};
LG.pilih = r => {
  const first = r.f() < .5, [A, B] = lgSt2(r, first, !first), wantB = r.f() < .5;
  return GEN_LQ('pilih', { A, B, want: wantB ? 'true' : 'false', ans: wantB ? '"or"' : '"and"', work: [`${A.s}: ${lgBP(A.v)}; ${B.s}: ${lgBP(B.v)}`, 'One is true and one is false: "or" gives true, "and" gives false.', `So use ${wantB ? '"or"' : '"and"'}.`] });
};
const LGFORMS = [['~p and q', (p, q) => !p && q], ['p or ~q', (p, q) => p || !q], ['~p or ~q', (p, q) => !p || !q], ['~p and ~q', (p, q) => !p && !q], ['p and ~q', (p, q) => p && !q], ['~p or q', (p, q) => !p || q]];
LG.majNeg = (r, k) => {
  const [form, f] = k == null ? r.p(LGFORMS) : LGFORMS[k % LGFORMS.length], [A, B] = lgSt2(r), v = f(A.v, B.v);
  const txt = form.replace('~p', `<<NP>>`).replace('~q', '<<NQ>>').replace(/^p/, '<<P>>').replace(/ q$/, ' <<Q>>');
  const word = txt.replace('<<NP>>', A.ns).replace('<<P>>', A.s).replace('<<NQ>>', lgLow(B.ns)).replace('<<Q>>', lgLow(B.s));
  return GEN_LQ('majNeg', { A, B, form, ans: `${lgBP(v)} (${word})`, work: [`p: ${lgBP(A.v)}, so ~p: ${lgBP(!A.v)}`, `q: ${lgBP(B.v)}, so ~q: ${lgBP(!B.v)}`, `${form} → ${lgBP(v)}`] });
};
const LGROWS = [[true, true], [true, false], [false, true], [false, false]];
LG.jadual = (r, k) => {
  const [form, f] = k == null ? r.p(LGFORMS) : LGFORMS[k % LGFORMS.length], col = LGROWS.map(([p, q]) => f(p, q));
  const extra = form.includes('~p') && form.includes('~q') ? ['~p', '~q'] : form.includes('~p') ? ['~p'] : ['~q'];
  const ev = (h, p, q) => (h === '~p' ? !p : !q);
  const fig = lgTT(['p', 'q', ...extra, form], LGROWS.map(([p, q]) => [p, q, ...extra.map(h => ev(h, p, q)), '?']), extra.length + 2, `Truth table of ${form}`);
  const figAns = lgTT(['p', 'q', ...extra, form], LGROWS.map(([p, q], i) => [p, q, ...extra.map(h => ev(h, p, q)), col[i]]), extra.length + 2, `Complete truth table of ${form}`);
  return GEN_LQ('jadual', { form, ans: col.map(lgB1).join(', ') + ' (from top to bottom)', work: [`Write ${extra.join(' and ')} by reversing the values.`, form.includes('and') ? '"and": T only if both are T.' : '"or": F only if both are F.', `Column ${form}: ${col.map(lgB1).join(', ')}`] }, { fig, figAns });
};
LG.k113 = r => {
  const a = r.i(3, 7), m = r.p([2, 3, 4]), X = [...Array(12)].map((_, i) => i + 1);
  const sDan = X.filter(x => x > a && x % m === 0), sAtauP = X.filter(x => x <= a && x % m !== 0);
  const [f1, g1] = r.p(LGFORMS.slice(0, 3)); let f2, g2; do [f2, g2] = r.p(LGFORMS.slice(3)); while (f2 === f1);
  const [A, B] = lgSt2(r);
  const v = vq('k113', { a, m, sDan, sAtauP, f1, f2, c1: LGROWS.map(([p, q]) => lgB1(g1(p, q))), c2: LGROWS.map(([p, q]) => lgB1(g2(p, q))), A, B });
  const o = { q: v.q, ans: v.ans, work: v.work };
  if (v.q.includes('in the truth table')) { o.fig = lgTT(['p', 'q', f1, f2], LGROWS.map(([p, q]) => [p, q, '?', '?']), null, 'Truth table'); o.figAns = lgTT(['p', 'q', f1, f2], LGROWS.map(([p, q]) => [p, q, g1(p, q), g2(p, q)]), null, 'Complete truth table'); }
  return o;
};
/* ---------- 3.1.4 ---------- */
LG.tulisImp = (r, k) => {
  const I = lgImp(r, k == null ? null : k % 9), sw = r.f() < .3, p = sw ? I.q : I.p, q = sw ? I.p : I.q;
  return GEN_LQ('tulisImp', { p, q, ans: `If ${p}, then ${q}.`, work: ['Form of implication: If (antecedent), then (consequent).', `Antecedent p: ${p}; consequent q: ${q}.`] }, { fig: lgCards([['p · ANTECEDENT', p, 'tr'], ['q · CONSEQUENT', q, 'pk']], 'Antecedent and consequent') });
};
LG.ante = (r, k) => {
  const I = lgImp(r, k == null ? null : (k * 4 + 2) % 9), imp = `If ${I.p}, then ${I.q}`;
  return GEN_LQ('ante', { imp, ans: `Antecedent: ${I.p}; consequent: ${I.q}`, work: ['The antecedent is the part after "if".', 'The consequent is the part after "then".'] });
};
LG.dwi = (r, k) => {
  const T = [4, 5, 7], I = lgImp(r, T[(k == null ? r.i(0, 2) : k) % 3]);
  if (I.v.join('') !== '1111') return LG.dwi(r, k == null ? null : k + 1);
  if ((k == null ? r.f() < .5 : k % 2 === 0)) return GEN_LQ('dwiPecah', { p: I.p, q: I.q, ans: `Implication 1: If ${I.p}, then ${I.q}. Implication 2: If ${I.q}, then ${I.p}.`, work: ['"p if and only if q" = (if p, then q) and (if q, then p).'] });
  return GEN_LQ('dwiGabung', { p: I.p, q: I.q, ans: `${lgCap(I.p)} if and only if ${I.q}.`, work: ['The two implications "if p, then q" and "if q, then p" are combined as "p if and only if q".'] });
};
LG.nilaiImp = (r, k) => {
  const want = k == null ? r.i(0, 3) : k % 4, pv = want < 2, qv = want % 2 === 0;
  const [A, B] = lgSt2(r, pv, qv), v = !A.v || B.v, imp = `If ${lgLow(A.s)}, then ${lgLow(B.s)}`;
  return GEN_LQ('nilaiImp', { imp, ans: lgBP(v), work: [`Antecedent: ${A.s} → ${lgBP(A.v)} (${A.why})`, `Consequent: ${B.s} → ${lgBP(B.v)} (${B.why})`, v ? 'The implication is true because it is not the case "antecedent true, consequent false".' : 'The antecedent is true but the consequent is false, so the implication is false.'] }, { fig: lgTT(['p', 'q', 'If p, then q'], [[A.v, B.v, '?']], null, 'Truth value of the implication'), figAns: lgTT(['p', 'q', 'If p, then q'], [[A.v, B.v, v]], 2, 'Truth value of the implication') });
};
LG.akasDll = (r, k) => {
  const j = k == null ? r.i(1, 3) : 1 + k % 3, I = lgImp(r, k == null ? null : [0, 1, 2, 3, 6, 8, 4, 7, 5][k % 9]), nm = LGIMN[j];
  const imp = lgImpTxt(I, 0), form = lgImpTxt(I, j), v = !!I.v[j], wj = [1, 2, 3].find(x => x !== j);
  return GEN_LQ('akasDll', { imp, nm, wrong: lgImpTxt(I, wj), ans: `${form} (${lgLow(lgBP(v))})`, work: [j === 1 ? 'Converse: swap the antecedent and the consequent.' : j === 2 ? 'Inverse: negate the antecedent and the consequent.' : 'Contrapositive: swap and negate both.', `${lgCap(nm)}: ${form}.`, v ? `This ${nm} is true.` : `This ${nm} is false. Counter-example: ${I.ce[j]}.`] });
};
LG.penyangkal = (r, k) => {
  const [st, ans, work] = lgCe(r, k == null ? null : k % 7);
  return GEN_LQ('penyangkal', { st, ans: `Counter-example: ${ans}`, work });
};
LG.k114 = (r, k) => {
  const I = lgImp(r, k == null ? r.p([0, 1, 2, 3, 6, 8]) : [0, 2, 6, 1, 3, 8][k % 6]);
  const rows = [1, 2, 3].map(j => `${['', '(a) Converse', '(b) Inverse', '(c) Contrapositive'][j]}: ${lgImpTxt(I, j)} (${lgLow(lgBP(I.v[j]))})`);
  const work = [`The original implication is ${lgLow(lgBP(I.v[0]))}${I.v[0] ? '' : '; counter-example: ' + I.ce[0]}.`].concat([1, 2, 3].filter(j => !I.v[j]).map(j => `The ${LGIMN[j]} is false; counter-example: ${I.ce[j]}.`), ['An implication and its contrapositive always have the same value; the converse and the inverse also have the same value.']);
  const v = vq('k114', { I });
  const ans = v.q.includes('(a) Is this implication') ? `(a) ${lgBP(I.v[0])} (b) Converse: ${lgImpTxt(I, 1)} (${lgLow(lgBP(I.v[1]))}); Contrapositive: ${lgImpTxt(I, 3)} (${lgLow(lgBP(I.v[3]))})` : rows.join('; ');
  return { q: v.q, ans, work };
};
/* ---------- 3.2.1 ---------- */
function lgJenisData(r, ded) {
  if (ded) { const a = lgArg(r, r.p([1, 2, 3])); return { t: `${a.P1} ${a.P2} Hence ${lgLow(a.K)}`, why: 'The argument starts with a general premise and makes a conclusion about a specific case.' }; }
  const o = lgPola(r, r.p(['lin', 'kuad'])); if (r.f() < .5) return { t: `${[1, 2, 3].map(n => lgRow(o, n)).join(', ')}. Hence the list of numbers can be written as ${lgExpr(o)}, n = 1, 2, 3, ...`, why: 'A general conclusion is made based on several specific cases.' };
  const [t] = r.p(LGIND); return { t, why: 'A general conclusion is made based on observations of specific cases.' };
}
LG.jenisHujah = (r, k) => {
  const ded = k == null ? r.f() < .5 : k % 2 === 0, d = lgJenisData(r, ded);
  return GEN_LQ('jenisHujah', { t: d.t, ans: ded ? 'Deductive' : 'Inductive', work: [d.why, ded ? 'General → specific: deductive argument.' : 'Specific → general: inductive argument.'] });
};
LG.lengkapK = (r, k) => {
  const f = k == null ? r.p([1, 2, 3]) : [1, 2, 3][k % 3], a = lgArg(r, f);
  return GEN_LQ('lengkapK', { a, bn: LGBN[f], ans: `Conclusion: ${a.K}`, work: [LGBW[f]] }, { fig: lgArgFig({ P1: a.P1, P2: a.P2 }), figAns: lgArgFig(a) });
};
LG.kenalBentuk = (r, k) => {
  const f = k == null ? r.p([1, 2, 3]) : [2, 3, 1][k % 3], a = lgArg(r, f);
  return GEN_LQ('kenalBentuk', { a, ans: LGBN[f], work: [LGBW[f]] }, { fig: lgArgFig(a) });
};
LG.lengkapP = (r, k) => {
  const f = k == null ? r.p([1, 2, 3]) : [3, 1, 2][k % 3], a = lgArg(r, f), which = f === 1 ? (r.f() < .4 ? 1 : 2) : 2;
  const miss = which === 1 ? a.P1 : a.P2;
  return GEN_LQ('lengkapP', { a, which, ans: `Premise ${which}: ${miss}`, work: [LGBW[f], `Hence premise ${which} is: ${miss}`] }, { fig: lgArgFig(which === 1 ? { P1: '______', P2: a.P2, K: a.K } : { P1: a.P1, K: a.K }), figAns: lgArgFig(a) });
};
LG.sah = (r, k) => {
  const f = k == null ? r.p([1, 2, 3, 'ak', 'na', 'b1']) : [2, 'ak', 3, 'na', 1, 'b1'][k % 6], a = lgArg(r, f);
  const ans = a.sah ? `Valid (${LGBN[f]})` : 'Not valid';
  return GEN_LQ('sah', { a, ans, work: [LGBW[f]] }, { fig: lgArgFig(a) });
};
LG.mun = (r, k) => {
  let m, tries = 0; do { m = lgMun(r); tries++; } while (k != null && tries < 30 && (k % 3 === 0 ? !(m.sah && !m.mun) : k % 3 === 1 ? !m.mun : m.sah));
  const ans = m.sah ? (m.mun ? 'Valid and sound' : 'Valid but not sound') : 'Not valid and not sound';
  return GEN_LQ('mun', { a: m, ans, work: m.why }, { fig: lgArgFig(m) });
};
function lgDedNumData(r, t) {
  t = t == null ? r.i(0, 4) : t;
  if (t === 0) { const [n, nm] = r.p(LGPOLI); return { p1: 'The sum of the interior angles of an <i>n</i>-sided polygon is (<i>n</i> − 2) × 180°.', p2: `A ${nm} has ${n} sides.`, ans: `The sum of the interior angles of a ${nm} is ${(n - 2) * 180}°`, work: [`n = ${n}`, `(${n} − 2) × 180° = ${n - 2} × 180° = ${(n - 2) * 180}°`] }; }
  if (t === 1) { const n = r.p([5, 6, 8, 9, 10, 12]), nm = { 5: 'pentagon', 6: 'hexagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon' }[n]; return { p1: 'The exterior angle of a regular <i>n</i>-sided polygon is 360° ÷ <i>n</i>.', p2: `A regular ${nm} has ${n} sides.`, ans: `The exterior angle of the regular ${nm} is ${360 / n}°`, work: [`n = ${n}`, `360° ÷ ${n} = ${360 / n}°`] }; }
  if (t === 2) { const b = r.i(4, 16), h = r.i(3, 12) * 2; return { p1: `The area of a triangle is ${fr(1, 2)} × base × height.`, p2: `Triangle ABC has a base of ${b} cm and a height of ${h} cm.`, ans: `The area of triangle ABC is ${b * h / 2} cm²`, work: [`${fr(1, 2)} × ${b} × ${h} = ${b * h / 2}`] }; }
  if (t === 3) { const s = r.i(2, 9); return { p1: 'The volume of a cube with side <i>s</i> is <i>s</i>³.', p2: `A cube-shaped box has sides of ${s} cm.`, ans: `The volume of the box is ${s * s * s} cm³`, work: [`s = ${s}`, `${s}³ = ${s} × ${s} × ${s} = ${s * s * s}`] }; }
  const a = r.i(2, 9), b = r.i(2, 6), c = r.n(-9, 9), y = b * a + c; return { p1: `If x = ${a}, then y = ${b}x${lgPm(c)}.`, p2: `x = ${a}.`, ans: `y = ${fmt(y)}`, work: ['Form II: the antecedent is confirmed, so the consequent is true.', `y = ${b}(${a})${lgPm(c)} = ${fmt(y)}`] };
}
LG.dedNum = (r, k) => { const d = lgDedNumData(r, k == null ? null : k % 5); return GEN_LQ('dedNum', d); };
LG.k121 = (r, k) => {
  let n; do n = r.i(5, 20); while (n === 0);
  const f = r.p([2, 3]), b = lgB23(r);
  let m; do m = lgMun(r); while (!m.sah);
  return GEN_LQ('k121', { S: (n - 2) * 180, n, b, f, m });
};
/* ---------- 3.2.4 ---------- */
LG.umum = (r, k) => {
  const o = lgPola(r, k == null ? null : ['lin', 'kuad', 'lin', 'eksp'][k % 4]), rows = [1, 2, 3, 4].map(n => lgRow(o, n)), ex = lgExpr(o);
  return GEN_LQ('umum', { rows, seq: lgSeq(o), ans: `${ex}, n = 1, 2, 3, 4, ...`, work: ['Identify the part that changes (1, 2, 3, 4) and replace it with n.', `The fixed part remains: ${ex}`, `General conclusion: ${ex}, n = 1, 2, 3, 4, ...`] });
};
LG.umumNom = (r, k) => {
  const o = lgPola(r, k == null ? r.p(['lin', 'lin', 'kuad']) : ['lin', 'kuad'][k % 2]), seq = lgSeq(o), ex = lgExpr(o);
  const work = o.g === 'lin' ? [`The difference between consecutive terms is ${o.k}, so the form is ${o.k}n + c.`, `n = 1: ${o.k}(1) + c = ${fmt(lgTv(o, 1))} → c = ${fmt(o.c)}`, `General conclusion: ${ex}`] : [`Compare with n²: 1, 4, 9, 16, ...${o.k > 1 ? ` and ${o.k}n²: ${[1, 2, 3, 4].map(n => o.k * n * n).join(', ')}` : ''}`, `Each term is ${Math.abs(o.c)} ${o.c >= 0 ? 'more' : 'less'} than ${o.k > 1 ? o.k + 'n²' : 'n²'}.`, `General conclusion: ${ex}`];
  return GEN_LQ('umumNom', { seq, ans: `${ex}, n = 1, 2, 3, 4, ...`, work }, { fig: lgBars(lgSeq(o).map((_, i) => lgTv(o, i + 1)), 'Pattern of terms') });
};
LG.sebutan = (r, k) => {
  const o = lgPola(r, k == null ? r.p(['lin', 'kuad', 'eksp']) : ['lin', 'kuad', 'eksp'][k % 3]), N = o.g === 'eksp' ? r.i(6, 8) : r.i(10, 30), ex = lgExpr(o);
  return GEN_LQ('sebutan', { rows: [1, 2, 3].map(n => lgRow(o, n)), seq: lgSeq(o), ex, N, ans: `${ex}; the ${N}th term = ${fmt(lgTv(o, N))}`, work: [`General conclusion: ${ex}, n = 1, 2, 3, ...`, `Substitute n = ${N}: ${lgSub(o, N)}`] }, { fig: lgBars([1, 2, 3, 4].map(n => lgTv(o, n)), 'Pattern of terms') });
};
LG.kuat = (r, k) => {
  const L = k == null ? LGIND : LGIND.filter(x => x[1] === (k % 2 === 0)), [t, kt, , why] = r.p(L);
  return GEN_LQ('kuat', { t, ans: kt ? 'Strong' : 'Weak', work: [why, kt ? 'The conclusion is very likely to be true → strong argument.' : 'The conclusion is likely not to be true → weak argument.'] });
};
LG.yakin = (r, k) => {
  const L = k == null ? LGIND : LGIND.filter((x, i) => (k % 3 === 0 ? x[1] && x[2] : k % 3 === 1 ? !x[1] : x[1] && !x[2])), [t, kt, pb, why] = r.p(L);
  const ans = kt ? (pb ? 'Strong and cogent' : 'Strong but not cogent') : 'Weak and not cogent';
  return GEN_LQ('yakin', { t, ans, work: [why, 'Cogent argument = strong argument + all premises are true.'] });
};
function lgMasalahData(r, t) {
  t = t == null ? r.i(0, 2) : t;
  if (t === 0) {
    const k = r.p([5, 10, 15, 20]), c = r.p([10, 20, 30, 50]), W = r.i(10, 20), N = r.p([2, 3, 4]) * 100, w = Math.ceil((N - c) / k), o = { g: 'lin', k, c };
    const vals = [1, 2, 3, 4].map(n => k * n + c), N2 = k * w + c;
    const base = `Aina's savings in the 1st, 2nd, 3rd and 4th weeks are RM${vals.join(', RM')}.`;
    return { q1: `${base}<br>(a) Make a general conclusion inductively for Aina's savings in the nth week.<br>(b) Calculate her savings in week ${W}.<br>(c) In which week do her savings first reach at least RM${N}?`, q2: `${base} This pattern continues.<br>(a) Write a general formula for the savings in the nth week. (b) What are the savings in week ${W}? (c) When do the savings first reach RM${N} or more?`, q3: `${base}<br>Using inductive reasoning, (a) determine the formula for the savings in the nth week, (b) predict the savings in week ${W}, (c) determine the first week the savings reach RM${N}.`, ans: `(a) RM(${lgExpr(o)}) (b) RM${k * W + c} (c) Week ${w}`, work: [`${vals.map((v, i) => `${v} = ${k}(${i + 1}) + ${c}`).join(', ')}`, `(a) Savings = ${lgExpr(o)}, n = 1, 2, 3, ...`, `(b) ${k}(${W}) + ${c} = ${k * W + c}`, `(c) ${k}n + ${c} ≥ ${N} → ${k}n ≥ ${N - c} → n ≥ ${N - c} ÷ ${k}`, `Smallest integer: n = ${w} (RM${N2}); n = ${w - 1} gives only RM${N2 - k}`], fig: lgBars(vals, 'Weekly savings') };
  }
  if (t === 1) {
    const k = r.p([3, 4, 5]), c = 1, Wn = r.i(10, 25), S = r.i(12, 30), M = k * S + c, o = { g: 'lin', k, c };
    const vals = [1, 2, 3, 4].map(n => k * n + c), sh = k === 3 ? 'triangles' : k === 4 ? 'squares' : 'pentagon';
    const base = `Matchsticks are arranged to form connected ${sh}. The numbers of matchsticks for 1, 2, 3 and 4 ${sh} are ${vals.join(', ')}.`;
    return { q1: `${base}<br>(a) Make a general conclusion for the number of matchsticks for n ${sh}. (b) How many matchsticks are needed for ${Wn} ${sh}? (c) How many ${sh} can be formed with ${M} matchsticks?`, q2: `${base}<br>(a) Write a general formula. (b) Find the number of matchsticks for ${Wn} ${sh}. (c) If ${M} matchsticks are used, how many ${sh} are there?`, q3: `${base}<br>Use inductive reasoning to (a) write a general formula, (b) calculate the matchsticks for ${Wn} ${sh}, (c) determine the number of ${sh} that use ${M} matchsticks.`, ans: `(a) ${lgExpr(o)} (b) ${k * Wn + c} (c) ${S}`, work: [`${vals.map((v, i) => `${v} = ${k}(${i + 1}) + 1`).join(', ')}`, `(a) ${lgExpr(o)}, n = 1, 2, 3, ...`, `(b) ${k}(${Wn}) + 1 = ${k * Wn + c}`, `(c) ${k}n + 1 = ${M} → n = ${S}`], fig: lgBars(vals, 'Number of matchsticks') };
  }
  const b = r.p([2, 3]), k = r.p([2, 3, 4, 5]), o = { g: 'eksp', k, c: 0, b }, N = b === 2 ? r.i(6, 8) : r.i(5, 6), vals = [1, 2, 3, 4].map(n => k * Math.pow(b, n));
  const base = `The numbers of bacteria in a culture in the 1st, 2nd, 3rd and 4th hours are ${vals.join(', ')}.`;
  let h = 1; while (k * Math.pow(b, h) <= 1000) h++;
  return { q1: `${base}<br>(a) Make a general conclusion inductively for the number of bacteria in the nth hour. (b) Predict the number of bacteria in hour ${N}. (c) In which hour does the number of bacteria first exceed 1000?`, q2: `${base}<br>(a) Write a general formula for the number of bacteria. (b) Calculate the number of bacteria in hour ${N}. (c) When does the number of bacteria first exceed 1000?`, q3: `${base} This pattern continues.<br>(a) Form a general conclusion. (b) Find the number of bacteria in hour ${N}. (c) Determine the first hour the number exceeds 1000.`, ans: `(a) ${lgExpr(o)} (b) ${k * Math.pow(b, N)} (c) Hour ${h}`, work: [`${vals.map((v, i) => lgRow(o, i + 1)).join(', ')}`, `(a) ${lgExpr(o)}, n = 1, 2, 3, ...`, `(b) ${lgSub(o, N)}`, `(c) ${lgSub(o, h - 1)} ≤ 1000, ${lgSub(o, h)} > 1000 → hour ${h}`], fig: lgBars(vals, 'Number of bacteria') };
}
LG.masalah = (r, k) => { const c = lgMasalahData(r, k == null ? null : k % 3); return GEN_LQ('masalah', { c, ans: c.ans, work: c.work }, { fig: c.fig }); };

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '3.1.1': {
    m: [() => LG.kenal(lgRG), () => LG.nilai(lgRG), () => LG.nilai(lgRG), () => LG.nafi(lgRG)],
    s: [() => LG.kuant(lgRG), () => LG.betul(lgRG), () => LG.nafiSemua(lgRG)],
    k: [() => LG.k111(lgRG)]
  },
  '3.1.3': {
    m: [() => LG.majNilai(lgRG), () => LG.majNilai(lgRG), () => LG.pecah(lgRG), () => LG.bina(lgRG)],
    s: [() => LG.pilih(lgRG), () => LG.majNeg(lgRG), () => LG.jadual(lgRG)],
    k: [() => LG.k113(lgRG)]
  },
  '3.1.4': {
    m: [() => LG.tulisImp(lgRG), () => LG.ante(lgRG), () => LG.dwi(lgRG), () => LG.nilaiImp(lgRG)],
    s: [() => LG.akasDll(lgRG), () => LG.akasDll(lgRG), () => LG.penyangkal(lgRG)],
    k: [() => LG.k114(lgRG)]
  },
  '3.2.1': {
    m: [() => LG.jenisHujah(lgRG), () => LG.lengkapK(lgRG), () => LG.kenalBentuk(lgRG)],
    s: [() => LG.lengkapP(lgRG), () => LG.sah(lgRG), () => LG.mun(lgRG), () => LG.dedNum(lgRG)],
    k: [() => LG.k121(lgRG)]
  },
  '3.2.4': {
    m: [() => LG.umum(lgRG), () => LG.umum(lgRG), () => LG.kuat(lgRG)],
    s: [() => LG.umumNom(lgRG), () => LG.sebutan(lgRG), () => LG.yakin(lgRG)],
    k: [() => LG.masalah(lgRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
// 3.1.1
WG.kenal = i => LG.kenal(lgRW, i);
WG.nilai = i => LG.nilai(lgRW, i);
WG.nafi = i => LG.nafi(lgRW, i);
WG.kuant = i => LG.kuant(lgRW, i);
WG.betul = () => LG.betul(lgRW);
WG.nafiSemua = () => LG.nafiSemua(lgRW);
WG.k111 = () => LG.k111(lgRW);
// 3.1.3
WG.majNilai = i => LG.majNilai(lgRW, i);
WG.pecah = () => LG.pecah(lgRW);
WG.bina = i => LG.bina(lgRW, i);
WG.pilih = () => LG.pilih(lgRW);
WG.majNeg = i => LG.majNeg(lgRW, i);
WG.jadual = i => LG.jadual(lgRW, i + 3);
WG.k113 = () => LG.k113(lgRW);
// 3.1.4
WG.tulisImp = i => LG.tulisImp(lgRW, i);
WG.ante = i => LG.ante(lgRW, i);
WG.dwi = i => LG.dwi(lgRW, i);
WG.nilaiImp = i => LG.nilaiImp(lgRW, i);
WG.akasDll = i => LG.akasDll(lgRW, i);
WG.penyangkal = i => LG.penyangkal(lgRW, i * 2 + 1);
WG.k114 = i => LG.k114(lgRW, i);
// 3.2.1
WG.jenisHujah = i => LG.jenisHujah(lgRW, i);
WG.lengkapK = i => LG.lengkapK(lgRW, i);
WG.kenalBentuk = i => LG.kenalBentuk(lgRW, i);
WG.lengkapP = i => LG.lengkapP(lgRW, i);
WG.sah = i => LG.sah(lgRW, i);
WG.mun = i => LG.mun(lgRW, i);
WG.dedNum = i => LG.dedNum(lgRW, i);
WG.k121 = () => LG.k121(lgRW);
// 3.2.4
WG.umum = i => LG.umum(lgRW, i);
WG.kuat = i => LG.kuat(lgRW, i);
WG.umumNom = i => LG.umumNom(lgRW, i);
WG.sebutan = i => LG.sebutan(lgRW, i);
WG.yakin = i => LG.yakin(lgRW, i);
WG.masalah = i => LG.masalah(lgRW, i);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '3.1.1': [['m', 'kenal', 6], ['m', 'nilai', 6], ['m', 'nafi', 6], ['s', 'kuant', 4], ['s', 'betul', 2], ['s', 'nafiSemua', 3], ['k', 'k111', 3]],
  '3.1.3': [['m', 'majNilai', 7], ['m', 'pecah', 5], ['m', 'bina', 6], ['s', 'pilih', 3], ['s', 'majNeg', 3], ['s', 'jadual', 3], ['k', 'k113', 3]],
  '3.1.4': [['m', 'tulisImp', 5], ['m', 'ante', 4], ['m', 'dwi', 4], ['m', 'nilaiImp', 5], ['s', 'akasDll', 6], ['s', 'penyangkal', 3], ['k', 'k114', 3]],
  '3.2.1': [['m', 'jenisHujah', 5], ['m', 'lengkapK', 8], ['m', 'kenalBentuk', 5], ['s', 'lengkapP', 2], ['s', 'sah', 3], ['s', 'mun', 2], ['s', 'dedNum', 2], ['k', 'k121', 3]],
  '3.2.4': [['m', 'umum', 10], ['m', 'kuat', 8], ['s', 'umumNom', 3], ['s', 'sebutan', 3], ['s', 'yakin', 3], ['k', 'masalah', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function lgOpts(ans, cands) {
  const w = []; shuffle(cands).forEach(c => { if (c !== ans && !w.includes(c) && w.length < 3) w.push(c); });
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const lgMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const lgCol = f => LGROWS.map(([p, q]) => lgB1(f(p, q))).join(', ');
const LGCOLS = [['p and q', (p, q) => p && q], ['p or q', (p, q) => p || q], ['If p, then q', (p, q) => !p || q], ['p if and only if q', (p, q) => p === q]].concat(LGFORMS);
const CQGEN = {
  pernyataan: [
    () => { const o = lgSt(lgRG), nots = shuffle(LGNOT).slice(0, 3).map(x => x[0]); const opts = shuffle([o.s + '.', ...nots]); return lgMcq('Which of the following is a <b>statement</b>?', lgCards([['STATEMENT', 'A sentence that is true or false, but not both', 'tr']], 'Definition of a statement'), { opts, c: opts.indexOf(o.s + '.') }); },
    () => { const o = lgSt(lgRG); return lgMcq(`<i>p</i>: ${o.s}. What is ~<i>p</i> and its truth value?`, lgCards([['p', o.s, 'tr', o.v]], 'Statement p'), lgOpts(`${o.ns} (${lgB1(!o.v)})`, [`${o.ns} (${lgB1(o.v)})`, `${o.s} (${lgB1(!o.v)})`, `${o.s} (${lgB1(o.v)})`])); },
    () => { const [s, v] = pick(LGQ.filter(x => x[0].startsWith('All'))), rest = lgLow(s.replace(/^All /, '')); const ns = 'Not all ' + rest; return lgMcq(`What is the negation of "${s}"?`, lgCards([['p', s, 'tr', v]], '"All" statement'), lgOpts(ns, ['All ' + rest.replace(' are ', ' are not ').replace(' have ', ' do not have '), 'Some ' + rest, 'No ' + rest])); }
  ],
  majmuk: [
    () => { const [n, f] = pick(LGCOLS.slice(0, 2)); return lgMcq(`Which column is the truth value of "<b>${n}</b>" for the rows (p, q) = (T, T), (T, F), (F, T), (F, F)?`, lgTT(['p', 'q', n], LGROWS.map(([p, q]) => [p, q, '?']), 2), lgOpts(lgCol(f), ['B, P, P, P', 'B, B, B, P', 'P, B, B, B', 'B, P, B, B', 'P, P, P, B'])); },
    () => {
      const c = pick(['and', 'or']), want = Math.random() < .5, mk = v => { for (let t = 0; t < 80; t++) { const [A, B] = lgSt2(lgRG, Math.random() < .5, Math.random() < .5), w = c === 'and' ? A.v && B.v : A.v || B.v; if (w === v) return `${A.s} ${c} ${lgLow(B.s)}`; } return null; };
      const ans = mk(want), w = []; while (w.length < 3) { const t = mk(!want); if (t && !w.includes(t)) w.push(t); }
      const opts = shuffle([ans, ...w]); return lgMcq(`Which compound statement is <b>${want ? 'true' : 'false'}</b>?`, lgTT(['p', 'q', 'p and q', 'p or q'], LGROWS.map(([p, q]) => [p, q, p && q, p || q]), null, 'Truth table of and and or'), { opts, c: opts.indexOf(ans) });
    },
    () => { const [n, f] = pick(LGFORMS); return lgMcq(`Which column is the truth value of "<b>${n}</b>"?`, lgTT(['p', 'q', n], LGROWS.map(([p, q]) => [p, q, '?'])), lgOpts(lgCol(f), LGCOLS.map(([, g]) => lgCol(g)))); }
  ],
  implikasi: [
    () => { const j = ri(1, 3); return lgMcq(`What is the <b>${LGIMN[j]}</b> of "If <i>p</i>, then <i>q</i>"?`, lgCards([['IMPLICATION', 'If p, then q', 'pu']]), lgOpts(['', 'If q, then p', 'If ~p, then ~q', 'If ~q, then ~p'][j], ['If p, then q', 'If q, then p', 'If ~p, then ~q', 'If ~q, then ~p'])); },
    () => { const I = lgImp(lgRG), j = ri(1, 3); return lgMcq(`What is the <b>${LGIMN[j]}</b> of the implication below?`, lgCards([['IMPLICATION', lgImpTxt(I, 0), 'pu']]), lgOpts(lgImpTxt(I, j), [0, 1, 2, 3].map(x => lgImpTxt(I, x)))); },
    () => { const t = ri(0, 3); const [st, ans] = lgCe(lgRG, [0, 2, 3, 5][t]); const opt = { 0: ['2', ['3', '5', '7', '11']], 1: [ans.replace('x = ', 'x = '), []], 2: [ans, []], 3: ['n = 6', ['n = 4', 'n = 8', 'n = 12', 'n = 16']] }[t]; let cands = opt[1]; if (t === 1) { const k = +ans.replace('x = −', ''); cands = [`x = ${k}`, `x = ${k * k}`, `x = ${2 * k}`, `x = −${k * k}`]; } if (t === 2) { const m = st.match(/x > (\d+), then x > (\d+)/), b = +m[1], a = +m[2]; cands = [`x = ${a + 1}`, `x = ${a + 3}`, `x = ${b}`, `x = ${b - 1}`]; } return lgMcq(`Which is a <b>counter-example</b> for the statement below?`, lgCards([['STATEMENT', st, 'pu']]), lgOpts(opt[0], cands)); }
  ],
  hujah: [
    () => { const b = lgFormI(lgRG); return lgMcq('What is the valid conclusion for the argument below?', lgArgFig({ P1: b.p1, P2: b.p2, K: '?' }), lgOpts(b.k, [b.nb, lgCap(b.na), b.p2])); },
    () => { const f = pick([2, 3]), b = lgB23(lgRG); const P2 = f === 2 ? lgCap(b.p) + '.' : lgCap(b.nq) + '.', K = f === 2 ? lgCap(b.q) + '.' : lgCap(b.np) + '.'; return lgMcq('What is the valid conclusion?', lgArgFig({ P1: b.p1, P2, K: '?' }), lgOpts(K, [lgCap(b.q) + '.', lgCap(b.np) + '.', lgCap(b.p) + '.', lgCap(b.nq) + '.'])); },
    () => { const f = pick([1, 2, 3, 'ak', 'na']), a = lgArg(lgRG, f); return lgMcq('The argument below is ...', lgArgFig(a), lgOpts(a.sah ? LGBN[f] : 'Not valid', ['Form I', 'Form II', 'Form III', 'Not valid'])); }
  ],
  induktif: [
    () => { const o = lgPola(lgRG, pick(['lin', 'kuad'])), ex = lgExpr(o); return lgMcq(`The general conclusion for ${[1, 2, 3].map(n => lgRow(o, n)).join(', ')}, ... is`, lgBars([1, 2, 3].map(n => lgTv(o, n))), lgOpts(ex, [lgExpr(Object.assign({}, o, { c: o.c + o.k })), lgExpr(Object.assign({}, o, { g: o.g === 'lin' ? 'kuad' : 'lin' })), lgExpr(Object.assign({}, o, { c: -o.c })), lgExpr(Object.assign({}, o, { k: o.k + 1 }))])); },
    () => { const o = lgPola(lgRG, 'lin'), ex = lgExpr(o); return lgMcq(`The general conclusion for ${lgSeq(o).join(', ')}, ... is`, lgBars([1, 2, 3, 4].map(n => lgTv(o, n))), lgOpts(ex, [lgExpr({ g: 'lin', k: o.k, c: o.c + o.k }), lgExpr({ g: 'lin', k: lgTv(o, 1), c: o.k }), lgExpr({ g: 'lin', k: o.k + 1, c: o.c - 1 }), lgExpr({ g: 'kuad', k: 1, c: o.c }), lgExpr({ g: 'lin', k: o.k, c: -o.c })])); },
    () => { const o = lgPola(lgRG), N = o.g === 'eksp' ? ri(5, 7) : ri(8, 20), v = lgTv(o, N); return lgMcq(`The general conclusion of a pattern is ${lgExpr(o)}. What is the ${N}th term?`, lgBars([1, 2, 3].map(n => lgTv(o, n)).concat([0]), 'Pattern', true), lgOpts(fmt(v), [fmt(lgTv(o, N - 1)), fmt(lgTv(o, N + 1)), fmt(v + o.k), fmt(v - o.k), fmt(v + 1)])); }
  ]
};
const CQT = { pernyataan: 'Statements & negation', majmuk: 'Compound statements', implikasi: 'Implication', hujah: 'Deductive arguments', induktif: 'Inductive arguments' };
function lgCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.pernyataan;
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['pernyataan', 'pernyataan', 'majmuk', 'implikasi', 'hujah', 'induktif'] : Object.keys(CQT);
  return lgCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return lgCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
