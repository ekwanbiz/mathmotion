'use strict';
/* Tahun 5 · Bab 8: Pengurusan Data. Buku teks hlm 251–264.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 5 · Bab 8', tajuk: 'Pengurusan Data' };
const DK = '#23304A', MR = '#C4006E';
const teks = (x, y, t, z = 24, w = DK, a = 'middle', l = '') => `<text x="${x}" y="${y}" font-size="${z}" fill="${w}" text-anchor="${a}" ${l}>${t}</text>`;
const grs = (x1, y1, x2, y2, w = DK, t = 4) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${w}" stroke-width="${t}" stroke-linecap="round" fill="none"/>`;
const jum = D => D.reduce((a, d) => a + d[1], 0);
/* ---------- carta palang: semuanya dikira daripada data. D: [[nama, nilai, warna]] ----------
   o: {maks, lk: nilai satu senggatan, ufuk, w, h, px, py: label paksi, tekan, tanpa: bahagian yang belum dilukis} */
function carta(D, o = {}) {
  const { maks, lk, ufuk, w = 600, h = 320, px = '', py = '', tekan, tanpa = '' } = o, n = maks / lk, L = D.length, ada = k => !tanpa.includes(k), pnh = ufuk ? 110 : 84, x0 = pnh + (py ? 26 : 0), y1 = h - (px ? 74 : 44), W = w - x0 - 24, H1 = y1 - 18;
  const X = v => x0 + v / maks * W, Y = v => y1 - v / maks * H1, b = (ufuk ? H1 : W) / L, tb = Math.min(b * .62, 74), fs = 24, sg = Array.from({ length: n + 1 }, (_, i) => i * lk);
  const btg = (i, isi) => tekan ? `<g data-i="${i}" role="button" tabindex="0" aria-label="Palang ${D[i][0]}" style="cursor:pointer">${ufuk ? `<rect x="${x0}" y="${18 + i * b}" width="${W}" height="${b}" fill="#fff" fill-opacity="0"/>` : `<rect x="${x0 + i * b}" y="18" width="${b}" height="${H1}" fill="#fff" fill-opacity="0"/>`}${isi}</g>` : isi;
  const palang = D.map(([nm, v, c], i) => { const c0 = (i + .5) * b; return (ada('nama') ? (ufuk ? teks(x0 - 10, 18 + c0 + 8, nm, fs, DK, 'end') : teks(x0 + c0, y1 + 30, nm, fs)) : '') + (v && ada('palang') ? btg(i, ufuk ? `<rect class="plg" data-v="${v}" x="${x0}" y="${18 + c0 - tb / 2}" width="${X(v) - x0}" height="${tb}" fill="${c}" stroke="${DK}" stroke-width="2.5"/>` : `<rect class="plg" data-v="${v}" x="${x0 + c0 - tb / 2}" y="${Y(v)}" width="${tb}" height="${y1 - Y(v)}" fill="${c}" stroke="${DK}" stroke-width="2.5"/>`) : ''); }).join('');
  return `<svg class="gb tgi" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="${tekan ? 'group' : 'img'}" aria-label="Carta palang ${ufuk ? 'mengufuk' : 'mencancang'}">${ada('sg') ? sg.map(v => ufuk ? grs(X(v), 18, X(v), y1, '#D5DEEA', 2) + teks(X(v), y1 + 30, v, fs) : grs(x0, Y(v), w - 24, Y(v), '#D5DEEA', 2) + teks(x0 - 12, Y(v) + 8, v, fs, DK, 'end')).join('') : ''}${palang}${grs(x0, 6, x0, y1)}${grs(x0, y1, w - 8, y1)}<path d="M${x0 - 7} 12l7-10 7 10M${w - 14} ${y1 - 7}l10 7-10 7" fill="none" stroke="${DK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${px && ada('label') ? teks(x0 + W / 2, h - 8, px, fs, '#1668B8') : ''}${py && ada('label') ? teks(0, 0, py, fs, '#1668B8', 'middle', `transform="translate(24 ${18 + H1 / 2}) rotate(-90)"`) : ''}</svg>`;
}
/* ---------- simbol piktograf ---------- */
const SB = {
  orang: '<circle cx="16" cy="7" r="6" fill="#7A3FB0"/><path d="M6 31V21q0-7 10-7t10 7v10z" fill="#7A3FB0"/>',
  lari: '<circle cx="20" cy="5" r="4.5" fill="#1668B8"/><path d="M17 11l-5 9 7 3-2 8M15 13l-8 1M18 13l6 6 5-2M12 20l-7 5" fill="none" stroke="#1668B8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  hati: '<path d="M16 29C-6 14 6 0 16 9 26 0 38 14 16 29z" fill="#E0485A"/>'
};
const sim = (s, z = 38) => `<svg width="${z}" height="${z}" viewBox="0 0 32 32" aria-hidden="true">${SB[s]}</svg>`;
const wakil = (s, t) => `<div class="wkl">${sim(s, 32)} mewakili ${t}</div>`;
// R: [[nama, bilangan simbol]]; akhir: lajur tambahan selepas simbol
const pikto = (R, s, o = {}) => `<table class="pkt">${R.map(([n, k], i) => `<tr data-r="${i}"><th>${n}</th><td data-n="${k}" style="min-width:${o.l || 300}px">${sim(s, o.z).repeat(k)}</td>${o.akhir ? `<td>${o.akhir(i)}</td>` : ''}</tr>`).join('')}</table>`;
const krt = (t, h, l = '') => `<div class="krt" style="${l}"><b class="tjk">${t}</b>${h}</div>`;
const jadual = (A1, B, R) => `<table class="jd"><tr><th>${A1}</th><th>${B}</th></tr>${R.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}</table>`;
// soalan dengan rajah di kiri. Q: [[teks, jawapan, pilihan, petunjuk, rajah kiri baharu?]]
function soalSisi(kiri, Q) {
  let q = 0; const ini = kini, w = papar(`<div class="ss"><div class="sk">${kiri}</div><div class="sn"></div></div>`), n = w.lastElementChild;
  const tanya = () => { const [t, j, p, tip, k] = Q[q]; if (k) w.firstElementChild.innerHTML = k; let kunci = false; n.innerHTML = `<div class="tny" style="font-size:35px">${t}</div>${p.map(x => `<button type="button" class="kad" style="font-size:32px" data-v="${x}">${x}</button>`).join('')}`;
    n.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (kunci) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(tip); } kunci = true; b.classList.add('ok'); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, 1400); } }); };
  tanya();
}
const tekanG = (q, fn) => P.querySelectorAll(q).forEach(g => { const go = () => fn(g, +g.dataset.i); g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } }; });
const kd = (h, c, k = '') => () => { P.querySelector('.kr2').insertAdjacentHTML('beforeend', `<div class="${k}">${h}</div>`); cakap(c); };
const pc = (a, b) => `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 .1em"><i style="font-style:normal;border-bottom:3px solid ${DK};padding:0 .2em">${a}</i><i style="font-style:normal">${b}</i></span>`;
/* ---------- carta pai: sudut sektor tepat ikut nilai. D: [[nama, nilai, warna, label?]] ----------
   Mula di atas, ikut arah jam. o: {s saiz, tekan, sorok: [indeks label yang ditulis "?"], luar: had peratus untuk label di luar} */
