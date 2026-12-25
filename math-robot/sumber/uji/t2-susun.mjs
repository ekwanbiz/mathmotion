// node uji/t2-susun.mjs LxT ...  : tangkapan + semakan susun atur setiap skrin
import { hal, st, klik, jalan, tunggu, D, soal, b, s } from './t2-lib.mjs';
const semak = () => { const out = [], W = innerWidth, H = innerHeight, vis = e => { if (e.closest('[hidden]')) return false; const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; };
  const nm = e => (e.className?.baseVal ?? e.className ?? e.tagName).toString().slice(0, 30) + ':' + (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 25);
  const scr = [...document.querySelectorAll('.skrin')].find(vis);
  if (document.documentElement.scrollWidth > W) out.push('scrollX');
  const btn = [...document.querySelectorAll('#ui button,#ui a,.kw-btn,.kw-joy')].filter(vis);
  const scrol = scr && scr.scrollHeight > scr.clientHeight + 1; if (scrol) out.push(`tatal ${scr.scrollHeight}/${scr.clientHeight}`);
  const hudBeku = document.querySelector('.hud').inert;
  const aktif = btn.filter(e => !(hudBeku && e.closest('.hud')));
  for (const e of aktif) { let r = e.getBoundingClientRect(), h = r.height, w = r.width; const ps = getComputedStyle(e, '::before'); if (e.closest('.seg')) h += 12; if (w < 43.5 || h < 43.5) out.push(`<44 ${nm(e)} ${w.toFixed(0)}x${h.toFixed(0)}`); if (r.left < -1 || r.right > W + 1 || (!scrol && (r.top < -1 || r.bottom > H + 1))) out.push(`luar ${nm(e)} ${[r.left, r.top, r.right, r.bottom].map(Math.round)}`); }
  // sasaran klik di tengah betul-betul elemen itu?
  for (const e of aktif) { const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (y < H && y > 0) { const t = document.elementFromPoint(x, y); if (t && !e.contains(t) && !t.contains(e)) out.push(`terlindung ${nm(e)} oleh ${nm(t)}`); } }
  // teks terpotong / melimpah / bertindih
  const T = []; const w = document.createTreeWalker(document.getElementById('ui'), 4); let n; while (n = w.nextNode()) { const e = n.parentElement; if (!n.data.trim() || !vis(e) || (hudBeku && e.closest('.hud'))) continue; const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect(); if (!r.width) continue; T.push([e, r, n.data.trim()]);
    if (r.left < -1 || r.right > W + 1 || (!scrol && (r.top < -2 || r.bottom > H + 2))) out.push(`teks luar "${n.data.trim().slice(0, 30)}"`);
    const pl = e.closest('button,.plat,.baris,.kad'); if (pl) { const q = pl.getBoundingClientRect(); if (r.left < q.left || r.right > q.right || r.bottom > q.bottom + 1 || r.top < q.top - 2) out.push(`teks keluar plat "${n.data.trim().slice(0, 30)}" ${Math.round(r.right - q.right)},${Math.round(r.bottom - q.bottom)}`); }
    const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 11) out.push(`fon ${fs} "${n.data.trim().slice(0, 20)}"`); }
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const a = T[i], c = T[j]; if (a[0] === c[0] || a[0].closest('.gelombang') || c[0].closest('.gelombang')) continue; const x = Math.min(a[1].right, c[1].right) - Math.max(a[1].left, c[1].left), y = Math.min(a[1].bottom, c[1].bottom) - Math.max(a[1].top, c[1].top); if (x > 2 && y > 5) out.push(`teks bertindih "${a[2].slice(0, 18)}" x "${c[2].slice(0, 18)}" ${x.toFixed(0)}x${y.toFixed(0)}`); }
  const blok = ['.panel', '.sasaran', '.petunjuk', '.pesan', '.combo', '.kiri', '.kanan', '.kw-joy', '.kw-serang', '.kw-lompat', '.kw-dash'].map(q => [q, document.querySelector(q)]).filter(x => x[1] && vis(x[1]) && !hudBeku); for (let i = 0; i < blok.length; i++) for (let j = i + 1; j < blok.length; j++) { if (blok[i][1].contains(blok[j][1]) || blok[j][1].contains(blok[i][1])) continue; const a = blok[i][1].getBoundingClientRect(), c = blok[j][1].getBoundingClientRect(); const x = Math.min(a.right, c.right) - Math.max(a.left, c.left), y = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top); if (x > 2 && y > 2) out.push(`blok ${blok[i][0]} x ${blok[j][0]} ${x.toFixed(0)}x${y.toFixed(0)}`); }
  return [...new Set(out)]; };
