'use strict';
/* =================== NOMBOR NYATA · SOALAN BAB 1 (Tingkatan 1, KP2027) =================== */
// Semua nama global berawalan "nn" / "NN". Gaya ayat: ikut cara buku teks bertanya (satu arahan, satu ayat).
// Masalah harian ditulis penuh satu per satu dalam NNS… / NNK… bersama set nombor yang munasabah.

/* ---------- nombor nisbah tepat ---------- */
const nnG = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const nnQ = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = nnG(n, d); return { n: n / g || 0, d: d / g }; };
const nnAdd = (a, b) => nnQ(a.n * b.d + b.n * a.d, a.d * b.d);
const nnMul = (a, b) => nnQ(a.n * b.n, a.d * b.d);
const nnDiv = (a, b) => nnQ(a.n * b.d, a.d * b.n);
const nnNeg = a => nnQ(-a.n, a.d);
const nnV = a => a.n / a.d;
const nnDari = s => { s = String(s); const t = (s.split('.')[1] || '').length; return nnQ(Math.round(+s * 10 ** t), 10 ** t); };
const nnHenti = a => { let d = a.d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; };
const nnDp = a => { let k = 0, d = 1; while (k < 9 && !Number.isInteger(a.n * d / a.d)) { d *= 10; k++; } return k; };

/* ---------- paparan nombor ---------- */
const nnM = s => String(s).replace(/-/g, '−');
const nnRb = s => String(s).replace(/^(-?\d+)/, m => m.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'));
const nnD = x => nnM(nnRb(String(Math.round(x * 1e6) / 1e6)));                    // 12 500, −3.25
const nnP = x => (x < 0 ? `(${nnD(x)})` : nnD(x));                                // berkurung jika negatif
const nnRM = v => (Number.isInteger(v) ? 'RM' + nnRb(v) : 'RM' + nnRb(v.toFixed(2)));
const nnIx = (a, k) => `${a}<sup>${k}</sup>`;
const nnFr = (a, camp) => { const t = a.n < 0 ? '−' : '', n = Math.abs(a.n); if (a.d === 1) return t + nnRb(n); const w = Math.floor(n / a.d); return camp && w ? `${t}${w}${fr(n - w * a.d, a.d)}` : t + fr(n, a.d); };
const nnRG = { i: (a, b) => ri(a, b), p: a => pick(a) };
const nnRW = { i: (a, b) => wri(a, b), p: a => wpick(a) };
const nnNZ = (r, a, b) => { let v; do v = r.i(a, b); while (v === 0); return v; };
const nnShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r.i(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nnAmbil = (r, a, n) => nnShuf(r, a).slice(0, n);
const nnList = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1] : '' + a[0];
const NNNAMA = ['Aina', 'Hakim', 'Mei Xin', 'Wei Jie', 'Kavitha', 'Arvind', 'Nurin', 'Jeffrey'];
const nnJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcd'[i]})</b> <span style="text-indent:0">${b}</span></span>`).join('')}</span>`;
const nnB = (arah, ...bhg) => `${arah}${bhg.map((b, i) => `<br>(${'abcd'[i]}) ${b}`).join('')}`;
const nnA = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const nnTbl = (kepala, baris) => `<table class="jd">${kepala ? `<thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead>` : ''}<tbody>${baris.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

/* ---------- ungkapan: tulis sekali, jalan kerja dijana langkah demi langkah ----------
   Tulisan: + - * :  (darab, bahagi)  3|4 pecahan  1_2|3 nombor bercampur  25%  r{…} punca kuasa dua  c{…} punca kuasa tiga
   ^2 ^3 kuasa  ^h ^t indeks 1/2 dan 1/3  B{a;b} pecahan bertingkat.  (−2)(−3) ditulis (-2)(-3). */
const nnN = (v, s, x) => Object.assign({ t: 'n', v, s }, x || {});
function nnParse(src) {
  const S = src.replace(/\s+/g, ''); let i = 0;
  const lit = () => {
    const m = /^(\d+_\d+\|\d+%|\d+_\d+\|\d+|\d+\|\d+|\d+(?:\.\d+)?%?)/.exec(S.slice(i)); if (!m) throw new Error('nnParse ' + src + ' @' + i); i += m[0].length; const q = m[0], pc = q.endsWith('%'), z = pc ? q.slice(0, -1) : q;
    let v, s; if (z.includes('_')) { const [w, f] = z.split('_'), [a, b] = f.split('|').map(Number); v = nnQ(+w * b + a, b); s = 'm'; } else if (z.includes('|')) { const [a, b] = z.split('|').map(Number); v = nnQ(a, b); s = 'f'; } else { v = nnDari(z); s = z.includes('.') ? 'd' : 'i'; }
    return pc ? nnN(nnQ(v.n, v.d * 100), 'p', { asal: v }) : nnN(v, s);
  };
  const sum = () => {
    const L = []; let op = '+'; if (S[i] === '-') { op = '-'; i++; }
    for (;;) { L.push([op, prod()]); if (S[i] === '+' || S[i] === '-') op = S[i++]; else break; }
    return nnKemas({ t: 's', L });
  };
  const prod = () => { const L = [['*', fak()]]; for (;;) { if (S[i] === '*' || S[i] === ':') { const o = S[i++]; L.push([o, fak()]); } else if (S[i] === '(') L.push(['j', fak()]); else break; } return L.length === 1 ? L[0][1] : { t: 'p', L }; };
  const fak = () => {
    let b; const c = S[i];
    if (c === '(' || c === '[') { i++; const x = sum(); i++; b = x.t === 'n' && x.v.n < 0 ? Object.assign(x, { k: 1 }) : { t: 'g', b: c, x }; }
    else if (c === 'r' || c === 'c') { i += 2; const x = sum(); i++; b = { t: 'r', k: c === 'r' ? 2 : 3, x }; }
    else if (c === 'B') { i += 2; const x = sum(); i++; const y = sum(); i++; b = { t: 'b', x, y }; }
    else b = lit();
    if (S[i] === '^') { b = { t: 'k', x: b, e: S[i + 1] }; i += 2; }
    return b;
  };
  return sum();
}
// satukan tanda − di hadapan dengan nombor; buang bekas satu sebutan
function nnKemas(n) {
  if (n.t !== 's') return n;
  const L = n.L.map(x => x.slice());
  if (L[0][0] === '-') { const a = L[0][1]; if (a.t === 'n' && !a.k) L[0] = ['+', nnN(nnNeg(a.v), a.s, a.asal ? { asal: nnNeg(a.asal) } : a.D ? { D: a.D } : {})]; else if (a.t === 'p' && a.L[0][1].t === 'n' && !a.L[0][1].k) { const b = a.L[0][1]; L[0] = ['+', { t: 'p', L: [['*', nnN(nnNeg(b.v), b.s, b.asal ? { asal: nnNeg(b.asal) } : {})], ...a.L.slice(1)] }]; } }
  return L.length === 1 && L[0][0] === '+' ? L[0][1] : { t: 's', L };
}
const nnTeks = a => a.D ? `${a.v.n < 0 ? '−' : ''}${fr(Math.abs(a.v.n) * a.D / a.v.d, a.D)}` : a.s === 'f' ? nnFr(a.v) : a.s === 'm' ? nnFr(a.v, 1) : a.s === 'p' ? (nnHenti(a.asal) ? nnD(nnV(a.asal)) : nnFr(a.asal, 1)) + '%' : nnD(nnV(a.v));
const NNOP = { '+': ' + ', '-': ' − ', '*': ' × ', ':': ' ÷ ', j: '' };
function nnTulis(n, kiri = true) {
  if (n.t === 'n') { const s = nnTeks(n); return n.v.n < 0 && (!kiri || n.k) ? `(${s})` : s; }
  if (n.t === 'g') return n.b === '(' ? `(${nnTulis(n.x)})` : `[${nnTulis(n.x)}]`;
  if (n.t === 'r') return rt(nnTulis(n.x), n.k === 3 ? 3 : 0);
  if (n.t === 'b') return fr(nnTulis(n.x), nnTulis(n.y));
  if (n.t === 'k') { const b = n.x.t === 'n' && (n.x.v.n < 0 || n.x.s === 'f' || n.x.s === 'm') ? `(${nnTeks(n.x)})` : nnTulis(n.x); return b + `<sup>${n.e === 'h' ? fr(1, 2) : n.e === 't' ? fr(1, 3) : n.e}</sup>`; }
  return n.L.map(([o, x], i) => (i ? NNOP[o] : o === '-' ? '−' : '') + nnTulis(x, i === 0 && kiri && o !== '-')).join('');
}
const nnAkar = (v, k) => { const f = x => { const y = Math.sign(x) * Math.round(k === 2 ? Math.sqrt(Math.abs(x)) : Math.cbrt(Math.abs(x))); if (y ** k !== x) throw new Error('punca tidak tepat ' + x); return y; }; return nnQ(f(v.n), f(v.d)); };
const nnGaya = (v, ...g) => { if (v.d === 1) return 'i'; return g.includes('f') || (!g.includes('d')) ? 'f' : nnHenti(v) && nnDp(v) <= 6 ? 'd' : 'f'; };
const nnAnak = (n, f) => n.t === 'n' ? f(n) : n.t === 's' || n.t === 'p' ? { t: n.t, L: n.L.map(([o, x]) => [o, nnAnak(x, f)]) } : Object.assign({}, n, { x: nnAnak(n.x, f) }, n.y ? { y: nnAnak(n.y, f) } : {});
const nnAda = (n, g) => { let y = false; nnAnak(n, a => { if (g.includes(a.s)) y = true; return a; }); return y; };
function nnLangkah(n) {
  if (nnAda(n, 'mp')) { const d = nnAda(n, 'd') || !nnAda(n, 'fm'); return nnAnak(n, a => a.s === 'm' ? nnN(a.v, 'f', a.k ? { k: 1 } : {}) : a.s === 'p' ? nnN(a.v, d && nnHenti(a.v) ? 'd' : 'f') : a); }
  let ubah = false;
  const buka = x => { // bekas berisi operasi: selesaikan isinya dahulu
    if (x.t === 'n') return x;
    if (x.t === 's' || x.t === 'p') return nnKemas({ t: x.t, L: x.L.map(([o, y]) => [o, buka(y)]) });
    const isi = y => { if (y.t === 'n') return y; ubah = true; const h = nnLangkah(y); return h.D ? nnN(h.v, h.v.d === 1 ? 'i' : 'f') : h; };
    if (x.t === 'g') { if (x.x.t === 'n') return x.x; const y = isi(x.x); return y.t === 'n' ? y : Object.assign({}, x, { x: y }); }
    if (x.t === 'k' && x.x.t === 'g') { const y = buka(x.x); return Object.assign({}, x, { x: y }); }
    return Object.assign({}, x, { x: isi(x.x) }, x.y ? { y: isi(x.y) } : {});
  };
  let m = buka(n); if (ubah) return m;
  const idx = x => { if (x.t === 'k' && (x.e === 'h' || x.e === 't')) { ubah = true; return { t: 'r', k: x.e === 'h' ? 2 : 3, x: x.x }; } return x.t === 's' || x.t === 'p' ? { t: x.t, L: x.L.map(([o, y]) => [o, idx(y)]) } : x; };
  m = idx(m); if (ubah) return m;
  const kuasa = x => {
    if (x.t === 's' || x.t === 'p') return nnKemas({ t: x.t, L: x.L.map(([o, y]) => [o, kuasa(y)]) });
    if (x.t === 'k') { ubah = true; const k = +x.e, v = nnQ(x.x.v.n ** k, x.x.v.d ** k); return nnN(v, nnGaya(v, x.x.s)); }
    if (x.t === 'r') { ubah = true; const v = nnAkar(x.x.v, x.k); return nnN(v, nnGaya(v, x.x.s)); }
    if (x.t === 'b') { ubah = true; const v = nnDiv(x.x.v, x.y.v); return nnN(v, nnGaya(v, x.x.s, x.y.s)); }
    return x;
  };
  m = kuasa(m); if (ubah) return m;
  const darab = P => {
    const [[, a], [o, b], ...L] = P.L, sel = (...z) => ({ t: 'p', L: [...z, ...L] });
    const fa = a.s === 'f', fb = b.s === 'f', da = a.s === 'd', db = b.s === 'd';
    if ((fa && db) || (fb && da)) return sel(['*', da ? nnN(a.v, 'f') : a], [o, db ? nnN(b.v, 'f') : b]);
    if (o === ':' && (fb || fa)) return sel(['*', a], ['*', nnN(nnDiv(nnQ(1), b.v), 'f')]);
    if (o === ':' && db && nnDp(b.v)) { const k = 10 ** nnDp(b.v), z = v => nnMul(v, nnQ(k)), g = v => nnN(z(v), 'd'); return sel(['*', g(a.v)], [':', g(b.v)]); }
    const v = o === ':' ? nnDiv(a.v, b.v) : nnMul(a.v, b.v), h = nnN(v, nnGaya(v, a.s, b.s));
    return L.length ? { t: 'p', L: [['*', h], ...L] } : h;
  };
  if (m.t === 'p') return darab(m);
  if (m.t === 's') {
    if (m.L.some(x => x[1].t === 'p')) return nnKemas({ t: 's', L: m.L.map(([o, x]) => [o, x.t === 'p' ? darab(x) : x]) });
    if (m.L.some((x, i) => i && x[1].v.n < 0)) return { t: 's', L: m.L.map(([o, x], i) => i && x.v.n < 0 ? [o === '+' ? '-' : '+', nnN(nnNeg(x.v), x.s)] : [o, x]) };
    const G = m.L.map(x => x[1]);
    if (G.some(x => x.s === 'f') && G.some(x => x.s === 'd')) { const h = G.every(x => nnHenti(x.v) && nnDp(x.v) <= 4); return { t: 's', L: m.L.map(([o, x]) => [o, x.v.d === 1 ? x : nnN(x.v, h ? 'd' : 'f')]) }; }
    if (G.some(x => x.s === 'f')) {
      const D = G.map(x => x.v.d).reduce((a, b) => a / nnG(a, b) * b);
      if (G.some(x => (x.D || x.v.d) !== D)) return { t: 's', L: m.L.map(([o, x]) => [o, nnN(x.v, 'f', { D })]) };
      const n = m.L.reduce((s, [o, x]) => s + (o === '-' ? -1 : 1) * x.v.n * D / x.v.d, 0), v = nnQ(n, D);
      return v.d !== D && n ? nnN(v, 'f', { D }) : nnN(v, v.d === 1 ? 'i' : 'f');
    }
    const [[, a], [o, b], ...L] = m.L, v = nnAdd(a.v, o === '-' ? nnNeg(b.v) : b.v), h = nnN(v, nnGaya(v, 'd'));
    return L.length ? { t: 's', L: [['+', h], ...L] } : h;
  }
  if (m.t === 'n' && m.D) return nnN(m.v, m.v.d === 1 ? 'i' : 'f');
  return m;
}
// { e: soalan, v: nilai tepat, a: jawapan, w: 'e<br>= …<br>= …' }
function nnX(src) {
  let n = nnParse(src); const e = nnTulis(n), L = [e]; let k = 0;
  while ((n.t !== 'n' || n.D || 'mp'.includes(n.s)) && k++ < 40) { n = nnLangkah(n); const s = nnTulis(n); if (s !== L[L.length - 1]) L.push(s); }
  const a = n.s === 'f' ? nnFr(n.v, 1) : nnTeks(n); if (a !== L[L.length - 1]) L.push(a);
  return { e, v: n.v, a, w: L.map((s, i) => (i ? '= ' : '') + s).join('<br>'), L };
}
// cuba set nombor sehingga jawapannya kemas
const nnCari = (r, buat, ok) => { for (let k = 0; k < 400; k++) { let x; const s = buat(r); try { x = nnX(s); } catch (e) { continue; } if (ok(x.v, x)) return x; } throw new Error('nnCari gagal'); };
const nnKecil = (N, D) => v => v.n !== 0 && Math.abs(nnV(v)) <= N && v.d <= (D || 1);
// soalan (a), (b) daripada beberapa ungkapan
const nnBhg = (arah, X, tip) => ({ q: X.length > 1 ? nnB(arah, ...X.map(x => x.e)) : `${arah}<br>${X[0].e}`, ans: X.length > 1 ? nnA(...X.map(x => x.a)) : X[0].a, work: [...(tip || []), ...X.map((x, i) => X.length > 1 ? `(${'abcd'[i]}) ${x.w}` : x.w)] });
const NNTK = 'Tanpa menggunakan kalkulator, hitung setiap yang berikut.';

/* ---------- nombor nyata sebagai label: '-3', '2_1|2', '0.4', '25%', 'r5', 'c10', 'pi', '0.333…' ---------- */
const nnNil = s => { const t = s[0] === '-' ? -1 : 1, z = s.replace(/^-/, ''); if (z === 'pi') return t * Math.PI; if (z[0] === 'r') return t * Math.sqrt(+z.slice(1)); if (z[0] === 'c') return t * Math.cbrt(+z.slice(1)); if (z.includes('%')) return t * parseFloat(z) / 100; if (z.includes('|')) { const [w, f] = z.includes('_') ? z.split('_') : [0, z], [a, b] = f.split('|'); return t * (+w + a / b); } return t * parseFloat(z); };
const nnH = s => { const t = s[0] === '-' ? '−' : '', z = s.replace(/^-/, ''); if (z === 'pi') return t + 'π'; if (z[0] === 'r') return t + rt(z.slice(1)); if (z[0] === 'c') return t + rt(z.slice(1), 3); if (z.includes('|')) { const [w, f] = z.includes('_') ? z.split('_') : ['', z]; return t + w + fr(...f.split('|')); } return t + nnRb(z); };
const nnHs = L => L.map(nnH).join(', ');
const nnTak = s => /^-?(pi|r|c)/.test(s);
const nnNis = s => { if (/^-?[rc]/.test(s)) return Number.isInteger(Math.round(nnNil(s) * 1e9) / 1e9); return !nnTak(s); };
const nnAnggar = s => { const v = nnNil(s); return nnNis(s) && !/…/.test(s) && nnDp(nnDari(v.toFixed(6))) <= 4 ? `= ${nnD(v)}` : `= ${nnM((Math.trunc(v * 1000) / 1000).toFixed(3))}…`; };
const nnTukar = L => L.filter(s => !/^-?\d+(\.\d+)?$/.test(s)).map(s => `${nnH(s)} ${nnAnggar(s)}`);

/* ---------- rajah ---------- */
// label SVG: pecahan bertingkat dan tanda punca
function nnSv(x, y, s, col, fs = 19) {
  const T = (a, b, t, f = fs, an = 'middle') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${f}" font-weight="700" fill="var(--${col})">${t}</text>`, W = .58 * fs;
  const m = /^(-?)(?:(\d+)_)?(\d+)\|(\d+)$/.exec(s), p = /^(-?)([rc])(\d+)$/.exec(s);
  if (m) { const a = (m[1] ? 1 : 0) + (m[2] || '').length, f = Math.max(m[3].length, m[4].length) * W * .85, w = a * W + f, L = x - w / 2; return (a ? T(L, y, (m[1] ? '−' : '') + (m[2] || ''), fs, 'start') : '') + T(L + a * W + f / 2 + 2, y - 9, m[3], fs * .82) + T(L + a * W + f / 2 + 2, y + 10, m[4], fs * .82) + `<line x1="${L + a * W}" y1="${y - 6}" x2="${L + a * W + f + 4}" y2="${y - 6}" stroke="var(--${col})" stroke-width="1.8"/>`; }
  if (p) { const w = nnRb(p[3]).length * W, L = x - w / 2 + 5; return T(x + 6, y, nnRb(p[3])) + `<path d="M${L - 13} ${y - 6}l4 -2l5 9l6 -${fs * .95}h${w + 3}" fill="none" stroke="var(--${col})" stroke-width="1.9"/>` + (p[2] === 'c' ? T(L - 12, y - 10, '3', fs * .6) : '') + (p[1] ? T(L - 22, y, '−') : ''); }
  return T(x, y, s === 'pi' ? 'π' : nnM(nnRb(s)));
}
// garis nombor: a..b, langkah s; titik [{v, t}]; lengkung [dari, ke]
function nnGaris(a, b, s, titik, o = {}) {
  const W = 520, X = v => 34 + (v - a) / (b - a) * (W - 68), Y = 84, n = Math.round((b - a) / s), pt = (titik || []).slice().sort((p, q) => p.v - q.v); let g = '', atas = 0, px = -99;
  for (let i = 0; i <= n; i++) { const v = Math.round((a + i * s) * 1e6) / 1e6, x = X(v), ada = !o.label || o.label.some(l => Math.abs(l - v) < 1e-9); g += `<line x1="${x}" y1="${Y - 7}" x2="${x}" y2="${Y + 7}" stroke="var(--mu)" stroke-width="2"/>${ada ? `<text x="${x}" y="${Y + 30}" text-anchor="middle" font-size="${n > 16 ? 14.5 : 17}" font-weight="600" fill="var(--tx)">${nnM(v)}</text>` : ''}`; }
  pt.forEach(p => { const x = X(p.v); atas = x - px < 34 ? !atas : 0; if (!atas) px = x; const y = atas ? 22 : 54; g += `<line x1="${x}" y1="${y + 6}" x2="${x}" y2="${Y - 6}" stroke="var(--pk)" stroke-width="1.6"/><circle cx="${x}" cy="${Y}" r="6" fill="var(--pk)"/>${nnSv(x, y - (/\|/.test(p.t) ? 6 : 0), p.t, 'pk')}`; });
  if (o.ark) { const [p, q] = o.ark, x1 = X(p), x2 = X(q), t = x2 > x1 ? 1 : -1; g += `<circle cx="${x1}" cy="${Y}" r="7" fill="var(--am)"/><path d="M${x1} ${Y - 10}Q${(x1 + x2) / 2} ${-6} ${x2} ${Y - 14}" fill="none" stroke="var(--am)" stroke-width="3"/><path d="M${x2} ${Y - 8}l${-t * 14} -6l${t * 9} -9z" fill="var(--am)"/>`; }
  return `<svg viewBox="0 0 ${W} 124" role="img" aria-label="Garis nombor"><path d="M8 ${Y}H${W - 8}M18 ${Y - 7}L8 ${Y}L18 ${Y + 7}M${W - 18} ${Y - 7}L${W - 8} ${Y}L${W - 18} ${Y + 7}" fill="none" stroke="var(--mu)" stroke-width="2.4"/>${g}</svg>`;
}
const nnTx = (x, y, t, col = 'tx', fs = 18, an = 'middle') => `<text x="${x}" y="${y}" text-anchor="${an}" font-size="${fs}" font-weight="700" fill="var(--${col})">${t}</text>`;
// hubung kait jenis nombor: T = {nyata, nisbah, integer, bulat, tak}
function nnKotak(T, R) {
  const kt = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--${c})" fill-opacity=".10" stroke="var(--${c})" stroke-width="2.2"/>`;
  const lb = (x, y, t, c) => nnTx(x, y, t, /^<i>|\?/.test(t) ? 'pk' : c, 18), L = (x, y, t) => t ? `<circle cx="${x}" cy="${y - 6}" r="15" fill="none" stroke="var(--pk)" stroke-width="1.8"/>${nnTx(x, y, t, 'pk', 17)}` : '';
  R = R || {}; const it = t => /^[PQRS]$/.test(t) ? `<tspan font-style="italic">${t}</tspan>` : t, z = (x, y, t, c) => nnTx(x, y, it(t), /^[PQRS]$/.test(t) ? 'pk' : c, 18);
  return `<svg viewBox="0 0 520 330" role="img" aria-label="Hubung kait antara jenis nombor">${nnTx(260, 24, 'Nombor nyata')}${kt(8, 36, 504, 286, 'mu')}${kt(22, 50, 274, 258, 'tr')}${kt(40, 118, 238, 178, 'gr')}${kt(60, 200, 198, 84, 'am')}${kt(314, 50, 184, 258, 'pu')}${z(159, 78, T.nisbah, 'tr')}${z(159, 146, T.integer, 'gr')}${z(159, 228, T.bulat, 'am')}${z(406, 78, T.tak, 'pu')}${L(159, 108, R.nisbah)}${L(159, 182, R.integer)}${L(159, 266, R.bulat)}${L(406, 190, R.tak)}</svg>`;
}
const nnPetak = (sisi, luas) => `<svg viewBox="0 0 320 250" role="img" aria-label="Segi empat sama"><rect x="80" y="16" width="180" height="180" fill="var(--tr)" fill-opacity=".16" stroke="var(--tr)" stroke-width="3"/>${luas ? nnTx(170, 112, luas, 'tx', 20) : ''}${sisi ? nnTx(170, 228, sisi, 'am', 20) + nnTx(70, 112, sisi, 'am', 20, 'end') : ''}</svg>`;
// kubus; n = bilangan kubus kecil pada satu sisi (0: tiada garisan)
function nnKubus(sisi, isi, n) {
  const a = 150, k = 62, x = 74, y = 84; let g = ''; for (let i = 1; i < (n || 0); i++) { const t = i / n; g += `M${x + a * t} ${y}v${a}M${x} ${y + a * t}h${a}M${x + a * t} ${y}l${k} ${-k}M${x + k * t} ${y - k * t}h${a}M${x + a} ${y + a * t}l${k} ${-k}M${x + a + k * t} ${y - k * t}v${a}`; }
  return `<svg viewBox="0 0 360 290" role="img" aria-label="Kubus"><path d="M${x} ${y}l${k} ${-k}h${a}v${a}l${-k} ${k}h${-a}z" fill="var(--tr)" fill-opacity=".14" stroke="var(--tr)" stroke-width="3" stroke-linejoin="round"/><path d="M${x} ${y}h${a}v${a}M${x + a} ${y}l${k} ${-k}" fill="none" stroke="var(--tr)" stroke-width="3"/>${g ? `<path d="${g}" fill="none" stroke="var(--tr)" stroke-width="1.4"/>` : ''}${isi ? nnTx(x + a / 2, y + a / 2 + 7, isi, 'tx', 18) : ''}${sisi ? nnTx(x + a / 2, y + a + 28, sisi, 'am', 19) + nnTx(x - 8, y + a / 2 + 7, sisi, 'am', 19, 'end') + nnTx(x + a + k / 2 + 10, y + a - k / 2 + 22, sisi, 'am', 19, 'start') : ''}</svg>`;
}
// kitaran kuasa dan punca kuasa: kiri (sisi), atas (kuasa), kanan (nilai), bawah (punca)
function nnKitar(k, T) {
  const nm = k === 2 ? 'dua' : 'tiga', kt = (x, y, s) => { const h = /^[PQRS]$/.test(s), c = h ? 'pk' : 'tx', m = /^(\d+)\^(\d)$/.exec(s); return `<rect x="${x - 42}" y="${y - 24}" width="84" height="48" rx="12" fill="var(--${h ? 'pk' : 'tr'})" fill-opacity=".12" stroke="var(--${h ? 'pk' : 'tr'})" stroke-width="2.2"/>${m ? nnTx(x - 4, y + 7, m[1], c, 20) + nnTx(x + m[1].length * 6 + 1, y - 2, m[2], c, 13) : h ? `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="700" font-style="italic" fill="var(--pk)">${s}</text>` : nnSv(x, y + 7, s, c, 20)}`; };
  const pn = (d, a, c) => `<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="4"/><path d="${a}" fill="var(--${c})"/>`;
  return `<svg viewBox="0 0 420 270" role="img" aria-label="Perkaitan antara kuasa dengan punca kuasa">${pn('M84 104Q96 66 154 62', 'M168 62l-15 -8v16z', 'am')}${pn('M252 62Q318 66 332 94', 'M336 108l-13 -12l15 -5z', 'am')}${pn('M336 162Q318 206 266 210', 'M252 210l15 -8v16z', 'gr')}${pn('M168 210Q100 206 88 176', 'M84 162l13 12l-15 5z', 'gr')}${nnTx(210, 24, 'Kuasa ' + nm, 'am', 17)}${nnTx(210, 262, 'Punca kuasa ' + nm, 'gr', 17)}${kt(78, 135, T[0])}${kt(210, 62, T[1])}${kt(342, 135, T[2])}${kt(210, 210, T[3])}</svg>`;
}
// model bar: [bilangan bahagian, label, warna]
function nnBar(jum, L) {
  const n = L.reduce((s, x) => s + x[0], 0), W = 500, u = (W - 20) / n; let x = 10, g = '';
  L.forEach(([k, t, c]) => { for (let i = 0; i < k; i++) g += `<rect x="${x + i * u}" y="46" width="${u}" height="44" fill="var(--${c})" fill-opacity=".28" stroke="var(--${c})" stroke-width="2"/>`; g += `<path d="M${x + 3} 98v8h${k * u - 6}v-8" fill="none" stroke="var(--mu)" stroke-width="1.8"/>`; t.split('|').forEach((s, i) => { g += nnTx(x + k * u / 2, 126 + i * 19, s, 'tx', 15); }); x += k * u; });
  return `<svg viewBox="0 0 ${W} 170" role="img" aria-label="Model bar"><path d="M12 32H${240 - jum.length * 5.5}M${260 + jum.length * 5.5} 32H488M20 26L12 32L20 38M480 26L488 32L480 38" fill="none" stroke="var(--mu)" stroke-width="1.8"/>${nnTx(250, 38, jum, 'tx', 18)}${g}</svg>`;
}

