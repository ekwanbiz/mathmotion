// Pembungkus Playwright: pada halaman hasTouch, setiap seretan tetikus dihantar sebagai sentuhan jari sebenar (CDP) dalam mod telefon.
// Guna: PW=$PWD/tests/sentuh.js node tests/e2e-mirror.js dist/transformation-realm.html
const pw = require('/opt/node22/lib/node_modules/playwright');
async function jari(p) {
  const c = await p.context().newCDPSession(p); let at = [0, 0], down = false; const m = p.mouse, send = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
  m.move = async (x, y, o = {}) => { const n = o.steps || 1, [a, b] = at; for (let i = 1; i <= n; i++) { at = [a + (x - a) * i / n, b + (y - b) * i / n]; if (down) await send('touchMove', [{ x: at[0], y: at[1] }]); } at = [x, y]; };
  m.down = async () => { down = true; await send('touchStart', [{ x: at[0], y: at[1] }]); }; m.up = async () => { down = false; await send('touchEnd', []); await p.waitForTimeout(350); }; // Chrome menelan ketikan yang tiba < 130 ms selepas seretan (lebih laju daripada jari)
  m.click = (x, y) => p.touchscreen.tap(x, y); return p;
}
module.exports = { chromium: { async launch(o) {
  const b = await pw.chromium.launch(o); const mob = o => o && o.hasTouch ? { ...o, isMobile: true } : o;
  return { close: () => b.close(), async newPage(o) { const p = await b.newPage(mob(o)); return o && o.hasTouch ? jari(p) : p; }, async newContext(o) { const c = await b.newContext(mob(o)), n = c.newPage.bind(c); c.newPage = async () => { const p = await n(); return o.hasTouch ? jari(p) : p; }; return c; } };
} } };
