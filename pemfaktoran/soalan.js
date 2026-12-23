'use strict';
/* =================== PEMFAKTORAN · SOALAN BAB 2 PEMFAKTORAN DAN PECAHAN ALGEBRA (Tingkatan 2) =================== */
// GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "pf" / "PF" supaya tidak bertembung dengan teras.
// Satu kemahiran = satu ayat arahan. Masalah harian ditulis penuh satu per satu (lihat alat/nota/PANDUAN-AYAT-SOALAN.md).

/* =================== pembantu nombor =================== */
const pfGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const pfGcdA = a => a.reduce((g, v) => pfGcd(g, v), 0);
const pfLcm = (a, b) => Math.abs(a * b) / pfGcd(a, b);
// rawak: pfRG untuk Latihan Kelas / games, pfRW (berbenih) untuk Lembaran Kerja
const pfRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random(), n: (a, b) => nz(a, b) };
const pfRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR(), n: (a, b) => wnz(a, b) };
const pfShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* =================== polinomial: { kunci monomial: pekali } =================== */
// kunci monomial: "x2y1" (pemboleh ubah ikut PFORD), pemalar: ""
const PFORD = 'xyzabcdefghjkmnpqrstuvw';
const PFSUP = { 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' };
const pfOrd = (a, b) => PFORD.indexOf(a) - PFORD.indexOf(b);
const pfKey = e => Object.keys(e).filter(v => e[v]).sort(pfOrd).map(v => v + e[v]).join('');
const pfExp = k => { const e = {}; k.replace(/([a-z])(\d+)/g, (m, v, n) => { e[v] = +n; return m; }); return e; };
const pfM = (c, e) => { const p = {}; if (c) p[pfKey(e || {})] = c; return p; };
const pfX = (v, c = 1, n = 1) => pfM(c, { [v]: n });
const pfK = c => pfM(c);
const pfAdd = (...ps) => { const o = {}; ps.forEach(p => Object.keys(p).forEach(k => { o[k] = (o[k] || 0) + p[k]; })); Object.keys(o).forEach(k => { if (!o[k]) delete o[k]; }); return o; };
const pfSc = (p, k) => { const o = {}; if (k) Object.keys(p).forEach(t => { o[t] = p[t] * k; }); return o; };
const pfSub = (a, b) => pfAdd(a, pfSc(b, -1));
const pfMul = (...ps) => ps.reduce((A, B) => {
  let o = {};
  Object.keys(A).forEach(ka => Object.keys(B).forEach(kb => {
    const ea = pfExp(ka), eb = pfExp(kb);
    Object.keys(eb).forEach(v => { ea[v] = (ea[v] || 0) + eb[v]; });
    o = pfAdd(o, { [pfKey(ea)]: A[ka] * B[kb] });
  }));
  return o;
}, { '': 1 });
const pfL = (a, v, b, w) => pfAdd(pfM(a, v ? { [v]: 1 } : {}), pfM(b, w ? { [w]: 1 } : {}));   // a·v + b·w (w kosong = pemalar)
const pfCmp = (ka, kb) => { const ea = pfExp(ka), eb = pfExp(kb); for (const v of PFORD) { const d = (eb[v] || 0) - (ea[v] || 0); if (d) return d; } return 0; };
const pfMonoS = k => { const e = pfExp(k); return Object.keys(e).sort(pfOrd).map(v => v + (e[v] > 1 ? PFSUP[e[v]] : '')).join(''); };
const pfS = p => {
  const ks = Object.keys(p).sort(pfCmp);
  if (!ks.length) return '0';
  return ks.map((k, i) => {
    const c = p[k], a = Math.abs(c), m = pfMonoS(k), body = (a === 1 && m ? '' : String(a)) + m;
    return i === 0 ? (c < 0 ? '−' : '') + body : ` ${c < 0 ? '−' : '+'} ${body}`;
  }).join('');
};
const pfB = p => `(${pfS(p)})`;
const pfN = p => Object.keys(p).length;   // bilangan sebutan
const pfEq = (a, b) => pfS(pfSub(a, b)) === '0';
const pfCo = p => Object.keys(p).map(k => p[k]);
const pfLead = p => p[Object.keys(p).sort(pfCmp)[0]];
// pekali di hadapan kurungan: 3(…), −2x(…)
const pfPre = p => { const s = pfS(p); return s === '1' ? '' : s === '−1' ? '−' : s; };

/* =================== pecahan (HTML bertingkat) =================== */
const pfF = (n, d) => fr(n, d); // pecahan bertingkat dikongsi (teras/asas.js) – mathPlain() faham untuk game/RPH
// polinomial ÷ monomial { c, e } → dipermudahkan
function pfPM(N, dc, de) {
  de = Object.assign({}, de || {});
  let g = pfGcd(pfGcdA(pfCo(N)), dc) || 1;
  if (dc < 0) g = -g;
  let o = {}; Object.keys(N).forEach(k => { o[k] = N[k] / g; });
  dc = dc / g;
  Object.keys(de).forEach(v => {
    const mn = Math.min(de[v], ...Object.keys(o).map(k => pfExp(k)[v] || 0));
    if (mn > 0) {
      const o2 = {}; Object.keys(o).forEach(k => { const e = pfExp(k); e[v] -= mn; o2[pfKey(e)] = o[k]; }); o = o2; de[v] -= mn;
    }
  });
  return { N: o, c: dc, e: de };
}
const pfPMs = R => { const den = pfS(pfM(R.c, R.e)); return den === '1' ? pfSp(R.N) : den === '−1' ? pfSp(pfSc(R.N, -1)) : pfF(pfSp(R.N), den); };

/* =================== rajah =================== */
const pfT = (x, y, t, c = 'tx', sz = 20, a = 'middle', w = 700) => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" font-family="Space Grotesk, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const pfR = (x, y, w, h, c, op = .2, rx = 6, sw = 2.5) => `<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}" rx="${rx}" style="fill:var(--${c});fill-opacity:${op};stroke:var(--${c})" stroke-width="${sw}"/>`;
const pfLn = (a, b, c, w = 3, dash) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"${dash ? ' stroke-dasharray="7 6"' : ''}/>`;
const pfSvg = (s, label, w = 320, h = 214) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${s}</svg>`;
const pfW = (t, sz) => String(t).replace(/<[^>]+>/g, '').length * sz * .58;// italik: setiap huruf kecil dalam ungkapan matematik (tag HTML tidak disentuh)
const pfI = s => String(s).replace(/(<[^>]*>)|([a-z])/g, (m, t, v) => t || `<i>${v}</i>`);
const pfIT = s => String(s).replace(/[a-z]/g, v => `<tspan font-style="italic">${v}</tspan>`);
const pfP = p => pfI(pfS(p));                                  // polinomial, italik
const pfPB = p => pfI(pfB(p));                                 // (polinomial), italik
const pfTm = p => Object.keys(p).sort(pfCmp).map(k => ({ [k]: p[k] }));  // senarai sebutan
// cantum sebutan tanpa mengumpul sebutan serupa
const pfJn = ts => ts.map((t, i) => { const s = pfS(t); return i === 0 ? s : s[0] === '−' ? ` − ${s.slice(1)}` : ` + ${s}`; }).join('');
const pfNeg = p => pfCo(p)[0] < 0;
// papar dengan sebutan positif di hadapan jika sebutan pertama negatif (1 − h², bukan −h² + 1)
const pfSp = p => { const T = pfTm(p); if (!T.length || !pfNeg(T[0])) return pfS(p); let i = p[''] > 0 ? T.length - 1 : T.findIndex(t => !pfNeg(t)); if (i < 0) return pfS(p); const [x] = T.splice(i, 1); return pfJn([x].concat(T)); };
const pfAbs = p => pfSc(p, pfNeg(p) ? -1 : 1);
// A(B): sebutan A didarab dengan kurungan B → a(B) + b(B)
const pfAg = (A, B) => pfTm(A).map((t, i) => `${i ? (pfNeg(t) ? ' − ' : ' + ') : pfNeg(t) ? '−' : ''}${pfS(pfAbs(t))}${pfB(B)}`).join('');
const pfMentah = (A, B) => pfJn([].concat(...pfTm(A).map(a => pfTm(B).map(b => pfMul(a, b)))));
const pfKerja = (A, B) => [`= ${pfAg(A, B)}`, `= ${pfMentah(A, B)}`, `= ${pfS(pfMul(A, B))}`].map(pfI);
const pfDan = a => (a.length < 2 ? '' + a[0] : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const pfRB = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
const pfTv = (p, x) => Object.keys(p).reduce((s, k) => { const e = pfExp(k); return s + p[k] * Object.keys(e).reduce((m, v) => m * Math.pow(x[v], e[v]), 1); }, 0);
const pfJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcd'[i]})</b> ${b}</span>`).join('')}</span>`;
const pfA = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const pfTbl = (kepala, baris) => `<table class="jd"><thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${baris.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const PFNAMA = ['Aina', 'Hafiz', 'Mei Ling', 'Kumar', 'Farah', 'Jason', 'Nurul', 'Devi'];
const pfPilih = (r, i, a) => a[i == null ? r.i(0, a.length - 1) : i % a.length];
const pfFix = (f, ok, n = 200) => { let v; for (let i = 0; i < n; i++) { v = f(); if (ok(v)) return v; } return v; };
const PFV2 = [['x', 'y'], ['a', 'b'], ['m', 'n'], ['p', 'q'], ['h', 'k'], ['r', 's']];
const PFV1 = ['x', 'y', 'a', 'm', 'p', 'k', 'w'];

const QV = { soalan: [d => ({ q: d.q })] };
const pfQ = (q, ans, work, fig, figAns) => GEN_LQ('soalan', { q, ans, work }, Object.assign({}, fig ? { fig } : {}, figAns ? { figAns } : {}));

/* =================== hasil darab faktor: { c: integer, f: [polinomial] } =================== */
const pfG = (c, ...f) => ({ c, f });
const pfMon = p => pfN(p) === 1;
function pfGs(g) {   // bentuk berfaktor
  let mon = pfK(1); const b = {}, urut = [];
  g.f.forEach(p => { if (pfMon(p)) mon = pfMul(mon, p); else { const s = pfB(p); if (!b[s]) urut.push(s); b[s] = (b[s] || 0) + 1; } });
  const m = pfMul(mon, pfK(Math.abs(g.c))), ms = pfS(m), t = g.c < 0 ? '−' : '';
  if (!urut.length) return t + ms;
  if (ms === '1' && urut.length === 1 && b[urut[0]] === 1 && !t) return urut[0].slice(1, -1);
  return t + (ms === '1' ? '' : ms) + urut.map(s => s + (b[s] > 1 ? '²' : '')).join('');
}
const pfGx = g => g.f.reduce((p, q) => pfMul(p, q), pfK(g.c));   // kembangan
const pfGm = (...gs) => ({ c: gs.reduce((s, g) => s * g.c, 1), f: [].concat(...gs.map(g => g.f)) });
function pfCut(N, D) {
  const n = N.f.slice(), d = [], g = pfGcd(N.c, D.c) || 1; let nc = N.c / g, dc = D.c / g; if (dc < 0) { nc = -nc; dc = -dc; }
  D.f.forEach(p => { const i = n.findIndex(q => pfS(q) === pfS(p)); if (i >= 0) n.splice(i, 1); else d.push(p); });
  return [{ c: nc, f: n }, { c: dc, f: d }];
}
const pfFs = (N, D) => { const t = N.c < 0 ? '−' : '', n = pfGs({ c: Math.abs(N.c), f: N.f }), d = pfGs(D); return d === '1' ? (t && N.f.some(p => !pfMon(p)) && !/^[\d(a-z]*\(/.test(n) ? `−(${n})` : t + n) : t + pfF(n, d); };

/* =================== rajah =================== */
const PFSK = pfT(160, 204, 'Rajah tidak mengikut skala', 'mu', 11, 'middle', 500);
// jubin algebra: lajur dan baris 'x' atau '1'
function pfJubin(col, row, v = 'x') {
  const w = t => (t === '1' ? 30 : 84), W = col.reduce((s, t) => s + w(t), 0), H = row.reduce((s, t) => s + w(t), 0), x0 = 46, y0 = 40; let s = '', y = y0;
  row.forEach(b => { let x = x0; col.forEach(a => { const c = a !== '1' && b !== '1' ? 'tr' : a === '1' && b === '1' ? 'am' : 'gr'; s += `<rect x="${x}" y="${y}" width="${w(a)}" height="${w(b)}" style="fill:color-mix(in srgb,var(--${c}) 26%,transparent);stroke:var(--tx)" stroke-width="1.8"/>`; x += w(a); }); y += w(b); });
  let x = x0; col.forEach(a => { s += pfT(x + w(a) / 2, 22, a === '1' ? '1' : pfIT(v), 'tx', 18); x += w(a); }); y = y0; row.forEach(b => { s += pfT(24, y + w(b) / 2, b === '1' ? '1' : pfIT(v), 'tx', 18); y += w(b); });
  return pfSvg(s, 'Jubin algebra', x0 + W + 24, y0 + H + 16);
}
// segi empat sama bersisi besar, dipotong selebar k di kanan dan di bawah
function pfPotong(besar, k) {
  const s = `<rect x="70" y="34" width="170" height="170" style="fill:none;stroke:var(--tx)" stroke-width="2.2"/><rect x="70" y="34" width="122" height="122" style="fill:color-mix(in srgb,var(--gr) 40%,transparent);stroke:var(--tx)" stroke-width="2"/>` + pfLn([192, 156], [192, 204], 'mu', 1.6, 1) + pfLn([192, 156], [240, 156], 'mu', 1.6, 1) + pfT(155, 18, pfIT(besar), 'tx', 19) + pfT(40, 119, pfIT(besar), 'tx', 19) + pfT(216, 142, k, 'tx', 17) + pfT(258, 180, k, 'tx', 17);
  return pfSvg(s, 'Kawasan berlorek', 290, 216);
}
function pfBentuk(jenis, L) {
  const isi = 'fill:color-mix(in srgb,var(--tr) 22%,transparent);stroke:var(--tx)', p = pts => `<polygon points="${pts}" style="${isi}" stroke-width="2.4"/>`, t = (x, y, s) => pfT(x, y, pfIT(s), 'tx', 18), sk = (x, y, m) => `<path d="M${x} ${y - 6}v12" style="stroke:var(--tx)" stroke-width="2" transform="rotate(${m} ${x} ${y})"/>`, sg = (x, y) => `<path d="M${x} ${y - 10}h10v10" style="fill:none;stroke:var(--tx)" stroke-width="1.8"/>`;
  let s = '';
  if (jenis === 'sama') s = p('100,20 230,20 230,150 100,150') + sk(165, 20, 0) + sk(165, 150, 0) + sk(100, 85, 90) + sk(230, 85, 90) + t(165, 174, L[0]);
  if (jenis === 'tepat') s = p('50,30 240,30 240,140 50,140') + t(145, 164, L[0]) + pfT(248, 85, pfIT(L[1]), 'tx', 17, 'start');
  if (jenis === 'segi3') s = p('40,150 270,150 150,26') + pfLn([150, 26], [150, 150], 'mu', 2, 1) + sg(150, 150) + t(155, 174, L[0]) + pfT(158, 104, pfIT(L[1]), 'tx', 17, 'start');
  if (jenis === 'trap') s = p('40,150 280,150 210,40 110,40') + pfLn([110, 40], [110, 150], 'mu', 2, 1) + sg(110, 150) + t(160, 24, L[0]) + t(160, 174, L[1]) + pfT(118, 100, pfIT(L[2]), 'tx', 17, 'start');
  return pfSvg(s + PFSK, 'Rajah berlabel', 330, 214);
}
function pfPyth(h, l) {
  const s = `<polygon points="90,24 90,170 236,170" style="fill:color-mix(in srgb,var(--pk) 20%,transparent);stroke:var(--tx)" stroke-width="2.4"/><path d="M90 158h12v12" style="fill:none;stroke:var(--tx)" stroke-width="1.8"/>` + pfT(78, 16, '<tspan font-style="italic">K</tspan>', 'tx', 17) + pfT(74, 182, '<tspan font-style="italic">M</tspan>', 'tx', 17) + pfT(248, 182, '<tspan font-style="italic">L</tspan>', 'tx', 17) + pfT(80, 98, pfIT(l), 'tx', 17, 'end') + pfT(172, 84, pfIT(h), 'tx', 17, 'start');
  return pfSvg(s + PFSK, 'Segi tiga bersudut tegak KLM', 320, 214);
}
// kaedah pendaraban silang; L = 8 label [px, q, rx, s, hasil silang atas, bawah, x², pemalar, jumlah]
function pfSilang(L) {
  const kr = (x, y, t, c) => { const h = /^[PQRS]$/.test(t); return (h ? `<rect x="${x - 30}" y="${y - 19}" width="60" height="38" rx="5" style="fill:color-mix(in srgb,var(--pk) 16%,transparent);stroke:var(--pk)" stroke-width="2"/>` : '') + pfT(x, y, h ? `<tspan font-style="italic">${t}</tspan>` : pfIT(t), h ? 'pk' : c, 21); };
  let s = pfLn([92, 48], [148, 104], 'mu', 2.2) + pfLn([92, 104], [148, 48], 'mu', 2.2) + pfLn([24, 138], [318, 138], 'mu', 2);
  s += kr(60, 40, L[0], 'tr') + kr(180, 40, L[1], 'am') + kr(60, 108, L[2], 'tr') + kr(180, 108, L[3], 'am') + kr(280, 40, L[4], 'gr') + kr(280, 108, L[5], 'gr') + kr(60, 168, L[6], 'tr') + kr(180, 168, L[7], 'am') + kr(280, 168, L[8], 'gr');
  return pfSvg(s, 'Kaedah pendaraban silang', 340, 196);
}
const pfTd = v => (v > 0 ? '+' : '−') + Math.abs(v);
const pfSilangL = (p, q, r, s, v) => { const x = c => pfS(pfX(v, c)); return [x(p), pfTd(q), x(r), pfTd(s), x(q * r), x(p * s), pfS(pfX(v, p * r, 2)), pfTd(q * s), x(p * s + q * r)]; };

/* =================== 2.1 · mudah =================== */
const PF = {};
PF.jubin = r => {
  const a = r.i(1, 4), b = r.i(0, 1) ? r.i(1, 3) : r.i(2, 4), v = r.p(['x', 'a', 'p']), c2 = r.i(0, 3) === 0, col = (c2 ? [v, v] : [v]).concat(Array(a).fill('1')), row = [v].concat(Array(b).fill('1')), A = pfL(c2 ? 2 : 1, v, a), B = pfL(1, v, b);
  return pfQ('Berdasarkan jubin algebra dalam gambar rajah, tulis luas kawasan berlorek dalam bentuk pendaraban dua ungkapan algebra. Seterusnya, kembangkan ungkapan itu.', `${pfPB(A)}${pfPB(B)} = ${pfP(pfMul(A, B))}`, [`Panjang = ${pfP(A)}, lebar = ${pfP(B)}`, `Luas = ${pfPB(A)}${pfPB(B)}`].concat(pfKerja(A, B)), pfJubin(col, row, v));
};
PF.satu = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2, 3]), [v, w] = r.p(PFV2), n = () => r.p([1, -1]) * r.i(2, 9);
  const [k, B] = pfFix(() => t === 0 ? [pfK(r.i(2, 9)), pfL(r.i(1, 8), v, n())] : t === 1 ? [pfX(v, r.i(1, 7)), pfL(r.i(1, 6), v, r.p([1, -1]) * r.i(1, 7), r.i(0, 1) ? w : '')] : t === 2 ? [r.i(0, 1) ? pfK(-r.i(2, 7)) : pfX(w, -r.i(2, 6)), pfL(r.i(1, 6), v, n())] : [pfK(r.i(2, 8)), pfAdd(pfM(r.i(1, 5), { [v]: 1, [w]: 1 }), pfX(r.p([v, w]), r.p([1, -1]) * r.i(1, 6)))], x => pfGcdA(pfCo(x[1])) === 1);
  const E = `${pfS(k)}${pfB(B)}`, T = pfTm(B), kb = pfS(k), br = x => (pfNeg(x) ? `(${pfS(x)})` : pfS(x));
  return pfQ(`Kembangkan ungkapan algebra berikut.<br>${pfI(E)}`, pfP(pfMul(k, B)), [`Darabkan setiap sebutan dalam kurungan dengan ${pfI(kb)}.`, pfI(`= (${kb} × ${br(T[0])}) + (${kb} × ${br(T[1])})`), pfI(`= ${pfS(pfMul(k, B))}`)]);
};
PF.satuPecahan = r => {
  const [v, w] = r.p(PFV2), d = r.p([2, 3, 4, 5]), a = r.i(1, 4), b = r.p([1, -1]) * r.i(1, 5), neg = r.i(0, 1) ? -1 : 1, B = pfL(a * d, v, b * d), an = pfM(neg, { [w]: 1 }), E = `${neg < 0 ? '−' : ''}${pfF(w, d)}${pfB(B)}`, H = pfMul(an, pfL(a, v, b)), T = pfTm(B), k = `${neg < 0 ? '−' : ''}${pfF(w, d)}`;
  return pfQ(`Kembangkan ungkapan algebra berikut.<br>${pfI(E)}`, pfP(H), [pfI(`= (${k} × ${pfS(T[0])}) + (${k} × ${pfNeg(T[1]) ? pfB(T[1]) : pfS(T[1])})`), pfI(`= ${pfS(H)}`)]);
};
PF.dua = r => {
  const v = r.p(PFV1), t = r.i(0, 4), [a, b] = pfFix(() => [r.p([1, -1]) * r.i(1, 9), r.p([1, -1]) * r.i(1, 9)], x => x[0] !== x[1] && x[0] !== -x[1]);
  const A = pfL(1, v, a), B = pfL(1, v, b);
  if (t === 0) { const m = r.i(2, 6), n = pfFix(() => r.i(2, 9), x => x !== m); const P = pfL(1, v, m), Q = pfL(-1, v, n), E = `(${m} + ${v})(${n} − ${v})`; return pfQ(`Kembangkan ungkapan algebra berikut.<br>${pfI(E)}`, pfP(pfMul(P, Q)), [pfI(`= ${m}(${n} − ${v}) + ${v}(${n} − ${v})`), pfI(`= ${m * n} − ${pfS(pfX(v, m))} + ${pfS(pfX(v, n))} − ${v}²`), pfI(`= ${pfS(pfMul(P, Q))}`)]); }
  return pfQ(`Kembangkan ungkapan algebra berikut.<br>${pfPB(A)}${pfPB(B)}`, pfP(pfMul(A, B)), pfKerja(A, B));
};
PF.kuasa2 = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [v, w] = r.p(PFV2), a = r.p([1, 1, 2, 3, 4]), b = r.i(a === 1 ? 2 : 1, 7), dg = r.i(0, 1) ? w : '', A = pfL(a, v, t === 1 ? -b : b, dg), B = t === 2 ? pfL(a, v, -b, dg) : A, E = t === 2 ? `${pfB(A)}${pfB(B)}` : `${pfB(A)}²`;
  return pfQ(`Kembangkan ungkapan algebra berikut.<br>${pfI(E)}`, pfP(pfMul(A, B)), (t === 2 ? [] : [pfI(`= ${pfB(A)}${pfB(A)}`)]).concat(pfKerja(A, B)));
};
PF.lengkapK = r => {
  const v = r.p(PFV1), [a, b] = pfFix(() => [r.p([1, -1]) * r.i(2, 8), r.p([1, -1]) * r.i(2, 8)], x => Math.abs(x[0]) !== Math.abs(x[1])), A = pfL(1, v, a), B = pfL(1, v, b), H = pfMul(A, B), k = '___', s = x => (x < 0 ? '−' : '+');
  return pfQ(`Lengkapkan kembangan berikut.<br>${pfI(`${pfB(A)}${pfB(B)} = ${v}(${k}) ${s(a)} ${Math.abs(a)}(${k})`)}<br>${pfI(`= ${v}² ${s(b)} ${k} ${s(a)} ${pfS(pfX(v, Math.abs(a)))} ${s(a * b)} ${k}`)}<br>= ___`, [`${pfB(A)}${pfB(B)} = ${v}${pfB(B)} ${s(a)} ${Math.abs(a)}${pfB(B)}`, `= ${v}² ${s(b)} ${pfS(pfX(v, Math.abs(b)))} ${s(a)} ${pfS(pfX(v, Math.abs(a)))} ${s(a * b)} ${Math.abs(a * b)}`, `= ${pfS(H)}`].map(pfI).join('<br>'), ['Darabkan setiap sebutan dalam kurungan pertama dengan setiap sebutan dalam kurungan kedua.', `Sebutan serupa: ${pfP(pfX(v, b))} dan ${pfP(pfX(v, a))}. Jumlahnya ialah ${pfP(pfX(v, a + b))}.`]);
};

