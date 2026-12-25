// Semua nombor dan soalan permainan. Tulen: tiada DOM, tiada Three.js.
import { rng } from '../core/util.js';

export const GEAR_MIN = 2, GEAR_MAX = 12;
const MISSING = [2, 3, 4]; // slot jambatan yang hilang (sama dengan BRIDGE.missing)
const ROWS = 5, COLS = 5;
const OPS = { '+': '+', '-': '-', '−': '-', '×': '×', x: '×', '*': '×', '÷': '÷', '/': '÷' };
const defRand = () => rng((Math.random() * 2 ** 32) >>> 0);

// ---------- Petunjuk: ajar strategi, bukan beri jawapan ----------
export function hintTimes(a, b) {
  const has = (n) => a === n || b === n, other = (n) => (a === n ? b : a);
  if (has(10)) return `Darab 10: letak sifar di belakang ${other(10)}.`;
  if (has(9)) { const n = other(9); return `Kira ${n} × 10 dahulu, kemudian tolak ${n}.`; }
  if (has(11)) { const n = other(11); return `Kira ${n} × 10 dahulu, kemudian tambah ${n}.`; }
  if (has(12)) { const n = other(12); return `Pecahkan: ${n} × 10, kemudian tambah ${n} × 2.`; }
  if (has(2)) return `Darab 2 ialah gandaan: ${other(2)} + ${other(2)}.`;
  if (has(5)) { const n = other(5); return `Kira ${n} × 10 dahulu, kemudian ambil separuh.`; }
  if (has(4)) return `Gandakan ${other(4)}, kemudian gandakan sekali lagi.`;
  if (has(3)) { const n = other(3); return `Gandakan ${n}, kemudian tambah ${n} sekali lagi.`; }
  return `Pecahkan ${a} × ${b} kepada ${a} × 5 dan ${a} × ${b - 5}, kemudian tambah.`;
}
export function hintDivide(n, d) {
  const q = n / d;
  if (q > 5) return `Fikir ${d} × berapa menjadi ${n}. ${d} × 5 = ${d * 5}, tinggal ${n - d * 5} lagi.`;
  return `Kira naik dalam sifir ${d}: ${d}, ${d * 2}, dan seterusnya hingga ${n}.`;
}
export function hintAdd(a, b) {
  const t = b - (b % 10), o = b % 10;
  if (!t || !o) return `Mula dari ${a}, kemudian naik ${b}.`;
  return `Tambah puluh dahulu: ${a} + ${t} = ${a + t}. Kemudian tambah ${o}.`;
}
export function hintSubtract(a, b) {
  const t = b - (b % 10), o = b % 10;
  if (!t || !o) return `Mula dari ${a}, kemudian turun ${b}.`;
  return `Tolak puluh dahulu: ${a} − ${t} = ${a - t}. Kemudian tolak ${o}.`;
}

// Semua pasangan roda gigi (2..12) yang hasil darabnya n, a <= b.
export function gearPairs(n) {
  const o = [];
  for (let a = GEAR_MIN; a <= GEAR_MAX; a++) { const b = n / a; if (Number.isInteger(b) && b >= a && b <= GEAR_MAX) o.push([a, b]); }
  return o;
}
// Petunjuk peti bergantung pada roda yang pemain sudah cuba.
export function chestHint(target, a, b) {
  const pairs = gearPairs(target), fits = (n) => n && pairs.some((p) => p.includes(n));
  const walk = (n) => { const q = target / n;
    return q > 5 ? `${n} × 5 = ${n * 5}, tinggal ${target - n * 5} lagi untuk ${target}.` : `Kira naik ${n}, ${n * 2}, dan seterusnya hingga ${target}.`; };
  const keep = fits(a) ? a : fits(b) ? b : null;
  if (keep) return `Roda ${keep} sesuai. ${walk(keep)}`;
  // cadang roda yang mudah dibayangkan
  const easy = [5, 10, 3, 4, 2, 6, 7, 8, 9, 11, 12].find(fits);
  return `Cuba mula dengan roda ${easy}. ${walk(easy)}`;
}

