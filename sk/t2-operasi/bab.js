'use strict';
/* Tahun 2 · Bab 2: Operasi Asas. Buku teks Jilid 1 hlm 45–122.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 2 · Bab 2', tajuk: 'Operasi Asas' };
// blok ratus 10 x 10 dan blok ribu: petaknya tepat, boleh dibilang
{ const g = (x, y, n, l) => Array.from({ length: 9 }, (_, i) => `M${x} ${y + (i + 1) * l}h${n}M${x + (i + 1) * l} ${y}v${n}`).join('');
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><symbol id="c100" viewBox="0 0 104 104"><rect x="2" y="2" width="100" height="100" rx="3" fill="#5AA9F0"/><path d="${g(2, 2, 100, 10)}M2 2h100v100H2z" stroke="#1668B8" stroke-width="1.8" fill="none"/></symbol><symbol id="c1000" viewBox="0 0 136 136"><path d="M2 34 34 2h100v100l-32 32H2z" fill="#F2606E"/><path d="M2 34 34 2h100l-32 32z" fill="#FF9AA3"/><path d="M102 34 134 2v100l-32 32z" fill="#C93647"/><path d="${g(2, 34, 100, 10)}M2 34h100v100H2z" stroke="#A82537" stroke-width="1.6" fill="none"/></symbol></defs></svg>`); }
/* ==================== ENJIN BENTUK LAZIM ====================
   Semua digit, simpanan (bawa) dan tukaran dikira di sini, tidak ditaip.
   Lazim('+'|'−'|'×', [nombor...]) dan Bahagi(a, b) memulangkan {html, ev, buat(e), hasil}: ev = senarai langkah. */
