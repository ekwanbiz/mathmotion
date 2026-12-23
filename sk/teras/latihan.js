'use strict';
/* =================== TerokaMath SK · ENJIN LATIHAN ===================
   Setiap bab: latihan.js memanggil latihan(({ R, ambil, pc, px, f, kocok }) => [ {m:[], s:[], k:[]}, ... ]) — satu objek bagi setiap SUB, ikut turutan.
   m = mudah, s = sederhana, k = sukar. Setiap isi ialah fungsi yang memulangkan satu soalan (nombor rawak) atau objek soalan tetap.
   Satu set = 10 soalan: 5 mudah, 3 sederhana, 2 sukar. Panduan: sk/PANDUAN-LATIHAN.md */
(() => {
  const ARAS = { m: 'Mudah', s: 'Sederhana', k: 'Sukar' }, BIL = { m: 5, s: 3, k: 2 };
  const R = (a, b, l = 1) => a + l * Math.floor(Math.random() * (Math.floor((b - a) / l) + 1));
  const ambil = (a, n) => n === undefined ? a[R(0, a.length - 1)] : kocok(a).slice(0, n);
  const pc = (n, d, w = '') => `${w !== '' ? `<span class="lt-w">${w}</span>` : ''}<span class="lt-pc"><i>${n}</i><i>${d}</i></span>`;
  // Pengganggu nombor: buang yang sama dengan jawapan atau bukan positif, ambil n
  const px = (a, calon, n = 3) => { const s = new Set([String(a)]); return calon.filter(x => { const k = String(x); if (s.has(k) || (typeof x === 'number' && !(x >= 0))) return false; s.add(k); return true; }).slice(0, n); };
  const D = { R, ambil, pc, px, f, kocok };
  let BANK = null, L = null;
  const jenis = x => x.p || x.tetap ? 'pilih' : x.pasang ? 'padan' : x.susun ? 'susun' : x.betul ? 'banyak' : 'isi';
  const buat = t => typeof t === 'function' ? t() : t;
  const buatS = t => { for (let i = 0; ; i++) try { return buat(t); } catch (e) { if (i > 30) throw e; } }; // cuba lagi jika nilai rawak tidak sesuai
  const bersihkan = s => String(s).replace(/[\s,]/g, '');
  const sama = (a, b) => { a = bersihkan(a); b = bersihkan(b); return a === b || (/^\d*\.?\d+$/.test(a) && /^\d*\.?\d+$/.test(b) && Math.abs(a - b) < 1e-9); };
  const teks = h => String(h).replace(/&nbsp;|\u00a0/g, ' ').replace(/<svg[\s\S]*?<\/svg>/g, '[gambar]').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  // Ruang ribuan tidak putus baris; jawapan 4 digit ke atas diberi ruang
  const nb = h => /<svg/.test(h) ? h : String(h).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0');
  const ruang = t => /^\d{4,}(\.\d*)?$/.test(t) ? String(t).replace(/^\d+/, m => f(m)).replace(/ /g, '\u00a0') : t;
  // Kira semula setiap ayat matematik dalam jalan kerja, cth. "5 000 − 80 = 4 920"
  const NO = '(?:\\d{1,3}(?: \\d{3})+|\\d+)(?:\\.\\d+)?', KIRA = new RegExp(`(?:^|[^\\d.+−×÷()/%] ?)(${NO}(?: ?[+−×÷] ?${NO})+) ?= ?(${NO})(?! ?[\\d+−×÷/%])`, 'g');
  const kiraSalah = w => { if (/lt-pc|<svg|baki/.test(w)) return ''; for (const [m, e, h] of (' ' + teks(w.replace(/RM ?/g, ''))).matchAll(KIRA)) { const v = Function('return ' + e.replace(/ /g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/(?<![\d.])0+(?=\d)/g, ''))(); if (Math.abs(v - h.replace(/ /g, '')) > 1e-6) return m.trim(); } return ''; };

  function set(i) {
    const B = BANK[i], h = [], ada = new Set();
    for (const a of ['m', 's', 'k']) { let k = [];
      for (let n = 0, c = 0; n < BIL[a] && c < 60; c++) { if (!k.length) k = kocok(B[a]); const x = buatS(k.pop()), id = teks(x.q) + teks(x.g || '') + JSON.stringify(x.a ?? x.pasang ?? x.susun ?? x.betul); if (ada.has(id) && c < 50) continue; ada.add(id); h.push({ ...x, aras: a }); n++; } }
    return h;
  }
  function mula(i) { L = { sub: i, s: set(i), n: 0, h: [] }; mkMod = { depan, balik: jawapan, ulang: () => mula(i), rumah: () => menu('latihan') }; soalan(); }
  function kepala(t, isiBar) { $('#nm').textContent = `${L.sub + 1}. ${SUB[L.sub].nama}`; $('#sp').textContent = t; $('.laluan i').style.width = isiBar * 100 + '%'; $('#rumah').setAttribute('aria-label', 'Senarai latihan'); $('#ulang').setAttribute('aria-label', 'Set soalan baharu'); history.replaceState(null, '', '#latihan'); }
  function muat() { const w = P.querySelector('.lt'); if (!w) return; w.style.zoom = 1; const k = APP.getBoundingClientRect().height / APP.offsetHeight || 1, h = w.getBoundingClientRect().height / k, r = Math.max(adaHP() ? .8 : 0, Math.min(1, (P.clientHeight - 14) / h)); // telefon tegak: tatal jika masih panjang
    w.style.zoom = r; w.dataset.z = r.toFixed(3); }

  function soalan() {
    const x = L.s[L.n], j = jenis(x); bersih(SUB[L.sub].w); document.body.classList.remove('menu'); L.siap = false; L.cuba = 0; L.taip = null;
    kepala(`Soalan ${L.n + 1}/10`, (L.n + 1) / 10); $('#blk').textContent = 'Jawapan'; $('#blk').disabled = false; $('#trs').textContent = L.n === 9 ? 'Tamat' : 'Seterusnya';
    cakap({ pilih: 'Pilih jawapan.', isi: 'Isi jawapan.', padan: 'Tekan kiri, kemudian kanan.', susun: 'Tekan ikut turutan.', banyak: 'Pilih semua yang betul.' }[j]);
    P.innerHTML = `<div class="lt${x.g ? x.lebar ? ' lbr' : ' dgn' : ''}"><div class="lt-kpl"><b>Soalan ${L.n + 1}</b><span class="lt-ar ${x.aras}">${ARAS[x.aras]}</span></div>${x.g ? `<div class="lt-g">${x.g}</div>` : ''}<div class="lt-kn"><div class="lt-q">${nb(x.q)}</div><div class="lt-j"></div></div></div>`;
    ({ pilih, isi: isian, padan, susun, banyak })[j](x, P.querySelector('.lt-j')); muat();
  }
  function salah(b, x) { L.cuba++; if (b) goyang(b); silap(x.t || 'Cuba lagi!'); }
  function selesai(dedah) {
    const x = L.s[L.n], J = P.querySelector('.lt-j'), j = jenis(x); L.siap = true; L.taip = null; L.h[L.n] = !dedah && !L.cuba; $('#blk').disabled = true; $('#trs').classList.add('lagi');
    if (j === 'pilih') J.innerHTML = `<div class="lt-ok">${nb(x.a)}</div>`; if (j === 'isi') J.innerHTML = `<div class="lt-ok">${templat(x, i => `<b>${ruang([].concat(x.a)[i])}</b>`)}</div>`;
    if (x.w) J.insertAdjacentHTML('beforeend', `<div class="lt-lk">${[].concat(x.w).map(w => `<div>${nb(w)}</div>`).join('')}</div>`);
    muat(); dedah ? (ton(440), cakap('Ini jawapannya.')) : betul();
  }
  const jawapan = () => { if (L.siap) return; const x = L.s[L.n], J = P.querySelector('.lt-j'), j = jenis(x);
    if (j === 'padan') J.innerHTML = `<div class="lt-ps siap">${x.pasang.map(([a, b]) => `<div class="kad kata ok">${a}</div><span class="lt-an"></span><div class="kad kata ok">${b}</div>`).join('')}</div>`;
    if (j === 'susun') J.innerHTML = `<div class="baris">${x.susun.map(s => `<div class="kad kata ok">${s}</div>`).join('')}</div>`;
    if (j === 'banyak') J.innerHTML = `<div class="baris">${x.betul.map(s => `<div class="kad kata ok">${s}</div>`).join('')}</div>`;
    selesai(true); };
  function depan() { if (L.n > 9) return menu('latihan'); if (!L.siap) L.h[L.n] = false; if (++L.n > 9) return tamat(); soalan(); }
  function tamat() {
    bersih(SUB[L.sub].w); const n = L.h.filter(Boolean).length; kepala('Selesai', 1); $('#blk').disabled = true; $('#blk').textContent = 'Jawapan'; $('#trs').textContent = 'Senarai';
    P.innerHTML = `<h1 class="tj">Latihan selesai!</h1><div class="baris lt-kp">${L.h.map((h, i) => `<span class="${h ? 'ya' : ''}">${i + 1}</span>`).join('')}</div><div class="lt-pt"><span><i class="ya"></i>Betul kali pertama</span>${n < 10 ? '<span><i></i>Bincang semula</span>' : ''}</div><button type="button" class="bt u" id="lt-lagi">10 soalan baharu</button>`;
    $('#lt-lagi').onclick = () => mula(L.sub); hujan(16); ton(523, 659, 784); gaya('suka'); cakap('Syabas, kelas!');
  }

  /* ---------- jenis soalan ---------- */
  function pilih(x, J) {
    const o = x.tetap ? x.tetap.map(t => [t, t === x.a]) : kocok([[x.a, true], ...x.p.map(p => [p, false])]), pj = Math.max(...o.map(k => teks(k[0]).length));
    J.innerHTML = `<div class="lt-pl${pj > 16 ? ' pj' : ''}">${o.map(([t]) => `<button type="button" class="kad${pj > 7 ? ' kata' : ''}">${nb(t)}</button>`).join('')}</div>`;
    J.querySelectorAll('button').forEach((b, i) => { b.dataset.ok = o[i][1] ? 1 : ''; b.onclick = () => { if (L.siap) return; if (o[i][1]) return selesai(); salah(b, x); b.disabled = true; b.classList.add('lt-x'); }; });
  }
  const templat = (x, k) => (x.f || '{0}').replace(/\{(\d)\}/g, (_, i) => k(+i));
  function isian(x, J) {
    const A = [].concat(x.a), v = A.map(() => ''); let i = 0;
    J.innerHTML = `<div class="lt-is">${templat(x, i => `<button type="button" class="lt-kt" data-i="${i}" aria-label="Petak jawapan ${i + 1}"></button>`)}</div><div class="lt-kk">${['1', '2', '3', '4', '5', '⌫', '6', '7', '8', '9', '0', '.'].map(k => `<button type="button" data-k="${k}"${k === '⌫' ? ' aria-label="Padam"' : ''}>${k}</button>`).join('')}<button type="button" class="sm" data-k="ok">Semak</button></div>`;
    const K = [...J.querySelectorAll('.lt-kt')], lukis = () => K.forEach((k, n) => { const t = v[n]; k.textContent = ruang(t); k.classList.toggle('kini', n === i); });
    K.forEach((k, n) => k.onclick = () => { i = n; k.classList.remove('sl'); lukis(); });
    L.taip = k => { if (L.siap) return;
      if (k === 'ok') { const ks = v.findIndex(t => !t); if (ks >= 0) { i = ks; lukis(); return cakap('Isi petak kosong dahulu.'); }
        const s = v.map((t, n) => !sama(t, A[n])); if (!s.includes(true)) return selesai(); K.forEach((e, n) => e.classList.toggle('sl', s[n])); i = s.indexOf(true); s.forEach((b, n) => { if (b) v[n] = ''; }); lukis(); return salah(null, x); }
      K[i].classList.remove('sl'); if (k === '⌫') v[i] = v[i].slice(0, -1); else if (v[i].length < 9 && !(k === '.' && v[i].includes('.'))) v[i] += k; ton(520); lukis(); };
    J.querySelectorAll('[data-k]').forEach(b => b.onclick = () => L.taip(b.dataset.k)); lukis();
  }
  function padan(x, J) {
    const n = x.pasang.length, ki = kocok([...Array(n).keys()]), ka = kocok([...Array(n).keys()]); let a = null, s = 0;
    J.innerHTML = `<div class="lt-ps">${ki.map((k, i) => `<button type="button" class="kad kata a" data-n="${k}">${nb(x.pasang[k][0])}</button><span class="lt-an"></span><button type="button" class="kad kata b" data-n="${ka[i]}">${nb(x.pasang[ka[i]][1])}</button>`).join('')}</div>`;
    const w = ['#C9F2C2', '#FFE08A', '#BFE0FF', '#E3CCFF', '#FFD0DE'];
    J.querySelectorAll('.a').forEach(b => b.onclick = () => { if (b.dataset.s) return; J.querySelectorAll('.a').forEach(e => e.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); });
    J.querySelectorAll('.b').forEach(b => b.onclick = () => { if (b.dataset.s) return; if (!a) return cakap('Pilih sebelah kiri dahulu.'); if (teks(x.pasang[a.dataset.n][1]) !== teks(x.pasang[b.dataset.n][1]) || x.pasang[a.dataset.n][1] !== x.pasang[b.dataset.n][1]) return salah(b, x);
      [a, b].forEach(e => { e.classList.remove('pilih'); e.dataset.s = 1; e.style.background = w[s]; }); a = null; if (++s === n) selesai(); else { ton(660); cakap('Betul! Seterusnya.'); } });
  }
  function susun(x, J) {
    const n = x.susun.length; let u; do u = kocok([...Array(n).keys()]); while (n > 1 && u.every((k, i) => k === i)); let s = 0;
    J.innerHTML = `<div class="baris lt-pt2">${x.susun.map(() => '<span class="lt-st"></span>').join('')}</div><div class="baris">${u.map(k => `<button type="button" class="kad kata" data-n="${k}">${nb(x.susun[k])}</button>`).join('')}</div>`;
    const S = J.querySelectorAll('.lt-st'); J.querySelectorAll('button').forEach(b => b.onclick = () => { if (b.dataset.s) return; if (x.susun[b.dataset.n] !== x.susun[s]) return salah(b, x); S[s].innerHTML = b.innerHTML; S[s].classList.add('ya'); b.dataset.s = 1; b.style.visibility = 'hidden'; if (++s === n) { b.parentElement.remove(); selesai(); } else { ton(560 + s * 60); muat(); } });
  }
  function banyak(x, J) {
    const o = kocok([...x.betul.map(t => [t, true]), ...x.silap.map(t => [t, false])]); let s = 0;
    J.innerHTML = `<div class="baris">${o.map(([t]) => `<button type="button" class="kad kata">${nb(t)}</button>`).join('')}</div>`;
    J.querySelectorAll('button').forEach((b, i) => { b.dataset.ok = o[i][1] ? 1 : ''; b.onclick = () => { if (L.siap || b.dataset.s) return; if (!o[i][1]) return salah(b, x); b.dataset.s = 1; b.classList.add('ok'); if (++s === x.betul.length) selesai(); else { ton(600 + s * 50); cakap(`${s} betul. Cari lagi!`); } }; });
  }
  addEventListener('keydown', e => { if (!L || !L.taip || !mkMod || !P.querySelector('.lt-kk') || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key === 'Backspace' ? '⌫' : e.key === 'Enter' ? 'ok' : e.key; if (/^[\d.]$|^⌫$|^ok$/.test(k)) { e.preventDefault(); L.taip(k); } });
  addEventListener('resize', () => { if (mkMod) muat(); });

  /* ---------- pendaftaran bab dan semakan ujian ---------- */
  window.latihanAlat = { ...D, bank: () => BANK, buatS, jenis, templat, ruang, nb, teks, bersihkan, muat }; // games.js dan ujian
  window.latihan = bina => { BANK = bina(D);
    mkISI.latihan = b => `<div class="mk-grid${SUB.length > 6 ? ' b4' : ''}">${SUB.map((s, i) => `<button type="button" class="mk-kad" style="--c:${mkWK[i % 8]};--w:${s.w}"><span class="mk-top"><span class="mk-no">${b}.${i + 1}</span><span class="mk-bil">10 soalan</span></span><b class="mk-nm">${s.nama}</b><span class="si" aria-hidden="true">${s.i}</span></button>`).join('')}</div>`;
    mkMula.latihan = mula; if (location.hash === '#latihan') menu('latihan'); };
  // Semak setiap templat n kali. Pulangkan senarai ralat dan contoh teks.
  window.latihanSemak = (n = 60) => { const er = [], ct = []; if (BANK.length !== SUB.length) er.push(`BANK ${BANK.length} subtopik, SUB ${SUB.length}`);
    BANK.forEach((B, i) => { for (const a of ['m', 's', 'k']) { const T = B[a] || [], had = { m: 3, s: 3, k: 2 }[a]; if (T.length < had) er.push(`${i + 1}${a}: ${T.length} templat, perlu ${had}`);
      T.forEach((t, k) => { const id = `${i + 1}${a}${k + 1}`, c = []; for (let r = 0; r < (typeof t === 'function' ? n : 1); r++) { let x; const E = m => { if (!er.some(e => e.startsWith(`${id}: ${String(m).split(' ')[0]}`))) er.push(`${id}: ${m} :: ${teks(x && x.q || '').slice(0, 90)}`); };
        try { x = buat(t); } catch (e) { er.push(`${id}: ${e.message}`); break; }
        const s = JSON.stringify(x), j = jenis(x); if (/undefined|NaN|Infinity|\[object/.test(s)) E('undefined/NaN'); if (!x.q) E('tiada q'); if (teks(x.q).length > 170) E('soalan terlalu panjang ' + teks(x.q).length); [].concat(x.w || []).flatMap(w => String(w).split('<br>')).forEach(w => { const k = kiraSalah(w); if (k) E('kiraan salah: ' + k); }); if (/\d\.\d{5,}/.test(teks(s))) E('perpuluhan kotor');
        if (j === 'pilih') { const o = x.tetap || [x.a, ...x.p]; if (x.a === undefined) E('tiada a'); if (o.length < 2 || o.length > 6) E('bilangan pilihan ' + o.length); if (!x.tetap && x.p.length < 2) E('pilihan kurang'); if (new Set(o.map(String)).size !== o.length) E('pilihan berulang ' + o.map(teks)); if (x.tetap && !x.tetap.includes(x.a)) E('a tiada dalam tetap'); }
        if (j === 'isi') { const A = [].concat(x.a), K = [...new Set((x.f || '{0}').match(/\{\d\}/g) || [])]; if (x.a === undefined) E('tiada a'); if (K.length !== A.length) E('bilangan petak'); A.forEach(v => { if (!/^\d+(\.\d+)?$/.test(bersihkan(v))) E('jawapan bukan nombor: ' + v); if (bersihkan(v).length > 9) E('jawapan terlalu panjang ' + v); }); }
        if (j === 'padan') { if (x.pasang.length < 3 || x.pasang.length > 5) E('bilangan pasangan'); if (new Set(x.pasang.map(p => p[0])).size !== x.pasang.length || new Set(x.pasang.map(p => p[1])).size !== x.pasang.length) E('pasangan berulang'); }
        if (j === 'susun' && (x.susun.length < 3 || x.susun.length > 6 || new Set(x.susun).size !== x.susun.length)) E('susun berulang atau bilangan'); if (j === 'banyak' && (!x.silap || !x.silap.length || new Set([...x.betul, ...x.silap]).size !== x.betul.length + x.silap.length)) E('banyak berulang');
        if ((j === 'isi' || j === 'pilih') && a !== 'm' && !x.w) E('tiada jalan kerja'); if (r < 3) c.push(x); }
        c.forEach((x, r) => ct.push(`${id}.${r} [${jenis(x)}] ${teks(x.q)}${x.g ? ' {' + teks(x.g).slice(0, 80) + '}' : ''} => ${x.p || x.tetap ? teks(x.a) + ' | ' + (x.p || x.tetap).map(teks).join(' / ') : x.pasang ? x.pasang.map(p => p.map(teks).join('=')).join('; ') : x.susun ? x.susun.map(teks).join(' > ') : x.betul ? x.betul.map(teks).join(', ') + ' BUKAN ' + x.silap.map(teks).join(', ') : teks(templat(x, q => [].concat(x.a)[q]))}${x.w ? ' || ' + [].concat(x.w).map(teks).join(' ; ') : ''}`)); }); } });
    return { er: [...new Set(er)].slice(0, 80), ct }; };
  // Ujian: papar templat tertentu
  window.latihanPapar = (i, a, k) => { L = { sub: i, s: Array.from({ length: 10 }, () => ({ ...buatS(BANK[i][a][k]), aras: a })), n: 0, h: [] }; mkMod = { depan, balik: jawapan, ulang: () => mula(i), rumah: () => menu('latihan') }; soalan(); return jenis(L.s[0]); };
  window.latihanJawab = () => { const x = L.s[L.n]; return { j: jenis(x), a: [].concat(x.a ?? []).map(bersihkan), n: x.pasang ? x.pasang.length : x.susun ? x.susun.length : 0 }; };
  window.latihanBil = () => BANK.map(B => ({ m: B.m.length, s: B.s.length, k: B.k.length }));
})();
