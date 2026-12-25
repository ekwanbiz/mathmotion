// Perjalanan penuh pemain baharu: mula, main, menang, simpan, muat semula, tetapan. argv[2] = laluan html
const { chromium } = require(process.env.PW || '/opt/node22/lib/node_modules/playwright'), A = require('assert/strict'), path = require('path');
const url = 'file://' + path.resolve(process.argv[2] || path.join(__dirname, '../dist/transformation-realm.html'));
(async () => {
  const b = await chromium.launch(), err = [];
  for (const vp of [{ width: 390, height: 844 }, { width: 1280, height: 800 }].filter(v => !process.env.SAIZ || JSON.stringify(v).includes(process.env.SAIZ))) {
    const p = await (await b.newContext({ viewport: vp, hasTouch: vp.width < 500 })).newPage(); p.on('pageerror', e => err.push(e.message)); p.on('console', m => m.type() === 'error' && err.push(m.text())); p.on('dialog', () => err.push('dialog asli muncul')); p.on('request', r => /^https?:/.test(r.url()) && err.push('permintaan luar ' + r.url()));
    await p.goto(url); await p.click('.title .pri'); A.equal(await p.locator('.zone.locked').count(), 3);
    await p.click('.zone.z2'); A.ok(await p.locator('#toast.on').isVisible());
    await p.click('.zone.z1'); A.equal(await p.locator('.mi.locked').count(), 5);
    // misi 1: seret objek pada papan
    await p.click('.mi.cur'); const m = await p.evaluate(() => { const q = TR.modules.translation.missions[0], S = TR.ctx.stage, r = S.svg.getBoundingClientRect(), k = r.width / S.svg.viewBox.baseVal.width, I = TR.modules.translation.missions[0].solution[0]; const g = document.querySelector('.p-obj .body').getBoundingClientRect(), t = document.querySelector('.p-target .body').getBoundingClientRect(); return { x: g.x + g.width * .3, y: g.y + g.height * .7, dx: t.x - g.x, dy: t.y - g.y }; });
    await p.mouse.move(m.x, m.y); await p.mouse.down(); await p.mouse.move(m.x + m.dx / 2, m.y + m.dy / 2, { steps: 5 }); await p.mouse.move(m.x + m.dx, m.y + m.dy, { steps: 5 }); await p.mouse.up();
    await p.click('.pa .pri'); await p.waitForSelector('.sheet.win'); A.equal(await p.locator('.ws .on').count(), 3); A.match(await p.textContent('.xpg'), /\+60 XP/);
    await p.reload(); A.match(await p.textContent('.title .pri'), /Sambung/); await p.click('.title .pri'); A.match(await p.textContent('.rank'), /60/); // progres kekal
    // guru buka semua
    await p.click('.top .ib'); await p.click('.tg >> nth=1'); await p.click('.sh .ib'); A.equal(await p.locator('.zone.locked').count(), 0);
    // setiap misi dibuka tanpa melimpah ke sisi
    for (const mod of ['translation', 'mirror', 'rotation', 'puzzle', 'portal']) for (let i = mod === 'puzzle' ? 0 : -1; i < 6; i++) { await p.evaluate(([a, c]) => TR.play(a, c), [mod, i]); const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); A.ok(w <= 0, mod + i + ' melimpah ' + w); }
    // padam progres dengan pengesahan dalam halaman
    await p.evaluate(() => TR.map()); await p.click('.top .ib'); await p.click('.rs .sec'); await p.click('.rs .dng'); A.match(await p.textContent('.rank'), /0 \/ 120/); await p.context().close();
  }
  await b.close(); A.deepEqual(err, []); console.log('e2e penuh: lulus');
})().catch(e => { console.error(e); process.exit(1); });
