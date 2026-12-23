'use strict';
/* Tahun 6 · Bab 4: Masa dan Waktu. Buku teks hlm 141–154.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks.
   Tarikh: beza masa dalam buku untuk London, Dublin, Paris, Liverpool, Los Angeles, Amman, Florida dan Helsinki hanya tepat pada musim panas.
   Slaid mengekalkan beza masa buku tetapi memakai bulan Jun, supaya faktanya betul. */
const BAB = { label: 'Tahun 6 · Bab 4', tajuk: 'Masa dan Waktu' };
/* ---------- pembantu daripada t6-wang dan t5-masa ---------- */
const MR = '#C4006E', DK = '#23304A';
const teks = (x, y, t, z = 40, w = DK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="${w}" text-anchor="${a}">${t}</text>`;
const grs = (x1, y1, x2, y2, w = DK, t = 4) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${w}" stroke-width="${t}" stroke-linecap="round" fill="none"/>`;
const bungkus = (g, h, tetap, S) => ({ S, w: g.w, h, svg: `<svg class="lz" viewBox="0 0 ${g.w} ${h}" data-h="${h}" role="img" aria-label="Bentuk lazim">${tetap}${S.map((s, i) => `<g data-l="${i}" class="tutupL">${s.s}</g>`).join('')}</svg>` });
const rapat = t => t.replace(/(\d) (?=\d{3})/g, '$1\u00a0'); // nombor tidak putus di hujung baris
const AP = '<svg class="apn" viewBox="0 0 60 40" aria-hidden="true"><path d="M4 20h44m-16-14 16 14-16 14" stroke="#E0303F" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const dedah = (e, n) => e.querySelectorAll('[data-l]').forEach(x => x.classList.toggle('tutupL', +x.dataset.l >= n));
function saizLz(luar, maks) { luar.querySelectorAll('svg.lz').forEach(s => { const v = s.viewBox.baseVal; s.style.height = Math.min(maks, v.height * 1.15) + 'px'; s.style.width = 'auto'; s.style.maxWidth = '100%'; });
  const r = [...P.children].map(x => x.style.display === 'contents' ? x.firstElementChild : x), t = r.reduce((a, x) => a + x.offsetHeight, 0) + (r.length - 1) * 19; if (t > 494 && maks > 130) saizLz(luar, maks - 10); } // isi mesti muat di atas maskot
const letak = (o, w, tajuk) => `<div class="kr${(o.tegak || w.length > 1 && !o.sisi) ? ' tegak' : ''}"><div class="kk">${o.g || ''}<div class="ayt">${o.a}</div>${(o.t || []).map(h => `<div class="ayt lgkh tutupL">${h}</div>`).join('')}${(o.tegak || w.length > 1 && !o.sisi) ? '' : `<div class="jw tutupL">${H(rapat(o.j))}</div>`}</div><div class="pks">${w.map((x, i) => (i && !o.asing && !(o.putus === i) ? AP : '') + `<div class="pk">${o.lbl ? `<b class="cr">${o.lbl[i]}</b>` : ''}${x.svg}</div>`).join('')}${(o.tegak || w.length > 1 && !o.sisi) ? `<div class="jw tutupL">${H(rapat(o.j))}</div>` : ''}</div></div>`;
function kira(o) {
  const w = o.k, e = papar(letak(o, w)), svg = [...e.querySelectorAll('svg.lz')], pk = svg.map(x => x.closest('.pk')), maks = o.maks || ((o.tegak || w.length > 1 && !o.sisi) ? 285 : 430); saizLz(e, maks);
  pk.forEach((x, i) => { if (i && (!o.asing || o.lbl?.[i] === 'Semak')) x.style.visibility = 'hidden'; }); // kerja kedua muncul apabila tiba gilirannya
  const semua = w.flatMap((x, i) => x.S.map((s, j) => ({ i, j: j + 1, n: s.n }))), had = 11 - (o.t ? o.t.length : 0), per = Math.ceil(semua.length / had), L = [];
  for (let i = per - 1; i < semua.length + per - 1; i += per) { const z = Math.min(i, semua.length - 1), dari = Math.max(0, i - per + 1); L.push(() => { for (let q = dari; q <= z; q++) pk[semua[q].i].style.visibility = '', dedah(svg[semua[q].i], semua[q].j); const n = semua.slice(dari, z + 1).map(x => x.n).filter(Boolean).at(-1); if (n) cakap(n); }); }
  const tutup = () => { e.querySelector('.jw').className = 'jw muncul'; cakap(o.c2 || w.at(-1).semak); };
  const t = [...e.querySelectorAll('.lgkh')].map(x => () => x.className = 'ayt muncul');
  belajar([() => { }, ...t, ...L.slice(0, -1), () => { L.at(-1)(); tutup(); }]);
}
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
const KT = '<span class="ktk">?</span>', S2 = t => `<span style="white-space:nowrap">${t}</span>`, B2 = t => `<div class="besar" style="font-size:54px;letter-spacing:0">${t}</div>`;
const gb = (w, h, d, s = 1) => `<svg class="gb" width="${w * s}" height="${h * s}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${d}</svg>`;
const brg = (g, h) => `<div class="brg">${g}<span class="hrg">${h}</span></div>`;
function soalSisi(kiri, Q) {
  let q = 0; const ini = kini, w = papar(`<div class="ss"><div class="sk">${kiri}</div><div class="sn"></div></div>`), n = w.lastElementChild;
  const tanya = () => { const [t, j, p, tip, k] = Q[q]; if (k) w.firstElementChild.innerHTML = k; let kunci = false; n.innerHTML = `<div class="tny" style="font-size:40px">${t}</div>${p.map(x => `<button type="button" class="kad" style="font-size:34px" data-v="${x}">${x}</button>`).join('')}`;
    n.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (kunci) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(tip); } kunci = true; b.classList.add('ok'); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, 1300); } }); };
  tanya();
}
const AS = '#FFD98A', UN = '#D9C2F5', BI = '#BFD9FF', HJ = '#C9F2C2';
function bukaJad(jd, kata, tamat) {
  papar(jd); const K = [...P.querySelectorAll('.bk')]; let n = 0;
  K.forEach((b, i) => b.onclick = () => { if (b.dataset.k) return; b.dataset.k = 1; b.textContent = b.dataset.j; b.style.cssText = 'background:#C9F2C2;border-style:solid;border-color:#7CC56F'; b.classList.add('muncul'); ton(480 + i * 40); cakap(kata[i]); if (++n === K.length) tamat(); });
}
const bk = j => `<button type="button" class="bk" data-j="${j}" aria-label="Buka jawapan">?</button>`;
function isiRuang(html, pilihan, jawapan, tamat, tip = []) {
  const e = papar(html), L = [...e.querySelectorAll('.kos')]; let j = 0; L[0].classList.add('kini');
  const w = papar(`<div class="baris">${pilihan.map(p => `<button type="button" class="kad kata isr" data-v="${p}">${p}</button>`).join('')}</div>`);
  w.querySelectorAll('button').forEach(b => b.onclick = () => { if (j >= L.length) return; if (b.dataset.v !== String(jawapan[j])) { goyang(b); return silap(tip[j]); }
    L[j].className = 'lb muncul'; L[j].style.background = '#C9F2C2'; L[j].innerHTML = b.innerHTML; b.style.visibility = 'hidden'; b.disabled = true; if (++j < L.length) { L[j].classList.add('kini'); betul(); } else { w.remove(); tamat(); } });
}
function asing(K, X, tamat) { // K: [[nama, warna]], X: [[teks, kumpulan, gambar?]]
  let n = 0; const a = papar('<div class="ask"></div>'), w = papar(`<div class="asg">${K.map(([t, c]) => `<button type="button" class="asb" style="--w:${c}"><b>${t}</b></button>`).join('')}</div>`), tunjuk = () => a.innerHTML = `<div class="kad muncul">${X[n][2] || ''}${X[n][0]}</div>`; tunjuk();
  w.querySelectorAll('.asb').forEach((b, i) => b.onclick = () => { if (n >= X.length) return; if (X[n][1] !== i) { goyang(b); return silap('Fikir sekali lagi.'); } b.insertAdjacentHTML('beforeend', `<span class="muncul">${X[n][0]}</span>`); if (++n < X.length) { betul(); tunjuk(); } else { a.remove(); tamat(); } });
}
const brs = t => `<span style="font-size:32px">${t}</span>`, kcl = t => `<span style="font-size:36px">${t}</span>`;
const c0 = t => `<s>${t}</s>`, pc = (a, b) => `<span class="pc"><span>${a}</span><span>${b}</span></span>`, per = n => pc(n, 100);
const nota22 = t => `<div style="font-size:23px">${t}</div>`;
function langkah(o) {
  const e = papar(`<div class="kr"><div class="kk">${o.g}<div class="jw tutupL">${H(rapat(o.j))}</div></div><div class="pk lkj" style="font-size:${o.z || 33}px">${o.L.map(([a, b]) => b === undefined || b === null ? `<div class="pnuh tutupL">${a}</div>` : `<div class="ki tutupL">${a}</div><div class="ka tutupL">${b}</div>`).join('')}</div></div>`);
  const K = e.querySelector('.lkj'), N = [...K.children]; let q = 0; K.style.width = K.offsetWidth + 2 + 'px'; K.classList.add('tumbuh');
  const buka = ([, b, t]) => { const n = b === undefined || b === null ? 1 : 2; for (let i = 0; i < n; i++) { N[q].classList.remove('tutupL'); N[q++].classList.add('muncul'); } if (t) cakap(t); };
  belajar([() => buka([0, o.L[0][1]]), ...o.L.slice(1).map((x, i, S) => () => { buka(x); if (i === S.length - 1 && o.sama) tutup(); }), ...(o.sama ? [] : [() => tutup()])]);
  function tutup() { e.querySelector('.jw').className = 'jw muncul'; cakap(o.c2); }
}
function muka(h, m, s = null, z = 260, k = '#8E5BD0') {
  const p = (a, r) => [140 + r * Math.sin(a * Math.PI / 180), 140 - r * Math.cos(a * Math.PI / 180)].map(x => x.toFixed(1)).join(' ');
  return `<svg class="gb mj" width="${z}" height="${z}" viewBox="0 0 280 280" role="img" aria-label="Jam menunjukkan ${h % 12 || 12}:${String(m).padStart(2, '0')}"><circle cx="140" cy="140" r="132" fill="#fff" stroke="${k}" stroke-width="14"/>${Array.from({ length: 60 }, (_, i) => `<path d="M${p(i * 6, i % 5 ? 117 : 111)}L${p(i * 6, 122)}" stroke="${DK}" stroke-width="${i % 5 ? 2 : 5}"/>`).join('')}${Array.from({ length: 12 }, (_, i) => { if (z < 200 && (i + 1) % 3) return ''; const [x, y] = p((i + 1) * 30, 95).split(' '); return z < 200 ? teks(x, +y + 13, i + 1, 38) : teks(x, +y + 9, i + 1, 27); }).join('')}<path d="M140 140L${p(((h % 12) + m / 60) * 30, 50)}" stroke="#E0303F" stroke-width="12" stroke-linecap="round"/><path d="M140 140L${p((m + (s || 0) / 60) * 6, 76)}" stroke="${DK}" stroke-width="8" stroke-linecap="round"/>${s === null ? '' : `<path d="M${p(s * 6 + 180, 22)}L${p(s * 6, 104)}" stroke="#2B9A3F" stroke-width="4" stroke-linecap="round"/>`}<circle cx="140" cy="140" r="9" fill="${DK}"/></svg>`;
}
const digital = (h, m, s) => `<span class="dgt">${h}:${String(m).padStart(2, '0')}${s === undefined ? '' : `<small>${String(s).padStart(2, '0')}</small>`}</span>`;
const d2 = n => String(n).padStart(2, '0'), k24 = (h, m) => `Jam ${d2(h)}${d2(m)}`, k12 = (h, m) => h === 0 && !m ? '12:00 tengah malam' : h === 12 && !m ? '12:00 tengah hari' : `${h % 12 || 12}:${d2(m)} ${h < 12 ? 'a.m.' : 'p.m.'}`;
const orang = (s, w = '#3C8DDB') => gb(80, 100, `<circle cx="40" cy="26" r="21" fill="#E9B98A"/><path d="M19 24q2-22 21-22t21 22q-10-9-21-9t-21 9z" fill="#3A2A20"/><circle cx="33" cy="28" r="2.8" fill="#23304A"/><circle cx="47" cy="28" r="2.8" fill="#23304A"/><path d="M33 36q7 6 14 0" stroke="#23304A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 98q0-46 30-46t30 46z" fill="${w}"/>`, s);
/* ---------- waktu: v = minit dari 12 tengah malam pada hari rujukan (boleh negatif atau > 1 440) ---------- */
const jm = (j, m = 0) => j * 60 + m, dlm = v => ((v % 1440) + 1440) % 1440;
const J24 = v => k24(Math.floor(dlm(v) / 60), dlm(v) % 60), J12 = v => k12(Math.floor(dlm(v) / 60), dlm(v) % 60), jam = (v, z = 180, k) => muka(Math.floor(dlm(v) / 60), dlm(v) % 60, null, z, k);
/* ---------- bentuk lazim jam | minit ikut buku ----------
   a, b dalam minit. wkt = 1 jika jawapan ialah waktu (sifar di hadapan ditulis). bw = 1 jika b ialah waktu (Jam 0435). */