/* =================== QV: cara tanya (satu kemahiran, satu ayat arahan) =================== */
const NN1 = d => ({ q: d.q });
const QV = { situasi: [NN1], kelas: [NN1], banding: [NN1], susun: [NN1], rajah: [NN1], hitung: [NN1], hukum: [NN1], silap: [NN1], indeks: [NN1], anggar: [NN1], cerita: [NN1] };
const nnQs = (key, o) => GEN_LQ(key, { q: o.q, ans: o.ans, work: o.work }, Object.assign({}, o.fig ? { fig: o.fig } : {}, o.figAns ? { figAns: o.figAns } : {}));
const nnPilih = (A, key) => (r, i) => nnQs(key, A[i == null ? r.i(0, A.length - 1) : i % A.length](Object.assign({}, r, i == null ? {} : { nm: NNNAMA[(i * 3 + 1) % NNNAMA.length] })));
const nnNm = r => r.nm || r.p(NNNAMA);
const nnBtk = (r, i, A) => (i == null ? r.p(A) : A[i % A.length])();   // bentuk ungkapan: bank mengambil bentuk yang berlainan setiap kali
const NN = {};

/* =================== 1.1 · mudah =================== */
const nnPos = v => `+${v} atau ${v}`;
NN.posneg = nnPilih([
  r => { const [a, b] = r.p([[3200, 5400], [1850, 2700], [4600, 7300], [2450, 6100]]); return { q: nnJ(`Kedai <i>P</i> mengalami kerugian sebanyak ${nnRM(a)} pada bulan Mac manakala kedai <i>Q</i> memperoleh keuntungan sebanyak ${nnRM(b)} pada bulan yang sama.<br>Wakilkan kerugian kedai <i>P</i> dan keuntungan kedai <i>Q</i>, masing-masing dengan menggunakan nombor negatif atau nombor positif.`), ans: `Kedai <i>P</i>: −${nnRM(a)}<br>Kedai <i>Q</i>: +${nnRM(b)} atau ${nnRM(b)}`, work: ['Kerugian diwakili oleh nombor negatif.', 'Keuntungan diwakili oleh nombor positif.'] }; },
  r => { const [a, b] = r.p([[31.5, 18], [29.4, 20], [33.2, 15], [30.6, 12]]); return { q: nnJ(`Suhu di dewan makan sebuah asrama ialah ${a}°C. Suhu di dalam peti sejuk beku di dapur asrama itu ialah ${b}°C di bawah 0°C.<br>Wakilkan kedua-dua suhu itu, masing-masing dengan menggunakan nombor positif atau nombor negatif.`), ans: `Dewan makan: +${a}°C atau ${a}°C<br>Peti sejuk beku: −${b}°C`, work: ['Suhu yang lebih tinggi daripada 0°C diwakili oleh nombor positif.', 'Suhu di bawah 0°C diwakili oleh nombor negatif.'] }; },
  r => { const [a, b] = r.p([[25, 8], [14, 6.5], [40, 12], [18, 9.5]]); return { q: nnJ(`Seekor burung helang terbang ${a} m di atas aras laut. Pada masa yang sama, seekor penyu berenang ${b} m di bawah aras laut.<br>Wakilkan kedudukan burung helang dan penyu itu, masing-masing dengan menggunakan nombor positif atau nombor negatif.`), ans: `Burung helang: +${a} m atau ${a} m<br>Penyu: −${b} m`, work: ['Kedudukan di atas aras laut diwakili oleh nombor positif.', 'Kedudukan di bawah aras laut diwakili oleh nombor negatif.'] }; },
  r => { const [a, b, N] = [...r.p([[15, 9], [12, 20], [30, 25], [8, 14]]), nnNm(r)]; return { q: nnJ(`Dalam satu permainan, langkah ke kanan diwakili oleh nombor positif dan langkah ke kiri diwakili oleh nombor negatif. ${N} bergerak ${a} langkah ke kiri, kemudian ${b} langkah ke kanan.<br>Wakilkan setiap pergerakan ${N} dengan menggunakan nombor positif atau nombor negatif.`), ans: `${a} langkah ke kiri: −${a}<br>${b} langkah ke kanan: ${nnPos(b)}`, work: ['Pergerakan ke kiri diwakili oleh nombor negatif.', 'Pergerakan ke kanan diwakili oleh nombor positif.'] }; }
], 'situasi');
NN.posisi = nnPilih([
  r => { const [a, b] = r.p([[1.5, 12], [0.8, 20.5], [2, 9.4], [1.2, 15]]); return { q: nnJ('Kedudukan di atas aras laut ditulis sebagai nombor positif manakala kedudukan di bawah aras laut ditulis sebagai nombor negatif.<br>Apakah kedudukan seekor burung camar berbanding dengan aras laut bagi setiap yang berikut?', `−${a} m`, `+${b} m`, '0 m'), ans: nnA(`${a} m di bawah aras laut`, `${b} m di atas aras laut`, 'Berada pada aras laut'), work: ['Nombor negatif: di bawah aras laut.', 'Nombor positif: di atas aras laut.', 'Sifar ialah titik rujukan, iaitu aras laut.'] }; },
  r => { const [a, b] = r.p([[450, 820], [275.5, 130], [900, 1150], [68.4, 312]]); return { q: nnJ('Puan Salmah merekodkan untung dan rugi gerainya setiap hari. Keuntungan ditulis sebagai nombor positif manakala kerugian ditulis sebagai nombor negatif.<br>Apakah maksud setiap rekod yang berikut?', `Isnin: −${nnRM(a)}`, `Selasa: +${nnRM(b)}`, 'Rabu: RM0'), ans: nnA(`Rugi ${nnRM(a)}`, `Untung ${nnRM(b)}`, 'Tiada untung dan tiada rugi (pulang modal)'), work: ['Nombor negatif mewakili kerugian.', 'Nombor positif mewakili keuntungan.', 'Sifar bukan nombor positif dan bukan nombor negatif.'] }; }
], 'situasi');
NN.integer = r => {
  const A = nnAmbil(r, ['-9', '-4', '-15', '-1', '-7'], 2), B = nnAmbil(r, ['6', '13', '2', '28'], 1), Z = nnAmbil(r, ['-2.5', '3|4', '-1_1|2', '0.8', '7.1', '-5|6', '4_2|3'], 3), O = r.i(0, 1) ? ['0'] : [], S = nnShuf(r, [...A, ...B, ...Z, ...O]), I = S.filter(s => /^-?\d+$/.test(s));
  return nnQs('kelas', { q: `Senaraikan semua integer dalam set nombor yang berikut. Seterusnya, nyatakan integer negatif.<br>${nnHs(S)}`, ans: `Integer: ${nnHs(I)}<br>Integer negatif: ${nnHs(I.filter(s => s[0] === '-'))}`, work: ['Integer ialah nombor bulat positif, sifar dan nombor bulat negatif.', `${nnList(S.filter(s => !I.includes(s)).map(nnH))} bukan integer kerana nombor itu ialah pecahan atau perpuluhan.`, ...(O.length ? ['0 ialah integer, tetapi bukan integer positif atau integer negatif.'] : [])] });
};
// [label, sebab]
const NNSB = [
  ['-6', `Dapat diungkapkan dalam bentuk pecahan, iaitu −6 = −${fr(6, 1)}.`], ['13', `Dapat diungkapkan dalam bentuk pecahan, iaitu 13 = ${fr(13, 1)}.`], ['-24', `Dapat diungkapkan dalam bentuk pecahan, iaitu −24 = −${fr(24, 1)}.`],
  ['3|8', 'Merupakan nombor dalam bentuk pecahan.'], ['-4|9', 'Merupakan nombor dalam bentuk pecahan.'], ['-2_1|3', `Dapat diungkapkan dalam bentuk pecahan, iaitu −2${fr(1, 3)} = −${fr(7, 3)}.`],
  ['0.7', `Merupakan perpuluhan berakhir yang dapat diungkapkan dalam bentuk pecahan, iaitu 0.7 = ${fr(7, 10)}.`], ['-5.3', `Merupakan perpuluhan berakhir yang dapat diungkapkan dalam bentuk pecahan, iaitu −5.3 = −${fr(53, 10)}.`], ['2.25', `Merupakan perpuluhan berakhir yang dapat diungkapkan dalam bentuk pecahan, iaitu 2.25 = ${fr(9, 4)}.`],
  ['0.555…', `Merupakan perpuluhan berulang yang dapat diungkapkan dalam bentuk pecahan, iaitu 0.555… = ${fr(5, 9)}.`], ['0.3636…', `Merupakan perpuluhan berulang yang dapat diungkapkan dalam bentuk pecahan, iaitu 0.3636… = ${fr(4, 11)}.`], ['0.777…', `Merupakan perpuluhan berulang yang dapat diungkapkan dalam bentuk pecahan, iaitu 0.777… = ${fr(7, 9)}.`],
  ['r36', `Dapat diungkapkan dalam bentuk pecahan, iaitu ${rt(36)} = 6 = ${fr(6, 1)}.`], ['r100', `Dapat diungkapkan dalam bentuk pecahan, iaitu ${rt(100)} = 10 = ${fr(10, 1)}.`], ['c64', `Dapat diungkapkan dalam bentuk pecahan, iaitu ${rt(64, 3)} = 4 = ${fr(4, 1)}.`], ['c125', `Dapat diungkapkan dalam bentuk pecahan, iaitu ${rt(125, 3)} = 5 = ${fr(5, 1)}.`],
  ...['r6', 'r13', 'r20', 'pi', 'c4', 'c25', 'r30'].map(s => [s, 'Merupakan perpuluhan tak berulang yang tidak dapat diungkapkan dalam bentuk pecahan.'])
];
NN.kelas = r => {
  const T = nnAmbil(r, NNSB.filter(x => !nnNis(x[0])), 1), P = nnAmbil(r, NNSB.filter(x => /^[rc]/.test(x[0]) && nnNis(x[0])), 1), L = nnAmbil(r, NNSB.filter(x => !/^([rc]|pi)/.test(x[0])), 1), S = nnShuf(r, [...T, ...P, ...L]);
  return nnQs('kelas', { q: `Nyatakan sama ada setiap nombor yang berikut ialah nombor nisbah atau nombor tak nisbah. Berikan sebab untuk jawapan anda.<br>(a) ${nnH(S[0][0])} &nbsp;&nbsp; (b) ${nnH(S[1][0])} &nbsp;&nbsp; (c) ${nnH(S[2][0])}`, ans: nnA(...S.map(x => `Nombor ${nnNis(x[0]) ? 'nisbah' : 'tak nisbah'}. ${x[1]}`)), work: [`Nombor nisbah dapat diungkapkan dalam bentuk ${fr('<i>a</i>', '<i>b</i>')}, bagi dua integer <i>a</i> dan <i>b</i>, dengan <i>b</i> ≠ 0.`, ...S.map((x, i) => `(${'abc'[i]}) ${nnH(x[0])}: ${nnNis(x[0]) ? 'dapat' : 'tidak dapat'} diungkapkan dalam bentuk pecahan.`)] });
};
const NNIST = { nisbah: 'Nombor nisbah', integer: 'Integer', bulat: 'Nombor bulat', tak: 'Nombor tak nisbah' };
NN.istilah = r => {
  const n = r.i(2, 4), K = nnAmbil(r, Object.keys(NNIST), n), H = Object.keys(NNIST).filter(k => K.includes(k)), T = {}; Object.keys(NNIST).forEach(k => T[k] = H.includes(k) ? 'PQRS'[H.indexOf(k)] : NNIST[k]);
  return nnQs('rajah', { q: `Gambar rajah menunjukkan hubung kait antara jenis nombor. Lengkapkan ${nnList(H.map((k, i) => `<i>${'PQRS'[i]}</i>`))} dengan istilah yang berikut.<br><span style="font-size:.85em">${nnShuf(r, H).map(k => NNIST[k]).join(' &nbsp;|&nbsp; ')}</span>`, ans: H.map((k, i) => `<i>${'PQRS'[i]}</i>: ${NNIST[k]}`).join('<br>'), work: ['Nombor nyata terdiri daripada nombor nisbah dan nombor tak nisbah.', 'Semua nombor bulat ialah integer. Semua integer ialah nombor nisbah.'], fig: nnKotak(T), figAns: nnKotak(NNIST) });
};
NN.letak = r => {
  const P = { bulat: ['0', '5', '12', 'r49', 'c8'], integer: ['-3', '-11', '-20', '-8'], nisbah: ['-0.6', '2|5', '1.75', '-3_1|2', '0.222…'], tak: ['r7', 'pi', 'r15', 'c10', 'r2'] }, H = nnAmbil(r, Object.keys(P), 4), N = nnAmbil(r, Object.keys(P), 3).map(k => [r.p(P[k]), k]), R = {}; H.forEach((k, i) => R[k] = 'PQRS'[i]);
  return nnQs('rajah', { q: `Gambar rajah menunjukkan hubung kait antara jenis nombor. Tentukan ruang <i>P</i>, <i>Q</i>, <i>R</i> atau <i>S</i> yang betul bagi setiap nombor yang berikut.<br>(a) ${nnH(N[0][0])} &nbsp;&nbsp; (b) ${nnH(N[1][0])} &nbsp;&nbsp; (c) ${nnH(N[2][0])}`, ans: nnA(...N.map(x => `<i>${R[x[1]]}</i>`)), work: N.map((x, i) => `(${'abc'[i]}) ${nnH(x[0])}${/^[rc]/.test(x[0]) && nnNis(x[0]) ? ` = ${nnD(nnNil(x[0]))}` : ''} ${{ bulat: 'ialah nombor bulat.', integer: 'ialah integer negatif, bukan nombor bulat dalam gambar rajah ini.', nisbah: 'ialah nombor nisbah tetapi bukan integer.', tak: 'ialah nombor tak nisbah.' }[x[1]]}`), fig: nnKotak(NNIST, R) });
};
NN.banding = r => {
  const a = () => { const x = -r.i(3, 14), y = x + r.p([-5, -4, -3, -2, 2]); return [x + '', y + '']; }, b = () => [r.i(4, 25) + '', '-' + r.i(6, 30)], c = () => { const w = r.i(2, 15), x = r.i(1, 8), y = r.p([1, 3, 5, 7, 9].filter(v => v !== x)); return [`-${w}.${x}`, `-${w}.${y}`]; }, d = () => r.p([['-1|4', '-3|4'], ['-2|5', '-7|10'], ['-2|3', '-1|6'], ['-5|8', '-1|2'], ['-3|10', '-4|5'], ['-1|3', '-4|9'], ['-7|12', '-5|6']]), z = r.i(0, 2);
  let S = [a(), r.i(0, 1) ? b() : c(), d()]; S = S.map(p => r.i(0, 1) ? p : p.slice().reverse()); const s = S.map(([x, y]) => nnNil(x) < nnNil(y) ? '&lt;' : '&gt;');
  return nnQs('banding', { q: nnB('Isikan setiap petak dengan simbol <span style="white-space:nowrap">“&lt;” atau “&gt;”</span>.', ...S.map(([x, y]) => `${nnH(x)} ☐ ${nnH(y)}`)), ans: nnA(...S.map(([x, y], i) => `${nnH(x)} ${s[i]} ${nnH(y)}`)), work: S.map(([x, y], i) => { const [p, q] = [x, y].map(v => v.split('|')); const D = p[1] ? +p[1] / nnG(+p[1], +q[1]) * +q[1] : 0; return `(${'abc'[i]}) ${D && p[1] !== q[1] ? `Samakan penyebut: ${[[x, p], [y, q]].filter(z => +z[1][1] !== D).map(([z, k]) => `${nnH(z)} = −${fr(Math.abs(+k[0]) * D / k[1], D)}`).join(' dan ')}. ` : ''}${nnH(x)} berada di sebelah ${s[i] === '&gt;' ? 'kanan' : 'kiri'} ${nnH(y)} pada garis nombor.`; }) });
};
NN.garis = r => {
  const k = r.i(0, 2), s = [1, .5, .25][k], a = [r.i(-7, -4), r.p([-3, -2.5, -2]), r.p([-1.5, -1.25, -1])][k], n = 10, V = Array.from({ length: n + 1 }, (_, i) => Math.round((a + i * s) * 100) / 100), neg = V.filter(v => v < 0 && v > a), pos = V.filter(v => v > 0 && v < a + n * s), p = r.p(neg.slice(0, -1)), q = r.p(pos), lab = V.filter(v => Number.isInteger(v) && v !== p && v !== q);
  const T = L => nnGaris(a, a + n * s, s, [{ v: p, t: L ? '' + p : 'P' }, { v: q, t: L ? '' + q : 'Q' }], { label: lab });
  return nnQs('rajah', { q: 'Nyatakan nombor yang diwakili oleh <i>P</i> dan <i>Q</i> pada garis nombor yang berikut.', ans: `<i>P</i> = ${nnD(p)}, <i>Q</i> = ${nnD(q)}`, work: [`Setiap senggatan pada garis nombor ini mewakili ${s} unit.`, `<i>P</i> berada di sebelah kiri sifar, maka <i>P</i> ialah nombor negatif: ${nnD(p)}.`, `<i>Q</i> berada di sebelah kanan sifar, maka <i>Q</i> ialah nombor positif: ${nnD(q)}.`], fig: T(0), figAns: T(1) });
};
NN.bentuk = r => {
  const A = r.p([['-8', '−' + fr(8, 1)], ['17', fr(17, 1)], ['-21', '−' + fr(21, 1)], ['0', fr(0, 1)], ['r81', fr(9, 1)]]), B = r.p([['2_3|4', fr(11, 4)], ['-1_2|5', '−' + fr(7, 5)], ['3_1|6', fr(19, 6)], ['-4_2|3', '−' + fr(14, 3)], ['5_3|8', fr(43, 8)]]), C = r.p([['0.6', fr(3, 5), 6, 10], ['1.4', fr(7, 5), 14, 10], ['-0.25', '−' + fr(1, 4), 25, 100], ['0.08', fr(2, 25), 8, 100], ['-2.5', '−' + fr(5, 2), 25, 10]]);
  return nnQs('kelas', { q: `Tunjukkan bahawa setiap nombor yang berikut ialah nombor nisbah dengan mengungkapkannya dalam bentuk ${fr('<i>a</i>', '<i>b</i>')}, dengan <i>a</i> dan <i>b</i> ialah integer dan <i>b</i> ≠ 0.<br>(a) ${nnH(A[0])} &nbsp;&nbsp; (b) ${nnH(B[0])} &nbsp;&nbsp; (c) ${nnH(C[0])}`, ans: nnA(A[1], B[1], C[1]), work: [`(a) ${nnH(A[0])} ${A[0] === 'r81' ? '= 9 ' : ''}= ${A[1]}`, `(b) Tukar nombor bercampur kepada pecahan tak wajar: ${nnH(B[0])} = ${B[1]}`, `(c) ${nnH(C[0])} = ${C[0][0] === '-' ? '−' : ''}${fr(C[2], C[3])} = ${C[1]}`] });
};

