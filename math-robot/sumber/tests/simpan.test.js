import test from 'node:test'; import assert from 'node:assert/strict';
import * as S from '../js/simpan.js';

const asas = { v: 1, coins: 0, taraf: { laser: 0, armor: 0, tenaga: 0, laju: 0 }, buka: 1, bintang: [0, 0, 0, 0, 0], rekod: 0, bunyi: true, kualiti: 'auto', sudahTutorial: false };
function stor(awal) {
  const m = new Map(awal === undefined ? [] : [['mathrobot-v1', awal]]);
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) } });
}

test('kosong dan rosak kembali kepada asas', () => {
  for (const x of [undefined, '', '{', 'null', '[]', '7', '"a"', 'true', '{"taraf":null,"bintang":{}}']) { stor(x); assert.deepEqual(S.muat(), asas, String(x)); }
});
test('data separa atau lama dilengkapkan', () => {
  assert.deepEqual(S.migrasi({ coins: 40, taraf: { laser: 2 }, buka: 3, bintang: [3, 1] }), { ...asas, coins: 40, taraf: { ...asas.taraf, laser: 2 }, buka: 3, bintang: [3, 1, 0, 0, 0] });
});
test('data diusik dihadkan', () => {
  const d = S.migrasi({ v: 99, coins: -5, taraf: { laser: 99, armor: -2, tenaga: 'a', laju: 2.7, jahat: 1 }, buka: 50, bintang: [9, -1, null, 2.9, 3, 3], rekod: 1e99, bunyi: 0, kualiti: '<b>', sudahTutorial: 1, jahat: 1 });
  assert.deepEqual(d, { ...asas, taraf: { laser: 5, armor: 0, tenaga: 0, laju: 2 }, buka: 5, bintang: [3, 0, 0, 2, 3], rekod: 99999999 });
  assert.equal(S.migrasi({ coins: Infinity }).coins, 999999); assert.equal(S.migrasi({ coins: NaN }).coins, 0);
  assert.deepEqual(S.migrasi({ buka: 1, bintang: [1, 3, 3, 3, 3] }).bintang, [1, 0, 0, 0, 0]);
});
test('simpan dan muat pergi balik', () => {
  stor(); const d = { ...S.muat(), coins: 77, buka: 4, bunyi: false, kualiti: 'rendah', sudahTutorial: true };
  assert.equal(S.simpan(d), true); assert.deepEqual(S.muat(), d);
});
test('localStorage tiada atau melontar ralat', () => {
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('SecurityError'); } });
  assert.deepEqual(S.muat(), asas); assert.equal(S.simpan(asas), false);
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: undefined });
  assert.deepEqual(S.muat(), asas); assert.equal(S.simpan(asas), false);
});
test('beli atomik', () => {
  const d = S.migrasi({ coins: 29 });
  assert.equal(S.kosSeterusnya(d, 'laser'), 30); assert.equal(S.beli(d, 'laser'), false); assert.deepEqual(d, { ...asas, coins: 29 });
  d.coins = 95; assert.equal(S.beli(d, 'laser'), true); assert.equal(S.beli(d, 'laser'), true); assert.equal(d.coins, 5); assert.equal(d.taraf.laser, 2);
  for (const k of ['tiada', 'constructor', '__proto__', undefined]) { d.coins = 9999; assert.equal(S.beli(d, k), false); assert.equal(d.coins, 9999); }
  d.taraf.laser = 5; assert.equal(S.kosSeterusnya(d, 'laser'), null); assert.equal(S.beli(d, 'laser'), false); assert.equal(d.coins, 9999);
});
