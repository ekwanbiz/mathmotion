// node tools/seq.mjs <w> <h> <fail.js> : skrip boleh panggil await snap('nama')
import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path';
const [,, w, h, file] = process.argv, root = path.resolve(import.meta.dirname, '..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0]); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const t = +w < 900, p = await b.newPage({ viewport: { width: +w, height: +h }, hasTouch: t, isMobile: t }); p.on('console', m => /error/.test(m.type()) && !/404/.test(m.text()) && console.log('[ralat]', m.text())); p.on('pageerror', e => console.log('[pageerror]', e.stack));
await p.exposeFunction('_snap', async n => { await p.screenshot({ path: `/tmp/s_${n}.png` }); });
await p.goto(`http://localhost:${srv.address().port}/index.html`); await p.waitForFunction('window.READY===true', null, { timeout: 90000 });
console.log(JSON.stringify(await p.evaluate(`(async()=>{window.__manual=1;const g=__game;const snap=async n=>{g.render();await _snap(n)};await new Promise(r=>{const s=document.createElement('script');s.src='/tests/bot.js';s.onload=r;document.head.append(s)});const bot=makeBot(g);${fs.readFileSync(file, 'utf8')}})()`), null, 1)); await b.close(); srv.close();
