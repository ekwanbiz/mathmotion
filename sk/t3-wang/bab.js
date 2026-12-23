'use strict';
/* Tahun 3 · Bab 4: Wang. Buku teks Jilid 2 hlm 1–24.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 3 · Bab 4', tajuk: 'Wang' };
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
const RM = { rm: 1, u: [] }, RS = { rm: 1, u: [], r: 100, w: 2 }; // RM: nilai ringgit; RS: nilai dalam sen
const rm = n => 'RM' + f(n), rs = s => s % 100 ? `RM${f(Math.floor(s / 100))}.${String(s % 100).padStart(2, '0')}` : rm(s / 100);
/* ---------- wang kertas dan syiling: bentuk ringkas, nilai sahaja ---------- */
const WN = { 100: '#8E5BD0', 50: '#17A2A2', 20: '#F0902A', 10: '#E0485A', 5: '#3FA84A', 1: '#3C8DDB' };
const nota = (n, k = 1) => `<svg width="${112 * k}" height="${62 * k}" viewBox="0 0 112 62" role="img" aria-label="RM${n}" class="nt"><rect x="2" y="2" width="108" height="58" rx="9" fill="${WN[n]}"/><rect x="9" y="9" width="94" height="44" rx="5" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/><circle cx="56" cy="31" r="25" fill="#fff"/><text x="56" y="43" text-anchor="middle" font-size="${n === 100 ? 28 : 33}" fill="${DK}" style="font-weight:900">${n}</text></svg>`;
const longgok = (a, k = .8) => `<div class="lgk">${a.map(n => nota(n, k)).join('')}</div>`;
const pecahNota = v => { const o = []; for (const n of [100, 50, 20, 10, 5, 1]) while (v >= n) { o.push(n); v -= n; } return o; };
/* ---------- gambar barang (lukisan sendiri) ---------- */
const G = {
  basikal: s => gb(150, 96, '<g fill="none" stroke="#23304A" stroke-width="6"><circle cx="32" cy="64" r="26"/><circle cx="118" cy="64" r="26"/></g><path d="M32 64 56 28h44l18 36M56 28l22 36 22-36M78 64H32M50 18h16M100 28l-6-16h14" fill="none" stroke="#E0303F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>', s),
  topi: s => gb(110, 80, '<path d="M8 58Q8 10 56 10q44 0 46 48z" fill="#E0303F"/><path d="M30 50q4-26 16-32M54 50V15M78 50q-2-24-12-32" stroke="#8E1622" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M4 56h102v10H4z" fill="#8E1622"/>', s),
  jersi: s => gb(100, 90, '<path d="M30 6 4 24l12 20 10-6v46h48V38l10 6 12-20L70 6q-20 16-40 0z" fill="#3C8DDB"/><path d="M44 40h12v34" stroke="#fff" stroke-width="8" fill="none"/>', s),
  piano: s => gb(170, 130, '<path d="M10 8h150v52h-150z" fill="#3A3F55"/><path d="M4 60h162v26H4z" fill="#23304A"/><path d="M12 66h146v16H12z" fill="#fff"/><path d="M26 66v10M42 66v10M58 66v10M74 66v10M90 66v10M106 66v10M122 66v10M138 66v10" stroke="#23304A" stroke-width="7"/><path d="M14 86v40M156 86v40" stroke="#23304A" stroke-width="12"/><path d="M50 118h70v8H50z" fill="#23304A"/>', s),
  gitar: s => gb(80, 130, '<path d="M40 4v60" stroke="#6B3F1A" stroke-width="11"/><path d="M28 2h24v14H28z" fill="#6B3F1A"/><path d="M40 52q-24 0-22 18-14 8-14 26 0 30 36 30t36-30q0-18-14-26 2-18-22-18z" fill="#F0902A"/><circle cx="40" cy="88" r="12" fill="#6B3F1A"/><path d="M28 112h24" stroke="#6B3F1A" stroke-width="6"/>', s),
  lampu: s => gb(80, 104, '<path d="M40 6a32 32 0 0 1 18 58q-4 4-4 12H26q0-8-4-12A32 32 0 0 1 40 6z" fill="#FFD23F"/><path d="M27 80h26M29 90h22" stroke="#5B6680" stroke-width="8" stroke-linecap="round"/><path d="M32 46l8 10 8-10" stroke="#C97A00" stroke-width="5" fill="none"/>', s),
  buku: (s, w = '#E0303F') => gb(90, 104, `<path d="M8 8h70v88H8z" fill="${w}"/><path d="M8 8h12v88H8z" fill="#00000033"/><path d="M78 14h6v82H14v-6h64z" fill="#fff"/><path d="M32 26h34v18H32z" fill="#fff"/>`, s),
  kotak: s => gb(120, 96, '<path d="M8 30h104v60H8z" fill="#C98A4B"/><path d="M8 30 24 8h72l16 22z" fill="#E6B67E"/><path d="M26 10l-8 18M42 10l-4 18M58 10v18M74 10l4 18M90 10l8 18" stroke="#3C8DDB" stroke-width="8"/><path d="M30 48h60v22H30z" fill="#fff"/><path d="M40 59h40" stroke="#23304A" stroke-width="5"/>', s),
  pen: s => gb(110, 40, '<path d="M8 20 26 8h60v24H26z" fill="#3C8DDB"/><path d="M8 20l18-12v24z" fill="#FFE27A"/><path d="M86 8h16v24H86z" fill="#1D4F8F"/>', s),
  jam: s => gb(80, 110, '<path d="M26 4h28v102H26z" fill="#FFC21A"/><circle cx="40" cy="55" r="33" fill="#3C8DDB"/><circle cx="40" cy="55" r="24" fill="#fff"/><path d="M40 55V38M40 55h12" stroke="#23304A" stroke-width="5" stroke-linecap="round"/>', s),
  antik: (s, w) => gb(90, 116, `<path d="M45 4 14 30h62z" fill="${w}"/><path d="M16 30h58v76H16z" fill="${w}"/><path d="M8 102h74v10H8z" fill="#5A3414"/><circle cx="45" cy="58" r="22" fill="#FFF6E3"/><path d="M45 58V44M45 58l10 6" stroke="#23304A" stroke-width="5" stroke-linecap="round"/><circle cx="45" cy="92" r="6" fill="#FFD23F"/>`, s),
  hamper: s => gb(120, 110, '<path d="M22 58Q22 8 60 8t38 50" fill="none" stroke="#8A5A2B" stroke-width="7"/><circle cx="42" cy="50" r="16" fill="#E0303F"/><circle cx="76" cy="48" r="18" fill="#F0902A"/><path d="M50 22h20v34H50z" fill="#3FA84A"/><path d="M10 58h100l-12 46H22z" fill="#D9A066"/><path d="M14 74h92M18 90h84" stroke="#8A5A2B" stroke-width="5"/>', s),
  mangga: s => gb(120, 92, '<path d="M20 44Q22 6 60 6t40 38" fill="none" stroke="#8A5A2B" stroke-width="6"/><g fill="#FFC21A" stroke="#D99A00" stroke-width="2.5"><ellipse cx="34" cy="44" rx="18" ry="14"/><ellipse cx="60" cy="38" rx="18" ry="14"/><ellipse cx="86" cy="44" rx="18" ry="14"/></g><path d="M8 48h104L98 88H22z" fill="#D9A066"/>', s),
  oren: s => gb(120, 92, '<path d="M20 44Q22 6 60 6t40 38" fill="none" stroke="#8A5A2B" stroke-width="6"/><g fill="#F58A1F" stroke="#B65200" stroke-width="2.5"><circle cx="32" cy="42" r="15"/><circle cx="60" cy="36" r="15"/><circle cx="88" cy="42" r="15"/></g><path d="M8 48h104L98 88H22z" fill="#D9A066"/>', s),
  kereta: s => gb(150, 80, '<path d="M6 52q4-20 30-22l24-20h36l24 22q22 2 24 20v8H6z" fill="#E0303F"/><path d="M62 16h12v16H46zM80 16h14l16 16H80z" fill="#BFE9FF"/><g fill="#23304A" stroke="#C9D6E6" stroke-width="5"><circle cx="38" cy="60" r="14"/><circle cx="114" cy="60" r="14"/></g>', s),
  tablet: (s, w) => gb(76, 104, `<rect x="4" y="4" width="68" height="96" rx="10" fill="#23304A"/><rect x="11" y="14" width="54" height="70" rx="4" fill="${w}"/><g fill="#fff"><rect x="18" y="22" width="12" height="12" rx="3"/><rect x="34" y="22" width="12" height="12" rx="3"/><rect x="50" y="22" width="9" height="12" rx="3"/><rect x="18" y="42" width="12" height="12" rx="3"/><rect x="34" y="42" width="12" height="12" rx="3"/></g><circle cx="38" cy="92" r="4" fill="#fff"/>`, s),
  periuk: s => gb(100, 80, '<path d="M14 28h72v36q0 12-12 12H26q-12 0-12-12z" fill="#E0303F"/><path d="M10 28q0-16 40-16t40 16z" fill="#C9D6E6"/><circle cx="50" cy="10" r="6" fill="#23304A"/><circle cx="50" cy="52" r="8" fill="#fff"/>', s),
  kipas: s => gb(80, 96, '<circle cx="40" cy="36" r="32" fill="#fff" stroke="#23304A" stroke-width="5"/><g fill="#3C8DDB"><ellipse cx="40" cy="20" rx="8" ry="13"/><ellipse cx="54" cy="45" rx="13" ry="8" transform="rotate(30 54 45)"/><ellipse cx="26" cy="45" rx="13" ry="8" transform="rotate(-30 26 45)"/></g><path d="M40 68v16M20 90h40" stroke="#23304A" stroke-width="8" stroke-linecap="round"/>', s),
  baju: s => gb(110, 84, '<path d="M24 6 4 20l10 16 8-5v45h38V31l8 5 10-16L58 6q-17 12-34 0z" fill="#FFC21A"/><path d="M78 30h28v48H95V44l-4 34H78z" fill="#3C8DDB"/>', s),
  rumah: s => gb(110, 90, '<path d="M55 6 6 44h98z" fill="#F0702A"/><path d="M18 44h74v42H18z" fill="#FFE9B8"/><path d="M46 58h18v28H46z" fill="#8A5A2B"/><path d="M26 54h12v12H26zM72 54h12v12H72z" fill="#3C8DDB"/>', s),
  makan: s => gb(120, 84, '<ellipse cx="50" cy="58" rx="46" ry="22" fill="#fff" stroke="#C9D6E6" stroke-width="4"/><path d="M26 54q2-24 24-24t24 24z" fill="#FFF6E3" stroke="#D9C9A0" stroke-width="3"/><circle cx="70" cy="58" r="8" fill="#3FA84A"/><circle cx="36" cy="62" r="7" fill="#E0303F"/><path d="M96 20h18l-3 44H99z" fill="#BFE9FF" stroke="#7FB8DA" stroke-width="3"/>', s),
  aiskrim: s => gb(70, 96, '<path d="M14 44h42L35 92z" fill="#D9A066"/><circle cx="35" cy="28" r="23" fill="#FF9FBF"/><circle cx="35" cy="8" r="6" fill="#E0303F"/><path d="M22 46l22 24M48 46 27 72" stroke="#8A5A2B" stroke-width="3"/>', s),
  mainan: s => gb(90, 92, '<circle cx="24" cy="16" r="12" fill="#A8703A"/><circle cx="66" cy="16" r="12" fill="#A8703A"/><circle cx="45" cy="30" r="25" fill="#C98A4B"/><ellipse cx="45" cy="70" rx="25" ry="20" fill="#C98A4B"/><circle cx="36" cy="26" r="4" fill="#23304A"/><circle cx="54" cy="26" r="4" fill="#23304A"/><ellipse cx="45" cy="38" rx="10" ry="7" fill="#FFE9D0"/><circle cx="45" cy="35" r="3" fill="#23304A"/>', s),
  tabung: s => gb(100, 110, '<rect x="14" y="26" width="72" height="80" rx="14" fill="#E4F5FF" stroke="#5B8FB0" stroke-width="5"/><g fill="#FFC21A" stroke="#C98A00" stroke-width="3"><ellipse cx="36" cy="94" rx="15" ry="7"/><ellipse cx="64" cy="94" rx="15" ry="7"/><ellipse cx="50" cy="82" rx="15" ry="7"/><ellipse cx="34" cy="74" rx="15" ry="7"/><ellipse cx="66" cy="72" rx="15" ry="7"/></g><rect x="8" y="10" width="84" height="20" rx="8" fill="#3C8DDB"/><path d="M36 20h28" stroke="#173F66" stroke-width="6" stroke-linecap="round"/>', s),
  graduan: s => gb(110, 84, '<path d="M55 8 4 30l51 22 51-22z" fill="#23304A"/><path d="M26 42v20q29 20 58 0V42L55 55z" fill="#3A4668"/><path d="M98 34v28" stroke="#FFC21A" stroke-width="5"/><circle cx="98" cy="66" r="6" fill="#FFC21A"/>', s),
  hati: s => gb(110, 96, '<path d="M55 84Q6 52 14 28 26 4 55 28 84 4 96 28q8 24-41 56z" fill="#E0485A"/><path d="M28 30q6-12 16-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>', s),
  pencetak: s => gb(110, 86, '<path d="M28 4h54v28H28z" fill="#fff" stroke="#C9D6E6" stroke-width="4"/><rect x="6" y="28" width="98" height="38" rx="8" fill="#5B6680"/><path d="M26 54h58v28H26z" fill="#fff" stroke="#C9D6E6" stroke-width="4"/><path d="M36 66h38" stroke="#3C8DDB" stroke-width="5"/><circle cx="90" cy="40" r="5" fill="#7ED36B"/>', s),
  riba: s => gb(120, 84, '<rect x="18" y="4" width="84" height="56" rx="7" fill="#23304A"/><rect x="26" y="12" width="68" height="40" fill="#8FD8F7"/><path d="M4 62h112l-10 16H14z" fill="#8895AE"/>', s),
  kamera: s => gb(110, 80, '<path d="M34 6h34l8 12H26z" fill="#3A4668"/><rect x="4" y="16" width="102" height="60" rx="10" fill="#23304A"/><circle cx="55" cy="46" r="23" fill="#8895AE"/><circle cx="55" cy="46" r="14" fill="#1B2034"/><circle cx="50" cy="41" r="4" fill="#fff"/><rect x="84" y="24" width="13" height="9" rx="2" fill="#FFC21A"/>', s),
  beg: s => gb(100, 90, '<path d="M30 34V22q0-16 20-16t20 16v12" fill="none" stroke="#6E1230" stroke-width="7"/><path d="M10 32h80l6 52H4z" fill="#A81E4A"/><path d="M8 48h84" stroke="#6E1230" stroke-width="5"/><rect x="42" y="42" width="16" height="12" rx="3" fill="#FFC21A"/>', s),
  kapal: s => gb(130, 80, '<path d="M8 44q30-14 74-14 30 0 40 12-10 12-40 12-44 0-74-10z" fill="#fff" stroke="#8895AE" stroke-width="3"/><path d="M50 34 34 6h14l28 26zM50 50 34 76h14l28-26z" fill="#3C8DDB"/><path d="M10 42 4 20h12l12 18z" fill="#E0303F"/>', s),
  basuh: s => gb(100, 80, '<rect x="4" y="10" width="92" height="42" rx="8" fill="#fff" stroke="#8895AE" stroke-width="4"/><path d="M14 40h72" stroke="#8895AE" stroke-width="5"/><path d="M26 60q6 8 0 16M50 60q6 8 0 16M74 60q6 8 0 16" stroke="#3C8DDB" stroke-width="5" fill="none" stroke-linecap="round"/>', s)
};
const jadual = (kpl, brs) => `<table class="jd"><tr>${kpl.map(x => `<th>${x}</th>`).join('')}</tr>${brs.map(b => `<tr>${b.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
/* ---------- aktiviti: bina jumlah wang dengan wang kertas ---------- */
function bayar(Q, N) {
  let q = 0, ada = []; const ini = kini;
  papar('<div class="tny"></div>'); papar('<div class="lgk byr"></div>'); papar('<div class="besar jm" style="font-size:64px"></div>');
  papar(`<div class="baris">${N.map(n => `<button type="button" class="kad wn" data-n="${n}" aria-label="Tambah RM${n}">${nota(n, 1.15)}</button>`).join('')}<button type="button" class="bt" id="bt0">Ambil balik</button></div>`);
  const jum = () => ada.reduce((a, b) => a + b, 0), lukis = () => { P.children[1].innerHTML = Q[q][1]; P.querySelector('.byr').innerHTML = ada.map(n => nota(n, .95)).join(''); P.querySelector('.jm').textContent = rm(jum()); }; let kunci = false;
  $('#bt0').onclick = () => { if (kunci) return; ada.pop(); lukis(); ton(400); };
  klik('.wn', b => { if (kunci) return; const n = +b.dataset.n; if (jum() + n > Q[q][0]) { goyang(b); return silap('Terlebih! Pilih yang lebih kecil.'); } ada.push(n); ada.sort((a, b) => b - a); lukis(); ton(420 + ada.length * 40);
    if (jum() !== Q[q][0]) return; if (Q[q][2] && !Q[q][2](ada)) { return silap('Guna RM10 dan RM5.'); } kunci = true; if (++q === Q.length) { P.lastElementChild.remove(); siap(); } else { betul(); setTimeout(() => { if (kini !== ini) return; kunci = false; ada = []; lukis(); }, 1700); } });
  lukis();
}
/* ---------- aktiviti: asingkan kad ke dalam kumpulan ---------- */
function asing(K, X) { // K: [nama, warna]; X: [gambar, nama, kumpulan]
  let j = 0; const U = kocok(X.map((x, i) => i));
  papar(`<div class="baris tg1"></div>`); papar(`<div class="baris" style="gap:24px;align-items:stretch">${K.map((k, i) => `<button type="button" class="bkl" data-i="${i}" style="--w:${k[1]}"><b>${k[0]}</b><span></span></button>`).join('')}</div>`);
  const t = P.querySelector('.tg1'), lukis = () => { t.innerHTML = `<div class="kad muncul" data-a="${X[U[j]][2]}" style="min-width:240px;display:grid;justify-items:center;gap:6px;padding:12px 24px">${X[U[j]][0]}<span style="font-size:32px">${X[U[j]][1]}</span></div>`; };
  klik('.bkl', (b, i) => { if (j >= X.length) return; const x = X[U[j]]; if (x[2] !== i) { goyang(b); return silap(); } b.querySelector('span').insertAdjacentHTML('beforeend', `<i class="muncul">${x[0]}</i>`); j++; if (j === X.length) { t.remove(); siap(); } else { betul(); lukis(); } }); lukis();
}
/* ==================== SLAID ==================== */
const A = {
/* 1 tambah */
tBasikal: { tj: 'Jumlah Harga', sp: '4.1.1', hlm: 2, c: 'Berapakah jumlah harga?', m() {
  kira({ g: `<div class="baris">${brg(G.basikal(.75), 'RM361')}<span class="tmb">+</span>${brg(G.topi(.85), 'RM125')}</div>${longgok(pecahNota(361), .8)}${longgok(pecahNota(125), .8)}`, a: S2(`RM361 + RM125 = ${KT}`), k: [tambah(RM, 361, 125)], j: 'Jumlah harga ialah RM486' });
} },
tBayar: { tj: 'Bayar Harganya', sp: '4.1.1', hlm: 2, c: 'Tekan wang sampai cukup.', m() { bayar([[486, 'Bayar RM486'], [565, 'Bayar RM565']], [100, 50, 20, 10, 5, 1]); } },
tTiga: { tj: 'Tiga Barang', sp: '4.1.2', hlm: 2, c: 'Dua cara. Mana lebih mudah?', m() {
  kira({ g: `<div class="baris">${brg(G.basikal(.62), 'RM361')}${brg(G.topi(.75), 'RM125')}${brg(G.jersi(.65), 'RM79')}</div>`, a: S2(`RM361 + RM125 + RM79 = ${KT}`), lbl: ['Cara 1', 'Cara 1', 'Cara 2'], putus: 2, k: [tambah(RM, 361, 125), tambah(RM, 486, 79), tambah(RM, 361, 125, 79)], j: 'RM565', maks: 200 });
} },
tSen: { tj: 'Ringgit dan Sen', sp: '4.1.2', hlm: 3, c: 'Tulis titik selajur.', m() {
  const v = [207305, 94860, 132975]; kira({ a: v.map(rs).join(' +<br>'), k: [tambah(RS, ...v)], j: rs(v[0] + v[1] + v[2]), c2: '140 sen sama dengan RM1.40.' });
} },
tCari: { tj: 'Cari Nilai', sp: '4.1.1', hlm: 3, c: '3 + ? = 7. Tolak!', m() { kira({ a: S2(`RM3 480 + ${KT} = RM7 500`), t: [S2(`${KT} = RM7 500 − RM3 480`)], k: [tolak(RM, 7500, 3480)], j: 'RM3 480 + RM4 020 = RM7 500' }); } },
tCuba: { tj: 'Cuba Ini', sp: '4.1.1', hlm: 3, c: 'Isi jawapan dari kanan.', m() {
  tulis([{ a: 'RM1 043 + RM926', k: tambah(RM, 1043, 926), j: rm(1969) }, { a: 'RM7 165.20 +<br>RM1 284.75', k: tambah(RS, 716520, 128475), j: rs(716520 + 128475) }]);
} },
tCuba2: { tj: 'Cuba Ini', sp: '4.1.2', hlm: 3, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([[S2('RM3 805.10 + RM1 924.30 + RM69.80'), rs(380510 + 192430 + 6980), ['RM5 799.20', 'RM5 729.40', 'RM6 427.40'], 'Tulis titik selajur.'], [S2('RM524.35 + RM4 086 + RM91.90'), rs(52435 + 408600 + 9190), ['RM4 610.35', 'RM4 702.25', 'RM5 529.35'], 'RM4 086 = RM4 086.00'], [S2(`RM7 216.30 + ${KT} = RM9 457.80`), rs(945780 - 721630), ['RM2 241.50', 'RM2 261.50', 'RM16 674.10'], 'Guna tolak.']]);
} },
ingat1: { tj: 'Ingat!', sp: '4.1.1', hlm: 3, c: 'Salin dalam buku.', m() { ingat(['<mark>100 sen</mark> = RM1', '140 sen = RM1.40', 'Titik ditulis <mark>selajur</mark>', '<span>RM3 480 + ? = RM7 500</span> <mark>guna tolak</mark>']); } },
/* 2 tolak */
lPiano: { tj: 'Beza Harga', sp: '4.2.1', hlm: 4, c: 'Kira secara mental.', m() {
  belajar([`${brg(G.piano(.6), 'RM3 800')}<span class="tmb">−</span>${brg(G.gitar(.6), 'RM760')}`, () => papar(`<svg class="gb muncul" width="523" height="140" viewBox="0 0 560 150" role="img" aria-label="RM3 800 pecah kepada RM3 000 dan RM800">${teks(280, 40, 'RM3 800', 42)}${grs(250, 54, 150, 92, '#E0303F')}${grs(310, 54, 410, 92, '#E0303F')}${teks(140, 134, 'RM3 000', 42)}${teks(420, 134, 'RM800', 42)}</svg>`), () => { papar(`<div class="baris muncul rs1" style="gap:16px 50px"><div class="ayt">RM800 − RM760 = RM40</div></div>`); cakap('RM800 tolak RM760 dahulu.'); }, () => { P.querySelector('.rs1').insertAdjacentHTML('beforeend', `<div class="ayt muncul">RM40 + RM3 000 = <mark>RM3 040</mark></div>`); cakap('Kemudian tambah RM3 000.'); }]);
} },
lBaki: { tj: 'Baki Wang', sp: '4.2.2', hlm: 4, c: 'Adi bayar RM4 600. Berapa bakinya?', m() { kira({ g: `<div class="baris">${brg(G.piano(.42), 'RM3 800')}${brg(G.gitar(.48), 'RM760')}</div>`, a: S2(`RM4 600 − RM3 800 − RM760 = ${KT}`), k: [tolak(RM, 4600, 3800), tolak(RM, 800, 760)], j: 'Baki RM40' }); } },
lBil: { tj: 'Kumpul Semula Sen', sp: '4.2.1', hlm: 5, c: '45 sen tidak cukup. Tukar RM1!', m() { kira({ g: G.lampu(1.1), a: S2(`RM296.45 − RM187.60`) + `<br>= ${KT}`, k: [tolak(RS, 29645, 18760)], j: 'RM108.85' }); } },
lZaki: { tj: 'Dua Barang', sp: '4.2.2', hlm: 5, c: 'Encik Zaki bayar RM700.', m() { kira({ g: `<div class="baris">${brg(G.kotak(.62), 'RM638.80')}${brg(G.pen(.9), '95 sen')}</div>`, a: S2(`RM700 − RM638.80 − 95 sen = ${KT}`), k: [tolak(RS, 70000, 63880), tolak(RS, 6120, 95)], j: 'Baki RM60.25' }); } },
lCari: { tj: 'Cari Nilai', sp: '4.2.1', hlm: 6, c: 'Selesaikan dengan cara tambah.', m() { kira({ a: S2(`${KT} − RM2 158.90 = RM437.60`), t: [S2(`${KT} = RM2 158.90 + RM437.60`)], k: [tambah(RS, 215890, 43760)], j: 'RM2 596.50' }); } },
lCuba: { tj: 'Cuba Ini', sp: '4.2.1', hlm: 6, c: 'Isi jawapan dari kanan.', m() {
  tulis([{ a: 'RM3 809.25 −<br>RM1 540.10', k: tolak(RS, 380925, 154010), j: rs(380925 - 154010) }, { a: `<div class="baris">${G.antik(.8, '#8A5A2B')}${G.antik(.8, '#A8323A')}</div>Beza harga jam antik`, k: tolak(RS, 925800, 656020), j: rs(925800 - 656020), c: 'RM9 258 tolak RM6 560.20.' }]);
} },
lCabar: { tj: 'Cabar Minda', sp: '4.2.2', hlm: 5, c: 'Bayar guna 2 wang kertas sama nilai.', m() {
  soal([['Wang kertas mana?', '2 × RM5', ['2 × RM1', '2 × RM5', '2 × RM10'], 'Lebih RM7, kurang RM14.'], ['Harga buku biru?', 'RM3', ['RM3', 'RM8', 'RM13'], 'RM10 tolak RM7.']], `<div class="baris">${brg(G.buku(1), 'RM7')}<span class="ayt">lebih mahal<br>daripada</span>${brg(G.buku(1, '#3C8DDB'), 'RM ?')}</div>`);
} },
ingat2: { tj: 'Ingat!', sp: '4.2.1', hlm: 5, c: 'Salin dalam buku.', m() { ingat(['Sen tidak cukup? <mark>Tukar RM1 = 100 sen</mark>', '<mark>Beza</mark> besar tolak kecil', '<mark>Baki</mark> wang dibayar tolak harga', '<span>? − RM2 158.90 = RM437.60</span> <mark>guna tambah</mark>']); } },
/* 3 tambah dan tolak */
bAkaun: { tj: 'Buku Akaun', sp: '4.3.1', hlm: 7, c: 'Wang masuk tambah. Wang keluar tolak.', m() {
  kira({ g: `<table class="jd kcl"><tr><th>Tarikh</th><th>Wang masuk</th><th>Wang keluar</th><th>Baki</th></tr><tr><td>31/5/2019</td><td></td><td></td><td>RM1 020.00</td></tr><tr><td>2/6/2019</td><td>RM280.00</td><td></td><td>?</td></tr><tr><td>17/8/2019</td><td></td><td>RM400.00</td><td>?</td></tr></table>`, a: `<span style="font-size:31px;white-space:nowrap">RM1 020 + RM280 − RM400 = ${KT}</span>`, k: [tambah(RS, 102000, 28000), tolak(RS, 130000, 40000)], j: 'Baki RM900', maks: 250 });
} },
bPilih: { tj: 'Tambah atau Tolak?', sp: '4.3.1', hlm: 7, c: 'Dengar perkataan. Pilih operasi.', m() {
  soal([['Lebih murah', 'tolak', ['tambah', 'tolak'], 'Lebih murah: harga jadi kurang.'], ['Lebih mahal', 'tambah', ['tambah', 'tolak'], 'Lebih mahal: harga jadi lebih.'], ['Wang masuk', 'tambah', ['tambah', 'tolak'], 'Wang jadi lebih banyak.'], ['Wang keluar', 'tolak', ['tambah', 'tolak'], 'Wang jadi kurang.']]);
} },
bModel: { tj: 'Harga Model C', sp: '4.3.1', hlm: 7, c: 'Lebih murah tolak. Lebih mahal tambah.', m() {
  kira({ g: `<div class="baris mdl">${brg(G.tablet(.45, '#E0303F'), 'A: RM3 460.80')}${brg(G.tablet(.45, '#F0902A'), 'B: RM680.90 lebih murah')}${brg(G.tablet(.45, '#9FE0A0'), 'C: RM1 027.60 lebih mahal')}</div>`, a: S2(`RM3 460.80 − RM680.90 + RM1 027.60 = ${KT}`), k: [tolak(RS, 346080, 68090), tambah(RS, 277990, 102760)], j: 'Model C berharga RM3 807.50' });
} },
bCari: { tj: 'Cari Nilai', sp: '4.3.1', hlm: 8, c: '7 + ? − 3 = 8. Berapa?', m() { kira({ a: S2(`RM7 945.30 + ${KT} − RM324 = RM8 895`), k: [tolak(RS, 794530, 32400), tolak(RS, 889500, 762130)], j: 'RM1 273.70' }); } },
bAnggar: { tj: 'Semak dengan Anggaran', sp: '4.3.1', hlm: 8, c: 'Bundar kepada ratus terdekat.', m() {
  soal([['RM7 945.30 →', 'RM7 900', ['RM7 900', 'RM8 000'], 'Lihat digit puluh: 4.'], ['RM324 →', 'RM300', ['RM300', 'RM400'], 'Lihat digit puluh: 2.'], ['RM8 895 →', 'RM8 900', ['RM8 800', 'RM8 900'], 'Lihat digit puluh: 9.'], [S2('RM7 900 − RM300 = RM7 600') + '<br>' + S2('RM8 900 − RM7 600 ='), 'RM1 300', ['RM1 300', 'RM2 300'], '89 − 76 = 13'], ['RM1 273.70 hampir RM1 300?', 'Ya, wajar', ['Ya, wajar', 'Tidak wajar']]]);
} },
bCuba: { tj: 'Cuba Ini', sp: '4.3.1', hlm: 8, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([[S2('RM909 + RM751 − 75 sen'), rs(90900 + 75100 - 75), ['RM1 659.25', 'RM1 660.25', 'RM1 585'], '75 sen = RM0.75'], [S2('RM2 048.50 − RM563.90 + RM827'), rs(204850 - 56390 + 82700), ['RM657.60', 'RM2 311.60', 'RM2 411.60'], 'Tolak dahulu, kemudian tambah.'], [S2(`RM3 420 + ${KT} − RM2 089 = RM2 537`), rm(2537 + 2089 - 3420), ['RM1 206', 'RM3 868', 'RM4 626'], 'RM2 537 + RM2 089, kemudian tolak RM3 420.']]);
} },
ingat3: { tj: 'Ingat!', sp: '4.3.1', hlm: 7, c: 'Salin dalam buku.', m() { ingat(['Kira ikut turutan <mark>dari kiri ke kanan</mark>', '<mark>Lebih murah</mark> tolak', '<mark>Lebih mahal</mark> tambah', 'Semak dengan <mark>anggaran</mark>']); } },
/* 4 darab */
dHamper: { tj: '2 Buah Hamper', sp: '4.4.1', hlm: 9, c: 'Setiap hamper RM211.', m() {
  kira({ g: `<div class="baris">${[1, 2].map(() => `<div class="hmp">${brg(G.hamper(.85), 'RM211')}${longgok(pecahNota(211), .8)}</div>`).join('')}</div>`, a: S2(`2 × RM211 = ${KT}`), k: [darab(RM, 211, 2)], j: 'Jumlah harga RM422' });
} },
dSifar: { tj: 'Darab 10, 100, 1 000', sp: '4.4.1', hlm: 9, c: 'Tekan. Lihat bilangan sifar.', m() {
  const b = new Set(), K = [1, 10, 100, 1000], w = z => `<span style="color:${MR}">${z}</span>`, n = (v, z) => { const t = f(v * 10 ** z); let s = '', k = 0; for (let i = t.length - 1; i >= 0; i--) { s = (t[i] === '0' && k < z ? (k++, w(0)) : t[i]) + s; } return s; };
  papar(`<div class="baris sfk" style="gap:20px 40px">${[76, 9].map(v => `<div style="display:grid;gap:12px">${K.map((k, z) => v * k > 10000 ? '' : `<button type="button" class="kad sf" data-v="${v}" data-z="${z}">${n(1, z)} × RM${v} = <span class="ktk">?</span></button>`).join('')}</div>`).join('')}</div>`);
  const S = P.querySelectorAll('.sf'); klik('.sf', (k, i) => { if (b.has(i)) return; b.add(i); k.classList.add('pilih'); k.querySelector('.ktk').outerHTML = `RM${n(+k.dataset.v, +k.dataset.z)}`; ton(450 + i * 50); cakap(+k.dataset.z ? `Tambah ${k.dataset.z} sifar.` : 'Darab 1 kekal.'); if (b.size === S.length) siap('Bilangan sifar sama!'); });
} },
dSepuluh: { tj: '10 × RM148.25', sp: '4.4.1', hlm: 9, c: 'Tulis 0 dahulu.', m() { kira({ a: S2(`10 × RM148.25 = ${KT}`), k: [darab(RS, 14825, 10)], j: 'RM1 482.50' }); } },
dJam: { tj: '3 Utas Jam', sp: '4.4.1', hlm: 10, c: 'Darab sen dahulu.', m() { kira({ g: `<div class="baris">${brg(G.jam(1), 'RM82.30')}${brg(G.jam(1), 'RM82.30')}${brg(G.jam(1), 'RM82.30')}</div>`, a: S2(`3 × RM82.30 = ${KT}`), k: [darab(RS, 8230, 3)], j: 'RM246.90' }); } },
dBesar: { tj: '9 × RM317.80', sp: '4.4.1', hlm: 10, c: '9 × 80 sen = 720 sen', m() { kira({ a: S2(`9 × RM317.80 = ${KT}`), t: [`<small>9 × 80 sen = 720 sen</small><small>720 sen = <mark>RM7.20</mark></small>`], k: [darab(RS, 31780, 9)], j: 'RM2 860.20' }); } },
dCuba: { tj: 'Cuba Ini', sp: '4.4.1', hlm: 10, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '5 × RM29', k: darab(RM, 29, 5), j: rm(145) }, { a: '4 × RM340', k: darab(RM, 340, 4), j: rm(1360) }, { a: '8 × RM794.20', k: darab(RS, 79420, 8), j: rs(79420 * 8) }]); } },
dJadual: { tj: 'Jumlah Harga', sp: '4.4.1', hlm: 10, c: 'Berapakah jumlah harga?', m() {
  const X = [[G.periuk(.8), 10, 24550, ['RM245.50', 'RM2 455', 'RM24 550']], [G.kipas(.7), 100, 6800, ['RM680', 'RM6 800', 'RM68 000']], [G.buku(.62, '#D9A066'), 1000, 500, ['RM500', 'RM5 000', 'RM50 000']]];
  soal(X.map(([g, k, h, p]) => [`<div class="baris">${g}<span>${f(k)} × ${rs(h)}</span></div>`, rs(k * h), p, `Lihat ${String(k).length - 1} sifar pada ${f(k)}.`]));
} },
ingat4: { tj: 'Ingat!', sp: '4.4.1', hlm: 9, c: 'Salin dalam buku.', m() { ingat(['<mark>× 10</mark> RM76 → RM760', '<mark>× 100</mark> RM76 → RM7 600', 'Darab <mark>sen</mark> dahulu, kemudian <mark>ringgit</mark>', '720 sen = RM7.20']); } },
/* 5 bahagi */
hAgih: { tj: 'Agih Sama Banyak', sp: '4.5.1', hlm: 11, c: 'Tekan wang. Agih kepada 2 orang.', m() {
  const N = [100, 100, 100, 100, 50, 50], j = [0, 0]; let n = 0;
  papar(`<div class="ayt">${S2(`RM500 ÷ 2 = ${KT}`)}</div>`); papar(`<div class="baris">${N.map(x => `<button type="button" class="kad ag" data-n="${x}" style="padding:8px">${nota(x, 1.1)}</button>`).join('')}</div>`);
  papar(`<div class="baris" style="gap:40px">${['#FF9FBF', '#8FC7F5'].map((w, i) => `<div class="tg" style="width:380px;min-height:170px"><div class="baris"><svg width="60" height="60" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="${w}"/><circle cx="21" cy="26" r="4" fill="${DK}"/><circle cx="39" cy="26" r="4" fill="${DK}"/><path d="M18 38q12 12 24 0" stroke="${DK}" stroke-width="4" fill="none" stroke-linecap="round"/></svg><b class="n">RM0</b></div><div class="lgk"></div></div>`).join('')}</div>`);
  const T = P.querySelectorAll('.tg');
  klik('.ag', b => { if (b.disabled) return; const v = +b.dataset.n, i = j[0] <= j[1] ? 0 : 1; b.disabled = true; b.style.visibility = 'hidden'; j[i] += v; T[i].querySelector('.n').textContent = rm(j[i]); T[i].querySelector('.lgk').insertAdjacentHTML('beforeend', nota(v, .75)); ton(450 + n * 50); if (++n === 6) { P.children[1].innerHTML = 'RM500 ÷ 2 = <mark>RM250</mark>'; P.children[2].remove(); siap('Setiap orang dapat RM250.'); } });
} },
hPanjang: { tj: 'Bahagi Cara Panjang', sp: '4.5.1', hlm: 11, c: 'Bahagi, darab, tolak, turunkan.', m() { kira({ a: '<div class="lkh"><span>1. Bahagi</span><span>2. Darab</span><span>3. Tolak</span><span>4. Turunkan</span></div>', asing: 1, k: [bahagi(RM, 500, 2), bahagi(RM, 730, 10)], sisi: 1, lbl: ['RM500 ÷ 2', 'RM730 ÷ 10'], j: 'RM250<br>RM73', maks: 380 }); } },
hMangga: { tj: 'Harga Sebiji Mangga', sp: '4.5.1', hlm: 12, c: '5 biji RM8. Tukar kepada sen!', m() { kira({ g: brg(G.mangga(1), '5 biji RM8'), a: S2(`RM8 ÷ 5 = ${KT}`), asing: 1, sisi: 1, lbl: ['Cara 1', 'Cara 2'], k: [bahagi({ u: ['sen'] }, 800, 5), bahagi(RS, 800, 5)], j: '160 sen = RM1.60', maks: 370 }); } },
hKereta: { tj: 'Harga Seunit', sp: '4.5.1', hlm: 12, c: '8 kereta RM1 008.40. Satu berapa?', m() { kira({ g: G.kereta(1.4), a: S2(`RM1 008.40 ÷ 8 = ${KT}`), k: [bahagi(RS, 100840, 8)], j: 'Seunit RM126.05' }); } },
hSeribu: { tj: 'Bahagi 1 000', sp: '4.5.1', hlm: 13, c: 'RM3 650 = RM3 650.00', m() { kira({ a: S2(`RM3 650 ÷ 1 000 = ${KT}`), k: [bahagi(RS, 365000, 1000)], j: 'RM3.65' }); } },
hCuba: { tj: 'Cuba Ini', sp: '4.5.1', hlm: 13, c: 'Isi jawapan dari kiri.', m() { tulis([{ a: 'RM290 ÷ 2', k: bahagi(RM, 290, 2), j: rm(145) }, { a: 'RM6 120 ÷ 4', k: bahagi(RM, 6120, 4), j: rm(1530), c: 'Isi dari kiri.' }, { a: 'RM471.60 ÷ 8', k: bahagi(RS, 47160, 8), j: rs(47160 / 8), c: 'Isi dari kiri.' }]); } },
hCuba2: { tj: 'Cabar Minda', sp: '4.5.1', hlm: 13, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([[`<div class="baris">${G.oren(1)}<span>8 biji oren RM10. Sebiji?</span></div>`, rs(1000 / 8), ['RM0.80', 'RM1.25', 'RM1.50'], 'RM10.00 ÷ 8'], ['50 sen ÷ 10 =', rs(5), ['RM0.05', 'RM0.50', 'RM5'], '50 sen ÷ 10 = 5 sen'], [S2('RM10 000 ÷ 1 000 ='), rm(10), ['RM10', 'RM100', 'RM1'], 'Buang 3 sifar.'], [S2('RM1 024.50 ÷ 10 ='), rs(10245), ['RM10.24', 'RM102.45', 'RM1 024.50'], 'Titik gerak 1 tempat ke kiri.']]);
} },
ingat5: { tj: 'Ingat!', sp: '4.5.1', hlm: 13, c: 'Salin dalam buku.', m() { ingat(['<mark>Bahagi, darab, tolak, turunkan</mark>', 'Titik dan RM ditulis <mark>selajur</mark>', '<span>RM8 = RM8.00 = 800 sen</span>', 'RM8 ÷ 5 = RM1.60']); } }
,
/* 6 mata wang */
mAsean: { tj: 'Mata Wang ASEAN', sp: '4.6.1', hlm: 14, c: 'Tekan setiap negara. Sebut mata wangnya.', m() {
  const X = [['Myanmar', 'kyat', 130, 58, '#F0902A'], ['Laos', 'kip', 340, 50, '#A46BD6'], ['Thailand', 'baht', 250, 136, '#2FA79B'], ['Vietnam', 'dong', 520, 104, '#7FB82E'], ['Kemboja', 'riel', 430, 190, '#D9A400'], ['Malaysia', 'ringgit', 250, 268, '#E0485A'], ['Singapura', 'dolar', 330, 346, '#C2456B'], ['Brunei', 'dolar', 610, 262, '#C98A00'], ['Filipina', 'peso', 760, 160, '#3C7FD0'], ['Indonesia', 'rupiah', 600, 374, '#3FA84A']], b = new Set();
  papar(`<svg class="gb" width="930" height="412" viewBox="0 0 900 412" role="group" aria-label="Peta ringkas negara ASEAN"><rect width="900" height="412" rx="40" fill="#BFE6FA"/><g fill="#A9DC9A"><path d="M60 0h560q-10 60 0 110 10 60-90 110-60 34-130 0-40 10-70 60 30 60 40 110-60 20-80-40-20-70-10-130-60-20-110-90-60-60-110-130z"/><path d="M420 330q40-90 150-120 130-20 190 60 20 60-60 110-60 30-150 10-90 0-130-60z"/><path d="M690 80q60-40 110 10 60 80 20 150-60 30-100-30-50-70-30-130z"/><path d="M160 300q80 20 160 100H230q-50-40-70-100z"/></g>${X.map(([n, w, x, y, c], i) => `<g class="ng" data-i="${i}" role="button" tabindex="0" aria-label="${n}" style="cursor:pointer"><rect x="${x - 78}" y="${y - 34}" width="156" height="68" rx="18" fill="#fff" stroke="${c}" stroke-width="5"/>${teks(x, y + 9, n, 27)}</g>`).join('')}</svg>`);
  P.querySelectorAll('.ng').forEach((g, i) => { const go = () => { if (b.has(i)) return; b.add(i); const [n, w, x, y] = X[i]; g.innerHTML = g.innerHTML.replace(/<text[\s\S]*<\/text>/, teks(x, y - 7, n, 23) + teks(x, y + 22, w, 28, '#B0123F')).replace('fill="#fff"', 'fill="#FFF3B0"'); ton(450 + i * 40); cakap(`Mata wang ${n} ialah ${w}.`); if (b.size === 10) siap('Sebut semua mata wang sekali lagi!'); }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } }; });
} },
mPadan: { tj: 'Padankan', sp: '4.6.1', hlm: 14, c: 'Tekan negara, kemudian mata wang.', m() {
  const N = [['Malaysia', 'ringgit'], ['Filipina', 'peso'], ['Myanmar', 'kyat'], ['Kemboja', 'riel'], ['Laos', 'kip']]; let a = null, j = 0;
  papar(`<div class="baris">${N.map(([n]) => `<button type="button" class="kad kata a" data-n="${n}">${n}</button>`).join('')}</div>`); papar(`<div class="baris">${kocok(N).map(([n, w]) => `<button type="button" class="kad b" data-n="${n}">${w}</button>`).join('')}</div>`);
  klik('.a', b => { P.querySelectorAll('.a').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); });
  klik('.b', b => { if (!a) return cakap('Pilih negara dahulu.'); if (a.dataset.n !== b.dataset.n) { goyang(b); return silap(); } [a, b].forEach(x => { x.classList.remove('pilih'); x.classList.add('ok'); x.disabled = true; }); a.innerHTML += `<br>${b.textContent}`; b.style.visibility = 'hidden'; a = null; ++j === N.length ? siap() : betul(); });
} },
mLain: { tj: 'Negara Lain', sp: '4.6.1', hlm: 15, c: 'Teka dahulu. Kemudian tekan kad.', m() { bukaKad([['Amerika Syarikat', 'dolar'], ['Great Britain', 'pound'], ['Australia', 'dolar'], ['Arab Saudi', 'riyal'], ['Jepun', 'yen']].map(([a, b]) => [`<span style="font-size:28px">${a}</span>`, `<span style="font-size:34px;color:#B0123F">${b}</span>`])); } },
mCuba: { tj: 'Cuba Ini', sp: '4.6.1', hlm: 15, c: 'Lengkapkan.', m() { soal([[`Mata wang Vietnam ialah ${KT}`, 'dong', ['dong', 'kip', 'baht']], [`Mata wang ${KT} ialah rupiah`, 'Indonesia', ['Indonesia', 'Thailand', 'Filipina']], [`Baht ialah mata wang ${KT}`, 'Thailand', ['Myanmar', 'Laos', 'Thailand']], [`${KT} ialah mata wang Jepun`, 'Yen', ['Riyal', 'Yen', 'Pound']], [`Mata wang ${KT} ialah dolar`, 'Brunei', ['Kemboja', 'Brunei', 'Myanmar']]]); } },
mNilai: { tj: 'Nilai RM1', sp: '4.6.2', hlm: 16, c: 'Tekan negara. RM1 jadi berapa?', m() {
  papar(`<div class="baris">${nota(1, 1.5)}<span class="tmb">=</span><div class="hasil nl" style="min-width:420px;font-size:44px">?</div></div>`);
  papar(`<div class="baris" style="max-width:1000px">${KADAR.map(([n], i) => `<button type="button" class="kad kata kd" data-i="${i}">${n}</button>`).join('')}</div>`); papar('<div style="font-size:22px">Contoh buku teks: kadar pada 18/7/2018. Kadar sentiasa berubah.</div>'); const b = new Set();
  klik('.kd', (k, i) => { P.querySelectorAll('.kd').forEach(x => x.classList.remove('pilih')); k.classList.add('pilih'); P.querySelector('.nl').textContent = `${KADAR[i][2]} ${KADAR[i][1]}`; b.add(i); ton(450 + i * 40); cakap(`RM1 = ${KADAR[i][2]} ${KADAR[i][1]}.`); if (b.size === 4) siap(`RM1 = ${KADAR[i][2]} ${KADAR[i][1]}.`); });
} },
mCuba2: { tj: 'Cuba Ini', sp: '4.6.2', hlm: 16, c: 'Rujuk jadual. RM1 sama dengan berapa?', m() {
  const j = n => KADAR.find(k => k[0] === n), q = (n, p) => [`${n}: RM1 = ${KT} ${j(n)[1]}`, j(n)[2], p];
  soal([q('Singapura', ['0.34', '8.22', '13.18']), q('Thailand', ['0.34', '8.22', '352.42']), q('Kemboja', ['1 003.82', '2 083.18', '5 706.76']), q('Laos', ['3 551.59', '2 083.18', '352.42'])], `<div class="baris" style="gap:12px">${[KADAR.slice(0, 3), KADAR.slice(3, 6), KADAR.slice(6)].map(K => `<table class="jd kcl"><tr><th>Negara</th><th>RM1</th></tr>${K.map(k => `<tr><td>${k[0]}</td><td>${k[2]} ${k[1]}</td></tr>`).join('')}</table>`).join('')}</div>`);
} },
ingat6: { tj: 'Ingat!', sp: '4.6.1', hlm: 16, c: 'Salin dalam buku.', m() { ingat(['<span>Malaysia <mark>ringgit</mark></span> <span>Thailand <mark>baht</mark></span>', '<span>Indonesia <mark>rupiah</mark></span> <span>Filipina <mark>peso</mark></span>', '<span>Singapura, Brunei <mark>dolar</mark></span> <span>Vietnam <mark>dong</mark></span>', '<span>Laos <mark>kip</mark></span> <span>Kemboja <mark>riel</mark></span> <span>Myanmar <mark>kyat</mark></span>']); } },
/* 7 celik wang */
cPerlu: { tj: 'Keperluan & Kehendak', sp: '4.7.1', hlm: 17, c: 'Mana yang mesti ada?', m() {
  const k = (t, w, X) => `<div class="kpk" style="--w:${w}"><b>${t}</b><div class="baris">${X.map(([g, n]) => `<div>${g}<small>${n}</small></div>`).join('')}</div></div>`;
  belajar([() => papar('<div class="baris dua2" style="gap:26px;align-items:stretch"></div>'), () => { P.querySelector('.dua2').insertAdjacentHTML('beforeend', k('Keperluan', '#C9F2C2', [[G.makan(1), 'makanan'], [G.rumah(1), 'tempat tinggal'], [G.baju(1), 'pakaian']])); cakap('Mesti ada untuk terus hidup.'); }, () => { P.querySelector('.dua2').insertAdjacentHTML('beforeend', k('Kehendak', '#FFD9E6', [[G.mainan(1), 'mainan'], [G.aiskrim(.9), 'aiskrim'], [G.tablet(.85, '#8FD8F7'), 'tablet']])); cakap('Hidup lebih selesa. Boleh tunggu.'); }, () => { papar(H('Guna wang untuk keperluan dahulu')); }]);
} },
cAsing: { tj: 'Asingkan', sp: '4.7.1', hlm: 19, c: 'Keperluan atau kehendak?', m() { asing([['Keperluan', '#C9F2C2'], ['Kehendak', '#FFD9E6']], [[G.makan(.8), 'makanan', 0], [G.mainan(.8), 'mainan', 1], [G.baju(.8), 'pakaian', 0], [G.aiskrim(.75), 'aiskrim', 1], [G.jam(.7), 'jam tangan', 1], [G.rumah(.8), 'tempat tinggal', 0], [G.tablet(.7, '#8FD8F7'), 'tablet', 1]]); } },
cSimpan: { tj: 'Simpan, Labur, Derma', sp: '4.7.2', hlm: 18, c: 'Ke mana wang kita pergi?', m() {
  const X = [[G.tabung(1.3), 'Menyimpan', 'guna pada masa hadapan'], [G.graduan(1.4), 'Melabur', 'RM5 000 untuk pendidikan anak'], [G.hati(1.2), 'Derma', 'bantu mangsa banjir']];
  belajar([() => papar('<div class="baris sld" style="align-items:stretch"></div>'), ...X.map(([g, n, t], i) => () => { P.querySelector('.sld').insertAdjacentHTML('beforeend', `<div class="kpk muncul" style="--w:${['#FFD9E6', '#CFE4FF', '#FFE27A'][i]};width:340px">${g}<b>${n}</b><small>${t}</small></div>`); cakap(['Simpan sedikit demi sedikit.', 'Melabur supaya wang bertambah.', 'Derma kepada yang memerlukan.'][i]); })]);
} },
cPilih: { tj: 'Apa Nama Tindakan Ini?', sp: '4.7.2', hlm: 1, c: 'Baca. Kemudian pilih.', m() {
  const p = ['simpan', 'labur', 'derma'];
  soal([['Dina masukkan RM100 ke dalam tabung.', 'simpan', p], ['Beri RM50 kepada orang miskin.', 'derma', p], ['RM5 000 untuk pendidikan anak, supaya bertambah.', 'labur', p], ['Beri pakaian kepada mangsa banjir.', 'derma', p]]);
} },
cTabung: { tj: 'Tabung Saya', sp: '4.7.2', hlm: 1, c: 'Dulu RM200. Ibu masukkan RM250.', m() { bayarTabung(); } },
cBaik: { tj: 'Cuba Ini', sp: '4.7.2', hlm: 19, c: 'Jawab dahulu. Kemudian tekan kad.', m() { bukaKad([[G.tabung(1), 'untuk masa hadapan'], [G.graduan(1.1), 'melanjutkan pelajaran'], [G.hati(.9), 'pakaian, makanan, barang keperluan']].map((k, i) => [`<span style="display:grid;gap:8px;justify-items:center;font-size:26px">${k[0]}${['Mengapa menyimpan?', 'Satu lagi sebab?', 'Apa boleh kita derma?'][i]}</span>`, `<span style="font-size:27px;color:#B0123F">${k[1]}</span>`])); } },
ingat7: { tj: 'Ingat!', sp: '4.7.1', hlm: 17, c: 'Salin dalam buku.', m() { ingat(['<mark>Keperluan</mark> makanan, tempat tinggal, pakaian', '<mark>Kehendak</mark> hidup lebih selesa', '<mark>Menyimpan dan melabur</mark> untuk masa hadapan', 'Guna wang untuk <mark>keperluan dahulu</mark>']); } },
/* 8 selesaikan masalah */
sCerita: { tj: 'Reka Cerita', sp: '4.8.1', hlm: 20, c: 'Ayat matematik ini ada cerita!', m() {
  belajar([B2('RM2 450 + RM3 800 = RM6 250'), () => papar(`<div class="ayt muncul">Encik Azri menyumbang <mark>RM2 450</mark>.</div>`), () => papar(`<div class="ayt muncul">Puan Sim menyumbang <mark>RM3 800</mark>.</div>`), () => papar(`<div class="ayt muncul">Jumlah sumbangan mereka <mark>RM6 250</mark>.</div>`), () => { papar(`<div class="baris muncul">${H(S2('RM7 618.90 − RM3 427.50') + ' ' + S2('= RM4 191.40'))}</div>`); cakap('Sekarang reka cerita kamu sendiri!'); }]);
} },
sReka: { tj: 'Lengkapkan Cerita', sp: '4.8.1', hlm: 20, c: 'Isi petak ikut turutan cerita.', m() {
  cerita([['9 × RM218.50 = RM1 966.50', 'Seutas jam berharga RM218.50. Peniaga membeli {9} utas jam. Jumlah bayaran {RM1 966.50}.', ['9', 'RM1 966.50', 'RM218.50']], ['RM6 152.40 ÷ 6 = RM1 025.40', 'Ayah membahagikan {RM6 152.40} sama banyak kepada {6} orang anak. Setiap anak mendapat {RM1 025.40}.', ['RM6 152.40', '6', 'RM1 025.40']]]);
} },
sRiba: { tj: 'Harga Komputer Riba', sp: '4.8.2', hlm: 21, c: '3 kali harga mesin pencetak.', m() {
  const p = n => `<span class="bar">${Array.from({ length: n }, () => '<i>RM429.99</i>').join('')}</span>`;
  kira({ g: `<table class="mbar"><tr><td>${G.pencetak(.7)}</td><td>${p(1)}</td></tr><tr><td>${G.riba(.7)}</td><td>${p(3)}</td></tr></table>`, a: S2(`3 × RM429.99 = ${KT}`), k: [darab(RS, 42999, 3)], j: 'Komputer riba RM1 289.97', c2: 'Semak: RM429.99 + RM429.99 + RM429.99' });
} },
sKamera: { tj: 'Kamera dan Beg', sp: '4.8.2', hlm: 22, c: 'Kira jumlah harga kedua-duanya.', m() { kira({ g: `<div class="baris">${brg(G.kamera(.62), 'RM980')}${brg(G.beg(.6), 'kurang RM275 daripada kamera')}</div>`, a: S2(`RM980 − RM275 + RM980 = ${KT}`), k: [tolak(RM, 980, 275), tambah(RM, 705, 980)], j: 'RM1 685' }); } },
sPakej: { tj: 'Rombongan', sp: '4.8.2', hlm: 23, c: '6 orang bayar RM8 268. Seorang berapa?', m() { kira({ g: G.kapal(1.5), a: S2(`RM8 268 ÷ 6 = ${KT}`), k: [bahagi(RM, 8268, 6)], j: 'Seorang RM1 378' }); } },
sBaki: { tj: 'Baki Ibu Tim', sp: '4.8.2', hlm: 23, c: 'Beri baki guna RM10 dan RM5.', m() { bayar([[25, 'RM2 000 − RM1 975 = baki RM25', a => a.includes(10) && a.includes(5)]], [10, 5]); } },
sCuba: { tj: 'Cuba Ini', sp: '4.8.2', hlm: 23, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([['Simpanan Zara RM369.80. Aisya kurang RM154.10. Simpanan Aisya?', rs(36980 - 15410), ['RM215.70', 'RM225.70', 'RM523.90'], 'Kurang daripada: tolak.'], ['5 pendingin hawa RM4 944. Harga sebuah?', rs(494400 / 5), ['RM98.88', 'RM988.80', 'RM998.80'], 'RM4 944 ÷ 5'], ['Ada RM5 000. Beli barang RM1 685. Baki?', rm(5000 - 1685), ['RM3 315', 'RM3 415', 'RM4 325'], 'RM5 000 − RM1 685']]);
} },
ingat8: { tj: 'Ingat!', sp: '4.8.2', hlm: 21, c: 'Salin dalam buku.', m() { ingat(['<mark>Diberi</mark> maklumat dalam soalan', '<mark>Dicari</mark> apa yang ditanya', '<mark>Cara</mark> tambah, tolak, darab atau bahagi', '<mark>Semak</mark> jawapan']); } }
};
const KADAR = [['Singapura', 'dolar', '0.34'], ['Thailand', 'baht', '8.22'], ['Indonesia', 'rupiah', '3 551.59'], ['Filipina', 'peso', '13.18'], ['Brunei', 'dolar', '0.34'], ['Vietnam', 'dong', '5 706.76'], ['Laos', 'kip', '2 083.18'], ['Kemboja', 'riel', '1 003.82'], ['Myanmar', 'kyat', '352.42']];
function bayarTabung() {
  let j = 200, n = 0; const N = [100, 100, 50];
  papar(`<div class="baris" style="gap:40px"><div class="tbg">${G.tabung(2)}</div><div class="besar jm" style="font-size:96px">RM200</div></div>`); papar(`<div class="baris">${N.map(x => `<button type="button" class="kad tn" data-n="${x}" style="padding:10px 14px">${nota(x, 1.4)}</button>`).join('')}</div>`);
  klik('.tn', b => { if (b.disabled) return; b.disabled = true; b.style.visibility = 'hidden'; j += +b.dataset.n; P.querySelector('.jm').textContent = rm(j); ton(500 + n * 90); if (++n === 3) { P.lastElementChild.remove(); papar(H('RM200 + RM250 = RM450')); siap('Semakin banyak!'); } });
}
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Tambah Wang', w: '#8FD8F7', i: 'RM +', s: ['tBasikal', 'tBayar', 'tTiga', 'tSen', 'tCari', 'tCuba', 'tCuba2', 'ingat1'] },
  { nama: 'Tolak Wang', w: '#FFC4D6', i: 'RM −', s: ['lPiano', 'lBaki', 'lBil', 'lZaki', 'lCari', 'lCuba', 'lCabar', 'ingat2'] },
  { nama: 'Tambah dan Tolak Wang', w: '#BFD9FF', i: '+ −', s: ['bAkaun', 'bPilih', 'bModel', 'bCari', 'bAnggar', 'bCuba', 'ingat3'] },
  { nama: 'Darab Wang', w: '#BFE8A8', i: 'RM ×', s: ['dHamper', 'dSifar', 'dSepuluh', 'dJam', 'dBesar', 'dCuba', 'dJadual', 'ingat4'] },
  { nama: 'Bahagi Wang', w: '#FFD98A', i: 'RM ÷', s: ['hAgih', 'hPanjang', 'hMangga', 'hKereta', 'hSeribu', 'hCuba', 'hCuba2', 'ingat5'] },
  { nama: 'Mata Wang', w: '#A9E4E8', i: '<span style="font-size:.7em">baht peso</span>', s: ['mAsean', 'mPadan', 'mLain', 'mCuba', 'mNilai', 'mCuba2', 'ingat6'] },
  { nama: 'Celik Wang', w: '#E3CCFF', i: G.tabung(.8), s: ['cPerlu', 'cAsing', 'cSimpan', 'cPilih', 'cTabung', 'cBaik', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['sCerita', 'sReka', 'sRiba', 'sKamera', 'sPakej', 'sBaki', 'sCuba', 'ingat8'] }
];
mulaNota();
