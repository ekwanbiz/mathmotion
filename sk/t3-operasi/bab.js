'use strict';
/* Tahun 3 · Bab 2: Operasi Asas. Buku teks Jilid 1 hlm 27–80.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 3 · Bab 2', tajuk: 'Operasi Asas' };

/* ==================== ENJIN BENTUK LAZIM ====================
   Semua digit, simpanan (bawa) dan tukaran dikira di sini, tidak ditaip.
   Lazim('+'|'−'|'×', [nombor...]) dan Bahagi(a, b) memulangkan {html, ev, buat(e), hasil}: ev = senarai langkah. */
let _id = 0;
const N0 = h => `<span class="nw">${h}</span>`;
const tmp = (c, n) => TMP[4 - n + c] || 'puluh ribu', kls = (c, n) => KLS[4 - n + c] || '';
const T = (c, n) => `<span class="${kls(c, n)}">${tmp(c, n)}</span>`;
// grid nilai tempat. baris: [{d: digit, s: simbol, g: garis di atas}]
function petak(id, n, baris, { m = 1, kpl = true, c = 72, h = 60 } = {}) {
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
    ev.push({ j: 'isi', c: i, v, h, r: br, kata: `${f(k)} ${T(i, n)} ÷ ${f(b)} = ${v} ${T(i, n)}${s ? ` baki ${f(s)}` : ''}`, tip: `Berapa kali ${f(b)} dalam ${f(k)}?` });
    ev.push({ j: 'turun', c: i, r: br + 1, s: i < n - 1 ? String(s) + d[i + 1] : String(s), e: i < n - 1 ? i + 1 : i, akhir: i === n - 1, kata: i < n - 1 ? `Baki ${f(s)}. Turunkan ${d[i + 1]}.` : s ? `Baki ${f(s)}.` : 'Tiada baki.' });
    if (i < n - 1) k = s * 10 + +d[i + 1]; br += 2;
  }
  const tg = 34 + (br - 1) * G + 14, lb = x(n - 1) + W / 2 + 12, t = Math.min(o.t || 400, tg);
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
/* ---------- lukisan kecil ---------- */
const TOPI = w => `<svg width="50" height="34" viewBox="0 0 50 34" aria-hidden="true"><path d="M7 24Q7 4 24 4t17 20z" fill="${w}"/><path d="M4 24h42q3 7-5 7H9q-8 0-5-7z" fill="#23304A"/></svg>`;
const IKAN = (w = '#FF7A1A', s = 58) => `<svg width="${s}" height="${s * .6}" viewBox="0 0 60 36" aria-hidden="true"><path d="M42 18 58 5v26z" fill="${w}"/><ellipse cx="25" cy="18" rx="23" ry="14" fill="${w}"/><circle cx="13" cy="14" r="4.5" fill="#fff"/><circle cx="12" cy="14" r="2.3" fill="#23304A"/><path d="M27 8q8 10 0 20" stroke="#fff" stroke-width="3" fill="none"/></svg>`;
const KEK = (a = '') => `<svg width="56" height="56" viewBox="0 0 56 56" class="${a}" aria-hidden="true"><path d="M12 28h32l-5 24H17z" fill="#F2B45C"/><path d="M20 30l2 22M28 30v22M36 30l-2 22" stroke="#C97F1F" stroke-width="2.5"/><path d="M8 28q-2-12 9-13Q20 4 30 6q10 1 11 10 10 2 7 12z" fill="#7A4326"/><circle cx="29" cy="7" r="5" fill="#E63946"/></svg>`;
const LIMAU = `<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="16" r="12" fill="#FF9F1C"/><path d="M15 5q6-6 9 0-5 3-9 0z" fill="#2F8A22"/></svg>`;
const BUKUK = (w = '#2F86DE') => `<svg width="70" height="88" viewBox="0 0 70 88" aria-hidden="true"><rect x="6" y="4" width="58" height="80" rx="6" fill="${w}"/><path d="M14 4v80" stroke="#fff" stroke-width="4"/><path d="M42 16 24 46h14l-6 26 22-34H40z" fill="#FFE27A"/></svg>`;
const BALANG = n => `<svg width="76" height="96" viewBox="0 0 76 96" aria-hidden="true"><rect x="14" y="4" width="48" height="16" rx="5" fill="#E63946"/><rect x="6" y="20" width="64" height="72" rx="14" fill="#FFF6E3" stroke="#8A5A2B" stroke-width="4"/><g fill="#D9A066">${[[22, 76], [38, 76], [54, 76], [22, 62], [38, 62], [54, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g><text x="38" y="46" text-anchor="middle" font-size="22" style="font-family:Nunito;font-weight:900" fill="#23304A">${n}</text></svg>`;
const KOTAK = `<svg width="84" height="74" viewBox="0 0 84 74" aria-hidden="true"><path d="M8 24h68v44H8z" fill="#D9A066"/><path d="M8 24 18 8h48l10 16z" fill="#B97A3C"/><path d="M36 8h12v28H36z" fill="#FFE9B8"/></svg>`;
const POKOK = `<svg width="96" height="110" viewBox="0 0 96 110" aria-hidden="true"><path d="M42 60h12v46H42z" fill="#8A5A2B"/><circle cx="48" cy="40" r="34" fill="#4FB83D"/><circle cx="24" cy="52" r="18" fill="#3FA02F"/><circle cx="72" cy="52" r="18" fill="#3FA02F"/><g fill="#C97F1F"><ellipse cx="36" cy="40" rx="5" ry="9"/><ellipse cx="60" cy="34" rx="5" ry="9"/><ellipse cx="50" cy="56" rx="5" ry="9"/></g></svg>`;
const BOTOL = w => `<svg width="44" height="104" viewBox="0 0 44 104" aria-hidden="true"><rect x="15" y="2" width="14" height="14" rx="3" fill="#23304A"/><path d="M15 16h14v12q11 6 11 20v44q0 10-10 10H14Q4 102 4 92V48q0-14 11-20z" fill="${w}"/><rect x="4" y="54" width="36" height="26" fill="#fff"/></svg>`;
const POSKAD = `<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect x="3" y="3" width="114" height="78" rx="8" fill="#fff" stroke="#23304A" stroke-width="3"/><path d="M8 60 34 30l20 22 14-14 26 28H8z" fill="#4FB83D"/><circle cx="92" cy="24" r="11" fill="#FFC21A"/><path d="M8 66h104v10H8z" fill="#3FA7F5"/></svg>`;

