import test from 'node:test';
import assert from 'node:assert/strict';
import { createProgress, migrate, levelOf, SAVE_KEY, VERSION } from '../js/core/progress.js';
import { createAudio } from '../js/audio/audio.js';
import { COINS, CRYSTALS, FRAGMENTS, AREAS, BRIDGE } from '../js/world/jungle/layout.js';

const mem = (init) => { const m = new Map(init ? [[SAVE_KEY, init]] : []); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), m }; };
const main = (p) => {
  const r = [];
  r.push(...p.track('area', { id: 'camp' }), ...p.track('journal'), ...p.track('area', { id: 'bridge' }));
  for (const slot of BRIDGE.missing) r.push(...p.track('plank', { slot }));
  r.push(...p.track('area', { id: 'gully' }), ...p.track('tiles'), ...p.track('area', { id: 'temple' }), ...p.track('door'), ...p.track('area', { id: 'sanctum' }), ...p.track('artifact'));
  return r;
};
const rest = (p) => {
  for (const [t, l] of [['coin', COINS], ['crystal', CRYSTALS], ['fragment', FRAGMENTS], ['area', AREAS]]) for (const o of l) p.track(t, { id: o.id });
  p.track('chest'); p.track('climb'); p.track('dist', { m: 2000 });
};

test('permulaan bersih', () => {
  const p = createProgress(mem());
  assert.equal(p.hasSave(), false); assert.equal(p.level().level, 1); assert.equal(p.current('jungle').id, 'journal');
  assert.ok(Number.isInteger(p.state.worlds.jungle.seed));
});

test('misi utama mengikut urutan dan memberi level 4', () => {
  const p = createProgress(mem()), seen = [];
  const step = (...a) => { seen.push(p.current().id); p.track(...a); };
  step('journal'); for (const slot of BRIDGE.missing) step('plank', { slot }); step('tiles'); step('door'); step('artifact');
  assert.deepEqual(seen, ['journal', 'bridge', 'bridge', 'bridge', 'gully', 'door', 'artifact']);
  assert.equal(p.level().level, 4); assert.equal(p.current().kind, 'side');
  const q = createProgress(mem()); main(q); for (const c of COINS.slice(0, 25)) q.track('coin', { id: c.id });
  assert.equal(q.level().level, 4);
});

test('100% memberi level 6, semua lencana dan semua item World 1', () => {
  const p = createProgress(mem()); main(p); rest(p);
  assert.equal(p.level().level, 6); assert.equal(p.worlds()[0].percent, 100); assert.equal(p.current(), null);
  assert.ok(p.badges().length >= 10); assert.deepEqual(p.badges().filter((b) => !b.done), []);
  assert.ok(p.items().filter((i) => i.world === 'jungle').every((i) => i.owned));
  assert.equal(p.items().filter((i) => i.unknown && !i.owned).length, 4);
});

test('peristiwa berulang tidak memberi ganjaran dua kali', () => {
  const p = createProgress(mem()); main(p); rest(p);
  const snap = JSON.stringify([p.state.xp, p.state.coins, p.state.badges, p.state.worlds]);
  assert.deepEqual(main(p), []); const before = p.state.xp; rest(p);
  assert.equal(p.state.xp, before); assert.equal(JSON.stringify([p.state.xp, p.state.coins, p.state.badges, p.state.worlds]), snap);
});

test('ganjaran misi betul dan jumlah hasil sama dengan state', () => {
  const p = createProgress(mem()), r = main(p);
  const sum = (k) => r.filter((x) => x.kind === k).reduce((a, x) => a + x.amount, 0);
  assert.equal(sum('xp'), p.state.xp); assert.equal(sum('coins'), p.state.coins);
  assert.equal(r.filter((x) => x.kind === 'mission').length, 5); assert.equal(r.filter((x) => x.kind === 'level').length, 3);
  assert.ok(r.every((x) => typeof x.title === 'string' && typeof x.text === 'string'));
});

test('data tidak sah diabaikan', () => {
  const p = createProgress(mem());
  for (const a of [['coin'], ['coin', { id: 'c999' }], ['coin', null], ['plank', { slot: 0 }], ['area', { id: '__proto__' }], ['entah'], ['__proto__'], ['dist', { m: NaN }], ['dist', { m: -5 }]]) assert.deepEqual(p.track(...a), []);
  p.track('wrong', { where: '__proto__' }); p.track('wrong');
  assert.equal(p.state.xp, 0); assert.equal(p.state.stats.dist, 0); assert.equal(p.state.stats.wrong, 2);
});

test('lencana kemahiran: jatuh menghalang, lintasan bersih kemudian memberi', () => {
  const p = createProgress(mem()), has = (id) => p.badges().find((b) => b.id === id).done;
  p.track('wrong', { where: 'tiles' }); p.track('wrong', { where: 'door' }); p.track('tiles'); p.track('door'); p.track('tiles');
  assert.equal(has('langkah-tepat'), false); assert.equal(has('jari-juruukir'), false);
  const xp = p.state.xp, r = p.track('tiles', { clean: true });
  assert.deepEqual(r.map((x) => x.kind), ['badge']); assert.equal(p.state.xp, xp); assert.equal(has('langkah-tepat'), true);
});

