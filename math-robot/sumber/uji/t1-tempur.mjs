import { mula } from './t1-lib.mjs';
const { p, T, tutup } = await mula(); const ev = (f, a) => p.evaluate(f, a), k = p.keyboard;
const st = () => ev(() => { const G = __game.G, m = G.musuhan.senarai[0]; return { hp: G.hp, en: +G.energy.toFixed(1), sc: G.score, cb: G.combo, betul: G.betul, salah: G.salah, q: G.soalan && G.soalan.betul, teks: G.soalan?.teks, kunci: +G.kunci.toFixed(2), m: m && m.hp, mod: G.mod, jw: [...document.querySelectorAll('.jw')].map(b => b.className.replace('plat jw', '').trim()), panel: !document.querySelector('.panel').hidden }; });
// animasi
await ev(() => { window.pose = () => { const o = []; __game.robot.group.traverse(b => { if (b.isBone) o.push(...b.quaternion.toArray(), ...b.position.toArray()); }); return o; }; window.bz = (a, b) => Math.sqrt(a.reduce((s, x, i) => s + (x - b[i]) ** 2, 0)); kosong(0); letak(0, 0); L(60); window.PP = { diam: pose() }; });
const gerakAnim = async (nama, w) => ev(nama => { const a = []; let g = 0, l = pose(); for (let i = 0; i < 20; i++) { L(); const q = pose(); g += bz(q, l); l = q; } PP[nama] = l; return { bezaDiam: +bz(PP.diam, l).toFixed(2), gerakPerBingkai: +(g / 20).toFixed(3) }; }, nama);
const an = {}; an.diam = await gerakAnim('diam2'); await k.down('w'); an.jalan = await gerakAnim('jalan'); await k.down('Shift'); an.lari = await gerakAnim('lari'); await k.up('w'); await k.up('Shift'); await ev(() => L(40));
await k.press('j'); an.serang = await ev(() => { L(2); return +bz(PP.diam, pose()).toFixed(2); }); await ev(() => L(40));
await ev(() => { spawn('mini', 0, 6); L(20); __game.G.musuhan.padaKena(5, {}); }); an.kena = await ev(() => { L(2); return +bz(PP.diam, pose()).toFixed(2); });
await ev(() => { L(40); __game.G.musuhan.bersih(); L(40); });
T('animasi berbeza', true, an);
// laser ringan
await ev(() => { kosong(0); letak(0, 0); window.M = spawn('heavy', 0, 12); L(40); M.cd = 1e9; __game.G.energy = 100; });
for (const c of ['j', 'f', 'tetikus']) { const a = await st(); if (c === 'tetikus') { await p.mouse.move(640, 500); await p.mouse.down(); } else await k.press(c); await ev(() => L(1)); if (c === 'tetikus') await p.mouse.up(); const b = await st(); T('laser ' + c, b.m === a.m - 3 && a.en - b.en > 8.5, [a.m, b.m, a.en, b.en]); await ev(() => L(15)); }
await ev(() => { __game.G.energy = 100; M.hp = 170; M.cd = 1e9; letak(M.pos.x, M.pos.z - 12); }); await k.down('f'); const h = await ev(() => { const a = M.hp; L(60); return [a, M.hp, __game.G.energy.toFixed(1)]; }); T('tahan F 2 s', h[0] - h[1] >= 15, h);
const h2 = await ev(() => { L(120); const a = M.hp, e = __game.G.energy; let mn = 99; for (let i = 0; i < 100; i++) { L(); mn = Math.min(mn, __game.G.energy); } return [a, M.hp, mn, document.querySelector('.pesan').textContent]; }); await k.up('f'); T('energy kosong', h2[2] >= 0, h2);
// terhalang
const hl = await ev(() => { kosong(3); const c = __game.arena.colliders.filter(c => c.y1 > 3 && (c.y0 || 0) < .5 && Math.hypot(c.x, c.z) < 20 && Math.hypot(c.x, c.z) > 4)[0]; if (!c) return null; const r = (c.r || Math.max(c.sx, c.sz) / 2) + 2.2, l = Math.hypot(c.x, c.z), ux = c.x / l, uz = c.z / l; letak(c.x - ux * r, c.z - uz * r); window.M = spawn('mini', c.x + ux * r, c.z + uz * r); M.cfg = { ...M.cfg, laju: 0 }; L(30); return [c, M.hp, { ...__game.G.badan.pos }, { ...M.pos }]; }); if (hl) { await k.press('j'); const x = await ev(() => { L(2); return M.hp; }); T('laser ringan disekat halangan', x === hl[1], [hl[1], x]); 
  const q = await st(); await k.press('' + ((q.q ?? 0) + 1)); T('laser matematik menembusi halangan (maklumat)', true, await ev(() => { L(12); return M.hp; })); }
