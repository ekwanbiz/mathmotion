'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py pola; jangan sunting dengan tangan. */
/* =================== POLA · SOALAN BAB 1 POLA DAN JUJUKAN (Tingkatan 2) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "pl" / "PL" supaya tidak bertembung dengan teras.

/* =================== pembantu nombor & rawak =================== */
// plRG untuk Latihan Kelas / games, plRW (berbenih) untuk Lembaran Kerja
const plRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random(), n: (a, b) => nz(a, b) };
const plRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR(), n: (a, b) => wnz(a, b) };
const plShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plLs = (a, dots = true) => a.map(v => (typeof v === 'number' ? fmt(v) : v)).join(', ') + (dots ? ', …' : '');
const plDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
const plSub = n => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[+c]).join('');
const plT = k => `T${plSub(k)}`;
const plArit = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i);
const plGeom = (a, r, n) => Array.from({ length: n }, (_, i) => a * Math.pow(r, i));
const plFib = (a, b, n) => { const s = [a, b]; while (s.length < n) s.push(s[s.length - 1] + s[s.length - 2]); return s.slice(0, n); };
const plPascal = R => { const o = [[1]]; for (let r = 1; r <= R; r++) { const p = o[r - 1]; o.push([1, ...p.slice(1).map((v, i) => p[i] + v), 1]); } return o; };
const plSum = a => a.reduce((s, v) => s + v, 0);
// ungkapan Tn = a n + b (teks)
const plTnE = (a, b) => {
  const an = a === 1 ? 'n' : a === -1 ? '−n' : `${fmt(a)}n`;
  if (a < 0 && b > 0) return `${b} − ${a === -1 ? '' : -a}n`;
  if (b === 0) return an;
  return `${an} ${b > 0 ? '+' : '−'} ${Math.abs(b)}`;
};
const plTn = (a, b) => `Tₙ = ${plTnE(a, b)}`;
// gantian: a(k) + b
const plGanti = (a, b, k) => (a < 0 && b > 0 ? `${b} − ${-a === 1 ? '' : -a}(${k})` : `${a === 1 ? '' : a === -1 ? '−' : fmt(a)}(${k})${b ? ` ${b > 0 ? '+' : '−'} ${Math.abs(b)}` : ''}`);

/* ---------- jenis pola: tambah / tolak / darab / bahagi ---------- */
const PLOP = {
  add: k => `Add ${k} to the previous number`,
  sub: k => `Subtract ${k} from the previous number`,
  mul: k => `Multiply the previous number by ${k}`,
  div: k => `Divide the previous number by ${k}`
};
const PLSYM = { add: '+', sub: '−', mul: '×', div: '÷' };
// jujukan rawak: { seq, kind, k, desc, next }
function plSeq(r, kind, len, neg) {
  kind = kind || r.p(['add', 'add', 'sub', 'sub', 'mul', 'div']);
  len = len || 5;
  let seq, k;
  if (kind === 'add') { k = r.i(2, 12); const a = neg && r.f() < .5 ? -r.i(2, 4) * k + r.i(0, k - 1) : r.i(1, 30); seq = plArit(a, k, len + 1); }
  else if (kind === 'sub') { k = r.i(2, 9); const a = neg && r.f() < .5 ? r.i(1, 3) * k + r.i(1, k - 1) : k * len + r.i(2, 40); seq = plArit(a, -k, len + 1); }
  else if (kind === 'mul') { k = r.p([2, 2, 3, 3, 4, 5]); const L = k >= 4 ? 4 : len; let a; do a = r.i(1, k === 2 ? 9 : 4); while (a * Math.pow(k, L) > 2000); seq = plGeom(a, k, L + 1); len = L; }
  else { k = r.p([2, 2, 3, 3, 4, 5]); const L = k >= 4 ? 4 : len; const c = r.i(1, k === 2 ? 9 : 3); seq = plGeom(c, k, L + 1).reverse(); len = L; }
  return { seq: seq.slice(0, len), next: seq[len], kind, k, desc: PLOP[kind](k) };
}
// huraian salah yang munasabah (untuk soalan "Adakah ... betul?")
const plWrongDesc = d => {
  if (d.kind === 'add') return PLOP.sub(d.k);
  if (d.kind === 'sub') return PLOP.add(d.k);
  if (d.kind === 'mul') return PLOP.add(d.seq[1] - d.seq[0]);
  return PLOP.sub(d.seq[0] - d.seq[1]);
};
const plOpW = d => { const s = d.seq; return [`${fmt(s[0])} ${PLSYM[d.kind]} ${d.k} = ${fmt(s[1])}, ${fmt(s[1])} ${PLSYM[d.kind]} ${d.k} = ${fmt(s[2])}, …`]; };

