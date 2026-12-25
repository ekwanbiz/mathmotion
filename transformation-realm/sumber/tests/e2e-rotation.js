// Main semua misi Rotation Chamber melalui UI sebenar. node tests/e2e-rotation.js <html> [folder tangkap layar]
const { chromium } = require(process.env.PW || '/opt/node22/lib/node_modules/playwright'), A = require('assert/strict'), path = require('path');
const file = 'file://' + path.resolve(process.argv[2]), dir = process.argv[3];
(async () => {
  const b = await chromium.launch(), errs = [];
  await Promise.all([['m', 390, 844, true], ['s', 360, 640, true], ['d', 1280, 800, false]].filter(v => !process.env.SAIZ || (v[1] + '') === process.env.SAIZ).map(async ([nm, w, h, touch]) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: touch }); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.goto(file); await p.evaluate(() => TR.save.set({ all: true }));
    const shot = n => dir && p.screenshot({ path: `${dir}/${nm}-${n}.png` });
    const open = async i => { await p.evaluate(i => TR.play('rotation', i), i); await p.waitForTimeout(80); if (nm === 'm') A.ok(await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1), 'perlu skrol: misi ' + (i + 1)); A.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); };
    const xy = (x, y) => p.evaluate(([x, y]) => { const S = TR.ctx.stage, r = S.svg.getBoundingClientRect(), k = r.width / S.svg.viewBox.baseVal.width; return [r.left + S.X(x) * k, r.top + S.Y(y) * k]; }, [x, y]);
    const path_ = async (pts, hold) => { await p.evaluate(() => scrollTo(0, 0)); await p.mouse.move(...await xy(...pts[0])); await p.mouse.down(); for (const q of pts.slice(1)) await p.mouse.move(...await xy(...q), { steps: 3 }); if (hold) await hold(); await p.mouse.up(); await p.waitForTimeout(170); };
    // pusing dari titik s mengelilingi c sebanyak deg, seperti jari memutar roda
    const wheel = (c, s, deg, hold) => { const q = [s], n = Math.ceil(Math.abs(deg) / 15); for (let i = 1; i <= n; i++) { const a = deg * i / n * Math.PI / 180, x = s[0] - c[0], y = s[1] - c[1]; q.push([c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]); } return path_(q, hold); };
    const tap = async (x, y) => { await p.evaluate(() => scrollTo(0, 0)); const c = await xy(x, y); touch ? await p.touchscreen.tap(...c) : await p.mouse.click(...c); await p.waitForTimeout(40); };
    const btn = t => p.locator('.play .btn', { hasText: t }).first(), idle = () => p.waitForFunction(() => !TR.inst.busy), seg = t => p.locator('.play .sg', { hasText: t }).first().click();
    const table = async () => { const [P, Q, eP, eQ] = await p.evaluate(() => { const t = c => [...document.querySelectorAll('.coords .cb ' + c)].map(e => e.textContent.replace(/^[A-H]′?/, '')), o = TR.inst.pts; return [t('.c-obj'), t('.c-img'), o.map(TR.txt.co), TR.geo.apply(TR.inst.T, o).map(TR.txt.co)]; }); A.deepEqual(P, eP); A.deepEqual(Q, eQ); };
    const go = async () => { await table(); await btn('Putar').click(); await idle(); };
    const toast = re => p.waitForFunction(s => new RegExp(s).test(document.querySelector('#toast.on')?.textContent || ''), re, { timeout: 4000 });
    const won = async (i, n = 3) => { await p.waitForSelector('.sheet.win', { timeout: 6000 }); A.equal(await p.locator('.ws .star.on').count(), n, 'kristal misi ' + (i + 1)); if (i === 0 || i === 5) { await p.waitForTimeout(700); await shot('win' + (i + 1)); } };
    const len = () => p.evaluate(() => +document.querySelector('.mv b').textContent), get = k => p.evaluate(k => TR.inst[k], k), pil = async (t, d, dir) => { await seg(t + '('); await seg(d + '°'); await seg(dir); };

    // 1: sudut kosong, arah salah, undur, kemudian seret objek seperti roda
    await open(0); await btn('Putar').click(); await toast('masih 0'); await wheel([0, 0], [-3.7, 3.7], 88); A.equal(await get('a'), 90); await go(); await toast('belum sepadan'); A.equal(await len(), 1); await btn('Undur').click(); await idle(); A.equal(await len(), 0);
    await wheel([0, 0], [-3.7, 3.7], -100, () => shot('1drag')); A.equal(await get('a'), -90); await go(); await won(0);
    // seretan boleh melepasi 180, dan 270 lawan juga diterima
    await open(0); await wheel([0, 0], [-3.7, 3.7], 262); A.equal(await get('a'), 270); await go(); await won(0);
    // 2: 180 dari mana-mana arah
    await open(1); await seg('180°'); await seg('Ikut arah'); await shot('2'); await go(); await won(1);
    // 3: pusat dicari dengan seretan, ketikan dan stepper; alat pembahagi
    await open(2); await seg('90°'); await go(); await toast('pusatnya belum'); await btn('Undur').click(); await idle(); await btn('Pembahagi').click(); await path_([[0, 0], [2, -3]]); A.deepEqual(await get('c'), [2, -3]); await tap(-3, -4); A.deepEqual(await get('c'), [-3, -4]);
    await path_([[-3, -4], [1, -3]]); await p.locator('.xy .stepper').nth(1).locator('.sb').last().click(); A.deepEqual(await get('c'), [1, -2]); await wheel([1, -2], [3, 1], 92); await shot('3'); await go(); await won(2);
    // 4: ketik tiang di papan
    await open(3); await tap(-1, -4); A.deepEqual(await get('c'), [-1, -4]); await seg('180°'); await shot('4'); await go(); await tap(-5, -1); await seg('90°'); await seg('Lawan'); await shot('4b'); await go(); await won(3);
    // 5: jalan pendek terkena dinding, tidak dikira
    await open(4); await shot('5'); await seg('180°'); await seg('Ikut arah'); await btn('Putar').click(); await toast('terkena dinding'); await shot('5hit'); await idle(); A.equal(await len(), 0);
    await seg('Lawan'); await go(); await pil('Q', 90, 'Lawan'); await btn('Putar').click(); await toast('360° − 90°'); await idle(); A.equal(await len(), 1); await wheel([5, 4], await p.evaluate(() => TR.geo.centroid(TR.inst.pts)), -350); A.equal(await get('a'), -270); await go(); await won(4);
    // 6: tiang sekali guna
    await open(5); await shot('6'); await pil('P', 180, 'Lawan'); await go(); await shot('6b'); await seg('P('); await toast('sudah digunakan'); await pil('S', 90, 'Ikut'); await go(); await pil('R', 270, 'Ikut'); await go(); await won(5);
    // terkeluar dari grid
    await open(3); await pil('Q', 90, 'Lawan'); await btn('Putar').click(); await p.waitForTimeout(60); await idle();
    // makmal
    await open(-1); await shot('free'); const P0 = await get('pts'); await path_([[3.7, 2.7], [2.7, 3.7]]); A.deepEqual(await get('pts'), P0.map(o => [o[0] - 1, o[1] + 1])); await path_([[5, 3], [6, -1]]); A.deepEqual((await get('pts'))[1], [6, -1]); await path_([[-1, 0], [-2, -1]]); A.deepEqual(await get('c'), [-2, -1]);
    await p.locator('.sld input').evaluate(e => { e.value = 45; e.dispatchEvent(new Event('input')); }); await table(); A.equal(await get('a'), 45); await seg('Ikut arah'); A.equal(await get('a'), -45); await shot('free2'); await go(); await btn('Undur').click(); await idle(); await table(); await seg('Bucu A'); await p.locator('.xy .sb').first().click(); await table();
    await p.close();
  }));
  await b.close(); A.deepEqual(errs, []); console.log('e2e rotation lulus');
})().catch(e => { console.error(e); process.exit(1); });
