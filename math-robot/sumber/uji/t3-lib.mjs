import { pelayan } from '../alat/pelayan.mjs'; import { buka } from '../alat/pelayar.mjs';
export async function mula(opt = {}) {
  const s = await pelayan(), b = await buka();
  const hal = async (o = {}) => {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce', ...o.ctx });
    await ctx.addInitScript(([seed, sim]) => {
      let a = seed; window.__benih = n => { a = n; };
      Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      if (sim) localStorage.setItem('mathrobot-v1', JSON.stringify(sim));
    }, [o.seed ?? 1, o.sim ?? null]);
    const p = await ctx.newPage(); p.setDefaultTimeout(60000); p.ralat = [];
    p.on('console', m => { if (m.type() === 'error') p.ralat.push(m.text()); });
    p.on('pageerror', e => p.ralat.push(e.stack || String(e)));
    await p.goto(s.url + 'index.html' + (o.hidup ? '' : '?ujian=1')); await p.waitForFunction(() => window.sedia === true, null, { timeout: 90000 });
    await p.evaluate(BANTU);
    return p;
  };
  return { s, b, hal, tutup: async () => { await b.close(); s.tutup(); } };
}
// Alat dalam halaman
const BANTU = `(() => {
  const T = window.T = { held: new Set() };
  T.kd = c => { if (!T.held.has(c)) { T.held.add(c); dispatchEvent(new KeyboardEvent('keydown', { code: c, bubbles: true })); } };
  T.ku = c => { if (T.held.has(c)) { T.held.delete(c); dispatchEvent(new KeyboardEvent('keyup', { code: c, bubbles: true })); } };
  T.tap = c => { dispatchEvent(new KeyboardEvent('keydown', { code: c, bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code: c, bubbles: true })); };
  T.arah = (wx, wz) => { const y = __game.kamera.yaw, a = Math.atan2(wx, wz) - y, f = Math.cos(a), k = -Math.sin(a);
    f > .38 ? T.kd('KeyW') : T.ku('KeyW'); f < -.38 ? T.kd('KeyS') : T.ku('KeyS'); k > .38 ? T.kd('KeyD') : T.ku('KeyD'); k < -.38 ? T.kd('KeyA') : T.ku('KeyA'); };
  T.henti = () => { for (const c of [...T.held]) T.ku(c); };
})()`;
