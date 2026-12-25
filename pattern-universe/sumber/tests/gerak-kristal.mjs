// Ujian gerakan jari: Laluan Kristal, stesen taman dan pengendali penunjuk bersama (src/world.js).
// Jalankan: node tests/gerak-kristal.mjs [laluan/fail.html]. Masa bingkai dikawal ujian, jadi keputusan tidak bergantung pada laju komputer.
import { chromium } from 'playwright';
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';

const exe = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', BIASA = fileURLToPath(new URL('../dist/pattern-universe.html', import.meta.url));

/** Dalam halaman: jam bingkai maya (G.dt), benih tetap, dan kedudukan kristal yang benar-benar dilukis (G.gems, piksel). */
function pasang() {
  let s = 7; Math.random = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; Date.now = () => 1.7e12;
  const G = window.G = { dt: 1000 / 60, now: 1000, pre: null, post: null, gems: [], frames: 0 }, R = window.requestAnimationFrame.bind(window); let q = [], on = false;
  window.requestAnimationFrame = f => { q.push(f); if (!on) { on = true; R(() => { on = false; const L = q; q = []; G.now += G.dt; G.pre?.(); G.gems = []; for (const g of L) g(G.now); G.frames++; G.post?.(); }); } return q.length; };
  const P = WebGL2RenderingContext.prototype, nama = new WeakMap(), nilai = new WeakMap(); let cur;
  const bal = (k, f) => { const o = P[k]; P[k] = function (...a) { return f.call(this, o, a); }; };
  bal('getUniformLocation', function (o, a) { const l = o.apply(this, a); if (l) nama.set(l, a[1]); return l; });
  bal('useProgram', function (o, a) { cur = a[0]; if (cur && !nilai.has(cur)) nilai.set(cur, {}); return o.apply(this, a); });
  bal('uniformMatrix4fv', function (o, a) { if (a[0] && cur) nilai.get(cur)[nama.get(a[0])] = Array.from(a[2]); return o.apply(this, a); });
  bal('uniform1f', function (o, a) { if (a[0] && cur) nilai.get(cur)[nama.get(a[0])] = a[1]; return o.apply(this, a); });
  const kali = (A, v) => [0, 1, 2, 3].map(i => A[i] * v[0] + A[i + 4] * v[1] + A[i + 8] * v[2] + A[i + 12] * v[3]);
  for (const k of ['drawElements', 'drawArrays']) bal(k, function (o, a) { const n = cur && nilai.get(cur), m = n?.modelMatrix; if (m && n.uGrey !== undefined) { const c = kali(n.projectionMatrix, kali(n.viewMatrix, [m[12], m[13], m[14], 1])); G.gems.push({ x: (c[0] / c[3] * .5 + .5) * innerWidth, y: (.5 - c[1] / c[3] * .5) * innerHeight }); } return o.apply(this, a); });
}

export async function bukaGerak({ html = BIASA, url, w = 390, h = 844 } = {}) {
  const b = await chromium.launch({ executablePath: fs.existsSync(exe) ? exe : undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true }); await c.addInitScript(pasang);
  const p = await c.newPage(), ralat = []; p.on('pageerror', e => ralat.push(e.message)); await p.goto(url || pathToFileURL(html) + '#uji');
  const f = url ? await (async () => { for (;;) { const x = p.frames().find(x => x !== p.mainFrame()); if (x) return x; await p.waitForTimeout(50); } })() : p;
  await f.waitForSelector('#masuk'); const cdp = await c.newCDPSession(p);
  const T = (type, ...t) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: t.map(q => ({ x: q.x, y: q.y, id: q.id ?? 1 })) });
  return { b, c, p, f, T, ralat };
}
const sedia = async f => { await f.evaluate(() => { G.dt = 100; }); await f.waitForFunction('PU.dunia.debug().ready', null, { timeout: 30000 }); await f.evaluate(() => { G.dt = 1000 / 60; }); };
const masuk = async f => { await f.evaluate(() => document.querySelector('#masuk').click()); await f.waitForSelector('.stesen'); await sedia(f); };
const mula = async (f, l) => { await f.evaluate(l => { document.querySelector('#keluar')?.click(); document.querySelector('.stesen[data-t=kristal]').click(); document.querySelector(`[data-l="${l}"]`).click(); }, l); await sedia(f); };
const tuju = f => f.evaluate(() => { const d = PU.dunia.debug(), z = d.sockets[0], s = z && PU.main.p.seq[z.idx], e = t => ['shape', 'color', 'size'].every(a => t.crystal[a] === s[a]); return { z, n: d.sockets.length, ok: z && d.tray.find(t => !t.used && e(t)), no: z && d.tray.find(t => !t.used && !e(t)) }; });
const kosong = f => f.evaluate(() => PU.dunia.debug().sockets.length);
const garis = (a, z, n, lengkung = 0) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / n; return { x: a.x + (z.x - a.x) * t + Math.sin(t * Math.PI) * lengkung, y: a.y + (z.y - a.y) * t }; });
const seret = async (T, a, z, { n = 8, lengkung = 0, tekan = 0, p } = {}) => { await T('touchStart', a); if (tekan) await p.waitForTimeout(tekan); for (const q of garis(a, z, n, lengkung)) await T('touchMove', q); await T('touchEnd'); };
const geser = (q, x, y) => ({ x: q.x + x, y: q.y + y });

