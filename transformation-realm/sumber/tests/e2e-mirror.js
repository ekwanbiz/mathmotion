// Main semua misi Mirror Dimension melalui UI sebenar. node tests/e2e-mirror.js <html> [folder tangkap layar]
const { chromium } = require(process.env.PW || '/opt/node22/lib/node_modules/playwright'), A = require('assert/strict'), path = require('path');
const file = 'file://' + path.resolve(process.argv[2]), dir = process.argv[3];
(async () => {
  const b = await chromium.launch(), errs = [];
  for (const [nm, w, h, touch] of [['m', 390, 844, true], ['s', 360, 640, true], ['d', 1280, 800, false]].filter(v => !process.env.SAIZ || JSON.stringify(v).includes(process.env.SAIZ))) {
    const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: touch }); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.goto(file); await p.evaluate(() => TR.save.set({ all: true }));
    const shot = n => dir && p.screenshot({ path: `${dir}/${nm}-${n}.png` });
    const open = async i => { await p.evaluate(i => TR.play('mirror', i), i); await p.waitForTimeout(80); };
    const xy = (x, y) => p.evaluate(([x, y]) => { const S = TR.ctx.stage, r = S.svg.getBoundingClientRect(), k = r.width / S.svg.viewBox.baseVal.width; return [r.left + S.X(x) * k, r.top + S.Y(y) * k]; }, [x, y]);
    const drag = async (a, c, hold) => { const [s, e] = [await xy(...a), await xy(...c)]; await p.mouse.move(...s); await p.mouse.down(); await p.mouse.move((s[0] + e[0]) / 2, (s[1] + e[1]) / 2, { steps: 5 }); await p.mouse.move(...e, { steps: 5 }); if (hold) await hold(); await p.mouse.up(); };
    const tap = async (x, y) => { const c = await xy(x, y); touch ? await p.touchscreen.tap(...c) : await p.mouse.click(...c); };
    const btn = t => p.locator('.play .btn', { hasText: t }).first(), idle = () => p.waitForFunction(() => !TR.inst.busy);
    const seg = n => p.locator('.play .seg-c .sg').getByText(n, { exact: true }).click();
    const go = async () => { await table(); await btn('Pantul').click(); await idle(); };
    // jadual mesti sama dengan TR.geo
    const table = async () => { const [P, Q, eP, eQ] = await p.evaluate(() => { const t = c => [...document.querySelectorAll('.coords .cb ' + c)].map(e => e.textContent.replace(/^[A-H]′?/, '')), o = TR.inst.pts; return [t('.c-obj'), t('.c-img'), o.map(TR.txt.co), TR.geo.apply(TR.inst.T, o).map(TR.txt.co)]; }); A.deepEqual(P, eP); A.deepEqual(Q, eQ); };
    const toast = async re => { await p.waitForFunction(s => new RegExp(s).test(document.querySelector('#toast.on')?.textContent || ''), re, { timeout: 3000 }); };
    const won = async (i, stars = 3) => { await p.waitForSelector('.sheet.win', { timeout: 6000 }); A.equal(await p.locator('.ws .star.on').count(), stars, `misi ${i + 1} kristal`); if (i === 0 || i === 5) { await p.waitForTimeout(700); await shot('win' + (i + 1)); } };
    const len = () => p.evaluate(() => +document.querySelector('.mv b').textContent);

    // 1: pilih paksi salah dahulu, undur, cuba seret objek, kemudian menang
    await open(0); await shot('1'); A.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'melimpah melintang');
    if (nm === 'm') A.ok(await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1), 'perlu skrol pada 390x844');
    const at0 = await p.evaluate(() => TR.inst.pts); await drag([-3.5, 3.7], [3, 3.7]); await toast('tidak boleh diseret'); A.deepEqual(await p.evaluate(() => TR.inst.pts), at0);
    await seg('paksi-x'); await go(); await toast('dok A'); A.equal(await len(), 1); await shot('1b'); await btn('Undur').click(); A.equal(await len(), 0); await seg('paksi-y'); await go(); await won(0);
    // 2: seret cermin; stepper ikut serta
    await open(1); await shot('2'); await drag([2, -6], [-1, -6], () => shot('2drag')); A.equal((await p.evaluate(() => TR.inst.T)).k, -1); A.equal(await p.locator('.stepper output').textContent(), '−1');
    await p.locator('.stepper .sb').last().click(); await table(); await p.locator('.stepper .sb').first().click(); await go(); await won(1);
    // 3: seret, letakan salah kembali, ketik, dan stepper
    await open(2); await shot('3'); await drag([-4, 4], [-4, -5]); await toast('unit dari cermin'); await shot('3bad'); await idle(); await drag([-4, 4], [-3, -6]); await toast('serenjang'); await idle();
    await drag([-4, 4], [-4, -6], () => shot('3drag')); await tap(3, 3); await tap(3, -5); await shot('3b');
    for (let i = 0; i < 4; i++) await p.locator('.stepper').nth(1).locator('.sb').first().click(); await btn('Letak').click(); await won(2, 2);
    await open(2); for (const [a, c] of [[[-4, 4], [-4, -6]], [[1, 1], [1, -3]], [[3, 3], [3, -5]]]) await drag(a, c); await won(2);
    // 4: urutan salah ditolak oleh zon retak; seret kedua-dua cermin
    await open(3); await drag([0, -6], [-1, -6]); await shot('4'); await btn('Pantul').click(); await toast('zon retak'); A.equal(await len(), 0);
    await seg('y = k'); await drag([6, 0], [6, 1]); await go(); await seg('x = k'); await shot('4b'); await go(); await won(3);
    // 5
    await open(4); await shot('5'); await btn('Pantul').click(); await toast('zon retak'); await seg('y = x'); await shot('5a'); await go(); await shot('5b'); await seg('paksi-y'); await go(); await seg('y = x'); await go(); await won(4);
    // 6: cermin sekali guna; habis tanpa menang, undur, kemudian menang
    await open(5); await shot('6'); await seg('paksi-x'); await go(); await shot('6b'); await seg('paksi-x'); await toast('sudah pecah');
    for (const s of ['paksi-y', 'x = 3', 'y = −3']) { await seg(s); await go(); } await won(5);
    // luar grid
    await open(1); await drag([2, -6], [6, -6]); await btn('Pantul').click(); await toast('terkeluar'); await shot('2out');
    // makmal: seret objek, bucu, stepper, semua cermin
    await open(-1); await shot('free'); const q0 = await p.evaluate(() => TR.inst.pts); await drag([-4.2, 3.1], [-1.2, 4.1]); let q1 = await p.evaluate(() => TR.inst.pts); A.deepEqual(q1, q0.map(c => [c[0] + 3, c[1] + 1]));
    await drag(q1[1], [2, 4]); A.deepEqual((await p.evaluate(() => TR.inst.pts))[1], [2, 4]); await table(); await p.locator('.xy .sb').nth(1).click(); A.deepEqual((await p.evaluate(() => TR.inst.pts))[1], [3, 4]);
    for (const s of ['paksi-x', 'paksi-y', 'x = k', 'y = k', 'y = x', 'y = −x']) { await seg(s); await table(); } await shot('free2'); await go(); await btn('Undur').click(); await table();
    await p.close();
  }
  await b.close(); A.deepEqual(errs, []); console.log('e2e mirror lulus');
})().catch(e => { console.error(e); process.exit(1); });
