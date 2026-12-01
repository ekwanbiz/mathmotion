'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py probalyt; jangan sunting dengan tangan. */
/* =================== PROBALYT · SOALAN BAB 13 KEBARANGKALIAN MUDAH (Tingkatan 2) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "pb" / "PB" supaya tidak bertembung dengan teras.

/* =================== pembantu nombor, pecahan & set =================== */
const pbGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
// pecahan termudah: 0 → "0", n/n → "1"
const pbFr = (n, d) => { if (n === 0) return '0'; const g = pbGcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : `${fr(n, d)}`; };
// "n/d" diikuti bentuk termudah jika berbeza
const pbEq = (n, d) => { const s = pbFr(n, d), raw = `${fr(n, d)}`; return s === raw ? raw : `${raw} = ${s}`; };
const pbNum = x => String(Math.round(x * 1000) / 1000);
const pbH = h => String(h / 100);                // perseratus → perpuluhan (cth 35 → 0.35)
const pbSet = a => `{${a.join(', ')}}`;
const pbDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
const pbRange = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; };
const pbPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const pbLc = s => s[0].toLowerCase() + s.slice(1);
const pbSum = a => a.reduce((x, y) => x + y, 0);
// rawak: pbRG untuk Latihan Kelas / games, pbRW (berbenih) untuk Lembaran Kerja
const pbRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const pbRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const pbShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PBNAMA2 = [['Amir', 'Siti'], ['Mei Ling', 'Ravi'], ['Aisyah', 'Daniel'], ['Hafiz', 'Kavitha'], ['Farah', 'Wei Jie']];

/* =================== data bersama =================== */
const PBCOL = { red: 'rd', blue: 'tr', green: 'gr', yellow: 'am', purple: 'pu', orange: 'pa' };
const PBCN = Object.keys(PBCOL);
const PBVOK = 'AEIOU';
// perkataan dengan huruf berulang (kad huruf)
const PBWRD = ['MATHEMATICS', 'MALAYSIA', 'PUTRAJAYA', 'KELANTAN', 'TERENGGANU', 'PAHANG', 'MERDEKA', 'SARAWAK', 'JOHOR', 'MELAKA', 'SABAH', 'PROBABILITY'];
// perkataan tanpa huruf berulang (ruang sampel)
// (tiada huruf S atau A supaya tidak keliru dengan nama set S dan A)
const PBWDU = ['COMPUTER', 'WHITE', 'BLUE', 'NORTH', 'TIGER', 'PENCIL', 'BRUNEI'].filter(w => new Set(w).size === w.length && !/[SA]/.test(w));
const PBBULAN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const PBHARI = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// peristiwa bagi nombor bulat a..b: [nama, syarat, nama pelengkap]
function pbEvs(r, a, b) {
  const E = [
    ['an even number', n => n % 2 === 0, 'an odd number'],
    ['an odd number', n => n % 2 === 1, 'an even number'],
    ['a prime number', pbPrime, 'a number that is not a prime number'],
    ['a multiple of 3', n => n % 3 === 0, 'a number that is not a multiple of 3'],
    ['a multiple of 4', n => n % 4 === 0, 'a number that is not a multiple of 4'],
    ['a multiple of 5', n => n % 5 === 0, 'a number that is not a multiple of 5'],
    ['a factor of 12', n => 12 % n === 0, 'a number that is not a factor of 12'],
    ['a factor of 18', n => 18 % n === 0, 'a number that is not a factor of 18'],
    ['a factor of 20', n => 20 % n === 0, 'a number that is not a factor of 20'],
    ['a perfect square', n => Math.round(Math.sqrt(n)) ** 2 === n, 'a number that is not a perfect square']
  ];
  const k1 = r.i(a + 1, b - 2), k2 = r.i(a + 2, b - 1);
  E.push([`a number greater than ${k1}`, n => n > k1, `a number less than or equal to ${k1}`]);
  E.push([`a number less than ${k2}`, n => n < k2, `a number greater than or equal to ${k2}`]);
  return E;
}
// pilih satu peristiwa dengan lo ≤ n(A) ≤ n(S) − gap
function pbEvent(r, a, b, lo = 1, gap = 1) {
  const S = pbRange(a, b);
  const E = pbEvs(r, a, b).map(([nm, f, cn]) => { const A = S.filter(f); return { nm, cn, A, C: S.filter(x => !f(x)) }; }).filter(e => e.A.length >= lo && e.A.length <= S.length - gap);
  return Object.assign({ S }, r.p(E));
}

