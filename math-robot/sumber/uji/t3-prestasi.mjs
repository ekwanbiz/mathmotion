import { mula } from './t3-lib.mjs';
const { hal, tutup } = await mula();
for (const K of ['rendah', 'tinggi']) {
  const p = await hal({ sim: { buka: 5, sudahTutorial: true, bunyi: false, kualiti: K }, ctx: { viewport: { width: 240, height: 135 } } });
  const cdp = await p.context().newCDPSession(p);
  for (let i = 0; i < 5; i++) {
    const r = await p.evaluate(i => { const g = __game, { G } = g, R = g.renderer; __benih(i + 1); R.info.autoReset = false; const x = performance.now(); g.mulaArena(i); g.lukis(); const muat = performance.now() - x;
      const o = { muat: Math.round(muat), draw: 0, tri: 0, sumD: 0, nD: 0 }, ms = [];
      for (let n = 0; n < 4000 && G.mod === 'main'; n++) { G.hp = 100; const e = G.musuhan.senarai[0]; if (e) T.arah(e.pos.x - G.badan.pos.x, e.pos.z - G.badan.pos.z); if (n % 25 === 0 && G.soalan) T.tap('Digit' + (G.soalan.betul + 1)); if (n % 15 === 7) T.tap('KeyJ'), G.energy = 100;
        const a = performance.now(); g.langkah(.033); ms.push(performance.now() - a);
        if (n % 12 === 0) { R.info.reset(); g.lukis(); const c = R.info.render; o.sumD += c.calls; o.nD++; if (c.calls > o.draw) { o.draw = c.calls; o.w = `gel${G.gel + 1}`; } o.tri = Math.max(o.tri, c.triangles); } }
      T.henti(); ms.sort((a, b) => a - b); return { ...o, purataDraw: Math.round(o.sumD / o.nD), sumD: undefined, msPurata: +(ms.reduce((a, b) => a + b) / ms.length).toFixed(3), p99: +ms[Math.floor(ms.length * .99)].toFixed(2), maks: +ms.at(-1).toFixed(1) }; }, i);
    // peruntukan: heap bertambah antara GC, tanpa lukis
    await p.evaluate(i => { __game.mulaArena(i); __game.langkah(.033, 120); }, i);
    await cdp.send('HeapProfiler.enable'); await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.startSampling', { samplingInterval: 2048, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true });
    await p.evaluate(() => { for (let n = 0; n < 600; n++) { __game.G.hp = 100; __game.langkah(.016); } });
    const { profile } = await cdp.send('HeapProfiler.stopSampling'); const f = {}; let tot = 0; (function j(n) { tot += n.selfSize; const k = n.callFrame.functionName + '@' + n.callFrame.url.split('/').pop() + ':' + n.callFrame.lineNumber; f[k] = (f[k] || 0) + n.selfSize; n.children.forEach(j); })(profile.head);
    console.log(K, i + 1, JSON.stringify(r), 'KB/bingkai', (tot / 600 / 1024).toFixed(2), Object.entries(f).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => k + '=' + (v / 600 | 0) + 'B').join(' '));
  }
  console.log(p.ralat); await p.context().close();
}
await tutup();
