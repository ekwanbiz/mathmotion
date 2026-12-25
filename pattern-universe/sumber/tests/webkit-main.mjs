// Main setiap cabaran dalam enjin WebKit (keluarga Safari): gerakan jari ditiru dengan penunjuk.
import { bukaWK } from './webkit.mjs';
let lulus = 0, gagal = 0; const cek = (n, ok, i = '') => { ok ? lulus++ : gagal++; console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${n}${ok ? '' : '  ' + JSON.stringify(i)}`); };
const k = await bukaWK({ port: 4650 }), J = (o) => k.jari(o, { jenis: 'mouse', tempoh: 30 }), M = { jenis: 'mouse' };
const klik = async s => { const r = await k.js(`const e=document.querySelector(${JSON.stringify(s)});e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}`); await k.jari([r], M); };
const D = () => k.js('return PU.dunia.debug()'), sedia = () => k.tunggu('PU.dunia.debug().ready');
const laluan = (a, z, n = 8) => Array.from({ length: n + 1 }, (_, i) => ({ x: a.x + (z.x - a.x) * i / n, y: a.y + (z.y - a.y) * i / n }));
try {
  await k.js('window.RALAT=[];addEventListener("error",e=>RALAT.push(e.message))'); await k.tunggu('window.PU'); await sedia(); await klik('#masuk'); await k.tunggu('document.querySelector(".stesen")'); await k.tidur(900); await sedia();
  for (const [t, l] of [['kristal', 2], ['bunga', 3], ['arca', 3]]) {
    await klik(`.stesen[data-t=${t}]`); await k.tidur(500); await klik(`[data-l="${l}"]`); await sedia();
    const q = await k.js('return JSON.parse(JSON.stringify(PU.main.p))');
    if (t === 'kristal') for (const i of q.blanks) { const d = await D(), g = d.tray.find(c => !c.used && ['shape', 'color', 'size'].every(a => c.crystal[a] === q.seq[i][a])); await J(laluan(g, d.sockets.find(s => s.idx === i))); await k.tidur(700); }
    if (t === 'bunga') { const d = await D(), g = new Set(q.given.map(String)); for (const c of q.target.cells) if (!g.has(String(c))) await k.jari([d.cells.find(s => String(s.cell) === String(c))], M); await klik('#semak'); await k.tunggu('document.querySelector(".gelongsor")'); await k.tidur(500);
      const r = await k.js('const r=document.querySelector(".gelongsor").getBoundingClientRect();return{x:r.x,y:r.y+r.height/2,w:r.width}'); await J(laluan({ x: r.x + 30, y: r.y }, { x: r.x + r.w - 17, y: r.y }));
      cek('gelongsor ramalan mengikut jari hingga ke hujung', await k.js('return document.querySelector(".ramal output").textContent===document.querySelector(".ramal input").max'));
      let v = +(await k.js('return document.querySelector(".ramal output").textContent')), sasar = q.predict.answer, maks = v; await J(laluan({ x: r.x + r.w - 17, y: r.y }, { x: r.x + 17 + (r.w - 34) * sasar / maks, y: r.y })); v = +(await k.js('return document.querySelector(".ramal output").textContent')); for (let i = 0; i < Math.abs(sasar - v); i++) await klik(`[data-d="${sasar > v ? 1 : -1}"]`); await klik('[data-ok]'); }
    if (t === 'arca') { for (const i of q.blanks) for (const [ring, R] of [['outer', 'rOuter'], ['inner', 'rInner']]) { if (q.items[i][ring] == null) continue; const d = (await D()).dials.find(x => x.idx === i), s = await k.js(`return PU.main.sudut[${i}].${ring}`), b = ((q.items[i][ring] - s) % 360 + 540) % 360 - 180; await J(Array.from({ length: 13 }, (_, n) => { const u = -Math.PI / 2 + b * Math.PI / 180 * n / 12; return { x: d.x + d[R] * Math.cos(u), y: d.y + d[R] * Math.sin(u) }; })); await k.tidur(350); } await klik('#semak'); }
    await k.tunggu('document.querySelector(".panel.rendah")', 15000).catch(() => {}); const siap = await k.js('return !!document.querySelector(".panel.rendah")');
    cek(`WebKit: ${t} tahap ${l} selesai tanpa salah`, siap && await k.js('return PU.main.salah===0'), await k.js('return {s:PU.main.salah,a:document.querySelector("#arahan").textContent}'));
    await k.tidur(500); await klik('#keluar'); await k.tunggu('document.querySelector(".stesen")'); await k.tidur(600); await sedia();
  }
  cek('WebKit: tiada ralat', !(await k.js('return RALAT')).length, await k.js('return RALAT'));
} catch (e) { cek('WebKit: aliran tamat', false, e.message); }
await k.tutup(); console.log(`${lulus} lulus, ${gagal} gagal`); process.exit(gagal ? 1 : 0);
