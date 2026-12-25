// Kontrak musuh: panggil balik sekali, gangguan, fasa, bahan berasingan, belanjawan mesh.
import test from 'node:test'; import assert from 'node:assert/strict'; import * as THREE from '../vendor/three.module.min.js';
import { createEnemy, createBoss, ENEMY_TYPES, BOSS_TYPES } from '../js/enemies.js'; import { ENEMIES, BOSSES } from '../js/config.js';
const run = (e, s, d = 1 / 60) => { for (let t = 0; t < s; t += d) e.update(d, { speed: 0, battle: true }); }, all = [...ENEMY_TYPES.map(t => [t, createEnemy]), ...BOSS_TYPES.map(t => [t, createBoss])];
test('semua jenis config wujud', () => { assert.deepEqual([...ENEMY_TYPES].sort(), Object.keys(ENEMIES).sort()); assert.deepEqual([...BOSS_TYPES].sort(), Object.keys(BOSSES).sort()); });
for (const [id, make] of all) test(id, () => {
  const e = make(id), b = BOSS_TYPES.includes(id); assert.equal(e.boss, b); assert.ok(e.meshes <= (b ? 60 : 25), 'mesh ' + e.meshes);
  run(e, .5); const box = new THREE.Box3().setFromObject(e.group, true); if (process.env.SIZE) console.log(id, 'tinggi', box.max.y.toFixed(2), 'bawah', box.min.y.toFixed(2), 'x', box.min.x.toFixed(1), box.max.x.toFixed(1), 'z', box.min.z.toFixed(1), box.max.z.toFixed(1), 'cfg', e.height);
  for (const n of ['attack', 'windup', 'hit', 'taunt', ...(b ? ['special', 'phase'] : [])]) { let h = 0, d = 0; assert.ok(e.play(n, { onHit: () => { h++; assert.equal(d, 0); }, onEnd: () => d++ }), n); assert.equal(e.current, n); run(e, 3); assert.equal(d, 1, n + ' onEnd'); assert.equal(h, ['attack', 'special'].includes(n) ? 1 : 0, n + ' onHit'); assert.equal(e.current, n === 'windup' ? 'windup' : null); assert.equal(e.busy, false); }
  // gangguan: onEnd sekali, onHit tidak
  let h = 0, d = 0; e.play('attack', { onHit: () => h++, onEnd: () => d++ }); run(e, .1); e.play('hit'); run(e, 2); assert.deepEqual([h, d], [0, 1]);
  // satu dt besar: onHit kemudian onEnd; onEnd boleh memanggil play
  const log = []; e.play('attack', { onHit: () => log.push('h'), onEnd: () => { log.push('e'); e.play('windup'); } }); e.update(5, {}); assert.deepEqual(log, ['h', 'e']); assert.equal(e.current, 'windup'); e.stop(); assert.equal(e.current, null);
  e.flash(0xff0000, .1); const o = make(id); e.update(.01); o.update(.01); assert.ok(e.mats.solid.emissive.r > .5 && o.mats.solid.emissive.r < .3);
  if (b) for (const p of [1, 2, 3]) { e.setPhase(p); run(e, .5); assert.equal(e.phase, p); }
  let k = 0; e.play('die', { onEnd: () => k++ }); run(e, 2.5); assert.equal(k, 1); assert.equal(e.dead, true); assert.ok(e.bones.root.g.scale.x < .01); assert.equal(e.play('attack', { onEnd: () => k++ }), false); assert.equal(k, 2); e.reset(); run(e, .5); assert.ok(e.bones.root.g.scale.x > .5);
  e.group.traverse(m => m.isMesh && assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))); e.dispose(); e.update(.1); assert.equal(e.play('hit'), false);
});
