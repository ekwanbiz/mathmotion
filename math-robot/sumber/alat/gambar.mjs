import { pelayan } from './pelayan.mjs'; import { buka } from './pelayar.mjs';
const [, , hal, keluar, w = 1000, h = 640] = process.argv;
const s = await pelayan(), b = await buka(); let kod = 0;
try {
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  p.on('console', m => ['error', 'warning'].includes(m.type()) && console.log(m.type(), m.text().slice(0, 300)));
  p.on('pageerror', e => { console.log('RALAT', e.stack?.slice(0, 600)); kod = 1; });
  await p.goto(s.url + hal);
  await p.waitForFunction('window.sedia===true', null, { timeout: 60000 }).catch(() => { console.log('tiada window.sedia'); kod = 1; });
  await p.screenshot({ path: keluar, timeout: 60000 });
} finally { await b.close(); s.tutup(); }
process.exit(kod);
