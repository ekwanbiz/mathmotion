'use strict';
/* Tahun 3 · Bab 5: Masa dan Waktu. Buku teks Jilid 2 hlm 25–48.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 3 · Bab 5', tajuk: 'Masa dan Waktu' };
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
const J = { u: ['jam'] }, M = { u: ['minit'] }, T = { u: ['saat'] }, JM = { u: ['jam', 'minit'], r: 60, w: 2 }, MT = { u: ['minit', 'saat'], r: 60, w: 2 };
const jm = (j, m) => j * 60 + m, sebutM = (v, U) => pecah(v, U).map((n, i) => n || !i ? `${n} ${U.u[i]}` : '').filter(Boolean).join(' ');
/* ---------- muka jam, jam digital, kalendar, garis masa ---------- */
function muka(h, m, s = null, z = 260, k = '#8E5BD0') {
  const p = (a, r) => [140 + r * Math.sin(a * Math.PI / 180), 140 - r * Math.cos(a * Math.PI / 180)].map(x => x.toFixed(1)).join(' ');
  return `<svg class="gb mj" width="${z}" height="${z}" viewBox="0 0 280 280" role="img" aria-label="Jam menunjukkan ${h % 12 || 12}:${String(m).padStart(2, '0')}"><circle cx="140" cy="140" r="132" fill="#fff" stroke="${k}" stroke-width="14"/>${Array.from({ length: 60 }, (_, i) => `<path d="M${p(i * 6, i % 5 ? 117 : 111)}L${p(i * 6, 122)}" stroke="${DK}" stroke-width="${i % 5 ? 2 : 5}"/>`).join('')}${Array.from({ length: 12 }, (_, i) => { if (z < 200 && (i + 1) % 3) return ''; const [x, y] = p((i + 1) * 30, 95).split(' '); return z < 200 ? teks(x, +y + 13, i + 1, 38) : teks(x, +y + 9, i + 1, 27); }).join('')}<path d="M140 140L${p(((h % 12) + m / 60) * 30, 50)}" stroke="#E0303F" stroke-width="12" stroke-linecap="round"/><path d="M140 140L${p((m + (s || 0) / 60) * 6, 76)}" stroke="${DK}" stroke-width="8" stroke-linecap="round"/>${s === null ? '' : `<path d="M${p(s * 6 + 180, 22)}L${p(s * 6, 104)}" stroke="#2B9A3F" stroke-width="4" stroke-linecap="round"/>`}<circle cx="140" cy="140" r="9" fill="${DK}"/></svg>`;
}
const digital = (h, m, s) => `<span class="dgt">${h}:${String(m).padStart(2, '0')}${s === undefined ? '' : `<small>${String(s).padStart(2, '0')}</small>`}</span>`;
const BLN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'], HARI = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
const adaHari = b => new Date(2019, b + 1, 0).getDate(), hariApa = (t, b) => HARI[new Date(2019, b, t).getDay()];
const kalendar = (b, tekan) => { const m = new Date(2019, b, 1).getDay(), n = adaHari(b); return `<div class="kal"><b>${BLN[b]} 2019</b><div>${HARI.map(h => `<i>${h}</i>`).join('')}${'<span></span>'.repeat(m)}${Array.from({ length: n }, (_, i) => tekan ? `<button type="button" data-t="${i + 1}">${i + 1}</button>` : `<span>${i + 1}</span>`).join('')}</div></div>`; };
// garis berkembar: atas unit besar, bawah unit kecil
const kembar = (n, r, u, k) => `<svg class="gb" width="1000" height="150" viewBox="0 0 1000 150" role="img" aria-label="Garis nombor ${u[0]} dan ${u[1]}">${grs(40, 75, 970, 75)}${Array.from({ length: n + 1 }, (_, i) => { const x = 80 + i * 820 / n; return i > k ? grs(x, 63, x, 87) : `<g class="muncul">${grs(x, 63, x, 87)}${teks(x, 46, `${i} ${u[0]}`, 30, '#1668B8')}${teks(x, 124, `${i * r} ${u[1]}`, 30, MR)}</g>`; }).join('')}</svg>`;
// garis nombor dengan lompatan. L: [[dari, ke, label, bawah?]]
const lompatan = (a, b, L, k, jw) => { const X = v => 60 + (v - a) * 760 / (b - a); return `<svg class="gb" width="840" height="252" viewBox="0 0 920 276" role="img" aria-label="Garis nombor">${grs(20, 130, 852, 130)}${Array.from({ length: b - a + 1 }, (_, i) => `${k >= L.length && a + i === jw ? `<rect x="${X(a + i) - 26}" y="144" width="52" height="46" rx="12" fill="#FFE27A" stroke="${DK}" stroke-width="3"/>` : ''}${grs(X(a + i), 118, X(a + i), 142)}${teks(X(a + i), 180, a + i, 34)}`).join('')}${L.slice(0, k).map(([p, q, t, bw], i) => { const x1 = X(p), x2 = X(q), m = (x1 + x2) / 2, w = bw ? '#E0303F' : '#1668B8', y = bw ? 192 : 112, o = bw ? 1 : -1, z = x2 > x1 ? -1 : 1; return `<g class="muncul"><path d="M${x1} ${y}Q${m} ${y + o * 84} ${x2} ${y}" fill="none" stroke="${w}" stroke-width="5"/><path d="M${x2} ${y}l${z * 16} ${o * 5}l${-z * 5} ${o * 13}z" fill="${w}"/>${teks(m, bw ? 266 : 56 - 14 + (Math.abs(q - p) < 2 ? 14 : 0), t, 32, w)}</g>`; }).join('')}${teks(888, 139, 'jam', 28)}</svg>`; };
const jdl = (k, B, ck = '') => `<table class="jd ${ck}"><tr>${k.map(x => `<th>${x}</th>`).join('')}</tr>${B.map((b, i) => `<tr data-r="${i}">${b.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const barM = (X, w = 150) => `<div class="bars">${X.map(([a, b]) => `<div style="width:${w}px"><i>${a}</i><span>${b}</span></div>`).join('')}</div>`;
/* ---------- gambar ---------- */
const G = {
  boling: s => gb(180, 90, '<path d="M4 70h172v14H4z" fill="#C98A4B"/><circle cx="44" cy="46" r="25" fill="#3A4FA8"/><circle cx="38" cy="36" r="4" fill="#fff"/><circle cx="48" cy="34" r="4" fill="#fff"/><g fill="#fff" stroke="#8895AE" stroke-width="2.5"><path d="M110 70q-10-26 0-38-4-14 6-14t6 14q10 12 0 38zM134 70q-10-26 0-38-4-14 6-14t6 14q10 12 0 38zM158 70q-10-26 0-38-4-14 6-14t6 14q10 12 0 38z"/></g><path d="M109 36h14M133 36h14M157 36h14" stroke="#E0303F" stroke-width="5"/>', s),
  basikal: s => gb(150, 96, '<g fill="none" stroke="#23304A" stroke-width="6"><circle cx="32" cy="64" r="26"/><circle cx="118" cy="64" r="26"/></g><path d="M32 64 56 28h44l18 36M56 28l22 36 22-36M78 64H32M50 18h16M100 28l-6-16h14" fill="none" stroke="#3C8DDB" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>', s),
  pokok: s => gb(100, 100, '<path d="M50 60V30" stroke="#2F8A22" stroke-width="7"/><path d="M50 40Q20 40 16 12q32 0 34 28zM50 34Q80 34 84 6 52 6 50 34z" fill="#4FB83D"/><path d="M20 58h60l-9 38H29z" fill="#D9703A"/><path d="M16 54h68v12H16z" fill="#B65200"/>', s),
  telur: s => gb(130, 96, '<path d="M14 34h102v36q0 18-18 18H32q-18 0-18-18z" fill="#8895AE"/><path d="M2 40h14M114 40h14" stroke="#5B6680" stroke-width="10" stroke-linecap="round"/><ellipse cx="65" cy="34" rx="51" ry="13" fill="#BFE6FA"/><ellipse cx="46" cy="30" rx="13" ry="10" fill="#F3D2B0"/><ellipse cx="78" cy="32" rx="14" ry="10" fill="#FFE9D0"/><path d="M42 10q6-6 0-10M66 12q6-6 0-10M90 10q6-6 0-10" stroke="#fff" stroke-width="4" fill="none"/>', s),
  kek: s => gb(110, 90, '<path d="M12 40h86v36q0 8-8 8H20q-8 0-8-8z" fill="#8A5A2B"/><path d="M8 40q0-14 47-14t47 14q-4 16-14 6-8 16-18 2-8 14-18 0-10 14-18-2-10 12-19-6z" fill="#fff"/><circle cx="34" cy="26" r="8" fill="#E0303F"/><circle cx="55" cy="22" r="8" fill="#3FA84A"/><circle cx="76" cy="26" r="8" fill="#F0902A"/>', s),
  batik: s => gb(100, 90, '<path d="M8 6h84v74q-10 8-21 0t-21 0-21 0-21 0z" fill="#1D5F8F"/><g fill="#FFC21A"><circle cx="30" cy="28" r="7"/><circle cx="70" cy="28" r="7"/><circle cx="50" cy="52" r="7"/></g><g fill="none" stroke="#FFE9B8" stroke-width="3"><circle cx="30" cy="28" r="13"/><circle cx="70" cy="28" r="13"/><circle cx="50" cy="52" r="13"/></g>', s),
  kapal: s => gb(130, 80, '<path d="M8 44q30-14 74-14 30 0 40 12-10 12-40 12-44 0-74-10z" fill="#fff" stroke="#8895AE" stroke-width="3"/><path d="M50 34 34 6h14l28 26zM50 50 34 76h14l28-26z" fill="#3C8DDB"/><path d="M10 42 4 20h12l12 18z" fill="#E0303F"/>', s),
  rumah: (s, w = '#F0702A') => gb(110, 90, `<path d="M55 6 6 44h98z" fill="${w}"/><path d="M18 44h74v42H18z" fill="#FFE9B8"/><path d="M46 58h18v28H46z" fill="#8A5A2B"/><path d="M26 54h12v12H26zM72 54h12v12H72z" fill="#3C8DDB"/>`, s)
};
/* ---------- putar jarum jam ---------- */
function putar(Q) {
  let q = 0, t = 360, kunci = false; const ini = kini;
  papar('<div class="hasil arh"></div>');
  papar(`<div class="baris" style="gap:44px"><div class="jmt" style="touch-action:none;cursor:grab"></div><div style="display:grid;gap:14px;justify-items:center"><div class="dg1"></div><div class="baris"><button type="button" class="bt" data-t="60">+ 1 jam</button><button type="button" class="bt" data-t="-60">− 1 jam</button></div><div class="baris"><button type="button" class="bt" data-t="5">+ 5 minit</button><button type="button" class="bt" data-t="-5">− 5 minit</button></div><button type="button" class="bt u" id="smk">Semak</button></div></div>`);
  const K = P.querySelector('.jmt'), lukis = () => { t = (t + 720) % 720; const h = Math.floor(t / 60) || 12; K.innerHTML = muka(h, t % 60, null, 330); P.querySelector('.dg1').innerHTML = digital(h, t % 60); P.querySelector('.arh').innerHTML = `${Q[q][1]} <b style="color:${MR}">${Q[q][2]}</b>`; };
  klik('[data-t]', b => { if (kunci) return; t += +b.dataset.t; ton(500); lukis(); });
  let seret = null; const sudut = e => { const r = K.getBoundingClientRect(); return (Math.round(Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180 / Math.PI / 30) * 5 + 60) % 60; };
  K.onpointerdown = e => { if (!kunci) { seret = 1; K.setPointerCapture(e.pointerId); K.onpointermove(e); } }; K.onpointerup = K.onpointercancel = () => { seret = null; };
  K.onpointermove = e => { if (!seret) return; let d = sudut(e) - t % 60; if (d > 30) d -= 60; if (d < -30) d += 60; if (d) { t += d; lukis(); } };
  $('#smk').onclick = () => { if (kunci) return; if (t !== Q[q][0] % 720) { goyang($('#smk')); return silap(Q[q][3]); } kunci = true; if (++q === Q.length) { q--; siap(); } else { betul(); setTimeout(() => { if (kini !== ini) return; kunci = false; lukis(); cakap('Putar lagi!'); }, 1500); } };
  lukis();
}
/* ==================== SLAID ==================== */
const KEM = [['8:00 pagi', 'Berkumpul dan taklimat', 8, 0], ['8:30 pagi', 'Kembara hutan', 8, 30], ['11:30 pagi', 'Pertolongan cemas', 11, 30], ['1:00 petang', 'Makan dan rehat', 1, 0], ['3:15 petang', 'Berkayak', 3, 15], ['9:00 malam', 'Unggun api', 9, 0]];
const A = {
/* 1 waktu */
wJadual: { tj: 'Jadual Perkhemahan', sp: '5.1.1', hlm: 25, c: 'Tekan aktiviti. Sebut waktunya.', m() {
  const b = new Set(); papar(`<div class="baris" style="gap:50px"><div style="display:grid;gap:8px">${KEM.map(k => `<button type="button" class="kad kata ak">${k[0]}<span>${k[1]}</span></button>`).join('')}</div><div class="jmk">${muka(12, 0, null, 330)}</div></div>`);
  klik('.ak', (k, i) => { b.add(i); P.querySelectorAll('.ak').forEach(x => x.classList.remove('pilih')); k.classList.add('pilih'); P.querySelector('.jmk').innerHTML = muka(KEM[i][2], KEM[i][3], null, 330); ton(480 + i * 50); const t = `${KEM[i][1]} pukul ${KEM[i][0]}.`; cakap(t); if (b.size === 6) siap(t); });
} },
wPutar: { tj: 'Putar Jarum Jam', sp: '5.1.2', hlm: 25, c: 'Tarik jarum atau tekan butang.', m() { putar([[480, 'Berkumpul', '8:00 pagi', 'Jarum jam di 8, jarum minit di 12.'], [510, 'Kembara hutan', '8:30 pagi', 'Jarum minit di 6.'], [195, 'Berkayak', '3:15 petang', 'Jarum minit di 3.']]); } },
wTiga: { tj: 'Sebelum, Semasa, Selepas', sp: '5.1.2', hlm: 27, c: 'Lihat acara sukan Lari 200 meter.', m() {
  const X = [['Lari 100 meter', '10:25 pagi'], ['Lari 200 meter', '11:05 pagi'], ['Lompat jauh', '11:30 pagi'], ['Lontar peluru', '12:15 tengah hari']];
  const t = (i, n, w) => { const k = P.querySelectorAll('.ac')[i]; k.style.background = w; k.insertAdjacentHTML('beforeend', `<b class="muncul">${n}</b>`); };
  belajar([() => papar(`<div class="baris" style="flex-wrap:nowrap;gap:14px;align-items:stretch">${X.map((x, i) => `<div class="ac">${muka(+x[1].split(':')[0], +x[1].slice(3, 5), null, 170, ['#3C8DDB', '#8E5BD0', '#E0485A', '#3FA84A'][i])}<span>${x[0]}</span><small>${x[1]}</small></div>`).join('')}</div>`), () => { t(1, 'semasa', '#FFE27A'); cakap('Lari 200 meter pukul 11:05 pagi.'); }, () => { t(0, 'sebelum', '#CFE4FF'); cakap('Sebelum itu, Lari 100 meter.'); }, () => { t(2, 'selepas', '#FFD9E6'); cakap('Selepas itu, Lompat jauh.'); }]);
} },
wAtur: { tj: 'Atur Cara Majlis', sp: '5.1.1', hlm: 26, c: 'Cari jawapan dalam atur cara.', m() {
  soalSisi(jdl(['Masa', 'Hari Anugerah Cemerlang'], [['7:30 pagi', 'Ketibaan ibu bapa dan murid'], ['8:00 pagi', 'Ketibaan tetamu kehormat'], ['8:15 pagi', 'Bacaan doa'], ['8:20 pagi', 'Lagu Negaraku dan lagu sekolah'], ['8:30 pagi', 'Ucapan Guru Besar'], ['8:40 pagi', 'Ucapan tetamu kehormat'], ['8:50 pagi', 'Penyampaian anugerah dan sijil'], ['10:20 pagi', 'Jamuan'], ['11:00 pagi', 'Bersurai']], 'kcl kr2'),
    [['Penyampaian anugerah bermula pukul?', '8:50 pagi', ['8:40 pagi', '8:50 pagi', '10:20 pagi']], ['Sebelum itu?', 'Ucapan tetamu kehormat', ['Bacaan doa', 'Ucapan tetamu kehormat', 'Jamuan'], 'Lihat baris di atasnya.'], ['Selepas penyampaian anugerah?', 'Jamuan', ['Jamuan', 'Bersurai', 'Bacaan doa'], 'Lihat baris di bawahnya.'], ['Majlis tamat pukul?', '11:00 pagi', ['8:00 pagi', '10:20 pagi', '11:00 pagi']]]);
} },
wKelas: { tj: 'Cuba Ini', sp: '5.1.1', hlm: 27, c: 'Baca jadual waktu kelas.', m() {
  soal([['Perhimpunan bermula pukul?', '7:45 pagi', ['7:45 pagi', '8:15 pagi', '8:45 pagi'], 'Lihat masa mula.'], ['Pendidikan Kesenian tamat pukul?', '10:15 pagi', ['8:45 pagi', '9:45 pagi', '10:15 pagi'], 'Lihat petak akhir.']], `<table class="jd kcl"><tr><th>Hari</th>${['7:45 – 8:15', '8:15 – 8:45', '8:45 – 9:15', '9:15 – 9:45', '9:45 – 10:15'].map(x => `<th>${x}</th>`).join('')}</tr><tr><th>Isnin</th><td style="background:#FFD9E6">Perhimpunan</td><td colspan="2" style="background:#DDF0B8">Bahasa Inggeris</td><td colspan="2" style="background:#CFE4FF">Matematik</td></tr><tr><th>Selasa</th><td>PJPK</td><td colspan="2" style="background:#FFD0A0">Bahasa Melayu</td><td colspan="2" style="background:#E3CCFF">Sains</td></tr><tr><th>Rabu</th><td colspan="2" style="background:#CFE4FF">Matematik</td><td colspan="3" style="background:#FFF08A">Pendidikan Kesenian</td></tr></table>`);
} },
ingat1: { tj: 'Ingat!', sp: '5.1.2', hlm: 27, c: 'Salin dalam buku.', m() { ingat(['<mark>Sebelum</mark> aktiviti yang lebih awal', '<mark>Semasa</mark> aktiviti yang sedang berlaku', '<mark>Selepas</mark> aktiviti yang berikutnya', 'Baca jadual: <mark>masa</mark> dan <mark>aktiviti</mark>']); } },
/* 2 kalendar */
kBulan: { tj: 'Susun Bulan', sp: '5.2.1', hlm: 28, c: 'Tekan bulan pertama dahulu.', m() {
  let j = 0; papar(`<div class="bln">${kocok(BLN).map(b => `<button type="button" class="kad kata" data-b="${b}">${b}</button>`).join('')}</div>`);
  klik('.bln .kad', b => { if (b.disabled) return; if (b.dataset.b !== BLN[j]) { goyang(b); return silap(j ? `Selepas ${BLN[j - 1]}?` : 'Bulan pertama ialah Januari.'); } b.disabled = true; b.classList.add('ok'); b.style.order = -20 + j; b.innerHTML = `${++j}. ${b.dataset.b}`; ton(420 + j * 40); if (j === 12) { papar(H('1 tahun = 12 bulan')); siap(); } });
  P.querySelectorAll('.bln .kad').forEach(b => b.style.order = 0);
} },
kMinggu: { tj: 'Hari dalam Seminggu', sp: '5.2.1', hlm: 29, c: 'Tekan 7 April hingga 13 April.', m() {
  let j = 0; papar(`<div class="baris" style="gap:40px">${kalendar(3, 1)}<div class="hr7"></div></div>`);
  klik('.kal button', b => { const t = +b.dataset.t; if (j > 6 || t < 7 + j) return; if (t !== 7 + j) { goyang(b); return silap(`Cari ${7 + j} April.`); } b.classList.add('on'); j++; ton(450 + j * 50); P.querySelector('.hr7').insertAdjacentHTML('beforeend', `<div class="muncul"><b>${t} April</b> ${hariApa(t, 3)}</div>`); if (j === 7) { P.querySelector('.hr7').insertAdjacentHTML('beforeend', H('1 minggu = 7 hari')); siap(); } else cakap(`${t} April hari ${hariApa(t, 3)}.`); });
} },
kBaca: { tj: 'Baca Kalendar', sp: '5.3.1', hlm: 28, c: 'Lihat kalendar. Kemudian pilih.', m() {
  soalSisi(kalendar(0), [['Januari ada berapa hari?', '31 hari', ['28 hari', '30 hari', '31 hari'], 'Lihat nombor terakhir.', kalendar(0)], ['Hari pertama bulan Mei?', hariApa(1, 4), ['Isnin', 'Rabu', 'Khamis'], 'Cari 1, lihat ke atas.', kalendar(4)], ['Hari terakhir bulan September?', hariApa(30, 8), ['Isnin', 'Ahad', 'Sabtu'], 'Cari 30, lihat ke atas.', kalendar(8)]]);
} },
kCari: { tj: 'Cuba Ini', sp: '5.3.1', hlm: 29, c: '', m() {
  const Q = [[1, 28, 'Tekan hari terakhir bulan Februari', 'Februari ada 28 hari'], [11, 31, 'Tekan hari terakhir bulan Disember', `31 Disember hari ${hariApa(31, 11)}`]]; let q = 0; const ini = kini;
  papar('<div class="ss"><div class="kk1"></div><div class="ayt" style="width:420px"></div></div>'); const a = P.querySelector('.ayt'), l = () => { a.textContent = Q[q][2]; P.querySelector('.kk1').innerHTML = kalendar(Q[q][0], 1); cakap('Cari nombor yang terakhir.');
    klik('.kal button', b => { if (+b.dataset.t !== Q[q][1]) { goyang(b); return silap('Cari nombor yang terakhir.'); } b.classList.add('on'); a.innerHTML = H(Q[q][3]); if (++q === 2) siap(); else { betul(); setTimeout(() => { if (kini === ini) l(); }, 1900); } }); }; l();
} },
ingat2: { tj: 'Ingat!', sp: '5.2.1', hlm: 29, c: 'Salin dalam buku.', m() { ingat(['<mark>1 minggu</mark> = 7 hari', '<mark>1 tahun</mark> = 12 bulan', 'Bulan pertama <mark>Januari</mark>', 'Bulan terakhir <mark>Disember</mark>']); } },
/* 3 perkaitan */
pJarum: { tj: 'Tiga Jarum', sp: '5.2.1', hlm: 30, c: 'Pukul 2:30. Kenal setiap jarum.', m() {
  const l = (t, w) => `<div class="kad kata muncul" style="color:${w};min-width:300px;font-size:34px">${t}</div>`;
  belajar([() => papar(`<div class="baris" style="gap:50px">${muka(2, 30, 5, 370)}<div class="jrm" style="display:grid;gap:16px;min-height:340px;align-content:center"></div></div>`), ...[['jarum jam', '#C9202F', 'Pendek dan merah.'], ['jarum minit', DK, 'Panjang.'], ['jarum saat', '#1F7A3A', 'Nipis. Bergerak paling laju.']].map(([t, w, c]) => () => { P.querySelector('.jrm').insertAdjacentHTML('beforeend', l(t, w)); cakap(c); }), () => { P.querySelector('.jrm').insertAdjacentHTML('beforeend', `<div class="muncul">${digital(2, 30, '05')}</div>`); cakap('Jam digital: 2 jam, 30 minit, 5 saat.'); }]);
} },
pSaat: { tj: '60 Saat', sp: '5.2.1', hlm: 30, c: 'Tekan. Gerakkan jarum saat satu pusingan.', m() {
  let n = 0; papar(`<div class="baris" style="gap:60px"><div class="jmk"></div><div style="display:grid;gap:18px;justify-items:center"><div class="dg1"></div><div class="besar ns" style="font-size:72px;min-width:320px"></div><button type="button" class="bt u" id="ps">+ 5 saat</button></div></div>`);
  const l = () => { P.querySelector('.jmk').innerHTML = muka(8, n === 12 ? 1 : 0, n * 5 % 60, 370); P.querySelector('.dg1').innerHTML = digital(8, n === 12 ? 1 : 0); P.querySelector('.ns').textContent = `${n * 5} saat`; }; l();
  $('#ps').onclick = () => { if (n === 12) return; n++; ton(420 + n * 30); l(); cakap(`${n * 5} saat`); if (n === 12) { $('#ps').outerHTML = H('60 saat = 1 minit'); siap('Satu pusingan lengkap!'); } };
} },
pTelur: { tj: '4 Minit = ? Saat', sp: '5.2.2', hlm: 31, c: 'Rebus telur 4 minit. Berapa saat?', m() {
  const l = k => () => { P.querySelector('.gk').innerHTML = kembar(4, 60, ['minit', 'saat'], k); if (k) cakap(`${k} minit = ${k * 60} saat`); };
  belajar([() => { papar(`<div class="baris">${G.telur(1)}<div class="ayt">4 minit = ${KT} saat</div></div>`); papar('<div class="gk"></div>'); l(0)(); }, l(1), l(2), l(3), l(4), () => { papar(H('4 × 60 saat = 240 saat')); cakap('Darab 60. Guna sifir 6!'); }]);
} },
pBina: { tj: '360 Saat = ? Minit', sp: '5.2.2', hlm: 31, c: 'Tekan sampai 360 saat.', m() {
  let n = 0; papar(`<div class="bars" style="min-height:120px"></div>`); papar('<div class="besar" style="font-size:64px"></div>'); papar('<button type="button" class="bt u" id="tb">+ 60 saat</button>');
  const l = () => { P.children[1].innerHTML = Array.from({ length: n }, (_, i) => `<div style="width:170px"><i>${(i + 1) * 60} saat</i><span>${i + 1} minit</span></div>`).join(''); P.children[2].textContent = n ? `${n * 60} saat = ${n} minit` : '0 saat'; }; l();
  $('#tb').onclick = () => { if (n === 6) return; n++; ton(440 + n * 60); l(); if (n === 6) { $('#tb').remove(); siap('360 saat = 6 minit'); } };
} },
p200: { tj: '200 Saat', sp: '5.2.2', hlm: 31, c: 'Lebih daripada 180. Kurang daripada 240.', m() {
  belajar([B2(`200 saat = ${KT}`), () => { papar(`<div class="ayt muncul">200 saat = <span style="color:#1668B8">180 saat</span> + <span style="color:${MR}">20 saat</span></div>`); cakap('180 = 3 × 60'); }, () => papar(`<div class="ayt muncul">= <span style="color:#1668B8">3 minit</span> + <span style="color:${MR}">20 saat</span></div>`), () => papar(H('200 saat = 3 minit 20 saat'))]);
} },
pJam: { tj: 'Jam dengan Minit', sp: '5.2.2', hlm: 32, c: '1 jam ialah 60 minit.', m() {
  const t = (n) => `<div class="tb3 muncul"><span>− 60</span><b>1 jam</b><i>baki ${n}</i></div>`;
  belajar([() => papar(`<div class="baris" style="gap:30px;align-items:flex-start"><div class="kpk ka" style="--w:#fff;width:520px;min-height:340px"><div class="ayt">2 jam = ${KT}</div></div><div class="kpk kb" style="--w:#fff;width:520px;min-height:340px;visibility:hidden"><div class="ayt">180 minit = ${KT}</div></div></div>`), () => P.querySelector('.ka').insertAdjacentHTML('beforeend', barM([['1 jam', '60 minit'], ['1 jam', '60 minit']], 200)), () => { P.querySelector('.ka').insertAdjacentHTML('beforeend', H('2 jam = 120 minit')); cakap('60 minit + 60 minit = 120 minit'); },
    () => { P.querySelector('.kb').style.visibility = ''; cakap('Tolak 60 berturut-turut.'); }, ...[120, 60, 0].map(n => () => P.querySelector('.kb').insertAdjacentHTML('beforeend', t(n))), () => P.querySelector('.kb').insertAdjacentHTML('beforeend', H('180 minit = 3 jam'))]);
} },
pCuba: { tj: 'Cuba Ini', sp: '5.2.2', hlm: 31, c: 'Fikir 60!', m() { soal([['Setengah minit = ? saat', '30 saat', ['15 saat', '30 saat', '50 saat'], 'Separuh daripada 60.'], ['3 jam = ? minit', '180 minit', ['120 minit', '180 minit', '300 minit'], '3 × 60'], ['240 saat = ? minit', '4 minit', ['3 minit', '4 minit', '6 minit'], '60, 120, 180, 240'], ['1 jam = ? saat', '3 600 saat', ['60 saat', '360 saat', '3 600 saat'], '60 minit, setiap minit 60 saat.']]); } },
ingat3: { tj: 'Ingat!', sp: '5.2.2', hlm: 32, c: 'Salin dalam buku.', m() { ingat(['<mark>1 minit</mark> = 60 saat', '<mark>1 jam</mark> = 60 minit', '4 minit = 4 × 60 saat = 240 saat', '200 saat = 180 saat + 20 saat = 3 minit 20 saat']); } },
/* 4 tambah */
aLawat: { tj: 'Jumlah Masa Lawatan', sp: '5.4.1', hlm: 34, c: 'Lompat di atas garis nombor.', m() {
  const L = [[0, 3, '3 jam'], [3, 5, '2 jam'], [5, 6, '1 jam']], l = k => () => { P.querySelector('.gk').innerHTML = lompatan(0, 6, L, k, 6); if (k) cakap(['Taman Burung', 'Taman Rama-rama', 'Taman Buaya'][k - 1] + ` ${L[k - 1][2]}.`); };
  belajar([() => { papar(`<div class="ayt">3 jam + 2 jam + 1 jam = ${KT}</div>`); papar('<div class="gk"></div>'); l(0)(); }, l(1), l(2), l(3), () => papar(H('Jumlah masa lawatan ialah 6 jam'))]);
} },
aKedai: { tj: 'Ramesh ke Kedai', sp: '5.4.1', hlm: 34, c: 'Berapa minit dari rumah ke kedai?', m() {
  kira({ g: `<svg class="gb" width="520" height="230" viewBox="0 0 520 230" role="img" aria-label="Rumah ke pejabat pos 18 minit, pejabat pos ke kedai 15 minit"><rect width="520" height="230" rx="26" fill="#A9DC7A"/><path d="M90 60H400q50 0 50 45t-50 45H130" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="M90 60H400q50 0 50 45t-50 45H130" fill="none" stroke="#E0303F" stroke-width="3" stroke-dasharray="12 9"/>${[[40, 28, '#F0702A'], [405, 8, '#8E5BD0'], [60, 122, '#3C8DDB']].map(([x, y, w]) => `<g transform="translate(${x} ${y}) scale(.6)"><path d="M55 6 6 44h98z" fill="${w}"/><path d="M18 44h74v42H18z" fill="#FFE9B8"/><path d="M46 58h18v28H46z" fill="#8A5A2B"/></g>`).join('')}${teks(72, 108, 'Rumah', 24)}${teks(330, 36, 'Pejabat pos', 24)}${teks(92, 204, 'Kedai', 24)}${teks(240, 100, '18 minit', 28, '#A8001F')}${teks(270, 192, '15 minit', 28, '#A8001F')}</svg>`, a: S2(`18 minit + 15 minit = ${KT}`), k: [tambah(M, 18, 15)], j: '33 minit', c2: 'Terus ke sekolah? Tambah 9 minit lagi: 42 minit.' });
} },
aSaat: { tj: 'Tambah Tiga Nilai', sp: '5.4.1', hlm: 34, c: 'Semua dalam saat.', m() { kira({ a: S2('14 saat + 15 saat + 13 saat') + `<br>= ${KT}`, k: [tambah(T, 14, 15, 13)], j: '42 saat' }); } },
aJam: { tj: 'Jam dan Minit', sp: '5.4.1', hlm: 35, c: 'Tambah minit dahulu.', m() { kira({ a: S2('9 jam 15 minit + 4 jam 30 minit') + `<br>= ${KT}`, k: [tambah(JM, jm(9, 15), jm(4, 30))], j: '13 jam 45 minit' }); } },
aTukar: { tj: '79 Saat? Tukar!', sp: '5.4.1', hlm: 35, c: 'Saat cukup 60? Tukar jadi 1 minit.', m() { kira({ a: '12 minit 35 saat +<br>20 minit 25 saat +<br>21 minit 19 saat', k: [tambah(MT, jm(12, 35), jm(20, 25), jm(21, 19))], j: '54 minit 19 saat' }); } },
aCuba: { tj: 'Cuba Ini', sp: '5.4.1', hlm: 35, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '9 saat + 17 saat + 24 saat', k: tambah(T, 9, 17, 24), j: '50 saat' }, { a: '2 minit 35 saat +<br>4 minit 10 saat', k: tambah(MT, jm(2, 35), jm(4, 10)), j: '6 minit 45 saat' }, { a: '3 jam 15 minit +<br>2 jam 55 minit', k: tambah(JM, jm(3, 15), jm(2, 55)), j: '6 jam 10 minit' }]); } },
ingat4: { tj: 'Ingat!', sp: '5.4.1', hlm: 35, c: 'Salin dalam buku.', m() { ingat(['Tambah <mark>unit yang sama</mark>', 'Minit atau saat <mark>cukup 60? Tukar</mark>', '79 saat = 60 saat + 19 saat', '53 minit 79 saat = <mark>54 minit 19 saat</mark>']); } },
/* 5 tolak */
tGaris: { tj: 'Beza Masa', sp: '5.5.1', hlm: 36, c: 'Buat kerja sekolah 3 jam. Berenang 1 jam.', m() {
  const L = [[0, 3, '3 jam'], [3, 2, '1 jam', 1]], l = k => () => { P.querySelector('.gk').innerHTML = lompatan(0, 3, L, k, 2); if (k) cakap(['Lompat 3 jam ke depan.', 'Undur 1 jam.'][k - 1]); };
  belajar([() => { papar(`<div class="ayt">3 jam − 1 jam = ${KT}</div>`); papar('<div class="gk"></div>'); l(0)(); }, l(1), l(2), () => papar(H('Beza masa ialah 2 jam'))]);
} },
tDua: { tj: 'Tolak Minit, Tolak Saat', sp: '5.5.1', hlm: 36, c: 'Kelas tarian 300 minit, piano 180 minit.', m() { kira({ sisi: 1, asing: 1, a: `<svg class="gb" width="420" height="150" viewBox="0 0 420 150" role="img" aria-label="Model bar 42 saat dan 39 saat">${teks(210, 26, '42 saat', 28)}<rect x="6" y="36" width="408" height="36" fill="#3FA84A"/><rect x="6" y="76" width="379" height="36" fill="#8FD8F7"/><rect x="385" y="76" width="29" height="36" fill="#fff" stroke="${DK}" stroke-width="3" stroke-dasharray="6 5"/>${teks(190, 142, '39 saat', 28)}${teks(400, 142, '?', 30, MR)}</svg>`, lbl: ['tarian lebih berapa minit?', '42 saat − 39 saat'], k: [tolak(M, 300, 180), tolak(T, 42, 39)], j: '120 minit<br>3 saat', maks: 260 }); } },
tJam: { tj: 'Tolak Jam dan Minit', sp: '5.5.1', hlm: 37, c: 'Tolak minit dahulu.', m() { kira({ a: S2('6 jam 40 minit − 1 jam 15 minit') + `<br>= ${KT}`, k: [tolak(JM, jm(6, 40), jm(1, 15))], j: '5 jam 25 minit' }); } },
tMinit: { tj: 'Tukar 1 Minit', sp: '5.5.1', hlm: 37, c: '0 saat tidak cukup. Tukar 1 minit!', m() { kira({ a: S2(`15 minit − 10 saat − 12 minit 30 saat = ${KT}`), k: [tolak(MT, jm(15, 0), 10), tolak(MT, jm(14, 50), jm(12, 30))], j: '2 minit 20 saat' }); } },
tCuba: { tj: 'Cuba Ini', sp: '5.5.1', hlm: 37, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '91 minit − 34 minit', k: tolak(M, 91, 34), j: '57 minit' }, { a: '4 jam 20 minit − 15 minit<br>= 4 jam 5 minit<br>Tolak lagi 1 jam 50 minit', k: tolak(JM, jm(4, 5), jm(1, 50)), j: '2 jam 15 minit' }]); } },
gJam: { tj: 'Tambah, Kemudian Tolak', sp: '5.6.1', hlm: 38, c: 'Ikut turutan.', m() {
  const L = [[7, 13, '+ 6'], [13, 9, '− 4', 1]], l = k => () => { P.querySelector('.gk').innerHTML = lompatan(7, 13, L, k, 9); if (k) cakap(['7 + 6 = 13', '13 − 4 = 9'][k - 1]); };
  belajar([() => { papar(`<div class="ayt">7 jam + 6 jam − 4 jam = ${KT}</div>`); papar('<div class="gk"></div>'); l(0)(); }, l(1), l(2), () => papar(H('9 jam'))]);
} },
gTukar: { tj: '5 jam + 2 jam 5 minit − 1 jam 30 minit', sp: '5.6.1', hlm: 39, c: '5 minit tidak cukup. Tukar 1 jam!', m() { kira({ a: '', k: [tambah(JM, jm(5, 0), jm(2, 5)), tolak(JM, jm(7, 5), jm(1, 30))], j: '5 jam 35 minit' }); } },
gCuba: { tj: 'Cuba Ini', sp: '5.6.1', hlm: 39, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([['40 minit − 9 minit + 28 minit', '59 minit', ['3 minit', '59 minit', '77 minit'], 'Tolak dahulu.'], ['27 saat + 43 saat − 21 saat', '49 saat', ['49 saat', '59 saat', '91 saat'], 'Tambah dahulu.'], ['36 minit 50 saat − 17 minit 40 saat + 20 minit 13 saat', sebutM(jm(36, 50) - jm(17, 40) + jm(20, 13), MT), ['39 minit 23 saat', '39 minit 3 saat', '19 minit 10 saat'], '19 minit 10 saat, kemudian tambah.'], ['5 jam 45 minit + 3 jam 12 minit − 1 jam 39 minit', sebutM(jm(5, 45) + jm(3, 12) - jm(1, 39), JM), ['7 jam 18 minit', '8 jam 18 minit', '7 jam 57 minit'], '8 jam 57 minit, kemudian tolak.']]);
} },
ingat5: { tj: 'Ingat!', sp: '5.5.1', hlm: 37, c: 'Salin dalam buku.', m() { ingat(['Tolak <mark>unit yang sama</mark>', 'Minit tidak cukup? <mark>1 jam = 60 minit</mark>', '7 jam 5 minit = <mark>6 jam 65 minit</mark>', 'Tambah dan tolak: <mark>kira dari kiri</mark>']); } },
/* 6 darab */
dBoling: { tj: 'Latihan Boling', sp: '5.7.1', hlm: 40, c: 'Seminggu 12 jam. 4 minggu berapa?', m() { kira({ g: G.boling(1.5) + barM([['12 jam', 'minggu 1'], ['12 jam', '2'], ['12 jam', '3'], ['12 jam', '4']], 130), a: S2(`4 × 12 jam = ${KT}`), k: [darab(J, 12, 4)], j: 'Hilmi berlatih 48 jam' }); } },
dKekisi: { tj: 'Cara Kekisi', sp: '5.7.1', hlm: 40, c: '6 × 53 minit. Ada dua cara!', m() {
  // kekisi 53 x 6: hasil darab ditulis serong, kemudian jumlahkan ikut serong
  const w = darab(M, 53, 6), a = 5 * 6, b = 3 * 6, x = 90, sel = (i, n) => `${teks(x + i * 100 + 30, 145, Math.floor(n / 10), 38)}${teks(x + i * 100 + 70, 188, n % 10, 38)}`;
  const g = (i, s) => `<g data-l="${i}" class="tutupL">${s}</g>`, K = `<svg class="gb kks" width="340" height="255" viewBox="0 0 400 300" role="img" aria-label="Kekisi 53 darab 6"><g fill="none" stroke="${DK}" stroke-width="4"><path d="M90 20h300v180H90zM90 100h300M190 20v180M290 20v180M190 100 90 200M290 100 190 200"/></g>${teks(140, 74, 5)}${teks(240, 74, 3)}${teks(340, 74, '×')}${teks(340, 164, 6)}${g(0, sel(1, b))}${g(1, sel(0, a))}${g(2, `<path d="M196 206l-18 22M100 206l-18 22M86 180l-22 18" stroke="#E0303F" stroke-width="4"/>` + teks(166, 262, b % 10, 42, MR))}${g(3, teks(70, 262, Math.floor(b / 10) + a % 10, 42, MR))}${g(4, teks(44, 220, Math.floor(a / 10), 42, MR))}</svg>`;
  const e = papar(`<div class="kr"><div class="pk"><b class="cr">Cara 1</b>${w.svg}</div><div class="pk"><b class="cr">Cara 2</b>${K}</div></div>`), lz = e.querySelector('.lz'), kk = e.querySelector('.kks'); saizLz(e, 240); papar(`<div class="jw tutupL">${H('6 × 53 minit = 318 minit')}</div>`);
  belajar([() => { }, ...w.S.map((s, i) => () => { dedah(lz, i + 1); if (s.n) cakap(s.n); }), ...['6 × 3 = 18', '6 × 5 = 30', 'Jumlah serong: 8', 'Jumlah serong: 1 + 0 = 1', 'Jumlah serong: 3'].map((t, i) => () => { dedah(kk, i + 1); cakap(t); }), () => { P.querySelector('.jw').className = 'jw muncul'; cakap('Jawapan sama!'); }]);
} },
dSaat: { tj: 'Darab Saat', sp: '5.7.1', hlm: 40, c: '128 × 5 sama dengan 5 × 128.', m() { kira({ a: S2(`5 × 128 saat = ${KT}`), k: [darab(T, 128, 5)], j: '640 saat' }); } },
dJam: { tj: '2 × 3 jam 10 minit', sp: '5.7.1', hlm: 41, c: 'Darab, atau tambah berulang.', m() { kira({ a: '', asing: 1, lbl: ['Cara 1', 'Cara 2'], k: [darab(JM, jm(3, 10), 2), tambah(JM, jm(3, 10), jm(3, 10))], j: '6 jam 20 minit' }); } },
dMinit: { tj: 'Minit dan Saat', sp: '5.7.1', hlm: 41, c: 'Darab saat dahulu.', m() { kira({ a: S2(`3 × 9 minit 12 saat`) + `<br>= ${KT}`, k: [darab(MT, jm(9, 12), 3)], j: '27 minit 36 saat' }); } },
dCuba: { tj: 'Cuba Ini', sp: '5.7.1', hlm: 41, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '8 × 23 jam', k: darab(J, 23, 8), j: '184 jam' }, { a: '2 × 8 jam 24 minit', k: darab(JM, jm(8, 24), 2), j: '16 jam 48 minit' }, { a: '4 × 7 minit 10 saat', k: darab(MT, jm(7, 10), 4), j: '28 minit 40 saat' }]); } },
ingat6: { tj: 'Ingat!', sp: '5.7.1', hlm: 41, c: 'Salin dalam buku.', m() { ingat(['Darab <mark>minit</mark> dahulu, kemudian <mark>jam</mark>', '2 × 10 minit = 20 minit', '2 × 3 jam = 6 jam', '2 × 3 jam 10 minit = <mark>6 jam 20 minit</mark>']); } },
/* 7 bahagi */
bBasikal: { tj: 'Berbasikal', sp: '5.8.1', hlm: 42, c: '28 jam dalam 2 minggu. Seminggu?', m() { kira({ g: G.basikal(1.5), a: S2(`28 jam ÷ 2 = ${KT}`), k: [bahagi(J, 28, 2)], j: 'Seminggu 14 jam' }); } },
bDua: { tj: 'Bahagi Minit, Bahagi Saat', sp: '5.8.1', hlm: 42, c: 'Semak dengan darab.', m() { kira({ sisi: 1, asing: 1, a: '', lbl: ['128 minit ÷ 8', '364 saat ÷ 7'], k: [bahagi(M, 128, 8), bahagi(T, 364, 7)], j: '16 minit<br>52 saat', c2: 'Semak: 8 × 16 = 128, 7 × 52 = 364', maks: 340 }); } },
bAlia: { tj: 'Berkebun 5 Hari', sp: '5.8.1', hlm: 43, c: 'Bahagi jam dahulu. Kemudian minit.', m() { kira({ g: G.pokok(1.3), a: S2(`5 jam 45 minit ÷ 5`) + `<br>= ${KT}`, k: [bahagi(JM, jm(5, 45), 5)], j: 'Setiap hari 1 jam 9 minit' }); } },
bMinit: { tj: 'Minit dan Saat', sp: '5.8.1', hlm: 43, c: 'Bahagi minit dahulu.', m() { kira({ a: S2(`56 minit 32 saat ÷ 4`) + `<br>= ${KT}`, k: [bahagi(MT, jm(56, 32), 4)], j: '14 minit 8 saat' }); } },
bCuba: { tj: 'Cuba Ini', sp: '5.8.1', hlm: 43, c: 'Isi jawapan dari kiri.', m() { tulis([{ a: '174 minit ÷ 6', k: bahagi(M, 174, 6), j: '29 minit' }, { a: '24 jam 57 minit ÷ 3', k: bahagi(JM, jm(24, 57), 3), j: '8 jam 19 minit', c: 'Isi dari kiri.' }, { a: '16 minit 8 saat ÷ 8', k: bahagi(MT, jm(16, 8), 8), j: '2 minit 1 saat', c: 'Isi dari kiri.' }]); } },
bPilih: { tj: 'Kira dan Pilih', sp: '5.8.1', hlm: 43, c: 'Kira dahulu. Kemudian pilih.', m() { soal([['72 jam ÷ 4', '18 jam', ['16 jam', '18 jam', '28 jam'], '4 × 18 = ?'], ['210 minit ÷ 7', '30 minit', ['3 minit', '30 minit', '35 minit'], '7 × 3 = 21'], ['38 jam 54 minit ÷ 2', sebutM(jm(38, 54) / 2, JM), ['19 jam 27 minit', '18 jam 27 minit', '19 jam 22 minit'], 'Bahagi jam. Kemudian minit.']]); } },
ingat7: { tj: 'Ingat!', sp: '5.8.1', hlm: 43, c: 'Salin dalam buku.', m() { ingat(['Bahagi <mark>jam</mark> dahulu, kemudian <mark>minit</mark>', '5 jam ÷ 5 = 1 jam', '45 minit ÷ 5 = 9 minit', '5 jam 45 minit ÷ 5 = <mark>1 jam 9 minit</mark>']); } },
/* 8 masalah */
sCerita: { tj: 'Reka Cerita', sp: '5.9.1', hlm: 44, c: 'Ayat matematik ini ada cerita!', m() {
  belajar(['<div class="ayt">2 jam 20 minit + 2 jam 30 minit = 4 jam 50 minit</div>', () => papar(`<div class="baris muncul">${G.kapal(.9)}<div class="ayt">Sali naik kapal terbang ke Miri <mark>2 jam 20 minit</mark>.</div></div>`), () => papar(`<div class="baris muncul">${gb(130, 70, '<path d="M8 36h114l-18 28H26z" fill="#E0303F"/><path d="M36 14h52l10 22H36z" fill="#fff"/><path d="M44 20h12v10H44zM62 20h12v10H62z" fill="#3C8DDB"/><path d="M4 66q12-8 24 0t24 0 24 0 24 0 24 0" stroke="#1668B8" stroke-width="5" fill="none"/>', .9)}<div class="ayt">Kemudian naik bot ekspres <mark>2 jam 30 minit</mark>.</div></div>`), () => papar(`<div class="ayt muncul">Jumlah masa <mark>4 jam 50 minit</mark>.</div>`), () => { papar(H(S2('4 jam 20 minit − 55 minit') + ' ' + S2('= 3 jam 25 minit'))); cakap('Sekarang reka cerita kamu sendiri!'); }]);
} },
sReka: { tj: 'Lengkapkan Cerita', sp: '5.9.1', hlm: 44, c: 'Isi petak ikut turutan cerita.', m() { cerita([['3 × 3 jam 15 minit = 9 jam 45 minit', 'Satu corak batik siap dalam 3 jam 15 minit. Encik Azhar perlu {9 jam 45 minit} untuk siapkan {3} corak batik.', ['3', '9 jam 45 minit', '3 jam 15 minit']], ['10 jam 50 minit ÷ 5 = 2 jam 10 minit', 'Siew May berlatih piano {10 jam 50 minit} untuk {5} hari. Dia berlatih {2 jam 10 minit} sehari.', ['10 jam 50 minit', '5', '2 jam 10 minit']]]); } },
sTerbang: { tj: 'Kuala Lumpur ke Auckland', sp: '5.9.2', hlm: 45, c: 'Kira jumlah masa penerbangan.', m() {
  const X = 560 * jm(8, 15) / jm(11, 26); kira({ g: `<svg class="gb" width="580" height="170" viewBox="0 0 580 170" role="img" aria-label="Model bar 8 jam 15 minit dan 3 jam 11 minit">${teks(12, 26, 'Kuala Lumpur', 24, DK, 'start')}${teks(10 + X, 26, 'Sydney', 24)}${teks(570, 26, 'Auckland', 24, DK, 'end')}<rect x="10" y="40" width="${X}" height="56" fill="#3FA7F5"/><rect x="${10 + X}" y="40" width="${560 - X}" height="56" fill="#FFC21A"/>${teks(10 + X / 2, 78, '8 jam 15 minit', 27)}${teks(10 + (X + 560) / 2, 77, '3 jam 11 min.', 22)}${grs(14, 116, 566, 116, '#E0303F')}${teks(290, 152, 'jumlah masa', 28)}</svg>`.replace('min.', 'minit').replace(/font-size="22"/, 'font-size="22" textLength="146" lengthAdjust="spacingAndGlyphs"'), a: '', k: [tambah(JM, jm(8, 15), jm(3, 11))], j: 'Jumlah masa 11 jam 26 minit' });
} },
sBatik: { tj: 'Mengecap Batik', sp: '5.9.2', hlm: 46, c: '7 helai: 7 jam 56 minit. Sehelai?', m() { kira({ g: `<div class="baris" style="gap:8px">${Array.from({ length: 7 }, () => G.batik(.7)).join('')}</div>`, a: S2(`7 jam 56 minit ÷ 7 = ${KT}`), k: [bahagi(JM, jm(7, 56), 7)], j: 'Sehelai 1 jam 8 minit' }); } },
sKek: { tj: '4 Biji Kek Buah', sp: '5.9.2', hlm: 47, c: 'Sebiji kek 48 minit.', m() { kira({ g: `<div class="baris" style="gap:10px">${Array.from({ length: 4 }, () => G.kek(.95)).join('')}</div>`, a: S2(`4 × 48 minit = ${KT}`), k: [darab(M, 48, 4)], j: '192 minit = 180 minit + 12 minit<br>= 3 jam 12 minit', c2: 'Tukar 180 minit kepada 3 jam.' }); } },
sCuba: { tj: 'Cuba Ini', sp: '5.9.2', hlm: 47, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([['Membaca 45 minit. Menonton televisyen 30 minit. Beza masa?', '15 minit', ['15 minit', '25 minit', '75 minit'], 'Beza: tolak.'], ['Perjalanan 5 jam 30 minit. Berhenti 20 minit dan 15 minit. Jumlah masa?', sebutM(jm(5, 30) + 35, JM), ['5 jam 65 minit', '6 jam 5 minit', '6 jam 15 minit'], '65 minit = 1 jam 5 minit'], ['Badminton 6 hari, 720 minit. Sehari?', `${720 / 6} minit`, ['12 minit', '120 minit', '126 minit'], '720 ÷ 6'], ['Sehelai batik 1 jam 8 minit. 204 minit berapa helai?', `${204 / jm(1, 8)} helai`, ['2 helai', '3 helai', '4 helai'], '1 jam 8 minit = 68 minit']]);
} },
ingat8: { tj: 'Ingat!', sp: '5.9.2', hlm: 45, c: 'Salin dalam buku.', m() { ingat(['<mark>Diberi</mark> maklumat dalam soalan', '<mark>Dicari</mark> apa yang ditanya', '<mark>Cara</mark> lukis rajah, kemudian kira', '<mark>Semak</mark> jawapan dan unit']); } }
};
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Sebut dan Rekod Waktu', w: '#8FD8F7', i: muka(8, 0, null, 84), s: ['wJadual', 'wPutar', 'wTiga', 'wAtur', 'wKelas', 'ingat1'] },
  { nama: 'Kalendar', w: '#FFC4D6', i: '<span style="font-size:.8em">7 hari</span>', s: ['kBulan', 'kMinggu', 'kBaca', 'kCari', 'ingat2'] },
  { nama: 'Perkaitan dalam Masa', w: '#BFD9FF', i: '60', s: ['pJarum', 'pSaat', 'pTelur', 'pBina', 'p200', 'pJam', 'pCuba', 'ingat3'] },
  { nama: 'Tambah Masa', w: '#BFE8A8', i: '+', s: ['aLawat', 'aKedai', 'aSaat', 'aJam', 'aTukar', 'aCuba', 'ingat4'] },
  { nama: 'Tolak Masa, Tambah dan Tolak', w: '#FFD98A', i: '− +', s: ['tGaris', 'tDua', 'tJam', 'tMinit', 'tCuba', 'gJam', 'gTukar', 'gCuba', 'ingat5'] },
  { nama: 'Darab Masa', w: '#A9E4E8', i: '×', s: ['dBoling', 'dKekisi', 'dSaat', 'dJam', 'dMinit', 'dCuba', 'ingat6'] },
  { nama: 'Bahagi Masa', w: '#E3CCFF', i: '÷', s: ['bBasikal', 'bDua', 'bAlia', 'bMinit', 'bCuba', 'bPilih', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['sCerita', 'sReka', 'sTerbang', 'sBatik', 'sKek', 'sCuba', 'ingat8'] }
];
mulaNota();