test('simpan dan sambung semula', () => {
  const s = mem(), p = createProgress(s); main(p); p.settings.muted = true; p.state.worlds.jungle.pos = { x: 1, z: 2, yaw: 3 }; p.save();
  const q = createProgress(s);
  assert.equal(q.hasSave(), true); assert.equal(q.settings.muted, true); assert.deepEqual(q.state, p.state); assert.deepEqual(main(q), []);
});

test('reset mengekalkan rujukan dan tetapan', () => {
  let t = 1000; const s = mem(), p = createProgress(s, () => t), st = p.state, seed = st.worlds.jungle.seed; main(p); p.settings.muted = true; t = 99999; p.reset();
  assert.equal(p.state, st); assert.equal(st.xp, 0); assert.equal(p.hasSave(), false); assert.notEqual(st.worlds.jungle.seed, seed);
  assert.equal(p.state.settings, p.settings); assert.equal(createProgress(s).settings.muted, true); assert.equal(createProgress(s).hasSave(), false);
});

test('storan rosak atau tiada tidak melontar', () => {
  const thrower = { getItem() { throw new Error('SecurityError'); }, setItem() { throw new Error('Quota'); } };
  for (const s of [undefined, null, {}, thrower, mem('{rosak'), mem('null'), mem('[]'), mem('42'), mem('{"v":1,"worlds":{"jungle":null},"stats":7}'), mem('{"v":1,"xp":"NaN","coins":-4,"worlds":{"jungle":{"coins":"x","planks":[9,"2",null,2,2],"pos":{"x":null}}}}')]) {
    const p = createProgress(s); main(p); rest(p);
    assert.equal(p.level().level, 6); assert.equal(typeof p.save(), 'boolean'); p.reset();
  }
});

test('migrate: simpanan v0 dibuka tanpa bayaran berganda', () => {
  const v0 = { coins: 12, xp: 180, jungle: { seed: 77, journal: true, planks: [2, 3, 4], coins: ['c0', 'c1', 'hilang'], areas: ['camp'] } };
  const m = migrate(v0, 5);
  assert.equal(m.v, VERSION); assert.equal(m.worlds.jungle.seed, 77); assert.deepEqual(m.worlds.jungle.coins, ['c0', 'c1']);
  const p = createProgress(mem(JSON.stringify(v0)));
  assert.equal(p.hasSave(), true); assert.equal(p.state.xp, 180); assert.equal(p.current().id, 'gully');
  assert.deepEqual(p.track('jump'), []); assert.equal(p.state.xp, 180);
});

test('World 2 dibuka selepas artifak tetapi belum tersedia', () => {
  const p = createProgress(mem()); assert.equal(p.worlds()[1].unlocked, false); p.track('artifact');
  const w = p.worlds(); assert.equal(w.length, 5); assert.equal(w[1].unlocked, true); assert.ok(w.slice(1).every((x) => !x.available)); assert.equal(w[2].unlocked, false);
});

test('sasaran misi sah dan teks tiada em dash', () => {
  const p = createProgress(mem());
  for (const m of p.missions()) { if (m.id !== 'coins') assert.ok(Number.isFinite(m.target.x) && Number.isFinite(m.target.z), m.id); }
  for (const f of FRAGMENTS) p.track('fragment', { id: f.id });
  assert.equal(p.missions().find((m) => m.id === 'treasure').target.x, -46);
  assert.doesNotMatch(JSON.stringify([p.missions(), p.badges(), p.items(), p.worlds()]), /\u2014/);
});

test('level meningkat berturutan', () => { assert.equal(levelOf(99).level, 1); assert.deepEqual(levelOf(100), { level: 2, xp: 100, into: 0, need: 150, title: 'Perintis Denai' }); assert.equal(levelOf(1e9).title, 'Legenda Dunia Hilang'); });

test('audio selamat sebelum unlock dan tanpa WebAudio', () => {
  const a = createAudio(); a.play('coin'); a.music(true); a.setAmbience({ river: 1 }); a.setMuted(true); assert.equal(a.muted, true); a.suspend(); a.resume(); a.unlock(); a.play('coin');
});

test('mula semula memadam simpanan lama walaupun storan penuh', () => {
  const m = new Map([[SAVE_KEY, JSON.stringify({ v: 1, xp: 300, coins: 9 })]]);
  const p = createProgress({ getItem: (k) => m.get(k) ?? null, setItem: () => { throw new Error('penuh'); }, removeItem: (k) => m.delete(k) });
  p.reset(); assert.equal(m.size, 0);
});

test('kedudukan rosak dalam simpanan dibersihkan', () => {
  const pos = migrate({ v: 1, worlds: { jungle: { pos: { x: 1, z: 2, y: 'abc', yaw: 'x' } } } }).worlds.jungle.pos;
  assert.deepEqual(pos, { x: 1, z: 2 });
});
