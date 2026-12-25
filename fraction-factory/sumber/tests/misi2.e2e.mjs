import { buka, PENUH, KECIL, KOMPUTER, TELEFON, mulaMisi, seret, limpah } from './bantu.mjs'; import assert from 'node:assert'; import { pathToFileURL } from 'node:url';
const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a * b / gcd(a, b);
const baca = page => page.evaluate(() => { const m = document.querySelector('.m2-mesin').dataset; return { bil: +m.bil, jum: [+m.jumN, +m.jumD], sasar: [+m.sasarN, +m.sasarD], syarat: m.syarat, peti: [...document.querySelectorAll('.m2-peti')].map(b => ({ id: b.dataset.id, p: [+b.dataset.n, +b.dataset.d], bahan: b.dataset.bahan })) }; });
/** Semua subset jumlah tepat; sah = syarat dipenuhi */
function subset({ sasar, syarat, peti }) {
  const g = [sasar, ...peti.map(x => x.p)].reduce((m, p) => lcm(m, p[1]), 1), u = p => p[0] * g / p[1], h = [];
  for (let m = 1; m < 1 << peti.length; m++) { const s = peti.filter((_, i) => m >> i & 1); if (s.reduce((a, x) => a + u(x.p), 0) !== u(sasar)) continue; h.push({ s, sah: !syarat || (/^\d+$/.test(syarat) ? s.length === +syarat : syarat.split(',').every(b => s.some(x => x.bahan === b))) }); }
  return h;
}
const sedia = (page, k) => page.waitForFunction(k => document.querySelector('.dlg-tamat') || (document.querySelector('#m-kira')?.textContent.startsWith(k + '/') && !document.querySelector('.m2-jalan').disabled), k, { timeout: 15000 });
const letak = (page, id, sentuh) => seret(page, page.locator(`.m2-peti[data-id="${id}"]`), page.locator('.m2-mesin'), { sentuh });
export async function main(page, { sentuh = true, gambar } = {}) {
  for (let k = 0; ; k++) {
    await sedia(page, k); if (await page.locator('.dlg-tamat').count()) return;
    while ((await baca(page)).bil) await page.click('.m2-undur');
    const o = await baca(page), j = subset(o).find(x => x.sah); assert(j, 'boleh selesai');
    for (const x of j.s) await letak(page, x.id, sentuh);
    const b = await baca(page); assert.equal(b.jum[0] * b.sasar[1], b.sasar[0] * b.jum[1]); assert.equal(b.bil, j.s.length);
    if (gambar) { await page.waitForTimeout(350); await page.screenshot({ path: `${gambar}-${k}.png` }); }
    await page.click('.m2-jalan'); if (gambar) { await page.waitForTimeout(1000); await page.screenshot({ path: `${gambar}-${k}-adun.png` }); }
  }
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const t of [1, 2, 3]) {
    const o = await buka({ nama: 'm2', saiz: KECIL, simpanan: PENUH }), { page } = o;
    const semua = await page.evaluate(t => { const { Misi, buatRng } = KILANG, h = []; for (let b = 0; b < 1000; b++) h.push(Misi.semua[2].janaPesanan(t, buatRng(b)).map(o => ({ sasar: [o.sasar.n, o.sasar.d], L: o.L.n / o.L.d, syarat: o.syarat ? String(o.syarat.k || o.syarat.bahan.join()) : '', peti: o.peti.map(x => ({ id: x.id, p: [x.p.n, x.p.d], bahan: x.bahan })) }))); return h; }, t);
    for (const s of semua) { assert.equal(s.length, t === 1 ? 3 : 4); assert.equal(new Set(s.map(o => o.sasar[0] / o.sasar[1])).size, s.length); for (const x of s) { const h = subset(x); assert(h.some(y => y.sah)); assert(h.every(y => y.s.length > 1), 'tiada peti yang terus menjawab'); assert(x.sasar[0] / x.sasar[1] < x.L); } }
    for (let b = 0; b < 25; b++) { await page.evaluate(([b, t]) => { KILANG.App.benih = b; KILANG.App.mulaMisi(2, t); }, [b, t]); assert.deepEqual(await limpah(page), []); }
    await page.evaluate(() => { KILANG.App.benih = 7; }); await mulaMisi(page, 2, t); await page.waitForTimeout(300);
    let silap = 0;
    if (t > 1) { // ketik-pilih, ketik-ambil semula, seret keluar, kesilapan sengaja
      const P = page.locator('.m2-peti'); await P.first().tap(); await page.locator('.m2-mesin').tap(); assert.equal((await baca(page)).bil, 1);
      await page.locator('.m2-blok').tap(); assert.equal((await baca(page)).bil, 0);
      await letak(page, 0, true); await seret(page, page.locator('.m2-blok'), page.locator('.m2-stor')); assert.equal((await baca(page)).bil, 0);
      await letak(page, 0, true); await page.waitForTimeout(300); await page.click('.m2-jalan'); await page.waitForSelector('.dlg-salah'); await page.screenshot({ path: `/tmp/m2-salah-t${t}.png` }); await page.click('.dlg-salah .utama'); await sedia(page, 0); assert.equal((await baca(page)).bil, 1); silap++;
      const ps = await baca(page), l = subset(ps).find(x => !x.sah);
      if (l) { await page.click('.m2-undur'); for (const x of l.s) await letak(page, x.id, true); await page.click('.m2-jalan'); await page.waitForSelector('.dlg-salah'); assert.match(await page.textContent('.dlg-salah'), /Jumlah tepat/); await page.screenshot({ path: '/tmp/m2-syarat.png' }); await page.click('.dlg-salah .utama'); silap++; console.log('syarat resipi diuji'); }
    }
    await page.screenshot({ path: `/tmp/m2-360-t${t}.png` }); await main(page, { sentuh: true, gambar: `/tmp/m2-main-t${t}` });
    assert.match(await page.textContent('.dlg-tamat'), new RegExp(`: ${silap} kesilapan`)); assert.deepEqual(o.ralat, []); await o.b.close(); console.log('misi2 tahap', t, 'telefon lulus;', semua.length, 'syif sah');
  }
  for (const [saiz, sentuh, n] of [[KECIL, true, '360b'], [KOMPUTER, false, '1280']]) { const o = await buka({ nama: 'm2', saiz, simpanan: PENUH, benih: 21 }); await mulaMisi(o.page, 2, 3); await main(o.page, { sentuh, gambar: `/tmp/m2-${n}` }); assert.match(await o.page.textContent('.dlg-tamat'), /: 0 kesilapan/); assert.deepEqual(o.ralat, []); await o.b.close(); console.log('misi2 tahap 3', n, 'lulus'); }
  for (const [n, saiz] of [['390', { width: 390, height: 844 }], ['375', TELEFON]]) { const o = await buka({ nama: 'm2', saiz, simpanan: { ...PENUH, aras: { ...PENUH.aras, 2: 3 } } }); await mulaMisi(o.page, 2, 2); await letak(o.page, 0, true); await letak(o.page, 1, true); await o.page.waitForTimeout(400); await o.page.screenshot({ path: `/tmp/m2-${n}.png` }); assert.deepEqual(await limpah(o.page), []); assert.deepEqual(o.ralat, []); await o.b.close(); }
  console.log('misi2 LULUS');
}
