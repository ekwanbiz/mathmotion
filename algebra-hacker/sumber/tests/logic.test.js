'use strict';
const test = require('node:test'), A = require('node:assert'), fs = require('fs'), path = require('path');
require('../src/core.js');
if (fs.existsSync(path.join(__dirname, '../src/content.js'))) require('../src/content.js');
require('../src/logic.js');
const AH = globalThis.AH, L = AH.logic;
/* kandungan sintetik untuk ujian yang tidak bergantung pada ejen 1 */
const D = ['ROOKIE', 'ROOKIE', 'ADVANCED', 'ADVANCED', 'ELITE'];
const FAKE = [1, 2, 3, 4, 5].map(z => ({ id: z, missions: [1, 2, 3, 4, 5, 'b'].map(n => {
  const id = n === 'b' ? `z${z}b` : `z${z}m${n}`, boss = n === 'b';
  return { id, zone: z, n: boss ? 6 : n, boss, diff: D[z - 1], title: id, challenges: Array.from({ length: boss ? 5 : 4 }, (_, i) => ({ id: `${id}c${i + 1}`, type: 'balance', skill: 's' + (i % 3) })) };
}) }));
const m = id => L.mission(id, FAKE), done = (s, id, r = {}) => L.complete(s, m(id), { wrongs: 0, hints: 0, ...r }, FAKE);
const playAll = (s, r, Z = FAKE) => { let x; const o = []; while ((x = L.next(s, Z))) { o.push(L.complete(s, x, { wrongs: 0, hints: 0, ...(typeof r === 'function' ? r(x) : r) }, Z)); if (o.length > 40) throw new Error('tidak tamat'); } return o; };

