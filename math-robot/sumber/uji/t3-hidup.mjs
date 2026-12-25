import { mula } from './t3-lib.mjs';
const { hal, tutup } = await mula();
for (const K of ['tinggi', 'rendah']) {
  const p = await hal({ hidup: true, sim: { buka: 5, sudahTutorial: true, bunyi: false, kualiti: K }, ctx: { viewport: { width: 640, height: 360 } } });
  const st = () => p.evaluate(() => ({ t: +performance.now().toFixed(0), mod: __game.G.mod, pr: __game.renderer.getPixelRatio(), kan: [document.getElementById('kanvas').width, document.getElementById('kanvas').height], css: [document.getElementById('kanvas').clientWidth, document.getElementById('kanvas').clientHeight], frame: __game.renderer.info.render.frame, pos: __game.G.badan.pos.toArray().map(v => +v.toFixed(2)), gel: __game.G.gel }));
  console.log(K, JSON.stringify(await st())); await p.evaluate(() => __game.mulaArena(3)); await p.keyboard.down('w'); await p.waitForTimeout(12000); await p.keyboard.up('w');
  console.log(K, JSON.stringify(await st()));
  await p.screenshot({ path: `uji/t3-hidup-${K}.png`, timeout: 60000 });
  // jeda panjang rAF (tab kembali)
  await p.evaluate(() => { const a = performance.now(); while (performance.now() - a < 4000); }); const a = await st(); await p.waitForTimeout(1500); console.log(K, 'selepas beku 4s', JSON.stringify(a), JSON.stringify(await st()));
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); console.log('tersembunyi ->', (await st()).mod);
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); console.log('kembali ->', (await st()).mod);
  console.log(p.ralat.slice(0, 3)); await p.context().close();
}
await tutup();
