// Ujian gerakan Arca Berputar dengan jari sebenar (CDP) dan jam maya. Jalankan: node tests/gerak-arca.mjs [fail.html]
import { chromium } from 'playwright';
import fs from 'node:fs'; import http from 'node:http'; import { fileURLToPath, pathToFileURL } from 'node:url';
const FAIL = process.argv[2] || fileURLToPath(new URL('../dist/pattern-universe.html', import.meta.url));
const exe = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', PORT = 4630;

// Dalam halaman: rawak tetap, jam bingkai maya (__ms = ms sebingkai, 0 = jam sebenar) dan pembaca sudut anak panah kuning daripada piksel kanvas.
function suntik({ seed, ms }) {
  let s = seed; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; let n = 1e12; Date.now = () => ++n;
  const R = requestAnimationFrame.bind(window), cv = document.createElement('canvas'), g = cv.getContext('2d', { willReadFrequently: true });
  Object.assign(window, { __ms: ms, __v: 0, __r: 0, __rec: 0, __log: [], __j: null });
  for (const e of ['pointerdown', 'pointermove']) addEventListener(e, e => { __j = { x: e.clientX, y: e.clientY }; }, true);
  window.__lihat = d => { // sudut kepala anak panah emas, dan kemerahan cakera
    const C = document.getElementById('dunia'), q = C.width / C.clientWidth, s = Math.ceil(d.R), D2 = 2 * s; cv.width = cv.height = D2; g.drawImage(C, (d.x - s) * q, (d.y - s) * q, D2 * q, D2 * q, 0, 0, D2, D2);
    const D = g.getImageData(0, 0, D2, D2).data; let sx = 0, sy = 0, n = 0, m = 0, k = 0;
    for (let y = 0; y < D2; y++) for (let x = 0; x < D2; x++) { const i = (y * D2 + x) * 4, dx = x - s, dy = y - s, h = Math.hypot(dx, dy) / s; if (h < .68 || h > .96) continue; if (D[i] > 170 && D[i + 1] > 105 && D[i] - D[i + 2] > 90) { sx += dx; sy += dy; n++; } else { m += D[i] - D[i + 2]; k++; } }
    return { a: n < 8 ? null : Math.atan2(sx, -sy) * 180 / Math.PI, merah: m / k };
  };
  window.requestAnimationFrame = f => R(t => {
    if (__ms) { if (__r !== t) { __r = t; __v += __ms; } f(__v); } else f(t);
    if (!__rec) return; const d = PU.dunia.debug().dials?.find(x => x.idx === __rec); if (!d) return; const l = __lihat(d);
    if (__log.at(-1)?.r === t) { if (l.a == null) return; __log.pop(); } if (l.a != null) __log.push({ r: t, ...l, j: __j && Math.atan2(__j.x - d.x, d.y - __j.y) * 180 / Math.PI });
  });
}
const beza = a => ((a % 360) + 540) % 360 - 180, L = (d, sudut, r) => ({ x: d.x + r * Math.sin(sudut * Math.PI / 180), y: d.y - r * Math.cos(sudut * Math.PI / 180) });
const lengkung = (d, a, z, langkah = 15, r = .8) => Array.from({ length: Math.abs(z - a) / langkah + 1 }, (_, i) => L(d, a + Math.sign(z - a) * langkah * i, d.R * r));

export async function pelayar() {
  const b = await chromium.launch({ executablePath: fs.existsSync(exe) ? exe : undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const buka = async ({ w = 390, h = 664, seed = 1, dpr = 1, ms = 0, tahap = 0, url } = {}) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: dpr }); await c.addInitScript(suntik, { seed, ms });
    const p = await c.newPage(); await p.goto(url || pathToFileURL(FAIL).href + '#uji'); const cdp = await c.newCDPSession(p);
    let f = p; if (url) { await p.waitForTimeout(800); f = p.frames()[1]; }
    const sedia = () => f.waitForFunction(() => window.PU?.dunia.debug().ready), tidur = ms => p.waitForTimeout(ms), js = (...a) => f.evaluate(...a), klik = s => js(s => document.querySelector(s).click(), s); await sedia();
    const T = (type, ...q) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: q.map((z, i) => ({ id: i + 1, ...z })) }), D = () => js(() => PU.dunia.debug().dials), dail = async () => (await D()).find(d => d.blank);
    const seret = async (...q) => { await T('touchStart', q[0]); for (const z of q.slice(1)) { await T('touchMove', z); await tidur(16); } await T('touchEnd'); await tidur(60); };
    const rakam = i => js(i => { const l = __log; __rec = i; __log = []; return l; }, i);
    if (tahap) { await klik('#masuk'); await f.waitForSelector('.stesen'); await klik('.stesen[data-t=arca]'); await f.waitForSelector('[data-l="1"]'); await klik(`[data-l="${tahap}"]`); await sedia(); await tidur(150); }
    return { p, js, klik, T, D, dail, seret, rakam, tidur, sedia, arahan: () => js(() => document.querySelector('#arahan').textContent), tutup: () => c.close() };
  };
  return { buka, tutup: () => b.close() };
}

