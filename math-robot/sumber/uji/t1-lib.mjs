import { pelayan } from '../alat/pelayan.mjs'; import { buka } from '../alat/pelayar.mjs';
export async function mula(o = {}) {
  const s = await pelayan(), b = await buka(), ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, ...o });
  await ctx.addInitScript(() => { let a = 777; Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; });
  const p = await ctx.newPage(); p.ralat = []; p.on('pageerror', e => p.ralat.push(e.message)); p.on('console', m => m.type() === 'error' && p.ralat.push(m.text()));
  await p.goto(s.url + 'index.html?ujian=1'); await p.waitForFunction('window.sedia===true', null, { timeout: 90000 });
  await p.evaluate(() => {
    const g = __game, G = g.G; __game.data.sudahTutorial = true; g.data.buka = 5;
    window.L = (n = 1, dt = .033) => g.langkah(dt, n);
    window.kosong = i => { g.mulaArena(i); L(100); G.musuhan.bersih(); G.kutipan.bersih(); G.menunggu = 1e9; G.masaKristal = 1e9; G.sepanduk = 0; g.kamera.senyap = -1e9; L(3); };
    window.spawn = (j, x, z) => { const m = G.musuhan.keluarkan(j, { x, z }, { hp: 1, rosak: 1 }); return m; };
    window.letak = (x, z, y = 0) => { G.badan.pos.set(x, y, z); G.badan.vel.set(0, 0, 0); g.kamera.senyap = -1e9; };
  });
  const T = (n, ok, i = '') => console.log(ok ? 'PASS' : 'FAIL', n, '|', typeof i === 'string' ? i : JSON.stringify(i));
  return { p, ctx, T, tutup: async () => { console.log('ralat konsol:', p.ralat.length, p.ralat.slice(0, 2)); await b.close(); s.tutup(); } };
}
