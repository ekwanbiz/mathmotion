'use strict';
/* Tahun 4 · Bab 1: Nombor dan Operasi Asas. Buku teks hlm 1–66.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 4 · Bab 1', tajuk: 'Nombor dan Operasi Asas' };

/* ==================== ENJIN BENTUK LAZIM ====================
   Semua digit, simpanan (bawa) dan tukaran dikira di sini, tidak ditaip.
   Lazim('+'|'−'|'×', [nombor...]) dan Bahagi(a, b) memulangkan {html, ev, buat(e), hasil}: ev = senarai langkah. */
let _id = 0;
const N0 = h => `<span class="nw">${h}</span>`;
const tmp = (c, n) => TMPB[6 - n + c], kls = (c, n) => KLSB[6 - n + c];
const T = (c, n) => `<span class="${kls(c, n)}">${tmp(c, n)}</span>`;
// grid nilai tempat. baris: [{d: digit, s: simbol, g: garis di atas}]
function petak(id, n, baris, { m = 1, kpl = true, c = 72, h = 60 } = {}) {
  const D = baris.map(b => String(b.d ?? '').padStart(n, ' '));
  return `<div class="lz" id="${id}" style="--m:${m};--c:${c}px;--h:${h}px;--hd:${n > 4 ? 54 : 30}px"><div class="lk tn">${kpl ? '<small></small>' : ''}<div class="td"></div>${baris.map(b => `<b class="${b.g ? 'g' : ''}">${b.s || '&nbsp;'}</b>`).join('')}</div>${Array.from({ length: n }, (_, i) => `<div class="lk ${kls(i, n)}">${kpl ? `<small>${tmp(i, n)}</small>` : ''}<div class="td" data-t="${i}"></div>${baris.map((b, r) => `<b class="${b.g ? 'g' : ''}" data-r="${r}" data-c="${i}">${D[r][i] === ' ' ? '&nbsp;' : D[r][i]}</b>`).join('')}</div>`).join('')}</div>`;
}
function Lazim(op, N, o = {}) {
  const id = 'lz' + ++_id, hasil = op === '+' ? N.reduce((a, b) => a + b) : op === '−' ? N[0] - N[1] : N[0] * N[1];
  const n = Math.max(...[hasil, ...N].map(x => String(x).length)), cari = o.cari ?? N.length, ev = [];
  const dg = x => { const s = String(x); return Array.from({ length: n }, (_, i) => i < n - s.length ? null : +s[i - n + s.length]); };
  const D = N.map(dg), R = dg(hasil), sasar = o.cari === undefined ? R : D[cari];
  if (op === '−') {
    const k = D[0].map(x => x || 0);
    for (let c = n - 1; c >= 0; c--) {
      if (sasar[c] === null) break; const b = D[1][c] || 0;
      while (k[c] < b) { let i = c - 1; while (!k[i]) i--; k[i]--; k[i + 1] += 10; ev.push({ j: 'tukar', c, dari: i, a: k[i], b: k[i + 1], kata: `Tukar 1 ${tmp(i, n)} kepada 10 ${tmp(i + 1, n)}.` }); }
      ev.push({ j: 'isi', c, v: sasar[c], turun: D[1][c] === null && k[c] === D[0][c], kata: `${k[c]} − ${b} = ${k[c] - b} ${T(c, n)}`, tip: o.cari === undefined ? `${k[c]} tolak ${b}?` : `${k[c]} tolak berapa jadi ${R[c] || 0}?` });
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
      ev.push({ j: 'isi', c, v: sasar[c], bawa, turun: op === '+' && X.length < 2 && !lama, kata: `${sm} ${T(c, n)}${bawa ? ` = ${bawa} ${T(c - 1, n)} ${j % 10} ${T(c, n)}` : ''}`, tip: o.cari === undefined ? `${kira || lama} = ?` : `${X[0] + lama} tambah berapa jadi ${j}?` });
    }
  }
  const tukar = ev.filter(e => e.j === 'tukar'), sus = Array(n).fill(0); tukar.forEach(e => { sus[e.dari]++; sus[e.c === e.dari + 1 ? e.c : e.dari + 1]++; });
  const m = op === '−' ? Math.max(...sus) : ev.some(e => e.bawa) ? 1 : 0;
  const html = petak(id, n, [...N.map((x, i) => ({ d: i === cari ? '' : x, s: i === N.length - 1 ? op : '' })), { d: o.cari === undefined ? '' : hasil, g: true }], { m, ...o });
  const el = q => document.querySelector(`#${id} ${q}`), sel = c => el(`[data-r="${cari}"][data-c="${c}"]`);
  const tanda = (c, v) => { const t = el(`[data-t="${c}"]`), atas = t.lastElementChild || el(`[data-r="0"][data-c="${c}"]`); if (op === '−') atas.classList.add('x'); t.insertAdjacentHTML('beforeend', `<span class="muncul">${v}</span>`); };
  return { html, ev, hasil, n, sel, sorok() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(b => b.style.visibility = 'hidden'); }, buka() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(b => b.style.visibility = ''); },
    buat(e) { if (e.j === 'tukar') { tanda(e.dari, e.a); tanda(e.dari + 1, e.b); } else { const s = sel(e.c); s.innerHTML = `<span class="muncul">${e.v}</span>`; s.style.display = ''; if (e.bawa) tanda(e.c - 1, e.bawa); } } };
}
// darab dengan nombor dua digit: darab sa, darab puluh, jumlahkan
function DarabP(a, b, o = {}) {
  const id = 'dp' + ++_id, hasil = a * b, n = String(hasil).length, A = String(a).split('').map(Number).reverse(), B1 = [b % 10, Math.floor(b / 10)], ev = [], siri = [[], []];
  B1.forEach((m, r) => { if (r) { ev.push({ j: 'isi', r: 3, c: n - 1, v: 0, awal: 1, kata: `Darab <span class="p">puluh</span>: tulis 0 di <span class="s">sa</span>`, ck: 'Sekarang darab puluh.', tip: 'Darab puluh. Tulis 0 dahulu.' }); siri[1][n - 1] = 0; } let bw = 0;
    A.forEach((x, i) => { const j = m * x + bw, lama = bw, c = n - 1 - i - r, hj = i === A.length - 1; bw = Math.floor(j / 10); siri[r][c] = j % 10;
      ev.push({ j: 'isi', r: 2 + r, c, v: j % 10, bw: hj ? 0 : bw, tc: n - 2 - i, kata: `${m} × ${x}${lama ? ' + ' + lama : ''} = ${j}`, ck: r ? 'Darab puluh.' : 'Darab sa.', tip: `${m} × ${x}${lama ? ' + ' + lama : ''} = ?` });
      if (hj && bw) { siri[r][c - 1] = bw; ev.push({ j: 'isi', r: 2 + r, c: c - 1, v: bw, sisa: 1, tip: `Simpanan ${bw}.` }); } }); });
  let bw = 0; for (let c = n - 1; c >= 0; c--) { const X = [bw, siri[0][c], siri[1][c]].filter((x, i) => i ? x !== undefined : x), j = X.reduce((p, q) => p + q, 0); bw = Math.floor(j / 10); ev.push({ j: 'isi', r: 4, c, v: j % 10, bt: bw, sisa: c < n - 1, kata: `${f(a * B1[0])} + ${f(a * B1[1] * 10)} = ${f(hasil)}`, ck: 'Jumlahkan hasil darab.', tip: X.length > 1 ? `${X.join(' + ')} = ?` : 'Turunkan.' }); }
  const s1 = ev.some(e => e.r === 2 && e.bw), s2 = ev.some(e => e.r === 3 && e.bw), m = s1 + s2;
  const html = petak(id, n, [{ d: a }, { d: b, s: '×' }, { g: true }, { s: '+' }, { g: true }], { m, ...o }), sel = (c, e) => document.querySelector(`#${id} [data-r="${e.r}"][data-c="${c}"]`);
  return { html, ev, hasil, n, sel, sorok() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(x => x.style.visibility = 'hidden'); }, buka() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(x => x.style.visibility = ''); },
    buat(e) { const td = c => document.querySelector(`#${id} [data-t="${c}"]`); if (e.awal && s1) document.querySelectorAll(`#${id} .td`).forEach(t => { if (!t.children.length) t.innerHTML = '<span style="visibility:hidden">0</span>'; });
      const s = sel(e.c, e), w = s.querySelector('.bw'); s.innerHTML = `<span class="muncul">${e.v}</span>`; if (w) s.append(w); if (e.bw) td(e.tc).insertAdjacentHTML('beforeend', `<span class="muncul">${e.bw}</span>`); if (e.bt) sel(e.c - 1, { r: 2 }).insertAdjacentHTML('beforeend', `<i class="bw muncul" style="font-style:normal">${e.bt}</i>`); } };
}
// bahagi panjang: hasil bahagi di atas, tolak, turunkan digit seterusnya (0 tetap ditulis seperti buku teks)
function Bahagi(a, b, o = {}) {
  const id = 'bh' + ++_id, d = String(a).split(''), n = d.length, W = 44, G = 40, ox = String(b).length * 22 + 48, x = i => ox + i * W + W / 2, y = r => 34 + r * G, ev = [];
  let i = 0, k = +d[0]; while (k < b && i < n - 1) k = k * 10 + +d[++i];
  let br = 2; const q0 = i;
  for (; i < n; i++) {
    const v = Math.floor(k / b), h = v * b, s = k - h, t = tmp(i, n);
    ev.push({ j: 'isi', c: i, v, h, r: br, kata: `${f(k)} ${T(i, n)} ÷ ${f(b)} = ${v} ${T(i, n)}${s ? ` baki ${f(s)}` : ''}`, tip: `Berapa kali ${f(b)} dalam ${f(k)}?` });
    ev.push({ j: 'turun', c: i, r: br + 1, s: i < n - 1 ? String(s) + d[i + 1] : String(s), e: i < n - 1 ? i + 1 : i, akhir: i === n - 1, kata: i < n - 1 ? `Baki ${f(s)}. Turunkan ${d[i + 1]}.` : s ? `Baki ${f(s)}.` : 'Tiada baki.' });
    if (i < n - 1) k = s * 10 + +d[i + 1]; br += 2;
  }
  const tg = 34 + (br - 1) * G + 14, lb = x(n - 1) + W / 2 + 12, t = Math.min(o.t || 400, tg);
  const tulis = (s, e, r, c = '') => [...String(s)].map((z, j) => `<text class="muncul ${c}" x="${x(e - String(s).length + 1 + j)}" y="${y(r)}" font-size="34">${z}</text>`).join('');
  const html = `<svg class="bh" id="${id}" viewBox="0 0 ${lb} ${tg}" style="height:${t}px;width:${Math.round(lb * t / tg) + 32}px" role="img" aria-label="${f(a)} bahagi ${f(b)}"><text x="${ox / 2 - 8}" y="${y(1)}" font-size="34">${b}</text><path d="M${ox - 12} ${y(1) + 8}q14 -20 0 -${G - 2}H${lb - 4}" fill="none" stroke="#23304A" stroke-width="4" stroke-linecap="round"/><g class="dv">${tulis(a, n - 1, 1)}</g>${Array.from({ length: n - q0 }, (_, j) => `<rect data-q="${q0 + j}" x="${x(q0 + j) - 19}" y="3" width="38" height="37" rx="8" fill="none"/>`).join('')}<g class="is"></g></svg>`;
  const isi = h => document.querySelector(`#${id} .is`).insertAdjacentHTML('beforeend', h);
  return { html, ev, hasil: Math.floor(a / b), baki: a % b, n, sel: c => document.querySelector(`#${id} [data-q="${c}"]`), sorok() { document.querySelector(`#${id} .dv`).style.visibility = 'hidden'; }, buka() { document.querySelector(`#${id} .dv`).style.visibility = ''; }, buat(e) {
    if (e.j === 'isi') { const L = String(e.h).length; isi(tulis(e.v, e.c, 0, kls(e.c, n)) + tulis(e.h, e.c, e.r) + `<text x="${x(e.c - L) + 6}" y="${y(e.r)}" font-size="34">−</text><path d="M${x(e.c - L) - 4} ${y(e.r) + 9}H${x(e.c) + 20}" stroke="#23304A" stroke-width="3"/>`); }
    else isi(tulis(e.s, e.e, e.r) + (e.akhir ? '' : `<path d="M${x(e.e)} ${y(1) + 8}V${y(e.r) - 32}m-6-7 6 8 6-8" fill="none" stroke="#1668B8" stroke-width="3"/>`)); } };
}
const jwp = L => f(L.hasil) + (L.baki ? ` baki ${f(L.baki)}` : '');
const ANAK = `<svg class="arw" viewBox="0 0 58 90" aria-hidden="true"><path d="M4 76C40 76 14 16 46 16m-12-12 14 12-14 12" fill="none" stroke="#E0325C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// langkah penerangan: satu kiraan, kotak kiraan di sebelah kanan
const kotak = h => { const k = P.querySelector('.kpt'); k.insertAdjacentHTML('beforeend', `<div>${h}</div>`); };
const Besar1 = t => t[0].toUpperCase() + t.slice(1);
// tukaran berturut-turut dan digit simpanan terakhir disatukan dalam satu langkah
const jalan = L => { const K = []; L.ev.forEach(e => { const z = K[K.length - 1], y = z && z[z.length - 1]; if (z && ((e.j === 'tukar' && y.j === 'tukar') || (e.sisa && y.j === 'isi'))) z.push(e); else K.push([e]); });
  return K.map(z => () => { z.forEach(e => L.buat(e)); const e = z[0]; if (e.j === 'isi') { kotak(e.kata); cakap(e.ck || Besar1(tmp(e.c, L.n)) + '.'); } else cakap(z.length > 1 ? `Tukar dari ${tmp(e.dari, L.n)} hingga ${tmp(z[z.length - 1].c, L.n)}.` : e.kata); }); };
const akhir = (h, t) => () => { P.querySelector('.kpt').insertAdjacentHTML('beforeend', `<div class="hasil">${h}</div>`); cakap(t || 'Baca jawapan bersama-sama.'); };
const ajar = L => () => papar(`<div class="kerja">${L.html}<div class="kpt"></div></div>`);
// dua kiraan bersambung: jawapan pertama dibawa ke kiraan kedua
// digit yang hanya diturunkan (tiada nombor di bawah, tiada simpanan) disatukan dengan langkah sebelumnya
const kumpul = L => { const K = []; L.ev.forEach(e => { const z = K[K.length - 1], y = z && z[z.length - 1]; if (z && ((e.j === 'tukar' && y.j === 'tukar') || (y.j === 'isi' && (e.sisa || e.turun)))) z.push(e); else K.push([e]); }); return K.map(z => () => { z.forEach(e => L.buat(e)); cakap(z[0].kata); }); };
const bersambung = (L1, L2) => [() => { papar(`<div class="kerja">${L1.html}${ANAK}${L2.html}</div>`); L2.sorok(); }, ...kumpul(L1), () => { L2.buka(); cakap('Bawa jawapan ke sini.'); }, ...kumpul(L2)];
const semua = L => L.ev.forEach(e => L.buat(e));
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
    tanda(true); cakap(u || (L[0].baki === undefined ? 'Mula dari sa.' : 'Mula dari kiri.'));
  };
  mula();
}
const ayat = (...x) => N0(x.join(' ')) ;
const cL = (op, N, o) => ({ a: o && o.cari ? `${f(N[0])} ${op} ? = ${f(op === '+' ? N[0] + N[1] : N[0] - N[1])}` : `${N.map(f).join(` ${op} `)} = ?`, j: o && o.cari ? f(N[o.cari]) : '', L: () => [Lazim(op, N, { c: 66, h: 54, ...o })], u: o && o.cari ? 'Cari pasangan nombor.' : '' });
const cB = (a, b) => ({ a: `${f(a)} ÷ ${f(b)} = ?`, L: () => [Bahagi(a, b, { t: 330 })] });
const c2 = (a, o1, b, o2, c) => ({ a: `${f(a)} ${o1} ${f(b)} ${o2} ${f(c)} = ?`, L: () => { const x = Lazim(o1, [a, b], { c: 60, h: 54, kpl: false }); return [x, Lazim(o2, [x.hasil, c], { c: 60, h: 54, kpl: false })]; } });
/* papan blok asas: d = bilangan setiap tempat */
const UK = { b1000: [72, 72], b100: [58, 58], b10: [15, 74], b1: [26, 26] };
const IDB = ['b1000', 'b100', 'b10', 'b1'], bl = (i, z = 1) => { const [w, h] = UK[IDB[i]]; return `<svg class="bl" width="${w * z}" height="${h * z}" aria-hidden="true"><use href="#${IDB[i]}"/></svg>`; };
const papan = (d, L = [150, 150, 150, 170]) => `<div class="pb">${d.map((x, j) => { const i = 4 - d.length + j; return `<div class="tg" style="width:${L[i]}px"><h3 class="${KLS[i]}">${TMP[i]}</h3><div class="bi">${typeof x === 'number' ? bl(i).repeat(x) : x}</div><div class="n ${KLS[i]}">${typeof x === 'number' ? x : ''}</div></div>`; }).join('')}</div>`;
/* cerita berpetak: [[jawapan]] diisi mengikut turutan */
function isiCerita(atas, teks, pilihan, tamat) {
  P.querySelectorAll(':scope>:not(.tj)').forEach(e => e.remove());
  papar(`<div class="hasil">${atas}</div>`); const J = [];
  papar(`<div class="cr">${teks.replace(/\[\[(.+?)\]\]/g, (_, v) => { J.push(v); return '<span class="lb kos">?</span>'; })}</div>`);
  const L = [...P.querySelectorAll('.cr .kos')]; let j = 0; L[0].classList.add('kini');
  const w = papar(`<div class="baris">${kocok(pilihan).map(p => `<button type="button" class="kad kata" data-v="${p}">${p}</button>`).join('')}</div>`);
  w.querySelectorAll('button').forEach(b => b.onclick = () => { if (j >= J.length) return; if (b.dataset.v !== J[j]) { goyang(b); return silap(); } L[j].className = 'lb muncul'; L[j].textContent = J[j]; b.style.visibility = 'hidden'; b.disabled = true; if (++j < J.length) { L[j].classList.add('kini'); betul(); } else { w.remove(); tamat(); } });
}
/* rajah bar */
function bar(bhg, bawah, atas = '') {
  const j = bhg.reduce((a, b) => a + b[0], 0), S0 = bhg.map(b => Math.max(b[0] / j, .17)), W = 500 / S0.reduce((a, b) => a + b); let x = 10, u = 0;
  const ank = (a, b, y) => `<path d="M${a + 4} ${y}H${b - 4}M${a + 13} ${y - 7}l-9 7 9 7M${b - 13} ${y - 7}l9 7-9 7" stroke="#E0325C" stroke-width="3" fill="none"/>`;
  return `<svg class="gbr" width="520" height="${atas ? 176 : 146}" viewBox="0 ${atas ? -30 : 0} 520 ${atas ? 176 : 146}" role="img" aria-label="Rajah bar">${atas ? `<text x="260" y="-8" text-anchor="middle" font-size="25" fill="#23304A">${atas}</text>` : ''}${bhg.map(([v, t, w]) => { const l = W * S0[u++], s = `<text x="${x + l / 2}" y="24" text-anchor="middle" font-size="24" fill="#23304A">${t}</text>${ank(x, x + l, 38)}<rect x="${x}" y="50" width="${l}" height="46" fill="${w}" stroke="#23304A" stroke-width="3"/>`; x += l; return s; }).join('')}${ank(10, x, 110)}<text x="${(10 + x) / 2}" y="140" text-anchor="middle" font-size="25" fill="#23304A">${bawah}</text></svg>`;
}
/* selesaikan masalah: situasi, diberi, dicari, rajah, kira, jawapan */
function masalah({ gbr, cerita, diberi, dicari, rajah, L, ayat: ay, jawab, semak }) {
  const K = h => () => P.querySelector('.df').insertAdjacentHTML('beforeend', h);
  belajar([() => papar(`<div class="kad kata muncul" style="display:flex;gap:26px;align-items:center;font-size:34px;max-width:1060px">${gbr}<span>${cerita}</span></div>`),
    () => { P.lastElementChild.remove(); papar('<div class="kerja" style="align-items:flex-start"><div class="df"></div></div>'); K(`<div><em>Diberi</em><span>${diberi}</span></div>`)(); cakap('Apa yang diberi?'); },
    () => { K(`<div><em>Dicari</em><span>${dicari}</span></div>`)(); cakap('Apa yang dicari?'); },
    () => { K(`<div style="display:block">${rajah}</div>`)(); cakap('Lukis gambar rajah.'); },
    () => { P.querySelector('.kerja').insertAdjacentHTML('beforeend', L.map(l => l.html).join(ANAK)); L.slice(1).forEach(l => l.sorok()); cakap(`${ay} = ?`); },
    ...L.map((l, i) => () => { if (i) l.buka(); semua(l); cakap(`Jawapan ${jwp(l)}.`); }),
    () => { K(`<div style="background:#FFF3B0">${jawab}</div>`)(); cakap(semak); }]);
}
/* ---------- lukisan dan pembantu bab ---------- */
const an = h => `<span class="an">${h}</span>`, MR = '#C4006E', DK = '#23304A';
const svg = (w, h, d, s = 1, l = '') => `<svg width="${w * s}" height="${h * s}" viewBox="0 0 ${w} ${h}" style="flex:none" ${l ? `role="img" aria-label="${l}"` : 'aria-hidden="true"'}>${d}</svg>`;
const tx = (x, y, t, z = 28, w = DK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" style="font-family:Nunito,system-ui;font-weight:900;fill:${w}">${t}</text>`;
// garis nombor dengan ruang tambahan di atas
const gris = (g, isi, y = -50, h = 200, w = 920) => g.svg(isi).replace('viewBox="0 0 900 150"', `viewBox="-30 ${y} 960 ${h}"`).replace('class="garis"', `class="garis" style="width:${w}px"`);
const pin = (x, t, w, y = 20) => `<path d="M${x} 78V${y + 10}" stroke="${w}" stroke-width="4"/>${tx(x, y, t, 27, w)}<circle cx="${x}" cy="90" r="11" fill="${w}" stroke="#fff" stroke-width="3"/>`;
// soalan dengan rajah di kiri. Q: [[teks, jawapan, pilihan, petunjuk, rajah kiri]]
function soalSisi(Q) {
  let q = 0; const ini = kini, w = papar('<div class="ss"><div class="sk"></div><div class="sn"></div></div>'), n = w.lastElementChild;
  const tanya = () => { const [t, j, p, tip, k] = Q[q]; if (k) w.firstElementChild.innerHTML = k; let kunci = false; n.innerHTML = `<div class="tny" style="font-size:38px">${t}</div>${p.map(x => `<button type="button" class="kad" style="font-size:36px" data-v="${x}">${x}</button>`).join('')}`;
    n.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (kunci) return; if (b.dataset.v !== j) { goyang(b); return silap(tip); } kunci = true; b.classList.add('ok'); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, 1300); } }); };
  tanya();
}
// kelaskan kad satu demi satu ke dalam dua kotak
function kelas(K, [a, b], tip, tamat) {
  let q = 0; const k = papar('<div class="lb" style="font-size:52px;min-width:230px"></div>'); papar(`<div class="baris" style="gap:40px;align-items:stretch">${[a, b].map((t, i) => `<button type="button" class="kad kb" style="background:${i ? '#E3CCFF' : '#FFE3B0'}"><div style="font-size:32px">${t}</div><div class="baris"></div></button>`).join('')}</div>`);
  const l = () => k.textContent = f(K[q]); l();
  klik('.kb', (b, i) => { if (q >= K.length) return; if (i !== K[q] % 2) { goyang(k); return silap(tip); } b.querySelector('.baris').insertAdjacentHTML('beforeend', `<span class="lb muncul">${f(K[q])}</span>`); ton(520 + q * 40); if (++q === K.length) { k.remove(); siap(tamat); } else { l(); betul(); } });
}
// kiraan anu baris demi baris
function Baris(B, teks) { const id = 'br' + ++_id; return { html: `<div class="gr" id="${id}"></div>`, ev: B, hasil: 0, teks, sorok() {}, buka() {}, buat(e) { document.getElementById(id).insertAdjacentHTML('beforeend', `<div class="${e === B[B.length - 1] ? 'hs' : ''}">${e}</div>`); } }; }
const anu = (kecil, B, L, semak) => [() => papar(`<div class="kerja" style="gap:40px"><div class="awn2" id="aw"><small>guna nombor kecil</small></div>${B.html}<div id="lz0"></div></div>`) && B.buat(B.ev[0]), () => { $('#aw').insertAdjacentHTML('beforeend', `<span class="muncul">${kecil[0]}</span>`); cakap('Nombor kecil, lebih mudah.'); }, () => { $('#aw').insertAdjacentHTML('beforeend', `<span class="muncul">${kecil[1]}</span>`); cakap('Nampak caranya?'); }, () => { B.buat(B.ev[1]); cakap('Guna cara yang sama.'); }, () => { $('#lz0').innerHTML = L.html; semua(L); B.buat(B.ev[2]); cakap('Kira.'); }, () => { papar(H(semak)); cakap('Masukkan jawapan untuk semak.'); }];
/* darab kekisi: digit a di atas, digit b di kanan */
function Kekisi(a, b, S = 92) {
  const A1 = [...String(a)].map(Number), B1 = [...String(b)].map(Number), n = A1.length, m = B1.length, X = i => 70 + i * S, Y = j => 66 + j * S, id = 'kk' + ++_id, jm = Array(n + m).fill(0);
  B1.forEach((y, j) => A1.forEach((x, i) => { const p = x * y, u = (n - 1 - i) + (m - 1 - j); jm[u] += p % 10; jm[u + 1] += Math.floor(p / 10); }));
  let bw = 0; const dg = jm.map(v => { v += bw; bw = Math.floor(v / 10); return v % 10; });
  const W = X(n + 1) + 6, T = Y(m) + 60, t = (x, y, v, w, z) => `<g class="muncul">${tx(x, y, v, z, w)}</g>`, isi = h => document.querySelector(`#${id}`).insertAdjacentHTML('beforeend', h);
  const html = `<svg id="${id}" width="${W}" height="${T}" viewBox="0 0 ${W} ${T}" style="background:#fff;border-radius:22px" role="img" aria-label="Kekisi ${f(a)} darab ${f(b)}">${A1.map((d, i) => `<rect x="${X(i)}" y="10" width="${S}" height="56" fill="#FFF3B0" stroke="${DK}" stroke-width="3"/>${tx(X(i) + S / 2, 52, d, 40)}`).join('')}<rect x="${X(n)}" y="10" width="64" height="56" fill="#FFF3B0" stroke="${DK}" stroke-width="3"/>${tx(X(n) + 32, 52, '×', 40)}${B1.map((d, j) => `<rect x="${X(n)}" y="${Y(j)}" width="64" height="${S}" fill="#FFF3B0" stroke="${DK}" stroke-width="3"/>${tx(X(n) + 32, Y(j) + S / 2 + 14, d, 40)}${A1.map((_, i) => `<rect x="${X(i)}" y="${Y(j)}" width="${S}" height="${S}" fill="#fff" stroke="${DK}" stroke-width="3"/><path d="M${X(i) + S} ${Y(j)}L${X(i) - (i ? 0 : 20)} ${Y(j) + S + (i ? 0 : 20)}" stroke="${DK}" stroke-width="3"/>`).join('')}`).join('')}${A1.map((_, i) => `<path d="M${X(i)} ${Y(m)}l-16 16" stroke="${DK}" stroke-width="3"/>`).join('')}</svg>`;
  return { html, hasil: a * b, digit: dg, baris(j) { isi(A1.map((x, i) => { const p = x * B1[j]; return t(X(i) + 25, Y(j) + 40, Math.floor(p / 10), DK, 34) + t(X(i) + S - 24, Y(j) + S - 14, p % 10, DK, 34); }).join('')); },
    jumlah() { isi(dg.map((v, u) => u < n ? t(X(n - 1 - u) + 24, Y(m) + 46, v, MR, 44) : t(34, Y(m - 1 - (u - n)) + S - 6, v, MR, 44)).join('')); } };
}
const MANIK = ['#E0485A', '#2F80D0', '#35A05A', '#FFC21A', '#8E5BD0', '#F07A2A'];
// balang manik: k = pecahan ketinggian isi
let _pt = 0;
const balang = (k, lb, { s = 1, air = 0 } = {}) => { const id = 'pt' + ++_pt, t = 208 - 168 * k; return `<div style="display:grid;justify-items:center;gap:8px"><svg width="${150 * s}" height="${222 * s}" viewBox="0 0 150 222" role="img" aria-label="Balang ${lb}"><defs><pattern id="${id}" width="36" height="24" patternUnits="userSpaceOnUse">${MANIK.map((w, i) => `<circle cx="${6 + i % 3 * 12}" cy="${6 + Math.floor(i / 3) * 12}" r="6" fill="${w}"/>`).join('')}</pattern></defs><rect x="26" y="4" width="98" height="24" rx="7" fill="#F2A23A"/><rect x="10" y="28" width="130" height="188" rx="22" fill="#ffffffd0" stroke="#7FB6D9" stroke-width="5"/><path d="M14 ${t}H136V196q0 16-16 16H30q-16 0-16-16z" fill="${air ? '#5AB4F0' : `url(#${id})`}"/></svg><span class="lb" style="min-width:130px;font-size:30px;min-height:52px">${lb}</span></div>`; };
const BUKU1 = (w, n) => `<button type="button" class="kad bk1" data-v="${n}" style="padding:12px 14px;display:grid;justify-items:center;gap:6px;font-size:34px">${svg(76, 92, `<rect x="4" y="4" width="68" height="84" rx="6" fill="${w}"/><path d="M14 4v84" stroke="#fff" stroke-width="4"/><path d="M26 26h34M26 40h34" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="43" cy="66" r="11" fill="#FFE27A"/>`)}<span>${f(n)}</span></button>`;
const TART = `<svg width="44" height="36" viewBox="0 0 44 36" aria-hidden="true"><path d="M4 14h36l-6 18H10z" fill="#D9A066" stroke="#8A5A2B" stroke-width="2.5"/><ellipse cx="22" cy="14" rx="19" ry="9" fill="#FFD23F" stroke="#8A5A2B" stroke-width="2.5"/></svg>`;
const BAKAU = svg(110, 120, '<path d="M0 104h110v16H0z" fill="#7CC5E8"/><path d="M55 40v44M55 66 30 108M55 70l26 38M55 78 44 110M55 80l12 30" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round" fill="none"/><g fill="#3FA02F"><ellipse cx="55" cy="24" rx="16" ry="22"/><ellipse cx="32" cy="38" rx="20" ry="13"/><ellipse cx="78" cy="38" rx="20" ry="13"/></g>');
const KUASA2 = svg(110, 90, `<rect x="8" y="16" width="94" height="58" rx="12" fill="#2F86DE" stroke="${DK}" stroke-width="4"/><path d="M58 24 42 48h13l-5 18 18-25H55z" fill="#FFE27A"/><rect x="98" y="36" width="8" height="18" fill="${DK}"/>`);
const AYAM = svg(110, 100, '<path d="M18 50Q10 30 26 26q10 20 34 18l8-14q10-10 20 0l2 12q4 40-34 40-34 0-38-32z" fill="#fff" stroke="#23304A" stroke-width="3.5"/><path d="M70 28q-2-12 6-12 4-6 8 0 8 0 6 12z" fill="#E0485A"/><path d="m90 38 12 5-12 5z" fill="#F2A23A"/><circle cx="80" cy="36" r="3.5" fill="#23304A"/><path d="M50 82v12M62 82v12" stroke="#F2A23A" stroke-width="5"/>');
const BISKUT = svg(100, 100, '<circle cx="50" cy="50" r="42" fill="#E3A857" stroke="#A86B25" stroke-width="4"/><g fill="#6B3F1A"><circle cx="34" cy="36" r="6"/><circle cx="60" cy="30" r="6"/><circle cx="68" cy="56" r="6"/><circle cx="42" cy="64" r="6"/><circle cx="26" cy="56" r="5"/></g>');
const KOTAK = `<svg width="84" height="74" viewBox="0 0 84 74" aria-hidden="true"><path d="M8 24h68v44H8z" fill="#D9A066"/><path d="M8 24 18 8h48l10 16z" fill="#B97A3C"/><path d="M36 8h12v28H36z" fill="#FFE9B8"/></svg>`;
const TB = n => [...String(n)].map((x, i, r) => [+x, 6 - r.length + i]);
/* ==================== SLAID ==================== */
const A = {
/* ---------- 1 Nombor hingga 100 000 ---------- */
aSebut: { tj: 'Sebut Nombor', sp: '1.1.1', hlm: 1, c: 'Berapa manik pada setiap tiang?', m() {
  const D = [1, 3, 7, 0, 1], C = ['#8E5BD0', '#E0485A', '#2F80D0', '#35A05A', '#E8842A'], x = i => 80 + i * 130, sel = (i, h, c = '') => `<span class="lb ${KLSB[i + 1]} ${c}" style="width:124px;min-width:0;font-size:46px">${h}</span>`;
  const abk = svg(680, 236, `<rect x="10" y="196" width="660" height="34" rx="10" fill="#D9A066"/>${D.map((n, i) => `<path d="M${x(i)} 20v176" stroke="#8A5A2B" stroke-width="6" stroke-linecap="round"/>${Array.from({ length: n }, (_, k) => `<ellipse cx="${x(i)}" cy="${184 - k * 24}" rx="32" ry="12" fill="${C[i]}" stroke="#fff" stroke-width="2"/>`).join('')}`).join('')}<path d="M275 8v222" stroke="${MR}" stroke-width="4" stroke-dasharray="10 8"/>`, 1, 'Abakus 1, 3, 7, 0, 1');
  belajar([() => papar(`<div style="display:grid;gap:8px;justify-items:center">${abk}<div style="display:flex;gap:6px;width:680px;padding-left:18px" id="dd"></div></div>`), () => { $('#dd').innerHTML = D.map((n, i) => sel(i, n, 'muncul')).join(''); cakap('1 puluh ribu, 3 ribu, 7 ratus, 1 sa.'); },
    () => { P.lastElementChild.insertAdjacentHTML('beforeend', `<div style="display:flex;gap:6px;width:680px;padding-left:18px" id="kk"><span class="lb muncul" style="width:254px;font-size:31px;background:#FFE0EA">tiga belas ribu</span></div>`); cakap('Sebut kumpulan ribu dahulu.'); }, () => { $('#kk').insertAdjacentHTML('beforeend', '<span class="lb muncul" style="width:384px;font-size:31px;background:#DDF3C9">tujuh ratus satu</span>'); cakap('Kemudian tiga digit seterusnya.'); }]);
} },
aBetul: { tj: 'Siapa Betul?', sp: '1.1.1', hlm: 2, c: 'Baca kumpulan ribu dahulu.', m() {
  let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:26px"></div>'), Q = [[20004, 'dua ribu empat', 'Digit 2 di tempat puluh ribu.'], [14906, 'empat belas ribu sembilan puluh enam', 'Digit 9 di tempat ratus.']];
  const l = () => { const [n, s, tip] = Q[q], j = kataB(n); let k = false; w.innerHTML = `${B(warnaB(n))}<div class="baris" style="gap:30px">${[s, j].map(t => `<button type="button" class="kad kata" data-v="${t}" style="width:400px;min-height:130px;font-size:34px">${t}</button>`).join('')}</div>`;
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (k) return; if (b.dataset.v !== j) { goyang(b); return silap(tip); } k = true; b.classList.add('ok'); if (++q === Q.length) siap('Sebut bersama-sama!'); else { betul(); setTimeout(() => { if (kini === ini) { l(); cakap('Yang ini pula?'); } }, 1800); } }); }; l();
} },
aPadan: { tj: 'Padankan', sp: '1.1.1', hlm: 3, c: 'Tekan angka, kemudian perkataan.', m() {
  const N = [73863, 80309, 15006, 28050]; let a = null, j = 0;
  papar(`<div class="baris">${N.map(n => `<button type="button" class="kad a" data-n="${n}">${f(n)}</button>`).join('')}</div>`);
  papar(`<div class="baris" style="gap:14px 20px">${kocok(N).map(n => `<button type="button" class="kad kata b" data-n="${n}" style="width:520px;min-height:92px">${kataB(n)}</button>`).join('')}</div>`);
  klik('.a', b => { P.querySelectorAll('.a').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); });
  klik('.b', b => { if (!a) return cakap('Pilih angka dahulu.'); if (a.dataset.n !== b.dataset.n) { goyang(b); return silap(); } [a, b].forEach(x => { x.classList.remove('pilih'); x.classList.add('ok'); x.disabled = true; }); a = null; ++j === 4 ? siap() : betul(); });
} },
aTulis: { tj: 'Tulis dalam Angka', sp: '1.1.1', hlm: 63, c: '', m() {
  const Q = [35016, 40062, 100000]; let q = 0, s = '', k = false; const ini = kini, w = papar('<div class="kerja" style="gap:60px"><div class="cuba" style="gap:30px;width:560px"><div class="kad kata" id="pk" style="font-size:38px;width:100%;min-height:130px;display:grid;place-items:center"></div><div class="lb" id="jw" style="width:420px;min-height:110px;font-size:76px"></div></div></div>');
  w.insertAdjacentHTML('beforeend', `<div class="pdk">${[7, 8, 9, 4, 5, 6, 1, 2, 3, 0].map(x => `<button type="button" class="kad" data-v="${x}">${x}</button>`).join('')}<button type="button" class="kad lbr" data-v="padam">Padam</button></div>`);
  const l = () => { $('#jw').innerHTML = s ? `<span class="nw">${f(s)}</span>` : '<span style="opacity:.3">?</span>'; }, mula = () => { s = ''; k = false; $('#pk').textContent = kataB(Q[q]); $('#jw').style.background = '#fff'; l(); cakap('Tulis nombor ini dalam angka.'); }; mula();
  klik('.pdk .kad', b => { if (k) return; const v = b.dataset.v; if (v === 'padam') { s = s.slice(0, -1); return l(); } if (!s && v === '0') return; s += v; ton(460 + s.length * 40); l(); const J = String(Q[q]); if (s.length < J.length) return;
    if (s !== J) { k = true; silap('Tempat kosong ditulis 0.'); setTimeout(() => { if (kini === ini) { k = false; s = ''; l(); } }, 1000); return; } k = true; $('#jw').style.background = '#C9F2C2'; $('#jw').innerHTML = `<span class="nw">${warnaB(Q[q])}</span>`; if (++q === Q.length) siap('100 000: enam digit!'); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 1600); } });
} },
aNilai: { tj: 'Nilai Tempat dan Nilai Digit', sp: '1.1.2', hlm: 4, c: '62 307 tiket terjual. Tekan setiap digit.', m() {
  const D = TB(62307), b = new Set(), nl = D.map(([x, i]) => x * 10 ** (5 - i));
  papar(`<div class="baris">${D.map(([x, i]) => `<button type="button" class="dg ${KLSB[i]}" style="width:176px"><b>${x}</b><span></span></button>`).join('')}</div>`);
  klik('.dg', (k, i) => { const [x, t] = D[i]; k.querySelector('span').innerHTML = `${TMPB[t]}<br>${f(nl[i])}`; k.style.background = '#FFF3B0'; b.add(i); ton(500 + i * 70); cakap(`Digit ${x}: nilai tempat ${TMPB[t]}, nilai digit ${f(nl[i])}.`); if (b.size === 5 && !P.querySelector('.hasil')) { papar(H('Nilai tempat: di mana. Nilai digit: berapa.')); siap(P.parentNode.querySelector('#cakap').innerHTML); } });
} },
aCerakin: { tj: 'Cerakin 62 307', sp: '1.1.2', hlm: 4, c: 'Cerakin ikut nilai tempat.', m() {
  papar(`<div class="besar" style="font-size:76px">${warnaB(62307)}</div>`); const W = () => P.querySelectorAll('.lb').forEach((l, i) => l.classList.add(KLSB[1 + i % 5]));
  isi({ barisan: [{ k: '6 puluh ribu' }, '2 ribu', { k: '3 ratus' }, '0 puluh', '7 sa'], pilihan: ['6 puluh ribu', '6 ribu', '3 ratus', '3 puluh'], antara: '+', petak: x => `<span class="nw" style="font-size:30px">${x}</span>`, tamat() {
    betul('Sekarang ikut nilai digit!'); isi({ barisan: ['60 000', { k: '2 000' }, { k: '300' }, '0', '7'], pilihan: ['2 000', '20 000', '300', '30'], antara: '+', petak: x => `<span class="nw">${x}</span>`, tamat: () => { W(); siap('0 boleh diabaikan: 60 000 + 2 000 + 300 + 7'); } }); W(); } }); W();
} },
aKod: { tj: 'Kod Rahsia', sp: '1.1.2', hlm: 5, c: '', m() {
  const K = [['Nilai tempat digit 3 ialah ribu.', 3, 1], ['Nilai digit 8 ialah 80 000.', 8, 0], ['Digit 9 berada di antara dua sifar.', 9, 3]]; let q = 0; const s = ['', '', '', '', ''];
  papar('<div class="kad kata" id="pk" style="font-size:36px"></div>'); papar(`<div class="kerja" style="background:#5B6680;border-radius:30px;padding:26px 34px;gap:16px">${svg(90, 110, '<path d="M22 50V34q0-24 23-24t23 24v16" stroke="#C9D6E6" stroke-width="11" fill="none"/><rect x="8" y="48" width="74" height="56" rx="12" fill="#FFC21A"/><circle cx="45" cy="72" r="9" fill="#23304A"/><path d="M45 74v16" stroke="#23304A" stroke-width="7"/>')}${s.map((_, i) => `<button type="button" class="kad kd5" data-i="${i}" aria-label="Petak ${TMPB[i + 1]}">?</button>`).join('')}</div>`);
  const l = () => { P.querySelectorAll('.kd5').forEach((b, i) => { b.textContent = s[i] === '' ? '?' : s[i]; b.style.background = s[i] === '' ? '' : '#C9F2C2'; }); }, t = () => { $('#pk').textContent = K[q][0]; cakap(`Tekan petak untuk digit ${K[q][1]}.`); }; t();
  klik('.kd5', (b, i) => { if (q > 2) return; if (i !== K[q][2]) { goyang(b); return silap('Bukan di situ. Baca semula.'); } s[i] = K[q][1]; if (q === 2) s[2] = s[4] = 0; l(); if (++q === 3) { $('#pk').outerHTML = H('Kod rahsia: 83 090'); siap(Besar1(kataB(83090)) + '.'); } else { betul(); t(); } });
} },
cNilai: { tj: 'Cuba Ini', sp: '1.1.2', hlm: 5, c: 'Pilih jawapan.', m() { soal([[`${f(92615)}: nilai tempat 9?`, 'puluh ribu', ['ribu', 'puluh ribu', 'ratus'], 'Digit pertama daripada lima digit.'], [`${f(14087)}: nilai digit 8?`, '80', ['8', '80', '800'], '8 di tempat puluh.'], [`${f(45009)}: nilai digit 5?`, '5 000', ['500', '5 000', '50 000'], '5 di tempat ribu.'], ['11 568 = 10 000 + 1 000 + ? + 60 + 8', '500', ['5', '50', '500'], 'Digit mana belum ditulis?'], ['300 + 5 000 + 90 000 + 4 = ?', '95 304', ['95 304', '95 340', '93 504'], 'Susun dari nilai paling besar.']]); } },
ingat1: { tj: 'Ingat!', sp: '1.1.1', hlm: 1, c: 'Salin dalam buku.', m() { ingat([`<span>${warnaB(13701)}</span> <span>tiga belas ribu tujuh ratus satu</span>`, `<span><mark>Nilai tempat</mark> 6 dalam 62 307: <span class="pr">puluh ribu</span></span>`, `<span><mark>Nilai digit</mark> 6 dalam 62 307: <span class="pr">60 000</span></span>`, '<span>62 307 = 60 000 + 2 000 + 300 + 7</span>']); } },
/* ---------- 2 Banding, susun, genap dan ganjil ---------- */
bBanding: { tj: 'Banding Nombor', sp: '1.1.2', hlm: 6, c: '', m() {
  const Q = [[75141, 69711, 1, 'lebih besar'], [13719, 14419, 0, 'lebih kecil']]; let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:12px"></div>');
  const mula = () => { const [a, b, besar, t] = Q[q], X = TB(a), Y = TB(b), beza = X.findIndex((x, i) => x[0] !== Y[i][0]); let j = 0, tamat = false;
    w.innerHTML = `<table style="border-spacing:6px"><tr>${X.map(([, i]) => `<th class="${KLSB[i]}" style="font-size:24px">${TMPB[i]}</th>`).join('')}</tr>${[X, Y].map(R => `<tr>${R.map(([x], i) => `<td><button type="button" class="tutup" data-i="${i}" style="width:136px;font-size:58px" aria-label="Buka ${TMPB[i + 1]}">${x}</button></td>`).join('')}</tr>`).join('')}</table><div id="bw"></div>`; cakap(q ? 'Yang ini pula. Mula dari puluh ribu.' : 'Tekan puluh ribu dahulu.');
    klik('td button', x => { const i = +x.dataset.i; if (j > beza || i < j) return; if (i !== j) { goyang(x); return silap(`Sekarang ${TMPB[j + 1]}.`); } P.querySelectorAll(`td button[data-i="${i}"]`).forEach(e => e.className = 'aktif ' + KLSB[i + 1]); j++; ton(560); if (i < beza) return cakap(`${Besar1(TMPB[i + 1])} sama. Tekan ${TMPB[i + 2]}.`);
      P.querySelectorAll('.tutup').forEach(e => e.className = ''); cakap(`${X[i][0]} ${TMPB[i + 1]} dan ${Y[i][0]} ${TMPB[i + 1]}. Mana ${t}?`); $('#bw').innerHTML = `<div class="baris">${[a, b].map(v => `<button type="button" class="kad q" data-v="${v}" style="padding:8px 26px">${f(v)}</button>`).join('')}</div>`;
      const jw = besar ? Math.max(a, b) : Math.min(a, b); klik('.q', k => { if (tamat) return; if (+k.dataset.v !== jw) { goyang(k); return silap(`Lihat ${TMPB[beza + 1]}.`); } tamat = true; $('#bw').innerHTML = H(`${f(jw)} ${besar ? 'lebih' : 'kurang'} daripada ${f(a + b - jw)}`); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 2000); } }); }); };
  mula();
} },
bSusun: { tj: 'Susun Nombor', sp: '1.1.2', hlm: 6, c: 'Menaik: tekan yang paling kecil dahulu.', m() {
  const S = [[24712, 1105, 75141, 69711], [15367, 13719, 15202, 14419]]; let q = 0; const ini = kini;
  const mula = () => { P.querySelectorAll(':scope>:not(.tj)').forEach(e => e.remove()); const N = S[q], naik = !q, u = [...N].sort((a, b) => naik ? a - b : b - a); let j = 0;
    papar('<div class="tangga"></div>'); papar(`<div class="baris">${N.map(n => `<button type="button" class="kad" data-n="${n}">${f(n)}</button>`).join('')}</div>`);
    klik('.kad', b => { if (+b.dataset.n !== u[j]) { goyang(b); return silap(naik ? 'Cari yang lebih kecil!' : 'Cari yang lebih besar!'); } P.querySelector('.tangga').insertAdjacentHTML('beforeend', `<div class="muncul" style="width:170px;height:${40 + (naik ? j + 1 : 4 - j) * 15}%">${f(u[j])}</div>`); b.style.visibility = 'hidden'; b.disabled = true; ton(480 + (naik ? j : 3 - j) * 90);
      if (++j === 4) { P.lastElementChild.remove(); papar(H(`Tertib ${naik ? 'menaik' : 'menurun'}`)); if (naik) { betul(); q = 1; setTimeout(() => { if (kini === ini) { mula(); cakap('Menurun: tekan yang paling besar dahulu.'); } }, 1900); } else siap(); } }); };
  mula();
} },
bK: { tj: 'Berapakah K?', sp: '1.1.2', hlm: 8, c: 'Tertib menaik. Tekan nilai K yang mungkin.', m() {
  const g = garis(50000, 60000, 1000, v => v % 5000 === 0); let n = 0;
  papar(`<div class="baris">${['40 298', '52 173', 'K', '59 000'].map(x => `<span class="lb"${x === 'K' ? ' style="background:#FFE27A"' : ''}>${x}</span>`).join('')}</div>`);
  const G = papar('<div style="width:100%;display:flex;justify-content:center"></div>'); let p = ''; const l = () => G.innerHTML = gris(g, `<path d="M${g.x(52173)} 90H${g.x(59000)}" stroke="#FFD23F" stroke-width="16"/>` + pin(g.x(52173), '52 173', DK, 52) + pin(g.x(59000), '59 000', DK, 52) + p, -34, 180); l();
  papar(`<div class="baris">${[52171, 54001, 58145].map(v => `<button type="button" class="kad q" data-v="${v}">${f(v)}</button>`).join('')}</div>`);
  klik('.q', b => { const v = +b.dataset.v; if (b.classList.contains('ok')) return; if (v < 52173) { goyang(b); return silap('Mesti lebih besar daripada 52 173.'); } b.classList.add('ok'); p += pin(g.x(v), f(v), MR, 4); l(); ++n === 2 ? siap('54 001 dan 58 145. Beri nilai lain!') : betul('Betul! Ada lagi.'); });
} },
cBanding: { tj: 'Cuba Ini', sp: '1.1.2', hlm: 8, c: 'Banding dari digit paling kiri.', m() { soal([['Mana lebih kecil?', '42 093', ['42 093', '45 909'], 'Puluh ribu sama. Lihat ribu.'], ['32 084 ? 30 284', 'lebih daripada', ['lebih daripada', 'kurang daripada'], 'Lihat digit ribu.'], ['97 004 ? 97 040', 'kurang daripada', ['lebih daripada', 'kurang daripada'], 'Lihat digit puluh.'], ['Menaik: 59 042, 59 109, ? , 59 114', '59 112', ['59 100', '59 112', '59 120'], 'Antara 59 109 dengan 59 114.'], ['Menaik: 70 061, ? , 70 068, 70 120', '70 065', ['70 065', '70 070', '70 056'], 'Antara 70 061 dengan 70 068.']]); } },
bGenap: { tj: 'Genap atau Ganjil?', sp: '1.2.1', hlm: 9, c: 'Tekan kad untuk bahagi dengan 2.', m() {
  const bl2 = w => `<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="${w}"/><ellipse cx="12" cy="10" rx="5" ry="3.5" fill="#ffffffa0"/></svg>`, N = [13, 18], b = new Set();
  papar(`<div class="kerja" style="gap:30px;align-items:stretch">${N.map(n => `<button type="button" class="kad gg" style="width:560px;padding:16px;display:grid;gap:10px;justify-items:center;align-content:start"><span style="font-size:56px">${n}</span><div class="kerja" style="gap:16px;min-height:216px"><div class="is" style="display:flex;flex-wrap:wrap;gap:6px;width:324px;justify-content:center">${bl2('#2F80D0').repeat(n)}</div><div class="bg"></div></div><div class="hs1" style="min-height:44px;font-size:32px"></div></button>`).join('')}</div>`);
  klik('.gg', (k, i) => { if (b.has(i)) return; b.add(i); const n = N[i], L = Bahagi(n, 2, { t: 190 }); k.querySelector('.is').innerHTML = `<span class="pil">${bl2('#35A05A').repeat(2)}</span>`.repeat(Math.floor(n / 2)) + (n % 2 ? `<span class="pil" style="background:#FFD3D3;border-color:#E0485A">${bl2('#E0485A')}</span>` : ''); k.querySelector('.bg').innerHTML = L.html; semua(L); k.querySelector('.hs1').innerHTML = `<span style="background:#FFF3B0;border-radius:12px;padding:4px 16px">${n % 2 ? 'baki 1: nombor ganjil' : 'tiada baki: nombor genap'}</span>`; ton(560 + i * 90); cakap(n % 2 ? '1 tiada pasangan. Ganjil!' : 'Semua berpasangan. Genap!'); if (b.size === 2) siap(n % 2 ? '1 tiada pasangan. Ganjil!' : 'Semua berpasangan. Genap!'); });
} },
bAkhir: { tj: 'Warnakan Nombor Genap', sp: '1.2.1', hlm: 10, c: 'Tekan semua nombor genap.', m() {
  let n = 0; papar(`<div class="pt20">${Array.from({ length: 20 }, (_, i) => `<button type="button" class="kad" data-v="${i + 1}">${i + 1}</button>`).join('')}</div>`);
  klik('.pt20 .kad', b => { const v = +b.dataset.v; if (b.classList.contains('g')) return; if (v % 2) { goyang(b); return silap(`${v} tidak ada dalam sifir 2.`); } b.classList.add('g'); ton(420 + v * 25); if (++n < 10) return cakap(`${v}: genap.`); P.querySelectorAll('.kad:not(.g)').forEach(x => x.classList.add('j')); papar(`<div class="baris"><div class="hasil" style="background:#FFD98A">Genap berakhir 0, 2, 4, 6, 8</div><div class="hasil" style="background:#E3CCFF">Ganjil berakhir 1, 3, 5, 7, 9</div></div>`); siap('Lihat digit terakhir sahaja.'); });
} },
bKelas: { tj: 'Kelaskan Nombor', sp: '1.2.2', hlm: 10, c: 'Lihat digit terakhir. Tekan kotaknya.', m() { kelas([50204, 16783, 76000, 84316, 64271, 90909], ['nombor genap', 'nombor ganjil'], 'Lihat digit terakhir.', '3 genap, 3 ganjil.'); } },
cGenap: { tj: 'Cuba Ini', sp: '1.2.2', hlm: 10, c: 'Lihat digit terakhir.', m() { soal([['1 295 ialah nombor', 'ganjil', ['genap', 'ganjil'], 'Digit terakhir 5.'], ['Mana nombor genap?', '1 898', ['3 245', '1 898', '1 401'], 'Cari 0, 2, 4, 6 atau 8.'], ['Mana nombor ganjil?', '2 053', ['4 100', '5 012', '2 053'], 'Cari 1, 3, 5, 7 atau 9.'], ['Berapa nombor ganjil dari<br>6 020 hingga 6 030?', '5', ['4', '5', '6'], '6 021, 6 023, 6 025, ...']]); } },
ingat2: { tj: 'Ingat!', sp: '1.1.2', hlm: 6, c: 'Salin dalam buku.', m() { ingat(['<span>Banding dari <span class="pr">puluh ribu</span>, kemudian <span class="r">ribu</span></span>', '<span><mark>Menaik</mark> kecil ke besar</span> <span><mark>Menurun</mark> besar ke kecil</span>', '<span><mark>Genap</mark> berakhir 0, 2, 4, 6, 8</span>', '<span><mark>Ganjil</mark> berakhir 1, 3, 5, 7, 9</span>']); } },
/* ---------- 3 Anggar, bundar dan pola ---------- */
nKolam: { tj: 'Anggar Isi Padu Air', sp: '1.3.1', hlm: 14, c: 'Kolam R ada 4 000 ℓ air.', m() {
  const X = [40, 320, 600], T = [1, 4, 2], N = ['R', 'S', 'T'], U = 56, blk = (i, k, c = '') => `<rect class="muncul ${c}" x="${X[i]}" y="${270 - (k + 1) * U}" width="170" height="${U}" fill="#5AB4F0" stroke="#fff" stroke-width="3"/>${tx(X[i] + 85, 270 - k * U - 18, '4 000 ℓ', 28)}`;
  const V = () => P.querySelector('.kl'), kolam = X.map((x, i) => `<path d="M${x - 8} ${270 - T[i] * U - 14}V270h186V${270 - T[i] * U - 14}" fill="#ffffff90" stroke="${['#E05A9A', '#F07A2A', '#E0485A'][i]}" stroke-width="12" stroke-linejoin="round"/>${tx(x + 85, 312, 'Kolam ' + N[i], 30)}`).join('');
  belajar([() => papar(`<svg class="kl" width="840" height="326" viewBox="0 0 820 320" role="img" aria-label="Kolam R, S dan T">${kolam}${blk(0, 0)}</svg>`), () => { V().insertAdjacentHTML('beforeend', [0, 1, 2, 3].map(k => blk(1, k)).join('')); cakap('Kolam S hampir 4 kali tinggi R.'); }, () => { papar(`<div class="baris" id="hh">${H('S: 4 × 4 000 ℓ = 16 000 ℓ')}</div>`); cakap('Hampir 16 000 ℓ.'); }, () => { V().insertAdjacentHTML('beforeend', [0, 1].map(k => blk(2, k)).join('')); cakap('Kolam T lebih kurang 2 kali R.'); }, () => { $('#hh').insertAdjacentHTML('beforeend', H('T: 2 × 4 000 ℓ = 8 000 ℓ')); cakap('Lebih kurang 8 000 ℓ.'); }]);
} },
nBalang: { tj: 'Anggar Kuantiti', sp: '1.3.1', hlm: 13, c: 'Banding dengan bekas rujukan.', m() {
  const d = (a, b) => `<div class="baris" style="gap:40px;flex-wrap:nowrap;align-items:flex-end">${a}${b}</div>`;
  soalSisi([['Anggaran paling munasabah?', '5 500', ['1 000', '5 500', '10 500'], 'Lebih kurang separuh 11 000.', d(balang(1, '11 000', { s: 1.25 }), balang(.5, '?', { s: 1.25 }))], ['Hampir berapa biji?', '10 005', ['5 500', '10 005', '15 725'], 'Separuh daripada 20 000.', d(balang(1, '20 000', { s: 1.25 }), balang(.5, '?', { s: 1.25 }))], ['Bekas penuh. Berapa liter?', '20 ℓ', ['10 ℓ', '20 ℓ', '40 ℓ'], 'Lebih sedikit daripada 15 ℓ.', d(balang(1, '?', { s: 1.25, air: 1 }), balang(.75, '15 ℓ', { s: 1.25, air: 1 }))]]);
} },
nBundar: { tj: 'Bundar: Garis Nombor', sp: '1.4.1', hlm: 15, c: '', m() {
  const Q = [[12295, 1000, '', ''], [38704, 10000, '', ''], [19500, 1000, '', ' mℓ'], [63988, 10000, 'RM', '']]; let q = 0; const ini = kini;
  const lukis = () => { P.querySelectorAll(':scope>:not(.tj)').forEach(e => e.remove()); const [n, k, u1, u2] = Q[q], a = Math.floor(n / k) * k, z = a + k, j = n - a >= k / 2 ? z : a, t = v => u1 + f(v) + u2, nm = k === 1000 ? 'ribu' : 'puluh ribu', g = garis(a, z, k / 10, () => false);
    papar(`<div class="tny">Bundarkan ${t(n)} kepada ${nm} terdekat</div>`); papar(gris(g, `<path id="ln" d="M${g.x(n)} 60H${g.x(n)}" stroke="${MR}" stroke-width="7" stroke-linecap="round"/>${pin(g.x(n), t(n), MR, 26)}${tx(g.x(a), 140, t(a), 30)}${tx(g.x(z), 140, t(z), 30)}${tx(g.x(a + k / 2), 140, t(a + k / 2), 24, '#55607A')}`, -10, 165));
    papar(`<div class="baris">${[a, z].map(v => `<button type="button" class="kad" data-v="${v}">${t(v)}</button>`).join('')}</div>`); cakap('Lebih hampir kepada yang mana?');
    klik('.kad', b => { if (+b.dataset.v !== j) { goyang(b); return silap(n - a === k / 2 ? 'Di tengah? Pilih yang lebih besar.' : 'Lihat jarak pada garis nombor.'); } $('#ln').setAttribute('d', `M${g.x(n)} 60H${g.x(j)}`); b.parentElement.outerHTML = H(`${t(n)} menjadi ${t(j)}`); const s = n - a === k / 2 ? 'Di tengah: pilih yang lebih besar.' : `Hampir kepada ${t(j)}.`; if (++q === Q.length) siap(s); else { betul(s); setTimeout(() => { if (kini === ini) lukis(); }, 2300); } }); };
  lukis();
} },
nPetua: { tj: 'Bundar: Lihat Digit', sp: '1.4.1', hlm: 15, c: 'Puluh ribu terdekat: lihat digit ribu.', m() {
  const k = (a, w) => `<div style="display:flex;gap:8px">${a.map(x => `<span class="lb" style="min-width:66px;min-height:66px;background:${w}">${x}</span>`).join('')}</div>`, nb = (n, i) => `<div class="besar nw" style="font-size:64px">${[...String(n)].map((d, x) => `<span${x === 1 ? ` style="background:${i ? '#C9F2C2' : '#FFD3D3'};border-radius:14px;padding:0 6px"` : ''}>${d}</span>${x === 1 ? ' ' : ''}`).join('')}</div>`, S = [];
  belajar([() => { papar(`<div class="kerja" style="gap:60px;align-items:flex-start">${['', ''].map(() => '<div class="cuba sj" style="width:430px;gap:16px"></div>').join('')}</div>`); S.push(...P.querySelectorAll('.sj')); S[0].innerHTML = nb(38704, 1); S[1].innerHTML = nb(63988, 0); },
    () => { S[0].insertAdjacentHTML('beforeend', `<div class="muncul">${k([5, 6, 7, 8, 9], '#C9F2C2')}</div><div class="tny muncul" style="font-size:36px">puluh ribu tambah 1</div>`); cakap('Digit ribu 8. Tambah 1.'); }, () => { S[0].insertAdjacentHTML('beforeend', H('38 704 menjadi 40 000')); cakap('Digit lain jadi 0.'); },
    () => { S[1].insertAdjacentHTML('beforeend', `<div class="muncul">${k([0, 1, 2, 3, 4], '#FFD3D3')}</div><div class="tny muncul" style="font-size:36px">puluh ribu kekal</div>`); cakap('Digit ribu 3. Kekal.'); }, () => { S[1].insertAdjacentHTML('beforeend', H('63 988 menjadi 60 000')); cakap('Digit lain jadi 0.'); }]);
} },
nBuku: { tj: 'Buku Mana?', sp: '1.4.1', hlm: 17, c: 'Tekan yang menjadi 50 000.', m() {
  const g = garis(40000, 60000, 1000, v => v % 5000 === 0); let n = 0, p = ''; const G = papar('<div style="width:100%;display:flex;justify-content:center"></div>');
  const l = () => G.innerHTML = gris(g, `<path d="M${g.x(45000)} 90H${g.x(54999)}" stroke="#FFD23F" stroke-width="18"/>` + p, 0, 145); l();
  papar(`<div class="baris">${[[54200, '#2F80D0'], [44900, '#35A05A'], [58600, '#8E5BD0'], [48720, '#E0485A']].map(([v, w]) => BUKU1(w, v)).join('')}</div>`);
  klik('.bk1', b => { const v = +b.dataset.v; if (b.classList.contains('ok')) return; if (v < 45000 || v > 54999) { goyang(b); return silap(`${f(v)} menjadi ${f(Math.round(v / 10000) * 10000)}.`); } b.classList.add('ok'); p += pin(g.x(v), f(v), MR, 36); l(); if (++n === 2) { papar(H('45 000 hingga 54 999 menjadi 50 000')); siap('Puluh ribu terdekat.'); } else betul('Betul! Satu lagi.'); });
} },
cBundar: { tj: 'Cuba Ini', sp: '1.4.1', hlm: 64, c: 'Bundarkan.', m() { const q = (n, t, j, p, tip) => [`${n} → ${t} terdekat`, j, p, tip]; soal([q('43 170', 'puluh ribu', '40 000', ['40 000', '50 000'], 'Lihat digit ribu.'), q('29 003', 'puluh ribu', '30 000', ['20 000', '30 000'], 'Lihat digit ribu.'), q('99 051', 'puluh ribu', '100 000', ['90 000', '100 000'], 'Digit ribu 9. Tambah 1.'), q('RM85 090', 'ribu ringgit', 'RM85 000', ['RM85 000', 'RM86 000'], 'Lihat digit ratus.'), q('46 195', 'ratus', '46 200', ['46 100', '46 200'], 'Lihat digit puluh.')]); } },
nPola: { tj: 'Pola Nombor', sp: '1.5.1', hlm: 11, c: 'Pilih, kemudian Lompat!', m() {
  const C = [[28010, 6, 'enam-enam'], [10017, -7, 'tujuh-tujuh'], [20730, 10000, 'sepuluh ribu-sepuluh ribu'], [88275, -1000, 'seribu-seribu']], T = 4; let c = 0, j = 0;
  papar(`<div class="baris" style="gap:10px">${C.map(([, l, t]) => `<button type="button" class="bt pl">${l > 0 ? 'Menaik' : 'Menurun'} ${t}</button>`).join('')}</div>`); const G = papar('<div style="width:100%;display:flex;justify-content:center"></div>'); papar('<button type="button" class="bt u" id="lp">Lompat!</button>');
  const X = i => 90 + (C[c][1] > 0 ? i : T - i) * 180, tnd = l => (l > 0 ? '+ ' : '− ') + f(Math.abs(l));
  const lukis = () => { P.querySelectorAll('.pl').forEach((b, i) => { b.classList.toggle('on', i === c); b.setAttribute('aria-pressed', i === c); }); const [n, l] = C[c], M = C[c][1] > 0 ? -1 : 1;
    G.innerHTML = `<svg class="garis" viewBox="0 -20 900 205" role="img" aria-label="Garis nombor"><path d="M20 130H880" stroke="${DK}" stroke-width="5" stroke-linecap="round"/>${Array.from({ length: T + 1 }, (_, i) => `<path d="M${X(i)} 118v24" stroke="${DK}" stroke-width="4"/>${i <= j ? tx(X(i), 176, f(n + i * l), 33) : ''}${i && i <= j ? `<path d="M${X(i - 1)} 112Q${(X(i - 1) + X(i)) / 2} 30 ${X(i)} 112" fill="none" stroke="${MR}" stroke-width="5"/>${tx((X(i - 1) + X(i)) / 2, 50, tnd(l), 28, MR)}` : ''}`).join('')}<use href="#katak" x="${X(j) - 36}" y="58" width="72" height="60"/></svg>`; $('#lp').disabled = j === T; };
  klik('.pl', (b, i) => { c = i; j = 0; lukis(); ton(500); cakap(`Mula dari ${f(C[c][0])}.`); });
  $('#lp').onclick = () => { if (j >= T) return; j++; ton(400 + (C[c][1] > 0 ? j : T - j) * 70); lukis(); cakap(`${tnd(C[c][1])} jadi ${f(C[c][0] + j * C[c][1])}.`); if (j === T) siap(`Pola ${C[c][1] > 0 ? 'menaik' : 'menurun'} ${C[c][2]}.`); }; lukis();
} },
nIkan: { tj: 'Lengkapkan Pola', sp: '1.5.2', hlm: 12, c: 'Digit mana yang berubah?', m() {
  isi({ barisan: [15507, 15607, 15707, { k: 15807 }, { k: 15907 }, { k: 16007 }], pilihan: [15807, 15717, 15907, 16007, 16707], petak: f, tamat() { papar(H('Menaik seratus-seratus')); siap('Nombor keenam: 16 007'); } }); P.querySelector('.baris').classList.add('ikan');
} },
cPola: { tj: 'Cuba Ini', sp: '1.5.2', hlm: 64, c: 'Cari beza dahulu.', m() {
  const S = [[[14053, 14060, 14067, { k: 14074 }, { k: 14081 }], [14074, 14077, 14081, 14087]], [[20749, 20740, { k: 20731 }, 20722, { k: 20713 }], [20731, 20730, 20713, 20712]], [[61264, { k: 62264 }, 63264, { k: 64264 }, 65264], [62264, 61364, 64264, 63364]]], T = ['Menaik tujuh-tujuh.', 'Menurun sembilan-sembilan.', 'Menaik seribu-seribu.']; let q = 0;
  const mula = () => isi({ barisan: S[q][0], pilihan: S[q][1], petak: f, tamat() { q++; if (q === 3) siap(T[2]); else { betul(T[q - 1]); mula(); } } }); mula();
} },
ingat3: { tj: 'Ingat!', sp: '1.4.1', hlm: 15, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Anggar</mark> banding dengan set rujukan</span>', '<span><mark>Bundar</mark> 0, 1, 2, 3, 4 kekal</span> <span>5, 6, 7, 8, 9 tambah 1</span>', '<span>38 704 menjadi 40 000 (puluh ribu terdekat)</span>', '<span><mark>Pola</mark> cari beza: 28 010, 28 016, 28 022</span> <span>+ 6</span>']); } },
/* ---------- 4 Tambah dan tolak ---------- */
tLazim: { tj: '18 045 + 7 237', sp: '1.6.1', hlm: 18, c: '18 045 papan selaju, 7 237 papan roda.', m() { const L = Lazim('+', [18045, 7237], { h: 56 }); belajar([ajar(L), ...jalan(L), akhir('18 045 + 7 237 = 25 282')]); } },
tEmpat: { tj: 'Tambah Empat Nombor', sp: '1.6.1', hlm: 19, c: 'Cari penggenap 10 dahulu.', m() {
  const L = Lazim('+', [17806, 4029, 59164, 3860], { h: 48 }), [e0, ...E] = jalan(L), pd = on => [0, 2].forEach(r => { P.querySelector(`.lz [data-r="${r}"][data-c="4"]`).style.cssText = on ? 'background:#FFE27A;border-radius:12px' : ''; });
  belajar([ajar(L), () => { pd(1); kotak('6 + 4 = 10'); cakap('Jadikan 10 dahulu.'); }, () => { pd(0); e0(); }, ...E, () => cakap('Jumlahnya 84 859.')]);
} },
tAnggar: { tj: 'Anggar Jumlah', sp: '1.6.1', hlm: 20, c: 'Bundarkan kepada ribu terdekat.', m() {
  const N = [10569, 11374, 11080, 7020]; papar(`<div class="baris">${N.map((n, i) => `${i ? '<span class="tmb">+</span>' : ''}<span class="lb">${f(n)}</span>`).join('')}</div>`);
  isi({ barisan: N.map(n => ({ k: Math.round(n / 1000) * 1000 })), pilihan: [11000, 11000, 11000, 7000, 10000, 8000], antara: '+', petak: f, tamat() { papar(`<div class="baris">${H('Anggaran: ' + f(N.reduce((a, n) => a + Math.round(n / 1000) * 1000, 0)))}${H('Kiraan sebenar: ' + f(N.reduce((a, b) => a + b)))}</div>`); siap('Hampir sama. Jawapan munasabah!'); } });
} },
cTambah: { tj: 'Cuba Ini', sp: '1.6.1', hlm: 64, c: '', m() { cubaKira([cL('+', [40279, 1620]), cL('+', [18607, 596]), cL('+', [18043, 2645, 972], { h: 50 }), cL('+', [23098, 26902], { cari: 1 })]); } },
oLazim: { tj: '26 467 − 1 295', sp: '1.6.2', hlm: 23, c: 'Tolak ikut nilai tempat. Mula dari sa.', m() { const L = Lazim('−', [26467, 1295], { h: 56 }); belajar([ajar(L), ...jalan(L), akhir('26 467 − 1 295 = 25 172')]); } },
oMana: { tj: 'Kiraan Mana Betul?', sp: '1.6.2', hlm: 23, c: '26 467 − 1 117. Semak nilai tempat.', m() {
  const o = { c: 66, h: 56, kpl: false }, B2 = Lazim('−', [26467, 1117], o), S2 = petak('slh', 5, [{ d: 26467 }, { d: '1117 ', s: '−' }, { d: 15297, g: true }], { m: 1, ...o }); let ok = false;
  papar(`<div class="kerja" style="gap:40px">${[['Kiraan 1', S2], ['Kiraan 2', B2.html.replace('--m:0', '--m:1')]].map(([n, h]) => `<button type="button" class="kad kr"><div style="font-size:32px;margin-bottom:6px">${n}</div>${h}</button>`).join('')}</div>`); semua(B2); P.querySelectorAll('.kr .lz').forEach(z => z.style.borderBottom = 0); [[2, 3], [3, 16]].forEach(([i, v]) => { P.querySelector(`#slh [data-t="${i}"]`).innerHTML = `<span>${v}</span>`; P.querySelector(`#slh [data-r="0"][data-c="${i}"]`).classList.add('x'); });
  klik('.kr', (k, i) => { if (ok) return; if (!i) { goyang(k); return silap('7 sa mesti di bawah 7 sa.'); } ok = true; k.classList.add('ok'); P.querySelectorAll('.kr')[0].style.opacity = .45; papar(H('26 467 − 1 117 = 25 350')); siap('Digit mesti di tempat yang betul.'); });
} },
oSifar: { tj: '60 000 − 7 085', sp: '1.6.2', hlm: 25, c: '0 sa tidak cukup. Tukar dari puluh ribu.', m() { const L = Lazim('−', [60000, 7085], { h: 56 }); belajar([ajar(L), ...jalan(L), () => { P.querySelector('.kpt').insertAdjacentHTML('beforeend', H('60 000 − 7 085 = 52 915')); cakap('Cara 2: 59 999 − 7 084 = 52 915'); }]); } },
oTurut: { tj: '58 669 − 739 − 4 027', sp: '1.6.3', hlm: 25, c: 'Tolak dua nombor dahulu.', m() { const o = { c: 62, h: 54 }, a = Lazim('−', [58669, 739], o), b = Lazim('−', [a.hasil, 4027], o); belajar([...bersambung(a, b), () => { papar(H('58 669 − 739 − 4 027 = 53 903')); cakap('Semak: 739 + 4 027 = 4 766. Tolak sekali.'); }]); } },
cTolak: { tj: 'Cuba Ini', sp: '1.6.3', hlm: 64, c: '', m() { cubaKira([cL('−', [78175, 2155]), cL('−', [93000, 16000]), c2(40000, '−', 12315, '−', 5932), cL('−', [60000, 42310], { cari: 1 })]); } },
ingat4: { tj: 'Ingat!', sp: '1.6.2', hlm: 23, c: 'Salin dalam buku.', m() { ingat(['<span>Susun ikut <mark>nilai tempat</mark> dan mula dari <span class="s">sa</span></span>', '<span><span class="r">10 ribu</span> = <span class="pr">1 puluh ribu</span></span>', '<span>Tidak cukup? <mark>Tukar</mark> dari sebelah kiri</span>', '<span><mark>Semak</mark> anggar, atau tambah semula</span>']); } },
/* ---------- 5 Darab ---------- */
dKuih: { tj: '12 × 10', sp: '1.6.4', hlm: 30, c: '12 peket. 10 keping kuih ros sepeket.', m() {
  let t = 0; const G = papar('<div class="tg" style="padding:20px 30px;min-width:760px;min-height:190px;justify-content:center"></div>'), h = papar(H('12 × 1 puluh = 12 puluh')), b = papar('<button type="button" class="bt u">Kumpul 10 puluh</button>'), p = n => bl(2, 1.6).repeat(n);
  G.innerHTML = `<div style="display:flex;gap:26px">${`<span>${bl(2, 1.6)}</span>`.repeat(12)}</div>`;
  b.onclick = () => { t++; if (t === 1) { G.innerHTML = `<div style="display:flex;gap:40px;align-items:center"><div class="muncul" style="display:flex;gap:6px;border:5px dashed ${MR};border-radius:14px;padding:8px">${p(10)}</div><div style="display:flex;gap:14px">${p(2)}</div></div>`; h.textContent = '12 puluh = 10 puluh + 2 puluh'; b.textContent = 'Tukar'; betul('10 puluh jadi berapa?'); } else { G.innerHTML = `<div style="display:flex;gap:40px;align-items:center"><span class="muncul">${bl(1, 2.2)}</span><div style="display:flex;gap:14px">${p(2)}</div></div>`; h.textContent = '12 × 10 = 100 + 20 = 120'; b.remove(); siap('120 keping kuih ros.'); } };
} },
dSifar: { tj: 'Darab 10, 100, 1 000', sp: '1.6.4', hlm: 32, c: '', m() {
  const Q = [[420, 100], [65, 1000], [6875, 10]]; let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:22px"></div>'), wz = (t, z) => { const s = f(t), k = s.replace(/ /g, '').length; let j = 0; return [...s].map(c => c === ' ' ? ' ' : ++j > k - z ? `<span style="color:${MR}">${c}</span>` : c).join(''); };
  const mula = () => { const [a, b] = Q[q], n = String(b).length - 1; let z = 0, tutup = false; w.innerHTML = `<div class="besar nw" style="font-size:84px">${f(a)} × ${wz(b, n)}</div><div class="besar nw" id="hz" style="font-size:84px;background:#fff;border-radius:26px;padding:12px 40px"></div><div class="baris"><button type="button" class="kad" data-v="0">+ 0</button><button type="button" class="kad" data-v="padam">− 0</button><button type="button" class="bt u" id="sk" style="min-height:80px">Semak</button></div>`;
    const l = () => $('#hz').innerHTML = wz(a * 10 ** z, z); l(); cakap('Berapa sifar perlu ditambah?'); w.querySelectorAll('.kad').forEach(k => k.onclick = () => { if (tutup) return; z = Math.max(0, Math.min(4, z + (k.dataset.v === '0' ? 1 : -1))); ton(480 + z * 70); l(); });
    $('#sk').onclick = () => { if (tutup) return; if (z !== n) { goyang(w.querySelector('.kad')); return silap(`${f(b)} ada berapa sifar?`); } tutup = true; $('#hz').style.background = '#C9F2C2'; const s = `${f(a)} × ${f(b)} = ${f(a * b)}`; if (++q === Q.length) { w.lastElementChild.remove(); siap(s); } else { betul(s); setTimeout(() => { if (kini === ini) mula(); }, 1800); } }; }; mula();
} },
dGanda: { tj: '20 × 34', sp: '1.6.4', hlm: 31, c: '20 bakul. Setiap bakul 34 biji.', m() {
  const k = (t, h, w = '#fff') => `<div class="muncul" style="display:grid;gap:12px;justify-items:center"><div style="background:${w};border-radius:22px;padding:14px;min-height:170px;min-width:200px;display:flex;gap:5px;flex-wrap:wrap;align-items:center;justify-content:center;max-width:330px">${h}</div><span class="lb">${t}</span></div>`, a = t => `<span class="tmb muncul" style="color:${MR};white-space:nowrap">${t} →</span>`, K = () => P.querySelector('.kerja');
  belajar([() => papar(`<div class="kerja" style="gap:18px">${k('34', bl(2, 1.3).repeat(3) + bl(3).repeat(4))}</div>`), () => { papar(H('20 = 10 × 2')); cakap('Darab 10 dahulu, kemudian 2.'); }, () => { K().insertAdjacentHTML('beforeend', a('× 10') + k('340', bl(1).repeat(3) + bl(2).repeat(4))); cakap('34 × 10 = 340'); }, () => { K().insertAdjacentHTML('beforeend', a('× 2') + k('680', bl(1).repeat(6) + bl(2).repeat(8))); cakap('340 × 2 = 680'); }, () => { P.lastElementChild.textContent = '20 × 34 = 680'; cakap('680 biji tembikai susu.'); }]);
} },
dKali: { tj: '4 × 10 395', sp: '1.6.4', hlm: 33, c: 'Darab dari sa hingga puluh ribu.', m() { const L = Lazim('×', [10395, 4], { h: 56 }); belajar([ajar(L), ...jalan(L), akhir('4 × 10 395 = 41 580')]); } },
dPanjang: { tj: '49 × 76', sp: '1.6.4', hlm: 34, c: 'Darab sa, darab puluh, jumlahkan.', m() { const L = DarabP(49, 76, { h: 50, c: 78 }); belajar([ajar(L), ...jalan(L), () => { P.querySelector('.kpt').lastElementChild.classList.add('hasil'); cakap('49 × 76 = 3 724'); }]); } },
dPetak: { tj: 'Cara 2: Cerakin', sp: '1.6.4', hlm: 35, c: '138 × 64. Isi petak kuning.', m() {
  const A1 = [100, 30, 8], B1 = [60, 4], J = B1.flatMap(b => A1.map(a => a * b)), jl = A1.map(a => a * 64); let j = 0;
  papar(`<table class="tb"><tr><th>×</th>${A1.map(a => `<th>${a}</th>`).join('')}</tr>${B1.map((b, r) => `<tr><th>${b}</th>${A1.map(() => '<td class="kos">?</td>').join('')}</tr>`).join('')}<tr class="jm" style="visibility:hidden"><th>Jumlah</th>${jl.map(v => `<td class="j">${f(v)}</td>`).join('')}</tr></table>`);
  const S = [...P.querySelectorAll('.kos')], w = papar(`<div class="baris">${kocok([...J, 600, 180]).map(v => `<button type="button" class="kad kata" data-v="${v}">${f(v)}</button>`).join('')}</div>`), hd = i => `${B1[Math.floor(i / 3)]} × ${A1[i % 3]} = ?`; S[0].classList.add('kini'); 
  w.querySelectorAll('button').forEach(b => b.onclick = () => { if (j > 5) return; if (+b.dataset.v !== J[j]) { goyang(b); return silap(hd(j)); } S[j].className = 'muncul'; S[j].textContent = f(J[j]); b.style.visibility = 'hidden'; if (++j < 6) { S[j].classList.add('kini'); ton(600 + j * 40); cakap(hd(j)); } else { w.remove(); P.querySelector('.jm').style.visibility = ''; papar(H(`${jl.map(f).join(' + ')} = ${f(138 * 64)}`)); siap('138 × 64 = 8 832'); } });
} },
dKekisi: { tj: 'Cara 3: Kekisi', sp: '1.6.4', hlm: 35, c: '39 × 2 094. Anggar dahulu.', m() {
  const K = Kekisi(2094, 39), kd = h => P.querySelector('.kpt').insertAdjacentHTML('beforeend', `<div>${h}</div>`);
  belajar([() => papar(`<div class="kerja" style="gap:40px">${K.html}<div class="kpt" style="min-width:470px"></div></div>`), () => { kd('Anggar: 40 × 2 000 = 80 000'); cakap('39 hampir 40. 2 094 hampir 2 000.'); }, () => { K.baris(0); kd('Darab dengan 3'); cakap('3 × 4 = 12. Tulis 1 dan 2.'); }, () => { K.baris(1); kd('Darab dengan 9'); cakap('9 × 4 = 36. Tulis 3 dan 6.'); }, () => { K.jumlah(); kd('Tambah ikut garis serong'); cakap('Mula dari kanan. Bawa jika lebih 9.'); }, () => { P.querySelector('.kpt').insertAdjacentHTML('beforeend', H(`39 × 2 094 = ${f(K.hasil)}`)); cakap('Hampir 80 000. Jawapan munasabah.'); }]);
} },
dSilap: { tj: 'Cari Kesilapan', sp: '1.6.4', hlm: 34, c: '51 × 28. Tekan baris yang salah.', m() {
  const R = [['1 × 8', 8], ['50 × 8', 40], ['1 × 20', 20], ['50 × 20', 1000]]; let ok = false;
  papar(`<div style="background:#ffffff90;border-radius:24px;padding:12px 16px;display:grid;gap:5px"><div style="font-size:36px;text-align:right;padding-right:20px;line-height:1.15">51<br>× 28</div>${R.map(([a, v], i) => `<button type="button" class="bs" data-i="${i}"><span>${a}</span>${i === 3 ? '+ ' : ''}${f(v)}</button>`).join('')}<div class="bs" id="jl" style="border-top:5px solid ${DK};border-radius:0 0 14px 14px">1 068</div></div>`);
  klik('button.bs', (b, i) => { if (ok) return; if (i !== 1) { goyang(b); return silap(`${R[i][0]} = ${f(R[i][1])}. Betul.`); } ok = true; b.classList.add('ok'); b.innerHTML = '<span>50 × 8</span><span class="x" style="float:none;color:#C4006E;margin-right:20px;font-size:36px">40</span>400'; $('#jl').textContent = f(51 * 28); $('#jl').classList.add('ok'); siap('50 × 8 = 400. Jadi 51 × 28 = 1 428'); });
} },
cDarab: { tj: 'Cuba Ini', sp: '1.6.4', hlm: 64, c: '', m() { const p = (a, b) => ({ a: `${f(a)} × ${b} = ?`, L: () => [DarabP(a, b, { c: 66, h: 46, kpl: false })] }); cubaKira([cL('×', [12082, 7]), p(37, 94), p(709, 65)]); } },
ingat5: { tj: 'Ingat!', sp: '1.6.4', hlm: 32, c: 'Salin dalam buku.', m() { ingat(['<span>420 × 1<span style="color:#C4006E">00</span> = 42 0<span style="color:#C4006E">00</span></span> <span>65 × 1 <span style="color:#C4006E">000</span> = 65 <span style="color:#C4006E">000</span></span>', '<span>Darab <span class="s">sa</span>, darab <span class="p">puluh</span>, jumlahkan</span>', '<span>49 × 76 = 294 + 3 430 = 3 724</span>', '<span><mark>Anggar</mark> dahulu, kemudian kira</span>']); } },
/* ---------- 6 Bahagi ---------- */
gSifar: { tj: 'Bahagi 10, 100, 1 000', sp: '1.6.5', hlm: 37, c: '', m() {
  const Q = [[12400, 10], [59300, 100], [43000, 1000]]; let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:22px"></div>');
  const mula = () => { const [a, b] = Q[q], n = String(b).length - 1; let z = 0, tutup = false; const potong = (v, k) => { const s = f(v), t = s.replace(/ /g, '').length; let j = 0; return [...s].map(c => c === ' ' ? ' ' : ++j > t - k ? `<span class="x" style="color:${MR}">${c}</span>` : c).join(''); };
    const pasang = () => { w.innerHTML = `<div class="besar nw" style="font-size:88px">${potong(a, z)} ÷ ${potong(b, z)}</div><div class="baris"><button type="button" class="kad" data-v="0">Potong 1 sifar</button><button type="button" class="kad" data-v="padam">Undur</button><button type="button" class="bt u" id="sk" style="min-height:80px">Semak</button></div>`; w.querySelectorAll('.kad').forEach(k => { k.style.fontSize = '32px'; k.onclick = () => { if (tutup) return; if (k.dataset.v === '0' && z === n) { goyang(k); return silap('Sifar pembahagi sudah habis.'); } z = Math.max(0, z + (k.dataset.v === '0' ? 1 : -1)); ton(700 - z * 60); pasang(); }; });
      $('#sk').onclick = () => { if (tutup) return; if (z !== n) { goyang(w.querySelector('.kad')); return silap(`${f(b)} ada berapa sifar?`); } tutup = true; w.lastElementChild.remove(); w.insertAdjacentHTML('beforeend', H(`${f(a)} ÷ ${f(b)} = ${f(a / b)}`)); const s = ['Sifar berkurang satu.', 'Sifar berkurang dua.', 'Sifar berkurang tiga.'][q]; if (++q === Q.length) siap(s); else { betul(s); setTimeout(() => { if (kini === ini) mula(); }, 1900); } }; }; pasang(); cakap('Potong sifar sama banyak.'); }; mula();
} },
gLazim: { tj: '30 546 ÷ 6', sp: '1.6.5', hlm: 39, c: '3 puluh ribu tidak cukup. Lihat 30 ribu.', m() { const L = Bahagi(30546, 6); belajar([ajar(L), ...jalan(L), akhir('30 546 ÷ 6 = 5 091')]); } },
gCiku: { tj: '100 ÷ 25', sp: '1.6.5', hlm: 40, c: '100 biji ciku, 25 bekas. Tolak 25.', m() {
  let j = 0; const g = garis(0, 100, 25, () => true), G = papar('<div style="width:100%;display:flex;justify-content:center"></div>'), h = papar(H('100')), b = papar('<button type="button" class="bt u" id="lp">− 25</button>');
  const l = () => { G.innerHTML = gris(g, Array.from({ length: j }, (_, i) => { const a = g.x(100 - 25 * i), z = g.x(75 - 25 * i); return `<path d="M${a} 74Q${(a + z) / 2} -20 ${z} 74" fill="none" stroke="${MR}" stroke-width="5"/>${tx((a + z) / 2, 12, i + 1, 34, MR)}`; }).join('') + `<use href="#katak" x="${g.x(100 - 25 * j) - 36}" y="16" width="72" height="60"/>`, -24, 172); }; l();
  b.onclick = () => { j++; ton(700 - j * 60); l(); h.textContent = '100' + ' − 25'.repeat(j) + ` = ${100 - 25 * j}`; if (j === 4) { b.outerHTML = H('100 ÷ 25 = 4'); siap('4 kali tolak. 4 biji setiap bekas.'); } else cakap(`Tinggal ${100 - 25 * j}.`); };
} },
gDua: { tj: '2 592 ÷ 12', sp: '1.6.5', hlm: 41, c: '2 592 buah buku ke 12 buah sekolah.', m() { const L = Bahagi(2592, 12); belajar([ajar(L), ...jalan(L), akhir('Setiap sekolah: 216 buah')]); } },
gSifir: { tj: '98 070 ÷ 65', sp: '1.6.5', hlm: 42, c: 'Bina sifir 65 daripada sifir 6 dan 5.', m() {
  const L = Bahagi(98070, 65, { t: 408 }), on = v => P.querySelectorAll('.sf tr').forEach((r, i) => r.classList.toggle('on', v && i === v));
  belajar([() => papar(`<div class="kerja" style="gap:70px"><table class="sf"><tr><th></th><th>× 6</th><th>× 5</th><th>× 65</th></tr>${Array.from({ length: 9 }, (_, i) => `<tr><th>${i + 1}</th><td>${(i + 1) * 6}</td><td>${String((i + 1) * 5).padStart(2, '0')}</td><td class="s65" style="color:transparent">${(i + 1) * 65}</td></tr>`).join('')}</table>${L.html}</div>`), () => { P.querySelectorAll('.s65').forEach(e => { e.style.color = MR; }); cakap('6 puluh + 05 = 65. 12 puluh + 10 = 130.'); },
    ...L.ev.map(e => () => { L.buat(e); if (e.j === 'isi') on(e.v); cakap(e.kata); }), () => cakap('98 070 ÷ 65 = 1 508 baki 50')]);
} },
gBaki: { tj: 'Bahagi 62 197', sp: '1.6.5', hlm: 42, c: 'Teka dahulu. Kemudian tekan.', m() {
  const a = '62197', b = new Set(); papar('<div class="besar nw" id="bs" style="font-size:104px;letter-spacing:.06em;margin:18px 0">62 197</div>'); papar(`<div class="baris">${[10, 100, 1000].map(v => `<button type="button" class="kad" data-v="${v}">÷ ${f(v)}</button>`).join('')}</div>`); const h = papar('<div class="hasil" style="visibility:hidden;font-size:44px">62 197</div>');
  klik('.kad', k => { const v = +k.dataset.v, n = String(v).length - 1, q = a.slice(0, 5 - n), r = a.slice(5 - n); P.querySelectorAll('.kad').forEach(x => x.classList.toggle('pilih', x === k)); b.add(v); ton(500 + n * 80); $('#bs').innerHTML = `<span style="background:#C9F2C2;border-radius:18px;padding:0 14px">${f(q)}</span> <span style="background:#FFC4D6;border-radius:18px;padding:0 14px">${r}</span>`; h.style.visibility = ''; h.innerHTML = `62 197 ÷ ${f(v)} = <span style="color:#1B6B2F">${f(q)}</span> baki <span style="color:#A3124B">${+r}</span>`; const s = `${f(v)} ada ${n} sifar. Asingkan ${n} digit.`; cakap(s); if (b.size === 3) siap(s); });
} },
gAnggar: { tj: '89 930 ÷ 29', sp: '1.6.5', hlm: 43, c: 'Anggar dahulu, kemudian kira.', m() {
  const L = Bahagi(89930, 29, { t: 400 }), kd = (h, c) => () => { P.querySelector('.kpt').insertAdjacentHTML('beforeend', h[0] === '<' ? h : `<div>${h}</div>`); cakap(c); };
  belajar([() => papar(`<div class="kerja" style="gap:50px"><div class="kpt" style="min-width:470px"><div>89 930 → 90 000</div></div>${L.html}</div>`), kd('29 → 30', 'Bundarkan 29.'), kd('90 ribu ÷ 30 = 3 ribu', 'Anggaran: 3 000'), ...jalan(L).map((z, i) => () => { const e = L.ev[i]; L.buat(e); cakap(e.kata); }), kd(H('89 930 ÷ 29 = 3 101 baki 1'), 'Hampir 3 000. Jawapan munasabah.')]);
} },
gTeka: { tj: 'Hasil Bahagi Paling Besar', sp: '1.6.5', hlm: 43, c: 'Guna semua digit. Baki mesti 97.', m() {
  let s = [], k = false; const ini = kini; papar(`<div class="baris nw" style="gap:10px;font-size:48px" id="rs"></div>`); papar(`<div class="baris">${[9, 2, 3, 6, 7].map(d => `<button type="button" class="kad kd5" data-v="${d}">${d}</button>`).join('')}<button type="button" class="bt" id="pd" style="min-height:80px">Padam</button></div>`);
  const l = () => { $('#rs').innerHTML = [0, 1, 2, 3, 4].map(i => `<span class="lb${s[i] ? '' : ' kos'}${i === s.length ? ' kini' : ''}" style="min-width:84px;font-size:54px;${i === 1 ? 'margin-right:16px' : ''}">${s[i] || '?'}</span>`).join('') + `<span>÷ 100 = ${s.length === 5 ? `${s.slice(0, 3).join('')} baki ${+s.slice(3).join('')}` : '? baki 97'}</span>`; P.querySelectorAll('.kd5').forEach(b => { const u = s.includes(b.dataset.v); b.disabled = u; b.style.opacity = u ? .3 : ''; }); }; l();
  $('#pd').onclick = () => { if (!k) { s.pop(); l(); } }; klik('.kd5', b => { if (k || s.length > 4) return; s.push(b.dataset.v); ton(480 + s.length * 50); l(); if (s.length < 5) return; const v = s.join(''); if (v === '63297') { k = true; $('#rs').querySelectorAll('.lb').forEach(e => e.style.background = '#C9F2C2'); P.lastElementChild.remove(); papar(H('63 297 ÷ 100 = 632 baki 97')); return siap('632 paling besar!'); } k = true; silap(v.slice(3) === '97' ? 'Ada hasil bahagi yang lebih besar.' : 'Baki 97: dua digit terakhir.'); setTimeout(() => { if (kini === ini) { k = false; s = []; l(); } }, 1800); });
} },
cBahagi: { tj: 'Cuba Ini', sp: '1.6.5', hlm: 65, c: '', m() { cubaKira([cB(75096, 7), cB(920, 23), cB(16470, 54)]); } },
ingat6: { tj: 'Ingat!', sp: '1.6.5', hlm: 37, c: 'Salin dalam buku.', m() { ingat(['<span>Bahagi dari <mark>kiri</mark> ke kanan</span> <span>bahagi, tolak, turunkan</span>', '<span>59 3<span style="color:#C4006E">00</span> ÷ 1<span style="color:#C4006E">00</span> = 593</span>', '<span>62 <mark>197</mark> ÷ 1 000 = 62 baki 197</span>', '<span>Semak: <mark>darab</mark> dan tambah baki</span>']); } },
/* ---------- 7 Operasi bergabung ---------- */
hTisu: { tj: '24 336 + 1 560 − 4 120', sp: '1.7.1', hlm: 28, c: 'Tambah dahulu. Kemudian tolak.', m() { const o = { c: 62, h: 58 }, a = Lazim('+', [24336, 1560], o), b = Lazim('−', [a.hasil, 4120], o); belajar([...bersambung(a, b), () => { papar(H('Baki 21 776 bungkusan tisu')); cakap('Cuba tolak dahulu. Jawapan sama?'); }]); } },
hMana: { tj: 'Kiraan Mana Betul?', sp: '1.7.1', hlm: 29, c: '43 098 − 1 270 + 635', m() {
  const o = { c: 44, h: 54, kpl: false }, a = Lazim('−', [43098, 1270], o), b = Lazim('+', [a.hasil, 635], o), c = Lazim('+', [1270, 635], o), d = Lazim('−', [43098, c.hasil], o); let ok = false;
  papar(`<div class="kerja">${[['Kiraan 1', a, b], ['Kiraan 2', c, d]].map(([t, x, y]) => `<button type="button" class="kad cr2" style="padding:10px 6px"><div style="font-size:30px">${t}</div><div class="kerja" style="gap:0">${x.html}${ANAK}${y.html}</div></button>`).join('')}</div>`); [a, b, c, d].forEach(semua); P.querySelectorAll('.cr2 .lz').forEach(z => z.style.cssText += ';border-bottom:0;padding:4px');
  klik('.cr2', (k, i) => { if (ok) return; if (i) { goyang(k); return silap('635 ditambah, bukan ditolak!'); } ok = true; k.classList.add('ok'); P.querySelectorAll('.cr2')[1].style.opacity = .45; papar(H('43 098 − 1 270 + 635 = 42 463')); siap('Kira dari kiri ke kanan.'); });
} },
hHilang: { tj: '? + 7 861 − 930 = 51 547', sp: '1.7.1', hlm: 29, c: 'Cuba nombor kecil: ? + 4 − 3 = 6', m() {
  const o = { c: 56, h: 52, kpl: false }, a = Lazim('−', [7861, 930], o), b = Lazim('−', [51547, a.hasil], o), k = h => () => P.querySelector('.awn2').insertAdjacentHTML('beforeend', `<span class="muncul">${h}</span>`);
  belajar([() => { papar(`<div class="kerja"><div class="awn2" style="font-size:36px;padding:20px 30px"><small>guna nombor kecil</small><span>${an('?')} + 4 − 3 = 6</span></div>${a.html}${ANAK}${b.html}</div>`); b.sorok(); }, () => { k(`${an('?')} + 1 = 6`)(); cakap('4 − 3 = 1'); }, () => { k(`${an('5')} = 6 − 1`)(); cakap('6 tolak 1.'); }, () => { semua(a); cakap('7 861 − 930 = 6 931'); }, () => { b.buka(); semua(b); cakap('51 547 − 6 931 = 44 616'); }, () => { papar(H('44 616 + 7 861 − 930 = 51 547')); cakap('Semak: masukkan semula.'); }]);
} },
cGabung: { tj: 'Cuba Ini', sp: '1.7.1', hlm: 65, c: '', m() { cubaKira([c2(800, '−', 129, '+', 755), c2(64980, '+', 4526, '−', 137)]); } },
hTart: { tj: '8 × 6 ÷ 4', sp: '1.7.2', hlm: 44, c: '8 kotak tart. Hidang ke 4 pinggan.', m() {
  let t = 0; const g = (n, k) => `<div style="display:grid;grid-template-columns:repeat(${k},44px);gap:4px">${TART.repeat(n)}</div>`, G = papar(`<div style="display:grid;grid-template-columns:repeat(4,auto);gap:12px">${`<div style="background:#E9C48F;border:4px solid #A86B25;border-radius:12px;padding:8px 12px">${g(6, 3)}</div>`.repeat(8)}</div>`), h = papar(H('8 × 6 = ?')), b = papar('<button type="button" class="bt u">Darab dahulu</button>');
  b.onclick = () => { t++; if (t === 1) { h.textContent = '8 × 6 = 48'; b.textContent = 'Bahagi 4 pinggan'; betul('48 biji tart semuanya.'); } else { G.innerHTML = `<div class="muncul" style="background:#fff;border:7px solid #BFD9EE;border-radius:50%;width:250px;height:232px;display:grid;place-items:center">${g(12, 4)}</div>`.repeat(4); h.textContent = '48 ÷ 4 = 12'; b.outerHTML = H('8 × 6 ÷ 4 = 12'); siap('12 biji setiap pinggan.'); } };
} },
hMansuh: { tj: 'Cara 2: Pemansuhan', sp: '1.7.2', hlm: 45, c: '21 × 3 059 ÷ 7', m() {
  const pc = (a, b) => `<span class="pc"><i>${a}</i><i>${b}</i></span>`, D = () => $('#ms'), S = () => P.querySelector('.awn2');
  belajar([() => papar(`<div class="kerja" style="gap:60px"><div class="besar nw" id="ms" style="font-size:66px;letter-spacing:0;background:#fff;border-radius:26px;padding:54px 34px">${pc('3 059 × 21', '7')}</div><div class="awn2"><small>sifir 7</small></div></div>`), () => { S().insertAdjacentHTML('beforeend', '<span class="muncul">1 × 7 = 7</span>'); cakap('7 dan 21 ada dalam sifir 7.'); }, () => { S().insertAdjacentHTML('beforeend', '<span class="muncul">3 × 7 = 21</span>'); cakap('21 ÷ 7 = 3'); },
    () => { D().innerHTML = pc('3 059 × <span class="x ms" data-b="3">21</span>', '<span class="x ms bh2" data-b="1">7</span>'); cakap('Mansuhkan 21 dan 7.'); }, () => { D().insertAdjacentHTML('beforeend', '<span class="muncul"> = 3 059 × 3</span>'); cakap('Tinggal satu darab sahaja.'); }, () => { papar(H('21 × 3 059 ÷ 7 = 9 177')); cakap('Lebih mudah daripada darab 21.'); }]);
} },
hKasut: { tj: '14 100 ÷ 50 × 3', sp: '1.7.2', hlm: 46, c: '14 100 pasang kasut, 50 kedai. 3 kedai Din.', m() { const a = Bahagi(14100, 50, { t: 320 }), b = Lazim('×', [a.hasil, 3], { c: 78 }); belajar([...bersambung(a, b), () => { papar(H('14 100 ÷ 50 × 3 = 846')); cakap('846 pasang untuk Kedai Kasut Din.'); }]); } },
hRantai: { tj: 'Rantai Nombor', sp: '1.7.2', hlm: 47, c: 'Ikut anak panah.', m() { isiCerita('Cari nilai P, Q dan R', '273 <em>÷ 3</em> 91 <em>× 100</em> P [[9 100]]<br>P <em>× 4</em> Q [[36 400]] <em>÷ 10</em> R [[3 640]]', ['9 100', '910', '36 400', '3 640', '364'], () => siap('R ialah 3 640.')); } },
cGabung2: { tj: 'Cuba Ini', sp: '1.7.2', hlm: 65, c: '', m() { cubaKira([{ a: '36 ÷ 9 × 7 = ?', L: () => { const x = Bahagi(36, 9, { t: 200 }); return [x, Lazim('×', [x.hasil, 7], { c: 66 })]; } }, { a: '504 × 11 ÷ 8 = ?', L: () => { const x = DarabP(504, 11, { c: 52, h: 46, kpl: false }); return [x, Bahagi(x.hasil, 8, { t: 330 })]; } }]); } },
ingat7: { tj: 'Ingat!', sp: '1.7.1', hlm: 28, c: 'Salin dalam buku.', m() { ingat(['<span>Kira dari <mark>kiri</mark> ke <mark>kanan</mark></span>', '<span>43 098 − 1 270 + 635 = 41 828 + 635</span>', '<span>8 × 6 ÷ 4 = 48 ÷ 4 = 12</span>', '<span>14 100 ÷ 50 × 3 = 282 × 3 = 846</span>']); } },
/* ---------- 8 Anu dan selesaikan masalah ---------- */
uTambah: { tj: `Anu dalam Tambah`, sp: '1.8.1', hlm: 22, c: '18 + n = 30. Apakah nilai n?', m() { const n = an('n'), L = Lazim('−', [30, 18], { c: 80 }); belajar(anu([`3 + ${an(1)} = 4`, `${an(1)} = 4 − 3`], Baris([`18 + ${n} = 30`, `${n} = 30 − 18`, `${n} = ${L.hasil}`]), L, `Semak: 18 + ${L.hasil} = 30`)); } },
uTolak: { tj: 'Anu dalam Tolak', sp: '1.8.2', hlm: 27, c: '92 − y = 73. Apakah nilai y?', m() { const n = an('y'), L = Lazim('−', [92, 73], { c: 80 }); belajar(anu([`5 − ${an(1)} = 4`, `5 − 4 = ${an(1)}`], Baris([`92 − ${n} = 73`, `92 − 73 = ${n}`, `${L.hasil} = ${n}`]), L, `Semak: 92 − ${L.hasil} = 73`)); } },
uDepan: { tj: 'Anu di Hadapan', sp: '1.8.2', hlm: 27, c: 'k − 56 = 28. Apakah nilai k?', m() { const n = an('k'), L = Lazim('+', [28, 56], { c: 80 }); belajar(anu([`${an(5)} − 1 = 4`, `${an(5)} = 4 + 1`], Baris([`${n} − 56 = 28`, `${n} = 28 + 56`, `${n} = ${L.hasil}`]), L, `Semak: ${L.hasil} − 56 = 28`)); } },
cAnu: { tj: 'Cuba Ini', sp: '1.8.1', hlm: 65, c: 'Fikir: tambah atau tolak?', m() { soal([[`${an('m')} + 45 = 82`, 'm = 82 − 45', ['m = 82 − 45', 'm = 82 + 45'], 'Cuba nombor kecil: 3 + 1 = 4'], [`8 + ${an('f')} = 15`, 'f = 7', ['f = 7', 'f = 23'], '15 − 8 = ?'], [`${an('f')} + 13 = 20`, 'f = 7', ['f = 33', 'f = 7'], '20 − 13 = ?'], [`${an('f')} − 6 = 5`, 'f = 11', ['f = 1', 'f = 11'], '5 + 6 = ?'], [`17 − ${an('f')} = 10`, 'f = 7', ['f = 7', 'f = 27'], '17 − 10 = ?']]); } },
sBakau: { tj: 'Pokok Bakau', sp: '1.9.1', hlm: 51, c: 'Baca bersama-sama.', m() {
  const o = { c: 42, h: 52, kpl: false }, a = Lazim('−', [27600, 17930], o), b = Lazim('−', [a.hasil, 8752], o);
  masalah({ gbr: BAKAU, cerita: '27 600 anak pokok bakau ditanam di daerah R, S dan T. R: 17 930. S: 8 752. Berapakah di daerah T?', diberi: 'jumlah 27 600, R dan S', dicari: 'anak pokok di daerah T', rajah: bar([[17930, 'R 17 930', '#A9DCF7'], [8752, 'S 8 752', '#FFE27A'], [918, 'T ?', '#FFB870']], '27 600'), L: [a, b], ayat: '27 600 − 17 930 − 8 752', jawab: `Daerah T: ${f(b.hasil)} anak pokok.`, semak: 'Semak: 918 + 8 752 + 17 930 = 27 600' });
} },
sKuasa: { tj: 'Bank Kuasa', sp: '1.9.1', hlm: 55, c: 'Baca bersama-sama.', m() {
  const L = Bahagi(14186, 32, { t: 370 }); masalah({ gbr: KUASA2, cerita: 'Kilang hasilkan 14 186 buah bank kuasa. 32 buah dimasukkan ke dalam setiap kotak. Berapa kotak? Berapa bakinya?', diberi: '14 186 buah, 32 buah sekotak', dicari: 'bilangan kotak dan baki', rajah: `<div style="display:flex;align-items:center;gap:12px">${`${KOTAK}<span>32</span>`.repeat(3)}<span>…</span><span>baki?</span></div>`, L: [L], ayat: '14 186 ÷ 32', jawab: `${f(L.hasil)} kotak. Baki ${L.baki} buah.`, semak: 'Semak: 443 × 32 + 10 = 14 186' });
} },
sAyam: { tj: 'Ayam ke Pasar', sp: '1.9.1', hlm: 56, c: 'Baca bersama-sama.', m() {
  const a = Lazim('×', [84, 8], { c: 60, h: 56, kpl: false }), b = Bahagi(672, 7, { t: 240 }); masalah({ gbr: AYAM, cerita: 'Ada 84 sangkar. Setiap sangkar 8 ekor ayam. Agih sama banyak ke 7 buah pasar. Berapa ekor setiap pasar?', diberi: '84 sangkar, 8 ekor, 7 pasar', dicari: 'ayam setiap pasar', rajah: `<div style="text-align:center">84 × 8 ekor</div><div style="display:flex;gap:6px;justify-content:center;margin-top:6px">${Array.from({ length: 7 }, (_, i) => `<span style="border:3px solid ${DK};border-radius:10px 10px 4px 4px;background:#FFE3B0;width:62px;text-align:center;font-size:24px;border-top:14px solid #E0485A">${i + 1}</span>`).join('')}</div>`, L: [a, b], ayat: '84 × 8 ÷ 7', jawab: `Setiap pasar: ${f(b.hasil)} ekor ayam.`, semak: 'Semak: 96 × 7 ÷ 8 = 84' });
} },
sBiskut: { tj: 'Berapakah p?', sp: '1.9.2', hlm: 59, c: 'Baca bersama-sama.', m() {
  const p = an('p'), B1 = Baris([`32 + ${p} = 50`, `${p} = 50 − 32`, `${p} = ${50 - 32}`]), K = h => P.querySelector('.df').insertAdjacentHTML('beforeend', h);
  belajar([() => papar(`<div class="kad kata muncul" style="display:flex;gap:26px;align-items:center;font-size:34px;max-width:1000px">${BISKUT}<span>Amirah ada 32 keping biskut. Jasmin ada ${p} keping. Jumlahnya 50 keping. Apakah nilai ${p}?</span></div>`), () => { P.lastElementChild.remove(); papar(`<div class="kerja" style="align-items:flex-start;gap:50px"><div class="df"></div>${B1.html}</div>`); K(`<div><em>Diberi</em><span>32 dan ${p}, jumlah 50</span></div>`); cakap('Apa yang diberi?'); }, () => { K(`<div><em>Dicari</em><span>nilai ${p}</span></div>`); cakap('Apa yang dicari?'); }, () => { K(`<div style="display:block">${bar([[32, '32', '#A9DCF7'], [18, 'p', '#FFE27A']], '50')}</div>`); cakap('Lukis gambar rajah.'); }, ...B1.ev.map((e, i) => () => { B1.buat(e); cakap(['Tulis ayat matematik.', 'Kaitkan tambah dengan tolak.', '50 tolak 32.'][i]); }), () => { K('<div style="background:#FFF3B0">Jasmin ada 18 keping biskut.</div>'); cakap('Semak: 32 + 18 = 50'); }]);
} },
cMasalah: { tj: 'Cuba Ini', sp: '1.9.1', hlm: 66, c: 'Pilih ayat, kemudian kira.', m() { soal([['14 bekas. Setiap bekas 12 agar-agar.<br>Berapakah jumlahnya?', '14 × 12', ['14 + 12', '14 × 12', '14 ÷ 12'], 'Setiap bekas sama banyak.'], ['14 × 12 = ?', '168', ['148', '168', '186'], '14 × 10 + 14 × 2'], ['168 agar-agar. 4 biji setiap piring.<br>Berapa biji piring?', '42', ['42', '164', '672'], '168 ÷ 4'], ['Beli h sampul. Guna 13. Baki 12.<br>Apakah nilai h?', '25', ['1', '25', '15'], 'h − 13 = 12'], ['Yang mana menjadi 70 000<br>(puluh ribu terdekat)?', '65 703', ['62 481', '65 703', '77 245'], 'Lihat digit ribu.']]); } },
ingat8: { tj: 'Ingat!', sp: '1.8.1', hlm: 22, c: 'Salin dalam buku.', m() { const a = t => an(t); ingat([`<span><mark>Anu</mark> nilai yang belum diketahui: ${a('n')}</span>`, `<span>18 + ${a('n')} = 30</span> <span>${a('n')} = 30 − 18</span>`, `<span>${a('k')} − 56 = 28</span> <span>${a('k')} = 28 + 56</span>`, '<span><mark>Diberi</mark> <mark>Dicari</mark> <mark>Kira</mark> <mark>Semak</mark></span>']); } }
};

