// Imbangan: pemain simulasi. node uji/t3-bot.mjs <ulangan> [JSON tindih config] [profil saat:tepat,...] [mod pandai|pasif]
import { mula } from './t3-lib.mjs';
const N = +(process.argv[2] || 8), TIN = JSON.parse(process.argv[3] || 'null'), PR = (process.argv[4] || '2:95,4:95,7:95,2:80,4:80,7:80,2:60,4:60,7:60').split(','), ELAK = +(process.argv[5] ?? .5);
const { hal, tutup } = await mula(); const p = await hal({ sim: { sudahTutorial: true, bunyi: false } });
await p.evaluate(async t => { if (!t) return; const C = await import('/js/config.js'); const g = (a, b) => { for (const k in b) (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k])) ? g(a[k], b[k]) : a[k] = b[k]; }; g(C, t); }, TIN);
console.log('profil      arena: menang% / cubaan-1 menang% / saat / HP tinggal / syiling / jawapan / taraf');
for (const x of PR) { const [s, c] = x.split(':').map(Number); const r = await p.evaluate(kempen, [N, s, c / 100, ELAK]);
  console.log(`${s}s ${c}%`.padEnd(8), r.map((a, i) => `A${i + 1} ${a.w}%/${a.w1}% ${a.t}s hp${a.hp}(min${a.mn}) $${a.c} j${a.j} T${a.taraf}`).join(' | ')); }
console.log(p.ralat.slice(0, 2)); await tutup();
function kempen([N, saat, tepat, ELAK]) {
  const g = __game, { G, data } = g, T = window.T, R = Math.random, dt = .033, out = Array.from({ length: 5 }, () => ({ n: 0, w: 0, n1: 0, w1: 0, t: 0, hp: 0, c: 0, j: 0, ta: 0, mn: 0 }));
  const kos = { laser: [30, 60, 100, 160, 240], armor: [30, 60, 100, 160, 240], tenaga: [25, 50, 90, 140, 210], laju: [25, 50, 90, 140, 210] };
  __benih(saat * 1000 + tepat * 100);
  for (let k = 0; k < N; k++) {
    data.coins = 0; data.buka = 1; for (const q in data.taraf) data.taraf[q] = 0; let giliran = 0;
    for (let i = 0; i < 5; i++) for (let cuba = 0; cuba < 4; cuba++) {
      for (;;) { const q = ['laser', 'armor', 'laser', 'armor', 'tenaga', 'laju'][giliran % 6]; const h = kos[q][data.taraf[q]]; if (h === undefined) { giliran++; if (giliran > 60) break; continue; } if (data.coins < h) break; data.coins -= h; data.taraf[q]++; giliran++; }
      const o = out[i]; o.ta += data.taraf.laser + data.taraf.armor; const c0 = data.coins;
      g.mulaArena(i); let hm = 100, t = 0, q = null, tq = 0, arah = R() * 6.28, tA = 0, lari = false, elak = null;
      while (G.mod === 'main' && t < 900) {
        const m = G.musuhan.senarai.slice().sort((a, b) => a.pos.distanceTo(G.badan.pos) - b.pos.distanceTo(G.badan.pos))[0];
        if (G.soalan && G.kunci <= 0) { if (q !== G.soalan) { q = G.soalan; tq = saat * (.6 + R() * .8); } if ((tq -= dt) <= 0) { const ok = R() < tepat; T.tap('Digit' + ((ok ? q.betul : (q.betul + 1 + Math.floor(R() * 2)) % 3) + 1)); } }
        // gerak: dekati musuh bila tiada soalan; ketika soalan, kebanyakannya pegun, kadang-kadang jalan
        const me = G.musuhan.senarai.find(e => e.keadaan === 'amaran' && !e._lihat); if (me && elak?.m !== me) { elak = { m: me, t: .35 + R() * .3, buat: R() < ELAK }; me._lihat = true; } for (const e of G.musuhan.senarai) if (e.keadaan !== 'amaran') e._lihat = false;
        if (elak && elak.buat && (elak.t -= dt) <= 0) { T.arah(-(elak.m.pos.z - G.badan.pos.z), elak.m.pos.x - G.badan.pos.x); if (elak.m.aksi === 'hentak') { if (elak.t < -.55) { T.tap('Space'); elak.buat = false; } } else if (elak.t < -.05) { T.tap('KeyQ'); elak.buat = false; tA = .5; } }
        else if (!m && !elak?.buat) T.henti();
        else if ((tA -= dt) <= 0) { tA = .3; if (!G.soalan && m) T.arah(m.pos.x - G.badan.pos.x, m.pos.z - G.badan.pos.z); else { T.henti(); if (R() < .25) { arah = R() * 6.28; T.arah(Math.sin(arah), Math.cos(arah)); } } }
        if (m && G.energy > 60 && R() < .02) T.tap('KeyJ');
        g.langkah(dt); t += dt; hm = Math.min(hm, G.hp);
      }
      T.henti(); const w = G.mod === 'menang'; o.n++; if (!cuba) { o.n1++; o.w1 += w; } if (w) { o.w++; o.t += t; o.hp += G.hp; o.mn += hm; o.c += G.syiling; o.j += G.betul + G.salah; break; }
    }
  }
  return out.map(o => ({ w: Math.round(o.w / o.n * 100), w1: Math.round(o.w1 / o.n1 * 100), t: Math.round(o.t / (o.w || 1)), hp: Math.round(o.hp / (o.w || 1)), mn: Math.round(o.mn / (o.w || 1)), c: Math.round(o.c / (o.w || 1)), j: +(o.j / (o.w || 1)).toFixed(0), taraf: +(o.ta / o.n).toFixed(1) }));
}
