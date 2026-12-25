import { pelayan } from '../alat/pelayan.mjs'; import { buka } from '../alat/pelayar.mjs';
export const s = await pelayan(), b = await buka();
export const url = s.url + 'index.html?ujian=1';
export const R = [];
export const ok = (n, c, i = '') => { R.push([!!c, n]); console.log((c ? 'PASS ' : 'FAIL ') + n + (i !== '' ? '  [' + i + ']' : '')); };
export async function hal(o = {}, init, u = url) {
  const { data, ...rest } = o;
  const ctx = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 720 }, ...rest });
  // rakam semua AudioContext yang dibuat
  await ctx.addInitScript(() => { const A = window.AudioContext; window.__ac = []; window.__osc = 0; window.AudioContext = class extends A { constructor(o) { super(o); window.__ac.push(this); } createOscillator() { window.__osc++; return super.createOscillator(); } }; });
  if (data) await ctx.addInitScript(d => { if (!sessionStorage.t2) { sessionStorage.t2 = 1; localStorage.setItem('mathrobot-v1', typeof d === 'string' ? d : JSON.stringify(d)); } }, data);
  if (init) await ctx.addInitScript(init);
  const p = await ctx.newPage(); p.setDefaultTimeout(20000); p.ralat = [];
  p.on('console', m => { if (m.type() === 'error') p.ralat.push(m.text()); }); p.on('pageerror', e => p.ralat.push(String(e.stack || e)));
  await p.goto(u); await sedia(p); return p;
}
export const sedia = p => p.waitForFunction(() => window.sedia === true, null, { timeout: 90000 });
export const st = p => p.evaluate(() => { const { G, data } = window.__game; return { skrin: document.body.dataset.skrin, mod: G.mod, idx: G.idx, hp: G.hp, energy: G.energy, score: G.score, combo: G.combo, syiling: G.syiling, gel: G.gel, tamat: G.tamat, tut: G.tut, soalan: G.soalan && { ...G.soalan }, y: G.badan.pos.y, data: JSON.parse(JSON.stringify(data)), ls: (() => { try { return JSON.parse(localStorage.getItem('mathrobot-v1')); } catch { return 'X'; } })(), fokus: document.activeElement?.innerText?.trim() || document.activeElement?.tagName }; });
export const tunggu = (p, ms = 320) => p.evaluate(ms => new Promise(r => setTimeout(r, ms)), ms);
export const klik = async (p, sel) => { await tunggu(p); await p.locator(sel).first().click(); };
export const jalan = (p, n = 1, dt = .033) => p.evaluate(([n, dt]) => window.__game.langkah(dt, n), [n, dt]);
// letak musuh dekat pemain sehingga soalan keluar
export const soal = p => p.evaluate(() => { const g = window.__game, G = g.G; for (let i = 0; i < 400 && G.mod === 'main' && !(G.soalan && G.kunci <= 0 && !G.jawabSudah); i++) { const m = G.musuhan.senarai[0]; if (m && Math.hypot(m.pos.x - G.badan.pos.x, m.pos.z - G.badan.pos.z) > 9) { m.pos.x = G.badan.pos.x + 5; m.pos.z = G.badan.pos.z; } g.langkah(.033, 1); } return !!G.soalan; });
export const tamat = async () => { console.log(`\n${R.filter(r => r[0]).length} pass, ${R.filter(r => !r[0]).length} fail`); await b.close(); s.tutup(); process.exit(0); };
export const D = (o = {}) => ({ v: 1, coins: 0, taraf: { laser: 0, armor: 0, tenaga: 0, laju: 0 }, buka: 1, bintang: [0, 0, 0, 0, 0], rekod: 0, bunyi: true, kualiti: 'auto', sudahTutorial: true, ...o });
