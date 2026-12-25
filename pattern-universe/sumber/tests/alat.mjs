// Alat bersama: buka fail HTML siap bina dan main dengan penunjuk sebenar.
import { chromium } from 'playwright';
import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
export const FAIL = fileURLToPath(new URL('../dist/pattern-universe.html', import.meta.url));
const exe = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
export async function buka({ w = 390, h = 844, hash = '#uji', touch = false, dpr = 1 } = {}) {
  const b = await chromium.launch({ executablePath: fs.existsSync(exe) ? exe : undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch, deviceScaleFactor: dpr });
  const p = await c.newPage(); const ralat = [];
  p.on('pageerror', e => ralat.push(e.message)); p.on('console', m => m.type() === 'error' && ralat.push(m.text())); p.on('dialog', d => { ralat.push('dialog'); d.dismiss(); });
  await p.goto('file://' + FAIL + hash); await p.waitForSelector('#masuk');
  return { b, c, p, ralat, touch };
}
export const sedia = p => p.waitForFunction('PU.dunia.debug().ready', null, { timeout: 60000 });
const seret = async (p, a, z, n = 8) => { await p.mouse.move(a.x, a.y); await p.mouse.down(); await p.mouse.move(z.x, z.y, { steps: n }); await p.mouse.up(); };
const samaK = (a, b) => a.shape === b.shape && a.color === b.color && a.size === b.size;
export async function masuk(p) { await p.click('#masuk'); await p.waitForSelector('.stesen'); await p.waitForTimeout(800); }
export async function pilih(p, t, l) { await p.click(`.stesen[data-t=${t}]`); await p.click(`[data-l="${l}"]`); await sedia(p); }
const pz = p => p.evaluate(() => { const q = PU.main.p; return { ...q, nth: undefined }; });
/** Selesaikan satu pusingan dengan penunjuk sebenar. salah=true: buat satu kesilapan dahulu. */
export async function main1(p, { salah = false } = {}) {
  await sedia(p); const q = await pz(p), D = () => p.evaluate(() => PU.dunia.debug());
  if (q.type === 'kristal') {
    if (salah) { const d = await D(), i = q.blanks[0], k = d.tray.find(c => !samaK(c.crystal, q.seq[i])); await seret(p, k, d.sockets.find(s => s.idx === i)); await p.waitForTimeout(1500); }
    for (const i of q.blanks) { const d = await D(), k = d.tray.find(c => !c.used && samaK(c.crystal, q.seq[i])); await seret(p, k, d.sockets.find(s => s.idx === i)); await p.waitForTimeout(900); }
  } else if (q.type === 'bunga') {
    const d = await D(), g = new Set(q.given.map(String));
    if (salah) { const t = new Set(q.target.cells.map(String)), x = d.cells.find(k => !t.has(String(k.cell))); await p.mouse.click(x.x, x.y); await p.click('#semak'); await p.waitForTimeout(900); await p.mouse.click(x.x, x.y); }
    for (const c of q.target.cells) if (!g.has(String(c))) { const s = d.cells.find(k => String(k.cell) === String(c)); await p.mouse.click(s.x, s.y); await p.waitForTimeout(60); }
    await p.click('#semak');
  } else {
    if (salah) {
      const i = q.blanks[0], j = (await D()).dials.find(x => x.idx === i);
      do { await p.mouse.click(j.x, j.y - j.rOuter); await p.waitForTimeout(500); } while (await p.evaluate(i => PU.main.sudut[i].outer % 360 === PU.main.p.items[i].outer, i));
      await p.click('#semak'); await p.waitForTimeout(500);
    }
    for (const i of q.blanks) for (const [ring, r] of [['outer', 'rOuter'], ['inner', 'rInner']]) {
      const j = q.items[i][ring]; if (j == null) continue;
      const d = (await D()).dials.find(x => x.idx === i), s = await p.evaluate(([i, ring]) => PU.main.sudut[i][ring], [i, ring]);
      let beza = ((j - s) % 360 + 540) % 360 - 180; const R = d[r], a0 = -Math.PI / 2, t = u => ({ x: d.x + R * Math.cos(a0 + u), y: d.y + R * Math.sin(a0 + u) });
      const a = t(0); await p.mouse.move(a.x, a.y); await p.mouse.down(); const n = 12; for (let k = 1; k <= n; k++) { const z = t(beza * Math.PI / 180 * k / n); await p.mouse.move(z.x, z.y); } await p.mouse.up(); await p.waitForTimeout(350);
    }
    await p.click('#semak');
  }
  await p.waitForSelector('.panel', { timeout: 20000 });
  if (q.predict) {
    const beza = async n => { const v = +(await p.textContent('.ramal output')); const s = n - v; for (let i = 0; i < Math.abs(s); i++) await p.click(`[data-d="${s > 0 ? 1 : -1}"]`); };
    await beza(q.predict.answer); await p.click('[data-ok]'); await p.waitForSelector('.panel.rendah', { timeout: 15000 });
  }
  return q;
}