async function ikutJari({ buka, cek }) {
  const g = await buka({ tahap: 2 }); let d = await g.dail(); const a0 = d.outer;
  await g.T('touchStart', L(d, a0, d.R * .8)); await g.tidur(80); await g.rakam(d.idx);
  for (let a = 3; a <= 120; a += 3) { await g.T('touchMove', L(d, a0 + a, d.R * .8)); await g.tidur(25); }
  await g.tidur(120); let l = await g.rakam(0); const ralat = Math.max(...l.map(x => Math.abs(beza(x.a - x.j)))), lompat = Math.max(...l.slice(1).map((x, i) => Math.abs(beza(x.a - l[i].a)) - Math.abs(beza(x.j - l[i].j))));
  cek('arca mengikut jari semasa diseret (beza paling besar 6°)', l.length > 20 && ralat <= 6, `beza ${ralat.toFixed(1)}°, ${l.length} bingkai`);
  cek('arca tidak melompat dalam satu bingkai (paling banyak 8° lebih daripada jari)', l.length > 20 && lompat <= 8, `lompat ${lompat.toFixed(1)}°`);
  await g.T('touchEnd'); await g.rakam(d.idx); await g.tidur(900); l = await g.rakam(0); d = await g.dail();
  cek('selepas dilepas, arca berhenti tepat pada sudut yang dibaca', d.outer === (a0 + 135) % 360 && Math.abs(beza(l.at(-1).a - d.outer)) < 4, `${l.at(-1)?.a}, ${d.outer}`);
  // getaran jari pada sempadan sudut
  await g.T('touchStart', L(d, 0, d.R * .8)); await g.T('touchMove', L(d, 18, d.R * .8)); const baca = []; for (let i = 0; i < 12; i++) { await g.T('touchMove', L(d, 22.5 + (i % 2 ? 1.5 : -1.5), d.R * .8)); baca.push(await g.js(() => document.querySelector('#bacaan').textContent)); } await g.T('touchEnd');
  const tukar = baca.filter((x, i) => i && x !== baca[i - 1]).length; cek('jari bergetar 1.5 px: bacaan tidak berkelip-kelip', tukar <= 2, `${tukar} pertukaran daripada 12`);
  await g.tutup();
}

async function ketikan({ buka, cek }) {
  const g = await buka({ tahap: 1 }); const d = await g.dail(), S = async () => (await g.dail()).outer, P = L(d, 60, d.R * .8); let a = await S(), z;
  for (let i = 0; i < 3; i++) await g.seret(P); z = await S(); cek('tiga ketikan pantas memusing tepat tiga langkah', beza(z - a - 135) === 0, `${a} -> ${z}`); a = z;
  await g.T('touchStart', P); await g.tidur(1000); await g.T('touchEnd'); await g.tidur(60); z = await S(); cek('sentuh lama tanpa gerak lalu lepas: arca tidak terpusing sendiri', z === a, `${a} -> ${z}`); a = z;
  await Promise.all([g.T('touchStart', P), g.T('touchMove', { x: P.x, y: P.y + 5 }), g.T('touchMove', { x: P.x, y: P.y + 10 }), g.T('touchEnd')]); await g.tidur(80); z = await S(); cek('ketikan yang bergelek 10 px masih dikira ketikan', z !== a, `${a} -> ${z}`); a = z;
  // mula hampir pusat: 4 px dari pusat, arah yang bukan jawapan "tunjuk ke jari"
  const [ux, uy] = a % 180 === 90 ? [0, 1] : [1, 0]; await g.seret({ x: d.x - 4 * ux, y: d.y - 4 * uy }, { x: d.x + 20 * ux, y: d.y + 20 * uy }, { x: d.x + 40 * ux, y: d.y + 40 * uy }); z = await S();
  cek('seretan laju bermula 4 px dari pusat tidak menterbalikkan arca 180°', Math.abs(beza(z - a)) !== 180, `${a} -> ${z}`); a = z;
  const t0 = await g.arahan(), v = a % 180 === 90 ? [0, 1] : [1, 0]; await g.seret(...[0, 3, 6, 10, 16, 24, 32, 40].map(k => ({ x: d.x + v[0] * k, y: d.y + v[1] * k }))); z = await S();
  cek('tarik dari pusat ke tepi mendapat sebarang tindak balas', z !== a || await g.arahan() !== t0, 'sudut dan arahan tidak berubah');
  const k = (await g.D()).find(x => !x.blank), t1 = await g.arahan(); await g.rakam(k.idx || 0); await g.seret(...lengkung(k, 0, 90));
  cek('seret arca kelabu: murid diberitahu ia tidak boleh dipusing', await g.arahan() !== t1, 'tiada mesej');
  await g.tutup();
}

