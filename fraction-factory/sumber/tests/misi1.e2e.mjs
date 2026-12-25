import { buka, PENUH, KECIL, KOMPUTER, TELEFON, mulaMisi, seret, limpah } from './bantu.mjs'; import assert from 'node:assert'; import { pathToFileURL } from 'node:url';
const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a * b / gcd(a, b);
const baca = page => page.evaluate(() => { const m = document.querySelector('.m1-mesin').dataset; return { isi: [+m.isiN, +m.isiD], sasar: [+m.sasarN, +m.sasarD], s: [...document.querySelectorAll('.m1-sukat')].map(b => [+b.dataset.n, +b.dataset.d]) }; });
export function selesai({ isi, sasar, s }) {
  const g = [isi, sasar, ...s].reduce((m, p) => lcm(m, p[1]), 1), u = p => p[0] * g / p[1], N = u(sasar) - u(isi), dp = [[]];
  for (let i = 1; i <= N; i++) s.forEach((p, k) => { const a = dp[i - u(p)]; if (a && (!dp[i] || dp[i].length > a.length + 1)) dp[i] = [...a, k]; });
  return dp[N];
}
const sedia = (page, k) => page.waitForFunction(k => document.querySelector('.dlg-tamat') || (document.querySelector('#m-kira')?.textContent.startsWith(k + '/') && !document.querySelector('.m1-hantar').disabled), k, { timeout: 15000 });
export async function main(page, { sentuh = true, gambar } = {}) {
  for (let k = 0; ; k++) {
    await sedia(page, k); if (await page.locator('.dlg-tamat').count()) return;
    const j = selesai(await baca(page)); assert(j, 'boleh selesai');
    for (const i of j) await seret(page, page.locator('.m1-sukat').nth(i), page.locator('.m1-mesin'), { sentuh });
    const b = await baca(page); assert.equal(b.isi[0] * b.sasar[1], b.sasar[0] * b.isi[1]);
    if (gambar) { await page.waitForTimeout(900); await page.screenshot({ path: `${gambar}-${k}.png` }); }
    await page.click('.m1-hantar');
  }
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const t of [1, 2, 3]) {
    const o = await buka({ nama: 'm1', saiz: KECIL, simpanan: PENUH }), { page } = o;
    const n = await page.evaluate(t => {
      const { F, Misi, buatRng } = KILANG; let n = 0;
      for (let b = 0; b < 1000; b++) { const ps = Misi.semua[1].janaPesanan(t, buatRng(b)); if (ps.length !== (t === 1 ? 3 : 4)) throw Error('bil');
        ps.forEach((p, i) => { const perlu = F.tolak(p.sasar, p.awal), g = 24, N = perlu.n * g / perlu.d, ok = [true]; for (let k = 1; k <= N; k++) ok[k] = p.sukat.some(s => ok[k - s.n * g / s.d]); if (!ok[N] || F.banding(p.sasar, p.kap) > 0 || N <= 0) throw Error('mustahil ' + JSON.stringify(p)); if (ps.some((q, j) => j < i && F.sama(q.sasar, p.sasar))) throw Error('sama'); if (t > 1 && p.sukat.some(s => F.sama(s, perlu))) throw Error('percuma'); n++; }); }
      return n; }, t);
    await mulaMisi(page, 1, t); await page.waitForTimeout(500); assert.deepEqual(await limpah(page), []);
    if (t === 2) { // melimpah ditolak, buang, silap sengaja
      const S = page.locator('.m1-sukat');
      await S.first().tap(); await page.locator('.m1-mesin').tap(); const b = await baca(page); assert.deepEqual(b.isi, b.s[0]); await page.click('.m1-akhir');      // tekan-untuk-pilih
      while (!await page.locator('.dlg').count()) { await seret(page, S.last(), page.locator('.m1-mesin')); await page.waitForTimeout(100); }
      assert.match(await page.textContent('.dlg'), /melimpah/); await page.screenshot({ path: '/tmp/m1-limpah.png' }); await page.click('.dlg .utama');
      await page.click('.m1-semua'); assert.equal((await baca(page)).isi[0], 0);
      await seret(page, S.first(), page.locator('.m1-mesin'));
      await page.click('.m1-hantar'); await page.waitForSelector('.dlg-salah'); await page.screenshot({ path: '/tmp/m1-salah.png' }); await page.click('.dlg-salah .utama');
      await page.click('.m1-akhir'); assert.equal((await baca(page)).isi[0], 0);
    }
    await page.screenshot({ path: `/tmp/m1-360-t${t}.png` });
    await main(page, { sentuh: true, gambar: `/tmp/m1-main-t${t}` });
    assert.match(await page.textContent('.dlg-tamat'), t === 2 ? /1 kesilapan/ : /0 kesilapan/); assert.deepEqual(o.ralat, []); await o.b.close(); console.log('misi1 tahap', t, 'telefon lulus;', n, 'pesanan sah');
  }
  { const o = await buka({ nama: 'm1', saiz: KOMPUTER, simpanan: PENUH }); await mulaMisi(o.page, 1, 3); await main(o.page, { sentuh: false, gambar: '/tmp/m1-1280' }); assert.match(await o.page.textContent('.dlg-tamat'), /0 kesilapan/); assert.deepEqual(o.ralat, []); await o.b.close(); console.log('misi1 komputer lulus'); }
  for (const [n, saiz] of [['390', { width: 390, height: 844 }], ['375', TELEFON]]) { const o = await buka({ nama: 'm1', saiz, simpanan: { ...PENUH, aras: { ...PENUH.aras, 1: 3 } } }); await mulaMisi(o.page, 1, 2); await o.page.waitForTimeout(500); await seret(o.page, o.page.locator('.m1-sukat').first(), o.page.locator('.m1-mesin')); await o.page.waitForTimeout(400); await o.page.screenshot({ path: `/tmp/m1-${n}.png` }); assert.deepEqual(await limpah(o.page), []); assert.deepEqual(o.ralat, []); await o.b.close(); }
  console.log('misi1 LULUS');
}