function kJam(a, op, b, wkt, bw) {
  const X = [84, 124, 190, 230], y0 = 142, y1 = y0 + 54, yj = y1 + 60, S = [], ah = Math.floor(a / 60), bh = Math.floor(b / 60); let am = a % 60, bm = b % 60;
  const t = (i, y, d, w = DK) => teks(X[i], y, d, 42, w), J = op === '+' ? a + b : a - b, D = d2(ah).split('').map(Number), lap = [0, 0];
  const T = teks(100, 38, 'jam', 28, '#4C5A75') + teks(210, 38, 'minit', 28, '#4C5A75') + grs(12, 52, 262, 52, DK, 3) + `<path d="M157 26V${yj + 14}" stroke="#1B7F99" stroke-width="3"/>` + d2(ah).split('').map((d, i) => t(i, y0, d)).join('') + d2(am).split('').map((d, i) => t(i + 2, y0, d)).join('') + (bw || bh > 9 ? d2(bh).split('').map((d, i) => t(i, y1, d)).join('') : t(1, y1, bh)) + d2(bm).split('').map((d, i) => t(i + 2, y1, d)).join('') + teks(34, y1, op === '+' ? '+' : '−', 42) + grs(12, y1 + 15, 262, y1 + 15);
  const cor = i => grs(X[i] - 13, y0 - 4 - lap[i] * 34, X[i] + 13, y0 - 26 - lap[i] * 34, '#E0303F', 3.5), tukar = (i, x) => { const s = cor(i) + teks(X[i], y0 - 42 - lap[i] * 30, x, 27, MR); D[i] = x; lap[i]++; return s; };
  if (op === '−') {
    if (am < bm) { let s = grs(X[2] - 14, y0 - 6, X[3] + 14, y0 - 22, '#E0303F', 3.5) + teks(210, y0 - 42, am + 60, 27, MR); if (D[1] === 0) { s += tukar(0, D[0] - 1) + tukar(1, 9); } else s += tukar(1, D[1] - 1); S.push({ s, n: 'Tukar 1 jam kepada 60 minit.' }); am += 60; }
    const m = d2(am - bm); S.push({ s: t(3, yj, m[1]), d: +m[1], n: `${am} − ${bm} = ${am - bm}` }, { s: t(2, yj, m[0]), d: +m[0] });
    const e = [Math.floor(bh / 10), bh % 10]; if (D[1] < e[1]) S.push({ s: tukar(0, D[0] - 1) + tukar(1, D[1] + 10), n: 'Kumpul semula.' });
  } else { const m = d2((am + bm) % 60); S.push({ s: t(3, yj, m[1]), d: +m[1] }, { s: t(2, yj, m[0]) + (am + bm > 59 ? teks(X[1], y0 - 42, 1, 27, MR) : ''), d: +m[0], n: am + bm > 59 ? `${am + bm} minit = 1 jam ${am + bm - 60} minit` : '' }); }
  const h = d2(Math.floor(J / 60)); S.push({ s: t(1, yj, h[1]), d: +h[1] }); if (+h[0] || wkt) S.push({ s: t(0, yj, h[0]), d: +h[0] });
  return { ...bungkus({ w: 274 }, yj + 22, T, S), hasil: J, semak: op === '+' ? 'Sebut waktunya bersama-sama!' : 'Semak: tambah semula.' };
}
/* ---------- garis masa bandar ----------
   T: [[jam, nama, waktu, bawah?]] ikut skala; L: [[dari, ke, teks]] kurungan merah; k = bilangan kurungan dipapar; tk = tanda setiap jam */
