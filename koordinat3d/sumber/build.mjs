// Gabung src/ menjadi SATU fail HTML: dist/coordinate-world.html
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const common = { bundle: true, minify: true, write: false, target: ['es2020', 'safari15'], loader: { '.woff2': 'dataurl' }, legalComments: 'inline' };
const js = await build({ ...common, entryPoints: ['src/main.js'], format: 'iife' });
const css = await build({ ...common, entryPoints: ['src/gaya.css'] });
const html = readFileSync('src/index.html', 'utf8')
  .replace('<!--GAYA-->', () => `<style>${css.outputFiles[0].text}</style>`)
  .replace('<!--SKRIP-->', () => `<script>${js.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script>`);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/coordinate-world.html', html);
console.log('dist/coordinate-world.html', (html.length / 1024).toFixed(0) + ' KB');
