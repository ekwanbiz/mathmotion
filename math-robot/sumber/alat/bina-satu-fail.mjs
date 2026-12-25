// Gabungkan index.html, CSS, fon dan semua modul menjadi satu fail luar talian: hasil/math-robot.html
import { build } from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pilihan = {
  bundle: true, minify: true, write: false, logLevel: 'warning', target: ['es2020', 'chrome90', 'safari15'],
  loader: { '.woff2': 'dataurl', '.png': 'dataurl', '.svg': 'dataurl' },
};
const gabung = async (fail, lagi) => (await build({ ...pilihan, ...lagi, entryPoints: [path.join(akar, fail)] })).outputFiles[0].text;
const atribut = (tag, nama) => tag.match(new RegExp(`\\b${nama}\\s*=\\s*["']([^"']+)["']`, 'i'))?.[1];

let html = fs.readFileSync(path.join(akar, 'index.html'), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const js = [];
// Fungsi pengganti digunakan supaya corak $& dalam kod tidak ditafsir oleh replace.
for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
  const href = atribut(tag, 'href'), rel = atribut(tag, 'rel') || '';
  if (rel === 'stylesheet') {
    const css = (await gabung(href)).replace(/<\/style/gi, '<\\/style');
    html = html.replace(tag, () => `<style>${css}</style>`);
  } else if (/preload|preconnect|prefetch|manifest/.test(rel)) html = html.replace(tag, '');
  else if (href && !/^(data|https?):/.test(href)) {
    const jenis = { '.svg': 'image/svg+xml', '.png': 'image/png' }[path.extname(href)];
    html = html.replace(tag, () => tag.replace(href, () => `data:${jenis};base64,${fs.readFileSync(path.join(akar, href)).toString('base64')}`));
  }
}
for (const [tag] of html.matchAll(/<script\b[^>]*\bsrc\s*=[^>]*>\s*<\/script>/gi)) { js.push(atribut(tag, 'src')); html = html.replace(tag, ''); }
let kod = '';
for (const f of js) kod += `<script>${(await gabung(f, { format: 'iife', legalComments: 'none' })).replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--')}</script>\n`;
if (!/<\/body>/i.test(html)) throw new Error('index.html tiada </body>');
html = html.replace(/<\/body>/i, x => kod + x);
html = html.replace(/^(<!doctype html>)?/i, () => `<!DOCTYPE html>\n<!-- MATH ROBOT. Hak Cipta (c) 2026 Khairul Ikhwan Bin Idris. Semua hak terpelihara.\n     Termasuk Three.js (MIT, (c) pengarang three.js), fon Russo One dan Rubik (SIL OFL 1.1). -->`);

const luar = html.replace(/<script>[\s\S]*?<\/script>/g, '').match(/(?:src|href)=["'](?!data:|#)[^"']+|url\((?!["']?(?:data:|#))[^)]+/gi);
if (luar) console.log('AMARAN: masih merujuk fail luar:', luar);
fs.mkdirSync(path.join(akar, 'hasil'), { recursive: true });
fs.writeFileSync(path.join(akar, 'hasil/math-robot.html'), html);
console.log(`hasil/math-robot.html ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`);
