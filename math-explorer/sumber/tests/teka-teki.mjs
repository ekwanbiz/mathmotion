// Teka-teki dail dan roda gigi dalam pelayar sebenar: susun atur, tetikus, seret, roda tetikus, sentuhan, papan kekunci dan setiap cara tutup.
// Perlu Playwright seperti tests/e2e.mjs. Halaman kecil tanpa dunia 3D supaya cepat; bahagian akhir memeriksa permainan penuh.
import assert from 'node:assert/strict'; import { createRequire } from 'node:module'; import path from 'node:path'; import { serve } from '../tools/serve.mjs';
const { chromium } = createRequire(path.resolve(process.env.PLAYWRIGHT_DIR || '.') + '/')('playwright'), SHOT = process.env.SHOT_DIR;
const s = await serve(), b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), errors = []; let fails = 0;
const PAGE = `<!DOCTYPE html><meta name="viewport" content="width=device-width,initial-scale=1"><style>@font-face{font-family:"Bowlby One";src:url(/vendor/fonts/bowlby-one-latin-400-normal.woff2)}@font-face{font-family:Barlow;font-weight:600;src:url(/vendor/fonts/barlow-latin-600-normal.woff2)}html,body{margin:0;height:100%;overflow:hidden}</style><link rel="stylesheet" href="/css/challenge.css"><div id="r"></div>
<script type="module">import { createChallenges } from '/js/ui/challenge.js'; window.ev = []; window.C = createChallenges(document.getElementById('r'));
window.buka = (k, q) => { ev.length = 0; C[k]({ question: q, onSolved: () => ev.push('solved'), onClose: (e) => ev.push('close:' + e.solved), onWrong: (v) => ev.push(v.gears ? v.gears.join('x') : v) }); };
document.fonts.load('20px "Bowlby One"').then(() => document.fonts.load('600 16px Barlow')).then(() => { window.sedia = true; });</script>`;
async function page(w, h, o = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!o.touch, isMobile: !!o.touch, reducedMotion: o.calm ? 'reduce' : 'no-preference' }), p = await c.newPage();
  p.on('pageerror', (e) => errors.push(e.message)); await p.route('**/uji.html', (r) => r.fulfill({ contentType: 'text/html;charset=utf-8', body: PAGE })); await p.goto(`http://127.0.0.1:${s.port}/uji.html`); await p.waitForFunction('window.sedia'); return p;
}
const PILIH = process.argv[2]; // jalankan sebahagian sahaja: node tests/teka-teki.mjs peti
const ujian = async (n, f) => { if (PILIH && !n.includes(PILIH)) return; try { await f(); console.log('lulus:', n); } catch (e) { fails++; console.log('GAGAL:', n, '\n  ', e.message.split('\n').slice(0, 6).join('\n   ')); } };
const Q = (text, answer) => ({ text, answer, hint: 'Pecahkan 8 × 8 kepada 8 × 5 dan 8 × 3, kemudian tambah.' }), door = (p, q) => p.evaluate((q) => buka('openDoor', q), q), chest = (p, t) => p.evaluate((t) => buka('openChest', { targets: t }), t);
const ev = (p) => p.evaluate(() => ev.slice()), digits = (p) => p.evaluate(() => [...document.querySelectorAll('.ch-root:not(.is-out) .ch-well')].map((w) => w.getAttribute('aria-valuenow')).join('')), note = (p) => p.evaluate(() => document.querySelector('.ch-root:not(.is-out) .ch-note').innerText.replace(/\u00a0/g, ' '));
const closed = (p) => p.waitForFunction('!C.isOpen() && !document.querySelector(".ch-root")', null, { timeout: 5000 }), cog = (p, n) => p.locator('.ch-cog').nth(n - 2), mid = async (l) => { const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2, r.width, r.height]; };
const gears = (p) => p.evaluate(() => [...document.querySelectorAll('.ch-lock')].map((l) => [...l.querySelectorAll('.ch-gear-n')].map((t) => t.textContent).join('+')).join(' '));

