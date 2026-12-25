import test from 'node:test'; import assert from 'node:assert/strict';
import { rng } from '../js/core/util.js';
import { makeJungle, makeOp, makePattern, makeShape, makeCoord, gearPairs, chestHint, hintTimes } from '../js/math/questions.js';
const SEEDS = 4000, each = (f) => { for (let s = 0; s < SEEDS; s++) f(makeJungle(s * 7919 + 1), s); };
const calc = (t) => { const [a, o, b] = t.split(' '); return { '+': +a + +b, '−': a - b, '×': a * b, '÷': a / b }[o]; };
const clean = (s) => { assert.ok(s && s.length < 110, s); assert.doesNotMatch(s, /NaN|undefined|null|—|\.\d/); };

test('jambatan: tiga papan betul, dua umpan yang tidak pernah betul', () => each(({ bridge: b, tiles }) => {
  assert.equal(b.labels.length, 6); assert.notEqual(b.step, tiles.step); assert.ok(b.step >= 2 && b.step <= 12);
  b.labels.forEach((l, i) => assert.equal(l, [2, 3, 4].includes(i) ? '?' : String(b.step * (i + 1))));
  assert.deepEqual(b.planks.map((p) => p.id), ['p0', 'p1', 'p2', 'p3', 'p4']);
  const right = b.planks.filter((p) => p.slot !== null), decoy = b.planks.filter((p) => p.slot === null);
  assert.deepEqual(right.map((p) => p.slot).sort(), [2, 3, 4]); assert.equal(decoy.length, 2);
  right.forEach((p) => assert.equal(p.value, b.step * (p.slot + 1)));
  decoy.forEach((p) => { assert.ok(p.value % b.step !== 0 && p.value > b.step && p.value < b.step * 6); });
  assert.equal(new Set(b.planks.map((p) => p.value)).size, 5); clean(b.hint);
}));
test('jubin: tepat satu nombor pola setiap baris', () => each(({ tiles: t }) => {
  assert.equal(t.labels.length, 5); assert.equal(t.path.length, 5);
  assert.equal(t.clue, `${t.step} · ${t.step * 2} · ${t.step * 3} · …`);
  t.labels.forEach((row, r) => {
    assert.equal(row.length, 5); const next = t.step * (r + 4);
    assert.deepEqual(row.flatMap((v, c) => (v % t.step === 0 ? [c] : [])), [t.path[r]]); // umpan tidak pernah menyambung pola
    assert.equal(row[t.path[r]], next); assert.equal(t.values[r], next);
    row.forEach((v) => assert.ok(Number.isInteger(v) && v > 0 && Math.abs(v - next) <= 16, `${v} jauh dari ${next}`));
    if (r) assert.ok(Math.abs(t.path[r] - t.path[r - 1]) <= 1);
  });
  assert.equal(new Set(t.labels.flat()).size, 25); assert.ok(new Set(t.path).size > 1); clean(t.hint);
}));
test('benih sama memberi dunia yang sama', () => {
  const a = makeJungle(42), b = makeJungle(42);
  assert.deepEqual([a.bridge, a.tiles, a.door(), a.door(), a.chest()], [b.bridge, b.tiles, b.door(), b.door(), b.chest()]);
  assert.notDeepEqual(makeJungle(43).tiles, a.tiles);
});
test('pintu: jawapan betul, bulat, tidak negatif, tidak berulang', () => {
  const ops = new Set();
  for (let s = 0; s < 1500; s++) { const j = makeJungle(s); let last = '';
    for (let i = 0; i < 6; i++) { const q = j.door(); ops.add(q.op); assert.equal(calc(q.text), q.answer); assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 1000);
      assert.notEqual(q.text, last); last = q.text; clean(q.hint); } }
  assert.equal(ops.size, 4);
});
test('peti: setiap sasaran ada pasangan roda 2..12', () => {
  for (let s = 0; s < 1500; s++) { const j = makeJungle(s);
    for (let i = 0; i < 4; i++) { const { targets } = j.chest(); assert.equal(new Set(targets).size, 3);
      for (const t of targets) { const p = gearPairs(t); assert.ok(p.length); p.forEach(([a, b]) => { assert.equal(a * b, t); assert.ok(a >= 2 && b <= 12); }); } } }
});
test('petunjuk peti sah untuk semua gabungan roda', () => {
  for (let t = 4; t <= 144; t++) if (gearPairs(t).length) for (let a = 2; a <= 12; a++) for (let b = 2; b <= 12; b++) {
    const h = chestHint(t, a, b); clean(h); const n = +h.match(/oda (\d+)/)[1]; assert.ok(gearPairs(t).some((p) => p.includes(n)), h); assert.doesNotMatch(h, /tinggal -|tinggal 0/); }
  assert.match(hintTimes(7, 8), /7 × 5 dan 7 × 3/);
});
test('makeOp: semua operasi dan tahap, sifir 2 hingga 12', () => {
  const r = rng(5);
  for (const level of [1, 2, 3]) for (const op of ['+', '-', '×', '÷', 'x', '/', '*']) for (let i = 0; i < 1500; i++) {
    const q = makeOp({ ops: [op], level, rand: r }); assert.equal(calc(q.text), q.answer); assert.ok(Number.isInteger(q.answer) && q.answer > 0); clean(q.hint);
    const f = q.op === '×' ? [q.a, q.b] : q.op === '÷' ? [q.b, q.answer] : []; f.forEach((n) => assert.ok(n >= 2 && n <= 12)); }
});
test('makePattern, makeShape dan makeCoord', () => {
  const r = rng(9);
  for (const level of [1, 2, 3]) for (let i = 0; i < 1500; i++) {
    const p = makePattern({ level, rand: r }); p.terms.forEach((t, k) => { assert.ok(t > 0); if (k) assert.equal(t - p.terms[k - 1], p.step); });
    assert.equal(p.terms[p.missing], p.answer); assert.equal(p.labels.filter((l) => l === '?').length, 1); clean(p.hint);
    const s = makeShape({ level, rand: r }); assert.equal(s.choices.filter((c) => c.id === s.answer).length, 1); assert.equal(new Set(s.choices.map((c) => c.id)).size, 3); clean(s.hint);
    const c = makeCoord({ level, rand: r, size: 6 }); assert.notEqual(c.x, c.y); Object.values(c.answer).forEach((v) => assert.ok(v >= 1 && v <= 6)); assert.equal('z' in c.answer, level >= 2); clean(c.hint);
  }
});
test('petunjuk darab, bahagi, tambah dan tolak benar-benar membawa kepada jawapan', () => {
  const nilai = [ // [corak petunjuk, kiraan bebas]
    [/^Darab 10: .* belakang (\d+)/, (n) => n * 10], [/^Kira (\d+) × 10 dahulu, kemudian tolak/, (n) => n * 9], [/^Kira (\d+) × 10 dahulu, kemudian tambah/, (n) => n * 11], [/^Pecahkan: (\d+) × 10/, (n) => n * 12], [/^Darab 2 .*: (\d+)/, (n) => n * 2],
    [/^Kira (\d+) × 10 dahulu, kemudian ambil separuh/, (n) => n * 5], [/^Gandakan (\d+), kemudian gandakan/, (n) => n * 4], [/^Gandakan (\d+), kemudian tambah/, (n) => n * 3], [/(\d+) × (\d+) dan (\d+) × (\d+), kemudian tambah/, (a, b, c, d) => a * b + c * d],
    [/^Fikir (\d+) × berapa menjadi \d+\. .*tinggal (\d+)/, (d, r) => 5 + r / d], [/sifir (\d+): .*hingga (\d+)/, (d, n) => n / d], [/= (\d+)\. Kemudian tambah (\d+)/, (a, b) => a + b], [/= (\d+)\. Kemudian tolak (\d+)/, (a, b) => a - b], [/dari (\d+), kemudian naik (\d+)/, (a, b) => a + b], [/dari (\d+), kemudian turun (\d+)/, (a, b) => a - b],
  ], r = rng(11);
  for (let i = 0; i < 8000; i++) for (const op of ['×', '÷', '+', '-']) { const q = makeOp({ ops: [op], level: 1 + i % 3, rand: r }), c = nilai.find(([re]) => re.test(q.hint)); assert.ok(c, q.hint); assert.equal(c[1](...q.hint.match(c[0]).slice(1).map(Number)), q.answer, `${q.text}: ${q.hint}`); }
});
