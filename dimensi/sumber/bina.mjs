/* Bina satu fail HTML: node bina.mjs [keluaran] */
import { build } from 'esbuild'; import fs from 'fs';
const F = new URL('../../teras/fonts/', import.meta.url).pathname, b64 = f => 'data:font/woff2;base64,' + fs.readFileSync(F + f).toString('base64');
const r = await build({ entryPoints: ['src/app.js'], bundle: true, minify: true, format: 'esm', target: 'es2020', write: false, legalComments: 'none' });
const css = (await build({ stdin: { contents: fs.readFileSync('src/gaya.css', 'utf8'), loader: 'css' }, minify: true, write: false })).outputFiles[0].text.replace('__F500__', b64('space-grotesk-latin-500-normal.woff2')).replace('__F700__', b64('space-grotesk-latin-700-normal.woff2'));
const js = '/* MATH DIMENSION (TerokaMath). Termasuk Three.js r170, lesen MIT (c) 2010-2024 three.js authors. Kod sumber: dimensi/src */\n' + r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
const h = fs.readFileSync('src/templat.html', 'utf8').replace('__CSS__', () => css).replace('__JS__', () => js), o = process.argv[2] || 'keluar/index.html'; fs.mkdirSync(o.replace(/[^/]*$/, ''), { recursive: true }); fs.writeFileSync(o, h); console.log(o, Math.round(h.length / 1024) + ' KB');
