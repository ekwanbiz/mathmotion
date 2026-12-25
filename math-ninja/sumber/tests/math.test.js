import test from 'node:test'; import assert from 'node:assert/strict';
import { makeQuestion } from '../js/math.js';
// Penilai bebas (tidak berkongsi kod dengan math.js): tukar teks paparan kepada ungkapan JS, kemudian kira.
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const js = s => s.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/x²/g, 'x*x').replace(/(\d|\))\s*(?=x|\()/g, '$1*');
const cache = new Map();
const ev = (s, x) => { const k = js(s); assert.match(k, /^[\d\s+\-*/().xb]+$/, 'aksara asing: ' + s); let f = cache.get(k); if (!f) { f = new Function('x', 'b', `return (${k.replace(/--/g, '- -')})`); if (cache.size < 50000) cache.set(k, f); } return f(x, x); };
const eq = (a, b) => Math.abs(a - b) < 1e-9;
const num = s => { assert.match(s, /^−?\d+$/, 'pilihan bukan nombor bulat: ' + s); return +s.replace('−', '-'); };
// indeks semua pilihan yang benar mengikut teks soalan sahaja
function truth(q) {
  let m; const ok = f => q.choices.map((c, i) => f(c) ? i : -1).filter(i => i >= 0);
  if (m = q.text.match(/^Permudahkan (.+)$/)) return ok(c => [2, 3.7, -5, 11].every(x => eq(ev(m[1], x), ev(c, x))));
  if (m = q.text.match(/^Jika x = (.+), (.+) = \?$/)) return ok(c => eq(ev(m[2], num(m[1])), num(c)));
  if (m = q.text.match(/^(.+) = (.+), x = \?$/)) return ok(c => eq(ev(m[1], num(c)), ev(m[2], num(c))));
  if (q.text.includes('□')) { const [l, r] = q.text.replace('□', 'b').split(' = '); return ok(c => eq(ev(l, num(c)), ev(r, num(c)))); }
  m = q.text.match(/^(.+) = \?$/); assert.ok(m, 'format tidak dikenali: ' + q.text); return ok(c => eq(ev(m[1]), num(c)));
}
// setiap kesamaan A = B (= C) dalam penerangan mesti benar
function checkExplain(q) {
  const simp = q.text.startsWith('Permudahkan'), xv = simp ? 3.7 : /, x = \?$/.test(q.text) ? num(q.choices[q.correct]) : 0; let found = 0;
  for (const seg of q.explain.match(/[\dx²+−×÷=() ]+/g) || []) { const p = seg.split('=').map(s => s.trim()); if (p.length < 2 || p.some(s => !s)) continue;
    const v = p.map(s => ev(s, xv)); found++; assert.ok(v.every(y => eq(y, v[0])), `penerangan salah: ${q.text} | ${q.explain}`); }
  assert.ok(found, 'penerangan tanpa pengiraan: ' + q.explain);
  assert.ok(q.explain.includes(q.choices[q.correct]), `penerangan tidak menyebut jawapan: ${q.text} | ${q.explain}`);
  assert.ok(q.explain.endsWith('.') && q.explain.length <= 130, 'penerangan: ' + q.explain);
}
const N = 4000;
for (let w = 1; w <= 4; w++) for (let t = 1; t <= 5; t++) test(`dunia ${w} tahap ${t}: ${N} soalan betul`, () => {
  const r = rng(w * 100 + t), pos = [0, 0, 0], seen = new Set(); let last = '';
  for (let i = 0; i < N; i++) { const q = makeQuestion(w, t, r), all = JSON.stringify(q);
    assert.equal(q.choices.length, 3); assert.equal(new Set(q.choices).size, 3, all);
    assert.deepEqual(truth(q), [q.correct], 'jawapan salah atau berganda: ' + all); checkExplain(q);
    assert.notEqual(q.text, last); last = q.text; seen.add(q.text); pos[q.correct]++;
    assert.ok(!/NaN|undefined|Infinity|[\d ]-|-[\d ]|\+ −|− −|× −|÷ −|\b1x|\b0x/.test(all), 'format: ' + all); assert.ok(q.text.length <= 34, q.text);
    if (w === 1) { assert.ok(!/[×÷x]/.test(q.text)); assert.ok(q.choices.every(c => num(c) >= 0), all); }
    if (w === 2) { assert.ok(/[×÷]/.test(q.text) && !/[+−x]/.test(q.text), q.text); assert.ok(q.choices.every(c => num(c) >= 0), all); }
    if (w === 3) assert.ok(!q.text.includes('x')); if (w === 4) assert.ok(q.text.includes('x')); }
  assert.ok(seen.size > 60, 'kurang kepelbagaian: ' + seen.size); assert.ok(pos.every(p => p > N * .28), 'kedudukan jawapan berat sebelah: ' + pos);
});
test('integer: keempat-empat operasi dan negatif muncul', () => { const r = rng(5); let s = ''; for (let i = 0; i < 400; i++) s += makeQuestion(3, 1 + i % 5, r).text; for (const o of [' + ', ' − ', ' × ', ' ÷ ', '(−']) assert.ok(s.includes(o), o); });
test('algebra: semua jenis soalan muncul', () => { const s = []; const r = rng(6); for (let i = 0; i < 2000; i++) s.push(makeQuestion(4, 1 + i % 5, r).text);
  for (const re of [/^x \+ \d+ = \d+,/, /^x −/, /^\dx = \d+,/, /^x ÷/, /^\dx \+ \d+ = −?\d+,/, /^Jika/, /^Permudahkan/, /^\d\(x/, /^\d+x .* = \d+x/]) assert.ok(s.some(x => re.test(x)), String(re)); });
test('rand malar, tahap/dunia luar julat tidak menggantung', () => { for (const c of [0, .25, .5, .75, .999999]) for (let w = 1; w <= 4; w++) for (let t = 1; t <= 5; t++) for (let i = 0; i < 4; i++) { const b = makeQuestion.last, q = makeQuestion(w, t, () => c); assert.notEqual(q.text, b); assert.deepEqual(truth(q), [q.correct]); }
  for (const [w, t] of [[1, 0], [2, 9], [9, 3], [3, undefined], [4, 2.6]]) { const q = makeQuestion(w, t); assert.deepEqual(truth(q), [q.correct]); } });
