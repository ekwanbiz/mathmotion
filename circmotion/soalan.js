'use strict';
/* =================== CIRCMOTION · SOALAN BAB 5 BULATAN (Tingkatan 2) =================== */
// Nama global berawalan "bl" / "BL". Satu kemahiran satu ayat arahan (gaya buku teks); kepelbagaian datang daripada jenis soalan.
// Masalah harian ditulis penuh satu per satu (BLK1–BLK3) bersama set nombor yang disemak. *AB* dalam teks menjadi huruf condong.

/* =================== nombor, π dan teks =================== */
const blRibu = s => { const [a, b] = s.split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + (b ? '.' + b : ''); };
const bn = x => blRibu(String(Math.round(x * 1e4) / 1e4));   // ≤ 4 t.p., ribuan dengan ruang
const b2 = x => blRibu((Math.round(x * 100 + 1e-7) / 100).toFixed(2));
const blDp2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
const blV = pi => (pi === 7 ? 22 / 7 : 3.142);
const blS = pi => (pi === 7 ? fr(22, 7) : '3.142');
const blNb = s => `<span style="white-space:nowrap">${s}</span>`;
const blG7 = blNb(`(Guna π = ${fr(22, 7)})`);
const blDua = 'Berikan jawapan betul kepada dua tempat perpuluhan.';
// jawapan bundar hanya jika perlu
const blA = (x, u) => `${blDp2(x) ? bn(x) : b2(x)} ${u}`;
const blEq = (x, u) => (blDp2(x) ? `= ${bn(x)} ${u}` : `= ${b2(x)} ${u} (2 t.p.)`);
const blPi = (pi, x) => `${x == null || blDp2(x) ? '' : blDua + ' '}${blNb(`(Guna π = ${blS(pi)})`)}`;
const blI = s => (typeof s === 'string' ? s.replace(/\*([^*<>]+)\*/g, '<i>$1</i>') : s);

const blRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const blRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const blShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const blDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const blJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcd'[i]})</b> ${b}</span>`).join('')}</span>`;
const blAb = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const blTbl = (kepala, baris) => `<table class="jd"><thead><tr>${kepala.map(k => `<th>${blI(k)}</th>`).join('')}</tr></thead><tbody>${baris.map(b => `<tr>${b.map(c => `<td>${blI(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const QV = { s: [d => ({ q: d.q })] };
const blQ = (o) => GEN_LQ('s', { q: blI(o.q), ans: blI(o.ans), work: o.work.map(blI) }, Object.assign({}, o.fig ? { fig: o.fig } : {}, o.figAns ? { figAns: o.figAns } : {}, o.kind ? { kind: o.kind } : {}));
const blPilih = (L, r, i) => L[i == null ? r.i(0, L.length - 1) : i % L.length](r);

/* =================== rajah (SVG, warna tema, ikut skala) =================== */
const BLR = 100;
const blP = (a, r = BLR) => [+(r * Math.cos(a * Math.PI / 180)).toFixed(2), +(-r * Math.sin(a * Math.PI / 180)).toFixed(2)];
const blAdd = (p, q) => [+(p[0] + q[0]).toFixed(2), +(p[1] + q[1]).toFixed(2)];
const blMul = (p, k) => [+(p[0] * k).toFixed(2), +(p[1] * k).toFixed(2)];
const blRot = (p, d) => { const c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180); return [+(p[0] * c - p[1] * s).toFixed(2), +(p[0] * s + p[1] * c).toFixed(2)]; };
const blXY = p => `${p[0]} ${p[1]}`;
const blSvg = (inner, label, vb = '-150 -140 300 280') => `<svg viewBox="${vb}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${inner}</svg>`;
const blCirc = (c = 'mu', w = 3, r = BLR, o = [0, 0]) => `<circle cx="${o[0]}" cy="${o[1]}" r="${r}" style="fill:none;stroke:var(--${c})" stroke-width="${w}"/>`;
const blTxt = (p, t, c = 'tx', sz = 18) => `<text x="${p[0]}" y="${p[1]}" style="fill:var(--${c});paint-order:stroke;stroke:var(--diag);stroke-width:4px" font-size="${sz}" font-weight="700"${/^[A-Za-zθ]$/.test(t) ? ' font-style="italic"' : ''} font-family="Space Grotesk, sans-serif" text-anchor="middle" dominant-baseline="central">${t}</text>`;
const blDot = (p, c = 'tx', r = 4.5) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" style="fill:var(--${c})"/>`;
const blLn = (p, q, c = 'tx', w = 3, dash) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"${dash ? ' stroke-dasharray="7 6"' : ''}/>`;
const blArcA = (a1, a2, r = BLR) => { const e = blP(a2, r), sp = ((a2 - a1) % 360 + 360) % 360; return `A${r} ${r} 0 ${sp > 180 ? 1 : 0} 0 ${blXY(e)}`; };
const blArc = (a1, a2, r, c, w = 3, o = [0, 0], dash) => { const s = blAdd(blP(a1, r), o), e = blAdd(blP(a2, r), o), sp = ((a2 - a1) % 360 + 360) % 360; return `<path d="M${blXY(s)} A${r} ${r} 0 ${sp > 180 ? 1 : 0} 0 ${blXY(e)}" style="fill:none;stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"${dash ? ' stroke-dasharray="6 5"' : ''}/>`; };
const blFill = (c, op = .28, w = 3) => `style="fill:var(--${c});fill-opacity:${op};stroke:var(--${c})" stroke-width="${w}" stroke-linejoin="round"`;
const blO = (p = [-14, -14]) => blDot([0, 0]) + blTxt(p, 'O');
// tanda sudut tegak di bucu v, sisi ke arah p dan q
const blTegak = (v, p, q, k = 11) => { const u = (a) => { const d = Math.hypot(a[0] - v[0], a[1] - v[1]); return [(a[0] - v[0]) / d * k, (a[1] - v[1]) / d * k]; }, a = u(p), b = u(q); return `<path d="M${blXY(blAdd(v, a))} L${blXY(blAdd(blAdd(v, a), b))} L${blXY(blAdd(v, b))}" style="fill:none;stroke:var(--tx)" stroke-width="2"/>`; };
// anak panah ukuran dengan label
const blUk = (p, q, t, c = 'mu') => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / d, (q[1] - p[1]) / d], n = [-u[1], u[0]], hd = (a, s) => `<path d="M${blXY(a)} L${blXY(blAdd(a, [s * u[0] * 8 + n[0] * 4, s * u[1] * 8 + n[1] * 4]))} L${blXY(blAdd(a, [s * u[0] * 8 - n[0] * 4, s * u[1] * 8 - n[1] * 4]))} Z" style="fill:var(--${c})"/>`; return blLn(p, q, c, 1.6) + hd(p, 1) + hd(q, -1) + blTxt([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], t, 'tx', 16); };

/* ---------- bahagian bulatan (satu bahagian berlabel) ---------- */
const BLBAH = {
  jejari: ['Jejari', ['Garis lurus dari pusat bulatan ke sebarang titik pada lilitan ialah jejari.']],
  diameter: ['Diameter', ['Garis lurus yang menyentuh lilitan dan melalui pusat bulatan ialah diameter.']],
  perentas: ['Perentas', ['Garis lurus yang menyambung dua titik pada lilitan ialah perentas.', 'Garis ini tidak melalui pusat, maka garis ini bukan diameter.']],
  lkMin: ['Lengkok minor', ['Lengkok ialah sebahagian daripada lilitan.', 'Lengkok ini lebih pendek daripada separuh lilitan.']],
  lkMaj: ['Lengkok major', ['Lengkok ialah sebahagian daripada lilitan.', 'Lengkok ini lebih panjang daripada separuh lilitan.']],
  skMin: ['Sektor minor', ['Sektor dibatasi oleh satu lengkok dan dua jejari.', 'Sektor ini lebih kecil daripada separuh bulatan.']],
  skMaj: ['Sektor major', ['Sektor dibatasi oleh satu lengkok dan dua jejari.', 'Sektor ini lebih besar daripada separuh bulatan.']],
  tbMin: ['Tembereng minor', ['Tembereng dibatasi oleh satu lengkok dan satu perentas.', 'Tembereng ini lebih kecil daripada separuh bulatan.']],
  tbMaj: ['Tembereng major', ['Tembereng dibatasi oleh satu lengkok dan satu perentas.', 'Tembereng ini lebih besar daripada separuh bulatan.']]
};
const BLBAHK = Object.keys(BLBAH);
function blBahFig(part, lab, rot, r) {
  const lb = p => blTxt(p, lab, 'pa', 24), op = blP(rot + 180, 18);
  let s = blCirc('mu', 3);
  if (part === 'jejari') { const e = blP(rot); s += blLn([0, 0], e, 'pa', 5) + blDot(e, 'pa') + lb(blAdd(blP(rot, 52), blP(rot + 90, 20))) + blO(op); }
  if (part === 'diameter') { const e = blP(rot), f = blP(rot + 180); s += blLn(f, e, 'pa', 5) + blDot(e, 'pa') + blDot(f, 'pa') + lb(blAdd(blP(rot, 52), blP(rot + 90, 20))) + blO(blP(rot - 90, 18)); }
  if (part === 'perentas') { const sp = r.i(100, 130), e = blP(rot - sp / 2), f = blP(rot + sp / 2); s += blLn(e, f, 'pa', 5) + blDot(e, 'pa') + blDot(f, 'pa') + lb(blP(rot, 100 * Math.cos(sp / 2 * Math.PI / 180) - 20)) + blO(op); }
  if (part === 'lkMin' || part === 'lkMaj') { const sp = part === 'lkMin' ? r.i(90, 140) : r.i(220, 260), a1 = rot - sp / 2, a2 = rot + sp / 2; s += blArc(a1, a2, 100, 'pa', 8) + blDot(blP(a1)) + blDot(blP(a2)) + lb(blP(rot, 124)) + blO(op); }
  if (part === 'skMin' || part === 'skMaj') { const sp = part === 'skMin' ? r.i(70, 120) : r.i(230, 290), a1 = rot - sp / 2, a2 = rot + sp / 2; s += `<path d="M0 0 L${blXY(blP(a1))} ${blArcA(a1, a2)} Z" ${blFill('pa')}/>` + lb(blP(rot, 58)) + blO(op); }
  if (part === 'tbMin' || part === 'tbMaj') { const sp = part === 'tbMin' ? r.i(120, 150) : r.i(220, 250), a1 = rot - sp / 2, a2 = rot + sp / 2; s += `<path d="M${blXY(blP(a1))} ${blArcA(a1, a2)} Z" ${blFill('pa')}/>` + lb(blP(rot, part === 'tbMin' ? (100 + 100 * Math.cos(sp / 2 * Math.PI / 180)) / 2 : 58)) + blO(op); }
  return blSvg(s, 'Bulatan dengan satu bahagian berlabel');
}
// rajah garis untuk games: diameter, perentas dan jejari berlabel huruf
function blGarisFig(rot, L) {
  const A = [rot, rot + 180, rot + 40, rot + 140, rot + 250], p = A.map(a => blP(a));
  return blSvg(blCirc('mu', 3) + blLn(p[0], p[1], 'tr', 4) + blLn(p[2], p[3], 'gr', 4) + blLn([0, 0], p[4], 'pu', 4) + p.map(q => blDot(q)).join('') + A.map((a, i) => blTxt(blP(a, 120), L[i], 'tx', 20)).join('') + blO(blP(rot + 300, 20)), 'Bulatan berpusat O dengan beberapa garis lurus');
}
// sektor: th darjah, berpusat pada arah mid. o: th, jl, L, c, arc, major (lorek sektor major)
function blSekFig(th, mid, o = {}) {
  const a1 = mid - th / 2, a2 = mid + th / 2, A = blP(a1), B = blP(a2), rr = th < 50 ? 34 : 22;
  let s = blCirc('mu', 2.5);
  if (o.major) s += `<path d="M0 0 L${blXY(B)} ${blArcA(a2, a1 + 360)} Z" ${blFill(o.c || 'tr', .25)}/>`;
  else s += `<path d="M0 0 L${blXY(A)} ${blArcA(a1, a2)} Z" ${blFill(o.c || 'tr', .25)}/>`;
  if (o.arc) s += o.major ? blArc(a2, a1 + 360, 100, 'pa', 7) : blArc(a1, a2, 100, 'pa', 7);
  s += blArc(a1, a2, rr, 'am', 2.5);
  if (o.th) s += blTxt(blP(mid, th < 50 ? 62 : th < 90 ? 46 : 42), o.th, 'am', 17);
  if (o.jl) s += blTxt(blAdd(blP(a1, 58), blP(a1 - 90, 15 + 12 * Math.abs(Math.sin(a1 * Math.PI / 180)))), o.jl, 'tx', 16);
  if (o.L) s += blDot(A) + blDot(B) + blTxt(blP(a1, 119), o.L[0], 'tx', 19) + blTxt(blP(a2, 119), o.L[1], 'tx', 19);
  return blSvg(s + blO(blP(mid + 180, 19)), o.label || 'Sektor bulatan');
}
// perentas pada jarak t × jejari dari pusat (kaki tegak ke bawah, diputar rot darjah)
function blChordIn(t, L, rot = 0, o = {}) {
  const dp = 100 * t, hp = 100 * Math.sqrt(1 - t * t), R = p => blRot(p, rot), A = R([-hp, dp]), B = R([hp, dp]), M = R([0, dp]);
  let s = '';
  if (o.tri) s += `<polygon points="0,0 ${A} ${M}" style="fill:var(--gr);fill-opacity:.25;stroke:none"/>`;
  s += blLn(A, B, o.c || 'tr', 4);
  if (!o.noOM) s += blLn([0, 0], M, 'pa', 3) + `<polyline points="${R([0, dp - 11])} ${R([11, dp - 11])} ${R([11, dp])}" style="fill:none;stroke:var(--tx)" stroke-width="2"/>`;
  if (o.rad) s += blLn([0, 0], A, 'am', 3);
  s += blDot(A) + blDot(B) + blTxt(blMul(A, 1.18), L[0], 'tx', 19) + blTxt(blMul(B, 1.18), L[1], 'tx', 19);
  if (L[2]) s += blDot(M, 'pa', 3.5) + blTxt(R(o.mp || [-14, dp - 14]), L[2], 'pa', 18);
  const g = o.labs;
  if (g) { if (g.om) s += blTxt(R([26, dp / 2]), g.om, 'pa', 15); if (g.am) s += blTxt(R([-hp / 2, dp + 17]), g.am, 'gr', 15); if (g.oa) s += blTxt(R([-hp / 2 - dp * .2, dp / 2 - hp * .2]), g.oa, 'am', 15); }
  return s;
}
const blChordFig = (t, L, o = {}, rot = 0) => blSvg(blCirc('mu', 3) + blChordIn(t, L, rot, o) + blO(blRot([16, -14], rot)), 'Bulatan berpusat O dengan satu perentas');
const blPyFig = (j, d, h, L, rot = 0) => ({ fig: blChordFig(d / j, L, { rad: true }, rot), figAns: blChordFig(d / j, L, { rad: true, tri: true, labs: { om: bn(d), am: bn(h), oa: bn(j) } }, rot) });
const blRFig = (lab, useD) => blSvg(blCirc('mu', 3) + (useD ? blLn([-100, 0], [100, 0], 'tr', 4) + blDot([-100, 0]) + blDot([100, 0]) : blLn([0, 0], blP(30), 'tr', 4) + blDot(blP(30))) + blDot([0, 0]) + blTxt(useD ? [0, 18] : [-14, 12], 'O', 'tx', 17) + blTxt(useD ? [0, -18] : blAdd(blP(30, 47), blP(120, 25)), lab, 'tr', 17), 'Bulatan dengan ukuran');

