'use strict';
/* Tahun 5 · Bab 3: Wang. Buku teks hlm 91–118.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 5 · Bab 3', tajuk: 'Wang' };
/* ==================== BENTUK LAZIM ====================
   Blok ini disalin daripada t4-wang. Semua digit, simpanan dan kumpul semula dikira di sini, bukan ditaip.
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
  const w = o.k, e = papar(letak(o, w)), svg = [...e.querySelectorAll('svg.lz')], maks = o.maks || ((o.tegak || w.length > 1 && !o.sisi) ? 285 : 430); saizLz(e, maks);
  const semua = w.flatMap((x, i) => x.S.map((s, j) => ({ i, j: j + 1, n: s.n }))), had = 11 - (o.t ? o.t.length : 0), per = Math.ceil(semua.length / had), L = [];
  for (let i = per - 1; i < semua.length + per - 1; i += per) { const z = Math.min(i, semua.length - 1), dari = Math.max(0, i - per + 1); L.push(() => { for (let q = dari; q <= z; q++) dedah(svg[semua[q].i], semua[q].j); const n = semua.slice(dari, z + 1).map(x => x.n).filter(Boolean).at(-1); if (n) cakap(n); }); }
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
/* darab 20, 30, ...: tulis 0 dahulu, kemudian darab puluh */
function darabPuluh(U, v, k) {
  const wang = U.rm && U.r, a = k / 10, J = v * k, z = wang ? 2 : 0, g = petak(U, pj(J) - z, z), X = p => p < z ? g.X(1, p) : g.X(0, p - z), y0 = 74, yk = y0 + BR, yj = yk + 58, L = pj(v); let c = 0;
  const T = baris1(v, y0, U, g) + teks(20, yk, '×', 42) + teks(X(1), yk, a) + teks(X(0), yk, 0, 40, MR) + grs(8, yk + 14, g.w - 8, yk + 14) + (U.rm ? teks(g.kiri + 2, yj, 'RM', 34, DK, 'start') + (wang ? teks(g.dot, yj, '.') : '') : '');
  const S = [{ s: teks(X(0), yj, 0, 40, MR), d: 0, n: 'Tulis 0 dahulu.' }];
  for (let p = 0; p < L; p++) { const t = Math.floor(v / 10 ** p) % 10 * a + c, u = t % 10, h = p === L - 1; c = Math.floor(t / 10); S.push({ s: teks(X(p + 1), yj, u) + (c && !h ? teks(X(p + 1), y0 - 42, c, 27, MR) : ''), d: u, n: c && !h ? `${t}: tulis ${u}, simpan ${c}.` : '' }); if (h && c) S.push({ s: teks(X(p + 2), yj, c), d: c }); }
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
/* ---------- aktiviti: titik perpuluhan melompat satu tempat setiap tekan ---------- */
function lompat(Q) { // Q: [sen, 'x' darab atau 'b' bahagi, 10 | 100 | 1000]
  let q = 0; const ini = kini, w = papar('<div style="display:grid;gap:22px;justify-items:center"></div>');
  const mula = () => {
    const [v, o, n] = Q[q], T = pj(n) - 1, j = o === 'x' ? v * n : v / n, a = o === 'x' ? `${f(n)} × ${rs(v)}` : `${rs(v)} ÷ ${f(n)}`, D = String(v).split(''), asal = D.length - 2; while (o === 'x' && D.length < asal + T) D.push('0*'); let k = 0;
    const lukis = () => { const p = asal + (o === 'x' ? k : -k); return `<div class="ttk"><span class="rmx">RM</span>${D.map((d, i) => (i === p ? '<button type="button" id="ttk" aria-label="Gerakkan titik"></button>' : '') + `<span${d === '0*' ? ' style="color:#1668B8"' : ''}>${d[0]}</span>`).join('')}${p === D.length ? '<button type="button" id="ttk" aria-label="Gerakkan titik"></button>' : ''}</div>`; };
    w.innerHTML = `<div class="ayt">${S2(a)} = ${KT}</div>${lukis()}<div class="jw"></div>`;
    const pasang = () => $('#ttk').onclick = () => { if (k >= T) return; k++; w.children[1].outerHTML = lukis(); pasang(); ton(480 + k * 90); if (k < T) return cakap(`${k} tempat. Tekan lagi!`);
      w.querySelector('.jw').innerHTML = H(`${a} = ${rs(j)}`); if (++q === Q.length) siap(o === 'x' ? 'Darab: titik ke kanan.' : 'Bahagi: titik ke kiri.'); else { betul(`${T} tempat ke ${o === 'x' ? 'kanan' : 'kiri'}.`); setTimeout(() => { if (kini === ini) { mula(); cakap('Berapa kali titik melompat?'); } }, 2600); } };
    pasang();
  };
  mula();
}
/* ---------- aktiviti: isi ruang kosong dalam sebarang susunan ---------- */
function isiRuang(html, pilihan, jawapan, tamat, tip = []) {
  const e = papar(html), L = [...e.querySelectorAll('.kos')]; let j = 0; L[0].classList.add('kini');
  const w = papar(`<div class="baris">${pilihan.map(p => `<button type="button" class="kad kata isr" data-v="${p}">${p}</button>`).join('')}</div>`);
  w.querySelectorAll('button').forEach(b => b.onclick = () => { if (j >= L.length) return; if (b.dataset.v !== String(jawapan[j])) { goyang(b); return silap(tip[j]); }
    L[j].className = 'lb muncul'; L[j].style.background = '#C9F2C2'; L[j].innerHTML = b.innerHTML; b.style.visibility = 'hidden'; b.disabled = true; if (++j < L.length) { L[j].classList.add('kini'); betul(); } else { w.remove(); tamat(); } });
}
/* ---------- aktiviti: asingkan kepada dua kumpulan ---------- */
function asing(K, X, tamat) { // K: [[nama, warna]], X: [[teks, kumpulan]]
  let n = 0; const a = papar('<div class="ask"></div>'), w = papar(`<div class="asg">${K.map(([t, c]) => `<button type="button" class="asb" style="--w:${c}"><b>${t}</b></button>`).join('')}</div>`), tunjuk = () => a.innerHTML = `<div class="kad muncul">${X[n][0]}</div>`; tunjuk();
  w.querySelectorAll('.asb').forEach((b, i) => b.onclick = () => { if (n >= X.length) return; if (X[n][1] !== i) { goyang(b); return silap('Fikir sekali lagi.'); } b.insertAdjacentHTML('beforeend', `<span class="muncul">${X[n][0]}</span>`); if (++n < X.length) { betul(); tunjuk(); } else { a.remove(); tamat(); } });
}
/* ---------- aktiviti: padankan istilah dengan maksud ---------- */
function padan(X, tamat) {
  const W = ['#FFD98A', '#BFD9FF', '#FFC4D6', '#C9F2C2', '#E3CCFF', '#A9E4E8'], R = kocok(X.map((_, i) => i)); let p = -1, n = 0;
  const e = papar(`<div class="pdn"><div>${X.map((x, i) => `<button type="button" class="kad pdk" data-i="${i}">${x[0]}</button>`).join('')}</div><div>${R.map(i => `<button type="button" class="kad pdm" data-i="${i}">${X[i][1]}</button>`).join('')}</div></div>`);
  klik('.pdk', (b, i) => { if (b.dataset.k) return; e.querySelectorAll('.pdk').forEach(x => x.style.outline = ''); p = i; b.style.outline = '6px solid #23304A'; ton(520); });
  klik('.pdm', b => { if (b.dataset.k) return; if (p < 0) return silap('Tekan istilah dahulu.'); if (+b.dataset.i !== p) { goyang(b); return silap('Baca maksudnya sekali lagi.'); } const k = e.querySelector(`.pdk[data-i="${p}"]`); [b, k].forEach(x => { x.dataset.k = 1; x.style.background = W[p]; x.style.outline = ''; }); p = -1; if (++n === X.length) tamat(); else betul(); });
}
const balang = n => gb(130, 150, `<rect x="14" y="30" width="102" height="114" rx="18" fill="#fff" stroke="#5B8FB0" stroke-width="5"/>${Array.from({ length: n }, (_, i) => `<ellipse cx="${i % 2 ? 88 : 42}" cy="${132 - Math.floor(i / 2) * 22 - i % 2 * 5}" rx="21" ry="8" fill="#FFC21A" stroke="#C98A00" stroke-width="3"/>`).join('')}<rect x="6" y="12" width="118" height="22" rx="9" fill="#3C8DDB"/><path d="M46 23h38" stroke="#173F66" stroke-width="6" stroke-linecap="round"/>`, 1.5);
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
/* ==================== SLAID ==================== */
const A = {
/* 1 tambah */
tRumah: { tj: 'Pinjaman Rumah', sp: '3.1.1', hlm: 91, c: 'Dua orang meminjam. Berapa jumlahnya?', m() {
  kira({ g: `<div class="baris">${brg(G.orang(.9), 'RM250 000')}${brg(G.rumah(1.4), 'Rumah')}${brg(G.orang(.9, '#D1457A'), 'RM100 000')}</div>`, a: S2(`RM250 000 + RM100 000 = ${KT}`), k: [tambah(RM, 250000, 100000)], j: 'Jumlah pinjaman RM350 000' });
} },
tRawat: { tj: 'Kos Rawatan', sp: '3.1.1', hlm: 91, c: 'Baca lajur maksimum. Tambah tiga kos.', m() {
  kira({ g: `<div class="baris">${G.hospital(.9)}<table class="jd kcl"><tr><th>Rawatan</th><th>Minimum</th><th>Maksimum</th></tr>${[['Pintasan jantung', 25000, 60000], ['Pembedahan jantung terbuka', 25000, 60000], ['Kanser', 5000, 150000]].map(([n, a, b]) => `<tr><td>${n}</td><td>${rm(a)}</td><td style="background:#FFC4D6">${rm(b)}</td></tr>`).join('')}</table></div>`, a: S2(`RM60 000 + RM60 000 + RM150 000 = ${KT}`), k: [tambah(RM, 60000, 60000), tambah(RM, 120000, 150000)], j: 'Kos maksimum RM270 000', c2: 'Kos minimum pula? Cuba tambah!', maks: 230 });
} },
tSen: { tj: 'Tambah Tiga Nilai', sp: '3.1.1', hlm: 92, c: 'Tambah sen dahulu, kemudian ringgit.', m() { kira({ a: 'RM43 026.70<br>+ RM150 130.45<br>+ RM387 060.20 = ' + KT, k: [tambah(RS, 4302670, 15013045, 38706020)], j: 'RM580 217.35' }); } },
tCari: { tj: 'Cari Nilai', sp: '3.1.1', hlm: 92, c: '4 + ? = 11. Guna tolak!', m() { kira({ a: S2(`RM246 750 + ${KT}`) + '<br>= RM610 525', t: [S2(`${KT} = RM610 525`) + '<br>− RM246 750'], k: [tolak(RM, 610525, 246750)], j: 'RM363 775', c2: 'Semak: RM246 750 + RM363 775 = ?' }); } },
tAyah: { tj: 'Wang Ayah', sp: '3.1.1', hlm: 92, c: 'Kira jumlah. Tekan petak untuk semak.', m() {
  const S = [['Bank', 1289362], ['Pelaburan', 17905480], ['Tabung Haji', 8600215]], B = [['Beli perabot', 1875000], ['Ubah suai rumah', 1200000], ['Kos haji (2 orang)', 8198000]], j = X => X.reduce((a, x) => a + x[1], 0);
  bukaJad(`<div class="baris" style="gap:40px;align-items:flex-start">${[['Wang simpanan', S, '#C9F2C2'], ['Perbelanjaan', B, '#FFC4D6']].map(([n, X, w]) => `<table class="jd"><tr><th colspan="2" style="background:${w}">${n}</th></tr>${X.map(x => `<tr><td style="text-align:left">${x[0]}</td><td style="text-align:right">${rs(x[1])}</td></tr>`).join('')}<tr><td>Jumlah</td><td class="jm">${bk(rs(j(X)))}</td></tr></table>`).join('')}</div>`, ['Tambah sen dahulu.', 'RM18 750 + RM12 000 + RM81 980'], () => { papar(H('Simpanan ayah cukup untuk perbelanjaannya')); siap('Berapakah bakinya? Kira bersama!'); });
} },
tCuba: { tj: 'Cuba Ini', sp: '3.1.1', hlm: 92, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: 'RM639 251 + RM189 421', k: tambah(RM, 639251, 189421), j: rm(639251 + 189421) }, { a: 'RM436 720 +<br>RM333 821.85 +<br>RM101 220.20', k: tambah(RS, 43672000, 33382185, 10122020), j: rs(43672000 + 33382185 + 10122020) }, { a: S2(`${KT} + RM521 920`) + '<br>= RM780 634', k: tolak(RM, 780634, 521920), j: rm(780634 - 521920), c: 'Guna tolak.' }]); } },
ingat1: { tj: 'Ingat!', sp: '3.1.1', hlm: 92, c: 'Salin dalam buku.', m() { ingat(['Susun digit ikut <mark>nilai tempat</mark>', 'Tambah <mark>sen</mark> dahulu, kemudian <mark>ringgit</mark>', '<span>RM12 000 = RM12 000<mark>.00</mark></span>', '<span>RM4 + ? = RM11</span> <mark>guna tolak</mark>']); } },
/* 2 tolak */
lKereta: { tj: 'Pinjaman Kereta', sp: '3.1.2', hlm: 93, c: 'Ibu bayar pendahuluan. Berapa lagi?', m() {
  kira({ g: `<div class="baris">${G.kereta(1.2)}<div class="lkh" style="font-size:30px"><span>Harga RM108 800</span><span style="background:#FFE27A">Pendahuluan RM11 500</span></div></div>`, a: S2(`RM108 800 − RM11 500 = ${KT}`), k: [tolak(RM, 108800, 11500)], j: 'Pinjaman bank RM97 300', c2: 'Pendahuluan RM15 250? Kira pinjaman baharu!' });
} },
lSen: { tj: 'Ringgit Tolak Sen', sp: '3.1.2', hlm: 93, c: 'Tulis .00 dahulu.', m() { kira({ a: S2(`RM250 230 − RM31 879.50 = ${KT}`), k: [tolak(RS, 25023000, 3187950)], j: 'RM218 350.50' }); } },
lDua: { tj: 'Tolak Dua Kali', sp: '3.1.2', hlm: 94, c: 'Tolak satu demi satu.', m() { kira({ a: S2(`RM975 000.10 − RM69 680.80 − RM54 365 = ${KT}`), k: [tolak(RS, 97500010, 6968080), tolak(RS, 90531930, 5436500)], j: 'RM850 954.30' }); } },
lCari: { tj: 'Cari Nilai', sp: '3.1.2', hlm: 94, c: '? − 2 = 6. Guna tambah!', m() { kira({ a: S2(`${KT} − RM110 620`) + '<br>= RM465 318', t: [S2(`${KT} = RM465 318`) + '<br>+ RM110 620'], k: [tambah(RM, 465318, 110620)], j: 'RM575 938', c2: 'Semak: RM575 938 − RM110 620 = ?' }); } },
lNiaga: { tj: 'Modal Berniaga', sp: '3.1.2', hlm: 94, c: 'Berapa baki wang simpanan?', m() {
  const X = [['Modal berniaga', 8525000, G.kedai(.9)], ['Beli perabot', 1674500, G.rumah(.9)]]; let v = 25013870, n = 0;
  papar(`<div class="hrk"><i style="width:100%"></i><b>RM250 138.70</b></div>`); papar(`<div class="baris" style="gap:30px">${X.map(([t, h, g], i) => `<button type="button" class="kad blj" data-i="${i}" style="width:360px;font-size:32px;display:grid;justify-items:center;gap:8px">${g}${t}<b style="color:#C4006E">− ${rs(h)}</b></button>`).join('')}</div>`);
  const h = papar(H('Tekan satu perbelanjaan. Kira bakinya.'));
  klik('.blj', (b, i) => { if (b.dataset.k) return; b.dataset.k = 1; b.classList.add('pilih'); const a = v; v -= X[i][1]; P.querySelector('.hrk i').style.width = v / 250138.7 + '%'; P.querySelector('.hrk b').textContent = rs(v); h.textContent = `${rs(a)} − ${rs(X[i][1])} = ${rs(v)}`; ton(420 - n * 60); if (++n === 2) siap(`Baki wang simpanan ${rs(v)}.`); else cakap('Wang berkurang. Tekan satu lagi.'); });
} },
lSiapa: { tj: 'Siapa Betul?', sp: '3.1.2', hlm: 94, c: 'RM410 973 − ? = RM286 342', m() {
  papar(`<div class="baris" style="align-items:stretch;gap:30px">${[['Cara Aina', ['? = RM410 973 + RM286 342', '= RM697 315'], '#FFC4D6'], ['Cara Ravi', ['? = RM410 973 − RM286 342', '= RM124 631'], '#BFD9FF']].map(([n, t, w], i) => `<button type="button" class="kad duel" data-i="${i}" style="width:520px;font-size:34px;gap:14px"><div class="baris">${G.orang(1, w === '#BFD9FF' ? '#3C8DDB' : '#D1457A')}<b class="cr" style="background:${w};font-size:30px">${n}</b></div>${t.map(x => `<span>${x}</span>`).join('')}</button>`).join('')}</div>`);
  let t = false; klik('.duel', (b, i) => { if (t) return; if (!i) { goyang(b); return silap('Contoh mudah: 8 − ? = 5.'); } t = true; b.classList.add('ok'); papar(H('Semak: RM410 973 − RM124 631 = RM286 342')); siap('8 − ? = 5, jadi ? = 8 − 5.'); });
} },
lCuba: { tj: 'Cuba Ini', sp: '3.1.2', hlm: 94, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: 'RM104 876 − RM87 014', k: tolak(RM, 104876, 87014), j: rm(104876 - 87014) }, { a: S2('RM199 670 − RM86 929.50'), k: tolak(RS, 19967000, 8692950), j: rs(19967000 - 8692950) }]); } },
ingat2: { tj: 'Ingat!', sp: '3.1.2', hlm: 93, c: 'Salin dalam buku.', m() { ingat(['Tolak <mark>sen</mark> dahulu, kemudian <mark>ringgit</mark>', 'Sen tidak cukup? <mark>Tukar RM1 = 100 sen</mark>', '<span>? − RM2 = RM6</span> <mark>guna tambah</mark>', '<span>RM8 − ? = RM5</span> <mark>guna tolak</mark>']); } },
/* 3 darab */
dMotor: { tj: 'Jual 20 Buah Motosikal', sp: '3.1.3', hlm: 95, c: 'Sebuah RM42 970. Berapa jumlah jualan?', m() {
  belajar([() => { const k = darabPuluh(RM, 42970, 20); papar(`<div class="kr" style="align-items:stretch;gap:26px"><div class="pk c1" style="display:grid;justify-items:center;align-content:start;gap:6px"><b class="cr">Cara 1</b>${k.svg}</div><div class="pk c2" style="width:640px;display:grid;justify-items:center;align-content:start;gap:7px"><b class="cr">Cara 2: 20 = 10 × 2</b>${G.motor(.75)}</div></div>`); saizLz(P.querySelector('.c1'), 230); },
    () => { dedah(P.querySelector('.c1 svg'), 1); cakap('Tulis 0 dahulu.'); }, () => { dedah(P.querySelector('.c1 svg'), 99); cakap('Kemudian darab 2.'); },
    ...['20 × RM42 970', '= 10 × RM42 970 × 2', '= RM429 700 × 2 = RM859 400'].map((t, i) => () => { P.querySelector('.c2').insertAdjacentHTML('beforeend', `<div class="muncul" style="font-size:33px">${t}</div>`); cakap(['20 sama dengan 10 × 2.', 'Darab 10 dahulu.', 'Kemudian darab 2.'][i]); }), () => { papar(H('Jumlah jualan RM859 400')); cakap('Dua cara, jawapan sama!'); }]);
} },
dTitik: { tj: 'Darab 10, 100, 1 000', sp: '3.1.3', hlm: 95, c: 'Tekan titik merah. Kira lompatannya.', m() { lompat([[3892160, 'x', 10], [624070, 'x', 100], [28415, 'x', 1000]]); } },
dMinda: { tj: 'Satu Jawapan, Tiga Ayat', sp: '3.1.3', hlm: 95, c: 'Semua mesti jadi RM792 050.', m() {
  isiRuang(`<div style="display:grid;gap:14px">${['RM79 205', 'RM7 920.50', 'RM792.05'].map((x, i) => `<div class="baris" style="font-size:44px"><span class="lb kos" style="min-width:170px">?</span><span>×</span><span style="width:260px;white-space:nowrap">${x}</span><span>= RM792 050</span></div>`).join('')}</div>`, ['100', '1 000', '10'], ['10', '100', '1 000'], () => { papar(H('Titik lompat 1, 2 dan 3 tempat')); siap('RM792 050 juga = 1 000 × RM792.05'); }, ['Titik lompat berapa tempat?', 'Titik lompat berapa tempat?', 'Titik lompat berapa tempat?']);
} },
dSen: { tj: '79 × RM1 499.80', sp: '3.1.3', hlm: 96, c: 'Darab 9 dahulu, kemudian darab 70.', m() { kira({ a: S2(`79 × RM1 499.80 = ${KT}`), k: [darab2(RS, 149980, 79)], j: 'RM118 484.20' }); } },
dPantas: { tj: 'Cara Pantas', sp: '3.1.3', hlm: 96, c: '79 = 80 − 1', m() { kira({ a: S2(`79 × RM1 499.80 = ${KT}`), t: [brs('80 kali, kemudian tolak 1 kali')], lbl: ['80 × RM1 499.80', 'Tolak 1 × RM1 499.80'], k: [darabPuluh(RS, 149980, 80), tolak(RS, 11998400, 149980)], j: 'RM118 484.20', c2: 'Sama dengan cara tadi!' }); } },
dJual: { tj: 'Jumlah Harga', sp: '3.1.3', hlm: 96, c: 'Kira dahulu. Kemudian tekan petak.', m() {
  bukaJad(`<table class="jd">${`<tr>${['Barang', 'Kuantiti', 'Harga seunit', 'Jumlah harga'].map(x => `<th>${x}</th>`).join('')}</tr>`}${[['Rumah teres', 3, 286900, G.rumah(.55)], ['Pembersih udara', 56, 1730, G.penapis(.5)], ['Peti sejuk', 70, 3497, gb(60, 90, '<rect x="6" y="4" width="48" height="82" rx="7" fill="#DDE6F2" stroke="#23304A" stroke-width="5"/><path d="M6 34h48M16 16v10M16 44v18" stroke="#23304A" stroke-width="5"/>', .6)]].map(([n, k, h, g]) => `<tr style="font-size:30px"><td><span style="display:inline-flex;align-items:center;gap:14px;width:320px;font-size:30px">${g}${n}</span></td><td style="font-size:30px">${k}</td><td style="font-size:30px">${rm(h)}</td><td class="jm" style="min-width:200px">${bk(rm(k * h))}</td></tr>`).join('')}</table>`, ['3 × RM286 900', '56 × RM1 730', '7 × RM3 497, kemudian × 10'], () => { papar(H('Jumlah harga = kuantiti × harga seunit')); siap(); });
} },
dCuba: { tj: 'Cuba Ini', sp: '3.1.3', hlm: 96, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '5 × RM198 673', k: darab(RM, 198673, 5), j: rm(198673 * 5) }, { a: '30 × RM29 564', k: darabPuluh(RM, 29564, 30), j: rm(29564 * 30), c: 'Tulis 0 dahulu.' }, { a: S2('69 × RM2 157.90'), k: darab2(RS, 215790, 69), j: rs(215790 * 69), c: 'Darab 9 dahulu.' }]); } },
ingat3: { tj: 'Ingat!', sp: '3.1.3', hlm: 95, c: 'Salin dalam buku.', m() { ingat(['<span>Titik ke kanan:</span> <mark>× 10</mark> 1 tempat <mark>× 100</mark> 2 tempat', '<mark>× 1 000</mark> titik ke kanan 3 tempat', 'Darab puluh: <mark>tulis 0</mark> dahulu', '79 = 80 − 1']); } },
/* 4 bahagi */
hAmal: { tj: 'Sumbangan Badan Amal', sp: '3.1.4', hlm: 97, c: 'Kongsi sama banyak kepada 4 badan amal.', m() { kira({ g: `<div class="baris">${[1, 2, 3, 4].map(() => G.rumah(.9)).join('')}</div>`, a: S2(`RM650 000 ÷ 4 = ${KT}`), k: [bahagi(RM, 650000, 4)], j: 'Setiap satu RM162 500', c2: 'Bahagi digit dari kiri ke kanan.' }); } },
hTitik: { tj: 'Bahagi 10, 100, 1 000', sp: '3.1.4', hlm: 97, c: 'Tekan titik merah. Kira lompatannya.', m() { lompat([[31765900, 'b', 10], [64832100, 'b', 100], [55020000, 'b', 1000]]); } },
hMinda: { tj: 'Bahagi Dengan Berapa?', sp: '3.1.4', hlm: 98, c: 'Mula dengan RM701 090.', m() {
  isiRuang(`<div class="baris" style="gap:26px">${['RM701.09', 'RM70 109', 'RM7 010.90'].map((x, i) => `<div class="kpk" style="--w:${['#C9F2C2', BI, UN][i]};width:340px;gap:16px"><span>RM701 090</span><span style="display:flex;align-items:center;gap:12px">÷ <span class="lb kos">?</span></span><span class="hrg" style="font-size:36px">${x}</span></div>`).join('')}</div>`, ['10', '100', '1 000'], ['1 000', '10', '100'], () => { papar(H('Makin besar pembahagi, makin kecil jawapan')); siap(); }, ['Titik lompat 3 tempat ke kiri.', 'Titik lompat 1 tempat.', 'Titik lompat 2 tempat.']);
} },
hPuluh: { tj: 'RM578 404.20 ÷ 30', sp: '3.1.4', hlm: 98, c: '5 tidak cukup. Guna 57.', m() { kira({ a: S2(`RM578 404.20 ÷ 30 = ${KT}`), k: [bahagi(RS, 57840420, 30)], j: 'RM19 280.14' }); } },
hDua: { tj: 'RM396 810 ÷ 25', sp: '3.1.4', hlm: 98, c: 'Masih berbaki? Tulis .00 dan teruskan.', m() { kira({ g: `<table class="jd kcl"><tr><th>×</th>${[1, 2, 4, 5, 7, 8].map(n => `<th>${n}</th>`).join('')}</tr><tr><th>25</th>${[1, 2, 4, 5, 7, 8].map(n => `<td>${25 * n}</td>`).join('')}</tr></table>`, a: S2(`RM396 810 ÷ 25 = ${KT}`), k: [bahagi(RS, 39681000, 25)], j: 'RM15 872.40', c2: 'Bahagi sehingga tiada baki.' }); } },
hCuba: { tj: 'Cuba Ini', sp: '3.1.4', hlm: 98, c: 'Isi jawapan dari kiri.', m() { tulis([{ a: 'RM302 500 ÷ 4', k: bahagi(RM, 302500, 4), j: rm(302500 / 4) }, { a: 'RM207 168 ÷ 13', k: bahagi(RM, 207168, 13), j: rm(207168 / 13), c: '20 ÷ 13 = ?' }]); } },
hCepat: { tj: 'Kira Cepat', sp: '3.1.4', hlm: 98, c: 'Jawab dahulu. Kemudian tekan kad.', m() { bukaKad([[342870, 100], [765109, 10], [519600, 1000], [842300, 1000]].map(([v, k]) => [`<span style="font-size:33px">${rm(v)}<br>÷ ${f(k)}</span>`, `<span style="font-size:33px;white-space:nowrap;color:#B0123F">${rs(v * 100 / k)}</span>`])); } },
ingat4: { tj: 'Ingat!', sp: '3.1.4', hlm: 98, c: 'Salin dalam buku.', m() { ingat(['Bahagi setiap digit <mark>dari kiri ke kanan</mark>', 'Ada baki? <mark>Tulis .00</mark> dan teruskan', '<span>Titik ke kiri:</span> <mark>÷ 10</mark> 1 tempat <mark>÷ 100</mark> 2 tempat', '<mark>÷ 1 000</mark> titik ke kiri 3 tempat']); } },
/* 5 operasi bergabung */
gPertama: { tj: 'Mana Dahulu?', sp: '3.2.1', hlm: 99, c: 'Tekan simbol yang dikira dahulu.', m() {
  const Q = [['RM6 800', '+', '3', '×', 'RM150', 1], ['24', '×', 'RM1.60', '−', 'RM27', 0], ['(RM750', '+', 'RM56.80)', '×', '15', 0], ['RM1 140', '+', 'RM3 120', '÷', '12', 1], ['RM2 500', '÷', '4', '−', 'RM89.90', 0], ['8', '×', '(RM42 842', '−', 'RM36 719)', 1]]; let q = 0; const ini = kini, w = papar('<div style="display:contents"></div>');
  const T = [], tanya = () => { const x = Q[q], j = x[5]; let k = false; w.innerHTML = `<div class="ayt" style="font-size:50px;display:flex;align-items:center;gap:14px"><span>${x[0]}</span><button type="button" class="kad opr" data-o="0">${x[1]}</button><span>${x[2]}</span><button type="button" class="kad opr" data-o="1">${x[3]}</button><span>${x[4]}</span></div><div class="lgk" style="max-width:1100px;min-height:120px;gap:12px">${Q.map((_, i) => T[i] ? `<span class="hrg">${T[i]}</span>` : '<span class="hrg" style="opacity:.45;width:330px">?</span>').join('')}</div>`;
    w.querySelectorAll('.opr').forEach((b, i) => b.onclick = () => { if (k) return; if (i !== j) { goyang(b); return silap(x.join('').includes('(') ? 'Kurungan dahulu!' : 'Darab atau bahagi dahulu.'); } k = true; b.classList.add('ok'); T.push(x.slice(0, 5).map((t, n) => n === 1 + 2 * j ? `<mark style="background:#FFE27A;border-radius:8px;padding:0 6px">${t}</mark>` : t).join(' '));
      if (++q === Q.length) { w.innerHTML = `<div class="lgk" style="max-width:1100px;gap:12px">${T.map(t => `<span class="hrg" style="font-size:32px">${t}</span>`).join('')}</div>`; papar(H('1. Kurungan &nbsp; 2. × atau ÷ &nbsp; 3. + atau −')); siap(); } else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, 1300); } }); };
  tanya();
} },
gPenyata: { tj: 'Penyata Bank', sp: '3.2.1', hlm: 99, c: 'RM150 masuk 3 kali. Berapa bakinya?', m() {
  kira({ g: `<table class="jd kcl"><tr><th>Tarikh</th><th>Deposit</th><th>Baki</th></tr><tr><td>1/01/2021</td><td></td><td>RM6 800</td></tr>${['31/01/2021', '28/02/2021', '31/03/2021'].map((t, i) => `<tr><td>${t}</td><td class="on">RM150</td><td>${i > 1 ? '?' : ''}</td></tr>`).join('')}</table>`, a: S2(`RM6 800 + 3 × RM150 = ${KT}`), sisi: 1, k: [darab(RM, 150, 3), tambah(RM, 6800, 450)], j: 'Baki RM7 250', c2: 'Darab dahulu, kemudian tambah.' });
} },
gBorong: { tj: 'Runcit atau Borong?', sp: '3.2.1', hlm: 99, c: '24 kotak susu. Berapa beza harganya?', m() {
  kira({ g: `<div class="baris">${brg(G.susu(.8), 'Runcit RM1.60')}${brg(`<div style="display:grid;grid-template-columns:repeat(8,24px);gap:2px">${Array.from({ length: 24 }, () => G.susu(.4)).join('')}</div>`, 'Borong RM27')}</div>`, a: S2(`24 × RM1.60 − RM27 = ${KT}`), k: [darab2(RS, 160, 24), tolak(RS, 3840, 2700)], sisi: 1, j: 'Beza harga RM11.40' });
} },
gKurung: { tj: 'Kurungan Dahulu', sp: '3.2.1', hlm: 100, c: 'Sewa dan selenggara, selama 15 bulan.', m() { kira({ g: `<div class="baris">${G.rumah(1)}<table class="jd"><tr><th>Sewa</th><th>Selenggara</th></tr><tr><td>RM750</td><td>RM56.80</td></tr></table></div>`, a: S2(`(RM750 + RM56.80) × 15 = ${KT}`), sisi: 1, k: [tambah(RS, 75000, 5680), darab2(RS, 80680, 15)], j: '15 bulan: RM12 102' }); } },
gYuran: { tj: 'Bayaran Bulan Pertama', sp: '3.2.1', hlm: 101, c: 'Pendaftaran dan yuran sebulan.', m() { kira({ g: `<div class="baris">${G.kedai(.9)}<div class="lkh" style="font-size:28px"><span>Pendaftaran RM1 140</span><span>Yuran setahun RM3 120</span></div></div>`, a: S2(`RM1 140 + RM3 120 ÷ 12 = ${KT}`), sisi: 1, k: [bahagi(RM, 3120, 12), tambah(RM, 260, 1140)], j: 'Bulan pertama RM1 400' }); } },
gJam: { tj: 'Wang Kemenangan', sp: '3.2.1', hlm: 101, c: '4 orang kongsi. Reza beli jam.', m() { kira({ g: `<div class="baris">${[0, 1, 2, 3].map(i => G.orang(.75, ['#3C8DDB', '#D1457A', '#3FA84A', '#F0902A'][i])).join('')}${brg(G.jam(.75), 'RM89.90')}</div>`, a: S2(`RM2 500 ÷ 4 − RM89.90 = ${KT}`), sisi: 1, k: [bahagi(RM, 2500, 4), tolak(RS, 62500, 8990)], j: 'Baki Reza RM535.10' }); } },
gCuba: { tj: 'Cuba Ini', sp: '3.2.1', hlm: 102, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([[kcl('Bonus untuk 40 orang pekerja:<br>(RM250 000 + RM125 500) ÷ 40 ='), rs((25000000 + 12550000) / 40), ['RM9 387.50', 'RM93 875', 'RM253 137.50'], 'RM375 500 ÷ 4 ÷ 10'], [S2('(RM2 350 − RM180) × 24 ='), rm((2350 - 180) * 24), ['RM2 170', 'RM52 080', 'RM56 220'], 'Kurungan dahulu.'], [S2('RM1 502 + 7 × RM2 865 ='), rm(1502 + 7 * 2865), ['RM20 055', 'RM21 557', 'RM30 569'], 'Darab dahulu.'], [S2('RM109 275.60 − RM32 760 ÷ 18 ='), rs(10927560 - 3276000 / 18), ['RM4 250.87', 'RM107 455.60', 'RM111 095.60'], 'Bahagi dahulu.']]);
} },
ingat5: { tj: 'Ingat!', sp: '3.2.1', hlm: 100, c: 'Salin dalam buku.', m() { ingat(['<span>1. Selesaikan dalam <mark>( )</mark> dahulu</span>', '<span>2. Kemudian <mark>×</mark> atau <mark>÷</mark></span>', '<span>3. Akhir sekali <mark>+</mark> atau <mark>−</mark></span>', '<span>Contoh: RM6 800 + <mark>3 × RM150</mark> = RM7 250</span>']); } },
/* 6 simpan dan labur */
bDua: { tj: 'Simpan dan Labur', sp: '3.3.1', hlm: 104, c: 'Duit raya sudah dikira. Hendak buat apa?', m() {
  const k = (n, w, g, t) => `<div class="kpk" style="--w:${w};width:560px"><div class="baris" style="align-items:center">${g}<span>${n}</span></div><div class="lkh muncul" style="font-size:28px">${t.map(x => `<span>${x}</span>`).join('')}</div></div>`;
  belajar([() => papar(`<div class="baris dd" style="align-items:stretch;gap:30px"><div class="kpk" style="--w:#FFF3B0;width:560px;justify-content:center">${G.tabung(1.4)}<span>Wang tabung dan duit raya</span></div></div>`), () => { const e = P.querySelector('.dd'); e.innerHTML = k('Simpanan', '#FFE27A', G.bank(.7), ['wang yang disimpan atau dimasukkan', 'digunakan apabila perlu', 'dapat faedah']); cakap('Simpan di bank: selamat dan dapat faedah.'); }, () => { P.querySelector('.dd').insertAdjacentHTML('beforeend', k('Pelaburan', '#FFC4D6', G.kedai(.7), ['wang untuk perniagaan tertentu', 'beri keuntungan pada masa hadapan', 'untung: dividen atau bonus'])); cakap('Contoh: beli saham, jadi ahli koperasi.'); }, () => { papar(H('Simpan: guna bila perlu. Labur: tunggu tempoh matang.')); cakap('Apakah bezanya? Bincang dengan rakan.'); }]);
} },
bAsing: { tj: 'Akaun Mana?', sp: '3.3.1', hlm: 105, c: 'Baca kad. Tekan akaun yang betul.', m() {
  asing([['Akaun simpanan', '#FFE27A'], ['Akaun pelaburan', '#FFC4D6']], [['Wang boleh dikeluarkan bila-bila masa', 0], ['Ada tempoh matang', 1], ['Wang permulaan rendah', 0], ['Untung sebagai dividen atau bonus', 1], ['Dapat faedah', 0], ['Wang permulaan ikut jenis pelaburan', 1]], () => { papar('<div style="font-size:24px">Buku teks: faedah simpanan 1% hingga 2% setahun. Kadar boleh berubah.</div>'); siap('Sebut semula ciri setiap akaun.'); });
} },
bFaedah: { tj: 'Faedah Mudah dan Kompaun', sp: '3.3.2', hlm: 106, c: 'Simpan RM2 000. Jangan keluarkan.', m() {
  const X = []; let b = 200000; ['Pertama', 'Kedua', 'Ketiga'].forEach((t, i) => { const d = Math.round(b * 18 / 1000); X.push([t, rs(b), rs(d), rs(b + d), ['faedah mudah', 'faedah kompaun', 'faedah kompaun'][i]]); b += d; });
  const W = ['#FFE27A', '#BFE9FF', '#E3CCFF'], T = ['Tahun pertama: faedah mudah.', 'Faedah dikira daripada RM2 036.', 'Faedah makin besar setiap tahun!'];
  belajar([() => papar(`<table class="jd fdh"><tr>${['Tahun', 'Baki awal', 'Kadar', 'Nilai faedah', 'Baki akhir', 'Jenis'].map(x => `<th>${x}</th>`).join('')}</tr>${X.map((x, i) => `<tr><td>${x[0]}</td><td data-a="${i}">${i ? '' : x[1]}</td><td>1.8%</td><td data-f="${i}"></td><td data-b="${i}"></td><td data-j="${i}" style="min-width:210px"></td></tr>`).join('')}</table>`),
    ...X.flatMap((x, i) => [() => { const q = k => P.querySelector(`[data-${k}="${i}"]`); q('a').textContent = x[1]; if (i) q('a').style.background = W[i - 1]; q('f').innerHTML = `<b class="muncul">${x[2]}</b>`; q('f').style.background = i ? '#FFC4D6' : '#C9F2C2'; cakap(`1.8% × ${x[1]} = ${x[2]}`); }, () => { const q = k => P.querySelector(`[data-${k}="${i}"]`); q('b').textContent = x[3]; q('b').style.background = W[i]; q('j').textContent = x[4]; q('j').style.background = i ? '#FFC4D6' : '#C9F2C2'; cakap(T[i]); }]),
    () => { papar(H('Tahun 1: faedah atas simpanan<br>Tahun 2 dan 3: faedah atas simpanan + faedah')); cakap('Faedah dapat faedah. Itulah faedah kompaun!'); }]);
} },
bKeluar: { tj: 'Tambah atau Keluarkan Wang', sp: '3.3.2', hlm: 106, c: 'Tekan butang. Lihat nilai faedah.', m() {
  let v = 2000; const b = new Set(); papar(`<div class="baris" style="gap:50px"><div class="tbg"></div><div style="display:grid;gap:16px;width:520px"><div class="hasil sm" style="font-size:38px"></div><div class="hasil fd" style="background:#C9F2C2;font-size:38px"></div><div style="font-size:24px">Kadar contoh buku teks: 1.8% setahun</div></div></div>`); papar(`<div class="baris"><button type="button" class="kad km" data-v="500" style="background:#C9F2C2">+ RM500</button><button type="button" class="kad km" data-v="-500" style="background:#FFC4D6">− RM500</button></div>`);
  const l = () => { P.querySelector('.tbg').innerHTML = balang(v / 500); P.querySelector('.sm').textContent = `Simpanan ${rm(v)}`; P.querySelector('.fd').textContent = `Faedah setahun ${rs(v * 1.8)}`; }; l();
  klik('.km', k => { const d = +k.dataset.v; if (v + d < 500 || v + d > 4000) return silap('Cuba butang satu lagi.'); v += d; b.add(d); l(); if (d > 0) ton(523, 659); else ton(330, 262); if (b.size === 2) siap(d > 0 ? 'Simpanan bertambah, faedah bertambah.' : 'Simpanan berkurang, faedah berkurang.'); else cakap(d > 0 ? 'Simpanan bertambah. Faedah pula?' : 'Simpanan berkurang. Faedah pula?'); });
} },
bNaik: { tj: 'Nilai Pelaburan Berubah', sp: '3.3.1', hlm: 105, c: 'Naik atau turun? Tekan jawapan.', m() {
  const V = [5000, 5400, 5700, 5300, 5900]; let n = 1; const ini = kini;
  const w = papar('<div class="nk"></div>'), k = papar(`<div class="baris"><button type="button" class="kad nt2" data-v="1" style="background:#C9F2C2">Naik</button><button type="button" class="kad nt2" data-v="-1" style="background:#FFC4D6">Turun</button></div>`);
  const l = () => w.innerHTML = V.map((v, i) => i > n ? `<div><u></u><small>Tahun ${i + 1}</small></div>` : `<div><b>${rm(v)}</b><i style="height:${(v - 4600) / 1300 * 170}px;background:${!i ? '#FFD98A' : V[i] > V[i - 1] ? (i === n ? '#FFE27A' : '#7ED36B') : (i === n ? '#FFE27A' : '#FF9AA3')}"></i><small>Tahun ${i + 1}</small></div>`).join(''); l();
  klik('.nt2', b => { if (n >= V.length || k.dataset.k) return; const t = V[n] > V[n - 1] ? 1 : -1; if (+b.dataset.v !== t) { goyang(b); return silap('Banding dengan tahun sebelumnya.'); } const d = Math.abs(V[n] - V[n - 1]); if (++n < V.length) { l(); betul(`${t > 0 ? 'Naik' : 'Turun'} ${rm(d)}.`); } else { l(); k.remove(); papar(H('Nilai pelaburan boleh naik dan boleh turun')); papar('<div style="font-size:22px">Angka contoh sahaja.</div>'); siap('Sebab itu, fikir dahulu sebelum melabur.'); } });
} },
bCuba: { tj: 'Cuba Ini', sp: '3.3.2', hlm: 109, c: 'Dengar cerita. Kemudian pilih.', m() {
  soal([[kcl('Vickson boleh simpan dan keluarkan wang dengan mudah. Akaun apa?'), 'simpanan', ['simpanan', 'pelaburan'], 'Boleh keluar bila-bila masa.'], [kcl('Jagdeep terima untung dalam bentuk dividen. Akaun apa?'), 'pelaburan', ['simpanan', 'pelaburan'], 'Dividen ialah untung melabur.'], [kcl('Angeline tidak keluarkan wang selama tiga tahun. Faedah apa?'), 'faedah kompaun', ['faedah mudah', 'faedah kompaun'], 'Faedah terkumpul setiap tahun.'], [kcl('Faedah pada tahun pertama?'), 'faedah mudah', ['faedah mudah', 'faedah kompaun'], 'Lihat jadual tadi.']]);
} },
ingat6: { tj: 'Ingat!', sp: '3.3.1', hlm: 106, c: 'Salin dalam buku.', m() { ingat(['<mark>Simpanan</mark> disimpan, guna apabila perlu', '<mark>Pelaburan</mark> untuk perniagaan, beri keuntungan', '<mark>Faedah mudah</mark> daripada wang simpanan', '<mark>Faedah kompaun</mark> daripada simpanan + faedah']); } },
/* 7 kredit dan hutang */
kKad: { tj: 'Kad Kredit Itu Apa?', sp: '3.4.1', hlm: 107, c: 'Mesin penapis air RM4 850.', m() {
  const pn = (d, w, x, y, t) => `<g class="tutupL" data-l="${t[0]}"><path d="${d}" stroke="${w}" stroke-width="8" fill="none" marker-end="url(#mk${t[0]})" stroke-linecap="round"/><rect x="${x - 155}" y="${y - 30}" width="310" height="44" rx="12" fill="#fff"/>${teks(x, y + 2, t.slice(2), 27)}</g>`, ikn = (g, x, y, n) => `<svg x="${x - 60}" y="${y}" width="120" height="100">${g}</svg>${teks(x, y + 128, n, 30)}`;
  const mk = [1, 2, 3].map((i, j) => `<marker id="mk${i}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="${['#3C8DDB', '#1F7A3A', '#D62839'][j]}"/></marker>`).join('');
  const s = `<svg class="gb" width="900" height="333" viewBox="0 0 1080 400" role="img" aria-label="Ayah, bank dan kedai"><defs>${mk}</defs>${ikn(G.orang(1), 120, 240, 'Ayah')}${ikn(G.bank(1), 540, 4, 'Bank')}${ikn(G.kedai(1), 960, 240, 'Kedai')}<svg x="1016" y="236" width="62" height="92">${G.penapis(.8)}</svg>${pn('M210 330H850', '#3C8DDB', 530, 372, '1|bayar guna kad kredit')}${pn('M640 70Q880 90 940 220', '#1F7A3A', 910, 110, '2|bank bayar RM4 850')}${pn('M140 226Q200 90 440 70', '#D62839', 170, 110, '3|bayar balik + faedah')}</svg>`;
  belajar([() => papar(s), () => { dedah(P, 2); cakap('Ayah tidak guna wang tunai.'); }, () => { dedah(P, 3); cakap('Bank bayar kepada kedai dahulu.'); }, () => { dedah(P, 4); cakap('Ayah kini berhutang dengan bank.'); }, () => { papar(H('Lewat bayar? Bank kenakan caj bayaran lewat.')); cakap('Guna kad kredit = berhutang.'); }]);
} },
kMaksud: { tj: 'Kredit dan Hutang', sp: '3.4.1', hlm: 107, c: 'Dua perkataan, satu cerita.', m() {
  const k = (n, w, g, t) => `<div class="kpk muncul" style="--w:${w};width:540px"><div class="baris" style="align-items:center">${g}<span>${n}</span></div><div class="lkh" style="font-size:29px">${t.map(x => `<span>${x}</span>`).join('')}</div></div>`;
  belajar([() => papar(`<div class="baris dd" style="align-items:stretch;gap:30px">${k('Kredit', '#BFD9FF', G.kad(.9), ['pinjaman daripada institusi kewangan', 'beli dahulu, bayar kemudian'])}</div>`), () => { P.querySelector('.dd').insertAdjacentHTML('beforeend', k('Hutang', '#FFC4D6', G.orang(.7), ['pinjaman yang perlu dibayar', 'dibayar dalam tempoh tertentu'])); cakap('Pinjam mesti bayar balik.'); }, () => { papar(H('Pinjaman dikenakan faedah. Jumlah dibayar lebih besar.')); cakap('Pinjam ikut kemampuan sahaja.'); }]);
} },
kPadan: { tj: 'Padankan Maksud', sp: '3.4.1', hlm: 109, c: 'Tekan istilah. Kemudian tekan maksudnya.', m() {
  padan([['Simpanan', 'Wang yang disimpan dan digunakan apabila perlu'], ['Pelaburan', 'Wang untuk perniagaan tertentu yang memberikan keuntungan'], ['Faedah mudah', 'Wang diterima setelah menyimpan di bank dalam tempoh tertentu'], ['Faedah kompaun', 'Faedah daripada wang simpanan dan faedah terkumpul'], ['Kredit', 'Kemudahan menangguhkan bayaran barangan yang dibeli'], ['Hutang', 'Pinjaman yang perlu dibayar oleh seseorang']], () => siap('Enam istilah kewangan. Sebut semula!'));
} },
kTv: { tj: 'Tunai Lawan Kredit', sp: '3.4.2', hlm: 108, c: 'Televisyen yang sama. Harga berbeza?', m() {
  kira({ g: `<div class="baris">${G.tv(1.1)}<div class="lkh" style="font-size:29px"><span style="background:#C9F2C2">Tunai RM1 290</span><span style="background:#E3CCFF">Kredit RM120.90 × 12 bulan</span></div></div>`, a: S2(`12 × RM120.90 = ${KT}`), sisi: 1, k: [darab2(RS, 12090, 12), tolak(RS, 145080, 129000)], lbl: ['Harga kredit', 'Beza harga'], j: 'Beza RM160.80', c2: 'Kredit lebih mahal daripada tunai.' });
} },
kAsing: { tj: 'Tunai atau Kredit?', sp: '3.4.2', hlm: 108, c: 'Baca kad. Tekan jawapan.', m() {
  asing([['Pembelian tunai', '#C9F2C2'], ['Pembelian kredit', '#E3CCFF']], [['Tidak berhutang', 0], ['Dikenakan faedah', 1], ['Membayar harga asal', 0], ['Bayaran ansuran setiap bulan', 1], ['Berhutang', 1], ['Bayaran penuh', 0], ['Lebih mahal daripada harga asal', 1], ['Tidak dikenakan faedah', 0]], () => { papar(H('Kad debit guna wang sendiri. Kad kredit guna pinjaman bank.')); siap(); });
} },
kRiba: { tj: 'Beli Komputer Riba', sp: '3.4.2', hlm: 117, c: 'Kira harga kredit. Tekan petak.', m() {
  bukaJad(`<div class="baris" style="gap:40px">${G.riba(2)}<table class="jd"><tr><th></th><th>Tunai</th><th>Kredit</th></tr><tr><td>Bayaran</td><td>RM2 799</td><td>12 bulan × RM256</td></tr><tr><td>Jumlah</td><td class="jm">${bk('RM2 799')}</td><td class="jm">${bk(rm(12 * 256))}</td></tr><tr><td>Beza harga</td><td colspan="2" class="jm">${bk(rm(12 * 256 - 2799))}</td></tr><tr><td>Berhutang?</td><td>${bk('tidak')}</td><td>${bk('ya')}</td></tr></table></div>`, ['Tunai: bayar sekali sahaja.', '12 × RM256 = RM3 072', 'RM3 072 − RM2 799 = RM273', 'Tunai: tiada hutang.', 'Kredit: ada hutang 12 bulan.'], () => siap('Bila sesuai beli tunai? Bila perlu kredit?'));
} },
kKata: { tj: 'Lengkapkan Ayat', sp: '3.4.1', hlm: 116, c: 'Pilih kata untuk petak kuning.', m() {
  isiRuang(`<div class="lkh kt2" style="font-size:31px;gap:12px">${['Pembelian secara # menjadikan kita tidak berhutang', '# ialah pinjaman yang perlu dibayar', 'Bank beri kemudahan # supaya bayaran boleh ditangguh', 'Faedah # dikira daripada simpanan dan faedah terkumpul'].map(t => `<span>${t.replace('#', '<span class="lb kos">?</span>')}</span>`).join('')}</div>`, ['kredit', 'Hutang', 'kompaun', 'tunai'], ['tunai', 'Hutang', 'kredit', 'kompaun'], () => siap('Baca semua ayat bersama-sama!'), ['Bayar penuh terus.', 'Perlu dibayar balik.', 'Beli dahulu, bayar kemudian.', 'Faedah dapat faedah.']);
} },
ingat7: { tj: 'Ingat!', sp: '3.4.2', hlm: 108, c: 'Salin dalam buku.', m() { ingat(['<mark>Kredit</mark> pinjaman, bayar kemudian', '<mark>Hutang</mark> pinjaman yang perlu dibayar', '<mark>Tunai</mark> harga asal, tiada faedah', '<mark>Kredit</mark> ada faedah, harga lebih mahal']); } },
/* 8 selesaikan masalah */
sBasikal: { tj: 'Basikal Ramesh', sp: '3.5.1', hlm: 110, c: 'RM120 sebulan selama 24 bulan.', m() { kira({ g: brg(G.basikal(1.3), 'Berapakah harganya?'), a: S2(`24 × RM120 = ${KT}`), sisi: 1, asing: 1, lbl: ['Selesaikan', 'Semak'], k: [darab2(RM, 120, 24), bahagi(RM, 2880, 24)], j: 'Harga basikal RM2 880', c2: 'Kok Keong: 15 × RM180. Siapa lebih mahal?' }); } },
sSukan: { tj: 'Dua Set Pakaian Sukan', sp: '3.5.1', hlm: 111, c: 'Bayar RM500. Berapa bakinya?', m() { kira({ g: `<div class="baris">${G.baju(.8)}${bar([['RM238.90', 24, BI], ['RM238.90', 24, BI], ['?', 5, HJ]], ['RM500', 0, 3], [], 440, 26)}</div>`, a: S2(`RM500 − 2 × RM238.90 = ${KT}`), sisi: 1, k: [darab(RS, 23890, 2), tolak(RS, 50000, 47780)], j: 'Baki RM22.20', c2: 'Semak: RM477.80 + RM22.20 = RM500' }); } },
sHani: { tj: 'Tabungan Hani', sp: '3.5.1', hlm: 112, c: 'Jam RM300. Cukupkah pada minggu ke-40?', m() { kira({ g: `<div class="baris">${brg(G.jam(1), 'RM300')}<table class="jd kcl"><tr><th>Minggu</th><th>Hani</th><th>Ibu</th></tr>${[1, 2, 3].map(n => `<tr><td>${n}</td><td>RM3.50</td><td>RM2.50</td></tr>`).join('')}<tr><td>…</td><td>…</td><td>…</td></tr></table></div>`, a: S2(`(RM3.50 + RM2.50) × 40 = ${KT}`), sisi: 1, k: [tambah(RS, 350, 250), darabPuluh(RM, 6, 40)], j: 'RM240. Belum cukup.', c2: 'Minggu ke berapa cukup? RM300 ÷ RM6' }); } },
sKebajikan: { tj: 'Tabung Kebajikan', sp: '3.5.1', hlm: 113, c: 'Tambah sumbangan. Agih kepada 26 murid.', m() { kira({ g: `<div class="baris" style="align-items:center">${brg(G.tabung(.9), 'RM5 004')}<span class="tmb">+</span><span class="hrg" style="background:#BFD9FF">RM5 500</span></div>`, a: S2(`(RM5 004 + RM5 500) ÷ 26 = ${KT}`), sisi: 1, k: [tambah(RM, 5004, 5500), bahagi(RM, 10504, 26)], j: 'Setiap murid RM404', c2: 'Semak: 26 × RM404 − RM5 500 = ?' }); } },
sCuba: { tj: 'Cuba Ini', sp: '3.5.1', hlm: 114, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([[kcl('RM12 000 dibahagi sama banyak kepada 5 orang anak. Seorang dapat?'), rm(12000 / 5), ['RM2 400', 'RM24 000', 'RM60 000'], 'RM12 000 ÷ 5'], [kcl('Persaraan RM145 358.70. Untuk anak RM12 000, melancong RM5 750. Pelaburan?'), rs(14535870 - 1200000 - 575000), ['RM127 608.70', 'RM133 358.70', 'RM163 108.70'], 'Tolak dua kali.'], [kcl('Simpan RM250 sebulan selama 36 bulan. Keluarkan RM7 850. Baki?'), rm(36 * 250 - 7850), ['RM1 150', 'RM9 000', 'RM16 850'], '36 × RM250 = RM9 000'], [kcl('RM102 000 untuk 32 pekerja. Setiap pekerja dapat lagi RM1 200. Jumlah seorang?'), rs(10200000 / 32 + 120000), ['RM3 187.50', 'RM4 387.50', 'RM41 587.50'], 'RM102 000 ÷ 32 = RM3 187.50']]);
} },
sCuba2: { tj: 'Cuba Ini', sp: '3.5.1', hlm: 114, c: 'Lihat gambar. Kemudian pilih.', m() {
  const m = (t, k) => brg(G.motor(1.9, '#3C6FD0'), t) + (k ? `<div class="hrg" style="margin-top:8px;background:#E3CCFF">${k}</div>` : '');
  soalSisi(m('Tunai RM21 500', 'Kredit 72 bulan × RM438'), [['Harga belian kredit?', rm(72 * 438), ['RM21 938', 'RM30 536', 'RM31 536'], '72 × RM438'], ['Beza harga kredit dan tunai?', rm(72 * 438 - 21500), ['RM9 036', 'RM10 036', 'RM53 036'], 'RM31 536 − RM21 500'], ['Encik Mesut simpan RM250 sebulan, 3 tahun. Jumlah?', rm(250 * 36), ['RM750', 'RM3 000', 'RM9 000'], '3 tahun = 36 bulan', m('Tunai RM9 800')], ['Cukupkah wangnya?', 'Kurang RM800', ['Cukup', 'Kurang RM800', 'Kurang RM8 800'], 'RM9 800 − RM9 000', m('Tunai RM9 800', 'Wang RM9 000')]]);
} },
sKod: { tj: 'Pecahkan Kod Rahsia', sp: '3.5.1', hlm: 118, c: 'Kira. Tekan soalan untuk dapat huruf.', m() {
  const K = [3, 8, 4, 10, 8, 6, 5, 7, 5, 0, 3, 8, 4, 7, 9, 2, 3, 9, 1, 0, 2, 5, 7, 5], b = new Set();
  papar(`<div class="kod">${KOD.map((x, i) => `<button type="button" class="kad kdq" data-i="${i}"><b>${i + 1}</b><span>${x[0]}</span></button>`).join('')}</div>`);
  papar(`<div class="krs">${[K.slice(0, 9), K.slice(10, 19), K.slice(20)].map(r => `<div>${r.map(n => `<span data-n="${n}"><small>${n}</small><b></b></span>`).join('')}</div>`).join('')}</div>`);
  klik('.kdq', (e, i) => { if (b.has(i)) return; b.add(i); e.classList.add('pilih'); e.style.scale = 1; e.innerHTML = `<b>${KOD[i][2]}</b><span>${rs(KOD[i][1])}</span>`; P.querySelectorAll(`.krs [data-n="${i + 1}"]`).forEach(s => { s.querySelector('b').textContent = KOD[i][2]; s.style.background = '#C9F2C2'; }); ton(440 + i * 40); cakap(`${i + 1}. ${rs(KOD[i][1])} ialah huruf ${KOD[i][2]}.`); if (b.size === 10) siap('Bersekutu Bertambah Mutu!'); });
} },
ingat8: { tj: 'Ingat!', sp: '3.5.1', hlm: 110, c: 'Salin dalam buku.', m() { ingat(['<mark>Fahami soalan</mark> gariskan maklumat penting', '<mark>Fikir cara</mark> lukis rajah atau jadual', '<mark>Selesaikan</mark> tulis ayat matematik', '<mark>Semak</mark> guna operasi songsang']); } }
};
const KOD = [['RM19 638<br>+ RM201 736', 1963800 + 20173600, 'H'], ['RM240 720<br>− RM188 601', 24072000 - 18860100, 'M'], ['(RM482 154.80<br>+ RM309 218.70)<br>÷ 25', (48215480 + 30921870) / 25, 'B'], ['RM182 905 +<br>6 × RM24 312.90', 18290500 + 6 * 2431290, 'R'], ['RM294 152.70<br>+ RM196 485.45<br>+ RM407 298', 29415270 + 19648545 + 40729800, 'U'], ['RM500 200<br>− RM231 664.20<br>− RM156 993.80', 50020000 - 23166420 - 15699380, 'K'], ['RM832 002 ÷ 6', 83200200 / 6, 'T'], ['17 ×<br>(RM56 978.10<br>− RM7 325.45)', 17 * (5697810 - 732545), 'E'], ['9 × RM45 827', 9 * 4582700, 'A'], ['RM623 975.20<br>− RM98 370 ÷ 12', 62397520 - 9837000 / 12, 'S']];
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Tambah Nilai Wang', w: '#8FD8F7', i: 'RM +', s: ['tRumah', 'tRawat', 'tSen', 'tCari', 'tAyah', 'tCuba', 'ingat1'] },
  { nama: 'Tolak Nilai Wang', w: '#FFC4D6', i: 'RM −', s: ['lKereta', 'lSen', 'lDua', 'lCari', 'lNiaga', 'lSiapa', 'lCuba', 'ingat2'] },
  { nama: 'Darab Nilai Wang', w: '#BFE8A8', i: 'RM ×', s: ['dMotor', 'dTitik', 'dMinda', 'dSen', 'dPantas', 'dJual', 'dCuba', 'ingat3'] },
  { nama: 'Bahagi Nilai Wang', w: '#FFD98A', i: 'RM ÷', s: ['hAmal', 'hTitik', 'hMinda', 'hPuluh', 'hDua', 'hCepat', 'hCuba', 'ingat4'] },
  { nama: 'Operasi Bergabung Wang', w: '#BFD9FF', i: '( ) × +', s: ['gPertama', 'gPenyata', 'gBorong', 'gKurung', 'gYuran', 'gJam', 'gCuba', 'ingat5'] },
  { nama: 'Simpan dan Labur', w: '#A9E4E8', i: G.tabung(.8), s: ['bDua', 'bAsing', 'bFaedah', 'bKeluar', 'bNaik', 'bCuba', 'ingat6'] },
  { nama: 'Kredit dan Hutang', w: '#FFD3B8', i: G.kad(.8), s: ['kKad', 'kMaksud', 'kPadan', 'kTv', 'kAsing', 'kRiba', 'kKata', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['sBasikal', 'sSukan', 'sHani', 'sKebajikan', 'sCuba', 'sCuba2', 'sKod', 'ingat8'] }
];
mulaNota();