/* =================== 1.1 · sederhana =================== */
const NNSET = [
  ['140%', '0', '-3', '4', '-1.6'], ['-0.45', '-1|5', 'pi', 'r5', '3'], ['-4', '-2_3|4', '65%', '1', '-1.9'], ['2.4', '-7|2', 'r8', '-3.1', '50%'], ['-1|3', '-0.8', '1_1|4', 'r2', '120%'],
  ['5|2', '-6', '235%', '-5.4', 'r6'], ['-3|8', '-0.3', '0', 'c10', '2'], ['pi', '3.2', '-2.9', '-3', '305%'], ['-1_1|2', '-1.25', '0.7', '3|4', '80%'], ['-5', 'r17', '4.2', '-4_1|2', '9|2'], ['c20', '-2.2', '-9|4', '2.5', '0']
];
const nnTertib = (S, naik) => S.slice().sort((a, b) => naik ? nnNil(a) - nnNil(b) : nnNil(b) - nnNil(a));
NN.susun = r => {
  const S = nnShuf(r, r.p(NNSET));
  return nnQs('susun', { q: `Susun setiap nombor dalam set nombor yang berikut mengikut tertib menaik dan tertib menurun.<br>${nnHs(S)}`, ans: `Tertib menaik: ${nnHs(nnTertib(S, 1))}<br>Tertib menurun: ${nnHs(nnTertib(S, 0))}`, work: ['Tukar setiap nombor kepada perpuluhan.', ...nnTukar(S), 'Tertib menaik bermula dengan nombor yang paling kecil. Tertib menurun bermula dengan nombor yang paling besar.'] });
};
NN.tanda = (r, i) => {
  const S = nnShuf(r, (A => i == null ? r.p(A) : A[i % A.length])([['-4', '-2_1|2', '-0.8', '50%', '3'], ['-3', '-1_1|2', '0.4', '225%', '4'], ['-5', '-3.2', '-3|4', '120%', '2'], ['-2', '-1|2', '1.3', '2_1|2', '375%'], ['-4_1|2', '-2.8', '-1', '75%', '3.4'], ['-3_1|4', '-2', '0', '1.6', '280%']])), N = nnTertib(S, 1);
  return nnQs('susun', { q: nnJ(`Diberi satu set nombor: ${nnHs(S)}`, 'Tandakan kedudukan setiap nombor pada garis nombor.', 'Susun nombor-nombor itu mengikut tertib menurun.'), ans: nnA('Rujuk garis nombor.', nnHs(nnTertib(S, 0))), work: [...nnTukar(S), 'Nombor yang berada di sebelah kanan garis nombor adalah lebih besar.'], fig: nnGaris(-6, 5, 1, []), figAns: nnGaris(-6, 5, 1, S.map(s => ({ v: nnNil(s), t: s.includes('%') ? s : s }))) });
};
NN.besar = r => {
  const S = [r.p([['4.5%', '3|50'], ['12%', '1|8'], ['35%', '9|25'], ['7.5%', '3|50'], ['62%', '5|8'], ['88%', '7|8']]), r.p([['r3', '180%'], ['r10', '3.2'], ['pi', '310%'], ['r5', '9|4'], ['c9', '2.1'], ['r2', '7|5']])].map(p => r.i(0, 1) ? p : p.slice().reverse()), B = S.map(([a, b]) => nnNil(a) > nnNil(b) ? a : b);
  return nnQs('banding', { q: nnB('Yang manakah lebih besar? Tunjukkan cara anda membanding.', ...S.map(([a, b]) => `${nnH(a)} atau ${nnH(b)}`)), ans: nnA(...B.map(nnH)), work: ['Tukar kedua-dua nombor kepada perpuluhan sebelum membanding.', ...S.map(([a, b], i) => `(${'ab'[i]}) ${[a, b].map(x => /^-?\d+(\.\d+)?$/.test(x) ? nnH(x) : `${nnH(x)} ${nnAnggar(x)}`).join(', ')}<br>Maka, ${nnH(a)} ${nnNil(a) > nnNil(b) ? '&gt;' : '&lt;'} ${nnH(b)}.`)] });
};
NN.semua = (r, i) => {
  const [f, g] = (A => i == null ? r.p(A) : A[i % A.length])([[18, 6], [20, 5], [12, 4], [24, 4], [21, 3], [15, 3]]), n = -r.i(3, 9), d = r.p(['0.375', '0.25', '0.6', '1.5']), t = i == null ? r.p(['r3', 'r7', 'r2', 'r6']) : ['r7', 'r3'][i % 2], S = nnShuf(r, [n + '', `${f}|${g}`, d, t, 'pi']), x = nnX(`${f}|${g}-(${n})`);
  return nnQs('susun', { q: nnJ(`Diberi: ${nnHs(S)}`, 'Kenal pasti nombor nisbah dan nombor tak nisbah.', 'Susun semua nombor itu mengikut tertib menurun.', `Hitung nilai bagi ${fr(f, g)} − (${nnD(n)}).`), ans: nnA(`Nombor nisbah: ${nnHs(S.filter(nnNis))}<br>Nombor tak nisbah: ${nnHs(S.filter(s => !nnNis(s)))}`, nnHs(nnTertib(S, 0)), x.a), work: [`${fr(f, g)} = ${f / g} ialah integer.`, ...nnTukar(S.filter(s => !nnNis(s))), `(c) ${fr(f, g)} − (${nnD(n)}) = ${f / g} + ${-n} = ${x.a}`] });
};
NN.silap11 = nnPilih([
  r => { const [a, b] = r.p([[8, 3], [15, 6], [12, 9], [20, 7]]), N = nnNm(r); return { q: `${N} berkata, “−${a} lebih besar daripada −${b} kerana ${a} lebih besar daripada ${b}.”<br>Adakah ${N} betul? Berikan sebab untuk jawapan anda.`, ans: `Tidak betul. −${a} berada di sebelah kiri −${b} pada garis nombor, maka −${a} &lt; −${b}.`, work: ['Pada garis nombor, nilai nombor semakin berkurang ke arah kiri.', `−${a} berada di sebelah kiri −${b}.`, `Maka, −${a} kurang daripada −${b}.`] }; },
  r => { const [a, b] = r.p([[16, 4], [81, 9], [121, 11], [144, 12]]), N = nnNm(r); return { q: `${N} berkata, “${rt(a)} ialah nombor tak nisbah kerana nombor itu mempunyai tanda punca kuasa dua.”<br>Adakah ${N} betul? Berikan sebab untuk jawapan anda.`, ans: `Tidak betul. ${rt(a)} = ${b} = ${fr(b, 1)}, maka ${rt(a)} ialah nombor nisbah.`, work: [`${rt(a)} = ${b}`, `${b} dapat diungkapkan dalam bentuk pecahan, iaitu ${fr(b, 1)}.`] }; },
  r => { const [s, a, b] = r.p([['0.888…', 8, 9], ['0.222…', 2, 9], ['0.4545…', 5, 11], ['0.2727…', 3, 11]]), N = nnNm(r); return { q: `${N} berkata, “${s} ialah nombor tak nisbah kerana digit selepas titik perpuluhannya tidak berakhir.”<br>Adakah ${N} betul? Berikan sebab untuk jawapan anda.`, ans: `Tidak betul. ${s} ialah perpuluhan berulang yang dapat diungkapkan dalam bentuk pecahan, iaitu ${fr(a, b)}. Maka, nombor itu ialah nombor nisbah.`, work: [`${a} ÷ ${b} = ${s}`, 'Perpuluhan berulang ialah nombor nisbah. Perpuluhan tak berulang ialah nombor tak nisbah.'] }; },
  r => { const [a, b, c] = r.p([['0.35', '0.4', 0.4], ['0.62', '0.7', 0.7], ['0.18', '0.2', 0.2], ['1.25', '1.3', 1.3]]), N = nnNm(r), x = a.split('.')[1], y = b.split('.')[1]; return { q: `${N} berkata, “${a} lebih besar daripada ${b} kerana ${+x} lebih besar daripada ${+y}.”<br>Adakah ${N} betul? Berikan sebab untuk jawapan anda.`, ans: `Tidak betul. ${b} = ${b}0, dan ${b}0 lebih besar daripada ${a}.`, work: [`Tulis kedua-dua nombor dengan dua tempat perpuluhan: ${a} dan ${b}0.`, `Maka, ${a} &lt; ${b}.`] }; },
  r => { const [a, b] = r.p([[-7, 'integer'], [-12, 'integer'], [-30, 'integer']]), N = nnNm(r); return { q: `${N} berkata, “${nnM(a)} ialah integer. ${nnM(a)} juga ialah nombor nisbah dan nombor nyata.”<br>Adakah ${N} betul? Berikan sebab untuk jawapan anda.`, ans: `Betul. ${nnM(a)} ialah integer negatif dan dapat diungkapkan sebagai ${'−' + fr(-a, 1)}. Semua nombor nisbah ialah nombor nyata.`, work: ['Semua integer ialah nombor nisbah.', 'Nombor nyata terdiri daripada nombor nisbah dan nombor tak nisbah.'] }; }
], 'silap');
NN.suhu = r => {
  const V = r.p([[-5, 15, 24, -2, 8], [-3.5, 11, -6, 19, 4], [-8, -1.5, 7, 13, -4], [2, -7, -2.5, 16, 9]]), K = ['P', 'Q', 'R', 'S', 'T'], S = nnTertib(V.map(String), 1), k = v => `<i>${K[V.map(String).indexOf(v)]}</i>`;
  return nnQs('susun', { q: nnJ('Jadual menunjukkan suhu pada pukul 6:00 pagi di lima buah stesen kaji cuaca.', 'Stesen yang manakah mencatatkan suhu tertinggi dan suhu terendah?', 'Susun stesen itu daripada suhu terendah kepada suhu tertinggi.'), ans: nnA(`Suhu tertinggi: stesen ${k(S[4])}, suhu terendah: stesen ${k(S[0])}`, S.map(k).join(', ')), work: [`Tertib menaik: ${S.map(s => nnM(s) + '°C').join(', ')}`], fig: nnTbl(['Stesen', 'Suhu (°C)'], V.map((v, i) => [`<i>${K[i]}</i>`, nnM(v)])) });
};
NN.titik = r => {
  const [s, v] = r.p([['r7', 2.6], ['r3', 1.7], ['r12', 3.5], ['-r5', -2.2], ['-r10', -3.2], ['c30', 3.1], ['-r2', -1.4], ['r20', 4.5]]), lo = Math.floor(nnNil(s)), x = nnNil(s), C = [x, ...nnAmbil(r, [x - 1, x + 1, x - 2.1, x + 2.1, -x].filter(y => y > -5.4 && y < 5.4 && Math.abs(y - x) > .6), 4)].reduce((a, y) => a.some(z => Math.abs(z - y) < .5) || a.length > 3 ? a : [...a, y], []).sort((a, b) => a - b), i = C.indexOf(x), sq = +s.replace(/\D/g, ''), k = s.includes('c') ? 3 : 2, L = Math.floor(Math.abs(x) + 1e-9);
  return nnQs('rajah', { q: `Titik yang manakah mewakili ${nnH(s)} pada garis nombor? Berikan sebab untuk jawapan anda.`, ans: `Titik <i>${'PQRS'[i]}</i>, kerana ${nnH(s)} berada antara ${nnM(lo)} dengan ${nnM(lo + 1)}${''}.`, work: [`${nnD(L ** k)} &lt; ${sq} &lt; ${nnD((L + 1) ** k)}, maka ${L} &lt; ${k === 3 ? rt(sq, 3) : rt(sq)} &lt; ${L + 1}`, ...(x < 0 ? [`Tandanya negatif, maka ${nnM(lo)} &lt; ${nnH(s)} &lt; ${nnM(lo + 1)}`] : []), `${nnH(s)} ${nnAnggar(s)}`], fig: nnGaris(-6, 6, 1, C.map((v, j) => ({ v, t: 'PQRS'[j] }))) });
};

