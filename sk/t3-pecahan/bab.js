'use strict';
/* Tahun 3 · Bab 3: Pecahan, Perpuluhan dan Peratus. Buku teks Jilid 1 hlm 81–114.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 3 · Bab 3', tajuk: 'Pecahan, Perpuluhan dan Peratus' };

/* ==================== PECAHAN BERTINGKAT ====================
   pr('1 + [1 × 2|3 × 2] = 2/6') → setiap a/b atau [atas|bawah] dilukis bertingkat, tidak sebaris. */
const PER = ['', '', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh'];
const namaPc = (a, b) => `${kataTeks(+a)} per${b == 100 ? 'seratus' : PER[b]}`;
const pc = (a, b) => `<span class="pc" ${/^\d+$/.test(a + b) && PER[b] || b == 100 ? `role="img" aria-label="${namaPc(a, b)}"` : ''}><i>${a}</i><i>${b}</i></span>`;
const pr = t => String(t).replace(/\[([^|\]]+)\|([^\]]+)\]/g, (_, a, b) => pc(a, b)).replace(/(?<![\w<"'/])(\d+)\/(\d+)/g, (_, a, b) => pc(a, b));
const fpb = (a, b) => b ? fpb(b, a % b) : a;

/* ==================== ENJIN BENTUK LAZIM PERPULUHAN ====================
   Sama seperti sk/t3-operasi/bab.js, dengan titik perpuluhan. Nombor diberi sebagai teks ('0.4') supaya sifar tambahan (0.40) diwarnakan. */
let _id = 0;
const NT = ['sa', 'persepuluh', 'perseratus'], tmp = c => NT[c], kls = c => ['s', 'sp', 'sr'][c];
const T = c => `<span class="${kls(c)}">${tmp(c)}</span>`;
// grid nilai tempat. baris: [{d: digit, s: simbol, g: garis di atas}]
function petak(id, n, baris, { m = 1, kpl = true, c = 72, h = 60 } = {}) {
  const D = baris.map(b => String(b.d ?? '').padStart(n, ' '));
  return `<div class="lz" id="${id}" style="--m:${m};--c:${c}px;--h:${h}px"><div class="lk tn">${kpl ? '<small></small>' : ''}<div class="td"></div>${baris.map(b => `<b class="${b.g ? 'g' : ''}">${b.s || '&nbsp;'}</b>`).join('')}</div>${Array.from({ length: n }, (_, i) => `<div class="lk ${kls(i, n)}"${i ? '' : ' data-k="0"'}>${kpl ? `<small>${tmp(i, n)}</small>` : ''}<div class="td" data-t="${i}"></div>${baris.map((b, r) => `<b class="${b.g ? 'g' : ''}${i || b.kosong ? '' : ' d'}" data-r="${r}" data-c="${i}">${D[r][i] === ' ' ? '&nbsp;' : b.z && i > b.z ? `<span class="u">${D[r][i]}</span>` : D[r][i]}</b>`).join('')}</div>`).join('')}</div>`;
}
function Lazim(op, S, o = {}) {
  const tp = S.map(x => (String(x).split('.')[1] || '').length), dp = Math.max(...tp), N = S.map(x => Math.round(x * 10 ** dp)), tk = v => (v / 10 ** dp).toFixed(dp), pd = v => String(v).padStart(dp + 1, '0');
  const id = 'lz' + ++_id, hasil = op === '+' ? N.reduce((a, b) => a + b) : op === '−' ? N[0] - N[1] : N[0] * N[1];
  const n = dp + 1, cari = o.cari ?? N.length, ev = [];
  const dg = x => { const s = pd(x); return Array.from({ length: n }, (_, i) => i < n - s.length ? null : +s[i - n + s.length]); };
  const D = N.map(dg), R = dg(hasil), sasar = o.cari === undefined ? R : D[cari];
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
      ev.push({ j: 'isi', c, v: sasar[c], bawa, kata: `${sm} ${T(c, n)}${bawa ? ` = ${bawa} ${T(c - 1, n)} ${j % 10} ${T(c, n)}` : ''}`, tip: o.cari === undefined ? `${kira || lama} = ?` : `${X[0] + lama} tambah berapa jadi ${j}?` });
    }
  }
  const tukar = ev.filter(e => e.j === 'tukar'), sus = Array(n).fill(0); tukar.forEach(e => { sus[e.dari]++; sus[e.c === e.dari + 1 ? e.c : e.dari + 1]++; });
  const m = op === '−' ? Math.max(...sus) : ev.some(e => e.bawa) ? 1 : 0;
  const html = petak(id, n, [...N.map((x, i) => ({ d: i === cari ? '' : pd(x), z: tp[i] < dp ? tp[i] : 0, s: i === N.length - 1 ? op : '' })), { d: o.cari === undefined ? '' : pd(hasil), g: true }], { m, ...o });
  const el = q => document.querySelector(`#${id} ${q}`), sel = c => el(`[data-r="${cari}"][data-c="${c}"]`);
  const tanda = (c, v) => { const t = el(`[data-t="${c}"]`), atas = t.lastElementChild || el(`[data-r="0"][data-c="${c}"]`); if (op === '−') atas.classList.add('x'); t.insertAdjacentHTML('beforeend', `<span class="muncul">${v}</span>`); };
  return { html, ev, hasil, teks: tk(hasil), n, sel, sorok() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(b => b.style.visibility = 'hidden'); }, buka() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(b => b.style.visibility = ''); },
    buat(e) { if (e.j === 'tukar') { tanda(e.dari, e.a); tanda(e.dari + 1, e.b); } else { const s = sel(e.c); s.innerHTML = `<span class="muncul">${e.v}</span>`; s.style.display = ''; if (e.bawa) tanda(e.c - 1, e.bawa); } } };
}
const jwp = L => L.teks;
const ANAK = `<svg class="arw" viewBox="0 0 58 90" aria-hidden="true"><path d="M4 76C40 76 14 16 46 16m-12-12 14 12-14 12" fill="none" stroke="#E0325C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// langkah penerangan: satu kiraan, kotak kiraan di sebelah kanan
const kotak = h => { const k = P.querySelector('.kpt'); k.insertAdjacentHTML('beforeend', `<div>${h}</div>`); };
const jalan = L => L.ev.map(e => () => { L.buat(e); if (e.j === 'isi') { kotak(e.kata); cakap(tmp(e.c, L.n)[0].toUpperCase() + tmp(e.c, L.n).slice(1) + '.'); } else cakap(e.kata); });
const akhir = (h, t) => () => { P.querySelector('.kpt').insertAdjacentHTML('beforeend', `<div class="hasil">${h}</div>`); cakap(t || 'Baca jawapan bersama-sama.'); };
const ajar = L => () => papar(`<div class="kerja">${L.html}<div class="kpt"></div></div>`);
const semua = L => L.ev.forEach(e => L.buat(e));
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
const cL = (op, N, o) => ({ a: o && o.cari ? `${N[0]} ${op} ? = ${Lazim(op, N).teks}` : `${N.join(` ${op} `)} = ?`, j: o && o.cari ? N[o.cari] : '', L: () => [Lazim(op, N, { c: 128, h: 56, ...o })], u: o && o.cari ? 'Cari pasangan nombor.' : 'Mula dari kanan.' });
/* cerita berpetak: [[jawapan]] diisi mengikut turutan */
function isiCerita(atas, teks, pilihan, tamat) {
  P.querySelectorAll(':scope>:not(.tj)').forEach(e => e.remove());
  papar(`<div class="hasil">${pr(atas)}</div>`); const J = [];
  papar(`<div class="cr">${pr(teks.replace(/\[\[(.+?)\]\]/g, (_, v) => { J.push(v); return '<span class="lb kos">?</span>'; }))}</div>`);
  const L = [...P.querySelectorAll('.cr .kos')]; let j = 0; L[0].classList.add('kini');
  const w = papar(`<div class="baris">${kocok(pilihan).map(p => `<button type="button" class="kad kata" data-v="${p}">${pr(p)}</button>`).join('')}</div>`);
  w.querySelectorAll('button').forEach(b => b.onclick = () => { if (j >= J.length) return; if (b.dataset.v !== J[j]) { goyang(b); return silap(); } L[j].className = 'lb muncul'; L[j].innerHTML = pr(J[j]); b.style.visibility = 'hidden'; b.disabled = true; if (++j < J.length) { L[j].classList.add('kini'); betul(); } else { w.remove(); tamat(); } });
}
/* selesaikan masalah: situasi, diberi, dicari, rajah, kira, jawapan */
function masalah({ gbr, cerita, diberi, dicari, rajah, L, ayat: ay, jawab, semak }) {
  const K = h => () => P.querySelector('.df').insertAdjacentHTML('beforeend', h);
  belajar([() => papar(`<div class="kad kata muncul" style="display:flex;gap:26px;align-items:center;font-size:34px;max-width:1060px">${gbr}<span>${cerita}</span></div>`),
    () => { P.lastElementChild.remove(); papar('<div class="kerja" style="align-items:flex-start"><div class="df"></div></div>'); K(`<div><em>Diberi</em><span>${diberi}</span></div>`)(); cakap('Apa yang diberi?'); },
    () => { K(`<div><em>Dicari</em><span>${dicari}</span></div>`)(); cakap('Apa yang dicari?'); },
    () => { K(`<div style="display:block">${rajah}</div>`)(); cakap('Lukis gambar rajah.'); },
    () => { P.querySelector('.kerja').insertAdjacentHTML('beforeend', L.map(l => l.html).join(ANAK)); L.slice(1).forEach(l => l.sorok()); cakap(pr(`${ay} = ?`)); },
    ...L.flatMap(l => l.baris ? l.ev.map((e, j) => () => { l.buat(e); if (j === l.ev.length - 1) cakap(pr(`Jawapan ${jwp(l)}.`)); }) : [() => { semua(l); cakap(`Jawapan ${jwp(l)}.`); }]),
    () => { K(`<div style="background:#FFF3B0">${jawab}</div>`)(); cakap(semak); }]);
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
// murid mengira pecahan: samakan penyebut, kira pengangka, permudahkan. [a, b, simbol, c, d] = a/b simbol c/d
function kiraPecahan(S) {
  let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:24px"></div>');
  const mula = () => {
    const [a, b, op, c, d] = S[q], D = Math.max(b, d), kiri = b < d, m = D / Math.min(b, d), A2 = a * D / b, C2 = c * D / d, h = op === '+' ? A2 + C2 : A2 - C2, g = fpb(h, D); let fasa = b === d ? 1 : 0, garisan = `${a}/${b} ${op} ${c}/${d}`, tutup = false;
    const LN = () => `<div class="besar nw" id="ln" style="font-size:52px;letter-spacing:0">${pr(garisan)}</div>`;
    const lukis = (atas, K) => { w.innerHTML = `${LN()}<div class="hasil">${pr(atas)}</div><div class="baris">${K.map(([v, t]) => `<button type="button" class="kad" data-v="${v}" style="min-width:120px">${t}</button>`).join('')}</div>`; w.querySelectorAll('.kad').forEach(k => k.onclick = () => { if (!tutup) tekan(k, +k.dataset.v); }); };
    const tunjuk = () => {
      if (fasa === 0) { const [x, y] = kiri ? [a, b] : [c, d]; lukis(`[${x} × ?|${y} × ?] = [?|${D}]`, [2, 3, 4, 5].map(v => [v, '× ' + v])); cakap('Samakan penyebut.'); }
      else if (fasa === 1) { const L = [...new Set([h, op === '+' ? h + 1 : h - 1, op === '+' ? h - 1 : A2 + C2, h + 2])].filter(v => v > 0).slice(0, 3); lukis(`[${A2} ${op} ${C2}|${D}] = [?|${D}]`, L.sort((x, y) => x - y).map(v => [v, v])); cakap(op === '+' ? 'Tambah pengangka sahaja.' : 'Tolak pengangka sahaja.'); }
      else { lukis(`[${h} ÷ ?|${D} ÷ ?]`, [2, 3, 4, 5].map(v => [v, '÷ ' + v])); cakap('Permudahkan.'); } };
    const tamat = () => { tutup = true; w.innerHTML = LN() + H(pr(`${a}/${b} ${op} ${c}/${d} = ${h / g}/${D / g}`)); if (++q === S.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 2000); } };
    const tekan = (k, v) => {
      if (fasa === 0) { if (v !== m) { goyang(k); return silap(`${Math.min(b, d)} × berapa jadi ${D}?`); } garisan += ` = ${A2}/${D} ${op} ${C2}/${D}`; fasa = 1; ton(620); return tunjuk(); }
      if (fasa === 1) { if (v !== h) { goyang(k); return silap(`${A2} ${op} ${C2} = ?`); } garisan += ` = ${h}/${D}`; if (g === 1) return tamat(); fasa = 2; ton(680); return tunjuk(); }
      if (h % v || D % v) { goyang(k); return silap('Tidak dapat dibahagi tepat.'); } if (v !== g) { goyang(k); return silap('Masih boleh dibahagi lagi.'); } garisan += ` = ${h / g}/${D / g}`; tamat(); };
    tunjuk();
  };
  mula();
}
// warnakan petak seratus sehingga cukup, kemudian Semak
function warnakan(Q) {
  let q = 0; const ini = kini, w = papar('<div class="kerja" style="gap:50px"></div>');
  const mula = () => { const { t, n, w: c, j } = Q[q]; let k = 0, tutup = false;
    w.innerHTML = `<div id="pt"></div><div class="cuba" style="gap:16px"><div class="hasil" style="font-size:48px">${pr(t)}</div><div class="tny" id="bl" style="font-size:40px"></div><div class="baris" style="width:360px">${[10, 1, -10, -1].map(v => `<button type="button" class="kad" data-v="${v}" style="width:150px;padding:8px 0">${v > 0 ? '+' : '−'} ${Math.abs(v)}</button>`).join('')}</div><button type="button" class="bt u" id="sk">Semak</button></div>`;
    const l = () => { $('#pt').innerHTML = p100([[k, c]], 380); $('#bl').textContent = `${k} petak`; }; l(); cakap('Warnakan petak, kemudian Semak.');
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (tutup) return; k = Math.max(0, Math.min(100, k + +b.dataset.v)); ton(400 + k * 4); l(); });
    $('#sk').onclick = () => { if (tutup) return; if (k !== n) return silap(`${k} petak. Betulkah?`); tutup = true; w.querySelector('.baris').remove(); $('#sk').outerHTML = H(pr(j)); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 2000); } }; };
  mula();
}
// padankan kad: satu kad dari setiap baris
function padankan(R, arah) {
  let p = R.map(() => null), j = 0; const n = R[0].length;
  R.forEach((B, r) => { const pjg = B.some(x => x.length > 8), U = B.map((x, i) => [x, i]); papar(`<div class="baris" style="gap:14px;flex-wrap:nowrap;align-items:stretch">${(r ? kocok(U) : U).map(([x, i]) => `<button type="button" class="kad kd${pjg ? ' w' : ''}" data-r="${r}" data-n="${i}">${pr(x)}</button>`).join('')}</div>`); });
  klik('.kd', b => { const r = +b.dataset.r; if (p[r]) p[r].classList.remove('pilih'); p[r] = b; b.classList.add('pilih'); ton(560 + r * 80); if (p.some(x => !x)) return cakap(arah);
    if (p.some(x => x.dataset.n !== b.dataset.n)) { p.forEach(x => { x.classList.remove('pilih'); goyang(x); }); p = R.map(() => null); return silap(); }
    p.forEach(x => { x.classList.remove('pilih', 'salah'); x.classList.add('ok'); x.disabled = true; }); p = R.map(() => null); ++j === n ? siap() : betul(); });
}
// penerangan: rajah di kiri (#kr), kiraan di kanan; gerak[i] mengubah rajah pada baris ke-i
const terang = (rajah, L, gerak) => [() => { papar(`<div class="kerja" style="gap:46px"><div id="kr" style="display:grid;gap:14px">${rajah}</div>${L.html}</div>`); L.buat(L.ev[0]); }, ...L.ev.slice(1).map((e, i) => () => { L.buat(e); gerak[i](); })];
const kr = h => { $('#kr').innerHTML = h; };
const kecil = () => P.querySelector('.ingat').classList.add('kcl');
const kd = h => P.querySelector('.df').insertAdjacentHTML('beforeend', `<div style="font-size:32px">${h}</div>`);
const is0 = (id, c, v) => { P.querySelector(`#${id} b[data-c="${c}"]`).innerHTML = `<span class="muncul">${v}</span>`; };

