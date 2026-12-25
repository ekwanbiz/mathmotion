import test from 'node:test';
import assert from 'node:assert/strict';
import { gerakBadan, pisah, terhalang, jarakBebas, jarakBatas } from '../js/fizik.js';

const G = 27;
const badan = (x = 0, y = 0, z = 0, r = 0.7) => ({ pos: { x, y, z }, vel: { x: 0, y: 0, z: 0 }, jejari: r, tinggi: 2.3, diTanah: y === 0 });
const kotak = (x, z, sx, sz, y1 = 5, y0 = 0) => ({ jenis: 'kotak', x, z, sx, sz, y0, y1 });
const tiang = (x, z, r, y1 = 5, y0 = 0) => ({ jenis: 'silinder', x, z, r, y0, y1 });
const arena = (...colliders) => ({ colliders, batas: { jenis: 'bulat', r: 30 } });
function jalan(b, A, vx, vz, s, dt = 1 / 60, tiap) {
  for (let t = 0; t < s - 1e-9; t += dt) { b.vel.x = vx; b.vel.z = vz; b.vel.y -= G * dt; gerakBadan(b, dt, A); tiap?.(b); }
}
const hampir = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) < e, `${a} != ${b}`);

test('berdiri di lantai: diTanah stabil, y tepat 0, vel.y 0', () => {
  const b = badan();
  for (const dt of [1 / 144, 1 / 60, 0.05, 0.0008]) jalan(b, arena(), 0, 0, dt * 60, dt, b => { assert.equal(b.diTanah, true); assert.equal(b.pos.y, 0); assert.equal(b.vel.y, 0); });
});
test('dt 0 tidak merosakkan keadaan', () => {
  const b = badan(); gerakBadan(b, 0, arena()); assert.equal(b.diTanah, true); assert.equal(b.pos.y, 0);
});
test('dash 21 m/s dt 0.05 tidak menembusi dinding nipis', () => {
  for (const c of [kotak(5, 0, 0.1, 40), kotak(5, 0, 2, 2), tiang(5, 0, 0.15)]) for (let x = 0; x < 1; x += 0.13) {
    const b = badan(x); jalan(b, arena(c), 21, 0, 1, 0.05);
    assert.ok(b.pos.x < 5, `${c.jenis} ${b.pos.x}`);
  }
});
test('menggelongsor sepanjang dinding dan membuang halaju ke dalam', () => {
  const b = badan(), A = arena(kotak(3, 0, 2, 60));
  jalan(b, A, 5, 5, 1.5);
  hampir(b.pos.x, 1.3); assert.ok(b.pos.z > 7); assert.ok(b.vel.x <= 0.001); hampir(b.vel.z, 5);
});
test('sambungan dua kotak rata tidak menyekat', () => {
  const b = badan(0, 0, -4), A = arena(kotak(3, 5, 2, 10), kotak(3, -5, 2, 10));
  jalan(b, A, 5, 5, 1.5); hampir(b.pos.z, 3.5, 0.05);
});
test('mengelilingi tiang dan stabil di penjuru', () => {
  const b = badan(0, 0, 0.1); jalan(b, arena(tiang(3, 0, 1)), 6, 0, 2);
  assert.ok(b.pos.x > 5);
  const s = badan(), A = arena(kotak(3, 0, 2, 20), kotak(0, 3, 20, 2));
  jalan(s, A, 8, 8, 1); const { x, z } = s.pos;
  jalan(s, A, 8, 8, 0.5, 1 / 60, b => { hampir(b.pos.x, x, 0.002); hampir(b.pos.z, z, 0.002); });
});
test('batas bulat dan kotak', () => {
  const b = badan(28); jalan(b, arena(), 21, 3, 2, 0.05); assert.ok(Math.hypot(b.pos.x, b.pos.z) <= 29.3001);
  const k = badan(); jalan(k, { colliders: [], batas: { jenis: 'kotak', x: 10, z: 8 } }, 21, 21, 2, 0.05);
  hampir(k.pos.x, 9.3); hampir(k.pos.z, 7.3);
});
function lompat(b, A, vx, s) {
  b.vel.y = 10.5; b.diTanah = false; b.vel.x = vx;
  jalan(b, A, vx, 0, s);
}
test('lompat naik pelantar 1.6, berdiri stabil, jalan keluar lalu jatuh', () => {
  const A = arena(kotak(4, 0, 4, 6, 1.6)), b = badan();
  lompat(b, A, 5, 0.75); assert.equal(b.pos.y, 1.6); assert.equal(b.diTanah, true);
  jalan(b, A, 0, 0, 0.5, 1 / 60, b => { assert.ok(b.diTanah); assert.equal(b.pos.y, 1.6); });
  let udara = false, lalu = b.pos.x;
  jalan(b, A, 3, 0, 1.6, 1 / 60, b => { udara ||= !b.diTanah; assert.ok(b.pos.x - lalu < 0.25, 'tiada lompatan kedudukan'); lalu = b.pos.x; });
  assert.ok(udara); assert.equal(b.pos.y, 0); assert.ok(b.pos.x > 6.6); assert.ok(b.diTanah);
});
test('pelantar tinggi tanpa lompat menghalang; anak tangga 0.3 dipijak dan dituruni tanpa kelipan', () => {
  const b = badan(); jalan(b, arena(kotak(4, 0, 4, 6, 1.6)), 5, 0, 1); hampir(b.pos.x, 1.3); assert.equal(b.pos.y, 0);
  const t = badan(), A = arena(kotak(5, 0, 6, 6, 0.3), kotak(5, 0, 4, 6, 0.6), tiang(5, 0, 1, 0.9));
  let maks = 0; jalan(t, A, 4, 0, 3, 1 / 60, b => { maks = Math.max(maks, b.pos.y); assert.ok(b.diTanah); });
  assert.equal(maks, 0.9); assert.equal(t.pos.y, 0);
});
test('kepala terhantuk siling lalu jatuh; boleh lalu di bawah siling tinggi', () => {
  const A = arena(kotak(0, 0, 6, 6, 4, 3)), b = badan();
  let maks = 0; b.vel.y = 10.5; b.diTanah = false;
  jalan(b, A, 0, 0, 1, 0.05, b => { maks = Math.max(maks, b.pos.y); });
  hampir(maks, 0.7); assert.equal(b.pos.y, 0); assert.ok(b.diTanah);
  const c = badan(-8); jalan(c, A, 8, 0, 2); assert.ok(c.pos.x > 7);
});
test('jatuh laju tidak menembusi pelantar nipis', () => {
  const b = badan(0, 20, 0); b.vel.y = -60; gerakBadan(b, 0.05, arena(kotak(0, 0, 4, 4, 18.5, 18.4)));
  assert.equal(b.pos.y, 18.5); assert.ok(b.diTanah);
});
test('lompat dekat dinding tidak dianggap siling atau lantai', () => {
  const b = badan(), A = arena(kotak(2, 0, 2, 20, 8)); let maks = 0;
  b.vel.y = 10.5; b.diTanah = false; jalan(b, A, 5, 0, 1, 1 / 60, b => { maks = Math.max(maks, b.pos.y); });
  assert.ok(maks > 1.8); assert.equal(b.pos.y, 0); hampir(b.pos.x, 0.3);
});
test('bermula di dalam collider: keluar', () => {
  for (const c of [kotak(0, 0, 3, 5), tiang(0, 0, 1.5)]) { const b = badan(); jalan(b, arena(c), 0, 0, 2); assert.ok(Math.hypot(b.pos.x, b.pos.z) > 2.19); }
});
test('pisah: besar bergerak kurang, mati dan yang di atas diabaikan, pusat sama selamat', () => {
  const a = badan(0), b = badan(1, 0, 0, 1.3);
  for (let i = 0; i < 30; i++) pisah([a, b]);
  hampir(Math.hypot(a.pos.x - b.pos.x, a.pos.z - b.pos.z), 2, 0.001); assert.ok(-a.pos.x > (b.pos.x - 1) * 3);
  const m = { ...badan(0), mati: true }, c = badan(0.2); pisah([m, c]); assert.equal(c.pos.x, 0.2);
  const d = badan(0, 2.4), e = badan(0.2); pisah([d, e]); assert.equal(e.pos.x, 0.2);
  const f = badan(), g = badan(); for (let i = 0; i < 20; i++) pisah([f, g]);
  hampir(Math.hypot(f.pos.x - g.pos.x, f.pos.z - g.pos.z), 1.4, 0.001);
});
test('pisah tidak menolak menembusi dinding nipis atau batas', () => {
  const A = arena(kotak(1, 0, 0.2, 20)), p = badan(0.2), ramai = [0, 1, 2, 3].map(i => badan(-1.2, 0, i * 0.5 - 0.75, 2.4));
  for (let i = 0; i < 120; i++) { for (const b of [p, ...ramai]) { b.vel.y = -0.4; gerakBadan(b, 1 / 60, A); } pisah([p, ...ramai]); assert.ok(p.pos.x < 0.9, `${p.pos.x}`); }
  const B = arena(), q = badan(29.3), t = badan(27.5, 0, 0, 2.4);
  for (let i = 0; i < 60; i++) { gerakBadan(q, 1 / 60, B); gerakBadan(t, 1 / 60, B); pisah([q, t]); assert.ok(Math.hypot(q.pos.x, q.pos.z) <= 29.3001); }
});
test('terhalang dan jarakBebas', () => {
  const V = (x, y, z) => ({ x, y, z }), cs = [kotak(5, 0, 2, 2, 2)], ts = [tiang(5, 0, 1, 2)];
  for (const c of [cs, ts]) {
    assert.equal(terhalang(V(0, 1, 0), V(10, 1, 0), c), true); assert.equal(terhalang(V(10, 1, 0), V(0, 1, 0), c), true);
    assert.equal(terhalang(V(0, 3, 0), V(10, 3, 0), c), false); assert.equal(terhalang(V(0, 1, 0), V(3.9, 1, 0), c), false);
    assert.equal(terhalang(V(6.1, 1, 0), V(9, 1, 0), c), false); assert.equal(terhalang(V(0, 1, 1.5), V(10, 1, 1.5), c), false);
    assert.equal(terhalang(V(5, 5, 0), V(5, 1, 0), c), true); assert.equal(terhalang(V(5, 5, 0), V(5, 3, 0), c), false);
    hampir(jarakBebas(V(0, 1, 0), V(10, 1, 0), c), 0.4, 1e-6); assert.equal(jarakBebas(V(5, 1, 0), V(10, 1, 0), c), 1);
  }
  assert.equal(terhalang(V(0, 0, 0), V(1, 1, 1), undefined), false);
  hampir(jarakBatas(V(0, 0, 0), V(20, 0, 0), { jenis: 'bulat', r: 10 }), 0.5, 1e-6);
  hampir(jarakBatas(V(5, 0, 0), V(-25, 0, 0), { jenis: 'kotak', x: 10, z: 5 }), 0.5, 1e-6);
});
