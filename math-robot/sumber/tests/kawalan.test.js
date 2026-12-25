import test from 'node:test';
import assert from 'node:assert/strict';
import { Input, joystick } from '../js/kawalan.js';
import { Kamera } from '../js/kamera.js';
import { PerspectiveCamera } from '../lib/three.js';

const hampir = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) < e, `${a} != ${b}`);
const beza = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

test('kekunci: arah dinormalkan, lawan arah membatal, Shift lari', () => {
  const i = new Input(); i.tekan('KeyW'); i.tekan('KeyD'); i.tekan('ShiftLeft');
  let o = i.baca(); hampir(o.x, 0.7071); hampir(o.y, 0.7071); assert.equal(o.lari, true);
  i.tekan('KeyA'); o = i.baca(); assert.equal(o.x, 0); assert.equal(o.y, 1);
  i.tekan('ArrowUp'); i.lepas('KeyW'); assert.equal(i.baca().y, 1);
  i.kosong(); o = i.baca(); assert.deepEqual([o.x, o.y, o.lari], [0, 0, false]);
});
test('lompat/dash sekali; ketik serang yang sangat pantas tetap dikesan; ulang tidak mencetus', () => {
  const i = new Input(); i.tekan('Space'); i.lepas('Space'); i.tekan('KeyQ'); i.tekan('KeyJ'); i.lepas('KeyJ');
  let o = i.baca(); assert.ok(o.lompat && o.dash && o.serang);
  o = i.baca(); assert.ok(!o.lompat && !o.dash && !o.serang);
  i.tekan('Space', true); assert.equal(i.baca().lompat, false);
  i.tekan('KeyF'); i.baca(); assert.equal(i.baca().serang, true);
});
test('tetikus: tahan = tembak, seret awal = kamera, klik kanan = dash, seret kanan bukan dash', () => {
  const i = new Input(); i.tetikus(1, 100, 100, 0); assert.ok(i.baca().serang); assert.ok(i.baca().serang);
  i.tetikus(1, 100, 100, 400); i.tetikus(1, 150, 100, 450); let o = i.baca(); assert.ok(o.serang); assert.ok(o.kamX > 0.2);
  assert.equal(i.baca().kamX, 0); i.tetikus(0, 150, 100, 500); assert.ok(!i.baca().serang);
  i.tetikus(1, 0, 0, 1000); i.baca(); i.tetikus(1, 30, 0, 1050); assert.ok(!i.baca().serang); i.tetikus(0, 30, 0, 1100);
  i.tetikus(2, 0, 0, 2000); i.tetikus(0, 1, 0, 2100); assert.ok(i.baca().dash);
  i.tetikus(2, 0, 0, 3000); i.tetikus(2, 40, 0, 3100); i.tetikus(0, 40, 0, 3150); assert.ok(!i.baca().dash);
  i.tetikus(1, 0, 0, 4000); i.tetikus(3, 0, 0, 4300); i.tetikus(1, 0, 0, 4400); o = i.baca(); assert.ok(o.dash && o.serang);
});
test('joystick: zon mati, analog, lari dengan histeresis', () => {
  assert.deepEqual(joystick(3, 3, 50), { x: 0, y: 0, lari: false });
  const s = joystick(0, -25, 50); assert.ok(s.y > 0.3 && s.y < 0.6 && !s.lari);
  const p = joystick(90, 0, 50); assert.equal(p.x, 1); assert.ok(p.lari);
  assert.ok(!joystick(43, 0, 50, false).lari); assert.ok(joystick(43, 0, 50, true).lari);
});

