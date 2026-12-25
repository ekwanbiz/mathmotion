import { mula } from './t1-lib.mjs';
for (const vp of [{ width: 1280, height: 720 }, { width: 844, height: 390 }, { width: 390, height: 844 }]) {
  const { p, T, tutup } = await mula(vp.width === 1280 ? {} : { viewport: vp, hasTouch: true, isMobile: true }); const ev = (f, a) => p.evaluate(f, a), k = p.keyboard;
  for (const [ar, j] of [[1, 'mini'], [2, 'warrior'], [3, 'heavy'], [4, 'titan']]) {
    await ev(([ar, j]) => { kosong(ar); const A = __game.arena; letak(0, 14 > (A.batas.r || A.batas.z) - 3 ? 8 : 12); __game.kamera.yaw = Math.PI; __game.G.hp = 1e6; window.M = spawn(j, 0, 0); __game.kamera.senyap = 9; L(60);
      window.U = { n: 0, luar: 0, bawahPanel: 0, terlindung: 0, dibelakangRobot: 0, atasLuar: 0 };
      window.ukur = n => { const V = M.pos.constructor; for (let i = 0; i < n; i++) { L(); __game.G.hp = 1e6; if (i % 3) continue; U.n++; const c = __game.kam3; c.updateMatrixWorld(); const W = innerWidth, H = innerHeight, S = h => { const v = new V(M.pos.x, M.pos.y + M.tinggi * h, M.pos.z).project(c); return v.z > 1 ? [-999, -999] : [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
        const m = S(.5), t = S(1), P = document.querySelector('.panel'), r = P.getBoundingClientRect(); if (m[0] < 0 || m[0] > W || m[1] < 0 || m[1] > H) { U.luar++; continue; } if (t[1] < 0) U.atasLuar++; if (!P.hidden && m[0] > r.left && m[0] < r.right && m[1] < r.bottom && m[1] > r.top) U.bawahPanel++;
        const b = __game.G.badan.pos, q = new V(b.x, b.y + 1.2, b.z).project(c), qx = (q.x + 1) / 2 * W; const f = new V(b.x, b.y + 2.3, b.z).project(c), tinggiP = Math.abs(f.y - q.y) / 2 * H; if (Math.abs(qx - m[0]) < tinggiP * .5 && m[1] > (1 - f.y) / 2 * H) U.dibelakangRobot++;
        // halangan
        const a = c.position, C = __game.arena.colliders; let h = false; for (let s = 0; s < 1 && !h; s += .02) { const x = a.x + (M.pos.x - a.x) * s, y = a.y + (M.pos.y + M.tinggi * .6 - a.y) * s, z = a.z + (M.pos.z - a.z) * s; h = C.some(o => y < o.y1 && y > (o.y0 || 0) && (o.jenis === 'silinder' ? Math.hypot(x - o.x, z - o.z) < o.r : Math.abs(x - o.x) < o.sx / 2 && Math.abs(z - o.z) < o.sz / 2)); } if (h) U.terlindung++; } }; }, [ar, j]);
    for (const c of ['', 'd', 'a', 's', 'w', 'd']) { if (c) await k.down(c); await ev(() => ukur(75)); if (c) await k.up(c); }
    T(`${vp.width} ${j}`, true, await ev(() => U));
  }
  await tutup();
}
