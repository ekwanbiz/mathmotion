'use strict';
/* Tahun 4 · Bab 2: Pecahan, Perpuluhan dan Peratus. Buku teks hlm 67–104.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 4 · Bab 2', tajuk: 'Pecahan, Perpuluhan dan Peratus' };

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
const NTP = ['ratus', 'puluh', 'sa', 'persepuluh', 'perseratus', 'perseribu'], nmT = r => NTP[r + 2], klT = r => ['t', 'p', 's', 'sp', 'sr', 'sb'][r + 2];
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
const jwp = L => L.teks;
const ANAK = `<svg class="arw" viewBox="0 0 58 90" aria-hidden="true"><path d="M4 76C40 76 14 16 46 16m-12-12 14 12-14 12" fill="none" stroke="#E0325C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// langkah penerangan: satu kiraan, kotak kiraan di sebelah kanan
const kotak = h => { const k = P.querySelector('.kpt'); k.insertAdjacentHTML('beforeend', `<div>${h}</div>`); };
const jalan = L => L.ev.map(e => () => { L.buat(e); if (e.j === 'isi') { kotak(e.kata); cakap(L.tmp(e.c)[0].toUpperCase() + L.tmp(e.c).slice(1) + '.'); } else cakap(e.kata); });
const akhir = (h, t) => () => { P.querySelector('.kpt').insertAdjacentHTML('beforeend', `<div class="hasil">${h}</div>`); cakap(t || 'Baca jawapan bersama-sama.'); };
const ajar = L => () => papar(`<div class="kerja">${L.html}<div class="kpt"></div></div>`);
const semua = L => L.ev.forEach(e => L.buat(e));
// digit yang hanya diturunkan (tiada nombor di bawah, tiada simpanan) disatukan dengan langkah sebelumnya
const kumpul = L => { const K = []; L.ev.forEach(e => { const z = K[K.length - 1], y = z && z[z.length - 1]; if (z && ((e.j === 'tukar' && y.j === 'tukar') || (y.j === 'isi' && (e.sisa || e.turun)))) z.push(e); else K.push([e]); }); return K.map(z => () => { z.forEach(e => L.buat(e)); cakap(z[0].kata); }); };
const bersambung = (L1, L2) => [() => { papar(`<div class="kerja">${L1.html}${ANAK}${L2.html}</div>`); L2.sorok(); }, ...kumpul(L1), () => { L2.buka(); cakap('Bawa jawapan ke sini.'); }, ...kumpul(L2)];
/* murid mengira di depan: isi digit dari sa dengan pad nombor. Soalan: {a: ayat, L: () => [kiraan...]} */
function cubaKira(S) {
  let q = 0; const ini = kini, w = papar('<div class="cuba"></div>');
  const mula = () => {
    const { a, L: buat, u = '' } = S[q], L = buat(), adaTolak = L.some(l => l.ev.some(e => e.j === 'tukar')); let l = 0, e = 0, sudah = false;
    w.innerHTML = `<div class="tny nw">${a.replace('?', '<span class="lb jw" style="min-height:0;min-width:84px;background:#FFE27A">?</span>')}</div><div class="kerja">${L.map(x => x.html).join(ANAK)}<div class="pdk">${[7, 8, 9, 4, 5, 6, 1, 2, 3, 0].map(x => `<button type="button" class="kad" data-v="${x}"${x || adaTolak ? '' : ' style="grid-column:2"'}>${x}</button>`).join('')}${adaTolak ? '<button type="button" class="kad lbr" data-v="tukar">Tukar</button>' : ''}</div></div>`;
    L.slice(1).forEach(x => x.sorok());
    const tanda = on => { const E = L[l].ev.slice(e).find(z => z.j === 'isi'), s = E && L[l].sel(E.c); if (!s) return; if (s.tagName === 'rect') s.setAttribute('fill', on ? '#FFE27A' : 'none'); else s.classList.toggle('kini', on); };
    const maju1 = () => { tanda(false); L[l].buat(L[l].ev[e++]); while (L[l].ev[e] && L[l].ev[e].j === 'turun') L[l].buat(L[l].ev[e++]);
      if (e === L[l].ev.length) { if (++l === L.length) { sudah = true; w.querySelector('.jw').innerHTML = S[q].j ? S[q].j : jwp(L[l - 1]); w.querySelector('.jw').style.background = '#C9F2C2'; if (++q === S.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 1700); } return; } e = 0; L[l].buka(); }
      tanda(true); ton(560 + e * 30); };
    w.querySelectorAll('.pdk .kad').forEach(b => b.onclick = () => { if (sudah) return; const z = L[l].ev[e], v = b.dataset.v;
      if (v === 'tukar') { if (z.j !== 'tukar') { goyang(b); return silap('Cukup. Terus tolak.'); } cakap(z.kata); return maju1(); }
      if (z.j === 'tukar') { goyang(b); return silap('Tidak cukup. Tekan Tukar.'); }
      if (+v !== z.v) { goyang(b); return silap(z.tip); } cakap(z.kata); maju1(); });
    tanda(true); cakap(u || (L[0].baki === undefined ? 'Mula dari sa.' : 'Mula dari kiri.'));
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
function Baris(B, teks) { const id = 'br' + ++_id; return { baris: 1, html: `<div class="gr" id="${id}"></div>`, ev: B, teks, sorok() {}, buka() {}, buat(e) { document.getElementById(id).insertAdjacentHTML('beforeend', `<div class="${e === B[B.length - 1] ? 'hs' : ''}">${pr(e)}</div>`); } }; }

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
const KARIPAP = (s = 74) => `<svg width="${s}" height="${s * .72}" viewBox="0 0 74 53" aria-hidden="true"><path d="M5 46Q4 6 37 6t32 40z" fill="#E9A94B" stroke="#A8691C" stroke-width="3.5" stroke-linejoin="round"/><path d="M11 40q-2-26 26-27t26 27" fill="none" stroke="#A8691C" stroke-width="3" stroke-dasharray="5 5"/></svg>`;
const PENGANAN = (s = 46) => `<svg width="${s}" height="${s}" viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="20" fill="#C9813A" stroke="#8A4F1B" stroke-width="3"/><circle cx="23" cy="23" r="11" fill="#E3A65C"/></svg>`;
const TOPI = w => `<svg width="96" height="66" viewBox="0 0 50 34" aria-hidden="true"><path d="M7 24Q7 4 24 4t17 20z" fill="${w}"/><path d="M4 24h42q3 7-5 7H9q-8 0-5-7z" fill="#23304A"/></svg>`;
const BUAHN = `<svg width="190" height="120" viewBox="0 0 190 120" style="flex:none" aria-hidden="true"><path d="M22 40q4-24 16-34 4 16 2 24 8-18 22-22-2 18-12 32z" fill="#3FA02F"/><ellipse cx="38" cy="76" rx="26" ry="36" fill="#F2A23A"/><path d="M18 60l40 34M18 90l40-34M14 76h48" stroke="#B97014" stroke-width="3"/><circle cx="108" cy="78" r="36" fill="#3FA02F"/><path d="M92 46q-10 32 0 64M108 42v72M124 46q10 32 0 64" stroke="#1F6A2A" stroke-width="5" fill="none"/><ellipse cx="166" cy="88" rx="22" ry="26" fill="#FFB23A"/></svg>`;
const PEMADAM = `<svg width="190" height="84" viewBox="0 0 190 84" style="flex:none" aria-hidden="true"><rect x="8" y="10" width="174" height="60" rx="18" fill="#2F9FE0"/><path d="M95 10h69q18 0 18 18v24q0 18-18 18H95z" fill="#E0485A"/><circle cx="72" cy="34" r="10" fill="#fff"/><circle cx="118" cy="34" r="10" fill="#fff"/><circle cx="74" cy="35" r="4.5" fill="${DK}"/><circle cx="116" cy="35" r="4.5" fill="${DK}"/><path d="M80 52q15 12 30 0" stroke="${DK}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
const KEKB = `<svg width="170" height="130" viewBox="0 0 170 130" style="flex:none" aria-hidden="true"><ellipse cx="85" cy="112" rx="78" ry="14" fill="#fff" stroke="#BFD9EE" stroke-width="4"/><path d="M20 56v44q0 14 65 14t65-14V56z" fill="#FFF6E0" stroke="#B97014" stroke-width="3"/><path d="M20 72q0 14 65 14t65-14" stroke="#E0485A" stroke-width="9" fill="none"/><ellipse cx="85" cy="54" rx="65" ry="22" fill="#E0485A"/><path d="M85 32v44M20 54h130M40 38l90 32M130 38 40 70" stroke="#fff" stroke-width="3"/></svg>`;
const KITAR = `<svg width="120" height="130" viewBox="0 0 120 130" style="flex:none" aria-hidden="true"><path d="M18 34h84l-8 90H26z" fill="#3FA84A" stroke="${DK}" stroke-width="4"/><rect x="10" y="18" width="100" height="18" rx="7" fill="#2F8A3A" stroke="${DK}" stroke-width="4"/><path d="M60 58l14 22H46zM42 88l-8 14h22M78 88l8 14H68" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/></svg>`;
const BELONK = `<svg width="150" height="110" viewBox="0 0 150 110" style="flex:none" aria-hidden="true"><ellipse cx="78" cy="34" rx="44" ry="28" fill="#E0485A"/><path d="M36 38 22 30v18z" fill="#E0485A"/><rect x="20" y="62" width="112" height="22" rx="10" fill="#7CCBF2" stroke="${DK}" stroke-width="4"/><circle cx="42" cy="90" r="14" fill="${DK}"/><circle cx="110" cy="90" r="14" fill="${DK}"/><circle cx="42" cy="90" r="5" fill="#fff"/><circle cx="110" cy="90" r="5" fill="#fff"/></svg>`;
const BENDERAH = `<svg width="110" height="120" viewBox="0 0 110 120" style="flex:none" aria-hidden="true"><path d="M16 6v110" stroke="#8A5A2B" stroke-width="8" stroke-linecap="round"/><path d="M20 12q22-12 42 0t42 0v52q-22 12-42 0t-42 0z" fill="#3FA84A"/></svg>`;
const DUITK = `<svg width="130" height="90" viewBox="0 0 130 90" style="flex:none" aria-hidden="true"><rect x="6" y="14" width="118" height="62" rx="8" fill="#A9DC8A" stroke="#3F7F2A" stroke-width="4"/><circle cx="65" cy="45" r="19" fill="#fff" stroke="#3F7F2A" stroke-width="4"/><text x="65" y="54" text-anchor="middle" font-size="24" style="font-family:Nunito;font-weight:900" fill="#3F7F2A">RM</text></svg>`;
const AHLI = `<svg width="130" height="100" viewBox="0 0 130 100" style="flex:none" aria-hidden="true">${[[34, '#2F80D0'], [96, '#E0485A'], [65, '#3FA84A']].map(([x, w], i) => `<circle cx="${x}" cy="${i === 2 ? 34 : 28}" r="16" fill="#F2C79A"/><path d="M${x - 26} ${i === 2 ? 98 : 90}q0-36 26-36t26 36z" fill="${w}"/>`).join('')}</svg>`;

/* ==================== SLAID ==================== */
const u = t => `<span class="u">${t}</span>`, v1 = t => `<span class="v">${t}</span>`;
const A = {
/* ---------- 1 Tukar ---------- */
aKek: { tj: 'Satu Satu Perempat Kek', sp: '2.1.1', hlm: 67, c: 'Berapa semua suku kek?', m() { const o = { s: 230, w: '#F2A65A' }, L = Baris(['1 1/4', '= 1 + 1/4', '= 4/4 + 1/4', '= 5/4'], '5/4'), g = (a, b) => `<div style="display:flex;gap:26px">${a}${b}</div>`; belajar(terang(g(bulat(1, 1, o), bulat(4, 1, o)), L, [() => cakap('Satu kek penuh dan satu perempat.'), () => { kr(g(bulat(4, 4, o), bulat(4, 1, o))); cakap('Potong kek penuh kepada 4 bahagian.'); }, () => cakap('Ada 5 bahagian satu perempat.')])); } },
aGaris: { tj: 'Garis Nombor', sp: '2.1.1', hlm: 68, c: 'Lompat satu perlapan sampai 1 3/8.', m() {
  let j = 0; const G = papar('<div style="width:100%;display:flex;justify-content:center"></div>'), b = papar(`<button type="button" class="bt u" id="lp" style="min-height:84px;font-size:28px">+ ${pc(1, 8)}</button>`); cakap(pr('Lompat sampai 1 3/8.'));
  const at = (i, x) => i > j ? '' : i < 8 ? (i ? pcS(x, 28, i, 8) : '') : i === 8 ? `<text x="${x}" y="44" text-anchor="middle" font-size="34">1</text>` : `<text x="${x - 15}" y="46" text-anchor="middle" font-size="30">1</text>${pcS(x + 10, 28, i - 8, 8)}`;
  const l = () => { G.innerHTML = grs(11, (i, x) => at(i, x) + (i && i <= j ? pcS(x, 132, i, 8, 26, i === 11 ? MR : DK) : i ? '' : `<text x="${x}" y="134" text-anchor="middle" font-size="28">0</text>`), x => ckt(x(j)) + (j === 11 ? `<ellipse cx="${x(11)}" cy="38" rx="37" ry="38" fill="none" stroke="${MR}" stroke-width="4"/><ellipse cx="${x(11)}" cy="142" rx="32" ry="38" fill="none" stroke="${MR}" stroke-width="4"/>` : ''), { t: 200, a: -10 }).svg.replace('class="garis"', 'class="garis" style="width:1120px"'); }; l();
  b.onclick = () => { if (j > 10) return; j++; ton(400 + j * 40); l(); cakap(`${j} per lapan.`.replace('per lapan', 'perlapan')); if (j === 11) { b.outerHTML = H(pr('1 3/8 = 11/8')); siap('Dua nama, satu nilai.'); } };
} },
aCara: { tj: 'Cara Darab dan Tambah', sp: '2.1.1', hlm: 68, c: 'Tukar 2 7/9.', m() { const o = { w: 96, h: 300, c: W3 }, L = Baris([`2 7/9 = [2 ${u('× 9')} + 7|9]`, '= [18 + 7|9]', '= 25/9'], '25/9'); belajar([() => { papar(`<div class="kerja" style="gap:50px"><div id="kr" style="display:flex;gap:16px">${kotakP(1, 1, 1, o) + kotakP(1, 1, 1, o) + kotakP(9, 1, 7, o)}</div>${L.html}</div>`); cakap(pr('Tukar 2 7/9 kepada pecahan tak wajar.')); }, () => { L.buat(L.ev[0]); cakap('Darab nombor bulat dengan penyebut.'); }, () => { kr(kotakP(9, 1, 9, o) + kotakP(9, 1, 9, o) + kotakP(9, 1, 7, o)); L.buat(L.ev[1]); cakap('9 + 9 + 7 bahagian.'); }, () => { L.buat(L.ev[2]); cakap('Penyebut kekal 9.'); }]); } },
bPetak: { tj: 'Tukar Pecahan Tak Wajar', sp: '2.1.1', hlm: 69, c: '', m() {
  let j = 0; const G = papar('<div class="baris" style="gap:34px"></div>'), b = papar(`<button type="button" class="bt u" id="lp" style="min-height:84px;font-size:28px">+ ${pc(1, 4)}</button>`); cakap(pr('Warnakan 9/4. Tekan sampai cukup.'));
  const l = () => G.innerHTML = [0, 1, 2].map(i => { const k = Math.max(0, Math.min(4, j - 4 * i)); return `<div style="display:grid;gap:10px;justify-items:center">${kotakP(2, 2, k, { w: 190, h: 190 })}<span class="tny" style="min-height:92px;font-size:38px">${k ? (k === 4 ? pr('4/4 = 1') : pc(k, 4)) : ''}</span></div>`; }).join(''); l();
  b.onclick = () => { if (j > 8) return; j++; ton(420 + j * 40); l(); cakap(`${j} bahagian.`); if (j === 9) { b.outerHTML = H(pr('9/4 = 2 1/4')); siap('2 penuh dan 1 bahagian.'); } };
} },
bBahagi: { tj: 'Cara Bahagi', sp: '2.1.1', hlm: 69, c: '22 ÷ 7. Lihat hasil bahagi dan baki.', m() {
  const L = Bahagi('22', 7, { t: 230 }), kd2 = h => P.querySelector('.df').insertAdjacentHTML('beforeend', `<div style="font-size:32px">${h}</div>`);
  belajar([() => papar(`<div class="kerja" style="gap:50px"><div class="besar" style="font-size:72px;letter-spacing:0">${pr('22/7 =')}</div>${L.html}<div class="df" style="min-width:440px"></div></div>`), () => { L.ev.forEach(e => L.buat(e)); cakap('22 ÷ 7 = 3 baki 1'); }, () => { kd2(`Hasil bahagi 3: ${v1('nombor bulat')}`); cakap('Ada 3 yang penuh.'); }, () => { kd2(`Baki 1: ${u('pengangka')}`); cakap('Tinggal 1 bahagian.'); }, () => { kd2('Pembahagi 7: penyebut'); cakap('Penyebut kekal.'); }, () => { P.querySelector('.df').insertAdjacentHTML('beforeend', H(`<span>${pr('22/7 = 3 1/7')}</span>`)); cakap('Baca bersama-sama.'); }]);
} },
cTukar: { tj: 'Cuba Ini', sp: '2.1.1', hlm: 103, c: 'Kira, kemudian pilih.', m() { soalP([['12/5 = ?', '2 2/5', ['2 1/5', '2 2/5', '5 2/2'], '12 ÷ 5 = 2 baki 2'], ['29/7 = ?', '4 1/7', ['4 1/7', '3 8/7', '4 7/1'], '29 ÷ 7 = 4 baki 1'], ['5 3/8 = ?', '43/8', ['40/8', '43/8', '53/8'], '5 × 8 + 3'], ['10 1/3 = ?', '31/3', ['11/3', '30/3', '31/3'], '10 × 3 + 1'], [pr('15/4 sama dengan 4 1/4?'), 'tidak', ['ya', 'tidak'], '15 ÷ 4 = 3 baki 3']]); } },
ingat1: { tj: 'Ingat!', sp: '2.1.1', hlm: 68, c: 'Salin dalam buku.', m() { ingat([`<span>${pr(`2 7/9 = [2 × 9 + 7|9] = 25/9`)}</span>`, '<span><mark>Darab</mark> penyebut dan <mark>tambah</mark> pengangka</span>', `<span>${pr('22/7 = 3 1/7')}</span> <span>22 ÷ 7 = 3 baki 1</span>`, `<span>Hasil bahagi: ${v1('nombor bulat')}</span> <span>Baki: ${u('pengangka')}</span>`]); kecil(); } },
/* ---------- 2 Tambah ---------- */
tBakar: { tj: 'Kuih Bakar', sp: '2.1.2', hlm: 71, c: '', m() {
  let n = 0; papar(`<div class="kerja" style="gap:60px"><svg width="350" height="350" viewBox="0 0 200 200" role="group" aria-label="Kuih bakar 8 bahagian">${Array.from({ length: 8 }, (_, i) => { const t = k => { const a = k / 8 * 2 * Math.PI - Math.PI / 2; return [100 + 78 * Math.cos(a), 100 + 78 * Math.sin(a)]; }, [x, y] = t(i), [p, q] = t(i + 1); return `<path data-i="${i}" role="button" tabindex="0" aria-label="Bahagian ${i + 1}" style="cursor:pointer" d="M100 100 ${x} ${y}A30.5 30.5 0 0 1 ${p} ${q}z" fill="#C98A3A" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`; }).join('')}</svg><div class="gr" id="gg" style="min-width:330px"><div>${pr('2/8 + 3/8')}</div></div></div>`); cakap('Tekan 2 bahagian. Kemudian 3 lagi.');
  P.querySelectorAll('[role=button]').forEach(g => { const go = () => { if (n > 4 || g.dataset.k) return; g.dataset.k = 1; g.setAttribute('fill', n < 2 ? W1 : W2); n++; ton(480 + n * 60); if (n < 5) return cakap(n === 2 ? 'Saya makan 2. Abang makan 3.' : `${n} bahagian.`); $('#gg').insertAdjacentHTML('beforeend', `<div>${pr('= [2 + 3|8]')}</div><div class="hs">${pr('= 5/8')}</div>`); siap('Tambah pengangka. Penyebut kekal.'); }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } }; });
} },
tGaris: { tj: 'Tambah Tiga Pecahan', sp: '2.1.2', hlm: 71, c: '', m() {
  const g = grs(12, lp(9, 26), () => '', { t: 215, a: -45 }), lk = (a, b, t) => `<path class="muncul" d="M${g.x(a)} 74Q${(g.x(a) + g.x(b)) / 2} -14 ${g.x(b)} 74" fill="none" stroke="${MR}" stroke-width="5"/><text x="${(g.x(a) + g.x(b)) / 2 - 22}" y="4" font-size="30" text-anchor="middle" style="fill:${MR}">+</text>${pcS((g.x(a) + g.x(b)) / 2 + 6, -14, t, 9, 25, MR)}`;
  belajar([() => { papar(`<div class="besar nw" style="font-size:34px;letter-spacing:0">${pr('2/9 + 4/9 + 5/9')}</div>`); papar(g.svg.replace('class="garis"', 'class="garis" style="width:790px"')); tambahG(ckt(g.x(2))); cakap(pr('Mula dari 2/9.')); }, () => { tambahG(lk(2, 6, 4) + ckt(g.x(6))); cakap('4 langkah ke kanan.'); }, () => { tambahG(lk(6, 11, 5) + ckt(g.x(11))); cakap(pr('5 langkah lagi: 11/9')); }, () => { papar(H(pr('11/9 = 9/9 + 2/9 = 1 2/9'))); cakap('Tukar kepada nombor bercampur.'); }]);
} },
tBulat: { tj: 'Ada Nombor Bulat', sp: '2.1.2', hlm: 72, c: 'Asingkan nombor bulat dan pecahan.', m() { const o = { w: 74, h: 116 }, B1 = '#5AB4F0', B2 = '#F2808C', B3 = '#FFD23F', a = kotakP(1, 1, 1, { ...o, c: B1 }).repeat(2), m = kotakP(1, 1, 1, { ...o, c: B2 }).repeat(3), rw = h => `<div style="display:flex;gap:10px">${h}</div>`, L = Baris(['2 1/4 + 3 + 3/4', '= 2 + 3 + 1/4 + 3/4', '= 5 + 4/4', '= 6'], '6');
  belajar(terang(rw(a + kotakP(4, 1, 1, { ...o, c: B1 })) + rw(m + kotakP(4, 1, 3, { ...o, c: B3 })), L, [() => cakap('Tambah nombor bulat dahulu.'), () => { kr(rw(a + m + `<div class="sq" style="width:74px;height:116px;grid-template:repeat(4,1fr)/1fr"><i style="background:${B1}"></i>${`<i style="background:${B3}"></i>`.repeat(3)}</div>`)); cakap(pr('1/4 dan 3/4 jadi satu penuh.')); }, () => cakap('5 tambah 1.')])); } },
tLain: { tj: 'Penyebut Tak Sama', sp: '2.1.2', hlm: 73, c: 'Penyebut 3 dan 2. Samakan!', m() { const o = { w: 500, h: 84, fs: 28 }, L = Baris(['2/3 + 1/2', `= [2 ${u('× 2')}|3 ${u('× 2')}] + [1 ${u('× 3')}|2 ${u('× 3')}]`, '= 4/6 + 3/6 = 7/6', '= 1 1/6'], '1 1/6'); belajar(terang(jalur(3, [[2, W4]], o) + jalur(2, [[1, W3]], o), L, [() => { kr(jalur(6, [[4, W4]], o) + jalur(6, [[3, W3]], o)); cakap('Penyebut sama ialah 6.'); }, () => { kr(jalur(6, [[4, W4], [2, W3]], o) + jalur(6, [[1, W3]], o)); cakap('Tambah pengangka.'); }, () => cakap('Satu penuh dan satu perenam.')])); } },
tSifir: { tj: 'Guna Sifir', sp: '2.1.2', hlm: 73, c: 'Cari nombor sama dalam sifir 6 dan 10.', m() { const L = Baris(['9/10 + 2 5/6', '= 27/30 + 2 25/30', '= 2 52/30', '= 2 + 30/30 + 22/30', `= 3 [22 ${u('÷ 2')}|30 ${u('÷ 2')}] = 3 11/15`], '3 11/15', 'k5'); belajar(terang(sifir([6, 10], 5, 0), L, [() => { kr(sifir([6, 10], 5, 30)); cakap('30 ada dalam kedua-dua sifir.'); }, () => cakap('27 + 25 = 52'), () => cakap(pr('30/30 ialah 1.')), () => cakap('Jawapan mesti dalam bentuk termudah.')])); } },
cTambah: { tj: 'Cuba Ini', sp: '2.1.2', hlm: 103, c: '', m() { kiraP(KP.tambah); } },
ingat2: { tj: 'Ingat!', sp: '2.1.2', hlm: 71, c: 'Salin dalam buku.', m() { ingat(['<span>Tambah <mark>pengangka</mark> sahaja</span> <span>penyebut kekal</span>', '<span><mark>Penyebut tak sama</mark> cari yang sama paling kecil</span>', `<span>${pr('2/3 + 1/2 = 4/6 + 3/6 = 7/6')}</span>`, `<span>${pr('7/6 = 1 1/6')}</span> <span>tukar kepada nombor bercampur</span>`]); kecil(); } },
/* ---------- 3 Tolak ---------- */
kBulan: { tj: 'Kuih Bulan', sp: '2.1.3', hlm: 75, c: '', m() {
  let n = 0; const o = { s: 270, w: '#C98A4B' }; papar(`<div class="kerja" style="gap:34px">${bulat(1, 1, o)}${bulat(8, 7, { ...o, tekan: true })}<div class="gr" id="gg" style="min-width:330px"><div>${pr('1 7/8 − 5/8')}</div></div></div>`); cakap('Ambil 5 bahagian. Tekan!');
  P.querySelectorAll('[role=button]').forEach(g => { const go = () => { if (n > 4 || g.dataset.k) return; g.dataset.k = 1; g.setAttribute('fill', '#fff'); g.setAttribute('stroke-dasharray', '9 7'); n++; ton(720 - n * 60); cakap(`Tinggal 1 dan ${7 - n} bahagian.`); if (n === 5) { $('#gg').insertAdjacentHTML('beforeend', `<div>${pr('= 1 2/8')}</div><div class="hs">${pr(`= 1 [2 ${u('÷ 2')}|8 ${u('÷ 2')}] = 1 1/4`)}</div>`); siap('Tolak pengangka sahaja. Permudahkan.'); } }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } }; });
} },
kSatu: { tj: 'Tolak daripada 1', sp: '2.1.3', hlm: 76, c: '', m() {
  let j = 0; papar(`<div class="besar nw" id="jw" style="font-size:46px;letter-spacing:0">${pr('1 − 2/7 = ?')}</div>`); papar('<div id="gg" style="width:100%;display:flex;justify-content:center"></div>'); papar(`<button type="button" class="bt u" id="lp" style="min-height:88px;font-size:28px">− ${pc(1, 7)}</button>`); cakap(pr('1 = 7/7. Bilang menurun 2 langkah.'));
  const l = () => $('#gg').innerHTML = grs(7, lp(7), x => `<text x="${x(7) + 20}" y="150" font-size="30">= 1</text>${Array.from({ length: j }, (_, i) => `<path d="M${x(7 - i) - 4} 72Q${x(6.5 - i)} 14 ${x(6 - i) + 4} 72" fill="none" stroke="${MR}" stroke-width="5"/>`).join('')}<use href="#katak" x="${x(7 - j) - 36}" y="18" width="72" height="60"/>`, { t: 172 }).svg.replace('viewBox="0 0 900', 'viewBox="0 0 940').replace('class="garis"', 'class="garis" style="width:900px"'); l();
  $('#lp').onclick = () => { if (j > 1) return; j++; ton(700 - j * 60); l(); cakap(pr(`${7 - j}/7`)); if (j === 2) { $('#lp').remove(); $('#jw').innerHTML = pr('1 − 2/7 = 7/7 − 2/7 =') + ` <span style="background:#FFF3B0;border-radius:18px;padding:0 12px;display:inline-block">${pc(5, 7)}</span>`; siap(pr('Baki 5/7.')); } };
} },
kEmpat: { tj: 'Tolak daripada Nombor Bulat', sp: '2.1.3', hlm: 76, c: 'Ada 4. Tolak 2 3/4.', m() {
  const o = { w: 150, h: 150, c: '#A9DCF7' }, g = h => `<div style="display:grid;grid-template-columns:repeat(2,150px);gap:14px">${h}</div>`, p = kotakP(1, 1, 1, o), px = kotakP(1, 1, 1, { ...o, s: 1 }).replace('<i style="', '<i style="font-size:80px;'), L = Baris(['4 − 2 3/4', '= 3 4/4 − 2 3/4', '= 1 1/4'], '1 1/4');
  belajar([() => { papar(`<div class="kerja" style="gap:50px"><div id="kr">${g(p.repeat(4))}</div>${L.html}</div>`); L.buat(L.ev[0]); cakap(pr('Ada 4. Tolak 2 3/4.')); }, () => { kr(g(p.repeat(3) + kotakP(4, 1, 4, o))); L.buat(L.ev[1]); cakap(pr('Tukar satu kepada 4/4.')); }, () => { kr(g(px.repeat(2) + p + kotakP(4, 1, 4, { ...o, s: 3 }))); cakap(pr('Pangkah 2 dan 3/4.')); }, () => { L.buat(L.ev[2]); cakap('Tinggal 1 dan 1 bahagian.'); }]);
} },
kSifir: { tj: 'Samakan Penyebut', sp: '2.1.3', hlm: 77, c: 'Cari nombor sama dalam sifir 5 dan 6.', m() { const L = Baris(['5 2/5 − 1 1/6', `= 5 [2 ${u('× 6')}|5 ${u('× 6')}] − 1 [1 ${u('× 5')}|6 ${u('× 5')}]`, '= 5 12/30 − 1 5/30', '= 4 7/30'], '4 7/30'); belajar(terang(sifir([5, 6], 6, 0), L, [() => { kr(sifir([5, 6], 6, 30)); cakap('30 ada dalam kedua-dua sifir.'); }, () => cakap('Penyebut sudah sama.'), () => cakap('5 − 1 = 4 dan 12 − 5 = 7')])); } },
kTiga: { tj: 'Tolak Dua Kali', sp: '2.1.3', hlm: 77, c: '', m() { const L = Baris(['6 4/9 − 2/9 − 2 7/9', '= 6 2/9 − 2 7/9', '= 5 11/9 − 2 7/9', '= 3 4/9'], '3 4/9'), o = { w: 440, h: 70, fs: 24, lbl: false }, s = (n, w = '#A9DCF7') => `<div style="display:flex;gap:8px">${`<span class="lb" style="min-width:64px;min-height:64px;background:${w}">1</span>`.repeat(n)}</div>`; belajar(terang(s(6) + jalur(9, [[4, '#A9DCF7']], o), L, [() => { kr(s(6) + jalur(9, [[2, '#A9DCF7']], o)); cakap(pr('Tolak 2/9 dahulu.')); }, () => { kr(s(5) + jalur(9, [[9, W3]], o) + jalur(9, [[2, '#A9DCF7']], o)); cakap(pr('2 tidak cukup. Tukar 1 kepada 9/9.')); }, () => { kr(s(3) + jalur(9, [[4, '#A9DCF7']], o)); cakap('5 − 2 = 3 dan 11 − 7 = 4'); }])); cakap('Tolak dari kiri ke kanan.'); } },
cTolak: { tj: 'Cuba Ini', sp: '2.1.3', hlm: 103, c: '', m() { kiraP(KP.tolak); } },
ingat3: { tj: 'Ingat!', sp: '2.1.3', hlm: 76, c: 'Salin dalam buku.', m() { ingat(['<span>Tolak <mark>pengangka</mark> sahaja</span> <span>penyebut kekal</span>', `<span>${pr('1 = 7/7')}</span> <span>${pr('4 = 3 4/4')}</span>`, `<span>${pr('4 − 2 3/4 = 3 4/4 − 2 3/4 = 1 1/4')}</span>`, '<span>Jawapan dalam <mark>bentuk termudah</mark></span>']); kecil(); } },
/* ---------- 4 Tambah tolak dan pecahan daripada kuantiti ---------- */
gCoklat: { tj: 'Baki Coklat', sp: '2.1.4', hlm: 80, c: '', m() {
  let n = 0; const bar1 = (k, z) => `<div style="display:grid;grid-template-columns:repeat(2,70px);gap:4px;background:#F6E3C8;border-radius:12px;padding:6px">${Array.from({ length: 10 }, (_, i) => i < k ? `<button type="button" class="kq ck" aria-label="Petak coklat" style="height:60px;border-radius:9px;background:#7A4326;box-shadow:inset 0 0 0 7px #5E3019"></button>` : '<span style="height:60px;border:3px dashed #C9A27A;border-radius:9px"></span>').join('')}</div>`;
  papar(`<div class="kerja" style="gap:40px">${bar1(9)}${bar1(7)}<div class="gr" id="gg" style="min-width:440px"><div>${pr('9/10 + 7/10 − 8/10')}</div><div>${pr('= 16/10 − 8/10')}</div></div></div>`); cakap('16 petak. Makan 8 petak. Tekan!');
  klik('.ck', b => { if (n > 7 || b.dataset.k) return; b.dataset.k = 1; b.style.cssText = 'height:60px;border:3px dashed #C9A27A;border-radius:9px'; n++; ton(720 - n * 40); cakap(`Dimakan ${n}. Tinggal ${16 - n}.`); if (n === 8) { $('#gg').insertAdjacentHTML('beforeend', `<div class="hs">${pr(`= [8 ${u('÷ 2')}|10 ${u('÷ 2')}] = 4/5`)}</div>`); siap('Tambah dahulu, kemudian tolak.'); } });
} },
gKanan: { tj: 'Dari Kiri ke Kanan', sp: '2.1.4', hlm: 82, c: 'Tolak dahulu, kemudian tambah.', m() { const L = Baris(['9 − 2 2/3 + 1/4', '= 8 3/3 − 2 2/3 + 1/4', '= 6 1/3 + 1/4', '= 6 4/12 + 3/12', '= 6 7/12'], '6 7/12', 'k5'); belajar(terang(sifir([3, 4], 4, 0), L, [() => cakap(pr('9 = 8 3/3')), () => cakap(pr('8 3/3 − 2 2/3 = 6 1/3')), () => { kr(sifir([3, 4], 4, 12)); cakap('12 ada dalam sifir 3 dan 4.'); }, () => cakap('4 + 3 = 7')])); } },
cGabung: { tj: 'Cuba Ini', sp: '2.1.4', hlm: 103, c: '', m() { kiraP(KP.gabung); } },
qKaripap: { tj: 'Satu Perlima daripada 15', sp: '2.1.5', hlm: 83, c: 'Ada 15 biji karipap. Tekan satu lajur.', m() {
  let ok = false; papar(`<div class="kerja" style="gap:50px"><div style="display:flex;gap:10px">${Array.from({ length: 5 }, (_, i) => `<button type="button" class="kad lj" aria-label="Lajur ${i + 1}" style="padding:12px 10px;display:grid;gap:14px">${KARIPAP(86).repeat(3)}</button>`).join('')}</div><div class="gr" id="gg" style="min-width:330px"><div>${pr('1/5')} daripada 15</div></div></div>`);
  klik('.lj', b => { if (ok) return; ok = true; b.classList.add('ok'); $('#gg').insertAdjacentHTML('beforeend', `<div>${pr('= 1/5 × 15 = 15/5')}</div><div class="hs">= 3</div>`); siap('"daripada" bermaksud darab. 3 biji.'); });
} },
qPenganan: { tj: 'Lima Pertujuh daripada 35', sp: '2.1.5', hlm: 84, c: '35 keping penganan dalam 7 lajur.', m() {
  const g = k => `<div style="display:grid;grid-template-columns:repeat(7,62px);gap:4px">${Array.from({ length: 35 }, (_, i) => `<span style="height:62px;display:grid;place-items:center;border-radius:10px;background:${i % 7 < k ? '#9AD8F5' : '#fff'}">${PENGANAN()}</span>`).join('')}</div>`, L = { ev: [`${pc(5, 7)} daripada 35`, `= ${pc(5, 7)} × 35`, `= ${pcH(5, ms(7, 1, 1))} × ${ms(35, 5)}`, '= 5 × 5 = 25'] };
  belajar([() => papar(`<div class="kerja" style="gap:50px"><div id="kr">${g(0)}</div><div class="gr" id="gg" style="min-width:330px"><div>${L.ev[0]}</div></div></div>`), () => { kr(g(1)); cakap('Satu lajur ialah satu pertujuh: 5 keping.'); }, () => { kr(g(5)); $('#gg').insertAdjacentHTML('beforeend', `<div>${L.ev[1]}</div>`); cakap('5 lajur dihidang.'); }, () => { $('#gg').insertAdjacentHTML('beforeend', `<div>${L.ev[2]}</div>`); cakap('Mansuhkan 7 dan 35.'); }, () => { $('#gg').insertAdjacentHTML('beforeend', `<div class="hs">${L.ev[3]}</div>`); cakap('25 keping penganan dihidang.'); }]);
} },
qCampur: { tj: 'Nombor Bercampur daripada 20', sp: '2.1.5', hlm: 84, c: '', m() { const o = { w: 230, h: 190, c: '#F7A6B8' }, r = h => `<div style="display:grid;gap:6px;justify-items:center">${h}</div>`, t = x => `<span class="tny" style="font-size:32px">${x}</span>`, L = Baris(['1 1/5 × 20', '= 1 × 20 + 1/5 × 20', '= 20 + 4', '= 24'], '24'); belajar(terang(r(kotakP(4, 5, 20, o) + t('1 × 20 = 20')), L, [() => { kr(`<div style="display:flex;gap:24px">${r(kotakP(4, 5, 20, o) + t('20'))}${r(kotakP(4, 5, 4, o) + t('4'))}</div>`); cakap(pr('1 1/5 = 1 + 1/5')); }, () => cakap(pr('1/5 daripada 20 ialah 4.')), () => cakap('Lebih daripada 20. Munasabah!')])); cakap(pr('1 1/5 daripada 20 = ?')); } },
cKuantiti: { tj: 'Cuba Ini', sp: '2.1.5', hlm: 103, c: '"daripada" bermaksud darab.', m() { soalP([['7/10 daripada 50 m', '35 m', ['5 m', '35 m', '57 m'], '50 ÷ 10 × 7'], ['8/9 daripada 81 kg', '72 kg', ['9 kg', '64 kg', '72 kg'], '81 ÷ 9 × 8'], ['5/6 daripada 42 biji belon', '35 biji', ['7 biji', '35 biji', '36 biji'], '42 ÷ 6 × 5'], ['1 3/4 daripada 96 ℓ', '168 ℓ', ['72 ℓ', '128 ℓ', '168 ℓ'], '96 + 72']]); } },
ingat4: { tj: 'Ingat!', sp: '2.1.4', hlm: 80, c: 'Salin dalam buku.', m() { ingat(['<span>Kira dari <mark>kiri</mark> ke <mark>kanan</mark></span>', `<span>${pr('9/10 + 7/10 − 8/10 = 8/10 = 4/5')}</span>`, '<span><mark>daripada</mark> bermaksud <mark>darab</mark></span>', `<span>${pr('5/7')} daripada 35 ${pr('= 5/7 × 35 = 25')}</span>`]); kecil(); } },
/* ---------- 5 Tambah dan tolak perpuluhan ---------- */
dCerek: { tj: '1.8 + 0.5', sp: '2.2.1', hlm: 86, c: 'Dua cerek: 1.8 ℓ dan 0.5 ℓ.', m() {
  let j = 0; const L = Lazim('+', ['1.8', '0.5'], { c: 126, h: 50 }), G = papar('<div style="width:100%;display:flex;justify-content:center"></div>'), b = papar('<button type="button" class="bt u" id="lp">+ 0.1</button>');
  const l = () => G.innerHTML = grs(6, (i, x) => `<text x="${x}" y="134" text-anchor="middle" font-size="30">${(1.8 + i / 10).toFixed(1)}</text>`, x => Array.from({ length: j }, (_, i) => `<path d="M${x(i) + 3} 74Q${x(i + .5)} 20 ${x(i + 1) - 3} 74" fill="none" stroke="${MR}" stroke-width="5"/>`).join('') + ckt(x(j)), { t: 125, a: 24 }).svg; l(); cakap('Mula dari 1.8. Gerak 5 langkah.');
  b.onclick = () => { if (j > 4) return; j++; ton(440 + j * 60); l(); cakap(`${(1.8 + j / 10).toFixed(1)}`); if (j === 5) { b.outerHTML = L.html; semua(L); siap('Titik perpuluhan mesti selajur. 2.3 ℓ'); } };
} },
dBuah: { tj: '1.3 + 4.207 + 0.96', sp: '2.2.1', hlm: 86, c: 'Jumlahkan jisim tiga buah ini.', m() { const L = Lazim('+', ['4.207', '1.3', '0.96'], { c: 126, h: 54 }), [e0, ...E] = jalan(L); belajar([() => papar(`<div class="kerja" style="gap:40px">${BUAHN}${['1.3 kg', '4.207 kg', '0.96 kg'].map(t => `<span class="lb">${t}</span>`).join('')}</div>`), () => { P.lastElementChild.remove(); ajar(L)(); cakap('Tambah 0 supaya tempat perpuluhan sama.'); }, e0, ...E, akhir('Jumlah jisim 6.467 kg')]); } },
dMana: { tj: 'Kiraan Mana Betul?', sp: '2.2.1', hlm: 87, c: '234 + 0.876 + 59.01', m() {
  const o = { c: 58, h: 54, kpl: false }, a = Lazim('+', ['234', '0.876', '59.01'], o), S2 = petak('slh', 5, [{ d: '00234' }, { d: ' 0876' }, { d: '59010', s: '+' }, { d: '60120', g: true }], { m: 1, dp: 3, ...o }); let ok = false;
  papar(`<div class="kerja" style="gap:36px">${[['Kiraan 1', a.html], ['Kiraan 2', S2]].map(([t, x]) => `<button type="button" class="kad cr2" style="padding:12px 16px"><div style="font-size:32px">${t}</div>${x}</button>`).join('')}</div>`); semua(a); P.querySelectorAll('.cr2 .lz').forEach(z => z.style.borderBottom = 0); [1, 2, 3].forEach(i => { P.querySelector(`#slh [data-t="${i}"]`).innerHTML = '<span>1</span>'; });
  klik('.cr2', (k, i) => { if (ok) return; if (i) { goyang(k); return silap('234 ditulis sebagai 0.234!'); } ok = true; k.classList.add('ok'); P.querySelectorAll('.cr2')[1].style.opacity = .45; papar(H('234 + 0.876 + 59.01 = 293.886')); siap('234 = 234.000'); });
} },
cTambahT: { tj: 'Cuba Ini', sp: '2.2.1', hlm: 104, c: '', m() { cubaKira([cL('+', ['2.5', '6.09']), cL('+', ['0.8', '24.93', '167.253'], { h: 48, c: 66 }), cL('+', ['42.6', '28.8'], { cari: 1 })]); } },
dTinggi: { tj: '1.4 − 0.13', sp: '2.2.2', hlm: 88, c: 'Tolak 0.13 m daripada 1.4 m.', m() { const L = Lazim('−', ['1.4', '0.13'], { c: 126 }); belajar([ajar(L), () => { kotak(`1.4 = 1.4${u(0)}`); cakap('Tulis 0 di tempat perseratus.'); }, ...jalan(L), akhir('1.4 m − 0.13 m = 1.27 m')]); } },
dTurut: { tj: '5 − 0.58 − 4.079', sp: '2.2.2', hlm: 89, c: 'Tolak dua nombor dahulu.', m() { const o = { c: 92, h: 56, kpl: false }, a = Lazim('−', ['5', '0.58'], o), b = Lazim('−', [a.teks, '4.079'], o); belajar([...bersambung(a, b), () => { papar(H('5 − 0.58 − 4.079 = 0.341')); cakap('Semak: 0.341 + 4.079 + 0.58 = 5'); }]); } },
cTolakT: { tj: 'Cuba Ini', sp: '2.2.2', hlm: 104, c: '', m() { cubaKira([cL('−', ['10.83', '4.2']), cL('−', ['19.8', '14.07'], { cari: 1 }), c2('10.83', '−', '6.278', '−', '4.2')]); } },
ingat5: { tj: 'Ingat!', sp: '2.2.1', hlm: 86, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Titik perpuluhan</mark> mesti selajur</span>', `<span>1.4 = 1.4${u(0)}</span> <span>5 = 5.${u('000')}</span>`, '<span>Mula dari sebelah kanan</span>', '<span>1.8 + 0.5 = 2.3</span> <span>1.4 − 0.13 = 1.27</span>']); } },
/* ---------- 6 Darab dan bahagi perpuluhan ---------- */
ePemadam: { tj: '4 × 2.54', sp: '2.2.3', hlm: 90, c: '4 biji pemadam. Setiap satu 2.54 cm.', m() { const L = Lazim('×', ['2.54', '4'], { c: 126 }); belajar([() => papar(`<div style="display:grid;grid-template-columns:repeat(4,200px);gap:10px;justify-items:center">${`<div style="display:grid;gap:8px;justify-items:center">${PEMADAM}<span class="lb">2.54 cm</span></div>`.repeat(4)}</div>`), () => { P.lastElementChild.remove(); ajar(L)(); cakap('Darab seperti nombor bulat.'); }, ...jalan(L), () => { kotak(`2.${u('54')}: ${u('2 tempat perpuluhan')}`); cakap('Jawapan juga 2 tempat perpuluhan.'); }, akhir('4 × 2.54 cm = 10.16 cm')]); } },
eGerak: { tj: 'Darab 10, 100, 1 000', sp: '2.2.3', hlm: 91, c: '', m() { gerakTitik(GT.darab); } },
fJus: { tj: '1.5 ÷ 5', sp: '2.2.4', hlm: 92, c: '1.5 ℓ jus untuk 5 gelas.', m() {
  const L = Bahagi('1.5', 5, { t: 230 }), gl = h => `<div style="display:flex;gap:14px">${`<svg width="70" height="110" viewBox="0 0 70 110" aria-hidden="true"><path d="M8 6h54l-8 98H16z" fill="#ffffffb0" stroke="#7FB6D9" stroke-width="5"/>${h ? '<path d="M14 62h42l-4 38H18z" fill="#FF9F1C"/>' : ''}</svg>`.repeat(5)}</div>`;
  belajar([() => papar(`<div class="kerja" style="gap:50px"><div style="display:grid;gap:20px;justify-items:center"><div id="kr">${gl(0)}</div><span class="lb" style="background:#FFD7A0">1.5 ℓ</span></div>${L.html}</div>`), ...L.ev.map(e => () => { L.buat(e); cakap(e.kata); }), () => { kr(gl(1)); papar(H('1.5 ℓ ÷ 5 = 0.3 ℓ')); cakap('Titik perpuluhan mesti selajur.'); }]);
} },
fKek: { tj: '2 ÷ 8', sp: '2.2.4', hlm: 92, c: '2 kg kek dipotong kepada 8 bahagian.', m() { const L = Bahagi('2.00', 8); belajar([() => papar(`<div class="kerja" style="gap:40px"><div style="display:grid;gap:10px;justify-items:center">${KEKB}<span class="lb"><span class="nw">2 = 2.${u('00')}</span></span></div>${L.html}<div class="kpt"></div></div>`), ...jalan(L), akhir('2 kg ÷ 8 = 0.25 kg')]); } },
fGerak: { tj: 'Bahagi 10, 100, 1 000', sp: '2.2.4', hlm: 93, c: '', m() { gerakTitik(GT.bahagi); } },
cDarabBahagi: { tj: 'Cuba Ini', sp: '2.2.4', hlm: 104, c: '', m() { cubaKira([cL('×', ['1.07', '8']), cL('×', ['14.362', '9']), cB('41.6', 8), cB('63.72', 9)]); } },
ingat6: { tj: 'Ingat!', sp: '2.2.3', hlm: 91, c: 'Salin dalam buku.', m() { ingat([`<span>4 × 2.${u('54')} = 10.${u('16')}</span> <span>2 tempat perpuluhan</span>`, '<span>Bahagi: <mark>titik perpuluhan</mark> selajur</span>', '<span><mark>× 10</mark> titik gerak ke kanan</span> <span>1.25 → 12.5</span>', '<span><mark>÷ 10</mark> titik gerak ke kiri</span> <span>4.32 → 0.432</span>']); } },
/* ---------- 7 Peratus ---------- */
pDonat: { tj: 'Donat Coklat', sp: '2.3.1', hlm: 94, c: '100 donat. 35 donat coklat.', m() { belajar([() => papar(`<div class="kerja" style="gap:50px">${p100([[35, '#B8763A']], 370)}<div class="df" style="min-width:470px"></div></div>`), () => { kd('35 daripada 100'); cakap('35 perseratus.'); }, () => { kd(`<span style="font-size:40px">${pc(35, 100)}</span> tiga puluh lima perseratus`); cakap('Tulis sebagai pecahan.'); }, () => { kd(`<span style="font-size:56px">35${u('%')}</span> 35 peratus`); cakap('% bermaksud perseratus.'); }, () => P.querySelector('.df').insertAdjacentHTML('beforeend', H(`<span>${pr('35/100 = 35%')}</span>`))]); } },
pTukar: { tj: 'Pecahan kepada Peratus', sp: '2.3.1', hlm: 95, c: 'Jadikan penyebut 100.', m() { const L = Baris(['4/5', `= [4 ${u('× 20')}|5 ${u('× 20')}]`, '= 80/100', '= 80%'], '80%'); belajar(terang(kotakP(1, 5, 4, { w: 340, h: 340, c: W2 }), L, [() => { kr(p100([[80, W2]], 340)); cakap('5 × 20 = 100. Darab atas juga.'); }, () => cakap('80 daripada 100 petak.'), () => cakap(pr('4/5 sama dengan 80%.'))])); } },
pDarab: { tj: 'Cara 2: Darab 100%', sp: '2.3.1', hlm: 95, c: '', m() { const S = [pc(4, 5), `= ${pc(4, 5)} × 100%`, `= ${pcH(4, ms(5, 1, 1))} × ${ms(100, 20)}%`, '= 4 × 20% = 80%'], t = (h, k = '') => $('#gg').insertAdjacentHTML('beforeend', `<div class="${k}">${h}</div>`); belajar([() => { papar(`<div class="kerja" style="gap:50px">${kotakP(1, 5, 4, { w: 300, h: 300, c: W2 })}<div class="gr" id="gg" style="font-size:36px;min-width:360px"><div>${S[0]}</div></div></div>`); cakap(pr('Tukar 4/5 kepada peratus.')); }, () => { t(S[1]); cakap('100% ialah satu penuh.'); }, () => { t(S[2]); cakap('Mansuhkan 5 dan 100.'); }, () => { t(S[3], 'hs'); cakap('Jawapan sama. Cara mana lebih mudah?'); }]); } },
pPecahan: { tj: 'Peratus kepada Pecahan', sp: '2.3.1', hlm: 95, c: '40% dalam pecahan termudah.', m() { const L = Baris(['40%', '= 40/100', `= [40 ${u('÷ 20')}|100 ${u('÷ 20')}]`, '= 2/5'], '2/5'); belajar(terang(p100([[40, W4]], 340), L, [() => cakap('40 daripada 100 petak.'), () => cakap('Permudahkan: bahagi dengan 20.'), () => { kr(kotakP(1, 5, 2, { w: 340, h: 340, c: W4 })); cakap('2 daripada 5 bahagian.'); }])); } },
pWarna: { tj: 'Warnakan Petak Seratus', sp: '2.3.1', hlm: 95, c: '', m() { warnakan([{ t: '63%', n: 63, w: W3, j: '63% = 63/100' }, { t: '7/10', n: 70, w: W4, j: '7/10 = 70/100 = 70%' }, { t: '3/4', n: 75, w: W1, j: '3/4 = 75/100 = 75%' }]); } },
pTopi: { tj: 'Peratusan Topi', sp: '2.3.2', hlm: 96, c: 'Tekan semua topi merah.', m() {
  let n = 0; const W = ['#E0485A', '#8A94A6', '#8A94A6', '#2F80D0', '#E0485A', '#8A94A6', '#8A94A6', '#E0485A', '#2F80D0', '#8A94A6'];
  papar(`<div style="display:grid;grid-template-columns:repeat(5,130px);gap:12px">${W.map((w, i) => `<button type="button" class="kad tpi" data-i="${i}" aria-label="Topi ${w === W[0] ? 'merah' : w === W[1] ? 'kelabu' : 'biru'}" style="padding:10px">${TOPI(w)}</button>`).join('')}</div>`); const G = papar('<div class="hasil">? daripada 10</div>');
  klik('.tpi', b => { if (b.classList.contains('ok') || n > 2) return; if (W[+b.dataset.i] !== W[0]) { goyang(b); return silap('Cari topi merah.'); } b.classList.add('ok'); n++; ton(500 + n * 80); G.innerHTML = `${n} daripada 10`; if (n === 3) { G.innerHTML = pr(`3/10 = [3 ${u('× 10')}|10 ${u('× 10')}] = 30/100 = 30%`); siap('Topi kelabu pula: 5 daripada 10.'); } });
} },
cPeratus: { tj: 'Cuba Ini', sp: '2.3.2', hlm: 104, c: 'Jadikan penyebut 100.', m() { soalP([['19/20 = ?', '95%', ['19%', '90%', '95%'], '20 × 5 = 100'], ['18/25 = ?', '72%', ['18%', '72%', '75%'], '25 × 4 = 100'], ['68% = ?', '17/25', ['17/25', '34/25', '6/8'], 'Bahagi 68 dan 100 dengan 4.'], ['15 daripada 50', '30%', ['15%', '30%', '35%'], '50 × 2 = 100'], ['24 daripada 80', '30%', ['24%', '30%', '56%'], '24/80 = 3/10']]); } },
ingat7: { tj: 'Ingat!', sp: '2.3.1', hlm: 94, c: 'Salin dalam buku.', m() { ingat([`<span>${pr('35/100 = 35%')}</span>`, `<span>${pr('4/5 = [4 × 20|5 × 20] = 80/100 = 80%')}</span>`, `<span>${pr('4/5 × 100% = 80%')}</span>`, `<span>3 daripada 10 ${pr('= 3/10 = 30%')}</span>`]); kecil(); } },
/* ---------- 8 Selesaikan masalah ---------- */
sKitar: { tj: 'Bahan Kitar Semula', sp: '2.4.1', hlm: 97, c: 'Baca bersama-sama.', m() { masalah({ gbr: KITAR, cerita: pr('Minggu 1: 2 1/2 kg. Minggu 2: 4 kg. Minggu 3: 3 1/5 kg. Berapakah jumlah jisim bahan kitar semula?'), diberi: pr('2 1/2 kg, 4 kg, 3 1/5 kg'), dicari: 'jumlah jisim', rajah: `<div style="display:flex;border:4px solid ${DK};border-radius:10px;overflow:hidden;width:480px;text-align:center">${[['2 1/2', 25, W4], ['4', 40, W3], ['3 1/5', 32, W1]].map(([t, w, c], i) => `<span style="flex:${w};background:${c};display:grid;place-items:center;font-size:26px;padding:2px 0;${i ? `border-left:4px solid ${DK}` : ''}"><span>${pr(t)}</span></span>`).join('')}</div>`, L: [Baris(['2 1/2 + 4 + 3 1/5', '= 9 + 1/2 + 1/5', '= 9 + 5/10 + 2/10', '= 9 7/10'], '9 7/10', 'k5')], ayat: '2 1/2 + 4 + 3 1/5', jawab: pr('Jumlah jisim ialah 9 7/10 kg.'), semak: pr('Semak: 9 7/10 − 3 1/5 − 4 = 2 1/2') }); } },
sSains: { tj: 'Persatuan Sains', sp: '2.4.1', hlm: 98, c: 'Baca bersama-sama.', m() { const pt = Array.from({ length: 7 }, (_, i) => `<rect x="${4 + i * 68}" y="6" width="68" height="50" fill="none" stroke="${DK}" stroke-width="3"/><text x="${38 + i * 68}" y="40" text-anchor="middle" font-size="24" style="font-family:Nunito;font-weight:900;fill:${DK}">20</text>`).join('');
  masalah({ gbr: AHLI, cerita: pr('Ada 140 orang ahli. 3/7 ialah murid Tahun 4. 1/2 ialah murid Tahun 5. Berapakah bezanya?'), diberi: pr('140 ahli, 3/7 dan 1/2'), dicari: 'beza bilangan ahli', rajah: `<svg width="486" height="92" viewBox="0 0 486 92" role="img" aria-label="7 petak, setiap petak 20 orang"><rect x="4" y="6" width="204" height="50" fill="${W4}"/><rect x="242" y="6" width="238" height="50" fill="${W2}"/>${pt}<text x="106" y="84" text-anchor="middle" font-size="24" style="font-family:Nunito;font-weight:900">Tahun 4</text><text x="361" y="84" text-anchor="middle" font-size="24" style="font-family:Nunito;font-weight:900">Tahun 5</text></svg>`, L: [Baris(['Tahun 4: 3/7 × 140 = 60', 'Tahun 5: 1/2 × 140 = 70', '70 − 60 = 10'], '10', 'k5')], ayat: '1/2 × 140 − 3/7 × 140', jawab: 'Beza ialah 10 orang.', semak: '140 − 60 − 70 = 10 orang bukan Tahun 4 atau 5.' }); } },
sBelon: { tj: 'Kereta Belon', sp: '2.4.1', hlm: 99, c: 'Baca bersama-sama.', m() { const o = { c: 58, h: 54, kpl: false }, a = Lazim('+', ['3.1', '1.15'], o), b = Lazim('−', [a.teks, '2.15'], o), r = (t, X) => `<div style="display:flex;align-items:center;margin:4px 0;font-size:24px"><span style="width:130px">${t}</span>${X.map(([v, w, c]) => `<span style="width:${w}px;background:${c};border:3px solid ${DK};text-align:center;line-height:32px">${v}</span>`).join('')}</div>`;
  masalah({ gbr: BELONK, cerita: 'Kereta Newton bergerak 3.1 m. Pythagoras 1.15 m lebih jauh daripada Newton. Einstein 2.15 m. Cari beza Pythagoras dengan Einstein.', diberi: '3.1 m, lebih 1.15 m, 2.15 m', dicari: 'beza jarak pergerakan', rajah: r('Newton', [['3.1', 200, '#FFB870']]) + r('Pythagoras', [['3.1', 200, '#FFB870'], ['1.15', 76, '#FFE27A']]) + r('Einstein', [['2.15', 139, '#D7C6F5'], ['beza', 137, '#fff']]), L: [a, b], ayat: '3.1 + 1.15 − 2.15', jawab: 'Beza jarak ialah 2.1 m.', semak: 'Semak: 2.1 + 2.15 − 1.15 = 3.1' }); } },
sBendera: { tj: 'Bendera Rumah Hijau', sp: '2.4.1', hlm: 100, c: 'Baca bersama-sama.', m() { const L = Bahagi('14.96', 8, { t: 330 }); masalah({ gbr: BENDERAH, cerita: '14.96 m kain digunakan untuk 8 helai bendera sama saiz. Berapakah panjang kain sehelai bendera?', diberi: '14.96 m, 8 helai bendera', dicari: 'kain sehelai bendera', rajah: `<div style="text-align:center">14.96 m</div>${jalur(8, [[1, W4]], { w: 480, h: 50, lbl: false })}<div style="font-size:24px;width:60px;text-align:center">? m</div>`, L: [L], ayat: '14.96 ÷ 8', jawab: `Sehelai bendera: ${L.teks} m.`, semak: 'Semak: 1.87 × 8 = 14.96' }); } },
sKelab: { tj: 'Kelab Matematik', sp: '2.4.1', hlm: 100, c: 'Baca bersama-sama.', m() { masalah({ gbr: DUITK, cerita: 'Kelab Matematik menerima RM280. RM70 digunakan. Berapakah peratusan wang yang digunakan?', diberi: 'RM280, guna RM70', dicari: 'peratusan wang digunakan', rajah: `<div class="js" style="width:480px;height:56px;font-size:25px">${[0, 1, 2, 3].map(i => `<span style="${i ? '' : `background:${W3}`}">RM70</span>`).join('')}</div>`, L: [Baris(['70/280 × 100%', '= 1/4 × 100%', '= 25%'], '25%')], ayat: '70/280 × 100%', jawab: 'Peratusan digunakan ialah 25%.', semak: 'Semak: 25% daripada RM280 = RM70' }); } },
cMasalah: { tj: 'Cuba Ini', sp: '2.4.1', hlm: 101, c: 'Pilih ayat, kemudian kira.', m() { soalP([['Tali 10 m. Guna 2.85 m dan 3.12 m.<br>Berapakah bakinya?', '10 − 2.85 − 3.12', ['10 + 2.85 + 3.12', '10 − 2.85 − 3.12'], 'Baki: tolak.'], ['10 − 2.85 − 3.12 = ?', '4.03 m', ['4.03 m', '4.13 m', '5.97 m'], '10.00 − 2.85 = 7.15'], ['Wang saku RM6. Belanja 2/3.<br>Berapakah dibelanjakan?', 'RM4', ['RM2', 'RM3', 'RM4'], '6 ÷ 3 × 2'], ['Baki RM2 disimpan. Selepas 5 hari,<br>lebih daripada RM8?', 'ya', ['ya', 'tidak'], '5 × RM2 = ?'], ['Siapa mendapat peratus paling tinggi?', '81 daripada 90', ['48 daripada 60', '24 daripada 32', '81 daripada 90'], '80%, 75% atau 90%?']]); } },
ingat8: { tj: 'Ingat!', sp: '2.4.1', hlm: 97, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Diberi</mark> dan <mark>Dicari</mark></span>', '<span><mark>Lukis</mark> rajah atau jadual</span>', '<span><mark>Kira</mark></span> <span>jawapan dalam bentuk termudah</span>', '<span><mark>Semak</mark> jawapan dan unit</span>']); } }
};
/* data soalan kira pecahan (disemak dalam ujian) dan gerak titik */
const KP = {
  tambah: [{ a: '4/9 + 1/9', j: '5/9', p: ['5/18', '5/9', '3/9'], tip: 'Penyebut kekal 9.' }, { a: '3/4 + 5/6', D: 12, pD: ['10', '12', '24'], b: '9/12 + 10/12', j: '1 7/12', p: ['1 7/12', '1 9/12', '19/24'], tip: '9 + 10 = 19. Tukar 19/12.' }, { a: '4 + 3/5 + 1 1/2', D: 10, pD: ['7', '10', '20'], b: '4 + 6/10 + 1 5/10', j: '6 1/10', p: ['5 1/10', '5 4/7', '6 1/10'], tip: '6 + 5 = 11 persepuluh.' }],
  tolak: [{ a: '4 − 5/7', j: '3 2/7', p: ['4 2/7', '3 2/7', '3 5/7'], tip: 'Tukar 4 kepada 3 dan 7 pertujuh.' }, { a: '3 4/5 − 2 2/3', D: 15, pD: ['8', '15', '30'], b: '3 12/15 − 2 10/15', j: '1 2/15', p: ['1 2/15', '1 2/2', '5 2/15'], tip: '12 − 10 = 2' }, { a: '6 5/6 − 3 1/2 − 1 1/3', D: 6, pD: ['6', '11', '12'], b: '6 5/6 − 3 3/6 − 1 2/6', j: '2', p: ['1', '2', '2 1/6'], tip: '5 − 3 − 2 = 0' }],
  gabung: [{ a: '8 2/3 + 1/3 − 5', j: '4', p: ['3', '4', '4 1/3'], tip: '2 + 1 = 3 pertiga. Jadi satu.' }, { a: '4 3/7 − 6/7 + 1', j: '4 4/7', p: ['4 4/7', '3 4/7', '5 2/7'], tip: 'Tukar 1 kepada 7 pertujuh.' }, { a: '3 − 2 1/10 + 1 3/5', D: 10, pD: ['5', '10', '15'], b: '3 − 2 1/10 + 1 6/10', j: '2 1/2', p: ['2 1/2', '2 7/10', '1 1/2'], tip: 'Permudahkan 5 persepuluh.' }]
};
const GT = { darab: [['125', 1, 1, '10 × 1.25'], ['7342', 1, 2, '100 × 7.342'], ['0956', 1, 3, '1 000 × 0.956']], bahagi: [['0432', 2, -1, '4.32 ÷ 10'], ['6578', 3, -2, '657.8 ÷ 100'], ['2749', 4, -3, '2 749 ÷ 1 000']] };

/* ==================== SUBTOPIK (ikut tajuk kecil buku teks) ==================== */
const SUB = [
  { nama: 'Pecahan Tak Wajar dan Nombor Bercampur', w: '#8FD8F7', i: `<span class="pt">${pr('5/4 = 1 1/4')}</span>`, s: ['aKek', 'aGaris', 'aCara', 'bPetak', 'bBahagi', 'cTukar', 'ingat1'] },
  { nama: 'Tambah Pecahan', w: '#FFC4D6', i: `<span class="pt">${pr('2/8 + 3/8')}</span>`, s: ['tBakar', 'tGaris', 'tBulat', 'tLain', 'tSifir', 'cTambah', 'ingat2'] },
  { nama: 'Tolak Pecahan', w: '#BFD9FF', i: `<span class="pt">${pr('1 − 2/7')}</span>`, s: ['kBulan', 'kSatu', 'kEmpat', 'kSifir', 'kTiga', 'cTolak', 'ingat3'] },
  { nama: 'Operasi Bergabung dan Pecahan daripada Kuantiti', w: '#BFE8A8', i: `<span class="pt">${pr('1/5 × 15')}</span>`, s: ['gCoklat', 'gKanan', 'cGabung', 'qKaripap', 'qPenganan', 'qCampur', 'cKuantiti', 'ingat4'] },
  { nama: 'Tambah dan Tolak Perpuluhan', w: '#A9E4E8', i: '1.8 + 0.5', s: ['dCerek', 'dBuah', 'dMana', 'cTambahT', 'dTinggi', 'dTurut', 'cTolakT', 'ingat5'] },
  { nama: 'Darab dan Bahagi Perpuluhan', w: '#FFD98A', i: '4 × 2.54', s: ['ePemadam', 'eGerak', 'fJus', 'fKek', 'fGerak', 'cDarabBahagi', 'ingat6'] },
  { nama: 'Peratus', w: '#E3CCFF', i: '35%', s: ['pDonat', 'pTukar', 'pDarab', 'pPecahan', 'pWarna', 'pTopi', 'cPeratus', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#B8E6D0', i: '?', s: ['sKitar', 'sSains', 'sBelon', 'sBendera', 'sKelab', 'cMasalah', 'ingat8'] }
];
mulaNota();