async function duaGelang({ buka, cek }) {
  const g = await buka({ w: 360, h: 640, tahap: 3 }); let d = await g.dail(), a = d; // 7 arca, dua gelang
  const z = async () => { a = d; d = await g.dail(); return `R ${d.R.toFixed(0)}, luar ${a.outer}->${d.outer}, dalam ${a.inner}->${d.inner}`; };
  let i;
  await g.seret(...lengkung(d, 0, 90, 15, .85)); i = await z(); cek('dua gelang: seret gelang luar memusing gelang luar sahaja', beza(d.outer - a.outer) === 90 && d.inner === a.inner, i);
  await g.seret(...lengkung(d, 0, 90, 15, .35)); i = await z(); cek('dua gelang: seret gelang dalam memusing gelang dalam sahaja', beza(d.inner - a.inner) === 90 && d.outer === a.outer, i);
  const A = d.outer, r = d.R * .81 - 12; await g.seret(...[0, 15, 30, 45, 60, 75, 90].map(u => L(d, A + u, r))); i = await z(); cek('dua gelang: sasar anak panah emas, tersasar 12 px ke dalam, masih gelang luar', d.outer !== a.outer && d.inner === a.inner, i);
  // jari kedua, ibu jari berehat, isyarat terputus
  const q = lengkung(d, 0, 90), jauh = { x: 4, y: 430, id: 9 }; await g.T('touchStart', { ...q[0], id: 1 }); await g.T('touchMove', { ...q[2], id: 1 }); await g.T('touchStart', { ...q[2], id: 1 }, jauh); for (const u of q.slice(3)) await g.T('touchMove', { ...u, id: 1 }, jauh); await g.T('touchEnd', jauh); await g.T('touchEnd'); i = await z();
  cek('jari kedua menyentuh skrin: seretan pertama terus berjalan', beza(d.outer - a.outer) === 90, i);
  await g.T('touchStart', jauh); await g.T('touchStart', jauh, { ...q[0], id: 2 }); for (const u of q.slice(1)) await g.T('touchMove', jauh, { ...u, id: 2 }); await g.T('touchEnd', jauh); await g.T('touchEnd'); i = await z();
  cek('ibu jari berehat di tepi skrin: jari lain masih boleh memusing arca', beza(d.outer - a.outer) === 90, i);
  await g.T('touchStart', q[0]); await g.T('touchMove', q[3]); await g.T('touchCancel'); await z(); await g.seret(...q); i = await z(); cek('selepas isyarat dibatalkan sistem, seretan baharu berjalan', beza(d.outer - a.outer) === 90, i);
  await g.js(u => document.querySelector('#dunia').dispatchEvent(new PointerEvent('pointerdown', { pointerId: 77, pointerType: 'touch', isPrimary: true, clientX: u.x, clientY: u.y, bubbles: true })), q[0]); await g.seret(...q); await g.seret(...q); i = await z();
  cek('angkat jari tidak pernah diterima (simulasi): input tidak tersangkut', d.outer !== a.outer, i);
  await g.tutup();
}

async function semakan({ buka, cek }) {
  const g = await buka({ w: 360, h: 640, tahap: 2, seed: 2 }); const d = await g.dail(), kedudukan = async () => (await g.D()).map(d => [d.x, d.y]); let A = await kedudukan(), anjak = 0;
  const ukur = async () => { await g.tidur(120); const B = await kedudukan(); anjak = Math.max(anjak, ...A.map((a, i) => Math.hypot(a[0] - B[i][0], a[1] - B[i][1]))); A = B; };
  const tekan = async () => { await g.js(() => { window.__n = 0; new MutationObserver(m => { __n += m.length; }).observe(document.querySelector('#ui'), { subtree: true, childList: true, attributes: true, characterData: true }); }); await g.rakam(d.idx); await g.tidur(200); const a = (await g.rakam(d.idx)).at(-1).merah; await g.klik('#semak'); await g.tidur(600); return { merah: Math.max(...(await g.rakam(0)).map(x => x.merah)) - a, dom: await g.js(() => __n) }; };
  await g.seret(L(d, 60, d.R * .8)); await g.tidur(500); const satu = await tekan(); cek('jawapan salah ditanda merah', satu.merah > 25 && satu.dom > 0, satu); await ukur(); await g.tidur(2700);
  const dua = await tekan(); cek('tekan Semak semula dengan jawapan salah yang sama: masih ada tindak balas', dua.merah > 25 || dua.dom > 0, dua);
  await g.seret(L(d, 60, d.R * .8)); await g.klik('#semak'); await ukur(); for (let i = 0; i < 2; i++) { await g.klik('#petunjuk'); await g.tidur(520); await ukur(); }
  cek('papan arca tidak teranjak apabila mesej bertukar (had 4 px)', !(await g.js(() => PU.main.tamat)) && anjak <= 4, `${anjak.toFixed(1)} px`); await g.tutup();
}

