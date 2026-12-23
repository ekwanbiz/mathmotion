'use strict';
/* Tahun 6 · Bab 3: Wang. Buku teks hlm 103–136.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 6 · Bab 3', tajuk: 'Wang' };
/* ==================== BENTUK LAZIM ====================
   Blok ini disalin daripada t5-wang. Semua digit, simpanan dan kumpul semula dikira di sini, bukan ditaip.
   U: { u: [unit besar, unit kecil], r: nilai 1 unit besar dalam unit kecil, w: bilangan digit unit kecil, rm: 1 jika wang }
   Nilai sentiasa dalam unit terkecil. Setiap kerja memulangkan { svg, S: [{ d: digit jawapan, n: kata Tapi }] , hasil }. */
const MR = '#C4006E', DK = '#23304A';
const teks = (x, y, t, z = 40, w = DK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="${w}" text-anchor="${a}">${t}</text>`;
const grs = (x1, y1, x2, y2, w = DK, t = 4) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${w}" stroke-width="${t}" stroke-linecap="round" fill="none"/>`;
const C = 36, BR = 50, pj = n => String(n).length;
function petak(U, n1, n2, kiri = 44) {
  let x = kiri + (U.rm ? 62 : 0); const u = U.u || [], g = [{ x, n: n1 }]; g.ux = [];
  x += n1 * C; if (u[0]) { g.ux[0] = x + 5; x += 14 + u[0].length * 17; }
  if (U.r) { if (U.rm) { g.dot = x + 7; x += 14; } else x += 14; g.push({ x, n: n2 }); x += n2 * C; if (u[1]) { g.ux[1] = x + 5; x += 14 + u[1].length * 17; } }
  g.w = x + 10; g.kiri = kiri; g.X = (k, p) => g[k].x + (g[k].n - 1 - p) * C + C / 2; return g;
}
const pecah = (v, U) => U.r ? [Math.floor(v / U.r), v % U.r] : [v];
const nilai1 = (v, U) => { const [a, b] = pecah(v, U); return U.rm ? `RM${f(a)}${b ? '.' + String(b).padStart(2, '0') : ''}` : [a || !U.r ? `${f(a)} ${U.u[0]}` : '', b ? `${f(b)} ${U.u[1]}` : ''].filter(Boolean).join(' '); };
// tulis satu nilai pada baris y
function baris1(v, y, U, g, w, dua) {
  const [a, b] = pecah(v, U); let s = '';
  const no = (k, n, pad = 1) => String(n).padStart(pad, '0').split('').reverse().forEach((d, p) => s += teks(g.X(k, p), y, d, 40, w));
  const unit = k => { if (g.ux[k]) s += teks(g.ux[k], y, U.u[k], 30, '#4C5A75', 'start'); };
  if (U.rm) s += teks(g.kiri + 2, y, 'RM', 36, w, 'start');
  if (U.rm || !U.r || a) { no(0, a); unit(0); }
  if (U.r) { if (U.rm) s += teks(g.dot, y, '.', 40, w); no(1, b, U.rm || dua ? 2 : 1); unit(1); }
  return s;
}
const bungkus = (g, h, tetap, S) => ({ S, w: g.w, h, svg: `<svg class="lz" viewBox="0 0 ${g.w} ${h}" data-h="${h}" role="img" aria-label="Bentuk lazim">${tetap}${S.map((s, i) => `<g data-l="${i}" class="tutupL">${s.s}</g>`).join('')}</svg>` });
/* tambah dan darab: digit demi digit dari kanan; simpanan di atas lajur seterusnya */
function himpun(U, nilai, kali) {
  const G = nilai.map(v => pecah(v, U)), J = kali ? nilai[0] * kali : nilai.reduce((a, b) => a + b, 0), wang = U.rm && U.r;
  const mentah = !U.r ? [J] : wang ? [Math.floor(J / U.r), J % U.r] : [0, 1].map(k => kali ? G[0][k] * kali : G.reduce((a, x) => a + x[k], 0));
  const akhir = pecah(J, U), tukar = U.r && !wang && mentah[1] >= U.r;
  const n1 = Math.max(pj(mentah[0]), pj(akhir[0])), n2 = U.rm ? 2 : Math.max(U.r && !wang ? Math.min(U.w, 2) : 0, U.r ? pj(mentah[1]) : 0, tukar ? pj(mentah[1] - akhir[1]) : 0);
  const g = petak(U, n1, n2), S = [], y0 = 74, yk = y0 + (kali ? 1 : nilai.length - 1) * BR, yj = yk + 58, hj = U.r ? g[1].x + n2 * C : g[0].x + n1 * C;
  let T = nilai.map((v, i) => baris1(v, y0 + i * BR, U, g, DK, U.r === 60 && !kali)).join('');
  if (kali) { T += teks(20, yk, '×', 42); String(kali).split('').reverse().forEach((d, p) => T += teks(g.X(U.r ? 1 : 0, p), yk, d)); } else T += teks(20, yk, '+', 42);
  T += grs(8, yk + 14, g.w - 8, yk + 14);
  if (U.rm) T += teks(g.kiri + 2, yj, 'RM', 34, DK, 'start') + (U.r ? teks(g.dot, yj, '.') : '');
  // satu jalur digit: X(p) kedudukan lajur p, unit dilukis bersama digit pertama
  const jalur = (vals, X, unit, pad) => {
    if (kali >= 10) { const j = String(vals[0] * kali).split('').reverse(), z = pj(kali) - 1; j.forEach((d, p) => { S.push({ s: teks(X(p), yj, d, 40, p < z ? MR : DK) + (p ? '' : unit), d: +d }); }); return; }
    let c = 0; const L = Math.max(...vals.map(pj), pad), jm = kali ? vals[0] * kali : vals.reduce((a, b) => a + b, 0);
    for (let p = 0; p < L; p++) {
      const t = vals.reduce((a, v) => a + Math.floor(v / 10 ** p) % 10, 0) * (kali || 1) + c, d = t % 10; c = Math.floor(t / 10); const akhirL = p === L - 1;
      if (jm < 10 ** p && p >= pad) break;
      S.push({ s: teks(X(p), yj, d) + (p ? '' : unit) + (c && !akhirL ? teks(X(p + 1), y0 - 42, c, 27, MR) : ''), d, n: c && !akhirL ? `${t}: tulis ${d}, simpan ${c}.` : '' });
      if (akhirL && c) String(c).split('').reverse().forEach((e, i) => S.push({ s: teks(X(p + 1 + i), yj, e), d: +e }));
    }
  };
  const un = (k, y) => g.ux[k] ? teks(g.ux[k], y, U.u[k], 30, '#4C5A75', 'start') : '';
  let h = yj + 18;
  if (wang) jalur(nilai, p => p < 2 ? g.X(1, p) : g.X(0, p - 2), '', 3);
  else if (!U.r) jalur(nilai, p => g.X(0, p), un(0, yj), 1);
  else {
    jalur(G.map(x => x[1]), p => g.X(1, p), un(1, yj), U.r === 60 && !kali ? 2 : 1); jalur(G.map(x => x[0]), p => g.X(0, p), un(0, yj), 1);
    if (tukar) {
      const q = Math.floor(mentah[1] / U.r), y1 = yj + BR, y2 = y1 + 58, no = (k, n, y, w) => String(n).split('').reverse().map((d, p) => teks(g.X(k, p), y, d, 40, w)).join('');
      S.push({ s: teks(20, y1, '+', 42, MR) + no(0, q, y1, MR) + teks(g.X(1, pj(q * U.r)) + (pj(q * U.r) >= n2 ? 8 : 0), y1, '−', 42, MR) + no(1, q * U.r, y1, MR) + grs(8, y1 + 14, g.w - 8, y1 + 14), n: `${f(q * U.r)} ${U.u[1]} sama dengan ${q} ${U.u[0]}.` });
      [1, 0].forEach(k => String(akhir[k]).split('').reverse().forEach((d, p) => S.push({ s: teks(g.X(k, p), y2, d) + (p ? '' : un(k, y2)), d: +d }))); h = y2 + 18;
    }
  }
  return { ...bungkus(g, h, T, S), hasil: J, semak: kali ? kali < 10 ? 'Semak dengan tambah berulang.' : 'Sebut jawapannya bersama-sama!' : U.r && !U.rm ? 'Semak unitnya. Sebut jawapannya!' : 'Sebut jawapannya bersama-sama!' };
}
const tambah = (U, ...v) => himpun(U, v), darab = (U, v, k) => himpun(U, [v], k);
/* tolak: kumpul semula ikut buku. Unit kecil tidak cukup: pinjam 1 unit besar (100 sen, 60 minit, 100 cm, 1 000 g). */
function tolak(U, a, b) {
  const A = pecah(a, U), B = pecah(b, U), J = a - b, R = pecah(J, U), n1 = pj(A[0]), n2 = U.rm ? 2 : U.r ? Math.max(U.w, 2) + (U.r === 1000 ? 1 : 0) : 0, g = petak(U, n1, n2);
  const M = []; let maks = 0; // langkah: { m: [tanda], k, p, d }
  const kum = (k, atasn, bwh, pinjam) => {
    const L = Math.max(pj(atasn), pinjam ? 0 : 1), D = [], lap = [], tanda = [];
    let v = String(atasn).split('').reverse().map(Number);
    v.forEach((d, p) => { D[p] = d; lap[p] = 0; });
    const coret = p => { if (lap[p] === 0 && p >= Math.max(pj(atasn), k === 1 && U.r < 1000 && (U.rm || U.r === 60) ? 2 : 1)) return ''; return { k, p, l: lap[p] }; };
    const ganti = (p, x, senarai) => { senarai.push({ k, p, l: lap[p] + 1, t: x, c: coret(p) }); D[p] = x; lap[p]++; maks = Math.max(maks, lap[p]); };
    return { D, lap, ganti };
  };
  // kumpulan kecil dahulu
  const kerja = []; let hutang = 0;
  const proses = (k) => {
    let at = A[k]; const bw = B[k], g1 = kum(k, at), mula = [];
    if (k === 0 && hutang) String(at - 1).padStart(pj(at), '0').split('').reverse().map(Number).forEach((x, p) => { if (g1.D[p] !== x) g1.ganti(p, x, hutang); }), at -= 1;
    let blok = false;
    if (k === 1 && at < bw) { // pinjam satu unit besar
      hutang = []; const N = at + U.r; blok = U.r !== 1000;
      if (blok) { while (g1.D.length < 2) { g1.D.push(0); g1.lap.push(0); } if (U.rm && !at) { g1.lap[1] = g1.lap[0] = 1; maks = Math.max(maks, 1); mula.push({ k, p: .5, l: 1, t: 100, c: 1, dua: 1 }); } else { g1.ganti(1, Math.floor(N / 10), mula); if (g1.D[0] !== N % 10) g1.ganti(0, N % 10, mula); } }
      else String(N).split('').reverse().map(Number).forEach((x, p) => { if (g1.D[p] === undefined) { g1.D[p] = 0; g1.lap[p] = 0; } g1.ganti(p, x, mula); });
      kerja.push({ m: mula, n: `Tukar RM1 kepada 100 sen.`, tukar: 1 }); if (!U.rm) kerja.at(-1).n = `Tukar 1 ${U.u[0]} kepada ${f(U.r)} ${U.u[1]}.`; at = N;
    }
    const r = at - bw, D = g1.D, nL = k === 1 && (U.rm || U.r === 60) ? 2 : Math.max(1, pj(r));
    for (let p = 0; p < Math.max(nL, blok ? 1 : pj(bw)); p++) {
      const e = Math.floor(bw / 10 ** p) % 10, m = [];
      if (!blok && (D[p] || 0) < e) { const pinjam = q => { if (D[q] === 0) pinjam(q + 1); g1.ganti(q, D[q] - 1, m); g1.ganti(q - 1, D[q - 1] + 10, m); }; pinjam(p + 1); }
      if (m.length) kerja.push({ m, n: 'Kumpul semula.' });
      if (p < nL) kerja.push({ k, p, d: Math.floor(r / 10 ** p) % 10, n: blok && p === 0 ? `${at} − ${bw} = ${r}` : '' });
    }
  };
  if (U.r) { proses(1); const t = kerja.find(x => x.tukar); if (t) { const sim = hutang; proses(0); t.m.push(...sim); } else proses(0); if (!U.rm && R[0] === 0) while (kerja.at(-1).k === 0) kerja.pop(); } else proses(0);
  const y0 = maks * 30 + 46, y1 = y0 + BR, yj = y1 + 58; let ada = {};
  const T = baris1(a, y0, U, g, DK, U.r === 60) + baris1(b, y1, U, g, DK, U.r === 60) + teks(20, y1, '−', 42) + grs(8, y1 + 14, g.w - 8, y1 + 14) + (U.rm ? teks(g.kiri + 2, yj, 'RM', 34, DK, 'start') + (U.r ? teks(g.dot, yj, '.') : '') : '');
  const S = kerja.map(z => z.m ? { n: z.n, s: z.m.map(t => { const x = g.X(t.k, t.p), y = y0 - 8 - t.l * 30; const yc = t.l === 1 ? y0 - 14 : y0 - 8 - (t.l - 1) * 30 - 9; return teks(x, y, t.t, 27, MR) + (t.c ? grs(x - (t.dua ? 32 : 13), yc + 11, x + (t.dua ? 32 : 13), yc - 11, '#E0303F', 3.5) : ''); }).join('') }
    : { d: z.d, n: z.n, s: teks(g.X(z.k, z.p), yj, z.d) + (z.p === 0 && g.ux[z.k] ? teks(g.ux[z.k], yj, U.u[z.k], 30, '#4C5A75', 'start') : '') });
  return { ...bungkus(g, yj + 18, T, S), hasil: J, semak: `Semak: ${nilai1(J, U)} + ${nilai1(b, U)} = ?` };
}
/* bahagi cara panjang: turunkan digit dengan anak panah; baki unit besar ditukar kepada unit kecil */
function bahagi(U, v, k) {
  const A = pecah(v, U), wang = U.rm && U.r, dua = U.r && !wang, kiri = pj(k) * 24 + (k >= 1000 ? 12 : 0) + 34, RB = 42;
  const baki = dua ? A[0] % k : 0, kecil = dua ? baki * U.r + A[1] : 0;
  const g = petak(U, pj(A[0]), wang ? 2 : dua ? Math.max(pj(kecil), pj(A[1]), baki ? pj(baki * U.r) : 0) : 0, kiri), S = []; let bwh = 2;
  const Y = r => 40 + r * RB;
  const pan = (str, X, r0, atasUnit) => { // X(i) lajur digit ke-i dari kiri
    let i = 0, n = 0; while (i < str.length && (n = n * 10 + +str[i++]) < k); let r = r0, awal = n, L = i - 1;
    for (; ;) {
      const q = Math.floor(n / k), t = q * k, b = n - t, tulis = (z, y) => String(z).split('').reverse().map((d, p) => teks(X(L - p), y, d)).join('');
      const kr = X(L - pj(t) + 1) - 30; let s = teks(X(L), Y(0), q) + (S.length && atasUnit.u ? '' : '') + tulis(t, Y(r + 1) - 2) + teks(kr, Y(r + 1) - 2, '−', 36) + grs(kr - 10, Y(r + 1) + 9, X(L) + 18, Y(r + 1) + 9, DK, 3);
      const lagi = L + 1 < str.length, bakiS = lagi ? String(b) + str[L + 1] : String(b);
      s += bakiS.split('').reverse().map((d, p) => teks(X(L + (lagi ? 1 : 0) - p), Y(r + 2), d)).join('');
      if (lagi) { const x = X(L + 1); s += grs(x, Y(r0) + 7, x, Y(r + 2) - 36, '#E0303F', 3) + `<path d="M${x - 6} ${Y(r + 2) - 42}h12l-6 10z" fill="#E0303F"/>`; }
      S.push({ s, d: q, n: `${f(n)} ÷ ${f(k)} = ${q}${b ? ', baki ' + b : ''}` }); r += 2; bwh = Math.max(bwh, r);
      if (!lagi) return b; L++; n = b * 10 + +str[L];
    }
  };
  const un = (i, y) => g.ux[i] ? teks(g.ux[i], y, U.u[i], 30, '#4C5A75', 'start') : '';
  let T = baris1(v, Y(1), dua && !A[1] ? U : U, g) + teks(kiri - 26, Y(1), f(k), 40, DK, 'end') + `<path d="M${kiri - 16} ${Y(1) + 10}q14 -22 0 -46H${g.w - 6}" fill="none" stroke="${DK}" stroke-width="4"/>` + un(0, Y(0)) + (U.r ? un(1, Y(0)) : '') + (U.rm ? teks(g.kiri + 2, Y(0), 'RM', 36, DK, 'start') + (U.r ? teks(g.dot, Y(0), '.') : '') : '');
  if (wang) { const s = String(A[0]) + String(A[1]).padStart(2, '0'), n = pj(A[0]); pan(s, i => i < n ? g.X(0, n - 1 - i) : g.X(1, n + 1 - i), 1, {}); }
  else {
    const n = pj(A[0]); pan(String(A[0]), i => g.X(0, n - 1 - i), 1, {});
    if (dua) {
      const m = pj(kecil), X = i => g.X(1, m - 1 - i);
      if (baki) { const t = String(baki * U.r), xx = X(m - pj(t)); S.push({ s: t.split('').reverse().map((d, p) => teks(g.X(1, p), Y(2) - 2, d, 40, MR)).join('') + teks(xx - 30, Y(2) - 2, '+', 36, MR) + grs(xx - 40, Y(2) + 9, g.X(1, 0) + 18, Y(2) + 9, DK, 3) + String(kecil).split('').map((d, i) => teks(X(i), Y(3), d)).join(''), n: `${baki} ${U.u[0]} sama dengan ${f(baki * U.r)} ${U.u[1]}.` }); pan(String(kecil), X, 3, {}); }
      else pan(String(kecil), X, 1, {});
    }
  }
  return { ...bungkus(g, Y(bwh) + 14, T, S), hasil: v / k, semak: `Semak: ${f(k)} × ${nilai1(v / k, U)} = ?` };
}
/* ---------- slaid bentuk lazim ---------- */
const rapat = t => t.replace(/(\d) (?=\d{3})/g, '$1\u00a0'); // nombor tidak putus di hujung baris
const AP = '<svg class="apn" viewBox="0 0 60 40" aria-hidden="true"><path d="M4 20h44m-16-14 16 14-16 14" stroke="#E0303F" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const dedah = (e, n) => e.querySelectorAll('[data-l]').forEach(x => x.classList.toggle('tutupL', +x.dataset.l >= n));
function saizLz(luar, maks) { luar.querySelectorAll('svg.lz').forEach(s => { const v = s.viewBox.baseVal; s.style.height = Math.min(maks, v.height * 1.15) + 'px'; s.style.width = 'auto'; s.style.maxWidth = '100%'; });
  const r = [...P.children].map(x => x.style.display === 'contents' ? x.firstElementChild : x), t = r.reduce((a, x) => a + x.offsetHeight, 0) + (r.length - 1) * 19; if (t > 494 && maks > 130) saizLz(luar, maks - 10); } // isi mesti muat di atas maskot
const letak = (o, w, tajuk) => `<div class="kr${(o.tegak || w.length > 1 && !o.sisi) ? ' tegak' : ''}"><div class="kk">${o.g || ''}<div class="ayt">${o.a}</div>${(o.t || []).map(h => `<div class="ayt lgkh tutupL">${h}</div>`).join('')}${(o.tegak || w.length > 1 && !o.sisi) ? '' : `<div class="jw tutupL">${H(rapat(o.j))}</div>`}</div><div class="pks">${w.map((x, i) => (i && !o.asing && !(o.putus === i) ? AP : '') + `<div class="pk">${o.lbl ? `<b class="cr">${o.lbl[i]}</b>` : ''}${x.svg}</div>`).join('')}${(o.tegak || w.length > 1 && !o.sisi) ? `<div class="jw tutupL">${H(rapat(o.j))}</div>` : ''}</div></div>`;
// guru mendedah selangkah demi selangkah. o: { g gambar, a ayat, k: [kerja], j jawapan akhir, langkah tambahan }
function kira(o) {
  const w = o.k, e = papar(letak(o, w)), svg = [...e.querySelectorAll('svg.lz')], pk = svg.map(x => x.closest('.pk')), maks = o.maks || ((o.tegak || w.length > 1 && !o.sisi) ? 285 : 430); saizLz(e, maks);
  pk.forEach((x, i) => { if (i && (!o.asing || o.lbl?.[i] === 'Semak')) x.style.visibility = 'hidden'; }); // kerja kedua muncul apabila tiba gilirannya
  const semua = w.flatMap((x, i) => x.S.map((s, j) => ({ i, j: j + 1, n: s.n }))), had = 11 - (o.t ? o.t.length : 0), per = Math.ceil(semua.length / had), L = [];
  for (let i = per - 1; i < semua.length + per - 1; i += per) { const z = Math.min(i, semua.length - 1), dari = Math.max(0, i - per + 1); L.push(() => { for (let q = dari; q <= z; q++) pk[semua[q].i].style.visibility = '', dedah(svg[semua[q].i], semua[q].j); const n = semua.slice(dari, z + 1).map(x => x.n).filter(Boolean).at(-1); if (n) cakap(n); }); }
  const tutup = () => { e.querySelector('.jw').className = 'jw muncul'; cakap(o.c2 || w.at(-1).semak); };
  const t = [...e.querySelectorAll('.lgkh')].map(x => () => x.className = 'ayt muncul');
  belajar([() => { }, ...t, ...L.slice(0, -1), () => { L.at(-1)(); tutup(); }]);
}
// murid mengisi digit jawapan dari kanan ke kiri. Q: [{ a, k: kerja, j }]
function tulis(Q) {
  let q = 0, i = 0, e, S; const ini = kini;
  const luar = papar('<div style="display:contents"></div>');
  const petakKini = () => { luar.querySelector('.pnj')?.remove(); const t = i < S.length && e.querySelector(`[data-l="${i}"] text`); if (t) e.insertAdjacentHTML('afterbegin', `<rect class="pnj" x="${t.getAttribute('x') - 17}" y="${t.getAttribute('y') - 37}" width="34" height="46" rx="8" fill="#FFE27A" stroke="${DK}" stroke-width="2.5" stroke-dasharray="5 4"/>`); }; // petak digit seterusnya
  const maju1 = () => { while (i < S.length && S[i].d === undefined) { i++; } dedah(e, i); const n = S[i - 1] && S[i - 1].d === undefined && S[i - 1].n; if (n) cakap(n); petakKini(); };
  const mula = () => {
    const o = Q[q]; S = o.k.S; i = 0;
    luar.innerHTML = `<div class="kr"><div class="kk"><div class="ayt">${o.a}</div><div class="jw"></div><div class="kkn">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(x => `<button type="button" class="bt" data-d="${x}">${x}</button>`).join('')}</div></div><div class="pks"><div class="pk">${o.k.svg}</div></div></div>`;
    e = luar.querySelector('svg.lz'); saizLz(luar, 430); maju1();
    luar.querySelectorAll('.kkn button').forEach(b => b.onclick = () => {
      if (i >= S.length) return; if (+b.dataset.d !== S[i].d) { goyang(b); return silap(o.tip); }
      const n = S[i].n; i++; dedah(e, i); ton(520 + i * 40); cakap(n || PUJI[i % PUJI.length]); maju1();
      if (i >= S.length) { luar.querySelector('.kkn').remove(); luar.querySelector('.jw').innerHTML = H(rapat(o.j)); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) { mula(); cakap(Q[q].c || 'Lagi satu!'); } }, 2000); } }
    });
  };
  mula();
}
/* darab dua digit: dua hasil darab separa, kemudian tambah. Simpanan sa dekat nombor, simpanan puluh di atasnya. */
function darab2(U, v, k) {
  const wang = U.rm && U.r, a = Math.floor(k / 10), b = k % 10, J = v * k, z = wang ? 2 : 0, g = petak(U, Math.max(pj(J) - z, 1), z), X = p => p < z ? g.X(1, p) : g.X(0, p - z), S = [];
  const y0 = 100, yk = y0 + BR, y1 = yk + 76, y2 = y1 + BR, yj = y2 + 58, d = (n, p) => Math.floor(n / 10 ** p) % 10;
  let T = baris1(v, y0, U, g) + teks(20, yk, '×', 42) + String(k).split('').reverse().map((x, p) => teks(X(p), yk, x)).join('') + grs(8, yk + 14, g.w - 8, yk + 14) + teks(20, y2, '+', 42) + grs(8, y2 + 14, g.w - 8, y2 + 14) + (U.rm ? teks(g.kiri + 2, yj, 'RM', 34, DK, 'start') + (wang ? teks(g.dot, yj, '.') : '') : '');
  const separa = (e, y, geser, ys) => {
    let c = 0; const L = pj(v); if (geser) S.push({ s: teks(X(0), y, 0, 40, MR), d: 0, n: `Darab puluh: tulis 0 dahulu.` });
    for (let p = 0; p < L; p++) { const t = d(v, p) * e + c, u = t % 10, h = p === L - 1; c = Math.floor(t / 10); S.push({ s: teks(X(p + geser), y, u) + (c && !h ? teks(X(p + 1), ys, c, 26, MR) : ''), d: u, n: c && !h ? `${t}: tulis ${u}, simpan ${c}.` : '' }); if (h && c) S.push({ s: teks(X(p + 1 + geser), y, c), d: c }); }
  };
  separa(b, y1, 0, y0 - 40); separa(a, y2, 1, y0 - 66);
  let c = 0; for (let p = 0; p < pj(J); p++) { const t = d(v * b, p) + d(v * a * 10, p) + c; c = Math.floor(t / 10); S.push({ s: teks(X(p), yj, t % 10) + (c ? teks(X(p + 1), y1 - 38, c, 24, MR) : ''), d: t % 10, n: p ? '' : 'Sekarang tambah.' }); }
  return { ...bungkus(g, yj + 18, T, S), hasil: J, semak: 'Sebut jawapannya bersama-sama!' };
}
/* ---------- alat kecil ---------- */
const KT = '<span class="ktk">?</span>', S2 = t => `<span style="white-space:nowrap">${t}</span>`, B2 = t => `<div class="besar" style="font-size:54px;letter-spacing:0">${t}</div>`;
const gb = (w, h, d, s = 1) => `<svg class="gb" width="${w * s}" height="${h * s}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${d}</svg>`;
const brg = (g, h) => `<div class="brg">${g}<span class="hrg">${h}</span></div>`;
// soalan dengan rajah tetap di sebelah kiri. Q: [[teks, jawapan, [pilihan], petunjuk, kiri baharu?]]
function soalSisi(kiri, Q) {
  let q = 0; const ini = kini, w = papar(`<div class="ss"><div class="sk">${kiri}</div><div class="sn"></div></div>`), n = w.lastElementChild;
  const tanya = () => { const [t, j, p, tip, k] = Q[q]; if (k) w.firstElementChild.innerHTML = k; let kunci = false; n.innerHTML = `<div class="tny" style="font-size:40px">${t}</div>${p.map(x => `<button type="button" class="kad" style="font-size:34px" data-v="${x}">${x}</button>`).join('')}`;
    n.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (kunci) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(tip); } kunci = true; b.classList.add('ok'); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, 1300); } }); };
  tanya();
}
const RM = { rm: 1, u: [] }, RS = { rm: 1, u: [], r: 100, w: 2 }; // RM: nilai ringgit; RS: nilai dalam sen
const rm = n => 'RM' + f(n), rs = s => s % 100 ? `RM${f(Math.floor(s / 100))}.${String(s % 100).padStart(2, '0')}` : rm(s / 100);
/* ---------- wang kertas dan syiling: bentuk ringkas, nilai sahaja ---------- */
const WN = { 100: '#8E5BD0', 50: '#17A2A2', 20: '#F0902A', 10: '#E0485A', 5: '#3FA84A', 1: '#3C8DDB' };
const nota = (n, k = 1) => `<svg width="${112 * k}" height="${62 * k}" viewBox="0 0 112 62" role="img" aria-label="RM${n}" class="nt"><rect x="2" y="2" width="108" height="58" rx="9" fill="${WN[n]}"/><rect x="9" y="9" width="94" height="44" rx="5" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/><circle cx="56" cy="31" r="25" fill="#fff"/><text x="56" y="43" text-anchor="middle" font-size="${n === 100 ? 28 : 33}" fill="${DK}" style="font-weight:900">${n}</text></svg>`;
const longgok = (a, k = .8) => `<div class="lgk">${a.map(n => nota(n, k)).join('')}</div>`;
const pecahNota = v => { const o = []; for (const n of [100, 50, 20, 10, 5, 1]) while (v >= n) { o.push(n); v -= n; } return o; };
const G = {
  kereta: s => gb(150, 80, '<path d="M6 52q4-20 30-22l24-20h36l24 22q22 2 24 20v8H6z" fill="#E0303F"/><path d="M62 16h12v16H46zM80 16h14l16 16H80z" fill="#BFE9FF"/><g fill="#23304A" stroke="#C9D6E6" stroke-width="5"><circle cx="38" cy="60" r="14"/><circle cx="114" cy="60" r="14"/></g>', s),
  basikal: s => gb(150, 96, '<g fill="none" stroke="#23304A" stroke-width="6"><circle cx="32" cy="64" r="26"/><circle cx="118" cy="64" r="26"/></g><path d="M32 64 56 28h44l18 36M56 28l22 36 22-36M78 64H32M50 18h16M100 28l-6-16h14" fill="none" stroke="#E0303F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>', s),
  tabung: s => gb(100, 110, '<rect x="14" y="26" width="72" height="80" rx="14" fill="#E4F5FF" stroke="#5B8FB0" stroke-width="5"/><g fill="#FFC21A" stroke="#C98A00" stroke-width="3"><ellipse cx="36" cy="94" rx="15" ry="7"/><ellipse cx="64" cy="94" rx="15" ry="7"/><ellipse cx="50" cy="82" rx="15" ry="7"/><ellipse cx="34" cy="74" rx="15" ry="7"/><ellipse cx="66" cy="72" rx="15" ry="7"/></g><rect x="8" y="10" width="84" height="20" rx="8" fill="#3C8DDB"/><path d="M36 20h28" stroke="#173F66" stroke-width="6" stroke-linecap="round"/>', s),
  riba: s => gb(120, 84, '<rect x="18" y="4" width="84" height="56" rx="7" fill="#23304A"/><rect x="26" y="12" width="68" height="40" fill="#8FD8F7"/><path d="M4 62h112l-10 16H14z" fill="#8895AE"/>', s),
  jam: s => gb(80, 110, '<path d="M26 4h28v102H26z" fill="#FFC21A"/><circle cx="40" cy="55" r="33" fill="#3C8DDB"/><circle cx="40" cy="55" r="24" fill="#fff"/><path d="M40 55V38M40 55h12" stroke="#23304A" stroke-width="5" stroke-linecap="round"/>', s),
  rumah: s => gb(110, 90, '<path d="M55 6 6 44h98z" fill="#F0702A"/><path d="M18 44h74v42H18z" fill="#FFE9B8"/><path d="M46 58h18v28H46z" fill="#8A5A2B"/><path d="M26 54h12v12H26zM72 54h12v12H72z" fill="#3C8DDB"/>', s),
  orang: (s, w = '#3C8DDB') => gb(80, 100, `<circle cx="40" cy="26" r="21" fill="#E9B98A"/><path d="M19 24q2-22 21-22t21 22q-10-9-21-9t-21 9z" fill="#3A2A20"/><circle cx="33" cy="28" r="2.8" fill="#23304A"/><circle cx="47" cy="28" r="2.8" fill="#23304A"/><path d="M33 36q7 6 14 0" stroke="#23304A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 98q0-46 30-46t30 46z" fill="${w}"/>`, s),
  bank: s => gb(110, 90, '<path d="M55 4 6 32h98z" fill="#8E5BD0"/><path d="M12 36h86v8H12zM8 78h94v8H8z" fill="#5E3A93"/><path d="M20 46h12v30H20zM49 46h12v30H49zM78 46h12v30H78z" fill="#E3CCFF"/>', s),
  // instrumen pembayaran: bentuk ringkas, tiada jenama
  kad: (s, w = '#3C6FD0', c = '') => gb(110, 70, `<rect x="3" y="3" width="104" height="64" rx="10" fill="${w}"/><rect x="14" y="20" width="20" height="15" rx="3" fill="#FFD23F"/><path d="M14 48h62" stroke="#fff" stroke-width="5" stroke-dasharray="12 5"/>${c}`, s),
};
/* ---------- rajah: bar model dan pemansuhan ---------- */
// bar: X [[label, lebar nisbah, warna]]; atas/bawah: anotasi [teks, dari, hingga] ikut indeks bahagian
function bar(X, atas, bawah = [], W = 900, fz = 28) {
  const jl = X.reduce((a, x) => a + x[1], 0), px = [20]; X.forEach(x => px.push(px.at(-1) + x[1] / jl * W)); const y = atas ? 62 : 8;
  const kur = ([t, a, b], yy, bwh) => { const p = px[a] + 3, q = px[b] - 3; return `<path d="M${p} ${yy}H${q}M${p + 10} ${yy - 7}l-10 7 10 7M${q - 10} ${yy - 7}l10 7-10 7" stroke="#E0303F" stroke-width="4" fill="none"/>` + teks((p + q) / 2, bwh ? yy + 34 : yy - 12, t, 30); };
  const h = y + 66 + (bawah.length ? 58 : 6);
  return `<svg class="gb" width="${W + 40}" height="${h}" viewBox="0 0 ${W + 40} ${h}" role="img" aria-label="Rajah bar">${X.map((x, i) => `<rect x="${px[i]}" y="${y}" width="${px[i + 1] - px[i]}" height="62" fill="${x[2]}" stroke="${DK}" stroke-width="4"/>` + teks((px[i] + px[i + 1]) / 2, y + 41, x[0], fz)).join('')}${atas ? kur(atas, 44) : ''}${bawah.map(b => kur(b, y + 82, 1)).join('')}</svg>`;
}
const AS = '#FFD98A', UN = '#D9C2F5', BI = '#BFD9FF', HJ = '#C9F2C2';
/* ---------- aktiviti: tekan petak dalam jadual ---------- */
// jd: HTML dengan <button class="bk" data-j="jawapan">; kata: ayat Tapi ikut turutan petak
function bukaJad(jd, kata, tamat) {
  papar(jd); const K = [...P.querySelectorAll('.bk')]; let n = 0;
  K.forEach((b, i) => b.onclick = () => { if (b.dataset.k) return; b.dataset.k = 1; b.textContent = b.dataset.j; b.style.cssText = 'background:#C9F2C2;border-style:solid;border-color:#7CC56F'; b.classList.add('muncul'); ton(480 + i * 40); cakap(kata[i]); if (++n === K.length) tamat(); });
}
const bk = j => `<button type="button" class="bk" data-j="${j}" aria-label="Buka jawapan">?</button>`;
/* ---------- aktiviti: isi ruang kosong dalam sebarang susunan ---------- */
function isiRuang(html, pilihan, jawapan, tamat, tip = []) {
  const e = papar(html), L = [...e.querySelectorAll('.kos')]; let j = 0; L[0].classList.add('kini');
  const w = papar(`<div class="baris">${pilihan.map(p => `<button type="button" class="kad kata isr" data-v="${p}">${p}</button>`).join('')}</div>`);
  w.querySelectorAll('button').forEach(b => b.onclick = () => { if (j >= L.length) return; if (b.dataset.v !== String(jawapan[j])) { goyang(b); return silap(tip[j]); }
    L[j].className = 'lb muncul'; L[j].style.background = '#C9F2C2'; L[j].innerHTML = b.innerHTML; b.style.visibility = 'hidden'; b.disabled = true; if (++j < L.length) { L[j].classList.add('kini'); betul(); } else { w.remove(); tamat(); } });
}
/* ---------- aktiviti: asingkan kepada dua kumpulan ---------- */
function asing(K, X, tamat) { // K: [[nama, warna]], X: [[teks, kumpulan, gambar?]]
  let n = 0; const a = papar('<div class="ask"></div>'), w = papar(`<div class="asg">${K.map(([t, c]) => `<button type="button" class="asb" style="--w:${c}"><b>${t}</b></button>`).join('')}</div>`), tunjuk = () => a.innerHTML = `<div class="kad muncul">${X[n][2] || ''}${X[n][0]}</div>`; tunjuk();
  w.querySelectorAll('.asb').forEach((b, i) => b.onclick = () => { if (n >= X.length) return; if (X[n][1] !== i) { goyang(b); return silap('Fikir sekali lagi.'); } b.insertAdjacentHTML('beforeend', `<span class="muncul">${X[n][0]}</span>`); if (++n < X.length) { betul(); tunjuk(); } else { a.remove(); tamat(); } });
}
/* ---------- aktiviti: padankan istilah dengan maksud ---------- */
function padan(X, tamat) {
  const W = ['#FFD98A', '#BFD9FF', '#FFC4D6', '#C9F2C2', '#E3CCFF', '#A9E4E8'], R = kocok(X.map((_, i) => i)); let p = -1, n = 0;
  const e = papar(`<div class="pdn"><div>${X.map((x, i) => `<button type="button" class="kad pdk" data-i="${i}">${x[0]}</button>`).join('')}</div><div>${R.map(i => `<button type="button" class="kad pdm" data-i="${i}">${X[i][1]}</button>`).join('')}</div></div>`);
  klik('.pdk', (b, i) => { if (b.dataset.k) return; e.querySelectorAll('.pdk').forEach(x => x.style.outline = ''); p = i; b.style.outline = '6px solid #23304A'; ton(520); });
  klik('.pdm', b => { if (b.dataset.k) return; if (p < 0) return silap('Tekan istilah dahulu.'); if (+b.dataset.i !== p) { goyang(b); return silap('Baca maksudnya sekali lagi.'); } const k = e.querySelector(`.pdk[data-i="${p}"]`); [b, k].forEach(x => { x.dataset.k = 1; x.style.background = W[p]; x.style.outline = ''; }); p = -1; if (++n === X.length) tamat(); else betul(); });
}
Object.assign(G, {
  motor: (s, w = '#E0303F') => gb(150, 96, `<g fill="#fff" stroke="#23304A" stroke-width="8"><circle cx="30" cy="68" r="22"/><circle cx="120" cy="68" r="22"/></g><path d="M30 68h38l30-30 22 30M98 38l-8-20h16" fill="none" stroke="#5B6680" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 38h36l14 8h26l6-14 8 14-22 26H56L44 50H24z" fill="${w}"/>`, s),
  tv: s => gb(130, 96, '<rect x="4" y="4" width="122" height="74" rx="6" fill="#23304A"/><rect x="11" y="11" width="108" height="60" fill="#8FD8F7"/><path d="M11 71q26-34 54-8t54-14v22z" fill="#7ED36B"/><circle cx="94" cy="28" r="9" fill="#FFD23F"/><path d="M45 92h40M65 78v14" stroke="#23304A" stroke-width="7" stroke-linecap="round"/>', s),
  penapis: s => gb(74, 110, '<rect x="8" y="4" width="58" height="102" rx="10" fill="#fff" stroke="#23304A" stroke-width="5"/><rect x="17" y="14" width="40" height="22" rx="5" fill="#8FD8F7"/><path d="M28 36v12M46 36v12" stroke="#5B6680" stroke-width="6"/><path d="M27 58h20l-3 22H30z" fill="#BFE9FF" stroke="#3C8DDB" stroke-width="3"/><path d="M18 86h38" stroke="#23304A" stroke-width="5"/>', s),
  kedai: s => gb(110, 90, '<path d="M12 36h86v50H12z" fill="#FFE9B8"/><path d="M6 10h98l4 24H2z" fill="#F0702A"/><path d="M24 10l-4 24M46 10l-2 24M66 10l2 24M86 10l4 24" stroke="#fff" stroke-width="7"/><path d="M22 50h30v22H22z" fill="#8FD8F7"/><path d="M64 46h22v40H64z" fill="#8A5A2B"/>', s),
  susu: s => gb(60, 90, '<path d="M8 26 20 6h30l4 20v58H8z" fill="#fff" stroke="#23304A" stroke-width="4"/><path d="M8 46h46v24H8z" fill="#3C8DDB"/><path d="M8 26h46" stroke="#23304A" stroke-width="4"/>', s),
  baju: s => gb(110, 96, '<path d="M34 8 6 24l12 24 14-6v48h46V42l14 6 12-24L76 8q-21 16-42 0z" fill="#F0902A" stroke="#23304A" stroke-width="4" stroke-linejoin="round"/><path d="M55 34v34M47 40l8-6" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>', s),
  hospital: s => gb(110, 90, '<path d="M12 20h86v66H12z" fill="#fff" stroke="#23304A" stroke-width="4"/><path d="M55 28v26M42 41h26" stroke="#E0303F" stroke-width="10"/><path d="M46 62h18v24H46z" fill="#3C8DDB"/><path d="M20 58h16v14H20zM74 58h16v14H74z" fill="#8FD8F7"/>', s)
});
const brs = t => `<span style="font-size:32px">${t}</span>`, kcl = t => `<span style="font-size:36px">${t}</span>`;
Object.assign(G, {
  telefon: s => gb(70, 110, '<rect x="8" y="4" width="54" height="102" rx="10" fill="#23304A"/><rect x="14" y="16" width="42" height="74" fill="#8FD8F7"/><circle cx="35" cy="98" r="4" fill="#fff"/>', s),
  kerusi: s => gb(120, 110, '<path d="M22 8h34l12 50h40v18H48L30 88z" fill="#4A5272" stroke="#23304A" stroke-width="4" stroke-linejoin="round"/><path d="M26 88h72v14H26z" fill="#8895AE"/><path d="M52 44h44" stroke="#23304A" stroke-width="9" stroke-linecap="round"/>', s),
  dingin: s => gb(170, 80, '<rect x="6" y="6" width="158" height="46" rx="12" fill="#fff" stroke="#23304A" stroke-width="4"/><path d="M20 40h130" stroke="#8895AE" stroke-width="6"/><path d="M40 60q-8 8 0 16M85 60q-8 8 0 16M130 60q-8 8 0 16" stroke="#3FA7F5" stroke-width="5" fill="none" stroke-linecap="round"/>', s),
  nasi: s => gb(130, 84, '<ellipse cx="65" cy="56" rx="60" ry="24" fill="#fff" stroke="#23304A" stroke-width="4"/><path d="M26 50q4-34 32-34t30 34z" fill="#FFF8E6" stroke="#C9B48A" stroke-width="3"/><circle cx="96" cy="50" r="13" fill="#FF7A6B"/><path d="M78 62q14 10 30-2" stroke="#3FA84A" stroke-width="8" stroke-linecap="round" fill="none"/>', s),
  roti: s => gb(110, 70, '<path d="M8 46Q6 12 55 10t47 36q0 16-20 16H28Q8 62 8 46z" fill="#E8A860" stroke="#8A5A2B" stroke-width="4"/><path d="M34 22l8 18M54 18l8 20M74 22l8 18" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/>', s),
  pisang: s => gb(110, 90, '<path d="M22 14q4 44 74 50 8 2 4 10-26 14-56 0T10 20z" fill="#FFD23F" stroke="#C98A00" stroke-width="4" stroke-linejoin="round"/><path d="M34 12q8 34 66 40" stroke="#C98A00" stroke-width="4" fill="none"/><path d="M18 18 16 4h12l2 10" fill="#8A5A2B"/>', s),
  beg: s => gb(90, 100, '<path d="M30 20q0-16 15-16t15 16" fill="none" stroke="#7A2E0E" stroke-width="6"/><rect x="12" y="18" width="66" height="78" rx="20" fill="#F0702A" stroke="#7A2E0E" stroke-width="4"/><rect x="22" y="54" width="46" height="32" rx="8" fill="#FFB25C" stroke="#7A2E0E" stroke-width="4"/><path d="M22 36h46" stroke="#7A2E0E" stroke-width="4"/>', s),
  kasut: s => gb(120, 70, '<path d="M8 20q14 12 34 0l34 24q34 0 36 16H8z" fill="#D1457A" stroke="#23304A" stroke-width="4" stroke-linejoin="round"/><path d="M6 58h108v8H6z" fill="#fff" stroke="#23304A" stroke-width="4"/><path d="M48 32l10-8M60 40l10-8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>', s),
  piano: (s, w) => gb(130, 96, `<path d="M14 40 96 4q24 10 18 36z" fill="${w}" opacity=".75"/><path d="M8 40h110v20H8z" fill="${w}"/><path d="M4 56h70v10H4z" fill="#fff" stroke="#23304A" stroke-width="3"/><path d="M16 56v10M28 56v10M40 56v10M52 56v10M64 56v10" stroke="#23304A" stroke-width="3"/><path d="M18 66v26M66 66v26M108 60v32" stroke="${w}" stroke-width="7" stroke-linecap="round"/>`, s),
  van: s => gb(130, 80, '<path d="M4 14h82q30 4 38 30v20H4z" fill="#3C8DDB"/><path d="M84 22q20 2 28 22H84z" fill="#BFE9FF"/><path d="M12 22h60v18H12z" fill="#BFE9FF"/><g fill="#23304A" stroke="#C9D6E6" stroke-width="5"><circle cx="32" cy="64" r="12"/><circle cx="98" cy="64" r="12"/></g>', s),
  lori: s => gb(150, 80, '<path d="M4 6h92v54H4z" fill="#F0902A"/><path d="M100 22h26l20 22v16h-46z" fill="#3FA84A"/><path d="M108 28h16l12 14h-28z" fill="#BFE9FF"/><g fill="#23304A" stroke="#C9D6E6" stroke-width="5"><circle cx="28" cy="64" r="12"/><circle cx="58" cy="64" r="12"/><circle cx="120" cy="64" r="12"/></g>', s),
  sofa: s => gb(130, 80, '<path d="M22 8h86q8 0 8 10v30H14V18q0-10 8-10z" fill="#6C7BD9"/><rect x="4" y="30" width="22" height="38" rx="9" fill="#4B59B5"/><rect x="104" y="30" width="22" height="38" rx="9" fill="#4B59B5"/><path d="M26 42h78v24H26z" fill="#8E9BF0"/><path d="M65 10v54" stroke="#4B59B5" stroke-width="4"/><path d="M16 68v8M114 68v8" stroke="#23304A" stroke-width="6"/>', s),
  katil: s => gb(140, 84, '<path d="M8 6h12v72H8zM120 34h12v44h-12z" fill="#8A5A2B"/><path d="M20 44h100v24H20z" fill="#8FD8F7"/><rect x="24" y="30" width="34" height="18" rx="8" fill="#fff" stroke="#23304A" stroke-width="3"/><path d="M58 40h62v16H58z" fill="#3C8DDB"/>', s),
  cincin: s => gb(90, 90, '<circle cx="45" cy="56" r="26" fill="none" stroke="#E8A800" stroke-width="10"/><path d="M30 10h30l10 12-25 20L20 22z" fill="#7FE0F5" stroke="#1B7F99" stroke-width="4" stroke-linejoin="round"/>', s),
  ijazah: s => gb(120, 80, '<path d="M60 8 4 32l56 24 56-24z" fill="#23304A"/><path d="M28 44v18q32 18 64 0V44L60 58z" fill="#4A5272"/><path d="M104 38v26" stroke="#FFC21A" stroke-width="5"/><circle cx="104" cy="68" r="6" fill="#FFC21A"/>', s),
  api: s => gb(120, 110, '<path d="M60 26 10 62h100z" fill="#F0702A"/><path d="M20 62h80v44H20z" fill="#FFE9B8"/><path d="M50 76h20v30H50z" fill="#8A5A2B"/><path d="M30 62q-14-24 6-44 2 12 10 14 2-20 18-30-2 18 12 26 4-6 4-12 20 22 6 46-10-14-20-14-8 6-10 12-16-6-26 2z" fill="#FF4B3E"/><path d="M42 58q-4-12 6-20 4 8 14 8 4-8 8-10 6 12 0 22-14-8-28 0z" fill="#FFD23F"/>', s),
  langgar: s => gb(150, 100, '<path d="M130 6v90" stroke="#8895AE" stroke-width="12"/><path d="M4 66q4-18 26-20l20-20h34l18 22 26 6-8 14 10 12H4z" fill="#3C6FD0" stroke="#23304A" stroke-width="3"/><path d="M54 32h12v14H42zM72 32h12l12 14H72z" fill="#BFE9FF"/><g fill="#23304A" stroke="#C9D6E6" stroke-width="5"><circle cx="34" cy="80" r="13"/><circle cx="98" cy="80" r="13"/></g><path d="m116 14 6 12M104 22l10 8M142 20l-6 10" stroke="#E0303F" stroke-width="6" stroke-linecap="round"/>', s),
  bagasi: s => gb(90, 110, '<path d="M32 30V6h26v24" fill="none" stroke="#5B6680" stroke-width="7"/><rect x="12" y="28" width="66" height="70" rx="12" fill="#8E5BD0" stroke="#23304A" stroke-width="4"/><path d="M30 30v66M60 30v66" stroke="#E3CCFF" stroke-width="6"/><circle cx="26" cy="103" r="6" fill="#23304A"/><circle cx="64" cy="103" r="6" fill="#23304A"/>', s),
  payung: s => gb(500, 170, '<path d="M250 20v146" stroke="#8A5A2B" stroke-width="9"/><path d="M14 158Q30 12 250 12t236 146q-40-30-79 0-39-30-78 0-39-30-79 0-40-30-79 0-39-30-78 0-39-30-79 0z" fill="#3FA7F5" stroke="#1668B8" stroke-width="5"/><path d="M93 158Q120 40 250 12M407 158Q380 40 250 12" stroke="#1668B8" stroke-width="4" fill="none"/>', s)
});
/* ---------- pecahan bertingkat, nota kiraan ---------- */
const c0 = t => `<s>${t}</s>`, pc = (a, b) => `<span class="pc"><span>${a}</span><span>${b}</span></span>`, per = n => pc(n, 100);
const nota22 = t => `<div style="font-size:23px">${t}</div>`;
// kerja langkah demi langkah. o: { g gambar kiri, L: [[kiri, kanan, kata]] (kanan tiada = satu baris penuh), j, c2, z saiz }
function langkah(o) {
  const e = papar(`<div class="kr"><div class="kk">${o.g}<div class="jw tutupL">${H(rapat(o.j))}</div></div><div class="pk lkj" style="font-size:${o.z || 33}px">${o.L.map(([a, b]) => b === undefined || b === null ? `<div class="pnuh tutupL">${a}</div>` : `<div class="ki tutupL">${a}</div><div class="ka tutupL">${b}</div>`).join('')}</div></div>`);
  const K = e.querySelector('.lkj'), N = [...K.children]; let q = 0; K.style.width = K.offsetWidth + 2 + 'px'; K.classList.add('tumbuh');
  const buka = ([, b, t]) => { const n = b === undefined || b === null ? 1 : 2; for (let i = 0; i < n; i++) { N[q].classList.remove('tutupL'); N[q++].classList.add('muncul'); } if (t) cakap(t); };
  belajar([() => buka([0, o.L[0][1]]), ...o.L.slice(1).map((x, i, S) => () => { buka(x); if (i === S.length - 1 && o.sama) tutup(); }), ...(o.sama ? [] : [() => tutup()])]);
  function tutup() { e.querySelector('.jw').className = 'jw muncul'; cakap(o.c2); }
}
/* ---------- dokumen: invois, bil, resit ---------- */
const dok = (tajuk, atas, th, tr, kaki, w = 640) => `<div class="dok" style="width:${w}px"><b class="tjd">${tajuk}</b>${atas}<table><tr>${th.map(x => `<th>${x}</th>`).join('')}</tr>${tr.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}${(kaki || []).map(([a, b, k = '']) => `<tr class="kaki ${k}"><td colspan="${th.length - 1}">${a}</td><td>${b}</td></tr>`).join('')}</table></div>`;
const s2 = s => `${f(Math.floor(s / 100))}.${String(s % 100).padStart(2, '0')}`;
const baucar = (n, v, w, g) => `<div class="bcr" style="--w:${w}"><div><small>BAUCAR</small><span>${n}</span>${g.startsWith('<svg') ? '' : g}</div>${g.startsWith('<svg') ? g : ''}<b>RM${v}</b></div>`;
// soalan bergambar
const sg = (g, t) => `<div style="display:grid;justify-items:center;gap:16px">${g}${kcl(t)}</div>`;
/* ==================== SLAID ==================== */
const A = {
/* 1 harga kos, harga jual, untung, rugi */
uPisang: { tj: 'Kos, Jual dan Untung', sp: '3.1.1', hlm: 103, c: 'Peniaga jual pisang RM5 sekilogram.', m() {
  const X = [['Harga kos', '#FFD98A', 'harga barang sebelum dijual'], ['Harga jual', '#BFD9FF', 'harga yang dibayar oleh pembeli'], ['Untung', '#C9F2C2', 'harga jual lebih tinggi daripada kos']];
  const r = i => papar2(`<div class="ist muncul" style="--w:${X[i][1]}"><b>${X[i][0]}</b><span>${X[i][2]}</span></div>`), papar2 = h => P.querySelector('.isl').insertAdjacentHTML('beforeend', h);
  const lk = n => P.querySelector('.brk').innerHTML = [bar([['RM4.20', 42, AS], ['', 8, '#fff']], null, [['Harga kos', 0, 1]], 560), bar([['RM4.20', 42, AS], ['', 8, '#fff']], ['Harga jual RM5.00', 0, 2], [['Harga kos', 0, 1]], 560), bar([['RM4.20', 42, AS], ['80 sen', 8, HJ]], ['Harga jual RM5.00', 0, 2], [['Harga kos', 0, 1]], 560, 24)][n];
  belajar([() => { papar(`<div class="kr" style="gap:40px"><div class="kk"><div class="baris ats" style="min-height:134px">${G.pisang(1.45)}<span class="hrg" style="font-size:32px">1 kg RM5</span></div><div class="brk" style="min-height:186px"></div></div><div class="isl"></div></div>`); lk(0); r(0); },
    () => { lk(1); r(1); cakap('Pembeli bayar RM5.00.'); }, () => { lk(2); r(2); cakap('Peniaga dapat lebih. Itulah untung.'); }, () => { P.querySelector('.ats').innerHTML = H('Untung = Harga jual − Harga kos<br>RM5.00 − RM4.20 = RM0.80'); cakap('Untung 80 sen untuk 1 kg.'); }]);
} },
uUbah: { tj: 'Ubah Harga Jual', sp: '3.1.1', hlm: 103, c: 'Tekan butang. Untung atau rugi?', m() {
  let v = 420; const b = new Set(), w = papar('<div></div>'), h = papar('<div class="hasil"></div>'); papar(`<div class="baris"><button type="button" class="kad uh" data-v="-20" style="background:#FFC4D6">− 20 sen</button><button type="button" class="kad uh" data-v="20" style="background:#C9F2C2">+ 20 sen</button></div>`);
  const l = () => { const x = s => 190 + s * 1.35, d = v - 420; w.innerHTML = `<svg class="gb" width="1080" height="208" viewBox="0 0 1080 208" role="img" aria-label="Bar harga kos dan harga jual">${teks(175, 62, 'Harga kos', 30, DK, 'end')}<rect x="190" y="22" width="${420 * 1.35}" height="62" rx="8" fill="${AS}" stroke="${DK}" stroke-width="4"/>${teks(x(210), 64, 'RM4.20', 34)}${teks(175, 160, 'Harga jual', 30, DK, 'end')}<rect x="190" y="120" width="${v * 1.35}" height="62" rx="8" fill="${BI}" stroke="${DK}" stroke-width="4"/>${teks(x(150), 162, rs(v) + (v % 100 ? '' : '.00'), 34)}${d ? `<rect x="${x(Math.min(v, 420))}" y="120" width="${Math.abs(d) * 1.35}" height="62" fill="${d > 0 ? '#7ED36B' : '#FF9AA3'}" stroke="${DK}" stroke-width="4"${d < 0 ? ' stroke-dasharray="8 6"' : ''}/>` : ''}<path d="M${x(420)} 10V200" stroke="#E0303F" stroke-width="4" stroke-dasharray="10 7"/></svg>`;
    h.textContent = d ? `${d > 0 ? 'Untung' : 'Rugi'} ${Math.abs(d) < 100 ? Math.abs(d) + ' sen' : rs(Math.abs(d))}` : 'Harga jual = harga kos'; h.style.background = d ? d > 0 ? '#C9F2C2' : '#FFC4D6' : '#FFF3B0'; }; l();
  klik('.uh', k => { const n = v + +k.dataset.v; if (n < 300 || n > 600) return silap('Cuba butang satu lagi.'); v = n; l(); ton(+k.dataset.v > 0 ? 600 : 360); if (v !== 420) b.add(v > 420); const t = v > 420 ? 'Harga jual lebih tinggi: untung.' : v < 420 ? 'Harga jual lebih rendah: rugi.' : 'Tiada untung, tiada rugi.'; if (b.size === 2 && !h.dataset.k) { h.dataset.k = 1; siap(t); } else cakap(t); });
} },
uKos: { tj: 'Cari Harga Kos', sp: '3.1.2', hlm: 104, c: 'Jam model baharu. Berapa harga kosnya?', m() { kira({ g: `<div class="baris">${G.jam(1.1)}<div class="lkh" style="font-size:30px"><span style="background:${BI}">Harga jual RM950.50</span><span style="background:${HJ}">Untung RM240</span></div></div>`, a: 'Harga kos<br>= Harga jual − Untung', t: [S2(`RM950.50 − RM240 = ${KT}`)], k: [tolak(RS, 95050, 24000)], j: 'Harga kos RM710.50' }); } },
uRugi: { tj: 'Cari Rugi', sp: '3.1.2', hlm: 104, c: 'Stok model lama. Harga jual lebih rendah.', m() { kira({ g: `<div class="baris">${G.jam(1.1)}<div class="lkh" style="font-size:30px"><span style="background:${AS}">Harga kos RM1 286.80</span><span style="background:${BI}">Harga jual RM1 100.50</span></div></div>`, a: 'Rugi<br>= Harga kos − Harga jual', t: [S2(`RM1 286.80 − RM1 100.50 = ${KT}`)], k: [tolak(RS, 128680, 110050)], j: 'Rugi RM186.30' }); } },
uPiano: { tj: 'Untung Dua Piano', sp: '3.1.2', hlm: 105, c: 'Untungnya sama atau tidak?', m() {
  kira({ g: `<div class="baris" style="gap:40px">${[['#E0303F', 9000, 10800], ['#23304A', 12000, 13800]].map(([w, a, b]) => `<div class="baris">${G.piano(.9, w)}<div class="lkh" style="font-size:26px;gap:6px"><span style="background:${AS}">Kos ${rm(a)}</span><span style="background:${BI}">Jual ${rm(b)}</span></div></div>`).join('')}</div>`, a: 'Untung = Harga jual − Harga kos', asing: 1, lbl: ['Piano merah', 'Piano hitam'], k: [tolak(RM, 10800, 9000), tolak(RM, 13800, 12000)], j: 'Sama! Untung RM1 800', c2: 'Kos berbeza, untung boleh sama.' });
} },
uJadual: { tj: 'Rekod Jualan', sp: '3.1.2', hlm: 106, c: 'Kira. Isi petak kuning.', m() {
  const K = '<span class="lb kos" style="min-width:210px;min-height:46px;font-size:30px">?</span>';
  isiRuang(`<table class="jd">${`<tr>${['Barangan', 'Harga kos', 'Harga jual', 'Untung atau rugi'].map(x => `<th>${x}</th>`).join('')}</tr>`}${[['Telefon pintar', 'RM1 200', 'RM1 500', 'Untung RM300'], ['Pencetak', 'RM500', 'RM600', K], ['Kamera digital', K, 'RM2 000', 'Untung RM400'], ['Kalkulator', 'RM80', K, 'Rugi RM4']].map(r => `<tr>${r.map(x => `<td style="font-size:30px;padding:3px 14px">${x}</td>`).join('')}</tr>`).join('')}</table>`, ['RM76', 'RM1 600', 'RM84', 'Untung RM100', 'RM2 400'], ['Untung RM100', 'RM1 600', 'RM76'], () => { papar(H('Kos + untung = jual &nbsp;&nbsp; Kos − rugi = jual')); siap(); }, ['RM600 − RM500', 'Harga kos = harga jual − untung', 'Rugi: harga jual kurang daripada kos.']);
} },
uAsing: { tj: 'Untung atau Rugi?', sp: '3.1.1', hlm: 106, c: 'Banding dua harga. Tekan jawapan.', m() {
  const X = [[2000, 2200], [823000, 789500], [1055050, 1266880], [2456000, 2173350], [72500, 58000, 1], [3250, 2700]].map(([a, b, t]) => t ? [b, a] : [a, b]);
  asing([['Untung', '#C9F2C2'], ['Rugi', '#FFC4D6']], X.map(([a, b]) => [`Kos ${rs(a)} &nbsp; Jual ${rs(b)}`, b > a ? 0 : 1]), () => { P.querySelectorAll('.asb span').forEach(s => { const v = s.textContent.match(/RM[\d .]+/g).map(x => Math.round(parseFloat(x.replace(/[RM ]/g, '')) * 100)); s.style.cssText = "font-size:23px;white-space:nowrap;padding:5px 8px"; s.innerHTML = `${rs(Math.max(...v))} − ${rs(Math.min(...v))} = <u style="text-decoration:none;color:#B0123F">${rs(Math.abs(v[0] - v[1]))}</u>`; }); siap('Nilai besar tolak nilai kecil.'); });
} },
uCuba: { tj: 'Cuba Ini', sp: '3.1.2', hlm: 106, c: 'Isi jawapan dari kanan.', m() {
  const q = (g, a, b, s) => `<div class="baris" style="margin-bottom:10px">${g}<div class="lkh" style="font-size:29px"><span>${a}</span><span>${b}</span></div></div>${s}`;
  tulis([{ a: q(G.kasut(1), 'Harga jual RM102.90', 'Untung RM38.50', 'Harga kos?'), k: tolak(RS, 10290, 3850), j: 'Harga kos ' + rs(10290 - 3850), tip: 'Jual − untung.' }, { a: q(G.riba(1), 'Harga kos RM4 699', 'Rugi RM250', 'Harga jual?'), k: tolak(RM, 4699, 250), j: 'Harga jual ' + rm(4449), c: 'Rugi: jual kurang daripada kos.' }, { a: q(G.sofa(1), 'Harga jual RM25 350', 'Rugi RM760.50', 'Harga kos?'), k: tambah(RS, 2535000, 76050), j: 'Harga kos ' + rs(2535000 + 76050), c: 'Kos lebih tinggi. Guna tambah.' }]);
} },
ingat1: { tj: 'Ingat!', sp: '3.1.1', hlm: 105, c: 'Salin dalam buku.', m() { ingat(['<mark>Untung</mark> <span>= Harga jual − Harga kos</span>', '<mark>Rugi</mark> <span>= Harga kos − Harga jual</span>', '<span>Harga kos = Harga jual − <mark>Untung</mark></span>', '<span>Harga jual = Harga kos + <mark>Untung</mark></span>']); } },
/* 2 diskaun */
dBeg: { tj: 'Diskaun 20%', sp: '3.1.1', hlm: 107, c: 'Beg RM80. Diskaun 20%. Berapa jimat?', m() {
  langkah({ g: `<div class="baris">${G.beg(1.3)}<div class="lkh" style="font-size:30px"><span>Harga asal RM80</span><span style="background:#FFC4D6">Diskaun 20%</span></div></div>${sepuluh(2)}${nota22('Setiap petak RM8')}`, L: [['Diskaun', '= 20% daripada RM80'], ['', `= ${pc('2' + c0(0), '1' + c0(0) + c0(0))} × RM8${c0(0)}`, '20% ialah 20 per 100.'], ['', '= RM16', '2 × RM8 = RM16'], ['Harga selepas diskaun', '= Harga asal − Diskaun', 'Sekarang cari harga baharu.'], ['', '= RM80 − RM16', 'Tolak diskaun.'], ['', '= RM64']], sama: 1, j: 'Diskaun RM16, bayar RM64', c2: 'Diskaun: nilai yang dikurangkan daripada harga asal.', z: 29 });
} },
dMesin: { tj: 'Mesin Diskaun', sp: '3.1.2', hlm: 107, c: 'Pilih peratus diskaun beg RM80.', m() {
  const b = new Set(), w = papar(`<div class="baris" style="gap:50px"><div class="begm">${G.beg(1.9)}</div><div class="kt" style="width:760px;min-height:210px;display:grid;gap:12px;justify-items:center;align-content:center"></div></div>`), k = w.querySelector('.kt');
  const l = n => k.innerHTML = `${sepuluh(n / 10, 'RM8', 760)}<div class="baris" style="font-size:34px"><span class="hrg" style="background:#FFC4D6;font-size:32px">Diskaun ${n ? rm(80 * n / 100) : '?'}</span><span class="hrg" style="background:#C9F2C2;font-size:32px">Bayar ${n ? rm(80 - 80 * n / 100) : 'RM80'}</span></div>`; l(0);
  papar(`<div class="baris">${[10, 20, 30, 50].map(n => `<button type="button" class="kad ms" data-v="${n}">${n}%</button>`).join('')}</div>`);
  klik('.ms', e => { const n = +e.dataset.v; b.add(n); P.querySelectorAll('.ms').forEach(x => x.classList.toggle('pilih', x === e)); l(n); ton(440 + n * 6); if (b.size === 4) siap('Diskaun besar, bayaran kecil!'); else cakap(`${n}% daripada RM80 ialah ${rm(80 * n / 100)}.`); });
} },
dKedai: { tj: 'Kedai Mana Lebih Murah?', sp: '3.1.2', hlm: 107, c: 'Beg sama, harga asal RM80.', m() {
  soalSisi(`<div class="baris" style="gap:24px">${[['Kedai A', `<span class="hrg"><del>RM80</del> RM60</span>`, BI], ['Kedai B', `<span class="hrg">RM80, diskaun 20%</span>`, UN]].map(([n, h, w]) => `<div class="kpk" style="--w:${w};width:290px">${n}${G.beg(1.2)}${h}</div>`).join('')}</div>`, [['Diskaun di kedai A?', 'RM20', ['RM16', 'RM20', 'RM60'], 'RM80 − RM60'], ['Diskaun di kedai B?', 'RM16', ['RM16', 'RM20', 'RM64'], '2 × RM8'], ['Kedai mana lebih murah?', 'Kedai A', ['Kedai A', 'Kedai B'], 'Bayar RM60 atau RM64?']]);
} },
dIstilah: { tj: 'Banyak Nama Harga', sp: '3.1.1', hlm: 111, c: 'Harga sebelum atau selepas diskaun?', m() { asing([['Sebelum diskaun', '#FFD98A'], ['Selepas diskaun', '#C9F2C2']], [['Harga asal', 0], ['Harga promosi', 1], ['Harga biasa', 0], ['Harga istimewa', 1], ['Harga tawaran', 1], ['Harga baharu', 1]], () => { papar(H('Diskaun = harga sebelum − harga selepas')); siap(); }); } },
dPeratus: { tj: 'Cari Peratus Diskaun', sp: '3.1.2', hlm: 119, c: 'Kasut RM120 kini RM90. Berapa peratus?', m() {
  langkah({ g: `${G.kasut(1.4)}<div class="baris"><span class="hrg" style="font-size:32px"><del>RM120</del></span><span class="hrg" style="font-size:32px;background:#FFC4D6">RM90</span></div>${bar([['', 1, '#FF9AA3'], ['', 1, HJ], ['', 1, HJ], ['', 1, HJ]], null, [['RM30', 0, 1], ['RM90', 1, 4]], 380)}`, L: [['Nilai diskaun', '= RM120 − RM90'], ['', '= RM30', 'Diskaun RM30.'], ['Peratus diskaun', `= ${pc('Nilai diskaun', 'Harga asal')} × 100%`, 'Banding dengan harga asal.'], ['', `= ${pc('RM30', 'RM120')} × 100%`, '30 per 120 sama dengan 1 per 4.'], ['', '= 25%']], sama: 1, j: 'Diskaun 25%', c2: 'Semak: 25% × RM120 = RM30', z: 32 });
} },
dJadual: { tj: 'Kira Diskaun', sp: '3.1.2', hlm: 111, c: 'Kira dahulu. Kemudian tekan petak.', m() {
  bukaJad(`<table class="jd" style="border-spacing:6px"><tr>${['Harga asal', 'Harga baharu', 'Diskaun'].map(x => `<th style="font-size:30px">${x}</th>`).join('')}</tr>${[[12, 9], [70, 56], [280, 252], [3600, 2700]].map(([a, b], i) => `<tr>${[a, b].map(x => `<td style="font-size:32px;min-width:220px;padding:5px">${rm(x)}</td>`).join('')}<td class="jm" style="min-width:240px;font-size:32px;padding:5px">${i ? bk(rm(a - b)) : 'RM3'}</td></tr>`).join('')}</table>`, ['RM70 − RM56', 'RM280 − RM252', 'RM3 600 − RM2 700'], () => { papar(H('Diskaun = Harga asal − Harga baharu')); siap(); });
} },
dCuba: { tj: 'Cuba Ini', sp: '3.1.2', hlm: 111, c: 'Isi nilai diskaun dari kanan.', m() {
  const q = (g, a, b) => `<div class="baris">${g}<div class="lkh" style="font-size:29px"><span>${a}</span><span style="background:#FFC4D6">${b}</span></div></div>`;
  tulis([{ a: q(G.basikal(.9), 'Harga asal RM536.70', 'Harga istimewa RM500'), k: tolak(RS, 53670, 50000), j: 'Diskaun RM36.70' }, { a: q(G.tv(1), 'Harga asal RM1 289', 'Harga promosi RM990.90'), k: tolak(RS, 128900, 99090), j: 'Diskaun ' + rs(128900 - 99090), c: 'Tulis RM1 289.00 dahulu.' }]);
} },
ingat2: { tj: 'Ingat!', sp: '3.1.1', hlm: 107, c: 'Salin dalam buku.', m() { ingat(['<mark>Diskaun</mark> nilai dikurangkan daripada harga asal', '<span>Diskaun = Harga asal − Harga baharu</span>', '<span>20% daripada RM80 = <mark>20% × RM80</mark> = RM16</span>', '<span>Harga selepas diskaun = Harga asal − <mark>Diskaun</mark></span>']); } },
/* 3 rebat dan baucar */
rResit: { tj: 'Rebat di Pasar Raya', sp: '3.1.1', hlm: 108, c: 'Beli baju dan seluar. Berapa perlu bayar?', m() {
  belajar([() => papar(`<div class="kr" style="gap:44px"><div class="kk"><div class="papan"><b>NIKMATI REBAT</b><span>RM100 hingga RM200 → RM5</span><span>RM201 hingga RM300 → RM10</span></div><div class="ist rb tutupL" style="--w:#FFF3B0;width:540px"><b>Rebat</b><span>potongan daripada jumlah bayaran, atau pemulangan sebahagian wang</span></div></div>${dok('RESIT PASAR RAYA', '<small>9 April 2021</small>', ['Barang', 'Kuantiti', 'RM'], [['Baju', '2 × RM23.50', '47.00'], ['Seluar', '2 × RM29.00', '58.00']], [['Jumlah harga', '105.00', 'k1 tutupL'], ['Rebat', '− 5.00', 'k2 tutupL'], ['Jumlah bayaran', '100.00', 'k3 tutupL']], 520)}</div>`),
    () => { P.querySelector('.k1').classList.remove('tutupL'); cakap('RM47.00 + RM58.00 = RM105.00'); }, () => { P.querySelector('.k2').classList.remove('tutupL'); P.querySelector('.papan span').style.background = '#FFE27A'; P.querySelector('.papan span').style.color = DK; cakap('RM105 berada antara RM100 dan RM200.'); }, () => { P.querySelector('.k3').classList.remove('tutupL'); cakap('Bayar RM100 sahaja.'); }, () => { P.querySelector('.rb').classList.remove('tutupL'); cakap('Rebat lain: tol, bil Internet, pembelian kereta.'); }]);
} },
rTol1: { tj: 'Rebat Tol: Cara 1', sp: '3.1.2', hlm: 109, c: 'Tol RM51.50. Rebat 10%.', m() {
  const k = tolak(RS, 5150, 515);
  langkah({ g: `<div class="baris">${G.kereta(.9)}<div class="lkh" style="font-size:28px;gap:6px"><span>Bayaran biasa RM51.50</span><span style="background:#FFC4D6">Rebat 10%</span></div></div><div class="pk tl tutupL">${k.svg}</div>`, L: [['<b class="cr">Langkah 1: nilai rebat</b>', null], ['10% daripada RM51.50', `= ${pc('1' + c0(0), '10' + c0(0))} × RM51.50`, '10% ialah 10 per 100.'], ['', `= ${pc('RM51.50', 10)}`, 'Bahagi 10: titik ke kiri satu tempat.'], ['', '= RM5.15', 'Nilai rebat RM5.15.'], ['<b class="cr">Langkah 2: tolak rebat</b>', null, 'Tolak rebat daripada bayaran biasa.'], ['RM51.50 − RM5.15', '= RM46.35']], sama: 1, j: 'Bayaran tol RM46.35', c2: 'Semak: RM46.35 + RM5.15 = ?', z: 28 });
  saizKecil(180); const L = maju; let n = 0; maju = () => { const r = L(); if (r && ++n >= 5) { const t = P.querySelector('.tl'); t.classList.remove('tutupL'); dedah(t, 99); } return r; };
} },
rTol2: { tj: 'Rebat Tol: Cara 2', sp: '3.1.2', hlm: 109, c: 'Rebat 10%. Jadi bayar berapa peratus?', m() {
  langkah({ g: `<div class="baris">${G.kereta(1.2)}<span class="hrg" style="font-size:32px">RM51.50</span></div>${sepuluh(1, '', 480)}`, L: [['<b class="cr">Langkah 1</b>', null], ['100% − 10%', '= 90%', 'Bayar 90% sahaja.'], ['<b class="cr">Langkah 2</b>', null, 'Cari 90% daripada RM51.50.'], [`${pc('9' + c0(0), '10' + c0(0))} × RM51.50`, `= ${pc('9 × RM51.50', 10)}`, 'Darab 9 dahulu.'], ['', `= ${pc('RM463.50', 10)}`, 'Kemudian bahagi 10.'], ['', '= RM46.35']], sama: 1, j: 'Bayaran tol RM46.35', c2: 'Sama dengan Cara 1. Pilih cara kegemaran!', z: 32 });
} },
rKenderaan: { tj: 'Kenderaan Lain', sp: '3.1.2', hlm: 109, c: 'Rebat 10% juga. Kira, kemudian tekan.', m() {
  bukaJad(`<table class="jd" style="border-spacing:7px"><tr>${['Kenderaan', 'Kadar tol', 'Rebat 10%', 'Bayaran'].map(x => `<th style="font-size:30px">${x}</th>`).join('')}</tr>${[[G.kereta(.9), 5150], [G.van(1), 9430], [G.lori(.95), 12560]].map(([g, v], i) => `<tr><td>${g}</td><td style="font-size:34px;min-width:200px">${rs(v)}</td>${[v / 10, v * 9 / 10].map(x => `<td class="jm" style="font-size:34px;min-width:210px">${i ? bk(rs(x)) : rs(x)}</td>`).join('')}</tr>`).join('')}</table>`, ['RM94.30 ÷ 10', 'RM94.30 − RM9.43', 'RM125.60 ÷ 10', 'RM125.60 − RM12.56'], () => { papar(nota22('Kadar tol contoh dalam buku teks.')); siap('10%: titik ke kiri satu tempat.'); });
} },
rPotong: { tj: 'Rebat 75%', sp: '3.1.2', hlm: 109, c: 'Tekan petak yang dipotong oleh rebat 75%.', m() {
  let n = 0; const w = papar('<div style="display:grid;gap:18px;justify-items:center"></div>'), h = papar(H('Setiap petak 25%. RM60 ÷ 4 = RM15')); w.innerHTML = `<div class="ayt">${S2('(1 − 75%) × RM60 = ' + KT)}</div><div class="ptg">${[0, 1, 2, 3].map(i => `<button type="button" class="kad pt" data-i="${i}">25%<br>RM15</button>`).join('')}</div>`;
  klik('.pt', b => { if (b.dataset.k || n > 2) return; b.dataset.k = 1; b.classList.add('ptx'); n++; ton(500 - n * 60); if (n < 3) return cakap(`Rebat ${n * 25}% setakat ini.`); w.querySelector('.ktk').textContent = 'RM15'; h.innerHTML = 'Rebat 75%. Bayar 25% sahaja, iaitu RM15.'; siap('75% + 25% = 100%'); });
} },
bBaucar: { tj: 'Baucar', sp: '3.1.1', hlm: 110, c: 'Berapa nilainya? Untuk apa? Tekan baucar.', m() {
  const X = [[baucar('Kedai Buku', 30, '#FFD98A', G.beg(.5)), 'buku dan alat tulis'], [baucar('Restoran', 12, '#FFC4D6', G.kedai(.55)), 'potongan harga makanan'], [baucar('Taman Tema Air', 10, '#A9E4E8', G.payungK), 'tiket masuk'], [baucar('Farmasi', 5, '#C9F2C2', G.hospital(.55)), 'jika belanja RM50 ke atas']], b = new Set();
  papar(`<div class="bcs">${X.map(x => `<button type="button" class="bcb">${x[0]}<span class="gn"></span></button>`).join('')}</div>`);
  klik('.bcb', (k, i) => { if (b.has(i)) return; b.add(i); k.querySelector('.gn').innerHTML = `<i class="muncul">${X[i][1]}</i>`; ton(560 + i * 50); if (b.size === 4) { papar(H('Baucar: untuk potongan harga atau ditukar dengan barangan')); siap('Semak tarikh dan syarat baucar.'); } });
} },
bGuna: { tj: 'Guna Baucar', sp: '3.3.1', hlm: 110, c: 'Baca syarat baucar dahulu.', m() {
  const F = baucar('Farmasi', 5, '#C9F2C2', '<small>belanja RM50 ke atas dalam satu resit</small>'), B = baucar('Kedai Buku', 30, '#FFD98A', '<small>buku dan alat tulis</small>'), k = (h, t) => `<div class="kk" style="width:480px;gap:22px"><div class="bcl">${h}</div><span class="hrg" style="font-size:30px">${t}</span></div>`;
  soalSisi(k(B, 'Beli buku RM48'), [['Berapa perlu dibayar?', 'RM18', ['RM18', 'RM30', 'RM78'], 'RM48 − RM30'], ['Bolehkah baucar ini digunakan?', 'Tidak boleh', ['Boleh', 'Tidak boleh'], 'RM45 kurang daripada RM50.', k(F, 'Jumlah resit RM45')], ['Berapa perlu dibayar?', 'RM57', ['RM5', 'RM57', 'RM67'], 'RM62 − RM5', k(F, 'Jumlah resit RM62')]]);
} },
rCuba: { tj: 'Cuba Ini', sp: '3.1.2', hlm: 133, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([[sg(G.kereta(1.3), 'Kereta RM35 800. Selepas rebat RM35 300. Nilai rebat?'), 'RM500', ['RM300', 'RM500', 'RM5 000'], 'RM35 800 − RM35 300'], [sg(G.tv(1.1), 'Tablet RM1 800. Rebat 2%. Nilai rebat?'), 'RM36', ['RM18', 'RM36', 'RM360'], '2 × RM18'], [sg(G.sofa(1.3), 'Harga RM4 129. Rebat tunai RM50. Harga selepas rebat?'), 'RM4 079', ['RM4 079', 'RM4 129', 'RM4 179'], 'Tolak rebat.'], [sg(G.rumah(1.2), 'Rumah RM400 000. Rebat 2%. Harga selepas rebat?'), 'RM392 000', ['RM8 000', 'RM320 000', 'RM392 000'], '2 × RM4 000 = RM8 000']]);
} },
ingat3: { tj: 'Ingat!', sp: '3.1.1', hlm: 110, c: 'Salin dalam buku.', m() { ingat(['<mark>Rebat</mark> potongan daripada jumlah bayaran', '<mark>Baucar</mark> untuk potongan harga atau tukar barang', '<span>Cara 1: kira rebat, kemudian <mark>tolak</mark></span>', '<span>Cara 2: rebat 10%, jadi bayar <mark>90%</mark></span>']); } },
/* 4 invois, bil, resit, cukai perkhidmatan */
iInvois: { tj: 'Baca Invois', sp: '3.1.1', hlm: 112, c: 'Pembekal hantar invois kepada pelanggan.', m() {
  const L = [['d1', 'Nama dan alamat pembekal', '#FFE27A'], ['d2', 'Nama dan alamat pelanggan', '#BFD9FF'], ['d3', 'Nombor dan tarikh invois', '#E3CCFF'], ['d4', 'Maklumat barang yang dibeli', '#C9F2C2'], ['d5', 'Maklumat bayaran', '#FFC4D6']];
  belajar([() => papar(`<div class="kr" style="gap:30px"><div class="dok rpt" style="width:720px"><b class="tjd">INVOIS</b><div class="d1">Syarikat Kemas, Jalan Maju, Alor Setar</div><div class="dkp"><div class="d2">Kepada: Jaya Komunikasi,<br>Jalan Bakti 1, Alor Setar</div><div class="d3">No. AS 1051<br>2 Mei 2022</div></div><table><tbody class="d4"><tr><th>Kuantiti</th><th>Butiran</th><th>Seunit (RM)</th><th>Jumlah (RM)</th></tr>${[[8, 'AB', 90000], [10, 'KK', 65000], [20, 'SS', 56500]].map(([k, n, h]) => `<tr><td>${k} unit</td><td>Telefon ${n}</td><td>${s2(h)}</td><td>${s2(h * k)}</td></tr>`).join('')}</tbody><tbody class="d5"><tr class="kaki"><td colspan="3">Jumlah</td><td>25 000.00</td></tr><tr class="kaki"><td colspan="3">Diskaun niaga (10%)</td><td>2 500.00</td></tr><tr class="kaki"><td colspan="3">Jumlah bayaran</td><td>22 500.00</td></tr></tbody></table></div><div class="isl" style="width:420px;gap:9px"></div></div>`),
    ...L.map(([c, t, w]) => () => { P.querySelectorAll('.' + c).forEach(e => e.style.background = w); P.querySelector('.isl').insertAdjacentHTML('beforeend', `<div class="hrg muncul" style="background:${w};padding:7px 16px">${t}</div>`); cakap({ d1: 'Siapa yang menjual?', d2: 'Siapa yang membeli?', d3: 'Penting untuk rekod.', d4: '8 × RM900 = RM7 200', d5: 'RM25 000 − RM2 500 = RM22 500' }[c]); }),
    () => { P.querySelector('.isl').insertAdjacentHTML('beforeend', H('Pengesahan: tandatangan pembekal', 'kecil')); cakap('Invois: senarai barang dan harga daripada pembekal.'); }]);
} },
iBil: { tj: 'Lengkapkan Bil', sp: '3.1.1', hlm: 113, c: 'Kuantiti darab harga seunit. Tekan petak.', m() {
  const X = [['Ikan', 1, 2000], ['Ayam goreng', 6, 300], ['Sayur', 1, 1300], ['Nasi', 3, 150], ['Barli', 3, 150]];
  bukaJad(`<div class="kr" style="gap:36px">${dok('BIL RESTORAN', '<small>10 Mei 2022 &nbsp; 1:00 petang &nbsp; Meja 6</small>', ['Item', 'Kuantiti', 'Seunit (RM)', 'Jumlah (RM)'], X.map(([n, k, h]) => [n, k, s2(h), bk(s2(h * k))]), [['Jumlah', bk('60.00')]], 740)}<div class="ist" style="--w:#FFF3B0;width:330px"><b>Bil</b><span>surat keterangan harga barang atau perkhidmatan yang diterima</span></div></div>`, ['1 × RM20.00', '6 × RM3.00', '1 × RM13.00', '3 × RM1.50', '3 × RM1.50', 'Tambah semua.'], () => siap('Semak bil sebelum membayar.'));
} },
iCukai: { tj: 'Cukai Perkhidmatan', sp: '3.1.2', hlm: 114, c: 'Makan di restoran RM60. Cukai 6%.', m() {
  langkah({ g: dok('RESIT RESTORAN', '<small>10 Mei 2022 &nbsp; No. 107005</small>', ['Perkara', 'RM'], [['Makanan', '60.00'], ['Cukai 6%', '<span class="ck1 tutupL">3.60</span>']], [['Jumlah bayaran', '<span class="ck2 tutupL">63.60</span>'], ['Tunai', '100.00'], ['Baki', '<span class="ck3 tutupL">36.40</span>']], 430), L: [['Cukai', '= 6% daripada RM60'], ['', `= ${pc(6, '10' + c0(0))} × RM6${c0(0)}`, '6% ialah 6 per 100.'], ['', `= ${pc('RM36', 10)}`, '6 × RM6 = RM36'], ['', '= RM3.60', 'Nilai cukai RM3.60.'], ['Jumlah bayaran', '= RM60 + RM3.60 = RM63.60', 'Tambah cukai.'], ['Baki', '= RM100 − RM63.60 = RM36.40']], sama: 1, j: 'Baki wang RM36.40', c2: 'Cukai ke atas perkhidmatan, contohnya restoran.', z: 29 });
  const L = maju; let n = 0; maju = () => { const r = L(); if (r) { n++; [3, 4, 5].forEach((q, i) => { if (n >= q) P.querySelector('.ck' + (i + 1)).classList.remove('tutupL'); }); } return r; };
} },
iPadan: { tj: 'Invois, Bil atau Resit?', sp: '3.1.1', hlm: 114, c: 'Tekan istilah. Kemudian tekan maksudnya.', m() {
  padan([['Invois', 'Senarai barangan dan harga yang dihantar oleh pembekal'], ['Bil', 'Surat keterangan harga barang atau perkhidmatan yang diterima'], ['Resit', 'Penyata rasmi bahawa bayaran sudah diterima'], ['Cukai perkhidmatan', 'Cukai atas perkhidmatan perniagaan tertentu seperti restoran']], () => { papar(H('Bil sebelum bayar. Resit selepas bayar.')); siap(); });
} },
iSusun: { tj: 'Susun Cerita', sp: '3.1.1', hlm: 113, c: 'Apakah yang berlaku dahulu? Tekan ikut turutan.', m() {
  const X = [['Makan di restoran', G.kedai(1)], ['Minta bil', kertas('BIL', '#BFD9FF')], ['Bayar wang', nota(100, 1.1)], ['Terima resit', kertas('RESIT', '#C9F2C2')]], R = kocok([0, 1, 2, 3]); let n = 0;
  papar(`<div class="baris" style="gap:16px">${R.map(i => `<button type="button" class="kad ssn" data-i="${i}"><i></i>${X[i][1]}<span>${X[i][0]}</span></button>`).join('')}</div>`);
  klik('.ssn', b => { if (b.dataset.k) return; if (+b.dataset.i !== n) { goyang(b); return silap('Fikir: apa berlaku sebelum itu?'); } b.dataset.k = 1; b.classList.add('ok'); b.style.order = n; b.querySelector('i').textContent = ++n; if (n === 4) { papar(H('Resit bukti bayaran sudah diterima')); siap(); } else betul(); });
} },
iLengkap: { tj: 'Lengkapkan Invois', sp: '3.1.2', hlm: 115, c: 'Kira dahulu. Tekan petak ikut turutan.', m() {
  bukaJad(dok('INVOIS', '<small>Kedai Waja &nbsp; No. P015 &nbsp; 8 April 2022</small>', ['Kuantiti', 'Butiran', 'Harga seunit', 'Jumlah'], [[120, 'Bola', 'RM4.00', bk('RM480')], [40, 'Gelung rotan', 'RM6.00', bk('RM240')]], [['Jumlah', bk('RM720')], ['Diskaun niaga 10%', bk('RM72')], ['Jumlah bayaran', bk('RM648')]], 860), ['120 × RM4', '40 × RM6', 'RM480 + RM240', '10% daripada RM720', 'RM720 − RM72'], () => siap('Semak: 90% × RM720 = RM648'));
} },
iCepat: { tj: 'Kira Cukai 6%', sp: '3.1.2', hlm: 115, c: 'Cari 1% dahulu, kemudian darab 6.', m() {
  const s = t => `<span style="font-size:32px;line-height:1.25;display:grid;justify-items:center;gap:10px">${t}</span>`, j = (a, b) => `<span style="font-size:29px;white-space:nowrap;color:#B0123F">${a}<br>= ${b}</span>`;
  bukaKad([[s(G.tv(.8) + 'Tiket wayang<br>RM10'), j('6 × 10 sen', 'RM0.60')], [s(G.katil(.8) + 'Hotel<br>RM320'), j('6 × RM3.20', 'RM19.20')], [s(G.kereta(.8) + 'Letak kereta<br>5 jam × RM1'), j('6 × 5 sen', 'RM0.30')]]); papar(nota22('Kadar 6% ialah contoh buku teks (tahun 2022). Kadar boleh berubah.'));
} },
iCuba: { tj: 'Cuba Ini', sp: '3.3.1', hlm: 134, c: 'Lihat resit. Kemudian pilih.', m() {
  const r = (a, b, c) => dok('RESIT TAMAN TEMA AIR', '<small>6.6.2022</small>', ['Kuantiti', 'Tiket', 'RM'], [[2, 'Dewasa', '230.00'], [3, 'Kanak-kanak', '270.00']], [['Jumlah', a], ['Cukai perkhidmatan 6%', b], ['Jumlah bayaran', c]], 560), B = `<div class="kk"><div class="papan"><b>BAUCAR PERCUMA</b><span>RM100 dan ke atas: RM10</span><span>RM300 dan ke atas: RM30</span><span>RM500 dan ke atas: RM50</span></div><span class="hrg" style="font-size:28px">Belanja RM530</span></div>`;
  soalSisi(r('?', '', ''), [['Jumlah harga tiket?', 'RM500', ['RM400', 'RM500', 'RM505'], 'RM230 + RM270'], ['Cukai perkhidmatan 6%?', 'RM30', ['RM6', 'RM30', 'RM60'], '6 × RM5', r('500.00', '?', '')], ['Jumlah bayaran?', 'RM530', ['RM470', 'RM503', 'RM530'], 'Tambah cukai.', r('500.00', '30.00', '?')], ['Nilai baucar?', 'RM50', ['RM10', 'RM30', 'RM50'], 'Lihat baris terakhir.', B]]);
} },
ingat4: { tj: 'Ingat!', sp: '3.1.1', hlm: 114, c: 'Salin dalam buku.', m() { ingat(['<mark>Invois</mark> senarai barang daripada pembekal', '<mark>Bil</mark> keterangan harga yang perlu dibayar', '<mark>Resit</mark> bukti bayaran sudah diterima', '<span>Cukai 6% daripada RM60 = <mark>6% × RM60</mark> = RM3.60</span>']); } },
/* 5 faedah dan dividen */
fFaedah: { tj: 'Faedah Simpanan', sp: '3.1.2', hlm: 116, c: 'Simpan RM10 000. Kadar faedah 2% setahun.', m() {
  langkah({ g: `<div class="baris">${G.bank(1.1)}<div class="ist" style="--w:#FFF3B0;width:340px"><b>Faedah</b><span>wang diperoleh apabila menyimpan di bank dalam tempoh tertentu</span></div></div><table class="jd kcl"><tr><th>Tarikh</th><th>Wang masuk</th><th>Baki</th></tr><tr><td>5 Januari 2021</td><td>RM10 000</td><td>RM10 000</td></tr><tr><td>5 Januari 2022</td><td>Faedah <span class="fd1 tutupL">RM200</span></td><td><span class="fd2 tutupL">RM10 200</span></td></tr></table>`, L: [['Nilai faedah', '= Kadar faedah × Simpanan'], ['', '= 2% × RM10 000', 'Kadar 2% setahun.'], ['', `= ${pc(2, '1' + c0(0) + c0(0))} × RM10 0${c0(0) + c0(0)}`, 'Mansuhkan dua sifar.'], ['', '= RM200', '2 × RM100 = RM200'], ['Baki', '= RM10 000 + RM200']], sama: 1, j: 'Baki wang RM10 200', c2: 'Faedah ditambah kepada simpanan.', z: 30 });
  const L = maju; let n = 0; maju = () => { const r = L(); if (r) { n++; if (n >= 3) $('.fd1').classList.remove('tutupL'); if (n >= 4) $('.fd2').classList.remove('tutupL'); } return r; };
} },
fDividen: { tj: 'Dividen Pelaburan', sp: '3.1.2', hlm: 117, c: 'Hadiah RM3 000 dilaburkan. Dividen 4% setahun.', m() {
  langkah({ g: `<div class="baris">${G.ijazah(1.1)}<div class="ist" style="--w:#FFF3B0;width:360px"><b>Dividen</b><span>bahagian keuntungan atas wang yang dilaburkan</span></div></div><div class="baris">${nota(100, 1.2)}<span class="hrg" style="font-size:32px">× 30 = RM3 000</span></div>${nota22('Kadar contoh buku teks (tahun 2021)')}`, L: [['Nilai dividen', '= Kadar dividen × Pelaburan'], ['', '= 4% × RM3 000', 'Kadar 4% setahun.'], ['', `= ${pc(4, '1' + c0(0) + c0(0))} × RM3 0${c0(0) + c0(0)}`, 'Mansuhkan dua sifar.'], ['', '= RM120', '4 × RM30 = RM120']], sama: 1, j: 'Dividen setahun RM120', c2: 'Simpan dapat faedah. Labur dapat dividen.', z: 32 });
} },
fBaki: { tj: 'Baki Selepas Setahun', sp: '3.1.2', hlm: 117, c: 'Pelaburan RM3 000, dividen 4%.', m() {
  belajar([() => papar(`<div>${bar([['100% ialah RM3 000', 78, BI], ['4%', 9, HJ]], null, [['Wang asal', 0, 1], ['Dividen', 1, 2]], 880)}</div>`), () => { papar(`<div class="baris" style="align-items:stretch;gap:30px"><div class="kpk c1" style="--w:#FFF3B0;width:480px"><b class="cr">Cara 1</b><span>RM3 000 + RM120</span><span>= RM3 120</span></div></div>`); cakap('Tambah dividen kepada wang asal.'); }, () => { P.querySelector('.c1').insertAdjacentHTML('afterend', `<div class="kpk muncul" style="--w:#FFF3B0;width:480px"><b class="cr">Cara 2</b><span>104% × RM3 000</span><span>= RM3 120</span></div>`); cakap('100% + 4% = 104%. Kemudian 104 × RM30.'); }]);
} },
fMesin: { tj: 'Mesin Faedah', sp: '3.1.2', hlm: 116, c: 'Ubah simpanan dan kadar. Lihat faedah.', m() {
  let S = 2000, K = 2; const b = new Set(), w = papar('<div class="msn"></div>');
  const l = () => { w.innerHTML = `<div><small>Simpanan</small><b>${rm(S)}</b><span class="baris"><button type="button" class="bt mf" data-k="S" data-v="-1000" aria-label="Kurang simpanan">−</button><button type="button" class="bt mf" data-k="S" data-v="1000" aria-label="Tambah simpanan">+</button></span></div><i>×</i><div style="--w:#FFC4D6"><small>Kadar setahun</small><b>${K}%</b><span class="baris"><button type="button" class="bt mf" data-k="K" data-v="-1" aria-label="Kurang kadar">−</button><button type="button" class="bt mf" data-k="K" data-v="1" aria-label="Tambah kadar">+</button></span></div><i>=</i><div style="--w:#C9F2C2;width:400px"><small>Faedah selepas setahun</small><b>${rm(S * K / 100)}</b>${longgok(pecahNota(S * K / 100), .75)}</div>`;
    w.querySelectorAll('.mf').forEach(e => e.onclick = () => { const d = +e.dataset.v; if (e.dataset.k === 'S') { if (S + d < 1000 || S + d > 9000) return silap('Cuba butang satu lagi.'); S += d; } else { if (K + d < 1 || K + d > 5) return silap('Cuba butang satu lagi.'); K += d; } b.add(e.dataset.k); l(); ton(d > 0 ? 620 : 380); const t = `${K}% × ${rm(S)} = ${rm(S * K / 100)}`; if (b.size === 2 && !w.dataset.k) { w.dataset.k = 1; siap(t); } else cakap(t); }); }; l(); papar(nota22('Kadar contoh sahaja.'));
} },
fKad: { tj: 'Faedah atau Dividen?', sp: '3.1.2', hlm: 118, c: 'Simpan atau labur? Kira, kemudian tekan.', m() {
  const X = [['Bank Warta', 'Simpan RM8 000', '2%', 'Faedah', 160, BI], ['Bank Setia', 'Simpan RM50 000', '1.5%', 'Faedah', 750, AS], ['Amanah saham', 'Labur RM5 000', '7%', 'Dividen', 350, UN], ['Unit amanah', 'Labur RM20 000', '8%', 'Dividen', 1600, '#FFC4D6']], b = new Set();
  papar(`<div class="fkd">${X.map(x => `<button type="button" class="kpk fk" style="--w:${x[5]}"><b>${x[0]}</b><span>${x[1]}</span><span>${x[2]} setahun</span><u></u></button>`).join('')}</div>`); papar(nota22('Kadar contoh dalam buku teks. Kadar sebenar berubah.'));
  klik('.fk', (k, i) => { if (b.has(i)) return; b.add(i); k.querySelector('u').innerHTML = `<i class="muncul">${X[i][3]} ${rm(X[i][4])}</i>`; ton(560 + i * 50); cakap([`2 × RM80`, `1.5 × RM500`, `7 × RM50`, `8 × RM200`][i]); if (b.size === 4) siap('Simpan: faedah. Labur: dividen.'); });
} },
fLaluan: { tj: 'Cari Laluan Betul', sp: '3.1.2', hlm: 118, c: 'Tambah RM20 setiap kali. Mula dengan RM40.', m() {
  const N = { A: [300, 52, 'Simpan RM2 000', 2, 2000], F: [690, 52, 'Simpan RM6 000', 1, 6000], B: [180, 210, 'Simpan RM1 000', 2, 1000], E: [540, 190, 'Simpan RM4 000', 2, 4000], G: [960, 160, 'Labur RM3 000', 3, 3000], D: [640, 288, 'Labur RM2 000', 5, 2000], C: [230, 356, 'Labur RM5 000', 3, 5000], H: [1005, 356, 'Labur RM1 500', 8, 1500] }, T = ['MA', 'MB', 'AF', 'AE', 'FE', 'FG', 'BE', 'BC', 'EG', 'ED', 'CD', 'DG', 'DH', 'CH', 'GH'], J = 'AFEDH', p = k => k === 'M' ? [60, 110] : N[k]; let n = 0, kini1 = 'M';
  const s = papar(`<svg class="gb pp" width="1160" height="410" viewBox="0 0 1160 410" role="group" aria-label="Peta laluan">${T.map(t => { const [a, b] = [p(t[0]), p(t[1])]; return `<path data-t="${t}" d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#fff" stroke-width="16"/>`; }).join('')}<g><circle cx="60" cy="110" r="48" fill="#D1457A"/>${teks(60, 119, 'Mula', 27, '#fff')}</g>${Object.entries(N).map(([k, v]) => `<g role="button" tabindex="0" class="nd" data-n="${k}" aria-label="${v[2]}, ${v[3]}%"><rect x="${v[0] - 118}" y="${v[1] - 40}" width="236" height="80" rx="18" fill="#FFF3B0" stroke="${DK}" stroke-width="4"/><g class="is">${teks(v[0], v[1] - 6, v[2], 26)}${teks(v[0], v[1] + 27, v[3] + '% setahun', 26)}</g></g>`).join('')}</svg>`);
  s.querySelectorAll('.nd').forEach(e => { const g = () => { const k = e.dataset.n; if (n >= 5 || e.dataset.k) return; if (k !== J[n]) { goyang(e); return silap(`Cari yang bernilai RM${40 + n * 20}.`); } e.dataset.k = 1; const v = N[k]; e.querySelector('rect').setAttribute('fill', '#7ED36B'); e.querySelector('.is').innerHTML = teks(v[0], v[1] + 14, 'RM' + v[3] * v[4] / 100, 42); const t = s.querySelector(`[data-t="${kini1 + k}"],[data-t="${k + kini1}"]`); if (t) t.setAttribute('stroke', '#E0303F'); kini1 = k; if (++n === 5) siap('RM40, RM60, RM80, RM100, RM120. Sampai!'); else betul(`${v[3]}% × ${rm(v[4])} = RM${v[3] * v[4] / 100}`); }; e.onclick = g; e.onkeydown = x => { if (x.key === 'Enter' || x.key === ' ') { x.preventDefault(); g(); } }; });
} },
fCuba: { tj: 'Cuba Ini', sp: '3.1.2', hlm: 134, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([[sg(G.kedai(1.2), 'Labur RM10 000. Dividen 9.5% setahun. Nilai dividen?'), 'RM950', ['RM95', 'RM950', 'RM9 500'], '9.5 × RM100'], [sg(G.bank(1.2), 'Simpan RM8 000. Faedah 1.5% setahun. Nilai faedah?'), 'RM120', ['RM80', 'RM120', 'RM1 200'], '1.5 × RM80'], [sg(G.tabung(1.1), 'Simpan RM3 500. Faedah 2% setahun. Baki selepas setahun?'), 'RM3 570', ['RM70', 'RM3 570', 'RM4 200'], 'Faedah RM70. Tambah kepada simpanan.']]);
} },
ingat5: { tj: 'Ingat!', sp: '3.1.1', hlm: 117, c: 'Salin dalam buku.', m() { ingat(['<mark>Faedah</mark> wang daripada simpanan di bank', '<mark>Dividen</mark> bahagian keuntungan daripada pelaburan', '<span>Nilai faedah = <mark>Kadar faedah × Simpanan</mark></span>', '<span>Nilai dividen = <mark>Kadar dividen × Pelaburan</mark></span>']); } },
/* 6 aset dan liabiliti */
aApa: { tj: 'Aset dan Liabiliti', sp: '3.1.1', hlm: 120, c: 'Ini milik kita.', m() {
  const k = (n, w, t, X) => `<div class="kpk muncul" style="--w:${w};width:570px;gap:14px"><b style="font-size:44px">${n}</b><small>${t}</small><div class="gd2">${X.map(([g, x]) => `<div>${g}<small>${x}</small></div>`).join('')}</div></div>`;
  belajar([() => papar(`<div class="baris dd" style="align-items:stretch;gap:26px">${k('Aset', '#C9F2C2', 'apa yang dimiliki', [[nota(50, 1), 'Wang tunai'], [G.rumah(.85), 'Rumah'], [G.tabung(.75), 'Simpanan'], [G.cincin(.85), 'Barang kemas']])}</div>`), () => { P.querySelector('.dd').insertAdjacentHTML('beforeend', k('Liabiliti', '#FFC4D6', 'tanggungan kewangan atau hutang', [[G.kereta(.75), 'Pinjaman kereta'], [G.rumah(.85), 'Pinjaman perumahan'], [G.ijazah(.8), 'Pinjaman pendidikan'], [G.kad(.75), 'Hutang kad kredit']])); cakap('Ini hutang yang mesti dibayar.'); }, () => { cakap('Apa akan berlaku jika hutang tidak dibayar? Bincangkan.'); }]);
} },
aAsing: { tj: 'Milik atau Hutang?', sp: '3.1.1', hlm: 120, c: 'Tekan aset atau liabiliti.', m() { asing([['Aset', '#C9F2C2'], ['Liabiliti', '#FFC4D6']], [['Barang kemas', 0, G.cincin(.6)], ['Pinjaman kereta', 1, G.kereta(.6)], ['Simpanan tetap', 0, G.tabung(.55)], ['Kereta dibeli tunai', 0, G.kereta(.6)], ['Hutang kad kredit', 1, G.kad(.7)], ['Wang tunai', 0, nota(100, .9)], ['Pinjaman pendidikan', 1, G.ijazah(.6)], ['Pinjaman perumahan', 1, G.rumah(.6)]], () => siap('Kereta beli tunai: aset. Kereta pinjaman: ada hutang.')); } },
aSusut: { tj: 'Nilai Aset Boleh Susut', sp: '3.1.1', hlm: 120, c: 'Kereta dibeli secara tunai RM25 000.', m() {
  belajar([() => papar(`<div class="baris" style="gap:40px;align-items:flex-end"><div class="brg">${G.kereta(1.9)}<span class="hrg" style="font-size:36px;background:#C9F2C2">RM25 000</span><b style="font-size:28px">Beli</b></div><div class="brg ss1 tutupL"><b style="font-size:28px">selepas 3 tahun</b>${AP.replace('class="apn"', 'style="width:150px"')}</div><div class="brg ss2 tutupL">${G.kereta(1.3)}<span class="hrg" style="font-size:36px;background:#FFC4D6">RM15 000</span><b style="font-size:28px">Jual</b></div></div>`), () => { ['.ss1', '.ss2'].forEach(q => P.querySelector(q).classList.remove('tutupL')); cakap('Harga jualnya RM15 000 sahaja.'); }, () => { papar(H('RM25 000 − RM15 000 = RM10 000')); cakap('Nilainya berkurang RM10 000.'); }, () => { papar(`<div class="ist" style="--w:#BFD9FF;width:auto"><span><b>Susut nilai</b> ialah berkurangan nilai</span></div>`); cakap('Komputer dan telefon juga susut nilai.'); }]);
} },
aJumlah: { tj: 'Jumlah Aset dan Liabiliti', sp: '3.3.1', hlm: 134, c: 'Hijau aset. Merah jambu liabiliti. Tambah!', m() {
  const X = [['Rumah', 128000, 0], ['Pinjaman pelajaran', 16000, 1], ['Hutang kad kredit', 7460, 1], ['Simpanan tetap', 20000, 0], ['Wang tunai', 2500, 0], ['Pinjaman kereta', 40000, 1]];
  kira({ g: `<div class="lgk" style="max-width:1200px;gap:8px">${X.map(([n, v, k]) => `<span class="hrg" style="font-size:25px;background:${k ? '#FFC4D6' : '#C9F2C2'}">${n} ${rm(v)}</span>`).join('')}</div>`, a: '', asing: 1, lbl: ['Aset', 'Liabiliti'], k: [tambah(RM, 128000, 20000, 2500), tambah(RM, 16000, 7460, 40000)], j: 'Aset RM150 500<br>Liabiliti RM63 460', c2: 'Aset lebih besar daripada liabiliti.', maks: 300 });
} },
aSiapa: { tj: 'Banding Dua Orang', sp: '3.3.1', hlm: 135, c: 'Pendapatan tahunan mereka sama.', m() {
  kira({ g: `<table class="jd kcl"><tr><th>Nama</th><th>Puan Ain</th><th>Puan Maryanti</th></tr><tr><td>Aset</td><td class="on">RM125 108</td><td class="on">RM209 400</td></tr><tr><td>Liabiliti</td><td style="background:#FFC4D6">RM37 264</td><td style="background:#FFC4D6">RM121 901</td></tr></table>`, a: 'Aset − Liabiliti', asing: 1, lbl: ['Puan Ain', 'Puan Maryanti'], k: [tolak(RM, 125108, 37264), tolak(RM, 209400, 121901)], j: 'Puan Ain lebih bijak<br>mengurus kewangan', c2: 'RM87 844 lebih besar daripada RM87 499.', maks: 250 });
} },
aCuba: { tj: 'Cuba Ini', sp: '3.3.1', hlm: 129, c: 'Asingkan aset dan liabiliti dahulu.', m() {
  soalSisi(`<div style="display:grid;gap:16px">${[['John', BI, ['Simpanan tetap RM90 000', 'Hutang kad kredit RM1 500', 'Pinjaman kereta RM25 000']], ['Jenny', UN, ['Barang kemas RM20 000', 'Kereta (dibeli tunai) RM55 000', 'Pinjaman pendidikan RM18 000']]].map(([n, w, t]) => `<div class="ist" style="--w:${w};width:560px;text-align:left"><b>${n}</b>${t.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}</div>`, [['Jumlah aset mereka?', 'RM165 000', ['RM75 000', 'RM90 000', 'RM165 000'], 'RM90 000 + RM20 000 + RM55 000'], ['Liabiliti John?', 'RM26 500', ['RM1 500', 'RM26 500', 'RM90 000'], 'RM1 500 + RM25 000'], ['Beza liabiliti mereka?', 'RM8 500', ['RM7 000', 'RM8 500', 'RM44 500'], 'RM26 500 − RM18 000']]);
} },
ingat6: { tj: 'Ingat!', sp: '3.1.1', hlm: 120, c: 'Salin dalam buku.', m() { ingat(['<mark>Aset</mark> apa yang dimiliki', '<mark>Liabiliti</mark> tanggungan kewangan atau hutang', '<mark>Susut nilai</mark> nilai aset berkurang', '<span>Contoh aset: rumah. Contoh liabiliti: pinjaman.</span>']); } },
/* 7 insurans dan takaful */
nApa: { tj: 'Perlindungan', sp: '3.2.1', hlm: 121, c: 'Kadang-kadang perkara buruk berlaku.', m() {
  const k = (g, t) => `<div class="brg">${g}<span class="hrg">${t}</span></div>`;
  belajar([() => papar(`<div style="display:grid;justify-items:center;gap:6px"><div class="py tutupL">${G.payung(.95)}</div><div class="baris" style="gap:50px;align-items:flex-end">${k(G.orang(1.1), 'Diri')}${k(`<div style="display:flex">${G.orang(.9, '#D1457A')}${G.orang(.9, '#3FA84A')}</div>`, 'Keluarga')}${k(G.rumah(1.2), 'Rumah')}${k(G.kereta(1), 'Kereta')}</div></div>`), () => { P.querySelector('.py').className = 'py muncul'; cakap('Insurans dan takaful seperti payung.'); }, () => { papar(H('Insurans dan takaful melindungi aset dan pencarum')); cakap('Pencarum ialah orang yang menyertainya.'); }]);
} },
nBanding: { tj: 'Insurans dan Takaful', sp: '3.2.1', hlm: 121, c: 'Dua cara, satu tujuan: perlindungan.', m() {
  const X = [['Konsep', 'Jual beli', 'Sumbangan'], ['Orang', 'Pembeli dan penjual', 'Pencarum dan ejen'], ['Risiko', 'Ditanggung syarikat insurans', 'Ditanggung peserta secara kumpulan'], ['Wang', 'Premium milik syarikat', 'Sumbangan milik Dana Takaful'], ['Diawasi', 'Undang-undang kerajaan', 'Undang-undang syariah dan kerajaan'], ['Patuh syariah', 'Tidak wajib', 'Wajib']], K = ['', 'Siapa yang terlibat?', 'Siapa yang menanggung risiko?', 'Wang itu milik siapa?', 'Siapa yang mengawasi?', 'Sebut bezanya sekali lagi.'];
  const b = x => `<tr class="muncul"><td style="background:#fff">${x[0]}</td><td style="background:#BFD9FF">${x[1]}</td><td style="background:#C9F2C2">${x[2]}</td></tr>`;
  belajar([() => papar(`<table class="jd bnd"><tr><th></th><th style="background:#8FC1FF">Insurans</th><th style="background:#8FE08A">Takaful</th></tr>${b(X[0])}</table>`), ...X.slice(1).map((x, i) => () => { P.querySelector('.bnd').insertAdjacentHTML('beforeend', b(x)); cakap(K[i + 1]); })]);
} },
nAsing: { tj: 'Insurans atau Takaful?', sp: '3.2.1', hlm: 121, c: 'Baca ciri. Tekan jawapan.', m() { asing([['Insurans', BI], ['Takaful', HJ]], [['Konsep jual beli', 0], ['Konsep sumbangan', 1], ['Risiko ditanggung peserta secara kumpulan', 1], ['Premium milik syarikat', 0], ['Wajib patuh syariah', 1], ['Risiko ditanggung syarikat', 0]], () => { papar(H('Kedua-duanya melindungi aset dan pencarum')); siap(); }); } },
nGuna: { tj: 'Bila Ia Membantu?', sp: '3.2.2', hlm: 122, c: 'Apakah bantuannya? Teka, kemudian tekan.', m() {
  const X = [['Perubatan', G.hospital(1.15), 'menampung perbelanjaan rawatan'], ['Perjalanan', G.bagasi(1), 'melindungi jika aset hilang'], ['Kebakaran', G.api(1), 'wang pampasan jika rumah musnah'], ['Kemalangan', G.langgar(1.05), 'ganti rugi baiki kereta dan kecederaan']], b = new Set();
  papar(`<div class="baris" style="align-items:stretch;gap:16px">${X.map(x => `<button type="button" class="kad gna"><b>${x[0]}</b>${x[1]}<span></span></button>`).join('')}</div>`);
  klik('.gna', (k, i) => { if (b.has(i)) return; b.add(i); k.classList.add('ok'); k.querySelector('span').innerHTML = `<i class="muncul">${X[i][2]}</i>`; ton(560 + i * 50); if (b.size === 4) siap('Itulah kepentingan insurans dan takaful.'); });
} },
nPadan: { tj: 'Padankan Situasi', sp: '3.2.2', hlm: 122, c: 'Perlindungan mana sesuai? Padankan.', m() { padan([['Perubatan', 'Ali dirawat di hospital selama seminggu'], ['Perjalanan', 'Beg Mei Ling hilang semasa melancong'], ['Kebakaran', 'Rumah Encik Raju musnah terbakar'], ['Kemalangan', 'Kereta ibu rosak akibat perlanggaran']], () => { papar(H('Risiko berbeza, perlindungan berbeza')); siap(); }); } },
nKata: { tj: 'Lengkapkan Ayat', sp: '3.2.2', hlm: 135, c: 'Pilih kata untuk petak kuning.', m() {
  isiRuang(`<div class="lkh kt2" style="font-size:30px;gap:12px">${['Insurans dan takaful melindungi # dan pencarum', 'Menampung perbelanjaan # perubatan', 'Mendapat wang # akibat kemusnahan rumah', 'Membuat # untuk membaiki kereta selepas kemalangan'].map(t => `<span>${t.replace('#', '<span class="lb kos">?</span>')}</span>`).join('')}</div>`, ['pampasan', 'aset', 'tuntutan', 'rawatan'], ['aset', 'rawatan', 'pampasan', 'tuntutan'], () => siap('Tiga kepentingan. Sebut bersama-sama!'), ['Rumah dan kereta ialah...', 'Di hospital, kita terima...', 'Wang ganti kerugian.', 'Minta ganti rugi.']);
} },
ingat7: { tj: 'Ingat!', sp: '3.2.2', hlm: 122, c: 'Salin dalam buku.', m() { ingat(['<span>Fungsi: <mark>melindungi</mark> aset dan pencarum</span>', '<mark>Insurans</mark> konsep jual beli', '<mark>Takaful</mark> konsep sumbangan', '<span>Contoh: perubatan, kebakaran, kemalangan, perjalanan</span>']); } },
/* 8 selesaikan masalah */
sRumah: { tj: 'Jual Rumah', sp: '3.3.1', hlm: 123, c: 'Puan Linda jual rumah. Berapa untungnya?', m() { kira({ g: `${bar([['RM230 000', 230, AS], ['?', 55, HJ]], ['Harga jual RM285 000', 0, 2], [['Harga beli', 0, 1], ['Untung', 1, 2]], 470)}`, a: '<span style="font-size:28px">Untung = Harga jual − Harga beli</span>', asing: 1, sisi: 1, lbl: ['Selesaikan', 'Semak'], k: [tolak(RM, 285000, 230000), tambah(RM, 230000, 55000)], j: 'Untung RM55 000', c2: 'Hendak untung RM80 000? Kira harga jualnya!' }); } },
sPerabot: { tj: 'Cukupkah RM3 000?', sp: '3.3.1', hlm: 124, c: 'Beli sofa dan katil. Ada rebat.', m() {
  kira({ g: `<div class="baris" style="gap:24px">${brg(G.sofa(.8), 'RM1 150')}${brg(G.katil(.75), 'RM1 978')}<div class="ist" style="--w:#FFC4D6;width:330px"><span>Rebat RM50 bagi setiap pembelian RM1 000</span></div></div>`, a: '<span style="font-size:28px">Jumlah harga. Kemudian tolak rebat <span style="white-space:nowrap">3 × RM50 = RM150.</span></span>', k: [tambah(RM, 1150, 1978), tolak(RM, 3128, 150)], j: 'RM2 978. Ya, cukup!', c2: 'RM3 128 ada tiga RM1 000. Rebat RM150.', maks: 260 });
} },
sSayur: { tj: 'Cuba Jaya: Beli Sayur', sp: '3.3.1', hlm: 125, c: 'Belanja tepat RM120. Cari dua cara.', m() {
  const V = [['Kacang buncis', 5, 1, '#7ED36B'], ['Cili', 8, 2, '#FF7A6B']], n = [4, 4], J = []; const w = papar('<div class="syr"></div>'), t = papar('<div class="hrk" style="height:64px"><i></i><b></b></div>'), h = papar('<div class="baris" style="min-height:62px"></div>');
  w.innerHTML = V.map(([x, k, u, c], i) => `<div class="kpk" style="--w:#fff;width:550px"><span>${x}</span><small>Kos RM${k} + untung RM${u} = <b style="color:#B0123F">RM${k + u} sekilogram</b></small><span class="baris"><button type="button" class="bt sy" data-i="${i}" data-v="-1" aria-label="Kurang ${x}">−</button><b class="kg" style="background:${c}"></b><button type="button" class="bt sy" data-i="${i}" data-v="1" aria-label="Tambah ${x}">+</button></span></div>`).join('');
  const l = () => { w.querySelectorAll('.kg').forEach((e, i) => e.textContent = n[i] + ' kg'); const j = n[0] * 6 + n[1] * 10; t.querySelector('i').style.cssText = `width:${Math.min(100, j / 1.2)}%;background:${j > 120 ? '#FF9AA3' : j === 120 ? '#7ED36B' : '#FFE27A'}`; t.querySelector('b').textContent = `RM${n[0] * 6} + RM${n[1] * 10} = RM${j}`; t.querySelector('b').style.fontSize = '34px'; return j; }; l();
  klik('.sy', b => { const i = +b.dataset.i, d = +b.dataset.v; if (n[i] + d < 1 || n[i] + d > 20) return silap('Cuba sayur satu lagi.'); n[i] += d; const j = l(), k = n.join(); ton(400 + j * 2); if (j !== 120) return cakap(j > 120 ? 'Terlebih. Kurangkan.' : `Kurang RM${120 - j} lagi.`); if (J.includes(k)) return cakap('Sudah jumpa. Cari cara lain.'); J.push(k); h.insertAdjacentHTML('beforeend', H(`${n[0]} kg buncis, ${n[1]} kg cili`)); if (J.length === 2) siap('Ada lebih daripada satu jawapan!'); else if (J.length < 2) betul('Tepat RM120! Cari satu lagi.'); });
} },
sBerus: { tj: 'Beli Berus Lagi', sp: '3.3.1', hlm: 126, c: 'Sudah belanja RM72. Bayar 2 keping RM50.', m() { kira({ g: `<div class="baris">${nota(50, 1)}${nota(50, 1)}<div class="lkh" style="font-size:27px;gap:6px"><span>Baki RM100 − RM72 = RM28</span><span style="background:#FFE27A">9 berus lagi, RM0.80 sebatang</span></div></div>`, a: S2(`RM28 − 9 × RM0.80 = ${KT}`), k: [darab(RS, 80, 9), tolak(RS, 2800, 720)], j: 'Baki RM20.80', c2: 'Semak: RM20.80 + RM7.20 = RM28.00', maks: 270 }); } },
sJersi: { tj: 'Invois Jersi dan Topi', sp: '3.3.1', hlm: 127, c: 'Kira satu demi satu. Tekan petak.', m() {
  bukaJad(dok('INVOIS', '', ['Butiran', 'Kuantiti', 'Harga seunit', 'Jumlah'], [['Jersi', 60, 'RM25.00', bk('RM1 500')], ['Topi', 100, 'RM9.80', bk('RM980')]], [['Jumlah', bk('RM2 480')], ['Diskaun niaga 10%', bk('RM248')], ['Jumlah yang perlu dibayar', bk('RM2 232')]], 900), ['60 × RM25', '100 × RM9.80', 'RM1 500 + RM980', '10% × RM2 480', 'RM2 480 − RM248'], () => { siap('Cara lain: 90% × RM2 480'); });
} },
sHotel: { tj: 'Menginap Dua Malam', sp: '3.3.1', hlm: 128, c: 'Semalam RM280. Cukai perkhidmatan 6%.', m() {
  langkah({ g: `<div class="baris">${G.katil(1.2)}</div><div class="lkh" style="font-size:29px"><span>2 malam × RM280</span><span style="background:#FFC4D6">Cukai 6% (contoh buku)</span></div>`, L: [['Harga bilik', '= 2 × RM280 = RM560'], ['Cukai', `= ${pc(6, '10' + c0(0))} × RM56${c0(0)}`, 'Kira cukai atas RM560.'], ['', `= ${pc('RM336', 10)} = RM33.60`, '6 × RM56 = RM336'], ['Jumlah bayaran', '= RM560 + RM33.60', 'Harga bilik tambah cukai.'], ['', '= RM593.60', 'Sekarang semak.'], ['<b class="cr">Semak</b>', `${pc('RM33.60', 'RM560')} × 100% = 6%`]], sama: 1, j: 'Bayaran RM593.60', c2: 'Peratus cukai betul, jadi jawapan betul.', z: 28 });
} },
sAira: { tj: 'Simpan dan Labur', sp: '3.3.1', hlm: 130, c: 'RM10 000. Simpan RM6 000, selebihnya labur.', m() {
  langkah({ g: `${bar([['RM6 000', 6, BI], ['RM4 000', 4, AS]], ['RM10 000', 0, 2], [['Simpan 2%', 0, 1], ['Labur 8%', 1, 2]], 470)}${nota22('Kadar contoh dalam buku teks')}`, L: [['Labur', '= RM10 000 − RM6 000'], ['', '= RM4 000', 'Selebihnya dilaburkan.'], ['Dividen', '= 8% × RM4 000', 'Labur dapat dividen 8%.'], ['', `= ${pc(8, '1' + c0(0) + c0(0))} × RM4 0${c0(0) + c0(0)}`, 'Mansuhkan dua sifar.'], ['', '= RM320']], sama: 1, j: 'Dividen RM320 selepas setahun', c2: 'Faedah RM6 000 pula RM120. Betulkah? Buktikan!', z: 33 });
} },
sCuba: { tj: 'Cuba Ini', sp: '3.3.1', hlm: 131, c: 'Lukis rajah. Kira. Kemudian pilih.', m() {
  soal([[sg(G.telefon(1), 'Rugi RM1 020 selepas menjual 4 telefon. Harga kos sebuah RM829. Harga jual sebuah?'), 'RM574', ['RM255', 'RM574', 'RM1 084'], 'Rugi sebuah: RM1 020 ÷ 4 = RM255'], [sg(`<div class="baris">${G.beg(1)}${G.kasut(1.2)}</div>`, 'Beg: kos RM1 000, jual RM1 300. Kasut dijual RM1 000, untung sama. Harga kos kasut?'), 'RM700', ['RM300', 'RM700', 'RM1 300'], 'Untung beg RM300.'], [sg(G.kerusi(1), 'Jual kerusi RM2 700, rugi RM300. Hendak untung RM400. Harga jual baharu?'), 'RM3 400', ['RM2 800', 'RM3 000', 'RM3 400'], 'Harga kos RM3 000.'], [sg(G.dingin(1.2), 'Penyaman udara RM2 150, diskaun 20%. Beli dua buah. Berapa jimat?'), 'RM860', ['RM430', 'RM860', 'RM3 440'], '20% × RM2 150 = RM430']]);
} },
sCuba2: { tj: 'Cuba Ini', sp: '3.3.1', hlm: 132, c: 'Baca syarat dahulu. Kemudian pilih.', m() {
  soal([[sg(`<div class="baris">${G.nasi(1.1)}${G.nasi(1.1)}</div>`, 'Dua set makanan, RM17.50 satu set. Cukai 6%. Bayar dengan RM500. Baki?'), 'RM462.90', ['RM462.90', 'RM465', 'RM481.45'], '2 × RM17.50 = RM35. Cukai RM2.10.'], [sg(kertas('BIL', '#fff'), 'Jumlah pembelian RM352. Rebat RM10 bagi setiap RM100. Jumlah rebat?'), 'RM30', ['RM10', 'RM30', 'RM35.20'], 'Berapa kali RM100?'], [sg(G.bank(1.2), 'Baki RM5 000. Faedah 2% setahun. Jumlah selepas setahun?'), 'RM5 100', ['RM5 020', 'RM5 100', 'RM6 000'], '2 × RM50 = RM100'], [sg(`<div class="baris">${G.roti(.9)}${G.roti(1.1)}${G.roti(1.3)}</div>`, 'Roti RM2.50, RM4.50 dan RM8. Diskaun 30%. Cukupkah RM10?'), 'Kurang 50 sen', ['Cukup', 'Kurang 50 sen', 'Kurang RM5'], '70% × RM15 = RM10.50']]);
} },
ingat8: { tj: 'Ingat!', sp: '3.3.1', hlm: 123, c: 'Salin dalam buku.', m() { ingat(['<mark>Fahami soalan</mark> gariskan maklumat penting', '<mark>Fikir cara</mark> lukis bar, jadual atau cuba jaya', '<mark>Selesaikan</mark> tulis ayat matematik', '<mark>Semak</mark> guna operasi songsang']); } }
};
/* ---------- bantuan slaid (dinaikkan) ---------- */
// bar 10 petak = 100%; n petak pertama dipotong
function sepuluh(n, t, W = 500) { const p = W / 10; return `<svg class="gb" width="${W + 8}" height="104" viewBox="-4 0 ${W + 8} 104" role="img" aria-label="Sepuluh petak, ${n} dipotong">${Array.from({ length: 10 }, (_, i) => `<rect x="${i * p}" y="4" width="${p}" height="56" fill="${i < n ? '#FF9AA3' : HJ}" stroke="${DK}" stroke-width="3"/>${t ? teks(i * p + p / 2, 40, t, 23) : ''}`).join('')}${n ? teks(n * p / 2, 92, n * 10 + '%', 28, '#B0123F') : ''}${teks((n + 10) * p / 2, 92, 100 - n * 10 + '%', 28, '#1F7A3A')}</svg>`; }
function saizKecil(h) { P.querySelectorAll('svg.lz').forEach(s => { s.style.height = h + 'px'; }); }
function kertas(t, w) { return gb(90, 78, `<path d="M10 4h70v70l-9-7-9 7-8-7-9 7-9-7-9 7-9-7-8 7z" fill="${w}" stroke="${DK}" stroke-width="4" stroke-linejoin="round"/>${teks(45, 32, t, 22)}<path d="M22 44h46M22 56h30" stroke="${DK}" stroke-width="4"/>`, 1.1); }
G.payungK = gb(120, 90, '<path d="M4 70q14-14 28 0t28 0 28 0 28 0" stroke="#1668B8" stroke-width="9" fill="none"/><path d="M24 6h20v18q0 22 40 26" stroke="#F0702A" stroke-width="13" fill="none" stroke-linecap="round"/>', .6);
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Harga Kos, Harga Jual, Untung dan Rugi', w: '#FFC9A8', i: G.pisang(.8), s: ['uPisang', 'uUbah', 'uKos', 'uRugi', 'uPiano', 'uJadual', 'uAsing', 'uCuba', 'ingat1'] },
  { nama: 'Diskaun', w: '#A8E6CF', i: '− 20%', s: ['dBeg', 'dMesin', 'dKedai', 'dPeratus', 'dIstilah', 'dJadual', 'dCuba', 'ingat2'] },
  { nama: 'Rebat dan Baucar', w: '#8FD8F7', i: '10%', s: ['rResit', 'rTol1', 'rTol2', 'rKenderaan', 'rPotong', 'bBaucar', 'bGuna', 'rCuba', 'ingat3'] },
  { nama: 'Invois, Bil, Resit dan Cukai Perkhidmatan', w: '#D9C2F5', i: kertas('BIL', '#fff'), s: ['iInvois', 'iBil', 'iCukai', 'iPadan', 'iSusun', 'iLengkap', 'iCepat', 'iCuba', 'ingat4'] },
  { nama: 'Faedah dan Dividen', w: '#A9E4E8', i: G.bank(.75), s: ['fFaedah', 'fDividen', 'fBaki', 'fMesin', 'fKad', 'fLaluan', 'fCuba', 'ingat5'] },
  { nama: 'Aset dan Liabiliti', w: '#BFE8A8', i: G.cincin(.75), s: ['aApa', 'aAsing', 'aSusut', 'aJumlah', 'aSiapa', 'aCuba', 'ingat6'] },
  { nama: 'Insurans dan Takaful', w: '#D9E89A', i: G.payung(.22), s: ['nApa', 'nBanding', 'nAsing', 'nGuna', 'nPadan', 'nKata', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['sRumah', 'sPerabot', 'sSayur', 'sBerus', 'sJersi', 'sHotel', 'sAira', 'sCuba', 'sCuba2', 'ingat8'] }
];
mulaNota();
