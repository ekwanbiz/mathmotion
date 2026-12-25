/* node tests/app.e2e.js [--shots dir] [--stub] : E2E skrin app. Modul yang belum wujud diganti stub di sini. */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), assert = require('assert');
const { chromium } = require(['/opt/node-tools/node_modules/playwright', 'playwright'].find(p => { try { require.resolve(p); return true; } catch (e) { return false; } }));
const R = path.join(__dirname, '..'), has = f => fs.existsSync(path.join(R, f)), arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] || true : null; };
const STUB = process.argv.includes('--stub'), SHOT = arg('--shots'), OUT = '/tmp/ah-app-e2e.html';
execFileSync('node', [path.join(R, 'build.js'), '--out', OUT], { stdio: 'pipe' });
const real = !STUB && has('src/content.js') && has('src/mechanics.js') && has('tests/solvers.js'), solvers = real ? require('./solvers.js') : null;
if (!real) {
  const stub = `(function(){var AH=window.AH,T=['password','matcher','balance','sequence'],D=['ROOKIE','ROOKIE','ADVANCED','ADVANCED','ELITE'],N=['BASIC ACCESS','DATA VAULT','EQUATION CORE','RELAY GRID','SENTINEL CORE'],B=['WATCHDOG','GATEKEEPER','TITAN','ARACHNE','SENTINEL'];
  AH.content={skills:{pekali:'Pekali',serupa:'Sebutan serupa',linear:'Persamaan linear'},zones:N.map(function(n,z){z++;return{id:z,code:'ZONE 0'+z,name:n,sub:'Pemboleh ubah dan sebutan',story:'Pintu pertama dijaga anjing digital. Ia membaca setiap simbol yang masuk.',boss:{name:B[z-1],taunts:['a','b','c','d'],hitLines:['a','b','c'],defeat:'x'},missions:[1,2,3,4,5,'b'].map(function(k){var b=k==='b',id='z'+z+(b?'b':'m'+k);return{id:id,zone:z,n:b?6:k,boss:b,diff:D[z-1],title:['Kesan Isyarat','Kod Pekali','Paket Serupa','Imbangan Kuasa','Kunci Berganda'][k-1]||'Boss',brief:'Saluran masuk ditemui. Cari nilai yang membuka pintu sebelum SENTINEL sedar.',learn:{title:'Pemboleh ubah dan pekali',points:['Dalam \`3x + 5\`, pekali bagi \`x\` ialah \`3\`.','\`5\` ialah pemalar kerana nilainya tetap.']},challenges:[1,2,3,4,5].slice(0,b?5:4).map(function(c){return{id:id+'c'+c,type:T[(c-1)%4],skill:['pekali','serupa','linear'][c%3],layer:'LAYER '+c,ask:'Cari nilai \`x\` yang membuka kunci',eq:'3x + 5 = 20',answer:5,start:'2x = 4',hints:['Apakah operasi yang perlu dibuat dahulu?','Tolak \`5\` daripada kedua-dua belah.','Kamu dapat \`3x = 15\`. Bahagi dengan \`3\`.'],explain:[{m:'3x + 5 = 20',t:'Persamaan asal.'},{m:'3x = 15',t:'Tolak 5.'},{m:'x = 5',t:'Bahagi 3.'}],answerText:'\`x = 5\`'}})}})}})};
  AH.mechanics={};T.forEach(function(t){AH.mechanics[t]={name:t.toUpperCase()+' LAB',icon:'lock',how:'Masukkan kod akses dengan pad kekunci.',mount:function(r,ch,ctx){r.innerHTML='<div style="height:400px;border:1px dashed var(--line);display:grid;place-content:center;gap:12px"><button class="btn pri" data-t="stub-ok">OK</button><button class="btn bad" data-t="stub-no">SALAH</button></div>';r.querySelector('[data-t=stub-ok]').onclick=function(){ctx.onSuccess()};r.querySelector('[data-t=stub-no]').onclick=function(){ctx.onWrong('\`3x\` dan \`5\` bukan sebutan serupa.')};return{destroy:function(){r.innerHTML=''}}}}});AH.boss=null;AH.explain=null;})();\n`;
  const h = fs.readFileSync(OUT, 'utf8'), k = '/* ==== app.js ==== */'; assert(h.includes(k)); fs.writeFileSync(OUT, h.replace(k, () => stub + k));
}
/* HTTP, bukan file://: Chromium headless kadang-kadang mengosongkan localStorage file:// selepas reload (6/24 berbanding 0/24 melalui HTTP) */
let URL; const srv = require('http').createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(fs.readFileSync(OUT)); }), t = s => `[data-t="${s}"]`;
let br, errs = [], n = 0, bad = 0;
async function open(o = {}) {
  const cx = await br.newContext({ viewport: { width: o.w || 390, height: o.h || 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, reducedMotion: o.motion ? 'no-preference' : 'reduce' });
  const p = await cx.newPage(); p.setDefaultTimeout(9000);
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push('console: ' + m.text())); p.on('request', q => /^https?:/.test(q.url()) && q.url() !== URL && errs.push('rangkaian: ' + q.url()));
  if (o.init) await p.addInitScript(o.init); if (o.state) await p.addInitScript(s => { if (!localStorage.ujian) { localStorage.ujian = 1; localStorage.setItem('algebraHacker.v1', s); } }, typeof o.state === 'string' ? o.state : JSON.stringify(o.state));
  await p.goto(URL); return p;
}
const S = p => p.evaluate(() => JSON.parse(JSON.stringify(AH.debug.state))), go = (p, a, m) => p.evaluate(([a, m]) => AH.debug.go(a, m && { m }), [a, m]), scr = (p, s) => p.waitForSelector(`#app[data-screen="${s}"]`, { timeout: 15000 });
const base = x => Object.assign({ v: 1, name: 'Zero_X', seen: { intro: true } }, x);
const prog = (k, st = 3) => { const o = {}; let i = 0; for (let z = 1; z <= 5; z++) for (const m of ['m1', 'm2', 'm3', 'm4', 'm5', 'b']) if (i++ < k) o['z' + z + m] = { stars: typeof st === 'function' ? st(i) : st, acc: 90, plays: 1 }; return o; };
async function shot(p, name) { if (!SHOT) return; fs.mkdirSync(SHOT, { recursive: true }); await p.waitForTimeout(350); await p.screenshot({ path: path.join(SHOT, name + '.png') }); }
async function ovf(p, name) { const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); assert(w[0] <= w[1], `skrol mendatar pada ${name}: ${w}`); }
const chOf = p => p.evaluate(() => { const m = AH.logic.mission(window.__m); return m.challenges[document.querySelectorAll('.ap-pg .on').length]; });
async function solve(p) { if (real) await solvers.solve(p, await chOf(p), { rootSel: '.ap-board' }); else await p.click(t('stub-ok')); }
async function wrong(p) { if (real) await solvers.wrong(p, await chOf(p), { rootSel: '.ap-board' }); else await p.click(t('stub-no')); }
async function begin(p, id) { await p.evaluate(i => { window.__m = i; }, id); await go(p, 'brief', id); await p.click(t('begin')); await p.waitForSelector('.ap-board'); }
async function next(p) { await p.click(t('next'), { timeout: 15000 }); }
async function clear(p, from = 0) { for (let i = from; i < 4; i++) { await solve(p); await next(p); if (i < 3) await p.waitForFunction(k => document.querySelectorAll('.ap-pg .on').length === k, i + 1); } await scr(p, 'result'); }
async function T(name, f) { if (arg('--only') && !name.includes(arg('--only'))) return; n++; errs = []; const t0 = Date.now(); let ps = []; const o = async x => { const p = await open(x); ps.push(p); return p; }; try { await f(o); assert.deepEqual(errs, []); console.log('ok   ' + name + ' (' + (Date.now() - t0) + 'ms)'); } catch (e) { bad++; console.log('GAGAL ' + name + '\n   ' + String(e.message).split('\n').slice(0, 6).join('\n   ')); if (SHOT && ps[0]) await ps[0].screenshot({ path: path.join(SHOT, 'GAGAL-' + n + '.png') }).catch(() => { }); } for (const p of ps) await p.context().close(); }

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); URL = `http://127.0.0.1:${srv.address().port}/`;
  br = await chromium.launch(); console.log(real ? 'modul sebenar' : 'mod stub');
  await T('main kali pertama: boot, cerita, nama, HOME', async o => {
    const p = await o({ motion: true }); await scr(p, 'intro0'); await p.waitForTimeout(500); await shot(p, '01-boot'); for (let i = 0; i < 12 && await p.evaluate(() => app.dataset.screen === 'intro0'); i++) { await p.mouse.click(195, 400); await p.waitForTimeout(500); }
    await scr(p, 'intro'); await p.waitForTimeout(3000); await shot(p, '02-intro1'); await p.click(t('intro-next')); await p.waitForTimeout(3200); await shot(p, '03-intro2'); await p.click(t('intro-next')); await p.click(t('intro-next')); await scr(p, 'name');
    await p.fill(t('name-input'), 'x'); await p.click(t('name-save')); assert.match(await p.textContent('.ap-err'), /sekurang/); await p.fill(t('name-input'), '<b>x'); await p.click(t('name-save')); assert.match(await p.textContent('.ap-err'), /huruf/);
    await p.fill(t('name-input'), 'Zero_X'); await shot(p, '04-nama'); await p.click(t('name-save')); await scr(p, 'home'); const tx = await p.innerText('.ap-main'); for (const s of ['INTRUSION DETECTED', 'Your mission begins now.', 'START MISSION', 'HACKER PROFILE', 'INVENTORY', 'MISSION MAP', 'Zero_X', 'Rookie', 'Cikgu Ikhwan', 'Dilarang dijual']) assert(tx.includes(s), 'tiada ' + s);
    await p.waitForTimeout(500); await shot(p, '05-home'); await p.reload(); await scr(p, 'home'); assert.equal((await S(p)).name, 'Zero_X');
  });
  await T('LANGKAU cerita dan sambung semula di skrin nama', async o => { const p = await o(); await scr(p, 'intro'); await p.click(t('intro-skip')); await scr(p, 'name'); await p.reload(); await scr(p, 'name'); });
  await T('misi penuh, ganjaran, kekal selepas muat semula', async o => {
    const p = await o({ state: base() }); await p.click(t('start-mission')); await scr(p, 'brief'); await shot(p, '06-brief'); await p.evaluate(() => { window.__m = 'z1m1'; }); await p.click(t('begin')); await p.waitForSelector('.ap-board'); await shot(p, '07-cabaran');
    await solve(p); await p.waitForSelector(t('next'), { timeout: 15000 }); await shot(p, '08-penerangan'); await next(p); await clear(p, 1); await p.waitForTimeout(1500); await shot(p, '09-keputusan'); const s = await S(p);
    assert.equal(s.missions.z1m1.stars, 3); assert(s.xp > 0 && s.coins > 40 && s.ach.first_breach && s.ach.zero_mistake); await p.reload(); await scr(p, 'home'); const q = await S(p); assert.equal(q.xp, s.xp); assert.equal(q.coins, s.coins); assert.deepEqual(q.missions, s.missions); assert.deepEqual(q.answers, s.answers);
    await p.click(t('start-mission')); assert.match(await p.innerText('.ap-top'), /MISI 2/);
  });
  await T('muat semula tengah misi: tiada ganjaran hilang atau berganda', async o => { const p = await o({ state: base({ xp: 50, coins: 77 }) }); await begin(p, 'z1m1'); await solve(p); await p.waitForSelector(t('next')); await p.reload(); await scr(p, 'home'); const s = await S(p); assert.equal(s.xp, 50); assert.equal(s.coins, 77); assert.deepEqual(s.missions, {}); });
  await T('salah, integriti, Extra Attempt, gagal, cuba lagi', async o => {
    const p = await o({ state: base({ inv: { extra_attempt: 1 }, coins: 0 }) }); await begin(p, 'z1m1'); await wrong(p); await p.waitForSelector('.ap-fb.bad'); await p.waitForTimeout(1000); assert((await p.innerText('.ap-fb')).length > 20); assert.equal(await p.locator('.ap-hp .on').count(), 2); await shot(p, '10-salah');
    await wrong(p); await p.waitForTimeout(300); await wrong(p); await p.waitForSelector(t('revive-yes')); await shot(p, '11-revive'); await p.click(t('revive-yes')); await p.waitForFunction(() => document.querySelectorAll('.ap-hp .on').length === 2); assert.equal((await S(p)).inv.extra_attempt, 0);
    await wrong(p); await p.waitForTimeout(300); await wrong(p); await p.waitForSelector(t('revive-no')); assert.equal(await p.locator(t('revive-yes')).count(), 0); await p.click(t('revive-no')); await scr(p, 'fail'); await shot(p, '12-gagal'); const s = await S(p); assert.equal(s.xp, 0); assert.equal(s.stats.fails, 1);
    await p.click(t('retry')); await p.click(t('begin')); await p.click(t('hint')); assert.match(await p.innerText(t('hint-next')), /PERCUMA/); await p.click(t('hint-next')); assert.equal(await p.locator(t('hint-2') + ':disabled').count(), 0);
  });
  await T('hint berbayar, kurang coins, Hint Booster', async o => {
    const p = await o({ w: 360, h: 640, state: base({ coins: 12, inv: { hint_booster: 1 } }) }); await begin(p, 'z1m1'); await p.click(t('hint')); assert.equal((await S(p)).coins, 12); await p.click(t('hint-next')); assert.equal((await S(p)).coins, 2); await p.click(t('hint-next')); assert.match(await p.innerText('.ap-hint-n'), /tidak cukup/); await shot(p, '13-hint-640');
    await p.click(t('hint-booster')); assert.equal((await S(p)).inv.hint_booster, 0); assert.equal(await p.locator('.ap-hint-t button:disabled').count(), 0);
    const b = await p.evaluate(() => { const h = document.querySelector('.ap-hint').getBoundingClientRect(), d = document.querySelector('.ap-board').getBoundingClientRect(); return h.bottom <= d.top + 1; }); assert(b, 'hint menutup papan'); await clear(p); assert.equal((await S(p)).missions.z1m1.stars, 2);
  });
  await T('Firewall Bypass: guna, beli, had 2 bintang', async o => {
    const p = await o({ state: base({ coins: 65, inv: { firewall_bypass: 1 } }) }); await begin(p, 'z1m1'); await p.click(t('bypass')); await shot(p, '14-bypass'); await p.click(t('bypass-no')); await p.click(t('bypass')); await p.click(t('bypass-yes')); await next(p); await p.waitForSelector('.ap-pg i:nth-child(1).on'); await p.click(t('bypass')); assert.match(await p.innerText(t('bypass-yes')), /BELI/i); await p.click(t('bypass-yes')); await next(p); await clear(p, 2); const s = await S(p); assert.equal(s.missions.z1m1.stars, 2); assert(!s.ach.zero_mistake); assert.equal(s.inv.firewall_bypass, 0);
  });
  await T('inventori: beli, XP Booster, skin', async o => {
    const p = await o({ state: base({ coins: 400, inv: { xp_booster: 1 } }) }); await p.click(t('nav-inventory')); await shot(p, '15-inventori'); await p.click(t('buy-hint_booster')); await p.click(t('buy-yes-hint_booster')); assert.equal(await p.innerText(t('count-hint_booster')), '2'); await p.click(t('use-xp_booster')); assert((await S(p)).boost);
    await p.click(t('buy-skin_ghost')); await p.click(t('buy-yes-skin_ghost')); await p.click(t('equip-ghost')); await shot(p, '16-skin'); const s = await S(p); assert.equal(s.skin, 'ghost'); await p.click(t('buy-skin_royal')); assert.match(await p.innerText('.ap-toast'), /tidak cukup/); await p.reload(); await scr(p, 'home'); assert.equal((await S(p)).skin, 'ghost');
    await p.evaluate(() => { AH.debug.state.skin = 'default'; }); await begin(p, 'z1m1'); await clear(p); const x = await p.evaluate(() => AH.logic.rewards(AH.logic.mission('z1m1'), { n: 4, wrongs: 0, hints: 0, bypassed: 0 }).xp); assert.equal((await S(p)).xp, 2 * x); assert.equal((await S(p)).boost, false);
  });
  await T('misi: tapis, kunci, ulang; MAP: nod dan panel zon', async o => {
    const p = await o({ motion: true, state: base({ xp: 900, missions: prog(8, i => 1 + i % 3), zones: [1, 2] }) }); await p.click(t('nav-missions')); await shot(p, '17-misi'); await p.click(t('mission-z3m1')); assert.match(await p.innerText('.ap-toast'), /terkunci/); await p.click(t('filter-ELITE')); await p.click(t('filter-SEMUA')); await p.click(t('mission-z1m2')); await scr(p, 'brief'); await p.click(t('back')); await scr(p, 'missions');
    await p.click(t('nav-map')); await p.waitForTimeout(700); await shot(p, '18-map'); const y = await p.locator(t('mission-z2m3')).boundingBox(); assert(y.y > 60 && y.y < 780, 'misi semasa tidak dalam pandangan'); await p.evaluate(() => scrollBy(0, -420)); await shot(p, '19-map-kunci'); await p.evaluate(() => scrollTo(0, 99999)); await shot(p, '20-map-siap'); await p.locator(t('node-2') + '>span').first().click(); await p.waitForSelector('.ap-sheet'); await shot(p, '21-zon'); await p.keyboard.press('Escape'); assert.equal(await p.locator('.ap-sheet').count(), 0); await p.locator(t('mission-z2m3') + '>span').first().click(); await scr(p, 'brief');
  });
  await T('keluar dari misi dengan pengesahan', async o => { const p = await o({ state: base() }); await begin(p, 'z1m1'); await p.click(t('quit')); await p.click(t('quit-no')); await solve(p); await p.waitForSelector(t('next')); await p.click(t('quit')); await p.click(t('quit-yes')); await scr(p, 'map'); assert.equal(await p.locator('.ap-nav:visible').count(), 1); });
  await T('profil: nama, audio, cadangan, set semula dua langkah', async o => {
    const a = {}; ['z1m1c1', 'z1m1c2', 'z1m1c3', 'z1m1c4', 'z1m2c1', 'z1m2c2'].forEach((k, i) => { a[k] = { s: '', ok: 1, w: i % 4, cw: 0, clean: !(i % 4) }; });
    const p = await o({ state: base({ xp: 1500, coins: 200, missions: prog(9), ach: { first_breach: 1, zero_mistake: 1 } }) }); await p.evaluate(a => { const l = AH.logic.list().flatMap(m => m.challenges); for (const k in a) { const c = l.find(c => c.id === k); if (c) a[k].s = c.skill; } AH.debug.state.answers = a; AH.debug.save(); }, a);
    await p.click(t('nav-profile')); await shot(p, '22-profil'); assert(await p.locator(t('suggest')).count()); await p.evaluate(() => scrollTo(0, 760)); await shot(p, '23-profil2'); await p.evaluate(() => scrollTo(0, 99999)); await shot(p, '24-profil3'); await p.click(t('edit-name')); await p.fill(t('name-input'), 'Neo 7'); await p.click(t('name-save')); assert.equal(await p.innerText(t('codename')), 'Neo 7'); await p.click(t('set-music')); assert.equal((await S(p)).audio.music, false);
    await p.click(t('reset')); await p.click(t('reset-1')); assert(await p.locator(t('reset-2')).isDisabled()); await p.fill(t('reset-input'), 'padam'); await shot(p, '25-padam'); await p.click(t('reset-2')); await scr(p, 'intro'); assert.equal((await S(p)).xp, 0); assert.equal(await p.evaluate(() => localStorage.getItem('algebraHacker.v1')), null);
  });
  await T('simpanan rosak', async o => { for (const s of ['{"name":', '[]', '{"v":1,"name":"Zero_X","missions":7,"inv":"x","xp":"1e999"}']) { const p = await o({ state: s }); await p.waitForFunction(() => /intro|home/.test(app.dataset.screen)); } });
  await T('localStorage disekat: masih boleh main, notis sekali', async o => { const p = await o({ init: () => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('x', 'SecurityError'); } }) }); await p.click(t('intro-skip')); await p.fill(t('name-input'), 'Memori'); await p.waitForSelector('.ap-toast'); await p.click(t('name-save')); await scr(p, 'home'); await begin(p, 'z1m1'); await clear(p); assert((await S(p)).xp > 0); });
  await T('penamat selepas z5b, kemudian terus bermain', async o => {
    const p = await o({ state: base({ xp: 5000, missions: prog(29, 3) }) }); await p.evaluate(() => { const m = AH.logic.mission('z5b'), r = AH.logic.complete(AH.debug.state, m, { wrongs: 0, hints: 0 }); AH.debug.save(); AH.go('result', { m, rep: r }); }); await p.waitForTimeout(600); await shot(p, '26-boss-menang'); await p.waitForTimeout(4500); for (let i = 0; i < 3; i++) { await p.mouse.click(195, 60); await p.waitForTimeout(700); } await p.click(t('result-next')); await scr(p, 'ending'); await shot(p, '27-penamat'); await p.click(t('ending-done')); await scr(p, 'map'); await p.click(t('nav-home')); await shot(p, '28-home-siap'); await p.click(t('start-mission')); await scr(p, 'map');
  });
  await T('360x640: tiada skrol mendatar, sasaran sentuh >= 44px', async o => {
    const p = await o({ w: 360, h: 640, state: base({ xp: 900, coins: 1234, name: 'WWWWWWWWWWWWWW', missions: prog(8, 2) }) });
    for (const s of ['home', 'missions', 'map', 'inventory', 'profile', 'intro', 'name', 'ending']) { await go(p, s); await p.waitForTimeout(150); await ovf(p, s); await shot(p, '30-360-' + s); const sm = await p.evaluate(() => [...document.querySelectorAll('#app button, #app input')].filter(b => b.offsetParent && !b.closest('.ap-map')).map(b => [b.dataset.t || b.textContent.slice(0, 20), b.getBoundingClientRect()]).filter(x => x[1].height < 43.5 || x[1].width < 43.5).map(x => x[0] + ' ' + Math.round(x[1].width) + 'x' + Math.round(x[1].height))); assert.deepEqual(sm, [], s); }
    const all = await p.evaluate(() => AH.logic.list().map(m => m.id)); for (const m of all) { await go(p, 'brief', m); await ovf(p, 'brief ' + m); } await shot(p, '31-brief-boss');
    await go(p, 'home'); const b = await p.locator(t('start-mission')).boundingBox(); assert(b.y + b.height < 576, 'START MISSION di bawah lipatan: ' + (b.y + b.height)); await begin(p, 'z1m1'); await ovf(p, 'play'); await shot(p, '32-360-cabaran');
  });
  if (real && has('src/boss.js')) await T('boss sebenar dimuatkan dan boleh keluar', async o => { const p = await o({ state: base({ xp: 400, missions: prog(5) }) }); await begin2(p); await p.waitForTimeout(1500); await shot(p, '40-boss'); await p.click(t('quit')); await p.waitForTimeout(400); await shot(p, '41-boss-keluar'); });
  if (real && has('src/boss.js')) await T('boss sebenar sampai keputusan: zon 2 terbuka', async o => {
    const p = await o({ state: base({ xp: 400, missions: prog(5) }) }); await begin2(p); const chs = await p.evaluate(() => AH.logic.mission('z1b').challenges);
    for (let k = 0; k < 12 && await p.evaluate(() => app.dataset.screen === 'boss'); k++) {
      const i = await p.waitForFunction(() => { if (app.dataset.screen !== 'boss') return 'tamat'; const b = [...document.querySelectorAll('[data-t^="boss-node-"]')].find(b => !b.disabled && !b.matches('[aria-disabled=true]') && b.offsetParent && !/broken|down|is-off/.test(b.className)); return b && b.dataset.t.slice(10); }, null, { timeout: 20000 }).then(h => h.jsonValue()); if (i === 'tamat') break;
      await p.click(t('boss-node-' + i)); await solvers.solve(p, chs[+i], { rootSel: '.ap-board' }); await next(p); await p.click(t('exploit'), { timeout: 15000 }); await p.waitForTimeout(1500);
    }
    await scr(p, 'result'); await p.waitForTimeout(400); await shot(p, '42-boss-keputusan'); const s = await S(p); assert(s.missions.z1b.stars >= 1); assert.deepEqual(s.zones, [1, 2]); assert(s.ach.firewall_breaker); assert.equal(s.inv.firewall_bypass, 2);
  });
  async function begin2(p) { await go(p, 'brief', 'z1b'); await p.click(t('begin')); await scr(p, 'boss'); }
  await br.close(); console.log(`${n - bad}/${n} lulus`); process.exit(bad ? 1 : 0);
})();
