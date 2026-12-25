// Ujian hujung ke hujung: main permainan sebenar dengan papan kekunci, tetikus dan sentuhan.
// Masa permainan digerakkan oleh __game.langkah, bukan jam, dan Math.random berbenih, jadi hasilnya berulang.
// node tests/e2e.mjs [--gambar] [--satu-fail]
import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
import { pelayan } from '../alat/pelayan.mjs'; import { buka } from '../alat/pelayar.mjs';

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GAMBAR = process.argv.includes('--gambar'), SATU = process.argv.includes('--satu-fail');
const DT = 0.033;
let gagal = 0, lulus = 0;
const semak = (nama, ok, info = '') => { ok ? lulus++ : gagal++; console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${nama}${!ok || info === '' ? '' : `  (${info})`}${ok || info === '' ? '' : `  -> ${info}`}`); };
async function bahagian(nama, fn) {
  console.log(`\n# ${nama}`);
  try { await fn(); } catch (e) { semak(`${nama}: ralat ujian`, false, e.message.split('\n').slice(0, 4).join(' | ')); }
}

const s = await pelayan(), pelayar = await buka();
const alamat = SATU ? pathToFileURL(path.join(akar, 'hasil/math-robot.html')).href : s.url + 'index.html';

async function halaman(opsyen) {
  const ctx = await pelayar.newContext({ reducedMotion: 'reduce', ...opsyen });
  await ctx.addInitScript(() => { let a = 12345; Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; });
  const p = await ctx.newPage(); p.setDefaultTimeout(30000); p.ralat = [];
  p.on('console', m => { if (m.type() === 'error') p.ralat.push(m.text()); });
  p.on('pageerror', e => p.ralat.push(e.stack || String(e)));
  p.on('requestfailed', r => p.ralat.push(`gagal muat ${r.url().slice(0, 100)}`));
  await mula(p);
  return p;
}
const mula = async p => { await p.goto(alamat + '?ujian=1'); await p.waitForFunction(() => window.sedia === true, null, { timeout: 90000 }); };
const jalan = (p, n = 1) => p.evaluate(([dt, n]) => window.__game.langkah(dt, n), [DT, n]);
const baca = p => p.evaluate(() => {
  const { G, data, kam3, kamera } = window.__game, m = G.sasaran;
  return { mod: G.mod, idx: G.idx, hp: G.hp, energy: G.energy, score: G.score, combo: G.combo, gel: G.gel, dash: G.dash, tamat: G.tamat, salah: G.salah,
    pos: G.badan.pos.toArray(), vel: G.badan.vel.toArray(), diTanah: G.badan.diTanah, kam: kam3.position.toArray(), kyaw: kamera.yaw,
    soalan: G.soalan && { ...G.soalan }, sedia: !!G.soalan && G.kunci <= 0, m: m && { id: m.id, hp: m.hp, hpMaks: m.hpMaks },
    musuh: G.musuhan.senarai.map(e => ({ jenis: e.jenis, hp: e.hp, x: e.pos.x, z: e.pos.z })), data: JSON.parse(JSON.stringify(data)) };
});
const jarak = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]);
const nampak = (p, sel) => p.locator(sel).first().isVisible();
// UI menolak klik dalam 280 ms selepas skrin bertukar (elak tekan berganda), jadi tunggu had itu dahulu.
async function klikMenu(p, sel) {
  await p.evaluate(ms => new Promise(r => setTimeout(r, ms)), /s-(menang|kalah)/.test(sel) ? 740 : 320);
  await (p.sentuh ? p.locator(sel).first().tap() : p.locator(sel).first().click());
}
const tekan = (p, sel) => p.sentuh ? p.locator(sel).tap() : p.locator(sel).click();
async function gambar(p, nama) {
  if (!GAMBAR) return;
  await p.evaluate(() => window.__game.lukis()); await p.screenshot({ path: path.join(akar, 'uji', `e2e-${nama}.png`), timeout: 60000 });
}
// Maju sehingga soalan sedia dijawab atau pusingan tamat.
const tungguSoalan = (p, maks) => p.evaluate(([dt, maks]) => {
  const g = window.__game, G = g.G;
  for (let i = 0; i < maks; i++) { if (G.mod !== 'main' || (G.soalan && G.kunci <= 0 && !G.jawabSudah && !G.tamat)) break; g.langkah(dt, 1); }
}, [DT, maks]);
// Berjalan ke arah musuh terdekat dengan kekunci sebenar.
async function dekati(p, maks = 60) {
  let kunci = [];
  const tukar = async baru => { for (const k of kunci) if (!baru.includes(k)) await p.keyboard.up(k); for (const k of baru) if (!kunci.includes(k)) await p.keyboard.down(k); kunci = baru; };
  let g;
  for (let i = 0; i < maks; i++) {
    g = await baca(p);
    if (g.sedia || g.mod !== 'main' || g.tamat) break;
    const m = g.musuh.map(e => [e.x - g.pos[0], e.z - g.pos[2]]).sort((a, b) => Math.hypot(...a) - Math.hypot(...b))[0];
    if (m) {
      const a = Math.atan2(m[0], m[1]) - g.kyaw, y = Math.cos(a), x = -Math.sin(a);
      await tukar([y > 0.38 ? 'w' : y < -0.38 ? 's' : '', x > 0.38 ? 'd' : x < -0.38 ? 'a' : ''].filter(Boolean));
    } else await tukar([]);
    await jalan(p, 6);
  }
  await tukar([]);
  return baca(p);
}
const jawab = async (p, betul) => { const g = await baca(p); await tekan(p, `.jw >> nth=${betul ? g.soalan.betul : (g.soalan.betul + 1) % 3}`); return g; };
// Menangi arena semasa dengan sentiasa menjawab betul.
async function menangi(p, nama) {
  let g = await baca(p), n = 0, hpMin = g.hp, titan = false, detik = 0;
  for (; detik < 400 && g.mod === 'main'; detik++) {
    if (g.sedia && !g.tamat) { await jawab(p, true); n++; await jalan(p, 24); }
    else if (g.musuh.length && !g.tamat) await dekati(p, 8);
    await tungguSoalan(p, 40);
    g = await baca(p); hpMin = Math.min(hpMin, g.hp); titan ||= g.musuh.some(m => m.jenis === 'titan');
    if (GAMBAR && titan && !p.gt) { p.gt = true; await jalan(p, 40); await gambar(p, 'titan'); }
  }
  semak(`${nama} boleh dimenangi`, g.mod === 'menang', `${n} jawapan, HP terendah ${Math.round(hpMin)}, keadaan ${g.mod}, gelombang ${g.gel + 1}`);
  return { g, titan };
}

