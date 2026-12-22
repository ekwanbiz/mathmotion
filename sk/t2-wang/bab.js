'use strict';
/* Tahun 2 · Bab 4: Wang. Buku teks Jilid 2 hlm 19–38.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 2 · Bab 4', tajuk: 'Wang' };
/* ==================== ALAT KECIL (sama dalam bab-bab t2) ==================== */
const MR = '#C4006E', DK = '#23304A', BI = '#1668B8';
const teks = (x, y, t, z = 40, w = DK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="${w}" text-anchor="${a}">${t}</text>`;
const grs = (x1, y1, x2, y2, w = DK, t = 4) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${w}" stroke-width="${t}" stroke-linecap="round" fill="none"/>`;
const KT = '<span class="ktk">?</span>', S2 = t => `<span style="white-space:nowrap">${t}</span>`;
const gb = (w, h, d, s = 1, l = '') => `<svg class="gb" width="${w * s}" height="${h * s}" viewBox="0 0 ${w} ${h}" ${l ? `role="img" aria-label="${l}"` : 'aria-hidden="true"'}>${d}</svg>`;
const brg = (g, h) => `<div class="brg">${g}<span class="hrg">${h}</span></div>`;
const tx = t => typeof pr === 'function' ? pr(t) : t; // pecahan bertingkat jika bab ada pr()
const dua = (kiri, kanan, w = 460) => papar(`<div class="ss"><div class="sk">${kiri}</div><div class="kn" style="width:${w}px">${kanan}</div></div>`);
const tekan = (g, fn) => { g.onclick = fn; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(); } }; };
const BTG = 'role="button" tabindex="0" style="cursor:pointer"';
/* soalan bergambar. Q: { g gambar, t teks, p pilihan, j jawapan, tip petunjuk, r rumusan }. o.sisi: gambar di kiri */
function pilih(Q, o = {}) {
  let q = 0; const ini = kini, w = papar(`<div class="${o.sisi ? 'ss' : 'plh'}"></div>`);
  const tanya = () => { const { g = '', t, p, j, tip, r } = Q[q]; let kunci = false; if (q) cakap(Q[q].c || 'Seterusnya!');
    w.innerHTML = `<div class="sk">${g}</div><div class="kn" style="width:${o.sisi ? (o.w || 560) + 'px' : 'auto'}"><div class="tny">${tx(t)}</div><div class="baris op">${p.map(x => `<button type="button" class="kad" data-v="${x}">${o.lukis ? o.lukis(x) : tx(x)}</button>`).join('')}</div></div>`;
    if (!g) w.querySelector('.sk').remove(); const z = Math.max(...p.map(x => String(x).length)); if (!o.lukis && z > 6) w.querySelectorAll('.op .kad').forEach(b => b.style.fontSize = z > 9 ? '32px' : '37px');
    w.querySelectorAll('.op .kad').forEach(b => b.onclick = () => { if (kunci) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(tip); } kunci = true; b.classList.add('ok'); if (r) w.querySelector('.tny').innerHTML = H(tx(r)); if (++q === Q.length) siap(o.c); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, r ? 2000 : 1300); } }); };
  tanya();
}
/* padankan: X: [[kunci, kiri, kanan]] tekan atas, kemudian bawah */
function padan(X, kls = '') {
  let a = null, j = 0;
  papar(`<div class="baris">${X.map(x => `<button type="button" class="kad a ${kls}" data-n="${x[0]}">${tx(x[1])}</button>`).join('')}</div>`); papar(`<div class="baris">${kocok(X).map(x => `<button type="button" class="kad b ${kls}" data-n="${x[0]}">${tx(x[2])}</button>`).join('')}</div>`);
  klik('.a', b => { P.querySelectorAll('.a').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); });
  klik('.b', b => { if (!a) return cakap('Pilih yang di atas dahulu.'); if (a.dataset.n !== b.dataset.n) { goyang(b); return silap(); }
    a.classList.remove('pilih'); a.classList.add('ok', 'jadi'); a.disabled = true; a.insertAdjacentHTML('beforeend', `<div class="muncul jd2">${b.innerHTML}</div>`); b.style.visibility = 'hidden'; a = null; if (++j === X.length) { P.lastElementChild.remove(); siap('Baca semua pasangan!'); } else betul(); });
}
/* ==================== BENTUK LAZIM ====================
   Disalin daripada t3-wang (sudah diuji). Semua digit, simpanan dan kumpul semula dikira di sini, bukan ditaip.
   U: { u: [unit besar, unit kecil], r: nilai 1 unit besar dalam unit kecil, w: bilangan digit unit kecil, rm: 1 jika wang }
   Nilai sentiasa dalam unit terkecil. Setiap kerja memulangkan { svg, S: [{ d: digit jawapan, n: kata Tapi }] , hasil }. */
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
    if (k === 0 && hutang) String(at - 1).padStart(pj(at), '0').split('').reverse().map(Number).forEach((x, p) => { if (x !== g1.D[p]) g1.ganti(p, x, hutang); }), at -= 1;
    let blok = false;
    if (k === 1 && at < bw) { // pinjam satu unit besar
      hutang = []; const N = at + U.r; blok = at % 10 >= bw % 10;
      if (U.r < 1000) { while (g1.D.length < 2) { g1.D.push(0); g1.lap.push(0); } g1.ganti(1, Math.floor(N / 10), mula); g1.ganti(0, N % 10, mula); }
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
const RM = { rm: 1, u: [] }, RS = { rm: 1, u: [], r: 100, w: 2 }; // RM: nilai ringgit; RS: nilai dalam sen
const rm = n => 'RM' + n, rs = s => s % 100 ? `RM${Math.floor(s / 100)}.${String(s % 100).padStart(2, '0')}` : rm(s / 100);
/* ---------- wang kertas dan syiling: bentuk ringkas, nilai sahaja (bukan rupa sebenar). Nilai dalam sen. ---------- */
const WN = { 100: '#8E5BD0', 50: '#17A2A2', 20: '#F0902A', 10: '#E0485A', 5: '#3FA84A', 1: '#3C8DDB' }, HRF = { 1: 'satu', 5: 'lima', 10: 'sepuluh', 20: 'dua puluh', 50: 'lima puluh', 100: 'seratus' };
const nota = (n, k = 1) => `<svg width="${112 * k}" height="${62 * k}" viewBox="0 0 112 62" role="img" aria-label="RM${n}" class="nt"><rect x="2" y="2" width="108" height="58" rx="9" fill="${WN[n]}"/><rect x="9" y="9" width="94" height="44" rx="5" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/><circle cx="56" cy="31" r="25" fill="#fff"/><text x="56" y="43" text-anchor="middle" font-size="${n === 100 ? 28 : 33}" fill="${DK}" style="font-weight:900">${n}</text></svg>`;
const syil = (n, k = 1) => { const r = { 50: 31, 20: 29, 10: 27, 5: 25 }[n], w = n >= 20 ? ['#FFD23F', '#C98A00'] : ['#D5DCE8', '#8895AE']; return `<svg width="${62 * k}" height="${62 * k}" viewBox="0 0 64 64" role="img" aria-label="${n} sen" class="nt"><circle cx="32" cy="32" r="${r}" fill="${w[0]}" stroke="${w[1]}" stroke-width="4"/><text x="32" y="43" text-anchor="middle" font-size="32" fill="${DK}" style="font-weight:900">${n}</text></svg>`; };
const wg = (v, k = 1) => v >= 100 ? nota(v / 100, k) : syil(v, k), namaW = v => v >= 100 ? `RM${v / 100}` : `${v} sen`;
const lgk = (a, k = .9) => `<div class="lgk">${a.map(v => wg(v, k)).join('')}</div>`, jumW = a => a.reduce((x, y) => x + y, 0);
const sebutW = s => { const r = Math.floor(s / 100), c = s % 100; return `${r ? kataTeks(r) + ' ringgit' : ''}${r && c ? ' ' : ''}${c ? kataTeks(c) + ' sen' : ''}`; };
/* ---------- abakus 4:1: puluh dan sa ringgit, titik, puluh dan sa sen ---------- */
const abk = (d, tk) => `<svg class="gb abk" width="${tk ? 548 : 330}" height="${tk ? 350 : 218}" viewBox="0 0 520 332" role="${tk ? 'group' : 'img'}" aria-label="Abakus"><rect x="6" y="6" width="508" height="318" rx="18" fill="#FFF6E3" stroke="#8A5A2B" stroke-width="12"/>${d.map((n, i) => { const x = 80 + i * 120, a = n >= 5, b = n % 5, mk = (y, v, on) => `<g class="mnk" data-i="${i}" data-v="${v}" ${tk ? `role="button" tabindex="0" aria-label="Manik ${v === 'a' ? 'atas' : v} tiang ${i + 1}" style="cursor:pointer"` : ''}><rect x="${x - 58}" y="${y - 2}" width="116" height="35" fill="#fff" fill-opacity="0"/><path d="M${x - 46} ${y + 15}L${x - 20} ${y}h40l26 15-26 15h-40z" fill="${on ? '#8E5BD0' : '#E8A25A'}" stroke="#6B3F1A" stroke-width="3"/></g>`; return `<path d="M${x} 12v306" stroke="#6B3F1A" stroke-width="6"/>` + mk(a ? 54 : 20, 'a', a) + [1, 2, 3, 4].map(k => mk((k <= b ? 106 : 150) + (k - 1) * 33 + 2, k, k <= b)).join(''); }).join('')}<rect x="6" y="90" width="508" height="13" fill="#8A5A2B"/><circle cx="260" cy="96" r="9" fill="#fff" stroke="#23304A" stroke-width="3"/></svg>`;
const dgt = s => String(s).padStart(4, '0').split('').map(Number);
/* ---------- gambar barang ---------- */
const G = {
  hamper: s => gb(120, 110, '<path d="M22 58Q22 8 60 8t38 50" fill="none" stroke="#8A5A2B" stroke-width="7"/><circle cx="42" cy="50" r="16" fill="#E0303F"/><circle cx="76" cy="48" r="18" fill="#F0902A"/><path d="M50 22h20v34H50z" fill="#3FA84A"/><path d="M10 58h100l-12 46H22z" fill="#D9A066"/><path d="M14 74h92M18 90h84" stroke="#8A5A2B" stroke-width="5"/>', s),
  kotak: s => gb(120, 96, '<path d="M8 30h104v60H8z" fill="#C98A4B"/><path d="M8 30 24 8h72l16 22z" fill="#E6B67E"/><path d="M26 10l-8 18M42 10l-4 18M58 10v18M74 10l4 18M90 10l8 18" stroke="#3C8DDB" stroke-width="8"/><path d="M30 48h60v22H30z" fill="#fff"/><path d="M40 59h40" stroke="#23304A" stroke-width="5"/>', s),
  baju: s => gb(110, 84, '<path d="M24 6 4 20l10 16 8-5v45h38V31l8 5 10-16L58 6q-17 12-34 0z" fill="#FFC21A"/><path d="M78 30h28v48H95V44l-4 34H78z" fill="#3C8DDB"/>', s),
  tabung: s => gb(100, 110, '<rect x="14" y="26" width="72" height="80" rx="14" fill="#E4F5FF" stroke="#5B8FB0" stroke-width="5"/><g fill="#FFC21A" stroke="#C98A00" stroke-width="3"><ellipse cx="36" cy="94" rx="15" ry="7"/><ellipse cx="64" cy="94" rx="15" ry="7"/><ellipse cx="50" cy="82" rx="15" ry="7"/><ellipse cx="34" cy="74" rx="15" ry="7"/><ellipse cx="66" cy="72" rx="15" ry="7"/></g><rect x="8" y="10" width="84" height="20" rx="8" fill="#3C8DDB"/><path d="M36 20h28" stroke="#173F66" stroke-width="6" stroke-linecap="round"/>', s),
  graduan: s => gb(110, 84, '<path d="M55 8 4 30l51 22 51-22z" fill="#23304A"/><path d="M26 42v20q29 20 58 0V42L55 55z" fill="#3A4668"/><path d="M98 34v28" stroke="#FFC21A" stroke-width="5"/><circle cx="98" cy="66" r="6" fill="#FFC21A"/>', s),
  hati: s => gb(110, 96, '<path d="M55 84Q6 52 14 28 26 4 55 28 84 4 96 28q8 24-41 56z" fill="#E0485A"/><path d="M28 30q6-12 16-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>', s),
  mainan: s => gb(90, 92, '<circle cx="24" cy="16" r="12" fill="#A8703A"/><circle cx="66" cy="16" r="12" fill="#A8703A"/><circle cx="45" cy="30" r="25" fill="#C98A4B"/><ellipse cx="45" cy="70" rx="25" ry="20" fill="#C98A4B"/><circle cx="36" cy="26" r="4" fill="#23304A"/><circle cx="54" cy="26" r="4" fill="#23304A"/><ellipse cx="45" cy="38" rx="10" ry="7" fill="#FFE9D0"/><circle cx="45" cy="35" r="3" fill="#23304A"/>', s),
  kereta: s => gb(150, 80, '<path d="M6 52q4-20 30-22l24-20h36l24 22q22 2 24 20v8H6z" fill="#E0303F"/><path d="M62 16h12v16H46zM80 16h14l16 16H80z" fill="#BFE9FF"/><g fill="#23304A" stroke="#C9D6E6" stroke-width="5"><circle cx="38" cy="60" r="14"/><circle cx="114" cy="60" r="14"/></g>', s),
  buku: (s, w = '#E0303F') => gb(90, 104, `<path d="M8 8h70v88H8z" fill="${w}"/><path d="M8 8h12v88H8z" fill="#00000033"/><path d="M78 14h6v82H14v-6h64z" fill="#fff"/><path d="M32 26h34v18H32z" fill="#fff"/>`, s),
  beg: s => gb(100, 90, '<path d="M30 34V22q0-16 20-16t20 16v12" fill="none" stroke="#6E1230" stroke-width="7"/><path d="M10 32h80l6 52H4z" fill="#A81E4A"/><path d="M8 48h84" stroke="#6E1230" stroke-width="5"/><rect x="42" y="42" width="16" height="12" rx="3" fill="#FFC21A"/>', s),
  hadiah: s => gb(50, 50, '<path d="M6 18h36v28H6z" fill="#3C8DDB"/><path d="M3 12h42v9H3z" fill="#5AB4F0"/><path d="M21 12h6v34h-6z" fill="#E0303F"/><path d="M24 12Q10 10 14 3q8-2 10 9 2-11 10-9 4 7-10 9z" fill="#E0303F"/>', s),
  kamus: s => gb(100, 110, '<path d="M8 8h76v94H8z" fill="#1D5F8F"/><path d="M8 8h14v94H8z" fill="#123F60"/><path d="M84 14h8v94H16v-6h68z" fill="#fff"/><rect x="32" y="26" width="42" height="24" rx="4" fill="#FFD23F"/><path d="M38 38h30" stroke="#23304A" stroke-width="5"/>', s),
  pen: s => gb(120, 60, '<path d="M8 30 28 16h70v28H28z" fill="#E0303F"/><path d="M8 30l20-14v28z" fill="#FFE27A"/><path d="M94 16h18v28H94z" fill="#8E1622"/>', s),
  kek: s => gb(130, 100, '<ellipse cx="65" cy="84" rx="60" ry="13" fill="#fff" stroke="#C9D6E6" stroke-width="4"/><path d="M18 40h94v40q-47 14-94 0z" fill="#8A4B2A"/><ellipse cx="65" cy="40" rx="47" ry="14" fill="#F7A6C4"/><path d="M18 58q47 14 94 0" stroke="#fff" stroke-width="7" fill="none"/><g fill="#E0303F"><circle cx="34" cy="34" r="7"/><circle cx="54" cy="29" r="7"/><circle cx="76" cy="29" r="7"/><circle cx="96" cy="34" r="7"/></g>', s),
  kad: s => gb(80, 100, '<path d="M8 12 62 4v84L8 96z" fill="#F26FA8"/><path d="M62 4l12 10v82l-12-8z" fill="#B83F78"/><circle cx="35" cy="40" r="14" fill="#FFD23F"/><path d="M20 70h30" stroke="#fff" stroke-width="7" stroke-linecap="round"/>', s),
  nasi: (s, n = 1) => gb(110, 70, `<ellipse cx="55" cy="48" rx="52" ry="19" fill="#fff" stroke="#C9D6E6" stroke-width="4"/><path d="M26 44q2-28 28-28t28 28z" fill="#FFF3D0" stroke="#D9C48A" stroke-width="3"/><circle cx="80" cy="48" r="9" fill="#E0303F"/><circle cx="30" cy="51" r="8" fill="#3FA84A"/>${n > 1 ? '<ellipse cx="55" cy="54" rx="13" ry="7" fill="#A8622A"/>' : ''}`, s),
  pisang: s => gb(100, 80, '<path d="M20 14q0 52 66 54 8-8 2-14-44 0-54-42z" fill="#FFD23F" stroke="#C98A00" stroke-width="3"/><path d="M34 8q8 40 58 36 6-10-4-14-30 2-40-24z" fill="#FFE27A" stroke="#C98A00" stroke-width="3"/><path d="M18 6h32v10H18z" fill="#7A5A1A"/>', s),
  jambu: s => gb(100, 80, '<g fill="#9FD65A" stroke="#4F8A1F" stroke-width="3"><circle cx="30" cy="54" r="21"/><circle cx="70" cy="54" r="21"/><circle cx="50" cy="28" r="21"/></g><path d="M50 8V0" stroke="#4F8A1F" stroke-width="5"/>', s),
  mangga: s => gb(110, 80, '<g fill="#FFC21A" stroke="#C98A00" stroke-width="3"><ellipse cx="34" cy="50" rx="27" ry="20"/><ellipse cx="76" cy="50" rx="27" ry="20"/><ellipse cx="55" cy="28" rx="27" ry="20"/></g>', s),
  rambutan: s => gb(100, 80, `<g fill="#E0303F">${[[30, 52], [70, 52], [50, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${x} ${y}l${(24 * Math.cos(i * .628)).toFixed(1)} ${(24 * Math.sin(i * .628)).toFixed(1)}" stroke="#E0303F" stroke-width="4" stroke-linecap="round"/>`).join('')}`).join('')}</g>`, s),
  troli: s => gb(90, 130, '<path d="M30 40V8h30v32" fill="none" stroke="#23304A" stroke-width="6"/><rect x="10" y="38" width="70" height="80" rx="10" fill="#A8622A"/><rect x="20" y="56" width="50" height="26" rx="5" fill="#8A4B1A"/><rect x="20" y="88" width="50" height="22" rx="5" fill="#8A4B1A"/><circle cx="22" cy="122" r="7" fill="#23304A"/><circle cx="68" cy="122" r="7" fill="#23304A"/>', s),
  dompet: s => gb(120, 70, '<rect x="6" y="8" width="108" height="54" rx="10" fill="#1FA79B"/><path d="M6 30h108" stroke="#0F6F66" stroke-width="5"/><circle cx="60" cy="32" r="8" fill="#FFD23F"/>', s),
  masak: s => gb(110, 90, '<rect x="4" y="4" width="102" height="82" rx="10" fill="#3FA84A"/><rect x="14" y="14" width="82" height="62" rx="6" fill="#E8F7E0"/><path d="M26 40h34v18q0 8-8 8H34q-8 0-8-8z" fill="#8895AE"/><path d="M60 46h20" stroke="#23304A" stroke-width="6" stroke-linecap="round"/><path d="M24 36h38" stroke="#5B6680" stroke-width="6"/>', s),
  nangka: s => gb(110, 80, '<path d="M4 26h102l-10 48H14z" fill="#E4F5FF" stroke="#7FA8C0" stroke-width="4"/><g fill="#FFC21A" stroke="#D99A00" stroke-width="3"><ellipse cx="32" cy="42" rx="18" ry="13"/><ellipse cx="60" cy="38" rx="18" ry="13"/><ellipse cx="82" cy="46" rx="15" ry="12"/><ellipse cx="46" cy="58" rx="18" ry="11"/></g>', s),
  jip: s => gb(120, 80, '<path d="M8 38h20l8-24h44l10 24h22v24H8z" fill="#E0305C"/><path d="M42 20h16v18H36zM64 20h14l6 18H64z" fill="#BFE9FF"/><g fill="#23304A" stroke="#C9D6E6" stroke-width="5"><circle cx="32" cy="62" r="14"/><circle cx="90" cy="62" r="14"/></g>', s),
  naga: s => gb(110, 90, '<g fill="#E0407F"><circle cx="38" cy="38" r="22"/><circle cx="72" cy="38" r="22"/></g><path d="M26 20l-6-14 14 10 6-14 6 14M62 20l-4-14 13 10 8-14 4 16" fill="#7ED33B" stroke="#4F8A1F" stroke-width="2"/><path d="M8 46h94l-12 38H20z" fill="#B5702A"/><path d="M12 60h86M18 73h76" stroke="#7A4A1A" stroke-width="4"/>', s),
  hiris: (s, w) => gb(110, 70, `<path d="M8 28 70 10l34 14-62 20z" fill="#fff" stroke="${DK}" stroke-width="2"/><path d="M8 28l34 16v22L8 50z" fill="${w}"/><path d="M42 44l62-20v22L42 66z" fill="${w}"/><path d="M8 39l34 16 62-20" stroke="#fff" stroke-width="5" fill="none"/><circle cx="56" cy="24" r="7" fill="#E0303F"/>`, s),
  durian: s => gb(110, 90, `<ellipse cx="55" cy="52" rx="44" ry="34" fill="#8FA83A"/><path d="${Array.from({ length: 18 }, (_, i) => { const a = i * Math.PI / 9, x = 55 + 44 * Math.cos(a), y = 52 + 34 * Math.sin(a); return `M${(x - 6 * Math.sin(a)).toFixed(0)} ${(y + 6 * Math.cos(a)).toFixed(0)}L${(55 + 53 * Math.cos(a)).toFixed(0)} ${(52 + 42 * Math.sin(a)).toFixed(0)}L${(x + 6 * Math.sin(a)).toFixed(0)} ${(y - 6 * Math.cos(a)).toFixed(0)}`; }).join('')}M36 40l6-10 6 10M58 40l6-10 6 10M46 58l6-10 6 10M70 58l6-10 6 10M26 58l6-10 6 10M38 76l6-10 6 10M58 76l6-10 6 10" fill="#6B8420"/><path d="M55 18V6" stroke="#7A5A1A" stroke-width="7"/>`, s),
  raket: s => gb(110, 90, '<ellipse cx="76" cy="28" rx="26" ry="22" fill="#fff" stroke="#23304A" stroke-width="5" transform="rotate(-35 76 28)"/><path d="M62 18l26 22M72 10l24 20M58 32l28-24M70 44l28-22" stroke="#8895AE" stroke-width="2"/><path d="M56 46 14 82" stroke="#E0303F" stroke-width="8" stroke-linecap="round"/>', s),
  bulu: s => gb(70, 80, '<path d="M10 8q25-8 50 0L44 56H26z" fill="#fff" stroke="#8895AE" stroke-width="3"/><path d="M26 6l5 50M44 6l-5 50M18 32h34" stroke="#8895AE" stroke-width="2.5"/><path d="M24 56h22q0 18-11 18T24 56z" fill="#E0303F"/>', s),
  tshirt: s => gb(100, 90, '<path d="M30 6 4 24l12 20 10-6v46h48V38l10 6 12-20L70 6q-20 16-40 0z" fill="#E0303F"/><path d="M26 38v8h48v-8L70 6q-20 16-40 0z" fill="#FFD23F"/>', s),
  kep: s => gb(110, 70, '<path d="M10 48Q10 8 50 8t40 40z" fill="#3C8DDB"/><path d="M50 48h40q18 2 18 12-30-8-58-12z" fill="#1D5F8F"/><circle cx="50" cy="9" r="5" fill="#1D5F8F"/>', s),
  selipar: s => gb(110, 70, '<g fill="#F0606E" stroke="#A82A38" stroke-width="3"><ellipse cx="32" cy="38" rx="20" ry="28" transform="rotate(-14 32 38)"/><ellipse cx="78" cy="38" rx="20" ry="28" transform="rotate(14 78 38)"/></g><path d="M18 40l12-18 16 14M64 36l16-14 12 18" stroke="#fff" stroke-width="6" fill="none"/>', s),
  seluar: s => gb(80, 110, '<path d="M14 6h52l6 98H50L40 38 30 104H8z" fill="#23304A"/><path d="M14 6h52v10H14z" fill="#4A5272"/><path d="M8 96h23v8H8zM49 96h23v8H49z" fill="#E0303F"/>', s)
};
const jadual = (kpl, brs) => `<table class="jd"><tr>${kpl.map(x => `<th>${x}</th>`).join('')}</tr>${brs.map(b => `<tr>${b.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const org = (w, n) => `<div class="org"><svg width="64" height="64" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="${w}"/><circle cx="21" cy="26" r="4" fill="${DK}"/><circle cx="39" cy="26" r="4" fill="${DK}"/><path d="M18 38q12 12 24 0" stroke="${DK}" stroke-width="4" fill="none" stroke-linecap="round"/></svg><b>${n}</b></div>`;
/* ---------- aktiviti: buat jumlah wang. Q: [[sasaran sen, teks]], N: wang yang boleh ditekan (sen) ---------- */
function bayar(Q, N, o = {}) {
  let q = 0, ada = [], kunci = false; const ini = kini;
  papar('<div class="tny"></div>'); papar('<div class="lgk byr"></div>'); papar('<div class="besar jm" style="font-size:60px"></div>');
  papar(`<div class="baris" style="gap:10px">${N.map(n => `<button type="button" class="kad wn" data-n="${n}" aria-label="Tambah ${namaW(n)}">${wg(n, N.length > 7 ? .95 : 1.15)}</button>`).join('')}<button type="button" class="bt" id="bt0">Ambil balik</button></div>`);
  const lukis = () => { P.children[1].innerHTML = Q[q][1]; P.querySelector('.byr').innerHTML = ada.map(n => wg(n, .95)).join(''); P.querySelector('.jm').textContent = rs(jumW(ada)); };
  $('#bt0').onclick = () => { if (kunci) return; ada.pop(); lukis(); ton(400); };
  klik('.wn', b => { if (kunci) return; const n = +b.dataset.n; if (jumW(ada) + n > Q[q][0]) { goyang(b); return silap('Terlebih! Pilih yang lebih kecil.'); } ada.push(n); lukis(); ton(420 + ada.length * 40); cakap(rs(jumW(ada)));
    if (jumW(ada) !== Q[q][0]) return; kunci = true; P.children[1].innerHTML = H(`${rs(Q[q][0])}: ${sebutW(Q[q][0])}`); if (++q === Q.length) { P.lastElementChild.remove(); siap(o.c || 'Ada gabungan lain?'); } else { betul(); setTimeout(() => { if (kini !== ini) return; kunci = false; ada = []; lukis(); cakap('Buat yang ini pula.'); }, 2200); } });
  lukis();
}
// garis nombor lompat: tekan Lompat untuk tambah berulang
function lompatRM(v, n, o = {}) {
  let j = 0; const X = i => 70 + i * 900 / n; papar(`<div class="ayt">${n} × RM${v} = ${KT}</div>`); papar('<div></div>'); papar(`<button type="button" class="bt u" id="lp">Lompat RM${v}</button>`);
  const l = () => P.children[2].innerHTML = `<svg class="gb" width="1080" height="220" viewBox="0 0 1080 220" role="img" aria-label="Garis nombor">${grs(40, 140, 1040, 140, '#6B3FA0', 6)}${Array.from({ length: n + 1 }, (_, i) => grs(X(i), 124, X(i), 156, '#6B3FA0', 5) + (i <= j ? teks(X(i), 200, `RM${i * v}`, 34) : '')).join('')}${Array.from({ length: j }, (_, i) => `<path d="M${X(i) + 4} 118Q${(X(i) + X(i + 1)) / 2} ${o.g ? 60 : 34} ${X(i + 1) - 6} 114" fill="none" stroke="#E0303F" stroke-width="6"/><path d="M${X(i + 1) - 2} 118l-20-6 12-12z" fill="#E0303F"/>${o.g ? `<svg x="${(X(i) + X(i + 1)) / 2 - 50}" y="6" width="100" height="56" viewBox="0 0 112 62">${nota(v)}</svg>` : ''}`).join('')}</svg>`; l();
  $('#lp').onclick = () => { if (j === n) return; j++; ton(420 + j * 60); l(); cakap(`${j} × RM${v} = RM${j * v}`); if (j === n) { $('#lp').remove(); P.children[1].innerHTML = `${n} × RM${v} = <mark>RM${n * v}</mark>`; if (o.r) papar(H(o.r)); siap('Tambah berulang!'); } };
}
/* ==================== SLAID ==================== */
const A = {
/* 1 kenali */
kKertas: { tj: 'Wang Kertas', sp: '4.1.1', hlm: 20, c: 'Tekan setiap wang. Sebut!', m() {
  const b = new Set(), N = [1, 5, 10, 20, 50, 100]; papar(`<div class="baris wk3">${N.map(n => `<button type="button" class="kad wq" data-n="${n}">${nota(n, 1.9)}<span></span></button>`).join('')}</div>`);
  klik('.wq', (k, i) => { k.classList.add('pilih'); k.querySelector('span').textContent = `RM${N[i]}`; b.add(i); ton(450 + i * 60); cakap(`${HRF[N[i]][0].toUpperCase() + HRF[N[i]].slice(1)} ringgit.`); if (b.size === 6) siap('Sebut semua sekali lagi!'); });
} },
kSyiling: { tj: 'Duit Syiling', sp: '4.1.1', hlm: 21, c: 'Tekan setiap syiling. Sebut!', m() {
  const b = new Set(), N = [5, 10, 20, 50]; papar(`<div class="baris" style="gap:26px">${N.map(n => `<button type="button" class="kad wq" data-n="${n}">${syil(n, 3)}<span></span></button>`).join('')}</div>`);
  klik('.wq', (k, i) => { k.classList.add('pilih'); k.querySelector('span').textContent = `${N[i]} sen`; b.add(i); ton(450 + i * 60); cakap(`${HRF[N[i]][0].toUpperCase() + HRF[N[i]].slice(1)} sen.`); if (b.size === 4) siap('Mana paling besar nilainya?'); });
} },
kWarna: { tj: 'Warna Wang', sp: '4.1.1', hlm: 20, c: 'Ingat warnanya!', m() {
  const q = (w, n, p, t) => ({ g: `<svg class="gb" width="250" height="138" viewBox="0 0 112 62" aria-hidden="true"><rect x="2" y="2" width="108" height="58" rx="9" fill="${WN[n]}"/><circle cx="56" cy="31" r="25" fill="#fff"/>${teks(56, 43, '?', 34)}</svg>`, t: `Warna ${w}?`, p: p.map(rm), j: rm(n), r: `RM${n} warna ${w}` }); pilih([q('ungu', 100, [10, 20, 100]), q('jingga', 20, [1, 20, 50]), q('merah', 10, [5, 10, 100]), q('hijau', 5, [5, 10, 20]), q('biru', 1, [1, 10, 20])], { sisi: 1 });
} },
kSusun: { tj: 'Susun Nilai Wang', sp: '4.1.1', hlm: 20, c: 'Tekan nilai paling kecil dahulu.', m() {
  const U = [1000, 2000, 5000, 10000], K = kocok(U); let j = 0; papar('<div class="lgk sus" style="min-height:140px;max-width:1200px;gap:16px"></div>'); papar(`<div class="baris">${K.map(v => `<button type="button" class="kad wn" data-n="${v}">${wg(v, 2)}</button>`).join('')}</div>`);
  klik('.wn', b => { if (+b.dataset.n !== U[j]) { goyang(b); return silap('Cari nilai lebih kecil.'); } P.querySelector('.sus').insertAdjacentHTML('beforeend', `<div class="brg muncul">${wg(U[j], 1.6)}<span class="hrg">${rs(U[j])}</span></div>`); b.style.visibility = 'hidden'; b.disabled = true; ton(450 + j * 90); if (++j === 4) { P.lastElementChild.remove(); papar(H('Nilai kecil ke nilai besar')); siap(); } else betul(); });
} },
kSama: { tj: 'Cuba Jawab: Apa yang Sama?', sp: '4.1.1', hlm: 20, c: 'RM20, RM50, RM100. Teka dahulu!', m() { papar(`<div class="baris">${[20, 50, 100].map(n => nota(n, 1.7)).join('')}</div>`); bukaKad([['Nilai', 'tidak sama'], ['Bunga raya', 'semua ada'], ['Warna', 'tidak sama'], ['Saiz', 'tidak sama']].map(([a, b]) => [`<span style="font-size:36px">${a}</span>`, `<span style="font-size:30px;color:${MR}">${b}</span>`])); } },
ingat1: { tj: 'Ingat!', sp: '4.1.1', hlm: 20, c: 'Salin dalam buku.', m() { ingat([`<span class="lgk">${[1, 5, 10].map(n => nota(n, .9)).join('')}</span> <span>RM1, RM5, RM10</span>`, `<span class="lgk">${[20, 50, 100].map(n => nota(n, .9)).join('')}</span> <span>RM20, RM50, RM100</span>`, `<span class="lgk">${[5, 10, 20, 50].map(n => syil(n, .95)).join('')}</span> <span>5, 10, 20, 50 sen</span>`]); } },
/* 2 nilai */
nTiga: { tj: 'Sebut Nilai Wang', sp: '4.1.2', hlm: 21, c: 'Berapakah nilai wang ini?', m() {
  const X = [[5000], [2000, 50, 20, 10, 10], [2000, 1000, 500, 100, 100, 50]]; let e; const u = (i, n) => () => { const v = jumW(X[i]); e.innerHTML = `<div class="sk" style="width:560px">${lgk(X[i], X[i].length > 2 ? 1.45 : 2.4)}</div><div class="kn" style="width:560px"><div class="besar" style="font-size:92px">${n ? rs(v) : '?'}</div>${n > 1 ? H(sebutW(v)) : ''}</div>`; cakap(n ? n > 1 ? 'Sebut bersama-sama!' : 'Titik memisahkan ringgit dan sen.' : 'Berapakah nilai wang ini?'); };
  belajar([() => { e = papar('<div class="ss"></div>'); u(0, 0)(); }, u(0, 2), u(1, 0), u(1, 1), u(1, 2), u(2, 0), u(2, 2)]);
} },
nSen: { tj: 'Tulis Sen', sp: '4.1.2', hlm: 21, c: '100 sen sama dengan RM1.', m() { const q = (a, p) => ({ g: lgk(a, 2), t: `${jumW(a)} sen = ?`, p, j: rs(jumW(a)).replace(/^RM\./, 'RM0.'), r: `${jumW(a)} sen = ${rs(jumW(a))}`, tip: 'Dua digit selepas titik.' }); pilih([q([50, 20, 10], ['RM80', 'RM8.00', 'RM0.80']), q([5], ['RM0.05', 'RM0.50', 'RM5']), q([50, 50], ['RM0.10', 'RM1', 'RM100'])], { sisi: 1, w: 560 }); } },
nAbakus: { tj: 'Tunjuk pada Abakus', sp: '4.1.2', hlm: 21, c: 'Manik atas 5. Manik bawah 1.', m() {
  const Q = [[2090, [2000, 50, 20, 10, 10]], [3750, [2000, 1000, 500, 100, 100, 50]], [6510, [5000, 1000, 500, 10]]]; let q = 0, d = [0, 0, 0, 0], k = false; const ini = kini, e = dua('<div class="ab"></div><div class="lbab"><span>ringgit</span><span>sen</span></div>', '<div class="tny"></div><div class="wga"></div><div class="besar abn" style="font-size:76px"></div>', 480);
  const l = () => { e.querySelector('.ab').innerHTML = abk(d, 1); e.querySelector('.abn').textContent = `RM${d[0]}${d[1]}.${d[2]}${d[3]}`; e.querySelectorAll('.mnk').forEach(g => tekan(g, () => { if (k) return; const i = +g.dataset.i, v = g.dataset.v, a = d[i] >= 5 ? 5 : 0, b = d[i] % 5; d[i] = v === 'a' ? 5 - a + b : a + (+v <= b ? +v - 1 : +v); ton(420 + d[i] * 40); l(); if (+d.join('') !== Q[q][0]) return; k = true; e.querySelector('.tny').innerHTML = H(sebutW(Q[q][0])); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 2200); } })); };
  const mula = () => { k = false; d = [0, 0, 0, 0]; e.querySelector('.tny').textContent = `Tunjuk ${rs(Q[q][0])}`; e.querySelector('.wga').innerHTML = lgk(Q[q][1], .95); l(); if (q) cakap('Mula dari puluh ringgit.'); }; mula();
} },
nSama: { tj: 'Sama Nilai dengan RM100', sp: '4.1.2', hlm: 22, c: 'Berapa keping RM50?', m() {
  const Q = [50, 10]; let q = 0, n = 0, k = false; const ini = kini; papar(`<div class="baris">${nota(100, 2)}<span class="tmb">=</span><div class="kot lgk"></div></div>`); papar('<div class="besar" style="font-size:56px"></div>'); papar('<button type="button" class="kad wn"></button>');
  const l = () => { P.querySelector('.kot').innerHTML = nota(Q[q], q ? .9 : 1.7).repeat(n); P.children[2].textContent = `${n} × RM${Q[q]} = RM${n * Q[q]}`; P.querySelector('.wn').innerHTML = nota(Q[q], 1.2); P.querySelector('.wn').setAttribute('aria-label', `Tambah RM${Q[q]}`); }; l();
  klik('.wn', () => { if (k) return; n++; ton(420 + n * 50); l(); if (n * Q[q] < 100) return cakap(`RM${n * Q[q]}. Belum cukup.`); k = true; const t = `${n} keping RM${Q[q]} sama nilai RM100.`; if (++q === 2) { q--; P.lastElementChild.remove(); siap(t); } else { betul(t); setTimeout(() => { if (kini !== ini) return; k = false; n = 0; l(); cakap('Berapa keping RM10 pula?'); }, 2300); } });
} },
nSebut: { tj: 'Cuba Jawab', sp: '4.1.2', hlm: 22, c: 'Kira wang kertas dahulu.', m() { const q = (a, p) => ({ g: `<div style="width:500px">${lgk(a, 1.38)}</div>`, t: 'Berapa nilainya?', p, j: rs(jumW(a)), r: sebutW(jumW(a)), tip: 'Mula dengan wang paling besar.' }); pilih([q([5000, 1000, 500], ['RM56', 'RM65', 'RM75']), q([5000, 2000, 1000, 20, 10, 5], ['RM80.35', 'RM80.53', 'RM83.50']), q([5000, 1000, 500, 500, 100, 100, 50, 20], ['RM72.70', 'RM70.72', 'RM62.70'])], { sisi: 1, w: 560 }); } },
nGabung: { tj: 'Buat Gabungan Wang', sp: '4.1.2', hlm: 22, c: 'Tekan wang sampai cukup.', m() { bayar([[1500, 'Buat RM15.00'], [7550, 'Buat RM75.50'], [9135, 'Buat RM91.35']], [5000, 2000, 1000, 500, 100, 50, 20, 10, 5]); } },
ingat2: { tj: 'Ingat!', sp: '4.1.2', hlm: 21, c: 'Salin dalam buku.', m() { ingat(['<mark>100 sen</mark> = RM1', '80 sen = <mark>RM0.80</mark>', 'RM20.90 <span>dua puluh ringgit sembilan puluh sen</span>', 'Titik: <mark>ringgit . sen</mark>']); } },
/* 3 tambah */
aKamus: { tj: 'Kamus dan Pen', sp: '4.2.1', hlm: 23, c: 'Berapakah jumlah harga?', m() { kira({ g: `<div class="baris" style="align-items:flex-end">${brg(G.kamus(1.1) + lgk([2000, 2000], .85), 'RM40')}<span class="tmb">+</span>${brg(G.pen(1.1) + lgk([1000, 1000, 1000], .85), 'RM30')}</div>`, a: S2(`RM40 + RM30 = ${KT}`), k: [tambah(RM, 40, 30)], j: 'Jumlah harga RM70' }); } },
aKek: { tj: 'Kek dan Kad', sp: '4.2.1', hlm: 23, c: '80 sen boleh ditulis RM0.80.', m() { kira({ g: `<div class="baris" style="align-items:flex-end">${brg(G.kek(1.3), 'RM68.10')}<span class="tmb">+</span>${brg(G.kad(1.1), '80 sen')}</div>`, a: S2(`RM68.10 + 80 sen = ${KT}`), k: [tambah(RS, 6810, 80)], j: 'Jumlah harga RM68.90', c2: 'Tambah sen dahulu, kemudian ringgit.' }); } },
aSet: { tj: 'Set B dan Set D', sp: '4.2.1', hlm: 24, c: '80 sen + 70 sen = 150 sen', m() { kira({ g: `<div class="baris">${brg(G.nasi(1.4), 'Set B RM24.80')}${brg(G.nasi(1.4, 2), 'Set D RM56.70')}</div>`, a: S2(`RM24.80 + RM56.70 = ${KT}`), k: [tambah(RS, 2480, 5670)], j: 'Jumlah harga RM81.50', c2: '150 sen ialah RM1.50.' }); } },
aTiga: { tj: 'Tiga Set Makanan', sp: '4.2.2', hlm: 24, c: 'Tambah dua dahulu. Kemudian satu lagi.', m() { kira({ g: `<div class="baris" style="gap:10px">${['A RM9.90', 'B RM24.80', 'C RM34.80'].map(t => `<span class="hrg">Set ${t}</span>`).join('')}</div>`, a: S2(`RM9.90 + RM24.80 + RM34.80 = ${KT}`), k: [tambah(RS, 990, 2480), tambah(RS, 3470, 3480)], j: 'RM69.50' }); } },
aTerus: { tj: 'Tambah Terus', sp: '4.2.2', hlm: 25, c: 'RM30 boleh ditulis RM30.00.', m() { kira({ a: 'RM30 +<br>RM41.90 +<br>RM18.55', k: [tambah(RS, 3000, 4190, 1855)], j: 'RM90.45' }); } },
aCuba: { tj: 'Cuba Jawab', sp: '4.2.1', hlm: 25, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: 'RM20 + RM70', k: tambah(RM, 20, 70), j: 'RM90' }, { a: 'RM51.30 + RM18.25', k: tambah(RS, 5130, 1825), j: 'RM69.55' }, { a: 'RM6.10 + RM18.25<br>+ RM35.95', k: tambah(RS, 610, 1825, 3595), j: rs(610 + 1825 + 3595) }]); } },
aBuah: { tj: 'Beli Buah', sp: '4.2.2', hlm: 25, c: 'Kira dahulu. Kemudian pilih.', m() {
  const g = `<div class="baris" style="gap:26px">${brg(G.pisang(1.1), 'RM19.75')}${brg(G.jambu(1.1), 'RM12')}${brg(G.mangga(1.1), 'RM25.60')}${brg(G.rambutan(1.1), 'RM13.30')}</div>`; pilih([{ g, t: 'Jambu + mangga?', p: ['RM26.80', 'RM37.60', 'RM38.60'], j: rs(1200 + 2560), r: 'RM12 + RM25.60 = RM37.60', tip: 'RM12 = RM12.00' }, { g, t: 'Pisang + mangga + rambutan?', p: ['RM45.35', 'RM57.65', 'RM58.65'], j: rs(1975 + 2560 + 1330), r: 'Jumlah harga RM58.65', tip: 'Tambah dua dahulu.' }]);
} },
ingat3: { tj: 'Ingat!', sp: '4.2.1', hlm: 24, c: 'Salin dalam buku.', m() { ingat(['Titik ditulis <mark>selajur</mark>', 'Tambah <mark>sen</mark> dahulu, kemudian <mark>ringgit</mark>', '80 sen + 70 sen = 150 sen = <mark>RM1.50</mark>', 'RM30 = RM30.00']); } },
/* 4 tolak */
lBeg: { tj: 'Beza Harga Beg', sp: '4.3.1', hlm: 26, c: 'Beza: besar tolak kecil.', m() { kira({ g: `<div class="baris" style="align-items:flex-end">${brg(G.troli(.95), 'RM90')}<span class="tmb">−</span>${brg(G.dompet(1), 'RM20')}</div>${lgk([5000, 2000, 2000], 1)}`, a: S2(`RM90 − RM20 = ${KT}`), k: [tolak(RM, 90, 20)], j: 'Beza harga RM70' }); } },
lCoret: { tj: 'Keluarkan RM20.50', sp: '4.3.1', hlm: 26, c: 'Tekan wang untuk dikeluarkan.', m() {
  const N = [5000, 2000, 100, 100, 100, 100, 50, 20, 10], U = [2000, 50], s = new Set(); papar(`<div class="ayt">RM74.80 − RM20.50 = ${KT}</div>`); papar(`<div class="baris" style="max-width:1120px;gap:12px">${N.map((v, i) => `<button type="button" class="kad wn crt" data-v="${v}" aria-label="${namaW(v)}">${wg(v, 1.5)}</button>`).join('')}</div>`); papar('<div class="hasil">Keluarkan RM20 dan 50 sen</div>');
  klik('.crt', b => { const v = +b.dataset.v; if (s.has(v) || s.size === 2) return; if (!U.includes(v)) { goyang(b); return silap('Cari RM20 dan 50 sen.'); } s.add(v); b.classList.add('keluar'); ton(420); if (s.size === 2) { P.children[1].innerHTML = 'RM74.80 − RM20.50 = <mark>RM54.30</mark>'; P.lastElementChild.innerHTML = `Tinggal ${sebutW(5430)}`; siap('Semak: RM54.30 + RM20.50 = ?'); } else betul('Betul! Satu lagi.'); });
} },
lLazim: { tj: 'RM74.80 − RM20.50', sp: '4.3.1', hlm: 26, c: 'Tolak sen dahulu.', m() { kira({ a: S2(`RM74.80 − RM20.50 = ${KT}`), k: [tolak(RS, 7480, 2050)], j: 'RM54.30' }); } },
lBil: { tj: 'Bayar Bil', sp: '4.3.1', hlm: 27, c: '0 sen tidak cukup. Tukar RM1!', m() { kira({ g: gb(120, 130, `<path d="M10 6h100v118l-12-8-13 8-13-8-12 8-13-8-12 8-13-8-12 8z" fill="#fff" stroke="${DK}" stroke-width="4"/>${teks(60, 40, 'BIL', 30)}${grs(26, 58, 94, 58)}${teks(60, 94, '25.70', 28, MR)}`, 1.25), a: S2(`RM30 − RM25.70 = ${KT}`), k: [tolak(RS, 3000, 2570)], j: 'Baki RM4.30' }); } },
lSiti: { tj: 'Baki Wang Siti', sp: '4.3.2', hlm: 27, c: 'Siti bayar RM100.', m() { kira({ g: `<div class="baris" style="gap:12px">${G.mainan(.75)}<span class="hrg">RM19.90</span>${G.masak(.75)}<span class="hrg">RM57.50</span></div>`, a: S2(`RM100 − RM19.90 − RM57.50 = ${KT}`), k: [tolak(RS, 10000, 1990), tolak(RS, 8010, 5750)], j: 'Baki RM22.60' }); } },
lTurut: { tj: 'Tolak Berturut-turut', sp: '4.3.2', hlm: 28, c: 'Tolak dua kali.', m() { kira({ a: S2(`RM90 − RM53 − RM12.55 = ${KT}`), k: [tolak(RS, 9000, 5300), tolak(RS, 3700, 1255)], j: 'RM24.45' }); } },
lCuba: { tj: 'Cuba Jawab', sp: '4.3.1', hlm: 28, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: 'RM14.60 − RM3.10', k: tolak(RS, 1460, 310), j: 'RM11.50' }, { a: 'RM93.00 − RM52.70', k: tolak(RS, 9300, 5270), j: 'RM40.30' }, { a: 'RM64.80 − RM8.95', k: tolak(RS, 6480, 895), j: 'RM55.85' }]); } },
lKedai: { tj: 'Di Kedai Sukan', sp: '4.3.2', hlm: 28, c: 'Kira dahulu. Kemudian pilih.', m() {
  const g = `<div class="baris" style="gap:26px">${brg(G.raket(1), 'RM30')}${brg(G.bulu(1), '90 sen')}${brg(G.tshirt(1), 'RM87.50')}${brg(G.kep(1), 'RM45.90')}</div>`; pilih([{ g, t: 'Beza harga topi dengan raket?', p: ['RM15.90', 'RM25.90', 'RM75.90'], j: rs(4590 - 3000), r: 'RM45.90 − RM30 = RM15.90', tip: 'Besar tolak kecil.' }, { g, t: '<span class="s34">Lim beli bulu tangkis dan baju. Bayar RM100. Baki?</span>', p: ['RM11.60', 'RM12.50', 'RM21.60'], j: rs(10000 - 90 - 8750), r: 'RM100 − 90 sen − RM87.50 = RM11.60', tip: 'Tolak dua kali.' }]);
} },
ingat4: { tj: 'Ingat!', sp: '4.3.1', hlm: 27, c: 'Salin dalam buku.', m() { ingat(['<mark>Beza</mark> besar tolak kecil', '<mark>Baki</mark> wang dibayar tolak harga', 'Sen tidak cukup? <mark>RM1 = 100 sen</mark>', 'RM30.00 = RM29 dan 100 sen']); } },
/* 5 darab */
dNangka: { tj: '3 Peket Nangka', sp: '4.4.1', hlm: 29, c: 'Tekan untuk ambil 3 peket.', m() {
  let n = 0; papar(`<div class="ayt">3 × RM8 = ${KT}</div>`); papar(`<div class="baris" style="gap:22px">${[0, 1, 2].map(() => `<button type="button" class="kad pkt" aria-label="Peket nangka RM8">${G.nangka(1.5)}<b>RM8</b></button>`).join('')}</div>`); papar('<div class="besar" style="font-size:58px">RM0</div>');
  klik('.pkt', b => { if (b.classList.contains('ok')) return; b.classList.add('ok'); n++; ton(450 + n * 90); P.children[3].textContent = `${Array(n).fill('RM8').join(' + ')} = RM${n * 8}`; cakap(`${n} peket: RM${n * 8}`); if (n === 3) { P.children[1].innerHTML = '3 × RM8 = <mark>RM24</mark>'; siap('Tambah berulang sama dengan darab.'); } });
} },
dLazim: { tj: 'Darab Bentuk Lazim', sp: '4.4.1', hlm: 29, c: 'Ingat sifir 8.', m() { kira({ sisi: 1, asing: 1, a: '', lbl: ['3 × RM8', '6 × RM10'], k: [darab(RM, 8, 3), darab(RM, 10, 6)], j: 'RM24<br>RM60', maks: 330 }); } },
dJip: { tj: '4 Buah Kereta', sp: '4.4.1', hlm: 29, c: 'Sebuah RM5. Lompat!', m() { lompatRM(5, 4, { g: 1, r: 'Harga 4 buah kereta RM20' }); } },
dNaga: { tj: '6 Bakul Buah Naga', sp: '4.4.1', hlm: 30, c: 'Sebakul RM10. Tekan setiap bakul.', m() {
  let n = 0; papar(`<div class="ayt">6 × RM10 = ${KT}</div>`); papar(`<div class="baris" style="max-width:640px;gap:14px 24px">${Array.from({ length: 6 }, () => `<button type="button" class="kad pkt sm" aria-label="Bakul RM10">${G.naga(1)}<b>RM10</b></button>`).join('')}</div>`);
  klik('.pkt', b => { if (b.classList.contains('ok')) return; b.classList.add('ok'); n++; ton(430 + n * 60); cakap(`${n} × RM10 = RM${n * 10}`); if (n === 6) { P.children[1].innerHTML = '6 × RM10 = <mark>RM60</mark>'; siap('Bilang sepuluh-sepuluh!'); } else P.children[1].innerHTML = `${n} × RM10 = RM${n * 10}`; });
} },
dSepuluh: { tj: '10 × RM9', sp: '4.4.1', hlm: 30, c: 'Dua cara. Mana lebih mudah?', m() { kira({ g: `<div class="ayt">Cara 2: <span style="color:${MR}">1<u>0</u></span> × RM9 = RM9<span style="color:${MR}"><u>0</u></span></div>`, a: S2(`10 × RM9 = ${KT}`), lbl: ['Cara 1'], k: [darab(RM, 9, 10)], j: 'RM90', c2: 'Cuba: 5 × RM10 dan 10 × RM5!' }); } },
dCuba: { tj: 'Cuba Jawab', sp: '4.4.1', hlm: 30, c: 'Isi jawapan dari kanan.', m() { tulis([{ a: '4 × RM3', k: darab(RM, 3, 4), j: 'RM12' }, { a: '6 × RM4', k: darab(RM, 4, 6), j: 'RM24' }, { a: '8 × RM5', k: darab(RM, 5, 8), j: 'RM40' }]); } },
dKek: { tj: 'Beli Kek', sp: '4.4.1', hlm: 30, c: 'Kira harga semuanya.', m() { const k = (n, v, w, p) => ({ g: `<div style="width:520px" class="baris">${G.hiris(n > 4 ? .85 : 1.3, w).repeat(n)}</div>`, t: `${n} keping, sekeping RM${v}`, p, j: rm(n * v), r: `${n} × RM${v} = RM${n * v}`, tip: `Ingat sifir ${v}.` }); pilih([k(4, 7, '#7A2A2A', ['RM24', 'RM28', 'RM32']), k(2, 8, '#E8C84A', ['RM10', 'RM14', 'RM16']), k(10, 9, '#7ED36B', ['RM19', 'RM90', 'RM99'])], { sisi: 1, w: 560 }); } },
ingat5: { tj: 'Ingat!', sp: '4.4.1', hlm: 29, c: 'Salin dalam buku.', m() { ingat(['3 × RM8 = RM8 + RM8 + RM8', '3 × RM8 = <mark>RM24</mark>', '10 × RM9 = <mark>RM90</mark>', '<mark>Ingat sifir!</mark>']); } },
/* 6 bahagi */
bAgih: { tj: 'Agih Sama Banyak', sp: '4.5.1', hlm: 31, c: 'Tekan RM5. Beri seorang satu.', m() {
  let n = 0; papar(`<div class="ayt">RM15 ÷ 3 = ${KT}</div>`); papar(`<div class="baris">${[0, 1, 2].map(() => `<button type="button" class="kad wn" aria-label="RM5">${nota(5, 1.6)}</button>`).join('')}</div>`); papar(`<div class="baris" style="gap:30px">${[['Ali', '#8FC7F5'], ['Nina', '#FF9FBF'], ['Adi', '#A9DC9A']].map(([x, w]) => `<div class="tg" style="width:270px">${org(w, x)}<div class="dpt"></div></div>`).join('')}</div>`);
  klik('.wn', b => { if (b.disabled) return; b.disabled = true; b.style.visibility = 'hidden'; P.querySelectorAll('.dpt')[n].innerHTML = `<div class="muncul">${nota(5, 1.5)}</div>`; ton(480 + n * 90); if (++n === 3) { P.children[1].innerHTML = 'RM15 ÷ 3 = <mark>RM5</mark>'; P.children[2].remove(); siap('Setiap orang dapat sama banyak.'); } });
} },
bLazim: { tj: 'Bahagi Bentuk Lazim', sp: '4.5.1', hlm: 31, c: 'Sama seperti bahagi nombor.', m() { kira({ sisi: 1, asing: 1, a: '', lbl: ['RM15 ÷ 3', 'RM30 ÷ 6', 'RM72 ÷ 9'], k: [bahagi(RM, 15, 3), bahagi(RM, 30, 6), bahagi(RM, 72, 9)], j: 'RM5<br>RM5<br>RM8', maks: 280, c2: 'Ingat: 9 × 8 = 72' }); } },
bDurian: { tj: 'Harga Durian', sp: '4.5.1', hlm: 32, c: '7 kilogram RM63. 1 kilogram berapa?', m() { kira({ g: G.durian(1.8), a: S2(`RM63 ÷ 7 = ${KT}`), k: [bahagi(RM, 63, 7)], j: '1 kilogram RM9' }); } },
bSepuluh: { tj: 'RM60 ÷ 10', sp: '4.5.1', hlm: 32, c: '10 kali berapa jadi 60?', m() { pilih([{ g: lgk(Array(6).fill(1000), 1.3), t: '10 × ? = 60', p: ['5', '6', '10'], j: '6', r: '10 × RM6 = RM60', tip: 'Bilang sepuluh-sepuluh.' }, { g: lgk(Array(6).fill(1000), 1.3), t: 'RM60 ÷ 10 = ?', p: ['RM5', 'RM6', 'RM10'], j: 'RM6', r: 'RM60 ÷ 10 = RM6', c: 'Jadi, RM60 bahagi 10?' }]); } },
bCuba: { tj: 'Cuba Jawab', sp: '4.5.1', hlm: 32, c: 'Isi jawapan di atas.', m() { tulis([[24, 4], [20, 5], [48, 6], [72, 8]].map(([a, b]) => ({ a: `RM${a} ÷ ${b}`, k: bahagi(RM, a, b), j: rm(a / b), tip: `${b} × ? = ${a}`, c: 'Ingat sifir!' }))); } },
bPilih: { tj: 'Padankan', sp: '4.5.1', hlm: 32, c: 'Tekan soalan, kemudian jawapan.', m() { padan([[45, 5], [80, 10], [30, 6], [24, 4]].map(([a, b]) => [`${a}`, S2(`RM${a} ÷ ${b}`), rm(a / b)]), 'pdw'); } },
ingat6: { tj: 'Ingat!', sp: '4.5.1', hlm: 31, c: 'Salin dalam buku.', m() { ingat(['Bahagi: <mark>agih sama banyak</mark>', 'RM15 ÷ 3 = <mark>RM5</mark>', 'Semak: 3 × RM5 = RM15', 'RM60 ÷ 10 = <mark>RM6</mark>']); } },
/* 7 celik wang */
cZarif: { tj: 'Zarif Rancang Wangnya', sp: '4.6.1', hlm: 33, c: 'Zarif menang hadiah RM300!', m() {
  const X = [[G.tabung(.9), 'Simpan di bank', 200, '#C9F2C2'], [G.buku(.8, '#3C8DDB'), 'Beli buku', 50, '#CFE4FF'], [G.kereta(.8), 'Beli permainan', 40, '#FFD9E6'], [G.hati(.75), 'Derma', 10, '#FFE27A']];
  belajar([() => { papar(`<div class="hasil" style="font-size:44px">Hadiah RM300</div>`); papar('<div class="baris c4" style="gap:18px;min-height:270px"></div>'); }, ...X.map(([g, n, v, w], i) => () => { P.querySelector('.c4').insertAdjacentHTML('beforeend', `<div class="kpk muncul" style="--w:${w};width:270px;min-height:250px">${g}<span style="font-size:29px;line-height:1.15">${n}</span><b>RM${v}</b></div>`); cakap(['Simpan dahulu. Paling banyak!', 'Buku untuk belajar.', 'Sedikit untuk permainan.', 'Derma kepada anak yatim.'][i]); }), () => cakap('RM200 + RM50 + RM40 + RM10 = RM300. Bijak!')]);
} },
cRaya: { tj: 'Duit Raya RM200', sp: '4.6.1', hlm: 33, c: 'Bahagikan sampai RM0. Simpan dahulu!', m() {
  const K = [['Simpan', G.tabung(.6), '#C9F2C2'], ['Belanja', G.beg(.7), '#CFE4FF'], ['Derma', G.hati(.65), '#FFE27A']], v = [0, 0, 0]; let tamat = false;
  papar('<div class="hasil bk0" style="font-size:42px"></div>'); papar(`<div class="baris" style="gap:22px">${K.map(([n, g, w], i) => `<div class="kpk" style="--w:${w};width:320px;padding:12px;gap:8px">${g}<span>${n}</span><b class="nv">RM0</b><div class="baris" style="gap:10px"><button type="button" class="bt" data-i="${i}" data-a="-10" aria-label="Kurang ${n}">− 10</button><button type="button" class="bt" data-i="${i}" data-a="10" aria-label="Tambah ${n}">+ 10</button><button type="button" class="bt" data-i="${i}" data-a="50" aria-label="Tambah 50 ${n}">+ 50</button></div></div>`).join('')}</div>`);
  const l = () => { P.querySelector('.bk0').textContent = `Baki RM${200 - jumW(v)}`; P.querySelectorAll('.nv').forEach((e, i) => e.textContent = rm(v[i])); }; l();
  klik('[data-a]', b => { if (tamat) return; const i = +b.dataset.i, a = +b.dataset.a; if (v[i] + a < 0 || jumW(v) + a > 200) { goyang(b); return silap(a < 0 ? 'Sudah RM0.' : 'Wang tidak cukup.'); } v[i] += a; ton(420 + v[i]); l(); if (jumW(v) < 200) return; if (v[0] < v[1]) return silap('Simpan lebih banyak daripada belanja.'); tamat = true; P.querySelector('.bk0').textContent = `RM${v[0]} + RM${v[1]} + RM${v[2]} = RM200`; siap('Bijak! Ceritakan rancangan kamu.'); });
} },
cBijak: { tj: 'Bijak atau Tidak?', sp: '4.6.1', hlm: 33, c: 'Fikir. Kemudian pilih.', m() { const p = ['Bijak', 'Tidak bijak'], q = (g, t, j, r) => ({ g, t: `<span class="s40">${t}</span>`, p, j: p[j], r }); pilih([q(G.tabung(2.2), 'Simpan dahulu, kemudian belanja.', 0, 'Simpan dahulu'), q(G.mainan(2.2), 'Habiskan semua duit untuk mainan.', 1, 'Rancang sebelum belanja'), q(G.buku(2, '#3C8DDB'), 'Beli barang yang perlu.', 0, 'Beli yang perlu'), q(G.beg(2.2), 'Belanja lebih daripada wang yang ada.', 1, 'Belanja ikut wang yang ada')], { sisi: 1, w: 620 }); } },
cBank: { tj: 'Simpan di Bank', sp: '4.6.1', hlm: 19, c: 'Mengapa simpan di bank?', m() { bukaKad([[G.tabung(1.1), 'Di mana?', 'akaun bank'], [G.kotak(1), 'Mengapa?', 'lebih selamat'], [G.graduan(1.1), 'Untuk apa?', 'masa depan']].map(([g, a, b]) => [`<span style="display:grid;justify-items:center;gap:10px;font-size:32px">${g}${a}</span>`, `<span style="font-size:32px;color:${MR}">${b}</span>`])); } },
ingat7: { tj: 'Ingat!', sp: '4.6.1', hlm: 33, c: 'Salin dalam buku.', m() { ingat(['<mark>Rancang</mark> sebelum belanja', '<mark>Simpan</mark> dahulu', 'Beli barang yang <mark>perlu</mark>', '<mark>Derma</mark> kepada yang memerlukan']); } },
/* 8 masalah */
sJames: { tj: 'Simpanan James', sp: '4.7.1', hlm: 34, c: 'Berapakah jumlahnya?', m() { kira({ g: jadual(['Jun', 'Julai'], [['RM27.50', 'RM51.80']]) + lgk([2000, 500, 100, 100, 50], .8) + lgk([5000, 100, 20, 20, 20, 20], .8), a: S2(`RM27.50 + RM51.80 = ${KT}`), k: [tambah(RS, 2750, 5180)], j: 'Jumlah RM79.30', c2: 'Ogos simpan RM16 lagi. Jumlahnya?' }); } },
sAna: { tj: 'Baki Wang Kakak Ana', sp: '4.7.1', hlm: 35, c: 'Ada RM90. Beli kek dan hadiah.', m() { kira({ g: `<div class="baris" style="gap:12px">${G.kek(.7)}<span class="hrg">RM54.60</span>${G.hadiah(1.2)}<span class="hrg">RM27</span></div>`, a: S2(`RM90 − RM54.60 − RM27 = ${KT}`), k: [tolak(RS, 9000, 5460), tolak(RS, 3540, 2700)], j: 'Baki RM8.40', c2: 'Tolak berturut-turut.' }); } },
sSemak: { tj: 'Semak dengan Tambah', sp: '4.7.1', hlm: 35, c: 'Harga + harga + baki = RM90?', m() { kira({ a: 'RM54.60 +<br>RM27 +<br>RM8.40', k: [tambah(RS, 5460, 2700, 840)], j: 'RM90. Betul!', c2: 'Sama dengan wang asal.' }); } },
sCuci: { tj: 'Upah Cuci Kereta', sp: '4.7.1', hlm: 36, c: 'Sebuah kereta RM9.', m() { lompatRM(9, 5, { r: 'Jumlah upah RM45' }); } },
sUntung: { tj: 'Kongsi Untung', sp: '4.7.1', hlm: 36, c: 'Untung RM18. Nancy dan Kavita kongsi.', m() { kira({ g: `<div class="baris" style="gap:30px">${org('#FF9FBF', 'Nancy')}${org('#8FC7F5', 'Kavita')}</div>`, a: S2(`RM18 ÷ 2 = ${KT}`), k: [bahagi(RM, 18, 2)], j: 'Seorang dapat RM9' }); } },
sCuba: { tj: 'Cuba Jawab', sp: '4.7.1', hlm: 37, c: 'Tambah, tolak, darab atau bahagi?', m() {
  const q = (g, t, p, j, r, tip) => ({ g, t: `<span class="s40">${t}</span>`, p, j, r, tip }); pilih([q(G.tabung(2), 'Rozana ada RM35.70. Ayah beri RM45. Jumlah?', ['RM39.70', 'RM80.70', 'RM90.70'], rs(3570 + 4500), 'RM35.70 + RM45 = RM80.70', 'Beri lagi: tambah.'), q(brg(G.kereta(1.8), 'RM87.90'), 'Zain ada RM100. Baki wangnya?', ['RM12.10', 'RM13.10', 'RM22.10'], rs(10000 - 8790), 'RM100 − RM87.90 = RM12.10', 'Baki: tolak.'), q(brg(G.seluar(1.6), 'RM8'), 'Ibu beli 3 helai seluar.', ['RM11', 'RM24', 'RM32'], rm(24), '3 × RM8 = RM24', 'Darab.'), q(brg(G.selipar(1.6), 'RM2'), '2 pasang selipar?', ['RM4', 'RM6', 'RM22'], rm(4), '2 × RM2 = RM4', 'Darab.'), q(lgk([2000, 2000, 500, 100, 100, 100], 1.2), 'RM48 dibahagi sama banyak kepada 6 orang.', ['RM6', 'RM7', 'RM8'], rm(48 / 6), 'RM48 ÷ 6 = RM8', '6 × ? = 48')], { sisi: 1, w: 620 });
} },
sZami: { tj: 'Ibu Zami Bayar RM53', sp: '4.7.1', hlm: 37, c: 'Wang apa yang boleh digunakan?', m() { bayar([[5300, 'Bayar RM53'], [5300, 'RM53 dengan cara lain!']], [5000, 2000, 1000, 500, 100]); } },
sFalisa: { tj: 'Cabar Minda', sp: '4.7.1', hlm: 37, c: 'Adakah wangnya melebihi RM100?', m() { const a = Array(7).fill(500), b = Array(6).fill(1000), g = `<div style="display:grid;gap:12px">${lgk(a, .95)}${lgk(b, .95)}</div>`; pilih([{ g, t: '7 keping RM5?', p: ['RM30', 'RM35', 'RM40'], j: rm(35), r: '7 × RM5 = RM35' }, { g, t: '6 keping RM10?', p: ['RM50', 'RM60', 'RM70'], j: rm(60), r: '6 × RM10 = RM60' }, { g, t: 'Lebih daripada RM100?', p: ['Ya', 'Tidak'], j: 'Tidak', r: 'RM35 + RM60 = RM95. Tidak!', tip: 'Tambah RM35 dan RM60.' }]); } },
ingat8: { tj: 'Ingat!', sp: '4.7.1', hlm: 36, c: 'Salin dalam buku.', m() { ingat(['<mark>Jumlah</mark> tambah', '<mark>Beza, baki</mark> tolak', '<mark>Beberapa yang sama harga</mark> darab', '<mark>Kongsi sama banyak</mark> bahagi']); } }
};
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Kenali Wang', w: '#8FD8F7', i: nota(100, 1.1), s: ['kKertas', 'kSyiling', 'kWarna', 'kSusun', 'kSama', 'ingat1'] },
  { nama: 'Nilai Wang', w: '#FFC4D6', i: '<span style="font-size:.8em">RM20.90</span>', s: ['nTiga', 'nSen', 'nAbakus', 'nSama', 'nSebut', 'nGabung', 'ingat2'] },
  { nama: 'Tambah Wang', w: '#BFE8A8', i: 'RM +', s: ['aKamus', 'aKek', 'aSet', 'aTiga', 'aTerus', 'aCuba', 'aBuah', 'ingat3'] },
  { nama: 'Tolak Wang', w: '#FFD98A', i: 'RM −', s: ['lBeg', 'lCoret', 'lLazim', 'lBil', 'lSiti', 'lTurut', 'lCuba', 'lKedai', 'ingat4'] },
  { nama: 'Darab Wang', w: '#BFD9FF', i: 'RM ×', s: ['dNangka', 'dLazim', 'dJip', 'dNaga', 'dSepuluh', 'dCuba', 'dKek', 'ingat5'] },
  { nama: 'Bahagi Wang', w: '#A9E4E8', i: 'RM ÷', s: ['bAgih', 'bLazim', 'bDurian', 'bSepuluh', 'bCuba', 'bPilih', 'ingat6'] },
  { nama: 'Celik Wang', w: '#E3CCFF', i: G.tabung(.75), s: ['cZarif', 'cRaya', 'cBijak', 'cBank', 'ingat7'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['sJames', 'sAna', 'sSemak', 'sCuci', 'sUntung', 'sCuba', 'sZami', 'sFalisa', 'ingat8'] }
];
mulaNota();
