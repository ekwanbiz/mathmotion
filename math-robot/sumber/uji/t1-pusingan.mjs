import { mula } from './t1-lib.mjs';
const { p, T, tutup } = await mula(); const ev = (f, a) => p.evaluate(f, a), k = p.keyboard;
// animasi tanpa tulang hiasan
await ev(() => { window.pose = () => { const o = {}; __game.robot.group.traverse(b => { if (b.isBone && !/api|kilat|mata|riang|telinga|sayap|pend/i.test(b.name || '')) o[b.name || b.id] = b.rotation.toArray().slice(0, 3); }); return o; }; window.bz = (a, b) => { let m = 0; for (const n in a) a[n].forEach((x, i) => m = Math.max(m, Math.abs(x - b[n][i]))); return +(m * 57.3).toFixed(0); }; kosong(0); letak(0, 0); L(60); window.P0 = pose(); });
const A = {}; const ambil = (n, f) => ev(([n, f]) => { L(f); (window.PO ??= { diam: P0 })[n] = pose(); let g = 0, l = pose(); for (let i = 0; i < 10; i++) { L(); const q = pose(); g = Math.max(g, bz(l, q)); l = q; } return [bz(P0, PO[n]), g]; }, [n, f]);
A.diam = await ambil('diam2', 30); await k.down('w'); A.jalan = await ambil('jalan', 15); await k.down('Shift'); A.lari = await ambil('lari', 15); await k.up('w'); await k.up('Shift'); await ev(() => L(40)); await k.press('j'); A.serang = await ambil('serang', 2); await ev(() => L(40)); await ev(() => __game.G.musuhan.padaKena(1, {})); A.kena = await ambil('kena', 2); await ev(() => L(40)); await ev(() => __game.robot.main('serangKuat')); A.kuat = await ambil('kuat', 6); await ev(() => L(60)); await ev(() => __game.robot.main('salah')); A.salah = await ambil('salah', 8); await ev(() => L(60));
T('tulang robot [beza dari diam deg, gerak maks/bingkai deg]', true, A);
// titan muncul atas pemain
T('titan muncul ketika pemain di tengah', true, await ev(() => { __game.mulaArena(4); const G = __game.G; let m = 0; for (let n = 0; n < 1500 && G.gel < 1; n++) { G.hp = 100; G.musuhan.senarai.slice().forEach(e => e.umur > 1 && G.musuhan.cederakan(e, 999)); L(); } letak(0, 0); let n = 0, o = []; while (!G.musuhan.senarai.length && n++ < 100) L(); for (let i = 0; i < 60; i++) { L(); if (i % 10 == 0) o.push(Math.hypot(G.badan.pos.x - G.musuhan.senarai[0].pos.x, G.badan.pos.z - G.musuhan.senarai[0].pos.z).toFixed(1)); } return { o, y: G.badan.pos.y, hp: G.hp }; }));
// setiap arena: gelombang sebenar, menjawab dengan kekunci sebenar; kira gelombang
for (let i = 0; i < 5; i++) {
  await ev(i => { __game.mulaArena(i); window.lihat = []; }, i); let n = 0;
  for (; n < 160; n++) {
    const s = await ev(() => { const g = __game, G = g.G; for (let i = 0; i < 60; i++) { if (G.mod !== 'main') break; G.hp = 100; if (lihat[G.gel] === undefined && G.gel >= 0) lihat[G.gel] = new Set(); G.musuhan.senarai.forEach(m => lihat[G.gel].add(m.id + m.jenis)); if (G.musuhan.senarai[0]?.fasa2) window.f2 = 1; if (G.soalan && G.kunci <= 0 && !G.jawabSudah) return { q: G.soalan.betul }; const m = G.musuhan.senarai[0]; if (m) { const d = m.pos.clone().sub(G.badan.pos).setY(0); if (d.length() > 5) G.badan.pos.addScaledVector(d.normalize(), .2); } L(); } return { mod: G.mod, tamat: G.tamat }; });
    if (s.q !== undefined) { await k.press('' + (s.q + 1)); await ev(() => L(1)); } else if (s.mod !== 'main') break;
  }
  const r = await ev(() => ({ mod: __game.G.mod, g: lihat.map(s => [...s].map(x => x.replace(/\d+/, '')).join('+')), f2: window.f2, betul: __game.G.betul, sk: document.body.dataset.skrin })); T(`arena ${i + 1} gelombang`, r.mod === 'menang', r);
}
// kalah melalui musuh sebenar tanpa input
T('kalah pasif arena 1..5 [saat]', true, await ev(() => [0, 1, 2, 3, 4].map(i => { __game.mulaArena(i); const G = __game.G; let n = 0; while (G.mod === 'main' && n < 6000) { L(); n++; } return `${G.mod} ${(n * .033).toFixed(0)}`; })));
await tutup();
