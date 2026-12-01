'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py asasnombor; jangan sunting dengan tangan. */
/* =================== ASAS NOMBOR · SOALAN BAB 2 (Tingkatan 4) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "an" / "AN" supaya tidak bertembung dengan teras.

/* =================== rawak =================== */
// anRG untuk Latihan Kelas / games, anRW (berbenih) untuk Lembaran Kerja
const anRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const anRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const anShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// pilih cara tanya (sama seperti vq teras) tetapi kekalkan semua medan (fig dsb.)
function anVQ(key, d, extra) {
  const list = QV[key], u = VUSE[key] || (VUSE[key] = list.map(() => 0));
  const min = Math.min(...u), idx = [];
  u.forEach((c, i) => { if (c === min) idx.push(i); });
  const k = idx[Math.floor(VR() * idx.length)];
  u[k]++;
  const v = list[k](d);
  const o = Object.assign({ fig: '', figAns: '' }, extra || {}, v);
  o.ans = v.ans || d.ans;
  o.work = v.work || (v.pre || []).concat(d.work || []);
  delete o.pre;
  return o;
}

/* =================== matematik asas nombor =================== */
const anTo = (n, b) => n.toString(b);
const anFrom = (s, b) => { s = String(s); for (const c of s) if (+c >= b) throw new Error('digit ' + c + ' is not valid in base ' + b); return parseInt(s, b); };
const anN = (s, b) => `${s}<sub>${b}</sub>`;
const anNu = (s, b, k) => { s = String(s); return `${s.slice(0, k)}<u>${s[k]}</u>${s.slice(k + 1)}<sub>${b}</sub>`; };
const ANSUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const anPw = (b, p) => (p === 0 ? `${b}<sup>0</sup>` : p === 1 ? `${b}<sup>1</sup>` : `${b}<sup>${p}</sup>`);
const ANWORD = { 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten' };
const anAs = b => `base ${ANWORD[b]}`;
// nombor rawak dalam asas b dengan len digit (digit pertama bukan 0)
function anRand(r, b, len) { let s = String(r.i(1, b - 1)); for (let i = 1; i < len; i++) s += r.i(0, b - 1); return s; }
// nombor rawak dengan digit berbeza
function anRandD(r, b, len) {
  const ds = anShuf(r, Array.from({ length: b }, (_, i) => i)).slice(0, len);
  if (ds[0] === 0) { const k = ds.findIndex(x => x); [ds[0], ds[k]] = [ds[k], ds[0]]; }
  return ds.join('');
}
// pengembangan: [baris nilai tempat, baris nilai digit] → nilai
function anExp(s, b) {
  const n = s.length, a = [], v = [];
  for (let i = 0; i < n; i++) { const p = n - 1 - i, d = +s[i]; a.push(p === 0 ? `${d}(1)` : `${d}(${anPw(b, p)})`); v.push(d * b ** p); }
  return [`${anN(s, b)} = ${a.join(' + ')}`, `= ${v.join(' + ')} = ${anFrom(s, b)}`];
}
// pembahagian berulang
function anDiv(n, b) {
  const w = []; let m = n;
  while (m) { w.push(`${m} ÷ ${b} = ${Math.floor(m / b)} remainder ${m % b}`); m = Math.floor(m / b); }
  w.push(`Read the remainders from bottom to top: ${anN(anTo(n, b), b)}`);
  return w;
}
// lajur tambah: pulangkan hasil & senarai bawa (indeks dari kanan)
function anAdd(a, c, b) {
  const s = anTo(anFrom(a, b) + anFrom(c, b), b), carry = [], w = [];
  const A = a.padStart(s.length, '0'), C = c.padStart(s.length, '0');
  let k = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    const t = +A[i] + +C[i] + k, nm = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'][s.length - 1 - i];
    if (i === 0 && k && +A[i] === 0 && +C[i] === 0) { w.push(`${nm} column: carry 1 → write 1`); break; }
    if (t >= b) w.push(`${nm} column: ${+A[i]} + ${+C[i]}${k ? ' + 1' : ''} = ${t} = 1(${b}) + ${t - b} → write ${t - b}, carry 1`);
    else if (i >= s.length - Math.max(a.length, c.length)) w.push(`${nm} column: ${+A[i]} + ${+C[i]}${k ? ' + 1' : ''} = ${t} → write ${t}`);
    carry.push(t >= b ? 1 : 0); k = t >= b ? 1 : 0;
  }
  return { s, carry, w };
}
// lajur tolak: langkah pinjam
function anSub(a, c, b) {
  const s = anTo(anFrom(a, b) - anFrom(c, b), b), A = a.split('').map(Number), C = c.padStart(a.length, '0').split('').map(Number), w = [];
  let bw = 0;
  for (let i = a.length - 1; i >= 0; i--) {
    const nm = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'][a.length - 1 - i];
    if (i < a.length - c.length && !bw) { if (+a.slice(0, i + 1)) w.push(`The remaining digits (${a.slice(0, i + 1)}) are brought down directly.`); break; }
    const top = A[i] - bw, tt = `${A[i]}${bw ? ' − 1' : ''}`;
    if (top < C[i]) { w.push(`${nm} column: ${fmt(top)} &lt; ${C[i]}, borrow 1 (= ${b}) from the left column: ${tt} + ${b} − ${C[i]} = ${top + b - C[i]}`); bw = 1; }
    else { w.push(`${nm} column: ${tt} − ${C[i]} = ${top - C[i]}`); bw = 0; }
  }
  return { s, w };
}