// Semua kawalan mesti berada dalam skrin, cukup besar dan tidak terlindung.
const rosak = (p) => p.evaluate(() => {
  const out = [], el = document.querySelector('.ch-root:not(.is-out)');
  for (const e of el.querySelectorAll('.ch-close,.ch-step,.ch-well,.ch-pull,.ch-note,.ch-cog,.ch-lock,.ch-carve,.ch-pad,.ch-eye')) {
    const r = e.getBoundingClientRect(), n = e.className.baseVal ?? e.className; if (!r.width) continue; if (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) out.push(`${n} keluar skrin`);
    if (e.matches('button,.ch-well')) { if (r.width < 40 || r.height < 40) out.push(`${n} terlalu kecil ${r.width | 0}x${r.height | 0}`); if (!e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2))) out.push(`${n} terlindung`); }
    if (n === 'ch-note' && e.scrollHeight > e.clientHeight + 1) out.push('nota melimpah');
  } return [...new Set(out)];
});
const SIZES = [[320, 568], [568, 320], [360, 640], [640, 360], [390, 844], [844, 390], [667, 375], [600, 960], [1280, 720]];
await ujian('susun atur pada semua saiz, termasuk putar telefon di tengah teka-teki', async () => {
  const p = await page(320, 568, { touch: true }), bad = [];
  for (const [kind, open, prep] of [['pintu2', () => door(p, Q('98 − 12', 86))], ['pintu3', () => door(p, Q('12 × 12', 144))], ['peti', async () => { await chest(p, [36, 144, 24]); for (const n of [6, 6]) { await cog(p, n).tap(); await p.waitForTimeout(350); } await p.waitForTimeout(1100); await cog(p, 12).tap(); await p.waitForTimeout(350); }]]) {
    await open(); await p.waitForTimeout(320); if (prep) await prep(); await p.evaluate(() => { document.querySelector('.ch-root:not(.is-out) .ch-note span').textContent = 'Cuba mula dengan roda 12. 12\u00a0×\u00a05\u00a0=\u00a060, tinggal 84 lagi untuk 144.'; });
    for (const [w, h] of SIZES) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(60); const r = await rosak(p); if (r.length) bad.push(`${kind} ${w}x${h}: ${r.join(', ')}`); if (SHOT) await p.screenshot({ path: `${SHOT}/tt-${w}x${h}-${kind}.png` }); }
    if (kind === 'peti') { assert.equal(await gears(p), '6+6 12 '); await cog(p, 12).tap(); await p.waitForTimeout(1500); assert.equal(await p.locator('.ch-lock.is-open').count(), 2); }
    await p.evaluate(() => C.close()); await closed(p); await p.setViewportSize({ width: 320, height: 568 });
  }
  await p.context().close(); assert.deepEqual(bad, []);
});