// ---------- Penjana umum (dunia lain juga guna) ----------
export function makeOp({ ops = ['+', '-', '×', '÷'], level = 1, rand = defRand() } = {}) {
  const op = OPS[rand.pick(ops)] || '×', lv = Math.min(3, Math.max(1, level));
  let a, b, answer, text, hint;
  if (op === '×' || op === '÷') {
    const top = [9, 10, 12][lv - 1], low = lv === 1 ? 2 : 3;
    a = rand.int(low, top); b = rand.int(low, top);
    if (op === '×') { answer = a * b; text = `${a} × ${b}`; hint = hintTimes(a, b); }
    else { answer = b; const n = a * b; text = `${n} ÷ ${a}`; hint = hintDivide(n, a); b = a; a = n; }
  } else {
    const max = [50, 99, 200][lv - 1], min = [6, 14, 35][lv - 1];
    if (op === '+') { answer = rand.int(min * 2 + 4, max); a = rand.int(min, answer - min); b = answer - a; text = `${a} + ${b}`; hint = hintAdd(a, b); }
    else { a = rand.int(min * 2 + 4, max); b = rand.int(min, a - min); answer = a - b; text = `${a} − ${b}`; hint = hintSubtract(a, b); }
  }
  return { op, a, b, text, answer, hint };
}

export function makePattern({ level = 1, length = 6, rand = defRand(), step, start } = {}) {
  const down = level >= 3 && rand() < 0.4;
  const s = step ?? rand.int(level === 1 ? 2 : 3, level === 1 ? 6 : 12);
  const first = start ?? (level === 1 ? s : down ? s * length + rand.int(1, 9) : rand.int(1, 9) + s * rand.int(0, 2));
  const d = down ? -s : s, terms = Array.from({ length }, (_, i) => first + d * i);
  const missing = rand.int(2, length - 1);
  return {
    step: d, start: first, terms, missing, answer: terms[missing],
    labels: terms.map((t, i) => (i === missing ? '?' : String(t))),
    text: terms.map((t, i) => (i === missing ? '?' : t)).join(' · '),
    hint: `Bandingkan dua nombor bersebelahan: ${terms[0]} ke ${terms[1]}. Lompatan yang sama berulang.`,
  };
}

const FLAT = [
  { id: 'segitiga', name: 'Segi tiga', clue: '3 sisi lurus dan 3 bucu', sides: 3 },
  { id: 'segiempat-sama', name: 'Segi empat sama', clue: '4 sisi sama panjang dan 4 sudut tegak', sides: 4 },
  { id: 'segiempat-tepat', name: 'Segi empat tepat', clue: '4 sudut tegak, 2 sisi panjang dan 2 sisi pendek', sides: 4 },
  { id: 'pentagon', name: 'Pentagon', clue: '5 sisi lurus dan 5 bucu', sides: 5 },
  { id: 'heksagon', name: 'Heksagon', clue: '6 sisi lurus dan 6 bucu', sides: 6 },
  { id: 'oktagon', name: 'Oktagon', clue: '8 sisi lurus dan 8 bucu', sides: 8 },
];
const SOLID = [
  { id: 'kubus', name: 'Kubus', clue: '6 permukaan segi empat sama', sides: 6 },
  { id: 'piramid', name: 'Piramid tapak segi empat', clue: '4 permukaan segi tiga bertemu di satu puncak', sides: 5 },
  { id: 'silinder', name: 'Silinder', clue: '2 permukaan bulat rata dan 1 permukaan melengkung', sides: 3 },
  { id: 'kon', name: 'Kon', clue: '1 tapak bulat dan 1 puncak tajam', sides: 2 },
  { id: 'sfera', name: 'Sfera', clue: '1 permukaan melengkung, tiada bucu dan tiada tepi', sides: 1 },
];
export function makeShape({ level = 1, choices = 3, rand = defRand() } = {}) {
  const pool = level >= 2 ? SOLID : FLAT, s = rand.pick(pool);
  const rest = rand.shuffle(pool.filter((p) => p !== s)).slice(0, Math.max(1, choices - 1));
  return { ...s, text: s.clue, answer: s.id, choices: rand.shuffle([s, ...rest]).map((c) => ({ id: c.id, name: c.name, sides: c.sides })),
    hint: level >= 2 ? 'Bayangkan memegang objek itu. Berapa permukaan rata yang dapat disentuh?' : 'Susur tepi bentuk itu dengan jari dan kira setiap bucu sekali sahaja.' };
}

