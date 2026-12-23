'use strict';
/* =================== INDEKS · SOALAN BAB 1 INDEKS (Tingkatan 3) =================== */
// GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "ix" / "IX".
// Satu kemahiran = satu ayat arahan. Masalah harian ditulis penuh satu per satu (lihat alat/nota/PANDUAN-AYAT-SOALAN.md).

/* =================== rawak =================== */
const ixRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };   // Latihan Kelas
const ixRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };          // Lembaran Kerja (berbenih)
const ixShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* =================== nombor dan paparan =================== */
const ixGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const ixPw = (a, n) => { let v = 1; for (let i = 0; i < n; i++) v *= a; return v; };      // n ≥ 0
const ixN = v => String(v).replace('-', '−').replace(/^(−?)(\d+)/, (m, s, d) => s + d.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'));
const ixDec = (num, t) => { let s = String(Math.abs(num)).padStart(t + 1, '0'); if (t) s = (s.slice(0, -t) + '.' + s.slice(-t)).replace(/\.?0+$/, ''); return (num < 0 ? '−' : '') + s; };   // num ÷ 10^t
const ixI = v => `<i>${v}</i>`;
const ixDan = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1] : '' + a[0];
const IXK = ['sifar', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh'];
const IXNM = ['Aina', 'Hakim', 'Mei Xin', 'Wei Jie', 'Kavitha', 'Arvind', 'Nurin', 'Jeffrey', 'Suhana', 'Danial'];
// nombor nisbah [n, d]
const ixQ = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = ixGcd(n, d) || 1; return [n / g, d / g]; };
const ixAs = x => (Array.isArray(x) ? x : [x, 1]);
const ixQa = (a, b) => ixQ(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const ixQm = (a, b) => ixQ(a[0] * b[0], a[1] * b[1]);
const ixNeg = a => [-a[0], a[1]];
const ixQs = a => { const [n, d] = ixAs(a); return (n < 0 ? '−' : '') + (d === 1 ? ixN(Math.abs(n)) : fr(ixN(Math.abs(n)), ixN(d))); };
const ixMix = (n, d) => { [n, d] = ixQ(n, d); const a = Math.abs(n), w = Math.floor(a / d); return d === 1 || !w ? ixQs([n, d]) : (n < 0 ? '−' : '') + ixN(w) + fr(ixN(a - w * d), ixN(d)); };   // nombor bercampur
const ixU = (b, e) => { const s = typeof e === 'string' ? e : ixQs(e); return s === '1' ? b : `${b}<sup>${s}</sup>`; };
const ixRt = (x, n) => rt(x, n === 2 ? '' : n);
const ixSum = es => es.map((e, i) => { const s = ixQs(e.v), g = e.v[0] < 0 && (i || e.t) ? `(${s})` : s; return i ? `${e.t ? ' − ' : ' + '}${g}` : (e.t ? '−' : '') + g; }).join('');

/* =================== susun atur soalan =================== */
const ixJ = (cerita, ...b) => `<span class="qj">${cerita}${b.map((x, i) => `<span class="bh"><b>(${'abcd'[i]})</b> ${x}</span>`).join('')}</span>`;
const ixA = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const ixTbl = (h, b) => `<table class="jd">${h ? `<thead><tr>${h.map(k => `<th>${k}</th>`).join('')}</tr></thead>` : ''}<tbody>${b.map(x => `<tr>${x.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const ixTangga = (a, n) => { let v = ixPw(a, n), s = ''; for (let i = 0; i <= n; i++) { s += `<tr><td>${i < n ? a : ''}</td><td>${ixN(v)}</td></tr>`; v /= a; } return `<table class="ld"><tbody>${s}</tbody></table>`; };
const QV = { ix: [d => ({ q: d.q })] };
const ixS = (q, ans, work, fig, figAns) => GEN_LQ('ix', { q, ans, work }, Object.assign({}, fig ? { fig } : {}, figAns ? { figAns } : {}));
const ixPilih = (senarai, r, i) => senarai[i == null ? r.i(0, senarai.length - 1) : i % senarai.length];

/* =================== sebutan (monomial) =================== */
// { c: [n, d], v: { nama: [n, d] } }; nama nombor ('2', '3') ialah asas nombor, huruf ialah pemboleh ubah
const ixM = (c, v = {}) => { const o = { c: ixAs(c), v: {} }; Object.keys(v).forEach(k => { const e = ixAs(v[k]); if (e[0]) o.v[k] = e; }); return o; };
const ixMul = (a, b, t) => { const o = { c: t ? ixQ(a.c[0] * b.c[1], a.c[1] * b.c[0]) : ixQm(a.c, b.c), v: Object.assign({}, a.v) }; Object.keys(b.v).forEach(k => { const e = ixQa(o.v[k] || [0, 1], t ? ixNeg(b.v[k]) : b.v[k]); if (e[0]) o.v[k] = e; else delete o.v[k]; }); return o; };
const ixAkar = (a, n) => { const s = a < 0 ? -1 : 1, x = Math.round(Math.pow(Math.abs(a), 1 / n)); return ixPw(x, n) === Math.abs(a) && (s > 0 || n % 2) ? s * x : NaN; };
const ixKuasa = (m, p) => { p = ixAs(p); let [n, d] = m.c.map(x => ixPw(ixAkar(x, p[1]), Math.abs(p[0]))); if (p[0] < 0) [n, d] = [d, n]; const o = { c: ixQ(n, d), v: {} }; Object.keys(m.v).forEach(k => { o.v[k] = ixQm(m.v[k], p); }); return o; };
const ixNamaS = k => (/^\d/.test(k) ? k : /^\(/.test(k) ? k : ixI(k));
const ixAngka = m => Object.keys(m.v).some(k => !/^[a-z]$/.test(k));
const ixKs = o => Object.keys(o).sort((a, b) => (/^[a-z]$/.test(a) && /^[a-z]$/.test(b) ? a.localeCompare(b) : 0));   // huruf ikut abjad
const ixVs = m => ixKs(m.v).map((k, i, a) => ixU(ixNamaS(k), m.v[k]) + (ixQs(m.v[k]) === '−1' && i < a.length - 1 ? '\u200a' : '')).join(ixAngka(m) ? ' × ' : '');
const ixMs = m => { const b = ixVs(m), [n, d] = m.c; if (!b) return ixQs(m.c); if (d === 1 && Math.abs(n) === 1) return (n < 0 ? '−' : '') + b; return ixQs(m.c) + (ixAngka(m) ? ' × ' : '') + b; };
const ixPos = m => {   // indeks positif
  const at = ixM(Math.abs(m.c[0])), bw = ixM(m.c[1]); let ada = false;
  Object.keys(m.v).forEach(k => { if (m.v[k][0] < 0) { bw.v[k] = ixNeg(m.v[k]); ada = true; } else at.v[k] = m.v[k]; });
  return ada ? (m.c[0] < 0 ? '−' : '') + fr(ixMs(at), ixMs(bw)) : ixMs(m);
};
// faktor: { m, p: kuasa, r: true (tulis sebagai punca) }
const ixF = (m, p = 1, r) => ({ m, p: ixAs(p), r });
const ixFs = (f, i) => {
  const s = ixMs(f.m), k = Object.keys(f.m.v);
  if (f.r) return ixRt(ixMs(ixKuasa(f.m, f.p[0])), f.p[1]);
  if (f.p[0] === 1 && f.p[1] === 1) return f.m.c[0] < 0 && i ? `(${s})` : s;
  return k.length === 1 && ixMs(ixM(1, { [k[0]]: 1 })) === s ? ixU(s, f.p) : ixU(`(${s})`, f.p);
};
const ixDrb = fs => fs.map(ixFs).join(' × ');
// ringkaskan hasil darab atas ÷ hasil darab bawah; gaya '÷' menulis pembahagian sebaris
function ixRingkas(atas, bawah = [], gaya) {
  const tulis = (a, b) => (!b.length ? ixDrb(a) : gaya === '÷' ? [ixDrb(a), ...b.map(ixFs)].join(' ÷ ') : fr(ixDrb(a), ixDrb(b)));
  const E = tulis(atas, bawah), A = atas.map(f => ixKuasa(f.m, f.p)), B = bawah.map(f => ixKuasa(f.m, f.p)), W = [];
  if (atas.length === 1 && !bawah.length && atas[0].p[0] > 1 && atas[0].p[1] === 1) { const { m, p } = atas[0], c = m.c[0]; W.push('= ' + (c === 1 ? '' : ixU(c < 0 ? `(${ixN(c)})` : c, p)) + ixKs(m.v).map(k => ixU(ixNamaS(k), `${ixQs(m.v[k])}(${p[0]})`)).join(ixAngka(m) ? ' × ' : '')); }
  if (atas.concat(bawah).some(f => (f.p[0] !== 1 || f.p[1] !== 1) && ixFs(f) !== ixMs(ixKuasa(f.m, f.p)))) W.push('= ' + tulis(A.map(m => ixF(m)), B.map(m => ixF(m))));
  let R = ixM(1); A.forEach(m => { R = ixMul(R, m); }); B.forEach(m => { R = ixMul(R, m, true); });
  const es = {}; A.forEach(m => Object.keys(m.v).forEach(k => (es[k] = es[k] || []).push({ v: m.v[k] }))); B.forEach(m => Object.keys(m.v).forEach(k => (es[k] = es[k] || []).push({ v: m.v[k], t: 1 })));
  const pek = l => l.filter(m => m.c[0] !== 1 || m.c[1] !== 1).map((m, i) => (m.c[0] < 0 && i ? `(${ixQs(m.c)})` : ixQs(m.c))), pa = pek(A), pb = pek(B), num = [].concat(...A, ...B).some(ixAngka);
  const C = !pa.length && !pb.length ? '' : pb.length ? fr(pa.join(' × ') || '1', pb.join(' × ')) : pa.length > 1 ? `(${pa.join(' × ')})` : pa[0] === '−1' ? '−' : pa[0];
  if (Object.values(es).some(l => l.length > 1)) W.push('= ' + C + (C && C !== '−' && num ? ' × ' : '') + ixKs(es).map(k => ixU(ixNamaS(k), es[k].length > 1 ? ixSum(es[k]) : ixQs(es[k][0].t ? ixNeg(es[k][0].v) : es[k][0].v))).join(' × '));
  const h1 = '= ' + ixMs(R), h2 = '= ' + ixPos(R); if (W[W.length - 1] !== h1) W.push(h1); if (h2 !== h1) W.push(h2);
  return { E, R, work: W };
}

/* =================== rajah =================== */
const ixSvg = (s, label, w = 320, h = 214) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" font-family="Inter, sans-serif">${s}</svg>`;
const ixT = (x, y, t, c = 'tx', sz = 20, a = 'middle', it) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${sz}" font-weight="700" fill="var(--${c})"${it ? ' font-style="italic"' : ''}>${t}</text>`;
// pembahagian berulang; nilai teratas ialah N
function ixTanggaFig(a, n, buka) {
  let s = '', v = ixPw(a, n); const H = (n + 1) * 40 + 16;
  for (let i = 0; i <= n; i++) {
    const y = 34 + i * 40, sorok = i < n && !buka;
    if (i < n) s += ixT(104, y, a, 'tr', 21) + `<path d="M126 ${y - 22}V${y + 10}H236" fill="none" stroke="var(--mu)" stroke-width="2"/>`;
    s += i === 0 && !buka ? ixT(180, y, 'N', 'pk', 21, 'middle', 1) : sorok ? `<rect x="156" y="${y - 19}" width="48" height="24" rx="5" fill="none" stroke="var(--mu)" stroke-width="1.6" stroke-dasharray="4 4"/>` : ixT(180, y, ixN(v), i === 0 ? 'pk' : 'tx', 21);
    v /= a;
  }
  return ixSvg(s, 'Pembahagian berulang', 320, H);
}
// petak yang dibahagi empat berulang kali (langkah 1 dan 2)
function ixPetakFig() {
  const kotak = (x, k) => { let s = `<rect x="${x}" y="24" width="112" height="112" fill="var(--am)" fill-opacity=".14" stroke="var(--tx)" stroke-width="2.4"/>`; for (let i = 1; i < k; i++) { const d = 112 * i / k; s += `<path d="M${x + d} 24V136M${x} ${24 + d}H${x + 112}" stroke="var(--tr)" stroke-width="2"/>`; } return s; };
  return ixSvg(kotak(24, 2) + kotak(184, 4) + ixT(80, 164, 'Langkah 1', 'mu', 16) + ixT(240, 164, 'Langkah 2', 'mu', 16), 'Segi empat sama dibahagi empat', 320, 182);
}
function ixPascalFig(n) {
  let s = '', b = [1];
  for (let i = 0; i < n; i++) { b.forEach((v, j) => { const x = 160 + (j - (b.length - 1) / 2) * 50, y = 30 + i * 38; s += `<rect x="${x - 21}" y="${y - 17}" width="42" height="32" rx="5" fill="var(--gr)" fill-opacity=".14" stroke="var(--gr)" stroke-width="1.6"/>` + ixT(x, y + 6, v, 'tx', 17); }); b = [1, ...b.slice(1).map((v, j) => v + b[j]), 1]; }
  return ixSvg(s, 'Segi Tiga Pascal', 320, n * 38 + 20);
}
// bulatan tengah dikelilingi ungkapan (HTML supaya pecahan dan punca kuasa dipaparkan dengan betul)
function ixRoda(pusat, u) {
  const R = 36, n = u.length, bul = (x, y, d, c, t, f) => `<div style="position:absolute;left:${x - d / 2}%;top:${y - d / 2}%;width:${d}%;height:${d}%;box-sizing:border-box;border-radius:50%;border:2px solid var(--${c});background:color-mix(in srgb,var(--${c}) 14%,var(--diag));display:flex;align-items:center;justify-content:center;font-weight:700;font-size:${f}px;white-space:nowrap"><span>${t}</span></div>`;
  let g = '', b = '';
  u.forEach((t, i) => { const th = -90 + i * 360 / n, a = th * Math.PI / 180, x = 50 + R * Math.cos(a), y = 50 + R * Math.sin(a); g += `<div style="position:absolute;left:50%;top:50%;width:${R}%;height:2px;background:var(--mu);transform-origin:0 50%;transform:rotate(${th.toFixed(1)}deg)"></div>`; b += bul(+x.toFixed(2), +y.toFixed(2), 27, 'tr', t, 17); });
  return `<div style="position:relative;width:100%;max-width:380px;aspect-ratio:1;margin:auto;color:var(--tx)">${g}${bul(50, 50, 25, 'gr', pusat, 23)}${b}</div>`;
}

const IX = {};
/* =================== 1.1 Tatatanda Indeks =================== */
const IXV = ['m', 'n', 'p', 'k', 'h', 'x', 'y', 'w'];
const IXPC = [[1, 2], [2, 3], [3, 4], [1, 3], [2, 5], [3, 5], [1, 4], [4, 5], [5, 6], [3, 7]];
// asas: p = paparan dalam kuasa, m = paparan dalam pendaraban, v = asas sahaja, n/d/t = nilai (t: tempat perpuluhan)
function ixAsas(r, j) {
  if (j === 'int') { const a = r.i(2, 9); return { j, p: '' + a, m: '' + a, v: '' + a, a }; }
  if (j === 'neg') { const a = -r.i(2, 9), s = ixN(a); return { j, p: `(${s})`, m: `(${s})`, v: s, a }; }
  if (j === 'pec') { const [n, d] = r.p(IXPC), s = fr(n, d); return { j, p: `(${s})`, m: s, v: s, n, d }; }
  if (j === 'camp') { const w = r.i(1, 2), [n, d] = r.p(IXPC), s = w + fr(n, d); return { j, p: `(${s})`, m: s, v: s, n: w * d + n, d }; }
  if (j === 'dec') { const a = r.p([2, 3, 4, 5, 6, 7, 8, 12, 15, 25]), s = ixDec(a, 1); return { j, p: `(${s})`, m: s, v: s, a }; }
  const v = r.p(IXV);
  if (j === 'negvar') { const s = `−${ixI(v)}`; return { j, p: `(${s})`, m: `(${s})`, v: s }; }
  if (j === 'inv') { const s = fr(1, ixI(v)); return { j, p: `(${s})`, m: s, v: s }; }
  return { j, p: ixI(v), m: ixI(v), v: ixI(v) };
}
const IXJA = ['int', 'dec', 'pec', 'neg', 'var', 'camp', 'negvar', 'inv'];
IX.tulis = (r, i) => {
  const b = ixAsas(r, ixPilih(IXJA, r, i)), n = r.i(3, b.j === 'camp' ? 4 : 6), E = Array(n).fill(b.m).join(' × ');
  return ixS(`Tulis pendaraban berulang berikut dalam bentuk indeks.<br>${E}`, ixU(b.p, n), [`${b.v} didarab secara berulang sebanyak ${IXK[n]} kali.`, `Asas = ${b.v}, indeks = ${n}`, `Maka, ${E} = ${ixU(b.p, n)}`]);
};
IX.kembang = (r, i) => {
  const b = ixAsas(r, ixPilih(['neg', 'dec', 'pec', 'var', 'camp', 'negvar'], r, i)), n = r.i(3, 6), E = Array(n).fill(b.m).join(' × ');
  return ixS(`Tukarkan ${ixU(b.p, n)} kepada pendaraban berulang.`, E, [`Asas = ${b.v}, indeks = ${n}`, `Asas didarab secara berulang sebanyak ${IXK[n]} kali.`, `${ixU(b.p, n)} = ${E}`]);
};
IX.asasIndeks = r => {
  const js = ixShuf(r, IXJA.concat('satu', 'sifar')).slice(0, 4), G = js.map(j => {
    if (j === 'satu') { const a = r.i(2, 9); return ['' + a, '' + a, 1]; }
    if (j === 'sifar') { const v = ixI(r.p(IXV)); return [ixU(v, 0), v, 0]; }
    const b = ixAsas(r, j), n = r.i(2, 12); return [ixU(b.p, n), b.v, n];
  });
  const sor = G.map(() => r.i(1, 2)); if (new Set(sor).size < 2) sor[0] = 3 - sor[0];
  const kep = ['Nombor atau sebutan', 'Asas', 'Indeks'];
  return ixS('Lengkapkan jadual yang berikut.', G.map(g => `${g[0]}: asas ${g[1]}, indeks ${g[2]}`).join('<br>'), [`Dalam bentuk indeks ${ixU(ixI('a'), ixI('n'))}, ${ixI('a')} ialah asas dan ${ixI('n')} ialah indeks.`].concat(js.includes('satu') ? [`${G[js.indexOf('satu')][0]} = ${G[js.indexOf('satu')][0]}<sup>1</sup>`] : []), ixTbl(kep, G.map((g, k) => g.map((c, z) => (z === sor[k] ? '___' : c)))), ixTbl(kep, G));
};
IX.nilai = (r, i) => {
  const j = ixPilih(['int', 'neg', 'dec', 'pec', 'tanpa', 'camp'], r, i); let b, n, v;
  if (j === 'tanpa') { const a = r.i(2, 5), k = r.p([2, 4]); return ixS(`Hitung nilai bagi −${ixU(a, k)}.`, ixN(-ixPw(a, k)), [`Asas bagi −${ixU(a, k)} ialah ${a}, bukan −${a}.`, `−${ixU(a, k)} = −(${Array(k).fill(a).join(' × ')})`, `= ${ixN(-ixPw(a, k))}`]); }
  do { b = ixAsas(r, j); n = r.i(2, 5); v = j === 'int' || j === 'neg' ? ixN(ixPw(b.a, n)) : j === 'dec' ? ixDec(ixPw(b.a, n), n) : ixMix(ixPw(b.n, n), ixPw(b.d, n)); } while (j === 'dec' ? b.a > 12 && n > 2 || n > 4 : j === 'int' || j === 'neg' ? Math.abs(ixPw(b.a, n)) > 7000 || Math.abs(ixPw(b.a, n)) < 20 : ixPw(b.d, n) > 700 || ixPw(b.n, n) > 3000);
  const tak = j === 'camp' ? `(${fr(b.n, b.d)})` : b.p, dar = j === 'camp' ? fr(b.n, b.d) : b.m;
  return ixS(`Hitung nilai bagi ${ixU(b.p, n)}.`, v, (j === 'camp' ? [`${b.v} = ${dar}`] : []).concat([`${ixU(tak, n)} = ${Array(n).fill(dar).join(' × ')}`, `= ${v}`]));
};
IX.keIndeks = r => {
  const [a, n] = r.p([[2, 5], [2, 7], [2, 9], [3, 4], [3, 5], [3, 6], [4, 4], [4, 5], [5, 4], [5, 5], [6, 3], [6, 4], [7, 3], [7, 4], [8, 3], [9, 3], [9, 4], [10, 5]]), V = ixN(ixPw(a, n));
  return ixS(`Tulis ${V} dalam bentuk indeks dengan menggunakan asas ${a}.`, ixU(a, n), [`${V} dibahagi secara berulang dengan ${a} sehingga mendapat nilai 1.`, ixTangga(a, n), `Maka, ${V} = ${ixU(a, n)}`]);
};
IX.benar = (r, i) => {
  const j = ixPilih(['darab', 'ya', 'tambah', 'tukar', 'neg'], r, i); let L, ok, sb;
  if (j === 'darab') { let a, n; do { a = r.i(2, 9); n = r.i(2, 5); } while (a === n || a === 2 && n === 2); L = `${ixU(a, n)} = ${a} × ${n}`; ok = false; sb = `${ixU(a, n)} = ${Array(n).fill(a).join(' × ')} = ${ixN(ixPw(a, n))}, manakala ${a} × ${n} = ${a * n}.`; }
  else if (j === 'ya') { const [a, n] = r.p([[2, 4], [3, 3], [5, 3], [4, 3], [10, 4], [6, 3], [2, 6]]); L = `${Array(n).fill(a).join(' × ')} = ${ixU(a, n)}`; ok = true; sb = `${a} didarab secara berulang sebanyak ${IXK[n]} kali.`; }
  else if (j === 'tambah') { const v = ixI(r.p(IXV)), n = r.i(3, 5); L = `${Array(n).fill(v).join(' × ')} = ${n}${v}`; ok = false; sb = `${Array(n).fill(v).join(' × ')} = ${ixU(v, n)}, manakala ${n}${v} = ${Array(n).fill(v).join(' + ')}.`; }
  else if (j === 'tukar') { const [a, b] = r.p([[2, 3], [2, 5], [3, 4], [3, 5], [2, 6], [4, 5]]); L = `${ixU(a, b)} = ${ixU(b, a)}`; ok = false; sb = `${ixU(a, b)} = ${ixN(ixPw(a, b))}, manakala ${ixU(b, a)} = ${ixPw(b, a)}.`; }
  else { const a = r.i(2, 6), n = r.p([2, 4]); ok = r.i(0, 1) === 1; L = ok ? `(−${a})<sup>${n}</sup> = ${ixU(a, n)}` : `−${ixU(a, n)} = (−${a})<sup>${n}</sup>`; sb = ok ? `Kedua-duanya bernilai ${ixN(ixPw(a, n))}.` : `−${ixU(a, n)} = ${ixN(-ixPw(a, n))}, manakala (−${a})<sup>${n}</sup> = ${ixN(ixPw(a, n))}.`; }
  return ixS(`Tentukan sama ada persamaan berikut benar atau palsu. Berikan sebab untuk jawapan anda.<br>${L}`, `${ok ? 'Benar' : 'Palsu'}. ${sb}`, ['Tulis setiap bentuk indeks sebagai pendaraban berulang, kemudian bandingkan.', sb]);
};
/* ---------- sederhana ---------- */
IX.keIndeks2 = (r, i) => {
  const j = ixPilih(['pec', 'dec', 'neg', 'npec'], r, i);
  if (j === 'pec' || j === 'npec') {
    const [a, b, n] = r.p(j === 'pec' ? [[4, 5, 3], [2, 3, 5], [3, 4, 3], [2, 5, 4], [3, 5, 4], [5, 6, 3], [3, 7, 3], [2, 3, 6]] : [[1, 4, 2], [1, 2, 4], [1, 3, 4], [2, 3, 4], [3, 5, 2], [1, 5, 4], [2, 5, 4]]), V = fr(ixN(ixPw(a, n)), ixN(ixPw(b, n))), s = (j === 'npec' ? '−' : '') + fr(a, b);
    return ixS(`Tulis ${V} dalam bentuk indeks dengan menggunakan asas ${j === 'npec' ? `(${s})` : s}.`, ixU(`(${s})`, n), [a === 1 ? `Pengangka: 1 = ${ixU(1, n)}` : `Pengangka: ${ixN(ixPw(a, n))} dibahagi secara berulang dengan ${a} sebanyak ${n} kali.`, `Penyebut: ${ixN(ixPw(b, n))} dibahagi secara berulang dengan ${b} sebanyak ${n} kali.`].concat(j === 'npec' ? [`Indeks ${n} ialah nombor genap, maka nilainya positif.`] : [], [`Maka, ${V} = ${ixU(`(${s})`, n)}`]));
  }
  if (j === 'dec') { const [a, n] = r.p([[3, 4], [5, 4], [4, 4], [3, 3], [5, 3], [6, 3], [2, 4], [7, 3], [4, 3]]), V = ixDec(ixPw(a, n), n), s = `0.${a}`; let k = '' + s, L = []; for (let z = 2; z <= n; z++) { const h = ixDec(ixPw(a, z), z); L.push(`${k} × ${s} = ${h}`); k = h; } return ixS(`Tulis ${V} dalam bentuk indeks dengan menggunakan asas ${s}.`, ixU(`(${s})`, n), L.concat(`Maka, ${V} = ${ixU(`(${s})`, n)}`)); }
  const [a, n] = r.p([[4, 5], [2, 7], [3, 5], [5, 3], [2, 9], [6, 3], [7, 3], [3, 7]]), V = ixN(-ixPw(a, n)), s = `(−${a})`;
  return ixS(`Tulis ${V} dalam bentuk indeks dengan menggunakan asas ${s}.`, ixU(s, n), [ixTangga(a, n), `${ixN(ixPw(a, n))} dibahagi secara berulang dengan ${a} sebanyak ${n} kali.`, `Indeks ${n} ialah nombor ganjil, maka nilainya negatif.`, `Maka, ${V} = ${ixU(s, n)}`]);
};
IX.tigaAsas = r => {
  const [V, as] = r.p([[64, [2, 4, 8]], [256, [2, 4, 16]], [729, [3, 9, 27]], [1024, [2, 4, 32]], [4096, [2, 8, 16]], [4096, [4, 8, 64]], [6561, [3, 9, 81]], [15625, [5, 25, 125]]]), k = as.map(a => Math.round(Math.log(V) / Math.log(a)));
  return ixS(ixJ(`Tulis ${ixN(V)} dalam bentuk indeks dengan menggunakan`, `asas ${as[0]},`, `asas ${as[1]},`, `asas ${as[2]}.`), ixA(...as.map((a, i) => ixU(a, k[i]))), as.map((a, i) => `${ixN(V)} = ${Array(k[i]).fill(a).join(' × ')} = ${ixU(a, k[i])}`));
};
IX.silap = (r, i) => {
  const N = r.p(IXNM), j = ixPilih(['tanpa', 'pec', 'ganjil', 'betul', 'camp'], r, i); let L, ok = false, sb, bt;
  if (j === 'tanpa') { const a = r.i(2, 5), n = r.p([2, 4]); L = `−${ixU(a, n)} = ${ixN(ixPw(a, n))}`; bt = `−${ixU(a, n)} = ${ixN(-ixPw(a, n))}`; sb = `Asas bagi −${ixU(a, n)} ialah ${a}, bukan −${a}.`; }
  else if (j === 'pec') { let a, b, n; do { [a, b] = r.p(IXPC); n = r.i(2, 3); } while (a === 1); const s = `(${fr(a, b)})`; L = `${ixU(s, n)} = ${fr(ixPw(a, n), b)}`; bt = `${ixU(s, n)} = ${fr(ixPw(a, n), ixPw(b, n))}`; sb = 'Penyebut juga mesti didarab secara berulang.'; }
  else if (j === 'ganjil') { const a = r.i(2, 6), n = r.p([3, 5]); L = `(−${a})<sup>${n}</sup> = ${ixN(ixPw(a, n))}`; bt = `(−${a})<sup>${n}</sup> = ${ixN(-ixPw(a, n))}`; sb = `Hasil darab ${IXK[n]} nombor negatif ialah nombor negatif.`; }
  else if (j === 'betul') { const a = r.i(2, 6), n = r.p([2, 4]); ok = true; L = `(−${a})<sup>${n}</sup> = ${ixN(ixPw(a, n))}`; sb = `Hasil darab ${IXK[n]} nombor negatif ialah nombor positif.`; }
  else { const w = r.i(1, 3), d = r.i(2, 5), s = w + fr(1, d); L = `(${s})<sup>2</sup> = ${w * w}${fr(1, d * d)}`; bt = `(${s})<sup>2</sup> = ${ixMix((w * d + 1) ** 2, d * d)}`; sb = `${s} mesti ditukarkan kepada pecahan tak wajar ${fr(w * d + 1, d)} dahulu.`; }
  return ixS(`${N} menulis ${L}.<br>Adakah jawapan ${N} betul? Berikan sebab untuk jawapan anda.`, ok ? `Betul. ${sb}` : `Tidak betul. ${sb}<br>${bt}`, [sb, ok ? `Maka, ${L}` : `Maka, ${bt}`]);
};
IX.cari = (r, i) => {
  const j = ixPilih(['n', 'dua', 'npec', 'gan'], r, i);
  if (j === 'n') { const [a, n] = r.p([[3, 5], [2, 8], [5, 4], [4, 5], [7, 3], [6, 4], [2, 10], [3, 6]]), V = ixN(ixPw(a, n)); return ixS(`Diberi ${ixU(a, ixI('n'))} = ${V}, cari nilai ${ixI('n')}.`, `${ixI('n')} = ${n}`, [`Tulis ${V} dalam bentuk indeks dengan menggunakan asas ${a}.`, ixTangga(a, n), `${V} = ${ixU(a, n)}, maka ${ixI('n')} = ${n}`]); }
  if (j === 'npec') { const [a, b, n] = r.p([[2, 3, 4], [3, 4, 3], [1, 2, 6], [2, 5, 3], [1, 3, 5], [4, 5, 3], [3, 5, 4]]), s = `(${fr(a, b)})`, V = fr(ixPw(a, n), ixN(ixPw(b, n))); return ixS(`Diberi ${ixU(s, ixI('n'))} = ${V}, cari nilai ${ixI('n')}.`, `${ixI('n')} = ${n}`, [`${ixPw(a, n)} = ${ixU(a, n)} dan ${ixN(ixPw(b, n))} = ${ixU(b, n)}`, `${V} = ${ixU(s, n)}, maka ${ixI('n')} = ${n}`]); }
  const v = ixI(r.p(['m', 'p', 'k', 'x']));
  if (j === 'dua') { const [a, n] = r.p([[3, 4], [2, 4], [2, 6], [5, 4], [9, 2], [3, 6], [12, 2]]), V = ixN(ixPw(a, n)); return ixS(`Diberi ${ixU(v, n)} = ${V}. Apakah nilai-nilai ${v} yang mungkin?`, `${v} = ${a} atau ${v} = −${a}`, [`${ixU(a, n)} = ${V}`, `(−${a})<sup>${n}</sup> = ${V} kerana indeks ${n} ialah nombor genap.`, `Maka, ${v} = ${a} atau ${v} = −${a}`]); }
  const [a, n] = r.p([[5, 3], [2, 5], [3, 5], [4, 3], [6, 3], [2, 7], [10, 3]]), V = ixN(-ixPw(a, n));
  return ixS(`Diberi ${ixU(v, n)} = ${V}, cari nilai ${v}.`, `${v} = −${a}`, [`${ixU(a, n)} = ${ixN(ixPw(a, n))}`, `Indeks ${n} ialah nombor ganjil. Nilai ${V} ialah nombor negatif, maka asasnya juga negatif.`, `(−${a})<sup>${n}</sup> = ${V}, maka ${v} = −${a}`]);
};
IX.susun = r => {
  const P = [[2, 5], [2, 6], [2, 7], [3, 3], [3, 4], [4, 3], [5, 2], [5, 3], [6, 2], [7, 2], [9, 2], [10, 2], [-2, 3], [-2, 4], [-3, 3], [-3, 2], [-4, 2], [-5, 3]]; let S;
  do { S = ixShuf(r, P).slice(0, 4).map(([a, n]) => ({ s: ixU(a < 0 ? `(${ixN(a)})` : a, n), v: ixPw(a, n) })); } while (new Set(S.map(x => x.v)).size < 4 || !S.some(x => x.v < 0) || S.filter(x => x.v < 0).length > 2);
  const T = S.slice().sort((a, b) => a.v - b.v);
  return ixS(`Susun nombor berikut mengikut tertib menaik.<br>${S.map(x => x.s).join(', ')}`, T.map(x => x.s).join(', '), S.map(x => `${x.s} = ${ixN(x.v)}`).concat(`Tertib menaik: ${T.map(x => ixN(x.v)).join(', ')}`));
};
IX.tangga = r => {
  const [a, n] = r.p([[2, 5], [2, 6], [3, 4], [3, 5], [5, 3], [5, 4], [4, 4], [6, 3], [7, 3], [4, 5], [8, 3]]), V = ixN(ixPw(a, n));
  return ixS(`Gambar rajah menunjukkan kaedah pembahagian berulang bagi suatu nombor ${ixI('N')}.<br>Tulis ${ixI('N')} dalam bentuk indeks. Seterusnya, hitung nilai ${ixI('N')}.`, `${ixI('N')} = ${ixU(a, n)} = ${V}`, [`${ixI('N')} dibahagi secara berulang dengan ${a} sebanyak ${n} kali untuk mendapat nilai 1.`, `${ixI('N')} = ${ixU(a, n)}`, `= ${Array(n).fill(a).join(' × ')}`, `= ${V}`], ixTanggaFig(a, n), ixTanggaFig(a, n, 1));
};
/* ---------- sukar ---------- */
const IXK1 = [
  r => { const [n, m] = r.p([[5, 7], [6, 8], [4, 9], [3, 7]]); return [ixJ(`${r.p(['Hui Min', 'Farhana', 'Arvind'])} melipat sehelai kertas kepada dua bahagian yang sama besar. Kertas itu dilipat dua sekali lagi, dan seterusnya. Tebal kertas sebelum dilipat ialah 0.1 mm.`, `Tulis bilangan lapisan kertas selepas ${n} kali lipatan dalam bentuk indeks.`, `Hitung tebal, dalam mm, kertas itu jika kertas tersebut dapat dilipat sebanyak ${m} kali.`), ixA(`${ixU(2, n)} lapisan`, `${ixDec(ixPw(2, m), 1)} mm`), ['Bilangan lapisan didarab dengan 2 pada setiap lipatan.', `(a) ${Array(n).fill(2).join(' × ')} = ${ixU(2, n)}`, `(b) ${ixU(2, m)} = ${ixPw(2, m)} lapisan`, `Tebal = ${ixPw(2, m)} × 0.1 mm = ${ixDec(ixPw(2, m), 1)} mm`]]; },
  r => { const [n, k] = r.p([[3, 5], [4, 6], [5, 7]]); return [ixJ('Sehelai kertas berbentuk segi empat sama dibahagikan kepada empat segi empat sama kecil. Pada langkah yang seterusnya, setiap segi empat sama kecil dibahagikan lagi dengan cara yang sama. Gambar rajah menunjukkan hasil bagi dua langkah yang pertama.', `Tulis bilangan segi empat sama kecil selepas langkah ke-${n} dalam bentuk indeks dengan asas 4.`, `Pada langkah keberapakah bilangan segi empat sama kecil menjadi ${ixN(ixPw(4, k))}?`), ixA(ixU(4, n), `Langkah ke-${k}`), ['Langkah 1: 4 = 4<sup>1</sup>, Langkah 2: 16 = 4<sup>2</sup>', `(a) Langkah ke-${n}: ${ixU(4, n)}`, `(b) ${ixN(ixPw(4, k))} = ${Array(k).fill(4).join(' × ')} = ${ixU(4, k)}`, `Maka, bilangan itu dicapai pada langkah ke-${k}.`], ixPetakFig()]; },
  r => { const [b, n] = r.p([[3, 4], [2, 5], [4, 4], [5, 3]]), t = Array.from({ length: n }, (_, i) => ixPw(b, i + 1)); return [ixJ(`Pada hari pertama, ${r.p(['Puan Rokiah', 'Encik Raju', 'Encik Lim'])} memberitahu ${b} orang jiran tentang gotong-royong di taman perumahannya. Pada hari kedua, setiap jiran itu memberitahu ${b} orang jiran yang lain, dan begitulah seterusnya. Setiap orang diberitahu sekali sahaja.`, `Tulis bilangan orang yang diberitahu pada hari ke-${n} dalam bentuk indeks.`, `Hitung jumlah orang yang diberitahu dalam masa ${n} hari.`), ixA(`${ixU(b, n)} orang`, `${ixN(t.reduce((x, y) => x + y))} orang`), [`Bilangan orang yang diberitahu didarab dengan ${b} setiap hari.`, `(a) Hari ke-${n}: ${Array(n).fill(b).join(' × ')} = ${ixU(b, n)}`, `(b) ${t.map((_, i) => ixU(b, i + 1)).join(' + ')} = ${t.map(ixN).join(' + ')} = ${ixN(t.reduce((x, y) => x + y))}`]]; },
  r => { const [m, j, k] = r.p([[20, 2, 9], [30, 3, 8], [20, 3, 10], [15, 1, 7]]), n = j * 60 / m, T = k * m, jam = Math.floor(T / 60), mn = T % 60; return [ixJ(`Dalam satu uji kaji, sejenis bakteria membahagi kepada dua setiap ${m} minit. Pada permulaan uji kaji, terdapat hanya satu bakteria.`, `Tulis bilangan bakteria selepas ${j} jam dalam bentuk indeks.`, `Selepas berapa lamakah bilangan bakteria menjadi ${ixN(ixPw(2, k))}?`), ixA(`${ixU(2, n)} bakteria`, `${jam ? `${jam} jam` : ''}${jam && mn ? ' ' : ''}${mn ? `${mn} minit` : ''}`), [`(a) ${j} jam = ${j * 60} minit`, `Bilangan kali bakteria membahagi = ${j * 60} ÷ ${m} = ${n}`, `Bilangan bakteria = ${ixU(2, n)}`, `(b) ${ixN(ixPw(2, k))} = ${ixU(2, k)}`, `Masa = ${k} × ${m} minit = ${T} minit`]]; },
  r => { const n = r.p([4, 8, 9, 16]), k = Math.round(Math.log(n) / Math.log(n === 9 ? 3 : 2)), p = n === 9 ? 3 : 2, h = r.p([2, 3, 5]); return [ixJ(`Sebuah kubus besar dibina dengan menyusun kubus kecil yang sama saiz. Kubus besar itu mempunyai ${n} lapisan. Setiap lapisan mempunyai ${n} baris dengan ${n} buah kubus kecil dalam setiap baris.`, `Tulis bilangan kubus kecil dalam bentuk indeks dengan asas ${n}.`, `Tulis semula jawapan di (a) dengan asas ${p}.`, `Jika jisim sebuah kubus kecil ialah ${h} g, hitung jisim kubus besar itu dalam g.`), ixA(ixU(n, 3), ixU(p, 3 * k), `${ixN(n ** 3 * h)} g`), [`(a) ${n} × ${n} × ${n} = ${ixU(n, 3)}`, `(b) ${n} = ${ixU(p, k)}`, `${ixU(n, 3)} = ${Array(3).fill(ixU(p, k)).join(' × ')} = ${ixU(p, 3 * k)}`, `(c) ${ixU(n, 3)} = ${ixN(n ** 3)}`, `Jisim = ${ixN(n ** 3)} × ${h} g = ${ixN(n ** 3 * h)} g`]]; },
  r => { const n = r.p([4, 5]), k = r.p([8, 9, 10, 11]); return [ixJ(`Gambar rajah menunjukkan ${n} baris pertama bagi Segi Tiga Pascal.`, `Hitung hasil tambah nombor pada baris ke-${n}. Tulis jawapan anda dalam bentuk indeks dengan asas 2.`, `Berdasarkan pola hasil tambah setiap baris, hitung hasil tambah nombor pada baris ke-${k}.`), ixA(`${ixPw(2, n - 1)} = ${ixU(2, n - 1)}`, ixN(ixPw(2, k - 1))), [`Hasil tambah setiap baris: ${Array.from({ length: n }, (_, i) => ixPw(2, i)).join(', ')}`, `Dalam bentuk indeks: ${Array.from({ length: n }, (_, i) => `2<sup>${i}</sup>`).join(', ')}`, `Indeks bagi setiap baris adalah satu kurang daripada nombor baris.`, `Baris ke-${k}: ${ixU(2, k - 1)} = ${ixN(ixPw(2, k - 1))}`], ixPascalFig(n)]; },
  r => { const [a, n] = r.p([[4, 7], [8, 9], [16, 8], [2, 8]]), b = Math.log2(a); return [ixJ('Kapasiti kad memori yang dikeluarkan oleh sebuah syarikat meningkat dua kali ganda bagi setiap model baharu. Jadual menunjukkan kapasiti tiga model yang pertama.', 'Tulis kapasiti Model 3 dalam bentuk indeks dengan asas 2.', `Model keberapakah yang mempunyai kapasiti ${ixN(ixPw(2, n))} GB?`), ixA(`${ixU(2, b + 2)} GB`, `Model ${n - b + 1}`), [`Kapasiti dalam bentuk indeks: ${ixDan([0, 1, 2].map(i => `2<sup>${b + i}</sup>`))}`, `(b) ${ixN(ixPw(2, n))} = ${ixU(2, n)}`, `Indeks bagi Model 1 ialah ${b} dan bertambah 1 bagi setiap model.`, `${n} − ${b} = ${n - b}, maka Model ${n - b + 1}`], ixTbl(['Model', 'Kapasiti (GB)'], [1, 2, 3].map(i => [i, ixN(a * ixPw(2, i - 1))]))]; }
];
IX.k11 = (r, i) => ixS(...ixPilih(IXK1, r, i)(r));
IX.digit = r => {
  const [a, c] = r.p([[2, [2, 4, 8, 6]], [3, [3, 9, 7, 1]], [7, [7, 9, 3, 1]], [8, [8, 4, 2, 6]]]), n = r.i(18, 50), b = n % 4;
  return ixS(ixJ('Tanpa menggunakan kalkulator, jawab soalan yang berikut.', `Hitung nilai ${ixDan([1, 2, 3, 4, 5].map(k => `${a}<sup>${k}</sup>`))}.`, `Perhatikan pola digit sa pada jawapan di (a). Tentukan digit sa bagi ${ixU(a, n)}.`), ixA(ixDan([1, 2, 3, 4, 5].map(k => ixN(ixPw(a, k)))), c[(n - 1) % 4]), [`Digit sa: ${c.join(', ')}, ${c[0]}, …`, 'Pola digit sa berulang setiap empat kali.', `${n} ÷ 4 = ${Math.floor(n / 4)}${b ? ` baki ${b}` : ''}`, `Maka, digit sa bagi ${ixU(a, n)} sama dengan digit sa bagi ${a}<sup>${b || 4}</sup>, iaitu ${c[(n - 1) % 4]}.`]);
};
IX.terkecil = r => {
  const [a, H] = r.p([[2, 500], [2, 1000], [2, 300], [3, 500], [3, 1000], [3, 2000], [4, 900], [5, 1000], [5, 2500], [6, 1000], [7, 2000]]); let n = 1; while (ixPw(a, n) <= H) n++;
  return ixS(`${ixI('n')} ialah satu integer. Cari nilai ${ixI('n')} yang paling kecil supaya ${ixU(a, ixI('n'))} lebih besar daripada ${ixN(H)}.`, `${ixI('n')} = ${n}`, [`${ixU(a, n - 1)} = ${ixN(ixPw(a, n - 1))}, kurang daripada ${ixN(H)}`, `${ixU(a, n)} = ${ixN(ixPw(a, n))}, lebih besar daripada ${ixN(H)}`, `Maka, nilai ${ixI('n')} yang paling kecil ialah ${n}.`]);
};
IX.sendiri = r => {
  const [m, V] = r.p([[3, 27], [4, 256], [5, 3125], [2, 4]]), t = r.i(2, 6);
  return ixS(`${ixI('m')} ialah satu integer positif. Diberi ${ixU(ixI('m'), ixI('m'))} = ${ixN(V)}, hitung nilai ${ixU(ixI('m'), t === m ? m + 1 : t)}.`, ixN(ixPw(m, t === m ? m + 1 : t)), [`Cari nombor yang sama bagi asas dan indeks.`, `${ixU(m, m)} = ${Array(m).fill(m).join(' × ')} = ${ixN(V)}, maka ${ixI('m')} = ${m}`, `${ixU(ixI('m'), t === m ? m + 1 : t)} = ${ixU(m, t === m ? m + 1 : t)} = ${ixN(ixPw(m, t === m ? m + 1 : t))}`]);
};

/* =================== 1.2 Hukum Indeks =================== */
const ixV2 = r => ixShuf(r, r.p([['m', 'n'], ['x', 'y'], ['p', 'q'], ['h', 'k'], ['a', 'b']]));
const ixAsasN = r => r.p(['2', '3', '5', '7', '9', '11', '(0.4)', '(0.3)', '(1.2)', '(−3)', '(−6)', '(−0.2)', `(${fr(2, 5)})`, `(${fr(4, 7)})`, `(−${fr(1, 4)})`]);
const ixSoal = (perintah, o, ans) => ixS(`${perintah}<br>${o.E}`, ans || ixPos(o.R), o.work);
/* ---------- mudah ---------- */
IX.darab = (r, i) => {
  const b = ixAsasN(r), n = i == null ? r.i(2, 3) : 2 + i % 2, es = Array.from({ length: n }, () => r.i(2, 6)); if (r.i(0, 1) && n > 2) es[1] = 1;
  return ixSoal('Permudahkan yang berikut. Berikan jawapan dalam bentuk indeks.', ixRingkas(es.map(e => ixF(ixM(1, { [b]: e })))));
};
IX.darabAlg = (r, i) => {
  const v = r.p(IXV), j = ixPilih(['dua', 'pec', 'neg'], r, i); let f;
  if (j === 'dua') f = [[r.i(2, 6), r.i(1, 5)], [r.i(2, 6), r.i(2, 6)]];
  else if (j === 'pec') { const [p, q] = r.p([[1, 6], [1, 4], [2, 3], [3, 5], [2, 5], [3, 4]]); f = [[q * r.i(1, 2), r.i(2, 5)], [[p, q], r.i(2, 5)], [r.i(2, 4), 1]]; }
  else f = [[r.i(2, 5), r.i(2, 5)], [-r.i(2, 5), r.i(2, 4)], [r.i(1, 3), r.i(1, 3)]];
  return ixSoal('Permudahkan ungkapan berikut.', ixRingkas(f.map(([c, e]) => ixF(ixM(c, { [v]: e })))));
};
IX.darabDua = (r, i) => {
  const j = ixPilih(['nom', 'alg', 'dec'], r, i), e = () => r.i(2, 5);
  if (j === 'alg') { const [u, v] = ixV2(r), a = r.i(2, 4), b = r.p([1, 2, 3]); return ixSoal('Permudahkan ungkapan berikut.', ixRingkas([ixF(ixM(a, { [u]: e() })), ixF(ixM(1, { [v]: e() })), ixF(ixM(b, { [u]: 1 })), ixF(ixM(1, { [v]: e() }))])); }
  const [u, v] = j === 'nom' ? r.p([['5', '9'], ['3', '7'], ['2', '11'], ['7', '5'], ['3', '10']]) : r.p([['(0.4)', '(1.2)'], ['(0.3)', '(0.5)'], ['(0.6)', '(2.1)'], ['(1.5)', '(0.2)']]);
  return ixSoal('Permudahkan yang berikut. Berikan jawapan dalam bentuk indeks.', ixRingkas([[u, e()], [v, e()], [u, 1], [v, e()]].map(([b, k]) => ixF(ixM(1, { [b]: k })))));
};
IX.bahagi = (r, i) => {
  const j = ixPilih(['nom', 'alg', 'tiga', 'dua'], r, i);
  if (j === 'nom') { const b = ixAsasN(r), n = r.i(2, 5); return ixSoal('Permudahkan yang berikut. Berikan jawapan dalam bentuk indeks.', ixRingkas([ixF(ixM(1, { [b]: n + r.i(2, 6) }))], [ixF(ixM(1, { [b]: n }))], '÷')); }
  const [u, v] = ixV2(r), k = r.i(2, 6), c = r.i(2, 5);
  if (j === 'alg') { const n = r.i(2, 5); return ixSoal('Permudahkan ungkapan berikut.', ixRingkas([ixF(ixM(k * c, { [u]: n + r.i(2, 5) }))], [ixF(ixM(c, { [u]: n }))], '÷')); }
  if (j === 'tiga') { const a = r.i(1, 4), b = r.i(1, 3); return ixSoal('Permudahkan ungkapan berikut.', ixRingkas([ixF(ixM(r.p([1, -1]) * k * c, { [u]: a + b + r.i(1, 4) }))], [ixF(ixM(c, { [u]: a })), ixF(ixM(1, { [u]: b }))], '÷')); }
  const a = r.i(1, 4), b = r.i(1, 3); return ixSoal('Permudahkan ungkapan berikut.', ixRingkas([ixF(ixM(k * c, { [u]: a + r.i(1, 4), [v]: b + r.i(1, 4) }))], [ixF(ixM(c, { [u]: a, [v]: b }))]));
};
IX.kuasa = (r, i) => {
  const j = ixPilih(['nom', 'alg', 'dua', 'pek', 'pec'], r, i), n = r.i(2, 5), e = () => r.i(2, 6);
  if (j === 'nom') return ixSoal('Permudahkan yang berikut. Berikan jawapan dalam bentuk indeks.', ixRingkas([ixF(ixM(1, { [r.p(['3', '5', '7', '10', '12', '(−4)', '(0.2)'])]: e() }), n)]));
  if (j === 'dua') { const [a, b] = r.p([['2', '3'], ['11', '9'], ['5', '3'], ['7', '2'], ['13', '7']]); return ixSoal('Permudahkan yang berikut. Berikan jawapan dalam bentuk indeks.', ixRingkas([ixF(ixM(1, { [a]: r.i(1, 5), [b]: e() }), n)])); }
  const [u, v] = ixV2(r);
  if (j === 'alg') return ixSoal('Permudahkan ungkapan berikut.', ixRingkas([ixF(ixM(1, { [u]: e(), [v]: r.i(1, 5) }), n)]));
  const c = r.i(2, 3), k = r.i(2, 4);
  if (j === 'pek') return ixSoal('Permudahkan ungkapan berikut.', ixRingkas([ixF(ixM(c * r.p([1, 1, -1]), { [u]: e(), [v]: r.i(1, 4) }), k)]));
  const a = r.i(2, 5), b = r.i(2, 5), d = r.p([2, 3, 5].filter(x => x !== c)), q = r.i(2, 3), E = ixU(`(${fr(ixMs(ixM(c, { [u]: a })), ixMs(ixM(d, { [v]: b })))})`, q), J = fr(ixMs(ixM(ixPw(c, q), { [u]: a * q })), ixMs(ixM(ixPw(d, q), { [v]: b * q })));
  return ixS(`Permudahkan ungkapan berikut.<br>${E}`, J, ['Kuasakan pengangka dan penyebut.', `= ${fr(`${ixU(c, q)}${ixU(ixI(u), `${a}(${q})`)}`, `${ixU(d, q)}${ixU(ixI(v), `${b}(${q})`)}`)}`, `= ${J}`]);
};
IX.benarKuasa = r => {
  const [p, a, m, b, n] = r.p([[2, 1, 4, 2, 2], [3, 1, 4, 3, 1], [3, 1, 6, 2, 3], [5, 1, 6, 3, 2], [2, 1, 6, 3, 2], [2, 2, 3, 1, 6], [7, 1, 4, 2, 2], [2, 2, 6, 3, 4]]), k = r.i(2, 5), q = r.p([k, k, k + 1]), A = ixPw(p, a), B = ixPw(p, b), L = a * m * k, R = b * n * q;
  // (A^m)^k = (B^n)^q
  const g = (x, y, z) => ixU(y === 1 ? x : `(${ixU(x, y)})`, z), E = `${g(A, m, k)} = ${g(B, n, q)}`, ok = L === R;
  const tk = (x, c, y, z) => (c === 1 ? `${g(x, y, z)} = ${ixU(x, y * z)}` : `${g(x, y, z)}${y === 1 ? '' : ` = ${ixU(x, y * z)}`} = ${ixU(`(${ixU(p, c)})`, y * z)} = ${ixU(p, c * y * z)}`);
  return ixS(`Tentukan sama ada persamaan berikut benar atau palsu.<br>${E}`, ok ? 'Benar' : 'Palsu', [`Kiri: ${tk(A, a, m, k)}`, `Kanan: ${tk(B, b, n, q)}`, `Kedua-dua belah ${ok ? 'sama' : 'tidak sama'}. Maka, persamaan itu adalah ${ok ? 'benar' : 'palsu'}.`]);
};
IX.positif = (r, i) => {
  const [u, v] = ixV2(r), n = r.i(2, 9), c = r.i(2, 9), j = ixPilih(['pek', 'bawah', 'pecah', 'satu', 'dua'], r, i); let E, J, W;
  if (j === 'satu') { const b = r.p([ixI(u), r.i(2, 9)]); E = ixU(b, -n); J = fr(1, ixU(b, n)); W = [`${ixU(ixI('a'), '−<i>n</i>')} = ${fr(1, ixU(ixI('a'), ixI('n')))}`]; }
  else if (j === 'pek') { const s = r.p(['', '−']); E = s + c + ixU(ixI(u), -n); J = s + fr(c, ixU(ixI(u), n)); W = [`Indeks −${n} ialah indeks bagi ${ixI(u)} sahaja.`, `${E} = ${s}${c} × ${fr(1, ixU(ixI(u), n))}`]; }
  else if (j === 'bawah') { const b = r.p([ixI(u), r.i(2, 9)]); E = fr(1, ixU(b, -n)); J = ixU(b, n); W = [`${fr(1, ixU(ixI('a'), '−<i>n</i>'))} = ${ixU(ixI('a'), ixI('n'))}`]; }
  else if (j === 'pecah') { const [a, b] = r.p([[ixI(u), ixI(v)], [2, 5], [3, 7], [c + ixI(u), ixI(v)], [2, 9]]); E = ixU(`(${fr(a, b)})`, -n); J = ixU(`(${fr(b, a)})`, n); W = [`Salingan bagi ${fr(a, b)} ialah ${fr(b, a)}.`]; }
  else { E = `${fr(1, c)}${ixU(ixI(u), -n)}`; J = fr(1, c + ixU(ixI(u), n)); W = [`${E} = ${fr(1, c)} × ${fr(1, ixU(ixI(u), n))}`]; }
  return ixS(`Nyatakan ${E} dalam bentuk indeks positif.`, J, W.concat(`${E} = ${J}`));
};
IX.negatif = (r, i) => {
  const [u, v] = ixV2(r), n = r.i(2, 12), j = ixPilih(['pec', 'terus', 'pecah'], r, i), b = r.p([ixI(u), r.i(2, 9), ixI(v)]); let E, J, W;
  if (j === 'pec') { E = fr(1, ixU(b, n)); J = ixU(b, -n); W = [`${fr(1, ixU(ixI('a'), ixI('n')))} = ${ixU(ixI('a'), '−<i>n</i>')}`]; }
  else if (j === 'terus') { E = ixU(b, n); J = fr(1, ixU(b, -n)); W = [`${ixU(ixI('a'), ixI('n'))} = ${fr(1, ixU(ixI('a'), '−<i>n</i>'))}`]; }
  else { const [a, c] = r.p([[4, 7], [ixI(u), ixI(v)], [2, 3], [5, 8]]); E = ixU(`(${fr(a, c)})`, n); J = ixU(`(${fr(c, a)})`, -n); W = [`Salingan bagi ${fr(a, c)} ialah ${fr(c, a)}.`]; }
  return ixS(`Nyatakan ${E} dalam bentuk indeks negatif.`, J, W.concat(`${E} = ${J}`));
};
IX.nilaiNeg = r => {
  const w = r.i(2, 9), [p, q] = r.p(IXPC.filter(x => x[0] > 1)), a = r.i(2, 5), n = r.i(2, 3), b = r.i(2, 6), c = r.i(3, 9), t = r.i(12, 99);
  const G = ixShuf(r, [[`${t}<sup>0</sup>`, '1', `${t}<sup>0</sup> = 1`], [`${w}${ixU(ixI('m'), 0)}`, w, `${ixU(ixI('m'), 0)} = 1, maka ${w} × 1 = ${w}`], [ixU(a, -n), fr(1, ixPw(a, n)), `${ixU(a, -n)} = ${fr(1, ixU(a, n))} = ${fr(1, ixPw(a, n))}`], [fr(1, ixU(b, -2)), b * b, `${fr(1, ixU(b, -2))} = ${ixU(b, 2)} = ${b * b}`], [ixU(`(${fr(p, q)})`, -2), ixMix(q * q, p * p), `${ixU(`(${fr(p, q)})`, -2)} = ${ixU(`(${fr(q, p)})`, 2)} = ${ixMix(q * q, p * p)}`], [`${c} × ${ixU(2, -3)}`, ixMix(c, 8), `${c} × ${fr(1, 8)} = ${ixMix(c, 8)}`]]).slice(0, 4), k = ['Ungkapan', 'Nilai'];
  return ixS(`Lengkapkan jadual yang berikut.${G.some(g => /<i>m/.test(g[0])) ? ` Diberi ${ixI('m')} ≠ 0.` : ''}`, G.map(g => `${g[0]} = ${g[1]}`).join('<br>'), G.map(g => g[2]), ixTbl(k, G.map(g => [g[0], ''])), ixTbl(k, G.map(g => [g[0], g[1]])));
};
const IXRT = [[125, 3, 5], [2187, 7, 3], [-1024, 5, -4], [343, 3, 7], [32, 5, 2], [-27, 3, -3], [625, 4, 5], [128, 7, 2], [-243, 5, -3], [1296, 4, 6], [729, 6, 3], [512, 9, 2], [-216, 3, -6], [81, 4, 3], [1000, 3, 10], [64, 6, 2], [-125, 3, -5], [1331, 3, 11], [3125, 5, 5], [-32, 5, -2]];
IX.punca = (r, i) => {
  const [N, n] = r.p(IXRT), v = r.i(0, 3) ? null : ixI(r.p(IXV)), k = v ? r.i(3, 12) : n, ind = ixU(v || (N < 0 ? `(${ixN(N)})` : ixN(N)), [1, k]), pk = ixRt(v || ixN(N), k), ke = (i == null ? r.i(0, 1) : i % 2), umI = ixU(ixI('a'), fr(1, ixI('n'))), umP = rt(ixI('a'), ixI('n'));
  return ke ? ixS(`Tukarkan ${ind} kepada bentuk ${umP}.`, pk, [`${umI} = ${umP}`, `${ind} = ${pk}`]) : ixS(`Tukarkan ${pk} kepada bentuk ${umI}.`, ind, [`${umP} = ${umI}`, `${pk} = ${ind}`]);
};
IX.nilaiPunca = (r, i) => {
  const [N, n, a] = r.p(IXRT), s = N < 0 ? `(${ixN(N)})` : ixN(N), sa = a < 0 ? `(${ixN(a)})` : a, E = (i == null ? r.i(0, 1) : i % 2) ? ixU(s, [1, n]) : ixRt(ixN(N), n);
  return ixS(`Hitung nilai bagi ${E}.`, ixN(a), [`${ixN(N)} = ${ixU(sa, n)}`, `${E} = ${ixU(`(${ixU(sa, n)})`, [1, n])}`, `= ${ixN(a)}`]);
};
const IXMN = [[27, 3, 2, 3], [32, 2, 2, 5], [16, 2, 5, 4], [49, 7, 3, 2], [8, 2, 4, 3], [81, 3, 3, 4], [64, 2, 5, 6], [125, 5, 2, 3], [9, 3, 5, 2], [1024, 4, 3, 5], [343, 7, 2, 3], [100, 10, 3, 2], [256, 2, 5, 8], [1296, 6, 3, 4], [216, 6, 2, 3], [243, 3, 4, 5], [25, 5, 3, 2], [625, 5, 3, 4], [128, 2, 4, 7], [10000, 10, 3, 4], [1331, 11, 2, 3]];   // [N, akar ke-n, m, n]
IX.nilaiMN = r => {
  const [N, a, m, n] = r.p(IXMN), E = ixU(ixN(N), [m, n]);
  return ixS(`Hitung nilai bagi ${E}.`, ixN(ixPw(a, m)), [`${E} = ${ixU(`(${ixRt(ixN(N), n)})`, m)}`, `= ${ixU(a, m)}`, `= ${ixN(ixPw(a, m))}`]);
};
/* ---------- sederhana ---------- */
IX.jadualMN = r => {
  const bt = (s, m, n) => [ixU(s, [m, n]), ixU(`(${ixU(s, m)})`, [1, n]), ixU(`(${ixU(s, [1, n])})`, m), ixRt(ixU(s, m), n), ixU(`(${ixRt(s, n)})`, m)];
  const [N, , m, n] = r.p(IXMN), v = ixI(r.p(IXV)), [p, q] = r.p([[3, 7], [2, 5], [3, 4], [2, 9], [5, 6], [4, 3], [5, 2]]), A = bt(ixN(N), m, n), B = bt(v, p, q), H = bt(ixI('a'), 1, 1), um = ['m', 'n'].map(ixI);
  const kp = [ixU(ixI('a'), fr(um[0], um[1])), ixU(`(${ixU(ixI('a'), um[0])})`, fr(1, um[1])), ixU(`(${ixU(ixI('a'), fr(1, um[1]))})`, um[0]), rt(ixU(ixI('a'), um[0]), um[1]), ixU(`(${rt(ixI('a'), um[1])})`, um[0])];
  const bk = r.i(0, 4), bl = r.i(0, 3), T = h => ixTbl(null, kp.map((k, i) => [k, h || i === bk ? A[i] : '', h || i === (bl === bk ? 4 : bl) ? B[i] : '']));
  return ixS('Lengkapkan jadual yang berikut.', `${A.join(' = ')}<br>${B.join(' = ')}`, [`${kp[0]} = ${kp[1]} = ${kp[2]}`, `${kp[0]} = ${kp[3]} = ${kp[4]}`, `Bagi lajur pertama, ${um[0]} = ${m} dan ${um[1]} = ${n}. Bagi lajur kedua, ${um[0]} = ${p} dan ${um[1]} = ${q}.`], T(0), T(1));
};
IX.kotak = (r, i) => {
  const j = ixPilih(['nom', 'dua', 'pecah'], r, i), K = ['p', 'q', 'r'].map(ixI);
  if (j === 'nom') { const b = r.i(2, 9), a = r.i(2, 5), c = r.i(2, 4), h = r.i(1, 4), t = r.i(0, 1); return t ? ixS(`Diberi ${ixU(b, K[0])} ÷ ${ixU(b, a)} ÷ ${ixU(b, c)} = ${ixU(b, h)}, cari nilai ${K[0]}.`, `${K[0]} = ${a + c + h}`, [`${K[0]} − ${a} − ${c} = ${h}`, `${K[0]} = ${h} + ${a} + ${c}`, `${K[0]} = ${a + c + h}`]) : ixS(`Diberi ${ixU(b, a)} × ${ixU(b, K[0])} × ${b} = ${ixU(b, a + h + 1 + c)}, cari nilai ${K[0]}.`, `${K[0]} = ${h + c}`, [`${a} + ${K[0]} + 1 = ${a + h + 1 + c}`, `${K[0]} = ${a + h + 1 + c} − ${a} − 1`, `${K[0]} = ${h + c}`]); }
  const [u, v] = r.p([['m', 'n'], ['x', 'y'], ['h', 'k']]).map(ixI), a = r.i(5, 9), b = r.i(2, 4), d = r.i(1, a - 2), e = r.i(1, 5), h = r.i(1, 4);
  if (j === 'dua') return ixS(`Diberi ${ixU(u, a)}${ixU(v, K[0])} ÷ ${ixU(u, K[1])}${ixU(v, e)} = ${ixU(u, a - d)}${ixU(v, h)}, cari nilai ${K[0]} dan nilai ${K[1]}.`, `${K[0]} = ${e + h}, ${K[1]} = ${d}`, [`Bandingkan indeks bagi ${v}: ${K[0]} − ${e} = ${h}, maka ${K[0]} = ${e + h}`, `Bandingkan indeks bagi ${u}: ${a} − ${K[1]} = ${a - d}, maka ${K[1]} = ${d}`]);
  const c1 = r.i(2, 4), c2 = r.i(2, 6), f = r.i(1, 3), g = r.i(2, 5);
  return ixS(`Cari nilai ${K[0]}, ${K[1]} dan ${K[2]} dalam persamaan berikut.<br>${fr(`${c1 * c2}${ixU(u, a)}${ixU(v, b)} × ${u}${ixU(v, K[0])}`, `${K[1]}${ixU(u, f)}${ixU(v, 2)}`)} = ${c1}${ixU(u, K[2])}${ixU(v, g)}`, `${K[0]} = ${g + 2 - b}, ${K[1]} = ${c2}, ${K[2]} = ${a + 1 - f}`, [`Pekali: ${fr(c1 * c2, K[1])} = ${c1}, maka ${K[1]} = ${c2}`, `Indeks bagi ${v}: ${b} + ${K[0]} − 2 = ${g}, maka ${K[0]} = ${ixN(g + 2 - b)}`, `Indeks bagi ${u}: ${a} + 1 − ${f} = ${a + 1 - f}, maka ${K[2]} = ${a + 1 - f}`]);
};
const ixCari = (buat, ok) => { let o, z = 0; do { o = buat(); z++; } while (z < 4000 && !ok(o)); return o; };
const ixKecil = (o, n = 60, t = 14) => Math.abs(o.R.c[0]) <= n && o.R.c[1] <= n && Object.values(o.R.v).every(e => Math.abs(e[0]) <= t) && Object.keys(o.R.v).length > 0;
IX.pecahAlg = (r, i) => {
  const [u, v] = ixV2(r), e = (a = 1, b = 4) => r.i(a, b), j = ixPilih(['satu', 'dua', 'kosong'], r, i);
  const o = ixCari(() => (j === 'satu' ? ixRingkas([ixF(ixM(r.i(2, 4), { [u]: e(2), [v]: e() }), r.i(2, 3))], [ixF(ixM(r.i(2, 9), { [u]: e(), [v]: e() }))]) : j === 'dua' ? ixRingkas([ixF(ixM(1, { [u]: e(2, 5), [v]: e(2, 5) }), r.i(2, 4))], [ixF(ixM(1, { [u]: e(1, 3), [v]: e(1, 3) }), 2)]) : ixRingkas([ixF(ixM(r.i(1, 3), { [u]: e(2, 5), [v]: e(2, 5) }), 2), ixF(ixM(r.i(1, 4), { [u]: e(1, 3) }))], [ixF(ixM(r.i(2, 9), { [u]: e(), [v]: e() }))])), o => ixKecil(o, 30, 12) && Object.values(o.R.v).every(x => x[0] > 0) && Object.keys(o.R.v).length === 2);
  return ixSoal('Permudahkan ungkapan berikut.', o);
};
IX.pecahNom = r => {
  const [a, b] = r.p([['2', '3'], ['2', '5'], ['3', '5'], ['5', '7'], ['3', '11']]), e = (x = 1, y = 4) => r.i(x, y);
  const o = ixCari(() => ixRingkas([ixF(ixM(1, { [a]: e(), [b]: e() }), r.i(2, 3)), ...(r.i(0, 1) ? [ixF(ixM(1, { [a]: e(2, 5) }))] : [])], [ixF(ixM(1, { [a]: e(), [b]: e() }), r.i(2, 4))]), o => Object.keys(o.R.v).length === 2 && Object.values(o.R.v).some(x => x[0] < 0) && Object.values(o.R.v).every(x => Math.abs(x[0]) < 9));
  return ixSoal('Permudahkan yang berikut. Berikan jawapan dalam bentuk indeks positif.', o);
};
// nilai: item { s, pf: [[p, k], …], e: [a, b] } bermaksud (p^k …)^(a/b)
function ixNilai(atas, bawah, sebaris) {
  const tulis = b => b.map(x => x.s).join(' × '), E = !bawah.length ? tulis(atas) : sebaris ? `${tulis(atas)} ÷ ${bawah.map(x => x.s).join(' ÷ ')}` : fr(tulis(atas), tulis(bawah)), es = {}, W = [];
  const satu = (x, t) => { const h = x.pf.map(([p, k]) => { const e = ixQm([k, 1], x.e); (es[p] = es[p] || []).push({ v: e, t }); return ixU(p, e); }).join(' × '), b = x.pf.map(([p, k]) => ixU(p, k)).join(' × '), g = x.e[0] === 1 && x.e[1] === 1 ? b : ixU(x.pf.length > 1 || x.pf[0][1] > 1 ? `(${b})` : b, x.e); if (x.s !== h) W.push([x.s, g, h].filter((s, i, a) => !i || s !== a[i - 1]).join(' = ')); };
  atas.forEach(x => satu(x)); bawah.forEach(x => satu(x, 1));
  let n = [1, 1]; const hs = Object.keys(es).map(p => { const e = es[p].reduce((s, x) => ixQa(s, x.t ? ixNeg(x.v) : x.v), [0, 1]); if (e[1] !== 1) n = [NaN, 1]; else n = ixQm(n, e[0] < 0 ? [1, ixPw(+p, -e[0])] : [ixPw(+p, e[0]), 1]); return ixU(p, e); });
  if (Object.values(es).some(l => l.length > 1)) W.push(`${E} = ${Object.keys(es).map(p => (es[p].length > 1 ? ixU(p, ixSum(es[p])) : ixU(p, es[p][0].t ? ixNeg(es[p][0].v) : es[p][0].v))).join(' × ')}`);
  W.push(`${Object.values(es).some(l => l.length > 1) ? '' : E + ' '}= ${hs.join(' × ')}`, `= ${ixMix(...n)}`); return { E, n, work: W.filter((x, i) => !i || x !== W[i - 1]) };
}
const ixIt = (p, k, a, b, akar) => { const N = ixPw(p, k); return { s: akar ? ixRt(ixU(ixN(N), a), b) : ixU(ixN(N), [a, b]), pf: [[p, k]], e: ixQ(a, b), N, b }; };
const ixItR = (r, p, neg) => { const k = p === 2 ? r.p([2, 3, 4, 5, 6]) : p === 3 ? r.p([2, 3, 4, 5]) : p === 5 ? r.p([2, 3, 4]) : 2, b = r.p([2, 3, 4, 5, 6].filter(x => k % x === 0)), a = r.p([1, 1, 2, 3].filter(x => ixGcd(x, b) === 1)); return ixIt(p, k, neg ? -a : a, b, !neg && a === 1 && r.i(0, 1)); };
IX.nilaiOp = (r, i) => {
  const j = ixPilih(['baris', 'pecah'], r, i), [p, q] = r.p([[2, 3], [2, 5], [3, 5], [2, 7], [3, 7]]), bulat = (b, e) => ({ s: ixU(b, e), pf: [[b, 1]], e: [e, 1], N: b, b: 1 });
  const o = ixCari(() => { const A = [ixItR(r, p), j === 'baris' ? bulat(q, r.p([-1, -2, 2])) : ixItR(r, q, r.i(0, 1))], B = j === 'baris' ? (r.i(0, 1) ? [bulat(p, r.p([2, 3, -1, -2]))] : []) : [ixItR(r, p), bulat(q, r.i(1, 2))]; return Object.assign(ixNilai(A, B, j === 'baris'), { A: A.concat(B) }); }, o => o.n[0] && Math.max(...o.n) <= 200 && new Set(o.A.map(x => x.N + '/' + x.b)).size === o.A.length);
  return ixS(`Hitung nilai bagi ungkapan berikut.<br>${o.E}`, ixMix(...o.n), o.work);
};
IX.roda = r => {
  const p = r.p([2, 3, 5, 7]), k = r.p([6, 9, 12]), nm = ['a', 'b', 'c', 'd', 'e'], P = x => ixU(p, x);
  const L = ixShuf(r, [
    x => { const a = r.i(2, 5); return [`${P(x)} × ${P(a)}`, k - a, `x + ${a} = ${k}`]; }, x => { const c = k + r.i(2, 6); return [`${P(c)} ÷ ${P(x)}`, c - k, `${c} − x = ${k}`]; }, x => [ixU(`(${P(3)})`, x), k / 3, `3x = ${k}`], x => [fr(1, P(x)), -k, `−x = ${k}`],
    x => [ixU(`(${ixRt(p * p, 2)})`, x), k, `${ixRt(p * p, 2)} = ${p}, maka x = ${k}`], x => [ixU(`(${fr(1, p)})`, x), -k, `−x = ${k}`], x => [ixU(`(${P(x)})`, [3, 2]), k * 2 / 3, `${fr(3, 2)}x = ${k}`], x => [ixU(p * p * p, fr(x, 3)), k, `3 × ${fr('x', 3)} = ${k}`]
  ]).slice(0, 5).map((f, i) => { const v = ixI(nm[i]), [s, a, w] = f(v); return { v, s, a, w: w.replace(/x/g, v) }; });
  L.forEach(o => { o.h = o.s.split(o.v).join(`<b style="color:var(--gr)">${ixN(o.a)}</b>`); });
  return ixS(`Setiap ungkapan dalam gambar rajah mempunyai nilai yang sama dengan ${ixU(p, k)}. Cari nilai ${ixDan(L.map(o => o.v))}.`, L.map(o => `${o.v} = ${ixN(o.a)}`).join(', '), L.map(o => `${o.s}: ${o.w}${/maka/.test(o.w) ? '' : `, maka ${o.v} = ${ixN(o.a)}`}`), ixRoda(ixU(p, k), L.map(o => o.s)), ixRoda(ixU(p, k), L.map(o => o.h)));
};
IX.betulkan = (r, i) => {
  const j = ixPilih(['pek', 'sifar', 'neg', 'punca', 'ok1', 'darab', 'ok2'], r, i), v = ixI(r.p(IXV)), c = r.i(2, 3), a = r.i(2, 5), n = r.i(2, 4); let E, ok = false, J, W;
  if (j === 'pek') { E = [`(${c}${ixU(v, a)})<sup>${n}</sup>`, c + ixU(v, a * n)]; J = ixPw(c, n) + ixU(v, a * n); W = `Pekali ${c} juga mesti dikuasakan: ${ixU(c, n)} = ${ixPw(c, n)}.`; }
  else if (j === 'sifar') { const b = r.i(3, 99); E = [`${b}<sup>0</sup>`, '0']; J = '1'; W = `${ixU(ixI('a'), 0)} = 1 bagi ${ixI('a')} ≠ 0.`; }
  else if (j === 'neg') { const d = r.i(2, 9); E = [d + ixU(v, -a), fr(1, d + ixU(v, a))]; J = fr(d, ixU(v, a)); W = `Indeks −${a} ialah indeks bagi ${v} sahaja.`; }
  else if (j === 'punca') { const [N, , m, q] = r.p(IXMN); E = [ixU(ixN(N), [m, q]), ixU(`(${ixRt(ixN(N), m)})`, q)]; J = ixU(`(${ixRt(ixN(N), q)})`, m); W = `Penyebut ${q} ialah punca kuasa dan pengangka ${m} ialah kuasa.`; }
  else if (j === 'ok1') { const [u, w] = ixV2(r).map(ixI); ok = true; E = [ixU(`(${fr(u, w)})`, -a), ixU(`(${fr(w, u)})`, a)]; W = `Salingan bagi ${fr(u, w)} ialah ${fr(w, u)}.`; }
  else if (j === 'darab') { const m = r.i(3, 6), k = r.i(3, 6); E = [`${ixU(v, m)} × ${ixU(v, k)}`, ixU(v, m * k)]; J = ixU(v, m + k); W = `Indeks mesti ditambah: ${m} + ${k} = ${m + k}.`; }
  else { const m = r.i(2, 6); ok = true; E = [`${ixU(v, m)} ÷ ${ixU(v, m + a)}`, fr(1, ixU(v, a))]; W = `${m} − ${m + a} = −${a} dan ${ixU(v, -a)} = ${fr(1, ixU(v, a))}.`; }
  return ixS(`Tentukan sama ada persamaan berikut benar atau palsu. Jika palsu, tulis jawapan yang betul.<br>${E[0]} = ${E[1]}`, ok ? 'Benar' : `Palsu. ${E[0]} = ${J}`, [W, `${E[0]} = ${ok ? E[1] : J}`]);
};
const ixLin = ([a, b], v = '<i>x</i>') => (!a ? ixN(b) : a < 0 && b > 0 ? `${b} − ${a === -1 ? '' : -a}${v}` : (a === 1 ? '' : a === -1 ? '−' : ixN(a)) + v + (b ? (b < 0 ? ` − ${-b}` : ` + ${b}`) : ''));
// persamaan indeks: setiap sebutan { k: kuasa asas p, l: [a, b], t: bahagi, n: tulis sebagai nombor }
function ixPers(p, kiri, kanan) {
  const nm = o => { const B = ixPw(p, o.k); return o.n ? ixN(ixPw(p, o.l[1] * o.k)) : ixU(ixN(B), ixLin(o.l)); }, tk = o => ixU(p, ixLin([o.l[0] * o.k, o.l[1] * o.k]));
  const g = (L, f) => L.map((o, i) => (i ? (o.t ? ' ÷ ' : ' × ') : '') + f(o)).join(''), J = L => L.reduce(([a, b], o) => { const s = o.t ? -o.k : o.k; return [a + s * o.l[0], b + s * o.l[1]]; }, [0, 0]);
  const A = J(kiri), B = J(kanan), a = A[0] - B[0], b = B[1] - A[1], x = b / a, X = ixI('x'), E = `${g(kiri, nm)} = ${g(kanan, nm)}`, W = [];
  const E2 = `${g(kiri, tk)} = ${g(kanan, tk)}`; if (E2 !== E) W.push(E2);
  if (kiri.length > 1 || kanan.length > 1) W.push(`${ixU(p, ixLin(A))} = ${ixU(p, ixLin(B))}`);
  W.push(`${ixLin(A)} = ${ixLin(B)}`); if (A[1] || B[0]) { if (`${ixLin([a, 0])} = ${ixN(b)}` !== W[W.length - 1] && Math.abs(a) !== 1) W.push(`${ixLin([a, 0])} = ${ixN(b)}`); } W.push(`${X} = ${ixQs(ixQ(b, a))}`);
  return { E, x, q: ixQ(b, a), work: W.filter((w, i) => !i || w !== W[i - 1]) };
}
const ixPersOk = o => Number.isInteger(o.x) && Math.abs(o.x) <= 6 && o.x !== 0;
IX.persamaan = (r, i) => {
  const p = r.p([2, 3, 5]), mx = { 2: 7, 3: 5, 5: 4 }[p], j = ixPilih(['bahagi', 'tukar', 'satu', 'pecahan', 'dua'], r, i), o = ixCari(() => {
    if (j === 'bahagi') return ixPers(p, [{ k: 1, l: [0, r.i(4, 9)] }, { k: 1, l: [1, 0], t: 1 }], [{ k: 1, l: [0, r.i(2, mx)], n: 1 }]);
    if (j === 'tukar') return ixPers(p, [{ k: r.i(2, 3), l: [1, r.i(-2, 2)] }], [{ k: 1, l: [0, r.i(2, mx)], n: 1 }]);
    if (j === 'satu') return ixPers(p, [{ k: 1, l: [1, 0] }, { k: 1, l: [0, r.i(2, 6)] }], [{ k: 1, l: [0, r.p([0, 1, 2])], n: 1 }]);
    if (j === 'pecahan') return ixPers(p, [{ k: 1, l: [0, -r.i(2, 6)] }, { k: 1, l: [0, r.i(2, mx)], n: 1 }], [{ k: 1, l: [1, 0] }]);
    return ixPers(p, [{ k: 2, l: [1, 0] }, { k: 1, l: [0, r.i(1, 5)] }], [{ k: 1, l: [r.p([1, 3]), 0] }, ...(r.i(0, 1) ? [{ k: 1, l: [0, r.i(1, 4)] }] : [])]);
  }, ixPersOk);
  return ixS(`Hitung nilai ${ixI('x')} bagi persamaan berikut.<br>${o.E}`, `${ixI('x')} = ${ixN(o.x)}`, o.work);
};
IX.xy = r => {
  const [p, q] = r.p([[2, 3], [2, 5], [3, 5], [2, 7], [3, 7]]), a = r.i(2, 5), b = r.i(2, 5), c = r.i(1, 2), d = r.i(1, 2), V = ixPw(p, c) * ixPw(q, d), x = ixI('x'), y = ixI('y'), op = r.p([['+', a + c + b + d], ['−', a + c - b - d]]);
  return ixS(`Diberi ${fr(`${ixU(p, x)} × ${ixU(q, y)}`, `${ixU(p, a)} × ${ixU(q, b)}`)} = ${V}, tentukan nilai ${x} ${op[0]} ${y}.`, `${x} ${op[0]} ${y} = ${ixN(op[1])}`, [`${V} = ${ixU(p, c)} × ${ixU(q, d)}`, `${ixU(p, `${x} − ${a}`)} × ${ixU(q, `${y} − ${b}`)} = ${ixU(p, c)} × ${ixU(q, d)}`, `${x} − ${a} = ${c}, maka ${x} = ${a + c}`, `${y} − ${b} = ${d}, maka ${y} = ${b + d}`, `${x} ${op[0]} ${y} = ${a + c} ${op[0]} ${b + d} = ${ixN(op[1])}`]);
};
IX.mungkin = (r, i) => {
  const [a, b] = ['p', 'q'].map(ixI), m = ixI('m');
  if (i == null ? r.i(0, 1) : i % 2) { const S = r.i(6, 11), L = []; for (let y = 1; 2 * y < S; y++) L.push([S - y, y]); return ixS(`Diberi ${ixU(m, a)} × ${ixU(m, b)} = ${ixU(m, S)} dengan keadaan ${a} dan ${b} ialah integer positif dan ${a} &gt; ${b}.<br>Senaraikan semua nilai ${a} dan ${b} yang mungkin.`, L.map(([x, y]) => `${a} = ${x}, ${b} = ${y}`).join('<br>'), [`${a} + ${b} = ${S}`, `Senaraikan pasangan integer positif yang berjumlah ${S}, dengan ${a} &gt; ${b}.`]); }
  const S = r.p([12, 18, 20, 24, 30, 16, 28]), L = []; for (let y = 1; y * y < S; y++) if (S % y === 0) L.push([S / y, y]);
  return ixS(`Diberi (${ixU(m, a)})<sup>${b}</sup> = ${ixU(m, S)} dengan keadaan ${a} dan ${b} ialah integer positif dan ${a} &gt; ${b}.<br>Senaraikan semua nilai ${a} dan ${b} yang mungkin.`, L.map(([x, y]) => `${a} = ${x}, ${b} = ${y}`).join('<br>'), [`${a} × ${b} = ${S}`, `Cari pasangan faktor bagi ${S}, dengan ${a} &gt; ${b}.`]);
};
IX.silapKerja = (r, i) => {
  const N = r.p(IXNM), j = ixPilih(['pek', 'darab', 'pecahan', 'neg'], r, i), v = ixI(r.p(IXV)); let E, L, sl, B, sb;
  if (j === 'pek') { const c = r.i(2, 5), a = r.i(3, 5), n = r.i(2, 3), b = r.i(2, 5); E = `(${c}${ixU(v, a)})<sup>${n}</sup> ÷ ${ixU(v, b)}`; L = [`${c}${ixU(v, a * n)} ÷ ${ixU(v, b)}`, `${c}${ixU(v, a * n - b)}`]; sl = 1; sb = `Pekali ${c} juga mesti dikuasakan dengan ${n}.`; B = [`${ixPw(c, n)}${ixU(v, a * n)} ÷ ${ixU(v, b)}`, `${ixPw(c, n)}${ixU(v, a * n - b)}`]; }
  else if (j === 'darab') { const a = r.i(3, 6), b = r.i(3, 6), c = r.i(2, 5); E = `${ixU(v, a)} × ${ixU(v, b)} ÷ ${ixU(v, c)}`; L = [`${ixU(v, a * b)} ÷ ${ixU(v, c)}`, ixU(v, a * b - c)]; sl = 1; sb = `Indeks ${a} dan ${b} mesti ditambah, bukan didarab.`; B = [`${ixU(v, a + b)} ÷ ${ixU(v, c)}`, ixU(v, a + b - c)]; }
  else if (j === 'pecahan') { const [M, a, m, n] = r.p(IXMN.filter(x => x[1] * x[2] !== ixPw(x[1], x[2]))); E = ixU(ixN(M), [m, n]); L = [ixU(`(${ixRt(ixN(M), n)})`, m), ixU(a, m), a * m]; sl = 3; sb = `${ixU(a, m)} bermaksud ${Array(m).fill(a).join(' × ')}, bukan ${a} × ${m}.`; B = [ixU(`(${ixRt(ixN(M), n)})`, m), ixU(a, m), ixN(ixPw(a, m))]; }
  else { const c = r.i(2, 9), a = r.i(2, 5), n = r.i(1, 3); E = `${c}${ixU(v, n)} ÷ ${ixU(v, n + a)}`; L = [`${c}${ixU(v, -a)}`, fr(1, c + ixU(v, a))]; sl = 2; sb = `Indeks −${a} ialah indeks bagi ${v} sahaja. Pekali ${c} kekal sebagai pengangka.`; B = [`${c}${ixU(v, -a)}`, fr(c, ixU(v, a))]; }
  return ixS(ixJ(`Berikut ialah jalan kerja ${N} untuk ${j === 'pecahan' ? `menghitung nilai bagi ${E}` : `mempermudah ${E}`}.${L.map((x, k) => `<br>Langkah ${k + 1}: = ${x}`).join('')}`, 'Langkah yang manakah salah? Berikan sebab untuk jawapan anda.', 'Tulis jawapan yang betul.'), ixA(`Langkah ${sl}. ${sb}`, B[B.length - 1]), [sb, `${E} = ${B.join(' = ')}`]);
};
/* ---------- sukar ---------- */
IX.pecahK = (r, i) => {
  const [u, v] = ixV2(r), e = (a = 1, b = 4) => r.i(a, b), j = ixPilih(['neg', 'dua', 'punca'], r, i);
  const o = ixCari(() => {
    if (j === 'punca') { const n = r.p([2, 3]), c = ixPw(r.i(2, 3), n); return ixRingkas([ixF(ixM(c, { [u]: e(1, 4), [v]: n * e(1, 2) }), [1, n], true), ixF(ixM(e(1, 4), { [u]: ixQ(e(1, 5), n), [v]: e(1, 3) }))], [ixF(ixM(1, { [u]: e(1, 2), [v]: -e(1, 2) }))]); }
    if (j === 'neg') return ixRingkas([ixF(ixM(r.i(2, 4), { [u]: e(), [v]: e() }), 2), ixF(ixM(1, { [u]: e(1, 3), [v]: e(1, 3) }), -2)], [ixF(ixM(r.i(2, 6), { [u]: e(), [v]: e() }))]);
    return ixRingkas([ixF(ixM(r.i(2, 3), { [u]: e(), [v]: e() }), r.i(2, 3)), ixF(ixM(r.i(2, 5), { [u]: e(1, 3), [v]: e() }), 2)], [ixF(ixM(r.i(2, 9) * 2, { [u]: e(2, 7), [v]: e(2, 9) }))]);
  }, o => Object.keys(o.R.v).length === 2 && ixKecil(o, 40, 12) && (j === 'dua' ? o.R.c[1] === 1 && Object.values(o.R.v).every(x => x[0] > 0) : j === 'neg' ? Object.values(o.R.v).some(x => x[0] < 0) : Object.values(o.R.v).every(x => x[0] > 0)));
  return ixSoal(j === 'neg' ? 'Permudahkan ungkapan berikut. Berikan jawapan dalam bentuk indeks positif.' : 'Permudahkan ungkapan berikut.', o);
};
const ixKp = (N, pf, a, b) => ({ s: a === 1 && b === 2 ? ixRt(N, 2) : ixU(N, [a, b]), pf, e: [a, b] });
const IXTK = [
  () => ixNilai([ixKp(5, [[5, 1]], 1, 2), ixKp(20, [[2, 2], [5, 1]], 3, 2)], [ixKp(10, [[2, 1], [5, 1]], 1, 1)], 1),
  () => ixNilai([ixKp(12, [[2, 2], [3, 1]], 1, 3), ixKp(18, [[2, 1], [3, 2]], 4, 3)], [ixKp(9, [[3, 2]], 1, 1)], 1),
  () => ixNilai([ixKp(45, [[3, 2], [5, 1]], 1, 2), ixKp(8, [[2, 3]], 2, 3)], [ixKp(5, [[5, 1]], 1, 2)], 1),
  () => ixNilai([ixKp(6, [[2, 1], [3, 1]], 3, 2), ixKp(54, [[2, 1], [3, 3]], 1, 2)], [ixKp(3, [[3, 1]], 2, 1)], 1),
  () => ixNilai([ixKp(50, [[2, 1], [5, 2]], 1, 2), ixKp(2, [[2, 1]], 5, 2)], [ixKp(10, [[2, 1], [5, 1]], -1, 1)], 1),
  () => ixNilai([ixKp(28, [[2, 2], [7, 1]], 3, 2), ixKp(7, [[7, 1]], 1, 2)], [ixKp(14, [[2, 1], [7, 1]], 1, 1)], 1),
  () => ixNilai([ixKp(4, [[2, 2]], 1, 3), ixKp(250, [[2, 1], [5, 3]], 1, 3)], [ixKp(5, [[5, 1]], -2, 1)], 1),
  () => ixNilai([ixKp(3, [[3, 1]], 5, 2), ixKp(75, [[3, 1], [5, 2]], 1, 2)], [ixKp(15, [[3, 1], [5, 1]], 1, 1)], 1)
];
IX.tanpaKal = (r, i) => { const o = ixPilih(IXTK, r, i)(); return ixS(`Hitung nilai bagi ${o.E} tanpa menggunakan kalkulator.`, ixMix(...o.n), ['Tukar setiap asas kepada faktor perdana.'].concat(o.work)); };
IX.ganti = r => {
  const [m, n, A, B, C, c1, c2, c3] = r.p([[2, -3, 27, 64, 16, [2, 3], [1, 3], [-3, 4]], [4, -2, 8, 25, 16, [4, 3], [1, 2], [-1, 4]], [1, -2, 125, 49, 9, [1, 3], [1, 2], [-1, 1]], [2, -2, 64, 36, 81, [2, 3], [1, 2], [-1, 2]], [4, -2, 27, 9, 81, [4, 3], [1, 2], [-1, 4]], [2, -3, 125, 8, 81, [2, 3], [1, 3], [-3, 4]]]), M = ixI('m'), K = ixI('n');
  const nl = (N, [a, b]) => Math.round(Math.pow(ixAkar(N, b), Math.abs(a))), a = nl(A, c1), b = nl(B, c2), d = nl(C, c3);
  return ixS(`Diberi ${M} = ${m} dan ${K} = ${ixN(n)}. Hitung nilai bagi ungkapan berikut.<br>${ixU(A, fr(M, 3))} × ${ixU(B, '−' + fr(1, K))} ÷ ${ixU(C, fr(K, '2' + M))}`, ixN(a * b * d), [`${ixU(A, fr(m, 3))} = ${a}`, `−${fr(1, K)} = ${ixQs(c2)}, maka ${ixU(B, c2)} = ${b}`, `${fr(K, '2' + M)} = ${ixQs(c3)}, maka ${ixU(C, c3)} = ${fr(1, d)}`, `${a} × ${b} ÷ ${fr(1, d)} = ${a} × ${b} × ${d} = ${ixN(a * b * d)}`]);
};
IX.persK = (r, i) => {
  const p = r.p([2, 3, 5]), j = ixPilih(['tiga', 'bawah', 'dua'], r, i), o = ixCari(() => {
    if (j === 'tiga') return ixPers(p, [{ k: 1, l: [1, 0] }, { k: r.i(2, 3), l: [1, r.i(-3, 5)] }, { k: 1, l: [0, r.i(2, 7)], t: 1 }], [{ k: 1, l: [0, 0], n: 1 }]);
    if (j === 'bawah') return ixPers(p, [{ k: 2, l: [1, 0] }, { k: 1, l: [0, r.i(2, 3)], t: 1, n: 1 }], [{ k: r.p([1, 3]), l: [-1, r.i(0, 3)] }]);
    return ixPers(p, [{ k: r.i(1, 2), l: [0, 1], n: 1 }, { k: 3, l: [1, r.i(-2, 2)] }], [{ k: 2, l: [r.i(1, 2), r.i(-3, 3)] }]);
  }, ixPersOk);
  return ixS(`Hitung nilai ${ixI('x')} bagi persamaan berikut.<br>${o.E}`, `${ixI('x')} = ${ixN(o.x)}`, o.work.concat(`Semak jawapan dengan menggantikan ${ixI('x')} = ${ixN(o.x)} ke dalam persamaan asal.`));
};
IX.kuadratik = r => {
  let a, b; do { a = r.i(1, 6); b = r.i(1, 7); } while (a === b || a * b > 24);
  const p = r.p([2, 3, 5]), B = b - a, c = a * b, x = ixI('x'), x2 = `<i>x</i>²`, V = ixPw(p, c) <= 3125 && r.i(0, 1) ? ixN(ixPw(p, c)) : ixU(p, c), bx = ixLin([Math.abs(B), 0]);
  return ixS(`Hitung nilai-nilai ${x} yang mungkin bagi persamaan berikut.<br>${ixU(p, x2)} ${B > 0 ? '×' : '÷'} ${ixU(p, bx)} = ${V}`, `${x} = ${a} atau ${x} = −${b}`, (V !== ixU(p, c) ? [`${V} = ${ixU(p, c)}`] : []).concat([`${ixU(p, `${x2} ${B > 0 ? '+' : '−'} ${bx}`)} = ${ixU(p, c)}`, `${x2} ${B > 0 ? '+' : '−'} ${bx} = ${c}`, `${x2} ${B > 0 ? '+' : '−'} ${bx} − ${c} = 0`, `(${x} − ${a})(${x} + ${b}) = 0`, `${x} = ${a} atau ${x} = −${b}`]));
};
IX.serentak = (r, i) => {
  const N = r.p([['Danish', 'Ravi'], ['Li Wen', 'Aisyah'], ['Kavitha', 'Hafiz']]);
  if (i == null ? r.i(0, 1) : i % 2 === 0) {
    const [m, n] = ['m', 'n'].map(ixI), k = r.i(2, 3), p = r.p([2, 3, 5]), q = r.p([2, 3, 5, 7].filter(x => x !== p)); let a, b; do { a = r.i(1, 5); b = r.i(-2, 4); } while (a - b < 1 || k * a + b < 2 || a - b > 4 || b === 0); const S = k * a + b, D = a - b;
    return ixS(`Selesaikan persamaan serentak berikut.<br>${ixU(ixPw(p, k), m)} × ${ixU(p, n)} = ${ixU(p, S)} dan ${ixU(q, m)} ÷ ${ixU(q, n)} = ${ixN(ixPw(q, D))}`, `${m} = ${a}, ${n} = ${ixN(b)}`, [`${ixU(p, `${k}${m} + ${n}`)} = ${ixU(p, S)}, maka ${k}${m} + ${n} = ${S} … (1)`, `${ixU(q, `${m} − ${n}`)} = ${ixU(q, D)}, maka ${m} − ${n} = ${D} … (2)`, `(1) + (2): ${k + 1}${m} = ${S + D}, maka ${m} = ${a}`, `Gantikan ${m} = ${a} ke dalam (2): ${a} − ${n} = ${D}, maka ${n} = ${ixN(b)}`]);
  }
  // p^a (p^b)^x = (p^c)^y dan q^d (q^e)^x = (q^f)^y
  const [p, a, b, c, q, d, e, f, x, y] = r.p([[2, 1, 1, 2, 3, 1, 1, 2, 0, 0], [2, 2, 1, 3, 3, 1, 2, 3, 0, 0], [3, 1, 1, 2, 2, 2, 2, 3, 0, 0], [5, 1, 1, 2, 2, 1, 2, 3, 0, 0], [2, 3, 2, 3, 3, 1, 1, 2, 0, 0], [3, 2, 1, 2, 2, 3, 1, 2, 0, 0], [2, 4, 1, 3, 3, 2, 1, 2, 0, 0]].map(t => { const [, a, b, c, , d, e, f] = t, D = -b * f + e * c, X = (a * f - d * c) / D, Y = (a * e - b * d) / D; return t.slice(0, 8).concat(X, Y); }).filter(t => Number.isInteger(t[8]) && Number.isInteger(t[9]) && t[8] > 0 && t[9] > 0)), X = ixI('x'), Y = ixI('y'), pk = (k, v) => (k === 1 ? '' : k) + v;
  return ixS(ixJ(`${N[0]} dan ${N[1]} menjalankan dua uji kaji untuk menentukan hubungan antara pemboleh ubah ${X} dengan ${Y}. ${N[0]} memperoleh persamaan ${ixPw(p, a)}(${ixU(ixPw(p, b), X)}) = ${ixU(ixPw(p, c), Y)} manakala ${N[1]} memperoleh persamaan ${ixPw(q, d)}(${ixU(ixPw(q, e), X)}) = ${ixU(ixPw(q, f), Y)}.<br>Hitung nilai ${X} dan nilai ${Y} yang memuaskan kedua-dua persamaan itu.`), `${X} = ${x}, ${Y} = ${y}`, [`${ixU(p, `${a} + ${pk(b, X)}`)} = ${ixU(p, c + Y)}, maka ${a} + ${pk(b, X)} = ${c + Y} … (1)`, `${ixU(q, `${d} + ${pk(e, X)}`)} = ${ixU(q, f + Y)}, maka ${d} + ${pk(e, X)} = ${f + Y} … (2)`, b === 1 ? `Daripada (1): ${X} = ${c + Y} − ${a}` : `Daripada (2): ${X} = ${f + Y} − ${d}`, b === 1 ? `Gantikan ke dalam (2): ${d} + ${e === 1 ? `(${c + Y} − ${a})` : `${e}(${c + Y} − ${a})`} = ${f + Y}, maka ${Y} = ${y}` : `Gantikan ke dalam (1): ${a} + ${b}(${f + Y} − ${d}) = ${c + Y}, maka ${Y} = ${y}`, `${X} = ${b === 1 ? `${c}(${y}) − ${a}` : `${f}(${y}) − ${d}`} = ${x}`]);
};
IX.persX = r => {
  const [s, t, k] = r.p([[3, 4, 3], [2, 5, 2], [15, 1, 1], [3, 2, 2], [2, 3, 3], [4, 3, 2], [5, 2, 2], [12, 1, 1], [1, 2, 3]]), q = r.p([2, 3]), a = r.p([1, 2].filter(z => z < q)), g = r.p([1, 1, 2]), A = ixPw(t, k) * g, B = ixPw(s, k) * g, X = ixI('x'), e1 = ixQ(a, q), e2 = ixQa(e1, [-k, 1]), pk = (c, e) => (c === 1 ? '' : c) + ixU(X, e);
  return ixS(`Diberi ${X} &gt; 0. Hitung nilai ${X} bagi persamaan berikut.<br>${pk(A, e1)} = ${pk(B, e2)}`, `${X} = ${ixMix(s, t)}`, [`${fr(ixU(X, e1), ixU(X, e2))} = ${fr(B, A)}`, `${ixU(X, `${ixQs(e1)} − (${ixQs(e2)})`)} = ${ixQs(ixQ(B, A))}`].concat(k > 1 ? [`${ixU(X, k)} = ${ixQs(ixQ(B, A))} = ${t === 1 ? ixU(s, k) : ixU(`(${fr(s, t)})`, k)}`] : [], [`${X} = ${ixMix(s, t)}`]));
};
IX.tunjuk = r => {
  const [b, k, s] = r.p([[3, 2, -1], [2, 3, 1], [5, 1, -1], [2, 4, -1], [3, 2, 1], [5, 2, -1], [7, 1, 1], [3, 3, -1], [2, 3, -1], [4, 2, 1], [6, 1, -1]]), n = ixI('n'), C = ixPw(b, k) + s, o = s < 0 ? '−' : '+', E = `${ixU(b, `${n} + ${k}`)} ${o} ${ixU(b, n)}`;
  return ixS(`Tunjukkan bahawa ${E} boleh dibahagi tepat dengan ${C} bagi semua integer positif ${n}.`, `${E} = ${C}(${ixU(b, n)}), maka ${E} boleh dibahagi tepat dengan ${C}.`, [`${ixU(b, `${n} + ${k}`)} = ${ixU(b, n)} × ${ixU(b, k)} = ${ixPw(b, k)}(${ixU(b, n)})`, `${E} = ${ixPw(b, k)}(${ixU(b, n)}) ${o} ${ixU(b, n)}`, `= (${ixPw(b, k)} ${o} 1)(${ixU(b, n)})`, `= ${C}(${ixU(b, n)})`]);
};
const ixRM = v => { const s = v.toFixed(2).split('.'); return 'RM' + ixN(s[0]) + '.' + s[1]; };
const IXK2 = [
  r => { const [a, b, k] = r.p([[30, 1.1, 4], [24, 1.2, 4], [28, 1.15, 5], [26, 1.25, 3]]), t1 = a * Math.pow(b, k), t2 = t1 * b; return [ixJ(`${r.p(['Mei Ling', 'Suhana', 'Prakash'])} memanaskan sejenis logam di makmal. Suhu logam itu, ${ixI('T')} °C, selepas dipanaskan selama ${ixI('m')} saat diberi oleh persamaan ${ixI('T')} = ${a}(${b})<sup>${ixI('m')}</sup>.`, 'Nyatakan suhu asal, dalam °C, logam itu.', `Hitung beza suhu, dalam °C, antara saat ke-${k} dengan saat ke-${k + 1}. Berikan jawapan betul kepada darjah Celsius terdekat.`), ixA(`${a} °C`, `${Math.round(t2 - t1)} °C`), [`(a) Apabila ${ixI('m')} = 0, ${ixI('T')} = ${a}(${b})<sup>0</sup> = ${a}(1) = ${a}`, `(b) ${ixI('m')} = ${k}: ${ixI('T')} = ${a}(${b})<sup>${k}</sup> ≈ ${t1.toFixed(2)}`, `${ixI('m')} = ${k + 1}: ${ixI('T')} = ${a}(${b})<sup>${k + 1}</sup> ≈ ${t2.toFixed(2)}`, `Beza suhu = ${t2.toFixed(2)} − ${t1.toFixed(2)} ≈ ${Math.round(t2 - t1)} °C`]]; },
  r => { const [N, H, p, q, n] = r.p([['Encik Azlan', 64000, 7, 8, 4], ['Puan Devi', 72000, 9, 10, 5], ['Encik Wong', 58000, 8, 9, 6], ['Puan Salina', 90000, 5, 6, 5]]), v = H * Math.pow(p / q, n), x = ixI('n'); return [ixJ(`${N} membeli sebuah kereta dengan harga RM${ixN(H)}. Nilai kereta itu, dalam RM, selepas ${x} tahun dihitung dengan menggunakan formula ${ixN(H)}${ixU(`(${fr(p, q)})`, x)}.`, `Hitung nilai kereta itu selepas ${n} tahun. Berikan jawapan betul kepada RM yang terdekat.`, `Adakah nilai kereta itu masih melebihi separuh harga asalnya selepas ${n} tahun? Berikan sebab untuk jawapan anda.`), ixA(`RM${ixN(Math.round(v))}`, v > H / 2 ? `Ya. Nilai di (a) lebih daripada RM${ixN(H / 2)}.` : `Tidak. Nilai di (a) kurang daripada RM${ixN(H / 2)}.`), [`(a) Nilai = ${ixN(H)}${ixU(`(${fr(p, q)})`, n)}`, `= RM${ixN(v.toFixed(2))}`, `≈ RM${ixN(Math.round(v))}`, `(b) Separuh harga asal = RM${ixN(H)} ÷ 2 = RM${ixN(H / 2)}`]]; },
  r => { const [N, W, f, y] = r.p([['Puan Kamala', 20000, 3, 4], ['Encik Faizal', 15000, 2.5, 5], ['Puan Chew', 40000, 3.5, 4], ['Encik Ganesan', 30000, 2.8, 4]]), g = ixDec(Math.round(1000 + f * 10), 3), v = W * Math.pow(1 + f / 100, y), t = ixI('t'); return [ixJ(`${N} menyimpan RM${ixN(W)} di sebuah bank pada 1 Januari 2027 dengan kadar faedah ${f}% setahun. Selepas ${t} tahun, jumlah simpanannya, dalam RM, ialah ${ixN(W)}(${g})<sup>${t}</sup>. ${N} tidak mengeluarkan wang simpanan itu.`, `Hitung jumlah simpanan ${N} pada 1 Januari ${2027 + y}.`, 'Berapakah jumlah faedah yang diperoleh dalam tempoh itu?'), ixA(ixRM(v), ixRM(+v.toFixed(2) - W)), [`(a) ${t} = ${2027 + y} − 2027 = ${y}`, `Jumlah simpanan = ${ixN(W)}(${g})<sup>${y}</sup> = ${ixRM(v)}`, `(b) Jumlah faedah = ${ixRM(v)} − RM${ixN(W)} = ${ixRM(+v.toFixed(2) - W)}`]]; },
  r => { const [A, t, k] = r.p([[50, 4, 7], [25, 5, 8], [200, 3, 6], [150, 4, 6]]), T = ixI('t'), N = ixI('N'); return [ixJ(`Bilangan bakteria, ${N}, di dalam sebuah piring kaca selepas ${T} jam diberi oleh ${N} = ${A}(2<sup>${T}</sup>).`, `Hitung bilangan bakteria selepas ${t} jam.`, `Selepas berapa jamkah bilangan bakteria menjadi ${ixN(A * ixPw(2, k))}?`), ixA(ixN(A * ixPw(2, t)), `${k} jam`), [`(a) ${N} = ${A}(${ixU(2, t)}) = ${A} × ${ixPw(2, t)} = ${ixN(A * ixPw(2, t))}`, `(b) ${A}(2<sup>${T}</sup>) = ${ixN(A * ixPw(2, k))}`, `2<sup>${T}</sup> = ${ixPw(2, k)} = ${ixU(2, k)}`, `${T} = ${k}`]]; },
  r => { const [A, j, k] = r.p([[80, 4, 4], [96, 6, 5], [160, 5, 4], [200, 6, 3]]), n = ixI('n'), h = A / ixPw(2, k); return [ixJ(`Selepas seorang pesakit mengambil ${A} mg ubat, jisim ubat di dalam badannya menjadi separuh setiap ${j} jam. Jisim ubat yang tinggal, dalam mg, selepas ${n} kali tempoh ${j} jam ialah ${A} × ${ixU(2, `−${n}`)}.`, `Hitung jisim ubat, dalam mg, yang tinggal selepas ${2 * j} jam.`, `Selepas berapa jamkah jisim ubat yang tinggal menjadi ${ixN(h)} mg?`), ixA(`${A / 4} mg`, `${k * j} jam`), [`(a) ${2 * j} jam = 2 × ${j} jam, maka ${n} = 2`, `${A} × 2<sup>−2</sup> = ${A} × ${fr(1, 4)} = ${A / 4} mg`, `(b) ${A} × ${ixU(2, `−${n}`)} = ${ixN(h)}`, `${ixU(2, `−${n}`)} = ${fr(ixN(h), A)} = ${fr(1, ixPw(2, k))} = ${ixU(2, -k)}`, `${n} = ${k}`, `Masa = ${k} × ${j} jam = ${k * j} jam`]]; },
  r => { const [a, b, c, d, e] = r.p([[5, 1, 3, 2, 5], [4, 2, 5, 1, 6], [4, 1, 3, 2, 4], [6, 1, 4, 1, 7]]), P = (x, y) => `${ixU(2, x)} × ${ixU(3, y)}`; return [ixJ(`Sebuah kebun sayur berbentuk segi empat tepat mempunyai panjang ${P(a, b)} m dan lebar ${P(c, d)} m.`, 'Hitung luas, dalam m², kebun itu. Berikan jawapan dalam bentuk indeks.', `Sebungkus baja cukup untuk kawasan seluas ${ixU(2, e)} m². Berapakah bilangan bungkusan baja yang diperlukan untuk seluruh kebun itu?`), ixA(`(${P(a + c, b + d)}) m²`, `${ixN(ixPw(2, a + c - e) * ixPw(3, b + d))} bungkus`), [`(a) Luas = ${P(a, b)} × ${P(c, d)}`, `= ${ixU(2, `${a} + ${c}`)} × ${ixU(3, `${b} + ${d}`)}`, `= ${P(a + c, b + d)}`, `(b) (${P(a + c, b + d)}) ÷ ${ixU(2, e)} = ${P(a + c - e, b + d)}`, `= ${ixPw(2, a + c - e)} × ${ixPw(3, b + d)} = ${ixN(ixPw(2, a + c - e) * ixPw(3, b + d))}`]]; },
  r => { const [p, k] = r.p([[2, 12], [3, 6], [2, 15], [5, 6], [2, 9]]), s = k / 3; return [ixJ(`Isi padu sebuah kotak berbentuk kubus ialah ${ixU(p, k)} cm³.`, 'Hitung panjang sisi, dalam cm, kotak itu.', 'Hitung jumlah luas permukaan, dalam cm², kotak itu.'), ixA(`${ixU(p, s) + ' = '}${ixPw(p, s)} cm`, `${ixN(6 * ixPw(p, 2 * s))} cm²`), [`(a) Panjang sisi = ${ixRt(ixU(p, k), 3)} = ${ixU(`(${ixU(p, k)})`, [1, 3])}`, `= ${ixU(p, s)} = ${ixPw(p, s)} cm`, `(b) Jumlah luas permukaan = 6 × ${ixU(`(${ixU(p, s)})`, 2)}`, `= 6 × ${ixU(p, 2 * s)} = 6 × ${ixN(ixPw(p, 2 * s))} = ${ixN(6 * ixPw(p, 2 * s))} cm²`]]; },
  r => { const [a, b, g] = r.p([[22, 35, 32], [23, 36, 64], [21, 34, 16], [22, 37, 128]]); return [ixJ(`Sebuah pemacu pena berkapasiti ${g} GB, iaitu ${ixU(2, b)} bait. Saiz setiap gambar yang akan disimpan di dalamnya ialah ${ixU(2, a)} bait.`, 'Hitung bilangan maksimum gambar yang boleh disimpan. Berikan jawapan dalam bentuk indeks.', `${r.p(['Nurin', 'Jeffrey', 'Arvind'])} mempunyai ${ixN(ixPw(2, b - a) - 192)} keping gambar. Berapakah bilangan gambar yang masih boleh ditambah?`), ixA(`${ixU(2, b - a)} keping`, '192 keping'), [`(a) ${ixU(2, b)} ÷ ${ixU(2, a)} = ${ixU(2, `${b} − ${a}`)} = ${ixU(2, b - a)}`, `(b) ${ixU(2, b - a)} = ${ixN(ixPw(2, b - a))}`, `${ixN(ixPw(2, b - a))} − ${ixN(ixPw(2, b - a) - 192)} = 192`]]; }
];
IX.k12 = (r, i) => ixS(...ixPilih(IXK2, r, i)(r));

/* =================== GEN / WG / WSPLAN =================== */
const ixGen = (...k) => k.map(n => () => IX[n](ixRG));
const GEN = {
  '1.1': { m: ixGen('tulis', 'kembang', 'asasIndeks', 'nilai', 'keIndeks', 'benar'), s: ixGen('keIndeks2', 'tigaAsas', 'silap', 'cari', 'susun', 'tangga'), k: ixGen('k11', 'k11', 'k11', 'digit', 'terkecil', 'sendiri') },
  '1.2': { m: ixGen('darab', 'darabAlg', 'darabDua', 'bahagi', 'kuasa', 'benarKuasa', 'positif', 'negatif', 'nilaiNeg', 'punca', 'nilaiPunca', 'nilaiMN'), s: ixGen('jadualMN', 'kotak', 'pecahAlg', 'pecahNom', 'nilaiOp', 'roda', 'betulkan', 'persamaan', 'xy', 'mungkin', 'silapKerja'), k: ixGen('k12', 'k12', 'k12', 'pecahK', 'tanpaKal', 'ganti', 'persK', 'kuadratik', 'serentak', 'persX', 'tunjuk') }
};
const WG = {};
Object.keys(IX).forEach(n => { WG[n] = i => IX[n](ixRW, i); });
const WSPLAN = {
  '1.1': [['m', 'tulis', 5], ['m', 'kembang', 3], ['m', 'asasIndeks', 2], ['m', 'nilai', 5], ['m', 'keIndeks', 3], ['m', 'benar', 4], ['s', 'keIndeks2', 4], ['s', 'tigaAsas', 2], ['s', 'silap', 3], ['s', 'cari', 3], ['s', 'susun', 2], ['s', 'tangga', 2], ['k', 'k11', 7], ['k', 'digit', 1], ['k', 'terkecil', 1], ['k', 'sendiri', 1]],
  '1.2': [['m', 'darab', 3], ['m', 'darabAlg', 3], ['m', 'darabDua', 3], ['m', 'bahagi', 4], ['m', 'kuasa', 5], ['m', 'benarKuasa', 2], ['m', 'positif', 4], ['m', 'negatif', 3], ['m', 'nilaiNeg', 1], ['m', 'punca', 3], ['m', 'nilaiPunca', 2], ['m', 'nilaiMN', 3], ['s', 'jadualMN', 1], ['s', 'kotak', 3], ['s', 'pecahAlg', 3], ['s', 'pecahNom', 2], ['s', 'nilaiOp', 3], ['s', 'roda', 1], ['s', 'betulkan', 4], ['s', 'persamaan', 4], ['s', 'xy', 1], ['s', 'mungkin', 1], ['s', 'silapKerja', 2], ['k', 'pecahK', 2], ['k', 'tanpaKal', 2], ['k', 'ganti', 1], ['k', 'persK', 2], ['k', 'kuadratik', 1], ['k', 'serentak', 2], ['k', 'persX', 1], ['k', 'tunjuk', 1], ['k', 'k12', 8]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// w: kesilapan lazim, lebih(k): pilihan tambahan hanya jika kurang daripada tiga
function ixMcq(q, ans, w, lebih) {
  const A = String(ans), seen = new Set([A]), o = [];
  for (const c of shuffle(w.map(String))) { if (seen.has(c)) continue; seen.add(c); o.push(c); if (o.length === 3) break; }
  for (let k = 1; o.length < 3 && k < 60; k++) { const c = String(lebih(k)); if (!seen.has(c)) { seen.add(c); o.push(c); } }
  const opts = shuffle([A, ...o]); return { type: 'mcq', q, fig: '', opts, c: opts.indexOf(A) };
}
const ixDek = v => k => ixN(v + (k % 2 ? 1 : -1) * Math.ceil(k / 2));
const CQGEN = {
  tatatanda: L => {
    if (L === 0) { let b; do b = ixAsas(ixRG, pick(['int', 'var', 'neg', 'pec'])); while (b.j === 'int' && b.a > 7); let n; do n = ri(3, 5); while (n === b.a || b.a === 2 && n === 4); return ixMcq(`${Array(n).fill(b.m).join(' × ')} =`, ixU(b.p, n), [b.j === 'var' || b.j === 'int' ? `${n}${b.j === 'int' ? ' × ' : ''}${b.v}` : `${n} × ${b.p}`, ixU(b.p, n + 1), ixU(b.p, n - 1)]); }
    if (L === 1) { const [a, n] = pick([[2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [4, 3], [5, 3], [10, 3], [6, 3], [7, 2], [9, 2]]), g = pick([1, 1, -1]), v = ixPw(g * a, n), E = g < 0 ? `(−${a})<sup>${n}</sup>` : ixU(a, n); return ixMcq(`Nilai bagi ${E} ialah`, ixN(v), [ixN(g * a * n), ixN(-v), ixN(ixPw(g * a, n - 1))], ixDek(v)); }
    if (ri(0, 1)) { const [a, n] = pick([[2, 7], [3, 5], [5, 4], [4, 4], [2, 9], [6, 3], [7, 3], [3, 6]]), V = ixN(ixPw(a, n)); return ixMcq(`Diberi ${ixU(a, ixI('n'))} = ${V}. Nilai ${ixI('n')} ialah`, n, [n + 1, n - 1, n + 2, n - 2]); }
    const a = ri(2, 5), n = pick([2, 4]), v = ixPw(a, n); return ixMcq(`Nilai bagi −${ixU(a, n)} ialah`, ixN(-v), [ixN(v), ixN(-a * n), ixN(a * n)], ixDek(-v));
  },
  darabBahagi: L => {
    const v = ixI(pick(IXV)); let m, n; do { m = ri(2, 7); n = ri(2, 6); } while (m === n || m * n === m + n);
    if (L === 0) { if (ri(0, 1)) return ixMcq(`${ixU(v, m)} × ${ixU(v, n)} =`, ixU(v, m + n), [ixU(v, m * n), ixU(v, Math.abs(m - n)), '2' + ixU(v, m + n)]); const M = m * n; return ixMcq(`${ixU(v, M)} ÷ ${ixU(v, n)} =`, ixU(v, M - n), [ixU(v, m), ixU(v, M + n), ixU(v, M * n)]); }
    if (L === 1) { const c = ri(2, 5), d = ri(2, 5) + (c === 2 ? 1 : 0); if (ri(0, 1)) return ixMcq(`${c}${ixU(v, m)} × ${d}${ixU(v, n)} =`, c * d + ixU(v, m + n), [c + d + ixU(v, m + n), c * d + ixU(v, m * n), c + d + ixU(v, m * n)]); const M = m + n; return ixMcq(`${c * d}${ixU(v, M)} ÷ ${d}${ixU(v, n)} =`, c + ixU(v, m), [c * d - d + ixU(v, m), c + ixU(v, M + n), c * d - d + ixU(v, M + n)]); }
    const [x, y] = ixV2(ixRG).map(ixI), a = ri(3, 6), b = ri(2, 5), c = ri(1, 2), d = ri(1, b - 1), e = ri(2, 4); return ixMcq(`${fr(`${ixU(x, a)}${ixU(y, b)} × ${ixU(x, e)}`, `${ixU(x, c)}${ixU(y, d)}`)} =`, ixU(x, a + e - c) + ixU(y, b - d), [ixU(x, a * e - c) + ixU(y, b - d), ixU(x, a + e + c) + ixU(y, b + d), ixU(x, a - c) + ixU(y, b - d)], k => ixU(x, a + e - c + k) + ixU(y, b - d));
  },
  kuasaSifar: L => {
    const v = ixI(pick(IXV)); let m, n; do { m = ri(2, 6); n = ri(2, 4); } while (m === 2 && n === 2);
    if (L === 0) { if (ri(0, 2)) return ixMcq(`(${ixU(v, m)})<sup>${n}</sup> =`, ixU(v, m * n), [ixU(v, m + n), n + ixU(v, m), ixU(v, m * n + 1)]); const a = ri(3, 99); return ixMcq(`Nilai bagi ${a}<sup>0</sup> ialah`, 1, [0, a, 10, `−${a}`].slice(0, 4)); }
    if (L === 1) { if (ri(0, 1)) { const [a, k] = pick([[2, 3], [3, 2], [5, 2], [2, 5], [4, 2], [10, 2], [6, 2], [2, 4], [3, 3]]), P = ixPw(a, k); return ixMcq(`Nilai bagi ${ixU(a, -k)} ialah`, fr(1, P), [`−${P}`, `−${a * k}`, `−${fr(1, P)}`].concat(a * k === P ? [] : fr(1, a * k))); } const c = ri(2, 5), k = ri(2, 3); return ixMcq(`(${c}${ixU(v, m)})<sup>${k}</sup> =`, ixPw(c, k) + ixU(v, m * k), [c + ixU(v, m * k), c * k === ixPw(c, k) ? ixPw(c, k) + 1 + ixU(v, m * k) : c * k + ixU(v, m * k), ...(m * k === m + k ? [] : [ixPw(c, k) + ixU(v, m + k)])], j => ixPw(c, k) + ixU(v, m * k + j)); }
    if (ri(0, 1)) { const c = ri(2, 9), k = ri(2, 6); return ixMcq(`${c}${ixU(v, -k)} =`, fr(c, ixU(v, k)), [fr(1, c + ixU(v, k)), `−${c}${ixU(v, k)}`, fr(ixU(v, k), c)]); }
    const [p, q] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6]]); return ixMcq(`Nilai bagi (${fr(p, q)})<sup>−2</sup> ialah`, fr(q * q, p * p), [fr(p * p, q * q), `−${fr(p * p, q * q)}`, fr(2 * q, 2 * p)]);
  },
  pecahan: L => {
    if (L === 0) { const [N, n, a] = pick([[4, 2, 2], [9, 2, 3], [16, 2, 4], [25, 2, 5], [36, 2, 6], [49, 2, 7], [64, 2, 8], [81, 2, 9], [8, 3, 2], [27, 3, 3], [64, 3, 4], [125, 3, 5], [16, 4, 2], [81, 4, 3], [1000, 3, 10]]); return ixMcq(`Nilai bagi ${ixU(ixN(N), [1, n])} ialah`, a, [ixMix(N, n), ixN(N * n), a * n, a + 1].filter(x => String(x) !== String(a)), ixDek(a)); }
    if (L === 1) { const [N, a, m, n] = pick(IXMN.filter(x => ixPw(x[1], x[2]) < 300 && x[1] * x[2] !== ixPw(x[1], x[2]))); return ixMcq(`Nilai bagi ${ixU(ixN(N), [m, n])} ialah`, ixPw(a, m), [a * m, a, ixPw(a, m + 1), ixMix(N * m, n)].filter(x => String(x) !== String(ixPw(a, m)))); }
    const p = pick([2, 3, 5]), o = ixCari(() => (ri(0, 1) ? ixPers(p, [{ k: 1, l: [1, ri(-3, 3)] }], [{ k: 1, l: [0, ri(2, p === 2 ? 6 : 3)], n: 1 }]) : ixPers(p, [{ k: 2, l: [1, 0] }], [{ k: 1, l: [0, 2 * ri(1, 2)], n: 1 }])), ixPersOk); return ixMcq(`Diberi ${o.E}. Nilai ${ixI('x')} ialah`, ixN(o.x), [ixN(o.x + 1), ixN(o.x - 1), ixN(-o.x), ixN(o.x + 2)]);
  }
};
const CQT = { tatatanda: 'Tatatanda indeks', darabBahagi: 'Hukum darab & bahagi', kuasaSifar: 'Hukum kuasa, indeks sifar & negatif', pecahan: 'Indeks pecahan & persamaan' };
const ixAras = l => Math.max(0, Math.min(2, l | 0));
function gq(level) { return CQGEN[pick(Object.keys(CQT))](ixAras(level)); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](ixAras(level)); }
