import { buka, seret, limpah, mulaMisi, PENUH, KECIL, TELEFON, KOMPUTER } from './bantu.mjs'; import { pathToFileURL } from 'node:url'; import assert from 'node:assert/strict';
const fpb = (a, b) => b ? fpb(b, a % b) : a, gstk = (a, b) => a * b / fpb(a, b);
const data = async page => { const d = await page.locator('.m5-kilang').evaluate(e => ({ ...e.dataset })); for (const k of ['an', 'ad', 'bn', 'bd', 'langkah']) d[k] = +d[k]; return d; };
const klik = async (l, n) => { for (let i = 0; i < n; i++) await l.click(); };
export async function kendali(page, d, sentuh) {
  const L = gstk(d.ad, d.bd);
  if (d.op === '+' || d.op === '-') while (+await page.locator('.m5-dail').getAttribute('data-nilai') !== L) await page.locator('.m5-badan .m5-kecil[data-g="1"]').click();
  if (d.op === '+') for (const t of ['A', 'B']) { await seret(page, page.locator(`.m5-kartrij[data-t=${t}]`), page.locator('.m5-corong'), { sentuh }); assert.equal(await page.locator(`.m5-kartrij[data-t=${t}]`).getAttribute('data-tuang'), '1'); }
  if (d.op === '-') await klik(page.locator('.m5-pam'), d.bn * L / d.bd);
  // gelongsor: seret pengapit dari kedudukan semasa ke titik sasaran
  const rel = async (r, bahagian, tegak) => {
    const b = await page.locator(`[data-r=${r}]`).boundingBox(), a = await page.locator(`[data-r=${r}] .m5-apit`).boundingBox(), x1 = a.x + a.width / 2, y1 = a.y + a.height / 2;
    const x2 = tegak ? x1 : b.x + b.width * bahagian, y2 = tegak ? b.y + b.height * (1 - bahagian) : y1;
    if (sentuh) { const s = page._cdp || (page._cdp = await page.context().newCDPSession(page)), t = (type, x, y) => s.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', x1, y1); for (let i = 1; i <= 5; i++) await t('touchMove', x1 + (x2 - x1) * i / 5, y1 + (y2 - y1) * i / 5); await t('touchEnd'); }
    else { await page.mouse.move(x1, y1); await page.mouse.down(); await page.mouse.move(x2, y2, { steps: 5 }); await page.mouse.up(); }
  };
  if (d.op === 'x') { await rel('lebar', d.bn / d.bd); await rel('tinggi', d.an / d.ad, true); }
  if (d.op === ':') { await rel('saiz', d.bn / d.bd / Math.ceil(d.an / d.ad)); while (+await page.locator('.m5-badan').getAttribute('data-sisa')) await page.locator('.m5-bungkus').click(); }
}
export const kiraHasil = d => { let [n, q] = { '+': [d.an * d.bd + d.bn * d.ad, d.ad * d.bd], '-': [d.an * d.bd - d.bn * d.ad, d.ad * d.bd], 'x': [d.an * d.bn, d.ad * d.bd], ':': [d.an * d.bd, d.ad * d.bn] }[d.op]; const g = fpb(n, q); return [n / g, q / g]; };
export const keAcuan = async page => { const b = page.locator('[data-ke=acuan]'); if (await b.isVisible()) await b.click(); };
export async function acuan(page, d, [n, q]) {
  const set = async (r, v) => { const e = page.locator(`.gelendong[data-r=${r}]`), k = v - await e.getAttribute('data-nilai'); await klik(page.locator(`[data-rr=${r}][data-g="${k > 0 ? 1 : -1}"]`), Math.abs(k)); };
  if (d.op === ':') { await set('w', Math.floor(n / q)); n %= q; if (n) await set('d', q); await set('n', n); } else { await set('d', q); await set('n', n); }
}
export async function main(page, { sentuh = true, lihat } = {}) {
  let dulu = '';
  while (true) {
    await page.waitForFunction(l => document.querySelector('.dlg-tamat') || (() => { const k = document.querySelector('.m5-kilang'); return k && !k.inert && document.querySelector('#m-kira').textContent + k.dataset.langkah !== l; })(), dulu);
    if (await page.locator('.dlg-tamat').count()) return;
    const d = await data(page); dulu = await page.locator('#m-kira').textContent() + d.langkah;
    lihat && await lihat('mula', d); await kendali(page, d, sentuh); lihat && await lihat('modul', d);
    await keAcuan(page); await acuan(page, d, kiraHasil(d)); lihat && await lihat('acuan', d); await page.locator('.m5-tuil').click();
    await page.waitForFunction(() => document.querySelector('.m5-kilang').inert || document.querySelector('.dlg-salah'));
    assert.equal(await page.locator('.dlg-salah').count(), 0, 'dikira salah: ' + JSON.stringify(d));
  }
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const mula = async saiz => buka({ nama: 'm5', simpanan: PENUH, saiz });
  { // (a) penjana + diagnosis
    const { b, page, ralat } = await mula(KECIL);
    const r = await page.evaluate(() => {
      const { F, Misi, buatRng } = KILANG, m = Misi.semua[5], silap = [], guna = {}, semak = (c, s) => { if (!c && silap.length < 20) silap.push(s); };
      const op = { '+': F.tambah, '-': F.tolak, 'x': F.darab, ':': F.bahagi };
      for (let t = 1; t <= 3; t++) for (let i = 0; i < 600; i++) {
        const ps = m.janaPesanan(t, buatRng(i * 77 + t)), ops = ps.flatMap(p => p.langkah.map(l => l.op)), J = JSON.stringify;
        semak(ps.length === (t === 1 ? 3 : 4), 'bilangan'); semak(new Set(ps.map(p => J(p.langkah))).size === ps.length, 'berulang ' + J(ps));
        semak(t === 1 ? ops.includes('+') && ops.includes('-') && !ops.includes('x') && !ops.includes(':') : t === 2 ? ops.includes('x') && !ops.includes(':') : ops.includes('x') && ops.includes(':') && ps.some(p => p.langkah.length === 2), 'campuran ' + t + ops);
        for (const p of ps) p.langkah.forEach((l, j) => {
          const s = t + J(l), h = op[l.op](l.a, l.b), L = F.gstk(l.a.d, l.b.d); guna[t + l.op] = (guna[t + l.op] || 0) + 1;
          semak(F.sama(h, l.hasil) && h.n > 0, 'hasil ' + s); if (j) semak(F.sama(l.a, p.langkah[0].hasil), 'sambung ' + s);
          if (l.op === '+' || l.op === '-') semak(L <= 12 && F.banding(h, F.f(1)) <= 0 && (t > 1 ? [2, 3, 4, 5, 6, 8, 10, 12] : [2, 3, 4, 6, 8]).includes(L), 'senggatan ' + s);
          if (l.op === 'x') semak(l.a.d * l.b.d <= 20 && l.a.n < l.a.d && l.b.n < l.b.d, 'petak ' + s);
          if (l.op === ':') semak(L <= 12 && h.d <= 2 && h.n > h.d && h.n <= 8 * h.d && F.banding(l.a, F.f(2)) <= 0, 'bungkus ' + s);
          semak(h.d <= 20 && h.n <= 20, 'roda ' + s);
          const st = { dail: L, keluar: l.b, lebar: l.b, tinggi: l.a, saiz: l.b };
          semak(m.diagnos(l, st, h) === null && m.diagnos(l, st, F.f(h.n * 2, h.d * 2)) === null, 'setara ditolak ' + s);
          for (let d = 1; d <= 20; d++) for (let n = 0; n <= 20; n += i < 40 ? 1 : 7) { const x = F.f(n, d), g = m.diagnos(l, st, x); semak(F.sama(x, h) ? !g : g && g.html && !/undefined|NaN|\d\/\d/.test(g.html), 'diagnos ' + s + n + '/' + d + J(g)); }
        });
      }
      const f = F.f, k = (o, a, b, x, s = {}) => (m.diagnos({ op: o, a, b, hasil: op[o](a, b) }, { dail: F.gstk(a.d, b.d), keluar: b, lebar: b, tinggi: a, saiz: b, ...s }, x) || {}).kod;
      return { silap, guna, kod: [k('+', f(1, 2), f(1, 4), f(2, 6)), k('+', f(1, 2), f(1, 4), f(2, 4)), k('+', f(1, 2), f(1, 4), f(7, 8), { dail: 3 }), k('-', f(3, 4), f(1, 2), f(2, 2)), k('-', f(3, 4), f(1, 2), f(1, 4), { keluar: f(1, 4) }), k('x', f(2, 3), f(3, 4), f(5, 6)), k('x', f(1, 2), f(1, 3), f(5, 6)), k('x', f(2, 3), f(3, 4), f(6, 7)), k(':', f(3, 4), f(1, 4), f(1, 3)), k(':', f(3, 4), f(1, 2), f(5, 4)), k(':', f(3, 4), f(1, 2), f(1)), k(':', f(3, 4), f(1, 4), f(3))] };
    });
    console.log(r.guna, r.kod.join(' ')); assert.deepEqual(r.silap, []);
    assert.deepEqual(r.kod, ['tambah-penyebut', 'senggatan', 'senggatan', 'tolak-besar', 'keluar', 'darab-besar', 'darab-tambah', 'darab-besar', 'terbalik', 'lebihan', 'tertinggal', undefined]);
    // (c) kesilapan sengaja di tahap 1, kemudian betulkan
    await mulaMisi(page, 5, 1); const d = await data(page);
    await page.locator('[data-ke=acuan]').click(); assert.equal(await page.locator('.m5-kilang').getAttribute('data-fasa'), 'modul', 'modul belum siap tidak boleh ke acuan');
    await kendali(page, d, true); await page.locator('.m5-asal').click(); await kendali(page, d, true); await keAcuan(page); await acuan(page, d, [5, 5]); await page.locator('.m5-tuil').click();
    if (kiraHasil(d).join() !== '1,1') { await page.waitForSelector('.dlg-salah'); await page.screenshot({ path: '/tmp/m5-salah.png' }); await page.locator('.dlg-salah .btn').click(); await page.waitForFunction(() => !document.querySelector('.m5-kilang').inert); await keAcuan(page); await acuan(page, d, kiraHasil(d)); await page.locator('.m5-tuil').click(); }
    await page.waitForFunction(() => document.querySelector('#m-kira').textContent === '1/3' && !document.querySelector('.m5-kilang').inert); await main(page, { sentuh: true });
    assert.deepEqual(ralat, []); await b.close(); console.log('penjana, diagnosis, kesilapan sengaja: lulus');
  }
  for (const [nama, saiz, tahap] of [['360', KECIL, 1], ['360', KECIL, 2], ['360', KECIL, 3], ['375', TELEFON, 3], ['390', { width: 390, height: 844 }, 2], ['390', { width: 390, height: 844 }, 3], ['1280', KOMPUTER, 1], ['1280', KOMPUTER, 3]]) {
    const { b, page, ralat } = await mula(saiz), sentuh = saiz.width < 800; await mulaMisi(page, 5, tahap);
    await main(page, { sentuh, lihat: async (f, d) => { await page.waitForTimeout(350); const x = await limpah(page); assert.deepEqual(x, [], `limpah ${nama} ${tahap} ${d.op} ${f}`); await page.waitForTimeout(f === 'mula' ? 0 : 600); await page.screenshot({ path: `/tmp/m5-${nama}-${tahap}-${{ '+': 'tambah', '-': 'tolak', 'x': 'darab', ':': 'bahagi' }[d.op]}-${d.langkah}-${f}.png` }); } });
    assert.match(await page.locator('.dlg-tamat').textContent(), /Ketepatan: 0 kesilapan/); assert.deepEqual(ralat, []); await b.close(); console.log(`${nama} tahap ${tahap}: tamat, 0 kesilapan`);
  }
}
