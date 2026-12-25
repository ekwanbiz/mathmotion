// Alat bersama ujian hujung ke hujung: buka fail HTML sebenar dan majukan bingkai secara manual.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
let pw;
try { pw = await import('playwright'); } catch { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); }
const FAIL = 'file://' + fileURLToPath(new URL('../dist/coordinate-world.html', import.meta.url));

export async function bukaPelayar() {
  return pw.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
}

export async function bukaApp(pelayar, { lebar = 390, tinggi = 844, simpanan = null, nyata = false } = {}) {
  const konteks = await pelayar.newContext({ viewport: { width: lebar, height: tinggi }, hasTouch: true, isMobile: lebar < 900 });
  const p = await konteks.newPage();
  const ralat = [];
  p.on('pageerror', (e) => ralat.push(e.message));
  p.on('console', (m) => m.type() === 'error' && ralat.push(m.text()));
  p.on('request', (r) => /^https?:/.test(r.url()) && ralat.push('rangkaian: ' + r.url()));
  await p.goto(FAIL);
  if (simpanan) {
    // Diisi sekali sahaja; skrip permulaan akan menindih kemajuan semasa muat semula.
    await p.evaluate((s) => { localStorage.coordinateWorld = JSON.stringify(s); }, simpanan);
    await p.reload();
  }
  await p.waitForFunction('window.__cw', null, { timeout: 60000 });
  // nyata: permainan berjalan pada kelajuan sebenar seperti di telefon; jika tidak, bingkai dimajukan secara manual.
  if (!nyata) await p.evaluate(() => { __cw.dunia.henti(); __cw.dunia.mula = () => {}; });
  const k = () => p.evaluate(() => __cw.permainan.keadaan());
  const maju = (n = 1, dt = 0.3) => nyata ? p.waitForTimeout(n * 130) : p.evaluate(([n, dt]) => { for (let i = 0; i < n; i++) __cw.dunia.renderSekali(dt); }, [n, dt]);
  const aksi = (nama, ...hujah) => p.evaluate(([n, h]) => { __cw.permainan.aksi[n](...h); }, [nama, hujah]);
  const tenang = async (syarat = (s) => !s.sibuk) => {
    for (let i = 0; i < 200; i++) { await (nyata ? p.waitForTimeout(40) : maju(1)); if (syarat(await k())) return; }
    throw new Error('permainan tidak tenang');
  };
  const titikSkrin = (x, y) => p.evaluate(([x, y]) => {
    const s = __cw.dunia.koordinatKeSkrin(x, y), r = document.getElementById('dunia').getBoundingClientRect();
    return [s.px + r.left, s.py + r.top];
  }, [x, y]);
  const sentuh = async (x, y) => p.touchscreen.tap(...await titikSkrin(x, y));
  const cdp = await konteks.newCDPSession(p);
  const jari = (type, ...t) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: t.map(([x, y, id = 1]) => ({ x, y, id })) });
  return { p, ralat, k, maju, aksi, tenang, titikSkrin, sentuh, jari, gambar: (n) => p.screenshot({ path: `shots/${n}.png` }), tutup: () => konteks.close() };
}
