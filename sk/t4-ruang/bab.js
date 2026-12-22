'use strict';
/* Tahun 4 · Bab 6: Ruang. Buku teks hlm 199–214.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 4 · Bab 6', tajuk: 'Ruang' };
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
/* ==================== GEOMETRI ====================
   Semua rajah dikira daripada koordinat bucu. Tanda sudut, nama sudut, tanda sisi sama dan perimeter datang daripada bucu yang sama. */
const un = u => ({ u: [u] }), TG = '#1668B8', TR = '#1F7A3A', CK = '#C4006E'; // tegak, tirus, cakah
const beza = (a, b) => [b[0] - a[0], b[1] - a[1]];
const darjah = (A, i) => { const n = A.length, u = beza(A[i], A[(i + n - 1) % n]), v = beza(A[i], A[(i + 1) % n]); return Math.round(Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 1800 / Math.PI) / 10; };
const nama = d => d === 90 ? 'sudut tegak' : d < 90 ? 'sudut tirus' : 'sudut cakah', wS = d => d === 90 ? TG : d < 90 ? TR : CK;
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
/* ---------- kubus unit: projeksi serong, dilukis dari belakang ke depan ---------- */
const SX = .5, SY = .36;
function kubus(p, l, t, s, { ada = p * l * t, urut = 'lapis', w = '#5AB4F0' } = {}) { // lapis: penuhkan lapisan bawah dahulu
  const W = p * s + l * s * SX + 8, Hh = t * s + l * s * SY + 8, C = []; let n = 0;
  for (let z = 0; z < t; z++) for (let y = 0; y < l; y++) for (let x = 0; x < p; x++) if (n++ < ada) C.push([x, l - 1 - y, z]);
  C.sort((a, b) => b[1] - a[1] || a[2] - b[2] || a[0] - b[0]); // y = jauh ke belakang
  const isi = C.map(([x, y, z]) => { const X = 4 + x * s + y * s * SX, Y = Hh - 4 - (z + 1) * s - y * s * SY, dx = s * SX, dy = s * SY; return `<g stroke="${DK}" stroke-width="2.5" stroke-linejoin="round"><path d="M${X} ${Y}h${s}v${s}h${-s}z" fill="${w}"/><path d="M${X} ${Y}l${dx} ${-dy}h${s}l${-dx} ${dy}z" fill="${terang(w)}"/><path d="M${X + s} ${Y}l${dx} ${-dy}v${s}l${-dx} ${dy}z" fill="${gelap(w)}"/></g>`; }).join('');
  return { w: W, h: Hh, isi, n: C.length };
}
const campur = (h, k, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - f) + k * f).toString(16).padStart(2, '0')).join(''), terang = h => campur(h, 255, .45), gelap = h => campur(h, 0, .22);
// kuboid pejal p x l x t dengan ukuran; k piksel setiap unit
function kuboid(p, l, t, k, w, L, { nm = '', mT = '', s = 1 } = {}) { // L: [panjang, lebar, tinggi]
  const a = p * k, b = l * k * SX, c = l * k * SY, h = t * k, x = 20, y = 16 + c, W = x + a + b + (L[2] || L[1] ? 118 : 20), Hh = y + h + 50;
  return svg(W, Hh, `<g stroke="${DK}" stroke-width="4" stroke-linejoin="round"><path d="M${x} ${y}h${a}v${h}h${-a}z" fill="${w}"/><path d="M${x} ${y}l${b} ${-c}h${a}l${-b} ${c}z" fill="${mT || terang(w)}"/><path d="M${x + a} ${y}l${b} ${-c}v${h}l${-b} ${c}z" fill="${gelap(w)}"/></g>${teks(x + a / 2, y + h / 2 + 13, nm, 38, '#fff')}${L[0] ? teks(x + a / 2, y + h + 38, L[0], 27) : ''}${L[1] ? teks(x + a + b / 2 + 14, y + h - c / 2 + 30, L[1], 27, DK, 'start') : ''}${L[2] ? teks(x + a + b + 12, y - c + h / 2 + 8, L[2], 27, DK, 'start') : ''}`, s, `Kuboid ${L.filter(Boolean).join(', ')}`);
}
/* ---------- soalan dengan rajah berubah. Q: [rajah, soalan, jawapan, pilihan, petunjuk] ---------- */
const soalR = Q => soalSisi(Q[0][0], Q.map(([g, t, j, p, x]) => [t, j, p, x, g]));
/* ---------- garis pada papan geo ---------- */
const garisL = (a, b, w = DK, t = 8) => grs(a[0], a[1], b[0], b[1], w, t);
const PSG = { // pasangan garis pada grid: [a, b, c, d]
  P: [[2, 1], [2, 6], [0, 4], [5, 4]], Q: [[0, 3], [5, 0], [1, 6], [5, 1]], R: [[3, 0], [3, 6], [1, 5], [5, 1]], S: [[0, 4], [4, 0], [2, 6], [6, 2]], U: [[0, 1], [6, 1], [0, 4], [6, 4]], V: [[1, 5], [4, 1], [0, 1], [4, 4]] };
