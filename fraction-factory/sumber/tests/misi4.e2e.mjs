import { buka, seret, limpah, mulaMisi, PENUH, TELEFON, KECIL, KOMPUTER } from './bantu.mjs'; import assert from 'node:assert/strict'; import { pathToFileURL } from 'node:url';
const kira = page => page.textContent('#m-kira');
const banding = (a, b) => Math.sign(a.n * b.d - b.n * a.d);
/** bila produk n/d berada di tempat terbuka (tidak dalam terowong), pulangkan locatornya */
async function ambil(page, p) {
  const s = `.m4-laluan .m4-produk[data-n="${p.n}"][data-d="${p.d}"]`;
  await page.waitForFunction(s => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(), l = document.querySelector('.m4-laluan').getBoundingClientRect(); return r.width && r.left > l.left + 34 && r.right < l.right - 38 && e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); }, s, { timeout: 25000 });
  return page.locator(s);
}
/** pelan betul: [{p, k}] */
const pelan = page => page.evaluate(() => {
  const F = KILANG.F, ps = [...document.querySelectorAll('.m4-laluan .m4-produk')].map(e => F.f(+e.dataset.n, +e.dataset.d)), mod = document.querySelector('.m4-bawah').dataset.mod, lab = document.querySelector('.m4-sampel .pc-t');
  if (mod.startsWith('isih')) { const [n, d] = [...lab.children].map(x => +x.textContent), c = [...document.querySelectorAll('.m4-pelongsor')].map(e => +e.dataset.c); return ps.map(p => ({ p, k: c.indexOf(F.banding(p, F.f(n, d))) })); }
  const u = [...ps].sort(F.banding); return mod === 'susun' ? ps.map(p => ({ p, k: u.indexOf(p) })) : [{ p: mod === 'banyak' ? u.at(-1) : u[0], k: 0 }];
});
async function letak(page, { p, k }, sentuh) {
  const t = page.locator('.m4-pelongsor').nth(k), dulu = await t.locator('.m4-produk').count();
  await seret(page, await ambil(page, p), t, { sentuh }); assert.equal(await t.locator('.m4-produk').count(), dulu + 1, `produk ${p.n}/${p.d} masuk pelongsor`);
}
export async function main(page, { sentuh = true } = {}) {
  await page.waitForSelector('.m4-produk');
  for (;;) {
    const dulu = await kira(page); for (const x of await pelan(page)) await letak(page, x, sentuh);
    await page.click('.m4-hantar');
    await page.waitForFunction(d => document.querySelector('.dlg') || (document.querySelector('#m-kira').textContent !== d && document.querySelector('.m4-laluan .m4-produk') && !document.querySelector('.m4-tapak.buka')), dulu, { timeout: 8000 });
    assert.equal(await page.locator('.dlg-salah').count(), 0, 'tiada kesilapan');
    if (await page.locator('.dlg-tamat').count()) return;
  }
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const uji = async (saiz, t, benih, fn) => { const { b, page, ralat } = await buka({ nama: 'm4', saiz, simpanan: PENUH, benih }); try { if (t) await mulaMisi(page, 4, t); await fn(page); assert.deepEqual(ralat, []); } catch (e) { await page.screenshot({ path: '/tmp/m4-gagal.png' }); throw e; } finally { await b.close(); } };
  await uji(TELEFON, 0, 1, async page => {
    const r = await page.evaluate(() => {
      const { F, Misi, buatRng } = KILANG, m = Misi.semua[4], silap = [];
      for (let t = 1; t <= 3; t++) for (let s = 0; s < 500; s++) {
        const ps = m.janaPesanan(t, buatRng(s * 91 + t)), S = (c, x) => c || silap.push([t, s, x]);
        S(ps.length === (t === 1 ? 3 : 4), 'bilangan'); S(new Set(ps.map(p => JSON.stringify([p.mod, p.rujukan, p.produk]))).size === ps.length, 'sama');
        for (const p of ps) {
          const v = p.produk; S(v.length >= 4 && v.length <= 5 && v.every(q => q.n > 0 && q.n < q.d), 'produk');
          S(new Set(v.map(q => q.n + '/' + q.d)).size === v.length, 'berulang');
          if (p.rujukan) { const c = v.map(q => F.banding(q, p.rujukan)); S(c.includes(1) && c.includes(-1) && c.includes(0) === (p.mod === 'isih3'), 'dua belah'); } else S(v.every((a, i) => v.every((b, j) => i === j || !F.sama(a, b))), 'seri');
          if (t === 1) S(new Set([...v, ...(p.rujukan ? [p.rujukan] : [])].map(q => q.d)).size === 1 || new Set([...v, ...(p.rujukan ? [p.rujukan] : [])].map(q => q.n)).size === 1, 'mudah');
        }
      } return silap;
    }); assert.deepEqual(r, []);
  }); console.log('OK jana 1500 syif');
  for (const [saiz, t] of [[TELEFON, 1], [TELEFON, 2], [KECIL, 3], [KOMPUTER, 3]]) {
    await uji(saiz, t, 7 + t, async page => { await main(page, { tahap: t, sentuh: saiz.width < 800 }); assert.match(await page.textContent('.dlg-tamat'), /0 kesilapan/); }); console.log('OK main tahap', t, saiz.width);
  }
  await uji(KECIL, 3, 5, async page => {         // kesilapan sengaja, tekan-untuk-pilih, tali berhenti, kembali ke tali
    const x = await pelan(page), a = x[0];
    const s = await ambil(page, a.p); { const r = await s.boundingBox(); await page.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); } assert.equal(await s.getAttribute('aria-pressed'), 'true');
    const p1 = await s.boundingBox(); await page.waitForTimeout(500); assert.deepEqual(await s.boundingBox(), p1, 'tali berhenti semasa dipilih');
    const salahK = (a.k + 1) % 3; await page.locator('.m4-tanda').nth(salahK).click(); assert.equal(await page.locator('.m4-pelongsor').nth(salahK).locator('.m4-produk').count(), 1);
    for (const y of x.slice(1)) await letak(page, y, true);
    await page.screenshot({ path: '/tmp/m4-360-penuh.png' }); await page.click('.m4-hantar'); await page.waitForSelector('.dlg-salah'); await page.screenshot({ path: '/tmp/m4-salah.png' }); await page.click('.dlg-salah .btn');
    const e = page.locator(`.m4-lubang .m4-produk[data-n="${a.p.n}"][data-d="${a.p.d}"]`); await seret(page, e, page.locator('.m4-garis')); assert.equal(await page.locator('.m4-laluan .m4-produk').count(), 1, 'kembali ke tali');
    await letak(page, a, true); await page.click('.m4-hantar'); await page.waitForFunction(() => document.querySelector('#m-kira').textContent[0] === '1' && document.querySelector('.m4-laluan .m4-produk'));
    await main(page, {}); assert.match(await page.textContent('.dlg-tamat'), /1 kesilapan/);
  }); console.log('OK kesilapan & pembetulan');
  await uji(KECIL, 1, 3, async page => {         // tali berhenti apabila dialog dibuka
    await page.click('#b-ulang'); await page.waitForTimeout(80); const f = () => page.$eval('.m4-tali', e => e.style.backgroundPositionX), a = await f(); await page.waitForTimeout(400); assert.equal(await f(), a);
    await page.locator('.dlg .btn').nth(1).click(); await page.waitForTimeout(400); assert.notEqual(await f(), a);
  }); console.log('OK tali & dialog');
  await uji(KECIL, 3, 9, async page => {         // prefers-reduced-motion: semua produk kelihatan dan boleh diambil
    await page.emulateMedia({ reducedMotion: 'reduce' }); await mulaMisi(page, 4, 3); await page.waitForTimeout(200); await page.screenshot({ path: '/tmp/m4-rm.png' }); await main(page, {});
  }); console.log('OK kurang gerak');
  for (const [saiz, nm] of [[KECIL, '360'], [{ width: 390, height: 844 }, '390'], [KOMPUTER, '1280']]) for (const t of [1, 2, 3]) await uji(saiz, t, 21, async page => {
    const sentuh = saiz.width < 800;
    for (let i = 0; i < 4; i++) {
      const x = await pelan(page); assert.deepEqual(await limpah(page), []);
      for (let j = 0; j < x.length; j++) { await letak(page, x[j], sentuh); if (j === Math.min(1, x.length - 1)) { await page.waitForTimeout(150); assert.deepEqual(await limpah(page), []); await page.screenshot({ path: `/tmp/m4-${nm}-t${t}-${i}.png` }); } }
      if (t < 3 || i === 3) break;
      await page.click('.m4-hantar'); await page.waitForFunction(k => document.querySelector('#m-kira').textContent[0] === String(k) && document.querySelector('.m4-laluan .m4-produk') && !document.querySelector('.m4-tapak.buka'), i + 1);
    }
  }); console.log('OK susun atur');
}
