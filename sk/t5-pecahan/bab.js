'use strict';
/* Tahun 5 · Bab 2: Pecahan, Perpuluhan dan Peratus. Buku teks hlm 65–90.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 5 · Bab 2', tajuk: 'Pecahan, Perpuluhan dan Peratus' };

/* ==================== PECAHAN BERTINGKAT ====================
   pr('1 + [1 × 2|3 × 2] = 2/6') → setiap a/b atau [atas|bawah] dilukis bertingkat, tidak sebaris. */
const PER = ['', '', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh'];
const namaPc = (a, b) => `${kataTeks(+a)} per${b == 100 ? 'seratus' : PER[b]}`;
const pc = (a, b) => `<span class="pc" ${/^\d+$/.test(a + b) && PER[b] || b == 100 ? `role="img" aria-label="${namaPc(a, b)}"` : ''}><i>${a}</i><i>${b}</i></span>`;
const pr = t => String(t).replace(/\[([^|\]]+)\|([^\]]+)\]/g, (_, a, b) => pc(a, b)).replace(/(?<![\w<"'/])(\d+)\/(\d+)/g, (_, a, b) => pc(a, b));
const fpb = (a, b) => b ? fpb(b, a % b) : a;

/* ==================== ENJIN BENTUK LAZIM PERPULUHAN (hingga 3 tempat perpuluhan) ====================
   Nombor diberi sebagai teks supaya sifar tambahan diwarnakan. nmT(0) = sa, positif = selepas titik perpuluhan. */
let _id = 0;
const NTP = ['ribu', 'ratus', 'puluh', 'sa', 'persepuluh', 'perseratus', 'perseribu'], nmT = r => NTP[r + 3], klT = r => ['r', 't', 'p', 's', 'sp', 'sr', 'sb'][r + 3];
// grid nilai tempat. baris: [{d: digit, s: simbol, g: garis di atas}]
function petak(id, n, baris, { m = 1, kpl = true, c = 72, h = 60, dp = 1 } = {}) {
  const u0 = n - dp - 1, tmp = i => nmT(i - u0), kls = i => klT(i - u0);
  const D = baris.map(b => String(b.d ?? '').padStart(n, ' '));
  return `<div class="lz" id="${id}" style="--m:${m};--c:${c}px;--h:${h}px"><div class="lk tn">${kpl ? '<small></small>' : ''}<div class="td"></div>${baris.map(b => `<b class="${b.g ? 'g' : ''}">${b.s || '&nbsp;'}</b>`).join('')}</div>${Array.from({ length: n }, (_, i) => `<div class="lk ${kls(i, n)}"${i !== u0 || !dp ? '' : ' data-k="0"'}>${kpl ? `<small>${tmp(i, n)}</small>` : ''}<div class="td" data-t="${i}"></div>${baris.map((b, r) => `<b class="${b.g ? 'g' : ''}${i !== u0 || !dp || b.kosong ? '' : ' d'}" data-r="${r}" data-c="${i}">${D[r][i] === ' ' ? '&nbsp;' : b.z !== undefined && i > b.z ? `<span class="u">${D[r][i]}</span>` : D[r][i]}</b>`).join('')}</div>`).join('')}</div>`;
}
function Lazim(op, S, o = {}) {
  const tp = S.map(x => (String(x).split('.')[1] || '').length), dp = Math.max(...tp), N = S.map((x, i) => op === '×' && i ? +x : Math.round(x * 10 ** dp)), tk = v => (v / 10 ** dp).toFixed(dp), pd = v => String(v).padStart(dp + 1, '0');
  const id = 'lz' + ++_id, hasil = op === '+' ? N.reduce((a, b) => a + b) : op === '−' ? N[0] - N[1] : N[0] * N[1];
  const n = Math.max(...[hasil, ...N].map(x => pd(x).length)), u0 = n - dp - 1, tmp = c => nmT(c - u0), T = c => `<span class="${klT(c - u0)}">${tmp(c)}</span>`, cari = o.cari ?? N.length, ev = [];
  const dg = x => { const s = pd(x); return Array.from({ length: n }, (_, i) => i < n - s.length ? null : +s[i - n + s.length]); };
  const D = N.map((x, i) => op === '×' && i ? Array.from({ length: n }, (_, c) => c === n - 1 ? x : null) : dg(x)), R = dg(hasil), sasar = o.cari === undefined ? R : D[cari];
  if (op === '−') {
    const k = D[0].map(x => x || 0);
    for (let c = n - 1; c >= 0; c--) {
      if (sasar[c] === null) break; const b = D[1][c] || 0;
      while (k[c] < b) { let i = c - 1; while (!k[i]) i--; k[i]--; k[i + 1] += 10; ev.push({ j: 'tukar', c, dari: i, a: k[i], b: k[i + 1], kata: `Tukar 1 ${tmp(i, n)} kepada 10 ${tmp(i + 1, n)}.` }); }
      ev.push({ j: 'isi', c, v: sasar[c], kata: `${k[c]} − ${b} = ${k[c] - b} ${T(c, n)}`, tip: o.cari === undefined ? `${k[c]} tolak ${b}?` : `${k[c]} tolak berapa jadi ${R[c] || 0}?` });
    }
  } else {
    let bawa = 0;
    for (let c = n - 1; c >= 0; c--) {
      if (sasar[c] === null) break;
      const X = op === '+' ? D.map(d => d[c]).filter(x => x !== null) : [], m = D[0][c], lama = bawa;
      const j = op === '+' ? X.reduce((a, b) => a + b, 0) + bawa : (m === null ? 0 : m * N[1]) + bawa;
      bawa = Math.floor(j / 10);
      const kira = op === '+' ? (lama ? [lama, ...X] : X).join(' + ') : m === null ? '' : `${N[1]} × ${m}${lama ? ' + ' + lama : ''}`;
      const sm = kira && kira !== String(j) ? `${kira} = ${j}` : j;
      ev.push({ j: 'isi', c, v: sasar[c], bawa, kata: `${sm} ${T(c, n)}${bawa ? `, bawa ${bawa}` : ''}`, tip: o.cari === undefined ? `${kira || lama} = ?` : `${X[0] + lama} tambah berapa jadi ${j}?` });
    }
  }
  const tukar = ev.filter(e => e.j === 'tukar'), sus = Array(n).fill(0); tukar.forEach(e => { sus[e.dari]++; sus[e.c === e.dari + 1 ? e.c : e.dari + 1]++; });
  const m = op === '−' ? Math.max(...sus) : ev.some(e => e.bawa) ? 1 : 0;
  const html = petak(id, n, [...N.map((x, i) => ({ d: i === cari ? '' : op === '×' && i ? x : pd(x), kosong: op === '×' && i, z: op !== '×' && tp[i] < dp ? u0 + tp[i] : undefined, s: i === N.length - 1 ? op : '' })), { d: o.cari === undefined ? '' : pd(hasil), g: true }], { m, dp, ...o });
  const el = q => document.querySelector(`#${id} ${q}`), sel = c => el(`[data-r="${cari}"][data-c="${c}"]`);
  const tanda = (c, v) => { const t = el(`[data-t="${c}"]`), atas = t.lastElementChild || el(`[data-r="0"][data-c="${c}"]`); if (op === '−') atas.classList.add('x'); t.insertAdjacentHTML('beforeend', `<span class="muncul">${v}</span>`); };
  return { html, tmp, dp, ev, hasil, teks: tk(hasil), n, sel, sorok() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(b => b.style.visibility = 'hidden'); }, buka() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(b => b.style.visibility = ''); },
    buat(e) { if (e.j === 'tukar') { tanda(e.dari, e.a); tanda(e.dari + 1, e.b); } else { const s = sel(e.c); s.innerHTML = `<span class="muncul">${e.v}</span>`; s.style.display = ''; if (e.bawa) tanda(e.c - 1, e.bawa); } } };
}
// darab perpuluhan dengan nombor dua digit: darab sa, darab puluh, jumlahkan
function DarabP(S, b, o = {}) {
  const dp = (S.split('.')[1] || '').length, a = +S.replace('.', '');
  const id = 'dp' + ++_id, hasil = a * b, n = String(hasil).length, A = String(a).split('').map(Number).reverse(), B1 = [b % 10, Math.floor(b / 10)], ev = [], siri = [[], []];
  B1.forEach((m, r) => { if (r) { ev.push({ j: 'isi', r: 3, c: n - 1, v: 0, awal: 1, kata: `Darab <span class="p">puluh</span>: tulis 0 di <span class="s">sa</span>`, ck: 'Sekarang darab puluh.', tip: 'Darab puluh. Tulis 0 dahulu.' }); siri[1][n - 1] = 0; } let bw = 0;
    A.forEach((x, i) => { const j = m * x + bw, lama = bw, c = n - 1 - i - r, hj = i === A.length - 1; bw = Math.floor(j / 10); siri[r][c] = j % 10;
      ev.push({ j: 'isi', r: 2 + r, c, v: j % 10, bw: hj ? 0 : bw, tc: n - 2 - i, kata: `${m} × ${x}${lama ? ' + ' + lama : ''} = ${j}`, ck: r ? 'Darab puluh.' : 'Darab sa.', tip: `${m} × ${x}${lama ? ' + ' + lama : ''} = ?` });
      if (hj && bw) { siri[r][c - 1] = bw; ev.push({ j: 'isi', r: 2 + r, c: c - 1, v: bw, sisa: 1, tip: `Simpanan ${bw}.` }); } }); });
  let bw = 0; for (let c = n - 1; c >= 0; c--) { const X = [bw, siri[0][c], siri[1][c]].filter((x, i) => i ? x !== undefined : x), j = X.reduce((p, q) => p + q, 0); bw = Math.floor(j / 10); ev.push({ j: 'isi', r: 4, c, v: j % 10, bt: bw, sisa: c < n - 1, kata: `${f(a * B1[0])} + ${f(a * B1[1] * 10)} = ${f(hasil)}`, ck: 'Jumlahkan hasil darab.', tip: X.length > 1 ? `${X.join(' + ')} = ?` : 'Turunkan.' }); }
  const s1 = ev.some(e => e.r === 2 && e.bw), s2 = ev.some(e => e.r === 3 && e.bw), m = s1 + s2;
  const html = petak(id, n, [{ d: S.replace('.', '') }, { d: b, s: '×', kosong: 1 }, { g: true, kosong: 1 }, { s: '+', kosong: 1 }, { g: true }], { m, dp, ...o }), sel = (c, e) => document.querySelector(`#${id} [data-r="${e.r}"][data-c="${c}"]`);
  return { html, ev, hasil, n, dp, teks: String(+(hasil / 10 ** dp).toFixed(dp)), sel, sorok() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(x => x.style.visibility = 'hidden'); }, buka() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(x => x.style.visibility = ''); },
    buat(e) { const td = c => document.querySelector(`#${id} [data-t="${c}"]`); if (e.awal && s1) document.querySelectorAll(`#${id} .td`).forEach(t => { if (!t.children.length) t.innerHTML = '<span style="visibility:hidden">0</span>'; });
      const s = sel(e.c, e), w = s.querySelector('.bw'); s.innerHTML = `<span class="muncul">${e.v}</span>`; if (w) s.append(w); if (e.bw) td(e.tc).insertAdjacentHTML('beforeend', `<span class="muncul">${e.bw}</span>`); if (e.bt) sel(e.c - 1, { r: 2 }).insertAdjacentHTML('beforeend', `<i class="bw muncul" style="font-style:normal">${e.bt}</i>`); } };
}
// bahagi perpuluhan: S teks ('2.00'), titik perpuluhan selajur
function Bahagi(S, b, o = {}) {
  const ts = String(S).replace('.', ''), a = +ts, u0 = String(S).includes('.') ? S.indexOf('.') - 1 : ts.length - 1, tmp = i => nmT(i - u0), kls = i => klT(i - u0), T = i => `<span class="${kls(i)}">${tmp(i)}</span>`, tkA = ts.length - 1 - u0;
  const id = 'bh' + ++_id, d = ts.split(''), n = d.length, W = 50, G = 40, ox = String(b).length * 22 + 48, x = i => ox + i * W + W / 2, y = r => 34 + r * G, ev = [];
  let i = 0, k = +d[0]; while (k < b && i < u0) k = k * 10 + +d[++i];
  let br = 2; const q0 = i;
  for (; i < n; i++) {
    const v = Math.floor(k / b), h = v * b, s = k - h, t = tmp(i, n);
    ev.push({ j: 'isi', c: i, v, h, r: br, kata: `${f(k)} ${T(i, n)} ÷ ${f(b)} = ${v} ${T(i, n)}${s ? ` baki ${f(s)}` : ''}`, tip: `Berapa kali ${f(b)} dalam ${f(k)}?` });
    ev.push({ j: 'turun', c: i, r: br + 1, s: i < n - 1 ? String(s) + d[i + 1] : String(s), e: i < n - 1 ? i + 1 : i, akhir: i === n - 1, kata: i < n - 1 ? `Baki ${f(s)}. Turunkan ${d[i + 1]}.` : s ? `Baki ${f(s)}.` : 'Tiada baki.' });
    if (i < n - 1) k = s * 10 + +d[i + 1]; br += 2;
  }
  const tg = 34 + (br - 1) * G + 14, lb = x(n - 1) + W / 2 + 12, t = Math.min(o.t || 400, tg);
  const tulis = (s, e, r, c = '') => [...String(s)].map((z, j) => `<text class="muncul ${c}" x="${x(e - String(s).length + 1 + j)}" y="${y(r)}" font-size="34">${z}</text>`).join('');
  const ttk = r => `<circle class="muncul" cx="${x(u0) + W / 2}" cy="${y(r) - 4}" r="5" fill="#23304A"/>`;
  const html = `<svg class="bh" id="${id}" viewBox="0 0 ${lb} ${tg}" style="height:${t}px;width:${Math.round(lb * t / tg) + 32}px" role="img" aria-label="${S} bahagi ${f(b)}"><text x="${ox / 2 - 8}" y="${y(1)}" font-size="34">${b}</text><path d="M${ox - 12} ${y(1) + 8}q14 -20 0 -${G - 2}H${lb - 4}" fill="none" stroke="#23304A" stroke-width="4" stroke-linecap="round"/><g class="dv">${tulis(ts, n - 1, 1)}${tkA ? ttk(1) : ''}</g>${Array.from({ length: n - q0 }, (_, j) => `<rect data-q="${q0 + j}" x="${x(q0 + j) - 19}" y="3" width="38" height="37" rx="8" fill="none"/>`).join('')}<g class="is"></g></svg>`;
  const isi = h => document.querySelector(`#${id} .is`).insertAdjacentHTML('beforeend', h);
  return { html, ev, hasil: Math.floor(a / b), baki: a % b, teks: String(+(Math.floor(a / b) / 10 ** tkA).toFixed(tkA)), tmp, n, sel: c => document.querySelector(`#${id} [data-q="${c}"]`), sorok() { document.querySelector(`#${id} .dv`).style.visibility = 'hidden'; }, buka() { document.querySelector(`#${id} .dv`).style.visibility = ''; }, buat(e) {
    if (e.j === 'isi') { if (tkA && !document.querySelector(`#${id} .t0`)) isi(`<g class="t0">${ttk(0)}</g>`); const L = String(e.h).length; isi(tulis(e.v, e.c, 0, kls(e.c, n)) + tulis(e.h, e.c, e.r) + `<text x="${x(e.c - L) + 6}" y="${y(e.r)}" font-size="34">−</text><path d="M${x(e.c - L) - 4} ${y(e.r) + 9}H${x(e.c) + 20}" stroke="#23304A" stroke-width="3"/>`); }
    else isi(tulis(e.s, e.e, e.r) + (e.akhir ? '' : `<path d="M${x(e.e)} ${y(1) + 8}V${y(e.r) - 32}m-6-7 6 8 6-8" fill="none" stroke="#1668B8" stroke-width="3"/>`)); } };
}
const jwp = L => f0(L.teks);
const ANAK = `<svg class="arw" viewBox="0 0 58 90" aria-hidden="true"><path d="M4 76C40 76 14 16 46 16m-12-12 14 12-14 12" fill="none" stroke="#E0325C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// langkah penerangan: satu kiraan, kotak kiraan di sebelah kanan
const kotak = h => { const k = P.querySelector('.kpt'); k.insertAdjacentHTML('beforeend', `<div>${h}</div>`); };
const jalan = L => L.ev.map(e => () => { L.buat(e); if (e.j === 'isi') { kotak(e.kata); cakap(L.tmp(e.c)[0].toUpperCase() + L.tmp(e.c).slice(1) + '.'); } else cakap(e.kata); });
const akhir = (h, t) => () => { P.querySelector('.kpt').insertAdjacentHTML('beforeend', `<div class="hasil">${h}</div>`); cakap(t || 'Baca jawapan bersama-sama.'); };
const ajar = L => () => papar(`<div class="kerja">${L.html}<div class="kpt"></div></div>`);
const semua = L => L.ev.forEach(e => L.buat(e));
// digit yang hanya diturunkan (tiada nombor di bawah, tiada simpanan) disatukan dengan langkah sebelumnya
const kumpul = L => { const K = []; L.ev.forEach(e => { const z = K[K.length - 1], y = z && z[z.length - 1]; if (z && ((e.j === 'tukar' && y.j === 'tukar') || (y.j === 'isi' && (e.sisa || e.turun || e.j === 'turun')))) z.push(e); else K.push([e]); }); return K.map(z => () => { z.forEach(e => L.buat(e)); cakap(z[0].kata); }); };
const bersambung = (L1, L2) => [() => { papar(`<div class="kerja">${L1.html}${ANAK}${L2.html}</div>`); L2.sorok(); }, ...kumpul(L1), () => { L2.buka(); cakap('Bawa jawapan ke sini.'); }, ...kumpul(L2)];
/* murid mengira di depan: isi digit dari sa dengan pad nombor. Soalan: {a: ayat, L: () => [kiraan...]} */
function cubaKira(S) {
  let q = 0; const ini = kini, w = papar('<div class="cuba"></div>');
  const mula = () => {
    const { a, L: buat, u = '' } = S[q], L = buat(), adaTolak = L.some(l => l.ev.some(e => e.j === 'tukar')); let l = 0, e = 0, sudah = false;
    w.innerHTML = `<div class="tny nw">${a.replace('?', '<span class="lb jw" style="min-height:0;min-width:84px;background:#FFE27A">?</span>')}</div><div class="kerja">${L.map(x => x.html).join(ANAK)}<div class="pdk">${[7, 8, 9, 4, 5, 6, 1, 2, 3, 0].map(x => `<button type="button" class="kad" data-v="${x}"${x || adaTolak ? '' : ' style="grid-column:2"'}>${x}</button>`).join('')}${adaTolak ? '<button type="button" class="kad lbr" data-v="tukar">Tukar</button>' : ''}</div></div>`;
    L.slice(1).forEach(x => x.sorok());
    const tanda = on => { const E = L[l].ev.slice(e).find(z => z.j === 'isi'), s = E && L[l].sel(E.c, E); if (!s) return; if (s.tagName === 'rect') s.setAttribute('fill', on ? '#FFE27A' : 'none'); else s.classList.toggle('kini', on); };
    const maju1 = () => { tanda(false); L[l].buat(L[l].ev[e++]); while (L[l].ev[e] && L[l].ev[e].j === 'turun') L[l].buat(L[l].ev[e++]);
      if (e === L[l].ev.length) { if (++l === L.length) { sudah = true; w.querySelector('.jw').innerHTML = S[q].j ? S[q].j : jwp(L[l - 1]); w.querySelector('.jw').style.background = '#C9F2C2'; if (++q === S.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 1700); } return; } e = 0; L[l].buka(); }
      tanda(true); ton(560 + e * 30); };
    w.querySelectorAll('.pdk .kad').forEach(b => b.onclick = () => { if (sudah) return; const z = L[l].ev[e], v = b.dataset.v;
      if (v === 'tukar') { if (z.j !== 'tukar') { goyang(b); return silap('Cukup. Terus tolak.'); } cakap(z.kata); return maju1(); }
      if (z.j === 'tukar') { goyang(b); return silap('Tidak cukup. Tekan Tukar.'); }
      if (+v !== z.v) { goyang(b); return silap(z.tip); } cakap(z.kata); maju1(); });
    tanda(true); cakap(u || (L[0].baki === undefined ? 'Mula dari kanan.' : 'Mula dari kiri.'));
  };
  mula();
}
const cL = (op, N, o) => ({ a: o && o.cari ? `${N[0]} ${op} ? = ${+Lazim(op, N).teks}` : `${op === '×' ? `${N[1]} × ${N[0]}` : N.join(` ${op} `)} = ?`, j: o && o.cari ? N[o.cari] : '', L: () => [Lazim(op, N, { c: 74, h: 56, kpl: false, ...o })], u: o && o.cari ? 'Cari pasangan nombor.' : 'Mula dari kanan.' });
/* selesaikan masalah: situasi, diberi, dicari, rajah, kira, jawapan */
function masalah({ gbr, cerita, diberi, dicari, rajah, L, ayat: ay, jawab, semak }) {
  const K = h => () => P.querySelector('.df').insertAdjacentHTML('beforeend', h);
  belajar([() => papar(`<div class="kad kata muncul" style="display:flex;gap:26px;align-items:center;font-size:34px;max-width:1060px">${gbr}<span>${cerita}</span></div>`),
    () => { P.lastElementChild.remove(); papar('<div class="kerja" style="align-items:flex-start"><div class="df"></div></div>'); K(`<div><em>Diberi</em><span>${diberi}</span></div>`)(); cakap('Apa yang diberi?'); },
    () => { K(`<div><em>Dicari</em><span>${dicari}</span></div>`)(); cakap('Apa yang dicari?'); },
    () => { K(`<div style="display:block">${rajah}</div>`)(); cakap('Lukis gambar rajah.'); },
    () => { P.querySelector('.kerja').insertAdjacentHTML('beforeend', L.map(l => l.html).join(ANAK)); L.slice(1).forEach(l => l.sorok()); cakap(pr(`${ay} = ?`)); },
    ...L.flatMap(l => l.baris ? l.ev.map((e, j) => () => { l.buat(e); if (j === l.ev.length - 1) cakap(pr(`Jawapan ${jwp(l)}.`)); }) : [() => { l.buka(); semua(l); cakap(`Jawapan ${jwp(l)}.`); }]),
    () => { K(`<div style="background:#FFF3B0"><span>${jawab}</span></div>`)(); cakap(semak); }]);
}
// kiraan pecahan baris demi baris, susunannya ikut contoh buku

/* ==================== RAJAH ==================== */
const W1 = '#5AB4F0', W2 = '#FF8A9A', W3 = '#FFC857', W4 = '#9ADB8A', W5 = '#C7A6F0';
// jalur b petak; warna: [[bilangan, warna], ...]; lbl: tulis 1/b dalam petak berwarna
function jalur(b, warna, { w = 560, h = 70, lbl = true, fs = 24 } = {}) {
  const L = warna.flatMap(([n, c]) => Array(n).fill(c));
  return `<div class="js" style="width:${w}px;height:${h}px;font-size:${fs}px">${Array.from({ length: b }, (_, i) => `<span style="${L[i] ? `background:${L[i]}` : ''}">${lbl && L[i] ? pc(1, b) : ''}</span>`).join('')}</div>`;
}
const baris = (l, j) => `<div class="pr"><span class="pcs">${pr(l)}</span>${j}</div>`;
// bulatan b bahagian; k bahagian pertama berwarna
function bulat(b, k, { s = 170, w = W3, tekan = false } = {}) {
  const t = i => { const a = i / b * 2 * Math.PI - Math.PI / 2; return [100 + 92 * Math.cos(a), 100 + 92 * Math.sin(a)]; };
  return `<svg width="${s}" height="${s}" viewBox="0 0 200 200" role="${tekan ? 'group' : 'img'}" aria-label="Bulatan, ${k} daripada ${b} bahagian berwarna">${b === 1 ? `<circle cx="100" cy="100" r="92" fill="${k ? w : '#fff'}" stroke="#23304A" stroke-width="5"/>` : Array.from({ length: b }, (_, i) => { const [x, y] = t(i), [u, v] = t(i + 1); return `<path data-i="${i}" ${tekan && i < k ? `role="button" tabindex="0" aria-label="Bahagian ${i + 1}" style="cursor:pointer"` : ''} d="M100 100 ${x} ${y}A92 92 0 0 1 ${u} ${v}z" fill="${i < k ? w : '#fff'}" stroke="#23304A" stroke-width="5" stroke-linejoin="round"/>`; }).join('')}</svg>`;
}
// petak seratus, diwarnakan lajur demi lajur
const p100 = (warna, s = 300) => { const L = warna.flatMap(([n, c]) => Array(n).fill(c)); return `<div class="p100" role="img" aria-label="Petak seratus, ${L.length} petak berwarna" style="width:${s}px;height:${s}px;grid-template-rows:repeat(10,1fr);grid-auto-flow:column">${Array.from({ length: 100 }, (_, i) => `<i${L[i] ? ` style="background:${L[i]}"` : ''}></i>`).join('')}</div>`; };
// garis nombor n selang; lbl(i, x) melukis label
function grs(n, lbl, isi, { t = 170, a = 0 } = {}) { const x = i => 50 + i / n * 800; return { x, svg: `<svg class="garis" viewBox="0 ${a} 900 ${t}" role="img" aria-label="Garis nombor"><path d="M20 90H880" stroke="#23304A" stroke-width="5" stroke-linecap="round"/>${Array.from({ length: n + 1 }, (_, i) => `<path d="M${x(i)} 78v24" stroke="#23304A" stroke-width="4"/>${lbl(i, x(i))}`).join('')}${isi(x)}</svg>` }; }
const lp = (b, fs = 28) => (i, x) => { const y = 102 + fs * .95, t = (v, Y) => `<text x="${x}" y="${Y}" text-anchor="middle" font-size="${fs}">${v}</text>`; return i ? `${t(i, y)}<path d="M${x - fs * .62} ${y + 7}h${fs * 1.24}" stroke="#23304A" stroke-width="3"/>${t(b, y + 7 + fs * .92)}` : t(0, y); };

/* ==================== AKTIVITI ==================== */
// soalan pilihan dengan pecahan bertingkat: [soalan, jawapan, pilihan, petunjuk, rajah]
function soalP(S) {
  let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:22px"></div>');
  const tanya = () => { const [t, j, p, tip, atas = ''] = S[q], pjg = p.some(x => x.length > 12); let k = false; w.innerHTML = `${atas ? `<div class="kerja">${atas}</div>` : ''}<div class="tny">${pr(t)}</div><div class="baris">${p.map(x => `<button type="button" class="kad${pjg ? ' kata' : ''}" data-v="${x}" style="min-width:130px">${pr(x)}</button>`).join('')}</div>`;
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (k) return; if (b.dataset.v !== j) { goyang(b); return silap(tip && pr(tip)); } k = true; b.classList.add('ok'); if (++q === S.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, 1300); } }); };
  tanya();
}
// warnakan petak seratus sehingga cukup, kemudian Semak
function warnakan(Q) {
  let q = 0; const ini = kini, w = papar('<div class="kerja" style="gap:50px"></div>');
  const mula = () => { const { t, n, w: c, j } = Q[q]; let k = 0, tutup = false;
    w.innerHTML = `<div id="pt"></div><div class="cuba" style="gap:16px"><div class="hasil" style="font-size:${t.includes('/') ? 36 : 48}px">${pr(t)}</div><div class="tny" id="bl" style="font-size:40px"></div><div class="baris" style="width:360px">${[10, 1, -10, -1].map(v => `<button type="button" class="kad" data-v="${v}" style="width:150px;padding:8px 0">${v > 0 ? '+' : '−'} ${Math.abs(v)}</button>`).join('')}</div><button type="button" class="bt u" id="sk">Semak</button></div>`;
    const l = () => { $('#pt').innerHTML = p100([[k, c]], 380); $('#bl').textContent = `${k} petak`; }; l(); cakap('Warnakan petak, kemudian Semak.');
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (tutup) return; k = Math.max(0, Math.min(100, k + +b.dataset.v)); ton(400 + k * 4); l(); });
    $('#sk').onclick = () => { if (tutup) return; if (k !== n) return silap(`${k} petak. Betulkah?`); tutup = true; w.querySelector('.baris').remove(); $('#sk').outerHTML = H(pr(j)); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 2000); } }; };
  mula();
}
// penerangan: rajah di kiri (#kr), kiraan di kanan; gerak[i] mengubah rajah pada baris ke-i
const terang = (rajah, L, gerak) => [() => { papar(`<div class="kerja" style="gap:46px"><div id="kr" style="display:grid;gap:14px">${rajah}</div>${L.html}</div>`); L.buat(L.ev[0]); }, ...L.ev.slice(1).map((e, i) => () => { L.buat(e); gerak[i](); })];
const kr = h => { $('#kr').innerHTML = h; };
const kecil = () => P.querySelector('.ingat').classList.add('kcl');
const kd = h => P.querySelector('.df').insertAdjacentHTML('beforeend', `<div style="font-size:32px">${h}</div>`);
const is0 = (id, c, v) => { P.querySelector(`#${id} b[data-c="${c}"]`).innerHTML = `<span class="muncul">${v}</span>`; };