/* =================== rajah (SVG, warna var(--…)) =================== */
const anR1 = v => Math.round(v * 10) / 10;
const anT = (x, y, t, c = 'tx', sz = 18, a = 'middle', w = 700) => `<text x="${anR1(x)}" y="${anR1(y)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
// nombor dengan subskrip asas dalam SVG
const anSV = (s, b, sz) => `<tspan>${s}</tspan><tspan dy="${anR1(sz * .32)}" font-size="${anR1(sz * .6)}">${b}</tspan>`;
const anSVr = (s, b, sz) => `${anSV(s, b, sz)}<tspan dy="${-anR1(sz * .32)}"></tspan>`;
const anBox = (x, y, w, h, c = 'bd', f = 'surf', rx = 10, sw = 2) => `<rect x="${anR1(x)}" y="${anR1(y)}" width="${anR1(w)}" height="${anR1(h)}" rx="${rx}" style="fill:var(--${f});stroke:var(--${c})" stroke-width="${sw}"/>`;
const anLn = (x1, y1, x2, y2, c = 'mu', w = 2) => `<line x1="${anR1(x1)}" y1="${anR1(y1)}" x2="${anR1(x2)}" y2="${anR1(y2)}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"/>`;
const anSvg = (w, h, inner, label) => `<svg viewBox="0 0 ${anR1(w)} ${anR1(h)}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${inner}</svg>`;
// jadual nilai tempat: s = rentetan digit (boleh ada huruf), hl = indeks diserlahkan, vals: tunjuk nilai tempat (true / '?' / false)
function anPV(s, b, o = {}) {
  const n = s.length, cw = 64, rows = o.vals === false ? 2 : 3, rh = 40, W = n * cw + 20, Hh = rows * rh + 20;
  let g = anBox(10, 10, n * cw, rows * rh, 'bd', 'surf', 12);
  for (let i = 0; i < n; i++) {
    const p = n - 1 - i, x = 10 + i * cw;
    if (o.hl === i) g += `<rect x="${x + 3}" y="13" width="${cw - 6}" height="${rows * rh - 6}" rx="8" style="fill:var(--am);fill-opacity:.16;stroke:var(--am)" stroke-width="2"/>`;
    if (i) g += anLn(x, 14, x, 10 + rows * rh - 4, 'bd', 1.5);
    g += anT(x + cw / 2, 10 + rh / 2, `${b}${ANSUP[p]}`, 'mu', 16);
    if (rows === 3) g += anT(x + cw / 2, 10 + rh * 1.5, o.vals === '?' ? '?' : String(b ** p), o.vals === '?' ? 'mu' : 'tr', 16);
    g += anT(x + cw / 2, 10 + rh * (rows - .5), s[i], /[a-z]/.test(s[i]) ? 'pk' : 'tx', 22, 'middle', 800);
  }
  for (let r = 1; r < rows; r++) g += anLn(12, 10 + r * rh, 8 + n * cw, 10 + r * rh, 'bd', 1.5);
  return anSvg(W, Hh, g, o.label || `Place value table of base ${b}`);
}
// kad nombor (untuk games): lines = [[teks SVG, warna]]
function anCard(lines, label) {
  const H0 = 28 + lines.length * 46;
  let g = anBox(6, 6, 348, H0 - 12, 'bd', 'surf', 16);
  lines.forEach(([t, c, sz], i) => { g += anT(180, 36 + i * 46, t, c || 'tx', sz || 26, 'middle', 800); });
  return anSvg(360, H0, g, label || 'Number card');
}
// pembahagian berulang
function anLadder(n, b) {
  const rows = []; let m = n;
  while (m) { rows.push([m, m % b]); m = Math.floor(m / b); }
  const rh = 34, Hh = 30 + (rows.length + 1) * rh, W = 260;
  let g = '';
  rows.forEach(([v], k) => {
    const y = 26 + k * rh;
    g += anT(24, y, String(b), 'pa', 18) + anLn(38, y - 14, 38, y + 14, 'mu') + anT(48, y, String(v), 'tx', 18, 'start') + anLn(38, y + 15, 120, y + 15, 'mu');
  });
  g += anT(48, 26 + rows.length * rh, '0', 'mu', 18, 'start');
  rows.forEach(([, r], k) => { g += anT(140, 26 + (k + 1) * rh, `remainder ${r}`, 'am', 16, 'start'); });
  g += `<path d="M222 ${26 + rows.length * rh + 6} V${26 + rh - 8}" style="stroke:var(--gr)" stroke-width="3" fill="none"/><path d="M214 ${26 + rh} L222 ${26 + rh - 10} L230 ${26 + rh}" style="stroke:var(--gr)" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return anSvg(W, Hh, g, `Repeated division of ${n} by ${b}`);
}
// lajur tambah / tolak
function anCol(a, c, res, b, op, carry) {
  const n = Math.max(a.length, c.length, res ? res.length : 0) + (res ? 0 : 1), cw = 34, x1 = 52, rh = 40;
  const W = x1 + n * cw + 40, Hh = 4 * rh + 34;
  let g = '';
  const row = (s, y, col) => { s = s.padStart(n, ' '); for (let i = 0; i < n; i++) if (s[i] !== ' ') g += anT(x1 + i * cw + cw / 2, y, s[i], col, 24, 'middle', 800); };
  row(a, rh + 12, 'tx'); row(c, 2 * rh + 12, 'tx');
  g += anT(26, 2 * rh + 12, op, 'pa', 24, 'middle', 800);
  g += anT(x1 + n * cw + 4, rh + 20, String(b), 'mu', 13, 'start') + anT(x1 + n * cw + 4, 2 * rh + 20, String(b), 'mu', 13, 'start');
  g += anLn(14, 2 * rh + 34, x1 + n * cw + 22, 2 * rh + 34, 'mu', 2.5) + anLn(14, 3 * rh + 40, x1 + n * cw + 22, 3 * rh + 40, 'mu', 2.5);
  if (res) { row(res, 3 * rh + 16, 'gr'); g += anT(x1 + n * cw + 4, 3 * rh + 24, String(b), 'gr', 13, 'start'); }
  else for (let i = n - Math.max(a.length, c.length) - 1; i < n; i++) g += anBox(x1 + i * cw + 4, 2 * rh + 42, cw - 8, rh - 12, 'dim', 'surf', 6, 1.5);
  if (carry) carry.forEach((k, j) => { if (k) { const i = n - 2 - j; g += `<circle cx="${x1 + i * cw + cw / 2}" cy="14" r="10" style="fill:var(--am);fill-opacity:.22;stroke:var(--am)" stroke-width="1.5"/>` + anT(x1 + i * cw + cw / 2, 14, '1', 'am', 13); } });
  return anSvg(W, Hh, g, op === '+' ? 'Addition in vertical form' : 'Subtraction in vertical form');
}
// konsep pengumpulan: g kumpulan b dan s biji
function anGroup(g, s, b) {
  const cols = Math.ceil(b / 2), dw = 20, bw = cols * dw + 14, bh = 2 * dw + 14, per = Math.floor(330 / (bw + 10));
  let out = '', x = 14, y = 14, k = 0;
  for (let i = 0; i < g; i++) {
    if (k === per) { k = 0; x = 14; y += bh + 12; }
    out += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" style="fill:var(--tr);fill-opacity:.12;stroke:var(--tr)" stroke-width="2"/>`;
    for (let j = 0; j < b; j++) out += `<circle cx="${x + 7 + dw / 2 + (j % cols) * dw}" cy="${y + 7 + dw / 2 + Math.floor(j / cols) * dw}" r="7.5" style="fill:var(--pa)"/>`;
    x += bw + 10; k++;
  }
  y += bh + 18; x = 20;
  for (let j = 0; j < s; j++) out += `<circle cx="${x + j * 22 + 8}" cy="${y + 10}" r="7.5" style="fill:var(--pa)"/>`;
  if (!s) out += anT(20, y + 10, 'no marbles left over', 'mu', 13, 'start', 600);
  return anSvg(360, y + 32, out, `${g} groups of ${b} marbles and ${s} marbles`);
}
// abakus: tiang dengan manik
function anAbacus(s, b) {
  const n = s.length, cw = 62, W = n * cw + 30, Hh = 40 + (b - 1) * 17 + 50;
  let g = anLn(10, Hh - 34, W - 10, Hh - 34, 'mu', 4);
  for (let i = 0; i < n; i++) {
    const x = 15 + i * cw + cw / 2, p = n - 1 - i;
    g += anLn(x, 16, x, Hh - 34, 'mu', 3);
    for (let j = 0; j < +s[i]; j++) g += `<ellipse cx="${x}" cy="${Hh - 44 - j * 17}" rx="17" ry="7.5" style="fill:var(--${['tr', 'pa', 'gr', 'pu', 'pk'][i % 5]})"/>`;
    g += anT(x, Hh - 16, `${b}${ANSUP[p]}`, 'mu', 14);
  }
  return anSvg(W, Hh, g, `Base ${b} abacus`);
}
// papan lampu perduaan
function anLamps(bits, lab = true) {
  const n = bits.length, W = n * 52 + 16;
  let g = '';
  for (let i = 0; i < n; i++) {
    const x = 34 + i * 52, on = bits[i] === '1';
    g += `<circle cx="${x}" cy="34" r="18" style="fill:var(--${on ? 'am' : 'dim'});stroke:var(--${on ? 'am' : 'mu2'})" stroke-width="2.5"/>`;
    if (on) g += `<circle cx="${x}" cy="34" r="24" fill="none" style="stroke:var(--am)" stroke-width="1.5" stroke-dasharray="3 4"/>`;
    if (lab) g += anT(x, 74, on ? 'on' : 'off', on ? 'am' : 'mu', 11, 'middle', 600);
  }
  return anSvg(W, lab ? 90 : 66, g, 'Light board: a light that is on represents 1, a light that is off represents 0');
}

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 2.1.1 ---------- */
  tempat: [
    ({ U, b }) => ({ q: `State the place value of the underlined digit in ${U}.` }),
    ({ U, b }) => ({ q: `What is the place value of the underlined digit in the number ${U}? Give the answer in index form and as a number.` }),
    ({ U, d }) => ({ q: `In the number ${U}, the digit ${d} is underlined. State its place value.` }),
    ({ U, b, claim, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the place value of the underlined digit in ${U} is ${claim}. Is ${N} correct?` }, salah(N, ans, `${N} counted the place values starting with ${b}<sup>1</sup> at the rightmost digit. The rightmost digit has a place value of ${b}<sup>0</sup> = 1.`)); }
  ],
  digit: [
    ({ U }) => ({ q: `Find the digit value of the underlined digit in ${U}.` }),
    ({ U, d }) => ({ q: `Calculate the digit value of the underlined digit ${d} in the number ${U}. Give the answer in base ten.` }),
    ({ U }) => ({ q: `What is the digit value of the underlined digit in ${U}?` }),
    ({ U, d, ans }) => { const N = vnama(); return Object.assign({ q: `${N} states that the digit value of the underlined digit in ${U} is ${d}. Is ${N} correct?` }, salah(N, ans, `${N} only wrote the digit. Digit value = digit × place value.`)); },
    ({ U, d }) => ({ q: `The digit ${d} is underlined in ${U}. State its digit value.` })
  ],
  sah: [
    ({ b, list }) => ({ q: `Which of the following numbers is <b>not</b> a number in ${anAs(b)}?<br>${list}` }),
    ({ big }) => ({ q: `State the smallest possible base of the number ${big}.`, ans: `Base ${(Math.max(...big.split('').map(Number)) + 1)}`, work: [`The largest digit in ${big} is ${Math.max(...big.split('').map(Number))}.`, `The base must be greater than the largest digit, so the smallest base is ${Math.max(...big.split('').map(Number)) + 1}.`] }),
    ({ b2 }) => ({ q: `Write (a) the largest digit and (b) the largest three-digit number in ${anAs(b2)}.`, ans: `(a) ${b2 - 1} (b) ${anN(String(b2 - 1).repeat(3), b2)}`, work: [`Base ${b2} uses the digits 0 to ${b2 - 1}.`, `The largest three-digit number uses the digit ${b2 - 1} in every place.`] }),
    ({ b3, s3, ok3 }) => ({ q: `Is ${anN(s3, b3)} a valid number in ${anAs(b3)}? Give a reason.`, ans: ok3 ? 'Yes, valid' : 'Not valid', work: [ok3 ? `All the digits in ${s3} are less than ${b3}.` : `${s3} contains the digit ${Math.max(...s3.split('').map(Number))} which is not less than ${b3}.`] })
  ],
  kumpul: [
    ({ b }) => ({ q: `The diagram below shows some marbles grouped in groups of ${ANWORD[b]}. Write the number of marbles as a number in ${anAs(b)}.` }),
    ({ b }) => ({ q: `Each blue box contains ${b} marbles. State the total number of marbles in the diagram as a number in ${anAs(b)}.` }),
    ({ b, n }) => ({ q: `A total of ${n} marbles are grouped in groups of ${ANWORD[b]} as in the diagram. Write ${n} as a number in ${anAs(b)}.` })
  ],
  nilai: [
    ({ s, b }) => ({ q: `State the number value of ${anN(s, b)} in base ten.` }),
    ({ s, b }) => ({ q: `Find the digit value of each digit in ${anN(s, b)}, hence state the number value.` }),
    ({ s, b }) => ({ q: `Write ${anN(s, b)} in expanded place value form and calculate its value in base ten.` }),
    ({ s, b }) => ({ q: `Using a place value table, calculate the number value of ${anN(s, b)}.` })
  ],
  beza: [
    ({ s, b, d1, d2 }) => ({ q: `Calculate the difference between the digit value of ${d1} and the digit value of ${d2} in ${anN(s, b)}.` }),
    ({ s, b, d1, d2 }) => ({ q: `In the number ${anN(s, b)}, by how much is the digit value of ${d1} greater or smaller than the digit value of ${d2}? State the difference.` }),
    ({ s, b, d1, d2, v1, v2 }) => ({ q: `Find the sum of the digit value of ${d1} and the digit value of ${d2} in ${anN(s, b)}.`, ans: `${v1 + v2}`, work: [`Digit value of ${d1} = ${v1}`, `Digit value of ${d2} = ${v2}`, `${v1} + ${v2} = ${v1 + v2}`] })
  ],
  hilang: [
    ({ T, b, v }) => ({ q: `In the number ${T}, the digit value of the digit <i>k</i> is ${v}. Find the value of <i>k</i>.` }),
    ({ T, b, v }) => ({ q: `The number ${T} has an unknown digit <i>k</i>. Given the digit value of <i>k</i> is ${v}, find <i>k</i>.` }),
    ({ T, b, v }) => ({ q: `Given the digit value of <i>k</i> in ${T} is ${v}. Determine the digit <i>k</i>.` })
  ],
  k211: [
    ({ A }) => ({ q: `The diagram below shows the number ${anN(A.s, A.b)} in a place value table.<br>(a) State the place value of each digit.<br>(b) Find the digit value of the digit ${A.d}.<br>(c) Calculate the number value in base ten.`, ans: `(a) ${A.pv} (b) ${A.dv} (c) ${A.val}`, work: A.work, fig: A.fig, figAns: A.figAns }),
    ({ Bq }) => ({ q: `The diagram below shows an abacus in ${anAs(Bq.b)}.<br>(a) Write the number represented by the abacus.<br>(b) State the digit value of the beads on the ${Bq.b}${ANSUP[Bq.p]} rod.<br>(c) ${Bq.add} more beads are put on the ${Bq.b}⁰ rod. Write the new number represented by the abacus in ${anAs(Bq.b)}.`, ans: `(a) ${anN(Bq.s, Bq.b)} (b) ${Bq.dv} (c) ${Bq.addTxt}`, work: Bq.work, fig: Bq.fig }),
    ({ Cq }) => ({ q: `Given P = ${anN(Cq.s1, Cq.b1)} and Q = ${anN(Cq.s2, Cq.b2)}.<br>(a) Find the digit value of ${Cq.d} in P.<br>(b) Find the digit value of ${Cq.d} in Q.<br>(c) Which number has a greater value, and what is the difference?`, ans: `(a) ${Cq.v1} (b) ${Cq.v2} (c) ${Cq.big}, difference ${Cq.diff}`, work: Cq.work })
  ],
  /* ---------- 2.1.2 ---------- */
  ke10: [
    ({ s, b }) => ({ q: `Convert ${anN(s, b)} to a base ten number.` }),
    ({ s, b }) => ({ q: `Express ${anN(s, b)} as a number in base ten.` }),
    ({ s, b }) => ({ q: `State ${anN(s, b)} in base ten.` }),
    ({ s, b }) => ({ q: `Convert the ${anAs(b)} number ${anN(s, b)} to base ten using place values.` }),
    ({ s, b, ans }) => { const N = vnama(), ds = s.split('').reduce((t, c) => t + +c, 0); return Object.assign({ q: `${N} says ${anN(s, b)} = ${ds} because ${s.split('').join(' + ')} = ${ds}. Is ${N} correct?` }, salah(N, ans, `${N} only added the digits. Each digit must be multiplied by its place value.`)); }
  ],
  dari10: [
    ({ n, b }) => ({ q: `Convert ${n} to a number in ${anAs(b)}.` }),
    ({ n, b }) => ({ q: `Express ${n}<sub>10</sub> as a number in ${anAs(b)}.` }),
    ({ n, b }) => ({ q: `Using the repeated division method, convert ${n} to a ${anAs(b)} number.` }),
    ({ n, b }) => ({ q: `State ${n} as a number in base ${b}.` }),
    ({ n, b, ans, s }) => { const N = vnama(), rv = s.split('').reverse().join(''); if (rv === s) return { q: `Convert ${n} to a number in ${anAs(b)}. Check your answer by converting it back to base ten.` }; return Object.assign({ q: `${N} converted ${n} to ${anAs(b)} and obtained ${anN(rv, b)}. Is ${N} correct?` }, salah(N, ans, `${N} read the remainders from top to bottom. The remainders must be read from bottom to top.`)); }
  ],
  dua8: [
    ({ s2, w2 }) => ({ q: `Convert ${anN(s2, 2)} to base eight using a suitable method.`, ans: anN(anTo(anFrom(s2, 2), 8), 8), work: w2 }),
    ({ s2, w2 }) => ({ q: `By grouping three digits, convert ${anN(s2, 2)} to base eight.`, ans: anN(anTo(anFrom(s2, 2), 8), 8), work: w2 }),
    ({ s8, w8 }) => ({ q: `State ${anN(s8, 8)} as a base two number.`, ans: anN(anTo(anFrom(s8, 8), 2), 2), work: w8 }),
    ({ s8, w8 }) => ({ q: `Write each digit of ${anN(s8, 8)} as three base two digits. Hence, state the number in base two.`, ans: anN(anTo(anFrom(s8, 8), 2), 2), work: w8 })
  ],
  antara: [
    ({ s, b, c }) => ({ q: `Convert ${anN(s, b)} to ${anAs(c)}.` }),
    ({ s, b, c }) => ({ q: `Express ${anN(s, b)} as a number in base ${c}.` }),
    ({ s, b, c }) => ({ q: `Convert ${anN(s, b)} to base ten, then to ${anAs(c)}.` }),
    ({ s, b, c, ans }) => { const N = vnama(); if (s.split('').some(x => +x >= c)) return { q: `Convert ${anN(s, b)} to ${anAs(c)}. Check the answer by converting both numbers to base ten.` }; return Object.assign({ q: `${N} says ${anN(s, b)} = ${anN(s, c)} because the digits are the same. Is ${N} correct?` }, salah(N, ans, `The digits change when the base changes. Convert ${anN(s, b)} to base ten first.`)); }
  ],
  semak: [
    ({ L, R }) => ({ q: `Determine whether ${L} = ${R}.` }),
    ({ L, R }) => ({ q: `True or false: ${L} = ${R}? Show the working.` }),
    ({ L, R }) => ({ q: `Do ${L} and ${R} represent the same value? Prove it.` })
  ],
  k212: [
    ({ A }) => ({ q: `(a) Convert ${anN(A.s, A.b)} to a number in base ten.<br>(b) Hence, convert the answer in (a) to a number in ${anAs(A.c)}.<br>(c) Convert the answer in (a) to a number in base two.`, ans: `(a) ${A.n} (b) ${anN(A.sc, A.c)} (c) ${anN(A.s2, 2)}`, work: A.work, figAns: A.figAns }),
    ({ Bq }) => ({ q: `(a) Convert ${Bq.n} to a number in base two.<br>(b) By grouping three digits, convert the answer in (a) to base eight.<br>(c) Check the answer in (b) by repeated division of ${Bq.n} by 8.`, ans: `(a) ${anN(Bq.s2, 2)} (b) ${anN(Bq.s8, 8)} (c) The same`, work: Bq.work, figAns: Bq.figAns }),
    ({ Cq }) => ({ q: `Given P = ${anN(Cq.s1, Cq.b1)} and Q = ${anN(Cq.s2, Cq.b2)}.<br>(a) Convert P and Q to base ten.<br>(b) State the larger number.<br>(c) Express P + Q as a number in ${anAs(Cq.c)}.`, ans: `(a) P = ${Cq.n1}, Q = ${Cq.n2} (b) ${Cq.n1 > Cq.n2 ? 'P' : 'Q'} (c) ${anN(Cq.sum, Cq.c)}`, work: Cq.work })
  ],
  /* ---------- 2.1.3 ---------- */
  tambah: [
    ({ a, c, b }) => ({ q: `Calculate ${anN(a, b)} + ${anN(c, b)}. Give the answer in ${anAs(b)}.` }),
    ({ a, c, b }) => ({ q: `Solve ${anN(a, b)} + ${anN(c, b)}.` }),
    ({ a, c, b }) => ({ q: `Using the vertical form, find the sum of ${anN(a, b)} and ${anN(c, b)}.` }),
    ({ a, c, b }) => ({ q: `Complete the addition in ${anAs(b)} below.` }),
    ({ a, c, b, ans, wrong }) => { const N = vnama(); if (!wrong) return { q: `Add ${anN(a, b)} and ${anN(c, b)}. State the answer in ${anAs(b)}.` }; return Object.assign({ q: `${N} calculated ${anN(a, b)} + ${anN(c, b)} = ${anN(wrong, b)}. Is ${N} correct?` }, salah(N, ans, `${N} did not carry 1 when the sum of a column is ≥ ${b}.`)); }
  ],
  tolak: [
    ({ a, c, b }) => ({ q: `Calculate ${anN(a, b)} − ${anN(c, b)}. Give the answer in ${anAs(b)}.` }),
    ({ a, c, b }) => ({ q: `Solve ${anN(a, b)} − ${anN(c, b)}.` }),
    ({ a, c, b }) => ({ q: `Find the difference between ${anN(a, b)} and ${anN(c, b)} in ${anAs(b)}.` }),
    ({ a, c, b }) => ({ q: `Complete the subtraction in ${anAs(b)} below.` }),
    ({ a, c, b }) => ({ q: `Subtract ${anN(c, b)} from ${anN(a, b)}. Check your answer by addition.` })
  ],
  dua: [
    ({ a, c, op }) => ({ q: `Calculate ${anN(a, 2)} ${op} ${anN(c, 2)}.` }),
    ({ a, c, op }) => ({ q: `Solve the following base two operation: ${anN(a, 2)} ${op} ${anN(c, 2)}.` }),
    ({ a, c, op }) => ({ q: `${op === '+' ? 'Find the sum of' : 'Find the difference between'} ${anN(a, 2)} and ${anN(c, 2)}. Give the answer in base two.` }),
    ({ a, c, op }) => ({ q: `Complete the ${op === '+' ? 'addition' : 'subtraction'} in base two below.` })
  ],
  tigaOp: [
    ({ E, b }) => ({ q: `Calculate ${E}. Give the answer in ${anAs(b)}.` }),
    ({ E }) => ({ q: `Solve ${E}.` }),
    ({ E, b }) => ({ q: `Evaluate ${E} and state the answer in base ${b}.` })
  ],
  campur: [
    ({ x, y, op, c }) => ({ q: `Calculate ${x} ${op} ${y}. Give the answer in ${anAs(c)}.` }),
    ({ x, y, op, c }) => ({ q: `Express ${x} ${op} ${y} as a number in base ${c}.` }),
    ({ x, y, op, c }) => ({ q: `The numbers ${x} and ${y} have different bases. Find the ${op === '+' ? 'sum' : 'difference'} of both in ${anAs(c)}.` }),
    ({ x, y, op, c, ans }) => { const N = vnama(); return Object.assign({ q: `${N} wrote ${x} ${op} ${y} by directly ${op === '+' ? 'adding' : 'subtracting'} the digits. Is this method correct? Find the actual answer in ${anAs(c)}.` }, salah(N, ans, 'Numbers in different bases cannot be added or subtracted directly. Convert both to base ten first.')); }
  ],
  cariX: [
    ({ L, b }) => ({ q: `Given ${L}. Find the value of <i>x</i> in ${anAs(b)}.` }),
    ({ L, b }) => ({ q: `Find <i>x</i> if ${L}. State <i>x</i> as a ${anAs(b)} number.` }),
    ({ L }) => ({ q: `Determine the number <i>x</i> that satisfies ${L}.` })
  ],
  k213: [
    ({ A }) => ({ q: `A shop keeps its stock records in base eight. The initial stock is ${anN(A.s0, 8)} pens. The shop sells ${anN(A.j, 8)} pens and then receives ${anN(A.t, 8)} pens.<br>(a) Calculate the remaining stock in base eight.<br>(b) State the remaining stock in base ten.`, ans: `(a) ${anN(A.res, 8)} (b) ${A.dec}`, work: A.work }),
    ({ Bq }) => ({ q: `Given P = ${anN(Bq.p, 2)} and Q = ${anN(Bq.q, 2)}.<br>(a) Calculate P + Q.<br>(b) Calculate P − Q.<br>(c) Check the answers in (a) and (b) by converting to base ten.`, ans: `(a) ${anN(Bq.sum, 2)} (b) ${anN(Bq.dif, 2)} (c) ${Bq.chk}`, work: Bq.work }),
    ({ Cq }) => ({ q: `The sum of two numbers in ${anAs(Cq.b)} is ${anN(Cq.sum, Cq.b)}. One of the numbers is ${anN(Cq.a, Cq.b)}.<br>(a) Find the other number in ${anAs(Cq.b)}.<br>(b) State both numbers in base ten.`, ans: `(a) ${anN(Cq.c, Cq.b)} (b) ${Cq.na} and ${Cq.nc}`, work: Cq.work })
  ],
  /* ---------- 2.1.4 ---------- */
  susun: [
    ({ list }) => ({ q: `Arrange the following numbers in ascending order: ${list}.` }),
    ({ list, desc }) => ({ q: `Arrange the following numbers in descending order: ${list}.`, ans: desc }),
    ({ list, big }) => ({ q: `Among ${list}, which number is the largest?`, ans: big }),
    ({ list, small }) => ({ q: `Identify the smallest number among ${list}.`, ans: small })
  ],
  cariP: [
    ({ T, v }) => ({ q: `Given ${T} = ${v}. Find the value of <i>p</i>.` }),
    ({ T, v }) => ({ q: `The number ${T} is equal to ${v} in base ten. Determine the digit <i>p</i>.` }),
    ({ T, v }) => ({ q: `If ${T} = ${v}<sub>10</sub>, what is the value of <i>p</i>?` }),
    ({ T, v, ans, wrongP, wv }) => { const N = vnama(); if (wrongP == null) return { q: `Find the digit <i>p</i> such that ${T} = ${v}.` }; return Object.assign({ q: `${N} found <i>p</i> = ${wrongP} for ${T} = ${v}. Is ${N} correct?` }, salah(N, ans, `If <i>p</i> = ${wrongP}, the value of the number is ${wv}, not ${v}.`)); }
  ],
  lampu: [
    ({ bits }) => ({ q: `A board uses ${bits.length} lights to display numbers in base two. A light that is on represents 1 and a light that is off represents 0. What number (in base ten) is displayed in the diagram below?`, fig: anLamps(bits) }),
    ({ bits }) => ({ q: `The diagram below shows ${bits.length} lights. Light on = 1, light off = 0. Write the number displayed in base two and in base ten.`, ans: `${anN(bits.replace(/^0+/, ''), 2)} = ${anFrom(bits, 2)}`, fig: anLamps(bits) }),
    ({ m }) => ({ q: `The number ${m} is to be displayed with lights (on = 1, off = 0). What is the least number of lights needed? Which lights are on?`, ans: `${anTo(m, 2).length} lights; pattern ${anN(anTo(m, 2), 2)}`, work: anDiv(m, 2).slice(-1).concat([`${anTo(m, 2)} has ${anTo(m, 2).length} digits, so ${anTo(m, 2).length} lights are needed.`]), fig: '', figAns: anLamps(anTo(m, 2)) })
  ],
  cariN: [
    ({ T, v }) => ({ q: `Given ${T} = ${v}. Find the value of <i>n</i>.` }),
    ({ T, v }) => ({ q: `The number ${T} is equal to ${v} in base ten. Determine the base <i>n</i>.` }),
    ({ T, v }) => ({ q: `If ${T} = ${v}<sub>10</sub>, what is the base <i>n</i>?` })
  ],
  konteks: [
    ({ A }) => ({ q: `Marbles are packed in bags of ${A.b}. Each box holds ${A.b} bags and each crate holds ${A.b} boxes. Aiman has ${A.d[0]} crates, ${A.d[1]} boxes, ${A.d[2]} bags and ${A.d[3]} marbles. How many marbles does Aiman have altogether?`, ans: `${A.n} marbles`, work: [`Total = ${anN(A.d.join(''), A.b)}`].concat(anExp(A.d.join(''), A.b)) }),
    ({ Bq }) => ({ q: `A total of ${Bq.n} eggs are packed. Each tray holds ${Bq.b} eggs and each box holds ${Bq.b} trays. The eggs are packed in as many boxes as possible, then in trays, and the remainder is set aside. How many boxes, trays and remaining eggs are there?`, ans: `${Bq.d[0]} boxes, ${Bq.d[1]} trays, ${Bq.d[2]} eggs`, work: anDiv(Bq.n, Bq.b).concat([`The digits ${Bq.d.join(', ')} are the numbers of boxes, trays and eggs.`]) }),
    ({ Cq }) => ({ q: `A grandfather's age is written as ${anN(Cq.s1, Cq.b1)} years and his grandchild's age is written as ${anN(Cq.s2, Cq.b2)} years. What is the difference in their ages in base ten?`, ans: `${Cq.n1 - Cq.n2} years`, work: anExp(Cq.s1, Cq.b1).concat(anExp(Cq.s2, Cq.b2), [`Difference = ${Cq.n1} − ${Cq.n2} = ${Cq.n1 - Cq.n2}`]) })
  ],
  ekstrem: [
    ({ b }) => ({ q: `State the largest three-digit number in ${anAs(b)} as a number in base ten.`, ans: `${b ** 3 - 1}`, work: [`Largest number: ${anN(String(b - 1).repeat(3), b)}`, `= ${b - 1}(${b * b}) + ${b - 1}(${b}) + ${b - 1} = ${b ** 3 - 1}`] }),
    ({ b }) => ({ q: `What is the smallest four-digit number in ${anAs(b)}? State its value in base ten.`, ans: `${anN(1000, b)} = ${b ** 3}`, work: [`Smallest four-digit number: ${anN(1000, b)}`, `= 1 × ${b}<sup>3</sup> = ${b ** 3}`] }),
    ({ b }) => ({ q: `How many two-digit numbers are there in ${anAs(b)}?`, ans: `${b * (b - 1)}`, work: [`First digit: 1 to ${b - 1} (${b - 1} choices); second digit: 0 to ${b - 1} (${b} choices)`, `${b - 1} × ${b} = ${b * (b - 1)}`, `Check: ${anN(10, b)} = ${b} to ${anN(String(b - 1).repeat(2), b)} = ${b * b - 1}; ${b * b - 1} − ${b} + 1 = ${b * (b - 1)}`] })
  ],
  k214: [
    ({ A }) => ({ q: `Given ${anN(A.a, '<i>n</i>')} + ${anN(A.c, '<i>n</i>')} = ${anN(A.s, '<i>n</i>')}.<br>(a) Find the value of <i>n</i>.<br>(b) State ${anN(A.s, '<i>n</i>')} in base ten.<br>(c) Convert the answer in (b) to base two.`, ans: `(a) <i>n</i> = ${A.n} (b) ${A.v} (c) ${anN(anTo(A.v, 2), 2)}`, work: A.work }),
    ({ Bq }) => ({ q: `A factory packs ${Bq.n} pens. Each small box holds 8 pens, each large box holds 8 small boxes and each crate holds 8 large boxes.<br>(a) Write ${Bq.n} in base eight and state the numbers of crates, large boxes, small boxes and remaining pens.<br>(b) The factory receives ${anN(Bq.m, 8)} more pens. Calculate the total number of pens in base eight.<br>(c) State the total in base ten.`, ans: `(a) ${anN(Bq.s, 8)}: ${Bq.d} (b) ${anN(Bq.t, 8)} (c) ${Bq.tv}`, work: Bq.work }),
    ({ Cq }) => ({ q: 'Two light boards display the numbers P and Q in base two (on = 1, off = 0), as in the diagram.<br>(a) State P and Q in base ten.<br>(b) Calculate P + Q in base two.<br>(c) Convert the answer in (b) to base eight.', ans: `(a) P = ${Cq.np}, Q = ${Cq.nq} (b) ${anN(Cq.sum, 2)} (c) ${anN(Cq.s8, 8)}`, work: Cq.work, fig: Cq.fig })
  ]
};

/* =================== pembina soalan (r = anRG atau anRW) =================== */
const AN = {};

// ---------- 2.1.1 ----------
AN.tempat = r => {
  const b = r.i(2, 9), s = anRand(r, b, b === 2 ? r.i(4, 6) : r.i(3, 5)), k = r.i(0, s.length - 2), p = s.length - 1 - k;
  const ans = `${b}<sup>${p}</sup> = ${b ** p}`, claim = `${b}<sup>${p + 1}</sup> = ${b ** (p + 1)}`;
  return anVQ('tempat', { U: anNu(s, b, k), b, d: s[k], claim, ans, work: [`Place values from the right: ${Array.from({ length: s.length }, (_, i) => `${b}<sup>${i}</sup>`).join(', ')}`, `The underlined digit is in position ${p + 1} from the right → ${b}<sup>${p}</sup> = ${b ** p}`] }, { figAns: anPV(s, b, { hl: k }) });
};
AN.digit = r => {
  const b = r.i(3, 9), s = anRand(r, b, r.i(3, 4));
  let k = r.i(0, s.length - 2); if (s[k] === '0' || s[k] === '1') k = 0;
  const p = s.length - 1 - k, d = +s[k], v = d * b ** p;
  return anVQ('digit', { U: anNu(s, b, k), d, ans: `${v}`, work: [`Place value of the digit ${d} = ${b}<sup>${p}</sup> = ${b ** p}`, `Digit value = ${d} × ${b ** p} = ${v}`] }, { figAns: anPV(s, b, { hl: k }) });
};
AN.sah = r => {
  const b = r.i(3, 8), good = [], seen = new Set();
  while (good.length < 3) { const s = anRand(r, b, r.i(3, 4)); if (!seen.has(s)) { seen.add(s); good.push(s); } }
  let bad = anRand(r, b, r.i(3, 4)).split(''); bad[r.i(0, bad.length - 1)] = String(r.i(b, 9)); if (bad[0] === '0') bad[0] = '1'; bad = bad.join('');
  const all = anShuf(r, good.concat([bad])), L = 'ABCD', bi = all.indexOf(bad);
  const list = all.map((s, i) => `(${L[i]}) ${anN(s, b)}`).join(' &nbsp; ');
  const maxd = Math.max(...bad.split('').map(Number));
  let big = anRand(r, 9, 4); if (r.f() < .5) big = big.replace(/[89]/g, () => String(r.i(2, 6)));
  const b3 = r.i(3, 8), ok3 = r.f() < .5;
  let s3 = anRand(r, b3, 3); if (!ok3) { const a = s3.split(''); a[r.i(1, 2)] = String(r.i(b3, 9)); s3 = a.join(''); }
  return anVQ('sah', { b, list, big, b2: r.i(3, 9), b3, s3, ok3, ans: `(${L[bi]}) ${anN(bad, b)}`, work: [`Base ${b} uses only the digits 0 to ${b - 1}.`, `${bad} contains the digit ${maxd} ≥ ${b}, so ${anN(bad, b)} does not exist.`] });
};
AN.kumpul = r => {
  const b = r.i(3, 6), g = r.i(1, b - 1), s = r.i(g === 1 ? 1 : 0, b - 1), n = g * b + s;
  return anVQ('kumpul', { b, n, ans: anN(`${g}${s}`, b), work: [`Number of groups of ${ANWORD[b]} = ${g}, remainder = ${s}`, `${n} = ${g}(${b}) + ${s} = ${anN(`${g}${s}`, b)}`] }, { fig: anGroup(g, s, b) });
};
AN.nilai = r => {
  const b = r.i(2, 9), s = anRand(r, b, b === 2 ? r.i(5, 6) : r.i(3, 4));
  return anVQ('nilai', { s, b, ans: `${anFrom(s, b)}`, work: anExp(s, b) }, { figAns: anPV(s, b) });
};
AN.beza = r => {
  let b, s, i1, i2;
  do { b = r.i(4, 9); s = anRandD(r, b, 4); i1 = r.i(0, 1); i2 = r.i(2, 3); } while (s[i1] === '0' || s[i2] === '0');
  const d1 = +s[i1], d2 = +s[i2], v1 = d1 * b ** (3 - i1), v2 = d2 * b ** (3 - i2);
  return anVQ('beza', { s, b, d1, d2, v1, v2, ans: `${Math.abs(v1 - v2)}`, work: [`Digit value of ${d1} = ${d1} × ${b}<sup>${3 - i1}</sup> = ${v1}`, `Digit value of ${d2} = ${d2} × ${b}<sup>${3 - i2}</sup> = ${v2}`, `Difference = ${v1} − ${v2} = ${v1 - v2}`] }, { figAns: anPV(s, b) });
};
AN.hilang = r => {
  const b = r.i(4, 9), s = anRand(r, b, 4), k = r.i(0, 2), p = 3 - k, d = r.i(k === 0 ? 1 : 2, b - 1), v = d * b ** p;
  const T = anN(s.slice(0, k) + '<i>k</i>' + s.slice(k + 1), b);
  return anVQ('hilang', { T, b, v, ans: `<i>k</i> = ${d}`, work: [`Place value of <i>k</i> = ${b}<sup>${p}</sup> = ${b ** p}`, `<i>k</i> × ${b ** p} = ${v}`, `<i>k</i> = ${v} ÷ ${b ** p} = ${d}`] }, { fig: anPV(s.slice(0, k) + 'k' + s.slice(k + 1), b, { hl: k }) });
};
AN.k211 = r => {
  const b = r.i(4, 9), s = anRandD(r, b, 4), k = s[1] !== '0' ? 1 : 0, d = +s[k];
  const A = { s, b, d, pv: Array.from({ length: 4 }, (_, i) => `${s[i]}: ${b ** (3 - i)}`).join(', '), dv: d * b ** (3 - k), val: anFrom(s, b),
    work: [`Place values: ${b}<sup>3</sup> = ${b ** 3}, ${b}<sup>2</sup> = ${b * b}, ${b}<sup>1</sup> = ${b}, ${b}<sup>0</sup> = 1`, `(b) ${d} × ${b ** (3 - k)} = ${d * b ** (3 - k)}`].concat(anExp(s, b).map(x => '(c) ' + x)),
    fig: anPV(s, b, { vals: '?' }), figAns: anPV(s, b, { hl: k }) };
  const b2 = r.i(4, 7); let s2; do s2 = anRand(r, b2, 3); while (+s2[2] === b2 - 1 || s2[1] === '0');
  const add = r.i(b2 - +s2[2], b2 - 1), nv = anFrom(s2, b2) + add, ns = anTo(nv, b2);
  const Bq = { s: s2, b: b2, p: 1, dv: +s2[1] * b2, add, addTxt: anN(ns, b2),
    work: [`(a) Number of beads on each rod: ${s2.split('').join(', ')} → ${anN(s2, b2)}`, `(b) ${s2[1]} × ${b2} = ${+s2[1] * b2}`, `(c) The ${b2}⁰ rod has ${s2[2]} beads; ${s2[2]} + ${add} = ${+s2[2] + add} ≥ ${b2}, so ${b2} beads are grouped into 1 bead on the ${b2}¹ rod (carry 1).`, `${anFrom(s2, b2)} + ${add} = ${nv} = ${anN(ns, b2)}`],
    fig: anAbacus(s2, b2) };
  let b1, c2, dd, s1, t2;
  do { b1 = r.i(4, 9); c2 = r.i(4, 9); dd = r.i(1, Math.min(b1, c2) - 1); s1 = anRand(r, b1, 3); t2 = anRand(r, c2, 3); } while (b1 === c2 || s1.split('').filter(x => +x === dd).length !== 1 || t2.split('').filter(x => +x === dd).length !== 1 || anFrom(s1, b1) === anFrom(t2, c2));
  const v1 = dd * b1 ** (2 - s1.indexOf(String(dd))), v2 = dd * c2 ** (2 - t2.indexOf(String(dd))), n1 = anFrom(s1, b1), n2 = anFrom(t2, c2);
  const Cq = { s1, b1, s2: t2, b2: c2, d: dd, v1, v2, big: n1 > n2 ? 'P' : 'Q', diff: Math.abs(n1 - n2),
    work: [`(a) ${dd} × ${b1}<sup>${2 - s1.indexOf(String(dd))}</sup> = ${v1}`, `(b) ${dd} × ${c2}<sup>${2 - t2.indexOf(String(dd))}</sup> = ${v2}`, `(c) P = ${n1}, Q = ${n2}`, `Difference = ${Math.max(n1, n2)} − ${Math.min(n1, n2)} = ${Math.abs(n1 - n2)}`] };
  return anVQ('k211', { A, Bq, Cq });
};

// ---------- 2.1.2 ----------
AN.ke10 = r => {
  const b = r.i(2, 9), s = anRand(r, b, b === 2 ? r.i(5, 7) : b <= 5 ? r.i(3, 5) : r.i(3, 4));
  return anVQ('ke10', { s, b, ans: `${anFrom(s, b)}`, work: anExp(s, b) }, { figAns: anPV(s, b) });
};
AN.dari10 = r => {
  const b = r.i(2, 9), n = b === 2 ? r.i(20, 120) : b <= 4 ? r.i(30, 250) : r.i(60, 500), s = anTo(n, b);
  return anVQ('dari10', { n, b, s, ans: anN(s, b), work: anDiv(n, b) }, { figAns: anLadder(n, b) });
};
AN.dua8 = r => {
  const n2 = r.i(20, 400), s2 = anTo(n2, 2), s8 = anTo(r.i(9, 450), 8);
  const g = s2.padStart(Math.ceil(s2.length / 3) * 3, '0').match(/.{3}/g);
  const w2 = [`Group three digits from the right: ${g.join(' | ')}`, `${g.map(x => `${x} → ${parseInt(x, 2)}`).join(', ')}`, `Hence ${anN(s2, 2)} = ${anN(anTo(n2, 8), 8)}`];
  const w8 = [`${s8.split('').map(x => `${x} → ${(+x).toString(2).padStart(3, '0')}`).join(', ')}`, `Combine and remove the leading zeros: ${anN(anTo(anFrom(s8, 8), 2), 2)}`];
  return anVQ('dua8', { s2, s8, w2, w8 });
};
AN.antara = r => {
  let b, c; do { b = r.i(2, 9); c = r.i(2, 9); } while (b === c);
  const s = anRand(r, b, b === 2 ? 6 : r.i(3, 4)), n = anFrom(s, b);
  if (c === 2 && n > 200) return AN.antara(r);
  return anVQ('antara', { s, b, c, ans: anN(anTo(n, c), c), work: anExp(s, b).concat(anDiv(n, c)) }, { figAns: anLadder(n, c) });
};
AN.semak = r => {
  let b, c; do { b = r.i(2, 9); c = r.i(2, 9); } while (b === c);
  const n = r.i(15, 150), same = r.f() < .5, s = anTo(n, b);
  let t = anTo(same ? n : n + r.p([-1, 1, 2, c]), c);
  const n2 = anFrom(t, c);
  const L = anN(s, b), R = anN(t, c);
  return anVQ('semak', { L, R, ans: n === n2 ? 'Yes, equal (true)' : 'Not equal (false)', work: anExp(s, b).concat(anExp(t, c), [n === n2 ? `${n} = ${n2}, so ${L} = ${R}` : `${n} ≠ ${n2}, so ${L} ≠ ${R}`]) });
};
AN.k212 = r => {
  let b, c; do { b = r.i(3, 9); c = r.i(3, 9); } while (b === c);
  let s; do s = anRand(r, b, 3); while (anFrom(s, b) > 255 || anFrom(s, b) < 20);
  const n = anFrom(s, b);
  const A = { s, b, c, n, sc: anTo(n, c), s2: anTo(n, 2), work: anExp(s, b).map(x => '(a) ' + x).concat(anDiv(n, c).map(x => '(b) ' + x), [`(c) ${n} = ${anN(anTo(n, 2), 2)}`]), figAns: anLadder(n, c) };
  const m = r.i(40, 250), m2 = anTo(m, 2), m8 = anTo(m, 8), g = m2.padStart(Math.ceil(m2.length / 3) * 3, '0').match(/.{3}/g);
  const Bq = { n: m, s2: m2, s8: m8, work: anDiv(m, 2).map(x => '(a) ' + x).concat([`(b) ${g.join(' | ')} → ${g.map(x => parseInt(x, 2)).join(' ')} → ${anN(m8, 8)}`], anDiv(m, 8).map(x => '(c) ' + x)), figAns: anLadder(m, 2) };
  let b1, b2, c3; do { b1 = r.i(2, 9); b2 = r.i(2, 9); c3 = r.i(3, 9); } while (b1 === b2 || c3 === b1 || c3 === b2);
  let s1, t2; do { s1 = anRand(r, b1, b1 === 2 ? 6 : 3); t2 = anRand(r, b2, b2 === 2 ? 6 : 3); } while (anFrom(s1, b1) === anFrom(t2, b2));
  const n1 = anFrom(s1, b1), n2 = anFrom(t2, b2);
  const Cq = { s1, b1, s2: t2, b2, c: c3, n1, n2, sum: anTo(n1 + n2, c3), work: anExp(s1, b1).concat(anExp(t2, b2), [`(b) ${Math.max(n1, n2)} &gt; ${Math.min(n1, n2)}`, `(c) P + Q = ${n1} + ${n2} = ${n1 + n2}`], anDiv(n1 + n2, c3)) };
  return anVQ('k212', { A, Bq, Cq });
};

// ---------- 2.1.3 ----------
// salah biasa: tambah setiap lajur tanpa bawa (digit mod b)
function anNoCarry(a, c, b) {
  const n = Math.max(a.length, c.length), A = a.padStart(n, '0'), C = c.padStart(n, '0');
  let s = ''; for (let i = 0; i < n; i++) s += (+A[i] + +C[i]) % b;
  return s.replace(/^0+(?=.)/, '');
}
AN.tambah = (r, bb) => {
  const b = bb || r.i(3, 9);
  let a, c, t = 0;
  do { a = anRand(r, b, r.i(3, 4)); c = anRand(r, b, r.i(2, 3)); t++; } while (t < 50 && anAdd(a, c, b).carry.filter(Boolean).length < 1);
  const R = anAdd(a, c, b), wrong = anNoCarry(a, c, b);
  return anVQ('tambah', { a, c, b, wrong: wrong !== R.s ? wrong : null, ans: anN(R.s, b), work: R.w.concat([`Check: ${anFrom(a, b)} + ${anFrom(c, b)} = ${anFrom(R.s, b)} = ${anN(R.s, b)}`]) }, { fig: anCol(a, c, null, b, '+'), figAns: anCol(a, c, R.s, b, '+', R.carry) });
};
AN.tolak = (r, bb) => {
  const b = bb || r.i(3, 9);
  let a, c, t = 0;
  do { a = anRand(r, b, r.i(3, 4)); c = anRand(r, b, r.i(2, 3)); t++; } while (t < 80 && (anFrom(c, b) >= anFrom(a, b) || !anSub(a, c, b).w.some(x => /pinjam/.test(x))));
  if (anFrom(c, b) >= anFrom(a, b)) [a, c] = [c, a];
  const R = anSub(a, c, b);
  return anVQ('tolak', { a, c, b, ans: anN(R.s, b), work: R.w.concat([`Check: ${anN(R.s, b)} + ${anN(c, b)} = ${anN(a, b)} (${anFrom(R.s, b)} + ${anFrom(c, b)} = ${anFrom(a, b)})`]) }, { fig: anCol(a, c, null, b, '−'), figAns: anCol(a, c, R.s, b, '−') });
};
AN.dua = (r, i) => {
  const op = i == null ? r.p(['+', '−']) : (i % 2 ? '−' : '+');
  let a, c;
  do { a = anTo(r.i(9, 60), 2); c = anTo(r.i(5, 40), 2); } while (op === '−' && anFrom(c, 2) >= anFrom(a, 2));
  const R = op === '+' ? anAdd(a, c, 2) : anSub(a, c, 2), na = anFrom(a, 2), nc = anFrom(c, 2);
  return anVQ('dua', { a, c, op, ans: anN(R.s, 2), work: R.w.concat([`Check: ${na} ${op} ${nc} = ${op === '+' ? na + nc : na - nc} = ${anN(R.s, 2)}`]) }, { fig: anCol(a, c, null, 2, op), figAns: anCol(a, c, R.s, 2, op, R.carry) });
};
AN.tigaOp = r => {
  const b = r.i(3, 9), plus = r.f() < .5;
  let a, c, d, v;
  do { a = anRand(r, b, 3); c = anRand(r, b, 3); d = anRand(r, b, 2 + r.i(0, 1)); v = plus ? anFrom(a, b) + anFrom(c, b) + anFrom(d, b) : anFrom(a, b) + anFrom(c, b) - anFrom(d, b); } while (v <= 0);
  const E = plus ? `${anN(a, b)} + ${anN(c, b)} + ${anN(d, b)}` : `${anN(a, b)} + ${anN(c, b)} − ${anN(d, b)}`;
  const s1 = anAdd(a, c, b).s, s2 = anTo(v, b);
  return anVQ('tigaOp', { E, b, ans: anN(s2, b), work: [`Step 1: ${anN(a, b)} + ${anN(c, b)} = ${anN(s1, b)}`, `Step 2: ${anN(s1, b)} ${plus ? '+' : '−'} ${anN(d, b)} = ${anN(s2, b)}`, `Check (base ten): ${anFrom(a, b)} + ${anFrom(c, b)} ${plus ? '+' : '−'} ${anFrom(d, b)} = ${v}`] });
};
AN.campur = r => {
  let b1, b2, c; do { b1 = r.i(2, 9); b2 = r.i(2, 9); c = r.i(2, 9); } while (b1 === b2);
  const op = r.p(['+', '−']);
  let s1, s2, v;
  do { s1 = anRand(r, b1, b1 === 2 ? 5 : 3); s2 = anRand(r, b2, b2 === 2 ? 5 : 2 + r.i(0, 1)); v = op === '+' ? anFrom(s1, b1) + anFrom(s2, b2) : anFrom(s1, b1) - anFrom(s2, b2); } while (v <= 0 || (c === 2 && v > 127));
  const n1 = anFrom(s1, b1), n2 = anFrom(s2, b2);
  return anVQ('campur', { x: anN(s1, b1), y: anN(s2, b2), op, c, ans: anN(anTo(v, c), c), work: [`${anN(s1, b1)} = ${n1}, ${anN(s2, b2)} = ${n2}`, `${n1} ${op} ${n2} = ${v}`].concat(c === 10 ? [] : anDiv(v, c)) });
};
AN.cariX = r => {
  const b = r.i(3, 9), kind = r.i(0, 2);
  let x, c; do { x = anRand(r, b, r.i(2, 3)); c = anRand(r, b, 3); } while (kind === 2 && anFrom(c, b) <= anFrom(x, b));
  const nx = anFrom(x, b), nc = anFrom(c, b);
  let L, work;
  if (kind === 0) { const s = anTo(nx + nc, b); L = `<i>x</i> + ${anN(c, b)} = ${anN(s, b)}`; work = [`<i>x</i> = ${anN(s, b)} − ${anN(c, b)}`, `${nx + nc} − ${nc} = ${nx}`, `${nx} = ${anN(x, b)}`]; }
  else if (kind === 1) { const s = anTo(nx + nc, b); L = `${anN(s, b)} − <i>x</i> = ${anN(c, b)}`; work = [`<i>x</i> = ${anN(s, b)} − ${anN(c, b)}`, `${nx + nc} − ${nc} = ${nx}`, `${nx} = ${anN(x, b)}`]; }
  else { const s = anTo(nc - nx, b); L = `<i>x</i> − ${anN(s, b)} = ${anN(c, b)}`; const xx = anTo(nc + nc - nx, b); work = [`<i>x</i> = ${anN(c, b)} + ${anN(s, b)}`, `${nc} + ${nc - nx} = ${2 * nc - nx} = ${anN(xx, b)}`]; return anVQ('cariX', { L, b, ans: `<i>x</i> = ${anN(xx, b)}`, work }); }
  return anVQ('cariX', { L, b, ans: `<i>x</i> = ${anN(x, b)}`, work });
};
AN.k213 = r => {
  let s0, j, t, res;
  do { s0 = anRand(r, 8, 4); j = anRand(r, 8, 3); t = anRand(r, 8, 3); } while (anFrom(s0, 8) - anFrom(j, 8) <= 0);
  const m1 = anTo(anFrom(s0, 8) - anFrom(j, 8), 8); res = anTo(anFrom(m1, 8) + anFrom(t, 8), 8);
  const A = { s0, j, t, res, dec: anFrom(res, 8), work: [`(a) ${anN(s0, 8)} − ${anN(j, 8)} = ${anN(m1, 8)}`, `${anN(m1, 8)} + ${anN(t, 8)} = ${anN(res, 8)}`].concat(anExp(res, 8).map(x => '(b) ' + x)) };
  let p, q; do { p = anTo(r.i(20, 63), 2); q = anTo(r.i(5, 40), 2); } while (anFrom(q, 2) >= anFrom(p, 2));
  const np = anFrom(p, 2), nq = anFrom(q, 2), sum = anTo(np + nq, 2), dif = anTo(np - nq, 2);
  const Bq = { p, q, sum, dif, chk: `${np} + ${nq} = ${np + nq}, ${np} − ${nq} = ${np - nq}`, work: anAdd(p, q, 2).w.map(x => '(a) ' + x).concat(anSub(p, q, 2).w.map(x => '(b) ' + x), [`(c) P = ${np}, Q = ${nq}; ${anN(sum, 2)} = ${np + nq} ✓, ${anN(dif, 2)} = ${np - nq} ✓`]) };
  const b = r.i(4, 9); let a, c; do { a = anRand(r, b, 3); c = anRand(r, b, 3); } while (!anAdd(a, c, b).carry.some(Boolean));
  const ss = anAdd(a, c, b).s;
  const Cq = { b, a, c, sum: ss, na: anFrom(a, b), nc: anFrom(c, b), work: anSub(ss, a, b).w.map(x => '(a) ' + x).concat([`(a) The number = ${anN(ss, b)} − ${anN(a, b)} = ${anN(c, b)}`], anExp(a, b).map(x => '(b) ' + x), anExp(c, b).map(x => '(b) ' + x)) };
  return anVQ('k213', { A, Bq, Cq });
};

// ---------- 2.1.4 ----------
AN.susun = r => {
  let it;
  for (let t = 0; t < 200; t++) {
    const bs = anShuf(r, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, r.i(3, 4)), vals = new Set();
    it = bs.map(b => { const v = r.i(10, 60); vals.add(v); return { b, v, s: anTo(v, b) }; });
    if (vals.size === it.length) break;
  }
  const asc = it.slice().sort((x, y) => x.v - y.v), list = it.map(x => anN(x.s, x.b)).join(', ');
  return anVQ('susun', { list, ans: asc.map(x => anN(x.s, x.b)).join(', '), desc: asc.slice().reverse().map(x => anN(x.s, x.b)).join(', '), big: anN(asc[asc.length - 1].s, asc[asc.length - 1].b), small: anN(asc[0].s, asc[0].b),
    work: it.map(x => `${anN(x.s, x.b)} = ${x.v}`).concat([`${asc.map(x => x.v).join(' &lt; ')}`]) });
};
AN.cariP = r => {
  const b = r.i(3, 9), len = r.i(3, 4), s = anRand(r, b, len);
  const k = r.i(0, len - 1), d = +s[k], v = anFrom(s, b), p = len - 1 - k;
  const T = anN(s.slice(0, k) + '<i>p</i>' + s.slice(k + 1), b);
  const rest = v - d * b ** p;
  const terms = s.split('').map((c, i) => { const q = len - 1 - i, pv = q === 0 ? '' : `(${b ** q})`; return i === k ? `<i>p</i>${pv}` : `${c}${pv}`; }).join(' + ');
  const wrongP = d + 1 < b ? d + 1 : d - 1, wv = rest + wrongP * b ** p;
  const cp = b ** p === 1 ? '<i>p</i>' : `${b ** p}<i>p</i>`;
  return anVQ('cariP', { T, v, wrongP: k === 0 && wrongP === 0 ? null : wrongP, wv, ans: `<i>p</i> = ${d}`, work: [`${terms} = ${v}`, `${cp} + ${rest} = ${v}`, b ** p === 1 ? `<i>p</i> = ${v} − ${rest} = ${d}` : `${cp} = ${v - rest} → <i>p</i> = ${v - rest} ÷ ${b ** p} = ${d}`, `Check: ${d} &lt; ${b} ✓`] }, { figAns: anPV(s, b, { hl: k }) });
};
AN.lampu = r => {
  const len = r.i(5, 7); let bits = '1'; for (let i = 1; i < len; i++) bits += r.i(0, 1);
  const n = anFrom(bits, 2), terms = bits.split('').map((c, i) => (c === '1' ? 2 ** (len - 1 - i) : 0)).filter(Boolean);
  return anVQ('lampu', { bits, m: r.i(20, 120), ans: `${n}`, work: [`Pattern: ${anN(bits, 2)}`, `${terms.join(' + ')} = ${n}`] });
};
AN.cariN = r => {
  const tri = r.f() < .4;
  let n, s, v;
  if (tri) { n = r.i(3, 9); s = '1' + r.i(0, n - 1) + r.i(0, n - 1); }
  else { n = r.i(3, 9); s = String(r.i(2, n - 1)) + r.i(0, n - 1); }
  v = anFrom(s, n);
  const T = anN(s, '<i>n</i>'), d = s.split('').map(Number), mx = Math.max(...d);
  const lin = (d[1] === 0 ? '' : d[1] === 1 ? ' + <i>n</i>' : ` + ${d[1]}<i>n</i>`), k0 = d[2] - v, o2 = d[1] + n;
  const work = tri
    ? [`<i>n</i><sup>2</sup>${lin}${d[2] ? ` + ${d[2]}` : ''} = ${v}`, `<i>n</i><sup>2</sup>${lin} − ${-k0} = 0`, `(<i>n</i> − ${n})(<i>n</i> + ${o2}) = 0 → <i>n</i> = ${n} or <i>n</i> = −${o2}`, `The base must be positive, so <i>n</i> = ${n}. Check: largest digit ${mx} &lt; ${n} ✓`]
    : [`${d[0]}<i>n</i> + ${d[1]} = ${v}`, `${d[0]}<i>n</i> = ${v - d[1]} → <i>n</i> = ${n}`, `Check: largest digit ${mx} &lt; ${n} ✓`];
  return anVQ('cariN', { T, v, ans: `<i>n</i> = ${n}`, work });
};
AN.konteks = r => {
  const b = r.i(3, 9), dg = [r.i(1, b - 1), r.i(0, b - 1), r.i(0, b - 1), r.i(0, b - 1)];
  const A = { b, d: dg, n: anFrom(dg.join(''), b) };
  const b2 = r.i(5, 9), n2 = r.i(b2 * b2 + 1, b2 * b2 * b2 - 1), s2 = anTo(n2, b2);
  const Bq = { b: b2, n: n2, d: s2.split('') };
  let c1, c2, s1, t2, m1, m2;
  do { c1 = r.i(3, 9); c2 = r.i(3, 9); m1 = r.i(55, 85); m2 = r.i(6, 18); s1 = anTo(m1, c1); t2 = anTo(m2, c2); } while (c1 === c2);
  const Cq = { s1, b1: c1, s2: t2, b2: c2, n1: m1, n2: m2 };
  return anVQ('konteks', { A, Bq, Cq });
};
AN.ekstrem = r => anVQ('ekstrem', { b: r.i(3, 9) });
AN.k214 = r => {
  let n, a, c, s;
  do { n = r.i(5, 9); a = String(r.i(1, n - 3)) + r.i(1, n - 1); c = String(r.i(1, n - 3)) + r.i(1, n - 1); s = anTo(anFrom(a, n) + anFrom(c, n), n); } while (s.length !== 2 || +a[1] + +c[1] < n);
  const v = anFrom(s, n);
  const A = { a, c, s, n, v, work: [`(${a[0]}<i>n</i> + ${a[1]}) + (${c[0]}<i>n</i> + ${c[1]}) = ${s[0]}<i>n</i> + ${s[1]}`, `${+a[0] + +c[0]}<i>n</i> + ${+a[1] + +c[1]} = ${s[0]}<i>n</i> + ${s[1]}`, `<i>n</i> = ${+a[1] + +c[1]} − ${s[1]} = ${n}`, `(b) ${s[0]}(${n}) + ${s[1]} = ${v}`].concat(anDiv(v, 2).map(x => '(c) ' + x)) };
  const pn = r.i(600, 3500), ps = anTo(pn, 8), pd = ps.padStart(4, '0'), m = anRand(r, 8, 3), tt = anTo(pn + anFrom(m, 8), 8);
  const Bq = { n: pn, s: ps, m, t: tt, tv: pn + anFrom(m, 8), d: `${+pd[0]} crates, ${+pd[1]} large boxes, ${+pd[2]} small boxes, ${+pd[3]} pens`, work: anDiv(pn, 8).map(x => '(a) ' + x).concat(anAdd(ps, m, 8).w.map(x => '(b) ' + x), [`(b) ${anN(ps, 8)} + ${anN(m, 8)} = ${anN(tt, 8)}`], anExp(tt, 8).map(x => '(c) ' + x)) };
  let P, Q; do { P = '1' + anTo(r.i(0, 31), 2).padStart(5, '0'); Q = '1' + anTo(r.i(0, 15), 2).padStart(4, '0'); } while (P === Q);
  const np = anFrom(P, 2), nq = anFrom(Q, 2), sum = anTo(np + nq, 2), s8 = anTo(np + nq, 8);
  const g = sum.padStart(Math.ceil(sum.length / 3) * 3, '0').match(/.{3}/g);
  const fig = anSvg(360, 190, `${anT(14, 22, 'P', 'tr', 18, 'start', 800)}${anT(14, 116, 'Q', 'pk', 18, 'start', 800)}<g transform="translate(26 0)">${anLamps(P, false).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g><g transform="translate(26 94)">${anLamps(Q.padStart(6, '0'), false).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`, 'Two light boards P and Q');
  const Cq = { np, nq, sum, s8, fig, work: [`(a) P = ${anN(P, 2)} = ${np}, Q = ${anN(Q, 2)} = ${nq}`].concat(anAdd(P, Q, 2).w.map(x => '(b) ' + x), [`(b) P + Q = ${anN(sum, 2)}`, `(c) ${g.join(' | ')} → ${anN(s8, 8)}`]) };
  return anVQ('k214', { A, Bq, Cq });
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '2.1.1': {
    m: [() => AN.tempat(anRG), () => AN.digit(anRG), () => AN.sah(anRG), () => AN.kumpul(anRG)],
    s: [() => AN.nilai(anRG), () => AN.beza(anRG), () => AN.hilang(anRG)],
    k: [() => AN.k211(anRG)]
  },
  '2.1.2': {
    m: [() => AN.ke10(anRG), () => AN.dari10(anRG), () => AN.dua8(anRG)],
    s: [() => AN.antara(anRG), () => AN.semak(anRG)],
    k: [() => AN.k212(anRG)]
  },
  '2.1.3': {
    m: [() => AN.tambah(anRG), () => AN.tolak(anRG), () => AN.dua(anRG)],
    s: [() => AN.tigaOp(anRG), () => AN.campur(anRG), () => AN.cariX(anRG)],
    k: [() => AN.k213(anRG)]
  },
  '2.1.4': {
    m: [() => AN.susun(anRG), () => AN.cariP(anRG), () => AN.lampu(anRG)],
    s: [() => AN.cariN(anRG), () => AN.konteks(anRG), () => AN.ekstrem(anRG)],
    k: [() => AN.k214(anRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
WG.tempat = () => AN.tempat(anRW);
WG.digit = () => AN.digit(anRW);
WG.sah = () => AN.sah(anRW);
WG.kumpul = () => AN.kumpul(anRW);
WG.nilai = () => AN.nilai(anRW);
WG.beza = () => AN.beza(anRW);
WG.hilang = () => AN.hilang(anRW);
WG.k211 = () => AN.k211(anRW);
WG.ke10 = () => AN.ke10(anRW);
WG.dari10 = () => AN.dari10(anRW);
WG.dua8 = () => AN.dua8(anRW);
WG.antara = () => AN.antara(anRW);
WG.semak = () => AN.semak(anRW);
WG.k212 = () => AN.k212(anRW);
WG.tambah = i => AN.tambah(anRW, [5, 8, 3, 6, 9, 4][i % 6]);
WG.tolak = i => AN.tolak(anRW, [4, 7, 5, 9, 3, 8][i % 6]);
WG.dua = i => AN.dua(anRW, i);
WG.tigaOp = () => AN.tigaOp(anRW);
WG.campur = () => AN.campur(anRW);
WG.cariX = () => AN.cariX(anRW);
WG.k213 = () => AN.k213(anRW);
WG.susun = () => AN.susun(anRW);
WG.cariP = () => AN.cariP(anRW);
WG.lampu = () => AN.lampu(anRW);
WG.cariN = () => AN.cariN(anRW);
WG.konteks = () => AN.konteks(anRW);
WG.ekstrem = () => AN.ekstrem(anRW);
WG.k214 = () => AN.k214(anRW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '2.1.1': [['m', 'tempat', 5], ['m', 'digit', 5], ['m', 'sah', 4], ['m', 'kumpul', 4], ['s', 'nilai', 3], ['s', 'beza', 3], ['s', 'hilang', 3], ['k', 'k211', 3]],
  '2.1.2': [['m', 'ke10', 7], ['m', 'dari10', 7], ['m', 'dua8', 4], ['s', 'antara', 5], ['s', 'semak', 4], ['k', 'k212', 3]],
  '2.1.3': [['m', 'tambah', 7], ['m', 'tolak', 7], ['m', 'dua', 4], ['s', 'tigaOp', 3], ['s', 'campur', 3], ['s', 'cariX', 3], ['k', 'k213', 3]],
  '2.1.4': [['m', 'susun', 6], ['m', 'cariP', 6], ['m', 'lampu', 6], ['s', 'cariN', 3], ['s', 'konteks', 3], ['s', 'ekstrem', 3], ['k', 'k214', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// 4 pilihan unik: jawapan + calon + isian
const anInvalid = t => { if (t == null) return true; const re = /(\d+)<sub>(\d+)<\/sub>/g; let m; while ((m = re.exec(t))) if (m[1].split('').some(c => +c >= +m[2])) return true; return false; };
function anOpts(ans, cands, fill, keepBad) {
  const seen = new Set([ans]), w = [];
  if (!keepBad) { cands = cands.filter(c => !anInvalid(c)); const f0 = fill; fill = k => { const c = f0(k); return anInvalid(c) ? null : c; }; }
  for (const c of shuffle(cands)) { if (c == null || seen.has(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 0; w.length < 3 && k < 200; k++) { const c = fill(k); if (c != null && !seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const anMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
// nombor asas b yang sah berhampiran v (untuk pilihan salah)
const anNear = (v, b, k) => { const x = v + [1, -1, 2, -2, b, -b, 3, b + 1][k % 8] * (1 + Math.floor(k / 8)); return x > 0 ? anN(anTo(x, b), b) : null; };
const anNum = (v, k) => { const x = v + [1, -1, 2, -2, 5, -5, 10, -10][k % 8] * (1 + Math.floor(k / 8)); return x > 0 ? String(x) : null; };
const anCardN = (s, b, extra) => anCard([[anSVr(s, b, 40), 'tr', 40]].concat(extra || []), `Number ${s} base ${b}`);
const CQGEN = {
  nilai: [
    () => { const b = ri(3, 9), s = anRand(anRG, b, 3), k = ri(0, 1), p = 2 - k; return anMcq(`What is the place value of the underlined digit in ${anNu(s, b, k)}?`, anPV(s, b, { vals: false, hl: k }), anOpts(String(b ** p), [String(b ** (p + 1)), String(b * p), String(b), String(b ** (p - 1 < 0 ? 0 : p - 1)), String(10 ** p)], k2 => anNum(b ** p, k2))); },
    () => { const b = ri(3, 9), s = anRand(anRG, b, 4), k = ri(0, 2), p = 3 - k, d = Math.max(1, +s[k]), s2 = s.slice(0, k) + d + s.slice(k + 1), v = d * b ** p; return anMcq(`The digit value of the underlined digit in ${anNu(s2, b, k)} is`, anCardN(s2, b), anOpts(String(v), [String(d), String(d * 10 ** p), String(d * b ** (p + 1)), String(d * b ** Math.max(0, p - 1)), String(b ** p)], k2 => anNum(v, k2))); },
    () => { const b = ri(3, 8); let bad = anRand(anRG, b, 3).split(''); bad[ri(1, 2)] = String(ri(b, 9)); bad = bad.join(''); const g = []; while (g.length < 3) { const x = anRand(anRG, b, 3); if (!g.includes(x)) g.push(x); } return anMcq(`Which of the following is <b>not</b> a number in ${anAs(b)}?`, anCard([[`Base ${b}: digits 0 to ${b - 1}`, 'tr', 22]], `Base ${b} digits`), anOpts(anN(bad, b), g.map(x => anN(x, b)), () => null, true)); }
  ],
  ke10: [
    () => { const b = ri(2, 5), s = anRand(anRG, b, b === 2 ? 4 : 3), v = anFrom(s, b); return anMcq(`${anN(s, b)} in base ten is`, anPV(s, b), anOpts(String(v), [String(s.split('').reduce((t, c) => t + +c, 0)), String(anFrom(s, Math.min(10, b + 1))), String(v + b), String(+s)], k => anNum(v, k))); },
    () => { const b = ri(2, 9), s = anRand(anRG, b, b === 2 ? 6 : 3), v = anFrom(s, b); return anMcq(`Convert ${anN(s, b)} to base ten.`, anCardN(s, b, [['→ base ten', 'mu', 20]]), anOpts(String(v), [String(anFrom(s, Math.min(10, b + 1))), String(anFrom(s, Math.max(Math.max(...s.split('').map(Number)) + 1, b - 1))), String(v + 1), String(v - b)], k => anNum(v, k))); },
    () => { const b = ri(4, 9), s = anRand(anRG, b, 4), v = anFrom(s, b); return anMcq(`The value of ${anN(s, b)} in base ten is`, anCardN(s, b, [['= ?', 'mu', 24]]), anOpts(String(v), [String(anFrom(s, b - 1 > Math.max(...s.split('').map(Number)) ? b - 1 : Math.min(10, b + 1))), String(v + b * b), String(v - b), String(anFrom(s.split('').reverse().join(''), b))], k => anNum(v, k))); }
  ],
  dari10: [
    () => { const b = ri(2, 5), n = ri(8, 40), s = anTo(n, b); return anMcq(`Convert ${n} to ${anAs(b)}.`, anCard([[`${n} → base ${b}`, 'pa', 32]]), anOpts(anN(s, b), [s.split('').reverse().join('').replace(/^0+/, ''), anTo(n + 1, b), anTo(n - 1, b), anTo(n + b, b)].map(x => anN(x, b)), k => anNear(n, b, k))); },
    () => { const b = ri(3, 9), n = ri(40, 300), s = anTo(n, b); return anMcq(`${n} in ${anAs(b)} is`, anLadder(n, b).replace(/<text[^>]*>baki \d<\/text>/g, ''), anOpts(anN(s, b), [anN(s.split('').reverse().join('').replace(/^0+/, ''), b), anN(anTo(n + b, b), b), anN(anTo(n - 1, b), b), n > b * b ? anN(anTo(n - b * b, b), b) : null], k => anNear(n, b, k))); },
    () => { const n2 = ri(20, 250), s2 = anTo(n2, 2), s8 = anTo(n2, 8); return anMcq(`Convert ${anN(s2, 2)} to base eight.`, anCardN(s2, 2, [['group 3 digits from the right', 'mu', 18]]), anOpts(anN(s8, 8), [anN(anTo(n2 + 8, 8), 8), anN(anTo(n2 + 1, 8), 8), anN(s8.split('').reverse().join(''), 8), anN(anTo(parseInt(s2.padEnd(Math.ceil(s2.length / 3) * 3, '0'), 2), 8), 8)], k => anNear(n2, 8, k))); }
  ],
  operasi: [
    () => { const b = ri(3, 6), a = anRand(anRG, b, 2), c = anRand(anRG, b, 2), R = anAdd(a, c, b); return anMcq(`${anN(a, b)} + ${anN(c, b)} =`, anCol(a, c, null, b, '+'), anOpts(anN(R.s, b), [anN(String(+a + +c), b), anN(anNoCarry(a, c, b), b), anN(anTo(anFrom(R.s, b) + 1, b), b)], k => anNear(anFrom(R.s, b), b, k))); },
    () => { const b = ri(3, 9), op = pick(['+', '−']); let a, c; do { a = anRand(anRG, b, 3); c = anRand(anRG, b, 3); } while (op === '−' && anFrom(c, b) >= anFrom(a, b)); const R = op === '+' ? anAdd(a, c, b) : anSub(a, c, b), v = anFrom(R.s, b); return anMcq(`${anN(a, b)} ${op} ${anN(c, b)} =`, anCol(a, c, null, b, op), anOpts(anN(R.s, b), [anN(anTo(v + b, b), b), anN(anTo(v - b, b), b), anN(anTo(v + 1, b), b), op === '+' ? anN(anNoCarry(a, c, b), b) : null], k => anNear(v, b, k))); },
    () => { const b = pick([2, 2, 3, 4, 5, 6, 7, 8, 9]), op = pick(['+', '−']); let a, c; do { a = anRand(anRG, b, b === 2 ? 5 : 4); c = anRand(anRG, b, b === 2 ? 4 : 3); } while (op === '−' && anFrom(c, b) >= anFrom(a, b)); const R = op === '+' ? anAdd(a, c, b) : anSub(a, c, b), v = anFrom(R.s, b); return anMcq(`${anN(a, b)} ${op} ${anN(c, b)} =`, anCol(a, c, null, b, op), anOpts(anN(R.s, b), [anN(anTo(v + b * b, b), b), anN(anTo(Math.max(1, v - b), b), b), anN(anTo(v + 2, b), b)], k => anNear(v, b, k))); }
  ],
  masalah: [
    () => { const b = ri(5, 9), s = anRand(anRG, b, 3), k = ri(1, 2), d = +s[k], v = anFrom(s, b); const T = anN(s.slice(0, k) + '<i>p</i>' + s.slice(k + 1), b); return anMcq(`Given ${T} = ${v}. The value of <i>p</i> is`, anPV(s.slice(0, k) + 'p' + s.slice(k + 1), b, { hl: k }), anOpts(String(d), [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(x => x < b && x !== d).map(String), () => null)); },
    () => { const n = ri(3, 9), s = String(ri(2, n - 1)) + ri(0, n - 1), v = anFrom(s, n); return anMcq(`Given ${anN(s, '<i>n</i>')} = ${v}. The value of <i>n</i> is`, anCard([[anSVr(s, 'n', 40) + ` = ${v}`, 'pu', 40]]), anOpts(String(n), [3, 4, 5, 6, 7, 8, 9, 10].filter(x => x !== n && x > Math.max(...s.split('').map(Number))).map(String), k => String(n + k + 1))); },
    () => { let it; for (let t = 0; t < 100; t++) { const bs = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), vs = new Set(); it = bs.map(b => { const v = ri(10, 60); vs.add(v); return { b, v, s: anTo(v, b) }; }); if (vs.size === 4) break; } const big = it.reduce((m, x) => (x.v > m.v ? x : m)); return anMcq('Which number is the largest?', anCard([['Convert to base ten', 'mu', 20], ['and compare', 'mu', 20]]), { opts: it.map(x => anN(x.s, x.b)), c: it.indexOf(big) }); }
  ]
};
const CQT = { nilai: 'Place values & digits', ke10: 'To base ten', dari10: 'From base ten', operasi: 'Addition & subtraction', masalah: 'Find digits, bases & compare' };
function anCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.nilai;
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  return anCqMake(pick(Object.keys(CQT)), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return anCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