/* =================== 1.1 · sukar =================== */
const NNK1 = [
  r => { const V = r.p([[-2400, 3150, -2850, 1900], [-1750, -960, 4200, 3800], [2650, -3100, -1300, 2100], [-540, 1280, -1420, 960]]), K = ['P', 'Q', 'R', 'S'], S = nnTertib(V.map(String), 0), k = v => `<i>${K[V.map(String).indexOf(v)]}</i>`, a = V[K.indexOf('P')]; return { q: nnJ('Jadual menunjukkan untung atau rugi empat buah cawangan sebuah kedai roti pada bulan Jun. Nombor positif mewakili keuntungan dan nombor negatif mewakili kerugian.', 'Cawangan yang manakah mengalami kerugian paling besar?', 'Susun cawangan itu daripada keuntungan paling besar kepada kerugian paling besar.', 'Cawangan <i>T</i> mengalami kerugian yang lebih kecil daripada semua cawangan yang rugi. Berikan satu nilai yang mungkin bagi cawangan <i>T</i>.'), ans: nnA(`Cawangan ${k(S[3])}`, S.map(k).join(', '), `Mana-mana nombor negatif yang lebih besar daripada ${nnM(nnRb(S.filter(s => +s < 0)[0]))}. Contoh: −RM${nnRb(Math.floor(-S.filter(s => +s < 0)[0] / 200) * 100)}`), work: [`Tertib menurun: ${S.map(s => nnM(nnRb(s))).join(', ')}`, `Nombor negatif yang paling kecil ialah ${nnM(nnRb(S[3]))}.`, 'Kerugian yang lebih kecil diwakili oleh nombor negatif yang lebih hampir dengan sifar.'], fig: nnTbl(['Cawangan', 'Untung atau rugi (RM)'], V.map((v, i) => [`<i>${K[i]}</i>`, nnM(nnRb(v))])) }; },
  r => { const D = r.p([['35%', '3|8', '0.36'], ['30%', '1|3', '0.32'], ['45%', '2|5', '0.42'], ['15%', '1|8', '0.14']]), B = nnTertib(D, 0), K = ['A', 'B', 'C']; return { q: nnJ('Tiga buah kedai menjual kasut sukan yang sama dengan harga asal yang sama. Jadual menunjukkan potongan harga yang ditawarkan oleh setiap kedai.<br>Kedai yang manakah menawarkan harga paling murah? Tunjukkan pengiraan anda.'), ans: `Kedai ${K[D.indexOf(B[0])]}`, work: [...D.map((d, i) => `Kedai ${K[i]}: ${/^\d+\.\d+$/.test(d) ? d : `${nnH(d)} ${nnAnggar(d)}`}`), `${B.map(nnH).join(' &gt; ')}`, 'Potongan harga yang paling besar memberi harga yang paling murah.'], fig: nnTbl(['Kedai', 'Potongan harga'], D.map((d, i) => [K[i], i ? `${nnH(d)} daripada harga asal` : nnH(d)])) }; },
  r => { const V = r.p([[-0.4, 0.3, -0.15, 0.25], [0.12, -0.35, 0.4, -0.2], [-0.05, 0.3, -0.28, 0.1], [0.45, -0.1, -0.5, 0.18]]), K = ['P', 'Q', 'R', 'S'], S = V.slice().sort((a, b) => a - b), H = V.slice().sort((a, b) => Math.abs(a) - Math.abs(b))[0], k = v => `<i>${K[V.indexOf(v)]}</i>`; return { q: nnJ('Sebuah kilang menghasilkan paku yang sepatutnya berukuran 50 mm. Jadual menunjukkan beza panjang empat batang paku daripada 50 mm. Nombor negatif bermaksud paku itu lebih pendek daripada 50 mm.', 'Paku yang manakah paling pendek? Hitung panjangnya, dalam mm.', 'Paku yang manakah mempunyai panjang yang paling hampir dengan 50 mm? Berikan sebab untuk jawapan anda.'), ans: nnA(`Paku ${k(S[0])}, ${nnD(50 + S[0])} mm`, `Paku ${k(H)}, kerana bezanya daripada 50 mm hanya ${nnD(Math.abs(H))} mm.`), work: [`Tertib menaik: ${S.map(nnD).join(', ')}`, `50 + (${nnD(S[0])}) = ${nnD(50 + S[0])}`, `${nnD(H)} ialah nombor yang paling hampir dengan sifar.`], fig: nnTbl(['Paku', 'Beza panjang (mm)'], V.map((v, i) => [`<i>${K[i]}</i>`, nnD(v)])) }; },
  r => { const [d, p, k] = r.p([[18, 12, 3], [25, 14, 5], [30, 9.5, 4], [45, 16, 2]]); return { q: nnJ(`Sebuah dron terbang ${d} m di atas aras laut. Seorang penyelam berada ${p} m di bawah aras laut. Kedalaman sebuah kapal selam pula ialah ${k} kali kedalaman penyelam itu.`, 'Wakilkan kedudukan dron, penyelam dan kapal selam dengan menggunakan nombor positif atau nombor negatif.', 'Banding kedudukan penyelam dan kapal selam dengan menggunakan simbol <span style="white-space:nowrap">“&lt;” atau “&gt;”</span>.'), ans: nnA(`Dron: +${d} m, penyelam: −${p} m, kapal selam: −${k * p} m`, `−${p} &gt; −${k * p}`), work: [`Kedalaman kapal selam = ${k} × ${p} = ${k * p} m`, `−${p} berada di sebelah kanan −${k * p} pada garis nombor, maka penyelam berada lebih tinggi daripada kapal selam.`] }; },
  r => { const [i, t, n, p] = r.p([['-3', 'r5', '-2.5', '1.2'], ['-7', 'pi', '-3|4', '2.6'], ['-1', 'r11', '-1.4', '5|3'], ['-12', 'c7', '-0.9', '9|4']]), h = r.p(['3|4', '0.6', '2|7', '0.25']), S = nnShuf(r, [i, t, n, p, h]); return { q: nnJ(`Lima keping kad ditulis dengan nombor yang berikut.<br><b>${nnHs(S)}</b><br>Tentukan nombor pada kad <i>A</i>, <i>B</i>, <i>C</i>, <i>D</i> dan <i>E</i> berdasarkan maklumat dalam jadual.`), ans: `<i>A</i> = ${nnH(i)}, <i>B</i> = ${nnH(t)}, <i>C</i> = ${nnH(n)}, <i>D</i> = ${nnH(p)}, <i>E</i> = ${nnH(h)}`, work: [`Satu-satunya integer ialah ${nnH(i)}.`, `${nnH(t)} ialah perpuluhan tak berulang.`, `Nombor negatif yang tinggal ialah ${nnH(n)}.`, `Nombor nisbah yang lebih besar daripada 1 ialah ${nnH(p)}. Kad yang tinggal ialah ${nnH(h)}.`], fig: nnTbl(['Kad', 'Maklumat'], [['<i>A</i>', 'Integer'], ['<i>B</i>', 'Nombor tak nisbah'], ['<i>C</i>', 'Lebih kecil daripada 0 tetapi bukan integer'], ['<i>D</i>', 'Nombor nisbah yang lebih besar daripada 1'], ['<i>E</i>', 'Kad yang tinggal']]) }; },
  r => { const [a, b, x, y] = r.p([[1, 5, 15, 33], [2, 3, 23, 99], [4, 7, 47, 99], [1, 8, 18, 99]]), A = `0.${a}${b}${a}${b}…`, B = `0.${a}${b}${a}${b}&#8288;${b}${a}${b}${b}${b}…`, g = nnQ(a * 10 + b, 99), N = nnNm(r); return { q: nnJ(`Diberi dua perpuluhan, iaitu ${A} dan ${B}<br>${N} berkata bahawa kedua-dua perpuluhan ini ialah nombor nisbah kerana kedua-duanya hanya mengandungi digit ${a} dan ${b}.<br>Adakah ${N} betul? Berikan sebab untuk jawapan anda.`), ans: `Tidak betul. ${A} ialah perpuluhan berulang, maka nombor itu ialah nombor nisbah. Digit dalam ${B} tidak berulang mengikut kumpulan yang tetap, maka nombor itu ialah nombor tak nisbah.`, work: [`${A} mengulang kumpulan digit ${a}${b}. Nilainya ialah ${nnFr(g)}.`, `Dalam ${B} bilangan digit ${b} bertambah setiap kali, maka tiada kumpulan digit yang berulang.`] }; },
  r => { const [a, s] = r.p([[-1.5, .75], [-2, .5], [-0.8, .4], [-1, .25]]), v = k => Math.round((a + k * s) * 100) / 100, V = [0, 1, 2, 3, 4, 5].map(v), T = L => nnGaris(v(-1), v(6), s, [1, 3, 4].map((k, i) => ({ v: V[k], t: L ? '' + V[k] : 'PQR'[i] })), { label: [V[0], V[5]] }); return { q: nnJ('Pada garis nombor ini, jarak antara setiap dua senggatan yang bersebelahan adalah sama.', 'Cari nilai <i>P</i>, <i>Q</i> dan <i>R</i>.', 'Antara <i>P</i> dan <i>Q</i>, yang manakah lebih hampir dengan sifar?'), ans: nnA(`<i>P</i> = ${nnD(V[1])}, <i>Q</i> = ${nnD(V[3])}, <i>R</i> = ${nnD(V[4])}`, Math.abs(V[1]) === Math.abs(V[3]) ? 'Kedua-duanya sama jauh dari sifar.' : `<i>${Math.abs(V[1]) < Math.abs(V[3]) ? 'P' : 'Q'}</i>`), work: [`Jarak antara ${nnD(V[0])} dengan ${nnD(V[5])} ialah ${nnD(V[5] - V[0])} unit, iaitu 5 bahagian yang sama.`, `Satu bahagian = ${nnD(V[5] - V[0])} ÷ 5 = ${s} unit`, `<i>P</i> = ${nnD(V[0])} + ${s} = ${nnD(V[1])}, <i>Q</i> = ${nnD(V[2])} + ${s} = ${nnD(V[3])}, <i>R</i> = ${nnD(V[3])} + ${s} = ${nnD(V[4])}`], fig: T(0), figAns: T(1) }; },
  r => { const [s, d, a, b, w] = r.p([['pi', '3.1415…', '22|7', '3.14', '3.1428…'], ['r2', '1.4142…', '17|12', '1.4', '1.4166…'], ['r3', '1.7320…', '7|4', '1.7', '1.75'], ['r5', '2.2360…', '9|4', '2.2', '2.25']]), x = nnNil(s), z = v => (Math.abs(v - x)).toFixed(4), pa = Math.abs(nnNil(a) - x), pb = Math.abs(+b - x), [M, N] = nnAmbil(r, NNNAMA, 2); return { q: nnJ(`Nilai ${nnH(s)} ialah ${d} Dalam pengiraan, ${M} menggunakan ${nnH(a)} dan ${N} menggunakan ${b} untuk mewakili ${nnH(s)}.`, `Susun ${nnH(s)}, ${nnH(a)} dan ${b} mengikut tertib menaik.`, `Nilai siapakah yang lebih hampir dengan ${nnH(s)}? Tunjukkan pengiraan anda.`), ans: nnA(nnHs(nnTertib([s, a, b], 1)), pa < pb ? M : N), work: [`${nnH(a)} = ${w}`, `Beza antara ${nnH(a)} dengan ${nnH(s)} ≈ ${z(nnNil(a))}`, `Beza antara ${b} dengan ${nnH(s)} ≈ ${z(+b)}`, `${Math.min(pa, pb).toFixed(4)} &lt; ${Math.max(pa, pb).toFixed(4)}`] }; }
];
NN.k11 = nnPilih(NNK1, 'cerita');
NN.antara = r => {
  const [a, b] = r.p([['-3.5', 'r7'], ['-2_1|4', 'pi'], ['-r5', '1.8'], ['-4.2', '-1|2'], ['-r10', '75%'], ['-5|2', 'r12'], ['-1.9', '340%'], ['-pi', '1_1|3']]), I = []; for (let k = -9; k < 9; k++) if (k > nnNil(a) && k < nnNil(b)) I.push(k);
  return nnQs('banding', { q: `<i>x</i> ialah integer yang lebih besar daripada ${nnH(a)} tetapi kurang daripada ${nnH(b)}.<br>Senaraikan semua nilai yang mungkin bagi <i>x</i>. Seterusnya, nyatakan nilai <i>x</i> yang paling kecil.`, ans: `${I.map(nnD).join(', ')}<br>Nilai <i>x</i> yang paling kecil ialah ${nnD(I[0])}.`, work: [...nnTukar([a, b]), `Integer antara ${nnH(a)} dengan ${nnH(b)} ialah ${I.map(nnD).join(', ')}.`] });
};
NN.terbuka = r => {
  const n = r.p([-4, -3, -2, 1, 2, 3, 4, 5]), a = n, b = n + 1, m = Math.min(Math.abs(a), Math.abs(b)), q = m * m + r.i(1, 2 * m), s = n < 0 ? '−' : '', d = nnD(n + r.p([.3, .5, .7]));
  return nnQs('kelas', { q: nnB(`Berikan satu contoh bagi setiap nombor yang berikut.`, `Nombor nisbah antara ${nnM(a)} dengan ${nnM(b)}`, `Nombor tak nisbah antara ${nnM(a)} dengan ${nnM(b)}`), ans: nnA(`Contoh: ${d}`, `Contoh: ${s}${rt(q)}`) + '<br>Terima jawapan lain yang betul.', work: [`(a) Mana-mana pecahan, perpuluhan berakhir atau perpuluhan berulang antara ${nnM(a)} dengan ${nnM(b)} ialah nombor nisbah.`, `(b) ${m * m} &lt; ${q} &lt; ${(m + 1) ** 2}, maka ${m} &lt; ${rt(q)} &lt; ${m + 1}.${n < 0 ? ` Oleh itu, ${nnM(a)} &lt; −${rt(q)} &lt; ${nnM(b)}.` : ''}`, `${rt(q)} ialah perpuluhan tak berulang kerana ${q} bukan kuasa dua sempurna.`] });
};

/* =================== 1.2 · mudah =================== */
const nnK = v => (v < 0 ? `(${v})` : '' + v);
NN.tambahInt = r => { const A = nnX(r.i(0, 1) ? `-${r.i(3, 15)}+(-${r.i(2, 12)})` : `${r.i(3, 14)}+(-${r.i(3, 18)})`), B = nnX(r.p([() => `${r.i(2, 9)}-${r.i(10, 20)}`, () => `-${r.i(2, 12)}-${r.i(3, 12)}`, () => `-${r.i(4, 15)}+${r.i(3, 18)}`])()), C = nnX(`${r.p(['', '-'])}${r.i(2, 12)}-(-${r.i(3, 15)})`); return nnQs('hitung', nnBhg(NNTK, [A, B, C], ['+ (−) hasilnya −.', '− (−) hasilnya +.'])); };
NN.darabInt = r => { const a = r.i(2, 12), b = r.i(3, 9), c = r.i(3, 12), d = r.i(2, 9), e = r.i(3, 9), f = r.i(6, 15), A = nnX(r.p([`(-${a})*${b}`, `${a}*(-${b})`])), B = nnX(r.p([`(-${c})(-${d})`, `-${c}(-${d})`])), C = nnX(r.p([`(-${e * f}):${e}`, `${e * f}:(-${e})`, `B{-${e * f};-${e}}`])); return nnQs('hitung', nnBhg(NNTK, [A, B, C], ['Tanda sama, hasilnya positif. Tanda berlainan, hasilnya negatif.'])); };
NN.arka = r => {
  let a, b; do { a = r.i(-7, 7); b = nnNZ(r, -9, 9); } while (Math.abs(a + b) > 8 || Math.abs(b) < 3 || a === 0); const t = b > 0 ? `${nnM(a)} + ${b}` : `${nnM(a)} + (${nnM(b)})`;
  return nnQs('rajah', { q: 'Garis nombor menunjukkan satu operasi penambahan integer yang bermula dari titik bertanda.<br>Tuliskan operasi itu. Seterusnya, cari jawapannya.', ans: `${t} = ${nnM(a + b)}`, work: [`Bermula dari ${nnM(a)}, gerakkan ${Math.abs(b)} unit ke ${b > 0 ? 'kanan' : 'kiri'}.`, `Pergerakan ke ${b > 0 ? 'kanan mewakili penambahan integer positif' : 'kiri mewakili penambahan integer negatif'}.`, `${t} = ${nnM(a + b)}`], fig: nnGaris(-9, 9, 1, [], { ark: [a, a + b] }) });
};
NN.corak = r => { const n = r.p([3, 5, 6, 7, 8, 9]), k = [2, 1, 0, -1, -2, -3], T = L => nnTbl(null, k.map((x, i) => [`−${n} × ${nnP(x)}`, L || i < 3 ? nnD(-n * x) : '___'])); return nnQs('hukum', { q: 'Lengkapkan jadual pendaraban yang berikut dengan mengikut corak hasil darabnya. Seterusnya, nyatakan tanda bagi hasil darab dua nombor negatif.', ans: `${nnList([n, 2 * n, 3 * n])}<br>Hasil darab dua nombor negatif ialah nombor positif.`, work: [`Hasil darab bertambah ${n} setiap baris: ${k.map(x => nnD(-n * x)).join(', ')}`, '(−) × (−) = (+)'], fig: T(0), figAns: T(1) }); };
NN.hukum = r => {
  const a = r.i(12, 48), b = r.i(13, 59), c = r.i(3, 9), d = r.i(3, 12), e = r.i(4, 9), f = r.i(2, 9), g = r.p([10, 20, 30]), [p, q] = r.p([[1, 2], [1, 3], [2, 5], [3, 4]]);
  const L = nnShuf(r, [
    [r.p([[`${a} + ${b} = ___ + ${a}`, b], [`${a} × ${c} = ${c} × ___`, a]]), 'Kalis tukar tertib', 'Kedudukan dua nombor ditukar.'],
    [r.p([[`(${a} + ${b}) + ${c} = ${a} + (___ + ${c})`, b], [`(${c} × ${d}) × ${e} = ${c} × (${d} × ___)`, e]]), 'Kalis sekutuan', 'Kumpulan nombor dalam tanda kurung ditukar.'],
    [r.p([[`${e} × (${g} + ${f}) = (${e} × ${g}) + (___ × ${f})`, e], [`${d} × (${g} − ${fr(p, q)}) = (${d} × ${g}) − (${d} × ___)`, fr(p, q)]]), 'Kalis agihan', 'Nombor di luar tanda kurung didarab dengan setiap nombor di dalam tanda kurung.']
  ]).slice(0, 2);
  return nnQs('hukum', { q: nnB('Lengkapkan tempat kosong. Seterusnya, namakan hukum operasi asas aritmetik yang digunakan.', ...L.map(x => x[0][0])), ans: nnA(...L.map(x => `${x[0][1]}; ${x[1]}`)), work: L.map((x, i) => `(${'ab'[i]}) ${x[2]}`) });
};
const NNPT = [
  r => { const n = r.i(113, 987), v = nnRb(100 * n); return [`25 × ${n} × 4`, v, `= (25 × 4) × ${n}`, `= 100 × ${n}`]; },
  r => { const b = r.i(23, 88), c = r.i(1, 9), y = b % 10 === 0 ? 10 : 10 - b % 10, a = r.i(121, 489), z = b + y; return [`${a} + ${b} + ${y}`, a + z, `= ${a} + (${b} + ${y})`, `= ${a} + ${z}`]; },
  r => { const [p, q] = r.p([[3, 4], [2, 5], [1, 2], [3, 5], [1, 4]]), k = r.p([99, 101]), v = nnD(p * k / q), u = p * 100 / q; return [`${fr(p, q)} × ${k}`, v, `= ${fr(p, q)} × (100 ${k < 100 ? '−' : '+'} 1)`, `= ${u} ${k < 100 ? '−' : '+'} ${nnD(p / q)}`]; },
  r => { const a = r.i(3, 9), q = a, p = r.i(1, q - 1), w = r.i(5, 12); return [`${a} × (${w} − ${fr(p, q)})`, a * w - p, `= (${a} × ${w}) − (${a} × ${fr(p, q)})`, `= ${a * w} − ${p}`]; },
  r => { const a = r.p([7, 13, 16, 24, 37]), b = r.i(23, 77); return [`${a} × ${b} + ${a} × ${100 - b}`, nnRb(100 * a), `= ${a} × (${b} + ${100 - b})`, `= ${a} × 100`]; },
  r => { const a = r.i(4, 9), k = r.p([98, 99, 102, 103]), d = Math.abs(100 - k); return [`${a} × ${k}`, a * k, `= ${a} × (100 ${k < 100 ? '−' : '+'} ${d})`, `= ${100 * a} ${k < 100 ? '−' : '+'} ${a * d}`]; },
  r => { const p = r.p([12, 14, 17, 21, 23, 26, 28, 35, 39, 43, 46]), m = r.i(13, 79); return [`${nnD(p / 10)} + ${nnD(m / 10)} + ${nnD((100 - p) / 10)}`, nnD(10 + m / 10), `= (${nnD(p / 10)} + ${nnD((100 - p) / 10)}) + ${nnD(m / 10)}`, `= 10 + ${nnD(m / 10)}`]; }
];
const NNPH = ['Kalis tukar tertib dan kalis sekutuan', 'Kalis sekutuan', 'Kalis agihan', 'Kalis agihan', 'Kalis agihan', 'Kalis agihan', 'Kalis tukar tertib dan kalis sekutuan'];
NN.pantas = (r, i) => { const I = i == null ? nnAmbil(r, [0, 1, 2, 3, 4, 5, 6], 2) : [[0, 2], [1, 3], [6, 4], [0, 5]][i % 4], X = I.map(i => NNPT[i](r)); return nnQs('hukum', { q: nnB('Gunakan hukum operasi asas aritmetik untuk menghitung setiap yang berikut secara congak.', ...X.map(x => x[0])), ans: nnA(...X.map(x => x[1])), work: X.map((x, i) => `(${'ab'[i]}) ${x[0]}<br>${x[2]} &nbsp; ${NNPH[I[i]]}<br>${x[3]}<br>= ${x[1]}`) }); };
const NNPC = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [3, 8], [5, 8], [7, 10], [3, 10], [4, 9], [5, 12]];
const nnPc = (r, w) => { const [a, b] = r.p(NNPC); return w ? `${w}_${a}|${b}` : `${a}|${b}`; };
const nnBezaD = x => { const d = x.L[0].match(/<span>\d+<\/span><\/span>/g) || []; return new Set(d).size === d.length; };
NN.pecTT = r => { const A = nnCari(r, r => `${r.i(2, 8)}_${r.p(NNPC).join('|')}+(-${r.i(1, 6)}_${r.p(NNPC).join('|')})`, (v, x) => v.n !== 0 && v.d > 1 && v.d <= 20 && nnBezaD(x)), B = nnCari(r, r => r.p([() => `-${nnPc(r, r.i(1, 5))}+(-${nnPc(r)})`, () => `-${nnPc(r)}-${nnPc(r)}`, () => `${nnPc(r)}-(-${nnPc(r)})`])(), (v, x) => v.d > 1 && v.d <= 24 && nnBezaD(x)); return nnQs('hitung', nnBhg(NNTK, [A, B], ['Tukar nombor bercampur kepada pecahan tak wajar. Samakan penyebut sebelum menambah atau menolak.'])); };
NN.pecDB = r => { const A = nnCari(r, r => r.p([() => `${nnPc(r, r.i(1, 3))}*(-${nnPc(r)})`, () => `-${nnPc(r, r.i(1, 4))}*${nnPc(r, r.i(1, 2))}`])(), v => v.d <= 6 && Math.abs(v.n) < 60), B = nnCari(r, r => r.p([() => `${nnPc(r, r.i(1, 3))}:(-${nnPc(r)})`, () => `-${nnPc(r, r.i(1, 3))}:${nnPc(r)}`, () => `-${nnPc(r)}:(-${nnPc(r)})`])(), v => v.d <= 6 && Math.abs(v.n) < 60 && Math.abs(v.n) !== v.d); return nnQs('hitung', nnBhg(NNTK, [A, B], ['Tukar nombor bercampur kepada pecahan tak wajar.', 'Untuk membahagi, tukar ÷ kepada × dan gunakan salingan bagi pecahan pembahagi.'])); };
const nnPp = (r, a, b, t) => { let v; do v = r.i(a * 10 ** t, b * 10 ** t); while (v % 10 === 0); return (v / 10 ** t).toFixed(t); };
NN.perTT = r => { const A = nnX(r.p([() => `${nnPp(r, 20, 90, 1)}-(-${nnPp(r, 2, 9, 3)})`, () => `-${nnPp(r, 20, 90, 1)}-${nnPp(r, 2, 9, 2)}`, () => `${nnPp(r, 5, 40, 2)}+(-${nnPp(r, 1, 5, 1)})`])()), B = nnX(r.p([() => `-${nnPp(r, 3, 9, 1)}+${nnPp(r, 10, 20, 1)}`, () => `${nnPp(r, 2, 9, 1)}-${r.i(10, 18)}`, () => `-${nnPp(r, 10, 20, 1)}+${nnPp(r, 2, 9, 2)}`])()); return nnQs('hitung', nnBhg(NNTK, [A, B], ['Letakkan titik perpuluhan pada kedudukan yang sejajar.'])); };
NN.perDB = r => { const k = r.p([[.2, 1], [.3, 1], [.4, 1], [.6, 1], [.8, 1], [.05, 2], [.12, 2], [.15, 2]]), h = nnPp(r, 1, 9, 1), n = (k[0] * h).toFixed(3).replace(/0+$/, ''), A = nnX(r.p([`${nnPp(r, 1, 9, 2)}*(-${nnPp(r, 1, 5, 1)})`, `-${nnPp(r, 1, 9, 1)}*${nnPp(r, 1, 5, 1)}`])), B = nnX(r.p([`-${n}:(-${k[0]})`, `${n}:(-${k[0]})`, `-${n}:${k[0]}`])); return nnQs('hitung', nnBhg(NNTK, [A, B], ['(a) Jumlah tempat perpuluhan dalam jawapan sama dengan jumlah tempat perpuluhan bagi dua nombor yang didarab.', '(b) Tukar pembahagi kepada nombor bulat.'])); };