let _id = 0;
const N0 = h => `<span class="nw">${h}</span>`;
const tmp = (c, n) => TMP[4 - n + c] || 'puluh ribu', kls = (c, n) => KLS[4 - n + c] || '';
const T = (c, n) => `<span class="${kls(c, n)}">${tmp(c, n)}</span>`;
// grid nilai tempat. baris: [{d: digit, s: simbol, g: garis di atas}]
function petak(id, n, baris, { m = 1, kpl = true, c = 88, h = 64 } = {}) {
  const D = baris.map(b => String(b.d ?? '').padStart(n, ' '));
  return `<div class="lz" id="${id}" style="--m:${m};--c:${c}px;--h:${h}px"><div class="lk tn">${kpl ? '<small></small>' : ''}<div class="td"></div>${baris.map(b => `<b class="${b.g ? 'g' : ''}">${b.s || '&nbsp;'}</b>`).join('')}</div>${Array.from({ length: n }, (_, i) => `<div class="lk ${kls(i, n)}">${kpl ? `<small>${tmp(i, n)}</small>` : ''}<div class="td" data-t="${i}"></div>${baris.map((b, r) => `<b class="${b.g ? 'g' : ''}" data-r="${r}" data-c="${i}">${D[r][i] === ' ' ? '&nbsp;' : D[r][i]}</b>`).join('')}</div>`).join('')}</div>`;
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
  const html = petak(id, n, [...N.map((x, i) => ({ d: i === cari ? '' : x, s: i === N.length - 1 ? op : '' })), { d: o.cari === undefined ? '' : hasil, g: true }], { m, ...o });
  const el = q => document.querySelector(`#${id} ${q}`), sel = c => el(`[data-r="${cari}"][data-c="${c}"]`);
  const tanda = (c, v) => { const t = el(`[data-t="${c}"]`), atas = t.lastElementChild || el(`[data-r="0"][data-c="${c}"]`); if (op === '−') atas.classList.add('x'); t.insertAdjacentHTML('beforeend', `<span class="muncul">${v}</span>`); };
  return { html, ev, hasil, n, sel, sorok() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(b => b.style.visibility = 'hidden'); }, buka() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(b => b.style.visibility = ''); },
    buat(e) { if (e.j === 'tukar') { tanda(e.dari, e.a); tanda(e.dari + 1, e.b); } else { const s = sel(e.c); s.innerHTML = `<span class="muncul">${e.v}</span>`; s.style.display = ''; if (e.bawa) tanda(e.c - 1, e.bawa); } } };
}
// bahagi panjang: hasil bahagi di atas, tolak, turunkan digit seterusnya (0 tetap ditulis seperti buku teks)
function Bahagi(a, b, o = {}) {
  const id = 'bh' + ++_id, d = String(a).split(''), n = d.length, W = 44, G = 40, ox = String(b).length * 22 + 48, x = i => ox + i * W + W / 2, y = r => 34 + r * G, ev = [];
  let i = 0, k = +d[0]; while (k < b && i < n - 1) k = k * 10 + +d[++i];
  let br = 2; const q0 = i;
  for (; i < n; i++) {
    const v = Math.floor(k / b), h = v * b, s = k - h, t = tmp(i, n);
    ev.push({ j: 'isi', c: i, v, h, r: br, kata: `${v} × ${b} = ${h}`, tip: `Ingat sifir ${b}. ? × ${b} hampir ${k}.` });
    ev.push({ j: 'turun', c: i, r: br + 1, s: i < n - 1 ? String(s) + d[i + 1] : String(s), e: i < n - 1 ? i + 1 : i, akhir: i === n - 1, kata: i < n - 1 ? `Baki ${f(s)}. Turunkan ${d[i + 1]}.` : `${k} − ${h} = ${s}` });
    if (i < n - 1) k = s * 10 + +d[i + 1]; br += 2;
  }
  const tg = 34 + (br - 1) * G + 14, lb = x(n - 1) + W / 2 + 12, t = o.t || 280;
  const tulis = (s, e, r, c = '') => [...String(s)].map((z, j) => `<text class="muncul ${c}" x="${x(e - String(s).length + 1 + j)}" y="${y(r)}" font-size="34">${z}</text>`).join('');
  const html = `<svg class="bh" id="${id}" viewBox="0 0 ${lb} ${tg}" style="height:${t}px;width:${Math.round(lb * t / tg) + 32}px" role="img" aria-label="${f(a)} bahagi ${f(b)}"><text x="${ox / 2 - 8}" y="${y(1)}" font-size="34">${b}</text><path d="M${ox - 12} ${y(1) + 8}q14 -20 0 -${G - 2}H${lb - 4}" fill="none" stroke="#23304A" stroke-width="4" stroke-linecap="round"/>${tulis(a, n - 1, 1)}${Array.from({ length: n - q0 }, (_, j) => `<rect data-q="${q0 + j}" x="${x(q0 + j) - 19}" y="3" width="38" height="37" rx="8" fill="none"/>`).join('')}<g class="is"></g></svg>`;
  const isi = h => document.querySelector(`#${id} .is`).insertAdjacentHTML('beforeend', h);
  return { html, ev, hasil: Math.floor(a / b), baki: a % b, n, sel: c => document.querySelector(`#${id} [data-q="${c}"]`), buat(e) {
    if (e.j === 'isi') { const L = String(e.h).length; isi(tulis(e.v, e.c, 0, kls(e.c, n)) + tulis(e.h, e.c, e.r) + `<text x="${x(e.c - L) + 6}" y="${y(e.r)}" font-size="34">−</text><path d="M${x(e.c - L) - 4} ${y(e.r) + 9}H${x(e.c) + 20}" stroke="#23304A" stroke-width="3"/>`); }
    else isi(tulis(e.s, e.e, e.r) + (e.akhir ? '' : `<path d="M${x(e.e)} ${y(1) + 8}V${y(e.r) - 32}m-6-7 6 8 6-8" fill="none" stroke="#1668B8" stroke-width="3"/>`)); } };
}
const jwp = L => f(L.hasil) + (L.baki ? ` baki ${f(L.baki)}` : '');
const ANAK = `<svg class="arw" viewBox="0 0 58 90" aria-hidden="true"><path d="M4 76C40 76 14 16 46 16m-12-12 14 12-14 12" fill="none" stroke="#E0325C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// langkah penerangan: satu kiraan, kotak kiraan di sebelah kanan
const kotak = h => { const k = P.querySelector('.kpt'); k.insertAdjacentHTML('beforeend', `<div>${h}</div>`); };
const jalan = L => L.ev.map(e => () => { L.buat(e); if (e.j === 'isi') { kotak(e.kata); cakap(tmp(e.c, L.n)[0].toUpperCase() + tmp(e.c, L.n).slice(1) + '.'); } else cakap(e.kata); });
const akhir = (h, t) => () => { P.querySelector('.kpt').insertAdjacentHTML('beforeend', `<div class="hasil">${h}</div>`); cakap(t || 'Baca jawapan bersama-sama.'); };
const ajar = L => () => papar(`<div class="kerja">${L.html}<div class="kpt"></div></div>`);
// dua kiraan bersambung: jawapan pertama dibawa ke kiraan kedua
const bersambung = (L1, L2) => [() => { papar(`<div class="kerja">${L1.html}${ANAK}${L2.html}</div>`); L2.sorok(); }, ...L1.ev.map(e => () => { L1.buat(e); cakap(e.kata); }), () => { L2.buka(); cakap('Bawa jawapan ke sini.'); }, ...L2.ev.map(e => () => { L2.buat(e); cakap(e.kata); })];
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
    tanda(true); cakap(u || (L[0].baki === undefined ? 'Mula dari sa.' : 'Ingat sifir.'));
  };
  mula();
}
const ayat = (...x) => N0(x.join(' ')) ;
const cL = (op, N, o) => ({ a: o && o.cari ? `${f(N[0])} ${op} ? = ${f(op === '+' ? N[0] + N[1] : N[0] - N[1])}` : `${N.map(f).join(` ${op} `)} = ?`, j: o && o.cari ? f(N[o.cari]) : '', L: () => [Lazim(op, N, { c: 84, h: 58, ...o })], u: o && o.cari ? 'Cari pasangan nombor.' : '' });
const cB = (a, b) => ({ a: `${f(a)} ÷ ${f(b)} = ?`, L: () => [Bahagi(a, b, { t: 290 })] });
const c2 = (a, o1, b, o2, c) => ({ a: `${f(a)} ${o1} ${f(b)} ${o2} ${f(c)} = ?`, L: () => { const x = Lazim(o1, [a, b], { c: 64, h: 60, kpl: false }); return [x, Lazim(o2, [x.hasil, c], { c: 64, h: 60, kpl: false })]; } });
/* papan blok asas: d = bilangan setiap tempat */
const UK = { b1000: [72, 72], c100: [58, 58], b10: [15, 74], b1: [26, 26] };
const IDB = ['b1000', 'c100', 'b10', 'b1'], bl = (i, z = 1) => { const [w, h] = UK[IDB[i]]; return `<svg class="bl" width="${w * z}" height="${h * z}" aria-hidden="true"><use href="#${IDB[i]}"/></svg>`; };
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
  const j = bhg.reduce((a, b) => a + b[0], 0), W = 500; let x = 10;
  const ank = (a, b, y) => `<path d="M${a + 4} ${y}H${b - 4}M${a + 13} ${y - 7}l-9 7 9 7M${b - 13} ${y - 7}l9 7-9 7" stroke="#E0325C" stroke-width="3" fill="none"/>`;
  return `<svg class="gbr" width="520" height="${atas ? 176 : 146}" viewBox="0 ${atas ? -30 : 0} 520 ${atas ? 176 : 146}" role="img" aria-label="Rajah bar">${atas ? `<text x="260" y="-8" text-anchor="middle" font-size="25" fill="#23304A">${atas}</text>` : ''}${bhg.map(([v, t, w]) => { const l = Math.max(W * v / j, 90 * (v > 0)), s = `<text x="${x + l / 2}" y="24" text-anchor="middle" font-size="24" fill="#23304A">${t}</text>${ank(x, x + l, 38)}<rect x="${x}" y="50" width="${l}" height="46" fill="${w}" stroke="#23304A" stroke-width="3"/>`; x += l; return s; }).join('')}${ank(10, x, 110)}<text x="${(10 + x) / 2}" y="140" text-anchor="middle" font-size="25" fill="#23304A">${bawah}</text></svg>`;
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
/* ==================== PEMBANTU TAHUN 2 ==================== */
const lepas = (ms, fn) => { const ini = kini; setTimeout(() => { if (kini === ini) fn(); }, ms); };
const tekan = (q, fn) => P.querySelectorAll(q).forEach((g, i) => { g.onclick = () => fn(g, i); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(g, i); } }; });
// baris kiraan bertulis yang boleh digunakan bersama masalah()
const Teks = (B, hasil) => { const id = 'tk' + ++_id; return { html: `<div class="gr2" id="${id}"></div>`, ev: B, hasil, sorok() {}, buka() {}, buat(e) { $('#' + id).insertAdjacentHTML('beforeend', `<div>${e}</div>`); } }; };
// garis nombor 0, g, 2g ... Kg dengan k lompatan; mundur = lompat ke kiri dari kg
function NL(g, K, k, { mundur = false, w = 900, titik = false } = {}) { const x = i => 40 + i / K * 820; return `<svg class="garis" viewBox="0 0 900 148" style="width:${w}px" role="${titik ? 'group' : 'img'}" aria-label="Garis nombor 0 hingga ${K * g}"><path d="M14 80H886" stroke="#23304A" stroke-width="5" stroke-linecap="round"/>${Array.from({ length: K + 1 }, (_, i) => `<path d="M${x(i)} 68v24" stroke="#23304A" stroke-width="4"/><text x="${x(i)}" y="128" text-anchor="middle" font-size="34">${i * g}</text>`).join('')}${Array.from({ length: k }, (_, i) => { const a = x(mundur ? i + 1 : i), b = x(mundur ? i : i + 1), s = Math.sign(b - a); return `<path class="muncul" d="M${a} 66Q${(a + b) / 2} -14 ${b - s * 4} 64m${-s * 17} -9 ${s * 18} 11 ${s * 1} -22" fill="none" stroke="#E0325C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('')}${titik ? Array.from({ length: K }, (_, i) => `<g role="button" tabindex="0" class="tt" data-k="${i + 1}" aria-label="${(i + 1) * g}"><rect x="${x(i + 1) - 40}" y="60" width="80" height="86" rx="14" fill="#fff" fill-opacity=".01" ${k === i + 1 ? 'stroke="#C98A00" stroke-width="6"' : ''}/></g>`).join('') : ''}</svg>`; }
// soalan berserta rajah: [rajah, soalan, jawapan, pilihan, petunjuk]
function soalR(S) {
  let q = 0; const w = papar('<div class="cuba" style="gap:20px"></div>');
  const tanya = () => { const [g, t, j, p, tip] = S[q], pjg = Math.max(...p.map(x => x.length)); let k = false; w.innerHTML = `${g ? `<div class="kerja">${g}</div>` : ''}<div class="tny">${t}</div><div class="pil">${p.map(x => `<button type="button" class="kad" data-v="${x}" style="white-space:nowrap;font-size:${pjg > 9 ? 36 : 46}px">${x}</button>`).join('')}</div>`;
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (k) return; if (b.dataset.v !== j) { goyang(b); return silap(tip); } k = true; b.classList.add('ok'); if (++q === S.length) siap(); else { betul(); lepas(1300, tanya); } }); };
  tanya();
}
// lompat pada garis nombor: [mula, langkah, bilangan lompatan, ayat]
function lompatan(C) {
  let c = 0, j = 0; const X = i => { const [, l, T] = C[c], s = Math.min(230, 780 / T), a = 450 - s * T / 2; return a + (l > 0 ? i : T - i) * s; };
  papar(`<div class="baris" style="gap:12px">${C.map(x => `<button type="button" class="bt pl" style="min-height:64px;font-size:30px;padding:0 26px">${x[3]}</button>`).join('')}</div>`); const G = papar('<div style="width:100%;display:flex;justify-content:center"></div>'); papar('<button type="button" class="bt u" id="lp"></button>');
  const l = () => { const [a, d, T] = C[c]; P.querySelectorAll('.pl').forEach((b, i) => { b.classList.toggle('on', i === c); b.setAttribute('aria-pressed', i === c); }); $('#lp').textContent = `${d > 0 ? '+' : '−'} ${Math.abs(d)}`; $('#lp').disabled = j === T; G.innerHTML = `<svg class="garis" viewBox="0 0 900 210" style="width:1040px" role="img" aria-label="Garis nombor"><path d="M20 140H880" stroke="#23304A" stroke-width="5" stroke-linecap="round"/>${Array.from({ length: T + 1 }, (_, i) => `<path d="M${X(i)} 128v24" stroke="#23304A" stroke-width="4"/><text x="${X(i)}" y="194" text-anchor="middle" font-size="42" opacity="${i > j ? 0 : 1}">${a + i * d}</text>`).join('')}${Array.from({ length: j }, (_, i) => `<path d="M${X(i)} 118Q${(X(i) + X(i + 1)) / 2} 40 ${X(i + 1)} 118" fill="none" stroke="#E0325C" stroke-width="5"/><text x="${(X(i) + X(i + 1)) / 2}" y="62" text-anchor="middle" font-size="28" style="fill:#A81C63">${d > 0 ? '+' : '−'}${Math.abs(d)}</text>`).join('')}<use href="#katak" x="${X(j) - 42}" y="62" width="84" height="70"/></svg>`; }; l();
  klik('.pl', (_, i) => { c = i; j = 0; l(); ton(500); cakap(`Mula dari ${C[c][0]}.`); });
  $('#lp').onclick = () => { const [a, d, T, t] = C[c]; if (j >= T) return; j++; ton(450 + (d > 0 ? j : T - j) * 60); l(); sebut(a + j * d); if (j === T) { P.querySelector('.hasil')?.remove(); siap(`${t} = ${a + T * d}`); } else cakap(`${j} lompatan`); };
}
// pendekatan nombor genap: tukar kedua-dua nombor supaya mudah
function mudah(a, op, b, da, db, tip) {
  const h = (x, id) => `<div style="display:grid;gap:8px;justify-items:center"><span class="lb" style="min-width:200px;min-height:92px;font-size:64px">${x}</span><div id="${id}" style="min-height:168px;display:grid;gap:8px;justify-items:center;align-content:start"></div></div>`, sg = d => `${d > 0 ? '+' : '−'} ${Math.abs(d)}`, s = (id, x, d) => $(id).innerHTML = `<span class="muncul" style="font-size:42px;color:#8A1FB8">↓ ${sg(d)}</span><span class="lb muncul" style="min-width:200px;min-height:92px;font-size:64px;background:#FFE27A">${x + d}</span>`, r = op === '+' ? a + da + b + db : a + da - b - db;
  belajar([() => papar(`<div class="kerja" style="align-items:flex-start;gap:34px">${h(a, 'k1')}<span class="besar" style="font-size:80px">${op}</span>${h(b, 'k2')}</div>`), () => { s('#k2', b, db); cakap(`${b} ${db > 0 ? 'tambah' : 'tolak'} ${Math.abs(db)} jadi ${b + db}.`); }, () => { s('#k1', a, da); cakap(`${a} ${da > 0 ? 'tambah' : 'tolak'} ${Math.abs(da)} jadi ${a + da}.`); }, () => { papar(H(`${a + da} ${op} ${b + db} = ${r}`)); cakap(tip); }]);
}
const tgk = (h, t, n, w) => `<div class="tg" style="width:${w}px;padding:10px 14px"><h3 style="font-size:28px">${t}</h3><div style="flex:1;display:flex;flex-wrap:wrap;gap:8px;align-content:center;justify-content:center">${h}</div><div class="n">${n}</div></div>`;
// kumpul g objek setiap kali. akhir = ayat maskot
function kumpulkan(n, g, ob, nama, kump, akhir) {
  let j = 0; const q = Math.floor(n / g), r = n % g; papar('<div class="kerja" id="km" style="align-items:stretch;gap:24px;height:330px"></div>'); papar(`<button type="button" class="bt u" id="lp">Kumpul ${g}</button>`);
  const l = () => $('#km').innerHTML = tgk(ob.repeat(n - g * j), nama, n - g * j, n > 12 ? 420 : 360) + `<div style="width:${q > 3 ? 680 : 640}px;display:flex;flex-wrap:wrap;gap:14px;align-content:center;justify-content:center">${Array.from({ length: q }, (_, i) => `<div style="width:${q > 3 ? 210 : 196}px;min-height:140px;border-radius:26px;padding:8px;${i < j ? 'background:#FFF3B0;border:5px solid #FFC21A' : 'background:#ffffff70;border:5px dashed #23304A'};display:flex;flex-wrap:wrap;gap:6px;align-content:center;justify-content:center">${i < j ? ob.repeat(g) : ''}</div>`).join('')}</div>`; l();
  $('#lp').onclick = () => { j++; ton(440 + j * 60); l(); if (j < q) return cakap(`${j} ${kump}. Tinggal ${n - g * j}.`); if (r) $('#km .n').innerHTML = `<span style="background:#FF8FB3;border-radius:14px;padding:2px 20px">baki ${r}</span>`; $('#lp').outerHTML = H(`${n} ÷ ${g} = ${q}${r ? ` baki ${r}` : ''}`); siap(akhir); };
}
// agih satu demi satu kepada k orang
function agihkan(n, k, ob, nama, akhir) {
  let j = 0; const q = Math.floor(n / k), r = n % k, W = ['#FFD9A8', '#F2B98A', '#D9966A'], B = ['#E0485A', '#2F80D0', '#35A05A']; papar('<div class="kerja" id="km" style="align-items:stretch;gap:20px;height:330px"></div>'); papar(`<button type="button" class="bt u" id="lp">Agih ${Array(k).fill(1).join(', ')}</button>`);
  const org = i => `<svg width="120" height="96" viewBox="0 0 120 96" aria-hidden="true"><path d="M16 96q0-34 44-34t44 34z" fill="${B[i]}"/><circle cx="60" cy="38" r="28" fill="${W[i]}"/><path d="M31 34Q34 6 60 6t29 28Q74 22 60 24t-29 10z" fill="#23304A"/><circle cx="50" cy="40" r="3.6" fill="#23304A"/><circle cx="70" cy="40" r="3.6" fill="#23304A"/><path d="M50 51q10 8 20 0" stroke="#23304A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  const l = () => $('#km').innerHTML = tgk(ob.repeat(n - k * j), nama, n - k * j, 330) + Array.from({ length: k }, (_, i) => `<div class="tg" style="width:${k > 2 ? 230 : 280}px;padding:10px">${org(i)}<div style="flex:1;display:flex;flex-wrap:wrap;gap:8px;align-content:center;justify-content:center">${ob.repeat(j)}</div><div class="n">${j}</div></div>`).join(''); l();
  $('#lp').onclick = () => { j++; ton(440 + j * 70); l(); if (j < q) return cakap(`Setiap orang dapat ${j}.`); if (r) $('#km .n').innerHTML = `<span style="background:#FF8FB3;border-radius:14px;padding:2px 20px">baki ${r}</span>`; $('#lp').outerHTML = H(`${n} ÷ ${k} = ${q}${r ? ` baki ${r}` : ''}`); siap(akhir); };
}
// kad yang ditekan untuk melihat ayat matematik: [gambar, teks, ayat, maskot]
function teroka(K, akhir) { const b = new Set(); papar(`<div class="kerja" style="gap:18px;align-items:stretch">${K.map(([g, t]) => `<button type="button" class="kad tr" style="width:390px;height:330px;padding:12px;display:flex;flex-direction:column;align-items:center;gap:8px"><span style="flex:1;display:grid;place-items:center">${g}</span><span class="nw" style="font-size:28px">${t}</span><span class="ay" style="font-size:44px;min-height:58px"></span></button>`).join('')}</div>`); klik('.tr', (k, i) => { if (b.has(i)) return; b.add(i); k.classList.add('pilih'); k.style.scale = 1; k.querySelector('.ay').textContent = K[i][2]; ton(560 + i * 80); if (b.size === K.length) siap(akhir); else cakap(K[i][3]); }); }
// bahagi bentuk lazim siap (untuk dibanding), q boleh salah
const BG = (a, b, q) => { const h = q * b, r = a - h, A2 = String(a), t = (x, y, v, c = '#23304A') => `<text x="${x}" y="${y}" text-anchor="end" font-size="40" style="fill:${c}">${v}</text>`; return `<svg width="230" height="230" viewBox="0 0 200 200" role="img" aria-label="${a} bahagi ${b} dapat ${q} baki ${r}" class="bg2">${t(150, 38, q)}${t(66, 86, b)}<path d="M78 94q16 -22 0 -46H164" fill="none" stroke="#23304A" stroke-width="4" stroke-linecap="round"/>${t(150, 86, A2)}${t(150, 130, h)}<path d="M82 118h16M78 142H164" stroke="#23304A" stroke-width="4"/>${t(150, 182, r, '#C2185B')}</svg>`; };
/* ---------- lukisan kecil ---------- */
const OB = {
  belon: w => `<svg width="62" height="96" viewBox="0 0 62 96" aria-hidden="true"><path d="M31 66q10 14 0 28" stroke="#23304A" stroke-width="2.5" fill="none"/><path d="M25 72l6-9 6 9z" fill="${w}"/><ellipse cx="31" cy="35" rx="26" ry="31" fill="${w}"/><ellipse cx="22" cy="24" rx="5" ry="8" fill="#ffffffa0"/></svg>`,
  kek: '<svg width="58" height="58" viewBox="0 0 56 56" aria-hidden="true"><path d="M12 28h32l-5 24H17z" fill="#E88BB5"/><path d="M20 30l2 22M28 30v22M36 30l-2 22" stroke="#B8527F" stroke-width="2.5"/><path d="M8 28q-2-12 9-13Q20 4 30 6q10 1 11 10 10 2 7 12z" fill="#B9763A"/><circle cx="20" cy="18" r="2.5" fill="#5E3617"/><circle cx="31" cy="13" r="2.5" fill="#5E3617"/><circle cx="38" cy="21" r="2.5" fill="#5E3617"/></svg>',
  sate: '<svg width="34" height="110" viewBox="0 0 34 110" aria-hidden="true"><path d="M17 4v102" stroke="#D9A066" stroke-width="5" stroke-linecap="round"/><rect x="5" y="12" width="24" height="17" rx="8" fill="#A85B22"/><rect x="4" y="31" width="26" height="17" rx="8" fill="#8A4518"/><rect x="5" y="50" width="24" height="17" rx="8" fill="#A85B22"/></svg>',
  agar: '<svg width="58" height="50" viewBox="0 0 58 50" aria-hidden="true"><path d="M4 16 16 4h38v26L42 44H4z" fill="#35A05A"/><path d="M4 16 16 4h38L42 16z" fill="#C9F2C2"/><path d="M42 16 54 4v26L42 44z" fill="#1F7A3A"/></svg>',
  kad: '<svg width="52" height="66" viewBox="0 0 52 66" aria-hidden="true"><rect x="3" y="3" width="46" height="60" rx="8" fill="#F27BA5" stroke="#fff" stroke-width="4"/><circle cx="26" cy="33" r="12" fill="#fff"/></svg>',
  mangga: '<svg width="54" height="46" viewBox="0 0 54 46" aria-hidden="true"><path d="M5 32Q2 12 22 9q20-2 28 12-4 12-14 18-22 10-31-7z" fill="#FFB703" stroke="#C97F1F" stroke-width="2"/><path d="M20 9q2-9 14-8-4 9-14 8z" fill="#2F8A22"/></svg>',
  ikan: '<svg width="56" height="34" viewBox="0 0 60 36" aria-hidden="true"><path d="M42 18 58 5v26z" fill="#FF7A1A"/><ellipse cx="25" cy="18" rx="23" ry="14" fill="#FF7A1A"/><circle cx="13" cy="14" r="4.5" fill="#fff"/><circle cx="12" cy="14" r="2.3" fill="#23304A"/></svg>',
  pen: w => `<svg width="16" height="84" viewBox="0 0 16 84" aria-hidden="true"><rect x="3" y="4" width="10" height="64" rx="4" fill="${w}"/><path d="M3 66h10L8 82z" fill="#23304A"/></svg>`,
  kuih: '<svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true"><circle cx="34" cy="34" r="30" fill="#D98C3F" stroke="#A8621F" stroke-width="4"/><circle cx="34" cy="34" r="16" fill="none" stroke="#A8621F" stroke-width="4"/><path d="M34 8v10M34 50v10M8 34h10M50 34h10" stroke="#A8621F" stroke-width="4" stroke-linecap="round"/></svg>'
};
const PIRING = isi => `<span style="display:grid;place-items:center;width:104px;height:78px;border-radius:50%;background:#fff;border:6px solid #9CCBEA">${isi}</span>`, BALANGI = isi => `<span style="display:flex;flex-wrap:wrap;gap:4px;align-content:center;justify-content:center;width:142px;height:112px;border-radius:16px 16px 44px 44px;background:#CBEFFF;border:5px solid #8FB8D8">${isi}</span>`;
// kad titik n (susunan 3 sebaris)
const TITIK = (n, s = 34) => { const k = n < 5 ? 2 : 3, b = Math.ceil(n / k); return `<svg width="${s}" height="${s}" viewBox="0 0 60 60" aria-hidden="true"><rect x="1" y="1" width="58" height="58" rx="10" fill="#FFC857" stroke="#B65200" stroke-width="3"/>${Array.from({ length: n }, (_, i) => `<circle cx="${60 / (k + 1) * (i % k + 1)}" cy="${60 / (b + 1) * (Math.floor(i / k) + 1)}" r="${n > 4 ? 6.5 : 8}" fill="#7A2E00"/>`).join('')}</svg>`; };
const RODA = (n, b) => { const c = (x, r = 20) => `<circle cx="${x}" cy="66" r="${r}" fill="#fff" stroke="#23304A" stroke-width="7"/>`; return `<svg width="230" height="150" viewBox="0 0 140 92" role="img" aria-label="${b}">${n === 2 ? `${c(30, 22)}${c(110, 22)}<path d="M30 66 52 32h42l16 34M52 32l16 34H30M68 66l26-34M94 32l-4-14h14M46 26h16" fill="none" stroke="#E63946" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` : n === 3 ? `<path d="M10 52V22q24-20 46 0v30z" fill="#E63946"/><path d="M56 48h30l22 18M86 48l8-24h14" fill="none" stroke="#2F80D0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${c(20)}${c(50)}${c(110)}` : `<path d="M6 62V44l22-6 16-22h48l18 24 24 6v16z" fill="#FFC21A" stroke="#B38300" stroke-width="3"/><path d="M50 22h18v16H40zM74 22h14l12 16H74z" fill="#CBEFFF"/>${c(36, 16)}${c(106, 16)}`}</svg>`; };

/* ==================== SLAID ==================== */
const A = {
/* ---------- 1 Tambah dua nombor ---------- */
tLompat: { tj: 'Bilang Terus', sp: '2.1.1', hlm: 46, c: '120 donat epal. Tambah lagi!', m() { lompatan([[120, 1, 6, '120 + 6'], [120, 10, 5, '120 + 50'], [120, 100, 1, '120 + 100']]); } },
tDekak: { tj: '131 + 62', sp: '2.1.1', hlm: 47, c: 'Tambah 6 puluh dan 2 sa.', m() {
  const A0 = [1, 3, 1], M = [0, 6, 2]; let t = [0, 0, 0]; const W = papar(`<div class="kerja" style="gap:60px"><svg class="rj" width="500" height="344" viewBox="0 0 480 330" role="img" aria-label="Dekak-dekak"></svg><div class="cuba" style="gap:22px"><div class="besar nw" id="ay" style="font-size:80px">131 + 62</div>${[1, 2].map(i => `<button type="button" class="kad tb" data-i="${i}" style="width:300px;font-size:38px">+ 1 ${TMP[i + 1]}</button>`).join('')}</div></div>`), V = W.firstElementChild;
  const l = () => V.innerHTML = `<rect x="10" y="272" width="460" height="54" rx="12" fill="#D9A066"/>${A0.map((n, i) => { const x = 90 + i * 150; return `<path d="M${x} 14v258" stroke="#5B6B8C" stroke-width="8" stroke-linecap="round"/>${Array.from({ length: n + t[i] }, (_, k) => `<ellipse cx="${x}" cy="${259 - k * 26}" rx="38" ry="13" fill="${k < n ? ['#2F80D0', '#35A05A', '#E8842A'][i] : '#F27BA5'}" stroke="#23304A" stroke-width="2.5"/>`).join('')}<text x="${x}" y="309" text-anchor="middle" font-size="30" fill="#23304A">${TMP[i + 1]}</text>`; }).join('')}`; l();
  klik('.tb', b => { const i = +b.dataset.i; if (t[i] === M[i]) { goyang(b); return silap(`Cukup ${M[i]} ${TMP[i + 1]}.`); } t[i]++; ton(440 + t[i] * 50); l(); cakap(`${t[i]} ${TMP[i + 1]} ditambah.`); if (t[1] === 6 && t[2] === 2) { P.querySelectorAll('.tb').forEach(x => x.remove()); $('#ay').innerHTML = '131 + 62'; W.lastElementChild.insertAdjacentHTML('beforeend', `<div class="besar muncul" style="font-size:110px">${warna(193)}</div>`); siap('Kira manik: 1 ratus, 9 puluh, 3 sa.'); } });
} },
tLazim: { tj: '134 + 225', sp: '2.1.1', hlm: 48, c: 'Guna bentuk lazim. Mula dari sa.', m() { const L = Lazim('+', [134, 225]); belajar([ajar(L), ...jalan(L), akhir('134 + 225 = 359')]); } },
tSusun: { tj: 'Mana Betul?', sp: '2.1.1', hlm: 47, c: '62 + 107. Susunan mana betul?', m() {
  const B = Lazim('+', [62, 107]), S2 = petak('slh', 3, [{ d: '62 ' }, { d: 107, s: '+' }, { d: 727, g: true }], { m: 0 }); let ok = false; papar(`<div class="kerja" style="gap:40px">${[S2, B.html].map(h => `<button type="button" class="kad kr" style="padding:14px 18px">${h}</button>`).join('')}</div>`); semua(B); P.querySelectorAll('.kr .lz').forEach(z => z.style.borderBottom = 0);
  klik('.kr', (k, i) => { if (ok) return; if (!i) { goyang(k); return silap('6 puluh di tempat ratus?'); } ok = true; k.classList.add('ok'); P.querySelectorAll('.kr')[0].style.opacity = .45; papar(H('62 + 107 = 169')); siap('Susun digit ikut nilai tempat.'); });
} },
cTambah: { tj: 'Cuba Jawab', sp: '2.1.1', hlm: 50, c: '', m() { cubaKira([cL('+', [580, 9]), cL('+', [720, 36]), cL('+', [647, 301]), cL('+', [216, 132], { cari: 1 }), cL('+', [304, 22], { cari: 1 })]); } },
ingat1: { tj: 'Ingat!', sp: '2.1.1', hlm: 47, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Tambah</mark> kira jumlah</span>', '<span>Susun <span class="t">ratus</span>, <span class="p">puluh</span>, <span class="s">sa</span> selajur</span>', '<span>Mula tambah dari <span class="s">sa</span></span>', '<span>131 + 62 = 193</span>']); } },
/* ---------- 2 Tambah lagi ---------- */
uKumpul: { tj: '139 + 8', sp: '2.1.1', hlm: 51, c: '139 aiskrim. Tambah 8 lagi.', m() {
  const L = Lazim('+', [139, 8]); let t = 0; papar(`<div class="kerja"><div id="pp"></div>${L.html}</div>`); papar('<button type="button" class="bt u" id="tk">+ 8 sa</button>');
  const sa = (a, b) => `<div style="display:grid;gap:8px;justify-items:center"><div style="display:grid;grid-template-columns:repeat(5,26px);gap:4px;padding:6px;border-radius:12px;border:4px ${a === 10 ? 'dashed #E0325C' : 'solid transparent'}">${bl(3).repeat(a)}</div>${b ? `<div style="display:grid;grid-template-columns:repeat(5,26px);gap:4px">${bl(3).repeat(b)}</div>` : ''}</div>`, l = d => $('#pp').innerHTML = papan(d, [0, 140, 170, 200]); l([1, 3, sa(9, 0)]); P.querySelectorAll('.pb .n')[2].textContent = 9;
  $('#tk').onclick = () => { t++; if (t === 1) { l([1, 3, sa(10, 7)]); P.querySelectorAll('.pb .n')[2].textContent = 17; $('#tk').textContent = 'Tukar 10 sa'; betul('9 sa + 8 sa = 17 sa'); } else if (t === 2) { l([1, 4, 7]); L.buat(L.ev[0]); $('#tk').textContent = 'Lengkapkan'; betul('10 sa jadi 1 puluh!'); } else { L.ev.slice(1).forEach(e => L.buat(e)); $('#tk').outerHTML = H('139 + 8 = 147'); siap('1 puluh + 3 puluh = 4 puluh'); } };
} },
uCara: { tj: '409 + 6', sp: '2.1.1', hlm: 52, c: '409 perlu berapa untuk jadi 410?', m() {
  const k = (t, w = '#fff', x = '') => `<span class="lb" style="min-width:130px;min-height:92px;font-size:62px;background:${w}" ${x}>${t}</span>`;
  belajar([() => papar(`<div class="kerja" style="gap:26px;align-items:flex-start">${k(409, '#fff', 'id="a4"')}<span class="besar" style="font-size:72px">+</span><div id="b6" style="display:grid;justify-items:center;min-width:290px">${k(6)}</div></div>`), () => { $('#b6').insertAdjacentHTML('beforeend', `<svg class="muncul" width="200" height="56" viewBox="0 0 200 56" aria-hidden="true"><path d="M100 4 44 52M100 4l56 48" stroke="#8A1FB8" stroke-width="6" stroke-linecap="round"/></svg><div class="muncul" style="display:flex;gap:20px">${k(1, '#FFE27A')}${k(5, '#C9F2C2')}</div>`); cakap('Pecahkan 6 kepada 1 dan 5.'); }, () => { papar(H('409 + <span style="color:#A81C63">1</span> = 410')); cakap('410 lebih mudah!'); }, () => { P.lastElementChild.outerHTML = `<div class="kerja">${H('409 + <span style="color:#A81C63">1</span> = 410')}${H('410 + <span class="p">5</span> = 415')}</div>`; cakap('Jadi, 409 + 6 = 415.'); }]);
} },
uLazim: { tj: '267 + 358', sp: '2.1.1', hlm: 54, c: '10 atau lebih? Bawa ke kiri.', m() { const L = Lazim('+', [267, 358]); belajar([ajar(L), ...jalan(L), akhir('267 + 358 = 625')]); } },
uMudah: { tj: '384 + 199', sp: '2.1.1', hlm: 55, c: '199 hampir dengan berapa?', m() { mudah(384, '+', 199, -1, 1, 'Jawapan 384 + 199 juga 583.'); } },
uTiga: { tj: 'Tambah Tiga Nombor', sp: '2.1.2', hlm: 59, c: 'Kira jumlah jelawat, keli dan tilapia.', m() {
  const L = Lazim('+', [213, 145, 37]), [e0, ...E] = jalan(L), pd = on => [0, 2].forEach(r => { P.querySelector(`.lz [data-r="${r}"][data-c="2"]`).style.cssText = on ? 'background:#FFE27A;border-radius:12px' : ''; });
  belajar([ajar(L), () => { pd(1); kotak('3 + 7 = 10'); cakap('Jadikan 10 dahulu.'); }, () => { pd(0); e0(); }, ...E, akhir('213 + 145 + 37 = 395')]);
} },
cTambah2: { tj: 'Cuba Jawab', sp: '2.1.2', hlm: 57, c: '', m() { cubaKira([cL('+', [304, 6]), cL('+', [517, 84]), cL('+', [368, 275]), cL('+', [40, 116, 231]), cL('+', [148, 217, 364])]); } },
ingat2: { tj: 'Ingat!', sp: '2.1.2', hlm: 54, c: 'Salin dalam buku.', m() { ingat(['<span><span class="s">17 sa</span> = <span class="p">1 puluh</span> <span class="s">7 sa</span></span>', '<span><span class="p">12 puluh</span> = <span class="t">1 ratus</span> <span class="p">2 puluh</span></span>', '<span>Tiga nombor: <mark>jadikan 10 dahulu</mark></span>', '<span>267 + 358 = 625</span>']); } },
/* ---------- 3 Tolak ---------- */
oLompat: { tj: 'Bilang Menurun', sp: '2.2.1', hlm: 62, c: '150 belon. Beri 40 belon.', m() { lompatan([[150, -10, 4, '150 − 40'], [300, -100, 2, '300 − 200']]); } },
oBeza: { tj: 'Cari Beza', sp: '2.2.1', hlm: 62, c: '300 aiskrim jagung, 200 aiskrim vanila.', m() {
  const r = (t, n, w) => `<div style="display:flex;gap:18px;align-items:center"><span style="width:150px;font-size:36px;text-align:left">${t}</span>${`<span class="lb rt1" style="background:${w};min-width:190px;min-height:92px;font-size:50px">100</span>`.repeat(n)}</div>`;
  belajar([() => papar(`<div style="display:grid;gap:54px;position:relative" id="rb">${r('Jagung', 3, '#FFD36B')}${r('Vanila', 2, '#CDE6FF')}</div>`), () => { $('#rb').insertAdjacentHTML('beforeend', `<svg class="muncul" width="776" height="54" viewBox="0 0 776 54" style="position:absolute;left:0;top:92px" aria-hidden="true">${[263, 471].map(x => `<path d="M${x} 2v50" stroke="#E0325C" stroke-width="7" stroke-dasharray="11 8"/>`).join('')}</svg>`); cakap('Padankan 100 dengan 100.'); }, () => { P.querySelectorAll('.rt1')[2].style.boxShadow = '0 0 0 7px #E0325C'; cakap('Yang tiada pasangan ialah beza.'); }, () => { papar(H('300 − 200 = 100')); cakap('Jagung lebih 100 daripada vanila.'); }]);
} },
oSilang: { tj: '285 − 32', sp: '2.2.1', hlm: 63, c: 'Silang 3 puluh dan 2 sa.', m() {
  const D = [2, 8, 5], M = [0, 3, 2], s = [0, 0, 0]; papar(papan(D.map((x, i) => (M[i] ? `<button type="button" class="bk" data-i="${i}" aria-label="Tolak 1 ${TMP[i + 1]}" style="min-width:${i === 1 ? 32 : 58}px;min-height:58px">${bl(i + 1, i === 1 ? 1.4 : 1.7)}</button>` : bl(i + 1, 1.5)).repeat(x)), [0, 230, 370, 250])); const n = P.querySelectorAll('.n'); D.forEach((x, i) => n[i].textContent = x);
  klik('.bk', b => { const i = +b.dataset.i; if (b.classList.contains('sl')) return; if (s[i] === M[i]) { goyang(b); return silap(`Cukup ${M[i]} ${TMP[i + 1]}.`); } b.classList.add('sl'); s[i]++; n[i].textContent = D[i] - s[i]; ton(700 - s[i] * 50); cakap(`Tolak ${s[i]} ${TMP[i + 1]}.`); if (s[1] === 3 && s[2] === 2) { papar(H('285 − 32 = 253')); siap('Kira blok yang tinggal.'); } });
} },
oLazim: { tj: '349 − 216', sp: '2.2.1', hlm: 64, c: 'Tolak sa, puluh, kemudian ratus.', m() { const L = Lazim('−', [349, 216]); belajar([ajar(L), ...jalan(L), akhir('349 − 216 = 133', 'Semak: 133 + 216 = 349')]); } },
cTolak: { tj: 'Cuba Jawab', sp: '2.2.1', hlm: 65, c: '', m() { cubaKira([cL('−', [342, 11]), cL('−', [590, 70]), cL('−', [987, 325]), cL('−', [789, 336], { cari: 1 })]); } },
ingat3: { tj: 'Ingat!', sp: '2.2.1', hlm: 63, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Tolak</mark> cari baki atau beza</span>', '<span>Mula tolak dari <span class="s">sa</span></span>', '<span>285 − 32 = 253</span>', '<span>Semak dengan tambah: 253 + 32 = 285</span>']); } },
/* ---------- 4 Tolak lagi ---------- */
pTukar: { tj: '173 − 39', sp: '2.2.1', hlm: 66, c: 'Tolak 9 sa dahulu. Cukupkah?', m() {
  const L = Lazim('−', [173, 39]); let t = 0; papar(`<div class="kerja"><div id="pp"></div>${L.html}</div>`); papar('<div class="baris"><button type="button" class="bt u" id="a1">Tolak 9 sa</button><button type="button" class="bt u" id="a2">Tukar 1 puluh</button></div>');
  const l = d => $('#pp').innerHTML = papan(d, [0, 120, 210, 210]), n = (i, v) => P.querySelectorAll('.pb .n')[i].textContent = v; l([1, 7, 3]);
  const sa = k => `<div style="display:grid;grid-template-columns:repeat(5,30px);gap:6px">${Array.from({ length: 13 }, (_, i) => `<span class="bk${i >= 13 - k ? ' sl' : ''}">${bl(3)}</span>`).join('')}</div>`, pu = k => `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${Array.from({ length: 6 }, (_, i) => `<span class="bk${i >= 6 - k ? ' sl' : ''}">${bl(2)}</span>`).join('')}</div>`;
  $('#a2').onclick = () => { if (t) return silap('Sudah cukup. Terus tolak.'); t = 1; L.buat(L.ev[0]); l([1, 6, sa(0)]); n(2, 13); betul('3 sa + 10 sa = 13 sa'); };
  $('#a1').onclick = () => { if (!t) { goyang($('#a1')); return silap('3 sa tidak boleh tolak 9 sa.'); } if (t === 1) { t = 2; l([1, 6, sa(9)]); n(2, 4); L.buat(L.ev[1]); $('#a2').remove(); $('#a1').textContent = 'Tolak 3 puluh'; return betul('13 sa − 9 sa = 4 sa'); } l([1, pu(3), sa(9)]); n(1, 3); n(2, 4); L.ev.slice(2).forEach(e => L.buat(e)); $('#a1').parentElement.outerHTML = H('173 − 39 = 134'); siap('6 puluh − 3 puluh = 3 puluh'); };
} },
pLazim: { tj: '346 − 185', sp: '2.2.1', hlm: 67, c: '4 puluh tidak cukup. Tukar 1 ratus.', m() { const L = Lazim('−', [346, 185]); belajar([ajar(L), ...jalan(L), akhir('346 − 185 = 161')]); } },
pSifar: { tj: '200 − 153', sp: '2.2.1', hlm: 68, c: '0 sa, 0 puluh. Tukar dari ratus.', m() { const L = Lazim('−', [200, 153]); belajar([ajar(L), ...jalan(L), akhir('200 − 153 = 47', '0 di depan tidak ditulis.')]); } },
pMudah: { tj: '934 − 218', sp: '2.2.1', hlm: 69, c: '218 hampir dengan berapa?', m() { mudah(934, '−', 218, 2, 2, 'Jawapan 934 − 218 juga 716.'); } },
pTurut: { tj: 'Tolak Berturut-turut', sp: '2.2.2', hlm: 73, c: '289 durian. Ambil 60, kemudian 105.', m() { const a = Lazim('−', [289, 60]), b = Lazim('−', [a.hasil, 105]); belajar([() => papar('<div class="tny nw">289 − 60 − 105</div>'), ...bersambung(a, b), () => { papar(H('Baki durian 124 biji')); cakap('Dua kali tolak.'); }]); } },
cTolak2: { tj: 'Cuba Jawab', sp: '2.2.2', hlm: 72, c: '', m() { cubaKira([cL('−', [342, 16]), cL('−', [803, 29]), cL('−', [613, 97]), c2(365, '−', 24, '−', 30)]); } },
ingat4: { tj: 'Ingat!', sp: '2.2.1', hlm: 66, c: 'Salin dalam buku.', m() { ingat(['<span>Tidak cukup? <mark>Tukar</mark></span>', '<span><span class="p">1 puluh</span> = <span class="s">10 sa</span></span> <span><span class="t">1 ratus</span> = <span class="p">10 puluh</span></span>', '<span>173 − 39 = 134</span>', '<span>289 − 60 − 105: <mark>tolak dua kali</mark></span>']); } },
/* ---------- 5 Darab dan sifir ---------- */
dKumpul: { tj: '3 Kumpulan Dua-dua', sp: '2.3.1', hlm: 81, c: 'Setiap kanak-kanak ada 2 belon.', m() {
  let j = 0; const W = [['#5AB4F0', '#FF9F45'], ['#B78BEA', '#FFD21A'], ['#F2606E', '#8FD14F']]; const K = papar('<div class="kerja" style="gap:26px"></div>'), T = papar('<div class="besar nw" style="font-size:76px;min-height:80px"></div>'); papar('<button type="button" class="bt u" id="lp">+ 1 kumpulan</button>');
  const l = () => { K.innerHTML = W.map((w, i) => `<div style="width:220px;height:170px;border-radius:30px;display:flex;gap:10px;align-items:center;justify-content:center;${i < j ? 'background:#fff' : 'background:#ffffff60;border:5px dashed #23304A'}"><span style="display:flex;gap:10px;opacity:${i < j ? 1 : .3}">${w.map(OB.belon).join('')}</span></div>`).join(''); T.textContent = Array(j).fill(2).join(' + ') + (j > 1 ? ` = ${j * 2}` : ''); }; l();
  $('#lp').onclick = () => { j++; ton(450 + j * 80); l(); cakap(`${j} kumpulan`); if (j === 3) { $('#lp').outerHTML = H('3 × 2 = 6'); siap('3 kali 2 jadi 6. Sebut: 3 darab 2.'); } };
} },
dPusing: { tj: '2 × 4 dan 4 × 2', sp: '2.3.1', hlm: 82, c: '2 baris. Setiap baris 4 kuih.', m() {
  let t = 0; const r = (b, k) => `<div class="muncul" style="display:grid;grid-template-columns:repeat(${k},68px);gap:12px;background:#fff;border-radius:26px;padding:18px">${OB.kuih.repeat(b * k)}</div>`; const G = papar(`<div class="kerja" style="gap:60px;min-height:310px"></div>`), k = (b, x) => `<div style="display:grid;justify-items:center;gap:12px">${r(b, x)}<span class="besar nw" style="font-size:64px">${b} × ${x} = 8</span></div>`; G.innerHTML = k(2, 4); papar('<button type="button" class="bt u" id="lp">Pusingkan</button>');
  $('#lp').onclick = () => { t++; if (t === 1) { G.insertAdjacentHTML('beforeend', `<div style="display:grid;justify-items:center;gap:10px"><div class="muncul" style="display:grid;grid-template-columns:repeat(2,48px);gap:5px 12px;background:#fff;border-radius:26px;padding:12px 18px">${OB.kuih.replace('width="68" height="68"', 'width="48" height="48"').repeat(8)}</div><span class="besar nw" style="font-size:64px">4 × 2 = 8</span></div>`); $('#lp').textContent = 'Sama?'; cakap('4 baris. Setiap baris 2 kuih.'); } else { $('#lp').outerHTML = H('2 × 4 = 4 × 2'); siap('Jumlah kuih tidak berubah.'); } };
} },
dSifir: { tj: 'Bina Sifir Darab', sp: '2.3.1', hlm: 84, c: 'Pilih sifir. Tambah satu demi satu.', m() {
  let n = 2, k = 1; papar(`<div class="kerja" style="gap:36px;align-items:center"><div class="cuba" style="gap:18px"><div style="display:grid;grid-template-columns:repeat(2,104px);gap:10px">${[2, 3, 4, 5, 6, 7, 8, 9].map(v => `<button type="button" class="bt pl" data-v="${v}" style="min-height:62px;padding:0;font-size:32px">× ${v}</button>`).join('')}</div><button type="button" class="bt u" id="lp">+ 1 kumpulan</button></div><div id="tb" style="display:grid;gap:2px;width:760px;height:396px;align-content:start"></div></div>`); const W = ['#CDE9FF', '#FFD9EA', '#FFF6C9', '#E3E6EC', '#E3CCFF', '#CFEFC9', '#FFE3CC', '#E6D2BE', '#CBD6F2'];
  const l = () => { P.querySelectorAll('.pl').forEach(b => { const on = +b.dataset.v === n; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); $('#lp').disabled = k === 9; $('#tb').innerHTML = Array.from({ length: k }, (_, i) => `<div style="display:flex;align-items:center;justify-content:flex-end;gap:14px;background:${W[i]};border-radius:10px;height:42px;padding:0 14px;margin-left:${(8 - i) * 40}px"><span style="display:flex;gap:4px">${TITIK(n).repeat(i + 1)}</span><span class="nw" style="width:230px;text-align:right;font-size:33px;line-height:1">${i + 1} × ${n} = <span style="display:inline-block;width:52px">${(i + 1) * n}</span></span></div>`).join(''); }; l();
  klik('.pl', b => { n = +b.dataset.v; k = 1; l(); ton(520); cakap(`Setiap kad ada ${n} titik.`); }); $('#lp').onclick = () => { if (k > 8) return; k++; ton(420 + k * 45); l(); sebut(k * n); cakap(`Tambah ${n} lagi.`); if (k === 9) siap(`Sebut sifir ${n} bersama-sama!`); };
} },
dKhas: { tj: 'Darab 1, 0 dan 10', sp: '2.3.2', hlm: 91, c: 'Kira dahulu. Kemudian tekan kad.', m() { const b = '<svg width="50" height="44" viewBox="0 0 50 44" aria-hidden="true"><path d="M5 30Q5 8 25 8t20 22q0 8-20 8T5 30z" fill="#D98C3F"/><path d="M14 14v20M25 10v26M36 14v20" stroke="#A8621F" stroke-width="3"/></svg>', p = x => `<span style="display:flex;gap:8px">${PIRING(x).repeat(3)}</span>`, m = `<span style="display:grid;gap:12px">${`<span style="display:flex;gap:5px">${'<i style="width:28px;height:28px;border-radius:50%;background:#E0485A"></i>'.repeat(10)}</span>`.repeat(3)}</span>`; teroka([[p(b), '3 piring, 1 baulu', '3 × 1 = 3', 'Darab 1: sama dengan nombor itu.'], [p(''), '3 piring, 0 baulu', '3 × 0 = 0', 'Darab 0: sentiasa 0.'], [m, '3 baris, 10 manik', '3 × 10 = 30', 'Darab 10: bilang sepuluh-sepuluh.']], 'Cuba 7 × 1, 7 × 0 dan 7 × 10.'); } },
dCari: { tj: 'Cari Yang Sama', sp: '2.3.1', hlm: 90, c: '', m() {
  const Q = [[24, ['6 × 4', '8 + 8 + 8', '4 × 6', '3 × 8'], ['4 × 9', '6 + 6', '6 × 6', '4 × 3']], [36, ['4 × 9', '6 × 6', '9 × 4', '9 + 9 + 9 + 9'], ['6 × 4', '3 × 8', '4 × 3', '2 × 6']]]; let q = 0; const w = papar('<div class="cuba" style="gap:24px"></div>');
  const mula = () => { const [n, Y, T] = Q[q]; let j = 0; w.innerHTML = `<div class="besar" style="font-size:100px;background:#fff;border-radius:30px;padding:6px 50px">${n}</div><div style="display:grid;grid-template-columns:repeat(4,262px);gap:16px">${kocok([...Y, ...T]).map(x => `<button type="button" class="kad" data-v="${x}" style="font-size:36px;padding:16px 4px;white-space:nowrap">${x}</button>`).join('')}</div>`; cakap(`Tekan empat kad yang jadi ${n}.`); w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (b.classList.contains('ok')) return; if (!Y.includes(b.dataset.v)) { goyang(b); return silap(`Bukan ${n}. Kira semula.`); } b.classList.add('ok'); ton(500 + j * 70); if (++j < 4) return cakap(`Betul! ${4 - j} lagi.`); if (++q === 2) siap('Banyak cara dapat jawapan sama!'); else { betul(); lepas(1600, mula); } }); }; mula();
} },
cSifir: { tj: 'Cuba Jawab', sp: '2.3.1', hlm: 90, c: 'Ingat sifir.', m() { soalR([[`<div style="display:flex;gap:16px">${TITIK(2, 100).repeat(5)}</div>`, 'Ayat matematik mana betul?', '5 × 2 = 10', ['5 × 2 = 10', '5 + 2 = 7'], '5 kumpulan dua-dua.'], ['', '6 × 4 = ?', '24', ['20', '24', '28'], '5 × 4 = 20. Tambah 4 lagi.'], ['', '7 × 5 = ?', '35', ['30', '35', '40'], 'Bilang lima-lima.'], ['', '7 × ? = 49', '7', ['6', '7', '8'], 'Ingat sifir 7.'], ['', '? × 8 = 64', '8', ['6', '7', '8'], 'Ingat sifir 8.'], ['', '9 × 10 = ?', '90', ['19', '90', '99'], 'Bilang sepuluh-sepuluh.'], ['', '8 × 0 = ?', '0', ['0', '8', '80'], 'Tidak ada apa-apa.']]); } },
ingat5: { tj: 'Ingat!', sp: '2.3.1', hlm: 81, c: 'Salin dalam buku.', m() { ingat(['<span>2 + 2 + 2 = <mark>3 × 2</mark> = 6</span>', '<span>2 × 4 = 4 × 2</span>', '<span>7 × <mark>1</mark> = 7</span> <span>7 × <mark>0</mark> = 0</span> <span>7 × <mark>10</mark> = 70</span>', '<span>Hafal sifir 2 hingga 9</span>']); } },
/* ---------- 6 Bahagi dan sifir bahagi ---------- */
bKumpul: { tj: '10 ÷ 2', sp: '2.4.1', hlm: 95, c: 'Isi dua-dua ke dalam piring.', m() { kumpulkan(10, 2, OB.kek, 'kek', 'piring', '5 piring. Setiap piring ada 2.'); } },
bKongsi: { tj: '6 ÷ 3', sp: '2.4.1', hlm: 96, c: '3 orang kongsi 6 cucuk sate.', m() { agihkan(6, 3, OB.sate, 'sate', 'Setiap orang dapat 2 cucuk.'); } },
bTolak: { tj: '8 ÷ 4', sp: '2.4.1', hlm: 97, c: '8 keping agar-agar. Beri 4 setiap kali.', m() {
  let j = 0; const K = papar('<div class="kerja" style="gap:14px;min-height:70px;background:#fff;border-radius:24px;padding:16px 26px"></div>'), G = papar('<div></div>'), T = papar('<div class="besar nw" style="font-size:66px;min-height:70px"></div>'); papar('<button type="button" class="bt u" id="lp">− 4</button>');
  const l = () => { K.innerHTML = Array.from({ length: 8 }, (_, i) => `<span style="opacity:${i < 8 - 4 * j ? 1 : .35}">${OB.agar}</span>`).join(''); G.innerHTML = NL(4, 2, 0, { w: 860 }).replace('</svg>', `${Array.from({ length: j }, (_, i) => { const a = 860 - i * 410, b = a - 410; return `<path class="muncul" d="M${a} 66Q${(a + b) / 2} -10 ${b + 4} 64m17 -9-18 11-1-22" fill="none" stroke="#E0325C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('')}</svg>`); T.textContent = ['8', '8 − 4 = 4', '8 − 4 − 4 = 0'][j]; }; l();
  $('#lp').onclick = () => { j++; ton(620 - j * 60); l(); cakap(`${j} kali tolak`); if (j === 2) { $('#lp').outerHTML = H('8 ÷ 4 = 2'); siap('Tolak 4 sebanyak 2 kali sampai 0.'); } };
} },
bBalik: { tj: 'Bahagi dan Darab', sp: '2.4.1', hlm: 98, c: '18 pen. Setiap peket 6 pen.', m() {
  const W = ['#E0485A', '#2F80D0', '#35A05A'], pk = W.map(w => `<span class="pk" style="display:flex;gap:7px;padding:12px;border-radius:18px">${OB.pen(w).repeat(6)}</span>`).join('');
  belajar([() => papar(`<div class="kerja" id="pn" style="gap:16px">${pk}</div>`), () => { P.querySelectorAll('.pk').forEach(p => p.style.cssText += ';background:#fff;box-shadow:0 0 0 5px #FFC21A'); cakap('Dapat 3 peket.'); }, () => { papar(`<div class="kerja muncul">${NL(6, 3, 3, { mundur: true, w: 560 })}<span class="besar nw" style="font-size:58px">18 ÷ 6 = 3</span></div>`); cakap('Lompat ke kiri: 3 kali.'); }, () => { papar(`<div class="kerja muncul">${NL(6, 3, 3, { w: 560 })}<span class="besar nw" style="font-size:58px">3 × 6 = 18</span></div>`); cakap('Lompat ke kanan: darab!'); }]);
} },
bSifir: { tj: 'Bina Sifir Bahagi', sp: '2.4.1', hlm: 99, c: 'Pilih sifir. Tekan nombor pada garis.', m() {
  let n = 2, k = 0; const b = new Set(); papar(`<div class="baris" style="gap:10px;flex-wrap:nowrap">${[2, 3, 4, 5, 6, 7, 8, 9].map(v => `<button type="button" class="bt pl" data-v="${v}" style="min-height:62px;width:112px;padding:0;font-size:32px">÷ ${v}</button>`).join('')}</div>`); const G = papar('<div></div>'), T = papar('<div class="besar nw" style="font-size:92px;background:#fff;border-radius:28px;padding:10px 44px;min-width:520px;min-height:112px"></div>');
  const l = () => { P.querySelectorAll('.pl').forEach(x => { const on = +x.dataset.v === n; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); G.innerHTML = NL(n, 9, k, { mundur: true, w: 1120, titik: true }); T.textContent = k ? `${k * n} ÷ ${n} = ${k}` : `? ÷ ${n}`; tekan('.tt', g => { k = +g.dataset.k; ton(480 + k * 40); b.add(n + ':' + k); l(); cakap(`Lompat ${k} kali sampai 0.`); if (b.size === 4) siap('Hebat! Cuba sifir lain.'); }); }; l();
  klik('.pl', x => { n = +x.dataset.v; k = 0; l(); ton(520); cakap(`Bilang menurun: setiap lompatan ${n}.`); });
} },
bKhas: { tj: 'Bahagi 1, 10 dan 0', sp: '2.4.2', hlm: 104, c: 'Kira dahulu. Kemudian tekan kad.', m() { const t = `<span style="display:flex;gap:16px">${`<span style="display:grid;grid-template-columns:repeat(2,26px);gap:5px;background:#CDE9FF;border-radius:14px;padding:10px">${'<i style="width:26px;height:22px;border-radius:50%;background:#E6A86B"></i>'.repeat(10)}</span>`.repeat(3)}</span>`; teroka([[`<span style="display:flex;gap:6px">${BALANGI(OB.ikan).replace(/width:142px;height:112px/g, 'width:112px;height:96px').repeat(3)}</span>`, '3 ikan, satu-satu', '3 ÷ 1 = 3', 'Bahagi 1: nombor itu sendiri.'], [t, '30 telur, sepuluh-sepuluh', '30 ÷ 10 = 3', 'Dapat 3 bekas.'], [`<span style="display:flex;gap:14px">${PIRING('').repeat(2)}</span>`, '0 biskut, 2 orang', '0 ÷ 2 = 0', 'Tiada biskut untuk dikongsi.']], 'Cuba 8 ÷ 1, 70 ÷ 10 dan 0 ÷ 9.'); } },
cBahagi: { tj: 'Cuba Jawab', sp: '2.4.1', hlm: 103, c: 'Ingat sifir darab.', m() { soalR([[NL(4, 4, 4, { mundur: true, w: 760 }), '16 ÷ 4 = ?', '4', ['3', '4', '5'], 'Kira bilangan lompatan.'], ['', '10 ÷ 5 = ?', '2', ['2', '5', '10'], '? × 5 = 10'], ['', '18 ÷ 6 = ?', '3', ['2', '3', '4'], '? × 6 = 18'], ['', '40 ÷ 5 = ?', '8', ['6', '7', '8'], '? × 5 = 40'], ['', '72 ÷ ? = 9', '8', ['7', '8', '9'], '9 × ? = 72'], ['', '50 ÷ 10 = ?', '5', ['5', '10', '40'], '? × 10 = 50']]); } },
ingat6: { tj: 'Ingat!', sp: '2.4.1', hlm: 98, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Bahagi</mark> kongsi atau kumpul sama banyak</span>', '<span>18 ÷ 6 = 3</span> <span>3 × 6 = 18</span>', '<span>3 ÷ <mark>1</mark> = 3</span> <span>30 ÷ <mark>10</mark> = 3</span> <span><mark>0</mark> ÷ 2 = 0</span>']); } },
/* ---------- 7 Bahagi lagi ---------- */
rKad: { tj: '7 ÷ 2', sp: '2.4.1', hlm: 109, c: '7 keping kad. 2 orang murid.', m() { agihkan(7, 2, OB.kad, 'kad', '1 kad tidak cukup untuk 2 orang.'); } },
rMangga: { tj: '20 ÷ 6', sp: '2.4.1', hlm: 110, c: 'Longgokkan mangga enam-enam.', m() { kumpulkan(20, 6, OB.mangga, 'mangga', 'longgok', '3 × 6 = 18. Tinggal 2.'); } },
rLazim: { tj: '15 ÷ 4', sp: '2.4.1', hlm: 111, c: 'Berapa 4 dalam 15?', m() {
  const L = Bahagi(15, 4), s = [4, 8, 12, 16];
  belajar([() => papar(`<div class="kerja" style="gap:50px">${L.html}<div class="kpt"><div style="display:flex;gap:10px" id="sf">${s.map(x => `<span style="min-width:74px;text-align:center;border-radius:14px;padding:4px 8px">${x}</span>`).join('')}</div></div></div>`), () => { $('#sf').children[2].style.background = '#C9F2C2'; $('#sf').children[3].style.cssText += ';background:#FFD3D3;text-decoration:line-through'; cakap('Ingat sifir 4. 16 terlebih!'); }, () => { L.buat(L.ev[0]); kotak('3 × 4 = 12'); cakap('Tulis 3 di atas.'); }, () => { L.buat(L.ev[1]); kotak('15 − 12 = 3'); cakap('3 ialah baki.'); }, akhir('15 ÷ 4 = 3 baki 3', 'Baki mesti kurang daripada 4.')]);
} },
rBetul: { tj: 'Mana Betul?', sp: '2.4.1', hlm: 111, c: '43 ÷ 5. Jawapan mana betul?', m() {
  let ok = false; papar(`<div class="kerja" style="gap:50px">${[7, 8].map(q => `<button type="button" class="kad kr" style="width:380px;display:grid;justify-items:center;gap:6px">${BG(43, 5, q)}<span style="font-size:42px">${q} baki ${43 - q * 5}</span></button>`).join('')}</div>`);
  klik('.kr', (k, i) => { if (ok) return; if (!i) { goyang(k); return silap('Baki 8 masih boleh dibahagi 5!'); } ok = true; k.classList.add('ok'); P.querySelectorAll('.kr')[0].style.opacity = .45; papar(H('Baki mesti kurang daripada 5')); siap('43 ÷ 5 = 8 baki 3'); });
} },
rRoda: { tj: 'Berapa Kenderaan?', sp: '2.4.1', hlm: 115, c: 'Kira roda setiap kenderaan.', m() { soalR([[RODA(2, 'basikal'), '11 roda. Berapa basikal?', '5 baki 1', ['5 baki 1', '6 baki 1', '9 baki 2'], 'Basikal ada 2 roda.'], [RODA(3, 'beca'), '10 roda. Berapa beca?', '3 baki 1', ['2 baki 4', '3 baki 1', '5 baki 0'], 'Beca ada 3 roda.'], [RODA(4, 'kereta'), '34 roda. Berapa kereta?', '8 baki 2', ['7 baki 6', '8 baki 2', '9 baki 2'], 'Kereta ada 4 roda. 8 × 4 = 32']]); } },
rPuluh: { tj: 'Bahagi dengan 10', sp: '2.4.2', hlm: 114, c: '', m() { cubaKira([56, 84, 99].map(a => cB(a, 10))); } },
cBahagi2: { tj: 'Cuba Jawab', sp: '2.4.1', hlm: 115, c: '', m() { cubaKira([cB(15, 2), cB(32, 7), cB(42, 8), cB(80, 9)]); } },
ingat7: { tj: 'Ingat!', sp: '2.4.1', hlm: 113, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Baki</mark> yang tinggal, tidak cukup dibahagi</span>', '<span>15 ÷ 4 = 3 baki 3</span>', '<span>Ingat sifir: 3 × 4 = 12, 15 − 12 = 3</span>', '<span>Baki mesti kurang daripada pembahagi</span>']); } },
/* ---------- 8 Selesaikan masalah ---------- */
mBiskut: { tj: 'Tin Biskut', sp: '2.5.2', hlm: 78, c: 'Baca bersama-sama.', m() { const L = Lazim('+', [126, 279]); masalah({ gbr: '<svg width="120" height="110" viewBox="0 0 120 110" style="flex:none" aria-hidden="true"><rect x="8" y="16" width="48" height="84" rx="8" fill="#FFC21A"/><rect x="64" y="16" width="48" height="84" rx="8" fill="#8A4518"/><path d="M8 24q24 10 48 0M64 24q24 10 48 0" stroke="#fff" stroke-width="5" fill="none"/><circle cx="32" cy="62" r="15" fill="#fff"/><circle cx="88" cy="62" r="15" fill="#fff"/></svg>', cerita: '126 tin biskut keju. 279 tin biskut coklat. Berapakah jumlahnya?', diberi: '126 tin dan 279 tin', dicari: 'jumlah tin', rajah: bar([[126, '126', '#CDE9FF'], [279, '279', '#C7A6F0']], 'Jumlah'), L: [L], ayat: '126 + 279', jawab: 'Jumlah tin biskut ialah 405.', semak: 'Semak: 405 − 279 = 126' }); } },
mJagung: { tj: 'Baki Jagung', sp: '2.5.2', hlm: 78, c: 'Baca bersama-sama.', m() { const L = Lazim('−', [374, 96]); masalah({ gbr: '<svg width="84" height="120" viewBox="0 0 84 120" style="flex:none" aria-hidden="true"><ellipse cx="42" cy="48" rx="22" ry="44" fill="#FFC21A"/><path d="M34 12v72M50 12v72M22 34h40M20 50h44M22 66h40" stroke="#E09B00" stroke-width="3"/><path d="M42 118Q2 96 10 46q18 22 32 72zM42 118Q82 96 74 46 56 68 42 118z" fill="#4FB83D"/></svg>', cerita: 'Husin petik 374 tongkol jagung. Dia jual 96 tongkol. Berapakah bakinya?', diberi: 'ada 374, jual 96', dicari: 'baki jagung', rajah: bar([[96, '96', '#CDE9FF'], [278, 'baki', '#C7A6F0']], '374'), L: [L], ayat: '374 − 96', jawab: 'Baki jagung ialah 278 tongkol.', semak: 'Semak: 278 + 96 = 374' }); } },
mPeket: { tj: 'Peket Biskut', sp: '2.5.2', hlm: 118, c: 'Baca bersama-sama.', m() { const p = s => `<span style="display:grid;place-items:center;background:#8A4518;color:#fff;border-radius:12px;width:${s}px;height:${s * .62}px;font-size:${s * .34}px;flex:none">8</span>`; masalah({ gbr: `<span style="display:grid;grid-template-columns:repeat(2,86px);gap:8px;flex:none">${p(86).repeat(4)}</span>`, cerita: 'Arif beli 4 peket biskut. Setiap peket ada 8 keping. Berapakah jumlahnya?', diberi: '4 peket, 8 keping setiap satu', dicari: 'jumlah biskut', rajah: NL(8, 4, 4, { w: 560 }), L: [Teks(['8 + 8 + 8 + 8', '4 × 8 = 32'], 32)], ayat: '4 × 8', jawab: 'Jumlah biskut ialah 32 keping.', semak: 'Sama banyak setiap peket: darab.' }); } },
mIkan: { tj: 'Balang Ikan', sp: '2.5.2', hlm: 119, c: 'Baca bersama-sama.', m() { const L = Bahagi(12, 4); masalah({ gbr: `<span style="flex:none">${BALANGI(OB.ikan.repeat(4))}</span>`, cerita: 'Umar ada 12 ekor ikan. Dia masukkan 4 ekor ke dalam setiap balang. Berapakah balangnya?', diberi: '12 ekor, 4 setiap balang', dicari: 'bilangan balang', rajah: `<span style="display:flex;gap:14px;justify-content:center">${BALANGI(OB.ikan.repeat(4)).repeat(3)}</span>`, L: [L], ayat: '12 ÷ 4', jawab: 'Ada 3 balang.', semak: 'Semak: 3 × 4 = 12' }); } },
mCerita: { tj: 'Lengkapkan Cerita', sp: '2.5.1', hlm: 76, c: 'Isi cerita ikut ayat matematik.', m() {
  const Q = [['295 − 188 = 107', 'Ada [[295]] buah buku. [[188]] buah ialah buku cerita. Baki [[107]] buah ialah novel.', ['295', '188', '107']], ['4 × 3 = 12', 'Ada [[4]] kapal terbang mainan. Setiap satu ada [[3]] orang. Semuanya [[12]] orang.', ['4', '3', '12']], ['83 ÷ 10 = 8 baki 3', 'Ada [[83]] biji manggis. Ikat <span class="nw">sepuluh-sepuluh</span>. Dapat [[8]] ikat. Baki [[3]] biji.', ['83', '8', '3']]]; let q = 0; const mula = () => isiCerita(...Q[q], () => { if (++q === Q.length) siap('Baca cerita itu bersama-sama.'); else { betul(); lepas(1800, () => { mula(); cakap('Cerita yang ini pula.'); }); } }); mula();
} },
mReka: { tj: 'Reka Cerita', sp: '2.5.1', hlm: 77, c: 'Reka cerita! Tekan untuk kata kunci.', m() { bukaKad([['416 − 123<br>= 293', 'baki'], ['104 + 120 + 135<br>= 359', 'jumlah'], ['6 × 10<br>= 60', 'setiap'], ['28 ÷ 7<br>= 4', 'sama banyak']].map(([a, b]) => [`<span style="font-size:31px;display:block;line-height:1.35;white-space:nowrap">${a}</span>`, `<span style="font-size:30px;background:#fff;border-radius:12px;padding:4px 16px;display:block;white-space:nowrap">${b}</span>`])); } },
cMasalah: { tj: 'Cuba Jawab', sp: '2.5.2', hlm: 121, c: 'Pilih ayat, kemudian kira.', m() { soalR([['', 'Amni ada 122 gelang. Divani ada 176.<br>Berapakah jumlahnya?', '122 + 176', ['122 + 176', '176 − 122'], 'Jumlah: tambah.'], ['', '122 + 176 = ?', '298', ['288', '298', '398'], 'Tambah sa, puluh, ratus.'], ['', '48 keping foto. 6 buah album.<br>Sama banyak setiap album.', '48 ÷ 6', ['48 × 6', '48 ÷ 6', '48 − 6'], 'Kongsi sama banyak: bahagi.'], ['', '48 ÷ 6 = ?', '8', ['6', '7', '8'], '? × 6 = 48'], ['', '3 kotak kek. Setiap kotak 5 biji.<br>Berapakah jumlahnya?', '15', ['8', '15', '35'], '3 × 5 = ?'], ['', '96 buku ke dalam 10 beg.<br>Berapakah bakinya?', '6', ['4', '6', '9'], '9 × 10 = 90']]); } },
ingat8: { tj: 'Ingat!', sp: '2.5.2', hlm: 79, c: 'Salin dalam buku.', m() { ingat(['<span><mark>jumlah</mark> tambah</span> <span><mark>baki</mark> <mark>beza</mark> tolak</span>', '<span><mark>setiap</mark> sama banyak: darab</span>', '<span><mark>kongsi</mark> <mark>kumpul</mark> bahagi</span>', '<span>Lukis rajah, kira, kemudian semak</span>']); } }
};

/* ==================== SUBTOPIK (ikut tajuk kecil buku teks) ==================== */
const SUB = [
  { nama: 'Tambah Dua Nombor', w: '#8FD8F7', i: '+', s: ['tLompat', 'tDekak', 'tLazim', 'tSusun', 'cTambah', 'ingat1'] },
  { nama: 'Tambah Lagi', w: '#FFC4D6', i: '139 + 8', s: ['uKumpul', 'uCara', 'uLazim', 'uMudah', 'uTiga', 'cTambah2', 'ingat2'] },
  { nama: 'Tolak', w: '#BFD9FF', i: '−', s: ['oLompat', 'oBeza', 'oSilang', 'oLazim', 'cTolak', 'ingat3'] },
  { nama: 'Tolak Lagi', w: '#BFE8A8', i: '173 − 39', s: ['pTukar', 'pLazim', 'pSifar', 'pMudah', 'pTurut', 'cTolak2', 'ingat4'] },
  { nama: 'Darab dan Sifir', w: '#FFD98A', i: '×', s: ['dKumpul', 'dPusing', 'dSifir', 'dKhas', 'dCari', 'cSifir', 'ingat5'] },
  { nama: 'Bahagi dan Sifir Bahagi', w: '#A9E4E8', i: '÷', s: ['bKumpul', 'bKongsi', 'bTolak', 'bBalik', 'bSifir', 'bKhas', 'cBahagi', 'ingat6'] },
  { nama: 'Bahagi Lagi', w: '#E3CCFF', i: 'baki', s: ['rKad', 'rMangga', 'rLazim', 'rBetul', 'rRoda', 'rPuluh', 'cBahagi2', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['mBiskut', 'mJagung', 'mPeket', 'mIkan', 'mCerita', 'mReka', 'cMasalah', 'ingat8'] }
];
mulaNota();
