// Gabung src/ menjadi satu fail HTML. Guna: node tools/bina.mjs [keluar] [--tanpa=30-misi3,...]
import fs from 'node:fs'; import path from 'node:path';
const akar = path.resolve(import.meta.dirname, '..'), keluar = path.resolve(process.argv[2] || path.join(akar, 'dist/fraction-factory.html'));
const baca = a => fs.readdirSync(path.join(akar, 'src')).filter(f => f.endsWith(a)).sort().map(f => fs.readFileSync(path.join(akar, 'src', f), 'utf8')).join('\n');
const fon = (n, k, w) => `@font-face{font-family:'${k}';font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(akar, 'fonts', n)).toString('base64')}) format('woff2')}`;
const css = [fon('barlow-latin-500-normal.woff2', 'Barlow', 500), fon('barlow-latin-700-normal.woff2', 'Barlow', 700), fon('barlow-condensed-latin-700-normal.woff2', 'Barlow Condensed', 700), fon('saira-stencil-one-latin-400-normal.woff2', 'Saira Stencil One', 400)].join('\n') + '\n' + baca('.css');
let js = baca('.js').replace(/^if \(typeof module.*$/gm, '');
if (!js.includes('const Peta')) js = js.replace('window.KILANG =', "const Peta = { papar() { $('#kilang').textContent = 'Peta belum dibina'; } };\nwindow.KILANG =");
if (/<\/script/i.test(js)) throw new Error('</script dalam JS');
const fav = encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#FF7A1A"/><path d="M8 16h16" stroke="#17293B" stroke-width="3"/><path d="M16 5v7M12 20.500h8v3h-8v4h8" fill="none" stroke="#17293B" stroke-width="3"/></svg>');
fs.mkdirSync(path.dirname(keluar), { recursive: true });
fs.writeFileSync(keluar, `<!DOCTYPE html>
<html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Fraction Factory – Kilang Pecahan</title>
<meta name="claude:search" content="Permainan simulasi kilang untuk belajar pecahan dalam Bahasa Melayu. Pemain mengendalikan lima mesin dengan menyeret sukatan, menyusun bahan, memotong, mengasing dan mengira pecahan untuk memenuhi pesanan. Ilustrasi kilang ceria oren, kuning dan biru. Fraction game, factory simulator.">
<meta name="description" content="Urus kilang futuristik dengan pecahan: sukat, gabung, pisah, periksa dan hasilkan produk.">
<meta name="theme-color" content="#FF7A1A"><link rel="icon" href="data:image/svg+xml,${fav}">
<style>
${css}
</style></head><body>
<div class="skrin" id="kilang"></div><div class="skrin" id="misi" hidden></div>
<noscript>Permainan ini memerlukan JavaScript.</noscript>
<script>
(() => {
'use strict';
${js}
})();
</script></body></html>
`);
console.log(keluar, (fs.statSync(keluar).size / 1024 | 0) + ' KB');