function garisB(T, L = [], k = 0, W = 1120, tk = 1) {
  const a = T[0][0], b = T.at(-1)[0], X = v => 100 + (v - a) / (b - a) * (W - 200), bw = T.some(t => t[3]), y = 92, h = bw ? 176 : L.length ? 168 : 112;
  return `<svg class="gb" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" role="img" aria-label="Garis masa">${grs(22, y, W - 22, y, '#1B7F99', 5)}<path d="M22 ${y - 10}L6 ${y}l16 10zM${W - 22} ${y - 10}l16 10-16 10z" fill="#1B7F99"/>${tk ? Array.from({ length: Math.round((b - a) / tk) + 1 }, (_, i) => grs(X(a + i * tk), y - 9, X(a + i * tk), y + 9, '#1B7F99', 3)).join('') : ''}${T.map(([v, n, w, d]) => grs(X(v), y - 15, X(v), y + 15, DK, 6) + teks(X(v), d ? 138 : 30, n, 26, '#6A2C9E') + teks(X(v), d ? 168 : 62, w, 26)).join('')}${L.slice(0, k).map(([p, q, t]) => { const x1 = X(p) + 3, x2 = X(q) - 3; return `<g class="muncul"><path d="M${x1} 112v6q0 12 12 12H${x2 - 12}q12 0 12-12v-6" fill="none" stroke="#E0303F" stroke-width="5"/>${teks((x1 + x2) / 2, 160, t, 28, '#C9202F')}</g>`; }).join('')}</svg>`;
}
/* ---------- jalur 24 zon masa ---------- t = waktu Greenwich (minit), K: [[bandar, GMT, aras 0|1, anjakan kotak]] */
const ZL = 48, zx = z => 14 + (z + 11) * ZL, gmt = z => 'GMT ' + (z > 0 ? '+' : z < 0 ? '−' : '') + Math.abs(z);
function jalur(t, K, o = {}) {
  const siang = z => { const v = dlm(t + z * 60); return v >= 360 && v < 1080; };
  return `<svg class="gb jlr" width="1180" height="${K.some(k => k[2]) ? 306 : 222}" viewBox="0 ${K.some(k => k[2]) ? 0 : 84} 1180 ${K.some(k => k[2]) ? 306 : 222}" role="group" aria-label="Jalur 24 zon masa">${Array.from({ length: 24 }, (_, i) => { const z = i - 11, s = siang(z); return `<g class="zk" data-z="${z}"${o.tekan ? ` role="button" tabindex="0" aria-label="${gmt(z)}"` : ''}><rect x="${zx(z)}" y="180" width="${ZL}" height="84" fill="${o.rata ? (i % 2 ? '#BFE9FF' : '#E3F5FF') : s ? '#FFE27A' : '#34427C'}" stroke="#fff" stroke-width="2"/>${o.rata ? '' : s ? `<circle cx="${zx(z) + 24}" cy="222" r="10" fill="#F0902A"/>` : `<path d="M${zx(z) + 28} 210a13 13 0 1 0 6 20 11 11 0 0 1-6-20z" fill="#FFF3B0"/>`}${teks(zx(z) + 24, 296, z > 0 ? '+' + z : z < 0 ? '−' + -z : 0, 23, z ? DK : '#C9202F')}</g>`; }).join('')}${K.map(([n, z, a = 0, dx = 0]) => { const x = zx(z) + 24, y = a ? 4 : 88, bx = Math.max(92, Math.min(1088, x + dx)); return `<path d="M${x} ${y + 60}V206" stroke="#E0303F" stroke-width="5"/><circle cx="${x}" cy="206" r="8" fill="#E0303F" stroke="#fff" stroke-width="3"/><rect x="${bx - 90}" y="${y}" width="180" height="${o.rata ? 70 : 72}" rx="14" fill="#fff" stroke="${DK}" stroke-width="3"/>${teks(bx, y + 29, n, n.length > 12 ? 23 : 25, '#6A2C9E')}${teks(bx, y + 60, o.rata ? gmt(z) : J12(t + z * 60), 26)}`; }).join('')}</svg>`;
}
/* ---------- aktiviti: tekan butang +/− ---------- */
const tolakTambah = (a, b) => `<div class="baris"><button type="button" class="kad tt" data-v="-60" style="background:#BFD9FF">${a}</button><button type="button" class="kad tt" data-v="60" style="background:#FFE27A">${b}</button></div>`;
const kota = (n, w, g) => `<div class="kpk" style="--w:${w};width:330px;padding:12px;gap:8px;font-size:32px"><b>${n}</b>${g}</div>`;
/* ==================== SLAID ==================== */
const A = {
/* 1 kenali zon masa */
zDoktor: { tj: 'Panggilan Video Tiga Negara', sp: '4.1.1', hlm: 141, c: 'Mereka berbual serentak. Lihat waktu mereka.', m() {
  const X = [['New Delhi', '#FFD98A', jm(17, 30), 'petang', '#F0902A'], ['Kuala Lumpur', '#C9F2C2', jm(20), 'malam', '#3FA84A'], ['Brisbane', '#D9C2F5', jm(22), 'malam', '#8E5BD0']];
  belajar([() => papar(`<div class="baris" style="align-items:stretch">${X.map(([n, w, v, s, k], i) => `<div class="dr" style="--w:${w}"><b>${n}</b>${orang(.8, k)}<div class="${i ? 'tutupL' : ''} wk" style="display:grid;justify-items:center;gap:8px">${jam(v, 170, k)}<span>${dlm(v) / 60 % 12 | 0}:${d2(v % 60)} ${s}</span></div></div>`).join('')}</div>`), () => { P.querySelectorAll('.wk')[1].classList.remove('tutupL'); cakap('Di Kuala Lumpur sudah malam.'); }, () => { P.querySelectorAll('.wk')[2].classList.remove('tutupL'); cakap('Di Brisbane lebih malam lagi!'); }, () => { P.querySelector('.baris').insertAdjacentHTML('afterend', ''); cakap('Waktu berbeza kerana zon masa berlainan.'); }]);
} },
zBumi: { tj: 'Mengapa Waktu Berbeza?', sp: '4.1.1', hlm: 141, c: 'Tekan Putar. Bila Kuala Lumpur siang?', m() {
  let u = 14; const K = [['Kuala Lumpur', 8, '#E0303F'], ['Greenwich', 0, '#1F7A3A'], ['Mexico City', -6, '#8E5BD0']], cx = 330, cy = 180, r = 118, w = papar('<div class="kr" style="gap:22px"><div class="bm"></div><div class="stt"></div></div>');
  const l = () => { const q = z => { const a = (z * 15 - (12 - u) * 15) * Math.PI / 180; return [cx + Math.cos(a), cy - Math.sin(a), Math.cos(a), Math.sin(a)]; };
    w.querySelector('.bm').innerHTML = `<svg class="gb" width="730" height="328" viewBox="0 0 800 360" role="img" aria-label="Bumi dan Matahari"><defs><linearGradient id="chy" x1="1" x2="0"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></linearGradient></defs><rect x="8" y="4" width="784" height="352" rx="26" fill="#1B2550"/><path d="M700 10 ${cx} ${cy - r}V${cy + r}L700 350z" fill="url(#chy)" opacity=".75"/><path d="M792 14q-190 166 0 332z" fill="#FF9A2B"/>${teks(745, 188, 'Matahari', 25)}<circle cx="${cx}" cy="${cy}" r="${r}" fill="#3FA7F5"/>${Array.from({ length: 12 }, (_, i) => { const [, , c, s] = q(i * 2); return `<path d="M${cx} ${cy}L${cx + c * r} ${cy - s * r}" stroke="#fff" stroke-width="2" opacity=".6"/>`; }).join('')}<path d="M${cx} ${cy - r}A${r} ${r} 0 0 0 ${cx} ${cy + r}z" fill="#0B1236" opacity=".62"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-width="4"/>${K.map(([n, z, k]) => { const [, , c, s] = q(z); return `<circle cx="${cx + c * r}" cy="${cy - s * r}" r="12" fill="${k}" stroke="#fff" stroke-width="4"/><g stroke="#1B2550" stroke-width="6" paint-order="stroke">${teks(cx + c * (r + 24), cy - s * (r + 28) + 9, n, 25, '#fff', c > .25 ? 'start' : c < -.25 ? 'end' : 'middle')}</g>`; }).join('')}</svg>`;
    w.querySelector('.stt').innerHTML = K.map(([n, z]) => { const h = dlm((u + z) * 60) / 60, s = h > 6 && h < 18; return `<span style="background:${s ? '#FFE27A' : '#34427C'};color:${s ? DK : '#fff'}">${n}<b>${s ? 'siang' : h === 6 || h === 18 ? (h === 6 ? 'subuh' : 'senja') : 'malam'}</b></span>`; }).join('') + nota22('Dilihat dari atas Kutub Utara'); }; l();
  papar('<button type="button" class="kad tt" id="ptr" style="background:#FFE27A">Putar Bumi</button>');
  let n = 0; $('#ptr').onclick = () => { u = (u + 3) % 24; l(); ton(440 + n * 50); if (++n === 3) siap('Kawasan terang siang. Kawasan gelap malam.'); else cakap(n < 3 ? 'Belum siang. Putar lagi!' : 'Bumi berputar. Siang dan malam bertukar.'); };
} },
zGreen: { tj: 'Mula dari Greenwich', sp: '4.1.1', hlm: 142, c: 'Zon masa dikira dari Greenwich, London.', m() {
  const K = [['Greenwich', 0], ['Kuching', 8, 0, -52], ['Tokyo', 9, 1], ['Mexico City', -6]], w = [], l = n => P.querySelector('.jl').innerHTML = jalur(0, K.slice(0, n), { rata: 1 });
  belajar([() => { papar('<div class="jl"></div>'); l(1); papar(H('GMT 0 ialah Waktu Min Greenwich')); }, () => { l(2); P.querySelector('.hasil').textContent = 'Kuching GMT +8: awal 8 jam dari Greenwich'; cakap('Kuching di sebelah timur. Tambah 8.'); }, () => { l(3); P.querySelector('.hasil').textContent = 'Tokyo GMT +9: awal 9 jam dari Greenwich'; cakap('Tokyo lebih ke timur lagi.'); }, () => { l(4); P.querySelector('.hasil').textContent = 'Mexico City GMT −6: lewat 6 jam dari Greenwich'; cakap('Mexico City di sebelah barat. Tolak 6.'); }, () => { P.querySelector('.hasil').classList.add('brtm'); P.querySelector('.hasil').innerHTML = 'Barat: lebih lewat &nbsp;&nbsp;←&nbsp;&nbsp; Greenwich &nbsp;&nbsp;→&nbsp;&nbsp; Timur: lebih awal'; cakap('Satu petak, satu jam. Ada 24 zon masa.'); }]);
} },
zGerak: { tj: 'Jalur Siang dan Malam', sp: '4.1.1', hlm: 143, c: 'Tekan butang. Semua waktu bergerak serentak.', m() {
  let t = jm(2, 12); const b = new Set(), w = papar('<div></div>'), l = () => w.innerHTML = jalur(t, [['Mexico City', -6], ['Greenwich', 0], ['Kuching', 8, 0, -52], ['Tokyo', 9, 1]]); l(); papar(tolakTambah('− 1 jam', '+ 1 jam'));
  let n = 0; klik('.tt', k => { t += +k.dataset.v; l(); ton(+k.dataset.v > 0 ? 600 : 420); if (++n === 4) siap('Waktu berubah, beza masanya tetap sama!'); else cakap(`Greenwich ${J12(t)}, Kuching ${J12(t + 480)}`); });
} },
zLetak: { tj: 'Letak Bandar di Zonnya', sp: '4.1.1', hlm: 142, c: 'Baca GMT. Tekan petak yang betul.', m() {
  const X = [['Kuala Lumpur', 8, 0, -52], ['Mekah', 3, 0, -20], ['Rio de Janeiro', -3], ['Mexico City', -6, 0, -44], ['Tokyo', 9, 1]], S = []; let n = 0; const w = papar('<div></div>'), t = papar('<div class="hasil"></div>');
  const l = () => { w.innerHTML = jalur(0, [['Greenwich', 0, 1], ...S], { rata: 1, tekan: 1 }); t.innerHTML = n < X.length ? `Di manakah ${X[n][0]}? &nbsp;<b style="color:#B0123F">${gmt(X[n][1])}</b>` : 'Kanan Greenwich: timur. Kiri Greenwich: barat.';
    w.querySelectorAll('.zk').forEach(e => { const g = () => { if (n >= X.length) return; if (+e.dataset.z !== X[n][1]) { e.classList.add('salah'); setTimeout(() => e.classList.remove('salah'), 600); return silap(X[n][1] > 0 ? 'Tambah: ke kanan Greenwich.' : 'Tolak: ke kiri Greenwich.'); } S.push(X[n]); n++; l(); if (n === X.length) siap(); else betul(); }; e.onclick = g; e.onkeydown = x => { if (x.key === 'Enter' || x.key === ' ') { x.preventDefault(); g(); } }; }); }; l();
} },
zAwal: { tj: 'Awal atau Lewat?', sp: '4.1.1', hlm: 142, c: 'Banding dengan waktu di Greenwich.', m() { asing([['Lewat (barat)', '#D9C2F5'], ['Awal (timur)', '#FFE27A']], [['Kuching, GMT +8', 1], ['Mexico City, GMT −6', 0], ['Tokyo, GMT +9', 1], ['Rio de Janeiro, GMT −3', 0], ['Mekah, GMT +3', 1]], () => { papar(H('Tanda + awal dari Greenwich. Tanda − lewat dari Greenwich.')); siap(); }); } },
zNegara: { tj: 'Berapa Zon Masa?', sp: '4.1.1', hlm: 145, c: 'Teka dahulu. Kemudian tekan negara.', m() {
  const X = [['Malaysia', 1, 'satu zon masa'], ['Indonesia', 3, 'tiga zon masa'], ['Australia', 3, 'tiga zon masa'], ['Rusia', 11, 'sebelas zon masa']], b = new Set();
  papar(`<div class="baris" style="gap:14px;align-items:stretch">${X.map(([n]) => `<button type="button" class="kad nga"><span>${n}</span><b style="font-size:70px;line-height:1">?</b><small></small></button>`).join('')}</div>`);
  klik('.nga', (k, i) => { if (b.has(i)) return; b.add(i); k.classList.add('ok'); k.querySelector('b').textContent = X[i][1]; k.querySelector('small').textContent = X[i][2]; ton(480 + i * 70); if (b.size === 4) { papar(H('China sangat luas, tetapi guna satu zon sahaja: GMT +8')); siap('Negara luas selalunya ada banyak zon.'); } });
} },
zKata: { tj: 'Lengkapkan Ayat', sp: '4.1.1', hlm: 154, c: 'Pilih kata untuk petak kuning.', m() {
  isiRuang(`<div class="lkh kt2">${['Perbezaan waktu berlaku kerana # masa berlainan', 'Waktu lebih # jika tempat itu di barat', 'Zon masa dunia bermula dari Meridian #', 'Beza waktu bagi setiap satu GMT ialah satu #'].map(t => `<span>${t.replace('#', '<span class="lb kos">?</span>')}</span>`).join('')}</div>`, ['jam', 'Greenwich', 'zon', 'lewat'], ['zon', 'lewat', 'Greenwich', 'jam'], () => siap('Baca semua ayat bersama-sama!'), ['Dunia ada 24...', 'Matahari sampai kemudian.', 'Tempat di London.', '60 minit.']);
} },
ingat1: { tj: 'Ingat!', sp: '4.1.1', hlm: 142, c: 'Salin dalam buku.', m() { ingat(['<span>Dunia ada <mark>24</mark> zon masa, bermula dari <mark>Greenwich</mark></span>', '<span>Ke <mark>timur</mark> waktu lebih awal</span>', '<span>Ke <mark>barat</mark> waktu lebih lewat</span>', '<span>Malaysia: <mark>GMT +8</mark></span>']); } },
/* 2 beza masa */
bIpoh: { tj: 'Ipoh, Aceh dan Tokyo', sp: '4.1.2', hlm: 144, c: 'Tolak waktu yang lewat daripada waktu awal.', m() {
  kira({ g: garisB([[15, 'Aceh', 'Jam 1507'], [16, 'Ipoh', 'Jam 1607'], [17, 'Tokyo', 'Jam 1707']], [], 0, 860), a: '', asing: 1, lbl: ['Ipoh dengan Tokyo', 'Aceh dengan Tokyo'], k: [kJam(jm(17, 7), '−', jm(16, 7), 0, 1), kJam(jm(17, 7), '−', jm(15, 7), 0, 1)], j: 'Beza 1 jam<br>dan 2 jam', c2: 'Tokyo di timur, jadi waktunya lebih awal.', maks: 270 });
} },
bMoscow: { tj: 'Satu Negara, Beza Masa', sp: '4.1.2', hlm: 145, c: 'Dua bandar di Rusia. Berapa bezanya?', m() {
  kira({ g: garisB([[0, 'Moscow', '4:35 a.m.'], [7, 'Vladivostok', '11:35 a.m.']], [[0, 7, 'beza masa?']], 1, 600), a: 'Vladivostok − Moscow', k: [kJam(jm(11, 35), '−', jm(4, 35), 0, 1)], j: 'Beza masa 7 jam', c2: 'Kira petak pada garis. Betulkah 7?' });
} },
bDarwin: { tj: 'Melepasi Tengah Malam', sp: '4.1.2', hlm: 145, c: 'Alor Setar Khamis. Darwin sudah Jumaat!', m() {
  const T = [[23 + 10 / 60, 'Alor Setar', 'Jam 2310'], [24 + 10 / 60, '', 'Jam 0010'], [24 + 40 / 60, 'Darwin', 'Jam 0040']], L = [[T[0][0], T[1][0], '1 jam'], [T[1][0], T[2][0], '30 minit']], l = k => P.querySelector('.gm').innerHTML = garisB(T, L, k, 960, 0);
  belajar([() => { papar(`<div class="baris" style="gap:40px">${kota('Alor Setar', '#C9F2C2', `<span class="dgt">23:10</span><small>Khamis, 23 Jun</small>`)}${kota('Darwin', '#FFD98A', `<span class="dgt">00:40</span><small>Jumaat, 24 Jun</small>`)}</div>`); papar('<div class="gm"></div>'); l(0); }, () => { l(1); cakap('Jam 2310 tambah 1 jam ialah Jam 0010.'); }, () => { l(2); cakap('Tambah lagi 30 minit.'); }, () => { P.querySelector('.baris').insertAdjacentHTML('beforeend', H('Beza masa<br>1 jam 30 minit')); cakap('Hari bertukar selepas tengah malam.'); }]);
} },
bLangkah: { tj: 'Kira Lompatan', sp: '4.1.2', hlm: 143, c: 'Lompat ke timur sampai bandar kedua.', m() {
  const Q = [['Kuching', 8, 'Tokyo', 9], ['Greenwich', 0, 'Mekah', 3], ['Mexico City', -6, 'Greenwich', 0]], S = []; let q = 0, z = 8, k = false; const ini = kini, w = papar('<div></div>'), t = papar('<div class="baris"></div>'); papar('<button type="button" class="kad tt" id="lpt" style="background:#FFE27A">Lompat 1 jam →</button>');
  const l = () => { const [a, x, b, y] = Q[q]; w.innerHTML = jalur(0, [[a, x, 0, [-60, -26, 0][q]], [b, y, 0, [80, 26, 0][q]]], { rata: 1 }).replace('</svg>', Array.from({ length: z - x }, (_, i) => `<path d="M${zx(x + i) + 24} 238q24-34 48 0" fill="none" stroke="#8E5BD0" stroke-width="6"/>`).join('') + `<circle cx="${zx(z) + 24}" cy="240" r="13" fill="#8E5BD0" stroke="#fff" stroke-width="4"/></svg>`); t.innerHTML = [...S, k ? '' : `<span class="hrg" style="font-size:30px">${a} ke ${b}: ${z - x} jam</span>`].join(''); }; l();
  $('#lpt').onclick = () => { if (k) return; z++; const [a, x, b, y] = Q[q]; ton(440 + (z - x) * 50); l(); if (z < y) return cakap(`${z - x} jam. Belum sampai.`); k = true; S.push(`<span class="hrg muncul" style="background:#C9F2C2">${a}, ${b}: ${y - x} jam</span>`); if (++q === Q.length) { t.innerHTML = S.join(''); $('#lpt').outerHTML = H('Mexico City dengan Kuching: 6 + 8 = 14 jam'); return siap(); } betul(`Sampai! Beza ${y - x} jam.`); setTimeout(() => { if (kini !== ini) return; z = Q[q][1]; k = false; l(); cakap(`Sekarang ${Q[q][0]} ke ${Q[q][2]}.`); }, 1800); };
} },
bUji: { tj: 'Baca Garis Masa', sp: '4.1.2', hlm: 153, c: 'Satu petak satu jam. Kira bezanya.', m() {
  const X = ['Rio de Janeiro<br>Greenwich', 'Madrid<br>Labuan', 'Labuan<br>Gold Coast', 'Greenwich<br>Mekah', 'Mekah<br>Gold Coast'], j = ['3 jam', '7 jam', '2 jam', '3 jam', '7 jam'];
  papar(garisB([[-3, 'Rio de Janeiro', '11:30 a.m.'], [0, 'Greenwich', '2:30 p.m.', 1], [1, 'Madrid', '3:30 p.m.'], [3, 'Mekah', '5:30 p.m.', 1], [8, 'Labuan', '10:30 p.m.'], [10, 'Gold Coast', '12:30 a.m.', 1]], [], 0, 1200));
  isiRuang(`<div class="uji">${X.map(x => `<div>${x}<span class="lb kos">?</span></div>`).join('')}</div>`, ['7 jam', '3 jam', '2 jam', '7 jam', '3 jam'], j, () => siap('Gold Coast sudah masuk hari esok!'), X.map(() => 'Kira petak di antara dua bandar.'));
} },
bCuba: { tj: 'Cuba Ini', sp: '4.1.2', hlm: 147, c: 'Banding dua jam. Kemudian pilih.', m() {
  const d = (a, v, x, b, u, y) => `<div class="baris" style="gap:20px">${kota(a, '#C9F2C2', jam(v, 170, '#3FA84A') + `<small>${x}</small>`)}${kota(b, '#FFD98A', jam(u, 170, '#F0902A') + `<small>${y}</small>`)}</div>`;
  soalSisi(d('Kota Kinabalu', jm(9, 55), 'Jam 0955', 'Wellington', jm(13, 55), 'Jam 1355'), [['Berapa beza masanya?', '4 jam', ['3 jam', '4 jam', '5 jam'], '1355 − 0955'], ['Berapa beza masanya?', '1 jam', ['1 jam', '2 jam', '9 jam'], '9:35 − 8:35', d('Kuala Lumpur', jm(8, 35), '8:35 a.m.', 'Ambon', jm(9, 35), '9:35 a.m.')], ['Berapa beza masanya?', '6 jam', ['5 jam', '6 jam', '7 jam'], '1915 − 1315', d('Paris', jm(13, 15), 'Jam 1315, Jun', 'Kuantan', jm(19, 15), 'Jam 1915, Jun')], ['Berapa beza masanya?', '15 jam', ['9 jam', '13 jam', '15 jam'], 'Hingga tengah malam 9 jam 40 minit. Tambah lagi.', d('Los Angeles', jm(14, 20), 'Khamis, Jam 1420', 'Kota Bharu', jm(5, 20), 'Jumaat, Jam 0520')]]);
} },
bTulis: { tj: 'Cuba Ini', sp: '4.1.2', hlm: 153, c: 'Tolak minit dahulu, kemudian jam.', m() {
  const q = (a, x, b, y, w = '') => `<div class="lkh"><span>${a}: ${x}</span><span>${b}: ${y}</span></div><div style="font-size:30px;margin-top:8px">${w}</div>`;
  tulis([{ a: q('Lahad Datu', '3:23 p.m.', 'Madinah', '10:23 a.m.', '3:23 p.m. = Jam 1523'), k: kJam(jm(15, 23), '−', jm(10, 23), 0, 1), j: 'Beza masa 5 jam' }, { a: q('Yangon', 'Jam 1415', 'Amman', 'Jam 1045'), k: kJam(jm(14, 15), '−', jm(10, 45), 0, 1), j: 'Beza masa 3 jam 30 minit', c: '15 minit tidak cukup. Tukar 1 jam.' }]);
} },
ingat2: { tj: 'Ingat!', sp: '4.1.2', hlm: 144, c: 'Salin dalam buku.', m() { ingat(['<span>Beza masa = waktu awal <mark>−</mark> waktu lewat</span>', '<span>Contoh: Tokyo 1707 − Ipoh 1607 = <mark>1 jam</mark></span>', '<span>Lepas tengah malam, guna <mark>garis masa</mark></span>', '<span>1 GMT = <mark>1 jam</mark></span>']); } },
/* 3 cari waktu di bandar lain */
wPeraturan: { tj: 'Tambah atau Tolak?', sp: '4.1.2', hlm: 146, c: 'Kuala Lumpur Jam 1200. Cari waktu di sana.', m() {
  const k = (n, w, o, j) => `<div class="kpk muncul" style="--w:${w};width:380px"><span>${n}</span>${jam(j, 170)}<b style="font-size:32px;color:#B0123F">${o}</b><span>${J24(j)}</span></div>`;
  belajar([() => papar(`<div class="baris dd" style="align-items:stretch;gap:20px">${k('Kuala Lumpur', '#C9F2C2', 'waktu kita', jm(12))}</div>`), () => { P.querySelector('.dd').insertAdjacentHTML('beforeend', k('Osaka', '#FFE27A', 'awal 1 jam: + 1', jm(13))); cakap('Awal: jamnya di hadapan. Tambah.'); }, () => { P.querySelector('.dd').insertAdjacentHTML('afterbegin', k('Riyadh', '#D9C2F5', 'lewat 5 jam: − 5', jm(7))); cakap('Lewat: jamnya di belakang. Tolak.'); }]);
} },
wRiyadh: { tj: 'Waktu di Riyadh', sp: '4.1.2', hlm: 146, c: 'Kuala Lumpur awal 5 jam dari Riyadh.', m() {
  kira({ g: `<div class="baris">${jam(jm(22), 165, '#3FA84A')}<span class="hrg">Kuala Lumpur<br>10:00 p.m.</span></div>`, a: '10:00 p.m. = Jam 2200', t: [brs('Riyadh lewat, jadi tolak 5 jam')], k: [kJam(jm(22), '−', jm(5), 1)], j: 'Jam 1700 atau 5:00 p.m.', c2: 'Semak: 1700 + 5 jam = 2200' });
} },
wAsing: { tj: 'Tambah atau Tolak?', sp: '4.1.2', hlm: 146, c: 'Kita tahu waktu Malaysia. Cari waktu sana.', m() { asing([['Tolak', '#D9C2F5'], ['Tambah', '#FFE27A']], [['Osaka awal 1 jam', 1], ['Riyadh lewat 5 jam', 0], ['Brisbane awal 2 jam', 1], ['Jakarta lewat 1 jam', 0], ['Malaysia mendahului Istanbul 5 jam', 0], ['Wellington mendahului Malaysia 4 jam', 1]], () => { papar(H('Mendahului bermaksud waktunya lebih awal')); siap(); }); } },
wJam: { tj: 'Jam Dunia Kami', sp: '4.1.2', hlm: 152, c: 'Putar jam. Kemudian tekan Semak.', m() {
  const X = [['Osaka', 'awal 1 jam', 60], ['Riyadh', 'lewat 5 jam', -300], ['Brisbane', 'awal 2 jam', 120], ['London (Jun)', 'lewat 7 jam', -420]], S = []; let q = 0, v = jm(9), k = false; const ini = kini, w = papar('<div class="baris jdk" style="gap:22px;align-items:stretch"></div>'), t = papar('<div class="baris" style="min-height:46px;margin:-8px 0"></div>');
  papar(`<div class="baris"><button type="button" class="kad tt pj" data-v="-60">− 1 jam</button><button type="button" class="kad tt pj" data-v="60">+ 1 jam</button><button type="button" class="kad tt" id="smk" style="background:#FFE27A">Semak</button></div>`);
  const l = () => { const x = X[Math.min(q, 3)]; w.innerHTML = kota('Kuala Lumpur', '#C9F2C2', jam(jm(9), 161, '#3FA84A') + '<small>Jam 0900</small>') + kota(x[0], '#FFD98A', jam(v, 161, '#F0902A') + `<small>${J24(v)}</small>`) + `<div class="kpk" style="--w:#fff;width:270px;justify-content:center"><span style="color:#B0123F">${x[1]}</span><small>dari Kuala Lumpur</small></div>`; }; l();
  klik('.pj', b => { if (k) return; v += +b.dataset.v; l(); ton(+b.dataset.v > 0 ? 600 : 420); });
  $('#smk').onclick = () => { if (k) return; if (v !== jm(9) + X[q][2]) { goyang($('#smk')); return silap(X[q][2] > 0 ? 'Awal: tambah jam.' : 'Lewat: tolak jam.'); } k = true; S.push(`<span class="hrg muncul" style="background:#C9F2C2">${X[q][0]} ${J24(v)}</span>`); t.innerHTML = S.join(''); if (++q === X.length) return siap('Lima jam, satu masa yang sama!'); betul(); setTimeout(() => { if (kini === ini) { k = false; v = jm(9); l(); cakap(`Sekarang ${X[q][0]}.`); } }, 1500); };
} },
wPQ: { tj: 'Bandar P dan Bandar Q', sp: '4.1.2', hlm: 146, c: 'Kira waktu P dan Q. Tekan petak.', m() {
  bukaJad(`<div class="baris" style="gap:14px"><div class="kpk" style="--w:#F5C2DC;width:260px"><b>Bandar Q</b>${bk('Jam 1210')}</div><div class="ptj"><span>lewat 3 jam</span>${AP.replace('class="apn"', 'style="width:120px;rotate:180deg"')}</div><div class="kpk" style="--w:#BFD9FF;width:260px"><b>Bandar A</b><span>Jam 1510</span></div><div class="ptj"><span>awal 2 jam</span>${AP.replace('class="apn"', 'style="width:120px"')}</div><div class="kpk" style="--w:#FFE27A;width:260px"><b>Bandar P</b>${bk('Jam 1710')}</div></div><div class="hrg" style="font-size:34px;margin-top:26px;display:inline-block">Beza masa P dengan Q: ${bk('5 jam')}</div>`, ['1510 − 3 jam', '1510 + 2 jam', '3 jam + 2 jam'], () => siap('Semak: 1710 − 1210 = 5 jam'));
} },
wDublin: { tj: 'Undur ke Pagi', sp: '4.1.2', hlm: 146, c: 'Tawau awal 7 jam dari Dublin pada Jun.', m() {
  langkah({ g: `<div class="baris">${brg(jam(jm(13, 45), 170, '#3FA84A'), 'Tawau 1:45 p.m.')}${brg(`<div class="jd1 tutupL">${jam(jm(6, 45), 170, '#8E5BD0')}</div>`, 'Dublin')}</div>`, L: [['1:45 p.m.', '= Jam 1345'], ['Waktu Dublin', '= Jam 1345 − 7 jam', 'Dublin lewat, jadi tolak.'], ['', '= Jam 0645', '13 − 7 = 6. Minit tidak berubah.'], ['', '= pukul 6:45 a.m.']], sama: 1, j: 'Dublin 6:45 a.m.', c2: 'Semak: 0645 + 7 jam = 1345', z: 34 });
  const L = maju; let n = 0; maju = () => { const r = L(); if (r && ++n >= 2) P.querySelector('.jd1').classList.remove('tutupL'); return r; };
} },
wSetengah: { tj: 'Lewat 1.5 Jam', sp: '4.1.2', hlm: 153, c: 'Seremban awal 1.5 jam dari bandar P.', m() {
  kira({ g: `<div class="baris">${jam(jm(9, 24), 165, '#3FA84A')}<span class="hrg">Seremban<br>9:24 a.m.</span></div>`, a: '1.5 jam = 1 jam 30 minit', t: [brs('24 minit tidak cukup. Tukar 1 jam.')], k: [kJam(jm(9, 24), '−', jm(1, 30), 1)], j: 'Bandar P: Jam 0754', c2: 'Jam 0754 ialah pukul 7:54 a.m.' });
} },
wCuba: { tj: 'Cuba Ini', sp: '4.1.2', hlm: 147, c: 'Awal tambah, lewat tolak.', m() {
  const d = (a, v, x, t) => kota(a, '#C9F2C2', jam(v, 230, '#3FA84A') + `<small>${x}</small>`).replace('width:330px', 'width:420px') + `<div class="hrg" style="font-size:27px;margin-top:10px;text-align:center">${t}</div>`;
  soalSisi(d('Vientiane, Laos', jm(16, 50), '4:50 p.m.', 'Liverpool lewat 6 jam (Jun)'), [['Waktu di Liverpool?', '10:50 a.m.', ['10:50 a.m.', '10:50 p.m.', '11:50 a.m.'], 'Jam 1650 − 6 jam'], ['Waktu di Buenos Aires?', 'Jam 0850', ['Jam 0650', 'Jam 0850', 'Jam 0950'], '19 − 11', d('Arau, Perlis', jm(19, 50), 'Jam 1950', 'Buenos Aires lewat 11 jam')], ['Waktu di Istanbul?', '7:30 a.m.', ['5:30 p.m.', '6:30 a.m.', '7:30 a.m.'], 'Jam 1230 − 5 jam', d('Kuala Lumpur', jm(12, 30), '12:30 p.m.', 'Istanbul lewat 5 jam')], ['Waktu di Malaysia?', 'Jam 2300', ['Jam 1100', 'Jam 2100', 'Jam 2300'], 'Malaysia awal, jadi tambah 6 jam.', d('Johannesburg', jm(17), 'Jam 1700', 'Johannesburg lewat 6 jam')]]);
} },
ingat3: { tj: 'Ingat!', sp: '4.1.2', hlm: 146, c: 'Salin dalam buku.', m() { ingat(['<span>Tempat lebih <mark>awal</mark> tambah beza masa</span>', '<span>Tempat lebih <mark>lewat</mark> tolak beza masa</span>', '<span><mark>Mendahului</mark> bermaksud lebih awal</span>', '<span>1.5 jam = <mark>1 jam 30 minit</mark></span>']); } },
/* 4 selesaikan masalah */
mIkhwan: { tj: 'Beza Masa dalam Minit', sp: '4.2.1', hlm: 148, c: 'Kelas dalam talian Melaka dan Amman (Jun).', m() {
  kira({ g: garisB([[10.75, 'Amman', 'Jam 1045'], [15.75, 'Melaka', 'Jam 1545']], [[10.75, 15.75, '5 jam × 60 minit']], 1, 620), a: S2('Jam 1545 − Jam 1045'), t: [S2(`5 jam = 5 × 60 minit = ${KT} minit`)], k: [kJam(jm(15, 45), '−', jm(10, 45), 0, 1)], j: 'Beza masa 300 minit', c2: 'Semak: 300 ÷ 60 = 5 jam' });
  P.querySelector('.kk').style.maxWidth = '720px';
} },
mJohari: { tj: 'Pesanan dari London', sp: '4.2.1', hlm: 149, c: 'Putrajaya awal 7 jam (Jun). Tambah satu demi satu.', m() {
  const m0 = jm(23, 15); let n = 0; const tk = v => v >= 1440 ? '11 Jun' : '10 Jun', w = papar('<div class="baris" style="gap:40px"></div>'), t = papar('<div class="lmp"></div>');
  const l = () => w.innerHTML = kota('London', '#BFD9FF', jam(m0, 160, '#3C8DDB') + '<small>11:15 p.m., 10 Jun</small>') + `<div style="display:grid;gap:14px;justify-items:center;width:240px"><b style="font-size:46px">+ ${n} jam</b>${AP}${n < 7 ? '<button type="button" class="kad tt" id="lpt" style="background:#FFE27A">+ 1 jam</button>' : ''}</div>` + kota('Putrajaya', '#C9F2C2', jam(m0 + n * 60, 160, '#3FA84A') + `<small>${n ? `${J12(m0 + n * 60)}, ${tk(m0 + n * 60)}` : '?'}</small>`), pasang = () => { const b = $('#lpt'); if (b) b.onclick = tekan; }, tekan = () => { if (n >= 7) return; n++; l(); pasang(); const v = m0 + n * 60; t.insertAdjacentHTML('beforeend', `<span class="muncul"${n === 7 ? ' style="background:#C9F2C2"' : ''}>${J12(v)}<small>${tk(v)}</small></span>`); ton(420 + n * 50); if (n === 7) { siap('Pukul 6:15 a.m., 11 Jun. Hari sudah bertukar!'); } else cakap(n === 1 ? 'Lepas tengah malam. Tarikh bertukar!' : `${7 - n} jam lagi.`); };
  l(); pasang();
} },
mBola: { tj: 'Tonton Bola Serentak', sp: '4.2.1', hlm: 150, c: 'Kuala Lumpur Jam 2045. Waktu di tempat lain?', m() {
  bukaJad(`<table class="jd" style="border-spacing:7px"><tr>${['Bandar', 'Berbanding Kuala Lumpur', 'Waktu perlawanan'].map(x => `<th style="font-size:29px">${x}</th>`).join('')}</tr>${[['Perth', 'zon masa sama', 'Jam 2045'], ['Jakarta', 'lewat 1 jam', 'Jam 1945'], ['Osaka', 'awal 1 jam', 'Jam 2145'], ['Naypyidaw', 'lewat 1.5 jam', 'Jam 1915']].map(r => `<tr><td style="font-size:32px;padding:4px 16px">${r[0]}</td><td style="font-size:32px;min-width:420px;padding:4px 16px">${r[1]}</td><td class="jm" style="min-width:260px;padding:4px">${bk(r[2])}</td></tr>`).join('')}</table>`, ['Zon sama, waktu sama.', '2045 − 1 jam', '2045 + 1 jam', '2045 − 1 jam 30 minit'], () => { papar(H('Osaka Jam 1945? Tidak benar. Osaka Jam 2145.')); siap(); });
} },
mNaypyidaw: { tj: 'Tolak 1 Jam 30 Minit', sp: '4.2.1', hlm: 151, c: 'Naypyidaw lewat 1.5 jam dari Kuala Lumpur.', m() { kira({ g: `<div class="baris">${jam(jm(20, 45), 165, '#3FA84A')}<span class="hrg">Kuala Lumpur<br>Jam 2045</span></div>`, a: '1.5 jam = 1 jam 30 minit', t: [S2(`Jam 2045 − 1 jam 30 minit = ${KT}`)], k: [kJam(jm(20, 45), '−', jm(1, 30), 1)], j: 'Naypyidaw Jam 1915', c2: 'Semak: 1915 + 1 jam 30 minit = 2045' }); } },
mBeza: { tj: 'Naypyidaw dengan Osaka', sp: '4.2.1', hlm: 151, c: 'Satu lewat, satu awal. Berapa bezanya?', m() {
  const T = [[0, 'Naypyidaw', 'Jam 1915'], [1.5, 'Kuala Lumpur', 'Jam 2045'], [2.5, 'Osaka', 'Jam 2145']], L = [[0, 1.5, '1.5 jam'], [1.5, 2.5, '1 jam']], l = k => P.querySelector('.gm').innerHTML = garisB(T, L, k, 1000, .5), b = t => P.querySelector('.kj').insertAdjacentHTML('beforeend', `<div class="muncul">${t}</div>`);
  belajar([() => { papar('<div class="gm"></div>'); l(0); papar('<div class="pk kj" style="font-size:34px;font-weight:900;display:grid;gap:8px;text-align:left;padding:14px 34px"><div>Beza masa = ?</div></div>'); }, () => { l(1); cakap('Naypyidaw lewat 1.5 jam.'); }, () => { l(2); P.querySelector('.kj').innerHTML = ''; b('1.5 jam + 1 jam = 2.5 jam'); cakap('Osaka awal 1 jam. Tambah.'); }, () => { b('0.5 jam = 0.5 × 60 minit = 30 minit'); cakap('Tukar 0.5 jam kepada minit.'); }, () => { papar(H('Beza masa 2 jam 30 minit')); cakap('Semak: 2145 − 1915 = 2 jam 30 minit'); }]);
} },
mSidang: { tj: 'Persidangan Antarabangsa', sp: '4.2.1', hlm: 153, c: 'Mula Jam 0930 di Putrajaya, bulan Jun.', m() {
  kira({ g: '', a: S2('London lewat 7 jam. Siaran tertunda 40 minit.'), lbl: ['Waktu London', 'Tambah 40 minit'], k: [kJam(jm(9, 30), '−', jm(7), 1), kJam(jm(2, 30), '+', jm(0, 40), 1)], j: 'Jam 0310<br>atau 3:10 a.m.', c2: '30 minit + 40 minit = 1 jam 10 minit' });
} },
mCuba: { tj: 'Cuba Ini', sp: '4.2.1', hlm: 152, c: 'Bayangkan garis masa. Kemudian pilih.', m() {
  const d = (n, x, y) => `<div class="kk" style="width:500px">${n}<div class="lkh"><span>${x}</span><span style="background:#FFE27A">${y}</span></div></div>`, fl = d(jam(jm(22, 30), 230), 'Kuala Lumpur 10:30 p.m., 5 Jun', 'Florida lewat 12 jam (Jun)');
  soalSisi(fl, [['Waktu di Florida?', '10:30 a.m., 5 Jun', ['10:30 a.m., 4 Jun', '10:30 a.m., 5 Jun', '10:30 p.m., 4 Jun'], 'Jam 2230 − 12 jam'], ['Florida Jam 0900. Waktu di Kuala Lumpur?', 'Jam 2100', ['Jam 0900', 'Jam 1900', 'Jam 2100'], 'Kuala Lumpur awal 12 jam.', d(jam(jm(9), 230), 'Florida Jam 0900', 'Kuala Lumpur awal 12 jam')], ['Panggilan bermula. Waktu di Dungun?', 'Jam 1835', ['Jam 0435', 'Jam 1735', 'Jam 1835'], '1135 + 7 jam', d(jam(jm(11, 35), 230), 'Bern Jam 1135 (Januari)', 'Dungun awal 7 jam')], ['Berbual 25 minit. Waktu tamat di Bern?', 'Jam 1200', ['Jam 1155', 'Jam 1200', 'Jam 1900'], '35 + 25 = 60 minit', d(jam(jm(11, 35), 230), 'Bern Jam 1135', 'Tempoh 25 minit')]]);
} },
ingat4: { tj: 'Ingat!', sp: '4.2.1', hlm: 148, c: 'Salin dalam buku.', m() { ingat(['<span>Tulis waktu dalam <mark>sistem 24 jam</mark></span>', '<span>Kenal pasti bandar <mark>awal</mark> atau <mark>lewat</mark></span>', '<span>Lukis <mark>garis masa</mark> jika hari bertukar</span>', '<span>Semak dengan operasi <mark>songsang</mark></span>']); } }
};
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Kenali Zon Masa', w: '#8FD8F7', i: 'GMT', s: ['zDoktor', 'zBumi', 'zGreen', 'zGerak', 'zLetak', 'zAwal', 'zNegara', 'zKata', 'ingat1'] },
  { nama: 'Beza Masa', w: '#FFC9A8', i: jam(jm(10, 10), 74), s: ['bIpoh', 'bMoscow', 'bDarwin', 'bLangkah', 'bUji', 'bCuba', 'bTulis', 'ingat2'] },
  { nama: 'Cari Waktu di Bandar Lain', w: '#A8E6CF', i: '+ −', s: ['wPeraturan', 'wRiyadh', 'wAsing', 'wJam', 'wPQ', 'wDublin', 'wSetengah', 'wCuba', 'ingat3'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['mIkhwan', 'mJohari', 'mBola', 'mNaypyidaw', 'mBeza', 'mSidang', 'mCuba', 'ingat4'] }
];
mulaNota();
