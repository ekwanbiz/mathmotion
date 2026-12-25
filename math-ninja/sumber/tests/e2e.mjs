// npm run test:e2e : bot menamatkan keempat-empat dunia, kemudian semak simpanan, kalah/cuba lagi, papan kekunci sebenar dan sentuhan.
import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path'; import assert from 'assert';
const root = path.resolve(import.meta.dirname, '..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0]); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const url = `http://localhost:${srv.address().port}/index.html`, br = await chromium.launch({ executablePath: fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const errs = []; let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log('lulus:', m); };
async function open(opt) { const c = await br.newContext(opt), p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.goto(url); await p.waitForFunction('window.READY===true', null, { timeout: 90000 }); return p; }
let mulaLain; const giliran = new Promise(r => mulaLain = r); // ujian masa sebenar berjalan bersendirian dahulu (pelukis perisian guna semua CPU)
async function desktop() {
  const p = await open({ viewport: { width: 640, height: 400 } });
  await p.click('[data-act=start]'); await p.waitForFunction("__game.mode==='play'");
  const z0 = await p.evaluate('__game.p.pos.z'); await p.keyboard.down('KeyW'); await p.waitForTimeout(2500); await p.keyboard.up('KeyW'); ok(await p.evaluate('__game.p.pos.z') < z0 - 1, 'kekunci W menggerakkan ninja ke hadapan (masa sebenar)');
  await p.evaluate('window.__manual=1'); mulaLain(); await p.waitForTimeout(100);
  const j = await p.evaluate(`(()=>{const g=__game,y=g.p.pos.y;g.input._tap('jump');let m=0;for(let i=0;i<40;i++){g.step(1/30);m=Math.max(m,g.p.pos.y-y)}const z=g.p.pos.z,x=g.p.pos.x;g.input._tap('dash');for(let i=0;i<12;i++)g.step(1/30);return [m,Math.hypot(g.p.pos.x-x,g.p.pos.z-z)]})()`); ok(j[0] > 1 && j[0] < 2.5, 'lompat ' + j[0].toFixed(2) + ' m'); ok(j[1] > 2, 'dash ' + j[1].toFixed(1) + ' m');
  await p.addScriptTag({ url: '/tests/bot.js' });
  for (let w = 1; w <= 4; w++) { const r = await p.evaluate(`(async()=>{const g=__game;g.ui.cleared(null);await g.go(${w},0);const b=makeBot(g);const done=b.run(700,g=>g.mode==='over',{right:.85});return [done,g.state.cleared.includes(${w}),g.p.hp]})()`); ok(r[0] && r[1] && r[2] > 0, `dunia ${w} tamat, boss tewas`); }
  await p.evaluate(`(()=>{const g=__game;g.ui.ending(null)})()`); await p.reload(); await p.waitForFunction('window.READY===true', null, { timeout: 90000 }); ok(await p.evaluate('__game.state.cleared.length===4 && __game.state.level>5'), 'kemajuan kekal selepas muat semula');
}
async function phone() { await giliran;
  const p = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); await p.tap('[data-act=start]'); await p.waitForFunction("__game.mode==='play'"); await p.evaluate('window.__manual=1'); await p.addScriptTag({ url: '/tests/bot.js' });
  await p.evaluate(`(()=>{const g=__game,b=window.bot=makeBot(g);b.run(40,g=>g.B.q&&!g.B.lock)})()`);
  const hp0 = await p.evaluate('__game.B.foe.hp'), i = await p.evaluate('__game.B.q.correct'); await p.evaluate(`document.getAnimations().forEach(a=>{try{a.finish()}catch{}})`); await p.waitForTimeout(400); await p.locator('.tag').nth(i).tap(); await p.evaluate('for(let i=0;i<30;i++)__game.step(1/30)'); ok(await p.evaluate('__game.B.foe.hp') < hp0, 'sentuh jawapan betul: musuh cedera');
  const r = await p.evaluate(`(()=>{const g=__game;bot.run(10,g=>g.B.q&&!g.B.lock);const h=g.p.hp;g.answer((g.B.q.correct+1)%3);bot.run(1.4);const d=h-g.p.hp;bot.run(10,g=>g.B.q&&!g.B.lock);g.p.hp=1;g.answer((g.B.q.correct+1)%3);bot.run(5,g=>g.mode==='over');return [d,g.mode]})()`); ok(r[0] > 0, 'jawapan salah: HP berkurang ' + r[0]); ok(r[1] === 'over', 'HP habis: skrin tamat');
  await p.tap('[data-act=retry]'); ok(await p.evaluate("__game.mode==='play'&&__game.p.hp===100"), 'cuba lagi: HP penuh'); await p.evaluate("__game.input._tap('pause');__game.step(.03)"); ok(await p.evaluate("__game.mode==='pause'"), 'jeda'); await p.tap('[data-act=resume]'); ok(await p.evaluate("__game.mode==='play'"), 'sambung');
}
// pepijat yang pernah dijumpai semasa ujian QA; pastikan tidak kembali
async function regresi() { await giliran;
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(`localStorage.length||localStorage.setItem('mathninja.v1', JSON.stringify({v:1,level:9,xp:0,coins:777,world:3,area:2,unlocked:3,cleared:[1,2]}))`); await p.goto(url); await p.waitForFunction('window.READY===true', null, { timeout: 90000 });
  ok(await p.evaluate('__game.state.areas[3]===2'), 'simpanan lama dipindahkan ke format kawasan setiap dunia');
  const b = p.locator('[data-act=newgame]'); await b.dispatchEvent('click'); await b.dispatchEvent('click'); ok(await p.evaluate('__game.state.level===9'), 'ketik dua kali Mula baharu tidak memadam kemajuan');
  await p.evaluate('__game.go(1,0)'); ok(await p.evaluate('__game.mode==="play" && __game.state.areas[3]===2'), 'main semula Dunia 1 tidak memadam kedudukan Dunia 3');
  const cdp = await c.newCDPSession(p), pt = (x, y, id) => ({ x, y, id }); const z = await p.locator('.pz').boundingBox(); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt(90, 760, 1)] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt(90, 760, 1), pt(z.x + 20, z.y + 20, 2)] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  ok(await p.evaluate('__game.mode==="pause"'), 'butang jeda berfungsi semasa joystick dipegang'); await p.waitForTimeout(250); await p.keyboard.press('Escape'); ok(await p.evaluate('__game.mode==="play"'), 'Esc menutup jeda'); await p.waitForTimeout(300); ok(await p.evaluate('__game.mode==="play"'), 'tidak terjeda semula');
  await p.evaluate('window.__manual=1'); await p.addScriptTag({ url: '/tests/bot.js' });
  const r = await p.evaluate(`(()=>{const g=__game,b=makeBot(g);b.run(40,g=>g.B.q&&!g.B.lock);const f=g.B.foe,q=f.m.group.position;g.p.yaw=Math.atan2(g.p.pos.x-q.x,g.p.pos.z-q.z);g.input._tap('dash');for(let i=0;i<3;i++)g.step(1/60);const h=f.hp;g.answer(g.B.q.correct);let d=99;for(let i=0;i<60&&f.hp===h;i++){g.step(1/60);d=Math.hypot(g.p.pos.x-q.x,g.p.pos.z-q.z)}return [f.hp<h,d]})()`); ok(r[0] && r[1] < 2.6, 'jawab semasa dash: tebasan dari dekat ' + r[1].toFixed(1) + ' m');
  const s = await p.evaluate(`(()=>{const g=__game;g.state.coins=100;g.p.hp=1;bot2=makeBot(g);bot2.run(10,g=>g.B.q&&!g.B.lock);g.answer((g.B.q.correct+1)%3);bot2.run(5,g=>g.mode==='over');document.querySelector('[data-act=buy][data-v=hp]').click();return [g.state.upgrades.hp,!!document.querySelector('[data-act=retry]')]})()`.replace('bot2=', 'const bot2=')); ok(s[0] === 1 && s[1], 'kedai pada skrin tumbang');
  const t = await p.evaluate(`(async()=>{const g=__game,m=[];g.ui.gameover(null);for(let i=0;i<3;i++){await g.go(1,0);g.render();m.push(g.renderer.info.memory.textures)}return m})()`); ok(t[2] <= t[1], 'tiada kebocoran tekstur Dunia 1 ' + t);
  const c2 = await br.newContext(), x = await c2.newPage(); await x.addInitScript('HTMLCanvasElement.prototype.getContext=()=>null'); await x.goto(url); await x.waitForTimeout(1500); ok(/tidak dapat memaparkan 3D/.test(await x.innerText('body')), 'tiada WebGL: mesej dipaparkan');
}
try { await Promise.all([desktop(), phone(), regresi()]); ok(!errs.length, 'tiada ralat JavaScript ' + errs.join('; ')); console.log(n + ' lulus'); } finally { await br.close(); srv.close(); }