try {
  const p = await halaman({ viewport: { width: 1280, height: 720 } });
  await bahagian('Muat dan menu', async () => {
    semak('halaman dimuat tanpa ralat', !p.ralat.length, p.ralat[0] || '');
    semak('menu dipaparkan', await nampak(p, '.s-menu'));
    for (const t of ['PLAY', 'ROBOT UPGRADE', 'ARENA SELECT', 'HOW TO PLAY']) semak(`butang ${t}`, await p.locator('.s-menu').getByRole('button', { name: t, exact: true }).isVisible());
    await jalan(p, 5); await gambar(p, 'menu');
    await klikMenu(p, '.s-menu button:has-text("HOW TO PLAY")'); semak('HOW TO PLAY dibuka', await nampak(p, '.s-cara'));
    await klikMenu(p, '.s-cara .atas button');
    await klikMenu(p, '.s-menu button:has-text("ARENA SELECT")');
    semak('arena 2 hingga 5 berkunci pada mulanya', await p.locator('.s-arena .kad[aria-disabled=true]').count() === 4);
    await klikMenu(p, '.s-arena .atas button');
    await klikMenu(p, '.s-menu button:has-text("PLAY") >> nth=0');
    const g = await baca(p);
    semak('PLAY memulakan arena 1 dengan 100 HP, 100 Energy, 0 Score, 0 Coins', g.mod === 'main' && g.idx === 0 && g.hp === 100 && g.energy === 100 && g.score === 0 && g.data.coins === 0 && await nampak(p, '.hud'));
  });

  await bahagian('Pergerakan komputer', async () => {
    const a = await baca(p);
    await p.keyboard.down('w'); await jalan(p, 30); await p.keyboard.up('w');
    const b = await baca(p), maju = (b.pos[0] - a.pos[0]) * Math.sin(a.kyaw) + (b.pos[2] - a.pos[2]) * Math.cos(a.kyaw);
    semak('W menggerakkan robot ke hadapan', maju > 2, `${maju.toFixed(1)} m`);
    semak('kamera mengikuti robot', jarak(a.kam, b.kam) > 1.5 && jarak(b.kam, b.pos) < 12, `kamera beralih ${jarak(a.kam, b.kam).toFixed(1)} m`);
    await jalan(p, 15);
    await p.keyboard.press('Space'); await jalan(p, 6);
    const c = await baca(p); semak('Space melompat', c.pos[1] > b.pos[1] + 0.8 && !c.diTanah, `tinggi ${c.pos[1].toFixed(2)} m`);
    await jalan(p, 40); semak('robot mendarat semula', (await baca(p)).diTanah);
    const d = await baca(p); await p.keyboard.press('q'); await jalan(p, 6);
    const e = await baca(p); semak('dash memecut robot', jarak(d.pos, e.pos) > 2.5, `${jarak(d.pos, e.pos).toFixed(1)} m`);
  });

  await bahagian('Soalan dan pertempuran', async () => {
    let g = await dekati(p, 80);
    semak('mendekati musuh memaparkan soalan', !!g.soalan && await nampak(p, '.panel'), g.soalan?.teks);
    semak('teks soalan dan tiga pilihan pada skrin', await p.locator('.soal-t').textContent() === g.soalan.teks
      && (await p.locator('.jw b').allTextContents()).join() === g.soalan.pilihan.join());
    await gambar(p, 'soalan');
    const a = await jawab(p, true); await jalan(p, 10); g = await baca(p);
    const m = g.musuh[0]?.hp ?? 0;
    semak('jawapan betul mengurangkan HP musuh', m === a.m.hp - 26, `${a.m.hp} -> ${m}`);
    semak('jawapan betul menambah Score dan combo', g.score >= a.score + 50 && g.combo === 1, `score ${g.score}`);
    await gambar(p, 'laser');
    await tungguSoalan(p, 120); if (!(await baca(p)).sedia) await dekati(p);
    const b = await jawab(p, false); await jalan(p, 30); g = await baca(p);
    semak('jawapan salah mengurangkan HP pemain dan combo', g.hp < b.hp && g.combo === 0 && g.salah === 1, `${b.hp} -> ${g.hp}`);
    await jalan(p, 60);
    const c = await baca(p); await p.mouse.move(640, 560); await p.mouse.down(); await jalan(p, 1); await p.mouse.up(); g = await baca(p);
    semak('klik tetikus menembak laser ringan dan guna Energy', c.energy - g.energy > 7, `${c.energy.toFixed(0)} -> ${g.energy.toFixed(0)}`);
  });

  await bahagian('Jeda', async () => {
    await p.keyboard.press('Escape'); const a = await baca(p); await jalan(p, 30); const b = await baca(p);
    semak('Escape menjeda permainan', a.mod === 'jeda' && await nampak(p, '.s-jeda') && a.pos.join() === b.pos.join() && a.energy === b.energy);
    await klikMenu(p, '.s-jeda .kuning'); await jalan(p, 5);
    semak('SAMBUNG meneruskan permainan', (await baca(p)).mod === 'main' && !await nampak(p, '.s-jeda'));
    await tekan(p, '.b-jeda'); semak('butang jeda pada HUD', (await baca(p)).mod === 'jeda');
    await klikMenu(p, '.s-jeda .kuning');
  });

  await bahagian('Menang, simpanan dan naik taraf', async () => {
    const { g } = await menangi(p, 'Training Arena');
    semak('skrin menang dipaparkan', await nampak(p, '.s-menang')); await gambar(p, 'menang');
    semak('arena 2 dibuka dan syiling diterima', g.data.buka === 2 && g.data.coins >= 30 && g.data.bintang[0] >= 1, `${g.data.coins} coins, ${g.data.bintang[0]} bintang`);
    await mula(p); const b = await baca(p);
    semak('kemajuan kekal selepas muat semula', JSON.stringify(b.data) === JSON.stringify(g.data));
    await klikMenu(p, '.s-menu button:has-text("ROBOT UPGRADE")');
    await klikMenu(p, '.s-taraf .beli >> nth=0'); const c = await baca(p);
    semak('naik taraf laser menolak 30 syiling', c.data.taraf.laser === 1 && c.data.coins === b.data.coins - 30, `${b.data.coins} -> ${c.data.coins}`);
    await gambar(p, 'taraf');
    await klikMenu(p, '.s-taraf .atas button'); await klikMenu(p, '.s-menu button:has-text("ARENA SELECT")');
    semak('empat arena menjadi tiga berkunci', await p.locator('.s-arena .kad[aria-disabled=true]').count() === 3);
    await klikMenu(p, '.s-arena .kad >> nth=0'); await jalan(p, 60);
    await dekati(p, 80); const d = await jawab(p, true); await jalan(p, 10); const e = await baca(p);
    semak('Laser Power menguatkan tembakan', d.m.hp - (e.musuh[0]?.hp ?? 0) === 31, `kerosakan ${d.m.hp - (e.musuh[0]?.hp ?? 0)}`);
  });

  await bahagian('Kalah', async () => {
    await tungguSoalan(p, 120); if (!(await baca(p)).sedia) await dekati(p);
    await p.evaluate(() => { window.__game.G.hp = 1; });
    await jawab(p, false); await jalan(p, 100); const g = await baca(p);
    semak('HP habis menunjukkan skrin kalah', g.mod === 'kalah' && await nampak(p, '.s-kalah'), g.mod); await gambar(p, 'kalah');
    await klikMenu(p, '.s-kalah .kuning'); const b = await baca(p);
    semak('CUBA LAGI memulakan semula', b.mod === 'main' && b.hp === 100 && b.score === 0);
  });

  await bahagian('Arena 2 hingga 5', async () => {
    // Taraf sederhana, seperti pemain yang sampai ke arena ini. Tiada nyawa tambahan.
    for (let i = 1; i < 5; i++) {
      await p.evaluate(([i, t]) => { const { data } = window.__game; data.buka = Math.max(data.buka, i + 1); Object.assign(data.taraf, { laser: t, armor: t, tenaga: t, laju: t }); }, [i, Math.min(3, i)]);
      await p.evaluate(i => window.__game.mulaArena(i), i);
      await jalan(p, 20); await gambar(p, `arena-${i + 1}`);
      const nama = ['', 'Neon City', 'Robot Factory', 'Cyber Fortress', 'Mega Titan Arena'][i];
      semak(`${nama} dimuat`, (await baca(p)).idx === i && await p.evaluate(() => window.__game.arena.titikMusuh.length >= 6 && window.__game.arena.titikKristal.length >= 8));
      const { titan } = await menangi(p, nama);
      if (i === 4) { semak('MEGA TITAN muncul dan tumbang', titan && (await baca(p)).mod === 'menang'); semak('skrin menang akhir menawarkan ARENA SELECT', await nampak(p, '.s-menang button:has-text("ARENA SELECT")')); await gambar(p, 'tamat'); }
    }
  });
  semak('tiada ralat konsol sepanjang ujian komputer', !p.ralat.length, p.ralat.slice(0, 3).join(' || ').slice(0, 900));
  await p.context().close();

  await bahagian('Regresi: tab tersembunyi, senyap, simpan kemenangan', async () => {
    const r = await halaman({ viewport: { width: 1280, height: 720 } });
    const sorok = on => r.evaluate(on => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => on }); document.dispatchEvent(new Event('visibilitychange')); }, on);
    await r.evaluate(() => window.__game.mulaArena(0)); await jalan(r, 5); await r.keyboard.press('Escape');
    await sorok(true); await sorok(false); semak('jeda kekal selepas tab disembunyikan', (await baca(r)).mod === 'jeda');
    await r.evaluate(() => { const g = window.__game; g.mulaArena(0); g.G.gel = 2; g.G.menunggu = 0; g.data.bunyi = false; g.langkah(0.033, 45); });
    const t = await baca(r); await mula(r); const u = await baca(r);
    semak('muat semula ketika animasi menang tidak menghilangkan hadiah', t.tamat && t.mod === 'main' && u.data.buka === 2 && u.data.coins >= 40, `${u.data.buka} ${u.data.coins}`);
    await klikMenu(r, '.s-menu button:has-text("HOW TO PLAY")');
    semak('tetapan senyap dipatuhi selepas muat semula', await r.evaluate(() => window.__game.bunyi.bisu === true && window.__game.bunyi.induk?.gain.value < 0.01));
    const g3 = await r.evaluate(async () => { const g = window.__game, a = g.paparan.tahap; g.mulaArena(0); g.langkah(0.033, 30); g.lukis();
      g.renderer.getContext().getExtension('WEBGL_lose_context').loseContext(); await new Promise(r => setTimeout(r, 300)); for (let i = 0; i < 3; i++) g.lukis(); return [a, g.paparan.tahap, g.paparan.semuaHitam()]; });
    semak('GPU berhenti: dunia 3D dibina semula dalam mod lebih ringan', g3[1] === g3[0] + 1 && !g3[2], g3.join());
    await r.evaluate(() => { const P = WebGL2RenderingContext.prototype, x = P.readPixels, g = window.__game; P.readPixels = function (...a) { x.apply(this, a); if (g.paparan.tahap < 2) a[6].fill(0); }; for (let i = 0; i < 30; i++) g.lukis(); });
    semak('skrin hitam dikesan dan dipulihkan', await r.evaluate(() => { window.__game.lukis(); return window.__game.paparan.tahap === 2 && !window.__game.paparan.semuaHitam(); }));
    semak('tiada ralat regresi', !r.ralat.length, r.ralat.join('|').slice(0, 400));
    await r.context().close();
  });

  await bahagian('Telefon 844x390', async () => {
    const t = await halaman({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }); t.sentuh = true;
    await jalan(t, 3); await gambar(t, 'telefon-menu');
    await klikMenu(t, '.s-menu button:has-text("PLAY") >> nth=0');
    semak('PLAY dengan sentuhan', (await baca(t)).mod === 'main');
    for (const k of ['serang', 'lompat', 'dash']) semak(`butang ${k} kelihatan`, await nampak(t, `.kw-${k}`));
    const cdp = await t.context().newCDPSession(t), j = await t.locator('.kw-joy').boundingBox();
    const jari = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
    const x = j.x + j.width / 2, y = j.y + j.height / 2, a = await baca(t);
    await jari('touchStart', x, y); await jari('touchMove', x, y - 30); await jari('touchMove', x, y - 60); await jalan(t, 20);
    const b = await baca(t); semak('joystick menggerakkan robot ke hadapan', jarak(a.pos, b.pos) > 2, `${jarak(a.pos, b.pos).toFixed(1)} m`);
    await gambar(t, 'telefon-main');
    await jari('touchEnd'); await jalan(t, 30); const c = await baca(t); await jalan(t, 10);
    semak('robot berhenti bila jari dilepaskan', jarak(c.pos, (await baca(t)).pos) < 0.3);
    await tekan(t, '.kw-lompat'); await jalan(t, 6); semak('butang lompat', (await baca(t)).pos[1] > c.pos[1] + 0.8); await jalan(t, 40);
    const d = await baca(t); await tekan(t, '.kw-dash'); await jalan(t, 6); semak('butang dash', jarak(d.pos, (await baca(t)).pos) > 2.5);
    const e = await baca(t); await tekan(t, '.kw-serang'); await jalan(t, 1); semak('butang serang guna Energy', e.energy - (await baca(t)).energy > 7);
    const g = await dekati(t, 80); await gambar(t, 'telefon-soalan');
    const luar = await t.evaluate(() => [...document.querySelectorAll('.jw, .kw-btn, .kw-joy')].filter(n => { const r = n.getBoundingClientRect(); return r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight; }).length);
    semak('semua butang berada dalam skrin', luar === 0, luar);
    const q = await jawab(t, true); await jalan(t, 10); const h = await baca(t);
    semak('jawapan boleh disentuh', !!g.soalan && h.score >= q.score + 50);
    semak('tiada ralat konsol pada telefon', !t.ralat.length, t.ralat.slice(0, 3).join(' || ').slice(0, 900));
    await t.context().close();
  });
} finally { await pelayar.close(); s.tutup(); }
console.log(`\n${lulus} lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