/* ==================== SLAID ==================== */
const A = {
/* ---------- 1 Tambah ---------- */
tBilang: { tj: '1 382 + 6', sp: '2.1.1', hlm: 28, c: '1 382 burung, 6 gajah. Bilang terus!', m() {
  let j = 0; const g = garis(1382, 1388, 1, v => v <= 1382 + j);
  papar('<div style="width:100%;display:flex;justify-content:center"></div>'); papar('<button type="button" class="bt u" id="lp">+ 1</button>');
  const G = P.children[1], l = () => { G.innerHTML = `<svg class="garis" viewBox="0 -60 900 210" role="img" aria-label="Garis nombor">${g.svg('').replace(/^<svg[^>]*>|<\/svg>$/g, '')}${Array.from({ length: j }, (_, i) => `<path d="M${g.x(1382 + i)} 72q${66} -70 ${133} 0" fill="none" stroke="#E0325C" stroke-width="5"/><text x="${g.x(1382 + i) + 66}" y="26" text-anchor="middle" font-size="28">+1</text>`).join('')}<use href="#katak" x="${g.x(1382 + j) - 36}" y="${j < 6 ? 14 : 14}" width="72" height="60"/></svg>`; }; l();
  $('#lp').onclick = () => { if (j > 5) return; j++; ton(420 + j * 60); l(); cakap(f(1382 + j)); if (j === 6) { $('#lp').outerHTML = H('1 382 + 6 = 1 388'); siap('Jumlah 1 388 ekor!'); } };
} },
tLazim: { tj: 'Tambah: Bentuk Lazim', sp: '2.1.1', hlm: 29, c: '1 382 + 15. Mula menambah daripada sa.', m() { const L = Lazim('+', [1382, 15]); belajar([ajar(L), ...jalan(L), akhir('1 382 + 15 = 1 397')]); } },
tKumpul: { tj: 'Kumpul 10 sa', sp: '2.1.1', hlm: 32, c: '2 148 keping jubin. Pasang 4 lagi.', m() {
  const L = Lazim('+', [2148, 4]); let t = 0; papar(`<div class="kerja"><div id="pp"></div>${L.html}</div>`); papar('<button type="button" class="bt u" id="tk">+ 4 sa</button>');
  const sa = (a, b) => `<div style="display:grid;gap:10px;justify-items:center"><div style="display:grid;grid-template-columns:repeat(5,26px);gap:4px;padding:6px;border-radius:12px;${a === 10 ? 'border:4px dashed #E0325C' : 'border:4px solid transparent'}">${bl(3).repeat(a)}</div><div style="display:flex;gap:4px;min-height:26px">${bl(3).repeat(b)}</div></div>`;
  const l = d => $('#pp').innerHTML = papan(d, [160, 90, 130, 190]); l([2, 1, 4, 8]);
  $('#tk').onclick = () => { t++; if (t === 1) { l([2, 1, 4, sa(10, 2)]); $('#pp').querySelectorAll('.n')[3].textContent = '12'; $('#tk').textContent = 'Tukar 10 sa'; betul('8 sa + 4 sa = 12 sa'); }
    else if (t === 2) { l([2, 1, 5, 2]); L.buat(L.ev[0]); $('#tk').textContent = 'Lengkapkan'; betul('10 sa jadi 1 puluh!'); }
    else { L.ev.slice(1).forEach(e => L.buat(e)); $('#tk').outerHTML = H('2 148 + 4 = 2 152'); siap('Jumlah 2 152 keping.'); } };
} },
tLazim2: { tj: '3 215 + 1 997', sp: '2.1.1', hlm: 34, c: 'Lebih 10? Bawa ke sebelah kiri.', m() { const L = Lazim('+', [3215, 1997]); belajar([ajar(L), ...jalan(L), akhir('3 215 + 1 997 = 5 212')]); } },
tMudah: { tj: 'Cara 2: Jadikan 2 000', sp: '2.1.1', hlm: 34, c: '1 997 hampir dengan berapa?', m() {
  const k = (a, id) => `<div style="display:grid;gap:10px;justify-items:center"><span class="lb" style="min-width:190px;font-size:52px">${a}</span><div id="${id}" style="min-height:150px;display:grid;gap:8px;justify-items:center"></div></div>`;
  const s = (id, t, h, w) => () => $(id).innerHTML = `<span class="muncul" style="font-size:38px;color:${w}">↓ ${t}</span><span class="lb muncul" style="min-width:190px;font-size:52px;background:#FFE27A">${h}</span>`;
  belajar([() => papar(`<div class="kerja" style="align-items:flex-start">${k('3 215', 'k1')}<span class="besar" style="font-size:60px">+</span>${k('1 997', 'k2')}</div>`),
    () => { s('#k2', '+ 3', '2 000', '#8A1FB8')(); cakap('1 997 tambah 3 jadi 2 000.'); }, () => { s('#k1', '− 3', '3 212', '#8A1FB8')(); cakap('3 215 tolak 3 jadi 3 212.'); }, () => { papar(H('3 212 + 2 000 = 5 212')); cakap('Jawapan sama, lebih pantas!'); }]);
} },
tTiga: { tj: 'Tambah Tiga Nombor', sp: '2.1.2', hlm: 37, c: 'Roti jagung, vanila, coklat. Berapa jumlah?', m() {
  const L = Lazim('+', [2406, 302, 54], { h: 56 }); const [e0, ...E] = jalan(L), pd = on => [0, 2].forEach(r => { const b = P.querySelector(`.lz [data-r="${r}"][data-c="3"]`); b.style.cssText = on ? 'background:#FFE27A;border-radius:12px' : ''; });
  belajar([ajar(L), () => { pd(1); kotak('6 + 4 = 10'); cakap('Jadikan 10 dahulu.'); }, () => { pd(0); e0(); }, ...E, akhir('2 406 + 302 + 54 = 2 762')]);
} },
cTambah: { tj: 'Cuba Ini', sp: '2.1.1', hlm: 35, c: '', m() { cubaKira([cL('+', [5172, 19]), cL('+', [3702, 4985]), cL('+', [4820, 152, 7]), cL('+', [5602, 46], { cari: 1 }), cL('+', [7654, 367], { cari: 1 })]); } },
ingat1: { tj: 'Ingat!', sp: '2.1.1', hlm: 32, c: 'Salin dalam buku.', m() { ingat(['<span>Susun ikut <mark>nilai tempat</mark></span>', '<span>Mula menambah daripada <span class="s">sa</span></span>', '<span><span class="s">10 sa</span> = <span class="p">1 puluh</span></span> <span><span class="p">10 puluh</span> = <span class="t">1 ratus</span></span>', '2 148 + 4 = 2 152']); } },
/* ---------- 2 Tolak ---------- */
oSilang: { tj: '4 927 − 805', sp: '2.2.1', hlm: 40, c: 'Tekan blok: tolak 8 ratus dan 5 sa.', m() {
  const D = [4, 9, 2, 7], M = [0, 8, 0, 5], s = [0, 0, 0, 0], z = [1, 1, 1, 2.15];
  papar(papan(D.map((x, i) => (M[i] ? `<button type="button" class="bk" data-i="${i}" aria-label="Tolak 1 ${TMP[i]}">${bl(i, z[i])}</button>` : bl(i)).repeat(x)), [180, 220, 130, 260]));
  const n = P.querySelectorAll('.n'); D.forEach((x, i) => n[i].textContent = x);
  klik('.bk', b => { const i = +b.dataset.i; if (b.classList.contains('sl')) return; if (s[i] === M[i]) { goyang(b); return silap(`Cukup ${M[i]} ${TMP[i]}.`); } b.classList.add('sl'); s[i]++; n[i].textContent = D[i] - s[i]; ton(700 - s[i] * 40); cakap(`Tolak ${s[i]} ${TMP[i]}.`);
    if (s[1] === 8 && s[3] === 5 && !P.querySelector('.hasil')) { papar(H('4 927 lebih 4 122 daripada 805')); siap('4 927 − 805 = 4 122'); } });
} },
oLazim: { tj: '8 472 − 3 441', sp: '2.2.1', hlm: 41, c: 'Berapakah kurang 3 441 daripada 8 472?', m() {
  const L = Lazim('−', [8472, 3441]), S = Lazim('+', [5031, 3441], { c: 58, h: 52, kpl: false });
  belajar([() => papar(`<div class="kerja">${L.html}<div class="kpt" style="min-width:300px"></div></div>`), ...jalan(L), () => { P.querySelector('.kerja').insertAdjacentHTML('beforeend', `<div class="muncul">${S.html}</div>`); semua(S); cakap('Semak dengan tambah. Betul!'); }]);
} },
oTukar: { tj: '1 245 − 7', sp: '2.2.1', hlm: 43, c: '1 245 orang murid. 7 orang berpindah.', m() {
  const L = Lazim('−', [1245, 7]); let t = 0; papar(`<div class="kerja"><div id="pp"></div>${L.html}</div>`); papar('<div class="baris"><button type="button" class="bt u" id="a1">Tolak 7 sa</button><button type="button" class="bt u" id="a2">Tukar 1 puluh</button></div>');
  const l = d => $('#pp').innerHTML = papan(d, [100, 150, 130, 190]); l([1, 2, 4, 5]);
  const sa = k => `<div style="display:grid;grid-template-columns:repeat(5,28px);gap:6px">${Array.from({ length: 15 }, (_, i) => `<span class="bk${i >= 15 - k ? ' sl' : ''}">${bl(3)}</span>`).join('')}</div>`, n = v => $('#pp').querySelectorAll('.n')[3].textContent = v;
  $('#a2').onclick = () => { if (t) return silap('Cukup. Terus tolak.'); t = 1; L.buat(L.ev[0]); l([1, 2, 3, sa(0)]); n(15); betul('5 sa + 10 sa = 15 sa'); };
  $('#a1').onclick = () => { if (!t) { goyang($('#a1')); return silap('5 sa tidak boleh tolak 7 sa.'); } l([1, 2, 3, sa(7)]); n(8); L.ev.slice(1).forEach(e => L.buat(e)); $('#a1').parentElement.outerHTML = H('1 245 − 7 = 1 238'); siap('15 sa − 7 sa = 8 sa'); };
} },
oLazim2: { tj: '1 283 − 790', sp: '2.2.1', hlm: 44, c: 'Dewasa 1 283, remaja 790. Kira beza.', m() { const L = Lazim('−', [1283, 790]); belajar([ajar(L), ...jalan(L), akhir('1 283 − 790 = 493')]); } },
oSifar: { tj: '8 000 − 1 203', sp: '2.2.1', hlm: 45, c: '0 sa tidak cukup. Tukar dari ribu.', m() { const L = Lazim('−', [8000, 1203], { h: 56 }); belajar([ajar(L), ...jalan(L), akhir('8 000 − 1 203 = 6 797'), () => { kotak('<span style="color:#8A1FB8">Cara 2:</span> 7 999 − 1 202 = 6 797'); cakap('Tolak 1 daripada kedua-duanya.'); }]); } },
oTurut: { tj: 'Tolak Berturut-turut', sp: '2.2.2', hlm: 48, c: '2 458 anak pokok. Dibeli 103, kemudian 12.', m() { const a = Lazim('−', [2458, 103], { c: 66 }), b = Lazim('−', [a.hasil, 12], { c: 66 }); belajar([() => papar('<div class="tny nw">2 458 − 103 − 12</div>'), ...bersambung(a, b), () => papar(H('Baki 2 343 batang'))]); } },
cTolak: { tj: 'Cuba Ini', sp: '2.2.2', hlm: 47, c: '', m() { cubaKira([cL('−', [5134, 5]), cL('−', [9425, 173]), cL('−', [7000, 3028]), c2(8729, '−', 14, '−', 603), cL('−', [7851, 6621], { cari: 1 })]); } },
ingat2: { tj: 'Ingat!', sp: '2.2.1', hlm: 43, c: 'Salin dalam buku.', m() { ingat(['<span>Mula menolak daripada <span class="s">sa</span></span>', '<span>Tidak cukup? <mark>Tukar</mark> <span class="p">1 puluh</span> kepada <span class="s">10 sa</span></span>', '<span><mark>baki</mark> <mark>beza</mark> <mark>lebih</mark> <mark>kurang</mark> guna tolak</span>', '<span>Semak dengan tambah</span>']); } },
/* ---------- 3 Tambah dan tolak ---------- */
bTopi: { tj: '15 + 20 − 3', sp: '2.5.1', hlm: 51, c: 'Tekan 3 topi yang dipakai.', m() {
  papar(`<div class="baris" style="gap:20px;flex-wrap:nowrap">${[[15, '#E63946', 'merah', 5], [20, '#2F86DE', 'biru', 7]].map(([n, w, t, k]) => `<div class="tg" style="padding:12px 16px"><h3>${n} topi ${t}</h3><div style="display:grid;grid-template-columns:repeat(${k},66px);gap:6px">${`<button type="button" class="bk tp" aria-label="Topi ${t}" style="border:0;background:#EEF4FB;border-radius:12px;height:66px;display:grid;place-items:center;position:relative">${TOPI(w)}</button>`.repeat(n)}</div></div>`).join('')}</div>`);
  const h = papar('<div class="hasil">15 + 20 = 35</div>'); let j = 0;
  klik('.tp', b => { if (j > 2 || b.classList.contains('sl')) return; b.classList.add('sl'); j++; ton(700 - j * 60); h.textContent = `35 − ${j} = ${35 - j}`; cakap(`${j} dipakai.`); if (j === 3) { h.textContent = '15 + 20 − 3 = 32'; siap('32 topi belum dipakai.'); } });
} },
bLazim: { tj: '8 728 − 524 + 39', sp: '2.5.1', hlm: 52, c: 'Kira dari kiri ke kanan.', m() { const a = Lazim('−', [8728, 524], { c: 66, h: 50 }), b = Lazim('+', [a.hasil, 39], { c: 66, h: 50 }); belajar([() => papar('<div class="tny nw">8 728 <span style="background:#FFE27A;border-radius:12px;padding:0 10px">− 524</span> + 39</div>'), ...bersambung(a, b), () => papar(H('8 728 − 524 + 39 = 8 243'))]); } },
bCara: { tj: 'Cara Mana Betul?', sp: '2.5.1', hlm: 52, c: '9 007 − 215 + 640. Cara mana betul?', m() {
  const o = { c: 44, h: 50, kpl: false }, a = Lazim('−', [9007, 215], o), b = Lazim('+', [a.hasil, 640], o), c = Lazim('+', [215, 640], o), d = Lazim('−', [9007, c.hasil], o);
  papar(`<div class="kerja">${[['Cara 1', a, b], ['Cara 2', c, d]].map(([t, x, y]) => `<button type="button" class="kad cr2" style="padding:10px 14px"><div style="font-size:30px">${t}</div><div class="kerja" style="gap:4px">${x.html}${ANAK}${y.html}</div></button>`).join('')}</div>`); [a, b, c, d].forEach(semua); P.querySelectorAll('.cr2 .lz').forEach(z => z.style.cssText += ';border-bottom:0;padding:4px'); let ok = false;
  klik('.cr2', (k, i) => { if (ok) return; if (i) { goyang(k); return silap('640 ditambah, bukan ditolak!'); } ok = true; k.classList.add('ok'); P.querySelectorAll('.cr2')[1].style.opacity = .45; papar(H('Tolak dahulu, kemudian tambah: 9 432')); siap(); });
} },
bSimbol: { tj: '+ atau − ?', sp: '2.5.1', hlm: 52, c: 'Tekan petak kuning. Kemudian Semak.', m() {
  const Q = [[3625, 574, 89, 3140], [6412, 1302, 247, 7467]]; let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:34px"></div>');
  const mula = () => { const [a, b, c, h] = Q[q], s = ['', '']; let tutup = false; w.innerHTML = `<div class="kerja" style="gap:16px;font-size:60px"><span class="nw">${f(a)}</span><button type="button" class="kad sm" aria-label="Simbol pertama">?</button><span class="nw">${f(b)}</span><button type="button" class="kad sm" aria-label="Simbol kedua">?</button><span class="nw">${f(c)} = ${f(h)}</span></div><button type="button" class="bt u" id="sk">Semak</button>`;
    w.querySelectorAll('.sm').forEach((k, i) => { k.style.cssText = 'width:92px;height:92px;padding:0;font-size:56px;background:#FFE27A'; k.onclick = () => { if (tutup) return; s[i] = s[i] === '+' ? '−' : '+'; k.textContent = s[i]; ton(s[i] === '+' ? 660 : 520); }; });
    $('#sk').onclick = () => { if (tutup) return; if (!s[0] || !s[1]) return silap('Isi dua-dua simbol.'); const v = [b, c].reduce((t, x, i) => s[i] === '+' ? t + x : t - x, a); if (v !== h) { w.querySelectorAll('.sm').forEach(goyang); return silap(`Dapat ${f(v)}, bukan ${f(h)}.`); } tutup = true; w.querySelectorAll('.sm').forEach(k => k.style.background = '#C9F2C2'); if (++q === Q.length) { $('#sk').remove(); siap(); } else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 1500); } }; };
  mula();
} },
cGabung: { tj: 'Cuba Ini', sp: '2.5.1', hlm: 52, c: '', m() { cubaKira([c2(56, '+', 12, '−', 27), c2(6052, '−', 300, '+', 81), c2(6240, '+', 517, '−', 389)]); } },
ingat3: { tj: 'Ingat!', sp: '2.5.1', hlm: 51, c: 'Salin dalam buku.', m() { ingat(['<span>Kira dari <mark>kiri ke kanan</mark></span>', '<span>15 + 20 − 3 <mark>tambah dahulu</mark></span>', '<span>8 728 − 524 + 39 <mark>tolak dahulu</mark></span>', '<span>Bawa jawapan pertama ke kiraan kedua</span>']); } },
/* ---------- 4 Darab ---------- */
dLompat: { tj: '3 × 12', sp: '2.3.1', hlm: 60, c: 'Setiap kotak ada 12 biji limau.', m() {
  let j = 0; papar(`<div class="baris" style="min-height:140px">${`<div class="kt" style="opacity:.45">${KOTAK.replace('width="84" height="74"', 'width="150" height="132"')}</div>`.repeat(3)}</div>`); papar('<div style="width:100%;display:flex;justify-content:center"></div>'); papar('<button type="button" class="bt u" id="lp">+ 12</button>');
  const K = P.children[1], G = P.children[2], g = garis(0, 36, 12, v => v <= j * 12), l = () => { G.innerHTML = `<svg class="garis" viewBox="0 -10 900 160" role="img" aria-label="Garis nombor 0 hingga 36">${g.svg('').replace(/^<svg[^>]*>|<\/svg>$/g, '')}${Array.from({ length: j }, (_, i) => `<path d="M${g.x(i * 12) + 4} 72Q${g.x(i * 12 + 6)} -20 ${g.x(i * 12 + 12) - 4} 72" fill="none" stroke="#E0325C" stroke-width="5"/><text x="${g.x(i * 12 + 6)}" y="60" text-anchor="middle" font-size="30">+12</text>`).join('')}</svg>`; }; l();
  $('#lp').onclick = () => { if (j > 2) return; j++; K.children[j - 1].outerHTML = (`<div class="muncul" style="background:#B97A3C;border-radius:14px;padding:10px;display:grid;grid-template-columns:repeat(4,30px);gap:6px">${LIMAU.repeat(12)}</div>`); ton(420 + j * 90); l(); cakap(`${j} kotak: ${j * 12} biji.`); if (j === 3) { $('#lp').outerHTML = H('12 + 12 + 12 = 3 × 12 = 36'); siap('36 biji limau!'); } };
} },
dLazim: { tj: '4 × 121', sp: '2.3.1', hlm: 61, c: 'Darab sa, puluh, kemudian ratus.', m() { const L = Lazim('×', [121, 4]); belajar([ajar(L), ...jalan(L), akhir('4 × 121 = 484')]); } },
dSepara: { tj: '2 013 × 2', sp: '2.3.1', hlm: 61, c: 'Darab ikut nilai tempat.', m() {
  const a = 2013, b = 2, D = String(a).split('').map(Number), S = D.map((x, i) => x * b * KUASA[i]).reverse(), T4 = ['sa', 'puluh', 'ratus', 'ribu'], jl = S.map((v, i) => v || '0'.repeat(i + 1));
  const isiB = (r, v) => String(v).padStart(4, ' ').split('').forEach((x, i) => { if (x !== ' ') P.querySelector(`.lz [data-r="${r}"][data-c="${i}"]`).innerHTML = `<span class="muncul">${x}</span>`; });
  belajar([() => papar(`<div class="kerja">${petak('sep', 4, [{ d: a }, { d: b, s: '×' }, { g: true }, {}, {}, { s: '+' }, { g: true }], { m: 0, h: 50 })}<div class="kpt"></div></div>`),
    ...jl.map((v, i) => () => { isiB(2 + i, v); kotak(`${b} × ${D[3 - i]} <span class="${KLS[3 - i]}">${T4[i]}</span>`); }), () => { isiB(6, a * b); akhir('2 013 × 2 = 4 026')(); cakap('Dekat dengan 4 000. Munasabah!'); }]);
} },
dSifar: { tj: 'Darab 10, 100, 1 000', sp: '2.3.1', hlm: 62, c: '', m() {
  const Q = [[596, 10], [78, 100], [10, 1000]]; let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:22px"></div>'), s0 = String;
  const mula = () => { const [a, b] = Q[q]; let z = 0, tutup = false; const u = s0(b).slice(1);
    w.innerHTML = `<div class="besar nw" style="font-size:88px">${a} × 1<span style="color:#8A1FB8">${b === 1000 ? ' 000' : u}</span></div><div class="besar nw" id="hz" style="font-size:88px;background:#fff;border-radius:26px;padding:12px 40px"></div><div class="baris"><button type="button" class="kad" data-v="0">+ 0</button><button type="button" class="kad" data-v="padam">− 0</button><button type="button" class="bt u" id="sk" style="min-height:80px">Semak</button></div>`;
    const l = () => $('#hz').innerHTML = f(s0(a) + '0'.repeat(z)).split('').map((c, i, r) => { const kanan = r.slice(i).filter(x => x !== ' ').length; return kanan <= z ? `<span style="color:#8A1FB8">${c}</span>` : c; }).join(''); l(); cakap('Berapa sifar perlu ditambah?');
    w.querySelectorAll('.kad').forEach(k => k.onclick = () => { if (tutup) return; z = Math.max(0, Math.min(4, z + (k.dataset.v === '0' ? 1 : -1))); ton(480 + z * 70); l(); });
    $('#sk').onclick = () => { if (tutup) return; if (z !== u.length) { goyang(w.querySelector('.kad')); return silap(`Ada berapa sifar pada ${f(b)}?`); } tutup = true; $('#hz').style.background = '#C9F2C2'; if (++q === Q.length) { w.lastElementChild.remove(); siap('10 × 1 000 = 10 000'); } else { betul(`${f(a)} × ${f(b)} = ${f(a * b)}`); setTimeout(() => { if (kini === ini) mula(); }, 1700); } }; };
  mula();
} },
cSifar: { tj: 'Cuba Ini', sp: '2.3.1', hlm: 62, c: 'Pilih jawapan.', m() { soal([['29 × 10 = ?', '290', ['29', '290', '2 900']], ['17 × 100 = ?', '1 700', ['170', '1 700', '7 100'], 'Dua sifar.'], ['100 × 80 = ?', '8 000', ['800', '880', '8 000'], 'Kira bilangan sifar.'], ['6 × ? = 6 000', '1 000', ['10', '100', '1 000']], ['? × 902 = 9 020', '10', ['10', '100', '1 000']]]); } },
cDarab: { tj: 'Cuba Ini', sp: '2.3.1', hlm: 62, c: '', m() { cubaKira([cL('×', [21, 5]), cL('×', [40, 8]), cL('×', [501, 6])]); } },
ingat4: { tj: 'Ingat!', sp: '2.3.1', hlm: 62, c: 'Salin dalam buku.', m() { ingat(['<span>12 + 12 + 12 = <mark>3 × 12</mark> = 36</span>', '<span>Darab <span class="s">sa</span>, <span class="p">puluh</span>, <span class="t">ratus</span>, <span class="r">ribu</span></span>', '<span>78 × <mark>10</mark> = 78<mark>0</mark></span> <span>78 × <mark>100</mark> = 7 8<mark>00</mark></span>', '<span>9 × <mark>1 000</mark> = 9 <mark>000</mark></span>']); } },
/* ---------- 5 Darab lagi ---------- */
eKumpul: { tj: '15 × 3', sp: '2.3.1', hlm: 63, c: '3 baris buku. Setiap baris ada 15.', m() {
  const L = Lazim('×', [15, 3]); let t = 0; const g = (n, k, r = '') => `<div style="display:grid;grid-template-columns:repeat(${k},26px);gap:4px;padding:5px;border-radius:10px;border:4px ${r ? 'dashed #E0325C' : 'solid transparent'}">${bl(3).repeat(n)}</div>`;
  papar(`<div class="kerja"><div id="pp"></div>${L.html}</div>`); papar('<button type="button" class="bt u" id="tk">Satukan</button>');
  const l = (p, s, a, b) => { $('#pp').innerHTML = papan([p, s], [0, 0, 220, 260]); $('#pp').querySelectorAll('.n').forEach((e, i) => e.textContent = [a, b][i]); };
  l(`<div style="display:grid;gap:14px">${`<div style="height:54px;display:grid;place-items:center">${bl(2, .74)}</div>`.repeat(3)}</div>`, `<div style="display:grid;gap:14px">${`<div style="height:54px;display:grid;place-items:center">${g(5, 5)}</div>`.repeat(3)}</div>`, '1 × 3', '5 × 3');
  $('#tk').onclick = () => { t++; if (t === 1) { l(3, g(10, 5, 1) + g(5, 5), 3, 15); $('#tk').textContent = 'Tukar 10 sa'; betul('3 × 5 sa = 15 sa'); } else if (t === 2) { l(4, 5, 4, 5); L.buat(L.ev[0]); $('#tk').textContent = 'Lengkapkan'; betul('10 sa jadi 1 puluh!'); } else { L.buat(L.ev[1]); $('#tk').outerHTML = H('15 × 3 = 45'); siap('3 puluh + 1 puluh = 4 puluh'); } };
} },
eLazim: { tj: '6 × 44', sp: '2.3.1', hlm: 64, c: '6 buah bas. Setiap bas 44 orang murid.', m() { const L = Lazim('×', [44, 6]); belajar([ajar(L), ...jalan(L), akhir('6 × 44 = 264')]); } },
eKekisi: { tj: 'Cara 2: Kekisi', sp: '2.3.1', hlm: 64, c: '109 × 7. Satu digit, satu petak.', m() {
  const a = 109, b = 7, D = String(a).split('').map(Number), S = 118, x = i => 20 + i * S, pd = D.map(d => String(d * b).padStart(2, '0'));
  const t = (X, Y, v, w = '#23304A', z = 46) => `<text class="muncul" x="${X}" y="${Y}" text-anchor="middle" font-size="${z}" fill="${w}">${v}</text>`, V = () => P.querySelector('.gbr');
  // jumlah setiap pepenjuru dari kanan
  const pj = D.map((_, i) => +pd[i][1] + (i < D.length - 1 ? +pd[i + 1][0] : 0)), depanSifar = +pd[0][0];
  const tambah = h => () => V().insertAdjacentHTML('beforeend', h);
  belajar([() => papar(`<svg class="gbr" width="${Math.round((S * 4 + 70) * .92)}" height="322" viewBox="-30 0 ${S * 4 + 70} 350" style="background:#fff;border-radius:22px" role="img" aria-label="Kekisi 109 darab 7">${D.map((d, i) => `<rect x="${x(i)}" y="12" width="${S}" height="70" fill="${['#E3F0FD', '#E2F5E5', '#FFEDD9'][i]}" stroke="#23304A" stroke-width="4"/>${t(x(i) + S / 2, 64, d)}<rect x="${x(i)}" y="82" width="${S}" height="${S + 20}" fill="#fff" stroke="#23304A" stroke-width="4"/><path d="M${x(i) + S} 82 ${x(i) - 26} ${82 + (S + 20) * 1.22}" stroke="#23304A" stroke-width="4"/>`).join('')}<rect x="${x(3)}" y="12" width="${S}" height="70" fill="#FFF3B0" stroke="#23304A" stroke-width="4"/>${t(x(3) + S / 2, 64, '×')}<rect x="${x(3)}" y="82" width="${S}" height="${S + 20}" fill="#FFF3B0" stroke="#23304A" stroke-width="4"/>${t(x(3) + S / 2, 168, b)}</svg>`),
    ...[2, 1, 0].map(i => () => { tambah(t(x(i) + 34, 134, pd[i][0]) + t(x(i) + S - 32, 204, pd[i][1]))(); cakap(`${b} × ${D[i]} = ${pd[i][0] === '0' ? D[i] * b : pd[i]}`); }),
    () => { tambah(pj.map((v, i) => t(x(i) + 12, 306, v, ['#1668B8', '#1F7A3A', '#B65200'][i], 54)).join(''))(); cakap('Tambah ikut garis serong.'); }, () => papar(H('109 × 7 = 763'))]);
} },
eNilai: { tj: '576 × 8', sp: '2.3.1', hlm: 65, c: 'Darab setiap bahagian.', m() {
  papar(`<table><tr><td class="k"><span class="sel" style="width:120px">×</span></td>${[500, 70, 6].map((v, i) => `<td><span class="sel ${KLS[i + 1]}" style="width:190px">${v}</span></td>`).join('')}</tr></table>`); papar('<div class="hasil">Darab dengan 8</div>');
  isi({ barisan: [500, 70, 6].map(v => ({ k: f(v * 8) })), pilihan: ['4 000', '400', '560', '56', '48'], antara: '+', petak: x => `<span class="nw">${x}</span>`, tamat() { P.querySelectorAll('.lb').forEach((l, i) => { l.style.minWidth = '170px'; l.classList.add(KLS[i + 1]); }); papar(H(`576 × 8 = ${f(576 * 8)}`)); siap('4 000 + 560 + 48 = 4 608'); } });
} },
eSemak: { tj: 'Siapa Betul?', sp: '2.3.1', hlm: 65, c: 'Kiraan siapa betul?', m() {
  const o = { c: 62, h: 58, kpl: false }, B2 = Lazim('×', [1032, 5], o); let ok = false;
  const S2 = petak('slh', 4, [{ d: 1032 }, { d: 5, s: '×' }, { d: 6000, g: true }], { m: 1, ...o });
  papar(`<div class="kerja">${[['Asin', S2], ['Adila', B2.html]].map(([n, h]) => `<button type="button" class="kad kr"><div style="font-size:32px;margin-bottom:6px">${n}</div>${h}</button>`).join('')}</div>`); semua(B2); P.querySelectorAll('.kr .lz').forEach(z => z.style.borderBottom = 0);
  [1, 2, 1].forEach((v, i) => P.querySelector(`#slh [data-t="${i}"]`).innerHTML = v);
  klik('.kr', (k, i) => { if (ok) return; if (!i) { goyang(k); return silap('5 × 0 ratus = 0. Tambah 1 sahaja.'); } ok = true; k.classList.add('ok'); P.querySelectorAll('.kr')[0].style.opacity = .45; papar(H('1 032 × 5 = 5 160')); siap(); });
} },
cDarab2: { tj: 'Cuba Ini', sp: '2.3.1', hlm: 65, c: '', m() { cubaKira([cL('×', [67, 6]), cL('×', [209, 3]), cL('×', [2015, 4]), cL('×', [1108, 9])]); } },
ingat5: { tj: 'Ingat!', sp: '2.3.1', hlm: 63, c: 'Salin dalam buku.', m() { ingat(['<span><span class="s">24 sa</span> = <span class="p">2 puluh</span> <span class="s">4 sa</span></span>', '<span>Darab dahulu, kemudian <mark>tambah simpanan</mark></span>', '<span>6 × 44 = 264</span>', '<span>3 × 12 <mark>sama dengan</mark> 12 × 3</span>']); } },
/* ---------- 6 Bahagi ---------- */
gAgih: { tj: '24 ÷ 2', sp: '2.4.1', hlm: 66, c: '24 biji batu. 2 balang sama banyak.', m() {
  let j = 0; const W5 = ['#E63946', '#2F86DE', '#4FB83D', '#FFC21A', '#8E5BD0'], bt = (i, z = 34) => `<svg width="${z}" height="${z * .8}" viewBox="0 0 34 27" aria-hidden="true"><ellipse cx="17" cy="14" rx="15" ry="11" fill="${W5[i % 5]}"/><ellipse cx="12" cy="9" rx="5" ry="3" fill="#ffffff90"/></svg>`;
  papar('<div class="kerja"><div class="tg" style="width:330px"><h3>batu</h3><div id="lg" style="display:grid;grid-template-columns:repeat(8,34px);gap:4px 8px;height:104px;align-content:center;justify-content:center"></div><div class="n" id="tl"></div></div><div class="tg bg"></div><div class="tg bg"></div></div>');
  papar('<div style="width:100%;display:flex;justify-content:center"></div>'); papar('<button type="button" class="bt u" id="lp">Agih 1, 1</button>'); const G = P.children[2], g = garis(0, 24, 2, v => v % 10 === 0 || v === 24);
  const l = () => { $('#lg').innerHTML = Array.from({ length: 24 - 2 * j }, (_, i) => bt(i)).join(''); $('#tl').textContent = 24 - 2 * j; P.querySelectorAll('.bg').forEach((b, k) => { b.style.width = '230px'; b.innerHTML = `<h3>balang ${k + 1}</h3><div style="display:grid;grid-template-columns:repeat(4,36px);gap:2px 8px;height:104px;align-content:end;justify-content:center;border:5px solid #9CCBEA;border-top:0;border-radius:0 0 30px 30px;background:#EAF7FF;padding:8px;width:190px">${Array.from({ length: j }, (_, i) => bt(i)).join('')}</div><div class="n">${j}</div>`; });
    G.innerHTML = `<svg class="garis" viewBox="0 40 900 100" style="width:800px" role="img" aria-label="Garis nombor 0 hingga 24">${g.svg('').replace(/^<svg[^>]*>|<\/svg>$/g, '')}${Array.from({ length: j }, (_, i) => `<path d="M${g.x(24 - 2 * i)} 76q-33 -36 -66 0" fill="none" stroke="#E0325C" stroke-width="4"/>`).join('')}</svg>`; }; l();
  $('#lp').onclick = () => { if (j > 11) return; j++; ton(420 + j * 30); l(); cakap(`Tolak 2. Tinggal ${24 - 2 * j}.`); if (j === 12) { $('#lp').outerHTML = H('24 ÷ 2 = 12'); siap('12 biji dalam satu balang.'); } };
} },
gBlok: { tj: '45 ÷ 3', sp: '2.4.1', hlm: 66, c: 'Bahagi puluh dahulu.', m() {
  const L = Bahagi(45, 3), K = (p, s) => `<div style="display:flex;gap:10px;align-items:center;background:#fff;border:4px solid #23304A;border-radius:14px;width:230px;height:88px;padding:4px 12px">${bl(2).repeat(p)}${bl(3).repeat(s)}</div>`.repeat(3), l = (a, p, s) => $('#ag').innerHTML = `<div class="tg" style="width:210px;height:290px;justify-content:center"><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${a}</div></div><div style="display:grid;gap:10px">${K(p, s)}</div>`;
  const e = L.ev;
  belajar([() => { papar(`<div class="kerja"><div id="ag" style="display:flex;gap:18px"></div>${L.html}</div>`); l(bl(2).repeat(4) + bl(3).repeat(5), 0, 0); },
    () => { L.buat(e[0]); l(bl(2) + bl(3).repeat(5), 1, 0); cakap(e[0].kata); }, () => { L.buat(e[1]); l(bl(3).repeat(15), 1, 0); cakap('Tukar 1 puluh kepada 10 sa. Jadi 15 sa.'); }, () => { L.buat(e[2]); l('', 1, 5); cakap(e[2].kata); }, () => { L.buat(e[3]); papar(H('45 ÷ 3 = 15')); cakap('Tiada baki.'); }]);
} },
gLazim: { tj: '628 ÷ 4', sp: '2.4.1', hlm: 67, c: '628 biji donat dibungkus empat-empat.', m() { const L = Bahagi(628, 4); belajar([ajar(L), ...jalan(L), akhir('157 bungkusan donat')]); } },
gSifar: { tj: 'Bahagi 10, 100, 1 000', sp: '2.4.1', hlm: 69, c: '', m() {
  const Q = [[690, 10], [8600, 100], [7000, 1000]]; let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:22px"></div>');
  const mula = () => { const [a, b] = Q[q], n = String(b).length - 1; let z = 0, tutup = false; const potong = (v, k) => { const s = f(v), t = s.replace(/ /g, '').length; let j = 0; return [...s].map(c => c === ' ' ? ' ' : ++j > t - k ? `<span class="x" style="color:#8A1FB8">${c}</span>` : c).join(''); };
    const l = () => w.innerHTML = `<div class="besar nw" style="font-size:92px">${potong(a, z)} ÷ ${potong(b, z)}</div><div class="baris"><button type="button" class="kad" data-v="0">Potong 1 sifar</button><button type="button" class="kad" data-v="padam">Undur</button><button type="button" class="bt u" id="sk" style="min-height:80px">Semak</button></div>`;
    const pasang = () => { l(); w.querySelectorAll('.kad').forEach(k => { k.style.fontSize = '32px'; k.onclick = () => { if (tutup) return; if (k.dataset.v === '0' && z === n) { goyang(k); return silap('Sifar pembahagi sudah habis.'); } z = Math.max(0, z + (k.dataset.v === '0' ? 1 : -1)); ton(700 - z * 60); pasang(); }; });
      $('#sk').onclick = () => { if (tutup) return; if (z !== n) { goyang(w.querySelector('.kad')); return silap(`${f(b)} ada berapa sifar?`); } tutup = true; w.lastElementChild.remove(); w.insertAdjacentHTML('beforeend', H(`${f(a)} ÷ ${f(b)} = ${f(a / b)}`)); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 1900); } }; }; pasang(); cakap('Potong sifar sama banyak.'); };
  mula();
} },
gBaki: { tj: '29 ÷ 3', sp: '2.4.1', hlm: 70, c: '29 batang kapur ke dalam 3 bekas.', m() {
  let j = 0; const W = ['#FFC21A', '#6CCB7E', '#2F86DE', '#8E5BD0', '#FF7A1A'], kp = (n, h = 62) => Array.from({ length: n }, (_, i) => `<i style="display:block;width:12px;height:${h}px;border-radius:5px;background:${W[i % 5]}"></i>`).join('');
  papar('<div class="kerja"><div class="tg" style="width:360px"><h3>kapur</h3><div id="lg" style="display:flex;flex-wrap:wrap;gap:9px;height:170px;align-content:center;justify-content:center;width:320px"></div><div class="n" id="tl"></div></div><div id="bk" style="display:grid;gap:10px"></div></div>'); papar('<button type="button" class="bt u" id="lp">Agih 1, 1, 1</button>');
  const l = () => { $('#lg').innerHTML = kp(29 - 3 * j); $('#tl').textContent = 29 - 3 * j; $('#bk').innerHTML = `<div style="display:flex;align-items:center;gap:10px;background:#fff;border:5px solid #9CCBEA;border-radius:16px;width:360px;height:84px;padding:6px 14px"><span style="display:flex;gap:9px;flex:1">${kp(j)}</span><b style="font-size:38px">${j}</b></div>`.repeat(3); }; l();
  $('#lp').onclick = () => { if (j < 9) { j++; ton(420 + j * 40); l(); return cakap(j === 9 ? 'Tinggal 2. Boleh agih lagi?' : `Tinggal ${29 - 3 * j}.`); } $('#tl').innerHTML = '<span style="background:#FF8FB3;border-radius:12px;padding:2px 16px">baki 2</span>'; $('#lp').outerHTML = H('29 ÷ 3 = 9 baki 2'); siap('2 tidak cukup untuk 3 bekas.'); };
} },
gBaki10: { tj: 'Bahagi 9 768', sp: '2.4.1', hlm: 72, c: 'Teka dahulu. Kemudian tekan.', m() {
  const a = '9768', b = new Set(); papar('<div class="besar nw" id="bs" style="font-size:104px;letter-spacing:.06em;margin:18px 0">9 768</div>'); papar(`<div class="baris">${[10, 100, 1000].map(v => `<button type="button" class="kad" data-v="${v}">÷ ${f(v)}</button>`).join('')}</div>`); const h = papar('<div class="hasil" style="visibility:hidden;font-size:44px">9 768</div>');
  klik('.kad', k => { const v = +k.dataset.v, n = String(v).length - 1, q = a.slice(0, 4 - n), r = a.slice(4 - n); P.querySelectorAll('.kad').forEach(x => x.classList.toggle('pilih', x === k)); b.add(v); ton(500 + n * 80);
    $('#bs').innerHTML = `<span style="background:#C9F2C2;border-radius:18px;padding:0 14px">${f(q)}</span> <span style="background:#FFC4D6;border-radius:18px;padding:0 14px">${r}</span>`; h.style.visibility = ''; h.innerHTML = `9 768 ÷ ${f(v)} = <span style="color:#1B6B2F">${f(q)}</span> baki <span style="color:#A3124B">${+r}</span>`; cakap(`${f(v)} ada ${n} sifar. Asingkan ${n} digit.`); if (b.size === 3) siap(`${n} sifar: asingkan ${n} digit.`); });
} },
cBahagi: { tj: 'Cuba Ini', sp: '2.4.1', hlm: 72, c: '', m() { cubaKira([cB(840, 5), cB(5045, 5), cB(45, 2), cB(376, 6), cB(702, 8)]); } },
ingat6: { tj: 'Ingat!', sp: '2.4.1', hlm: 70, c: 'Salin dalam buku.', m() { ingat(['<span>Bahagi dari <mark>kiri</mark>: ratus, puluh, sa</span>', '<span>Bahagi, tolak, turunkan digit</span>', '<span>Yang tinggal ialah <mark>baki</mark>: 29 ÷ 3 = 9 baki 2</span>', '<span>8 6<mark>00</mark> ÷ 1<mark>00</mark> = 86</span>']); } },
/* ---------- 7 Kenal anu ---------- */
hIkan: { tj: 'Apa Itu Anu?', sp: '2.6.1', hlm: 57, c: 'Ada 7 ekor. Ayah masukkan beberapa ekor.', m() {
  const ak = (n, t) => `<div style="display:grid;gap:8px;justify-items:center"><div style="width:360px;height:170px;background:#CBEFFF;border:6px solid #fff;border-radius:14px 14px 24px 24px;display:flex;flex-wrap:wrap;gap:8px 14px;align-content:center;justify-content:center;padding:8px">${n}</div><span style="font-size:30px">${t}</span></div>`;
  belajar([() => papar(`<div class="kerja">${ak(IKAN().repeat(7), '7 ekor')}<span class="besar" style="font-size:64px">+</span><div style="display:grid;gap:8px;justify-items:center"><div style="width:190px;height:170px;border:6px dashed #23304A;border-radius:24px;background:#FFE27A;display:grid;place-items:center;font-size:90px">?</div><span style="font-size:30px">beberapa ekor</span></div></div>`),
    () => { P.querySelector('.kerja').insertAdjacentHTML('beforeend', `<span class="besar muncul" style="font-size:64px">=</span><span class="besar muncul" style="font-size:90px">10</span>`); cakap('Jumlah jadi 10 ekor.'); }, () => { papar(H('Anu ialah kuantiti yang tidak diketahui')); cakap('Anu: beberapa ekor ikan.'); }, () => { P.lastElementChild.outerHTML = `<div class="besar nw muncul" style="font-size:76px">7 + ${ANU()} = 10</div>`; cakap('7 tambah anu jadi 10.'); }]);
} },
hKek: { tj: '12 Tolak Anu', sp: '2.6.1', hlm: 58, c: '12 biji kek. Tinggal 9. Dimakan?', m() {
  const y = s => `<div class="besar nw muncul" style="font-size:62px;background:#fff;border-radius:22px;padding:10px 26px">12 − ${s} = 9</div>`;
  belajar([() => papar(`<div style="display:grid;grid-template-columns:repeat(6,64px);gap:6px;background:#A9B79A;border-radius:22px;padding:14px 20px" id="dk">${`<span>${KEK()}</span>`.repeat(12)}</div>`), () => { [...$('#dk').children].slice(9).forEach(e => { e.style.opacity = .18; }); cakap('Beberapa biji dimakan. Itu anu.'); }, () => papar(`<div class="baris" id="ay">${y(ANU())}</div>`), () => { $('#ay').insertAdjacentHTML('beforeend', y('△')); cakap('Anu boleh ditulis dengan simbol lain.'); }, () => $('#ay').insertAdjacentHTML('beforeend', y('☆'))]);
} },
hKomik: { tj: '3 Darab Anu', sp: '2.6.2', hlm: 77, c: '3 komik sama tebal. Jumlah 150 halaman.', m() {
  belajar([() => papar(`<div class="baris" style="gap:34px">${`<div style="display:grid;justify-items:center;gap:6px">${BUKUK()}<span class="lb" style="background:#FFE27A;min-width:80px;min-height:56px">?</span></div>`.repeat(3)}<span class="besar" style="font-size:70px">= 150</span></div>`), () => { papar(H('Anu: bilangan halaman setiap komik')); cakap('Apa yang tidak diketahui?'); }, () => { papar(`<div class="besar nw muncul" style="font-size:80px">3 × ${ANU()} = 150</div>`); cakap('3 darab anu sama dengan 150.'); }]);
} },
hPadan: { tj: 'Padankan Ayat', sp: '2.6.2', hlm: 59, c: 'Tekan cerita, kemudian ayat matematik.', m() {
  const M = [[IKAN('#5B6B8C', 72), '6 ikan patin, yang lain keli. Semua 11.', '6 + □ = 11'], ['<svg width="90" height="44" viewBox="0 0 90 44" aria-hidden="true"><g fill="#E9E1CF" stroke="#5E5546" stroke-width="2"><ellipse cx="18" cy="24" rx="13" ry="17"/><ellipse cx="45" cy="24" rx="13" ry="17"/><ellipse cx="72" cy="24" rx="13" ry="17"/></g><g fill="#5E5546"><circle cx="15" cy="18" r="3"/><circle cx="22" cy="28" r="3"/><circle cx="42" cy="28" r="3"/><circle cx="49" cy="18" r="3"/><circle cx="69" cy="18" r="3"/><circle cx="75" cy="30" r="3"/></g></svg>', 'Jual beberapa telur, 90 lagi. Jumlah 105.', '□ + 90 = 105'], ['<svg width="80" height="52" viewBox="0 0 80 52" aria-hidden="true"><g fill="#FFB703"><ellipse cx="26" cy="22" rx="16" ry="12"/><ellipse cx="52" cy="20" rx="16" ry="12"/></g><path d="M6 26h68l-9 24H15z" fill="#B97A3C"/></svg>', 'Beberapa mangga, 4 dimakan. Tinggal 14.', '□ − 4 = 14'], ['<svg width="84" height="52" viewBox="0 0 84 52" aria-hidden="true"><ellipse cx="42" cy="44" rx="40" ry="8" fill="#3FA7F5"/><path d="M26 24q12-10 22 2l14-14q2-8 9-5l9 4-10 1-16 22q-14 6-28-10z" fill="#fff" stroke="#23304A" stroke-width="2.5"/><path d="M40 36v10M46 35v10" stroke="#23304A" stroke-width="3"/></svg>', '15 bangau, beberapa terbang. Tinggal 12.', '15 − □ = 12']];
  let a = null, j = 0; papar(`<div class="baris" style="gap:12px;flex-wrap:nowrap">${M.map((m, i) => `<button type="button" class="kad sit a" data-n="${i}">${m[0]}<span>${m[1]}</span></button>`).join('')}</div>`);
  papar(`<div class="baris" style="gap:12px;flex-wrap:nowrap">${kocok([0, 1, 2, 3]).map(i => `<button type="button" class="kad ayt b" data-n="${i}">${M[i][2].replace('□', ANU(30))}</button>`).join('')}</div>`);
  klik('.a', b => { P.querySelectorAll('.a').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); cakap('Apakah anu?'); });
  klik('.b', b => { if (!a) return cakap('Pilih cerita dahulu.'); if (a.dataset.n !== b.dataset.n) { goyang(b); return silap(); } [a, b].forEach(x => { x.classList.remove('pilih'); x.classList.add('ok'); x.disabled = true; }); a = null; ++j === 4 ? siap() : betul(); });
} },
hBina: { tj: 'Bina Ayat Matematik', sp: '2.6.2', hlm: 79, c: '', m() {
  const Q = [['Beberapa fail. 20 sijil dalam satu fail. Jumlah 40 sijil.', ['□×20=40', '20×□=40'], ['□', '20', '40', '×', '÷', '=']], ['Sejumlah epal. 6 biji setiap beg. Dapat 30 beg.', ['□÷6=30'], ['□', '6', '30', '×', '÷', '=']], ['400 kain untuk beberapa pertubuhan. Setiap satu dapat 80.', ['400÷□=80'], ['□', '400', '80', '×', '÷', '=']]];
  let q = 0; const ini = kini, w = papar('<div class="cuba" style="gap:24px"></div>');
  const mula = () => { const [t, J, K] = Q[q]; let s = [], tutup = false; w.innerHTML = `<div class="kad kata" style="font-size:36px;max-width:1080px">${t}</div><div class="baris" id="rs">${'<span class="lb kos" style="min-width:120px;min-height:84px">?</span>'.repeat(5)}</div><div class="baris">${K.map(k => `<button type="button" class="kad" data-v="${k}">${k === '□' ? ANU(44) : k}</button>`).join('')}<button type="button" class="bt" id="pd" style="min-height:76px">Padam</button></div>`;
    const l = () => [...$('#rs').children].forEach((e, i) => { e.className = 'lb' + (s[i] ? '' : ' kos') + (i === s.length ? ' kini' : ''); e.innerHTML = s[i] ? (s[i] === '□' ? ANU(44) : s[i]) : '?'; e.style.fontSize = '50px'; }); l(); cakap('Kotak kuning ialah anu.');
    const bt = [...w.querySelectorAll('.kad[data-v]')], pulih = () => { s = []; bt.forEach(b => b.disabled = false); bt.forEach(b => b.style.opacity = ''); l(); }; $('#pd').onclick = () => { if (!tutup) pulih(); };
    bt.forEach(b => b.onclick = () => { if (tutup || s.length > 4) return; s.push(b.dataset.v); b.disabled = true; b.style.opacity = .3; ton(480 + s.length * 50); l(); if (s.length < 5) return; tutup = true;
      if (J.includes(s.join(''))) { [...$('#rs').children].forEach(e => e.style.background = '#C9F2C2'); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 1700); } } else { silap('Baca semula cerita.'); setTimeout(() => { if (kini === ini) { tutup = false; pulih(); } }, 1100); } }); };
  mula();
} },
ingat7: { tj: 'Ingat!', sp: '2.6.1', hlm: 57, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Anu</mark> ialah kuantiti yang tidak diketahui</span>', `<span>7 + ${ANU(36)} = 10</span> <span>12 − ${ANU(36)} = 9</span>`, `<span>3 × ${ANU(36)} = 150</span> <span>20 ÷ ${ANU(36)} = 5</span>`]); } },
/* ---------- 8 Selesaikan masalah ---------- */
mPoskad: { tj: 'Jumlah Poskad', sp: '2.7.3', hlm: 54, c: 'Baca bersama-sama.', m() {
  const L = Lazim('+', [3409, 965], { c: 66 }); masalah({ gbr: POSKAD, cerita: '3 409 keping poskad Malaysia. 965 keping poskad luar negara. Berapakah jumlahnya?', diberi: '3 409 dan 965 keping', dicari: 'jumlah poskad', rajah: bar([[3409, '3 409', '#FF9F45'], [965, '965', '#5AA9F0']], 'Jumlah'), L: [L], ayat: '3 409 + 965', jawab: `Jumlah poskad ialah ${f(L.hasil)} keping.`, semak: 'Semak: 4 374 − 965 = 3 409' });
} },
mAir: { tj: 'Baki Air Mineral', sp: '2.7.3', hlm: 56, c: 'Baca bersama-sama.', m() {
  const o = { c: 50, h: 50, kpl: false }, a = Lazim('+', [1340, 960], o), b = Lazim('−', [a.hasil, 1550], o);
  masalah({ gbr: BOTOL('#7CCBF2'), cerita: 'Ada 1 340 botol air. PIBG beri 960 botol lagi. 1 550 botol diagihkan. Berapakah bakinya?', diberi: '1 340, 960 lagi, 1 550 diagih', dicari: 'baki botol', rajah: bar([[1550, '1 550 diagih', '#FF9F45'], [750, 'baki', '#5AA9F0']], '1 340 + 960'), L: [a, b], ayat: '1 340 + 960 − 1 550', jawab: `Baki air mineral ialah ${f(b.hasil)} botol.`, semak: 'Tambah dahulu, kemudian tolak.' });
} },
mKoko: { tj: 'Pokok Koko', sp: '2.7.3', hlm: 75, c: 'Baca bersama-sama.', m() {
  const L = Lazim('×', [1670, 3], { c: 66 }), k = (n, t) => `<div style="display:flex;gap:6px;align-items:center;margin:6px 0"><span style="width:128px;white-space:nowrap">${t}</span>${'<span style="background:#BFE0FF;border:3px solid #1668B8;border-radius:10px;padding:4px 14px;white-space:nowrap">1 670</span>'.repeat(n)}</div>`;
  masalah({ gbr: POKOK, cerita: 'Ladang A ada 1 670 pokok koko. Ladang B ada 3 kali bilangan itu. Berapakah pokok di ladang B?', diberi: 'A: 1 670. B: 3 kali A', dicari: 'pokok di ladang B', rajah: k(1, 'Ladang A') + k(3, 'Ladang B'), L: [L], ayat: '3 × 1 670', jawab: `Ladang B ada ${f(L.hasil)} batang pokok.`, semak: 'Semak: 1 670 + 1 670 + 1 670 = 5 010' });
} },
mJus: { tj: 'Kotak Jus', sp: '2.7.3', hlm: 76, c: 'Baca bersama-sama.', m() {
  const L = Bahagi(9507, 8); masalah({ gbr: BOTOL('#5DBB4C'), cerita: 'Ada 9 507 botol jus. 8 botol dalam setiap kotak. Berapa kotak? Berapa bakinya?', diberi: '9 507 botol, 8 sekotak', dicari: 'bilangan kotak dan baki', rajah: `<div style="display:flex;align-items:center;gap:12px">${KOTAK}<span>8</span>${KOTAK}<span>8</span><span>…</span>${BOTOL('#5DBB4C').replace('width="44" height="104"', 'width="30" height="71"')}<span>baki?</span></div>`, L: [L], ayat: '9 507 ÷ 8', jawab: `${f(L.hasil)} kotak. Baki ${L.baki} botol.`, semak: 'Semak: 1 188 × 8 + 3 = 9 507' });
} },
mReka: { tj: 'Reka Cerita', sp: '2.7.1', hlm: 73, c: 'Reka cerita! Tekan untuk kata kunci.', m() { bukaKad([['6 321 + 869 = 7 190', 'jumlah'], ['4 000 − 2 115 = 1 885', 'baki'], ['16 × 4 = 64', 'setiap, jumlah'], ['528 ÷ 6 = 88', 'sama banyak']].map(([a, b]) => [`<span style="font-size:33px;display:block;line-height:1.3;white-space:nowrap">${a.replace(/ (=)/, '<br>$1')}</span>`, `<span style="font-size:29px;background:#fff;border-radius:12px;padding:4px 14px;display:block">${b}</span>`])); } },
mCerita: { tj: 'Lengkapkan Cerita', sp: '2.7.2', hlm: 53, c: 'Isi cerita ikut ayat matematik.', m() {
  isiCerita('6 240 − 4 800 = 1 440', 'Kilang ada [[6 240]] kotak biskut. [[4 800]] kotak disumbangkan. Baki [[1 440]] kotak.', ['6 240', '4 800', '1 440'], () => { betul(); const ini = kini; setTimeout(() => { if (kini === ini) { isiCerita('1 050 − 148 + 59 = 961', '[[1 050]] orang menaiki kereta api. [[148]] orang turun, [[59]] orang naik. Kini ada [[961]] orang.', ['1 050', '148', '59', '961'], () => siap()); cakap('Turun: tolak. Naik: tambah.'); } }, 1800); });
} },
cMasalah: { tj: 'Cuba Ini', sp: '2.7.3', hlm: 56, c: 'Pilih ayat, kemudian kira.', m() {
  soal([['1 420 baju biru, 968 baju merah.<br>Berapakah jumlahnya?', '1 420 + 968', ['1 420 + 968', '1 420 − 968'], 'Jumlah: tambah.'], ['1 420 + 968 = ?', '2 388', ['2 288', '2 388', '452'], 'Ada simpanan di puluh?'], ['18 tangkai bunga dalam 1 pasu.<br>6 pasu pula?', '6 × 18', ['6 + 18', '6 × 18', '18 ÷ 6'], 'Setiap pasu sama banyak.'], ['6 × 18 = ?', '108', ['68', '98', '108'], '6 × 8 = 48. Bawa 4.'], ['2 008 peket bateri. 100 peket sekotak.<br>Berapakah baki?', '2 008 ÷ 100', ['2 008 × 100', '2 008 ÷ 100', '2 008 − 100'], 'Masukkan ke dalam kotak: bahagi.'], ['2 008 ÷ 100 = 20 baki ?', '8', ['0', '8', '80'], 'Asingkan 2 digit.']]);
} },
ingat8: { tj: 'Ingat!', sp: '2.7.3', hlm: 54, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Diberi</mark> apa yang diketahui</span>', '<span><mark>Dicari</mark> apa yang ditanya</span>', '<span><mark>Cara</mark> lukis rajah, kira</span>', '<span><mark>Semak</mark> jawapan</span>']); } }
};
function ANU(s = 64) { return `<span style="display:inline-block;width:${s * 1.1}px;height:${s * .85}px;border-radius:${s * .2}px;background:#FFC21A;border:4px solid #23304A;vertical-align:-.08em" role="img" aria-label="anu"></span>`; }

/* ==================== SUBTOPIK (ikut tajuk kecil buku teks) ==================== */
const SUB = [
  { nama: 'Tambah', w: '#8FD8F7', i: '+', s: ['tBilang', 'tLazim', 'tKumpul', 'tLazim2', 'tMudah', 'tTiga', 'cTambah', 'ingat1'] },
  { nama: 'Tolak', w: '#FFC4D6', i: '−', s: ['oSilang', 'oLazim', 'oTukar', 'oLazim2', 'oSifar', 'oTurut', 'cTolak', 'ingat2'] },
  { nama: 'Tambah dan Tolak', w: '#BFD9FF', i: '+ −', s: ['bTopi', 'bLazim', 'bCara', 'bSimbol', 'cGabung', 'ingat3'] },
  { nama: 'Darab', w: '#BFE8A8', i: '×', s: ['dLompat', 'dLazim', 'dSepara', 'cDarab', 'dSifar', 'cSifar', 'ingat4'] },
  { nama: 'Darab Lagi', w: '#FFD98A', i: '6 × 44', s: ['eKumpul', 'eLazim', 'eKekisi', 'eNilai', 'eSemak', 'cDarab2', 'ingat5'] },
  { nama: 'Bahagi', w: '#A9E4E8', i: '÷', s: ['gAgih', 'gBlok', 'gLazim', 'gSifar', 'gBaki', 'gBaki10', 'cBahagi', 'ingat6'] },
  { nama: 'Kenal Anu', w: '#E3CCFF', i: '7 + ?', s: ['hIkan', 'hKek', 'hKomik', 'hPadan', 'hBina', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['mPoskad', 'mAir', 'mKoko', 'mJus', 'mCerita', 'mReka', 'cMasalah', 'ingat8'] }
];
mulaNota();
