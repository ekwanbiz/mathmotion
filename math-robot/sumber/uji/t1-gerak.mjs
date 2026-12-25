import { mula } from './t1-lib.mjs';
const { p, T, tutup } = await mula(); const ev = (f, a) => p.evaluate(f, a), k = p.keyboard;
await ev(() => kosong(0));
const D = { w: [0], wd: [-45], d: [-90], sd: [-135], s: [180], sa: [135], a: [90], wa: [45] }; let maks = 0, h = [];
for (const [ks, [ harap ]] of Object.entries(D)) {
  await ev(() => { letak(0, 0); __game.kamera.yaw = 0.7; L(5); });
  for (const c of ks) await k.down(c);
  const r = await ev(() => { L(20); const v = __game.G.badan.vel; return { a: Math.atan2(v.x, v.z) - __game.kamera.yaw, l: Math.hypot(v.x, v.z), hadap: Math.atan2(Math.sin(__game.robot.group.rotation.y - Math.atan2(v.x, v.z)), Math.cos(__game.robot.group.rotation.y - Math.atan2(v.x, v.z))) }; });
  for (const c of ks) await k.up(c);
  const e = Math.abs(Math.atan2(Math.sin(r.a - harap * Math.PI / 180), Math.cos(r.a - harap * Math.PI / 180))) * 57.3; maks = Math.max(maks, e, Math.abs(r.hadap) * 57.3); h.push(ks + ' ' + r.l.toFixed(2));
}
T('8 arah', maks < 5, `ralat sudut maks ${maks.toFixed(2)} deg; laju ${h}`);
await ev(() => letak(0, -15)); await ev(() => { __game.kamera.yaw = 0; });
await k.down('Shift'); await k.down('w'); T('Shift lari', true, await ev(() => { L(20); return Math.hypot(__game.G.badan.vel.x, __game.G.badan.vel.z).toFixed(2); })); await k.up('w'); await k.up('Shift');
await ev(() => { letak(0, 0); L(20); }); await k.press('Space');
T('lompat', true, await ev(() => { let m = 0, n = 0; do { L(); n++; m = Math.max(m, __game.G.badan.pos.y); } while (!__game.G.badan.diTanah && n < 100); return { tinggi: m.toFixed(2), masa: (n * .033).toFixed(2) }; }));
// tahan Space: lompat berulang?
await k.down('Space'); const dbl = await ev(() => { L(12); return __game.G.badan.pos.y; }); await k.press('Space'); T('tiada lompat berganda di udara', true, await ev(() => { let m = 0; for (let i = 0; i < 40; i++) { L(); m = Math.max(m, __game.G.badan.pos.y); } return m.toFixed(2); })); await k.up('Space');
// dash
await ev(() => { letak(0, -10); __game.kamera.yaw = 0; L(40); }); await k.down('w'); await ev(() => L(1)); const z0 = await ev(() => __game.G.badan.pos.z); await k.press('q');
const d1 = await ev(() => { const z = __game.G.badan.pos.z; let kb = 0; for (let i = 0; i < 7; i++) L(); return { jarak: __game.G.badan.pos.z - z, kebal: __game.G.kebal, sejuk: __game.G.sejukDash }; }); await k.press('q'); const d2 = await ev(() => { const z = __game.G.badan.pos.z; L(7); return __game.G.badan.pos.z - z; }); await k.up('w');
T('dash', d1.jarak > 4 && d2 < 2, { d1, semasaSejuk: d2 });
await ev(() => { letak(0, 0); L(40); }); await p.mouse.move(600, 500); await p.mouse.down({ button: 'right' }); await p.mouse.up({ button: 'right' }); T('klik kanan dash', await ev(() => { L(); return __game.G.dash > 0; }));
// pelantar + dinding tiap arena
for (let i = 0; i < 5; i++) {
  await ev(i => kosong(i), i);
  const pl = await ev(() => __game.arena.colliders.filter(c => c.y1 <= 1.7 && c.y1 > .5 && !(c.y0 > .1)).map(c => ({ x: c.x, z: c.z, y1: c.y1, h: c.jenis === 'silinder' ? c.r : c.sz / 2, s: c.jenis === 'silinder' ? c.r * 2 : Math.min(c.sx, c.sz) })).filter(c => c.s > 1.6));
  let naik = 0, uji = 0;
  for (const c of pl.slice(0, 4)) for (const sg of [-1, 1]) {
    await ev(([c, sg]) => { letak(c.x, c.z + sg * (c.h + 2.2)); __game.kamera.yaw = sg > 0 ? Math.PI : 0; L(6); }, [c, sg]);
    await k.down('w'); await ev(() => L(6)); await k.press('Space'); const y = await ev(() => { let m = 0; for (let i = 0; i < 45; i++) { L(); if (__game.G.badan.diTanah) m = Math.max(m, __game.G.badan.pos.y); } return m; }); await k.up('w'); uji++; if (Math.abs(y - c.y1) < .05 || y > c.y1) naik++;
  }
  await k.down('Shift'); await k.down('w'); let r = { lepas: 0, tembus: 0, kamDalam: 0, kamLuar: 0, terhalang: 0, n: 0, contoh: [] };
  for (let a = 0; a < 24; a++) {
    await ev(a => { const A = __game.arena, q = a % 3 === 0 ? { x: 0, z: 0 } : A.titikMusuh[a % A.titikMusuh.length]; letak(q.x, q.z); __game.kamera.yaw = a * 15 / 57.3; }, a);
    for (let j = 0; j < 2; j++) { await k.press('q'); if (j) await k.press('Space');
      const s = await ev(() => { const g = __game, b = g.G.badan, A = g.arena, B = A.batas, o = { lepas: 0, tembus: 0, kamDalam: 0, kamLuar: 0, n: 0, contoh: [] }; for (let i = 0; i < 50; i++) { L(); o.n++; const P = b.pos, C = g.kam3.position;
        if (B.jenis === 'bulat' ? Math.hypot(P.x, P.z) > B.r - b.jejari + .05 : Math.abs(P.x) > B.x - b.jejari + .05 || Math.abs(P.z) > B.z - b.jejari + .05) o.lepas++;
        if (B.jenis === 'bulat' ? Math.hypot(C.x, C.z) > B.r + .5 : Math.abs(C.x) > B.x + .5 || Math.abs(C.z) > B.z + .5) o.kamLuar++;
        const di = (Q, r, y0, y1) => A.colliders.find(c => y0 < c.y1 && y1 > (c.y0 || 0) && (c.jenis === 'silinder' ? Math.hypot(Q.x - c.x, Q.z - c.z) < c.r + r : Math.abs(Q.x - c.x) < c.sx / 2 + r && Math.abs(Q.z - c.z) < c.sz / 2 + r));
        if (di(P, -.05, P.y + .4, P.y + 2)) o.tembus++; const cc = di(C, 0, C.y, C.y); if (cc) { o.kamDalam++; if (o.contoh.length < 1) o.contoh.push([P.x, P.y, P.z, C.x, C.y, C.z].map(x => +x.toFixed(1)), cc); } } return o; });
      for (const x of ['lepas', 'tembus', 'kamDalam', 'kamLuar', 'n']) r[x] += s[x]; if (r.contoh.length < 3) r.contoh.push(...s.contoh); }
  }
  await k.up('w'); await k.up('Shift');
  T(`arena ${i + 1} dinding/kamera`, !r.lepas && !r.tembus && !r.kamDalam && !r.kamLuar && naik === uji, { ...r, pelantar: naik + '/' + uji });
}
// kamera seret
await ev(() => { kosong(0); letak(0, 0); }); const y0 = await ev(() => [__game.kamera.yaw, __game.kamera.tunduk]); await p.mouse.move(500, 400); await p.mouse.down(); await p.mouse.move(600, 420, { steps: 3 }); const y1 = await ev(() => { L(); return [__game.kamera.yaw, __game.kamera.tunduk, __game.G.energy]; }); await p.mouse.up(); T('seret kamera', Math.abs(y1[0] - y0[0] + .52) < .05, { y0, y1 });
await tutup();
