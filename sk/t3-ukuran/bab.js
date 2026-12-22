'use strict';
/* Tahun 3 · Bab 6: Ukuran dan Sukatan. Buku teks Jilid 2 hlm 49–84.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 3 · Bab 6', tajuk: 'Ukuran dan Sukatan' };
/* ==================== BENTUK LAZIM ====================
   Blok ini sama dalam t3-wang, t3-masa dan t3-ukuran. Semua digit, simpanan dan kumpul semula dikira di sini, bukan ditaip.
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
  if (U.rm) s += teks(g.kiri + 2, y, 'RM', 34, w, 'start');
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
    if (k === 0 && hutang) String(at - 1).padStart(pj(at), '0').split('').reverse().map(Number).forEach((x, p) => g1.ganti(p, x, hutang)), at -= 1;
    let blok = false;
    if (k === 1 && at < bw) { // pinjam satu unit besar
      hutang = []; const N = at + U.r; blok = U.r !== 1000;
      if (blok) { while (g1.D.length < 2) { g1.D.push(0); g1.lap.push(0); } g1.ganti(1, Math.floor(N / 10), mula); g1.ganti(0, N % 10, mula); }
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
  const S = kerja.map(z => z.m ? { n: z.n, s: z.m.map(t => { const x = g.X(t.k, t.p), y = y0 - 8 - t.l * 30; const yc = t.l === 1 ? y0 - 14 : y0 - 8 - (t.l - 1) * 30 - 9; return teks(x, y, t.t, 27, MR) + (t.c ? grs(x - 13, yc + 11, x + 13, yc - 11, '#E0303F', 3.5) : ''); }).join('') }
    : { d: z.d, n: z.n, s: teks(g.X(z.k, z.p), yj, z.d) + (z.p === 0 && g.ux[z.k] ? teks(g.ux[z.k], yj, U.u[z.k], 30, '#4C5A75', 'start') : '') });
  return { ...bungkus(g, yj + 18, T, S), hasil: J, semak: `Semak: ${nilai1(J, U)} + ${nilai1(b, U)} = ?` };
}
/* bahagi cara panjang: turunkan digit dengan anak panah; baki unit besar ditukar kepada unit kecil */
function bahagi(U, v, k) {
  const A = pecah(v, U), wang = U.rm && U.r, dua = U.r && !wang, kiri = pj(k) * 24 + (k >= 1000 ? 12 : 0) + 34, RB = 44;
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
  let T = baris1(v, Y(1), dua && !A[1] ? U : U, g) + teks(kiri - 26, Y(1), f(k), 40, DK, 'end') + `<path d="M${kiri - 16} ${Y(1) + 10}q14 -22 0 -46H${g.w - 6}" fill="none" stroke="${DK}" stroke-width="4"/>` + un(0, Y(0)) + (U.r ? un(1, Y(0)) : '') + (U.rm ? teks(g.kiri + 2, Y(0), 'RM', 34, DK, 'start') + (U.r ? teks(g.dot, Y(0), '.') : '') : '');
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
const letak = (o, w, tajuk) => `<div class="kr${w.length > 1 && !o.sisi ? ' tegak' : ''}"><div class="kk">${o.g || ''}<div class="ayt">${o.a}</div>${(o.t || []).map(h => `<div class="ayt lgkh tutupL">${h}</div>`).join('')}${w.length > 1 && !o.sisi ? '' : `<div class="jw tutupL">${H(rapat(o.j))}</div>`}</div><div class="pks">${w.map((x, i) => (i && !o.asing && !(o.putus === i) ? AP : '') + `<div class="pk">${o.lbl ? `<b class="cr">${o.lbl[i]}</b>` : ''}${x.svg}</div>`).join('')}${w.length > 1 && !o.sisi ? `<div class="jw tutupL">${H(rapat(o.j))}</div>` : ''}</div></div>`;
// guru mendedah selangkah demi selangkah. o: { g gambar, a ayat, k: [kerja], j jawapan akhir, langkah tambahan }
function kira(o) {
  const w = o.k, e = papar(letak(o, w)), svg = [...e.querySelectorAll('svg.lz')], maks = o.maks || (w.length > 1 && !o.sisi ? 285 : 430); saizLz(e, maks);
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
// lengkapkan cerita: {jawapan} dalam teks jadi petak kosong. X: [[ayat matematik, cerita, [pilihan]]]
function cerita(X) {
  const ini = kini; let n = 0;
  const cr = () => { const [at, Y, pil] = X[n], w = papar(`<div style="display:grid;gap:22px;justify-items:center">${B2(at)}<div class="ayt" style="max-width:1080px;line-height:1.7">${Y.replace(/\{(.*?)\}/g, '<span class="lb kos" data-j="$1" style="min-width:130px;min-height:56px;font-size:34px">?</span>')}</div><div class="baris">${kocok(pil).map(p => `<button type="button" class="kad kata" data-v="${p}" style="font-size:32px">${p}</button>`).join('')}</div></div>`), K = [...w.querySelectorAll('.kos')]; let j = 0; K[0].classList.add('kini');
    w.querySelectorAll('button').forEach(b => b.onclick = () => { if (j >= K.length || b.disabled) return; if (b.dataset.v !== K[j].dataset.j) { goyang(b); return silap('Lihat ayat matematik.'); } K[j].className = 'lb muncul'; K[j].style.background = '#C9F2C2'; K[j].textContent = b.dataset.v; b.disabled = true; b.style.visibility = 'hidden';
      if (++j < K.length) { K[j].classList.add('kini'); return betul(); } if (++n === X.length) return siap(); betul(); setTimeout(() => { if (kini !== ini) return; w.remove(); cakap('Lagi satu cerita!'); cr(); }, 1500); }); };
  cr();
}
// soalan dengan rajah tetap di sebelah kiri. Q: [[teks, jawapan, [pilihan], petunjuk, kiri baharu?]]
function soalSisi(kiri, Q) {
  let q = 0; const ini = kini, w = papar(`<div class="ss"><div class="sk">${kiri}</div><div class="sn"></div></div>`), n = w.lastElementChild;
  const tanya = () => { const [t, j, p, tip, k] = Q[q]; if (k) w.firstElementChild.innerHTML = k; let kunci = false; n.innerHTML = `<div class="tny" style="font-size:40px">${t}</div>${p.map(x => `<button type="button" class="kad" style="font-size:34px" data-v="${x}">${x}</button>`).join('')}`;
    n.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (kunci) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(tip); } kunci = true; b.classList.add('ok'); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, 1300); } }); };
  tanya();
}
const Um = { u: ['m'] }, Uc = { u: ['cm'] }, MC = { u: ['m', 'cm'], r: 100, w: 2 }, Uk = { u: ['kg'] }, Ug = { u: ['g'] }, KG = { u: ['kg', 'g'], r: 1000, w: 3 }, Ul = { u: ['ℓ'] }, Ux = { u: ['mℓ'] }, LM = { u: ['ℓ', 'mℓ'], r: 1000, w: 3 };
const mc = (a, b) => a * 100 + b, kg = (a, b) => a * 1000 + b, n1 = nilai1;
// penukaran unit selangkah demi selangkah: pecahkan, tukar, gabung
const BI = '#1668B8', wa = (t, w) => `<span style="color:${w};white-space:nowrap">${t}</span>`;
function pecahUnit(kiri, soalan, a, b, c, d, hasil, tip) {
  belajar([() => papar(`<div class="kr"><div>${kiri}</div><div class="kk pu"><div class="ayt">${soalan} = ${KT}</div></div></div>`), () => { P.querySelector('.pu').insertAdjacentHTML('beforeend', `<div class="ayt muncul">= ${wa(a, BI)} + ${wa(b, MR)}</div>`); cakap('Pecahkan dahulu.'); }, () => { P.querySelector('.pu').insertAdjacentHTML('beforeend', `<div class="ayt muncul">= ${wa(c, BI)} + ${wa(d, MR)}</div>`); cakap(tip); }, () => { P.querySelector('.pu').insertAdjacentHTML('beforeend', H(`${soalan} = ${hasil}`)); cakap('Sebut kedua-dua ukuran!'); }]);
}
/* ---------- gambar ---------- */
const lbl = (g, t) => brg(g, t), ulang = (n, g) => `<div class="baris" style="gap:8px">${Array.from({ length: n }, () => g).join('')}</div>`;
const G = {
  kura: s => gb(110, 70, '<path d="M16 48Q18 10 54 10t38 38z" fill="#3FA84A"/><path d="M36 46 44 18M54 46V12M72 46 64 18M20 36h68" stroke="#1F7A3A" stroke-width="4"/><circle cx="98" cy="40" r="11" fill="#A9DC7A"/><circle cx="102" cy="37" r="2.5" fill="#23304A"/><path d="M28 50v12M76 50v12" stroke="#A9DC7A" stroke-width="12" stroke-linecap="round"/>', s),
  arnab: s => gb(100, 90, '<ellipse cx="42" cy="62" rx="30" ry="20" fill="#F2D3B0"/><circle cx="76" cy="46" r="17" fill="#F2D3B0"/><ellipse cx="66" cy="18" rx="6" ry="17" fill="#F2D3B0"/><ellipse cx="80" cy="17" rx="6" ry="17" fill="#E9B98C"/><circle cx="82" cy="43" r="3" fill="#23304A"/><circle cx="10" cy="56" r="8" fill="#fff"/><path d="M24 80h20M56 80h18" stroke="#D9A97A" stroke-width="8" stroke-linecap="round"/>', s),
  utan: s => gb(150, 210, '<path d="M30 92Q6 130 22 176M120 92q24 38 8 84" stroke="#C9591B" stroke-width="22" fill="none" stroke-linecap="round"/><ellipse cx="75" cy="126" rx="42" ry="54" fill="#E0702A"/><path d="M56 170v28M94 170v28" stroke="#C9591B" stroke-width="22" stroke-linecap="round"/><circle cx="75" cy="48" r="40" fill="#E0702A"/><ellipse cx="75" cy="56" rx="28" ry="26" fill="#F7C9A0"/><circle cx="64" cy="46" r="4" fill="#23304A"/><circle cx="86" cy="46" r="4" fill="#23304A"/><path d="M62 66q13 10 26 0" stroke="#23304A" stroke-width="4" fill="none" stroke-linecap="round"/>', s),
  rumah: (w, s) => gb(90, 110, `<path d="M45 4 4 36h82z" fill="#8A3A2A"/><path d="M8 36h74v70H8z" fill="${w}"/><path d="M16 44h22v16H16zM52 44h22v16H52zM16 68h22v14H16z" fill="#fff"/><path d="M52 70h22v36H52z" fill="#5A3414"/>`, s),
  gunung: (w, h) => gb(200, 200, `<path d="M4 196 ${100} ${196 - h} 196 196z" fill="${w}"/><path d="M${100 - 96 * .22} ${196 - h * .78} 100 ${196 - h}l${96 * .22} ${h * .22}q-12 10-21 0-10 12-21 0z" fill="#fff"/>`),
  beras: s => gb(76, 96, '<path d="M12 12h52l6 80H6z" fill="#fff" stroke="#8895AE" stroke-width="4"/><path d="M12 12h52v12H12z" fill="#3FA84A"/><path d="M38 40v36M38 50q-12-2-12-12 12 0 12 12zM38 62q12-2 12-12-12 0-12 12z" stroke="#C98A00" stroke-width="3" fill="#FFD23F"/>', s),
  jem: s => gb(70, 90, '<rect x="12" y="4" width="46" height="16" rx="5" fill="#3FA84A"/><rect x="6" y="20" width="58" height="66" rx="12" fill="#E0303F"/><rect x="6" y="38" width="58" height="26" fill="#fff"/><path d="M35 42q12 0 8 10-4 8-8 9-4-1-8-9-4-10 8-10z" fill="#E0303F"/>', s),
  oat: s => gb(70, 90, '<path d="M6 8h58v78H6z" fill="#F0902A"/><path d="M6 8h58v16H6z" fill="#1D5F8F"/><ellipse cx="35" cy="58" rx="20" ry="13" fill="#FFF6E3"/><path d="M15 58h40q-4 18-20 18T15 58z" fill="#fff"/>', s),
  kerepek: (w, s) => gb(76, 96, `<path d="M8 6h60l-5 12v64l5 10H8l5-10V18z" fill="${w}"/><ellipse cx="38" cy="58" rx="19" ry="13" fill="#FFE27A" stroke="#D99A00" stroke-width="3"/>`, s),
  kambing: s => gb(120, 96, '<path d="M36 70v20M50 72v18M78 72v18M90 70v20" stroke="#6B3F1A" stroke-width="8"/><ellipse cx="62" cy="54" rx="38" ry="22" fill="#A8703A"/><path d="M92 46 104 18l12 12-8 14z" fill="#A8703A"/><path d="M104 18q-4-14-14-12M108 18q0-14-8-14" stroke="#5A3414" stroke-width="5" fill="none"/><circle cx="107" cy="27" r="2.5" fill="#23304A"/><path d="M108 42v10" stroke="#fff" stroke-width="6"/>', s),
  biri: s => gb(110, 90, '<path d="M36 66v18M74 66v18" stroke="#5B6680" stroke-width="8"/><g fill="#fff"><circle cx="34" cy="44" r="18"/><circle cx="54" cy="34" r="20"/><circle cx="74" cy="44" r="18"/><circle cx="54" cy="56" r="19"/></g><ellipse cx="92" cy="40" rx="13" ry="15" fill="#5B6680"/><circle cx="96" cy="37" r="2.5" fill="#fff"/>', s),
  lala: s => gb(110, 80, '<path d="M8 22h94l-10 54H18z" fill="#fff" stroke="#8895AE" stroke-width="4"/><g fill="#C98A4B" stroke="#8A5A2B" stroke-width="3"><path d="M16 26q12-22 24 0zM38 24q14-24 28 0zM64 26q14-22 26 0z"/></g>', s),
  botol: (w, s, t = '') => gb(80, 120, `<path d="M28 6h24v14H28z" fill="#23304A"/><path d="M28 20h24q0 14 14 22v66q0 8-8 8H22q-8 0-8-8V42q14-8 14-22z" fill="${w}"/><path d="M14 58h52v32H14z" fill="#fff"/>${t ? teks(40, 82, t, 22) : ''}`, s),
  jag: s => gb(100, 110, '<path d="M14 10h60l-6 92H20z" fill="#D8F2FF" stroke="#5B8FB0" stroke-width="5"/><path d="M17 50h54l-3 49H20z" fill="#F58AB0"/><path d="M72 24q24 0 20 26t-24 26" fill="none" stroke="#5B8FB0" stroke-width="7"/>', s),
  gelas: s => gb(60, 80, '<path d="M8 6h44l-6 70H14z" fill="#D8F2FF" stroke="#5B8FB0" stroke-width="4"/><path d="M11 32h38l-4 42H15z" fill="#9FD67A"/>', s),
  mentega: s => gb(110, 70, '<path d="M8 24 26 8h76L84 24z" fill="#FFF0A8"/><path d="M8 24h76v40H8z" fill="#FFD23F"/><path d="M84 24 102 8v40L84 64z" fill="#E0AE1A"/>', s),
  reben: (w, s) => gb(110, 80, `<path d="M58 40q30 0 44 26" stroke="${w}" stroke-width="16" fill="none"/><circle cx="44" cy="40" r="34" fill="${w}"/><circle cx="44" cy="40" r="22" fill="#fff"/><circle cx="44" cy="40" r="8" fill="#8895AE"/>`, s)
};
/* ---------- penimbang dan bikar: dilukis ikut skala ---------- */
function timbang(g, maks = 5000) { // muka penimbang 0 hingga 5 kg
  const s = g / maks * 300 - 150, p = (a, r) => [150 + r * Math.sin(a * Math.PI / 180), 176 - r * Math.cos(a * Math.PI / 180)].map(x => x.toFixed(1)).join(' ');
  return `<svg class="gb" width="330" height="330" viewBox="0 0 300 300" role="img" aria-label="Penimbang menunjukkan ${n1(g, KG)}"><path d="M40 20h220l-16 22H56z" fill="#8895AE"/><path d="M130 42h40v16h-40z" fill="#5B6680"/><rect x="30" y="56" width="240" height="238" rx="40" fill="#3C8DDB"/><circle cx="150" cy="176" r="106" fill="#fff"/>${Array.from({ length: 11 }, (_, i) => { const a = i * 30 - 150, [x, y] = p(a, 72).split(' '); return `<path d="M${p(a, i % 2 ? 94 : 88)}L${p(a, 102)}" stroke="${DK}" stroke-width="${i % 2 ? 3 : 5}"/>${i % 2 ? '' : teks(x, +y + 9, i / 2, 27)}`; }).join('')}${teks(150, 252, 'kg', 24)}<path d="M150 176L${p(s, 84)}" stroke="#E0303F" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="176" r="10" fill="${DK}"/></svg>`;
}
function bikar(v, maks = 1000, w = '#F2D3A0') {
  const y = x => 270 - x / maks * 220;
  return `<svg class="gb" width="260" height="330" viewBox="0 0 240 300" role="img" aria-label="Bikar berisi ${v} mililiter"><rect x="34" y="${y(v)}" width="172" height="${270 - y(v) + 6}" fill="${w}"/><path d="M24 14q10 6 10 20v232q0 14 14 14h144q14 0 14-14V34q0-12 10-20" fill="none" stroke="#5B8FB0" stroke-width="7" stroke-linecap="round"/>${[1, 2, 3, 4, 5].map(i => { const q = i * maks / 5; return grs(38, y(q), 74, y(q), DK, 4) + teks(82, y(q) + 9, q === 1000 ? '1 000' : q, 27, DK, 'start'); }).join('')}${teks(192, 40, 'mℓ', 24)}</svg>`;
}
/* ==================== SLAID ==================== */
const pmb = (t, d) => `<button type="button" class="bt" data-t="${t}" style="min-width:170px">${d}</button>`;
const A = {
/* 1 tukar panjang */
uKura: { tj: '3 m = ? cm', sp: '6.1.1', hlm: 50, c: 'Tekan. Kura-kura jalan 1 m.', m() {
  let n = 0; const X = i => 60 + i * 300;
  papar('<div class="trk"></div>'); papar('<div class="besar" style="font-size:60px"></div>'); papar('<button type="button" class="bt u" id="jl">Jalan 1 m</button>');
  const l = () => { P.children[1].innerHTML = `<svg class="gb" width="1080" height="210" viewBox="0 0 1080 210" role="img" aria-label="Trek 3 meter"><rect y="60" width="1080" height="90" fill="#E9744A"/><path d="M0 62h1080M0 148h1080" stroke="#fff" stroke-width="5"/>${grs(X(3) + 6, 20, X(3) + 6, 150, '#fff', 10)}<path d="M${X(3) + 6} 18h60v34h-60z" fill="#E0303F"/>${[0, 1, 2, 3].map(i => grs(X(i), 150, X(i), 168) + (i && i <= n ? teks(X(i), 200, `${i}00 cm`, 30, MR) : '')).join('')}${[0, 1, 2].map(i => teks(X(i) + 150, 200, '1 m', 28)).join('')}<g transform="translate(${X(n) - 100} 74)">${G.kura(1)}</g></svg>`; P.children[2].textContent = n ? `${n} m = ${n}00 cm` : '0 m'; }; l();
  $('#jl').onclick = () => { if (n === 3) return; n++; ton(450 + n * 80); l(); cakap(`${n} m = ${n} × 100 cm`); if (n === 3) { $('#jl').remove(); siap('Tukar m kepada cm: darab 100.'); } };
} },
uArnab: { tj: '9 m 20 cm = ? cm', sp: '6.1.1', hlm: 50, c: '9 m dahulu. Darab 100!', m() { pecahUnit(G.arnab(2), '9 m 20 cm', '9 m', '20 cm', '900 cm', '20 cm', '920 cm', '9 × 100 cm = 900 cm'); } },
uTali: { tj: '400 cm = ? m', sp: '6.1.1', hlm: 51, c: 'Potong setiap 100 cm.', m() {
  let n = 0; papar('<div></div>'); papar('<div class="besar" style="font-size:60px"></div>'); papar('<button type="button" class="bt u" id="pt">Potong 100 cm</button>');
  const l = () => { P.children[1].innerHTML = `<svg class="gb" width="1040" height="120" viewBox="0 0 1040 120" role="img" aria-label="Tali 400 cm">${[0, 1, 2, 3].map(i => { const x = i < n ? 20 + i * 258 : 20 + n * 258 + (i - n) * 226; return `<path d="M${x} 40h226" stroke="#D9A066" stroke-width="26"/><path d="M${x + 6} 50l14-20m16 20 14-20m16 20 14-20m16 20 14-20m16 20 14-20m16 20 14-20m16 20 14-20" stroke="#8A5A2B" stroke-width="4"/>${i < n ? teks(x + 113, 100, '1 m', 34, MR) : ''}`; }).join('')}${n < 4 ? teks(20 + n * 258 + (4 - n) * 113, 100, `${(4 - n) * 100} cm`, 34) : ''}</svg>`; P.children[2].textContent = n === 4 ? '400 cm = 4 m' : `${n} m`; }; l();
  $('#pt').onclick = () => { if (n === 4) return; n++; ton(450 + n * 70); l(); if (n === 4) { $('#pt').remove(); siap('400 ÷ 100 = 4. Tukar cm kepada m: bahagi 100.'); } else cakap(`${n}00 cm = ${n} m`); };
} },
uUtan: { tj: 'Tinggi Orang Utan', sp: '6.1.1', hlm: 51, c: 'Tinggi 150 cm. Berapa m dan cm?', m() { pecahUnit(`<div class="baris" style="gap:10px;flex-wrap:nowrap">${G.utan(1.5)}<svg class="gb" width="130" height="315" viewBox="0 0 130 315" aria-hidden="true">${grs(20, 12, 20, 303, '#E0303F')}${grs(6, 12, 34, 12, '#E0303F')}${grs(6, 303, 34, 303, '#E0303F')}${teks(34, 168, '150 cm', 28, DK, 'start')}</svg></div>`, '150 cm', '100 cm', '50 cm', '1 m', '50 cm', '1 m 50 cm', '100 cm sama dengan 1 m.'); } },
uPita: { tj: 'Pita Ukur', sp: '6.1.1', hlm: 51, c: 'Tarik pita sampai ukuran betul.', m() {
  const Q = [150, 210, 300]; let q = 0, v = 0, k = false; const ini = kini;
  papar('<div class="hasil"></div>'); papar('<div></div>'); papar(`<div class="baris">${pmb(100, '+ 1 m')}${pmb(10, '+ 10 cm')}${pmb(-10, '− 10 cm')}</div>`);
  const l = () => { const X = c => 150 + c * 2.8; P.children[1].innerHTML = `Tarik ${n1(Q[q], MC)}`; P.children[2].innerHTML = `<svg class="gb" width="1080" height="190" viewBox="0 0 1080 190" role="img" aria-label="Pita ukur ${v} cm"><path d="M150 66H${X(v)}v60H150z" fill="#FFD23F" stroke="#C98A00" stroke-width="4"/>${Array.from({ length: v / 10 + 1 }, (_, i) => i ? grs(X(i * 10), 66, X(i * 10), i % 10 ? 82 : 98, i % 10 ? DK : '#E0303F', i % 10 ? 3 : 6) + (i % 10 ? '' : teks(X(i * 10) - (i * 10 === v ? 22 : 0), 122, `${i / 10} m`, 24, '#A8001F')) : '').join('')}<rect x="20" y="40" width="136" height="112" rx="26" fill="#3A4668"/><circle cx="88" cy="96" r="34" fill="#FFC21A"/>${teks(X(v) + (v > 240 ? -40 : 24), 40, `${v} cm`, 36, MR, v > 240 ? 'middle' : 'start')}</svg>`; }; l();
  klik('[data-t]', b => { if (k) return; const x = v + +b.dataset.t; if (x < 0 || x > 300) { goyang(b); return; } v = x; ton(400 + v); l(); cakap(`${v} cm = ${n1(v, MC) || '0 cm'}`); if (v !== Q[q]) return; k = true; if (++q === 3) { q--; siap(`300 cm = 3 m`); } else { betul(`${v} cm = ${n1(v, MC)}. Betul!`); setTimeout(() => { if (kini !== ini) return; k = false; l(); }, 1700); } });
} },
uCuba: { tj: 'Cuba Ini', sp: '6.1.1', hlm: 51, c: 'm ke cm darab 100. cm ke m bahagi 100.', m() { soal([['7 m = ? cm', '700 cm', ['70 cm', '700 cm', '7 000 cm']], ['60 m = ? cm', '6 000 cm', ['600 cm', '6 000 cm', '60 000 cm']], ['200 cm = ? m', '2 m', ['2 m', '20 m', '200 m']], ['7 m 23 cm = ? cm', '723 cm', ['30 cm', '723 cm', '7 023 cm'], '700 cm + 23 cm'], ['808 cm = ?', '8 m 8 cm', ['8 m 8 cm', '8 m 80 cm', '80 m 8 cm'], '800 cm + 8 cm'], ['106 cm = ?', '1 m 6 cm', ['1 m 6 cm', '1 m 60 cm', '10 m 6 cm'], '100 cm + 6 cm']]); } },
ingat1: { tj: 'Ingat!', sp: '6.1.1', hlm: 50, c: 'Salin dalam buku.', m() { ingat(['<mark>1 m = 100 cm</mark>', 'm kepada cm: <mark>darab 100</mark>', 'cm kepada m: <mark>bahagi 100</mark>', '9 m 20 cm = 900 cm + 20 cm = 920 cm']); } },
/* 2 tambah tolak panjang */
pZoo: { tj: 'Jarak di Zoo', sp: '6.1.2', hlm: 52, c: 'Dari kuda ke zirafah, lalu kuda belang.', m() {
  const t = (x, y, a, w) => `<circle cx="${x}" cy="${y}" r="14" fill="${w}"/>${a}`;
  kira({ g: `<svg class="gb" width="500" height="241" viewBox="0 0 580 280" role="img" aria-label="Peta zoo">${`<path d="M80 150 290 60 500 150 290 230z" fill="#A9DC7A" stroke="#fff" stroke-width="16" stroke-linejoin="round"/><path d="M500 150 290 60 80 150" fill="none" stroke="#E0303F" stroke-width="5" stroke-dasharray="14 9"/>`}${t(80, 150, teks(70, 196, 'zirafah', 27), '#F0902A')}${t(290, 60, teks(290, 34, 'kuda belang', 27), '#23304A')}${t(500, 150, teks(508, 196, 'kuda', 27), '#8A5A2B')}${t(290, 230, teks(290, 272, 'gajah', 27), '#8895AE')}${teks(446, 92, '453 m', 28, '#A8001F')}${teks(132, 92, '390 m', 28, '#A8001F')}${teks(130, 232, '372 m', 25)}${teks(450, 232, '560 m', 25)}</svg>`, a: S2(`453 m + 390 m = ${KT}`), k: [tambah(Um, 453, 390)], j: '843 m' });
} },
pJarak: { tj: 'Dari Merah ke Hijau', sp: '6.1.2', hlm: 53, c: 'Jawab dalam m dan cm.', m() {
  const b = (x, y, w) => `<path d="M${x} ${y}V${y - 62}" stroke="${DK}" stroke-width="6"/><path d="M${x + 3} ${y - 62}l44 15-44 15z" fill="${w}"/>`;
  kira({ g: `<svg class="gb" width="560" height="200" viewBox="0 0 560 200" role="img" aria-label="Laluan 54 cm, 97 cm dan 83 cm"><path d="M40 90 160 150 340 60 490 140" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round"/><path d="M40 90 160 150 340 60 490 140" fill="none" stroke="#8A5A2B" stroke-width="4" stroke-dasharray="10 8"/>${b(40, 90, '#E0303F')}${b(490, 140, '#3FA84A')}${teks(70, 156, '54 cm', 28)}${teks(286, 144, '97 cm', 28)}${teks(452, 84, '83 cm', 28)}</svg>`, a: S2(`54 cm + 97 cm + 83 cm = ${KT}`), k: [tambah(Uc, 54, 97, 83)], j: '234 cm = 200 cm + 34 cm<br>= 2 m 34 cm', c2: '200 cm sama dengan 2 m.' });
} },
pTukar: { tj: '183 cm? Tukar!', sp: '6.1.2', hlm: 53, c: 'cm cukup 100? Tukar jadi 1 m.', m() { kira({ a: '87 cm +<br>1 m 64 cm +<br>1 m 32 cm', k: [tambah(MC, 87, mc(1, 64), mc(1, 32))], j: '3 m 83 cm' }); } },
pGunung: { tj: 'Beza Tinggi Gunung', sp: '6.1.3', hlm: 54, c: 'Gunung mana lebih tinggi?', m() { const h = v => v / 2423 * 180; kira({ g: `<div class="baris" style="align-items:flex-end;gap:14px;flex-wrap:nowrap">${lbl(G.gunung('#5B8F5A', h(2423)), 'Murud 2 423 m')}${lbl(G.gunung('#8A7A5A', h(1276)), 'Ledang 1 276 m')}</div>`, a: S2(`2 423 m − 1 276 m = ${KT}`), k: [tolak(Um, 2423, 1276)], j: 'Beza 1 147 m' }); } },
pPinjam: { tj: '58 cm Tidak Cukup', sp: '6.1.3', hlm: 55, c: '58 cm tolak 77 cm? Tukar 1 m!', m() { kira({ a: S2('30 m 58 cm − 23 m 77 cm') + `<br>= ${KT}`, k: [tolak(MC, mc(30, 58), mc(23, 77))], j: '6 m 81 cm' }); } },
pTiga: { tj: '6 m − 3 m 24 cm − 96 cm', sp: '6.1.3', hlm: 55, c: 'Tukar semua kepada cm dahulu.', m() { kira({ a: `${wa('6 m = 600 cm', BI)} <span style="margin-left:40px">${wa('3 m 24 cm = 324 cm', MR)}</span>`, k: [tolak(Uc, 600, 324), tolak(Uc, 276, 96)], j: '180 cm' }); } },
pCuba: { tj: 'Cuba Ini', sp: '6.1.2', hlm: 53, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '30 m 27 cm +<br>11 m 36 cm', k: tambah(MC, mc(30, 27), mc(11, 36)), j: '41 m 63 cm' }, { a: '13 m 78 cm −<br>6 m 90 cm', k: tolak(MC, mc(13, 78), mc(6, 90)), j: '6 m 88 cm' }]); } },
pCuba2: { tj: 'Cuba Ini', sp: '6.1.3', hlm: 55, c: 'Kira dahulu. Kemudian pilih.', m() { soal([['84 cm + 79 cm + 105 cm', n1(268, MC), ['2 m 68 cm', '26 m 8 cm', '2 m 58 cm'], '268 cm = 200 cm + 68 cm'], ['37 m 85 cm + 2 m 15 cm = ? cm', '4 000 cm', ['400 cm', '3 900 cm', '4 000 cm'], '85 cm + 15 cm = 1 m'], ['50 m − 24 m 70 cm − 89 cm = ? cm', `${f(5000 - 2470 - 89)} cm`, ['2 441 cm', '2 530 cm', '2 619 cm'], '5 000 cm − 2 470 cm dahulu.'], ['Beza 90 m 5 cm dengan 72 m 80 cm', n1(mc(90, 5) - mc(72, 80), MC), ['17 m 25 cm', '18 m 25 cm', '18 m 75 cm'], '90 m 5 cm = 89 m 105 cm']]); } },
ingat2: { tj: 'Ingat!', sp: '6.1.3', hlm: 55, c: 'Salin dalam buku.', m() { ingat(['Kira <mark>unit yang sama</mark>', 'Tambah: 183 cm = <mark>1 m 83 cm</mark>', 'Tolak: cm tidak cukup? <mark>1 m = 100 cm</mark>', '30 m 58 cm = 29 m 158 cm']); } },
/* 3 darab bahagi panjang */
dTiang: { tj: 'Jarak Papan Tanda', sp: '6.1.4', hlm: 56, c: '5 tiang. Ada berapa jarak?', m() { kira({ g: `<svg class="gb" width="590" height="190" viewBox="0 0 590 190" role="img" aria-label="Lima tiang, setiap jarak 15 meter">${[0, 1, 2, 3, 4].map(i => `<path d="M${50 + i * 122} 76v66" stroke="#8A5A2B" stroke-width="10"/><rect x="${8 + i * 122}" y="8" width="84" height="70" rx="10" fill="${['#C76BC0', '#3C8DDB', '#3FA84A', '#FFC21A', '#F0702A'][i]}"/>${teks(50 + i * 122, 56, i + 1, 36, '#fff')}${i < 4 ? grs(58 + i * 122, 128, 164 + i * 122, 128, '#E0303F') + teks(111 + i * 122, 168, '15 m', 27) : ''}`).join('')}</svg>`, a: S2(`4 × 15 m = ${KT}`), k: [darab(Um, 15, 4)], j: '60 m', c2: '5 tiang, tetapi 4 jarak sahaja!' }); } },
dTukar: { tj: '5 × 84 cm', sp: '6.1.4', hlm: 56, c: 'Tukar jawapan kepada m dan cm.', m() { kira({ a: S2(`5 × 84 cm = ${KT}`), k: [darab(Uc, 84, 5)], j: '420 cm = 400 cm + 20 cm<br>= 4 m 20 cm' }); } },
dRumah: { tj: 'Sederet Rumah Teres', sp: '6.1.4', hlm: 57, c: 'Sebuah rumah 6 m 80 cm.', m() { kira({ g: `<div class="baris" style="gap:0">${['#FFC21A', '#3C8DDB', '#7ED36B', '#F0702A', '#B07AE0', '#2FA79B'].map(w => G.rumah(w, .95)).join('')}</div>`, a: S2(`6 × 6 m 80 cm = ${KT}`), k: [darab(MC, mc(6, 80), 6)], j: '40 m 80 cm' }); } },
bGerabak: { tj: 'Panjang Satu Gerabak', sp: '6.1.5', hlm: 58, c: '7 gerabak, 14 m.', m() { kira({ g: `<svg class="gb" width="560" height="120" viewBox="0 0 560 120" role="img" aria-label="Kereta api tujuh gerabak">${Array.from({ length: 7 }, (_, i) => `<rect x="${6 + i * 79}" y="20" width="72" height="50" rx="8" fill="${['#E0303F', '#FFC21A', '#3FA84A', '#3C8DDB', '#B07AE0', '#F0902A', '#2FA79B'][i]}"/><rect x="${18 + i * 79}" y="30" width="20" height="18" rx="4" fill="#fff"/><rect x="${44 + i * 79}" y="30" width="20" height="18" rx="4" fill="#fff"/><circle cx="${24 + i * 79}" cy="76" r="9" fill="${DK}"/><circle cx="${60 + i * 79}" cy="76" r="9" fill="${DK}"/>`).join('')}${grs(8, 98, 552, 98, '#E0303F')}</svg>`, a: S2(`14 m ÷ 7 = ${KT}`), k: [bahagi(Um, 14, 7)], j: 'Satu gerabak 2 m' }); } },
bDua: { tj: 'Bahagi cm', sp: '6.1.5', hlm: 58, c: 'Bahagi, darab, tolak, turunkan.', m() { kira({ sisi: 1, asing: 1, a: '', lbl: ['760 cm ÷ 4', '960 cm ÷ 8'], k: [bahagi(Uc, 760, 4), bahagi(Uc, 960, 8)], j: '190 cm<br>120 cm = 1 m 20 cm', c2: 'Semak: 4 × 190 = 760, 8 × 120 = 960', maks: 370 }); } },
bKandang: { tj: 'Kandang Kuda', sp: '6.1.5', hlm: 59, c: '3 bahagian sama panjang.', m() { kira({ g: `<svg class="gb" width="420" height="110" viewBox="0 0 420 110" role="img" aria-label="Kandang tiga bahagian">${[0, 1, 2].map(i => `<path d="M${10 + i * 133} 20v80M${10 + i * 133} 40h133M${10 + i * 133} 72h133" stroke="#8A5A2B" stroke-width="9"/>${teks(76 + i * 133, 66, '?', 32, MR)}`).join('')}<path d="M409 20v80" stroke="#8A5A2B" stroke-width="9"/></svg>`, a: S2(`17 m 40 cm ÷ 3 = ${KT}`), k: [bahagi(MC, mc(17, 40), 3)], j: '5 m 80 cm' }); } },
dCuba: { tj: 'Cuba Ini', sp: '6.1.4', hlm: 57, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '3 × 6 m 34 cm', k: darab(MC, mc(6, 34), 3), j: '19 m 2 cm' }, { a: '1 040 cm ÷ 5', k: bahagi(Uc, 1040, 5), j: '208 cm', c: 'Isi dari kiri.' }]); } },
dCuba2: { tj: 'Cuba Ini', sp: '6.1.5', hlm: 59, c: 'Kira dahulu. Kemudian pilih.', m() { soal([['5 × 18 m = ? cm', `${f(5 * 18 * 100)} cm`, ['90 cm', '900 cm', '9 000 cm'], '90 m × 100'], ['864 cm ÷ 8', n1(864 / 8, MC), ['1 m 8 cm', '1 m 80 cm', '18 cm'], '864 ÷ 8 = 108'], ['31 m ÷ 5', n1(3100 / 5, MC), ['6 m 1 cm', '6 m 20 cm', '6 m 2 cm'], 'Baki 1 m = 100 cm'], ['2 m ÷ 4 = ? cm', `${200 / 4} cm`, ['5 cm', '50 cm', '500 cm'], '200 cm ÷ 4']]); } },
ingat3: { tj: 'Ingat!', sp: '6.1.5', hlm: 59, c: 'Salin dalam buku.', m() { ingat(['Darab <mark>cm</mark> dahulu, kemudian <mark>m</mark>', '36 m 480 cm = <mark>40 m 80 cm</mark>', 'Bahagi <mark>m</mark> dahulu, kemudian <mark>cm</mark>', 'Baki 2 m = <mark>200 cm</mark>']); } },
/* 4 jisim */
jTimbang: { tj: 'Timbang!', sp: '6.2.1', hlm: 60, c: 'Letak pemberat sampai cukup.', m() {
  const Q = [4000, 2500]; let q = 0, v = 0, k = false; const ini = kini;
  papar(`<div class="baris" style="gap:60px"><div class="tbg"></div><div style="display:grid;gap:18px;justify-items:center;width:480px"><div class="hasil"></div><div class="besar" style="font-size:62px"></div><div class="baris"><button type="button" class="bt" data-t="1000" style="min-width:150px">+ 1 kg</button><button type="button" class="bt" data-t="500" style="min-width:150px">+ 500 g</button></div><button type="button" class="bt" data-t="0">Kosongkan</button></div></div>`);
  const l = () => { P.querySelector('.tbg').innerHTML = timbang(v); P.querySelector('.hasil').innerHTML = `Timbang ${n1(Q[q], KG)}`; P.querySelector('.besar').textContent = `${f(v)} g`; }; l();
  klik('[data-t]', b => { if (k) return; const t = +b.dataset.t; if (t && v + t > 5000) { goyang(b); return silap('Terlebih! Kosongkan dahulu.'); } v = t ? v + t : 0; ton(400 + v / 10); l(); cakap(v ? `${n1(v, KG)} = ${f(v)} g` : 'Mula semula.'); if (v !== Q[q]) return; k = true; if (++q === 2) { q--; siap('2 kg 500 g = 2 500 g'); } else { betul('4 kg = 4 × 1 000 g = 4 000 g'); setTimeout(() => { if (kini !== ini) return; k = false; v = 0; l(); cakap('Setengah kilogram = 500 g.'); }, 2200); } });
} },
jTukar: { tj: '1 400 g = ? kg ? g', sp: '6.2.1', hlm: 61, c: 'Jisim telur burung unta.', m() { pecahUnit(gb(180, 210, '<ellipse cx="90" cy="112" rx="72" ry="92" fill="#FFF3DC" stroke="#E0C79A" stroke-width="5"/><ellipse cx="66" cy="76" rx="16" ry="24" fill="#fff"/>', 1.2), '1 400 g', '1 000 g', '400 g', '1 kg', '400 g', '1 kg 400 g', '1 000 g sama dengan 1 kg.'); } },
jTambah: { tj: 'Jumlah Jisim Kerepek', sp: '6.2.2', hlm: 62, c: 'Tambah seperti nombor bulat.', m() { kira({ g: `<div class="baris">${lbl(G.kerepek('#3FA84A', 1.2), '685 g')}<span class="tmb">+</span>${lbl(G.kerepek('#F0902A', 1.4), '975 g')}</div>`, a: S2(`685 g + 975 g = ${KT}`), k: [tambah(Ug, 685, 975)], j: '1 660 g = 1 kg 660 g' }); } },
jPinda: { tj: '2 180 g? Tukar!', sp: '6.2.2', hlm: 63, c: 'g cukup 1 000? Tukar jadi kg.', m() { kira({ a: '2 kg 450 g +<br>1 kg 950 g +<br>2 kg 780 g', k: [tambah(KG, kg(2, 450), kg(1, 950), kg(2, 780))], j: '7 kg 180 g' }); } },
jTolak: { tj: 'Beza Jisim', sp: '6.2.3', hlm: 64, c: 'Kambing 100 kg. Biri-biri 66 kg.', m() { kira({ g: `<div class="baris">${lbl(G.kambing(1.4), '100 kg')}${lbl(G.biri(1.2), '66 kg')}</div>`, a: S2(`100 kg − 66 kg = ${KT}`), k: [tolak(Uk, 100, 66)], j: 'Beza 34 kg' }); } },
jPinjam: { tj: '90 g Tidak Cukup', sp: '6.2.3', hlm: 65, c: '90 g tolak 780 g? Tukar 1 kg!', m() { kira({ a: S2('7 kg 90 g − 5 kg 780 g') + `<br>= ${KT}`, k: [tolak(KG, kg(7, 90), kg(5, 780))], j: '1 kg 310 g' }); } },
jCuba: { tj: 'Cuba Ini', sp: '6.2.2', hlm: 63, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '30 kg 510 g + 920 g', k: tambah(KG, kg(30, 510), 920), j: '31 kg 430 g' }, { a: '8 kg 100 g −<br>7 kg 550 g', k: tolak(KG, kg(8, 100), kg(7, 550)), j: '550 g' }]); } },
jPilih: { tj: 'Fikir dan Pilih', sp: '6.2.3', hlm: 65, c: 'Tukar unit dengan teliti.', m() {
  soal([['7 000 g = ? kg', '7 kg', ['7 kg', '70 kg', '700 kg'], 'Bahagi 1 000.'], ['6 kg 8 g = ? g', '6 008 g', ['68 g', '6 008 g', '6 800 g'], '6 000 g + 8 g'], ['8 kg 62 g − 2 350 g', n1(kg(8, 62) - 2350, KG), ['5 kg 712 g', '6 kg 312 g'], '62 g tidak cukup untuk tolak 350 g.'], [`<span style="font-size:38px">Hadiah lebih berat daripada 120 g,<br>lebih ringan daripada 150 g. Jisimnya mungkin?</span>`, '130 g', ['110 g', '130 g', '160 g'], 'Antara 120 g dengan 150 g.']]);
} },
ingat4: { tj: 'Ingat!', sp: '6.2.1', hlm: 60, c: 'Salin dalam buku.', m() { ingat(['<mark>1 kg = 1 000 g</mark> <span>setengah kg = 500 g</span>', 'kg kepada g: <mark>darab 1 000</mark>', 'g kepada kg: <mark>bahagi 1 000</mark>', '5 kg 2 180 g = <mark>7 kg 180 g</mark>']); } },
/* 5 jisim darab bahagi */
kDua: { tj: 'Beras dan Jem', sp: '6.2.4', hlm: 66, c: '8 kampit beras. 7 botol jem.', m() { kira({ sisi: 1, asing: 1, a: `<div class="baris">${lbl(G.beras(1), '15 kg')}${lbl(G.jem(1), '482 g')}</div>`, lbl: ['8 × 15 kg', '7 × 482 g'], k: [darab(Uk, 15, 8), darab(Ug, 482, 7)], j: '120 kg<br>3 374 g', maks: 270 }); } },
kOat: { tj: '4 Peket Oat', sp: '6.2.4', hlm: 66, c: 'Jawab dalam kg.', m() { kira({ g: ulang(4, G.oat(1.1)), a: S2(`4 × 1 250 g = ${KT}`), k: [darab(Ug, 1250, 4)], j: '5 000 g = 5 kg', c2: '5 000 ÷ 1 000 = 5' }); } },
kKumpul: { tj: '9 × 2 kg 300 g', sp: '6.2.4', hlm: 67, c: '2 700 g? Tukar jadi kg!', m() { kira({ a: S2(`9 × 2 kg 300 g = ${KT}`), k: [darab(KG, kg(2, 300), 9)], j: '20 kg 700 g' }); } },
kAgih: { tj: 'Isi 5 Bungkus', sp: '6.2.5', hlm: 68, c: 'Tekan guni. Agih 15 kg kacang hijau.', m() {
  let n = 0; const T = 15; papar(`<div class="ayt">15 kg ÷ 5 = ${KT}</div>`);
  papar(`<div class="baris"><button type="button" class="kad gn" style="padding:10px 26px"></button></div>`); papar(`<div class="baris" style="gap:26px;align-items:flex-end">${'<div class="bg5"></div>'.repeat(5)}</div>`);
  const l = () => { P.querySelector('.gn').innerHTML = `${gb(130, 110, `<path d="M22 24q-18 40-10 78h106q8-38-10-78z" fill="#D9B27A"/><path d="M22 24q43 ${n < T ? -22 : 14} 86 0-43 18-86 0z" fill="#5FA83A"/>${teks(65, 78, `${T - n} kg`, 30)}`)}`; P.querySelectorAll('.bg5').forEach((e, i) => { const v = Math.floor(n / 5) + (i < n % 5 ? 1 : 0); e.innerHTML = gb(100, 130, `<path d="M20 20h60l10 104H10z" fill="#EAF7E0" stroke="#8895AE" stroke-width="4"/><path d="M34 4h32l-6 16H40z" fill="#EAF7E0" stroke="#8895AE" stroke-width="4"/><path d="M${15 - v * 0} ${124 - v * 26}h${70}l5 ${v * 26 - 2}H10z" fill="#5FA83A" opacity="${v ? 1 : 0}"/>`) + `<b>${v} kg</b>`; }); }; l();
  P.querySelector('.gn').onclick = () => { if (n >= T) return; n += 5; ton(450 + n * 20); l(); cakap(`Setiap bungkus dapat ${n / 5} kg.`); if (n === T) { P.children[1].innerHTML = '15 kg ÷ 5 = <mark>3 kg</mark>'; siap('Sebungkus 3 kg. Semak: 5 × 3 = 15'); } };
} },
kLala: { tj: '5 kg ÷ 8', sp: '6.2.5', hlm: 68, c: '5 tidak cukup. Tukar kepada 5 000 g!', m() { kira({ g: lbl(G.lala(1.5), '5 kg = 5 000 g'), a: S2(`5 000 g ÷ 8 = ${KT}`), k: [bahagi(Ug, 5000, 8)], j: 'Sepeket 625 g' }); } },
kTiga: { tj: '30 kg 612 g ÷ 3', sp: '6.2.5', hlm: 69, c: 'Bahagi kg dahulu. Kemudian g.', m() { kira({ a: S2(`30 kg 612 g ÷ 3`) + `<br>= ${KT}`, k: [bahagi(KG, kg(30, 612), 3)], j: '10 kg 204 g' }); } },
kBaki: { tj: '8 kg 400 g ÷ 7', sp: '6.2.5', hlm: 69, c: 'Ada baki 1 kg. Tukar kepada g!', m() { kira({ a: S2(`8 kg 400 g ÷ 7`) + `<br>= ${KT}`, k: [bahagi(KG, kg(8, 400), 7)], j: '1 kg 200 g' }); } },
kCuba: { tj: 'Cuba Ini', sp: '6.2.5', hlm: 67, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '6 × 4 kg 129 g', k: darab(KG, kg(4, 129), 6), j: '24 kg 774 g' }, { a: '9 kg 210 g ÷ 3', k: bahagi(KG, kg(9, 210), 3), j: '3 kg 70 g', c: 'Isi dari kiri.' }, { a: '780 g ÷ 6', k: bahagi(Ug, 780, 6), j: '130 g', c: 'Isi dari kiri.' }]); } },
ingat5: { tj: 'Ingat!', sp: '6.2.5', hlm: 69, c: 'Salin dalam buku.', m() { ingat(['Darab <mark>g</mark> dahulu, kemudian <mark>kg</mark>', '18 kg 2 700 g = <mark>20 kg 700 g</mark>', 'Bahagi <mark>kg</mark> dahulu, kemudian <mark>g</mark>', 'Baki 1 kg = <mark>1 000 g</mark>']); } },
/* 6 isi padu */
iBikar: { tj: '1 Liter', sp: '6.3.1', hlm: 70, c: 'Tekan. Tuang susu kurma ke dalam bikar.', m() {
  let v = 0; papar('<div class="baris" style="gap:60px"><div class="bk"></div><div style="display:grid;gap:22px;justify-items:center;width:420px"><div class="besar" style="font-size:66px"></div><button type="button" class="bt u" id="tg">Tuang 200 mℓ</button></div></div>');
  const l = () => { P.querySelector('.bk').innerHTML = bikar(v); P.querySelector('.besar').textContent = `${f(v)} mℓ`; }; l();
  $('#tg').onclick = () => { if (v >= 1000) return; v += 200; ton(400 + v / 2); l(); cakap(`${f(v)} mℓ`); if (v === 1000) { $('#tg').outerHTML = H('1 ℓ = 1 000 mℓ'); siap('1 liter sama dengan 1 000 mililiter.'); } };
} },
iTukar: { tj: '4 ℓ 360 mℓ = ? mℓ', sp: '6.3.1', hlm: 70, c: 'ℓ kepada mℓ: darab 1 000.', m() { pecahUnit(G.jag(2.6), '4 ℓ 360 mℓ', '4 ℓ', '360 mℓ', '4 000 mℓ', '360 mℓ', '4 360 mℓ', '4 × 1 000 mℓ = 4 000 mℓ'); } },
iTukar2: { tj: '2 350 mℓ = ? ℓ ? mℓ', sp: '6.3.1', hlm: 71, c: 'mℓ kepada ℓ: bahagi 1 000.', m() { pecahUnit(G.botol('#FF9F45', 2.4), '2 350 mℓ', '2 000 mℓ', '350 mℓ', '2 ℓ', '350 mℓ', '2 ℓ 350 mℓ', '2 000 ÷ 1 000 = 2'); } },
iTambah: { tj: '1 780 mℓ? Tukar!', sp: '6.3.2', hlm: 73, c: 'mℓ cukup 1 000? Tukar jadi 1 ℓ.', m() { kira({ a: '5 ℓ 720 mℓ +<br>2 ℓ 80 mℓ +<br>980 mℓ', k: [tambah(LM, kg(5, 720), kg(2, 80), 980)], j: '8 ℓ 780 mℓ' }); } },
iPinjam: { tj: '480 mℓ Tidak Cukup', sp: '6.3.3', hlm: 74, c: '480 mℓ tolak 760 mℓ? Tukar 1 ℓ!', m() { kira({ a: S2('9 ℓ 480 mℓ − 2 ℓ 760 mℓ') + `<br>= ${KT}`, k: [tolak(LM, kg(9, 480), kg(2, 760))], j: '6 ℓ 720 mℓ' }); } },
iBaki: { tj: 'Baki Air', sp: '6.3.3', hlm: 75, c: '10 ℓ = 10 000 mℓ', m() { kira({ g: `<div class="baris" style="align-items:flex-end">${lbl(G.botol('#8FD0F5', 1.3), '10 ℓ')}${lbl(G.botol('#8FD0F5', .8), '4 095 mℓ')}</div>`, a: S2(`10 000 mℓ − 4 095 mℓ = ${KT}`), k: [tolak(Ux, 10000, 4095)], j: 'Baki 5 905 mℓ' }); } },
iCuba: { tj: 'Cuba Ini', sp: '6.3.2', hlm: 73, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '6 ℓ 730 mℓ +<br>9 ℓ 407 mℓ', k: tambah(LM, kg(6, 730), kg(9, 407)), j: '16 ℓ 137 mℓ' }, { a: '5 ℓ 620 mℓ −<br>2 ℓ 700 mℓ', k: tolak(LM, kg(5, 620), kg(2, 700)), j: '2 ℓ 920 mℓ' }]); } },
iPilih: { tj: 'Tukar dan Kira', sp: '6.3.1', hlm: 71, c: 'Pilih jawapan.', m() { soal([['3 ℓ = ? mℓ', '3 000 mℓ', ['30 mℓ', '300 mℓ', '3 000 mℓ']], ['7 ℓ 50 mℓ = ? mℓ', '7 050 mℓ', ['750 mℓ', '7 050 mℓ', '7 500 mℓ'], '7 000 mℓ + 50 mℓ'], ['3 070 mℓ = ?', '3 ℓ 70 mℓ', ['3 ℓ 7 mℓ', '3 ℓ 70 mℓ', '30 ℓ 70 mℓ'], '3 000 mℓ + 70 mℓ'], ['8 ℓ − 3 ℓ 150 mℓ = ? mℓ', `${f(8000 - 3150)} mℓ`, ['4 850 mℓ', '5 150 mℓ', '5 850 mℓ'], '8 000 mℓ − 3 150 mℓ']]); } },
ingat6: { tj: 'Ingat!', sp: '6.3.1', hlm: 71, c: 'Salin dalam buku.', m() { ingat(['<mark>1 ℓ = 1 000 mℓ</mark>', 'ℓ kepada mℓ: <mark>darab 1 000</mark>', 'mℓ kepada ℓ: <mark>bahagi 1 000</mark>', '7 ℓ 1 780 mℓ = <mark>8 ℓ 780 mℓ</mark>']); } },
/* 7 isi padu darab bahagi */
vDua: { tj: 'Susu dan Jus', sp: '6.3.4', hlm: 76, c: '6 botol susu. 4 kotak jus.', m() { kira({ sisi: 1, asing: 1, a: `<div class="baris">${lbl(G.botol('#fff', 1), '2 ℓ')}${lbl(gb(60, 96, '<path d="M8 20h44v72H8z" fill="#F0902A"/><path d="M8 20 16 6h28l8 14z" fill="#FFC27A"/><path d="M40 8l8-6" stroke="#fff" stroke-width="5"/><circle cx="30" cy="56" r="14" fill="#fff"/>', 1.2), '250 mℓ')}</div>`, lbl: ['6 × 2 ℓ', '4 × 250 mℓ'], k: [darab(Ul, 2, 6), darab(Ux, 250, 4)], j: '12 ℓ<br>1 000 mℓ', maks: 270 }); } },
vSyampu: { tj: '7 Botol Syampu', sp: '6.3.4', hlm: 77, c: 'Jawab dalam ℓ dan mℓ.', m() { kira({ g: ulang(7, G.botol('#F59AC0', .8)), a: S2(`7 × 650 mℓ = ${KT}`), k: [darab(Ux, 650, 7)], j: '4 550 mℓ = 4 ℓ 550 mℓ' }); } },
vKumpul: { tj: '8 × 2 ℓ 450 mℓ', sp: '6.3.4', hlm: 77, c: '3 600 mℓ? Tukar jadi ℓ!', m() { kira({ a: S2(`8 × 2 ℓ 450 mℓ = ${KT}`), k: [darab(LM, kg(2, 450), 8)], j: '19 ℓ 600 mℓ' }); } },
vBaldi: { tj: 'Isi 3 Baldi', sp: '6.3.5', hlm: 78, c: 'Tekan. Agih 24 ℓ sama banyak.', m() {
  let n = 0; papar(`<div class="ayt">24 ℓ ÷ 3 = ${KT}</div>`); papar('<div class="baris" style="gap:50px;align-items:flex-end"></div>'); papar('<button type="button" class="bt u" id="tg">Tuang 2 ℓ ke setiap baldi</button>');
  const l = () => { P.children[2].innerHTML = lbl(gb(130, 150, `<path d="M20 30h90v110H20z" fill="#fff" stroke="#E0303F" stroke-width="7"/><path d="M24 ${136 - (24 - n * 3) * 4.2}h82V136H24z" fill="#5AB4F0"/><path d="M34 30V12h40v18" fill="none" stroke="#E0303F" stroke-width="8"/>`), `${24 - n * 3} ℓ`) + ['#C2459B', '#2F5FC0', '#3FA84A'].map(w => lbl(gb(130, 130, `<path d="M20 30Q65 -20 110 30" fill="none" stroke="#5B6680" stroke-width="5"/><path d="M14 30h102l-12 94H26z" fill="#fff"/><path d="M${26 - n * 9 / 8} ${124 - n * 10}H${104 + n * 9 / 8}L104 124H26z" fill="#5AB4F0"/><path d="M14 30h102l-12 94H26z" fill="none" stroke="${w}" stroke-width="8"/>`), `${n} ℓ`)).join(''); }; l();
  $('#tg').onclick = () => { if (n >= 8) return; n += 2; ton(420 + n * 50); l(); cakap(`Setiap baldi ${n} ℓ.`); if (n === 8) { $('#tg').remove(); P.children[1].innerHTML = '24 ℓ ÷ 3 = <mark>8 ℓ</mark>'; siap('Semak: 3 × 8 ℓ = 24 ℓ'); } };
} },
vKecil: { tj: '1 ℓ 20 mℓ ÷ 6', sp: '6.3.5', hlm: 78, c: 'Tukar kepada mℓ dahulu.', m() { kira({ a: `1 ℓ 20 mℓ ÷ 6 = ${KT}`, t: [`${wa('1 000 mℓ', BI)} + ${wa('20 mℓ', MR)}<br>= 1 020 mℓ`], k: [bahagi(Ux, 1020, 6)], j: '170 mℓ' }); } },
vBaki: { tj: '7 ℓ 500 mℓ ÷ 5', sp: '6.3.5', hlm: 79, c: 'Ada baki 2 ℓ. Tukar kepada mℓ!', m() { kira({ a: S2(`7 ℓ 500 mℓ ÷ 5`) + `<br>= ${KT}`, k: [bahagi(LM, kg(7, 500), 5)], j: '1 ℓ 500 mℓ' }); } },
vSebelas: { tj: '11 ℓ ÷ 8', sp: '6.3.5', hlm: 79, c: '11 ℓ = 11 ℓ 0 mℓ', m() { kira({ a: S2(`11 ℓ ÷ 8 = ${KT}`), k: [bahagi(LM, 11000, 8)], j: '1 ℓ 375 mℓ' }); } },
vCuba: { tj: 'Cuba Ini', sp: '6.3.5', hlm: 77, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '7 × 1 ℓ 420 mℓ', k: darab(LM, kg(1, 420), 7), j: '9 ℓ 940 mℓ' }, { a: '9 ℓ 240 mℓ ÷ 7', k: bahagi(LM, kg(9, 240), 7), j: '1 ℓ 320 mℓ', c: 'Isi dari kiri.' }]); } },
ingat7: { tj: 'Ingat!', sp: '6.3.5', hlm: 79, c: 'Salin dalam buku.', m() { ingat(['Darab <mark>mℓ</mark> dahulu, kemudian <mark>ℓ</mark>', '16 ℓ 3 600 mℓ = <mark>19 ℓ 600 mℓ</mark>', 'Bahagi <mark>ℓ</mark> dahulu, kemudian <mark>mℓ</mark>', 'Baki 2 ℓ = <mark>2 000 mℓ</mark>']); } },
/* 8 masalah */
sCerita: { tj: 'Reka Cerita', sp: '6.4.1', hlm: 80, c: 'Ayat matematik ini ada cerita!', m() { belajar([B2('15 m + 28 m = 43 m'), () => papar(`<div class="baris muncul">${gb(70, 64, '<rect x="6" y="10" width="54" height="44" rx="8" fill="#fff" stroke="#8895AE" stroke-width="3"/><ellipse cx="60" cy="32" rx="8" ry="22" fill="#fff" stroke="#8895AE" stroke-width="3"/>')}<div class="ayt">Aishah membeli <mark>15 m</mark> kain putih.</div></div>`), () => papar(`<div class="baris muncul">${gb(70, 64, '<rect x="6" y="10" width="54" height="44" rx="8" fill="#5AB4F0" stroke="#8895AE" stroke-width="3"/><ellipse cx="60" cy="32" rx="8" ry="22" fill="#fff" stroke="#8895AE" stroke-width="3"/>')}<div class="ayt">Dia membeli lagi <mark>28 m</mark> kain bercorak.</div></div>`), () => papar('<div class="ayt muncul">Jumlah panjang kain <mark>43 m</mark>.</div>'), () => { papar(H('4 kg 750 g + 1 kg 250 g = 6 kg')); cakap('Sekarang reka cerita kamu sendiri!'); }]); } },
sReka: { tj: 'Lengkapkan Cerita', sp: '6.4.1', hlm: 80, c: 'Isi petak ikut turutan cerita.', m() { cerita([['3 × 250 g = 750 g', 'Ibu guna {3} ketul mentega. Seketul {250 g}. Jumlah jisim mentega {750 g}.', ['3', '250 g', '750 g']], ['1 ℓ 200 mℓ ÷ 4 = 300 mℓ', 'Ada {1 ℓ 200 mℓ} air tebu di dalam jag. Diisi sama banyak ke dalam {4} biji gelas. Setiap gelas {300 mℓ}.', ['1 ℓ 200 mℓ', '4', '300 mℓ']]]); } },
sReben: { tj: 'Reben Anis', sp: '6.4.2', hlm: 81, c: 'Jawab dalam m dan cm.', m() { kira({ g: `<div class="baris">${lbl(G.reben('#E0303F', 1.3), '235 cm')}<span class="tmb">+</span>${lbl(G.reben('#2F9BC0', 1), '84 cm')}</div>`, a: S2(`235 cm + 84 cm = ${KT}`), k: [tambah(Uc, 235, 84)], j: '319 cm = 300 cm + 19 cm<br>= 3 m 19 cm' }); } },
sLily: { tj: 'Jisim Akmal', sp: '6.4.2', hlm: 81, c: 'Lily lebih 3 kg daripada Akmal.', m() { const X = v => v / 32 * 420; kira({ g: `<svg class="gb" width="600" height="190" viewBox="0 0 600 190" role="img" aria-label="Model bar Lily 32 kg, Akmal kurang 3 kg">${teks(120, 78, 'Lily', 32, DK, 'end')}${teks(120, 134, 'Akmal', 32, DK, 'end')}<rect x="140" y="50" width="${X(32)}" height="40" fill="#F26FA8"/><rect x="140" y="106" width="${X(29)}" height="40" fill="#8E5BD0"/>${grs(140, 40, 560, 40, '#E0303F')}${teks(350, 30, '32 kg', 30)}${teks(140 + X(29) / 2, 136, '?', 32, '#fff')}<rect x="${140 + X(29)}" y="106" width="${X(3)}" height="40" fill="#fff" stroke="${DK}" stroke-width="3" stroke-dasharray="6 5"/>${teks(140 + X(30.5), 178, '3 kg', 28, MR)}</svg>`, a: S2(`32 kg − 3 kg = ${KT}`), k: [tolak(Uk, 32, 3)], j: 'Jisim Akmal 29 kg' }); } },
sTini: { tj: 'Air Sirap Bandung', sp: '6.4.2', hlm: 82, c: '5 kali air barli. Kemudian isi 8 jag.', m() { kira({ sisi: 1, a: '', lbl: ['5 × 3 ℓ 400 mℓ', '17 ℓ ÷ 8'], k: [darab(LM, kg(3, 400), 5), bahagi(LM, 17000, 8)], j: 'Sirap bandung 17 ℓ<br>1 jag 2 ℓ 125 mℓ', maks: 385 }); } },
sCuba: { tj: 'Cuba Ini', sp: '6.4.2', hlm: 83, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([['Nanas 983 g. Nangka 4 kg 450 g. Jumlah jisim?', n1(983 + 4450, KG), ['5 kg 433 g', '4 kg 433 g', '5 kg 333 g'], '983 g + 4 450 g'], ['Nangka lebih berapa daripada nanas?', n1(4450 - 983, KG), ['3 kg 467 g', '3 kg 567 g', '4 kg 467 g'], '4 450 g − 983 g'], ['2 ℓ 520 mℓ air koko, 8 cawan. Secawan?', `${2520 / 8} mℓ`, ['31 mℓ', '315 mℓ', '325 mℓ'], '2 520 mℓ ÷ 8'], ['Paip kuning 1 m 35 cm. Paip hijau 4 kali. Paip hijau?', n1(135 * 4, MC), ['4 m 40 cm', '5 m 40 cm', '5 m 4 cm'], '4 × 135 cm = 540 cm']]);
} },
ingat8: { tj: 'Ingat!', sp: '6.4.2', hlm: 82, c: 'Salin dalam buku.', m() { ingat(['<mark>Panjang</mark> 1 m = 100 cm', '<mark>Jisim</mark> 1 kg = 1 000 g', '<mark>Isi padu cecair</mark> 1 ℓ = 1 000 mℓ', 'Baca <mark>unit jawapan</mark> dalam soalan']); } }
};
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Tukar Unit Panjang', w: '#8FD8F7', i: 'm cm', s: ['uKura', 'uArnab', 'uTali', 'uUtan', 'uPita', 'uCuba', 'ingat1'] },
  { nama: 'Tambah dan Tolak Panjang', w: '#FFC4D6', i: 'm + −', s: ['pZoo', 'pJarak', 'pTukar', 'pGunung', 'pPinjam', 'pTiga', 'pCuba', 'pCuba2', 'ingat2'] },
  { nama: 'Darab dan Bahagi Panjang', w: '#BFD9FF', i: 'm × ÷', s: ['dTiang', 'dTukar', 'dRumah', 'bGerabak', 'bDua', 'bKandang', 'dCuba', 'dCuba2', 'ingat3'] },
  { nama: 'Jisim: Tukar Unit, Tambah dan Tolak', w: '#BFE8A8', i: 'kg g', s: ['jTimbang', 'jTukar', 'jTambah', 'jPinda', 'jTolak', 'jPinjam', 'jCuba', 'jPilih', 'ingat4'] },
  { nama: 'Jisim: Darab dan Bahagi', w: '#FFD98A', i: 'kg × ÷', s: ['kDua', 'kOat', 'kKumpul', 'kAgih', 'kLala', 'kTiga', 'kBaki', 'kCuba', 'ingat5'] },
  { nama: 'Isi Padu Cecair: Tukar, Tambah dan Tolak', w: '#A9E4E8', i: 'ℓ mℓ', s: ['iBikar', 'iTukar', 'iTukar2', 'iTambah', 'iPinjam', 'iBaki', 'iCuba', 'iPilih', 'ingat6'] },
  { nama: 'Isi Padu Cecair: Darab dan Bahagi', w: '#E3CCFF', i: 'ℓ × ÷', s: ['vDua', 'vSyampu', 'vKumpul', 'vBaldi', 'vKecil', 'vBaki', 'vSebelas', 'vCuba', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['sCerita', 'sReka', 'sReben', 'sLily', 'sTini', 'sCuba', 'ingat8'] }
];
mulaNota();