/* =================== rajah (warna tema var(--…)) =================== */
const pbT = (x, y, t, c = 'tx', sz = 17, a = 'middle', w = 700) => `<text x="${+(+x).toFixed(1)}" y="${+(+y).toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" font-family="Space Grotesk, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const pbSvg = (W, H, s, label) => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${s}</svg>`;
const PBPIP = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
function pbDie(x, y, s, v, c = 'tr') {
  let o = `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * .18}" style="fill:var(--surf);stroke:var(--${c})" stroke-width="3"/>`;
  (PBPIP[v] || []).forEach(([dx, dy]) => { o += `<circle cx="${+(x + s / 2 + dx * s * .27).toFixed(1)}" cy="${+(y + s / 2 + dy * s * .27).toFixed(1)}" r="${+(s * .09).toFixed(1)}" style="fill:var(--tx)"/>`; });
  return o;
}
function pbDiceFig(vals, label) {
  const s = 46, g = 10, W = vals.length * (s + g) + g;
  return pbSvg(W, s + 2 * g + 4, vals.map((v, i) => pbDie(g + i * (s + g), g + 2, s, v)).join(''), label || 'Dice');
}
function pbCoinFig() {
  let s = `<circle cx="80" cy="70" r="50" style="fill:var(--am);fill-opacity:.25;stroke:var(--am)" stroke-width="4"/><circle cx="80" cy="70" r="40" style="fill:none;stroke:var(--am)" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  const st = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 11 : 26; st.push(`${(80 + rr * Math.cos(a)).toFixed(1)},${(70 + rr * Math.sin(a)).toFixed(1)}`); }
  s += `<polygon points="${st.join(' ')}" style="fill:var(--am)"/>`;
  s += `<circle cx="220" cy="70" r="50" style="fill:var(--mu);fill-opacity:.2;stroke:var(--mu)" stroke-width="4"/><circle cx="220" cy="70" r="40" style="fill:none;stroke:var(--mu)" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  s += pbT(220, 64, '50', 'tx', 34) + pbT(220, 92, 'SEN', 'mu', 13);
  s += pbT(80, 140, 'Heads', 'am', 17) + pbT(220, 140, 'Tails', 'mu', 17);
  return pbSvg(300, 156, s, 'Two faces of a coin: heads and tails');
}
function pbCardsFig(labels, label) {
  const per = Math.min(labels.length, 8), w = 36, h = 48, g = 8, rows = Math.ceil(labels.length / per);
  const W = per * (w + g) + g, H = rows * (h + g) + g;
  let s = '';
  labels.forEach((t, i) => { const x = g + (i % per) * (w + g), y = g + Math.floor(i / per) * (h + g); s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:var(--surf);stroke:var(--tr)" stroke-width="2.5"/>` + pbT(x + w / 2, y + h / 2 + 1, t, 'tx', String(t).length > 2 ? 15 : 20); });
  return pbSvg(W, H, s, label || 'Cards');
}
// pemutar: secs = [{ t: label, c: kunci warna }]
function pbSpinFig(secs, label, foot) {
  const n = secs.length, cx = 150, cy = 128, R = 112; let s = '';
  secs.forEach((sc, i) => {
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n, am = (a0 + a1) / 2;
    const p = a => `${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}`;
    s += `<path d="M${cx} ${cy}L${p(a0)}A${R} ${R} 0 0 1 ${p(a1)}Z" style="fill:var(--${sc.c});fill-opacity:.4;stroke:var(--tx)" stroke-width="2" stroke-linejoin="round"/>`;
    if (sc.t !== '') s += pbT(cx + R * .64 * Math.cos(am), cy + R * .64 * Math.sin(am), sc.t, 'tx', String(sc.t).length > 3 ? 13 : 21);
  });
  const pa = -Math.PI / 2 + .55, L = R * .36, ex = cx + L * Math.cos(pa), ey = cy + L * Math.sin(pa), nx = -Math.sin(pa), ny = Math.cos(pa);
  s += `<line x1="${cx}" y1="${cy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" style="stroke:var(--tx)" stroke-width="5" stroke-linecap="round"/>`;
  s += `<polygon points="${(ex + 14 * Math.cos(pa)).toFixed(1)},${(ey + 14 * Math.sin(pa)).toFixed(1)} ${(ex + 8 * nx).toFixed(1)},${(ey + 8 * ny).toFixed(1)} ${(ex - 8 * nx).toFixed(1)},${(ey - 8 * ny).toFixed(1)}" style="fill:var(--tx)"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="9" style="fill:var(--tx)"/>`;
  if (foot) s += pbT(150, 268, foot, 'mu', 14, 'middle', 600);
  return pbSvg(300, foot ? 282 : 256, s, label || 'Spinner');
}
// balang guli: parts = [[warna, bilangan|'?'] …]
function pbBagFig(parts, label) {
  const tot = pbSum(parts.map(p => (typeof p[1] === 'number' ? p[1] : 0))), grid = tot <= 30 && parts.every(p => typeof p[1] === 'number');
  let s = '', W = 320, jw, jh, x0;
  const marble = (x, y, c, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--${c});stroke:var(--tx)" stroke-width="1.2" stroke-opacity=".5"/><circle cx="${+(x - r * .35).toFixed(1)}" cy="${+(y - r * .35).toFixed(1)}" r="${+(r * .28).toFixed(1)}" style="fill:#fff" fill-opacity=".55"/>`;
  if (grid) {
    const cols = Math.min(8, Math.max(4, Math.ceil(Math.sqrt(tot * 1.8)))), rows = Math.ceil(tot / cols), d = 28;
    jw = cols * d + 28; jh = rows * d + 30; x0 = (W - jw) / 2;
    const list = []; parts.forEach(([nm, k]) => { for (let i = 0; i < k; i++) list.push(PBCOL[nm]); });
    s += `<rect x="${x0 + jw * .25}" y="10" width="${jw * .5}" height="16" rx="5" style="fill:var(--mu);fill-opacity:.35;stroke:var(--mu)" stroke-width="2"/>`;
    s += `<rect x="${x0}" y="24" width="${jw}" height="${jh}" rx="22" style="fill:var(--surf);fill-opacity:.6;stroke:var(--mu)" stroke-width="3"/>`;
    list.forEach((c, k) => { const row = rows - 1 - Math.floor(k / cols), col = k % cols; s += marble(x0 + 14 + d / 2 + col * d, 24 + 15 + d / 2 + row * d, c); });
  } else {
    const n = parts.length, d = 74; jw = n * d + 28; jh = 96; x0 = (W - jw) / 2;
    s += `<rect x="${x0 + jw * .25}" y="10" width="${jw * .5}" height="16" rx="5" style="fill:var(--mu);fill-opacity:.35;stroke:var(--mu)" stroke-width="2"/>`;
    s += `<rect x="${x0}" y="24" width="${jw}" height="${jh}" rx="22" style="fill:var(--surf);fill-opacity:.6;stroke:var(--mu)" stroke-width="3"/>`;
    parts.forEach(([nm, k], i) => { const x = x0 + 14 + d / 2 + i * d; s += marble(x, 58, PBCOL[nm], 17) + pbT(x, 96, `× ${k}`, 'tx', 18); });
  }
  // petunjuk warna
  let lx = 10, ly = 24 + jh + 22; const items = [];
  parts.forEach(([nm]) => { const w = 26 + nm.length * 8.5 + 14; if (lx + w > W - 6) { lx = 10; ly += 24; } items.push([lx, ly, nm]); lx += w; });
  const shift = (W - lx) / 2 > 0 && items.every(it => it[1] === items[0][1]) ? (W - lx) / 2 : 0;
  items.forEach(([x, y, nm]) => { s += `<circle cx="${x + shift + 8}" cy="${y}" r="7" style="fill:var(--${PBCOL[nm]})"/>` + pbT(x + shift + 20, y + 1, nm, 'mu', 14, 'start', 600); });
  return pbSvg(W, ly + 16, s, label || 'Marbles in a jar');
}
// jadual: rows = [[tajuk, …], …]
function pbTabFig(rows, label) {
  const nc = rows[0].length, fw = Math.max(...rows.map(r => String(r[0]).length)) * 9 + 26;
  const cw = Math.max(42, Math.max(...rows.flatMap(r => r.slice(1).map(c => String(c).length))) * 10 + 22), rh = 40;
  const W = fw + (nc - 1) * cw, H = rows.length * rh;
  let s = `<rect x="2" y="2" width="${W}" height="${H}" rx="8" style="fill:var(--surf);stroke:var(--bd)" stroke-width="2"/>`;
  s += `<rect x="2" y="2" width="${fw}" height="${H}" rx="8" style="fill:var(--tr);fill-opacity:.12"/>`;
  if (String(rows[0][0]) === '') s += `<rect x="2" y="2" width="${W}" height="${rh}" rx="8" style="fill:var(--tr);fill-opacity:.12"/>`;
  for (let i = 1; i < rows.length; i++) s += `<line x1="2" y1="${2 + i * rh}" x2="${2 + W}" y2="${2 + i * rh}" style="stroke:var(--bd)" stroke-width="2"/>`;
  for (let j = 0; j < nc - 1; j++) s += `<line x1="${2 + fw + j * cw}" y1="2" x2="${2 + fw + j * cw}" y2="${2 + H}" style="stroke:var(--bd)" stroke-width="2"/>`;
  rows.forEach((r, i) => r.forEach((c, j) => { const x = j === 0 ? 2 + fw / 2 : 2 + fw + (j - 1) * cw + cw / 2; s += pbT(x, 2 + i * rh + rh / 2 + 1, c, j === 0 || (i === 0 && String(rows[0][0]) === '') ? 'tr' : 'tx', 15, 'middle', j === 0 || i === 0 ? 700 : 600); }));
  return pbSvg(W + 4, H + 4, s, label || 'Table');
}
// gambar rajah Venn: S (semua unsur), A (subset); shade: 'comp' | 'A' | ''
const PBVIN = (() => { const o = []; [-54, -27, 0, 27, 54].forEach(dy => { const hw = Math.sqrt(80 * 80 - dy * dy) - 16; for (let dx = -56; dx <= 56; dx += 28) if (Math.abs(dx) <= hw) o.push([118 + dx, 112 + dy]); }); return o.sort((p, q) => Math.hypot(p[0] - 118, p[1] - 112) - Math.hypot(q[0] - 118, q[1] - 112)); })();
const PBVOUT = [[226, 34], [262, 34], [298, 34], [226, 72], [262, 72], [298, 72], [226, 110], [262, 110], [298, 110], [226, 148], [262, 148], [298, 148], [226, 186], [262, 186], [298, 186], [176, 200], [62, 200], [24, 200]];
function pbVennFig(S, A, shade) {
  const inA = S.filter(x => A.includes(x)), out = S.filter(x => !A.includes(x));
  let s = '';
  if (shade === 'comp') s += `<path d="M8 10h306v204H8zM38 112a80 80 0 1 0 160 0a80 80 0 1 0 -160 0z" fill-rule="evenodd" style="fill:var(--pk);fill-opacity:.28"/>`;
  s += `<rect x="8" y="10" width="306" height="204" rx="10" style="fill:none;stroke:var(--tx)" stroke-width="2.5"/>`;
  s += `<circle cx="118" cy="112" r="80" style="fill:var(--tr);fill-opacity:${shade === 'A' ? .3 : .1};stroke:var(--tr)" stroke-width="3"/>`;
  s += pbT(24, 28, 'S', 'tx', 19) + pbT(50, 44, 'A', 'tr', 19);
  const slotsIn = PBVIN.slice(0, inA.length).sort((p, q) => p[1] - q[1] || p[0] - q[0]);
  inA.forEach((x, i) => { s += pbT(slotsIn[i][0], slotsIn[i][1], x, 'tx', String(x).length > 2 ? 13 : 16, 'middle', 600); });
  out.forEach((x, i) => { const p = PBVOUT[i]; s += pbT(p[0], p[1], x, 'tx', String(x).length > 2 ? 13 : 16, 'middle', 600); });
  return pbSvg(322, 222, s, 'Venn diagram of S and A');
}

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 13.1 Eksperimen Kebarangkalian ---------- */
  ruangSampel: [
    ({ desc }) => ({ q: `${desc} List the sample space, S for this experiment.` }),
    ({ desc }) => ({ q: `${desc} Write all the possible outcomes in set notation.` }),
    ({ desc, Ss, n }) => ({ q: `${desc} State the sample space, S and the number of possible outcomes, n(S).`, ans: `S = ${Ss}, n(S) = ${n}` }),
    ({ desc }) => { const N = vnama(); return { q: `${N} carries out an experiment. ${desc} What is the sample space of ${N}'s experiment?` }; },
    ({ desc, wrong, miss, ans }) => { const N = vnama(); return Object.assign({ q: `${desc} ${N} writes the sample space as S = ${wrong}. Is ${N} correct?` }, salah(N, ans, `The outcome ${miss} is left out. The sample space must contain all the possible outcomes.`)); }
  ],
  kebExp: [
    ({ c, e, en }) => ({ q: `${c} and ${e}. Calculate the experimental probability of ${en}.` }),
    ({ c, e, en }) => ({ q: `In an experiment, ${pbLc(c)}. It is found that ${e}. Find the experimental probability of ${en}.` }),
    ({ c, e, en }) => ({ q: `${c}. As a result, ${e}. What is the experimental probability of ${en}? Give the answer as a fraction in its simplest form.` }),
    ({ c, e, en, f, n, ans }) => { const N = vnama(); return Object.assign({ q: `${c} and ${e}. ${N} says the experimental probability of ${en} is ${pbFr(f, n - f)}. Is ${N} correct?` }, salah(N, ans, `${N} divided by the number of times the event did not happen (${n - f}). It should be divided by the total number of trials, which is ${n}.`)); },
    ({ f, n }) => ({ q: `Complete: Experimental probability = frequency of the event ÷ number of trials = ${f} ÷ ${n} = ___` }),
    ({ c, e, en, f, n }) => ({ q: `${c} and ${e}. State the experimental probability of ${en} as a percentage.`, ans: `${pbNum(100 * f / n)}%`, work: ['Experimental probability = frequency of the event ÷ number of trials', `= ${fr(f, n)} × 100%`, `= ${pbNum(100 * f / n)}%`] })
  ],
  jadual: [
    ({ x, ev }) => ({ q: `The table below shows the results of ${x}. Calculate the experimental probability of ${ev}.` }),
    ({ ev }) => ({ q: `Based on the frequency table below, find the experimental probability of ${ev}.` }),
    ({ x, ev }) => { const N = vnama(); return { q: `${N} records the results of ${x} in the table below. What is the experimental probability of ${ev}?` }; },
    ({ x, ev, n, ans }) => ({ q: `The table below shows the results of ${x}. (a) What is the total number of trials? (b) Find the experimental probability of ${ev}.`, ans: `(a) ${n} (b) ${ans}` })
  ],
  jangka: [
    ({ en, p, tr, ask }) => ({ q: `The experimental probability of ${en} is ${p}. If ${tr}, ${ask}?` }),
    ({ c, e, tr, ask, f, n, p, N, ans }) => ({ q: `${c} and ${e}. If ${tr}, ${ask}?`, work: [`Experimental probability = ${pbEq(f, n)}`, 'Expected frequency = probability × number of trials', `= ${p} × ${N}`, `= ${ans}`] }),
    ({ en, p, tr, ask }) => ({ q: `Based on past records, the probability of ${en} is ${p}. Next, ${tr}. ${vcap(ask)}?` }),
    ({ en, p, tr, ask, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `The experimental probability of ${en} is ${p}. If ${tr}, ${ask}? ${N} answers ${wrong}. Is ${N} correct?` }, salah(N, ans, `${N} calculated the number of times the event does not happen.`)); }
  ],
  cubaan: [
    ({ A, B, n1, f1, n2, f2, x, ev, th, p1, p2 }) => ({ q: `${A} ${x} ${n1} times, ${ev} ${f1} times. ${B} ${x} ${n2} times, ${ev} ${f2} times. (a) Calculate the experimental probability of ${ev} for each pupil. (b) Whose result is closer to the theoretical probability, ${th}? Give a reason.`, ans: `(a) ${A}: ${p1}, ${B}: ${p2} (b) ${B}, because the number of trials is larger` }),
    ({ A, B, n1, f1, n2, f2, x, ev, th }) => ({ q: `Two pupils ${x} several times. ${A} makes ${n1} trials, ${ev} ${f1} times, while ${B} makes ${n2} trials, ${ev} ${f2} times. Whose experimental probability is closer to the theoretical probability, ${th}? Explain.`, ans: `${B}, because the larger the number of trials, the closer the experimental probability is to the theoretical probability` }),
    ({ A, B, n1, f1, n2, f2, x, ev, th, p1, p2 }) => ({ q: `${A} ${x} ${n1} times, ${ev} ${f1} times, while ${B} ${x} ${n2} times, ${ev} ${f2} times. ${A} says the number of trials does not affect the experimental probability. Is ${A} correct? Use the results of both pupils to support your answer.`, ans: `Not correct. The experimental probability of ${B} (${p2}) is closer to ${th} than ${A} (${p1}) because the number of trials is larger` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `State whether the following statement is true or false: "${s}"`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => ({ q: `True or false? ${s}`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => { const N = vnama(); return { q: `${N} says, "${s}" Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; }
  ],
  k131: [
    ({ sp }) => ({ q: `A four-colour spinner is spun several times and the results are recorded in the table below. (a) Calculate the experimental probability that the pointer stops at the colour ${sp.c}. (b) If the spinner is spun ${sp.N} more times, estimate the number of times the pointer stops at the colour ${sp.c}.`, ans: `(a) ${sp.p} (b) ${sp.E} times`, work: [`Total trials = ${sp.f.join(' + ')} = ${sp.n}`, `(a) Experimental probability = ${pbEq(sp.k, sp.n)}`, `(b) Expected frequency = ${sp.p} × ${sp.N} = ${sp.E}`] }),
    ({ dd }) => ({ q: `${dd.A} throws a dice ${dd.n} times and records the results in the table below. (a) Calculate the experimental probability of getting a prime number. (b) The theoretical probability of getting a prime number is ${fr(1, 2)}. What should ${dd.A} do so that the experimental probability is closer to ${fr(1, 2)}?`, ans: `(a) ${dd.p} (b) Increase the number of trials, that is throw the dice more times`, work: [`Prime numbers: 2, 3 and 5. Frequency = ${dd.f[1]} + ${dd.f[2]} + ${dd.f[4]} = ${dd.k}`, `(a) Experimental probability = ${pbEq(dd.k, dd.n)}`, '(b) The larger the number of trials, the closer the experimental probability is to the theoretical probability.'] }),
    ({ mt }) => ({ q: `A factory tests ${mt.s} light bulbs chosen at random and finds ${mt.d} defective. (a) Calculate the experimental probability that a light bulb is defective. (b) The factory produces ${mt.B} light bulbs a month. Estimate the number of light bulbs that are not defective.`, ans: `(a) ${mt.p} (b) ${mt.ok}`, work: [`(a) Experimental probability = ${pbEq(mt.d, mt.s)}`, `(b) Estimated defective bulbs = ${mt.p} × ${mt.B} = ${mt.bad}`, `Bulbs not defective = ${mt.B} − ${mt.bad} = ${mt.ok}`] }),
    ({ ar }) => ({ q: `Based on past training, the experimental probability of ${ar.A} hitting the target in archery is ${ar.pd}. In a competition, ${ar.A} shoots ${ar.N} times. (a) Estimate the number of times the shot hits the target. (b) Estimate the number of times the shot misses.`, ans: `(a) ${ar.hit} times (b) ${ar.miss} times`, work: [`(a) ${ar.pd} × ${ar.N} = ${ar.hit}`, `(b) ${ar.N} − ${ar.hit} = ${ar.miss}`] })
  ],

  /* ---------- 13.2 Kebarangkalian Teori ---------- */
  setA: [
    ({ Ss, ev }) => ({ q: `A number is chosen at random from S = ${Ss}. A is the event of getting ${ev}. List all the elements of A and state n(A).` }),
    ({ Ss, ev, As }) => ({ q: `Given the sample space S = ${Ss}. Write the event A, that is getting ${ev}, in set notation.`, ans: `A = ${As}` }),
    ({ a, b, ev, As }) => ({ q: `A card is chosen at random from cards numbered ${a} to ${b}. Event A is getting ${ev}. List the elements of A.`, ans: `A = ${As}` }),
    ({ Ss, ev, wrong, why, As }) => { const N = vnama(); return Object.assign({ q: `S = ${Ss} and A is the event of getting ${ev}. ${N} writes A = ${wrong}. Is ${N} correct?` }, salah(N, `A = ${As}`, why)); }
  ],
  pDadu: [
    ({ ev }) => ({ q: `A fair dice is thrown. Find the probability of getting ${ev}.` }),
    ({ ev }) => ({ q: `A dice is thrown once. Calculate P(A), where A is the event of getting ${ev}.` }),
    ({ ev }) => { const N = vnama(); return { q: `${N} throws a fair dice. What is the probability of getting ${ev}?` }; },
    ({ ev, nA, ans }) => { const N = vnama(); return Object.assign({ q: `A dice is thrown. ${N} says the probability of getting ${ev} is ${pbFr(nA, 6 - nA)}. Is ${N} correct?` }, salah(N, ans, `The denominator must be the number of all outcomes, n(S) = 6, not ${6 - nA}.`)); }
  ],
  pKad: [
    ({ L, a, b, ev }) => ({ q: `A box contains ${L} cards numbered ${a} to ${b}. A card is chosen at random. Find the probability that the card chosen is ${ev}.` }),
    ({ a, b, ev }) => ({ q: `Cards numbered ${a}, ${a + 1}, ${a + 2}, …, ${b} are put into a box. A card is drawn at random. Calculate the probability of getting ${ev}.` }),
    ({ Ss, ev }) => ({ q: `A number is chosen at random from S = ${Ss}. Find P(A) if A is the event of getting ${ev}.` }),
    ({ a, b, ev }) => { const N = vnama(); return { q: `${N} chooses a number at random from ${a} to ${b}. What is the probability that the number chosen is ${ev}?` }; }
  ],
  pHuruf: [
    ({ w, ev }) => ({ q: `Each letter of the word "${w}" is written on a card. The cards are put into a box and a card is chosen at random. Find the probability of getting ${ev}.` }),
    ({ n, ev }) => ({ q: `The diagram below shows ${n} letter cards. A card is chosen at random. Calculate the probability that the card is ${ev}.` }),
    ({ w, ev }) => { const N = vnama(); return { q: `${N} arranges the letter cards that form the word "${w}". A card is taken at random. What is the probability of getting ${ev}?` }; },
    ({ w, ev, claim, ans, n }) => { const N = vnama(); return Object.assign({ q: `The letter cards of the word "${w}" are put into a box. A card is chosen at random. ${N} says the probability of getting ${ev} is ${claim}. Is ${N} correct?` }, salah(N, ans, `Every card is counted, including repeated letters. So n(S) = ${n}.`)); }
  ],
  julat: [
    ({ x, ev }) => ({ q: `${x} State the probability of ${ev}. Is the event impossible, certain or possible?` }),
    ({ x, ev }) => ({ q: `${x} Determine whether the event of ${ev} is impossible, certain or possible, and state its probability.` }),
    ({ x, ev, claim, ans }) => { const N = vnama(); return Object.assign({ q: `${x} ${N} says the probability of ${ev} is ${claim}. Is ${N} correct?` }, salah(N, ans, 'Probability = n(A) ÷ n(S).')); }
  ],
  pPutar: [
    ({ n, ev }) => ({ q: `The diagram below shows a spinner divided into ${n} equal sectors. The spinner is spun once. Find the probability that the pointer stops at ${ev}.` }),
    ({ ev }) => ({ q: `The spinner in the diagram below is spun once. Calculate the probability that the pointer points to ${ev}.` }),
    ({ ev }) => { const N = vnama(); return { q: `${N} spins the spinner in the diagram below once. What is the probability that the pointer stops at ${ev}?` }; }
  ],
  ramal: [
    ({ x, ask }) => ({ q: `${x} Predict the ${ask}.` }),
    ({ x, ask, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${x} ${N} predicts the ${ask} is ${wrong}. Is ${N} correct?` }, salah(N, ans, 'Expected frequency = P(A) × number of trials.')); },
    ({ x, evd }) => ({ q: `${x} Calculate the expected frequency of the event ${evd}.` }),
    ({ p, N }) => ({ q: `Complete: Expected frequency = P(A) × number of trials = ${p} × ${N} = ___`, rev: true })
  ],
  k132: [
    ({ c2 }) => ({ q: `Two coins are tossed at the same time. H represents heads and T represents tails. (a) List the sample space, S. (b) Find the probability of getting ${c2.ev}.`, ans: `(a) S = {(H, H), (H, T), (T, H), (T, T)} (b) ${c2.p}`, work: ['(a) S = {(H, H), (H, T), (T, H), (T, T)}, n(S) = 4', `(b) Outcomes that fulfil the condition: ${c2.L}, n = ${c2.k}`, `P = ${pbEq(c2.k, 4)}`] }),
    ({ cd }) => ({ q: `A coin and a dice are tossed at the same time. H represents heads and T represents tails. (a) State the number of possible outcomes, n(S). (b) List the outcomes of the event of getting ${cd.ev}. (c) Find the probability of getting ${cd.ev}.`, ans: `(a) 12 (b) ${cd.L} (c) ${cd.p}`, work: ['(a) S = {(H, 1), (H, 2), …, (H, 6), (T, 1), …, (T, 6)}, n(S) = 2 × 6 = 12', `(b) ${cd.L}, n = ${cd.k}`, `(c) P = ${pbEq(cd.k, 12)}`] }),
    ({ kd }) => ({ q: `A box contains ${kd.L} cards numbered ${kd.a} to ${kd.b}. A card is drawn at random. A is the event of getting ${kd.ev}. (a) List the elements of A. (b) Find P(A). (c) If the draw is carried out ${kd.N} times and the card is returned each time, predict the number of times event A happens.`, ans: `(a) A = ${kd.As} (b) ${kd.p} (c) ${kd.E} times`, work: [`(a) A = ${kd.As}, n(A) = ${kd.k}`, `(b) P(A) = ${pbEq(kd.k, kd.L)}`, `(c) ${kd.p} × ${kd.N} = ${kd.E}`] }),
    ({ dd }) => ({ q: `A fair dice is thrown. A is the event of getting ${dd.e1} and B is the event of getting ${dd.e2}. (a) Find P(A) and P(B). (b) Which event is more likely to happen?`, ans: `(a) P(A) = ${dd.p1}, P(B) = ${dd.p2} (b) Event ${dd.W}`, work: [`A = ${dd.As}, P(A) = ${pbEq(dd.k1, 6)}`, `B = ${dd.Bs}, P(B) = ${pbEq(dd.k2, 6)}`, `Compare: ${fr(dd.k1, 6)} and ${fr(dd.k2, 6)}. Event ${dd.W} has the greater probability.`] })
  ],

  /* ---------- 13.3 Peristiwa Pelengkap ---------- */
  comp: [
    ({ pa }) => ({ q: `Given P(A) = ${pa}. Find P(A′).` }),
    ({ pa, ev, evc }) => ({ q: `The probability that ${ev} is ${pa}. Calculate the probability that ${evc}.` }),
    ({ pa, ev }) => ({ q: `A is the event that ${ev}, where P(A) = ${pa}. State P(A′).` }),
    ({ pa, ans }) => { const N = vnama(); if (VR() < .5) return { q: `Given P(A) = ${pa}. ${N} says P(A′) = ${ans}. Is ${N} correct?`, ans: `Yes, ${N} is correct` }; return Object.assign({ q: `Given P(A) = ${pa}. ${N} says P(A′) is also ${pa} because A′ is the complement of A. Is ${N} correct?` }, salah(N, `P(A′) = ${ans}`, 'P(A′) = 1 − P(A), not the same as P(A).')); },
    ({ pa }) => ({ q: `Complete: P(A′) = 1 − P(A) = 1 − ${pa} = ___` }),
    ({ pa, ev, evc }) => ({ q: `The chance that ${ev} is ${pa}. What is the chance that ${evc}?` })
  ],
  vennA: [
    () => ({ q: 'The Venn diagram below shows the sample space S and the event A. List all the elements of the complement of the event, A′.' }),
    ({ Ss, As }) => ({ q: `Given the sample space S = ${Ss} and the event A = ${As}. Write A′ in set notation.`, rev: true }),
    ({ Cs, nc }) => ({ q: 'Based on the Venn diagram below, state A′ and n(A′).', ans: `A′ = ${Cs}, n(A′) = ${nc}` }),
    ({ Ss, As, wrong, miss, ans }) => { const N = vnama(); return Object.assign({ q: `Given S = ${Ss} and A = ${As}. ${N} writes A′ = ${wrong}. Is ${N} correct?`, rev: true }, salah(N, ans, `${miss} is not an element of A, so ${miss} is an element of A′.`)); }
  ],
  descComp: [
    ({ x, ev }) => ({ q: `${x} A is the event of getting ${ev}. Describe the complement of the event, A′ in words and list its elements.` }),
    ({ x, ev }) => ({ q: `${x} Event A is getting ${ev}. State the event A′ in words and in set notation.` }),
    ({ x, ev }) => ({ q: `${x} If A is the event of getting ${ev}, what is the event A′?` })
  ],
  compCount: [
    ({ x, pk, en }) => ({ q: `${x} ${pk} Find the probability that ${en}.` }),
    ({ x, pk, en }) => ({ q: `${x} ${pk} By using the concept of the complement of an event, calculate the probability that ${en}.` }),
    ({ x, pk, ev, pA, ans }) => ({ q: `${x} ${pk} A is the event that ${ev}. Find P(A) and P(A′).`, ans: `P(A) = ${pA}, P(A′) = ${ans}` }),
    ({ x, pk, ev, en, pA, ans }) => { const N = vnama(); return Object.assign({ q: `${x} ${pk} ${N} says the probability that ${en} is ${pA}. Is ${N} correct?` }, salah(N, ans, `${pA} is the probability that ${ev}. The probability that ${en} = 1 − ${pA}.`)); }
  ],
  vennP: [
    () => ({ q: 'The Venn diagram below shows the sample space S and the event A. An element is chosen at random from S. Find P(A′).' }),
    ({ pA, ans }) => ({ q: 'Based on the Venn diagram below, calculate P(A) and P(A′). Then, show that P(A) + P(A′) = 1.', ans: `P(A) = ${pA}, P(A′) = ${ans}; ${pA} + ${ans} = 1` }),
    () => ({ q: 'The shaded region in the Venn diagram below represents the event A′. An element is chosen at random from S. Find the probability that the element is in the shaded region.' })
  ],
  cariComp: [
    ({ c, t, pc }) => ({ q: `In ${c.S(t)}, the probability that ${c.not} is ${pc}. Calculate the ${c.ask}.` }),
    ({ c, t, pc }) => ({ q: `The probability that ${c.not} is ${pc}. If there are ${t} ${c.noun} altogether, what is the ${c.ask}?` }),
    ({ t, pc, nA }) => ({ q: `Given n(S) = ${t} and P(A′) = ${pc}. Find n(A).`, ans: `n(A) = ${nA}` }),
    ({ c, t, pc, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `In ${c.S(t)}, the probability that ${c.not} is ${pc}. ${N} says the ${c.ask} is ${wrong}. Is ${N} correct?` }, salah(N, ans, `${wrong} is the number that are not ${c.yes}.`)); }
  ],
  k133: [
    ({ v }) => ({ q: `Given the sample space S = ${v.Ss} and A is the event of getting ${v.ev}. (a) List the elements of A′. (b) State n(A′). (c) Find P(A′).`, ans: `(a) A′ = ${v.Cs} (b) ${v.nc} (c) ${v.p}`, work: [`A = ${v.As}`, `(a) A′ = ${v.Cs}`, `(b) n(A′) = ${v.nc}`, `(c) P(A′) = ${pbEq(v.nc, v.L)}`] }),
    ({ pw }) => ({ q: `The probability that a pupil chosen at random from a school is not a prefect is ${pw.pc}. The school has ${pw.k} prefects. (a) Find the total number of pupils in the school. (b) How many pupils are not prefects?`, ans: `(a) ${pw.t} pupils (b) ${pw.t - pw.k} pupils`, work: [`P(prefect) = 1 − ${pw.pc} = ${pw.pa}`, `(a) Total pupils = ${pw.k} ÷ ${pw.pa} = ${pw.t}`, `(b) ${pw.t} − ${pw.k} = ${pw.t - pw.k}`] }),
    ({ bg }) => ({ q: `A bag contains only red marbles and blue marbles. The probability of taking a marble that is not red is ${bg.pc}. If there are ${bg.r} red marbles, find the number of blue marbles.`, ans: `${bg.b}`, work: [`P(not red) = P(blue) = ${bg.pc}, so P(red) = 1 − ${bg.pc} = ${bg.pa}`, `Total marbles = ${bg.r} ÷ ${bg.pa} = ${bg.t}`, `Blue marbles = ${bg.t} − ${bg.r} = ${bg.b}`] }),
    ({ tj }) => ({ q: `In a survey of ${tj.t} people, the probability that a person chosen at random does not like football is ${tj.pd}. (a) How many people like football? (b) Then, ${tj.add} more people who like football join the survey. Find the new probability that a person chosen at random does not like football.`, ans: `(a) ${tj.yes} people (b) ${tj.pn}`, work: [`Do not like = ${tj.pd} × ${tj.t} = ${tj.no}`, `(a) Like = ${tj.t} − ${tj.no} = ${tj.yes}`, `(b) New total = ${tj.t} + ${tj.add} = ${tj.t + tj.add}`, `P(do not like) = ${pbEq(tj.no, tj.t + tj.add)}`] })
  ],

  /* ---------- 13.4 Kebarangkalian Mudah ---------- */
  guli: [
    ({ desc, c }) => ({ q: `A bag contains ${desc}. A marble is taken at random from the bag. Find the probability that the marble is ${c}.` }),
    ({ c }) => ({ q: `The diagram below shows the marbles in a jar. A marble is chosen at random. Calculate the probability of getting a ${c} marble.` }),
    ({ desc, c }) => { const N = vnama(); return { q: `${N} takes a marble at random from a box containing ${desc}. What is the probability that she gets a ${c} marble?` }; },
    ({ desc, c, nc, t, ans }) => { const N = vnama(); return Object.assign({ q: `A bag contains ${desc}. A marble is taken at random. ${N} says the probability of getting a ${c} marble is ${pbFr(nc, t - nc)}. Is ${N} correct?` }, salah(N, ans, `The denominator must be the total number of marbles, which is ${t}.`)); }
  ],
  cabutan: [
    ({ T, k }) => { const N = vnama(); return { q: `In a Sports Day lucky draw, ${T} tickets were sold. ${N} bought ${k} tickets. One ticket is drawn at random for the main prize. Find the probability that ${N} wins the main prize.` }; },
    ({ T, k }) => { const N = vnama(); return { q: `A total of ${T} lucky draw tickets were sold during Canteen Day. ${N} bought ${k} tickets. If one ticket is drawn, what is the probability that ${N} wins?` }; },
    ({ T, k }) => { const N = vnama(); return { q: `In a lucky draw, ${k} of the ${T} tickets belong to ${N}. Calculate the probability that the ticket drawn does not belong to ${N}.`, ans: pbFr(T - k, T), work: [`P(belongs to ${N}) = ${pbEq(k, T)}`, `P(does not belong to ${N}) = 1 − ${pbFr(k, T)} = ${pbFr(T - k, T)}`] }; },
    ({ T, k }) => ({ q: `The names of ${T} quiz participants are put into a box for a prize draw. ${k} of them are Form 2 pupils. One name is drawn at random. Find the probability that the name drawn is a Form 2 pupil.` })
  ],
  harian: [
    ({ x, pk, ev }) => ({ q: [x, pk, `Find the probability of ${ev}.`].filter(Boolean).join(' ') }),
    ({ x, pk, ev }) => ({ q: [x, pk, `What is the probability of ${ev}? Give the answer as a fraction in its simplest form.`].filter(Boolean).join(' ') }),
    ({ x, pk, ev }) => ({ q: [x, pk, `Calculate P(A), where A is the event of ${ev}.`].filter(Boolean).join(' ') })
  ],
  cariBil: [
    ({ r, p, b, t }) => ({ q: `A bag contains ${r} red marbles and some blue marbles. The probability of taking a red marble at random is ${p}. Find the number of blue marbles in the bag.`, ans: `${b}`, work: ['P(red) = number of red marbles ÷ total marbles', `Total marbles = ${r} ÷ ${p} = ${t}`, `Blue marbles = ${t} − ${r} = ${b}`] }),
    ({ r, p, b, t }) => ({ q: `A box contains ${r} red pens and a number of blue pens. If the probability of choosing a red pen at random is ${p}, how many blue pens are there?`, ans: `${b}`, work: ['P(red) = number of red pens ÷ total pens', `Total pens = ${r} ÷ ${p} = ${t}`, `Blue pens = ${t} − ${r} = ${b}`] }),
    ({ r, p, t }) => ({ q: `In a jar, there are ${r} orange-flavoured sweets and the rest are grape-flavoured. The probability of taking an orange-flavoured sweet at random is ${p}. Calculate the total number of sweets in the jar.`, ans: `${t}`, work: ['Probability = number of orange sweets ÷ total sweets', `Total = ${r} ÷ ${p} = ${t}`] }),
    ({ r, p, b, t }) => { const N = vnama(); return { q: `${N} has ${r} green cards and some yellow cards. The probability of drawing a green card at random is ${p}. How many yellow cards does ${N} have?`, ans: `${b}`, work: ['P(green) = number of green cards ÷ total cards', `Total cards = ${r} ÷ ${p} = ${t}`, `Yellow cards = ${t} − ${r} = ${b}`] }; }
  ],
  tambah: [
    ({ r, b, k }) => ({ q: `A bag contains ${r} red marbles and ${b} blue marbles. ${k} more red marbles are put into the bag. Find the probability of taking a red marble now.`, ans: pbFr(r + k, r + b + k), work: [`Red marbles = ${r} + ${k} = ${r + k}`, `Total marbles = ${r} + ${b} + ${k} = ${r + b + k}`, `P(red) = ${pbEq(r + k, r + b + k)}`] }),
    ({ r, b, k2 }) => { const N = vnama(); return { q: `A box contains ${r} red balls and ${b} blue balls. ${N} removes ${k2} blue balls from the box. A ball is then chosen at random. Calculate the probability that the ball is blue.`, ans: pbFr(b - k2, r + b - k2), work: [`Blue balls = ${b} − ${k2} = ${b - k2}`, `Total balls = ${r} + ${b} − ${k2} = ${r + b - k2}`, `P(blue) = ${pbEq(b - k2, r + b - k2)}`] }; },
    ({ r, b, a, pt }) => ({ q: `A bag contains ${r} red marbles and ${b} blue marbles. How many blue marbles need to be added so that the probability of taking a red marble becomes ${pt}?`, ans: `${a}`, work: [`New total marbles = ${r} ÷ ${pt} = ${r + b + a}`, `Blue marbles to be added = ${r + b + a} − ${r} − ${b} = ${a}`] })
  ],
  jadual2: [
    ({ K1, g, a1, row1 }) => ({ q: `The table below shows the number of members of two clubs. A member of the ${K1} is chosen at random. Find the probability that the member is a ${g}.`, ans: pbFr(a1, row1), work: [`Total members of the ${K1} = ${row1}`, `${vcap(g)}s in the ${K1} = ${a1}`, `P = ${pbEq(a1, row1)}`] }),
    ({ g, col, tot, colW }) => ({ q: `Based on the table below, a pupil is chosen at random from all the members of both clubs. Calculate the probability that the pupil is a ${g}.`, ans: pbFr(col, tot), work: [`Total of all members = ${tot}`, `${vcap(g)}s = ${colW} = ${col}`, `P = ${pbEq(col, tot)}`] }),
    ({ K2, row2, tot }) => ({ q: `A pupil is chosen at random from all the members in the table below. What is the probability that the pupil is a member of the ${K2}?`, ans: pbFr(row2, tot), work: [`Total of all members = ${tot}`, `Members of the ${K2} = ${row2}`, `P = ${pbEq(row2, tot)}`] })
  ],
  k134: [
    ({ kk }) => ({ q: `A box contains ${kk.t} cards that are red and yellow only. The probability of drawing a red card at random is ${kk.p}. (a) Find the number of yellow cards. (b) ${kk.x} red cards are removed from the box. Find the probability of drawing a yellow card now.`, ans: `(a) ${kk.y} (b) ${pbFr(kk.y, kk.t - kk.x)}`, work: [`Red cards = ${kk.p} × ${kk.t} = ${kk.m}`, `(a) Yellow cards = ${kk.t} − ${kk.m} = ${kk.y}`, `(b) Total cards now = ${kk.t} − ${kk.x} = ${kk.t - kk.x}`, `P(yellow) = ${pbEq(kk.y, kk.t - kk.x)}`] }),
    ({ t3 }) => ({ q: `A bag contains red, blue and green marbles. The probability of taking a red marble is ${t3.pr} and the probability of taking a blue marble is ${t3.pb}. If there are ${t3.g} green marbles, find the total number of marbles in the bag.`, ans: `${t3.t}`, work: [`P(green) = 1 − ${t3.pr} − ${t3.pb} = ${t3.pg}`, `Total marbles = ${t3.g} ÷ ${t3.pg} = ${t3.t}`] }),
    ({ tb }) => ({ q: `A jar contains ${tb.r} red marbles and ${tb.b} blue marbles. Some red marbles are added to the jar so that the probability of taking a red marble becomes ${tb.pt}. How many red marbles are added?`, ans: `${tb.x}`, work: [`Let x red marbles be added: (${tb.r} + x) ÷ (${tb.r + tb.b} + x) = ${tb.pt}`, `${tb.q}(${tb.r} + x) = ${tb.p === 1 ? '' : tb.p}(${tb.r + tb.b} + x)`, `${tb.q * tb.r} + ${tb.q}x = ${tb.p * (tb.r + tb.b)} + ${tb.p === 1 ? '' : tb.p}x`, tb.q - tb.p === 1 ? `x = ${tb.p * (tb.r + tb.b)} − ${tb.q * tb.r} = ${tb.x}` : `${tb.q - tb.p}x = ${tb.p * (tb.r + tb.b) - tb.q * tb.r}, so x = ${tb.x}`] }),
    ({ dg }) => ({ q: `In a game, a player wins if he gets ${dg.ev} when a fair dice is thrown. ${dg.A} plays ${dg.N} times. (a) Find the probability that ${dg.A} wins in one game. (b) Estimate the number of times ${dg.A} loses.`, ans: `(a) ${dg.p} (b) ${dg.lose} times`, work: [`A = ${dg.As}, P(win) = ${pbEq(dg.k, 6)}`, `P(lose) = 1 − ${dg.p} = ${dg.pl}`, `(b) Number of times losing = ${dg.pl} × ${dg.N} = ${dg.lose}`] })
  ]
};

/* =================== pembina soalan (r = pbRG atau pbRW) =================== */
const PB = {};
const pbOne = (o, fig) => (fig ? Object.assign(o, { fig }) : o);

/* ---------- 13.1 ---------- */
const PBEXP = [
  r => ({ desc: 'A coin is tossed once.', S: ['Heads', 'Tails'], fig: pbCoinFig() }),
  r => ({ desc: 'A fair dice is thrown once.', S: pbRange(1, 6), fig: pbDiceFig([r.i(1, 6)]), ex: 7 }),
  r => { const n = r.i(3, 6), L = 'KLMNPQ'.slice(0, n).split(''), cs = ['tr', 'pk', 'am', 'gr', 'pu', 'pa']; return { desc: `A spinner is divided into ${n} equal sectors labelled ${pbDan(L)}. The spinner is spun once.`, S: L, fig: pbSpinFig(L.map((t, i) => ({ t, c: cs[i] }))), ex: 'KLMNPQR'[n] }; },
  r => { const w = r.p(PBWDU), ex = 'ZXQVYWF'.split('').find(c => !w.includes(c)); return { desc: `Each letter of the word "${w}" is written on a card. A card is chosen at random.`, S: w.split(''), fig: pbCardsFig(w.split(''), `Letter cards ${w}`), ex }; },
  r => { const a = r.i(1, 6), b = a + r.i(4, 7); return { desc: `A box contains cards numbered ${a} to ${b}. A card is drawn at random.`, S: pbRange(a, b), fig: pbCardsFig(pbRange(a, b), 'Number cards'), ex: b + 1 }; },
  r => { const cs = pbShuf(r, PBCN).slice(0, r.i(2, 4)), parts = cs.map(c => [c, r.i(1, 4)]); return { desc: `A bag contains ${pbDan(cs)} marbles. A marble is taken at random and its colour is recorded.`, S: cs, fig: pbBagFig(parts), ex: PBCN.find(c => !cs.includes(c)) }; },
  r => ({ desc: 'A vowel is chosen at random from the alphabet.', S: ['a', 'e', 'i', 'o', 'u'], ex: 'y' }),
  r => ({ desc: 'A day of the week is chosen at random.', S: PBHARI.slice() })
];
PB.ruangSampel = (r, k) => {
  const e = (k == null ? r.p(PBEXP) : PBEXP[k % PBEXP.length])(r), Ss = pbSet(e.S), n = e.S.length;
  const mi = r.i(0, n - 1), miss = e.S[mi], wrong = pbSet(e.S.filter((_, i) => i !== mi));
  return GEN_LQ('ruangSampel', { desc: e.desc, Ss, n, wrong, miss, ans: `S = ${Ss}`, work: ['A sample space is a set of all possible outcomes of an experiment.', `S = ${Ss}`, `n(S) = ${n}`] }, e.fig ? { fig: e.fig } : {});
};
// [konteks(n), peristiwa(f), nama peristiwa, cubaan baharu(N), soalan jangkaan, julat nisbah]
const PBKX = [
  [n => `A dice is thrown ${n} times`, f => `the number 6 is obtained ${f} times`, 'getting the number 6', N => `the dice is thrown ${N} times`, 'how many times is the number 6 expected to be obtained', [.1, .25]],
  [n => `A coin is tossed ${n} times`, f => `heads is obtained ${f} times`, 'getting heads', N => `the coin is tossed ${N} times`, 'how many times are heads expected to be obtained', [.38, .62]],
  [n => `A basketball player makes ${n} throws`, f => `${f} throws go into the net`, 'a throw going into the net', N => `the player makes ${N} throws`, 'how many throws are expected to go into the net', [.3, .8]],
  [n => `A total of ${n} mung bean seeds are planted`, f => `${f} seeds germinate`, 'a seed germinating', N => `${N} of the same seeds are planted`, 'how many seeds are expected to germinate', [.6, .95]],
  [n => `A spinner is spun ${n} times`, f => `the pointer stops at the red sector ${f} times`, 'the pointer stopping at the red sector', N => `the spinner is spun ${N} times`, 'how many times is the pointer expected to stop at the red sector', [.15, .4]],
  [n => `A total of ${n} light bulbs are tested in a factory`, f => `${f} light bulbs are found to be defective`, 'a light bulb being defective', N => `${N} light bulbs from the same factory are tested`, 'how many light bulbs are expected to be defective', [.02, .12]],
  [n => `A football player takes ${n} penalty kicks`, f => `${f} kicks score goals`, 'a penalty kick scoring a goal', N => `the player takes ${N} penalty kicks`, 'how many kicks are expected to score goals', [.5, .9]],
  [n => `A card is drawn at random from a box and returned, ${n} times`, f => `a card with an even number is drawn ${f} times`, 'drawing a card with an even number', N => `the draw is repeated ${N} times`, 'how many times is a card with an even number expected to be drawn', [.3, .6]]
];
const PBNX = [20, 25, 40, 50, 80, 100, 125, 200, 250, 400, 500];
function pbKxData(r, k) {
  const X = k == null ? r.p(PBKX) : PBKX[k % PBKX.length];
  let n, f, tries = 0;
  do { n = r.p(PBNX); f = r.i(Math.max(1, Math.ceil(X[5][0] * n)), Math.min(n - 1, Math.floor(X[5][1] * n))); tries++; } while (tries < 30 && (pbGcd(f, n) === 1 && r.f() < .6));
  return { X, n, f, c: X[0](n), e: X[1](f), en: X[2] };
}
PB.kebExp = (r, k) => {
  const d = pbKxData(r, k), ans = pbFr(d.f, d.n);
  return GEN_LQ('kebExp', Object.assign(d, { ans, work: ['Experimental probability = frequency of the event ÷ number of trials', `= ${fr(d.f, d.n)}`].concat(pbFr(d.f, d.n) === `${fr(d.f, d.n)}` ? [] : [`= ${ans}`]) }));
};
const PBJAD = [
  r => { const f = pbRange(1, 6).map(() => r.i(4, 18)), E = r.p([['getting the number ' + r.i(1, 6), null], ['getting an even number', [2, 4, 6]], ['getting a number greater than 4', [5, 6]], ['getting a prime number', [2, 3, 5]]]);
    const sel = E[1] || [+E[0].slice(-1)];
    return { x: 'the experiment of throwing a dice', rows: [['Number', 1, 2, 3, 4, 5, 6], ['Frequency', ...f]], f, ev: E[0], idx: sel.map(v => v - 1), lab: sel.map(String) }; },
  r => { const L = ['Red', 'Blue', 'Green', 'Yellow'], f = L.map(() => r.i(5, 25)), i = r.i(0, 3), neg = r.f() < .4;
    return { x: 'the experiment of spinning a four-colour spinner', rows: [['Colour', ...L], ['Frequency', ...f]], f, ev: neg ? `the pointer not stopping at the colour ${L[i].toLowerCase()}` : `the pointer stopping at the colour ${L[i].toLowerCase()}`, idx: neg ? [0, 1, 2, 3].filter(j => j !== i) : [i], lab: (neg ? L.filter((_, j) => j !== i) : [L[i]]) }; },
  r => { const L = ['White', 'Black', 'Red', 'Grey'], f = L.map(() => r.i(6, 30)), i = r.i(0, 3);
    return { x: 'a survey of the colours of cars passing a junction', rows: [['Car colour', ...L], ['Number', ...f]], f, ev: `a car passing the junction being ${L[i].toLowerCase()}`, idx: [i], lab: [L[i]] }; }
];
PB.jadual = (r, k) => {
  const J = (k == null ? r.p(PBJAD) : PBJAD[k % PBJAD.length])(r), n = pbSum(J.f), kk = pbSum(J.idx.map(i => J.f[i])), ans = pbFr(kk, n);
  const work = [`Total trials = ${J.f.join(' + ')} = ${n}`, J.idx.length > 1 ? `Frequency (${J.lab.join(', ')}) = ${J.idx.map(i => J.f[i]).join(' + ')} = ${kk}` : `Frequency (${J.lab[0]}) = ${kk}`, `Experimental probability = ${pbEq(kk, n)}`];
  return GEN_LQ('jadual', { x: J.x, ev: J.ev, n, ans, work }, { fig: pbTabFig(J.rows, 'Frequency table') });
};
PB.jangka = (r, k) => {
  const d = pbKxData(r, k), g = pbGcd(d.f, d.n), pn = d.f / g, pd = d.n / g;
  const m0 = Math.max(2, Math.ceil(30 / pd)), m = r.i(m0, m0 + 10);
  const N = pd * m, ans = pn * m, wrong = N - ans === ans ? ans * 2 : N - ans, p = pbFr(d.f, d.n);
  return GEN_LQ('jangka', Object.assign(d, { p, N, tr: d.X[3](N), ask: d.X[4], ans: String(ans), wrong, work: ['Expected frequency = probability × number of trials', `= ${p} × ${N}`, `= ${ans}`] }));
};
PB.cubaan = r => {
  const [A, B] = r.p(PBNAMA2), coin = r.f() < .5;
  let n1, f1, n2, f2, th;
  if (coin) { th = fr(1, 2); n1 = r.p([10, 20]); f1 = n1 / 2 + r.p([-3, -2, 2, 3]) * n1 / 10; n2 = r.p([200, 400, 500, 1000]); f2 = n2 / 2 + r.p([-1, 1]) * r.i(1, n2 / 100); }
  else { th = fr(1, 6); n1 = r.p([12, 18, 30]); f1 = n1 / 6 + r.p([-1, 2, 3]); n2 = r.p([300, 600, 1200]); f2 = n2 / 6 + r.p([-1, 1]) * r.i(1, n2 / 150); }
  const x = coin ? 'tossed a coin' : 'threw a dice', ev = coin ? 'getting heads' : 'getting the number 6', p1 = pbFr(f1, n1), p2 = pbFr(f2, n2);
  const t = coin ? .5 : 1 / 6, d1 = Math.abs(f1 / n1 - t), d2 = Math.abs(f2 / n2 - t);
  return GEN_LQ('cubaan', { A, B, n1, f1, n2, f2, x, ev, th, p1, p2, work: [`${A}: ${pbEq(f1, n1)} ≈ ${pbNum(f1 / n1)}`, `${B}: ${pbEq(f2, n2)} ≈ ${pbNum(f2 / n2)}`, `Theoretical probability = ${th} ≈ ${pbNum(t)}. Difference: ${A} ≈ ${pbNum(d1)}, ${B} ≈ ${pbNum(d2)}.`, `${B} made more trials, so the experimental probability is closer to the theoretical probability.`] });
};
const PBBS1 = [
  ['An outcome is a possible result of an experiment.', true, 'Example: the outcomes of throwing a dice are 1, 2, 3, 4, 5 or 6.'],
  ['A sample space is a set that contains all the possible outcomes of an experiment.', true, 'The sample space is written as S in set notation.'],
  ['Experimental probability = number of trials ÷ frequency of the event occurring.', false, 'Experimental probability = frequency of the event occurring ÷ number of trials.'],
  ['The larger the number of trials, the closer the experimental probability is to the theoretical probability.', true, 'A large number of trials gives a more accurate estimate.'],
  ['The sample space for tossing a coin is {Heads}.', false, 'S = {Heads, Tails}, because there are two possible outcomes.'],
  ['If the same experiment is repeated, the experimental probability obtained is always the same.', false, 'The results of an experiment vary each time it is repeated.'],
  ['Throwing a dice is an example of an experiment.', true, 'An experiment is a process that produces outcomes, such as throwing a dice.'],
  ['Experimental probability can have a value greater than 1.', false, 'The frequency of an event cannot exceed the number of trials, so its value is between 0 and 1.']
];
PB.bs = (r, list, k) => { const [s, ok, why] = k == null ? r.p(list) : list[k % list.length]; return GEN_LQ('bs', { s, ok, work: [why] }); };
PB.k131 = r => {
  const L = ['red', 'blue', 'green', 'yellow'];
  // (1) pemutar
  let sp; do { const f = L.map(() => r.i(6, 30)), i = r.i(0, 3), n = pbSum(f), g = pbGcd(f[i], n), pd = n / g; sp = { f, c: L[i], k: f[i], n, p: pbFr(f[i], n), N: pd * r.i(1, 6), pn: f[i] / g, pd }; sp.E = sp.pn * sp.N / sp.pd; } while (sp.N < 20 || sp.N > 1000);
  const spRows = [['Colour', 'Red', 'Blue', 'Green', 'Yellow'], ['Frequency', ...sp.f]];
  // (2) dadu
  const dn = r.p([30, 40, 50, 60]); let df; do { df = pbRange(1, 5).map(() => r.i(3, 13)); df.push(dn - pbSum(df)); } while (df[5] < 3 || df[5] > 18);
  const dd = { A: vnama(), n: dn, f: df, k: df[1] + df[2] + df[4] }; dd.p = pbFr(dd.k, dn);
  // (3) mentol
  const s = r.p([100, 200, 250, 400, 500]), dfec = r.i(2, Math.max(3, s / 25)), mB = r.p([2000, 5000, 10000, 20000]);
  const mt = { s, d: dfec, p: pbFr(dfec, s), B: mB, bad: dfec * mB / s }; mt.ok = mB - mt.bad;
  // (4) memanah
  const pt = r.i(5, 9), N = 10 * r.i(3, 15);
  const ar = { A: vnama(), pd: pbH(pt * 10), N, hit: pt * N / 10, miss: N - pt * N / 10 };
  const v = vq('k131', { sp, dd, mt, ar });
  const fig = v.q.includes('four colours') ? pbTabFig(spRows) : v.q.includes('a dice') ? pbTabFig([['Number', 1, 2, 3, 4, 5, 6], ['Frequency', ...dd.f]]) : '';
  return pbOne({ q: v.q, ans: v.ans, work: v.work }, fig);
};

/* ---------- 13.2 ---------- */
function pbRangeData(r, lo, hi, minA = 2, gap = 2) {
  const a = r.p([1, 1, 1, 2, 3, 5, 10, 11]), L = r.i(lo, hi), b = a + L - 1, e = pbEvent(r, a, b, minA, gap);
  return Object.assign(e, { a, b, L, Ss: pbSet(e.S), As: pbSet(e.A), Cs: pbSet(e.C) });
}
PB.setA = r => {
  const e = pbRangeData(r, 8, 14);
  let wrong, why;
  if (e.A.length >= 3) { const x = e.A[r.i(0, e.A.length - 1)]; wrong = pbSet(e.A.filter(y => y !== x)); why = `${x} is also ${e.nm}, so ${x} must be included in A.`; }
  else { const x = r.p(e.C); wrong = pbSet(e.A.concat([x]).sort((p, q) => p - q)); why = `${x} is not ${e.nm}, so ${x} is not an element of A.`; }
  return GEN_LQ('setA', { Ss: e.Ss, a: e.a, b: e.b, ev: e.nm, As: e.As, wrong, why, ans: `A = ${e.As}, n(A) = ${e.A.length}`, work: [`Choose the elements of S that are ${e.nm}.`, `A = ${e.As}`, `n(A) = ${e.A.length}`] });
};
function pbDiceEvent(r, single) {
  if (single) { const v = r.i(1, 6); return { nm: `the number ${v}`, A: [v], C: pbRange(1, 6).filter(x => x !== v), cn: `a number that is not ${v}`, S: pbRange(1, 6) }; }
  return pbEvent(r, 1, 6, 1, 1);
}
PB.pDadu = (r, k) => {
  const e = pbDiceEvent(r, k == null ? r.f() < .2 : k % 4 === 0), nA = e.A.length, ans = pbFr(nA, 6);
  return GEN_LQ('pDadu', { ev: e.nm, nA, ans, work: ['S = {1, 2, 3, 4, 5, 6}, n(S) = 6', `A = ${pbSet(e.A)}, n(A) = ${nA}`, `P(A) = ${pbEq(nA, 6)}`] }, { fig: pbDiceFig([1, 2, 3, 4, 5, 6], 'Six faces of a dice') });
};
PB.pKad = r => {
  const e = pbRangeData(r, 8, 16), nA = e.A.length, ans = pbFr(nA, e.L);
  return GEN_LQ('pKad', { L: e.L, a: e.a, b: e.b, Ss: e.Ss, ev: e.nm, ans, work: [`S = ${e.Ss}, n(S) = ${e.L}`, `A = ${e.As}, n(A) = ${nA}`, `P(A) = ${pbEq(nA, e.L)}`] }, e.L <= 12 ? { fig: pbCardsFig(e.S, 'Number cards') } : {});
};
PB.pHuruf = (r, k) => {
  const w = r.p(PBWRD), L = w.split(''), n = L.length, cnt = {}; L.forEach(c => { cnt[c] = (cnt[c] || 0) + 1; });
  const reps = Object.keys(cnt).filter(c => cnt[c] > 1), kind = k == null ? r.p(['h', 'h', 'v', 'k']) : ['h', 'v', 'h', 'k'][k % 4];
  let ev, nA, dist;
  const U = Object.keys(cnt);
  if (kind === 'h') { const c = r.p(reps); ev = `the letter ${c}`; nA = cnt[c]; dist = 1; }
  else if (kind === 'v') { ev = 'a vowel'; nA = L.filter(c => PBVOK.includes(c)).length; dist = U.filter(c => PBVOK.includes(c)).length; }
  else { ev = 'a consonant'; nA = L.filter(c => !PBVOK.includes(c)).length; dist = U.filter(c => !PBVOK.includes(c)).length; }
  const ans = pbFr(nA, n); let claim = pbFr(dist, U.length); if (claim === ans) claim = pbFr(nA, U.length);
  const which = kind === 'h' ? ev : kind === 'v' ? 'a vowel (A, E, I, O, U)' : 'a consonant';
  return GEN_LQ('pHuruf', { w, n, ev, claim, ans, work: [`n(S) = ${n} cards`, `Number of cards with ${which} = ${nA}`, `P = ${pbEq(nA, n)}`] }, { fig: pbCardsFig(L, `Letter cards ${w}`) });
};
const PBJUL = [
  ['A dice is thrown.', 'getting the number 7', 0, 0, 6],
  ['A dice is thrown.', 'getting a number less than 7', 1, 6, 6],
  ['A dice is thrown.', 'getting the number 0', 0, 0, 6],
  ['A dice is thrown.', 'getting an even number', 2, 3, 6],
  ['A bag contains only 6 red marbles. A marble is taken at random.', 'getting a red marble', 1, 6, 6],
  ['A bag contains only 6 red marbles. A marble is taken at random.', 'getting a blue marble', 0, 0, 6],
  ['A number is chosen at random from S = {2, 4, 6, 8, 10}.', 'getting an even number', 1, 5, 5],
  ['A number is chosen at random from S = {2, 4, 6, 8, 10}.', 'getting an odd number', 0, 0, 5],
  ['A coin is tossed.', 'getting heads', 2, 1, 2],
  ['A card is chosen at random from the letter cards that form the word "BALL".', 'getting the letter Z', 0, 0, 4],
  ['A card is chosen at random from the letter cards that form the word "BALL".', 'getting the letter B', 2, 1, 4],
  ['A month is chosen at random from the 12 months in a year.', 'getting a month that has 32 days', 0, 0, 12],
  ['A month is chosen at random from the 12 months in a year.', 'getting a month that has at least 28 days', 1, 12, 12],
  ['A number is chosen at random from S = {3, 6, 9, 12}.', 'getting a multiple of 3', 1, 4, 4],
  ['A number is chosen at random from S = {1, 3, 5, 7, 9}.', 'getting a prime number', 2, 3, 5],
  ['A dice is thrown.', 'getting a whole number', 1, 6, 6]
];
PB.julat = (r, k) => {
  const [x, ev, t, a, b] = k == null ? r.p(PBJUL) : PBJUL[k % PBJUL.length], P = pbFr(a, b);
  const ans = t === 0 ? 'P = 0; the event is impossible' : t === 1 ? 'P = 1; the event is certain' : `P = ${P}; the event is possible`;
  const claim = t === 0 ? '1' : t === 1 ? '0' : '1';
  const work = t === 0 ? ['No outcome fulfils this event, n(A) = 0.', `P = 0 ÷ ${b} = 0, so the event is impossible.`] : t === 1 ? ['All the outcomes fulfil this event, n(A) = n(S).', `P = ${b} ÷ ${b} = 1, so the event is certain.`] : [`n(A) = ${a}, n(S) = ${b}`, `P = ${pbEq(a, b)}, which is between 0 and 1, so the event is possible.`];
  return GEN_LQ('julat', { x, ev, claim, ans, work });
};
const PBBS2 = [
  ['The probability of an event is from 0 to 1, including 0 and 1.', true, '0 ≤ P(A) ≤ 1.'],
  [('P(A) = ' + fr(5, 4) + ' is possible for an event A.'), false, (fr(5, 4) + ' > 1, whereas 0 ≤ P(A) ≤ 1.')],
  ['The probability of an event that will certainly happen is 1.', true, 'n(A) = n(S), so P(A) = 1.'],
  ['The probability of an event that is impossible is 1.', false, 'An event that is impossible has a probability of 0.'],
  ['P(A) = n(A) ÷ n(S), provided that all the outcomes are equally likely.', true, 'This is the formula for theoretical probability.'],
  [('The probability of getting heads when a fair coin is tossed is ' + fr(1, 2) + '.'), true, ('S = {Heads, Tails}, so P(heads) = ' + fr(1, 2) + '.')],
  [('The probability of getting the number 3 when a fair dice is thrown is ' + fr(1, 3) + '.'), false, ('Only one of the six outcomes, so P = ' + fr(1, 6) + '.')],
  ['The probability of an event can be negative if the event rarely happens.', false, 'Probability is never negative; its value is between 0 and 1.']
];
PB.pPutar = (r, k) => {
  const num = k == null ? r.f() < .5 : k % 2 === 0;
  if (num) {
    const n = r.p([5, 6, 8, 10]), e = pbEvent(r, 1, n, 1, 1), cs = ['tr', 'pk', 'am', 'gr', 'pu', 'pa'];
    return GEN_LQ('pPutar', { n, ev: e.nm, ans: pbFr(e.A.length, n), work: [`S = ${pbSet(e.S)}, n(S) = ${n}`, `A = ${pbSet(e.A)}, n(A) = ${e.A.length}`, `P(A) = ${pbEq(e.A.length, n)}`] }, { fig: pbSpinFig(pbRange(1, n).map((t, i) => ({ t, c: cs[i % (n % 6 === 1 ? 5 : 6)] })), `Spinner with ${n} numbered sectors`) });
  }
  const n = r.p([6, 8, 10]), sp = pbColSpin(r, n), cs = sp.cs, cnt = sp.cnt;
  const i = r.i(0, 2), two = r.f() < .3, j = (i + 1) % 3;
  const ev = two ? `the ${cs[i]} or ${cs[j]} sector` : `the ${cs[i]} sector`, kk = two ? cnt[i] + cnt[j] : cnt[i];
  return GEN_LQ('pPutar', { n, ev, ans: pbFr(kk, n), work: [`n(S) = ${n} sectors`, `Number of ${ev} = ${two ? `${cnt[i]} + ${cnt[j]} = ` : ''}${kk}`, `P = ${pbEq(kk, n)}`] }, { fig: sp.fig });
};
// pemutar berwarna dengan petunjuk (untuk ramal / games)
function pbColSpin(r, n) {
  const cs = pbShuf(r, ['red', 'blue', 'green', 'yellow']).slice(0, 3);
  let cnt; do { const a = r.i(1, n - 2), b = r.i(1, n - a - 1); cnt = [a, b, n - a - b]; } while (cnt[2] < 1);
  const secs = []; cs.forEach((c, m) => { for (let t = 0; t < cnt[m]; t++) secs.push({ t: n <= 8 ? c : c[0].toUpperCase(), c: PBCOL[c] }); });
  return { cs, cnt, fig: pbSpinFig(pbShuf(r, secs), `Spinner with ${n} sectors: ${cs.map((c, m) => `${cnt[m]} ${c}`).join(', ')}`, n <= 8 ? '' : cs.map(c => `${c[0].toUpperCase()} = ${c}`).join(', ')) };
}
PB.ramal = (r, k) => {
  const kind = k == null ? r.i(0, 3) : k % 4;
  let x, ask, evd, kk, den, fig = '';
  if (kind === 0) { const n = r.p([4, 5, 6, 8]), sp = pbColSpin(r, n), i = r.i(0, 2), g = pbGcd(sp.cnt[i], n); kk = sp.cnt[i]; den = n; const N = n / g * r.i(3, 20); x = `A spinner with ${n} equal sectors is shown in the diagram below. The spinner is spun ${N} times.`; ask = `number of times the pointer stops at the ${sp.cs[i]} sector`; evd = `the pointer stopping at the ${sp.cs[i]} sector`; fig = sp.fig; return pbRamalOut(x, ask, evd, kk, den, N, fig); }
  if (kind === 1) { const e = pbDiceEvent(r, false), g = pbGcd(e.A.length, 6), N = 6 / g * r.i(5, 40); return pbRamalOut(`A fair dice is thrown ${N} times.`, `number of times getting ${e.nm}`, `getting ${e.nm}`, e.A.length, 6, N, ''); }
  if (kind === 2) { const cs = pbShuf(r, PBCN).slice(0, 3), parts = cs.map(c => [c, r.i(1, 6)]), t = pbSum(parts.map(p => p[1])), i = r.i(0, 2), g = pbGcd(parts[i][1], t), N = t / g * r.i(5, 20); return pbRamalOut(`A bag contains ${pbDan(parts.map(([c, m]) => `${m} ${c} marbles`))}. A marble is taken at random, its colour is recorded and the marble is put back. This process is repeated ${N} times.`, `number of times a ${cs[i]} marble is taken`, `taking a ${cs[i]} marble`, parts[i][1], t, N, pbBagFig(parts)); }
  const N = 2 * r.i(15, 300), side = r.p(['heads', 'tails']);
  return pbRamalOut(`A fair coin is tossed ${N} times.`, `number of times getting ${side}`, `getting ${side}`, 1, 2, N, pbCoinFig());
};
function pbRamalOut(x, ask, evd, kk, den, N, fig) {
  const p = pbFr(kk, den), ans = kk * N / den, wrong = N - ans === ans ? 2 * ans : N - ans;
  return GEN_LQ('ramal', { x, ask, evd, p, N, ans: `${ans} times`, wrong, work: [`P(A) = ${pbEq(kk, den)}`, 'Expected frequency = P(A) × number of trials', `= ${p} × ${N} = ${ans}`] }, fig ? { fig } : {});
}
PB.k132 = r => {
  const C2 = r.p([['at least one head', ['(H, H)', '(H, T)', '(T, H)']], ['two tails', ['(T, T)']], ['one head and one tail', ['(H, T)', '(T, H)']], ['two identical faces', ['(H, H)', '(T, T)']]]);
  const c2 = { ev: C2[0], L: C2[1].join(', '), k: C2[1].length, p: pbFr(C2[1].length, 4) };
  const CD = r.p([['heads and an even number', 'H', [2, 4, 6]], ['tails and a prime number', 'T', [2, 3, 5]], ['heads and a number greater than 4', 'H', [5, 6]], ['tails and the number 6', 'T', [6]], ['heads and a multiple of 3', 'H', [3, 6]], ['tails and an odd number', 'T', [1, 3, 5]]]);
  const cd = { ev: CD[0], L: CD[2].map(v => `(${CD[1]}, ${v})`).join(', '), k: CD[2].length, p: pbFr(CD[2].length, 12) };
  const e = pbRangeData(r, 8, 12), g = pbGcd(e.A.length, e.L);
  const kd = { L: e.L, a: e.a, b: e.b, ev: e.nm, As: e.As, k: e.A.length, p: pbFr(e.A.length, e.L), N: e.L / g * r.i(3, 12) }; kd.E = kd.k * kd.N / e.L;
  let d1, d2; do { d1 = pbEvent(r, 1, 6, 1, 1); d2 = pbEvent(r, 1, 6, 1, 1); } while (d1.A.length === d2.A.length || d1.nm === d2.nm);
  const dd = { e1: d1.nm, e2: d2.nm, As: pbSet(d1.A), Bs: pbSet(d2.A), k1: d1.A.length, k2: d2.A.length, p1: pbFr(d1.A.length, 6), p2: pbFr(d2.A.length, 6), W: d1.A.length > d2.A.length ? 'A' : 'B' };
  const v = vq('k132', { c2, cd, kd, dd });
  return { q: v.q, ans: v.ans, work: v.work };
};

/* ---------- 13.3 ---------- */
const PBCTX = [
  ['it rains tomorrow', 'it does not rain tomorrow'],
  ['Amir passes the driving test', 'Amir does not pass the driving test'],
  ['the school netball team wins the final', 'the team does not win the final'],
  ['the school bus arrives late on a certain day', 'the school bus does not arrive late on that day'],
  ['a pupil chosen at random wears spectacles', 'the pupil does not wear spectacles'],
  ['an egg chosen at random is cracked', 'the egg is not cracked'],
  ['the traffic light is red when a car arrives at the junction', 'the traffic light is not red when the car arrives'],
  ['Siti answers the quiz question correctly', 'Siti does not answer the quiz question correctly']
];
PB.comp = (r, kind) => {
  kind = kind || r.p(['fr', 'fr', 'dec', 'pct']);
  const [ev, evc] = r.p(PBCTX);
  let pa, ans, work;
  if (kind === 'fr') { let p, q; do { q = r.p([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20]); p = r.i(1, q - 1); } while (pbGcd(p, q) !== 1); pa = `${fr(p, q)}`; ans = `${fr(q - p, q)}`; work = ['P(A′) = 1 − P(A)', `= 1 − ${pa}`, `= ${fr(q, q)} − ${fr(p, q)}`, `= ${ans}`]; }
  else { let h; do h = r.i(5, 95); while (h % 10 === 0 && r.f() < .7); pa = kind === 'dec' ? pbH(h) : `${h}%`; ans = kind === 'dec' ? pbH(100 - h) : `${100 - h}%`; work = ['P(A′) = 1 − P(A)', kind === 'dec' ? `= 1 − ${pa}` : `= 100% − ${pa}`, `= ${ans}`]; }
  return GEN_LQ('comp', { pa, ans, ev, evc, work });
};
function pbVData(r, lo, hi) {
  if (r.f() < .3) { const w = r.p(PBWDU), S = w.split(''), A = S.filter(c => PBVOK.includes(c)), C = S.filter(c => !PBVOK.includes(c)); if (A.length >= 1 && C.length >= 2) return { S, A, C, Ss: pbSet(S), As: pbSet(A), Cs: pbSet(C), L: S.length, nm: 'a vowel', cn: 'a consonant', desc: `a letter from the word "${w}"` }; }
  return pbRangeData(r, lo, hi);
}
PB.vennA = r => {
  const e = pbVData(r, 7, 12), mi = r.i(0, e.C.length - 1), miss = e.C[mi], wrong = pbSet(e.C.filter((_, i) => i !== mi));
  return GEN_LQ('vennA', { Ss: e.Ss, As: e.As, Cs: e.Cs, nc: e.C.length, wrong, miss, ans: `A′ = ${e.Cs}`, work: ['A′ is the set of all the elements of S that are not elements of A.', `A′ = ${e.Cs}`] }, { fig: pbVennFig(e.S, e.A) });
};
PB.descComp = (r, k) => {
  const dice = k == null ? r.f() < .5 : k % 2 === 0, e = dice ? pbDiceEvent(r, false) : pbRangeData(r, 8, 12);
  const Cs = pbSet(e.C), ans = `A′ is the event of getting ${e.cn}; A′ = ${Cs}`;
  const Ss = pbSet(e.S);
  const x = dice ? 'A dice is thrown.' : `A number is chosen at random from S = ${Ss}.`;
  return GEN_LQ('descComp', { x, ev: e.nm, ans, work: [`A = ${pbSet(e.A)}`, `A′ = elements of S that are not elements of A = ${Cs}`, `In words: A′ is the event of getting ${e.cn}.`] }, dice ? { fig: pbDiceFig([1, 2, 3, 4, 5, 6], 'Six faces of a dice') } : {});
};
const PBBS3 = [
  ['P(A) + P(A′) = 1', true, 'A and A′ together cover all the outcomes in S.'],
  ['If P(A) = 0.3, then P(A′) = 0.3.', false, 'P(A′) = 1 − 0.3 = 0.7.'],
  ['A′ contains all the elements in S that are not elements of A.', true, 'That is the definition of the complement of an event.'],
  ['If A is the event of getting an even number when a dice is thrown, then A′ is the event of getting an odd number.', true, 'A = {2, 4, 6}, so A′ = {1, 3, 5}, which are odd numbers.'],
  ['n(A) + n(A′) = n(S)', true, 'Every element of S is either in A or in A′.'],
  ['The complement of the event ‘it rains’ is ‘hot weather’.', false, 'The complement of ‘it rains’ is ‘it does not rain’.'],
  ['P(A′) can have a value greater than 1.', false, 'P(A′) = 1 − P(A) and 0 ≤ P(A) ≤ 1, so 0 ≤ P(A′) ≤ 1.'],
  ['If P(A) = 1, then P(A′) = 0.', true, 'P(A′) = 1 − 1 = 0.']
];
const PBCC1 = [
  r => { const cs = pbShuf(r, PBCN).slice(0, r.i(2, 4)), parts = cs.map(c => [c, r.i(2, 7)]), i = r.i(0, cs.length - 1); return { x: `A bag contains ${pbDan(parts.map(([c, m]) => `${m} ${c} marbles`))}.`, pk: 'A marble is chosen at random.', ev: `the marble chosen is ${cs[i]}`, en: `the marble chosen is not ${cs[i]}`, nA: parts[i][1], t: pbSum(parts.map(p => p[1])), fig: pbBagFig(parts) }; },
  r => { const t = r.i(28, 42), b = r.i(5, 16); return { x: `A class has ${t} pupils. ${b} of them wear spectacles.`, pk: 'A pupil is chosen at random.', ev: 'the pupil wears spectacles', en: 'the pupil does not wear spectacles', nA: b, t }; },
  r => { const a = r.i(3, 12), b = r.i(3, 12), c = r.i(2, 9); return { x: `A pencil case contains ${a} blue pens, ${b} black pens and ${c} red pens.`, pk: 'A pen is taken at random.', ev: 'the pen is black', en: 'the pen is not black', nA: b, t: a + b + c }; },
  r => { const a = r.i(4, 15), b = r.i(4, 15), c = r.i(3, 10); return { x: `A basket contains ${a} apples, ${b} oranges and ${c} pears.`, pk: 'A fruit is taken at random.', ev: 'the fruit is an orange', en: 'the fruit is not an orange', nA: b, t: a + b + c }; },
  r => { const t = r.p([24, 30, 36, 48, 60]), k = r.i(2, 9); return { x: `A tray contains ${t} eggs. ${k} of them are cracked.`, pk: 'An egg is chosen at random.', ev: 'the egg is cracked', en: 'the egg is not cracked', nA: k, t }; }
];
PB.compCount = (r, k) => {
  let c; do c = (k == null ? r.p(PBCC1) : PBCC1[k % PBCC1.length])(r); while (2 * c.nA === c.t);
  const pA = pbFr(c.nA, c.t), ans = pbFr(c.t - c.nA, c.t);
  return GEN_LQ('compCount', Object.assign(c, { pA, ans, work: [`A is the event that ${c.ev}.`, `P(A) = ${pbEq(c.nA, c.t)}`, `P(A′) = 1 − P(A) = 1 − ${pA} = ${ans}`] }), c.fig ? { fig: c.fig } : {});
};
PB.vennP = r => {
  const e = pbVData(r, 8, 15), nc = e.C.length, ans = pbFr(nc, e.L), pA = pbFr(e.A.length, e.L);
  const o = GEN_LQ('vennP', { pA, ans, work: [`n(S) = ${e.L}, n(A) = ${e.A.length}, n(A′) = ${nc}`, `P(A′) = ${pbEq(nc, e.L)}`] });
  o.fig = pbVennFig(e.S, e.A, o.q.includes('shaded') ? 'comp' : '');
  if (o.q.includes('show that')) o.work = [`n(S) = ${e.L}, n(A) = ${e.A.length}, n(A′) = ${nc}`, `P(A) = ${pbEq(e.A.length, e.L)}`, `P(A′) = ${pbEq(nc, e.L)}`, `P(A) + P(A′) = ${fr(e.A.length, e.L)} + ${fr(nc, e.L)} = ${fr(e.L, e.L)} = 1`];
  return o;
};
const PBCC = [
  { S: t => `a class that has ${t} pupils`, not: 'a pupil chosen at random is not a member of the Scouts Club', ask: 'number of members of the Scouts Club in the class', noun: 'pupils', yes: 'members of the Scouts Club', u: 'pupils' },
  { S: t => `a tray containing ${t} eggs`, not: 'an egg chosen at random is not cracked', ask: 'number of cracked eggs', noun: 'eggs', yes: 'cracked eggs', u: 'eggs' },
  { S: t => `a tin containing ${t} biscuits`, not: 'a biscuit chosen at random is not chocolate-flavoured', ask: 'number of chocolate-flavoured biscuits', noun: 'biscuits', yes: 'chocolate-flavoured biscuits', u: 'biscuits' },
  { S: t => `a reading corner that has ${t} books`, not: 'a book chosen at random is not a storybook', ask: 'number of storybooks', noun: 'books', yes: 'storybooks', u: 'books' }
];
PB.cariComp = (r, k) => {
  const c = k == null ? r.p(PBCC) : PBCC[k % PBCC.length];
  let q, p, m; do { q = r.p([3, 4, 5, 6, 8, 10]); p = r.i(1, q - 1); m = r.i(3, 10); } while (pbGcd(p, q) !== 1 || q * m > 60 || 2 * p >= q);
  const t = q * m, nA = p * m, pc = `${fr(q - p, q)}`, pa = `${fr(p, q)}`, wrong = t - nA;
  return GEN_LQ('cariComp', { c, t, pc, nA, wrong, ans: `${nA} ${c.u}`, work: [`P(A) = 1 − P(A′) = 1 − ${pc} = ${pa}`, `n(A) = P(A) × n(S) = ${pa} × ${t} = ${nA}`] });
};
PB.k133 = r => {
  const v = pbRangeData(r, 10, 15); v.ev = v.nm; v.nc = v.C.length; v.p = pbFr(v.nc, v.L);
  let pw; do { const q = r.p([5, 6, 8, 9, 10, 12]), p = r.i(1, Math.min(3, q - 1)), m = r.i(4, 15); pw = { q, p, m, pc: `${fr(q - p, q)}`, pa: `${fr(p, q)}`, k: p * m, t: q * m, ok: pbGcd(p, q) === 1 }; } while (!pw.ok);
  let bg; do { const q = r.p([5, 7, 8, 9, 11, 12]), p = r.i(1, q - 1), m = r.i(2, 6); bg = { pc: `${fr(q - p, q)}`, pa: `${fr(p, q)}`, r: p * m, t: q * m, b: (q - p) * m, ok: pbGcd(p, q) === 1 }; } while (!bg.ok);
  let tj; do { const t = r.p([100, 120, 150, 200, 240, 300]), h = r.p([15, 20, 25, 30, 35, 40, 45]), no = t * h / 100, add = r.p([10, 20, 25, 30, 40, 50]); tj = { t, pd: pbH(h), no, yes: t - no, add, pn: pbFr(no, t + add), ok: Number.isInteger(no) }; } while (!tj.ok);
  const o = vq('k133', { v, pw, bg, tj });
  return { q: o.q, ans: o.ans, work: o.work };
};

/* ---------- 13.4 ---------- */
function pbBag(r, maxT = 24) {
  let parts, t; do { const cs = pbShuf(r, PBCN).slice(0, r.i(2, 4)); parts = cs.map(c => [c, r.i(1, 9)]); t = pbSum(parts.map(p => p[1])); } while (t > maxT || t < 6);
  return { parts, t, desc: pbDan(parts.map(([c, m]) => `${m} ${c} marbles`)) };
}
PB.guli = r => {
  const B = pbBag(r), two = B.parts.length >= 3 && r.f() < .3, i = r.i(0, B.parts.length - 1), j = (i + 1) % B.parts.length;
  const c = two ? `${B.parts[i][0]} or ${B.parts[j][0]}` : B.parts[i][0], nc = two ? B.parts[i][1] + B.parts[j][1] : B.parts[i][1], ans = pbFr(nc, B.t);
  return GEN_LQ('guli', { desc: B.desc, c, nc, t: B.t, ans, work: [`Total marbles, n(S) = ${B.parts.map(p => p[1]).join(' + ')} = ${B.t}`, `Number of ${c} marbles = ${two ? `${B.parts[i][1]} + ${B.parts[j][1]} = ` : ''}${nc}`, `P = ${pbEq(nc, B.t)}`] }, { fig: pbBagFig(B.parts) });
};
PB.cabutan = r => {
  let T, k; do { T = r.p([40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500]); k = r.i(1, 12); } while (k >= T / 4 || (pbGcd(k, T) === 1 && r.f() < .5));
  return GEN_LQ('cabutan', { T, k, ans: pbFr(k, T), work: [`n(S) = ${T}, n(A) = ${k}`, `P(A) = ${pbEq(k, T)}`] });
};
const PBHAR = [
  r => { const t = r.i(28, 40), b = r.i(10, t - 10); return { x: `A class has ${t} pupils. ${b} of them are boys.`, pk: 'A pupil is chosen at random to be the class monitor.', ev: 'a girl being chosen', nA: t - b, t, w0: `Girls = ${t} − ${b} = ${t - b}` }; },
  r => { const E = r.p([['getting a month that has 31 days', ['January', 'March', 'May', 'July', 'August', 'October', 'December']], ['getting a month that starts with the letter J', ['January', 'June', 'July']], ['getting a month that starts with the letter M', ['March', 'May']], ['getting a month whose name ends with the letter "y"', ['January', 'February', 'May', 'July']], ['getting a month that starts with the letter A', ['April', 'August']]]); return { x: 'A month is chosen at random from the 12 months in a year.', pk: '', ev: E[0], nA: E[1].length, t: 12, w0: `A = ${pbSet(E[1])}` }; },
  r => { const E = r.p([['getting a day that starts with the letter S', ['Saturday', 'Sunday']], ['getting a day that starts with the letter T', ['Tuesday', 'Thursday']], ['getting a day whose name has six letters', ['Monday', 'Friday', 'Sunday']], ['getting a day that starts with the letter W', ['Wednesday']]]); return { x: 'A day of the week is chosen at random.', pk: '', ev: E[0], nA: E[1].length, t: 7, w0: `A = ${pbSet(E[1])}` }; },
  r => { const a = r.i(2, 9), b = r.i(2, 9), c = r.i(2, 9), big = r.f() < .4; return { x: `A purse contains ${a} 10 sen coins, ${b} 20 sen coins and ${c} 50 sen coins.`, pk: 'A coin is taken out at random.', ev: big ? 'getting a coin worth more than 10 sen' : 'getting a 20 sen coin', nA: big ? b + c : b, t: a + b + c, w0: big ? `20 sen and 50 sen coins = ${b} + ${c} = ${b + c}` : `20 sen coins = ${b}` }; },
  r => { const a = r.i(3, 12), b = r.i(3, 12), c = r.i(3, 12); return { x: `In a refrigerator there are ${a} cans of orange drink, ${b} cans of soda and ${c} boxes of milk.`, pk: 'A drink container is taken at random.', ev: 'getting a canned drink', nA: a + b, t: a + b + c, w0: `Canned drinks = ${a} + ${b} = ${a + b}` }; },
  r => { const t = r.p([30, 32, 35, 36, 40]), k = r.i(8, 20); return { x: `In a school bus there are ${t} pupils. ${k} of them are Form 2 pupils.`, pk: 'A pupil is chosen at random.', ev: 'the pupil chosen not being a Form 2 pupil', nA: t - k, t, w0: `Not Form 2 pupils = ${t} − ${k} = ${t - k}` }; }
];
PB.harian = (r, k) => {
  const c = (k == null ? r.p(PBHAR) : PBHAR[k % PBHAR.length])(r), ans = pbFr(c.nA, c.t);
  return GEN_LQ('harian', { x: c.x, pk: c.pk, ev: c.ev, ans, work: [`n(S) = ${c.t}`, c.w0, `P(A) = ${pbEq(c.nA, c.t)}`] });
};
PB.cariBil = r => {
  let p, q, m; do { q = r.i(3, 10); p = r.i(1, q - 1); m = r.i(2, 6); } while (pbGcd(p, q) !== 1);
  const rr = p * m, t = q * m, b = t - rr, pf = `${fr(p, q)}`;
  return GEN_LQ('cariBil', { r: rr, p: pf, b, t });
};
PB.tambah = r => {
  let rr, b, a, k, k2; do { rr = r.i(2, 9); b = r.i(3, 10); k = r.i(1, 6); k2 = r.i(1, b - 1); a = r.i(1, 12); } while (pbFr(rr, rr + b + a) === `${fr(rr, rr + b + a)}` && r.f() < .8);
  return GEN_LQ('tambah', { r: rr, b, k, k2, a, pt: pbFr(rr, rr + b + a) });
};
PB.jadual2 = r => {
  const [K1, K2] = r.p([['Science Club', 'Mathematics Club'], ['Chess Club', 'Robotics Club'], ['Art Club', 'Music Club'], ['Language Club', 'Computer Club']]);
  const v = [[r.i(5, 20), r.i(5, 20)], [r.i(5, 20), r.i(5, 20)]], gi = r.i(0, 1), g = ['boy', 'girl'][gi];
  const row1 = v[0][0] + v[0][1], row2 = v[1][0] + v[1][1], tot = row1 + row2, col = v[0][gi] + v[1][gi];
  const o = GEN_LQ('jadual2', { K1, K2, g, a1: v[0][gi], row1, row2, tot, col, colW: `${v[0][gi]} + ${v[1][gi]}` });
  o.fig = pbTabFig([['', 'Boys', 'Girls'], [K1, v[0][0], v[0][1]], [K2, v[1][0], v[1][1]]], 'Table of the number of club members');
  return o;
};
PB.k134 = r => {
  let kk; do { const q = r.p([3, 4, 5, 6, 8]), p = r.i(1, q - 1), m = r.i(3, 8); kk = { t: q * m, p: `${fr(p, q)}`, m: p * m, y: (q - p) * m, x: r.i(1, p * m - 1), ok: pbGcd(p, q) === 1 && p * m >= 2 }; } while (!kk.ok);
  let t3; do { const D = r.p([12, 20, 24, 30, 15]), dv = pbRange(2, D - 1).filter(d => D % d === 0), d1 = r.p(dv), d2 = r.p(dv); const gr = D - D / d1 - D / d2; t3 = { pr: `${fr(1, d1)}`, pb: `${fr(1, d2)}`, D, gr, ok: d1 !== d2 && gr > 0 }; if (t3.ok) { t3.pg = pbFr(gr, D); const g = pbGcd(gr, D), m = r.i(1, 4); t3.g = gr / g * m; t3.t = D / g * m; } } while (!t3.ok);
  let tb; do { const rr = r.i(2, 8), b = r.i(4, 12), q = r.p([2, 3, 4, 5]), p = r.i(1, q - 1); const num = p * (rr + b) - q * rr, den = q - p; tb = { r: rr, b, p, q, pt: `${fr(p, q)}`, x: num / den, ok: pbGcd(p, q) === 1 && num > 0 && num % den === 0 && num / den <= 30 }; } while (!tb.ok);
  const E = r.p([['a multiple of 3', [3, 6]], ['a prime number', [2, 3, 5]], ['a number greater than 4', [5, 6]], ['the number 6', [6]], ['a factor of 6', [1, 2, 3, 6]]]), k = E[1].length, N = 6 / pbGcd(k, 6) * r.i(4, 20);
  const dg = { A: vnama(), ev: E[0], As: pbSet(E[1]), k, p: pbFr(k, 6), pl: pbFr(6 - k, 6), N, lose: (6 - k) * N / 6 };
  const v = vq('k134', { kk, t3, tb, dg });
  return { q: v.q, ans: v.ans, work: v.work };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '13.1': {
    m: [() => PB.ruangSampel(pbRG), () => PB.kebExp(pbRG), () => PB.kebExp(pbRG), () => PB.bs(pbRG, PBBS1)],
    s: [() => PB.jadual(pbRG), () => PB.jangka(pbRG), () => PB.cubaan(pbRG)],
    k: [() => PB.k131(pbRG)]
  },
  '13.2': {
    m: [() => PB.setA(pbRG), () => PB.pDadu(pbRG), () => PB.pHuruf(pbRG), () => PB.julat(pbRG), () => PB.bs(pbRG, PBBS2)],
    s: [() => PB.pKad(pbRG), () => PB.pPutar(pbRG), () => PB.ramal(pbRG)],
    k: [() => PB.k132(pbRG)]
  },
  '13.3': {
    m: [() => PB.comp(pbRG), () => PB.comp(pbRG), () => PB.vennA(pbRG), () => PB.descComp(pbRG), () => PB.bs(pbRG, PBBS3)],
    s: [() => PB.compCount(pbRG), () => PB.vennP(pbRG), () => PB.cariComp(pbRG)],
    k: [() => PB.k133(pbRG)]
  },
  '13.4': {
    m: [() => PB.guli(pbRG), () => PB.cabutan(pbRG), () => PB.harian(pbRG)],
    s: [() => PB.cariBil(pbRG), () => PB.tambah(pbRG), () => PB.jadual2(pbRG)],
    k: [() => PB.k134(pbRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
// 13.1
WG.ruangSampel = i => PB.ruangSampel(pbRW, i * 5 + 3);
WG.kebExp = i => PB.kebExp(pbRW, i);
WG.bs1 = i => PB.bs(pbRW, PBBS1, [0, 2, 3, 5][i % 4] + wri(0, 1) * [6, 2, 4, 2][i % 4]);
WG.jadual = i => PB.jadual(pbRW, i);
WG.jangka = i => PB.jangka(pbRW, i * 3 + 1);
WG.cubaan = () => PB.cubaan(pbRW);
WG.k131 = () => PB.k131(pbRW);
// 13.2
WG.setA = () => PB.setA(pbRW);
WG.pDadu = i => PB.pDadu(pbRW, i);
WG.pHuruf = i => PB.pHuruf(pbRW, i);
WG.julat = i => PB.julat(pbRW, i * 5 + wri(0, 4));
WG.bs2 = i => PB.bs(pbRW, PBBS2, [1, 4][i % 2] + wri(0, 1) * 2);
WG.pKad = () => PB.pKad(pbRW);
WG.pPutar = i => PB.pPutar(pbRW, i);
WG.ramal = i => PB.ramal(pbRW, i);
WG.k132 = () => PB.k132(pbRW);
// 13.3
WG.compFr = () => PB.comp(pbRW, 'fr');
WG.compDec = () => PB.comp(pbRW, 'dec');
WG.compPct = () => PB.comp(pbRW, 'pct');
WG.vennA = () => PB.vennA(pbRW);
WG.descComp = i => PB.descComp(pbRW, i);
WG.bs3 = i => PB.bs(pbRW, PBBS3, [1, 6][i % 2] + wri(0, 1) * [4, 1][i % 2]);
WG.compCount = i => PB.compCount(pbRW, i * 2);
WG.vennP = () => PB.vennP(pbRW);
WG.cariComp = i => PB.cariComp(pbRW, i);
WG.k133 = () => PB.k133(pbRW);
// 13.4
WG.guli = () => PB.guli(pbRW);
WG.cabutan = () => PB.cabutan(pbRW);
WG.harian = i => PB.harian(pbRW, i);
WG.cariBil = () => PB.cariBil(pbRW);
WG.tambah = () => PB.tambah(pbRW);
WG.jadual2 = () => PB.jadual2(pbRW);
WG.k134 = () => PB.k134(pbRW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '13.1': [['m', 'ruangSampel', 7], ['m', 'kebExp', 7], ['m', 'bs1', 4], ['s', 'jadual', 4], ['s', 'jangka', 3], ['s', 'cubaan', 2], ['k', 'k131', 3]],
  '13.2': [['m', 'setA', 5], ['m', 'pDadu', 4], ['m', 'pHuruf', 4], ['m', 'julat', 3], ['m', 'bs2', 2], ['s', 'pKad', 3], ['s', 'pPutar', 3], ['s', 'ramal', 3], ['k', 'k132', 3]],
  '13.3': [['m', 'compFr', 4], ['m', 'compDec', 2], ['m', 'compPct', 2], ['m', 'vennA', 4], ['m', 'descComp', 4], ['m', 'bs3', 2], ['s', 'compCount', 3], ['s', 'vennP', 3], ['s', 'cariComp', 3], ['k', 'k133', 3]],
  '13.4': [['m', 'guli', 7], ['m', 'cabutan', 5], ['m', 'harian', 6], ['s', 'cariBil', 4], ['s', 'tambah', 3], ['s', 'jadual2', 2], ['k', 'k134', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function pbOptsFr(n, d, cands) {
  const A = pbFr(n, d), seen = new Set([A]), w = [];
  for (const [cn, cd] of shuffle(cands)) { if (!cd || cn < 0) continue; const s = pbFr(cn, cd); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  const g = pbGcd(n, d) || 1, nn = n / g, dd = d / g;
  for (let k = 1; w.length < 3 && k < 60; k++) { const v = nn + (k % 2 ? 1 : -1) * Math.ceil(k / 2); if (v < 1) continue; const s = pbFr(v, dd); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
function pbOptsN(ans, cands, f) {
  const A = f(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (!Number.isInteger(c) || c < 0) continue; const s = f(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const v = ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.max(1, Math.round(ans / 10)); if (v < 0) continue; const s = f(v); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
function pbOptsT(ans, cands) {
  const w = shuffle(cands.filter(c => c !== ans)).filter((c, i, a) => a.indexOf(c) === i).slice(0, 3), opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const pbMcq = (q, fig, o) => ({ type: 'mcq', q, fig: fig || '', opts: o.opts, c: o.c });
const pbKali = v => `${v} times`;
const CQGEN = {
  eksperimen: [
    () => { const d = pbKxData(pbRG); return pbMcq(`${d.c} and ${d.e}. What is the experimental probability of ${d.en}?`, '', pbOptsFr(d.f, d.n, [[d.f, d.n - d.f], [d.n - d.f, d.n], [1, d.f], [d.f, 2 * d.n]])); },
    () => {
      const e = pick([1, 2, 3, 4, 5, 6].map(i => PBEXP[i]))(pbRG), S = e.S, n = S.length, i1 = ri(0, n - 1); let i2; do i2 = ri(0, n - 1); while (i2 === i1);
      const ans = pbSet(S), c = [pbSet(S.filter((_, i) => i !== i1)), pbSet(S.filter((_, i) => i !== i2)), pbSet(S.concat([e.ex]))];
      return pbMcq(`${e.desc} What is the sample space, S?`, e.fig, pbOptsT(ans, c));
    },
    () => { const d = pbKxData(pbRG), g = pbGcd(d.f, d.n), pd = d.n / g, pn = d.f / g; let m; do m = ri(2, 10); while (pd * m > 2000); const N = pd * m, ans = pn * m; return pbMcq(`The experimental probability of ${d.en} is ${pbFr(d.f, d.n)}. If ${d.X[3](N)}, ${d.X[4]}?`, '', pbOptsN(ans, [N - ans, d.f, Math.round(N / 2), ans + pn, ans * 2], pbKali)); }
  ],
  teori: [
    () => { const e = pbDiceEvent(pbRG, Math.random() < .25), k = e.A.length; return pbMcq(`A fair dice is thrown. What is the probability of getting ${e.nm}?`, pbDiceFig([1, 2, 3, 4, 5, 6]), pbOptsFr(k, 6, [[k, 6 - k], [6 - k, 6], [1, k], [k + 1, 6], [k, 12]])); },
    () => { const n = pick([4, 5, 6, 8]), sp = pbColSpin(pbRG, n), i = ri(0, 2), k = sp.cnt[i]; return pbMcq(`A spinner with ${n} equal sectors is spun once. What is the probability that the pointer stops at the ${sp.cs[i]} sector?`, sp.fig, pbOptsFr(k, n, [[k, n - k], [n - k, n], [1, 3], [1, n], [k + 1, n]])); },
    () => {
      if (Math.random() < .5) { const ok = shuffle(['0', '1', fr(1, 2), fr(3, 4), '0.6', fr(2, 5), '0.25', '45%']).slice(0, 3), bad = pick([fr(5, 4), '1.2', fr(3, 2), '120%', fr(7, 5), '1.05']), opts = shuffle([bad, ...ok]); return { type: 'mcq', q: 'Which of the following is <b>NOT</b> a probability value?', fig: '', opts, c: opts.indexOf(bad) }; }
      const [x, ev, t, a, b] = pick(PBJUL), ans = t === 0 ? '0' : t === 1 ? '1' : pbFr(a, b), base = ['0', '1', fr(1, 2), t === 2 ? pbFr(a + 1, b + 1) : pbFr(1, b)];
      return pbMcq(`${x} What is the probability that ${ev}?`, '', pbOptsT(ans, base));
    }
  ],
  pelengkap: [
    () => { let p, q; do { q = pick([4, 5, 6, 7, 8, 9, 10, 12]); p = ri(1, q - 1); } while (pbGcd(p, q) !== 1 || 2 * p === q); return pbMcq(`Given P(A) = ${fr(p, q)}. What is P(A′)?`, '', pbOptsFr(q - p, q, [[p, q], [q, p], [q - p, p], [1, q], [q - 1, q]])); },
    () => {
      let h; do h = ri(5, 95); while (h === 50); const pct = Math.random() < .5, f = v => (pct ? `${v}%` : pbH(v)), ans = f(100 - h);
      const c = [h, 110 - h, 90 - h, 105 - h, 95 - h, h + 10].filter(v => v >= 1 && v <= 99 && v !== 100 - h).map(f);
      const [ev, evc] = pick(PBCTX);
      return pbMcq(`The probability that ${ev} is ${f(h)}. What is the probability that ${evc}?`, '', pbOptsT(ans, c));
    },
    () => { const e = pbVData(pbRG, 7, 10), C = e.C; return pbMcq('Based on the Venn diagram, what is A′?', pbVennFig(e.S, e.A), pbOptsT(e.Cs, [e.As, e.Ss, pbSet(C.slice(1)), pbSet(C.slice(0, -1))])); }
  ],
  masalah: [
    () => { const B = pbBag(pbRG), i = ri(0, B.parts.length - 1), k = B.parts[i][1]; return pbMcq(`A marble is taken at random from this jar. What is the probability of getting a ${B.parts[i][0]} marble?`, pbBagFig(B.parts), pbOptsFr(k, B.t, [[k, B.t - k], [B.t - k, B.t], [1, B.parts.length], [1, k], [k, B.t + 1]])); },
    () => { let T, k; do { T = pick([50, 80, 100, 120, 200, 250, 400, 500]); k = ri(2, 10); } while (k >= T / 4); const N = vnama(); return pbMcq(`${T} lucky draw tickets are sold. ${N} buys ${k} tickets. What is the probability that ${N} wins the main prize?`, '', pbOptsFr(k, T, [[1, T], [k, T - k], [T - k, T], [1, k], [k, 100]])); },
    () => { let p, q, m; do { q = ri(3, 8); p = ri(1, q - 1); m = ri(2, 6); } while (pbGcd(p, q) !== 1); const r0 = p * m, t = q * m, b = t - r0; return pbMcq(`A bag contains ${r0} red marbles and some blue marbles. P(red) = ${fr(p, q)}. How many blue marbles are there?`, pbBagFig([['red', r0], ['blue', '?']]), pbOptsN(b, [t, q - p, r0, b + p, q], v => `${v}`)); }
  ]
};
const CQT = { eksperimen: 'Experimental probability', teori: 'Theoretical probability', pelengkap: 'Complement of an event', masalah: 'Problem solving' };
function pbCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.teori;
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['eksperimen', 'teori', 'teori', 'pelengkap', 'masalah'] : Object.keys(CQT);
  return pbCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return pbCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
