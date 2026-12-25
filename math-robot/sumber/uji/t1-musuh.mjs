import { mula } from './t1-lib.mjs';
const { p, T, tutup } = await mula(); const ev = (f, a) => p.evaluate(f, a), k = p.keyboard;
for (const j of ['mini', 'warrior', 'heavy', 'titan']) {
  // pasif: tiada input 60 s
  const r = await ev(j => { kosong(4); letak(0, 12); const G = __game.G; G.hp = 1e6; window.M = spawn(j, 0, -4); window.S = {}; const x = M.pos.clone(); let jalan = 0, last = '', kena = {}, hp = G.hp; for (let i = 0; i < 2400; i++) { G.sepanduk = 1; const X = M.pos.x, Z = M.pos.z; L(); jalan += Math.hypot(M.pos.x - X, M.pos.z - Z); if (M.keadaan === 'amaran' && last !== 'amaran') S[M.aksi] = (S[M.aksi] || 0) + 1; last = M.keadaan; if (G.hp < hp) { kena[M.aksi] = (kena[M.aksi] || 0) + 1; kena.dmg = hp - G.hp; hp = G.hp; } } return { jalan: +jalan.toFixed(0), serangan: S, kena, jarak: +M.pos.distanceTo(G.badan.pos).toFixed(1) }; }, j);
  T(j + ' lawan pemain pasif 79 s', r.kena.dmg > 0, r);
}
// elak setiap serangan: dengan input sebenar
const cuba = async (j, aksi, jarak, elak, n = 6, f2 = false) => {
  let kena = 0, jum = 0;
  for (let i = 0; i < n; i++) {
    const ok = await ev(([j, aksi, d, f2]) => { kosong(4); letak(0, 6); const G = __game.G; G.hp = 1e5; window.M = spawn(j, 0, 6 - d); if (f2) { M.hp = M.hpMaks * .55; G.musuhan.cederakan(M, M.hpMaks * .1); } L(30); __game.kamera.yaw = Math.PI; for (let i = 0; i < 1500; i++) { G.sepanduk = 1; L(); if (M.keadaan === 'amaran') { if (M.aksi === aksi) { window.HP = G.hp; return true; } } if (M.pos.distanceTo(G.badan.pos) > d + 1.5 || i % 100 == 0) letak(M.pos.x, M.pos.z + d); } return false; }, [j, aksi, jarak, f2]);
    if (!ok) continue; jum++; await elak(); kena += await ev(() => __game.G.hp < HP ? 1 : 0);
  }
  return `${kena}/${jum} kena`;
};
const jalanTepi = s => async () => { await k.down('d'); await ev(s => L(s), s); await k.up('d'); };
const diam = s => async () => ev(s => L(s), s);
const lompatBila = s => async () => { const t = await ev(() => { for (let i = 0; i < 120; i++) { L(); const c = __game.G.musuhan.cincin.find(c => c.aktif); if (c && M.pos.distanceTo(__game.G.badan.pos) - c.r < 2.6) return i; } return -1; }); await k.press('Space'); await ev(s => L(s), s); };
const dashBila = (b, s) => async () => { await ev(b => L(b), b); await k.down('d'); await k.press('q'); await ev(s => L(s), s); await k.up('d'); };
for (const [n, a] of Object.entries({ 'mini tembak': ['mini', 'tembak', 6], 'warrior tetak': ['warrior', 'tetak', 2.5], 'heavy peluru': ['heavy', 'peluru', 8], 'heavy hentak': ['heavy', 'hentak', 4], 'titan hentak': ['titan', 'hentak', 7], 'titan meteor': ['titan', 'meteor', 9], 'titan pancar': ['titan', 'pancar', 9], 'titan2 meteor': ['titan', 'meteor', 9, 1], 'titan2 pancar': ['titan', 'pancar', 9, 1] })) {
  const f = a[3], o = { diam: await cuba(...a.slice(0, 3), diam(80), 4, f) };
  if (n.includes('hentak')) o.lompat = await cuba(...a.slice(0, 3), lompatBila(45), 5, f); else { o.jalanD = await cuba(...a.slice(0, 3), jalanTepi(80), 5, f); o.dash = await cuba(...a.slice(0, 3), dashBila(n.includes('pancar') ? 32 : 14, 60), 5, f); }
  T('elak ' + n, true, o);
}
await tutup();
