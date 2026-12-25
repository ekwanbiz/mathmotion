import { mula } from './t1-lib.mjs';
const { p, tutup } = await mula(); const ev = (f, a) => p.evaluate(f, a); let n = 0;
for (const [ar, j, d] of [[4, 'titan', 7.8], [3, 'heavy', 4], [2, 'heavy', 4]]) {
  await ev(([ar, j, d]) => { kosong(ar); letak(0, 9); __game.kamera.yaw = Math.PI; window.M = spawn(j, 0, 9 - d); __game.kamera.senyap = 9; const G = __game.G; for (let i = 0; i < 4000; i++) { G.hp = 100; L(); if (j === 'heavy' && M.keadaan === 'gerak' && M.pos.distanceTo(G.badan.pos) > 4.4) { G.badan.pos.copy(M.pos); G.badan.pos.z += 4; } window.C = G.musuhan.cincin.find(c => c.aktif); if (C && C.r > d - 1.8) break; } }, [ar, j, d]);
  await ev(() => L(3)); // gelombang visual tamat
  // beza piksel dengan dan tanpa cincin, dipisah separuh depan / belakang
  console.log(j, ar, await ev(() => { const g = __game, gl = g.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, baca = () => { g.lukis(); const a = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, a); return a; }; const a = baca(); C.mesh.visible = false; const b = baca(); C.mesh.visible = true; const V = M.pos.constructor, garis = (new V(M.pos.x, 0, M.pos.z).project(g.kam3).y + 1) / 2 * H; let D = [0, 0, 0], F = [0, 0, 0]; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, s = Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]); if (s > 12) { const q = y > garis ? F : D; q[0]++; q[1] += s; q[2] = Math.max(q[2], s); } } return { r: C.r, op: C.mesh.material.opacity, depan: [D[0], Math.round(D[1] / D[0]), D[2]], belakang: [F[0], Math.round(F[1] / F[0]), F[2]], jarak: M.pos.distanceTo(g.G.badan.pos) }; }));
  await ev(() => __game.lukis()); await p.waitForTimeout(200); await p.screenshot({ path: `uji/t1-ring${n++}.png` });
}
await tutup();
