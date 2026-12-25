import esbuild from 'esbuild'; import fs from 'node:fs';
const r = await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2020', write: false, legalComments: 'inline' });
const f = (k, n, w) => `@font-face{font-family:${n};font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${k}/files/${k}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2')}`;
const font = [f('philosopher', 'Philosopher', 400), f('philosopher', 'Philosopher', 700), f('figtree', 'Figtree', 400), f('figtree', 'Figtree', 600), f('figtree', 'Figtree', 700)].join('\n');
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const html = fs.readFileSync('src/index.tpl.html', 'utf8').replace('/*FONT*/', () => font).replace('/*CSS*/', () => fs.readFileSync('src/style.css', 'utf8')).replace('/*JS*/', () => js);
fs.mkdirSync('dist', { recursive: true }); fs.writeFileSync('dist/pattern-universe.html', html);
console.log('dist/pattern-universe.html', Math.round(html.length / 1024) + ' KB');