/** Jari sebenar pada semua tahap dan saiz telefon. */
async function mainBiasa({ buka, cek }) {
  const { b, p, T, ralat } = await buka(); const gaya = [['tersasar 15 px', { d: [11, 10] }], ['jentik pantas', { n: 1 }], ['melengkung', { lengkung: 60, n: 12 }], ['tekan lama dahulu', { tekan: 650 }], ['lepas tersasar 20 px', { e: [-14, 14] }], ['perlahan', { n: 40 }]];
  try {
    await masuk(p); let g = 0;
    for (const [w, h] of [[390, 844], [390, 664], [360, 640], [412, 915]]) {
      await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(150); const gagal = [];
      for (const l of [1, 2, 3]) {
        await mula(p, l);
        for (let q; (q = await tuju(p)).n;) { const [nama, o] = gaya[g++ % gaya.length]; await seret(T, geser(q.ok, ...(o.d || [0, 0])), geser(q.z, ...(o.e || [0, 0])), { ...o, p }); if (await kosong(p) !== q.n - 1) { gagal.push(`tahap ${l} ${nama}`); break; } }
      }
      cek(`${w}x${h}: kristal boleh diletak dengan jari yang tidak tepat, tahap 1 hingga 3`, !gagal.length, gagal);
    }
    cek('tiada ralat semasa bermain', !ralat.length, ralat);
  } finally { await b.close(); }
}

async function ketikDanGanggu({ buka, cek }) {
  const { b, p, T } = await buka();
  try {
    await masuk(p); const goyang = async (a, j) => { await T('touchStart', a); if (j) await T('touchMove', geser(a, j, 0)); await T('touchEnd'); };
    for (const [nama, x, y] of [['kristal', 12, 0], ['batu', 0, 12]]) { await mula(p, 1); const q = await tuju(p); await goyang(q.ok, x); await goyang(q.z, y); cek(`ketik kristal kemudian batu: jari bergoyang 12 px pada ${nama} masih diterima`, await kosong(p) === q.n - 1); }
    await mula(p, 1); let q = await tuju(p); const ibu = { x: 8, y: 500, id: 5 };
    await T('touchStart', ibu); await T('touchStart', ibu, { ...q.ok, id: 6 }); for (const z of garis(q.ok, q.z, 8)) await T('touchMove', ibu, { ...z, id: 6 }); await T('touchEnd', ibu); await T('touchEnd');
    cek('ibu jari berehat di tepi skrin: jari lain masih boleh menyeret kristal', await kosong(p) === q.n - 1);
    await mula(p, 1); q = await tuju(p); await T('touchStart', q.ok); await T('touchMove', geser(q.ok, 0, -60)); await T('touchStart', geser(q.ok, 0, -60), { x: 20, y: 300, id: 9 }); for (const z of garis(geser(q.ok, 0, -60), q.z, 6)) await T('touchMove', z, { x: 20, y: 300, id: 9 }); await T('touchEnd', { x: 20, y: 300, id: 9 }); await T('touchEnd');
    cek('jari kedua menyentuh semasa menyeret: seretan tidak terganggu', await kosong(p) === q.n - 1);
    await mula(p, 1); q = await tuju(p); await T('touchStart', q.ok); await T('touchMove', geser(q.ok, 0, -60)); await T('touchCancel'); await seret(T, q.ok, q.z);
    cek('sentuhan dibatalkan oleh telefon: seretan seterusnya berjalan', await kosong(p) === q.n - 1);
    await mula(p, 2); q = await tuju(p); await seret(T, q.no, q.z); await seret(T, q.ok, q.z);
    cek('selepas jawapan salah: terus boleh cuba lagi tanpa menunggu', await kosong(p) === q.n - 1);
    await mula(p, 1); q = await tuju(p); await p.evaluate(({ x, y }) => document.querySelector('#dunia').dispatchEvent(new PointerEvent('pointerdown', { pointerId: 77, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y, bubbles: true, cancelable: true })), q.ok); await seret(T, q.ok, q.z);
    cek('isyarat angkat jari hilang: permainan tidak tersekat', await kosong(p) === q.n - 1);
  } finally { await b.close(); }
}