/* =================== 2.1 · sederhana =================== */
PF.duaP = (r, i) => {
  const t = pfPilih(r, i, [0, 1]), [v, w] = r.p(PFV2), [a, b, c, d] = pfFix(() => [r.i(1, 5), r.p([1, -1]) * r.i(1, 6), r.i(2, 5), r.p([1, -1]) * r.i(1, 6)], x => x[0] * x[3] + x[1] * x[2] !== 0 && pfGcd(x[0], x[1]) === 1 && pfGcd(x[2], x[3]) === 1 && !(x[0] === x[2] && x[1] === x[3])), A = pfL(a, v, b, t ? w : ''), B = pfL(c, v, d, t ? w : '');
  return pfQ(`Kembangkan ungkapan algebra berikut.<br>${pfPB(A)}${pfPB(B)}`, pfP(pfMul(A, B)), pfKerja(A, B));
};
PF.permudah = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2, 3]), [v, w] = r.p(PFV2), z = (a, b) => r.p([1, -1]) * r.i(a, b); let E, P1, P2, tb;
  if (t === 0) { const a = r.i(2, 6), b = r.i(2, 6), A = pfAdd(pfX(v, r.i(2, 5)), pfM(z(1, 5), { [v]: 1, [w]: 1 })), B = pfAdd(pfX(v, r.i(2, 6)), pfM(z(1, 4), { [v]: 1, [w]: 1 })); E = `${a}${pfB(A)} − ${b}${pfB(B)}`; P1 = [pfSc(A, a)]; P2 = pfSc(B, -b); tb = pfJn([].concat(pfTm(P1[0]), pfTm(P2))); }
  if (t === 1) { const A = pfL(1, v, z(2, 4), w), k = r.i(1, 3), B = pfL(r.i(1, 3), v, z(1, 4), w), s = r.p([1, -1]); E = `${pfB(A)}² ${s < 0 ? '−' : '+'} ${pfS(pfX(v, k))}${pfB(B)}`; P1 = [pfMul(A, A)]; P2 = pfSc(pfMul(pfX(v, k), B), s); }
  if (t === 2) { const A = pfL(1, v, 1, w), B = pfL(1, v, -1, w), k = r.i(1, 4), C = pfL(r.i(1, 2), v, z(1, 3), w); E = `${pfB(A)}${pfB(B)} + ${pfS(pfX(v, k))}${pfB(C)}`; P1 = [pfMul(A, B)]; P2 = pfMul(pfX(v, k), C); }
  if (t === 3) { const A = pfL(r.i(1, 4), v, z(1, 5)), B = pfL(r.i(1, 3), v, z(1, 5)), k = r.i(2, 12) * r.p([1, -1]); E = `${pfB(A)}${pfB(B)} ${k < 0 ? '−' : '+'} ${pfS(pfX(v, Math.abs(k)))}`; P1 = [pfMul(A, B)]; P2 = pfX(v, k); }
  const H = pfAdd(P1[0], P2); if (pfN(H) < 2) return PF.permudah(r, i);
  return pfQ(`Permudahkan ungkapan berikut.<br>${pfI(E)}`, pfP(H), [pfI(`= ${tb || pfJn([].concat(pfTm(P1[0]), pfTm(P2)))}`), 'Kumpulkan sebutan serupa.', pfI(`= ${pfS(H)}`)]);
};
PF.luas = (r, i) => {
  const t = pfPilih(r, i, ['sama', 'segi3', 'tepat', 'trap']), v = r.p(['x', 'y', 'p', 'w']);
  if (t === 'sama') { const A = pfL(r.i(2, 5), v, r.p([1, -1]) * r.i(1, 7)); return pfQ('Hitung luas, dalam cm², segi empat sama berikut dalam bentuk ungkapan algebra.', `(${pfP(pfMul(A, A))}) cm²`, ['Luas = ' + pfI(`${pfB(A)}²`)].concat(pfKerja(A, A)), pfBentuk(t, [pfS(A)]), ''); }
  if (t === 'tepat') { const A = pfL(r.i(2, 6), v, r.i(1, 7)), B = pfL(r.i(1, 3), v, -r.i(1, 5)); return pfQ('Hitung luas, dalam cm², segi empat tepat berikut dalam bentuk ungkapan algebra.', `(${pfP(pfMul(A, B))}) cm²`, ['Luas = ' + pfI(`${pfB(A)}${pfB(B)}`)].concat(pfKerja(A, B)), pfBentuk(t, [pfS(A), pfS(B)])); }
  const setengah = fr(1, 2);
  if (t === 'segi3') { const [a, b, c, d] = r.p([[4, 2, 1, 3], [6, -4, 1, 2], [2, 6, 3, -1], [4, -2, 2, 5], [2, -8, 1, 7], [6, 2, 2, -1]]), A = pfL(a, v, b), B = pfL(c, v, d), S = pfSc(A, .5); return pfQ('Hitung luas, dalam cm², segi tiga berikut dalam bentuk ungkapan algebra.', `(${pfP(pfMul(S, B))}) cm²`, [`Luas = ${setengah} × tapak × tinggi`, `= ${setengah}${pfPB(A)}${pfPB(B)}`, pfI(`= ${pfB(S)}${pfB(B)}`), pfI(`= ${pfS(pfMul(S, B))}`)], pfBentuk(t, [pfS(A), pfS(B)])); }
  const [a, b, c, d, h] = r.p([[1, 3, 3, -1, 2], [1, 5, 4, -2, 2], [2, 1, 4, 3, 2], [1, 4, 5, -2, 4], [2, -3, 3, 5, 2]]), A = pfL(a, v, b), B = pfL(c, v, d), T = pfX(v, h), J = pfAdd(A, B); return pfQ('Hitung luas, dalam cm², trapezium berikut dalam bentuk ungkapan algebra.', `(${pfP(pfMul(pfSc(T, .5), J))}) cm²`, [`Luas = ${setengah} × hasil tambah dua sisi selari × tinggi`, pfI(`= `) + setengah + pfI(` × [${pfB(A)} + ${pfB(B)}] × ${pfS(T)}`), pfI(`= ${pfPre(pfSc(T, .5))}${pfB(J)}`), pfI(`= ${pfS(pfMul(pfSc(T, .5), J))}`)], pfBentuk(t, [pfS(A), pfS(B), pfS(T)]));
};
PF.lorekK = r => {
  const v = r.p(['x', 'y', 'a']), a = r.i(2, 6), k = r.i(1, 7), A = pfL(a, v, -k);
  return pfQ('Gambar rajah menunjukkan sebuah segi empat sama yang besar. Tulis luas kawasan berlorek dalam bentuk pendaraban dua ungkapan algebra. Seterusnya, kembangkan ungkapan itu.', `${pfPB(A)}${pfPB(A)} = ${pfP(pfMul(A, A))}`, [pfI(`${pfS(pfX(v, a))} − ${k}`) + ' ialah panjang sisi kawasan berlorek.', `Luas = ${pfPB(A)}${pfPB(A)}`].concat(pfKerja(A, A)), pfPotong(pfS(pfX(v, a)), k));
};
PF.silapK = (r, i) => {
  const N = r.p(PFNAMA), v = r.p(['x', 'y', 'm', 'p']), b = r.i(2, 9), [A, B, E, w, sb] = pfPilih(r, i, [
    () => { const A = pfL(1, v, b); return [A, A, `${pfB(A)}²`, `${v}² + ${b * b}`, `${pfB(A)}² bermaksud ${pfB(A)}${pfB(A)}. Sebutan ${pfS(pfX(v, 2 * b))} tertinggal.`]; },
    () => { const k = r.i(2, 6), B = pfL(1, v, -b); return [pfK(-k), B, `−${k}${pfB(B)}`, `−${pfS(pfX(v, k))} − ${k * b}`, `(−${k}) × (−${b}) = +${k * b}, bukan −${k * b}.`]; },
    () => { const A = pfL(1, v, -b); return [A, A, `${pfB(A)}²`, `${v}² − ${b * b}`, `${pfB(A)}² bermaksud ${pfB(A)}${pfB(A)}. Hasil (−${b}) × (−${b}) ialah +${b * b} dan sebutan −${pfS(pfX(v, 2 * b))} tertinggal.`]; },
    () => { const k = r.i(2, 6), B = pfL(r.i(1, 4), v, b); return [pfX(v, k), B, `${pfS(pfX(v, k))}${pfB(B)}`, `${pfS(pfX(v, k * B[v + '1'], 2))} + ${b}`, `${pfS(pfX(v, k))} mesti didarab dengan ${b} juga.`]; }])();
  return pfQ(`${N} mengembangkan ${pfI(E)} dan mendapat ${pfI(w)}.<br>Adakah jawapan ${N} betul? Berikan sebab untuk jawapan anda.`, `Tidak betul. ${sb.replace(/\d*[a-z]²?(?= tertinggal)|\([^)]*\)²?|\d*\b[a-z]\b/g, pfI)}<br>${pfI(`${E} = ${pfS(pfMul(A, B))}`)}`, [pfI(`${E}`)].concat(pfN(A) > 1 ? pfKerja(A, B) : [pfI(`= ${pfS(pfMul(A, B))}`)]));
};
PF.pemalar = (r, i) => {
  const v = 'x', s = n => `${n < 0 ? '−' : '+'} ${Math.abs(n)}`;
  if (pfPilih(r, i, [0, 1])) { const [a, q, m] = pfFix(() => [r.i(2, 5), r.p([1, -1]) * r.i(1, 6), r.p([1, -1]) * r.i(1, 7)], x => x[2] + x[0] * x[1] !== 0), n = m + a * q; return pfQ(`Diberi ${pfI(`(${a}x + m)(x ${s(q)}) = ${a}x² + nx ${s(m * q)}`)}, cari nilai ${pfI('m')} dan nilai ${pfI('n')}.`, `${pfI('m')} = ${fmt(m)}, ${pfI('n')} = ${fmt(n)}`, [pfI(`(${a}x + m)(x ${s(q)}) = ${a}x² ${s(a * q)}x + mx ${q < 0 ? '−' : '+'} ${pfS(pfX('m', Math.abs(q)))}`), `Bandingkan pemalar: ${pfI(`${pfS(pfX('m', q))} = ${fmt(m * q)}`)}, maka ${pfI('m')} = ${fmt(m)}`, `Bandingkan pekali ${pfI('x')}: ${pfI('n')} = ${fmt(a * q)} + ${par(m)} = ${fmt(n)}`]); }
  const [p, q] = pfFix(() => [r.p([1, -1]) * r.i(1, 9), r.p([1, -1]) * r.i(1, 9)], x => x[0] + x[1] !== 0), A = pfL(1, v, p), B = pfL(1, v, q);
  return pfQ(`Diberi ${pfI(`${pfB(A)}${pfB(B)} = x² + mx + n`)}, cari nilai ${pfI('m')} dan nilai ${pfI('n')}.`, `${pfI('m')} = ${fmt(p + q)}, ${pfI('n')} = ${fmt(p * q)}`, [pfPB(A) + pfPB(B)].concat(pfKerja(A, B), [`Bandingkan dengan ${pfI('x² + mx + n')}: ${pfI('m')} = ${fmt(p + q)}, ${pfI('n')} = ${fmt(p * q)}`]));
};
const pfKes = L => (r, i) => pfQ(...pfPilih(r, i, L)(r));
PF.cerita21 = pfKes([
  r => { const [a, b, c, d] = r.p([[3, -1, 1, 2], [2, 3, 1, -1], [4, -3, 1, 1], [5, 2, 1, -2]]), A = pfL(a, 'x', b), B = pfL(c, 'x', d); return [pfJ(`${r.p(['Puan Zaiton', 'Puan Lim', 'Puan Kamala'])} mempunyai sehelai kain batik berbentuk segi empat tepat. Panjang kain itu ialah ${pfPB(A)} m dan lebarnya ialah ${pfPB(B)} m.<br>Hitung luas, dalam m², kain batik itu dalam sebutan ${pfI('x')}.`), `(${pfP(pfMul(A, B))}) m²`, ['Luas = panjang × lebar', `= ${pfPB(A)}${pfPB(B)}`].concat(pfKerja(A, B))]; },
  r => { const [a, b, c, d] = r.p([[2, 3, 1, 5], [3, -2, 1, 4], [2, -5, 3, 1], [4, 1, 1, 6]]), A = pfL(a, 'y', b), B = pfL(c, 'y', d); return [pfJ(`Harga sekarton air mineral ialah RM${pfPB(A)}. Kelab Bola Sepak membeli ${pfPB(B)} karton air mineral untuk kem latihan.<br>Tulis jumlah harga, dalam RM, air mineral itu dalam sebutan ${pfI('y')}.`), `RM(${pfP(pfMul(A, B))})`, ['Jumlah harga = harga sekarton × bilangan karton', `= ${pfPB(A)}${pfPB(B)}`].concat(pfKerja(A, B))]; },
  r => { const [a, b, c, d] = r.p([[2, 1, 1, 4], [3, 2, 1, -1], [2, -1, 2, 3], [4, 3, 1, -2]]), A = pfL(a, 'k', b), B = pfL(c, 'k', d); return [pfJ(`Di sebuah stadium tertutup, setiap baris mempunyai ${pfPB(A)} tempat duduk. Terdapat ${pfPB(B)} baris tempat duduk di stadium itu.<br>Ungkapkan jumlah tempat duduk dalam sebutan ${pfI('k')}.`), pfP(pfMul(A, B)), ['Jumlah tempat duduk = bilangan baris × tempat duduk sebaris', `= ${pfPB(A)}${pfPB(B)}`].concat(pfKerja(A, B))]; }
]);

