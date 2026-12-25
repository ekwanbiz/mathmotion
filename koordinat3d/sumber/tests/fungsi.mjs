// Ujian fungsi di luar laluan menang: tutorial, butang, kesilapan, had langkah, kamera, tetapan, Misi Rawak, bingkai terbenam.
// node tests/fungsi.mjs [bahagian...]   SAIZ=375x667 untuk saiz lain. Berjalan pada kelajuan sebenar.
import assert from 'node:assert/strict';
import { bukaPelayar, bukaApp } from './alat.mjs';
import { MISI } from '../src/misi.js';
import { laluan } from '../src/logik.js';

const [lebar, tinggi] = (process.env.SAIZ ?? '390x664').split('x').map(Number);
const penuh = { versi: 1, xp: 0, misi: Object.fromEntries(MISI.map((m) => [m.id, { bintang: 1 }])), bunyi: true, tutorial: true };
const misi = (id) => MISI.find((m) => m.id === id);
const pelayar = await bukaPelayar();

async function buka(simpanan = penuh) {
  const a = await bukaApp(pelayar, { lebar, tinggi, nyata: true, simpanan });
  a.klik = async (s) => { await a.p.waitForTimeout(80); await a.p.locator(s).filter({ visible: true }).first().tap({ timeout: 4000 }); };
  a.mesej = () => a.p.locator('[data-el="mesej"]').innerText();
  a.mula = async (id) => { await a.klik(`[data-zon="${misi(id).zon}"]`); await a.klik(`[data-misi="${id}"]`); await a.maju(7); assert.equal((await a.k()).misi?.id, id); };
  a.pergi = async (t) => { await a.sentuh(t.x, t.y); await a.klik('[data-klik="pergi"]'); await a.tenang(); };
  a.tamat = async () => { assert.deepEqual(a.ralat, []); await a.tutup(); };
  return a;
}
const bezaPx = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