const jenis = ([a, b, c, d]) => { const u = beza(a, b), v = beza(c, d); return u[0] * v[1] === u[1] * v[0] ? 0 : u[0] * v[0] + u[1] * v[1] === 0 ? 1 : 2; };
const psg = (n, s = 1) => { const g = PSG[n].map(p => p.map(v => 14 + v * 30)); return svg(208, 208, petakG(14, 14, 6, 6, 30) + garisL(g[0], g[1], '#1668B8') + garisL(g[2], g[3], '#E0303F'), s); };
/* ==================== SLAID ==================== */
const A = {
/* 1 sudut */
sTegak: { tj: 'Bucu dan Sudut', sp: '6.1.1', hlm: 199, c: 'Tekan setiap bucu. Lihat sudutnya.', m() {
  const X = [[segi(60, 60, 400, 240), '#FFD9E6', 'segi empat tepat'], [segi(640, 60, 240, 240), '#CFE4FF', 'segi empat sama']], b = new Set();
  papar(svg(960, 370, X.map(([A, w, n], k) => pg(A, w) + A.map((p, i) => `<g class="bc" data-k="${k}" data-i="${i}" role="button" tabindex="0" aria-label="bucu ${i + 1}" style="cursor:pointer"><g class="ts"></g><circle cx="${p[0]}" cy="${p[1]}" r="30" fill="#fff" fill-opacity=".01"/><circle cx="${p[0]}" cy="${p[1]}" r="12" fill="#E0303F"/></g>`).join('') + teks(pst(A)[0], 350, n, 30)).join(''), .88));
  const t = papar('<div class="hasil">0 sudut</div>');
  P.querySelectorAll('.bc').forEach(g => { const go = () => { const id = g.dataset.k + g.dataset.i; if (b.has(id)) return; b.add(id); g.querySelector('.ts').innerHTML = tSudut(X[+g.dataset.k][0], +g.dataset.i, 54); ton(480 + b.size * 40); t.textContent = b.size === 8 ? 'Setiap satu ada 4 bucu dan 4 sudut tegak' : `${b.size} sudut tegak`; cakap('Ruang antara dua garisan yang bertemu.'); if (b.size === 8) siap('Bilangan bucu sama dengan bilangan sudut.'); }; g.onclick = () => { g.blur(); go(); }; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } }; });
} },
sPutar: { tj: 'Bina Sudut', sp: '6.1.1', hlm: 199, c: 'Gerakkan garis. Bina sudut yang diminta.', m() {
  const Q = [['tirus', d => d < 90], ['tegak', d => d === 90], ['cakah', d => d > 90 && d < 180]]; let q = 0, d = 150, k = false; const ini = kini;
  papar(`<div class="baris" style="gap:50px"><div class="gm"></div><div style="display:grid;gap:18px;justify-items:center;width:400px"><div class="hasil"></div><div class="besar" style="font-size:44px;letter-spacing:0"></div><div class="baris"><button type="button" class="bt" data-t="15" style="min-width:150px">Buka</button><button type="button" class="bt" data-t="-15" style="min-width:150px">Tutup</button></div><button type="button" class="bt u" id="smk">Semak</button></div></div>`);
  const l = () => { const O = [290, 300], a = d * Math.PI / 180, B = [O[0] + 230 * Math.cos(a), O[1] - 230 * Math.sin(a)], T = [B, O, [540, 300]]; P.querySelector('.gm').innerHTML = svg(580, 340, `<rect width="580" height="340" rx="26" fill="#fff"/>${tSudut(T, 1, 80)}${d !== 90 ? `<path d="M290 300V70" stroke="#8895AE" stroke-width="4" stroke-dasharray="10 9"/>` : ''}${garisL(O, T[2], DK, 10)}${garisL(O, B, '#E0303F', 10)}<circle cx="290" cy="300" r="13" fill="${DK}"/>`); P.querySelector('.hasil').innerHTML = `Bina sudut <b>${Q[q][0]}</b>`; P.querySelector('.besar').innerHTML = `<span style="color:${wS(d)}">${nama(d)}</span>`; }; l();
  klik('[data-t]', b => { if (k) return; const x = d + +b.dataset.t; if (x < 15 || x > 165) return goyang(b); d = x; ton(400 + d * 2); l(); cakap(d === 90 ? 'Tepat dengan garis putus-putus!' : d < 90 ? 'Lebih kecil daripada sudut tegak.' : 'Lebih besar daripada sudut tegak.'); });
  $('#smk').onclick = () => { if (k) return; if (!Q[q][1](d)) { goyang($('#smk')); return silap(`Itu ${nama(d)}.`); } k = true; if (++q === 3) { q--; siap(); } else { betul(); setTimeout(() => { if (kini !== ini) return; k = false; l(); cakap(`Sekarang bina sudut ${Q[q][0]}.`); }, 1500); } };
} },
sTirus: { tj: 'Sudut Tirus', sp: '6.1.1', hlm: 199, c: 'Bandingkan dengan penjuru kertas.', m() {
  const h = 110 * Math.sqrt(3), A1 = tiga(40, 240, 220, h, 110), A2 = tiga(370, 240, 150, 200, 75), l = k => () => { P.querySelector('.gm').innerHTML = svg(960, 300, `${pg(A1, '#C9F2C2')}${pg(A2, '#FFF3B0')}${k ? [0, 1, 2].map(i => tSudut(A1, i, 36) + tSudut(A2, i, 36)).join('') : ''}${[0, 1, 2].map(i => sama(A1, i)).join('')}${sama(A2, 0)}${sama(A2, 1)}${teks(150, 284, 'segi tiga sama sisi', 28)}${teks(445, 284, 'segi tiga sama kaki', 28)}${k > 1 ? (B => `<g class="muncul">${pg(segi(640, 60, 260, 180), '#fff')}${tSudut(segi(640, 60, 260, 180), 3, 70)}${pg([[640, 240], [640 + 200 * .5, 240 - 200 * s3], [860, 240]], '#C9F2C266', 5)}${tSudut([[640 + 200 * .5, 240 - 200 * s3], [640, 240], [860, 240]], 1, 60)}${teks(780, 284, 'lebih kecil', 28)}</g>`)() : ''}`); };
  belajar([() => { papar('<div class="gm"></div>'); l(0)(); }, () => { l(1)(); cakap('Setiap segi tiga ini ada 3 sudut tirus.'); }, () => { l(2)(); cakap('Tidak penuh sampai ke penjuru kertas.'); }, () => papar(H('Sudut tirus lebih kecil daripada sudut tegak'))]);
} },
sCakah: { tj: 'Sudut Cakah', sp: '6.1.1', hlm: 200, c: 'Satu sudut ini sangat terbuka!', m() {
  const T = [[60, 270], [200, 70], [620, 110]], O = T[1], l = k => () => { P.querySelector('.gm').innerHTML = svg(960, 310, `${pg(T, '#FFD9E6')}${k ? tSudut(T, 1, 60) + teks(262, 182, 'sudut cakah', 28, CK) : ''}${k > 1 ? tSudut(T, 0, 60) + tSudut(T, 2, 80) : ''}${k > 2 ? (B => `<g class="muncul">${pg([[700, 250], [700, 80], [900, 250]].map(p => p), 'none', 0)}${tSudut([[660, 110], [740, 250], [920, 250]], 1, 90)}<path d="M740 250V80" stroke="#8895AE" stroke-width="5" stroke-dasharray="10 9"/>${tSudut([[740, 80], [740, 250], [920, 250]], 1, 46)}${garisL([740, 250], [920, 250])}${garisL([740, 250], [660, 110], '#E0303F')}</g>`)() : ''}${teks(330, 300, 'segi tiga tak sama kaki', 28)}`); };
  belajar([() => { papar('<div class="gm"></div>'); l(0)(); }, () => { l(1)(); cakap('Ini sudut cakah.'); }, () => { l(2)(); cakap('Dua lagi sudut tirus.'); }, () => { l(3)(); cakap('Garisnya melepasi garis sudut tegak.'); }, () => papar(H('Sudut cakah lebih besar daripada sudut tegak'))]);
} },
sPeta: { tj: 'Carta Segi Tiga', sp: '6.1.1', hlm: 200, c: 'Kira dahulu. Kemudian tekan kad.', m() {
  const h = 90 * Math.sqrt(3), X = [['sama sisi', tiga(20, 180, 180, h, 90), '#FFC4D6', '3 sudut tirus<br>3 sisi sama panjang'], ['sama kaki', tiga(45, 180, 130, 165, 65), '#FFE27A', '3 sudut tirus<br>2 sisi sama panjang'], ['tak sama kaki', [[15, 40], [130, 75], [205, 185]], '#BFE8A8', '1 sudut cakah<br>2 sudut tirus'], ['bersudut tegak', [[25, 180], [25, 40], [200, 180]], '#BFD9FF', '1 sudut tegak<br>2 sudut tirus']], b = new Set();
  papar(`<div class="baris" style="gap:14px;align-items:stretch">${X.map(([n, A, w]) => `<button type="button" class="kad kbt">${svg(220, 210, pg(A, w))}<b>segi tiga<br>${n}</b><small></small></button>`).join('')}</div>`);
  klik('.kbt', (k, i) => { if (b.has(i)) return; b.add(i); const A = X[i][1]; k.querySelector('svg').insertAdjacentHTML('beforeend', A.map((p, j) => tSudut(A, j, 32)).join('') + (i < 2 ? A.map((p, j) => i && j === 2 ? '' : sama(A, j)).join('') : '')); k.querySelector('small').innerHTML = X[i][3]; k.classList.add('ok'); ton(480 + i * 70); cakap(`Segi tiga ${X[i][0]}.`); if (b.size === 4) siap('Semua segi tiga ada 3 sudut.'); });
} },
sCuba: { tj: 'Cuba Ini', sp: '6.1.1', hlm: 214, c: 'Lihat sudut yang ditanda.', m() {
  const p = ['sudut tirus', 'sudut tegak', 'sudut cakah'], g = (A, i, w) => svg(420, 330, pg(A, w) + tSudut(A, i, 56, '#E0303F')), a = 35 * Math.PI / 180, r = ([x, y]) => [210 + x * Math.cos(a) - y * Math.sin(a), 170 + x * Math.sin(a) + y * Math.cos(a)], Hx = sekata(6, 210, 165, 145);
  const X = [[tiga(30, 260, 360, 150, 180), 0, '#A9E4E8'], [[[-110, -90], [-110, 100], [80, 100]].map(r), 1, '#E3CCFF'], [[[30, 280], [390, 90], [300, 280]], 2, '#FFB3B3']];
  soalR([...X.map(([A, i, w]) => [g(A, i, w), 'Apakah nama sudut ini?', nama(darjah(A, i)), p, 'Bandingkan dengan penjuru buku.']), [svg(420, 330, pg(Hx, '#FFE27A') + Hx.map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#E0303F"/>`).join('')), 'Heksagon sekata ada berapa sudut?', '6', ['4', '6', '8'], 'Kira bucu merah.'], [svg(420, 330, pg(Hx, '#FFE27A') + Hx.map((q, i) => tSudut(Hx, i, 40, '#E0303F')).join('')), 'Apakah nama sudutnya?', nama(darjah(Hx, 0)), p, 'Lebih besar daripada sudut tegak?']]);
} },
ingat1: { tj: 'Ingat!', sp: '6.1.1', hlm: 199, c: 'Salin dalam buku.', m() { ingat(['<mark>Sudut tegak</mark> seperti penjuru buku', '<mark>Sudut tirus</mark> lebih kecil daripada sudut tegak', '<mark>Sudut cakah</mark> lebih besar daripada sudut tegak', 'Bilangan bucu <mark>sama dengan</mark> bilangan sudut']); } },
/* 2 garis */
gSelari: { tj: 'Garis Selari', sp: '6.2.1', hlm: 201, c: 'Ukur jarak antara dua garis.', m() {
  const l = k => () => { P.querySelector('.gm').innerHTML = svg(1000, 250, `<rect width="1000" height="250" rx="26" fill="#fff"/>${[70, 180].map(y => garisL([40, y], [960, y], '#1668B8', 10) + `<path d="M480 ${y - 14}l22 14-22 14" stroke="#1668B8" stroke-width="7" fill="none"/>`).join('')}${[150, 330, 660, 850].slice(0, k).map(x => `<g class="muncul"><path d="M${x} 80V170M${x - 9} 90l9-12 9 12M${x - 9} 160l9 12 9-12" stroke="#E0303F" stroke-width="5" fill="none"/>${teks(x + 16, 135, '3 cm', 28, '#C9202F', 'start')}</g>`).join('')}`); };
  belajar([() => { papar('<div class="gm"></div>'); l(0)(); }, () => { l(1)(); cakap('Di sini 3 cm.'); }, () => { l(2)(); cakap('Di sini pun 3 cm.'); }, () => { l(4)(); cakap('Jarak sentiasa sama.'); }, () => { papar(H('Garis selari: jarak sama, tidak bersilang')); cakap('Landasan kereta api. Apa lagi contohnya?'); }]);
} },
gSerenjang: { tj: 'Garis Serenjang', sp: '6.2.1', hlm: 201, c: 'Dua garis ini bersilang. Lihat sudutnya.', m() {
  const O = [170, 150], sil = (k) => svg(340, 300, `<rect width="340" height="300" rx="24" fill="#fff"/>${k ? tSudut([[170, 30], O, [310, 150]], 1, 60) : ''}${garisL([170, 24], [170, 276], '#1668B8', 10)}${garisL([30, 150], [310, 150], '#E0303F', 10)}`);
  belajar([() => papar(`<div class="baris gs" style="gap:30px">${sil(0)}</div>`), () => { P.querySelector('.gs').innerHTML = sil(1); cakap('Bersilang pada sudut tegak.'); }, () => { P.querySelector('.gs').insertAdjacentHTML('beforeend', `<div class="muncul">${svg(300, 300, `<path d="M6 6h288v288H6z" fill="#A8622A"/>${[[22, 22], [156, 22], [22, 156], [156, 156]].map(([x, y]) => `<rect x="${x}" y="${y}" width="122" height="122" fill="#BFE6FA"/>`).join('')}<path d="M150 22v256M22 150h256" stroke="#FFC21A" stroke-width="6"/>`)}</div>`); cakap('Bingkai tingkap.'); }, () => { P.querySelector('.gs').insertAdjacentHTML('beforeend', `<div class="muncul">${svg(340, 300, `<g transform="translate(20 0)">${teks(150, 34, 'Utara', 28)}${teks(150, 294, 'Selatan', 28)}${teks(-16, 160, 'Barat', 28, DK, 'start')}${teks(316, 160, 'Timur', 28, DK, 'end')}${grs(150, 46, 150, 262, '#1668B8', 7)}${grs(76, 150, 224, 150, '#1668B8', 7)}<path d="M138 60l12-18 12 18M138 248l12 18 12-18M88 138 70 150l18 12M212 138l18 12-18 12" fill="none" stroke="#1668B8" stroke-width="6"/>${tSudut([[150, 50], [150, 150], [210, 150]], 1, 34)}</g>`)}</div>`); cakap('Arah utara dan timur.'); }, () => papar(H('Garis serenjang bersilang pada sudut tegak'))]);
} },
gPilih: { tj: 'Selari atau Serenjang?', sp: '6.2.1', hlm: 201, c: 'Lihat pasangan garis. Pilih bekasnya.', m() {
  const N = ['P', 'Q', 'S', 'R', 'U', 'V']; let j = 0; papar('<div class="tg1"></div>');
  papar(`<div class="baris" style="gap:18px;align-items:stretch">${[['Garis selari', '#C9F2C2'], ['Garis serenjang', '#BFD9FF'], ['Bukan kedua-duanya', '#FFD9E6']].map(([n, w], i) => `<button type="button" class="bkl" data-i="${i}" style="--w:${w}"><b>${n}</b><span></span></button>`).join('')}</div>`);
  const l = () => { P.querySelector('.tg1').innerHTML = `<div class="muncul" data-a="${jenis(PSG[N[j]])}">${psg(N[j], .84)}</div>`; }; l();
  klik('.bkl', (b, i) => { if (j >= N.length) return; const a = jenis(PSG[N[j]]); if (a !== i) { goyang(b); return silap(['Jaraknya sentiasa sama.', 'Lihat sudut silangnya: sudut tegak.', 'Jarak tidak sama, sudut tidak tegak.'][a]); } b.querySelector('span').insertAdjacentHTML('beforeend', `<i class="muncul">${psg(N[j], .5)}</i>`); if (++j === N.length) { P.querySelector('.tg1').remove(); siap(); } else { betul(); l(); } });
} },
gLukis1: { tj: 'Lukis Garis Selari', sp: '6.2.2', hlm: 202, c: 'Sediakan pembaris, pensel dan buku.', m() {
  const pb = '<g transform="rotate(-24 480 160)"><rect x="180" y="120" width="600" height="80" rx="6" fill="#FFE27A" fill-opacity=".9" stroke="#C98A00" stroke-width="4"/><path d="' + Array.from({ length: 30 }, (_, i) => `M${190 + i * 20} 120v${i % 5 ? 12 : 22}`).join('') + '" stroke="#8A5A00" stroke-width="3"/></g>', g = y => `<g transform="rotate(-24 480 160)"><path class="muncul" d="M200 ${y}H760" stroke="#1668B8" stroke-width="8" stroke-linecap="round"/></g>`;
  const l = k => () => { P.querySelector('.gm').innerHTML = svg(960, 320, `${petakG(0, 0, 24, 8, 40)}${k < 3 ? pb : ''}${k ? g(116) : ''}${k > 1 ? g(204) : ''}`); };
  belajar([() => { papar('<div class="gm"></div>'); l(0)(); cakap('Letak pembaris.'); }, () => { l(1)(); cakap('Lukis garis di tepi atas pembaris.'); }, () => { l(2)(); cakap('Lukis garis di tepi bawah pembaris.'); }, () => { l(3)(); cakap('Angkat pembaris.'); }, () => { papar(H('Dua garis selari')); cakap('Adakah garis ini akan bertemu?'); }]);
} },
gLukis2: { tj: 'Lukis Garis Serenjang', sp: '6.2.2', hlm: 202, c: 'Guna dua pembaris.', m() {
  const pb = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#FFE27A" fill-opacity=".9" stroke="#C98A00" stroke-width="4"/>` + `<path d="${w > h ? Array.from({ length: w / 20 - 1 }, (_, i) => `M${x + 10 + i * 20} ${y}v${i % 5 ? 10 : 18}`).join('') : Array.from({ length: h / 20 - 1 }, (_, i) => `M${x + w} ${y + 10 + i * 20}h${i % 5 ? -10 : -18}`).join('')}" stroke="#8A5A00" stroke-width="3"/>`;
  const l = k => () => { P.querySelector('.gm').innerHTML = svg(960, 320, `${petakG(0, 0, 24, 8, 40)}${k < 4 ? pb(200, 84, 560, 60) : ''}${k > 1 && k < 4 ? pb(416, 84, 60, 230) : ''}${k ? garisL([200, 80], [760, 80], '#1668B8') : ''}${k > 2 ? garisL([480, 80], [480, 300], '#E0303F') : ''}${k > 4 ? tSudut([[480, 300], [480, 80], [760, 80]], 1, 46) : ''}`); };
  belajar([() => { papar('<div class="gm"></div>'); l(0)(); cakap('Letak pembaris melintang.'); }, () => { l(1)(); cakap('Lukis satu garis melintang.'); }, () => { l(2)(); cakap('Letak pembaris kedua menegak.'); }, () => { l(3)(); cakap('Lukis satu garis menegak.'); }, () => { l(5)(); cakap('Lukis tanda sudut tegak.'); }, () => papar(H('Dua garis serenjang'))]);
} },
gTitik: { tj: 'Sambung Titik', sp: '6.2.2', hlm: 203, c: 'Mula dari titik T. Tekan titik kedua.', m() {
  const Q = [['Garis selari dengan RS', [1, 5], [6, 1], [4, 6], 0], ['Garis serenjang dengan RS', [1, 1], [9, 1], [5, 1], 1], ['Garis serenjang dengan RS', [1, 5], [5, 3], [3, 1], 1]], X = p => [40 + p[0] * 47, 24 + p[1] * 47]; let q = 0, k = false, v = null; const ini = kini;
  papar('<div class="hasil"></div>'); papar('<div class="gm"></div>');
  const l = () => { const [t, R, S, T] = Q[q]; P.querySelector('.hasil').textContent = t; P.querySelector('.gm').innerHTML = svg(1020, 330, `<rect width="1020" height="330" rx="24" fill="#fff"/>${garisL(X(R), X(S), '#1668B8', 9)}${v ? garisL(X(T), X(v), k ? '#1F7A3A' : '#E0303F', 9) : ''}${Array.from({ length: 21 * 7 }, (_, n) => { const p = [n % 21, Math.floor(n / 21)], [x, y] = X(p); return `<g class="tk" data-p="${p}" style="cursor:pointer"><rect x="${x - 23.5}" y="${y - 23.5}" width="47" height="47" fill="#fff" fill-opacity=".01"/><circle cx="${x}" cy="${y}" r="6" fill="#8895AE"/></g>`; }).join('')}${[[R, 'R', '#1668B8'], [S, 'S', '#1668B8'], [T, 'T', '#E0303F']].map(([p, n, w]) => { const [x, y] = X(p); return `<circle cx="${x}" cy="${y}" r="12" fill="${w}" pointer-events="none"/>${teks(x + (n === 'R' ? -22 : 24), y - 12, n, 30, w).replace('<text', '<text pointer-events="none"')}`; }).join('')}`);
    P.querySelectorAll('.tk').forEach(g => g.onclick = () => { if (k) return; const p = g.dataset.p.split(',').map(Number); if (p + '' === T + '') return; v = p; const j = jenis([R, S, T, p]); k = j === Q[q][4]; l(); if (!k) return silap(Q[q][4] ? 'Belum sudut tegak. Cuba titik lain.' : 'Belum selari. Kira petak ke tepi dan ke atas.'); if (++q === Q.length) { q--; siap('Setiap garis boleh ada banyak jawapan!'); } else { betul(); setTimeout(() => { if (kini !== ini) return; k = false; v = null; l(); cakap(Q[q][0] + '.'); }, 1700); } }); }; l();
} },
gPeta: { tj: 'Peta Jalan', sp: '6.2.1', hlm: 203, c: 'Bayangkan jalan sebagai garis lurus.', m() {
  // Jalan Merak dan Jalan Enggang dilukis serenjang: arah (3, -4) dan (4, 3)
  const j = (a, b) => garisL(a, b, '#8895AE', 40) + `<path d="M${a}L${b}" stroke="#fff" stroke-width="3" stroke-dasharray="14 12"/>`, t = (x, y, s, r) => `<g transform="rotate(${r} ${x} ${y})">${teks(x, y + 9, s, 25).replace('<text', '<text stroke="#fff" stroke-width="7" paint-order="stroke"')}</g>`;
  soalSisi(svg(620, 400, `<rect width="620" height="400" rx="24" fill="#D9F0C4"/>${j([60, 90], [600, 90])}${j([60, 200], [600, 200])}${j([510, 20], [510, 380])}${j([86, 372], [335, 40])}${j([40, 268], [240, 388])}`.replace('M40,268L240,388', 'M44,254L204,374').replace('M40 268L240 388', 'M44 254L204 374') + t(400, 90, 'Jalan Merpati', 0) + t(400, 200, 'Jalan Nuri', 0) + t(510, 300, 'Jalan Helang', -90) + t(245, 160, 'Jalan Merak', -53) + t(140, 322, 'Jalan Enggang', 37)), [['Selari dengan Jalan Merpati?', 'Jalan Nuri', ['Jalan Nuri', 'Jalan Helang', 'Jalan Merak'], 'Jaraknya sentiasa sama.'], ['Serenjang dengan Jalan Nuri?', 'Jalan Helang', ['Jalan Merak', 'Jalan Merpati', 'Jalan Helang'], 'Cari sudut tegak.'], ['Serenjang dengan Jalan Merak?', 'Jalan Enggang', ['Jalan Nuri', 'Jalan Enggang', 'Jalan Merpati'], 'Lihat silang di bawah.']]);
} },
ingat2: { tj: 'Ingat!', sp: '6.2.1', hlm: 201, c: 'Salin dalam buku.', m() { ingat(['<mark>Garis selari</mark> jarak sentiasa sama', 'Garis selari <mark>tidak bersilang</mark>', '<mark>Garis serenjang</mark> bersilang pada sudut tegak', 'Lukis guna <mark>pembaris</mark>']); } },
/* 3 perimeter */
pKad: { tj: 'Reben Sekeliling Kad', sp: '6.3.1', hlm: 204, c: 'Tekan butang. Tampal reben setiap sisi.', m() {
  let n = 0; const A = segi(110, 60, 240, 240), T = () => P.querySelector('.gm');
  papar(`<div class="baris" style="gap:50px"><div class="gm"></div><div style="display:grid;gap:18px;justify-items:center;width:480px"><div class="ayt" style="min-height:100px"></div><button type="button" class="bt u" id="tb">+ 1 sisi</button></div></div>`);
  const l = () => { T().innerHTML = svg(470, 370, `${petakG(50, 0, 6, 6, 60)}${pg(A, '#FFE0EA', 3)}<path d="M230 250q-70-50-54-86 16-28 54 6 38-34 54-6 16 36-54 86z" fill="#E0485A"/>${A.slice(0, n).map((p, i) => garisL(p, A[(i + 1) % 4], '#1F7A3A', 13)).join('')}${A.slice(0, n).map((p, i) => ukur(A, i, '4 unit', 36)).join('')}`); P.querySelector('.ayt').innerHTML = n ? `${Array(n).fill('4').join(' + ')} = <mark>${n * 4} unit</mark>` : 'Satu petak = 1 unit'; }; l();
  $('#tb').onclick = () => { if (n === 4) return; n++; ton(440 + n * 80); l(); cakap(`${n * 4} unit reben.`); if (n === 4) { $('#tb').outerHTML = H('Perimeter = 16 unit'); siap('Panjang sekeliling dipanggil perimeter.'); } };
} },
pHeks: { tj: 'Perimeter Heksagon', sp: '6.3.1', hlm: 204, c: 'Tekan setiap sisi. Kira sekeliling.', m() {
  const u = 70, hU = u * s3, A = sekata(6, 260, 180, 2 * u), b = new Set(); let gT = '';
  for (let r = -3; r < 3; r++) for (let c = -5; c < 5; c++) { const x = 260 + c * u + (r % 2 ? u / 2 : 0), y = 180 + r * hU; gT += `M${x} ${y}h${u}M${x} ${y}l${u / 2} ${hU}M${x + u} ${y}l${-u / 2} ${hU}`; }
  papar(`<div class="baris" style="gap:40px">${svg(520, 364, `<path d="${gT}" stroke="#fff" stroke-width="2.5" fill="none"/>${pg(A, '#FFC4D6')}${A.map((p, i) => `<g class="ss1" data-i="${i}" style="cursor:pointer">${garisL(p, A[(i + 1) % 6], '#fff', 60).replace('stroke="#fff"', 'stroke="#fff" stroke-opacity=".01"')}${garisL(p, A[(i + 1) % 6], '#8895AE', 9)}</g>`).join('')}`)}<div class="ayt" style="width:600px">Setiap sisi 2 unit</div></div>`);
  P.querySelectorAll('.ss1').forEach((g, i) => g.onclick = () => { if (b.has(i)) return; b.add(i); g.lastElementChild.setAttribute('stroke', '#E0303F'); g.lastElementChild.setAttribute('stroke-width', 14); g.insertAdjacentHTML('beforeend', ukur(A, i, '2', 30, 30)); ton(460 + b.size * 60); P.querySelector('.ayt').innerHTML = `${Array(b.size).fill('2').join(' + ')}<br>= <mark>${b.size * 2} unit</mark>`; if (b.size === 6) { P.querySelector('.ayt').insertAdjacentHTML('beforeend', H('6 × 2 unit = 12 unit')); siap('Heksagon ada 6 sisi sama panjang.'); } });
} },
pTiga: { tj: 'Perimeter Segi Tiga', sp: '6.3.1', hlm: 205, c: 'Tambah panjang semua sisi.', m() {
  const k = 26, X = [['sama sisi', tiga(80, 220, 7 * k, 7 * k * s3, 3.5 * k), ['7 cm', '7 cm', '7 cm'], [0, 1, 2], '3 × 7 cm = 21 cm', '#BFD9FF'], ['sama kaki', tiga(90, 220, 6 * k, Math.sqrt(55) * k, 3 * k), ['8 cm', '8 cm', '6 cm'], [0, 1], '8 + 8 + 6 = 22 cm', '#FFE27A'], ['bersudut tegak', [[86, 220], [86, 220 - 5 * 19], [86 + 12 * 19, 220]], ['5 cm', '13 cm', '12 cm'], [], '5 + 13 + 12 = 30 cm', '#E3CCFF']];
  belajar([() => papar(`<div class="baris kp3" style="align-items:stretch;gap:16px"></div>`) && tambah1(0), () => tambah1(1), () => tambah1(2), () => cakap('Perimeter ialah hasil tambah panjang semua sisi.')]);
  function tambah1(i) { const [n, A, L, s, h, w] = X[i]; P.querySelector('.kp3').insertAdjacentHTML('beforeend', `<div class="ktt muncul" style="width:390px">${svg(350, 280, pg(A, w) + A.map((p, j) => ukur(A, j, L[j], 32)).join('') + s.map(j => sama(A, j)).join('') + (i === 2 ? tSudut(A, 0, 30) : ''), .94)}<b>segi tiga ${n}</b>${H(h).replace('"hasil "', '"hasil" style="font-size:29px;padding:8px 12px;white-space:nowrap"')}</div>`); cakap(['Tiga sisi sama panjang: darab 3.', 'Dua sisi sama panjang.', '5 + 13 + 12 = ?'][i]); }
} },
pEmpat: { tj: 'Segi Empat dan Oktagon', sp: '6.3.1', hlm: 205, c: 'Sisi bertentangan sama panjang.', m() {
  const A = segi(90, 56, 360, 200), O = sekata(8, 210, 150, 84);
  belajar([() => papar(`<div class="baris kp2" style="gap:30px;align-items:stretch"><div class="ktt" style="width:580px">${svg(560, 300, pg(A, '#A9E4E8') + ukur(A, 0, '18 m', 30) + ukur(A, 1, '10 m', 26) + `<g class="lg tutupL">${ukur(A, 2, '18 m', 32, 27, '#C9202F')}${ukur(A, 3, '10 m', 26, 27, '#C9202F')}</g>` + sama(A, 0, 2) + sama(A, 2, 2) + sama(A, 1) + sama(A, 3))}</div><div class="ktt k8" style="width:480px;visibility:hidden">${svg(420, 300, pg(O, '#FFD98A') + O.map((p, i) => sama(O, i)).join('') + ukur(O, 5, '6 m', 26))}</div></div>`), () => { P.querySelector('.lg').classList.remove('tutupL'); cakap('Dua sisi lagi: 18 m dan 10 m.'); }, () => P.querySelector('.ktt').insertAdjacentHTML('beforeend', H('18 + 10 + 18 + 10 = 56 m')), () => { P.querySelector('.k8').style.visibility = ''; cakap('Oktagon sekata: 8 sisi sama panjang.'); }, () => { P.querySelector('.k8').insertAdjacentHTML('beforeend', H('8 × 6 m = 48 m')); cakap('Sisi sama panjang? Boleh darab!'); }]);
} },
pAkal: { tj: 'Perimeter 15 cm', sp: '6.3.1', hlm: 205, c: 'Poligon sekata mana perimeternya 15 cm?', m() {
  const X = [[3, 5, 1], [4, 4, 0], [5, 3, 1], [6, 2, 0]], b = new Set(); // [sisi, cm, betul]
  papar(`<div class="baris" style="align-items:stretch;gap:14px">${X.map(([n, c], i) => { const A = sekata(n, 120, 112, c * 26); return `<button type="button" class="kad kbt" data-i="${i}">${svg(240, 220, pg(A, ['#FFC4D6', '#BFD9FF', '#FFE27A', '#C9F2C2'][i]) + A.map((p, j) => sama(A, j)).join(''))}<b>satu sisi ${c} cm</b><small></small></button>`; }).join('')}</div>`);
  klik('.kbt', (k, i) => { if (b.has(i)) return; const [n, c, j] = X[i]; k.querySelector('small').textContent = `${n} × ${c} cm = ${n * c} cm`; if (!j) { goyang(k); return silap(`${n * c} cm. Bukan 15 cm.`); } b.add(i); k.classList.add('ok'); if (b.size === 2) siap('Segi tiga sama sisi dan pentagon sekata!'); else betul('Betul! Ada satu lagi.'); });
} },
pCuba: { tj: 'Cuba Ini', sp: '6.3.1', hlm: 205, c: 'Ada tanda merah? Sisinya sama panjang.', m() {
  const R = segi(150, 40, 108, 252), Hp = sekata(7, 210, 160, 110), T = (() => { const x = (49 + 36 - 25) / 14; return [[50, 270], [50 + x * 46, 270 - Math.sqrt(36 - x * x) * 46], [50 + 7 * 46, 270]]; })(), Pt = sekata(5, 210, 170, 170);
  const g = (A, w, L, s) => svg(430, 330, pg(A, w) + L.map((t, i) => t ? ukur(A, i, t, L[0] ? 28 : 38) : '').join('') + s.map(([i, k]) => sama(A, i, k)).join(''));
  soalR([[g(R, '#FFB86B', ['3 cm', '7 cm'], [[0, 1], [2, 1], [1, 2], [3, 2]]), 'Perimeter segi empat tepat?', '20 cm', ['10 cm', '20 cm', '21 cm'], '3 + 7 + 3 + 7'], [g(Hp, '#D9CFC4', ['', '', '', '', '', '', '4 cm'], [0, 1, 2, 3, 4, 5, 6].map(i => [i, 1])), 'Perimeter heptagon sekata?', '28 cm', ['11 cm', '24 cm', '28 cm'], '7 sisi: 7 × 4 cm'], [g(T, '#BFE8A8', ['6 m', '5 m', '7 m'], []), 'Perimeter segi tiga ini?', '18 m', ['11 m', '18 m', '42 m'], '6 + 5 + 7'], [g(Pt, '#A9E4E8', ['', '8 cm'], [0, 1, 2, 3, 4].map(i => [i, 1])), 'Perimeter pentagon sekata?', '40 cm', ['13 cm', '32 cm', '40 cm'], '5 × 8 cm']]);
} },
ingat3: { tj: 'Ingat!', sp: '6.3.1', hlm: 204, c: 'Salin dalam buku.', m() { ingat(['<mark>Perimeter</mark> hasil tambah panjang semua sisi', 'Segi empat tepat 18 m dan 10 m:', '18 + 10 + 18 + 10 = <mark>56 m</mark>', 'Poligon sekata: <mark>bilangan sisi × panjang satu sisi</mark>']); } },
/* 4 luas segi empat */
lPetak: { tj: 'Tampal Petak', sp: '6.3.2', hlm: 206, c: 'Setiap petak 1 unit persegi. Tekan petak.', m() {
  let n = 0; const s = 100, W = ['#F26FA8', '#FFC21A', '#F0902A'];
  papar(`<div class="baris" style="gap:50px"><svg class="gb" width="430" height="330" viewBox="0 0 430 330" role="group" aria-label="Segi empat tepat 4 kali 3">${Array.from({ length: 12 }, (_, i) => `<g class="pt" style="cursor:pointer"><rect x="${15 + i % 4 * s}" y="${15 + Math.floor(i / 4) * s}" width="${s}" height="${s}" fill="#fff" stroke="#8895AE" stroke-width="3" stroke-dasharray="8 6"/></g>`).join('')}<rect x="15" y="15" width="400" height="300" fill="none" stroke="${DK}" stroke-width="6" pointer-events="none"/></svg><div style="width:480px;display:grid;gap:16px;justify-items:center"><div class="besar" style="font-size:100px">0</div><div class="ayt">unit persegi</div></div></div>`);
  P.querySelectorAll('.pt').forEach((g, i) => g.onclick = () => { if (g.dataset.k) return; g.dataset.k = 1; const r = g.firstElementChild; r.setAttribute('fill', W[(i + Math.floor(i / 4)) % 3]); r.setAttribute('stroke', DK); r.removeAttribute('stroke-dasharray'); n++; ton(400 + n * 40); P.querySelector('.besar').textContent = n; cakap(`${n} unit persegi`); if (n === 12) { P.querySelector('.ayt').innerHTML = 'unit persegi' + H('Luas = 12 unit²'); siap('Besar permukaan dipanggil luas.'); } });
} },
lRumus: { tj: 'Panjang × Lebar', sp: '6.3.2', hlm: 206, c: 'Ada cara cepat. Lihat baris dan lajur.', m() {
  const s = 74, A = segi(70, 60, 4 * s, 3 * s), l = k => () => { P.querySelector('.gm').innerHTML = svg(430, 350, `${pg(A, '#FFE27A')}${k ? `<g class="muncul"><rect x="70" y="60" width="${4 * s}" height="${s}" fill="#F0902A"/></g>` : ''}${k > 1 ? `<g class="muncul"><rect x="70" y="60" width="${s}" height="${3 * s}" fill="#F26FA8" fill-opacity=".75"/></g>` : ''}<g fill="none">${petakG(70, 60, 4, 3, s, 'none').replace(/#B8C4D6/g, DK)}</g>${k ? teks(70 + 2 * s, 42, 'panjang 4 unit', 28) : ''}${k > 1 ? `<g transform="rotate(-90 40 171)">${teks(40, 180, 'lebar 3 unit', 28)}</g>` : ''}`); };
  belajar([() => { papar('<div class="baris" style="gap:40px"><div class="gm"></div><div class="kk pu" style="width:560px;min-height:250px;justify-content:center"></div></div>'); l(0)(); }, () => { l(1)(); P.querySelector('.pu').insertAdjacentHTML('beforeend', '<div class="ayt muncul">1 baris: 4 petak</div>'); cakap('Itulah panjangnya.'); }, () => { l(2)(); P.querySelector('.pu').insertAdjacentHTML('beforeend', '<div class="ayt muncul">1 lajur: 3 petak</div>'); cakap('Itulah lebarnya.'); }, () => { P.querySelector('.pu').insertAdjacentHTML('beforeend', '<div class="ayt muncul">4 unit × 3 unit = 12 unit²</div>'); cakap('Sama dengan bilangan petak!'); }, () => P.querySelector('.pu').insertAdjacentHTML('beforeend', H('Luas = panjang × lebar'))]);
} },
lSama: { tj: 'Luas Segi Empat Sama', sp: '6.3.2', hlm: 206, c: 'Semua sisi 4 cm.', m() {
  const A = segi(74, 44, 280, 280);
  belajar([() => papar(`<div class="baris" style="gap:40px">${svg(430, 370, petakG(4, -26, 6, 6, 70) + pg(A, '#E9605A') + `<path d="${[1, 2, 3].map(i => `M${74 + i * 70} 44v280M74 ${44 + i * 70}h280`).join('')}" stroke="#fff" stroke-width="3"/>` + ukur(A, 0, '4 cm', 22) + `<g transform="rotate(-90 52 184)">${teks(52, 190, '4 cm', 27)}</g>`)}<div class="kk pu" style="width:520px;min-height:260px;justify-content:center"><div class="ayt">Luas = panjang × lebar</div></div></div>`), () => { P.querySelector('.pu').insertAdjacentHTML('beforeend', '<div class="ayt muncul">= 4 cm × 4 cm</div>'); cakap('cm × cm = cm²'); }, () => { P.querySelector('.pu').insertAdjacentHTML('beforeend', H('= 16 cm²')); cakap('Sebut: 16 sentimeter persegi.'); }]);
} },
lDinding: { tj: 'Cat Dinding Biru', sp: '6.3.2', hlm: 207, c: 'Panjang 6 m, tinggi dinding 3 m.', m() {
  const k = 50, ox = 130, oy = 50;
  belajar([() => papar(`<div class="baris" style="gap:30px">${svg(640, 340, `<path d="M0 0H640L${ox + 6 * k} ${oy}H${ox}z" fill="#EDEFF4"/><path d="M0 340H640L${ox + 6 * k} ${oy + 3 * k}H${ox}z" fill="#F3D9A8"/><path d="M0 0 ${ox} ${oy}v${3 * k}L0 340z" fill="#CDD6E6"/><path d="M640 0 ${ox + 6 * k} ${oy}v${3 * k}L640 340z" fill="#FFE27A"/><rect x="${ox}" y="${oy}" width="${6 * k}" height="${3 * k}" fill="#7CC4F5" stroke="${DK}" stroke-width="4"/>${teks(ox + 3 * k, oy + 3 * k - 14, '6 m', 32)}${teks(ox + 6 * k - 14, oy + 1.5 * k, '3 m', 32, DK, 'end')}<path d="M40 60l44 14v170l-44 38z" fill="#fff" stroke="#8895AE" stroke-width="4"/>`)}<div class="kk pu" style="width:480px;min-height:240px;justify-content:center"><div class="ayt">Luas dinding biru</div></div></div>`), () => P.querySelector('.pu').insertAdjacentHTML('beforeend', '<div class="ayt muncul">= panjang × lebar</div>'), () => { P.querySelector('.pu').insertAdjacentHTML('beforeend', '<div class="ayt muncul">= 6 m × 3 m</div>'); cakap('m × m = m²'); }, () => { P.querySelector('.pu').insertAdjacentHTML('beforeend', H('= 18 m²')); cakap('Dinding kuning 3 m × 3 m. Luasnya?'); }]);
} },
lBina: { tj: 'Bina Segi Empat', sp: '6.3.2', hlm: 206, c: 'Ubah panjang dan lebar. Kejar luasnya!', m() {
  const Q = [12, 25, 24]; let q = 0, p = 2, b = 2, k = false; const ini = kini, s = 40;
  papar(`<div class="baris" style="gap:40px"><div class="gm"></div><div style="display:grid;gap:14px;justify-items:center;width:440px"><div class="hasil"></div><div class="ayt"></div>${[['Panjang', 'p'], ['Lebar', 'b']].map(([n, x]) => `<div class="baris"><button type="button" class="bt" data-x="${x}" data-d="-1" aria-label="${n} kurang 1" style="min-width:76px;font-size:34px">−</button><b style="font-size:32px;width:130px">${n}</b><button type="button" class="bt" data-x="${x}" data-d="1" aria-label="${n} tambah 1" style="min-width:76px;font-size:34px">+</button></div>`).join('')}<button type="button" class="bt u" id="smk">Semak</button></div></div>`);
  const l = () => { P.querySelector('.gm').innerHTML = svg(520, 360, petakG(20, 20, 12, 8, s) + pg(segi(20 + s, 20 + s, p * s, b * s), '#FFC21A') + `<path d="${Array.from({ length: p - 1 }, (_, i) => `M${20 + (i + 2) * s} ${20 + s}v${b * s}`).join('')}${Array.from({ length: b - 1 }, (_, i) => `M${20 + s} ${20 + (i + 2) * s}h${p * s}`).join('')}" stroke="#fff" stroke-width="3"/>`); P.querySelector('.hasil').innerHTML = `Bina luas ${Q[q]} unit²`; P.querySelector('.ayt').textContent = `${p} × ${b} = ${p * b}`; }; l();
  klik('[data-d]', e => { if (k) return; const v = (e.dataset.x === 'p' ? p : b) + +e.dataset.d; if (v < 1 || v > (e.dataset.x === 'p' ? 10 : 6)) return goyang(e); if (e.dataset.x === 'p') p = v; else b = v; ton(400 + p * b * 8); l(); });
  $('#smk').onclick = () => { if (k) return; if (p * b !== Q[q]) { goyang($('#smk')); return silap(p * b > Q[q] ? 'Luas terlebih.' : 'Luas terkurang.'); } k = true; if (++q === 3) { q--; siap('24 = 6 × 4 = 8 × 3. Banyak cara!'); } else { betul(); setTimeout(() => { if (kini !== ini) return; k = false; l(); cakap(q === 1 ? 'Kali ini segi empat sama.' : 'Cari cara kamu sendiri.'); }, 1500); } };
} },
lCuba: { tj: 'Cuba Ini', sp: '6.3.2', hlm: 208, c: 'Luas = panjang × lebar', m() {
  const g = (A, w, L, x = '') => svg(480, 330, pg(A, w) + L.map((t, i) => t ? ukur(A, i, t, 30) : '').join('') + x), R = segi(180, 40, 56, 252), D = (() => { const r = 125; return [[230, 160 - r], [230 + r, 160], [230, 160 + r], [230 - r, 160]]; })(), a = segi(60, 90, 300, 150);
  soalR([[svg(480, 330, petakG(40, 50, 8, 5, 48) + pg(segi(88, 98, 288, 144), '#3FA84A') + `<path d="${[1, 2, 3, 4, 5].map(i => `M${88 + i * 48} 98v144`).join('')}M88 146h288M88 194h288" stroke="#fff" stroke-width="3"/>`), 'Berapakah luasnya?', '18 unit²', ['9 unit²', '18 unit²', '20 unit²'], '6 petak × 3 petak'], [g(R, '#FFD98A', ['2 cm', '9 cm'], sama(R, 0) + sama(R, 2) + sama(R, 1, 2) + sama(R, 3, 2)), 'Luas segi empat tepat?', '18 cm²', ['11 cm²', '18 cm²', '22 cm²'], '9 cm × 2 cm'], [g(D, '#5A93E0', ['', '', '13 cm'], [0, 1, 2, 3].map(i => sama(D, i)).join('')), 'Luas segi empat sama?', '169 cm²', ['26 cm²', '52 cm²', '169 cm²'], '13 × 13'], [svg(560, 330, pg(segi(30, 60, 320, 20), '#FFC4D6') + pg(segi(420, 30, 80, 80), '#FFC4D6') + teks(190, 112, '32 cm', 27) + teks(460, 144, '8 cm', 27) + teks(14, 80, 'k', 30, MR) + teks(190, 50, 'P', 27) + teks(460, 80, 'R', 30) + teks(280, 230, 'Luas P = luas R', 34)), 'Berapakah nilai k?', '2 cm', ['2 cm', '4 cm', '8 cm'], 'Luas R = 64 cm². 64 ÷ 32 = ?']]);
} },
ingat4: { tj: 'Ingat!', sp: '6.3.2', hlm: 206, c: 'Salin dalam buku.', m() { ingat(['<mark>Luas</mark> besar permukaan', '<mark>Luas = panjang × lebar</mark>', '4 cm × 4 cm = 16 cm²', 'Unit luas: <mark>unit²</mark> <mark>cm²</mark> <mark>m²</mark>']); } },
/* 5 luas segi tiga */
tBelah: { tj: 'Belah Dua', sp: '6.3.2', hlm: 207, c: 'Potong segi empat tepat dari bucu ke bucu.', m() {
  const k = 40, l = n => () => { const g = n > 1 ? 34 : 0; P.querySelector('.gm').innerHTML = svg(500, 340, n < 1 ? pg(segi(90, 50, 8 * k, 6 * k), '#C98AE0') + teks(250, 324, '8 cm', 28) + teks(424, 180, '6 cm', 28, DK, 'start') : pg([[90 - g / 2, 50 - g / 3], [90 + 8 * k - g / 2, 50 - g / 3], [90 - g / 2, 50 + 6 * k - g / 3]], '#FFE27A') + pg([[90 + 8 * k + g / 2, 50 + g / 3], [90 + 8 * k + g / 2, 50 + 6 * k + g / 3], [90 + g / 2, 50 + 6 * k + g / 3]], '#C98AE0') + teks(260, 334, '8 cm', 28) + teks(432, 190, '6 cm', 28, DK, 'start')); }, t = h => P.querySelector('.pu').insertAdjacentHTML('beforeend', h);
  belajar([() => { papar('<div class="baris" style="gap:40px"><div class="gm"></div><div class="kk pu" style="width:580px;min-height:260px;justify-content:center"></div></div>'); l(0)(); t('<div class="ayt">Luas segi empat tepat<br>= 8 cm × 6 cm = 48 cm²</div>'); }, () => { l(1)(); cakap('Potong!'); }, () => { l(2)(); cakap('Dua segi tiga yang sama besar.'); }, () => { t('<div class="ayt muncul">Luas segi tiga ialah separuh</div>'); cakap('Bahagi dua.'); }, () => t(H('48 cm² ÷ 2 = 24 cm²'))]);
} },
tRumus: { tj: 'Setengah × Tapak × Tinggi', sp: '6.3.2', hlm: 207, c: 'Cari tapak. Cari tinggi.', m() {
  const T = [[410, 50], [410, 290], [90, 290]], pc = k => `<svg class="gb" width="560" height="150" viewBox="0 0 560 150" role="img" aria-label="setengah darab 8 cm darab 6 cm">${teks(30, 92, '=', 40)}${teks(78, 60, 1, 40)}${grs(60, 76, 96, 76)}${teks(78, 122, 2, 40)}${teks(270, 92, '× 8 cm × 6 cm', 40)}${k ? grs(62, 122, 94, 92, '#D62839', 4) + grs(170, 96, 200, 62, '#D62839', 4) + teks(186, 42, 4, 32, '#D62839') + teks(110, 142, 1, 28, '#D62839') : ''}</svg>`;
  const S0 = '<span class="phn"><b>1</b><b>2</b></span>', t = h => P.querySelector('.pu').insertAdjacentHTML('beforeend', h);
  belajar([() => papar(`<div class="baris" style="gap:30px"><div class="gm">${svg(500, 350, pg(T, '#C98AE0') + tSudut(T, 1, 34))}</div><div class="kk pu" style="width:620px;min-height:320px;justify-content:center"></div></div>`), () => { P.querySelector('.gm').innerHTML = svg(500, 350, pg(T, '#C98AE0') + tSudut(T, 1, 34) + garisL(T[1], T[2], '#E0303F', 9) + garisL(T[0], T[1], '#1668B8', 9) + teks(250, 334, 'tapak 8 cm', 30, '#C9202F') + teks(400, 34, 'tinggi 6 cm', 30, '#1668B8')); t(`<div class="ayt muncul">Luas = ${S0} × <span style="color:#C9202F">tapak</span> × <span style="color:#1668B8">tinggi</span></div>`); cakap('Tapak di bawah. Tinggi tegak dari tapak.'); }, () => { t(`<div class="pcx muncul">${pc(0)}</div>`); cakap('Masukkan nombor.'); }, () => { P.querySelector('.pcx').innerHTML = pc(1); cakap('8 ÷ 2 = 4'); }, () => { t(H('= 4 cm × 6 cm = 24 cm²')); cakap('Sama dengan cara belah dua!'); }]);
} },
tTinggi: { tj: 'Cari Tapak dan Tinggi', sp: '6.3.2', hlm: 207, c: 'Tinggi mesti tegak dari tapak. Tekan kad.', m() {
  const s = 40, X = [[tiga(60, 260, 4 * s, 5 * s, 2 * s), [[60, 260], [220, 260]], [[140, 60], [140, 260]], '#BFE6FA'], [[[80, 60], [80, 220], [280, 140]], [[80, 60], [80, 220]], [[80, 140], [280, 140]], '#FFB3C4'], [[[60, 260], [180, 260], [260, 100]], [[60, 260], [180, 260]], [[260, 100], [260, 260]], '#9FDCD0']], b = new Set();
  papar(`<div class="baris" style="gap:18px">${X.map(([A, , , w], i) => `<button type="button" class="kad kbt" style="width:350px">${svg(320, 300, petakG(20, 20, 7, 7, s) + pg(A, w))}<small>?</small></button>`).join('')}</div>`);
  klik('.kbt', (k, i) => { if (b.has(i)) return; b.add(i); const [A, t, h, w] = X[i]; k.querySelector('svg').innerHTML = petakG(20, 20, 7, 7, s) + pg(A, w) + (i === 2 ? `<path d="M180 260H268" stroke="#8895AE" stroke-width="5" stroke-dasharray="9 7"/>` : '') + garisL(...t, '#E0303F', 10) + `<path d="M${h[0]}L${h[1]}" stroke="#1668B8" stroke-width="8" stroke-dasharray="12 8"/>`; k.querySelector('small').innerHTML = `<span style="color:#C9202F">tapak</span> &nbsp; <span style="color:#1668B8">tinggi</span>`; k.classList.add('pilih'); k.style.scale = 1; ton(500 + i * 80); cakap(['Tinggi di tengah segi tiga.', 'Tapak tidak semestinya di bawah!', 'Tinggi boleh berada di luar.'][i]); if (b.size === 3) siap('Tapak dan tinggi bertemu pada sudut tegak.'); });
} },
tKaki: { tj: 'Kad Mana Betul?', sp: '6.3.2', hlm: 208, c: 'Mana tinggi segi tiga PQR?', m() {
  const k = 12, A = tiga(110, 250, 24 * k, 16 * k, 12 * k), S0 = '<span class="phn"><b>1</b><b>2</b></span>';
  papar(`<div class="baris" style="gap:30px">${svg(500, 320, pg(A, '#FFF3B0') + `<path d="M254 58V250" stroke="#1668B8" stroke-width="6" stroke-dasharray="11 8"/>` + tSudut([[254, 100], [254, 250], [398, 250]], 1, 26) + teks(268, 214, '16 cm', 27, '#1668B8', 'start') + teks(130, 150, '20 cm', 27) + teks(254, 292, '24 cm', 28) + sama(A, 0) + sama(A, 1) + teks(254, 44, 'P', 30) + teks(86, 262, 'R', 30) + teks(420, 262, 'Q', 30))}<div style="display:grid;gap:16px">${[['Kad 1', '24 cm × 16 cm', '192 cm²'], ['Kad 2', '24 cm × 20 cm', '240 cm²']].map(([n, x, j], i) => `<button type="button" class="kad duel" style="width:560px" data-i="${i}"><b class="cr">${n}</b><span>${S0} × ${x} = ${j}</span></button>`).join('')}</div></div>`);
  let t = false; klik('.duel', (b, i) => { if (t) return; if (i) { goyang(b); return silap('20 cm itu sisi condong, bukan tinggi.'); } t = true; b.classList.add('ok'); papar(H('Tinggi 16 cm. Luas PQR = 12 × 16 = 192 cm²')); siap('Tinggi mesti tegak dari tapak.'); });
} },
tAkal: { tj: 'Sama Luaskah?', sp: '6.3.2', hlm: 208, c: 'Kira petak tapak dan tinggi.', m() {
  const s = 44, R = [[2, 7], [4, 7], [4, 1]].map(p => p.map(v => 10 + v * s)), T = [[0, 5], [4, 5], [6, 2]].map(p => p.map(v => 10 + v * s)), S0 = '<span class="phn"><b>1</b><b>2</b></span>', kt = (A, w, n, h, tp) => `<div class="ktt" style="width:480px">${svg(330, 330, petakG(10, 10, 7, 7, s) + pg(A, w) + teks(...(n === 'R' ? [168, 296] : [172, 214]), n, 32) + `<g class="uk tutupL">${h}</g>`, .84)}<div class="jw2" style="min-height:62px"></div></div>`;
  belajar([() => papar(`<div class="baris" style="gap:26px">${kt(R, '#FFB86B', 'R', garisL(R[0], R[1], '#E0303F', 9) + garisL(R[1], R[2], '#1668B8', 9))}${kt(T, '#C9A6E8', 'S', garisL(T[0], T[1], '#E0303F', 9) + `<path d="M${T[1]}H${T[2][0]}" stroke="#8895AE" stroke-width="5" stroke-dasharray="8 6"/>` + garisL(T[2], [T[2][0], T[0][1]], '#1668B8', 9))}</div>`), () => { P.querySelectorAll('.uk')[0].classList.remove('tutupL'); P.querySelectorAll('.jw2')[0].innerHTML = `<div class="hasil">${S0} × 2 × 6 = 6 unit²</div>`; cakap('R: tapak 2 unit, tinggi 6 unit.'); }, () => { P.querySelectorAll('.uk')[1].classList.remove('tutupL'); P.querySelectorAll('.jw2')[1].innerHTML = `<div class="hasil">${S0} × 4 × 3 = 6 unit²</div>`; cakap('S: tapak 4 unit, tinggi 3 unit.'); }, () => cakap('Bentuk berbeza, luas sama!')]);
} },
tCuba: { tj: 'Cuba Ini', sp: '6.3.2', hlm: 208, c: 'Setengah × tapak × tinggi', m() {
  const k = 20, A = tiga(60, 290, 18 * k, 12 * k, 9 * k), B = tiga(40, 280, 16 * 24, 6 * 24, 8 * 24), g = 48;
  soalR([[svg(480, 330, petakG(24, 20, 9, 6, g) + pg([[72, 116], [72, 212], [312, 116]], '#FFE22A') + ''), 'Luas segi tiga kuning?', '5 unit²', ['5 unit²', '7 unit²', '10 unit²'], 'Tapak 5, tinggi 2. Separuh daripada 10.'], [svg(480, 340, pg(A, '#BFE05A') + `<path d="M240 50V290" stroke="${DK}" stroke-width="5" stroke-dasharray="10 8"/>` + teks(252, 200, '12 m', 27, DK, 'start') + teks(366, 160, '15 m', 27, DK, 'start') + teks(240, 326, '18 m', 27) + sama(A, 0) + sama(A, 1)), 'Luas segi tiga?', '108 m²', ['108 m²', '135 m²', '216 m²'], '9 × 12. Tinggi 12 m, bukan 15 m.'], [svg(480, 330, pg(segi(120, 40, 220, 220), '#F28A8A') + `<path d="M120 260 230 40 340 260z" fill="#fff" fill-opacity=".6" stroke="${DK}" stroke-width="5"/>` + teks(230, 298, '4 cm', 27) + teks(354, 160, '4 cm', 27, DK, 'start')), 'Luas segi tiga sama kaki di dalam?', '8 cm²', ['4 cm²', '8 cm²', '16 cm²'], 'Separuh daripada 4 × 4.'], [svg(480, 330, pg(B, '#3C6FD0') + `<path d="M232 136V280" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/>` + teks(244, 230, '6 m', 27, '#fff', 'start') + teks(350, 180, '10 m', 27, DK, 'start') + teks(232, 316, '16 m', 27)), 'Luas segi tiga?', '48 m²', ['48 m²', '80 m²', '96 m²'], '8 × 6']]);
} },
ingat5: { tj: 'Ingat!', sp: '6.3.2', hlm: 207, c: 'Salin dalam buku.', m() { const s = '<span class="phn"><b>1</b><b>2</b></span>'; ingat([`<span>Luas segi tiga = <mark>${s} × tapak × tinggi</mark></span>`, 'Segi tiga ialah <mark>separuh</mark> segi empat tepat', '<mark>Tinggi</mark> tegak dari tapak', `<span>${s} × 8 cm × 6 cm = 24 cm²</span>`]); } },
/* 6 isi padu */
iSatu: { tj: '1 Unit Padu', sp: '6.4.1', hlm: 209, c: 'Isi kotak dengan kubus. Tekan butang.', m() {
  let n = 0; const s = 92; papar('<div class="gm"></div>'); papar('<div class="besar" style="font-size:52px;letter-spacing:0"></div>'); papar('<button type="button" class="bt u" id="tb">+ 1 kubus</button>');
  const l = () => { const K = kubus(6, 1, 1, s), X = kubus(6, 1, 1, s, { ada: n }); P.querySelector('.gm').innerHTML = svg(K.w + 190, K.h + 60, `<g transform="translate(30 10)"><path d="M4 ${K.h - 4}h${6 * s}l${s * SX} ${-s * SY}v${-s}h${-6 * s}l${-s * SX} ${s * SY}z" fill="#fff" fill-opacity=".6" stroke="${DK}" stroke-width="4" stroke-dasharray="9 7"/>${X.isi}${teks(3 * s, K.h + 36, '6 unit', 28)}${teks(6 * s + 40, K.h + 6, '1 unit', 28, DK, 'start')}${teks(6 * s + 64, 66, '1 unit', 28, DK, 'start')}</g>`); P.children[2].textContent = `${n} unit³`; }; l();
  $('#tb').onclick = () => { if (n === 6) return; n++; ton(440 + n * 60); l(); cakap(n === 1 ? 'Satu kubus kecil: 1 unit padu.' : `${n} unit padu.`); if (n === 6) { $('#tb').outerHTML = H('Isi padu = 6 × 1 × 1 = 6 unit³'); siap('Isi padu ialah ruang yang dipenuhi.'); } };
} },
iLapis: { tj: 'Kubus 3 × 3 × 3', sp: '6.4.1', hlm: 209, c: 'Bina selapis demi selapis.', m() {
  let n = 0; const s = 66; papar('<div class="baris" style="gap:60px"><div class="gm" style="width:360px;height:310px;display:grid;align-items:end"></div><div class="kk pu" style="width:520px;gap:20px"><div class="ayt" style="min-height:104px"></div><button type="button" class="bt u" id="tb">+ 1 lapis</button></div></div>');
  const l = () => { const K = kubus(3, 3, Math.max(n, 1), s, { ada: n * 9, w: '#5AB4F0' }); P.querySelector('.gm').innerHTML = n ? svg(K.w, K.h, K.isi) : svg(K.w, 90, `<path d="M4 82h${3 * s}l${3 * s * SX} ${-3 * s * SY}h${-3 * s}z" fill="#fff" stroke="${DK}" stroke-width="4" stroke-dasharray="9 7"/>`); P.querySelector('.ayt').innerHTML = n ? `${n} lapis: ${n} × 9 kubus<br>= <mark>${n * 9} unit³</mark>` : 'Selapis ada berapa kubus?'; }; l();
  $('#tb').onclick = () => { if (n === 3) return; n++; ton(440 + n * 100); l(); cakap(n === 1 ? 'Selapis: 3 × 3 = 9 kubus.' : `${n * 9} kubus.`); if (n === 3) { $('#tb').outerHTML = H('3 × 3 × 3 = 27 unit³'); siap('Panjang × lebar × tinggi!'); } };
} },
iRumus: { tj: 'Panjang × Lebar × Tinggi', sp: '6.4.1', hlm: 210, c: 'Kubus A: semua tepi 4 cm.', m() {
  const t = h => P.querySelector('.pu').insertAdjacentHTML('beforeend', h);
  belajar([() => papar(`<div class="baris" style="gap:40px">${kuboid(4, 4, 4, 50, '#F0A22A', ['4 cm', '4 cm', '4 cm'], { nm: 'A' })}<div class="kk pu" style="width:640px;min-height:260px;justify-content:center"><div class="ayt">Isi padu<br>= panjang × lebar × tinggi</div></div></div>`), () => { t('<div class="ayt muncul">= 4 cm × 4 cm × 4 cm</div>'); cakap('4 × 4 = 16'); }, () => { t(H('= 64 cm³')); cakap('16 × 4 = 64. Sebut: sentimeter padu.'); }]);
} },
iKuboid: { tj: 'Dua Kuboid', sp: '6.4.1', hlm: 210, c: 'Yang mana lebih besar? Teka dahulu.', m() {
  belajar([() => papar(`<div class="baris kk2" style="gap:26px;align-items:stretch"><div class="ktt" style="width:600px">${kuboid(6, 2, 3, 48, '#D98C94', ['6 m', '2 m', '3 m'], { nm: 'W' })}<div class="jw2"></div></div><div class="ktt" style="width:420px">${kuboid(2, 2, 9, 23, '#4FB893', ['2 m', '2 m', '9 m'], { nm: 'T' })}<div class="jw2"></div></div></div>`), () => { P.querySelectorAll('.jw2')[0].innerHTML = H('6 × 2 × 3 = 36 m³'); cakap('Luas tapak 6 × 2 = 12. Darab tinggi 3.'); }, () => { P.querySelectorAll('.jw2')[1].innerHTML = H('2 × 2 × 9 = 36 m³'); cakap('Luas tapak 2 × 2 = 4. Darab tinggi 9.'); }, () => cakap('Bentuk berbeza, isi padu sama!')]);
} },
iTapak: { tj: 'Luas Tapak × Tinggi', sp: '6.4.1', hlm: 210, c: 'Luas permukaan atas kontena 12 m².', m() {
  const t = h => P.querySelector('.pu').insertAdjacentHTML('beforeend', h);
  belajar([() => papar(`<div class="baris" style="gap:40px">${kuboid(6, 2, 2, 56, '#3C8DDB', ['', '', '2 m'], { nm: '', mT: '#FFE27A' }).replace('</svg>', `${teks(210, 44, '12 m²', 30)}<circle cx="90" cy="184" r="20" fill="${DK}"/><circle cx="290" cy="184" r="20" fill="${DK}"/></svg>`)}<div class="kk pu" style="width:560px;min-height:240px;justify-content:center"><div class="ayt">Isi padu<br>= luas tapak × tinggi</div></div></div>`), () => { t('<div class="ayt muncul">= 12 m² × 2 m</div>'); cakap('Panjang × lebar sudah diberi: 12 m².'); }, () => { t(H('= 24 m³')); cakap('Unit isi padu: m³'); }]);
} },
iBina: { tj: 'Kira Kubus', sp: '6.4.1', hlm: 210, c: 'Ada kubus yang tersorok di belakang!', m() {
  const g = (p, l, t, s, w) => { const K = kubus(p, l, t, s, { w }); return svg(K.w, K.h, K.isi); }, q = (p, l, t, s, w, x) => [g(p, l, t, s, w), 'Berapakah isi padunya?', `${p * l * t} unit³`, x.map(v => `${v} unit³`), `${p} × ${l} × ${t}`];
  soalR([q(2, 2, 2, 100, '#F0902A', [6, 7, 8]), q(6, 2, 1, 60, '#E0485A', [6, 8, 12]), q(4, 3, 2, 72, '#3FA84A', [12, 24, 26])]);
} },
iCuba: { tj: 'Cuba Ini', sp: '6.4.1', hlm: 210, c: 'Panjang × lebar × tinggi', m() {
  soalR([[kuboid(3, 3, 3, 62, '#F27FB0', ['3 cm', '', '3 cm'], { nm: 'L' }), 'Isi padu kubus L?', `${3 * 3 * 3} cm³`, ['9 cm³', '18 cm³', '27 cm³'], '3 × 3 × 3'], [kuboid(8, 3, 4, 40, '#8A5A3A', ['8 cm', '3 cm', '4 cm'], { nm: 'M' }), 'Isi padu kuboid M?', `${8 * 3 * 4} cm³`, ['15 cm³', '96 cm³', '128 cm³'], '8 × 3 = 24. 24 × 4 = ?'], [kuboid(9, 7, 5, 30, '#3FA84A', ['9 cm', '7 cm', '5 cm']), 'Isi padu kotak tisu?', `${9 * 7 * 5} cm³`, ['21 cm³', '305 cm³', '315 cm³'], '63 × 5'], [kuboid(5, 4, 3, 44, '#E8C21A', ['', '4 cm', '']).replace('</svg>', `${teks(130, 156, '15 cm²', 30)}</svg>`), 'Permukaan kuning 15&nbsp;cm². Isi padu?', `${15 * 4} cm³`, ['19 cm³', '45 cm³', '60 cm³'], '15 cm² × 4 cm']]);
} },
ingat6: { tj: 'Ingat!', sp: '6.4.1', hlm: 209, c: 'Salin dalam buku.', m() { ingat(['<mark>Isi padu</mark> ruang yang dipenuhi', '<mark>Isi padu = panjang × lebar × tinggi</mark>', '4 cm × 4 cm × 4 cm = 64 cm³', 'Unit isi padu: <mark>unit³</mark> <mark>cm³</mark> <mark>m³</mark>']); } },
/* 7 masalah */
mPagar: { tj: 'Kandang Lembu', sp: '6.5.1', hlm: 211, c: 'Pagar: perimeter. Kandang: luas.', m() { const A = segi(70, 20, 170, 170); kira({ g: svg(310, 240, pg(A, '#A9DC7A') + [0, 1, 2, 3].map(i => sama(A, i)).join('') + teks(155, 228, '16 m', 28)), a: '', sisi: 1, asing: 1, lbl: ['Pagar 4 × 16 m', 'Luas 16 m × 16 m'], k: [darab(un('m'), 16, 4), darab2(un(''), 16, 16)], j: 'Pagar 64 m<br>Luas 256 m²', maks: 370, c2: 'Semak: 256 ÷ 16 = 16' }); } },
mKiub: { tj: 'Kiub dalam Kotak', sp: '6.5.1', hlm: 212, c: 'Kotak 16 cm × 12 cm × 8 cm. Kiub 4 cm.', m() { kira({ g: kuboid(16, 12, 8, 11, '#4FB8AE', ['16 cm', '12 cm', '8 cm']) + '<div class="ayt"><small>1 kiub = 4 × 4 × 4 = 64 cm³</small></div>', a: '', sisi: 1, lbl: ['16 × 12', '192 × 8', '1 536 ÷ 64'], k: [darab2(un(''), 16, 12), darab(un(''), 192, 8), bahagi(un(''), 1536, 64)], j: '24 buah kiub', maks: 320, c2: 'Semak: 4 baris × 3 lajur × 2 lapis = 24' }); P.querySelector('.kk').style.maxWidth = '420px'; } },
mSemak: { tj: 'Semak dengan Kiub', sp: '6.5.1', hlm: 212, c: 'Setiap kiub 4 cm. Susun selapis.', m() {
  let n = 0; const s = 58; papar('<div class="baris" style="gap:60px"><div class="gm" style="width:370px;height:230px;display:grid;align-items:end"></div><div class="kk pu" style="width:540px;gap:20px"><div class="ayt" style="min-height:150px"></div><button type="button" class="bt u" id="tb">+ 1 lapis</button></div></div>');
  const l = () => { const K = kubus(4, 3, Math.max(n, 1), s, { ada: n * 12, w: '#F0902A' }); P.querySelector('.gm').innerHTML = n ? svg(K.w, K.h, K.isi) : svg(K.w, 80, `<path d="M4 74h${4 * s}l${3 * s * SX} ${-3 * s * SY}h${-4 * s}z" fill="#fff" stroke="${DK}" stroke-width="4" stroke-dasharray="9 7"/>`); P.querySelector('.ayt').innerHTML = n ? `${n} lapis = <mark>${n * 12} kiub</mark>` : '16 ÷ 4 = 4<br>12 ÷ 4 = 3<br>8 ÷ 4 = 2'; }; l();
  $('#tb').onclick = () => { if (n === 2) return; n++; ton(500 + n * 120); l(); cakap(n === 1 ? '4 × 3 = 12 kiub selapis.' : 'Tinggi 8 cm: 2 lapis.'); if (n === 2) { $('#tb').outerHTML = H('4 × 3 × 2 = 24 kiub'); siap('Jawapan sama: 24 buah!'); } };
} },
mTaman: { tj: 'Taman Permainan', sp: '6.5.1', hlm: 214, c: 'Pagar sekeliling 50 m. Berapa lebarnya?', m() {
  const A = segi(80, 60, 16 * 22, 9 * 22), g = k => svg(520, 330, pg(A, '#BFE39A') + `<path d="M130 220v-80l70 80M330 220v-70h70v70" stroke="#E0303F" stroke-width="8" fill="none"/>` + ukur(A, 0, '16 m', 18) + ukur(A, 2, '16 m', 32) + (k ? ukur(A, 1, '9 m', 14, 30, '#C9202F') + ukur(A, 3, '9 m', 14, 30, '#C9202F') : ukur(A, 1, '?', 26, 34, MR) + ukur(A, 3, '?', 26, 34, MR))), t = h => P.querySelector('.pu').insertAdjacentHTML('beforeend', h);
  belajar([() => papar(`<div class="baris" style="gap:30px"><div class="gm">${g(0)}</div><div class="kk pu" style="width:560px;min-height:320px;justify-content:center"></div></div>`), () => { t('<div class="ayt muncul">16 m + 16 m = 32 m</div>'); cakap('Dua sisi panjang dahulu.'); }, () => { t('<div class="ayt muncul">50 m − 32 m = 18 m</div>'); cakap('Bakinya untuk dua lebar.'); }, () => { P.querySelector('.gm').innerHTML = g(1); t('<div class="ayt muncul">18 m ÷ 2 = <mark>9 m</mark></div>'); cakap('Lebar 9 m.'); }, () => { t(H('Luas = 16 m × 9 m = 144 m²')); cakap('Semak: 16 + 9 + 16 + 9 = 50'); }]);
} },
mBekas: { tj: 'Isi Padu Sama', sp: '6.5.1', hlm: 214, c: 'Isi padu A sama dengan B. Cari p.', m() {
  const t = h => P.querySelector('.pu').insertAdjacentHTML('beforeend', h);
  belajar([() => papar(`<div style="display:grid;gap:14px;justify-items:center"><div class="baris" style="gap:20px;align-items:flex-end">${kuboid(32, 2, 8, 11.5, '#E8A6A6', ['p', '2 cm', '8 cm'], { nm: 'A' })}${kuboid(8, 8, 8, 11.5, '#A98BD0', ['8 cm', '8 cm', '8 cm'], { nm: 'B' })}</div><div class="kk pu" style="max-width:1000px"></div></div>`), () => { t('<div class="ayt muncul">B: 8 × 8 × 8 = 512 cm³</div>'); cakap('Kubus: semua tepi sama.'); }, () => { t('<div class="ayt muncul">A: p × 2 × 8 = p × 16 = 512</div>'); cakap('2 × 8 = 16'); }, () => { t(H('p = 512 ÷ 16 = 32 cm')); cakap('Semak: 32 × 16 = 512'); }]);
} },
mCuba: { tj: 'Cuba Ini', sp: '6.5.1', hlm: 212, c: 'Lukis rajah dahulu.', m() {
  const q = (t, j, p, x) => [`<span style="font-size:38px">${t}</span>`, j, p, x];
  soal([q('Renda 240 cm menghias keliling alas meja segi empat sama. Panjang satu sisi?', `${240 / 4} cm`, ['60 cm', '80 cm', '120 cm'], '240 ÷ 4'), q('Luas alas meja bersisi 60 cm itu?', `${f(3600)} cm²`, ['240 cm²', '3 600 cm²', '14 400 cm²'], '60 × 60'), q('Kandang kambing 20 m × 16 m. Luasnya?', `${20 * 16} m²`, ['72 m²', '256 m²', '320 m²'], 'Panjang × lebar'), q('48 kubus bersisi 3 cm memenuhi kotak. Isi padu kotak?', `${f(48 * 27)} cm³`, ['144 cm³', '432 cm³', '1 296 cm³'], '1 kubus = 3 × 3 × 3 = 27 cm³')]);
} },
ingat7: { tj: 'Ingat!', sp: '6.5.1', hlm: 211, c: 'Salin dalam buku.', m() { ingat(['Sekeliling, pagar, reben <mark>perimeter</mark>', 'Permukaan, cat, tampal <mark>luas</mark>', 'Memenuhi ruang, kotak <mark>isi padu</mark>', '<mark>Lukis rajah</mark> dan tulis ukuran dahulu']); } }
};
const s3 = Math.sqrt(3) / 2;
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Kenal Sudut', w: '#8FD8F7', i: svg(80, 52, '<path d="M8 6V46H72" fill="none" stroke="#23304A" stroke-width="7"/><path d="M8 30h16v16" fill="none" stroke="#1668B8" stroke-width="5"/>'), s: ['sTegak', 'sPutar', 'sTirus', 'sCakah', 'sPeta', 'sCuba', 'ingat1'] },
  { nama: 'Garis Selari dan Garis Serenjang', w: '#FFC4D6', i: svg(130, 52, '<path d="M6 14h50M6 36h50M98 4v44M76 26h46" stroke="#23304A" stroke-width="7" stroke-linecap="round"/>'), s: ['gSelari', 'gSerenjang', 'gPilih', 'gLukis1', 'gLukis2', 'gTitik', 'gPeta', 'ingat2'] },
  { nama: 'Perimeter', w: '#BFE8A8', i: svg(90, 52, '<rect x="8" y="6" width="74" height="40" fill="#fff" stroke="#E0303F" stroke-width="7"/>'), s: ['pKad', 'pHeks', 'pTiga', 'pEmpat', 'pAkal', 'pCuba', 'ingat3'] },
  { nama: 'Luas Segi Empat', w: '#FFD98A', i: svg(90, 52, '<rect x="9" y="4" width="72" height="44" fill="#F0702A"/><path d="M27 4v44M45 4v44M63 4v44M9 26h72" stroke="#fff" stroke-width="3"/>'), s: ['lPetak', 'lRumus', 'lSama', 'lDinding', 'lBina', 'lCuba', 'ingat4'] },
  { nama: 'Luas Segi Tiga', w: '#E3CCFF', i: svg(90, 52, '<path d="M8 48 45 4 82 48z" fill="#8E5BD0"/><path d="M45 4v44" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>'), s: ['tBelah', 'tRumus', 'tTinggi', 'tKaki', 'tAkal', 'tCuba', 'ingat5'] },
  { nama: 'Isi Padu Pepejal', w: '#A9E4E8', i: (K => svg(K.w, K.h, K.isi))(kubus(3, 1, 1, 34)), s: ['iSatu', 'iLapis', 'iRumus', 'iKuboid', 'iTapak', 'iBina', 'iCuba', 'ingat6'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['mPagar', 'mKiub', 'mSemak', 'mTaman', 'mBekas', 'mCuba', 'ingat7'] }
];
mulaNota();
