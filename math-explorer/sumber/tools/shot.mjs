import { serve } from './serve.mjs'; import { createRequire } from 'node:module';
const { chromium } = createRequire('/tmp/npm/')('playwright');
const a = process.argv.slice(2), pos = [], o = {}; for (let i = 0; i < a.length; i++) a[i].startsWith('--') ? o[a[i].slice(2)] = (a[i + 1] === undefined || a[i + 1].startsWith('--')) ? '1' : a[++i] : pos.push(a[i]);
const s = await serve(), b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: +(o.w || 960), height: +(o.h || 600) } }); p.on('console', (m) => console.log(m.type(), m.text())); p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
const q = new URLSearchParams({ m: '/' + pos[0].replace(/^\//, ''), fn: pos[1] }); for (const k of ['cam', 'look', 't', 'ground', 'eval']) if (o[k]) q.set(k, o[k]);
await p.goto(`http://127.0.0.1:${s.port}/tools/preview.html?${q}`); await p.waitForFunction('window.done', null, { timeout: 90000 }); console.log(await p.evaluate('window.info'));
await p.screenshot({ path: pos[2] }); await b.close(); s.close();
