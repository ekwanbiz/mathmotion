/* node tests/kempen.e2e.js [lebar tinggi] : satu pemain baharu bermain 30 misi berturut-turut melalui UI sebenar, satu salah setiap misi biasa. */
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert'), { execFileSync } = require('child_process');
const { chromium } = require('/opt/node-tools/node_modules/playwright'), solvers = require('./solvers.js');
const W = +process.argv[2] || 390, H = +process.argv[3] || 844, OUT = `/tmp/kempen-${W}-${process.argv[4] || 0}.html`, SH = `/tmp/kempen-${W}-${process.argv[4] || 0}`, t = s => `[data-t="${s}"]`;
const Z = process.argv[4] ? +process.argv[4] : 0; /* pilihan: hanya zon ini, zon sebelumnya ditanda siap */
fs.mkdirSync(SH, { recursive: true }); execFileSync('node', [path.join(__dirname, '../build.js'), '--out', OUT]);
(async () => {
  const srv = require('http').createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(fs.readFileSync(OUT)); }); await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const br = await chromium.launch(), p = await (await br.newContext({ viewport: { width: W, height: H }, hasTouch: true, isMobile: true })).newPage(), errs = [];
  p.setDefaultTimeout(20000); p.on('pageerror', e => errs.push(e.stack)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  const scrn = () => p.evaluate(() => document.querySelector('#app').dataset.screen), S = () => p.evaluate(() => JSON.parse(JSON.stringify(AH.debug.state)));
  let id = '-', step = '';
  try {
    await p.goto(`http://127.0.0.1:${srv.address().port}/`); while (await scrn() === 'intro0') { await p.mouse.click(W / 2, 300); await p.waitForTimeout(300); }
    await p.click(t('intro-skip')); await p.fill(t('name-input'), 'Aiman7'); await p.click(t('name-save')); await p.waitForSelector('#app[data-screen=home]');
    let all = await p.evaluate(() => AH.logic.list().map(m => ({ id: m.id, z: m.zone, boss: m.boss, ch: m.challenges })));
    if (Z) { await p.evaluate(z => { AH.logic.list().filter(m => m.zone < z).forEach(m => AH.logic.complete(AH.debug.state, m, { wrongs: 1, hints: 0, bypassed: 0, n: m.challenges.length })); AH.debug.save(); }, Z); await p.reload(); await p.waitForSelector('#app[data-screen=home]'); all = all.filter(m => m.z === Z); }
    for (const m of all) {
      id = m.id; step = 'mula'; await p.click(t('nav-home')); await p.click(t('start-mission')); await p.waitForSelector('#app[data-screen=brief]'); await p.click(t('begin'));
      if (!m.boss) for (let i = 0; i < 4; i++) {
        step = m.ch[i].id; await p.waitForFunction(k => document.querySelector('.ap-board') && document.querySelectorAll('.ap-pg .on').length === k, i);
        if (i === 1) await solvers.wrong(p, m.ch[i], { rootSel: '.ap-board' }); await solvers.solve(p, m.ch[i], { rootSel: '.ap-board' }); await p.click(t('next'));
      } else for (let k = 0; k < 14; k++) {
        const i = await p.waitForFunction(() => { if (document.querySelector('#app').dataset.screen !== 'boss') return 'tamat'; const b = [...document.querySelectorAll('[data-t^="boss-node-"]')].find(b => !b.disabled && !b.matches('[aria-disabled=true]') && b.offsetParent && !/broken|down|is-off/.test(b.className)); return b && b.dataset.t.slice(10); }).then(h => h.jsonValue()); if (i === 'tamat') break;
        step = m.ch[+i].id; await p.click(t('boss-node-' + i)); await p.waitForSelector('.ap-board'); await solvers.solve(p, m.ch[+i], { rootSel: '.ap-board' }); await p.click(t('next'));
        for (let x = 0; x < 3; x++) { await p.click(t('exploit')); await p.waitForTimeout(1600); if (!await p.locator(t('exploit')).count()) break; }
      }
      step = 'keputusan'; await p.waitForSelector('#app[data-screen=result]'); await p.waitForTimeout(500); const s = await S(); assert(s.missions[id] && s.missions[id].stars >= 1, 'tiada bintang'); assert.deepEqual(errs, []);
      if (m.boss) await p.screenshot({ path: `${SH}/${id}.png` });
      if (id === 'z5b') await p.click(t('result-next')); else { step = 'result-next'; for (let x = 0; x < 20 && await scrn() === 'result'; x++) { await p.click(t('result-next'), { timeout: 4000 }).catch(() => p.mouse.click(W / 2, 40)); await p.waitForTimeout(300); } }
      if (id !== 'z5b') { if (await p.locator(t('back')).count()) await p.click(t('back')); }
      console.log('ok', id, 'bintang', s.missions[id].stars, 'xp', s.xp, 'coins', s.coins);
    }
    if (Z && Z < 5) { assert.deepEqual(errs, []); console.log(`LULUS zon ${Z} ${W}x${H}`); process.exit(0); }
    step = 'penamat'; await p.waitForSelector('#app[data-screen=ending]'); await p.waitForTimeout(800); await p.screenshot({ path: `${SH}/penamat.png` }); await p.click(t('ending-done'));
    const a = await S(); await p.reload(); await p.waitForSelector('#app[data-screen=home]'); const b = await S(); assert.deepEqual(b.missions, a.missions); assert.equal(b.xp, a.xp); assert.equal(Object.keys(b.missions).length, 30); assert.deepEqual(errs, []);
    console.log(`LULUS ${W}x${H}: 30/30 misi, xp ${b.xp}, zon ${b.zones}, pencapaian ${Object.keys(b.ach)}`); process.exit(0);
  } catch (e) { await p.screenshot({ path: `${SH}/GAGAL.png` }); console.log('GAGAL', id, step, await scrn(), String(e.stack).slice(0, 900), errs); process.exit(1); }
})();