/* =================== 2.1 · sukar =================== */
PF.k21a = pfKes([
  r => { const a = r.i(2, 6), N = r.p(['Hana', 'Kavin', 'Jia Hui']), B = pfL(1, 'y', a), J = pfAdd(pfX('y'), B, pfMul(B, B)); return [pfJ(`${N} berumur ${a} tahun lebih tua daripada adiknya. Umur datuk mereka ialah kuasa dua umur ${N}.<br>Jika umur adik ${N} ialah ${pfI('y')} tahun, ungkapkan jumlah umur mereka bertiga dalam sebutan ${pfI('y')}.`), `(${pfP(J)}) tahun`, [`Umur ${N} = ${pfPB(B)} tahun, umur datuk = ${pfPB(B)}² tahun`, 'Jumlah = ' + pfI(`y + ${pfB(B)} + ${pfB(B)}²`), pfI(`= y + y + ${a} + ${pfS(pfMul(B, B))}`), pfI(`= ${pfS(J)}`)]]; },
  r => { const [a, b, c, d] = r.p([[4, -1, 2, 1], [3, 2, 1, 2], [5, -2, 3, 1], [6, 1, 2, 2]]), P = pfL(a, 'x', b), T = pfL(1, 'x', c), D = pfL(1, 'x', -d), h = c + d; return [pfJ(`Sebuah dinding kelas berbentuk segi empat tepat. Panjangnya ialah ${pfPB(P)} m dan tingginya ialah ${pfPB(T)} m. Sekeping papan notis dipasang merentasi seluruh panjang dinding itu. Tinggi bahagian dinding yang tidak ditutupi papan notis ialah ${pfPB(D)} m.`, 'Ungkapkan luas bahagian dinding yang tidak ditutupi papan notis.', 'Ungkapkan luas papan notis itu.'), pfA(`(${pfP(pfMul(P, D))}) m²`, `(${pfP(pfSc(P, h))}) m²`), [pfI(`${pfB(P)}${pfB(D)} = ${pfS(pfMul(P, D))}`), `Tinggi papan notis = ${pfPB(T)} − ${pfPB(D)} = ${h} m`, pfI(`${h}${pfB(P)} = ${pfS(pfSc(P, h))}`)]]; },
  r => { const [W, h, a, b] = r.p([[80, 4, 2, 5], [100, 6, 3, 4], [60, 3, 1, 6], [90, 5, 2, 3]]), N = r.p(['Farid', 'Kelvin', 'Siva']), H = pfAdd(pfX('x', 2), pfK(b - a)), J = pfMul(pfL(1, 'y', -h), H), B = pfSub(pfK(W), J); return [pfJ(`${N} menerima elaun sebanyak RM${W} untuk bekerja selama ${pfI(`(y − ${h})`)} hari. Setiap hari, dia membelanjakan RM${pfI(`(x − ${a})`)} untuk tambang bas dan RM${pfI(`(x + ${b})`)} untuk makan tengah hari.<br>Ungkapkan baki elaun ${N} dalam sebutan ${pfI('x')} dan ${pfI('y')}.`), `RM(${pfI(pfSp(B))})`, [`Perbelanjaan sehari (RM) = ${pfI(`(x − ${a}) + (x + ${b}) = ${pfS(H)}`)}`, `Jumlah perbelanjaan (RM) = ${pfI(`(y − ${h})${pfB(H)} = ${pfS(J)}`)}`, `Baki (RM) = ${W} − ${pfPB(J)}`, `= ${pfI(pfSp(B))}`]]; },
  r => { const [a, b, c] = r.p([[2, 5, 1], [3, 4, 2], [1, 6, 1], [4, 3, 2]]), G = pfL(2, 'x', a), t1 = pfL(1, 'x', b), t2 = pfL(1, 'x', -c), J = pfAdd(pfMul(pfX('x'), t1), pfMul(G, t2)); return [pfJ(`Aiman dan Bala bekerja sambilan di sebuah pasar raya. Aiman dibayar RM${pfI('x')} sejam. Bayaran sejam Bala ialah RM${a} lebih daripada dua kali bayaran sejam Aiman. Pada minggu lalu, Aiman bekerja selama ${pfPB(t1)} jam dan Bala bekerja selama ${pfPB(t2)} jam.<br>Ungkapkan jumlah bayaran, dalam RM, yang diterima oleh mereka berdua dalam sebutan ${pfI('x')}.`), `RM(${pfP(J)})`, [`Bayaran sejam Bala (RM) = ${pfP(G)}`, `Jumlah bayaran (RM) = ${pfI(`x${pfB(t1)} + ${pfB(G)}${pfB(t2)}`)}`, pfI(`= ${pfS(pfMul(pfX('x'), t1))} + ${pfS(pfMul(G, t2))}`), pfI(`= ${pfS(J)}`)]]; }
]);
PF.k21b = pfKes([
  r => { const [a, b, c, d, y, s] = r.p([[3, 1, 1, 1, 4, 12], [4, -3, 2, -7, 7, 24], [2, 5, 1, 2, 6, 15], [5, 0, 2, 2, 2, 8]]), H = pfL(a, 'y', b), G = pfL(c, 'y', d), Q = pfSub(pfMul(H, H), pfMul(G, G)); return [pfJ(`Gambar rajah menunjukkan sebuah segi tiga bersudut tegak <i>KLM</i>. Semua ukuran adalah dalam cm.`, `Ungkapkan <i>LM</i>² dalam sebutan ${pfI('y')}.`, `Hitung panjang <i>LM</i>, dalam cm, apabila ${pfI('y')} = ${y}.`), pfA(`<i>LM</i>² = ${pfP(Q)}`, `${s} cm`), ['Teorem Pythagoras: <i>LM</i>² = <i>KL</i>² − <i>KM</i>²', pfI(`= ${pfB(H)}² − ${pfB(G)}²`), pfI(`= ${pfS(pfMul(H, H))} − ${pfB(pfMul(G, G))}`), pfI(`= ${pfS(Q)}`), `Apabila ${pfI('y')} = ${y}, <i>LM</i>² = ${a * y + b}² − ${c * y + d}² = ${s * s}, maka <i>LM</i> = ${s}`], pfPyth(pfS(H), pfS(G))]; },
  r => { const [a, b, x] = r.p([[3, 2, 10], [2, 1, 12], [4, 3, 15], [2, 3, 20]]), P = pfL(1, 'x', 2 * a), Q = pfL(1, 'x', 2 * b), J = pfSub(pfMul(P, Q), pfX('x', 1, 2)); return [pfJ(`Sekeping gambar berbentuk segi empat sama dengan sisi ${pfI('x')} cm dipasang di dalam sebuah bingkai. Lebar bingkai di sebelah kiri dan kanan gambar ialah ${a} cm. Lebar bingkai di sebelah atas dan bawah gambar pula ialah ${b} cm.`, `Ungkapkan luas bingkai itu, tanpa gambar, dalam sebutan ${pfI('x')}.`, `Hitung luas bingkai itu apabila ${pfI('x')} = ${x}.`), pfA(`(${pfP(J)}) cm²`, `${pfTv(J, { x })} cm²`), [`Ukuran luar bingkai = ${pfPB(P)} cm × ${pfPB(Q)} cm`, `Luas bingkai = ${pfI(`${pfB(P)}${pfB(Q)} − x²`)}`, pfI(`= ${pfS(pfMul(P, Q))} − x² = ${pfS(J)}`), `${2 * (a + b)}(${x}) + ${4 * a * b} = ${pfTv(J, { x })}`]]; },
  r => { const [a, b, c, d, h] = r.p([[3, 1, 2, 1, 5], [2, 3, 4, 2, 6], [4, -1, 3, 1, 8], [3, 2, 5, 2, 4]]), P = pfL(a, 'x', b), T = pfL(1, 'x', c), G = pfL(1, 'x', -d), J = pfSub(pfMul(P, T), pfMul(pfX('x'), G)), N = r.p(['Encik Khairul', 'Encik Phang', 'Encik Muthu']); return [pfJ(`${N} ingin mengecat sebuah dinding berbentuk segi empat tepat yang panjangnya ${pfPB(P)} m dan tingginya ${pfPB(T)} m. Dinding itu mempunyai sebuah tingkap yang panjangnya ${pfI('x')} m dan tingginya ${pfPB(G)} m.`, 'Berapakah luas dinding yang akan dicat?', `Kos mengecat 1 m² dinding ialah RM${h}. Ungkapkan jumlah kos mengecat dinding itu.`), pfA(`(${pfP(J)}) m²`, `RM(${pfP(pfSc(J, h))})`), [`Luas yang dicat = ${pfI(`${pfB(P)}${pfB(T)} − x${pfB(G)}`)}`, pfI(`= ${pfS(pfMul(P, T))} − ${pfB(pfMul(pfX('x'), G))}`), pfI(`= ${pfS(J)}`), `Jumlah kos (RM) = ${pfI(`${h}${pfB(J)} = ${pfS(pfSc(J, h))}`)}`]]; },
  r => { const [w, h] = r.p([[3, 20], [2, 45], [4, 30], [5, 15]]), N = r.p(['Encik Hanapi', 'Encik Wong', 'Puan Letchumi']); return [pfJ(`${N} mempunyai sebidang tanah berbentuk segi empat tepat. Panjangnya ialah ${pfI('y')} m dan lebarnya ialah ${pfI('x')} m. Sebatang jalan selebar ${w} m akan dibina di sepanjang panjang tanah itu.`, 'Ungkapkan luas tanah yang tinggal dalam bentuk kembangan.', 'Berapakah beza antara luas asal dan luas tanah yang tinggal?', `Pihak pemaju membayar RM${h} bagi setiap m² tanah yang dijadikan jalan. Berapakah bayaran yang diterima oleh ${N}?`), pfA(`(${pfI(`xy − ${w}y`)}) m²`, `${pfI(`${w}y`)} m²`, `RM${pfI(`${w * h}y`)}`), [`Lebar tanah yang tinggal = ${pfI(`(x − ${w})`)} m`, `Luas = ${pfI(`y(x − ${w}) = xy − ${w}y`)}`, `Beza luas = ${pfI(`xy − (xy − ${w}y) = ${w}y`)}`, `Bayaran (RM) = ${h} × ${pfI(`${w}y = ${w * h}y`)}`]]; },
  r => { const [a, b, c, m, n] = r.p([[3, 2, 2, 6, 3], [2, 5, 1, 5, 4], [4, 1, 3, 8, 2], [3, 4, 1, 7, 2]]), P = pfL(a, 'x', b), L = pfL(1, 'x', c), J = pfMul(P, L), N = r.p(['Azimah', 'Swee Lin', 'Kavitha']); return [pfJ(`${N} membuat sedulang kuih talam berbentuk segi empat tepat dengan ukuran ${pfPB(P)} cm panjang dan ${pfPB(L)} cm lebar. Dia memotong kuih itu kepada ${m} bahagian mengikut panjang dan ${n} bahagian mengikut lebar.<br>Ungkapkan luas, dalam cm², sepotong kuih talam itu dalam sebutan ${pfI('x')}.`), `${pfI(pfF(pfS(J), m * n))} cm²`, [`Luas sedulang kuih = ${pfI(`${pfB(P)}${pfB(L)} = ${pfS(J)}`)}`, `Bilangan potong kuih = ${m} × ${n} = ${m * n}`, `Luas sepotong kuih = ${pfI(pfF(pfS(J), m * n))}`]]; }
]);
PF.k21c = pfKes([
  r => { const p = r.i(2, 9), X = r.p([50, 100, 200, 500]), k = 4 * p; return [pfJ('Jawab soalan yang berikut tanpa menggunakan kalkulator.', `Permudahkan ${pfI(`(x + ${p})² − (x − ${p})²`)}.`, `Seterusnya, hitung nilai ${X + p}² − ${X - p}².`), pfA(pfI(`${k}x`), pfRB(k * X)), [pfI(`(x² + ${2 * p}x + ${p * p}) − (x² − ${2 * p}x + ${p * p}) = ${k}x`), `Gantikan ${pfI('x')} = ${X}: ${k} × ${X} = ${pfRB(k * X)}`]]; },
  r => { const k = r.p([1, 2, 3, 4]), n = r.p([12, 15, 20, 30]), B = pfL(1, 'n', k), D = pfL(2 * k, 'n', k * k); return [pfJ(`Dua nombor bulat mempunyai beza ${k}. Nombor yang lebih kecil ialah ${pfI('n')}.`, `Ungkapkan beza antara kuasa dua nombor yang lebih besar dan kuasa dua nombor yang lebih kecil dalam sebutan ${pfI('n')}.`, `Gunakan jawapan di (a) untuk mencari nilai ${n + k}² − ${n}².`), pfA(pfP(D), `${2 * k * n + k * k}`), [`Nombor yang lebih besar = ${pfP(B)}`, pfI(`${pfB(B)}² − n² = ${pfS(pfMul(B, B))} − n² = ${pfS(D)}`), `${2 * k}(${n}) + ${k * k} = ${2 * k * n + k * k}`]]; },
  r => { const [a, b, w] = r.p([[2, 7, 1], [3, 5, 1], [2, 9, 2], [3, 8, 2]]), P = pfL(a, 'x', b), P2 = pfL(a, 'x', b - 2 * w), L2 = pfL(1, 'x', -2 * w), J = pfSub(pfMul(P, pfX('x')), pfMul(P2, L2)); return [pfJ(`Sebuah taman berbentuk segi empat tepat mempunyai panjang ${pfPB(P)} m dan lebar ${pfI('x')} m. Laluan pejalan kaki selebar ${w} m dibina di sekeliling bahagian dalam taman itu. Kawasan di tengah taman ditanam dengan rumput.`, 'Ungkapkan panjang dan lebar kawasan rumput.', `Ungkapkan luas laluan pejalan kaki dalam sebutan ${pfI('x')}.`), pfA(`${pfPB(P2)} m dan ${pfPB(L2)} m`, `(${pfP(J)}) m²`), [`Panjang dan lebar masing-masing berkurang sebanyak 2 × ${w} = ${2 * w} m.`, `Luas taman = ${pfI(`x${pfB(P)} = ${pfS(pfMul(P, pfX('x')))}`)}`, `Luas rumput = ${pfI(`${pfB(P2)}${pfB(L2)} = ${pfS(pfMul(P2, L2))}`)}`, `Luas laluan = ${pfI(`${pfS(pfMul(P, pfX('x')))} − ${pfB(pfMul(P2, L2))} = ${pfS(J)}`)}`]]; }
]);