/* =================== 1.2 · sederhana =================== */
const NNTIP = 'Tertib operasi: tanda kurung, kemudian × dan ÷ dari kiri ke kanan, akhir sekali + dan − dari kiri ke kanan.';
NN.gabInt = r => {
  const T = [() => `-${r.i(1, 9)}+${r.i(3, 9)}*(-${r.i(2, 9)})`, () => `${r.i(4, 15)}-${r.i(5, 15)}+${r.i(2, 6)}*(${r.i(2, 6)}-${r.i(7, 14)})`], U = [() => `-${r.i(2, 6)}*(${r.i(10, 18)}-${r.i(3, 9)}):(-${r.i(2, 9)})`, () => `-${r.i(2, 12) * 5}*(-${r.i(2, 6)}):(-${r.i(5, 12)}+${r.i(15, 32)})`, () => `${r.i(30, 80)}-${r.i(3, 8)}*[${r.i(5, 15)}-(-${r.i(2, 9)})]`, () => `-${r.i(3, 12)}-${r.i(12, 48)}:[-${r.i(2, 6)}+(-${r.i(2, 6)})]`];
  const f = L => nnCari(r, () => r.p(L)(), nnKecil(150)); return nnQs('hitung', nnBhg(NNTK, [f(T), f(U)], [NNTIP]));
};
NN.pec3 = (r, i) => { const X = nnCari(r, r => nnBtk(r, i, [() => `-${nnPc(r, r.i(1, 3))}-${nnPc(r)}-(-${nnPc(r, 1)})`, () => `${nnPc(r)}-${nnPc(r, 1)}-(-${nnPc(r, r.i(0, 2))})`, () => `-${nnPc(r)}-${nnPc(r)}-(-${nnPc(r, r.i(1, 2))})`]), (v, x) => v.n !== 0 && v.d <= 12 && nnBezaD(x)); return nnQs('hitung', nnBhg('Tanpa menggunakan kalkulator, hitung yang berikut.', [X], ['Tukar nombor bercampur kepada pecahan tak wajar.', 'Samakan penyebut ketiga-tiga pecahan.'])); };
NN.gabPec = (r, i) => { const X = nnCari(r, r => nnBtk(r, i, [() => `-${nnPc(r)}*(${nnPc(r, r.i(1, 2))}-${nnPc(r, r.i(1, 3))})`, () => `-${nnPc(r)}*[${nnPc(r)}-(-${nnPc(r, 1)})]`, () => `[-${nnPc(r)}+(-${nnPc(r)})]:${nnPc(r)}`, () => `-${nnPc(r, 1)}*[-${nnPc(r)}+(-${nnPc(r, r.i(1, 2))})]`, () => `(${nnPc(r)}-${nnPc(r, 1)}):(-${nnPc(r)})`]), (v, x) => v.n !== 0 && v.d > 1 && v.d <= 10 && Math.abs(v.n) < 50 && nnBezaD(x)); return nnQs('hitung', nnBhg('Tanpa menggunakan kalkulator, hitung yang berikut. Berikan jawapan dalam bentuk termudah.', [X], ['Selesaikan operasi dalam tanda kurung dahulu.'])); };
NN.gabPer = (r, i) => { const X = nnCari(r, r => nnBtk(r, i, [() => `B{0.${r.i(12, 72)};0.${r.i(2, 9)}}*B{-0.${r.i(11, 72)};${r.p(['0.5', '0.8', '1.2', '1.5'])}}`, () => `${nnPp(r, 5, 40, 1)}*0.${r.i(12, 88)}:(-${r.p(['0.4', '0.5', '1.2', '2.5'])})`, () => `-${nnPp(r, 1, 6, 1)}*[-${nnPp(r, 1, 6, 1)}+(-${nnPp(r, 1, 5, 1)})]`, () => `0.0${r.i(2, 9)}*${nnPp(r, 1, 6, 1)}:(-0.${r.i(2, 6)})-0.${r.i(2, 9)}`]), v => nnHenti(v) && nnDp(v) <= 3 && v.n !== 0); return nnQs('hitung', nnBhg('Tanpa menggunakan kalkulator, hitung yang berikut.', [X], [NNTIP])); };
const nnNota = t => nnTbl(null, [[t]]);
const nnSil = (N, e, tulis, betul, sebab, w) => ({ q: `${N} diminta menghitung ${e}. Berikut ialah jalan kerjanya.<br>Adakah jalan kerja ${N} betul? Berikan sebab untuk jawapan anda.`, ans: betul ? `Betul. ${sebab}` : `Tidak betul. ${sebab}`, work: [w], fig: nnNota(`${e}<br>${tulis}`) });
NN.silap12 = nnPilih([
  r => { const [a, b, c] = r.p([[20, 4, 3], [30, 5, 2], [18, 3, 4], [25, 6, 2]]), N = nnNm(r), x = nnX(`${a}-${b}*${c}`); return nnSil(N, x.e, `= ${a - b} × ${c}<br>= ${(a - b) * c}`, 0, `${N} menolak dahulu. Pendaraban mesti dilakukan sebelum penolakan. Jawapan yang betul ialah ${x.a}.`, x.w); },
  r => { const a = r.i(3, 9), b = r.i(10, 16), N = nnNm(r), x = nnX(`-${a}-(-${b})`); return nnSil(N, x.e, `= −${a} − ${b}<br>= −${a + b}`, 0, `− (−) hasilnya +, maka −${a} − (−${b}) = −${a} + ${b}. Jawapan yang betul ialah ${x.a}.`, x.w); },
  r => { const [p, q, s, t] = r.p([[2, 3, 1, 4], [1, 2, 2, 5], [3, 4, 1, 6], [1, 3, 3, 5]]), N = nnNm(r), x = nnX(`-${p}|${q}-${s}|${t}`); return nnSil(N, x.e, `= −${fr(`${p} + ${s}`, `${q} + ${t}`)}<br>= −${fr(p + s, q + t)}`, 0, `${N} menambah penyebut dengan penyebut. Penyebut mesti disamakan dahulu. Jawapan yang betul ialah ${x.a}.`, x.w); },
  r => { const [a, b, c] = r.p([[24, 4, 2], [36, 6, 3], [40, 5, 2], [48, 8, 2]]), N = nnNm(r), x = nnX(`-${a}:${b}*${c}`); return nnSil(N, x.e, `= −${a} ÷ ${b * c}<br>= −${a / b / c}`, 0, `Pembahagian dan pendaraban mesti dilakukan dari kiri ke kanan. Jawapan yang betul ialah ${x.a}.`, x.w); },
  r => { const [a, b, c, d] = r.p([[7, 2, 5, 9], [10, 3, 4, 8], [6, 4, 3, 5], [12, 5, 2, 6]]), N = nnNm(r), x = nnX(`${a}+${b}*(${c}-${d})`); return nnSil(N, x.e, x.L.slice(1).map(s => '= ' + s).join('<br>'), 1, 'Operasi dalam tanda kurung dilakukan dahulu, diikuti dengan pendaraban dan akhir sekali penambahan.', x.w); }
], 'silap');
NN.kosong = r => {
  const a = r.i(3, 12), b = r.i(2, 15), c = r.i(3, 9), d = r.i(3, 12), e = r.i(2, 9), f = r.i(4, 12), s = r.p([1, -1]);
  const A = r.p([[`−${a} + ___ = ${b}`, a + b, `${b} − (−${a}) = ${b} + ${a}`], [`___ − ${a} = −${b}`, a - b, `−${b} + ${a}`], [`${a} + ___ = −${b}`, -b - a, `−${b} − ${a}`]]), B = r.p([[`___ × (−${c}) = ${nnD(s * c * d)}`, -s * d, `${nnD(s * c * d)} ÷ (−${c})`], [`___ ÷ (−${e}) = ${nnD(s * f)}`, -s * e * f, `${nnD(s * f)} × (−${e})`]]);
  return nnQs('hitung', { q: nnB('Isikan tempat kosong dengan integer yang betul.', A[0], B[0]), ans: nnA(nnD(A[1]), nnD(B[1])), work: ['Gunakan operasi songsang.', `(a) ${A[2]} = ${nnD(A[1])}`, `(b) ${B[2]} = ${nnD(B[1])}`] });
};
NN.situasi12 = nnPilih([
  r => { const [a, b, c] = r.p([[3, 5, 8], [2, 4, 9], [6, 8, 5], [4, 7, 10]]), v = a - b + c; return { q: nnJ(`Tingkat bawah tanah di sebuah pusat beli-belah diwakili oleh nombor negatif dan lobi diwakili oleh 0. Encik Kumar menaiki lif dari tingkat ${a}. Lif itu turun ${b} tingkat, kemudian naik ${c} tingkat.<br>Di tingkat berapakah Encik Kumar berada sekarang?`), ans: `Tingkat ${nnD(v)}`, work: [nnX(`${a}-${b}+${c}`).w] }; },
  r => { const [t, k, j, n] = r.p([[4, 3, 4, 5], [2, 4, 3, 6], [6, 2, 5, 9], [1, 5, 3, 4]]), x = nnX(`-${t}-${k}*${j}+${n}`); return { q: nnJ(`Suhu di dalam sebuah bilik sejuk ialah −${t}°C. Suhu itu menurun ${k}°C setiap jam selama ${j} jam. Selepas pintu bilik dibuka, suhunya meningkat sebanyak ${n}°C.<br>Hitung suhu akhir, dalam °C, bilik sejuk itu.`), ans: `${x.a}°C`, work: [x.w] }; },
  r => { const [a, b, c] = r.p([['6.5', '4.8', '3.2'], ['9.4', '5.7', '8.3'], ['12.6', '3.9', '7.5'], ['7.2', '6.4', '2.8']]), x = nnX(`-${a}-${b}+${c}`); return { q: nnJ(`Seorang penyelam berada ${a} m di bawah aras laut. Dia menyelam ${b} m lebih dalam, kemudian naik ${c} m.<br>Wakilkan kedudukan akhir penyelam itu dengan menggunakan nombor negatif.`), ans: `${x.a} m`, work: [x.w] }; },
  r => { const [L, n, p, q] = r.p([[6, 5, 3, 4], [8, 6, 5, 6], [10, 4, 7, 4], [9, 5, 6, 5]]), x = nnX(`${L}-${n}*${p > q ? `1_${p - q}|${q}` : `${p}|${q}`}`); return { q: nnJ(`Puan Rohani mempunyai ${L} m kain. Dia menjahit ${n} helai apron yang sama saiz. Setiap helai apron memerlukan ${nnFr(nnQ(p, q), 1)} m kain.<br>Berapakah panjang kain, dalam m, yang tinggal?`), ans: `${x.a} m`, work: [x.w] }; },
  r => { const [n, h, c, d] = r.p([[8, 4.5, 3, 12.9], [6, 3.8, 4, 9.5], [12, 2.4, 5, 6.2], [5, 7.6, 2, 15.4]]), j = n * h + c * d; return { q: nnJ(`${r.p(['Shanti', 'Farhana', 'Jia Hao'])} membeli ${n} batang pen dengan harga ${nnRM(h)} sebatang dan ${c} buah fail dengan harga ${nnRM(d)} sebuah.<br>Berapakah wang baki yang diterima jika dia membayar dengan dua keping wang kertas RM50?`), ans: nnRM(Math.round((100 - j) * 100) / 100), work: [`Jumlah bayaran = ${n} × ${nnRM(h)} + ${c} × ${nnRM(d)}`, `= ${nnRM(Math.round(n * h * 100) / 100)} + ${nnRM(Math.round(c * d * 100) / 100)} = ${nnRM(Math.round(j * 100) / 100)}`, `Wang baki = RM100 − ${nnRM(Math.round(j * 100) / 100)} = ${nnRM(Math.round((100 - j) * 100) / 100)}`] }; }
], 'cerita');

