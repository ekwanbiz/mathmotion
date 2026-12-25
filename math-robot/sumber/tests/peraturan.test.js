import test from 'node:test'; import assert from 'node:assert/strict';
import * as P from '../js/peraturan.js';

const s0 = P.statistik({ laser: 0, armor: 0, tenaga: 0, laju: 0 }), s5 = P.statistik({ laser: 5, armor: 5, tenaga: 5, laju: 5 });
const dekat = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test('statistik asas dan taraf penuh', () => {
  assert.deepEqual(s0, { hpMaks: 100, energyMaks: 100, laser: 26, armor: 0, laju: 1 });
  assert.equal(s5.hpMaks, 100); assert.equal(s5.energyMaks, 200); assert.equal(s5.laser, 51); dekat(s5.armor, 0.4); dekat(s5.laju, 1.3);
  assert.deepEqual(P.statistik({ laser: 99, armor: -4, tenaga: 'x' }), { ...s0, laser: 51 });
  assert.deepEqual(P.statistik(), s0);
});
test('laser kuat: combo +5% hingga +50%, lemah tanpa tenaga', () => {
  assert.equal(P.rosakKuat(s0, 1, true), 26); assert.equal(P.rosakKuat(s0, 3, true), 29);
  assert.equal(P.rosakKuat(s0, 11, true), 39); assert.equal(P.rosakKuat(s0, 500, true), 39);
  assert.equal(P.rosakKuat(s0, 1, false), 16);
});
test('kerosakan sentiasa integer sekurang-kurangnya 1', () => {
  assert.equal(P.rosakBiasa(s0), 3); assert.ok(P.rosakBiasa(s5) > 3);
  assert.equal(P.rosakDiterima(10, s0), 10); assert.equal(P.rosakDiterima(10, s5), 6); assert.equal(P.rosakDiterima(0.1, s5), 1);
  for (let c = 0; c < 30; c++) for (const s of [s0, s5]) for (const e of [true, false]) assert.ok(Number.isInteger(P.rosakKuat(s, c, e)) && P.rosakKuat(s, c, e) >= 1);
});
test('skor jawapan x1 hingga x3', () => {
  assert.equal(P.mataJawapan(1), 50); assert.equal(P.mataJawapan(3), 100); assert.equal(P.mataJawapan(6), 150); assert.equal(P.mataJawapan(99), 150);
  for (let c = 1; c < 20; c++) assert.ok(P.pengganda(c + 1) >= P.pengganda(c));
});
test('bintang 1 hingga 3', () => {
  const b = (hp, betul, salah) => P.bintang({ hp, hpMaks: 100, betul, salah });
  assert.equal(b(100, 10, 0), 3); assert.equal(b(40, 10, 0), 2); assert.equal(b(100, 8, 2), 2); assert.equal(b(100, 1, 9), 1); assert.equal(b(5, 10, 0), 1); assert.equal(b(100, 0, 0), 1);
});
