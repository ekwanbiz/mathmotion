// Gabungkan game menjadi satu fail HTML: node tools/satu-fail.mjs [fail-keluaran.html]
// Perlu esbuild: npm i --no-save esbuild
import { build } from 'esbuild'; import { readFile, writeFile } from 'node:fs/promises'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), out = process.argv[2] || 'game-10-math-explorer-lost-world.html', read = (f) => readFile(path.join(root, f), 'utf8');
const js = (await build({ entryPoints: [path.join(root, 'js/main.js')], bundle: true, format: 'iife', minify: true, charset: 'utf8', legalComments: 'inline', write: false, alias: { three: path.join(root, 'vendor/three.module.min.js') } })).outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
let html = await read('index.html');
for (const [, f] of [...html.matchAll(/url\((vendor\/fonts\/[^)]+)\)/g)]) { const b = (await readFile(path.join(root, f))).toString('base64'); html = html.replace(f, () => 'data:font/woff2;base64,' + b); }
for (const [tag, f] of [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)]) { const css = await read(f); html = html.replace(tag, () => `<style>\n${css}</style>`); }
html = html.replace(/<script type="importmap">.*?<\/script>\n?/s, '').replace(/<script type="module" src="js\/main\.js"><\/script>/, () => `<script>\n${js}</script>`);
if (/(src|href)="(js|css|vendor)\//.test(html) || html.includes('url(vendor')) throw new Error('Masih ada rujukan ke fail luar');
await writeFile(out, html); console.log(out, Math.round(html.length / 1024) + ' KB');
