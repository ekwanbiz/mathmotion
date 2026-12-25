// Main semua misi Portal Shift melalui UI sebenar. node tests/e2e-portal.js <html> [folder gambar] [m|s|d]
const { chromium } = require(process.env.PW || '/opt/node22/lib/node_modules/playwright'), A = require('node:assert/strict'), path = require('path');
const url = 'file://' + path.resolve(process.argv[2] || '/tmp/portal.html'), dir = process.argv[3], only = process.argv[4];
(async () => {
  const b = await chromium.launch(), errs = [];
  await Promise.all([['m', 390, 844, true], ['s', 360, 640, true], ['d', 1280, 800, false]].filter(v => (!only || v[0] === only) && (!process.env.SAIZ || (v[1] + '') === process.env.SAIZ)).map(async ([nm, width, height, hasTouch]) => {
    const p = await b.newPage({ viewport: { width, height }, hasTouch }); p.setDefaultTimeout(12000); p.on('pageerror', e => errs.push(nm + ' ' + e.stack)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.goto(url); await p.evaluate(() => TR.save.set({ all: true, snd: false }));
    const shot = n => dir && p.screenshot({ path: `${dir}/${nm}-${n}.png` }), I = f => p.evaluate(`(${f})(TR.inst)`), eq = async (f, v) => { for (let k = 0; k < 20 && JSON.stringify(await I(f)) !== JSON.stringify(v); k++) await p.waitForTimeout(50); A.deepEqual(await I(f), v); };
    const open = async i => { await p.evaluate(i => TR.play('portal', i), i); await p.waitForTimeout(60); };
    const xy = q => p.evaluate(([x, y]) => { const S = TR.ctx.stage, r = S.svg.getBoundingClientRect(), k = r.width / S.svg.viewBox.baseVal.width; return [r.left + S.X(x) * k, r.top + S.Y(y) * k]; }, q);
    const line = async (s, e, mid) => { await p.mouse.move(...s); await p.mouse.down(); await p.mouse.move((s[0] + e[0]) / 2, (s[1] + e[1]) / 2, { steps: 5 }); await p.mouse.move(...e, { steps: 5 }); if (mid) await mid(); await p.mouse.up(); await p.waitForTimeout(80); };
    const drag = async (a, c, mid) => line(await xy(a), await xy(c), mid);
    const box = async i => { const r = await p.evaluate(i => { const t = [...document.querySelectorAll('.tile:not(.ot):not(.add)')][i]; t.scrollIntoView({ block: 'nearest' }); const q = t.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }, i); return r; };
    const tap = async i => { const c = await box(i); hasTouch ? await p.touchscreen.tap(...c) : await p.mouse.click(...c); await p.waitForTimeout(40); };
    const toBoard = async (i, q, mid) => { await p.evaluate(() => scrollTo(0, 0)); await line(await box(i), await xy(q), mid); };
    const reorder = async (i, j) => line(await box(i), await box(j)); // ke kedudukan jubin j
    const btn = t => p.locator('.play .btn', { hasText: t }).first(), idle = () => p.waitForFunction(() => !TR.inst.busy), toast = re => p.waitForFunction(s => new RegExp(s).test(document.querySelector('#toast.on')?.textContent || ''), re);
    const table = async fog => { // jadual mesti sama dengan pengiraan TR.geo yang bebas daripada modul
      const [a, e] = await p.evaluate(fog => { const N = TR.inst, C = N.seq.map(i => N.portals[i]), t = c => [...document.querySelectorAll('.coords .cb ' + c)].map(e => e.textContent.replace(/^[A-H]′?/, '')); return [[t('.c-obj'), t('.c-img')], [N.obj, TR.geo.chain(fog ? C.slice(0, 1) : C, N.obj)].map(P => P.map(TR.txt.co))]; }, fog); A.deepEqual(a, e);
    };
    const ghosts = () => p.evaluate(() => [...document.querySelectorAll('.p-ghost')].filter(e => e.style.display !== 'none').length), tenaga = () => p.evaluate(() => +document.querySelector('.mv b').textContent);
    const go = async () => { await btn('Aktifkan').click(); }, won = async (i, stars = 3) => { await p.waitForSelector('.sheet.win'); A.equal(await p.locator('.ws .star.on').count(), stars, `misi ${i} kristal`); await p.waitForTimeout(500); await shot('win' + i); };
    const step = async (row, k, n) => { for (; n--;) await p.locator('.rb .stepper').nth(row).locator('button').nth(k).click(); };
    const fits = async () => { A.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'melimpah melintang'); if (nm === 'm') A.ok(await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1), 'perlu skrol'); };

    // 1: ketik jubin, seret hujung vektor, gagal sekali, undur, menang dengan 2 kristal; kemudian 3 kristal dengan stepper
    await open(0); await shot('1'); A.ok(await btn('Aktifkan').isDisabled()); await drag([-5, -4.3], [0, 0]); await toast('tidak boleh diseret');
    await tap(0); A.equal(await tenaga(), 1); await table(); await tap(1); await fits(); await table(); await drag([7, -4], [4, 0], () => shot('1drag')); await eq(N => N.portals[1].v, [-2, 5]); await table();
    await go(); await p.waitForTimeout(1300); await shot('1fly'); await toast('arah yang betul'); await idle(); A.equal(await tenaga(), 3);
    await step(1, 1, 3); await btn('Undur').click(); await eq(N => N.portals[1].v, [-2, 7]); await step(1, 1, 1); await table(); await go(); await won(1, 2);
    await open(0); await tap(0); await tap(1); await step(0, 0, 3); await step(1, 1, 7); await go(); await won(1);
    // 2: seret portal terus dari rel ke papan, kemudian seret cermin di papan
    await open(1); await toBoard(0, [0, 0]); await toBoard(1, [1, 3], () => shot('2drag')); await eq(N => [N.seq, N.portals[1].k], [[0, 1], 1]); await table(); await drag([1, -3], [-2, -3]); await eq(N => N.portals[1].k, -2); await table(); await shot('2'); await go(); await won(2);
    // 3: urutan salah melanggar zon, susun semula dengan seretan jubin
    await open(2); await tap(0); await tap(1); await tap(2); A.equal(await ghosts(), 3); await toBoard(2, [1, 5]); await shot('3'); await table(); await reorder(2, 0); await eq(N => N.seq, [2, 0, 1]); await shot('3b'); await go(); await p.waitForSelector('#toast.bad.on'); await idle(); A.equal(await tenaga(), 4);
    await open(2); for (const i of [2, 1, 0]) await tap(i); await drag([-3, 5], [1, 5]); await eq(N => [N.seq, N.portals[2].k], [[2, 1, 0], 1]); await table(); await shot('3ok'); await go(); await won(3);
    // 4: seret pusat putaran di papan, butang urutan
    await open(3); await tap(0); await tap(1); await tap(2); await btn('Simpan').click(); await eq(N => N.seq, [0, 1]); await tap(2); for (const [i, n] of [[2, 2], [1, 1]]) { await tap(i); for (let k = 0; k < n; k++) await p.getByLabel('Awalkan portal').click(); } await eq(N => N.seq, [2, 1, 0]);
    await p.getByLabel('Lewatkan portal').click(); await eq(N => N.seq, [2, 0, 1]); await p.getByLabel('Awalkan portal').click(); await drag([0, 0], [2, 2], () => shot('4drag')); await eq(N => N.portals[0].c, [2, 2]); await table(); A.equal(await p.locator('.orb.lit').count(), 2); await go(); await won(4);
    // 5: kabus hanya mendedahkan imej pertama
    await open(4); await tap(1); await table(true); await shot('5a'); await tap(0); await tap(2); A.equal(await ghosts(), 1); await table(true); await go(); await p.waitForSelector('#toast.bad.on'); await shot('5bad'); await idle(); A.equal(await ghosts(), 1);
    await open(4); await tap(2); await toBoard(0, [2, 0]); await tap(1); await eq(N => [N.seq, N.portals[0].k], [[2, 0, 1], 2]); A.equal(await ghosts(), 1); await table(true); await shot('5'); await go(); await won(5);
    // 6: portal palsu tidak digunakan
    await open(5); await shot('6'); await tap(3); await tap(2); await tap(1); await tap(2); await step(0, 0, 4); await eq(N => [N.seq, N.portals[2].k], [[3, 2, 1], -1]); A.equal(await ghosts(), 1); await table(true); await fits(); await shot('6b'); await go(); await won(6);
    // makmal: objek, bucu, tambah setiap jenis, buang, undur, setara
    await open(-1); await fits(); await table(); await drag([-5, -4.3], [-4, -3.3]); await eq(N => N.obj, [[-5, -4], [-2, -4], [-5, -2]]); await drag([-2, -4], [-1, -3]); await eq(N => N.obj[1], [-1, -3]); await table(); await step(0, 1, 1); await eq(N => N.obj[1], [0, -3]); await shot('free1');
    await p.locator('.tile.add').click(); await shot('freeadd'); await p.locator('.sg', { hasText: 'Vektor' }).click(); await step(0, 0, 2); await table(); await p.locator('.tile.add').click(); await p.locator('.sg', { hasText: 'y = −x' }).click(); await table(); A.equal(await p.locator('.tile.add').count(), 0); await shot('free4');
    await btn('Buang').click(); await btn('Undur').click(); A.equal((await I(N => N.seq)).length, 4); await table(); while (await I(N => N.seq.length > 1)) { await tap(await I(N => N.seq[N.seq.length - 1])); await btn('Buang').click(); }
    A.match(await p.locator('.st').textContent(), /Setara dengan Pantulan pada garis x = −2/); await p.locator('.tile.add').click(); await p.locator('.sg', { hasText: 'x = k' }).click(); A.match(await p.locator('.st').textContent(), /Setara dengan Translasi/); await table(); await p.locator('.tile.add').click(); await p.locator('.sg', { hasText: 'Putaran' }).click(); await p.locator('.sg', { hasText: '180' }).click(); await table(); A.match(await p.locator('.st').textContent(), /Setara dengan Putaran 180/); await shot('free3'); await go(); await idle(); await table();
    await p.close(); console.log(nm, 'ok');
  }));
  await b.close(); A.deepEqual(errs, []); console.log('e2e portal lulus');
})().catch(e => { console.error(e); process.exit(1); });