const p = await page(1280, 720);
await ujian('pintu: papan kekunci, salah berkali-kali kemudian betul', async () => {
  await door(p, Q('7 × 8', 56)); for (let i = 0; i < 5; i++) { await p.keyboard.type('5' + i); await p.keyboard.press('Enter'); await p.waitForTimeout(800); }
  assert.deepEqual(await ev(p), [50, 51, 52, 53, 54]); assert.match(await note(p), /^Pecahkan 8/); await p.keyboard.press('ArrowRight'); await p.keyboard.type('56'); await p.waitForTimeout(700);
  await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowDown'); assert.ok(await p.evaluate(() => C.isOpen())); await p.locator('.ch-well').nth(0).focus(); await p.keyboard.type('56'); await p.keyboard.press('Enter'); await closed(p); assert.deepEqual((await ev(p)).slice(5), ['solved', 'close:true']);
});
await ujian('pintu: anak panah diketik laju, roda tetikus, tuas ditarik semasa dail masih berpusing', async () => {
  await door(p, Q('7 × 8', 56)); const up = p.locator('.ch-step:not(.down)'), w = await mid(p.locator('.ch-well').nth(1)); for (let i = 0; i < 15; i++) await up.nth(0).click({ delay: 0 });
  await p.mouse.move(w[0], w[1]); for (let i = 0; i < 4; i++) await p.mouse.wheel(0, 100); await p.locator('.ch-pull').click(); await closed(p); assert.deepEqual(await ev(p), ['solved', 'close:true']);
});
await ujian('pintu: seret dail dan seret tuas; tuas separuh jalan tidak menguji', async () => {
  await door(p, Q('3 + 6', 9)); await p.waitForTimeout(300); const w = await mid(p.locator('.ch-well').nth(1)), l = await mid(p.locator('.ch-pull')), face = await p.evaluate(() => document.querySelector('.ch-drum b').offsetHeight);
  await p.mouse.move(w[0], w[1]); await p.mouse.down(); await p.mouse.move(w[0], w[1] - face, { steps: 6 }); await p.waitForTimeout(150); await p.mouse.up(); await p.waitForTimeout(500); assert.equal(await digits(p), '09');
  const y0 = l[1] - l[3] / 2 + 28; await p.mouse.move(l[0], y0); await p.mouse.down(); await p.mouse.move(l[0], y0 + l[3] * 0.25, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(400); assert.deepEqual(await ev(p), []);
  await p.mouse.move(l[0], y0); await p.mouse.down(); await p.mouse.move(l[0], y0 + l[3] * 0.7, { steps: 4 }); await p.mouse.up(); await closed(p); assert.deepEqual(await ev(p), ['solved', 'close:true']);
});
await ujian('pintu: tuas ditarik semasa jari lain masih memegang dail menguji nombor yang kelihatan', async () => {
  await door(p, Q('3 + 6', 9)); await p.waitForTimeout(300); const w = await mid(p.locator('.ch-well').nth(1)), face = await p.evaluate(() => document.querySelector('.ch-drum b').offsetHeight);
  await p.mouse.move(w[0], w[1]); await p.mouse.down(); await p.mouse.move(w[0], w[1] - face, { steps: 6 }); assert.equal(await digits(p), '09'); await p.keyboard.press('Enter'); await p.waitForTimeout(500); await p.mouse.up(); assert.deepEqual(await ev(p), []); assert.match(await note(p), /terlepas/); await closed(p);
});
await ujian('pintu: tiga digit; tutup dan buka semula bermula bersih; Esc berganda; fokus kembali', async () => {
  await door(p, Q('12 × 12', 144)); await p.keyboard.type('14'); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); assert.deepEqual(await ev(p), ['close:false']); await door(p, Q('12 × 12', 144)); assert.equal(await digits(p), '000'); await p.keyboard.type('144'); await p.keyboard.press('Enter'); await closed(p); assert.deepEqual(await ev(p), ['solved', 'close:true']);
});
await ujian('pintu: Esc dan close() semasa animasi berjaya tetap membuka pintu sekali sahaja', async () => {
  await door(p, Q('7 × 8', 56)); await p.keyboard.type('56'); await p.keyboard.press('Enter'); await p.waitForTimeout(500); await p.keyboard.press('Escape'); assert.deepEqual(await ev(p), []); await p.evaluate(() => { C.close(); C.close(); }); await p.waitForTimeout(2000); assert.deepEqual(await ev(p), ['solved', 'close:true']);
});
await ujian('peti: 6 x 6, pasangan lain dan susunan terbalik melalui papan kekunci', async () => {
  await chest(p, [36, 24, 120]); const put = async (...k) => { for (const n of k) { await p.keyboard.type(String(n)); await p.waitForTimeout(340); } await p.waitForTimeout(1150); };
  await put(6, 6); assert.equal(await gears(p), '6+6  '); await put(12, 2); await put(12, 10); await closed(p); assert.deepEqual(await ev(p), ['solved', 'close:true']);
});
await ujian('peti: angka 1 yang tersalah tekan tidak menelan angka berikutnya', async () => { await chest(p, [36, 24, 120]); await p.keyboard.type('16'); await p.waitForTimeout(400); assert.equal(await gears(p), '6  '); await p.keyboard.press('Escape'); await closed(p); });
await ujian('peti: seret ke mana-mana kunci, tanggalkan, salah berkali-kali kemudian betul', async () => {
  await chest(p, [42, 63, 24]); await p.waitForTimeout(300); const drag = async (n, i) => { const a = await mid(cog(p, n)), t = await mid(p.locator('.ch-lock').nth(i)); await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move(t[0], t[1], { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(150); };
  await drag(9, 2); assert.equal(await gears(p), '  9'); await p.locator('.ch-seat').click(); assert.equal(await gears(p), '  '); await drag(7, 1); for (let i = 0; i < 3; i++) { await drag(8, 1); await p.waitForTimeout(1200); } assert.match(await note(p), /^Roda 7 sesuai/); assert.equal(await gears(p), ' 7 '); assert.deepEqual(await ev(p), ['7x8', '7x8', '7x8']);
  await drag(9, 1); await drag(6, 0); await drag(7, 0); await drag(3, 2); await drag(8, 2); await closed(p); assert.deepEqual((await ev(p)).slice(3), ['solved', 'close:true']);
});
await ujian('peti: ketikan bertubi-tubi tidak memasang lebih dua roda dan tidak rosak', async () => {
  await chest(p, [36, 24, 63]); await p.evaluate(async () => { const g = document.querySelectorAll('.ch-cog'); for (let i = 0; i < 60; i++) { g[i % 11].click(); await new Promise((r) => setTimeout(r, 25)); } }); await p.waitForTimeout(1600); const g = await gears(p); assert.ok(g.split(' ').every((x) => x.split('+').length <= 2), g); assert.equal(await p.locator('.ch-ghost').count(), 0); assert.equal(await p.locator('.ch-dust').count(), 0); await p.keyboard.press('Escape'); await closed(p);
});
await ujian('peti: tutup semasa animasi berjaya', async () => { await chest(p, [36, 24, 63]); for (const [a, c] of [[4, 9], [8, 3], [7, 9]]) { await cog(p, a).click(); await p.waitForTimeout(320); await cog(p, c).click(); await p.waitForTimeout(1400); } await p.evaluate(() => C.close()); await closed(p); assert.deepEqual(await ev(p), ['solved', 'close:true']); });
await p.context().close();

await ujian('kurang gerakan: kedua-dua teka-teki boleh diselesaikan', async () => {
  const q = await page(390, 844, { calm: true, touch: true }); await door(q, Q('7 × 8', 56)); await q.keyboard.type('55'); await q.locator('.ch-pull').tap(); await q.waitForTimeout(100); assert.deepEqual(await ev(q), [55]); await q.locator('.ch-step').nth(2).tap(); assert.equal(await digits(q), '56'); await q.locator('.ch-pull').tap(); await closed(q); assert.deepEqual((await ev(q)).slice(1), ['solved', 'close:true']);
  await chest(q, [36, 24, 63]); for (const n of [6, 5, 6, 3, 8, 9, 7]) { await cog(q, n).tap(); await q.waitForTimeout(450); } await closed(q); assert.deepEqual(await ev(q), ['6x5', 'solved', 'close:true']); await q.context().close();
});
await ujian('sentuhan sebenar: jentik dail, dua jari serentak, seret roda', async () => {
  const q = await page(360, 640, { touch: true }), cdp = await q.context().newCDPSession(q), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id })) });
  await door(q, Q('7 × 8', 56)); await q.waitForTimeout(300); const a = await mid(q.locator('.ch-well').nth(0)), c = await mid(q.locator('.ch-well').nth(1)), f = await q.evaluate(() => document.querySelector('.ch-drum b').offsetHeight);
  await T('touchStart', [[a[0], a[1], 1], [c[0], c[1], 2]]); for (let i = 1; i <= 5; i++) await T('touchMove', [[a[0], a[1] + f * i / 5 * 2, 1], [c[0], c[1] - f * i / 5, 2]]); await q.waitForTimeout(150); await T('touchEnd', []); await q.waitForTimeout(700); assert.equal(await digits(q), '29');
  await T('touchStart', [[a[0], a[1] - 20, 1]]); await T('touchMove', [[a[0], a[1], 1]]); await T('touchMove', [[a[0], a[1] + 40, 1]]); await T('touchEnd', []); await q.waitForTimeout(1500); assert.match(await digits(q), /^\d\d$/); await q.locator('.ch-close').tap(); await closed(q);
  await chest(q, [36, 24, 63]); await q.waitForTimeout(300); const g = await mid(cog(q, 8)), l = await mid(q.locator('.ch-lock').nth(1)); await T('touchStart', [[g[0], g[1], 1]]); await T('touchMove', [[g[0], g[1] - 40, 1]]); await T('touchMove', [[l[0], l[1], 1]]); await T('touchEnd', []); await q.waitForTimeout(300); assert.equal(await gears(q), ' 8 '); await q.context().close();
});