/* =================== 5.1 · Sifat Bulatan =================== */
const BL = {};
const BLHRF = [['A', 'B', 'C', 'D'], ['P', 'Q', 'R', 'S'], ['K', 'L', 'M', 'N'], ['E', 'F', 'G', 'H'], ['T', 'U', 'V', 'W']];
// mudah
BL.namaRajah = r => {
  const [A, B, C, D] = r.p(BLHRF), z = r.i(0, 11) * 30, a = [200, 255, 380, 318].map(v => v + z), [pA, pB, pC, pD] = a.map(v => blP(v));
  const fig = blSvg(`<path d="M${blXY(pB)} ${blArcA(a[1], a[2])} Z" ${blFill('pu', .3, 2)}/>` + blCirc('mu', 3) + blLn(pA, pC, 'tr', 4) + blLn([0, 0], pB, 'gr', 4) + blLn(pB, pC, 'pu', 4) + [pA, pB, pC, pD].map(p => blDot(p)).join('') + a.map((v, i) => blTxt(blP(v, 119), [A, B, C, D][i], 'tx', 20)).join('') + blO(blP(110 + z, 18)), 'Bulatan berpusat O dengan beberapa bahagian');
  const T = [['titik *O*', 'pusat bulatan'], [`garis *${A}O${C}*`, 'diameter'], [`sektor *${A}O${B}*`, 'sektor minor'], [`garis *O${B}*`, 'jejari'], [`lengkok *${A}${B}*`, 'lengkok minor'], [`garis *${B}${C}*`, 'perentas'], [`kawasan berlorek *${B}${C}${D}*`, 'tembereng minor']];
  const S = { 'pusat bulatan': 'berjarak sama dari semua titik pada lilitan', diameter: 'melalui pusat bulatan dan menyentuh lilitan', 'sektor minor': 'dibatasi oleh satu lengkok dan dua jejari', jejari: 'menyambung pusat bulatan dengan lilitan', 'lengkok minor': 'ialah sebahagian daripada lilitan', perentas: 'menyambung dua titik pada lilitan', 'tembereng minor': 'dibatasi oleh satu lengkok dan satu perentas' };
  const t = blShuf(r, T).slice(0, 3);
  return blQ({ q: blJ('Gambar rajah menunjukkan sebuah bulatan berpusat *O*. Namakan bahagian bulatan yang berikut.', ...t.map(x => vcap(x[0]))), ans: blAb(...t.map(x => vcap(x[1]))), work: t.map(x => `${vcap(x[0])} ${S[x[1]]}.`), fig });
};
BL.bahagian = (r, i) => { const part = i == null ? r.p(BLBAHK) : BLBAHK[(i * 4 + 2) % 9], lab = r.p(['P', 'Q', 'R', 'X', 'Y']), [n, w] = BLBAH[part]; return blQ({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O*. Namakan bahagian bulatan yang berlabel *${lab}*.`, ans: n, work: w, fig: blBahFig(part, lab, r.i(0, 23) * 15, r) }); };
const BLISI = [
  ['Titik tetap yang berjarak sama dari semua titik pada lilitan dinamakan ___ bulatan.', 'pusat', 'Setiap titik pada lilitan adalah sama jarak dari pusat.'],
  ['Perimeter sebuah bulatan dinamakan ___.', 'lilitan', 'Lilitan ialah ukuran sekeliling sebuah bulatan.'],
  ['Garis lurus dari pusat bulatan ke sebarang titik pada lilitan dinamakan ___.', 'jejari', 'Semua jejari bagi sebuah bulatan adalah sama panjang.'],
  ['Garis lurus yang menyambung sebarang dua titik pada lilitan dinamakan ___.', 'perentas', 'Kedua-dua hujung perentas terletak pada lilitan.'],
  ['Perentas yang paling panjang bagi sebuah bulatan dinamakan ___.', 'diameter', 'Diameter ialah perentas yang melalui pusat bulatan.'],
  ['Rantau yang dibatasi oleh satu lengkok dan dua jejari dinamakan ___.', 'sektor', 'Bentuk sepotong pizza ialah contoh sektor.'],
  ['Rantau yang dibatasi oleh satu lengkok dan satu perentas dinamakan ___.', 'tembereng', 'Satu perentas membahagikan bulatan kepada tembereng minor dan tembereng major.'],
  ['Sebahagian daripada lilitan bulatan dinamakan ___.', 'lengkok', 'Dua titik pada lilitan menghasilkan lengkok minor dan lengkok major.'],
  ['Lengkok yang lebih panjang daripada separuh lilitan dinamakan lengkok ___.', 'major', 'Lengkok yang lebih pendek pula dinamakan lengkok minor.']
];
BL.isi = (r, i) => { const [q, a, w] = i == null ? r.p(BLISI) : BLISI[(i * 4 + 3) % 9]; return blQ({ q: `Isi tempat kosong.<br>${q}`, ans: vcap(a), work: [w] }); };
const BLJD = [
  r => { const j = r.p([3, 4, 6, 8, 9, 11, 12, 13, 15, 2.5, 4.5, 6.5, 7.5]); return ['Jejari sebuah bulatan ialah ' + bn(j) + ' cm. Cari diameter bulatan itu.', 2 * j, 0, 'cm']; },
  r => { const d = r.p([7, 10, 13, 15, 18, 22, 24, 26, 32, 9, 11, 17]); return ['Diameter sebuah bulatan ialah ' + d + ' cm. Cari jejari bulatan itu.', d / 2, 1, 'cm']; },
  r => { const d = r.p([25, 30, 34, 36, 45]); return [`Diameter sebuah jam dinding ialah ${d} cm. Cari panjang jejari jam dinding itu.`, d / 2, 1, 'cm']; },
  r => { const j = r.p([4.5, 5.5, 6, 7.5, 8.5]); return [`Jarak dari pusat sebuah kolam bulat ke tepinya ialah ${j} m. Berapakah diameter kolam itu?`, 2 * j, 0, 'm']; }
];
BL.jd = (r, i) => { const [q, a, bagi, u] = blPilih(BLJD, r, i); return blQ({ q, ans: `${bn(a)} ${u}`, work: [bagi ? 'Jejari = diameter ÷ 2' : 'Diameter = 2 × jejari', bagi ? `= ${bn(2 * a)} ÷ 2` : `= 2 × ${bn(a / 2)}`, `= ${bn(a)} ${u}`] }); };
const blRuang = `<rect x="-140" y="-130" width="280" height="260" rx="10" style="fill:none;stroke:var(--mu)" stroke-width="1.5" stroke-dasharray="6 6"/>`;
BL.binaBulatan = r => {
  const D = r.f() < .4, j = r.p(D ? [2.5, 3, 3.5, 4, 4.5] : [2, 2.5, 3, 3.5, 4, 4.5]), R = +(j * 21).toFixed(1);
  return blQ({ kind: 'lukis', q: D ? `Bina sebuah bulatan yang berpusat *O* dan berdiameter ${2 * j} cm.` : `Bina sebuah bulatan yang berpusat *O* dan berjejari ${j} cm.`, ans: `Bulatan berpusat *O* dengan jejari ${j} cm. Rujuk rajah.`,
    work: [...(D ? [`Jejari = ${2 * j} ÷ 2 = ${j} cm`] : []), `Buka jangka lukis selebar ${j} cm pada pembaris.`, 'Letakkan hujung tajam jangka lukis pada titik *O*.', 'Lukis sebuah bulatan.'],
    fig: blSvg(blRuang + blO(), 'Ruang untuk membina bulatan berpusat O'), figAns: blSvg(blCirc('tr', 3, R) + blLn([0, 0], [R, 0], 'pa', 3) + blTxt([R / 2, 16], `${j} cm`, 'tx', 16) + blO(), 'Bulatan yang dibina') });
};
BL.binaDiameter = r => {
  const a = r.i(0, 23) * 15 + 7, k = r.i(35, 75), Q = blP(a, k), L = r.p(['Q', 'P', 'T', 'K']), lab = blTxt(blAdd(Q, blP(a + 90, 17)), L);
  return blQ({ kind: 'lukis', q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O*. Bina diameter yang melalui titik *${L}*.`, ans: `Garis lurus yang melalui *${L}* dan *O* serta menyentuh lilitan di kedua-dua hujungnya. Rujuk rajah.`,
    work: [`Sambungkan titik *O* dan titik *${L}* dengan garis lurus.`, 'Lanjutkan garis itu di kedua-dua hujung sehingga menyentuh lilitan.', 'Garis lurus itu ialah diameter.'],
    fig: blSvg(blCirc() + blO(blP(a - 90, 18)) + blDot(Q, 'pa') + lab, 'Bulatan berpusat O dengan satu titik di dalamnya'), figAns: blSvg(blCirc() + blLn(blP(a), blP(a + 180), 'tr', 4) + blO(blP(a - 90, 18)) + blDot(Q, 'pa') + lab, 'Diameter yang dibina') });
};
// sederhana
const blPar = j => +(100 / j).toFixed(4);
BL.binaPerentas = r => {
  const [j, c] = r.p([[3, 5], [4, 5], [3.5, 4], [4.5, 6], [4, 6.5], [4.5, 7], [4.5, 5], [3, 3.5], [2.5, 3]]), k = blPar(j), th = 2 * Math.asin(c / 2 / j) * 180 / Math.PI, a = r.i(6, 11) * 10, P0 = blP(a), A = blP(a + th), ar = +(c * k).toFixed(2), dir = Math.atan2(-(A[1] - P0[1]), A[0] - P0[0]) * 180 / Math.PI;
  return blQ({ kind: 'lukis', q: `Bina sebuah bulatan berpusat *O* dengan jejari ${j} cm. Seterusnya, bina satu perentas *PA* yang panjangnya ${c} cm pada bulatan itu.`, ans: `*PA* = ${c} cm. Rujuk rajah.`,
    work: [`Lukis bulatan berjejari ${j} cm dan tandakan satu titik *P* pada lilitan.`, `Buka jangka lukis selebar ${c} cm dan letakkan hujung tajamnya pada titik *P*.`, 'Lukis lengkok yang memotong lilitan dan labelkan titik *A*.', 'Sambungkan titik *P* ke titik *A*.'],
    fig: blSvg(blRuang + blO(), 'Ruang untuk membina bulatan dan perentas'), figAns: blSvg(blCirc() + blArc(dir - 12, dir + 12, ar, 'am', 2.5, P0) + blLn(P0, A, 'tr', 4) + blDot(P0) + blDot(A) + blTxt(blP(a, 119), 'P') + blTxt(blP(a + th, 122), 'A') + blTxt(blMul(blAdd(P0, A), .5 - 31 / Math.hypot(...blAdd(P0, A))), `${c} cm`, 'tx', 16) + blO([16, 14]), 'Perentas yang dibina') });
};
BL.binaSektor = r => {
  const [j, th] = r.p([[3, 80], [4, 50], [3.5, 110], [4.5, 65], [3, 135], [4.5, 40], [2.5, 100], [4, 125]]), a = r.p([20, 200, 90]);
  return blQ({ kind: 'lukis', q: `Dengan menggunakan jangka lukis dan protraktor, bina sektor *AOB* dengan *O* ialah pusat bulatan, jejari ${j} cm dan ∠*AOB* = ${th}°.`, ans: `*OA* = *OB* = ${j} cm dan ∠*AOB* = ${th}°. Rujuk rajah.`,
    work: [`Lukis bulatan berpusat *O* dengan jejari *OA* = ${j} cm.`, `Tandakan sudut ${th}° dari jejari *OA* dengan protraktor.`, 'Lukis jejari *OB* melalui tanda itu. Maka, *AOB* ialah sektor bulatan.'],
    fig: blSvg(blRuang + blO(), 'Ruang untuk membina sektor'), figAns: blSekFig(th, a + th / 2, { th: `${th}°`, jl: `${j} cm`, L: ['A', 'B'] }) });
};
BL.sudutPusat = r => {
  const th = r.p([45, 60, 70, 80, 95, 100, 110, 125, 130, 140, 150, 160]), [A, B] = r.p([['A', 'B'], ['P', 'Q'], ['M', 'N'], ['R', 'S']]), mj = r.f() < .4;
  if (mj) return blQ({ q: `Sudut pada pusat bagi sektor major sebuah bulatan ialah ${360 - th}°. Cari sudut pada pusat bagi sektor minor bulatan itu.`, ans: `${th}°`, work: ['Jumlah sudut pada pusat bulatan ialah 360°.', `Sudut sektor minor = 360° − ${360 - th}° = ${th}°`] });
  return blQ({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O*. Diberi ∠*${A}O${B}* = ${th}°, cari sudut pada pusat bagi sektor major *${A}O${B}*.`, ans: `${360 - th}°`, work: ['Jumlah sudut pada pusat bulatan ialah 360°.', `Sudut sektor major = 360° − ${th}° = ${360 - th}°`], fig: blSekFig(th, r.i(0, 23) * 15, { th: `${th}°`, L: [A, B], major: true, c: 'pu' }) });
};
const BLBS1 = [
  ['Semua diameter ialah perentas.', 1, 'Betul. Diameter menyambung dua titik pada lilitan, maka diameter juga ialah perentas.'],
  ['Semua perentas ialah diameter.', 0, 'Salah. Hanya perentas yang melalui pusat bulatan ialah diameter.'],
  ['Sebuah bulatan hanya mempunyai satu diameter.', 0, 'Salah. Sebarang garis lurus yang melalui pusat dan menyentuh lilitan ialah diameter, maka bilangannya tidak terhingga.'],
  ['Kawasan di antara satu perentas dengan satu lengkok ialah sektor.', 0, 'Salah. Kawasan itu ialah tembereng. Sektor dibatasi oleh satu lengkok dan dua jejari.'],
  ['Semi bulatan ialah sektor yang bersudut 180° pada pusat.', 1, 'Betul. Semi bulatan dibatasi oleh dua jejari yang membentuk diameter dan satu lengkok.'],
  ['Jika jejari sebuah bulatan digandakan dua, maka diameternya juga menjadi dua kali ganda.', 1, 'Betul. Diameter = 2 × jejari, maka kedua-duanya bertambah pada kadar yang sama.'],
  ['Sebuah guli ialah contoh bulatan.', 0, 'Salah. Guli ialah sfera, iaitu bentuk tiga dimensi. Bulatan ialah bentuk dua dimensi.'],
  ['Lengkok major bagi sebuah bulatan boleh lebih pendek daripada separuh lilitan.', 0, 'Salah. Lengkok yang lebih pendek daripada separuh lilitan ialah lengkok minor.']
];
const BLBSQ = 'Tentukan sama ada pernyataan yang berikut betul atau salah. Berikan sebab untuk jawapan anda.<br>';
BL.bs1 = (r, i) => { const [s, , w] = i == null ? r.p(BLBS1) : BLBS1[(i * 3 + 1) % 8]; return blQ({ q: BLBSQ + s, ans: w, work: ['Bandingkan pernyataan itu dengan maksud setiap bahagian bulatan.'] }); };
BL.mungkin = r => {
  const j = r.i(4, 12), a = blShuf(r, [j - 1, j + r.i(1, 3), 2 * j, 2 * j + r.i(1, 3)]), x = Math.max(...a);
  return blQ({ q: `Jejari sebuah bulatan ialah ${j} cm. Antara ukuran yang berikut, yang manakah bukan panjang perentas bulatan itu? Berikan sebab untuk jawapan anda.<br>${a.map(v => v + ' cm').join(', ')}`, ans: `${x} cm, kerana panjang perentas tidak boleh melebihi diameter bulatan, iaitu ${2 * j} cm.`, work: ['Diameter ialah perentas yang paling panjang.', `Diameter = 2 × ${j} = ${2 * j} cm`, `${x} cm > ${2 * j} cm`] });
};
BL.samaKaki = r => {
  const th = r.p([40, 48, 50, 64, 70, 76, 80, 90, 96, 100, 104, 110]), [A, B] = r.p([['A', 'B'], ['P', 'Q'], ['K', 'L'], ['R', 'S']]), m = r.i(0, 11) * 30 + 15, x = (180 - th) / 2, pA = blP(m - th / 2), pB = blP(m + th / 2), songsang = r.f() < .4;
  const mk = (p, q, w, lab) => { const a = Math.atan2(-(q[1] - p[1]), q[0] - p[0]) * 180 / Math.PI, b = Math.atan2(-(w[1] - p[1]), w[0] - p[0]) * 180 / Math.PI, d = ((b - a) % 360 + 360) % 360, [u, v] = d < 180 ? [a, b] : [b, a], sp = ((v - u) % 360 + 360) % 360, k = sp < 45 ? 50 : 40; return blArc(u, v, 24, 'am', 2.5, p) + blTxt(blAdd(p, blP(u + sp / 2, k)), lab, 'am', 16); };
  const fig = blSvg(blCirc() + `<polygon points="0,0 ${pA} ${pB}" ${blFill('tr', .15, 3.5)}/>` + (songsang ? mk(pA, [0, 0], pB, `${x}°`) + mk([0, 0], pA, pB, 'x') : mk([0, 0], pA, pB, `${th}°`) + mk(pA, [0, 0], pB, 'x')) + blDot(pA) + blDot(pB) + blTxt(blP(m - th / 2, 119), A) + blTxt(blP(m + th / 2, 119), B) + blO(blP(m + 180, 18)), 'Segi tiga yang dibentuk oleh dua jejari dan satu perentas');
  return blQ({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O* dan perentas *${A}${B}*. Cari nilai *x*.`, ans: `*x* = ${songsang ? th : x}°`, work: [`*O${A}* = *O${B}* (jejari), maka segi tiga *O${A}${B}* ialah segi tiga sama kaki.`, songsang ? `*x* = 180° − 2 × ${x}°` : `*x* = (180° − ${th}°) ÷ 2`, `= ${songsang ? th : x}°`], fig });
};
// sukar
const BLK1 = [
  r => { const [n, L] = r.p([[3, 36], [4, 56], [3, 42], [5, 60], [4, 64]]), j = L / 2 / n, k = 240 / L, R = +(j * k).toFixed(2); return { q: blJ(`Gambar rajah menunjukkan ${['', '', '', 'tiga', 'empat', 'lima'][n]} buah bulatan yang sama saiz di dalam sebuah segi empat tepat. Panjang segi empat tepat itu ialah ${L} cm.`, 'Cari jejari setiap bulatan.', 'Hitung perimeter segi empat tepat itu.'), ans: blAb(`${j} cm`, `${2 * (L + 2 * j)} cm`), work: [`Diameter setiap bulatan = ${L} ÷ ${n} = ${2 * j} cm`, `Jejari = ${2 * j} ÷ 2 = ${j} cm`, `Lebar segi empat tepat = diameter = ${2 * j} cm`, `Perimeter = 2 × (${L} + ${2 * j}) = ${2 * (L + 2 * j)} cm`], fig: blSvg(`<rect x="-120" y="${-R}" width="240" height="${2 * R}" style="fill:none;stroke:var(--mu)" stroke-width="3"/>` + Array.from({ length: n }, (_, i) => blCirc('tr', 3, R, [-120 + R + 2 * R * i, 0])).join('') + blUk([-120, R + 22], [120, R + 22], `${L} cm`), 'Bulatan di dalam segi empat tepat', `-150 ${-R - 20} 300 ${2 * R + 65}`) }; },
  r => { const j = r.p([5, 6, 8, 9, 12]), R = 68, T = [0, +(-R * Math.sqrt(3) / 2).toFixed(2)], P0 = [-34, 0], Q = [34, 0]; return { q: blJ(`Gambar rajah menunjukkan dua buah bulatan yang berpusat di *P* dan di *Q*. Setiap bulatan melalui pusat bulatan yang satu lagi. *R* ialah salah satu titik persilangan dua bulatan itu. Diberi *PQ* = ${j} cm.`, 'Apakah jenis segi tiga *PQR*? Berikan sebab untuk jawapan anda.', 'Hitung perimeter segi tiga *PQR*.'), ans: blAb('Segi tiga sama sisi, kerana *PQ*, *PR* dan *QR* ialah jejari yang sama panjang.', `${3 * j} cm`), work: ['*PQ* dan *PR* ialah jejari bulatan berpusat *P*.', '*PQ* dan *QR* ialah jejari bulatan berpusat *Q*.', `Maka, *PQ* = *PR* = *QR* = ${j} cm`, `Perimeter = 3 × ${j} = ${3 * j} cm`], fig: blSvg(blCirc('tr', 3, R, P0) + blCirc('pu', 3, R, Q) + `<polygon points="${P0} ${Q} ${T}" ${blFill('gr', .2, 3)}/>` + [P0, Q, T].map(p => blDot(p)).join('') + blTxt([-46, 12], 'P') + blTxt([46, 12], 'Q') + blTxt([0, T[1] - 17], 'R'), 'Dua bulatan yang bersilang', '-120 -90 240 180') }; },
  r => { const [j, a, b] = r.p([[5, 60, 40], [4, 48, 40], [3.5, 42, 28], [6, 60, 36], [4.5, 45, 36]]), m = a / 2 / j, n = b / 2 / j; return { q: blJ(`Tapak sebuah tin susu berbentuk bulatan dengan jejari ${j} cm. Tin-tin itu akan disusun rapat dalam beberapa baris yang lurus di dalam sebuah kotak. Tapak kotak itu berbentuk segi empat tepat dengan ukuran ${a} cm × ${b} cm.<br>Berapakah bilangan maksimum tin susu yang boleh disusun dalam satu lapisan?`), ans: `${m * n} tin`, work: [`Diameter tapak tin = 2 × ${j} = ${2 * j} cm`, `Bilangan tin sebaris = ${a} ÷ ${2 * j} = ${m}`, `Bilangan baris = ${b} ÷ ${2 * j} = ${n}`, `Bilangan tin = ${m} × ${n} = ${m * n}`] }; },
  r => { const [j, d] = r.p([[6, [4.5, 6, 7.2]], [8, [8.6, 5.4, 8]], [10, [10, 12.5, 7.8]], [5, [3.9, 5.8, 5]]]), P3 = ['Pokok mangga', 'Pokok rambutan', 'Pokok betik'], l = P3[d.indexOf(j)], x = d.indexOf(Math.max(...d)); return { q: blJ(`Sebuah alat penyiram di titik *O* berputar dan menyiram air sejauh ${j} m ke semua arah. Jadual menunjukkan jarak tiga batang pokok dari titik *O*.`, 'Pokok yang manakah terletak pada lilitan kawasan yang disiram?', 'Pokok yang manakah tidak akan disiram? Berikan sebab untuk jawapan anda.'), ans: blAb(l, `${P3[x]}, kerana jaraknya dari *O* lebih daripada ${j} m.`), work: [`Kawasan yang disiram ialah bulatan berpusat *O* dengan jejari ${j} m.`, `Titik yang jaraknya tepat ${j} m dari *O* terletak pada lilitan.`, `${d[x]} m > ${j} m, maka ${P3[x].toLowerCase()} berada di luar bulatan.`], fig: blTbl(['Pokok', 'Jarak dari *O* (m)'], P3.map((p, i) => [p, d[i]])) }; },
  r => { const k = r.p([30, 45, 60, 75]), b = (360 - k) / 3, m = 2 * b, z = 90, S = [[z, z + k, 'kn,#EAB308', `${k}°`, 'Kuning'], [z + k, z + k + b, 'tr', '', 'Biru'], [z + k + b, z + 360, 'rd', '', 'Merah']]; return { q: blJ(`Gambar rajah menunjukkan sebuah roda permainan yang dibahagikan kepada tiga sektor. Sudut sektor merah ialah dua kali sudut sektor biru. Sudut sektor kuning ialah ${k}°.`, 'Cari sudut pada pusat bagi sektor biru.', 'Sektor yang manakah ialah sektor major? Berikan sebab untuk jawapan anda.'), ans: blAb(`${b}°`, `Sektor merah, kerana sudutnya ialah ${m}°, iaitu lebih besar daripada 180°.`), work: [`Katakan sudut sektor biru ialah *x*. Sudut sektor merah ialah 2*x*.`, `*x* + 2*x* + ${k}° = 360°`, `3*x* = ${360 - k}°, maka *x* = ${b}°`, `Sudut sektor merah = 2 × ${b}° = ${m}°`], fig: blSvg(S.map(([a, c, w, t, n]) => `<path d="M0 0 L${blXY(blP(a))} ${blArcA(a, c)} Z" ${blFill(w, .3, 3)}/>` + (t ? blTxt(blP((a + c) / 2, 78), t, 'tx', 15) : '') + blTxt(blP((a + c) / 2, n === 'Kuning' ? 134 : 58), n, 'tx', 16)).join('') + blDot([0, 0]), 'Roda permainan dengan tiga sektor') }; },
  r => { const [p, c] = r.p([[32, 12], [36, 10], [50, 16], [42, 12], [48, 18]]), j = (p - c) / 2, th = 2 * Math.asin(c / 2 / j) * 180 / Math.PI, a = 200, pA = blP(a), pB = blP(a - th), pC = blP(a + 180); return { q: blJ(`Gambar rajah menunjukkan sebuah bulatan berpusat *O*. *AOC* ialah garis lurus dan *AB* ialah perentas. Panjang *AB* ialah ${c} cm dan perimeter segi tiga *OAB* ialah ${p} cm.<br>Cari panjang *AC*.`), ans: `${2 * j} cm`, work: ['*OA* = *OB* kerana kedua-duanya ialah jejari.', `*OA* + *OB* = ${p} − ${c} = ${p - c} cm`, `*AC* ialah diameter, maka *AC* = 2 × *OA* = ${2 * j} cm`], fig: blSvg(blCirc() + `<polygon points="0,0 ${pA} ${pB}" ${blFill('gr', .2, 3)}/>` + blLn(pA, pC, 'tr', 4) + [pA, pB, pC].map(q => blDot(q)).join('') + blTxt(blP(a, 119), 'A') + blTxt(blP(a - th, 119), 'B') + blTxt(blP(a + 180, 119), 'C') + blO([6, 18]), 'Segi tiga OAB di dalam bulatan') }; }
];
BL.k51 = (r, i) => blQ(blPilih(BLK1, r, i));
BL.binaK = r => {
  const j = r.p([3, 3.5, 4, 4.5]), a = 90, [p, q, s] = [a, a + 60, a - 60].map(v => blP(v));
  return blQ({ kind: 'lukis', q: blJ(`Bina sebuah bulatan berpusat *O* dengan jejari ${j} cm. Tandakan satu titik *P* pada lilitan. Seterusnya, bina perentas *PQ* dan perentas *PR* yang masing-masing panjangnya ${j} cm pada sebelah yang berlainan bagi *P*.`, 'Apakah jenis segi tiga *OPQ*?', 'Tanpa menggunakan protraktor, cari ∠*QOR*.'), ans: blAb('Segi tiga sama sisi', '120°') + '<br>Rujuk rajah.',
    work: [`*OP* = *OQ* = *PQ* = ${j} cm, maka segi tiga *OPQ* ialah segi tiga sama sisi.`, '∠*POQ* = 60° dan ∠*POR* = 60°', '∠*QOR* = 60° + 60° = 120°'],
    fig: blSvg(blRuang + blO(), 'Ruang pembinaan'), figAns: blSvg(blCirc() + blLn(p, q, 'tr', 4) + blLn(p, s, 'tr', 4) + [p, q, s].map(v => blLn([0, 0], v, 'pa', 2.5, true) + blDot(v)).join('') + blTxt([0, -119], 'P') + blTxt(blP(150, 119), 'Q') + blTxt(blP(30, 119), 'R') + blO([0, 18]), 'Perentas PQ dan PR') });
};

