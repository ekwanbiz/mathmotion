'use strict';
/* Tahun 4 · Bab 7: Koordinat, Nisbah dan Kadaran. Buku teks hlm 215–232.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 4 · Bab 7', tajuk: 'Koordinat, Nisbah dan Kadaran' };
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
    let i = 0, n = 0; while (i < str.length && (n = n * 10 + +str[i++]) < k && !(wang && i === pj(A[0]))); let r = r0, awal = n, L = i - 1;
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
  const pk = [...e.querySelectorAll('.pk')], buka = i => { pk[i].classList.remove('tutupL'); if (i && !o.asing) pk[i].previousElementSibling.classList.remove('tutupL'); }; if (!o.asing) pk.slice(1).forEach(x => { x.classList.add('tutupL'); x.previousElementSibling.classList.add('tutupL'); }); // kerja kedua muncul apabila tiba gilirannya
  const semua = w.flatMap((x, i) => x.S.map((s, j) => ({ i, j: j + 1, n: s.n }))), had = 11 - (o.t ? o.t.length : 0), per = Math.ceil(semua.length / had), L = [];
  for (let i = per - 1; i < semua.length + per - 1; i += per) { const z = Math.min(i, semua.length - 1), dari = Math.max(0, i - per + 1); L.push(() => { buka(semua[z].i); for (let q = dari; q <= z; q++) dedah(svg[semua[q].i], semua[q].j); const n = semua.slice(dari, z + 1).map(x => x.n).filter(Boolean).at(-1); if (n) cakap(n); }); }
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
const un = u => ({ u: [u] }), RM = { rm: 1, u: [] }, RS = { rm: 1, u: [], r: 100, w: 2 }; // RM: nilai ringgit; RS: nilai dalam sen
const svg = (w, h, isi, s = 1, nm = 'Rajah') => `<svg class="gb" width="${w * s}" height="${h * s}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${nm}">${isi}</svg>`;
const ktk = (x, y, w, h, c, t = 4, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${DK}" stroke-width="${t}"/>`;
/* ==================== SATAH CARTES ====================
   Semua titik, label dan garis dilukis daripada (x, y) yang sama melalui X() dan Y(), jadi titik sentiasa tepat pada persilangan garis. */