/* rajah bar */
function bar(bhg, bawah, atas = '') {
  const j = bhg.reduce((a, b) => a + b[0], 0), S0 = bhg.map(b => Math.max(b[0] / j, .17)), W = 500 / S0.reduce((a, b) => a + b); let x = 10, u = 0;
  const ank = (a, b, y) => `<path d="M${a + 4} ${y}H${b - 4}M${a + 13} ${y - 7}l-9 7 9 7M${b - 13} ${y - 7}l9 7-9 7" stroke="#E0325C" stroke-width="3" fill="none"/>`;
  return `<svg class="gbr" width="520" height="${atas ? 176 : 146}" viewBox="0 ${atas ? -30 : 0} 520 ${atas ? 176 : 146}" role="img" aria-label="Rajah bar">${atas ? `<text x="260" y="-8" text-anchor="middle" font-size="25" fill="#23304A">${atas}</text>` : ''}${bhg.map(([v, t, w]) => { const l = W * S0[u++], s = `<text x="${x + l / 2}" y="24" text-anchor="middle" font-size="24" fill="#23304A">${t}</text>${ank(x, x + l, 38)}<rect x="${x}" y="50" width="${l}" height="46" fill="${w}" stroke="#23304A" stroke-width="3"/>`; x += l; return s; }).join('')}${ank(10, x, 110)}<text x="${(10 + x) / 2}" y="140" text-anchor="middle" font-size="25" fill="#23304A">${bawah}</text></svg>`;
}
/* ---------- pembantu bab ---------- */
const DK = '#23304A', MR = '#C4006E';
function Baris(B, teks, k = '') { const id = 'br' + ++_id; return { baris: 1, html: `<div class="gr ${k}" id="${id}"></div>`, ev: B, teks, sorok() {}, buka() {}, buat(e) { document.getElementById(id).insertAdjacentHTML('beforeend', `<div class="${e === B[B.length - 1] ? 'hs' : ''}">${pr(e)}</div>`); } }; }
// nombor dimansuhkan: ms(21, 3) di atas, ms(7, 1, 1) di bawah
const ms = (v, b, bw) => `<span class="x ms${bw ? ' bh2' : ''}" data-b="${b}">${v}</span>`;
const pcH = (a, b) => `<span class="pc"><i>${a}</i><i>${b}</i></span>`;
// sifir untuk mencari penyebut sama paling kecil
const sifir = (P1, n, D) => `<table class="sf"><tr>${P1.map(p => `<th>${p}</th>`).join('')}</tr>${Array.from({ length: n - 1 }, (_, i) => `<tr>${P1.map(p => `<td${p * (i + 2) === D ? ' class="on"' : ''}>${p * (i + 2)}</td>`).join('')}</tr>`).join('')}</table>`;
// segi empat dibahagi petak b x l; k petak berwarna; s petak pertama dipangkah
const kotakP = (b, l, k, { w = 120, h = 120, c = W5, s = 0 } = {}) => `<div class="sq" role="img" aria-label="${k} daripada ${b * l} bahagian berwarna" style="width:${w}px;height:${h}px;grid-template:repeat(${b},1fr)/repeat(${l},1fr)">${Array.from({ length: b * l }, (_, i) => `<i style="${i < k ? `background:${c}` : ''}">${i < s ? '✗' : ''}</i>`).join('')}</div>`;
const pcS = (x, y, a, b, z = 24, w = DK) => { const t = (v, Y) => `<text x="${x}" y="${Y}" text-anchor="middle" font-size="${z}" style="fill:${w}">${v}</text>`; return `${t(a, y)}<path d="M${x - z * .62} ${y + 5}h${z * 1.24}" stroke="${w}" stroke-width="2.5"/>${t(b, y + 5 + z * .9)}`; };
const ckt = (x, w = MR) => `<circle cx="${x}" cy="90" r="12" fill="${w}" stroke="#fff" stroke-width="3"/>`;
const tambahG = h => P.querySelector('.garis').insertAdjacentHTML('beforeend', h);
/* kira pecahan: pilih penyebut sama paling kecil, kemudian pilih jawapan. {a, D, pD, b, j, p, tip} */
function kiraP(S) {
  let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:22px"></div>');
  const mula = () => { const { a, D, pD, b, j, p, tip } = S[q]; let tutup = false;
    const lukis = (tny, K, fn) => { w.innerHTML = `<div class="besar nw" style="font-size:46px;letter-spacing:0">${pr(a)}</div>${b && fn === jwb ? `<div class="besar nw" style="font-size:40px;letter-spacing:0;color:#0B6E7D">${pr('= ' + b)}</div>` : `<div class="hasil">${tny}</div>`}<div class="baris">${K.map(v => `<button type="button" class="kad" data-v="${v}" style="min-width:140px">${pr(v)}</button>`).join('')}</div>`; w.querySelectorAll('.kad').forEach(k => k.onclick = () => { if (!tutup) fn(k, k.dataset.v); }); };
    const jwb = (k, v) => { if (v !== j) { goyang(k); return silap(tip); } tutup = true; k.classList.add('ok'); w.querySelector('.hasil')?.remove(); w.lastElementChild.outerHTML = H(pr(`${a} = ${j}`)); if (++q === S.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 2000); } };
    if (D) { lukis('Penyebut sama paling kecil?', pD, (k, v) => { if (+v !== D) { goyang(k); return silap('Lihat sifir setiap penyebut.'); } betul(); lukis('Jawapan?', p, jwb); cakap('Berapakah jawapannya?'); }); cakap('Samakan penyebut dahulu.'); } else { lukis('Jawapan?', p, jwb); cakap('Penyebut sudah sama.'); } };
  mula();
}
/* gerakkan titik perpuluhan. Q: [digit, kedudukan titik asal, bilangan gerakan (+ kanan), ayat] */
const nilaiT = (d, p) => (d.slice(0, p).replace(/^0+(?=\d)/, '') || '0') + (p < d.length ? '.' + d.slice(p) : '');
function gerakTitik(Q) {
  let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:22px"></div>');
  const mula = () => { const [d, p0, g, ay] = Q[q], arah = g > 0 ? 1 : -1, s = Math.abs(g); let p = p0, tutup = false;
    w.innerHTML = `<div class="besar nw" style="font-size:64px;letter-spacing:0">${ay}</div><div class="tp0"></div><div class="baris"><button type="button" class="kad" data-v="g">Gerak 1 tempat ke ${arah > 0 ? 'kanan' : 'kiri'}</button><button type="button" class="kad" data-v="u">Undur</button><button type="button" class="bt u" id="sk" style="min-height:80px">Semak</button></div>`;
    const l = () => { const n = nilaiT(d, p), sifar = d.length - n.replace('.', '').length; w.querySelector('.tp0').innerHTML = [...d].map((x, i) => `<b${i < sifar ? ' style="opacity:.2"' : ''}>${x}</b>${i < d.length - 1 || p === d.length ? `<i class="${p === i + 1 && p < d.length ? 'on' : p0 === i + 1 ? 'as' : ''}"></i>` : ''}`).join(''); }; l(); cakap(arah > 0 ? 'Darab: nombor jadi lebih besar.' : 'Bahagi: nombor jadi lebih kecil.');
    w.querySelectorAll('.kad').forEach(k => { k.style.fontSize = '34px'; k.onclick = () => { if (tutup) return; const z = p + (k.dataset.v === 'g' ? arah : -arah); if (z < 1 || z > d.length || (z - p0) * arah < 0) return goyang(k); p = z; ton(500 + p * 60); l(); }; });
    $('#sk').onclick = () => { if (tutup) return; if (p !== p0 + g) { goyang(w.querySelector('.kad')); return silap('Kira bilangan sifar.'); } tutup = true; w.lastElementChild.remove(); w.insertAdjacentHTML('beforeend', H(`${ay} = ${f0(nilaiT(d, p))}`)); const t = `${s} sifar: gerak ${s} tempat.`; if (++q === Q.length) siap(t); else { betul(t); setTimeout(() => { if (kini === ini) mula(); }, 2100); } }; };
  mula();
}
const f0 = t => { const [a, b] = t.split('.'); return f(a) + (b ? '.' + b : ''); };
const c2 = (a, o1, b, o2, c) => ({ a: `${a} ${o1} ${b} ${o2} ${c} = ?`, L: () => { const x = Lazim(o1, [a, b], { c: 58, h: 54, kpl: false }); return [x, Lazim(o2, [x.teks, c], { c: 58, h: 54, kpl: false })]; } });
const cB = (a, b, t) => ({ a: `${a} ÷ ${b} = ?`, L: () => [Bahagi(t || a, b, { t: 330 })] });
const an = h => `<span class="an">${h}</span>`;
const anu = (kecil, B, L, semak) => [() => papar(`<div class="kerja" style="gap:30px"><div class="awn2" id="aw"><small>contoh mudah</small><span>${kecil[0]}</span></div>${B.html}<div id="lz0"></div></div>`) && B.buat(B.ev[0]), () => { $('#aw').insertAdjacentHTML('beforeend', `<span class="muncul">${kecil[1]}</span>`); cakap('Nampak caranya?'); }, () => { B.buat(B.ev[1]); cakap('Guna cara yang sama.'); }, () => { $('#lz0').innerHTML = L.html; semua(L); B.buat(B.ev[2]); cakap('Kira.'); }, () => { papar(H(semak)); cakap('Masukkan jawapan untuk semak.'); }];
const awalBahagi = L => { const K = []; L.ev.forEach(e => e.j === 'isi' ? K.push([e]) : K[K.length - 1].push(e)); return K; };
// kisi r x c, warna(i, j) mengembalikan warna atau latar CSS
const kisi = (r, c, w, h, warna, l = '') => `<div class="ks" role="img" aria-label="${l}" style="width:${w}px;height:${h}px;grid-template:repeat(${r},1fr)/repeat(${c},1fr)">${Array.from({ length: r * c }, (_, k) => `<i style="background:${warna(Math.floor(k / c), k % c) || '#fff'}"></i>`).join('')}</div>`;
const LOREK = 'repeating-linear-gradient(45deg,#1F4E9E 0 5px,#9ADB8A 5px 14px)', HJ = '#9ADB8A', UG = '#C7A6F0';
const lbB = (t, w = 0) => `<span class="lb nw" style="min-height:54px;font-size:30px;${w ? `min-width:${w}px` : ''}">${t}</span>`;
const mulaBaris = (atas, L, gerak, c0) => [() => { terang(atas, L, gerak)[0](); if (c0) cakap(pr(c0)); }, ...terang(atas, L, gerak).slice(1)];
// bundarkan teks perpuluhan kepada t tempat perpuluhan (aritmetik nombor bulat)
const bundarT = (s, t) => { const [a, b] = s.split('.'), k = 10 ** (b.length - t), n = +(a + b); return (Math.floor((n + k / 2) / k) / 10 ** t).toFixed(t); };
const KEK2 = `<svg width="120" height="100" viewBox="0 0 120 100" aria-hidden="true"><path d="M10 40h100v46q0 8-8 8H18q-8 0-8-8z" fill="#C98A4B" stroke="${DK}" stroke-width="4"/><path d="M6 42q0-26 54-26t54 26q-8 12-16 2-8 12-18 0-10 14-20 0-10 14-20 0-10 12-18 0-8 10-16-2z" fill="#7A4326" stroke="${DK}" stroke-width="4"/><circle cx="60" cy="14" r="8" fill="#E0485A"/></svg>`;
const LAPTOP = `<svg width="130" height="100" viewBox="0 0 130 100" aria-hidden="true"><rect x="22" y="8" width="86" height="58" rx="7" fill="#5B6680" stroke="${DK}" stroke-width="4"/><rect x="30" y="16" width="70" height="42" fill="#9AD8F5"/><path d="M6 74h118l-8 14H14z" fill="#C9D6E6" stroke="${DK}" stroke-width="4" stroke-linejoin="round"/></svg>`;
const BUKUP = `<svg width="130" height="100" viewBox="0 0 130 100" aria-hidden="true">${[['#E0485A', 10], ['#2F80D0', 34], ['#FFC21A', 58], ['#35A05A', 82]].map(([w, x], i) => `<rect x="${x}" y="${12 + i % 2 * 8}" width="22" height="${78 - i % 2 * 8}" rx="4" fill="${w}" stroke="${DK}" stroke-width="3.5"/><path d="M${x + 6} ${28 + i % 2 * 8}h10" stroke="#fff" stroke-width="4"/>`).join('')}<path d="M4 92h122" stroke="${DK}" stroke-width="5"/></svg>`;
const BAS = `<svg width="150" height="90" viewBox="0 0 150 90" aria-hidden="true"><rect x="6" y="10" width="138" height="60" rx="12" fill="#FF8A3D" stroke="${DK}" stroke-width="4"/>${[16, 44, 72, 100].map(x => `<rect x="${x}" y="20" width="22" height="20" rx="3" fill="#DDF1FF" stroke="${DK}" stroke-width="2.5"/>`).join('')}<path d="M6 52h138" stroke="#fff" stroke-width="5"/><circle cx="38" cy="72" r="12" fill="${DK}"/><circle cx="112" cy="72" r="12" fill="${DK}"/><circle cx="38" cy="72" r="5" fill="#fff"/><circle cx="112" cy="72" r="5" fill="#fff"/></svg>`;
const BOLA = `<svg width="120" height="100" viewBox="0 0 120 100" aria-hidden="true"><circle cx="40" cy="50" r="34" fill="#fff" stroke="${DK}" stroke-width="4"/><path d="M40 34l15 11-6 17H31l-6-17z" fill="${DK}"/><path d="M40 34V17M55 45l17-6M49 62l10 15M31 62L21 77M25 45L8 39" stroke="${DK}" stroke-width="4"/><path d="M106 8 88 78q-4 12-18 8" stroke="#A86B25" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="104" cy="84" r="9" fill="#FFC21A" stroke="${DK}" stroke-width="3"/></svg>`;
const BOTOL2 = `<svg width="26" height="56" viewBox="0 0 26 56" aria-hidden="true"><rect x="8" y="1" width="10" height="8" rx="2" fill="#2F80D0"/><path d="M8 10h10q6 6 6 14v26q0 5-5 5H7q-5 0-5-5V24q0-8 6-14z" fill="#BFE6FB" stroke="#5B9BC4" stroke-width="2"/><rect x="3" y="26" width="20" height="12" fill="#5AB4F0"/></svg>`;
/* data soalan darab pecahan (disemak dengan pecahan tepat dalam ujian) */
const KS = {
  bulat: [['5 × 1/7 = ?', '5/7', ['1/35', '5/7', '5/35'], 'Darab pengangka: 5 × 1'], ['8 × 2/3 = ?', '5 1/3', ['5 1/3', '16/24', '8 2/3'], '16/3: 16 ÷ 3 = 5 baki 1'], ['2/9 × 45 = ?', '10', ['5', '10', '90'], 'Mansuhkan 9 dan 45.'], ['3 1/5 × 25 = ?', '80', ['75', '76', '80'], '75 + 5'], ['40 × 1 8/9 = ?', '75 5/9', ['40 8/9', '75 5/9', '320/9'], '40 × 17/9 = 680/9']],
  dua: [['2/3 × 7/9 = ?', '14/27', ['9/12', '14/27', '14/9'], '2 × 7 dan 3 × 9'], ['4/5 × 5/8 = ?', '1/2', ['1/2', '9/13', '5/8'], 'Mansuhkan 5. Kemudian 4 dan 8.'], ['4/7 × 2/5 = ?', '8/35', ['6/12', '8/12', '8/35'], '4 × 2 dan 7 × 5'], ['1 1/3 × 4 4/5 = ?', '6 2/5', ['4 4/15', '5 2/5', '6 2/5'], '4/3 × 24/5 = 4 × 8/5'], ['2 1/2 × 6/7 = ?', '2 1/7', ['2 1/7', '2 6/14', '1 5/7'], '5/2 × 6/7 = 15/7']]
};
const GT = { darab: [['033', 1, 1, '10 × 0.33'], ['016', 1, 2, '100 × 0.16'], ['6045', 1, 3, '1 000 × 6.045']], bahagi: [['0925', 2, -1, '9.25 ÷ 10'], ['0549', 3, -2, '54.9 ÷ 100'], ['8973', 4, -3, '8 973 ÷ 1 000']] };

