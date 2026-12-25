// Main misi penuh pada enjin WebKit (WebKitGTK) melalui WebDriver. Guna: node tests/webkit.e2e.mjs <misi> [mouse|touch]
// Perlu: apt-get install webkit2gtk-driver xvfb
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { PENUH } from './bantu.mjs';
const id = +process.argv[2], jenis = process.argv[3] || 'mouse', port = 4600 + id + (jenis === 'touch' ? 10 : 0), z = ms => new Promise(r => setTimeout(r, ms));
const { main } = await import(`./misi${id}.e2e.mjs`), MB = fs.globSync('/usr/lib/*/webkit2gtk-4.1/MiniBrowser')[0];
const drv = spawn('xvfb-run', ['-a', '-s', '-screen 0 1280x1000x24', 'WebKitWebDriver', '--port=' + port], { env: { ...process.env, WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS: '1', LIBGL_ALWAYS_SOFTWARE: '1' }, detached: true, stdio: 'ignore' });
const q = async (m, p, b) => { const r = await (await fetch(`http://127.0.0.1:${port}${p}`, { method: m, body: b ? JSON.stringify(b) : undefined })).json(); if (r.value?.error) throw Error(r.value.error + ': ' + String(r.value.message).slice(0, 300)); return r.value; };
let S, tikus = [0, 0];
const ev = (f, ...a) => q('POST', S + '/execute/sync', { script: `return (${f})(...arguments)`, args: a });
const act = a => q('POST', S + '/actions', { actions: [{ type: 'pointer', id: 'p' + jenis, parameters: { pointerType: jenis }, actions: a }] });
const mv = (x, y, t = 0) => ({ type: 'pointerMove', duration: t, x: Math.round(x), y: Math.round(y), origin: 'viewport' }), dn = { type: 'pointerDown', button: 0 }, up = { type: 'pointerUp', button: 0 };
const sampai = async (f, had = 15000, apa = '') => { const t = Date.now(); for (;;) { const v = await f(); if (v) return v; if (Date.now() - t > had) throw Error('tamat masa: ' + apa); await z(60); } };
// rantai: [selector|nombor...]; fungsi dalam halaman untuk mendapatkan senarai elemen
const CARI = `const cari = r => { let s = [document]; for (const x of r) { if (typeof x === 'number') s = [s.at(x)].filter(Boolean); else { const v = x.endsWith(':visible'), c = v ? x.slice(0, -8) : x; s = s.flatMap(e => [...e.querySelectorAll(c)]); if (v) s = s.filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'); } } return s; };`;
const dlm = (r, badan, ...a) => q('POST', S + '/execute/sync', { script: `${CARI} const s = cari(arguments[0]), e = s[0], a = arguments[1]; ${badan}`, args: [r, a] });
const lok = r => ({
  locator: s => lok([...r, s]), nth: i => lok([...r, i]), first: () => lok([...r, 0]), last: () => lok([...r, -1]),
  count: () => dlm(r, 'return s.length'), getAttribute: n => dlm(r, 'return e.getAttribute(a[0])', n), textContent: () => dlm(r, 'return e.textContent'), isVisible: () => dlm(r, 'return !!e && e.getClientRects().length > 0'),
  boundingBox: () => dlm(r, 'if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, width: b.width, height: b.height }'), evaluate: f => dlm(r, `return (${f})(e)`),
  // klik sebenar: tunggu elemen kelihatan, aktif, diam dan tidak ditutupi
  async click() { let p = ''; const t = await sampai(async () => { const v = await dlm(r, `if (!e || e.disabled || document.getAnimations().some(m => m.playState === 'running' && m.effect.getComputedTiming().endTime !== Infinity && m.effect.target?.contains(e))) return null; const b = e.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2, h = document.elementFromPoint(x, y); return b.width && h && e.contains(h) && !e.closest('[inert]') ? [x, y] : null`), k = JSON.stringify(v), ok = v && k === p; p = k; return ok ? v : null; }, 10000, 'klik ' + r.join(' > ')); await act([mv(...t), dn, up]); },
});
const page = {
  evaluate: ev, locator: s => lok([s]), click: s => lok([s, 0]).click(), textContent: s => lok([s]).textContent(), waitForTimeout: z,
  $eval: (s, f) => ev(`(s) => (${f})(document.querySelector(s))`, s), $$eval: (s, f) => ev(`(s) => (${f})([...document.querySelectorAll(s)])`, s),
  waitForFunction: (f, a, o = {}) => sampai(() => ev(`(...a) => !!(${f})(...a)`, a ?? null), o.timeout || 15000, String(f).slice(0, 120)), waitForSelector: s => sampai(() => lok([s]).count(), 15000, s),
  mouse: { async move(x, y, { steps = 1 } = {}) { if (jenis === 'touch' && steps === 6) y += 34; const [a, b] = tikus, l = []; for (let i = 1; i <= steps; i++) l.push(mv(a + (x - a) * i / steps, b + (y - b) * i / steps, steps > 1 ? 16 : 0)); await act(l); tikus = [x, y]; }, down: () => act([dn]), up: () => act([up]) },
};
try {
  await sampai(() => q('GET', '/status').catch(() => 0), 10000, 'pemandu');
  S = '/session/' + (await q('POST', '/session', { capabilities: { alwaysMatch: { 'webkitgtk:browserOptions': { binary: MB, args: ['--automation'] } } } })).sessionId;
  await q('POST', S + '/window/rect', { width: 400, height: 800 });
  await q('POST', S + '/url', { url: 'file://' + path.join(import.meta.dirname, '../dist/fraction-factory.html') });
  await ev(p => localStorage.setItem('kilang-pecahan-v1', JSON.stringify(p)), PENUH); await q('POST', S + '/refresh', {});
  await ev(() => { window.E = []; window.P = {}; addEventListener('error', e => E.push(e.message)); addEventListener('unhandledrejection', e => E.push(String(e.reason))); addEventListener('pointerdown', e => P[e.pointerType] = (P[e.pointerType] || 0) + 1, true); });
  for (const t of [1, 2, 3]) {
    await ev((i, t) => { KILANG.App.benih = 90 + t; KILANG.App.mulaMisi(i, t); }, id, t); await z(300);
    await main(page, { tahap: t, sentuh: false }); await z(200);
    const r = await ev(() => ({ teks: document.querySelector('.dlg-tamat').innerText.match(/\d+ kesilapan/)[0], E, P })); console.log(`WebKit ${jenis} misi ${id} tahap ${t}: tamat, ${r.teks}`, r.P, r.E); if (r.E.length) process.exitCode = 1;
    await lok(['.dlg-tamat .btn', 0]).click(); await sampai(() => lok(['#kilang']).isVisible(), 5000, 'kembali ke kilang');
  }
} catch (e) { process.exitCode = 1; console.log(`GAGAL misi ${id} ${jenis}:`, e.message.slice(0, 500)); try { fs.writeFileSync(`/tmp/wkg-${id}-${jenis}.png`, Buffer.from(await q('GET', S + '/screenshot'), 'base64')); } catch { /* tiada gambar */ } }
finally { try { await q('DELETE', S); } catch { /* sudah tutup */ } try { process.kill(-drv.pid); } catch { /* sudah tamat */ } process.exit(); }
