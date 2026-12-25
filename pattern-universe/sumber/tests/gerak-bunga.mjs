// Ujian gerakan jari: Bunga Berkembang, peluncur ramalan dan panel. Jalankan: node tests/gerak-bunga.mjs [fail.html]
import { chromium } from 'playwright';
import fs from 'node:fs'; import http from 'node:http'; import { pathToFileURL } from 'node:url';
import { FAIL } from './alat.mjs'; import { makeRng, generate } from '../src/logic.js';

const exe = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
const T0 = 1700000000000;
/** Cari benih supaya teka-teki pertama memenuhi syarat. Halaman memakai Date.now() ^ Math.random() sebagai benih. */
const benih = (t, l, ok) => { for (let i = 0; i < 4000; i++) if (ok(generate(t, l, makeRng((T0 + i) >>> 0)))) return T0 + i; throw new Error('tiada benih'); };
const terpanjang = (t, l) => { let b = 0, s = T0; for (let i = 0; i < 400; i++) { const n = generate(t, l, makeRng((T0 + i) >>> 0)).explain.teks.length; if (n > b) { b = n; s = T0 + i; } } return s; };

function alat(c, p, F = p) {
  let sesi; const J = {
    p, F, async T(type, ...q) { sesi ??= await c.newCDPSession(p); await sesi.send('Input.dispatchTouchEvent', { type, touchPoints: q.map((a, i) => ({ x: a.x, y: a.y, id: a.id ?? i + 1 })) }); },
    tidur: ms => p.waitForTimeout(ms),
    async garis(titik, ms = 16) { await J.T('touchStart', titik[0]); for (const q of titik.slice(1)) { await J.T('touchMove', q); if (ms) await J.tidur(ms); } await J.T('touchEnd'); await J.tidur(60); },
    ketikXY: q => p.touchscreen.tap(q.x, q.y),
    async ketik(s) { await F.waitForSelector(s); const l = F.locator(s).first(); if (s.includes('data-')) await l.evaluate(e => e.scrollIntoView({ block: 'nearest' })); const r = await l.boundingBox(); await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); },
    D: () => F.evaluate(() => PU.dunia.debug()), sedia: () => F.waitForFunction('PU.dunia.debug().ready', null, { timeout: 60000 }),
    teks: s => F.textContent(s), nyala: async () => (await J.D()).cells.filter(k => k.on && !k.given).length,
    sel: async (x, y) => (await J.D()).cells.find(k => k.cell[0] === x && k.cell[1] === y),
    async masuk() { await J.ketik('#masuk'); await F.waitForSelector('.stesen'); await J.tidur(900); await J.sedia(); },
    async pilih(t, l, b, tunggu = true) { await F.evaluate(b => { window.__benih = b; }, b); await J.ketik(`.stesen[data-t=${t}]`); await F.waitForSelector(`[data-l="${l}"]`); await J.tidur(450); await J.ketik(`[data-l="${l}"]`); if (tunggu) await J.sedia(); },
    async kosongkan() { for (const k of (await J.D()).cells) if (k.on && !k.given) await J.ketikXY(k); },
    async keluar() { await J.ketik('#keluar'); await F.waitForSelector('.stesen'); await J.tidur(300); await J.sedia(); },
    async jawab() { const m = new Set(await F.evaluate(() => PU.main.p.target.cells.map(String))); for (const k of (await J.D()).cells) if (k.on !== m.has(String(k.cell))) await J.ketikXY(k); await J.ketik('#semak'); await F.waitForSelector('.panel', { timeout: 20000 }); },
  }; return J;
}
const beza = (a, b) => Math.max(...a.cells.map((q, i) => Math.hypot(q.x - b.cells[i].x, q.y - b.cells[i].y)));
/** tiga petak kosong berturut-turut dalam satu baris atau lajur */
const barisan = (d, n = 3) => { const m = new Map(d.cells.map(k => [String(k.cell), k])); for (const k of d.cells) for (const [dx, dy] of [[1, 0], [0, 1]]) { const L = Array.from({ length: n }, (_, i) => m.get([k.cell[0] + dx * i, k.cell[1] + dy * i].join())); if (L.every(q => q && !q.given && !q.on)) return L; } };
const antara = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => ({ x: a.x + (b.x - a.x) * i / n, y: a.y + (b.y - a.y) * i / n }));

