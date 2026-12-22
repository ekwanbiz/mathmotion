'use strict';
/* Tahun 2 · Bab 3: Pecahan dan Perpuluhan. Buku teks Jilid 2 hlm 1–18.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 2 · Bab 3', tajuk: 'Pecahan dan Perpuluhan' };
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
/* ==================== PECAHAN BERTINGKAT (dari t3-pecahan) ==================== */
const PER = ['', '', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh'];
const namaPc = (a, b) => `${SAT[a]} per${PER[b]}`, namaPp = d => `sifar perpuluhan ${SAT[d]}`;
const pc = (a, b) => `<span class="pc" ${PER[b] ? `role="img" aria-label="${namaPc(+a, b)}"` : ''}><i>${a}</i><i>${b}</i></span>`;
const pr = t => String(t).replace(/(?<![\w<"'/])(\d+)\/(\d+)/g, (_, a, b) => pc(a, b));
const LBS = '<b class="lbs">lebih besar</b> daripada', LKC = '<b class="lkc">lebih kecil</b> daripada';
/* ==================== RAJAH ====================
   bhg(jenis, n) → [[titik poligon], ...] semua bahagian sama besar; bulatan dan bunga ialah laluan sedia. */
const pol = (a, r, c = 100) => [c + r * Math.sin(a), c - r * Math.cos(a)], tp = p => 'M' + p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L') + 'z', TAU = 2 * Math.PI;
function bhg(j, n) {
  const A = (f, m = n) => Array.from({ length: m }, (_, i) => f(i));
  if (j === 'bulat') return A(i => { const [x, y] = pol(i / n * TAU, 94), [u, v] = pol((i + 1) / n * TAU, 94); return `M100 100L${x.toFixed(1)} ${y.toFixed(1)}A94 94 0 0 1 ${u.toFixed(1)} ${v.toFixed(1)}z`; });
  if (j === 'poli') return A(i => tp([[100, 100], pol(i / n * TAU, 94), pol((i + 1) / n * TAU, 94)]));
  if (j === 'lima10') { const V = k => k % 2 ? pol(k / 10 * TAU, 94 * Math.cos(Math.PI / 5)) : pol(k / 10 * TAU, 94); return A(i => tp([[100, 100], V(i), V(i + 1)])); }
  if (j === 'bunga') return A(i => { const m = (i + .5) / n * TAU, h = TAU / n / 2, R = 93 / (Math.cos(h) + Math.sin(h) * .72), [a, b] = pol(m - h, R), [c, d] = pol(m + h, R), r = R * Math.sin(h) * 1.05; return `M100 100L${a.toFixed(1)} ${b.toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${c.toFixed(1)} ${d.toFixed(1)}z`; });
  if (j === 'bintang') return A(i => { const m = i / n * TAU, h = TAU / n / 2, k = 50 / Math.cos(h); return tp([[100, 100], pol(m - h, k), pol(m, 96), pol(m + h, k)]); });
  if (j === 'hati') return ['M100 188Q8 118 12 66 18 14 62 14 92 16 100 46z', 'M100 188Q192 118 188 66 182 14 138 14 108 16 100 46z'];
  if (j === 'tiga4' || j === 'tiga9') { const m = j === 'tiga4' ? 2 : 3, s = 188 / m, t = 170 / m, o = []; for (let r = 0; r < m; r++) for (let k = 0; k < 2 * r + 1; k++) { const x = 100 - r * s / 2 + Math.floor(k / 2) * s, y = 14 + r * t; o.push(k % 2 ? tp([[x, y], [x + s, y], [x + s / 2, y + t]]) : tp([[x, y], [x + s / 2, y + t], [x - s / 2, y + t]])); } return o; }
  if (j === 'condong') return A(i => { const c = i % 3, r = Math.floor(i / 3), x = 46 + c * 52 - r * 20, y = 40 + r * 60; return tp([[x, y], [x + 52, y], [x + 32, y + 60], [x - 20, y + 60]]); });
  if (j === 'belah') return [[50, 62], [150, 62], [100, 100], [50, 138], [150, 138]].map(([x, y]) => tp([[x - 50, y], [x, y - 38], [x + 50, y], [x, y + 38]]));
  if (j === 'trap') { const w = 31, H1 = 30, H2 = 170, x = k => 7 + k * w; return [[[0, H2], [1, H1], [1, H2]], [[1, H1], [1, H2], [2, H2]], [[1, H1], [2, H1], [2, H2]], [[2, H1], [3, H1], [2, H2]], [[3, H1], [2, H2], [3, H2]], [[3, H1], [3, H2], [4, H2]], [[3, H1], [4, H1], [4, H2]], [[4, H1], [5, H1], [4, H2]], [[5, H1], [4, H2], [5, H2]], [[5, H1], [5, H2], [6, H2]]].map(p => tp(p.map(([k, y]) => [x(k), y]))); }
  if (j === 'jam') { const o = []; for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) { const y1 = r ? 100 : 14, y2 = r ? 186 : 100, up = (k + r) % 2, x = 4 + k * 32; o.push(tp(up ? [[x, y2], [x + 64, y2], [x + 32, y1]] : [[x, y1], [x + 64, y1], [x + 32, y2]])); } return o; }
  if (j === 'baris') return A(i => `M12 ${12 + i * 176 / n}H188V${12 + (i + 1) * 176 / n}H12z`);
  if (j === 'petak') return A(i => { const c = i % (n / 2), r = Math.floor(i / (n / 2)), w = 192 / (n / 2); return `M${4 + c * w} ${40 + r * 60}h${w}v60h${-w}z`; });
  if (j === 'capbulat') { const Y = [6, 58, 88, 114, 142, 194], X = y => Math.sqrt(94 ** 2 - (y - 100) ** 2); return Array.from({ length: 10 }, (_, i) => { const r = Math.floor(i / 2), s = i % 2 ? 1 : -1, a = X(Y[r]) || 0, b = X(Y[r + 1]) || 0; return `M100 ${Y[r]}L${100 + s * a} ${Y[r]}A94 94 0 0 ${s > 0 ? 1 : 0} ${100 + s * b} ${Y[r + 1]}L100 ${Y[r + 1]}z`; }); }
}
/* rajah({ j jenis, n, k: bilangan atau senarai bahagian berwarna, w warna, z saiz, l warna lain, tekan }) */
function rajah({ j = 'bulat', n, k = 0, w = '#E0303F', z = 240, l = '#fff', tk = 0, c = '' }) {
  const on = i => Array.isArray(k) ? k.includes(i) : i < k;
  return `<svg class="gb rj" width="${z}" height="${z}" viewBox="0 0 200 200" role="${tk ? 'group' : 'img'}" aria-label="Rajah ${n} bahagian sama besar">${bhg(j, n).map((d, i) => `<path class="bh" data-i="${i}" d="${d}" fill="${on(i) ? w : l}" stroke="${DK}" stroke-width="3.5" stroke-linejoin="round" ${tk ? `${BTG} aria-label="Bahagian ${i + 1}"` : ''}/>`).join('')}${c}</svg>`;
}
// jalur kertas: semua jalur sama panjang supaya boleh dibanding
const jalur = (n, k, w, o = {}) => { const L = o.L || 760, h = o.h || 76, s = (L - 8) / n; return `<svg class="gb jl" width="${L}" height="${h}" viewBox="0 0 ${L} ${h}" role="${o.tk ? 'group' : 'img'}" aria-label="Jalur ${n} bahagian, ${k} berwarna">${Array.from({ length: n }, (_, i) => `<path class="bh" data-i="${i}" d="M${4 + i * s} 4h${s}v${h - 8}h${-s}z" fill="${i < k ? w : '#fff'}" stroke="${DK}" stroke-width="4" ${o.tk ? `${BTG} aria-label="Bahagian ${i + 1}"` : ''}/>`).join('')}</svg>`; };
const brs = (g, t) => `<div class="brj">${g}<span class="nm">${pr(t)}</span></div>`;
const rjs = (o, t) => `<div class="rjs">${rajah(o)}<span class="nm">${pr(t)}</span></div>`;
/* garis nombor 0 hingga 1 dengan pecahan di atas dan perpuluhan di bawah */
function gnom(o = {}) {
  const a = o.a || 0, X = i => 60 + (i - a) * 1080 / (10 - a), T = o.t || (() => true), PA = o.p !== 0;
  return `<svg class="gb gn" width="1200" height="${PA ? 192 : 126}" viewBox="0 0 1200 ${PA ? 192 : 126}" role="group" aria-label="Garis nombor ${a / 10} hingga 1">${(() => { const y = PA ? 120 : 50; return `${grs(26, y, 1172, y, '#6B3FA0', 6)}<path d="M1170 ${y - 11}l22 11-22 11z" fill="#6B3FA0"/>${o.isi ? o.isi(X, y) : ''}${Array.from({ length: 11 - a }, (_, q) => { const i = q + a, s = i === 0 ? '0' : i === 10 ? '1' : '0.' + i, ada = T(i); return `<g class="tk" data-i="${i}" ${o.tk ? `${BTG} aria-label="Tanda ${q + 1}"` : ''}><rect x="${X(i) - 50}" y="${PA ? 4 : 10}" width="100" height="${PA ? 184 : 112}" fill="#fff" fill-opacity="0"/>${grs(X(i), y - 16, X(i), y + 16, '#6B3FA0', 5)}<g class="lb1" ${ada ? '' : 'visibility="hidden"'}>${PA && i % 10 ? teks(X(i), 40, i, 38) + grs(X(i) - 22, 50, X(i) + 22, 50, DK, 4) + teks(X(i), 88, 10, 38) : ''}${teks(X(i), y + 60, s, 40, i % 10 ? BI : DK)}</g></g>`; }).join('')}`; })()}</svg>`;
}
/* ---------- aktiviti: warnakan bahagian. Q: [{ j, n, k sasaran, w, t }] ---------- */
function warnakan(Q) {
  let q = 0; const ini = kini, e = dua('', '');
  const mula = () => { const o = Q[q], S = new Set(); let kunci = false; e.children[0].innerHTML = rajah({ ...o, k: 0, z: 400, tk: 1 }); e.children[1].innerHTML = `<div class="tny">Warnakan<br>${pr(o.t)}</div><div class="hasil bl">0 bahagian</div>`; if (q) cakap('Tekan bahagian untuk mewarna.');
    e.querySelectorAll('.bh').forEach((b, i) => tekan(b, () => { if (kunci) return; if (S.has(i)) { S.delete(i); b.setAttribute('fill', '#fff'); } else { if (S.size === o.k) return silap('Sudah cukup. Tekan Semak.'); S.add(i); b.setAttribute('fill', o.w); } ton(460 + S.size * 50); e.querySelector('.bl').textContent = `${S.size} bahagian`; semak(); }));
    const semak = () => { if (S.size !== o.k) return; kunci = true; e.querySelector('.bl').innerHTML = `${o.k} daripada ${o.n}: ${o.pp ? '0.' + o.k : pc(o.k, o.n)}`; if (++q === Q.length) return siap(); betul(); setTimeout(() => { if (kini === ini) mula(); }, 2000); }; };
  mula();
}
/* ---------- aktiviti: tulis pecahan. pengangka dahulu, kemudian penyebut. Q: [{ g, t, a, b }] ---------- */
function tulisPc(Q) {
  let q = 0, a = '', kunci = false; const ini = kini, e = dua('', '<div class="tny"></div><div class="tls"></div><div class="pd10"></div>', 500);
  const kotak = () => e.querySelector('.tls').innerHTML = `<span class="pc"><i class="${a ? 'ada' : 'kini'}">${a || '?'}</i><i class="${a ? 'kini' : ''}">?</i></span>`;
  const mula = () => { a = ''; kunci = false; e.children[0].innerHTML = Q[q].g; e.querySelector('.tny').innerHTML = Q[q].t; kotak(); };
  e.querySelector('.pd10').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<button type="button" class="bt" data-d="${n}">${n}</button>`).join('');
  e.querySelectorAll('.pd10 .bt').forEach(b => b.onclick = () => { if (kunci) return; const o = Q[q], n = +b.dataset.d; if (n !== (a ? o.b : o.a)) { goyang(b); return silap(a ? 'Kira semua bahagian.' : o.tip || 'Kira bahagian berwarna.'); } ton(560);
    if (!a) { a = n; kotak(); return cakap('Sekarang penyebut: semua bahagian.'); } kunci = true; e.querySelector('.tls').innerHTML = `<span class="muncul">${pc(o.a, o.b)}</span> <span class="hasil">${namaPc(o.a, o.b)}</span>`; if (++q === Q.length) { e.querySelector('.pd10').style.visibility = 'hidden'; siap(); } else { betul(); setTimeout(() => { if (kini === ini) { mula(); cakap('Pengangka dahulu.'); } }, 2000); } });
  mula();
}
// banding dua: murid tekan yang diminta. Q: { x:[gambar,nama], y:[gambar,nama], j: 0/1, t, r }
function banding(Q) {
  let q = 0; const ini = kini, w = papar('<div class="plh"></div>');
  const l = () => { const o = Q[q]; let k = false; w.innerHTML = `<div class="tny">${pr(o.t)}</div><div class="baris bd ${o.tegak ? 'tgk' : ''}">${o.x.map(([g, n], i) => `<button type="button" class="kad kb" data-i="${i}">${g}<span class="nm">${pr(n)}</span></button>`).join('')}</div>`; if (q) cakap(o.c || 'Lihat bahagian berwarna.');
    w.querySelectorAll('.kb').forEach((b, i) => b.onclick = () => { if (k) return; if (i !== o.j) { goyang(b); return silap(o.tip || 'Lihat bahagian berwarna.'); } k = true; b.classList.add('ok'); w.querySelector('.tny').innerHTML = H(pr(o.r)); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) l(); }, 2300); } }); };
  l();
}
// pilih semua gambar yang betul. Q: [{ t, x: [[gambar, betul?]], r }]
function semuaBetul(Q) {
  let q = 0; const ini = kini, w = papar('<div class="plh"></div>');
  const l = () => { const o = Q[q]; let n = o.x.filter(x => x[1]).length; w.innerHTML = `<div class="tny">${o.t}</div><div class="baris">${o.x.map(([g], i) => `<button type="button" class="kad kb" data-i="${i}" aria-label="Rajah ${i + 1}">${g}</button>`).join('')}</div>`; cakap(o.c);
    w.querySelectorAll('.kb').forEach((b, i) => b.onclick = () => { if (b.classList.contains('ok')) return; if (!o.x[i][1]) { goyang(b); return silap(o.tip); } b.classList.add('ok'); if (--n) return betul('Betul! Ada lagi satu.'); w.querySelector('.tny').innerHTML = H(o.r); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) l(); }, 2000); } }); };
  l();
}
const KEK = (n, keluar = 0) => `<svg class="gb" width="700" height="250" viewBox="0 0 700 250" role="img" aria-label="Kek dipotong ${n}">${Array.from({ length: n }, (_, i) => { const w = 600 / n, g = n > 1 ? 10 : 0, x = 50 + i * w, y = i < keluar ? 0 : 34; return `<g transform="translate(0 ${y})"><rect x="${x + g / 2}" y="40" width="${w - g}" height="110" fill="#FFF3D6" stroke="${DK}" stroke-width="4"/>${['#E0303F', '#FFC21A', '#3FA84A', '#3C9FE0', '#8E5BD0', '#F26FA8'].map((c, k) => `<rect x="${x + g / 2 + 2}" y="${46 + k * 17}" width="${w - g - 4}" height="17" fill="${c}"/>`).join('')}<rect x="${x + g / 2}" y="150" width="${w - g}" height="44" fill="#7A4A22" stroke="${DK}" stroke-width="4"/>${n > 1 ? `<circle cx="${x + w / 2}" cy="96" r="30" fill="#E0303F"/><path d="M${x + w / 2 - 14} 72q14-14 28 0" stroke="#3FA84A" stroke-width="9" fill="none"/>` : ''}</g>`; }).join('')}</svg>`;
/* ==================== SLAID ==================== */
const UNG = '#9A5BC8', JG = '#F0902A', HJ = '#5DBB4C', KN = '#FFD23F', BR = '#3CA6EA', MH = '#E0303F';
const A = {
/* 1 kenali */
kKek: { tj: 'Potong Kek', sp: '3.1.1', hlm: 1, c: 'Satu kek untuk 3 orang.', m() {
  let e; const g = (n, k, t, c) => () => { e.children[0].innerHTML = KEK(n, k); e.children[1].innerHTML = t; cakap(c); };
  belajar([() => { e = papar('<div class="plh"><div></div><div class="baris ayt" style="min-height:90px"></div></div>'); g(1, 0, 'Satu kek', 'Satu kek untuk 3 orang.')(); }, g(3, 0, '<mark>3 bahagian</mark> sama besar', 'Potong. Semua sama besar!'), g(3, 1, `<mark>1</mark> daripada <mark>3</mark> bahagian`, 'Seorang dapat 1 bahagian.'), g(3, 1, H('satu pertiga') + pr('1/3'), 'Sebut bersama: satu pertiga.')]);
} },
kSama: { tj: 'Sama Besar?', sp: '3.1.1', hlm: 1, c: 'Mana dipotong sama besar?', m() {
  const C = (d, w) => `<svg class="gb" width="250" height="250" viewBox="0 0 200 200" aria-hidden="true">${d.map((x, i) => `<path d="${x}" fill="${w}" stroke="${DK}" stroke-width="4"/>`).join('')}</svg>`, B4 = X => X.slice(0, -1).map((x, i) => `M${x} 40H${X[i + 1]}V160H${x}z`);
  banding([{ t: 'Mana sama besar?', x: [[C(B4([10, 70, 130, 190]), KN), ''], [C(B4([10, 40, 130, 190]), KN), '']], j: 0, r: '3 bahagian sama besar', tip: 'Lihat lebar setiap bahagian.' }, { t: 'Mana sama besar?', x: [[C(['M100 100L100 6A94 94 0 0 1 181 53z', 'M100 100L181 53A94 94 0 1 1 6 100z', 'M100 100L6 100A94 94 0 0 1 100 6z'], '#F7A6C4'), ''], [rajah({ n: 4, z: 250, l: '#F7A6C4' }), '']], j: 1, r: '4 bahagian sama besar', tip: 'Lihat besar setiap potong.', c: 'Pecahan mesti sama besar.' }]);
} },
kNama: { tj: 'Satu Perenam', sp: '3.1.1', hlm: 2, c: '1 daripada 6 bahagian.', m() {
  let e; const t = h => e.querySelector('.kn').insertAdjacentHTML('beforeend', `<div class="muncul">${h}</div>`), r = (n, c, a, s) => () => { e.querySelector('.gdp').insertAdjacentHTML('beforeend', `<b class="muncul" style="grid-row:${n}">${a}</b>`); cakap(s); };
  belajar([() => { e = dua(rajah({ n: 6, k: [1], w: '#A8703A', z: 380 }), `<div class="gdp"><span class="besar">${pc(1, 6)}</span></div>`, 520); }, r(1, 0, 'pengangka', 'Atas: pengangka. Bahagian yang diambil.'), r(3, 0, 'penyebut', 'Bawah: penyebut. Semua bahagian.'), r(2, 0, 'per', 'Garis di tengah disebut per.'), () => { t(H('satu perenam')); cakap('Sebut: satu perenam.'); }]);
} },
kSebut: { tj: 'Sebut Pecahan', sp: '3.1.1', hlm: 3, c: 'Sebut dahulu. Kemudian tekan kad.', m() { bukaKad([[{ j: 'hati', n: 2, k: 1, l: BR }, 1, 2], [{ j: 'bintang', n: 5, k: [2], l: BR }, 1, 5], [{ n: 4, k: 1, w: JG }, 1, 4], [{ j: 'bunga', n: 8, k: [1], w: HJ }, 1, 8]].map(([o, a, b]) => [rajah({ ...o, z: 190 }), `<span class="kd1">${pc(a, b)} ${namaPc(a, b)}</span>`])); } },
kCat: { tj: 'Cat Dinding', sp: '3.1.2', hlm: 3, c: 'Tekan untuk cat 7 bahagian.', m() {
  let n = 0; const e = papar(`<div class="plh"><div>${jalur(10, 0, UNG, { L: 1000, h: 190, tk: 1 })}</div><div class="ayt" style="min-height:96px">Cat 7 bahagian</div></div>`);
  e.querySelectorAll('.bh').forEach(b => tekan(b, () => { if (n === 7 || b.dataset.on) return; b.dataset.on = 1; b.setAttribute('fill', UNG); n++; ton(420 + n * 45); e.children[1].innerHTML = `Belum cat: ${10 - n} daripada 10`; if (n === 7) { e.children[1].innerHTML = `<div class="baris">3 daripada 10 masih putih: <span class="hasil">${pc(3, 10)} tiga persepuluh</span></div>`; siap('Yang ungu pula? Tujuh persepuluh!'); } }));
} },
kCuba: { tj: 'Cuba Jawab', sp: '3.1.2', hlm: 3, c: 'Apakah pecahan bahagian biru?', m() {
  const m = '#F26FA8', q = (o, a, b, p) => ({ g: rajah({ ...o, w: BR, l: m, z: 360 }), t: 'Bahagian biru?', p, j: `${a}/${b}`, r: `${a}/${b} &nbsp;${namaPc(a, b)}`, tip: 'Kira yang biru dahulu.', c: 'Bahagian biru pula?' });
  pilih([q({ j: 'poli', n: 3, k: 2 }, 2, 3, ['1/3', '2/3']), q({ j: 'poli', n: 5, k: [1, 2, 4] }, 3, 5, ['2/5', '3/5']), q({ j: 'baris', n: 7, k: 4 }, 4, 7, ['3/7', '4/7']), q({ j: 'petak', n: 10, k: [0, 1, 3, 4, 5, 6, 7, 9] }, 8, 10, ['8/10', '2/10'])], { sisi: 1 });
} },
ingat1: { tj: 'Ingat!', sp: '3.1.1', hlm: 2, c: 'Salin dalam buku.', m() { ingat(['Pecahan: bahagian <mark>sama besar</mark>', `${pc(3, 10)} <span>tiga <mark>per</mark>sepuluh</span>`, '<span><mark>Pengangka</mark> di atas</span> <span><mark>Penyebut</mark> di bawah</span>']); } },
/* 2 tulis */
tDua: { tj: 'Tampal dan Tulis', sp: '3.1.4', hlm: 4, c: 'Kertas dilipat 4. Tekan untuk tampal.', m() {
  let n = 0; const e = dua(rajah({ j: 'petak', n: 4, w: HJ, z: 405, tk: 1 }), '<div class="besar tp">?</div><div class="hasil">Tampal!</div>');
  e.querySelectorAll('.bh').forEach(b => tekan(b, () => { if (b.dataset.on || n === 3) return; b.dataset.on = 1; b.setAttribute('fill', [HJ, HJ, HJ][n]); n++; ton(450 + n * 80); e.querySelector('.tp').innerHTML = pc(n, 4); e.querySelector('.hasil').textContent = namaPc(n, 4); cakap(`${n} daripada 4 bahagian.`); if (n === 3) siap('Tulis tiga perempat!'); }));
} },
tJingga: { tj: 'Jingga dan Hijau', sp: '3.1.4', hlm: 5, c: 'Ada 9 bahagian semuanya.', m() {
  let e; const t = (h, c) => () => { e.querySelector('.kn').insertAdjacentHTML('beforeend', `<div class="muncul baris">${h}</div>`); cakap(c); };
  const u = (i, n) => () => { e.querySelectorAll('.kn .baris')[i].insertAdjacentHTML('beforeend', H(n)); cakap(i ? 'Tulis kedua-duanya.' : 'Sebut: empat persembilan.'); };
  belajar([() => { e = dua(rajah({ j: 'poli', n: 9, k: 4, w: JG, l: HJ, z: 390 }), '', 620); }, t(`<span style="color:#B65200">jingga</span> ${B(pc(4, 9)).replace('besar', 'bs1')}`, '4 bahagian jingga daripada 9.'), u(0, 'empat persembilan'), t(`<span style="color:#1F7A3A">hijau</span> ${B(pc(5, 9)).replace('besar', 'bs1')}`, 'Hijau pula? 5 daripada 9.'), u(1, 'lima persembilan')]);
} },
tWarna: { tj: 'Warnakan', sp: '3.1.3', hlm: 5, c: 'Tekan bahagian untuk mewarna.', m() { warnakan([{ j: 'poli', n: 3, k: 2, w: MH, t: 'dua pertiga' }, { j: 'bintang', n: 5, k: 3, w: BR, t: 'tiga perlima' }, { j: 'bunga', n: 7, k: 3, w: UNG, t: 'tiga pertujuh' }, { j: 'petak', n: 10, k: 7, w: JG, t: 'tujuh persepuluh' }]); } },
tTulis: { tj: 'Cuba Jawab', sp: '3.1.4', hlm: 6, c: 'Pengangka dahulu, kemudian penyebut.', m() {
  const g = (o, w = MH) => rajah({ w, z: 360, ...o }); tulisPc([{ g: g({ j: 'bintang', n: 6, k: [4] }), t: 'Bahagian merah', a: 1, b: 6 }, { g: g({ j: 'tiga4', n: 4, k: [0, 1, 3] }, KN), t: 'Bahagian kuning', a: 3, b: 4 }, { g: g({ j: 'condong', n: 6, k: [0, 4] }, KN), t: 'Bahagian kuning', a: 2, b: 6 }, { g: g({ j: 'poli', n: 10, k: [0, 2, 5] }, KN), t: 'Bahagian kuning', a: 3, b: 10 }]);
} },
tPadan: { tj: 'Angka dan Perkataan', sp: '3.1.4', hlm: 6, c: 'Tekan angka, kemudian perkataan.', m() { padan([[1, 5], [1, 7], [6, 9], [9, 10]].map(([a, b]) => [`${a}-${b}`, `${a}/${b}`, `<span class="kt2">${namaPc(a, b)}</span>`]), 'pd2'); } },
tKata: { tj: 'Tulis dalam Angka', sp: '3.1.4', hlm: 6, c: 'Dengar. Tulis pengangka dahulu.', m() { tulisPc([[1, 5], [1, 10], [2, 8], [5, 9]].map(([a, b]) => ({ g: `<div class="kad kt3">${namaPc(a, b)}</div>`, t: '', a, b, tip: `Dengar: ${SAT[a]} per...` }))); } },
ingat2: { tj: 'Ingat!', sp: '3.1.4', hlm: 5, c: 'Salin dalam buku.', m() { ingat([`<span class="baris">${rajah({ j: 'poli', n: 3, k: 2, w: MH, z: 90 })} ${pc(2, 3)} dua pertiga</span>`, `<span class="baris">${rajah({ j: 'bintang', n: 5, k: 3, w: BR, z: 90 })} ${pc(3, 5)} tiga perlima</span>`, '<mark>Sebut</mark> atas, per, bawah']); } },
/* 3 banding */
bKek: { tj: 'Siapa Dapat Lebih Banyak?', sp: '3.1.5', hlm: 7, c: 'Kek dipotong 6. Rishi dapat 2.', m() {
  let e; belajar([() => { e = papar(`<div class="plh"><div class="baris" style="gap:70px">${rjs({ j: 'bunga', n: 6, k: [5], w: '#C2621F', z: 270 }, 'Saya 1/6')}${rjs({ j: 'bunga', n: 6, k: [0, 1], w: '#C2621F', z: 270 }, 'Rishi 2/6')}</div><div class="ayt" style="min-height:84px"></div></div>`); }, () => { e.children[1].innerHTML = '2 bahagian lebih banyak daripada 1 bahagian'; cakap('Potongan sama besar. Kira bahagian.'); }, () => { e.children[1].innerHTML = H(`${pc(2, 6)} ${LBS} ${pc(1, 6)}`); cakap('Rishi dapat lebih banyak kek.'); }]);
} },
bKecil: { tj: 'Mana Lebih Kecil?', sp: '3.1.5', hlm: 7, c: 'Tekan pecahan yang lebih kecil.', m() {
  const k = (o, t) => [rajah({ z: 250, ...o }), t]; banding([{ t: 'Mana lebih kecil?', x: [k({ j: 'belah', n: 5, k: [0, 1, 3, 4], w: KN }, '4/5'), k({ j: 'belah', n: 5, k: [1, 3], w: KN }, '2/5')], j: 1, r: `2/5 ${LKC} 4/5` }, { t: 'Mana lebih kecil?', x: [k({ n: 6, k: 3, w: BR }, '3/6'), k({ n: 6, k: 5, w: BR }, '5/6')], j: 0, r: `3/6 ${LKC} 5/6` }]);
} },
bTujuh: { tj: 'Lipatan Kertas', sp: '3.1.5', hlm: 8, c: 'Mana lebih, merah atau biru?', m() { banding([{ t: '4/7 dengan 3/7, mana yang lebih?', x: [[jalur(7, 4, MH), '4/7'], [jalur(7, 3, BR), '3/7']], j: 0, tegak: 1, r: '4/7 <b class="lbs">lebih</b> daripada 3/7' }]); } },
bPapan: { tj: 'Papan Pecahan', sp: '3.1.5', hlm: 8, c: 'Tekan +. Apa jadi pada 1 bahagian?', m() {
  let n = 2; const S = new Set([2]), e = papar(`<div class="plh"><div class="pp"></div><div class="baris"><button type="button" class="bt" data-a="-1">Kurang bahagian</button><button type="button" class="bt u" data-a="1">Tambah bahagian</button></div><div class="ayt" style="min-height:76px"></div></div>`);
  const l = () => { e.children[0].innerHTML = brs(jalur(2, 1, '#F58AB0', { L: 960, h: 92 }), '1/2') + (n > 2 ? brs(jalur(n, 1, KN, { L: 960, h: 92 }), `1/${n}`) : brs(`<div style="width:960px;height:92px"></div>`, '')); e.children[2].innerHTML = n > 2 ? `${pc(1, n)} ${LKC} ${pc(1, 2)}` : '2 bahagian sama besar'; }; l();
  e.querySelectorAll('.bt').forEach(b => b.onclick = () => { const v = n + +b.dataset.a; if (v < 2 || v > 10) return goyang(b); n = v; S.add(n); ton(800 - n * 45); l(); cakap(`${n} bahagian: setiap satu ${namaPc(1, n)}.`); if (n === 10) siap('Makin banyak bahagian, makin kecil!'); });
} },
bUbi: { tj: 'Satu Bahagian Ubi', sp: '3.1.5', hlm: 8, c: 'Ubi sama panjang. Mana kurang?', m() {
  const u = n => `<svg class="gb" width="760" height="86" viewBox="0 0 760 130" preserveAspectRatio="none" role="img" aria-label="Ubi dipotong ${n}">${Array.from({ length: n }, (_, i) => { const w = 680 / n, x = 30 + i * w, a = i === n - 1; return `<path d="M${x} 10h${w}q26 55 0 110h${-w}q26-55 0-110z" fill="${a ? '#7A4A22' : '#D9BFA0'}" stroke="${DK}" stroke-width="3"/>`; }).join('')}<ellipse cx="710" cy="65" rx="17" ry="54" fill="#FFD23F" stroke="${DK}" stroke-width="3"/></svg>`;
  banding([{ t: '1/3 dengan 1/4, mana yang kurang?', x: [[u(3), '1/3'], [u(4), '1/4']], j: 1, tegak: 1, tip: 'Lihat potongan coklat tua.', r: '1/4 <b class="lkc">kurang</b> daripada 1/3' }]);
} },
bCuba: { tj: 'Cuba Jawab', sp: '3.1.5', hlm: 9, c: 'Tekan yang lebih besar.', m() {
  const r = (j, n, k, w, t) => [rajah({ j, n, k, w, z: 230 }), t]; banding([{ t: 'Mana lebih besar?', x: [r('poli', 8, 2, BR, '2/8'), r('poli', 8, 3, BR, '3/8')], j: 1, r: `3/8 ${LBS} 2/8` }, { t: 'Mana lebih besar?', x: [[jalur(3, 1, JG, { L: 460, h: 130 }), '1/3'], [jalur(4, 1, UNG, { L: 460, h: 130 }), '1/4']], j: 0, r: `1/3 ${LBS} 1/4` }, { t: 'Mana lebih besar?', x: [r('petak', 6, 1, '#F26FA8', '1/6'), r('petak', 6, 3, HJ, '3/6')], j: 1, r: `3/6 ${LBS} 1/6` }, { t: 'Mana lebih kecil?', x: [r('bulat', 5, 4, '#F58A98', '4/5'), r('bulat', 9, 6, UNG, '6/9')], j: 1, r: `6/9 ${LKC} 4/5`, tip: 'Banding bahagian yang berwarna.', c: 'Hati-hati: lebih kecil!' }]);
} },
bMinda: { tj: 'Cabar Minda', sp: '3.1.5', hlm: 9, c: 'Bahagian siapa lebih besar?', m() { banding([{ t: 'Mei Lin atau Zali?', x: [[rajah({ n: 3, k: 2, w: UNG, z: 250 }), 'Mei Lin 2/3'], [rajah({ n: 6, k: 5, w: JG, z: 250 }), 'Zali 5/6']], j: 1, tip: 'Lihat bahagian putih. Mana lebih sedikit?', r: `5/6 ${LBS} 2/3` }]); } },
ingat3: { tj: 'Ingat!', sp: '3.1.5', hlm: 8, c: 'Salin dalam buku.', m() { ingat([`${pc(2, 6)} ${LBS} ${pc(1, 6)}`, `${pc(1, 4)} ${LKC} ${pc(1, 3)}`, 'Penyebut sama: <mark>lihat pengangka</mark>', 'Makin banyak bahagian, <mark>makin kecil</mark>']); } },
/* 4 perpuluhan */
pSatu: { tj: 'Sifar Perpuluhan Satu', sp: '3.2.1', hlm: 10, c: '10 bahagian sama besar.', m() {
  let e; const t = (h, c) => () => { e.querySelector('.kn').insertAdjacentHTML('beforeend', `<div class="muncul">${h}</div>`); cakap(c); }, W = [HJ, UNG, KN];
  belajar([() => { e = dua(`<svg class="gb" width="520" height="330" viewBox="0 0 520 330" role="img" aria-label="Kain 10 jalur, satu putih">${Array.from({ length: 10 }, (_, i) => `<rect x="${10 + i * 50}" y="10" width="50" height="310" fill="${i === 5 ? '#fff' : W[i % 3]}" stroke="${DK}" stroke-width="3"/>`).join('')}</svg>`, '', 520); }, t(`<span class="ayt">Putih: ${pc(1, 10)}</span>`, '1 daripada 10 bahagian putih.'), t(`<span class="besar" style="font-size:88px">${pc(1, 10)} = <span style="color:${BI}">0.1</span></span>`, 'Boleh ditukar kepada perpuluhan.'), t(H('sifar perpuluhan satu'), 'Titik itu titik perpuluhan.')]);
} },
pDua: { tj: 'Tulis 2 Daripada 10', sp: '3.2.5', hlm: 10, c: 'Lihat bahagian merah.', m() {
  let e; const t = (h, c) => () => { e.querySelector('.kn').insertAdjacentHTML('beforeend', `<div class="muncul">${h}</div>`); cakap(c); };
  belajar([() => { e = dua(rajah({ n: 10, k: 2, w: MH, l: KN, z: 400 }), '', 500); }, t(`<span class="besar" style="font-size:84px">${pc(2, 10)}</span>`, 'Dua persepuluh.'), t(`<span class="besar" style="font-size:96px;color:${BI}">0.2</span>`, 'Tulis dalam angka.'), t(H('sifar perpuluhan dua'), 'Tulis dalam perkataan.')]);
} },
pGaris: { tj: 'Garis Nombor', sp: '3.2.2', hlm: 11, c: 'Tekan setiap tanda. Sebut!', m() {
  const b = new Set(); papar(gnom({ t: i => i % 10 === 0, tk: 1 })); papar('<div class="hasil" style="min-width:420px">?</div>');
  P.querySelectorAll('.tk').forEach(g => { const i = +g.dataset.i; if (i % 10) tekan(g, () => { g.querySelector('.lb1').removeAttribute('visibility'); P.querySelector('.hasil').innerHTML = `${pc(i, 10)} = 0.${i}`; b.add(i); ton(400 + i * 50); cakap(namaPp(i)[0].toUpperCase() + namaPp(i).slice(1) + '.'); if (b.size === 9) siap('Sebut 0.1 hingga 0.9 bersama!'); }); });
} },
pTunjuk: { tj: 'Tunjuk Perpuluhan', sp: '3.2.3', hlm: 11, c: 'Kira dari 0. Tekan tandanya.', m() {
  const Q = [4, 9, 2, 6]; let q = 0; const ini = kini; let k = false; papar('<div class="tny"></div>'); papar(gnom({ p: 0, t: i => i % 5 === 0, tk: 1 })); papar('<div class="hasil" style="visibility:hidden">0</div>'); const l = () => { k = false; P.children[1].innerHTML = `Tunjuk <b style="color:${BI}">0.${Q[q]}</b>`; }; l();
  P.querySelectorAll('.tk').forEach(g => { const i = +g.dataset.i; tekan(g, () => { if (k) return; if (i !== Q[q]) return silap(i === 0 ? 'Ini sifar.' : i === 10 ? 'Ini satu.' : `Itu 0.${i}. Cuba lagi!`); k = true; g.querySelector('.lb1').removeAttribute('visibility'); const h = P.querySelector('.hasil'); h.style.visibility = ''; h.innerHTML = `${pc(i, 10)} = 0.${i} &nbsp;${namaPp(i)}`; if (++q === 4) siap(); else { betul(); setTimeout(() => { if (kini === ini) { l(); cakap('Seterusnya!'); } }, 1700); } }); });
} },
pWarna: { tj: 'Warnakan Perpuluhan', sp: '3.2.4', hlm: 11, c: '0.4 ialah 4 daripada 10.', m() { warnakan([{ j: 'poli', n: 10, k: 4, w: BR, t: '0.4', pp: 1 }, { j: 'petak', n: 10, k: 9, w: '#F26FA8', t: '0.9', pp: 1 }]); } },
pSebut: { tj: 'Cuba Jawab', sp: '3.2.5', hlm: 12, c: 'Tulis dalam perpuluhan.', m() {
  const q = (g, j, p, r) => ({ g, t: 'Dalam perpuluhan?', j, p, r, tip: 'Berapa daripada 10?' });
  pilih([q(rajah({ n: 10, k: 9, w: BR, z: 330 }), '0.9', ['0.1', '0.8', '0.9'], '9/10 = 0.9'), q(rajah({ j: 'jam', n: 10, k: [1, 3, 6, 8], w: BR, z: 330 }), '0.4', ['0.4', '0.5', '0.6'], '4/10 = 0.4'), q(`<div class="kad kt3">${pc(5, 10)}</div>`, '0.5', ['0.2', '0.5', '0.8'], '5/10 = 0.5'), q(`<div class="kad kt3">${pc(8, 10)}</div>`, '0.8', ['0.6', '0.8', '0.9'], '8/10 = 0.8')], { sisi: 1 });
} },
pMana: { tj: 'Mana Rajah yang Betul?', sp: '3.2.4', hlm: 12, c: 'Tekan semua yang betul.', m() {
  const r = o => rajah({ z: 220, ...o }), c = 'Ada dua yang betul.', tip = 'Kira bahagian berwarna.'; semuaBetul([{ t: 'Mana 0.6?', c, tip, r: '0.6: 6 daripada 10', x: [[r({ j: 'poli', n: 6, k: 1, w: '#F0706A' }), 0], [r({ j: 'lima10', n: 10, k: [4, 5, 6, 7, 8, 9], w: '#1FB8AA' }), 1], [r({ j: 'poli', n: 10, k: 6, w: JG }), 1]] }, { t: 'Mana 0.8?', c, tip, r: '0.8: 8 daripada 10', x: [[r({ j: 'petak', n: 10, k: [1, 2, 3, 4, 6, 7, 8, 9], w: HJ }), 1], [r({ n: 10, k: 3, w: UNG }), 0], [r({ j: 'lima10', n: 10, k: [0, 3, 4, 5, 6, 7, 8, 9], w: KN }), 1]] },
    { t: 'Mana 0.5?', c: 'Bahagian mesti sama besar!', tip: 'Bahagiannya tidak sama besar.', r: '0.5: 5 daripada 10 sama besar', x: [[r({ j: 'capbulat', n: 10, k: [0, 3, 4, 7, 8], w: '#A9D85A' }), 0], [r({ j: 'trap', n: 10, k: [1, 3, 5, 7, 9], w: '#F26FA8' }), 1]] }]);
} },
ingat4: { tj: 'Ingat!', sp: '3.2.1', hlm: 10, c: 'Salin dalam buku.', m() { ingat([`${pc(1, 10)} = <mark>0.1</mark> <span>sifar perpuluhan satu</span>`, `${pc(2, 10)} = <mark>0.2</mark> <span>sifar perpuluhan dua</span>`, '<span>0<mark>.</mark>9</span> <span>ada titik perpuluhan</span>']); } },
/* 5 banding perpuluhan */
eDua: { tj: '0.2 atau 0.4?', sp: '3.2.6', hlm: 13, c: 'Mana lebih kecil?', m() { banding([{ t: 'Mana lebih kecil?', x: [[jalur(10, 2, HJ), '0.2'], [jalur(10, 4, KN), '0.4']], j: 0, tegak: 1, r: `0.2 ${LKC} 0.4` }]); } },
eGaris: { tj: '0.5 atau 0.8?', sp: '3.2.6', hlm: 13, c: 'Mana lebih besar?', m() {
  let e; const t = (i, w) => (X, y) => `<circle cx="${X(i)}" cy="${y}" r="19" fill="${w}" stroke="#fff" stroke-width="5"/>`, l = f => e.innerHTML = gnom({ a: 4, p: 0, isi: (X, y) => f.map(g => g(X, y)).join('') });
  belajar([() => { e = papar('<div></div>'); l([]); }, () => { l([t(5, BR)]); cakap('0.5 di sini.'); }, () => { l([t(5, BR), t(8, MH)]); cakap('0.8 di sebelah kanan.'); }, () => { l([t(5, BR), t(8, MH), (X, y) => `<path d="M${X(5) + 24} ${y - 26}H${X(8) - 24}m-16-12 16 12-16 12" stroke="${MR}" stroke-width="6" fill="none" stroke-linecap="round"/>`]); cakap('Semakin ke kanan, semakin besar.'); }, () => papar(H(`0.8 ${LBS} 0.5`))]);
} },
eAntara: { tj: 'Cabar Minda', sp: '3.2.6', hlm: 13, c: 'Lebih besar daripada 0.5, lebih kecil daripada 0.9.', m() {
  let n = 0; papar('<div class="tny">Antara 0.5 dengan 0.9</div>'); papar(gnom({ p: 0, tk: 1, isi: (X, y) => `<circle cx="${X(5)}" cy="${y}" r="16" fill="${BR}"/><circle cx="${X(9)}" cy="${y}" r="16" fill="${BR}"/>` })); papar('<div class="hasil">Tekan 3 perpuluhan</div>');
  P.querySelectorAll('.tk').forEach(g => { const i = +g.dataset.i; tekan(g, () => { if (g.dataset.on || n === 3) return; if (i <= 5 || i >= 9) return silap(i <= 5 ? 'Mesti lebih besar daripada 0.5.' : 'Mesti lebih kecil daripada 0.9.'); g.dataset.on = 1; g.firstElementChild.setAttribute('fill', '#FFE27A'); g.firstElementChild.setAttribute('fill-opacity', .8); if (++n === 3) { P.querySelector('.hasil').textContent = '0.6, 0.7 dan 0.8'; siap(); } else betul(`0.${i} betul. Ada lagi!`); }); });
} },
eCuba: { tj: 'Cuba Jawab', sp: '3.2.6', hlm: 13, c: 'Lebih besar atau lebih kecil?', m() {
  const q = (a, b, x, y) => ({ g: `<div class="pp">${brs(jalur(10, a, x, { L: 640, h: 90 }), `0.${a}`)}${brs(jalur(10, b, y, { L: 640, h: 90 }), `0.${b}`)}</div>`, t: `0.${a} ... 0.${b}`, p: ['lebih kecil daripada', 'lebih besar daripada'], j: a > b ? 'lebih besar daripada' : 'lebih kecil daripada', r: `0.${a} ${a > b ? LBS : LKC} 0.${b}`, tip: 'Banding jalur berwarna.' });
  pilih([q(3, 1, UNG, BR), q(2, 6, BR, KN), q(7, 9, '#F26FA8', HJ)]);
} },
ePecah: { tj: 'Pecahan dengan Perpuluhan', sp: '3.3.1', hlm: 14, c: 'Mana lebih besar?', m() { banding([{ t: 'Mana lebih besar?', x: [[jalur(10, 3, BR), '3/10'], [jalur(10, 7, JG), '0.7']], j: 1, tegak: 1, r: `0.7 ${LBS} 3/10` }, { t: 'Mana lebih besar?', x: [[jalur(10, 4, BR), '4/10'], [jalur(10, 9, KN), '0.9']], j: 1, tegak: 1, r: `0.9 ${LBS} 4/10` }, { t: 'Mana lebih besar?', x: [[jalur(10, 2, '#F26FA8'), '0.2'], [jalur(10, 1, HJ), '1/10']], j: 0, tegak: 1, r: `0.2 ${LBS} 1/10` }]); } },
eSama: { tj: 'Banding Guna Garis Nombor', sp: '3.3.1', hlm: 14, c: 'Cari kedua-duanya pada garis.', m() {
  const P3 = ['kurang daripada', 'sama dengan', 'lebih daripada'], q = (a, b, j) => ({ g: gnom(), t: `<span style="font-size:38px">${a} ... ${b}</span>`, p: P3, j: P3[j], r: `${a} ${P3[j]} ${b}`, tip: 'Semakin ke kanan, semakin besar.' }); pilih([q('1/10', '0.1', 1), q('0.8', '3/10', 2), q('0.2', '5/10', 0), q('4/10', '0.6', 0)]);
} },
ingat5: { tj: 'Ingat!', sp: '3.3.1', hlm: 14, c: 'Salin dalam buku.', m() { ingat([`0.8 ${LBS} 0.5`, `${pc(3, 10)} ${LKC} 0.7`, `${pc(1, 10)} <mark>sama dengan</mark> 0.1`, 'Garis nombor: ke kanan <mark>makin besar</mark>']); } },
/* 6 masalah */
sKek: { tj: 'Kek untuk Mogan', sp: '3.4.1', hlm: 15, c: 'Muhi beri 3 daripada 8 bahagian.', m() {
  let e; belajar([() => { e = papar(`<div class="plh"><div></div><div class="ayt" style="min-height:96px">Apakah pecahan kek Mogan?</div></div>`); e.children[0].innerHTML = jalur(8, 0, JG, { L: 900, h: 150 }); }, () => { e.children[0].innerHTML = jalur(8, 3, JG, { L: 900, h: 150 }); e.children[1].innerHTML = '<mark>3</mark> daripada <mark>8</mark> bahagian'; cakap('Lukis rajah. Lorek 3 bahagian.'); }, () => { e.children[1].innerHTML = H(`Mogan dapat ${pc(3, 8)} kek`); cakap('Tiga perlapan. Semak rajah!'); }]);
} },
sPiza: { tj: 'Piza Siapa Lebih Besar?', sp: '3.4.1', hlm: 15, c: 'Piza sama besar. Tekan jawapan.', m() { banding([{ t: 'Siapa makan piza lebih besar?', x: [[rajah({ n: 6, k: [2], w: MH, l: '#FFE9B0', z: 250 }), 'Chong 1/6'], [rajah({ n: 4, k: [1], w: MH, l: '#FFE9B0', z: 250 }), 'Adik 1/4']], j: 1, tip: 'Lihat potongan merah.', r: `Adik: 1/4 ${LBS} 1/6` }]); } },
sUngu: { tj: 'Corak Alia', sp: '3.4.1', hlm: 16, c: 'Bahagian ungu dalam perpuluhan?', m() { pilih([{ g: rajah({ j: 'petak', n: 10, k: [0, 1, 3, 4, 6, 7, 9], w: UNG, l: KN, z: 380 }), t: 'Ungu: berapa daripada 10?', p: ['3/10', '7/10'], j: '7/10', r: '7 daripada 10: 7/10', tip: 'Kira yang ungu.' }, { g: rajah({ j: 'petak', n: 10, k: [0, 1, 3, 4, 6, 7, 9], w: UNG, l: KN, z: 380 }), t: 'Dalam perpuluhan?', p: ['0.3', '0.7'], j: '0.7', r: '7/10 = 0.7', c: 'Tukar kepada perpuluhan.' }], { sisi: 1 }); } },
sReben: { tj: 'Reben Mana Lebih Panjang?', sp: '3.4.1', hlm: 16, c: 'Ikat hadiah atau buat bunga?', m() {
  let e; const l = n => e.innerHTML = `<svg class="gb" width="1200" height="54" viewBox="0 8 1200 54" aria-hidden="true">${n > 0 ? `<rect x="60" y="18" width="${6 * 108}" height="36" rx="6" fill="${BR}"/>${teks(60 + 324, 46, 'ikat hadiah', 28, '#fff')}` : ''}</svg>${gnom()}<svg class="gb" width="1200" height="60" viewBox="0 0 1200 60" aria-hidden="true">${n > 1 ? `<rect x="60" y="6" width="${4 * 108}" height="36" rx="6" fill="${JG}"/>${teks(60 + 216, 34, 'buat bunga', 28)}` : ''}</svg>`;
  belajar([() => { papar(`<div class="baris ayt" style="gap:30px;font-size:32px"><span class="arh2">Ikat hadiah ${pc(6, 10)}</span><span class="arh2">Buat bunga 0.4</span></div>`); e = papar('<div></div>'); l(0); }, () => { l(1); cakap('Ikat hadiah: enam persepuluh.'); }, () => { l(2); cakap('Buat bunga: sifar perpuluhan empat.'); }, () => { P.children[1].innerHTML = H('Reben ikat hadiah lebih panjang'); cakap('Lebih ke kanan, lebih panjang.'); }]);
} },
sCuba: { tj: 'Cuba Jawab', sp: '3.4.1', hlm: 17, c: 'Lihat gambar. Fikir dahulu.', m() {
  const ck = `<svg class="gb" width="420" height="230" viewBox="0 0 420 230" role="img" aria-label="Coklat 8 bahagian, 5 dimakan">${Array.from({ length: 8 }, (_, i) => `<rect x="${10 + i % 4 * 100}" y="${10 + Math.floor(i / 4) * 105}" width="100" height="105" fill="${i < 5 ? '#fff' : '#7A4A22'}" stroke="${DK}" stroke-width="4" ${i < 5 ? 'stroke-dasharray="9 7"' : ''}/>`).join('')}</svg>`;
  pilih([{ g: ck, t: 'Muna makan 5 daripada 8 bahagian.', p: ['3/8', '5/8', '8/5'], j: '5/8', r: 'Muna makan 5/8 coklat' }, { g: rajah({ n: 10, k: [0, 2, 4, 6, 8], w: KN, l: HJ, z: 350 }), t: 'Bahagian kuning dalam perpuluhan?', p: ['0.4', '0.5', '0.6'], j: '0.5', r: '5/10 = 0.5' }, { g: rajah({ j: 'poli', n: 5, k: 4, w: UNG, z: 350 }), t: 'Santi warna 4 bahagian. Zamri kurang 1. Pecahan Zamri?', p: ['1/5', '3/5', '5/5'], j: '3/5', r: 'Zamri: 3/5', tip: '4 tolak 1 berapa?' }], { sisi: 1, w: 500 });
} },
sBulan: { tj: 'Cabar Minda', sp: '3.4.1', hlm: 17, c: 'Tekan bahagian yang dimakan.', m() {
  const D = [['M100 100V6A94 94 0 0 0 100 194z', 'Gary', 1, 2], ['M100 100V6A94 94 0 0 1 194 100z', 'Chan', 1, 4], ['M100 100H194A94 94 0 0 1 100 194z', 'tinggal', 1, 4]], e = dua(`<svg class="gb" width="390" height="390" viewBox="0 0 200 200" role="group" aria-label="Kuih bulan">${D.map(([d, n], i) => `<path class="bh" ${BTG} aria-label="Bahagian ${n}" d="${d}" fill="#D98A3A" stroke="#7A4A22" stroke-width="4"/>`).join('')}</svg>`, `<div class="ayt">Gary makan ${pc(1, 2)}<br>Chan makan ${pc(1, 4)}</div><div class="hasil">Habis dimakan?</div>`); let n = 0;
  e.querySelectorAll('.bh').forEach((b, i) => tekan(b, () => { if (b.dataset.on || n === 2) return; if (i === 2) return silap('Gary makan separuh dahulu.'); b.dataset.on = 1; b.setAttribute('fill', '#fff'); b.setAttribute('stroke-dasharray', '7 6'); ton(500 + i * 90); cakap(i ? 'Chan makan satu perempat.' : 'Gary makan satu perdua.'); if (++n === 2) { e.querySelector('.hasil').innerHTML = `Tidak habis. Tinggal ${pc(1, 4)}`; siap('Ada 1 bahagian lagi!'); } }));
} },
sKad: { tj: 'Kad Bertuah', sp: '3.4.1', hlm: 18, c: 'Buka dua kad. Cari pasangan!', m() {
  const X = [[rajah({ n: 5, k: [2], w: HJ, z: 116 }), pc(1, 5)], [rajah({ j: 'lima10', n: 10, k: [0, 3, 4, 5, 6, 7, 8, 9], w: '#1FB8AA', z: 116 }), '0.8'], [pc(4, 10), '0.4'], ['<span class="kt4">sifar perpuluhan tiga</span>', '0.3']], K = kocok(X.flatMap(([a, b], i) => [[i, a], [i, b]])); let a = null, j = 0, k = false; const ini = kini;
  papar(`<div class="mem">${K.map(([i, h], n) => `<button type="button" class="kad mk" data-p="${i}" aria-label="Kad ${n + 1}"><span class="dl">${h}</span><span class="tt">?</span></button>`).join('')}</div>`);
  klik('.mk', b => { if (k || b.classList.contains('bk')) return; b.classList.add('bk'); ton(560); if (!a) { a = b; return; } const x = a; a = null; if (x.dataset.p === b.dataset.p) { x.classList.add('ok'); b.classList.add('ok'); return ++j === X.length ? siap('Semua pasangan dijumpai!') : betul('Sama nilai!'); } k = true; silap('Tidak sama. Ingat tempatnya!'); setTimeout(() => { if (kini !== ini) return; k = false; x.classList.remove('bk'); b.classList.remove('bk'); }, 1500); });
} },
ingat6: { tj: 'Ingat!', sp: '3.4.1', hlm: 15, c: 'Salin dalam buku.', m() { ingat(['<mark>Baca</mark> soalan', '<mark>Lukis</mark> gambar rajah', '<mark>Warnakan</mark> dan banding', '<mark>Semak</mark> jawapan']); } }
};
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Kenali Pecahan', w: '#FFC4D6', i: rajah({ n: 3, k: 1, z: 84 }), s: ['kKek', 'kSama', 'kNama', 'kSebut', 'kCat', 'kCuba', 'ingat1'] },
  { nama: 'Tulis Pecahan', w: '#BFE8A8', i: `<span style="font-size:.8em">${pc(2, 4)}</span>`, s: ['tDua', 'tJingga', 'tWarna', 'tTulis', 'tPadan', 'tKata', 'ingat2'] },
  { nama: 'Banding Pecahan', w: '#FFD98A', i: `<span style="font-size:.7em">${pc(1, 3)} &nbsp;${pc(1, 4)}</span>`, s: ['bKek', 'bKecil', 'bTujuh', 'bPapan', 'bUbi', 'bCuba', 'bMinda', 'ingat3'] },
  { nama: 'Tukar Pecahan kepada Perpuluhan', w: '#8FD8F7', i: '0.1', s: ['pSatu', 'pDua', 'pGaris', 'pTunjuk', 'pWarna', 'pSebut', 'pMana', 'ingat4'] },
  { nama: 'Banding Perpuluhan dan Pecahan', w: '#E3CCFF', i: '<span style="font-size:.8em">0.2 &nbsp;0.4</span>', s: ['eDua', 'eGaris', 'eAntara', 'eCuba', 'ePecah', 'eSama', 'ingat5'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['sKek', 'sPiza', 'sUngu', 'sReben', 'sCuba', 'sBulan', 'sKad', 'ingat6'] }
];
mulaNota();