/* =================== 2.2 · mudah =================== */
const pfFakN = n => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
// semua faktor bagi monomial dengan pekali c dan kuasa e
const pfFakM = (c, e) => { let o = [{}]; Object.keys(e).sort(pfOrd).forEach(v => { const n = []; o.forEach(x => { for (let k = 0; k <= e[v]; k++) n.push(Object.assign({}, x, k ? { [v]: k } : {})); }); o = n; }); o.sort((a, b) => Object.values(a).reduce((s, x) => s + x, 0) - Object.values(b).reduce((s, x) => s + x, 0)); return [].concat(...o.map(x => pfFakN(c).map(n => pfS(pfM(n, x))))); };
const pfDr = s => { const e = {}; const m = s.match(/^(\d*)(.*)$/); m[2].replace(/([a-z])(²?)/g, (x, v, k) => { e[v] = k ? 2 : 1; return x; }); return pfM(+(m[1] || 1), e); };   // teks → monomial
PF.faktorS = r => {
  const [v, w] = r.p(PFV2), [c, e] = r.p([[r.p([2, 3, 5, 7]), { [v]: 1 }], [r.p([4, 6, 9, 10]), { [v]: 1 }], [r.p([2, 3, 5]), { [v]: 1, [w]: 1 }], [r.p([2, 3, 5]), { [v]: 2 }]]), F = pfFakM(c, e), m = pfS(pfM(c, e)), P = [], G = [];
  // pasangan faktor: f × (m ÷ f)
  F.forEach(f => { const h = F.find(g => pfS(pfMul(pfDr(f), pfDr(g))) === m); if (!G.includes(f)) { P.push(f); G.push(h); } });
  return pfQ(`Senaraikan semua faktor bagi ${pfI(m)}.`, pfDan(F.map(pfI)), [`Tulis ${pfI(m)} sebagai hasil darab dua faktor.`, P.map((f, j) => pfI(`${f} × ${G[j]}`)).join(', '), `Maka, faktor bagi ${pfI(m)} ialah ${pfDan(F.map(pfI))}.`]);
};
PF.fsepunya = (r, i) => {
  const [v, w] = r.p(PFV2), tiga = pfPilih(r, i, [0, 0, 1]), G = r.p([1, 2, 3, 4, 5, 6]);
  const T = pfFix(() => { const c = Array.from({ length: tiga ? 3 : 2 }, () => r.i(1, 5)); return c.map(x => { const e = {}; e[v] = r.i(1, 2); const k = r.i(0, 2); if (k) e[w] = k; return pfM(G * x, e); }); }, t => pfGcdA(t.map(x => pfCo(x)[0] / G)) === 1 && new Set(t.map(pfS)).size === t.length && t.every(x => pfCo(x)[0] <= 24) && pfFakN(G).length * [v, w].reduce((n, z) => n * (1 + Math.min(...t.map(x => pfExp(Object.keys(x)[0])[z] || 0))), 1) <= 8 && !(G === 1 && t.length < 3 && t.some(x => pfCo(x)[0] > 9)));
  const mn = {}; [v, w].forEach(z => { const k = Math.min(...T.map(t => pfExp(Object.keys(t)[0])[z] || 0)); if (k) mn[z] = k; });
  const F = pfFakM(G, mn), g = pfS(pfM(G, mn));
  return pfQ(`Senaraikan semua faktor sepunya dan nyatakan FSTB bagi sebutan berikut.<br>${T.map(t => pfI(pfS(t))).join(', ')}`, `Faktor sepunya: ${F.map(pfI).join(', ')}<br>FSTB: ${pfI(g)}`, [`FSTB bagi ${pfDan(T.map(t => pfCo(t)[0]))} ialah ${G}.`, `Pemboleh ubah sepunya: ${pfI(pfS(pfM(1, mn)))}`, `Maka, FSTB = ${pfI(g)}.`]);
};
const pfRwk = (r, vs, n) => pfFix(() => { const o = pfAdd(...Array.from({ length: n }, () => { const e = {}; vs.forEach(v => { const k = r.i(0, 1); if (k) e[v] = k; }); return pfM(r.p([1, -1]) * r.i(1, 7), e); })); return o; }, p => pfN(p) === n && pfGcdA(pfCo(p)) === 1 && pfLead(p) > 0 && vs.every(v => Object.keys(p).some(k => !pfExp(k)[v])));
PF.fstbF = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2, 1]), [v, w] = r.p(PFV2), G = r.i(2, 7), g = t === 0 ? pfK(G) : t === 1 ? pfX(v, r.p([1, G, G])) : pfM(G, { [v]: 1, [w]: r.i(0, 1) }), B = t === 0 ? pfFix(() => pfL(r.i(1, 5), v, r.p([1, -1]) * r.i(1, 9)), p => pfGcdA(pfCo(p)) === 1) : pfRwk(r, [v, w], t === 2 && r.i(0, 1) ? 3 : 2), E = pfMul(g, B), T = pfTm(E);
  return pfQ(`Faktorkan ungkapan algebra berikut.<br>${pfP(E)}`, pfI(`${pfS(g)}${pfB(B)}`), [`FSTB bagi ${pfDan(T.map(x => pfI(pfS(pfAbs(x)))))} ialah ${pfI(pfS(g))}.`, pfI(`${pfS(E)} = ${pfS(g)}${pfB(B)}`), `Semak: kembangkan ${pfI(`${pfS(g)}${pfB(B)}`)} untuk mendapat ungkapan asal.`]);
};
PF.beza = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [v, w] = r.p(PFV2), p = t === 0 ? 1 : r.i(1, 7), q = pfFix(() => r.i(1, 11), x => pfGcd(x, p) === 1), z = t === 2 ? w : '', A = pfL(p, v, q, z), B = pfL(p, v, -q, z), a = pfS(pfX(v, p)), b = z ? pfS(pfX(z, q)) : '' + q, kr = s => (s.length > 1 && /[a-z]/.test(s) ? `(${s})²` : `${s}²`);
  return pfQ(`Faktorkan ungkapan algebra berikut.<br>${pfP(pfMul(A, B))}`, pfPB(A) + pfPB(B), [pfI(`= ${kr(a)} − ${kr(b)}`), pfI(`= ${pfB(A)}${pfB(B)}`)]);
};
const pfHT = (c, b, p, q) => `Cari dua nombor yang hasil darabnya ${fmt(c)} dan hasil tambahnya ${fmt(b)}: ${fmt(p)} dan ${fmt(q)}`;
const pfDuaK = (A, B) => (pfEq(A, B) ? `${pfB(A)}²` : `${pfB(A)}${pfB(B)}`);
PF.tri1 = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2, 3]), v = r.p(PFV1), [p, q] = pfFix(() => t === 0 ? [r.i(1, 9), r.i(1, 9)] : t === 1 ? [-r.i(1, 9), -r.i(1, 9)] : [r.i(1, 9), -r.i(1, 11)], x => x[0] + x[1] !== 0 && Math.abs(x[0] * x[1]) <= 60), A = pfL(1, v, p), B = pfL(1, v, q);
  return pfQ(`Faktorkan ungkapan algebra berikut.<br>${pfP(pfMul(A, B))}`, pfI(pfDuaK(A, B)), [`${pfHT(p * q, p + q, p, q)}.`, pfI(`${pfS(pfMul(A, B))} = ${pfDuaK(A, B)}`)], '', pfSilang(pfSilangL(1, p, 1, q, v)));
};
PF.songsang = r => {
  const v = r.p(PFV1), [a, p, q] = pfFix(() => [r.i(1, 3), r.p([1, -1]) * r.i(1, 8), r.p([1, -1]) * r.i(1, 8)], x => x[1] !== x[2] && x[0] * x[2] + x[1] !== 0), A = pfL(a, v, p), B = pfL(1, v, q), H = pfMul(A, B);
  return pfQ(`Kembangan bagi ${pfPB(A)}${pfPB(B)} ialah ${pfP(H)}.<br>Nyatakan dua faktor bagi ${pfP(H)} selain 1 dan ungkapan itu sendiri.`, `${pfPB(A)} dan ${pfPB(B)}`, ['Pemfaktoran ialah songsangan kepada kembangan.', pfI(`${pfS(H)} = ${pfB(A)}${pfB(B)}`)]);
};