const cipta = (pos, yaw = 0) => { const c = new PerspectiveCamera(58, 1.8, 0.1, 200), k = new Kamera(c); k.reset(pos, yaw); return [k, c]; };
// Lari relatif kamera seperti main.js.
function lari(k, pos, x, y, s, extra = {}, cs = [], laju = 8.6, tiap) {
  const dt = 1 / 60;
  for (let t = 0; t < s; t += dt) {
    const a = Math.sin(k.yaw), b = Math.cos(k.yaw);
    pos.x += (a * y - b * x) * laju * dt; pos.z += (b * y + a * x) * laju * dt;
    k.update(dt, { pos, yaw: 0, laju: x || y ? laju : 0, kamX: 0, kamY: 0, sasaran: null, batas: null, ...extra }, cs); tiap?.();
  }
}
test('kamera di belakang pemain 7 m, 3.4 m', () => {
  const [, c] = cipta({ x: 0, y: 0, z: 0 }, Math.PI / 2); hampir(c.position.x, -7, 0.05); hampir(c.position.y, 3.4, 0.05); hampir(c.position.z, 0);
});
test('lari ke arah kamera atau ke depan: yaw tidak berubah; ke sisi: pusing perlahan', () => {
  for (const y of [-1, 1]) { const p = { x: 0, y: 0, z: 0 }, [k] = cipta(p, 0.7); lari(k, p, 0, y, 4); hampir(k.yaw, 0.7, 0.001); }
  const p = { x: 0, y: 0, z: 0 }, [k] = cipta(p); lari(k, p, 1, 0, 1); assert.ok(k.yaw < -0.15 && k.yaw > -0.8, `${k.yaw}`);
});
test('input manual menahan auto 1.2 s, tunduk terhad', () => {
  const p = { x: 0, y: 0, z: 0 }, [k, c] = cipta(p);
  k.update(1 / 60, { pos: p, laju: 0, kamX: 0.5, kamY: 9 }, []); hampir(k.yaw, -0.5); assert.ok(k.tunduk < 1);
  lari(k, p, 1, 0, 1.1); hampir(k.yaw, -0.5, 0.001);
  k.update(1 / 60, { pos: p, laju: 0, kamX: 0, kamY: -9 }, []); assert.ok(c.position.y >= 0.4);
});
test('sasaran dibingkai, tetapi tidak memusingkan pemain yang melarikan diri', () => {
  const s = { x: 10, y: 0, z: 0 }, p = { x: 0, y: 0, z: 0 }, [k] = cipta(p); lari(k, p, 0, 0, 5, { sasaran: s }); { const b = beza(k.yaw, Math.PI / 2); assert.ok(b > 0.35 && b < 0.65, 'sasaran di tepi pemain, bukan di belakangnya: ' + b); };
  const q = { x: 0, y: 0, z: 0 }, [n] = cipta(q); lari(n, q, 0, 1, 1, { sasaran: { x: 0, y: 0, z: -6 } }); hampir(n.yaw, 0, 0.02);
});
test('dinding di belakang dan batas arena menarik kamera masuk tanpa getaran', () => {
  const dinding = [{ jenis: 'kotak', x: 0, z: -3, sx: 40, sz: 1, y0: 0, y1: 9 }], p = { x: -8, y: 0, z: -1 }, [k, c] = cipta(p);
  let lalu = null; lari(k, p, -1, 0, 1, {}, dinding, 5, () => { assert.ok(c.position.z > -2.5); if (lalu !== null) assert.ok(Math.abs(c.position.y - lalu) < 0.2); lalu = c.position.y; });
  const q = { x: 0, y: 0, z: -29 }, [m, d] = cipta(q); lari(m, q, 0, 0, 1, { batas: { jenis: 'bulat', r: 30 } }); assert.ok(Math.hypot(d.position.x, d.position.z) < 30);
});
test('pelantar rendah di belakang tidak menghimpit kamera', () => {
  const p = { x: 0, y: 0, z: 0 }, [k, c] = cipta(p); lari(k, p, 0, 0, 1, {}, [{ jenis: 'kotak', x: 0, z: -2, sx: 4, sz: 2, y0: 0, y1: 1.6 }]); assert.ok(c.position.z < -6.5);
});
test('fov asas main.js dihormati; goncangan reda', () => {
  const p = { x: 0, y: 0, z: 0 }, [k, c] = cipta(p); lari(k, p, 0, 1, 1); assert.ok(c.fov > 58);
  c.fov = 72; lari(k, p, 0, 0, 3); hampir(c.fov, 72, 0.05);
  k.goncang(5); assert.equal(k.trauma, 1); lari(k, p, 0, 0, 1); assert.equal(k.trauma, 0);
});