/* ==================== SUBTOPIK (ikut tajuk kecil buku teks) ==================== */
const SUB = [
  { nama: 'Nombor hingga 100\u00a0000', w: '#8FD8F7', i: `<span>${warnaB(62307)}</span>`, s: ['aSebut', 'aBetul', 'aPadan', 'aTulis', 'aNilai', 'aCerakin', 'aKod', 'cNilai', 'ingat1'] },
  { nama: 'Banding, Susun, Genap dan Ganjil', w: '#FFC4D6', i: '2, 4, 6', s: ['bBanding', 'bSusun', 'bK', 'cBanding', 'bGenap', 'bAkhir', 'bKelas', 'cGenap', 'ingat2'] },
  { nama: 'Anggar, Bundar dan Pola', w: '#A9E4E8', i: '→ 40 000', s: ['nKolam', 'nBalang', 'nBundar', 'nPetua', 'nBuku', 'cBundar', 'nPola', 'nIkan', 'cPola', 'ingat3'] },
  { nama: 'Tambah dan Tolak', w: '#BFE8A8', i: '+ −', s: ['tLazim', 'tEmpat', 'tAnggar', 'cTambah', 'oLazim', 'oMana', 'oSifar', 'oTurut', 'cTolak', 'ingat4'] },
  { nama: 'Darab', w: '#FFD98A', i: '49 × 76', s: ['dKuih', 'dSifar', 'dGanda', 'dKali', 'dPanjang', 'dPetak', 'dKekisi', 'dSilap', 'cDarab', 'ingat5'] },
  { nama: 'Bahagi', w: '#BFD9FF', i: '100 ÷ 25', s: ['gSifar', 'gLazim', 'gCiku', 'gDua', 'gSifir', 'gBaki', 'gAnggar', 'gTeka', 'cBahagi', 'ingat6'] },
  { nama: 'Operasi Bergabung', w: '#E3CCFF', i: '8 × 6 ÷ 4', s: ['hTisu', 'hMana', 'hHilang', 'cGabung', 'hTart', 'hMansuh', 'hKasut', 'hRantai', 'cGabung2', 'ingat7'] },
  { nama: 'Anu dan Selesaikan Masalah', w: '#B8E6D0', i: `<span>18 + ${an('n')} = 30</span>`, s: ['uTambah', 'uTolak', 'uDepan', 'cAnu', 'sBakau', 'sKuasa', 'sAyam', 'sBiskut', 'cMasalah', 'ingat8'] }
];
mulaNota();