function pai(D, { s = 360, tekan = 0, sorok = [], luar = 0, fs = 24, unit = '%' } = {}) {
  const J = jum(D), R = 150, C = 190; let a = 0, kiri = 20, knn = 360, atas = 30; const pt = (t, r) => [C + r * Math.sin(t * 2 * Math.PI), C - r * Math.cos(t * 2 * Math.PI)], lb = [];
  const S = D.map(([nm, v, w], i) => { const n = nm.replace('|', ' '), b = a + v / J, [x1, y1] = pt(a, R), [x2, y2] = pt(b, R), t = (a + b) / 2, h = v / J, kecil = Array.isArray(luar) ? luar.includes(i) : h * 100 < luar, nl = sorok.includes(i) ? '?' : v + unit, wr = /^#(1|2|3|7|8E)/.test(w) ? '#fff' : DK;
    if (kecil) { const [ax, ay] = pt(t, R + 14), k = t > .5, T = `${n} ${nl}`, W = T.length * fs * .6 + 12; kiri = Math.min(kiri, k ? ax - W : ax); knn = Math.max(knn, k ? ax : ax + W); atas = Math.min(atas, ay - fs - 2); lb.push(grs(...pt(t, R * .8), ax, ay, DK, 3) + teks(ax + (k ? -8 : 8), ay + 2, T, fs, DK, k ? 'end' : 'start')); }
    else { const [lx, ly] = pt(t, R * (h > .5 ? .47 : h > .3 ? .55 : h < .17 ? .69 : .63)), N = nm.split('|'); lb.push(N.map((x, q) => teks(lx, ly - 3 - (N.length - 1 - q) * fs, x, fs, wr)).join('') + teks(lx, ly + fs, nl, fs + 2, wr)); }
    a = b;
    return `<path data-i="${i}" data-v="${v}" d="M${C} ${C}L${x1.toFixed(2)} ${y1.toFixed(2)}A${R} ${R} 0 ${v / J > .5 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}z" fill="${w}" stroke="#fff" stroke-width="4" stroke-linejoin="round" ${tekan ? `role="button" tabindex="0" aria-label="Sektor ${n}" style="cursor:pointer"` : ''}/>`; });
  const W = knn - kiri, T = 350 - atas; // lebar dan tinggi ikut label di luar
  return `<svg class="gb pai" width="${(s * W / 380).toFixed(1)}" height="${(s * T / 380).toFixed(1)}" viewBox="${kiri.toFixed(1)} ${atas.toFixed(1)} ${W.toFixed(1)} ${T.toFixed(1)}" role="${tekan ? 'group' : 'img'}" aria-label="Carta pai" style="overflow:visible">${S.join('')}<g pointer-events="none">${lb.join('')}</g></svg>`;
}
/* ---------- kira julat, mod, median dan min daripada [[nilai, kekerapan]] ---------- */
const senarai = K => K.flatMap(([v, k]) => Array(k).fill(v)).sort((a, b) => a - b);
const stat = K => { const S = senarai(K), n = S.length, m = Math.max(...K.map(k => k[1])); return { n, jumlah: +S.reduce((a, b) => a + b, 0).toFixed(3), julat: +(S[n - 1] - S[0]).toFixed(3), mod: K.filter(k => k[1] === m).map(k => k[0]), median: n % 2 ? S[(n - 1) / 2] : +((S[n / 2 - 1] + S[n / 2]) / 2).toFixed(3), min: +(S.reduce((a, b) => a + b, 0) / n).toFixed(3) }; };
const dt = (S, t = x => x, k = () => '') => `<div class="dt">${S.map((v, i) => `<span class="${k(i, v)}">${t(v)}</span>`).join('')}</div>`;
const jdT = (R, on = {}) => `<table class="jd">${R.map((r, i) => `<tr>${r.map((x, j) => `<t${j && i ? 'd' : 'h'}${on[i + ',' + j] ? ` class="${on[i + ',' + j]}"` : ''}>${x}</t${j && i ? 'd' : 'h'}>`).join('')}</tr>`).join('')}</table>`;
/* ---------- data buku teks (permainan berjenama digantikan dengan nama umum) ---------- */
const CB = [['Bas', 52, '#3B6BC4'], ['Jalan kaki', 14, '#F9A64A'], ['Basikal', 22, '#6CC04A'], ['Kereta', 12, '#FFD23F']];
const ML = [['Congkak', 35, '#8E5BD0'], ['Catur', 22.5, '#8FD3F5'], ['Dam', 17.5, '#FFE03A'], ['Ludo', 15, '#F2808C'], ['Sudoku', 10, '#A6CE39']];
const JB = [['Fiksyen', 15, '#3B6BC4'], ['Bukan|fiksyen', 9, '#F9A64A'], ['Komik', 6, '#C9D1DC']];
const SU = [['Bola sepak', 60, '#2F8A3A'], ['Hoki', 20, '#F7A6C8'], ['Pingpong', 5, '#8FD3F5'], ['Badminton', 15, '#B79ADB']];
const WN = [['Merah', 10, '#F2606E'], ['Biru', 8, '#3B6BC4'], ['Hijau', 8, '#6CC04A'], ['Kuning', 5, '#FFE03A'], ['Hitam', 5, '#23304A'], ['Putih', 4, '#EEF1F6']];
const KS = [['10 kg', 20, '#3B6BC4'], ['12 kg', 30, '#F9A64A'], ['14 kg', 40, '#C9D1DC'], ['16 kg', 10, '#FFE03A']];
const GG = [['1 gasing', 10, '#8FD3F5'], ['2 gasing', 20, '#F9A64A'], ['3 gasing', 30, '#C9D1DC'], ['4 gasing', 40, '#FFD23F']];
const PJ = [['Mangga', 13, '#FFE03A'], ['Anggur', 25, '#B79ADB'], ['Strawberi', 22, '#F2808C'], ['Kiwi', 20, '#A6CE39']];
const JM = [['7 jam', 30, '#8FD3F5'], ['6 jam', 40, '#F2808C'], ['5 jam', 20, '#A6CE39'], ['1 jam', 10, '#B79ADB']];
// set data [[nilai, kekerapan]]
const DS = { derma: [[10, 1], [12, 4], [15, 3], [20, 2], [25, 1]], larian: [[23, 1], [25, 2], [26, 4], [28, 1], [29, 1]], saku: [[4, 2], [5, 4], [6, 1], [7, 3]], kitar: [[10, 2], [12, 3], [14, 4], [16, 1]], sukan: [[45, 2], [60, 2], [75, 6]], panah: [[1, 5], [2, 1], [3, 3], [4, 1]], gasing: [[1, 1], [2, 2], [3, 3], [4, 4]], tinggi: [[1.15, 1], [1.25, 6], [1.3, 3]], kuiz: [[100, 1], [95, 4], [90, 2], [85, 2], [80, 1]], botol: [[500, 4], [750, 3], [800, 2]], derma2: [[4, 6], [5, 2], [6, 2]], simpan: [[10, 1], [15, 4], [20, 3], [25, 2]], tabung: [[.5, 2], [1, 5], [1.5, 3]], alam: [[60, 3], [62, 4], [68, 2], [70, 1]], jam: [[1, 1], [5, 2], [6, 4], [7, 3]], dadu: [[1, 2], [2, 1], [3, 3], [4, 2], [5, 1], [6, 1]] };
const WC = ['#F9C46B', '#FFE03A', '#6CC04A', '#F2606E', '#B79ADB'];
const plg = (k, tj, px, py, u = '', o = {}) => krt(tj, carta(DS[k].map(([v, n], i) => [u + v, n, WC[i]]), { maks: 5, lk: 1, w: 540, h: 330, px, py, ...o }));
const LR = o => krt('Rekod Masa Larian Merentas Desa', pikto(DS.larian.map(([v, n]) => [v + ' minit', n]), 'orang', { l: 220, z: 36 }) + wakil('orang', '1 orang'), o);
const KSP = () => krt('Bahan Kitar Semula yang Dikumpulkan', pai(KS, { s: 340, luar: 11 }));
/* pangkah dari kedua-dua hujung sehingga tinggal data di tengah */
function pangkah(S, t, u, tamat) {
  let j = 0; const n = S.length, b = Math.floor((n - 1) / 2), W = papar(`<div></div>`), B0 = papar('<button type="button" class="bt u" id="pk">Pangkah kedua-dua hujung</button>'), l = () => { W.innerHTML = dt(S, t, i => i < j || i >= n - j ? 'p' : j === b ? 'm' : ''); }; l();
  B0.onclick = () => { j++; ton(480 + j * 60); l(); if (j < b) return cakap(`Tinggal ${n - 2 * j} data.`); B0.remove(); tamat(); };
}