const MRH = '#E0303F', BRU = '#1668B8';
function satah(mx, my, s = 56, { w = '#EAF6FF', px = 1, py = 1, no = 1 } = {}) {
  const ox = 58, oy = my * s + 34, X = i => ox + i * s, Y = j => oy - j * s, W = X(mx) + 62, T = oy + 38;
  const grid = `<rect x="${ox}" y="${Y(my)}" width="${mx * s}" height="${my * s}" fill="${w}"/><path d="${Array.from({ length: mx + 1 }, (_, i) => `M${X(i)} ${oy}V${Y(my)}`).join('')}${Array.from({ length: my + 1 }, (_, j) => `M${ox} ${Y(j)}H${X(mx)}`).join('')}" stroke="#9DB4CC" stroke-width="2.5"/>`;
  const paksiX = `<g class="px">${grs(ox, oy, X(mx) + 24, oy, MRH, 5)}<path d="M${X(mx) + 22} ${oy - 8}l14 8-14 8z" fill="${MRH}"/>${teks(X(mx) + 50, oy + 9, '<tspan font-style="italic">x</tspan>', 32)}</g>`;
  const paksiY = `<g class="py">${grs(ox, oy, ox, Y(my) - 16, MRH, 5)}<path d="M${ox - 8} ${Y(my) - 14}l8-14 8 14z" fill="${MRH}"/>${teks(ox + 24, Y(my) - 7, '<tspan font-style="italic">y</tspan>', 28)}</g>`;
  const nx = Array.from({ length: mx }, (_, i) => teks(X(i + 1), oy + 34, i + 1, 26)).join(''), ny = Array.from({ length: my }, (_, j) => teks(ox - 24, Y(j + 1) + 9, j + 1, 26)).join('');
  const asas = grid + (px ? paksiX + (no ? nx : '') : '') + (py ? paksiY + (no ? ny : '') : '') + (no && px && py ? teks(ox - 22, oy + 32, 'O', 28) : '');
  return { X, Y, W, T, asas, s, lukis: (isi = '', z = 1, nm = 'Satah Cartes') => svg(W, T, asas + isi, z, nm),
    titik: (p, n = '', c = MRH, dx = 20, dy = -14, a = 'start') => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="9" fill="${c}" stroke="#fff" stroke-width="2"/>` + (n ? `<text x="${X(p[0]) + dx}" y="${Y(p[1]) + dy}" font-size="26" fill="${DK}" text-anchor="${a}" stroke="#fff" stroke-width="6" paint-order="stroke">${n}</text>` : ''),
    ikon: (p, g, z = 1, dx = 0) => `<g transform="translate(${X(p[0]) + dx + (p[0] ? 0 : 32 * z)} ${Y(p[1]) - (p[1] ? 0 : 28 * z)}) scale(${z})" stroke-linejoin="round" stroke-linecap="round">${GMB[g]}</g>`,
    jalan: (a, b, c = BRU) => { const [x1, y1, x2, y2] = [X(a[0]), Y(a[1]), X(b[0]), Y(b[1])], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, bx = x2 - ux * 14, by = y2 - uy * 14; return `<path d="M${x1} ${y1}L${bx} ${by}" stroke="${c}" stroke-width="7" stroke-dasharray="13 9" fill="none"/><path d="M${bx - uy * 10 - ux * 4} ${by + ux * 10 - uy * 4}L${x2 - ux * 4} ${y2 - uy * 4}L${bx + uy * 10 - ux * 4} ${by - ux * 10 - uy * 4}z" fill="${c}"/>`; },
    sasar: p => `<circle class="ttk" data-p="${p}" cx="${X(p[0])}" cy="${Y(p[1])}" r="${s / 2}" fill="#fff" fill-opacity=".01" role="button" tabindex="0" aria-label="(${p[0]}, ${p[1]})" style="cursor:pointer"/>` };
}
const ko = p => `(${p[0]}, ${p[1]})`;
// gambar kecil, pusat (0, 0), lebih kurang 48 × 48. Semua lukisan sendiri.
const S_ = `stroke="${DK}" stroke-width="3"`;
const GMB = {
  raya: `<g fill="#E9443A" ${S_}>${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-14" rx="10" ry="13" transform="rotate(${a})"/>`).join('')}</g><path d="M0 0 14-14" stroke="#FFC61A" stroke-width="5"/><circle cx="15" cy="-15" r="4" fill="#FFC61A"/>`,
  tasik: `<ellipse cx="0" cy="8" rx="25" ry="12" fill="#5AB4F0" ${S_}/><path d="M-12 8h10M2 13h10" stroke="#fff" stroke-width="3"/><path d="M-16-2v-12M14-3v-10" ${S_}/><circle cx="-16" cy="-15" r="8" fill="#3FA84A" ${S_}/><circle cx="14" cy="-14" r="7" fill="#3FA84A" ${S_}/>`,
  airterjun: `<path d="M-24 18V-14l10-8h28l10 8v32z" fill="#8A6A4E" ${S_}/><path d="M-8-22h16v38h-16z" fill="#BFE6FA" stroke="none"/><path d="M-3-18v32M4-18v32" stroke="#5AB4F0" stroke-width="3"/><ellipse cx="0" cy="19" rx="22" ry="6" fill="#5AB4F0" ${S_}/>`,
  pantai: `<path d="M-24 18q24-14 48 0z" fill="#F6D98A" ${S_}/><path d="M2 12Q6-4 0-14" fill="none" stroke="#8A5A3A" stroke-width="5"/><path d="M0-14q-14-8-20 4 12-4 20-4 14-10 20 4-12-6-20-4-4-10-12-8" fill="#3FA84A" ${S_}/>`,
  tokong: `<path d="M-14 20V4h28v16zM-10 4v-10h20V4z" fill="#F2B8B8" ${S_}/><path d="M-22 6q22-8 22-8t22 8zM-16-6q16-8 16-14 0 6 16 14z" fill="#D9483A" ${S_}/>`,
  kota: `<path d="M-22 20V-2h8v-10h8v6h12v-6h8v10h8v22z" fill="#D9CFC4" ${S_}/><path d="M-5 20V8q5-7 10 0v12" fill="#8A5A3A" ${S_}/>`,
  hutan: `<path d="M-12 20v-8M12 20v-8" stroke="#8A5A3A" stroke-width="6"/><path d="M-26 14l14-34 14 34z" fill="#3FA84A" ${S_}/><path d="M-1 14l13-28 13 28z" fill="#6CC04A" ${S_}/>`,
  feri: `<path d="M-26 6h52l-8 14h-36z" fill="#E9605A" ${S_}/><path d="M-18 6v-12h34v12z" fill="#fff" ${S_}/><path d="M-8-6v-10h16v10z" fill="#FFE27A" ${S_}/><path d="M-12 0h4M-2 0h4M8 0h4" stroke="#1668B8" stroke-width="4"/>`,
  jam: `<path d="M-20-6 0-24 20-6v26h-40z" fill="#A8683A" ${S_}/><circle cx="0" cy="5" r="12" fill="#fff" ${S_}/><path d="M0 5v-8M0 5h6" ${S_}/>`,
  lampu: `<path d="M-12-22h24l8 20h-40z" fill="#FFE27A" ${S_}/><path d="M0-2v18M-12 20h24" stroke="${DK}" stroke-width="5"/>`,
  gambar: `<rect x="-24" y="-18" width="48" height="36" fill="#C98A3A" ${S_}/><rect x="-17" y="-11" width="34" height="22" fill="#BFE6FA"/><path d="M-17 11l12-14 8 8 6-5 8 11z" fill="#3FA84A"/>`,
  bunga: `<path d="M-12 4h24l-4 18h-16z" fill="#D9743A" ${S_}/><circle cx="-9" cy="-8" r="8" fill="#F27FB0" ${S_}/><circle cx="9" cy="-8" r="8" fill="#FFC61A" ${S_}/><circle cx="0" cy="-16" r="8" fill="#E9605A" ${S_}/>`,
  burung: `<path d="M-4 20V6" stroke="#8A5A3A" stroke-width="5"/><path d="M-20 6h34" stroke="#8A5A3A" stroke-width="5"/><path d="M-14 6q-6-20 8-24 16 0 12 20z" fill="#3E7BD6" ${S_}/><path d="M4-14l16 4-14 6z" fill="#FFC61A" ${S_}/><circle cx="-2" cy="-11" r="3" fill="#fff"/>`,
  muzium: `<path d="M-24-4 0-22 24-4z" fill="#D9743A" ${S_}/><path d="M-20-4h40v22h-40z" fill="#FFF3D6" ${S_}/><path d="M-11-2v18M0-2v18M11-2v18" stroke="${DK}" stroke-width="4"/><path d="M-26 20h52" ${S_}/>`,
  bukit: `<path d="M-26 18q14-34 26-34t26 34z" fill="#6CC04A" ${S_}/><path d="M-6 18v-10h14v10zM-9 9l10-9 10 9z" fill="#E9605A" ${S_}/>`,
  kapal: `<path d="M-26 4q20-10 40-6 12 2 12 6-20 6-52 0z" fill="#fff" ${S_}/><path d="M-4 0 6-20h7L10-1zM-4 5l10 14h6L8 5zM-24 3l-3-13h6l7 10z" fill="#5A93E0" ${S_}/>`,
  periuk: `<path d="M-22-4h44v14q0 10-10 10h-24q-10 0-10-10z" fill="#E8EEF5" ${S_}/><path d="M-20-4q20-20 40 0z" fill="#E9605A" ${S_}/><path d="M-4-16h8" stroke="${DK}" stroke-width="6"/><circle cx="0" cy="8" r="4" fill="#FFC61A"/>`,
  tv: `<rect x="-26" y="-20" width="52" height="34" rx="3" fill="#23304A" ${S_}/><rect x="-21" y="-15" width="42" height="24" fill="#7CC8F2"/><path d="M-10 20h20" stroke="${DK}" stroke-width="5"/>`,
  seterika: `<path d="M-26 14q6-22 34-22h14v22z" fill="#5A93E0" ${S_}/><path d="M-6-8q0-12 12-12h16v12" fill="none" stroke="${DK}" stroke-width="5"/><path d="M-27 18h50" stroke="#8895AE" stroke-width="6"/>`,
  pemanas: `<rect x="-18" y="-22" width="28" height="40" rx="6" fill="#fff" ${S_}/><circle cx="-4" cy="2" r="7" fill="#E9605A" ${S_}/><path d="M-12-13h16" stroke="#5AB4F0" stroke-width="4"/><path d="M10-10q12 0 12 10v18" fill="none" stroke="#8895AE" stroke-width="5"/>`,
  peti: `<rect x="-16" y="-25" width="32" height="48" rx="4" fill="#C9D6E6" ${S_}/><path d="M-16-7h32M-10-19v7M-10-1v12" ${S_}/>`,
  beg: `<rect x="-18" y="-14" width="36" height="34" rx="9" fill="#3E7BD6" ${S_}/><path d="M-8-14v-8h16v8" fill="none" ${S_}/><rect x="-11" y="3" width="22" height="13" rx="3" fill="#FFC61A" ${S_}/>`,
  buku: `<path d="M-22-14h40v30h-40z" fill="#FFB02E" ${S_}/><path d="M-15-14v30" ${S_}/><path d="M-8-5h18M-8 3h18" stroke="#fff" stroke-width="4"/>`,
  bola: `<circle r="21" fill="#fff" ${S_}/><path d="M0-21A21 21 0 0 1 18-10L0 0zM18 11A21 21 0 0 1 0 21L0 0z" fill="#E9605A"/><path d="M-18-10A21 21 0 0 0-18 11L0 0z" fill="#3E9BD6"/><circle r="21" fill="none" ${S_}/>`,
  patung: `<circle cx="-13" cy="-15" r="7" fill="#C98A3A" ${S_}/><circle cx="13" cy="-15" r="7" fill="#C98A3A" ${S_}/><circle cy="-5" r="16" fill="#E0A85A" ${S_}/><ellipse cy="17" rx="13" ry="8" fill="#E0A85A" ${S_}/><circle cx="-6" cy="-8" r="2.5" fill="${DK}"/><circle cx="6" cy="-8" r="2.5" fill="${DK}"/><path d="M-5 0q5 5 10 0" fill="none" ${S_}/>`,
  kereta: `<path d="M-26 12V0l10-3 8-11h18l9 11 8 3v12z" fill="#3E9BD6" ${S_}/><path d="M-10-3l5-7h6v7zM5-10h5l5 7H5z" fill="#fff"/><circle cx="-13" cy="12" r="7" fill="${DK}"/><circle cx="14" cy="12" r="7" fill="${DK}"/>`,
  rumah: `<path d="M-18 20V-2h36v22z" fill="#FFE27A" ${S_}/><path d="M-25 0 0-22 25 0z" fill="#E9605A" ${S_}/><path d="M-5 20V6H6v14" fill="#8A5A3A" ${S_}/>`,
  sekolah: `<path d="M-25 20V-4h50v24z" fill="#FFD98A" ${S_}/><path d="M-28-4h56l-8-9h-40z" fill="#3E7BD6" ${S_}/><path d="M-17 4h8M-17 12h8M9 4h8M9 12h8" stroke="#fff" stroke-width="5"/><path d="M-4 20V6h8v14" fill="#8A5A3A" ${S_}/><path d="M0-13v-11h9v6H0" fill="#E9605A" ${S_}/>`,
  restoran: `<path d="M-21 20V-4h42v24z" fill="#fff" ${S_}/><path d="M-25-4l5-14h40l5 14z" fill="#E9605A" ${S_}/><path d="M-9-17l-3 13M8-17l3 13" stroke="#fff" stroke-width="5"/><path d="M-10 14V3M-13 3v4h6V3M8 14V3q6 2 0 7" fill="none" ${S_}/>`,
  cawan: `<path d="M-22-16h36v18q0 16-14 16h-8q-14 0-14-16z" fill="#BFE6FA" ${S_}/><path d="M14-10h6q8 8 0 16h-7" fill="none" ${S_}/>`,
  epal: `<path d="M0-10c-20-10-28 12-14 26 6 6 10 3 14 2 4 1 8 4 14-2C28 2 20-20 0-10z" fill="#E9443A" ${S_}/><path d="M0-10q0-8 5-12" fill="none" ${S_}/><path d="M4-15q8-8 14-2-8 6-14 2z" fill="#3FA84A"/>`,
  oren: `<circle cy="3" r="19" fill="#FF9A2E" ${S_}/><path d="M0-16q6-10 14-6-4 8-14 6z" fill="#3FA84A" ${S_}/>`,
  balang: `<rect x="-20" y="-16" width="40" height="38" rx="8" fill="#EAF6FF" ${S_}/><rect x="-16" y="-25" width="32" height="9" rx="3" fill="#5AB4F0" ${S_}/><g fill="#B5763A" stroke="#7A4A20" stroke-width="2"><circle cx="-9" cy="12" r="7"/><circle cx="7" cy="13" r="7"/><circle cx="0" cy="1" r="7"/><circle cx="-11" cy="-5" r="6"/><circle cx="11" cy="-3" r="6"/></g>`,
  durian: `<path d="M0-22l6 5 8-3 1 8 8 3-3 8 3 8-8 3-2 8-8-2-5 5-5-5-8 2-2-8-8-3 3-8-3-8 8-3 1-8 8 3z" fill="#9DB53A" ${S_}/><path d="M0-22v-6" stroke="#8A5A3A" stroke-width="6"/><path d="M-6-5l3-4 3 4M4 4l3-4 3 4M-10 7l3-4 3 4" fill="none" stroke="#5E7020" stroke-width="3"/>`
};
const ik = (g, z = 1, n = '') => svg(58, 58, `<g transform="translate(29 29)" stroke-linejoin="round" stroke-linecap="round">${GMB[g]}</g>`, z, n || g);
const banyak = (g, n, z = .8, c = 5) => `<div style="display:grid;grid-template-columns:repeat(${Math.min(n, c)},auto);gap:4px;justify-content:center">${ik(g, z).repeat(n)}</div>`;
const dua = (k, n, w = 460) => { const e = papar(`<div class="ss"><div class="sk gm">${k}</div><div class="kn" style="width:${w}px">${n || ''}</div></div>`); return [e.firstElementChild, e.lastElementChild]; };
const tmb = (e, h) => e.insertAdjacentHTML('beforeend', h);
const tekan = (sel, fn) => P.querySelectorAll(sel).forEach(g => { g.onclick = () => { g.blur(); fn(g); }; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(g); } }; });
const anak = (t, k = '') => `<div class="ayt muncul ${k}">${t}</div>`, nb = (a, b) => `<div class="nsb muncul"><b>${f(a)}</b><i>:</i><b>${f(b)}</b></div>`;
const wx = t => `<b style="color:#C9202F">${t}</b>`, wy = t => `<b style="color:${BRU}">${t}</b>`;
const PETA = [['tasik', 'Tasik Timun', [4, 5]], ['airterjun', 'Air Terjun Sejinjang', [4, 0]], ['pantai', 'Pantai Idaman', [0, 0]], ['kota', 'Kota Indah', [1, 3]], ['tokong', 'Tokong Hillview', [3, 1]], ['hutan', 'Hutan Simpan', [5, 4]]];
const FERI = { P: [2, 6], Q: [5, 4], R: [3, 3], S: [0, 3], T: [4, 0] };
// pilih dua barang supaya jumlah harganya tepat. D: [ikon, nama, [x, y], harga dalam sen]
function pilihDua(D, had, m, warna, s = 56, lain = () => '') {
  const G = satah(m[0], m[1], s, { w: warna }), h = v => nilai1(v, RS), [gm, kn] = dua('', `<div class="hasil jml">Jumlah ${h(had)}</div>${D.map((d, i) => `<button type="button" class="kad brs" data-i="${i}">${ik(d[0], .75)}<span>${d[1]}</span><b>${h(d[3])}</b></button>`).join('')}`, 500);
  const l = (a = []) => gm.innerHTML = G.lukis(lain(G) + D.map((d, i) => (a.includes(i) ? `<circle cx="${G.X(d[2][0])}" cy="${G.Y(d[2][1])}" r="33" fill="#FFE27A" stroke="#E07B00" stroke-width="5"/>` : '') + G.ikon(d[2], d[0]) + G.titik(d[2])).join('')); l();
  let a = [], k = false; const ini = kini, B = [...kn.querySelectorAll('.brs')];
  B.forEach((b, i) => b.onclick = () => { if (k) return; if (a.includes(i)) { a = a.filter(x => x !== i); b.classList.remove('pilih'); return l(a); } a.push(i); b.classList.add('pilih'); ton(520 + 90 * a.length); l(a); if (a.length < 2) return; k = true; const j = D[a[0]][3] + D[a[1]][3];
    kn.querySelector('.jml').innerHTML = `${h(D[a[0]][3])} + ${h(D[a[1]][3])} = <b>${h(j)}</b>`;
    if (j === had) { a.forEach(x => { B[x].classList.add('ok'); B[x].querySelector('b').textContent = ko(D[x][2]); }); return siap('Semak: ' + h(had) + ' − ' + h(D[a[1]][3]) + ' = ' + h(D[a[0]][3])); }
    silap(j < had ? 'Jumlahnya kurang. Cuba barang lain.' : 'Jumlahnya lebih. Cuba barang lain.'); setTimeout(() => { if (kini !== ini) return; B.forEach(x => x.classList.remove('pilih')); a = []; k = false; l(); kn.querySelector('.jml').innerHTML = `Jumlah ${h(had)}`; }, 1700); });
}
/* ==================== SLAID ==================== */
const A = {
/* 1 kenal dan tentukan koordinat */
kPaksi: { tj: 'Satah Cartes', sp: '7.1.1', hlm: 215, c: 'Ada dua garis nombor di sini.', m() {
  let gm, kn; const l = (px, py, o) => { const G = satah(6, 6, 56, { px, py, no: 1 }); gm.innerHTML = G.lukis(o ? `<circle cx="${G.X(0)}" cy="${G.Y(0)}" r="20" fill="none" stroke="#7A3FC4" stroke-width="6"/>` + G.titik([0, 0], '', '#7A3FC4') : ''); };
  belajar([() => { [gm, kn] = dua(''); l(1, 0); tmb(kn, anak('Paksi mengufuk ialah ' + wx('paksi-<i>x</i>'))); }, () => { l(1, 1); tmb(kn, anak('Paksi mencancang ialah ' + wy('paksi-<i>y</i>'))); cakap('Mencancang: dari bawah ke atas.'); }, () => { l(1, 1, 1); tmb(kn, anak('Titik persilangan dua paksi ialah <b style="color:#7A3FC4">asalan, O</b>')); cakap('O huruf, bukan sifar.'); }, () => { tmb(kn, H('Koordinat asalan (0, 0)')); cakap('Semua kiraan bermula di asalan.'); }]);
} },
kPeta: { tj: 'Peta Tempat Menarik', sp: '7.1.2', hlm: 215, c: 'Di manakah Tasik Timun?', m() {
  const G = satah(6, 6, 56, { w: '#FBEFC8' }), asas = PETA.map(([g, , p]) => G.ikon(p, g) + G.titik(p)).join(''); let gm, kn; const l = x => gm.innerHTML = G.lukis(asas + (x || '')), n = h => kn.innerHTML = h;
  const L = (p, q) => (p[0] ? G.jalan([0, 0], [p[0], 0], '#C9202F') : '') + (p[1] ? G.jalan([p[0], 0], p) : '') + (q || '');
  belajar([() => { [gm, kn] = dua(''); l(); n(anak('Tasik Timun')); }, () => { l(G.jalan([0, 0], [4, 0], '#C9202F')); tmb(kn, anak(wx('4 unit') + ' ke timur')); cakap('Mula dari asalan. Ikut paksi-x dahulu.'); }, () => { l(L([4, 5])); tmb(kn, anak(wy('5 unit') + ' ke utara')); cakap('Kemudian ikut paksi-y.'); }, () => { tmb(kn, H(`Tasik Timun (${wx(4)}, ${wy(5)})`)); cakap('Tulis paksi-x dahulu, kemudian paksi-y.'); },
    () => { l(L([4, 0])); n(anak('Air Terjun Sejinjang') + anak(`${wx('4 unit')} ke timur,<br>${wy('0 unit')} ke utara`) + H(`(${wx(4)}, ${wy(0)})`)); cakap('Air terjun ini berada di paksi-x.'); }, () => { l(L([3, 1])); n(anak('Tokong Hillview') + anak(`${wx('3 unit')} ke timur,<br>${wy('1 unit')} ke utara`) + H(`(${wx(3)}, ${wy(1)})`)); cakap('Apakah koordinat Kota Indah?'); }]);
} },
kFeri: { tj: 'Cari Feri', sp: '7.1.2', hlm: 216, c: 'Tekan feri di koordinat itu.', m() {
  const G = satah(6, 6, 56, { w: '#CFEBFA' }), Q = ['P', 'T', 'R', 'Q', 'S'], [gm, kn] = dua(G.lukis(Object.entries(FERI).map(([n, p]) => G.ikon(p, 'feri') + G.titik(p)).join('') + Object.entries(FERI).map(([n, p]) => `<g data-n="${n}">${G.sasar(p)}</g>`).join('')), '<div class="besar" style="letter-spacing:0"></div><div class="snr"></div>'); let q = 0;
  const t = () => kn.firstElementChild.innerHTML = q < 5 ? `(${wx(FERI[Q[q]][0])}, ${wy(FERI[Q[q]][1])})` : ''; t();
  tekan('.ttk', g => { if (q > 4) return; const n = g.parentNode.dataset.n; if (n !== Q[q]) return silap(`Ke kanan ${FERI[Q[q]][0]}, kemudian ke atas ${FERI[Q[q]][1]}.`);
    const s = gm.querySelector('svg'), p = FERI[n]; s.insertAdjacentHTML('beforeend', `<g pointer-events="none">${G.titik(p, n, '#1F7A3A', p[0] ? 30 : 66, -12)}</g>`); tmb(kn.lastElementChild, H(`Feri ${n} ${ko(p)}`, 'muncul')); q++; if (q === 5) { kn.firstElementChild.remove(); siap('Feri R dan S berada di baris yang sama.'); } else { betul(); t(); } });
} },
kTulis: { tj: 'Tulis Koordinat', sp: '7.1.2', hlm: 216, c: 'Tekan nombor paksi-x dahulu.', m() {
  const G = satah(6, 6, 56), Q = [['A', [5, 4]], ['B', [2, 3]], ['C', [0, 6]], ['D', [6, 0]]]; let q = 0, i = 0, k = false; const ini = kini;
  const [gm, kn] = dua('', '<div class="besar" style="letter-spacing:0;font-size:76px"></div><div class="kkn">' + [0, 1, 2, 3, 4, 5, 6].map(n => `<button type="button" class="bt" data-v="${n}">${n}</button>`).join('') + '</div>');
  const l = () => { const [n, p] = Q[q], K = '<span class="ktk">?</span>'; gm.innerHTML = G.lukis((i > 0 && p[0] ? G.jalan([0, 0], [p[0], 0], '#C9202F') : '') + (i > 1 && p[1] ? G.jalan([p[0], 0], p) : '') + G.titik(p, n)); kn.firstElementChild.innerHTML = `${n} (${i > 0 ? wx(p[0]) : K}, ${i > 1 ? wy(p[1]) : K})`; }; l();
  klik('.kkn .bt', b => { if (k) return; const p = Q[q][1]; if (+b.dataset.v !== p[i]) { goyang(b); return silap(i ? 'Berapa unit ke atas?' : 'Berapa unit ke kanan dari asalan?'); } i++; l(); if (i < 2) { ton(620); return cakap('Sekarang nombor paksi-y.'); } if (q === 3) { k = true; return siap('D di paksi-x. C di paksi-y.'); } k = true; betul(); setTimeout(() => { if (kini !== ini) return; k = false; q++; i = 0; l(); }, 1300); });
} },
kAkal: { tj: 'Titik K', sp: '7.1.2', hlm: 216, c: 'Segi empat sama. Di manakah titik K?', m() {
  const G = satah(6, 6, 56), T = [[1, 2], [1, 5], [4, 5]]; let gm, kn; const g = (a, b) => grs(G.X(a[0]), G.Y(a[1]), G.X(b[0]), G.Y(b[1]), BRU, 7), t = T.map(p => G.titik(p, ko(p), MRH, p[0] === 1 ? -4 : 16, p[1] === 2 ? 34 : -16)).join('');
  belajar([() => { [gm, kn] = dua(G.lukis(t)); tmb(kn, anak('(1, 2), (1, 5), (4, 5) dan K')); }, () => { gm.innerHTML = G.lukis(g(T[0], T[1]) + g(T[1], T[2]) + t); tmb(kn, anak('Panjang setiap sisi 3 unit')); cakap('Dari 2 ke 5 ada 3 unit.'); }, () => { gm.innerHTML = G.lukis(g(T[0], T[1]) + g(T[1], T[2]) + G.jalan(T[0], [4, 2], '#1F7A3A') + t); tmb(kn, anak('Dari (1, 2), gerak 3 unit ke kanan')); cakap('1 + 3 = 4'); }, () => { gm.innerHTML = G.lukis(`<rect x="${G.X(1)}" y="${G.Y(5)}" width="${3 * G.s}" height="${3 * G.s}" fill="#FFE27A" fill-opacity=".6"/>` + g(T[0], T[1]) + g(T[1], T[2]) + g(T[2], [4, 2]) + g([4, 2], T[0]) + t + G.titik([4, 2], 'K (4, 2)', '#1F7A3A', 12, 34)); tmb(kn, H('K (4, 2)')); cakap('Empat sisi sama panjang!'); }]);
} },
kCuba: { tj: 'Cuba Ini', sp: '7.1.2', hlm: 216, c: 'Lihat barang di dinding.', m() {
  const G = satah(4, 3, 88, { w: '#FFF6DC' }), D = [['jam', [0, 2]], ['lampu', [4, 2]], ['gambar', [2, 0]], ['bunga', [3, 3]]];
  soalSisi(G.lukis(D.map(([g, p]) => G.ikon(p, g, 1.25) + G.titik(p)).join('')), [['Nama paksi mengufuk?', 'paksi-x', ['paksi-x', 'paksi-y', 'asalan'], 'Mengufuk: dari kiri ke kanan'], ['Koordinat jam?', '(0, 2)', ['(2, 0)', '(0, 2)', '(2, 2)'], 'Paksi-x dahulu'], ['Koordinat lampu?', '(4, 2)', ['(4, 2)', '(2, 4)', '(4, 0)'], '4 ke kanan, 2 ke atas'], ['Apakah di (2, 0)?', 'gambar', ['jam', 'gambar', 'lampu'], '2 ke kanan, 0 ke atas'], ['Apakah di (3, 3)?', 'bunga', ['bunga', 'gambar', 'lampu'], '3 ke kanan, 3 ke atas']]);
} },
ingat1: { tj: 'Ingat!', sp: '7.1.1', hlm: 215, c: 'Salin dalam buku.', m() { ingat(['<mark>Paksi-x</mark> mengufuk', '<mark>Paksi-y</mark> mencancang', 'Asalan, O di <mark>(0, 0)</mark>', 'Koordinat ditulis <mark>(x, y)</mark>']); } },
/* 2 tanda titik */
tP: { tj: 'Tanda Titik P (4, 2)', sp: '7.1.2', hlm: 217, c: 'Mula dari asalan.', m() {
  const G = satah(7, 6, 56); let gm, kn; const J = G.jalan([0, 0], [4, 0], '#C9202F'), K = G.jalan([4, 0], [4, 2]);
  belajar([() => { [gm, kn] = dua(G.lukis()); tmb(kn, `<div class="besar" style="letter-spacing:0">P (${wx(4)}, ${wy(2)})</div>`); }, () => { gm.innerHTML = G.lukis(J); tmb(kn, anak(wx('4 unit') + ' ke kanan')); cakap('Nombor pertama ikut paksi-x.'); }, () => { gm.innerHTML = G.lukis(J + K); tmb(kn, anak(wy('2 unit') + ' ke atas')); cakap('Nombor kedua ikut paksi-y.'); }, () => { gm.innerHTML = G.lukis(J + K + G.titik([4, 2], 'P (4, 2)')); tmb(kn, H('Tanda titik, tulis P (4, 2)')); cakap('Titik tepat pada persilangan garis.'); }]);
} },
tQR: { tj: 'Titik pada Paksi', sp: '7.1.2', hlm: 217, c: 'Satu nombornya sifar.', m() {
  const G = satah(7, 6, 56); let gm, kn; const J = G.jalan([0, 0], [0, 5]), K = G.jalan([0, 0], [6, 0], '#C9202F'), Q = G.titik([0, 5], 'Q (0, 5)'), R = G.titik([6, 0], 'R (6, 0)', MRH, -10, -18);
  belajar([() => { [gm, kn] = dua(G.lukis()); tmb(kn, anak(`Q (${wx(0)}, ${wy(5)})`)); }, () => { gm.innerHTML = G.lukis(J); tmb(kn, anak('0 unit ke kanan,<br>5 unit ke atas')); cakap('Tidak bergerak ke kanan.'); }, () => { gm.innerHTML = G.lukis(J + Q); tmb(kn, H('Q di paksi-y')); }, () => { gm.innerHTML = G.lukis(Q); kn.innerHTML = ''; tmb(kn, anak(`R (${wx(6)}, ${wy(0)})`)); cakap('Bagaimana menanda titik R?'); }, () => { gm.innerHTML = G.lukis(Q + K + R); tmb(kn, anak('6 unit ke kanan,<br>0 unit ke atas') + H('R di paksi-x')); cakap('Tidak bergerak ke atas.'); }]);
} },
tTekan: { tj: 'Tandakan Titik', sp: '7.1.2', hlm: 217, c: 'Tekan tempat titik itu.', m() {
  const G = satah(6, 6, 56), Q = [['R', [0, 5]], ['S', [3, 0]], ['T', [1, 3]], ['U', [4, 4]]]; let q = 0; const S = []; for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) S.push(G.sasar([i, j]));
  const [gm, kn] = dua(G.lukis('<g class="tt" pointer-events="none"></g>' + S.join('')), '<div class="besar" style="letter-spacing:0"></div><div class="snr"></div>'), t = () => kn.firstElementChild.innerHTML = `${Q[q][0]} (${wx(Q[q][1][0])}, ${wy(Q[q][1][1])})`; t();
  tekan('.ttk', g => { if (q > 3) return; const [n, p] = Q[q], b = g.dataset.p.split(',').map(Number); if (b[0] !== p[0] || b[1] !== p[1]) return silap(b[0] === p[1] && b[1] === p[0] ? `Itu ${ko(b)}. Paksi-x dahulu!` : `Ke kanan ${p[0]}, kemudian ke atas ${p[1]}.`);
    gm.querySelector('.tt').innerHTML += G.titik(p, `${n} ${ko(p)}`, MRH, p[0] ? 14 : 16); tmb(kn.lastElementChild, H(`${n} ${ko(p)}`, 'muncul')); if (++q === 4) { kn.firstElementChild.remove(); siap('Semua titik tepat!'); } else { betul(); t(); } });
} },
tRama: { tj: 'Rama-rama dan Bunga', sp: '7.1.2', hlm: 217, c: 'Di manakah bunga raya?', m() {
  const G = satah(6, 6, 56, { w: '#E4F7D8' }), rama = (x, y) => `<g transform="translate(${G.X(x)} ${G.Y(y)})"><path d="M0 0c-10-26-34-20-26-2-16 8 6 26 26 2 20 24 42 6 26-2 8-18-16-24-26 2z" fill="#F27FB0" ${S_}/><path d="M0-12v26" stroke="${DK}" stroke-width="5" stroke-linecap="round"/></g>`; let gm, kn; const J = G.jalan([0, 0], [3, 0], '#C9202F'), K = G.jalan([3, 0], [3, 6]);
  belajar([() => { [gm, kn] = dua(G.lukis(rama(3, 0) + J)); tmb(kn, anak('Rama-rama di ' + wx('3 unit') + ' ke kanan dari asalan')); }, () => { gm.innerHTML = G.lukis(J + K + rama(3, 6)); tmb(kn, anak('Terbang ' + wy('6 unit') + ' ke atas dan hinggap pada bunga raya')); cakap('Terus ke atas, ikut paksi-y.'); }, () => { gm.innerHTML = G.lukis(J + K + G.ikon([3, 6], 'raya', 1.1) + G.titik([3, 6], '(3, 6)', MRH, 30, 12)); tmb(kn, H(`Bunga raya (${wx(3)}, ${wy(6)})`)); cakap('Sebut: tiga, enam.'); }]);
} },
tSegi: { tj: 'Sambung Titik', sp: '7.1.2', hlm: 231, c: 'Tekan tiga titik ini.', m() {
  const G = satah(6, 6, 56), T = [[1, 1], [5, 1], [3, 6]], b = new Set(); const S = []; for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) S.push(G.sasar([i, j]));
  const [gm, kn] = dua(G.lukis('<g class="tt" pointer-events="none"></g>' + S.join('')), `<div class="snr bsr">${T.map(p => `<div class="hasil" data-k="${p}">${ko(p)}</div>`).join('')}</div>`), e = gm.querySelector('.tt');
  tekan('.ttk', g => { if (b.size === 3) return; const i = T.findIndex(p => String(p) === g.dataset.p); if (i < 0 || b.has(i)) return i < 0 && silap('Ke kanan dahulu, kemudian ke atas.'); b.add(i); kn.querySelector(`[data-k="${T[i]}"]`).style.background = '#C9F2C2'; e.innerHTML += G.titik(T[i], ko(T[i]), MRH, 14, i === 2 ? -12 : 34); if (b.size < 3) return ton(500 + b.size * 90);
    e.insertAdjacentHTML('afterbegin', `<polygon points="${T.map(p => `${G.X(p[0])},${G.Y(p[1])}`).join(' ')}" fill="#FFE27A" fill-opacity=".7" stroke="${BRU}" stroke-width="6" stroke-linejoin="round"/>`); tmb(kn, H('segi tiga sama kaki', 'muncul')); siap('Dua sisinya sama panjang.'); });
} },
tPeta: { tj: 'Tempat Tumpuan', sp: '7.1.2', hlm: 231, c: 'Baca koordinat pada peta.', m() {
  const G = satah(5, 5, 66, { w: '#FBEFC8' }), D = [['pantai', 'pantai', [1, 4]], ['burung', 'taman burung', [4, 3]], ['muzium', 'muzium', [2, 0]], ['bukit', 'bukit', [1, 2]], ['kapal', 'lapangan terbang', [2, 1]], ['hutan', 'hutan rekreasi', [4, 2]]];
  soalSisi(G.lukis(D.map(([g, , p]) => G.ikon(p, g, 1.05, g === 'muzium' ? 44 : 0) + G.titik(p)).join('')), [['Koordinat pantai?', '(1, 4)', ['(4, 1)', '(1, 4)', '(1, 2)'], '1 ke kanan, 4 ke atas'], ['Koordinat taman burung?', '(4, 3)', ['(3, 4)', '(4, 2)', '(4, 3)'], 'Paksi-x dahulu'], ['Koordinat muzium?', '(2, 0)', ['(2, 0)', '(0, 2)', '(2, 1)'], 'Muzium di paksi-x'], ['Tempat di (2, 1)?', 'lapangan terbang', ['bukit', 'muzium', 'lapangan terbang'], '2 ke kanan, 1 ke atas'], ['Tempat di (1, 2)?', 'bukit', ['bukit', 'pantai', 'hutan rekreasi'], '1 ke kanan, 2 ke atas']]);
} },
ingat2: { tj: 'Ingat!', sp: '7.1.2', hlm: 217, c: 'Salin dalam buku.', m() { ingat(['Mula dari <mark>asalan</mark>', 'Gerak ke <mark>kanan</mark> dahulu', 'Kemudian gerak ke <mark>atas</mark>', 'Tanda titik, tulis <mark>P (4, 2)</mark>']); } },
/* 3 nisbah */
nSatu: { tj: 'Apakah Nisbah?', sp: '7.2.1', hlm: 218, c: 'Bahan kuih lapis dalam cawan.', m() {
  const kp = (g, n, t) => `<div class="kpk" style="--w:#fff">${`<div class="baris">${ik('cawan', 1.5).repeat(n)}</div>`}<small>${n} cawan ${t}</small></div>`; let e;
  const r = (n, t) => `<div class="baris" style="gap:26px">${kp('', 1, 'gula pasir')}<b style="font-size:34px">kepada</b>${kp('', n, t)}</div>`;
  belajar([() => { e = papar('<div class="tgk"></div>'); e.innerHTML = r(1, 'santan'); }, () => { tmb(e, nb(1, 1)); cakap('Sebut: satu kepada satu.'); }, () => { e.innerHTML = r(2, 'tepung beras'); cakap('Berapakah nisbahnya sekarang?'); }, () => { tmb(e, nb(1, 2)); cakap('Sebut: satu kepada dua.'); }, () => { tmb(e, H('Nisbah membandingkan dua kuantiti')); cakap('Unit kedua-duanya mesti sama.'); }]);
} },
nBuku: { tj: 'Buku Cerita', sp: '7.2.1', hlm: 219, c: 'Bandingkan dengan Mei. Tekan setiap kad.', m() {
  const X = [['Amir', 4, '#FFD9E6'], ['Adi', 6, '#CFE4FF'], ['Siti', 5, '#D6F2C8']], b = new Set();
  papar(`<div style="display:grid;gap:14px"><div class="brb" style="background:#FFE27A"><b>Mei</b><div class="baris">${ik('buku', .95)}</div><span>1 buah</span></div>${X.map(([n, k, w], i) => `<button type="button" class="kad brb" style="background:${w}"><b>${n}</b><div class="baris" style="gap:4px;flex-wrap:nowrap;justify-content:flex-start">${ik('buku', .95).repeat(k)}</div><span class="nj">?</span></button>`).join('')}</div>`);
  klik('button.brb', (k, i) => { if (b.has(i)) return; b.add(i); k.querySelector('.nj').innerHTML = `1 : ${X[i][1]}`; k.classList.add('ok'); ton(500 + b.size * 90); cakap(`Mei kepada ${X[i][0]}: satu kepada ${['empat', 'enam', 'lima'][i]}.`); if (b.size === 3) siap('Nombor Mei ditulis dahulu.'); });
} },
nJisim: { tj: 'Ikan dan Ayam', sp: '7.2.1', hlm: 219, c: 'Baca jisim pada penimbang.', m() {
  const dail = (v, g) => { const a = v * 36 * Math.PI / 180, c = [150, 170]; return svg(300, 300, `<path d="M40 74h220l-24-22H64z" fill="#8895AE" ${S_}/>${g}<path d="M52 290 74 78h152l22 212z" fill="#2F57A8" ${S_}/><circle cx="150" cy="170" r="86" fill="#fff" ${S_}/>${Array.from({ length: 10 }, (_, i) => { const t = i * 36 * Math.PI / 180, q = r => [150 + r * Math.sin(t), 170 - r * Math.cos(t)]; return grs(...q(84), ...q(76), DK, 4) + teks(q(59)[0], q(59)[1] + 9, i ? i : 10, 26); }).join('')}${teks(150, 203, 'kg', 26, '#4C5A75')}${grs(...c, 150 + 43 * Math.sin(a), 170 - 43 * Math.cos(a), MRH, 6)}<circle cx="150" cy="170" r="9" fill="${DK}"/>`, .88); };
  const ikan = `<path d="M96 50q30-32 74-6l26-14v32l-26-10q-42 22-74-2z" fill="#8FB7D9" ${S_}/><circle cx="114" cy="44" r="4" fill="${DK}"/>`, ayam = `<path d="M84 52q0-46 60-46 44 0 60 26l24 0q10 6 0 12l-26 8z" fill="#F3C9A0" ${S_}/><path d="M112 40q20-22 44-4" fill="none" ${S_}/>`; let e;
  belajar([() => { e = papar(`<div class="tgk"><div class="baris" style="gap:44px;flex-wrap:nowrap"><div class="ktt">${dail(1, ikan)}<span>jisim ikan 1 kg</span></div><div class="ktt">${dail(10, ayam)}<span>jisim ayam 10 kg</span></div></div></div>`); }, () => { e.querySelector('.ktt').insertAdjacentHTML('afterend', nb(1, 10)); cakap('Nisbah tidak perlu ditulis unit.'); }]);
} },
nWang: { tj: '1 : 100 dan 1 : 1 000', sp: '7.2.1', hlm: 220, c: 'Satu petak mewakili RM1.', m() {
  const z = 12, g = (n, w, c = 10, r = 10) => (N => svg(c * z + 4, r * z + 4, `<rect x="2" y="2" width="${c * z}" height="${r * z}" fill="${w}"/><path d="${Array.from({ length: c + 1 }, (_, i) => `M${2 + i * z} 2v${r * z}`).join('')}${Array.from({ length: r + 1 }, (_, i) => `M2 ${2 + i * z}h${c * z}`).join('')}" stroke="#fff" stroke-width="1.5"/><rect x="2" y="2" width="${c * z}" height="${r * z}" fill="none" stroke="${DK}" stroke-width="3"/>`))(n);
  const k = (h, n, t) => `<div class="ktt">${h}<span>${n}<br>${t}</span></div>`; let e; const satu = k(g(1, MRH, 1, 1), 'penanda buku', 'RM1');
  belajar([() => { e = papar(`<div class="tgk"><div class="baris" style="gap:40px">${satu}${k(g(100, '#5A93E0'), 'kasut', 'RM100')}</div></div>`); }, () => { tmb(e, nb(1, 100)); cakap('Satu kepada seratus.'); }, () => { e.innerHTML = `<div class="baris" style="gap:30px;flex-wrap:nowrap"><div class="tgk kl">${satu}</div><div class="ktt"><div style="display:grid;grid-template-columns:repeat(5,auto);gap:8px">${g(100, '#8E5BD0').repeat(10)}</div><span>telefon RM${f(1000)}</span></div></div>`; cakap('10 kumpulan 100 petak. Nisbahnya?'); }, () => { tmb(e.querySelector('.kl'), nb(1, 1000)); cakap('Satu kepada seribu.'); }]);
} },
nUnit: { tj: 'Samakan Unit', sp: '7.2.1', hlm: 221, c: 'Unitnya berbeza. Boleh terus tulis?', m() {
  const jg = (n, w) => svg(n * 92 + 6, 130, Array.from({ length: n }, (_, i) => `<g transform="translate(${i * 92 + 6} 6)"><path d="M6 4h62v112H6z" fill="#fff" ${S_}/><path d="M8 24h58v90H8z" fill="${w}"/><path d="M68 28h10v46h-10" fill="none" ${S_}/></g>`).join('')); let e;
  belajar([() => { e = papar(`<div class="tgk"><div class="baris" style="gap:50px"><div class="ktt">${jg(1, '#6CC04A')}<span>jus timun<br><b class="u1">1 ℓ</b></span></div><div class="ktt">${jg(4, '#FF9A2E')}<span>jus lobak<br><b class="u2">4 000 mℓ</b></span></div></div></div>`); }, () => { tmb(e, `<div class="baris br" style="gap:50px;min-height:100px">${anak('4 000 mℓ = 4 ℓ')}</div>`); e.querySelector('.u2').innerHTML = `<span style="color:${MR}">4 ℓ</span>`; cakap('1 000 mℓ sama dengan 1 ℓ.'); }, () => { tmb(e.querySelector('.br'), nb(1, 4)); cakap('Unit sama dahulu, baru tulis nisbah.'); }]);
} },
nBetik: { tj: 'Betulkah Nisbah Ini?', sp: '7.2.1', hlm: 221, c: 'Semak unitnya. Pilih jawapan.', m() {
  const e = papar(`<div class="tgk"><table class="jd bsr"><tr><th>jisim betik</th><th>jisim kelapa</th><th>nisbah</th></tr><tr><td>1 kg</td><td class="kl">${f(1000)} g</td><td class="ns">1 : ${f(1000)}</td></tr></table><div class="baris" style="gap:24px"><button type="button" class="kad" data-v="Betul">Betul</button><button type="button" class="kad" data-v="Tidak betul">Tidak betul</button></div></div>`); let t = false;
  klik('.kad', b => { if (t) return; if (b.dataset.v === 'Betul') { goyang(b); return silap('1 000 g sama dengan berapa kg?'); } t = true; b.classList.add('ok'); e.querySelector('.kl').innerHTML = `<b style="color:${MR}">1 kg</b>`; e.querySelector('.ns').innerHTML = `<b style="color:${MR}">1 : 1</b>`; tmb(e, H(`${f(1000)} g = 1 kg, jadi nisbahnya 1 : 1`, 'muncul')); siap('Jisim betik dan kelapa sama!'); });
} },
nCuba: { tj: 'Cuba Ini', sp: '7.2.1', hlm: 221, c: 'Pilih nisbah yang betul.', m() {
  const mt = svg(560, 220, `<circle cx="70" cy="110" r="52" fill="#FFC61A" stroke="#E07B00" stroke-width="5"/>` + ['#A89888', '#E8B86A', '#3E9BD6', '#D9483A', '#E0A070', '#F0D98A', '#9FDCE8', '#3E5BD6'].map((w, i) => `<circle cx="${165 + i * 50}" cy="110" r="${[10, 14, 15, 12, 23, 20, 17, 17][i]}" fill="${w}" ${S_}/>`).join('') + `<path d="M344 116q46-22 72-16" fill="none"/>`), bl = svg(560, 280, `<circle cx="110" cy="140" r="28" fill="#E3E8EF" ${S_}/><circle cx="350" cy="140" r="112" fill="#3E9BD6" ${S_}/><path d="M290 80q50-26 66 14t-30 60q-46-14-36-74zM380 150q44-10 50 24-30 44-52 14z" fill="#6CC04A"/>${teks(110, 206, 'Bulan', 28)}${teks(350, 276, 'Bumi', 28)}`);
  const dw = (a, b) => svg(560, 220, teks(20, 66, a, 30, DK, 'start') + grs(130, 56, 170, 56, MRH, 10) + teks(20, 156, b, 30, DK, 'start') + grs(130, 146, 530, 146, BRU, 10) + (b === '1 cm' ? Array.from({ length: 11 }, (_, i) => grs(130 + i * 40, 166, 130 + i * 40, 182, DK, 3)).join('') : `<path d="M322 128l14 36M340 128l14 36" stroke="#fff" stroke-width="9"/>`)), pc = svg(560, 280, `<path d="M70 90h30v110H70zM85 200v44M85 90V56M66 56h38" fill="#fff" ${S_}/><path d="M72 182h26v16H72z" fill="#5AB4F0"/><path d="M300 50q0-24 80-24t80 24v150q0 26-80 26t-80-26z" fill="#EAF6FF" ${S_}/><path d="M303 90h154v108q-4 24-77 24t-77-24z" fill="#5AB4F0"/><path d="M380 226v34" ${S_}/>${teks(150, 160, '1 mℓ', 30, DK, 'start')}${teks(380, 160, '1 ℓ', 34)}`);
  soalSisi(mt, [['Matahari kepada planet?', '1 : 8', ['1 : 7', '1 : 8', '8 : 1'], '1 Matahari, 8 planet'], ['Saiz Bulan kepada saiz Bumi?', '1 : 4', ['1 : 4', '4 : 1', '1 : 5'], 'Bumi 4 kali saiz Bulan', bl], ['Dawai 1 mm kepada dawai 1 cm?', '1 : 10', ['1 : 1', '1 : 10', '1 : 100'], '1 cm = 10 mm', dw('1 mm', '1 cm')], ['Dawai 1 cm kepada dawai 1 m?', '1 : 100', ['1 : 1', '1 : 10', '1 : 100'], '1 m = 100 cm', dw('1 cm', '1 m').replace(/<path d="M130 56L170 56"[^>]*>/, grs(130, 56, 134, 56, MRH, 10))], ['Picagari 1 mℓ kepada beg 1 ℓ?', '1 : 1 000', ['1 : 1', '1 : 100', '1 : 1 000'], '1 ℓ = 1 000 mℓ', pc]]);
} },
ingat3: { tj: 'Ingat!', sp: '7.2.1', hlm: 218, c: 'Salin dalam buku.', m() { ingat(['Nisbah <mark>membandingkan</mark> dua kuantiti', 'Satu kepada empat ditulis <mark>1 : 4</mark>', '<mark>Samakan unit</mark> dahulu', 'Jangan tulis unit pada <mark>nisbah</mark>']); } },
/* 4 kadaran */
dEpal: { tj: 'Harga Sebiji Epal', sp: '7.3.1', hlm: 222, c: 'Adakah harga sebiji epal sama?', m() { kira({ g: `<div class="baris" style="gap:14px">${brg(banyak('epal', 10, .62), 'Mei: 10 biji RM14')}${brg(banyak('epal', 6, .62, 3), 'Adi: 6 biji RM8.40')}</div>`, a: '', sisi: 1, asing: 1, lbl: ['Mei', 'Adi'], k: [bahagi(RS, 1400, 10), bahagi(RS, 840, 6)], j: 'Sebiji RM1.40, berkadaran', c2: 'Harga seunit sama: harganya berkadaran.' }); } },
dOren: { tj: 'Kaedah Unitari', sp: '7.3.1', hlm: 222, c: 'Cari harga sebiji oren dahulu.', m() { kira({ g: brg(banyak('oren', 6, .8, 6), '6 biji RM5.40'), a: 'Harga 9 biji oren?', t: ['1 biji: RM5.40 ÷ 6', '9 biji: darab 9'], sisi: 1, lbl: ['1 biji', '9 biji'], k: [bahagi(RS, 540, 6), darab(RS, 90, 9)], j: 'RM8.10', c2: 'Nilai satu dahulu, kemudian darab.' }); } },
dKain: { tj: 'Kain Langsir', sp: '7.3.1', hlm: 223, c: '6 m kain berharga RM36.', m() { kira({ g: svg(400, 120, Array.from({ length: 6 }, (_, i) => ktk(20 + i * 60, 14, 60, 60, i % 2 ? '#FFC4D6' : '#F29AB8')).join('') + teks(200, 110, '6 m, RM36', 30)), a: 'Harga 9 m kain?', t: ['1 m: RM36 ÷ 6', '9 m: darab 9'], sisi: 1, lbl: ['1 m', '9 m'], k: [bahagi(RM, 36, 6), darab(RM, 6, 9)], j: 'RM54', c2: 'Nilai 1 m dahulu.' }); } },
dCara: { tj: 'Dua Cara', sp: '7.3.1', hlm: 223, c: '1 m kain RM6. RM84 dapat berapa meter?', m() {
  let a, b; const w = bahagi(un(''), 84, 6), t = (x, y) => `<tr class="muncul"><td>${x}</td><td>${y}</td></tr>`;
  belajar([() => { const e = papar(`<div class="baris" style="gap:30px;align-items:stretch"><div class="kpk" style="--w:#FFE3C4"><b class="cr">Cara 1</b><div class="ayt">RM84 ÷ RM6</div></div><div class="kpk" style="--w:#D6F2C8;min-width:500px"><b class="cr">Cara 2</b><table class="jd">${t('1 m', 'RM6')}</table></div></div>`); [a, b] = e.children; }, () => { tmb(a, `<div class="pk muncul">${w.svg}</div>`); saizLz(a, 190); dedah(a, 99); cakap('84 ÷ 6 = 14'); }, () => { tmb(b.querySelector('table'), t('4 m', '4 × RM6 = RM24')); cakap('4 m dahulu.'); }, () => { tmb(b.querySelector('table'), t('10 m', '10 × RM6 = RM60')); cakap('Kemudian 10 m.'); }, () => { tmb(b.querySelector('table'), t('14 m', 'RM24 + RM60 = RM84')); cakap('4 m + 10 m = 14 m'); }, () => { tmb(b, H('RM84 dapat 14 m kain')); cakap('Dua cara, jawapan sama!'); }]);
} },
dBiskut: { tj: 'Biskut dalam Balang', sp: '7.3.1', hlm: 224, c: '2 balang ada 70 keping biskut.', m() { kira({ g: brg(banyak('balang', 2, 1.1), '2 balang, 70 keping'), a: '5 balang ada berapa keping?', t: ['1 balang: 70 ÷ 2', '5 balang: darab 5'], sisi: 1, lbl: ['1 balang', '5 balang'], k: [bahagi(un(''), 70, 2), darab(un(''), 35, 5)], j: '175 keping', c2: 'Setiap balang mesti sama banyak.' }); } },
dJantung: { tj: 'Denyutan Jantung', sp: '7.3.1', hlm: 224, c: '360 kali dalam 5 minit.', m() { kira({ g: svg(400, 110, `<path d="M60 92C10 56 16 14 42 14q14 0 18 14 4-14 18-14c26 0 32 42-18 78z" fill="#E9443A" ${S_}/><path d="M128 60h50l14-34 22 68 18-44 10 10h130" fill="none" stroke="#C9202F" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`), a: 'Berapa kali dalam 3 minit?', t: ['1 minit: 360 ÷ 5', '3 minit: darab 3'], sisi: 1, lbl: ['1 minit', '3 minit'], k: [bahagi(un(''), 360, 5), darab(un(''), 72, 3)], j: '216 kali', c2: 'Orang dewasa, waktu rehat.' }); } },
dCuba: { tj: 'Cuba Ini', sp: '7.3.1', hlm: 225, c: 'Cari nilai satu dahulu.', m() {
  soal([['4 biji pear RM6. Harga 7 biji?', 'RM10.50', ['RM9', 'RM10.50', 'RM13'], 'Sebiji RM6 ÷ 4 = RM1.50'], ['Rantai 2 g RM340. Harga 7 g?', `RM${f(340 / 2 * 7)}`, ['RM345', 'RM680', 'RM1 190'], '1 g: 340 ÷ 2 = 170'], ['4 botol syampu 1 360 mℓ. 7 botol?', `${f(1360 / 4 * 7)} mℓ`, ['1 363 mℓ', '2 380 mℓ', '2 720 mℓ'], '1 botol: 1 360 ÷ 4 = 340'], ['5 reben 160 cm. Panjang 8 reben?', `${160 / 5 * 8} cm`, ['163 cm', '256 cm', '320 cm'], '1 reben: 160 ÷ 5 = 32'], ['6 kotak bijirin 180 g. 300 g berapa kotak?', `${300 / (180 / 6)} kotak`, ['8 kotak', '10 kotak', '12 kotak'], '1 kotak: 180 ÷ 6 = 30']]);
} },
ingat4: { tj: 'Ingat!', sp: '7.3.1', hlm: 222, c: 'Salin dalam buku.', m() { ingat(['<mark>Kaedah unitari</mark> cari nilai satu dahulu', 'Nilai satu: <mark>bahagi</mark>', 'Nilai banyak: <mark>darab</mark>', '6 biji RM5.40, 1 biji RM0.90, 9 biji <mark>RM8.10</mark>']); } },
/* 5 selesaikan masalah */
mElektrik: { tj: 'Barang Elektrik', sp: '7.4.1', hlm: 226, c: 'Amir bayar RM2 020. Pilih dua barang.', m() { pilihDua([['periuk', 'periuk nasi', [2, 5], 16000], ['tv', 'televisyen', [3, 3], 175000], ['seterika', 'seterika', [0, 2], 11000], ['pemanas', 'pemanas air', [5, 4], 22000], ['peti', 'peti sejuk', [4, 2], 180000]], 202000, [5, 5], '#EAF6FF', 66); } },
mDurian: { tj: 'Jisim Durian', sp: '7.4.1', hlm: 227, c: 'Durian Adi 1 kg. Durian Siti lebih 5 kg.', m() {
  const k = 76, q = (n, y, w1, w2) => Array.from({ length: n }, (_, i) => ktk(230 + i * k, y, k, 60, i ? w2 : w1)).join(''); let e, s; const l = z => s.innerHTML = svg(770, 230, teks(20, 58, 'Durian Adi', 30, DK, 'start') + q(1, 18, '#8E5BD0') + teks(230 + k + 20, 58, '1 kg', 30, DK, 'start') + (z ? teks(20, 148, 'Durian Siti', 30, DK, 'start') + q(6, 108, '#8E5BD0', '#FFB02E') + `<path d="M${230 + k} 180v12h${5 * k}v-12" fill="none" ${S_}/>` + teks(230 + 3.5 * k, 222, 'lebih 5 kg', 28) : ''));
  belajar([() => { e = papar(`<div class="tgk"><div class="baris" style="flex-wrap:nowrap">${ik('durian', 1.8)}<div class="gm"></div></div></div>`); s = e.querySelector('.gm'); l(0); }, () => { l(1); cakap('Lukis rajah supaya jelas.'); }, () => { tmb(e, `<div class="baris br" style="gap:50px;min-height:100px">${anak('Durian Siti: 1 kg + 5 kg = 6 kg')}</div>`); cakap('Lebih 5 kg, bukan 5 kg!'); }, () => { tmb(e.querySelector('.br'), nb(1, 6)); cakap('Durian Adi kepada durian Siti.'); }]);
} },
mBuku: { tj: 'Kedai Mana Murah?', sp: '7.4.1', hlm: 228, c: 'Siti mahu beli 12 buah buku.', m() { kira({ g: `<table class="jd"><tr><th>Kedai A</th><td>4 buah RM4.80</td></tr><tr><th>Kedai B</th><td>2 buah RM2.60</td></tr><tr><th>Kedai C</th><td>3 buah RM3.30</td></tr></table>`, a: '', t: ['<small>A: 4.80 ÷ 4 = RM1.20</small><small>B: 2.60 ÷ 2 = RM1.30</small><small>C: 3.30 ÷ 3 = RM1.10</small>'], sisi: 1, asing: 1, lbl: ['A: 12 buah', 'B: 12 buah', 'C: 12 buah'], k: [120, 130, 110].map(v => darab2(RS, v, 12)), j: 'Kedai C paling murah', maks: 330, c2: 'Cara lain: 4 × RM3.30 = RM13.20' }); } },
mKedai: { tj: 'Beli di Kedai', sp: '7.4.1', hlm: 229, c: 'Tekan (0, 2), (3, 5) dan (2, 3).', m() {
  const D = [['beg', 'beg air', [2, 3], 2400], ['buku', 'buku', [3, 5], 850], ['bola', 'bola', [2, 0], 600], ['patung', 'patung', [0, 2], 1780], ['kereta', 'kereta', [5, 4], 900]], G = satah(5, 5, 66, { w: '#FFF6DC' }), b = [], [gm, kn] = dua(G.lukis(D.map(d => G.ikon(d[2], d[0], 1.05) + G.titik(d[2])).join('') + '<g class="tt" pointer-events="none"></g>' + D.map(d => G.sasar(d[2])).join('')), `<table class="jd">${D.map(d => `<tr data-k="${d[2]}"><td>${ik(d[0], .62)}</td><td>${d[1]}</td><td>${nilai1(d[3], RS).replace(/^(RM\d+)$/, '$1.00')}</td></tr>`).join('')}</table>`);
  tekan('.ttk', g => { const d = D.find(x => String(x[2]) === g.dataset.p); if (b.length === 3 || b.includes(d)) return; if (![0, 1, 3].includes(D.indexOf(d))) return silap(`Itu ${ko(d[2])}. Lihat semula koordinat.`); b.push(d); gm.querySelector('.tt').innerHTML += `<circle cx="${G.X(d[2][0])}" cy="${G.Y(d[2][1])}" r="34" fill="none" stroke="#1F7A3A" stroke-width="7"/>`; kn.querySelectorAll(`[data-k="${d[2]}"] td`).forEach(x => x.classList.add('on')); if (b.length < 3) { ton(500 + b.length * 90); return cakap(`${d[1][0].toUpperCase() + d[1].slice(1)} ${ko(d[2])}`); }
    kn.innerHTML = `<div class="pk muncul">${tambah(RS, 2400, 1780, 850).svg}</div>${H('Jumlah bayaran RM50.30')}`; saizLz(kn, 300); dedah(kn, 99); siap('Baca koordinat, kemudian jumlahkan.'); });
} },
mTeksi: { tj: 'Tambang Teksi', sp: '7.4.1', hlm: 232, c: 'Dari rumah Mei ke dua tempat.', m() { pilihDua([['restoran', 'restoran', [6, 2], 350], ['muzium', 'muzium', [5, 6], 480], ['sekolah', 'sekolah', [3, 4], 220]], 830, [6, 6], '#EAF6FF', 56, G => G.ikon([0, 0], 'rumah') + G.titik([0, 0])); const s = P.querySelector('.kn'); s.insertAdjacentHTML('beforeend', '<div class="ayt" style="font-size:28px;margin-top:10px">Jumaat dan Sabtu: RM8.30</div>'); } },
mJarak: { tj: 'Perjalanan ke Bandar U', sp: '7.4.1', hlm: 232, c: 'Dari bandar R melalui S dan T.', m() {
  const t = (x, n) => `<circle cx="${x}" cy="70" r="15" fill="${MRH}" ${S_}/>` + teks(x, 32, n, 34), jl = (a, b, y, w, s) => `<path d="M${a} ${y - 9}v18M${a} ${y}H${b}M${b} ${y - 9}v18" stroke="${w}" stroke-width="5" fill="none"/>` + teks((a + b) / 2, y + 36, s, 28, w); let e, s;
  const l = x => s.innerHTML = svg(1060, 240, grs(60, 70, 1000, 70, '#8895AE', 14) + t(60, 'R') + t(190, 'S') + t(480, 'T') + t(1000, 'U') + teks(125, 112, '1 km', 28) + teks(335, 112, '99 km', 28) + teks(740, 112, '900 km', 28) + teks(1000, 232, 'Rajah tidak ikut skala', 24, '#4C5A75', 'end') + (x ? jl(60, x === 1 ? 480 : 1000, 150, x === 1 ? BRU : '#1F7A3A', x === 1 ? '1 + 99 = 100 km' : '1 + 99 + 900 = 1 000 km') : ''));
  belajar([() => { e = papar('<div class="tgk"><div class="gm"></div></div>'); s = e.firstElementChild; l(0); }, () => { l(1); cakap('Jarak R ke T melalui S.'); }, () => { tmb(e, `<div class="baris br" style="gap:40px"><div class="hasil">R–S kepada R–T <b>1 : 100</b></div></div>`); cakap('Satu kepada seratus.'); }, () => { l(2); cakap('Jarak R ke U melalui S dan T.'); }, () => { tmb(e.querySelector('.br'), `<div class="hasil">R–S kepada R–U <b>1 : ${f(1000)}</b></div>`); cakap('Tambah jarak dahulu, baru tulis nisbah.'); }]);
} },
mCuba: { tj: 'Cuba Ini', sp: '7.4.1', hlm: 232, c: 'Fikir dahulu, kemudian pilih.', m() {
  soal([['Papan biru 1 m. Papan hijau lebih 200 cm. Nisbah biru kepada hijau?', '1 : 3', ['1 : 2', '1 : 3', '1 : 200'], '200 cm = 2 m. Hijau 3 m'], ['Kereta bergerak 240 km dalam 3 jam. Jarak dalam 5 jam?', `${240 / 3 * 5} km`, ['242 km', '400 km', '480 km'], '1 jam: 240 ÷ 3 = 80'], ['66 biji bidara dalam 3 bungkusan. 11 bungkusan?', `${66 / 3 * 11} biji`, ['74 biji', '198 biji', '242 biji'], '1 bungkusan: 66 ÷ 3 = 22'], ['2 kg tepung untuk 100 keping apam balik. 300 keping?', `${300 / 100 * 2} kg`, ['3 kg', '6 kg', '8 kg'], '300 ialah 3 kali 100'], ['Nisbah satu sisi kepada perimeter segi empat sama?', '1 : 4', ['1 : 1', '1 : 2', '1 : 4'], 'Segi empat sama ada 4 sisi']]);
} },
ingat5: { tj: 'Ingat!', sp: '7.4.1', hlm: 226, c: 'Salin dalam buku.', m() { ingat(['Koordinat: baca <mark>x</mark> dahulu, kemudian <mark>y</mark>', 'Nisbah: <mark>samakan unit</mark> dahulu', 'Kadaran: cari <mark>nilai satu</mark> dahulu', '<mark>Semak</mark> jawapan']); } }
};
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Kenal dan Tentukan Koordinat', w: '#8FD8F7', i: svg(80, 56, `<path d="M14 6v42h60" fill="none" stroke="${DK}" stroke-width="6"/><circle cx="50" cy="22" r="8" fill="${MRH}"/>`), s: ['kPaksi', 'kPeta', 'kFeri', 'kTulis', 'kAkal', 'kCuba', 'ingat1'] },
  { nama: 'Tanda Titik', w: '#BFE8A8', i: svg(80, 56, `<path d="M8 48h42V14" fill="none" stroke="${BRU}" stroke-width="6" stroke-dasharray="9 6"/><circle cx="50" cy="12" r="9" fill="${MRH}"/>`), s: ['tP', 'tQR', 'tTekan', 'tRama', 'tSegi', 'tPeta', 'ingat2'] },
  { nama: 'Nisbah', w: '#FFC4D6', i: '1 : 4', s: ['nSatu', 'nBuku', 'nJisim', 'nWang', 'nUnit', 'nBetik', 'nCuba', 'ingat3'] },
  { nama: 'Kadaran', w: '#FFD98A', i: ik('epal', 1), s: ['dEpal', 'dOren', 'dKain', 'dCara', 'dBiskut', 'dJantung', 'dCuba', 'ingat4'] },
  { nama: 'Selesaikan Masalah', w: '#E3CCFF', i: '?', s: ['mElektrik', 'mDurian', 'mBuku', 'mKedai', 'mTeksi', 'mJarak', 'mCuba', 'ingat5'] }
];
mulaNota();
