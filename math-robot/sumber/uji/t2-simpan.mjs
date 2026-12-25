import { hal, st, klik, jalan, tunggu, ok, tamat, D, sedia, soal, b, s } from './t2-lib.mjs';
import * as P from '../js/peraturan.js'; import { ARENA, MUSUH } from '../js/config.js';
import { pathToFileURL } from 'node:url';
const V = { viewport: { width: 640, height: 400 } }, PL = '.s-menu button:has-text("PLAY")';
// reload bersih di tengah pertarungan
const kutip = p => p.evaluate(() => { const g = window.__game, G = g.G; G.kutipan.syiling(G.badan.pos, 7); for (let i = 0; i < 90; i++) { G.hp = 100; g.langkah(.033); } return g.data.coins; });
let p = await hal({ data: D({ coins: 10 }), ...V }); await klik(p, PL); await jalan(p, 60); let c = await kutip(p); await p.reload(); await sedia(p); let g = await st(p); ok('reload tengah pertarungan simpan syiling', g.data.coins === c, [c, g.data.coins]);
// pertukaran tab sebenar semasa jeda
await klik(p, PL); await jalan(p, 60); await p.keyboard.press('p'); await p.evaluate(() => { window.__v = []; document.addEventListener('visibilitychange', () => window.__v.push([document.visibilityState, window.__game.G.mod])); }); await p.reload(); await sedia(p);
// rosak
for (const [n, d] of [['bukan JSON', '{oops'], ['null', 'null'], ['tatasusunan', '[1,2]'], ['nilai pelik', JSON.stringify({ coins: -5, taraf: { laser: 99, armor: 'x', laju: 2.7 }, buka: 77, bintang: 'zz', kualiti: 'ultra', bunyi: 0 })], ['coins 1e99', '{"coins":1e99,"buka":3,"bintang":[9,-1,null]}']]) {
  const q = await hal({ data: d, ...V }); g = await st(q); await klik(q, PL); await jalan(q, 3); const h = await st(q); ok('data rosak: ' + n, !q.ralat.length && h.mod === 'main', JSON.stringify(g.data)); await q.context().close(); }
for (const [n, f] of [['getter melempar', () => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('x', 'SecurityError'); } })], ['kuota penuh', () => { Storage.prototype.setItem = () => { throw new DOMException('q', 'QuotaExceededError'); }; }]]) {
  const q = await hal(V, f); await klik(q, '.tetapan .kotak'); await klik(q, PL); await jalan(q, 60); await kutip(q); await q.keyboard.press('Escape'); await klik(q, '.s-jeda button:has-text("MENU")'); ok('localStorage disekat: ' + n, !q.ralat.length && (await st(q)).data.coins === 7, q.ralat[0] || ''); await q.context().close(); }
// tutorial kali pertama sahaja
p = await hal(V); const tun = () => p.locator('.petunjuk').evaluate(e => e.hidden ? null : e.textContent); await klik(p, PL); await jalan(p, 5); const t1 = await tun(); await p.keyboard.down('w'); await jalan(p, 40); await p.keyboard.up('w'); const t2 = await tun(); await soal(p); await jalan(p, 2); const t3 = await tun(); await p.keyboard.press('1'); await jalan(p, 5); const t4 = await tun(); ok('petunjuk 3 langkah kemudian hilang', t1?.includes('W A S D') && t2?.includes('Dekati') && t3?.includes('1, 2, 3') && t4 === null, [t1, t2, t3, t4].join(' | '));
await p.reload(); await sedia(p); await klik(p, PL); await jalan(p, 30); ok('petunjuk tidak berulang selepas reload', await tun() === null && (await st(p)).data.sudahTutorial);
// HUD vs keadaan, combo, sepanduk, toast
await tunggu(p, 100); await jalan(p, 30); ok('sepanduk gelombang', (await p.locator('.gelombang b').textContent()) === 'Gelombang 1' && await p.locator('.gp i').count() === 3 && await p.locator('.gp .ada').count() === 1 && !(await p.locator('.gelombang').isHidden()));
let bad = []; for (let i = 0; i < 9; i++) { if (!await soal(p)) break; await p.evaluate(() => { const g = window.__game; g.G.hp = Math.max(g.G.hp, 50); g.G.energy = 60; const m = g.G.sasaran; m.hp = m.hpMaks = 9999; }); const q = await st(p); await p.locator('.jw').nth(q.soalan.betul).click(); await jalan(p, 12); const h = await st(p), d = await p.evaluate(() => { const t = s => { const e = document.querySelector(s); return e.closest('[hidden]') ? null : e.textContent; }; return { hp: t('.b-hp .n'), en: t('.b-en .n'), sc: t('.skor b'), co: t('.combo b'), bar: +document.querySelector('.b-hp .isi-b').style.transform.slice(7, -1), m: t('.sasaran .n'), mh: Math.ceil(window.__game.G.sasaran.hp) }; });
  if (d.hp != Math.ceil(h.hp) || d.en != Math.ceil(h.energy) || d.sc !== h.score.toLocaleString('en') || d.co !== (h.combo > 1 ? 'x' + h.combo : null) || Math.abs(d.bar - h.hp / 100) > .01 || d.m != d.mh) bad.push(JSON.stringify([d, h.hp, h.energy, h.score, h.combo])); }
ok('HUD = keadaan 9 jawapan', !bad.length, bad.join(' ')); console.log('INFO combo akhir', (await st(p)).combo, 'score', (await st(p)).score);
await p.evaluate(() => { window.__game.G.energy = 1; }); await p.mouse.move(320, 330); await p.mouse.down(); await jalan(p, 1); await p.mouse.up(); ok('toast energy habis', (await p.locator('.pesan').textContent()).includes('Energy habis') && await p.locator('.pesan').isVisible()); await tunggu(p, 1100); ok('toast hilang', !await p.locator('.pesan').isVisible());
ok('tiada ralat', !p.ralat.length, p.ralat[0] || ''); await p.context().close();
// rupa taraf
p = await hal({ data: D(), ...V, viewport: { width: 900, height: 560 } }); const tl = () => p.evaluate(() => { let s = []; window.__game.robot.group.traverse(o => { if (o.isBone) s.push(+(o.scale.x + o.scale.y + o.scale.z).toFixed(2)); }); return s; });
for (const k of ['laser', 'armor', 'tenaga', 'laju']) { const L = []; for (let t = 0; t <= 5; t++) { await p.evaluate(([k, t]) => { const g = window.__game; g.robot.setTaraf({ laser: 0, armor: 0, tenaga: 0, laju: 0, [k]: t }); g.langkah(.033, 60); }, [k, t]); L.push((await tl()).reduce((a, b) => a + b, 0).toFixed(2)); } console.log('INFO skala tulang', k, L.join(' ')); }
for (const t of [0, 5]) { await p.evaluate(t => { const g = window.__game; g.robot.setTaraf({ laser: t, armor: t, tenaga: t, laju: t }); g.langkah(.033, 60); g.lukis(); }, t); await p.screenshot({ path: `uji/t2/rupa${t}.png` }); }
// armor bundar
for (const [i, a] of ARENA.entries()) for (const j of new Set(a.gelombang.flat())) { const n = MUSUH[j].rosak * a.rosak; console.log('INFO armor', i + 1, j, [0, 1, 2, 3, 4, 5].map(t => P.rosakDiterima(n, P.statistik({ armor: t }))).join(' ')); }
await tamat();