/* =================== 2.2 · sederhana =================== */
PF.bezaL = (r, i) => {
  if (pfPilih(r, i, [0, 1])) { const v = r.p(PFV1), k = r.i(1, 7) * r.p([1, -1]), c = r.p([1, 1, 2, 3]), q = pfFix(() => r.i(2, 9), x => c * k + x !== 0 && c * k - x !== 0 && pfGcd(c, x) === 1), D = pfL(1, v, k), P = pfL(c, v, c * k + q), Q = pfL(c, v, c * k - q), g = c === 1 ? pfB(D) : `${c}${pfB(D)}`; return pfQ(`Faktorkan ungkapan algebra berikut.<br>${pfI(`${c > 1 ? c * c : ''}${pfB(D)}² − ${q * q}`)}`, pfPB(P) + pfPB(Q), [pfI(`= [${g}]² − ${q}²`.replace(/\[(\([^)]*\))\]/, '$1')), pfI(`= [${g} + ${q}][${g} − ${q}]`), pfI(`= ${pfB(P)}${pfB(Q)}`)]); }
  const v = r.p(PFV1), k = r.i(2, 7), q = r.i(1, 9), A = pfL(1, v, q), B = pfL(1, v, -q), H = pfMul(A, B); return pfQ(`Faktorkan ungkapan algebra berikut.<br>${pfP(pfSc(H, k))}`, pfI(`${k}${pfB(A)}${pfB(B)}`), [`FSTB bagi ${k === 1 ? 1 : pfI(pfS(pfX(v, k, 2)))} dan ${k * q * q} ialah ${k}.`, pfI(`= ${k}${pfB(H)}`), pfI(`= ${k}(${v}² − ${q}²)`), pfI(`= ${k}${pfB(A)}${pfB(B)}`)]);
};
const pfTri = r => pfFix(() => { const a = r.p([2, 2, 3, 3, 4, 5, 6, 8, 9, 12]), f = pfFakN(a), p = r.p(f); return [p, r.p([1, -1]) * r.i(1, 7), a / p, r.p([1, -1]) * r.i(1, 7)]; }, x => pfGcd(x[0], x[1]) === 1 && pfGcd(x[2], x[3]) === 1 && x[0] * x[3] + x[1] * x[2] !== 0 && Math.abs(x[1] * x[3]) <= 24 && x[0] >= x[2]);
PF.tri2 = r => {
  const v = r.p(PFV1), [p, q, s, t] = pfTri(r), A = pfL(p, v, q), B = pfL(s, v, t), H = pfMul(A, B), x = c => pfS(pfX(v, c));
  return pfQ(`Faktorkan ungkapan algebra berikut.<br>${pfP(H)}`, pfI(pfDuaK(A, B)), [`Gunakan pendaraban silang dengan ${pfI(x(p))} dan ${pfI(x(s))}, serta ${fmt(q)} dan ${fmt(t)}.`, pfI(`${x(q * s)} + ${p * t < 0 ? `(${x(p * t)})` : x(p * t)} = ${x(p * t + q * s)}`), pfI(`${pfS(H)} = ${pfDuaK(A, B)}`)], '', pfSilang(pfSilangL(p, q, s, t, v)));
};
PF.triNeg = r => {
  const v = r.p(PFV1), [p, q, s, t] = pfFix(() => pfTri(r), x => x[2] < 4), A = pfL(p, v, q), B = pfL(-s, v, -t), H = pfMul(A, B);
  return pfQ(`Faktorkan ungkapan algebra berikut.<br>${pfP(H)}`, pfPB(A) + pfPB(B), [pfI(`${pfS(H)} = −${pfB(pfSc(H, -1))}`), pfI(`= −${pfB(A)}${pfB(pfSc(B, -1))}`), pfI(`= ${pfB(A)}${pfB(B)}`), `Jawapan ${pfI(`−${pfB(A)}${pfB(pfSc(B, -1))}`)} juga diterima.`]);
};
PF.triFSTB = r => {
  const v = r.p(PFV1), k = r.i(2, 5), [p, q] = pfFix(() => [r.p([1, -1]) * r.i(1, 7), r.p([1, -1]) * r.i(1, 7)], x => x[0] + x[1] !== 0), A = pfL(1, v, p), B = pfL(1, v, q), H = pfMul(A, B);
  return pfQ(`Faktorkan dengan lengkap.<br>${pfP(pfSc(H, k))}`, pfI(`${k}${pfDuaK(A, B)}`), [`FSTB bagi semua sebutan ialah ${k}.`, pfI(`= ${k}${pfB(H)}`), `${pfHT(p * q, p + q, p, q)}.`, pfI(`= ${k}${pfDuaK(A, B)}`)]);
};
PF.kumpul = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [a, b, c, d] = r.p([['a', 'd', 'b', 'c'], ['p', 's', 'q', 'r'], ['h', 'k', 'm', 'n'], ['x', 'w', 'y', 'z'], ['e', 'h', 'f', 'g']]), s1 = r.p([1, -1]), s2 = r.p([1, -1]);
  const [A, B] = t === 0 ? [pfL(1, a, s1, b), pfL(1, c, s2, d)] : t === 1 ? [pfL(1, a, s1 * r.i(2, 8)), pfL(1, a, s2, c)] : pfFix(() => [pfL(r.i(1, 4), a, s1 * r.i(1, 5), b), pfL(r.i(1, 3), c, s2 * r.i(1, 5), d)], z => z.every(p => pfGcdA(pfCo(p)) === 1));
  const [a1, a2] = pfTm(A), T = [].concat(...[a1, a2].map(x => pfTm(B).map(y => pfMul(x, y)))), U = r.i(0, 1) && t !== 1 ? [T[0], T[3], T[2], T[1]] : T, sg = pfNeg(a2), G2 = pfSc(pfMul(pfAbs(a2), B), 1);
  return pfQ(`Faktorkan ungkapan algebra berikut.<br>${pfI(pfJn(U))}`, pfPB(A) + pfPB(B), [`Kumpulkan sebutan yang mempunyai faktor sepunya.`, pfI(`= (${pfJn([T[0], T[1]])}) ${sg ? '−' : '+'} (${pfJn(pfTm(B).map(y => pfMul(pfAbs(a2), y)))})`), pfI(`= ${pfS(a1)}${pfB(B)} ${sg ? '−' : '+'} ${pfS(pfAbs(a2))}${pfB(B)}`), pfI(`= ${pfB(A)}${pfB(B)}`)]);
};
PF.silang = r => {
  const v = r.p(PFV1), [p, q, s, t] = pfTri(r), A = pfL(p, v, q), B = pfL(s, v, t), H = pfMul(A, B), L = pfSilangL(p, q, s, t, v), sorok = r.p([[1, 2, 5], [0, 3, 4], [1, 3, 8], [2, 3, 4]]), M = L.slice(), h = ['P', 'Q', 'R'], tk = x => (x[0] === '+' ? x.slice(1) : x); sorok.forEach((j, k) => { M[j] = h[k]; });
  return pfQ(`Gambar rajah menunjukkan kaedah pendaraban silang bagi ${pfP(H)}.<br>Cari <i>P</i>, <i>Q</i> dan <i>R</i>. Seterusnya, faktorkan ${pfP(H)}.`, `${sorok.map((j, k) => `<i>${h[k]}</i> = ${pfI(tk(L[j]))}`).join(', ')}<br>${pfI(`${pfS(H)} = ${pfDuaK(A, B)}`)}`, [pfI(`${L[0]} × ${L[2]} = ${L[6]}`), `${par(q)} × ${par(t)} = ${fmt(q * t)}`, pfI(`${L[4]} + (${L[5]}) = ${L[8]}`)], pfSilang(M), pfSilang(L));
};
PF.silapF = (r, i) => {
  const N = r.p(PFNAMA), v = r.p(['x', 'y', 'm', 'k']), [E, w, bt, sb, wk] = pfPilih(r, i, [
    () => { const k = r.p([2, 3]), a = r.i(2, 5), B = pfFix(() => pfL(a, v, r.i(1, 7)), p => pfGcdA(pfCo(p)) === 1), g = pfX(v, 2 * k); return [pfS(pfMul(g, B)), `${2}${pfB(pfMul(pfX(v, k), B))}`, `${pfS(g)}${pfB(B)}`, ['Belum lengkap.', ` masih mempunyai faktor sepunya ${pfI(pfS(pfX(v, k)))}.`], pfS(pfMul(pfX(v, k), B))]; },
    () => { const q = r.i(2, 9); return [`${v}² − ${q * q}`, `(${v} − ${q})²`, `(${v} + ${q})(${v} − ${q})`, ['Tidak betul.', ` bersamaan dengan ${pfI(`${v}² − ${2 * q}${v} + ${q * q}`)}.`], `(${v} − ${q})²`]; },
    () => { const p = r.i(1, 4), q = p + r.i(1, 5), H = pfMul(pfL(1, v, p), pfL(1, v, -q)); return [pfS(H), `(${v} − ${p})(${v} + ${q})`, `(${v} + ${p})(${v} − ${q})`, ['Tidak betul.', ` bersamaan dengan ${pfP(pfMul(pfL(1, v, -p), pfL(1, v, q)))}.`], `(${v} − ${p})(${v} + ${q})`]; }])();
  return pfQ(`${N} diminta memfaktorkan ${pfI(E)} dengan lengkap. Jawapan ${N} ialah ${pfI(w)}.<br>Adakah jawapan ${N} betul? Berikan sebab untuk jawapan anda.`, `${sb[0]} ${pfI(wk)}${sb[1]}<br>${pfI(`${E} = ${bt}`)}`, ['Semak jawapan dengan kaedah kembangan.', pfI(`${bt} = ${E}`)]);
};
PF.cerita22 = pfKes([
  r => { const [a, p, q] = r.p([[1, 5, 3], [2, 3, 4], [3, 2, 5], [2, 7, 1]]), P = pfL(a, 'x', p), L = pfL(1, 'x', q); return [pfJ(`Luas sebuah gelanggang badminton yang berbentuk segi empat tepat ialah (${pfP(pfMul(P, L))}) m². Lebar gelanggang itu ialah ${pfPB(L)} m.<br>Cari panjang gelanggang itu dalam sebutan ${pfI('x')}.`), `${pfPB(P)} m`, [`Faktorkan luas: ${pfI(`${pfS(pfMul(P, L))} = ${pfB(P)}${pfB(L)}`)}`, `Panjang = luas ÷ lebar = ${pfPB(P)} m`]]; },
  r => { const k = r.p([5, 6, 8, 9]), n = k + r.p([4, 7, 10]), N = r.p(['Nenek', 'Mak cik', 'Puan Rosnah']); return [pfJ(`${N} mempunyai seutas reben yang panjangnya ${pfI(`(k² − ${k * k})`)} cm. Reben itu dipotong sama panjang untuk ${pfI(`(k − ${k})`)} orang kanak-kanak.`, `Berapakah panjang reben yang diterima oleh setiap kanak-kanak dalam sebutan ${pfI('k')}?`, `Hitung panjang itu apabila ${pfI('k')} = ${n}.`), pfA(`${pfI(`(k + ${k})`)} cm`, `${n + k} cm`), [pfI(`k² − ${k * k} = (k + ${k})(k − ${k})`), `Panjang setiap keratan = ${pfI(pfF(`(k + ${k})(k − ${k})`, `k − ${k}`))} = ${pfI(`k + ${k}`)}`, `${n} + ${k} = ${n + k}`]]; },
  r => { const [a, b, c] = r.p([[3, 5, 4], [2, 7, 5], [5, 3, 6], [4, 9, 3]]), g = pfX('y', c), B = pfL(a, 'y', b); return [pfJ(`Jumlah harga ${pfI(pfS(g))} buah buku rujukan ialah RM(${pfP(pfMul(g, B))}). Harga setiap buah buku adalah sama.<br>Cari harga, dalam RM, sebuah buku rujukan itu dalam sebutan ${pfI('y')}.`), `RM${pfPB(B)}`, [`Faktorkan jumlah harga: ${pfI(`${pfS(pfMul(g, B))} = ${pfS(g)}${pfB(B)}`)}`, `Harga sebuah buku (RM) = ${pfI(pfF(`${pfS(g)}${pfB(B)}`, pfS(g)))} = ${pfP(B)}`]]; }
]);

/* =================== 2.2 · sukar =================== */
function pfPadang(l) {
  const f = 'fill:color-mix(in srgb,var(--tr) 34%,transparent);stroke:var(--tx)';
  return pfSvg(`<rect x="60" y="24" width="200" height="130" style="fill:none;stroke:var(--tx)" stroke-width="2.4"/><polygon points="60,24 60,154 160,154" style="${f}" stroke-width="2"/><polygon points="260,24 260,154 160,154" style="${f}" stroke-width="2"/>` + pfT(160, 176, `${pfIT(l)} m`, 'tx', 18) + PFSK, 'Kawasan berlorek dalam segi empat tepat');
}
function pfLubang(b, k) {
  return pfSvg(`<rect x="75" y="14" width="160" height="160" style="fill:color-mix(in srgb,var(--pu) 30%,transparent);stroke:var(--tx)" stroke-width="2.4"/><rect x="128" y="62" width="54" height="54" style="fill:var(--diag);stroke:var(--tx)" stroke-width="2.2"/>` + pfT(155, 190, `(${pfIT(b)}) cm`, 'tx', 17) + pfT(155, 128, `${k} cm`, 'tx', 15), 'Segi empat sama dengan bahagian tengah dipotong');
}
PF.k22a = pfKes([
  r => { const [a, b] = r.p([[6, 4], [4, 7], [8, 5], [10, 3]]), g = pfX('x', a), P = pfL(1, 'x', b), H = pfMul(g, P), S = pfSc(H, .5); return [pfJ(`Luas sebuah tapak perkhemahan yang berbentuk segi empat tepat ialah (${pfP(H)}) m². Dua kawasan berlorek yang berbentuk segi tiga bersudut tegak telah digenangi air. Kedua-dua kawasan itu sama saiz.`, `Lebar tapak perkhemahan itu ialah ${pfI(pfS(g))} m. Cari panjangnya.`, 'Berapakah luas kawasan yang tidak digenangi air?'), pfA(`${pfPB(P)} m`, `(${pfP(S)}) m²`), [`(a) ${pfI(pfF(pfS(H), pfS(g)))} = ${pfI(pfF(`${pfS(g)}${pfB(P)}`, pfS(g)))} = ${pfP(P)}`, `(b) Tapak setiap segi tiga = ${pfI(pfS(g))} ÷ 2 = ${pfI(pfS(pfSc(g, .5)))} m`, `Luas dua segi tiga = 2 × ${fr(1, 2)} × ${pfI(`${pfS(pfSc(g, .5))} × ${pfB(P)} = ${pfS(S)}`)}`, pfI(`${pfS(H)} − ${pfB(S)} = ${pfS(S)}`)], pfPadang(pfS(g))]; },
  r => { const [p, q, y] = r.p([[3, -1, 4], [2, -3, 5], [4, 1, 3], [1, -5, 6]]), L = pfL(1, 'y', p), P = pfL(2, 'y', q), H = pfMul(P, L), l = (y + p) * (2 * y + q); return [pfJ(`Luas lantai sebuah bilik yang berbentuk segi empat tepat ialah (${pfP(H)}) m². Lebar bilik itu ialah ${pfPB(L)} m.`, 'Cari panjang bilik itu.', `Lantai bilik itu akan ditutup dengan jubin berukuran 50 cm × 50 cm. Berapakah bilangan jubin yang diperlukan apabila ${pfI('y')} = ${y}?`), pfA(`${pfPB(P)} m`, `${l * 4} keping`), [pfI(`${pfS(H)} = ${pfB(P)}${pfB(L)}`), `Apabila ${pfI('y')} = ${y}, luas lantai = ${2 * y + q} × ${y + p} = ${l} m²`, 'Luas sekeping jubin = 0.5 × 0.5 = 0.25 m²', `Bilangan jubin = ${l} ÷ 0.25 = ${l * 4}`]]; },
  r => { const [k, b, t] = r.p([[16, 3, 5], [25, -2, 7], [30, 4, 8], [20, -5, 6]]), A = pfL(1, 'x', b), H = pfMul(A, A); return [pfJ(`Luas tapak sebuah pasar malam ialah (${pfP(pfSc(H, k))}) m². Tapak itu dibahagikan kepada beberapa petak gerai. Luas setiap petak gerai ialah ${pfPB(A)}² m².`, 'Berapakah bilangan petak gerai di pasar malam itu?', `Sebanyak ${t} petak gerai telah disewa. Ungkapkan luas petak gerai yang belum disewa dalam bentuk pemfaktoran.`), pfA(`${k} petak`, `${pfI(`${k - t}${pfB(A)}²`)} m²`), [pfI(`${pfS(pfSc(H, k))} = ${k}${pfB(H)} = ${k}${pfB(A)}²`), `Bilangan petak = ${pfI(pfF(`${k}${pfB(A)}²`, `${pfB(A)}²`))} = ${k}`, `Petak yang belum disewa = ${k} − ${t} = ${k - t}`]]; },
  r => { const [a, b, x] = r.p([[3, 5, 4], [2, 7, 6], [5, 2, 3], [4, 3, 5]]), A = pfL(a, 'x', b), H = pfMul(A, A); return [pfJ(`Sebuah kebun bunga berbentuk segi empat sama mempunyai luas (${pfP(H)}) m².`, 'Cari panjang sisi kebun bunga itu.', `Pagar dipasang di sekeliling kebun itu. Berapakah panjang pagar, dalam m, apabila ${pfI('x')} = ${x}?`), pfA(`${pfPB(A)} m`, `${4 * (a * x + b)} m`), [pfI(`${pfS(H)} = ${pfB(A)}${pfB(A)} = ${pfB(A)}²`), `Panjang pagar = ${pfI(`4${pfB(A)}`)}`, `= 4 × ${a * x + b} = ${4 * (a * x + b)}`]]; }
]);
PF.k22b = pfKes([
  r => { const [a, b] = r.p([[8.5, 1.5], [7.5, 2.5], [9.2, .8], [6.7, 3.3]]), s = +(a + b).toFixed(1), d = +(a - b).toFixed(1); return [pfJ(`Sekeping logam berbentuk segi empat sama mempunyai sisi ${a} cm. Bahagian berbentuk segi empat sama dengan sisi ${b} cm dipotong daripada logam itu.<br>Tanpa menggunakan kalkulator, hitung luas logam yang tinggal dengan menggunakan pemfaktoran.`), `${+(s * d).toFixed(1)} cm²`, [`Luas yang tinggal = ${a}² − ${b}²`, `= (${a} + ${b})(${a} − ${b})`, `= ${s} × ${d} = ${+(s * d).toFixed(1)}`]]; },
  r => { const [b, k] = r.p([[5, 3], [7, 1], [9, 5], [4, 2]]), A = pfL(2, 'x', b), P = pfL(1, 'x', (b + k) / 2), Q = pfL(1, 'x', (b - k) / 2), Hs = `4${pfDuaK(P, Q)}`; return [pfJ(`Gambar rajah menunjukkan sekeping kad berbentuk segi empat sama. Bahagian tengahnya yang berbentuk segi empat sama telah dipotong.<br>Cari luas, dalam cm², kad yang tinggal dalam bentuk pemfaktoran yang lengkap.`), `${pfI(Hs)} cm²`, [`Luas = ${pfPB(A)}² − ${k}²`, pfI(`= [${pfB(A)} + ${k}][${pfB(A)} − ${k}]`), pfI(`= ${pfB(pfL(2, 'x', b + k))}${pfB(pfL(2, 'x', b - k))}`), pfI(`= 2${pfB(P)} × 2${pfB(Q)} = ${Hs}`)], pfLubang(pfS(A), k)]; },
  r => { const c = r.p([12, 18, 20, 16, 28]), F = pfFakN(c).filter(a => a * a <= c).map(a => [a, c / a]), K = F.map(x => x[0] + x[1]).sort((a, b) => a - b); return [pfJ(`Ungkapan ${pfI(`x² + kx + ${c}`)} boleh difaktorkan sebagai ${pfI('(x + p)(x + q)')} dengan keadaan ${pfI('p')} dan ${pfI('q')} ialah integer positif.<br>Senaraikan semua nilai ${pfI('k')} yang mungkin.`), pfDan(K), [`${pfI('p')} × ${pfI('q')} = ${c} dan ${pfI('p')} + ${pfI('q')} = ${pfI('k')}`].concat(F.map(x => `${x[0]} × ${x[1]} = ${c}, ${pfI('k')} = ${x[0]} + ${x[1]} = ${x[0] + x[1]}`))]; },
  r => { const [a, b] = r.p([[2, 5], [3, 4], [1, 6], [4, 7]]), T = pfL(2, 'x', 2 * a), H = pfMul(pfL(1, 'x', a), pfL(1, 'x', b)); return [pfJ(`Luas sebuah layar perahu yang berbentuk segi tiga ialah (${pfP(H)}) m². Panjang tapak layar itu ialah ${pfPB(T)} m.<br>Cari tinggi layar itu dalam sebutan ${pfI('x')}.`), `${pfI(`(x + ${b})`)} m`, [`Luas = ${fr(1, 2)} × tapak × tinggi`, `${fr(1, 2)} × ${pfPB(T)} = ${pfI(`x + ${a}`)}`, pfI(`${pfS(H)} = (x + ${a})(x + ${b})`), `Maka, tinggi layar ialah ${pfI(`(x + ${b})`)} m.`]]; }
]);
PF.k22c = pfKes([
  r => { const n = r.p([10, 15, 25, 50]), a = 2 * n + 1, b = 2 * n - 1; return [pfJ(`Dua nombor ganjil yang berturutan diwakili oleh ${pfI('(2n − 1)')} dan ${pfI('(2n + 1)')} dengan keadaan ${pfI('n')} ialah integer positif.`, `Faktorkan ${pfI('(2n + 1)² − (2n − 1)²')} dan permudahkan jawapan anda.`, 'Terangkan sebab beza antara kuasa dua bagi dua nombor ganjil yang berturutan sentiasa boleh dibahagi tepat dengan 8.', `Hitung nilai ${a}² − ${b}² tanpa menggunakan kalkulator.`), pfA(pfI('8n'), `${pfI('8n')} ialah gandaan bagi 8 bagi setiap nilai ${pfI('n')}.`, `${8 * n}`), [pfI('[(2n + 1) + (2n − 1)][(2n + 1) − (2n − 1)]'), pfI('= 4n × 2 = 8n'), `${a} = 2(${n}) + 1, maka ${pfI('n')} = ${n} dan 8 × ${n} = ${8 * n}`]]; },
  r => { const [a, b, P] = r.p([[2, 3, 35], [1, 4, 21], [3, 2, 55], [2, 5, 77]]), H = pfAdd(pfM(1, { x: 1, y: 1 }), pfX('x', b), pfX('y', a), pfK(a * b)), S = pfFakN(P).map(f => [f - a, P / f - b]).filter(s => s[0] > 0 && s[1] > 0); return [pfJ(`Diberi ungkapan ${pfP(H)} dengan keadaan ${pfI('x')} dan ${pfI('y')} ialah integer positif.`, `Faktorkan ungkapan itu.`, `Jika nilai ungkapan itu ialah ${P}, cari semua pasangan nilai ${pfI('x')} dan ${pfI('y')} yang mungkin.`), pfA(pfI(`(x + ${a})(y + ${b})`), S.map(s => `${pfI('x')} = ${s[0]}, ${pfI('y')} = ${s[1]}`).join(' atau ')), [pfI(`x(y + ${b}) + ${a}(y + ${b}) = (x + ${a})(y + ${b})`), `${P} = ${pfFakN(P).filter(f => f * f <= P).map(f => `${f} × ${P / f}`).join(' = ')}`].concat(S.map(s => `${pfI(`x + ${a}`)} = ${s[0] + a} dan ${pfI(`y + ${b}`)} = ${s[1] + b}: ${pfI('x')} = ${s[0]}, ${pfI('y')} = ${s[1]}`), ['Pasangan faktor lain memberikan nilai yang bukan integer positif.'])]; },
  r => { const n = r.p([99, 49, 19, 24]); return [pfJ(`Diberi ${pfI('n')} ialah sebarang integer positif.`, `Faktorkan ${pfI('n² + n')}.`, `Terangkan sebab nilai ${pfI('n² + n')} sentiasa nombor genap.`, `Gunakan jawapan di (a) untuk menghitung ${n}² + ${n}.`), pfA(pfI('n(n + 1)'), `${pfI('n')} dan ${pfI('n + 1')} ialah dua nombor berturutan. Salah satu daripadanya ialah nombor genap, maka hasil darabnya ialah nombor genap.`, pfRB(n * n + n)), [`FSTB bagi ${pfI('n²')} dan ${pfI('n')} ialah ${pfI('n')}.`, 'Hasil darab nombor genap dengan sebarang nombor bulat ialah nombor genap.', `${n} × ${n + 1} = ${pfRB(n * n + n)}`]]; }
]);

