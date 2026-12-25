import { mula } from './t3-lib.mjs';
const { hal, tutup } = await mula(); const K = process.argv[2] || 'tinggi', PUS = +(process.argv[3] || 5);
const p = await hal({ sim: { buka: 5, sudahTutorial: true, bunyi: false, kualiti: K }, ctx: { viewport: { width: 240, height: 135 } } });
const cdp = await p.context().newCDPSession(p); await cdp.send('HeapProfiler.enable');
const t0 = Date.now();
for (let r = 0; r <= PUS && Date.now() - t0 < 100000; r++) {
  const j = r === 0 ? null : await p.evaluate(r => { const g = __game, { G } = g; __benih(r); let w = 0;
    for (let i = 0; i < 5; i++) { g.mulaArena(i); g.lukis(); for (let n = 0; n < 1800 && G.mod === 'main'; n++) { G.hp = 100; const e = G.musuhan.senarai[0]; if (e) T.arah(e.pos.x - G.badan.pos.x, e.pos.z - G.badan.pos.z); if (n % 25 === 0 && G.soalan) T.tap('Digit' + (G.soalan.betul + 1)); if (n % 40 === 7) T.tap('KeyJ'); g.langkah(.05); if (n % 60 === 0) g.lukis(); } g.lukis(); w += G.gel + 1; } T.henti(); return w; }, r);
  await p.waitForTimeout(1800);
  await p.evaluate(() => { __game.mulaArena(0); for (let n = 0; n < 60; n++) __game.langkah(.05); __game.lukis(); }); await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.collectGarbage');
  const h = await cdp.send('Runtime.getHeapUsage');
  console.log(K, 'pusingan', r, 'gelombang', j, JSON.stringify(await p.evaluate(() => { const g = __game; let n = 0; g.scene.traverse(() => n++); return { geo: g.renderer.info.memory.geometries, tex: g.renderer.info.memory.textures, prog: g.renderer.info.programs.length, anak: g.scene.children.length, objek: n, dom: document.querySelectorAll('*').length }; })), 'heapMB', (h.usedSize / 1048576).toFixed(2));
}
console.log(p.ralat, ((Date.now() - t0) / 1000).toFixed(0) + 's'); await tutup();