/* =================== 1.2 · sukar =================== */
NN.gabNis = (r, i) => {
  const X = nnCari(r, r => nnBtk(r, i, [() => `(0.${r.i(1, 9)}-${nnPc(r)})+${nnPc(r)}`, () => `-0.${r.i(2, 9)}+${nnPc(r, 1)}:(-${nnPc(r)})+0.${r.i(1, 9)}`, () => `0.${r.i(2, 9)}+${nnPc(r, r.i(1, 2))}*(-${nnPc(r)})+${r.i(1, 9) * 10}%`, () => `[(-${r.i(2, 9)})*(-${nnPc(r)})+(-${r.i(2, 9)})*25%]:0.5`, () => `${nnPc(r)}+(-${nnPc(r)}+${nnPp(r, 1, 4, 3)})`, () => `[(-${nnPp(r, 1, 6, 1)})*${r.p(['66_2|3%', '40%', '75%'])}+(-${nnPp(r, 1, 6, 1)})*25%]:(-0.${r.i(2, 6)})`]), (v, x) => v.n !== 0 && Math.abs(v.n) < 9000 && nnBezaD(x) && ((nnHenti(v) && nnDp(v) <= 3) || v.d <= 15));
  return nnQs('hitung', nnBhg('Tanpa menggunakan kalkulator, hitung yang berikut.', [X], ['Tukar peratus dan nombor bercampur kepada pecahan atau perpuluhan yang sesuai.', NNTIP]));
};
NN.kurung = (r, i) => {
  for (;;) {
    const a = r.i(3, 15), b = r.i(2, 6), c = r.i(2, 9), d = r.i(2, 9), t = r.p(['- * -', '+ * -', '- * +']).split(' '), k = i == null ? r.i(0, 1) : (i + 1) % 2, o = { '+': (x, y) => x + y, '-': (x, y) => x - y, '*': (x, y) => x * y }, L = [o[t[2]](o[t[1]](o[t[0]](a, b), c), d), o[t[0]](a, o[t[1]](b, o[t[2]](c, d))), o[t[2]](o[t[0]](a, b * c), d), o[t[0]](a, o[t[2]](b * c, d))], S = [['(', '', ')', '', ''], ['', '', '(', '', ')']], v = L[k];
    if (L.some((x, i) => i !== k && x === v) || v === 0) continue;
    const T = t.map(x => ({ '+': '+', '-': '−', '*': '×' }[x])), B = k === 0 ? `(${a} ${T[0]} ${b}) ${T[1]} ${c} ${T[2]} ${d}` : `${a} ${T[0]} ${b} ${T[1]} (${c} ${T[2]} ${d})`, x = nnX(k === 0 ? `(${a}${t[0]}${b})*${c}${t[2]}${d}` : `${a}${t[0]}${b}*(${c}${t[2]}${d})`);
    return nnQs('hukum', { q: `Letakkan sepasang tanda kurung supaya ayat matematik yang berikut menjadi benar.<br>${a} ${T[0]} ${b} × ${c} ${T[2]} ${d} = ${nnD(v)}`, ans: `${B} = ${nnD(v)}`, work: [`Tanpa tanda kurung, nilainya ialah ${nnD(o[t[2]](o[t[0]](a, b * c), d))}.`, 'Cuba letakkan tanda kurung pada pasangan nombor yang berlainan.', x.w] });
  }
};
const NNK2 = [
  r => { const [g, a, b, p, q, pc] = r.p([[6000, 3, 8, 3, 5, 2], [4800, 1, 4, 2, 3, 2.5], [5400, 4, 9, 4, 5, 2], [7200, 1, 3, 3, 4, 3]]), N = r.p(['Encik Azlan', 'Puan Lim', 'Encik Suresh', 'Puan Jamilah']), D = b % q === 0 || (b - a) % q === 0 ? b : b * q, u = D / b, s1 = a * u, s2 = (D - s1) * p / q, s3 = D - s1 - s2, sp = g * s3 / D, bl = g - sp, bb = bl * (100 + pc) / 100; return { q: nnJ(`Pendapatan ${N} ialah ${nnRM(g)} sebulan. ${fr(a, b)} daripada pendapatan itu digunakan untuk ansuran rumah dan bil utiliti. ${fr(p, q)} daripada baki itu digunakan untuk makanan dan pengangkutan. ${N} menyimpan wang selebihnya setiap bulan.`, `Berapakah jumlah wang yang disimpan oleh ${N} setiap bulan?`, `Jika semua perbelanjaan ${N} meningkat sebanyak ${pc}% pada bulan seterusnya, berapakah wang yang dapat disimpan?`), ans: nnA(nnRM(sp), nnRM(g - bb)), work: [`Baki = 1 − ${fr(a, b)} = ${nnFr(nnQ(b - a, b))} daripada pendapatan`, `Simpanan = ${fr(q - p, q)} × ${nnFr(nnQ(b - a, b))} = ${nnFr(nnQ(s3, D))} daripada pendapatan`, `(a) ${nnFr(nnQ(s3, D))} × ${nnRM(g)} = ${nnRM(sp)}`, `(b) Perbelanjaan asal = ${nnRM(g)} − ${nnRM(sp)} = ${nnRM(bl)}`, `Perbelanjaan baharu = ${fr(100 + pc, 100)} × ${nnRM(bl)} = ${nnRM(bb)}`, `Simpanan baharu = ${nnRM(g)} − ${nnRM(bb)} = ${nnRM(g - bb)}`], figAns: nnBar(nnRM(g), [[s1, 'Rumah dan|utiliti', 'tr'], [s2, 'Makanan dan|pengangkutan', 'am'], [s3, 'Simpanan', 'gr']]) }; },
  r => { const [p, q, s] = r.p([[6, 5, 700], [4, 3, 850], [3, 2, 1200], [5, 2, 1500]]), N = r.p(['Encik Halim', 'Cik Mei Yee', 'Encik Raju', 'Puan Suhaila']), g = s * p * q / (p - 1), f = nnQ(p - 1, p * q); return { q: nnJ(`${N} memberikan ${fr(1, p)} daripada gaji bulanannya kepada ibunya. ${fr(q - 1, q)} daripada baki gaji itu digunakan untuk perbelanjaan rumah. Baki terakhir sebanyak ${nnRM(s)} disimpan di dalam bank.<br>Berapakah gaji ${N} sebulan?`), ans: nnRM(g), work: [`Baki selepas memberi kepada ibu = 1 − ${fr(1, p)} = ${fr(p - 1, p)}`, `Simpanan = ${fr(1, q)} × ${fr(p - 1, p)} = ${nnFr(f)} daripada gaji`, `Gaji = ${nnRM(s)} ÷ ${nnFr(f)} = ${nnRM(g)}`] }; },
  r => { const [w, a, b, t, J, B, h] = r.p([[120, 5, 8, 12.5, 'sebuah', 'raket badminton', 130], [160, 3, 4, 8.8, 'sebuah', 'papan selaju', 250], [140, 4, 7, 15.5, 'sepasang', 'kasut bola', 300], [180, 7, 12, 16.4, 'seutas', 'jam tangan sukan', 350]]), N = r.p(['Iman', 'Jia Hui', 'Prakash']), s = Math.round((w - w * a / b - t) * 100) / 100, n = Math.ceil(h / s); return { q: nnJ(`${N} ingin membeli ${J} ${B} yang berharga ${nnRM(h)}. Dia menerima wang saku sebanyak ${nnRM(w)} sebulan. ${fr(a, b)} daripada wang itu dibelanjakan untuk makanan dan tambang bas. Sebanyak ${nnRM(t)} lagi dibelanjakan untuk alat tulis. Baki wang itu disimpan setiap bulan.`, `Hitung jumlah simpanan bulanan ${N}.`, `Berapakah bilangan bulan minimum yang diperlukan oleh ${N} untuk membeli ${B} itu?`), ans: nnA(nnRM(s), `${n} bulan`), work: [`Makanan dan tambang bas = ${fr(a, b)} × ${nnRM(w)} = ${nnRM(w * a / b)}`, `(a) Simpanan = ${nnRM(w)} − ${nnRM(w * a / b)} − ${nnRM(t)} = ${nnRM(s)}`, `(b) ${n - 1} × ${nnRM(s)} = ${nnRM(Math.round((n - 1) * s * 100) / 100)}, belum mencukupi`, `${n} × ${nnRM(s)} = ${nnRM(Math.round(n * s * 100) / 100)}, mencukupi`] }; },
  r => { const [w, a, b] = r.p([[60, 14.5, 3.8], [50, 18.9, 4.2], [80, 32.6, 5.5], [40, 12.3, 2.6]]), n = Math.floor((w - a) / b + 1e-9), bk = Math.round((w - a - n * b) * 100) / 100, N = r.p(['Zulaikha', 'Chong Wei', 'Nitya']); return { q: nnJ(`${N} mempunyai wang sebanyak ${nnRM(w)}. Dia membeli sebuah bekas pensel dan beberapa buah buku nota. Jadual menunjukkan harga barang itu.`, `Berapakah bilangan maksimum buku nota yang boleh dibeli oleh ${N}?`, `Berapakah baki wang ${N}?`), ans: nnA(`${n} buah buku nota`, nnRM(bk)), work: [`Baki selepas membeli bekas pensel = ${nnRM(w)} − ${nnRM(a)} = ${nnRM(Math.round((w - a) * 100) / 100)}`, `${nnRM(Math.round((w - a) * 100) / 100)} ÷ ${nnRM(b)} = ${((w - a) / b).toFixed(2).slice(0, -1)}…, maka ${n} buah buku nota`, `(b) ${nnRM(w)} − ${nnRM(a)} − ${n} × ${nnRM(b)} = ${nnRM(bk)}`], fig: nnTbl(['Barang', 'Harga'], [['Bekas pensel', nnRM(a)], ['Buku nota', `${nnRM(b)} sebuah`]]) }; },
  r => { const [p, a, b, c, k] = r.p([[82.5, 4.8, 2.35, 3.6, 76], [90.2, 6.5, 1.9, 4.75, 82], [68.4, 3.25, 2.6, 5.9, 62.5], [75, 5.2, 1.85, 2.4, 68]]), v = Math.round((p - a + b - c) * 100) / 100, ok = v >= k; return { q: nnJ(`Paras air di sebuah empangan ialah ${p} m pada awal bulan Februari. Bekalan air akan dicatu jika paras air kurang daripada ${k} m. Jadual menunjukkan perubahan paras air dalam tempoh tiga minggu.<br>Adakah bekalan air perlu dicatu selepas tiga minggu? Berikan sebab untuk jawapan anda.`), ans: ok ? `Tidak perlu, kerana paras air ialah ${nnD(v)} m, iaitu tidak kurang daripada ${k} m.` : `Perlu, kerana paras air ialah ${nnD(v)} m, iaitu kurang daripada ${k} m.`, work: [nnX(`${p}+(-${a})+${b}+(-${c})`).w, `${nnD(v)} ${ok ? '&gt;' : '&lt;'} ${k}`], fig: nnTbl(['Minggu', 'Perubahan paras air (m)'], [['1', '−' + a], ['2', '+' + b], ['3', '−' + c]]) }; },
  r => { const [t, h, s] = r.p([[24, '2.5', -9], [27, '3.5', -6], [21, '2.5', -12], [30, '4', -3]]); return { q: nnJ(`Suhu udara menurun sebanyak 6°C bagi setiap pertambahan ketinggian 1 km. Suhu di kaki sebuah gunung ialah ${t}°C.`, `Hitung suhu, dalam °C, pada ketinggian ${h} km dari kaki gunung itu.`, `Pada ketinggian berapakah, dalam km, suhu udara ialah ${nnM(s)}°C?`), ans: nnA(`${nnD(t - 6 * h)}°C`, `${nnD((t - s) / 6)} km`), work: [`(a) ${t} − 6 × ${h} = ${t} − ${nnD(6 * h)} = ${nnD(t - 6 * h)}`, `(b) Penurunan suhu = ${t} − (${nnM(s)}) = ${t - s}°C`, `Ketinggian = ${t - s} ÷ 6 = ${nnD((t - s) / 6)} km`] }; },
  r => { const [n, c, w, b, s, T] = r.p([[20, 13, 5, 4, 2, 50], [25, 16, 6, 5, 3, 53], [30, 21, 7, 3, 1, 62], [20, 12, 6, 5, 2, 72]]), [M, N] = nnAmbil(r, NNNAMA, 2), y = (T + s * n) / (b + s); return { q: nnJ(`Satu kuiz Matematik mengandungi ${n} soalan. Peserta mendapat ${b} markah bagi setiap jawapan betul dan −${s} markah bagi setiap jawapan salah. Tiada markah diberikan bagi soalan yang tidak dijawab.`, `${M} menjawab ${c} soalan dengan betul dan ${w} soalan dengan salah. Hitung jumlah markah ${M}.`, `${N} menjawab semua soalan dan mendapat ${T} markah. Berapakah bilangan soalan yang dijawab dengan betul oleh ${N}?`), ans: nnA(`${c * b - w * s} markah`, `${y} soalan`), work: [`(a) ${c} × ${b} + ${w} × (−${s}) = ${c * b} − ${w * s} = ${c * b - w * s}`, `(b) Jika semua jawapan betul, markahnya ialah ${n} × ${b} = ${n * b}.`, `Setiap jawapan salah mengurangkan markah sebanyak ${b} + ${s} = ${b + s}.`, `Bilangan jawapan salah = (${n * b} − ${T}) ÷ ${b + s} = ${n - y}`, `Bilangan jawapan betul = ${n} − ${n - y} = ${y}`] }; },
  r => { const [n, p, a, b] = r.p([[1200, 15, 2, 5], [1500, 12, 1, 3], [2400, 10, 3, 8], [800, 20, 1, 4]]), m = n * p / 100, k = m * (b - a) / b; return { q: nnJ(`Terdapat ${nnRb(n)} isi rumah di sebuah mukim. ${p}% daripada isi rumah itu berpendapatan di bawah paras kemiskinan. Selepas satu program bantuan perniagaan dijalankan, ${fr(a, b)} daripada isi rumah miskin itu berjaya meningkatkan pendapatan melebihi paras kemiskinan.`, 'Berapakah bilangan isi rumah yang masih berpendapatan di bawah paras kemiskinan?', 'Hitung peratusan isi rumah di bawah paras kemiskinan di mukim itu sekarang.'), ans: nnA(`${k} isi rumah`, `${nnD(k / n * 100)}%`), work: [`Isi rumah miskin pada mulanya = ${p}% × ${nnRb(n)} = ${m}`, `(a) Baki pecahan = 1 − ${fr(a, b)} = ${fr(b - a, b)}`, `${fr(b - a, b)} × ${m} = ${k}`, `(b) ${fr(k, nnRb(n))} × 100% = ${nnD(k / n * 100)}%`] }; },
  r => { const [n, h, a, j, k] = r.p([[60, 1.2, 45, 2, .8], [80, 1.5, 50, 2.4, 1], [50, 2.6, 30, 3.5, 1.5], [90, 1.8, 70, 2.5, 1.2]]), m = Math.round(n * h * 100) / 100, d = Math.round((a * j + (n - a) * k) * 100) / 100, u = Math.round((d - m) * 100) / 100; return { q: nnJ(`Koperasi sekolah membeli ${n} botol air soya dengan harga ${nnRM(h)} sebotol. ${a} botol daripadanya dijual dengan harga ${nnRM(j)} sebotol. Baki air soya itu dijual dengan harga ${nnRM(k)} sebotol pada waktu petang.<br>Tentukan sama ada koperasi itu mendapat untung atau mengalami kerugian. Hitung jumlah untung atau kerugian itu.`), ans: `${u > 0 ? 'Untung' : 'Rugi'} ${nnRM(Math.abs(u))}`, work: [`Harga beli = ${n} × ${nnRM(h)} = ${nnRM(m)}`, `Hasil jualan = ${a} × ${nnRM(j)} + ${n - a} × ${nnRM(k)} = ${nnRM(d)}`, `${nnRM(d)} − ${nnRM(m)} = ${u < 0 ? '−' : ''}${nnRM(Math.abs(u))}`, u > 0 ? 'Nilainya positif, maka koperasi mendapat untung.' : 'Nilainya negatif, maka koperasi mengalami kerugian.'] }; },
  r => { const [d, v, t, x, k] = r.p([[120, '15.5', 4, 30, 11], [150, '12.5', 6, 45, 15], [98, '8.5', 4, 16, 10], [200, '22.5', 4, 14, 31]]), m = -d + v * t - x; return { q: nnJ(`Sebuah kapal selam berada pada kedudukan −${d} m dari aras laut. Kapal selam itu naik ${v} m setiap minit selama ${t} minit, kemudian turun ${x} m.`, 'Cari kedudukan kapal selam itu sekarang.', `Berapakah masa, dalam minit, yang diambil oleh kapal selam itu untuk sampai ke permukaan laut jika kapal selam itu naik ${k} m setiap minit?`), ans: nnA(`${nnD(m)} m`, `${nnD(-m / k)} minit`), work: [`(a) ${nnX(`-${d}+${v}*${t}-${x}`).w}`, `(b) ${nnD(-m)} ÷ ${k} = ${nnD(-m / k)}`] }; }
];
NN.k12 = nnPilih(NNK2, 'cerita');

