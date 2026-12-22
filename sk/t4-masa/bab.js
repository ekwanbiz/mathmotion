'use strict';
/* Tahun 4 · Bab 4: Masa dan Waktu. Buku teks hlm 139–170.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 4 · Bab 4', tajuk: 'Masa dan Waktu' };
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
    let at = A[k]; const bw = B[k], g1 = kum(k, at), mula = [], utuh = U.r && !U.rm && U.r < 1000; // jam, hari, minggu, bulan: tolak nombor penuh dalam setiap lajur, ikut buku
    if (k === 0 && hutang && utuh) { const b = String(at - 1).split('').reverse(); g1.D.forEach((x, p) => { g1.ganti(p, +(b[p] || 0), hutang); if (b[p] === undefined) hutang.at(-1).t = ''; }); at -= 1; }
    else if (k === 0 && hutang) String(at - 1).padStart(pj(at), '0').split('').reverse().map(Number).forEach((x, p) => { if (g1.D[p] !== x) { g1.ganti(p, x, hutang); if (!x && p && at - 1 < 10 ** p) hutang.at(-1).t = ''; } }), at -= 1;
    let blok = utuh;
    if (k === 1 && at < bw) { // pinjam satu unit besar
      hutang = []; const N = at + U.r; blok = U.r !== 1000;
      if (U.rm) { while (g1.D.length < 2) { g1.D.push(0); g1.lap.push(0); } if (U.rm && !at) { g1.lap[1] = g1.lap[0] = 1; maks = Math.max(maks, 1); mula.push({ k, p: .5, l: 1, t: 100, c: 1, dua: 1 }); } else { g1.ganti(1, Math.floor(N / 10), mula); if (g1.D[0] !== N % 10) g1.ganti(0, N % 10, mula); } }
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
const letak = (o, w) => `<div class="kr${(o.tegak || w.length > 1 && !o.sisi) ? ' tegak' : ''}"><div class="kk">${o.g || ''}<div class="ayt">${o.a}</div>${(o.t || []).map(h => `<div class="ayt lgkh tutupL">${h}</div>`).join('')}${(o.tegak || w.length > 1 && !o.sisi) ? '' : `<div class="jw tutupL">${H(rapat(o.j))}</div>`}</div><div class="pks">${w.map((x, i) => (i && !o.asing && !(o.putus === i) ? AP : '') + `<div class="pk">${o.lbl ? `<b class="cr">${o.lbl[i]}</b>` : ''}${x.svg}</div>`).join('')}${(o.tegak || w.length > 1 && !o.sisi) ? `<div class="jw tutupL">${H(rapat(o.j))}</div>` : ''}</div></div>`;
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
// bar: X [[label, lebar nisbah, warna]]; atas/bawah: anotasi [teks, dari, hingga] ikut indeks bahagian
function bar(X, atas, bawah = [], W = 900, fz = 28) {
  const jl = X.reduce((a, x) => a + x[1], 0), px = [20]; X.forEach(x => px.push(px.at(-1) + x[1] / jl * W)); const y = atas ? 62 : 8;
  const kur = ([t, a, b], yy, bwh) => { const p = px[a] + 3, q = px[b] - 3; return `<path d="M${p} ${yy}H${q}M${p + 10} ${yy - 7}l-10 7 10 7M${q - 10} ${yy - 7}l10 7-10 7" stroke="#E0303F" stroke-width="4" fill="none"/>` + teks((p + q) / 2, bwh ? yy + 34 : yy - 12, t, 30); };
  const h = y + 66 + (bawah.length ? 58 : 6);
  return `<svg class="gb" width="${W + 40}" height="${h}" viewBox="0 0 ${W + 40} ${h}" role="img" aria-label="Rajah bar">${X.map((x, i) => `<rect x="${px[i]}" y="${y}" width="${px[i + 1] - px[i]}" height="62" fill="${x[2]}" stroke="${DK}" stroke-width="4"/>` + teks((px[i] + px[i + 1]) / 2, y + 41, x[0], fz)).join('')}${atas ? kur(atas, 44) : ''}${bawah.map(b => kur(b, y + 82, 1)).join('')}</svg>`;
}
const jm = (j, m) => j * 60 + m;
/* ---------- muka jam dan jam digital ---------- */
function muka(h, m, s = null, z = 260, k = '#8E5BD0') {
  const p = (a, r) => [140 + r * Math.sin(a * Math.PI / 180), 140 - r * Math.cos(a * Math.PI / 180)].map(x => x.toFixed(1)).join(' ');
  return `<svg class="gb mj" width="${z}" height="${z}" viewBox="0 0 280 280" role="img" aria-label="Jam menunjukkan ${h % 12 || 12}:${String(m).padStart(2, '0')}"><circle cx="140" cy="140" r="132" fill="#fff" stroke="${k}" stroke-width="14"/>${Array.from({ length: 60 }, (_, i) => `<path d="M${p(i * 6, i % 5 ? 117 : 111)}L${p(i * 6, 122)}" stroke="${DK}" stroke-width="${i % 5 ? 2 : 5}"/>`).join('')}${Array.from({ length: 12 }, (_, i) => { if (z < 200 && (i + 1) % 3) return ''; const [x, y] = p((i + 1) * 30, 95).split(' '); return z < 200 ? teks(x, +y + 13, i + 1, 38) : teks(x, +y + 9, i + 1, 27); }).join('')}<path d="M140 140L${p(((h % 12) + m / 60) * 30, 50)}" stroke="#E0303F" stroke-width="12" stroke-linecap="round"/><path d="M140 140L${p((m + (s || 0) / 60) * 6, 76)}" stroke="${DK}" stroke-width="8" stroke-linecap="round"/>${s === null ? '' : `<path d="M${p(s * 6 + 180, 22)}L${p(s * 6, 104)}" stroke="#2B9A3F" stroke-width="4" stroke-linecap="round"/>`}<circle cx="140" cy="140" r="9" fill="${DK}"/></svg>`;
}
const digital = (h, m, s) => `<span class="dgt">${h}:${String(m).padStart(2, '0')}${s === undefined ? '' : `<small>${String(s).padStart(2, '0')}</small>`}</span>`;
const G = {
  kapal: s => gb(130, 80, '<path d="M8 44q30-14 74-14 30 0 40 12-10 12-40 12-44 0-74-10z" fill="#fff" stroke="#8895AE" stroke-width="3"/><path d="M50 34 34 6h14l28 26zM50 50 34 76h14l28-26z" fill="#3C8DDB"/><path d="M10 42 4 20h12l12 18z" fill="#E0303F"/>', s),
  orang: (s, w = '#3C8DDB') => gb(80, 100, `<circle cx="40" cy="26" r="21" fill="#E9B98A"/><path d="M19 24q2-22 21-22t21 22q-10-9-21-9t-21 9z" fill="#3A2A20"/><circle cx="33" cy="28" r="2.8" fill="#23304A"/><circle cx="47" cy="28" r="2.8" fill="#23304A"/><path d="M33 36q7 6 14 0" stroke="#23304A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 98q0-46 30-46t30 46z" fill="${w}"/>`, s),
  tren: s => gb(200, 96, '<path d="M4 84V28q0-14 16-14h118q34 0 54 46v24z" fill="#3C8DDB"/><path d="M4 62h187l3 12H4z" fill="#FFC21A"/><path d="M20 28h26v22H20zM56 28h26v22H56zM92 28h26v22H92z" fill="#E4F5FF"/><path d="M130 28h12q18 0 30 22h-42z" fill="#23304A"/><g fill="#23304A"><circle cx="36" cy="86" r="9"/><circle cx="64" cy="86" r="9"/><circle cx="130" cy="86" r="9"/><circle cx="158" cy="86" r="9"/></g>', s),
  reban: (s, w) => gb(120, 92, `<path d="M60 4 6 38h108z" fill="${w}"/><path d="M14 38h92v50H14z" fill="#E6B67E"/><path d="M62 46h36v42H62zM68 46v42M80 46v42M92 46v42M62 60h36M62 74h36" fill="#FFF6E3" stroke="#8A5A2B" stroke-width="3"/><path d="M22 88q-2-22 14-22 2-8 8-6 6 2 4 8 6 4 2 12l-4 8z" fill="#fff" stroke="#8A5A2B" stroke-width="2"/><path d="M40 60l2-7 4 4 4-3 0 7z" fill="#E0303F"/><circle cx="43" cy="67" r="2" fill="#23304A"/><path d="M50 68l8 2-8 3z" fill="#F0902A"/>`, s),
  baju: s => gb(100, 90, '<path d="M30 6 4 24l12 20 10-6v46h48V38l10 6 12-20L70 6q-20 16-40 0z" fill="#A46BD6"/><path d="M50 18v60" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>', s),
  khemah: s => gb(130, 86, '<path d="M65 6 8 80h114z" fill="#F0902A"/><path d="M65 6 44 80h42z" fill="#8A3F00"/><path d="M65 6 60 80H44z" fill="#FFC21A"/><path d="M4 80h122" stroke="#2F8A22" stroke-width="7" stroke-linecap="round"/>', s),
  sasar: s => gb(130, 110, '<circle cx="66" cy="52" r="48" fill="#fff" stroke="#23304A" stroke-width="4"/><circle cx="66" cy="52" r="36" fill="#3C8DDB"/><circle cx="66" cy="52" r="24" fill="#E0303F"/><circle cx="66" cy="52" r="12" fill="#FFC21A"/><path d="M66 52 120 14" stroke="#5A3414" stroke-width="5"/><path d="M112 6l16-2-4 16z" fill="#3FA84A"/><path d="M36 92 28 108M96 92l8 16" stroke="#8A5A2B" stroke-width="7"/>', s),
  jeti: s => gb(130, 92, '<path d="M4 72q12-8 24 0t24 0 24 0 24 0 24 0v18H4z" fill="#3FA7F5"/><path d="M10 52h110v10H10z" fill="#C98A4B"/><path d="M24 62v20M64 62v20M106 62v20" stroke="#8A5A2B" stroke-width="7"/><path d="M34 28h40v24H34z" fill="#FFE9B8"/><path d="M28 28 54 8l26 20z" fill="#E0485A"/>', s),
  pulau: s => gb(130, 92, '<path d="M4 74q12-8 24 0t24 0 24 0 24 0 24 0v16H4z" fill="#3FA7F5"/><path d="M16 74q46-34 98 0z" fill="#FFD98A"/><path d="M66 62Q62 36 72 20" stroke="#8A5A2B" stroke-width="7" fill="none"/><path d="M72 20Q50 8 40 26q18-8 32-6Q70 0 92 4 80 10 72 20q22-4 30 14-14-12-30-14z" fill="#3FA84A"/><circle cx="112" cy="16" r="11" fill="#FFC21A"/>', s),
};
/* ---------- unit masa ---------- */
const HJ = { u: ['hari', 'jam'], r: 24, w: 2 }, WH = { u: ['minggu', 'hari'], r: 7, w: 2 }, TB = { u: ['tahun', 'bulan'], r: 12, w: 2 }, DT = { u: ['dekad', 'tahun'], r: 10, w: 2 }, AT = { u: ['abad', 'tahun'], r: 100, w: 3 }, JM = { u: ['jam', 'minit'], r: 60, w: 2 };
const un = u => ({ u: [u] }), v2 = (U, a, b = 0) => a * U.r + b, S1 = (v, U) => pecah(v, U).map((n, i) => n ? `${f(n)} ${U.u[i]}` : '').filter(Boolean).join(' ');
// tukar unit dengan bahagi: hasil bahagi unit besar, baki unit kecil
function tukarB(v, k, besar, kecil) {
  const p = besar.length > kecil.length ? besar : kecil, o = bahagi(un(p), v, k), re = new RegExp(`>${p}</text>`); let n = 0;
  o.svg = o.svg.replace(new RegExp(`>${p}</text>`, 'g'), () => `>${n++ ? besar : kecil}</text>`);
  const b = v % k; if (b) { const g = petak(un(p), pj(v), 0, pj(k) * 24 + 34), m = o.svg.match(/data-h="(\d+)/), y = +m[1] - 14; o.svg = o.svg.replace(/<\/g><\/svg>$/, teks(g.ux[0], y, kecil, 30, '#4C5A75', 'start') + '</g></svg>'); }
  o.semak = `Semak: ${Math.floor(v / k)} × ${k}${b ? ` + ${b}` : ''} = ?`; return o;
}
const tip = (a, b, n) => `<svg class="gb" width="360" height="170" viewBox="-15 0 360 170" role="img" aria-label="${a} ke ${b} darab ${n}, ${b} ke ${a} bahagi ${n}"><rect x="-12" y="3" width="354" height="164" rx="24" fill="#fff"/>${teks(66, 95, a, 32)}${teks(264, 95, b, 32)}<path d="M84 66Q165 18 246 66M246 104Q165 152 84 104" fill="none" stroke="#1668B8" stroke-width="5"/><path d="M252 66l-17-3 9-13zM78 104l17 3-9 13z" fill="#1668B8"/>${teks(165, 32, '× ' + n, 32, MR)}${teks(165, 160, '÷ ' + n, 32, MR)}</svg>`;
/* ---------- waktu ---------- */
const d2 = n => String(n).padStart(2, '0'), k24 = (h, m) => `Jam ${d2(h)}${d2(m)}`, k12 = (h, m) => h === 0 && !m ? '12:00 tengah malam' : h === 12 && !m ? '12:00 tengah hari' : `${h % 12 || 12}:${d2(m)} ${h < 12 ? 'a.m.' : 'p.m.'}`;
const SA = ['sifar', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan'], sebut24 = (h, m) => 'jam ' + (h < 10 ? (h ? 'sifar ' + SA[h] : 'sifar') : kataTeks(h)) + (m ? ' ' + (m < 10 ? 'sifar ' + SA[m] : kataTeks(m)) : '');
// garis masa ikut skala. T: [[minit, label, bawah?]], L: [[dari, ke, teks]], k: bilangan lompatan
function garisMasa(T, L, k, W = 1000) {
  const a = T[0][0], b = T.at(-1)[0], X = v => 70 + (v - a) / (b - a) * (W - 140);
  return `<svg class="gb" width="${W}" height="176" viewBox="0 0 ${W} 176" role="img" aria-label="Garis masa">${grs(20, 82, W - 20, 82)}${T.map(([v, t, bw]) => grs(X(v), 70, X(v), 94) + teks(X(v), bw ? 126 : 52, t, 25)).join('')}${L.slice(0, k).map(([p, q, t]) => { const x1 = X(p) + 2, x2 = X(q) - 2, m = (x1 + x2) / 2; return `<g class="muncul"><path d="M${x1} 100v10q0 12 12 12H${Math.max(x1 + 12, x2 - 12)}q12 0 12-12v-10" fill="none" stroke="#E0303F" stroke-width="5"/>${teks(Math.max(m, 66), 156, t, 28, '#C9202F')}</g>`; }).join('')}</svg>`;
}
// muka jam dengan kawasan berlorek dari minit a hingga b
const mukaLorek = (h, m, a, b, z) => { const p = t => [140 + 122 * Math.sin(t * Math.PI / 30), 140 - 122 * Math.cos(t * Math.PI / 30)].map(x => x.toFixed(1)).join(' '); return muka(h, m, null, z).replace('stroke-width="14"/>', `stroke-width="14"/>${b > a ? `<path d="M140 140L${p(a)}A122 122 0 ${b - a > 30 ? 1 : 0} 1 ${p(b)}z" fill="#FFE27A"/>` : ''}`); };
const kalendar = (th, b, tekan) => { const m = new Date(th, b, 1).getDay(), n = new Date(th, b + 1, 0).getDate(); return `<div class="kal"><b>${['Januari', 'Februari', 'Mac'][b]} ${th}</b><div>${['Aha', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'].map(h => `<i>${h}</i>`).join('')}${'<span></span>'.repeat(m)}${Array.from({ length: n }, (_, i) => `<span data-t="${i + 1}">${i + 1}</span>`).join('')}</div></div>`; };
/* ---------- aktiviti: padan kiri dengan kanan ---------- */
function padan(N) {
  let a = null, j = 0;
  papar(`<div class="pdn">${N.map(([n], i) => `<button type="button" class="kad kata a" data-n="${i}">${n}</button>`).join('')}</div>`); papar(`<div class="pdn">${kocok(N.map((x, i) => [x[1], i])).map(([w, i]) => `<button type="button" class="kad kata b" data-n="${i}">${w}</button>`).join('')}</div>`);
  klik('.a', b => { P.querySelectorAll('.a').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); });
  klik('.b', b => { if (!a) return cakap('Pilih kad atas dahulu.'); if (a.dataset.n !== b.dataset.n) { goyang(b); return silap(N[+a.dataset.n][2]); } [a, b].forEach(x => { x.classList.remove('pilih'); x.classList.add('ok'); x.disabled = true; }); a.innerHTML += `<br><span style="color:#B0123F">= ${b.textContent}</span>`; b.style.visibility = 'hidden'; a = null; if (++j === N.length) { P.lastElementChild.remove(); siap(); } else betul(); });
}
const warnaL = ['#BFD9FF', '#FFC4D6', '#C9F2C2', '#FFE27A'];
/* ==================== SLAID ==================== */
const A = {
/* 1 sistem 12 jam dan 24 jam */
jDua: { tj: 'Dua Cara Menulis Waktu', sp: '4.1.1', hlm: 139, c: 'Kereta api bertolak. Pukul berapa?', m() {
  const k = (t, w, X) => `<div class="kpk muncul" style="--w:${w};width:560px"><b class="cr" style="font-size:30px">${t}</b>${X.map((x, i) => `<div${i ? ' style="font-size:30px"' : ' style="font-size:50px"'}>${x}</div>`).join('')}</div>`, t = h => P.querySelector('.dua2').insertAdjacentHTML('beforeend', h);
  belajar([() => papar(`<div class="baris" style="gap:50px">${G.tren(1.1)}${digital(18, 5)}${muka(6, 5, null, 164)}</div>`), () => papar('<div class="baris dua2" style="align-items:stretch;gap:26px"></div>') && t(k('sistem 12 jam', '#D9C2F5', ['6:05 petang', 'pukul enam lima minit petang'])), () => { t(k('sistem 24 jam', '#C9F2C2', ['Jam 1805', 'jam lapan belas sifar lima'])); cakap('Empat digit. 6:05 petang juga 6:05 p.m.'); }]);
} },
jGelung: { tj: 'Gelung Masa', sp: '4.1.1', hlm: 140, c: 'Tekan jam. Apakah waktunya dalam sistem 12 jam?', m() {
  const b = new Set(), sel = h => `<button type="button" class="glg" data-h="${h}" style="background:${h < 6 || h > 18 ? '#C6CFF2' : '#FFF3B0'}"><b>${d2(h)}00</b><small></small></button>`;
  papar(`<div class="gelung"><div><i>a.m.</i>${Array.from({ length: 12 }, (_, h) => sel(h)).join('')}</div><span>${'<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 38V8M8 18 20 6l12 12" stroke="#E0303F" stroke-width="6" fill="none" stroke-linecap="round"/></svg>'}<em>satu hari = 24 jam</em>${'<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2v30M8 22l12 12 12-12" stroke="#E0303F" stroke-width="6" fill="none" stroke-linecap="round"/></svg>'}</span><div><i>p.m.</i>${Array.from({ length: 12 }, (_, h) => sel(23 - h)).join('')}</div></div>`);
  klik('.glg', k => { const h = +k.dataset.h; if (b.has(h)) return; b.add(h); k.querySelector('small').innerHTML = k12(h, 0).replace('tengah ', 'tgh. ').replace(' ', '<br>'); k.classList.add('on'); ton(400 + h * 20); cakap(`${k24(h, 0)} ialah ${k12(h, 0)}.`); if (b.size === 6) siap(`${k24(h, 0)} ialah ${k12(h, 0)}. Buka lagi!`); });
} },
jSebut: { tj: 'Sebut Sistem 24 Jam', sp: '4.1.1', hlm: 140, c: 'Sebut dahulu. Kemudian tekan kad.', m() {
  bukaKad([[0, 40], [7, 47], [11, 15], [17, 13]].map(([h, m]) => [`<span style="font-size:38px">${k12(h, m)}</span>`, `<span style="font-size:38px;color:#B0123F;display:block">${k24(h, m)}</span><span style="font-size:26px">${sebut24(h, m)}</span>`]));
} },
jKe24: { tj: 'Tukar kepada Sistem 24 Jam', sp: '4.1.1', hlm: 141, c: 'a.m. tulis 2 digit. p.m. tambah 12.', m() {
  kira({ a: `6:45 a.m. = <mark>Jam 0645</mark>`, t: [`10:40 p.m. = ${KT}`, '<small>10 + 12 = 22. Digit minit kekal.</small>'], k: [tambah(JM, jm(10, 40), jm(12, 0))], j: '10:40 p.m. = Jam 2240', c2: 'Tulis perkataan Jam sebelum angka.' });
} },
jKe12: { tj: 'Tukar kepada Sistem 12 Jam', sp: '4.1.1', hlm: 141, c: 'Lebih daripada 12? Tolak 12.', m() {
  kira({ g: muka(3, 45, null, 170), a: 'Jam 0825 = <mark>8:25 a.m.</mark>', t: [`Jam 1545 = ${KT}`], k: [tolak(JM, jm(15, 45), jm(12, 0))], j: 'Jam 1545 = 3:45 p.m.', c2: 'Tulis titik pemisah dan p.m.' });
} },
jGaris: { tj: 'Lengkapkan Garis Masa', sp: '4.1.1', hlm: 141, c: 'Isi petak kuning.', m() {
  const X = [[660, 'Jam 1100', '11:00 a.m.'], [690, 'Jam 1130', '?'], [720, '?', '12:00 tengah hari'], [760, 'Jam 1240', '?'], [780, 'Jam 1300', '1:00 p.m.']], J = ['11:30 a.m.', 'Jam 1200', '12:40 p.m.'], P2 = ['Jam 1200', '11:30 a.m.', '12:40 p.m.', '12:40 a.m.', 'Jam 0000']; let j = 0;
  const x = v => 90 + (v - 660) / 120 * 1000, l = () => { let n = 0; P.querySelector('.gm').innerHTML = `<svg class="gb" width="1180" height="190" viewBox="0 0 1180 190" role="img" aria-label="Garis masa Jam 1100 hingga Jam 1300">${grs(20, 95, 1160, 95)}${X.map(([v, a, b]) => { const t = (s, y, h) => { let r = '', w = DK; if (s === '?') { const i = n++; w = '#1F7A3A'; s = i < j ? J[i] : ''; r = `<rect x="${x(v) - 80}" y="${y - 34}" width="160" height="46" rx="12" fill="${i < j ? '#C9F2C2' : i === j ? '#FFE27A' : '#fff'}" stroke="${DK}" stroke-width="3" stroke-dasharray="${i < j ? '' : '7 5'}"/>`; } return r + teks(x(v), y, s, 27, w); }; return grs(x(v), 80, x(v), 110) + t(a, 52) + t(b, 156); }).join('')}</svg>`; };
  papar('<div class="gm"></div>'); papar(`<div class="baris">${P2.map(p => `<button type="button" class="kad kata" data-v="${p}" style="font-size:32px">${p}</button>`).join('')}</div>`); l();
  klik('.kad', b => { if (j > 2) return; if (b.dataset.v !== J[j]) { goyang(b); return silap(['11:30 pagi ialah a.m.', 'Tengah hari ialah jam dua belas.', 'Selepas tengah hari ialah p.m.'][j]); } b.style.visibility = 'hidden'; j++; l(); if (j === 3) { P.lastElementChild.remove(); papar(H('Selepas 12:00 tengah hari, tulis p.m.')); siap(); } else betul(); });
} },
jCuba: { tj: 'Cuba Ini', sp: '4.1.1', hlm: 142, c: 'a.m. atau p.m.? Fikir dahulu.', m() {
  soal([['10:30 malam', 'Jam 2230', ['Jam 1030', 'Jam 2030', 'Jam 2230'], '10 + 12 = 22'], ['12:10 pagi', 'Jam 0010', ['Jam 010', 'Jam 0010', 'Jam 1210'], 'Selepas tengah malam bermula dengan 00.'], ['Jam 1450', '2:50 p.m.', ['2:50 a.m.', '2:50 p.m.', '4:50 p.m.'], '14 − 12 = 2'], ['Jam 0005', '12:05 a.m.', ['0:05 p.m.', '12:05 a.m.', '12:05 p.m.'], '5 minit selepas tengah malam.'], ['Jam 2359', '11:59 p.m.', ['9:59 p.m.', '11:59 a.m.', '11:59 p.m.'], '23 − 12 = 11']]);
} },
ingat1: { tj: 'Ingat!', sp: '4.1.1', hlm: 141, c: 'Salin dalam buku.', m() { ingat(['<mark>a.m.</mark> selepas tengah malam, sebelum tengah hari', '<mark>p.m.</mark> selepas tengah hari, sebelum tengah malam', '<span>10:40 p.m. = <mark>Jam 2240</mark></span> <span>10 + 12</span>', '<span>Jam 1545 = <mark>3:45 p.m.</mark></span> <span>15 − 12</span>']); } },
/* 2 tempoh dan anggaran */
tBola: { tj: 'Tempoh Bermain Bola', sp: '4.2.1', hlm: 143, c: 'Mula 10:05. Tamat 10:50. Tekan butang.', m() {
  let n = 0; papar(`<div class="baris" style="gap:60px"><div class="jmk"></div><div style="display:grid;gap:18px;justify-items:center"><div class="dg1"></div><div class="besar ns" style="font-size:72px;min-width:340px"></div><button type="button" class="bt u" id="ps">+ 5 minit</button></div></div>`);
  const l = () => { P.querySelector('.jmk').innerHTML = mukaLorek(10, 5 + n * 5, 5, 5 + n * 5, 370); P.querySelector('.dg1').innerHTML = digital(10, 5 + n * 5); P.querySelector('.ns').textContent = `${n * 5} minit`; }; l();
  $('#ps').onclick = () => { if (n === 9) return; n++; ton(420 + n * 40); l(); cakap(`${n * 5} minit`); if (n === 9) { $('#ps').outerHTML = H('Tempoh 45 minit'); siap('Dari 10:05 pagi hingga 10:50 pagi.'); } };
} },
tGotong: { tj: 'Tempoh Gotong-royong', sp: '4.2.1', hlm: 143, c: '8:10 a.m. hingga 11:40 a.m.', m() {
  const T = [[490, '8:10 a.m.'], [550, '9:10 a.m.'], [610, '10:10 a.m.'], [670, '11:10 a.m.', 0], [700, '11:40 a.m.', 0]], L = [[490, 550, '1 jam'], [550, 610, '1 jam'], [610, 670, '1 jam'], [670, 700, '30 minit']], l = k => () => { P.querySelector('.gm').innerHTML = garisMasa(T, L, k, 1160); if (k) cakap(k < 4 ? `${k} jam` : 'Tambah 30 minit lagi.'); };
  belajar([() => { papar(`<div class="baris" style="gap:14px"><span class="hrg" style="font-size:30px">mula 8:10 a.m.</span><span class="hrg" style="font-size:30px">tamat 11:40 a.m.</span></div>`); papar('<div class="gm"></div>'); l(0)(); }, l(1), l(2), l(3), l(4), () => papar(H('Tempoh gotong-royong 3 jam 30 minit'))]);
} },
tKerja: { tj: 'Tempoh Ayah Bekerja', sp: '4.2.1', hlm: 144, c: '7:30 pagi hingga 5:00 petang.', m() {
  kira({ g: garisMasa([[450, '7:30 a.m.'], [480, ''], [1020, '5:00 p.m.']], [[450, 480, '30 minit'], [480, 1020, '9 jam']], 2, 590), a: '5:00 p.m. = Jam 1700', t: [`<span style="color:#C9202F">30 minit</span> + <span style="color:#C9202F">9 jam</span>`], k: [tolak(JM, jm(17, 0), jm(7, 30))], j: 'Tempoh 9 jam 30 minit' });
} },
tCuba: { tj: 'Cuba Ini', sp: '4.2.1', hlm: 144, c: 'Tempoh = masa tamat − masa mula', m() {
  soalSisi(`<table class="jd"><tr><th>Masa</th><th>Acara</th></tr>${[['8:15 – 8:45 pagi', 'Perbarisan'], ['8:45 – 9:00 pagi', 'Ucapan Guru Besar'], ['9:00 – 9:30 pagi', 'Senamrobik'], ['9:30 – 11:30 pagi', 'Pertandingan lagu'], ['11:30 pagi – 12:30 tgh. hari', 'Penyampaian hadiah']].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>`, [['Acara paling lama?', 'Pertandingan lagu', ['Senamrobik', 'Pertandingan lagu', 'Penyampaian hadiah'], 'Kira tempoh setiap acara.'], ['Tempohnya?', '2 jam', ['1 jam', '2 jam', '3 jam'], '9:30 hingga 11:30'],
    ['Jam 0920 hingga Jam 1850?', '9 jam 30 minit', ['8 jam 30 minit', '9 jam 30 minit', '9 jam 70 minit'], '18 jam 50 minit − 9 jam 20 minit', `<div style="display:grid;gap:20px;justify-items:center">${digital(9, 20)}<b style="font-size:34px">hingga</b>${digital(18, 50)}</div>`], ['Andi di sekolah berapa lama?', '5 jam 30 minit', ['5 jam 30 minit', '6 jam 30 minit', '6 jam 70 minit'], '12 jam 70 minit − 7 jam 40 minit', `<div style="display:grid;gap:20px;justify-items:center">${digital('07', 40)}<b style="font-size:34px">hingga</b>${digital(13, 10)}</div>`]]);
} },
aMelaka: { tj: 'Anggaran Masa Perjalanan', sp: '4.3.1', hlm: 145, c: 'Melaka 96 km lagi. 100 km ambil 1 jam.', m() {
  soal([['96 km hampir dengan?', '100 km', ['0 km', '100 km', '200 km'], 'Lihat titik merah.'], ['Anggaran masa ke Melaka?', 'lebih kurang 1 jam', ['lebih kurang 30 minit', 'lebih kurang 1 jam', 'lebih kurang 2 jam'], '100 km ambil 1 jam.']], `<svg class="gb" width="900" height="200" viewBox="0 0 900 200" role="img" aria-label="Garis nombor 0 hingga 200 km, Melaka pada 96 km">${grs(40, 110, 870, 110)}${[0, 1, 2].map(i => grs(80 + i * 370, 94, 80 + i * 370, 126) + teks(80 + i * 370, 166, `${i * 100} km`, 30)).join('')}${teks(490, 82, '1 jam', 30, '#1668B8')}${teks(820, 82, '2 jam', 30, '#1668B8')}<path d="M80 110H${80 + 3.7 * 96}" stroke="#E0303F" stroke-width="8"/><circle cx="${80 + 3.7 * 96}" cy="110" r="11" fill="#E0303F"/><path d="M${80 + 3.7 * 96} 98V50" stroke="#E0303F" stroke-width="4"/>${teks(80 + 3.7 * 96 - 10, 38, 'Melaka 96 km', 30, '#C9202F')}</svg>`);
} },
aBotol: { tj: 'Melabel 250 Botol', sp: '4.3.1', hlm: 145, c: '60 botol siap dalam 30 minit.', m() {
  const x = i => 20 + i * 180, l = k => () => { P.querySelector('.gm').innerHTML = `<svg class="gb" width="960" height="236" viewBox="0 0 960 236" role="img" aria-label="Rajah 250 botol">${Array.from({ length: 5 }, (_, i) => `<g${i < k ? '' : ' opacity=".35"'}><rect x="${x(i)}" y="60" width="180" height="60" fill="${i < 4 ? '#FFD98A' : '#fff'}" stroke="${DK}" stroke-width="4"/><rect x="${x(i)}" y="120" width="180" height="60" fill="${i < 4 ? '#BFD9FF' : '#fff'}" stroke="${DK}" stroke-width="4"/>${i < 4 ? teks(x(i) + 90, 100, '60 botol', 28) + teks(x(i) + 90, 160, '30 minit', 28) : `<rect x="${x(4)}" y="60" width="30" height="60" fill="#FFD98A" stroke="${DK}" stroke-width="4"/>` + teks(x(4) + 105, 100, '50 lagi', 26) + teks(x(4) + 108, 160, '30 minit', 26)}</g>`).join('')}${k > 4 ? `<g class="muncul"><path d="M20 40H770" stroke="#E0303F" stroke-width="4"/><path d="M770 28V196" stroke="#E0303F" stroke-width="5" stroke-dasharray="9 6"/>${teks(395, 28, '250 botol', 30, '#C9202F')}</g>` : ''}${k ? teks(k > 4 ? 380 : Math.max(x(k) - 90, 180), 220, k > 4 ? '4 × 30 minit = 120 minit' : `${k * 60} botol, ${k * 30} minit`, 28, '#1668B8') : ''}</svg>`; if (k) cakap(k < 5 ? `${k * 60} botol: ${k * 30} minit.` : '250 botol: 10 botol lebih daripada 240.'); };
  belajar([() => { papar('<div class="gm"></div>'); l(0)(); }, l(1), l(2), l(3), l(4), l(5), () => papar(H('Anggaran: lebih daripada 120 minit'))]);
} },
aCuba: { tj: 'Cuba Ini', sp: '4.3.1', hlm: 145, c: 'Anggar sahaja. Tidak perlu tepat.', m() {
  const q = (t, j, p, x) => [`<span style="font-size:40px">${t}</span>`, j, p, x];
  soal([q('300 peket kerepek hampir 5 jam. 150 peket?', 'lebih kurang 2 jam 30 minit', ['lebih kurang 1 jam', 'lebih kurang 2 jam 30 minit', 'lebih kurang 10 jam'], '150 separuh daripada 300.'), q('300 peket hampir 5 jam. 2 100 peket?', 'hampir 35 jam', ['hampir 7 jam', 'hampir 21 jam', 'hampir 35 jam'], '2 100 = 7 × 300'), q('2 origami lebih kurang 10 minit. 10 origami?', 'lebih kurang 50 minit', ['lebih kurang 20 minit', 'lebih kurang 50 minit', 'lebih kurang 100 minit'], '10 = 5 × 2'), q('Motosikal: 60 km dalam 1 jam. 30 km?', 'lebih kurang 30 minit', ['lebih kurang 30 minit', 'lebih kurang 1 jam', 'lebih kurang 2 jam'], '30 km separuh daripada 60 km.')]);
} },
ingat2: { tj: 'Ingat!', sp: '4.2.1', hlm: 144, c: 'Salin dalam buku.', m() { ingat(['<mark>Tempoh</mark> masa tamat tolak masa mula', '5:00 p.m. = Jam 1700 = 17 jam 0 minit', 'Minit tidak cukup? <mark>1 jam = 60 minit</mark>', '<mark>Anggaran</mark> lebih kurang, hampir, lebih daripada']); } },
/* 3 perkaitan dan tukar unit */
kUnit: { tj: 'Dekad, Abad, Alaf', sp: '4.4.1', hlm: 146, c: '1 dekad = 10 tahun. Tekan butang.', m() {
  let n = 0, f2 = 0; const ini = kini, F = [['dekad', 10, 'abad', '#BFE8A8'], ['abad', 100, 'alaf', '#FFC4D6']];
  papar('<div class="sel10"></div>'); papar('<div class="besar" style="font-size:52px;letter-spacing:0"></div>'); papar('<button type="button" class="bt u" id="tb"></button>');
  const l = () => { const [u, k, , w] = F[f2]; P.children[1].innerHTML = Array.from({ length: 10 }, (_, i) => `<div style="background:${i < n ? w : '#ffffff80'}">${i < n ? `1 ${u}<b>${f((i + 1) * k)}</b>` : ''}</div>`).join(''); P.children[2].textContent = n ? `${n} ${u} = ${f(n * k)} tahun` : `1 ${u} = ${k} tahun`; if ($('#tb')) $('#tb').textContent = `+ 1 ${u}`; }; l();
  $('#tb').onclick = () => { if (n === 10) return; n++; ton(420 + n * 40); l(); const [u, k, b] = F[f2]; if (n < 10) return cakap(`${f(n * k)} tahun`); P.children[2].textContent = `10 ${u} = ${f(10 * k)} tahun = 1 ${b}`; if (f2) { $('#tb').remove(); siap('Abad juga disebut kurun.'); } else { betul('100 tahun ialah 1 abad!'); setTimeout(() => { if (kini !== ini) return; f2 = 1; n = 0; l(); cakap('Sekarang kumpul 10 abad.'); }, 2200); } };
} },
kHari: { tj: 'Jam dan Hari', sp: '4.4.2', hlm: 147, c: 'Hari kepada jam: darab 24.', m() { kira({ g: tip('hari', 'jam', 24), a: '', sisi: 1, asing: 1, lbl: ['3 hari', '10 hari 21 jam'], k: [darab(un('jam'), 24, 3), tambah(un('jam'), 240, 21)], j: '3 hari = 72 jam<br>10 hari 21 jam = 261 jam', maks: 270, c2: '10 hari = 10 × 24 jam = 240 jam' }); } },
kJam: { tj: '180 Jam = ? Hari ? Jam', sp: '4.4.2', hlm: 147, c: 'Jam kepada hari: bahagi 24.', m() { kira({ g: tip('hari', 'jam', 24), a: S2(`180 jam ÷ 24`), k: [tukarB(180, 24, 'hari', 'jam')], j: '180 jam = 7 hari 12 jam' }); } },
kMinggu: { tj: 'Hari dan Minggu', sp: '4.4.2', hlm: 148, c: '4 minggu berapa hari? Tekan butang.', m() {
  let n = 0; papar(`<div class="baris" style="gap:40px">${kalendar(2020, 2)}<div style="display:grid;gap:16px;justify-items:center;width:420px">${tip('minggu', 'hari', 7)}<div class="ayt mg">0 minggu</div><button type="button" class="bt u" id="tb">+ 1 minggu</button></div></div>`);
  $('#tb').onclick = () => { if (n === 4) return; n++; ton(440 + n * 70); for (let t = n * 7 - 6; t <= n * 7; t++) P.querySelector(`[data-t="${t}"]`).style.background = warnaL[n - 1]; P.querySelector('.mg').textContent = `${n} × 7 hari = ${n * 7} hari`; cakap(`${n} minggu, ${n * 7} hari.`); if (n === 4) { $('#tb').outerHTML = H('4 minggu = 28 hari'); siap('56 hari berapa minggu? Bahagi 7!'); } };
} },
kBulan: { tj: 'Bulan dan Tahun', sp: '4.4.2', hlm: 149, c: '1 tahun = 12 bulan', m() { kira({ g: tip('tahun', 'bulan', 12), a: '', sisi: 1, asing: 1, lbl: ['5 tahun', '172 bulan'], k: [darab(un('bulan'), 12, 5), tukarB(172, 12, 'tahun', 'bulan')], j: '5 tahun = 60 bulan<br>172 bulan = 14 tahun 4 bulan', maks: 320 }); } },
kDekad: { tj: 'Tahun, Dekad dan Abad', sp: '4.4.2', hlm: 150, c: 'Dekad fikir 10. Abad fikir 100.', m() { kira({ g: tip('abad', 'tahun', 100), a: '', sisi: 1, asing: 1, lbl: ['23 tahun', '4 abad 8 dekad'], k: [tukarB(23, 10, 'dekad', 'tahun'), tambah(un('tahun'), 400, 80)], j: '23 tahun = 2 dekad 3 tahun<br>4 abad 8 dekad = 480 tahun', maks: 280, c2: '4 × 100 tahun dan 8 × 10 tahun.' }); } },
kPadan: { tj: 'Padankan', sp: '4.4.2', hlm: 151, c: 'Tekan kad atas, kemudian jawapannya.', m() { padan([['100 jam', S1(100, HJ), 'Bahagi 24.'], ['74 hari', S1(74, WH), 'Bahagi 7.'], ['86 bulan', S1(86, TB), 'Bahagi 12.'], ['67 tahun', S1(67, DT), 'Bahagi 10.'], ['142 tahun', S1(142, AT), '100 tahun ialah 1 abad.']]); } },
ingat3: { tj: 'Ingat!', sp: '4.4.1', hlm: 146, c: 'Salin dalam buku.', m() { ingat(['<span><mark>1 dekad</mark> = 10 tahun</span> <span><mark>1 abad</mark> = 100 tahun</span>', '<span><mark>1 alaf</mark> = 1 000 tahun</span> <span>1 tahun = 12 bulan</span>', '<span>1 hari = 24 jam</span> <span>1 minggu = 7 hari</span>', 'Unit besar ke kecil <mark>darab</mark> kecil ke besar <mark>bahagi</mark>']); } },
/* 4 tambah */
aReban: { tj: 'Reban A dan Reban B', sp: '4.5.1', hlm: 152, c: 'Tambah jam dahulu.', m() { kira({ g: `<div class="baris">${brg(G.reban(1, '#E0485A'), 'A: 3 hari 4 jam')}${brg(G.reban(1, '#3C8DDB'), 'B: 2 hari 9 jam')}</div>`, a: S2('3 hari 4 jam + 2 hari 9 jam'), k: [tambah(HJ, v2(HJ, 3, 4), v2(HJ, 2, 9))], j: '5 hari 13 jam' }); } },
aTiga: { tj: 'Ketiga-tiga Reban', sp: '4.5.1', hlm: 152, c: 'Jam cukup 24? Tukar jadi 1 hari.', m() { kira({ g: `<div class="baris">${brg(G.reban(.7, '#E0485A'), '3 hari 4 jam')}${brg(G.reban(.7, '#3C8DDB'), '2 hari 9 jam')}${brg(G.reban(.7, '#3FA84A'), '1 hari 12 jam')}</div>`, a: '<small>25 jam = 24 jam + 1 jam</small>', k: [tambah(HJ, v2(HJ, 3, 4), v2(HJ, 2, 9), v2(HJ, 1, 12))], j: 'Semua reban 7 hari 1 jam' }); } },
aBuku: { tj: 'Membaca Tiga Buku', sp: '4.5.1', hlm: 153, c: 'Hari cukup 7? Tukar jadi minggu.', m() { kira({ g: `<table class="jd"><tr><th>Buku</th><th>Masa</th></tr><tr><td>A</td><td>4 minggu 5 hari</td></tr><tr><td>B</td><td>6 hari</td></tr><tr><td>C</td><td>2 minggu 4 hari</td></tr></table>`, a: '<small>15 hari = 14 hari + 1 hari</small>', k: [tambah(WH, v2(WH, 4, 5), 6, v2(WH, 2, 4))], j: '8 minggu 1 hari' }); } },
aTahun: { tj: 'Tahun dan Bulan', sp: '4.5.1', hlm: 153, c: 'Bulan cukup 12? Tukar jadi 1 tahun.', m() { kira({ a: '1 tahun 9 bulan +<br>3 tahun 4 bulan', k: [tambah(TB, v2(TB, 1, 9), v2(TB, 3, 4))], j: '5 tahun 1 bulan' }); } },
aDekad: { tj: 'Dekad dan Tahun', sp: '4.5.1', hlm: 154, c: 'Tahun cukup 10? Tukar jadi dekad.', m() { kira({ a: '5 dekad 4 tahun +<br>2 dekad 9 tahun + 42 tahun', t: ['<small>42 tahun = 4 dekad 2 tahun</small>'], k: [tambah(DT, v2(DT, 5, 4), v2(DT, 2, 9), 42)], j: '12 dekad 5 tahun' }); } },
aAbad: { tj: 'Abad dan Tahun', sp: '4.5.1', hlm: 154, c: '126 tahun = 1 abad 26 tahun', m() { kira({ a: '126 tahun + 92 tahun<br>+ 110 tahun', t: ['<small>110 tahun = 1 abad 10 tahun</small>'], k: [tambah(AT, 126, 92, 110)], j: '3 abad 28 tahun' }); } },
aCuba2: { tj: 'Cuba Ini', sp: '4.5.1', hlm: 154, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '3 hari 15 jam +<br>4 hari 10 jam', k: tambah(HJ, v2(HJ, 3, 15), v2(HJ, 4, 10)), j: S1(v2(HJ, 7, 25), HJ) }, { a: '7 tahun 8 bulan +<br>5 tahun 10 bulan', k: tambah(TB, v2(TB, 7, 8), v2(TB, 5, 10)), j: S1(v2(TB, 12, 18), TB) }, { a: '9 minggu 6 hari + 9 hari<small>9 hari = 1 minggu 2 hari</small>', k: tambah(WH, v2(WH, 9, 6), 9), j: S1(v2(WH, 9, 15), WH) }]); } },
ingat4: { tj: 'Ingat!', sp: '4.5.1', hlm: 152, c: 'Salin dalam buku.', m() { ingat(['Tambah <mark>unit yang sama</mark>', '6 hari 25 jam = <mark>7 hari 1 jam</mark>', '6 minggu 15 hari = <mark>8 minggu 1 hari</mark>', '4 tahun 13 bulan = <mark>5 tahun 1 bulan</mark>']); } },
/* 5 tolak */
bSabah: { tj: 'Lawatan ke Sabah', sp: '4.5.1', hlm: 155, c: '0 jam tidak cukup. Tukar 1 hari!', m() { kira({ g: bar([['Sarawak 3 hari 4 jam', 76, '#FFD98A'], ['Sabah ?', 44, '#C9F2C2']], ['6 hari', 0, 2], [], 540, 26), a: S2('6 hari − 3 hari 4 jam'), k: [tolak(HJ, v2(HJ, 6), v2(HJ, 3, 4))], j: 'Di Sabah 2 hari 20 jam' }); } },
bDua: { tj: 'Tolak Dua Kali', sp: '4.5.1', hlm: 155, c: '2 jam + 24 jam = 26 jam', m() { kira({ a: S2(`4 hari 2 jam − 1 hari 16 jam − 1 hari 9 jam = ${KT} jam`), k: [tolak(HJ, v2(HJ, 4, 2), v2(HJ, 1, 16)), tolak(HJ, v2(HJ, 2, 10), v2(HJ, 1, 9))], j: '1 hari 1 jam<br>= 25 jam', c2: '24 jam + 1 jam = 25 jam' }); } },
bMinggu: { tj: 'Minggu dan Hari', sp: '4.5.1', hlm: 156, c: 'Tukar 1 minggu kepada 7 hari.', m() { kira({ a: S2('5 minggu 2 hari − 6 hari'), t: ['<small>7 hari + 2 hari = 9 hari</small>'], k: [tolak(WH, v2(WH, 5, 2), 6)], j: '4 minggu 3 hari' }); } },
bTahun: { tj: 'Tahun dan Bulan', sp: '4.5.1', hlm: 156, c: 'Tukar 1 tahun kepada 12 bulan.', m() { kira({ a: '10 tahun 7 bulan −<br>1 tahun 9 bulan', t: ['<small>12 bulan + 7 bulan = 19 bulan</small>'], k: [tolak(TB, v2(TB, 10, 7), v2(TB, 1, 9))], j: '8 tahun 10 bulan' }); } },
bAbad: { tj: 'Abad dan Tahun', sp: '4.5.1', hlm: 157, c: 'Tukar 1 abad kepada 100 tahun.', m() { kira({ a: '3 abad 20 tahun −<br>1 abad 36 tahun', t: ['<small>100 tahun + 20 tahun = 120 tahun</small>'], k: [tolak(AT, v2(AT, 3, 20), v2(AT, 1, 36))], j: '1 abad 84 tahun' }); } },
bKad: { tj: 'Tiga Ayat Matematik', sp: '4.5.1', hlm: 155, c: 'Kad pertama mesti paling lama.', m() {
  const X = [['5 hari 3 jam', 123], ['8 hari', 192], ['5 jam', 5], ['2 hari 16 jam', 64]], ada = new Set(); let S = [], kunci = false; const ini = kini;
  papar('<div class="slt" style="align-items:center;flex-wrap:nowrap"></div>'); papar(`<div class="baris">${X.map((x, i) => `<button type="button" class="kad kdk" data-i="${i}" style="font-size:36px">${x[0]}</button>`).join('')}</div>`); papar('<div class="ada" style="display:grid;gap:8px;min-height:170px;align-content:start"></div>');
  const l = () => { P.children[1].innerHTML = [0, 1, 2, 3].map(j => (j ? `<b class="tmb">${j === 3 ? '=' : '−'}</b>` : '') + (S[j] === undefined ? '<span class="lb kos" style="min-width:230px">?</span>' : `<button type="button" class="lb slb" data-j="${j}" style="border:0;min-width:230px;font-size:34px">${X[S[j]][0]}</button>`)).join(''); P.querySelectorAll('.kdk').forEach((b, i) => b.style.visibility = S.includes(i) ? 'hidden' : ''); klik('.slb', b => { if (kunci) return; delete S[+b.dataset.j]; ton(400); l(); }); }; l();
  klik('.kdk', (b, i) => { if (kunci || S.includes(i)) return; let k = 0; while (S[k] !== undefined) k++; S[k] = i; ton(480 + k * 60); l(); if (![0, 1, 2, 3].every(j => S[j] !== undefined)) return; const v = S.map(q => X[q][1]), key = S.join(''); if (v[0] - v[1] - v[2] !== v[3]) return silap('Belum betul. Tekan petak untuk buang.'); if (ada.has(key)) return silap('Sudah ada. Cari ayat lain.'); ada.add(key); kunci = true;
    P.querySelector('.ada').insertAdjacentHTML('beforeend', `<div class="hrg muncul" style="font-size:28px">${ada.size}. ${X[S[0]][0]} − ${X[S[1]][0]} − ${X[S[2]][0]} = ${X[S[3]][0]}</div>`); if (ada.size === 3) { P.children[1].remove(); P.children[1].remove(); return siap('Tiga ayat matematik yang betul!'); } betul('Betul! Cari satu lagi.'); setTimeout(() => { if (kini !== ini) return; S = []; kunci = false; l(); }, 1200); });
} },
bCuba: { tj: 'Cuba Ini', sp: '4.5.1', hlm: 157, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '9 hari 4 jam −<br>3 hari 8 jam', k: tolak(HJ, v2(HJ, 9, 4), v2(HJ, 3, 8)), j: '5 hari 20 jam' }, { a: '7 tahun 1 bulan −<br>4 tahun 8 bulan', k: tolak(TB, v2(TB, 7, 1), v2(TB, 4, 8)), j: '2 tahun 5 bulan' }, { a: 'Beza usia bangunan:<br>110 tahun − 92 tahun', k: tolak(DT, 110, 92), j: '1 dekad 8 tahun', c: '11 dekad tolak 9 dekad 2 tahun.' }]); } },
ingat5: { tj: 'Ingat!', sp: '4.5.1', hlm: 155, c: 'Salin dalam buku.', m() { ingat(['Unit kecil tidak cukup? <mark>Tukar 1 unit besar</mark>', '6 hari = <mark>5 hari 24 jam</mark>', '5 minggu 2 hari = <mark>4 minggu 9 hari</mark>', '3 abad 20 tahun = <mark>2 abad 120 tahun</mark>']); } },
/* 6 darab */
dJam: { tj: 'Mengubah Suai Pakaian', sp: '4.5.2', hlm: 158, c: 'Sehelai 3 jam. 9 helai berapa?', m() { kira({ g: `<div class="baris" style="gap:6px;max-width:520px">${Array.from({ length: 9 }, () => G.baju(.48)).join('')}</div>`, a: S2('9 × 3 jam'), sisi: 1, k: [darab(un('jam'), 3, 9), tolak(un('jam'), 27, 24)], lbl: ['9 × 3 jam', 'tolak 1 hari'], j: '1 hari 3 jam', maks: 300, c2: '24 jam ialah 1 hari. Bakinya 3 jam.' }); } },
dFasa: { tj: '3 Fasa Perkhemahan', sp: '4.5.2', hlm: 158, c: 'Setiap fasa 2 hari 8 jam.', m() { kira({ g: `<div class="baris">${G.khemah(.9)}${G.khemah(.9)}${G.khemah(.9)}</div>`, a: S2('3 × 2 hari 8 jam'), k: [darab(HJ, v2(HJ, 2, 8), 3)], j: 'Tiga fasa 7 hari' }); } },
dMinggu: { tj: 'Minggu dan Hari', sp: '4.5.2', hlm: 159, c: 'Tukar kepada hari dahulu.', m() { kira({ a: S2(`8 × 2 minggu 4 hari = ${KT} hari`), t: ['<small>2 minggu 4 hari = 14 hari + 4 hari</small><small>= <mark>18 hari</mark></small>'], k: [darab(un('hari'), 18, 8)], j: '144 hari' }); } },
dBulan: { tj: '5 × 16 Bulan', sp: '4.5.2', hlm: 159, c: 'Darab. Kemudian bahagi 12.', m() { kira({ a: '', sisi: 1, lbl: ['5 × 16 bulan', 'Tukar kepada tahun'], k: [darab(un('bulan'), 16, 5), tukarB(80, 12, 'tahun', 'bulan')], j: '6 tahun 8 bulan', maks: 340 }); } },
dDekad: { tj: '10 × 3 Dekad 7 Tahun', sp: '4.5.2', hlm: 159, c: '70 tahun = 7 dekad', m() { kira({ a: S2('10 × 3 dekad 7 tahun'), k: [darab(DT, v2(DT, 3, 7), 10)], j: '37 dekad' }); } },
dAkal: { tj: 'Cari Pendarab', sp: '4.5.2', hlm: 160, c: 'Cuba satu demi satu.', m() {
  const q = (U, a, b, k) => { const s = darab(U, v2(U, a, b), k), v = v2(U, a, b) * k; return [`${a} ${U.u[0]} ${b} ${U.u[1]} × ? = ${S1(v, U)}`, k]; }, [t1, j1] = q(WH, 8, 6, 9), [t2, j2] = q(TB, 8, 6, 7);
  soal([[t1, j1, [7, 8, 9], '10 × 8 minggu 6 hari hampir 89 minggu.'], [t2, j2, [6, 7, 8], '6 bulan ialah setengah tahun.'], ['21 × 9 tahun = 189 tahun =', '1 abad 89 tahun', ['1 abad 89 tahun', '18 abad 9 tahun', '1 dekad 89 tahun'], '100 tahun ialah 1 abad.']]);
} },
dCuba: { tj: 'Cuba Ini', sp: '4.5.2', hlm: 160, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '3 × 4 hari 6 jam', k: darab(HJ, v2(HJ, 4, 6), 3), j: '12 hari 18 jam' }, { a: '7 × 3 tahun 1 bulan', k: darab(TB, v2(TB, 3, 1), 7), j: '21 tahun 7 bulan' }, { a: '9 × 4 abad 6 tahun', k: darab(AT, v2(AT, 4, 6), 9), j: '36 abad 54 tahun' }]); } },
ingat6: { tj: 'Ingat!', sp: '4.5.2', hlm: 158, c: 'Salin dalam buku.', m() { ingat(['Darab <mark>unit kecil</mark> dahulu, kemudian <mark>unit besar</mark>', '3 × 2 hari 8 jam = 6 hari 24 jam', '6 hari 24 jam = <mark>7 hari</mark>', 'Tukar unit supaya jawapan <mark>mudah dibaca</mark>']); } },
/* 7 bahagi */
gFasa: { tj: 'Latihan Memanah', sp: '4.5.2', hlm: 161, c: '3 fasa, 12 hari 9 jam. Satu fasa?', m() { kira({ g: G.sasar(1.2), a: S2(`12 hari 9 jam ÷ 3 = ${KT} jam`), k: [bahagi(HJ, v2(HJ, 12, 9), 3)], j: '4 hari 3 jam = 99 jam', c2: '4 × 24 jam + 3 jam = 99 jam' }); } },
gMinggu: { tj: '10 Minggu ÷ 7', sp: '4.5.2', hlm: 161, c: 'Baki minggu? Tukar kepada hari.', m() { kira({ a: S2('10 minggu ÷ 7'), t: ['<small>3 minggu = 3 × 7 hari = 21 hari</small>'], k: [bahagi(WH, v2(WH, 10), 7)], j: '1 minggu 3 hari' }); } },
gTahun: { tj: '9 Tahun 4 Bulan ÷ 7', sp: '4.5.2', hlm: 162, c: 'Baki tahun? Tukar kepada bulan.', m() { kira({ a: S2('9 tahun 4 bulan ÷ 7'), t: ['<small>2 tahun = 2 × 12 bulan = 24 bulan</small>'], k: [bahagi(TB, v2(TB, 9, 4), 7)], j: '1 tahun 4 bulan' }); } },
gSalah: { tj: 'Siapa Betul?', sp: '4.5.2', hlm: 162, c: '22 tahun ÷ 4. Pilih cara betul.', m() {
  papar(`<div class="baris" style="align-items:stretch;gap:30px">${[['Cara Amir', ['22 ÷ 4 = 5 tahun, baki 2 tahun', '2 tahun = 20 bulan', '20 ÷ 4 = 5 bulan', '5 tahun 5 bulan'], '#BFD9FF'], ['Cara Mei', ['22 ÷ 4 = 5 tahun, baki 2 tahun', '2 tahun = 24 bulan', '24 ÷ 4 = 6 bulan', '5 tahun 6 bulan'], '#FFC4D6']].map(([n, t, w], i) => `<button type="button" class="kad duel" data-i="${i}"><b class="cr" style="background:${w};font-size:32px">${n}</b>${t.map((x, j) => `<span${j === 3 ? ' style="color:#B0123F;font-size:38px"' : ''}>${x}</span>`).join('')}</button>`).join('')}</div>`);
  let t = false; klik('.duel', (b, i) => { if (t) return; if (!i) { goyang(b); return silap('Semak: 1 tahun berapa bulan?'); } t = true; b.classList.add('ok'); papar(H('1 tahun = 12 bulan, bukan 10 bulan')); siap(); });
} },
gDekad: { tj: '10 Dekad 8 Tahun ÷ 12', sp: '4.5.2', hlm: 162, c: 'Tukar kepada tahun dahulu.', m() { kira({ a: `10 dekad 8 tahun ÷ 12<br>= ${KT} tahun`, t: ['<small>10 dekad 8 tahun = 100 tahun + 8 tahun</small><small>= <mark>108 tahun</mark></small>'], k: [bahagi(un('tahun'), 108, 12)], j: '9 tahun' }); } },
gAbad: { tj: '21 Abad 12 Tahun ÷ 6', sp: '4.5.2', hlm: 163, c: 'Baki abad? Tukar kepada tahun.', m() { kira({ a: S2('21 abad 12 tahun ÷ 6'), t: ['<small>3 abad = 300 tahun</small>'], k: [bahagi(AT, v2(AT, 21, 12), 6)], j: '3 abad 52 tahun' }); } },
gCuba: { tj: 'Cuba Ini', sp: '4.5.2', hlm: 163, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([['21 hari 4 jam ÷ 4 =', S1(v2(HJ, 21, 4) / 4, HJ), ['5 hari 1 jam', '5 hari 7 jam', '5 hari 8 jam'], 'Baki 1 hari = 24 jam. 28 jam ÷ 4'], ['25 tahun 4 bulan ÷ 8 =', S1(v2(TB, 25, 4) / 8, TB), ['3 tahun 2 bulan', '3 tahun 4 bulan', '3 tahun 5 bulan'], 'Baki 1 tahun = 12 bulan. 16 bulan ÷ 8'], ['10 rak kasut siap 15 hari. Sebuah?', S1(v2(HJ, 15) / 10, HJ), ['1 hari 5 jam', '1 hari 12 jam', '1 hari 15 jam'], 'Baki 5 hari = 120 jam. 120 ÷ 10'], ['? abad ÷ 4 = 5 abad 25 tahun', '21', ['20', '21', '25'], '4 × 5 abad 25 tahun']]);
} },
ingat7: { tj: 'Ingat!', sp: '4.5.2', hlm: 161, c: 'Salin dalam buku.', m() { ingat(['Bahagi <mark>unit besar</mark> dahulu', 'Ada baki? <mark>Tukar</mark> kepada unit kecil', '10 minggu ÷ 7 = 1 minggu, baki 3 minggu', '3 minggu = 21 hari dan 21 hari ÷ 7 = <mark>3 hari</mark>']); } },
/* 8 masalah */
sTerbang: { tj: 'Penerbangan', sp: '4.6.1', hlm: 164, c: 'Adakah melebihi 6 jam?', m() { kira({ g: `<div class="baris">${G.kapal(.6)}<table class="jd kcl"><tr><th>Destinasi</th><th>Berlepas</th><th>Tiba</th></tr><tr><td>A</td><td>Jam 1035</td><td>Jam 1310</td></tr><tr><td>B</td><td>Jam 1615</td><td>Jam 2020</td></tr></table><div class="jw tutupL jwx">${H('Ya! 6 jam 40 minit')}</div></div>`, a: '', asing: 1, lbl: ['Tempoh A', 'Tempoh B', 'Jumlah'], k: [tolak(JM, jm(13, 10), jm(10, 35)), tolak(JM, jm(20, 20), jm(16, 15)), tambah(JM, jm(2, 35), jm(4, 5))], j: '', c2: 'Semak: 6 jam 40 minit − 4 jam 5 minit' }); P.querySelectorAll('.pks>.jw').forEach(e => e.remove()); } },
sTanda: { tj: 'Mengumpul 1 000 Tanda Suka', sp: '4.6.1', hlm: 165, c: 'Mahen lewat 9 hari daripada Adi.', m() { kira({ g: `<div class="baris"><span class="hrg">Adi 20 minggu 2 hari</span><span class="hrg">Mahen ?</span><span class="hrg">Shin 18 minggu 6 hari</span></div>`, a: '', lbl: ['Tambah 9 hari = 1 minggu 2 hari', 'Beza Mahen dengan Shin'], k: [tambah(WH, v2(WH, 20, 2), 9), tolak(WH, v2(WH, 21, 4), v2(WH, 18, 6))], j: 'Beza<br>2 minggu 5 hari' }); } },
sUmur: { tj: 'Umur Keluarga Ayu', sp: '4.6.1', hlm: 166, c: 'Umur ayah 5 kali umur Ayu.', m() { kira({ g: `<div class="baris" style="align-items:flex-end;gap:12px">${brg(G.orang(.95, '#3FA84A'), 'Ayah')}${brg(G.orang(.8, '#3C8DDB'), 'Abang')}${brg(G.orang(.65, '#D1457A'), 'Ayu')}</div>`, a: '<small>Ayah 47 tahun 1 bulan</small><small>Abang 18 tahun 10 bulan</small>', sisi: 1, lbl: ['47 tahun 1 bulan ÷ 5', '2 × umur Ayu'], k: [bahagi(TB, v2(TB, 47, 1), 5), darab(TB, v2(TB, 9, 5), 2)], j: 'Ayu 9 tahun 5 bulan', maks: 305, c2: 'Umur abang 2 kali umur Ayu? Ya!' }); P.querySelector('.kk').style.maxWidth = '430px'; } },
sKod: { tj: 'Kod Rahsia', sp: '4.6.1', hlm: 168, c: 'Kira dahulu. Tekan untuk buka huruf.', m() {
  const X = [['1 tahun 4 bulan + 7 bulan', S1(16 + 7, TB), 'A'], ['5 jam 55 minit − 3 jam 5 minit', S1(jm(5, 55) - jm(3, 5), JM), 'G'], ['4 × 25 tahun', '100 tahun', 'I'], ['108 tahun ÷ 6', `${108 / 6} tahun`, 'K'], ['3 tahun 4 bulan + 2 tahun 8 bulan + 46 bulan', S1(40 + 32 + 46, TB), 'L'], ['20 minggu − 9 minggu 6 hari − 1 minggu 2 hari', S1(140 - 69 - 9, WH), 'M'], ['8 × 2 hari 5 jam', S1(8 * 53, HJ), 'N'], ['235 tahun + 281 tahun', S1(516, AT), 'S'], ['13 jam 40 minit ÷ 4', S1(jm(13, 40) / 4, JM), 'U'], ['100 hari − 48 hari − 3 minggu 1 hari', S1(100 - 48 - 22, WH), 'Y']], K = [[8, 1, 10, 1, 7, 2, 3], [6, 1, 5, 1, 10, 8, 3, 1, 4, 9]], b = new Set();
  papar(`<div class="kod">${X.map((x, i) => `<button type="button" class="kad kkd" data-i="${i}"><b>${i + 1}</b><span>${x[0]}</span></button>`).join('')}</div>`); papar(`<div style="display:grid;gap:8px;justify-items:center">${K.map(r => `<div class="slt" style="gap:7px">${r.map(n => `<span class="hf" data-n="${n}">${n}</span>`).join('')}</div>`).join('')}</div>`);
  klik('.kkd', (k, i) => { if (b.has(i)) return; b.add(i); k.classList.add('ok'); k.querySelector('span').textContent = X[i][1]; k.querySelector('b').textContent = X[i][2]; P.querySelectorAll(`.hf[data-n="${i + 1}"]`).forEach(e => { e.textContent = X[i][2]; e.classList.add('on'); }); ton(440 + i * 40); cakap(`Huruf ${X[i][2]}!`); if (b.size === 10) siap('Sayangi Malaysiaku!'); });
} },
sPulau: { tj: 'Ke Pulau Perhentian', sp: '4.6.1', hlm: 170, c: 'Tiba di lapangan terbang Jam 1145.', m() {
  soal([['Tiba di jeti pukul?', '12:45 p.m.', ['11:45 a.m.', '12:45 a.m.', '12:45 p.m.'], 'Jam 1145 + 1 jam'], ['Rehat 1 jam 15 minit, kemudian naik feri. Sampai di pulau pukul?', '2:45 p.m.', ['1:45 p.m.', '2:00 p.m.', '2:45 p.m.'], '12:45 → 2:00 → 2:45'], ['Jumlah tempoh dari lapangan terbang?', '3 jam', ['2 jam 45 minit', '3 jam', '3 jam 15 minit'], '1 jam + 1 jam 15 minit + 45 minit']], `<div class="baris" style="gap:14px;flex-wrap:nowrap">${brg(G.kapal(.75), 'Lapangan terbang')}<div class="apt">van<br>1 jam${AP}</div>${brg(G.jeti(.8), 'Jeti: rehat 1 jam 15 minit')}<div class="apt">feri<br>45 minit${AP}</div>${brg(G.pulau(.8), 'Pulau')}</div>`);
} },
sCuba: { tj: 'Cuba Ini', sp: '4.6.1', hlm: 167, c: 'Kira dahulu. Kemudian pilih.', m() {
  const q = (t, j, p, x) => [`<span style="font-size:38px">${t}</span>`, j, p, x];
  soal([q('Kajian 5 minggu. Bincang 3 hari, cari maklumat 2 minggu 6 hari. Tulis laporan?', S1(35 - 3 - 20, WH), ['1 minggu 5 hari', '2 minggu 1 hari', '3 minggu 2 hari'], '5 minggu − 3 hari − 2 minggu 6 hari'), q('Ibu bekerja 8 jam 30 minit sehari. 20 hari?', `${jm(8, 30) * 20 / 60} jam`, ['160 jam', '166 jam', '170 jam'], '600 minit = 10 jam'), q('5 peringkat siap dalam 4 tahun 7 bulan. Satu peringkat?', `${v2(TB, 4, 7) / 5} bulan`, ['9 bulan', '11 bulan', '55 bulan'], '4 tahun 7 bulan = 55 bulan')]);
} },
ingat8: { tj: 'Ingat!', sp: '4.6.1', hlm: 164, c: 'Salin dalam buku.', m() { ingat(['<mark>Fahami soalan</mark> tulis maklumat dalam jadual', '<mark>Fikir cara</mark> lukis garis masa', '<mark>Selesaikan</mark> unit yang sama dahulu', '<mark>Semak</mark> guna operasi songsang']); } }
};
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Sistem 12 Jam dan 24 Jam', w: '#8FD8F7', i: muka(6, 5, null, 84), s: ['jDua', 'jGelung', 'jSebut', 'jKe24', 'jKe12', 'jGaris', 'jCuba', 'ingat1'] },
  { nama: 'Tempoh dan Anggaran Masa', w: '#FFC4D6', i: '<span style="font-size:.8em">45 minit</span>', s: ['tBola', 'tGotong', 'tKerja', 'tCuba', 'aMelaka', 'aBotol', 'aCuba', 'ingat2'] },
  { nama: 'Tukar Unit Masa', w: '#BFD9FF', i: '<span style="font-size:.7em">dekad abad</span>', s: ['kUnit', 'kHari', 'kJam', 'kMinggu', 'kBulan', 'kDekad', 'kPadan', 'ingat3'] },
  { nama: 'Tambah Masa', w: '#BFE8A8', i: '+', s: ['aReban', 'aTiga', 'aBuku', 'aTahun', 'aDekad', 'aAbad', 'aCuba2', 'ingat4'] },
  { nama: 'Tolak Masa', w: '#FFD98A', i: '−', s: ['bSabah', 'bDua', 'bMinggu', 'bTahun', 'bAbad', 'bKad', 'bCuba', 'ingat5'] },
  { nama: 'Darab Masa', w: '#A9E4E8', i: '×', s: ['dJam', 'dFasa', 'dMinggu', 'dBulan', 'dDekad', 'dAkal', 'dCuba', 'ingat6'] },
  { nama: 'Bahagi Masa', w: '#E3CCFF', i: '÷', s: ['gFasa', 'gMinggu', 'gTahun', 'gSalah', 'gDekad', 'gAbad', 'gCuba', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['sTerbang', 'sTanda', 'sUmur', 'sKod', 'sPulau', 'sCuba', 'ingat8'] }
];
mulaNota();