export async function uji({ buka, cek }) {
  const besar = benih('bunga', 3, q => q.grid.w === 7 && q.grid.h === 7), kecil = benih('bunga', 1, q => q.grid.w >= 5 && q.grid.h >= 5), dua = benih('bunga', 2, q => q.grid.w >= 6);
  const saiz = [[390, 844], [390, 664], [360, 640], [412, 915]];
  const semua = process.env.UJI === 'semua', satu = async ([w, h], tahap) => {
    const j = await buka({ w, h }), n = `${w}x${h}`;
    try {
      await j.masuk();
      for (const [l, b] of [[1, kecil], [2, dua], [3, besar]].filter(q => tahap.includes(q[0]))) {
        await j.pilih('bunga', l, b); let L = barisan(await j.D()), s = (await j.D()).size;
        // jari tidak tepat, tekan lama
        await j.ketikXY({ x: L[1].x + 12, y: L[1].y + 10 }); cek(`${n} tahap ${l}: ketikan tersasar 15 px masih menanam petak yang betul`, (await j.sel(...L[1].cell)).on, `petak ${s.toFixed(1)} px`); await j.kosongkan();
        await j.T('touchStart', L[0]); await j.tidur(500); await j.T('touchEnd'); cek(`${n} tahap ${l}: tekan lama menanam satu petak`, await j.nyala() === 1); await j.kosongkan();
        await j.garis(antara(L[0], L[2], 24)); cek(`${n} tahap ${l}: leretan perlahan menanam 3 petak`, await j.nyala() === 3, await j.nyala()); await j.kosongkan();
        await j.garis([L[0], L[2]], 0); cek(`${n} tahap ${l}: leretan pantas tidak melangkau petak`, await j.nyala() === 3, await j.nyala()); await j.kosongkan();
        // ketikan biasa bergeser 8 px merentas sempadan petak
        const u = { x: (L[1].x - L[0].x) / s, y: (L[1].y - L[0].y) / s }, tepi = { x: L[0].x + u.x * (s / 2 - 4), y: L[0].y + u.y * (s / 2 - 4) };
        await j.garis([tepi, { x: tepi.x + u.x * 8, y: tepi.y + u.y * 8 }], 30); cek(`${n} tahap ${l}: ketikan yang bergeser 8 px hanya menanam satu petak`, await j.nyala() === 1, `${await j.nyala()} petak tertanam`); await j.kosongkan();
        // sambung bentuk dari petak ungu terakhir
        await j.ketikXY(L[0]); await j.garis(antara(L[0], L[2], 10)); cek(`${n} tahap ${l}: menyambung leretan dari petak yang baru ditanam tidak memadamnya`, (await j.sel(...L[0].cell)).on && await j.nyala() === 3, `${await j.nyala()} daripada 3 petak menyala`); await j.kosongkan();
        // susun atur di bawah jari
        let a = await j.D(); for (let i = 0; i < 2; i++) { await j.ketik('#petunjuk'); await j.tidur(650); }
        let z = await j.D(); cek(`${n} tahap ${l}: petak tidak bergerak apabila petunjuk muncul`, beza(a, z) < 4, `anjak ${beza(a, z).toFixed(1)} px, petak ${a.size.toFixed(1)} -> ${z.size.toFixed(1)} px`);
        const T = new Set(await j.F.evaluate(() => PU.main.p.target.cells.map(String))), x = z.cells.find(k => !T.has(String(k.cell)));
        await j.keluar(); await j.pilih('bunga', l, b); a = await j.D(); const x1 = await j.sel(...x.cell);
        await j.ketikXY(x1); await j.ketik('#semak'); await j.tidur(200); z = await j.D();
        cek(`${n} tahap ${l}: petak tidak bergerak apabila mesej salah muncul`, beza(a, z) < 4, `anjak ${beza(a, z).toFixed(1)} px`);
        await j.ketikXY(x1); cek(`${n} tahap ${l}: selepas salah, ketik tempat yang sama membuang petak itu`, !(await j.sel(...x.cell)).on, `anjak ${beza(a, z).toFixed(1)} px, separuh petak ${(z.size / 2).toFixed(1)} px`); await j.kosongkan();
        if (l < 3) { await j.keluar(); continue; }
        // ramalan
        a = await j.D(); await j.jawab(); z = await j.D(); await j.tidur(500);
        const g = await j.F.evaluate(() => { const r = document.querySelector('.panel').getBoundingClientRect(), d = PU.dunia.debug(); return { atas: r.top, bawah: Math.max(...d.cells.map(k => k.y + d.size / 2)) }; });
        cek(`${n}: panel ramalan tidak menutup bunga yang dibina`, g.bawah <= g.atas + 1, `${(g.bawah - g.atas).toFixed(0)} px bunga terlindung`);
        const y1 = await j.F.evaluate(() => new Promise(r => { const o = []; const f = () => { o.push(PU.dunia.debug().cells[0].y); o.length < 5 ? requestAnimationFrame(f) : r(o); }; f(); }));
        cek(`${n}: susun atur stabil semasa panel ramalan dibuka`, Math.max(...y1) - Math.min(...y1) < 1);
        const r = await j.F.locator('.ramal input').boundingBox(), v = async () => +await j.teks('.ramal output'), m = +await j.F.getAttribute('.ramal input', 'max');
        const X = k => r.x + 17 + (r.width - 34) * k / m, Y = r.y + 26, v0 = await v(); await j.garis(antara({ x: X(v0), y: Y }, { x: X(m * .6), y: Y + 30 }, 12)); const v1 = await v();
        cek(`${n}: peluncur mengikut jari walaupun leretan condong`, Math.abs(X(v1) - X(m * .6)) < 12, `sasaran ${m * .6}, dapat ${v1}`);
        const k = await j.F.locator('[data-d="1"]').boundingBox(); await j.T('touchStart', { x: k.x + 26, y: k.y + 26 }); await j.tidur(1500); await j.T('touchEnd'); await j.tidur(50); const v2 = await v();
        cek(`${n}: menahan butang + terus menambah nilai`, v2 - v1 > 3, `1.5 saat menambah ${v2 - v1}; 1 px peluncur = ${(m / (r.width - 34)).toFixed(2)} petak`);
        const jw = await j.F.evaluate(() => PU.main.p.predict.answer); if (v2 === jw) await j.ketik('[data-d="1"]');
        await j.ketik('[data-ok]'); await j.tidur(100); await j.F.evaluate(() => { window.__ubah = 0; new MutationObserver(() => window.__ubah++).observe(document.querySelector('.panel'), { childList: true, subtree: true, attributes: true, characterData: true }); });
        await j.ketik('[data-ok]'); await j.tidur(300); cek(`${n}: Semak ramalan yang sama sekali lagi memberi maklum balas`, await j.F.evaluate(() => window.__ubah > 0), 'tiada apa-apa berubah');
      }
    } finally { await j.tutup(); }
  };
  // UJI=semua: keempat-empat saiz pada ketiga-tiga tahap (kira-kira 5 minit). UJI=ganggu|awal|bingkai|helaian|fps: satu bahagian sahaja. Biasa: satu tahap bagi setiap saiz hujung.
  if ((!process.env.UJI || semua)) await Promise.all(semua ? [[0, 1], [2, 3]].map(async L => { for (const i of L) await satu(saiz[i], [1, 2, 3]); }) : [satu(saiz[2], [3]), satu(saiz[3], [1])]);

  // --- gerakan terganggu, dua jari, senyap ---
  const ganggu = async () => {
    const j = await buka({ w: 360, h: 640 }); try {
      await j.masuk(); await j.pilih('bunga', 1, kecil); let d = await j.D(), L = barisan(d);
      await j.T('touchStart', L[0]); await j.T('touchMove', L[1]); await j.T('touchCancel'); await j.tidur(80); await j.kosongkan(); await j.ketikXY(L[0]); cek('leretan dibatalkan sistem: permainan boleh disambung', await j.nyala() === 1, await j.nyala()); await j.kosongkan();
      const kosong = { x: 8, y: d.cells[0].y + d.size, id: 1 }; await j.T('touchStart', kosong); await j.T('touchStart', kosong, { ...L[1], id: 2 }); await j.tidur(60); await j.T('touchEnd', kosong); await j.tidur(60);
      cek('ibu jari di tepi skrin tidak menghalang jari lain menanam', await j.nyala() === 1, 'ketikan jari kedua diabaikan'); await j.T('touchEnd'); await j.kosongkan();
      const bwh = d.cells.filter(k => k.cell[1] === 0 && !k.given)[0]; if (bwh) { await j.garis(antara({ x: bwh.x, y: bwh.y + d.size / 2 + 12 }, bwh, 6)); cek('leretan bermula 12 px di luar grid masih menanam', await j.nyala() > 0, 'tiada tindak balas'); await j.kosongkan(); }
      await j.F.evaluate(() => { window.__sekat = e => e.stopImmediatePropagation(); for (const n of ['pointerup', 'lostpointercapture', 'pointercancel']) addEventListener(n, window.__sekat, true); });
      await j.ketikXY(L[0]); await j.F.evaluate(() => { for (const n of ['pointerup', 'lostpointercapture', 'pointercancel']) removeEventListener(n, window.__sekat, true); });
      const n0 = await j.nyala(); await j.ketikXY(L[1]); await j.ketikXY(L[2]); cek('pointerup hilang sekali: ketikan seterusnya masih berfungsi', await j.nyala() === n0 + 2, 'input tersekat hingga pusingan tamat');
      await j.keluar(); await j.pilih('bunga', 1, kecil); const T = new Set(await j.F.evaluate(() => PU.main.p.target.cells.map(String))), x = (await j.D()).cells.find(k => !T.has(String(k.cell))); await j.ketikXY(x); await j.ketik('#semak'); await j.tidur(3500);
      await j.F.evaluate(() => { window.__u = 0; new MutationObserver(() => window.__u++).observe(document.querySelector('#ui'), { childList: true, subtree: true, attributes: true, characterData: true }); }); await j.ketik('#semak'); await j.tidur(300);
      cek('Semak jawapan salah yang sama sekali lagi memberi maklum balas', await j.F.evaluate(() => window.__u > 0), 'butang kelihatan mati');
      const s = await j.D(); await j.ketikXY(s.stages[2]); cek('rekod: ketik peringkat contoh tidak mengubah jawapan', (await j.nyala()) === 1);
    } finally { await j.tutup(); }
  };
  // --- animasi masuk ---
  const awal = async () => {
    const j = await buka({ w: 360, h: 640 }); try {
      await j.masuk(); await j.pilih('bunga', 1, kecil, false); await j.F.waitForFunction(() => PU.dunia.debug().cells); const k = (await j.D()).cells.find(q => !q.given); let t = Date.now(), dapat = 0;
      while (Date.now() - t < 6000) { await j.ketikXY(k); if (await j.nyala()) { dapat = Date.now() - t; break; } await j.tidur(60); }
      cek('ketikan berulang semasa animasi masuk akhirnya diterima', dapat > 0, 'tiada'); console.log(`      (input diterima ${dapat} ms selepas cabaran dibuka, pemapar perisian)`);
    } finally { await j.tutup(); }
  };
  // --- 30 fps: masa rAF disuntik supaya mesin ujian yang perlahan tidak mempengaruhi ---
  const fps = async () => {
    for (const f of semua || process.env.UJI === 'fps' ? [60, 30] : [30]) { const had = process.env.UJI ? 340 : 200; const j = await buka({ w: 320, h: 480, fps: f }); try { const s = () => j.F.evaluate(() => document.querySelector('#dunia').width), a = await s(); await j.F.waitForFunction(n => window.__rangka > n, had, { timeout: 90000 }); const b = await s(); cek(`${f} fps stabil: ketajaman grafik kekal`, b === a, `lebar kanvas ${a} -> ${b} px selepas ${(had / f).toFixed(0)} saat`); } finally { await j.tutup(); } }
  };
  // --- iframe asal lain dengan induk boleh skrol ---
  const bingkai = async () => {
    const j = await buka({ w: 390, h: 664, bingkai: true }); try {
      const Y = () => j.p.evaluate(() => scrollY), set = () => j.p.evaluate(() => scrollTo(0, 100)), leret = async q => { await set(); await j.tidur(80); await j.garis(antara(q, { x: q.x, y: q.y - 90 }, 8)); await j.tidur(250); return await Y() - 100; };
      await j.p.evaluate(() => scrollTo(0, 50)); await j.garis(antara({ x: 195, y: 45 }, { x: 195, y: 5 }, 6)); await j.tidur(250); cek('iframe (kawalan): leretan di luar permainan memang menggerakkan induk', await Y() > 60, await Y());
      await j.masuk(); await set(); await j.ketik('.stesen[data-t=bunga]'); await j.F.waitForSelector('.tahap'); await j.tidur(500);
      const tgh = async s => { const r = await j.F.locator(s).first().boundingBox(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; };
      let g = await leret(await tgh('.panel p')); cek('iframe: leretan pada panel pilihan tahap tidak menggerakkan halaman induk', Math.abs(g) < 2, `induk bergerak ${g} px`);
      await set(); await j.F.evaluate(b => { window.__benih = b; }, kecil); await j.ketik('[data-l="1"]'); await j.sedia();
      // debug() memberi koordinat dalam iframe; tambah kedudukan iframe
      const o = await j.p.evaluate(() => { const r = document.querySelector('iframe').getBoundingClientRect(); return { x: r.x, y: r.y }; }), L = barisan(await j.D()).map(k => ({ x: k.x + o.x, y: k.y + o.y }));
      await j.garis(antara(L[0], L[2], 12)); cek('iframe: leretan pada bunga menanam 3 petak tanpa menggerakkan induk', await j.nyala() === 3 && Math.abs(await Y() - 100) < 2, [await j.nyala(), await Y() - 100]);
      for (const [n, s] of [['kaunter petak', '#bacaan'], ['tajuk cabaran', '#maklum'], ['butang Semak', '#semak']]) { await set(); await j.tidur(100); g = await leret(await tgh(s)); cek(`iframe: leretan pada ${n} tidak menggerakkan halaman induk`, Math.abs(g) < 2, `induk bergerak ${g} px`); }
    } finally { await j.tutup(); }
  };
  // --- helaian penerangan dan hasil pada ketinggian pendek ---
  const helaian = async () => {
    const S = { kristal: terpanjang('kristal', 3), bunga: terpanjang('bunga', 3), arca: terpanjang('arca', 3) };
    for (const [w, h] of semua || process.env.UJI === 'helaian' ? [[360, 640], [390, 664], [360, 560], [844, 390]] : [[360, 560]]) {
      const j = await buka({ w, h }), n = `${w}x${h}`; try {
        await j.masuk();
        const skrol = async nama => {
          const r = await j.F.evaluate(() => { const q = document.querySelector('.panel'), r = q.getBoundingClientRect(); return { x: r.x + r.width / 2, b: Math.min(innerHeight, r.bottom), t: r.top, maks: q.scrollHeight - q.clientHeight }; });
          for (let i = 0; i < 6; i++) { await j.garis(antara({ x: r.x, y: r.b - 14 }, { x: r.x, y: Math.max(r.t + 10, r.b - 190) }, 8)); await j.tidur(120); } await j.tidur(300);
          const z = await j.F.evaluate(() => { const q = document.querySelector('.panel'), u = q.lastElementChild.getBoundingClientRect(); return { top: q.scrollTop, maks: q.scrollHeight - q.clientHeight, bawah: u.bottom }; });
          cek(`${n} ${nama}: jari boleh skrol hingga baris terakhir`, z.top >= z.maks - 2 && z.bawah <= h + 1, z); return r.maks;
        };
        for (const t of h === 640 ? ['kristal', 'bunga', 'arca'] : ['kristal']) {
          await j.pilih(t, 3, S[t]);
          for (let i = 0; i < 4; i++) { await j.ketik('#petunjuk'); await j.tidur(560); }
          await j.F.waitForSelector('.panel', { timeout: 20000 });
          if (t === 'bunga') { await j.tidur(400); await j.F.evaluate(() => { const r = document.querySelector('.ramal input'); r.value = PU.main.p.predict.answer; r.oninput(); }); await j.ketik('[data-ok]'); await j.F.waitForSelector('.panel.rendah'); }
          // gerakan skrol serta-merta selepas helaian muncul
          const m = await j.F.evaluate(() => { const q = document.querySelector('.panel'); return { maks: q.scrollHeight - q.clientHeight, x: q.getBoundingClientRect().x + q.clientWidth / 2, y: innerHeight - 40 }; });
          if (m.maks > 40) { await j.garis(antara({ x: m.x, y: m.y }, { x: m.x, y: m.y - 120 }, 14), 30); await j.tidur(200); const s = await j.F.evaluate(() => document.querySelector('.panel').scrollTop); cek(`${n} penerangan ${t}: skrol sejurus helaian muncul diterima`, s > 5, 'gerakan pertama tiada tindak balas'); }
          await j.tidur(400); const lihat = await j.F.evaluate(() => { const q = document.querySelector('.panel'); q.scrollTop = 0; const e = q.querySelector('.terang').getBoundingClientRect(), b = Math.min(innerHeight, q.getBoundingClientRect().bottom); return Math.round(100 * Math.min(1, Math.max(0, b - e.top) / e.height)); });
          const mm = await skrol(`penerangan ${t}`); if (mm > 0) cek(`${n} penerangan ${t}: butang seterusnya kekal kelihatan selepas membaca hingga habis`, await j.F.evaluate(() => { const r = document.querySelector('[data-ok]').getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.matches('[data-ok]') || false; }), `butang hilang selepas skrol ${mm} px`); console.log(`      (${n} ${t}: ${lihat}% penerangan kelihatan tanpa skrol, baki ${mm} px)`);
          if (h === 560) { // sambung hingga helaian hasil
            for (let k = 0; k < 2; k++) { await j.ketik('[data-ok]'); await j.F.waitForSelector('.panel', { state: 'detached' }); await j.sedia(); for (let i = 0; i < 4; i++) { await j.ketik('#petunjuk'); await j.tidur(560); } await j.F.waitForSelector('.panel.rendah', { timeout: 20000 }); await j.tidur(450); }
            await j.ketik('[data-ok]'); await j.F.waitForSelector('.panel.hasil'); await j.tidur(500); const q = await skrol('hasil'); console.log(`      (${n} hasil: baki skrol ${q} px)`);
            cek(`${n} hasil: kedua-dua butang boleh ditekan jari`, await j.F.evaluate(() => [...document.querySelectorAll('.aksi button')].every(k => { const r = k.getBoundingClientRect(); return r.bottom <= innerHeight && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === k; })));
            await j.ketik('[data-taman]'); await j.F.waitForSelector('.stesen'); await j.sedia(); await j.ketik('#buku'); await j.F.waitForSelector('.senarai'); await j.tidur(450); await skrol('buku penjelajah');
          } else await j.keluar();
        }
      } finally { await j.tutup(); }
    }
  };
  const pilihan = { ganggu, awal, bingkai, helaian, fps }, giliran = pilihan[process.env.UJI] ? [pilihan[process.env.UJI]] : Object.values(pilihan); await Promise.all([0, 1].map(async () => { while (giliran.length) await giliran.shift()(); }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const html = process.argv[2] || FAIL, kod = fs.readFileSync(html), had = [];
  const layan = (port, f) => new Promise(r => { const s = http.createServer((q, z) => { z.setHeader('content-type', 'text/html'); z.end(f()); }); had.push(s); s.listen(port, r); });
  await layan(4620, () => '<!DOCTYPE html><meta name=viewport content="width=device-width"><body style="margin:0;height:2400px"><div style="height:100px"></div><iframe src="http://localhost:4621/#uji" style="border:0;display:block;width:100%;height:664px" sandbox="allow-scripts allow-same-origin"></iframe>'); await layan(4621, () => kod);
  const b = await chromium.launch({ executablePath: fs.existsSync(exe) ? exe : undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const buka = async ({ w, h, fps, bingkai }) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }), p = await c.newPage(); p.setDefaultTimeout(30000);
    await p.addInitScript(f => { Math.random = () => 0; Date.now = () => window.__benih || 17e11; const r = requestAnimationFrame.bind(window); let n = 0, t = -1; window.__rangka = 0; if (f) window.requestAnimationFrame = g => r(a => { if (a !== t) { t = a; window.__rangka = ++n; } g(n * 1000 / f); }); }, fps || 0);
    await p.goto(bingkai ? 'http://127.0.0.1:4620/' : pathToFileURL(html).href + '#uji'); let F = p; if (bingkai) { await p.waitForSelector('iframe'); while (!(F = p.frames().find(f => f.url().includes('4621')))) await p.waitForTimeout(50); }
    await F.waitForSelector('#masuk'); return Object.assign(alat(c, p, F), { tutup: () => c.close() });
  };
  let lulus = 0; const gagal = [], cek = (n, ok, info = '') => { ok ? lulus++ : gagal.push(n); console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${n}${ok || info === '' ? '' : `  [${typeof info === 'string' ? info : JSON.stringify(info)}]`}`); };
  const t = Date.now(); try { await uji({ buka, cek }); } catch (e) { cek('ujian berjalan tanpa ralat', false, e.stack.slice(0, 700)); }
  await b.close(); had.forEach(s => s.close()); console.log(`\n${lulus} lulus, ${gagal.length} gagal, ${((Date.now() - t) / 1000).toFixed(0)} saat`); process.exit(gagal.length ? 1 : 0);
}