test('bintang ikut prestasi', () => {
  const st = (wrongs, hints, bypassed) => L.stars({ n: 4, wrongs, hints, bypassed });
  A.deepEqual([st(0, 0, 0), st(0, 1, 0), st(0, 2, 0), st(1, 0, 0), st(2, 9, 0), st(3, 0, 0), st(0, 0, 1), st(5, 0, 2)], [3, 3, 2, 2, 2, 1, 2, 1]);
});
test('ganjaran naik ikut ketepatan dan kesukaran; bypass tiada XP', () => {
  const r = (id, w, b = 0) => L.rewards(m(id), { n: 4, wrongs: w, hints: 0, bypassed: b });
  A.ok(r('z1m1', 0).xp > r('z1m1', 1).xp && r('z1m1', 1).xp > r('z1m1', 2).xp && r('z1m1', 2).xp > r('z1m1', 4).xp);
  A.ok(r('z5m1', 0).xp > r('z3m1', 0).xp && r('z3m1', 0).xp > r('z1m1', 0).xp && r('z5m1', 0).coins > r('z1m1', 0).coins);
  A.deepEqual(r('z1m1', 0, 4), { xp: 0, coins: 0 }); A.ok(r('z1m1', 0, 1).xp < r('z1m1', 0).xp);
});
test('level: ambang menaik dan 7 pangkat tepat', () => {
  A.deepEqual(L.RANKS.map(r => r.name), ['Rookie', 'Script Kiddie', 'Code Breaker', 'System Hacker', 'Elite Hacker', 'Master Hacker', 'Nexus Legend']);
  for (let i = 1; i <= 7; i++) { A.equal(L.levelOf(L.xpForLevel(i)).level, i); if (i > 1) A.equal(L.levelOf(L.xpForLevel(i) - 1).level, i - 1); }
  A.equal(L.levelOf(1e8).pct, 1); A.equal(L.levelOf(NaN).level, 1);
});
for (const [nm, Z] of [['sintetik', FAKE], ['sebenar', AH.content && AH.content.zones]]) test('simulasi level, kandungan ' + nm, { skip: !Z }, () => {
  const run = r => { const s = L.newState(); playAll(s, r, Z); return s; };
  const ok = run({ wrongs: 2, hints: 1 }), best = run({}), weak = run({ wrongs: 5, hints: 6 });
  console.log(nm, 'XP lemah/sederhana/cemerlang', weak.xp, ok.xp, best.xp, 'coins', weak.coins, ok.coins, best.coins);
  A.equal(ok.level, 6); A.equal(best.level, 7); A.ok(weak.level >= 4 && weak.level <= 6);
  L.list(Z).forEach(x => L.complete(ok, x, { wrongs: 0, hints: 0 }, Z)); A.equal(ok.level, 7, 'naikkan semua ke 3 bintang mencapai 7'); A.equal(L.starsTotal(ok, Z), 90);
  A.ok(ok.ach.algebra_master && ok.ach.boss_slayer);
});
test('buka misi berturutan dan zon selepas boss', () => {
  const s = L.newState(); A.equal(L.next(s, FAKE).id, 'z1m1'); A.ok(!L.unlocked(s, 'z1m2', FAKE) && !L.unlocked(s, 'z2m1', FAKE));
  ['z1m1', 'z1m2', 'z1m3', 'z1m4', 'z1m5'].forEach(i => { A.ok(L.unlocked(s, i, FAKE)); done(s, i); });
  A.ok(!L.zoneOpen(s, 2)); const r = done(s, 'z1b'); A.equal(r.zoneOpened, 2); A.ok(L.unlocked(s, 'z2m1', FAKE) && !L.unlocked(s, 'z2m2', FAKE)); A.equal(done(s, 'z1b').zoneOpened, null);
});
test('ulangan: ganjaran kurang kecuali bintang naik; bintang tidak turun', () => {
  const s = L.newState(), a = done(s, 'z1m1', { wrongs: 2 }), b = done(s, 'z1m1', { wrongs: 2 }); A.ok(b.xp < a.xp * 0.3 && !b.improved);
  const c = done(s, 'z1m1'); A.ok(c.improved && c.xp > a.xp); done(s, 'z1m1', { wrongs: 9 }); A.equal(s.missions.z1m1.stars, 3); A.equal(s.missions.z1m1.plays, 4);
});
test('XP Booster: 2x untuk satu misi sahaja', () => {
  const s = L.newState(), t = L.newState(); A.equal(L.use(s, 'xp_booster'), false); s.inv.xp_booster = 2; A.ok(L.use(s, 'xp_booster')); A.equal(L.use(s, 'xp_booster'), false, 'tidak boleh dua kali'); A.equal(s.inv.xp_booster, 1);
  A.equal(done(s, 'z1m1').xp, 2 * done(t, 'z1m1').xp); A.equal(s.boost, false); A.equal(done(s, 'z1m2').xp, done(t, 'z1m2').xp);
});
test('hadiah boss dan zon 3 bintang diberi sekali', () => {
  const s = L.newState(), o = playAll(s, {}); A.ok(o.find(x => x.mission === 'z1b').items.includes('firewall_bypass')); A.ok(s.skins.includes('royal'));
  const inv = JSON.stringify(s.inv), again = done(s, 'z1b'); A.deepEqual(again.items, []); A.equal(JSON.stringify(s.inv), inv); A.equal(o[o.length - 1].ending, true);
});
test('achievement: syarat setiap satu', () => {
  A.deepEqual(L.ACH.map(a => a.name), ['First Breach', 'Perfect Equation', 'Zero Mistake', 'Firewall Breaker', 'Boss Slayer', 'Algebra Master']);
  const s = L.newState(); A.deepEqual(done(s, 'z1m1', { wrongs: 1 }).ach.map(a => a.id), ['first_breach']); A.deepEqual(done(s, 'z1m2', { bypassed: 1 }).ach, []); A.deepEqual(done(s, 'z1m2').ach.map(a => a.id), ['zero_mistake']);
  FAKE[0].missions[0].challenges.concat(FAKE[0].missions[1].challenges[0]).forEach(c => L.recordSolved(s, c, { wrongs: 0, hintsUsed: 0, ms: 5 })); A.deepEqual(done(s, 'z1m3', { wrongs: 1 }).ach.map(a => a.id), ['perfect_equation']);
  const c = s.coins, r = done(s, 'z1b', { wrongs: 1 }); A.deepEqual(r.ach.map(a => a.id), ['firewall_breaker']); A.equal(s.coins, c + r.coins + 40);
});
test('hint: harga dan percuma selepas 3 kesilapan', () => { A.deepEqual([1, 2, 3].map(n => L.hintCost(n, 0)), [0, 10, 15]); A.equal(L.hintCost(2, 3), 0); A.equal(L.hintCost(3, 3), 15); A.equal(L.hintCost(3, 6), 0); });
test('beli: cukup, tidak cukup, skin sekali', () => {
  const s = L.newState(); s.coins = 25; A.ok(L.buy(s, 'hint_booster')); A.equal(s.coins, 0); A.equal(s.inv.hint_booster, 2); A.equal(L.buy(s, 'hint_booster'), false); A.equal(L.buy(s, 'tiada'), false);
  s.coins = 5000; A.ok(L.buy(s, 'skin_ghost')); A.equal(L.buy(s, 'skin_ghost'), false); A.ok(L.equip(s, 'ghost')); A.equal(L.equip(s, 'inferno'), false);
});
test('rekod kemahiran dan cadangan latihan', () => {
  const s = L.newState(), c = FAKE[0].missions[0].challenges; done(s, 'z1m1'); L.recordWrong(s, c[1]); L.recordWrong(s, c[1]); A.equal(L.streak(s, c[1]), 2);
  c.forEach(x => L.recordSolved(s, x, { wrongs: 0, hintsUsed: 0, ms: 1 })); A.equal(L.streak(s, c[1]), 0); const k = L.skillStats(s); A.equal(k[0].key, 's1'); A.equal(k[0].acc, 33); A.equal(L.suggest(s, FAKE).skill, 's1');
});
test('nama kod', () => {
  A.ok(L.cleanName('  Zero_X ').ok); A.equal(L.cleanName('a  b').name, 'a b'); A.ok(L.cleanName('Aïsyah').ok);
  ['', 'a', ' ', 'abcdefghijklmno', '<b>x</b>', '..', '😀😀', null].forEach(x => A.equal(L.cleanName(x).ok, false, String(x)));
});
test('migrate: rosak, separa, jahat', () => {
  for (const x of [null, undefined, '', '{', '[]', '5', 'null', [], 7, { v: 99 }, { missions: 'x', inv: [], stats: 3, zones: {}, audio: null }]) { const s = L.migrate(x); A.equal(s.xp, 0); A.deepEqual(s.zones, [1]); A.equal(s.skin, 'default'); A.equal(s.coins, 40); }
  const s = L.migrate({ name: '<img>', xp: -5, coins: 'abc', missions: { z1m1: { stars: 9 }, z9m9: { stars: 3 }, z1b: { stars: 2 }, __proto__x: 1, z1m2: null }, zones: [1, 7, 'a', 3], inv: { hint_booster: -2, x: 4 }, skins: ['tipu', 'ghost'], skin: 'inferno', audio: { sfx: false } });
  A.equal(s.name, ''); A.equal(s.xp, 0); A.equal(s.coins, 40); A.deepEqual(Object.keys(s.missions), ['z1m1', 'z1b']); A.equal(s.missions.z1m1.stars, 3); A.deepEqual(s.zones, [1, 2, 3]); A.equal(s.inv.hint_booster, 0); A.equal(s.inv.x, undefined); A.deepEqual(s.skins, ['default', 'ghost']); A.equal(s.skin, 'default'); A.equal(s.audio.sfx, false);
});
test('migrate: bulat pergi balik tanpa kehilangan', () => { const s = L.newState(); s.name = 'Zero'; FAKE[0].missions[0].challenges.forEach(c => L.recordSolved(s, c, { wrongs: 0, hintsUsed: 0, ms: 5 })); playAll(s, {}); s.seen.mech.balance = 1; A.deepEqual(L.migrate(JSON.stringify(s)), s); });
test('store: sandaran memori apabila localStorage melontar', () => {
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('SecurityError'); } });
  const s = AH.store.load(); A.ok(AH.store.blocked); s.name = 'Memori'; A.equal(AH.store.save(s), false); A.equal(AH.store.load().name, 'Memori'); AH.store.clear(); A.equal(AH.store.load().name, '');
});
