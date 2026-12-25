// Ujian paparan utama & peta kilang. Jalan: node tests/peta.e2e.mjs
import assert from 'node:assert/strict'; import { buka, PENUH, mulaMisi } from './bantu.mjs';
const klon = o => JSON.parse(JSON.stringify(o)), KOSONG = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
const asas = x => ({ ...klon(PENUH), stok: { ...KOSONG }, aras: { ...KOSONG }, dibuka: { 1: true }, bintang: {}, ...x });
const s = page => page.evaluate(() => KILANG.Simpanan.s), teks = (page, q) => page.locator(q).innerText();
const misiTiruan = page => page.evaluate(() => { for (const id of [1, 2, 3, 4, 5]) if (!KILANG.Misi.semua[id]) KILANG.Misi.daftar({ id, nama: ['', 'Sukatan Tepat', 'Gabungkan Bahan', 'Mesin Pemisah', 'Kawalan Kualiti', 'Formula Pengeluaran'][id], zon: 'Zon', warna: '#FF7A1A', ringkas: 'x', tahap: [1, 2, 3].map(() => ({ masa: 60, info: 'x' })), janaPesanan: () => [1, 2, 3], panduan: () => '<p>x</p>', mula: () => ({ pesanan() {}, musnah() {} }) }); });
const semuaRalat = [];
async function uji(nama, opsyen, fn) { const o = await buka({ nama: 'peta', ...opsyen }); try { await fn(o.page); assert.deepEqual(o.ralat, [], 'ralat konsol'); console.log('LULUS', nama); } catch (e) { semuaRalat.push(nama); console.log('GAGAL', nama, '\n ', e.message); } finally { await o.b.close(); } }