/* =================== rajah (var(--…) supaya ikut tema) =================== */
const plTx = (x, y, t, c = 'tx', sz = 18, a = 'middle', w = 700) => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" font-family="Space Grotesk, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
// sebaris kotak nombor; o = { blank:[i], hi:[i], ops:[teks], subs:[teks], c }
function plRowFig(vals, o = {}) {
  const n = vals.length, w = vals.some(v => String(typeof v === 'number' ? fmt(v) : v).length > 3) ? 64 : 54, gap = 14, top = o.ops ? 44 : 10;
  const Wd = n * w + (n - 1) * gap + 24, Hd = top + 52 + (o.subs ? 30 : 10);
  let s = '';
  vals.forEach((v, i) => {
    const x = 12 + i * (w + gap), bl = (o.blank || []).includes(i), hi = (o.hi || []).includes(i);
    const c = bl ? 'tr' : hi ? (o.c || 'gr') : 'bd';
    s += `<rect x="${x}" y="${top}" width="${w}" height="50" rx="11" style="fill:${bl || hi ? `color-mix(in srgb,var(--${bl ? 'tr' : o.c || 'gr'}) 16%,transparent)` : 'var(--surf)'};stroke:var(--${c})" stroke-width="2.2"${bl ? ' stroke-dasharray="6 4"' : ''}/>`;
    s += plTx(x + w / 2, top + 26, typeof v === 'number' ? fmt(v) : v, bl ? 'tr' : hi ? (o.c || 'gr') : 'tx', String(v).length > 4 ? 16 : 20);
    if (o.subs) s += plTx(x + w / 2, top + 70, o.subs[i], 'mu', 19, 'middle', 600);
  });
  (o.ops || []).forEach((t, i) => {
    if (!t) return;
    const a = 12 + i * (w + gap) + w / 2 + 6, b = a + w + gap - 12, m = (a + b) / 2;
    s += `<path d="M${a} ${top - 3} Q${m} ${top - 30} ${b} ${top - 3}" style="fill:none;stroke:var(--pu)" stroke-width="2.4" stroke-linecap="round"/>`;
    s += plTx(m, top - 26, t, 'pu', 14);
  });
  return `<svg viewBox="0 0 ${Wd} ${Hd}" role="img" aria-label="${esc(o.label || 'Senarai nombor')}" font-family="Inter, sans-serif">${s}</svg>`;
}
// segi tiga Pascal baris 0..R; o = { hide:[r,k], hi:[[r,k]…] }
function plPascalFig(R, o = {}) {
  const P = plPascal(R), dx = 46, dy = 42, Wd = (R + 1) * dx + 24, Hd = (R + 1) * dy + 18;
  let s = '';
  P.forEach((row, r) => row.forEach((v, k) => {
    const x = Wd / 2 + (k - r / 2) * dx, y = 30 + r * dy, hid = o.hide && o.hide[0] === r && o.hide[1] === k, hi = (o.hi || []).some(([a, b]) => a === r && b === k);
    s += `<circle cx="${+x.toFixed(1)}" cy="${y}" r="19" style="fill:${hid || hi ? `color-mix(in srgb,var(--${hid ? 'tr' : 'pu'}) 18%,transparent)` : 'var(--surf)'};stroke:var(--${hid ? 'tr' : hi ? 'pu' : k === 0 || k === r ? 'am' : 'bd'})" stroke-width="2"${hid ? ' stroke-dasharray="5 4"' : ''}/>`;
    s += plTx(x, y + 1, hid ? '?' : v, hid ? 'tr' : hi ? 'pu' : 'tx', v >= 100 ? 13 : v >= 10 ? 15 : 17);
  }));
  return `<svg viewBox="0 0 ${Wd} ${Hd}" role="img" aria-label="Pascal's Triangle" font-family="Inter, sans-serif">${s}</svg>`;
}
/* ---------- pola objek: batang mancis & titik ---------- */
const PLOBJ = {
  sq: { a: 3, b: 1, unit: 'matchsticks', nama: 'a row of squares made of matchsticks' },
  tri: { a: 2, b: 1, unit: 'matchsticks', nama: 'a row of triangles made of matchsticks' },
  dL: { a: 2, b: -1, unit: 'dots', nama: 'an L-shaped arrangement of dots' },
  dP: { a: 2, b: 2, unit: 'dots', nama: 'two rows of dots' },
  dSq: { sq: true, unit: 'dots', nama: 'a square arrangement of dots' },
  dTri: { trin: true, unit: 'dots', nama: 'a triangular arrangement of dots' }
};
const plObjN = (kind, n) => { const o = PLOBJ[kind]; return o.sq ? n * n : o.trin ? n * (n + 1) / 2 : o.a * n + o.b; };
const plStick = (p, q) => `<line x1="${+p[0].toFixed(1)}" y1="${+p[1].toFixed(1)}" x2="${+q[0].toFixed(1)}" y2="${+q[1].toFixed(1)}" style="stroke:var(--am)" stroke-width="4" stroke-linecap="round"/><circle cx="${+q[0].toFixed(1)}" cy="${+q[1].toFixed(1)}" r="3.6" style="fill:var(--rd)"/>`;
const plDot = (x, y, c = 'tr') => `<circle cx="${+x.toFixed(1)}" cy="${+y.toFixed(1)}" r="5.5" style="fill:var(--${c})"/>`;
// lukis satu rajah objek; pulangkan { s, w, h, cnt }
function plObjDraw(kind, n, x0, y0) {
  let s = '', cnt = 0;
  const u = 26, sh = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); s += plStick([p[0] + dx / L * 3, p[1] + dy / L * 3], [q[0] - dx / L * 3, q[1] - dy / L * 3]); cnt++; };
  if (kind === 'sq') {
    for (let i = 0; i < n; i++) { sh([x0 + i * u, y0], [x0 + (i + 1) * u, y0]); sh([x0 + i * u, y0 + u], [x0 + (i + 1) * u, y0 + u]); }
    for (let i = 0; i <= n; i++) sh([x0 + i * u, y0 + u], [x0 + i * u, y0]);
    return { s, w: n * u, h: u, cnt };
  }
  if (kind === 'tri') {
    const h = u * .866, B = j => [x0 + j * u, y0 + h], T = j => [x0 + u / 2 + j * u, y0], E = [];
    for (let i = 0; i < n; i++) {
      const t = i % 2 === 0 ? [B(i / 2), B(i / 2 + 1), T(i / 2)] : [T((i - 1) / 2), T((i + 1) / 2), B((i + 1) / 2)];
      [[0, 1], [1, 2], [2, 0]].forEach(([a, b]) => { const k = [t[a], t[b]].map(p => p.join(',')).sort().join('|'); if (!E.includes(k)) { E.push(k); sh(t[a], t[b]); } });
    }
    return { s, w: (Math.ceil(n / 2) + (n % 2 ? 0 : .5)) * u, h, cnt };
  }
  const g = 15;
  if (kind === 'dL') { for (let i = 0; i < n; i++) { s += plDot(x0, y0 + i * g); cnt++; } for (let i = 1; i < n; i++) { s += plDot(x0 + i * g, y0 + (n - 1) * g); cnt++; } return { s, w: (n - 1) * g, h: (n - 1) * g, cnt }; }
  if (kind === 'dP') { for (let i = 0; i <= n; i++) { s += plDot(x0 + i * g, y0, 'gr') + plDot(x0 + i * g, y0 + g, 'gr'); cnt += 2; } return { s, w: n * g, h: g, cnt }; }
  if (kind === 'dSq') { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { s += plDot(x0 + j * g, y0 + i * g, 'pk'); cnt++; } return { s, w: (n - 1) * g, h: (n - 1) * g, cnt }; }
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { s += plDot(x0 + (j - i / 2) * g + (n - 1) * g / 2, y0 + i * g, 'pu'); cnt++; }
  return { s, w: (n - 1) * g, h: (n - 1) * g, cnt };
}
function plObjFig(kind, ns) {
  ns = ns || [1, 2, 3];
  let x = 14, s = '', H = 0;
  const parts = ns.map(n => { const d = plObjDraw(kind, n, 0, 0); H = Math.max(H, d.h); return d; });
  parts.forEach((d, i) => {
    const pw = Math.max(d.w, 60), dd = plObjDraw(kind, ns[i], x + (pw - d.w) / 2, 12 + (H - d.h));
    s += dd.s + plTx(x + pw / 2, H + 42, `Diagram ${ns[i]}`, 'mu', 14, 'middle', 600);
    x += pw + 30;
  });
  return `<svg viewBox="0 0 ${Math.round(x - 16)} ${Math.round(H + 58)}" role="img" aria-label="Pola objek Rajah ${ns.join(', ')}" font-family="Inter, sans-serif">${s}</svg>`;
}

