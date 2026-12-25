// Main semua misi pada fail HTML sebenar, saiz iPhone, dengan sentuhan pada skrin sahaja.
// Jawapan dikira di sini secara berasingan daripada kod permainan.
import assert from 'node:assert/strict';
import { bukaPelayar, bukaApp } from './alat.mjs';
import { MISI } from '../src/misi.js';
import { laluan } from '../src/logik.js';

// Zon boleh dipilih supaya ujian dapat berjalan serentak: node tests/e2e.mjs jarak portal
// Saiz dan kelajuan: SAIZ=375x667 NYATA=1 node tests/e2e.mjs graf
const zon = process.argv.slice(2);
const [lebar, tinggi] = (process.env.SAIZ ?? '390x844').split('x').map(Number);
const senarai = MISI.filter((m) => !zon.length || zon.includes(m.zon));
const b = await bukaPelayar();
const a = await bukaApp(b, { lebar, tinggi, nyata: Boolean(process.env.NYATA), simpanan: { versi: 1, xp: 0, misi: {}, bunyi: true, tutorial: true } });
const { p, k, maju, tenang, titikSkrin, jari } = a;
// Tunggu animasi masuk selesai supaya sentuhan mengenai kedudukan akhir butang.
const klik = (s) => p.evaluate(async (s) => { const g = document.querySelector('[data-panel]:not([hidden])'); if (g) await Promise.all(g.getAnimations({ subtree: true }).filter((n) => n.effect.getTiming().iterations !== Infinity).map((n) => n.finished.catch(() => {}))); const e = [...document.querySelectorAll(s)].find((e) => e.offsetParent && !e.disabled); if (!e) throw new Error('butang tiada: ' + s); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, s).then(([x, y]) => p.touchscreen.tap(x, y));
const sentuh = async (x, y) => {
  const t = await titikSkrin(x, y);
  // Titik mesti sampai ke kanvas, bukan ditutup HUD
  const atas = await p.evaluate(([x, y]) => document.elementFromPoint(x, y)?.id, t);
  assert.equal(atas, 'dunia', `HUD menutup (${x}, ${y})`);
  await p.touchscreen.tap(...t);
};
const pergi = async (x, y) => { await sentuh(x, y); await klik('[data-klik="pergi"]'); await tenang(); };

const main = {
  async cari(m) {
    // Susunan terbaik daripada semua pilih atur
    const susun = (baki) => baki.length < 2 ? [baki] : baki.flatMap((s) => susun(baki.filter((t) => t !== s)).map((r) => [s, ...r]));
    const panjang = (r) => r.reduce((j, s, i) => { const d = i ? r[i - 1] : m.mula; return j + Math.abs(s.x - d.x) + Math.abs(s.y - d.y); }, 0);
    for (const s of susun(m.sasaran).sort((x, y) => panjang(x) - panjang(y))[0]) { await pergi(s.x, s.y); await klik('[data-klik="imbas"]'); await tenang(); }
  },
  async letak() {
    for (const s of (await k()).suar) {
      const r = await p.locator(`[data-suar="${s.id}"]`).boundingBox();
      const [x0, y0] = [r.x + r.width / 2, r.y + r.height / 2], [x1, y1] = await titikSkrin(s.x, s.y);
      await jari('touchStart', [x0, y0]); await jari('touchMove', [x0, y0 - 20]); await jari('touchMove', [x1, y1 + 56]); await p.waitForTimeout(40);
      assert.deepEqual((await k()).posisiPapar, { x: s.x, y: s.y }); await jari('touchEnd'); await maju(2);
    }
  },
  async navigasi(m) {
    let susunan = [[]];
    for (const _ of m.sasaran) susunan = susunan.flatMap((r) => m.sasaran.filter((s) => !r.includes(s)).map((s) => [...r, s]));
    const rute = (r) => { let d = m.mula, j = []; for (const s of [...r, m.destinasi]) { j.push(...laluan(d, s, m.halangan)); d = s; } return j; };
    let d = m.mula;
    for (const t of susunan.map(rute).sort((x, y) => x.length - y.length)[0]) { await klik(`[data-arah="${t.x - d.x},${t.y - d.y}"]`); await tenang((s) => !s.sibuk || s.skrin === 'tamat'); d = t; }
  },
  async graf(m) {
    const { titik, tutup, persamaan: f } = m.graf;
    for (const t of titik) {
      if (f) assert.equal(t.y, f.a * t.x ** 2 + f.b * t.x + f.c);
      await sentuh(t.x, t.y); await maju(1); await klik('[data-klik="pergi"]'); await tenang();
    }
    assert.equal((await k()).graf.fasa, 'sambung'); await maju(4);
    const jalan = tutup ? [...titik, titik[0]] : titik;
    const s = []; for (const t of jalan) s.push(await titikSkrin(t.x, t.y));
    await jari('touchStart', s[0]);
    for (let i = 1; i < s.length; i++) for (let j = 1; j <= 6; j++) await jari('touchMove', [0, 1].map((n) => s[i - 1][n] + (s[i][n] - s[i - 1][n]) * j / 6));
    await jari('touchEnd');
  },
  async jarak(m) {
    for (const [i, { a: u, b: v }] of m.soalan.entries()) {
      await tenang((s) => s.jarak.nombor === i + 1 && !s.sibuk);
      const n2 = (u.x - v.x) ** 2 + (u.y - v.y) ** 2, n = Math.sqrt(n2), akar = !Number.isInteger(n);
      for (const t of [...(akar ? ['akar'] : []), ...String(akar ? n2 : n)]) await klik(`[data-taip="${t}"]`);
      await klik('[data-klik="hantar"]'); await maju(1);
    }
  },
  async portal(m) {
    for (const [i, r] of m.pusingan.entries()) { await tenang((s) => s.portal.nombor === i + 1 && !s.sibuk); await pergi(r.jawapan.x, r.jawapan.y).catch((e) => { if (i < 2) throw e; }); }
  },
};
let lulus = 0;
for (const m of senarai) {
  await p.evaluate((z) => __cw.permainan.aksi.pilihZon(z), m.zon); await maju(1);
  await p.locator(`[data-misi="${m.id}"]`).scrollIntoViewIfNeeded(); await klik(`[data-misi="${m.id}"]`); await maju(6);
  assert.equal((await k()).misi?.id, m.id);
  await main[m.jenis](m);
  await tenang((s) => s.skrin === 'tamat');
  const { keputusan } = await k();
  assert.equal(keputusan.bintang, 3, `${m.id}: ${JSON.stringify(keputusan)}`);
  console.log('lulus', m.id, m.tajuk); lulus++;
  await klik('[data-panel="tamat"] [data-klik="keMenu"]'); await tenang((s) => s.skrin === 'menu');
}
await p.reload(); await p.waitForFunction('window.__cw');
assert.equal((await k()).profil.bintangJumlah, senarai.length * 3, 'kemajuan kekal selepas muat semula');
assert.deepEqual(a.ralat, []);
console.log(`${lulus} misi lulus, kemajuan kekal, tiada ralat`);
await b.close();