async function kadar({ buka, cek }) {
  const lebar = g => g.js(() => document.querySelector('#dunia').width), sampai = async (g, saat) => { const v = await g.js(() => __v); await g.js(v => { window.__had = v; }, v + saat * 1000); await g.p.waitForFunction(() => __v >= __had, null, { timeout: 90000 }); };
  const masa = {};
  for (const ms of [16.7, 33.4, 66.7]) {
    const g = await buka({ w: 200, h: 300, dpr: 3, ms }), asal = await lebar(g); await g.klik('#masuk'); await g.tidur(300); await g.sedia();
    masa[ms] = await g.js(async () => { const f = () => new Promise(r => requestAnimationFrame(r)); document.querySelector('.stesen[data-t=arca]').click(); document.querySelector('[data-l="1"]').click(); const a = __v; while (!PU.dunia.debug().ready) await f(); return __v - a; });
    if (ms === 33.4) { await sampai(g, 9); const w = await lebar(g); cek('30 bingkai sesaat (had iPhone jimat kuasa): gambar tidak menjadi kabur', w >= asal * .9, `lebar kanvas ${asal} -> ${w} px`); }
    if (ms === 66.7) { await sampai(g, 5); const w = await lebar(g); await g.js(() => { __ms = 16.7; }); await sampai(g, 8); const z = await lebar(g); cek('selepas perlahan sekejap, 60 bingkai sesaat memulihkan ketajaman', z >= asal * .9, `${asal} -> ${w} -> ${z} px`); }
    await g.tutup();
  }
  const v = Object.values(masa); cek('kelajuan animasi sama pada 60, 30 dan 15 bingkai sesaat', Math.max(...v) - Math.min(...v) < 150, masa);
}

async function iframe({ buka, cek }) {
  const S = (port, isi) => new Promise(r => { const s = http.createServer((_, q) => { q.setHeader('content-type', 'text/html'); q.end(isi); }).listen(port, () => r(s)); });
  const a = await S(PORT, fs.readFileSync(FAIL)), i = await S(PORT + 1, `<meta name=viewport content="width=device-width"><body style="margin:0;height:2500px"><div style="height:60px"></div><iframe sandbox="allow-scripts" src="http://localhost:${PORT}/#uji" style="width:100%;height:600px;border:0"></iframe>`);
  try {
    const g = await buka({ h: 700, url: `http://127.0.0.1:${PORT + 1}/`, tahap: 1 }), d = await g.dail(); await g.seret(...lengkung({ ...d, y: d.y + 60 }, -90, 0)); const z = await g.dail();
    cek('dalam iframe asal lain: seretan memusing arca dan halaman luar tidak menatal', beza(z.outer - d.outer) === 90 && await g.p.evaluate(() => scrollY) === 0, `${d.outer} -> ${z.outer}`); await g.tutup();
  } finally { a.close(); i.close(); }
}

export async function uji({ buka, cek }) {
  const kerja = [kadar, ikutJari, ketikan, duaGelang, semakan, iframe].filter(k => !process.argv[3] || process.argv[3].includes(k.name)); // hujah ke-2: nama kumpulan sahaja
  await Promise.all([0, 1].map(async () => { for (let k; (k = kerja.shift());) try { await k({ buka, cek }); } catch (e) { cek(`${k.name}: aliran tamat tanpa tersangkut`, false, e.message.slice(0, 300)); } }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const mula = Date.now(); let lulus = 0, gagal = 0;
  const cek = (nama, ok, info = '') => { ok ? lulus++ : gagal++; console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${nama}${ok ? '' : `  [${typeof info === 'string' ? info : JSON.stringify(info)}]`}`); };
  const w = await pelayar(); try { await uji({ buka: w.buka, cek }); } finally { await w.tutup(); }
  console.log(`\n${lulus} lulus, ${gagal} gagal, ${Math.round((Date.now() - mula) / 1000)} s`); process.exit(gagal ? 1 : 0);
}
