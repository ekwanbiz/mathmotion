// Bantuan Playwright untuk semua ujian E2E.
import { createRequire } from 'node:module'; import { execFileSync } from 'node:child_process'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); }
export const TELEFON = { width: 375, height: 667 }, KECIL = { width: 360, height: 640 }, KOMPUTER = { width: 1280, height: 800 };
/** Bina ke fail sendiri (nama unik) lalu buka. simpanan = objek localStorage awal. */
export async function buka({ nama = 'ujian', saiz = TELEFON, sentuh = saiz.width < 800, simpanan, benih = 7, fail } = {}) {
  fail = fail || `/tmp/kilang-${nama}.html`;
  if (!fail.includes('dist')) execFileSync('node', [path.join(import.meta.dirname, '../tools/bina.mjs'), fail]);
  const b = await pw.chromium.launch(), c = await b.newContext({ viewport: saiz, hasTouch: sentuh, isMobile: sentuh, deviceScaleFactor: sentuh ? 2 : 1 }), page = await c.newPage(), ralat = [];
  page.on('pageerror', e => ralat.push(e.message)); page.on('console', m => m.type() === 'error' && ralat.push(m.text()));
  await page.goto(pathToFileURL(fail).href);
  if (simpanan) { await page.evaluate(s => localStorage.setItem('kilang-pecahan-v1', JSON.stringify(s)), simpanan); await page.reload(); }
  await page.evaluate(b => { KILANG.App.benih = b; }, benih); await page.evaluate(() => document.fonts.ready);
  return { b, c, page, ralat };
}
/** Semua mesin terbuka, semua tahap terbuka, panduan sudah dilihat. */
export const PENUH = { v: 1, syiling: 200, dibuka: { 1: true, 2: true, 3: true, 4: true, 5: true }, aras: { 1: 0, 2: 1, 3: 2, 4: 3, 5: 0 }, bintang: Object.fromEntries([1, 2, 3, 4, 5].flatMap(i => [1, 2].map(t => [`${i}-${t}`, 2]))), stok: { 1: 5, 2: 0, 3: 9, 4: 0, 5: 3 }, pesanan: 40, bunyi: false, pernah: Object.fromEntries([1, 2, 3, 4, 5].flatMap(i => [1, 2, 3].map(t => [`p${i}-${t}`, true]))) };
export const mulaMisi = (page, id, t) => page.evaluate(([id, t]) => KILANG.App.mulaMisi(id, t), [id, t]);
/** Seret sebenar dengan sentuhan (CDP) atau tetikus. dari/ke = locator. */
export async function seret(page, dari, ke, { sentuh = true } = {}) {
  const a = await dari.boundingBox(), b = await ke.boundingBox(); if (!a || !b) throw new Error('elemen seret tiada');
  const x1 = a.x + a.width / 2, y1 = a.y + a.height / 2, x2 = b.x + b.width / 2, y2 = b.y + b.height / 2 + (sentuh ? 34 : 0), n = 6;
  if (sentuh) {
    const s = page._cdp || (page._cdp = await page.context().newCDPSession(page)), t = (type, x, y) => s.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    await t('touchStart', x1, y1); for (let i = 1; i <= n; i++) await t('touchMove', x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n); await t('touchEnd');
  } else { await page.mouse.move(x1, y1); await page.mouse.down(); await page.mouse.move(x2, y2, { steps: n }); await page.mouse.up(); }
}
/** true jika ada elemen dalam #lantai yang terkeluar daripada bekasnya atau skrin melimpah mendatar */
export const limpah = page => page.evaluate(() => { const l = document.querySelector('#lantai').getBoundingClientRect(); const x = [...document.querySelectorAll('#lantai button, #lantai .seret')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.left < l.left - 1 || r.right > l.right + 1 || r.top < l.top - 1 || r.bottom > l.bottom + 1); }).map(e => e.className + ':' + e.textContent.trim().slice(0, 20)); return document.documentElement.scrollWidth > innerWidth ? ['SKRIN', ...x] : x; });