/* =================== 5.2 · Sifat Simetri Perentas =================== */
const BLH3 = [['A', 'B', 'M'], ['P', 'Q', 'R'], ['K', 'L', 'M'], ['S', 'T', 'U'], ['E', 'F', 'G'], ['R', 'S', 'T']];
// [separuh perentas, jarak dari pusat, jejari]
const BLT = [[4, 3, 5], [3, 4, 5], [8, 6, 10], [6, 8, 10], [12, 5, 13], [15, 8, 17], [24, 7, 25], [12, 9, 15], [9, 12, 15], [16, 12, 20], [12, 16, 20], [24, 10, 26], [20, 15, 25], [15, 20, 25], [21, 20, 29], [24, 18, 30], [18, 24, 30]];
const blH = (r, i) => (i == null ? r.p(BLH3) : BLH3[i % 6]);
const blTi = (r, i, s) => (i == null ? r.p(BLT) : BLT[(i * 5 + s) % BLT.length]);
const blPut = r => r.p([0, 0, 90, 180, 270]);
BL.separuh = (r, i) => {
  const [A, B, M] = blH(r, i), am = r.p([3, 4, 5, 6, 7, 8, 9, 11, 12, 4.5, 6.5]), songsang = r.f() < .4;
  return blQ({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O*. *O${M}* berserenjang dengan perentas *${A}${B}*. Diberi *${songsang ? A + M : A + B}* = ${songsang ? am : 2 * am} cm, cari panjang *${songsang ? A + B : r.p([A + M, M + B])}*.`, ans: `${songsang ? 2 * am : am} cm`, work: ['Garis dari pusat yang berserenjang dengan perentas membahagi dua sama perentas itu.', `*${A}${M}* = *${M}${B}*`, songsang ? `*${A}${B}* = 2 × ${am} = ${2 * am} cm` : `Panjang = ${2 * am} ÷ 2 = ${am} cm`], fig: blChordFig(r.p([.4, .5, .6, .7]), [A, B, M], {}, blPut(r)) });
};
const blDuaSama = (r, t) => { const o = [180, 150, 120, -150, -120].filter(v => Math.abs(v) > 2 * Math.acos(t) * 180 / Math.PI + 24), z = r.p([0, 90, 30]), w = o.length ? r.p(o) : 180, m = blRot([0, 1], w), s = [m[0], 1 + m[1]], n = Math.hypot(...s); return blSvg(blCirc() + blChordIn(t, ['A', 'B', 'M'], z) + blChordIn(t, ['C', 'D', 'N'], w + z, { c: 'gr' }) + blO(blRot(n < .2 ? [-20, 0] : [-s[0] / n * 20, -s[1] / n * 20], z)), 'Bulatan dengan dua perentas yang sama panjang'); };
BL.samaJarak = (r, i) => {
  const Tj = BLT.filter(t => t[1] / t[2] < .82 && t[1] / t[2] > .3), [h, d, j] = i == null ? r.p(Tj) : Tj[(i * 2 + 1) % Tj.length], k = i == null ? r.i(0, 2) : i % 3, fig = blDuaSama(r, d / j), l = r.p([8, 11, 14, 17, 22]);
  if (k === 0) return blQ({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O*. Perentas *AB* dan perentas *CD* adalah sama panjang. Diberi *OM* = ${d} cm, cari panjang *ON*.`, ans: `${d} cm`, work: ['Dua perentas yang sama panjang adalah sama jarak dari pusat bulatan.', `*ON* = *OM* = ${d} cm`], fig });
  if (k === 1) return blQ({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O*. Diberi *OM* = *ON* dan *AB* = ${2 * h} cm, cari panjang *CD*.`, ans: `${2 * h} cm`, work: ['Dua perentas yang sama jarak dari pusat bulatan adalah sama panjang.', `*CD* = *AB* = ${2 * h} cm`], fig });
  return blQ({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O*. Diberi *AB* = *CD* dan panjang lengkok minor *AB* ialah ${l} cm. Cari panjang lengkok minor *CD*.`, ans: `${l} cm`, work: ['Perentas yang sama panjang menghasilkan lengkok yang sama panjang.', `Lengkok minor *CD* = lengkok minor *AB* = ${l} cm`], fig });
};
BL.paksi = (r, i) => {
  const L4 = [['M', 'N', 'K'], ['A', 'B', 'C'], ['R', 'S', 'T'], ['E', 'F', 'G']], [M, N, K] = i == null ? r.p(L4) : L4[i % 4], z = blPut(r), t = r.p([.4, .5, .6]);
  const fig = blSvg(blCirc() + blLn(blRot([0, -100], z), blRot([0, 100], z), 'pu', 3) + blChordIn(t, [M, N, K], z) + blLn([0, 0], blRot([-100 * Math.sqrt(1 - t * t), 100 * t], z), 'am', 3) + blLn([0, 0], blRot([100 * Math.sqrt(1 - t * t), 100 * t], z), 'am', 3) + blDot(blRot([0, -100], z)) + blDot(blRot([0, 100], z)) + blTxt(blRot([0, -119], z), 'P') + blTxt(blRot([0, 119], z), 'Q') + blO(blRot([16, -14], z)), 'Bulatan dengan perentas dan diameter yang berserenjang');
  return blQ({ q: blJ(`Gambar rajah menunjukkan sebuah bulatan berpusat *O*. Diameter *PQ* berserenjang dengan perentas *${M}${N}* di titik *${K}*.`, 'Namakan paksi simetri bagi gambar rajah itu.', `Namakan sudut yang sama saiz dengan ∠*O${M}${K}*.`), ans: blAb('*PQ*', `∠*O${N}${K}*`), work: ['Diameter yang berserenjang dengan perentas ialah paksi simetri bagi gambar rajah itu.', `*O${M}* = *O${N}* (jejari), maka segi tiga *O${M}${N}* ialah segi tiga sama kaki.`, `∠*O${M}${K}* = ∠*O${N}${K}*`], fig });
};
BL.tegak = (r, i) => {
  const [A, B, M] = blH(r, i), a = r.i(4, 14), jaw = i == null ? r.f() < .5 : i % 2 === 0;
  return blQ({ q: jaw ? `Gambar rajah menunjukkan sebuah bulatan berpusat *O*. *${M}* ialah titik tengah perentas *${A}${B}*. Nyatakan nilai ∠*O${M}${A}*. Berikan sebab untuk jawapan anda.` : `Gambar rajah menunjukkan sebuah bulatan berpusat *O* dan perentas *${A}${B}*. Diberi *${A}${M}* = *${M}${B}* = ${a} cm. Adakah *O${M}* berserenjang dengan *${A}${B}*? Berikan sebab untuk jawapan anda.`, ans: (jaw ? '90°' : 'Ya') + ', kerana garis dari pusat yang membahagi dua sama perentas adalah berserenjang dengan perentas itu.', work: [`*${M}* ialah titik tengah *${A}${B}*.`, `Maka, *O${M}* berserenjang dengan *${A}${B}*.`], fig: (() => { const t = r.p([.4, .5, .6, .7]), z = blPut(r), h = 100 * Math.sqrt(1 - t * t), R = p => blRot(p, z), q = (x) => blLn(R([x, 100 * t - 6]), R([x, 100 * t + 6]), 'tx', 2.5); return blSvg(blCirc() + blChordIn(t, [A, B], z, { noOM: true }) + blLn([0, 0], R([0, 100 * t]), 'pa', 3) + q(-h / 2) + q(h / 2) + blDot(R([0, 100 * t]), 'pa', 3.5) + blTxt(R([-14, 100 * t - 14]), M, 'pa') + blO(R([16, -14])), 'Titik tengah perentas disambung ke pusat'); })() });
};
const BLISI2 = [
  ['Diameter sebuah bulatan ialah ___ simetri bulatan itu.', 'paksi', 'Bulatan boleh dilipat pada diameternya supaya kedua-dua bahagian bertindih dengan tepat.'],
  ['Jejari yang berserenjang dengan perentas ___ perentas itu.', 'membahagi dua sama', 'Jarak dari titik persilangan ke kedua-dua hujung perentas adalah sama.'],
  ['Pembahagi dua sama serenjang bagi dua perentas bertemu di ___ bulatan.', 'pusat', 'Sifat ini digunakan untuk menentukan pusat sebuah bulatan.'],
  ['Perentas yang sama panjang menghasilkan lengkok yang ___.', 'sama panjang', 'Jika *AB* = *CD*, maka lengkok *AB* = lengkok *CD*.'],
  ['Dua perentas yang sama panjang adalah ___ dari pusat bulatan.', 'sama jarak', 'Jarak diukur sepanjang garis yang berserenjang dengan perentas.'],
  ['Bilangan paksi simetri bagi sebuah bulatan adalah ___.', 'tidak terhingga', 'Sebarang garis lurus yang melalui pusat bulatan ialah paksi simetri.'],
  ['Semi bulatan mempunyai ___ paksi simetri.', 'satu', 'Paksi simetrinya melalui pusat dan berserenjang dengan diameter.']
];
BL.isi2 = (r, i) => { const [q, a, w] = i == null ? r.p(BLISI2) : BLISI2[(i * 3 + 1) % 7]; return blQ({ q: `Isi tempat kosong.<br>${q}`, ans: vcap(a), work: [w] }); };
// sederhana
const blW = (A, M, txt) => [`Dalam segi tiga bersudut tegak *O${M}${A}*,`, ...txt];
BL.pitaPer = (r, i) => { const [h, d, j] = blTi(r, i, 2), [A, B, M] = blH(r, i); return blQ(Object.assign({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O* dengan jejari ${j} cm. *O${M}* berserenjang dengan perentas *${A}${B}* dan *O${M}* = ${d} cm. Hitung panjang perentas *${A}${B}*.`, ans: `${2 * h} cm`, work: blW(A, M, [`*${A}${M}* = ${rt(`${j}² − ${d}²`)} = ${rt(j * j - d * d)} = ${h} cm`, `*${A}${B}* = 2 × ${h} = ${2 * h} cm`]) }, blPyFig(j, d, h, [A, B, M], blPut(r)))); };
BL.pitaJar = (r, i) => { const [h, d, j] = blTi(r, i, 4), [A, B, M] = blH(r, i == null ? i : i + 3); return blQ(Object.assign({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O*. Panjang perentas *${A}${B}* ialah ${2 * h} cm dan jejari bulatan ialah ${j} cm. Hitung jarak perentas *${A}${B}* dari pusat bulatan.`, ans: `${d} cm`, work: [`*${A}${M}* = ${2 * h} ÷ 2 = ${h} cm`, ...blW(A, M, [`*O${M}* = ${rt(`${j}² − ${h}²`)} = ${rt(j * j - h * h)} = ${d} cm`])] }, blPyFig(j, d, h, [A, B, M], blPut(r)))); };
BL.pitaJej = (r, i) => { const [h, d, j] = blTi(r, i, 0), [A, B, M] = blH(r, i == null ? i : i + 4); return blQ(Object.assign({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O*. Diberi *${A}${B}* = ${2 * h} cm dan *O${M}* = ${d} cm. Hitung jejari bulatan itu.`, ans: `${j} cm`, work: [`*${A}${M}* = ${2 * h} ÷ 2 = ${h} cm`, ...blW(A, M, [`*O${A}* = ${rt(`${h}² + ${d}²`)} = ${rt(h * h + d * d)} = ${j} cm`])] }, blPyFig(j, d, h, [A, B, M], blPut(r)))); };
BL.silapPer = (r, i) => {
  const [h, d, j] = r.p(BLT.filter(t => 2 * t[0] < t[2] * 1.9 && t[0] < t[2])), N = r.p(['Aina', 'Wei Jie', 'Kavitha', 'Hakim', 'Jeffrey']), k = i == null ? r.i(0, 1) : i % 2;
  if (k) return blQ({ q: blJ(`Jejari sebuah bulatan ialah ${j} cm. Jarak perentas *AB* dari pusat bulatan ialah ${d} cm. ${N} menghitung panjang perentas *AB* seperti yang berikut.<br>*AB* = ${rt(`${j}² − ${d}²`)} = ${h} cm<br>Adakah cara ${N} betul? Berikan sebab untuk jawapan anda.`), ans: `Tidak betul. ${h} cm ialah separuh daripada panjang perentas. *AB* = ${2 * h} cm.`, work: ['Jejari yang berserenjang membahagi dua sama perentas.', `Separuh perentas = ${rt(`${j}² − ${d}²`)} = ${h} cm`, `*AB* = 2 × ${h} = ${2 * h} cm`] });
  return blQ({ q: blJ(`Panjang perentas *AB* ialah ${2 * h} cm. Jarak perentas itu dari pusat bulatan ialah ${d} cm. ${N} menghitung jejari bulatan seperti yang berikut.<br>Jejari = ${rt(`${2 * h}² + ${d}²`)}<br>Adakah cara ${N} betul? Berikan sebab untuk jawapan anda.`), ans: `Tidak betul. ${N} perlu menggunakan separuh daripada panjang perentas, iaitu ${h} cm. Jejari = ${j} cm.`, work: [`Separuh perentas = ${2 * h} ÷ 2 = ${h} cm`, `Jejari = ${rt(`${h}² + ${d}²`)} = ${rt(j * j)} = ${j} cm`] });
};
const BLBS2 = [
  ['Garis lurus dari pusat bulatan ke titik tengah perentas adalah berserenjang dengan perentas itu.', 'Betul. Garis dari pusat yang membahagi dua sama perentas adalah berserenjang dengan perentas itu.'],
  ['Perentas yang lebih panjang berada lebih jauh dari pusat bulatan.', 'Salah. Semakin panjang perentas, semakin dekat perentas itu dengan pusat bulatan.'],
  ['Setiap perentas ialah paksi simetri bagi bulatan.', 'Salah. Hanya perentas yang melalui pusat, iaitu diameter, ialah paksi simetri.'],
  ['Pembahagi dua sama serenjang bagi sebarang perentas melalui pusat bulatan.', 'Betul. Setiap titik pada garis itu sama jarak dari kedua-dua hujung perentas, termasuk pusat bulatan.'],
  ['Dua perentas yang selari mestilah sama panjang.', 'Salah. Dua perentas yang selari hanya sama panjang apabila kedua-duanya sama jarak dari pusat bulatan.'],
  ['Dua diameter bagi bulatan yang sama membahagi dua sama antara satu sama lain.', 'Betul. Semua diameter bersilang di pusat dan setiap bahagiannya ialah jejari yang sama panjang.']
];
BL.bs2 = (r, i) => { const [s, w] = i == null ? r.p(BLBS2) : BLBS2[(i * 5 + 1) % 6]; return blQ({ q: BLBSQ + s, ans: w, work: ['Gunakan sifat simetri perentas.'] }); };
BL.banding = (r, i) => {
  const S6 = [[25, [24, 7], [20, 15]], [13, [12, 5], [5, 12]], [20, [16, 12], [12, 16]], [10, [8, 6], [6, 8]], [17, [15, 8], [8, 15]], [25, [20, 15], [15, 20]]], [j, [h1, d1], [h2, d2]] = i == null ? r.p(S6) : S6[i % 6], t = r.f() < .5, [x, y] = t ? [d1, d2] : [d2, d1];
  return blQ({ q: blJ(`Jejari sebuah bulatan ialah ${j} cm. Jarak perentas *PQ* dan perentas *RS* dari pusat bulatan masing-masing ialah ${x} cm dan ${y} cm.`, 'Tanpa membuat pengiraan, nyatakan perentas yang lebih panjang. Berikan sebab untuk jawapan anda.', 'Hitung beza panjang dua perentas itu.'), ans: blAb(`*${t ? 'PQ' : 'RS'}*, kerana perentas itu lebih dekat dengan pusat bulatan.`, `${2 * (h1 - h2)} cm`), work: [`*${t ? 'PQ' : 'RS'}* = 2 × ${rt(`${j}² − ${d1}²`)} = 2 × ${h1} = ${2 * h1} cm`, `*${t ? 'RS' : 'PQ'}* = 2 × ${rt(`${j}² − ${d2}²`)} = 2 × ${h2} = ${2 * h2} cm`, `Beza = ${2 * h1} − ${2 * h2} = ${2 * (h1 - h2)} cm`] });
};
// pembinaan pusat (5.2.2)
const blPusatAns = (a, L) => { const p = a.map(v => blP(v)), bis = (i, j) => { const m = (a[i] + a[j]) / 2; return blLn(blP(m, 125), blP(m + 180, 60), 'am', 2.5, true) + blTegak(blMul(blAdd(p[i], p[j]), .5), p[i], [0, 0].map((_, k) => blP(m, 125)[k])); }; return blSvg(blCirc() + blLn(p[0], p[1], 'tr', 3.5) + blLn(p[0], p[2], 'gr', 3.5) + bis(0, 1) + bis(0, 2) + p.map(q => blDot(q)).join('') + a.map((v, i) => blTxt(blP(v, 119), L[i])).join('') + blO([18, 4]), 'Pembahagi dua sama serenjang bertemu di pusat O'); };
BL.cariPusat = r => {
  const z = r.i(0, 7) * 45, a = r.p([[130, 40, 215], [100, 10, 200], [120, 20, 235], [90, 350, 200]]).map(v => v + z), L = r.p([['P', 'Q', 'R'], ['A', 'B', 'C'], ['K', 'L', 'M']]);
  return blQ({ kind: 'lukis', q: `Titik *${L[0]}*, *${L[1]}* dan *${L[2]}* terletak pada lilitan sebuah bulatan. Dengan menggunakan jangka lukis dan pembaris, tentukan pusat bulatan itu dan labelkannya sebagai *O*. Seterusnya, ukur jejari bulatan itu.`, ans: `*O* ialah titik persilangan pembahagi dua sama serenjang bagi *${L[0]}${L[1]}* dan *${L[0]}${L[2]}*. Rujuk rajah.`,
    work: [`Bina perentas *${L[0]}${L[1]}* dan perentas *${L[0]}${L[2]}*.`, 'Bina pembahagi dua sama serenjang bagi kedua-dua perentas itu.', 'Titik persilangan dua garis itu ialah pusat bulatan, *O*.', `Ukur panjang *O${L[0]}* untuk mendapatkan jejari.`],
    fig: blSvg(blCirc() + a.map((v, i) => blDot(blP(v)) + blTxt(blP(v, 119), L[i])).join(''), 'Bulatan tanpa pusat'), figAns: blPusatAns(a, L) });
};
BL.susun = r => {
  const S = ['Bina dua perentas, *PQ* dan *PR*, pada bulatan itu.', 'Bina pembahagi dua sama serenjang bagi *PQ* dan bagi *PR*.', 'Tandakan titik persilangan dua pembahagi dua sama serenjang itu sebagai *O*.', 'Ukur jarak dari *O* ke lilitan sebagai jejari.'];
  let o; do o = blShuf(r, [0, 1, 2, 3]); while (o.every((v, i) => v === i)); const H = ['K', 'L', 'M', 'N'], ans = [0, 1, 2, 3].map(v => H[o.indexOf(v)]);
  return blQ({ q: blJ(`Berikut ialah langkah untuk menentukan pusat dan jejari sebuah bulatan. Susun langkah itu mengikut urutan yang betul.${o.map((v, i) => `<span class="bh"><b>${H[i]}</b>&nbsp; ${S[v]}</span>`).join('')}`), ans: ans.join(', '), work: [`Perentas mesti dibina dahulu (${ans[0]}).`, `Kemudian, bina pembahagi dua sama serenjang (${ans[1]}). Garis itu bertemu di pusat (${ans[2]}).`, `Akhir sekali, ukur jejari (${ans[3]}).`] });
};
// sukar
const BLK2 = [
  r => { const [a, b] = r.p([[4, 16], [2, 8], [9, 25], [18, 32], [2, 18]]), j = (a + b) / 2, d = j - a, h = Math.sqrt(a * b), t = d / j; return { q: blJ(`Dalam gambar rajah, *O* ialah pusat bulatan. *MNOP* dan *KNL* ialah garis lurus yang berserenjang. Diberi *MN* = ${a} cm dan *NP* = ${b} cm. Hitung panjang *KL*.`), ans: `${2 * h} cm`, work: [`Diameter *MP* = ${a} + ${b} = ${a + b} cm, maka jejari = ${j} cm`, `*ON* = ${j} − ${a} = ${d} cm`, `*KN* = ${rt(`${j}² − ${d}²`)} = ${h} cm`, `*KL* = 2 × ${h} = ${2 * h} cm`], fig: blSvg(blCirc() + blLn([0, -100], [0, 100], 'pu', 3) + blChordIn(t, ['L', 'K', 'N'], 180, { mp: [-14, 100 * t - 14] }) + blDot([0, -100]) + blDot([0, 100]) + blTxt([0, -119], 'M') + blTxt([0, 119], 'P') + blO([17, 6]), 'Diameter MP dan perentas KL') }; },
  r => { const [h, d, j] = r.p([[12, 16, 20], [24, 7, 25], [8, 6, 10], [15, 8, 17], [12, 5, 13]]), z = 40, t = d / j; return { q: blJ(`Gambar rajah menunjukkan sebuah bulatan yang berpusat *O*. *JKL* dan *KOM* ialah garis lurus. Diberi *JK* = *KL* = ${h} cm dan jejari bulatan ialah ${j} cm. Hitung panjang *KOM*.`), ans: `${d + j} cm`, work: ['*K* ialah titik tengah perentas *JL*, maka *OK* berserenjang dengan *JL*.', `*OK* = ${rt(`${j}² − ${h}²`)} = ${rt(d * d)} = ${d} cm`, `*KOM* = *KO* + *OM* = ${d} + ${j} = ${d + j} cm`], fig: blSvg(blCirc() + blChordIn(t, ['J', 'L'], z, { noOM: true }) + blLn([0, 0], blRot([0, 100 * t], z), 'pa', 3) + blLn([0, 0], blRot([0, -100], z), 'pa', 3) + blLn([0, 0], blRot([-100 * h / j, 100 * t], z), 'mu', 2.5) + blLn([0, 0], blRot([100 * h / j, 100 * t], z), 'mu', 2.5) + blDot(blRot([0, 100 * t], z)) + blDot(blRot([0, -100], z)) + blTxt(blRot([14, 100 * t - 15], z), 'K') + blTxt(blRot([0, -119], z), 'M') + blO(blRot([-17, -8], z)), 'Perentas JL dan garis KOM') }; },
  r => { const [j, h1, d1, h2, d2] = r.p([[10, 8, 6, 6, 8], [13, 12, 5, 5, 12], [25, 24, 7, 15, 20], [25, 20, 15, 7, 24], [17, 15, 8, 8, 15], [20, 16, 12, 12, 16]]), s = r.f() < .4, x = s ? d2 - d1 : d1 + d2; return { q: blJ(`Gambar rajah menunjukkan sebuah bulatan berpusat *O* dengan jejari ${j} cm. Perentas *AB* dan perentas *CD* adalah selari. Diberi *AB* = ${2 * h1} cm dan *CD* = ${2 * h2} cm. Hitung jarak di antara dua perentas itu.`), ans: `${x} cm`, work: [`Jarak *AB* dari *O* = ${rt(`${j}² − ${h1}²`)} = ${d1} cm`, `Jarak *CD* dari *O* = ${rt(`${j}² − ${h2}²`)} = ${d2} cm`, s ? 'Dua perentas itu berada pada sebelah yang sama bagi *O*.' : 'Pusat *O* berada di antara dua perentas itu.', `Jarak = ${s ? `${d2} − ${d1}` : `${d1} + ${d2}`} = ${x} cm`], fig: blSvg(blCirc() + blChordIn(d1 / j, ['A', 'B'], 0, { noOM: true }) + blChordIn(d2 / j, s ? ['C', 'D'] : ['D', 'C'], s ? 0 : 180, { c: 'gr', noOM: true }) + blO([0, -16]), 'Dua perentas yang selari') }; },
  r => { const [j, h, d, qt] = r.p([[25, 20, 15, 39], [17, 15, 8, 23], [10, 8, 6, 14], [25, 24, 7, 27], [20, 16, 12, 28]]), oq = qt - d, pq = Math.sqrt(j * j - oq * oq), k = 100 / j; return { q: blJ(`Encik Rosli membina sebuah pintu gerbang berbentuk bulatan yang berpusat *O* di taman bunga. Diameter pintu gerbang itu ialah ${2 * j * 10} cm. Dua batang besi tegak, *PR* dan *US*, disambung dengan sebatang besi mengufuk *QT* yang melalui *O*. Diberi *US* = ${2 * h * 10} cm dan *QT* = ${qt * 10} cm.<br>Hitung panjang besi *PR*.`), ans: `${2 * pq * 10} cm`, work: [`Jejari = ${2 * j * 10} ÷ 2 = ${j * 10} cm dan *UT* = ${2 * h * 10} ÷ 2 = ${h * 10} cm`, `*OT* = ${rt(`${j * 10}² − ${h * 10}²`)} = ${d * 10} cm`, `*OQ* = ${qt * 10} − ${d * 10} = ${oq * 10} cm`, `*PQ* = ${rt(`${j * 10}² − ${oq * 10}²`)} = ${pq * 10} cm`, `*PR* = 2 × ${pq * 10} = ${2 * pq * 10} cm`], fig: blSvg(blCirc() + blLn([-oq * k, -pq * k], [-oq * k, pq * k], 'tr', 4) + blLn([d * k, -h * k], [d * k, h * k], 'tr', 4) + blLn([-oq * k, 0], [d * k, 0], 'pa', 4) + blTegak([-oq * k, 0], [0, 0], [-oq * k, -40]) + blTegak([d * k, 0], [0, 0], [d * k, -40]) + [[-oq, -pq, 'P'], [-oq, pq, 'R'], [d, -h, 'U'], [d, h, 'S']].map(([x, y, t]) => blDot([x * k, y * k]) + blTxt([x * k * 1.18, y * k * 1.18], t)).join('') + blTxt([-oq * k + 14, 15], 'Q') + blTxt([d * k + 14, 0], 'T') + blO([0, -16]), 'Pintu gerbang bulat dengan tiga batang besi') }; },
  r => { const [h, d, j] = r.p([[24, 7, 25], [12, 5, 13], [40, 30, 50], [16, 12, 20], [30, 16, 34]]), t = d / j, a = Math.asin(t) * 180 / Math.PI; return { q: blJ(`Gambar rajah menunjukkan keratan rentas sebatang paip air yang berbentuk bulatan dengan jejari ${j} cm. Lebar permukaan air di dalam paip itu, *AB*, ialah ${2 * h} cm. Permukaan air berada di bawah pusat *O*.`, 'Hitung jarak permukaan air dari pusat *O*.', 'Berapakah kedalaman maksimum air di dalam paip itu?'), ans: blAb(`${d} cm`, `${j - d} cm`), work: [`Separuh lebar permukaan air = ${2 * h} ÷ 2 = ${h} cm`, `Jarak dari *O* = ${rt(`${j}² − ${h}²`)} = ${d} cm`, `Kedalaman maksimum = jejari − jarak = ${j} − ${d} = ${j - d} cm`], fig: blSvg(`<path d="M${blXY(blP(180 + a))} ${blArcA(180 + a, 360 - a)} Z" ${blFill('tr', .35, 2)}/>` + blCirc('mu', 5) + blDot(blP(180 + a)) + blDot(blP(-a)) + blTxt(blP(180 + a, 121), 'A') + blTxt(blP(-a, 121), 'B') + blO(), 'Keratan rentas paip berisi air') }; },
  r => { const [c, s] = r.p([[16, 4], [24, 8], [30, 9], [12, 2], [48, 18]]), h = c / 2, j = (h * h + s * s) / 2 / s, d = j - s, t = d / j, z = 180, a = Math.asin(t) * 180 / Math.PI, k = 100 / j; return { q: blJ(`Seorang ahli arkeologi menemukan serpihan sebuah pinggan purba yang berbentuk bulatan. Gambar rajah menunjukkan serpihan itu. *M* ialah titik tengah perentas *AB* dan *MC* berserenjang dengan *AB*. Diberi *AB* = ${c} cm dan *MC* = ${s} cm.<br>Cari jejari asal pinggan itu.`), ans: `${j} cm`, work: [`Katakan jejari ialah *j*. Maka, *OM* = *j* − ${s} dan *AM* = ${h} cm.`, `*j*² = ${h}² + (*j* − ${s})²`, `*j*² = ${h * h} + *j*² − ${2 * s}*j* + ${s * s}`, `${2 * s}*j* = ${h * h + s * s}`, `*j* = ${j} cm`], fig: (() => { const S = 120 / h, y = 0, R = j * S; return blSvg(`<path d="M-120 0 A${R} ${R} 0 0 1 120 0 Z" ${blFill('am', .25, 3)}/>` + blLn([0, 0], [0, -s * S], 'pa', 3) + blTegak([0, 0], [40, 0], [0, -40], 9) + blDot([-120, 0]) + blDot([120, 0]) + blDot([0, 0], 'pa', 3.5) + blDot([0, -s * S]) + blTxt([-134, 6], 'A') + blTxt([134, 6], 'B') + blTxt([0, 18], 'M') + blTxt([0, -s * S - 16], 'C'), 'Serpihan pinggan', `-150 ${-s * S - 36} 300 ${s * S + 70}`); })() }; },
  r => { const [h, d, j] = r.p([[8, 6, 10], [12, 5, 13], [15, 8, 17], [12, 9, 15], [20, 15, 25]]), t = d / j; return { q: blJ(`Gambar rajah menunjukkan sebuah bulatan berpusat *O* dengan jejari ${j} cm. *PQR* dan *STU* ialah garis lurus. Diberi *PQR* = *STU* = ${2 * h} cm. Hitung panjang yang berikut.`, '*PQ*', '*ST*', '*OT*'), ans: blAb(`${h} cm`, `${h} cm`, `${d} cm`), work: [`*OQ* berserenjang dengan *PR*, maka *PQ* = ${2 * h} ÷ 2 = ${h} cm`, `*OT* berserenjang dengan *SU*, maka *ST* = ${2 * h} ÷ 2 = ${h} cm`, `*OU* ialah jejari, maka *OT* = ${rt(`${j}² − ${h}²`)} = ${d} cm`], fig: blSvg(blCirc() + blChordIn(t, ['S', 'U', 'T'], 12) + blChordIn(t, ['R', 'P', 'Q'], 168, { c: 'gr' }) + blO([-18, 0]), 'Dua perentas yang sama panjang') }; }
];
BL.k52 = (r, i) => blQ(blPilih(BLK2, r, i));
BL.tangki = r => {
  const a = r.p([[150, 60, 265], [120, 20, 230], [100, 345, 215], [140, 40, 280]]), L = r.p([['P', 'Q', 'R'], ['K', 'L', 'M'], ['A', 'B', 'C']]), [t, u] = r.p([['rumah', 'Sebuah tangki air'], ['kampung', 'Sebuah klinik desa'], ['chalet', 'Sebuah surau']]);
  return blQ({ kind: 'lukis', q: blJ(`Titik *${L[0]}*, *${L[1]}* dan *${L[2]}* menunjukkan kedudukan tiga buah ${t}. ${u} akan dibina pada jarak yang sama dari ketiga-tiga ${t} itu.`, `Tentukan kedudukan ${u.toLowerCase().replace('sebuah ', '')} itu dengan menggunakan jangka lukis dan pembaris. Labelkannya sebagai *O*.`, 'Terangkan mengapa *O* sama jarak dari ketiga-tiga titik itu.'), ans: blAb('Rujuk rajah.', `*O* ialah pusat bulatan yang melalui *${L[0]}*, *${L[1]}* dan *${L[2]}*. *O${L[0]}*, *O${L[1]}* dan *O${L[2]}* ialah jejari bulatan itu.`),
    work: [`Sambungkan *${L[0]}${L[1]}* dan *${L[0]}${L[2]}*. Kedua-duanya ialah perentas bagi satu bulatan.`, 'Bina pembahagi dua sama serenjang bagi setiap perentas.', 'Dua garis itu bertemu di pusat bulatan, *O*.'],
    fig: blSvg(a.map((v, i) => blDot(blP(v), 'pa', 6) + blTxt(blP(v, 119), L[i])).join(''), 'Kedudukan tiga titik'), figAns: blPusatAns(a, L) });
};

/* =================== 5.3 · Lilitan dan Luas Bulatan =================== */
const blUkur = (r, i) => { const pi = i == null ? r.p([7, 7, 3]) : [7, 3, 7][i % 3], D = i == null ? r.f() < .4 : i % 2 === 1; const j = pi === 7 ? (D ? r.p([7, 14, 21, 28, 35, 42, 56, 70]) / 2 : r.p([7, 14, 21, 28, 35, 42, 3.5, 10.5])) : D ? r.p([9, 10, 12, 13, 15, 16, 18, 20, 22, 25, 30]) / 2 : r.p([4, 5, 6, 8, 9, 10, 12, 15, 4.5, 6.2, 11]); return { pi, D, j, d: 2 * j, u: r.p(['cm', 'cm', 'cm', 'm', 'mm']) }; };
const blSebut = c => (c.D ? `diameter ${bn(c.d)} ${c.u}` : `jejari ${bn(c.j)} ${c.u}`);
BL.lilitan = (r, i) => { const c = blUkur(r, i), L = 2 * blV(c.pi) * c.j; return blQ({ q: `Hitung lilitan bulatan yang mempunyai ${blSebut(c)}. ${blPi(c.pi, L)}`, ans: blA(L, c.u), work: [c.D ? 'Lilitan = π*d*' : 'Lilitan = 2π*j*', c.D ? `= ${blS(c.pi)} × ${bn(c.d)}` : `= 2 × ${blS(c.pi)} × ${bn(c.j)}`, blEq(L, c.u)], fig: blRFig(`${bn(c.D ? c.d : c.j)} ${c.u}`, c.D) }); };
BL.luas = (r, i) => { const c = blUkur(r, i == null ? i : i + 1), A = blV(c.pi) * c.j * c.j; return blQ({ q: `Hitung luas bulatan yang mempunyai ${blSebut(c)}. ${blPi(c.pi, A)}`, ans: blA(A, c.u + '²'), work: [...(c.D ? [`Jejari = ${bn(c.d)} ÷ 2 = ${bn(c.j)} ${c.u}`] : []), 'Luas = π*j*²', `= ${blS(c.pi)} × ${bn(c.j)}²`, blEq(A, c.u + '²')], fig: blRFig(`${bn(c.D ? c.d : c.j)} ${c.u}`, c.D) }); };
const BLOBJ = [['Penutup botol', 3.2, 10.1], ['Syiling', 2.2, 6.9], ['Tin susu', 7, 22], ['Mangkuk', 14, 44], ['Pinggan', 21, 66], ['Jam dinding', 30, 94.2], ['Dulang', 40, 125.7], ['Tayar basikal', 60, 188.5], ['Cawan', 8.5, 26.7], ['Baldi', 25, 78.5]];
BL.nisbah = r => { const t = blShuf(r, BLOBJ.filter(x => (x[2] / x[1]).toFixed(2) === '3.14')).slice(0, 3); return blQ({ q: blJ(`Jadual menunjukkan diameter dan lilitan bagi tiga objek yang berbentuk bulat.`, `Hitung nilai ${fr('Lilitan', 'Diameter')} bagi setiap objek, betul kepada dua tempat perpuluhan.`, 'Apakah yang dapat anda simpulkan daripada nilai di (a)?'), ans: blAb('3.14, 3.14, 3.14', 'Nisbah lilitan kepada diameter adalah sama bagi semua bulatan, iaitu π.'), work: t.map(x => `${x[0]}: ${bn(x[2])} ÷ ${bn(x[1])} = 3.14`), fig: blTbl(['Objek', 'Diameter (cm)', 'Lilitan (cm)'], t.map(x => [x[0], bn(x[1]), bn(x[2])])) }); };
const blSekData = (r, sudut, js = [7, 14, 21, 28, 35, 42]) => { for (let n = 0; n < 400; n++) { const th = r.p(sudut), j = r.p(js), L = th / 360 * 44 / 7 * j, S = th / 360 * 22 / 7 * j * j; if (blDp2(L) && blDp2(S)) return { th, j, L, S }; } return { th: 90, j: 14, L: 22, S: 154 }; };
const blSatu = (a, i) => (i == null ? a : [a[i % a.length]]);
const BLAB = [['A', 'B'], ['P', 'Q'], ['M', 'N'], ['R', 'S'], ['K', 'L']];
const blPL = `${fr('Panjang lengkok', '2π*j*')} = ${fr('*θ*', '360°')}`, blLS = `${fr('Luas sektor', 'π*j*²')} = ${fr('*θ*', '360°')}`;
const blPer = th => fr(`${th}°`, '360°');
BL.lengkokM = (r, i) => { const { th, j, L } = blSekData(r, blSatu([90, 45, 120, 72, 60, 36, 150, 30], i)), [A, B] = r.p(BLAB); return blQ({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O* dengan jejari ${j} cm. Hitung panjang lengkok minor *${A}${B}* yang mencangkum ${th}° pada pusat. ${blG7}`, ans: `${bn(L)} cm`, work: [blPL, `Panjang lengkok = ${blPer(th)} × 2 × ${fr(22, 7)} × ${j}`, `= ${bn(L)} cm`], fig: blSekFig(th, r.i(0, 23) * 15, { arc: true, th: `${th}°`, jl: `${j} cm`, L: [A, B] }) }); };
BL.sektorM = (r, i) => { const { th, j, S } = blSekData(r, blSatu([60, 135, 90, 36, 120, 45, 72, 150, 30], i)), [A, B] = r.p(BLAB); return blQ({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O* dengan jejari ${j} cm. Hitung luas sektor minor *${A}O${B}*. ${blG7}`, ans: `${bn(S)} cm²`, work: [blLS, `Luas sektor = ${blPer(th)} × ${fr(22, 7)} × ${j}²`, `= ${bn(S)} cm²`], fig: blSekFig(th, r.i(0, 23) * 15, { th: `${th}°`, jl: `${j} cm`, L: [A, B], c: 'gr' }) }); };
BL.sebahagian = (r, i) => {
  const [n, k, a, b] = [['semi bulatan', .5, 1, 2], ['sukuan bulatan', .25, 1, 4], ['tiga suku bulatan', .75, 3, 4]][i == null ? r.i(0, 2) : i % 3], j = r.p([7, 14, 21, 28]), A = k * 22 / 7 * j * j, th = 360 * k, z = 90;
  const fig = blSvg(blCirc('mu', 1.5) + `<path d="M0 0 L${blXY(blP(z))} ${blArcA(z, z + th)} Z" ${blFill('tr', .28)}/>` + (k === .25 ? blTegak([0, 0], [-50, 0], [0, -50]) : '') + blTxt([28, k === .75 ? -60 : -50], `${j} cm`, 'tx', 16) + blO(k === .75 ? [14, -14] : [15, 14]), vcap(n));
  return blQ({ q: `Kawasan berlorek dalam gambar rajah ialah ${n} yang berpusat *O* dan berjejari ${j} cm. Hitung luas kawasan berlorek itu. ${blG7}`, ans: `${bn(A)} cm²`, work: [`Luas = ${fr(a, b)} × π*j*²`, `= ${fr(a, b)} × ${fr(22, 7)} × ${j}²`, `= ${bn(A)} cm²`], fig });
};
// sederhana
const blHub = (r, i, n) => (i == null ? r.i(0, n - 1) : i % n);
BL.dariLilitan = (r, i) => {
  const k = blHub(r, i, 2), pi = r.p([7, 7, 3]), u = r.p(['cm', 'cm', 'm']), j = pi === 7 ? r.p([3.5, 7, 10.5, 14, 17.5, 21, 28, 35]) : 0, L = pi === 7 ? 44 / 7 * j : r.p([20, 30.5, 45, 52.6, 60, 75.4, 90, 18.8]), J = L / 2 / blV(pi);
  if (k) return blQ({ q: `Diberi lilitan sebuah bulatan ialah ${bn(L)} ${u}. Hitung jejari bulatan itu. ${blPi(pi, J)}`, ans: blA(J, u), work: ['Lilitan = 2π*j*', `2 × ${blS(pi)} × *j* = ${bn(L)}`, pi === 7 ? `*j* = ${bn(L)} × ${fr(7, 44)}` : `*j* = ${bn(L)} ÷ 6.284`, blEq(J, u)] });
  return blQ({ q: `Diberi lilitan sebuah bulatan ialah ${bn(L)} ${u}. Hitung diameter bulatan itu. ${blPi(pi, 2 * J)}`, ans: blA(2 * J, u), work: ['Lilitan = π*d*', `${blS(pi)} × *d* = ${bn(L)}`, pi === 7 ? `*d* = ${bn(L)} × ${fr(7, 22)}` : `*d* = ${bn(L)} ÷ 3.142`, blEq(2 * J, u)] });
};
BL.dariLuas = r => { const j = r.p([3.5, 7, 10.5, 14, 21, 28, 2.8, 5.6, 6.3, 9.1]), A = 22 / 7 * j * j; return blQ({ q: blJ(`Luas sebuah bulatan ialah ${bn(A)} cm². Hitung`, 'jejari,', `lilitan bulatan itu. ${blG7}`), ans: blAb(`${bn(j)} cm`, `${bn(44 / 7 * j)} cm`), work: [`${fr(22, 7)} × *j*² = ${bn(A)}`, `*j*² = ${bn(A)} × ${fr(7, 22)} = ${bn(j * j)}`, `*j* = ${rt(bn(j * j))} = ${bn(j)} cm`, `Lilitan = 2 × ${fr(22, 7)} × ${bn(j)} = ${bn(44 / 7 * j)} cm`] }); };
BL.lilitanLuas = r => { const j = r.p([3.5, 7, 10.5, 14, 17.5, 21, 24.5, 28, 1.75, 6.3]), L = 44 / 7 * j, A = 22 / 7 * j * j; return blQ({ q: `Hitung luas bulatan jika lilitannya ialah ${bn(L)} cm. ${blPi(7, A)}`, ans: blA(A, 'cm²'), work: [`2 × ${fr(22, 7)} × *j* = ${bn(L)}`, `*j* = ${bn(L)} × ${fr(7, 44)} = ${bn(j)} cm`, `Luas = ${fr(22, 7)} × ${bn(j)}²`, blEq(A, 'cm²')] }); };
BL.major = (r, i) => {
  const k = blHub(r, i, 2), { th, j } = blSekData(r, [40, 60, 72, 80, 90, 108, 120, 135, 150]), t = 360 - th, L = t / 360 * 44 / 7 * j, S = t / 360 * 22 / 7 * j * j, [A, B] = r.p(BLAB), z = r.i(0, 23) * 15;
  if (k) return blQ({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O* dengan jejari ${j} cm. Hitung luas sektor major *${A}O${B}*. ${blPi(7, S)}`, ans: blA(S, 'cm²'), work: [`Sudut pada pusat = 360° − ${th}° = ${t}°`, `Luas sektor major = ${blPer(t)} × ${fr(22, 7)} × ${j}²`, blEq(S, 'cm²')], fig: blSekFig(th, z, { major: true, th: `${th}°`, jl: `${j} cm`, L: [A, B], c: 'gr' }) });
  return blQ({ q: `Gambar rajah menunjukkan sebuah bulatan berpusat *O* dengan jejari ${j} cm. Hitung panjang lengkok major *${A}${B}*. ${blPi(7, L)}`, ans: blA(L, 'cm'), work: [`Sudut pada pusat = 360° − ${th}° = ${t}°`, `Panjang lengkok major = ${blPer(t)} × 2 × ${fr(22, 7)} × ${j}`, blEq(L, 'cm')], fig: blSekFig(th, z, { major: true, arc: true, th: `${th}°`, jl: `${j} cm`, L: [A, B] }) });
};
BL.sudut = (r, i) => {
  const k = blHub(r, i, 2), { th, j, L, S } = blSekData(r, [24, 30, 36, 40, 45, 54, 60, 72, 80, 100, 108, 120, 135, 150]), [A, B] = r.p(BLAB), u = r.p(['cm', 'cm', 'm']), z = r.i(0, 23) * 15;
  if (k) return blQ({ q: `Diberi luas sektor *${A}O${B}* ialah ${bn(S)} ${u}² dan jejarinya ${j} ${u}. Hitung sudut pada pusat, *θ*. ${blG7}`, ans: `*θ* = ${th}°`, work: [blLS, `${fr('*θ*', '360°')} = ${bn(S)} ÷ (${fr(22, 7)} × ${j}²) = ${fr(bn(S), bn(22 / 7 * j * j))}`, `*θ* = ${fr(bn(S), bn(22 / 7 * j * j))} × 360° = ${th}°`], fig: blSekFig(th, z, { th: 'θ', jl: `${j} ${u}`, L: [A, B], c: 'gr' }) });
  return blQ({ q: `Panjang lengkok *${A}${B}* bagi sebuah bulatan berjejari ${j} ${u} ialah ${bn(L)} ${u}. Hitung sudut pada pusat, *θ*. ${blG7}`, ans: `*θ* = ${th}°`, work: [blPL, `${fr('*θ*', '360°')} = ${bn(L)} ÷ (2 × ${fr(22, 7)} × ${j}) = ${fr(bn(L), bn(44 / 7 * j))}`, `*θ* = ${fr(bn(L), bn(44 / 7 * j))} × 360° = ${th}°`], fig: blSekFig(th, z, { arc: true, th: 'θ', jl: `${j} ${u}`, L: [A, B] }) });
};
BL.jejLengkok = r => { const { th, j, L } = blSekData(r, [30, 40, 45, 60, 72, 80, 100, 120, 135, 150, 200, 240], [7, 10.5, 14, 21, 28, 35, 42]); return blQ({ q: `Panjang lengkok suatu bulatan ialah ${bn(L)} cm dan sudut pada pusat bulatan ialah ${th}°. Hitung jejari bulatan itu. ${blG7}`, ans: `${bn(j)} cm`, work: [blPL, `2 × ${fr(22, 7)} × *j* = ${bn(L)} × ${fr('360°', `${th}°`)} = ${bn(44 / 7 * j)}`, `*j* = ${bn(44 / 7 * j)} × ${fr(7, 44)} = ${bn(j)} cm`] }); };
BL.perimSektor = r => { const { th, j, L } = blSekData(r, [45, 60, 72, 90, 120, 135, 150]), p = L + 2 * j, [A, B] = r.p(BLAB); return blQ({ q: `Gambar rajah menunjukkan sektor *${A}O${B}* yang berpusat di *O*. Hitung perimeter sektor itu. ${blG7}`, ans: `${bn(p)} cm`, work: [`Panjang lengkok *${A}${B}* = ${blPer(th)} × 2 × ${fr(22, 7)} × ${j} = ${bn(L)} cm`, `Perimeter = ${bn(L)} + ${j} + ${j}`, `= ${bn(p)} cm`], fig: (() => { const m = 90, a = m - th / 2, b = m + th / 2; return blSvg(`<path d="M0 40 L${blXY(blAdd(blP(a, 130), [0, 40]))} A130 130 0 0 0 ${blXY(blAdd(blP(b, 130), [0, 40]))} Z" ${blFill('tr', .22)}/>` + blArc(a, b, 24, 'am', 2.5, [0, 40]) + blTxt([0, th < 60 ? -14 : -2], `${th}°`, 'am', 16) + blTxt(blAdd(blAdd(blP(a, 70), blP(a - 90, 24)), [0, 40]), `${j} cm`, 'tx', 16) + blDot([0, 40]) + blTxt([0, 58], 'O') + blTxt(blAdd(blP(a, 144), [0, 40]), A) + blTxt(blAdd(blP(b, 144), [0, 40]), B), 'Sektor bulatan', '-160 -110 320 200'); })() }); };
BL.terbit = r => {
  const j = r.p([7, 14, 21, 28, 35]), n = 12, R = 88, w = R * Math.sin(Math.PI / n), h = R * Math.cos(Math.PI / n), x0 = -w * n / 2 + w / 2; let s = '';
  for (let i = 0; i < n; i++) { const x = x0 + i * w, up = i % 2 === 0, f = v => v.toFixed(2); s += `<path d="M${f(x)} ${up ? 0 : f(h)} L${f(x - w)} ${up ? f(h) : 0} A${R} ${R} 0 0 ${up ? 0 : 1} ${f(x + w)} ${up ? f(h) : 0} Z" ${blFill(up ? 'tr' : 'am', .3, 2)}/>`; }
  return blQ({ q: blJ(`Sebuah bulatan berjejari ${j} cm dipotong kepada 12 sektor yang sama besar. Semua sektor itu disusun semula seperti dalam gambar rajah supaya bentuknya menghampiri sebuah segi empat tepat. ${blG7}`, 'Nyatakan tinggi segi empat tepat itu.', 'Hitung panjang tapak segi empat tepat itu.', 'Seterusnya, hitung luas segi empat tepat itu.'), ans: blAb(`${j} cm`, `${bn(22 / 7 * j)} cm`, `${bn(22 / 7 * j * j)} cm²`), work: ['Tinggi = jejari bulatan', `Tapak = ${fr(1, 2)} × lilitan = ${fr(1, 2)} × 2 × ${fr(22, 7)} × ${j} = ${bn(22 / 7 * j)} cm`, `Luas = tapak × tinggi = ${bn(22 / 7 * j)} × ${j} = ${bn(22 / 7 * j * j)} cm²`, 'Luas ini sama dengan luas bulatan, iaitu π*j*².'], fig: blSvg(s, 'Dua belas sektor yang disusun semula', '-160 -14 320 118') });
};
BL.silap3 = (r, i) => {
  const N = r.p(['Hana', 'Chong Wei', 'Devi', 'Irfan', 'Melissa']), k = blHub(r, i, 3), { th, j, L, S } = blSekData(r, [45, 60, 72, 90, 120, 135]), d = r.p([14, 28, 42, 56]);
  const T = [
    [`Diameter sebuah bulatan ialah ${d} cm. ${N} menghitung luas bulatan itu seperti yang berikut.<br>Luas = ${fr(22, 7)} × ${d}² = ${bn(22 / 7 * d * d)} cm²`, `Tidak betul. ${N} menggunakan diameter, bukan jejari. Luas = ${bn(22 / 28 * d * d)} cm².`, [`Jejari = ${d} ÷ 2 = ${d / 2} cm`, `Luas = ${fr(22, 7)} × ${d / 2}² = ${bn(22 / 28 * d * d)} cm²`]],
    [`Jejari sebuah semi bulatan ialah ${j} cm. ${N} menghitung perimeter semi bulatan itu seperti yang berikut.<br>Perimeter = ${fr(1, 2)} × 2 × ${fr(22, 7)} × ${j} = ${bn(22 / 7 * j)} cm`, `Tidak betul. ${N} tidak menambah panjang diameter. Perimeter = ${bn(22 / 7 * j + 2 * j)} cm.`, [`Panjang lengkok = ${bn(22 / 7 * j)} cm`, `Diameter = 2 × ${j} = ${2 * j} cm`, `Perimeter = ${bn(22 / 7 * j)} + ${2 * j} = ${bn(22 / 7 * j + 2 * j)} cm`]],
    [`Sebuah sektor berjejari ${j} cm mempunyai sudut ${th}° pada pusat. ${N} menghitung luas sektor itu seperti yang berikut.<br>Luas = ${blPer(th)} × 2 × ${fr(22, 7)} × ${j} = ${bn(L)} cm²`, `Tidak betul. ${N} menggunakan rumus panjang lengkok. Luas sektor = ${bn(S)} cm².`, [`Luas sektor = ${blPer(th)} × π*j*²`, `= ${blPer(th)} × ${fr(22, 7)} × ${j}² = ${bn(S)} cm²`]]
  ][k];
  return blQ({ q: blJ(`${T[0]}<br>Adakah cara ${N} betul? Berikan sebab untuk jawapan anda.`), ans: T[1], work: T[2] });
};
// sukar
const blPath = (d, c, op = .28, w = 3) => `<path d="${d}" fill-rule="evenodd" ${blFill(c, op, w)}/>`;
const blBul = (x, y, r) => `M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
const BLK3 = [
  r => { const [p, l, m, n, d] = r.p([[10, 7.5, 4, 3, 1.4], [12, 9, 4, 3, 2.1], [9, 7, 3, 2, 2.1], [8, 6, 3, 2, 1.4]]), A = 22 / 7 * d * d / 4, B = m * n * A, k = 240 / p, H = l * k, R = d / 2 * k; let c = ''; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) c += `<circle cx="${(-120 + 240 * (i + .5) / m).toFixed(1)}" cy="${(-H / 2 + H * (j + .5) / n).toFixed(1)}" r="${R.toFixed(1)}" ${blFill('pa', .35, 2)}/>`; return { q: blJ(`Gambar rajah menunjukkan lantai sebuah bilik mesyuarat yang berbentuk segi empat tepat. Lantai itu dihampar dengan ${m * n} bidang permaidani berbentuk bulatan yang sama saiz. Diameter setiap permaidani ialah ${d * 100} cm.<br>Hitung luas, dalam m², lantai yang tidak diliputi permaidani. ${blG7}`), ans: `${bn(p * l - B)} m²`, work: [`Jejari permaidani = ${d * 100} ÷ 2 = ${bn(d * 50)} cm = ${bn(d / 2)} m`, `Luas satu permaidani = ${fr(22, 7)} × ${bn(d / 2)}² = ${bn(A)} m²`, `Luas ${m * n} permaidani = ${m * n} × ${bn(A)} = ${bn(B)} m²`, `Luas lantai = ${p} × ${l} = ${bn(p * l)} m²`, `Kawasan yang tidak diliputi = ${bn(p * l)} − ${bn(B)} = ${bn(p * l - B)} m²`], fig: blSvg(`<rect x="-120" y="${-H / 2}" width="240" height="${H}" ${blFill('tr', .15)}/>` + c + blTxt([0, H / 2 + 16], `${p} m`, 'tx', 16) + blTxt([146, 0], `${l} m`, 'tx', 16), 'Lantai dengan permaidani bulat', `-135 ${-H / 2 - 14} 315 ${H + 46}`) }; },
  r => { const [d, c, a] = r.p([[14, 50, 48], [21, 75, 72], [28, 35, 21], [35, 91, 84], [42, 58, 40]]), k = 240 / (a + d), w = a * k, h = d * k, p = 2 * a + 22 / 7 * d; return { q: blJ(`Gambar rajah menunjukkan pelan sebuah gelanggang. *ABCD* ialah sebuah segi empat tepat. *APB* dan *DQC* ialah semi bulatan. Diberi *AB* = ${d} m dan *AC* = ${c} m.<br>Hitung perimeter gelanggang itu. ${blG7}`), ans: `${bn(p)} m`, work: [`*AD* = *BC* = ${rt(`${c}² − ${d}²`)} = ${a} m`, `Dua semi bulatan = satu bulatan berdiameter ${d} m`, `Lilitan = ${fr(22, 7)} × ${d} = ${bn(22 / 7 * d)} m`, `Perimeter = ${bn(22 / 7 * d)} + ${a} + ${a} = ${bn(p)} m`], fig: blSvg(`<path d="M${-w / 2} ${-h / 2} H${w / 2} A${h / 2} ${h / 2} 0 0 1 ${w / 2} ${h / 2} H${-w / 2} A${h / 2} ${h / 2} 0 0 1 ${-w / 2} ${-h / 2} Z" ${blFill('tr', .2)}/>` + blLn([-w / 2, -h / 2], [-w / 2, h / 2], 'mu', 2) + blLn([w / 2, -h / 2], [w / 2, h / 2], 'mu', 2) + blLn([-w / 2, -h / 2], [w / 2, h / 2], 'pa', 2, true) + [[-w / 2, -h / 2 - 14, 'A'], [-w / 2, h / 2 + 15, 'B'], [w / 2, h / 2 + 15, 'C'], [w / 2, -h / 2 - 14, 'D'], [-134, 0, 'P'], [134, 0, 'Q']].map(([x, y, t]) => blTxt([x, y], t)).join(''), 'Pelan gelanggang', `-150 ${-h / 2 - 32} 300 ${h + 64}`) }; },
  r => { const [R, s] = r.p([[12, 8], [10, 6], [16, 11], [20, 14], [8, 5]]), k = 190 / R, a = s * k; return { q: blJ(`Gambar rajah menunjukkan sukuan bulatan *OPQ* berpusat *O*. *ORST* ialah sebuah segi empat sama. Diberi *OP* = ${R} cm dan *OR* = ${s} cm.<br>Hitung luas, dalam cm², kawasan berlorek. Berikan jawapan dalam sebutan π.`), ans: `(${R * R / 4}π − ${s * s}) cm²`, work: [`Luas sukuan = ${fr(1, 4)} × π × ${R}² = ${R * R / 4}π cm²`, `Luas segi empat sama = ${s}² = ${s * s} cm²`, `Luas kawasan berlorek = (${R * R / 4}π − ${s * s}) cm²`], fig: blSvg(blPath(`M0 0 V-190 A190 190 0 0 1 190 0 Z M0 0 H${a} V${-a} H0 Z`, 'pu', .3) + blTegak([0, 0], [50, 0], [0, -50]) + [[-14, 8, 'O'], [-14, -190, 'P'], [190, 16, 'Q'], [-14, -a, 'R'], [a - 14, -a + 16, 'S'], [a, 16, 'T']].map(([x, y, t]) => blTxt([x, y], t)).join(''), 'Sukuan bulatan dan segi empat sama', '-35 -210 250 245') }; },
  r => { const [j, a, b, c] = r.p([[7, 9, 12, 15], [21, 27, 36, 45], [14, 20, 21, 29], [7, 8, 15, 17], [28, 40, 42, 58]]), k = 210 / b, l = 11 / 7 * j, p = a - j + b - j + c + l, J = j * k, H = a * k; return { q: blJ(`Gambar rajah menunjukkan sebuah segi tiga bersudut tegak *PRT*. *R* ialah pusat bagi sukuan bulatan *RQS*. Diberi *RS* = ${j} cm, *ST* = ${b - j} cm dan *PQ* = ${a - j} cm.<br>Hitung perimeter kawasan berlorek. ${blG7}`), ans: `${bn(p)} cm`, work: [`*PR* = ${a - j} + ${j} = ${a} cm dan *RT* = ${j} + ${b - j} = ${b} cm`, `*PT* = ${rt(`${a}² + ${b}²`)} = ${c} cm`, `Lengkok *QS* = ${fr(1, 4)} × 2 × ${fr(22, 7)} × ${j} = ${bn(l)} cm`, `Perimeter = ${a - j} + ${bn(l)} + ${b - j} + ${c} = ${bn(p)} cm`], fig: blSvg(`<path d="M0 ${-H} L0 ${-J} A${J} ${J} 0 0 1 ${J} 0 L210 0 Z" ${blFill('gr', .3)}/>` + blLn([0, 0], [0, -J], 'tx', 2.5) + blLn([0, 0], [J, 0], 'tx', 2.5) + blTegak([0, 0], [50, 0], [0, -50]) + [[0, -H - 14, 'P'], [-14, -J, 'Q'], [-12, 10, 'R'], [J, 17, 'S'], [224, 6, 'T']].map(([x, y, t]) => blTxt([x, y], t)).join(''), 'Segi tiga bersudut tegak dan sukuan bulatan', `-35 ${-H - 30} 275 ${H + 62}`) }; },
  r => { const [w, h] = r.p([[28, 20], [14, 10], [42, 28], [56, 40], [28, 24]]), k = 220 / w, H = h * k, A = w * h, T = w * h / 8, S = 11 / 7 * w * w / 4; return { q: blJ(`Gambar rajah menunjukkan sebidang tanah berbentuk segi empat tepat *JLNP* yang dimiliki oleh Puan Halimah. *K* ialah titik tengah *JL* dan *M* ialah titik tengah *LN*. Puan Halimah menanam cili di kawasan segi tiga *KLM* dan kawasan semi bulatan. Kawasan berlorek dibiarkan kosong.<br>Hitung luas kawasan berlorek. ${blG7}`), ans: `${bn(A - T - S)} m²`, work: [`Luas tanah = ${w} × ${h} = ${bn(A)} m²`, `Luas segi tiga *KLM* = ${fr(1, 2)} × ${w / 2} × ${h / 2} = ${bn(T)} m²`, `Luas semi bulatan = ${fr(1, 2)} × ${fr(22, 7)} × ${w / 2}² = ${bn(S)} m²`, `Kawasan berlorek = ${bn(A)} − ${bn(T)} − ${bn(S)} = ${bn(A - T - S)} m²`], fig: blSvg(`<rect x="-110" y="${-H}" width="220" height="${H}" style="fill:none;stroke:var(--mu)" stroke-width="3"/>` + `<path d="M-110 0 V${-H} H0 L110 ${-H / 2} V0 A110 110 0 0 0 -110 0 Z" ${blFill('pu', .3)}/>` + [[-110, -H - 14, 'J'], [0, -H - 14, 'K'], [112, -H - 14, 'L'], [126, -H / 2, 'M'], [124, 6, 'N'], [-124, 6, 'P']].map(([x, y, t]) => blTxt([x, y], t)).join('') + blTxt([0, 18], `${w} m`, 'tx', 16) + blTxt([-138, -H / 2], `${h} m`, 'tx', 16), 'Tanah segi empat tepat dengan semi bulatan', `-172 ${-H - 32} 320 ${H + 66}`) }; },
  r => { const e = r.p([7, 14, 21, 28]), q = 11 / 14 * e * e, S = q + 6 * q; return { q: blJ(`Kelab Memanah ingin mengecat sebuah papan sasaran yang terdiri daripada dua bulatan berpusat *O*. Diameter *AOC* dan diameter *BOD* adalah berserenjang. Diberi *OE* = *ED* = ${e} cm.<br>Hitung luas kawasan berlorek yang akan dicat. ${blG7}`), ans: `${bn(S)} cm²`, work: [`Luas sukuan kecil = ${fr(1, 4)} × ${fr(22, 7)} × ${e}² = ${bn(q)} cm²`, `Luas sukuan besar = ${fr(1, 4)} × ${fr(22, 7)} × ${2 * e}² = ${bn(4 * q)} cm²`, `Satu bahagian luar = ${bn(4 * q)} − ${bn(q)} = ${bn(3 * q)} cm²`, `Kawasan berlorek = ${bn(q)} + 2 × ${bn(3 * q)} = ${bn(S)} cm²`], fig: blSvg(blCirc() + blCirc('mu', 3, 50) + [`M0 0 L0 -50 A50 50 0 0 0 -50 0 Z`, 'M0 -100 A100 100 0 0 1 100 0 L50 0 A50 50 0 0 0 0 -50 Z', 'M-100 0 A100 100 0 0 0 0 100 L0 50 A50 50 0 0 1 -50 0 Z'].map(d => blPath(d, 'pa', .4, 2)).join('') + blLn([-100, 0], [100, 0], 'tx', 2) + blLn([0, -100], [0, 100], 'tx', 2) + [[0, -118, 'A'], [-118, 0, 'B'], [0, 118, 'C'], [118, 0, 'D'], [62, 15, 'E'], [14, 15, 'O']].map(([x, y, t]) => blTxt([x, y], t)).join(''), 'Papan sasaran') }; },
  r => { const R = r.p([21, 42, 63]), q = R / 3, A = 22 / 7 * R * R, B = 22 / 7 * q * q, s = 100 / 3; return { q: blJ(`Gambar rajah menunjukkan sebuah siling berbentuk bulatan yang dihiasi dengan lima buah cermin bulat yang sama saiz. Tiga buah cermin yang bersentuhan muat dengan tepat pada diameter siling itu. Jejari siling itu ialah ${R} cm.<br>Hitung luas siling yang tidak dilitupi cermin. ${blG7}`), ans: `${bn(A - 5 * B)} cm²`, work: [`Jejari cermin = ${R} ÷ 3 = ${q} cm`, `Luas siling = ${fr(22, 7)} × ${R}² = ${bn(A)} cm²`, `Luas lima cermin = 5 × ${fr(22, 7)} × ${q}² = ${bn(5 * B)} cm²`, `Kawasan yang tidak dilitupi = ${bn(A)} − ${bn(5 * B)} = ${bn(A - 5 * B)} cm²`], fig: blSvg(blPath(blBul(0, 0, 100) + [[0, 0], [2 * s, 0], [-2 * s, 0], [0, 2 * s], [0, -2 * s]].map(([x, y]) => blBul(+x.toFixed(2), +y.toFixed(2), +s.toFixed(2))).join(' '), 'gr', .3), 'Siling dengan lima cermin bulat', '-120 -115 240 230') }; },
  r => { const [d, km] = r.p([[70, 1.1], [56, 0.88], [63, 1.98], [49, 1.54], [42, 0.66]]), L = 22 / 7 * d, n = km * 100000 / L; return { q: blJ(`Diameter tayar basikal ${r.p(['Danial', 'Xin Yi', 'Suresh'])} ialah ${d} cm. Jarak dari rumahnya ke sekolah ialah ${km} km. ${blG7}`, 'Hitung lilitan tayar basikal itu.', 'Berapakah bilangan pusingan lengkap yang dibuat oleh tayar itu dari rumah ke sekolah?'), ans: blAb(`${bn(L)} cm`, `${bn(Math.round(n))} pusingan`), work: [`Lilitan = ${fr(22, 7)} × ${d} = ${bn(L)} cm`, `${km} km = ${bn(Math.round(km * 1e5))} cm`, `Bilangan pusingan = ${bn(Math.round(km * 1e5))} ÷ ${bn(L)} = ${bn(Math.round(n))}`] }; },
  r => { const [j, a, m] = r.p([[21, '8:10', 20], [14, '9:05', 45], [10.5, '2:15', 40], [28, '3:00', 15], [21, '7:20', 25]]), L = m / 60 * 44 / 7 * j, [H, M] = a.split(':').map(Number), t = H * 60 + M + m; return { q: blJ(`Panjang jarum minit sebuah jam ialah ${j} cm. Hitung jarak yang dilalui oleh hujung jarum minit itu dari pukul ${a} hingga pukul ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}. ${blPi(7, L)}`), ans: blA(L, 'cm'), work: [`Masa yang berlalu = ${m} minit`, `Sudut yang dilalui = ${fr(m, 60)} × 360° = ${6 * m}°`, `Jarak = ${blPer(6 * m)} × 2 × ${fr(22, 7)} × ${j}`, blEq(L, 'cm')] }; },
  r => { const [j, w, h] = r.p([[7, 3.5, 20], [10.5, 3.5, 30], [14, 7, 15], [21, 7, 12]]), R = j + w, A = 22 / 7 * (R * R - j * j), k = 100 / R; return { q: blJ(`Sebuah kolam ikan berbentuk bulatan mempunyai jejari ${j} m. Satu laluan pejalan kaki selebar ${w} m dibina di sekeliling kolam itu seperti dalam gambar rajah. Laluan itu akan dipasang dengan jubin pada kos RM${h} semeter persegi. ${blG7}`, 'Hitung luas laluan pejalan kaki itu.', 'Hitung jumlah kos pemasangan jubin.'), ans: blAb(`${bn(A)} m²`, `RM${bn(A * h)}`), work: [`Jejari bulatan besar = ${j} + ${w} = ${R} m`, `Luas laluan = ${fr(22, 7)} × ${R}² − ${fr(22, 7)} × ${j}² = ${bn(22 / 7 * R * R)} − ${bn(22 / 7 * j * j)} = ${bn(A)} m²`, `Kos = ${bn(A)} × RM${h} = RM${bn(A * h)}`], fig: blSvg(`<circle cx="0" cy="0" r="${(j * k).toFixed(1)}" ${blFill('tr', .3, 2)}/>` + blPath(blBul(0, 0, 100) + blBul(0, 0, +(j * k).toFixed(1)), 'am', .3) + blLn([0, 0], blP(140, j * k), 'tx', 2.5) + blTxt(blAdd(blP(140, j * k / 2), blP(50, 15)), `${j} m`, 'tx', 15) + blUk([+(j * k).toFixed(1), 0], [100, 0], '') + blTxt([(100 + j * k) / 2 + (j * k > 70 ? 45 : 0), j * k > 70 ? 0 : -14], `${w} m`, 'tx', 15) + blDot([0, 0]), 'Kolam dan laluan di sekelilingnya') }; },
  r => { const [R, b, th] = r.p([[42, 28, 120], [35, 28, 90], [56, 42, 90], [49, 28, 120]]), q = R - b, A = th / 360 * 22 / 7 * (R * R - q * q), k = 150 / R, a1 = 90 - th / 2, a2 = 90 + th / 2, Q = +(q * k).toFixed(2); return { q: blJ(`Gambar rajah menunjukkan kawasan cermin kereta yang disapu oleh sebatang pengelap. Pengelap itu berputar sebanyak ${th}° pada titik *O*. Panjang keseluruhan pengelap ialah ${R} cm dan panjang bilah getahnya ialah ${b} cm.<br>Hitung luas kawasan berlorek yang disapu oleh bilah getah itu. ${blPi(7, A)}`), ans: blA(A, 'cm²'), work: [`Jejari sektor kecil = ${R} − ${b} = ${q} cm`, `Luas sektor besar = ${blPer(th)} × ${fr(22, 7)} × ${R}² = ${blDp2(th / 360 * 22 / 7 * R * R) ? bn(th / 360 * 22 / 7 * R * R) : b2(th / 360 * 22 / 7 * R * R)} cm²`, `Luas sektor kecil = ${blPer(th)} × ${fr(22, 7)} × ${q}² = ${blDp2(th / 360 * 22 / 7 * q * q) ? bn(th / 360 * 22 / 7 * q * q) : b2(th / 360 * 22 / 7 * q * q)} cm²`, `Kawasan yang disapu = ${blA(A, 'cm²')}`], fig: blSvg(`<path d="M${blXY(blP(a1, 150))} ${blArcA(a1, a2, 150)} L${blXY(blP(a2, Q))} A${Q} ${Q} 0 0 1 ${blXY(blP(a1, Q))} Z" ${blFill('tr', .3)}/>` + blLn([0, 0], blP(a1, Q), 'mu', 3) + blLn([0, 0], blP(a2, Q), 'mu', 3) + blTxt(blAdd(blP(a1, Q + (150 - Q) / 2), blP(a1 - 90, 27)), `${b} cm`, 'tx', 15) + blDot([0, 0]) + blTxt([0, 17], 'O'), 'Kawasan yang disapu pengelap', '-165 -165 330 200') }; },
  r => { const [d1, h1, d2, h2] = r.p([[21, 18, 28, 28], [14, 11, 28, 32], [28, 22, 35, 40], [21, 15, 35, 45]]), A = 22 / 28 * d1 * d1, B = 22 / 28 * d2 * d2, ra = A / h1, rb = B / h2, m = rb > ra; return { q: blJ(`Jadual menunjukkan diameter dan harga dua jenis pizza yang sama tebal di sebuah restoran.<br>Pizza yang manakah lebih berbaloi untuk dibeli? Tunjukkan pengiraan anda. ${blG7}`), ans: `Pizza ${m ? 'besar' : 'kecil'}, kerana setiap RM1 memberikan luas yang lebih besar, iaitu ${b2(Math.max(ra, rb))} cm².`, work: [`Luas pizza kecil = ${fr(22, 7)} × ${bn(d1 / 2)}² = ${bn(A)} cm²`, `Luas pizza besar = ${fr(22, 7)} × ${bn(d2 / 2)}² = ${bn(B)} cm²`, `Pizza kecil: ${bn(A)} ÷ ${h1} = ${b2(ra)} cm² bagi setiap RM1`, `Pizza besar: ${bn(B)} ÷ ${h2} = ${b2(rb)} cm² bagi setiap RM1`], fig: blTbl(['Pizza', 'Diameter (cm)', 'Harga'], [['Kecil', d1, `RM${h1}`], ['Besar', d2, `RM${h2}`]]) }; },
  r => { const s = r.p([28, 56, 84, 14]), A = 22 / 28 * s * s; return { q: blJ(`Puan Mages mempunyai dua keping kad berbentuk segi empat sama dengan sisi ${s} cm. Dia memotong satu bulatan yang terbesar daripada kad pertama dan empat bulatan yang sama saiz daripada kad kedua, seperti dalam gambar rajah. ${blG7}`, 'Hitung luas kad pertama yang tinggal.', 'Puan Mages berkata luas kad kedua yang tinggal adalah lebih kecil. Adakah dia betul? Tunjukkan pengiraan anda.'), ans: blAb(`${bn(s * s - A)} cm²`, `Tidak betul. Luas kad kedua yang tinggal juga ialah ${bn(s * s - A)} cm².`), work: [`Luas kad = ${s}² = ${bn(s * s)} cm²`, `Kad pertama: jejari = ${s / 2} cm, luas bulatan = ${bn(A)} cm²`, `Baki = ${bn(s * s)} − ${bn(A)} = ${bn(s * s - A)} cm²`, `Kad kedua: jejari = ${bn(s / 4)} cm, luas empat bulatan = 4 × ${fr(22, 7)} × ${bn(s / 4)}² = ${bn(A)} cm²`, `Baki = ${bn(s * s - A)} cm²`], fig: blSvg([-80, 80].map((x, i) => `<rect x="${x - 65}" y="-65" width="130" height="130" ${blFill('am', .25)}/>` + (i ? [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => `<circle cx="${x + a * 32.5}" cy="${b * 32.5}" r="32.5" style="fill:var(--diag);stroke:var(--mu)" stroke-width="2"/>`).join('') : `<circle cx="${x}" cy="0" r="65" style="fill:var(--diag);stroke:var(--mu)" stroke-width="2"/>`) + blTxt([x, 82], i ? 'Kad kedua' : 'Kad pertama', 'tx', 16)).join(''), 'Dua keping kad', '-155 -75 310 172') }; }
];
BL.k53 = (r, i) => blQ(blPilih(BLK3, r, i));

/* =================== GEN / WG / WSPLAN =================== */
const blGen = (...k) => k.map(n => () => BL[n](blRG));
const GEN = {
  '5.1': { m: blGen('namaRajah', 'bahagian', 'isi', 'jd', 'binaBulatan', 'binaDiameter', 'sudutPusat'), s: blGen('bs1', 'mungkin', 'samaKaki', 'binaPerentas', 'binaSektor'), k: blGen('k51', 'k51', 'binaK') },
  '5.2': { m: blGen('separuh', 'samaJarak', 'paksi', 'tegak', 'isi2'), s: blGen('pitaPer', 'pitaJar', 'pitaJej', 'silapPer', 'bs2', 'banding', 'cariPusat', 'susun'), k: blGen('k52', 'k52', 'k52', 'tangki') },
  '5.3': { m: blGen('lilitan', 'luas', 'nisbah', 'lengkokM', 'sektorM', 'sebahagian'), s: blGen('dariLilitan', 'dariLuas', 'lilitanLuas', 'major', 'sudut', 'jejLengkok', 'perimSektor', 'terbit', 'silap3'), k: blGen('k53', 'k53', 'k53') }
};
const WG = {};
Object.keys(BL).forEach(n => { WG[n] = i => BL[n](blRW, i); });
const WSPLAN = {
  '5.1': [['m', 'namaRajah', 3], ['m', 'bahagian', 5], ['m', 'isi', 3], ['m', 'jd', 4], ['m', 'binaBulatan', 2], ['m', 'binaDiameter', 2], ['m', 'sudutPusat', 2], ['s', 'bs1', 3], ['s', 'mungkin', 2], ['s', 'samaKaki', 3], ['s', 'binaPerentas', 2], ['s', 'binaSektor', 2], ['k', 'k51', 6], ['k', 'binaK', 1]],
  '5.2': [['m', 'separuh', 5], ['m', 'samaJarak', 6], ['m', 'paksi', 3], ['m', 'tegak', 3], ['m', 'isi2', 4], ['s', 'pitaPer', 3], ['s', 'pitaJar', 2], ['s', 'pitaJej', 2], ['s', 'silapPer', 2], ['s', 'bs2', 2], ['s', 'banding', 2], ['s', 'cariPusat', 2], ['s', 'susun', 1], ['k', 'k52', 7], ['k', 'tangki', 1]],
  '5.3': [['m', 'lilitan', 6], ['m', 'luas', 6], ['m', 'nisbah', 2], ['m', 'lengkokM', 5], ['m', 'sektorM', 5], ['m', 'sebahagian', 3], ['s', 'dariLilitan', 3], ['s', 'dariLuas', 2], ['s', 'lilitanLuas', 2], ['s', 'major', 3], ['s', 'sudut', 3], ['s', 'jejLengkok', 2], ['s', 'perimSektor', 2], ['s', 'terbit', 1], ['s', 'silap3', 3], ['k', 'k53', 13]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// jawapan + kesilapan lazim (unik, positif); isian automatik hanya jika kurang daripada tiga
function blOpts(ans, cands, f) {
  const A = f(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (!(c > 0) || !isFinite(c)) continue; const s = f(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  const st = ans >= 20 ? Math.max(1, Math.round(ans / 10)) : 1;
  for (let k = 1; w.length < 3 && k < 50; k++) { const v = ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * st; if (v <= 0) continue; const s = f(v); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]); return { opts, c: opts.indexOf(A) };
}
function blOptsT(ans, cands) { const w = shuffle(cands.filter((c, i, a) => c !== ans && a.indexOf(c) === i)).slice(0, 3), opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) }; }
const blF = u => x => `${bn(x)} ${u}`;
const blMcq = (q, fig, o, reveal) => Object.assign({ type: 'mcq', q: blI(q), fig, opts: o.opts, c: o.c }, reveal ? { reveal } : {});
const BLFAM = { jejari: ['Diameter', 'Perentas', 'Lengkok minor'], diameter: ['Jejari', 'Lilitan', 'Lengkok major'], perentas: ['Diameter', 'Jejari', 'Tembereng minor'], lkMin: ['Lengkok major', 'Sektor minor', 'Perentas'], lkMaj: ['Lengkok minor', 'Sektor major', 'Lilitan'], skMin: ['Sektor major', 'Tembereng minor', 'Lengkok minor'], skMaj: ['Sektor minor', 'Tembereng major', 'Lengkok major'], tbMin: ['Tembereng major', 'Sektor minor', 'Lengkok minor'], tbMaj: ['Tembereng minor', 'Sektor major', 'Lengkok major'] };
const blPG = ' ' + blNb(`(π = ${fr(22, 7)})`);
const blTg = () => pick(BLT);
const CQGEN = {
  bahagian: L => {
    if (L === 0) { const part = pick(BLBAHK), lab = pick(['P', 'Q', 'R', 'X']); return blMcq(`Apakah nama bahagian berlabel *${lab}*?`, blBahFig(part, lab, ri(0, 359), blRG), blOptsT(BLBAH[part][0], BLFAM[part])); }
    if (L === 1) {
      if (Math.random() < .4) { const j = pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 15, 2.5, 4.5, 6.5]); return blMcq(`Jejari sebuah bulatan ialah ${bn(j)} cm. Cari diameternya.`, blRFig(`${bn(j)} cm`, false), blOpts(2 * j, [j / 2, j, 4 * j, j + 2], blF('cm'))); }
      const H = shuffle(['A', 'B', 'C', 'D', 'E', 'K', 'P', 'Q']).slice(0, 5), [A, B, C, D, E] = H, k = ri(0, 2), a = [`${A}${B}`, `${C}${D}`, `O${E}`];
      return blMcq(['Garis yang manakah ialah diameter?', 'Garis yang manakah ialah perentas tetapi bukan diameter?', 'Garis yang manakah ialah jejari?'][k], blGarisFig(ri(0, 359), H), blOptsT(a[k], [...a, k === 2 ? `${A}${C}` : `O${A}`]));
    }
    if (Math.random() < .5) { const th = pick([50, 70, 80, 100, 110, 125, 140, 150]); return blMcq(`Sudut sektor minor ialah ${th}°. Cari sudut sektor major.`, blSekFig(th, ri(0, 359), { th: `${th}°`, major: true, c: 'pu' }), blOpts(360 - th, [180 - th, 180 + th, 2 * th], x => `${bn(x)}°`)); }
    const th = pick([40, 50, 64, 70, 80, 96, 100, 110, 130]), f = blChordFig(Math.cos(th / 2 * Math.PI / 180), ['A', 'B'], { noOM: true, rad: true });
    return blMcq(`*OA* dan *OB* ialah jejari. Diberi ∠*AOB* = ${th}°, cari ∠*OAB*.`, f, blOpts((180 - th) / 2, [180 - th, th, 90 - th / 4, th / 2], x => `${bn(x)}°`));
  },
  perentas: L => {
    if (L === 0) { const am = ri(3, 14), s = Math.random() < .5; return s ? blMcq(`*OM* berserenjang dengan *AB*. Diberi *AB* = ${2 * am} cm, cari *AM*.`, blChordFig(pick([.4, .5, .6]), ['A', 'B', 'M']), blOpts(am, [2 * am, am / 2, 4 * am, am + 2], blF('cm'))) : blMcq(`*OM* berserenjang dengan *AB*. Diberi *AM* = ${am} cm, cari *AB*.`, blChordFig(pick([.4, .5, .6]), ['A', 'B', 'M']), blOpts(2 * am, [am, am / 2, 4 * am, am + 2], blF('cm'))); }
    const [h, d, j] = blTg(), F = blPyFig(j, d, h, ['A', 'B', 'M']);
    if (L === 1) return Math.random() < .5 ? blMcq(`*OA* = ${j} cm dan *OM* = ${d} cm. Cari panjang *AM*.`, F.fig, blOpts(h, [2 * h, j - d, j + d, d], blF('cm'))) : blMcq(`*AM* = ${h} cm dan *OM* = ${d} cm. Cari jejari *OA*.`, F.fig, blOpts(j, [h + d, 2 * h, 2 * j, Math.abs(h - d)], blF('cm')));
    const k = ri(0, 2);
    if (k === 0) return blMcq(`*OA* = ${j} cm dan *OM* = ${d} cm. Cari panjang *AB*.`, F.fig, blOpts(2 * h, [h, j + d, 2 * d, 2 * j], blF('cm')));
    if (k === 1) return blMcq(`Jejari = ${j} cm dan *AB* = ${2 * h} cm. Cari panjang *OM*.`, F.fig, blOpts(d, [h, j - h, 2 * d, j], blF('cm')));
    return blMcq(`*AB* = ${2 * h} cm dan *OM* = ${d} cm. Cari jejari bulatan.`, F.fig, blOpts(j, [h + d, 2 * j, 2 * h, 2 * h + d], blF('cm')));
  },
  lilitanLuas: L => {
    const j = pick([7, 14, 21, 28, 35]), C = 44 / 7 * j, A = 22 / 7 * j * j, c2 = x => `${bn(x)} cm²`;
    if (L === 0) { const D = Math.random() < .5; return blMcq(`Cari lilitan bulatan ini.${blPG}`, blRFig(`${D ? 2 * j : j} cm`, D), blOpts(C, [C / 2, 2 * C, A, j * 2 + 22], blF('cm'))); }
    if (L === 1) { const D = Math.random() < .5; return blMcq(`Cari luas bulatan ini.${blPG}`, blRFig(`${D ? 2 * j : j} cm`, D), blOpts(A, [C, 4 * A, A / 2, 2 * A], c2)); }
    const k = ri(0, 2);
    if (k === 0) return blMcq(`Lilitan sebuah bulatan ialah ${bn(C)} cm. Cari jejarinya.${blPG}`, blRFig('?', false), blOpts(j, [2 * j, j / 2, j + 7, C / 2], blF('cm')));
    if (k === 1) return blMcq(`Luas sebuah bulatan ialah ${bn(A)} cm². Cari jejarinya.${blPG}`, blRFig('?', false), blOpts(j, [j * j, 2 * j, j / 2, j + 7], blF('cm')));
    return blMcq(`Lilitan sebuah bulatan ialah ${bn(C)} cm. Cari luasnya.${blPG}`, blRFig('?', false), blOpts(A, [4 * A, 2 * A, A / 2, C * j], c2));
  },
  lengkokSektor: L => {
    const z = ri(0, 359), c2 = x => `${bn(x)} cm²`;
    if (L === 0) { const { th, j, L: l, S } = blSekData(blRG, [60, 90, 120, 180, 45], [7, 14, 21, 28]); return blMcq(`Cari panjang lengkok yang ditebalkan.${blPG}`, blSekFig(th, z, { arc: true, th: `${th}°`, jl: `${j} cm` }), blOpts(l, [S, 2 * l, 44 / 7 * j, l / 2], blF('cm'))); }
    if (L === 1) { const { th, j, L: l, S } = blSekData(blRG, [60, 90, 120, 180, 45, 72, 135], [7, 14, 21, 28]); return blMcq(`Cari luas sektor yang berlorek.${blPG}`, blSekFig(th, z, { th: `${th}°`, jl: `${j} cm`, c: 'gr' }), blOpts(S, [l, 2 * S, 22 / 7 * j * j, S / 2], c2)); }
    const { th, j, L: l, S } = blSekData(blRG, [30, 40, 45, 60, 72, 80, 90, 100, 120, 135, 150]), A = Math.random() < .5;
    return blMcq(A ? `Panjang lengkok ialah ${bn(l)} cm. Cari nilai *θ*.${blPG}` : `Luas sektor ialah ${bn(S)} cm². Cari nilai *θ*.${blPG}`, blSekFig(th, z, { arc: A, th: 'θ', jl: `${j} cm`, c: A ? 'tr' : 'gr' }), blOpts(th, [360 - th, th / 2, 2 * th, th + 30], x => `${bn(x)}°`));
  }
};
const CQT = { bahagian: 'Bahagian bulatan', perentas: 'Sifat perentas', lilitanLuas: 'Lilitan & luas', lengkokSektor: 'Lengkok & sektor' };
const blAras = L => Math.max(0, Math.min(2, L | 0));
function gq(level) { return CQGEN[pick(level === 0 ? ['bahagian', 'bahagian', 'perentas', 'lilitanLuas'] : Object.keys(CQT))](blAras(level)); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](blAras(level)); }
