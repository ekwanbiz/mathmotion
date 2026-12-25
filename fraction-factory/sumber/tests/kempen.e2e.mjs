// Pemain baharu memainkan SELURUH game pada fail akhir: 15 syif, beli kawasan, naik taraf, hingga tahap kilang 10.
import path from 'node:path'; import { buka, TELEFON, KOMPUTER, limpah } from './bantu.mjs';
const mod = {}; for (const i of [1, 2, 3, 4, 5]) mod[i] = await import(`./misi${i}.e2e.mjs`);
const fail = path.join(import.meta.dirname, '../dist/fraction-factory.html');
for (const [nama, saiz, sentuh] of [['telefon', TELEFON, true], ['komputer', KOMPUTER, false]].filter(x => !process.argv[2] || x[0] === process.argv[2])) {   // pilihan: telefon | komputer
  const { b, page, ralat } = await buka({ fail, saiz, sentuh, benih: 4242 });
  const S = () => page.evaluate(() => ({ ...KILANG.Simpanan.s, b: KILANG.Simpanan.jumlahBintang(), t: KILANG.Simpanan.tahapKilang() }));
  for (let id = 1; id <= 5; id++) {
    if (id > 1) for (let n = 0; n < 8; n++) {
      if (await page.evaluate(i => KILANG.Simpanan.buka(i), id)) break;
      if ((await S()).dibuka[id]) break;
      await main(id - 1, 3);                         // ulang syif untuk cukup syiling
    }
    if (!(await S()).dibuka[id]) throw new Error('kawasan ' + id + ' tidak dapat dibuka');
    for (let t = 1; t <= 3; t++) await main(id, t);
  }
  async function main(id, t) {
    await page.evaluate(([i, t]) => KILANG.App.mulaMisi(i, t), [id, t]);
    const d = page.locator('dialog.dlg button'); if (await d.count()) await d.first().click();
    const l = await limpah(page); if (l.length) console.log('  LIMPAH', id, t, l);
    await mod[id].main(page, { tahap: t, sentuh });
    await page.locator('.dlg-tamat').waitFor({ timeout: 15000 });
    const bt = await page.locator('.dlg-tamat .bintang.penuh').count(), x = await S();
    console.log(`${nama} misi ${id} tahap ${t}: ${bt} bintang, ${x.syiling} syiling`);
    await page.locator('.dlg-tamat button', { hasText: 'Kembali ke kilang' }).click();
    if (await page.locator('#kilang').isHidden()) throw new Error('tidak kembali ke kilang');
  }
  await page.reload(); const x = await S();
  console.log(nama, 'AKHIR', { bintang: x.b, tahap: x.t, pesanan: x.pesanan, siap: Object.keys(x.bintang).length }, 'ralat', ralat);
  if (Object.keys(x.bintang).length !== 15 || ralat.length) process.exitCode = 1;
  await page.screenshot({ path: `/tmp/akhir-${nama}.png` }); await b.close();
}