/* ==================== SLAID ==================== */
const u = t => `<span class="u">${t}</span>`, v1 = t => `<span class="v">${t}</span>`;
const A = {
/* ---------- 1 Darab nombor bulat dan pecahan ---------- */
aGula: { tj: '2 Kali Tiga Perempat', sp: '2.1.1', hlm: 65, c: '', m() {
  const o = { w: 170, h: 170, c: UG }, L = Baris(['2 × 3/4', '= 2/1 × 3/4', '= [2 × 3|1 × 4] = 6/4', `= [6 ${u('÷ 2')}|4 ${u('÷ 2')}] = 3/2`, '= 1 1/2'], '1 1/2', 'k5'), g = (a, b) => `<div style="display:flex;gap:26px">${kotakP(2, 2, a, o)}${kotakP(2, 2, b, o)}</div>`;
  belajar(mulaBaris(g(3, 3), L, [() => cakap('Tukar 2 kepada pecahan tak wajar.'), () => cakap('Darab atas dengan atas, bawah dengan bawah.'), () => cakap('Permudahkan.'), () => { kr(g(4, 2)); cakap(pr('Pindahkan satu petak: 1 1/2 cawan gula.')); }], 'Gula 3/4 cawan untuk satu kek. 2 kek?'));
} },
aPotong: { tj: 'Cara 2: Pemansuhan', sp: '2.1.1', hlm: 65, c: '', m() {
  const S = [pr('2 × 3/4'), `= ${pc(2, 1)} × ${pc(3, 4)}`, `= ${pcH(ms(2, 1), 1)} × ${pcH(3, ms(4, 2, 1))}`, pr('= 3/2 = 1 1/2')], C = ['Tukar 2 kepada pecahan tak wajar.', '2 dan 4 boleh dibahagi dengan 2.', 'Tinggal 1 × 3 dan 1 × 2. Jawapan sama!'];
  belajar([() => { papar(`<div class="kerja" style="gap:60px">${kotakP(2, 2, 3, { w: 220, h: 220, c: UG })}<div class="gr k5" id="gg" style="min-width:330px"><div>${S[0]}</div></div></div>`); cakap('Mansuhkan dahulu, kemudian darab.'); }, ...S.slice(1).map((t, i) => () => { $('#gg').insertAdjacentHTML('beforeend', `<div class="${i === 2 ? 'hs' : ''}">${t}</div>`); cakap(C[i]); })]);
} },
aAyah: { tj: 'Tiga Setengah Kali 26 kg', sp: '2.1.1', hlm: 66, c: '', m() {
  const L = Baris(['3 1/2 × 26', '= (3 × 26) + (1/2 × 26)', '= 78 + 13', '= 91'], '91'), p = (w, t, c) => `<span style="width:${w}px;height:74px;display:grid;place-items:center;background:${c};border:4px solid ${DK};border-radius:8px;font-size:26px">${t}</span>`, g = (a, b) => `<div style="display:grid;gap:12px;justify-items:center"><div style="display:flex;gap:6px">${[0, 1, 2].map(() => p(130, '26 kg', a)).join('')}</div><div style="display:flex">${p(65, '13', b)}${p(65, '13', '#fff')}</div></div>`;
  belajar(mulaBaris(g('#fff', '#fff'), L, [() => { kr(g('#A9DCF7', W3)); cakap(pr('3 kali penuh dan 1/2 lagi.')); }, () => cakap('Separuh daripada 26 ialah 13.'), () => cakap('Jisim ayah 91 kg.')], 'Jisim ayah 3 1/2 kali jisim saya, 26 kg.'));
} },
aEnam: { tj: 'Darab Nombor Bercampur', sp: '2.1.1', hlm: 66, c: '', m() {
  const B1 = Bahagi('472', 5, { t: 260 }), S = [pr('16 × 5 9/10'), pr('= 16 × 59/10'), `= ${ms(16, 8)} × ${pcH(59, ms(10, 5, 1))}`, pr('= 472/5'), pr('= 94 2/5')], t = i => $('#gg').insertAdjacentHTML('beforeend', `<div class="${i === 4 ? 'hs' : ''}">${S[i]}</div>`);
  belajar([() => { papar(`<div class="kerja" style="gap:70px"><div class="gr k5" id="gg" style="min-width:360px;font-size:27px"></div><div id="nt" style="min-width:380px;display:grid;justify-items:center"><div class="awn2" style="border-radius:36px;padding:18px 30px;font-size:34px"><small>tukar dahulu</small><span>pecahan tak wajar</span></div></div></div>`); t(0); cakap(pr('16 × 5 9/10 = ?')); }, () => { t(1); $('#nt .awn2').innerHTML = '<span>5 × 10 + 9 = 59</span>'; cakap('Penyebut kekal 10.'); }, () => { t(2); cakap('Mansuhkan 16 dan 10 dengan 2.'); }, () => { t(3); cakap('8 × 59 = 472'); }, () => { $('#nt').innerHTML = B1.html; semua(B1); cakap('472 ÷ 5 = 94 baki 2'); }, () => { t(4); cakap('Hasil bahagi 94. Baki 2 jadi pengangka.'); }]);
} },
cBulat: { tj: 'Cuba Ini', sp: '2.1.1', hlm: 69, c: 'Kira, kemudian pilih.', m() { soalP(KS.bulat); } },
ingat1: { tj: 'Ingat!', sp: '2.1.1', hlm: 65, c: 'Salin dalam buku.', m() { ingat([`<span>${pr('2 × 3/4 = 2/1 × 3/4 = 6/4 = 1 1/2')}</span>`, '<span>Darab <mark>pengangka</mark> dengan pengangka</span>', '<span>Darab <mark>penyebut</mark> dengan penyebut</span>', '<span>Jawapan dalam <mark>bentuk termudah</mark></span>']); kecil(); } },
/* ---------- 2 Darab dua pecahan ---------- */
bKuih: { tj: 'Dua Perlima daripada Dua Pertiga', sp: '2.1.1', hlm: 67, c: '', m() {
  const L = new Set(), R = new Set(), W = papar('<div class="kerja" style="gap:60px"><div id="tl"></div><div class="gr" id="gg" style="min-width:380px"></div></div>'), wrn = (i, j) => L.has(j) ? (R.has(i) ? LOREK : HJ) : R.has(i) ? '#D7E6FA' : '#fff';
  const lukis = b => { $('#tl').innerHTML = `<div class="ks" style="width:300px;height:370px;grid-template:repeat(${b},1fr)/repeat(3,1fr)">${Array.from({ length: b * 3 }, (_, k) => `<button type="button" class="pt3" data-r="${Math.floor(k / 3)}" data-c="${k % 3}" aria-label="Baris ${Math.floor(k / 3) + 1} lajur ${k % 3 + 1}" style="background:${wrn(Math.floor(k / 3), k % 3)}"></button>`).join('')}</div>`; klik('.pt3', e => tekan(+e.dataset.r, +e.dataset.c)); };
  const tekan = (r, c) => { if (L.size < 2) { L.add(c); ton(480 + c * 60); if (L.size < 2) { lukis(1); return cakap('Satu lajur lagi.'); } lukis(5); $('#gg').insertAdjacentHTML('beforeend', `<div>${pr('2/3')} kuih talam</div>`); return cakap('Potong 5 baris. Tekan 2 baris.'); }
    if (R.size > 1) return; R.add(r); ton(600 + r * 50); lukis(5); if (R.size < 2) return cakap('Satu baris lagi.'); $('#gg').insertAdjacentHTML('beforeend', `<div>${pr('2/5 × 2/3 = [2 × 2|5 × 3]')}</div><div class="hs">${pr('= 4/15')}</div>`); siap('Petak bertindih: 4 daripada 15.'); }; lukis(1); cakap(pr('Tekan 2 lajur untuk 2/3 kuih talam.'));
} },
bLipat: { tj: 'Lipat Kertas', sp: '2.1.1', hlm: 67, c: '', m() {
  const L = Baris(['1/2 × 3/4', '= [1 × 3|2 × 4]', '= 3/8'], '3/8'), g = f1 => `<div style="display:grid;gap:12px;justify-items:center">${f1}</div>`, w = 280, h = 360;
  belajar([() => { papar(`<div class="kerja" style="gap:70px"><div id="kr">${g(kisi(4, 1, w, h, i => i < 3 ? HJ : '', '3 daripada 4 bahagian'))}</div>${L.html}</div>`); L.buat(L.ev[0]); cakap(pr('Lipat 4 bahagian. Lorek 3 untuk 3/4.')); }, () => { kr(g(kisi(4, 2, w, h, (i, j) => i < 3 ? HJ : '', 'lipat dua'))); cakap('Lipat 2 bahagian secara menegak.'); }, () => { kr(g(kisi(4, 2, w, h, (i, j) => j ? (i < 3 ? HJ : '') : i < 3 ? LOREK : '#D7E6FA', '3 daripada 8 bertindih'))); cakap(pr('Lorek satu bahagian untuk 1/2.')); }, () => { L.buat(L.ev[1]); cakap('Semua ada 2 × 4 = 8 petak.'); }, () => { L.buat(L.ev[2]); cakap('3 petak bertindih.'); }]);
} },
bSuku: { tj: 'Pecahan dan Nombor Bercampur', sp: '2.1.1', hlm: 68, c: '', m() {
  const L = Baris(['1/3 × 1 1/4', '= 1/3 × 5/4', '= 5/12'], '5/12'), g = (a, b) => `<div style="display:flex;gap:26px">${a}${b}</div>`, s = 230;
  belajar([() => { papar(`<div class="kerja" style="gap:50px"><div id="kr">${g(kisi(1, 1, s, s, () => HJ), kisi(1, 4, s, s, (i, j) => j ? '' : HJ))}</div>${L.html}</div>`); L.buat(L.ev[0]); cakap(pr('Ini 1 1/4.')); }, () => { kr(g(kisi(1, 4, s, s, () => HJ), kisi(1, 4, s, s, (i, j) => j ? '' : HJ))); L.buat(L.ev[1]); cakap('Ada 5 bahagian satu perempat.'); }, () => { kr(g(kisi(3, 4, s, s, i => i ? HJ : LOREK), kisi(3, 4, s, s, (i, j) => j ? '' : i ? HJ : LOREK))); cakap('Ambil satu daripada 3 baris.'); }, () => { L.buat(L.ev[2]); cakap(pr('4/12 + 1/12: 5 petak daripada 12.')); }]);
} },
bCampur: { tj: 'Dua Nombor Bercampur', sp: '2.1.1', hlm: 68, c: '', m() {
  const L = Baris(['1 5/6 × 3 6/7', '= 11/6 × 27/7', '= 297/42', `= 7 [3 ${u('÷ 3')}|42 ${u('÷ 3')}]`, '= 7 1/14'], '7 1/14', 'k5'), B1 = Bahagi('297', 42, { t: 170 }), n = h => $('#nt').innerHTML = `<div class="muncul awn2" style="border-radius:36px;padding:18px 30px;font-size:34px">${h}</div>`;
  belajar([() => { papar(`<div class="kerja" style="gap:60px">${L.html}<div id="nt" style="min-width:380px;display:grid;justify-items:center"></div></div>`); L.buat(L.ev[0]); n('<small>tukar dahulu</small><span>pecahan tak wajar</span>'); cakap(pr('1 5/6 × 3 6/7 = ?')); }, () => { L.buat(L.ev[1]); n('<span>1 × 6 + 5 = 11</span><span>3 × 7 + 6 = 27</span>'); cakap('Penyebut kekal 6 dan 7.'); }, () => { L.buat(L.ev[2]); n('<span>11 × 27 = 297</span><span>6 × 7 = 42</span>'); cakap('Darab atas. Darab bawah.'); }, () => { $('#nt').innerHTML = B1.html; semua(B1); L.buat(L.ev[3]); cakap('297 ÷ 42 = 7 baki 3'); }, () => { L.buat(L.ev[4]); cakap('Permudahkan. Siap!'); }]);
} },
bMana: { tj: 'Jawapan Mana Betul?', sp: '2.1.1', hlm: 69, c: '', m() {
  let ok = false; const S1 = [`= ${pcH(ms(7, 1), 3)} × ${pcH(31, ms(7, 1, 1))}`, pr('= 31/3'), pr('= 10 1/3')], S2 = [`= 2 ${pcH(1, ms(3, 1, 1))} × 4 ${pcH(ms(3, 1), 7)}`, pr('= 3 × 29/7'), pr('= 12 3/7')];
  papar(`<div class="tny nw" style="font-size:42px">${pr('2 1/3 × 4 3/7')}</div>`); papar(`<div class="kerja" style="gap:40px;align-items:stretch">${[S2, S1].map((S, i) => `<button type="button" class="kad kd2" style="width:430px"><span style="font-size:28px">Kiraan ${i + 1}</span><div class="gr" style="font-size:29px">${S.map((t, k) => `<div>${t}</div>`).join('')}</div></button>`).join('')}</div>`); cakap('Tekan kiraan yang betul.');
  klik('.kd2', (b, i) => { if (ok) return; if (!i) { goyang(b); return silap('Tukar kepada pecahan tak wajar dahulu!'); } ok = true; b.classList.add('ok'); P.querySelectorAll('.kd2')[0].style.opacity = .4; siap('Jangan mansuhkan nombor bercampur terus.'); });
} },
cDua: { tj: 'Cuba Ini', sp: '2.1.1', hlm: 88, c: 'Kira, kemudian pilih.', m() { soalP(KS.dua); } },
ingat2: { tj: 'Ingat!', sp: '2.1.1', hlm: 68, c: 'Salin dalam buku.', m() { ingat([`<span>${pr('2/5 × 2/3 = [2 × 2|5 × 3] = 4/15')}</span>`, '<span><mark>Nombor bercampur</mark> tukar kepada pecahan tak wajar</span>', `<span>${pr('1/3 × 1 1/4 = 1/3 × 5/4 = 5/12')}</span>`, '<span><mark>Mansuhkan</mark> atas dengan bawah</span>']); kecil(); } },
/* ---------- 3 Bundarkan perpuluhan ---------- */
cGaris: { tj: 'Bundar: Garis Nombor', sp: '2.2.1', hlm: 70, c: '', m() {
  const Q = [[1017, 'Lontar peluru: 10.17 m'], [985, 'Rekod terdahulu: 9.85 m']]; let q = 0; const ini = kini;
  const lukis = () => { P.querySelectorAll(':scope>:not(.tj)').forEach(e => e.remove()); const [n, t] = Q[q], a = Math.floor(n / 10) * 10, k = n - a, j = k >= 5 ? a + 10 : a, T = v => (v / 100).toFixed(2), s = v => (v / 100).toFixed(1);
    papar(`<div class="tny">${t}</div>`); papar(grs(10, (i, x) => `<text x="${x}" y="134" text-anchor="middle" font-size="25" style="fill:${i % 10 ? i === k ? MR : '#55607A' : DK}">${T(a + i)}</text>`, x => ckt(x(k)) + `<path id="ln" d="M${x(k)} 58H${x(k)}" stroke="${MR}" stroke-width="7" stroke-linecap="round"/><g id="tk" data-x="${x(j === a ? 0 : 10)}"></g>`, { t: 110, a: 36 }).svg.replace('class="garis"', 'class="garis" style="width:1080px"'));
    papar(`<div class="baris">${[a, a + 10].map(v => `<button type="button" class="kad" data-v="${s(v)}">${s(v)}</button>`).join('')}</div>`); cakap('Satu tempat perpuluhan. Lebih hampir ke mana?');
    klik('.kad', b => { if (b.dataset.v !== s(j)) { goyang(b); return silap(k === 5 ? 'Di tengah? Pilih yang lebih besar.' : 'Lihat jarak pada garis nombor.'); } const l = $('#ln'); l.setAttribute('d', l.getAttribute('d').replace(/H.*/, 'H' + $('#tk').dataset.x)); b.parentElement.outerHTML = H(`${T(n)} m menjadi ${s(j)} m`); const c = k === 5 ? 'Digit 5: tambah 1.' : `Hampir kepada ${T(j)}.`; if (++q === Q.length) siap(c); else { betul(c); setTimeout(() => { if (kini === ini) lukis(); }, 2300); } }); };
  lukis();
} },
cDigit: { tj: 'Bundar: Lihat Digit', sp: '2.2.1', hlm: 71, c: '', m() {
  const Q = [['2.468', 2], ['740.5692', 3], ['740.5692', 1]], NM = ['', 'satu', 'dua', 'tiga']; let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:22px"></div>');
  const mula = () => { const [s, t] = Q[q], p = s.indexOf('.') + t, D = [...s], i1 = p, i2 = p + 1; let st = 0;
    w.innerHTML = `<div class="hasil" style="font-size:38px">${NM[t]} tempat perpuluhan</div><div class="tp">${D.map((x, i) => x === '.' ? '<i></i>' : `<button type="button" class="dgt" data-i="${i}">${x}</button>`).join('')}</div><div class="baris" id="pp" style="min-height:92px"></div>`; cakap(`Tekan digit di tempat perpuluhan ${['', 'pertama', 'kedua', 'ketiga'][t]}.`);
    klik('.dgt', b => { const i = +b.dataset.i; if (st === 0) { if (i !== i1) { goyang(b); return silap('Bilang dari titik perpuluhan.'); } b.classList.add('a'); st = 1; betul('Sekarang tekan digit di kanannya.'); } else if (st === 1) { if (i !== i2) { goyang(b); return silap('Digit di sebelah kanan sahaja.'); } st = 2; const n = +D[i2]; b.classList.add(n > 4 ? 'b' : 'c'); $('#pp').innerHTML = [['kekal', 'kekal'], ['tambah', 'tambah 1']].map(([v, x]) => `<button type="button" class="kad kata" data-v="${v}" style="width:260px">${x}</button>`).join(''); betul(`Digit ${n}. Kekal atau tambah 1?`);
      klik('#pp .kad', k => { if (st > 2) return; if ((k.dataset.v === 'tambah') !== n > 4) { goyang(k); return silap('0 hingga 4 kekal. 5 hingga 9 tambah 1.'); } st = 3; $('#pp').innerHTML = H(`${s} menjadi ${bundarT(s, t)}`); if (++q === Q.length) siap('Digit di kanan jadi 0. Abaikan 0.'); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 2300); } }); } }); }; mula();
} },
cBina: { tj: 'Jadikan 8.5', sp: '2.2.1', hlm: 72, c: 'Cari 3 nombor yang menjadi 8.5.', m() {
  const d = [0, 0, 0], N = ['persepuluh', 'perseratus', 'perseribu'], J = []; let k = false;
  papar(`<div class="kerja" style="gap:16px"><div style="font-size:110px;line-height:1;font-weight:900">8.</div>${N.map((n, i) => `<div class="tg" style="width:176px;padding:10px"><h3 style="font-size:23px">${n}</h3><div class="n" style="font-size:78px" data-n="${i}">0</div><div class="pm" style="gap:8px"><button type="button" data-i="${i}" data-d="-1" aria-label="Kurangkan ${n}" style="width:70px">−</button><button type="button" data-i="${i}" data-d="1" aria-label="Tambah ${n}" style="width:70px">+</button></div></div>`).join('')}<button type="button" class="bt u" id="sk" style="min-height:80px">Semak</button></div>`); papar('<div class="baris" id="js"></div>');
  const l = () => { P.querySelectorAll('.n').forEach((e, i) => { e.textContent = d[i]; }); $('#js').innerHTML = [0, 1, 2].map(i => `<span class="lb" style="min-width:190px;background:${J[i] ? '#C9F2C2' : '#ffffff80'}">${J[i] || 'nombor ' + (i + 1)}</span>`).join(''); }; l();
  klik('.pm button', b => { if (k) return; const i = +b.dataset.i; d[i] = (d[i] + +b.dataset.d + 10) % 10; ton(460 + d[i] * 40); l(); });
  $('#sk').onclick = () => { if (k) return; const s = '8.' + d.join(''), r = bundarT(s, 1); if (r !== '8.5') return silap(`${s} menjadi ${r}.`); if (J.includes(s)) return silap('Sudah ada. Cari yang lain.'); J.push(s); l(); if (J.length < 3) return betul(`${s} menjadi 8.5. Cari lagi!`); k = true; $('#sk').remove(); papar(H('Daripada 8.450 hingga 8.549')); siap('Semuanya menjadi 8.5.'); };
} },
cBundar: { tj: 'Cuba Ini', sp: '2.2.1', hlm: 88, c: 'Lihat digit di sebelah kanan.', m() { const q = (n, t, p, tip) => [`${n} → ${['', 'satu', 'dua', 'tiga'][t]} tempat perpuluhan`, bundarT(n, t), p, tip]; soalP([q('0.53', 1, ['0.5', '0.6', '1.0'], 'Digit di kanan ialah 3.'), q('29.615', 1, ['29.6', '29.7', '30.0'], 'Digit di kanan ialah 1.'), q('54.639', 2, ['54.63', '54.64', '54.70'], 'Digit di kanan ialah 9.'), q('6.2471', 3, ['6.247', '6.248', '6.250'], 'Digit di kanan ialah 1.'), q('21.3895', 3, ['21.389', '21.390', '21.400'], 'Digit di kanan 5. 389 tambah 1.')]); } },
ingat3: { tj: 'Ingat!', sp: '2.2.1', hlm: 70, c: 'Salin dalam buku.', m() { ingat(['<span>Lihat <mark>digit di kanan</mark></span>', '<span>0 hingga 4 kekal</span> <span>5 hingga 9 tambah 1</span>', '<span>10.17 menjadi 10.2 (satu tempat perpuluhan)</span>', '<span>2.468 menjadi 2.47 (dua tempat perpuluhan)</span>']); } },
/* ---------- 4 Tambah dan tolak ---------- */
dJarak: { tj: '28.9 + 22.302 − 17.45', sp: '2.2.2', hlm: 73, c: 'Berapakah jarak dari P ke S?', m() {
  const o = { c: 62, h: 56, kpl: false }, a = Lazim('+', ['28.9', '22.302'], o), b = Lazim('−', [a.teks, '17.45'], o), S = bersambung(a, b), tt = (x, y, t, z = 30, w = DK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" style="fill:${w}">${t}</text>`, k = 760 / 51.202, X = v => 80 + v * k, an2 = (p, q, y, t, w) => `<path d="M${X(p) + 6} ${y}H${X(q) - 6}M${X(p) + 18} ${y - 9}l-12 9 12 9M${X(q) - 18} ${y - 9}l12 9-12 9" stroke="${w}" stroke-width="5" fill="none"/>${tt((X(p) + X(q)) / 2, y + (y < 150 ? -16 : 36), t, 30, w)}`;
  const ttk = [['P', 0], ['Q', 28.9], ['S', 33.752], ['R', 51.202]].map(([n, v]) => `<circle cx="${X(v)}" cy="150" r="13" fill="#FFC21A" stroke="${DK}" stroke-width="4"/>`).join('');
  belajar([() => papar(`<svg class="gbr" width="920" height="270" viewBox="0 0 920 270" role="img" aria-label="Jalan dari P ke R melalui Q dan S" style="background:#ffffffb0;border-radius:30px"><path d="M${X(0)} 150H${X(51.202)}" stroke="#7C879C" stroke-width="22" stroke-linecap="round"/><path d="M${X(0)} 150H${X(51.202)}" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>${ttk}${[['P', 0, 196], ['Q', 28.9, 118], ['S', 33.752, 118], ['R', 51.202, 196]].map(([n, v, y]) => tt(X(v), y, n, 34)).join('')}${an2(0, 28.9, 62, '28.9 km', '#1668B8')}${an2(28.9, 51.202, 62, '22.302 km', '#1F7A3A')}${an2(33.752, 51.202, 214, '17.45 km', MR)}</svg>`), () => { P.lastElementChild.remove(); S[0](); cakap('P ke R dahulu. Titik perpuluhan selajur.'); }, ...kumpul(a), () => { b.buka(); cakap('Kemudian tolak jarak S ke R.'); }, () => { semua(b); cakap('51.202 − 17.45 = 33.752'); }, () => { papar(H('Jarak dari P ke S: 33.752 km')); cakap('Lebih sedikit daripada 28.9 km. Munasabah!'); }]);
} },
dSifar: { tj: '80 − 63.819 + 4.57', sp: '2.2.2', hlm: 74, c: '80 ditulis 80.000. Tolak dahulu.', m() {
  const o = { c: 66, h: 56, kpl: false }, a = Lazim('−', ['80', '63.819'], o), b = Lazim('+', [a.teks, '4.57'], o), S = bersambung(a, b), n = kumpul(a).length;
  belajar([...S.slice(0, n + 1), () => { b.buka(); semua(b); cakap('16.181 + 4.57 = 20.751'); }, () => { papar(H('80 − 63.819 + 4.57 = 20.751')); cakap('Tulis 0 selepas titik perpuluhan.'); }]);
} },
dMana: { tj: 'Kiraan Mana Betul?', sp: '2.2.2', hlm: 74, c: '', m() {
  const o = { c: 50, h: 44, kpl: false }, a = Lazim('−', ['2.86', '1.874'], o), b = Lazim('+', [a.teks, '0.279'], o), c = Lazim('+', ['1.874', '0.279'], o), d = Lazim('−', ['2.86', c.teks], o); let ok = false; papar('<div class="tny nw" style="font-size:38px">2.86 − 1.874 + 0.279</div>');
  papar(`<div class="kerja">${[['Murid A', a, b], ['Murid B', c, d]].map(([t, x, y]) => `<button type="button" class="kad cr2" style="padding:10px 6px"><div style="font-size:30px">${t}</div><div class="kerja" style="gap:0">${x.html}${ANAK}${y.html}</div></button>`).join('')}</div>`); [a, b, c, d].forEach(semua); P.querySelectorAll('.cr2 .lz').forEach(z => z.style.cssText += ';border-bottom:0;padding:4px'); cakap('Tekan kiraan yang betul.');
  klik('.cr2', (k, i) => { if (ok) return; if (i) { goyang(k); return silap('0.279 ditambah, bukan ditolak!'); } ok = true; k.classList.add('ok'); P.querySelectorAll('.cr2')[1].style.opacity = .45; papar(H('2.86 − 1.874 + 0.279 = 1.265')); siap('Kira dari kiri ke kanan.'); });
} },
dHilang: { tj: '90.09 + 76.185 − ? = 63.575', sp: '2.2.2', hlm: 75, c: '90.09 + 76.185 = 166.275 dahulu.', m() { const L = Lazim('−', ['166.275', '63.575'], { c: 62, h: 56, kpl: false }); belajar(anu([`8 − ${an(2)} = 6`, `8 − 6 = ${an(2)}`], Baris([`166.275 − ${an('?')} = 63.575`, `166.275 − 63.575 = ${an('?')}`, `102.7 = ${an('?')}`], '102.7', 'k5'), L, 'Semak: 166.275 − 102.7 = 63.575')); } },
cTT: { tj: 'Cuba Ini', sp: '2.2.2', hlm: 88, c: '', m() { cubaKira([c2('5.2', '+', '86.276', '−', '88.19'), c2('27', '−', '0.008', '+', '6.05'), c2('29.746', '−', '18.635', '+', '7.008')]); } },
ingat4: { tj: 'Ingat!', sp: '2.2.2', hlm: 73, c: 'Salin dalam buku.', m() { ingat(['<span>Kira dari <mark>kiri</mark> ke <mark>kanan</mark></span>', '<span><mark>Titik perpuluhan</mark> mesti selajur</span>', `<span>80 = 80.${u('000')}</span> <span>4.57 = 4.57${u('0')}</span>`, '<span>2.86 − 1.874 + 0.279 = 0.986 + 0.279 = 1.265</span>']); } },
/* ---------- 5 Darab perpuluhan ---------- */
eOren: { tj: '10 × 0.33', sp: '2.2.3', hlm: 76, c: '10 kotak pati oren. Setiap satu 0.33 ℓ.', m() {
  let j = 0; const KO = i => `<svg width="86" height="130" viewBox="0 0 86 130" aria-hidden="true" style="opacity:${i < j ? 1 : .25}"><path d="M10 34h66v90H10z" fill="#FF9F1C" stroke="${DK}" stroke-width="4"/><path d="M10 34 22 12h42l12 22z" fill="#FFC873" stroke="${DK}" stroke-width="4"/><circle cx="43" cy="70" r="17" fill="#fff"/><circle cx="43" cy="70" r="12" fill="#FFB23A"/><text x="43" y="116" text-anchor="middle" font-size="22" style="font-weight:900;fill:${DK}">0.33</text></svg>`, G = papar('<div style="display:flex;gap:12px"></div>'), h = papar('<div class="tny nw"></div>'), b = papar('<button type="button" class="bt u" id="lp">+ 0.33 ℓ</button>');
  const l = () => { G.innerHTML = Array.from({ length: 10 }, (_, i) => KO(i)).join(''); h.textContent = `${j} × 0.33 = ${(j * 33 / 100).toFixed(2)}`; }; l();
  b.onclick = () => { if (j > 9) return; j++; ton(420 + j * 40); l(); if (j === 10) { b.outerHTML = H('10 × 0.33 ℓ = 3.30 ℓ = 3.3 ℓ'); siap('0.33 ada 2 tempat perpuluhan. 3.30 juga 2.'); } else cakap(`${j} kotak.`); };
} },
eSekolah: { tj: '24 × 1.046', sp: '2.2.3', hlm: 76, c: 'Pergi dan balik 1.046 km. 24 kali sebulan.', m() {
  const L = DarabP('1.046', 24, { h: 52, c: 78, kpl: false }), K = []; L.ev.forEach(e => { const z = K[K.length - 1]; if (z && (e.sisa || e.r === 4 && z[0].r === 4)) z.push(e); else K.push([e]); });
  belajar([ajar(L), ...K.map((z, i) => () => { z.forEach(e => L.buat(e)); cakap(z[0].awal ? 'Darab puluh. Tulis 0 dahulu.' : z[0].kata.replace(/<[^>]+>/g, '')); if (!K[i + 1] || K[i + 1][0].r !== z[0].r) z[0].r === 4 ? (cakap('4 184 + 20 920 = 25 104'), kotak(`1.${u('046')}: ${u('3 tempat perpuluhan')}`)) : kotak(z[0].r === 2 ? '1 046 × 4 = 4 184' : '1 046 × 20 = 20 920'); }), akhir(`24 × 1.046 km = 25.${u('104')} km`, 'Jawapan juga 3 tempat perpuluhan.')]);
} },
eGerak: { tj: 'Darab 10, 100, 1 000', sp: '2.2.3', hlm: 77, c: '', m() { gerakTitik(GT.darab); } },
cDarab: { tj: 'Cuba Ini', sp: '2.2.3', hlm: 88, c: '', m() { const p = (a, b) => ({ a: `${b} × ${a} = ?`, u: 'Mula dari kanan.', L: () => [DarabP(a, b, { c: 70, h: 46, kpl: false })] }); cubaKira([cL('×', ['3.097', '4']), p('58.9', 23), p('74.45', 61)]); } },
cNilai: { tj: 'Cari Nilainya', sp: '2.2.3', hlm: 77, c: 'Lihat gerakan titik perpuluhan.', m() { soalP([[`${an('m')} × 9.873 = 987.3`, 'm = 100', ['m = 10', 'm = 100', 'm = 1 000'], 'Titik gerak 2 tempat ke kanan.'], [`${an('q')} × 74.376 = 743.76`, 'q = 10', ['q = 10', 'q = 100', 'q = 1 000'], 'Titik gerak 1 tempat ke kanan.'], [`${an('p')} × 478.239 = 478 239`, 'p = 1 000', ['p = 10', 'p = 100', 'p = 1 000'], 'Titik gerak 3 tempat ke kanan.'], ['100 × 92.851 = ?', '9 285.1', ['928.51', '9 285.1', '92 851'], 'Dua sifar: gerak 2 tempat.']]); } },
ingat5: { tj: 'Ingat!', sp: '2.2.3', hlm: 77, c: 'Salin dalam buku.', m() { ingat([`<span>24 × 1.${u('046')} = 25.${u('104')}</span> <span>3 tempat perpuluhan</span>`, '<span>Darab: titik gerak ke <mark>kanan</mark></span>', '<span>× 10 satu tempat</span> <span>× 100 dua tempat</span>', '<span>× 1 000 tiga tempat</span> <span>1 000 × 6.045 = 6 045</span>']); } },
/* ---------- 6 Bahagi perpuluhan ---------- */
fBiskut: { tj: '0.6 ÷ 12', sp: '2.2.4', hlm: 78, c: '0.6 kg biskut dalam 12 peket kecil.', m() {
  const L = Bahagi('0.60', 12, { t: 310 }), pk = h => `<div style="display:grid;grid-template-columns:repeat(4,82px);gap:10px;background:#E0485A;border-radius:18px;padding:16px">${`<span style="height:64px;border-radius:10px;background:#FFE3B0;border:3px solid #8A5A2B;display:grid;place-items:center;font-size:${h ? 24 : 30}px">${h || '?'}</span>`.repeat(12)}</div>`;
  belajar([() => papar(`<div class="kerja" style="gap:60px"><div style="display:grid;gap:14px;justify-items:center"><div id="kr">${pk('')}</div>${lbB('0.6 kg')}</div>${L.html}</div>`), ...awalBahagi(L).map((z, i) => () => { z.forEach(e => L.buat(e)); cakap(i === 0 ? '0 ÷ 12 = 0. Titik perpuluhan selajur.' : i === 1 ? '6 persepuluh tidak cukup. Tulis 0, turunkan 0.' : '60 ÷ 12 = 5'); }), () => { kr(pk('0.05')); papar(H('0.6 kg ÷ 12 = 0.05 kg')); cakap('Semak: 12 × 0.05 = 0.6'); }]);
} },
fTembikai: { tj: '22.5 ÷ 60', sp: '2.2.4', hlm: 78, c: '22.5 ℓ air tembikai untuk 60 cawan.', m() {
  const L = Bahagi('22.500', 60), on = v => P.querySelectorAll('.sf td').forEach((r, i) => r.classList.toggle('on', i + 1 === v)), C = ['22 tidak cukup. Tulis 0, titik perpuluhan.', '180 paling hampir dengan 225.', '420 paling hampir dengan 450.', '60 × 5 = 300. Tiada baki.'];
  belajar([() => papar(`<div class="kerja" style="gap:60px"><table class="sf">${Array.from({ length: 9 }, (_, i) => `<tr><th>× ${i + 1}</th><td>${(i + 1) * 60}</td></tr>`).join('')}</table>${L.html}<div class="kpt" style="min-width:330px"><div>22.5 = 22.5${u('00')}</div></div></div>`), ...awalBahagi(L).map((z, i) => () => { z.forEach(e => L.buat(e)); on(z[0].v); cakap(C[i]); }), akhir('22.5 ℓ ÷ 60 = 0.375 ℓ', 'Setiap cawan 0.375 ℓ.')]);
} },
fGerak: { tj: 'Bahagi 10, 100, 1 000', sp: '2.2.4', hlm: 79, c: '', m() { gerakTitik(GT.bahagi); } },
cBahagi: { tj: 'Cuba Ini', sp: '2.2.4', hlm: 79, c: '', m() { cubaKira([cB('5.8', 4, '5.80'), cB('937.5', 15), cB('85.015', 49)]); } },
cNilai2: { tj: 'Cari Nilainya', sp: '2.2.4', hlm: 79, c: 'Bahagi: titik gerak ke kiri.', m() { soalP([['6.98 ÷ 10 = ?', '0.698', ['0.0698', '0.698', '69.8'], 'Gerak 1 tempat ke kiri.'], ['46 ÷ 1 000 = ?', '0.046', ['0.046', '0.46', '4.6'], 'Gerak 3 tempat ke kiri.'], [`88.2 ÷ ${an('p')} = 0.882`, 'p = 100', ['p = 10', 'p = 100', 'p = 1 000'], 'Titik gerak 2 tempat ke kiri.'], [`704 ÷ ${an('h')} = 0.704`, 'h = 1 000', ['h = 10', 'h = 100', 'h = 1 000'], 'Titik gerak 3 tempat ke kiri.']]); } },
ingat6: { tj: 'Ingat!', sp: '2.2.4', hlm: 79, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Titik perpuluhan</mark> mesti selajur</span>', `<span>0.6 ÷ 12 = 0.6${u('0')} ÷ 12 = 0.05</span>`, '<span>Bahagi: titik gerak ke <mark>kiri</mark></span>', '<span>54.9 ÷ 100 = 0.549</span> <span>8 973 ÷ 1 000 = 8.973</span>']); } },
/* ---------- 7 Peratus ---------- */
gSusun: { tj: 'Lebih daripada 100%', sp: '2.3.1', hlm: 80, c: '', m() {
  const L = Baris(['1 1/4 = 1 + 1/4', '= 100/100 + [1 × 25|4 × 25]', '= 100% + 25%', '= 125%'], '125%'), o = { w: 230, h: 230, c: W3 };
  belajar(mulaBaris(`<div style="display:flex;gap:22px">${kotakP(1, 1, 1, o)}${kotakP(2, 2, 1, o)}</div>`, L, [() => { kr(`<div style="display:flex;gap:22px">${p100([[100, W3]], 230)}${p100([[25, W3]], 230)}</div>`); cakap('Jadikan perseratus.'); }, () => cakap('Satu penuh ialah 100%.'), () => cakap('Peratus boleh melebihi 100%.')], 'Gambar susun suai: 1 1/4 siap.'));
} },
gTukar: { tj: 'Nombor Bercampur kepada Peratus', sp: '2.3.1', hlm: 80, c: '', m() {
  const a = Baris(['2 3/10 = 2/1 + 3/10', '= 200/100 + 30/100', '= 200% + 30%', '= 230%'], '', 'k5'), b = Baris(['2 3/10 = 2 + 0.3', '= 2.3', '2.3 × 100%', '= 230%'], '', 'k5'), kt = (t, L) => `<div class="cuba" style="align-items:flex-start;min-width:420px"><div class="hasil" style="font-size:26px">${t}</div>${L.html}</div>`, C = ['Asingkan nombor bulat.', 'Tukar kepada pecahan perseratus.', 'Perseratus ialah peratus.', 'Baca: dua ratus tiga puluh peratus.'], D = ['Tukar kepada perpuluhan.', '3/10 ialah 0.3 dalam perpuluhan.'.replace('3/10', pc(3, 10)), 'Darab dengan 100%.', 'Jawapan sama!'];
  belajar([() => { papar(`<div class="kerja" style="gap:60px;align-items:flex-start">${kt('Cara 1', a)}${kt('Cara 2', b)}</div>`); a.buat(a.ev[0]); b.buat(b.ev[0]); cakap(pr('Asingkan nombor bulat dan pecahan.')); }, ...a.ev.slice(1).map((e, i) => () => { a.buat(e); cakap(C[i + 1]); }), ...b.ev.slice(1).map((e, i) => () => { b.buat(e); cakap(D[i + 1]); })]);
} },
gBalik: { tj: 'Peratus kepada Nombor Bercampur', sp: '2.3.1', hlm: 81, c: '', m() {
  const L = Baris(['150% = 100% + 50%', '= 100/100 + 50/100', `= 1 + [50 ${u('÷ 50')}|100 ${u('÷ 50')}]`, '= 1 1/2'], '1 1/2'), o = { w: 240, h: 240, c: W3 };
  belajar(mulaBaris(`<div style="display:flex;gap:22px">${p100([[100, W3]], 240)}${p100([[50, W3]], 240)}</div>`, L, [() => cakap('% bermaksud perseratus.'), () => cakap('100/100 ialah 1. Permudahkan 50/100.'.replace(/(\d+)\/(\d+)/g, (_, a, b) => pc(a, b))), () => { kr(`<div style="display:flex;gap:22px">${kotakP(1, 1, 1, o)}${kotakP(1, 2, 1, o)}</div>`); cakap('Satu penuh dan satu perdua.'); }], '150 petak berwarna.'));
} },
gWarna: { tj: 'Warnakan Petak', sp: '2.3.2', hlm: 82, c: '', m() {
  const Q = [['168%', 168, '168% × 100 petak = 168 petak', '#FF8FC0'], ['1 1/4', 125, '1 1/4 = 125%', '#7CC8F5'], ['1 9/10', 190, '1 9/10 = 190%', HJ]]; let q = 0; const ini = kini, w = papar('<div class="kerja" style="gap:36px"></div>');
  const mula = () => { const [t, n, j, c] = Q[q]; let k = 100, tutup = false; w.innerHTML = `<div id="pt" style="display:flex;gap:16px"></div><div class="cuba" style="gap:14px;width:380px"><div class="hasil" style="font-size:38px">${pr(t)}</div><div class="tny" id="bl" style="font-size:38px"></div><div class="baris" style="width:340px">${[10, 1, -10, -1].map(v => `<button type="button" class="kad" data-v="${v}" style="width:150px;padding:8px 0">${v > 0 ? '+' : '−'} ${Math.abs(v)}</button>`).join('')}</div><button type="button" class="bt u" id="sk">Semak</button></div>`;
    const l = () => { $('#pt').innerHTML = p100([[Math.min(100, k), c]], 330) + p100([[Math.max(0, k - 100), c]], 330); $('#bl').textContent = `${k} petak`; }; l(); cakap('100 petak ialah 100%. Tambah lagi.');
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (tutup) return; k = Math.max(0, Math.min(200, k + +b.dataset.v)); ton(300 + k * 3); l(); });
    $('#sk').onclick = () => { if (tutup) return; if (k !== n) return silap(`${k} petak ialah ${k}%.`); tutup = true; w.querySelector('.baris').remove(); $('#sk').outerHTML = H(`<span style="font-size:28px">${pr(j)}</span>`); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 2200); } }; }; mula();
} },
hBotol: { tj: '125% daripada 24 Botol', sp: '2.3.2', hlm: 82, c: '', m() {
  const L = Baris(['125% × 24', '= (100/100 × 24) + (25/100 × 24)', '= 24 + 6', '= 30'], '30', 'k5'), kt = (n, h, t, w) => `<div style="display:grid;gap:8px;justify-items:center"><div style="background:#D9A066;border:5px solid #8A5A2B;border-radius:12px;padding:10px;width:${w}px;display:flex;flex-wrap:wrap;gap:4px 8px;min-height:${n > 9 ? 156 : 66}px;align-content:center;justify-content:center">${h}</div>${lbB(t)}</div>`, A1 = kt(24, BOTOL2.repeat(24).replace(/height="56"/g, 'height="42"'), 'A: 100%, 24 botol', 330), b6 = c => BOTOL2.repeat(6).replace(/height="56"/g, 'height="42"');
  belajar(mulaBaris(A1, L, [() => cakap('100% dahulu. Kemudian 25% lagi.'), () => { kr(A1 + kt(6, b6(), '+ 25%: 6 botol', 230)); cakap(pr('25/100 ialah 1/4. 24 ÷ 4 = 6')); }, () => cakap('Kotak B ada 30 botol.')], 'Kotak B: 125% daripada kotak A.'));
} },
hSimpan: { tj: 'Berapakah Peratusnya?', sp: '2.3.2', hlm: 83, c: '', m() {
  const S = [`<span class="pc"><i>RM140</i><i>RM70</i></span>`, `<span class="pc"><i>RM140</i><i>RM70</i></span> × 100%`, `= ${pc(2, 1)} × 100%`, '= 200%'], C = ['', 'Darab dengan 100%.', 'Permudahkan: 140 ÷ 70 = 2', '2 kali sasaran ialah 200%.'], br = (n, w, t, c) => `<div style="display:flex;align-items:center;gap:12px;font-size:26px"><span style="width:120px;text-align:right">${n}</span><span style="width:${w}px;height:70px;background:${c};border:4px solid ${DK};border-radius:10px;display:grid;place-items:center">${t}</span></div>`;
  belajar([() => { papar(`<div class="kerja" style="gap:50px"><div style="display:grid;gap:16px">${br('Sasaran', 180, 'RM70', '#A9DCF7')}${br('Simpanan', 360, 'RM140', W3)}</div><div class="gr" id="gg" style="min-width:380px"></div></div>`); cakap('Sasaran RM70. Berjaya simpan RM140.'); }, () => { $('#gg').innerHTML = `<div>${S[0]}</div>`; cakap('Simpanan di atas, sasaran di bawah.'); }, ...S.slice(1).map((t, i) => () => { $('#gg').insertAdjacentHTML('beforeend', `<div class="${i === 2 ? 'hs' : ''}">${t}</div>`); cakap(C[i + 1]); })]);
} },
cPeratus: { tj: 'Cuba Ini', sp: '2.3.2', hlm: 89, c: 'Kira, kemudian pilih.', m() { soalP([['4 7/10 = ?', '470%', ['47%', '407%', '470%'], '400% + 70%'], ['208% = ?', '2 2/25', ['2 8/10', '2 2/25', '20 4/5'], '8/100: bahagi dengan 4.'], ['130% daripada 30 biji telur', '39 biji', ['33 biji', '39 biji', '43 biji'], '30 + 9'], ['108 daripada sasaran 90', '120%', ['108%', '118%', '120%'], '108/90 × 100%'], ['180 daripada pengeluaran asal 80', '225%', ['180%', '200%', '225%'], '180/80 × 100%']]); } },
ingat7: { tj: 'Ingat!', sp: '2.3.1', hlm: 80, c: 'Salin dalam buku.', m() { ingat([`<span>${pr('1 1/4 = 100% + 25% = 125%')}</span>`, `<span>${pr('150% = 100/100 + 50/100 = 1 1/2')}</span>`, `<span>125% daripada 24 ${pr('= 125/100 × 24 = 30')}</span>`, `<span>${pr('[RM140|RM70]')} × 100% = 200%</span>`]); kecil(); } },
/* ---------- 8 Selesaikan masalah ---------- */
sHoki: { tj: 'Bola Sepak dan Hoki', sp: '2.4.1', hlm: 84, c: 'Baca bersama-sama.', m() { masalah({ gbr: BOLA, cerita: pr('4/5 daripada murid suka bola sepak. 1/3 daripada kumpulan itu juga suka hoki. Nyatakan pecahan murid yang suka kedua-duanya.'), diberi: pr('4/5 suka bola sepak, 1/3 daripadanya suka hoki'), dicari: 'pecahan yang suka kedua-duanya', rajah: `<div style="display:flex;gap:20px;align-items:center;justify-content:center">${kisi(3, 5, 400, 132, (i, j) => j < 4 ? (i ? UG : LOREK) : '', '4 daripada 15 petak bertindih')}</div>`, L: [Baris(['1/3 × 4/5', '= [1 × 4|3 × 5]', '= 4/15'], '4/15')], ayat: '1/3 × 4/5', jawab: pr('4/15 daripada murid suka kedua-duanya.'), semak: 'Bilang petak bertindih: 4 daripada 15.' }); } },
sKomputer: { tj: 'Muatkah Kotak Ini?', sp: '2.4.1', hlm: 85, c: 'Baca bersama-sama.', m() { const L = DarabP('1.26', 12, { c: 76, h: 50, kpl: false }); masalah({ gbr: LAPTOP, cerita: 'Sebuah komputer riba 1.26 kg. Kotak A boleh menampung hingga 14 kg. Bolehkah kotak itu menampung 12 buah komputer riba?', diberi: '1.26 kg sebuah, had 14 kg', dicari: 'jisim 12 buah komputer riba', rajah: `<div style="display:grid;grid-template-columns:repeat(6,76px);gap:6px;justify-content:center">${`<span style="background:#DDE7F3;border:3px solid ${DK};border-radius:8px;font-size:23px;text-align:center;line-height:38px">1.26</span>`.repeat(12)}</div>`, L: [L], ayat: '12 × 1.26', jawab: '15.12 kg melebihi 14 kg. Tidak boleh.', semak: 'Semak: 15.12 ÷ 12 = 1.26' }); } },
sPameran: { tj: 'Pameran Buku', sp: '2.4.1', hlm: 86, c: 'Baca bersama-sama.', m() { const br = (n, X) => `<div style="display:flex;align-items:center;margin:4px 0;font-size:24px"><span style="width:110px">${n}</span>${X.map(([t, w, c]) => `<span style="width:${w}px;background:${c};border:3px solid ${DK};text-align:center;line-height:36px">${t}</span>`).join('')}</div>`; masalah({ gbr: BUKUP, cerita: 'Hari pertama, 600 orang pengunjung. Hari kedua meningkat 70% berbanding dengan hari pertama. Berapakah pengunjung hari kedua?', diberi: '600 orang, meningkat 70%', dicari: 'pengunjung hari kedua', rajah: br('Pertama', [['100%', 220, '#A9DCF7']]) + br('Kedua', [['100%', 220, '#A9DCF7'], ['70%', 154, W3]]), L: [Baris(['100% + 70% = 170%', '170/100 × 600', '= 170 × 6', '= 1 020'], '1020', 'k5')], ayat: '170% × 600', jawab: 'Hari kedua: 1 020 orang pengunjung.', semak: 'Semak: 600 + 420 = 1 020' }); } },
sBas: { tj: 'Bas Ekspres', sp: '2.4.1', hlm: 87, c: 'Baca bersama-sama.', m() { const L = Lazim('×', ['682.03', '2'], { c: 64, h: 58, kpl: false }), m = masalah; m({ gbr: BAS, cerita: 'Kuala Perlis ke Johor Bahru: 682.03 km. Berapakah jarak pergi dan balik? Nyatakan kepada satu tempat perpuluhan.', diberi: '682.03 km sehala', dicari: 'jarak pergi dan balik', rajah: `<svg class="gbr" width="500" height="112" viewBox="0 0 500 112" role="img" aria-label="Pergi dan balik"><g fill="${DK}" font-size="24"><text x="4" y="64">K. Perlis</text><text x="398" y="64">J. Bahru</text><text x="250" y="30" text-anchor="middle">682.03 km</text><text x="250" y="104" text-anchor="middle">682.03 km</text></g><path d="M122 44H380m-14-9 14 9-14 9M380 68H122m14-9-14 9 14 9" stroke="#E0325C" stroke-width="4" fill="none"/></svg>`, L: [L], ayat: '2 × 682.03', jawab: '1 364.06 km menjadi 1 364.1 km.', semak: 'Digit di kanan 0 ialah 6. Tambah 1.' }); } },
cMasalah: { tj: 'Cuba Ini', sp: '2.4.1', hlm: 87, c: 'Kira, kemudian pilih.', m() { soalP([['Reban A: 120 ekor ayam. Reban B:<br>1 1/3 daripada A. Berapa ekor di B?', '160 ekor', ['140 ekor', '160 ekor', '180 ekor'], '120 + 40'], ['Adunan 15.48 kg untuk 24 biji kek.<br>Berapakah jisim sebiji kek?', '0.645 kg', ['0.645 kg', '6.45 kg', '371.52 kg'], '15.48 ÷ 24'], ['Abang belanja RM230. Kakak 150%<br>daripada abang. Belanja kakak?', 'RM345', ['RM115', 'RM245', 'RM345'], 'RM230 + RM115'], ['Jag 1.5 ℓ. Keluarkan 0.35 ℓ, tambah<br>0.115 ℓ. Isi padu sekarang?', '1.265 ℓ', ['1.035 ℓ', '1.265 ℓ', '1.965 ℓ'], '1.5 − 0.35 = 1.15'], ['5/6 daripada 120 buah buku disumbang.<br>Berapakah bakinya?', '20 buah', ['20 buah', '24 buah', '100 buah'], '5/6 × 120 = 100']]); } },
ingat8: { tj: 'Ingat!', sp: '2.4.1', hlm: 84, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Diberi</mark> dan <mark>Dicari</mark></span>', '<span><mark>Lukis</mark> rajah atau jadual</span>', '<span><mark>Kira</mark></span> <span>jawapan dalam bentuk termudah</span>', '<span><mark>Semak</mark> jawapan dan unit</span>']); } }
};

