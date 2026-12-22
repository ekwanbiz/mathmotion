'use strict';
/* Tahun 5 · Bab 5: Ukuran dan Sukatan. Buku teks hlm 177–216.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 5 · Bab 5', tajuk: 'Ukuran dan Sukatan' };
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
    let at = A[k]; const bw = B[k], g1 = kum(k, at), mula = [], utuh = U.r && !U.rm && (U.r < 1000 || U.utuh); // jam, hari, minggu, bulan: tolak nombor penuh dalam setiap lajur, ikut buku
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
    const st = String(A[0]).padStart((U.dp || 0) + 1, '0'), n = st.length; pan(st, i => g.X(0, n - 1 - i), 1, {}); if (U.dp) { let q = n - 1 - U.dp, z = ''; const awal = n - String(v / k).length; for (; q < awal; q++) z += teks(g.X(0, n - 1 - q), Y(0), 0); S[0].s += z; T += ttk0(U, g, Y(0)); }
    if (dua) {
      const m = pj(kecil), X = i => g.X(1, m - 1 - i);
      if (baki) { const t = String(baki * U.r), xx = X(m - pj(t)); S.push({ s: t.split('').reverse().map((d, p) => teks(g.X(1, p), Y(2) - 2, d, 40, MR)).join('') + teks(xx - 30, Y(2) - 2, '+', 36, MR) + grs(xx - 40, Y(2) + 9, g.X(1, 0) + 18, Y(2) + 9, DK, 3) + String(kecil).split('').map((d, i) => teks(X(i), Y(3), d)).join(''), n: `${baki} ${U.u[0]} sama dengan ${f(baki * U.r)} ${U.u[1]}.` }); pan(String(kecil), X, 3, {}); }
      else pan(String(kecil), X, 1, {});
    }
  }
  return { ...bungkus(g, Y(bwh) + 14, T, S), hasil: v / k, semak: `Semak: ${f(k)} × ${U.dp ? `${bul(v / k / 10 ** U.dp)} ${U.u[0]}` : nilai1(v / k, U)} = ?` };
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
const kaliP = (n, d, k, u) => { const g = fpb(d, k), D = d / g, K = k / g; return `(${pr(`[${n}|${g > 1 ? ms(d, D, 1) : d}]`)} × ${g > 1 ? ms(uK(f(k)), f(K)) : uK(f(k))}) ${u}`; };
const PC = (w, n, d) => `${w || ''}${n ? pr(`${n}/${d}`) : ''}`;
// tukarP(bulat, n, d, U): cara pecahan tak wajar; belah = 1: cara asingkan nombor bulat; campur = 1: jawapan dua unit
function tukarP(w, n, d, U, cara) {
  const [b, s] = U.u, k = U.r, N = w * d + n, j = N * k / d;
  if (cara === 'belah') return [`${PC(w, n, d)} ${uA(b)} = (${w} × ${uK(f(k))}) ${s} + ${kaliP(n, d, k, s)}`, `= ${f(w * k)} ${s} + ${n * k / d} ${s}`, `= ${f(j)} ${s}`];
  if (cara === 'campur') return [`${PC(w, n, d)} ${b} = ${w} ${b} + ${pr(`${n}/${d}`)} ${uA(b)}`, `= ${w} ${b} + ${kaliP(n, d, k, s)}`, `= ${w} ${b} ${n * k / d} ${s}`];
  return [`${PC(w, n, d)} ${uA(b)} = ${kaliP(N, d, k, s)}`, `= ${f(j)} ${s}`];
}
const bul = x => +x.toFixed(6);
function tukarD(x, U, cara) {
  const [b, s] = U.u, k = U.r, w = Math.floor(x), e = bul(x - w);
  if (cara === 'campur') return [`${x} ${b} = ${w} ${b} + ${e} ${uA(b)}`, `= ${w} ${b} + (${e} × ${uK(f(k))}) ${s}`, `= ${w} ${b} ${bul(e * k)} ${s}`];
  return [`${x} ${uA(b)} = (${x} × ${uK(f(k))}) ${s}`, `= ${f(bul(x * k))} ${s}`];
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
// unit kecil kepada unit besar
const fd = x => { const [p, q] = String(bul(x)).split('.'); return f(p) + (q ? '.' + q : ''); };
const tukarK = (v, U) => [`${fd(v)} ${uA(U.u[1])} = (${fd(v)} ÷ ${uK(f(U.r))}) ${U.u[0]}`, `= ${fd(v / U.r)} ${U.u[0]}`];
/* ---------- aktiviti: titik perpuluhan melompat; lompatan negatif ke kiri ---------- */
function lompat(Q) { // Q: [digit, tempat titik, lompatan, sebelum, unit, gambar]
  let q = 0; const ini = kini, w = papar('<div style="display:grid;gap:20px;justify-items:center"></div>');
  const mula = () => { const [t, a, n, kiri, u, g] = Q[q], N = Math.abs(n), h = Math.sign(n); let k = 0;
    const lukis = () => { const p = a + k * h; return `<div class="ttk">${t.split('').map((d, i) => (i === p ? '<button type="button" id="ttk" aria-label="Gerakkan titik"></button>' : '') + `<span${i < p - 1 && !+t.slice(0, i + 1) ? ' style="opacity:.35"' : ''}>${d}</span>`).join('')}${p === t.length ? '<button type="button" id="ttk" aria-label="Gerakkan titik"></button>' : ''}</div>`; };
    w.innerHTML = `<div class="baris">${g || ''}<div class="ayt">${kiri} = ${KT} ${u}</div></div>${lukis()}<div class="jw"></div>`;
    const pasang = () => $('#ttk').onclick = () => { if (k >= N) return; k++; w.children[1].outerHTML = lukis(); pasang(); ton(480 + k * 90); if (k < N) return cakap(`${k} tempat. Tekan lagi!`);
      const p = a + n; w.querySelector('.jw').innerHTML = H(`${kiri} = ${fd(+(t.slice(0, p) + '.' + t.slice(p)))} ${u}`); const kt = `${N} tempat ke ${h > 0 ? 'kanan' : 'kiri'}.`; if (++q === Q.length) siap(kt); else { betul(kt); setTimeout(() => { if (kini === ini) { mula(); cakap('Ke kanan atau ke kiri?'); } }, 2600); } };
    pasang(); };
  mula();
}
/* ---------- aktiviti: gerakkan hingga sampai sasaran ---------- */
function sasaran({ lukis, info, butang, sasar, v, maks, sisi }) {
  let q = 0, tahan = false; const ini = kini, k = sisi ? papar('<div class="kr" style="gap:44px"><div class="ssr"></div><div class="ssk"></div></div>') : P, tm = (h, x) => { x.insertAdjacentHTML('beforeend', h); return x.lastElementChild; }, ka = sisi ? k.lastElementChild : P, t = tm('<div class="tny sst" style="font-size:42px"></div>', ka), g = tm('<div class="sasg"></div>', ka), b = tm(`<div class="baris">${butang.map(([n, d]) => `<button type="button" class="kad kata btg" data-d="${d}" style="background:${d > 0 ? '#C9F2C2' : '#FFC4D6'}">${n}</button>`).join('')}</div>`, ka);
  const l = () => { t.innerHTML = q < sasar.length ? `Tunjuk ${pr(sasar[q][0])}` : 'Semua sasaran siap!'; if (sisi) k.firstElementChild.innerHTML = lukis(v); g.innerHTML = `${sisi ? '' : lukis(v)}<div class="hasil" style="min-width:${sisi ? 440 : 560}px">${info(v)}</div>`; }; l();
  b.querySelectorAll('.btg').forEach(e => e.onclick = () => { const d = +e.dataset.d; if (tahan) return; if (v + d < 0 || v + d > maks) return silap('Sudah sampai hujung.'); v += d; l(); ton(420 + v / maks * 400);
    if (q < sasar.length && v === sasar[q][1]) { if (++q === sasar.length) { l(); siap(sasar[q - 1][2]); } else { betul(sasar[q - 1][2]); tahan = true; setTimeout(() => { if (kini === ini) { tahan = false; l(); } }, 1500); } } });
}
const CM = { u: ['cm', 'mm'], r: 10 }, MC = { u: ['m', 'cm'], r: 100 }, KM = { u: ['km', 'm'], r: 1000 }, KG = { u: ['kg', 'g'], r: 1000, w: 3 }, LM = { u: ['ℓ', 'mℓ'], r: 1000, w: 3, utuh: 1 };
const un = u => ({ u: [u] }), dp = (n, u) => ({ dp: n, u: u ? [u] : [] });
const pcr = (v, r) => { const w = Math.floor(v / r), s = v % r, g = fpb(s, r); return s ? PC(w, s / g, r / g) : String(w); }; // v per r dalam pecahan termudah
/* ---------- rajah berskala ---------- */
// pembaris 0 hingga 10 cm, 10 piksel setiap mm
const pembaris = v => { const X = x => 40 + x * 10; let s = ''; for (let i = 0; i <= 100; i++) { const t = i % 10 ? i % 5 ? 16 : 26 : 38; s += `M${X(i)} 90v${t}`; } return `<svg class="gb" width="1000" height="157" viewBox="0 18 1080 170" role="img" aria-label="Pembaris, anak panah pada ${v} mm"><rect x="40" y="58" width="${v * 10}" height="22" fill="#F0702A"/><rect x="20" y="90" width="1040" height="92" rx="10" fill="#FFE9B8" stroke="${DK}" stroke-width="4"/><path d="${s}" stroke="${DK}" stroke-width="3"/>${Array.from({ length: 11 }, (_, i) => teks(X(i * 10), 158, i, 27)).join('')}${teks(1040, 178, 'cm', 25, DK, 'end')}<path d="M${X(v)} 86l-15-28h30z" fill="#C4006E"/><path d="M${X(v)} 60V24" stroke="#C4006E" stroke-width="6"/></svg>`; };
// bikar 1 000 mℓ, tanda setiap 100 mℓ
const bikar = (v, s = 1) => { const Y = x => 250 - x * .22; return `<svg class="gb" width="${240 * s}" height="${270 * s}" viewBox="0 0 240 270" role="img" aria-label="Bikar berisi ${v} mililiter"><rect x="30" y="${Y(v)}" width="150" height="${v * .22}" fill="#7CCBF5"/><path d="M22 14h8v236q0 6 6 6h138q6 0 6-6V14h8" fill="none" stroke="${DK}" stroke-width="5"/>${Array.from({ length: 10 }, (_, i) => { const y = Y((i + 1) * 100); return grs(140, y, 180, y, DK, i % 5 === 4 ? 5 : 3) + (i % 5 === 4 ? teks(134, y + 8, i === 4 ? '500' : '1 000', 24, DK, 'end') : ''); }).join('')}${teks(206, 34, 'mℓ', 24)}</svg>`; };
// penimbang 0 hingga 5 kg, tanda setiap 0.25 kg
const jarum = (v, brg = '', s = 1) => { const p = (x, r) => { const a = x / 5 * 2 * Math.PI; return `${(100 + r * Math.sin(a)).toFixed(1)} ${(190 - r * Math.cos(a)).toFixed(1)}`; }; return `<svg class="gb" width="${200 * s}" height="${280 * s}" viewBox="0 0 200 280" role="img" aria-label="Penimbang menunjukkan ${v} kg">${brg}<path d="M30 98h140l-14 16H44z" fill="#8895AE"/><path d="M34 114h132l22 160H12z" fill="#3FA7F5" stroke="${DK}" stroke-width="4"/><circle cx="100" cy="190" r="70" fill="#fff" stroke="${DK}" stroke-width="4"/>${Array.from({ length: 20 }, (_, i) => `<path d="M${p(i / 4, i % 4 ? 60 : 54)}L${p(i / 4, 66)}" stroke="${DK}" stroke-width="${i % 4 ? 2 : 4}"/>`).join('')}${[0, 1, 2, 3, 4].map(i => { const [x, y] = p(i, 40).split(' '); return teks(x, +y + 8, i, 24); }).join('')}<path d="M100 190L${p(v, 56)}" stroke="#E0303F" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="190" r="7" fill="${DK}"/></svg>`; };
Object.assign(G, {
  tembikai: '<ellipse cx="100" cy="56" rx="56" ry="40" fill="#3FA84A"/><path d="M60 34q10 22 0 46M84 20q8 36 0 74M116 20q-8 36 0 74M140 34q-10 22 0 46" stroke="#1F6A2A" stroke-width="7" fill="none"/>',
  robot: (t, w) => `<svg class="gb" width="${t * .75}" height="${t}" viewBox="0 0 90 120" aria-hidden="true" preserveAspectRatio="none"><path d="M45 0v14" stroke="#23304A" stroke-width="4"/><rect x="24" y="12" width="42" height="30" rx="6" fill="${w}" stroke="#23304A" stroke-width="3"/><circle cx="36" cy="27" r="5" fill="#fff"/><circle cx="54" cy="27" r="5" fill="#fff"/><rect x="16" y="46" width="58" height="46" rx="6" fill="${w}" stroke="#23304A" stroke-width="3"/><path d="M8 52v28M82 52v28" stroke="#23304A" stroke-width="8" stroke-linecap="round"/><path d="M26 94h14v26H26zM50 94h14v26H50z" fill="#5B6680"/></svg>`,
  wau: s => gb(130, 110, '<path d="M65 6 118 52 65 74 12 52z" fill="#E0485A" stroke="#23304A" stroke-width="4"/><path d="M65 70 98 104H32z" fill="#FFC21A" stroke="#23304A" stroke-width="4"/><path d="M65 8v94M14 52h102" stroke="#23304A" stroke-width="3"/><circle cx="65" cy="46" r="10" fill="#fff"/>', s),
  pelari: s => gb(100, 110, '<circle cx="60" cy="16" r="12" fill="#C98A5B"/><path d="M56 32 42 62l22 12 4 30M42 62 20 78M54 36l26 14 12-10M52 38 30 40l-8 14" stroke="#3C6FD0" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', s),
  jambatan: s => gb(200, 90, '<path d="M4 62h192" stroke="#5B6680" stroke-width="8"/><path d="M60 12v74M140 12v74" stroke="#E0485A" stroke-width="8"/><path d="M60 16 10 60M60 16l40 44M140 16l-40 44M140 16l50 44" stroke="#8895AE" stroke-width="4"/><path d="M0 84q16-10 32 0t32 0 32 0 32 0 32 0 40 0" stroke="#3FA7F5" stroke-width="6" fill="none"/>', s),
  beg: (s, w = '#2FA79B') => gb(120, 100, `<path d="M44 22V8h32v14" fill="none" stroke="#23304A" stroke-width="6"/><rect x="8" y="22" width="104" height="70" rx="12" fill="${w}" stroke="#23304A" stroke-width="4"/><path d="M34 22v70M86 22v70" stroke="#00000033" stroke-width="7"/>`, s),
  hadiah: s => gb(90, 90, '<rect x="8" y="34" width="74" height="50" fill="#E0485A"/><rect x="4" y="24" width="82" height="16" fill="#F0702A"/><path d="M45 24v60" stroke="#FFE27A" stroke-width="10"/><path d="M45 24Q20 24 24 10q10-8 21 14 11-22 21-14 4 14-21 14z" fill="none" stroke="#FFE27A" stroke-width="6"/>', s),
  peket: (s, w, t = '') => gb(84, 110, `<path d="M8 10h68v92H8z" fill="${w}"/><path d="M8 10h68v12H8zM8 90h68v12H8z" fill="#00000026"/><rect x="18" y="34" width="48" height="38" rx="8" fill="#fff"/>${t}`, s),
  kertas: s => gb(110, 90, `${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${8 + i % 2 * 6} ${72 - i * 11}h88v12h-88z" fill="${i % 2 ? '#fff' : '#E8EDF4'}" stroke="#5B6680" stroke-width="2.5"/>`).join('')}<path d="M52 6v82M4 44h102" stroke="#C98A4B" stroke-width="5"/>`, s),
  coklat: s => gb(150, 70, `<rect x="4" y="6" width="142" height="58" rx="6" fill="#6B3E1E"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${9 + i * 19.4}" y="12" width="16" height="46" rx="3" fill="#8A5A2B"/>`).join('')}`, s),
  mangkuk: s => gb(100, 60, '<path d="M6 18h88q-4 36-34 36H40Q10 54 6 18z" fill="#fff" stroke="#23304A" stroke-width="4"/><ellipse cx="50" cy="18" rx="44" ry="9" fill="#F0B04A" stroke="#23304A" stroke-width="3"/>', s),
  syiling: s => gb(110, 110, Array.from({ length: 8 }, (_, i) => `<path d="M15 ${96 - i * 11}v-6h80v6q0 8-40 8t-40-8z" fill="#C9D2E0" stroke="#5B6680" stroke-width="2"/><ellipse cx="55" cy="${90 - i * 11}" rx="40" ry="7" fill="#E8EDF4" stroke="#5B6680" stroke-width="2"/>`).join(''), s),
  orang: (s, w = '#3C8DDB') => gb(80, 100, `<circle cx="40" cy="26" r="21" fill="#E9B98A"/><path d="M19 24q2-22 21-22t21 22q-10-9-21-9t-21 9z" fill="#3A2A20"/><circle cx="33" cy="28" r="2.8" fill="#23304A"/><circle cx="47" cy="28" r="2.8" fill="#23304A"/><path d="M33 36q7 6 14 0" stroke="#23304A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 98q0-46 30-46t30 46z" fill="${w}"/>`, s),
  tin: (s, w) => gb(90, 100, `<path d="M8 20h74v70q0 6-37 6T8 90z" fill="#E8EDF4" stroke="#23304A" stroke-width="4"/><path d="M10 52h70v36q0 6-35 6t-35-6z" fill="${w}"/><ellipse cx="45" cy="20" rx="37" ry="8" fill="#fff" stroke="#23304A" stroke-width="4"/><path d="M10 22Q45 -14 80 22" fill="none" stroke="#5B6680" stroke-width="4"/>`, s),
  botolk: (s, w) => gb(60, 100, `<path d="M20 4h20v12H20z" fill="#23304A"/><path d="M20 16h20q0 12 9 18v56q0 6-6 6H17q-6 0-6-6V34q9-6 9-18z" fill="${w}" stroke="#23304A" stroke-width="3"/><rect x="15" y="50" width="30" height="24" fill="#fff"/>`, s)
});
// soalan pilihan seperti enjin, tetapi pecahan dilukis bertingkat
function soalF(S) {
  let q = 0; const ini = kini, w = papar('<div style="display:contents"></div>');
  const tanya = () => { const [t, j, p, tip] = S[q]; let k = false; w.innerHTML = `<div class="tny">${t}</div><div class="baris">${p.map(x => `<button type="button" class="kad" style="font-size:38px" data-v="${x}">${pr(x)}</button>`).join('')}</div>`;
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (k) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(pr(tip)); } k = true; b.classList.add('ok'); if (++q === S.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, 1300); } }); };
  tanya();
}
const nb = (t, z = 38) => `<span style="font-size:${z}px">${t}</span>`;
/* ==================== SLAID ==================== */
const A = {
/* 1 tukar unit panjang */
uBaris: { tj: 'Baca Pembaris', sp: '5.1.1', hlm: 177, c: 'Gerakkan anak panah. 1 cm = 10 mm.', m() {
  sasaran({ lukis: pembaris, info: v => `${v} mm = ${v / 10} cm${v % 10 ? ` = ${pcr(v, 10)} cm` : ''}`, butang: [['− 1 cm', -10], ['− 1 mm', -1], ['+ 1 mm', 1], ['+ 1 cm', 10]], v: 20, maks: 100, sasar: [['47 mm', 47, '47 mm = 4.7 cm'], ['9.2 cm', 92, '9.2 cm = 92 mm'], ['6 1/2 cm', 65, '6.5 cm = 65 mm']] });
} },
uTangga: { tj: 'Darab Berapa?', sp: '5.1.1', hlm: 178, c: 'Dari unit besar ke unit kecil.', m() {
  const kt = (u, w) => `<div class="kpk" style="--w:${w};width:130px;font-size:46px;padding:22px 0">${u}</div>`, an = () => `<div class="anr"><span class="lb kos" style="min-width:150px">?</span>${AP}</div>`;
  isiRuang(`<div class="baris" style="gap:12px;flex-wrap:nowrap">${kt('km', '#FFD98A')}${an()}${kt('m', '#C9F2C2')}${an()}${kt('cm', '#FFC4D6')}${an()}${kt('mm', '#E3CCFF')}</div>`, ['× 10', '× 1 000', '× 100'], ['× 1 000', '× 100', '× 10'], () => { papar(H('Unit kecil ke unit besar: bahagi')); siap('Sebut: km, m, cm, mm.'); }, ['1 km = 1 000 m', '1 m = 100 cm', '1 cm = 10 mm']);
} },
uTitik: { tj: 'Titik Melompat', sp: '5.1.1', hlm: 178, c: 'Tekan titik merah. Kira lompatannya.', m() { lompat([['137', 1, 2, '1.37 m', 'cm', G.wau(.8)], ['42195', 2, 3, '42.195 km', 'm', G.pelari(.8)], ['039', 3, -2, '39 cm', 'm'], ['10300', 5, -3, '10 300 m', 'km']]); } },
uPecah: { tj: 'Unit dalam Pecahan', sp: '5.1.2', hlm: 177, c: 'Dua contoh, dua cara.', m() {
  tukarKira({ a: '', lbl: ['Pecahan tak wajar', 'Asingkan nombor bulat'], T: [tukarP(36, 1, 2, CM), tukarP(7, 3, 8, KM, 'belah')], k1: ['10 ÷ 2 = 5, kemudian 73 × 5.', '1 km = 1 000 m', '1 000 ÷ 8 = 125, kemudian 3 × 125.', 'Tambah kedua-duanya.'], j: '365 mm dan 7 375 m', c2: 'Cara mana lebih mudah bagi kamu?' });
} },
uCampur: { tj: 'Dua Unit Jadi Satu', sp: '5.1.1', hlm: 179, c: 'Tukar unit kecil sahaja.', m() {
  tukarKira({ a: '', lbl: ['5 m 80 cm = ? m', '68 km 4 m = ? km'], T: [[`5 m 80 ${uA('cm')} = 5 m + (80 ÷ ${uK(100)}) m`, '= 5 m + 0.8 m', '= 5.8 m'], [`68 km 4 ${uA('m')} = 68 km + (4 ÷ ${uK('1 000')}) km`, '= 68 km + 0.004 km', '= 68.004 km']], k1: ['80 cm = 0.8 m', '', 'Kini 68 km 4 m pula.', '4 m = 0.004 km. Tiga tempat perpuluhan!', ''], j: '5.8 m dan 68.004 km', c2: `5.8 m juga ${pr('5 4/5')} m.` });
} },
uCuba: { tj: 'Cuba Ini', sp: '5.1.2', hlm: 180, c: 'Darab atau bahagi?', m() {
  soalF([['8 cm 4 mm = ? cm', '8.4 cm', ['8.04 cm', '8.4 cm', '84 cm'], '4 mm = 0.4 cm'], [pr('10 3/4 m = ? cm'), '1 075 cm', ['1 034 cm', '1 075 cm', '10 750 cm'], '1 000 cm + 75 cm'], ['24 m 6 cm = ? m', '24.06 m', ['24.006 m', '24.06 m', '24.6 m'], '6 cm = 0.06 m'], ['6 005 m = ? km', '6.005 km', ['6.005 km', '6.05 km', '60.05 km'], '6 005 ÷ 1 000'], ['25 mm = ? cm', '2 1/2 cm', ['2 1/5 cm', '2 1/2 cm', '2 5/6 cm'], '25/10 = 2 5/10'], [pr('Titik tengah antara 1/2 km dan 3/4 km?'), '5/8 km', ['2/3 km', '5/8 km', '7/8 km'], '4/8 dan 6/8. Di tengah?']]);
} },
ingat1: { tj: 'Ingat!', sp: '5.1.1', hlm: 178, c: 'Salin dalam buku.', m() { ingat(['<span>1 cm = <mark>10 mm</mark></span> <span>1 m = <mark>100 cm</mark></span> <span>1 km = <mark>1 000 m</mark></span>', '<span>Unit besar ke kecil: <mark>darab</mark></span>', '<span>Unit kecil ke besar: <mark>bahagi</mark></span>', `<span>47 mm = <mark>4.7 cm</mark> = ${pr('4 7/10')} cm</span>`]); } },
/* 2 tambah dan tolak panjang */
pTali: { tj: 'Replika Planet', sp: '5.1.3', hlm: 181, c: 'Berapakah jumlah panjang dua tali?', m() {
  const p = (x, l, w, r, n) => grs(x, 20, x, 20 + l * 5) + `<circle cx="${x}" cy="${20 + l * 5 + r}" r="${r}" fill="${w}" stroke="${DK}" stroke-width="3"/>` + teks(x + 14, 20 + l * 2.6, n, 25, DK, 'start');
  kira({ g: `<svg class="gb" width="500" height="230" viewBox="0 0 500 230" role="img" aria-label="Tali Uranus 18.4 cm, Bumi 26.3 cm"><rect x="10" y="6" width="480" height="16" rx="8" fill="#1668B8"/>${p(70, 18.4, '#7CCBF5', 26, 'Uranus 18.4 cm')}${p(290, 26.3, '#3FA84A', 32, 'Bumi 26.3 cm')}</svg>`, a: S2(`26.3 cm + 18.4 cm = ${KT}`), k: [tambah(dp(1, 'cm'), 263, 184)], j: '44.7 cm', c2: 'Titik perpuluhan selajur.' });
} },
pTiga: { tj: 'Samakan Unit Dahulu', sp: '5.1.3', hlm: 181, c: 'Jadikan semua meter dan perpuluhan.', m() { tukarKira({ a: `74 cm + 1.08 m + ${pr('2 3/4')} m = ${KT} m`, T: [[tukarK(74, MC).join(' '), `${pr('2 3/4')} m = 2 m + 0.75 m`, '= 2.75 m']], k: [tambah(dp(2, 'm'), 74, 108, 275)], j: '4.57 m', k1: [`${pr('3/4')} sama dengan 0.75.`, 'Kini semua unit meter.'] }); } },
pJalan: { tj: 'Ke Taman Burung', sp: '5.1.3', hlm: 182, c: 'Rumah, kedai bunga, restoran, taman burung.', m() { tukarKira({ a: `${pr('8 3/5')} km + 3 km 20 m + 2.9 km = ${KT} m`, T: [[tukarP(8, 3, 5, KM).join(' '), '3 km 20 m = 3 000 m + 20 m = 3 020 m', tukarD(2.9, KM).join(' ')]], k: [tambah(un('m'), 8600, 3020, 2900)], j: '14 520 m', k1: ['Tukar kilometer sahaja.', 'Titik lompat 3 tempat.'], c2: 'Samakan unit, kemudian tambah.' }); } },
pRobot: { tj: 'Beza Tinggi Robot', sp: '5.1.4', hlm: 183, c: 'Robot R lebih tinggi. Berapa bezanya?', m() { kira({ g: `<div class="baris" style="align-items:flex-end;gap:40px">${brg(G.robot(188.1, '#C98A4B'), 'R 62.7 cm')}${brg(G.robot(164.7, '#3FA7F5'), 'S 54.9 cm')}</div>`, a: S2(`62.7 cm − 54.9 cm = ${KT}`), k: [tolak(dp(1, 'cm'), 627, 549)], j: 'Beza 7.8 cm', c2: `Robot T ${pr('3/5')} cm lebih rendah daripada S.` }); } },
pJambatan: { tj: 'Dua Jambatan', sp: '5.1.4', hlm: 184, c: 'Pulau Pinang 13.5 km. Terengganu 638 m.', m() { tukarKira({ g: G.jambatan(.7), a: `13.5 km − 638 m = ${KT} km`, T: [tukarK(638, KM)], k: [tolak(dp(3, 'km'), 13500, 638)], j: 'Lebih 12.862 km', k1: ['638 m belum sampai 1 km.'], c2: 'Tulis 13.5 sebagai 13.500.' }); } },
pTolak: { tj: 'Tolak Dua Kali', sp: '5.1.4', hlm: 183, c: 'Tukar kepada meter. Tolak satu demi satu.', m() { tukarKira({ a: `2.07 m − 16 cm − ${pr('4/5')} m = ${KT} m`, T: [['16 cm = 0.16 m', `${pr('4/5')} m = 0.8 m`]], k: [tolak(dp(2, 'm'), 207, 16), tolak(dp(2, 'm'), 191, 80)], j: '1.11 m', k1: ['4 ÷ 5 = 0.8'], c2: 'Semak: 1.11 + 0.80 + 0.16 = 2.07' }); } },
pCuba: { tj: 'Cuba Ini', sp: '5.1.4', hlm: 184, c: 'Unit jawapan apa?', m() {
  soalF([['6.7 cm + 33.9 cm = ? mm', '406 mm', ['40.6 mm', '406 mm', '4 060 mm'], '40.6 cm × 10'], [pr('80 cm + 2.04 m + 1/2 m = ? m'), '3.34 m', ['2.89 m', '3.34 m', '3.43 m'], '0.8 + 2.04 + 0.5'], ['53.1 cm − 12.9 cm = ? cm', '40.2 cm', ['40.2 cm', '41.2 cm', '41.8 cm'], '53.1 − 12.9'], [pr('67.8 cm − 2 9/10 cm = ? mm'), '649 mm', ['64.9 mm', '649 mm', '669 mm'], '678 mm − 29 mm'], [pr('9 1/10 m − 65 cm = ? cm'), '845 cm', ['845 cm', '855 cm', '945 cm'], '910 cm − 65 cm']]);
} },
ingat2: { tj: 'Ingat!', sp: '5.1.3', hlm: 181, c: 'Salin dalam buku.', m() { ingat(['<mark>Samakan unit</mark> sebelum tambah atau tolak', 'Tukar pecahan kepada <mark>perpuluhan</mark>', '<mark>Titik perpuluhan</mark> mesti selajur', `<span>${pr('1/4')} = 0.25 &nbsp; ${pr('1/2')} = 0.5 &nbsp; ${pr('3/4')} = 0.75 &nbsp; ${pr('1/5')} = 0.2</span>`]); } },
/* 3 darab dan bahagi panjang */
dBingkai: { tj: 'Lebar Bingkai', sp: '5.1.5', hlm: 185, c: '6 petak. Setiap petak 2.8 cm.', m() {
  kira({ g: `<svg class="gb" width="410" height="230" viewBox="-10 0 410 230" role="img" aria-label="Bingkai grid 6 baris 14 lajur"><g fill="none" stroke="${DK}" stroke-width="3">${Array.from({ length: 7 }, (_, i) => `<path d="M80 ${20 + i * 28}h266"/>`).join('')}${Array.from({ length: 15 }, (_, i) => `<path d="M${80 + i * 19} 20v168"/>`).join('')}</g>${teks(66, 182, '2.8 cm', 22, DK, 'end')}${grs(74, 160, 74, 188, '#E0303F', 5)}<path d="M366 20v168" stroke="#E0303F" stroke-width="5"/>${teks(384, 112, '?', 30, '#C9202F')}${teks(120, 220, '1.9 cm', 23)}${grs(80, 196, 99, 196, '#E0303F', 5)}</svg>`, a: S2(`6 × 2.8 cm = ${KT}`), k: [darab(dp(1, 'cm'), 28, 6)], j: 'Lebar 16.8 cm', c2: 'Panjangnya 14 × 1.9 cm. Kira pula!' });
} },
dDua: { tj: 'Darab Pecahan', sp: '5.1.5', hlm: 185, c: 'Permudah dahulu. Kira jadi senang.', m() { kiraB({ a: `56 × 7 3/4 m = ${KT} cm`, L: [`   56 × ${pr('31/4')} m`, `= ${ms(56, 14)} × ${pr(`[31|${ms(4, 1, 1)}]`)} m`, '= 14 × 31 m', '= 434 m', '= 434 × 100 = 43 400 cm'], k: ['56 ÷ 4 = 14', '14 × 31', 'Meter ke sentimeter: darab 100.', ''], j: '43 400 cm' }); } },
dAiman: { tj: 'Darab 10, 100, 1 000', sp: '5.1.5', hlm: 186, c: 'Aiman pergi dan balik sekolah 10 kali.', m() { lompat([['2735', 1, 1, '10 × 2.735 km', 'km'], ['27350', 2, 3, '27.35 km', 'm'], ['4850', 2, 2, '100 × 48.5 m', 'm'], ['19800', 2, 3, '1 000 × 19.8 cm', 'cm']]); } },
dSyiling: { tj: 'Tebal Duit Syiling', sp: '5.1.6', hlm: 187, c: '8 keping tebalnya 12 mm.', m() { kira({ g: brg(G.syiling(1.6), '12 mm'), a: S2(`12 mm ÷ 8 = ${KT}`), k: [bahagi(dp(1, 'mm'), 120, 8)], j: 'Sekeping 1.5 mm', c2: 'Semak: 8 × 1.5 mm = 12 mm' }); } },
dBenang: { tj: 'Bahagi, Kemudian Tukar', sp: '5.1.6', hlm: 187, c: '45.18 cm ÷ 9. Jawapan dalam mm.', m() { kira({ a: S2(`45.18 cm ÷ 9 = ${KT} mm`), k: [bahagi(dp(2, 'cm'), 4518, 9)], j: '5.02 cm = 50.2 mm', c2: 'Sentimeter ke milimeter: darab 10.' }); } },
dJalan: { tj: 'Turap Jalan', sp: '5.1.6', hlm: 188, c: '10 jam siap 2.25 km. Sejam berapa?', m() { tukarKira({ a: `${pr('2 1/4')} km ÷ 10 = ${KT} m`, lbl: ['Tukar unit dahulu', 'Kemudian bahagi'], T: [[`${pr('2 1/4')} km = 2.25 km`, `= (2.25 × ${uK('1 000')}) m`, '= 2 250 m'], ['2 250 m ÷ 10', '= 225 m']], k1: [`${pr('1/4')} = 0.25`, 'Titik lompat 3 tempat ke kanan.', '', 'Bahagi 10: titik ke kiri 1 tempat.'], j: 'Sejam 225 m' }); } },
dCuba: { tj: 'Cuba Ini', sp: '5.1.6', hlm: 188, c: 'Kira dahulu. Kemudian pilih.', m() {
  soalF([['8 × 4.39 cm = ? cm', '35.12 cm', ['32.12 cm', '35.12 cm', '351.2 cm'], '8 × 439 = 3 512'], [pr('6 × 9 3/4 cm = ? mm'), '585 mm', ['58.5 mm', '543 mm', '585 mm'], '6 × 97.5 mm'], ['100 × 0.2 km = ? m', '20 000 m', ['200 m', '2 000 m', '20 000 m'], '100 × 200 m'], ['56.64 m ÷ 16 = ? cm', '354 cm', ['3.54 cm', '354 cm', '3 540 cm'], '3.54 m × 100'], ['48.3 km ÷ 100 = ? m', '483 m', ['0.483 m', '48.3 m', '483 m'], '0.483 km × 1 000']]);
} },
ingat3: { tj: 'Ingat!', sp: '5.1.5', hlm: 186, c: 'Salin dalam buku.', m() { ingat(['<span><mark>× 10, × 100, × 1 000</mark> titik ke kanan</span>', '<span><mark>÷ 10, ÷ 100, ÷ 1 000</mark> titik ke kiri</span>', 'Pecahan: <mark>permudah</mark> dahulu', 'Semak <mark>unit jawapan</mark> yang diminta']); } },
/* 4 jisim: tukar, tambah, tolak */
jTimbang: { tj: 'Baca Penimbang', sp: '5.2.1', hlm: 189, c: 'Berapakah jisim tembikai ini, dalam gram?', m() {
  belajar([() => papar(`<div class="baris" style="gap:40px">${jarum(2.75, G.tembikai, 1.35)}<div class="kn" style="display:grid;gap:14px;width:640px;justify-items:start"><div class="ayt">${pr('2 3/4')} kg = ${KT} g</div></div></div>`), () => { P.querySelector('.kn').insertAdjacentHTML('beforeend', '<div class="hrg muncul" style="font-size:32px">1 kg = 1 000 g</div>'); cakap('Jarum menunjuk antara 2 kg dan 3 kg.'); }, () => { P.querySelector('.kn').insertAdjacentHTML('beforeend', `<div class="tkr muncul">${tukarP(2, 3, 4, KG).map(x => `<div class="ln">${x}</div>`).join('')}</div>`); cakap('1 000 ÷ 4 = 250, kemudian 11 × 250.'); }, () => { P.querySelector('.kn').insertAdjacentHTML('beforeend', H(`${pr('2 3/4')} kg = 2.75 kg = 2 750 g`)); cakap('Tiga cara menulis jisim yang sama.'); }]);
} },
jJadual: { tj: 'Tiga Cara Menulis Jisim', sp: '5.2.1', hlm: 214, c: 'Kira dahulu. Kemudian tekan petak.', m() {
  papar(`<table class="jd jdb"><tr><th>gram</th><th>perpuluhan (kg)</th><th>pecahan (kg)</th></tr>${[[6900, 0], [4200, 0], [3900, 1], [2750, 2]].map(([g, a]) => { const X = [`${f(g)} g`, `${g / 1000} kg`, `${pcr(g, 1000)} kg`]; return `<tr>${X.map((x, i) => `<td>${i === a ? x : `<button type="button" class="bk" aria-label="Buka jawapan">?<template>${x}</template></button>`}</td>`).join('')}</tr>`; }).join('')}</table>`);
  let n = 0; const K = P.querySelectorAll('.bk'); K.forEach(b => b.onclick = () => { if (b.dataset.k) return; b.dataset.k = 1; b.innerHTML = b.querySelector('template').innerHTML; b.style.cssText = 'background:#C9F2C2;border-style:solid;border-color:#7CC56F'; ton(460 + n * 40); cakap(['gram ke kilogram: bahagi 1 000.', 'kilogram ke gram: darab 1 000.'][n % 2]); if (++n === K.length) siap('Jisim sama, tulisan berbeza.'); });
} },
jBeg: { tj: 'Bagasi Kabin', sp: '5.2.2', hlm: 191, c: 'Beg dan hadiah. Jumlah jisimnya?', m() { kira({ g: `<div class="baris">${brg(G.beg(1), '3.505 kg')}${brg(G.hadiah(1), '0.48 kg')}</div>`, a: S2(`3.505 kg + 0.48 kg = ${KT}`), k: [tambah(dp(3, 'kg'), 3505, 480)], j: '3.985 kg', c2: 'Tulis 0.48 sebagai 0.480.' }); } },
jTiga: { tj: 'Tambah Tiga Jisim', sp: '5.2.2', hlm: 192, c: 'Jadikan semua kilogram.', m() { tukarKira({ a: `6.73 kg + 1 080 g + ${pr('4 9/10')} kg = ${KT}`, T: [[...tukarK(1080, KG), `${pr('4 9/10')} kg = 4.9 kg`]], k: [tambah(dp(2, 'kg'), 673, 108, 490)], j: '12.71 kg', k1: ['Titik lompat 3 tempat ke kiri.', `${pr('9/10')} = 0.9`] }); } },
jResipi: { tj: 'Resipi Kek', sp: '5.2.3', hlm: 193, c: 'Mentega lebih berapa gram daripada gula?', m() {
  tukarKira({ a: `${pr('1/4')} kg − 0.1 kg = ${KT} g`, lbl: ['Cara 1: jadikan gram', 'Cara 2: jadikan perpuluhan'], T: [[`${pr('1/4')} kg = 250 g`, '0.1 kg = 100 g', '250 g − 100 g = 150 g'], [`${pr('1/4')} kg = 0.25 kg`, '0.25 kg − 0.10 kg = 0.15 kg', '0.15 × 1 000 = 150 g']], k1: ['0.1 × 1 000 = 100', 'Gram tolak gram.', '1 ÷ 4 = 0.25', 'Titik selajur.', 'Kilogram ke gram.'], j: 'Mentega lebih 150 g', c2: 'Dua cara, jawapan sama!' });
} },
jTolak: { tj: 'Tolak Dua Kali', sp: '5.2.3', hlm: 194, c: 'Jadikan semua kilogram dahulu.', m() { tukarKira({ a: `6 042 g − 1.07 kg − 980 g = ${KT} kg`, T: [['6 042 g = 6.042 kg', '980 g = 0.980 kg']], k: [tolak(dp(3, 'kg'), 6042, 1070), tolak(dp(3, 'kg'), 4972, 980)], j: '3.992 kg', maks: 200, k1: ['Titik lompat 3 tempat ke kiri.'], c2: 'Semak: 3.992 + 0.980 + 1.070 = 6.042' }); } },
jCuba: { tj: 'Cuba Ini', sp: '5.2.3', hlm: 194, c: 'Lihat unit jawapan.', m() {
  soalF([['8 kg 400 g = ? kg', '8.4 kg', ['8.04 kg', '8.4 kg', '8.004 kg'], '400 g = 0.4 kg'], [pr('3/5 kg + 760 g = ? g'), '1 360 g', ['1 060 g', '1 360 g', '1 560 g'], '600 g + 760 g'], ['7.1 kg − 2.54 kg = ? kg', '4.56 kg', ['4.56 kg', '5.44 kg', '5.56 kg'], '7.10 − 2.54'], [pr('3/4 kg − 0.69 kg = ? g'), '60 g', ['6 g', '60 g', '600 g'], '750 g − 690 g'], ['Nanas 1.608 kg. Betik 1.4 kg. Jumlah dalam g?', '3 008 g', ['1 748 g', '3 008 g', '3 080 g'], '1 608 g + 1 400 g']]);
} },
ingat4: { tj: 'Ingat!', sp: '5.2.1', hlm: 189, c: 'Salin dalam buku.', m() { ingat(['<span>1 kg = <mark>1 000 g</mark></span>', '<span>kg ke g: <mark>× 1 000</mark></span> <span>g ke kg: <mark>÷ 1 000</mark></span>', `<span>2 750 g = <mark>2.75 kg</mark> = ${pr('2 3/4')} kg</span>`, '<span>Samakan unit dahulu, kemudian <mark>+</mark> atau <mark>−</mark></span>']); } },
/* 5 jisim: darab dan bahagi */
kHazel: { tj: '7 Peket Kacang', sp: '5.2.4', hlm: 195, c: 'Sepeket 0.25 kg. Berapa jisim 7 peket?', m() { kira({ g: `<div class="baris" style="gap:6px;max-width:520px">${Array.from({ length: 7 }, () => G.peket(.7, '#F0902A')).join('')}</div>`, a: S2(`7 × 0.25 kg = ${KT}`), k: [darab(dp(2, 'kg'), 25, 7)], j: '1.75 kg', c2: 'Dua tempat perpuluhan juga.' }); } },
kKerepek: { tj: '15 Peket Kerepek', sp: '5.2.4', hlm: 195, c: 'Sepeket setengah kilogram.', m() { kiraB({ g: `<div class="baris" style="gap:6px;max-width:460px">${Array.from({ length: 15 }, () => G.peket(.55, '#FFC21A')).join('')}</div>`, a: `15 × 1/2 kg = ${KT} g`, L: [`   15 × ${kaliP(1, 2, 1000, 'g')}`, '= 15 × 500 g', '= 7 500 g'], k: ['Sepeket 500 g.', '15 × 5 = 75, kemudian tulis dua 0.'], j: '7 500 g = 7.5 kg' }); } },
kKucing: { tj: 'Makanan Kucing', sp: '5.2.4', hlm: 196, c: '100 peket, 1 000 peket. Kira pantas!', m() { lompat([['120', 1, 2, '100 × 1.2 kg', 'kg'], ['0850', 1, 3, '1 000 × 0.85 kg', 'kg'], ['480000', 6, -3, '1 000 × 480 g = 480 000 g', 'kg']]); } },
kCoklat: { tj: 'Satu Bar Coklat', sp: '5.2.5', hlm: 197, c: '7 bar berjisim 0.35 kg.', m() { kira({ g: G.coklat(2.2), a: S2(`0.35 kg ÷ 7 = ${KT}`), k: [bahagi(dp(2, 'kg'), 35, 7)], j: 'Satu bar 0.05 kg', c2: '0.05 kg sama dengan 50 g.' }); } },
kBahagi: { tj: '12.33 kg ÷ 18', sp: '5.2.5', hlm: 197, c: '12 tidak cukup. Tulis 0 dahulu.', m() { kira({ a: S2(`12.33 kg ÷ 18 = ${KT} g`), t: [nb('Tulis 12.33 sebagai 12.330', 30)], k: [bahagi(dp(3, 'kg'), 12330, 18)], j: '0.685 kg = 685 g', c2: 'Bahagi sehingga tiada baki.' }); } },
kMakarun: { tj: '100 Biji Makarun', sp: '5.2.5', hlm: 198, c: 'Semua 1.5 kg. Sebiji berapa gram?', m() {
  tukarKira({ g: `<div style="display:grid;grid-template-columns:repeat(20,24px);gap:3px">${Array.from({ length: 100 }, (_, i) => `<i style="width:24px;height:18px;border-radius:9px;background:${['#F7A6B8', '#C9A3F0', '#8FD36B', '#FFD98A'][i % 20 % 4]};border:2px solid #00000022"></i>`).join('')}</div>`, a: `${pr('1 1/2')} kg ÷ 100 = ${KT} g`, T: [tukarP(1, 1, 2, KG), ['1 500 g ÷ 100', '= 15 g']], j: 'Sebiji 15 g', k1: ['1 000 ÷ 2 = 500, kemudian 3 × 500.', 'Bahagi 100: titik ke kiri 2 tempat.', ''] });
} },
kCuba: { tj: 'Cuba Ini', sp: '5.2.5', hlm: 198, c: 'Kira dahulu. Kemudian pilih.', m() {
  soalF([['9 × 1.07 kg = ? kg', '9.63 kg', ['9.07 kg', '9.63 kg', '96.3 kg'], '9 × 107 = 963'], [pr('24 × 3 1/10 kg = ? g'), '74 400 g', ['7 440 g', '72 100 g', '74 400 g'], '24 × 3 100 g'], ['1 000 × 0.003 kg = ? g', '3 000 g', ['3 g', '30 g', '3 000 g'], '3 kg = 3 000 g'], ['10.2 kg ÷ 6 = ? kg', '1.7 kg', ['1.7 kg', '1.07 kg', '17 kg'], '102 ÷ 6 = 17'], [pr('7 3/4 kg ÷ 50 = ? g'), '155 g', ['15.5 g', '155 g', '1 550 g'], '7 750 g ÷ 50']]);
} },
ingat5: { tj: 'Ingat!', sp: '5.2.4', hlm: 196, c: 'Salin dalam buku.', m() { ingat(['Darab seperti <mark>nombor bulat</mark> dan letak titik', 'Bahagi: <mark>tambah 0</mark> sehingga tiada baki', `<span>${pr('1/2')} kg = <mark>500 g</mark></span> <span>${pr('1/4')} kg = <mark>250 g</mark></span>`, 'Tukar unit <mark>sebelum</mark> atau <mark>selepas</mark> mengira']); } },
/* 6 isi padu: tukar, tambah, tolak */
lBikar: { tj: 'Tuang ke Bikar', sp: '5.3.1', hlm: 199, c: '1 ℓ = 1 000 mℓ. Tekan butang.', m() {
  sasaran({ sisi: 1, lukis: v => bikar(v, 1.45), info: v => `${f(v)} mℓ = ${v / 1000} ℓ${v % 1000 ? ` = ${pcr(v, 1000)} ℓ` : ''}`, butang: [['− 100 mℓ', -100], ['+ 100 mℓ', 100]], v: 0, maks: 1000, sasar: [['0.3 ℓ', 300, '0.3 ℓ = 300 mℓ'], ['1/2 ℓ', 500, '0.5 ℓ sama dengan setengah liter.'], ['800 mℓ', 800, `800 mℓ = 0.8 ℓ`]] });
} },
lTukar: { tj: 'Perpuluhan dan Pecahan', sp: '5.3.1', hlm: 199, c: 'Isi padu sama, dua cara menulis.', m() {
  tukarKira({ a: `2 750 mℓ = ${KT} ℓ`, lbl: ['dalam perpuluhan', 'dalam pecahan'], T: [tukarK(2750, LM), [`2 750 mℓ = 2 000 mℓ + 750 mℓ`, pr('= 2 ℓ + [750|1 000] ℓ'), pr('= 2 3/4 ℓ')]], k1: ['Titik lompat 3 tempat ke kiri.', 'Asingkan 2 000 mℓ.', '750 ÷ 250 = 3 dan 1 000 ÷ 250 = 4', ''], j: `2.75 ℓ = ${pr('2 3/4')} ℓ`, c2: '42 ℓ 9 mℓ pula ialah 42.009 ℓ.' });
} },
lCat: { tj: 'Tiga Tin Cat', sp: '5.3.2', hlm: 201, c: 'Cat biru dan cat kuning. Jumlahnya?', m() { kira({ g: `<div class="baris" style="align-items:flex-end">${brg(G.tin(1.4, '#FFC21A'), `${pr('5 1/2')} ℓ`)}${brg(G.tin(1, '#3C6FD0'), '1.875 ℓ')}${brg(G.tin(.65, '#E0485A'), '125 mℓ')}</div>`, a: S2(`1.875 ℓ + ${pr('5 1/2')} ℓ = ${KT}`), k: [tambah(dp(3, 'ℓ'), 1875, 5500)], j: '7.375 ℓ', c2: 'Biru + merah: 1 875 mℓ + 125 mℓ = ?' }); } },
lTiga: { tj: 'Tambah Tiga Isi Padu', sp: '5.3.2', hlm: 202, c: 'Jadikan semua liter.', m() { tukarKira({ a: `9.27 ℓ + 13 ℓ 500 mℓ + ${pr('10 2/5')} ℓ = ${KT} ℓ`, T: [['13 ℓ 500 mℓ = 13.5 ℓ', `${pr('10 2/5')} ℓ = 10 ℓ + 0.4 ℓ`, '= 10.4 ℓ']], k: [tambah(dp(2, 'ℓ'), 927, 1350, 1040)], j: '33.17 ℓ', k1: ['2 ÷ 5 = 0.4', 'Titik perpuluhan selajur.'] }); } },
lBalang: { tj: 'Baki Jus', sp: '5.3.3', hlm: 203, c: 'Tuang 2.5 ℓ ke dalam jag. Tinggal berapa?', m() { tukarKira({ g: G.balang(.8, '#F0902A'), a: `${pr('10 1/4')} ℓ − 2.5 ℓ = ${KT}`, T: [[`${pr('10 1/4')} ℓ = 10 ℓ + 0.25 ℓ`, '= 10.25 ℓ']], k: [tolak(dp(2, 'ℓ'), 1025, 250)], j: 'Baki 7.75 ℓ', k1: ['1 ÷ 4 = 0.25'] }); } },
lTolak: { tj: 'Liter dan Mililiter', sp: '5.3.3', hlm: 204, c: 'mℓ tidak cukup? Tukar 1 ℓ.', m() { tukarKira({ a: `20 ℓ 35 mℓ − 0.948 ℓ − ${pr('16 1/8')} ℓ = ${KT}`, T: [['0.948 ℓ = 948 mℓ', `${pr('16 1/8')} ℓ = 16 ℓ 125 mℓ`]], k: [tolak(LM, 20035, 948), tolak(LM, 19087, 16125)], j: '2 ℓ 962 mℓ', maks: 190, k1: ['1 000 ÷ 8 = 125'], c2: '1 ℓ = 1 000 mℓ' }); } },
lCuba: { tj: 'Cuba Ini', sp: '5.3.3', hlm: 204, c: 'Samakan unit dahulu.', m() {
  soalF([['26 ℓ 40 mℓ = ? ℓ', '26.04 ℓ', ['26.004 ℓ', '26.04 ℓ', '26.4 ℓ'], '40 mℓ = 0.04 ℓ'], [pr('6 1/8 ℓ = ? mℓ'), '6 125 mℓ', ['6 018 mℓ', '6 125 mℓ', '6 180 mℓ'], '6 000 mℓ + 125 mℓ'], ['3.8 ℓ + 9.204 ℓ = ? ℓ', '13.004 ℓ', ['9.584 ℓ', '12.004 ℓ', '13.004 ℓ'], '3.800 + 9.204'], [pr('9/10 ℓ + 12 304 mℓ = ? ℓ'), '13.204 ℓ', ['12.394 ℓ', '13.204 ℓ', '21.304 ℓ'], '0.9 + 12.304'], ['7.025 ℓ − 629 mℓ = ? mℓ', '6 396 mℓ', ['6 396 mℓ', '6 496 mℓ', '7 396 mℓ'], '7 025 mℓ − 629 mℓ']]);
} },
ingat6: { tj: 'Ingat!', sp: '5.3.1', hlm: 199, c: 'Salin dalam buku.', m() { ingat(['<span>1 ℓ = <mark>1 000 mℓ</mark></span>', '<span>ℓ ke mℓ: <mark>× 1 000</mark></span> <span>mℓ ke ℓ: <mark>÷ 1 000</mark></span>', `<span>${pr('1/5')} ℓ = <mark>200 mℓ</mark></span> <span>${pr('1/8')} ℓ = <mark>125 mℓ</mark></span>`, '<mark>Samakan unit</mark> dahulu']); } },
/* 7 isi padu: darab dan bahagi */
mKultur: { tj: '5 Botol Susu Kultur', sp: '5.3.4', hlm: 205, c: 'Sebotol 0.08 ℓ.', m() { kira({ g: `<div class="baris">${Array.from({ length: 5 }, () => G.botolk(1, '#FFF3E0')).join('')}</div>`, a: S2(`5 × 0.08 ℓ = ${KT}`), k: [darab(dp(2, 'ℓ'), 8, 5)], j: '0.4 ℓ', c2: '0.40 sama dengan 0.4.' }); } },
mKotak: { tj: '48 Cawan Air', sp: '5.3.4', hlm: 205, c: 'Secawan 0.23 ℓ. Jawapan dalam mℓ.', m() { kira({ a: S2(`48 × 0.23 ℓ = ${KT} mℓ`), k: [darab2(dp(2, 'ℓ'), 23, 48)], j: '11.04 ℓ = 11 040 mℓ', c2: 'Atau tukar dahulu: 48 × 230 mℓ' }); } },
mPecah: { tj: 'Darab dengan Pemansuhan', sp: '5.3.4', hlm: 205, c: 'Pangkas dahulu, kemudian darab.', m() {
  tukarKira({ a: '', lbl: [`10 × ${pr('1 3/5')} ℓ = ? ℓ`, `1 000 × ${pr('1/2')} ℓ = ? mℓ`], T: [[`10 × ${pr('8/5')} ℓ`, `= ${ms(10, 2)} × ${pr(`[8|${ms(5, 1, 1)}]`)} ℓ`, '= 16 ℓ'], [`${ms('1 000', 500)} × ${pr(`[1|${ms(2, 1, 1)}]`)} ℓ`, '= 500 ℓ', '= 500 000 mℓ']], k1: ['10 ÷ 5 = 2', '2 × 8 = 16', '1 000 ÷ 2 = 500', '', 'Liter ke mililiter: darab 1 000.'], j: '16 ℓ dan 500 000 mℓ' });
} },
mSup: { tj: '4 Mangkuk Sup', sp: '5.3.5', hlm: 207, c: '2.5 ℓ dituang sama banyak.', m() { kira({ g: `<div class="baris">${Array.from({ length: 4 }, () => G.mangkuk(1.2)).join('')}</div>`, a: S2(`2.5 ℓ ÷ 4 = ${KT}`), t: [nb('Tulis 2.5 sebagai 2.500', 30)], k: [bahagi(dp(3, 'ℓ'), 2500, 4)], j: 'Semangkuk 0.625 ℓ', c2: 'Semak: 4 × 0.625 ℓ = 2.5 ℓ' }); } },
mBahagi: { tj: '6.93 ℓ ÷ 15', sp: '5.3.5', hlm: 207, c: 'Jawapan dalam mℓ.', m() { kira({ a: S2(`6.93 ℓ ÷ 15 = ${KT} mℓ`), t: [nb('6 tidak cukup. Tulis 0 dahulu.', 30)], k: [bahagi(dp(3, 'ℓ'), 6930, 15)], j: '0.462 ℓ = 462 mℓ', c2: 'Atau 6 930 mℓ ÷ 15 = 462 mℓ' }); } },
mMadu: { tj: 'Darab dan Bahagi Pantas', sp: '5.3.5', hlm: 208, c: 'Darab ke kanan. Bahagi ke kiri.', m() { lompat([['2500', 4, -2, '2 500 mℓ ÷ 100', 'mℓ', brg(G.botolk(.7, '#F0B04A'), 'madu mini')], ['0048', 4, -3, '48 ℓ ÷ 1 000', 'ℓ'], ['040', 1, 2, '100 × 0.4 ℓ', 'ℓ'], ['0439', 3, -2, '43.9 ℓ ÷ 100', 'ℓ']]); } },
mCuba: { tj: 'Cuba Ini', sp: '5.3.5', hlm: 208, c: 'Kira dahulu. Kemudian pilih.', m() {
  soalF([['16 × 0.39 ℓ = ? ℓ', '6.24 ℓ', ['0.624 ℓ', '6.24 ℓ', '62.4 ℓ'], '16 × 39 = 624'], [pr('48 × 2 1/4 ℓ = ? mℓ'), '108 000 mℓ', ['10 800 mℓ', '96 250 mℓ', '108 000 mℓ'], '48 × 2 250 mℓ'], ['1.2 ℓ ÷ 4 = ? ℓ', '0.3 ℓ', ['0.03 ℓ', '0.3 ℓ', '3 ℓ'], '12 ÷ 4 = 3'], [pr('25 1/4 ℓ ÷ 50 = ? mℓ'), '505 mℓ', ['50.5 mℓ', '505 mℓ', '550 mℓ'], '25 250 mℓ ÷ 50'], ['31 ℓ 800 mℓ ÷ 1 000 = ? mℓ', '31.8 mℓ', ['3.18 mℓ', '31.8 mℓ', '318 mℓ'], '31 800 mℓ ÷ 1 000']]);
} },
ingat7: { tj: 'Ingat!', sp: '5.3.4', hlm: 206, c: 'Salin dalam buku.', m() { ingat(['<span>Darab: <mark>pangkas</mark> jika ada pecahan</span>', '<span>Bahagi: nombor tidak cukup, <mark>tulis 0</mark></span>', '<span>2.5 ℓ = <mark>2.500 ℓ</mark> supaya boleh terus bahagi</span>', '<span>0.462 ℓ = <mark>462 mℓ</mark></span>']); } },
/* 8 selesaikan masalah */
sTali: { tj: 'Tiga Utas Tali', sp: '5.4.1', hlm: 210, c: 'Jumlah panjang, dalam cm?', m() { tukarKira({ g: `<div class="brh">${[['12 cm', 12, AS], [pr('1/5 m'), 20, BI], ['0.16 m', 16, HJ]].map(([t, w, c]) => `<span style="width:${w * 9.5}px;background:${c}">${t}</span>`).join('')}</div>`, a: `12 cm + ${pr('1/5')} m + 0.16 m = ${KT} cm`, T: [[tukarP(0, 1, 5, MC).join(' '), tukarD(.16, MC).join(' ')]], k: [tambah(un('cm'), 12, 20, 16)], j: '48 cm', maks: 200, k1: ['Titik lompat 2 tempat.'], c2: 'Beza terpanjang dan terpendek: 20 − 12 = 8 cm' }); } },
sAshley: { tj: 'Ke Sekolah', sp: '5.4.1', hlm: 211, c: 'Ashley 3 kali jarak Jeera.', m() {
  kira({ g: `<svg class="gb" width="560" height="92" viewBox="0 0 660 108" role="img" aria-label="Rajah bar Ashley tiga bahagian, Jeera satu bahagian">${teks(76, 38, 'Ashley', 27)}${teks(76, 92, 'Jeera', 27)}${[0, 1, 2].map(i => `<rect x="${150 + i * 150}" y="6" width="150" height="46" fill="#D9C2F5" stroke="${DK}" stroke-width="3"/>`).join('')}<rect x="150" y="60" width="150" height="46" fill="#FFE27A" stroke="${DK}" stroke-width="3"/>${teks(225, 94, '?', 32)}</svg>`, a: `${pr('8 1/4')} km ÷ 3 = ${KT} m`, t: [nb(`${pr('8 1/4')} km = 8.25 km = ${f(8250)} m`, 34)], k: [bahagi(un('m'), 8250, 3)], j: 'Rumah Jeera 2 750 m' });
} },
sKitar: { tj: 'Kempen Kitar Semula', sp: '5.4.1', hlm: 211, c: 'Kertas 12 kali jisim tin 4.67 kg.', m() { kira({ g: `<div class="baris">${brg(G.tin(.9, '#8895AE'), 'tin 4.67 kg')}${brg(G.kertas(.9), 'kertas ? g')}</div>`, a: `12 × 4.67 kg = ${KT} g`, t: [nb('4.67 kg = 4 670 g', 34)], k: [darab2(un('g'), 4670, 12)], j: '56 040 g', c2: 'Semak: 56 040 ÷ 12 = 4 670' }); } },
sBotol: { tj: 'Puan Ani Membeli', sp: '5.4.1', hlm: 212, c: '10 botol setiap barang. Pilih 2, jumlah 7 ℓ.', m() {
  const X = [['susu kurma', '200 mℓ', 200, '#FFF3E0'], ['jus delima', '0.25 ℓ', 250, '#D1457A'], ['minyak zaitun', pr('1/2') + ' ℓ', 500, '#8FB03A'], ['pencuci tangan', '450 mℓ', 450, '#7CCBF5']], p = new Set(), dapat = new Set();
  papar(`<div class="baris">${X.map(([n, t, v, w], i) => `<button type="button" class="kad btl" data-i="${i}" style="width:262px;height:290px;font-size:29px;display:grid;align-content:space-between;justify-items:center;gap:6px;padding:12px">${G.botolk(1, w)}${n}<b>${t}</b><span class="hrg">10 botol = ${v / 100} ℓ</span></button>`).join('')}</div>`); const h = papar('<div class="hasil" style="min-width:640px">Tekan dua barang</div>');
  klik('.btl', (b, i) => { if (p.size === 2) { p.clear(); P.querySelectorAll('.btl').forEach(x => x.style.outline = ''); } if (p.has(i)) { p.delete(i); b.style.outline = ''; return; } p.add(i); b.style.outline = '7px solid #E0303F'; ton(500 + p.size * 80); const v = [...p].map(k => X[k][2] / 100), s = v.reduce((a, c) => a + c, 0); h.textContent = `${v.join(' ℓ + ')} ℓ${v.length > 1 ? ` = ${bul(s)} ℓ` : ''}`;
    if (p.size === 2) { if (Math.abs(s - 7) < 1e-9) { dapat.add([...p].sort().join()); if (dapat.size === 2) { h.textContent = '2 ℓ + 5 ℓ = 7 ℓ atau 2.5 ℓ + 4.5 ℓ = 7 ℓ'; siap('Ada dua jawapan!'); } else betul('Betul! Ada satu lagi jawapan. Cari!'); } else silap(s > 7 ? 'Terlebih 7 ℓ. Tekan semula.' : 'Kurang 7 ℓ. Tekan semula.'); } });
} },
sTimbang: { tj: 'Jisim Sebiji Bola', sp: '5.4.1', hlm: 213, c: 'Penimbang seimbang. Semua bola sama.', m() {
  const bl = (n, x, y) => Array.from({ length: n }, (_, i) => `<circle cx="${x + i % 4 * 40}" cy="${y - Math.floor(i / 4) * 40}" r="19" fill="#E0303F" stroke="${DK}" stroke-width="3"/>`).join(''), g = (a, b) => `<svg class="gb" width="900" height="250" viewBox="0 0 900 250" role="img" aria-label="${a} biji bola seimbang dengan ${b} biji bola dan 2.1 kg"><path d="M60 170h780" stroke="${DK}" stroke-width="12" stroke-linecap="round"/><path d="M450 176l-46 66h92z" fill="${DK}"/><path d="M110 148h220l-14 16H124zM570 148h240l-14 16H584z" fill="#8895AE"/>${bl(a, 160, 127)}${b ? bl(b, 610, 127) : ''}<rect x="660" y="66" width="120" height="80" fill="#fff" stroke="${DK}" stroke-width="4"/>${teks(720, 116, '2.1 kg', 32)}</svg>`;
  belajar([() => papar(`<div class="tb">${g(8, 1)}</div>`), () => { P.querySelector('.tb').innerHTML = g(7, 0); cakap('Buang sebiji bola di kiri dan di kanan.'); }, () => { papar(H('7 biji bola = 2.1 kg')); cakap('Masih seimbang. Kini mudah!'); }, () => { P.lastElementChild.innerHTML = '2.1 kg ÷ 7 = 0.3 kg'; cakap('21 ÷ 7 = 3'); }, () => { P.lastElementChild.innerHTML = 'Sebiji bola 0.3 kg = 300 g'; cakap('Kilogram ke gram: darab 1 000.'); }]);
} },
sDawai: { tj: 'Bentuk daripada Dawai', sp: '5.4.1', hlm: 215, c: 'Semua sisi sama panjang.', m() {
  const pl = n => { const r = 110, a0 = n === 4 ? -Math.PI / 4 : -Math.PI / 2; return `<svg class="gb" width="260" height="250" viewBox="0 0 260 250" role="img" aria-label="${n === 5 ? 'pentagon sekata' : 'segi empat sama'}"><path d="M${Array.from({ length: n }, (_, i) => `${(130 + r * Math.cos(a0 + i * 2 * Math.PI / n)).toFixed(2)} ${(128 + r * Math.sin(a0 + i * 2 * Math.PI / n)).toFixed(2)}`).join('L')}z" fill="#fff" stroke="#E0303F" stroke-width="8" stroke-linejoin="round"/></svg>`; };
  soalSisi(brg(pl(5), 'Jacky: dawai 125 mm'), [['Dawai Jacky dalam cm?', '12.5 cm', ['1.25 cm', '12.5 cm', '1 250 cm'], '125 ÷ 10'], ['Sisi pentagon sekata?', '2.5 cm', ['2.5 cm', '3.1 cm', '25 cm'], '12.5 ÷ 5', brg(pl(5), 'Dawai Jacky 12.5 cm')], ['Dawai Farah kurang 0.5 cm. Panjangnya?', '12 cm', ['7.5 cm', '12 cm', '13 cm'], '12.5 − 0.5', brg(pl(4), 'Dawai Jacky 12.5 cm')], ['Sisi segi empat sama?', '3 cm', ['2.4 cm', '3 cm', '4 cm'], '12 ÷ 4', brg(pl(4), 'Dawai Farah 12 cm')]]);
} },
sCuba: { tj: 'Cuba Ini', sp: '5.4.1', hlm: 213, c: 'Garis maklumat penting.', m() {
  soalF([[nb(`Kain putih ${pr('20 3/4')} m. Batik lebih 1.5 m. Panjang batik (cm)?`), '2 225 cm', ['1 925 cm', '2 225 cm', '22 250 cm'], '20.75 + 1.5 = 22.25'], [nb('Rumah Ajay 19.7 km dari rumah Azam. 2 kali ulang-alik. Jumlah jarak?'), '78 800 m', ['39 400 m', '78 800 m', '7 880 m'], '4 × 19.7 km'], [nb(`Air ${pr('3 1/2')} ℓ untuk 30 gelas. Setiap gelas 150 mℓ. Benarkah?`), 'Palsu', ['Benar', 'Palsu'], '30 × 150 mℓ = 4 500 mℓ'], [nb('96 botol air berjumlah 24 ℓ. Isi padu sebotol?'), '1/4 ℓ', ['1/4 ℓ', '1/2 ℓ', '4 ℓ'], '24/96 = 1/4'], [nb('Kek lobak merah 1.2 kg. Kek strawberi 50 g lebih. Jisimnya?'), '1.25 kg', ['1.205 kg', '1.25 kg', '1.7 kg'], '50 g = 0.05 kg']]);
} },
ingat8: { tj: 'Ingat!', sp: '5.4.1', hlm: 210, c: 'Salin dalam buku.', m() { ingat(['<mark>Fahami soalan</mark> apa diberi, unit apa?', '<mark>Fikir cara</mark> lukis gambar rajah', '<mark>Selesaikan</mark> samakan unit dahulu', '<mark>Semak</mark> guna operasi songsang']); } }
};
const AS = '#FFD98A', BI = '#BFD9FF', HJ = '#C9F2C2';
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Tukar Unit Panjang', w: '#8FD8F7', i: 'cm → mm', s: ['uBaris', 'uTangga', 'uTitik', 'uPecah', 'uCampur', 'uCuba', 'ingat1'] },
  { nama: 'Tambah dan Tolak Panjang', w: '#FFC4D6', i: 'm + −', s: ['pTali', 'pTiga', 'pJalan', 'pRobot', 'pJambatan', 'pTolak', 'pCuba', 'ingat2'] },
  { nama: 'Darab dan Bahagi Panjang', w: '#BFE8A8', i: 'm × ÷', s: ['dBingkai', 'dDua', 'dAiman', 'dSyiling', 'dBenang', 'dJalan', 'dCuba', 'ingat3'] },
  { nama: 'Jisim: Tukar, Tambah, Tolak', w: '#FFD98A', i: 'kg + −', s: ['jTimbang', 'jJadual', 'jBeg', 'jTiga', 'jResipi', 'jTolak', 'jCuba', 'ingat4'] },
  { nama: 'Jisim: Darab dan Bahagi', w: '#E3CCFF', i: 'kg × ÷', s: ['kHazel', 'kKerepek', 'kKucing', 'kCoklat', 'kBahagi', 'kMakarun', 'kCuba', 'ingat5'] },
  { nama: 'Isi Padu Cecair: Tukar, Tambah, Tolak', w: '#A9E4E8', i: 'ℓ + −', s: ['lBikar', 'lTukar', 'lCat', 'lTiga', 'lBalang', 'lTolak', 'lCuba', 'ingat6'] },
  { nama: 'Isi Padu Cecair: Darab dan Bahagi', w: '#BFD9FF', i: 'ℓ × ÷', s: ['mKultur', 'mKotak', 'mPecah', 'mSup', 'mBahagi', 'mMadu', 'mCuba', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFD3B8', i: '?', s: ['sTali', 'sAshley', 'sKitar', 'sBotol', 'sTimbang', 'sDawai', 'sCuba', 'ingat8'] }
];
mulaNota();
