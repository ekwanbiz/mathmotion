// Penjana soalan matematik. Tulen: tiada DOM, boleh diuji dalam Node.
const abs = Math.abs;
const n = v => (v < 0 ? '−' : '') + abs(v);            // paparan nombor (tanda tolak sebenar)
const p = v => v < 0 ? `(${n(v)})` : n(v);             // nombor selepas operasi: negatif berkurung
const cx = a => a === 1 ? 'x' : a === -1 ? '−x' : n(a) + 'x';
const lin = (a, b) => !a ? n(b) : cx(a) + (b ? (b < 0 ? ' − ' : ' + ') + abs(b) : ''); // ax + b
const split = v => String(v).split('').map((d, i, s) => +d * 10 ** (s.length - 1 - i)).filter(Boolean); // 245 -> 200,40,5
const digitwise = (a, b, f) => { let r = 0; for (let k = 1; k <= Math.max(a, b); k *= 10) r += f(Math.floor(a / k) % 10, Math.floor(b / k) % 10) * k; return r; };
const noCarry = (a, b) => digitwise(a, b, (x, y) => (x + y) % 10);   // lupa bawa ke hadapan
const noBorrow = (a, b) => digitwise(a, b, (x, y) => abs(x - y));    // tolak digit kecil daripada besar
const near = a => [a - 1, a + 1, a + 2, a - 2];