/* =================== 2.3 · alat tambah dan tolak pecahan =================== */
// (N1/D1) s (N2/D2), D = [pekali, kuasa]; pulangkan soalan, jawapan dan jalan kerja
function pfTambah(N1, D1, N2, D2, s) {
  const e = {}, L = pfLcm(D1[0], D2[0]); [D1[1], D2[1]].forEach(d => Object.keys(d).forEach(v => { e[v] = Math.max(e[v] || 0, d[v]); }));
  const kali = D => { const x = {}; Object.keys(e).forEach(v => { const k = e[v] - (D[1][v] || 0); if (k) x[v] = k; }); return pfM(L / D[0], x); }, k1 = kali(D1), k2 = kali(D2), dn = D => pfS(pfM(D[0], D[1])), GS = pfS(pfM(L, e)), op = s > 0 ? '+' : '−';
  const M1 = pfMul(N1, k1), M2 = pfMul(N2, k2), J = pfAdd(M1, pfSc(M2, s)), tulis = (N, k, D) => (pfS(k) === '1' ? pfF(pfS(N), dn(D)) : pfF(`${pfN(N) > 1 ? pfB(N) : pfS(N)} × ${pfS(k)}`, `${dn(D)} × ${pfS(k)}`)), bc = (N, k) => (pfN(N) > 1 && pfS(k) !== '1' ? `${pfS(k)}${pfB(N)}` : pfN(N) > 1 && s < 0 && N === N2 ? pfB(N) : pfS(pfMul(N, k)));
  const E = dn(D1) === '1' ? `${pfS(N1)} ${op} ${pfF(pfS(N2), dn(D2))}` : dn(D2) === '1' ? `${pfF(pfS(N1), dn(D1))} ${op} ${pfS(N2)}` : `${pfF(pfS(N1), dn(D1))} ${op} ${pfF(pfS(N2), dn(D2))}`;
  if (!pfN(J)) return null;
  const A = pfPMs(pfPM(J, L, e)), w = [], push = t => { if (w[w.length - 1] !== t) w.push(t); };
  if (dn(D1) !== dn(D2)) { w.push(`GSTK bagi ${pfI(dn(D1))} dan ${pfI(dn(D2))} ialah ${pfI(GS)}.`); push(pfI(`= ${dn(D1) === '1' ? pfF(`${pfS(N1)} × ${GS}`, GS) : tulis(N1, k1, D1)} ${op} ${dn(D2) === '1' ? pfF(`${pfS(N2)} × ${GS}`, GS) : tulis(N2, k2, D2)}`)); }
  push(pfI(`= ${pfF(`${bc(N1, k1)} ${op} ${bc(N2, k2)}`, GS)}`));
  if (pfN(N2) > 1 || (pfN(N1) > 1 && pfS(k1) !== '1')) push(pfI(`= ${pfF(pfJn(pfTm(M1).concat(pfTm(pfSc(M2, s)))), GS)}`));
  push(pfI(`= ${pfF(pfSp(J), GS)}`)); push(pfI(`= ${A}`));
  return { E, A, w, J };
}
const pfTQ = (r, buat) => { let o; for (let i = 0; i < 80; i++) { const a = buat(); if (!a) continue; o = pfTambah(...a); if (o && o.A !== '1') break; } return pfQ(`Permudahkan ungkapan berikut.<br>${pfI(o.E)}`, pfI(o.A), o.w); };

/* =================== 2.3 · mudah =================== */
PF.samaP = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [v, w] = r.p(PFV2), s = r.p([1, -1]), z = () => r.p([1, -1]) * r.i(1, 7), d = r.i(3, 11);
  if (t === 0) return pfTQ(r, () => { const a = r.i(1, 8), b = r.i(1, 8); return a + s * b <= 0 ? null : [pfX(v, a), [d, {}], pfX(v, b), [d, {}], s]; });
  if (t === 1) return pfTQ(r, () => { const N1 = pfL(r.i(1, 4), v, z()), N2 = pfL(r.i(1, 4), v, z()), J = pfAdd(N1, pfSc(N2, s)); return pfN(J) < 1 || pfLead(J) < 0 ? null : [N1, [d, { [w]: 1 }], N2, [d, { [w]: 1 }], s]; });
  const [N1, N2, D] = pfFix(() => [pfL(r.i(2, 6), v, z(), w), pfL(r.i(1, 5), v, z(), w), pfL(r.i(1, 2), v, z(), w)], x => { const J = pfAdd(x[0], pfSc(x[1], s)); return pfN(J) === 2 && pfLead(J) > 0 && pfGcdA(pfCo(J)) === 1 && pfGcdA(pfCo(x[2])) === 1 && !pfEq(J, x[2]) && !pfEq(J, pfSc(x[2], -1)); }), J = pfAdd(N1, pfSc(N2, s)), op = s > 0 ? '+' : '−', d2 = pfS(D);
  return pfQ(`Permudahkan ungkapan berikut.<br>${pfI(`${pfF(pfS(N1), d2)} ${op} ${pfF(pfS(N2), d2)}`)}`, pfI(pfF(pfS(J), d2)), [pfI(`= ${pfF(`${pfS(N1)} ${op} ${s < 0 ? pfB(N2) : pfS(N2)}`, d2)}`), ...(s < 0 ? [pfI(`= ${pfF(pfJn(pfTm(N1).concat(pfTm(pfSc(N2, s)))), d2)}`)] : []), pfI(`= ${pfF(pfS(J), d2)}`)]);
};
PF.gandaan = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [v, w] = r.p(PFV2), s = r.p([1, -1]);
  if (t === 0) return pfTQ(r, () => { const d = r.i(2, 5), k = r.i(2, 4), a = r.i(1, 9), b = r.i(1, 5); return pfGcd(a, d * k) > 1 || pfGcd(b, d) > 1 || a + s * b * k <= 0 ? null : [pfK(a), [d * k, { [v]: 1 }], pfK(b), [d, { [v]: 1 }], s]; });
  if (t === 1) return pfTQ(r, () => [pfK(r.i(1, 9)), [1, { [v]: 1, [w]: 1 }], pfX(v, r.i(1, 5)), [1, { [w]: 1 }], s]);
  return pfTQ(r, () => { const a = r.i(1, 6), b = r.i(2, 7); return r.i(0, 1) ? [pfX(v, a), [1, {}], pfK(b), [1, { [v]: 1 }], s] : [pfK(b), [r.i(2, 5), {}], pfX(w, a), [1, {}], s]; });
};
PF.takSepunya = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [v, w] = r.p(PFV2), s = r.p([1, -1]), [a, b] = r.p([[3, 4], [2, 5], [3, 5], [2, 3], [4, 5], [2, 7], [3, 7], [5, 6]]), dua = r.i(0, 1) ? [a, b] : [b, a];
  if (t === 0) return pfTQ(r, () => { const p = r.i(1, 7), q = r.i(1, 7); return pfGcd(p, dua[0]) > 1 || pfGcd(q, dua[1]) > 1 || p * dua[1] + s * q * dua[0] <= 0 ? null : [pfX(v, p), [dua[0], {}], pfX(v, q), [dua[1], {}], s]; });
  if (t === 1) return pfTQ(r, () => { const p = r.i(1, 5), q = r.i(1, 5); return pfGcd(p, dua[0]) > 1 || pfGcd(q, dua[1]) > 1 ? null : [pfX(v, p), [dua[0], {}], pfX(w, q), [dua[1], {}], s]; });
  return pfTQ(r, () => { const p = r.i(1, 5), q = r.i(1, 5); return pfGcd(p, dua[0]) > 1 || pfGcd(q, dua[1]) > 1 ? null : [pfK(p), [dua[0], { [v]: 1 }], pfK(q), [dua[1], { [w]: 1 }], s]; });
};
// soalan pecahan berfaktor: senarai pecahan [N, D] (bentuk kembangan), op '×' / '÷'
const pfTp = g => { const b = g.f.filter(p => !pfMon(p)).length; return g.x || b < 1 ? (b ? pfGs(g) : pfS(pfGx(g))) : pfS(pfGx(g)); };   // g.x: papar terus dalam bentuk berfaktor
const pfFp = (N, D) => pfF(pfTp(N), pfTp(D)), pfFf = (N, D) => pfF(pfGs(N), pfGs(D));
function pfDB(fs, op, q) {
  const E = fs.map(f => pfFp(...f)).join(` ${op} `), S = op === '÷' ? [fs[0], [fs[1][1], fs[1][0]]] : fs, N = pfGm(...S.map(f => f[0])), D = pfGm(...S.map(f => f[1])), [n, d] = pfCut(N, D), A = pfFs(n, d), w = [];
  const push = t => { if (w[w.length - 1] !== t && t !== pfI(`= ${E}`)) w.push(t); };
  if (op === '÷') push(pfI(`= ${S.map(f => pfFp(...f)).join(' × ')}`));
  push(pfI(`= ${S.map(f => pfFf(...f)).join(' × ')}`)); if (fs.length > 1) push(pfI(`= ${pfFf(N, D)}`)); push(pfI(`= ${A}`));
  return pfQ(`${q || 'Permudahkan ungkapan berikut.'}<br>${pfI(E)}`, pfI(A), w);
}
const pfv = v => pfX(v), pfXg = (c, ...f) => Object.assign(pfG(c, ...f), { x: 1 });
PF.permF = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2, 3]), [v, w] = r.p(PFV2), b = r.p([1, -1]) * r.i(1, 7), k = r.i(2, 6);
  if (t === 0) return pfDB([[pfG(1, pfv(v), pfL(1, v, b)), pfG(1, pfv(v), pfv(w))]], '×');
  if (t === 1) { const [m, a, c, d] = r.p([[3, 2, 5, 12], [2, 3, 1, 8], [4, 1, 3, 6], [5, 2, -3, 20], [3, 4, -1, 15], [6, 1, 2, 9]]); return pfDB([[pfG(m, pfL(a, v, c)), pfG(d)]], '×'); }
  if (t === 2) { const c = r.i(0, 1), z = r.i(0, 1) ? w : '', q = z ? 1 : r.i(1, 9); return pfDB([[pfG(1, pfL(1, v, c ? q : -q, z)), pfG(1, pfL(1, v, q, z), pfL(1, v, -q, z))]], '×'); }
  return pfDB([[pfG(k, pfL(1, v, b)), pfG(r.p([1, 2, 3]) * k, pfv(v), pfL(1, v, b))]], '×');
};
PF.darabM = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [v, w] = r.p(PFV2), a = r.i(1, 6), b = r.i(1, 6), c = r.i(1, 9), d = r.i(2, 7);
  if (t === 0) { const E = `${pfF(a, `${v} − ${c}`)} × ${pfF(b, `${v} + ${c}`)}`, A = pfF(a * b, `(${v} − ${c})(${v} + ${c})`); return pfQ(`Permudahkan ungkapan berikut.<br>${pfI(E)}`, pfI(A), ['Darabkan pengangka dengan pengangka dan penyebut dengan penyebut.', pfI(`= ${A}`), `Penyebutnya boleh juga ditulis sebagai ${pfI(`${v}² − ${c * c}`)}.`]); }
  if (t === 1) return pfDB([[pfG(a, pfv(v)), pfG(d, pfv(w))], [pfG(b * d, pfv(w), pfv(w)), pfG(c + 1, pfv(v))]], '×');
  return pfDB([[pfG(1, pfv(v)), pfG(1, pfL(1, v, c))], [pfXg(d, pfL(1, v, c)), pfG(1, pfv(v), pfv(v))]], '×');
};
PF.bahagiM = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [v, w] = r.p(PFV2), c = r.i(1, 9), d = r.i(2, 5), a = r.i(2, 7), b = r.i(2, 9);
  if (t === 0) return pfDB([[pfG(a, pfv(v)), pfG(b, pfv(w))], [pfG(r.i(2, 6), pfv(v), pfv(v)), pfG(d, pfv(w))]], '÷');
  if (t === 1) return pfDB([[pfG(a), pfG(1, pfL(1, v, -c))], [pfG(b, pfv(w)), pfG(d, pfL(1, v, -c))]], '÷');
  return pfDB([[pfG(a, pfv(v)), pfG(1, pfL(1, v, 1, w))], [pfG(b), pfG(d, pfL(1, v, 1, w))]], '÷');
};