/** Kristal yang dilukis berbanding jari, dan papan yang bergerak sendiri. */
async function gerakan({ buka, cek }) {
  const { b, p } = await buka();
  try {
    await masuk(p);
    for (const fps of [60, 30]) {
      await mula(p, 1);
      const lewat = await p.evaluate(fps => new Promise(siap => {
        const c = document.querySelector('#dunia'), k = PU.dunia.debug().tray[0], asal = G.gems.map(g => ({ ...g })), dt = 1000 / fps; let x = k.x, y = k.y, n = 0, maks = 0; G.dt = dt;
        const hantar = t => c.dispatchEvent(new PointerEvent(t, { pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y, bubbles: true, cancelable: true })); hantar('pointerdown');
        G.pre = () => { n++; x += 900 * dt / 1000; y = Math.max(k.y - 150, y - 900 * dt / 1000); hantar('pointermove'); };
        G.post = () => { const j = g => Math.min(...asal.map(a => Math.hypot(a.x - g.x, a.y - g.y))), g = G.gems.reduce((a, b) => j(b) > j(a) ? b : a); if (n * dt > 140) maks = Math.max(maks, Math.abs(x - g.x)); if (x > innerWidth - 50) { G.pre = G.post = null; hantar('pointercancel'); G.dt = 1000 / 60; siap(Math.round(maks)); } };
      }), fps);
      cek(`${fps} fps: kristal melekat pada jari (tertinggal paling banyak 12 px pada 900 px/s)`, lewat <= 12, `${lewat} px`);
    }
    for (const [w, h] of [[390, 844], [390, 664], [360, 640]]) {
      await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(150); let maks = 0;
      for (const l of [2, 3]) {
        await mula(p, l); const L = () => p.evaluate(() => PU.dunia.debug().items.map(i => [i.x, i.y])), a = await L();
        for (let i = 0; i < 2; i++) { await p.evaluate(() => { const m = document.querySelector('#petunjuk'); m.disabled = false; m.click(); }); await p.waitForTimeout(60); (await L()).forEach((z, j) => { maks = Math.max(maks, Math.hypot(z[0] - a[j][0], z[1] - a[j][1])); }); }
      }
      cek(`${w}x${h}: papan tidak melompat apabila petunjuk muncul`, maks <= 2, `${Math.round(maks)} px`);
    }
  } finally { await b.close(); }
}

async function kualiti({ buka, cek }) {
  const { b, p } = await buka();
  try {
    await p.evaluate(() => { G.dt = 1000 / 30; }); const w0 = await p.evaluate(() => document.querySelector('#dunia').width), f0 = await p.evaluate(() => G.frames);
    await p.waitForFunction(n => G.frames > n, f0 + 330, { timeout: 60000 }); const w1 = await p.evaluate(() => document.querySelector('#dunia').width);
    cek('30 fps stabil (mod jimat kuasa iPhone): gambar tidak menjadi kabur', w1 >= w0 * .95, `lebar kanvas ${w0} jadi ${w1} px`);
  } finally { await b.close(); }
}