function tools(rand) {
  const int = (a, b) => a + Math.min(b - a, Math.floor(rand() * (b - a + 1)));
  const pick = l => l[int(0, l.length - 1)];
  return { int, pick, coin: () => rand() < .5, sign: v => rand() < .5 ? -v : v,
    shuffle: l => { for (let i = l.length - 1; i > 0; i--) { const j = int(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; } };
}

/* ---------- penerangan langkah ---------- */
function stepsAS(a, b, op) { // tambah/tolak ikut nilai tempat: 25 + 10 = 35, kemudian 35 + 7 = 42.
  const f = op === '+' ? 1 : -1, s = split(b); if (!s.length) s.push(0); let v = a;
  return s.map(k => { const r = v + f * k, t = `${v} ${op} ${k} = ${r}`; v = r; return t; }).join(', kemudian ') + '.';
}
function mulExplain(a, b) { const s = split(a); return s.length < 2 ? `${a} × ${b} = ${a * b}.`
  : `${a} × ${b} = ${s.map(k => `${k} × ${b}`).join(' + ')} = ${s.map(k => k * b).join(' + ')} = ${a * b}.`; }

/* ---------- Dunia 1: tambah & tolak ---------- */
const plus = (a, b) => ({ text: `${a} + ${b} = ?`, ans: a + b, wrong: [a + b + 10, a + b - 10, noCarry(a, b), noCarry(a, b), ...near(a + b)], explain: stepsAS(a, b, '+') });
const minus = (a, b) => ({ text: `${a} − ${b} = ?`, ans: a - b, wrong: [a - b + 10, a - b - 10, noBorrow(a, b), noBorrow(a, b), ...near(a - b)], explain: stepsAS(a, b, '−') });
function w1(t, { int, pick, coin }) {
  if (t === 1) { if (coin()) return plus(int(2, 12), int(2, 9)); const b = int(2, 9); return minus(b + int(1, 10), b); }
  if (t === 2) { if (coin()) return plus(int(12, 55), int(11, 44)); const b = int(11, 45); return minus(b + int(5, 50), b); }
  const kind = pick(t === 3 ? ['+', '−', 'k+', 'k−'] : ['+', '−', 'k+', 'k−', '3', '3']);
  const [lo, hi] = t === 3 ? [25, 95] : t === 4 ? [105, 380] : [180, 490];
  const a = int(lo, hi), b = int(lo, hi) - (t === 4 ? 80 : 0), s = a + b;
  if (kind === '+') return plus(a, b);
  if (kind === '−') return minus(s, b);
  if (kind === 'k+') return { text: `□ + ${b} = ${s}`, ans: a, wrong: [s + b, a + 10, a - 10, noBorrow(s, b), ...near(a)], explain: `Songsangkan operasi: ${s} − ${b} = ${a}.` };
  if (kind === 'k−') return { text: `□ − ${b} = ${a}`, ans: s, wrong: [abs(a - b), s + 10, s - 10, noCarry(a, b), ...near(s)], explain: `Songsangkan operasi: ${a} + ${b} = ${s}.` };
  const x = int(20, t === 4 ? 90 : 190), y = int(15, t === 4 ? 80 : 160);
  if (coin()) { const c = int(11, x + y - 5), v = x + y - c; return { text: `${x} + ${y} − ${c} = ?`, ans: v, wrong: [x + y + c, v + 10, v - 10, ...near(v)], explain: `Kira dari kiri: ${x} + ${y} = ${x + y}, kemudian ${x + y} − ${c} = ${v}.` }; }
  const big = x + y, c = int(11, 90), v = x + c;
  return { text: `${big} − ${y} + ${c} = ?`, ans: v, wrong: [big - y - c, v + 10, v - 10, ...near(v)], explain: `Kira dari kiri: ${big} − ${y} = ${x}, kemudian ${x} + ${c} = ${v}.` };
}

/* ---------- Dunia 2: darab & bahagi ---------- */
const times = (a, b) => ({ text: `${a} × ${b} = ?`, ans: a * b, wrong: [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, a * b + 10, a * b - 10, a < 10 && b < 10 ? a + b : a * b + 2], explain: mulExplain(a, b) });
const over = (q, d) => ({ text: `${q * d} ÷ ${d} = ?`, ans: q, wrong: [q + 1, q - 1, q + 2, q - 2, q > 20 ? q + 10 : q + 3, q > 20 ? q - 10 : d], explain: `${d} × ${q} = ${q * d}, jadi ${q * d} ÷ ${d} = ${q}.` });
function w2(t, { int, pick, coin }) {
  if (t === 1) { const a = pick([2, 3, 4, 5, 10]), b = int(2, 9); return coin() ? coin() ? times(a, b) : times(b, a) : over(b, a); }
  if (t === 2) { const a = int(3, 9), b = int(3, 10); return coin() ? times(a, b) : over(b, a); }
  if (t === 3) { const a = int(4, 12), b = int(4, 12), s = a * b, k = int(0, 3);
    if (k === 0) return times(a, b); if (k === 1) return over(b, a);
    if (k === 2) return { text: `□ × ${b} = ${s}`, ans: a, wrong: [...near(a), s - b, a + 10], explain: `Songsangkan operasi: ${s} ÷ ${b} = ${a}.` };
    return { text: `□ ÷ ${b} = ${a}`, ans: s, wrong: [s + b, s - b, a + b, s + 10, s - 10], explain: `Songsangkan operasi: ${a} × ${b} = ${s}.` }; }
  if (t === 4) { const a = int(13, 59), b = int(3, 9); return coin() ? times(a, b) : over(a, b); }
  const k = int(0, 2);
  if (k === 0) return times(int(12, 35), int(11, 19));
  if (k === 1) return over(int(24, 98), int(6, 12));
  const c = int(2, 9), q = int(2, 9), b = int(3, 12), a = q * c, v = q * b; // a × b ÷ c, tepat pada setiap langkah
  return { text: `${a} × ${b} ÷ ${c} = ?`, ans: v, wrong: [v + b, v - b, v + q, v - q, v + 10, ...near(v)], explain: `Kira dari kiri: ${a} × ${b} = ${a * b}, kemudian ${a * b} ÷ ${c} = ${v}.` };
}

/* ---------- Dunia 3: integer ---------- */
function iAdd(a, b) { const v = a + b, A = abs(a), B = abs(b), text = `${n(a)} + ${p(b)}`;
  return { text: text + ' = ?', ans: v, wrong: [-v, -v, a - b, b - a, A + B, -(A + B), ...near(v)],
    explain: v === 0 ? `Nombor berlawanan saling menghapuskan: ${text} = 0.`
      : a < 0 && b < 0 ? `Kedua-duanya negatif: ${A} + ${B} = ${A + B}, jadi jawapannya ${n(v)}.`
      : a > 0 && b > 0 ? `${text} = ${n(v)}.`
      : `Tanda berlainan: ${Math.max(A, B)} − ${Math.min(A, B)} = ${abs(v)}, ikut tanda ${n(A > B ? a : b)}, jadi jawapannya ${n(v)}.` }; }
function iSub(a, b) { const v = a - b, text = `${n(a)} − ${p(b)}`;
  return { text: text + ' = ?', ans: v, wrong: [a + b, a + b, -v, -(a + b), ...near(v)], explain: `Tolak sama seperti tambah nombor berlawanan: ${text} = ${n(a)} + ${p(-b)} = ${n(v)}.` }; }
const signNote = same => same ? 'Tanda sama, hasil positif' : 'Tanda berlainan, hasil negatif';
function iMul(a, b) { const v = a * b, text = `${n(a)} × ${p(b)}`; return { text: text + ' = ?', ans: v, wrong: [-v, -v, a + b, v + abs(a), v - abs(a), v + abs(b), v - abs(b)], explain: `${signNote(a < 0 === b < 0)}: ${text} = ${n(v)}.` }; }
function iDiv(q, d) { const a = q * d, text = `${n(a)} ÷ ${p(d)}`; return { text: text + ' = ?', ans: q, wrong: [-q, -q, q + 1, q - 1, -q + 1, -q - 1], explain: `${signNote(a < 0 === d < 0)}: ${text} = ${n(q)}.` }; }
function w3(t, { int, pick, coin, sign }) {
  const negPair = (lo, hi) => { const a = int(lo, hi), b = int(lo, hi), k = int(0, 2); return k === 0 ? [-a, b] : k === 1 ? [a, -b] : [-a, -b]; };
  if (t === 1) { if (int(0, 3)) return iAdd(...negPair(2, 9)); const a = int(1, 8); return iSub(a, a + int(1, 9)); }
  if (t === 2) return int(0, 3) ? iSub(...negPair(2, 15)) : iAdd(...negPair(5, 20));
  if (t === 3) return coin() ? iMul(...negPair(2, 9)) : iDiv(...negPair(2, 9));
  if (t === 4) { const k = int(0, 4);
    if (k === 0) return iAdd(...negPair(12, 48)); if (k === 1) return iSub(...negPair(12, 48));
    if (k === 2) return iMul(...negPair(4, 12)); if (k === 3) return iDiv(...negPair(4, 12));
    const a = sign(int(3, 20)), b = -int(3, 20), s = a + b;
    return { text: `□ + ${p(b)} = ${n(s)}`, ans: a, wrong: [s + b, -a, -a, ...near(a)], explain: `Songsangkan operasi: ${n(s)} − ${p(b)} = ${n(a)}.` }; }
  const k = pick(['+×', '×−', '+÷', '++']);
  if (k === '++') { const a = -int(5, 25), b = int(4, 25), c = -int(3, 20), v = a + b - c; return { text: `${n(a)} + ${b} − ${p(c)} = ?`, ans: v, wrong: [a + b + c, -v, a - b - c, ...near(v)], explain: `Kira dari kiri: ${n(a)} + ${b} = ${n(a + b)}, kemudian ${n(a + b)} − ${p(c)} = ${n(v)}.` }; }
  const [b, c] = negPair(2, 9), m = b * c;
  if (k === '+×') { const a = sign(int(2, 15)), v = a + m; return { text: `${n(a)} + ${p(b)} × ${p(c)} = ?`, ans: v, wrong: [(a + b) * c, (a + b) * c, a - m, -v, ...near(v)], explain: `Darab dahulu: ${n(b)} × ${p(c)} = ${n(m)}, kemudian ${n(a)} + ${p(m)} = ${n(v)}.` }; }
  if (k === '×−') { const a = sign(int(2, 15)), v = m - a; return { text: `${n(b)} × ${p(c)} − ${p(a)} = ?`, ans: v, wrong: [m + a, m + a, -m - a, b * (c - a), ...near(v)], explain: `Darab dahulu: ${n(b)} × ${p(c)} = ${n(m)}, kemudian ${n(m)} − ${p(a)} = ${n(v)}.` }; }
  const a = sign(int(2, 15)), v = a + b; // a + (b×c) ÷ c
  return { text: `${n(a)} + ${p(m)} ÷ ${p(c)} = ?`, ans: v, wrong: [a - b, a - b, -v, ...near(v)], explain: `Bahagi dahulu: ${n(m)} ÷ ${p(c)} = ${n(b)}, kemudian ${n(a)} + ${p(b)} = ${n(v)}.` };
}

/* ---------- Dunia 4: algebra ---------- */
const solve = (eq, ans, wrong, explain, min) => ({ text: `${eq}, x = ?`, ans, wrong: [...wrong, ...near(ans)], explain, min });
function twoStep(a, x, b) { const c = a * x + b, m = a * x; // ax + b = c
  return solve(`${lin(a, b)} = ${n(c)}`, x, [m, (c + b) % a === 0 ? (c + b) / a : m - a, m - a],
    `${cx(a)} = ${n(c)} ${b < 0 ? '+' : '−'} ${abs(b)} = ${n(m)}, jadi x = ${n(m)} ÷ ${a} = ${n(x)}.`, x < 0 ? -1e9 : 0); }
function valueOf(a, x, b) { const v = a * x + b; // nilai ax + b
  return { text: `Jika x = ${n(x)}, ${lin(a, b)} = ?`, ans: v, wrong: [a + x + b, a * (x + b), Number(`${a}${abs(x)}`) + b, v + a, v - a, ...near(v)], min: v < 0 || x < 0 ? -1e9 : 0,
    explain: `Ganti x dengan ${n(x)}: ${a} × ${p(x)} ${b < 0 ? '−' : '+'} ${abs(b)} = ${n(a * x)} ${b < 0 ? '−' : '+'} ${abs(b)} = ${n(v)}.` }; }
function simplify2(a, b, op) { const s = op === '+' ? a + b : a - b;
  return { text: `Permudahkan ${cx(a)} ${op} ${cx(b)}`, ans: cx(s), wrong: [`${s}x²`, cx(op === '+' ? abs(a - b) || a * b + 1 : a + b), cx(s + 1), n(s), cx(a * b)], explain: `Sebutan serupa, kira pekalinya: ${a} ${op} ${b} = ${s}, jadi ${cx(s)}.` }; }
function w4(t, { int, pick, coin }) {
  const x = int(2, 12);
  if (t === 1) { const a = int(2, 9), k = int(0, 2);
    if (k === 0) return solve(`x + ${a} = ${x + a}`, x, [x + a + a, x + a + a, a], `Tolak ${a} pada kedua-dua belah: x = ${x + a} − ${a} = ${x}.`, 0);
    if (k === 1) return solve(`x − ${a} = ${x}`, x + a, [abs(x - a), abs(x - a), x], `Tambah ${a} pada kedua-dua belah: x = ${x} + ${a} = ${x + a}.`, 0);
    return solve(`${a}x = ${a * x}`, x, [a * x - a, a * x - a, a * x + a], `Bahagi kedua-dua belah dengan ${a}: x = ${a * x} ÷ ${a} = ${x}.`, 0); }
  if (t === 2) { const k = int(0, 3), a = int(2, 9);
    if (k === 0) return solve(`x ÷ ${a} = ${x}`, a * x, [x + a, a * x + a, a * x - a], `Darab kedua-dua belah dengan ${a}: x = ${x} × ${a} = ${a * x}.`, 0);
    if (k === 1) return valueOf(int(2, 6), int(2, 8), int(1, 9));
    if (k === 2) return simplify2(a, int(2, 7), '+');
    return simplify2(a + 3, int(2, a + 1), '−'); }
  if (t === 3) { const a = int(2, 6), k = int(0, 3); if (k === 0) return valueOf(a, x, -int(1, 2 * a - 1)); return twoStep(a, x, k === 1 ? -int(1, a * x - 1) : int(1, 15)); }
  if (t === 4) { const k = int(0, 3), a = int(2, 9), b = int(1, 9);
    if (k === 0) return twoStep(int(2, 9), x, pick([1, -1]) * int(3, 25));
    if (k === 1) { const y = x + b; return solve(`${a}(x + ${b}) = ${a * y}`, x, [y, y, a * x], `Bahagi dengan ${a}: x + ${b} = ${a * y} ÷ ${a} = ${y}, jadi x = ${y} − ${b} = ${x}.`, 0); }
    if (k === 2) return valueOf(int(2, 7), -int(2, 8), int(1, 12));
    const c = int(1, a - 1), s = a - c, ans = lin(s, b); // ax + b − cx
    return { text: `Permudahkan ${cx(a)} + ${b} − ${cx(c)}`, ans, wrong: [cx(s + b), lin(a + c, b), lin(s, -b), lin(s + 1, b)], explain: `Kumpul sebutan serupa: ${cx(a)} − ${cx(c)} = ${cx(s)}, jadi ${ans}.` }; }
  const k = int(0, 3);
  if (k === 0) return twoStep(int(2, 9), -int(2, 9), int(3, 25));
  if (k === 1) { const a = int(2, 6), b = int(2, 9), c = int(2, 6), d = int(1, 9), ans = lin(a + c, a * b + d); // a(x + b) + cx + d
    return { text: `Permudahkan ${a}(x + ${b}) + ${cx(c)} + ${d}`, ans, wrong: [lin(a + c, b + d), lin(a * c, a * b + d), lin(a + c, a * b - d), lin(a + c + 1, a * b + d)], explain: `Kembangkan kurungan: ${a}(x + ${b}) = ${lin(a, a * b)}, kemudian kumpul sebutan serupa: ${ans}.` }; }
  const c = int(2, 5), m = int(2, 5), a = c + m, b = coin() ? int(1, 15) : -int(1, m * x - 1), d = m * x + b; // ax + b = cx + d
  return solve(`${lin(a, b)} = ${lin(c, d)}`, x, [m * x, d - b + m, (d + b) % m === 0 ? (d + b) / m : x + 3], `${cx(a)} − ${cx(c)} = ${d} ${b < 0 ? '+' : '−'} ${abs(b)}, jadi ${cx(m)} = ${m * x} dan x = ${m * x} ÷ ${m} = ${x}.`, 0);
}

const GEN = { 1: w1, 2: w2, 3: w3, 4: w4 };

/** makeQuestion(dunia 1-4, tahap 1-5, rand) -> { text, choices:[3 string], correct, explain } */
export function makeQuestion(worldId, tier, rand = Math.random) {
  const gen = GEN[worldId] || w1, t = Math.max(1, Math.min(5, Math.round(+tier) || 1));
  let q, T = tools(rand);
  for (let i = 0; i < 40; i++) { if (i === 12) T = tools(Math.random); q = gen(t, T); if (q.text !== makeQuestion.last) break; } // rand malar tidak boleh menggantung permainan
  makeQuestion.last = q.text;
  const str = v => typeof v === 'number' ? n(v) : v, ans = str(q.ans), min = q.min ?? (gen === w3 ? -1e9 : 0), set = new Set([ans]);
  const add = v => { if (set.size < 3 && (typeof v === 'string' || Number.isInteger(v) && v >= min)) set.add(str(v)); };
  T.shuffle(q.wrong).forEach(add);
  for (let k = 3; set.size < 3; k++) add(q.ans + k);
  const choices = T.shuffle([...set]);
  return { text: q.text, choices, correct: choices.indexOf(ans), explain: q.explain };
}
makeQuestion.last = '';