/* ---------- lukisan kecil ---------- */
const TETIKUS = w => `<svg width="99" height="135" viewBox="0 0 110 150" aria-hidden="true"><path d="M55 34Q55 10 80 6" stroke="#23304A" stroke-width="6" fill="none"/><rect x="12" y="32" width="86" height="112" rx="43" fill="${w}" stroke="#23304A" stroke-width="5"/><path d="M55 34v44M14 78h82" stroke="#23304A" stroke-width="5"/><rect x="48" y="46" width="14" height="24" rx="7" fill="#fff" stroke="#23304A" stroke-width="4"/></svg>`;
const BELON = () => { const B = [[150, 44, '#E63946'], [215, 78, '#2FA8E8'], [84, 108, '#2FA8E8'], [128, 118, '#8E3FB5'], [174, 112, '#FFC21A'], [252, 146, '#8E3FB5'], [214, 156, '#FFC21A'], [84, 180, '#8E3FB5'], [130, 188, '#8E3FB5'], [174, 188, '#FFC21A']]; return `<svg width="320" height="350" viewBox="40 0 260 300" role="img" aria-label="10 belon: 1 merah, 2 biru, 3 kuning, 4 ungu">${B.map(([x, y]) => `<path d="M${x} ${y + 30}Q${(x + 160) / 2} 250 162 294" stroke="#23304A" stroke-width="2" fill="none"/>`).join('')}${B.map(([x, y, w]) => `<path d="M${x - 6} ${y + 38}l6-8 6 8z" fill="${w}"/><ellipse cx="${x}" cy="${y}" rx="26" ry="32" fill="${w}" stroke="#fff" stroke-width="2.5"/><ellipse cx="${x - 9}" cy="${y - 12}" rx="5" ry="8" fill="#ffffffa0"/>`).join('')}</svg>`; };
const RAK = `<svg width="250" height="330" viewBox="0 0 250 330" role="img" aria-label="Rak merah 0.3 meter di atas rak hijau 0.5 meter"><rect x="8" y="10" width="110" height="112" fill="#FF8A9A" stroke="#7A1F2B" stroke-width="8"/><rect x="8" y="130" width="110" height="188" fill="#9ADB8A" stroke="#1F5A2E" stroke-width="8"/><path d="M12 224h102" stroke="#1F5A2E" stroke-width="8"/><g stroke="#23304A" stroke-width="4" fill="none"><path d="M136 12v106m-7-98 7-9 7 9m-14 90 7 9 7-9M136 134v182m-7-174 7-9 7 9m-14 166 7 9 7-9"/></g><g style="font-family:Nunito;font-weight:900" font-size="32" fill="#23304A"><text x="150" y="76">0.3 m</text><text x="150" y="236">0.5 m</text></g></svg>`;

