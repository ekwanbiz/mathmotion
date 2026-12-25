import { mula } from './t3-lib.mjs';
const { hal, tutup } = await mula(); const S = { buka: 5, sudahTutorial: true, bunyi: false, kualiti: 'rendah' };
for (const sela of [1, 2]) { const p = await hal({ sim: S, ctx: { viewport: { width: 160, height: 90 }, deviceScaleFactor: 3 }, hidup: true });
  await p.context().addInitScript(s => { const r = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = f => { let k = 0; return r(function a(t) { ++k < s ? r(a) : f(t); }); }; }, sela);
  await p.reload(); await p.waitForFunction(() => window.sedia === true);
  // lukisan dimatikan: CPU/GPU tidak terbeban, hanya kadar rAF berbeza
  const r = await p.evaluate(async () => { const g = __game; g.renderer.render = () => {}; const a = g.renderer.getPixelRatio(); let n = 0, t0 = performance.now(); await new Promise(ok => { (function f() { n++; performance.now() - t0 > 11000 ? ok() : requestAnimationFrame(f); })(); }); return { mula: a, akhir: g.renderer.getPixelRatio(), fps: Math.round(n / 11) }; });
  console.log('rAF /' + sela, JSON.stringify(r)); await p.context().close(); }
const p = await hal({ sim: S }); console.log('balas selepas mati', await p.evaluate(() => { const g = __game, { G } = g; g.mulaArena(0); for (let n = 0; n < 80; n++) g.langkah(.033); const m = G.musuhan.senarai[0], h = G.hp; G.kebal = 9; G.musuhan.balas(m); g.langkah(.05); g.langkah(.05); g.langkah(.05); G.musuhan.cederakan(m, 999); const mati = m.mati; for (let n = 0; n < 5; n++) g.langkah(.05); return { mati, sebelum: h, selepas: G.hp }; }));
await tutup();
