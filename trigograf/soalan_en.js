'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py trigograf; jangan sunting dengan tangan. */
/* =================== GRAF TRIGO · SOALAN BAB 6 NISBAH DAN GRAF FUNGSI TRIGONOMETRI (Tingkatan 5) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "tf" / "TF".

/* =================== pembantu nombor =================== */
/* =================== pecahan bertingkat & punca (25 Nov) =================== */
// tfBt: teks soalan → a/b, ½ … menjadi pecahan bertingkat fr(); √x, √(..), ∛x menjadi rt() bergaris atas.
// Unit (km/j, m/s, RM/kg …) dan perkataan (dan/atau) tidak diubah. Rajah (fig) tidak disentuh.
const TFBTG = { '½': [1, 2], '⅓': [1, 3], '⅔': [2, 3], '¼': [1, 4], '¾': [3, 4], '⅕': [1, 5], '⅖': [2, 5], '⅗': [3, 5], '⅘': [4, 5], '⅙': [1, 6], '⅚': [5, 6], '⅛': [1, 8], '⅜': [3, 8], '⅝': [5, 8], '⅞': [7, 8] };
const TFBTAT = String.raw`(?:\d+(?:\.\d+)?|[A-Za-zθαβ]|\((?:[^()]|\([^()]*\))*\)|\u0004[^\u0006]*\u0006|\u0001[^\u0003]*\u0003)[²³]?`;
const TFBTRE = new RegExp(String.raw`(?<![\w.>\u0003\u0006])((?:${TFBTAT})+)( ?)\/\2((?:${TFBTAT})+)(?![\w]|\.\d)`);
const TFBTUN = /^(?:km|m|cm|mm|RM|kg|g|l|ml|sen|kWj|unit|orang|liter)$/, TFBTUD = /^(?:j|jam|s|min|saat|minit|hari|kg|g|m|m²|m³|cm|cm²|cm³|km|l|L|unit|liter|kWj|minggu|bulan|tahun|orang|kotak)$/;
const tfBtP = x => (/^\((?:[^()]|\([^()]*\))*\)$/.test(x) ? x.slice(1, -1) : x);
function tfBtTok(s) {
  s = s.replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, c => '\u0001' + TFBTG[c][0] + '\u0002' + TFBTG[c][1] + '\u0003');
  s = s.replace(/([√∛∜])(\((?:[^()]|\([^()]*\))*\)|\d+(?:\.\d+)?|[A-Za-zθ](?![A-Za-z]))/g, (m, r, x) => '\u0004' + ({ '∛': 3, '∜': 4 }[r] || '') + '\u0005' + tfBtP(x) + '\u0006');
  let k = 0, m, skip = '';
  while (k++ < 30 && (m = s.match(TFBTRE))) {
    const a = m[1], b = m[3];
    if ((/^[A-Za-z]{3,}$/.test(a) && /^[A-Za-z]{3,}$/.test(b)) || (TFBTUN.test(a) && TFBTUD.test(b)) || (/^[A-Za-z]{2,}$/.test(a) || /^RM/.test(a)) && TFBTUD.test(b)) {
      skip += s.slice(0, m.index + m[0].length).replace(/\//g, '\u0007'); s = s.slice(m.index + m[0].length); continue;
    }
    s = s.slice(0, m.index) + '\u0001' + tfBtP(a) + '\u0002' + tfBtP(b) + '\u0003' + s.slice(m.index + m[0].length);
  }
  return (skip + s).replace(/\u0007/g, '/');
}
function tfBt(s) {
  if (typeof s !== 'string' || !/[\/½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞√∛∜]/.test(s)) return s;
  s = tfBtTok(s);
  for (let k = 0; k < 12 && /[\u0001\u0004]/.test(s); k++)
    s = s.replace(/\u0001([^\u0001-\u0006]*)\u0002([^\u0001-\u0006]*)\u0003/g, (m, a, b) => fr(a, b))
      .replace(/\u0004([^\u0001-\u0006]*)\u0005([^\u0001-\u0006]*)\u0006/g, (m, n, x) => rt(x, n));
  return s;
}
// tfBtSvg: teks rajah SVG dengan pecahan bertingkat & punca; y = garis tengah, st = gaya isi (cth 'style="fill:var(--tx)"')
function tfBtTree(s) {
  let i = 0;
  const run = stop => {
    const out = []; let buf = '';
    const fl = () => { if (buf) out.push({ t: 's', v: buf }); buf = ''; };
    while (i < s.length) {
      const c = s[i];
      if (stop.includes(c)) break;
      if (c === '\u0001') { fl(); i++; const a = run('\u0002'); i++; const b = run('\u0003'); i++; out.push({ t: 'f', a, b }); }
      else if (c === '\u0004') { fl(); i++; const n = run('\u0005'); i++; const k = run('\u0006'); i++; out.push({ t: 'r', n, k }); }
      else { buf += c; i++; }
    }
    fl(); return out;
  };
  return run('');
}
const tfBtCW = ch => (ch === ' ' ? .27 : /[()[\].,:;'|]/.test(ch) ? .34 : ch === '1' ? .5 : /\d/.test(ch) ? .6 : /[mwMW]/.test(ch) ? .86 : /[−+=×÷<>≤≥]/.test(ch) ? .64 : /[ijlrtf]/.test(ch) ? .32 : /[A-Z]/.test(ch) ? .68 : ch === '°' ? .4 : .57);
function tfBtMeas(L, z) {
  let w = 0, up = z * .5, dn = z * .5;
  L.forEach(n => {
    if (n.t === 's') n.w = [...n.v].reduce((a, ch) => a + z * tfBtCW(ch), 0);
    else if (n.t === 'f') { const z2 = z * .8, A = tfBtMeas(n.a, z2), B = tfBtMeas(n.b, z2); n.A = A; n.B = B; n.w = Math.max(A.w, B.w) + z * .24; up = Math.max(up, A.up + A.dn + z * .12); dn = Math.max(dn, B.up + B.dn + z * .12); }
    else { const K = tfBtMeas(n.k, z), N = tfBtMeas(n.n, z * .5); n.K = K; n.ix = n.n.length ? Math.max(0, N.w - z * .25) : 0; n.w = K.w + z * .76 + n.ix; up = Math.max(up, K.up + z * .14); }
    w += n.w;
  });
  return { w, up, dn };
}
function tfBtDraw(L, x, y, z, st, fw) {
  let o = '';
  const r = v => +v.toFixed(1), col = (st.match(/var\(--[\w-]+\)|#[0-9a-fA-F]{3,8}/) || ['currentColor'])[0];
  L.forEach(n => {
    if (n.t === 's') o += `<text x="${r(x)}" y="${r(y)}" ${st} font-size="${r(z)}" font-weight="${fw}" dominant-baseline="central">${n.v.replace(/ /g, ' ')}</text>`;
    else if (n.t === 'f') {
      o += tfBtDraw(n.a, x + (n.w - n.A.w) / 2, y - z * .12 - n.A.dn, z * .8, st, fw) + tfBtDraw(n.b, x + (n.w - n.B.w) / 2, y + z * .12 + n.B.up, z * .8, st, fw);
      o += `<line x1="${r(x + z * .06)}" y1="${r(y)}" x2="${r(x + n.w - z * .06)}" y2="${r(y)}" style="stroke:${col}" stroke-width="${r(Math.max(1.3, z / 14))}"/>`;
    } else {
      const x0 = x + n.ix, rw = z * .62, top = y - n.K.up - z * .1;
      if (n.n.length) o += tfBtDraw(n.n, x, y - z * .38, z * .5, st, fw);
      o += `<path d="M${r(x0)} ${r(y + z * .05)} L${r(x0 + rw * .3)} ${r(y - z * .05)} L${r(x0 + rw * .6)} ${r(y + z * .5)} L${r(x0 + rw)} ${r(top)} L${r(x + n.w)} ${r(top)}" fill="none" style="stroke:${col}" stroke-width="${r(Math.max(1.3, z / 13))}" stroke-linejoin="round"/>`;
      o += tfBtDraw(n.k, x0 + rw + z * .06, y, z, st, fw);
    }
    x += n.w;
  });
  return o;
}
const tfBtW = (t, z) => tfBtMeas(tfBtTree(tfBtTok(String(t))), z).w;
function tfBtSvg(x, y, t, st, z, anchor = 'middle', fw = 700) {
  const L = tfBtTree(tfBtTok(String(t))), m = tfBtMeas(L, z), x0 = anchor === 'start' ? x : anchor === 'end' ? x - m.w : x - m.w / 2;
  return `<g>${tfBtDraw(L, x0, y, z, st, fw)}</g>`;
}
function tfBtO(o) {
  if (typeof o === 'string') return tfBt(o);
  if (Array.isArray(o)) return o.map(tfBtO);
  if (o && typeof o === 'object') for (const k in o) if (!/fig|svg|img|^type$|^id$|^key$/i.test(k)) o[k] = tfBtO(o[k]);
  return o;
}

const tfRad = d => d * Math.PI / 180;
const tfS = d => Math.sin(tfRad(d)), tfC = d => Math.cos(tfRad(d)), tfT = d => Math.tan(tfRad(d));
const TFF = { sin: tfS, cos: tfC, tan: tfT };
// nombor kemas: 4 t.p. maksimum, tiada −0
const tfN = (v, dp = 4) => { let r = +(+v).toFixed(dp); if (Object.is(r, -0) || Math.abs(r) < 1e-12) r = 0; return fmt(r); };
const tfSuk = t => (t > 0 && t < 90 ? 1 : t > 90 && t < 180 ? 2 : t > 180 && t < 270 ? 3 : 4);
const TFROM = ['', 'I', 'II', 'III', 'IV'];
const tfRef = t => { const q = tfSuk(t); return q === 1 ? t : q === 2 ? 180 - t : q === 3 ? t - 180 : 360 - t; };
const tfRefW = t => { const q = tfSuk(t); return q === 1 ? `α = ${t}°` : q === 2 ? `α = 180° − ${t}° = ${180 - t}°` : q === 3 ? `α = ${t}° − 180° = ${t - 180}°` : `α = 360° − ${t}° = ${360 - t}°`; };
const TFPOS = { sin: [1, 2], cos: [1, 4], tan: [1, 3] };
const tfSign = (f, t) => (TFPOS[f].includes(tfSuk(t)) ? 1 : -1);
// nilai tepat sudut khas (α = 0, 30, 45, 60, 90)
const TFEX = {
  sin: { 0: '0', 30: '½', 45: '1/√2', 60: '√3/2', 90: '1' },
  cos: { 0: '1', 30: '√3/2', 45: '1/√2', 60: '½', 90: '0' },
  tan: { 0: '0', 30: '1/√3', 45: '1', 60: '√3', 90: 'undefined' }
};
const tfEx = (f, t) => {
  if (f === 'tan' && (t === 90 || t === 270)) return 'undefined';
  const v = TFF[f](t); if (Math.abs(v) < 1e-9) return '0';
  const a = t % 90 === 0 ? (f === 'cos' ? 0 : 90) : tfRef(t);
  const base = t % 90 === 0 ? (Math.abs(v) > .5 ? '1' : '0') : TFEX[f][a];
  return (v < 0 ? '−' : '') + base;
};
// rawak: tfRG (Latihan Kelas / games), tfRW (berbenih, Lembaran Kerja)
const tfRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const tfRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
// sudut bukan gandaan 90
const tfSudut = (r, q) => { const k = q || r.i(1, 4); return (k - 1) * 90 + r.i(1, 89); };
const tfKhas = r => r.p([30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330]);

/* ---------- fungsi y = a f(bx) + c ---------- */
const tfBs = b => (b === .5 ? '½' : b === 1 ? '' : String(b));
const tfFx = (a, f, b, c) => {
  let s = (a === 1 ? '' : a === -1 ? '−' : fmt(a) + ' ') + `${f} ${tfBs(b)}x`;
  if (c) s += (c > 0 ? ' + ' : ' − ') + Math.abs(c);
  return 'y = ' + s;
};
const tfKala = (f, b) => (f === 'tan' ? 180 : 360) / b;
const tfVal = (a, f, b, c, x) => a * TFF[f](b * x) + c;

/* =================== rajah =================== */
function tfUC(t, o = {}) {
  const W = 300, H = 260, cx = 150, cy = 130, R = 92;
  const px = +(cx + R * tfC(t)).toFixed(1), py = +(cy - R * tfS(t)).toFixed(1);
  let s = `<line x1="30" y1="${cy}" x2="270" y2="${cy}" style="stroke:var(--mu)" stroke-width="2"/><line x1="${cx}" y1="18" x2="${cx}" y2="242" style="stroke:var(--mu)" stroke-width="2"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" style="stroke:var(--bd)" stroke-width="2.5"/>`;
  const n = Math.max(2, Math.round(t / 6)), r = 26;
  let d = '';
  for (let k = 0; k <= n; k++) { const a = t * k / n; d += (k ? 'L' : 'M') + (cx + r * tfC(a)).toFixed(1) + ' ' + (cy - r * tfS(a)).toFixed(1); }
  s += `<path d="${d}" fill="none" style="stroke:var(--am)" stroke-width="2.5"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" style="stroke:var(--pu)" stroke-width="3.5" stroke-linecap="round"/><circle cx="${px}" cy="${py}" r="6" style="fill:var(--am)"/>`;
  if (o.lab !== false) s += `<text x="${(cx + 46 * tfC(t / 2)).toFixed(1)}" y="${(cy - 46 * tfS(t / 2)).toFixed(1)}" style="fill:var(--am)" font-size="14" font-weight="800" text-anchor="middle" dominant-baseline="central">${o.txt || t + '°'}</text>`;
  s += `<text x="262" y="${cy - 12}" style="fill:var(--mu)" font-size="13" font-weight="700">x</text><text x="${cx + 8}" y="26" style="fill:var(--mu)" font-size="13" font-weight="700">y</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || 'Angle on a unit circle')}" font-family="Inter, sans-serif">${s}</svg>`;
}
// graf trigo: o = { fns:[{f, c}], y0, y1, x1, xs, yt }
function tfPlot(o) {
  const W = 340, H = 240, L = 36, R = W - 16, T = 14, B = H - 26;
  const x1 = o.x1 || 360, xs = o.xs || 90, y0 = o.y0, y1 = o.y1;
  const X = x => +(L + x * (R - L) / (x1 + 15)).toFixed(1), Y = y => +(B - (y - y0) * (B - T) / (y1 - y0)).toFixed(1);
  const tx = (x, y, t, an) => `<text x="${x}" y="${y}" style="fill:var(--mu)" font-size="11.5" font-weight="700" text-anchor="${an || 'middle'}" dominant-baseline="central">${t}</text>`;
  let s = '';
  for (let x = xs; x <= x1; x += xs) s += `<line x1="${X(x)}" y1="${T}" x2="${X(x)}" y2="${B}" style="stroke:var(--grid)" stroke-width="1.2"/>`;
  (o.yt || []).forEach(y => { s += `<line x1="${L}" y1="${Y(y)}" x2="${R}" y2="${Y(y)}" style="stroke:var(--grid)" stroke-width="1.2"/>`; if (y) s += tx(L - 5, Y(y), fmt(y), 'end'); });
  const ay = Y(Math.max(y0, Math.min(y1, 0)));
  s += `<line x1="${L}" y1="${ay}" x2="${R}" y2="${ay}" style="stroke:var(--mu)" stroke-width="2"/><line x1="${L}" y1="${T}" x2="${L}" y2="${B}" style="stroke:var(--mu)" stroke-width="2"/>`;
  for (let x = xs; x <= x1; x += xs) s += tx(X(x), ay + 12, x + '°');
  s += tx(L - 5, ay + 10, '0', 'end') + tx(R - 2, ay - 10, 'x', 'end') + tx(L + 9, T + 4, 'y', 'start');
  (o.fns || []).forEach(fn => {
    let d = '', pen = false;
    for (let k = 0; k <= 360; k++) {
      const x = x1 * k / 360, y = fn.f(x);
      if (!isFinite(y) || y < y0 - .2 || y > y1 + .2) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + X(x) + ' ' + Y(y); pen = true;
    }
    s += `<path d="${d}" fill="none" style="stroke:var(--${fn.c || 'tr'})" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || 'Graph of a trigonometric function')}" font-family="Inter, sans-serif">${s}</svg>`;
}
const tfGraf = (a, f, b, c, lab) => {
  const top = Math.abs(a) + c, bot = -Math.abs(a) + c, yt = [];
  for (let y = Math.floor(bot); y <= Math.ceil(top); y++) yt.push(y);
  return tfPlot({ fns: [{ f: x => tfVal(a, f, b, c, x), c: 'tr' }], y0: Math.min(bot, 0) - .6, y1: Math.max(top, 0) + .6, yt, xs: b >= 2 ? 45 : 90, label: lab || 'Graph of a trigonometric function' });
};
const tfCard = (t, sub) => `<svg viewBox="0 0 340 150" role="img" aria-label="${esc(t)}" font-family="Inter, sans-serif"><rect x="6" y="6" width="328" height="138" rx="20" style="fill:var(--surf);stroke:var(--bd)" stroke-width="2"/>${tfBtSvg(170, sub ? 64 : 76, t, 'style="fill:var(--tx)"', t.length > 20 ? 22 : 27, 'middle', 800)}${sub ? `<text x="170" y="108" style="fill:var(--mu)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="central">${sub}</text>` : ''}</svg>`;

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 6.1 ---------- */
  sukuan: [
    ({ t }) => ({ q: `In which quadrant does the angle ${t}° lie?` }),
    ({ t }) => ({ q: `Side OP of a unit circle is rotated ${t}° anticlockwise from the positive x-axis. State the quadrant of P.` }),
    ({ t }) => ({ q: `Determine the quadrant of the angle θ = ${t}°.` }),
    ({ t, ans }) => { const N = vnama(), w = (tfSuk(t) % 4) + 1; return Object.assign({ q: `${N} says the angle ${t}° lies in Quadrant ${TFROM[w]}. Is ${N} correct?` }, salah(N, ans, 'Compare the angle with 90°, 180° and 270°.')); }
  ],
  tanda: [
    ({ f, t }) => ({ q: `Without a calculator, determine whether ${f} ${t}° is positive or negative.` }),
    ({ f, t }) => ({ q: `State the sign of ${f} ${t}°. Give a reason.` }),
    ({ f, t }) => ({ q: `Is the value of ${f} ${t}° positive or negative?` }),
    ({ f, t, ans, pos }) => { const N = vnama(); return Object.assign({ q: `${N} says ${f} ${t}° is ${pos ? 'negative' : 'positive'}. Is ${N} correct?` }, salah(N, ans, 'Remember: All – Sin – Tan – Cos (Quadrants I to IV).')); }
  ],
  rujukan: [
    ({ t }) => ({ q: `Find the reference angle of ${t}°.` }),
    ({ t }) => ({ q: `State the reference angle α of the angle θ = ${t}°.` }),
    ({ t }) => ({ q: `The angle ${t}° is drawn on a unit circle. What is the acute angle between side OP and the x-axis?` }),
    ({ t, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the reference angle of ${t}° is ${tfRef(t) === 45 ? t : 90 - tfRef(t)}°. Is ${N} correct?` }, salah(N, ans, 'The reference angle is measured from the x-axis, not the y-axis.')); }
  ],
  nilaiK: [
    ({ f, t }) => ({ q: `Without using a calculator, find the exact value of ${f} ${t}°.` }),
    ({ f, t }) => ({ q: `State the exact value of ${f} ${t}°.` }),
    ({ f, t }) => ({ q: `Using the reference angle, determine the exact value of ${f} ${t}°.` })
  ],
  nilai4: [
    ({ f, t }) => ({ q: `Find the value of ${f} ${t}° correct to 4 decimal places.` }),
    ({ f, t }) => ({ q: `Using the reference angle and a calculator, calculate ${f} ${t}° (4 decimal places).` }),
    ({ f, t }) => ({ q: `Evaluate ${f} ${t}°. Give the answer correct to 4 decimal places.` })
  ],
  cariTheta: [
    ({ f, v }) => ({ q: `Given ${f} θ = ${v} and 0° ≤ θ ≤ 360°. Find the values of θ.` }),
    ({ f, v }) => ({ q: `Solve ${f} θ = ${v} for 0° ≤ θ ≤ 360°.` }),
    ({ f, v }) => ({ q: `Find all angles θ such that 0° ≤ θ ≤ 360° which satisfy ${f} θ = ${v}.` }),
    ({ f, v, ans }) => { const N = vnama(); return Object.assign({ q: `${N} solves ${f} θ = ${v} (0° ≤ θ ≤ 360°) and only obtains one answer. Is ${N}'s answer complete?` }, salah(N, ans, 'For 0° ≤ θ ≤ 360°, look in both quadrants that have the same sign.')); }
  ],
  k61: [
    ({ g, v, syarat }) => ({ q: `Given ${g} θ = ${v} with ${syarat}. Without a calculator, find the values of the other two trigonometric ratios of θ.` }),
    ({ g, v, syarat }) => ({ q: `Angle θ satisfies ${syarat} and ${g} θ = ${v}. Draw the reference triangle and determine the values of the other two trigonometric ratios of θ.` }),
    ({ g, v, syarat }) => ({ q: `If ${g} θ = ${v} and ${syarat}, express the other two trigonometric ratios of θ in the form of fractions.` })
  ],
  /* ---------- 6.2 ---------- */
  ampKala: [
    ({ e }) => ({ q: `State the amplitude and period of the graph ${e}.` }),
    ({ e }) => ({ q: `For the function ${e}, determine the amplitude and period of the graph.` }),
    ({ e }) => ({ q: `The graph ${e} is drawn. What are its amplitude and period?` }),
    ({ e, ans, kala }) => { const N = vnama(); return Object.assign({ q: `${N} says the period of the graph ${e} is ${kala * 4}°. Is ${N} correct?` }, salah(N, ans, 'Period = 360° divided by b, not multiplied.')); }
  ],
  maksMin: [
    ({ e }) => ({ q: `Find the maximum value and the minimum value of ${e}.` }),
    ({ e }) => ({ q: `Determine the maximum and minimum values of the function ${e}.` }),
    ({ e }) => ({ q: `The graph ${e} is sketched. State its maximum and minimum values.` }),
    ({ e, ans, A }) => { const N = vnama(); return Object.assign({ q: `${N} says the maximum value of ${e} is ${A}. Is ${N} correct?` }, salah(N, ans, 'Maximum = |a| + c; do not forget the shift c.')); }
  ],
  nilaiGraf: [
    ({ e, x }) => ({ q: `Given ${e}. Find the value of y when x = ${x}°.` }),
    ({ e, x }) => ({ q: `Calculate the value of y for ${e} at x = ${x}°.` }),
    ({ e, x }) => ({ q: `The point (${x}°, k) lies on the graph ${e}. Find the value of k.` })
  ],
  bacaGraf: [
    ({ f }) => ({ q: `The diagram shows the graph of y = a ${f} bx + c for 0° ≤ x ≤ 360°, with a > 0. Find the values of a, b and c.` }),
    ({ f }) => ({ q: `Based on the graph of y = a ${f} bx + c (a > 0) in the diagram, determine the equation of the graph.` }),
    ({ f }) => ({ q: `The graph in the diagram is the graph of y = a ${f} bx + c with a > 0. State the amplitude, period and equation of the graph.` })
  ],
  persamaan: [
    ({ f, M, m, K }) => ({ q: `The graph of y = a ${f} bx + c (a > 0, b > 0) has a maximum value of ${fmt(M)}, a minimum value of ${fmt(m)} and a period of ${K}°. Find the values of a, b and c.` }),
    ({ f, M, m, K }) => ({ q: `A graph of the ${f} function of the form y = a ${f} bx + c (a > 0, b > 0) has a period of ${K}° with y-values ranging from ${fmt(m)} to ${fmt(M)}. Write the equation of the graph.` }),
    ({ f, M, m, K }) => ({ q: `Write the equation y = a ${f} bx + c (a > 0, b > 0) which has a period of ${K}°, a maximum value of ${fmt(M)} and a minimum value of ${fmt(m)}.` })
  ],
  k62: [
    ({ obj, e, u }) => ({ q: `${obj} is given by ${e}, with t in ${u}. Find (i) the maximum and minimum heights, (ii) the period, (iii) the height when t = 1.` }),
    ({ obj, e, u }) => ({ q: `The model ${e} (t in ${u}) represents ${obj.toLowerCase()}. Determine the maximum height, minimum height, period and the value of h when t = 1.` }),
    ({ obj, e, u }) => ({ q: `${obj} changes according to ${e} (t in ${u}). Calculate the maximum and minimum values of h, the period of the function, and h when t = 1.` })
  ]
};

/* =================== pembina soalan (r = tfRG atau tfRW) =================== */
const TF = {};
/* ---------- 6.1 ---------- */
TF.sukuan = (r, i) => {
  const t = tfSudut(r, i == null ? null : (i % 4) + 1), q = tfSuk(t), ans = `Quadrant ${TFROM[q]}`;
  const lo = (q - 1) * 90, hi = q * 90;
  return GEN_LQ('sukuan', { t, ans, work: [`${lo}° < ${t}° < ${hi}°`, ans] }, { figAns: tfUC(t) });
};
TF.tanda = (r, i) => {
  const f = i == null ? r.p(['sin', 'cos', 'tan']) : ['sin', 'cos', 'tan'][i % 3], t = tfSudut(r), q = tfSuk(t), pos = tfSign(f, t) > 0;
  const ans = pos ? 'Positive' : 'Negative';
  return GEN_LQ('tanda', { f, t, pos, ans, work: [`${t}° is in Quadrant ${TFROM[q]}.`, `In Quadrant ${TFROM[q]}, ${['', 'all ratios are positive', 'only sin is positive', 'only tan is positive', 'only cos is positive'][q]}.`, `${f} ${t}° ${pos ? '> 0' : '< 0'}`] });
};
TF.rujukan = (r, i) => {
  const t = tfSudut(r, i == null ? r.i(2, 4) : (i % 3) + 2), a = tfRef(t);
  return GEN_LQ('rujukan', { t, ans: `α = ${a}°`, work: [`${t}° is in Quadrant ${TFROM[tfSuk(t)]}.`, tfRefW(t)] }, { figAns: tfUC(t) });
};
TF.nilaiK = (r, i) => {
  const f = i == null ? r.p(['sin', 'cos', 'tan']) : ['sin', 'cos', 'tan'][i % 3], t = tfKhas(r), a = tfRef(t), sg = tfSign(f, t);
  const ans = `${f} ${t}° = ${tfEx(f, t)}`;
  return GEN_LQ('nilaiK', { f, t, ans, work: [`${t}° is in Quadrant ${TFROM[tfSuk(t)]}; ${tfRefW(t)}.`, `${f} ${t}° = ${sg > 0 ? '' : '−'}${f} ${a}°`, `= ${tfEx(f, t)}`] });
};
TF.nilai4 = (r, i) => {
  const f = i == null ? r.p(['sin', 'cos', 'tan']) : ['sin', 'cos', 'tan'][i % 3];
  let t; do { t = tfSudut(r, r.i(2, 4)); } while (t % 5 && r.f() < .5);
  const a = tfRef(t), sg = tfSign(f, t), v = TFF[f](t);
  const ans = `${f} ${t}° = ${tfN(v)}`;
  return GEN_LQ('nilai4', { f, t, ans, work: [`${t}° is in Quadrant ${TFROM[tfSuk(t)]}; ${tfRefW(t)}.`, `${f} ${t}° = ${sg > 0 ? '' : '−'}${f} ${a}°`, `= ${tfN(v)}`] });
};
TF.cariTheta = (r, i) => {
  const f = i == null ? r.p(['sin', 'cos', 'tan']) : ['sin', 'cos', 'tan'][i % 3];
  const a = f === 'tan' ? r.p([30, 45, 60]) : r.p([30, 45, 60]), neg = r.f() < .5;
  const base = TFEX[f][a], v = (neg ? '−' : '') + base;
  const sol = [];
  for (let t = 0; t <= 360; t++) { const y = TFF[f](t), tgt = (neg ? -1 : 1) * TFF[f](a); if (Math.abs(y - tgt) < 1e-9) sol.push(t); }
  const qs = sol.map(tfSuk).map(q => TFROM[q]);
  const ans = `θ = ${sol[0]}° or θ = ${sol[1]}°`;
  return GEN_LQ('cariTheta', { f, v, ans, work: [`Reference angle: ${f} α = ${base} → α = ${a}°.`, `${f} is ${neg ? 'negative' : 'positive'} in Quadrants ${qs[0]} and ${qs[1]}.`, ans] }, { figAns: tfUC(sol[0], { label: 'One of the solutions on the unit circle' }) });
};
const TFTRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
TF.k61 = (r, i) => {
  const [p, q, h] = TFTRI[i == null ? r.i(0, 3) : i % 4], Q = r.i(2, 4), g = r.p(['sin', 'cos', 'tan']);
  // sudut rujukan α dengan sin α = p/h, cos α = q/h
  const sS = TFPOS.sin.includes(Q) ? '' : '−', sC = TFPOS.cos.includes(Q) ? '' : '−', sT = TFPOS.tan.includes(Q) ? '' : '−';
  const val = { sin: `${sS}${p}/${h}`, cos: `${sC}${q}/${h}`, tan: `${sT}${p}/${q}` };
  const syarat = ['', '', '90° < θ < 180°', '180° < θ < 270°', '270° < θ < 360°'][Q];
  const others = ['sin', 'cos', 'tan'].filter(x => x !== g);
  const ans = others.map(x => `${x} θ = ${val[x]}`).join(', ');
  return GEN_LQ('k61', { g, v: val[g], syarat, ans, work: [`θ is in Quadrant ${TFROM[Q]}.`, `Reference triangle with sides ${p}, ${q}, ${h} (${p}² + ${q}² = ${h}²).`, `Signs in Quadrant ${TFROM[Q]}: sin ${sS || '+'}, cos ${sC || '+'}, tan ${sT || '+'}.`, ans] });
};

/* ---------- 6.2 ---------- */
const TFB = [1, 2, 3, .5];
const tfAbc = (r, i) => {
  const f = i == null ? r.p(['sin', 'cos']) : ['sin', 'cos'][i % 2];
  const a = r.p([1, 2, 3, 4, 5, -2, -3]), b = i == null ? r.p(TFB) : TFB[Math.floor(i / 2) % 4], c = r.i(-3, 3);
  return { f, a, b, c, e: tfFx(a, f, b, c) };
};
TF.ampKala = (r, i) => {
  const { f, a, b, c, e } = tfAbc(r, i), kala = tfKala(f, b), A = Math.abs(a);
  const ans = `Amplitude = ${A}, period = ${kala}°`;
  return GEN_LQ('ampKala', { e, kala, ans, work: [`a = ${fmt(a)}, b = ${b === .5 ? '½' : b}`, `Amplitude = |a| = ${A}`, `Period = 360° ÷ ${b === .5 ? '½' : b} = ${kala}°`] }, { figAns: tfGraf(a, f, b, c) });
};
TF.maksMin = (r, i) => {
  const { f, a, b, c, e } = tfAbc(r, i), A = Math.abs(a), M = A + c, m = -A + c;
  const ans = `Maximum = ${fmt(M)}, minimum = ${fmt(m)}`;
  return GEN_LQ('maksMin', { e, A, ans, work: [`Amplitude = |a| = ${A}, c = ${fmt(c)}`, `Maximum = ${A} + (${fmt(c)}) = ${fmt(M)}`, `Minimum = −${A} + (${fmt(c)}) = ${fmt(m)}`] });
};
TF.nilaiGraf = (r, i) => {
  const { f, a, b, c, e } = tfAbc(r, i);
  // pilih x supaya bx gandaan 30 dan nilai kemas
  const opts = [];
  for (let x = 0; x <= 360; x += 15) { const u = b * x; if (u % 90 === 0 && u <= 720) opts.push(x); }
  const x = r.p(opts.filter(v => v > 0)), u = b * x, fv = TFF[f](u), y = tfVal(a, f, b, c, x);
  const ans = `y = ${tfN(y)}`;
  return GEN_LQ('nilaiGraf', { e, x, ans, work: [`y = ${a === 1 ? '' : a === -1 ? '−' : fmt(a) + ' '}${f} (${b === .5 ? '½' : b} × ${x}°)${c ? (c > 0 ? ' + ' : ' − ') + Math.abs(c) : ''}`, `= ${fmt(a)} × ${f} ${u}°${c ? (c > 0 ? ' + ' : ' − ') + Math.abs(c) : ''}`, `= ${fmt(a)} × (${tfN(fv)})${c ? (c > 0 ? ' + ' : ' − ') + Math.abs(c) : ''} = ${tfN(y)}`] });
};
TF.bacaGraf = (r, i) => {
  const f = i == null ? r.p(['sin', 'cos']) : ['sin', 'cos'][i % 2], a = r.i(1, 4), b = i == null ? r.p([1, 2]) : [1, 2][Math.floor(i / 2) % 2], c = r.i(-2, 2);
  const kala = 360 / b, e = tfFx(a, f, b, c);
  return GEN_LQ('bacaGraf', { f, ans: `a = ${a}, b = ${b}, c = ${fmt(c)}; ${e}`, work: [`Maximum ${fmt(a + c)}, minimum ${fmt(-a + c)} → a = (${fmt(a + c)} − (${fmt(-a + c)})) ÷ 2 = ${a}`, `c = (${fmt(a + c)} + (${fmt(-a + c)})) ÷ 2 = ${fmt(c)}`, `One complete cycle in ${kala}° → b = 360° ÷ ${kala}° = ${b}`] }, { fig: tfGraf(a, f, b, c, 'Graph y = a ' + f + ' bx + c') });
};
TF.persamaan = (r, i) => {
  const f = i == null ? r.p(['sin', 'cos']) : ['sin', 'cos'][i % 2], a = r.i(1, 5), b = r.p([1, 2, 3, 4, .5]), c = r.i(-3, 4), K = 360 / b, M = a + c, m = c - a;
  const ans = `a = ${a}, b = ${b === .5 ? '½' : b}, c = ${fmt(c)}; ${tfFx(a, f, b, c)}`;
  return GEN_LQ('persamaan', { f, M, m, K, ans, work: [`a = (${fmt(M)} − (${fmt(m)})) ÷ 2 = ${a}`, `c = (${fmt(M)} + (${fmt(m)})) ÷ 2 = ${fmt(c)}`, `b = 360° ÷ ${K}° = ${b === .5 ? '½' : b}`] });
};
const TFK62 = [['The height of the tide, h metres, at a jetty', 'hours'], ['The height of a Ferris wheel cabin, h metres, from the ground', 'minutes'], ['The height of the tip of a fan blade, h metres, from the floor', 'seconds'], ['The height of a swing, h metres, from the ground', 'seconds']];
TF.k62 = (r, i) => {
  const [obj, u] = TFK62[i == null ? r.i(0, 3) : i % 4], a = r.i(1, 6), c = a + r.i(2, 9), b = r.p([30, 45, 90]), f = 'sin';
  const e = `h = ${a === 1 ? '' : a + ' '}sin ${b}t + ${c}`, K = 360 / b, h1 = a * tfS(b) + c;
  const ans = `(i) maximum ${a + c} m, minimum ${c - a} m; (ii) period ${tfN(K)} ${u}; (iii) h = ${tfN(h1, 2)} m`;
  return GEN_LQ('k62', { obj, e, u, ans, work: [`Amplitude = ${a}, c = ${c}`, `Maximum = ${a} + ${c} = ${a + c}; minimum = ${c} − ${a} = ${c - a}`, `Period = 360° ÷ ${b}° = ${tfN(K)} ${u}`, `t = 1: h = ${a} sin ${b}° + ${c} = ${tfN(h1, 2)}`] });
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '6.1': {
    m: [() => TF.sukuan(tfRG), () => TF.tanda(tfRG), () => TF.rujukan(tfRG), () => TF.nilaiK(tfRG)],
    s: [() => TF.nilai4(tfRG), () => TF.cariTheta(tfRG)],
    k: [() => TF.k61(tfRG)]
  },
  '6.2': {
    m: [() => TF.ampKala(tfRG), () => TF.maksMin(tfRG), () => TF.nilaiGraf(tfRG)],
    s: [() => TF.bacaGraf(tfRG), () => TF.persamaan(tfRG)],
    k: [() => TF.k62(tfRG)]
  }
};

/* =================== WG + WSPLAN =================== */
const WG = {};
['sukuan', 'tanda', 'rujukan', 'nilaiK', 'nilai4', 'cariTheta', 'k61', 'ampKala', 'maksMin', 'nilaiGraf', 'bacaGraf', 'persamaan', 'k62']
  .forEach(k => { WG[k] = i => TF[k](tfRW, i); });
const WSPLAN = {
  '6.1': [['m', 'sukuan', 5], ['m', 'tanda', 5], ['m', 'rujukan', 4], ['m', 'nilaiK', 4], ['s', 'nilai4', 5], ['s', 'cariTheta', 4], ['k', 'k61', 3]],
  '6.2': [['m', 'ampKala', 6], ['m', 'maksMin', 6], ['m', 'nilaiGraf', 6], ['s', 'bacaGraf', 5], ['s', 'persamaan', 4], ['k', 'k62', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function tfOpts(ans, cands, fill) {
  const seen = new Set([ans]), w = [];
  for (const c of shuffle(cands)) { if (c == null || seen.has(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 80; k++) { const c = fill(k); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const tfMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const tfDeg = v => k => `${v + (k % 2 ? 1 : -1) * 10 * Math.ceil(k / 2)}°`;
const CQGEN = {
  sukuan: [
    () => { const t = tfSudut(tfRG); return tfMcq(`The angle ${t}° lies in`, tfCard(`θ = ${t}°`), tfOpts(`Quadrant ${TFROM[tfSuk(t)]}`, ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], k => `Quadrant ${k}`)); },
    () => { const q = ri(1, 4), f = TFPOS; const set = ['sin', 'cos', 'tan'].filter(x => f[x].includes(q)); const A = q === 1 ? 'All positive' : `Only ${set.find(x => x !== 'sin' || q === 2)} positive`; return tfMcq(`In Quadrant ${TFROM[q]}, which ratios are positive?`, tfCard(`Quadrant ${TFROM[q]}`), tfOpts(A, ['All positive', 'Only sin positive', 'Only cos positive', 'Only tan positive'], k => `${k}`)); },
    () => { const t = tfSudut(tfRG); return tfMcq('The angle shown on the unit circle lies in', tfUC(t, { lab: false, label: 'Angle on a unit circle' }), tfOpts(`Quadrant ${TFROM[tfSuk(t)]}`, ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], k => `Quadrant ${k}`)); }
  ],
  tanda: [
    () => { const f = pick(['sin', 'cos', 'tan']), t = tfSudut(tfRG); return tfMcq(`The sign of ${f} ${t}° is`, tfCard(`${f} ${t}°`), tfOpts(tfSign(f, t) > 0 ? 'Positive' : 'Negative', ['Positive', 'Negative', 'Zero', 'Undefined'], k => `${k}`)); },
    () => { const f = pick(['sin', 'cos', 'tan']), t = tfKhas(tfRG); const A = tfEx(f, t); return tfMcq(`The exact value of ${f} ${t}° is`, tfCard(`${f} ${t}°`), tfOpts(A, [A[0] === '−' ? A.slice(1) : '−' + A, '½', '−½', '√3/2', '−√3/2', '1/√2', '−1/√2', '√3', '1/√3', '1', '−1'], k => `${k}`)); },
    () => { const f = pick(['sin', 'cos']), t = tfKhas(tfRG); const A = tfN(TFF[f](t)); return tfMcq(`${f} ${t}° = ?`, tfCard(`${f} ${t}°`), tfOpts(A, [A[0] === '−' ? A.slice(1) : '−' + A, '0.5', '−0.5', '0.866', '−0.866', '0.7071', '−0.7071'], k => `${k}`)); }
  ],
  rujukan: [
    () => { const t = tfSudut(tfRG, ri(2, 4)), a = tfRef(t); return tfMcq(`The reference angle of ${t}° is`, tfCard(`θ = ${t}°`), tfOpts(`${a}°`, [`${90 - a}°`, `${180 - t > 0 ? 180 - t : t - 180}°`, `${360 - t}°`, `${t - 90}°`], tfDeg(a))); },
    () => { const a = pick([20, 25, 35, 40, 50, 55, 65, 70]), q = ri(2, 4), t = [0, a, 180 - a, 180 + a, 360 - a][q]; return tfMcq(`Angle θ in Quadrant ${TFROM[q]} has a reference angle of ${a}°. The value of θ is`, tfCard(`α = ${a}°`, `Quadrant ${TFROM[q]}`), tfOpts(`${t}°`, [`${180 - a}°`, `${180 + a}°`, `${360 - a}°`, `${90 + a}°`], tfDeg(t))); },
    () => { const f = pick(['sin', 'cos', 'tan']), a = pick([30, 45, 60]), neg = Math.random() < .5; const tgt = (neg ? -1 : 1) * TFF[f](a), sol = []; for (let t = 0; t <= 360; t++) if (Math.abs(TFF[f](t) - tgt) < 1e-9) sol.push(t); const A = `${sol[0]}°, ${sol[1]}°`; const v = (neg ? '−' : '') + TFEX[f][a]; return tfMcq(`Solve ${f} θ = ${v}, 0° ≤ θ ≤ 360°.`, tfCard(`${f} θ = ${v}`), tfOpts(A, [`${a}°, ${180 - a}°`, `${180 - a}°, ${180 + a}°`, `${180 + a}°, ${360 - a}°`, `${a}°, ${360 - a}°`, `${a}°, ${180 + a}°`], k => `${a + k}°, ${180 + a + k}°`)); }
  ],
  graf: [
    () => { const f = pick(['sin', 'cos']), a = pick([1, 2, 3, 4, -2, -3]), b = pick([1, 2, 3]), c = ri(-2, 2), e = tfFx(a, f, b, c); const A = `${Math.abs(a)}`; return tfMcq(`The amplitude of the graph ${e} is`, tfCard(e), tfOpts(A, [fmt(a), fmt(b), fmt(c), fmt(Math.abs(a) * 2), fmt(Math.abs(a) + c)], k => fmt(Math.abs(a) + k))); },
    () => { const f = pick(['sin', 'cos', 'tan']), b = pick([1, 2, 3, 4, .5]), e = tfFx(1, f, b, 0), K = tfKala(f, b); return tfMcq(`The period of the graph ${e} is`, tfCard(e), tfOpts(`${K}°`, [`${360 * b}°`, `${180 * b}°`, `${360 / b === K ? 180 / b : 360 / b}°`, '360°', '180°'], k => `${K + 30 * k}°`)); },
    () => { const f = pick(['sin', 'cos']), a = ri(1, 3), b = pick([1, 2]), c = ri(-1, 2), e = tfFx(a, f, b, c); return tfMcq('The equation of the graph shown is', tfGraf(a, f, b, c), tfOpts(e, [tfFx(a, f === 'sin' ? 'cos' : 'sin', b, c), tfFx(a, f, b === 1 ? 2 : 1, c), tfFx(a, f, b, -c || c + 1), tfFx(a + 1, f, b, c)], k => tfFx(a + k + 1, f, b, c + 1))); }
  ]
};
const CQT = { sukuan: 'Quadrants & signs', tanda: 'Values of sin, cos, tan', rujukan: 'Reference angle', graf: 'Graphs of trigonometric functions' };
function tfCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.sukuan;
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['sukuan', 'sukuan', 'tanda', 'rujukan', 'graf'] : Object.keys(CQT);
  return tfCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return tfCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}

/* pecahan bertingkat & punca (25 Nov): semua soalan Latihan, Lembaran, game & kuiz melalui tfBtO */
for (const s in GEN) for (const l in GEN[s]) GEN[s][l] = GEN[s][l].map(f => (...a) => tfBtO(f(...a)));
if (typeof WG === 'object') for (const k in WG) { const f = WG[k]; WG[k] = (...a) => tfBtO(f(...a)); }
{ const c0 = cq, g0 = gq; cq = (...a) => tfBtO(c0(...a)); gq = (...a) => tfBtO(g0(...a)); }