const bahagian = {
  async tutorial() {
    const a = await buka(null);
    await a.klik('[data-klik="sambung"]'); await a.maju(6);
    for (let i = 0; i < 3; i++) await a.klik('[data-klik="tutorialSeterusnya"]');
    assert.equal(await a.p.locator('[data-panel="tutorial"]').isVisible(), false);
    // Butang D-pad: ketik sekali = satu langkah; tahan = berulang dan berhenti bila dilepas
    await a.klik('[data-arah="1,0"]'); await a.tenang(); assert.deepEqual((await a.k()).posisi, { x: 1, y: 0 });
    const r = await a.p.locator('[data-arah="0,1"]').boundingBox(), t = [r.x + r.width / 2, r.y + r.height / 2];
    await a.jari('touchStart', t); await a.p.waitForTimeout(800); await a.jari('touchEnd'); await a.tenang();
    const y = (await a.k()).posisi.y; assert.ok(y >= 2 && y <= 6, `tahan memberi y=${y}`);
    await a.p.waitForTimeout(500); assert.equal((await a.k()).posisi.y, y, 'D-pad terus berjalan selepas dilepas');
    await a.klik('[data-klik="imbas"]'); await a.p.waitForTimeout(150); assert.match(await a.mesej(), /Titik ini ialah/); assert.equal((await a.k()).silap, 1);
    await a.tenang(); await a.klik('[data-klik="bukaJeda"]'); await a.klik('[data-klik="keMenu"]'); await a.maju(3);
    assert.equal(await a.p.locator('[data-misi="g2"]').isDisabled(), true, 'misi 2 patut berkunci');
    await a.tamat();
  },
  async kamera() {
    const a = await buka(); await a.mula('g3');
    const asal = await a.titikSkrin(3, 3);
    await a.klik('[data-klik="zumMasuk"]'); await a.maju(4); assert.ok(bezaPx(asal, await a.titikSkrin(3, 3)) > 5, 'zum masuk');
    await a.klik('[data-klik="pusatkan"]'); await a.maju(6); assert.ok(bezaPx(asal, await a.titikSkrin(3, 3)) < 1, 'pusatkan');
    const [x, y] = await a.titikSkrin(0, 0);
    await a.klik('[data-klik="zumMasuk"]'); await a.klik('[data-klik="zumMasuk"]'); await a.maju(3);
    const s0 = await a.titikSkrin(0, 0); await a.jari('touchStart', s0); await a.jari('touchMove', [s0[0] + 20, s0[1] + 10]); await a.jari('touchMove', [s0[0] + 60, s0[1] + 40]); await a.jari('touchEnd'); await a.maju(2);
    assert.ok(bezaPx(await a.titikSkrin(0, 0), [s0[0] + 60, s0[1] + 40]) < 3, 'geser ikut jari');
    await a.klik('[data-klik="pusatkan"]'); await a.maju(6);
    const jarakUnit = async () => bezaPx(await a.titikSkrin(0, 0), await a.titikSkrin(1, 0)), u = await jarakUnit();
    await a.jari('touchStart', [x - 30, y, 1], [x + 30, y, 2]); for (const d of [40, 55, 70]) await a.jari('touchMove', [x - d, y, 1], [x + d, y, 2]); await a.jari('touchEnd'); await a.maju(2);
    assert.ok(await jarakUnit() > u * 1.5, 'cubit untuk zum');
    await a.klik('[data-klik="pusatkan"]'); await a.maju(6);
    for (const pandangan of ['atas', '3d']) {
      await a.klik('[data-klik="togolPandangan"]'); await a.maju(7); assert.equal((await a.k()).pandangan, pandangan);
      // Setiap penjuru, paksi dan titik dalam boleh disentuh tepat pada kedua-dua pandangan
      for (const [px, py] of [[-6, 6], [6, 6], [-6, -6], [6, -6], [0, 6], [0, -6], [-6, 0], [6, 0], [2, -3], [-4, 5]]) {
        await a.sentuh(px, py); const { pilihan } = await a.k(); assert.deepEqual([pilihan?.x, pilihan?.y], [px, py], `${pandangan} (${px}, ${py})`);
      }
    }
    await a.klik('[data-klik="batal"]'); assert.equal((await a.k()).pilihan, null);
    await a.tamat();
  },
  async tetapan() {
    const a = await buka(); await a.mula('g4');
    await a.klik('[data-arah="1,0"]'); await a.tenang(); await a.klik('[data-klik="bukaJeda"]'); await a.klik('[data-klik="togolBunyi"]'); assert.equal((await a.k()).bunyi, false);
    await a.klik('[data-klik="bukaTutorial"]'); await a.klik('[data-klik="tamatTutorial"]'); await a.klik('[data-klik="tutupPanel"]');
    await a.klik('[data-klik="bukaJeda"]'); await a.klik('[data-klik="ulang"]'); await a.maju(4); assert.equal((await a.k()).langkah, 0); assert.deepEqual((await a.k()).posisi, misi('g4').mula);
    await a.klik('[data-klik="bukaJeda"]'); await a.klik('[data-klik="keMenu"]'); await a.maju(3);
    await a.p.reload(); await a.p.waitForFunction('window.__cw'); assert.equal((await a.k()).bunyi, false, 'tetapan bunyi kekal');
    await a.klik('[data-klik="bukaJeda"]'); await a.klik('[data-klik="mintaPadam"]'); await a.klik('[data-klik="batalPadam"]'); assert.equal((await a.k()).profil.bintangJumlah, 36);
    await a.klik('[data-klik="mintaPadam"]'); await a.klik('[data-klik="sahPadam"]'); await a.maju(2); assert.equal((await a.k()).profil.bintangJumlah, 0);
    await a.tamat();
  },
  async silap() {
    const a = await buka();
    await a.mula('g6'); // cara tanpa seret: sentuh suar, sentuh titik, letak; satu jawapan salah dahulu
    for (const [i, s] of (await a.k()).suar.entries()) {
      if (i === 0) { await a.klik(`[data-suar="${s.id}"]`); await a.sentuh(s.y, s.x); await a.klik('[data-klik="pergi"]'); await a.p.waitForTimeout(150); assert.match(await a.mesej(), /tertukar/); await a.maju(4); }
      await a.klik(`[data-suar="${s.id}"]`); await a.sentuh(s.x, s.y); await a.klik('[data-klik="pergi"]'); await a.maju(3);
    }
    await a.tenang((s) => s.skrin === 'tamat'); assert.equal((await a.k()).keputusan.bintang, 2); await a.klik('[data-panel="tamat"] [data-klik="keMenu"]');
    await a.mula('g10'); // langkah habis, kemudian cuba lagi
    for (let i = 0; i < 26; i++) { await a.klik(`[data-arah="${i % 2 ? '-1' : '1'},0"]`); await a.tenang(); }
    await a.tenang((s) => s.skrin === 'tamat'); assert.equal((await a.k()).keputusan.berjaya, false);
    await a.klik('[data-el="hUtama"]'); await a.maju(5); assert.equal((await a.k()).langkah, 0); assert.equal((await a.k()).skrin, 'main');
    const h = misi('g10').halangan.find((q) => q.x === 0 && q.y === 3); await a.sentuh(h.x, h.y); assert.equal((await a.k()).pilihan.boleh, false, 'halangan tidak boleh dituju');
    await a.tamat();
  },
  async zonbaru() {
    const a = await buka();
    await a.mula('b1'); const t = misi('b1').graf.titik;
    await a.pergi({ x: t[0].x, y: -t[0].y }); assert.equal((await a.k()).silap, 1); assert.match(await a.mesej(), /tanda y/);
    for (const q of t) await a.pergi(q);
    await a.maju(5); for (const q of [...t, t[0]]) { await a.sentuh(q.x, q.y); await a.maju(3); } // sambung dengan ketik, bukan seret
    await a.tenang((s) => s.skrin === 'tamat'); assert.equal((await a.k()).keputusan.bintang, 2); await a.klik('[data-panel="tamat"] [data-klik="keMenu"]');
    await a.mula('d5'); await a.klik('[data-klik="togolBantuan"]'); await a.maju(2); assert.equal((await a.k()).jarak.bantuan, true);
    for (const n of ['7', '7', 'padam']) await a.klik(`[data-taip="${n}"]`); assert.equal((await a.k()).jarak.teks, '7');
    await a.klik('[data-klik="hantar"]'); await a.p.waitForTimeout(150); assert.equal((await a.k()).silap, 1); assert.ok((await a.mesej()).length > 20);
    await a.klik('[data-klik="bukaJeda"]'); await a.klik('[data-klik="keMenu"]');
    await a.mula('p1'); const { jawapan, portal } = misi('p1').pusingan[0], salah = portal.find((q) => q.x !== jawapan.x);
    await a.pergi(salah); assert.equal((await a.k()).silap, 1); assert.match(await a.mesej(), /petunjuk/);
    // Berjalan dengan D-pad, kemudian Masuk portal
    let d = (await a.k()).posisi; for (const q of laluan(d, jawapan, [])) { await a.klik(`[data-arah="${q.x - d.x},${q.y - d.y}"]`); await a.tenang(); d = q; }
    assert.equal((await a.k()).portal.diPortal, true); await a.klik('[data-klik="pergi"]'); await a.tenang((s) => s.portal.nombor === 2);
    await a.tamat();
  },
  async klikditelan() {
    // Pelayar kadangkala menelan klik selepas seretan pantas. Butang mesti tetap bertindak, sekali sahaja.
    const a = await buka(); await a.mula('g3');
    await a.p.evaluate(() => { window.telan = true; window.addEventListener('click', (e) => { if (window.telan && e.isTrusted) { e.stopImmediatePropagation(); e.preventDefault(); } }, true); });
    await a.klik('[data-klik="togolPandangan"]'); await a.p.waitForTimeout(700); assert.equal((await a.k()).pandangan, 'atas', 'klik yang ditelan mesti diganti');
    await a.p.evaluate(() => { window.telan = false; });
    await a.klik('[data-klik="togolPandangan"]'); await a.p.waitForTimeout(700); assert.equal((await a.k()).pandangan, '3d', 'klik biasa bertindak sekali sahaja');
    await a.tamat();
  },
  async rawak() {
    const a = await buka();
    for (const z of ['grid', 'graf', 'jarak', 'portal']) {
      await a.klik(`[data-zon="${z}"]`); await a.klik('.menu [data-klik="misiRawak"]'); await a.maju(6);
      const s = await a.k(); assert.equal(s.misi.zon, z); assert.equal(s.misi.rawak, true);
      if (s.jarak) { const n2 = (s.jarak.a.x - s.jarak.b.x) ** 2 + (s.jarak.a.y - s.jarak.b.y) ** 2; for (const n of ['akar', ...String(n2)]) await a.klik(`[data-taip="${n}"]`); await a.klik('[data-klik="hantar"]'); await a.tenang((q) => q.jarak.nombor === 2); assert.equal((await a.k()).silap, 0); }
      if (s.graf) { for (const q of s.graf.titik) await a.pergi(q); assert.equal((await a.k()).graf.fasa, 'sambung'); }
      await a.klik('[data-klik="bukaJeda"]'); await a.klik('[data-klik="keMenu"]'); await a.maju(2);
    }
    await a.tamat();
  },
  async terbenam() {
    // Seperti dalam aplikasi Claude atau laman lain: bingkai sandbox tanpa storan
    const { readFileSync } = await import('node:fs');
    const html = readFileSync(new URL('../dist/coordinate-world.html', import.meta.url), 'utf8');
    const p = await (await pelayar.newContext({ viewport: { width: lebar, height: tinggi }, hasTouch: true, isMobile: true })).newPage(), ralat = [];
    p.on('pageerror', (e) => ralat.push(e.message));
    await p.setContent('<style>*{margin:0}iframe{width:100vw;height:100vh;border:0;display:block}</style><iframe sandbox="allow-scripts"></iframe>');
    await p.evaluate((h) => { document.querySelector('iframe').srcdoc = h; }, html);
    const f = p.frameLocator('iframe'); await f.locator('[data-klik="sambung"]').tap({ timeout: 30000 }); await p.waitForTimeout(700);
    await f.locator('[data-klik="tamatTutorial"]').tap(); await f.locator('[data-arah="1,0"]').tap(); await p.waitForTimeout(500);
    assert.equal(await f.locator('[data-el="nx"]').innerText(), '1'); assert.deepEqual(ralat, []); await p.close();
  },
};
let gagal = 0;
for (const nama of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(bahagian)) {
  try { await bahagian[nama](); console.log('lulus', nama); } catch (e) { gagal++; console.log('GAGAL', nama, e.message.slice(0, 500), e.stack.split('\n').filter((l) => l.includes('fungsi.mjs')).slice(0, 2).join(' ')); }
}
await pelayar.close();
process.exitCode = gagal ? 1 : 0;
