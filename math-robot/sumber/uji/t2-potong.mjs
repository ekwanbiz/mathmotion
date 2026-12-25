import { hal, D, tunggu, tamat } from './t2-lib.mjs';
const p = await hal({ data: D() });
for (const [W, H] of [[1280, 720], [1024, 768], [960, 600], [900, 560], [844, 390], [740, 360], [667, 375], [360, 640], [320, 568]]) { await p.setViewportSize({ width: W, height: H }); await tunggu(p, 500); console.log(W, H, JSON.stringify(await p.evaluate(() => [innerWidth, innerHeight, ...[...document.querySelectorAll('.s-menu .pilih>.plat')].slice(1).map(e => { const q = e.getBoundingClientRect(), a = e.querySelector('svg').getBoundingClientRect(), t = e.querySelector('.t').getBoundingClientRect(); return [Math.round(a.left - q.left - 3), Math.round(q.right - 3 - t.right), getComputedStyle(e).fontSize]; })]))); await p.screenshot({ path: `uji/t2/potong-${W}.png` }); }
await tamat();
