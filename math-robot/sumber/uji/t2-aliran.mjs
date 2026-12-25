import { hal, st, klik, jalan, tunggu, ok, tamat, D, sedia, soal, b, s, url } from './t2-lib.mjs';
const V = { viewport: { width: 640, height: 400 } }, PL = '.s-menu button:has-text("PLAY")';
const tab = (p, h) => p.evaluate(h => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); document.dispatchEvent(new Event('visibilitychange')); }, h);
// --- jeda
let p = await hal({ data: D({ coins: 10 }), ...V }); await klik(p, PL); await jalan(p, 60);
for (const k of ['Escape', 'p']) { await p.keyboard.press(k); const a = (await st(p)).mod; await p.keyboard.press(k); ok(`${k} jeda/sambung`, a === 'jeda' && (await st(p)).mod === 'main'); }
await tab(p, true); let g = await st(p); ok('tab tersembunyi menjeda', g.mod === 'jeda'); await tab(p, false); ok('kekal jeda bila kembali', (await st(p)).mod === 'jeda');
await tab(p, true); g = await st(p); ok('sudah dijeda, kemudian tab tersembunyi: KEKAL jeda', g.mod === 'jeda' && g.skrin === 'jeda', g.mod + '/' + g.skrin); await tab(p, false);
if ((await st(p)).mod === 'main') await p.keyboard.press('p');
// tab tersembunyi sebenar: buka tab lain
await tunggu(p); 
// --- syiling: kutip, jeda, menu
await klik(p, '.s-jeda .kuning'); 
const kutip = () => p.evaluate(() => { const g = window.__game, G = g.G; const c = g.data.coins; G.kutipan.syiling(G.badan.pos, 7); for (let i = 0; i < 90; i++) { G.hp = 100; g.langkah(.033); } return [c, g.data.coins, G.syiling]; });
let c = await kutip(); ok('syiling dikutip, HUD sama', c[1] === c[0] + 7 && await p.locator('.kanan .angka b').nth(1).textContent() === String(c[1]), c);
await p.keyboard.press('Escape'); await klik(p, '.s-jeda button:has-text("MENU")'); g = await st(p); ok('keluar ke menu: syiling sekali, disimpan', g.data.coins === c[1] && g.ls.coins === c[1] && g.skrin === 'menu' && await p.locator('.s-menu .duit b').textContent() === String(c[1]));
await klik(p, PL); await jalan(p, 60); await kutip(); const pre = await st(p); await p.keyboard.press('p'); await klik(p, '.s-jeda button:has-text("ULANG")'); g = await st(p); ok('ULANG: bersih, syiling kekal', g.mod === 'main' && g.score === 0 && g.syiling === 0 && g.hp === 100 && g.gel === -1 && g.data.coins === pre.data.coins, JSON.stringify([g.score, g.syiling, g.hp, g.gel, g.data.coins]));
await jalan(p, 60); c = await kutip(); await p.reload(); await sedia(p); g = await st(p); ok('muat semula di tengah pertarungan: syiling tersimpan', g.data.coins === c[1] && g.skrin === 'menu', [c[1], g.data.coins]);
// --- Space tidak menekan butang
await klik(p, PL); await soal(p); const sc = await st(p);
await p.locator('.jw').nth(sc.soalan.betul).click(); await jalan(p, 60); const f = (await st(p)).fokus; await soal(p); await p.evaluate(() => { window.__game.G.badan.diTanah = true; });
let q = await st(p); await p.keyboard.press('Space'); g = await st(p); ok('Space selepas klik jawapan tidak menjawab', g.combo === q.combo && g.mod === 'main', 'fokus=' + f);
await p.keyboard.press('Enter'); g = await st(p); console.log('INFO Enter selepas klik jawapan: combo', q.combo, '->', g.combo, 'fokus', g.fokus);
await jalan(p, 60); await p.locator('.b-jeda').click(); await klik(p, '.s-jeda .kuning'); await p.keyboard.press('Space'); await jalan(p, 5); g = await st(p); ok('Space selepas SAMBUNG melompat', g.mod === 'main' && g.y > .5, g.mod + ' y=' + g.y.toFixed(2));
// --- tamat: Space ditekan berulang semasa mati
await p.evaluate(() => { const g = window.__game, G = g.G; G.badan.diTanah = true; });
await soal(p); await p.evaluate(() => { const g = window.__game, G = g.G; G.hp = 1; g.jawab((G.soalan.betul + 1) % 3); }); for (let i = 0; i < 5; i++) await jalan(p, 25); g = await st(p); ok('kalah', g.mod === 'kalah' && g.skrin === 'kalah', g.fokus);
await tunggu(p); await p.keyboard.press('Space'); g = await st(p); console.log('INFO Space pada skrin kalah ->', g.mod);
ok('tiada ralat', !p.ralat.length, p.ralat[0] || ''); await p.context().close();
// --- papan kekunci sahaja
p = await hal({ data: D({ buka: 2, coins: 40 }), ...V }); await tunggu(p); const jejak = [];
for (let i = 0; i < 12; i++) { await p.keyboard.press('Tab'); jejak.push(await p.evaluate(() => { const a = document.activeElement; return (a.innerText?.trim() || a.getAttribute('aria-label') || a.tagName).replace(/\s+/g, ' ').slice(0, 24); })); } console.log('INFO Tab menu:', jejak.join(' > '));
await p.evaluate(() => document.querySelector('.s-menu .kuning').focus()); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); g = await st(p); ok('Enter buka UPGRADE', g.skrin === 'taraf', g.fokus); await tunggu(p); await p.keyboard.press('Enter'); g = await st(p); ok('Enter beli', g.data.taraf.laser === 1 && g.data.coins === 10, g.fokus);
await p.keyboard.press('Escape'); console.log('INFO fokus selepas Esc:', (await st(p)).fokus.replace(/\s+/g, ' ')); await tunggu(p); await p.keyboard.press('Enter'); g = await st(p); ok('Enter PLAY (arena tertinggi dibuka)', g.mod === 'main' && g.idx === 1); await tunggu(p); await p.keyboard.press('Tab'); const ft = (await st(p)).fokus; await p.keyboard.press('Space'); ok('Tab + Space dalam permainan tidak menekan butang', (await st(p)).mod === 'main', ft);
await tamat();
