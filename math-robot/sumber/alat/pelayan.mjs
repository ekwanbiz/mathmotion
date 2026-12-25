// Pelayan fail statik kecil untuk ujian.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const J = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
export function pelayan(port = 0) {
  return new Promise(ok => {
    const s = http.createServer((q, r) => {
      const f = path.join(akar, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
      if (!f.startsWith(akar) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'content-type': J[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(r);
    }).listen(port, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${s.address().port}/`, tutup: () => s.close() }));
  });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) pelayan(+process.argv[2] || 8080).then(s => console.log(s.url));
