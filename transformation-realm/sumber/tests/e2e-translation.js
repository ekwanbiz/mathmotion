// Main semua misi Translation Runner melalui UI sebenar. Guna: node tests/e2e-translation.js /tmp/translation.html [folder gambar]
const { chromium } = require(process.env.PW || '/opt/node22/lib/node_modules/playwright'), A = require('node:assert/strict'), path = require('path');
const url = 'file://' + path.resolve(process.argv[2] || '/tmp/translation.html'), shots = process.argv[3];
(async () => {
  const b = await chromium.launch(), errs = [];
  const open = async (w, h, touch) => { const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: touch, deviceScaleFactor: touch ? 2 : 1 }); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); await p.goto(url); await p.evaluate(() => TR.save.set({ all: true, snd: false })); return p; };
  const shot = (p, n) => shots && p.screenshot({ path: `${shots}/${n}.png` });
  const px = (p, q) => p.evaluate(q => { const S = TR.ctx.stage, r = S.svg.getBoundingClientRect(), k = r.width / S.svg.viewBox.baseVal.width; return [r.left + S.X(q[0]) * k, r.top + S.Y(q[1]) * k]; }, q);
  const drag = async (p, a, c) => { const [x, y] = await px(p, a), [u, v] = await px(p, c); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move((x + u) / 2, (y + v) / 2, { steps: 4 }); await p.mouse.move(u, v, { steps: 4 }); await p.mouse.up(); };
  const P = p => p.evaluate(() => TR.inst.P), V = p => p.evaluate(() => TR.inst.v), mid = P => [P.reduce((s, q) => s + q[0], 0) / P.length, P.reduce((s, q) => s + q[1], 0) / P.length];
  const table = async p => { const [t, e] = await p.evaluate(() => { const I = TR.inst, m = TR.ctx.mission, c = TR.txt.co, L = 'ABCD', Q = m.launch ? m.dock : TR.geo.apply({ t: 'T', v: I.v }, I.P); return [document.querySelector('.coords .cb').innerText.replace(/\s/g, ''), I.P.map((q, i) => L[i] + c(q) + L[i] + '′' + c(Q[i])).join('').replace(/\s/g, '')]; }); A.equal(t, e); };
  const idle = p => p.waitForFunction(() => !TR.inst.busy), jump = p => p.click('.pa .pri');
  const step = async (p, row, to) => { for (let i = 0; i < 30; i++) { const n = +(await p.locator('.stepper output').nth(row).innerText()).replace('−', '-'); if (n === to) return; await p.locator('.stepper').nth(row).locator('button').nth(to > n ? 1 : 0).click(); } A.fail('stepper'); };
  const win = async p => { await p.waitForSelector('.sheet.win'); A.equal(await p.locator('.ws .star.on').count(), 3); };
  const fits = async p => A.ok(await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1 && document.documentElement.scrollWidth <= innerWidth), 'tidak muat satu skrin');

  for (const [w, h, touch] of [[390, 844, true], [1280, 800, false], [360, 640, true]].filter(v => !process.env.SAIZ || JSON.stringify(v).includes(process.env.SAIZ))) {
    const p = await open(w, h, touch), tag = w + '-';
    for (let i = 0; i < 6; i++) {
      await p.evaluate(i => TR.play('translation', i), i); await table(p); await shot(p, tag + (i + 1)); if (h > 700) await fits(p);
      const q = await p.evaluate(() => TR.ctx.mission);
      if (q.launch) {
        await jump(p); await idle(p); A.equal(await p.evaluate(() => TR.inst.used), 1); await p.evaluate(i => TR.play('translation', i), i);
        const a = await P(p), c = mid(a), s = q.solution[0];
        if (touch) await drag(p, c, [c[0] + s[0] - a[0][0], c[1] + s[1] - a[0][1]]); else { await step(p, 0, s[0]); await step(p, 1, s[1]); }
        A.deepEqual((await P(p))[0], s); await table(p); await shot(p, tag + '6b'); await jump(p); await win(p); continue;
      }
      for (const [k, v] of q.solution.entries()) {
        const a = await P(p), c = mid(a);
        if (q.gems && k % 2) await p.locator('.sg').nth(q.gems.findIndex(g => g + '' === v + '')).click();
        else if (i % 2 && !q.gems) { await step(p, 0, v[0]); await step(p, 1, v[1]); }
        else if (k === 1) { await drag(p, a[0], [a[0][0] + v[0], a[0][1] + v[1]]); } // hujung anak panah
        else await drag(p, c, [c[0] + v[0] + .2, c[1] + v[1] - .2]);
        A.deepEqual(await V(p), v); await table(p); if (k < 2) await shot(p, tag + (i + 1) + 'v' + k);
        await jump(p); if (k < q.solution.length - 1) await idle(p);
      }
      await win(p); await p.waitForTimeout(700); await shot(p, tag + (i + 1) + 'w');
    }
    // langgar dinding, keluar papan, undur
    await p.evaluate(() => TR.play('translation', 2)); const s0 = await P(p); await p.evaluate(() => TR.inst.setV([9, 0])); await jump(p); await p.waitForSelector('.wall.lit'); await p.waitForTimeout(350); await shot(p, tag + 'langgar'); A.match(await p.innerText('#toast'), /terkena dinding/); await idle(p); A.deepEqual(await P(p), s0); A.equal(await p.evaluate(() => TR.inst.used), 0);
    await p.evaluate(() => TR.inst.setV([-4, 3])); await jump(p); A.match(await p.innerText('#toast'), /luar papan/); await shot(p, tag + 'luar'); A.deepEqual(await P(p), s0);
    await p.evaluate(() => TR.play('translation', 1)); await p.evaluate(() => TR.inst.setV([-9, 0])); await jump(p); await idle(p); A.equal(await p.locator('.orb.taken').count(), 1); await p.click('.pa .sec'); await idle(p); A.equal(await p.locator('.orb.taken').count(), 0); A.equal(await p.evaluate(() => TR.inst.used), 0);
    // makmal bebas
    await p.evaluate(() => TR.play('translation', -1)); await fits(p).catch(e => { if (h > 700) throw e; }); await drag(p, (await P(p))[2], [-5, 1]); A.deepEqual((await P(p))[2], [-5, 1]); await table(p); await step(p, 0, -4); A.deepEqual((await P(p))[2], [-4, 1]);
    const a = await P(p), v = await V(p); await drag(p, [a[0][0] + v[0], a[0][1] + v[1]], [a[0][0] + 8, a[0][1] - 2]); A.deepEqual(await V(p), [8, -2]); await table(p); await shot(p, tag + 'bebas'); await jump(p); await idle(p); A.deepEqual((await P(p))[0], [3, -5]); await table(p);
    await p.close();
  }
  A.deepEqual(errs, []); await b.close(); console.log('translation e2e: lulus');
})().catch(e => { console.error(e); process.exit(1); });