/* ==================== SLAID ==================== */
const u = t => `<span class="u">${t}</span>`;
const A = {
/* ---------- 1 Pecahan wajar, setara, termudah ---------- */
wTetikus: { tj: 'Pecahan Wajar', sp: '3.1.1', hlm: 82, c: 'Ada 4 tetikus. Berapa yang merah?', m() {
  belajar([() => papar(`<div class="baris">${TETIKUS('#F2606E').repeat(3)}${TETIKUS('#DCE5F0')}</div>`), H('3 daripada 4 = tiga perempat'), () => { papar(`<div class="kerja muncul"><span class="besar" style="font-size:72px;letter-spacing:0">${pc(3, 4)}</span><div style="display:grid;gap:14px"><span class="lb u">pengangka</span><span class="lb v">penyebut</span></div></div>`); cakap('Pengangka di atas, penyebut di bawah.'); }, () => { P.lastElementChild.insertAdjacentHTML('beforeend', H('3 lebih kecil daripada 4:<br>pecahan wajar')); cakap('Pengangka lebih kecil: pecahan wajar.'); }]);
} },
wBelon: { tj: 'Cuba Ini', sp: '3.1.1', hlm: 82, c: 'Kira semua belon dahulu.', m() {
  papar(`<div class="kerja" style="gap:60px">${BELON()}<div class="cuba" id="kn" style="gap:24px"></div></div>`); const B = [['merah', 1, '#E63946'], ['biru', 2, '#2FA8E8'], ['kuning', 3, '#FFC21A'], ['ungu', 4, '#8E3FB5']]; let q = 0; const ini = kini;
  const tanya = () => { let k = false; $('#kn').innerHTML = `<div class="tny" style="display:flex;gap:16px;align-items:center">Belon ${B[q][0]}<span style="width:44px;height:52px;border-radius:50%;background:${B[q][2]}"></span></div><div class="baris" style="width:360px">${[1, 2, 3, 4].map(x => `<button type="button" class="kad" data-v="${x}/10" style="width:150px">${pc(x, 10)}</button>`).join('')}</div>`;
    $('#kn').querySelectorAll('.kad').forEach(b => b.onclick = () => { if (k) return; if (b.dataset.v !== `${B[q][1]}/10`) { goyang(b); return silap(`Kira belon ${B[q][0]}.`); } k = true; b.classList.add('ok'); let s = namaPc(B[q][1], 10); s = s[0].toUpperCase() + s.slice(1) + '!'; if (++q === 4) siap(s); else { betul(s); setTimeout(() => { if (kini === ini) tanya(); }, 1500); } }); };
  tanya();
} },
sJalur: { tj: 'Pecahan Setara', sp: '3.1.2', hlm: 83, c: 'Lihat bahagian biru.', m() {
  belajar([() => papar(`<div style="display:grid;gap:12px" id="kr">${baris('1/3', jalur(3, [[1, W1]], { w: 640, h: 62 }))}</div>`), () => { $('#kr').insertAdjacentHTML('beforeend', `<div class="muncul">${baris('2/6', jalur(6, [[2, W1]], { w: 640, h: 62 }))}</div>`); cakap('Bahagian biru sama besar!'); }, () => { papar(`<div class="besar nw muncul" style="font-size:44px;letter-spacing:0">${pr(`[1 ${u('× 2')}|3 ${u('× 2')}] = 2/6`)}</div>`); cakap('Darab atas dan bawah dengan 2.'); }, () => { papar(H(pr('1/3 setara dengan 2/6'))); cakap('Berbeza tetapi sama nilai.'); }]);
} },
sCarta: { tj: 'Carta Pecahan', sp: '3.1.2', hlm: 84, c: '', m() {
  const B = [[1, 2, W1], [1, 3, W3], [2, 4, W2], [3, 5, W4], [3, 6, W5], [4, 8, '#FFE27A'], [5, 10, '#8FA8F0']]; let j = 0;
  papar(`<div style="position:relative;display:grid;gap:1px;width:860px;margin-top:-8px">${B.map(([a, b, c], i) => `<button type="button" class="crt" data-v="${a}/${b}" aria-label="${namaPc(a, b)}" style="border:0;background:none;padding:0;display:flex;align-items:center;gap:14px;height:57px"><span class="pcs" style="width:64px;font-size:24px;visibility:${i ? 'hidden' : 'visible'}">${pc(a, b)}</span>${jalur(b, [[a, c]], { w: 700, h: 57, fs: 22 })}</button>`).join('')}<i style="position:absolute;left:426px;top:-6px;bottom:-6px;border-left:5px dashed #E0325C;pointer-events:none"></i></div>`); cakap(pr('Tekan yang sama besar dengan 1/2.'));
  klik('.crt', (b, i) => { if (!i || b.dataset.k) return; const [a, c] = B[i]; if (a * 2 !== c) { b.animate?.([{ translate: '-8px' }, { translate: '8px' }, { translate: '0' }], 250); return silap('Tidak tepat pada garis putus-putus.'); } b.dataset.k = 1; b.querySelector('.pcs').style.visibility = ''; if (++j === 4) siap('Semua ini pecahan setara!'); else betul(pr(`1/2 = ${a}/${c}`)); });
} },
mMudah: { tj: 'Bentuk Termudah', sp: '3.1.3', hlm: 85, c: '', m() {
  const Q = [[2, 4], [3, 9], [4, 8], [8, 10]]; let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:22px"></div>');
  const mula = () => { let [a, b] = Q[q], teks = `${a}/${b}`, tutup = false; const l = () => { w.innerHTML = `${jalur(b, [[a, W4]], { w: 700, h: 74, lbl: false })}<div class="besar nw" id="ln" style="font-size:52px;letter-spacing:0">${pr(teks)}</div><div class="baris">${[2, 3, 4, 5].map(v => `<button type="button" class="kad" data-v="${v}" style="min-width:120px">÷ ${v}</button>`).join('')}</div>`; cakap('Bahagi atas dan bawah dengan berapa?');
      w.querySelectorAll('.kad').forEach(k => k.onclick = () => { if (tutup) return; const v = +k.dataset.v; if (a % v || b % v) { goyang(k); return silap(`${a} dan ${b} tidak dapat dibahagi ${v}.`); }
        teks += ` = [${a} ${u('÷ ' + v)}|${b} ${u('÷ ' + v)}] = ${a / v}/${b / v}`; a /= v; b /= v; if (fpb(a, b) > 1) { l(); return betul('Boleh dibahagi lagi!'); } tutup = true; l(); w.lastElementChild.remove(); w.insertAdjacentHTML('beforeend', H(pr(`Bentuk termudah ${Q[q][0]}/${Q[q][1]} ialah ${a}/${b}`))); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 2200); } }); }; l(); };
  mula();
} },
cSetara: { tj: 'Cuba Ini', sp: '3.1.2', hlm: 84, c: 'Pilih pecahan setara.', m() { soalP([['2/3 setara dengan', '4/6', ['4/6', '1/6'], 'Darab atas dan bawah dengan 2.'], ['4/5 setara dengan', '8/10', ['8/5', '8/10'], 'Penyebut juga didarab.'], ['3/4 setara dengan', '6/8', ['4/8', '6/8'], 'Darab atas dan bawah dengan 2.'], ['6/9 setara dengan', '2/3', ['2/3', '3/2'], 'Bahagi atas dan bawah dengan 3.']]); } },
ingat1: { tj: 'Ingat!', sp: '3.1.3', hlm: 85, c: 'Salin dalam buku.', m() { ingat([`<span>${pc(3, 4)}</span> <span>3 ${u('pengangka')}, 4 <span class="v">penyebut</span></span>`, '<span><mark>Pecahan wajar</mark> pengangka lebih kecil</span>', `<span><mark>Setara</mark> sama nilai ${pr('1/3 = 2/6')}</span>`, `<span><mark>Bentuk termudah</mark> <span class="nw">${pr('[4 ÷ 4|8 ÷ 4] = 1/2')}</span></span>`]); kecil(); } },
/* ---------- 2 Pecahan tak wajar & nombor bercampur ---------- */
bPai: { tj: 'Nombor Bercampur', sp: '3.1.7', hlm: 87, c: 'Ada berapa biji pai?', m() {
  const o = { s: 124, w: '#F2A65A' }, g = (s, t) => `<div style="display:grid;justify-items:center;gap:4px">${s}<span class="tny" style="font-size:32px;min-height:38px">${t}</span></div>`;
  belajar([() => papar(`<div class="baris" style="gap:50px" id="pi">${g(bulat(1, 1, o), '')}${g(bulat(4, 1, o), '')}</div>`), () => { $('#pi').innerHTML = g(bulat(1, 1, o), 'satu') + g(bulat(4, 1, o), 'satu perempat'); cakap('Satu satu perempat biji pai.'); }, () => { papar(`<div class="kerja muncul" style="gap:18px"><span class="lb v">nombor bulat</span><span class="besar" style="font-size:52px;letter-spacing:0"><span class="v">1</span>${u(pc(1, 4))}</span><span class="lb u">pecahan wajar</span></div>`); cakap('Nombor bulat dan pecahan wajar.'); }, () => { papar(`<div class="hasil" style="font-size:29px">${pr('1 1/4 ialah nombor bercampur')}</div>`); cakap('Ada nombor bulat dan pecahan.'); }]);
} },
tHeks: { tj: 'Pecahan Tak Wajar', sp: '3.1.7', hlm: 88, c: 'Satu heksagon, 6 bahagian. Warnakan!', m() {
  let n = 0; const hx = k => { const t = i => [110 + 98 * Math.cos(i * Math.PI / 3), 96 + 98 * Math.sin(i * Math.PI / 3)]; return `<svg width="230" height="200" viewBox="0 0 220 192" role="img" aria-label="Heksagon, ${k} daripada 6 bahagian berwarna">${[4, 3, 2, 1, 0, 5].map((i, j) => { const [a, b] = t(i), [c, d] = t(i + 1); return `<path d="M110 96 ${a} ${b} ${c} ${d}z" fill="${j < k ? W5 : '#fff'}" stroke="#23304A" stroke-width="5" stroke-linejoin="round"/>`; }).join('')}</svg>`; };
  papar('<div class="kerja" style="gap:40px"><div id="hx" style="display:flex;gap:20px"></div><div class="besar" id="nh" style="font-size:80px;min-width:140px;letter-spacing:0"></div></div>'); const h = papar('<div class="hasil"></div>'); papar(`<button type="button" class="bt u" id="lp" style="min-height:92px;font-size:30px">+ ${pc(1, 6)}</button>`);
  const l = () => { $('#hx').innerHTML = hx(Math.min(n, 6)) + hx(Math.max(0, n - 6)); $('#nh').innerHTML = n ? pc(n, 6) : ''; h.style.visibility = n ? '' : 'hidden'; h.innerHTML = n < 6 ? 'pecahan wajar' : 'pecahan tak wajar'; h.style.background = n < 6 ? '' : '#fff'; }; l();
  $('#lp').onclick = () => { if (n > 10) return; n++; ton(400 + n * 40); l(); cakap(n < 6 ? `${n} bahagian.` : n === 6 ? 'Sama dengan penyebut: tak wajar!' : 'Pengangka lebih besar daripada penyebut.'); if (n === 11) { $('#lp').remove(); h.innerHTML = pr('11/6 ialah pecahan tak wajar'); siap('Pengangka lebih besar daripada penyebut.'); } };
} },
tSama: { tj: 'Tukar Nombor Bercampur', sp: '3.1.7', hlm: 88, c: '2 petak penuh dan 2 perembilan.', m() {
  const s = (k, g) => `<div style="display:grid;grid-template-columns:repeat(3,1fr);width:160px;height:160px;border:4px solid #23304A;${g ? 'gap:3px;background:#23304A' : 'background:#F2606E'}">${g ? Array.from({ length: 9 }, (_, i) => `<i style="background:${k === 9 || [3, 6].includes(i) ? '#F2606E' : '#fff'}"></i>`).join('') : ''}</div>`, g = (x, t) => `<div style="display:grid;gap:8px;justify-items:center">${x}<span style="font-size:36px;height:88px;display:grid;place-items:center">${pr(t)}</span></div>`;
  belajar([() => { papar(`<div class="baris" style="gap:34px" id="sg">${g(s(9), '1')}${g(s(9), '1')}${g(s(2, 1), '2/9')}</div>`); papar(`<div class="besar nw" id="jw" style="font-size:54px;letter-spacing:0">${pr('2 2/9')}</div>`); }, () => { $('#sg').innerHTML = g(s(9, 1), '9/9') + g(s(9, 1), '9/9') + g(s(2, 1), '2/9'); cakap('Potong setiap petak kepada 9.'); }, () => { $('#jw').innerHTML = pr('9/9 + 9/9 + 2/9 = 20/9'); cakap('9 + 9 + 2 = 20 bahagian.'); }, () => { $('#jw').innerHTML = `<span style="background:#FFF3B0;border-radius:20px;padding:4px 30px;display:inline-block">${pr('2 2/9 = 20/9')}</span>`; cakap('Sama nilai!'); }]);
} },
tAsing: { tj: 'Asingkan Kad', sp: '3.1.7', hlm: 89, c: 'Kad ini masuk kotak mana?', m() {
  const K = [['2 1/4', 1], ['6/6', 0], ['3 2/9', 1], ['9/4', 0], ['1 4/5', 1], ['7/3', 0], ['14/8', 0], ['15/7', 0]]; let q = 0;
  const k = papar('<div class="kad" style="font-size:56px;min-width:190px;padding:10px 22px"></div>');
  papar(`<div class="kerja" style="align-items:stretch">${['Pecahan tak wajar', 'Nombor bercampur'].map((t, i) => `<button type="button" class="kad kb" data-b="${i}" style="width:580px;min-height:190px;padding:12px;background:${i ? '#D9F2FF' : '#FFE0EA'}"><div style="font-size:32px">${t}</div><div class="baris" style="gap:8px;margin-top:10px;min-height:96px"></div></button>`).join('')}</div>`);
  const l = () => k.innerHTML = pr(K[q][0]); l();
  klik('.kb', (b, i) => { if (q >= K.length) return; if (i !== K[q][1]) { goyang(k); return silap(i ? 'Tiada nombor bulat di depan.' : 'Ada nombor bulat di depan.'); } b.querySelector('.baris').insertAdjacentHTML('beforeend', `<span class="lb muncul" style="min-width:94px;font-size:32px;min-height:92px"><span class="nw">${pr(K[q][0])}</span></span>`); ton(520 + q * 40); if (++q === K.length) { k.remove(); siap(); } else { l(); betul(); } });
} },
cCampur: { tj: 'Cuba Ini', sp: '3.1.7', hlm: 89, c: 'Lihat bahagian berwarna.', m() {
  const o = { s: 150, w: '#FFB25C' }, a = bulat(8, 8, o) + bulat(8, 8, o) + bulat(8, 5, o), sq = n => `<div style="display:grid;grid-template-columns:repeat(3,1fr);width:150px;height:150px;gap:3px;border:4px solid #23304A;background:#23304A">${Array.from({ length: 9 }, (_, i) => `<i style="background:${[0, 1, 2, 5, 3, 4, 6, 7, 8].indexOf(i) < n ? '#8FD14F' : '#fff'}"></i>`).join('')}</div>`, b = sq(9) + sq(4);
  soalP([['Nombor bercampur?', '2 5/8', ['2 3/8', '2 5/8', '3 5/8'], 'Berapa bulatan penuh?', a], ['Pecahan tak wajar?', '21/8', ['16/8', '21/8', '8/21'], '8 + 8 + 5 = ?', a], ['Nombor bercampur?', '1 4/9', ['1 4/9', '1 5/9', '4 1/9'], 'Satu petak penuh.', b], ['Pecahan tak wajar?', '13/9', ['9/13', '12/9', '13/9'], '9 + 4 = ?', b]]);
} },
ingat2: { tj: 'Ingat!', sp: '3.1.7', hlm: 88, c: 'Salin dalam buku.', m() { ingat([`<span><mark>Pecahan tak wajar</mark> pengangka lebih besar ${pc(11, 6)}</span>`, `<span>atau sama dengan penyebut ${pc(6, 6)}</span>`, `<span><mark>Nombor bercampur</mark> ${pr('1 1/4')}</span>`, `<span>${pr('2 2/9 = 20/9')}</span>`]); kecil(); } },
/* ---------- 3 Tambah pecahan ---------- */
aSama: { tj: 'Penyebut Sama', sp: '3.1.5', hlm: 90, c: '', m() {
  let n = 1; const J = papar('<div></div>'), h = papar(`<div class="besar nw" style="font-size:60px;letter-spacing:0">${pr('1/5 + 2/5 = ?')}</div>`);
  const l = () => { J.innerHTML = `<div class="js" style="width:900px;height:150px;font-size:44px">${Array.from({ length: 5 }, (_, i) => `<button type="button" class="kt" aria-label="Petak ${i + 1}" style="background:${i < 1 ? W1 : i < n ? W2 : '#fff'}">${i < n ? pc(1, 5) : ''}</button>`).join('')}</div>`;
    klik('.kt', (b, i) => { if (n > 2 || i < n) return; n++; ton(520 + n * 80); l(); if (n === 3) { h.innerHTML = pr('1/5 + 2/5 =') + ` <span style="background:#FFF3B0;border-radius:18px;padding:0 12px;display:inline-block">${pc(3, 5)}</span>`; siap('Jumlahkan pengangka sahaja.'); } else cakap('Satu lagi!'); }); }; l(); cakap(pr('Warnakan 2/5 lagi. Tekan petak.'));
} },
aMudah: { tj: 'Tambah, Permudahkan', sp: '3.1.5', hlm: 90, c: 'Dua keping piza. Berapa jumlahnya?', m() { const z = { s: 290, w: '#FFB84D' }, L = Baris(['1/4 + 1/4', '= 2/4', `= [2 ${u('÷ 2')}|4 ${u('÷ 2')}]`, '= 1/2'], '1/2'); belajar(terang(bulat(4, 1, z), L, [() => { kr(bulat(4, 2, z)); cakap('Jumlahkan pengangka sahaja.'); }, () => cakap('Permudahkan: bahagi dengan 2.'), () => { kr(bulat(2, 1, z)); cakap('Bentuk termudah: satu perdua.'); }])); } },
aTukar: { tj: 'Penyebut Tak Sama', sp: '3.1.5', hlm: 91, c: 'Lihat carta pecahan.', m() { const o = { w: 520, h: 100, fs: 32 }, L = Baris(['1/2 + 1/4', `= ${u('2/4')} + 1/4`, '= 3/4'], '3/4'); belajar(terang(jalur(2, [[1, W5]], o) + jalur(4, [[1, W3]], o), L, [() => { kr(jalur(4, [[2, W5]], o) + jalur(4, [[1, W3]], o)); cakap(pr('1/2 sama dengan 2/4.')); }, () => { kr(jalur(4, [[2, W5], [1, W3]], o)); cakap('Penyebut sama. Tambah pengangka.'); }])); } },
aCara: { tj: 'Samakan Penyebut', sp: '3.1.5', hlm: 91, c: 'Penyebut 2 dan 6. Samakan!', m() { const o = { w: 500, h: 84, fs: 28 }, L = Baris(['1/2 + 1/6', `= [1 ${u('× 3')}|2 ${u('× 3')}] + 1/6`, '= 3/6 + 1/6 = 4/6', `= [4 ${u('÷ 2')}|6 ${u('÷ 2')}] = 2/3`], '2/3'); belajar(terang(jalur(2, [[1, W4]], o) + jalur(6, [[1, W3]], o), L, [() => { kr(jalur(6, [[3, W4]], o) + jalur(6, [[1, W3]], o)); cakap('2 × 3 = 6. Darab atas juga.'); }, () => { kr(jalur(6, [[3, W4], [1, W3]], o)); cakap('Tambah pengangka.'); }, () => { kr(jalur(6, [[3, W4], [1, W3]], o) + jalur(3, [[2, W1]], o)); cakap('Permudahkan.'); }])); } },
aBetul: { tj: 'Mana Betul?', sp: '3.1.5', hlm: 92, c: 'Kiraan mana betul? Semak penyebut.', m() {
  let ok = false; papar(`<div class="kerja" style="gap:40px">${[['2/5 + 3/10', '= 2/10 + 3/10', '= 5/10 = 1/2'], ['3/4 + 1/8', '= 6/8 + 1/8', '= 7/8']].map(r => `<button type="button" class="kad kr" style="width:430px;font-size:36px;padding:10px 20px"><div style="display:grid;gap:8px">${r.map(x => `<div class="pt">${pr(x)}</div>`).join('')}</div></button>`).join('')}</div>`);
  klik('.kr', (k, i) => { if (ok) return; if (!i) { goyang(k); return silap(pr('Betulkah 2/5 sama dengan 2/10?')); } ok = true; k.classList.add('ok'); P.querySelectorAll('.kr')[0].style.opacity = .5; papar(H(`Sepatutnya ${pr('2/5 = 4/10')}`)); siap('Darab pengangka dan penyebut.'); });
} },
cTambahP: { tj: 'Cuba Ini', sp: '3.1.5', hlm: 92, c: '', m() { kiraPecahan([[2, 7, '+', 4, 7], [2, 3, '+', 2, 9], [3, 8, '+', 1, 2], [4, 5, '+', 1, 10], [1, 2, '+', 3, 10]]); } },
ingat3: { tj: 'Ingat!', sp: '3.1.5', hlm: 91, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Penyebut sama</mark> tambah pengangka sahaja</span>', `<span>${pr('1/5 + 2/5 = 3/5')}</span>`, '<span><mark>Penyebut tak sama</mark> samakan dahulu</span>', `<span>${pr('1/2 + 1/4 = 2/4 + 1/4 = 3/4')}</span>`]); kecil(); } },
/* ---------- 4 Tolak pecahan ---------- */
kPiza: { tj: 'Penyebut Sama', sp: '3.1.6', hlm: 93, c: '', m() {
  let n = 0; papar(`<div class="kerja" style="gap:60px">${bulat(8, 7, { s: 350, w: W2, tekan: true })}<div class="gr" id="gg" style="min-width:330px"><div>${pr('7/8 − 3/8')}</div></div></div>`); cakap(pr('Tekan 3 keping untuk tolak 3/8.'));
  P.querySelectorAll('[role=button]').forEach(g => { const go = () => { if (n > 2 || g.dataset.k) return; g.dataset.k = 1; g.setAttribute('fill', '#fff'); g.setAttribute('stroke-dasharray', '9 7'); n++; ton(700 - n * 70); cakap(`Tinggal ${7 - n} keping.`); if (n === 3) { $('#gg').insertAdjacentHTML('beforeend', `<div>${pr('= 4/8')}</div><div class="hs">${pr(`= [4 ${u('÷ 4')}|8 ${u('÷ 4')}] = 1/2`)}</div>`); siap('Tolak pengangka, kemudian permudahkan.'); } }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
} },
kGaris: { tj: 'Garis Nombor', sp: '3.1.6', hlm: 93, c: '', m() {
  let j = 0; papar(`<div class="besar nw" id="jw" style="font-size:46px;letter-spacing:0">${pr('6/7 − 4/7 = ?')}</div>`); papar('<div id="gg" style="width:100%;display:flex;justify-content:center"></div>'); papar(`<button type="button" class="bt u" id="lp" style="min-height:88px;font-size:28px">− ${pc(1, 7)}</button>`); cakap(pr('Mula dari 6/7. Lompat ke kiri.'));
  const l = () => $('#gg').innerHTML = grs(7, lp(7), x => `${Array.from({ length: j }, (_, i) => `<path d="M${x(6 - i) - 4} 72Q${x(5.5 - i)} 14 ${x(5 - i) + 4} 72" fill="none" stroke="#E0325C" stroke-width="5"/>`).join('')}<use href="#katak" x="${x(6 - j) - 36}" y="18" width="72" height="60"/>`, { t: 172 }).svg.replace('class="garis"', 'class="garis" style="width:860px"'); l();
  $('#lp').onclick = () => { if (j > 3) return; j++; ton(700 - j * 60); l(); cakap(pr(`${6 - j}/7`)); if (j === 4) { $('#lp').remove(); $('#jw').innerHTML = pr('6/7 − 4/7 =') + ` <span style="background:#FFF3B0;border-radius:18px;padding:0 12px;display:inline-block">${pc(2, 7)}</span>`; siap(pr('Bezanya 2/7.')); } };
} },
kTukar: { tj: 'Penyebut Tak Sama', sp: '3.1.6', hlm: 94, c: 'Penyebut 6 dan 3. Samakan!', m() { const o = { w: 500, h: 84, fs: 28 }, L = Baris(['5/6 − 1/3', `= 5/6 − [1 ${u('× 2')}|3 ${u('× 2')}]`, '= 5/6 − 2/6 = 3/6', `= [3 ${u('÷ 3')}|6 ${u('÷ 3')}] = 1/2`], '1/2'); belajar(terang(jalur(6, [[5, W1]], o) + jalur(3, [[1, W3]], o), L, [() => { kr(jalur(6, [[5, W1]], o) + jalur(6, [[2, W3]], o)); cakap(pr('1/3 sama dengan 2/6.')); }, () => { kr(jalur(6, [[3, W1], [2, '#DCE5F0']], o)); cakap('5 − 2 = 3'); }, () => { kr(jalur(6, [[3, W1]], o) + jalur(2, [[1, W4]], o)); cakap('Permudahkan jawapan.'); }])); } },
cTolakP: { tj: 'Cuba Ini', sp: '3.1.6', hlm: 95, c: '', m() { kiraPecahan([[7, 8, '−', 5, 8], [2, 3, '−', 2, 9], [1, 4, '−', 1, 8], [1, 2, '−', 3, 10], [9, 10, '−', 3, 5]]); } },
cAnuP: { tj: 'Cari Yang Hilang', sp: '3.1.6', hlm: 95, c: 'Penyebut sama. Lihat pengangka.', m() { const o = { w: 760, h: 80, fs: 28 }; soalP([['1/8 + ? = 5/8', '4/8', ['3/8', '4/8', '6/8'], '1 tambah berapa jadi 5?', jalur(8, [[1, W1]], o)], ['9/10 − ? = 3/10', '6/10', ['5/10', '6/10', '7/10'], '9 tolak berapa jadi 3?', jalur(10, [[9, W2]], o)], ['4/5 − ? = 1/5', '3/5', ['2/5', '3/5', '5/5'], '4 tolak berapa jadi 1?', jalur(5, [[4, W4]], o)], ['? − 2/5 = 2/5', '4/5', ['2/5', '3/5', '4/5'], 'Guna tambah: 2 + 2.', jalur(5, [[2, W3]], o)]]); } },
ingat4: { tj: 'Ingat!', sp: '3.1.6', hlm: 94, c: 'Salin dalam buku.', m() { ingat([`<span>${pr('6/7 − 4/7 = 2/7')}</span> <span>tolak ${u('pengangka')} sahaja</span>`, '<span><mark>Penyebut tak sama</mark> samakan dahulu</span>', `<span>${pr('5/6 − 1/3 = 5/6 − 2/6 = 3/6')}</span>`, `<span><mark>Permudahkan</mark> ${pr('3/6 = 1/2')}</span>`]); kecil(); } },
/* ---------- 5 Perseratus dan perpuluhan ---------- */
pJubin: { tj: 'Perseratus dan Perpuluhan', sp: '3.1.4', hlm: 96, c: '100 keping jubin. 16 biru.', m() {
  belajar([() => papar(`<div class="kerja" style="gap:50px">${p100([[16, W1]], 370)}<div class="df" style="min-width:560px"></div></div>`), () => kd('16 daripada 100'), () => { kd(`<span style="font-size:40px">${pc(16, 100)}</span> enam belas perseratus`); cakap('Penyebut 100: pecahan perseratus.'); }, () => { kd(`<span style="font-size:52px" class="u">0.16</span> sifar perpuluhan satu enam`); cakap('Titik itu titik perpuluhan.'); }, () => P.querySelector('.df').insertAdjacentHTML('beforeend', H(pr('16/100 = 0.16')))]);
} },
pTempat: { tj: 'Nilai Tempat 0.04', sp: '3.2.1', hlm: 96, c: '4 daripada 100 jubin merah jambu.', m() {
  belajar([() => papar(`<div class="kerja" style="gap:50px">${p100([[4, '#FF8FB3']], 350)}<div class="cuba" id="kn"><div class="besar" style="font-size:56px;letter-spacing:0">${pc(4, 100)}</div></div></div>`), () => { $('#kn').insertAdjacentHTML('beforeend', `<div class="muncul">${petak('nt', 3, [{ d: '', kosong: 1 }], { m: 0, c: 134, h: 84 })}</div>`); cakap('Empat perseratus. Di tempat mana?'); }, () => { is0('nt', 2, 4); cakap('4 di tempat perseratus.'); }, () => { is0('nt', 1, 0); is0('nt', 0, 0); P.querySelector('#nt b[data-c="0"]').classList.add('d'); cakap('Tempat lain: tulis 0.'); }, () => { $('#kn').insertAdjacentHTML('beforeend', H('0.04 sifar perpuluhan sifar empat')); cakap('Sebut satu-satu digit.'); }]);
} },
pWarna: { tj: 'Warnakan Petak Seratus', sp: '3.2.2', hlm: 97, c: '', m() { warnakan([{ t: '0.08', n: 8, w: '#FF8FB3', j: '0.08 = 8/100' }, { t: '0.23', n: 23, w: W3, j: '0.23 = 23/100' }, { t: '65/100', n: 65, w: W5, j: '65/100 = 0.65' }]); } },
pPadan: { tj: 'Padankan Kad', sp: '3.2.1', hlm: 98, c: 'Sebut. Kemudian tekan kad sepadan.', m() { padankan([['sifar perpuluhan satu lapan', 'sembilan perseratus', 'enam puluh tujuh perseratus', 'sifar perpuluhan sifar lima'], ['0.18', '9/100', '67/100', '0.05']], 'Pilih kad yang sepadan.'); } },
pBanding: { tj: 'Mana Lebih Besar?', sp: '3.2.3', hlm: 99, c: '0.45 kg atau 0.2 kg?', m() {
  let s = false; papar(`<div class="kerja" style="gap:50px">${[['0.45', 45, W2], ['0.2', 20, W1]].map(([t, n, w]) => `<button type="button" class="kad bd" style="display:grid;gap:8px;justify-items:center;padding:12px 22px">${p100([[n, w]], 240)}<span>${t}</span></button>`).join('')}</div>`);
  klik('.bd', (k, i) => { if (s) return; if (i) { goyang(k); return silap('Petak mana lebih banyak?'); } s = true; k.classList.add('ok'); P.querySelectorAll('.bd span')[1].innerHTML = `0.2${u(0)}`; papar(H('0.45 lebih besar daripada 0.2')); siap('4 persepuluh lebih besar daripada 2 persepuluh.'); });
} },
pGaris: { tj: 'Banding: Garis Nombor', sp: '3.2.3', hlm: 99, c: '0.03 atau 0.07. Mana lebih kecil?', m() {
  const g = grs(12, (i, x) => `<text x="${x}" y="134" text-anchor="middle" font-size="27">${i ? (i / 100).toFixed(2) : 0}</text>`, () => '', { t: 200, a: -44 }), k = () => P.querySelector('.garis'), t = (n, w) => `<circle cx="${g.x(n)}" cy="90" r="16" fill="${w}" stroke="#fff" stroke-width="4"/>`;
  belajar([() => papar(g.svg), () => { k().insertAdjacentHTML('beforeend', t(3, '#0B6E7D') + t(7, '#E0325C')); cakap('0.03 terletak sebelum 0.07.'); }, () => { k().insertAdjacentHTML('beforeend', '<path d="M60 -6H830m-20-14 22 14-22 14" stroke="#23304A" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="60" y="34" font-size="30">nilai semakin besar</text>'); cakap('Semakin ke kanan, semakin besar.'); }, () => papar(H('0.03 lebih kecil daripada 0.07'))]);
} },
cPerpuluhan: { tj: 'Cuba Ini', sp: '3.4.1', hlm: 98, c: 'Pilih jawapan.', m() { soalP([['10/100 = ?', '0.10', ['1.0', '0.10', '0.01'], '10 petak daripada 100 sahaja.', p100([[10, W3]], 160)], ['0.60 disebut', 'sifar perpuluhan enam sifar', ['sifar perpuluhan enam puluh', 'sifar perpuluhan enam sifar'], 'Sebut satu-satu digit.', p100([[60, W4]], 160)], ['Mana lebih besar?', '0.11', ['0.1', '0.11'], '0.1 = 0.10'], ['Mana lebih besar?', '0.52', ['0.52', '0.25'], 'Banding digit persepuluh.'], ['Mana lebih besar?', '0.8', ['0.08', '0.8'], 'Banding digit persepuluh.']]); } },
ingat5: { tj: 'Ingat!', sp: '3.4.1', hlm: 96, c: 'Salin dalam buku.', m() { ingat([`<span>${pr('16/100')} = 0.16</span> <span>${pr('4/100')} = 0.04</span>`, '<span>0.16 <mark>sifar perpuluhan satu enam</mark></span>', `<span>0.2 = 0.2${u(0)}</span>`, '<span>Banding <span class="sp">persepuluh</span> dahulu</span>']); kecil(); } },
/* ---------- 6 Tambah dan tolak perpuluhan ---------- */
dRak: { tj: '0.3 + 0.5', sp: '3.2.4', hlm: 100, c: 'Berapakah jumlah tinggi rak?', m() {
  const L = Lazim('+', ['0.3', '0.5'], { c: 124, h: 52 }), o = { w: 520, h: 60, lbl: false };
  belajar([() => papar(`<div class="kerja" style="gap:40px">${RAK}<div class="cuba"><div id="jl">${jalur(10, [], o)}</div><div id="lz0" style="min-height:224px"></div></div></div>`), () => { $('#jl').innerHTML = jalur(10, [[3, W2]], o); cakap('Warnakan 3 daripada 10 petak.'); }, () => { $('#jl').innerHTML = jalur(10, [[3, W2], [5, W4]], o); cakap('5 petak lagi. Jadi 8 petak.'); }, () => { $('#lz0').innerHTML = L.html; cakap('Titik perpuluhan mesti selajur.'); }, () => { semua(L); cakap('Tambah persepuluh: 3 + 5 = 8'); }, () => P.querySelector('.cuba').insertAdjacentHTML('beforeend', H('Jumlah tinggi rak 0.8 m'))]);
} },
dGrid: { tj: '0.25 + 0.4', sp: '3.2.4', hlm: 100, c: '0.4 sama dengan 0.40.', m() {
  const L = Lazim('+', ['0.25', '0.4'], { c: 124 });
  belajar([() => papar(`<div class="kerja" style="gap:40px"><div id="pt">${p100([[25, W1]], 320)}</div>${L.html}</div>`), () => { $('#pt').innerHTML = p100([[25, W1], [40, W2]], 320); cakap('Warnakan 40 petak lagi.'); }, ...L.ev.map(e => () => { L.buat(e); cakap(e.kata); }), () => { papar(H('0.25 ℓ + 0.4 ℓ = 0.65 ℓ')); cakap('65 petak berwarna. Betul!'); }]);
} },
dLazim: { tj: '0.45 + 0.36', sp: '3.2.4', hlm: 101, c: 'Mula menambah daripada perseratus.', m() { const L = Lazim('+', ['0.45', '0.36'], { c: 124 }); belajar([ajar(L), ...jalan(L), akhir('0.45 + 0.36 = 0.81')]); } },
cTambahT: { tj: 'Cuba Ini', sp: '3.2.4', hlm: 101, c: '', m() { cubaKira([cL('+', ['0.2', '0.69']), cL('+', ['0.74', '0.16']), cL('+', ['0.58', '0.32'], { cari: 1 })]); } },
dTolak: { tj: '0.54 − 0.28', sp: '3.2.5', hlm: 102, c: 'Tolak 0.28 ℓ daripada 0.54 ℓ.', m() { const L = Lazim('−', ['0.54', '0.28'], { c: 124 }); belajar([ajar(L), ...jalan(L), akhir('0.54 − 0.28 = 0.26')]); } },
dSifar: { tj: '0.6 − 0.13', sp: '3.2.5', hlm: 103, c: '0.6 kg dan 0.13 kg. Kira beza.', m() { const L = Lazim('−', ['0.6', '0.13'], { c: 124 }); belajar([ajar(L), () => { kotak(`0.6 = 0.6${u(0)}`); cakap('Tulis 0 di tempat perseratus.'); }, ...jalan(L), akhir('0.6 − 0.13 = 0.47')]); } },
cTolakT: { tj: 'Cuba Ini', sp: '3.2.5', hlm: 103, c: '', m() { cubaKira([cL('−', ['0.39', '0.28']), cL('−', ['0.7', '0.34']), cL('−', ['0.82', '0.63'])]); } },
ingat6: { tj: 'Ingat!', sp: '3.2.5', hlm: 102, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Titik perpuluhan</mark> mesti selajur</span>', `<span>0.6 = 0.6${u(0)}</span>`, '<span>Mula daripada <span class="sr">perseratus</span></span>', '<span>0.45 + 0.36 = 0.81</span> <span>0.54 − 0.28 = 0.26</span>']); } },
/* ---------- 7 Peratus ---------- */
rKenal: { tj: 'Kenal Peratus', sp: '3.3.1, 3.3.2', hlm: 104, c: '26 daripada 100 petak berwarna.', m() {
  belajar([() => papar(`<div class="kerja" style="gap:50px">${p100([[26, W5]], 370)}<div class="df" style="min-width:470px"></div></div>`), () => kd(`<span style="font-size:40px">${pc(26, 100)}</span> 26 daripada 100`), () => { kd(`<span style="font-size:56px">26${u('%')}</span> dalam peratus`); cakap('Ini simbol peratus: %'); }, () => { kd('dua puluh enam peratus'); cakap('Sebut bersama-sama!'); }, () => P.querySelector('.df').insertAdjacentHTML('beforeend', H(pr('26/100 = 26%')))]);
} },
rSebut: { tj: 'Tulis Dalam Perkataan', sp: '3.3.4', hlm: 106, c: 'Tulis dahulu. Kemudian tekan kad.', m() { bukaKad([6, 27, 54, 100].map(n => [n + '%', kataTeks(n) + ' peratus'])); } },
rWarna: { tj: 'Warnakan Peratus', sp: '3.3.3', hlm: 106, c: '', m() { warnakan([{ t: '9%', n: 9, w: W3, j: '9% = 9/100' }, { t: '71%', n: 71, w: W1, j: '71% = 71/100' }, { t: '40/100', n: 40, w: W4, j: '40/100 = 40%' }]); } },
rTukar: { tj: 'Peratus dan Perpuluhan', sp: '3.4.3', hlm: 105, c: '42% murid ialah perempuan.', m() {
  const k = (t, w) => `<span class="lb muncul" style="font-size:52px;width:220px;height:144px;background:${w}">${pr(t)}</span>`, B = '<div class="kerja rt" style="gap:16px"></div>', t = (i, h) => { const r = P.querySelectorAll('.rt')[i]; r.insertAdjacentHTML('beforeend', (r.children.length ? '<span class="besar" style="font-size:54px">=</span>' : '') + h); };
  belajar([() => { papar(B); t(0, k('42%', '#FFC4D6')); }, () => { t(0, k('42/100', '#fff')); cakap('42 daripada 100.'); }, () => { t(0, k('0.42', '#C9F2C2')); cakap('42 perseratus ditulis 0.42.'); }, () => { papar(B); t(1, k('8%', '#FFC4D6')); cakap('8% pula?'); }, () => { t(1, k('8/100', '#fff')); cakap('8 daripada 100.'); }, () => { t(1, k(`<span class="nw">0.${u(0)}8</span>`, '#C9F2C2')); cakap('0 di tempat persepuluh.'); }]);
} },
rPadan: { tj: 'Padan Tiga Kad', sp: '3.4.2', hlm: 114, c: 'Pilih satu kad dari setiap baris.', m() { padankan([['25/100', '75/100', '50/100', '10/100'], ['0.25', '0.75', '0.50', '0.1'], ['25%', '75%', '50%', '10%']], 'Pilih dari baris lain pula.'); } },
cPeratus: { tj: 'Cuba Ini', sp: '3.4.3', hlm: 106, c: 'Pilih jawapan.', m() { soalP([['25% = ?', '0.25', ['2.5', '0.25', '0.52'], '25 perseratus.'], ['3% = ?', '0.03', ['0.3', '0.03', '3.0'], '3 di tempat perseratus.'], ['0.42 = ?', '42%', ['4%', '24%', '42%'], '42 perseratus.'], ['0.07 = ?', '7%', ['7%', '70%', '17%'], '7 perseratus.'], ['Mana sama dengan 40%?', '0.4', ['0.04', '0.4'], '0.4 = 0.40']]); } },
ingat7: { tj: 'Ingat!', sp: '3.4.3', hlm: 105, c: 'Salin dalam buku.', m() { ingat(['<span><mark>%</mark> dibaca <mark>peratus</mark></span>', `<span>${pr('26/100')} = 26%</span> <span>dua puluh enam peratus</span>`, `<span>42% = ${pr('42/100')} = 0.42</span>`, `<span>8% = ${pr('8/100')} = 0.08</span>`]); kecil(); } },
/* ---------- 8 Selesaikan masalah ---------- */
qSos: { tj: 'Sos Spageti', sp: '3.5.2', hlm: 110, c: 'Baca bersama-sama.', m() {
  const sq = `<svg class="gbr" width="140" height="140" viewBox="0 0 150 150" role="img" aria-label="Petak 4 bahagian: 1 merah, 2 biru"><path d="M5 5h70v70H5z" fill="${W2}"/><path d="M5 75h140v70H5z" fill="${W1}"/><path d="M5 5h140v140H5zM5 75h140M75 5v140" fill="none" stroke="#23304A" stroke-width="5"/></svg>`;
  masalah({ gbr: '<svg width="130" height="110" viewBox="0 0 130 110" style="flex:none" aria-hidden="true"><path d="M6 40h88v24q0 30-44 30T6 64z" fill="#5B6B8C"/><path d="M92 46h36" stroke="#23304A" stroke-width="12" stroke-linecap="round"/><ellipse cx="50" cy="40" rx="44" ry="12" fill="#E63946"/><g fill="#FFE9C9"><circle cx="34" cy="38" r="6"/><circle cx="56" cy="43" r="6"/><circle cx="70" cy="36" r="5"/></g></svg>', cerita: pr('Kakak mencampurkan 1/4 kg cendawan dan 1/2 kg daging lembu. Berapakah jumlah jisimnya?'), diberi: pr('1/4 kg dan 1/2 kg'), dicari: 'jumlah jisim', rajah: `<div style="display:flex;align-items:center;gap:24px">${sq}<span style="font-size:34px">${pr('1/2 = 2/4')}</span></div>`, L: [Baris(['1/4 + 1/2', `= 1/4 + [1 ${u('× 2')}|2 ${u('× 2')}]`, '= 1/4 + 2/4', '= 3/4'], '3/4')], ayat: '1/4 + 1/2', jawab: pr('Jumlah jisim ialah 3/4 kg.'), semak: 'Semak dengan gambar rajah.' });
} },
qKain: { tj: 'Kain Alas Meja', sp: '3.5.2', hlm: 111, c: 'Baca bersama-sama.', m() {
  const g = grs(10, lp(10, 35), x => `${[0, 1, 2, 3].map(i => `<path d="M${x(9 - i) - 4} 74Q${x(8.5 - i)} 20 ${x(8 - i) + 4} 74" fill="none" stroke="#E0325C" stroke-width="6"/>`).join('')}<circle cx="${x(5)}" cy="90" r="13" fill="#1F7A3A"/>`, { t: 154, a: 26 });
  masalah({ gbr: '<svg width="130" height="100" viewBox="0 0 130 100" style="flex:none" aria-hidden="true"><path d="M10 14h110l8 58-14 16-14-14-14 14-14-14-14 14-14-14-14 14L10 74 2 72z" fill="#F2606E"/><path d="M14 30h102M12 50h108M40 14l-8 58M90 14l8 58" stroke="#fff" stroke-width="6"/></svg>', cerita: pr('Eli perlu 9/10 m kain. Dia ada 2/5 m sahaja. Berapa meter lagi perlu dibeli?'), diberi: pr('perlu 9/10 m, ada 2/5 m'), dicari: 'kain yang perlu dibeli', rajah: g.svg.replace('class="garis"', 'class="garis" style="width:600px"'), L: [Baris(['9/10 − 2/5', `= 9/10 − [2 ${u('× 2')}|5 ${u('× 2')}]`, '= 9/10 − 4/10 = 5/10', `= [5 ${u('÷ 5')}|10 ${u('÷ 5')}] = 1/2`], '1/2')], ayat: '9/10 − 2/5', jawab: pr('Eli perlu membeli 1/2 m kain.'), semak: pr('Semak: 1/2 + 2/5 = 9/10') });
} },
qUdang: { tj: 'Udang Galah', sp: '3.5.2', hlm: 112, c: 'Baca bersama-sama.', m() {
  const L = Lazim('−', ['0.9', '0.55'], { c: 122 }), t = (w, x) => `<span style="background:${w};border-radius:8px;padding:2px 12px">${x}</span>`;
  masalah({ gbr: '<svg width="150" height="100" viewBox="0 0 160 100" style="flex:none" aria-hidden="true"><path d="M118 30Q70 0 34 34 10 58 30 84" fill="none" stroke="#FF8A5C" stroke-width="24" stroke-linecap="round"/><path d="M96 14v26M74 12l6 28M54 22l12 24" stroke="#C9501F" stroke-width="4"/><path d="M118 24q16-16 34-14M120 34q20 6 30 22" stroke="#C9501F" stroke-width="4" fill="none"/><circle cx="116" cy="26" r="4" fill="#23304A"/><path d="M30 80 12 94M32 84l6 14" stroke="#FF8A5C" stroke-width="9" stroke-linecap="round"/></svg>', cerita: 'Haziq dapat 0.9 kg udang galah. Suresh dapat 0.55 kg. Berapakah beza jisimnya?', diberi: '0.9 kg dan 0.55 kg', dicari: 'beza jisim', rajah: `<div style="display:flex;align-items:center;gap:24px">${p100([[55, W3], [35, W4]], 170)}<div style="display:grid;gap:14px">${t(W3, '0.55')}${t(W4, 'beza?')}</div></div>`, L: [L], ayat: '0.9 − 0.55', jawab: 'Beza jisim ialah 0.35 kg.', semak: 'Semak: 0.35 + 0.55 = 0.90' });
} },
qCatur: { tj: 'Kelab Catur', sp: '3.5.2', hlm: 113, c: 'Baca bersama-sama.', m() {
  const t = (w, x) => `<span style="background:${w};border-radius:8px;padding:2px 12px">${x}</span>`;
  masalah({ gbr: '<svg width="90" height="110" viewBox="0 0 90 110" style="flex:none" aria-hidden="true"><circle cx="45" cy="26" r="20" fill="#23304A"/><path d="M33 44h24l8 42H25z" fill="#23304A"/><rect x="12" y="84" width="66" height="20" rx="8" fill="#23304A"/></svg>', cerita: 'Ada 100 orang murid dalam Kelab Catur. 45 orang ialah perempuan. Berapakah peratus murid lelaki?', diberi: '100 murid, 45 perempuan', dicari: 'peratus murid lelaki', rajah: `<div style="display:flex;align-items:center;gap:24px">${p100([[55, W1], [45, '#FF8FB3']], 170)}<div style="display:grid;gap:14px">${t(W1, 'lelaki?')}${t('#FF8FB3', 'perempuan 45')}</div></div>`, L: [Baris(['100 − 45 = 55', '55 daripada 100', '= 55/100', '= 55%'], '55%')], ayat: '100 − 45', jawab: 'Peratus murid lelaki ialah 55%.', semak: 'Kira bilangan lelaki dahulu.' });
} },
qCerita: { tj: 'Lengkapkan Cerita', sp: '3.5.1', hlm: 108, c: 'Isi cerita ikut ayat matematik.', m() {
  isiCerita('1/2 kg + 1/8 kg = 5/8 kg', 'Ayah campur [[1/2]] kg tepung dan [[1/8]] kg kismis. Jumlah jisim [[5/8]] kg.', ['1/2', '1/8', '5/8'], () => { betul(); const ini = kini; setTimeout(() => { if (kini === ini) { isiCerita('0.6 ℓ − 0.25 ℓ = 0.35 ℓ', 'Satu botol berisi [[0.6]] ℓ air. Satu lagi berisi [[0.25]] ℓ. Bezanya ialah [[0.35]] ℓ.', ['0.6', '0.25', '0.35'], () => siap()); cakap('Beza: tolak.'); } }, 1800); });
} },
qReka: { tj: 'Reka Cerita', sp: '3.5.1', hlm: 109, c: 'Reka cerita! Tekan untuk kata kunci.', m() { bukaKad([['2/3 m + 1/9 m<br>= 7/9 m', 'jumlah panjang'], ['1/2 ℓ − 3/10 ℓ<br>= 1/5 ℓ', 'baki air'], ['0.9 kg − 0.38 kg<br>= 0.52 kg', 'beza jisim'], ['63%<br>= 63/100', 'markah ujian']].map(([a, b]) => [`<span style="font-size:26px;height:140px;display:grid;align-content:center;line-height:1.3;white-space:nowrap">${a.split('<br>').map(z => `<span>${pr(z)}</span>`).join('')}</span>`, `<span style="font-size:27px;background:#fff;border-radius:12px;padding:4px 14px;display:block;white-space:nowrap">${b}</span>`])); } },
cMasalah: { tj: 'Cuba Ini', sp: '3.5.2', hlm: 113, c: 'Pilih ayat, kemudian kira.', m() {
  soalP([['1/4 taman: pokok berbunga.<br>3/8 taman: pokok tidak berbunga. Jumlah?', '1/4 + 3/8', ['1/4 + 3/8', '3/8 − 1/4'], 'Jumlah: tambah.'], ['1/4 + 3/8 = ?', '5/8', ['4/12', '4/8', '5/8'], '1/4 = 2/8'], ['Gula-gula 0.17 kg dan 0.08 kg.<br>Berapakah beza jisimnya?', '0.17 − 0.08', ['0.17 + 0.08', '0.17 − 0.08'], 'Beza: tolak.'], ['0.17 − 0.08 = ?', '0.09', ['0.09', '0.11', '0.90'], 'Tukar 1 persepuluh.'], ['Susu ada 30% kalsium.<br>Tulis dalam perpuluhan.', '0.30', ['0.03', '0.30', '3.0'], '30 perseratus.']]);
} },
ingat8: { tj: 'Ingat!', sp: '3.5.2', hlm: 110, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Diberi</mark> dan <mark>Dicari</mark></span>', '<span><mark>jumlah</mark> tambah</span> <span><mark>beza</mark> <mark>baki</mark> tolak</span>', '<span>Lukis rajah, kemudian kira</span>', '<span><mark>Semak</mark> jawapan</span>']); } }
};

/* ==================== SUBTOPIK (ikut tajuk kecil buku teks) ==================== */
const SUB = [
  { nama: 'Pecahan Wajar, Setara dan Termudah', w: '#8FD8F7', i: `<span class="pt">${pc(3, 4)}</span>`, s: ['wTetikus', 'wBelon', 'sJalur', 'sCarta', 'cSetara', 'mMudah', 'ingat1'] },
  { nama: 'Pecahan Tak Wajar dan Nombor Bercampur', w: '#FFC4D6', i: `<span class="pt">1 ${pc(1, 4)}</span>`, s: ['bPai', 'tHeks', 'tSama', 'tAsing', 'cCampur', 'ingat2'] },
  { nama: 'Tambah Pecahan', w: '#BFD9FF', i: `<span class="pt">${pr('1/5 + 2/5')}</span>`, s: ['aSama', 'aMudah', 'aTukar', 'aCara', 'aBetul', 'cTambahP', 'ingat3'] },
  { nama: 'Tolak Pecahan', w: '#BFE8A8', i: `<span class="pt">${pr('2/3 − 1/3')}</span>`, s: ['kPiza', 'kGaris', 'kTukar', 'cTolakP', 'cAnuP', 'ingat4'] },
  { nama: 'Perseratus dan Perpuluhan', w: '#FFD98A', i: '0.16', s: ['pJubin', 'pTempat', 'pWarna', 'pPadan', 'pBanding', 'pGaris', 'cPerpuluhan', 'ingat5'] },
  { nama: 'Tambah dan Tolak Perpuluhan', w: '#A9E4E8', i: '0.3 + 0.5', s: ['dRak', 'dGrid', 'dLazim', 'cTambahT', 'dTolak', 'dSifar', 'cTolakT', 'ingat6'] },
  { nama: 'Peratus', w: '#E3CCFF', i: '26%', s: ['rKenal', 'rSebut', 'rWarna', 'rTukar', 'rPadan', 'cPeratus', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['qSos', 'qKain', 'qUdang', 'qCatur', 'qCerita', 'qReka', 'cMasalah', 'ingat8'] }
];
mulaNota();
