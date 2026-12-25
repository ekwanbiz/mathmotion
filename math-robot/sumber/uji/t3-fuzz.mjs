import { mula } from './t3-lib.mjs';
const seeds = (process.argv[2] || '1,2,3').split(',').map(Number), MIN = +(process.argv[3] || 10);
const { hal, tutup } = await mula();
for (const seed of seeds) {
  const p = await hal({ seed, sim: { buka: 5, coins: 0, taraf: { laser: seed % 6, armor: seed % 3, tenaga: seed % 6, laju: (seed * 2) % 6 }, sudahTutorial: true, bunyi: false } });
  const jum = {}; const t0 = Date.now(); let detik = 0;
  while (detik < MIN * 60 && Date.now() - t0 < 50000 / seeds.length) {
    if (Math.random() < .3) await p.setViewportSize([{ width: 390, height: 844 }, { width: 844, height: 390 }, { width: 1280, height: 720 }, { width: 320, height: 480 }][Math.floor(Math.random() * 4)]);
    const r = await p.evaluate(fuzz, [60, seed * 1000 + detik]); detik += r.masa;
    for (const k in r.isu) { jum[k] ??= { n: 0, c: r.isu[k].c }; jum[k].n += r.isu[k].n; }
    for (const k in r.kira) (jum.kira ??= {})[k] = ((jum.kira)[k] || 0) + r.kira[k];
  }
  console.log(`benih ${seed}: ${(detik / 60).toFixed(1)} min simulasi, ${((Date.now() - t0) / 1000).toFixed(0)}s`, JSON.stringify(jum, null, 1), 'ralat', p.ralat.slice(0, 3));
  await p.context().close();
}
await tutup();
function fuzz([saat, benih]) {
  const g = __game, { G } = g, T = window.T, isu = {}, kira = {}; __benih(benih);
  const R = Math.random, C = n => kira[n] = (kira[n] || 0) + 1;
  const lapor = (k, c) => { (isu[k] ??= { n: 0, c }).n++; };
  let masa = 0, dtM = 0, hala = 0, tHala = 0, dt = .016, hilang = 0;
  const F = Number.isFinite;
  let dalamNow = false; const semakBadan = (b, n) => {
    const { x, y, z } = b.pos, A = g.arena, r = b.jejari, info = () => `${n} arena${G.idx} (${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}) dt${dt.toFixed(3)} t${masa.toFixed(1)}`;
    if (![x, y, z, b.vel.x, b.vel.y, b.vel.z].every(F)) return lapor('NaN ' + n, info());
    if (y < -.01 || y > 15) lapor('y luar ' + n, info());
    const B = A.batas; if (B.jenis === 'bulat' ? Math.hypot(x, z) > B.r - r + .02 : Math.abs(x) > B.x - r + .02 || Math.abs(z) > B.z - r + .02) lapor('luar batas ' + n, info());
    for (const c of A.colliders) { const y0 = c.y0 ?? 0, y1 = c.y1 ?? 99; if (y >= y1 - .36 || y + b.tinggi <= y0 + .01) continue;
      let d; if (c.jenis === 'silinder') d = r + c.r - Math.hypot(x - c.x, z - c.z); else { const qx = Math.abs(x - c.x) - c.sx / 2, qz = Math.abs(z - c.z) - c.sz / 2; d = qx < 0 && qz < 0 ? r + Math.min(-qx, -qz) : r - Math.hypot(Math.max(0, qx), Math.max(0, qz)); }
      if (d > .15) dalamNow = true, (T.dc = (T.dc || 0) + dt) > .3 && lapor(`dalam collider ${n}`, info() + ` d=${d.toFixed(2)} c=${JSON.stringify(c)}`); }
  };
  while (masa < saat) {
    if (G.mod === 'menu' || G.mod === 'menang' || G.mod === 'kalah') { C(G.mod); if (R() < .3 || G.mod !== 'menu') { g.mulaArena(Math.floor(R() * 5)); C('mula'); } }
    if (R() < .0004) { g.mulaArena(Math.floor(R() * 5)); C('tukar'); }
    if (R() < .001) { T.tap('Escape'); C('jeda'); }
    if (G.mod === 'jeda' && R() < .05) T.tap('Escape');
    if ((tHala -= dt) <= 0) { tHala = R() * 2; hala = R() < .6 && G.musuhan.senarai[0] ? NaN : R() * 6.28; if (R() < .2) T.henti(), hala = null; }
    if (R() < .03) R() < .5 ? T.kd('ShiftLeft') : T.ku('ShiftLeft');
    if (hala !== null) { const e = G.musuhan.senarai[0]; if (Number.isNaN(hala)) { if (e) T.arah(e.pos.x - G.badan.pos.x, e.pos.z - G.badan.pos.z); } else T.arah(Math.sin(hala), Math.cos(hala)); }
    if (R() < .03) T.tap('Space'); if (R() < .03) T.tap('KeyQ'); if (R() < .04) T.tap('KeyJ');
    if (G.soalan && R() < .02) { const i = R() < .8 ? G.soalan.betul : Math.floor(R() * 4) - 0; T.tap('Digit' + (i + 1)); C('jawab'); }
    if (R() < .01) G.energy = 0;
    if (R() < .02) dtM = [.004, .016, .033, .05][Math.floor(R() * 4)]; dt = R() < .1 ? .004 + R() * .046 : dtM || .016;
    try { g.langkah(dt); } catch (e) { lapor('exception', e.stack.slice(0, 500)); }
    masa += dt;
    if (![G.hp ?? 0, G.energy ?? 0, G.score ?? 0, g.data.coins, g.kamera.yaw, ...g.kam3.position.toArray()].every(F)) lapor('NaN G', `${G.hp} ${G.energy}`);
    if (G.mod !== 'main') continue;
    dalamNow = false; semakBadan(G.badan, 'pemain'); for (const m of G.musuhan.senarai) semakBadan(m, m.jenis);
    if (!dalamNow) T.dc = 0;
    const dekat = G.musuhan.senarai.some(m => Math.hypot(m.pos.x - G.badan.pos.x, m.pos.z - G.badan.pos.z) < 10.9);
    if (!G.tamat && dekat && !G.soalan && G.kunci <= 0 && G.sepanduk <= 0) { hilang += dt; if (hilang > .06) lapor('soalan hilang', `t${masa}`); } else hilang = 0;
    if (G.soalan && document.querySelector('.panel').hidden) lapor('panel tersembunyi', '');
    if (g.scene.children.length > 200) lapor('scene banyak', g.scene.children.length);
  }
  return { masa, isu, kira };
}
