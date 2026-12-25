import { mula } from './t1-lib.mjs';
const [w, h] = process.argv.slice(2).map(Number), sentuh = w < 1000;
const { p, tutup } = await mula({ viewport: { width: w, height: h }, hasTouch: sentuh, isMobile: sentuh }); const ev = (f, a) => p.evaluate(f, a);
const S = async n => { await ev(() => __game.lukis()); await p.waitForTimeout(250); await p.screenshot({ path: `uji/t1-${w}-${n}.png` }); };
// tunggu aksi musuh mencapai masa t; kamera auto
const babak = async (n, ar, j, aksi, d, t, f2) => { const ok = await ev(([ar, j, aksi, d, t, f2]) => { kosong(ar); letak(0, 9); __game.kamera.yaw = Math.PI; __game.G.hp = 70; window.M = spawn(j, 0, 9 - d); if (f2) __game.G.musuhan.cederakan(M, M.hpMaks * .55); __game.kamera.senyap = 9; const G = __game.G; for (let i = 0; i < 2500; i++) { G.hp = 70; L(); if (M.aksi === aksi && (M.keadaan === 'amaran' || M.keadaan === 'serang') && M.t >= M.T * t) return M.keadaan + M.t.toFixed(2); if (i % 200 === 199) M.cd = 0; } return 0; }, [ar, j, aksi, d, t, f2]); console.log(n, ok); await S(n); };
await babak('mini', 1, 'mini', 'tembak', 6, .8);
await babak('warrior', 2, 'warrior', 'tetak', 4, .97);
await babak('heavy-peluru', 3, 'heavy', 'peluru', 8, 1.5);
await babak('heavy-hentak', 3, 'heavy', 'hentak', 3.5, 1.35);
await babak('titan-amaran', 4, 'titan', 'pancar', 9, .85, 1);
await babak('titan-pancar', 4, 'titan', 'pancar', 9, 1.22, 1);
await babak('titan-meteor', 4, 'titan', 'meteor', 9, 1.05, 1);
await babak('titan-hentak', 4, 'titan', 'hentak', 8, 1.3);
await ev(() => { kosong(3); letak(0, 8); window.M = spawn('warrior', 0, 3); L(40); __game.G.hp = 1; for (let i = 0; i < 900 && !__game.G.tamat; i++) { __game.G.hp = Math.min(1, __game.G.hp); L(); } L(75); }); await S('kalah');
await tutup();
