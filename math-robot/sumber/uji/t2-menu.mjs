import { hal, st, klik, jalan, tunggu, ok, tamat, D, sedia, soal } from './t2-lib.mjs';
const M = t => `.s-menu button:has-text("${t}")`;
let p = await hal();
// butang balik + Esc + pautan
for (const [t, k] of [['ROBOT UPGRADE', 'taraf'], ['ARENA SELECT', 'arena'], ['HOW TO PLAY', 'cara']]) {
  await klik(p, M(t)); const a = (await st(p)).skrin; await klik(p, `.s-${k} .atas button`); const b = (await st(p)).skrin;
  await klik(p, M(t)); await p.keyboard.press('Escape'); const c = (await st(p)).skrin; ok(`${t}: buka/balik/Esc`, a === k && b === 'menu' && c === 'menu', [a, b, c]);
}
const li = await p.$$eval('.milik a', a => a.map(x => [x.href, x.target, x.rel].join(' '))); ok('pautan pemilik', li.length === 2 && li.every(x => x === 'https://t.me/cgikhwann _blank noopener'), li);
const [pop] = await Promise.all([p.context().waitForEvent('page', { timeout: 8000 }).catch(() => null), p.locator('.tgt').click()]); ok('pautan buka tab baru', !!pop, pop?.url()); await pop?.close();
// audio
const au = p => p.evaluate(() => { const c = window.__ac[0]; return { n: window.__ac.length, st: c?.state, osc: window.__osc }; });
p = await hal({ data: D() }); ok('tiada AudioContext sebelum gesture', (await au(p)).n === 0);
await klik(p, M('HOW TO PLAY')); await tunggu(p, 500); let a = await au(p); ok('audio + muzik mula selepas gesture', a.st === 'running' && a.osc > 5, JSON.stringify(a));
await klik(p, '.s-cara .atas button'); await klik(p, '.tetapan .kotak'); await tunggu(p, 300); a = await au(p); let g = await st(p); await tunggu(p, 500); let a2 = await au(p);
ok('senyap: ctx digantung, disimpan', a2.st === 'suspended' && g.ls.bunyi === false, JSON.stringify([a, a2]));
ok('butang bunyi: aria-pressed false', await p.locator('.tetapan .kotak').getAttribute('aria-pressed') === 'false');
await p.reload(); await sedia(p); ok('senyap kekal selepas reload (data+butang)', (await st(p)).data.bunyi === false && await p.locator('.tetapan .kotak').getAttribute('aria-pressed') === 'false');
await klik(p, M('ROBOT UPGRADE')); await tunggu(p, 700); a = await au(p); ok('selepas reload dalam senyap, klik menu TIDAK berbunyi', a.st !== 'running' || a.osc === 0, JSON.stringify(a));
await klik(p, '.s-taraf .atas button'); await klik(p, M('PLAY')); await tunggu(p, 300); a = await au(p); ok('senyap dalam arena', a.st !== 'running', JSON.stringify(a));
await p.keyboard.press('Escape'); await klik(p, '.s-jeda button:has-text("MENU")'); await klik(p, '.tetapan .kotak'); await tunggu(p, 500); a = await au(p); ok('hidupkan semula bunyi', a.st === 'running' && (await st(p)).ls.bunyi, JSON.stringify(a));
// kualiti
const kq = p => p.evaluate(() => { const g = window.__game; g.lukis(); let sh = 0; g.scene.traverse(o => { if (o.isLight && o.castShadow) sh = o.shadow.mapSize.x; }); return { tri: g.renderer.info.render.triangles, call: g.renderer.info.render.calls, sh, pr: g.renderer.getPixelRatio(), k: g.data.kualiti, coins: g.data.coins }; });
p = await hal({ data: D({ coins: 77, buka: 3 }), deviceScaleFactor: 2, viewport: { width: 640, height: 520 } });
for (const [t, k] of [['Tinggi', 'tinggi'], ['Rendah', 'rendah'], ['Auto', 'auto']]) {
  await tunggu(p); await p.evaluate(() => { window.sedia = false; }); await p.locator(`.seg button:has-text("${t}")`).click(); await p.waitForFunction(() => window.sedia === true, null, { timeout: 90000 }).catch(() => { });
  const q = await kq(p), pr = await p.$$eval('.seg button', b => b.map(x => x.getAttribute('aria-pressed')).join()); ok(`grafik ${k}`, q.k === k && q.coins === 77, JSON.stringify(q) + pr);
}
ok('tiada ralat konsol', !p.ralat.length, p.ralat[0] || '');
await tamat();