/* =================== 2.3 · sederhana =================== */
PF.ungkapF = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), v = r.p(PFV1);
  if (t === 0) { const [k, p, q] = pfFix(() => [r.i(2, 5), r.p([1, -1]) * r.i(1, 6), r.p([1, -1]) * r.i(1, 6)], x => x[1] + x[2] !== 0 && x[1] !== x[2]), H = pfSc(pfMul(pfL(1, v, p), pfL(1, v, q)), k), B = pfSc(pfAdd(pfX(v, p + q), pfK(p * q)), 1), g = pfGcdA(pfCo(B)), s = pfLead(B) < 0 ? -1 : 1, C = pfSc(B, s / g), m = k * g; return pfQ(`Kembangkan ungkapan berikut dan faktorkan jawapan anda.<br>${pfI(`${pfS(pfX(v, k, 2))} ${s < 0 ? '−' : '+'} ${m}${pfB(C)}`)}`, pfI(`${k}${pfB(pfL(1, v, p))}${pfB(pfL(1, v, q))}`), [pfI(`= ${pfS(H)}`), pfI(`= ${k}${pfB(pfSc(H, 1 / k))}`), pfI(`= ${k}${pfB(pfL(1, v, p))}${pfB(pfL(1, v, q))}`)]); }
  if (t === 1) { const [p, q, s, u] = r.p([[2, -5, 2, 1], [2, 1, 2, -7], [3, -1, 1, 2], [2, 3, 1, -4], [3, 2, 1, -3], [5, -2, 1, 1], [2, -1, 3, 2]]), H = pfMul(pfL(p, v, q), pfL(s, v, u)), G = pfAdd(pfX(v, p * s, 2), pfX(v, p * u + q * s)), g = pfGcdA(pfCo(G)), B = pfSc(G, 1 / g), k = pfX(v, g), I = {}; Object.keys(B).forEach(x => { const e = pfExp(x); e[v]--; I[pfKey(e)] = B[x]; }); return pfQ(`Kembangkan ungkapan berikut dan faktorkan jawapan anda.<br>${pfI(`${pfS(k)}${pfB(I)} ${q * u < 0 ? '−' : '+'} ${Math.abs(q * u)}`)}`, pfI(pfDuaK(pfL(p, v, q), pfL(s, v, u))), [pfI(`= ${pfS(H)}`), pfI(`= ${pfDuaK(pfL(p, v, q), pfL(s, v, u))}`)]); }
  const [c, q, m] = r.p([[2, -1, 9], [2, 1, 5], [3, -2, 4], [2, 3, 7], [3, 1, 8]]), D = pfL(c, v, q), K = pfFix(() => pfL(r.i(1, 4), v, r.p([1, -1]) * r.i(1, 6)), () => true), k = r.i(2, 5), H = pfAdd(pfMul(D, D), pfSc(K, k)); return pfQ(`Permudahkan ungkapan berikut.<br>${pfI(`${pfB(D)}² + ${k}${pfB(K)}`)}`, pfP(H), [pfI(`= ${pfS(pfMul(D, D))} ${pfJn([pfK(1)].concat(pfTm(pfSc(K, k)))).replace(/^1 /, '')}`), pfI(`= ${pfS(H)}`)]);
};
PF.fstbP = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [v, w] = r.p(PFV2), s = r.p([1, -1]), [a, b] = r.p([[4, 6], [6, 9], [8, 12], [6, 10], [9, 12], [10, 15], [4, 10], [6, 8]]);
  const kp = (x, d) => pfGcd(x, d) === 1;
  if (t === 0) return pfTQ(r, () => { const p = r.i(1, 7), q = r.i(1, 7); return !kp(p, a) || !kp(q, b) || p * b + s * q * a <= 0 ? null : [pfK(p), [a, { [v]: 1 }], pfK(q), [b, { [v]: 1 }], s]; });
  if (t === 1) return pfTQ(r, () => { const p = r.i(1, 7), q = r.i(1, 7); return !kp(p, a) || !kp(q, b) ? null : [pfX(v, p), [a, {}], pfX(w, q), [b, {}], s]; });
  return pfTQ(r, () => { const p = r.i(1, 5), q = r.i(1, 5); return [pfK(p), [1, { [v]: 2, [w]: 1 }], pfK(q), [r.p([2, 3, 4, 5]), { [v]: 1, [w]: 1 }], s]; });
};
PF.binP = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [v, w] = r.p(PFV2), s = r.p([1, -1]), z = () => r.p([1, -1]) * r.i(1, 6);
  if (t === 0) return pfTQ(r, () => { const [a, b] = r.p([[3, 4], [2, 3], [4, 6], [2, 5], [3, 6], [4, 5]]), J = pfAdd(pfSc(pfL(1, v, 1), b), pfSc(pfL(1, v, 1), s * a)); return pfN(J) < 1 || pfLead(J) < 0 ? null : [pfL(r.i(1, 3), v, z()), [a, {}], pfL(1, v, z()), [b, {}], s]; });
  if (t === 1) return pfTQ(r, () => { const k = r.i(2, 3), a = r.i(1, 3); return [pfL(1, v, r.i(1, 7)), [k * 2, { [w]: 1 }], pfL(a, v, -1 * r.i(1, 5)), [2, { [w]: 1 }], s]; });
  const D = pfL(1, v, 1, w), k = r.i(2, 5), a = r.i(1, 6), b = pfFix(() => r.i(1, 9), x => a * k + s * x > 0 && pfGcd(x, k) === 1), n = a * k + s * b, [N, M] = pfCut(pfG(n), pfG(k, D)), op = s > 0 ? '+' : '−', ds = pfS(D), dk = `${k}${pfB(D)}`;
  return pfQ(`Permudahkan ungkapan berikut.<br>${pfI(`${pfF(a, ds)} ${op} ${pfF(b, dk)}`)}`, pfI(pfFs(N, M)), [`GSTK bagi ${pfI(ds)} dan ${pfI(dk)} ialah ${pfI(dk)}.`, pfI(`= ${pfF(`${a} × ${k}`, dk)} ${op} ${pfF(b, dk)}`), pfI(`= ${pfF(`${a * k} ${op} ${b}`, dk)}`), pfI(`= ${pfFs(N, M)}`)]);
};
PF.permFF = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), v = r.p(PFV1), b = r.i(1, 7), k = r.i(2, 5);
  if (t === 0) { const s = r.p([1, -1]); return pfDB([[pfG(1, pfL(1, v, b), pfL(1, v, -b)), pfG(k, pfL(1, v, s * b))]], '×'); }
  if (t === 1) { const a = r.i(2, 5), c = pfFix(() => r.i(1, 5), x => pfGcd(a, x) === 1), s = r.p([1, -1]); return pfDB([[pfG(1, pfL(a, v, s * c)), pfG(1, pfL(a, v, c), pfL(a, v, -c))]], '×'); }
  const [p, q] = pfFix(() => [r.p([1, -1]) * r.i(1, 6), r.p([1, -1]) * r.i(1, 6)], x => Math.abs(x[0]) !== Math.abs(x[1])); return pfDB([[pfG(1, pfL(1, v, p), pfL(1, v, q)), pfG(1, pfL(1, v, p), pfL(1, v, -p))]], '×');
};
PF.darabF = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [v, w] = r.p(PFV2), a = r.i(1, 5), b = pfFix(() => r.i(1, 6), x => x !== a), k = r.i(2, 6), m = r.i(2, 4);
  if (t === 0) return pfDB([[pfG(1, pfv(v)), pfG(1, pfL(1, v, a))], [pfG(1, pfL(1, v, a), pfL(1, v, b)), pfG(k, pfv(v), pfv(v))]], '×');
  if (t === 1) return pfDB([[pfG(m, pfv(v), pfv(v)), pfG(1, pfv(w), pfL(1, v, -1, w))], [pfG(k, pfL(1, v, -1, w)), pfG(m, pfv(v), pfL(1, v, m + 1))]], '×');
  return pfDB([[pfG(1, pfL(1, v, a), pfL(1, v, -a)), pfG(k, pfv(v), pfv(w))], [pfG(m, pfv(w), pfv(w)), pfG(1, pfL(1, v, a))]], '×');
};
PF.bahagiF = (r, i) => {
  const t = pfPilih(r, i, [0, 1, 2]), [v, w] = r.p(PFV2), a = r.i(1, 7), k = r.i(2, 5), m = r.i(2, 6);
  if (t === 0) return pfDB([[pfG(m, pfv(w), pfv(w)), pfG(1, pfv(v), pfL(1, v, 1, w))], [pfG(m * k, pfv(v), pfv(w)), pfG(1, pfL(1, v, 1, w))]], '÷');
  if (t === 1) return pfDB([[pfG(1, pfL(1, v, -a)), pfG(k, pfv(w))], [pfG(1, pfL(1, v, a), pfL(1, v, -a)), pfG(m, pfv(w), pfv(w))]], '÷');
  return pfDB([[pfG(k), pfG(1, pfL(1, v, -a))], [pfG(m, pfv(v)), pfG(3, pfL(1, v, -a))]], '÷');
};
PF.silapP = (r, i) => {
  const N = r.p(PFNAMA), v = r.p(['x', 'y', 'm']), [E, w, A, sb, wk] = pfPilih(r, i, [
    () => { const a = r.i(1, 5), b = r.i(1, 5), [p, q] = r.p([[2, 3], [3, 4], [2, 5]]), o = pfTambah(pfK(a), [p, { [v]: 1 }], pfK(b), [q, { [v]: 1 }], 1); return [o.E, pfF(a + b, pfS(pfX(v, p + q))), o.A, 'Penyebut tidak boleh ditambah. Samakan penyebut dahulu.', o.w]; },
    () => { const k = r.i(3, 9), a = r.i(2, 5), b = r.i(1, 6), c = r.i(1, a - 1), d = r.i(1, 6), N1 = pfL(a, v, b), N2 = pfL(c, v, -d), o = pfTambah(N1, [k, {}], N2, [k, {}], -1); return [o.E, pfF(pfS(pfL(a - c, v, b - d)), k), o.A, `Tanda tolak mesti didarabkan dengan kedua-dua sebutan dalam ${pfPB(N2)}, maka −(−${d}) = +${d}.`, o.w]; },
    () => { const b = r.i(2, 9); return [pfF(`${v} + ${b}`, v), `1 + ${b}`, `1 + ${pfF(b, v)}`, `${pfI(v)} bukan faktor bagi ${pfI(`${v} + ${b}`)}, maka ${pfI(v)} tidak boleh dimansuhkan daripada satu sebutan sahaja.`, [pfI(`${pfF(`${v} + ${b}`, v)} = ${pfF(v, v)} + ${pfF(b, v)}`), pfI(`= 1 + ${pfF(b, v)}`)]]; }])();
  if (w === A) return PF.silapP(r, i);
  return pfQ(`${N} mempermudahkan ${pfI(E)} dan mendapat ${pfI(w)}.<br>Adakah jawapan ${N} betul? Berikan sebab untuk jawapan anda.`, `Tidak betul. ${sb}<br>${pfI(`${E} = ${A}`)}`, wk);
};

/* =================== 2.3 · sukar =================== */
PF.gabung = (r, i) => {
  const S = 'Selesaikan gabungan operasi berikut.', t = pfPilih(r, i, [0, 1, 2, 3, 4]), [v, w] = r.p(PFV2), s1 = pfL(1, v, 1, w), s2 = pfL(1, v, -1, w), k = r.i(2, 5);
  if (t === 0) return pfDB([[pfG(1, pfv(v), pfL(1, v, k)), pfG(1, s1, s2)], [pfG(1, pfv(w), s2), pfG(1, s1)]], '×', S);
  if (t === 1) { const a = r.i(2, 4), b = pfFix(() => r.i(1, 5), x => pfGcd(a, x) === 1); return pfDB([[pfG(1, pfL(a, v, b), pfL(a, v, -b)), pfG(1, pfL(1, v, 1), pfL(1, v, -1))], [pfG(1, pfv(w), pfL(1, v, 1)), pfG(2, pfL(a, v, -b))]], '×', S); }
  if (t === 2) return pfDB([[pfG(1, pfv('p'), pfL(1, 'q', -1, 'r')), pfG(1, pfL(1, 'r', k), pfL(1, 'r', -k))], [pfG(1, pfL(1, 'q', 1, 'r'), pfL(1, 'q', -1, 'r')), pfG(1, pfv('r'), pfL(1, 'r', k))]], '÷', S);
  if (t === 3) { const a = r.i(2, 4), b = pfFix(() => r.i(1, 3), x => pfGcd(a, x) === 1), D = pfL(a, 't', b); return pfDB([[pfG(1, pfv('t'), pfL(1, 's', 1, 'u')), pfG(1, D, pfL(a, 't', -b))], [pfG(1, pfL(1, 's', 1, 'u'), pfL(1, 's', -1, 'u')), pfG(1, D, D)]], '÷', S); }
  const [p, q, m, n] = r.p([[2, 5, 3, 1], [3, 4, 2, 5], [5, 2, 4, 3], [3, 7, 5, 2]]), c = r.i(2, 6), B = pfL(p * m, v, q * m, w), H = pfAdd(pfSc(pfL(p, v, q, w), n), pfX(v, c)), E = `${pfF(n, pfS(pfX(w, m)))}${pfB(B)} + ${pfF(pfS(pfX(v, c)), w)}`;
  return pfQ(`${S}<br>${pfI(E)}`, pfI(pfF(pfS(H), w)), [pfI(`= ${pfF(n, pfS(pfX(w, m)))} × ${m}${pfB(pfL(p, v, q, w))} + ${pfF(pfS(pfX(v, c)), w)}`), pfI(`= ${pfF(pfS(pfSc(pfL(p, v, q, w), n)), w)} + ${pfF(pfS(pfX(v, c)), w)}`), pfI(`= ${pfF(pfS(H), w)}`)]);
};
PF.k23b = pfKes([
  r => { const [a, b, j] = r.p([[6, 4, 2], [5, 2, 3], [3, 8, 6], [7, 6, 3]]), N = r.p(['Swee Lee', 'Balqis', 'Praveen']), T = pfL(4 * b, 'x', 4 * a), S = pfL(j * b, 'x', j * a), ms = pfPM(pfL(b, 'x', a), 2, {}); return [pfJ(`${N} mengambil masa 4 jam untuk mengemas ${pfPB(T)} buah buku di perpustakaan sekolah. Dia bekerja pada kadar yang sama.`, `Ungkapkan bilangan buku yang dapat dikemas oleh ${N} dalam masa 30 minit.`, `Berapa lamakah masa yang diambil oleh ${N} untuk mengemas ${pfPB(S)} buah buku?`), pfA(pfI(pfPMs(ms)), `${j} jam`), [`Bilangan buku dalam 1 jam = ${pfI(pfF(pfS(T), 4))} = ${pfI(pfF(`4${pfB(pfL(b, 'x', a))}`, 4))} = ${pfP(pfL(b, 'x', a))}`, `30 minit = ${fr(1, 2)} jam, maka bilangan buku = ${pfI(pfF(pfS(pfL(b, 'x', a)), 2))}${pfPMs(ms) === pfF(pfS(pfL(b, 'x', a)), 2) ? '' : ` = ${pfI(pfPMs(ms))}`}`, `Masa = ${pfI(pfF(pfS(S), pfS(pfL(b, 'x', a))))} = ${pfI(pfF(`${j}${pfB(pfL(b, 'x', a))}`, pfS(pfL(b, 'x', a))))} = ${j} jam`]]; },
  r => { const [d1, a, d2, b] = r.p([[12, 3, 10, 5], [18, 2, 6, 3], [15, 4, 9, 2], [20, 3, 8, 4]]), o = pfTambah(pfK(d1), [a, { x: 1 }], pfK(d2), [b, { x: 1 }], 1), N = r.p(['Amir', 'Wei Kang', 'Suresh']); return [pfJ(`${N} berbasikal sejauh ${d1} km dengan laju ${pfI(`${a}x`)} km/j. Kemudian, dia berjalan kaki sejauh ${d2} km dengan laju ${pfI(`${b}x`)} km/j.<br>Ungkapkan jumlah masa, dalam jam, yang diambil oleh ${N} sebagai satu pecahan dalam bentuk termudah.`), `${pfI(o.A)} jam`, [`Masa = ${fr('Jarak', 'Laju')}`, `Jumlah masa = ${pfI(o.E)}`].concat(o.w)]; },
  r => { const [a, k] = r.p([[3, 5], [4, 6], [5, 4], [6, 8]]), P = pfMul(pfL(1, 'x', a), pfL(1, 'x', -a)); return [pfJ(`Seramai ${pfI(`(x + ${a})`)} orang murid menyertai lawatan ke Taman Negara. Kos sewa bas ialah RM${pfPB(P)} dan kos makanan ialah RM${pfPB(pfL(k, 'x', k * a))}. Semua kos dikongsi sama rata.`, 'Ungkapkan bayaran bagi setiap murid dalam bentuk termudah.', `Hitung bayaran bagi setiap murid jika seramai 30 orang murid menyertai lawatan itu.`), pfA(`RM${pfPB(pfL(1, 'x', k - a))}`, `RM${30 - a + k - a}`), [`Bayaran setiap murid (RM) = ${pfI(`${pfF(pfS(P), `x + ${a}`)} + ${pfF(pfS(pfL(k, 'x', k * a)), `x + ${a}`)}`)}`, pfI(`= ${pfF(`(x + ${a})(x − ${a})`, `x + ${a}`)} + ${pfF(`${k}(x + ${a})`, `x + ${a}`)}`), pfI(`= x − ${a} + ${k} = ${pfS(pfL(1, 'x', k - a))}`), `${pfI(`x + ${a}`)} = 30, maka ${pfI('x')} = ${30 - a}. Bayaran = RM${30 - a + k - a}`]]; },
  r => { const [p, q, a, b] = r.p([[2, 3, 1, -1], [3, 4, 2, 1], [2, 5, 3, -2], [4, 6, 1, 5]]), o = pfTambah(pfL(1, 'x', a), [p, {}], pfL(1, 'x', b), [q, {}], 1), J = pfPM(pfSc(o.J, 2), pfLcm(p, q), {}); return [pfJ(`Sebidang kebun berbentuk segi empat tepat mempunyai panjang ${pfI(pfF(pfS(pfL(1, 'x', a)), p))} km dan lebar ${pfI(pfF(pfS(pfL(1, 'x', b)), q))} km.<br>Ungkapkan perimeter kebun itu sebagai satu pecahan dalam bentuk termudah.`), `${pfI(pfPMs(J))} km`, [`Panjang + lebar = ${pfI(o.E)}`].concat(o.w, [`Perimeter = 2 × ${pfI(o.A)} = ${pfI(pfPMs(J))}`])]; },
  r => { const [a, b, x] = r.p([[2, 3, 5], [3, 6, 4], [4, 12, 2], [5, 20, 2]]), o = pfTambah(pfK(1), [a, { x: 1 }], pfK(1), [b, { x: 1 }], 1), L = pfLcm(a, b), j = L / a + L / b, g = pfGcd(j, L), m = pfPMs(pfPM(pfX('x', L), j, {})), t = L * x / j; return [pfJ(`Paip <i>P</i> boleh memenuhkan sebuah tangki dalam masa ${pfI(`${a}x`)} jam. Paip <i>Q</i> pula boleh memenuhkan tangki yang sama dalam masa ${pfI(`${b}x`)} jam. Kedua-dua paip dibuka serentak.`, 'Berapakah pecahan daripada tangki itu yang dipenuhi air dalam masa 1 jam?', `Berapa jamkah masa yang diperlukan untuk memenuhkan tangki itu apabila ${pfI('x')} = ${x}?`), pfA(pfI(o.A), `${t} jam`), [`Dalam 1 jam, paip <i>P</i> memenuhkan ${pfI(pfF(1, `${a}x`))} tangki dan paip <i>Q</i> memenuhkan ${pfI(pfF(1, `${b}x`))} tangki.`].concat(o.w, [`Masa untuk memenuhkan tangki = 1 ÷ ${pfI(o.A)} = ${pfI(m)} jam`, `Apabila ${pfI('x')} = ${x}, masa = ${t} jam`])]; }
]);
PF.k23c = pfKes([
  r => { const a = r.i(2, 7), k = r.i(2, 5); return [pfJ(`Diberi <i>P</i> × ${pfI(pfF(`x² − ${a * a}`, `${k}x`))} = ${pfI(pfF(`x + ${a}`, 'x'))}.<br>Cari ungkapan <i>P</i> dalam bentuk termudah.`), `<i>P</i> = ${pfI(pfF(k, `x − ${a}`))}`, [`<i>P</i> = ${pfI(`${pfF(`x + ${a}`, 'x')} ÷ ${pfF(`x² − ${a * a}`, `${k}x`)}`)}`, pfI(`= ${pfF(`x + ${a}`, 'x')} × ${pfF(`${k}x`, `(x + ${a})(x − ${a})`)}`), pfI(`= ${pfF(k, `x − ${a}`)}`)]]; },
  r => { const [a, b] = r.p([[4, 6], [3, 6], [5, 20], [2, 8]]), s = a + b, p = a * b, g = pfGcd(s, p); return [pfJ(`Dua nombor ialah ${pfI('a')} dan ${pfI('b')}. Hasil tambah dua nombor itu ialah ${s} dan hasil darabnya ialah ${p}.`, `Ungkapkan ${pfI(`${pfF(1, 'a')} + ${pfF(1, 'b')}`)} sebagai satu pecahan.`, `Seterusnya, cari nilai ${pfI(`${pfF(1, 'a')} + ${pfF(1, 'b')}`)} tanpa mencari nilai ${pfI('a')} dan ${pfI('b')}.`), pfA(pfI(pfF('a + b', 'ab')), fr(s / g, p / g)), [pfI(`${pfF(1, 'a')} + ${pfF(1, 'b')} = ${pfF('b', 'ab')} + ${pfF('a', 'ab')} = ${pfF('a + b', 'ab')}`), `Gantikan ${pfI('a + b')} = ${s} dan ${pfI('ab')} = ${p}.`, `${fr(s, p)}${g > 1 ? ` = ${fr(s / g, p / g)}` : ''}`]]; },
  r => { const [a, x] = r.p([[3, 103], [5, 95], [2, 98], [4, 96]]), P = pfMul(pfL(1, 'x', a), pfL(1, 'x', a)); return [pfJ('Jawab soalan yang berikut tanpa menggunakan kalkulator.', `Permudahkan ${pfI(pfF(pfS(P), `x² − ${a * a}`))}.`, `Seterusnya, cari nilai ungkapan itu apabila ${pfI('x')} = ${x}.`), pfA(pfI(pfF(`x + ${a}`, `x − ${a}`)), (() => { const g = pfGcd(x + a, x - a); return fr((x + a) / g, (x - a) / g); })()), [pfI(`= ${pfF(`(x + ${a})(x + ${a})`, `(x + ${a})(x − ${a})`)}`), pfI(`= ${pfF(`x + ${a}`, `x − ${a}`)}`), `${fr(`${x} + ${a}`, `${x} − ${a}`)} = ${fr(x + a, x - a)}`]]; },
  r => { const [p, q, k] = r.p([[2, 3, 4], [1, 5, 3], [4, 3, 6], [2, 6, 5]]), A = pfL(1, 'x', p), B = pfL(1, 'x', q), J = pfMul(A, B); return [pfJ(`Luas sebuah segi empat tepat ialah ${pfI(pfF(pfS(J), pfS(pfX('x', k))))} cm² dan panjangnya ialah ${pfI(pfF(pfS(A), 'x'))} cm.<br>Cari lebar, dalam cm, segi empat tepat itu dalam bentuk termudah.`), `${pfI(pfF(pfS(B), k))} cm`, [`Lebar = luas ÷ panjang = ${pfI(`${pfF(pfS(J), pfS(pfX('x', k)))} ÷ ${pfF(pfS(A), 'x')}`)}`, pfI(`= ${pfF(`${pfB(A)}${pfB(B)}`, pfS(pfX('x', k)))} × ${pfF('x', pfS(A))}`), pfI(`= ${pfF(pfS(B), k)}`)]]; }
]);

