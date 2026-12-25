const test = require('node:test'), assert = require('node:assert'), F = require('../src/00-pecahan.js');
const { f } = F, sm = (a, n, d) => assert.deepEqual(a, { n, d });
test('operasi asas', () => { sm(F.tambah(f(1, 2), f(1, 4)), 3, 4); sm(F.tolak(f(1, 2), f(1, 3)), 1, 6); sm(F.darab(f(2, 3), f(3, 4)), 1, 2); sm(F.bahagi(f(3, 4), f(1, 8)), 6, 1); sm(F.jumlah([f(1, 3), f(1, 6), f(1, 2)]), 1, 1); });
test('tanda & sifar', () => { sm(f(1, -2), -1, 2); sm(F.tolak(f(1, 2), f(1, 2)), 0, 1); assert.throws(() => f(1, 0)); assert.throws(() => F.bahagi(f(1, 2), f(0))); assert.throws(() => f(.5, 1)); });
test('setara & banding', () => { assert(F.sama(f(2, 4), f(1, 2))); assert.equal(F.banding(f(3, 4), f(2, 3)), 1); assert.equal(F.banding(f(1, 3), f(2, 5)), -1); assert.deepEqual(F.samaPenyebut(f(1, 2), f(1, 3)), [{ n: 3, d: 6 }, { n: 2, d: 6 }]); });
test('semua gabungan penyebut 1..12 sepadan dengan pendaraban silang BigInt', () => {
  for (let b = 1; b <= 12; b++) for (let d = 1; d <= 12; d++) for (let a = 0; a <= 13; a++) for (let c = 1; c <= 13; c++) {
    const p = f(a, b), q = f(c, d), S = (r, n, m) => assert(BigInt(r.n) * BigInt(m) === BigInt(n) * BigInt(r.d) && F.fpb(r.n, r.d) === 1);
    S(F.tambah(p, q), a * d + c * b, b * d); S(F.tolak(p, q), a * d - c * b, b * d); S(F.darab(p, q), a * c, b * d); S(F.bahagi(p, q), a * d, b * c);
  }
});
test('paparan', () => { assert.equal(F.teks(f(7, 4)), '1 3/4'); assert.equal(F.teks(f(8, 4)), '2'); assert.equal(F.sebut(f(5, 4)), '1 dan 1 per 4'); assert(F.html(f(3, 4)).includes('3 per 4')); });
