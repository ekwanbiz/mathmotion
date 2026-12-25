import { mula } from './t1-lib.mjs';
const { p, tutup } = await mula(); const ev = (f, a) => p.evaluate(f, a);
for (let ar = 0; ar < 5; ar++) console.log(ar + 1, JSON.stringify(await ev(ar => {
  kosong(ar); letak(0, 9); __game.kamera.yaw = Math.PI; __game.kamera.senyap = 9; L(30);
  const g = __game, mu = g.G.musuhan, gl = g.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, baca = () => { g.lukis(); const a = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, a); return a; };
  const beza = m => { const a = baca(); m.visible = false; const b = baca(); m.visible = true; let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 12) n++; return n; };
  const o = {}, C = mu.cincin[0].mesh, J = mu.jalur[0];
  for (const r of [2, 4, 6]) { C.position.set(0, 0, 0); C.scale.set(r, 1, r); C.material.opacity = .95; C.visible = true; const x = beza(C); C.renderOrder = 5; const y = beza(C); C.renderOrder = 0; o['cincin r' + r] = [x, y]; } C.visible = false;
  for (const [n, z, w, l] of [['jalur mini', 0, .24, 8], ['jalur titan', 0, 2, 21]]) { J.position.set(0, .06, z); J.rotation.y = 0.15; J.scale.set(w, 1, l); J.material.opacity = .6; J.visible = true; const x = beza(J); J.renderOrder = 5; const y = beza(J); J.renderOrder = 0; o[n] = [x, y]; } J.visible = false;
  return o; }, ar)));
await tutup();
