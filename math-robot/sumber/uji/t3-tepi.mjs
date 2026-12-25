// Kes tepi: peranti 30fps (iOS mod kuasa rendah) -> resolusi; jeda sangat lama; dt melampau; mati serentak menang.
import { mula } from './t3-lib.mjs';
const { hal, tutup } = await mula(); const S = { buka: 5, sudahTutorial: true, bunyi: false, kualiti: 'rendah' };
{ // rAF dihadkan 30fps, kerja sebenar ringan
  const ctx = { viewport: { width: 160, height: 90 }, deviceScaleFactor: 3 };
  const p = await hal({ sim: S, ctx, hidup: true }); // garis dasar
  const pr = q => q.evaluate(() => [__game.renderer.getPixelRatio(), performance.now() | 0]); console.log('60fps biasa', await pr(p)); await p.waitForTimeout(8000); console.log(await pr(p)); await p.context().close();
  const o = { sim: S, ctx, hidup: true }; const q = await hal(o); await q.context().addInitScript(() => { const r = window.requestAnimationFrame.bind(window); let n = 0; window.requestAnimationFrame = f => r(function a(t) { (n++ % 2) ? f(t) : r(a); }); });
  await q.reload(); await q.waitForFunction(() => window.sedia === true); console.log('30fps mula', await pr(q)); await q.waitForTimeout(9000); console.log('30fps akhir', await pr(q)); await q.context().close(); }
{ const p = await hal({ sim: S }); console.log('mati ketika menang', await p.evaluate(() => { const g = __game, { G } = g, h = []; g.mulaArena(1); for (let n = 0; n < 100; n++) g.langkah(.033); G.gel = 2; for (const m of [...G.musuhan.senarai]) G.musuhan.cederakan(m, 9999); G.menunggu = 0; g.langkah(.033); G.musuhan.padaKena(9999, {}); for (let n = 0; n < 300; n++) { g.langkah(.033); if (h.at(-1) !== G.mod) h.push(G.mod); } return h; }));
  console.log('energy 0 menang', await p.evaluate(() => { const g = __game, { G } = g; __benih(3); g.mulaArena(3); let t = 0; for (; t < 900 && G.mod === 'main'; t += .033) { G.hp = 100; G.energy = 0; const e = G.musuhan.senarai[0]; if (e) T.arah(e.pos.x - G.badan.pos.x, e.pos.z - G.badan.pos.z); if (G.soalan) T.tap('Digit' + (G.soalan.betul + 1)); g.langkah(.033); } T.henti(); return [G.mod, t | 0, G.betul]; })); console.log(p.ralat); }
await tutup();