// Permainan penuh: pintu dan peti benar-benar terbuka, dan kawalan pulih selepas setiap cara tutup.
await ujian('permainan penuh: kawalan pulih, pintu dan peti terbuka', async () => {
  const c = await b.newContext({ viewport: { width: 640, height: 360 } }), q = await c.newPage(); q.on('pageerror', (e) => errors.push(e.message)); const G = (f, a) => q.evaluate(f, a);
  await q.addInitScript(() => localStorage.setItem('math-explorer-v1', JSON.stringify({ v: 1, xp: 300, coins: 30, worlds: { jungle: { seed: 77, journal: true, planks: [2, 3, 4], tiles: true, fragments: ['f1', 'f2', 'f3'], areas: ['camp'], pos: { x: 0, z: -41, yaw: Math.PI } } } })));
  await q.goto(`http://127.0.0.1:${s.port}/`); await q.waitForFunction('window.__me&&__me.ui.screen==="menu"', null, { timeout: 60000 }); await G(() => { __me.stop(); window.wait = (n) => { for (let i = 0; i < n; i++) __me.tick(1 / 30); }; }); await q.click('[data-a=continue]');
  const go = (x, z) => G(([x, z]) => { __me.game.place(x, z, undefined, Math.PI); wait(40); }, [x, z]), E = async () => { await q.keyboard.press('e'); await G(() => wait(2)); assert.ok(await G(() => __me.challenges.isOpen() && __me.game.busy && !__me.input.enabled)); };
  const bebas = async (n) => { await q.waitForFunction('!__me.challenges.isOpen()', null, { timeout: 6000 }); assert.ok(await G(() => __me.input.enabled && !__me.game.busy), n + ': kawalan tidak pulih'); const z = await G(() => __me.game.body.z); await q.keyboard.down('s'); const d = await G(() => { wait(12); return __me.game.body.z; }); await q.keyboard.up('s'); await G(() => wait(10)); assert.ok(Math.abs(d - z) > 0.4, n + ': pemain tidak bergerak'); };
  await go(0, -46.4); await E(); await q.keyboard.press('Escape'); await bebas('Esc'); await go(0, -46.4); await E(); await q.click('.ch-root:not(.is-out) .ch-close'); await bebas('butang tutup'); await go(0, -46.4); await E(); await G(() => __me.challenges.close()); await bebas('close()'); assert.ok(!await G(() => __me.progress.state.worlds.jungle.door));
  await go(0, -46.4); await E(); const [x, o, y] = (await q.innerText('.ch-root:not(.is-out) .ch-carve')).split(/\s+/), v = { '×': x * y, '÷': x / y, '+': +x + +y, '−': x - y }[o]; await q.keyboard.type(String(v).padStart(2, '0')); await q.keyboard.press('Enter'); await bebas('pintu selesai'); await G(() => wait(150)); assert.ok(await G(() => __me.progress.state.worlds.jungle.door && __me.game.items.door.collider.enabled === false));
  await go(-46, -8.5); await G(() => wait(80)); await go(-46, -9.8); await E(); const ts = await G(() => [...document.querySelectorAll('.ch-lock text')].map((t) => t.textContent).filter(Number)); for (const t of ts) { let a = 12; while (t % a || t / a > 12 || t / a < 2) a--; for (const n of [a, t / a]) { await q.keyboard.type(String(n)); await q.waitForTimeout(500); } await q.waitForTimeout(1200); } await bebas('peti selesai'); assert.ok(await G(() => __me.progress.state.worlds.jungle.chest)); await c.close();
});
if (errors.length) { fails++; console.log('Ralat halaman:', errors); } console.log(fails ? `${fails} ujian gagal` : 'semua ujian teka-teki lulus'); await b.close(); s.close(); process.exit(fails ? 1 : 0);
