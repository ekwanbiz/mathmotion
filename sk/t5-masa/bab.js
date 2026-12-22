'use strict';
/* Tahun 5 · Bab 4: Masa dan Waktu. Buku teks hlm 123–176.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 5 · Bab 4', tajuk: 'Masa dan Waktu' };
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
  n1 = Math.max(n1, (U.dp || 0) + 1); g[0].n = n1; x += n1 * C; if (u[0]) { g.ux[0] = x + 5; x += 14 + u[0].length * 17; }
  if (U.r) { if (U.rm) { g.dot = x + 7; x += 14; } else x += 14; g.push({ x, n: n2 }); x += n2 * C; if (u[1]) { g.ux[1] = x + 5; x += 14 + u[1].length * 17; } }
  g.w = x + 10; g.kiri = kiri; g.X = (k, p) => g[k].x + (g[k].n - 1 - p) * C + C / 2; return g;
}
const pecah = (v, U) => U.r ? [Math.floor(v / U.r), v % U.r] : [v];
const nilai1 = (v, U) => { if (U.dp) return `${v / 10 ** U.dp} ${U.u[0] || ''}`.trim(); const [a, b] = pecah(v, U); return U.rm ? `RM${f(a)}${b ? '.' + String(b).padStart(2, '0') : ''}` : [a || !U.r ? `${f(a)} ${U.u[0]}` : '', b ? `${f(b)} ${U.u[1]}` : ''].filter(Boolean).join(' '); };
const ttk0 = (U, g, y) => U.dp ? `<circle cx="${g.X(0, U.dp) + C / 2}" cy="${y - 4}" r="4.5" fill="${DK}"/>` : '';
// tulis satu nilai pada baris y
function baris1(v, y, U, g, w, dua) {
  const [a, b] = pecah(v, U); let s = '';
  const no = (k, n, pad = 1) => String(n).padStart(pad, '0').split('').reverse().forEach((d, p) => s += teks(g.X(k, p), y, d, 40, w));
  const unit = k => { if (g.ux[k]) s += teks(g.ux[k], y, U.u[k], 30, '#4C5A75', 'start'); };
  if (U.rm) s += teks(g.kiri + 2, y, 'RM', 36, w, 'start');
  if (U.rm || !U.r || a) { no(0, a, (U.dp || 0) + 1); unit(0); s += ttk0(U, g, y); }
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
  else if (!U.r) { T += ttk0(U, g, yj); jalur(nilai, p => g.X(0, p), un(0, yj), (U.dp || 0) + 1); }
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
    const r = at - bw, D = g1.D, nL = k === 1 && (U.rm || U.r === 60) ? 2 : Math.max((U.dp || 0) + 1, pj(r));
    for (let p = 0; p < Math.max(nL, blok ? 1 : pj(bw)); p++) {
      const e = Math.floor(bw / 10 ** p) % 10, m = [];
      if (!blok && (D[p] || 0) < e) { const pinjam = q => { if (D[q] === 0) pinjam(q + 1); g1.ganti(q, D[q] - 1, m); g1.ganti(q - 1, D[q - 1] + 10, m); }; pinjam(p + 1); }
      if (m.length) kerja.push({ m, n: 'Kumpul semula.' });
      if (p < nL) kerja.push({ k, p, d: Math.floor(r / 10 ** p) % 10, n: blok && p === 0 ? `${at} − ${bw} = ${r}` : '' });
    }
  };
  if (U.r) { proses(1); const t = kerja.find(x => x.tukar); if (t) { const sim = hutang; proses(0); t.m.push(...sim); } else proses(0); if (!U.rm && R[0] === 0) while (kerja.at(-1).k === 0) kerja.pop(); } else proses(0);
  const y0 = maks * 30 + 46, y1 = y0 + BR, yj = y1 + 58; let ada = {};
  const T = ttk0(U, g, yj) + baris1(a, y0, U, g, DK, U.r === 60) + baris1(b, y1, U, g, DK, U.r === 60) + teks(20, y1, '−', 42) + grs(8, y1 + 14, g.w - 8, y1 + 14) + (U.rm ? teks(g.kiri + 2, yj, 'RM', 34, DK, 'start') + (U.r ? teks(g.dot, yj, '.') : '') : '');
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
/* darab dua digit: dua hasil darab separa, kemudian tambah. Simpanan sa dekat nombor, simpanan puluh di atasnya. */
function darab2(U, v, k) {
  const wang = U.rm && U.r, a = Math.floor(k / 10), b = k % 10, J = v * k, z = wang ? 2 : 0, g = petak(U, Math.max(pj(J) - z, 1), z), X = p => p < z ? g.X(1, p) : g.X(0, p - z), S = [];
  const y0 = 100, yk = y0 + BR, y1 = yk + 76, y2 = y1 + BR, yj = y2 + 58, d = (n, p) => Math.floor(n / 10 ** p) % 10;
  let T = ttk0(U, g, yj) + baris1(v, y0, U, g) + teks(20, yk, '×', 42) + String(k).split('').reverse().map((x, p) => teks(X(p), yk, x)).join('') + grs(8, yk + 14, g.w - 8, yk + 14) + teks(20, y2, '+', 42) + grs(8, y2 + 14, g.w - 8, y2 + 14) + (U.rm ? teks(g.kiri + 2, yj, 'RM', 34, DK, 'start') + (wang ? teks(g.dot, yj, '.') : '') : '');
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
  const T = ttk0(U, g, yj) + baris1(v, y0, U, g) + teks(20, yk, '×', 42) + teks(X(1), yk, a) + teks(X(0), yk, 0, 40, MR) + grs(8, yk + 14, g.w - 8, yk + 14) + (U.rm ? teks(g.kiri + 2, yj, 'RM', 34, DK, 'start') + (wang ? teks(g.dot, yj, '.') : '') : '');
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
const BLN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
const kalendar = (th, b, tekan) => { const m = new Date(th, b, 1).getDay(), n = new Date(th, b + 1, 0).getDate(); return `<div class="kal"><b>${BLN[b]} ${th}</b><div>${['Aha', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'].map(h => `<i>${h}</i>`).join('')}${'<span></span>'.repeat(m)}${Array.from({ length: n }, (_, i) => `<span data-t="${i + 1}">${i + 1}</span>`).join('')}</div></div>`; };
/* ==================== PECAHAN BERTINGKAT ====================
   pr('1 + [1 × 2|3 × 2] = 2/6') → setiap a/b atau [atas|bawah] dilukis bertingkat, tidak sebaris. */
const PER = ['', '', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh'];
const namaPc = (a, b) => `${kataTeks(+a)} per${b == 100 ? 'seratus' : PER[b]}`;
const pc = (a, b) => `<span class="pc" ${/^\d+$/.test(a + b) && PER[b] || b == 100 ? `role="img" aria-label="${namaPc(a, b)}"` : ''}><i>${a}</i><i>${b}</i></span>`;
const pr = t => String(t).replace(/\[([^|\]]+)\|([^\]]+)\]/g, (_, a, b) => pc(a, b)).replace(/(?<![\w<"'/])(\d+)\/(\d+)/g, (_, a, b) => pc(a, b));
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
function asing(K, X, tamat) { // K: [[nama, warna]], X: [[teks, kumpulan]]
  let n = 0; const a = papar('<div class="ask"></div>'), w = papar(`<div class="asg">${K.map(([t, c]) => `<button type="button" class="asb" style="--w:${c}"><b>${t}</b></button>`).join('')}</div>`), tunjuk = () => a.innerHTML = `<div class="kad muncul">${X[n][0]}</div>`; tunjuk();
  w.querySelectorAll('.asb').forEach((b, i) => b.onclick = () => { if (n >= X.length) return; if (X[n][1] !== i) { goyang(b); return silap('Fikir sekali lagi.'); } b.insertAdjacentHTML('beforeend', `<span class="muncul">${X[n][0]}</span>`); if (++n < X.length) { betul(); tunjuk(); } else { a.remove(); tamat(); } });
}
const ms = (v, b, bw) => `<span class="x ms${bw ? ' bh2' : ''}" data-b="${b}">${v}</span>`; // nombor dipangkas, hasil di atas atau di bawah
const uA = t => `<span class="uA">${t}</span>`, uK = t => `<span class="uK">${t}</span>`, fpb = (a, b) => b ? fpb(b, a % b) : a;
/* ---------- tukar unit besar kepada unit kecil: baris kerja ikut contoh buku ---------- */
// pecahan n/d darab k dengan pemansuhan
const kaliP = (n, d, k, u) => { const g = fpb(d, k), D = d / g, K = k / g; return `(${pr(`[${n}|${g > 1 ? ms(d, D, 1) : d}]`)} × ${g > 1 ? ms(uK(k), K) : uK(k)}) ${u}`; };
const PC = (w, n, d) => `${w || ''}${n ? pr(`${n}/${d}`) : ''}`;
// tukarP(bulat, n, d, U): cara pecahan tak wajar; belah = 1: cara asingkan nombor bulat; campur = 1: jawapan dua unit
function tukarP(w, n, d, U, cara) {
  const [b, s] = U.u, k = U.r, N = w * d + n, j = N * k / d;
  if (cara === 'belah') return [`${PC(w, n, d)} ${uA(b)} = (${w} × ${uK(k)}) ${s} + ${kaliP(n, d, k, s)}`, `= ${w * k} ${s} + ${n * k / d} ${s}`, `= ${f(j)} ${s}`];
  if (cara === 'campur') return [`${PC(w, n, d)} ${b} = ${w} ${b} + ${pr(`${n}/${d}`)} ${uA(b)}`, `= ${w} ${b} + ${kaliP(n, d, k, s)}`, `= ${w} ${b} ${n * k / d} ${s}`];
  return [`${PC(w, n, d)} ${uA(b)} = ${kaliP(N, d, k, s)}`, `= ${f(j)} ${s}`];
}
const bul = x => +x.toFixed(6);
function tukarD(x, U, cara) {
  const [b, s] = U.u, k = U.r, w = Math.floor(x), e = bul(x - w);
  if (cara === 'campur') return [`${x} ${b} = ${w} ${b} + ${e} ${uA(b)}`, `= ${w} ${b} + (${e} × ${uK(k)}) ${s}`, `= ${w} ${b} ${bul(e * k)} ${s}`];
  return [`${x} ${uA(b)} = (${x} × ${uK(k)}) ${s}`, `= ${f(bul(x * k))} ${s}`];
}
/* ---------- slaid: tukar unit dahulu (kotak kuning), kemudian bentuk lazim ---------- */
function tukarKira(o) {
  const w = o.k || [], e = papar(`<div class="kr tegak">${o.a || o.g ? `<div class="kk">${o.g || ''}<div class="ayt">${o.a}</div></div>` : ''}<div class="pks">${o.susun ? '<div style="display:grid;gap:12px">' : ''}${o.T.map((L, i) => `<div class="tkr${L.length > 3 ? ' rapat' : ''}">${o.lbl ? `<b class="cr">${o.lbl[i]}</b>` : ''}${L.map(h => `<div class="ln tutupL">${h}</div>`).join('')}</div>`).join('')}${o.susun ? '</div>' : ''}${w.map((x, i) => `<div class="klz tutupL">${AP}<div class="pk">${x.svg}</div></div>`).join('')}</div><div class="jw tutupL">${H(o.j)}</div></div>`);
  const svg = [...e.querySelectorAll('svg.lz')], ln = [...e.querySelectorAll('.ln')]; ln[0].classList.remove('tutupL'); svg.forEach(x => { x.style.height = Math.min(o.maks || 222, x.viewBox.baseVal.height * 1.15) + 'px'; x.style.width = 'auto'; x.style.flex = 'none'; });
  const semua = w.flatMap((x, i) => x.S.map((s, j) => ({ i, j: j + 1, n: s.n }))), had = 11 - ln.length, per = Math.ceil(semua.length / had) || 1, L = [];
  for (let i = 0; i < semua.length; i += per) { const z = semua.slice(i, i + per); L.push(() => { z.forEach(q => dedah(svg[q.i], q.j)); const n = z.map(x => x.n).filter(Boolean).at(-1); cakap(n || 'Kira dari kanan.'); }); }
  belajar([() => { }, ...ln.slice(1).map((x, i) => () => { x.className = 'ln muncul'; if (o.k1 && o.k1[i]) cakap(o.k1[i]); }), ...(w.length ? [() => { e.querySelectorAll('.klz').forEach(x => x.classList.remove('tutupL')); L[0](); }, ...L.slice(1)] : []), () => { e.querySelector('.jw').className = 'jw muncul'; cakap(o.c2 || (w.length ? w.at(-1).semak : 'Sebut jawapannya bersama-sama!')); }]);
}
/* ---------- slaid: pecahan baris demi baris ---------- */
function kiraB(o) {
  const e = papar(`<div class="kr"><div class="kk" style="max-width:${o.w || 520}px">${o.g || ''}<div class="ayt">${pr(o.a)}</div><div class="jw tutupL">${H(pr(o.j))}</div></div><div class="gr">${o.L.map(h => `<div class="ln tutupL">${pr(h)}</div>`).join('')}</div></div>`), ln = [...e.querySelectorAll('.ln')];
  ln[0].classList.remove('tutupL');
  belajar([() => { }, ...ln.slice(1).map((x, i) => () => { x.className = 'ln muncul'; if (o.k[i]) cakap(pr(o.k[i])); }), () => { e.querySelector('.jw').className = 'jw muncul'; cakap(o.c2 || 'Sebut jawapannya bersama-sama!'); }]);
}
/* ---------- aktiviti: titik perpuluhan melompat ke kanan ---------- */
function lompat(Q) { // Q: [digit, tempat titik, lompatan, sebelum, selepas, unit]
  let q = 0; const ini = kini, w = papar('<div style="display:grid;gap:20px;justify-items:center"></div>');
  const mula = () => { const [t, a, n, kiri, u, g] = Q[q]; let k = 0;
    const lukis = () => { const p = a + k; return `<div class="ttk">${t.split('').map((d, i) => (i === p ? '<button type="button" id="ttk" aria-label="Gerakkan titik"></button>' : '') + `<span${i < p - 1 && !+t.slice(0, i + 1) ? ' style="opacity:.35"' : ''}>${d}</span>`).join('')}${p === t.length ? '<button type="button" id="ttk" aria-label="Gerakkan titik"></button>' : ''}</div>`; };
    w.innerHTML = `<div class="baris">${g || ''}<div class="ayt">${kiri} = ${KT} ${u}</div></div>${lukis()}<div class="jw"></div>`;
    const pasang = () => $('#ttk').onclick = () => { if (k >= n) return; k++; w.children[1].outerHTML = lukis(); pasang(); ton(480 + k * 90); if (k < n) return cakap(`${k} tempat. Tekan lagi!`);
      w.querySelector('.jw').innerHTML = H(`${kiri} = ${+t.slice(0, a + n)} ${u}`); if (++q === Q.length) siap(`${n} tempat ke kanan.`); else { betul(`${n} tempat ke kanan.`); setTimeout(() => { if (kini === ini) { mula(); cakap('Berapa kali titik melompat?'); } }, 2600); } };
    pasang(); };
  mula();
}
Object.assign(G, {
  bas: s => gb(170, 90, '<rect x="6" y="10" width="156" height="60" rx="12" fill="#FFC21A"/><path d="M18 22h28v20H18zM54 22h28v20H54zM90 22h28v20H90zM126 22h26v20h-26z" fill="#BFE9FF"/><path d="M6 52h156" stroke="#E0303F" stroke-width="6"/><g fill="#23304A" stroke="#C9D6E6" stroke-width="5"><circle cx="42" cy="72" r="13"/><circle cx="126" cy="72" r="13"/></g>', s),
  zuhal: s => gb(170, 100, '<ellipse cx="85" cy="50" rx="78" ry="20" fill="none" stroke="#C98A4B" stroke-width="9" transform="rotate(-12 85 50)"/><circle cx="85" cy="50" r="33" fill="#FFD98A"/><path d="M55 38q30 8 60 0M52 54q34 9 66 0" stroke="#E0A84B" stroke-width="5" fill="none"/><path d="M9 66q34 14 90-2t63-34" fill="none" stroke="#C98A4B" stroke-width="9"/>', s),
  penyu: s => gb(150, 96, '<path d="M46 60 14 86l34-8zM100 62l24 26 4-24zM50 34 24 8l38 14z" fill="#58A85A"/><ellipse cx="76" cy="50" rx="42" ry="31" fill="#8A6A2B"/><path d="M76 22v56M50 36l52 28M102 36 50 64" stroke="#C9A860" stroke-width="4"/><circle cx="130" cy="42" r="15" fill="#58A85A"/><circle cx="134" cy="38" r="3" fill="#23304A"/>', s),
  telur: s => gb(150, 80, '<path d="M8 66q40-26 88-20t46 20q-60 14-134 0z" fill="#8FD36B"/><g fill="#fff" stroke="#8895AE" stroke-width="3"><ellipse cx="54" cy="46" rx="9" ry="17"/><ellipse cx="74" cy="40" rx="9" ry="17"/><ellipse cx="94" cy="44" rx="9" ry="17"/></g>', s),
  layar: s => gb(130, 96, '<path d="M14 66h102l-16 24H32z" fill="#8A5A2B"/><path d="M64 6v58M64 10q40 10 40 46H64zM58 16Q24 28 24 56h34z" fill="#fff" stroke="#23304A" stroke-width="4"/>', s),
  buku: (s, w = '#8E5BD0') => gb(90, 104, `<path d="M8 8h70v88H8z" fill="${w}"/><path d="M8 8h12v88H8z" fill="#00000033"/><path d="M78 14h6v82H14v-6h64z" fill="#fff"/><path d="M32 26h34v18H32z" fill="#fff"/>`, s),
  menara: (s, w = '#F0702A') => gb(80, 120, `<path d="M40 2 18 28h44z" fill="${w}"/><path d="M22 28h36v86H22z" fill="#FFE9B8" stroke="#23304A" stroke-width="3"/><circle cx="40" cy="48" r="12" fill="#fff" stroke="#23304A" stroke-width="3"/><path d="M40 48v-8M40 48h6" stroke="#23304A" stroke-width="3"/><path d="M34 88h12v26H34z" fill="#8A5A2B"/>`, s),
  kubu: s => gb(130, 90, '<path d="M8 34h18v-12h14v12h18v-12h14v12h18v-12h14v12h18v52H8z" fill="#C98A4B"/><path d="M50 86V62q14-20 28 0v24z" fill="#5A3414"/><path d="M8 50h42M78 50h44M20 68h24M88 68h24" stroke="#8A5A2B" stroke-width="3"/>', s),
  riba: (s, w = '#23304A') => gb(120, 84, `<rect x="18" y="4" width="84" height="56" rx="7" fill="${w}"/><rect x="26" y="12" width="68" height="40" fill="#8FD8F7"/><path d="M4 62h112l-10 16H14z" fill="#8895AE"/>`, s),
  kereta: (s, w = '#E0303F') => gb(150, 80, `<path d="M6 52q4-20 30-22l24-20h36l24 22q22 2 24 20v8H6z" fill="${w}"/><path d="M62 16h12v16H46zM80 16h14l16 16H80z" fill="#BFE9FF"/><g fill="#23304A" stroke="#C9D6E6" stroke-width="5"><circle cx="38" cy="60" r="14"/><circle cx="114" cy="60" r="14"/></g>`, s),
  pasu: (s, w) => gb(90, 110, `<path d="M32 6h26v14q0 8 10 18 14 16 14 32 0 34-37 34T8 70q0-16 14-32 10-10 10-18z" fill="${w}" stroke="#23304A" stroke-width="4"/><path d="M14 58q15 10 31 0t31 0" stroke="#fff" stroke-width="6" fill="none"/><path d="M20 80q12 8 25 0t25 0" stroke="#fff" stroke-width="5" fill="none"/>`, s),
  peket: (s, w, t = '') => gb(84, 110, `<path d="M8 10h68v92H8z" fill="${w}"/><path d="M8 10h68v12H8zM8 90h68v12H8z" fill="#00000026"/><rect x="18" y="34" width="48" height="38" rx="8" fill="#fff"/>${t}`, s),
  batu: s => gb(130, 90, '<path d="M6 86Q14 18 60 12t64 74z" fill="#8895AE"/><path d="M42 86q0-40 22-40t24 40z" fill="#23304A"/><path d="M26 50l12-10M92 34l12 10" stroke="#5B6680" stroke-width="5"/>', s)
});
const AD = { u: ['abad', 'dekad'], r: 10, w: 2 }, dp = (n, u) => ({ dp: n, u: u ? [u] : [] }), nb = (t, z = 34) => `<span style="font-size:${z}px">${t}</span>`, hari = u => un('hari');
const hariAntara = (a, b) => Math.round((Date.UTC(...b) - Date.UTC(...a)) / 864e5) + 1; // tarikh mula dan tamat diambil kira
// bar masa: n bahagian sama besar, a bahagian berwarna, setiap bahagian bernilai v
const barMasa = (n, a, v, jumlah, hasil, W = 640, sk = 1) => { const c = W / n; return `<svg class="gb" width="${(W + 40) * sk}" height="${190 * sk}" viewBox="0 0 ${W + 40} 190" role="img" aria-label="${a} daripada ${n} bahagian berwarna">${teks(W / 2 + 20, 30, jumlah, 30)}<path d="M20 48H${W + 20}M32 41l-12 7 12 7M${W + 8} 41l12 7-12 7" stroke="#E0303F" stroke-width="4" fill="none"/>${Array.from({ length: n }, (_, i) => `<rect x="${20 + i * c}" y="62" width="${c}" height="60" fill="${i < a ? '#D9C2F5' : '#fff'}" stroke="${DK}" stroke-width="3.5"/>${v && i < a ? teks(20 + i * c + c / 2, 102, v, 27) : ''}`).join('')}<g class="hs tutupL"><path d="M24 132v8q0 8 8 8h${a * c - 24}q8 0 8-8v-8" stroke="#1668B8" stroke-width="4" fill="none"/>${teks(20 + a * c / 2, 182, hasil, 32, '#1668B8')}</g></svg>`; };
// garis nombor pecahan satu unit: tanda i/n di atas, nilai di bawah
const garisU = (N, step, T, sorot) => { const X = v => 50 + v / N * 860; return `<svg class="gb" width="960" height="150" viewBox="0 0 960 150" role="img" aria-label="Garis nombor 0 hingga ${N}">${sorot ? `<rect x="50" y="70" width="${X(sorot) - 50}" height="16" fill="#FFC857"/>` : ''}${grs(30, 78, 930, 78)}${Array.from({ length: N / step + 1 }, (_, i) => grs(X(i * step), 66, X(i * step), 90) + teks(X(i * step), 122, i * step, 24)).join('')}${T.map(([v, a, b]) => b ? teks(X(v), 22, a, 26, '#A81C63') + grs(X(v) - 15, 28, X(v) + 15, 28, '#A81C63', 3) + teks(X(v), 52, b, 26, '#A81C63') : teks(X(v), 46, a, 27, '#A81C63')).join('')}</svg>`; };
// soalan pilihan seperti enjin, tetapi pecahan dilukis bertingkat
function soalF(S) {
  let q = 0; const ini = kini, w = papar('<div style="display:contents"></div>');
  const tanya = () => { const [t, j, p, tip] = S[q]; let k = false; w.innerHTML = `<div class="tny">${t}</div><div class="baris">${p.map(x => `<button type="button" class="kad" style="font-size:38px" data-v="${x}">${pr(x)}</button>`).join('')}</div>`;
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (k) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(pr(tip)); } k = true; b.classList.add('ok'); if (++q === S.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, 1300); } }); };
  tanya();
}
/* ==================== SLAID ==================== */
const A = {
/* 1 tempoh */
tLawat: { tj: 'Tempoh Lawatan', sp: '4.1.1', hlm: 123, c: 'Berapa lama lawatan ini?', m() {
  const T = [[0, '25 Julai'], [24, '26 Julai'], [48, '27 Julai'], [50, '']], X = v => 90 + v / 50 * 800, L = [[0, 24, '1 hari', 60], [24, 48, '1 hari', 60], [48, 50, '2 jam', 36]];
  const g = `<svg class="gb" width="1000" height="172" viewBox="0 20 1080 186" role="img" aria-label="Garis masa lawatan 25 hingga 27 Julai 2021">${grs(30, 120, 1050, 120)}${T.map(([v, t]) => grs(X(v), 106, X(v), 134) + (t ? teks(v === 48 ? X(v) + 8 : X(v), 168, t, 26, DK, v === 48 ? 'end' : 'middle') + teks(v === 48 ? X(v) + 8 : X(v), 198, '10:50 a.m.', 24, DK, v === 48 ? 'end' : 'middle') : '')).join('')}${teks(X(50) - 6, 168, '12:50 p.m.', 26, '#C9202F', 'start')}${L.map(([a, b, t, h], i) => `<g class="tutupL" data-l="${i}"><path d="M${X(a) + 2} 102Q${(X(a) + X(b)) / 2} ${102 - h * 1.5} ${X(b) - 2} 102" fill="none" stroke="#E0303F" stroke-width="5"/>${teks((X(a) + X(b)) / 2 + (i > 1 ? 34 : 0), i > 1 ? 52 : 40, t, 30, '#C9202F')}</g>`).join('')}</svg>`;
  belajar([() => papar(`<div class="baris lwt" style="gap:34px">${G.bas(.9)}<div class="kpk" style="--w:#fff;padding:6px 22px;gap:4px"><small>Mula: 25 Julai 2021</small>${digital(10, 50)}<span class="am">a.m.</span></div><div class="kpk" style="--w:#fff;padding:6px 22px;gap:4px"><small>Tamat: 27 Julai 2021</small>${digital(12, 50)}<span class="am">p.m.</span></div></div>`) && papar(g), ...['25 ke 26 Julai, waktu sama: 1 hari.', '26 ke 27 Julai: 1 hari lagi.', '10:50 a.m. ke 12:50 p.m.: 2 jam.'].map((t, i) => () => { dedah(P, i + 1); cakap(t); }), () => { papar(H('Tempoh lawatan 2 hari 2 jam')); cakap('Kira hari dahulu, kemudian jam.'); }]);
} },
tKal: { tj: 'Program Tanam Pokok', sp: '4.1.1', hlm: 124, c: '1 Februari hingga 8 Mac 2020. Tekan kalendar.', m() {
  const X = [[1, 1, 29], [2, 1, 8]], b = new Set(); papar(`<div class="baris" style="gap:30px;align-items:flex-start">${X.map(([m]) => `<button type="button" class="klb">${kalendar(2020, m)}</button>`).join('')}</div>`); const h = papar(H('Berapa hari semuanya?'));
  klik('.klb', (k, i) => { if (b.has(i)) return; b.add(i); const [m, d, t] = X[i]; k.querySelectorAll('[data-t]').forEach(s => { if (+s.dataset.t >= d && +s.dataset.t <= t) s.classList.add('on'); }); ton(500 + i * 100); if (b.size === 2) { h.textContent = `29 hari + 8 hari = ${hariAntara([2020, 1, 1], [2020, 2, 8])} hari`; siap('Tahun 2019 pula? Februari 28 hari sahaja.'); } else { h.textContent = i ? '1 Mac hingga 8 Mac: 8 hari' : '1 Februari hingga 29 Februari: 29 hari'; cakap('Tekan kalendar satu lagi.'); } });
} },
tBulan: { tj: 'Berapa Hari Sebulan?', sp: '4.1.1', hlm: 124, c: 'Tekan semua bulan yang ada 30 hari.', m() {
  const n = BLN.map((_, i) => new Date(2021, i + 1, 0).getDate()); let fasa = 30, k = 0;
  papar(`<div class="bln">${BLN.map((b, i) => `<button type="button" class="kad bl" data-i="${i}">${b}<small></small></button>`).join('')}</div>`);
  const buka = (b, t, w) => { b.dataset.k = 1; b.querySelector('small').textContent = t; b.style.background = w; };
  klik('.bl', (b, i) => { if (b.dataset.k) return; if (n[i] !== fasa) { goyang(b); return silap(fasa === 30 ? 'Bulan ini bukan 30 hari.' : 'Cari bulan paling pendek.'); }
    if (fasa === 30) { buka(b, '30 hari', '#BFD9FF'); if (++k === 4) { fasa = 28; betul('Sekarang tekan bulan paling pendek.'); } else betul(); }
    else { buka(b, '28 atau 29 hari', '#FFE27A'); P.querySelectorAll('.bl').forEach(x => { if (!x.dataset.k) buka(x, '31 hari', '#C9F2C2'); }); siap('Bulan yang lain semuanya 31 hari.'); } });
} },
tLompat: { tj: 'Tahun Lompat', sp: '4.1.1', hlm: 124, c: 'Bahagi tahun dengan 4. Ada baki?', m() {
  asing([['Tahun lompat', '#FFE27A'], ['Tahun biasa', '#BFD9FF']], [[2020, 0], [2021, 1], [2024, 0], [2026, 1], [2028, 0], [2019, 1]].map(([t, k]) => [`${t} ÷ 4 = ${Math.floor(t / 4)}${t % 4 ? ` baki ${t % 4}` : ''}`, k]), () => { papar(`<div class="baris">${H('Tahun lompat 366 hari')}${H('Tahun biasa 365 hari')}</div>`); siap('Tahun lompat: Februari ada 29 hari.'); });
} },
tPromosi: { tj: 'Dari 29 Mei hingga 5 Julai', sp: '4.1.1', hlm: 125, c: 'Kira setiap bulan. Kemudian tambah.', m() {
  tukarKira({ a: `29 Mei 2020 hingga 5 Julai 2020 = ${KT} hari`, T: [[`29 Mei hingga 31 Mei`, `31 − 29 + ${uA(1)} = 3 hari`, `1 Jun hingga 30 Jun = 30 hari`, `1 Julai hingga 5 Julai = 5 hari`]], k: [tambah(hari(), 3, 30, 5)], k1: ['Tambah 1: 29 Mei juga dikira.', 'Jun penuh: 30 hari.', 'Julai: 5 hari.'], j: 'Tempoh 38 hari', c2: 'Semak dengan kalendar.' });
} },
tProjek: { tj: 'Lebih Setahun', sp: '4.1.1', hlm: 126, c: '2020 ialah tahun lompat!', m() {
  tukarKira({ a: `1 Disember 2019 hingga 19 Januari 2021 = ${KT} hari`, T: [['1.12.2019 hingga 31.12.2019 = 31 hari', `Tahun 2020 = ${uA(366)} hari`, '1.1.2021 hingga 19.1.2021 = 19 hari']], k: [tambah(hari(), 31, 366, 19)], k1: ['Tahun lompat: 366 hari.', '19 − 1 + 1 = 19'], j: 'Tempoh projek 416 hari', c2: 'Bahagi kepada tiga bahagian. Mudah!' });
} },
tCuba: { tj: 'Cuba Ini', sp: '4.1.1', hlm: 126, c: 'Hari mula juga dikira.', m() {
  soalF([[nb('9:20 a.m. Sabtu hingga 11:20 a.m. Ahad', 42), '1 hari 2 jam', ['2 jam', '1 hari 2 jam', '2 hari 2 jam'], 'Sabtu ke Ahad, waktu sama: 1 hari.'], [nb('2 Januari 2018 hingga 13 Januari 2018', 42), '12 hari', ['11 hari', '12 hari', '13 hari'], '13 − 2 + 1'], [nb('14 Februari 2020 hingga 6 April 2020', 42), `${hariAntara([2020, 1, 14], [2020, 3, 6])} hari`, ['51 hari', '52 hari', '53 hari'], '16 + 31 + 6'], [nb('17 Oktober 2021 hingga 9 Disember 2021', 42), `${hariAntara([2021, 9, 17], [2021, 11, 9])} hari`, ['52 hari', '53 hari', '54 hari'], '15 + 30 + 9'], [nb('Dua bulan berturut-turut, jumlah 62 hari', 42), 'Julai dan Ogos', ['Mei dan Jun', 'Julai dan Ogos', 'Ogos dan September'], '31 + 31 = 62']]);
} },
ingat1: { tj: 'Ingat!', sp: '4.1.1', hlm: 124, c: 'Salin dalam buku.', m() { ingat(['<mark>30 hari</mark> April, Jun, September, November', '<mark>Februari</mark> 28 hari, tahun lompat 29 hari', '<mark>Tahun lompat</mark> 366 hari, 4 tahun sekali', '<span>29 Mei hingga 31 Mei: 31 − 29 <mark>+ 1</mark> = 3 hari</span>']); } },
/* 2 pecahan */
pJam: { tj: 'Setengah Jam', sp: '4.2.1', hlm: 127, c: 'Jarum minit bergerak dari 12 ke 6.', m() {
  belajar([() => papar(`<div class="baris" style="gap:50px">${mukaLorek(8, 0, 0, 30, 270)}<div style="display:grid;gap:16px;justify-items:center" class="kn"><div class="ayt">${pr('1/2')} jam = ${KT} minit</div></div></div>`), () => { P.querySelector('.kn').insertAdjacentHTML('beforeend', `<div class="hrg muncul" style="font-size:34px">1 jam = 60 minit</div>`); cakap('Darab 60 untuk tukar jam ke minit.'); }, () => { P.querySelector('.kn').insertAdjacentHTML('beforeend', `<div class="tkr muncul"><div class="ln">${tukarP(0, 1, 2, JM)[0]}</div></div>`); cakap('Permudah: 60 ÷ 2 = 30.'); }, () => { P.querySelector('.tkr').insertAdjacentHTML('beforeend', `<div class="ln muncul">${tukarP(0, 1, 2, JM)[1]}</div>`); cakap('Semak: jarum minit pada nombor 6.'); }]);
} },
pMuka: { tj: 'Jam Pecahan', sp: '4.2.1', hlm: 127, c: 'Tekan nombor pada jam.', m() {
  const b = new Set(), X = i => [150 + 104 * Math.sin(i * Math.PI / 6), 150 - 104 * Math.cos(i * Math.PI / 6)].map(x => x.toFixed(1)), sektor = n => { const a = n * Math.PI / 6, x = 150 + 134 * Math.sin(a), y = 150 - 134 * Math.cos(a); return n === 12 ? '<circle cx="150" cy="150" r="134" fill="#FFE27A"/>' : n ? `<path d="M150 150V16A134 134 0 ${n > 6 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}z" fill="#FFE27A"/>` : ''; };
  papar(`<div class="baris" style="gap:60px"><svg class="gb jpc" width="400" height="400" viewBox="0 0 300 300">
<circle cx="150" cy="150" r="140" fill="#fff" stroke="#8E5BD0" stroke-width="12"/><g class="sk"></g>${Array.from({ length: 12 }, (_, i) => { const [x, y] = X(i + 1); return `<g class="nmr" role="button" tabindex="0" aria-label="Nombor ${i + 1}" data-n="${i + 1}"><circle cx="${x}" cy="${y}" r="23" fill="#EEF3FA"/>${teks(x, +y + 9, i + 1, 26)}</g>`; }).join('')}<g class="jr"><path d="M150 150V84" stroke="${DK}" stroke-width="7" stroke-linecap="round"/></g><circle cx="150" cy="150" r="8" fill="${DK}"/></svg><div style="display:grid;gap:18px;width:480px;justify-items:center"><div class="hasil jw2" style="font-size:44px;min-width:400px">Berapa jam?</div><div class="hrg">1 nombor = 5 minit</div></div></div>`);
  P.querySelectorAll('.nmr').forEach(e => { const t = () => { const n = +e.dataset.n, g = fpb(n, 12); b.add(n); P.querySelector('.sk').innerHTML = sektor(n); P.querySelector('.jr').setAttribute('transform', `rotate(${n * 30} 150 150)`); P.querySelector('.jw2').innerHTML = n === 12 ? '1 jam = 60 minit' : `${pr(`${n}/12`)}${g > 1 ? ' = ' + pr(`${n / g}/${12 / g}`) : ''} jam<br>= ${n * 5} minit`; ton(440 + n * 30); if (b.size === 5) siap('Cuba semua nombor lain!'); else cakap(`${n} bahagian daripada 12.`); }; e.onclick = t; e.onkeydown = z => { if (z.key === 'Enter' || z.key === ' ') { z.preventDefault(); t(); } }; });
} },
pCampur: { tj: 'Nombor Bercampur', sp: '4.2.1', hlm: 127, c: 'Dua cara. Pilih yang mudah.', m() {
  tukarKira({ a: '', lbl: ['Tukar kepada pecahan tak wajar', 'Asingkan nombor bulat'], T: [tukarP(1, 3, 4, JM), tukarP(5, 3, 5, DT, 'belah')], k1: ['60 ÷ 4 = 15, kemudian 7 × 15.', '1 dekad = 10 tahun.', '10 ÷ 5 = 2, kemudian 3 × 2.', 'Tambah kedua-duanya.'], j: '105 minit dan 56 tahun', c2: 'Cara mana lebih mudah bagi kamu?' });
} },
pHari: { tj: 'Telur Lalat Menetas', sp: '4.2.1', hlm: 128, c: 'Satu pertiga hari. Berapa jam?', m() {
  belajar([() => papar(`<div class="baris">${G.telur(1)}<div class="ayt">${pr('1/3')} hari = ${KT} jam</div></div>`) && papar(`<div class="pk gn">${garisU(24, 1, [])}</div>`), () => { P.querySelector('.gn').innerHTML = garisU(24, 1, [[0, '0'], [8, 1, 3], [16, 2, 3], [24, 3, 3]]); cakap('Bahagi 24 jam kepada tiga.'); }, () => { P.querySelector('.gn').innerHTML = garisU(24, 1, [[0, '0'], [8, 1, 3], [16, 2, 3], [24, 3, 3]], 8); cakap('Satu bahagian: 8 jam.'); }, () => { P.querySelector('.baris').insertAdjacentHTML('beforeend', `<div class="tkr muncul"><div class="ln">${tukarP(0, 1, 3, HJ)[0]} = 8 jam</div></div>`); cakap('Hari ke jam: darab 24.'); }]);
} },
pAbad: { tj: 'Abad ke Dekad dan Tahun', sp: '4.2.1', hlm: 131, c: '1 abad = 10 dekad = 100 tahun', m() {
  const br = (t, b) => papar(`<div class="baris muncul" style="gap:30px"><div class="pk">${b}</div><div class="kn2" style="width:470px"><div class="ayt">${t}</div></div></div>`), buka = (i, L) => { P.querySelectorAll('.hs')[i].classList.remove('tutupL'); P.querySelectorAll('.kn2')[i].innerHTML = `<div class="tkr muncul">${L.map(x => `<div class="ln">${x}</div>`).join('')}</div>`; };
  belajar([() => br(`${pr('2/5')} abad = ${KT} dekad`, barMasa(10, 4, '', '1 abad = 10 dekad', '4 dekad', 480, .85)), () => { buka(0, tukarP(0, 2, 5, AD)); cakap('2 daripada 5 bahagian: 4 dekad.'); }, () => { br(`${pr('9/10')} abad = ${KT} tahun`, barMasa(10, 9, 10, '1 abad = 100 tahun', '90 tahun', 480, .85)); cakap(`Jangka hayat penyu boleh mencapai ${pr('9/10')} abad.`); }, () => { buka(1, tukarP(0, 9, 10, AT)); cakap('Abad ke tahun: darab 100.'); }]);
} },
pSiapa: { tj: 'Siapa Betul?', sp: '4.2.1', hlm: 129, c: 'Tukar kepada bulan. Tekan cara yang betul.', m() {
  papar(`<div class="baris" style="align-items:stretch;gap:30px">${[['Aqilah', '#FFC4D6', [`${pr('5 1/2')} tahun = (${pr(`5 [1|${ms(2, 1, 1)}]`)} × ${ms(12, 6)}) bulan`, '= (6 × 6) bulan', '= 36 bulan']], ['Peter', '#BFD9FF', [tukarP(5, 1, 2, TB)[0], '= (11 × 6) bulan', '= 66 bulan']]].map(([n, w, L], i) => `<button type="button" class="kad duel" data-i="${i}"><div class="baris">${G.orang(.6, i ? '#3C8DDB' : '#D1457A')}<b class="cr" style="background:${w};font-size:30px">${n}</b></div>${L.map(x => `<span class="ln">${x}</span>`).join('')}</button>`).join('')}</div>`);
  let t = false; klik('.duel', (b, i) => { if (t) return; if (!i) { goyang(b); return silap('5 tahun sahaja sudah 60 bulan!'); } t = true; b.classList.add('ok'); papar(H(`Tukar ${pr('5 1/2')} kepada ${pr('11/2')} dahulu, kemudian darab 12`)); siap(); });
} },
pCuba: { tj: 'Cuba Ini', sp: '4.2.1', hlm: 133, c: 'Darab dengan nombor yang betul.', m() {
  const q = (w, n, d, U, p, t) => [`${PC(w, n, d)} ${U.u[0]} = ? ${U.u[1]}`, `${f((w * d + n) * U.r / d)} ${U.u[1]}`, p.map(x => `${f(x)} ${U.u[1]}`), t];
  soalF([q(0, 5, 6, JM, [10, 50, 56], '60 ÷ 6 = 10, kemudian 5 × 10'), q(2, 1, 2, HJ, [36, 48, 60], '48 jam + 12 jam'), q(1, 3, 4, TB, [15, 21, 34], '12 bulan + 9 bulan'), q(8, 1, 5, AD, [81, 82, 85], '80 dekad + 2 dekad'), q(6, 1, 4, AT, [604, 614, 625], '600 tahun + 25 tahun')]);
} },
ingat2: { tj: 'Ingat!', sp: '4.2.1', hlm: 127, c: 'Salin dalam buku.', m() { ingat(['<span>jam <mark>× 60</mark> minit</span> <span>hari <mark>× 24</mark> jam</span>', '<span>tahun <mark>× 12</mark> bulan</span> <span>dekad <mark>× 10</mark> tahun</span>', '<span>abad <mark>× 10</mark> dekad</span> <span>abad <mark>× 100</mark> tahun</span>', `<span>${pr('1 3/4')} jam = ${pr('7/4')} × 60 = <mark>105 minit</mark></span>`]); } },
/* 3 perpuluhan */
dJam: { tj: 'Gotong-royong 4.5 Jam', sp: '4.2.2', hlm: 134, c: 'Darab 60 untuk dapat minit.', m() { kira({ g: `<div class="baris">${brg(muka(8, 0, null, 160, '#3FA84A'), 'mula')}${brg(muka(12, 30, null, 160, '#E0303F'), 'tamat')}</div>`, a: `4.5 jam = ${KT} minit`, k: [darabPuluh(dp(1), 45, 60)], j: '4.5 jam = 270 minit', c2: '4 jam = 240 minit. 0.5 jam = 30 minit.' }); } },
dHari: { tj: 'Penerbangan 0.25 Hari', sp: '4.2.2', hlm: 135, c: '0.25 sama dengan satu perempat.', m() {
  belajar([() => papar(`<div class="baris"><div class="ayt">0.25 hari = ${KT} jam</div><span class="hrg" style="font-size:30px">0.25 = ${pr('25/100')} = ${pr('1/4')}</span></div>`) && papar(`<div class="pk gn">${garisU(24, 6, [[0, '0'], [6, 1, 4], [12, 2, 4], [18, 3, 4], [24, 4, 4]])}</div>`), () => { P.querySelector('.gn').innerHTML = garisU(24, 6, [[0, '0'], [6, 1, 4], [12, 2, 4], [18, 3, 4], [24, 4, 4]], 6); cakap('Satu perempat hari: 6 jam.'); }, () => { papar(`<div class="tkr"><div class="ln">0.25 ${uA('hari')} = (0.25 × ${uK(24)}) jam = 6 jam</div></div>`); cakap('Boleh juga darab terus dengan 24.'); }, () => { P.lastElementChild.insertAdjacentHTML('beforeend', `<div class="ln muncul" style="color:#B0123F">0.5 hari = 12 jam &nbsp; 0.75 hari = 18 jam</div>`); cakap('Ingat nilai ini. Kira jadi pantas!'); }]);
} },
dSatu: { tj: 'Bina 1.75 Hari', sp: '4.2.2', hlm: 135, c: 'Tekan setiap bahagian. Tukar kepada jam.', m() {
  const X = [['1 hari', 24, 480], ['0.5 hari', 12, 240], ['0.25 hari', 6, 120]], b = new Set(); papar(`<div class="ayt">1.75 hari = ${KT} jam</div>`); papar(`<div style="display:flex;gap:6px">${X.map(([t, j, w], i) => `<button type="button" class="kad bhg" style="width:${w * 1.25}px;height:150px;padding:0;font-size:32px;background:${[AS2, '#BFD9FF', '#FFC4D6'][i]}">${t}<br><b style="font-size:38px;color:#B0123F"></b></button>`).join('')}</div>`); const h = papar(H('1.75 = 1 + 0.5 + 0.25'));
  klik('.bhg', (k, i) => { if (b.has(i)) return; b.add(i); k.querySelector('b').textContent = X[i][1] + ' jam'; ton(480 + i * 80); if (b.size === 3) { h.textContent = '24 jam + 12 jam + 6 jam = 42 jam'; siap('1.75 hari ialah 42 jam.'); } else cakap(`${X[i][0]} = ${X[i][1]} jam`); });
} },
dTahun: { tj: 'Planet Zuhal', sp: '4.2.2', hlm: 136, c: 'Satu pusingan Matahari 29.5 tahun.', m() { kira({ g: G.zuhal(1.3), a: `29.5 tahun = ${KT} bulan`, k: [darab2(dp(1), 295, 12)], j: '29.5 tahun = 354 bulan', c2: '29 × 12 = 348. Tambah 6 bulan.' }); } },
dTitik: { tj: 'Titik Melompat', sp: '4.2.2', hlm: 137, c: 'Tekan titik merah. Kira lompatannya.', m() { lompat([['130', 1, 1, '1.3 dekad', 'tahun', brg(G.orang(.6), 'Perdana Menteri pertama')], ['510', 1, 1, '5.1 abad', 'dekad', brg(G.kubu(.8), 'A Famosa, 2021')], ['067', 1, 2, '0.67 abad', 'tahun'], ['1010', 1, 2, '1.01 abad', 'tahun']].map(x => x)); } },
dRantai: { tj: 'Rantai Masa', sp: '4.2.2', hlm: 139, c: 'Mula dari 0.1 abad.', m() {
  const kb = (w, u) => `<div class="kpk" style="--w:${w};width:240px"><span class="lb kos">?</span><span>${u}</span></div>`, an = t => `<div class="anr"><b>${t}</b>${AP}</div>`;
  isiRuang(`<div class="baris" style="gap:8px;flex-wrap:nowrap"><div class="kpk" style="--w:#fff;width:190px"><span class="lb" style="background:#FFF3B0">0.1</span><span>abad</span></div>${an('× 10')}${kb('#D9C2F5', 'dekad')}${an('× 10')}${kb('#BFD9FF', 'tahun')}${an('× 12')}${kb('#C9F2C2', 'bulan')}</div>`, ['10', '100', '1', '120', '12'], ['1', '10', '120'], () => { papar(H('0.1 abad = 1 dekad = 10 tahun = 120 bulan')); siap(); }, ['0.1 × 10', '1 × 10', '10 × 12']);
} },
dCuba: { tj: 'Cuba Ini', sp: '4.2.2', hlm: 140, c: 'Kira dahulu. Kemudian pilih.', m() {
  const q = (x, U, p, t) => [`${x} ${U.u[0]} = ? ${U.u[1]}`, `${f(bul(x * U.r))} ${U.u[1]}`, p.map(y => `${f(y)} ${U.u[1]}`), t];
  soalF([q(1.2, JM, [62, 72, 120], '60 minit + 12 minit'), q(7.25, HJ, [168, 174, 193], '168 jam + 6 jam'), q(1.25, TB, [15, 25, 37], '12 bulan + 3 bulan'), q(24.6, DT, [30, 246, 2460], 'Titik lompat 1 tempat.'), q(12.7, AT, [127, 1207, 1270], 'Titik lompat 2 tempat.'), ['60.75 tahun = 729 bulan', 'Benar', ['Benar', 'Palsu'], '60 × 12 = 720. 0.75 × 12 = 9.']]);
} },
ingat3: { tj: 'Ingat!', sp: '4.2.2', hlm: 137, c: 'Salin dalam buku.', m() { ingat(['<span><mark>× 10</mark> titik ke kanan 1 tempat</span>', '<span><mark>× 100</mark> titik ke kanan 2 tempat</span>', '<span>0.25 hari = <mark>6 jam</mark></span> <span>0.5 hari = <mark>12 jam</mark></span>', '<span>0.5 tahun = <mark>6 bulan</mark></span> <span>0.5 jam = <mark>30 minit</mark></span>']); } },
/* 4 tambah: jam, hari, tahun */
aJalan: { tj: 'Dari Bandar P ke S', sp: '4.3.1', hlm: 141, c: 'Samakan penyebut dahulu.', m() {
  kiraB({ g: `<div class="pk"><svg class="gb" width="470" height="110" viewBox="0 0 470 110" role="img" aria-label="Jalan P ke Q ke S">${grs(40, 76, 430, 76, '#5A3FB0', 6)}${[[40, 'P'], [120, 'Q'], [430, 'S']].map(([x, t]) => `<circle cx="${x}" cy="76" r="9" fill="#A81C63"/>${teks(x, 106, t, 26, '#A81C63')}`).join('')}<foreignObject x="30" y="4" width="110" height="62"><div class="jr2">${pr('1/3')} jam</div></foreignObject><foreignObject x="200" y="4" width="150" height="62"><div class="jr2">${pr('1 5/6')} jam</div></foreignObject></svg></div>`, a: `1/3 jam + 1 5/6 jam = ${KT}`, L: ['  [1 × 2|3 × 2] jam + 1 5/6 jam', '= 2/6 jam + 1 5/6 jam', '= 1 7/6 jam', '= 1 jam + 1 1/6 jam', '= 2 1/6 jam'], k: ['Penyebut 6 sudah sama.', '2/6 + 5/6 = 7/6', '7/6 lebih daripada satu.', ''], j: 'P ke S: 2 1/6 jam' });
} },
aMinit: { tj: 'Tukar, Kemudian Tambah', sp: '4.3.1', hlm: 141, c: 'Unit tidak sama. Tukar dahulu.', m() { tukarKira({ a: `${pr('1/3')} jam + 50 minit = ${KT} minit`, T: [tukarP(0, 1, 3, JM)], k: [tambah(un('minit'), 20, 50)], j: '70 minit', c2: '70 minit juga 1 jam 10 minit.' }); } },
aBantu: { tj: 'Membantu Ibu dan Bapa', sp: '4.3.2', hlm: 142, c: 'Titik perpuluhan mesti selajur.', m() { kira({ g: `<div class="baris">${brg(G.orang(.9, '#D1457A'), 'Di dapur 1.5 jam')}${brg(G.kereta(.9), 'Basuh kereta 0.75 jam')}</div>`, a: `1.5 jam + 0.75 jam = ${KT}`, k: [tambah(dp(2, 'jam'), 150, 75)], j: '2.25 jam', c2: 'Tulis 1.5 sebagai 1.50.' }); } },
aLayar: { tj: 'Ekspedisi Pelayaran', sp: '4.3.1', hlm: 143, c: 'C ke D, kemudian D ke E.', m() { tukarKira({ g: G.layar(.6), a: `1 hari 5 jam + ${pr('1 1/6')} hari = ${KT}`, T: [tukarP(1, 1, 6, HJ, 'campur')], k: [tambah(HJ, v2(HJ, 1, 5), v2(HJ, 1, 4))], j: 'C ke E: 2 hari 9 jam', k1: ['Tukar pecahan hari sahaja.', '24 ÷ 6 = 4 jam'] }); } },
aHari: { tj: 'Jam Melebihi 24', sp: '4.3.2', hlm: 144, c: '24 jam jadi 1 hari.', m() { tukarKira({ a: `4.75 hari + 9 hari 18 jam = ${KT}`, T: [tukarD(4.75, HJ, 'campur')], k: [tambah(HJ, v2(HJ, 4, 18), v2(HJ, 9, 18))], j: '14 hari 12 jam', k1: ['Asingkan 4 hari dan 0.75 hari.', '0.75 × 24 = 18'] }); } },
aKursus: { tj: 'Kursus Komputer', sp: '4.3.1', hlm: 146, c: 'Asas dan profesional. Jumlah tempoh?', m() { tukarKira({ a: `1.25 tahun + ${pr('5/6')} tahun = ${KT}`, susun: 1, T: [[`1.25 tahun = 1 tahun + (0.25 × ${uK(12)}) bulan`, '= 1 tahun 3 bulan'], [tukarP(0, 5, 6, TB).join(' ')]], k: [tambah(TB, v2(TB, 1, 3), 10)], j: '2 tahun 1 bulan', k1: ['0.25 × 12 = 3', '12 ÷ 6 = 2, kemudian 5 × 2.'] }); } },
aCuba: { tj: 'Cuba Ini', sp: '4.3.1', hlm: 153, c: 'Tukar unit jika perlu.', m() {
  soalF([[pr('1/2 jam + 1/10 jam ='), '3/5 jam', ['1/6 jam', '3/5 jam', '4/5 jam'], '5/10 + 1/10 = 6/10'], ['6.5 hari + 4.75 hari =', '11.25 hari', ['10.80 hari', '11.25 hari', '11.70 hari'], '6.50 + 4.75'], [pr('3/5 jam + 40 minit ='), '76 minit', ['43 minit', '70 minit', '76 minit'], '36 minit + 40 minit'], [`4 hari 20 jam + ${pr('5/8')} hari =`, '5 hari 11 jam', ['4 hari 25 jam', '5 hari 1 jam', '5 hari 11 jam'], '5/8 hari = 15 jam'], [pr('5/6 tahun + 33 bulan ='), '3 tahun 7 bulan', ['3 tahun 3 bulan', '3 tahun 7 bulan', '4 tahun 3 bulan'], '10 bulan + 33 bulan = 43 bulan']]);
} },
ingat4: { tj: 'Ingat!', sp: '4.3.1', hlm: 144, c: 'Salin dalam buku.', m() { ingat(['Pecahan: <mark>samakan penyebut</mark> dahulu', 'Perpuluhan: <mark>titik selajur</mark>', 'Unit berbeza: <mark>tukar unit</mark> dahulu', '<span>24 jam = <mark>1 hari</mark></span> <span>12 bulan = <mark>1 tahun</mark></span>']); } },
/* 5 tambah: dekad, abad */
bSultan: { tj: 'Kesultanan Melayu Melaka', sp: '4.3.1', hlm: 147, c: 'Dua orang sultan. Jumlah tempoh?', m() {
  kiraB({ g: `<div class="lkh2">${[['Sultan Muzaffar Shah', '1 1/5 dekad', '#BFD9FF'], ['Sultan Mansur Shah', '1 9/10 dekad', '#C9F2C2']].map(([n, t, w]) => `<div style="background:${w}"><span>${n}</span><b>${pr(t)}</b></div>`).join('')}</div>`, a: `1 1/5 + 1 9/10 = ${KT} dekad`, L: ['   1 [1 × 2|5 × 2] dekad + 1 9/10 dekad', '= 1 2/10 dekad + 1 9/10 dekad', '= 2 11/10 dekad', '= 2 dekad + 1 1/10 dekad', '= 3 1/10 dekad'], k: ['Penyebut 10 sudah sama.', '1 + 1 = 2 dan 2/10 + 9/10 = 11/10', '11/10 lebih daripada satu.', ''], j: '3 1/10 dekad' });
} },
bCikgu: { tj: 'Cikgu Mirza Bersara', sp: '4.3.2', hlm: 148, c: 'Mengajar di dua buah sekolah.', m() { kira({ g: `<div class="baris">${G.orang(1, '#3FA84A')}<table class="jd"><tr><th>Sekolah</th><th>Tempoh</th></tr><tr><td>SK Sri Intan</td><td>2.4 dekad</td></tr><tr><td>SK Melati</td><td>0.8 dekad</td></tr></table></div>`, a: `2.4 dekad + 0.8 dekad = ${KT}`, k: [tambah(dp(1, 'dekad'), 24, 8)], j: '3.2 dekad', c2: '3.2 dekad juga 32 tahun.' }); } },
bAlice: { tj: 'Dua Cara, Jawapan Sama', sp: '4.3.2', hlm: 148, c: 'Guru sementara, kemudian guru tetap.', m() {
  tukarKira({ a: `${pr('1/5')} dekad + 1.3 dekad = ${KT} tahun`, lbl: ['Cara 1: jadikan perpuluhan', 'Cara 2: jadikan tahun'], T: [[`${pr('1/5')} dekad = 0.2 dekad`, '0.2 dekad + 1.3 dekad = 1.5 dekad', '1.5 × 10 = 15 tahun'], [`${pr('1/5')} dekad = 2 tahun`, '1.3 dekad = 13 tahun', '2 tahun + 13 tahun = 15 tahun']], j: 'Cikgu Alice mengajar 15 tahun', k1: ['Tambah perpuluhan.', 'Dekad ke tahun: darab 10.', '10 ÷ 5 = 2', '1.3 × 10 = 13', 'Tahun tambah tahun.'] });
} },
bDekad: { tj: 'Abad dan Dekad', sp: '4.3.1', hlm: 149, c: '10 dekad jadi 1 abad.', m() { tukarKira({ a: `${pr('2 4/5')} abad + 8 abad 7 dekad = ${KT}`, T: [tukarP(2, 4, 5, AD, 'campur')], k: [tambah(AD, 28, 87)], j: '11 abad 5 dekad', k1: ['Asingkan 2 abad.', '10 ÷ 5 = 2, kemudian 4 × 2.'] }); } },
bAbad: { tj: 'Abad dan Tahun', sp: '4.3.2', hlm: 152, c: '100 tahun jadi 1 abad.', m() { tukarKira({ a: `7.9 abad + 6 abad 42 tahun = ${KT}`, T: [tukarD(7.9, AT, 'campur')], k: [tambah(AT, 790, 642)], j: '14 abad 32 tahun', k1: ['Asingkan 7 abad.', '0.9 × 100 = 90'] }); } },
bMenara: { tj: 'Usia Menara Jam', sp: '4.3.1', hlm: 151, c: 'Menara kedua lebih tua. Berapa usianya?', m() {
  kiraB({ g: `<div class="baris">${brg(G.menara(.6), `Kuala Kangsar<br>${pr('4/5')} abad`)}${brg(G.menara(.75, '#8E5BD0'), `Alor Setar<br>${pr('3/10')} abad lebih`)}</div>`, a: `4/5 abad + 3/10 abad = ${KT}`, L: ['  [4 × 2|5 × 2] abad + 3/10 abad', '= 8/10 abad + 3/10 abad', '= 11/10 abad', '= 1 1/10 abad'], k: ['Penyebut 10 sudah sama.', '8 + 3 = 11', ''], j: '1 1/10 abad', c2: 'Anggaran usia pada tahun 2021.' });
} },
bCuba: { tj: 'Cuba Ini', sp: '4.3.2', hlm: 153, c: 'Kira dahulu. Kemudian pilih.', m() {
  soalF([[`17 tahun + ${pr('1/5')} dekad =`, '1 dekad 9 tahun', ['1 dekad 8 tahun', '1 dekad 9 tahun', '2 dekad 2 tahun'], '17 tahun + 2 tahun'], ['8.47 abad + 52.9 abad =', '61.37 abad', ['13.76 abad', '61.37 abad', '61.46 abad'], '8.47 + 52.90'], ['4 dekad 1 tahun + 2.3 dekad =', '64 tahun', ['63 tahun', '64 tahun', '73 tahun'], '41 tahun + 23 tahun'], [`${pr('2 2/5')} abad + 1 abad 6 dekad =`, '40 dekad', ['38 dekad', '40 dekad', '42 dekad'], '24 dekad + 16 dekad'], [`66 tahun + ${pr('1 9/10')} abad =`, '2 abad 56 tahun', ['1 abad 75 tahun', '1 abad 156 tahun', '2 abad 56 tahun'], '66 tahun + 190 tahun']]);
} },
ingat5: { tj: 'Ingat!', sp: '4.3.1', hlm: 149, c: 'Salin dalam buku.', m() { ingat(['<span>10 tahun = <mark>1 dekad</mark></span> <span>10 dekad = <mark>1 abad</mark></span>', '<span>100 tahun = <mark>1 abad</mark></span>', '<span>8 abad 15 dekad = <mark>9 abad 5 dekad</mark></span>', '<span>13 abad 132 tahun = <mark>14 abad 32 tahun</mark></span>']); } },
/* 6 tolak: jam, hari, tahun */
cPoster: { tj: 'Projek Poster', sp: '4.3.1', hlm: 154, c: 'Siti lebih lama. Beza berapa?', m() { kiraB({ g: `<div class="baris">${brg(G.orang(.9), `Raden ${pr('3/4')} jam`)}${brg(G.orang(.9, '#D1457A'), `Siti ${pr('1 5/6')} jam`)}</div>`, a: `1 5/6 jam − 3/4 jam = ${KT}`, L: ['  1 [5 × 2|6 × 2] jam − [3 × 3|4 × 3] jam', '= 1 10/12 jam − 9/12 jam', '= 1 1/12 jam'], k: ['Penyebut 12 sudah sama.', '10 − 9 = 1'], j: 'Beza 1 1/12 jam' }); } },
cDivani: { tj: '12 Minit Lebih Awal', sp: '4.3.1', hlm: 154, c: 'Lebih awal bermaksud tolak.', m() { tukarKira({ a: `${pr('1 5/6')} jam − 12 minit = ${KT}`, T: [tukarP(1, 5, 6, JM, 'campur')], k: [tolak(JM, 110, 12)], j: 'Divani siap dalam 1 jam 38 minit', k1: ['Asingkan 1 jam.', '60 ÷ 6 = 10, kemudian 5 × 10.'] }); } },
cKem: { tj: 'Beza Tempoh Kem', sp: '4.3.2', hlm: 157, c: 'Tulis 1.5 sebagai 1.50.', m() { kira({ g: `<div class="baris">${G.khemah(1)}<table class="jd"><tr><th>Kem</th><th>Tempoh</th></tr><tr><td>Pengakap</td><td>2.25 hari</td></tr><tr><td>Pengawas</td><td>1.5 hari</td></tr></table></div>`, a: `2.25 hari − 1.5 hari = ${KT}`, k: [tolak(dp(2, 'hari'), 225, 150)], j: 'Lebih 0.75 hari', c2: '0.75 hari sama dengan 18 jam.' }); } },
cJam: { tj: 'Minit Tidak Cukup', sp: '4.3.2', hlm: 155, c: 'Tukar 1 jam kepada 60 minit.', m() { tukarKira({ a: `3.45 jam − 1 jam 40 minit = ${KT}`, T: [tukarD(3.45, JM, 'campur')], k: [tolak(JM, 207, 100)], j: '1 jam 47 minit', k1: ['Asingkan 3 jam.', '0.45 × 60 = 27'] }); } },
cHari: { tj: 'Jam Tidak Cukup', sp: '4.3.1', hlm: 156, c: 'Tukar 1 hari kepada 24 jam.', m() { tukarKira({ a: `9 hari 18 jam − ${pr('7/8')} hari = ${KT}`, T: [tukarP(0, 7, 8, HJ)], k: [tolak(HJ, v2(HJ, 9, 18), 21)], j: '8 hari 21 jam', k1: ['24 ÷ 8 = 3, kemudian 7 × 3.'] }); } },
cTahun: { tj: 'Bulan Tidak Cukup', sp: '4.3.2', hlm: 159, c: 'Tukar 1 tahun kepada 12 bulan.', m() { tukarKira({ a: `14.5 tahun − ${pr('7 3/4')} tahun = ${KT}`, T: [[`14.5 tahun = 14 tahun + (0.5 × ${uK(12)}) bulan`, '= 14 tahun 6 bulan', `${pr('7 3/4')} tahun = 7 tahun + ${kaliP(3, 4, 12, 'bulan')}`, '= 7 tahun 9 bulan']], k: [tolak(TB, v2(TB, 14, 6), v2(TB, 7, 9))], j: '6 tahun 9 bulan', k1: ['0.5 × 12 = 6', 'Tukar nombor kedua juga.', '12 ÷ 4 = 3, kemudian 3 × 3.'] }); } },
cCuba: { tj: 'Cuba Ini', sp: '4.3.1', hlm: 165, c: 'Unit sama baru boleh tolak.', m() {
  soalF([['0.25 hari − 0.125 hari =', '0.125 hari', ['0.1 hari', '0.125 hari', '0.375 hari'], '0.250 − 0.125'], ['7.75 tahun − 4.5 tahun =', '3.25 tahun', ['2.25 tahun', '3.25 tahun', '3.70 tahun'], '7.75 − 4.50'], [`${pr('5/6')} jam − 13 minit =`, '37 minit', ['37 minit', '43 minit', '63 minit'], '50 minit − 13 minit'], [`${pr('2 3/8')} hari − 1 hari 2 jam =`, '1 hari 7 jam', ['1 hari 1 jam', '1 hari 7 jam', '1 hari 11 jam'], '3/8 hari = 9 jam'], ['1 jam 40 minit − 0.95 jam =', '43 minit', ['43 minit', '45 minit', '57 minit'], '100 minit − 57 minit']]);
} },
ingat6: { tj: 'Ingat!', sp: '4.3.1', hlm: 156, c: 'Salin dalam buku.', m() { ingat(['Unit kecil tidak cukup? <mark>Pinjam 1 unit besar</mark>', '<span>1 jam = <mark>60 minit</mark></span> <span>1 hari = <mark>24 jam</mark></span>', '<span>1 tahun = <mark>12 bulan</mark></span>', '<mark>beza</mark> <mark>lebihnya</mark> <mark>lebih awal</mark> guna tolak']); } },
/* 7 tolak: dekad, abad */
eJiran: { tj: 'Dua Orang Jiran', sp: '4.3.1', hlm: 160, c: 'Siapa lebih lama? Berapa lebihnya?', m() { kiraB({ g: `<div class="baris">${brg(G.orang(.7), `Encik Siva<br>${pr('1 4/5')} dekad`)}${brg(G.orang(.7, '#3FA84A'), `Encik Shamel<br>${pr('3 1/2')} dekad`)}</div>`, a: `3 1/2 − 1 4/5 = ${KT} dekad`, L: ['   3 [1 × 5|2 × 5] dekad − 1 [4 × 2|5 × 2] dekad', '= 3 5/10 dekad − 1 8/10 dekad', '= 2 15/10 dekad − 1 8/10 dekad', '= 1 7/10 dekad'], k: ['5/10 tidak cukup tolak 8/10.', 'Tukar 1 dekad kepada 10/10.', '15 − 8 = 7'], w: 580, j: 'Lebih 1 7/10 dekad', c2: 'Encik Shamel tinggal lebih lama.' }); } },
eDekad: { tj: 'Tiada Tahun?', sp: '4.3.1', hlm: 160, c: '9 dekad sama dengan 8 dekad 10 tahun.', m() { tukarKira({ a: `9 dekad − ${pr('6 3/10')} dekad = ${KT}`, T: [tukarP(6, 3, 10, DT, 'campur')], k: [tolak(DT, 90, 63)], j: '2 dekad 7 tahun', k1: ['Asingkan 6 dekad.', '3 bahagian daripada 10 tahun.'] }); } },
eKereta: { tj: 'Usia Pengeluaran Kereta', sp: '4.3.2', hlm: 163, c: 'Kereta A dan kereta B. Beza berapa?', m() { kira({ g: `<div class="baris">${brg(G.kereta(1), 'A: 0.23 abad')}${brg(G.kereta(1, '#3C8DDB'), 'B: 0.06 abad')}</div>`, a: `0.23 abad − 0.06 abad = ${KT}`, k: [tolak(dp(2, 'abad'), 23, 6)], j: 'Beza 0.17 abad', c2: '0.17 abad sama dengan 17 tahun.' }); } },
eAbad: { tj: 'Dekad Tidak Cukup', sp: '4.3.1', hlm: 162, c: 'Tukar 1 abad kepada 10 dekad.', m() { tukarKira({ a: `${pr('7 3/5')} abad − 4 abad 8 dekad = ${KT}`, T: [tukarP(7, 3, 5, AD, 'campur')], k: [tolak(AD, 76, 48)], j: '2 abad 8 dekad', k1: ['Asingkan 7 abad.', '10 ÷ 5 = 2, kemudian 3 × 2.'] }); } },
eTempat: { tj: 'Tempat Bersejarah', sp: '4.3.2', hlm: 164, c: 'Stesen kereta api lebih tua. Berapa tahun?', m() { tukarKira({ a: `1.3 abad − ${pr('1 1/4')} abad = ${KT} tahun`, susun: 1, T: [[tukarD(1.3, AT).join(' ')], [tukarP(1, 1, 4, AT).join(' ')]], k: [tolak(un('tahun'), 130, 125)], j: 'Stesen Keretapi Kuala Lumpur lebih 5 tahun', k1: ['100 ÷ 4 = 25, kemudian 5 × 25.'], c2: 'Banding dengan Bangunan Sultan Abdul Samad.' }); } },
eSilap: { tj: 'Cari Kesilapan', sp: '4.3.1', hlm: 173, c: 'Kiraan ini salah. Di mana silapnya?', m() {
  const kd = (u, a, b, o, s, j) => `<div class="pk"><svg class="gb" width="380" height="330" viewBox="0 0 380 330" role="img" aria-label="Kiraan ${u[0]} dan ${u[1]}">${teks(140, 40, u[0], 32)}${teks(270, 40, u[1], 32)}${grs(205, 14, 205, 320, DK, 3)}${grs(40, 54, 350, 54, DK, 3)}${[[140, 0], [270, 1]].map(([x, i]) => teks(x, 100, s[i], 32, MR) + teks(x, 156, a[i], 42) + grs(x - 26, 156, x + 26, 126, '#E0303F', 4) + teks(x, 214, b[i], 42) + teks(x, 292, j[i], 42)).join('')}${teks(66, 214, o, 42)}${grs(40, 236, 350, 236)}</svg></div>`;
  const X = kd(['dekad', 'tahun'], [16, 8], [4, 9], '−', [15, 10], [11, 1]), Y = kd(['abad', 'tahun'], [5, 3], [1, 6], '−', [4, 13], [3, 7]);
  soalSisi(X, [['Apakah silapnya?', '10 + 8 = 18', ['10 + 8 = 18', '16 − 4 = 12', '9 − 8 = 1'], 'Lihat tahun: 1 dekad + 8 tahun.'], ['Jawapan betul?', '11 dekad 9 tahun', ['11 dekad 1 tahun', '11 dekad 9 tahun', '12 dekad 1 tahun'], '18 − 9 = 9'], ['Apakah silapnya?', '1 abad = 100 tahun', ['1 abad = 10 tahun', '1 abad = 100 tahun', '5 − 1 = 4'], 'Abad ke tahun: darab berapa?', Y], ['Jawapan betul?', '3 abad 97 tahun', ['3 abad 7 tahun', '3 abad 97 tahun', '4 abad 3 tahun'], '103 − 6 = 97']]);
} },
eCuba: { tj: 'Cuba Ini', sp: '4.3.2', hlm: 165, c: 'Kira dahulu. Kemudian pilih.', m() {
  soalF([['8.11 abad − 6.7 abad =', '1.41 abad', ['1.41 abad', '1.44 abad', '2.41 abad'], '8.11 − 6.70'], ['8.1 dekad − 27 tahun =', '5 dekad 4 tahun', ['5 dekad 4 tahun', '5 dekad 6 tahun', '6 dekad 4 tahun'], '81 tahun − 27 tahun'], [`${pr('9 7/10')} dekad − 2 dekad 3 tahun =`, '74 tahun', ['64 tahun', '74 tahun', '84 tahun'], '97 tahun − 23 tahun'], [`2 abad 4 dekad − ${pr('1 1/5')} abad =`, '12 dekad', ['12 dekad', '13 dekad', '28 dekad'], '24 dekad − 12 dekad'], ['7.7 abad − 38 dekad =', '39 dekad', ['39 dekad', '41 dekad', '73 dekad'], '77 dekad − 38 dekad']]);
} },
ingat7: { tj: 'Ingat!', sp: '4.3.1', hlm: 162, c: 'Salin dalam buku.', m() { ingat(['<span>9 dekad = <mark>8 dekad 10 tahun</mark></span>', '<span>7 abad 6 dekad = <mark>6 abad 16 dekad</mark></span>', '<span>5 abad 3 tahun = <mark>4 abad 103 tahun</mark></span>', '<span>Atau tukar semua kepada <mark>unit kecil</mark></span>']); } },
/* 8 selesaikan masalah */
sPes: { tj: 'Tarikh Luput', sp: '4.4.1', hlm: 166, c: 'Berapa hari selamat digunakan?', m() {
  tukarKira({ g: G.peket(.75, '#E0303F'), a: nb('Dikilangkan 9.12.2019 &nbsp; Luput 8.2.2021', 34), T: [[`9.12.2019 hingga 31.12.2019: 31 − 9 + ${uA(1)} = 23 hari`, 'Tahun 2020 = 366 hari', 'Januari 2021 = 31 hari', '1.2.2021 hingga 8.2.2021 = 8 hari']], k: [tambah(hari(), 23, 366, 31, 8)], j: 'Selamat digunakan 428 hari', k1: ['Tahun lompat!', 'Januari penuh.', 'Hari luput juga dikira.'], c2: 'Selalu semak tarikh luput makanan.' });
} },
sZaidi: { tj: 'Pagi Zaidi', sp: '4.4.1', hlm: 167, c: 'Joging, kemudian sarapan. Jumlah tempoh?', m() { tukarKira({ a: `${pr('3/4')} jam + 40 minit = ${KT}`, T: [tukarP(0, 3, 4, JM)], k: [tambah(un('minit'), 45, 40)], j: '85 minit = 1 jam 25 minit', k1: ['60 ÷ 4 = 15, kemudian 3 × 15.'], c2: 'Semak: 85 minit − 40 minit = 45 minit' }); } },
sTeh: { tj: 'Usia Teh Herba', sp: '4.4.1', hlm: 168, c: 'Peket merah 9 bulan lebih tua.', m() {
  const g = `<div class="baris" style="align-items:center;gap:20px"><svg class="gb" width="520" height="80" viewBox="0 0 600 92" role="img" aria-label="Rajah bar peket hijau dan merah">${teks(66, 34, 'hijau', 27)}${teks(66, 80, 'merah', 27)}<rect x="124" y="6" width="340" height="38" fill="#9ADB8A" stroke="${DK}" stroke-width="3"/><rect x="124" y="50" width="340" height="38" fill="#FF9AA3" stroke="${DK}" stroke-width="3"/><rect x="464" y="50" width="110" height="38" fill="#FFE27A" stroke="${DK}" stroke-width="3"/>${teks(294, 34, '10.75 tahun', 26)}${teks(519, 78, '9 bulan', 25)}</svg></div>`;
  tukarKira({ g, a: `10.75 tahun + 9 bulan = ${KT}`, T: [tukarD(10.75, TB, 'campur')], k: [tambah(TB, v2(TB, 10, 9), 9)], j: 'Peket merah 11 tahun 6 bulan', k1: ['Asingkan 10 tahun.', '0.75 × 12 = 9'], c2: `Peket coklat ${pr('5/6')} tahun kurang. Kira pula!` });
} },
sCubaJaya: { tj: 'Cuba Jaya', sp: '4.4.1', hlm: 169, c: 'Bila Harmoni 3 kali usia Intelek?', m() {
  let n = 0; const X = [1, 2, 3, 4].map(i => [2020 + i, bul(.4 + i / 10), bul(2 + i / 10)]);
  papar(`<table class="jd cj"><tr><th>Tahun</th><th>Bangunan Intelek</th><th>3 kali</th><th>Bangunan Harmoni</th><th>Sama?</th></tr><tr><td>2020</td><td>0.4 dekad</td><td>1.2 dekad</td><td>2 dekad</td><td>belum</td></tr>${X.map(() => '<tr class="tutupL"><td></td><td></td><td></td><td></td><td></td></tr>').join('')}</table>`); papar('<button type="button" class="kad cbj" style="background:#FFE27A;font-size:34px">Tahun berikutnya</button>');
  const T = [...P.querySelectorAll('.cj tr')].slice(2); klik('.cbj', () => { if (n > 3) return; const [t, a, b] = X[n], y = Math.abs(3 * a - b) < 1e-9; T[n].className = 'muncul'; [t, a + ' dekad', bul(3 * a) + ' dekad', b + ' dekad', y ? 'sama' : 'belum'].forEach((v, i) => { T[n].children[i].textContent = v; if (y) T[n].children[i].style.background = '#C9F2C2'; }); n++; ton(440 + n * 60); if (y) { P.querySelector('.cbj').remove(); papar(H('Pada tahun 2024')); siap('0.8 × 3 = 2.4. Tepat!'); } else cakap(`Cubaan ${n}: ${a} × 3 = ${bul(3 * a)}. Belum sama.`); });
} },
sPasu: { tj: 'Dua Pasu Antik', sp: '4.4.1', hlm: 170, c: 'Jumlah usia 318 tahun. Pasu biru?', m() { tukarKira({ g: `<div class="baris">${brg(G.pasu(.42, '#3C6FD0'), '?')}${brg(G.pasu(.42, '#2FA79B'), '1.15 abad')}</div>`, a: `${KT} + 1.15 abad = 318 tahun`, T: [tukarD(1.15, AT).concat('Guna tolak: 318 − 115')], k: [tolak(un('tahun'), 318, 115)], j: '203 tahun = 2 abad 3 tahun', k1: ['Titik lompat 2 tempat.', 'Bekerja ke belakang.'], c2: 'Semak: 203 + 115 = 318' }); } },
sCuba: { tj: 'Cuba Ini', sp: '4.4.1', hlm: 171, c: 'Garis maklumat penting.', m() {
  soalF([[nb(`Rendam kacang ${pr('1 2/3')} jam. Masak 50 minit. Jumlah masa?`, 38), '2 jam 30 minit', ['2 jam 10 minit', '2 jam 30 minit', '3 jam 10 minit'], '1 jam 40 minit + 50 minit'], [nb('Kempen dari 3 Februari 2020 hingga 6 Mac 2020. Berapa hari?', 38), `${hariAntara([2020, 1, 3], [2020, 2, 6])} hari`, ['31 hari', '32 hari', '33 hari'], '27 hari + 6 hari'], [nb('Usia dua bangunan: 1.13 abad dan 1.35 abad. Beza?', 38), '0.22 abad', ['0.12 abad', '0.22 abad', '0.28 abad'], '1.35 − 1.13'], [nb(`Rancangan ${pr('2 1/4')} jam termasuk iklan 20 minit. Tanpa iklan?`, 38), '1 jam 55 minit', ['1 jam 55 minit', '2 jam 5 minit', '2 jam 35 minit'], '2 jam 15 minit − 20 minit'], [nb('Sudir 19 tahun. Nelly 8.5 tahun. Beza usia?', 38), '10 tahun 6 bulan', ['10 tahun 5 bulan', '10 tahun 6 bulan', '11 tahun 5 bulan'], '19 − 8.5 = 10.5 tahun']]);
} },
sTiga: { tj: 'Segi Tiga Ajaib', sp: '4.4.1', hlm: 175, c: 'Petak = jumlah dua bulatan di tepinya.', m() {
  const bl = (x, y, t) => `<div class="bl3" style="left:${x}px;top:${y}px">${t}</div>`, pt = (x, y, u) => `<div class="pt3" style="left:${x}px;top:${y}px"><span class="lb kos">?</span>${u}</div>`;
  isiRuang(`<div class="sg3"><svg width="900" height="330" viewBox="0 0 900 330" aria-hidden="true"><path d="M450 60 150 270H750z" fill="none" stroke="${DK}" stroke-width="6"/></svg>${bl(450, 62, '0.7 abad')}${bl(150, 268, pr('1/2 abad'))}${bl(750, 268, pr('1/5 abad'))}${pt(450, 270, 'abad')}${pt(270, 160, 'dekad')}${pt(636, 160, 'tahun')}</div>`, ['90', '0.7', '12', '1.2', '9'], ['0.7', '12', '90'], () => siap('0.7 abad + 12 dekad = 1 abad 9 dekad'), ['0.5 abad + 0.2 abad', '7 dekad + 5 dekad', '70 tahun + 20 tahun']);
} },
ingat8: { tj: 'Ingat!', sp: '4.4.1', hlm: 166, c: 'Salin dalam buku.', m() { ingat(['<mark>Fahami soalan</mark> apa diberi, apa dicari?', '<mark>Fikir cara</mark> rajah, jadual, cuba jaya', '<mark>Selesaikan</mark> samakan unit dahulu', '<mark>Semak</mark> guna operasi songsang']); } }
};
const AS2 = '#FFD98A';
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Tempoh', w: '#8FD8F7', i: G.bas(.6), s: ['tLawat', 'tKal', 'tBulan', 'tLompat', 'tPromosi', 'tProjek', 'tCuba', 'ingat1'] },
  { nama: 'Tukar Unit: Pecahan', w: '#FFD98A', i: `${pr('1/2')} jam`, s: ['pJam', 'pMuka', 'pCampur', 'pHari', 'pAbad', 'pSiapa', 'pCuba', 'ingat2'] },
  { nama: 'Tukar Unit: Perpuluhan', w: '#BFE8A8', i: '4.5 jam', s: ['dJam', 'dHari', 'dSatu', 'dTahun', 'dTitik', 'dRantai', 'dCuba', 'ingat3'] },
  { nama: 'Tambah: Jam, Hari, Tahun', w: '#FFC4D6', i: 'jam +', s: ['aJalan', 'aMinit', 'aBantu', 'aLayar', 'aHari', 'aKursus', 'aCuba', 'ingat4'] },
  { nama: 'Tambah: Dekad dan Abad', w: '#E3CCFF', i: 'abad +', s: ['bSultan', 'bCikgu', 'bAlice', 'bDekad', 'bAbad', 'bMenara', 'bCuba', 'ingat5'] },
  { nama: 'Tolak: Jam, Hari, Tahun', w: '#A9E4E8', i: 'jam −', s: ['cPoster', 'cDivani', 'cKem', 'cJam', 'cHari', 'cTahun', 'cCuba', 'ingat6'] },
  { nama: 'Tolak: Dekad dan Abad', w: '#BFD9FF', i: 'abad −', s: ['eJiran', 'eDekad', 'eKereta', 'eAbad', 'eTempat', 'eSilap', 'eCuba', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFD3B8', i: '?', s: ['sPes', 'sZaidi', 'sTeh', 'sCubaJaya', 'sPasu', 'sCuba', 'sTiga', 'ingat8'] }
];
mulaNota();