// soalan jarak
const jr = await ev(() => { kosong(0); window.M = spawn('heavy', 0, 14); L(40); M.cd = 1e9; const o = []; for (const d of [13, 11.5, 10.5, 12, 14, 15.5]) { letak(M.pos.x, M.pos.z - d); L(2); o.push(d + ':' + !document.querySelector('.panel').hidden); } return o; }); T('soalan ikut jarak', true, jr);
// jawapan melalui kekunci, numpad, klik
for (const cara of ['digit', 'numpad', 'klik']) for (const ok of [true, false]) {
  await ev(() => { kosong(0); letak(0, 0); window.M = spawn('heavy', 0, 9); L(40); M.cd = 1e9; });
  const a = await st(), i = ok ? a.q : (a.q + 1) % 3; if (cara === 'digit') await k.press('' + (i + 1)); else if (cara === 'numpad') await k.press('Numpad' + (i + 1)); else await p.locator('.jw').nth(i).click();
  const m = await st(); await ev(() => L(25)); const b = await st();
  T(`${cara} ${ok ? 'betul' : 'salah'}`, ok ? b.m === a.m - 26 && b.cb === 1 && b.sc > a.sc && b.hp === 100 : b.hp < 100 && b.cb === 0 && b.m === a.m && m.jw[a.q] === 'ok', [a.m, b.m, 'hp', b.hp, 'sc', b.sc, 'en', a.en, b.en, m.jw.join('/')]);
}
// fokus butang selepas klik + Space/Enter
const f0 = await st(); await ev(() => L(60)); const f1 = await st(); await p.locator('.jw').nth(f1.q).click(); await ev(() => L(30)); const f2 = await st(); await k.press('Space'); await ev(() => L(2)); const f3 = await st(); T('Space selepas klik jawapan = lompat sahaja', f3.betul + f3.salah === f2.betul + f2.salah, await ev(() => [document.activeElement.className, __game.G.badan.pos.y]));
await ev(() => L(60)); const f4 = await st(); await k.press('Enter'); await ev(() => L(2)); const f5 = await st(); T('Enter selepas klik jawapan tidak menjawab', f4.betul + f4.salah === f5.betul + f5.salah, [f4.betul, f4.salah, f5.betul, f5.salah]);
// spam
await ev(() => { kosong(0); letak(0, 0); window.M = spawn('heavy', 0, 9); L(40); M.cd = 1e9; }); let a = await st(); for (let i = 0; i < 6; i++) await k.press('' + (a.q + 1)); await k.press('' + ((a.q + 1) % 3 + 1)); await ev(() => L(10)); let b = await st(); T('spam jawapan', b.betul === 1 && b.salah === 0 && b.m === a.m - 26, [b.betul, b.salah, a.m, b.m]);
// tahan digit
await ev(() => L(40)); a = await st(); for (let i = 0; i < 5; i++) await k.down('1'); await k.up('1'); b = await st(); T('tahan 1 tidak ulang', b.betul + b.salah - a.betul - a.salah === 1, '');
// sasaran mati di antara jawapan dan laser
await ev(() => { kosong(0); letak(0, 0); window.M = spawn('mini', 0, 6); window.N = spawn('heavy', 3, 14); L(40); M.cd = N.cd = 1e9; M.hp = 2; }); a = await st(); await k.press('' + (a.q + 1)); await ev(() => __game.langkah(.033, 2)); await k.press('j'); await ev(() => L(1)); const mt = await ev(() => M.mati); const c0 = await st(); await ev(() => L(60)); b = await st(); T('sasaran mati sebelum laser', mt && b.mod === 'main', { sebelum: c0, selepas: b, N: await ev(() => N.hp) });
// salah, kemudian sasaran mati
await ev(() => { kosong(0); letak(0, 0); window.M = spawn('mini', 0, 6); L(40); M.cd = 1e9; M.hp = 2; }); a = await st(); await k.press('' + ((a.q + 1) % 3 + 1)); await ev(() => L(1)); await k.press('j'); await ev(() => L(60)); b = await st(); T('salah lalu bunuh sasaran', b.hp === 100, { hp: b.hp, panel: b.panel });
// jeda ketika keputusan
// kutipan
const ku = await ev(() => { kosong(0); letak(0, 0); const G = __game.G; G.energy = 50; const V = G.badan.pos.clone(); G.kutipan.kristal(V.clone().set(0, 0, 2)); G.energy = 50; const e = G.energy; L(20); const r = [G.energy.toFixed(1), G.score, G.kutipan.bilKristal]; const c = __game.data.coins; G.kutipan.syiling(V.clone().set(0, 0, 3), 10); L(90); return [r, __game.data.coins - c, G.syiling]; }); T('kristal & syiling', ku[1] === 10, ku);
await tutup();