export function makeCoord({ size = 6, level = 1, rand = defRand() } = {}) {
  const c = { x: rand.int(1, size), y: rand.int(1, size) };
  if (c.x === c.y) c.y = (c.y % size) + 1; // supaya tertukar x dan y dapat dikesan
  if (level >= 2) c.z = rand.int(1, Math.max(2, Math.ceil(size / 2)));
  return { ...c, answer: { ...c }, text: `(${Object.values(c).join(', ')})`,
    hint: `Mula di (0, 0). Gerak ${c.x} ke kanan dahulu, kemudian ${c.y} ke hadapan${c.z ? `, akhir sekali naik ${c.z}` : ''}.` };
}

// ---------- World 1: Mystery Jungle ----------
function makeBridge(r, step) {
  const terms = Array.from({ length: 6 }, (_, i) => step * (i + 1)), right = MISSING.map((s) => ({ value: terms[s], slot: s }));
  // umpan: hampir dengan nombor betul tetapi bukan gandaan
  const near = [];
  for (let v = terms[1] + 1; v < terms[5]; v++) if (v % step) near.push(v);
  const decoys = r.shuffle(near).slice(0, 2).map((value) => ({ value, slot: null }));
  return {
    step, labels: terms.map((t, i) => (MISSING.includes(i) ? '?' : String(t))),
    planks: r.shuffle([...right, ...decoys]).map((p, i) => ({ id: 'p' + i, ...p })),
    clue: terms.map((t, i) => (MISSING.includes(i) ? '?' : t)).join(' · '),
    hint: `Dari ${terms[0]} ke ${terms[1]}, lompatannya ${step}. Teruskan lompatan yang sama.`,
  };
}
function makeTiles(r, step) {
  const path = [r.int(1, 3)];
  for (let i = 1; i < ROWS; i++) {
    const last = path[i - 1], opts = [last - 1, last, last + 1].filter((c) => c >= 0 && c < COLS && !(i > 1 && c === last && path[i - 2] === last)); // jangan lurus tiga kali
    path.push(r.pick(opts));
  }
  const values = path.map((_, i) => step * (i + 4)), used = new Set(values); // tanda menunjukkan 3 sebutan pertama
  const labels = values.map((v, row) => {
    const near = [];
    for (let span = Math.max(4, step); near.length < 4; span += 2) { near.length = 0; for (let n = Math.max(2, v - span); n <= v + span; n++) if (n % step && !used.has(n)) near.push(n); }
    const pick = r.shuffle(near).slice(0, 4); pick.forEach((n) => used.add(n));
    return Array.from({ length: COLS }, (_, c) => (c === path[row] ? v : pick.pop()));
  });
  return { step, path, values, labels, clue: `${step} · ${step * 2} · ${step * 3} · …`, hint: `Nombor bertambah ${step} setiap langkah. Selepas ${step * 3}, tambah ${step} lagi.` };
}

export function makeJungle(seed = 1) {
  const r = rng(seed), [bs, ts] = r.shuffle([3, 4, 6, 7, 8, 9]);
  const dr = rng((seed ^ 0x5bd1e995) >>> 0), cr = rng((seed ^ 0x2545f491) >>> 0);
  let lastDoor = '', lastChest = '';
  return {
    bridge: makeBridge(r, bs), tiles: makeTiles(r, ts),
    // sifir paling kerap, diselangi bahagi, tambah dan tolak
    door() {
      let q;
      do q = makeOp({ ops: ['×', '×', '×', '÷', '+', '-'], level: 2, rand: dr });
      while (q.text === lastDoor || q.answer < 6 || (q.op === '×' && (q.a === 10 || q.b === 10)));
      lastDoor = q.text; return q;
    },
    chest() {
      let targets, key;
      do {
        const s = new Set(); while (s.size < 3) s.add(cr.int(3, 9) * cr.int(4, 9));
        targets = [...s]; key = targets.join();
      } while (key === lastChest);
      lastChest = key; return { targets };
    },
  };
}