async function taman({ buka, cek }) {
  const { b, p, T } = await buka({ w: 390, h: 664 });
  try {
    await masuk(p); const buka1 = async (x, y, gx = 0) => { await T('touchStart', { x, y }); if (gx) await T('touchMove', { x: x + gx, y: y + 5 }); await T('touchEnd'); await p.waitForTimeout(120); return p.evaluate(() => { const t = document.querySelector('.tahap') && document.querySelector('.panel h2').textContent; document.querySelector('[data-x]')?.click(); return t; }); };
    const NAMA = { kristal: 'Laluan Kristal', bunga: 'Bunga Berkembang', arca: 'Arca Berputar' };
    for (const [w, h] of [[390, 844], [390, 664], [360, 640], [412, 915]]) {
      await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(250); const silap = [];
      for (const t in NAMA) {
        const r = await p.evaluate(t => { const s = PU.dunia.stationPoints()[t], e = document.querySelector(`.stesen[data-t=${t}]`).getBoundingClientRect(); return { x: s.x, y: s.y, lx: e.x + e.width / 2, ly: e.y + e.height / 2, lw: e.width }; }, t);
        for (const [n, x, y, g] of [['label', r.lx, r.ly, 9], ['hujung label', r.lx - r.lw * .42, r.ly, 0], ['objek', r.x, r.y, 9], ['objek tersasar', r.x + 18, r.y - 12, 0]]) { const j = await buka1(x, y, g); if (j !== NAMA[t]) silap.push(`${t} ${n}: ${j}`); }
      }
      cek(`taman ${w}x${h}: tiga stesen dan labelnya boleh diketik`, !silap.length, silap);
    }
    // batu dan kristal di hujung laluan, seperti yang kelihatan pada skrin 390x664
    await p.setViewportSize({ width: 390, height: 664 }); await p.waitForTimeout(250); const mati = [];
    for (const [n, x, y] of [['bola kuning kiri', 107, 442], ['kubus cyan kanan', 287, 550], ['bola ungu depan', 245, 592]]) if (await buka1(x, y) !== NAMA.kristal) mati.push(n);
    cek('taman 390x664: semua kristal di laluan membuka Laluan Kristal', !mati.length, mati);
  } finally { await b.close(); }
}

async function bingkai({ buka, cek, html }) {
  const S = [], hidang = (port, isi) => new Promise(r => { const s = http.createServer((q, a) => { a.setHeader('content-type', 'text/html; charset=utf-8'); a.end(isi()); }); S.push(s); s.listen(port, '127.0.0.1', r); });
  await hidang(4611, () => fs.readFileSync(html)); await hidang(4610, () => '<!DOCTYPE html><meta name=viewport content="width=device-width"><body style="margin:0;height:2400px"><iframe sandbox="allow-scripts" style="border:0;width:100%;height:700px;margin-top:60px" src="http://127.0.0.1:4611/#uji"></iframe>');
  const { b, p, f, T } = await buka({ url: 'http://127.0.0.1:4610/' });
  try {
    await masuk(f); await mula(f, 1); const q = await tuju(f), t = z => geser(z, 0, 60); await seret(T, t(q.ok), t(q.z), { n: 14 });
    cek('dalam iframe asal lain: kristal boleh diseret', await kosong(f) === q.n - 1); cek('dalam iframe: halaman luar tidak ikut bergulung', await p.evaluate(() => scrollY) === 0);
  } finally { await b.close(); S.forEach(s => s.close()); }
}

export async function uji({ buka = bukaGerak, cek, html = BIASA }) {
  const k = [mainBiasa, ketikDanGanggu, gerakan, taman, kualiti, bingkai], B = o => buka({ html, ...o });
  await Promise.all([0, 1].map(async () => { for (let f; (f = k.shift());) try { await f({ buka: B, cek, html }); } catch (e) { cek(`${f.name}: ujian tamat tanpa tersangkut`, false, e.message.slice(0, 300)); } }));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  let lulus = 0, gagal = 0; const t = Date.now();
  await uji({ html: path.resolve(process.argv[2] || BIASA), cek: (n, ok, i = '') => { ok ? lulus++ : gagal++; console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${n}${ok || i === '' ? '' : `  [${typeof i === 'string' ? i : JSON.stringify(i)}]`}`); } });
  console.log(`\n${lulus} lulus, ${gagal} gagal, ${Math.round((Date.now() - t) / 1000)} s`); process.exit(gagal ? 1 : 0);
}
