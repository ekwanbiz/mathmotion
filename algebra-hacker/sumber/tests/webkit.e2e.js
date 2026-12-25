/* xvfb-run node tests/webkit.e2e.js <zon> <port> : main satu zon dalam enjin WebKitGTK melalui WebDriver (penyelesai sama) */
'use strict';
const fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process'), assert = require('assert'), solvers = require('./solvers.js');
const Z = +process.argv[2] || 1, PT = +process.argv[3] || 4501, OUT = `/tmp/wk-${Z}.html`, MB = execFileSync('sh', ['-c', 'find /usr/lib -name MiniBrowser -type f | head -1']).toString().trim(), wait = ms => new Promise(r => setTimeout(r, ms));
execFileSync('node', [path.join(__dirname, '../build.js'), '--out', OUT]);
(async () => {
  const srv = require('http').createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(fs.readFileSync(OUT)); }); await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const drv = spawn('WebKitWebDriver', ['--port=' + PT], { stdio: 'ignore' }); await wait(800); let sid = '', code = 1, where = 'mula';
  const rq = async (m, u, b) => { const r = await (await fetch(`http://127.0.0.1:${PT}${u}`, { method: m, body: b ? JSON.stringify(b) : undefined })).json(); if (r.value && r.value.error) throw new Error(r.value.error + ' ' + r.value.message); return r.value; };
  const p = {
    evaluate: async (f, a) => { const r = await rq('POST', `/session/${sid}/execute/async`, { script: `var cb=arguments[arguments.length-1];Promise.resolve().then(()=>(${f})(arguments[0])).then(v=>cb({v:v===undefined?null:v}),e=>cb({e:String(e)}))`, args: [a === undefined ? null : a] }); if (r.e) throw new Error(r.e); return r.v; },
    waitForTimeout: wait,
    waitForFunction: async (f, a, o) => { const end = Date.now() + ((o && o.timeout) || 20000); for (;;) { const v = await p.evaluate(f, a); if (v) return { jsonValue: () => v }; if (Date.now() > end) throw new Error('tamat masa: ' + f); await wait(60); } },
    waitForSelector: (s, o) => p.waitForFunction(s => { const e = document.querySelector(s); return !!e && e.getClientRects().length > 0; }, s, o),
    mouse: { click: (x, y) => rq('POST', `/session/${sid}/actions`, { actions: [{ type: 'pointer', id: 'm', parameters: { pointerType: 'mouse' }, actions: [{ type: 'pointerMove', duration: 0, x: Math.round(x), y: Math.round(y) }, { type: 'pointerDown', button: 0 }, { type: 'pointerUp', button: 0 }] }] }) },
    shot: async f => fs.writeFileSync(f, Buffer.from(await rq('GET', `/session/${sid}/screenshot`), 'base64'))
  };
  const t = s => `[data-t="${s}"]`, click = async s => { await p.waitForFunction(s => { const e = document.querySelector(s); if (!e || e.disabled) return false; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!h && (e === h || e.contains(h)); }, s); await wait(60); const r = await p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s); await p.mouse.click(r[0], r[1]); };
  try {
    const s = await rq('POST', '/session', { capabilities: { alwaysMatch: { 'webkitgtk:browserOptions': { binary: MB, args: ['--automation'] } } } }); sid = s.sessionId;
    await rq('POST', `/session/${sid}/window/rect`, { width: 430, height: 900 }); await rq('POST', `/session/${sid}/url`, { url: `http://127.0.0.1:${srv.address().port}/` });
    await p.evaluate(z => { window.__e = []; localStorage.setItem('algebraHacker.v1', JSON.stringify({ v: 1, name: 'Aiman7', seen: { intro: true } })); }); await rq('POST', `/session/${sid}/refresh`, {});
    await p.evaluate(z => { window.__e = []; addEventListener('error', e => __e.push(e.message)); addEventListener('unhandledrejection', e => __e.push(String(e.reason))); AH.logic.list().filter(m => m.zone < z).forEach(m => AH.logic.complete(AH.debug.state, m, { wrongs: 1, hints: 0, bypassed: 0, n: m.challenges.length })); AH.debug.save(); }, Z);
    console.log(await p.evaluate(() => navigator.userAgent + ' ' + innerWidth + 'x' + innerHeight)); const all = await p.evaluate(z => AH.logic.list().filter(m => m.zone === z).map(m => ({ id: m.id, boss: m.boss, ch: m.challenges })), Z);
    await p.shot(`/tmp/wk-${Z}-home.png`);
    for (const m of all) {
      where = m.id; await p.evaluate(i => AH.debug.go('brief', { m: i }), m.id); await click(t('begin'));
      if (!m.boss) for (let i = 0; i < 4; i++) { where = m.ch[i].id; await p.waitForFunction(k => document.querySelector('.ap-board') && document.querySelectorAll('.ap-pg .on').length === k, i); await solvers.solve(p, m.ch[i], { rootSel: '.ap-board' }); if (!i) await p.shot(`/tmp/wk-${m.id}.png`); await click(t('next')); }
      else for (let k = 0; k < 14; k++) {
        const i = await (await p.waitForFunction(() => { if (document.querySelector('#app').dataset.screen !== 'boss') return 'tamat'; const b = [...document.querySelectorAll('[data-t^="boss-node-"]')].find(b => !b.disabled && !b.matches('[aria-disabled=true]') && b.offsetParent && !/broken|down|is-off/.test(b.className)); return b && b.dataset.t.slice(10); })).jsonValue(); if (i === 'tamat') break; if (!k) await wait(2500), await p.shot(`/tmp/wk-${m.id}.png`);
        where = m.ch[+i].id; await click(t('boss-node-' + i)); await solvers.solve(p, m.ch[+i], { rootSel: '.ap-board' }); await click(t('next')); for (let x = 0; x < 3; x++) { await click(t('exploit')); await wait(1600); if (!await p.evaluate(s => !!document.querySelector(s), t('exploit'))) break; }
      }
      await p.waitForSelector('#app[data-screen=result]'); await wait(300); assert(await p.evaluate(i => !!AH.debug.state.missions[i], m.id)); assert.deepEqual(await p.evaluate(() => window.__e), []); console.log('ok', m.id);
    }
    console.log('LULUS WebKit zon', Z); code = 0;
  } catch (e) { console.log('GAGAL', where, String(e.stack).slice(0, 700)); if (sid) await p.shot(`/tmp/wk-${Z}-GAGAL.png`).catch(() => { }); }
  if (sid) await rq('DELETE', `/session/${sid}`).catch(() => { }); drv.kill(); process.exit(code);
})();