/* ==================== SLAID ==================== */
const A = {
/* ---------- 1 Carta pai ---------- */
pBaca: { tj: 'Cara Murid ke Sekolah', sp: '8.1.1', hlm: 251, c: 'Tekan setiap sektor. Baca datanya.', m() {
  const b = new Set(); papar(`<div class="ss" style="gap:44px">${krt('Cara Murid SK Budi ke Sekolah', pai(CB, { tekan: 1, luar: [1, 3], s: 372 }))}<div class="kr2">${CB.map(() => '<div style="min-width:380px;color:#8A94A6">?</div>').join('')}</div></div>`);
  tekanG('.pai path[role=button]', (g, i) => { const [n, v] = CB[i], d = P.querySelectorAll('.kr2>div')[i]; P.querySelectorAll('.pai path[data-i]').forEach(x => x.setAttribute('stroke', x === g ? DK : '#fff')); g.parentNode.insertBefore(g, g.parentNode.querySelector('g')); d.style.color = ''; d.textContent = `${n}: ${v}%`; b.add(i); ton(420 + v * 6); if (b.size === 4 && !P.querySelector('.hasil')) { P.querySelector('.kr2').insertAdjacentHTML('beforeend', '<div class="hasil">52 + 14 + 22 + 12 = 100%</div>'); siap('Jumlah peratusan mesti 100%.'); } else cakap(i ? `${n}, ${v}%.` : 'Bas, 52%. Lebih daripada separuh!'); });
} },
pHilang: { tj: 'Cari Peratusan yang Hilang', sp: '8.1.1', hlm: 252, c: '80 orang murid. Berapa peratus ludo?', m() {
  const g = k => pai(ML, { luar: [4], s: 372, sorok: k ? [] : [3] }); belajar([() => papar(`<div class="ss" style="gap:40px">${krt('Aktiviti Masa Lapang 80 Orang Murid', `<div id="gp">${g(0)}</div>`)}<div class="kr2" style="min-width:480px"><div>Jumlah semua: 100%</div></div></div>`), kd('35 + 22.5 + 17.5 + 10 = 85', 'Jumlahkan yang diketahui.'), () => { kd('100% − 85% = 15%', '', 'hasil')(); $('#gp').innerHTML = g(1); cakap('Semak: jumlah semua sektor 100%.'); }]);
} },
pBilang: { tj: 'Peratus kepada Bilangan', sp: '8.1.1', hlm: 252, c: 'Berapa orang bermain congkak?', m() {
  belajar([() => papar(`<div class="ss" style="gap:40px">${krt('Aktiviti Masa Lapang 80 Orang Murid', pai(ML, { luar: [4], s: 372 }))}<div class="kr2" style="min-width:480px"><div>Paling tinggi: congkak, 35%</div></div></div>`), kd('35% daripada 80 orang', '"daripada" bermaksud darab.'), kd(`= ${pc(35, 100)} × 80`, '35% ialah 35 perseratus.'), kd('= 28 orang', '35 × 80 = 2 800. Bahagi 100.', 'hasil'), kd(`Sudoku: ${pc(10, 100)} × 80 = 8 orang`, '10% daripada 80 orang.', 'hasil')]);
} },
pKomik: { tj: 'Bilangan kepada Peratus', sp: '8.1.1', hlm: 253, c: 'Carta ini menunjukkan bilangan murid.', m() {
  belajar([() => papar(`<div class="ss" style="gap:40px">${krt('Jenis Buku Kegemaran Murid', pai(JB, { s: 372, unit: '' }))}<div class="kr2" style="min-width:480px"><div>Dicari: peratusan komik</div></div></div>`), kd('Jumlah: 15 + 9 + 6 = 30', 'Cari jumlah murid dahulu.'), kd(`Pecahan komik: ${pc(6, 30)}`, '6 daripada 30 orang.'), kd(`${pc(6, 30)} × 100% = 20%`, 'Darab dengan 100%.', 'hasil'), () => cakap('Fiksyen dan bukan fiksyen: 100% − 20% = 80%')]);
} },
pCuba: { tj: 'Cuba Ini', sp: '8.1.1', hlm: 253, c: 'Baca tajuk dan sektor.', m() {
  const a = krt('Sukan yang Diminati oleh 200 Orang Murid', pai(SU, { s: 372, luar: [2, 3], sorok: [2] })), b = krt('Warna Kegemaran', pai(WN, { luar: [4, 5], s: 372, unit: '' }));
  soalSisi(a, [['Berapakah peratusan pemain pingpong?', '5%', ['5%', '15%', '95%'], '100 − 60 − 20 − 15'], ['Bilangan pemain hoki?', '40 orang', ['20 orang', '40 orang', '80 orang'], '20% daripada 200'], ['Beza pingpong dengan badminton?', '20 orang', ['10 orang', '20 orang', '40 orang'], '30 orang − 10 orang'], ['Peratusan peminat warna merah?', '25%', ['10%', '25%', '40%'], '10 daripada 40 orang', b], ['Peminat warna hitam 12.5%?', 'ya', ['ya', 'tidak'], '5/40 × 100% = 12.5%']]);
} },
ingat1: { tj: 'Ingat!', sp: '8.1.1', hlm: 251, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Carta pai</mark> data dalam bentuk bulatan</span>', '<span>Jumlah peratusan mesti <mark>100%</mark></span>', `<span style="font-size:32px">Bilangan: ${pc(35, 100)} × 80 = 28</span>`, `<span style="font-size:32px">Peratus: ${pc(6, 30)} × 100% = 20%</span>`]); P.querySelector('.ingat').style.gap = 0; } },
/* ---------- 2 Kekerapan, mod dan julat ---------- */
mDerma: { tj: 'Kekerapan, Mod dan Julat', sp: '8.2.1', hlm: 254, c: 'Wang derma daripada 11 orang.', m() {
  const t = o => jdT([['Wang derma', 'Bilangan penderma'], ...DS.derma.map(([v, k]) => [`RM${v}`, k])], o);
  belajar([() => papar(`<div class="ss" style="gap:44px"><div id="jt">${t({})}</div><div class="kr2" style="min-width:560px"><div>Kekerapan: bilangan sesuatu nilai</div></div></div>`), () => { $('#jt').innerHTML = t({ '2,0': 'md', '2,1': 'md' }); kd('RM12: kekerapan 4, paling tinggi', 'RM12 paling kerap muncul.')(); }, kd('Mod ialah RM12', 'Mod ialah RM12, bukan 4!', 'hasil'), () => { $('#jt').innerHTML = t({ '1,0': 'mn', '5,0': 'mx' }); kd('Terkecil RM10, terbesar RM25', 'Nilai minimum dan nilai maksimum.')(); }, kd('Julat: RM25 − RM10 = RM15', 'Julat ialah perbezaan nilai terbesar dengan terkecil.', 'hasil')]);
} },
mBina: { tj: 'Jadikan Mod 12', sp: '8.2.1', hlm: 254, c: 'Isi tiga petak supaya modnya 12.', m() {
  const S = [14, 13, 13, null, 15, 12, null, 13, null, 10, 15]; let k = false; const ini = kini, W = papar('<div></div>'), J = papar('<div></div>'), B0 = papar(`<div class="baris" style="gap:12px">${[10, 11, 12, 13, 14, 15].map(v => `<button type="button" class="kad" data-v="${v}" style="width:104px;padding:10px 0">${v}</button>`).join('')}</div>`); let I = [];
  const l = () => { let z = 0; const T = S.map(x => x ?? I[z++] ?? null), h = T.indexOf(null); W.innerHTML = dt(T, v => v ?? '?', (i, v) => v === null ? 'kos' + (i === h ? ' kini' : '') : v === 12 ? 'mod0' : ''); const kk = [10, 11, 12, 13, 14, 15].map(v => T.filter(x => x === v).length); J.innerHTML = jdT([['nombor', 10, 11, 12, 13, 14, 15], ['kekerapan', ...kk]], kk[2] > kk[3] ? { '1,3': 'md' } : {}); return T; }; l();
  B0.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (k) return; I.push(+b.dataset.v); ton(480 + I.length * 70); l(); if (I.length < 3) return; if (I.every(x => x === 12)) { k = true; B0.outerHTML = H('Mod 12. Julat: 15 − 10 = 5'); return siap('12 muncul 4 kali. 13 muncul 3 kali.'); } k = true; silap('12 mesti lebih kerap daripada 13.'); setTimeout(() => { if (kini === ini) { k = false; I = []; l(); } }, 1700); });
} },
mKuiz: { tj: 'Cuba Ini', sp: '8.2.1', hlm: 258, c: 'Cari nilai terbesar dan terkecil.', m() {
  const t = krt('Markah Kuiz', jdT([['Kelas', 'Kuiz 1', 'Kuiz 2'], ['Alfa', 78, 92], ['Beta', 82, 90], ['Sigma', 86, 91], ['Teta', 80, 88]])), sk = krt('Masa Bersukan', pikto([['45 minit', 1], ['60 minit', 1], ['75 minit', 3]], 'lari', { l: 230, z: 42 }) + wakil('lari', '2 orang murid')), pn = plg('panah', 'Pungutan Mata 10 Orang Pemanah', 'Mata', 'Bilangan pemanah');
  soalSisi(t, [['Julat markah kuiz 1?', '8', ['4', '8', '86'], '86 − 78'], ['Julat markah kuiz 2?', '4', ['4', '8', '14'], '92 − 88'], ['Mod masa bersukan?', '75 minit', ['3 minit', '45 minit', '75 minit'], 'Simbol paling banyak.', sk], ['Julat masa bersukan?', '30 minit', ['15 minit', '30 minit', '75 minit'], '75 − 45'], ['Mod mata pemanah?', '1 mata', ['1 mata', '3 mata', '5 mata'], 'Palang paling tinggi. Baca paksi mengufuk.', pn]]);
} },
ingat2: { tj: 'Ingat!', sp: '8.2.1', hlm: 254, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Kekerapan</mark> bilangan sesuatu nilai</span>', '<span><mark>Mod</mark> nilai yang paling kerap muncul</span>', '<span><mark>Julat</mark> nilai terbesar tolak nilai terkecil</span>', '<span>10, 12, 12, 15: mod 12, julat 15 − 10 = 5</span>']); } },
/* ---------- 3 Median ---------- */
dSusun: { tj: 'Cari Data di Tengah', sp: '8.2.1', hlm: 255, c: 'Susun menaik. Tekan yang paling kecil.', m() {
  const D = [26, 23, 25, 25, 26, 28, 26, 29, 26], U = [...D].sort((a, b) => a - b), ada = []; const T0 = papar('<div class="tny" style="font-size:34px">Masa larian merentas desa (minit)</div>'), A1 = papar(`<div class="dt">${D.map((v, i) => `<button type="button" class="dk" data-i="${i}">${v}</button>`).join('')}</div>`), B1 = papar('<div></div>'), l = () => { B1.innerHTML = dt(U.map((v, i) => i < ada.length ? v : null), v => v ?? '?', (i, v) => v === null ? 'kos' + (i === ada.length ? ' kini' : '') : ''); }; l();
  A1.querySelectorAll('.dk').forEach(b => b.onclick = () => { const v = D[+b.dataset.i]; if (b.disabled) return; if (v !== U[ada.length]) { goyang(b); return silap('Ada yang lebih kecil.'); } ada.push(v); b.disabled = true; b.style.visibility = 'hidden'; ton(400 + ada.length * 40); l(); if (ada.length < 9) return; A1.remove(); B1.remove(); cakap('Sudah tersusun. Pangkah dari hujung.'); pangkah(U, x => x, 'minit', () => { papar(H('Median ialah 26 minit')); siap('Data kelima, tepat di tengah-tengah.'); }); });
} },
dGenap: { tj: 'Dua Data di Tengah', sp: '8.2.1', hlm: 256, c: '10 orang murid. Pangkah dari hujung.', m() {
  papar('<div class="tny" style="font-size:34px">Wang saku harian (RM)</div>'); pangkah(senarai(DS.saku), x => x, 'RM', () => { papar(H(`Median = ${pc('RM5 + RM5', 2)} = ${pc('RM10', 2)} = RM5`)); siap('Dua data di tengah: cari puratanya.'); });
} },
dBeza: { tj: 'Tengah yang Berbeza', sp: '8.2.1', hlm: 257, c: 'Jisim bahan kitar semula 10 orang murid.', m() {
  papar('<div class="tny" style="font-size:34px">Jisim bahan kitar semula (kg)</div>'); pangkah(senarai(DS.kitar), x => x, 'kg', () => { papar(H(`Median = ${pc('12 + 14', 2)} = ${pc('26', 2)} = 13 kg`)); siap('13 berada di antara 12 dengan 14.'); });
} },
dCuba: { tj: 'Cuba Ini', sp: '8.2.1', hlm: 263, c: 'Susun data dahulu.', m() {
  const bt = krt('Isi Padu Botol Air 9 Orang Murid (mℓ)', `<div style="display:grid;grid-template-columns:repeat(3,120px);gap:10px">${[800, 750, 500, 750, 500, 800, 750, 500, 500].map(v => `<span class="lb" style="min-width:0;background:#DDF1FF;font-size:34px">${v}</span>`).join('')}</div>`), pn = plg('panah', 'Pungutan Mata 10 Orang Pemanah', 'Mata', 'Bilangan pemanah'), jt = krt('Derma Jogaton', pikto([['RM4', 3], ['RM5', 1], ['RM6', 1]], 'hati', { l: 230, z: 42 }) + wakil('hati', '2 orang')), sp = plg('simpan', 'Wang Simpanan Bulanan', 'Nilai simpanan', 'Bilangan murid', 'RM');
  soalSisi(bt, [['Median isi padu?', '750 mℓ', ['500 mℓ', '750 mℓ', '800 mℓ'], '500 ada 4. Data kelima?'], ['Median mata pemanah?', '1.5', ['1', '1.5', '2'], 'Data ke-5 ialah 1, ke-6 ialah 2.', pn], ['Median derma?', 'RM4', ['RM4', 'RM4.50', 'RM5'], '6 orang RM4, 2 orang RM5, 2 orang RM6.', jt], ['Median wang simpanan?', 'RM17.50', ['RM15', 'RM17.50', 'RM20'], 'Data ke-5 RM15, ke-6 RM20.', sp]]);
} },
ingat3: { tj: 'Ingat!', sp: '8.2.1', hlm: 255, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Median</mark> data di tengah-tengah</span>', '<span><mark>Susun</mark> data secara menaik atau menurun dahulu</span>', '<span>23, 25, 25, 26, <mark>26</mark>, 26, 26, 28, 29</span>', `<span style="font-size:32px">Dua data di tengah: ${pc('12 + 14', 2)} = 13</span>`]); } },
/* ---------- 4 Min ---------- */
nLarian: { tj: 'Min Masa Larian', sp: '8.2.1', hlm: 255, c: 'Min dikenali juga sebagai purata.', m() {
  belajar([() => papar(`<div class="ss" style="gap:36px">${LR()}<div class="kr2" style="min-width:580px"><div>Min = ${pc('jumlah nilai data', 'bilangan data')}</div></div></div>`), kd('1 × 23 = 23 &nbsp; 2 × 25 = 50 &nbsp; 4 × 26 = 104', 'Darab nilai dengan bilangan orang.'), kd('23 + 50 + 104 + 28 + 29 = 234', 'Jumlah masa semua peserta.'), kd('1 + 2 + 4 + 1 + 1 = 9 orang', 'Bilangan peserta.'), kd(`Min = ${pc(234, 9)} = 26 minit`, 'Jumlah minit bahagi bilangan murid.', 'hasil')]);
} },
nSaku: { tj: 'Min daripada Carta Palang', sp: '8.2.1', hlm: 256, c: 'Tekan setiap palang untuk jumlahkan.', m() {
  const b = new Set(), K = DS.saku; papar(`<div class="ss" style="gap:36px">${plg('saku', 'Wang Saku Harian', 'Nilai wang', 'Bilangan murid', 'RM', { tekan: 1 })}<div class="kr2 k6" style="min-width:480px">${K.map(() => '<div style="min-width:380px;color:#8A94A6">?</div>').join('')}</div></div>`);
  tekanG('.tgi g[role=button]', (g, i) => { const [v, k] = K[i], d = P.querySelectorAll('.kr2>div')[i]; P.querySelectorAll('.plg').forEach(x => x.setAttribute('stroke-width', x === g.querySelector('.plg') ? 8 : 2.5)); d.style.color = ''; d.textContent = `${k} orang × RM${v} = RM${k * v}`; b.add(i); ton(460 + i * 70); cakap(`${k} orang membawa RM${v}.`); if (b.size === 4 && !P.querySelector('.hasil')) { const s = stat(K); P.querySelector('.kr2').insertAdjacentHTML('beforeend', `<div>8 + 20 + 6 + 21 = ${s.jumlah}</div><div class="hasil">Min = ${pc(s.jumlah, s.n)} = ${s.min}, iaitu RM5.50</div>`); siap('Purata wang saku seorang murid.'); } });
} },
nKitar: { tj: 'Min daripada Carta Pai', sp: '8.2.1', hlm: 257, c: '10 orang murid. Cari bilangan dahulu.', m() {
  const t = k => jdT([['Jisim', '10 kg', '12 kg', '14 kg', '16 kg'], ['Peratus', '20%', '30%', '40%', '10%'], ...(k ? [['Bilangan', 2, 3, 4, 1]] : [])]);
  belajar([() => papar(`<div class="ss" style="gap:30px">${KSP()}<div class="kr2" style="min-width:600px;justify-items:stretch"><div id="jt" style="background:none;padding:0">${t(0)}</div></div></div>`), () => { $('#jt').innerHTML = t(1); cakap('20% daripada 10 orang ialah 2 orang.'); }, kd('20 + 36 + 56 + 16 = 128 kg', '2 × 10, 3 × 12, 4 × 14, 1 × 16'), kd(`Min = ${pc(128, 10)} = 12.8 kg`, '128 ÷ 10 = 12.8', 'hasil'), () => cakap('Mod 14 kg, median 13 kg, min 12.8 kg.')]);
} },
nCuba: { tj: 'Cuba Ini', sp: '8.2.1', hlm: 258, c: 'Jumlah nilai bahagi bilangan data.', m() {
  const pn = plg('panah', 'Pungutan Mata 10 Orang Pemanah', 'Mata', 'Bilangan pemanah'), gg = krt('Bilangan Gasing 10 Orang Murid', pai(GG, { s: 380, luar: 11, fs: 22 }));
  soalSisi(pn, [['Jumlah mata semua pemanah?', '20', ['10', '20', '25'], '5 + 2 + 9 + 4'], ['Min mata pemanah?', '2', ['1', '2', '2.5'], '20 ÷ 10'], ['Berapa orang ada 4 gasing?', '4 orang', ['4 orang', '16 orang', '40 orang'], '40% daripada 10 orang', gg], ['Min bilangan gasing?', '3', ['2.5', '3', '4'], '1 + 4 + 9 + 16 = 30'], ['Julat dan mod gasing?', 'julat 3, mod 4', ['julat 3, mod 4', 'julat 4, mod 3'], '4 − 1 = 3. 40% paling tinggi.']]);
} },
ingat4: { tj: 'Ingat!', sp: '8.2.1', hlm: 255, c: 'Salin dalam buku.', m() { ingat([`<span style="font-size:32px"><mark>Min</mark> = ${pc('jumlah nilai data', 'bilangan data')}</span>`, '<span>Min dikenali juga sebagai <mark>purata</mark></span>', '<span>Jumlah: (2 × 4) + (4 × 5) + (1 × 6) + (3 × 7) = 55</span>', `<span style="font-size:32px">Min: ${pc(55, 10)} = 5.5</span>`]); } },
/* ---------- 5 Selesaikan masalah ---------- */
sTinggi: { tj: 'Tinggi 10 Orang Murid', sp: '8.3.1', hlm: 259, c: 'Cari julat, mod dan median (meter).', m() {
  const A0 = [1.25, 1.25, 1.25, 1.3, 1.15, 1.3, 1.25, 1.25, 1.3, 1.25], S = senarai(DS.tinggi), t = v => v.toFixed(2); let e; const l = k => { e.innerHTML = dt(S, t, k); };
  belajar([() => { e = papar(`<div class="t2">${dt(A0, t)}</div>`); papar('<div class="kr2" style="justify-items:center"></div>'); }, () => { l(() => ''); cakap('Susun data secara menaik.'); }, () => { l(i => i === 0 ? 'min0' : i === 9 ? 'max0' : ''); kd('Julat = 1.30 m − 1.15 m = 0.15 m', 'Tinggi maksimum tolak tinggi minimum.', 'hasil')(); }, () => { l((i, v) => v === 1.25 ? 'mod0' : ''); kd('Mod = 1.25 m', '1.25 m muncul 6 kali.', 'hasil')(); }, () => { l(i => i === 4 || i === 5 ? 'm' : ''); kd(`Median = ${pc('1.25 + 1.25', 2)} = 1.25 m`, 'Data kelima dan data keenam.', 'hasil')(); }]);
} },
sKuiz: { tj: 'Kuiz 10 Orang Peserta', sp: '8.3.1', hlm: 260, c: 'Baca carta. Cari satu demi satu.', m() {
  belajar([() => papar(`<div class="ss" style="gap:30px">${plg('kuiz', 'Markah Kuiz Sains', 'Markah', 'Bilangan peserta')}<div class="kr2 k6" style="min-width:590px"><div>Cari julat, mod, min dan median</div></div></div>`), kd('Julat = 100 − 80 = 20', 'Markah maksimum tolak markah minimum.', 'hasil'), kd('Mod = 95 markah', '4 orang mendapat 95.', 'hasil'), kd('100 + 380 + 180 + 170 + 80 = 910', '1 × 100, 4 × 95, 2 × 90, 2 × 85, 1 × 80'), kd(`Min = ${pc(910, 10)} = 91`, 'Jumlah markah bahagi 10 orang.', 'hasil'), kd(`Median = ${pc('95 + 90', 2)} = 92.5`, 'Data kelima 95, data keenam 90.', 'hasil')]);
} },
sJeli: { tj: 'Jeli dalam Bekas', sp: '8.3.1', hlm: 261, c: 'Nombor dalam carta ialah bilangan jeli.', m() {
  belajar([() => papar(`<div class="ss" style="gap:40px">${krt('Perisa Jeli di dalam Sebuah Bekas', pai(PJ, { s: 372, unit: '' }))}<div class="kr2" style="min-width:500px"><div>Cari peratusan kiwi dan min</div></div></div>`), kd('20 + 13 + 25 + 22 = 80 biji', 'Jumlahkan semua jeli.'), kd(`Kiwi: ${pc(20, 80)} × 100% = 25%`, 'Suku daripada bulatan. Betul!', 'hasil'), kd('Ada 4 perisa jeli', 'Berapa jenis perisa?'), kd(`Min = ${pc(80, 4)} = 20 biji`, 'Jumlah jeli bahagi bilangan perisa.', 'hasil')]);
} },
sDadu: { tj: 'Lontar Dadu', sp: '8.3.1', hlm: 264, c: 'Lontar 10 kali. Catat kekerapan.', m() {
  const D = [2, 3, 3, 4, 4, 1, 6, 3, 5, 1], TT = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] }, dd = n => n ? `<svg width="80" height="80" viewBox="0 0 80 80" role="img" aria-label="Dadu ${n}">${TT[n].map(([x, y]) => `<circle cx="${16 + x * 24}" cy="${16 + y * 24}" r="8.5" fill="${n === 1 ? '#E0303F' : DK}"/>`).join('')}</svg>` : '<span style="font-size:52px;font-weight:900">?</span>'; let n = 0;
  const W = papar(`<div class="baris" style="gap:26px"><span class="dadu" id="dd" style="display:grid;place-items:center">${dd(0)}</span><button type="button" class="bt u" id="lp">Lontar</button></div>`), R = papar('<div></div>'), J = papar('<div style="background:#fff;border-radius:16px;padding:4px"></div>');
  const l = () => { R.innerHTML = dt(D.map((v, i) => i < n ? v : null), v => v ?? '&nbsp;', (i, v) => v === null ? 'kos' : ''); J.innerHTML = jdT([['nombor pada dadu', 1, 2, 3, 4, 5, 6], ['kekerapan', ...[1, 2, 3, 4, 5, 6].map(v => D.slice(0, n).filter(x => x === v).length)]], n === 10 ? { '1,3': 'md', '0,3': 'md' } : {}); }; l();
  $('#lp').onclick = () => { if (n > 9) return; n++; $('#dd').innerHTML = dd(D[n - 1]); ton(400 + n * 45); l(); if (n < 10) return cakap(`Lontaran ${n}: dapat ${D[n - 1]}.`); W.remove(); let q = 0; const Q = [['Julat?', '5', ['5', '6', '9'], '6 − 1'], ['Mod?', '3', ['1', '3', '6'], 'Kekerapan paling tinggi.'], ['Median?', '3', ['3', '3.5', '4'], '1, 1, 2, 3, 3, 3, 4, 4, 5, 6'], ['Min?', '3.2', ['3', '3.2', '3.5'], 'Jumlah 32. Bahagi 10.']], ini = kini, G = papar('<div class="baris" style="gap:18px"></div>'); let k = false;
    const t = () => { k = false; G.innerHTML = `<span class="tny" style="min-width:190px">${Q[q][0]}</span>` + Q[q][2].map(v => `<button type="button" class="kad" data-v="${v}">${v}</button>`).join(''); G.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (k) return; if (b.dataset.v !== Q[q][1]) { goyang(b); return silap(Q[q][3]); } k = true; b.classList.add('ok'); if (++q === 4) { G.innerHTML = H('julat 5, mod 3, median 3, min 3.2'); siap('Sekarang cuba dengan dadu sebenar!'); } else { betul(); setTimeout(() => { if (kini === ini) t(); }, 1200); } }); }; t(); cakap('Sekarang jawab empat soalan.'); };
} },
sCuba: { tj: 'Cuba Ini', sp: '8.3.1', hlm: 262, c: 'Baca carta dengan teliti.', m() {
  const tb = krt('Wang Tabungan Syira dalam 10 Hari', jdT([['Wang', 'RM0.50', 'RM1', 'RM1.50'], ['Hari', 2, 5, 3]])), al = plg('alam', 'Markah Kuiz Alam Sekitar', 'Markah', 'Bilangan murid'), jm = krt('Jam Belajar Seminggu, 10 Orang Murid', pai(JM, { s: 380, luar: 11 }));
  soalSisi(tb, [['Min wang tabungan?', 'RM1.05', ['RM1', 'RM1.05', 'RM10.50'], '1 + 5 + 4.50 = 10.50'], ['Median markah sama dengan 62?', 'ya', ['ya', 'tidak'], '3 orang 60, 4 orang 62. Data ke-5 dan ke-6?', al], ['Min markah kuiz?', '63.4', ['62', '63.4', '65'], '180 + 248 + 136 + 70 = 634'], ['Min jam belajar?', '5.6 jam', ['4.75 jam', '5.6 jam', '6 jam'], '1 + 10 + 24 + 21 = 56', jm], ['Murid 7 jam kepada jumlah murid?', '3 : 10', ['3 : 7', '3 : 10', '7 : 10'], '30% daripada 10 orang ialah 3']]);
} },
ingat5: { tj: 'Ingat!', sp: '8.3.1', hlm: 259, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Mod</mark> paling kerap</span> <span><mark>Julat</mark> terbesar tolak terkecil</span>', '<span><mark>Median</mark> data di tengah selepas disusun</span>', '<span><mark>Min</mark> jumlah nilai bahagi bilangan data</span>', '<span>Carta pai: tukar <mark>peratus</mark> kepada bilangan dahulu</span>']); } }
};
/* ==================== SUBTOPIK (ikut tajuk kecil buku teks) ==================== */
const SUB = [
  { nama: 'Tafsir Carta Pai', w: '#8FD8F7', i: pai([['', 35, '#3B6BC4'], ['', 40, '#FFD23F'], ['', 25, '#6CC04A']], { s: 58, unit: '' }).replace(/<g pointer.*<\/g>/, ''), s: ['pBaca', 'pHilang', 'pBilang', 'pKomik', 'pCuba', 'ingat1'] },
  { nama: 'Kekerapan, Mod dan Julat', w: '#FFC4D6', i: '10, 12, 12', s: ['mDerma', 'mBina', 'mKuiz', 'ingat2'] },
  { nama: 'Median', w: '#BFE8A8', i: '4, 5, 7', s: ['dSusun', 'dGenap', 'dBeza', 'dCuba', 'ingat3'] },
  { nama: 'Min', w: '#E3CCFF', i: '234 ÷ 9', s: ['nLarian', 'nSaku', 'nKitar', 'nCuba', 'ingat4'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['sTinggi', 'sKuiz', 'sJeli', 'sDadu', 'sCuba', 'ingat5'] }
];
mulaNota();
