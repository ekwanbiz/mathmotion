// node test/kawalan.mjs — uji Input & acara UI dengan pointer tiruan berbilang jari
import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path'; import assert from 'assert';
const root = path.resolve(import.meta.dirname, '..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0]); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ executablePath: fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined });
const buka = async (s, touch, w = 390, h = 844) => {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch })).newPage();
  p.on('pageerror', e => { console.log(e.stack); process.exitCode = 1; });
  await p.goto(`http://localhost:${srv.address().port}/test/ui.html?s=${s}`); await p.waitForFunction('window.READY===true');
  await p.evaluate(() => { window.P = (t, id, x, y, el) => { (el || document.elementFromPoint(x, y)).dispatchEvent(new PointerEvent('pointer' + t, { pointerId: id, clientX: x, clientY: y, pointerType: 'touch', bubbles: true, cancelable: true })); }; });
  return p;
};
let n = 0; const ok = (a, e, m) => { assert.deepStrictEqual(a, e, m); n++; console.log('ok', m); };

let p = await buka('soalan', true);
let r = await p.evaluate(() => {
  const o = {}, i = input, a = i.btn.attack.getBoundingClientRect(), ax = a.x + 40, ay = a.y + 40;
  P('down', 1, 80, 700); P('move', 1, 80, 600); o.maju = [i.x, i.y > .99, i.run];
  P('down', 2, ax, ay); o.serang = i.take('attack'); o.sekali = i.take('attack'); o.masihMaju = i.y > .99;
  P('down', 3, 300, 450); P('move', 3, 330, 440); P('move', 3, 340, 440); o.look = { ...i.look() }; o.lookKosong = { ...i.look() }; o.masih3 = i.y > .99;
  P('up', 2, ax, ay); o.joyKekal = i.y > .99; P('move', 1, 140, i._joy.by, i.canvas); o.kanan = i.x > .9 && Math.abs(i.y) < .01;
  P('move', 1, i._joy.bx + 25, i._joy.by, i.canvas); o.jalan = i.x > .2 && i.x < .6 && !i.run;
  P('cancel', 1, 0, 0, i.canvas); o.henti = [i.x, i.y, i.run];
  P('down', 4, 60, 700); P('move', 4, 60, 640); dispatchEvent(new Event('blur')); o.blur = [i.x, i.y];
  P('down', 5, ax, ay); i.enabled = false; o.mati = i.take('attack'); P('down', 6, 60, 700); P('move', 6, 60, 600); o.matiGerak = i.y; i.enabled = true;
  P('down', 7, 195, 260); P('down', 8, 80, 700); P('move', 8, 80, 640); o.jawabSambilGerak = [log.slice(), i.y > .9]; i.reset();
  return o;
});
ok(r.maju, [0, true, true], 'joystick maju + lari'); ok([r.serang, r.sekali], [true, false], 'serang serentak, sekali sahaja');
ok([r.masihMaju, r.masih3, r.joyKekal], [true, true, true], 'joystick kekal dengan 3 jari'); ok(r.look, { dx: 40, dy: -10 }, 'seret kamera'); ok(r.lookKosong, { dx: 0, dy: 0 }, 'look() dikosongkan');
ok([r.kanan, r.jalan], [true, true], 'tukar arah, tolak separuh = jalan'); ok(r.henti, [0, 0, false], 'pointercancel melepaskan joystick'); ok(r.blur, [0, 0], 'blur reset');
ok([r.mati, r.matiGerak], [false, 0], 'enabled=false menyekat'); ok(r.jawabSambilGerak, [['answer:1'], true], 'jawab sambil bergerak');
await p.touchscreen.tap(355, 33); ok(await p.evaluate(() => log.at(-1)), 'pause', 'butang jeda');
ok(await p.evaluate(() => { ui.answerResult(1, 0, 'x'); P('down', 9, 195, 250); return log.length; }), 2, 'jawapan dikunci selepas keputusan');

