// Pelayan fail tempatan untuk pembangunan: node tools/serve.mjs [port]
import http from 'node:http'; import { readFile } from 'node:fs/promises'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const T = { html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', woff2: 'font/woff2', png: 'image/png', json: 'application/json', svg: 'image/svg+xml' };
export function serve(port = 0) {
  return new Promise((ok) => { const s = http.createServer(async (q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = p.startsWith('/tmp/') ? path.normalize(p) : path.join(ROOT, path.normalize(p));
    try { const b = await readFile(f); r.writeHead(200, { 'content-type': (T[f.split('.').pop()] || 'application/octet-stream') + ';charset=utf-8', 'cache-control': 'no-store' }); r.end(b); } catch { r.writeHead(404); r.end(); }
  }).listen(port, '127.0.0.1', () => ok({ port: s.address().port, close: () => s.close() })); });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) serve(+process.argv[2] || 8080).then((s) => console.log('http://localhost:' + s.port));
