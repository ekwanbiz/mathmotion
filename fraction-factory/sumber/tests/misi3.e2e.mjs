import { buka, seret, limpah, mulaMisi, PENUH, TELEFON, KECIL, KOMPUTER } from './bantu.mjs'; import assert from 'node:assert/strict'; import { pathToFileURL } from 'node:url';
const fpb = (a, b) => b ? fpb(b, a % b) : a, kpk = (a, b) => a * b / fpb(a, b);
const baca = page => page.$$eval('.m3-bekas', bs => bs.map(b => b.dataset.baki ? null : { n: +b.dataset.n, d: +b.dataset.d }));
const kira = page => page.textContent('#m-kira');
async function talaDanPotong(page, n) {
  const kini = () => page.$eval('.m3-dail', e => +e.getAttribute('aria-valuenow'));
  for (let k = await kini(); k !== n; k = await kini()) await page.click(`.m3-pm[data-d="${k < n ? 1 : -1}"]`);
  await page.click('.m3-potong'); await page.waitForFunction(() => { const b = document.querySelector('.m3-potong'); return b.textContent === 'Cantum semula' && !b.disabled; });
}
/** isi semua bekas; dua keping pertama diseret, selebihnya ditekan */
async function isi(page, label, n, sentuh) {
  let seretan = 0;
  for (let k = 0; k < label.length; k++) {
    let perlu = label[k] ? label[k].n * n / label[k].d : await page.locator('.m3-bahan .m3-keping:visible').count();
    const b = page.locator('.m3-bekas').nth(k);
    if (perlu > 2) {                                   // tanda dua keping, seret sekali gus
      const kp = page.locator('.m3-bahan .m3-keping:visible'); await kp.nth(0).click(); await kp.nth(1).click(); await seret(page, kp.nth(1), b, { sentuh }); perlu -= 2;
      assert.equal(+await b.getAttribute('data-bil'), 2, 'seret berbilang keping');
    }
    for (; perlu; perlu--) {
      const dulu = +await b.getAttribute('data-bil');
      if (seretan++ < 2) await seret(page, page.locator('.m3-bahan .m3-keping:visible').first(), b, { sentuh }); else await b.locator('.m3-label').click();
      assert.equal(+await b.getAttribute('data-bil'), dulu + 1, 'keping masuk bekas');
    }
  }
}
export async function main(page, { sentuh = true } = {}) {
  await page.waitForSelector('.m3-bekas');
  for (;;) {
    const dulu = await kira(page), label = await baca(page), n = label.filter(Boolean).reduce((m, p) => kpk(m, p.d), 1);
    await talaDanPotong(page, n); await isi(page, label, n, sentuh); await page.click('.m3-hantar');
    await page.waitForFunction(d => document.querySelector('.dlg') || (document.querySelector('#m-kira').textContent !== d && document.querySelector('.m3-potong')?.textContent === 'Potong'), dulu, { timeout: 8000 });
    assert.equal(await page.locator('.dlg-salah').count(), 0, 'tiada kesilapan');
    if (await page.locator('.dlg-tamat').count()) return;
  }
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const uji = async (saiz, t, benih, fn) => { const { b, page, ralat } = await buka({ nama: 'm3', saiz, simpanan: PENUH, benih }); try { if (t) await mulaMisi(page, 3, t); await fn(page); assert.deepEqual(ralat, []); } catch (e) { await page.screenshot({ path: '/tmp/m3-gagal.png' }); throw e; } finally { await b.close(); } };
  await uji(TELEFON, 0, 1, async page => {
    const r = await page.evaluate(() => {
      const { F, Misi, buatRng } = KILANG, m = Misi.semua[3], silap = [];
      for (let t = 1; t <= 3; t++) for (let s = 0; s < 500; s++) {
        const ps = m.janaPesanan(t, buatRng(s * 77 + t)), kunci = new Set(ps.map(p => p.set + ':' + p.label.map(F.teks).sort()));
        if (ps.length !== (t === 1 ? 3 : 4) || kunci.size !== ps.length) silap.push([t, s, 'bilangan']);
        for (const p of ps) {
          const L = p.label.reduce((a, q) => F.gstk(a, q.d), 1), j = F.banding(F.jumlah(p.label), F.f(1));
          if (L < 2 || L > 12 || (p.baki ? j >= 0 : j !== 0) || p.label.some(q => q.n < 1 || !Number.isInteger(q.n * L / q.d)) || (p.set && p.set % L)) silap.push([t, s, JSON.stringify(p)]);
        }
      } return silap;
    }); assert.deepEqual(r, []);
  }); console.log('OK jana 1500 syif');
  for (const [saiz, t] of [[TELEFON, 1], [TELEFON, 2], [KECIL, 3], [KOMPUTER, 3]]) {
    await uji(saiz, t, 7 + t, async page => { await main(page, { tahap: t, sentuh: saiz.width < 800 }); assert.match(await page.textContent('.dlg-tamat'), /0 kesilapan/); }); console.log('OK main tahap', t, saiz.width);
  }
  await uji(KECIL, 2, 5, async page => {          // kesilapan sengaja + buat asal + dail diputar
    await page.locator('.m3-dail').click({ position: { x: 43, y: 6 } }); assert.equal(await page.getAttribute('.m3-dail', 'aria-valuenow'), '7');
    await page.click('.m3-potong'); await page.waitForSelector('.m3-slot'); await page.waitForSelector('.m3-potong:not(:disabled)');
    await page.locator('.m3-bekas .m3-label').first().click(); await page.click('.m3-hantar'); await page.waitForSelector('.dlg-salah'); await page.screenshot({ path: '/tmp/m3-salah.png' });
    await page.click('.dlg-salah .btn'); assert.equal(await page.getAttribute('.m3-bekas >> nth=0', 'data-bil'), '1');
    await seret(page, page.locator('.m3-timbun').first(), page.locator('.m3-bahan')); assert.equal(await page.getAttribute('.m3-bekas >> nth=0', 'data-bil'), '0');
    await page.locator('.m3-bekas .m3-label').first().click(); await page.locator('.m3-keluar').first().click(); assert.equal(await page.getAttribute('.m3-bekas >> nth=0', 'data-bil'), '0');
    await page.click('.m3-potong'); await main(page, {}); assert.match(await page.textContent('.dlg-tamat'), /1 kesilapan/);
  }); console.log('OK kesilapan & pembetulan');
  await uji(KOMPUTER, 1, 5, async page => {       // papan kekunci sahaja
    const label = await baca(page), n = label[0].d; await page.focus('.m3-dail'); for (let i = 2; i < n; i++) await page.keyboard.press('ArrowRight');
    await page.focus('.m3-potong'); await page.keyboard.press('Enter'); await page.waitForSelector('.m3-slot'); await page.waitForSelector('.m3-potong:not(:disabled)');
    for (let k = 0; k < 2; k++) { await page.locator('.m3-bekas').nth(k).focus(); for (let j = 0; j < label[k].n; j++) await page.keyboard.press('Enter'); }
    await page.focus('.m3-hantar'); await page.keyboard.press('Enter'); await page.waitForFunction(() => document.querySelector('#m-kira').textContent[0] === '1');
  }); console.log('OK papan kekunci');
  for (const [saiz, nm] of [[KECIL, '360'], [{ width: 390, height: 844 }, '390'], [KOMPUTER, '1280']]) for (const t of [1, 2, 3]) await uji(saiz, t, 21, async page => {
    for (let i = 0; i < (t === 3 ? 3 : 1); i++) {
      await page.waitForTimeout(350); assert.deepEqual(await limpah(page), []); await page.screenshot({ path: `/tmp/m3-${nm}-t${t}-${i}a.png` });
      const label = await baca(page), n = label.filter(Boolean).reduce((m, p) => kpk(m, p.d), 1); await talaDanPotong(page, n);
      for (let k = 0; k < label.length - 1; k++) for (let j = 0; j < label[k].n * n / label[k].d; j++) await page.locator('.m3-label').nth(k).click();
      await page.locator('.m3-bahan .m3-keping:visible').first().click(); await page.waitForTimeout(250);
      assert.deepEqual(await limpah(page), []); await page.screenshot({ path: `/tmp/m3-${nm}-t${t}-${i}b.png` });
      if (t < 3 || i === 2) break;
      await page.locator('.m3-bahan .m3-keping:visible').first().click(); while (await page.locator('.m3-bahan .m3-keping:visible').count()) await page.locator('.m3-label').last().click();
      await page.click('.m3-hantar'); await page.waitForFunction(k => document.querySelector('#m-kira').textContent[0] === String(k) && document.querySelector('.m3-potong').textContent === 'Potong', i + 1);
    }
  }); console.log('OK susun atur');
}