/* ==================== SUBTOPIK (ikut tajuk kecil buku teks) ==================== */
const SUB = [
  { nama: 'Darab Nombor Bulat dengan Pecahan', w: '#8FD8F7', i: `<span class="pt">${pr('2 × 3/4')}</span>`, s: ['aGula', 'aPotong', 'aAyah', 'aEnam', 'cBulat', 'ingat1'] },
  { nama: 'Darab Dua Pecahan', w: '#FFC4D6', i: `<span class="pt">${pr('2/5 × 2/3')}</span>`, s: ['bKuih', 'bLipat', 'bSuku', 'bCampur', 'bMana', 'cDua', 'ingat2'] },
  { nama: 'Bundarkan Perpuluhan', w: '#BFD9FF', i: '10.17 → 10.2', s: ['cGaris', 'cDigit', 'cBina', 'cBundar', 'ingat3'] },
  { nama: 'Tambah dan Tolak Perpuluhan', w: '#BFE8A8', i: '80 − 63.819', s: ['dJarak', 'dSifar', 'dMana', 'dHilang', 'cTT', 'ingat4'] },
  { nama: 'Darab Perpuluhan', w: '#FFD98A', i: '24 × 1.046', s: ['eOren', 'eSekolah', 'eGerak', 'cDarab', 'cNilai', 'ingat5'] },
  { nama: 'Bahagi Perpuluhan', w: '#A9E4E8', i: '0.6 ÷ 12', s: ['fBiskut', 'fTembikai', 'fGerak', 'cBahagi', 'cNilai2', 'ingat6'] },
  { nama: 'Nombor Bercampur dan Peratus', w: '#E3CCFF', i: '125%', s: ['gSusun', 'gTukar', 'gBalik', 'gWarna', 'hBotol', 'hSimpan', 'cPeratus', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#B8E6D0', i: `<span class="pt">${pr('1/3 × 4/5')}</span>`, s: ['sHoki', 'sKomputer', 'sPameran', 'sBas', 'cMasalah', 'ingat8'] }
];
mulaNota();
