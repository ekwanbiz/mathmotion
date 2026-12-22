'use strict';
/* Tahun 4 · Bab 5: Ukuran dan Sukatan. Buku teks hlm 171–198.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 4 · Bab 5', tajuk: 'Ukuran dan Sukatan' };
/* ==================== BENTUK LAZIM ====================
   Blok ini sama dalam t3-wang, t3-ukuran dan t4-wang. Semua digit, simpanan dan kumpul semula dikira di sini, bukan ditaip.
   U: { u: [unit besar, unit kecil], r: nilai 1 unit besar dalam unit kecil, w: bilangan digit unit kecil, rm: 1 jika wang }
   Nilai sentiasa dalam unit terkecil. Setiap kerja memulangkan { svg, S: [{ d: digit jawapan, n: kata Tapi }] , hasil }. */
const MR = '#C4006E', DK = '#23304A';
const teks = (x, y, t, z = 40, w = DK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="${w}" text-anchor="${a}">${t}</text>`;
const grs = (x1, y1, x2, y2, w = DK, t = 4) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${w}" stroke-width="${t}" stroke-linecap="round" fill="none"/>`;
const C = 36, BR = 50, pj = n => String(n).length;
const lebar = u => [...u].reduce((a, c) => a + (c === 'm' ? 27 : 17), 0); // lebar tulisan unit
function petak(U, n1, n2, kiri = 44) {
  let x = kiri + (U.rm ? 62 : 0); const u = U.u || [], g = [{ x, n: n1 }]; g.ux = [];
  x += n1 * C; if (u[0]) { g.ux[0] = x + 5; x += 14 + lebar(u[0]); }
  if (U.r) { if (U.rm) { g.dot = x + 7; x += 14; } else x += 14; g.push({ x, n: n2 }); x += n2 * C; if (u[1]) { g.ux[1] = x + 5; x += 14 + lebar(u[1]); } }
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
    let at = A[k]; const bw = B[k], g1 = kum(k, at), mula = [], utuh = U.r && !U.rm && U.r < 1000 && !U.d; // unit masa sahaja: tolak nombor penuh dalam setiap lajur
    if (k === 0 && hutang && utuh) { const b = String(at - 1).split('').reverse(); g1.D.forEach((x, p) => { g1.ganti(p, +(b[p] || 0), hutang); if (b[p] === undefined) hutang.at(-1).t = ''; }); at -= 1; }
    else if (k === 0 && hutang) String(at - 1).padStart(pj(at), '0').split('').reverse().map(Number).forEach((x, p) => { if (g1.D[p] !== x) { g1.ganti(p, x, hutang); if (!x && p && at - 1 < 10 ** p) hutang.at(-1).t = ''; } }), at -= 1;
    let blok = utuh;
    if (k === 1 && at < bw) { // pinjam satu unit besar
      hutang = []; const N = at + U.r; blok = U.r !== 1000;
      if (U.rm) { while (g1.D.length < 2) { g1.D.push(0); g1.lap.push(0); } if (U.rm && !at) { g1.lap[1] = g1.lap[0] = 1; maks = Math.max(maks, 1); mula.push({ k, p: .5, l: 1, t: 100, c: 1, dua: 1 }); } else { g1.ganti(1, Math.floor(N / 10), mula); if (g1.D[0] !== N % 10) g1.ganti(0, N % 10, mula); } }
      else (U.r === 1000 ? [N % 10, Math.floor(N / 10) % 10, Math.floor(N / 100)] : String(N).split('').reverse().map(Number)).forEach((x, p) => { if (U.r === 1000 && g1.D[p] === x) return; if (g1.D[p] === undefined) { g1.D[p] = 0; g1.lap[p] = 0; } g1.ganti(p, x, mula); });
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
/* ---------- aktiviti: padan kiri dengan kanan ---------- */
function padan(N) {
  let a = null, j = 0;
  papar(`<div class="pdn">${N.map(([n], i) => `<button type="button" class="kad kata a" data-n="${i}">${n}</button>`).join('')}</div>`); papar(`<div class="pdn">${kocok(N.map((x, i) => [x[1], i])).map(([w, i]) => `<button type="button" class="kad kata b" data-n="${i}">${w}</button>`).join('')}</div>`);
  klik('.a', b => { P.querySelectorAll('.a').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); });
  klik('.b', b => { if (!a) return cakap('Pilih kad atas dahulu.'); if (a.dataset.n !== b.dataset.n) { goyang(b); return silap(N[+a.dataset.n][2]); } [a, b].forEach(x => { x.classList.remove('pilih'); x.classList.add('ok'); x.disabled = true; }); a.innerHTML += `<br><span style="color:#B0123F">= ${b.textContent}</span>`; b.style.visibility = 'hidden'; a = null; if (++j === N.length) { P.lastElementChild.remove(); siap(); } else betul(); });
}
const G = {
  rumah: s => gb(110, 90, '<path d="M55 6 6 44h98z" fill="#F0702A"/><path d="M18 44h74v42H18z" fill="#FFE9B8"/><path d="M46 58h18v28H46z" fill="#8A5A2B"/><path d="M26 54h12v12H26zM72 54h12v12H72z" fill="#3C8DDB"/>', s),
  ulat: s => gb(130, 80, '<g fill="#7ED36B" stroke="#1F7A3A" stroke-width="3"><circle cx="24" cy="50" r="17"/><circle cx="48" cy="44" r="17"/><circle cx="72" cy="50" r="17"/><circle cx="98" cy="42" r="21"/></g><circle cx="92" cy="38" r="3.4" fill="#23304A"/><circle cx="107" cy="38" r="3.4" fill="#23304A"/><path d="M92 50q8 6 15 0" stroke="#23304A" stroke-width="3" fill="none"/><path d="M90 22 82 6M106 22l8-16" stroke="#E0303F" stroke-width="4" stroke-linecap="round"/>', s),
  buih: s => gb(120, 80, '<circle cx="28" cy="28" r="20" fill="#D8F2FF" stroke="#E0485A" stroke-width="7"/><path d="M42 42 66 74" stroke="#E0485A" stroke-width="8" stroke-linecap="round"/><g fill="#D8F2FF" stroke="#7FB8DA" stroke-width="3"><circle cx="70" cy="22" r="13"/><circle cx="96" cy="38" r="16"/><circle cx="88" cy="8" r="6"/></g>', s),
  // badan ikan tepat 110 unit lebar supaya dua ikan ikut skala
  ikan: s => gb(110, 54, '<path d="M0 6l30 16v10L0 48q10-21 0-42z" fill="#F0702A"/><path d="M22 27Q46 0 80 6q24 6 30 21-6 15-30 21-34 6-58-21z" fill="#F58A1F"/><path d="M56 8Q66-2 80 6zM60 46q8 8 18 2z" fill="#E0502A"/><circle cx="94" cy="22" r="4" fill="#23304A"/><path d="M80 16q-6 11 0 22" stroke="#C9501A" stroke-width="3" fill="none"/>', s),
  bingkai: s => gb(110, 110, '<rect x="7" y="7" width="96" height="96" fill="#BFE6FA" stroke="#8A5A2B" stroke-width="13"/><path d="M14 96 44 52l22 26 14-14 16 32z" fill="#3FA84A"/><circle cx="76" cy="34" r="10" fill="#FFC21A"/>', s),
  sekolah: s => gb(150, 90, '<path d="M8 40h134v46H8z" fill="#FFE9B8"/><path d="M52 24h46v62H52z" fill="#FFF6E3"/><path d="M46 24 75 6l29 18zM4 40h44v-8H4zM102 40h44v-8h-44z" fill="#D9532A"/><path d="M66 60h18v26H66z" fill="#8A5A2B"/><path d="M16 50h12v14H16zM34 50h12v14H34zM106 50h12v14h-12zM124 50h12v14h-12z" fill="#3C8DDB"/>', s),
  tepung: (s, w) => gb(90, 110, `<path d="M14 14h62l6 90H8z" fill="#fff" stroke="#8895AE" stroke-width="4"/><path d="M14 14h62v16H14z" fill="${w}"/><path d="M45 50v36M45 60q-14-2-14-14 14 0 14 14zM45 74q14-2 14-14-14 0-14 14z" stroke="#C98A00" stroke-width="3" fill="#FFD23F"/>`, s),
  cat: s => gb(110, 100, '<path d="M14 24h82l-6 70H20z" fill="#fff" stroke="#8895AE" stroke-width="4"/><path d="M8 12h94v16H8z" fill="#D1457A"/><path d="M18 48q38 22 75 0l-3 34q-34 14-69 0z" fill="#3C8DDB"/><path d="M12 26Q55-22 98 26" fill="none" stroke="#5B6680" stroke-width="3"/>', s),
  botol: s => gb(60, 100, '<path d="M21 4h18v12H21z" fill="#1668B8"/><path d="M21 16h18q0 12 9 18v56q0 6-6 6H18q-6 0-6-6V34q9-6 9-18z" fill="#CFEFFF" stroke="#7FB8DA" stroke-width="3"/><path d="M12 48h36v22H12z" fill="#3C8DDB"/>', s),
  jus: s => gb(70, 100, '<path d="M8 26h54v68H8z" fill="#FFC21A"/><path d="M8 26 18 6h34l10 20z" fill="#F0902A"/><circle cx="35" cy="56" r="17" fill="#F58A1F"/><path d="M35 39v34M18 56h34" stroke="#fff" stroke-width="3"/>', s),
  balang: (s, w) => gb(70, 100, `<path d="M14 40h42v48q0 8-8 8H22q-8 0-8-8z" fill="${w}"/><path d="M16 18h38v10l4 8v52q0 8-8 8H20q-8 0-8-8V36l4-8z" fill="none" stroke="#5B8FB0" stroke-width="5"/><path d="M14 6h42v12H14z" fill="#8A5A2B"/>`, s),
  litar: s => gb(150, 130, '<path d="M30 100V40H60M90 40h32v60H94M56 100H30" stroke="#23304A" stroke-width="5" fill="none"/><circle cx="75" cy="30" r="22" fill="#FFE27A" stroke="#C97A00" stroke-width="4"/><path d="M64 48h22v14H64z" fill="#8895AE"/><rect x="54" y="86" width="42" height="28" rx="4" fill="#3FA84A"/><path d="M96 94h7v12h-7z" fill="#5B6680"/>', s),
};
/* ---------- unit ---------- */
const CM = { u: ['cm', 'mm'], r: 10, w: 2, d: 1 }, KM = { u: ['km', 'm'], r: 1000, w: 3 }, KG = { u: ['kg', 'g'], r: 1000, w: 3 }, LM = { u: ['ℓ', 'mℓ'], r: 1000, w: 3 };
const un = u => ({ u: [u] }), cm = (a, b = 0) => a * 10 + b, rb = (a, b = 0) => a * 1000 + b, n1 = nilai1;
const tip = (a, b, n) => `<svg class="gb" width="330" height="160" viewBox="-15 0 360 170" role="img" aria-label="${a} ke ${b} darab ${n}, ${b} ke ${a} bahagi ${n}"><rect x="-12" y="3" width="354" height="164" rx="24" fill="#fff"/>${teks(60, 95, a, 36)}${teks(270, 95, b, 36)}<path d="M84 66Q165 18 246 66M246 104Q165 152 84 104" fill="none" stroke="#1668B8" stroke-width="5"/><path d="M252 66l-17-3 9-13zM78 104l17 3-9 13z" fill="#1668B8"/>${teks(165, 32, '× ' + n, 32, MR)}${teks(165, 160, '÷ ' + n, 32, MR)}</svg>`;
/* ---------- pembaris mm: setiap garis kecil 1 mm. a hingga b, p piksel setiap mm ---------- */
function pembaris(a, b, p, atas = '', H = 110, cmx = 0) {
  const X = v => 30 + (v - a) * p, W = X(b) + 30; let g = '';
  for (let v = a; v <= b; v++) { const t = v % 10 === 0 ? 34 : v % 5 === 0 ? 24 : 14; g += `M${X(v).toFixed(1)} ${H}v${t}`; }
  return `<svg class="gb" width="${W}" height="${H + 82}" viewBox="0 0 ${W} ${H + 82}" role="img" aria-label="Pembaris milimeter"><rect x="4" y="${H}" width="${W - 8}" height="78" rx="8" fill="#FFF3B0" stroke="${DK}" stroke-width="3"/><path d="${g}" stroke="${DK}" stroke-width="2"/>${Array.from({ length: (b - a) / 10 + 1 }, (_, i) => teks(X(a + i * 10), H + 64, cmx ? (a + i * 10) / 10 : a + i * 10, b - a > 100 ? 25 : 28)).join('')}${typeof atas === 'function' ? atas(X, H) : atas}</svg>`;
}
const had = (X, H, a, b) => `<path d="M${X(a)} 8V${H + 34}M${X(b)} 8V${H + 34}" stroke="#E0303F" stroke-width="3" stroke-dasharray="7 5"/>`;
// objek dilukis tepat dari a hingga b mm
const OB = {
  sumbu: (X, H, a, b) => `<path d="M${X(a)} ${H - 26}H${X(b)}" stroke="#3FA84A" stroke-width="20"/><path d="M${X(a)} ${H - 26}H${X(b)}" stroke="#1F7A3A" stroke-width="3" stroke-dasharray="9 7"/>`,
  sepit: (X, H, a, b) => `<path d="M${X(a)} ${H - 58}q0-22 24-16L${X(b)} ${H - 22}v14L${X(a) + 40} ${H - 26}q-40-4-40-32z" fill="#23304A"/><path d="M${X(a) + 14} ${H - 52}L${X(b) - 30} ${H - 22}" stroke="#8895AE" stroke-width="4"/>`,
  klip: (X, H, a, b) => { const w = X(b) - X(a); return `<path d="M${X(a) + w * .7} ${H - 24}H${X(a) + 18}q-15 0-15-15t15-15H${X(b) - 17}q14 0 14 14 0 13-14 13H${X(a) + 40}" fill="none" stroke="#E0303F" stroke-width="6" stroke-linecap="round"/>`; },
  paku: (X, H, a, b) => `<path d="M${X(a)} ${H - 24}l22-8H${X(b) - 12}v16H${X(a) + 22}z" fill="#8895AE"/><path d="M${X(b) - 12} ${H - 44}h12v40h-12z" fill="#5B6680"/>`,
  tanda: (X, H, a, b) => `<rect x="${X(a)}" y="${H - 82}" width="${X(b) - X(a)}" height="76" rx="6" fill="#DDF3FF" stroke="#1668B8" stroke-width="6"/>${teks((X(a) + X(b)) / 2, H - 28, 'AMSYAR', 46, '#173F66')}`,
  lekit: (X, H, a, b) => `<rect x="${X(a)}" y="${H - 66}" width="${X(b) - X(a)}" height="60" fill="#5EC4B6"/>${teks((X(a) + X(b)) / 2, H - 26, 'nota lekit', 30)}`,
  tekan: (X, H, a, b) => { const w = X(b) - X(a); return `<path d="M${X(a)} ${H - 30}H${X(b) - w * .5}" stroke="#8895AE" stroke-width="6"/><path d="M${X(b) - w * .55} ${H - 46}h${w * .2}l${w * .15} 8h${w * .2}v16h${-w * .2}l${-w * .15} 8h${-w * .2}z" fill="#E0303F"/>`; }
};
const obj = (n, a, b, h = 1) => (X, H) => OB[n](X, H, a, b) + (h ? had(X, H, a, b) : '');
// garis berskala untuk jarak
const AS = '#FFD98A', BI = '#BFD9FF', HJ = '#C9F2C2';
/* ---------- pilih tiga kad supaya cukup jumlah ---------- */
function pilihTiga(X, J, unit) {
  const p = new Set(); let tamat = false;
  papar(`<div class="baris">${X.map(([n, v], i) => `<button type="button" class="kad tg3" data-i="${i}" style="width:230px;display:grid;justify-items:center;gap:6px">${G.balang(.9, ['#8FD16F', '#F0B23A', '#E58AB0', '#7FB8EC'][i])}<span style="font-size:32px">${n}</span><b style="font-size:36px">${v} ${unit}</b></button>`).join('')}</div>`); const j = papar(`<div class="hasil" style="min-width:560px">Jumlah 0 ${unit}</div>`);
  klik('.tg3', (b, i) => { if (tamat) return; if (p.has(i)) p.delete(i); else if (p.size < 3) p.add(i); else return silap('Tekan satu kad untuk buang dahulu.'); b.style.outline = p.has(i) ? '7px solid #E0303F' : ''; ton(500 + p.size * 60); const v = [...p].map(k => X[k][1]), s = v.reduce((a, c) => a + c, 0); j.textContent = v.length > 1 ? `${v.join(' + ')} = ${f(s)} ${unit}` : `Jumlah ${f(s)} ${unit}`;
    if (p.size === 3) { if (s === J) { tamat = true; siap('Kaedah cuba jaya!'); } else silap((v.reduce((a, c) => a + c % 10, 0) % 10) ? 'Jumlah digit sa mesti 10. Tukar satu.' : s > J ? 'Terlebih. Tukar satu kad.' : 'Terkurang. Tukar satu kad.'); } });
}
/* ==================== SLAID ==================== */
const A = {
/* 1 mm dan km */
mSumbu: { tj: 'Milimeter', sp: '5.1.1', hlm: 171, c: 'Lihat garis kecil. Satu garis 1 mm.', m() {
  belajar([() => papar(pembaris(0, 150, 7.4, obj('sumbu', 0, 150))), () => { papar(`<div class="baris muncul"><div class="ayt">Panjang sumbu <mark>150 mm</mark></div></div>`); cakap('Mula dari 0. Baca di hujung satu lagi.'); }, () => { papar(`<div class="baris muncul" style="gap:22px">${H('milimeter = mm')}<div class="ayt">untuk objek kecil atau pendek</div></div>`); cakap('Apa lagi objek kecil di dalam kelas?'); }]);
} },
mKm: { tj: 'Kilometer', sp: '5.1.1', hlm: 172, c: 'Lari 100 m setiap tekan.', m() {
  let n = 0; const X = i => 60 + i * 104; papar('<div class="gm"></div>'); papar('<div class="besar" style="font-size:64px"></div>'); papar('<button type="button" class="bt u" id="jl">+ 100 m</button>');
  const l = () => { P.querySelector('.gm').innerHTML = `<svg class="gb" width="1180" height="210" viewBox="0 0 1180 210" role="img" aria-label="Garis nombor 0 hingga 1 000 meter">${grs(30, 140, 1130, 140)}<path d="M60 140H${X(n)}" stroke="#E0303F" stroke-width="10"/>${Array.from({ length: 11 }, (_, i) => grs(X(i), 126, X(i), 154) + teks(X(i), 192, i === 10 ? '1 000 m' : i * 100, 28)).join('')}${n === 10 ? teks(X(10) - 60, 60, '1 km', 40, MR) : ''}<g transform="translate(${X(n) - 28} 34)">${lari}</g></svg>`; P.children[2].textContent = n === 10 ? '1 000 m = 1 km' : `${n * 100} m`; };
  const lari = '<circle cx="34" cy="12" r="11" fill="#E9B98A"/><path d="M32 24 24 54M24 54l20 14-4 24M24 54 10 72-8 74M30 32l18 12 12-8M30 32 12 40 6 54" stroke="#3C6FD0" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; l();
  $('#jl').onclick = () => { if (n === 10) return; n++; ton(420 + n * 40); l(); cakap(`${f(n * 100)} m`); if (n === 10) { $('#jl').outerHTML = H('kilometer = km, untuk jarak jauh'); siap('Dari rumah ke bandar: guna km.'); } };
} },
mPilih: { tj: 'mm atau km?', sp: '5.1.1', hlm: 197, c: 'Kecil atau jauh? Pilih bekasnya.', m() {
  const X = [['lebar penanda buku', 0], ['rumah ke perpustakaan', 1], ['panjang skru', 0], ['panjang sungai', 1], ['panjang anak kunci', 0], ['acara larian', 1], ['tebal dawai kokot', 0]], U = kocok(X.map((x, i) => i)); let j = 0;
  papar('<div class="tg1"></div>'); papar(`<div class="baris" style="gap:24px;align-items:stretch">${[['mm', '#C9F2C2'], ['km', '#BFD9FF']].map(([n, w], i) => `<button type="button" class="bkl" data-i="${i}" style="--w:${w}"><b>${n}</b><span></span></button>`).join('')}</div>`);
  const l = () => { P.querySelector('.tg1').innerHTML = `<div class="kad muncul" data-a="${X[U[j]][1]}" style="font-size:40px">${X[U[j]][0]}</div>`; }; l();
  klik('.bkl', (b, i) => { if (j >= X.length) return; const x = X[U[j]]; if (x[1] !== i) { goyang(b); return silap(i ? 'Itu kecil. Guna mm.' : 'Itu jauh. Guna km.'); } b.querySelector('span').insertAdjacentHTML('beforeend', `<i class="muncul">${x[0]}</i>`); if (++j === X.length) { P.querySelector('.tg1').remove(); siap(); } else { betul(); l(); } });
} },
mUkur: { tj: 'Ukur Objek', sp: '5.1.4', hlm: 173, c: 'Gerakkan garis merah ke hujung objek.', m() {
  const Q = [['sepit', 50, 'sepit rambut'], ['klip', 17, 'klip kertas'], ['tanda', 70, 'tanda nama']]; let q = 0, v = 0, k = false; const ini = kini;
  papar('<div class="gm"></div>'); papar(`<div class="baris"><button type="button" class="bt" data-t="-1" style="min-width:130px">− 1 mm</button><div class="besar" style="font-size:62px;min-width:260px"></div><button type="button" class="bt" data-t="1" style="min-width:130px">+ 1 mm</button><button type="button" class="bt" data-t="10" style="min-width:140px">+ 10 mm</button><button type="button" class="bt u" id="smk">Semak</button></div>`);
  const l = () => { P.querySelector('.gm').innerHTML = pembaris(0, 80, 13, (X, H) => OB[Q[q][0]](X, H, 0, Q[q][1]) + `<path d="M${X(v)} 6V${H + 40}" stroke="#E0303F" stroke-width="5"/><path d="M${X(v) - 11} 4h22l-11 16z" fill="#E0303F"/>`); P.querySelector('.besar').textContent = `${v} mm`; }; l();
  klik('[data-t]', b => { if (k) return; const x = v + +b.dataset.t; if (x < 0 || x > 80) return goyang(b); v = x; ton(400 + v * 6); l(); });
  $('#smk').onclick = () => { if (k) return; if (v !== Q[q][1]) { goyang($('#smk')); return silap(v > Q[q][1] ? 'Terlebih sedikit.' : 'Belum sampai hujung.'); } k = true; if (++q === 3) { q--; siap('Tanda nama 70 mm.'); } else { betul(`Panjang ${Q[q - 1][2]} ${v} mm.`); setTimeout(() => { if (kini !== ini) return; k = false; v = 0; l(); cakap(`Sekarang ukur ${Q[q][2]}.`); }, 2000); } };
} },
mPaku: { tj: 'Akal Pintar', sp: '5.1.4', hlm: 173, c: 'Paku tidak bermula dari 0!', m() {
  belajar([() => papar(pembaris(20, 60, 22, obj('paku', 20, 50))), () => { papar('<div class="ayt muncul">dari <mark>20 mm</mark> hingga <mark>50 mm</mark></div>'); cakap('Baca kedua-dua hujung.'); }, () => { papar(H('50 mm − 20 mm = 30 mm')); cakap('Tolak: hujung akhir − hujung mula.'); }]);
} },
mCuba: { tj: 'Cuba Ini', sp: '5.1.4', hlm: 197, c: 'Lihat hujung mula dan hujung akhir.', m() {
  soal([['Panjang paku tekan?', '10 mm', ['1 mm', '10 mm', '15 mm'], 'Dari 0 hingga 10.'], ['Panjang nota lekit?', '50 mm', ['50 mm', '60 mm', '100 mm'], '100 mm − 50 mm'], ['51 kilometer ditulis', '51 km', ['51 k', '51 km', '51 mm'], 'Simbol kilometer: km'], ['48 milimeter ditulis', '48 mm', ['48 m', '48 cm', '48 mm'], 'Simbol milimeter: mm']], pembaris(0, 120, 8.6, (X, H) => obj('tekan', 0, 10)(X, H) + obj('lekit', 50, 100)(X, H), 84));
} },
ingat1: { tj: 'Ingat!', sp: '5.1.1', hlm: 172, c: 'Salin dalam buku.', m() { ingat(['<mark>mm</mark> milimeter, untuk objek kecil', '<mark>km</mark> kilometer, untuk jarak jauh', 'Ukur dari <mark>0 mm</mark>', 'Tidak mula dari 0? <mark>Tolak</mark>']); } },
/* 2 tukar unit, anggar jarak */
tCm: { tj: '1 cm = 10 mm', sp: '5.1.2', hlm: 174, c: '5 cm sama dengan berapa mm?', m() {
  const st = `<g fill="#BFE6FA"><rect x="30" y="8" width="600" height="96"/></g><path d="M30 104 150 40l70 40 90-62 120 70 80-44 120 60z" fill="#3FA84A"/><circle cx="560" cy="34" r="16" fill="#FFC21A"/>`;
  belajar([() => papar(`<div class="baris" style="gap:30px">${pembaris(0, 50, 12, st + `<path d="M30 8V138M630 8V138" stroke="#E0303F" stroke-width="3" stroke-dasharray="7 5"/>`, 104, 1)}${tip('cm', 'mm', 10)}</div>`), () => papar('<div class="ayt muncul">5 cm = 5 × 10 = <mark>50 mm</mark></div>') && cakap('Setem ini 5 cm. Sama dengan 50 mm.'), () => papar('<div class="ayt muncul">40 mm = 40 ÷ 10 = <mark>4 cm</mark></div>') && cakap('mm kepada cm: bahagi 10.'), () => { papar(H('19 cm 7 mm = 190 mm + 7 mm = 197 mm')); cakap('68 mm berapa cm dan mm?'); }]);
} },
tKm: { tj: '1 km = 1 000 m', sp: '5.1.2', hlm: 175, c: 'Satu pusingan 250 m. Tekan butang.', m() {
  let n = 0; papar(`<div class="baris" style="gap:50px"><div class="gm"></div><div style="display:grid;gap:18px;justify-items:center;width:440px"><div class="ayt pt">0 m</div>${tip('km', 'm', '1 000')}<button type="button" class="bt u" id="jl">+ 1 pusingan</button></div></div>`);
  const l = () => { P.querySelector('.gm').innerHTML = `<svg class="gb" width="560" height="340" viewBox="0 0 560 340" role="img" aria-label="Trek basikal">${[0, 1, 2, 3].map(i => `<rect x="${20 + i * 24}" y="${20 + i * 24}" width="${520 - i * 48}" height="${300 - i * 48}" rx="${150 - i * 24}" fill="none" stroke="${i < n ? ['#E0303F', '#F0902A', '#3FA84A', '#3C8DDB'][i] : '#fff'}" stroke-width="18"/>`).join('')}${teks(280, 160, `${n} pusingan`, 40)}${n ? teks(280, 210, `${n} × 250 m`, 34, MR) : ''}</svg>`; P.querySelector('.pt').textContent = n ? `${f(n * 250)} m` : '0 m'; }; l();
  $('#jl').onclick = () => { if (n === 4) return; n++; ton(440 + n * 70); l(); cakap(`${n} pusingan: ${f(n * 250)} m`); if (n === 4) { $('#jl').outerHTML = H('1 000 m = 1 km'); siap('Tukar km kepada m: darab 1 000.'); } };
} },
tPecah: { tj: 'Pecahkan Unit', sp: '5.1.3', hlm: 175, c: '6 km dahulu. Darab 1 000!', m() {
  const w = (t, c) => `<span style="color:${c}">${t}</span>`, b = '#1668B8', kk = `<div class="kpk" style="--w:#fff;width:560px;min-height:300px;justify-content:flex-start"></div>`, t = (i, h) => P.querySelectorAll('.kpk')[i].insertAdjacentHTML('beforeend', `<div class="muncul">${h}</div>`);
  belajar([() => papar(`<div class="baris" style="gap:26px;align-items:stretch">${kk + kk}</div>`) && t(0, '6 km 743 m'), () => { t(0, `= ${w('6 000 m', b)} + ${w('743 m', MR)}`); cakap('6 × 1 000 m = 6 000 m'); }, () => { t(0, H('= 6 743 m')); t(1, '40 025 m'); cakap('Sekarang m kepada km.'); }, () => { t(1, `= ${w('40 000 m', b)} + ${w('25 m', MR)}`); cakap('40 000 ÷ 1 000 = 40'); }, () => { t(1, H('= 40 km 25 m')); cakap('8 006 m ialah 8 km 6 m, bukan 80 km 6 m.'); }]);
} },
tPadan: { tj: 'Padankan', sp: '5.1.3', hlm: 175, c: 'Tekan kad atas, kemudian jawapannya.', m() { padan([['120 mm', '12 cm', 'Bahagi 10.'], ['3 cm 4 mm', '34 mm', '30 mm + 4 mm'], ['495 mm', n1(495, CM), '490 mm = 49 cm'], ['4 km 16 m', `${f(4016)} m`, '4 000 m + 16 m'], ['9 083 m', n1(9083, KM), '9 000 m = 9 km']]); } },
tAnggar: { tj: 'Anggar Jarak', sp: '5.1.5', hlm: 176, c: 'Kuantan ke Pekan 46 km. Bandingkan panjang.', m() {
  const X = v => 210 + v * 8, r = (y, n, v, w, t) => `${teks(196, y + 10, 'Kuantan', 28, DK, 'end')}${grs(X(0), y, X(v), y, w, 10)}<circle cx="${X(0)}" cy="${y}" r="10" fill="${DK}"/><circle cx="${X(v)}" cy="${y}" r="10" fill="${DK}"/>${teks(X(v) + 18, y + 10, n, 28, DK, 'start')}${t ? teks((X(v > 90 ? 46 : 0) + X(v)) / 2, y - 16, t, 28, MR) : ''}`;
  const l = k => () => { P.querySelector('.gm').innerHTML = `<svg class="gb" width="1100" height="250" viewBox="0 0 1100 250" role="img" aria-label="Perbandingan jarak">${r(50, 'Pekan', 46, '#1F7A3A', '46 km')}${k ? r(130, 'Chenor', 92, '#1668B8', k > 1 ? '46 km + 46 km' : '?') + grs(X(46), 50, X(46), 145, '#E0303F', 3) : ''}${k > 2 ? r(210, 'Beserah', 23, '#B65200', k > 3 ? '23 km' : '?') + grs(X(23), 50, X(23), 225, '#E0303F', 3) : ''}</svg>`; };
  belajar([() => { papar('<div class="gm"></div>'); l(0)(); }, () => { l(1)(); cakap('Ke Chenor: lebih kurang 2 kali.'); }, () => { l(2)(); cakap('Lebih kurang 92 km.'); }, () => { l(3)(); cakap('Ke Beserah: lebih kurang separuh.'); }, () => { l(4)(); papar(H('Chenor lebih kurang 92 km, Beserah lebih kurang 23 km')); cakap('46 ÷ 2 = 23'); }]);
} },
tCuba: { tj: 'Cuba Ini', sp: '5.1.5', hlm: 197, c: 'Bandingkan dengan 2 km.', m() {
  soal([['Rumah Mugun ke pejabat pos?', 'lebih kurang 7 km', ['lebih kurang 3 km', 'lebih kurang 7 km', 'lebih kurang 20 km'], '2 km + 2 km + 2 km + separuh lagi.'], ['26 km = ? m', '26 000 m', ['260 m', '2 600 m', '26 000 m'], '26 × 1 000'], ['504 mm = ?', n1(504, CM), ['5 cm 4 mm', '50 cm 4 mm', '54 cm'], '500 mm + 4 mm']], `<svg class="gb" width="1060" height="150" viewBox="0 0 1060 150" role="img" aria-label="Rumah Jenny ke pejabat pos 2 km, kemudian ke rumah Mugun">${grs(100, 60, 290, 60, '#E0303F', 9)}${grs(290, 60, 955, 60, '#1668B8', 9)}${[[100, 'Rumah Jenny'], [290, 'Pejabat pos'], [955, 'Rumah Mugun']].map(([x, t]) => `<circle cx="${x}" cy="60" r="13" fill="${DK}"/>${teks(x, 112, t, 27)}`).join('')}${teks(190, 36, '2 km', 32, MR)}${teks(640, 36, '?', 36, '#1668B8')}</svg>`);
} },
ingat2: { tj: 'Ingat!', sp: '5.1.2', hlm: 174, c: 'Salin dalam buku.', m() { ingat(['<span><mark>1 cm</mark> = 10 mm</span> <span><mark>1 km</mark> = 1 000 m</span>', 'Unit besar ke kecil: <mark>darab</mark>', 'Unit kecil ke besar: <mark>bahagi</mark>', '<mark>Anggar jarak</mark> bandingkan dengan jarak diketahui']); } },
/* 3 tambah dan tolak panjang */
aWayar: { tj: 'Jumlah Panjang Wayar', sp: '5.1.6', hlm: 177, c: 'mm cukup 10? Tukar jadi 1 cm.', m() { kira({ g: `<div class="baris">${brg(G.ulat(1), '66 cm 5 mm')}${brg(G.buih(1), '36 cm 8 mm')}</div>`, a: S2(`66 cm 5 mm + 36 cm 8 mm`), k: [tambah(CM, cm(66, 5), cm(36, 8))], j: '103 cm 3 mm = 1 033 mm', c2: '103 cm = 1 030 mm. Tambah 3 mm lagi.' }); } },
aTiga: { tj: 'Tambah Tiga Ukuran', sp: '5.1.6', hlm: 177, c: '57 cm = 57 cm 0 mm', m() { kira({ a: '14 cm 9 mm + 57 cm<br>+ 16 cm 8 mm', k: [tambah(CM, cm(14, 9), cm(57), cm(16, 8))], j: '88 cm 7 mm = 887 mm' }); } },
aKm: { tj: 'Kampung ke Bandar', sp: '5.1.6', hlm: 178, c: 'm cukup 1 000? Tukar jadi 1 km.', m() { kira({ g: `<svg class="gb" width="560" height="130" viewBox="0 0 560 130" role="img" aria-label="Kampung Enggor ke Manong 29 km 800 m, Manong ke Parit 19 km 600 m">${(x => grs(70, 60, x, 60, '#3C8DDB', 9) + grs(x, 60, 490, 60, '#F0702A', 9) + [[70, 'Kg. Enggor'], [x, 'Manong'], [490, 'Parit']].map(([p, t]) => `<circle cx="${p}" cy="60" r="12" fill="${DK}"/>${teks(p, 108, t, 26)}`).join('') + teks((70 + x) / 2, 34, '29 km 800 m', 26) + teks((x + 490) / 2, 34, '19 km 600 m', 26))(70 + 420 * 29.8 / 49.4)}</svg>`, a: S2('29 km 800 m + 19 km 600 m'), k: [tambah(KM, rb(29, 800), rb(19, 600))], j: '49 km 400 m' }); } },
oIkan: { tj: 'Ikan Emas Membesar', sp: '5.1.7', hlm: 179, c: 'Jawapan dalam mm? Tukar dahulu.', m() { kira({ g: `<div class="baris" style="align-items:flex-end;gap:26px">${brg(G.ikan(241 / 110), '2 tahun: 24 cm 1 mm')}${brg(G.ikan(37 / 110), '1 bulan: 3 cm 7 mm')}</div>`, a: '<small>24 cm 1 mm = 241 mm</small><small>3 cm 7 mm = 37 mm</small>', k: [tolak(un('mm'), 241, 37)], j: 'Beza 204 mm' }); } },
oJambatan: { tj: 'Beza Panjang Jambatan', sp: '5.1.7', hlm: 180, c: '0 m tidak cukup. Tukar 1 km!', m() { kira({ g: `<svg class="gb" width="560" height="170" viewBox="0 0 560 170" role="img" aria-label="Jambatan 24 km dan 13 km 500 m">${[[40, 24, '#3C8DDB', '24 km'], [120, 13.5, '#F0902A', '13 km 500 m']].map(([y, v, w, t]) => { const W = v * 22.5; return `<path d="M10 ${y + 14}H${10 + W}" stroke="${w}" stroke-width="13"/><path d="M${10 + W / 3} ${y + 14}V${y - 26}M${10 + W * 2 / 3} ${y + 14}V${y - 26}M10 ${y + 10} ${10 + W / 3} ${y - 24} ${10 + W / 2} ${y + 10} ${10 + W * 2 / 3} ${y - 24} ${10 + W} ${y + 10}" stroke="${w}" stroke-width="4" fill="none"/>${teks(10 + W / 2, y + 44, t, 26)}`; }).join('')}</svg>`, a: S2('24 km − 13 km 500 m'), k: [tolak(KM, rb(24), rb(13, 500))], j: 'Beza 10 km 500 m' }); } },
oTiga: { tj: 'Tolak Dua Kali', sp: '5.1.7', hlm: 179, c: '95 mm = 9 cm 5 mm', m() { kira({ a: S2('71 cm 2 mm − 47 cm 6 mm − 95 mm'), k: [tolak(CM, cm(71, 2), cm(47, 6)), tolak(CM, cm(23, 6), 95)], j: '14 cm 1 mm' }); } },
aCuba: { tj: 'Cuba Ini', sp: '5.1.7', hlm: 180, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '15 km 650 m +<br>8 km 349 m', k: tambah(KM, rb(15, 650), rb(8, 349)), j: n1(rb(15, 650) + rb(8, 349), KM) }, { a: `<svg class="gb" width="520" height="110" viewBox="0 0 520 110" role="img" aria-label="P ke Q 8 km 250 m, P ke R 14 km" style="margin:auto">${(q => grs(30, 56, 490, 56) + [[30, 'P'], [q, 'Q'], [490, 'R']].map(([x, t]) => `<circle cx="${x}" cy="56" r="9" fill="#1668B8"/>${teks(x, 98, t, 28)}`).join('') + teks((30 + q) / 2, 40, '8 km 250 m', 25) + teks((q + 490) / 2, 40, '?', 30, MR))(30 + 460 * 8.25 / 14)}</svg>P ke R 14 km. Q ke R?`, k: tolak(KM, rb(14), rb(8, 250)), j: '5 km 750 m = 5 750 m', c: '14 km tolak 8 km 250 m.' }, { a: '18 cm 4 mm −<br>6 cm 8 mm', k: tolak(CM, cm(18, 4), cm(6, 8)), j: '11 cm 6 mm = 116 mm' }]); } },
ingat3: { tj: 'Ingat!', sp: '5.1.7', hlm: 178, c: 'Salin dalam buku.', m() { ingat(['Kira <mark>unit yang sama</mark>', '102 cm 13 mm = <mark>103 cm 3 mm</mark>', '48 km 1 400 m = <mark>49 km 400 m</mark>', '24 km = <mark>23 km 1 000 m</mark>']); } },
/* 4 darab dan bahagi panjang */
dBlok: { tj: 'Tinggi 5 Blok', sp: '5.1.8', hlm: 181, c: 'Jawapan dalam mm. Tukar dahulu!', m() { kira({ g: `<div class="baris" style="gap:20px"><svg class="gb" width="236" height="196" viewBox="0 0 270 230" role="img" aria-label="Lima blok, setiap satu 7 cm 6 mm">${[0, 1, 2, 3, 4].map(i => `<rect x="6" y="${4 + i * 44}" width="60" height="44" fill="${['#E0485A', '#FFC21A', '#3FA84A', '#3C8DDB', '#B07AE0'][i]}" stroke="${DK}" stroke-width="3"/>`).join('')}${grs(82, 182, 82, 222, '#E0303F')}${teks(92, 212, '7 cm 6 mm', 28, DK, 'start')}</svg></div>`, a: S2(`5 × 7 cm 6 mm = ${KT} mm`), t: ['<small>7 cm 6 mm = 70 mm + 6 mm = 76 mm</small>'], k: [darab(un('mm'), 76, 5)], j: '380 mm' }); } },
dCm: { tj: '7 × 14 cm 9 mm', sp: '5.1.8', hlm: 181, c: '63 mm? Tukar jadi cm!', m() { kira({ a: S2('7 × 14 cm 9 mm'), t: ['<small>60 mm = 6 cm</small>'], k: [darab(CM, cm(14, 9), 7)], j: '104 cm 3 mm' }); } },
dKm: { tj: '9 × 2 km 480 m', sp: '5.1.8', hlm: 181, c: '4 320 m? Tukar jadi km!', m() { kira({ a: S2('9 × 2 km 480 m'), t: ['<small>4 000 m = 4 km</small>'], k: [darab(KM, rb(2, 480), 9)], j: '22 km 320 m' }); } },
bBingkai: { tj: 'Bingkai Gambar', sp: '5.1.9', hlm: 182, c: '4 sisi sama panjang.', m() { kira({ g: `<div class="baris">${G.bingkai(1.3)}<span class="hrg">kayu 120 cm 8 mm</span></div>`, a: S2('120 cm 8 mm ÷ 4'), k: [bahagi(CM, cm(120, 8), 4)], j: 'Satu sisi 30 cm 2 mm' }); } },
bTujuh: { tj: '60 cm 2 mm ÷ 7', sp: '5.1.9', hlm: 182, c: 'Baki 4 cm? Tukar kepada mm.', m() { kira({ a: S2(`60 cm 2 mm ÷ 7 = ${KT} mm`), t: ['<small>4 cm = 40 mm</small>'], k: [bahagi(CM, cm(60, 2), 7)], j: '8 cm 6 mm = 86 mm' }); } },
bBentuk: { tj: 'Panjang Satu Sisi', sp: '5.1.9', hlm: 183, c: 'Kira bilangan sisi. Kemudian bahagi.', m() {
  const pg = (n, w, t) => { const R = 90, p = Array.from({ length: n }, (_, i) => { const a = (i + .5) / n * 2 * Math.PI + Math.PI / 2; return [130 + R * Math.cos(a), 106 + R * Math.sin(a)].map(x => x.toFixed(1)).join(','); }).join(' '); return `<svg class="gb" width="330" height="310" viewBox="0 0 260 244" role="img" aria-label="Bentuk ${n} sisi sama"><polygon points="${p}" fill="${w}" stroke="#8A5A2B" stroke-width="9" stroke-linejoin="round"/>${teks(130, 234, 'dawai ' + t, 24)}</svg>`; }, q = (n, v, p, w) => [`${v} ÷ ? = satu sisi`, 0, p, w];
  soalSisi('', [['Satu sisi segi tiga sama sisi?', n1(864 / 3, CM), ['14 cm 4 mm', '21 cm 6 mm', '28 cm 8 mm'], 'Segi tiga ada 3 sisi.', pg(3, '#F7A6A6', '86 cm 4 mm')], ['Satu sisi heksagon sekata?', n1(732 / 6, CM), ['12 cm 2 mm', '14 cm 6 mm', '18 cm 3 mm'], 'Heksagon ada 6 sisi.', pg(6, '#8FDCD3', '73 cm 2 mm')], ['Satu sisi oktagon sekata?', n1(1208 / 8, CM), ['15 cm 1 mm', '20 cm 1 mm', '30 cm 2 mm'], 'Oktagon ada 8 sisi.', pg(8, '#FFE27A', '120 cm 8 mm')]]);
} },
dCuba: { tj: 'Cuba Ini', sp: '5.1.8', hlm: 181, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: `<div class="baris">${G.rumah(.9)}<span>2 km 940 m</span>${G.sekolah(.8)}</div>Pergi dan balik?`, k: darab(KM, rb(2, 940), 2), j: '5 km 880 m' }, { a: '6 × 4 cm 7 mm', k: darab(CM, cm(4, 7), 6), j: '28 cm 2 mm' }, { a: '7 km 280 m ÷ 4', k: bahagi(KM, rb(7, 280), 4), j: '1 km 820 m', c: 'Isi dari kiri.' }]); } },
ingat4: { tj: 'Ingat!', sp: '5.1.8', hlm: 183, c: 'Salin dalam buku.', m() { ingat(['Darab <mark>unit kecil</mark> dahulu', '98 cm 63 mm = <mark>104 cm 3 mm</mark>', 'Bahagi <mark>unit besar</mark> dahulu', '<span>Baki 4 cm = <mark>40 mm</mark></span> <span>Baki 2 km = <mark>2 000 m</mark></span>']); } },
/* 5 jisim */
jTepung: { tj: 'Tepung untuk Biskut', sp: '5.2.1', hlm: 184, c: '5 kg = 5 000 g', m() { kira({ g: `<div class="baris">${brg(G.tepung(.85, '#3C8DDB'), 'gandum 4 kg')}${brg(G.tepung(.65, '#3FA84A'), 'beras 1 kg')}<span class="hrg" style="background:#FFC4D6">asingkan 130 g</span></div>`, a: S2(`4 kg + 1 kg − 130 g = ${KT} g`), k: [tambah(un('kg'), 4, 1), tolak(un('g'), 5000, 130)], j: '4 870 g' }); } },
jDua: { tj: 'Tambah, Kemudian Tolak', sp: '5.2.1', hlm: 185, c: '18 kg 690 g = 18 690 g', m() { kira({ a: S2(`12 kg 740 g + 5 kg 950 g − 3 885 g = ${KT} g`), k: [tambah(KG, rb(12, 740), rb(5, 950)), tolak(un('g'), 18690, 3885)], j: '14 805 g' }); } },
jTolak: { tj: 'Tolak, Kemudian Tambah', sp: '5.2.1', hlm: 184, c: '20 g tidak cukup. Tukar 1 kg!', m() { kira({ a: S2('8 kg 20 g − 630 g + 4 kg'), k: [tolak(KG, rb(8, 20), 630), tambah(KG, rb(7, 390), rb(4))], j: '11 kg 390 g', c2: 'Tambah 4 kg dahulu pun sama: 11 kg 390 g.' }); } },
jBeras: { tj: 'Bungkus Semula Beras', sp: '5.2.2', hlm: 186, c: '2 peket 10 kg jadi 8 peket kecil.', m() { kira({ g: `<div class="baris">${brg(G.tepung(.9, '#3FA84A'), '10 kg')}${brg(G.tepung(.9, '#3FA84A'), '10 kg')}</div>`, a: S2(`2 × 10 kg ÷ 8 = ${KT} g`), sisi: 1, asing: 1, lbl: ['2 × 10 000 g', '20 000 g ÷ 8'], k: [darab(un('g'), 10000, 2), bahagi(un('g'), 20000, 8)], j: 'Sepeket 2 500 g', maks: 370 }); } },
jPangkas: { tj: '9 × 1 600 g ÷ 4', sp: '5.2.2', hlm: 186, c: 'Bahagi dahulu lebih mudah: 1 600 ÷ 4.', m() {
  belajar([() => papar(`<div class="baris" style="gap:30px"><div class="pk c1"><b class="cr">Cara 1</b></div><div class="pk c2" style="width:460px;min-height:300px;display:grid;justify-items:center;align-content:space-evenly"><b class="cr">Cara 2</b>${pangkasU('9 × 1 600 g', 4, 400)}</div></div>`) && (() => { const c = P.querySelector('.c1'), a = darab(un('g'), 1600, 9), b = bahagi(un('g'), 14400, 4); c.insertAdjacentHTML('beforeend', `<div class="baris" style="align-items:flex-start">${a.svg}${b.svg}</div>`); const [x, y] = c.querySelectorAll('.lz'); x.style.height = '230px'; y.style.height = '330px'; x.style.width = y.style.width = 'auto'; })(),
    () => { dedah(P.querySelectorAll('.lz')[0], 99); cakap('9 × 1 600 g = 14 400 g'); }, () => { dedah(P.querySelectorAll('.lz')[1], 99); cakap('14 400 g ÷ 4 = 3 600 g'); }, () => { P.querySelector('.pgk').classList.remove('tutupL'); cakap('1 600 ÷ 4 = 400'); }, () => { P.querySelector('.c2').insertAdjacentHTML('beforeend', '<div class="muncul" style="font-size:38px;font-weight:900">9 × 400 g = 3 600 g</div>'); }, () => { P.querySelector('.c2').insertAdjacentHTML('beforeend', H('= 3 kg 600 g')); cakap('Dua cara, jawapan sama!'); }]);
} },
jSiapa: { tj: 'Siapa Betul?', sp: '5.2.2', hlm: 187, c: '7 kg 14 g × 3 ÷ 9. Pilih cara betul.', m() {
  papar(`<div class="baris" style="align-items:stretch;gap:30px">${[['Cara Jun', ['7 kg 14 g = 7 140 g', '7 140 g × 3 = 21 420 g', '21 420 g ÷ 9 = 2 380 g'], '#BFD9FF'], ['Cara Siti', ['7 kg 14 g = 7 014 g', '7 014 g × 3 = 21 042 g', '21 042 g ÷ 9 = 2 338 g'], '#FFC4D6']].map(([n, t, w], i) => `<button type="button" class="kad duel" data-i="${i}"><b class="cr" style="background:${w};font-size:32px">${n}</b>${t.map(x => `<span>${x}</span>`).join('')}</button>`).join('')}</div>`);
  let t = false; klik('.duel', (b, i) => { if (t) return; if (!i) { goyang(b); return silap('7 000 g + 14 g = ?'); } t = true; b.classList.add('ok'); papar(H('7 kg 14 g = 7 000 g + 14 g = 7 014 g')); siap('Hati-hati apabila menukar unit!'); });
} },
jCuba: { tj: 'Cuba Ini', sp: '5.2.2', hlm: 187, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([['23 kg + 18 kg − 6 940 g', `${f(41000 - 6940)} g`, ['34 060 g', '34 940 g', '35 060 g'], '41 kg = 41 000 g'], ['18 kg 30 g ÷ 5 × 6', n1(18030 / 5 * 6, KG), ['3 kg 606 g', '21 kg 636 g', '21 kg 696 g'], '18 kg 30 g ÷ 5 = 3 kg 606 g'], ['931 g ÷ 7 × 9', `${f(931 / 7 * 9)} g`, ['1 197 g', '1 297 g', '8 379 g'], '931 ÷ 7 = 133'], ['9 kg 630 g ÷ 3 × 4', n1(9630 / 3 * 4, KG), ['12 kg 84 g', '12 kg 840 g', '13 kg 210 g'], '9 kg 630 g ÷ 3 = 3 kg 210 g']]);
} },
ingat5: { tj: 'Ingat!', sp: '5.2.2', hlm: 187, c: 'Salin dalam buku.', m() { ingat(['<mark>1 kg = 1 000 g</mark>', '<span>7 kg 14 g = <mark>7 014 g</mark></span> bukan 7 140 g', 'Kira <mark>dari kiri ke kanan</mark>', 'Jawapan ikut <mark>unit yang diminta</mark>']); } },
/* 6 isi padu cecair */
cCat: { tj: 'Campuran Cat', sp: '5.3.1', hlm: 188, c: '5 ℓ 450 mℓ = 5 450 mℓ', m() { kira({ g: `<div class="baris">${brg(G.cat(1), 'cat 5 ℓ')}${brg(G.botol(.9), 'air 450 mℓ')}</div>`, a: S2(`5 ℓ + 450 mℓ − 500 mℓ = ${KT} mℓ`), k: [tolak(un('mℓ'), 5450, 500)], j: 'Baki 4 950 mℓ' }); } },
cTiga: { tj: 'Tambah, Kemudian Tolak', sp: '5.3.1', hlm: 188, c: '11 700 mℓ = 11 ℓ 700 mℓ', m() { kira({ a: S2('8 ℓ 320 mℓ + 4 ℓ 905 mℓ − 11 700 mℓ'), k: [tambah(LM, rb(8, 320), rb(4, 905)), tolak(LM, rb(13, 225), rb(11, 700))], j: '1 ℓ 525 mℓ' }); } },
cAkal: { tj: 'Cari Nilai R', sp: '5.3.1', hlm: 189, c: 'Tukar semua kepada mℓ.', m() { kira({ a: S2(`3 ℓ 5 mℓ + 7 ℓ − <mark>R</mark> mℓ = 9 006 mℓ`), k: [tambah(un('mℓ'), 3005, 7000), tolak(un('mℓ'), 10005, 9006)], j: 'R = 999' }); } },
cJus: { tj: 'Tuang Jus', sp: '5.3.2', hlm: 190, c: '3 kotak jus, 8 gelas sama banyak.', m() {
  let n = 0; const k = bahagi(un('mℓ'), 3000, 8);
  papar(`<div class="kr"><div class="kk" style="max-width:700px"><div class="baris">${G.jus(.9).repeat(3)}<span class="ayt">3 × 1 ℓ = 3 000 mℓ</span></div><div class="gls"></div><button type="button" class="bt u" id="tg">Tuang</button><div class="jw"></div></div><div class="pks"><div class="pk">${k.svg}</div></div></div>`); const z = P.querySelector('.lz'); z.style.height = '380px'; z.style.width = 'auto';
  const l = () => { P.querySelector('.gls').innerHTML = Array.from({ length: 8 }, (_, i) => gb(62, 90, `${i < n ? '<path d="M12 40h38l-4 46H16z" fill="#F0902A"/>' : ''}<path d="M7 6h48l-7 80H14z" fill="none" stroke="#5B8FB0" stroke-width="5"/>`)).join(''); }; l();
  $('#tg').onclick = () => { if (n === 8) return; n++; ton(420 + n * 50); l(); if (n <= 3) { dedah(z, n); cakap(k.S[n - 1].n); } else cakap(`Gelas ${n}: 375 mℓ`); if (n === 8) { $('#tg').remove(); P.querySelector('.jw').innerHTML = H('Setiap gelas 375 mℓ'); siap('Semak: 8 × 375 mℓ = 3 000 mℓ'); } };
} },
cBahagi: { tj: '18 ℓ ÷ 4 × 7', sp: '5.3.2', hlm: 190, c: '18 ℓ = 18 000 mℓ', m() { kira({ a: S2('18 ℓ ÷ 4 × 7'), sisi: 1, k: [bahagi(un('mℓ'), 18000, 4), darab(un('mℓ'), 4500, 7)], j: '31 500 mℓ', maks: 400 }); } },
cSalah: { tj: 'Siapa Betul?', sp: '5.3.2', hlm: 191, c: '56 ℓ 20 mℓ ÷ 5. Pilih cara betul.', m() {
  papar(`<div class="baris" style="align-items:stretch;gap:30px">${[['Cara Gan', ['56 ℓ ÷ 5 = 11 ℓ, baki 1 ℓ', 'baki 1 ℓ jadi 120 mℓ', '120 mℓ ÷ 5 = 24 mℓ', '11 ℓ 24 mℓ'], '#BFD9FF'], ['Cara Lina', ['56 ℓ ÷ 5 = 11 ℓ, baki 1 ℓ', '1 000 mℓ + 20 mℓ = 1 020 mℓ', '1 020 mℓ ÷ 5 = 204 mℓ', '11 ℓ 204 mℓ'], '#FFC4D6']].map(([n, t, w], i) => `<button type="button" class="kad duel" data-i="${i}"><b class="cr" style="background:${w};font-size:32px">${n}</b>${t.map((x, j) => `<span${j === 3 ? ' style="color:#B0123F;font-size:38px"' : ''}>${x}</span>`).join('')}</button>`).join('')}</div>`);
  let t = false; klik('.duel', (b, i) => { if (t) return; if (!i) { goyang(b); return silap('1 ℓ sama dengan berapa mℓ?'); } t = true; b.classList.add('ok'); papar(H('4 × 11 ℓ 204 mℓ = 44 ℓ 816 mℓ')); siap('Jadi 56 ℓ 20 mℓ ÷ 5 × 4 = 44 ℓ 816 mℓ.'); });
} },
cCuba: { tj: 'Cuba Ini', sp: '5.3.1', hlm: 189, c: 'Kira dahulu. Kemudian pilih.', m() {
  soal([['6 ℓ − 1 ℓ 300 mℓ + 590 mℓ', `${f(6000 - 1300 + 590)} mℓ`, ['4 110 mℓ', '5 290 mℓ', '7 890 mℓ'], 'Tolak dahulu: 4 700 mℓ'], ['4 ℓ + 83 mℓ − 765 mℓ', `${f(4083 - 765)} mℓ`, ['3 318 mℓ', '3 328 mℓ', '4 065 mℓ'], '4 083 mℓ − 765 mℓ'], ['7 × 8 ℓ 25 mℓ ÷ 3', n1(8025 * 7 / 3, LM), ['18 ℓ 725 mℓ', '19 ℓ 250 mℓ', '56 ℓ 175 mℓ'], '56 175 mℓ ÷ 3'], ['1 800 mℓ ÷ 2 × 5 = ? mℓ', `${f(1800 / 2 * 5)} mℓ`, ['450 mℓ', '4 500 mℓ', '9 000 mℓ'], '900 × 5']]);
} },
ingat6: { tj: 'Ingat!', sp: '5.3.1', hlm: 188, c: 'Salin dalam buku.', m() { ingat(['<mark>1 ℓ = 1 000 mℓ</mark>', '<span>3 ℓ 5 mℓ = <mark>3 005 mℓ</mark></span>', 'Baki 1 ℓ = <mark>1 000 mℓ</mark>', 'Tukar unit <mark>dahulu</mark> supaya mudah kira']); } },
/* 7 masalah */
sLitar: { tj: 'Tiga Jenis Litar', sp: '5.4.1', hlm: 192, c: 'Fahami soalan. Cari jumlah panjang wayar.', m() { kira({ g: `<div class="baris">${G.litar(.9)}<table class="jd"><tr><th>Litar</th><th>Wayar</th></tr><tr><td>A</td><td>28 cm 7 mm</td></tr><tr><td>B</td><td>29 cm 8 mm</td></tr><tr><td>C</td><td>32 cm 6 mm</td></tr></table></div>`, a: '<small>Fikir cara: tambah</small>', k: [tambah(CM, cm(28, 7), cm(29, 8), cm(32, 6))], j: 'Jumlah 91 cm 1 mm', c2: 'Semak: tolak 32 cm 6 mm, tolak 29 cm 8 mm.' }); } },
sHarta: { tj: 'Mencari Harta Karun', sp: '5.4.1', hlm: 192, c: 'Berapakah jarak dari B ke C?', m() { kira({ g: `<svg class="gb" width="580" height="160" viewBox="0 0 580 160" role="img" aria-label="A ke C 54 km 290 m, A ke B 36 km 775 m">${(b => grs(30, 80, 550, 80) + [[30, 'A'], [b, 'B'], [550, 'C']].map(([x, t]) => `<circle cx="${x}" cy="80" r="11" fill="#1668B8"/>${teks(x, 124, t, 30)}`).join('') + `<path d="M30 44H550M44 36 30 44l14 8M536 36l14 8-14 8" stroke="#E0303F" stroke-width="4" fill="none"/>` + teks(290, 32, '54 km 290 m', 27) + teks((30 + b) / 2, 124, '36 km 775 m', 27) + teks((b + 550) / 2, 124, '?', 34, MR))(30 + 520 * 36775 / 54290)}</svg>`, a: S2('54 km 290 m − 36 km 775 m'), k: [tolak(KM, rb(54, 290), rb(36, 775))], j: 'B ke C 17 km 515 m' }); } },
sHerba: { tj: 'Minuman Herba', sp: '5.4.1', hlm: 193, c: 'Pilih 3 larutan. Jumlah 1 430 mℓ.', m() { pilihTiga([['Larutan A', 492], ['Larutan B', 485], ['Larutan C', 482], ['Larutan D', 463]], 1430, 'mℓ'); } },
sKedai: { tj: 'Menghantar Barang', sp: '5.4.1', hlm: 194, c: 'Kotak merah: 7 kali hantar. Sekali 86 km 900 m.', m() {
  const m = new Date(2020, 3, 1).getDay();
  kira({ g: `<div class="kal"><b>April 2020</b><div>${['Aha', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'].map(h => `<i>${h}</i>`).join('')}${'<span></span>'.repeat(m)}${Array.from({ length: 30 }, (_, i) => `<span${(i + 1) % 4 || i > 27 ? '' : ' class="on"'}>${i + 1}</span>`).join('')}</div></div>`, a: '', k: [darab(KM, rb(86, 900), 7)], j: 'Jumlah 608 km 300 m', c2: 'Sehala: 86 km 900 m ÷ 2 = 43 km 450 m' });
} },
sPeta: { tj: 'Peta Jalan', sp: '5.4.1', hlm: 198, c: 'Jalan mana paling dekat? Paling jauh?', m() {
  const k = 32, T = { A: [40, 150], C: [40 + 15.097 * k, 150], B: [40 + 6.162 * k, 150 - 3.455 * k], D: [40 + 5.417 * k, 150 + 4.231 * k] }, l = (a, b, w) => grs(...T[a], ...T[b], w, 7), t = (x, y, s) => teks(x, y, s, 25);
  soalSisi(`<svg class="gb" width="600" height="330" viewBox="0 0 600 330" role="img" aria-label="Peta jalan A, B, C, D"><rect width="600" height="330" rx="24" fill="#fff"/>${l('A', 'B', '#3C8DDB')}${l('B', 'C', '#3C8DDB')}${l('A', 'C', '#3FA84A')}${l('A', 'D', '#F0702A')}${l('D', 'C', '#F0702A')}${Object.entries(T).map(([n, [x, y]]) => `<circle cx="${x}" cy="${y}" r="11" fill="${DK}"/>${teks(n === 'A' ? 18 : n === 'C' ? x + 22 : x, n === 'B' ? y - 16 : n === 'D' ? y + 38 : y - 16, n, 30, '#C9202F')}`).join('')}${t(102, 74, '7 km 65 m')}${t(420, 74, '9 km 580 m')}${t(300, 138, '15 km 97 m')}${t(78, 250, '6 km 873 m')}${t(420, 256, '10 km 564 m')}</svg>`, [['Jalan paling dekat A ke C?', '15 km 97 m', ['15 km 97 m', '16 km 645 m', '17 km 437 m'], 'Terus dari A ke C.'], ['Melalui B berapa?', n1(7065 + 9580, KM), ['15 km 97 m', '16 km 645 m', '17 km 437 m'], '7 km 65 m + 9 km 580 m'], ['Jalan paling jauh?', n1(6873 + 10564, KM), ['15 km 97 m', '16 km 645 m', '17 km 437 m'], 'Melalui D: 6 km 873 m + 10 km 564 m'], ['Pergi paling dekat, balik paling jauh?', n1(15097 + 17437, KM), ['31 km 742 m', '32 km 534 m', '34 km 82 m'], '15 km 97 m + 17 km 437 m']]);
} },
sCuba: { tj: 'Cuba Ini', sp: '5.4.1', hlm: 195, c: 'Kira dahulu. Kemudian pilih.', m() {
  const q = (t, j, p, x) => [`<span style="font-size:38px">${t}</span>`, j, p, x];
  soal([q('Reben 36 cm 3 mm, 67 cm 2 mm dan 268 mm. Jumlah panjang?', `${f(363 + 672 + 268)} mm`, ['1 035 mm', '1 303 mm', '1 403 mm'], '363 mm + 672 mm + 268 mm'), q('Lari 3 km 260 m setiap hari. Seminggu?', n1(3260 * 7, KM), ['21 km 260 m', '22 km 820 m', '23 km 820 m'], '7 × 3 km 260 m'), q('5 bola besi yang sama 8 kg. 4 bola besi?', n1(8000 / 5 * 4, KG), ['1 kg 600 g', '6 kg 400 g', '10 kg'], '8 kg ÷ 5 = 1 kg 600 g'), q('Kek 1 kg 472 g dipotong 8 sama besar. 3 bahagian?', `${1472 / 8 * 3} g`, ['184 g', '490 g', '552 g'], '1 472 g ÷ 8 = 184 g')]);
} },
sCuba2: { tj: 'Cuba Ini', sp: '5.4.1', hlm: 195, c: 'Lukis bar dahulu.', m() {
  soalSisi('', [['Panjang Sungai Pahang?', `${240 + 323 - 88} km`, ['328 km', '475 km', '651 km'], '240 + 323 − 88', bar([['Kelantan 240 km', 240, BI], ['lebih 323 km', 323, AS]], ['Sungai Rajang', 0, 2], [], 600, 24) + `<div style="font-size:28px;text-align:center">Sungai Pahang kurang 88 km<br>daripada Sungai Rajang</div>`], ['Jisim Maniam?', n1(150000 - 35200 - 36150, KG), ['78 kg 650 g', '79 kg 600 g', '113 kg 850 g'], 'Ong: 36 kg 150 g', bar([['Norzi 35 kg 200 g', 50, BI], ['Ong lebih 950 g', 51, AS], ['Maniam ?', 62, HJ]], ['150 kg', 0, 3], [], 660, 23)], ['Bekas Q 1 ℓ 70 mℓ. P kurang 395 mℓ. Jumlah P dan Q?', n1(1070 * 2 - 395, LM), ['675 mℓ', '1 ℓ 745 mℓ', '2 ℓ 535 mℓ'], 'P: 1 070 mℓ − 395 mℓ = 675 mℓ', bar([['P ?', 675, HJ], ['kurang 395 mℓ', 395, '#fff']], null, [], 600) + bar([['Q 1 ℓ 70 mℓ', 1070, BI]], null, [], 600)]]);
} },
ingat7: { tj: 'Ingat!', sp: '5.4.1', hlm: 192, c: 'Salin dalam buku.', m() { ingat(['<mark>Fahami soalan</mark> tulis ukuran dan unit', '<mark>Fikir cara</mark> lukis garis atau bar', '<mark>Selesaikan</mark> samakan unit dahulu', '<mark>Semak</mark> guna operasi songsang']); } }
};
function pangkasU(a, b, q) { // a mengandungi nombor yang dipangkas; q hasilnya
  return `<svg class="gb" width="330" height="160" viewBox="0 0 330 160" role="img" aria-label="${a} per ${b}">${teks(165, 74, a, 42)}${grs(20, 88, 310, 88)}${teks(165, 132, b, 42)}<g class="pgk tutupL">${teks(196, 30, q, 34, '#D62839')}${teks(204, 154, 1, 30, '#D62839')}${grs(128, 80, 262, 44, '#D62839', 3)}${grs(140, 134, 190, 102, '#D62839', 3)}</g></svg>`;
}
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Milimeter dan Kilometer', w: '#8FD8F7', i: 'mm km', s: ['mSumbu', 'mKm', 'mPilih', 'mUkur', 'mPaku', 'mCuba', 'ingat1'] },
  { nama: 'Tukar Unit dan Anggar Jarak', w: '#FFC4D6', i: '<span style="font-size:.75em">1 cm = 10 mm</span>', s: ['tCm', 'tKm', 'tPecah', 'tPadan', 'tAnggar', 'tCuba', 'ingat2'] },
  { nama: 'Tambah dan Tolak Panjang', w: '#BFD9FF', i: '+ −', s: ['aWayar', 'aTiga', 'aKm', 'oIkan', 'oJambatan', 'oTiga', 'aCuba', 'ingat3'] },
  { nama: 'Darab dan Bahagi Panjang', w: '#BFE8A8', i: '× ÷', s: ['dBlok', 'dCm', 'dKm', 'bBingkai', 'bTujuh', 'bBentuk', 'dCuba', 'ingat4'] },
  { nama: 'Operasi Bergabung Jisim', w: '#FFD98A', i: 'kg g', s: ['jTepung', 'jDua', 'jTolak', 'jBeras', 'jPangkas', 'jSiapa', 'jCuba', 'ingat5'] },
  { nama: 'Operasi Bergabung Isi Padu Cecair', w: '#A9E4E8', i: 'ℓ mℓ', s: ['cCat', 'cTiga', 'cAkal', 'cJus', 'cBahagi', 'cSalah', 'cCuba', 'ingat6'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['sLitar', 'sHarta', 'sHerba', 'sKedai', 'sPeta', 'sCuba', 'sCuba2', 'ingat7'] }
];
mulaNota();