await uji('pemain baharu: zon 1 terbuka, 4 terkunci, Mula bermain -> misi 1 mudah', {}, async page => {
  assert.equal(await page.locator('[data-zon]').count(), 5); assert.equal(await page.locator('[data-zon].p-tutup').count(), 4); assert.equal(await page.locator('[data-pintu]').count(), 4);
  assert.equal(await page.locator('[data-zon="1"].p-tutup').count(), 0); assert.equal(await teks(page, '#p-syiling'), '0'); assert.equal(await teks(page, '#p-misi'), '0'); assert.equal(await teks(page, '#p-tahap'), '1');
  await misiTiruan(page); await page.click('#p-main');
  assert.equal(await page.locator('#misi').getAttribute('data-misi'), '1'); assert.match(await teks(page, '.m-nama'), /Mudah/); assert.ok(await page.locator('#kilang').isHidden());
});
await uji('beli kawasan 2, pintu terbuka sekali, kekal selepas muat semula', { simpanan: asas({ syiling: 45, bintang: { '1-1': 2 } }) }, async page => {
  await page.click('[data-zon="2"]'); await page.click('[data-aksi="buka"]'); assert.equal((await s(page)).syiling, 5); assert.equal(await teks(page, '#p-syiling'), '5');
  await page.waitForTimeout(2000); assert.equal(await page.locator('[data-pintu="2"]').count(), 0); assert.equal(await page.locator('.p-panel').count(), 0);
  await page.reload(); assert.equal(await page.locator('[data-zon].p-tutup').count(), 3); assert.equal(await teks(page, '#p-syiling'), '5');
});
await uji('tidak boleh beli: syiling kurang / syarat belum cukup', { simpanan: asas({ syiling: 39, bintang: { '1-1': 1 } }) }, async page => {
  await page.click('[data-zon="2"]'); assert.ok(await page.locator('[data-aksi="buka"]').isDisabled()); assert.match(await teks(page, '[data-sebab]'), /Perlu 1 syiling lagi/); await page.keyboard.press('Escape');
  await page.evaluate(() => KILANG.Simpanan.set(x => { x.syiling = 999; })); await page.click('[data-zon="3"]'); assert.ok(await page.locator('[data-aksi="buka"]').isDisabled()); assert.match(await teks(page, '[data-sebab]'), /Siapkan/);
  assert.equal((await s(page)).syiling, 999);
});
await uji('naik taraf menolak syiling tepat (30, 70, 140) dan mesin berubah', { simpanan: asas({ syiling: 239 }) }, async page => {
  await page.click('[data-zon="1"]'); const g = () => page.locator('[data-mesin="1"]').innerHTML(); let dulu = await g();
  for (const [baki, aras] of [[209, 1], [139, 2]]) { await page.click('[data-aksi="naik"]'); const x = await s(page); assert.equal(x.syiling, baki); assert.equal(x.aras[1], aras); const kini = await g(); assert.notEqual(kini, dulu); dulu = kini; }
  assert.ok(await page.locator('[data-aksi="naik"]').isDisabled()); assert.match(await teks(page, '[data-kurang]'), /Perlu 1 syiling/);
  await page.evaluate(() => KILANG.Simpanan.set(x => { x.syiling = 140; })); await page.click('[data-aksi="naik"]'); assert.equal((await s(page)).syiling, 0); assert.equal(await page.locator('[data-aksi="naik"]').count(), 0);
});
await uji('syif terkunci dan syif boleh dimulakan dari panel', { simpanan: asas({ bintang: { '1-1': 1 } }) }, async page => {
  await misiTiruan(page); await page.click('[data-zon="1"]'); assert.ok(await page.locator('[data-aksi="mula-3"]').isDisabled()); await page.click('[data-aksi="mula-2"]'); assert.match(await teks(page, '.m-nama'), /Sederhana/); assert.equal(await page.locator('.p-panel').count(), 0);
});
await uji('syor: panel mesin terkunci, kemudian syif berbintang paling rendah', { simpanan: asas({ syiling: 0, bintang: { '1-1': 3, '1-2': 3, '1-3': 3 } }) }, async page => {
  await misiTiruan(page); await page.click('#p-main'); assert.match(await teks(page, '.p-panel h2'), /Gabungkan Bahan/); await page.keyboard.press('Escape');
  await page.evaluate(() => KILANG.Simpanan.set(x => { for (let i = 1; i <= 5; i++) { x.dibuka[i] = true; for (let t = 1; t <= 3; t++) x.bintang[i + '-' + t] = 3; } x.bintang['4-2'] = 1; }));
  assert.equal(await teks(page, '#p-tahap'), '9'); await page.click('#p-main'); assert.equal(await page.locator('#misi').getAttribute('data-misi'), '4'); assert.match(await teks(page, '.m-nama'), /Sederhana/);
});
await uji('stok 5 dijual tepat 5 kali walaupun papar berulang dan keluar masuk misi', { simpanan: asas({ syiling: 100, aras: { ...KOSONG, 1: 1 }, stok: { ...KOSONG, 1: 5 } }) }, async page => {
  await misiTiruan(page);
  await page.evaluate(() => { const S = KILANG.Simpanan, a = S.jualStok; window.jual = []; S.jualStok = id => { const u = a(id); jual.push([id, u, document.querySelector('#kilang').hidden]); return u; }; for (let i = 0; i < 3; i++) KILANG.App.keKilang(); });
  await page.waitForTimeout(3500); await mulaMisi(page, 1, 1); const masuk = await page.evaluate(() => jual.length); await page.waitForTimeout(2500); assert.equal(await page.evaluate(() => jual.length), masuk, 'jualan berhenti semasa misi');
  await page.evaluate(() => { KILANG.App.keKilang(); KILANG.App.keKilang(); });
  await page.waitForFunction(() => KILANG.Simpanan.s.stok[1] === 0, null, { timeout: 60000 }); await page.waitForTimeout(3000);
  const j = await page.evaluate(() => jual); assert.equal(j.length, 5); assert.ok(j.every(x => x[1] === 2 && !x[2])); assert.equal((await s(page)).syiling, 110); assert.equal(await teks(page, '#p-syiling'), '110');
  assert.equal(await page.locator('[data-unit]').count(), 0); assert.match(await teks(page, '[data-zon="1"] .p-alas'), /Stok habis/);
});
await uji('padam kemajuan perlu pengesahan', { simpanan: PENUH }, async page => {
  await page.click('#p-padam'); await page.click('[data-nilai="tidak"]'); assert.ok((await s(page)).dibuka[5]);
  await page.click('#p-padam'); await page.click('[data-nilai="ya"]'); assert.equal((await s(page)).syiling, 0); assert.equal(await page.locator('[data-zon].p-tutup').count(), 4); await page.reload(); assert.equal(await teks(page, '#p-misi'), '0');
});
await uji('papan kekunci: buka panel, tutup, fokus kembali', { saiz: { width: 1280, height: 800 }, simpanan: PENUH }, async page => {
  await page.focus('[data-zon="3"]'); await page.keyboard.press('Enter'); assert.equal(await page.locator('.p-panel').count(), 1); await page.keyboard.press('Escape'); assert.equal(await page.evaluate(() => document.activeElement.dataset.zon), '3');
  assert.match(await page.locator('[data-zon="3"]').getAttribute('aria-label'), /Mesin 3: Mesin Pemisah/);
});
await uji('butang bunyi dan pautan pemilik', { simpanan: PENUH }, async page => {
  await page.click('#p-bunyi'); assert.equal((await s(page)).bunyi, true); assert.deepEqual(await page.locator('.p-milik a').evaluateAll(a => a.map(x => [x.href, x.target])), [['https://t.me/cgikhwann', '_blank'], ['https://t.me/cgikhwann', '_blank']]);
});
for (const [nama, mentah] of Object.entries({ 'bukan JSON': '{rosak', 'jenis salah': '{"syiling":"abc","dibuka":5,"aras":{"1":99,"2":-4},"bintang":[1],"stok":null}', null: 'null', tatasusunan: '[]' })) await uji('simpanan rosak: ' + nama, {}, async page => {
  await page.evaluate(m => localStorage.setItem('kilang-pecahan-v1', m), mentah); await page.reload(); assert.equal(await page.locator('[data-zon]').count(), 5); assert.equal(await teks(page, '#p-syiling'), '0'); assert.equal(await page.locator('[data-zon="1"].p-tutup').count(), 0);
});
for (const [w, h] of [[360, 640], [390, 844], [768, 1024], [667, 375], [1024, 768], [1280, 800]]) for (const [n, sim] of [['baharu', undefined], ['penuh', { ...klon(PENUH), syiling: 12345 }]]) await uji(`tiada limpahan ${w}x${h} ${n}`, { saiz: { width: w, height: h }, simpanan: sim }, async page => {
  const x = await page.evaluate(() => { const r = [...document.querySelectorAll('#kilang button, #kilang .p-plat, #kilang .p-status, #kilang .p-duit')].filter(e => { const q = e.getBoundingClientRect(); return q.left < -1 || q.right > innerWidth + 1; }).map(e => e.className); const p = [...document.querySelectorAll('#kilang .p-plat>span, #kilang .p-th, #kilang .p-alas, #kilang .p-status')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => 'terpotong: ' + e.innerText); return [...(document.documentElement.scrollWidth > innerWidth ? ['SKRIN'] : []), ...r, ...p]; });
  assert.deepEqual(x, []);
  const y = await page.evaluate(() => [...document.querySelectorAll('#kilang button')].filter(e => { const q = e.getBoundingClientRect(); return q.width < 44 || q.height < 44; }).map(e => e.id)); assert.deepEqual(y, []);
});
console.log(semuaRalat.length ? `${semuaRalat.length} GAGAL` : 'SEMUA LULUS'); process.exit(semuaRalat.length ? 1 : 0);