/* =================== GEN / WG / WSPLAN =================== */
const pfGen = (...k) => k.map(n => () => PF[n](pfRG));
const GEN = {
  '2.1': { m: pfGen('jubin', 'satu', 'satuPecahan', 'dua', 'kuasa2', 'lengkapK'), s: pfGen('duaP', 'permudah', 'luas', 'lorekK', 'silapK', 'pemalar', 'cerita21'), k: pfGen('k21a', 'k21b', 'k21c') },
  '2.2': { m: pfGen('faktorS', 'fsepunya', 'fstbF', 'beza', 'tri1', 'songsang'), s: pfGen('bezaL', 'tri2', 'triNeg', 'triFSTB', 'kumpul', 'silang', 'silapF', 'cerita22'), k: pfGen('k22a', 'k22b', 'k22c') },
  '2.3': { m: pfGen('samaP', 'gandaan', 'takSepunya', 'permF', 'darabM', 'bahagiM'), s: pfGen('ungkapF', 'fstbP', 'binP', 'permFF', 'darabF', 'bahagiF', 'silapP'), k: pfGen('gabung', 'k23b', 'k23c') }
};
const WG = {};
Object.keys(PF).forEach(n => { WG[n] = i => PF[n](pfRW, i); });
const WSPLAN = {
  '2.1': [['m', 'jubin', 4], ['m', 'satu', 8], ['m', 'satuPecahan', 2], ['m', 'dua', 6], ['m', 'kuasa2', 6], ['m', 'lengkapK', 2], ['s', 'duaP', 4], ['s', 'permudah', 5], ['s', 'luas', 4], ['s', 'lorekK', 1], ['s', 'silapK', 2], ['s', 'pemalar', 2], ['s', 'cerita21', 2], ['k', 'k21a', 4], ['k', 'k21b', 5], ['k', 'k21c', 3]],
  '2.2': [['m', 'faktorS', 3], ['m', 'fsepunya', 4], ['m', 'fstbF', 7], ['m', 'beza', 6], ['m', 'tri1', 8], ['m', 'songsang', 2], ['s', 'bezaL', 4], ['s', 'tri2', 4], ['s', 'triNeg', 2], ['s', 'triFSTB', 2], ['s', 'kumpul', 5], ['s', 'silang', 2], ['s', 'silapF', 2], ['s', 'cerita22', 3], ['k', 'k22a', 4], ['k', 'k22b', 4], ['k', 'k22c', 3]],
  '2.3': [['m', 'samaP', 6], ['m', 'gandaan', 4], ['m', 'takSepunya', 5], ['m', 'permF', 5], ['m', 'darabM', 4], ['m', 'bahagiM', 4], ['s', 'ungkapF', 3], ['s', 'fstbP', 4], ['s', 'binP', 3], ['s', 'permFF', 3], ['s', 'darabF', 3], ['s', 'bahagiF', 3], ['s', 'silapP', 3], ['k', 'gabung', 5], ['k', 'k23b', 5], ['k', 'k23c', 4]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// pilihan salah = kesilapan lazim; pilihan yang setara dengan jawapan mesti ditapis oleh pemanggil
function pfMcq(q, ans, salahP, lebih) {
  const A = pfI(ans), seen = new Set([A]), w = [];
  for (const c of salahP) { if (c == null) continue; const s = pfI(c); if (seen.has(s)) continue; seen.add(s); w.push(s); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const s = pfI(lebih(k)); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]); return { type: 'mcq', q, fig: '', opts, c: opts.indexOf(A) };
}
const pfMcqP = (E, H, salahP) => pfMcq(`Kembangkan ${pfI(E)}.`, pfS(H), salahP.filter(p => !pfEq(p, H)).map(pfS), k => pfS(pfAdd(H, pfK(k % 2 ? k : -k))));
const pfMcqF = (E, H, A, salahP) => pfMcq(`Faktorkan ${pfI(E)}.`, pfDuaK(...A), salahP.filter(x => !pfEq(pfMul(...x), H)).map(x => pfDuaK(...x)), k => pfDuaK(A[0], pfAdd(A[1], pfK(k))));
const CQGEN = {
  kembangan: L => {
    if (L === 0) { const v = pick(['x', 'y', 'm']), kc = pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), k = ri(0, 1) ? pfK(kc) : pfX(v, kc), B = pfL(ri(1, 4), v, nz(-8, 8)), [a, b] = pfTm(B); return pfMcqP(`${pfS(k)}${pfB(B)}`, pfMul(k, B), [pfAdd(pfMul(k, a), b), pfSub(pfMul(k, a), pfMul(k, b)), pfSc(pfMul(k, B), -1)]); }
    if (L === 1) { const [a, b] = pfFix(() => [nz(-8, 8), nz(-8, 8)], x => x[0] + x[1] !== 0 && x[0] !== x[1]), H = pfMul(pfL(1, 'x', a), pfL(1, 'x', b)); return pfMcqP(`${pfB(pfL(1, 'x', a))}${pfB(pfL(1, 'x', b))}`, H, [pfAdd(pfX('x', 1, 2), pfK(a * b)), pfAdd(pfX('x', 1, 2), pfX('x', -(a + b)), pfK(a * b)), pfAdd(pfX('x', 1, 2), pfX('x', a + b), pfK(-a * b))]); }
    const a = ri(2, 5), b = nz(-7, 7), A = pfL(a, 'x', b); return pfMcqP(`${pfB(A)}²`, pfMul(A, A), [pfAdd(pfX('x', a * a, 2), pfK(b * b)), pfAdd(pfX('x', a * a, 2), pfX('x', a * b), pfK(b * b)), pfAdd(pfX('x', a, 2), pfX('x', 2 * a * b), pfK(b * b))]);
  },
  faktor: L => {
    if (L === 0) { const v = pick(['x', 'y', 'm']), k = ri(2, 6), B = pfFix(() => pfL(ri(1, 5), v, nz(-7, 7)), p => pfGcdA(pfCo(p)) === 1), g = ri(0, 1) ? pfK(k) : pfX(v, k), H = pfMul(g, B), [a, b] = pfTm(B), S = [[g, pfAdd(a, pfMul(g, b))], [g, pfAdd(a, pfSc(b, -1))], [pfSc(g, 2), B]]; return pfMcq(`Faktorkan ${pfP(H)}.`, `${pfS(g)}${pfB(B)}`, S.filter(x => pfN(x[1]) > 1 && !pfEq(pfMul(...x), H)).map(x => `${pfS(x[0])}${pfB(x[1])}`), n => `${pfS(g)}${pfB(pfAdd(B, pfK(n * 7)))}`); }
    if (L === 1) { const p = ri(1, 5), q = pfFix(() => ri(2, 9), x => pfGcd(x, p) === 1), A = pfL(p, 'x', q), B = pfL(p, 'x', -q), H = pfMul(A, B); return pfMcqF(pfS(H), H, [A, B], [[B, B], [A, A], [pfL(p, 'x', q * q), pfL(p, 'x', -q * q)]]); }
    const [a, b, c, d] = pick([['a', 'd', 'b', 'c'], ['p', 's', 'q', 'r'], ['h', 'k', 'm', 'n']]), s = pick([1, -1]), t = pick([1, -1]), m = ri(2, 4), A = pfL(1, a, s * m, b), B = pfL(1, c, t, d), H = pfMul(A, B), T = [].concat(...pfTm(A).map(x => pfTm(B).map(y => pfMul(x, y)))); return pfMcqF(pfJn(T), H, [A, B], [[pfL(1, a, -s * m, b), B], [A, pfL(1, c, -t, d)], [pfL(1, a, s, b), pfL(1, c, t * m, d)]]);
  },
  trinomial: L => {
    if (L < 2) { const [p, q] = pfFix(() => L ? [ri(1, 9), -ri(1, 9)] : [ri(1, 7), ri(1, 7)], x => x[0] + x[1] !== 0 && x[0] !== x[1]), n = c => pfL(1, 'x', c), H = pfMul(n(p), n(q)), F = pfFakN(Math.abs(p * q)).map(f => [f, Math.sign(q) * Math.abs(p * q) / f]).filter(f => f[0] + f[1] !== p + q); return pfMcqF(pfS(H), H, [n(p), n(q)], [[n(-p), n(-q)], ...(F.length ? [pick(F)] : []).map(f => f.map(n)), [n(p), n(-q)], [n(p + q), n(p * q)]]); }
    const [p, q, s, t] = pfFix(() => pfTri(pfRG), x => x[0] !== x[2] || Math.abs(x[1]) !== Math.abs(x[3])), A = pfL(p, 'x', q), B = pfL(s, 'x', t), H = pfMul(A, B); return pfMcqF(pfS(H), H, [A, B], [[pfL(p, 'x', t), pfL(s, 'x', q)], [pfL(p, 'x', -q), pfL(s, 'x', -t)], [pfL(p, 'x', -q), B], [A, pfL(s, 'x', -t)]]);
  },
  pecahan: L => {
    const v = pick(['x', 'y', 'm']);
    if (L === 0) { const k = ri(5, 12), [a, b] = pfFix(() => [ri(1, 6), ri(1, 6)], x => pfGcd(x[0] + x[1], k) === 1 && pfGcd(Math.abs(x[0] - x[1]) || k, k) === 1), s = a > b ? pick([1, -1]) : 1, x = c => pfS(pfX(v, c)), op = s > 0 ? '+' : '−'; return pfMcq(`Permudahkan ${pfI(`${pfF(x(a), k)} ${op} ${pfF(x(b), k)}`)}.`, pfF(x(a + s * b), k), [pfF(x(a + s * b), 2 * k), a - s * b > 0 ? pfF(x(a - s * b), k) : null, pfF(pfS(pfX(v, a * b, 2)), k)], n => pfF(x(a + s * b + n), k)); }
    if (L === 1) { const [p, q] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), [a, b] = pfFix(() => [ri(1, 5), ri(1, 5)], x => pfGcd(x[0] * q + x[1] * p, p * q) === 1), J = a * q + b * p, d = pfS(pfX(v, p * q)); return pfMcq(`Permudahkan ${pfI(`${pfF(a, pfS(pfX(v, p)))} + ${pfF(b, pfS(pfX(v, q)))}`)}.`, pfF(J, d), [pfF(a + b, pfS(pfX(v, p + q))), pfF(a + b, d), pfF(J, pfS(pfX(v, p * q, 2)))], n => pfF(J + n, d)); }
    const b = ri(2, 9), k = ri(2, 6), s = pick([1, -1]), D = pfL(k, v, s * k * b), A = pfF(pfS(pfL(1, v, -s * b)), k); return pfMcq(`Permudahkan ${pfI(pfF(`${v}² − ${b * b}`, pfS(D)))}.`, A, [pfF(pfS(pfL(1, v, s * b)), k), pfS(pfL(1, v, -s * b)), pfF(pfS(pfL(1, v, -s * b * b)), k)], n => pfF(pfS(pfL(1, v, -s * (b + n))), k));
  }
};
const CQT = { kembangan: 'Kembangan', faktor: 'FSTB, beza kuasa dua & kumpul sebutan', trinomial: 'Trinomial (kaedah silang)', pecahan: 'Pecahan algebra' };
const pfLv = l => Math.max(0, Math.min(2, l | 0));
function gq(level) { return CQGEN[pick(Object.keys(CQT))](pfLv(level)); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](pfLv(level)); }
