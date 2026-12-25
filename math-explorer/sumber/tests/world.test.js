// Fizik dan reka letak dunia: halangan berfungsi dan semua barang boleh dicapai.
import test from 'node:test'; import assert from 'node:assert/strict';
import * as L from '../js/world/jungle/layout.js'; import { createBody, createColliders, stepBody, P } from '../js/core/physics.js';
const S = 0.25, key = (x, z) => x + ',' + z;
function flood(x0, z0) { // kawasan yang boleh dijalan tanpa melompat atau masuk air dalam
  const seen = new Set([key(x0, z0)]), q = [[x0, z0]];
  while (q.length) { const [x, z] = q.pop(), h = L.heightAt(x, z); for (const [a, b] of [[S, 0], [-S, 0], [0, S], [0, -S]]) { const X = x + a, Z = z + b, k = key(X, Z), H = L.heightAt(X, Z); if (seen.has(k) || Math.hypot(X, Z) > L.BOUND || H < -1.7 || (H - h) / S > P.maxSlope) continue; seen.add(k); q.push([X, Z]); } }
  return (x, z) => seen.has(key(Math.round(x * 4) / 4, Math.round(z * 4) / 4));
}
const south = flood(0, 55), north = flood(0, -10), temple = flood(0, -41);
test('kem tidak bersambung ke utara tanpa jambatan, dan utara tidak bersambung ke kuil', () => { assert.ok(!south(0, -10)); assert.ok(!south(52.25, 3)); assert.ok(!north(0, -45)); assert.ok(!north(58, -17)); });
test('gua, lembah dan tebing boleh dicapai dari jambatan', () => { for (const [x, z] of [[60, 7.25], [-46, -9], [52.5, -17], [52.25, 3]]) assert.ok(north(x, z), `${x},${z}`); });
test('setiap syiling, papan dan kristal di atas tanah berada di tempat yang boleh dicapai', () => { for (const o of [...L.COINS, ...L.PLANKS, ...L.CRYSTALS]) if (o.y === undefined || o.y < 0.5) { if (o.y === 0.4 && Math.abs(o.x) < 1) continue; assert.ok(south(o.x, o.z) || north(o.x, o.z) || temple(o.x, o.z), JSON.stringify(o)); } });
const flat = (colliders = createColliders()) => ({ heightAt: () => 0, colliders, bound: 70 });
const run = (b, w, inp, n) => { for (let i = 0; i < n; i++) stepBody(b, { x: 0, z: 0, climbDir: 0, ...inp, jump: inp.jump && i === 0 }, w, 1 / 60); };
test('pemain berhenti di dinding pada kelajuan lari', () => { const w = flat(); w.colliders.add({ type: 'box', x: 0, z: -5, hx: 3, hz: 0.3, rot: 0, y0: 0, y1: 4 }); const b = createBody({ x: 0, z: 0 }, w); run(b, w, { z: -1, run: true }, 240); assert.ok(b.z > -4.7 + P.radius - 0.02, b.z); });
test('lompatan tinggi 1.3 hingga 1.7 m dan mendarat semula', () => { const w = flat(), b = createBody({ x: 0, z: 0 }, w); let top = 0; for (let i = 0; i < 80; i++) { stepBody(b, { x: 0, z: 0, jump: i === 0, jumpHeld: true, climbDir: 0 }, w, 1 / 60); top = Math.max(top, b.y); } assert.ok(top > 1.3 && top < 1.7, top); assert.ok(b.grounded && b.y === 0); });
test('pemain tidak boleh keluar dari sempadan', () => { const w = flat(), b = createBody({ x: 0, z: 0 }, w); run(b, w, { x: 1, run: true }, 60 * 20); assert.ok(Math.hypot(b.x, b.z) <= 70.01); });

// Medan sebenar tanpa pelanggar: main dari (x,z), lari ke arah a sambil sentiasa melompat.
function hop(x, z, a, secs, each, y) { const w = { heightAt: L.heightAt, colliders: createColliders(), bound: L.BOUND, waterY: L.WATER_Y }, b = createBody({ x, z }, w); if (y) b.y = y; for (let i = 0; i < secs * 30; i++) { stepBody(b, { x: Math.sin(a), z: Math.cos(a), run: true, jump: b.grounded, jumpHeld: true, climbDir: 0 }, w, 1 / 30); if (each(b)) return; } }
test('tebing tidak boleh didaki dengan melompat berulang kali, dari selatan atau utara', () => { for (const [x, z] of [[41, 13], [41, 18], [41, 24], [42, 32], [40, 45], [49, -8], [49, -20], [44, -44]]) for (let a = 0; a < 12; a++) hop(x, z, a / 12 * Math.PI * 2, 9, (b) => assert.ok(b.y < 7.5 || Math.hypot(b.x, b.z) > 68, `sampai ke puncak dari ${x},${z}: ${b.x.toFixed(1)},${b.y.toFixed(1)},${b.z.toFixed(1)}`)); });
test('jurang nombor tidak boleh dipintas dengan terjun dari puncak tebing', () => { for (let x = 56; x < 68; x += 2) for (let z = -20; z > (x < 61 ? -26 : -37); z -= 2) for (let a = 0; a < 24; a++) hop(x, z, a / 24 * Math.PI * 2, 5, (b) => { assert.ok(!(b.grounded && b.x < 52 && b.z < L.gullyZ(b.x) - 8 && b.y > -1), `terlepas dari ${x},${z} ke ${b.x.toFixed(1)},${b.z.toFixed(1)}`); return b.y < -3; }); });
test('melompat mendaki cerun tidak menenggelamkan kaki dalam tanah', () => { for (let a = 0; a < 24; a++) hop(Math.sin(a / 24 * Math.PI * 2) * 60, Math.cos(a / 24 * Math.PI * 2) * 60, a / 24 * Math.PI * 2, 4, (b) => assert.ok(b.y > L.heightAt(b.x, b.z) - 0.05, `${b.x},${b.y},${b.z}`)); });
