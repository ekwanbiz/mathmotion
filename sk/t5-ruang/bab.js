'use strict';
/* Tahun 5 · Bab 6: Ruang. Buku teks hlm 217–234.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 5 · Bab 6', tajuk: 'Ruang' };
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
/* ---------- slaid: rajah di kiri, kira baris demi baris di kanan ---------- */
function kiraB(o) {
  const e = papar(`<div class="kr"><div class="kk" style="max-width:${o.w || 520}px">${o.g ? muat(o.g, o.w || 520) : ''}</div><div style="display:grid;gap:18px;justify-items:center"><div class="gr">${o.L.map(h => `<div class="ln tutupL">${pr(h)}</div>`).join('')}</div><div class="jw tutupL">${H(pr(o.j))}</div></div></div>`), ln = [...e.querySelectorAll('.ln')];
  ln[0].classList.remove('tutupL');
  belajar([() => { }, ...ln.slice(1).map((x, i) => () => { x.className = 'ln muncul'; if (o.k[i]) cakap(pr(o.k[i])); }), () => { e.querySelector('.jw').className = 'jw muncul'; cakap(o.c2 || 'Sebut jawapannya bersama-sama!'); }]);
}
/* ---------- aktiviti: gerakkan hingga sampai sasaran ---------- */
function sasaran({ lukis, info, butang, sasar, v, maks, sisi }) {
  let q = 0, tahan = false; const ini = kini, k = sisi ? papar('<div class="kr" style="gap:44px"><div class="ssr"></div><div class="ssk"></div></div>') : P, tm = (h, x) => { x.insertAdjacentHTML('beforeend', h); return x.lastElementChild; }, ka = sisi ? k.lastElementChild : P, t = tm('<div class="tny sst" style="font-size:42px"></div>', ka), g = tm('<div class="sasg"></div>', ka), b = tm(`<div class="baris">${butang.map(([n, d]) => `<button type="button" class="kad kata btg" data-d="${d}" style="background:${d > 0 ? '#C9F2C2' : '#FFC4D6'}">${n}</button>`).join('')}</div>`, ka);
  const l = () => { t.innerHTML = q < sasar.length ? `Tunjuk ${pr(sasar[q][0])}` : 'Semua sasaran siap!'; if (sisi) k.firstElementChild.innerHTML = lukis(v); g.innerHTML = `${sisi ? '' : lukis(v)}<div class="hasil" style="min-width:${sisi ? 440 : 560}px">${info(v)}</div>`; }; l();
  b.querySelectorAll('.btg').forEach(e => e.onclick = () => { const d = +e.dataset.d; if (tahan) return; if (v + d < 0 || v + d > maks) return silap('Sudah sampai hujung.'); v += d; l(); ton(420 + v / maks * 400);
    if (q < sasar.length && v === sasar[q][1]) { if (++q === sasar.length) { l(); siap(sasar[q - 1][2]); } else { betul(sasar[q - 1][2]); tahan = true; setTimeout(() => { if (kini === ini) { tahan = false; l(); } }, 1500); } } });
}
const beza = (a, b) => [b[0] - a[0], b[1] - a[1]];
const darjah = (A, i) => { const n = A.length, u = beza(A[i], A[(i + n - 1) % n]), v = beza(A[i], A[(i + 1) % n]); return Math.round(Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 1800 / Math.PI) / 10; };
const TG = '#1668B8', TR = '#1F7A3A', CK = '#C4006E', wS = d => d === 90 ? TG : d < 90 ? TR : CK;
// tanda sudut: petak kecil jika sudut tegak, lengkung jika tidak
function tSudut(A, i, r = 34, w) {
  const n = A.length, d = darjah(A, i), k = p => { const u = beza(A[i], p), L = Math.hypot(...u); return u.map(x => x / L); }, u = k(A[(i + n - 1) % n]), v = k(A[(i + 1) % n]), [x, y] = A[i], c = w || wS(d), q = d === 90 ? r * .75 : r;
  const p1 = [x + u[0] * q, y + u[1] * q], p2 = [x + v[0] * q, y + v[1] * q];
  return `<path class="muncul" d="${d === 90 ? `M${p1}L${p1[0] + v[0] * q},${p1[1] + v[1] * q}L${p2}L${x},${y}z` : `M${x},${y}L${p1}A${q},${q} 0 0 ${u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0} ${p2}z`}" fill="${c}" fill-opacity=".45" stroke="${c}" stroke-width="4"/>`;
}
const pg = (A, w, t = 5) => `<polygon points="${A.map(p => p.map(v => +v.toFixed(2)).join(',')).join(' ')}" fill="${w}" stroke="${DK}" stroke-width="${t}" stroke-linejoin="round"/>`;
const pst = A => A.reduce((s, p) => [s[0] + p[0] / A.length, s[1] + p[1] / A.length], [0, 0]);
// arah keluar dari sisi i
const luar = (A, i) => { const a = A[i], b = A[(i + 1) % A.length], [dx, dy] = beza(a, b), L = Math.hypot(dx, dy), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], c = pst(A); let n = [dy / L, -dx / L]; if ((m[0] - c[0]) * n[0] + (m[1] - c[1]) * n[1] < 0) n = [-n[0], -n[1]]; return { m, n, t: [dx / L, dy / L] }; };
const sama = (A, i, k = 1) => { const { m, n, t } = luar(A, i); return Array.from({ length: k }, (_, j) => { const o = (j - (k - 1) / 2) * 9; return grs(m[0] + t[0] * o - n[0] * 11, m[1] + t[1] * o - n[1] * 11, m[0] + t[0] * o + n[0] * 11, m[1] + t[1] * o + n[1] * 11, '#E0303F', 4); }).join(''); };
const ukur = (A, i, s, o = 34, z = 27, w = DK) => { const { m, n } = luar(A, i), lb = String(s).length * z * .29; return teks(m[0] + n[0] * (o + Math.abs(n[0]) * lb * .8), m[1] + n[1] * o + 10, s, z, w); };
const svg = (w, h, isi, s = 1, nm = 'Rajah') => `<svg class="gb" width="${w * s}" height="${h * s}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${nm}">${isi}</svg>`;
const segi = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const sekata = (n, x, y, sisi) => { const R = sisi / 2 / Math.sin(Math.PI / n), a0 = Math.PI / 2 + Math.PI / n; return Array.from({ length: n }, (_, i) => [x + R * Math.cos(a0 + i * 2 * Math.PI / n), y + R * Math.sin(a0 + i * 2 * Math.PI / n)]); };
const petakG = (x, y, c, r, s, w = '#fff') => `<rect x="${x}" y="${y}" width="${c * s}" height="${r * s}" fill="${w}"/><path d="${Array.from({ length: c + 1 }, (_, i) => `M${x + i * s} ${y}v${r * s}`).join('')}${Array.from({ length: r + 1 }, (_, i) => `M${x} ${y + i * s}h${c * s}`).join('')}" stroke="#B8C4D6" stroke-width="2.5"/>`;
// segi tiga: tapak b, tinggi h, puncak pada jarak p dari kiri (x, y = penjuru kiri bawah)
const tiga = (x, y, b, h, p) => [[x, y], [x + p, y - h], [x + b, y]];
const campur = (h, k, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - f) + k * f).toString(16).padStart(2, '0')).join(''), terang = h => campur(h, 255, .45), gelap = h => campur(h, 0, .22);
/* ---------- kubus unit: projeksi serong, dilukis dari belakang ke depan ---------- */
const SX = .5, SY = .36;
function kubus(p, l, t, s, { ada = p * l * t, urut = 'lapis', w = '#5AB4F0' } = {}) { // lapis: penuhkan lapisan bawah dahulu
  const W = p * s + l * s * SX + 8, Hh = t * s + l * s * SY + 8, C = []; let n = 0;
  for (let z = 0; z < t; z++) for (let y = 0; y < l; y++) for (let x = 0; x < p; x++) if (n++ < ada) C.push([x, l - 1 - y, z]);
  C.sort((a, b) => b[1] - a[1] || a[2] - b[2] || a[0] - b[0]); // y = jauh ke belakang
  const isi = C.map(([x, y, z]) => { const X = 4 + x * s + y * s * SX, Y = Hh - 4 - (z + 1) * s - y * s * SY, dx = s * SX, dy = s * SY; return `<g stroke="${DK}" stroke-width="2.5" stroke-linejoin="round"><path d="M${X} ${Y}h${s}v${s}h${-s}z" fill="${w}"/><path d="M${X} ${Y}l${dx} ${-dy}h${s}l${-dx} ${dy}z" fill="${terang(w)}"/><path d="M${X + s} ${Y}l${dx} ${-dy}v${s}l${-dx} ${dy}z" fill="${gelap(w)}"/></g>`; }).join('');
  return { w: W, h: Hh, isi, n: C.length };
}
// kuboid pejal p x l x t dengan ukuran; k piksel setiap unit
function kuboid(p, l, t, k, w, L, { nm = '', mT = '', s = 1 } = {}) { // L: [panjang, lebar, tinggi]
  const a = p * k, b = l * k * SX, c = l * k * SY, h = t * k, x = 20, y = 16 + c, W = x + a + b + (L[2] || L[1] ? 118 : 20), Hh = y + h + 50;
  return svg(W, Hh, `<g stroke="${DK}" stroke-width="4" stroke-linejoin="round"><path d="M${x} ${y}h${a}v${h}h${-a}z" fill="${w}"/><path d="M${x} ${y}l${b} ${-c}h${a}l${-b} ${c}z" fill="${mT || terang(w)}"/><path d="M${x + a} ${y}l${b} ${-c}v${h}l${-b} ${c}z" fill="${gelap(w)}"/></g>${teks(x + a / 2, y + h / 2 + 13, nm, 38, '#fff')}${L[0] ? teks(x + a / 2, y + h + 38, L[0], 27) : ''}${L[1] ? teks(x + a + b / 2 + 14, y + h - c / 2 + 30, L[1], 27, DK, 'start') : ''}${L[2] ? teks(x + a + b + 12, y - c + h / 2 + 8, L[2], 27, DK, 'start') : ''}`, s, `Kuboid ${L.filter(Boolean).join(', ')}`);
}
/* ---------- soalan dengan rajah berubah. Q: [rajah, soalan, jawapan, pilihan, petunjuk] ---------- */
const muat = (g, mw = 600, mh = 400) => { // kotak rajah ikut lukisan sebenar, supaya label tidak terpotong
  const d = document.createElement('div'); d.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden'; d.innerHTML = g; document.body.append(d);
  d.querySelectorAll('svg[role=img]').forEach(s => { const v = s.viewBox.baseVal, k = s.getAttribute('width') / v.width, b = s.getBBox(), w = b.width + 20, h = b.height + 20, q = Math.min(k, mw / w, mh / h); s.setAttribute('viewBox', `${b.x - 10} ${b.y - 10} ${w} ${h}`); s.setAttribute('width', w * q); s.setAttribute('height', h * q); });
  const r = d.innerHTML; d.remove(); return r;
};
const soalR = Q => { const G = Q.map(q => muat(q[0], 690)); soalSisi(G[0], Q.map(([, t, j, p, x], i) => [t, j, p, x, G[i]])); };
const un = u => ({ u: [u] });
const NAMA = { 3: 'segi tiga sama sisi', 4: 'segi empat sama', 5: 'pentagon', 6: 'heksagon', 7: 'heptagon', 8: 'oktagon' }, WP = { 3: '#FFD98A', 4: '#FFC4D6', 5: '#BFD9FF', 6: '#C9F2C2', 7: '#E3CCFF', 8: '#A9E4E8' };
const sdt = n => 180 - 360 / n, ppj = n => n * (n - 3) / 2, tDar = n => n === 7 ? 'hampir 129°' : `${sdt(n)}°`;
// poligon sekata pusat (x, y), jejari R, penjuru pertama pada arah a darjah
const pol = (n, x, y, R, a = -90) => Array.from({ length: n }, (_, i) => { const t = (a + i * 360 / n) * Math.PI / 180; return [x + R * Math.cos(t), y + R * Math.sin(t)]; });
const garisA = (p, q, w = '#E0303F', t = 4, d = '') => `<path d="M${p}L${q}" stroke="${w}" stroke-width="${t}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const paksi = (n, x, y, R) => Array.from({ length: n }, (_, i) => { const t = (-90 + i * 180 / n) * Math.PI / 180, c = Math.cos(t) * (R + 14), s = Math.sin(t) * (R + 14); return garisA([x - c, y - s], [x + c, y + s], '#E0303F', 4, '10 7'); }).join('');
const pasangP = n => { const L = []; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (i || j < n - 1) L.push([i, j]); return L; };
/* ---------- protraktor: pusat (0, 0), jejari 300; skala dalam dari kanan, skala luar dari kiri ---------- */
const arah = (d, r) => [r * Math.cos(d * Math.PI / 180), -r * Math.sin(d * Math.PI / 180)].map(v => +v.toFixed(2)); // d darjah lawan jam dari kanan
const protr = (j, z1, z2, r1, r2) => { let s = ''; for (let d = 0; d <= 180; d++) s += `M${arah(d, 298)}L${arah(d, d % 5 ? 288 : d % 10 ? 284 : 280)}`;
  const no = (d, t, r, z, w) => { const [x, y] = arah(d, r); return `<text x="${x}" y="${y}" font-size="${z}" fill="${w}" text-anchor="middle" dominant-baseline="central" letter-spacing="-.6" transform="rotate(${90 - d} ${x} ${y})">${t}</text>`; };
  return `<path d="M-300 0A300 300 0 0 1 300 0V22H-300z" fill="#DDF2FF" fill-opacity=".72" stroke="#3C8DDB" stroke-width="3"/><path d="${s}" stroke="${DK}" stroke-width="1.6"/><path d="M-300 0H300" stroke="${DK}" stroke-width="2.5"/>${Array.from({ length: 180 / j + 1 }, (_, i) => no(i * j, 180 - i * j, r1, z1, '#23304A') + no(i * j, i * j, r2, z2, '#1668B8')).join('')}<circle r="6" fill="#E0303F"/>`; }, PROT = protr(10, 22.5, 21.5, 265, 238), PROT20 = protr(20, 34, 33.5, 262, 222);
// poligon dengan penjuru A di pusat protraktor, satu sisi atas garis asas. kiri: sisi mendatar ke kiri
const polA = (n, s, kiri) => { let x = 0, y = 0, d = 0; const A = []; for (let i = 0; i < n; i++) { A.push([kiri ? -x : x, y]); x += s * Math.cos(d); y -= s * Math.sin(d); d += 2 * Math.PI / n; } return A; };
const lkg = (d, r = 62, w = '#E0303F') => `<path d="M${arah(0, r)}A${r} ${r} 0 0 0 ${arah(d, r)}" fill="none" stroke="${w}" stroke-width="6"/>`;
/* ---------- pepejal: prisma dengan muka hadapan P (senarai [x, z]) dan lebar l ---------- */
function prisma(P1, l, k, w, x0 = 0, y0 = 0) { // koordinat unit; (x0, y0) piksel penjuru kiri bawah hadapan
  const b = l * k * SX, c = l * k * SY, Q = P1.map(([x, z]) => [x0 + x * k, y0 - z * k]), F = [];
  Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length], [dx, dy] = beza(p, q); if (dx < 0) F.push([p[0] - p[1], p, q, terang(w)]); else if (dy < 0) F.push([p[0] - q[1], p, q, gelap(w)]); }); // P melawan jam: atas ke kiri, kanan ke atas
  F.sort((m, n) => m[0] - n[0]);
  return `<g stroke="${DK}" stroke-width="3.5" stroke-linejoin="round">${F.map(([, p, q, f1]) => `<path d="M${p}L${q}L${q[0] + b},${q[1] - c}L${p[0] + b},${p[1] - c}z" fill="${f1}"/>`).join('')}<path d="M${Q.join('L')}z" fill="${w}"/></g>`;
}
const kotakP = (x, z, p, t) => [[x, z], [x + p, z], [x + p, z + t], [x, z + t]];
// kubus unit daripada senarai [x, y, z]
function kubusL(L, s, w) {
  const C1 = [...L].sort((a, b) => b[1] - a[1] || a[2] - b[2] || a[0] - b[0]), mx = Math.max(...L.map(c => c[0])) + 1, my = Math.max(...L.map(c => c[1])) + 1, mz = Math.max(...L.map(c => c[2])) + 1, W = mx * s + my * s * SX + 8, Hh = mz * s + my * s * SY + 8;
  return svg(W, Hh, C1.map(([x, y, z, c]) => { const X = 4 + x * s + y * s * SX, Y = Hh - 4 - (z + 1) * s - y * s * SY, dx = s * SX, dy = s * SY, k = c || w; return `<g stroke="${DK}" stroke-width="2" stroke-linejoin="round"><path d="M${X} ${Y}h${s}v${s}h${-s}z" fill="${k}"/><path d="M${X} ${Y}l${dx} ${-dy}h${s}l${-dx} ${dy}z" fill="${terang(k)}"/><path d="M${X + s} ${Y}l${dx} ${-dy}v${s}l${-dx} ${dy}z" fill="${gelap(k)}"/></g>`; }).join(''), 1, `${L.length} kubus unit`);
}
const kotakU = (x0, y0, z0, p, l, t, c) => { const L = []; for (let x = 0; x < p; x++) for (let y = 0; y < l; y++) for (let z = 0; z < t; z++) L.push([x0 + x, y0 + y, z0 + z, c]); return L; };
const jl = (...a) => a.reduce((x, y) => x + y, 0), nb = (t, z = 34) => `<span style="font-size:${z}px">${t}</span>`;
/* ---------- rajah bentuk gabungan (k piksel setiap unit) ---------- */
const R1 = { // perimeter
  penanda: (() => { const R = 118, X = 330, Y = 160, h = pol(6, X, Y, R), d = R * Math.sqrt(3) / 2; return { h, t: [[X - d, Y - R / 2], [X - 2 * d, Y], [X - d, Y + R / 2]] }; })(), // penjuru h: 0 atas, ikut jam; sisi 4 (kiri) dikongsi
};
const lbl = (x, y, t, w = DK, z = 26) => teks(x, y, t, z, w), anak = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), h = (x, y, s) => `M${x + s * 11 * Math.cos(a + .5)} ${y + s * 11 * Math.sin(a + .5)}L${x} ${y}L${x + s * 11 * Math.cos(a - .5)} ${y + s * 11 * Math.sin(a - .5)}`; return `<path d="M${x1} ${y1}L${x2} ${y2}${h(x1, y1, 1)}${h(x2, y2, -1)}" stroke="#E0303F" stroke-width="3" fill="none"/>`; };
const oktagonEmpat = () => { const k = 24, s = 4 * k, a = s / Math.SQRT2, x = 60, y = 46, O = [[x + a, y], [x + a + s, y], [x + 2 * a + s, y + a], [x + 2 * a + s, y + a + s], [x + a + s, y + 2 * a + s], [x + a, y + 2 * a + s], [x, y + a + s], [x, y + a]], E = segi(x + 2 * a + s, y + a, 10 * k, 10 * k); return svg(620, 380, pg(O, '#F2606E') + pg(E, '#C9A3F0') + [0, 1, 4, 5, 6, 7].map(i => ukur(O, i, '4 m', 22, 23)).join('') + ukur(O, 3, '4 m', -40, 23, '#fff') + ukur(E, 0, '10 m', 20, 24) + ukur(E, 1, '10 m', 20, 24) + ukur(E, 2, '10 m', 24, 24) + anak(E[0][0] + 14, y + a + s, E[0][0] + 14, y + a + 10 * k) + lbl(E[0][0] + 50, y + a + s + 80, '6 m'), 1, 'Oktagon sekata sisi 4 m bercantum dengan segi empat sama sisi 10 m'); };
const lorekPentagon = (s = 1) => { const k = 38, A = sekata(5, 190, 178, 6 * k), yb = A[0][1], xc = 190, K = segi(xc - 2.5 * k, yb - 5 * k, 5 * k, 5 * k); return svg(400, 370, `<defs><pattern id="lrk" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#FFE27A"/><path d="M0 0v14" stroke="#E0485A" stroke-width="5"/></pattern></defs>` + pg(A, 'url(#lrk)') + pg(K, '#fff') + ukur(A, 3, '6 cm', 26, 26) + lbl(xc, yb - 5 * k + 100, '5 cm') + sama(K, 0) + sama(K, 1) + sama(K, 3), s, 'Pentagon sekata sisi 6 cm dengan segi empat sama 5 cm dikeluarkan di tapak'); };
const tigaTiga = (hasil) => { const k = 72, x = 80, y = 60; return svg(460, 330, pg([[x, y], [x + 4 * k, y], [x, y + 3 * k]], '#E89A7A') + pg(segi(x, y, k, k), '#FFE27A') + anak(x, y - 18, x + 4 * k, y - 18) + lbl(x + 2 * k, y - 28, '4 m') + anak(x - 18, y, x - 18, y + k) + lbl(x - 46, y + k / 2 + 8, '1 m') + anak(x - 18, y + k, x - 18, y + 3 * k) + lbl(x - 46, y + 2 * k + 8, '2 m') + lbl(x + 2 * k + 40, y + 1.5 * k + 38, '5 m') + (hasil ? lbl(x + 2.5 * k, y + 32, '3 m') : ''), 1, 'Segi tiga 3 m, 4 m, 5 m dengan segi empat sama 1 m di penjuru'); };
const SV = (w, h, s, nm) => svg(w, h, s, 1, nm);
const GP = {
  pentaHeksa: (() => { const s = 80, A = sekata(5, 118, 126, s); /* sisi kongsi: dari penjuru kanan bawah ke penjuru kanan */ const i = A.map((p, j) => [p, j]).sort((m, n) => (n[0][0] - m[0][0]))[0][1], a = A[i], c = [A[(i + 1) % 5], A[(i + 4) % 5]].sort((m, n) => n[1] - m[1])[0], H = [a]; let d = Math.atan2(c[1] - a[1], c[0] - a[0]), p = a; for (let j = 0; j < 5; j++) { p = [p[0] + s * Math.cos(d), p[1] + s * Math.sin(d)]; H.push(p); d -= Math.PI / 3; } return SV(410, 300, pg(A, '#BFD9FF') + pg(H, '#8FD36B') + lbl(40, 70, '3 cm') + `<g>${A.map((_, j) => { const u = [A[j], A[(j + 1) % 5]]; return u.includes(a) && u.includes(c) ? '' : sama(A, j); }).join('')}${H.slice(1).map((_, j) => sama(H, j + 1)).join('')}</g>`, 'Pentagon sekata dan heksagon sekata, semua sisi 3 cm'); })(),
  bentukL: SV(330, 330, pg(segi(80, 30, 88, 264), '#7CCBF5') + pg(segi(168, 184, 110, 110), '#C9A3F0') + lbl(124, 22, '4 m') + lbl(40, 170, '12 m') + lbl(223, 164, '5 m') + sama(segi(168, 184, 110, 110), 0) + sama(segi(168, 184, 110, 110), 1), 'Segi empat tepat 4 m kali 12 m dan segi empat sama 5 m'),
  oktagonV: (() => { const k = 26, A = sekata(8, 180, 170, 5 * k), y = Math.min(...A.map(p => p[1])), T = A.filter(p => p[1] < y + 1).sort((a, b) => a[0] - b[0]), v = [180, y + Math.sqrt(49 - 6.25) * k]; return SV(370, 350, pg(A, '#FFE27A') + `<path d="M${T[0]}L${v}L${T[1]}z" fill="#BFE8A8" stroke="${DK}" stroke-width="5" stroke-linejoin="round"/><path d="M${T[0]}L${T[1]}" stroke="#BFE8A8" stroke-width="8"/>` + lbl(236, 130, '7 m') + lbl(180, 362, '5 m') + A.map((_, j) => sama(A, j)).slice(0, 8).filter((_, j) => { const m = (A[j][1] + A[(j + 1) % 8][1]) / 2; return m > y + 2; }).join(''), 'Oktagon sekata sisi 5 m, segi tiga sama kaki sisi 7 m dikeluarkan'); })(),
  pentaTiga: (() => { const k = 30, A = sekata(5, 170, 112, 5 * k), y = A[0][1], T = [[170 - 3.5 * k, y], [170, y + Math.sqrt(49 - 12.25) * k], [170 + 3.5 * k, y]]; return SV(360, 400, pg(T, '#D5DCE8') + pg(A, '#C9A3F0') + ukur(A, 3, '5 cm', 30, 25) + lbl(72, y + 110, '7 cm') + lbl(268, y + 110, '7 cm') + lbl(284, y - 12, '1 cm', DK, 23), 'Pentagon sekata sisi 5 cm di atas segi tiga sama kaki tapak 7 cm'); })(),
  tepatHeksa: (() => { const k = 40, H = pol(6, 0, 0, 3 * k), d = 3 * k * Math.sqrt(3) / 2, x = 60, y = 34, G1 = H.map(([a, b]) => [a + x + 2 * k + d, b + y + 3 * k]); return SV(420, 310, pg(segi(x, y, 2 * k, 6 * k), '#FFE27A') + pg(G1, '#8FD36B') + lbl(28, y + 128, '6 m') + lbl(x + k, y + 6 * k + 32, '2 m') + ukur(G1, 0, '3 m', 26, 25), 'Segi empat tepat 2 m kali 6 m dan heksagon sekata sisi 3 m'); })()
};
const lyng = () => { const k = 3.3, x = 40 * k + 50, y = 30; return svg(560, 330, pg([[x, y + 10 * k], [x, y + 70 * k], [x - 40 * k, y + 40 * k]], '#5AA9F0') + pg([[x, y], [x + 100 * k, y + 40 * k], [x, y + 80 * k]], '#FFC21A') + grs(x - 40 * k, y + 40 * k, x + 100 * k, y + 40 * k, '#fff', 3) + lbl(x - 58, y + 40 * k - 10, '40 cm', '#fff', 24) + lbl(x + 150, y + 40 * k - 12, '100 cm') + `<path d="M${x} ${y + 10 * k}h-14M${x} ${y + 70 * k}h-14" stroke="#E0303F" stroke-width="4"/>` + lbl(x - 50, y + 5 * k + 4, '10 cm', DK, 23) + lbl(x - 50, y + 78 * k + 4, '10 cm', DK, 23) + anak(x + 16, y + 10 * k + 12, x + 16, y + 70 * k - 12) + lbl(x + 58, y + 40 * k + 50, '60 cm', DK, 24), 1, 'Segi tiga biru tapak 60 cm tinggi 40 cm, segi tiga kuning tapak 80 cm tinggi 100 cm'); };
const GL = {
  petak: () => { const s = 44, x = 14, y = 14; return svg(380, 292, petakG(x, y, 8, 6, s) + pg(segi(x + s, y + s, 4 * s, 4 * s), '#F27FB0') + pg([[x + 5 * s, y + s], [x + 5 * s, y + 5 * s], [x + 7 * s, y + 5 * s]], '#8FD36B') + lbl(x + 3 * s, y + 3 * s + 12, 'A', '#fff', 40) + lbl(x + 5.6 * s, y + 4.4 * s, 'B', DK, 34), 1, 'Segi empat sama 4 unit dan segi tiga tapak 2 unit tinggi 4 unit pada grid'); },
  dinding: () => { const k = 56, x = 50, y = 30; const tk = (X) => `<rect x="${X}" y="${y}" width="${1.5 * k}" height="${3 * k}" fill="#C98A4B" stroke="${DK}" stroke-width="4"/><path d="M${X + 10} ${y + 12}h${1.5 * k - 20}v${3 * k - 24}h${-1.5 * k + 20}zM${X + .75 * k} ${y + 12}v${3 * k - 24}M${X + 10} ${y + 1.5 * k}h${1.5 * k - 20}" fill="#9FD4F7" stroke="#fff" stroke-width="5"/>`; return svg(420, 410, pg(segi(x, y + 3 * k, 5 * k, 3 * k), '#BFE8D0') + pg(segi(x + 1.5 * k, y, 2 * k, 3 * k), '#BFE8D0') + tk(x) + tk(x + 3.5 * k) + lbl(x + 2.5 * k, y - 8, '2 m') + lbl(x + 2.5 * k, y + 1.5 * k + 14, 'A', DK, 40) + lbl(x + 2.5 * k, y + 4.5 * k + 14, 'B', DK, 40) + lbl(x + 5 * k + 40, y + 1.5 * k, '3 m') + lbl(x + 5 * k + 40, y + 4.5 * k, '3 m') + lbl(x + 2.5 * k, y + 6 * k + 32, '5 m'), 1, 'Dinding dengan dua tingkap'); },
  rumput: () => { const k = 58, x = 24, y = 40; return svg(460, 370, pg(segi(x, y, 6 * k, 4.8 * k), '#7ED36B') + pg(segi(x + .5 * k, y + 2.8 * k, 2 * k, 2 * k), '#fff') + lbl(x + 3 * k, y - 10, '6 m') + lbl(x + 6 * k + 44, y + 2.4 * k + 8, '4.8 m') + lbl(x + 1.5 * k, y + 3.9 * k, '2 m') + sama(segi(x + .5 * k, y + 2.8 * k, 2 * k, 2 * k), 0) + sama(segi(x + .5 * k, y + 2.8 * k, 2 * k, 2 * k), 1) + sama(segi(x + .5 * k, y + 2.8 * k, 2 * k, 2 * k), 3), 1, 'Kawasan rumput 6 m kali 4.8 m dengan ruang kosong 2 m kali 2 m'); },
  tindih: (b) => { const k = 3.4, x = 40, y = 40; return svg(470, 350, pg(segi(x, y, 80 * k, 80 * k), '#FFD98A') + pg([[x + 50 * k, y + 80 * k], [x + 80 * k, y + 40 * k], [x + 110 * k, y + 80 * k]], '#7CCBF5') + (b ? pg([[x + 80 * k, y + 40 * k], [x + 110 * k, y + 80 * k], [x + 80 * k, y + 80 * k]], '#F27FB0') + garisA([x + 80 * k, y + 40 * k], [x + 80 * k, y + 80 * k], '#E0303F', 5, '9 7') : '') + lbl(x + 40 * k, y - 20, '80 cm') + anak(x + 80 * k + 16, y + 6, x + 80 * k + 16, y + 40 * k - 8) + lbl(x + 80 * k + 62, y + 20 * k + 6, '40 cm') + anak(x + 50 * k, y + 80 * k + 14, x + 110 * k, y + 80 * k + 14) + lbl(x + 80 * k, y + 80 * k + 34, '60 cm') + sama(segi(x, y, 80 * k, 80 * k), 0) + sama(segi(x, y, 80 * k, 80 * k), 3), 1, 'Segi empat sama 80 cm dan segi tiga sama kaki tapak 60 cm bertindih separuh'); },
  a: () => { const k = 30, x = 60, y = 40; return svg(430, 300, pg(segi(x, y, 7 * k, 7 * k), '#FFC857') + pg([[x + 7 * k, y], [x + 11 * k, y + 3 * k], [x + 7 * k, y + 6 * k]], '#7CCBF5') + garisA([x + 7 * k, y + 3 * k], [x + 11 * k, y + 3 * k], DK, 3, '8 6') + lbl(x + 3.5 * k, y - 10, '7 m') + lbl(28, y + 3.5 * k + 8, '7 m') + lbl(x + 8.6 * k, y + 3 * k - 8, '4 m', DK, 24) + lbl(x + 7 * k + 34, y + 6.6 * k + 6, '1 m', DK, 24) + lbl(x + 10 * k + 14, y + k + 4, '5 m', DK, 24), 1, 'Segi empat sama 7 m dan segi tiga sama kaki tinggi 4 m'); },
  b: () => { const k = 23, x = 40, y = 270; return svg(480, 350, pg(segi(x, y, 18 * k, 2 * k), '#B58AE0') + pg([[x + 6 * k, y], [x + 9 * k, y - 10 * k], [x + 12 * k, y]], '#F27FB0') + garisA([x + 9 * k, y - 10 * k], [x + 9 * k, y - 40], '#fff', 4, '8 6') + anak(x + 12.5 * k, y - 10 * k, x + 12.5 * k, y - 6) + lbl(x + 12.5 * k + 46, y - 5 * k, '10 cm') + lbl(x + 9 * k, y - 12, '6 cm', DK, 24) + lbl(x + 3 * k, y - 12, '6 cm', DK, 24) + lbl(x + 15 * k, y - 12, '6 cm', DK, 24) + lbl(x + 9 * k, y + 2 * k + 30, '18 cm') + lbl(x + 9 * k, y + k + 9, '2 cm', '#fff', 24), 1, 'Segi empat tepat 18 cm kali 2 cm dan segi tiga tapak 6 cm tinggi 10 cm'); },
  c: () => { const k = 2.6, x = 60, y = 30; return svg(430, 340, pg(segi(x, y, 100 * k, 100 * k), '#C98A5B') + pg([[x, y + 20 * k], [x + 50 * k, y + 100 * k], [x, y + 100 * k]], '#fff') + lbl(x + 50 * k, y - 8, '100 m', DK, 24) + lbl(x + 100 * k + 46, y + 50 * k, '100 m', DK, 24) + lbl(x + 14 * k, y + 86 * k, '80 m', DK, 24) + lbl(x + 25 * k, y + 100 * k + 28, '50 m', DK, 24) + lbl(x + 75 * k, y + 100 * k + 28, '50 m', DK, 24), 1, 'Segi empat sama 100 m dengan segi tiga 50 m kali 80 m dikeluarkan'); },
  d: () => { const k = 44, x = 60, y = 40; return svg(330, 350, pg([[x + 2 * k, y], [x + 2 * k, y + 5 * k], [x, y + 5 * k]], '#C98A5B') + pg(segi(x + 2 * k, y, 2 * k, 6 * k), '#D5DCE8') + lbl(x + 3 * k, y - 10, '2 m') + lbl(x + 4 * k + 34, y + 3 * k, '6 m') + lbl(x + k, y + 5 * k + 30, '2 m') + lbl(x + 2 * k + 34, y + 5.6 * k + 8, '1 m', DK, 24), 1, 'Segi tiga bersudut tegak dan segi empat tepat 2 m kali 6 m'); }
};
/* ---------- rajah isi padu ---------- */
const PX = (x, y, z, k, x0, y0) => [x0 + x * k + y * k * SX, y0 - z * k - y * k * SY]; // titik 3D ke piksel
const GI = {
  dua: () => { const k = 15, x0 = 90, y0 = 300, a = kotakP(0, 0, 10, 17), b = kotakP(10, 0, 8, 8); return svg(480, 350, prisma(a, 8, k, '#5AB4F0', x0, y0) + prisma(b, 8, k, '#7ED36B', x0, y0) + lbl(x0 - 44, y0 - 8.5 * k, '17 cm') + lbl(x0 + 5 * k, y0 + 32, '10 cm') + lbl(x0 + 14 * k, y0 + 32, '8 cm') + lbl(x0 + 22 * k + 34, y0 - 4 * k - 44, '8 cm') + lbl(x0 + 20 * k + 44, y0 - 2, '8 cm'), 1, 'Kuboid 10 cm kali 8 cm kali 17 cm bercantum dengan kubus 8 cm'); },
  terowong: () => { const k = 46, x0 = 60, y0 = 310, bk = [[0, 0], [1.5, 0], [1.5, 4], [4.5, 4], [4.5, 0], [6, 0], [6, 5], [0, 5]], b = 2 * k * SX, c = 2 * k * SY, L = x0 + 1.5 * k, T = y0 - 4 * k; return svg(520, 370, `<defs><clipPath id="trw"><path d="M${L} ${y0}V${T}h${3 * k}V${y0}z"/></clipPath></defs>` + prisma(bk, 4, k, '#F2B84B', x0, y0) + `<g clip-path="url(#trw)"><rect x="${L}" y="${T}" width="${3 * k}" height="${4 * k}" fill="#B87F1E"/><path d="M${L} ${y0}l${b} ${-c}h${3 * k}V${y0}z" fill="#E8EDF4"/><rect x="${L + b}" y="${T - c}" width="${3 * k}" height="${4 * k}" fill="#D69A32" stroke="${DK}" stroke-width="3"/><path d="M${L} ${y0}l${b} ${-c}" stroke="${DK}" stroke-width="3"/></g><path d="M${L} ${y0}V${T}h${3 * k}V${y0}" fill="none" stroke="${DK}" stroke-width="3.5"/>` + lbl(x0 + 3 * k, T + 34, '3 m', '#fff') + lbl(L - 30, y0 - 2 * k, '4 m') + lbl(L + b + 40, y0 - 10, '2 m', DK, 24) + lbl(x0 + 3 * k, y0 + 34, '6 m') + lbl(x0 + 6 * k + 60, y0 - 4, '4 m') + lbl(x0 + 8 * k + 34, y0 - 2.5 * k - 60, '5 m'), 1, 'Bongkah 6 m kali 4 m kali 5 m dengan ruang 3 m kali 2 m kali 4 m dikeluarkan'); },
  a: () => { const k = 22, x0 = 70, y0 = 270; return svg(500, 320, prisma(kotakP(0, 0, 3, 10), 2, k, '#E0485A', x0, y0) + prisma(kotakP(3, 0, 12, 3), 3, k, '#FFE27A', x0, y0) + lbl(34, y0 - 110, '10 m') + lbl(x0 + 1.5 * k, y0 + 30, '3 m', DK, 24) + lbl(x0 + 9 * k, y0 + 30, '12 m', DK, 24) + lbl(x0 + 4 * k + 42, y0 - 10 * k + 4, '2 m', DK, 24) + lbl(x0 + 16.5 * k + 34, y0 - 3 * k - 4, '3 m', DK, 24) + lbl(x0 + 16 * k + 32, y0 + 4, '3 m', DK, 24), 1, 'Kuboid 3 m, 2 m, 10 m dan kuboid 12 m, 3 m, 3 m'); },
  b: () => { const k = 13, x0 = 80, y0 = 280; return svg(480, 330, prisma(kotakP(0, 0, 14, 14), 14, k, '#FFD23F', x0, y0) + prisma(kotakP(14, 0, 10, 8), 6, k, '#7ED36B', x0, y0) + lbl(40, y0 - 90, '14 cm') + lbl(x0 + 7 * k, y0 + 30, '14 cm', DK, 24) + lbl(x0 + 19 * k, y0 + 30, '10 cm', DK, 24) + lbl(x0 + 27 * k + 34, y0 - 4 * k - 20, '8 cm', DK, 24) + lbl(x0 + 26 * k + 26, y0, '6 cm', DK, 24), 1, 'Kubus 14 cm dan kuboid 10 cm, 6 cm, 8 cm'); },
  c: () => { const k = 9, x0 = 90, y0 = 330; return svg(500, 380, prisma([[0, 0], [36, 0], [36, 35], [16, 35], [16, 17], [0, 17]], 18, k, '#8FD3B0', x0, y0) + lbl(x0 + 18 * k, y0 + 32, '36 mm') + lbl(x0 + 8 * k, y0 - 17 * k + 32, '16 mm', DK, 24) + lbl(x0 + 16 * k - 52, y0 - 25 * k - 24, '18 mm', DK, 24) + lbl(x0 + 26 * k, y0 - 35 * k + 32, '20 mm', DK, 24) + lbl(x0 + 41 * k + 36, y0, '18 mm', DK, 24) + lbl(x0 + 36 * k - 44, y0 - 16 * k, '35 mm', DK, 24), 1, 'Kuboid 36 mm, 18 mm, 35 mm dengan satu kuboid dikeluarkan'); },
  u: () => { const k = 19, x0 = 60, y0 = 290; return svg(500, 340, prisma([[0, 0], [18, 0], [18, 12], [12, 12], [12, 6], [6, 6], [6, 12], [0, 12]], 6, k, '#A98BD0', x0, y0) + lbl(x0 + 9 * k, y0 + 32, '18 cm') + lbl(x0 + 3 * k, y0 - 12 * k + 34, '6 cm', '#fff', 24) + lbl(x0 + 15 * k, y0 - 12 * k + 34, '6 cm', '#fff', 24) + lbl(x0 + 9 * k, y0 - 6 * k + 30, '6 cm', '#fff', 24) + lbl(x0 + 6 * k - 32, y0 - 8 * k, '6 cm', '#fff', 24) + lbl(x0 + 21 * k + 38, y0 - 6 * k - 20, '12 cm', DK, 24) + lbl(x0 + 20 * k + 28, y0, '6 cm', DK, 24), 1, 'Kuboid 18 cm, 6 cm, 12 cm dengan kubus 6 cm dikeluarkan di tengah'); },
  kayu: () => { const k = 12.5, x0 = 60, y0 = 290, b = 16 * k * SX, c = 16 * k * SY, p = (x, y, z) => PX(x, y, z, k, x0, y0).join(' '); return svg(520, 350, prisma([[0, 0], [23, 0], [23, 18], [14, 18], [14, 4], [0, 4]], 16, k, '#D9A066', x0, y0) + `<path d="M${p(0, 0, 4)}L${p(0, 0, 18)}L${p(14, 0, 18)}M${p(0, 0, 18)}L${p(0, 16, 18)}L${p(14, 16, 18)}" fill="none" stroke="${DK}" stroke-width="3" stroke-dasharray="9 7"/>` + lbl(x0 + 11.5 * k, y0 + 34, '23 cm') + lbl(x0 + 7 * k, y0 - 18 * k + 30, '14 cm', DK, 24) + lbl(x0 + 14 * k - 40, y0 - 10 * k - 26, '14 cm', DK, 24) + lbl(x0 + 23 * k - 40, y0 - 9 * k, '18 cm', '#fff', 24) + lbl(x0 + 23 * k + b / 2 + 50, y0 - c / 2 + 24, '16 cm', DK, 24), 1, 'Bongkah kayu 23 cm, 16 cm, 18 cm; bahagian 14 cm, 16 cm, 14 cm dipotong'); }
};
const kolam = () => { const k = 11.5, A = sekata(8, 200, 124, 8 * k), y = A[0][1]; return svg(400, 490, pg(segi(200 - 5 * k, y, 10 * k, 20 * k), '#7CCBF5') + pg(A, '#A9E4E8') + lbl(200, y - 10, '8 m', DK, 30) + lbl(200 - 5 * k - 40, y + 10, '1 m', DK, 30) + lbl(200 + 5 * k + 40, y + 10, '1 m', DK, 30) + lbl(200 + 5 * k + 44, y + 10 * k + 10, '20 m', DK, 30) + lbl(200, y + 20 * k + 34, '10 m', DK, 30), .83, 'Kolam: oktagon sekata sisi 8 m di atas segi empat tepat 10 m kali 20 m'); };
const siar = () => { const k = 48, x = 30, y = 40; return svg(400, 470, `<rect x="${x}" y="${y}" width="${6 * k}" height="${4 * k}" fill="#7ED36B"/>` + pg(segi(x + 2 * k, y, 2 * k, 4 * k), '#E89A7A') + pg(segi(x, y + 4 * k, 6 * k, 4 * k), '#E89A7A') + lbl(x + 3 * k, y - 10, '2 m') + lbl(x + 3 * k, y + 2 * k + 12, 'B', DK, 38) + lbl(x + 3 * k, y + 6 * k + 12, 'A', DK, 38) + lbl(x + 6 * k + 36, y + 2 * k, '4 m') + lbl(x + 6 * k + 36, y + 6 * k, '4 m') + lbl(x + 3 * k, y + 8 * k + 30, '6 m'), .87, 'Siar kaki A 6 m kali 4 m dan B 2 m kali 4 m'); };
const parit = () => { const k = 21, x = 60, y = 40, P1 = [[0, 0], [10, 0], [10, 7.5], [16.7, 7.5], [16.7, 12.3], [6.5, 12.3], [6.5, 10], [0, 10]].map(([a, b]) => [x + a * k, y + b * k]); return svg(500, 350, pg(P1, '#C9F2C2') + `<path d="M${x + 6.5 * k} ${y + 10 * k}V${y + 7.5 * k}h${3.5 * k}v${2.5 * k}z" fill="none" stroke="${DK}" stroke-width="3" stroke-dasharray="8 6"/>` + lbl(x + 5 * k, y - 10, '10 m') + lbl(18, y + 5 * k, '10 m') + lbl(x + 13.6 * k, y + 7.5 * k - 10, '6.7 m', DK, 24) + lbl(x + 16.7 * k + 40, y + 10 * k, '4.8 m', DK, 24) + lbl(x + 11.6 * k, y + 12.3 * k + 30, '10.2 m', DK, 24) + lbl(x + 8.25 * k, y + 9.2 * k, '3.5 m', DK, 22) + lbl(x + 10 * k + 40, y + 9.2 * k, '2.5 m', DK, 22), 1, 'Tanah kebun: gabungan segi empat sama 10 m dan segi empat tepat 10.2 m kali 4.8 m'); };
const kad = () => { const k = 5.6, x = 70, y = 40; return svg(480, 330, `<path d="M${x} ${y}v${40 * k}h${30 * k}" fill="none" stroke="#8895AE" stroke-width="3" stroke-dasharray="8 6"/>` + pg([[x, y], [x + 60 * k, y], [x + 60 * k, y + 40 * k], [x + 30 * k, y + 40 * k]], '#FFC4D6') + lbl(x + 30 * k, y - 10, '60 cm') + lbl(22, y + 20 * k, '40 cm', DK, 24) + lbl(x + 60 * k + 46, y + 20 * k, '40 cm', DK, 24) + lbl(x + 19 * k + 30, y + 18 * k, '50 cm', DK, 24) + lbl(x + 15 * k, y + 40 * k + 30, '30 cm', DK, 24) + lbl(x + 45 * k, y + 40 * k + 30, '30 cm', DK, 24), 1, 'Kad 60 cm kali 40 cm, satu penjuru dipotong'); };
const halaman = () => { const k = 10, x = 60, y = 40; return svg(530, 370, pg([[x, y + 30 * k], [x, y + 15 * k], [x + 40 * k, y], [x + 40 * k, y + 15 * k], [x + 25 * k, y + 15 * k], [x + 25 * k, y + 30 * k]], '#7ED36B') + garisA([x, y + 15 * k], [x + 25 * k, y + 15 * k], '#fff', 5, '10 8') + lbl(22, y + 22.5 * k, '15 m', DK, 24) + lbl(x + 40 * k + 34, y + 7.5 * k, '15 m', DK, 24) + lbl(x + 32.5 * k, y + 15 * k + 28, '15 m', DK, 24) + lbl(x + 25 * k + 36, y + 23 * k, '15 m', DK, 24) + lbl(x + 12.5 * k, y + 30 * k + 28, '25 m', DK, 24), 1, 'Halaman rumah: segi empat tepat 25 m kali 15 m dan segi tiga tapak 40 m tinggi 15 m'); };
const sawah = () => { const k = 24, x = 60, y = 40; return svg(480, 380, pg([[x, y], [x + 15 * k, y], [x + 10 * k, y + 12 * k], [x, y + 12 * k]], '#58C458') + `<path d="M${x + 10 * k} ${y + 12 * k}h${5 * k}V${y}" stroke="#8895AE" stroke-width="3" fill="none" stroke-dasharray="8 6"/>` + lbl(x + 7.5 * k, y - 10, '15 m') + lbl(20, y + 6 * k, '12 m', DK, 24) + lbl(x + 12.5 * k - 44, y + 6 * k, '13 m', DK, 24) + lbl(x + 12.5 * k, y + 12 * k + 28, '5 m', DK, 24) + lbl(x + 5 * k, y + 12 * k + 28, '10 m', DK, 24), 1, 'Sawah: segi empat tepat 15 m kali 12 m tanpa segi tiga 5 m kali 12 m'); };
/* ==================== SLAID ==================== */
const A = {
/* 1 poligon sekata */
kBina: { tj: 'Bina Poligon Sekata', sp: '6.1.1', hlm: 217, c: 'Tekan + sisi. Semua sisi sama panjang!', m() {
  let n = 3; const b = new Set([3]); papar('<div class="pk gb2"></div>'); papar('<div class="hasil nm" style="min-width:560px"></div>'); papar('<div class="baris"><button type="button" class="kad kata ns" data-d="-1" style="background:#FFC4D6">− sisi</button><button type="button" class="kad kata ns" data-d="1" style="background:#C9F2C2">+ sisi</button></div>');
  const l = () => { const A1 = sekata(n, 150, 140, 2 * 122 * Math.sin(Math.PI / n)); P.querySelector('.gb2').innerHTML = svg(300, 270, pg(A1, WP[n]) + A1.map((_, i) => sama(A1, i)).join(''), .82, NAMA[n]); P.querySelector('.nm').textContent = `${n} sisi: ${NAMA[n]}${n > 4 ? ' sekata' : ''}`; }; l();
  klik('.ns', e => { const d = +e.dataset.d; if (n + d < 3 || n + d > 8) return silap(d > 0 ? 'Kita belajar hingga 8 sisi.' : 'Paling sedikit 3 sisi.'); n += d; b.add(n); l(); ton(380 + n * 40); if (b.size === 6) siap('Sebut keenam-enam namanya!'); else cakap(`${n} sisi lurus. Apakah namanya?`); });
} },
kCiri: { tj: 'Ciri-ciri Pentagon Sekata', sp: '6.1.1', hlm: 217, c: 'Apa yang kamu nampak?', m() {
  const n = 5, V = pol(5, 220, 215, 165), g = [V.map((_, i) => sama(V, i)).join(''), V.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="13" fill="#E0303F" stroke="#fff" stroke-width="3"/>`).join(''), V.map((_, i) => tSudut(V, i, 34, '#C4006E')).join(''), pasangP(5).map(([a, b]) => garisA(V[a], V[b], '#1668B8', 4, '10 7')).join(''), paksi(5, 220, 215, 160)];
  const T = ['5 sisi lurus sama panjang', '5 penjuru', '5 sudut pedalaman sama besar', '5 pepenjuru', '5 paksi simetri'], K = ['Tanda kecil: panjang sama.', 'Penjuru juga dipanggil bucu.', 'Sudut di dalam poligon.', 'Garis lurus antara dua penjuru yang tidak bersebelahan.', 'Lipat pada garis ini: dua bahagian sama.'];
  const l = i => { P.querySelector('.gc').innerHTML = svg(440, 420, pg(V, WP[5]) + (i < 0 ? '' : g[i]), .9, 'Pentagon sekata'); };
  belajar([() => { papar('<div class="kr" style="gap:50px"><div class="pk gc"></div><div class="lcr"></div></div>'); l(-1); P.querySelector('.lcr').innerHTML = T.map(() => '<span class="tutupL">.</span>').join(''); }, ...T.map((t, i) => () => { l(i); const s = P.querySelectorAll('.lcr span')[i]; s.className = 'muncul'; s.textContent = t; cakap(K[i]); })]);
} },
kPaksi: { tj: 'Paksi Simetri', sp: '6.1.1', hlm: 218, c: 'Teka bilangan paksi. Kemudian tekan.', m() {
  const b = new Set(); papar(`<div class="baris" style="gap:16px">${[3, 4, 5, 6, 7, 8].map(n => `<button type="button" class="kad pks6" data-n="${n}"></button>`).join('')}</div>`);
  const l = (e, n, x) => { const r = n === 4 ? 84 : 76; e.innerHTML = svg(210, 190, pg(sekata(n, 105, n === 3 ? 112 : n % 2 ? 100 : 95, 2 * r * Math.sin(Math.PI / n)), WP[n], 4) + (x ? paksi(n, 105, n === 3 ? 112 : n % 2 ? 100 : 95, r) : '')) + `<span>${NAMA[n]}</span><b>${x ? n + ' paksi' : '?'}</b>`; };
  klik('.pks6', (e, i) => { if (b.has(i)) return; b.add(i); l(e, i + 3, 1); e.classList.add('pilih'); e.style.scale = 1; ton(420 + i * 50); cakap(`${i + 3} sisi, ${i + 3} paksi simetri.`); if (b.size === 6) siap('Bilangan paksi = bilangan sisi'); }); P.querySelectorAll('.pks6').forEach((e, i) => l(e, i + 3));
} },
kPepen: { tj: 'Pepenjuru Heksagon', sp: '6.1.1', hlm: 218, c: 'Tekan setiap penjuru. Lihat garisnya.', m() {
  const V = pol(6, 230, 200, 165, 0), D = new Set(), b = new Set(), W = ['#E0303F', '#1668B8', '#1F7A3A', '#B65200', '#7A35B5', '#0B7285'];
  papar('<div class="kr" style="gap:50px"><div class="pk gh"></div><div style="display:grid;gap:18px;justify-items:center;width:470px"><div class="hasil bil" style="font-size:44px;min-width:380px">0 pepenjuru</div><div class="hrg" style="font-size:28px">Pepenjuru: garis lurus dari penjuru ke penjuru yang bertentangan</div></div></div>');
  const L = [], l = () => { P.querySelector('.gh').innerHTML = svg(460, 400, pg(V, WP[6]) + L.map(([p, q, w]) => garisA(V[p], V[q], w, 5)).join('') + V.map((p, i) => `<g class="pjr" role="button" tabindex="0" aria-label="Penjuru ${i + 1}"><circle cx="${p[0]}" cy="${p[1]}" r="29" fill="${b.has(i) ? '#C9F2C2' : '#FFE27A'}" stroke="${DK}" stroke-width="4"/></g>`).join(''), .98, 'Heksagon sekata');
    P.querySelectorAll('.pjr').forEach((e, i) => { const t = () => { if (b.has(i)) return; b.add(i); let n = 0; pasangP(6).forEach(([p, q]) => { const k = p + '-' + q; if ((p === i || q === i) && !D.has(k)) { D.add(k); L.push([p, q, W[i]]); n++; } }); l(); P.querySelector('.bil').textContent = `${D.size} pepenjuru`; ton(440 + D.size * 40); if (b.size === 6) siap('Heksagon ada 9 pepenjuru.'); else cakap(n ? `Tambah ${n} pepenjuru.` : 'Tiada garis baharu. Semua sudah dilukis!'); }; e.onclick = t; e.onkeydown = z => { if (z.key === 'Enter' || z.key === ' ') { z.preventDefault(); t(); } }; }); }; l();
} },
kJadual: { tj: 'Lengkapkan Jadual', sp: '6.1.1', hlm: 218, c: 'Kira dahulu. Kemudian tekan petak.', m() {
  bukaJad(`<table class="jd jp"><tr>${['Poligon sekata', 'Sisi lurus', 'Penjuru', 'Paksi simetri', 'Sudut', 'Pepenjuru'].map(x => `<th>${x}</th>`).join('')}</tr>${[3, 4, 5, 6, 7, 8].map((n, i) => `<tr><td style="background:${WP[n]}">${NAMA[n]}</td><td>${n}</td><td>${i === 0 || i === 5 ? bk(n) : n}</td><td>${i === 1 || i === 4 ? bk(n) : n}</td><td>${n}</td><td>${i < 3 ? bk(ppj(n)) : ppj(n)}</td></tr>`).join('')}</table>`, ['Segi tiga: 3 penjuru.', 'Tiada penjuru bertentangan: 0 pepenjuru.', 'Lipat 4 cara.', 'Dua garis bersilang.', '5 pepenjuru.', '7 sisi, 7 paksi.', '8 penjuru.'], () => siap('Sisi, penjuru, paksi dan sudut: sama banyak!'));
} },
kTeka: { tj: 'Siapa Saya?', sp: '6.1.1', hlm: 218, c: 'Dengar petunjuk. Kemudian pilih.', m() {
  soal([['6 sisi sama panjang, 6 paksi simetri', 'heksagon', ['pentagon', 'heksagon', 'oktagon'], 'Kira bilangan sisi.'], ['3 sudut sama besar, 0 pepenjuru', 'segi tiga sama sisi', ['segi tiga sama sisi', 'segi empat sama', 'pentagon'], '3 sudut, 3 sisi.'], ['7 penjuru, 14 pepenjuru', 'heptagon', ['heksagon', 'heptagon', 'oktagon'], '7 penjuru, 7 sisi.'], ['4 paksi simetri, 2 pepenjuru', 'segi empat sama', ['segi tiga sama sisi', 'segi empat sama', 'heksagon'], '4 paksi, 4 sisi.'], ['8 sudut pedalaman, 20 pepenjuru', 'oktagon', ['heptagon', 'heksagon', 'oktagon'], '8 sudut, 8 sisi.']]);
} },
ingat1: { tj: 'Ingat!', sp: '6.1.1', hlm: 217, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Poligon sekata</mark> sisi sama, sudut sama besar</span>', '<span>Bilangan sisi = penjuru = sudut = <mark>paksi simetri</mark></span>', '<span><mark>Pepenjuru</mark> penjuru ke penjuru bertentangan</span>', '<span>7 sisi: <mark>heptagon</mark> &nbsp; 8 sisi: <mark>oktagon</mark></span>']); } },
/* 2 ukur sudut */
uKenal: { tj: 'Kenal Protraktor', sp: '6.2.1', hlm: 219, c: 'Tekan setiap nama. Cari bahagiannya.', m() {
  const X = [['pusat protraktor', '<circle r="17" fill="none" stroke="#E0303F" stroke-width="7"/>', 'Letak di sini pada penjuru.'], ['garis asas', '<path d="M-300 0H300" stroke="#E0303F" stroke-width="8"/>', 'Mesti bertindih dengan satu sisi.'], ['skala dalam', '<path d="M238 0A238 238 0 0 0 -238 0" fill="none" stroke="#1668B8" stroke-opacity=".3" stroke-width="28"/>', '0° di sebelah kanan.'], ['skala luar', '<path d="M264 0A264 264 0 0 0 -264 0" fill="none" stroke="#F0702A" stroke-opacity=".35" stroke-width="28"/>', '0° di sebelah kiri.']], b = new Set();
  papar(`<div class="kr" style="gap:40px"><div class="gp"></div><div style="display:grid;gap:16px;width:330px">${X.map(([t], i) => `<button type="button" class="kad kata pbh" data-i="${i}">${t}</button>`).join('')}</div></div>`);
  const l = s => { P.querySelector('.gp').innerHTML = `<svg class="gb" width="750" height="404" viewBox="-320 -312 640 345" role="img" aria-label="Protraktor">${PROT}${s}</svg>`; }; l('');
  klik('.pbh', (e, i) => { P.querySelectorAll('.pbh').forEach(x => x.classList.remove('pilih')); e.classList.add('pilih'); b.add(i); l(X[i][1]); ton(460 + i * 60); if (b.size === 4) siap(X[i][2]); else cakap(X[i][2]); });
} },
uPenta: { tj: 'Ukur Sudut Pentagon', sp: '6.2.1', hlm: 219, c: 'Berapakah sudut a?', m() {
  const V = polA(5, 215), g = i => `<svg class="gb" width="690" height="395" viewBox="-330 -352 660 378" role="img" aria-label="Mengukur sudut pentagon sekata"><g>${pg(V, i ? '#BFD9FF66' : '#BFD9FF')}</g>${i === 1 ? `<g transform="translate(-6 -4)">${PROT}</g>` : i > 1 ? PROT : ''}${i > 1 ? garisA([0, 0], [300, 0], '#1668B8', 6) : ''}${i > 2 ? garisA([0, 0], arah(108, 316), '#E0303F', 5, '12 8') + lkg(108, 90) : ''}<circle r="8" fill="#E0303F"/>${teks(-22, 22, 'A', 28)}${i < 2 ? lkg(108, 44) + teks(24, -50, 'a', 30, '#E0303F') : teks(34, -30, i > 2 ? '108°' : 'a', 30, '#E0303F')}</svg>`;
  const T = ['1. Pusat pada penjuru A', '2. Garis asas pada satu sisi', '3. Baca skala dalam dari 0°', 'Sudut a = 108°'], K = ['Pusat protraktor tepat pada A.', 'Sisi kanan bertindih dengan garis asas.', 'Ikut nombor biru: 0°, 10°, 20°, ...', '110° − 2° = 108°'];
  belajar([() => papar(`<div class="kr" style="gap:26px"><div class="gu">${g(0)}</div><div class="lcr" style="width:470px">${T.map(() => '<span class="tutupL">.</span>').join('')}</div></div>`), ...T.map((t, i) => () => { P.querySelector('.gu').innerHTML = g(Math.min(i + 1, 3)); const s = P.querySelectorAll('.lcr span')[i]; s.className = 'muncul' + (i === 3 ? ' akh' : ''); s.textContent = t; cakap(K[i]); })]);
} },
uBaca: { tj: 'Gerakkan Garis Merah', sp: '6.2.1', hlm: 220, c: 'Baca skala dalam dari kanan.', m() {
  sasaran({ sisi: 1, v: 0, maks: 180, butang: [['− 10°', -10], ['− 1°', -1], ['+ 1°', 1], ['+ 10°', 10]], info: v => `${v}°`, lukis: v => `<svg class="gb" width="690" height="371" viewBox="-316 -312 632 340" role="img" aria-label="Protraktor, sudut ${v} darjah">${PROT}${v ? `<path d="M0 0L${arah(0, 90)}A90 90 0 0 0 ${arah(v, 90)}z" fill="#E0303F" fill-opacity=".25"/>` : ''}${garisA([0, 0], [300, 0], '#1668B8', 6)}${garisA([0, 0], arah(v, 300), '#E0303F', 6)}<circle r="8" fill="#E0303F"/></svg>`,
    sasar: [['sudut segi tiga sama sisi: 60°', 60, 'Setiap sudutnya 60°.'], ['sudut pentagon: 108°', 108, 'Pentagon sekata: 108°.'], ['sudut oktagon: 135°', 135, 'Oktagon sekata: 135°.']] });
} },
uHeksa: { tj: 'Protraktor Dipusing', sp: '6.2.1', hlm: 220, c: 'Rajah serong? Pusingkan protraktor.', m() {
  const V = polA(6, 168, 1), g = i => `<svg class="gb" width="255" height="412" viewBox="-40 -312 386 624" role="img" aria-label="Mengukur sudut heksagon dengan skala luar"><g transform="rotate(90)">${pg(V, '#C9F2C2')}${i ? PROT20 : ''}${i > 1 ? garisA([0, 0], [-300, 0], '#1668B8', 7) : ''}${i > 2 ? garisA([0, 0], arah(60, 204), '#E0303F', 6, '12 8') + garisA(arah(60, 284), arah(60, 318), '#E0303F', 6) + `<path d="M-90 0A90 90 0 0 1 ${arah(60, 90)}" fill="none" stroke="#E0303F" stroke-width="7"/>` : ''}</g>${i ? '' : `<path d="M0 -52A52 52 0 0 1 ${[52 * Math.cos(Math.PI / 6), 52 * Math.sin(Math.PI / 6)]}" fill="none" stroke="#E0303F" stroke-width="7"/>`}${teks(i > 2 ? 148 : 78, -30, i > 2 ? '120°' : 'p', 44, '#E0303F')}</svg>`;
  const T = ['Garis asas pada sisi tegak', 'Skala luar bermula 0° di atas', 'Garis unjuran sampai ke 120°', 'Sudut p = 120° − 0° = 120°'], K = ['Pusat protraktor pada penjuru p.', 'Pilih skala yang bermula dengan 0°.', 'Panjangkan sisi jika tidak sampai skala.', 'Heksagon sekata: semua sudut 120°.'];
  belajar([() => papar(`<div class="kr" style="gap:50px"><div class="gu">${g(0)}</div><div class="lcr" style="width:560px">${T.map(() => '<span class="tutupL">.</span>').join('')}</div></div>`), ...T.map((t, i) => () => { P.querySelector('.gu').innerHTML = g(Math.min(i + 1, 3)); const s = P.querySelectorAll('.lcr span')[i]; s.className = 'muncul' + (i === 3 ? ' akh' : ''); s.textContent = t; cakap(K[i]); })]);
} },
uSemua: { tj: 'Sudut Setiap Poligon', sp: '6.2.1', hlm: 220, c: 'Anggar dahulu. Kemudian tekan.', m() {
  const b = new Set(); papar(`<div class="baris" style="gap:16px">${[3, 4, 5, 6, 7, 8].map(n => `<button type="button" class="kad pks6" data-n="${n}"></button>`).join('')}</div>`);
  const l = (e, n, x) => { const r = 76, A1 = sekata(n, 105, n === 3 ? 112 : n % 2 ? 100 : 95, 2 * r * Math.sin(Math.PI / n)); e.innerHTML = svg(210, 190, pg(A1, WP[n], 4) + (x ? A1.map((_, i) => tSudut(A1, i, 24)).join('') : tSudut(A1, 0, 28))) + `<span>${NAMA[n]}</span><b>${x ? tDar(n) : '?'}</b>`; };
  klik('.pks6', (e, i) => { if (b.has(i)) return; const n = i + 3; b.add(i); l(e, n, 1); e.classList.add('pilih'); e.style.scale = 1; ton(420 + i * 50); cakap(n === 3 ? 'Kurang daripada 90°: sudut tirus.' : n === 4 ? 'Tepat 90°: sudut tegak.' : 'Lebih daripada 90°: sudut cakah.'); if (b.size === 6) siap('Makin banyak sisi, makin besar sudut.'); }); P.querySelectorAll('.pks6').forEach((e, i) => l(e, i + 3));
} },
uCuba: { tj: 'Cuba Ini', sp: '6.2.1', hlm: 220, c: 'Baca protraktor. Kemudian pilih.', m() {
  const g = (n, s) => `<svg class="gb" width="690" height="403" viewBox="-325 -330 650 380" role="img" aria-label="Protraktor pada poligon sekata ${n} sisi">${pg(polA(n, s), WP[n] + '99')}${PROT}${garisA([0, 0], arah(sdt(n), 312), '#E0303F', 5, '12 8')}${garisA([0, 0], [300, 0], '#1668B8', 5)}</svg>`;
  soalR([[g(3, 250), 'Sudut segi tiga sama sisi?', '60°', ['60°', '90°', '120°'], 'Skala dalam, nombor biru.'], [g(4, 220), 'Sudut segi empat sama?', '90°', ['45°', '90°', '100°'], 'Tegak ke atas.'], [g(6, 160), 'Sudut heksagon sekata?', '120°', ['60°', '110°', '120°'], 'Mula dari 0° di kanan.'], [g(8, 130), 'Sudut oktagon sekata?', '135°', ['45°', '130°', '135°'], 'Antara 130° dan 140°.']]);
} },
ingat2: { tj: 'Ingat!', sp: '6.2.1', hlm: 219, c: 'Salin dalam buku.', m() { ingat(['<mark>Pusat protraktor</mark> tepat pada penjuru', '<mark>Garis asas</mark> bertindih dengan satu sisi', '<span>Baca skala yang bermula dengan <mark>0°</mark></span>', '<span>Segi tiga 60°, pentagon 108°, heksagon 120°, oktagon 135°</span>']); } },
/* 3 perimeter */
rPenanda: { tj: 'Keliling Penanda Buku', sp: '6.3.1', hlm: 221, c: 'Tekan setiap sisi luar. Setiap sisi 9 cm.', m() {
  const { h, t } = R1.penanda, S = [[h[0], h[1]], [h[1], h[2]], [h[2], h[3]], [h[3], h[4]], [t[2], t[1]], [t[1], t[0]], [h[5], h[0]]], D = [h[4], h[5]], b = new Set();
  papar('<div class="gk"></div>'); const j = papar('<div class="hasil" style="min-width:620px">Perimeter = panjang semua sisi luar</div>');
  const l = () => { P.querySelector('.gk').innerHTML = svg(560, 330, pg(h, '#FFC21A') + pg(t, '#F2606E') + S.map(([p, q], i) => `<g class="ss1" role="button" tabindex="0" aria-label="Sisi luar ${i + 1}">${garisA(p, q, b.has(i) ? '#1F9D3A' : '#23304A', b.has(i) ? 13 : 6)}<path d="M${p}L${q}" stroke="#000" stroke-opacity="0" stroke-width="58" pointer-events="stroke"/></g>`).join('') + `<g class="ss2" role="button" tabindex="0" aria-label="Sisi dalam"><path d="M${D[0]}L${D[1]}" stroke="#000" stroke-opacity="0" stroke-width="40" pointer-events="stroke"/></g>` + lbl(h[0][0] + 96, h[0][1] + 16, '9 cm'), 1.02, 'Heksagon sekata dan segi tiga sama sisi, sisi 9 cm');
    const t2 = (e, f1) => { e.onclick = f1; e.onkeydown = z => { if (z.key === 'Enter' || z.key === ' ') { z.preventDefault(); f1(); } }; };
    P.querySelectorAll('.ss1').forEach((e, i) => t2(e, () => { if (b.has(i)) return; b.add(i); l(); ton(420 + b.size * 50); const n = b.size; if (n === 7) { j.textContent = '7 × 9 cm = 63 cm'; siap('Sisi dalam tidak dikira.'); } else { j.textContent = `${n} × 9 cm = ${n * 9} cm`; cakap('Tekan sisi luar yang lain.'); } })); t2(P.querySelector('.ss2'), () => silap('Ini sisi dalam. Jangan kira.')); }; l();
} },
rOkta: { tj: 'Oktagon dan Segi Empat Sama', sp: '6.3.1', hlm: 222, c: 'Sisi bercantum tidak dikira.', m() { kiraB({ w: 640, g: oktagonEmpat(), L: ['Oktagon: 7 × 4 m = 28 m', 'Segi empat: 10 + 10 + 10 = 30 m', 'Baki sisi kiri: 10 − 4 = 6 m', 'Jumlah: 28 + 30 + 6 = 64 m'], k: ['Satu sisi oktagon bercantum.', '4 m sudah ditutup oleh oktagon.', ''], j: 'Perimeter 64 m', c2: 'Mula pada satu sisi, pusing sekeliling.' }); } },
rLorek: { tj: 'Perimeter Kawasan Berlorek', sp: '6.3.1', hlm: 222, c: 'Ikut tepi kawasan berlorek.', m() { kiraB({ g: lorekPentagon(), L: ['4 sisi pentagon: 4 × 6 = 24 cm', '3 sisi segi empat: 3 × 5 = 15 cm', 'Baki tapak: 6 − 5 = 1 cm', 'Jumlah: 24 + 15 + 1 = 40 cm'], k: ['Segi empat sama dikeluarkan.', 'Dua bahagian kecil di tapak.', ''], j: 'Perimeter 40 cm', c2: 'Buku: 6 + 6 + 5 + 6 + 5 + 6 + 6 = 40' }); } },
rSilap: { tj: 'Cari Kesilapan', sp: '6.3.1', hlm: 222, c: 'Perimeter kawasan jingga sahaja.', m() {
  const s = '<div class="hrg" style="font-size:28px">4 + 5 + 2 + 1 + 1 = 13 m</div>', g = h => `<div class="brg">${tigaTiga(h)}${s}</div>`;
  soalR([[g(0), 'Nombor mana salah?', '4 m', ['4 m', '5 m', '2 m'], 'Petak kuning tidak termasuk.'], [g(0), 'Sepatutnya berapa?', '3 m', ['1 m', '3 m', '5 m'], '4 m − 1 m'], [g(1), 'Perimeter yang betul?', '12 m', ['12 m', '13 m', '14 m'], '3 + 5 + 2 + 1 + 1']]);
} },
rCuba: { tj: 'Cuba Ini', sp: '6.3.1', hlm: 223, c: 'Hitung perimeter setiap bentuk.', m() {
  soalR([[GP.pentaHeksa, 'Semua sisi 3 cm. Perimeter?', '27 cm', ['24 cm', '27 cm', '33 cm'], '9 sisi luar × 3'], [GP.bentukL, 'Perimeter?', '42 m', ['37 m', '42 m', '52 m'], 'Tolak sisi bercantum: 2 × 5'], [GP.tepatHeksa, 'Perimeter?', '28 m', ['25 m', '28 m', '34 m'], '5 × 3 + 2 + 6 + 2 + 3'], [GP.pentaTiga, 'Perimeter?', '36 cm', ['34 cm', '36 cm', '41 cm'], '4 × 5 + 7 + 7 + 1 + 1'], [GP.oktagonV, 'Perimeter kawasan kuning?', '49 m', ['40 m', '49 m', '54 m'], '7 × 5 + 7 + 7']]);
} },
ingat3: { tj: 'Ingat!', sp: '6.3.1', hlm: 221, c: 'Salin dalam buku.', m() { ingat(['<mark>Perimeter</mark> jumlah panjang semua sisi luar', '<mark>Sisi dalam</mark> yang bercantum tidak dikira', 'Tentukan <mark>satu sisi mula</mark> untuk mengira', 'Cari dahulu <mark>sisi yang tidak diberi</mark>']); } },
/* 4 luas */
lPetak: { tj: 'Luas pada Grid', sp: '6.3.2', hlm: 224, c: 'Kira luas A dan luas B. Kemudian tambah.', m() { kiraB({ g: GL.petak(), L: ['A = 4 × 4 = 16 unit²', 'B = 1/2 × 2 × 4 = 4 unit²', '16 unit² + 4 unit² = 20 unit²'], k: ['Segi tiga: separuh × tapak × tinggi', 'Tambah dua luas.'], j: 'Luas gabungan 20 unit²' }); } },
lDinding: { tj: 'Cat Dinding', sp: '6.3.2', hlm: 224, c: 'Tingkap tidak dicat.', m() { kiraB({ g: GL.dinding(), L: ['A = 3 m × 2 m = 6 m²', 'B = 5 m × 3 m = 15 m²', '6 m² + 15 m² = 21 m²'], k: ['B: segi empat tepat di bawah.', 'Tambah dua luas.'], j: 'Luas dicat 21 m²' }); } },
lLayang: { tj: 'Dua Segi Tiga', sp: '6.3.2', hlm: 225, c: 'Tapak kuning: 10 + 60 + 10.', m() { kiraB({ w: 580, g: lyng(), L: ['Biru = 1/2 × 60 × 40 = 1 200 cm²', 'Kuning = 1/2 × 80 × 100 = 4 000 cm²', '1 200 + 4 000 = 5 200 cm²'], k: ['Tapak kuning 80 cm, tinggi 100 cm.', 'Tambah dua luas.'], j: 'Luas gabungan 5 200 cm²' }); } },
lRumput: { tj: 'Kawasan Berumput', sp: '6.3.2', hlm: 225, c: 'Ada ruang kosong. Tolak!', m() { kiraB({ g: GL.rumput(), L: ['Semua = 6 × 4.8 = 28.8 m²', 'Kosong = 2 × 2 = 4 m²', '28.8 − 4 = 24.8 m²'], k: ['Segi empat sama kosong.', 'Besar tolak kecil.'], j: 'Luas rumput 24.8 m²' }); } },
lTindih: { tj: 'Bentuk Bertindih', sp: '6.3.2', hlm: 233, c: 'Separuh segi tiga di luar. Lihat!', m() {
  const e = [GL.tindih(0), GL.tindih(1)].map(x => muat(x, 520)); kiraB({ g: `<div class="gt">${e[0]}</div>`, L: ['Segi empat = 80 × 80 = 6 400 cm²', 'Merah = 1/2 × 30 × 40 = 600 cm²', '6 400 + 600 = 7 000 cm²'], k: ['Tapak segi tiga merah: 60 ÷ 2 = 30.', 'Bahagian bertindih dikira sekali sahaja.'], j: 'Luas gabungan 7 000 cm²' });
  const asal = maju; maju = () => { const g = P.querySelector('.gt'); if (g) g.innerHTML = e[1]; return asal(); };
} },
lCuba: { tj: 'Cuba Ini', sp: '6.3.2', hlm: 225, c: 'Tambah atau tolak?', m() {
  soalR([[GL.a(), 'Luas gabungan?', '61 m²', ['53 m²', '61 m²', '73 m²'], '49 + ½ × 6 × 4'], [GL.b(), 'Luas gabungan?', '66 cm²', ['66 cm²', '96 cm²', '126 cm²'], '36 + ½ × 6 × 10'], [GL.c(), 'Luas kawasan coklat?', '8 000 m²', ['6 000 m²', '8 000 m²', '10 000 m²'], '10 000 − ½ × 50 × 80'], [GL.d(), 'Luas gabungan?', '17 m²', ['17 m²', '18 m²', '22 m²'], '12 + ½ × 2 × 5']]);
} },
ingat4: { tj: 'Ingat!', sp: '6.3.2', hlm: 224, c: 'Salin dalam buku.', m() { ingat(['<span>Segi empat = <mark>panjang × lebar</mark></span>', `<span>Segi tiga = <mark>${pr('1/2')} × tapak × tinggi</mark></span>`, '<span>Bentuk bercantum: <mark>tambah</mark> luas</span>', '<span>Ada bahagian dikeluarkan: <mark>tolak</mark> luas</span>']); } },
/* 5 isi padu */
iKubus: { tj: 'Kira Kubus Unit', sp: '6.4.1', hlm: 226, c: 'Pecahkan kepada dua bentuk.', m() {
  const B1 = kotakU(0, 0, 0, 9, 2, 3, '#5AB4F0'), T1 = kotakU(1, 0, 3, 2, 1, 3, '#FFB25C');
  kiraB({ g: kubusL([...B1, ...T1], 38), L: ['Jingga = 2 × 1 × 3 = 6 unit³', 'Biru = 9 × 2 × 3 = 54 unit³', '6 + 54 = 60 unit³'], k: ['Panjang × lebar × tinggi', 'Tambah dua isi padu.'], j: '60 kubus = 60 unit³' });
} },
iDua: { tj: 'Kuboid dan Kubus', sp: '6.4.1', hlm: 227, c: 'Kira satu demi satu.', m() { kiraB({ g: GI.dua(), L: ['Kuboid = 10 × 8 × 17 = 1 360 cm³', 'Kubus = 8 × 8 × 8 = 512 cm³', '1 360 + 512 = 1 872 cm³'], k: ['Kubus: semua sisi 8 cm.', 'Tambah dua isi padu.'], j: 'Isi padu 1 872 cm³' }); } },
iKeluar: { tj: 'Bahagian Dikeluarkan', sp: '6.4.1', hlm: 227, c: 'Isi padu asal tolak bahagian yang dikeluarkan.', m() { kiraB({ g: GI.terowong(), w: 540, L: ['Asal = 6 × 4 × 5 = 120 m³', 'Keluar = 3 × 2 × 4 = 24 m³', '120 − 24 = 96 m³'], k: ['Ruang kosong juga berbentuk kuboid.', 'Asal tolak keluar.'], j: 'Yang tinggal 96 m³' }); } },
iBina: { tj: 'Jumlah 59 Kubus', sp: '6.4.1', hlm: 226, c: 'Pilih satu kubus dan satu kuboid.', m() {
  const X = [[2, 2, 2, '#FFB25C'], [3, 3, 3, '#F27FB0'], [4, 4, 2, '#5AB4F0'], [5, 2, 3, '#7ED36B']], p = new Set(); let tamat = false;
  papar(`<div class="baris" style="align-items:stretch">${X.map(([a, b, c, w], i) => `<button type="button" class="kad bng" data-i="${i}" style="width:280px;display:grid;justify-items:center;align-content:space-between;gap:6px;padding:12px;font-size:26px">${kubusL(kotakU(0, 0, 0, a, b, c, w), 34)}<span>${a} × ${b} × ${c}</span></button>`).join('')}</div>`); const h = papar('<div class="hasil" style="min-width:640px">Tekan dua bentuk</div>');
  klik('.bng', (b, i) => { if (tamat) return; if (p.size === 2) { p.clear(); P.querySelectorAll('.bng').forEach(x => x.style.outline = ''); } if (p.has(i)) { p.delete(i); b.style.outline = ''; return; } p.add(i); b.style.outline = '7px solid #E0303F'; ton(480 + p.size * 80); const v = [...p].map(k => X[k][0] * X[k][1] * X[k][2]), s = jl(...v); h.textContent = v.length > 1 ? `${v.join(' + ')} = ${s} unit³` : `${v[0]} unit³`; if (p.size === 2) { if (s === 59) { tamat = true; siap('27 + 32 = 59. Tepat!'); } else silap(s > 59 ? 'Terlebih 59. Tukar bentuk.' : 'Kurang 59. Tukar bentuk.'); } });
} },
iCuba: { tj: 'Cuba Ini', sp: '6.4.1', hlm: 227, c: 'Tambah atau tolak?', m() {
  soalR([[GI.a(), 'Isi padu gabungan?', '168 m³', ['108 m³', '158 m³', '168 m³'], '3 × 2 × 10 + 12 × 3 × 3'], [GI.b(), 'Isi padu gabungan?', '3 224 cm³', ['2 744 cm³', '3 224 cm³', '3 884 cm³'], '2 744 + 10 × 6 × 8'], [GI.c(), 'Isi padu bongkah?', '17 496 mm³', ['5 184 mm³', '17 496 mm³', '22 680 mm³'], '22 680 − 16 × 18 × 18']]);
} },
ingat5: { tj: 'Ingat!', sp: '6.4.1', hlm: 226, c: 'Salin dalam buku.', m() { ingat(['<span>Isi padu = <mark>panjang × lebar × tinggi</mark></span>', '<span>Dua bentuk bercantum: <mark>tambah</mark></span>', '<span>Bahagian dikeluarkan: <mark>tolak</mark></span>', '<span>Unit isi padu: <mark>cm³</mark> atau <mark>m³</mark></span>']); } },
/* 6 selesaikan masalah */
mKolam: { tj: 'Pagar Kolam', sp: '6.5.1', hlm: 228, c: 'Pagar di sekeliling. Kira sisi luar.', m() { kiraB({ g: kolam(), L: ['Segi empat: 1 + 20 + 10 + 20 + 1 = 52 m', 'Oktagon: 7 × 8 = 56 m', '52 + 56 = 108 m'], k: ['Satu sisi oktagon bercantum.', 'Tambah semua sisi luar.'], j: 'Panjang pagar 108 m', c2: 'Semak: 64 + 60 − 2 × 8 = 108' }); } },
mKayu: { tj: 'Potong Bongkah Kayu', sp: '6.5.1', hlm: 229, c: 'Isi padu selepas dipotong?', m() { kiraB({ w: 540, g: GI.kayu(), L: ['Asal = 23 × 16 × 18 = 6 624 cm³', 'Potong = 14 × 16 × 14 = 3 136 cm³', '6 624 − 3 136 = 3 488 cm³'], k: ['Potongan berbentuk kuboid.', 'Asal tolak potongan.'], j: 'Yang tinggal 3 488 cm³', c2: 'Semak: 3 488 + 3 136 = 6 624' }); } },
mSiar: { tj: 'Bina Siar Kaki', sp: '6.5.1', hlm: 230, c: '1 m² kosnya RM100. Cukupkah RM4 000?', m() { kiraB({ g: siar(), L: ['A = 6 × 4 = 24 m²', 'B = 2 × 4 = 8 m²', 'Luas = 24 + 8 = 32 m²', 'Kos = 32 × RM100 = RM3 200'], k: ['B: siar kaki yang kecil.', 'Tambah dua luas.', 'Darab dengan kos 1 m².'], j: 'Ya, RM4 000 mencukupi', c2: 'Baki RM4 000 − RM3 200 = RM800' }); } },
mParit: { tj: 'Parit Keliling Kebun', sp: '6.5.1', hlm: 231, c: 'Garis putus-putus di dalam. Jangan kira.', m() { kiraB({ w: 540, g: parit(), L: ['Atas: 10 + 10 = 20 m', 'Kanan: 7.5 + 6.7 + 4.8 = 19 m', 'Bawah: 10.2 + 2.3 + 6.5 = 19 m', '20 + 19 + 19 = 58 m'], k: ['10 − 2.5 = 7.5', '4.8 − 2.5 = 2.3 dan 10 − 3.5 = 6.5', ''], j: 'Panjang parit 58 m', c2: 'Cari sisi yang tidak diberi dahulu.' }); } },
mCuba: { tj: 'Cuba Ini', sp: '6.5.1', hlm: 231, c: 'Perimeter, luas atau isi padu?', m() {
  soalR([[kad(), 'Perimeter kad yang tinggal?', '180 cm', ['130 cm', '180 cm', '200 cm'], '60 + 40 + 30 + 50'], [kad(), 'Luas kad yang tinggal?', '1 800 cm²', ['600 cm²', '1 800 cm²', '2 400 cm²'], '2 400 − ½ × 30 × 40'], [halaman(), 'Luas halaman berumput?', '675 m²', ['375 m²', '525 m²', '675 m²'], '25 × 15 + ½ × 40 × 15']]);
} },
mCuba2: { tj: 'Cuba Ini', sp: '6.5.1', hlm: 233, c: 'Kira dahulu. Kemudian pilih.', m() {
  soalR([[sawah(), 'Luas sawah?', '150 m²', ['120 m²', '150 m²', '180 m²'], '180 − ½ × 5 × 12'], [sawah(), 'Panjang tali air sekeliling?', '50 m', ['45 m', '50 m', '54 m'], '15 + 13 + 10 + 12'], [GI.u(), 'Isi padu kubus dipotong?', '216 cm³', ['36 cm³', '108 cm³', '216 cm³'], '6 × 6 × 6'], [GI.u(), 'Isi padu yang tinggal?', '1 080 cm³', ['936 cm³', '1 080 cm³', '1 296 cm³'], '18 × 6 × 12 − 216']]);
} },
ingat6: { tj: 'Ingat!', sp: '6.5.1', hlm: 228, c: 'Salin dalam buku.', m() { ingat(['<mark>Sekeliling</mark> cari perimeter', '<mark>Permukaan</mark> cari luas', '<mark>Bongkah</mark> cari isi padu', '<span>Bercantum <mark>+</mark> &nbsp; Dikeluarkan <mark>−</mark></span>']); } }
};
/* ==================== SUBTOPIK ==================== */
const kcl6 = n => svg(90, 86, pg(sekata(n, 45, 44, 2 * 38 * Math.sin(Math.PI / n)), WP[n], 4));
const SUB = [
  { nama: 'Poligon Sekata', w: '#8FD8F7', i: kcl6(5), s: ['kBina', 'kCiri', 'kPaksi', 'kPepen', 'kJadual', 'kTeka', 'ingat1'] },
  { nama: 'Ukur Sudut Pedalaman', w: '#FFD98A', i: '108°', s: ['uKenal', 'uPenta', 'uBaca', 'uHeksa', 'uSemua', 'uCuba', 'ingat2'] },
  { nama: 'Perimeter Bentuk Gabungan', w: '#BFE8A8', i: kcl6(6), s: ['rPenanda', 'rOkta', 'rLorek', 'rSilap', 'rCuba', 'ingat3'] },
  { nama: 'Luas Bentuk Gabungan', w: '#FFC4D6', i: 'cm²', s: ['lPetak', 'lDinding', 'lLayang', 'lRumput', 'lTindih', 'lCuba', 'ingat4'] },
  { nama: 'Isi Padu Bentuk Gabungan', w: '#A9E4E8', i: 'cm³', s: ['iKubus', 'iDua', 'iKeluar', 'iBina', 'iCuba', 'ingat5'] },
  { nama: 'Selesaikan Masalah', w: '#FFD3B8', i: '?', s: ['mKolam', 'mKayu', 'mSiar', 'mParit', 'mCuba', 'mCuba2', 'ingat6'] }
];
mulaNota();
