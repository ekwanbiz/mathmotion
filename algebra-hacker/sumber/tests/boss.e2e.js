// node tests/boss.e2e.js [--shots dir] [--only teks] : ujian pertempuran boss (Ejen 4)
// Bahagian A guna playChallenge stub (terpencil). Bahagian B guna app sebenar + tests/solvers.js jika wujud.
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), assert = require('assert');
let pw; for (const m of ['playwright', '/opt/node-tools/node_modules/playwright', '/opt/node22/lib/node_modules/playwright']) { try { pw = require(m); break; } catch (e) { } }
const root = path.join(__dirname, '..'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ahboss-')), out = path.join(dir, 'b.html');
const si = process.argv.indexOf('--shots'), shots = si > 0 ? process.argv[si + 1] : null;
cp.execSync(`node ${path.join(root, 'build.js')} --out ${out}`, { stdio: 'pipe' });
const url = 'file://' + out, hasSolver = fs.existsSync(path.join(__dirname, 'solvers.js')), solver = hasSolver ? require('./solvers.js') : null;
let ok = 0, bad = 0; const errs = [];
const oi = process.argv.indexOf('--only'), only = oi > 0 ? process.argv[oi + 1] : null;
async function test(name, f) { if (only && !name.includes(only)) return; const t = Date.now(); try { await f(); ok++; console.log('  ok   ' + name + ' (' + ((Date.now() - t) / 1000).toFixed(1) + 's)'); } catch (e) { bad++; console.log('  GAGAL ' + name + '\n       ' + String(e.message).split('\n').slice(0, 6).join('\n       ')); } }

(async () => {
  const b = await pw.chromium.launch();
  async function page(o = {}) {
    const c = await b.newContext({ viewport: { width: o.w || 390, height: o.h || 844 }, hasTouch: true, reducedMotion: o.reduced ? 'reduce' : 'no-preference' }), p = await c.newPage();
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(url); await p.waitForTimeout(250); /* skrin but app */
    while (await p.locator('.fx-boot').count()) { await p.locator('.fx-boot').click({ timeout: 2000 }).catch(() => 0); await p.waitForTimeout(200); }
    /* bar melekat boleh melindungi sasaran solver; solver menatal hanya jika sasaran di luar skrin */
    await p.addStyleTag({ content: '.ap-tools,.bs-hud{position:static!important}' }); return p;
  }
  /* boss terpencil dengan playChallenge stub */
  async function mount(p, z, o = {}) {
    await p.evaluate(({ z, o }) => {
      document.getElementById('fx').innerHTML = ''; const app = document.getElementById('app'); app.innerHTML = ''; app.className = ''; const r = document.createElement('div'); app.appendChild(r);
      AH.playChallenge = (root, ch, op) => {
        const st = { wrongs: 0, hintsUsed: 0, bypassed: false, ms: 10 }; window._pc = { paused: false, live: true };
        root.innerHTML = '<p>' + ch.ask + '</p><button class="btn full" data-t="s-ok">BETUL</button><button class="btn full" data-t="s-bad">SALAH</button>';
        root.querySelector('[data-t=s-bad]').onclick = () => { if (window._pc.paused) return; st.wrongs++; AH.fx.denied('x'); op.onWrong(st); };
        root.querySelector('[data-t=s-ok]').onclick = async () => { if (window._pc.paused) return; op.onCorrect(st); await AH.fx.granted({ quick: true }); root.innerHTML = '<button class="btn pri full" data-t="next">TERUSKAN</button>'; root.querySelector('button').onclick = () => op.onSolved(st); };
        return { pause() { window._pc.paused = true; }, resume() { window._pc.paused = false; }, destroy() { window._pc.live = false; root.innerHTML = ''; } };
      };
      window._rv = 0; AH.reviveOffer = () => { window._rv++; return Promise.resolve(!!o.revive && window._rv < 2); };
      const names = ['WATCHDOG', 'VAULT WARDEN', 'REACTOR TITAN', 'CRYPT SPIDER', 'SENTINEL CORE'], types = ['password', 'matcher', 'balance', 'link', 'grid'];
      const zone = AH.content ? AH.content.zones[z - 1] : { id: z, name: 'ZON UJIAN', boss: { name: names[z - 1], taunts: ['Aku sudah menjejak kamu.', 'Kod kamu lemah.', 'Kamu tidak akan melepasi aku.', 'Cuba lagi.'], hitLines: ['Mustahil!', 'Firewall aku!', 'Berhenti!'], defeat: 'Sistem ... dilepaskan.' } };
      const m = AH.content ? zone.missions[5] : { id: 'z' + z + 'b', zone: z, boss: true, challenges: types.map((t, i) => ({ id: 'c' + i, type: t, skill: 'pekali', ask: 'Selesaikan', layer: 'LAPISAN ' + (i + 1) })) };
      window._end = null; window._quit = 0; window._n = 0;
      window._b = AH.boss.mount(r, m, { zone, onFinish: x => { window._n++; window._end = x; window._b.destroy(); }, onQuit: () => { window._quit++; window._b.destroy(); } });
    }, { z, o });
  }
  const dbg = p => p.evaluate(() => { const d = window._b.debug(); delete d.setTrace; return d; });
  const skip = async p => { await p.locator('.bs-intro').click({ timeout: 4000 }); await p.waitForSelector('.bs-intro', { state: 'detached' }); };
  const noX = async (p, w) => assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'skrol mendatar: ' + w);
  const shot = async (p, n) => { if (shots) { fs.mkdirSync(shots, { recursive: true }); await p.screenshot({ path: path.join(shots, n + '.png') }); } };
  const solveStub = async p => { await p.click('[data-t=s-ok]'); await p.click('[data-t=next]'); await p.waitForSelector('[data-t=exploit]'); };

  console.log('A. Boss terpencil');
  for (let z = 1; z <= 5; z++) await test('menang z' + z, async () => {
    const s = z % 2 ? { w: 360, h: 640 } : {}, p = await page(s); await mount(p, z); await noX(p, 'intro'); await skip(p); let last = 1000, fired = 0;
    for (let k = 0; k < 5; k++) {
      await noX(p, 'pilih'); const n = p.locator('.bs-node:not([disabled])'); assert.equal(await n.count(), 5 - k - (z === 2 && k < 2 ? 1 : 0), 'bilangan nod');
      await n.first().click(); await p.waitForSelector('[data-t=s-ok]'); await noX(p, 'selesai'); await solveStub(p); await noX(p, 'exploit');
      const shield = z === 5 && k === 3; await p.click('[data-t=exploit]'); fired++;
      if (shield) { await p.waitForFunction(() => window._b.debug().state === 'exploit'); assert.equal((await dbg(p)).hp, last, 'perisai mesti menyerap'); await p.click('[data-t=exploit]'); fired++; }
      if (k < 4) { await p.waitForFunction(k => { const d = window._b.debug(); return d.state === 'select' && d.left === 4 - k; }, k); const d = await dbg(p); assert(d.hp > 0 && d.hp < last, 'HP ' + d.hp); last = d.hp; }
      else { await p.waitForTimeout(400); assert.equal((await dbg(p)).hp, 0, 'HP mesti tepat 0'); }
    }
    await p.waitForFunction(() => window._end, null, { timeout: 40000 }); const e = await p.evaluate(() => [window._end, window._n]); assert.equal(e[0].win, true); assert.equal(e[0].wrongs, 0); assert(e[0].maxCombo >= 5); assert.equal(e[1], 1); assert.equal(fired, z === 5 ? 6 : 5); await p.context().close();
  });
  await test('kalah: kesilapan memenuhkan TRACE, integriti habis', async () => {
    const p = await page({ w: 360, h: 640 }); await mount(p, 5); await skip(p); await p.click('[data-t=boss-node-0]');
    for (let i = 0; i < 60 && !(await p.evaluate(() => window._end)); i++) { await p.evaluate(() => { const b = document.querySelector('[data-t=s-bad]'); if (b) b.click(); }); await p.waitForTimeout(260); }
    await p.waitForFunction(() => window._end, null, { timeout: 8000 }); const e = await p.evaluate(() => [window._end, window._rv, window._n]); assert.equal(e[0].win, false); assert(e[0].wrongs >= 15, 'wrongs ' + e[0].wrongs); assert.equal(e[1], 1); assert.equal(e[2], 1); await p.context().close();
  });
  await test('hidup semula: Extra Attempt menyambung cabaran yang sama', async () => {
    const p = await page(); await mount(p, 1, { revive: true }); await skip(p); await p.click('[data-t=boss-node-1]'); await p.waitForSelector('[data-t=s-ok]');
    for (let i = 3; i > 0; i--) { await p.evaluate(() => window._b.debug().setTrace(99.9)); await p.waitForFunction(i => { const d = window._b.debug(); return (d.integ === i - 1 || (i === 1 && d.integ === 2)) && !d.attacking; }, i, { timeout: 8000 }); }
    const d = await dbg(p); assert.equal(d.integ, 2); assert.equal(d.state, 'solve'); assert(d.trace < 2); assert.equal(await p.evaluate(() => window._pc.paused), false); await solveStub(p); await p.click('[data-t=exploit]'); await p.waitForFunction(() => window._b.debug().left === 4); await p.context().close();
  });
  await test('keluar: panel sendiri menjeda TRACE, batal dan sah', async () => {
    const p = await page({ w: 360, h: 640 }); await mount(p, 1); await skip(p); await p.click('[data-t=boss-node-0]'); await p.waitForSelector('[data-t=s-ok]'); await p.evaluate(() => window._b.debug().setTrace(30));
    await p.click('[data-t=quit]'); const a = (await dbg(p)).trace; await p.waitForTimeout(900); assert.equal((await dbg(p)).trace, a); assert.equal(await p.evaluate(() => window._pc.paused), true); await noX(p, 'panel');
    await p.click('[data-t=quit-no]'); await p.waitForTimeout(500); assert((await dbg(p)).trace > a); assert.equal(await p.evaluate(() => window._pc.paused), false);
    await p.click('[data-t=quit]'); await p.click('[data-t=quit-yes]'); assert.deepEqual(await p.evaluate(() => [window._quit, window._n, document.querySelectorAll('.bs').length, window._pc.live]), [1, 0, 0, false]); await p.context().close();
  });
  await test('tab tersembunyi dan penerangan menjeda TRACE', async () => {
    const p = await page(); await mount(p, 3); await skip(p); await p.click('[data-t=boss-node-0]'); await p.waitForSelector('[data-t=s-ok]'); await p.evaluate(() => { window._b.debug().setTrace(50); });
    await p.waitForTimeout(500); assert((await dbg(p)).trace > 50);
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); const a = (await dbg(p)).trace; await p.waitForTimeout(700); assert.equal((await dbg(p)).trace, a);
    await p.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(500); assert((await dbg(p)).trace > a);
    await p.click('[data-t=s-ok]'); await p.waitForSelector('[data-t=next]'); const c = (await dbg(p)).trace; await p.waitForTimeout(600); assert.equal((await dbg(p)).trace, c); await p.context().close();
  });
  await test('sasaran sentuh sekurang-kurangnya 44px, semua muat pada 360x640', async () => {
    const p = await page({ w: 360, h: 640 });
    for (let z = 1; z <= 5; z++) { await mount(p, z); await skip(p); const r = await p.evaluate(() => ({ small: [...document.querySelectorAll('.bs button')].filter(b => { const q = b.getBoundingClientRect(); return q.width && (q.width < 44 || q.height < 44); }).length, h: document.documentElement.scrollHeight, clip: [...document.querySelectorAll('.bs-node')].filter(b => b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1).map(b => b.innerText) })); assert.equal(r.small, 0); assert(r.h <= 641, 'z' + z + ' tinggi ' + r.h); assert.deepEqual(r.clip, []); await p.evaluate(() => window._b.destroy()); }
    await p.context().close();
  });
  await test('gerakan dikurangkan: seluruh pertempuran masih boleh dimenangi', async () => {
    const p = await page({ reduced: true }); await mount(p, 4); await skip(p);
    for (let k = 0; k < 5; k++) { await p.waitForFunction(() => window._b.debug().state === 'select'); await p.locator('.bs-node:not([disabled])').first().click(); await p.waitForSelector('[data-t=s-ok]'); await solveStub(p); await p.click('[data-t=exploit]'); await p.waitForTimeout(1200); }
    await p.waitForFunction(() => window._end && window._end.win, null, { timeout: 15000 }); await p.context().close();
  });
  await test('musnah pada bila-bila masa tanpa ralat', async () => {
    const p = await page(); for (const t of [50, 600, 1500]) { await mount(p, 5); await p.waitForTimeout(t); await p.evaluate(() => window._b.destroy()); } await mount(p, 2); await skip(p); await p.click('[data-t=boss-node-0]'); await p.waitForSelector('[data-t=s-ok]'); await solveStub(p); await p.click('[data-t=exploit]'); await p.evaluate(() => window._b.destroy()); await p.waitForTimeout(1800); assert.equal(await p.evaluate(() => document.querySelectorAll('.bs').length + window._n), 0); await p.context().close();
  });
  await test('semua kesan fx selesai dan tidak meninggalkan lapisan', async () => {
    for (const reduced of [false, true]) { const p = await page({ reduced }); await p.waitForTimeout(300); const r = await p.evaluate(async () => { const f = AH.fx, L = document.getElementById('fx'); L.innerHTML = ''; await Promise.all([f.granted({ sub: '`x = 5`' }), f.granted({ quick: true }), f.denied('a'), f.levelUp('X', 2), f.zoneOpen(2), f.zoneOpen({ id: 3, name: 'A' }), f.boot(['a', 'b']), f.flyCoins(null, null, 5), f.type(document.createElement('p'), 'abc')]); await new Promise(r => setTimeout(r, 900)); return L.children.length; }); assert.equal(r, 0); await p.context().close(); }
  });

  const appReady = fs.existsSync(path.join(root, 'src/app.js')) && fs.existsSync(path.join(root, 'src/content.js')) && fs.existsSync(path.join(root, 'src/mechanics.js'));
  if (appReady && solver) {
    console.log('B. App sebenar');
    for (let z = 1; z <= 5; z++) await test('menang z' + z + ' dengan mekanik sebenar', async () => {
      const p = await page(z % 2 ? { w: 360, h: 640 } : {}); await p.evaluate(() => { AH.debug.state.name = 'UJIAN'; AH.debug.state.seen.intro = true; }); await p.evaluate(z => { document.getElementById('fx').innerHTML = ''; AH.debug.go('boss', { m: 'z' + z + 'b' }); }, z); await skip(p); await p.waitForSelector('.bs-node:not([disabled])'); await shot(p, 'z' + z + '-pilih');
      const chs = await p.evaluate(z => AH.content.zones[z - 1].missions[5].challenges, z);
      for (let k = 0; k < 5; k++) {
        const t = await p.locator('.bs-node:not([disabled])').first().getAttribute('data-t'), i = +t.split('-').pop(); await p.click(`[data-t=${t}]`); await p.waitForSelector('.bs-board .ap-ch'); await p.waitForTimeout(150); await noX(p, 'cabaran ' + chs[i].type); await shot(p, 'z' + z + '-' + k + '-' + chs[i].type);
        if (k === 0) { await solver.wrong(p, chs[i], { rootSel: '.bs-board' }); await p.waitForTimeout(1000); }
        await solver.solve(p, chs[i], { rootSel: '.bs-board' }); await p.click('[data-t=next]', { timeout: 15000 }); await p.waitForSelector('[data-t=exploit]'); await p.click('[data-t=exploit]');
        if (z === 5 && k === 3) { await p.waitForTimeout(400); await p.waitForSelector('[data-t=exploit]:not([disabled])'); await p.click('[data-t=exploit]'); } await p.waitForTimeout(z === 4 ? 2600 : 1800);
      }
      await p.waitForSelector('[data-t=result-next]', { timeout: 40000 }); await p.context().close();
    });
    await test('kalah dan revive melalui app sebenar', async () => {
      const p = await page(); await p.evaluate(() => { AH.debug.state.name = 'UJIAN'; AH.debug.state.inv.extra_attempt = 1; AH.debug.state.coins = 0; const mt = AH.boss.mount; AH.boss.mount = (a, b, c) => window._b = mt(a, b, c); document.getElementById('fx').innerHTML = ''; AH.debug.go('boss', { m: 'z1b' }); }); await skip(p); await p.click('[data-t=boss-node-0]'); await p.waitForSelector('.bs-board .ap-ch');
      const drain = async () => { for (let i = 0; i < 4; i++) { if (await p.locator('.ap-sheet').count()) break; await p.waitForFunction(() => !window._b.debug().attacking); await p.evaluate(() => window._b.debug().setTrace(100)); await p.waitForTimeout(1900); } };
      await drain(); await p.locator('.ap-sheet button').first().click(); await p.waitForFunction(() => { const d = window._b.debug(); return d.integ === 2 && !d.attacking; }); await drain(); await p.locator('.ap-sheet button').last().click(); await p.waitForSelector('[data-t=retry]', { timeout: 8000 }); await p.context().close();
    });
  } else console.log('B. dilangkau: app/content/mechanics/solvers belum lengkap');
  await test('tiada ralat halaman', async () => assert.deepEqual([...new Set(errs)], []));
  await b.close(); fs.rmSync(dir, { recursive: true, force: true }); console.log(`\n${ok} lulus, ${bad} gagal`); process.exit(bad ? 1 : 0);
})();
