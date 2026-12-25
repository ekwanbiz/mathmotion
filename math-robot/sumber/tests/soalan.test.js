import test from 'node:test'; import assert from 'node:assert/strict';
import { janaSoalan } from '../js/soalan.js';

const benih = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const N = 40000, rng = benih(7), semua = [];
for (let i = 0, q = null; i < N; i++) semua.push(q = janaSoalan(rng, q));
const antara = (n, a, b) => Number.isInteger(n) && n >= a && n <= b;

test('nombor mudah dan jawapan tepat bagi setiap jenis', () => {
  for (const q of semua) {
    const m = q.teks.match(/^(\d+) ([+−×÷]) (\d+) = \?$/); assert.ok(m, q.teks);
    const a = +m[1], b = +m[3], k = q.teks;
    if (m[2] === '+') { assert.equal(q.jenis, 'tambah'); assert.ok(antara(a, 2, 20) && antara(b, 2, 20) && a + b <= 30, k); assert.equal(q.jawapan, a + b); }
    if (m[2] === '−') { assert.equal(q.jenis, 'tolak'); assert.ok(a <= 20 && a - b >= 1, k); assert.equal(q.jawapan, a - b); }
    if (m[2] === '×') { assert.equal(q.jenis, 'darab'); assert.ok((antara(a, 2, 5) && antara(b, 2, 10)) || (antara(b, 2, 5) && antara(a, 2, 10)), k); assert.equal(q.jawapan, a * b); }
    if (m[2] === '÷') { assert.equal(q.jenis, 'bahagi'); assert.ok(antara(b, 2, 5) && antara(a / b, 2, 10), k); assert.equal(q.jawapan, a / b); }
  }
});
test('tiga pilihan berbeza, positif dan munasabah', () => {
  for (const q of semua) {
    assert.equal(q.pilihan.length, 3); assert.equal(new Set(q.pilihan).size, 3);
    assert.equal(q.pilihan[q.betul], q.jawapan);
    const [, a, , b] = q.teks.match(/^(\d+) (.) (\d+)/);
    for (const p of q.pilihan) {
      assert.ok(Number.isInteger(p) && p >= 1);
      const d = Math.abs(p - q.jawapan);
      assert.ok(d <= 3 || (q.jenis === 'darab' && (d === +a || d === +b)), `${q.teks} ${q.pilihan}`);
    }
  }
});
test('kedudukan jawapan rata dan nilainya tidak boleh diteka', () => {
  const tempat = [0, 0, 0], susun = [0, 0, 0];
  for (const q of semua) { tempat[q.betul]++; susun[q.pilihan.filter(p => p < q.jawapan).length]++; }
  for (const n of tempat) assert.ok(Math.abs(n / N - 1 / 3) < 0.015, String(tempat));
  for (const n of susun) assert.ok(n / N > 0.28 && n / N < 0.4, String(susun));
});
test('tiada ulangan serta-merta dan empat jenis seimbang', () => {
  const kira = {};
  semua.forEach((q, i) => { kira[q.jenis] = (kira[q.jenis] || 0) + 1; if (i) assert.notEqual(q.teks, semua[i - 1].teks); });
  assert.equal(Object.keys(kira).length, 4);
  for (const n of Object.values(kira)) assert.ok(Math.abs(n / N - 0.25) < 0.015, JSON.stringify(kira));
});
test('rng melampau tidak menggantung atau merosakkan soalan', () => {
  for (const r of [0, 0.5, 0.999999999, 1]) { const q = janaSoalan(() => r); assert.equal(q.pilihan[q.betul], q.jawapan); assert.equal(new Set(q.pilihan).size, 3); }
  assert.match(janaSoalan().teks, /= \?$/);
});
