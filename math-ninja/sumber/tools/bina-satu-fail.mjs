// Bina seluruh game dalam satu fail HTML (JS, CSS dan fon terbenam).
// node tools/bina-satu-fail.mjs [fail-keluaran.html]   (esbuild dimuat turun sekali melalui npx)
import { execFileSync } from 'child_process'; import fs from 'fs'; import path from 'path';
const root = path.resolve(import.meta.dirname, '..'), out = path.resolve(process.argv[2] || 'game-8-math-ninja.html'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const js = execFileSync('npx', ['--yes', 'esbuild@0.28.2', 'js/main.js', '--bundle', '--format=iife', '--minify', '--charset=utf8', '--legal-comments=inline', '--target=es2022'], { cwd: root, maxBuffer: 1 << 26, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
const css = read('css/style.css').replace(/url\((fonts\/[\w.]+)\)/g, (_, f) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(root, 'css', f)).toString('base64')})`);
const ganti = (s, re, v) => { if (!re.test(s)) throw new Error('Tidak dijumpai dalam index.html: ' + re); return s.replace(re, () => v); };
let h = read('index.html');
h = ganti(h, /<link rel="preload"[^>]*>\n?/, '');
h = ganti(h, /<link rel="stylesheet"[^>]*>/, `<style>\n${css}</style>`);
h = ganti(h, /<script type="module" src="\.\/js\/main\.js"[^\n]*<\/script>/, `<script type="module">\n${js.replace(/<\/script/gi, '<\\/script')}</script>`);
fs.writeFileSync(out, h); console.log(out, (h.length / 1e6).toFixed(2) + ' MB');
