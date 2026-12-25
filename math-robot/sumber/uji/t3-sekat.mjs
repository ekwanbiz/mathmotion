// Pemain di setiap titik arena (grid): adakah musuh sentiasa boleh dicapai / mencapai? Pemain pegun, dan pemain mengejar.
import { mula } from './t3-lib.mjs';
const { hal, tutup } = await mula(); const p = await hal({ sim: { buka: 5, sudahTutorial: true, bunyi: false } });
const M = process.argv[2] || 'pegun';
for (let i = 0; i < 5; i++) console.log(i + 1, JSON.stringify(await p.evaluate(([i, M]) => {
  const g = __game, { G } = g, T = window.T, out = { cuba: 0, lama: [], maks: 0, sum: 0 }; const jenisS = [...new Set({ 0: ['mini', 'warrior', 'heavy'], 4: ['mini', 'titan'] }[i] || ['mini', 'warrior', 'heavy'])];
  __benih(5 + i);
  for (const jenis of jenisS) for (let k = 0; k < 40; k++) {
    g.mulaArena(i); const A = g.arena, B = A.batas; T.henti();
    for (let n = 0; n < 200 && G.gel < 0; n++) g.langkah(.033);
    G.musuhan.bersih(); G.menunggu = 9999; for (let n = 0; n < 40; n++) g.langkah(.033);
    G.musuhan.bersih();
    // letak pemain secara rawak, biar fizik menolaknya keluar
    let x, z; do { x = (Math.random() * 2 - 1) * (B.r || B.x); z = (Math.random() * 2 - 1) * (B.r || B.z); } while (B.r && Math.hypot(x, z) > B.r - .8);
    G.badan.pos.set(x, Math.random() < .5 ? 0 : 6, z); G.badan.vel.set(0, 0, 0); for (let n = 0; n < 40; n++) g.langkah(.033);
    const tt = A.titikMusuh[Math.floor(Math.random() * A.titikMusuh.length)], m = G.musuhan.keluarkan(jenis, jenis === 'titan' ? { x: 0, z: 0 } : tt, {});
    let t = 0, dekat = false; for (; t < 40; t += .033) { G.hp = 100; G.energy = 0; if (M === 'kejar') T.arah(m.pos.x - G.badan.pos.x, m.pos.z - G.badan.pos.z); g.langkah(.033); if (G.soalan) { dekat = true; break; } }
    out.cuba++; out.sum += t; out.maks = Math.max(out.maks, t);
    if (!dekat || t > 20) out.lama.push(`${jenis} t=${t.toFixed(0)} pemain(${G.badan.pos.toArray().map(v => v.toFixed(1))}) musuh(${m.pos.toArray().map(v => v.toFixed(1))}) dari(${tt.x},${tt.z})`);
  }
  T.henti(); return { ...out, sum: undefined, purata: +(out.sum / out.cuba).toFixed(1), maks: +out.maks.toFixed(1), nLama: out.lama.length, lama: out.lama.slice(0, 6) };
}, [i, M])));
console.log(p.ralat); await tutup();