for (const v of process.argv.slice(2)) {
  const [W, H] = v.split('x').map(Number), sen = Math.min(W, H) < 500;
  const p = await hal({ data: D({ coins: 12345, buka: 3, bintang: [3, 2, 0, 0, 0], sudahTutorial: false, taraf: { laser: 5, armor: 2, tenaga: 0, laju: 3 }, kualiti: 'rendah' }), viewport: { width: W, height: H }, hasTouch: sen, isMobile: sen, deviceScaleFactor: 1 });
  await p.evaluate(() => document.fonts.ready);
  const amb = async n => { await tunggu(p, 60); console.log(v, n, (await p.evaluate(semak)).join(' ; ') || 'bersih'); await p.evaluate(() => window.__game.lukis()); await p.screenshot({ path: `uji/t2/${v}-${n}.png` }); };
  await jalan(p, 3); await amb('menu');
  for (const [k, t] of [['taraf', 'ROBOT UPGRADE'], ['arena', 'ARENA SELECT'], ['cara', 'HOW TO PLAY']]) { await klik(p, `.s-menu button:has-text("${t}")`); if (k === 'taraf') await p.evaluate(() => { window.__game.data.coins = 95; document.querySelector('.s-taraf .atas button'); }); await amb(k); await klik(p, `.s-${k} .atas button`); }
  await p.evaluate(() => { window.__game.data.coins = 12345; window.__game.mulaArena(4); }); await jalan(p, 45); await amb('gelombang'); await tunggu(p, 1800);
  await soal(p); await p.evaluate(() => { const g = window.__game, G = g.G; G.score = 12850; G.combo = 12; g.langkah(.033, 2); }); await amb('soalan');
  await p.evaluate(() => { const g = window.__game, G = g.G; for (let i = 0; i < 600 && !(G.musuhan.senarai.some(m => m.bos) && G.soalan && G.kunci <= 0); i++) { G.hp = 100; for (const m of [...G.musuhan.senarai]) { if (!m.bos) G.musuhan.cederakan(m, 999); else if (Math.hypot(m.pos.x - G.badan.pos.x, m.pos.z - G.badan.pos.z) > 9) G.badan.pos.set(m.pos.x + 7, 0, m.pos.z); } g.langkah(.033); } G.energy = 2; }); await p.keyboard.press('f'); await jalan(p, 1); await p.evaluate(() => { const g = window.__game; g.jawab((g.G.soalan.betul + 1) % 3); g.G.combo = 12; g.langkah(.033); }); await amb('bos-salah');
  await p.keyboard.press('Escape'); await amb('jeda'); await klik(p, '.s-jeda .kuning');
  await p.evaluate(() => { const g = window.__game, G = g.G; for (let i = 0; i < 900 && G.mod === 'main'; i++) { if (!G.tamat) G.hp = 100; for (const m of [...G.musuhan.senarai]) G.musuhan.cederakan(m, 9999); g.langkah(.033); } }); await amb('menang');
  await p.evaluate(() => { const g = window.__game, G = g.G; g.mulaArena(1); for (let i = 0; i < 900 && G.mod === 'main'; i++) { if (G.soalan && !G.tamat) { G.hp = 1; g.jawab((G.soalan.betul + 1) % 3); } for (const m of G.musuhan.senarai) if (Math.hypot(m.pos.x - G.badan.pos.x, m.pos.z - G.badan.pos.z) > 9) { m.pos.x = G.badan.pos.x + 5; m.pos.z = G.badan.pos.z; } g.langkah(.033); } }); await amb('kalah');
  if (p.ralat.length) console.log(v, 'RALAT', p.ralat[0]); await p.context().close();
}
await b.close(); s.tutup(); process.exit(0);
