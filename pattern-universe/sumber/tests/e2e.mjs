// Ujian hujung ke hujung: main fail siap bina dengan penunjuk sebenar. Jalankan: npm run test:e2e
import { buka, sedia, masuk, pilih, main1 } from './alat.mjs';

const SELARI = 3, HAD = 280000, mula = Date.now();
let lulus = 0; const gagal = [];
const cek = (nama, ok, info = '') => { ok ? lulus++ : gagal.push(nama); console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${nama}${ok || info === '' ? '' : `  [${typeof info === 'string' ? info : JSON.stringify(info)}]`}`); };
const dalam = p => p.evaluate(() => { const m = PU.main; return m && { ke: m.ke, salah: m.salah, petunjuk: m.petunjuk, h: m.h, tamat: m.tamat }; });
const simpanan = p => p.evaluate(() => JSON.parse(localStorage.getItem('pattern-universe')));
const limpah = p => p.evaluate(() => document.documentElement.scrollWidth > innerWidth || [...document.querySelectorAll('.panel')].some(e => e.scrollWidth > e.clientWidth + 1));

// main1 menekan +/- satu demi satu pada ramalan. Ketik peluncur dahulu supaya hanya baki kecil yang perlu ditekan.
const pantas = p => new Proxy(p, {
  get(o, k) {
    if (k === 'textContent') return async s => {
      if (s === '.ramal output') {
        const r = o.locator('.ramal input'); const [a, maks, b] = [await o.evaluate(() => PU.main.p.predict.answer), +(await r.getAttribute('max')), await r.boundingBox()];
        await o.mouse.click(b.x + 17 + (b.width - 34) * a / maks, b.y + b.height / 2);
      }
      return o.textContent(s);
    };
    const v = o[k]; return typeof v === 'function' ? v.bind(o) : v;
  },
});

async function keHasil(p) { await p.waitForSelector('.panel.hasil'); await p.waitForFunction(() => /\+[1-9]\d* XP/.test(document.querySelector('.xp')?.textContent)); }
async function permainan(p, t, l, { salah = false } = {}) {
  await pilih(p, t, l); let lebar = false, terang = 0;
  for (let i = 0; i < 3; i++) {
    await main1(pantas(p), { salah: salah && i === 0 });
    await p.waitForSelector('.panel.rendah [data-ok]'); terang += (await p.textContent('.terang')).length > 40; lebar ||= await limpah(p);
    if (i < 2) await p.click('[data-ok]');
  }
  const m = await dalam(p); await p.click('[data-ok]'); await keHasil(p); lebar ||= await limpah(p);
  const bintang = await p.locator('.hasil .bintang svg.ada').count(), s = await simpanan(p);
  return { m, bintang, s, lebar, terang };
}
const keTaman = async p => { await p.click('[data-taman]'); await p.waitForSelector('.stesen'); await sedia(p); };

/** Sembilan permainan: satu konteks bagi setiap jenis. */
const siri = (t, w, h, tahapSalah) => async () => {
  const { b, p, ralat } = await buka({ w, h });
  try {
    await p.emulateMedia({ reducedMotion: 'reduce' }); await masuk(p); let xp = 0;
    for (const l of [1, 2, 3]) {
      const salah = l === tahapSalah, r = await permainan(p, t, l, { salah });
      cek(`${t} tahap ${l} (${w}x${h}): 3 pusingan tamat dengan penerangan`, r.m.ke === 2 && r.terang === 3, r);
      if (salah) cek(`${t} tahap ${l}: satu kesilapan mengurangkan bintang`, r.m.salah === 1 && r.bintang === 2 && r.s.best[t][l - 1] === 2, r);
      else cek(`${t} tahap ${l}: tanpa salah dapat 3 bintang`, r.m.salah === 0 && r.bintang === 3 && r.s.best[t][l - 1] === 3, r);
      cek(`${t} tahap ${l}: XP bertambah dan tiada limpahan melintang`, r.s.xp > xp && !r.lebar, r); xp = r.s.xp;
      await keTaman(p);
    }
    const s = await simpanan(p); cek(`${t}: lencana jenis diperoleh`, s.lencana.includes(t) && s.plays === 3, s);
    if (t === 'kristal') {
      await p.reload(); await p.waitForSelector('#masuk'); cek('muat semula: butang bertukar kepada Sambung', /Sambung/.test(await p.textContent('#masuk')));
      await masuk(p); const s2 = await p.evaluate(() => PU.simpan); cek('muat semula: XP, bintang dan lencana kekal', JSON.stringify(s2) === JSON.stringify(s), s2);
      cek('muat semula: XP dipaparkan', (await p.textContent('#pangkat')).includes(String(s.xp)));
      await p.click('#buku'); cek('buku: lencana ditanda diperoleh', await p.locator('.lencana.ada').count() === s.lencana.length); await p.click('[data-padam]');
      cek('padam: ketikan pertama belum memadam', (await simpanan(p)).xp === s.xp && /sekali lagi/.test(await p.textContent('[data-padam]')));
      await p.waitForTimeout(1000); await p.click('[data-padam]'); await p.waitForFunction(() => PU.simpan.xp === 0); const s3 = await simpanan(p);
      cek('padam: ketikan kedua memadam semua', s3.xp === 0 && !s3.lencana.length && Object.values(s3.best).flat().every(x => !x), s3);
    }
    cek(`${t}: tiada ralat konsol atau dialog`, !ralat.length, ralat);
  } finally { await b.close(); }
};

async function petunjukDanRosak() {
  const { b, p, ralat } = await buka();
  try {
    await p.emulateMedia({ reducedMotion: 'reduce' });
    for (const rosak of ['{bukan json', 'null', '{"xp":"x","best":5,"lencana":{}}']) {
      await p.evaluate(v => localStorage.setItem('pattern-universe', v), rosak); await p.reload(); await p.waitForSelector('#masuk');
      cek(`simpanan rosak (${rosak.slice(0, 11)}): permainan tetap bermula dari 0`, await p.evaluate(() => PU.simpan.xp === 0 && PU.simpan.best.arca.length === 3));
    }
    await masuk(p); await pilih(p, 'arca', 2); const teks = [], jeda = () => p.waitForTimeout(700), arahan = () => p.textContent('#arahan');
    const hints = await p.evaluate(() => PU.main.p.hints);
    for (let i = 0; i < 3; i++) { await p.click('#petunjuk'); teks.push(await arahan()); await jeda(); }
    cek('petunjuk 1 dan 2 dipaparkan mengikut turutan', teks[0].startsWith(hints[0]) && teks[1].startsWith(hints[1]), teks);
    cek('ketikan ketiga hanya memberi amaran', /sekali lagi/.test(teks[2]) && !(await dalam(p)).tamat, teks[2]);
    await p.click('#petunjuk'); await p.waitForSelector('.panel.rendah');
    cek('ketikan keempat menunjukkan jawapan dan penerangan', (await dalam(p)).tamat);
    await p.waitForFunction(() => { const q = PU.main.p; return PU.dunia.debug().dials.every(d => d.outer === q.items[d.idx].outer); }, null, { timeout: 15000 });
    cek('jawapan yang ditunjukkan betul pada setiap arca', true);
    await p.click('[data-ok]'); await main1(p); await p.click('[data-ok]'); await main1(p); await p.click('[data-ok]'); await keHasil(p);
    cek('melihat jawapan memberi 1 bintang sahaja', await p.locator('.hasil .bintang svg.ada').count() === 1);
    cek('petunjuk/rosak: tiada ralat konsol atau dialog', !ralat.length, ralat);
  } finally { await b.close(); }
}

/** Sentuhan sebenar melalui CDP, dengan animasi penuh. */
async function sentuh() {
  const { b, c, p, ralat } = await buka({ w: 360, h: 640, touch: true });
  try {
    const cdp = await c.newCDPSession(p), hantar = (type, q) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: q ? [{ x: q.x, y: q.y, id: 1 }] : [] });
    const tap = async s => { await p.waitForSelector(s); const r = await p.locator(s).first().boundingBox(); await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); };
    await sedia(p); await tap('#masuk'); await p.waitForSelector('.stesen'); await p.waitForTimeout(900); await sedia(p); await tap('.stesen[data-t=kristal]'); await p.waitForSelector('[data-l="1"]'); await p.waitForTimeout(500); await tap('[data-l="1"]');
    let lebar = false;
    for (let i = 0; i < 3; i++) {
      await sedia(p);
      while (!(await dalam(p)).tamat) {
        const g = await p.evaluate(() => { const d = PU.dunia.debug(), z = d.sockets[0], j = PU.main.p.seq[z.idx], k = d.tray.find(t => !t.used && ['shape', 'color', 'size'].every(a => t.crystal[a] === j[a])); return { k: { x: k.x, y: k.y }, z, n: d.sockets.length }; });
        await hantar('touchStart', g.k); for (let s = 1; s <= 6; s++) await hantar('touchMove', { x: g.k.x + (g.z.x - g.k.x) * s / 6, y: g.k.y + (g.z.y - g.k.y) * s / 6 }); await hantar('touchEnd');
        await p.waitForFunction(n => PU.dunia.debug().sockets.length < n, g.n, { timeout: 5000 }); await p.waitForTimeout(400);
      }
      await p.waitForSelector('.panel.rendah'); await p.waitForTimeout(500); lebar ||= await limpah(p); await tap('[data-ok]');
    }
    await keHasil(p); lebar ||= await limpah(p);
    cek('sentuh 360x640: satu permainan tamat dengan 3 bintang', await p.locator('.hasil .bintang svg.ada').count() === 3);
    cek('sentuh 360x640: tiada limpahan melintang', !lebar);
    cek('sentuh 360x640: butang hasil boleh dicapai', await p.evaluate(() => { const n = document.querySelector('.hasil'); n.scrollTop = n.scrollHeight; return [...n.querySelectorAll('.aksi button')].every(k => { const r = k.getBoundingClientRect(); return r.bottom <= innerHeight && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === k; }); }));
    await tap('[data-taman]'); await p.waitForSelector('.stesen'); cek('sentuh 360x640: kembali ke taman', true);
    cek('sentuh: tiada ralat konsol atau dialog', !ralat.length, ralat);
  } finally { await b.close(); }
}

/** Pepijat yang pernah ditemui: jangan biarkan ia kembali. */
async function regresi() {
  const { b, p, ralat } = await buka();
  const dua = async (s, ms = 120) => { const r = await p.locator(s).first().boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2; await p.mouse.click(x, y); await p.waitForTimeout(ms); await p.mouse.click(x, y); };
  try {
    await p.emulateMedia({ reducedMotion: 'reduce' }); await masuk(p); await sedia(p);
    for (const t of ['kristal', 'arca']) {
      await dua(`.stesen[data-t=${t}]`, 60); await p.waitForTimeout(450);
      cek(`ketik berganda pada ${t}: panel tahap kekal terbuka`, await p.locator('.tahap').count() === 1 && !(await dalam(p))); await p.click('[data-x]');
    }
    await p.click('#buku'); await p.waitForTimeout(450); await p.locator('[data-padam]').scrollIntoViewIfNeeded(); await p.evaluate(() => { PU.simpan.xp = 99; });
    await dua('[data-padam]'); cek('ketik berganda pada Padam: kemajuan tidak hilang', await p.evaluate(() => PU.simpan.xp === 99)); await p.click('[data-x]');
    await pilih(p, 'bunga', 1); await p.click('#semak'); cek('semak tanpa petak baharu tidak dikira salah', (await dalam(p)).salah === 0);
    const x = await p.evaluate(() => { const t = new Set(PU.main.p.target.cells.map(String)); return PU.dunia.debug().cells.find(k => !t.has(String(k.cell))); });
    await p.mouse.click(x.x, x.y); await dua('#semak'); cek('semak jawapan sama dua kali: satu kesilapan sahaja', (await dalam(p)).salah === 1, await dalam(p));
    await dua('#petunjuk'); cek('ketik berganda pada mentol: satu petunjuk sahaja', (await dalam(p)).h === 1);
    await p.waitForTimeout(600); await p.click('#petunjuk'); await p.click('#petunjuk'); await p.mouse.click(x.x, x.y); await p.click('#petunjuk');
    cek('amaran jawapan luput apabila murid sambung bermain', !(await dalam(p)).tamat);
    await main1(p); await p.setViewportSize({ width: 844, height: 390 }); await p.waitForTimeout(600);
    cek('telefon melintang: panel di tepi, butang boleh dicapai', await p.evaluate(() => { const r = document.querySelector('.panel').getBoundingClientRect(), k = document.querySelector('[data-ok]').getBoundingClientRect(); return r.left > 400 && k.bottom <= innerHeight && PU.dunia.debug().cells.every(c => c.x < r.left && c.y > 0 && c.y < innerHeight); }));
    await p.setViewportSize({ width: 390, height: 844 }); await p.click('[data-ok]'); await sedia(p);
    cek('mentol kembali kepada Petunjuk pada pusingan baharu', await p.getAttribute('#petunjuk', 'aria-label') === 'Petunjuk');
    cek('regresi: tiada ralat konsol atau dialog', !ralat.length, ralat);
  } finally { await b.close(); }
}

const kerja = [['regresi', regresi], ['bunga', siri('bunga', 1366, 768, 1)], ['arca', siri('arca', 390, 844, 1)], ['kristal', siri('kristal', 390, 844, 2)], ['petunjuk', petunjukDanRosak], ['sentuh', sentuh]];
setTimeout(() => { console.log(`GAGAL  melebihi had masa ${HAD / 1000} s`); process.exit(1); }, HAD).unref();
await Promise.all(Array.from({ length: SELARI }, async () => {
  for (let k; (k = kerja.shift());) try { await k[1](); } catch (e) { cek(`${k[0]}: aliran tamat tanpa tersangkut`, false, e.message.slice(0, 300)); }
}));
console.log(`\n${lulus} lulus, ${gagal.length} gagal, ${Math.round((Date.now() - mula) / 1000)} s`);
process.exit(gagal.length ? 1 : 0);