/* =================== data bersama =================== */
const PLBS1 = [
  ["Every row of Pascal's Triangle starts and ends with the number 1.", true, "The number at the end of every row of Pascal's Triangle is 1."],
  ["In Pascal's Triangle, every number is the product of the two numbers above it.", false, 'Every number is the SUM of the two numbers above it.'],
  ['The Fibonacci Number after 8 is 13.', true, 'The number before 8 is 5, so 5 + 8 = 13.'],
  ['All numbers ending with the digit 5 are even numbers.', false, 'A number ending with 5 cannot be divided by 2 exactly, so it is an odd number.'],
  ['The pattern of even numbers and odd numbers is add 2 to the previous number.', true, '2, 4, 6, … and 1, 3, 5, … both increase by 2.'],
  ['The sum of two odd numbers is an odd number.', false, 'Example: 3 + 5 = 8 is an even number.'],
  ['Fibonacci Numbers are obtained by adding the two previous numbers.', true, '0, 1, 1, 2, 3, 5, … : every number = the sum of the two previous numbers.'],
  ["The sums of the numbers in each row of Pascal's Triangle are 1, 2, 4, 8, 16, …", true, 'The sum of each row is multiplied by 2.']
];
const PLBS2 = [
  ['A sequence is a set of numbers or objects arranged according to a certain pattern.', true, 'That is the meaning of sequence.'],
  ['2, 5, 9, 11, … is a sequence.', false, 'The differences are 3, 4, 2 – they do not follow a fixed pattern.'],
  ['The pattern for the sequence 40, 36, 32, 28, … is subtract 4 from the previous number.', true, '40 − 4 = 36, 36 − 4 = 32, 32 − 4 = 28.'],
  ['The pattern for the sequence 3, 6, 12, 24, … is add 3 to the previous number.', false, '6 + 3 = 9, not 12. The pattern is multiply the previous number by 2.'],
  ['The next term of the sequence 81, 27, 9, … is 3.', true, 'Pattern: divide by 3, so 9 ÷ 3 = 3.'],
  ['A sequence cannot contain negative numbers.', false, 'Example: −8, −5, −2, 1, … is a sequence (add 3).'],
  ['Every number in a sequence is called a term.', true, 'The numbers in a sequence are called terms.'],
  ['1, 4, 7, 10, … and 10, 7, 4, 1, … have the same pattern.', false, 'The first sequence is add 3, the second sequence is subtract 3.']
];
const PLNAMA2 = ['Aina', 'Hafiz', 'Kumar', 'Mei Ling', 'Farah', 'Jason'];

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 1.1 Pola ---------- */
  huraiPola: [
    ({ ls }) => ({ q: `Describe the pattern for the following list of numbers: ${ls}` }),
    ({ ls }) => ({ q: `State the pattern rule for the numbers ${ls}` }),
    ({ ls }) => ({ q: `Observe the list of numbers ${ls} What is the pattern of this list of numbers?` }),
    ({ ls, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the pattern for ${ls} is "${wrong.toLowerCase()}". Is ${N} correct?` }, salah(N, ans, 'Check the relationship between each number and the previous number.')); }
  ],
  seterusnya: [
    ({ ls }) => ({ q: `State the next number for the pattern ${ls}` }),
    ({ ls }) => ({ q: `Based on the pattern ${ls} what is the next number?` }),
    ({ ls, n }) => ({ q: `The list of numbers ${ls} follows a pattern. Find number ${n + 1}.` }),
    ({ ls }) => ({ q: `Complete the pattern: ${ls.replace(', …', '')}, ___` })
  ],
  genap: [
    ({ jenis, a, b }) => ({ q: `List all the ${jenis} numbers between ${a} and ${b}.` }),
    ({ jenis, a, b }) => ({ q: `Write all the ${jenis} numbers greater than ${a} and less than ${b}.` }),
    ({ jenis, a, b }) => ({ q: `State the ${jenis} numbers between ${a} and ${b}.` })
  ],
  pilihGenap: [
    ({ jenis, ls }) => ({ q: `Which of the following numbers are ${jenis} numbers? ${ls}` }),
    ({ jenis, ls }) => ({ q: `Circle all the ${jenis} numbers: ${ls}` }),
    ({ jenis, ls }) => ({ q: `Identify the ${jenis} numbers in the list ${ls}` })
  ],
  pascal: [
    () => ({ q: "The diagram below shows part of Pascal's Triangle. Find the number represented by ?." }),
    () => ({ q: "Complete Pascal's Triangle below by finding the value of ?." }),
    () => ({ q: "Based on the pattern of Pascal's Triangle below, what is the hidden number?" }),
    ({ wrongV, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the number ? in Pascal's Triangle below is ${wrongV}. Is ${N} correct?` }, salah(N, ans, `${N} multiplied the two numbers above it. They should be added.`)); }
  ],
  fibo: [
    ({ ls }) => ({ q: `Complete the following Fibonacci Numbers: ${ls}` }),
    ({ ls }) => ({ q: `The following list is Fibonacci Numbers. Find the missing number: ${ls}` }),
    ({ ls }) => ({ q: `Fill in the blank in the Fibonacci pattern ${ls}` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `State whether the following statement is true or false: "${s}"`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => ({ q: `True or false? ${s}`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => { const N = vnama(); return { q: `${N} says, "${s}" Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; }
  ],
  polaObjek: [
    ({ nama, unit, m }) => ({ q: `The diagram below shows a pattern of ${nama}. How many ${unit} are there in Diagram ${m}?` }),
    ({ unit, m }) => ({ q: `Observe the pattern below. Calculate the number of ${unit} needed for Diagram ${m}.` }),
    ({ unit, m }) => ({ q: `The pattern below continues. State the number of ${unit} in Diagram ${m}.` }),
    ({ nama, unit, m }) => ({ q: `Diagrams 1, 2 and 3 show ${nama}. If this pattern continues, how many ${unit} are there in Diagram ${m}?` })
  ],
  pascalJum: [
    ({ ls }) => ({ q: `Calculate the sum of all the numbers in the row of Pascal's Triangle that starts with ${ls}` }),
    ({ ls }) => ({ q: `A row of Pascal's Triangle starts with ${ls} Find the sum of all the numbers in that row.` }),
    ({ ls }) => ({ q: `What is the sum of the numbers in the row of Pascal's Triangle that starts with ${ls}?` })
  ],
  pascalBaris: [
    ({ row }) => ({ q: `A row of Pascal's Triangle is ${row}. Write the next row.` }),
    ({ row }) => ({ q: `Given the row of Pascal's Triangle ${row}. What is the row below it?` }),
    ({ row }) => ({ q: `Complete the next row of Pascal's Triangle after the row ${row}.` })
  ],
  polaBeza: [
    ({ ls }) => ({ q: `The list of numbers ${ls} has a pattern. Find the next two numbers.` }),
    ({ ls }) => ({ q: `Observe the differences between the numbers in ${ls} Write the next two numbers.` }),
    ({ ls }) => ({ q: `State the next two numbers for the pattern ${ls}` })
  ],
  k11: [
    ({ a, b, m, val, list }) => ({ q: `A pattern starts with ${a} and ${b}. Each following number is the sum of the two previous numbers. Find number ${m} in this pattern.`, ans: `${val}`, work: [`Add the two previous numbers: ${list}`, `Number ${m} = ${val}`] }),
    ({ S, o1, o2, o3 }) => ({ q: `The sum of three consecutive odd numbers is ${S}. Find the three numbers.`, ans: `${o1}, ${o2} and ${o3}`, work: ['Consecutive odd numbers differ by 2. Middle number = sum ÷ 3.', `Middle number = ${S} ÷ 3 = ${o2}`, `The numbers: ${o2} − 2 = ${o1}, ${o2} and ${o2} + 2 = ${o3}`] }),
    ({ row, nx, nx2, js }) => ({ q: `A row of Pascal's Triangle is ${row}. Write the next two rows and calculate the sum of the numbers in the last row.`, ans: `${nx}; ${nx2}; sum = ${js}`, work: ['Every number = the sum of the two numbers above it, the ends = 1.', `Next row: ${nx}`, `The following row: ${nx2}`, `Sum = ${js}`] }),
    ({ c0, m2, val2, lst }) => ({ q: `A pattern of squares is made of matchsticks: Diagram 1 has ${c0} matchsticks and each following diagram needs 3 more matchsticks. How many matchsticks are there in Diagram ${m2}?`, ans: `${val2} matchsticks`, work: ['Pattern: add 3 to the previous number.', lst, `Diagram ${m2} = ${val2} matchsticks`] }),
    ({ E, e1, e2, e3, e4 }) => ({ q: `The sum of four consecutive even numbers is ${E}. Find the largest even number.`, ans: `${e4}`, work: ['Consecutive even numbers differ by 2: x, x + 2, x + 4, x + 6.', `4x + 12 = ${E} → x = ${e1}`, `Numbers: ${e1}, ${e2}, ${e3}, ${e4}. Largest = ${e4}`] })
  ],

  /* ---------- 1.2 Jujukan ---------- */
  kenalJuj: [
    ({ ls }) => ({ q: `Determine whether ${ls.replace(', …', '')} is a sequence. Give a reason.` }),
    ({ ls }) => ({ q: `Is the set of numbers ${ls.replace(', …', '')} a sequence? Explain.` }),
    ({ ls }) => ({ q: `The set of numbers ${ls.replace(', …', '')}. Does this set of numbers follow a pattern?` }),
    ({ ls, isSeq, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says ${ls.replace(', …', '')} ${isSeq ? 'is not' : 'is'} a sequence. Is ${N} correct?` }, salah(N, ans, isSeq ? 'All the terms follow the same pattern.' : 'The pattern between the terms is not fixed.')); }
  ],
  lengkap: [
    ({ ls }) => ({ q: `Complete the following sequence: ${ls}` }),
    ({ ls }) => ({ q: `Fill in the blanks in the sequence ${ls}` }),
    ({ ls }) => ({ q: `Find the missing terms in the sequence ${ls}` }),
    ({ ls }) => ({ q: `The sequence ${ls} has two blanks. State the numbers.` })
  ],
  perkataan: [
    ({ ls }) => ({ q: `Describe the pattern of the sequence ${ls} in words.` }),
    ({ ls }) => ({ q: `Explain the pattern for the sequence ${ls} using words.` }),
    ({ ls }) => ({ q: `Write the pattern of the sequence ${ls} in words.` }),
    ({ ls, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} describes the pattern of the sequence ${ls} as "${wrong.toLowerCase()}". Is ${N} correct?` }, salah(N, ans, 'Compare each term with the previous term.')); }
  ],
  duaLagi: [
    ({ ls }) => ({ q: `Write the next two terms for the sequence ${ls}` }),
    ({ ls }) => ({ q: `Extend the sequence ${ls} by two more terms.` }),
    ({ ls }) => ({ q: `The sequence ${ls} continues according to its pattern. State the next two terms.` }),
    ({ ls, d1, d2 }) => { const N = vnama(); return { q: `${N} says the next two terms for the sequence ${ls} are ${d1} and ${d2}. Is ${N} correct?` }; }
  ],
  lengkapTengah: [
    ({ ls }) => ({ q: `The sequence ${ls} has a pattern of adding or subtracting the same number. Complete the sequence.` }),
    ({ ls }) => ({ q: `The terms of the sequence ${ls} differ by the same number. Find the missing numbers.` }),
    ({ ls }) => ({ q: `Complete the sequence ${ls} and describe its pattern.` })
  ],
  jujObjek: [
    ({ nama, unit }) => ({ q: `The diagram below shows ${nama}. Write the sequence for the number of ${unit} for the first four diagrams and describe its pattern.` }),
    ({ unit }) => ({ q: `The number of ${unit} in the diagram below forms a sequence. Write the first four terms and describe its pattern.` }),
    ({ nama, unit }) => ({ q: `Based on ${nama} below, form the sequence for the number of ${unit} (four terms) and state its pattern.` })
  ],
  k12: [
    ({ a, b, x, y, d }) => ({ q: `The sequence ${a}, p, q, ${b}, … has a pattern of adding the same number. Find the values of p and q.`, ans: `p = ${x}, q = ${y}`, work: [`From ${a} to ${b} there are 3 steps: difference = (${b} − ${a}) ÷ 3 = ${d}`, `p = ${a} + ${d} = ${x}`, `q = ${x} + ${d} = ${y}`] }),
    ({ H, k, v, lst }) => ({ q: `A ball is dropped from a height of ${H} cm. After each bounce, the height of the ball becomes half of the previous height. What is the height of the ball after bounce ${k}?`, ans: `${v} cm`, work: ['Pattern: divide the previous height by 2.', lst, `After bounce ${k}: ${v} cm`] }),
    ({ N, s0, d2, X, w, lst2 }) => ({ q: `${N} saves RM${s0} in the first week. Every week, he adds RM${d2} to his savings. In which week will his total savings be RM${X}?`, ans: `Week ${w}`, work: [`Sequence of total savings: ${lst2}`, `Pattern: add ${d2} to the previous number.`, `RM${X} is reached in week ${w}.`] }),
    ({ a0, r, c, b2 }) => ({ q: `The sequence ${a0}, ${b2}, x, ${c * r}, … has a pattern of multiplying the previous number by the same number. Find the value of x and the next term after ${c * r}.`, ans: `x = ${c}; next term = ${c * r * r}`, work: [`Pattern: ${b2} ÷ ${a0} = ${r}, that is, multiply the previous number by ${r}.`, `x = ${b2} × ${r} = ${c}`, `Next term = ${c * r} × ${r} = ${c * r * r}`] })
  ],

  /* ---------- 1.3 Pola dan Jujukan ---------- */
  sebutTn: [
    ({ e, k }) => ({ q: `Given ${e}. Find ${plT(k)}.` }),
    ({ e, k }) => ({ q: `The nth term of a sequence is ${e}. Calculate the ${k}th term.` }),
    ({ e, k }) => ({ q: `If ${e}, what is the value of the ${k}th term?` }),
    ({ e, k, wrongV, ans }) => { const N = vnama(); return Object.assign({ q: `Given ${e}. ${N} says ${plT(k)} = ${wrongV}. Is ${N} correct?` }, salah(N, ans, 'Substitute n with the position number in the expression and calculate carefully.')); }
  ],
  nyata: [
    ({ ls, k1, k2 }) => ({ q: `For the sequence ${ls} state ${plT(k1)} and ${plT(k2)}.` }),
    ({ ls, k1, k2 }) => ({ q: `The sequence ${ls} Write the values of the ${k1}th term and the ${k2}th term.` }),
    ({ ls, k1, k2 }) => ({ q: `From the sequence ${ls} identify ${plT(k1)} and ${plT(k2)}.` })
  ],
  cariTn: [
    ({ ls }) => ({ q: `Determine the algebraic expression for the nth term, Tₙ, for the sequence ${ls}` }),
    ({ ls }) => ({ q: `Find Tₙ for the sequence ${ls}` }),
    ({ ls }) => ({ q: `Write the pattern of the sequence ${ls} in the form of an algebraic expression Tₙ.` }),
    ({ ls, wrongE, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the nth term for the sequence ${ls} is ${wrongE}. Is ${N} correct?` }, salah(N, ans, `Check the expression with the first term: substitute n = 1.`)); }
  ],
  tulis4: [
    ({ e }) => ({ q: `Write the first four terms for the sequence with ${e}.` }),
    ({ e }) => ({ q: `Given ${e}. List T₁, T₂, T₃ and T₄.` }),
    ({ e }) => ({ q: `Form the first four terms of the sequence if the nth term is ${e}.` })
  ],
  cariN: [
    ({ e, v }) => ({ q: `Given ${e}. Which term has the value ${fmt(v)}?` }),
    ({ e, v }) => ({ q: `The nth term of a sequence is ${e}. Find the value of n when Tₙ = ${fmt(v)}.` }),
    ({ e, v }) => ({ q: `If ${e}, determine the position of the term with the value ${fmt(v)}.` }),
    ({ ls, v }) => ({ q: `${fmt(v)} is a term in the sequence ${ls} Which term is ${fmt(v)}?` })
  ],
  adakah: [
    ({ e, v }) => ({ q: `Given ${e}. Is ${fmt(v)} a term in this sequence? Show your working.` }),
    ({ e, v }) => ({ q: `Determine whether ${fmt(v)} is a term of the sequence ${e}.` }),
    ({ ls, v }) => ({ q: `Is ${fmt(v)} a term in the sequence ${ls}? Give a reason.` })
  ],
  tnObjek: [
    ({ nama, unit }) => ({ q: `The diagram below shows ${nama}. Find the algebraic expression Tₙ for the number of ${unit} in Diagram n.` }),
    ({ unit }) => ({ q: `Based on the pattern below, determine Tₙ, that is, the number of ${unit} in Diagram n.` }),
    ({ unit, m }) => ({ q: `Form the algebraic expression Tₙ for the number of ${unit} in the pattern below, then find the number of ${unit} in Diagram ${m}.` })
  ],
  k13: [
    ({ c1, d, k, ck, X, nX }) => ({ q: `In a hall, the first row has ${c1} chairs and each following row has ${d} more chairs than the previous row. (a) Write Tₙ for the number of chairs in the nth row. (b) How many chairs are there in row ${k}? (c) Which row has ${X} chairs?`, ans: `(a) ${plTn(d, c1 - d)} (b) ${ck} chairs (c) Row ${nX}`, work: [`Sequence: ${plLs(plArit(c1, d, 4))} → difference ${d}`, `(a) ${plTn(d, c1 - d)}`, `(b) ${plT(k)} = ${plGanti(d, c1 - d, k)} = ${ck}`, `(c) ${plTnE(d, c1 - d)} = ${X} → n = ${nX}`] }),
    ({ a, b, c, e, n, v }) => ({ q: `Two sequences have the nth terms Tₙ = ${plTnE(a, b)} and Uₙ = ${plTnE(c, e)}. At which term do both sequences have the same value? State the value.`, ans: `Term ${n}, its value is ${v}`, work: [`${plTnE(a, b)} = ${plTnE(c, e)}`, `${fmt(b - e)} = ${c - a}n → n = ${n}`, `${plT(n)} = ${plGanti(a, b, n)} = ${v}`] }),
    ({ M, nmax, sisa }) => ({ q: `A row of squares is made of matchsticks following the pattern Tₙ = 3n + 1 (n is the number of squares). Sani has ${M} matchsticks. What is the largest number of squares that can be made and how many matchsticks are left?`, ans: `${nmax} squares, ${sisa} matchsticks left`, work: [`3n + 1 ≤ ${M} → 3n ≤ ${M - 1} → n ≤ ${(Math.round((M - 1) / 3 * 100) / 100)}`, `Largest number of squares = ${nmax}`, `Matchsticks used = 3(${nmax}) + 1 = ${3 * nmax + 1}; left = ${M} − ${3 * nmax + 1} = ${sisa}`] }),
    ({ f, h, jam, kos, B, jB }) => ({ q: `The rental of a bicycle is RM${f} for the first hour and RM${h} for every additional hour. (a) Write Tₙ for the payment for n hours. (b) Calculate the payment for ${jam} hours. (c) For how many hours was the bicycle rented if the payment is RM${B}?`, ans: `(a) ${plTn(h, f - h)} (b) RM${kos} (c) ${jB} hours`, work: [`Sequence of payments: ${plLs(plArit(f, h, 4))} → difference ${h}`, `(a) ${plTn(h, f - h)}`, `(b) ${plT(jam)} = ${plGanti(h, f - h, jam)} = ${kos}`, `(c) ${plTnE(h, f - h)} = ${B} → n = ${jB}`] })
  ]
};

/* =================== pembina soalan (r = plRG atau plRW) =================== */
const PL = {};
/* ---------- 1.1 ---------- */
PL.huraiPola = (r, kind) => {
  const d = plSeq(r, kind), ls = plLs(d.seq);
  return GEN_LQ('huraiPola', { ls, wrong: plWrongDesc(d), ans: d.desc, work: plOpW(d).concat([d.desc + '.']) }, { fig: plRowFig(d.seq.concat(['…']), { label: 'Number patterns' }), figAns: plRowFig(d.seq, { ops: d.seq.slice(1).map(() => PLSYM[d.kind] + d.k) }) });
};
PL.seterusnya = (r, kind) => {
  const d = plSeq(r, kind), ls = plLs(d.seq);
  return GEN_LQ('seterusnya', { ls, n: d.seq.length, ans: fmt(d.next), work: [d.desc + '.', `${fmt(d.seq[d.seq.length - 1])} ${PLSYM[d.kind]} ${d.k} = ${fmt(d.next)}`] }, { figAns: plRowFig(d.seq.concat([d.next]), { ops: d.seq.map(() => PLSYM[d.kind] + d.k), hi: [d.seq.length] }) });
};
PL.genap = (r, k) => {
  const jenis = (k == null ? r.f() < .5 : k % 2 === 0) ? 'even' : 'odd';
  const a = r.i(11, 380), b = a + r.i(7, 11), list = [];
  for (let v = a + 1; v < b; v++) if ((v % 2 === 0) === (jenis === 'even')) list.push(v);
  return GEN_LQ('genap', { jenis, a, b, ans: list.join(', '), work: [`${jenis === 'even' ? 'Even' : 'Odd'} numbers ${jenis === 'even' ? 'end with 0, 2, 4, 6 or 8' : 'end with 1, 3, 5, 7 or 9'}.`, `Pattern: add 2 → ${list.join(', ')}`] });
};
PL.pilihGenap = (r, k) => {
  const jenis = (k == null ? r.f() < .5 : k % 2 === 0) ? 'even' : 'odd';
  let nums, ok;
  do { nums = Array.from({ length: 6 }, () => r.i(10, 999)); ok = nums.filter(v => (v % 2 === 0) === (jenis === 'even')); } while (ok.length < 2 || ok.length > 4 || new Set(nums).size < 6);
  return GEN_LQ('pilihGenap', { jenis, ls: nums.join(', '), ans: ok.join(', '), work: [`Check the last digit of each number.`, `${jenis === 'even' ? 'Even' : 'Odd'} numbers: ${ok.join(', ')}`] });
};
PL.pascal = r => {
  const R = r.i(4, 7), rr = r.i(3, R), kk = r.i(1, rr - 1), P = plPascal(R), v = P[rr][kk], a = P[rr - 1][kk - 1], b = P[rr - 1][kk];
  return GEN_LQ('pascal', { wrongV: a * b === v ? a * b + 1 : a * b, ans: `${v}`, work: [`Number ? = the sum of the two numbers above it.`, `? = ${a} + ${b} = ${v}`] }, { fig: plPascalFig(R, { hide: [rr, kk], hi: [[rr - 1, kk - 1], [rr - 1, kk]] }) });
};
PL.fibo = r => {
  const F = plFib(0, 1, 16), st = r.i(0, 7), len = 7, seg = F.slice(st, st + len);
  let i1 = r.i(2, len - 1), i2;
  do i2 = r.i(2, len - 1); while (i2 === i1 || Math.abs(i2 - i1) < 2);
  if (i1 > i2) [i1, i2] = [i2, i1];
  const shown = seg.map((v, i) => (i === i1 || i === i2 ? '___' : v));
  return GEN_LQ('fibo', { ls: plLs(shown), ans: `${seg[i1]} and ${seg[i2]}`, work: ['Every number = the sum of the two previous numbers.', `${seg[i1 - 2]} + ${seg[i1 - 1]} = ${seg[i1]}`, `${seg[i2 - 2]} + ${seg[i2 - 1]} = ${seg[i2]}`] }, { figAns: plRowFig(seg, { hi: [i1, i2] }) });
};
PL.bs = (r, list, k) => { const [s, ok, why] = k == null ? r.p(list) : list[k % list.length]; return GEN_LQ('bs', { s, ok, work: [why] }); };
PL.polaObjek = (r, kind) => {
  kind = kind || r.p(['sq', 'tri', 'dL', 'dP', 'dSq', 'dTri']);
  const o = PLOBJ[kind], m = r.i(4, 6), c = [1, 2, 3, 4, 5, 6].map(n => plObjN(kind, n)), dif = c.slice(1).map((v, i) => v - c[i]);
  const constD = dif.every(x => x === dif[0]);
  const work = [`Number of ${o.unit}: ${c.slice(0, 3).join(', ')}, …`, constD ? `Pattern: add ${dif[0]} to the previous number.` : `Differences: ${dif.slice(0, 2).join(', ')}, … (the difference increases by ${dif[1] - dif[0]})`, `Continue: ${c.slice(0, m).join(', ')}`, `Diagram ${m} = ${c[m - 1]} ${o.unit}`];
  return GEN_LQ('polaObjek', { nama: o.nama, unit: o.unit, m, ans: `${c[m - 1]} ${o.unit}`, work }, { fig: plObjFig(kind) });
};
PL.pascalJum = r => {
  const R = r.i(5, 10), row = plPascal(R)[R], js = plSum(row);
  if (r.f() < .5) return GEN_LQ('pascalJum', { ls: `1, ${R}, …`, ans: `${js}`, work: [`The row: ${row.join(', ')}`, `Sum = ${row.join(' + ')} = ${js}`, `(The sum of a row is multiplied by 2 each time: 1, 2, 4, 8, …)`] });
  const pr = plPascal(R - 1)[R - 1];
  return GEN_LQ('pascalBaris', { row: pr.join(', '), ans: row.join(', '), work: ['The ends of the row = 1.', 'Other numbers = the sum of the two numbers above it: ' + pr.slice(1).map((v, i) => `${pr[i]} + ${v} = ${pr[i] + v}`).join(', ')] });
};
PL.polaBeza = r => {
  let a, d0, s, L;
  do { a = r.i(1, 20); d0 = r.i(1, 5); s = r.p([1, 2, 3]); L = Array.from({ length: 7 }, (_, i) => a + i * d0 + s * i * (i - 1) / 2); } while (L[2] === L[0] + L[1]);
  const show = L.slice(0, 5), dif = L.slice(1).map((v, i) => v - L[i]);
  return GEN_LQ('polaBeza', { ls: plLs(show), ans: `${L[5]} and ${L[6]}`, work: [`Differences: ${dif.slice(0, 4).join(', ')} → the difference increases by ${s} each time.`, `Next differences: ${dif[4]} and ${dif[5]}`, `${L[4]} + ${dif[4]} = ${L[5]}, ${L[5]} + ${dif[5]} = ${L[6]}`] }, { fig: plRowFig(show.concat(['?', '?']), { blank: [5, 6] }) });
};
PL.k11 = r => {
  const a = r.i(1, 6), b = r.i(a + 1, a + 6), m = r.i(7, 9), FL = plFib(a, b, m);
  const o2 = 2 * r.i(5, 40) + 1, S = 3 * o2;
  const R = r.i(4, 7), PR = plPascal(R + 2);
  const c0 = 4, mm = r.i(8, 15), cl = plArit(4, 3, mm);
  const e1 = 2 * r.i(3, 30), E = 4 * e1 + 12;
  return GEN_LQ('k11', { a, b, m, val: FL[m - 1], list: FL.join(', '), S, o1: o2 - 2, o2, o3: o2 + 2, row: PR[R].join(', '), nx: PR[R + 1].join(', '), nx2: PR[R + 2].join(', '), js: plSum(PR[R + 2]), c0, m2: mm, val2: cl[mm - 1], lst: cl.join(', '), E, e1, e2: e1 + 2, e3: e1 + 4, e4: e1 + 6 });
};
/* ---------- 1.2 ---------- */
// data: jujukan (ya) atau set nombor tanpa pola tetap (tidak)
function plKenal(r, yes) {
  if (yes) { const d = plSeq(r, r.p(['add', 'sub', 'mul', 'div', 'add']), 5); return { seq: d.seq, yes, d }; }
  let seq, ok;
  do {
    const a = r.i(1, 30), k = r.i(2, 9), j = r.i(1, 3), e = r.n(-3, 3);
    seq = plArit(a, k, 5); seq[j] += e;
    const df = seq.slice(1).map((v, i) => v - seq[i]), d2 = df.slice(1).map((v, i) => v - df[i]);
    const ratio = seq.slice(1).every((v, i) => v * seq[0] === seq[1] * seq[i]);
    ok = !df.every(x => x === df[0]) && !d2.every(x => x === d2[0]) && !ratio && seq.every(v => v > 0) && !(seq[2] === seq[0] + seq[1] && seq[3] === seq[1] + seq[2]);
  } while (!ok);
  return { seq, yes };
}
PL.kenalJuj = (r, yes) => {
  yes = yes == null ? r.f() < .5 : yes;
  const K = plKenal(r, yes), seq = K.seq;
  let ans, work;
  if (yes) { ans = `Yes, a sequence. Pattern: ${K.d.desc.toLowerCase()}`; work = plOpW(K.d).concat(['All the terms follow the same pattern.']); }
  else {
    const df = seq.slice(1).map((v, i) => v - seq[i]);
    ans = 'Not a sequence, because there is no fixed pattern';
    work = [`Differences: ${df.map(fmt).join(', ')} – not the same.`, 'There is no fixed pattern of addition, subtraction, multiplication or division.'];
  }
  return GEN_LQ('kenalJuj', { ls: plLs(seq), isSeq: yes, ans, work });
};
PL.lengkap = (r, kind) => {
  kind = kind || r.p(['add', 'sub', 'mul', 'div']);
  const geo = kind === 'mul' || kind === 'div', d = plSeq(r, kind, geo ? 5 : 6), seq = d.seq.concat([d.next]).slice(0, geo ? 5 : 6);
  const [b1, b2] = r.p(geo ? [[2, 4], [3, 4], [1, 4]] : [[2, 5], [1, 4], [2, 4], [3, 5]]), len = seq.length;
  const show = seq.map((v, i) => (i === b1 || i === b2 ? '___' : v));
  return GEN_LQ('lengkap', { ls: plLs(show, false), ans: `${fmt(seq[b1])} and ${fmt(seq[b2])}`, work: [`Pattern: ${d.desc.toLowerCase()}.`, `${fmt(seq[b1 - 1])} ${PLSYM[d.kind]} ${d.k} = ${fmt(seq[b1])}`, `${fmt(seq[b2 - 1])} ${PLSYM[d.kind]} ${d.k} = ${fmt(seq[b2])}`] }, { fig: plRowFig(seq.map((v, i) => (i === b1 || i === b2 ? '?' : v)), { blank: [b1, b2] }), figAns: plRowFig(seq, { hi: [b1, b2], ops: seq.slice(1).map(() => PLSYM[d.kind] + d.k) }) });
};
PL.perkataan = (r, kind) => {
  const d = plSeq(r, kind, 5, true), ls = plLs(d.seq);
  return GEN_LQ('perkataan', { ls, wrong: plWrongDesc(d), ans: d.desc, work: plOpW(d).concat([d.desc + '.']) }, { figAns: plRowFig(d.seq, { ops: d.seq.slice(1).map(() => PLSYM[d.kind] + d.k) }) });
};
PL.duaLagi = (r, kind) => {
  const d = plSeq(r, kind || r.p(['add', 'sub', 'add', 'mul']), 4, true);
  const n2 = d.kind === 'add' ? d.next + d.k : d.kind === 'sub' ? d.next - d.k : d.kind === 'mul' ? d.next * d.k : d.next / d.k;
  const ans = `${fmt(d.next)} and ${fmt(n2)}`, last = d.seq[d.seq.length - 1];
  const v = vq('duaLagi', { ls: plLs(d.seq), d1: fmt(d.next), d2: fmt(n2 + (d.kind === 'mul' ? d.k : d.kind === 'sub' ? -1 : 1)) });
  const work = [`Pattern: ${d.desc.toLowerCase()}.`, `${fmt(last)} ${PLSYM[d.kind]} ${d.k} = ${fmt(d.next)}`, `${fmt(d.next)} ${PLSYM[d.kind]} ${d.k} = ${fmt(n2)}`];
  const isN = v.q.includes('correct?');
  return { q: v.q, ans: isN ? `Not correct. The correct answer: ${ans}` : ans, work, figAns: plRowFig(d.seq.concat([d.next, n2]), { hi: [d.seq.length, d.seq.length + 1], ops: d.seq.concat([d.next]).map(() => PLSYM[d.kind] + d.k) }) };
};
PL.lengkapTengah = r => {
  let a, d; do { a = r.i(-10, 40); d = r.n(-9, 12); } while (Math.abs(d) < 2 || a + 4 * d < -20);
  const s = plArit(a, d, 5), show = s.map((v, i) => (i % 2 ? '___' : v));
  const op = d > 0 ? PLOP.add(d) : PLOP.sub(-d);
  return GEN_LQ('lengkapTengah', { ls: plLs(show, false), ans: `${fmt(s[1])} and ${fmt(s[3])}; ${op.toLowerCase()}`, work: [`From ${fmt(s[0])} to ${fmt(s[2])} there are 2 steps: (${fmt(s[2])} − ${par(s[0])}) ÷ 2 = ${fmt(d)}`, `${fmt(s[0])} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${fmt(s[1])}, ${fmt(s[2])} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${fmt(s[3])}`, `Pattern: ${op.toLowerCase()}.`] }, { fig: plRowFig(s.map((v, i) => (i % 2 ? '?' : v)), { blank: [1, 3] }) });
};
PL.jujObjek = (r, kind) => {
  kind = kind || r.p(['sq', 'tri', 'dL', 'dP']);
  const o = PLOBJ[kind], c = [1, 2, 3, 4].map(n => plObjN(kind, n));
  return GEN_LQ('jujObjek', { nama: o.nama, unit: o.unit, ans: `${c.join(', ')}; ${PLOP.add(o.a).toLowerCase()}`, work: [`Count: Diagram 1 = ${c[0]}, Diagram 2 = ${c[1]}, Diagram 3 = ${c[2]}.`, `Difference = ${o.a}, so Diagram 4 = ${c[2]} + ${o.a} = ${c[3]}.`, `Pattern: ${PLOP.add(o.a).toLowerCase()}.`] }, { fig: plObjFig(kind) });
};
PL.k12 = r => {
  const a = r.i(2, 30), d = r.i(2, 15), x = a + d, y = a + 2 * d, b = a + 3 * d;
  const H = r.p([64, 128, 96, 160, 192, 320, 256]), k = r.i(3, 5), hs = plGeom(H, .5, k + 1);
  const ok = Number.isInteger(hs[k]) ? k : 3;
  const N = r.p(PLNAMA2), s0 = r.i(5, 20), dd = r.i(2, 6), w = r.i(6, 12), sv_ = plArit(s0, dd, w);
  const rr = r.p([2, 3]), a0 = r.i(1, rr === 2 ? 6 : 3), b2 = a0 * rr, c = b2 * rr;
  return GEN_LQ('k12', { a, b, x, y, d, H, k: ok, v: hs[ok], lst: plGeom(H, .5, ok + 1).map(v => `${v}`).join(' → '), N, s0, d2: dd, X: sv_[w - 1], w, lst2: sv_.map(v => `RM${v}`).join(', '), a0, r: rr, c, b2 });
};
/* ---------- 1.3 ---------- */
const plAB = (r, neg) => {
  let a, b;
  do { a = neg && r.f() < .25 ? -r.i(2, 6) : r.i(2, 9); b = a < 0 ? r.i(40, 90) : r.i(-9, 12); } while (a + b === 0 || (a < 0 && a * 12 + b < -20));
  return [a, b];
};
PL.sebutTn = r => {
  const [a, b] = plAB(r, true), k = r.i(a < 0 ? 6 : 8, a < 0 ? 15 : 40), v = a * k + b;
  const wrongV = a * k + b + (r.f() < .5 ? a : -a);
  return GEN_LQ('sebutTn', { e: plTn(a, b), k, wrongV: fmt(wrongV), ans: fmt(v), work: [`Substitute n = ${k}.`, `${plT(k)} = ${plGanti(a, b, k)}`, `= ${fmt(v)}`] });
};
PL.nyata = r => {
  const d = plSeq(r, r.p(['add', 'sub', 'mul']), 5), k1 = r.i(1, 3), k2 = r.i(k1 + 1, d.seq.length);
  return GEN_LQ('nyata', { ls: plLs(d.seq), k1, k2, ans: `${plT(k1)} = ${fmt(d.seq[k1 - 1])}, ${plT(k2)} = ${fmt(d.seq[k2 - 1])}`, work: [`T₁ is the first term, T₂ the second term, and so on.`, `${plT(k1)} = the ${k1}th term = ${fmt(d.seq[k1 - 1])}`, `${plT(k2)} = the ${k2}th term = ${fmt(d.seq[k2 - 1])}`] }, { fig: plRowFig(d.seq, { subs: d.seq.map((_, i) => plT(i + 1)) }) });
};
PL.cariTn = r => {
  const [a, b] = plAB(r, true), s = [1, 2, 3, 4].map(n => a * n + b);
  const wrongE = r.f() < .5 ? plTn(a, 0) : plTn(a, s[0]);
  return GEN_LQ('cariTn', { ls: plLs(s), wrongE, ans: plTn(a, b), work: [`Common difference = ${fmt(s[1])} − ${par(s[0])} = ${fmt(a)}, so there is ${plTnE(a, 0)}.`, `Compare: ${plTnE(a, 0)} = ${[1, 2, 3, 4].map(n => fmt(a * n)).join(', ')}; Tₙ − (${plTnE(a, 0)}) = ${fmt(b)}`, plTn(a, b), `Check: T₁ = ${plGanti(a, b, 1)} = ${fmt(s[0])} ✓`] });
};
PL.tulis4 = r => {
  const [a, b] = plAB(r, true), s = [1, 2, 3, 4].map(n => a * n + b);
  return GEN_LQ('tulis4', { e: plTn(a, b), ans: s.map(fmt).join(', '), work: [1, 2, 3, 4].map(n => `${plT(n)} = ${plGanti(a, b, n)} = ${fmt(s[n - 1])}`) });
};
PL.cariN = r => {
  const [a, b] = plAB(r, false), n = r.i(6, 45), v = a * n + b, s = [1, 2, 3, 4].map(k => a * k + b);
  return GEN_LQ('cariN', { e: plTn(a, b), v, ls: plLs(s), ans: `n = ${n} (term ${n})`, work: [`Tₙ = ${plTnE(a, b)}`, `${plTnE(a, b)} = ${fmt(v)}`, `${fmt(a)}n = ${fmt(v - b)}`, `n = ${fmt(v - b)} ÷ ${a} = ${n}`] });
};
PL.adakah = (r, yes) => {
  yes = yes == null ? r.f() < .5 : yes;
  const [a, b] = plAB(r, false), n = r.i(8, 40), v = yes ? a * n + b : a * n + b + r.i(1, a - 1), s = [1, 2, 3, 4].map(k => a * k + b);
  const q = (v - b) / a, qs = Number.isInteger(q) ? `${q}` : `${Math.round(q * 100) / 100}`;
  return GEN_LQ('adakah', { e: plTn(a, b), v, ls: plLs(s), ans: yes ? `Yes, ${fmt(v)} is term ${n}` : `No, because n is not a whole number`, work: [`${plTnE(a, b)} = ${fmt(v)}`, `${fmt(a)}n = ${fmt(v - b)}`, `n = ${fmt(v - b)} ÷ ${a} = ${Number.isInteger(q) ? qs : `${qs}…`}`, yes ? 'n is a positive whole number, so yes.' : 'n is not a whole number, so it is not a term.'] });
};
PL.tnObjek = (r, kind) => {
  kind = kind || r.p(['sq', 'tri', 'dL', 'dP']);
  const o = PLOBJ[kind], c = [1, 2, 3].map(n => plObjN(kind, n)), m = r.i(10, 30);
  const v = vq('tnObjek', { nama: o.nama, unit: o.unit, m });
  const withM = v.q.includes(`Diagram ${m}`);
  const work = [`Sequence: ${c.join(', ')}, … → difference ${o.a}`, `${plTnE(o.a, 0)}: ${[1, 2, 3].map(n => o.a * n).join(', ')} → ${o.b > 0 ? 'add' : 'subtract'} ${Math.abs(o.b)}`, plTn(o.a, o.b)].concat(withM ? [`${plT(m)} = ${plGanti(o.a, o.b, m)} = ${o.a * m + o.b}`] : []);
  return { q: v.q, ans: plTn(o.a, o.b) + (withM ? `; Diagram ${m}: ${o.a * m + o.b} ${o.unit}` : ''), work, fig: plObjFig(kind) };
};
PL.k13 = r => {
  const c1 = r.i(8, 20), d = r.i(2, 5), k = r.i(12, 30), nX = r.i(6, 25);
  let a, b, c, e, n; do { a = r.i(2, 6); c = r.i(a + 1, a + 5); n = r.i(3, 12); b = r.i(-5, 15); e = b + (a - c) * n; } while (e === 0 || Math.abs(e) > 60);
  const nmax = r.i(10, 40), sisa = r.i(0, 2), M = 3 * nmax + 1 + sisa;
  const f = r.i(4, 10), h = r.i(2, 5), jam = r.i(4, 9), jB = r.i(3, 10);
  return GEN_LQ('k13', { c1, d, k, ck: c1 + d * (k - 1), X: c1 + d * (nX - 1), nX, a, b, c, e, n, v: a * n + b, M, nmax, sisa, f, h, jam, kos: f + h * (jam - 1), B: f + h * (jB - 1), jB });
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '1.1': {
    m: [() => PL.huraiPola(plRG), () => PL.seterusnya(plRG), () => PL.genap(plRG), () => PL.pilihGenap(plRG), () => PL.pascal(plRG), () => PL.fibo(plRG), () => PL.bs(plRG, PLBS1)],
    s: [() => PL.polaObjek(plRG), () => PL.pascalJum(plRG), () => PL.polaBeza(plRG)],
    k: [() => PL.k11(plRG)]
  },
  '1.2': {
    m: [() => PL.kenalJuj(plRG), () => PL.lengkap(plRG), () => PL.perkataan(plRG), () => PL.duaLagi(plRG), () => PL.bs(plRG, PLBS2)],
    s: [() => PL.lengkapTengah(plRG), () => PL.jujObjek(plRG), () => PL.lengkap(plRG, 'mul')],
    k: [() => PL.k12(plRG)]
  },
  '1.3': {
    m: [() => PL.sebutTn(plRG), () => PL.nyata(plRG), () => PL.cariTn(plRG), () => PL.tulis4(plRG)],
    s: [() => PL.cariN(plRG), () => PL.adakah(plRG), () => PL.tnObjek(plRG)],
    k: [() => PL.k13(plRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const PLK4 = ['add', 'sub', 'mul', 'div'];
// 1.1
WG.huraiPola = i => PL.huraiPola(plRW, PLK4[i % 4]);
WG.seterusnya = i => PL.seterusnya(plRW, PLK4[(i + 1) % 4]);
WG.genap = i => PL.genap(plRW, i);
WG.pilihGenap = i => PL.pilihGenap(plRW, i + 1);
WG.pascal = () => PL.pascal(plRW);
WG.fibo = () => PL.fibo(plRW);
WG.bs1 = i => PL.bs(plRW, PLBS1, [0, 3, 5, 6][i % 4] + wri(0, 1));
WG.polaObjek = i => PL.polaObjek(plRW, ['sq', 'tri', 'dL', 'dP', 'dSq', 'dTri'][i % 6]);
WG.pascalJum = () => PL.pascalJum(plRW);
WG.polaBeza = () => PL.polaBeza(plRW);
WG.k11 = () => PL.k11(plRW);
// 1.2
WG.kenalJuj = i => PL.kenalJuj(plRW, i % 2 === 0);
WG.lengkap = i => PL.lengkap(plRW, PLK4[i % 4]);
WG.perkataan = i => PL.perkataan(plRW, PLK4[(i + 2) % 4]);
WG.duaLagi = i => PL.duaLagi(plRW, ['add', 'sub', 'mul'][i % 3]);
WG.bs2 = i => PL.bs(plRW, PLBS2, [1, 3, 5][i % 3] + wri(0, 1) * [1, 1, 2][i % 3]);
WG.lengkapTengah = () => PL.lengkapTengah(plRW);
WG.jujObjek = i => PL.jujObjek(plRW, ['sq', 'tri', 'dL', 'dP'][i % 4]);
WG.k12 = () => PL.k12(plRW);
// 1.3
WG.sebutTn = () => PL.sebutTn(plRW);
WG.nyata = () => PL.nyata(plRW);
WG.cariTn = () => PL.cariTn(plRW);
WG.tulis4 = () => PL.tulis4(plRW);
WG.cariN = () => PL.cariN(plRW);
WG.adakah = i => PL.adakah(plRW, i % 2 === 0);
WG.tnObjek = i => PL.tnObjek(plRW, ['sq', 'tri', 'dL', 'dP'][i % 4]);
WG.k13 = () => PL.k13(plRW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '1.1': [['m', 'huraiPola', 4], ['m', 'seterusnya', 4], ['m', 'genap', 2], ['m', 'pilihGenap', 2], ['m', 'pascal', 3], ['m', 'fibo', 2], ['m', 'bs1', 1], ['s', 'polaObjek', 4], ['s', 'pascalJum', 3], ['s', 'polaBeza', 2], ['k', 'k11', 3]],
  '1.2': [['m', 'kenalJuj', 4], ['m', 'lengkap', 4], ['m', 'perkataan', 4], ['m', 'duaLagi', 4], ['m', 'bs2', 2], ['s', 'lengkapTengah', 3], ['s', 'jujObjek', 4], ['s', 'lengkap', 2], ['k', 'k12', 3]],
  '1.3': [['m', 'sebutTn', 5], ['m', 'nyata', 4], ['m', 'cariTn', 5], ['m', 'tulis4', 4], ['s', 'cariN', 3], ['s', 'adakah', 3], ['s', 'tnObjek', 3], ['k', 'k13', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function plOptsN(ans, cands, f) {
  f = f || fmt;
  const A = f(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (!Number.isInteger(c)) continue; const s = f(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 80; k++) { const s = f(ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2)); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
function plOptsT(ans, cands) {
  const w = shuffle(cands.filter(c => c !== ans)).filter((c, i, a) => a.indexOf(c) === i).slice(0, 3), opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const plMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const CQGEN = {
  pola: [
    () => { const d = plSeq(plRG, pick(['add', 'sub'])); return plMcq(`What is the next number?`, plRowFig(d.seq.concat(['?']), { blank: [d.seq.length] }), plOptsN(d.next, [d.next + 1, d.next - 1, d.seq[d.seq.length - 1] + (d.kind === 'add' ? -d.k : d.k), d.next + d.k, d.next - d.k])); },
    () => { const d = plSeq(plRG), opts = [PLOP.add, PLOP.sub, PLOP.mul, PLOP.div].map(f => f(d.k)); if (d.kind === 'mul') opts.push(PLOP.add(d.seq[1] - d.seq[0])); return plMcq('What is the pattern of this list of numbers?', plRowFig(d.seq.concat(['…'])), plOptsT(d.desc, opts.concat([PLOP.add(d.k + 1), PLOP.sub(d.k + 1)]))); },
    () => { let a, d0, s, L; do { a = ri(1, 20); d0 = ri(1, 5); s = pick([1, 2, 3]); L = Array.from({ length: 6 }, (_, i) => a + i * d0 + s * i * (i - 1) / 2); } while (L[2] === L[0] + L[1]); const v = L[5], dl = L[4] - L[3]; return plMcq('The difference between the numbers increases. What is the next number?', plRowFig(L.slice(0, 5).concat(['?']), { blank: [5] }), plOptsN(v, [L[4] + dl, v + s, v - s, L[4] + d0, v + 1])); }
  ],
  istimewa: [
    () => { const jenis = Math.random() < .5 ? 'even' : 'odd', want = jenis === 'even' ? 0 : 1; let ns; do { ns = [ri(10, 99), ri(100, 999), ri(10, 999), ri(10, 999)]; } while (ns.filter(v => v % 2 === want).length !== 1 || new Set(ns).size < 4); const A = ns.find(v => v % 2 === want); return plMcq(`Which number is <b>${jenis}</b>?`, plRowFig(shuffle(ns)), plOptsT(`${A}`, ns.map(String))); },
    () => { const R = ri(4, 6), rr = ri(3, R), kk = ri(1, rr - 1), P = plPascal(R), v = P[rr][kk], a = P[rr - 1][kk - 1], b = P[rr - 1][kk]; return plMcq("Pascal's Triangle: what is the number ?", plPascalFig(R, { hide: [rr, kk] }), plOptsN(v, [a * b, v + 1, v - 1, a + b + 1, Math.max(a, b)])); },
    () => { if (Math.random() < .5) { const F = plFib(0, 1, 14), i = ri(5, 13), seg = F.slice(i - 5, i); return plMcq('The next Fibonacci Number is …', plRowFig(seg.concat(['?']), { blank: [5] }), plOptsN(F[i], [F[i] + 1, F[i] - 1, seg[4] * 2, seg[4] + seg[2], F[i + 1]])); } const R = ri(5, 9), row = plPascal(R)[R]; return plMcq(`The sum of all the numbers in the row of Pascal's Triangle that starts 1, ${R}, … is`, plRowFig([1, R, '…']), plOptsN(Math.pow(2, R), [Math.pow(2, R - 1), Math.pow(2, R + 1), R * R, 2 * R, plSum(row) + 2])); }
  ],
  jujukan: [
    () => { const d = plSeq(plRG, pick(['add', 'sub', 'mul'])), i = ri(1, d.seq.length - 2), v = d.seq[i]; return plMcq('Complete this sequence.', plRowFig(d.seq.map((x, j) => (j === i ? '?' : x)), { blank: [i] }), plOptsN(v, [v + 1, v - 1, v + d.k, v - d.k, d.seq[i - 1] + 1])); },
    () => { const K = plKenal(plRG, Math.random() < .5); return plMcq('Is this set of numbers a sequence?', plRowFig(K.seq), plOptsT(K.yes ? 'Yes, there is a fixed pattern' : 'No, there is no fixed pattern', ['Yes, there is a fixed pattern', 'No, there is no fixed pattern', 'Yes, because all the numbers are positive', 'No, because the numbers are large'])); },
    () => { let a, d; do { a = ri(-10, 40); d = nz(-9, 12); } while (Math.abs(d) < 2); const s = plArit(a, d, 5); return plMcq('Find the number represented by ?.', plRowFig([s[0], '…', s[2], '?', s[4]], { blank: [3] }), plOptsN(s[3], [s[3] + d, s[3] - d, s[3] + 1, (s[2] + s[4]) / 2 + 1, s[4] + d])); }
  ],
  sebutan: [
    () => { const [a, b] = plAB(plRG, false), k = ri(5, 20), v = a * k + b; return plMcq(`Given ${plTn(a, b)}. Find ${plT(k)}.`, plRowFig([1, 2, 3].map(n => a * n + b).concat(['…']), { subs: ['T₁', 'T₂', 'T₃', ''] }), plOptsN(v, [a * k, v + a, v - a, a + b + k, k * (a + b)])); },
    () => { const [a, b] = plAB(plRG, true), s = [1, 2, 3, 4].map(n => a * n + b), A = plTn(a, b); return plMcq('What is the nth term for this sequence?', plRowFig(s.concat(['…'])), plOptsT(A, [plTn(a, 0), plTn(a, s[0]), plTn(a, b + (b > 0 ? -2 : 2)), a + 1 !== 0 ? plTn(a + 1, b - 1) : plTn(a, b + 3), plTn(-a, b)].filter(x => x !== A))); },
    () => { const [a, b] = plAB(plRG, false), n = ri(6, 30), v = a * n + b; return plMcq(`Given ${plTn(a, b)}. Which term has the value ${fmt(v)}?`, plRowFig([1, 2, 3].map(k => a * k + b).concat(['…', v]), { hi: [4] }), plOptsN(n, [n + 1, n - 1, Math.round(v / a), n + 2], x => `term ${x}`)); }
  ]
};
const CQT = { pola: 'Number patterns', istimewa: 'Even, odd, Pascal & Fibonacci', jujukan: 'Sequences', sebutan: 'nth term' };
function plCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.pola;
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['pola', 'pola', 'istimewa', 'jujukan', 'sebutan'] : Object.keys(CQT);
  return plCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return plCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
