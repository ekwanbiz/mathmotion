import { hal, st, klik, jalan, tunggu, ok, tamat, D, sedia, soal } from './t2-lib.mjs';
const V = { viewport: { width: 640, height: 400 } };
// menang pantas: musuh dibuat 1 HP dan ditembak dengan jawapan betul/salah sebenar
const menang = (p, salah = 0) => p.evaluate(salah => { const g = window.__game, G = g.G, L = []; for (let i = 0; i < 6000 && G.mod === 'main'; i++) { for (const m of G.musuhan.senarai) { m.hp = Math.min(m.hp, 1); if (Math.hypot(m.pos.x - G.badan.pos.x, m.pos.z - G.badan.pos.z) > 9) { m.pos.x = G.badan.pos.x + 5; m.pos.z = G.badan.pos.z; } } if (!G.tamat) G.hp = Math.max(60, G.hp); if (G.soalan && G.kunci <= 0 && !G.jawabSudah) { const c = G.combo; g.jawab(salah > 0 ? (G.soalan.betul + 1) % 3 : G.soalan.betul); salah--; L.push(G.combo); } g.langkah(.033); } return { L, hud: { s: document.querySelector('.skor b').textContent } }; }, salah);
let p = await hal({ data: D({ coins: 5 }), ...V });
const HAD = [30, 45, 60, 80, 200]; let sblm = 5;
for (let i = 0; i < 5; i++) {
  if (i === 0) await klik(p, '.s-menu button:has-text("PLAY")');
  const r = await menang(p, i === 1 ? 4 : 0), g = await st(p); if (g.mod !== 'menang') { ok('menang arena ' + (i + 1), false, JSON.stringify(g)); break; }
  const dd = await p.$$eval('.s-menang .kira dd', a => a.map(x => x.textContent.trim())), bn = await p.locator('.s-menang .bint3 .ada').count(), G = await p.evaluate(() => { const { G } = window.__game; return [G.betul, G.salah, G.comboMaks, G.syiling, G.score, G.kutipan.bilKristal]; });
  const jang = [G[4].toLocaleString('en'), '+' + G[3], `${G[0]} / ${G[0] + G[1]}`, 'x' + G[2]];
  ok(`menang ${i + 1}: kiraan skrin`, dd.join() === jang.join() && bn === g.data.bintang[i], dd + ' bintang ' + bn);
  ok(`menang ${i + 1}: syiling skrin = tambahan sebenar`, g.data.coins - sblm === G[3] && g.ls.coins === g.data.coins, `${sblm}->${g.data.coins}`);
  const jum = [6 + 12 + 11, 12 + 17 + 23, 17 + 18 + 29, 22 + 30 + 36, 12 + 120][i]; ok(`menang ${i + 1}: semua syiling musuh sampai (${jum}+${HAD[i]})`, G[3] === jum + HAD[i], G[3]);
  ok(`menang ${i + 1}: buka`, g.data.buka === Math.min(5, i + 2)); sblm = g.data.coins;
  if (i < 4) { await klik(p, '.s-menang button:has-text("SETERUSNYA")'); ok('SETERUSNYA -> ' + (i + 2), (await st(p)).idx === i + 1); }
}
console.log('INFO bintang', (await st(p)).data.bintang.join());
await klik(p, '.s-menang button:has-text("ARENA SELECT")'); let g = await st(p); ok('akhir: ARENA SELECT', g.skrin === 'arena' && g.mod === 'menu');
const bs = await p.$$eval('.kad', k => k.map(x => x.querySelectorAll('.bint .ada').length).join()); ok('bintang di kad = data', bs === g.data.bintang.join(), bs);
// bintang terbaik kekal
await klik(p, '.kad >> nth=0'); await menang(p, 5); g = await st(p); ok('bintang terbaik kekal selepas main lebih teruk', g.data.bintang[0] === 3, await p.locator('.s-menang .bint3 .ada').count() + ' kali ini');
await klik(p, '.s-menang button:has-text("ROBOT UPGRADE")'); ok('menang -> UPGRADE', (await st(p)).skrin === 'taraf'); await klik(p, '.s-taraf .atas button');
for (let i = 0; i < 5; i++) { await klik(p, '.s-menu button:has-text("ARENA SELECT")'); await klik(p, `.kad >> nth=${i}`); g = await st(p); ok('pilih arena ' + (i + 1), g.mod === 'main' && g.idx === i && (await p.locator('.pesan').textContent()) === ['Training Arena', 'Neon City', 'Robot Factory', 'Cyber Fortress', 'Mega Titan Arena'][i]);
  if (i === 4) { await jalan(p, 60); await p.evaluate(() => { const g = window.__game, G = g.G; for (let i = 0; i < 400 && !G.musuhan.senarai.some(m => m.bos); i++) { G.hp = 100; for (const m of [...G.musuhan.senarai]) if (!m.bos) G.musuhan.cederakan(m, 999); g.langkah(.033); } g.langkah(.033, 40); }); g = await p.evaluate(() => { const m = window.__game.G.musuhan.senarai.find(m => m.bos), e = document.querySelector('.sasaran'); return [m?.hp, m?.nama, e.className, e.hidden, e.innerText.replace(/\s+/g, ' ')]; }); ok('bar bos', g[2].includes('bos') && !g[3] && g[4].includes('MEGA TITAN') && g[4].includes(String(Math.ceil(g[0]))), g.join('|')); }
  await p.keyboard.press('Escape'); await klik(p, '.s-jeda button:has-text("MENU")'); }
ok('tiada ralat', !p.ralat.length, p.ralat[0] || ''); await p.context().close();
// kad berkunci
p = await hal({ data: D({ buka: 2 }), ...V }); await klik(p, '.s-menu button:has-text("ARENA SELECT")'); await tunggu(p); await p.locator('.kad').nth(2).click({ force: true }); await p.locator('.kad').nth(3).focus(); await p.keyboard.press('Enter'); ok('kad berkunci tidak boleh dibuka', (await st(p)).skrin === 'arena'); ok('teks syarat', (await p.locator('.syarat').first().textContent()) === 'Menangi Neon City dahulu');
// reload dalam tetingkap 3 s selepas menang (syiling/arena)
await p.evaluate(() => window.__game.mulaArena(1)); await p.evaluate(() => { const g = window.__game, G = g.G; for (let i = 0; i < 6000 && !G.tamat; i++) { G.hp = 100; for (const m of [...G.musuhan.senarai]) G.musuhan.cederakan(m, 9999); g.langkah(.033); } g.langkah(.033, 60); }); g = await st(p); await p.reload(); await sedia(p); const h = await st(p); ok('muat semula semasa raikan menang (<3 s) tidak hilang kemajuan', h.data.buka === 3 && h.data.coins >= g.data.coins, `coins ${g.data.coins}->${h.data.coins}, buka ${h.data.buka}`);
await tamat();
