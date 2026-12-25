// Main semua misi Transformation Puzzle melalui UI sebenar. node tests/e2e-puzzle.js <html> [folder tangkap layar]
const { chromium } = require(process.env.PW || '/opt/node22/lib/node_modules/playwright'), A = require('assert/strict'), path = require('path');
const file = 'file://' + path.resolve(process.argv[2]), dir = process.argv[3];
(async () => {
  const b = await chromium.launch(), errs = [];
  await Promise.all([['m', 390, 844, true], ['s', 360, 640, true], ['d', 1280, 800, false]].filter(v => !process.env.SAIZ || (v[1] + '') === process.env.SAIZ).map(async ([nm, w, h, touch]) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: touch }); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.goto(file); await p.evaluate(() => TR.save.set({ all: true }));
    const shot = n => dir && p.screenshot({ path: `${dir}/${nm}-${n}.png` });
    const fits = async s => { if (nm === 'm') A.ok(await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1), 'perlu skrol: ' + s); A.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'melimpah: ' + s); };
    const open = async i => { await p.evaluate(i => TR.play('puzzle', i), i); await p.waitForTimeout(80); await fits('misi ' + (i + 1)); };
    const xy = (x, y) => p.evaluate(([x, y]) => { const S = TR.ctx.stage, r = S.svg.getBoundingClientRect(), k = r.width / S.svg.viewBox.baseVal.width; return [r.left + S.X(x) * k, r.top + S.Y(y) * k]; }, [x, y]);
    const drag = async (...pts) => { await p.evaluate(() => scrollTo(0, 0)); await p.mouse.move(...await xy(...pts[0])); await p.mouse.down(); for (const q of pts.slice(1)) await p.mouse.move(...await xy(...q), { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(40); };
    const btn = t => p.locator('.play .btn', { hasText: t }).first(), idle = () => p.waitForFunction(() => !TR.inst.busy), seg = t => p.locator('.play .sg', { hasText: t }).first().click(), get = k => p.evaluate(k => TR.inst[k], k);
    const table = async () => { const [P, Q, eP, eQ] = await p.evaluate(() => { const t = c => [...document.querySelectorAll('.coords .cb ' + c)].map(e => e.textContent.replace(/^[A-H]′?/, '')), q = TR.ctx.mission; return [t('.c-obj'), t('.c-img'), TR.inst.pts.map(TR.txt.co), TR.geo.chain(q.solution, q.obj).map(TR.txt.co)]; }); A.deepEqual(P, eP); A.deepEqual(Q, eQ); };
    const go = async () => { await table(); await btn('Aktifkan').click(); await idle(); }, note = async re => A.match(await p.locator('.rd').textContent(), re);
    const toast = re => p.waitForFunction(s => new RegExp(s).test(document.querySelector('#toast.on')?.textContent || ''), re, { timeout: 4000 }), len = () => p.evaluate(() => +document.querySelector('.mv b').textContent);
    const won = async (i, n = 3) => { await p.waitForSelector('.sheet.win', { timeout: 6000 }); A.equal(await p.locator('.ws .star.on').count(), n, 'kristal misi ' + (i + 1)); if (i > 2) { await p.waitForTimeout(700); await shot('win' + (i + 1)); } };
    const tip = async to => { const [A, v] = [(await get('pts'))[0], (await get('T')).v]; await drag([A[0] + v[0], A[1] + v[1]], to); };
    const setV = async (x, y) => { const v = (await get('T')).v; await step(0, v[0] < x, Math.abs(x - v[0])); await step(1, v[1] < y, Math.abs(y - v[1])); };
    const step = async (i, up, n) => { const b = p.locator('.par .stepper:visible').nth(i).locator('.sb').nth(up ? 1 : 0); for (let k = 0; k < n; k++) await b.click(); };

    // 1: imbas dengan seretan, pasangan salah, vektor salah, kemudian seret anak panah
    await open(0); await drag([-3, 2], [4, 0]); await toast('B mesti disambung'); A.equal(await get('links'), 0); await drag([-3, 2], [5, -3]); A.equal(await get('links'), 1); await drag([2, -4], [-6, 1]); A.equal(await get('links'), 2);
    await seg('Garis AA'); await p.waitForFunction(() => TR.inst.links === 4); await note(/selari dan sama panjang: 9.43/); await shot('1'); await tip([2, -2]); A.deepEqual((await get('T')).v, [8, -3]); await btn('Aktifkan').click(); await toast('2 unit ke bawah'); await shot('1miss'); await idle(); A.equal(await len(), 1); await fits('diagnosis');
    await drag([2, -2], [2, -4]); await go(); await won(0, 2);
    await open(0); await tip([2, -4]); await go(); await won(0);
    // 2: jenis salah, garis hampir betul, kemudian seret cermin
    await open(1); await seg('Orientasi'); await p.waitForTimeout(500); await shot('2'); await note(/songsang/); await btn('Aktifkan').click(); await toast('bukan translasi'); await idle(); await seg('Pantulan'); await drag([0, -6], [2, -6]); await btn('Aktifkan').click(); await toast('terkeluar'); await drag([2, -6], [1, -6]); await seg('Pembahagi'); await note(/satu garis/); await go(); await won(1, 2);
    await open(1); await seg('Pantulan'); await drag([0, -6], [1, -6]); await go(); await won(1);
    // 3: seret pemegang sudut melalui 270 lawan (setara 90 ikut)
    await open(2); await seg('Putaran'); await btn('Aktifkan').click(); await toast('sudut atau arah'); await idle(); await drag([0, 1.9], [-1.4, 1.4], [-1.9, 0], [-1.4, -1.4], [0, -1.9]); A.equal((await get('T')).d, 270); await shot('3'); await go(); await won(2, 2);
    // 4: perangkap simetri ditolak kerana label
    await open(3); await seg('Pantulan'); await step(0, false, 1); await btn('Aktifkan').click(); await toast('bucunya tidak sepadan'); await shot('4miss'); await idle(); await seg('Putaran'); await seg('Pembahagi'); await note(/bertemu/); await drag([0, 0], [-1, 5]); A.deepEqual((await get('T')).c, [-1, 5]); await shot('4'); await fits('putaran'); await go(); await won(3, 2);
    // 5: pantulan lalu translasi, dan urutan songsang dengan garis lain
    await open(4); await seg('y = k'); await step(0, true, 1); await go(); await note(/arah sisi sudah sepadan/); await shot('5b'); A.equal(await len(), 1); await btn('Undur').click(); await idle(); A.equal(await len(), 0); await go(); await setV(7, -1); await go(); await won(4);
    await open(4); await seg('Translasi'); await setV(7, -1); await go(); await seg('y = k'); A.equal((await get('T')).l, 'x'); await go(); await won(4);
    await open(4); await go(); await setV(-2, -1); await go(); await toast('Semua rune'); await btn('Undur').click(); await idle();
    // 6: zon retak, rune sekali guna, tamat
    await open(5); await shot('6'); await seg('Pantulan'); await seg('paksi-y'); await shot('6m'); await btn('Aktifkan').click(); await toast('zon retak'); A.equal(await len(), 0); await seg('Putaran'); await seg('Ikut'); await shot('6r'); await go(); await seg('Putaran'); await toast('sudah digunakan'); await seg('Pantulan'); await seg('paksi-y'); await go(); await seg('Garis AA'); await p.waitForFunction(() => TR.inst.links === 3); await note(/2.83/); await setV(2, 2); await go(); await won(5);
    await p.close();
  }));
  await b.close(); A.deepEqual(errs, []); console.log('e2e puzzle lulus');
})().catch(e => { console.error(e); process.exit(1); });
