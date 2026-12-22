'use strict';
/* Tahun 4 · Bab 3: Wang. Buku teks hlm 105–134.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 4 · Bab 3', tajuk: 'Wang' };
/* ==================== BENTUK LAZIM ====================
   Blok ini sama dalam t3-wang, t3-ukuran dan t4-wang. Semua digit, simpanan dan kumpul semula dikira di sini, bukan ditaip.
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
  tablet: (s, w) => gb(76, 104, `<rect x="4" y="4" width="68" height="96" rx="10" fill="#23304A"/><rect x="11" y="14" width="54" height="70" rx="4" fill="${w}"/><g fill="#fff"><rect x="18" y="22" width="12" height="12" rx="3"/><rect x="34" y="22" width="12" height="12" rx="3"/><rect x="50" y="22" width="9" height="12" rx="3"/><rect x="18" y="42" width="12" height="12" rx="3"/><rect x="34" y="42" width="12" height="12" rx="3"/></g><circle cx="38" cy="92" r="4" fill="#fff"/>`, s),
  tabung: s => gb(100, 110, '<rect x="14" y="26" width="72" height="80" rx="14" fill="#E4F5FF" stroke="#5B8FB0" stroke-width="5"/><g fill="#FFC21A" stroke="#C98A00" stroke-width="3"><ellipse cx="36" cy="94" rx="15" ry="7"/><ellipse cx="64" cy="94" rx="15" ry="7"/><ellipse cx="50" cy="82" rx="15" ry="7"/><ellipse cx="34" cy="74" rx="15" ry="7"/><ellipse cx="66" cy="72" rx="15" ry="7"/></g><rect x="8" y="10" width="84" height="20" rx="8" fill="#3C8DDB"/><path d="M36 20h28" stroke="#173F66" stroke-width="6" stroke-linecap="round"/>', s),
  buku: (s, w = '#E0303F') => gb(90, 104, `<path d="M8 8h70v88H8z" fill="${w}"/><path d="M8 8h12v88H8z" fill="#00000033"/><path d="M78 14h6v82H14v-6h64z" fill="#fff"/><path d="M32 26h34v18H32z" fill="#fff"/>`, s),
  riba: s => gb(120, 84, '<rect x="18" y="4" width="84" height="56" rx="7" fill="#23304A"/><rect x="26" y="12" width="68" height="40" fill="#8FD8F7"/><path d="M4 62h112l-10 16H14z" fill="#8895AE"/>', s),
  jam: s => gb(80, 110, '<path d="M26 4h28v102H26z" fill="#FFC21A"/><circle cx="40" cy="55" r="33" fill="#3C8DDB"/><circle cx="40" cy="55" r="24" fill="#fff"/><path d="M40 55V38M40 55h12" stroke="#23304A" stroke-width="5" stroke-linecap="round"/>', s),
  hati: s => gb(110, 96, '<path d="M55 84Q6 52 14 28 26 4 55 28 84 4 96 28q8 24-41 56z" fill="#E0485A"/><path d="M28 30q6-12 16-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>', s),
  rumah: s => gb(110, 90, '<path d="M55 6 6 44h98z" fill="#F0702A"/><path d="M18 44h74v42H18z" fill="#FFE9B8"/><path d="M46 58h18v28H46z" fill="#8A5A2B"/><path d="M26 54h12v12H26zM72 54h12v12H72z" fill="#3C8DDB"/>', s),
  orang: (s, w = '#3C8DDB') => gb(80, 100, `<circle cx="40" cy="26" r="21" fill="#E9B98A"/><path d="M19 24q2-22 21-22t21 22q-10-9-21-9t-21 9z" fill="#3A2A20"/><circle cx="33" cy="28" r="2.8" fill="#23304A"/><circle cx="47" cy="28" r="2.8" fill="#23304A"/><path d="M33 36q7 6 14 0" stroke="#23304A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 98q0-46 30-46t30 46z" fill="${w}"/>`, s),
  bank: s => gb(110, 90, '<path d="M55 4 6 32h98z" fill="#8E5BD0"/><path d="M12 36h86v8H12zM8 78h94v8H8z" fill="#5E3A93"/><path d="M20 46h12v30H20zM49 46h12v30H49zM78 46h12v30H78z" fill="#E3CCFF"/>', s),
  kasut: s => gb(130, 80, '<path d="M8 14h34l12 20 44 10q24 4 24 20H8z" fill="#3C8DDB"/><path d="M8 62h116v12H12q-4 0-4-12z" fill="#fff" stroke="#8895AE" stroke-width="3"/><path d="M50 30l12-6M60 36l12-6M71 40l11-6" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M14 46q20 8 40 0" stroke="#FFC21A" stroke-width="7" fill="none"/>', s),
  catur: s => gb(120, 110, `<g>${Array.from({ length: 16 }, (_, i) => `<rect x="${8 + i % 4 * 26}" y="${4 + Math.floor(i / 4) * 26}" width="26" height="26" fill="${(i + Math.floor(i / 4)) % 2 ? '#8A5A2B' : '#FFE9C4'}"/>`).join('')}</g><rect x="8" y="4" width="104" height="104" fill="none" stroke="#5A3414" stroke-width="5"/><g fill="#23304A"><circle cx="60" cy="38" r="14"/><path d="M50 50h20l6 32H44z"/><rect x="38" y="80" width="44" height="12" rx="5"/></g>`, s),
  senaman: s => gb(130, 110, '<circle cx="88" cy="74" r="24" fill="#5B6680"/><circle cx="88" cy="74" r="10" fill="#fff"/><path d="M34 40h30M49 40v52M49 74h40M88 74 96 22h16" stroke="#23304A" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="22" y="30" width="52" height="13" rx="6" fill="#E0303F"/><path d="M20 102h100" stroke="#23304A" stroke-width="9" stroke-linecap="round"/><rect x="92" y="6" width="26" height="18" rx="4" fill="#3C8DDB"/>', s),
  kit: s => gb(110, 100, '<path d="M14 30h82v62H14z" fill="#F0902A"/><path d="M8 20h94v16H8z" fill="#C96A10"/><path d="M46 44h18v12l16 26H30l16-26z" fill="#E4F5FF" stroke="#23304A" stroke-width="4"/><path d="M39 70h32l7 11H32z" fill="#3FA84A"/>', s),
  dron: s => gb(130, 80, '<path d="M24 24 65 44 106 24M24 24" stroke="#23304A" stroke-width="7" fill="none"/><rect x="44" y="34" width="42" height="24" rx="10" fill="#23304A"/><circle cx="65" cy="50" r="7" fill="#8FD8F7"/><path d="M4 20h40M86 20h40" stroke="#5B6680" stroke-width="7" stroke-linecap="round"/><path d="M50 58l-8 14M80 58l8 14" stroke="#23304A" stroke-width="6" stroke-linecap="round"/>', s),
  cctv: s => gb(110, 80, '<path d="M14 10v44M14 32h26" stroke="#5B6680" stroke-width="9" stroke-linecap="round"/><path d="M34 14 98 34l-8 26L26 40z" fill="#fff" stroke="#23304A" stroke-width="5"/><circle cx="90" cy="47" r="11" fill="#23304A"/><circle cx="91" cy="47" r="4" fill="#E0303F"/>', s),
  // instrumen pembayaran: bentuk ringkas, tiada jenama
  kad: (s, w = '#3C6FD0', c = '') => gb(110, 70, `<rect x="3" y="3" width="104" height="64" rx="10" fill="${w}"/><rect x="14" y="20" width="20" height="15" rx="3" fill="#FFD23F"/><path d="M14 48h62" stroke="#fff" stroke-width="5" stroke-dasharray="12 5"/>${c}`, s),
  wifi: s => gb(110, 84, '<rect x="18" y="4" width="84" height="56" rx="7" fill="#23304A"/><rect x="26" y="12" width="68" height="40" fill="#8FD8F7"/><path d="M4 62h112l-10 16H14z" fill="#8895AE"/><path d="M42 40V28l18-10 18 10v12z" fill="#8E5BD0"/>', s),
  fon: s => gb(70, 90, '<rect x="10" y="3" width="50" height="84" rx="9" fill="#23304A"/><rect x="15" y="12" width="40" height="62" fill="#C9F2C2"/><path d="M24 26h22v26H24z" fill="#1F7A3A"/><path d="M46 34h-9v10h9z" fill="#FFD23F"/>', s),
  cek: s => gb(120, 66, '<rect x="3" y="3" width="114" height="60" rx="5" fill="#DDF3E4" stroke="#1F7A3A" stroke-width="4"/><path d="M14 20h46M14 34h60" stroke="#1F7A3A" stroke-width="4"/><path d="M78 14h28v14H78z" fill="#fff" stroke="#1F7A3A" stroke-width="3"/><path d="M76 50q8-12 12 0t18-4" stroke="#1668B8" stroke-width="4" fill="none"/>', s),
  pos: s => gb(120, 66, '<rect x="3" y="3" width="114" height="60" rx="5" fill="#FFE9D0" stroke="#D62839" stroke-width="4"/><path d="M16 18h38v26H16z" fill="#fff" stroke="#D62839" stroke-width="4"/><path d="M16 18l19 14 19-14" stroke="#D62839" stroke-width="4" fill="none"/><path d="M66 22h40M66 36h40M66 50h26" stroke="#D62839" stroke-width="4"/>', s),
};
/* ---------- rajah: bar model dan pemansuhan ---------- */
// bar: X [[label, lebar nisbah, warna]]; atas/bawah: anotasi [teks, dari, hingga] ikut indeks bahagian
function bar(X, atas, bawah = [], W = 900, fz = 28) {
  const jl = X.reduce((a, x) => a + x[1], 0), px = [20]; X.forEach(x => px.push(px.at(-1) + x[1] / jl * W)); const y = atas ? 62 : 8;
  const kur = ([t, a, b], yy, bwh) => { const p = px[a] + 3, q = px[b] - 3; return `<path d="M${p} ${yy}H${q}M${p + 10} ${yy - 7}l-10 7 10 7M${q - 10} ${yy - 7}l10 7-10 7" stroke="#E0303F" stroke-width="4" fill="none"/>` + teks((p + q) / 2, bwh ? yy + 34 : yy - 12, t, 30); };
  const h = y + 66 + (bawah.length ? 58 : 6);
  return `<svg class="gb" width="${W + 40}" height="${h}" viewBox="0 0 ${W + 40} ${h}" role="img" aria-label="Rajah bar">${X.map((x, i) => `<rect x="${px[i]}" y="${y}" width="${px[i + 1] - px[i]}" height="62" fill="${x[2]}" stroke="${DK}" stroke-width="4"/>` + teks((px[i] + px[i + 1]) / 2, y + 41, x[0], fz)).join('')}${atas ? kur(atas, 44) : ''}${bawah.map(b => kur(b, y + 82, 1)).join('')}</svg>`;
}
// RM54 000 per 60: digit dipangkas dan hasil merah
function pangkas(a, b, ekor = '', s = 1) {
  const A = rm(a), w = A.length * 23 + 20, e = ekor.length * 21 + 20;
  return `<svg class="gb" width="${(w + e) * s}" height="${172 * s}" viewBox="0 0 ${w + e} 172" role="img" aria-label="${A} per ${b}">${teks(w / 2, 34, f(a / b), 32, '#D62839')}${teks(w / 2, 78, A, 40)}${grs(6, 90, w - 6, 90)}${teks(w / 2, 128, b, 40)}${teks(w / 2, 166, 1, 32, '#D62839')}${grs(12, 86, w - 12, 46, '#D62839', 3)}${grs(w / 2 - 26, 130, w / 2 + 26, 98, '#D62839', 3)}${teks(w + 8, 104, ekor, 38, DK, 'start')}</svg>`;
}
const AS = '#FFD98A', UN = '#D9C2F5', BI = '#BFD9FF', HJ = '#C9F2C2';
/* ---------- aktiviti: tekan petak dalam jadual ---------- */
// jd: HTML dengan <button class="bk" data-j="jawapan">; kata: ayat Tapi ikut turutan petak
function bukaJad(jd, kata, tamat) {
  papar(jd); const K = [...P.querySelectorAll('.bk')]; let n = 0;
  K.forEach((b, i) => b.onclick = () => { if (b.dataset.k) return; b.dataset.k = 1; b.textContent = b.dataset.j; b.style.cssText = 'background:#C9F2C2;border-style:solid;border-color:#7CC56F'; b.classList.add('muncul'); ton(480 + i * 40); cakap(kata[i]); if (++n === K.length) tamat(); });
}
const bk = j => `<button type="button" class="bk" data-j="${j}" aria-label="Buka jawapan">?</button>`;
/* ---------- aktiviti: gerakkan titik perpuluhan ---------- */
function titik(Q) { // Q: [sen, 'x' darab 10 atau 'b' bahagi 10]
  let q = 0; const ini = kini, w = papar('<div style="display:grid;gap:22px;justify-items:center"></div>');
  const mula = () => {
    const [v, o] = Q[q], D = String(v).split(''), j = o === 'x' ? v * 10 : v / 10, L = D.length - 2; let sudah = false;
    const lukis = p => `<div class="ttk"><span class="rmx">RM</span>${D.map((d, i) => (i === p ? `<button type="button" id="ttk" aria-label="Gerakkan titik"></button>` : '') + `<span>${d}</span>`).join('')}</div>`;
    w.innerHTML = `<div class="ayt">${S2(o === 'x' ? `10 × ${rs(v)}` : `${rs(v)} ÷ 10`)} = ${KT}</div>${lukis(L)}<div class="jw"></div>`;
    const pasang = () => $('#ttk').onclick = () => { if (sudah) return; sudah = true; w.children[1].outerHTML = lukis(o === 'x' ? L + 1 : L - 1); w.children[1].classList.add('muncul'); w.querySelector('.jw').innerHTML = H(`${o === 'x' ? `10 × ${rs(v)}` : `${rs(v)} ÷ 10`} = ${rs(j)}`); if (++q === Q.length) siap(o === 'x' ? 'Darab 10: titik ke kanan.' : 'Bahagi 10: titik ke kiri.'); else { betul(); setTimeout(() => { if (kini === ini) { mula(); cakap('Tekan titik merah.'); } }, 2600); } };
    pasang();
  };
  mula();
}
/* ==================== SLAID ==================== */
const A = {
/* 1 tambah */
tPakej: { tj: 'Pakej Pelancongan', sp: '3.1.1', hlm: 105, c: '2 dewasa, 1 kanak-kanak. Berapa jumlahnya?', m() {
  kira({ g: `<div class="baris" style="align-items:flex-end">${brg(G.orang(.95), 'RM7 800')}${brg(G.orang(.95, '#8E5BD0'), 'RM7 800')}${brg(G.orang(.7, '#F0902A'), 'RM5 460')}</div>`, a: 'RM7 800 + RM7 800<br>+ RM5 460 = ' + KT, k: [tambah(RM, 7800, 7800, 5460)], j: 'Jumlah harga RM21 060' });
} },
tIbu: { tj: 'Ringgit dan Sen', sp: '3.1.1', hlm: 106, c: 'Tulis 00 untuk nilai sen.', m() {
  kira({ g: `<table class="jd"><tr><th>Akaun</th><th>Ibu</th></tr><tr><td>Gaji</td><td>RM4 857</td></tr><tr><td>Simpanan</td><td>RM23 156.75</td></tr></table>`, a: S2(`RM23 156.75 + RM4 857 = ${KT}`).replace('RM4 857', '<br>RM4 857'), k: [tambah(RS, 2315675, 485700)], j: 'Jumlah wang RM28 013.75' });
} },
tAnggar: { tj: 'Anggarkan Dahulu', sp: '3.1.1', hlm: 106, c: 'Bundar kepada ribu ringgit terdekat.', m() {
  soal([['RM6 932.86 →', 'RM7 000', ['RM6 000', 'RM6 900', 'RM7 000'], 'Lihat digit ratus: 9.'], ['RM48 900 →', 'RM49 000', ['RM48 000', 'RM49 000', 'RM50 000'], 'Lihat digit ratus: 9.'], ['RM10 973.42 →', 'RM11 000', ['RM10 000', 'RM11 000', 'RM12 000'], 'Lihat digit ratus: 9.'], [S2('RM7 000 + RM49 000 + RM11 000 ='), rm(7000 + 49000 + 11000), ['RM57 000', 'RM66 000', 'RM67 000'], '7 + 49 + 11']], `<table class="jd"><tr><th>Akaun bapa</th><th>Gaji</th><th>Simpanan</th><th>Amanah saham</th></tr><tr><td>Wang</td><td>RM6 932.86</td><td>RM48 900</td><td>RM10 973.42</td></tr></table>`);
} },
tBapa: { tj: 'Kira Jawapan Sebenar', sp: '3.1.1', hlm: 106, c: 'Anggaran tadi RM67 000.', m() {
  kira({ a: 'RM6 932.86 + RM48 900<br>+ RM10 973.42 = ' + KT, k: [tambah(RS, 693286, 4890000, 1097342)], j: 'RM66 806.28', c2: 'Hampir RM67 000. Jawapan munasabah!' });
} },
tCari: { tj: 'Cari Nilai', sp: '3.1.1', hlm: 107, c: '4 + ? = 9. Guna tolak!', m() { kira({ a: S2(`RM23 486.50 + ${KT}`) + '<br>= RM67 392.80', t: [S2(`${KT} = RM67 392.80`) + '<br>− RM23 486.50'], k: [tolak(RS, 6739280, 2348650)], j: 'RM43 906.30' }); } },
tTiga: { tj: 'Tiga Destinasi', sp: '3.1.1', hlm: 107, c: 'Pilih 3. Jumlah mesti RM16 870.', m() {
  const X = [['Afrika Selatan dan Mauritius', 11090, '#FFD98A'], ['Pantai Barat Amerika', 11890, '#FFC4D6'], ['Taiwan', 2390, '#BFD9FF'], ['China', 2590, '#C9F2C2']], p = new Set(); let tamat = false;
  papar(`<div class="baris">${X.map(([n, h, w], i) => `<button type="button" class="kad tg3" data-i="${i}" style="width:270px;height:190px;font-size:28px;display:grid;place-content:center;gap:12px;background:${w}">${n}<b style="font-size:38px">${rm(h)}</b></button>`).join('')}</div>`); const j = papar('<div class="hasil" style="min-width:520px">Jumlah RM0</div>');
  klik('.tg3', (b, i) => { if (tamat) return; if (p.has(i)) p.delete(i); else if (p.size < 3) p.add(i); else return silap('Tekan satu kad untuk buang dahulu.'); b.style.outline = p.has(i) ? '7px solid #E0303F' : ''; ton(500 + p.size * 60); const v = [...p].map(k => X[k][1]), s = v.reduce((a, c) => a + c, 0); j.textContent = v.length > 1 ? `${v.map(rm).join(' + ')} = ${rm(s)}` : `Jumlah ${rm(s)}`;
    if (p.size === 3) { if (s === 16870) { tamat = true; siap(); } else silap(s > 16870 ? 'Terlebih. Tukar satu kad.' : 'Terkurang. Tukar satu kad.'); } });
} },
tCuba: { tj: 'Cuba Ini', sp: '3.1.1', hlm: 107, c: 'Isi jawapan dari kanan.', m() {
  tulis([{ a: 'RM2 017 + RM14 842', k: tambah(RM, 2017, 14842), j: rm(2017 + 14842) }, { a: 'RM4 861.60 +<br>RM52 364.50 +<br>RM8 625', k: tambah(RS, 486160, 5236450, 862500), j: rs(486160 + 5236450 + 862500) }]);
} },
ingat1: { tj: 'Ingat!', sp: '3.1.1', hlm: 106, c: 'Salin dalam buku.', m() { ingat(['Tulis simbol <mark>RM</mark> dalam jawapan', '<span>RM4 857 = RM4 857<mark>.00</mark></span>', '<mark>Anggar</mark> dahulu, kemudian kira', '<span>RM4 + ? = RM9</span> <mark>guna tolak</mark>']); } },
/* 2 tolak */
lKereta: { tj: 'Beza Harga', sp: '3.1.2', hlm: 108, c: 'Berapakah kurangnya harga kereta biru?', m() {
  kira({ g: `<div class="baris">${brg(G.kereta(1.1), 'RM77 200')}${brg(G.kereta(1.1).replace('#E0303F', '#3C8DDB'), 'RM56 600')}</div>`, a: S2(`RM77 200 − RM56 600 = ${KT}`), k: [tolak(RM, 77200, 56600)], j: 'Kurang RM20 600' });
} },
lAmal: { tj: 'Kerja Amal', sp: '3.1.2', hlm: 108, c: 'Berapakah bantuan untuk murid miskin?', m() {
  kira({ g: bar([['Sekolah RM35 500', 355, AS], ['Anak yatim RM30 287.95', 390, BI], ['Murid ?', 192, HJ]], null, [], 1000), a: S2(`RM85 000 − RM35 500 − RM30 287.95 = ${KT}`), k: [tolak(RM, 85000, 35500), tolak(RS, 4950000, 3028795)], j: 'RM19 212.05' });
} },
lCari: { tj: 'Cari Nilai', sp: '3.1.2', hlm: 109, c: '8 − ? = 5. Guna tolak!', m() { kira({ a: S2(`RM68 476 − ${KT}`) + '<br>= RM23 936.30', t: [S2(`${KT} = RM68 476`) + '<br>− RM23 936.30'], k: [tolak(RS, 6847600, 2393630)], j: 'RM44 539.70' }); } },
lAkal: { tj: 'Akal Pintar', sp: '3.1.2', hlm: 109, c: 'Kira sebelah kiri dahulu.', m() {
  const S3 = '<svg width="46" height="42" viewBox="0 0 46 42" role="img" aria-label="segi tiga" style="vertical-align:-6px"><path d="M23 3 44 39H2z" fill="#D9C2F5" stroke="#23304A" stroke-width="4"/></svg>';
  kira({ a: S2(`RM49 273 − RM5 881.60 = ${S3} − RM20 478.19`), k: [tolak(RS, 4927300, 588160), tambah(RS, 4339140, 2047819)], j: `${S3} RM63 869.59` });
} },
lHuruf: { tj: 'Kata Rahsia', sp: '3.1.2', hlm: 109, c: 'Kira. Tekan kad untuk semak jawapan.', m() {
  const X = [['T', 'RM50 000 − RM15 000<br>− RM25 000', 5000000 - 1500000 - 2500000], ['A', 'RM58 506.10<br>− RM37 429', 5850610 - 3742900], ['I', 'RM70 000<br>− RM6 231.85', 7000000 - 623185], ['M', 'RM86 325.75<br>− RM49 631.20 − RM7 400', 8632575 - 4963120 - 740000], ['J', '? − RM3 348 − RM74 829.15<br>= RM306.60', 30660 + 7482915 + 334800]], U = [...X].sort((a, b) => b[2] - a[2]), b = new Set(); let n = 0;
  papar(`<div class="baris" style="gap:12px">${X.map(([h, t, v], i) => `<button type="button" class="kad hrf" data-h="${h}"><b>${h}</b><span>${t}</span><small></small></button>`).join('')}<div class="slt" style="width:370px;flex-wrap:nowrap;gap:8px">${U.map(() => '<span class="lb kos">?</span>').join('')}</div></div>`);
  const K = P.querySelectorAll('.kos'); klik('.hrf', (k, i) => {
    if (b.size < 5) { if (b.has(i)) return; b.add(i); k.querySelector('small').textContent = rs(X[i][2]); k.classList.add('pilih'); ton(480 + i * 50); if (b.size === 5) { P.querySelectorAll('.hrf').forEach(x => x.classList.remove('pilih')); cakap('Susun tertib menurun. Tekan yang paling besar!'); K[0].classList.add('kini'); } return; }
    if (n > 4 || k.disabled) return; if (X[i][0] !== U[n][0]) { goyang(k); return silap('Cari nilai yang lebih besar.'); } k.disabled = true; k.classList.add('ok'); K[n].className = 'lb muncul'; K[n].style.background = '#C9F2C2'; K[n].textContent = X[i][0]; if (++n < 5) { K[n].classList.add('kini'); betul(); } else siap('Jom jimat wang!'); });
} },
lCuba: { tj: 'Cuba Ini', sp: '3.1.2', hlm: 109, c: 'Isi jawapan dari kanan.', m() {
  tulis([{ a: `<div class="baris">${brg(G.kereta(.8).replace('#E0303F', '#3C8DDB'), 'RM56 600')}${brg(G.kereta(.8).replace('#E0303F', '#3FA84A'), 'RM41 890')}</div>Beza harga`, k: tolak(RM, 56600, 41890), j: rm(56600 - 41890) }, { a: 'RM65 189 −<br>RM13 687.25', k: tolak(RS, 6518900, 1368725), j: rs(6518900 - 1368725) }]);
} },
lCuba2: { tj: 'Cuba Ini', sp: '3.1.2', hlm: 109, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([[S2('RM76 200.65 − RM5 100 − RM23 003.20 ='), rs(7620065 - 510000 - 2300320), ['RM48 097.45', 'RM49 097.45', 'RM53 197.45'], 'Tolak satu demi satu.'], [S2(`RM58 835.80 − ${KT} = RM12 758.95`), rs(5883580 - 1275895), ['RM46 076.85', 'RM46 123.15', 'RM71 594.75'], 'RM58 835.80 − RM12 758.95'], ['Beza RM17 492.05 dengan RM24 875', rs(2487500 - 1749205), ['RM7 382.95', 'RM7 483.05', 'RM42 367.05'], 'Beza: besar tolak kecil.']]);
} },
ingat2: { tj: 'Ingat!', sp: '3.1.2', hlm: 108, c: 'Salin dalam buku.', m() { ingat(['Sen tidak cukup? <mark>Tukar RM1 = 100 sen</mark>', '<mark>Beza</mark> besar tolak kecil', 'Dua kali tolak: <mark>satu demi satu</mark>', '<span>RM8 − ? = RM5</span> <mark>guna tolak</mark>']); } },
/* 3 darab */
dLima: { tj: 'Bantuan 5 Orang Murid', sp: '3.1.3', hlm: 112, c: 'Seorang RM2 800. Lima orang berapa?', m() {
  const pch = `<svg class="gb" width="420" height="124" viewBox="0 0 420 124" role="img" aria-label="RM2 800 dicerakin kepada RM2 000 dan RM800">${teks(210, 36, 'RM2 800', 38)}${grs(190, 48, 120, 82, '#E0303F')}${grs(230, 48, 300, 82, '#E0303F')}${teks(110, 116, 'RM2 000', 36, '#1668B8')}${teks(310, 116, 'RM800', 36, '#1668B8')}</svg>`;
  belajar([() => papar(`<div class="kr" style="align-items:stretch;gap:26px"><div class="pk c1"><b class="cr">Cara 1</b></div><div class="pk c2" style="width:600px;display:grid;justify-items:center;align-content:start;gap:8px"><b class="cr">Cara 2: cerakin</b>${pch}</div></div>`) && (() => { const k = darab(RM, 2800, 5); P.querySelector('.c1').insertAdjacentHTML('beforeend', k.svg); saizLz(P.querySelector('.c1'), 260); })(),
    () => { dedah(P.querySelector('.c1 svg'), 99); cakap('5 × 8 = 40: tulis 0, simpan 4.'); }, ...['5 × RM2 000 = RM10 000', '5 × RM800 = RM4 000'].map(t => () => { P.querySelector('.c2').insertAdjacentHTML('beforeend', `<div class="muncul" style="font-size:32px">${t}</div>`); cakap('Darab setiap bahagian. Kemudian tambah.'); }), () => { papar(H('RM10 000 + RM4 000 = RM14 000')); cakap('Dua cara, jawapan sama!'); }]);
} },
dDua: { tj: 'Darab Dua Digit', sp: '3.1.3', hlm: 112, c: 'Darab sa, kemudian darab puluh.', m() { kira({ g: `<div class="baris">${brg(G.orang(1), 'RM2 800 seorang')}</div>`, a: S2(`34 × RM2 800 = ${KT}`), k: [darab2(RM, 2800, 34)], j: '34 orang: RM95 200' }); } },
dKekisi: { tj: 'Cara Kekisi', sp: '3.1.3', hlm: 112, c: '34 × RM2 800. Darab setiap petak!', m() {
  const N = [2, 8, 0, 0], K = [3, 4], S = 104, x0 = 100, y0 = 54, warnaP = ['#B65200', '#1668B8', '#1F7A3A', '#A8206B', '#7A35B5', '#B65200'];
  let s = ''; const pos = Array(6).fill(0);
  N.forEach((n, c) => { s += teks(x0 + c * S + S / 2, 42, n, 42); K.forEach((k, r) => { const x = x0 + c * S, y = y0 + r * S, t = n * k, p = (3 - c) + (1 - r); pos[p] += t % 10; pos[p + 1] += Math.floor(t / 10); s += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#fff" stroke="${DK}" stroke-width="3"/>` + grs(x + S, y, x, y + S, '#8895AE', 3) + `<g class="tutupL" data-r="${r}">${teks(x + 30, y + 44, Math.floor(t / 10), 36, warnaP[p + 1])}${teks(x + 74, y + 88, t % 10, 36, warnaP[p])}</g>`; }); });
  K.forEach((k, r) => s += teks(x0 + 4 * S + 34, y0 + r * S + 66, k, 42)); s += teks(x0 + 4 * S + 34, 42, '×', 42);
  const D = []; let b = 0; pos.forEach(v => { const t = v + b; D.push(t % 10); b = Math.floor(t / 10); });
  const L = p => p < 4 ? [x0 + (3 - p) * S + 22, y0 + 2 * S + 44] : [62, y0 + (5 - p) * S + S - 8];
  D.forEach((d, p) => { const [x, y] = L(p); s += `<g class="tutupL" data-p="${p}">${teks(x, y, d, 44, warnaP[p])}</g>`; });
  const buka = q => () => P.querySelectorAll(q).forEach(e => e.classList.remove('tutupL'));
  belajar([() => papar(`<div class="kr"><svg class="gb" width="600" height="336" viewBox="0 0 600 336" role="img" aria-label="Kekisi 34 darab 2 800">${s}</svg><div class="kk" style="width:440px"><div class="jw"></div></div></div>`), () => { buka('[data-r="0"]')(); cakap('Baris 3: 3 × 8 = 24. Puluh di atas, sa di bawah.'); }, () => { buka('[data-r="1"]')(); cakap('Baris 4: 4 × 8 = 32.'); }, () => { buka('[data-p="0"],[data-p="1"],[data-p="2"]')(); cakap('Tambah ikut serong, dari kanan.'); }, () => { buka('[data-p="3"]')(); cakap('8 + 4 + 3 = 15: tulis 5, simpan 1.'); }, () => { buka('[data-p="4"],[data-p="5"]')(); P.querySelector('.jw').innerHTML = H('34 × RM2 800<br>= RM95 200'); cakap('Baca dari kiri ke bawah: 95 200.'); }]);
} },
dTitik: { tj: 'Darab 10', sp: '3.1.3', hlm: 113, c: 'Tekan titik merah.', m() { titik([[509530, 'x'], [657860, 'x']]); } },
dSen: { tj: '19 × RM864.70', sp: '3.1.3', hlm: 113, c: 'Darab 9 dahulu, kemudian darab 10.', m() { kira({ a: S2(`19 × RM864.70 = ${KT}`), k: [darab2(RS, 86470, 19)], j: 'RM16 429.30' }); } },
dPantas: { tj: 'Cara Pantas', sp: '3.1.3', hlm: 113, c: '19 = 20 − 1', m() { kira({ a: S2(`19 × RM864.70 = ${KT}`), t: ['<span style="font-size:32px">20 kali, kemudian tolak 1 kali</span>'], lbl: ['20 × RM864.70', 'Tolak 1 × RM864.70'], k: [darabPuluh(RS, 86470, 20), tolak(RS, 1729400, 86470)], j: 'RM16 429.30', c2: 'Sama dengan cara tadi!' }); } },
dCuba: { tj: 'Cuba Ini', sp: '3.1.3', hlm: 113, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '9 × RM3 192.85', k: darab(RS, 319285, 9), j: rs(319285 * 9) }, { a: `<div class="baris">${G.dron(.8)}<span>RM2 900</span></div>Harga 23 buah dron`, k: darab2(RM, 2900, 23), j: rm(2900 * 23), c: 'Darab 3 dahulu.' }]); } },
ingat3: { tj: 'Ingat!', sp: '3.1.3', hlm: 113, c: 'Salin dalam buku.', m() { ingat(['<mark>× 10</mark> titik gerak 1 tempat ke kanan', 'Darab <mark>sa</mark> dahulu, kemudian <mark>puluh</mark>', 'Darab puluh: <mark>tulis 0</mark> dahulu', '19 = 20 − 1']); } },
/* 4 bahagi */
hBasikal: { tj: 'Harga Sebuah Basikal', sp: '3.1.4', hlm: 114, c: '8 basikal elektrik RM19 192. Sebuah berapa?', m() { kira({ g: G.basikal(1.5), a: S2(`RM19 192 ÷ 8 = ${KT}`), k: [bahagi(RM, 19192, 8)], j: 'Sebuah RM2 399' }); } },
hTitik: { tj: 'Bahagi 10', sp: '3.1.4', hlm: 114, c: 'Tekan titik merah.', m() { titik([[1090750, 'b'], [1392650, 'b'], [8423500, 'b']]); } },
hPuluh: { tj: 'RM38 000 ÷ 40', sp: '3.1.4', hlm: 114, c: '38 tidak cukup. Guna 380.', m() { kira({ a: S2(`RM38 000 ÷ 40 = ${KT}`), k: [bahagi(RM, 38000, 40)], j: 'RM950' }); } },
hSen: { tj: 'Ada Sen', sp: '3.1.4', hlm: 114, c: 'RM29 063 = RM29 063.00', m() { kira({ a: S2(`RM29 063 ÷ 5 = ${KT}`), k: [bahagi(RS, 2906300, 5)], j: 'RM5 812.60' }); } },
hSifir: { tj: 'Bina Sifir 52', sp: '3.1.4', hlm: 115, c: 'Tekan petak. Tambah dua baris di atas.', m() {
  papar(`<table class="sfr"><tr><th>×</th>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<th>${n}</th>`).join('')}</tr><tr><th>50</th>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<td>${50 * n}</td>`).join('')}</tr><tr><th>2</th>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<td style="color:#D62839">${2 * n}</td>`).join('')}</tr><tr><th>52</th>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<td><button type="button" class="sf" data-n="${n}" aria-label="52 darab ${n}">?</button></td>`).join('')}</tr></table>`);
  const b = new Set(); klik('.sf', (k, i) => { if (b.has(i)) return; b.add(i); k.textContent = 52 * (i + 1); k.style.background = '#C9F2C2'; ton(450 + i * 40); cakap(`${50 * (i + 1)} + ${2 * (i + 1)} = ${52 * (i + 1)}`); if (b.size === 9) { papar(`<div class="baris">${H('Anggar: RM70 000 ÷ 50 = RM1 400')}</div>`); siap('Guna sifir ini untuk RM70 213 ÷ 52.'); } });
} },
hBesar: { tj: 'RM70 213 ÷ 52', sp: '3.1.4', hlm: 115, c: 'Rujuk sifir 52. Anggaran tadi RM1 400.', m() { kira({ g: `<table class="jd kcl"><tr>${[1, 2, 3, 4, 5].map(n => `<th>${n}</th>`).join('')}</tr><tr>${[1, 2, 3, 4, 5].map(n => `<td>${52 * n}</td>`).join('')}</tr></table>`, a: S2(`RM70 213 ÷ 52 = ${KT}`), k: [bahagi(RS, 7021300, 52)], j: 'RM1 350.25', c2: 'Hampir RM1 400. Jawapan munasabah!' }); } },
hCuba: { tj: 'Cuba Ini', sp: '3.1.4', hlm: 115, c: 'Isi jawapan dari kiri.', m() { tulis([{ a: 'RM8 464 ÷ 4', k: bahagi(RM, 8464, 4), j: rm(8464 / 4) }, { a: 'Ansuran 12 bulan RM7 020. Sebulan?', k: bahagi(RM, 7020, 12), j: rm(7020 / 12), c: 'Isi dari kiri. 70 ÷ 12 = ?' }, { a: 'RM34 572 ÷ 8', k: bahagi(RS, 3457200, 8), j: rs(3457200 / 8), c: 'Isi dari kiri.' }]); } },
ingat4: { tj: 'Ingat!', sp: '3.1.4', hlm: 114, c: 'Salin dalam buku.', m() { ingat(['<mark>÷ 10</mark> titik gerak 1 tempat ke kiri', '<span>RM29 063 = RM29 063<mark>.00</mark></span>', '<mark>Bina sifir</mark> untuk bahagi dua digit', '<mark>Anggar</mark> supaya jawapan munasabah']); } },
/* 5 operasi bergabung */
gBatik: { tj: 'Modal Kedai Batik', sp: '3.2.1', hlm: 110, c: 'Kira dari kiri ke kanan.', m() { kira({ g: `<div class="baris" style="gap:30px"><div class="brg" style="flex-direction:row">${G.bank(.6)}<span class="hrg">Akaun RM45 180</span></div><div class="brg" style="flex-direction:row">${G.bank(.6)}<span class="hrg">Akaun RM23 596.30</span></div><span class="hrg" style="background:#FFC4D6">Modal RM60 849.70</span></div>`, a: S2(`RM45 180 + RM23 596.30 − RM60 849.70 = ${KT}`), k: [tambah(RS, 4518000, 2359630), tolak(RS, 6877630, 6084970)], j: 'Baki RM7 926.60' }); } },
gCari: { tj: 'Cari Nilai', sp: '3.2.1', hlm: 111, c: '6 + 4 − ? = 2. Berapa?', m() { kira({ a: S2(`RM24 332.60 + RM36 780.90 − ${KT} = RM18 570.45`), k: [tambah(RS, 2433260, 3678090), tolak(RS, 6111350, 1857045)], j: 'RM42 543.05', c2: 'Contoh mudah: 10 − 2 = 8.' }); } },
gKad: { tj: 'Susun Ayat Matematik', sp: '3.2.1', hlm: 111, c: 'Tekan kad. Tekan petak untuk buang.', m() {
  const X = ['RM4 865', 'RM7 000', '+', '−', 'RM2 312', 'RM9 553', '='], isiS = Array(7).fill(-1); let tamat = false;
  papar('<div class="slt sus" style="flex-wrap:nowrap"></div>'); papar(`<div class="baris">${X.map((x, i) => `<button type="button" class="kad kdk" data-i="${i}" style="font-size:36px;min-width:88px">${x}</button>`).join('')}</div>`);
  const lukis = () => { P.querySelector('.sus').innerHTML = isiS.map((i, j) => i < 0 ? `<span class="lb kos" style="min-width:150px">?</span>` : `<button type="button" class="lb slb" data-j="${j}" style="border:0;min-width:150px;font-size:34px${tamat ? ';background:#C9F2C2' : ''}">${X[i]}</button>`).join(''); P.querySelectorAll('.kdk').forEach((b, i) => b.style.visibility = isiS.includes(i) ? 'hidden' : ''); klik('.slb', b => { if (tamat) return; isiS[+b.dataset.j] = -1; ton(400); lukis(); }); };
  const sah = () => { const t = isiS.map(i => X[i]), e = t.indexOf('='); if (e < 1 || e > 5) return false; const n = a => { if (!(a.length % 2)) return NaN; let v = 0; for (let i = 0; i < a.length; i += 2) { const s = a[i].startsWith('RM') ? +a[i].replace(/\D/g, '') : NaN; if (i && !'+−'.includes(a[i - 1])) return NaN; v += i && a[i - 1] === '−' ? -s : s; } return v; }; return n(t.slice(0, e)) === n(t.slice(e + 1)); };
  klik('.kdk', (b, i) => { if (tamat) return; const k = isiS.indexOf(-1); isiS[k] = i; ton(480 + k * 40); lukis(); if (!isiS.includes(-1)) { if (sah()) { tamat = true; lukis(); P.lastElementChild.remove(); papar(H('Kiri dan kanan sama nilai')); siap('Baca ayat matematik ini bersama-sama!'); } else silap('Belum betul. Tekan petak untuk buang.'); } }); lukis();
} },
gKit: { tj: 'Darab, Kemudian Bahagi', sp: '3.2.2', hlm: 116, c: '9 set kit sains. Bayar 2 kali.', m() { kira({ g: brg(G.kit(1.3), '1 set RM780'), a: S2(`9 × RM780 ÷ 2 = ${KT}`), sisi: 1, asing: 1, lbl: ['9 × RM780', 'RM7 020 ÷ 2'], k: [darab(RM, 780, 9), bahagi(RM, 7020, 2)], j: 'Setiap kali RM3 510', c2: 'Semak: 2 × RM3 510 = RM7 020' }); } },
gTablet: { tj: 'Bahagi, Kemudian Darab', sp: '3.2.2', hlm: 116, c: '60 tablet RM54 000. 15 tablet berapa?', m() { kira({ g: G.tablet(.5, '#8FD8F7'), a: S2(`RM54 000 ÷ 60 × 15 = ${KT}`), t: [pangkas(54000, 60, '= RM900 sebuah')], k: [darab2(RM, 900, 15)], j: '15 buah: RM13 500' }); } },
gSiapa: { tj: 'Siapa Betul?', sp: '3.2.2', hlm: 117, c: 'RM20 000 ÷ 5 × 8. Pilih cara betul.', m() {
  papar(`<div class="baris" style="align-items:stretch;gap:30px">${[['Cara Amir', ['RM20 000 ÷ 5 × 8', '= RM4 000 × 8', '= RM32 000'], '#BFD9FF'], ['Cara Mei', ['RM20 000 ÷ 5 × 8', '= RM20 000 ÷ 40', '= RM500'], '#FFC4D6']].map(([n, t, w], i) => `<button type="button" class="kad duel" data-i="${i}"><div class="baris">${G.orang(.8, w === '#BFD9FF' ? '#3C8DDB' : '#D1457A')}<b class="cr" style="background:${w}">${n}</b></div>${t.map(x => `<span>${x}</span>`).join('')}</button>`).join('')}</div>`);
  let t = false; klik('.duel', (b, i) => { if (t) return; if (i) { goyang(b); return silap('Dia darab 5 × 8 dahulu.'); } t = true; b.classList.add('ok'); papar(H('Kira satu per satu dari kiri ke kanan')); siap('Bahagi dahulu, kemudian darab.'); });
} },
gCuba: { tj: 'Cuba Ini', sp: '3.2.1', hlm: 117, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([[S2('RM66 258 − RM907.45 + RM8 138.20 ='), rs(6625800 - 90745 + 813820), ['RM57 212.35', 'RM73 488.75', 'RM75 303.65'], 'Tolak dahulu, kemudian tambah.'], [S2('RM8 138.20 − RM907.45 + RM66 258 ='), rs(813820 - 90745 + 6625800), ['RM57 212.35', 'RM73 488.75', 'RM75 303.65'], 'Adakah sama dengan tadi?'], ['9 × RM4 000 ÷ 2 =', rm(9 * 4000 / 2), ['RM8 000', 'RM18 000', 'RM72 000'], '36 000 ÷ 2'], ['RM7 000 ÷ 4 × 5 =', rm(7000 / 4 * 5), ['RM350', 'RM8 750', 'RM35 000'], 'RM7 000 ÷ 4 = RM1 750']]);
} },
ingat5: { tj: 'Ingat!', sp: '3.2.2', hlm: 110, c: 'Salin dalam buku.', m() { ingat(['Kira satu per satu <mark>dari kiri ke kanan</mark>', '<span>RM20 000 ÷ 5 × 8</span>', '<span>= RM4 000 × 8</span>', '<span>= <mark>RM32 000</mark></span>']); } },
/* 6 urus wang */
uBajet: { tj: 'Bajet Harian', sp: '3.3.1', hlm: 118, c: 'Dapat tolak belanja. Berapa disimpan?', m() {
  const X = [['Isnin', 600, 'nasi lemak, buku tulis', 220], ['Selasa', 400, 'roti canai', 120], ['Rabu', 400, 'sandwic', 150], ['Khamis', 800, 'mi sup, alat tulis', 450], ['Jumaat', 400, 'karipap, derma', 250]], r = s => 'RM' + (s / 100).toFixed(2), j = k => X.reduce((a, x) => a + x[k], 0);
  bukaJad(`<div class="kr"><div style="display:grid;gap:8px;justify-items:center">${brg(G.catur(1.5), 'RM135')}<b style="font-size:28px">Matlamat</b></div><table class="jd rap"><tr><th>Hari</th><th>Dapat</th><th colspan="2">Belanja</th><th>Simpan</th></tr>${X.map(x => `<tr><td>${x[0]}</td><td>${r(x[1])}</td><td>${x[2]}</td><td>${r(x[3])}</td><td>${bk(r(x[1] - x[3]))}</td></tr>`).join('')}<tr><td class="jm">Jumlah</td><td class="jm">${r(j(1))}</td><td class="jm"></td><td class="jm">${r(j(3))}</td><td class="jm">${bk(r(j(1) - j(3)))}</td></tr></table></div>`, [...X.map(x => `${r(x[1])} − ${r(x[3])} = ${r(x[1] - x[3])}`), ''], () => siap('RM14.10 disimpan dalam seminggu!'));
} },
uBulan: { tj: 'Mingguan dan Bulanan', sp: '3.3.2', hlm: 119, c: 'Tekan tanda soal. Kira jumlah simpanan.', m() {
  const r = s => 'RM' + (s / 100).toFixed(2), M = [['Pertama', 2600, 1190], ['Kedua', 2000, 1000], ['Ketiga', 2500, 1050], ['Keempat', 2200, 1000]], S = M.map(m => m[1] - m[2]), jm = S.reduce((a, b) => a + b, 0), B4 = [['Julai', jm], ['Ogos', 4050], ['September', 4185], ['Oktober', 4700]], jb = B4.reduce((a, b) => a + b[1], 0);
  bukaJad(`<div class="kr" style="align-items:flex-start"><table class="jd rap"><tr><th>Minggu (Julai)</th><th>Dapat</th><th>Belanja</th><th>Simpan</th></tr>${M.map((m, i) => `<tr><td>${m[0]}</td><td>${r(m[1])}</td><td>${r(m[2])}</td><td>${r(S[i])}</td></tr>`).join('')}<tr><td class="jm">Jumlah</td><td class="jm">RM93.00</td><td class="jm">RM42.40</td><td class="jm">${bk(r(jm))}</td></tr></table><table class="jd rap"><tr><th>Bulan</th><th>Simpan</th></tr>${B4.map(b => `<tr><td>${b[0]}</td><td>${r(b[1])}</td></tr>`).join('')}<tr><td class="jm">Jumlah</td><td class="jm">${bk(r(jb))}</td></tr></table></div>`, ['RM93.00 − RM42.40 = RM50.60', 'Empat bulan menyimpan!'], () => { papar(`<div class="baris">${G.catur(.75)}${H('RM179.95 lebih daripada RM135. Matlamat tercapai!')}</div>`); siap('Apa matlamat kamu?'); });
} },
uPenting: { tj: 'Mengapa Simpan Rekod?', sp: '3.3.3', hlm: 120, c: 'Fikir dahulu. Kemudian tekan kad.', m() {
  bukaKad([[G.hati(.8), 'Hutang?', 'elak berhutang'], [G.tabung(.75), 'Masa depan?', 'simpan wang untuk masa depan'], [nota(50, .95), 'Belanja?', 'kawal belanja berlebihan'], [G.rumah(.85), 'Keperluan?', 'keperluan didahulukan']].map((k, i) => [`<span style="display:grid;gap:8px;justify-items:center;font-size:30px">${i ? k[0] : G.kad(.9, '#D1457A')}${k[1]}</span>`, `<span style="font-size:27px;color:#B0123F">${k[2]}</span>`]));
  papar(`<div class="baris" style="font-size:28px"><span class="hrg" style="font-size:28px">Cara simpan: tabung</span><span class="hrg" style="font-size:28px">akaun bank</span><span class="hrg" style="font-size:28px">akaun pendidikan</span></div>`);
} },
uKarl: { tj: 'Cukupkah Wangnya?', sp: '3.3.2', hlm: 121, c: 'Kira jumlah dalam jadual.', m() {
  const D = [500, 500, 500, 1000, 500, 500, 1500], L = [200, 300, 200, 500, 200, 200, 500], N = ['karipap dan kek', 'nasi lemak, kertas lukisan', 'tose', 'alat tulis', 'roti canai', 'pau', 'alat mainan'], a = D.reduce((x, y) => x + y), b = L.reduce((x, y) => x + y);
  soalSisi(`<table class="jd kcl"><tr><th>Dapat</th><th colspan="2">Belanja</th></tr>${D.map((d, i) => `<tr><td>${rs(d)}</td><td>${N[i]}</td><td>${rs(L[i])}</td></tr>`).join('')}</table>`, [['Jumlah dapat wang?', rs(a), ['RM35', 'RM50', 'RM60'], 'Tambah lajur pertama.'], ['Jumlah belanja?', rs(b), ['RM19', 'RM21', 'RM29'], 'Tambah lajur akhir.'], ['Baki wang?', rs(a - b), ['RM19', 'RM29', 'RM39'], 'RM50 − RM21'], ['Boleh beli bekas alat tulis RM12?', 'Boleh', ['Boleh', 'Tidak boleh'], 'RM29 lebih daripada RM12.']]);
} },
kPilih: { tj: 'Keperluan & Kehendak', sp: '3.4.2', hlm: 122, c: 'Keperluan dahulu. Kemudian kehendak.', m() {
  belajar([() => papar(`<table class="jd" style="border-spacing:8px"><tr><th style="background:#C9F2C2;font-size:34px">Keperluan</th><th style="background:#FFC4D6;font-size:34px">Kehendak</th></tr><tr><td style="font-size:32px">nasi</td><td style="font-size:32px">nasi beriani</td></tr><tr><td style="font-size:32px">kasut sekolah</td><td style="font-size:32px" id="ut">kasut sukan berjenama</td></tr></table>`), () => { $('#ut').style.background = '#FFE27A'; $('#ut').innerHTML = `<span class="baris">${G.kasut(.7)} kasut sukan RM120</span>`; cakap('Pilih satu kehendak yang utama.'); }, () => papar(`<div class="muncul">${bar([['ada RM60', 1, HJ], ['perlu RM60', 1, '#fff']], null, [], 700)}</div>`), () => { papar(H('RM60 ÷ 2 bulan = simpan RM30 sebulan')); cakap('Cari wang: jual kuih, cuci kereta, jual barang terpakai.'); }]);
} },
kKesan: { tj: 'Kesan Keputusan', sp: '3.4.1', hlm: 122, c: 'Tekan keputusan. Wang naik atau turun?', m() {
  const X = [['Upah jual kuih', 8], ['Beli alat tulis', -15], ['Upah cuci kereta', 40], ['Jual barang terpakai', 50], ['Derma tabung', -5]]; let j = 60, n = 0;
  papar(`<div class="baris">${G.kasut(.9)}<div style="font-size:32px">Kasut sukan RM120</div></div>`); papar(`<div class="hrk"><i style="width:40%"></i><u style="left:80%"></u><b>RM60</b></div>`); papar(`<div class="baris" style="gap:12px">${X.map(([t, v]) => `<button type="button" class="kad kata kp" data-v="${v}" style="width:226px;height:112px;padding:8px;font-size:26px">${t}<br><span style="color:${v > 0 ? '#1F7A3A' : '#C4006E'}">${v > 0 ? '+' : '−'} RM${Math.abs(v)}</span></button>`).join('')}</div>`);
  klik('.kp', b => { if (b.dataset.k) return; b.dataset.k = 1; const v = +b.dataset.v; j += v; b.classList.add('pilih'); P.querySelector('.hrk i').style.width = j / 150 * 100 + '%'; P.querySelector('.hrk b').textContent = rm(j); if (v > 0) ton(523, 659); else ton(330, 262); cakap(v > 0 ? 'Wang bertambah. Matlamat makin dekat!' : 'Wang berkurang. Berapa tinggal?'); if (++n === 5) { P.lastElementChild.remove(); papar(H('RM138 cukup untuk kasut RM120. Baki RM18.')); siap('Keputusan yang bijak!'); } });
} },
kLee: { tj: 'Lengkapkan Rekod', sp: '3.4.3', hlm: 123, c: 'Yuran jambori RM90. Isi bakinya.', m() {
  const X = [['01.08', 'wang tabung', 60, 0], ['10.08', 'pak cik beri', 5, 0], ['20.08', 'beli buku nota', 0, 6], ['22.08', 'jual penanda buku', 17, 0], ['23.08', 'derma jogaton', 0, 3], ['25.08', 'jual surat khabar lama', 8, 0], ['31.08', 'menang cabutan bertuah', 20, 0]]; let n = 1; const bk2 = [60]; X.slice(1).forEach(x => bk2.push(bk2.at(-1) + x[2] - x[3]));
  papar(`<div class="kr"><table class="jd kcl"><tr><th>Tarikh</th><th>Perkara</th><th>Dapat</th><th>Belanja</th><th>Baki</th></tr>${X.map((x, i) => `<tr><td>${x[0]}</td><td>${x[1]}</td><td>${rm(x[2])}</td><td>${rm(x[3])}</td><td class="bki" style="min-width:104px">${i ? '' : 'RM60'}</td></tr>`).join('')}</table><div class="sn" style="width:270px"></div></div>`);
  const T = P.querySelectorAll('.bki'), S = P.querySelector('.sn'), tanya = () => { T[n].style.background = '#FFE27A'; T[n].textContent = '?'; const v = bk2[n], d = Math.max(X[n][2], X[n][3]), p = [...new Set([v, bk2[n - 1], X[n][2] ? bk2[n - 1] - d : bk2[n - 1] + d])].sort((a, b) => a - b); S.innerHTML = p.map(x => `<button type="button" class="kad" data-v="${rm(x)}" style="font-size:36px">${rm(x)}</button>`).join('');
    S.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (b.dataset.v !== rm(v)) { goyang(b); return silap(X[n][2] ? 'Dapat wang: tambah.' : 'Belanja: tolak.'); } T[n].textContent = rm(v); T[n].style.background = '#C9F2C2'; if (++n < X.length) { betul(); tanya(); } else { S.innerHTML = H('RM101 lebih daripada RM90. Cukup!'); siap('Lee boleh menyertai jambori!'); } }); };
  tanya();
} },
ingat6: { tj: 'Ingat!', sp: '3.3.3', hlm: 120, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Simpan</mark> = dapat − belanja</span>', '<mark>Rekod</mark> kawal belanja, elak berhutang', '<mark>Keperluan</mark> didahulukan', 'Buat <mark>bajet</mark> harian, mingguan, bulanan']); } },
/* 7 mata wang dan instrumen */
mNegara: { tj: 'Mata Wang Dunia', sp: '3.5.1', hlm: 124, c: 'Teka dahulu. Kemudian tekan negara.', m() {
  const b = new Set(); papar(`<div class="ngr">${KADAR.map(([n]) => `<button type="button" class="kad ng">${n}</button>`).join('')}</div>`);
  klik('.ng', (k, i) => { if (b.has(i)) return; b.add(i); k.classList.add('pilih'); k.style.scale = 1; k.insertAdjacentHTML('beforeend', `<small class="muncul">${KADAR[i][1]}</small>`); ton(440 + i * 30); cakap(`Mata wang ${KADAR[i][0]} ialah ${KADAR[i][1]}.`); if (b.size === 12) siap('Tiga negara guna dolar. Yang mana?'); });
} },
mNilai: { tj: 'Nilai RM1', sp: '3.5.2', hlm: 125, c: 'Tekan negara. RM1 jadi berapa?', m() {
  const b = new Set(); papar(`<div class="baris">${nota(1, 1.4)}<span class="tmb">=</span><div class="hasil nl" style="min-width:460px;font-size:42px">?</div></div>`); papar(`<div class="ngr" style="gap:8px">${KADAR.map(([n]) => `<button type="button" class="kad kd" style="height:64px">${n}</button>`).join('')}</div>`); papar('<div style="font-size:22px">Kadar buku teks pada 1.10.2019. Kadar sentiasa berubah.</div>');
  klik('.kd', (k, i) => { P.querySelectorAll('.kd').forEach(x => x.classList.remove('pilih')); k.classList.add('pilih'); P.querySelector('.nl').textContent = `${KADAR[i][2]} ${KADAR[i][1]}`; ton(450 + i * 30); cakap(`${KADAR[i][0]}: RM1 = ${KADAR[i][2]} ${KADAR[i][1]}.`); b.add(i); if (b.size === 5) siap(`RM1 = ${KADAR[i][2]} ${KADAR[i][1]}. Cuba negara lain!`); });
} },
mCuba: { tj: 'Cuba Ini', sp: '3.5.2', hlm: 125, c: 'Rujuk jadual.', m() {
  const j = n => KADAR.find(k => k[0] === n), q = (n, p) => [`${n}: RM1 = ?`, `${j(n)[2]} ${j(n)[1]}`, p.map(x => `${j(x)[2]} ${j(x)[1]}`), `Cari ${n} dalam jadual.`], w = ['Mata wang Korea Selatan?', 'won', ['won', 'yen', 'taka'], 'Lihat jadual.'];
  soalSisi(`<div style="display:grid;gap:6px;justify-items:center"><div class="baris" style="gap:10px;flex-wrap:nowrap">${[KADAR.slice(0, 6), KADAR.slice(6)].map(K => `<table class="jd kcl"><tr><th>Negara</th><th>RM1</th></tr>${K.map(k => `<tr><td>${k[0]}</td><td>${k[2]} ${k[1]}</td></tr>`).join('')}</table>`).join('')}</div><span style="font-size:22px">Kadar pada 1.10.2019</span></div>`, [['Mata wang Great Britain?', 'paun sterling', ['paun sterling', 'dolar', 'riyal'], 'Lihat jadual.'], w, q('China', ['China', 'Rusia', 'Jepun']), q('Jepun', ['Bangladesh', 'Jepun', 'India']), q('Australia', ['Amerika Syarikat', 'Kanada', 'Australia'])]); P.querySelector('.ss').style.gap = '16px'; P.querySelector('.sn').style.width = '360px'; P.querySelectorAll('.jd').forEach(t => t.classList.add('spt'));
} },
iAlat: { tj: 'Instrumen Pembayaran', sp: '3.6.1', hlm: 126, c: 'Tekan setiap satu. Bagaimana ia digunakan?', m() {
  const b = new Set(); papar(`<div class="alt">${ALAT.map(a => `<button type="button" class="kad al">${a[1]}${a[0]}</button>`).join('')}</div>`); const h = papar(`<div class="hasil" style="width:1100px;min-height:62px;font-size:30px">Ada 8 cara membayar</div>`);
  klik('.al', (k, i) => { P.querySelectorAll('.al').forEach(x => x.classList.remove('pilih')); k.classList.add('pilih'); k.style.scale = 1; b.add(i); h.textContent = ALAT[i][2]; ton(440 + i * 40); cakap(`${ALAT[i][0][0].toUpperCase() + ALAT[i][0].slice(1)}. Siapa pernah lihat?`); if (b.size === 8) siap('Sebut semua lapan sekali lagi!'); });
} },
iTeka: { tj: 'Teka Instrumen', sp: '3.6.2', hlm: 127, c: 'Dengar petunjuk. Kemudian pilih.', m() {
  const g = n => ALAT.find(a => a[0] === n)[2], q = (n, p, t) => [`<span style="font-size:38px">${g(n)}</span>`, n, p, t];
  soal([q('tunai', ['tunai', 'cek', 'wang pos'], 'Wang kertas dan syiling.'), q('kad kredit', ['kad debit', 'kad kredit', 'kad prabayar'], 'Bayar kemudian.'), q('kad debit', ['kad debit', 'kad kredit', 'kad prabayar'], 'Dari akaun simpanan.'), q('e-dompet', ['cek', 'e-dompet', 'wang pos'], 'Dalam telefon.'), q('wang pos', ['cek', 'tunai', 'wang pos'], 'Pejabat pos.')]);
} },
iCuba: { tj: 'Bayar Guna Apa?', sp: '3.6.2', hlm: 127, c: 'Jawab dahulu. Kemudian tekan kad.', m() {
  bukaKad([['isi minyak petrol', 'tunai, kad debit, kad kredit'], ['beli ikan di pasar borong', 'tunai'], ['bayar bil telefon', 'perbankan Internet, e-dompet'], ['bayar tol di lebuh raya', 'kad prabayar']].map(([a, b]) => [`<span style="font-size:31px">${a}</span>`, `<span style="font-size:27px;color:#B0123F">${b}</span>`])); papar('<div style="font-size:26px">Contoh sahaja. Jawapan lain juga boleh.</div>');
} },
ingat7: { tj: 'Ingat!', sp: '3.5.1', hlm: 125, c: 'Salin dalam buku.', m() { ingat(['<mark>dolar</mark> Amerika Syarikat, Kanada, Australia', '<span>Jepun <mark>yen</mark></span> <span>China <mark>renminbi</mark></span> <span>India <mark>rupee</mark></span>', '<mark>Kad debit</mark> guna wang dalam akaun', '<mark>Kad kredit</mark> belanja dahulu, bayar kemudian']); } },
/* 8 selesaikan masalah */
sKedai: { tj: 'Peralatan Komputer', sp: '3.7.1', hlm: 128, c: 'Fahami soalan. Cari jumlah harga.', m() { kira({ g: G.riba(.6) + bar([['RM12 425.20', 30, AS], ['RM19 899', 30, BI], ['RM28 170', 32, HJ]], ['?', 0, 3], [], 540, 26), a: 'RM12 425.20 + RM19 899<br>+ RM28 170 = ' + KT, k: [tambah(RS, 1242520, 1989900, 2817000)], j: 'Jumlah RM60 494.20', c2: 'Semak: tolak RM28 170, tolak RM19 899.' }); } },
sAkaun: { tj: 'Baki Akaun', sp: '3.7.1', hlm: 129, c: 'Wang keluar tolak. Wang masuk tambah.', m() { kira({ g: `<table class="jd kcl"><tr><th>Simpanan</th><th>Yuran anak</th><th>Cek</th></tr><tr><td>masuk RM85 600.40</td><td style="background:#FFC4D6">keluar RM27 000</td><td>masuk RM33 565</td></tr></table>`, a: S2(`RM85 600.40 − RM27 000 + RM33 565 = ${KT}`), k: [tolak(RS, 8560040, 2700000), tambah(RS, 5860040, 3356500)], j: 'Baki RM92 165.40' }); } },
sKamera: { tj: 'Pasang Kamera', sp: '3.7.1', hlm: 130, c: 'Sebuah kedai RM2 750. 8 buah kedai?', m() { kira({ g: `<div class="baris">${G.cctv(.8)}${bar(Array.from({ length: 8 }, () => ['2 750', 1, UN]), null, [['?', 0, 8]], 760)}</div>`, tegak: 1, a: S2(`8 × RM2 750 = ${KT}`), k: [darab(RM, 2750, 8)], j: '8 kedai: RM22 000', c2: 'Semak: RM22 000 ÷ 8 = RM2 750' }); } },
sTabung: { tj: 'Rumah Kebajikan', sp: '3.7.1', hlm: 130, c: 'RM3 500 sebulan, setahun, 7 buah rumah.', m() { kira({ g: G.rumah(1.1), a: S2(`12 × RM3 500 ÷ 7 = ${KT}`), t: ['<span style="font-size:30px">1 tahun = 12 bulan</span>'], sisi: 1, asing: 1, lbl: ['12 × RM3 500', 'RM42 000 ÷ 7'], k: [darab2(RM, 3500, 12), bahagi(RM, 42000, 7)], j: 'Sebuah RM6 000' }); } },
sAnsuran: { tj: 'Bayaran Ansuran', sp: '3.7.1', hlm: 131, c: 'Berapa dibayar sehingga Jun?', m() {
  belajar([() => papar(bar([['April', 1, UN], ['Mei', 1, UN], ['Jun', 1, UN], ['Julai', 1, '#fff'], ['Ogos', 1, '#fff']], ['RM75 000', 0, 5], [['sudah dibayar', 0, 3], ['baki', 3, 5]])), () => { papar(`<div class="baris muncul an">${pangkas(75000, 5, '= RM15 000', .7)}</div>`); cakap('Sekali bayar: RM75 000 ÷ 5.'); }, () => { P.querySelector('.an').insertAdjacentHTML('beforeend', `<div class="ayt muncul">3 × RM15 000 = <mark>RM45 000</mark></div>`); cakap('Tiga kali bayar: April, Mei, Jun.'); }, () => { papar(H('Baki: RM75 000 − RM45 000 = RM30 000')); cakap('Semak: 2 × RM15 000 = RM30 000'); }]);
} },
sCuba: { tj: 'Cuba Ini', sp: '3.7.1', hlm: 132, c: 'Kira dahulu. Kemudian pilih.', m() {
  const q = (t, j, p, x) => [`<span style="font-size:38px">${t}</span>`, j, p, x];
  soal([q('Akaun RM34 807.12. Keluar RM20 000. Masuk RM13 047.80. Baki?', rs(3480712 - 2000000 + 1304780), ['RM1 759.32', 'RM27 854.92', 'RM67 854.92'], 'Tolak dahulu, kemudian tambah.'), q('Sebuah motosikal RM6 506.98. Harga 9 buah?', rs(650698 * 9), ['RM54 562.82', 'RM58 562.82', 'RM65 069.80'], '9 × RM6 506.98'), q('Gaji setahun RM85 675.80. Gaji sebulan?', rs(8567580 / 12), ['RM7 139.65', 'RM8 567.58', 'RM17 135.16'], 'Setahun 12 bulan.')]);
} },
sCuba2: { tj: 'Cuba Ini', sp: '3.7.1', hlm: 132, c: 'Bahagi dahulu, kemudian darab.', m() {
  const q = (t, j, p, x) => [`<span style="font-size:38px">${t}</span>`, j, p, x];
  soal([q('RM87 750 untuk 13 buah sekolah. 3 buah sekolah dapat?', rm(87750 / 13 * 3), ['RM6 750', 'RM20 250', 'RM29 250'], 'RM87 750 ÷ 13 = RM6 750'), q('Sewa sebulan RM15 600, dikongsi 3 rakan. Setiap orang dalam 6 bulan?', rm(15600 / 3 * 6), ['RM5 200', 'RM31 200', 'RM93 600'], 'RM15 600 ÷ 3 = RM5 200'), q('RM61 250 untuk 25 ahli. Ah Sim dan 7 rakannya dapat?', rm(61250 / 25 * 8), ['RM2 450', 'RM17 150', 'RM19 600'], 'Ah Sim dan 7 rakan = 8 orang.')]);
} },
ingat8: { tj: 'Ingat!', sp: '3.7.1', hlm: 128, c: 'Salin dalam buku.', m() { ingat(['<mark>Fahami soalan</mark> gariskan maklumat penting', '<mark>Fikir cara</mark> lukis rajah atau jadual', '<mark>Selesaikan</mark> tulis ayat matematik', '<mark>Semak</mark> jawapan munasabah?']); } }
};
const KADAR = [['Amerika Syarikat', 'dolar', '0.238'], ['Kanada', 'dolar', '0.317'], ['Perancis', 'euro', '0.219'], ['Rusia', 'ruble', '15.539'], ['Korea Selatan', 'won', '286.51'], ['Arab Saudi', 'riyal', '0.895'], ['Great Britain', 'paun sterling', '0.194'], ['China', 'renminbi', '1.705'], ['Jepun', 'yen', '25.823'], ['Bangladesh', 'taka', '20.148'], ['India', 'rupee', '16.963'], ['Australia', 'dolar', '0.356']];
const ALAT = [['tunai', nota(10, .8), 'Bayar terus dengan wang kertas dan duit syiling'], ['kad debit', G.kad(.8, '#3C6FD0'), 'Bayar melalui akaun simpanan menggunakan kad'], ['kad kredit', G.kad(.8, '#C98A00', '<circle cx="90" cy="20" r="9" fill="#fff" opacity=".8"/>'), 'Belanja dahulu, bayar kemudian kepada bank'], ['perbankan Internet', G.wifi(.7), 'Bayar melalui akaun dalam talian menggunakan Internet'], ['kad prabayar', G.kad(.8, '#2FA79B', '<path d="M88 14v20M78 24h20" stroke="#fff" stroke-width="6"/>'), 'Guna wang sedia ada, boleh isi semula'], ['e-dompet', G.fon(.75), 'Bayar tanpa tunai dengan aplikasi dalam peranti'], ['cek', G.cek(.85), 'Perintah bertulis kepada bank supaya membayar'], ['wang pos', G.pos(.85), 'Ganti wang tunai, dikeluarkan oleh pejabat pos']];
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Tambah Wang', w: '#8FD8F7', i: 'RM +', s: ['tPakej', 'tIbu', 'tAnggar', 'tBapa', 'tCari', 'tTiga', 'tCuba', 'ingat1'] },
  { nama: 'Tolak Wang', w: '#FFC4D6', i: 'RM −', s: ['lKereta', 'lAmal', 'lCari', 'lAkal', 'lHuruf', 'lCuba', 'lCuba2', 'ingat2'] },
  { nama: 'Darab Wang', w: '#BFE8A8', i: 'RM ×', s: ['dLima', 'dDua', 'dKekisi', 'dTitik', 'dSen', 'dPantas', 'dCuba', 'ingat3'] },
  { nama: 'Bahagi Wang', w: '#FFD98A', i: 'RM ÷', s: ['hBasikal', 'hTitik', 'hPuluh', 'hSen', 'hSifir', 'hBesar', 'hCuba', 'ingat4'] },
  { nama: 'Operasi Bergabung Wang', w: '#BFD9FF', i: '+ − × ÷', s: ['gBatik', 'gCari', 'gKad', 'gKit', 'gTablet', 'gSiapa', 'gCuba', 'ingat5'] },
  { nama: 'Bijak Urus Wang', w: '#E3CCFF', i: G.tabung(.8), s: ['uBajet', 'uBulan', 'uPenting', 'uKarl', 'kPilih', 'kKesan', 'kLee', 'ingat6'] },
  { nama: 'Mata Wang dan Cara Bayar', w: '#A9E4E8', i: G.kad(.8), s: ['mNegara', 'mNilai', 'mCuba', 'iAlat', 'iTeka', 'iCuba', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['sKedai', 'sAkaun', 'sKamera', 'sTabung', 'sAnsuran', 'sCuba', 'sCuba2', 'ingat8'] }
];
mulaNota();