/* =================== 1.3 · mudah =================== */
const nnIdx = (b, k) => `${/^-|\|/.test(b) ? `(${nnH(b)})` : nnH(b)}<sup>${k}</sup>`, nnUl = (b, k) => Array(k).fill(b[0] === '-' ? `(${nnH(b)})` : nnH(b)).join(' × ');
const NNKATA = ['sifar', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh', 'sebelas', 'dua belas'];
NN.indeks = r => {
  const P = ['7', '9', '-4', '-6', '0.5', '-0.3', '2|3', '-1|4', '1.2', '11', '8'], [a, b, c, d] = nnAmbil(r, P, 4), k = r.p([2, 3]);
  return nnQs('indeks', { q: `Tuliskan (a) dan (b) dalam bentuk pendaraban berulang, dan (c) dan (d) dalam bentuk indeks.<br>(a) ${nnIdx(a, k)} &nbsp;&nbsp; (b) ${nnIdx(b, 5 - k)}<br>(c) ${nnUl(c, 2)}<br>(d) ${nnUl(d, 3)}`, ans: nnA(nnUl(a, k), nnUl(b, 5 - k), nnIdx(c, 2), nnIdx(d, 3)), work: ['Indeks menunjukkan bilangan kali asas didarab secara berulang.', 'Asas yang negatif atau pecahan ditulis dalam tanda kurung.'] });
};
NN.asas = r => { const b = r.i(2, 12), k = r.p([2, 3]), v = b ** k; return nnQs('indeks', { q: nnB(`Diberi ${b}<sup>${k}</sup> = ${nnRb(v)}. Nyatakan`, 'asas,', 'indeks,', 'nilai bagi kuasa itu,', `cara membaca ${b}<sup>${k}</sup>.`), ans: nnA(b, k, nnRb(v), `${NNKATA[b][0].toUpperCase() + NNKATA[b].slice(1)} kuasa ${NNKATA[k]}`), work: [`${b}<sup>${k}</sup> = ${nnUl('' + b, k)} = ${nnRb(v)}`, `${b} didarab secara berulang sebanyak ${NNKATA[k]} kali.`] }); };
NN.nilai = r => {
  const n = r.i(4, 15), m = r.i(2, 10), p = r.i(3, 15), q = r.i(2, 10), A = nnX(r.p([`${n}^2`, `(-${n})^2`])), B = nnX(r.p([`${m}^3`, `(-${m})^3`])), C = nnX(`r{${p * p}}`), D = nnX(r.p([`c{${q ** 3}}`, `c{-${q ** 3}}`]));
  const s = (x, i, t) => `(${'abcd'[i]}) ${x.e} = ${t}${x.a}`, u = (e, k) => { const v = +/-?\d+/.exec(e.replace('−', '-').replace('(', ''))[0]; return nnUl('' + v, k) + ' = '; };
  return nnQs('indeks', { q: nnB('Cari nilai bagi setiap yang berikut.', A.e, B.e, C.e, D.e), ans: nnA(A.a, B.a, C.a, D.a), work: [s(A, 0, u(A.e, 2)), s(B, 1, u(B.e, 3)), `(c) ${p} × ${p} = ${p * p}, maka ${C.e} = ${p}`, `(d) ${nnUl(D.a.replace('−', '-'), 3)} = ${D.v.n < 0 ? '−' : ''}${nnRb(q ** 3)}, maka ${D.e} = ${D.a}`] });
};
NN.kitar = r => {
  const k = r.p([2, 3]), n = k === 2 ? r.i(4, 15) : r.i(2, 10), v = n ** k, T = ['' + n, `${n}^${k}`, '' + v, (k === 2 ? 'r' : 'c') + v], S = r.p([[1, 2, 3], [0, 1, 3], [0, 1], [2, 3]]), H = ['' + n, `${n}<sup>${k}</sup>`, nnRb(v), k === 2 ? rt(v) : rt(nnRb(v), 3)], Q = T.map((t, i) => S.includes(i) ? 'PQR'[S.indexOf(i)] : t);
  const diberi = !S.includes(0) ? (k === 2 ? `Sebuah segi empat sama mempunyai panjang sisi ${n} cm.` : `Sebuah kubus mempunyai panjang sisi ${n} cm.`) : (k === 2 ? `Luas sebuah segi empat sama ialah ${nnRb(v)} cm².` : `Isi padu sebuah kubus ialah ${nnRb(v)} cm³.`);
  return nnQs('rajah', { q: `${diberi} Gambar rajah menunjukkan perkaitan antara kuasa ${NNKATA[k]} dengan punca kuasa ${NNKATA[k]} bagi panjang sisi dan ${k === 2 ? 'luas' : 'isi padu'} itu.<br>Lengkapkan ${nnList(S.map((_, i) => `<i>${'PQR'[i]}</i>`))}.`, ans: S.map((s, i) => `<i>${'PQR'[i]}</i>: ${H[s]}`).join('<br>'), work: [`${n}<sup>${k}</sup> = ${nnUl('' + n, k)} = ${nnRb(v)}`, `Maka, ${H[3]} = ${n}`, `Punca kuasa ${NNKATA[k]} adalah songsangan bagi kuasa ${NNKATA[k]}.`], fig: nnKitar(k, Q), figAns: nnKitar(k, T) });
};
NN.sempurna = r => {
  const k = r.p([2, 3]), J = `kuasa ${NNKATA[k]} sempurna`, a = k === 2 ? r.i(6, 20) : r.i(3, 10), v = a ** k; let b, w; do { b = k === 2 ? r.i(6, 18) : r.i(3, 8); w = r.i(b ** k + 1, (b + 1) ** k - 1); if (k === 3) w = Math.round(w / 5) * 5; } while (w <= b ** k || w >= (b + 1) ** k || b === a);
  const L = nnShuf(r, [[v, a, 1], [w, b, 0]]);
  return nnQs('indeks', { q: nnB(`Tentukan sama ada setiap nombor yang berikut ialah ${J} atau bukan. Berikan sebab untuk jawapan anda.`, ...L.map(x => nnRb(x[0]))), ans: nnA(...L.map(([x, y, ok]) => ok ? `${nnRb(x)} ialah ${J} kerana ${nnRb(x)} = ${nnUl('' + y, k)}.` : `${nnRb(x)} bukan ${J} kerana tidak dapat diungkapkan sebagai hasil darab ${NNKATA[k]} nombor bulat yang sama.`)), work: L.map(([x, y, ok], i) => `(${'ab'[i]}) ${y}<sup>${k}</sup> = ${nnRb(y ** k)}${ok ? '' : ` dan ${y + 1}<sup>${k}</sup> = ${nnRb((y + 1) ** k)}`}`) });
};
NN.anggarK = r => { const a = r.i(3, 12), b = r.i(2, 6), c = r.i(2, 5), da = r.p([-.05, -.1, -.2, .05, .1, .15]), db = r.p([-.1, -.2, .1, .2, .05]), f = (n, d) => String(Math.round((n + d) * 100) / 100), A = f(a, da), B = f(b, db), C = f(c, r.p([-.1, .1, .2, -.2])); return nnQs('anggar', { q: nnB('Anggarkan nilai bagi setiap yang berikut.', `${A}<sup>2</sup>`, `${B}<sup>3</sup>`, `(−${C})<sup>3</sup>`), ans: nnA(`${A}<sup>2</sup> ≈ ${a * a}`, `${B}<sup>3</sup> ≈ ${b ** 3}`, `(−${C})<sup>3</sup> ≈ −${c ** 3}`), work: ['Bundarkan asas kepada nilai terhampir yang mudah dikira.', `(a) ${A} ≈ ${a}, maka ${A}<sup>2</sup> ≈ ${a}<sup>2</sup> = ${a * a}`, `(b) ${B} ≈ ${b}, maka ${B}<sup>3</sup> ≈ ${b}<sup>3</sup> = ${b ** 3}`, `(c) −${C} ≈ −${c}, maka (−${C})<sup>3</sup> ≈ (−${c})<sup>3</sup> = −${c ** 3}`] }); };
NN.kurungan = r => { const a = r.i(3, 12), b = r.i(2, 6), X = [`-${a}^2`, `(-${a})^2`, ...(r.i(0, 1) ? [`-${b}^3`] : [`(-${b})^3`])].map(nnX); return nnQs('indeks', { q: nnB('Hitung nilai bagi setiap yang berikut.', ...X.map(x => x.e)), ans: nnA(...X.map(x => x.a)), work: [`(a) −${a}<sup>2</sup> = −(${a} × ${a}) = −${a * a}`, `(b) (−${a})<sup>2</sup> = (−${a}) × (−${a}) = ${a * a}`, `(c) ${X[2].e} = ${X[2].e[0] === '(' ? nnUl('-' + b, 3) : `−(${nnUl('' + b, 3)})`} = −${b ** 3}`] }); };
NN.sisi = nnPilih([
  r => { const [n, v] = r.p([['1.3', '1.69'], ['1.5', '2.25'], ['0.9', '0.81'], ['1.1', '1.21'], ['1.6', '2.56']]); return { q: nnJ(`Sebuah papan kenyataan berbentuk segi empat sama mempunyai luas ${v} m². Tuliskan luas ini dalam bentuk indeks.<br>Seterusnya, nyatakan panjang sisi, dalam m, papan kenyataan itu.`), ans: `${n}<sup>2</sup> m²<br>Panjang sisi = ${n} m`, work: [`${v} = ${n} × ${n} = ${n}<sup>2</sup>`, `Panjang sisi = ${rt(v)} = ${n} m`] }; },
  r => { const n = r.p([12, 13, 15, 16, 18]); return { q: nnJ('Gambar rajah menunjukkan sebuah segi empat sama. Cari panjang sisinya, dalam cm.'), ans: `${n} cm`, work: [`Panjang sisi = ${rt(n * n)}`, `${n} × ${n} = ${n * n}, maka panjang sisi = ${n} cm`], fig: nnPetak('', `Luas = ${n * n} cm²`), figAns: nnPetak(`${n} cm`, `Luas = ${n * n} cm²`) }; },
  r => { const n = r.p([4, 6, 7, 8, 9]); return { q: nnJ('Gambar rajah menunjukkan sebuah kubus. Cari panjang sisinya, dalam cm.'), ans: `${n} cm`, work: [`Panjang sisi = ${rt(n ** 3, 3)}`, `${n} × ${n} × ${n} = ${n ** 3}, maka panjang sisi = ${n} cm`], fig: nnKubus('', `<tspan x="149" dy="-12">Isi padu</tspan><tspan x="149" dy="25">= ${n ** 3} cm³</tspan>`), figAns: nnKubus(`${n} cm`, `${n ** 3} cm³`) }; },
  r => { const n = r.p([3, 4, 5, 6]); return { q: nnJ('Sebuah kubus besar dibina daripada kubus kecil yang sama saiz seperti yang ditunjukkan dalam gambar rajah.<br>Tuliskan bilangan kubus kecil dalam bentuk indeks. Seterusnya, hitung bilangannya.'), ans: `${n}<sup>3</sup> = ${n ** 3} kubus kecil`, work: [`Setiap sisi kubus besar terdiri daripada ${n} kubus kecil.`, `${n} × ${n} × ${n} = ${n}<sup>3</sup> = ${n ** 3}`], fig: nnKubus('', '', n) }; }
], 'rajah');

/* =================== 1.3 · sederhana =================== */
NN.anggarP = r => {
  const f = (k) => { let n, lo, v; do { lo = k === 2 ? r.i(3, 12) : r.i(2, 7); v = r.i(lo ** k + 1, (lo + 1) ** k - 1); n = v - lo ** k < (lo + 1) ** k - v ? lo : lo + 1; } while (Math.abs(nnD((v - lo ** k)) - nnD((lo + 1) ** k - v)) < (k === 2 ? 3 : 8) || Math.round(k === 2 ? Math.sqrt(v) : Math.cbrt(v)) !== n); return { k, v, lo, n }; }, L = [f(2), f(3)], R = (x, k) => k === 3 ? rt(nnRb(x), 3) : rt(x);
  return nnQs('anggar', { q: nnB('Anggarkan nilai bagi setiap yang berikut dengan mencari kuasa dua sempurna terhampir atau kuasa tiga sempurna terhampir.', ...L.map(x => R(x.v, x.k))), ans: nnA(...L.map(x => `${R(x.v, x.k)} ≈ ${x.n}`)), work: L.map((x, i) => { const p = x.lo ** x.k, q = (x.lo + 1) ** x.k; return `(${'ab'[i]}) ${p} &lt; ${x.v} dan ${x.v} &lt; ${q}, maka ${x.lo} &lt; ${R(x.v, x.k)} dan ${R(x.v, x.k)} &lt; ${x.lo + 1}.<br>${x.v} lebih hampir dengan ${x.n === x.lo ? p : q} daripada ${x.n === x.lo ? q : p}. Maka, ${R(x.v, x.k)} ≈ ${x.n}`; }) });
};
const NNTP = 'Tertib operasi: tanda kurung, kuasa dan punca kuasa, × dan ÷, akhir sekali + dan −.';
NN.gabK = (r, i) => { const k = () => r.i(2, 6), q = () => r.i(3, 12) ** 2, c = () => r.i(2, 6) ** 3, X = nnCari(r, r => nnBtk(r, i, [() => `${k()}^2+r{${q()}}+(-${r.i(2, 4)})^3`, () => `-${r.i(2, 5)}^3+${k()}^2+r{${q()}}`, () => `B{${k()}^2*c{${c()}};${r.i(2, 3)}^3}`, () => `(-${k()})^2-r{${q()}}*c{${c()}}`, () => `r{${q()}}-(c{${c()}})^2+${r.i(2, 5)}^3`, () => `B{r{${q()}}+${k()}^2;c{${c()}}}`]), nnKecil(200)); return nnQs('hitung', nnBhg('Hitung nilai bagi yang berikut.', [X], [NNTP])); };
NN.gabIdx = (r, i) => { const q = () => r.i(3, 12) ** 2, c = () => r.i(2, 6) ** 3, X = nnCari(r, r => nnBtk(r, i, [() => `${q()}^h+(-${r.i(2, 4)})^3-${c()}^t`, () => `${q()}^h*${c()}^t-${r.i(2, 6)}^2`, () => `-${r.i(2, 6)}^2+${c()}^t*${q()}^h`, () => `${r.i(2, 5)}^3-${q()}^h:${c()}^t`]), nnKecil(200)); return nnQs('hitung', nnBhg('Hitung nilai bagi yang berikut.', [X], [`Indeks ${fr(1, 2)} mewakili punca kuasa dua dan indeks ${fr(1, 3)} mewakili punca kuasa tiga.`])); };
NN.pecPer = (r, i) => { const A = nnX(r.p(['r{0.09}', 'r{0.36}', 'r{1.44}', 'r{0.0049}', 'r{2.25}', 'c{0.027}', 'c{0.064}', 'c{-0.125}'])), B = nnX(r.p(['r{16|25}', 'r{1_7|9}', 'r{2_1|4}', 'c{8|125}', 'c{3_3|8}', 'r{6_1|4}', 'c{-27|64}'])), C = nnX((A => i == null ? r.p(A) : A[i % A.length])(['(-2|5)^2', '(-3|4)^3', '0.4^3', '(-0.7)^2', '(-1_1|2)^2', '0.2^3', '(1_1|3)^3'])); return nnQs('hitung', nnBhg('Cari nilai bagi setiap yang berikut.', [A, B, C], ['Tukar nombor bercampur kepada pecahan tak wajar.', `Ingat: ${rt(fr('<i>a</i>', '<i>b</i>'))} = ${fr(rt('<i>a</i>'), rt('<i>b</i>'))}`])); };
NN.silap13 = nnPilih([
  r => { const [b, k] = r.p([[4, 3], [5, 3], [6, 2], [2, 3], [7, 2]]), N = nnNm(r); return { q: `Cikgu meminta ${N} mencari nilai bagi ${b}<sup>${k}</sup>. Berikut ialah jalan kerja ${N}.<br>Adakah ${N} betul? Terangkan.`, ans: `Tidak betul. ${b}<sup>${k}</sup> bermaksud ${b} didarab secara berulang sebanyak ${NNKATA[k]} kali. Maka, ${b}<sup>${k}</sup> = ${nnUl('' + b, k)} = ${b ** k}.`, work: [`${b} ialah asas dan ${k} ialah indeks.`, `${b}<sup>${k}</sup> = ${nnUl('' + b, k)} = ${b ** k}`], fig: nnNota(`${b}<sup>${k}</sup> = ${b} × ${k} = ${b * k}`) }; },
  r => { const b = r.p([5, 6, 8, 9]), N = nnNm(r); return { q: `Berikut ialah jalan kerja ${N} untuk mencari nilai bagi −${b}<sup>2</sup>.<br>Adakah ${N} betul? Terangkan.`, ans: `Tidak betul. Tanpa tanda kurung, hanya ${b} yang dikuasaduakan. Maka, −${b}<sup>2</sup> = −(${b} × ${b}) = −${b * b}.`, work: [`−${b}<sup>2</sup> = −(${b} × ${b}) = −${b * b}`, `(−${b})<sup>2</sup> = (−${b}) × (−${b}) = ${b * b}`], fig: nnNota(`−${b}<sup>2</sup> = (−${b}) × (−${b}) = ${b * b}`) }; },
  r => { const [a, b, c] = r.p([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]), N = nnNm(r); return { q: `Berikut ialah jalan kerja ${N} untuk mencari nilai bagi ${rt(`${a * a} + ${b * b}`)}.<br>Adakah ${N} betul? Terangkan.`, ans: `Tidak betul. Penambahan di bawah tanda punca kuasa dua mesti dilakukan dahulu. Maka, ${rt(`${a * a} + ${b * b}`)} = ${rt(c * c)} = ${c}.`, work: [nnX(`r{${a * a}+${b * b}}`).w], fig: nnNota(`${rt(`${a * a} + ${b * b}`)} = ${rt(a * a)} + ${rt(b * b)}<br>= ${a} + ${b} = ${a + b}`) }; },
  r => { const n = r.p([2, 3, 4, 5]), N = nnNm(r), v = n ** 3; return { q: `Berikut ialah jalan kerja ${N} untuk mencari nilai bagi ${rt('−' + v, 3)}.<br>Adakah ${N} betul? Terangkan.`, ans: `Betul. Hasil darab tiga nombor negatif yang sama ialah nombor negatif, maka ${rt('−' + v, 3)} = −${n}.`, work: [`(−${n}) × (−${n}) × (−${n}) = −${v}`, `Maka, ${rt('−' + v, 3)} = −${n}`], fig: nnNota(`(−${n}) × (−${n}) × (−${n}) = −${v}<br>Maka, ${rt('−' + v, 3)} = −${n}`) }; }
], 'silap');
NN.situasi13 = nnPilih([
  r => { const n = r.p([6, 9, 12, 15]); return { q: nnJ('Gambar rajah menunjukkan sebuah kotak hadiah berbentuk kubus. Semua permukaan kotak itu akan dibalut dengan kertas berwarna.<br>Hitung jumlah luas permukaan, dalam cm², kotak tersebut.'), ans: `${nnRb(6 * n * n)} cm²`, work: [`Luas satu permukaan = ${n}<sup>2</sup> = ${n * n} cm²`, `Kubus mempunyai 6 permukaan yang sama luas.`, `Jumlah luas permukaan = 6 × ${n * n} = ${nnRb(6 * n * n)} cm²`], fig: nnKubus(`${n} cm`) }; },
  r => { const n = r.p([14, 18, 25, 30]); return { q: nnJ(`Sebuah taman permainan berbentuk segi empat sama mempunyai luas ${n * n} m². ${nnNm(r)} berlari mengelilingi taman itu sebanyak 3 pusingan.<br>Hitung jumlah jarak lariannya, dalam m.`), ans: `${12 * n} m`, work: [`Panjang sisi = ${rt(n * n)} = ${n} m`, `Perimeter = 4 × ${n} = ${4 * n} m`, `Jumlah jarak = 3 × ${4 * n} = ${12 * n} m`] }; },
  r => { const n = r.p([3, 4, 5, 6]); return { q: nnJ(`Sebuah akuarium berbentuk kubus dapat diisi dengan ${nnRb(n ** 3 * 1000)} cm³ air sehingga penuh.<br>Cari panjang sisi, dalam cm, akuarium itu.`), ans: `${n * 10} cm`, work: [`Panjang sisi = ${rt(nnRb(n ** 3 * 1000), 3)}`, `${n * 10} × ${n * 10} × ${n * 10} = ${nnRb(n ** 3 * 1000)}`, `Maka, panjang sisi = ${n * 10} cm`] }; }
], 'cerita');
NN.songsang = (r, i) => { const a = r.i(6, 15), b = i == null ? r.i(3, 8) : [5, 3][i % 2], c = r.i(2, 9), d = r.i(4, 9), s = r.p([1, -1]), e = r.i(2, 9); const A = r.p([[`${rt('<i>x</i>')} = ${a}`, a * a, `<i>x</i> = ${a}<sup>2</sup> = ${a * a}`], [`${rt('<i>x</i>')} + ${c} = ${a + c}`, a * a, `${rt('<i>x</i>')} = ${a + c} − ${c} = ${a}, maka <i>x</i> = ${a}<sup>2</sup> = ${a * a}`]]), v = s * b, B = r.p([[`${rt('<i>y</i>', 3)} = ${nnD(v)}`, `<i>y</i> = ${v < 0 ? `(−${b})` : b}<sup>3</sup> = ${nnD(v ** 3)}`], [`${rt('<i>y</i>', 3)} − ${e} = ${nnD(v - e)}`, `${rt('<i>y</i>', 3)} = ${nnD(v - e)} + ${e} = ${nnD(v)}, maka <i>y</i> = ${v < 0 ? `(−${b})` : b}<sup>3</sup> = ${nnD(v ** 3)}`]]); return nnQs('indeks', { q: nnB('Cari nilai <i>x</i> dan nilai <i>y</i> dalam setiap yang berikut.', A[0], B[0]), ans: nnA(`<i>x</i> = ${A[1]}`, `<i>y</i> = ${nnD(v ** 3)}`), work: ['Kuasa dua ialah songsangan bagi punca kuasa dua. Kuasa tiga ialah songsangan bagi punca kuasa tiga.', `(a) ${A[2]}`, `(b) ${B[1]}`] }); };

/* =================== 1.3 · sukar =================== */
NN.gabKk = (r, i) => {
  const X = nnCari(r, r => nnBtk(r, i, [
    () => `${r.i(4, 15)}^2:(r{${r.p(['10.24', '4.84', '6.25', '1.44', '7.29', '3.24'])}}-c{${r.p(['0.008', '0.027', '0.064', '0.125'])}})^2`,
    () => `(r{${r.p(['2_1|4', '1_7|9', '6_1|4', '5_4|9', '2_7|9'])}}${r.p(['+', '-'])}${r.p(['c{8|27}', 'c{27|64}', '3', 'c{1|8}', '2'])})^2`,
    () => `B{(r{${r.p(['5_4|9', '1_7|9', '2_7|9'])}}+c{${r.p(['1|27', '8|27', '64|27'])}})^2;r{${r.p(['1|81', '1|9', '1|4', '4|9'])}}}`,
    () => `(B{r{${r.p(['6.76', '1.96', '3.24', '5.76', '2.25'])}};0.${r.i(2, 6)}}+c{${r.p([1, 8, 27])}})^2-${r.i(2, 5)}^3`,
    () => `-${r.i(2, 4)}^3+r{${r.p(['0.09', '0.16', '0.81', '1.44'])}}*c{${r.p(['2_10|27', '3_3|8', '4_17|27', '15_5|8'])}}`,
    () => `B{0.${r.i(2, 6)}^3*r{${r.p(['0.04', '0.25', '0.16', '0.09'])}};0.${r.i(2, 6)}^2}`,
    () => `(-${r.i(2, 6)})^2+r{${r.i(4, 12) ** 2}}:c{${r.p(['0.008', '0.064', '0.125'])}}`
  ]), (v, x) => v.n !== 0 && !/\.\d{3}/.test(x.a) && Math.abs(nnV(v)) < 400 && ((nnHenti(v) && nnDp(v) <= 2) || v.d <= 16));
  return nnQs('hitung', nnBhg('Hitung nilai bagi yang berikut.', [X], [NNTP]));
};
NN.simpul = r => {
  const n = r.i(13, 29), a = n * n, b = (n + 1) ** 2; let v; do v = r.i(a + 4, b - 4); while (Math.abs((v - a) - (b - v)) < 7); const t = v - a < b - v ? n : n + 1, w = [a + 5, a + 9].find(x => x !== v);
  return nnQs('anggar', { q: nnJ(`Diberi ${n}<sup>2</sup> = ${a} dan ${n + 1}<sup>2</sup> = ${b}.`, `${rt(v)} terletak antara dua integer berturutan. Nyatakan dua integer itu.`, `Anggarkan nilai ${rt(v)} kepada integer terhampir.`, `Berikan satu nombor bulat lain yang punca kuasa duanya terletak antara ${n} dengan ${n + 1}.`), ans: nnA(`${n} dan ${n + 1}`, `${rt(v)} ≈ ${t}`, `Mana-mana nombor bulat dari ${a + 1} hingga ${b - 1}, selain ${v}. Contoh: ${w}`), work: [`${a} &lt; ${v} &lt; ${b}, maka ${n} &lt; ${rt(v)} &lt; ${n + 1}`, `${v} − ${a} = ${v - a} dan ${b} − ${v} = ${b - v}. ${v} lebih hampir dengan ${t === n ? a : b}.`, `Jika ${a} &lt; <i>m</i> &lt; ${b}, maka ${n} &lt; ${rt('<i>m</i>')} &lt; ${n + 1}.`] });
};
const NNTEKA = [
  ['Satu nombor antara 50 dengan 150 ialah kuasa dua sempurna. Nombor itu ialah nombor genap dan boleh dibahagi tepat dengan 3.', 144, ['Kuasa dua sempurna antara 50 dengan 150: 64, 81, 100, 121, 144', 'Nombor genap: 64, 100, 144', '144 ÷ 3 = 48']],
  ['Satu nombor antara 100 dengan 600 ialah kuasa tiga sempurna. Nombor itu ialah nombor ganjil tetapi tidak boleh dibahagi tepat dengan 5.', 343, ['Kuasa tiga sempurna antara 100 dengan 600: 125, 216, 343, 512', 'Nombor ganjil: 125, 343', '125 boleh dibahagi tepat dengan 5, maka nombor itu ialah 343.']],
  ['Satu nombor antara 10 dengan 100 ialah kuasa dua sempurna dan juga kuasa tiga sempurna.', 64, ['Kuasa dua sempurna antara 10 dengan 100: 16, 25, 36, 49, 64, 81', 'Kuasa tiga sempurna antara 10 dengan 100: 27, 64', `64 = 8<sup>2</sup> = 4<sup>3</sup>`]],
  ['Satu nombor antara 150 dengan 300 ialah kuasa dua sempurna. Hasil tambah digit nombor itu ialah 9.', 225, ['Kuasa dua sempurna antara 150 dengan 300: 169, 196, 225, 256, 289', '2 + 2 + 5 = 9']],
  ['Satu nombor dua digit ialah kuasa dua sempurna. Hasil tambah dua digitnya ialah 13.', 49, ['Kuasa dua sempurna dua digit: 16, 25, 36, 49, 64, 81', '4 + 9 = 13']],
  ['Satu nombor tiga digit yang kurang daripada 400 ialah kuasa tiga sempurna. Punca kuasa tiga nombor itu ialah nombor genap.', 216, ['Kuasa tiga sempurna tiga digit yang kurang daripada 400: 125, 216, 343', 'Punca kuasa tiganya ialah 5, 6 dan 7.', '6 ialah nombor genap.']]
];
NN.teka = r => { const t = r.p(NNTEKA); return nnQs('indeks', { q: `${t[0]}<br>Apakah nombor itu? Tunjukkan cara anda mencarinya.`, ans: '' + t[1], work: t[2] }); };
const NNK3 = [
  r => { const [L, n, ok] = r.p([[402, 20, 1], [359, 19, 1], [785, 28, 0], [902, 30, 0]]), lo = Math.floor(Math.sqrt(L)); return { q: nnJ(`Puan Rohana ingin menjahit renda pada sekeliling sehelai sapu tangan berbentuk segi empat sama. Luas sapu tangan itu ialah ${L} cm².`, 'Anggarkan panjang renda, dalam cm, yang diperlukan.', 'Puan Rohana mempunyai 1 m renda. Adakah renda itu mencukupi? Berikan sebab untuk jawapan anda.'), ans: nnA(`Kira-kira ${4 * n} cm`, ok ? `Ya, kerana 1 m = 100 cm dan 100 cm lebih panjang daripada ${4 * n} cm.` : `Tidak, kerana 1 m = 100 cm dan 100 cm lebih pendek daripada ${4 * n} cm.`), work: [`${lo * lo} &lt; ${L} &lt; ${(lo + 1) ** 2}, dan ${L} lebih hampir dengan ${n * n}`, `Panjang sisi = ${rt(L)} ≈ ${n} cm`, `Panjang renda ≈ 4 × ${n} = ${4 * n} cm`] }; },
  r => { const [L, s] = r.p([[576, 4], [900, 6], [400, 5], [784, 4], [441, 3]]), a = Math.sqrt(L), n = a / s; return { q: nnJ(`Encik Halim menuang agar-agar ke dalam sebuah bekas yang tapaknya berbentuk segi empat sama. Luas tapak bekas itu ialah ${L} cm². Tinggi agar-agar itu ialah ${s} cm. Selepas sejuk, agar-agar itu dipotong kepada kepingan berbentuk kubus dengan isi padu ${s ** 3} cm³ setiap satu.<br>Berapakah bilangan kepingan agar-agar yang diperoleh?`), ans: `${n * n} keping`, work: [`Panjang sisi tapak bekas = ${rt(L)} = ${a} cm`, `Panjang sisi setiap kepingan = ${rt(s ** 3, 3)} = ${s} cm`, `Bilangan kepingan pada satu sisi = ${a} ÷ ${s} = ${n}`, `Tinggi agar-agar sama dengan sisi kepingan, maka jumlahnya = ${n}<sup>2</sup> = ${n * n} keping`] }; },
  r => { const [q, n, s, h] = r.p([[144, 3, 12, 3], [169, 4, 9, 2], [225, 2, 30, 4], [100, 5, 10, 5]]), S = n * s, H = { 36: 95, 50: 160, 60: 210 }[S]; return { q: nnJ(`Kelab Seni ingin membina sebuah mural berbentuk segi empat sama dengan menggunakan ${q} keping jubin segi empat sama. Kelab itu juga memerlukan sebuah kotak pameran berbentuk kubus yang dapat memuatkan tepat ${n ** 3} buah kotak kecil berbentuk kubus bersaiz ${s} cm × ${s} cm × ${s} cm.`, 'Cari bilangan jubin pada satu sisi mural itu.', 'Cari panjang sisi, dalam cm, kotak pameran itu.', `Harga sekeping jubin ialah ${nnRM(h)}. Hitung jumlah kos jubin dan kotak pameran.`), ans: nnA(`${Math.sqrt(q)} keping`, `${S} cm`, nnRM(q * h + H)), work: [`(a) ${rt(q)} = ${Math.sqrt(q)}`, `(b) Bilangan kotak kecil pada satu sisi = ${rt(n ** 3, 3)} = ${n}`, `Panjang sisi = ${n} × ${s} = ${S} cm`, `(c) ${q} × ${nnRM(h)} + ${nnRM(H)} = ${nnRM(q * h)} + ${nnRM(H)} = ${nnRM(q * h + H)}`], fig: nnTbl(['Saiz kotak pameran', 'Harga'], [[36, 95], [50, 160], [60, 210]].map(([x, y]) => [`${x} cm × ${x} cm × ${x} cm`, nnRM(y)])) }; },
  r => { const [v, p, t] = r.p([[27, 20, 1], [64, 25, 0], [8, 10, 1], [125, 20, 0], [27, 10, 0]]), s = Math.cbrt(v), b = Math.round(s * (100 + (t ? p : -p))) / 100; return { q: nnJ(`Sebuah tangki air berbentuk kubus mempunyai isi padu ${v} m³. Panjang setiap sisi tangki itu akan ${t ? 'ditambah' : 'dikurangkan'} sebanyak ${p}%.<br>Cari isi padu baharu, dalam m³, tangki itu.`), ans: `${nnD(b ** 3)} m³`, work: [`Panjang sisi asal = ${rt(v, 3)} = ${s} m`, `Panjang sisi baharu = ${t ? 100 + p : 100 - p}% × ${s} = ${nnD(b)} m`, `Isi padu baharu = ${nnD(b)}<sup>3</sup> = ${nnD(b ** 3)} m³`] }; },
  r => { const s = r.p([7, 8, 9, 12]); return { q: nnJ(`Seutas dawai yang panjangnya ${12 * s} cm digunakan sepenuhnya untuk membina rangka sebuah kubus.`, 'Cari panjang sisi, dalam cm, kubus itu.', 'Hitung isi padu, dalam cm³, kubus itu.', 'Semua permukaan rangka itu ditutup dengan kertas. Hitung luas kertas, dalam cm², yang diperlukan.'), ans: nnA(`${s} cm`, `${nnRb(s ** 3)} cm³`, `${6 * s * s} cm²`), work: [`Kubus mempunyai 12 sisi yang sama panjang.`, `(a) ${12 * s} ÷ 12 = ${s} cm`, `(b) ${s}<sup>3</sup> = ${nnRb(s ** 3)} cm³`, `(c) 6 × ${s}<sup>2</sup> = 6 × ${s * s} = ${6 * s * s} cm²`] }; },
  r => { const N = r.p([200, 150, 300, 180]), a = Math.floor(Math.sqrt(N)), C = r.p(['Cikgu Lim', 'Cikgu Farah', 'Cikgu Kumar']); return { q: nnJ(`${C} mempunyai ${N} buah kerusi. ${C} ingin menyusun kerusi itu supaya bilangan baris sama dengan bilangan kerusi dalam setiap baris.`, 'Berapakah bilangan maksimum kerusi yang boleh disusun?', 'Berapakah bilangan minimum kerusi yang perlu ditambah supaya tiada kerusi yang tertinggal?'), ans: nnA(`${a * a} buah kerusi`, `${(a + 1) ** 2 - N} buah kerusi`), work: ['Jumlah kerusi mesti merupakan kuasa dua sempurna.', `${a}<sup>2</sup> = ${a * a} dan ${a + 1}<sup>2</sup> = ${(a + 1) ** 2}`, `${a * a} &lt; ${N} &lt; ${(a + 1) ** 2}`, `Kerusi tambahan = ${(a + 1) ** 2} − ${N} = ${(a + 1) ** 2 - N}`] }; },
  r => { const s = r.p([5, 7, 11, 8]); return { q: nnJ(`Jumlah luas permukaan sebuah kotak ubat berbentuk kubus ialah ${6 * s * s} cm².<br>Hitung isi padu, dalam cm³, kotak ubat itu.`), ans: `${nnRb(s ** 3)} cm³`, work: [`Luas satu permukaan = ${6 * s * s} ÷ 6 = ${s * s} cm²`, `Panjang sisi = ${rt(s * s)} = ${s} cm`, `Isi padu = ${s}<sup>3</sup> = ${nnRb(s ** 3)} cm³`] }; },
  r => { const [a, b, h] = r.p([[40, 15, 12], [30, 12, 15], [50, 20, 9], [36, 14, 10]]); return { q: nnJ(`Sebidang kebun berbentuk segi empat sama mempunyai luas ${nnRb(a * a)} m². Di dalam kebun itu terdapat sebuah kolam ikan berbentuk segi empat sama dengan luas ${b * b} m². Encik Tan ingin memasang pagar di sekeliling kebun dan di sekeliling kolam itu. Kos memasang pagar ialah ${nnRM(h)} bagi setiap meter.<br>Hitung jumlah kos memasang pagar.`), ans: nnRM(4 * (a + b) * h), work: [`Sisi kebun = ${rt(nnRb(a * a))} = ${a} m`, `Sisi kolam = ${rt(b * b)} = ${b} m`, `Panjang pagar = 4 × ${a} + 4 × ${b} = ${4 * (a + b)} m`, `Jumlah kos = ${4 * (a + b)} × ${nnRM(h)} = ${nnRM(4 * (a + b) * h)}`] }; },
  r => { const [s, n] = r.p([[3, 4], [2, 6], [4, 5], [5, 3]]), B = s * n; return { q: nnJ(`Sebuah kotak berbentuk kubus mempunyai isi padu ${nnRb(B ** 3)} cm³. Kotak itu diisi penuh dengan dadu kayu berbentuk kubus yang bersisi ${s} cm.`, 'Berapakah bilangan dadu yang memenuhi kotak itu?', 'Semua dadu pada lapisan paling atas dikeluarkan. Berapakah bilangan dadu yang tinggal di dalam kotak?'), ans: nnA(`${n ** 3} biji dadu`, `${n ** 3 - n * n} biji dadu`), work: [`Sisi kotak = ${rt(nnRb(B ** 3), 3)} = ${B} cm`, `Bilangan dadu pada satu sisi = ${B} ÷ ${s} = ${n}`, `(a) ${n}<sup>3</sup> = ${n ** 3}`, `(b) Satu lapisan = ${n}<sup>2</sup> = ${n * n} biji dadu`, `${n ** 3} − ${n * n} = ${n ** 3 - n * n}`] }; }
];
NN.k13 = nnPilih(NNK3, 'cerita');

/* =================== GEN / WG / WSPLAN =================== */
const nnGen = (...k) => k.map(n => () => NN[n](nnRG));
const GEN = {
  '1.1': { m: nnGen('posneg', 'posisi', 'integer', 'kelas', 'istilah', 'letak', 'banding', 'garis', 'bentuk'), s: nnGen('susun', 'tanda', 'besar', 'semua', 'silap11', 'suhu', 'titik'), k: nnGen('k11', 'k11', 'antara', 'terbuka') },
  '1.2': { m: nnGen('tambahInt', 'darabInt', 'arka', 'corak', 'hukum', 'pantas', 'pecTT', 'pecDB', 'perTT', 'perDB'), s: nnGen('gabInt', 'pec3', 'gabPec', 'gabPer', 'silap12', 'kosong', 'situasi12'), k: nnGen('k12', 'k12', 'k12', 'gabNis', 'kurung') },
  '1.3': { m: nnGen('indeks', 'asas', 'nilai', 'kitar', 'sempurna', 'anggarK', 'kurungan', 'sisi'), s: nnGen('anggarP', 'gabK', 'gabIdx', 'pecPer', 'silap13', 'situasi13', 'songsang'), k: nnGen('k13', 'k13', 'k13', 'gabKk', 'simpul', 'teka') }
};
const WG = {};
Object.keys(NN).forEach(n => { WG[n] = i => NN[n](nnRW, i); });
const WSPLAN = {
  '1.1': [['m', 'posneg', 4], ['m', 'posisi', 2], ['m', 'integer', 2], ['m', 'kelas', 3], ['m', 'istilah', 2], ['m', 'letak', 2], ['m', 'bentuk', 2], ['m', 'garis', 2], ['m', 'banding', 3], ['s', 'susun', 3], ['s', 'tanda', 2], ['s', 'besar', 2], ['s', 'semua', 2], ['s', 'silap11', 5], ['s', 'suhu', 1], ['s', 'titik', 2], ['k', 'antara', 2], ['k', 'terbuka', 2], ['k', 'k11', 8]],
  '1.2': [['m', 'tambahInt', 3], ['m', 'darabInt', 3], ['m', 'arka', 2], ['m', 'corak', 1], ['m', 'hukum', 2], ['m', 'pantas', 4], ['m', 'pecTT', 3], ['m', 'pecDB', 3], ['m', 'perTT', 3], ['m', 'perDB', 3], ['s', 'gabInt', 3], ['s', 'pec3', 2], ['s', 'gabPec', 3], ['s', 'gabPer', 3], ['s', 'kosong', 2], ['s', 'silap12', 5], ['s', 'situasi12', 5], ['k', 'gabNis', 4], ['k', 'kurung', 2], ['k', 'k12', 10]],
  '1.3': [['m', 'indeks', 3], ['m', 'asas', 2], ['m', 'nilai', 4], ['m', 'kitar', 3], ['m', 'kurungan', 2], ['m', 'sempurna', 4], ['m', 'anggarK', 3], ['m', 'sisi', 4], ['s', 'anggarP', 3], ['s', 'gabK', 3], ['s', 'gabIdx', 2], ['s', 'pecPer', 3], ['s', 'songsang', 2], ['s', 'silap13', 4], ['s', 'situasi13', 3], ['k', 'gabKk', 4], ['k', 'simpul', 1], ['k', 'teka', 2], ['k', 'k13', 9]]
};

/* =================== GAMES =================== */
// pilihan salah = kesilapan lazim; tambahan dijana hanya jika kurang daripada tiga
function nnMcq(q, ans, wrongs, lebih) {
  const A = String(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(wrongs.map(String))) { if (seen.has(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const c = String(lebih(k)); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([A, ...w]); return { type: 'mcq', q, fig: '', opts, c: opts.indexOf(A) };
}
const nnUt = v => k => nnD(v + (k % 2 ? 1 : -1) * Math.ceil(k / 2));
const NNGT = [['r5', 'r11', 'pi', 'r2', 'r7', 'r10'], ['r8', 'c9', 'r15', 'c4', 'r24', 'c10', 'pi'], ['r50', 'c25', 'r40', 'c100', 'r90', 'c36']];
const NNGN = [['-8', '3|4', '0.5', '0', '12', '-1|3', '2.7', '9'], ['0.333…', 'r25', '-2_1|5', 'r9', '0.6', 'c8', '-1.5', '0.1818…'], ['r144', 'c27', '0.2727…', 'c-64', 'r0.25', 'c125', '0.8333…', 'r1.44']];
const nnHg = s => s === 'c-64' ? rt('−64', 3) : nnH(s);
const CQGEN = {
  nisbah: L => { const t = Math.random() < .5, T = NNGT[L], N = NNGN[L]; return nnMcq(`Antara berikut, yang manakah nombor ${t ? 'tak nisbah' : 'nisbah'}?`, nnHg(pick(t ? T : N)), shuffle(t ? N : T).slice(0, 3).map(nnHg)); },
  banding: L => {
    const S = L === 0 ? shuffle([-9, -7, -5, -3, -1, 0, 2, 4, 6]).slice(0, 4).map(String) : L === 1 ? shuffle(pick([['-1.5', '-1.05', '-0.5', '-1.9', '-0.15'], ['-1|2', '-3|4', '-1|4', '-7|8', '-1|8'], ['-2.3', '-2.03', '-3.2', '-2.33', '-3.02'], ['-2|3', '-1|3', '-1|6', '-5|6', '-1|2']])).slice(0, 4) : shuffle(pick([['r5', '2.1', '180%', '5|2', '-3'], ['pi', '3.2', '290%', '10|3', 'r8'], ['-1_1|2', '-r3', '-1.2', '-2', '-1|2'], ['r2', '1.5', '130%', '5|3', '1.05'], ['3|8', '30%', '0.35', '2|5', '1|4']])).slice(0, 4), b = Math.random() < .5, o = nnTertib(S, !b);
    return nnMcq(`Antara berikut, yang manakah nombor yang paling ${b ? 'besar' : 'kecil'}?`, nnH(o[0]), o.slice(1).map(nnH));
  },
  operasi: L => {
    const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), d = ri(2, 6), H = x => `Hitung ${x.e}`;
    if (L === 0) { const [s, v, w] = pick([[`-${a}+(-${b})`, -a - b, [a + b, b - a, a - b]], [`${a}-(-${b})`, a + b, [a - b, -a - b, b - a]], [`-${a}-${b}`, -a - b, [a + b, b - a, a - b]], [`(-${a})(-${b})`, a * b, [-a * b, -a - b, a + b]], [`-${a * b}:${a}`, -b, [b, -a * b - a, a * b - a]]]); return nnMcq(H(nnX(s)), nnD(v), w.map(nnD), nnUt(v)); }
    if (L === 1) { const [s, v, w] = pick([[`-${a}+${b}*(-${c})`, -a - b * c, [(b - a) * -c, -a + b * c, a - b * c]], [`${a}-${b}*${c}`, a - b * c, [(a - b) * c, a + b * c, b * c - a]], [`-${a * b}:${a}+${c}`, c - b, [b + c, -b - c, b - c]], [`${a}-(${b}-${b + c})`, a + c, [a - c, -a - c, c - a]]]); return nnMcq(H(nnX(s)), nnD(v), w.map(nnD), nnUt(v)); }
    const k = ri(0, 2), [p, q, u, t] = pick([[1, 2, 1, 3], [2, 3, 1, 4], [3, 4, 1, 6], [1, 2, 2, 5], [5, 6, 1, 4]]), F = (n, m) => nnFr(nnQ(n, m), 1);
    if (k === 0) return nnMcq(H(nnX(`-${p}|${q}-${u}|${t}`)), F(-p * t - u * q, q * t), [F(-p - u, q + t), F(-p * t + u * q, q * t), F(p * t + u * q, q * t), F(-p - u, q * t)], j => F(-j, q * t));
    if (k === 1) { const x = ri(2, 9), y = pick([.2, .3, .4, .5]), v = Math.round(x * y * 100) / 100; return nnMcq(`Hitung ${nnD(-v)} ÷ (−${y})`, nnD(x), [nnD(-x), nnD(x / 10), nnD(-x / 10), nnD(x * 10)]); }
    const v = a - b * (c - (-d)); return nnMcq(`Hitung ${a} − ${b} × [${c} − (−${d})]`, nnD(v), [nnD((a - b) * (c + d)), nnD(a - b * (c - d)), nnD(a - b * c + d), nnD(a + b * (c + d))], nnUt(v));
  },
  kuasa: L => {
    const n = ri(3, 12), m = ri(2, 6);
    if (L === 0) { const [q, v, w] = pick([[`${n}<sup>2</sup>`, n * n, [2 * n, n + 2, n * n + n]], [`${m}<sup>3</sup>`, m ** 3, [3 * m, m * m, m + 3]], [rt(n * n), n, [n * n, 2 * n, n + 1, n - 1]], [rt(m ** 3, 3), m, [3 * m, m * m, m + 1, m + 2]]]); return nnMcq(`Nilai bagi ${q} ialah`, nnD(v), w.map(nnD), nnUt(v)); }
    if (L === 1) { const [q, v, w] = pick([[`(−${m})<sup>3</sup>`, -(m ** 3), [m ** 3, -3 * m, 3 * m, -m * m]], [`−${n}<sup>2</sup>`, -n * n, [n * n, -2 * n, 2 * n]], [rt('−' + m ** 3, 3), -m, [m, -3 * m, m * m, -m * m]], [`${m * m}<sup>${fr(1, 2)}</sup> + ${m ** 3}<sup>${fr(1, 3)}</sup>`, 2 * m, [m, m * m, m * m + m, 3 * m]]]); return nnMcq(`Nilai bagi ${q} ialah`, nnD(v), w.map(nnD), nnUt(v)); }
    const [q, v, w] = pick([[rt('0.0' + m * m).replace('0.0' + m * m, m * m < 10 ? '0.0' + m * m : '0.' + m * m), m / 10, [m / 100, m, m * m / 2 / 100, m / 5]], [`(−0.${m})<sup>2</sup>`, m * m / 100, [-m * m / 100, m * m / 10, m / 5, -m / 5]], [`${rt(n * n)} × ${rt(m ** 3, 3)} − ${m}<sup>2</sup>`, n * m - m * m, [n * m - 2 * m, n * m + m * m, n * n * m - m * m, n + m - m * m]], [`(${rt(n * n)} − ${n + m})<sup>3</sup>`, -(m ** 3), [m ** 3, -3 * m, -m * m, m * m]]]); return nnMcq(`Nilai bagi ${q} ialah`, nnD(v), w.map(nnD), k => nnD(Math.round((v + (v % 1 ? k / 100 : k)) * 1e4) / 1e4));
  },
  anggar: L => {
    if (L === 0) { const n = ri(3, 11), s = pick([-.1, .1, .05, -.05]), v = n * n; return nnMcq(`Anggaran terbaik bagi ${nnD(Math.round((n + s) * 100) / 100)}<sup>2</sup> ialah`, v, [2 * n, (n + 1) ** 2, (n - 1) ** 2]); }
    if (L === 1) { let N, lo; do { N = ri(10, 140); lo = Math.floor(Math.sqrt(N)); } while (lo * lo === N); return nnMcq(`${rt(N)} terletak antara`, `${lo} dan ${lo + 1}`, [`${lo - 1} dan ${lo}`, `${lo + 1} dan ${lo + 2}`, `${lo + 2} dan ${lo + 3}`]); }
    const k = pick([2, 3]), n = k === 2 ? ri(11, 20) : ri(3, 9), v = n ** k, J = `kuasa ${k === 2 ? 'dua' : 'tiga'} sempurna`; if (Math.random() < .5) return nnMcq(`Antara berikut, yang manakah ${J}?`, nnRb(v), [nnRb(v + (k === 2 ? 2 : 3)), nnRb(v - 2), nnRb(v + 10), nnRb(v - 5)].filter(x => { const y = +x.replace(/\s/g, ''), z = Math.round(k === 2 ? Math.sqrt(y) : Math.cbrt(y)); return z ** k !== y; }));
    let N, lo; do { lo = ri(2, 7); N = ri(lo ** 3 + 1, (lo + 1) ** 3 - 1); } while (Math.abs(N - lo ** 3 - ((lo + 1) ** 3 - N)) < 8 || Math.round(Math.cbrt(N)) !== (N - lo ** 3 < (lo + 1) ** 3 - N ? lo : lo + 1)); const t = Math.round(Math.cbrt(N)); return nnMcq(`Anggaran terbaik bagi ${rt(N, 3)} ialah`, t, [t + 1, t - 1, Math.round(Math.sqrt(N)), Math.round(N / 3)].filter(x => x !== t && x > 0), nnUt(t));
  }
};
const CQT = { nisbah: 'Nombor nisbah & tak nisbah', banding: 'Membanding nombor', operasi: 'Gabungan operasi', kuasa: 'Kuasa & punca kuasa', anggar: 'Anggaran & kuasa sempurna' };
function gq(level) { return CQGEN[pick(Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
