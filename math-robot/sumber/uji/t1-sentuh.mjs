import { mula } from './t1-lib.mjs';
const { p, ctx, T, tutup } = await mula({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }); const ev = (f, a) => p.evaluate(f, a);
const cdp = await ctx.newCDPSession(p); let J = {}; const kirim = type => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: Object.values(J) });
const turun = (id, x, y) => { J[id] = { x, y, id }; return kirim('touchStart'); }, alih = (id, x, y) => { J[id] = { x, y, id }; return kirim('touchMove'); }, naik = id => { delete J[id]; return kirim(Object.keys(J).length ? 'touchMove' : 'touchEnd').then(() => 0); };
const pus = async s => { const b = await p.locator(s).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
await ev(() => { kosong(0); letak(0, 0); window.M = spawn('heavy', 0, 10); L(40); M.cd = 1e9; __game.G.energy = 100; });
const [jx, jy] = await pus('.kw-joy'), [sx, sy] = await pus('.kw-serang'), [lx, ly] = await pus('.kw-lompat'), [dx, dy] = await pus('.kw-dash');
await turun(1, jx, jy); await alih(1, jx + 25, jy); let r = await ev(() => { L(15); return Math.hypot(__game.G.badan.vel.x, __game.G.badan.vel.z); }); await alih(1, jx + 60, jy); let r2 = await ev(() => { L(15); return Math.hypot(__game.G.badan.vel.x, __game.G.badan.vel.z); }); T('joystick separuh / penuh', r < 5.2 && r2 > 8.4, [r, r2]);
await ev(() => { letak(M.pos.x, M.pos.z - 9); L(3); });
let a = await ev(() => ({ hp: M.hp, en: __game.G.energy, q: __game.G.soalan?.betul, x: [__game.G.badan.pos.x, __game.G.badan.pos.z] })); await turun(2, sx, sy); let b = await ev(() => { L(22); return { hp: M.hp, v: Math.hypot(__game.G.badan.vel.x, __game.G.badan.vel.z), x: [__game.G.badan.pos.x, __game.G.badan.pos.z] }; }); T('joystick + tahan serang serentak', a.hp - b.hp >= 6 && b.v > 8, { a, b });
await ev(() => { letak(M.pos.x, M.pos.z - 9); L(3); }); const q = await ev(() => __game.G.soalan.betul), [qx, qy] = await pus(`.jw >> nth=${q}`); await turun(3, qx, qy); b = await ev(() => { L(1); return { betul: __game.G.betul, v: Math.hypot(__game.G.badan.vel.x, __game.G.badan.vel.z) }; }); T('+ jawab dengan jari ketiga', b.betul === 1 && b.v > 7, b); await naik(3);
await turun(4, lx, ly); b = await ev(() => { L(5); return [__game.G.badan.pos.y, Math.hypot(__game.G.badan.vel.x, __game.G.badan.vel.z)]; }); T('+ lompat', b[0] > .5 && b[1] > 6, b); await naik(4); await ev(() => L(30));
await naik(2); a = await ev(() => M.hp); b = await ev(() => { L(20); return [M.hp, Math.hypot(__game.G.badan.vel.x, __game.G.badan.vel.z)]; }); T('lepas serang: berhenti tembak, terus gerak', b[0] === a && b[1] > 3, [a, b]);
await turun(5, dx, dy); T('+ dash', await ev(() => { L(1); return __game.G.dash > 0; })); await naik(5);
const y0 = await ev(() => __game.kamera.yaw); await turun(6, 560, 200); await alih(6, 500, 200); T('+ seret kamera jari lain', await ev(y => { L(1); return Math.abs(__game.kamera.yaw - y) > .3; }, y0)); await naik(6); await naik(1);
T('semua dilepas: berhenti', await ev(() => { L(30); return Math.hypot(__game.G.badan.vel.x, __game.G.badan.vel.z) < .1; }));
// ketik sambil terhad skrin kecil: panel vs butang tindih
T('tindih panel/butang', true, await ev(() => { const R = e => e.getBoundingClientRect(), A = [...document.querySelectorAll('.panel,.kw-btn,.kw-joy,.b-jeda,.sasaran,.kiri')].filter(e => R(e).width), o = []; A.forEach((x, i) => A.slice(i + 1).forEach(y => { const a = R(x), b = R(y); if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom && !x.contains(y)) o.push(x.className + ' x ' + y.className); })); return o; }));
await tutup();
