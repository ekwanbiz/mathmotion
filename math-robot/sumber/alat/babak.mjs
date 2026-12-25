// Tangkap babak permainan sebenar: node alat/babak.mjs <folder> <lebar> <tinggi> [sentuh]
import { pelayan } from './pelayan.mjs'; import { buka } from './pelayar.mjs';
const [, , dir, w, h, sentuh] = process.argv;
const s = await pelayan(), b = await buka();
const c = await b.newContext({ viewport: { width: +w, height: +h }, hasTouch: !!sentuh, isMobile: !!sentuh });
const p = await c.newPage(); p.on('pageerror', e => console.log('RALAT', e.message)); p.on('console', m => m.type() === 'error' && console.log(m.text()));
await p.goto(s.url + 'index.html?ujian=1'); await p.waitForFunction('window.sedia===true');
const g = async n => { await p.evaluate(() => __game.lukis()); await p.waitForTimeout(350); await p.screenshot({ path: `${dir}/${w}-${n}.png` }); };
await p.evaluate(() => __game.langkah(.033, 20)); await g('menu');
for (let i = 0; i < 5; i++) {
  await p.evaluate(i => { __game.data.buka = 5; __game.mulaArena(i); if (i === 4) { __game.G.gel = 0; __game.G.menunggu = 99; } __game.langkah(.033, 45); }, i);
  await p.evaluate(() => { const G = __game.G; for (let n = 0; n < 500 && !G.soalan; n++) { const m = G.musuhan.senarai[0]; if (m) { const d = m.pos.clone().sub(G.badan.pos); d.y = 0; d.normalize(); G.badan.pos.addScaledVector(d, .2); G.yaw = Math.atan2(d.x, d.z); } __game.langkah(.033); } __game.langkah(.033, 75); });
  await g('a' + i + '-soal');
  await p.evaluate(() => { __game.jawab(__game.G.soalan?.betul); __game.langkah(.033, 7); }); await g('a' + i + '-tembak');
  if (i === 0) {
    await p.evaluate(() => { const G = __game.G; for (let n = 0; n < 9000 && !G.tamat; n++) { G.hp = 80; const m = G.musuhan.senarai[0]; if (m && !G.soalan) { const d = m.pos.clone().sub(G.badan.pos); d.y = 0; d.normalize(); G.badan.pos.addScaledVector(d, .1); } if (G.soalan && G.kunci <= 0) __game.jawab(G.soalan.betul); __game.langkah(.033); } __game.langkah(.033, 110); });
    await g('menang');
  }
}
await b.close(); s.tutup();