p = await buka('soalan', false, 1280, 720);
await p.keyboard.down('KeyW'); await p.keyboard.down('KeyD'); await p.keyboard.down('ShiftLeft');
r = await p.evaluate(() => [Math.hypot(input.x, input.y).toFixed(3), input.x > 0 && input.y > 0, input.run]); ok(r, ['1.000', true, true], 'WASD serong dinormalkan');
await p.keyboard.up('KeyW'); await p.keyboard.up('KeyD'); await p.keyboard.up('ShiftLeft'); for (const k of ['Space', 'KeyK', 'KeyJ', 'Digit3', 'Escape']) await p.keyboard.press(k);
ok(await p.evaluate(() => [input.x, input.y, ...['jump', 'dash', 'attack', 'answer', 'answer', 'pause'].map(k => input.take(k))]), [0, 0, true, true, true, 2, -1, true], 'kekunci aksi');
await p.mouse.click(900, 500); ok(await p.evaluate(() => input.take('attack')), true, 'klik = serang');
await p.mouse.move(900, 500); await p.mouse.down(); await p.mouse.move(960, 480, { steps: 4 }); await p.mouse.up();
ok(await p.evaluate(() => [input.take('attack'), input.look().dx > 30]), [false, true], 'seret tetikus = kamera, bukan serang');

p = await buka('tajuk', true, 375, 667);
await p.tap('[data-act=start]'); await p.tap('[data-v="1"]'); await p.tap('[data-v="3"]', { force: true }); await p.tap('[data-act=newgame]');
ok(await p.evaluate(() => log.slice()), ['start', 'world:1'], 'tajuk: mula, dunia; dunia berkunci & mula baharu belum sah'); await p.waitForTimeout(800); await p.tap('[data-act=newgame]'); ok(await p.evaluate(() => log.at(-1)), 'newgame', 'mula baharu selepas sah');
ok(await p.evaluate(() => { const t = document.querySelector('.title'); t.scrollTop = 999; return t.scrollTop + t.clientHeight >= t.scrollHeight - 1 && [...document.querySelectorAll('.milik a')].every(a => a.href === 'https://t.me/cgikhwann'); }), true, 'kaki pemilik boleh dicapai');
await p.tap('[data-act=help]'); await p.tap('[data-act=helpx]'); ok(await p.evaluate(() => document.querySelector('.help').hidden), true, 'cara main dibuka & ditutup');
await p.evaluate(() => { ui.on('buy', id => { st.upgrades[id]++; st.coins -= 80; }); S.jeda(); }); await p.tap('[data-v=atk]');
ok(await p.evaluate(() => [log.at(-1), document.querySelectorAll('.shop li:nth-child(2) .pip .on').length]), ['buy:atk', 2], 'kedai dilukis semula');
for (const [w, h] of [[375, 667], [390, 844], [667, 375], [844, 390]]) {   // soalan sebenar mesti muat pada setiap skrin
  p = await buka('soalan', true, w, h);
  ok(await p.evaluate(async () => { const { makeQuestion } = await import('/js/math.js'), bad = []; let max = 0;
    for (let d = 1; d < 5; d++) for (let t = 1; t < 6; t++) for (let i = 0; i < 40; i++) { const q = makeQuestion(d, t); ui.question(q); ui.timer(.5);
      const T = ui.r.qT, B = ui.r.q.getBoundingClientRect().bottom; max = Math.max(max, B);
      if (T.scrollWidth > T.clientWidth || ui.tags.some(b => b.lastElementChild.offsetWidth > b.clientWidth - 6) || parseFloat(getComputedStyle(T).fontSize) < 17) bad.push(q.text + ' | ' + q.choices); }
    console.log(max); return [bad.slice(0, 5), max < innerHeight * .5]; }), [[], true], `800 soalan muat pada ${w}x${h}`);
}
await b.close(); srv.close(); console.log(n + ' lulus');
