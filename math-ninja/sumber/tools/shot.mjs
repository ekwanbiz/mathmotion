// node tools/shot.mjs <laluan.html> <out.png> [w] [h] [js async, dijalankan sebelum gambar] — cetak ralat konsol
import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path';
const [,, page, out, w = 900, h = 560, js] = process.argv, root = path.resolve(import.meta.dirname, '..');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ executablePath: fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: +w, height: +h }, hasTouch: process.env.TOUCH === '1', isMobile: process.env.TOUCH === '1' });
p.on('console', m => ['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text()) && console.log('[' + m.type() + ']', m.text())); p.on('pageerror', e => console.log('[pageerror]', e.stack));
await p.goto(`http://localhost:${srv.address().port}/${page}`); await p.waitForFunction('window.READY===true', null, { timeout: 60000 }).catch(() => console.log('READY tidak ditetapkan'));
if (js) console.log(JSON.stringify(await p.evaluate(`(async()=>{${js}})()`)));
await p.screenshot({ path: out }); await b.close(); srv.close();
