// Ujian dalam enjin Safari (WebKitGTK) melalui WebDriver. Perlu: webkit2gtk-driver dan xvfb.
// xvfb-run -a node tests/webkit.mjs
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { MISI } from '../src/misi.js';

const PORT = 4500 + process.pid % 400;
const pemandu = spawn('WebKitWebDriver', [`--port=${PORT}`], { stdio: 'ignore' });
const hantar = async (cara, laluan, badan) => {
  const r = await fetch(`http://127.0.0.1:${PORT}${laluan}`, { method: cara, body: badan && JSON.stringify(badan) });
  const { value } = await r.json();
  if (value?.error) throw new Error(`${value.error}: ${value.message}`);
  return value;
};
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
let sesi;
try {
  await tidur(700);
  sesi = '/session/' + (await hantar('POST', '/session', { capabilities: { alwaysMatch: { 'webkitgtk:browserOptions': { binary: '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args: ['--automation'] } } } })).sessionId;
  const js = (skrip, ...args) => hantar('POST', `${sesi}/execute/sync`, { script: skrip, args });
  const k = () => js('return __cw.permainan.keadaan()');
  const tunggu = async (syarat, nama) => { for (let i = 0; i < 300; i++) { const s = await k(); if (syarat(s)) return s; await tidur(40); } throw new Error('tamat masa: ' + nama + ' ' + JSON.stringify(await k())); };
  const gambar = async (n) => { mkdirSync('shots', { recursive: true }); writeFileSync(`shots/${n}.png`, Buffer.from(await hantar('GET', `${sesi}/screenshot`), 'base64')); };
  const tikus = (...t) => hantar('POST', `${sesi}/actions`, { actions: [{ type: 'pointer', id: 'm', parameters: { pointerType: 'mouse' }, actions: t }] });
  const ke = ([x, y]) => ({ type: 'pointerMove', duration: 0, x: Math.round(x), y: Math.round(y) }), turun = { type: 'pointerDown', button: 0 }, naik = { type: 'pointerUp', button: 0 };
  const tekan = (t) => tikus(ke(t), turun, naik);
  const klik = async (s) => {
    await tidur(60);
    const t = await js(`const e=[...document.querySelectorAll(arguments[0])].find(e=>e.offsetParent&&!e.disabled);if(!e)return null;e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]`, s);
    assert.ok(t, 'butang tiada: ' + s); await tekan(t);
  };
  const titik = (p) => js('const s=__cw.dunia.koordinatKeSkrin(arguments[0],arguments[1]);return [s.px,s.py]', p.x, p.y);

  await hantar('POST', `${sesi}/window/rect`, { width: 430, height: 900 });
  await hantar('POST', `${sesi}/url`, { url: 'file://' + fileURLToPath(new URL('../dist/coordinate-world.html', import.meta.url)) });
  for (let i = 0; i < 100 && !(await js('return Boolean(window.__cw)')); i++) await tidur(100);
  console.log(await js('return navigator.userAgent'), await js('return [innerWidth, innerHeight]'));
  await js(`window.__ralat=[];addEventListener('error',e=>__ralat.push(e.message));addEventListener('unhandledrejection',e=>__ralat.push(String(e.reason)));
    localStorage.coordinateWorld=JSON.stringify({versi:1,xp:0,misi:Object.fromEntries(arguments[0].map(i=>[i,{bintang:1}])),bunyi:true,tutorial:true})`, MISI.map((m) => m.id));
  await hantar('POST', `${sesi}/refresh`, {});
  for (let i = 0; i < 100 && !(await js('return Boolean(window.__cw)')); i++) await tidur(100);
  await js(`window.__ralat=[];addEventListener('error',e=>__ralat.push(e.message));addEventListener('unhandledrejection',e=>__ralat.push(String(e.reason)))`);
  await tidur(700); await gambar('wk-menu');

  const buka = async (id) => { const m = MISI.find((m) => m.id === id); await klik(`[data-zon="${m.zon}"]`); await tidur(150); await klik(`[data-misi="${id}"]`); await tunggu((s) => s.misi?.id === id, id); await tidur(900); return m; };
  const tamat = async (id) => { const s = await tunggu((s) => s.skrin === 'tamat', id); assert.ok(s.keputusan.berjaya); console.log('lulus', id, s.keputusan.bintang + ' bintang'); await tidur(700); await gambar('wk-' + id); await klik('[data-panel="tamat"] [data-klik="keMenu"]'); await tunggu((s) => s.skrin === 'menu', 'menu'); await tidur(300); };

  let m = await buka('g1');
  await tekan(await titik(m.sasaran[0])); await gambar('wk-pilih'); await klik('[data-klik="pergi"]'); await tunggu((s) => !s.sibuk, 'pergi'); await klik('[data-klik="imbas"]'); await tamat('g1');
  m = await buka('g6');
  for (const s of (await k()).suar) {
    const a = await js('const r=document.querySelector(arguments[0]).getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]', `[data-suar="${s.id}"]`), t = await titik(s);
    await tikus(ke(a), turun, ke([a[0], a[1] - 30]), ke([t[0], t[1] + 40]), ke([t[0], t[1] + 56]), naik); await tidur(250);
  }
  await tamat('g6');
  m = await buka('b1');
  for (const t of m.graf.titik) { await tekan(await titik(t)); await klik('[data-klik="pergi"]'); await tunggu((s) => !s.sibuk, 'plot'); }
  await tidur(700);
  const s = []; for (const t of [...m.graf.titik, m.graf.titik[0]]) s.push(await titik(t));
  await tikus(ke(s[0]), turun, ...s.slice(1).flatMap((q, i) => [1, 2, 3, 4, 5, 6].map((j) => ke([0, 1].map((n) => s[i][n] + (q[n] - s[i][n]) * j / 6)))), naik); await tamat('b1');
  m = await buka('d8');
  for (const [i, { a, b }] of m.soalan.entries()) { await tunggu((s) => s.jarak.nombor === i + 1 && !s.sibuk, 'soalan'); await tidur(300); for (const t of ['akar', ...String((a.x - b.x) ** 2 + (a.y - b.y) ** 2)]) await klik(`[data-taip="${t}"]`); await klik('[data-klik="hantar"]'); }
  await tamat('d8');
  m = await buka('p1');
  for (const [i, r] of m.pusingan.entries()) { await tunggu((s) => s.portal.nombor === i + 1 && !s.sibuk, 'pusingan'); await tidur(700); await tekan(await titik(r.jawapan)); await klik('[data-klik="pergi"]'); }
  await tamat('p1');
  assert.deepEqual(await js('return __ralat'), []);
  console.log('WebKit: semua jenis misi berfungsi, tiada ralat');
} finally {
  if (sesi) await hantar('DELETE', sesi).catch(() => {});
  pemandu.kill();
}
