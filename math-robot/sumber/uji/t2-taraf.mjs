import { hal, st, klik, jalan, tunggu, ok, tamat, D, sedia, soal } from './t2-lib.mjs';
import * as P from '../js/peraturan.js'; import { NAIK_TARAF } from '../js/config.js';
const K = ['laser', 'armor', 'tenaga', 'laju'];
let p = await hal({ data: D({ coins: 3000 }) }); await klik(p, '.s-menu button:has-text("ROBOT UPGRADE")');
const val = (k, t) => { const s = P.statistik({ [k]: t }); return { laser: `${s.laser}`, armor: `${Math.round(s.armor * 100)}%`, tenaga: `${s.energyMaks}`, laju: `${Math.round(s.laju * 100)}%` }[k]; };
let coins = 3000, buruk = [];
const rupa = () => p.evaluate(() => { let n = 0, v = 0, s = ''; window.__game.robot.group.traverse(o => { if (o.isMesh) { n++; if (o.visible) v++; } s += [o.visible, o.scale.x.toFixed(2), o.scale.y.toFixed(2), o.scale.z.toFixed(2)].join(); }); return s; });
for (let i = 0; i < 4; i++) for (let t = 0; t <= 5; t++) {
  const k = K[i], r = p.locator('.baris').nth(i), kini = await r.locator('.nilai b').nth(0).textContent(), lps = await r.locator('.lepas').textContent(), hg = await r.locator('.hg b').textContent(), pip = await r.locator('.pip .ada').count(), dt = await p.locator('.s-taraf .duit b').textContent();
  const e = [val(k, t), t < 5 ? val(k, t + 1) : '', t < 5 ? String(NAIK_TARAF[k].kos[t]) : 'MAKS', t, coins.toLocaleString('en')], a = [kini, lps, hg, pip, dt];
  if (e.join('|') !== a.join('|')) buruk.push(`${k}${t}: jangka ${e} dapat ${a}`);
  const r0 = await rupa(); if (t === 0) await tunggu(p); await r.locator('.beli').click({ force: true }); const g = await st(p);
  if (t < 5) coins -= NAIK_TARAF[k].kos[t];
  if (g.data.coins !== coins || g.ls.coins !== coins || g.data.taraf[k] !== Math.min(5, t + 1)) buruk.push(`${k}${t} beli: ${g.data.coins} vs ${coins}`);
  if (t < 5 && (await rupa()) === r0) buruk.push(`${k} ${t}->${t + 1}: rupa robot tidak berubah`);
}
ok('4x6 nilai/harga/syiling/pip/rupa', !buruk.length, buruk.join(' ; '));
// miskin, tepat cukup, dwiklik
p = await hal({ data: D({ coins: 29 }) }); await klik(p, '.s-menu button:has-text("ROBOT UPGRADE")'); await tunggu(p);
await p.locator('.beli').nth(0).click({ force: true }); let g = await st(p); ok('miskin: tidak boleh beli, teks Kurang 1', g.data.coins === 29 && await p.locator('.beli small').nth(0).textContent() === 'Kurang 1');
await p.locator('.beli').nth(2).dblclick(); g = await st(p); ok('dwiklik dengan 29: hanya sekali', g.data.coins === 4 && g.data.taraf.tenaga === 1, JSON.stringify(g.data));
p = await hal({ data: D({ coins: 100 }) }); await klik(p, '.s-menu button:has-text("ROBOT UPGRADE")'); await tunggu(p); await p.locator('.beli').nth(0).dblclick(); g = await st(p); console.log('INFO dwiklik 100 coins ->', g.data.coins, g.data.taraf.laser);
// kesan sebenar
const kesan = async taraf => { const p = await hal({ data: D({ taraf }), viewport: { width: 640, height: 400 } }); await klik(p, '.s-menu button:has-text("PLAY")'); await jalan(p, 60);
  const r = await p.evaluate(() => { const g = window.__game, G = g.G; return { en: G.energy, enTeks: document.querySelector('.b-en .n').textContent }; });
  await p.keyboard.down('Shift'); await p.keyboard.down('d'); r.laju = await p.evaluate(() => { let m = 0; const b = window.__game.G.badan; for (let i = 0; i < 25; i++) { window.__game.langkah(.033); m = Math.max(m, Math.hypot(b.vel.x, b.vel.z)); } return +m.toFixed(2); }); await p.keyboard.up('d'); await p.keyboard.up('Shift');
  await soal(p); r.dmg = await p.evaluate(() => { const g = window.__game, m = g.G.sasaran, h = m.hp; g.jawab(g.G.soalan.betul); g.langkah(.033, 9); return h - m.hp; });
  await soal(p); r.kena = await p.evaluate(() => { const g = window.__game, G = g.G, m = G.sasaran; G.hp = 100; G.kebal = 0; m.rosak = 20; g.jawab((G.soalan.betul + 1) % 3); let h; for (let i = 0; i < 60 && G.hp === 100; i++) g.langkah(.033); return 100 - G.hp; }); await p.context().close(); return r; };
for (const t of [0, 3, 5]) { const T = { laser: t, armor: t, tenaga: t, laju: t }, s = P.statistik(T), r = await kesan(T); console.log(JSON.stringify(r), 'jangka laser', s.laser, 'en', s.energyMaks, 'laju', 8.6 * s.laju, 'kena(20)', P.rosakDiterima(20, s)); ok(`kesan taraf ${t} dalam pertempuran`, r.dmg === s.laser && r.en === s.energyMaks && r.enTeks === String(s.energyMaks) && Math.abs(r.laju - 8.6 * s.laju) < .15); }
await tamat();
