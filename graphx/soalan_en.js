'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py graphx; jangan sunting dengan tangan. */
/* =================== GRAPHX · SOALAN BAB 8 GRAF FUNGSI (Tingkatan 2) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "gx" / "GX" supaya tidak bertembung dengan teras.

/* =================== pembantu nombor & ungkapan =================== */
const gxN = x => { let v = Math.round(x * 1e4) / 1e4; if (v === 0) v = 0; return v < 0 ? '−' + (-v) : '' + v; };   // tiada 0.30000000004, tiada −0
const gxP = (x, y) => `(${gxN(x)}, ${gxN(y)})`;
const gxPar = x => (x < 0 ? `(${gxN(x)})` : gxN(x));
// rawak: GXRG untuk Latihan Kelas / games, GXRW (berbenih) untuk Lembaran Kerja
const GXRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const GXRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const gxShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gxNz = (r, a, b) => { let v; do v = r.i(a, b); while (v === 0); return v; };
const gxDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
const gxRange = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; };
const GXSUP = ['', '', '²', '³'];
const gxX = p => (p ? 'x' + GXSUP[p] : '');
// pecahan (HTML) untuk teks soalan & pilihan jawapan
const gxFr = (n, d) => fr(n, d); // gaya dikongsi .fr (teras/asas.js) – mathPlain() faham untuk game/RPH
// pecahan bertingkat dalam rajah SVG (warna melalui pemboleh ubah CSS seperti gxT)
const gxSFr = (x, y, a, b, c = 'tx', sz = 18) => svgFr(x, y, a, b, '#000', sz).replace(/fill="#000"/g, `style="fill:var(--${c})"`).replace(/stroke="#000"/g, `style="stroke:var(--${c})"`);

/* Fungsi F = { T:[[pekali, kuasa] …] } (polinomial) atau { rec:a } (salingan y = a/x) */
function gxE(F, html = true) {
  if (F.rec != null) return html ? (F.rec < 0 ? '−' : '') + gxFr(gxN(Math.abs(F.rec)), 'x') : `${gxN(F.rec)}/x`;
  let s = '';
  F.T.filter(t => t[0] !== 0).forEach(([c, p], i) => {
    const ac = Math.abs(c), body = (ac === 1 && p > 0 ? '' : gxN(ac)) + gxX(p);
    s += i === 0 ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body;
  });
  return s || '0';
}
const gxV = (F, k) => (F.rec != null ? F.rec / k : F.T.reduce((s, [c, p]) => s + c * Math.pow(k, p), 0));
const gxMaxP = F => (F.rec != null ? -1 : Math.max(...F.T.filter(t => t[0] !== 0).map(t => t[1])));
const gxJenis = F => ({ '-1': 'sal', 0: 'lin', 1: 'lin', 2: 'kuad', 3: 'kub' })[gxMaxP(F)];
// langkah penggantian: [ 'lhs = 3(−2) + 1', '= −6 + 1', '= −5' ]
function gxSub(F, k, lhs) {
  const v = gxV(F, k);
  if (F.rec != null) return [`${lhs} = ${(F.rec < 0 ? '−' : '') + gxFr(gxN(Math.abs(F.rec)), gxPar(k))}`, `= ${gxN(v)}`];
  const ts = F.T.filter(t => t[0] !== 0);
  let s1 = '', s2 = '';
  ts.forEach(([c, p], i) => {
    const ac = Math.abs(c); let body;
    if (p === 0) body = gxN(ac);
    else if (ac === 1) body = (k < 0 || (c < 0 && (p > 1 || k === 0)) ? `(${gxN(k)})` : gxN(k)) + GXSUP[p];
    else body = `${gxN(ac)}(${gxN(k)})${GXSUP[p]}`;
    s1 += i === 0 ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body;
    const tv = c * Math.pow(k, p);
    s2 += i === 0 ? gxN(tv) : (tv < 0 ? ' − ' : ' + ') + gxN(Math.abs(tv));
  });
  const out = [`${lhs} = ${s1}`];
  if (s2 !== s1 && s2 !== gxN(v)) out.push(`= ${s2}`);
  if (gxN(v) !== s1) out.push(`= ${gxN(v)}`);
  return out;
}
const GXJN = { lin: 'Linear function', kuad: 'Quadratic function', kub: 'Cubic function', sal: 'Reciprocal function' };
const GXJW = {
  lin: 'The highest power of x is 1, so this function is a <b>linear function</b>.',
  kuad: 'The highest power of x is 2, so this function is a <b>quadratic function</b>.',
  kub: 'The highest power of x is 3, so this function is a <b>cubic function</b>.',
  sal: 'x is in the denominator (y = ' + fr('a', 'x') + '), so this function is a <b>reciprocal function</b>.'
};
const gxBentuk = F => {
  const j = gxJenis(F), a = F.rec != null ? F.rec : F.T.filter(t => t[1] === gxMaxP(F))[0][0];
  if (j === 'lin') return 'A straight line';
  if (j === 'kuad') return a > 0 ? 'A ∪-shaped curve (parabola opening upwards)' : 'A ∩-shaped curve (parabola opening downwards)';
  if (j === 'kub') return a > 0 ? 'An S-shaped curve rising from left to right' : 'An S-shaped curve falling from left to right';
  return a > 0 ? 'Two separate curves in quadrants I and III, not touching the axes' : 'Two separate curves in quadrants II and IV, not touching the axes';
};
const GXBW = {
  lin: 'The graph of a linear function is a <b>straight line</b>.',
  kuad: 'The graph of a quadratic function is a <b>∪</b>- or <b>∩</b>-shaped curve (parabola).',
  kub: 'The graph of a cubic function is an <b>S</b>-shaped curve.',
  sal: 'The graph of a reciprocal function consists of <b>two separate curves</b> that do not touch the x-axis and the y-axis.'
};

/* =================== rajah (SVG, warna tema) =================== */
const gxSvg = (inner, label, vb) => `<svg viewBox="${vb}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${inner}</svg>`;
const gxT = (x, y, t, c = 'tx', sz = 18, w = 700, anc = 'middle') => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" font-family="Space Grotesk, sans-serif" text-anchor="${anc}" dominant-baseline="central">${t}</text>`;
const gxHead = (a, b, c, w = 2.5) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, f = p => +p.toFixed(1);
  return `<polygon points="${f(b[0])},${f(b[1])} ${f(b[0] - 11 * ux - 5 * uy)},${f(b[1] - 11 * uy + 5 * ux)} ${f(b[0] - 11 * ux + 5 * uy)},${f(b[1] - 11 * uy - 5 * ux)}" style="fill:var(--${c})"/>` + `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0] - 8 * ux)}" y2="${f(b[1] - 8 * uy)}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"/>`;
};

/* ---------- gambar rajah anak panah ---------- */
const gxCol = n => { const g = n > 1 ? Math.min(44, 156 / (n - 1)) : 0; return i => +(146 + (i - (n - 1) / 2) * g).toFixed(1); };
function gxArrowFig(P, Q, pairs, o = {}) {
  const yP = gxCol(P.length), yQ = gxCol(Q.length), ry = n => Math.max(58, (n > 1 ? Math.min(44, 156 / (n - 1)) * (n - 1) : 0) / 2 + 34);
  let s = `<ellipse cx="70" cy="146" rx="40" ry="${ry(P.length)}" style="fill:var(--tr);fill-opacity:.1;stroke:var(--tr)" stroke-width="2.5"/>`;
  s += `<ellipse cx="250" cy="146" rx="40" ry="${ry(Q.length)}" style="fill:var(--pa);fill-opacity:.1;stroke:var(--pa)" stroke-width="2.5"/>`;
  pairs.forEach(([i, j]) => { s += gxHead([96, yP(i)], [224, yQ(j)], 'gr'); });
  P.forEach((v, i) => { s += gxT(70, yP(i), typeof v === 'number' ? gxN(v) : v, 'tx', 19); });
  Q.forEach((v, i) => { s += gxT(250, yQ(i), typeof v === 'number' ? gxN(v) : v, 'tx', 19); });
  s += gxT(70, 14, o.A || 'Set A', 'tr', 15) + gxT(250, 14, o.B || 'Set B', 'pa', 15);
  if (o.rule) s += gxT(160, 14, o.rule, 'gr', 15);
  return gxSvg(s, o.label || 'Arrow diagram', '0 0 320 266');
}

/* ---------- jadual nilai ---------- */
function gxTabFig(xs, ys, o = {}) {
  const n = xs.length, cw = n > 7 ? 46 : 54, hw = 44, h = 42, W = hw + cw * n + 4, y2 = 2 + h;
  let s = `<rect x="2" y="2" width="${hw}" height="${h}" style="fill:var(--surf2);stroke:var(--bd)" stroke-width="2"/><rect x="2" y="${y2}" width="${hw}" height="${h}" style="fill:var(--surf2);stroke:var(--bd)" stroke-width="2"/>`;
  s += gxT(2 + hw / 2, 2 + h / 2, 'x', 'mu', 19, 800) + gxT(2 + hw / 2, y2 + h / 2, o.y || 'y', 'mu', 19, 800);
  xs.forEach((x, i) => {
    const cx = 2 + hw + i * cw, hi = typeof ys[i] === 'string';
    s += `<rect x="${cx}" y="2" width="${cw}" height="${h}" style="fill:var(--surf);stroke:var(--bd)" stroke-width="2"/>`;
    s += `<rect x="${cx}" y="${y2}" width="${cw}" height="${h}" style="fill:${hi ? 'var(--pa);fill-opacity:.16' : 'var(--surf)'};stroke:var(--bd)" stroke-width="2"/>`;
    s += gxT(cx + cw / 2, 2 + h / 2, gxN(x), 'tr', 17);
    s += gxT(cx + cw / 2, y2 + h / 2, hi ? ys[i] : gxN(ys[i]), hi ? 'pa' : 'tx', hi ? 19 : 17, hi ? 800 : 700);
  });
  return gxSvg(s, o.label || 'Table of values', `0 0 ${W + 2} ${2 * h + 6}`);
}

/* ---------- mesin fungsi ---------- */
function gxMachFig(inp, steps, out = '?') {
  const bw = steps.length > 1 ? 104 : 150, gap = 34, x0 = 76, W = x0 + steps.length * (bw + gap) + 50;
  let s = '', x = x0;
  s += `<circle cx="38" cy="70" r="28" style="fill:var(--tr)"/>` + gxT(38, 70, inp, 'bg', 20, 800) + gxT(38, 122, 'input', 'mu', 14, 600);
  steps.forEach((st, i) => {
    s += gxHead([i ? x - gap + 2 : 68, 70], [x - 2, 70], 'mu', 3);
    s += `<rect x="${x}" y="30" width="${bw}" height="80" rx="14" style="fill:var(--pu);fill-opacity:.14;stroke:var(--pu)" stroke-width="3"/>`;
    if (steps.length === 1) s += gxT(x + bw / 2, 50, 'f(x)', 'mu', 14, 600);
    const fm = /^(−?)(\d+)\/x$/.exec(st); // salingan a/x → pecahan bertingkat
    if (fm) { const cy = steps.length === 1 ? 84 : 72; s += (fm[1] ? gxT(x + bw / 2 - 22, cy, '−', 'pu', 20, 800) : '') + gxSFr(x + bw / 2 + (fm[1] ? 6 : 0), cy, fm[2], 'x', 'pu', 17); }
    else s += gxT(x + bw / 2, steps.length === 1 ? 80 : 70, st, 'pu', st.length > 9 ? 17 : 21, 800);
    x += bw + gap;
  });
  const ox = x - gap + 36;
  s += gxHead([x - gap + 2, 70], [ox - 30, 70], 'mu', 3);
  s += `<circle cx="${ox}" cy="70" r="28" style="fill:var(--pa)"/>` + gxT(ox, 70, out, 'bg', 20, 800) + gxT(ox, 122, 'output', 'mu', 14, 600);
  return gxSvg(s, 'Function machine', `0 0 ${ox + 34} 140`);
}

/* ---------- kad ungkapan (untuk games tanpa rajah) ---------- */
function gxCardFig(F, lhs = 'y') {
  let s = `<rect x="4" y="4" width="312" height="112" rx="18" style="fill:var(--pu);fill-opacity:.1;stroke:var(--pu)" stroke-width="2.5"/>`;
  if (F.rec != null) {
    s += gxT(118, 60, `${lhs} = ${F.rec < 0 ? '−' : ''}`, 'tx', 34, 800, 'end');
    s += gxT(152, 36, gxN(Math.abs(F.rec)), 'tx', 30, 800) + `<line x1="128" y1="60" x2="176" y2="60" style="stroke:var(--tx)" stroke-width="3"/>` + gxT(152, 84, 'x', 'tx', 30, 800);
  } else s += gxT(160, 60, `${lhs} = ${gxE(F, false)}`, 'tx', 32, 800);
  return gxSvg(s, 'Function equation', '0 0 320 120');
}

// kad teks (cth. set pasangan bertertib), dipecah kepada beberapa baris
function gxTextFig(t) {
  const parts = t.replace(/^\{|\}$/g, '').split(/,\s(?=\()/), lines = [];
  for (let i = 0; i < parts.length; i += 3) lines.push(parts.slice(i, i + 3).join(', ') + (i + 3 < parts.length ? ',' : ''));
  lines[0] = '{' + lines[0]; lines[lines.length - 1] += '}';
  const H = 40 + lines.length * 34;
  let s = `<rect x="4" y="4" width="352" height="${H - 8}" rx="18" style="fill:var(--pu);fill-opacity:.1;stroke:var(--pu)" stroke-width="2.5"/>`;
  lines.forEach((l, i) => { s += gxT(180, 37 + i * 34, l, 'tx', 22, 800); });
  return gxSvg(s, 'Set of ordered pairs', `0 0 360 ${H}`);
}

/* ---------- graf pada satah Cartes ---------- */
// o: { F, x0, x1, y0, y1, xs, ys (langkah label), pts:[{x,y,c,l}], guide:[{x,y}], only (unsur sahaja, untuk reveal), eq }
function gxGraphFig(o) {
  const { x0, x1, y0, y1 } = o, L = 42, T = 18, W = 300, H = o.H || 250;
  const sx = x => +(L + (x - x0) / (x1 - x0) * W).toFixed(1), sy = y => +(T + (y1 - y) / (y1 - y0) * H).toFixed(1);
  const xs = o.xs || 1, ys = o.ys || 1, ax = x0 <= 0 && 0 <= x1 ? 0 : x0, ay = y0 <= 0 && 0 <= y1 ? 0 : y0;
  let s = '', e = '';
  if (!o.only) {
    const gxs = x1 - x0 > 16 ? xs : 1, gys = y1 - y0 > 24 ? ys : 1;
    for (let x = Math.ceil(x0 / gxs) * gxs; x <= x1; x += gxs) s += `<line x1="${sx(x)}" y1="${T}" x2="${sx(x)}" y2="${T + H}" style="stroke:var(--grid)" stroke-width="1.3"/>`;
    for (let y = Math.ceil(y0 / gys) * gys; y <= y1; y += gys) s += `<line x1="${L}" y1="${sy(y)}" x2="${L + W}" y2="${sy(y)}" style="stroke:var(--grid)" stroke-width="1.3"/>`;
    s += `<line x1="${L}" y1="${sy(ay)}" x2="${L + W + 8}" y2="${sy(ay)}" style="stroke:var(--mu)" stroke-width="2.4"/><line x1="${sx(ax)}" y1="${T + H}" x2="${sx(ax)}" y2="${T - 8}" style="stroke:var(--mu)" stroke-width="2.4"/>`;
    for (let x = Math.ceil(x0 / xs) * xs; x <= x1; x += xs) if (x !== ax) s += gxT(sx(x), sy(ay) + 14, gxN(x), 'mu', 12, 600);
    for (let y = Math.ceil(y0 / ys) * ys; y <= y1; y += ys) if (y !== ay) s += gxT(sx(ax) - 6, sy(y), gxN(y), 'mu', 12, 600, 'end');
    if (ax === 0 && ay === 0) s += gxT(sx(0) - 6, sy(0) + 13, '0', 'mu', 12, 600, 'end');
    s += gxT(L + W + 14, sy(ay), 'x', 'mu', 15, 800) + gxT(sx(ax), T - 14, 'y', 'mu', 15, 800);
    if (o.F) {
      const f = k => gxV(o.F, k), segs = o.F.rec != null ? [[x0, -1e-3], [1e-3, x1]] : [[x0, x1]];
      for (const [a, b] of segs) {
        let d = '', prev = null;
        const N = 240, inR = y => y >= y0 && y <= y1, bnd = (p, q) => { const yb = (inR(p.y) ? q.y : p.y) > y1 ? y1 : y0; return [p.x + (yb - p.y) * (q.x - p.x) / (q.y - p.y), yb]; };
        for (let i = 0; i <= N; i++) {
          const x = a + (b - a) * i / N, y = f(x), cur = { x, y };
          if (inR(y)) {
            if (!prev || !inR(prev.y)) { const st = prev ? bnd(prev, cur) : [x, y]; d += `M${sx(st[0])} ${sy(st[1])}`; }
            d += `L${sx(x)} ${sy(y)}`;
          } else if (prev && inR(prev.y)) { const en = bnd(prev, cur); d += `L${sx(en[0])} ${sy(en[1])}`; }
          prev = cur;
        }
        s += `<path d="${d}" style="fill:none;stroke:var(--${o.c || 'pu'})" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
      }
    }
    if (o.eq) s += `<rect x="${L + W - 132}" y="${T + H - 30}" width="128" height="26" rx="6" style="fill:var(--surf);fill-opacity:.85"/>` + gxT(L + W - 8, T + H - 17, o.eq, o.c || 'pu', 15, 800, 'end');
  }
  for (const g of o.guide || []) e += `<polyline points="${sx(g.x)},${sy(ay)} ${sx(g.x)},${sy(g.y)} ${sx(ax)},${sy(g.y)}" style="fill:none;stroke:var(--am)" stroke-width="2.5" stroke-dasharray="7 5"/>`;
  for (const p of o.pts || []) e += `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="5.5" style="fill:var(--${p.c || 'am'})"/>` + (p.l ? gxT(sx(p.x) + 9, sy(p.y) - 12, p.l, p.c || 'am', 14, 800, 'start') : '');
  if (o.only) return e;
  return gxSvg(s + e, o.label || 'Graph of function', `0 0 ${L + W + 24} ${T + H + 26}`);
}

/* =================== data bersama =================== */
const GXTN = { ss: 'one-to-one', sb: 'one-to-many', bs: 'many-to-one', bb: 'many-to-many' };
const GXTD = { ss: 'every object has one image and every image has one object', sb: 'there is an object that has more than one image', bs: 'there is an image that has more than one object, but every object has only one image', bb: 'there is an object with several images and an image with several objects' };
const GXSH = { lin: 'a straight line', kuad: 'a ∪- or ∩-shaped curve', kub: 'an S-shaped curve', sal: 'two separate curves' };
const GXKW = { lin: 'the highest power of x is 1', kuad: 'the highest power of x is 2', kub: 'the highest power of x is 3', sal: 'x is in the denominator' };
const GXSET = [['A', 'B'], ['P', 'Q'], ['X', 'Y'], ['M', 'N']];
// hubungan rawak jenis t: ss, sb, bs, bb, atau 'tiada' (ada objek tanpa imej)
function gxRel(r, t) {
  const n = t === 'sb' || t === 'bb' ? 3 : r.i(3, 4), P = gxShuf(r, gxRange(1, 9)).slice(0, n).sort((a, b) => a - b), pairs = [];
  let m;
  if (t === 'ss') { m = n + r.i(0, 1); const pm = gxShuf(r, gxRange(0, m - 1)); for (let i = 0; i < n; i++) pairs.push([i, pm[i]]); }
  if (t === 'sb') { m = n + 1; const pm = gxShuf(r, gxRange(0, m - 1)), d = r.i(0, n - 1); let j = 0; for (let i = 0; i < n; i++) { pairs.push([i, pm[j++]]); if (i === d) pairs.push([i, pm[j++]]); } }
  if (t === 'bs') { m = n - 1 - (n === 4 ? r.i(0, 1) : 0); const im = gxShuf(r, gxRange(0, m - 1)); for (let i = 0; i < n; i++) pairs.push([i, i < m ? im[i] : r.i(0, m - 1)]); m += r.i(0, 1); }
  if (t === 'bb') { m = 3; const po = gxShuf(r, [0, 1, 2]), pi = gxShuf(r, [0, 1, 2]); [[0, 0], [0, 1], [1, 1], [2, 2]].forEach(([a, b]) => pairs.push([po[a], pi[b]])); if (r.f() < .5) pairs.push([po[2], pi[0]]); }
  if (t === 'tiada') { m = n; const pm = gxShuf(r, gxRange(0, m - 1)), u = r.i(0, n - 1); for (let i = 0; i < n; i++) if (i !== u) pairs.push([i, pm[i]]); }
  const Q = gxShuf(r, gxRange(2, 24)).slice(0, m).sort((a, b) => a - b);
  pairs.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return { P, Q, pairs };
}
// analisis hubungan: jenis + sebab
function gxInfo(rel) {
  const { P, Q, pairs } = rel, out = P.map(() => []), inn = Q.map(() => []);
  pairs.forEach(([i, j]) => { out[i].push(Q[j]); inn[j].push(P[i]); });
  const tiada = out.findIndex(o => !o.length), dua = out.findIndex(o => o.length > 1), ramai = inn.findIndex(o => o.length > 1);
  const t = tiada >= 0 ? 'tiada' : dua >= 0 && ramai >= 0 ? 'bb' : dua >= 0 ? 'sb' : ramai >= 0 ? 'bs' : 'ss';
  const fn = t === 'ss' || t === 'bs';
  const why = {
    ss: 'Every object has exactly one image and every image has exactly one object.',
    sb: dua >= 0 ? `The object ${gxN(P[dua])} has two images, that is ${gxDan(out[dua].map(gxN))}.` : '',
    bs: ramai >= 0 ? `The image ${gxN(Q[ramai])} has more than one object (${gxDan(inn[ramai].map(gxN))}), but every object has only one image.` : '',
    bb: dua >= 0 && ramai >= 0 ? `The object ${gxN(P[dua])} has two images and the image ${gxN(Q[ramai])} has two objects.` : '',
    tiada: tiada >= 0 ? `The object ${gxN(P[tiada])} has no image.` : ''
  }[t];
  const whyF = fn ? 'Every object has <b>exactly one</b> image, so this relation is a <b>function</b>.'
    : t === 'tiada' ? `The object ${gxN(P[tiada])} has no image, so this relation is <b>not a function</b>.`
      : `The object ${gxN(P[dua])} has two images, so this relation is <b>not a function</b>.`;
  return { t, fn, why, whyF };
}
const gxPairs = rel => `{${rel.pairs.map(([i, j]) => gxP(rel.P[i], rel.Q[j])).join(', ')}}`;
// peraturan fungsi (gambar rajah anak panah / tatatanda)
const GXRULE = {
  tambah: r => { const c = r.i(1, 9); return { F: { T: [[1, 1], [c, 0]] }, op: `${c} is added to each object to get its image.` }; },
  tolak: r => { const c = r.i(1, 6); return { F: { T: [[1, 1], [-c, 0]] }, op: `${c} is subtracted from each object to get its image.`, min: c + 1 }; },
  darab: r => { const c = r.i(2, 6); return { F: { T: [[c, 1]] }, op: `Each object is multiplied by ${c} to get its image.` }; },
  kuasa: () => ({ F: { T: [[1, 2]] }, op: 'Each object is squared to get its image.' })
};
function gxRuleRel(r, kind) {
  const R = GXRULE[kind](r), n = r.i(3, 4), lo = R.min || 1;
  const P = gxShuf(r, gxRange(lo, kind === 'kuasa' ? 6 : lo + 8)).slice(0, n).sort((a, b) => a - b);
  const img = P.map(x => gxV(R.F, x)), extra = r.f() < .5 ? [Math.max(...img) + r.i(1, 3)] : [];
  const Q = img.concat(extra).sort((a, b) => a - b);
  return Object.assign(R, { P, Q, img, pairs: P.map((x, i) => [i, Q.indexOf(img[i])]) });
}
const GXCTX = [
  ['The total payment, <i>B</i> (RM), depends on the number of cinema tickets, <i>t</i>, bought.', 'B', 't', 'number of tickets'],
  ['The distance travelled by a car, <i>d</i> km, depends on the time of the journey, <i>t</i> hours.', 'd', 't', 'time of the journey'],
  ['The area of a square, <i>L</i> cm², depends on the length of its side, <i>s</i> cm.', 'L', 's', 'length of side'],
  ['The volume of water in a tank, <i>V</i> litres, changes with the filling time, <i>m</i> minutes.', 'V', 'm', 'filling time'],
  ['The daily wage of a worker, <i>U</i> (RM), depends on the number of hours worked, <i>j</i>.', 'U', 'j', 'number of hours worked'],
  ['The temperature of a liquid, <i>T</i> °C, changes with the heating time, <i>m</i> minutes.', 'T', 'm', 'heating time'],
  ['The postage of a parcel, <i>K</i> (RM), depends on the mass of the parcel, <i>w</i> kg.', 'K', 'w', 'mass of the parcel'],
  ['The number of calories burned, <i>E</i>, depends on the running distance, <i>x</i> km.', 'E', 'x', 'running distance']
];

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 8.1 Fungsi ---------- */
  jenisHub: [
    ({ A, B }) => ({ q: `The diagram below shows the relation between set ${A} and set ${B}. State the type of the relation.` }),
    () => ({ q: 'Identify the type of relation shown by the arrow diagram below.' }),
    () => ({ q: 'Based on the arrow diagram below, is the relation one-to-one, one-to-many, many-to-one or many-to-many?' }),
    ({ claim, ans, why }) => { const N = vnama(); return Object.assign({ q: `${N} says the relation in the diagram below is a ${claim} relation. Is ${N} correct? If not, state the correct type.` }, salah(N, ans, why)); },
    ({ A, B }) => ({ q: `Complete: The relation from set ${A} to set ${B} in the diagram below is a ______ relation.` })
  ],
  fungsiYT: [
    () => ({ q: 'Is the relation shown in the arrow diagram below a function? Give a reason.' }),
    () => ({ q: 'Determine whether the relation below is a function or not a function.' }),
    ({ fn }) => { const N = vnama(); return { q: `${N} says the relation below is a function. Do you agree? Explain.`, ans: fn ? `Agree, this relation is a function` : `Disagree, this relation is not a function` }; },
    ({ A }) => ({ q: `Check each object in set ${A}. Is the relation in the diagram below a function?` })
  ],
  objImej: [
    ({ p }) => ({ q: `Based on the arrow diagram below, state the image of ${gxN(p)}.` }),
    ({ q, oq, work2 }) => ({ q: `In the diagram below, what is the object of ${gxN(q)}?`, ans: gxN(oq), work: work2 }),
    ({ p, ip, q, oq, work, work2 }) => ({ q: `State the image of ${gxN(p)} and the object of ${gxN(q)} in the relation below.`, ans: `Image of ${gxN(p)} = ${gxN(ip)}; object of ${gxN(q)} = ${gxN(oq)}`, work: work.concat(work2) }),
    ({ p }) => ({ q: `The diagram below shows the function f. Find the value of f(${gxN(p)}).` }),
    ({ q, oq, work2 }) => ({ q: `Complete: In the diagram below, ${gxN(q)} is the image of ___.`, ans: gxN(oq), work: work2 })
  ],
  cariFk: [
    ({ e, k }) => ({ q: `Given f(x) = ${e}. Find the value of f(${gxN(k)}).` }),
    ({ e, k }) => ({ q: `Given the function f : x → ${e}. Find the image of ${gxN(k)}.` }),
    ({ e, k }) => ({ q: `Calculate f(${gxN(k)}) if f(x) = ${e}.` }),
    ({ e, k, a, b, ans }) => { const N = vnama(); return Object.assign({ q: `Given f(x) = ${e}. ${N} found f(${gxN(k)}) = ${gxN(a * k)}. Is ${N} correct?` }, salah(N, `f(${gxN(k)}) = ${ans}`, `${N} only calculated ${gxN(a)} × ${gxPar(k)} and forgot to ${b > 0 ? 'add' : 'subtract'} ${Math.abs(b)}.`)); },
    ({ e, k }) => ({ q: `The function f is defined by f(x) = ${e}. What is the value of f(${gxN(k)})?` })
  ],
  mesin: [
    ({ k }) => ({ q: `The diagram below shows a function machine. What is the output if the input is ${gxN(k)}?` }),
    ({ k }) => ({ q: `The number ${gxN(k)} is put into the function machine below. Find its output.` }),
    ({ k, desc }) => ({ q: `The function machine below ${desc}. Find the output for the input ${gxN(k)}.` }),
    ({ k, ex, ans, work }) => ({ q: `Write the function of the machine below in the form f(x) = …, then find f(${gxN(k)}).`, ans: `f(x) = ${ex}; f(${gxN(k)}) = ${ans}`, work: [`The machine gives f(x) = ${ex}.`].concat(work) })
  ],
  tatatanda: [
    ({ ex }) => ({ q: 'Write the relation in the diagram below using the function notation f : x → … .', ans: `f : x → ${ex}` }),
    ({ ex }) => ({ q: 'Complete the function notation for the diagram below: f : x → ____', ans: `f : x → ${ex}` }),
    ({ ex }) => ({ q: 'Express the function in the arrow diagram below in the form f(x) = … .', ans: `f(x) = ${ex}` }),
    ({ ex }) => ({ q: 'Each object in the diagram below is mapped to its image by the same rule. Write the rule as f(x) = … .', ans: `f(x) = ${ex}` })
  ],
  cariObj: [
    ({ e, v }) => ({ q: `Given f(x) = ${e}. Find the value of x if f(x) = ${gxN(v)}.` }),
    ({ e, v }) => ({ q: `Given the function f : x → ${e}. Find the object that has the image ${gxN(v)}.` }),
    ({ e, v, k }) => ({ q: `If f(x) = ${e} and f(k) = ${gxN(v)}, find the value of k.`, ans: `k = ${gxN(k)}` }),
    ({ e, v }) => ({ q: `The function machine f(x) = ${e} produces the output ${gxN(v)}. What is its input?` })
  ],
  fNonLin: [
    ({ e, k }) => ({ q: `Given f(x) = ${e}. Find the value of f(${gxN(k)}).` }),
    ({ e, k }) => ({ q: `Find the image of ${gxN(k)} under the function f : x → ${e}.` }),
    ({ e, k }) => ({ q: `Calculate the value of f(${gxN(k)}) for the function f(x) = ${e}.` }),
    ({ e, k }) => ({ q: `Complete: If f(x) = ${e}, then f(${gxN(k)}) = ___.` })
  ],
  pasTertib: [
    ({ S }) => ({ q: `A relation is represented by the set of ordered pairs ${S}. State the type of the relation.` }),
    ({ S, fnAns, whyF }) => ({ q: `Given the set of ordered pairs ${S}. Is this relation a function? Give a reason.`, ans: fnAns, work: [whyF] }),
    ({ S, ans, fnAns, work, whyF }) => ({ q: `The ordered pairs ${S} represent a relation. State the type of the relation and whether the relation is a function.`, ans: `${ans}; ${fnAns.toLowerCase()}`, work: work.concat([whyF]) }),
    ({ S }) => ({ q: `Represent the relation ${S} with an arrow diagram, then state the type of the relation.` })
  ],
  bersandar: [
    ({ ctx, dep, ind }) => ({ q: `${ctx} State the dependent variable and the independent variable.`, ans: `Dependent: ${dep}; independent: ${ind}` }),
    ({ ctx, ind }) => ({ q: `${ctx} Which is the independent variable?`, ans: ind }),
    ({ ctx, dep }) => ({ q: `${ctx} Identify the dependent variable.`, ans: dep }),
    ({ ctx, dep, ind }) => { const N = vnama(); return Object.assign({ q: `${ctx} ${N} says ${dep} is the independent variable. Is ${N} correct?` }, salah(N, `${dep} is the dependent variable; ${ind} is the independent variable`, `${N} mixed up the dependent variable and the independent variable.`)); }
  ],
  objKuasa: [
    ({ e, v }) => ({ q: `Given f(x) = ${e}. Find the values of x if f(x) = ${gxN(v)}.` }),
    ({ e, v }) => ({ q: `The function f is defined by f : x → ${e}. Find the objects that have the image ${gxN(v)}.` }),
    ({ e, v, s, ans }) => { const N = vnama(); return Object.assign({ q: `Given f(x) = ${e}. ${N} says the only object of the image ${gxN(v)} is ${s}. Is ${N} correct?` }, salah(N, ans, `(−${s})² = ${s * s} as well, so −${s} is also an object of ${gxN(v)}.`)); }
  ],
  k81: [
    ({ a, b, m, n, fm, fn }) => ({
      q: `Given f(x) = ax + b where a and b are constants. If f(${m}) = ${gxN(fm)} and f(${n}) = ${gxN(fn)}, find the value of a and the value of b.`, ans: `a = ${gxN(a)}, b = ${gxN(b)}`,
      work: [`f(${m}) = ${m === 1 ? '' : m}a + b = ${gxN(fm)} … (1)`, `f(${n}) = ${n}a + b = ${gxN(fn)} … (2)`, `(2) − (1): ${n - m === 1 ? '' : n - m}a = ${gxN(fn - fm)}, so a = ${gxN(a)}`, `From (1): b = ${gxN(fm)} − ${gxPar(m * a)} = ${gxN(b)}`]
    }),
    ({ a, b, m, fm }) => ({
      q: `Given f(x) = px ${b < 0 ? '−' : '+'} ${Math.abs(b)} where p is a constant. If f(${m}) = ${gxN(fm)}, find the value of p. Hence, find f(−2).`, ans: `p = ${gxN(a)}; f(−2) = ${gxN(-2 * a + b)}`,
      work: [`${m === 1 ? '' : m}p ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${gxN(fm)}`, `${m === 1 ? '' : m}p = ${gxN(fm - b)}, so p = ${gxN(a)}`].concat(gxSub({ T: [[a, 1], [b, 0]] }, -2, 'f(−2)'))
    }),
    ({ a, x0 }) => {
      const bf = -x0 * (a - 1), F = { T: [[a, 1], [bf, 0]] };
      return { q: `For the function f(x) = ${gxE(F)}, find the object whose image is the same as the object itself, that is f(x) = x.`, ans: `x = ${gxN(x0)}`, work: [`${gxE(F)} = x`, `${a}x − x = ${gxN(-bf)}`, `${a - 1 === 1 ? '' : a - 1}x = ${gxN(-bf)}, so x = ${gxN(x0)}`] };
    },
    ({ rate, base, dist }) => { const N = vnama(), fare = rate * dist + base; return { q: `The taxi fare, T (RM), for a journey of x km is given by the function T(x) = ${rate}x + ${base}. ${N} paid RM${fare}. What is the distance of ${N}'s journey?`, ans: `${dist} km`, work: [`${rate}x + ${base} = ${fare}`, `${rate}x = ${fare - base}`, `x = ${fare - base} ÷ ${rate} = ${dist}`] }; },
    ({ h, mm }) => { const vv = mm * mm + h * mm; return { q: `Given f(x) = x² + hx where h is a constant. If f(${mm}) = ${gxN(vv)}, find the value of h.`, ans: `h = ${gxN(h)}`, work: [`${mm}² + ${mm === 1 ? '' : mm}h = ${gxN(vv)}`, `${mm === 1 ? '' : mm}h = ${gxN(vv)} − ${mm * mm} = ${gxN(vv - mm * mm)}`].concat(mm === 1 ? [] : [`h = ${gxN(vv - mm * mm)} ÷ ${mm} = ${gxN(h)}`]) }; }
  ],

  /* ---------- 8.2 Graf Fungsi ---------- */
  jadual: [
    ({ e }) => ({ q: `Complete the table of values below for the function y = ${e}. Find the values of p and q.` }),
    ({ e }) => ({ q: `The table below is a table of values for y = ${e}. Calculate the value of p and the value of q.` }),
    ({ e }) => ({ q: `Find the values of p and q in the table of values for the equation y = ${e} below.` }),
    ({ e }) => ({ q: `The table below is prepared to draw the graph of y = ${e}. Determine the value of p and the value of q.` }),
    ({ e }) => ({ q: `Given y = ${e}. Calculate the values of y marked p and q in the table below.` }),
    ({ e }) => ({ q: `The values of p and q in the table below satisfy the equation y = ${e}. Find p and q.` })
  ],
  jenisGraf: [
    () => ({ q: 'The diagram below shows the graph of a function. State the type of the function.' }),
    ({ shape }) => ({ q: 'Describe the shape of the graph below.', ans: shape }),
    ({ ans, shape }) => ({ q: 'Identify the type of function for the graph below. State also the shape of the graph.', ans: `${ans}; ${shape.toLowerCase()}` }),
    ({ list, eq, work }) => ({ q: `Among the equations ${list}, which one may represent the graph below?`, ans: `y = ${eq}`, work }),
    ({ claim, ans, why }) => { const N = vnama(); return Object.assign({ q: `${N} says the graph below is the graph of a ${claim.toLowerCase()}. Is ${N} correct?` }, salah(N, ans, why)); }
  ],
  jenisPers: [
    ({ e }) => ({ q: `State the type of function for y = ${e}.` }),
    ({ e }) => ({ q: `Is y = ${e} a linear, quadratic, cubic or reciprocal function?` }),
    ({ e, shape, sw }) => ({ q: `What is the shape of the graph of y = ${e}?`, ans: shape, work: [sw] }),
    ({ e, claim, ans, why }) => { const N = vnama(); return Object.assign({ q: `${N} says y = ${e} is a ${claim.toLowerCase()}. Is ${N} correct?` }, salah(N, ans, why)); },
    ({ e }) => ({ q: `Identify the type of the function y = ${e}. Give a reason.` })
  ],
  skala: [
    ({ ax, cm, k, v, Lv }) => ({ q: `On the ${ax}-axis, a scale of ${cm} cm represents ${k} units. What is the distance (in cm) from 0 to the mark ${ax} = ${gxN(v)}?`, ans: `${gxN(Lv)} cm`, work: [`${k} units → ${cm} cm`, `${gxN(Math.abs(v))} units → ${gxN(Math.abs(v))} ÷ ${k} × ${cm} = ${gxN(Lv)} cm`] }),
    ({ ax, cm, k, v, Lv }) => ({ q: `A graph is drawn with a scale of ${cm} cm to ${k} units on the ${ax}-axis. A mark is made ${gxN(Lv)} cm from 0 in the positive direction. What is the value of ${ax} at the mark?`, ans: `${ax} = ${gxN(Math.abs(v))}`, work: [`${cm} cm → ${k} units`, `${gxN(Lv)} cm → ${gxN(Lv)} ÷ ${cm} × ${k} = ${gxN(Math.abs(v))} units`] }),
    ({ ax, cm, k, lo, hi }) => { const N = vnama(), Lt = (hi - lo) / k * cm; return { q: `${N} draws the ${ax}-axis with a scale of ${cm} cm to ${k} units for the values of ${ax} from ${gxN(lo)} to ${gxN(hi)}. What is the length of the axis in cm?`, ans: `${gxN(Lt)} cm`, work: [`Range of values = ${gxN(hi)} − ${gxPar(lo)} = ${gxN(hi - lo)} units`, `Length = ${gxN(hi - lo)} ÷ ${k} × ${cm} = ${gxN(Lt)} cm`] }; },
    ({ cm, k, v, Lv }) => ({ q: `Complete: If ${cm} cm represents ${k} units, then ${gxN(Math.abs(v))} units are represented by ___ cm.`, ans: `${gxN(Lv)} cm`, work: [`${gxN(Math.abs(v))} ÷ ${k} × ${cm} = ${gxN(Lv)} cm`] })
  ],
  titikPada: [
    ({ pt, e }) => ({ q: `Determine whether the point ${pt} lies on the graph y = ${e}.` }),
    ({ pt, e }) => ({ q: `Is the point ${pt} on the graph of the function y = ${e}? Show your working.` }),
    ({ pt, e, on }) => { const N = vnama(); return { q: `${N} says the point ${pt} lies on the graph y = ${e}. Is ${N} correct?`, ans: on ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; },
    ({ pt, e }) => ({ q: `Check whether the graph y = ${e} passes through the point ${pt}.` })
  ],
  bacaY: [
    ({ k, eqT }) => ({ q: `The diagram below shows the graph y = ${eqT}. From the graph, find the value of y when x = ${gxN(k)}.` }),
    ({ k }) => ({ q: `Based on the graph below, what is the value of y when x = ${gxN(k)}?` }),
    ({ k }) => ({ q: `Use the graph below to find the value of y that corresponds to x = ${gxN(k)}.` }),
    ({ k }) => ({ q: `The point (${gxN(k)}, h) lies on the graph below. Read the value of h from the graph.` })
  ],
  bacaX: [
    ({ v, eqT }) => ({ q: `The diagram below shows the graph y = ${eqT}. From the graph, find the values of x when y = ${gxN(v)}.` }),
    ({ v }) => ({ q: `Based on the graph below, find the values of x that give y = ${gxN(v)}.` }),
    ({ v, s, ans }) => { const N = vnama(); return Object.assign({ q: `From the graph below, ${N} says x = ${s} only when y = ${gxN(v)}. Is ${N} correct?` }, salah(N, ans, `${N} overlooked the second intersection point on the left of the y-axis.`)); }
  ],
  titikK: [
    ({ h, eL }) => ({ q: `The point (${gxN(h)}, k) lies on the graph y = ${eL}. Find the value of k.`, ans: `k = ${gxN(gxV(eL.F, h))}`, work: gxSub(eL.F, h, 'k') }),
    ({ v, eL, h }) => { const [a, b] = [eL.F.T[0][0], eL.F.T[1][0]]; return { q: `The point (k, ${gxN(v)}) lies on the graph y = ${eL}. Find the value of k.`, ans: `k = ${gxN(h)}`, work: [`${gxE({ T: [[a, 1], [b, 0]] }).replace('x', 'k')} = ${gxN(v)}`, `${a === 1 ? '' : a === -1 ? '−' : gxN(a)}k = ${gxN(v - b)}`, `k = ${gxN(h)}`] }; },
    ({ m, eQ }) => ({ q: `The point (${gxN(m)}, k) lies on the graph y = ${eQ}. Find the value of k.`, ans: `k = ${gxN(gxV(eQ.F, m))}`, work: gxSub(eQ.F, m, 'k') }),
    ({ h, eL }) => ({ q: `The graph of the function y = ${eL} passes through the point P(${gxN(h)}, t). Calculate the value of t.`, ans: `t = ${gxN(gxV(eL.F, h))}`, work: gxSub(eL.F, h, 't') })
  ],
  lukis: [
    ({ e, ys, lo, hi }) => ({ q: `Complete the table of values for y = ${e} below. Then, using the scale of 2 cm to 1 unit on the x-axis and 2 cm to ${ys} units on the y-axis, draw the graph y = ${e} for ${gxN(lo)} ≤ x ≤ ${gxN(hi)}.` }),
    ({ e, ys }) => ({ q: `Copy and complete the table below for the function y = ${e}. Hence, draw the graph of the function on graph paper. Use the scale of 2 cm to 1 unit (x-axis) and 2 cm to ${ys} units (y-axis).` }),
    ({ e, ys }) => ({ q: `Construct a table of values for y = ${e} by completing the table below, then plot the points and draw a smooth graph. Scale: 2 cm to 1 unit (x-axis), 2 cm to ${ys} units (y-axis).` })
  ],
  k82: [
    ({ a2, c2, m, v2 }) => ({ q: `The graph y = ax² + c passes through the points (0, ${gxN(c2)}) and (${m}, ${gxN(v2)}). Find the value of a and the value of c.`, ans: `a = ${gxN(a2)}, c = ${gxN(c2)}`, work: [`At (0, ${gxN(c2)}): y = a(0)² + c, so c = ${gxN(c2)}`, `At (${m}, ${gxN(v2)}): a(${m})² ${c2 < 0 ? '−' : '+'} ${Math.abs(c2)} = ${gxN(v2)}`, `${m * m}a = ${gxN(v2 - c2)}, so a = ${gxN(a2)}`] }),
    ({ a, c, m, n }) => { const v = a * m + c, F = { T: [[a, 1], [c, 0]] }; return { q: `A straight line y = ax + c passes through the points (0, ${gxN(c)}) and (${m}, ${gxN(v)}). Find the equation of the line, hence find the value of y when x = ${gxN(n)}.`, ans: `y = ${gxE(F)}; y = ${gxN(gxV(F, n))}`, work: [`At (0, ${gxN(c)}): c = ${gxN(c)}`, `At (${m}, ${gxN(v)}): ${m}a ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${gxN(v)}, so a = ${gxN(a)}`, `Equation: y = ${gxE(F)}`].concat(gxSub(F, n, 'y')) }; },
    ({ m, c3, n }) => { const w = m * m + c3, F = { T: [[1, 2], [c3, 0]] }; return { q: `The graph y = x² + c passes through the point (${m}, ${gxN(w)}). Find the value of c, then find the value of y when x = −${n}.`, ans: `c = ${gxN(c3)}; y = ${gxN(gxV(F, -n))}`, work: [`${m}² + c = ${gxN(w)}, so c = ${gxN(w)} − ${m * m} = ${gxN(c3)}`].concat(gxSub(F, -n, 'y')) }; },
    ({ a3, s }) => { const F = { T: [[a3, 2], [-a3 * s * s, 0]] }; return { q: `The graph y = ${gxE(F)} cuts the x-axis at two points. Find the coordinates of both points.`, ans: `(−${s}, 0) and (${s}, 0)`, work: ['On the x-axis, y = 0.', `${gxE(F)} = 0`, `${a3 === 1 ? '' : a3}x² = ${a3 * s * s}, so x² = ${s * s}`, `x = −${s} or x = ${s}`] }; },
    ({ c4 }) => { const F = { T: [[1, 3], [c4, 0]] }; return { q: `For the graph y = x³ + c, when x = 2, y = ${gxN(8 + c4)}. Find the value of c and the value of y when x = −2.`, ans: `c = ${gxN(c4)}; y = ${gxN(-8 + c4)}`, work: [`2³ + c = ${gxN(8 + c4)}, so c = ${gxN(c4)}`].concat(gxSub(F, -2, 'y')) }; }
  ]
};

/* =================== pembina soalan (r = GXRG atau GXRW) =================== */
const GXB = {};
/* ---------- 8.1 ---------- */
GXB.jenisHub = (r, t) => {
  t = t || r.p(['ss', 'sb', 'bs', 'bb']);
  const rel = gxRel(r, t), inf = gxInfo(rel), [A, B] = r.p(GXSET), ans = vcap(GXTN[inf.t]) + ' relation';
  const ck = r.p(Object.keys(GXTN).filter(k => k !== inf.t)), claim = GXTN[ck];
  return GEN_LQ('jenisHub', { A, B, ans, claim, why: `A ${claim} relation means ${GXTD[ck]}; this diagram is not like that.`, work: [inf.why] }, { fig: gxArrowFig(rel.P, rel.Q, rel.pairs, { A: 'Set ' + A, B: 'Set ' + B }) });
};
GXB.fungsiYT = (r, t) => {
  t = t || r.p(['ss', 'bs', 'sb', 'bb', 'tiada']);
  const rel = gxRel(r, t), inf = gxInfo(rel), [A, B] = r.p(GXSET);
  return GEN_LQ('fungsiYT', { A, fn: inf.fn, ans: inf.fn ? 'Yes, this relation is a function' : 'Not a function', work: [inf.whyF] }, { fig: gxArrowFig(rel.P, rel.Q, rel.pairs, { A: 'Set ' + A, B: 'Set ' + B }) });
};
GXB.objImej = (r, kind) => {
  const R = gxRuleRel(r, kind || r.p(['tambah', 'tolak', 'darab'])), n = R.P.length, i = r.i(0, n - 1); let j; do j = r.i(0, n - 1); while (j === i && n > 1);
  const p = R.P[i], ip = R.img[i], q = R.img[j], oq = R.P[j];
  return GEN_LQ('objImej', { p, ip, q, oq, ans: gxN(ip), work: [`Follow the arrow from ${gxN(p)}: the image of ${gxN(p)} is ${gxN(ip)}.`], work2: [`The arrow pointing to ${gxN(q)} starts from ${gxN(oq)}, so its object is ${gxN(oq)}.`] }, { fig: gxArrowFig(R.P, R.Q, R.pairs, { A: 'Object', B: 'Image', rule: 'f' }) });
};
GXB.cariFk = r => {
  const a = r.p([2, 3, 4, 5, 6, -2, -3]), b = gxNz(r, -9, 9), k = gxNz(r, -5, 6), F = { T: [[a, 1], [b, 0]] }, e = gxE(F), v = gxV(F, k);
  return GEN_LQ('cariFk', { e, k, a, b, ans: gxN(v), work: gxSub(F, k, `f(${gxN(k)})`) }, { fig: gxMachFig(gxN(k), [gxE(F, false)]) });
};
GXB.mesin = r => {
  const a = r.i(2, 5), b = r.i(1, 9), t = r.i(0, 3), k = t === 3 ? b + r.i(1, 6) : r.i(1, 9);
  const M = [
    { st: [`× ${a}`, `+ ${b}`], desc: `multiplies the input by ${a}, then adds ${b}`, ex: `${a}x + ${b}`, v: a * k + b, w: [`${k} × ${a} = ${a * k}`, `${a * k} + ${b} = ${a * k + b}`] },
    { st: [`× ${a}`, `− ${b}`], desc: `multiplies the input by ${a}, then subtracts ${b}`, ex: `${a}x − ${b}`, v: a * k - b, w: [`${k} × ${a} = ${a * k}`, `${a * k} − ${b} = ${gxN(a * k - b)}`] },
    { st: [`+ ${b}`, `× ${a}`], desc: `adds ${b} to the input, then multiplies by ${a}`, ex: `${a}(x + ${b})`, v: (k + b) * a, w: [`${k} + ${b} = ${k + b}`, `${k + b} × ${a} = ${(k + b) * a}`] },
    { st: [`− ${b}`, `× ${a}`], desc: `subtracts ${b} from the input, then multiplies by ${a}`, ex: `${a}(x − ${b})`, v: (k - b) * a, w: [`${k} − ${b} = ${gxN(k - b)}`, `${gxN(k - b)} × ${a} = ${gxN((k - b) * a)}`] }
  ][t];
  return GEN_LQ('mesin', { k, desc: M.desc, ex: M.ex, ans: gxN(M.v), work: M.w }, { fig: gxMachFig(gxN(k), M.st) });
};
GXB.tatatanda = (r, kind) => {
  const R = gxRuleRel(r, kind || r.p(['tambah', 'tolak', 'darab', 'kuasa'])), ex = gxE(R.F);
  return GEN_LQ('tatatanda', { ex, work: [R.op, R.P.map((x, i) => `${gxN(x)} → ${gxN(R.img[i])}`).join(', '), `Hence f(x) = ${ex}.`] }, { fig: gxArrowFig(R.P, R.Q, R.pairs, { A: 'x', B: 'f(x)' }) });
};
GXB.cariObj = r => {
  const a = r.p([2, 3, 4, 5, -2, -3]), b = gxNz(r, -9, 9), k = gxNz(r, -6, 8), F = { T: [[a, 1], [b, 0]] }, e = gxE(F), v = gxV(F, k);
  return GEN_LQ('cariObj', { e, v, k, ans: `x = ${gxN(k)}`, work: [`f(x) = ${gxN(v)}`, `${e} = ${gxN(v)}`, `${gxN(a)}x = ${gxN(v)} ${b < 0 ? '+' : '−'} ${Math.abs(b)} = ${gxN(v - b)}`, `x = ${gxN(v - b)} ÷ ${gxPar(a)} = ${gxN(k)}`] }, { fig: gxMachFig('?', [gxE(F, false)], gxN(v)) });
};
GXB.fNonLin = r => {
  const t = r.i(0, 3); let F, k;
  if (t === 0) { F = { T: [[r.p([1, 2, 3, -1, -2]), 2], [gxNz(r, -9, 9), 0]] }; k = r.p([-4, -3, -2, -1, 2, 3]); }
  if (t === 1) { F = { T: [[r.p([1, 2, -1]), 3], [gxNz(r, -9, 9), 0]] }; k = r.p([-3, -2, -1, 2]); }
  if (t === 2) { F = { T: [[1, 2], [gxNz(r, -5, 5), 1]] }; k = r.p([-4, -3, -2, 2, 3, 4]); }
  if (t === 3) { const a = r.p([6, 12, 24, -12, -24]); F = { rec: a }; k = r.p([-6, -4, -3, -2, 2, 3, 4, 6].filter(x => Math.abs(a) % Math.abs(x) === 0)); }
  const e = gxE(F);
  return GEN_LQ('fNonLin', { e, k, ans: gxN(gxV(F, k)), work: gxSub(F, k, `f(${gxN(k)})`) }, { fig: gxMachFig(gxN(k), [gxE(F, false)]) });
};
GXB.pasTertib = (r, t) => {
  t = t || r.p(['ss', 'sb', 'bs', 'bb']);
  const rel = gxRel(r, t), inf = gxInfo(rel);
  return GEN_LQ('pasTertib', { S: gxPairs(rel), ans: vcap(GXTN[inf.t]) + ' relation', fnAns: inf.fn ? 'Function' : 'Not a function', whyF: inf.whyF, work: [inf.why] }, { figAns: gxArrowFig(rel.P, rel.Q, rel.pairs, { A: 'Object', B: 'Image' }) });
};
GXB.bersandar = (r, k) => {
  const [ctx, dep, ind] = k == null ? r.p(GXCTX) : GXCTX[k % GXCTX.length];
  return GEN_LQ('bersandar', { ctx, dep, ind, work: [`The value of ${dep} depends on the value of ${ind}.`, `Hence ${dep} is the <b>dependent</b> variable and ${ind} is the <b>independent</b> variable.`] });
};
GXB.objKuasa = r => {
  const c = r.i(-6, 6), s = r.i(2, 6), F = { T: [[1, 2], [c, 0]] }, e = gxE(F), v = s * s + c, ans = `x = −${s} or x = ${s}`;
  return GEN_LQ('objKuasa', { e, v, s, ans, work: [`${e} = ${gxN(v)}`, `x² = ${s * s}`, `x = −${s} or x = ${s}`] });
};
GXB.k81 = r => GEN_LQ('k81', (() => { const a = r.p([2, 3, 4, 5, -2, -3]), b = gxNz(r, -9, 9), m = r.i(1, 3), n = m + r.i(1, 3); return { a, b, m, n, fm: a * m + b, fn: a * n + b, x0: gxNz(r, -5, 5), rate: r.p([2, 3]), base: r.p([3, 4, 5]), dist: r.i(4, 15), h: gxNz(r, -5, 5), mm: r.i(1, 3) }; })());

/* ---------- 8.2 ---------- */
const GXJF = {
  lin: r => ({ T: [[r.p([1, 2, 3, -1, -2, -3]), 1], [r.i(-5, 5), 0]] }),
  kuad: r => ({ T: [[r.p([1, 2, -1, -2]), 2], [r.i(-5, 5), 0]] }),
  kub: r => ({ T: [[r.p([1, 2, -1]), 3], [r.i(-5, 5), 0]] }),
  sal: r => ({ rec: r.p([6, 12, 24, -6, -12, -24]) })
};
const GXXS = { lin: [[-2, 3], [-3, 2], [0, 5], [-1, 4]], kuad: [[-3, 3]], kub: [[-2, 2], [-3, 3]] };
function gxTabData(r, j, F) {
  F = F || GXJF[j](r);
  let xs;
  if (j === 'sal') xs = Math.abs(F.rec) % 4 === 0 ? [-4, -3, -2, -1, 1, 2, 3, 4] : [-3, -2, -1, 1, 2, 3, 4];
  else { const [lo, hi] = r.p(GXXS[j]); xs = gxRange(lo, hi); }
  const ys = xs.map(x => gxV(F, x));
  // dua sel kosong: elak x = 0 (terlalu mudah) kecuali linear, sekurang-kurangnya satu x negatif jika ada
  const cand = xs.map((x, i) => i).filter(i => j === 'lin' || xs[i] !== 0), neg = cand.filter(i => xs[i] < 0), oth = cand.filter(i => xs[i] >= 0);
  const i1 = neg.length && r.f() < .8 ? r.p(neg) : r.p(cand);
  let i2; do i2 = r.p(r.f() < .6 && oth.length ? oth : cand); while (i2 === i1);
  const [ip, iq] = [i1, i2].sort((a, b) => a - b);
  return { F, xs, ys, ip, iq, e: gxE(F) };
}
GXB.jadual = (r, j) => {
  j = j || r.p(['lin', 'kuad']);
  const D = gxTabData(r, j), { F, xs, ys, ip, iq, e } = D, yv = ys.map((y, i) => (i === ip ? 'p' : i === iq ? 'q' : y));
  const pre = j === 'sal' ? ['Remember: x ≠ 0 for a reciprocal function.'] : [];
  return GEN_LQ('jadual', { e, ans: `p = ${gxN(ys[ip])}, q = ${gxN(ys[iq])}`, work: pre.concat(gxSub(F, xs[ip], 'p'), gxSub(F, xs[iq], 'q')) }, { fig: gxTabFig(xs, yv, { label: 'Table of values with two unknown values of y' }), figAns: gxTabFig(xs, ys) });
};
// graf contoh bagi setiap jenis (julat paparan)
function gxShapeF(r, j) {
  if (j === 'lin') return { F: { T: [[r.p([1, 2, -1, -2]), 1], [r.i(-3, 3), 0]] }, x0: -4, x1: 4, y0: -6, y1: 6, ys: 2 };
  if (j === 'kuad') { const a = r.p([1, -1]), c = a > 0 ? r.i(-5, -1) : r.i(1, 5); return { F: { T: [[a, 2], [c, 0]] }, x0: -4, x1: 4, y0: -6, y1: 6, ys: 2 }; }
  if (j === 'kub') return { F: { T: [[r.p([1, -1]), 3], [r.i(-2, 2), 0]] }, x0: -3, x1: 3, y0: -8, y1: 8, ys: 2 };
  return { F: { rec: r.p([2, 3, 4, -2, -3, -4]) }, x0: -4, x1: 4, y0: -6, y1: 6, ys: 2 };
}
const GXJK = ['lin', 'kuad', 'kub', 'sal'];
GXB.jenisGraf = (r, j) => {
  j = j || r.p(GXJK);
  const G = gxShapeF(r, j), ans = GXJN[j], shape = gxBentuk(G.F), eq = gxE(G.F);
  const others = gxShuf(r, GXJK.filter(k => k !== j)).map(k => gxE(gxShapeF(r, k).F));
  const list = gxDan(gxShuf(r, [eq].concat(others)).map(s => `y = ${s}`));
  const ck = r.p(GXJK.filter(k => k !== j)), claim = GXJN[ck];
  return GEN_LQ('jenisGraf', { ans, shape, eq, list, claim, why: `The graph of a ${claim.toLowerCase()} is ${GXSH[ck]}, unlike this graph.`, work: [GXBW[j], `This graph is the graph of a ${ans.toLowerCase()}.`] }, { fig: gxGraphFig(Object.assign({ label: 'Graph of a function' }, G)) });
};
function gxPersF(r, j) {
  let F;
  if (j === 'lin') F = r.p([() => ({ T: [[gxNz(r, -5, 5), 1], [gxNz(r, -9, 9), 0]] }), () => ({ T: [[gxNz(r, 1, 9), 0], [-r.i(1, 5), 1]] }), () => ({ T: [[r.i(2, 7), 1]] })])();
  if (j === 'kuad') F = r.p([() => ({ T: [[gxNz(r, -3, 3), 2], [gxNz(r, -9, 9), 0]] }), () => ({ T: [[r.i(1, 9), 0], [-1, 2]] }), () => ({ T: [[1, 2], [gxNz(r, -5, 5), 1]] })])();
  if (j === 'kub') F = r.p([() => ({ T: [[gxNz(r, -3, 3), 3], [gxNz(r, -9, 9), 0]] }), () => ({ T: [[-1, 3]] }), () => ({ T: [[r.i(1, 9), 0], [-r.i(1, 2), 3]] })])();
  if (j === 'sal') F = { rec: r.p([2, 3, 4, 5, 6, 8, 10, 12, -2, -4, -6, -8]) };
  return F;
}
GXB.jenisPers = (r, j) => {
  j = j || r.p(GXJK);
  const F = gxPersF(r, j), ans = GXJN[j], ck = r.p(GXJK.filter(k => k !== j)), claim = GXJN[ck];
  return GEN_LQ('jenisPers', { e: gxE(F), ans, claim, why: `For a ${claim.toLowerCase()}, ${GXKW[ck]}; this does not match y = ${gxE(F)}.`, shape: gxBentuk(F), sw: GXBW[j], work: [GXJW[j]] });
};
GXB.skala = r => {
  const [cm, k] = r.p([[2, 1], [2, 2], [2, 5], [2, 10], [1, 2], [1, 5], [2, 4]]), ax = r.p(['x', 'y']), mlt = r.i(2, 8), v = mlt * k * (r.f() < .3 ? -1 : 1);
  return GEN_LQ('skala', { cm, k, ax, v, Lv: mlt * cm, lo: -k * r.i(1, 4), hi: k * r.i(3, 8) });
};
GXB.titikPada = r => {
  const F = r.f() < .5 ? GXJF.lin(r) : GXJF.kuad(r), p = gxNz(r, -3, 4), yv = gxV(F, p), on = r.f() < .5, q = on ? yv : yv + r.p([-2, -1, 1, 2, 3]);
  const sub = gxSub(F, p, 'y');
  return GEN_LQ('titikPada', { pt: gxP(p, q), e: gxE(F), on, ans: on ? 'Yes, the point lies on the graph' : 'No, the point does not lie on the graph', work: [`Substitute x = ${gxN(p)} into y = ${gxE(F)}:`].concat(sub, [on ? `y = ${gxN(q)}, which is the same as the y-coordinate of the point.` : `${gxN(yv)} ≠ ${gxN(q)}, so the point ${gxP(p, q)} does not lie on the graph.`]) });
};
GXB.bacaY = (r, j) => {
  j = j || r.p(['lin', 'kuad']);
  let F, x0, x1;
  if (j === 'lin') { const a = r.p([1, 2, 3, -1, -2]), b = r.i(-3, 4); F = { T: [[a, 1], [b, 0]] }; [x0, x1] = r.p([[-1, 5], [-2, 4], [0, 6]]); }
  else { const a = r.p([1, -1]), c = a > 0 ? r.i(-5, 0) : r.i(0, 5); F = { T: [[a, 2], [c, 0]] }; [x0, x1] = [-3, 3]; }
  const vals = gxRange(x0, x1).map(x => gxV(F, x)), y0 = Math.min(0, ...vals) - 1, y1 = Math.max(0, ...vals) + 1;
  const ks = gxRange(x0, x1).filter(x => x !== 0 && x !== x0 && x !== x1), k = r.p(ks), v = gxV(F, k);
  const box = { F, x0, x1, y0, y1, ys: y1 - y0 > 12 ? 2 : 1, label: 'Graph of a function on a Cartesian plane' };
  return GEN_LQ('bacaY', { k, eqT: gxE(F), ans: `y = ${gxN(v)}`, work: [`From x = ${gxN(k)} on the x-axis, draw a vertical line until it touches the graph.`, 'From that point, draw a horizontal line to the y-axis.', `Reading: y = ${gxN(v)}.`] }, { fig: gxGraphFig(box), figAns: gxGraphFig(Object.assign({}, box, { guide: [{ x: k, y: v }], pts: [{ x: k, y: v, l: gxP(k, v) }] })) });
};
GXB.bacaX = r => {
  const a = r.p([1, -1]), c = a > 0 ? r.i(-5, 0) : r.i(0, 5), F = { T: [[a, 2], [c, 0]] }, s = r.i(1, 3), v = gxV(F, s);
  const vals = gxRange(-3, 3).map(x => gxV(F, x)), y0 = Math.min(0, ...vals) - 1, y1 = Math.max(0, ...vals) + 1;
  const box = { F, x0: -3, x1: 3, y0, y1, ys: y1 - y0 > 12 ? 2 : 1, label: 'Graph of a quadratic function' }, ans = `x = −${s} or x = ${s}`;
  return GEN_LQ('bacaX', { v, s, eqT: gxE(F), ans, work: [`Draw the horizontal line y = ${gxN(v)}.`, `The line cuts the graph at two points: x = −${s} and x = ${s}.`] }, { fig: gxGraphFig(box), figAns: gxGraphFig(Object.assign({}, box, { guide: [{ x: -s, y: v }, { x: s, y: v }], pts: [{ x: -s, y: v }, { x: s, y: v }] })) });
};
GXB.titikK = r => {
  const a = r.p([2, 3, 4, -2, -3]), b = gxNz(r, -9, 9), FL = { T: [[a, 1], [b, 0]] }, h = gxNz(r, -5, 6);
  const FQ = { T: [[r.p([1, 2, -1, 3]), 2], [gxNz(r, -9, 9), 0]] }, m = r.p([-3, -2, -1, 2, 3]);
  const eL = { toString: () => gxE(FL), F: FL }, eQ = { toString: () => gxE(FQ), F: FQ };
  return GEN_LQ('titikK', { h, v: gxV(FL, h), eL, m, eQ });
};
GXB.lukis = (r, j) => {
  j = j || r.p(['lin', 'kuad', 'kuad', 'kub']);
  const F = j === 'lin' ? { T: [[r.p([2, 3, -2]), 1], [r.i(-4, 4), 0]] } : j === 'kuad' ? { T: [[r.p([1, 2, -1]), 2], [r.i(-4, 4), 0]] } : { T: [[1, 3], [r.i(-4, 4), 0]] };
  const xs = j === 'kub' ? gxRange(-3, 3) : j === 'kuad' ? gxRange(-3, 3) : gxRange(-2, 3), ys = xs.map(x => gxV(F, x));
  const miss = gxShuf(r, xs.map((x, i) => i).filter(i => xs[i] !== 0)).slice(0, 3).sort((a, b) => a - b);
  const rng = Math.max(...ys) - Math.min(...ys), yst = rng > 40 ? 10 : rng > 16 ? 5 : rng > 8 ? 2 : 1;
  const y0 = Math.floor(Math.min(0, ...ys) / yst) * yst, y1 = Math.ceil(Math.max(0, ...ys) / yst) * yst;
  const e = gxE(F);
  return GEN_LQ('lukis', { e, ys: yst, lo: xs[0], hi: xs[xs.length - 1], ans: miss.map(i => `x = ${gxN(xs[i])}: y = ${gxN(ys[i])}`).join('; ') + '. The graph is ' + gxBentuk(F).toLowerCase() + ' that passes through all the points in the table.', work: [].concat(...miss.map(i => gxSub(F, xs[i], `x = ${gxN(xs[i])}: y`))).concat(['Plot all the points (x, y), then join them with ' + (j === 'lin' ? 'a straight line.' : 'a smooth curve.')]) },
    { kind: 'lukis', fig: gxTabFig(xs, ys.map((y, i) => (miss.includes(i) ? '' : y)), { label: 'Table of values to be completed' }), figAns: gxGraphFig({ F, x0: xs[0], x1: xs[xs.length - 1], y0, y1, ys: yst, eq: `y = ${gxE(F, false)}`, pts: xs.map((x, i) => ({ x, y: ys[i] })), label: 'The graph drawn' }) });
};
GXB.k82 = r => GEN_LQ('k82', (() => { const a2 = r.p([1, 2, 3, -1, -2]), c2 = gxNz(r, -6, 6), m = r.i(1, 3); return { a2, c2, m, v2: a2 * m * m + c2, a: r.p([2, 3, -2, 4]), c: gxNz(r, -6, 6), n: gxNz(r, -4, 5), c3: gxNz(r, -6, 6), a3: r.p([1, 2, 3]), s: r.i(1, 4), c4: gxNz(r, -9, 9) }; })());

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '8.1': {
    m: [() => GXB.jenisHub(GXRG), () => GXB.fungsiYT(GXRG), () => GXB.objImej(GXRG), () => GXB.cariFk(GXRG), () => GXB.mesin(GXRG), () => GXB.tatatanda(GXRG)],
    s: [() => GXB.cariObj(GXRG), () => GXB.fNonLin(GXRG), () => GXB.pasTertib(GXRG), () => GXB.bersandar(GXRG), () => GXB.objKuasa(GXRG), () => GXB.objImej(GXRG, 'kuasa')],
    k: [() => GXB.k81(GXRG)]
  },
  '8.2': {
    m: [() => GXB.jadual(GXRG, 'lin'), () => GXB.jadual(GXRG, 'kuad'), () => GXB.jenisGraf(GXRG), () => GXB.jenisPers(GXRG), () => GXB.skala(GXRG), () => GXB.titikPada(GXRG)],
    s: [() => GXB.jadual(GXRG, 'kub'), () => GXB.jadual(GXRG, 'sal'), () => GXB.bacaY(GXRG), () => GXB.bacaX(GXRG), () => GXB.titikK(GXRG), () => GXB.lukis(GXRG)],
    k: [() => GXB.k82(GXRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const GXHUB = ['ss', 'sb', 'bs', 'bb'], GXFN = ['ss', 'sb', 'tiada', 'bs', 'bb'];
// 8.1
WG.jenisHub = i => GXB.jenisHub(GXRW, GXHUB[i % 4]);
WG.fungsiYT = i => GXB.fungsiYT(GXRW, GXFN[i % 5]);
WG.objImej = i => GXB.objImej(GXRW, ['tambah', 'darab', 'tolak'][i % 3]);
WG.cariFk = () => GXB.cariFk(GXRW);
WG.mesin = () => GXB.mesin(GXRW);
WG.tatatanda = i => GXB.tatatanda(GXRW, ['tambah', 'darab', 'kuasa', 'tolak'][i % 4]);
WG.cariObj = () => GXB.cariObj(GXRW);
WG.fNonLin = () => GXB.fNonLin(GXRW);
WG.pasTertib = i => GXB.pasTertib(GXRW, ['bs', 'sb', 'ss', 'bb'][i % 4]);
WG.bersandar = i => GXB.bersandar(GXRW, [0, 5, 2, 7][i % 4] + wri(0, 1));
WG.objKuasa = () => GXB.objKuasa(GXRW);
WG.k81 = () => GXB.k81(GXRW);
// 8.2
WG.jadLin = () => GXB.jadual(GXRW, 'lin');
WG.jadKuad = () => GXB.jadual(GXRW, 'kuad');
WG.jenisGraf = i => GXB.jenisGraf(GXRW, GXJK[i % 4]);
WG.jenisPers = i => GXB.jenisPers(GXRW, GXJK[(i + 2) % 4]);
WG.skala = () => GXB.skala(GXRW);
WG.titikPada = () => GXB.titikPada(GXRW);
WG.jadKub = () => GXB.jadual(GXRW, 'kub');
WG.jadSal = () => GXB.jadual(GXRW, 'sal');
WG.bacaY = i => GXB.bacaY(GXRW, i % 2 ? 'kuad' : 'lin');
WG.bacaX = () => GXB.bacaX(GXRW);
WG.titikK = () => GXB.titikK(GXRW);
WG.lukis = () => GXB.lukis(GXRW, 'kuad');
WG.k82 = () => GXB.k82(GXRW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '8.1': [['m', 'jenisHub', 4], ['m', 'fungsiYT', 3], ['m', 'objImej', 3], ['m', 'cariFk', 3], ['m', 'mesin', 3], ['m', 'tatatanda', 2], ['s', 'cariObj', 2], ['s', 'fNonLin', 2], ['s', 'pasTertib', 2], ['s', 'bersandar', 2], ['s', 'objKuasa', 1], ['k', 'k81', 3]],
  '8.2': [['m', 'jadLin', 4], ['m', 'jadKuad', 4], ['m', 'jenisGraf', 3], ['m', 'jenisPers', 3], ['m', 'skala', 2], ['m', 'titikPada', 2], ['s', 'jadKub', 2], ['s', 'jadSal', 2], ['s', 'bacaY', 2], ['s', 'bacaX', 1], ['s', 'titikK', 1], ['s', 'lukis', 1], ['k', 'k82', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// pilihan nombor: jawapan + calon kesilapan biasa (unik, boleh negatif)
function gxOptsN(ans, cands, f = gxN) {
  const A = f(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (!isFinite(c)) continue; const s = f(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const s = f(ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2)); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
function gxOptsT(ans, cands) {
  const w = shuffle(cands.filter((c, i, a) => c !== ans && a.indexOf(c) === i)).slice(0, 3), opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const gxMcq = (q, fig, o, reveal) => Object.assign({ type: 'mcq', q, fig, opts: o.opts, c: o.c }, reveal ? { reveal } : {});
const GXHUBN = Object.keys(GXTN).map(k => vcap(GXTN[k]));
const GXFS = ['A function, because every object has exactly one image', 'Not a function, because there is an object that has two images', 'Not a function, because there is an object with no image', 'Not a function, because there is an image that has two objects'];
const CQGEN = {
  hubungan: [
    () => { const rel = gxRel(GXRG, pick(['ss', 'sb', 'bs', 'bb'])), inf = gxInfo(rel); return gxMcq('What type of relation is this?', gxArrowFig(rel.P, rel.Q, rel.pairs), gxOptsT(vcap(GXTN[inf.t]), GXHUBN)); },
    () => { const rel = gxRel(GXRG, pick(['ss', 'bs', 'sb', 'bb', 'tiada'])), inf = gxInfo(rel), ans = inf.fn ? GXFS[0] : inf.t === 'tiada' ? GXFS[2] : GXFS[1]; return gxMcq('Which statement is <b>true</b> about this relation?', gxArrowFig(rel.P, rel.Q, rel.pairs), gxOptsT(ans, GXFS)); },
    () => {
      if (Math.random() < .5) { const s = ri(2, 4), P = [-s, -1, 1, s].sort((a, b) => a - b), Q = [1, s * s], fig = gxArrowFig(P, Q, P.map((x, i) => [i, Q.indexOf(x * x)]), { A: 'x', B: 'f(x)', rule: 'f : x → x²' }); return gxMcq(`For the function f : x → x², what is the object of ${s * s}?`, fig, gxOptsT(`−${s} and ${s}`, [`${s} only`, `−${s} only`, `${s ** 4}`, `${2 * s}`])); }
      const rel = gxRel(GXRG, pick(['ss', 'sb', 'bs', 'bb'])), inf = gxInfo(rel), S = gxPairs(rel);
      return gxMcq('What type of relation do these ordered pairs represent?', gxTextFig(S), gxOptsT(vcap(GXTN[inf.t]), GXHUBN));
    }
  ],
  nilaiF: [
    () => { const a = ri(2, 5), b = ri(1, 9), k = ri(1, 5), F = { T: [[a, 1], [b, 0]] }; return gxMcq(`f(x) = ${gxE(F)}. Find f(${k}).`, gxMachFig(k, [gxE(F, false)]), gxOptsN(a * k + b, [a + k + b, a * k, a * (k + b), a * k - b])); },
    () => {
      if (Math.random() < .5) { const a = pick([2, 3, 4, -2, -3]), b = nz(-9, 9), k = ri(-5, -1), F = { T: [[a, 1], [b, 0]] }, v = gxV(F, k); return gxMcq(`f(x) = ${gxE(F)}. Find f(${gxN(k)}).`, gxMachFig(gxN(k), [gxE(F, false)]), gxOptsN(v, [-a * k + b, a * k - b, a + k + b, -v])); }
      const a = ri(2, 5), b = ri(1, 9), k = ri(1, 9), add = Math.random() < .5; const v = add ? a * k + b : (k + b) * a;
      return gxMcq(`What is the output of this function machine?`, gxMachFig(k, add ? [`× ${a}`, `+ ${b}`] : [`+ ${b}`, `× ${a}`]), gxOptsN(v, [add ? (k + b) * a : a * k + b, a * k, k + b + a, v + a]));
    },
    () => {
      if (Math.random() < .5) { const a = pick([2, 3, 4, 5]), b = nz(-9, 9), k = nz(-5, 7), F = { T: [[a, 1], [b, 0]] }, v = gxV(F, k); return gxMcq(`f(x) = ${gxE(F)} and f(k) = ${gxN(v)}. Find k.`, gxMachFig('?', [gxE(F, false)], gxN(v)), gxOptsN(k, [(v + b) / a, v - b, a * v + b, -k])); }
      const a = pick([1, 2, -1]), c = nz(-6, 6), k = pick([-3, -2]), F = { T: [[a, 2], [c, 0]] }, v = gxV(F, k);
      return gxMcq(`f(x) = ${gxE(F)}. Find f(${gxN(k)}).`, gxMachFig(gxN(k), [gxE(F, false)]), gxOptsN(v, [-a * k * k + c, 2 * a * k + c, a * k * k - c, a * 2 * k * k + c]));
    }
  ],
  jadual: [
    () => { const D = gxTabData(GXRG, 'lin'), i = D.xs.findIndex(x => x > 0), { xs, ys, F } = D, a = F.T[0][0], b = F.T[1][0], k = Math.max(i, 0) + ri(0, xs.length - 1 - Math.max(i, 0)); return gxMcq(`Table of values for y = ${D.e}. What is the missing value of y?`, gxTabFig(xs, ys.map((y, t) => (t === k ? '?' : y))), gxOptsN(ys[k], [ys[k] + 1, ys[k] - 1, ys[k] + a, a + xs[k] + b, -ys[k]])); },
    () => { const a = pick([1, 2, -1]), c = nz(-5, 5), F = { T: [[a, 2], [c, 0]] }, xs = gxRange(-3, 3), ys = xs.map(x => gxV(F, x)), k = pick([0, 1, 2]), x = xs[k]; return gxMcq(`Table of values for y = ${gxE(F)}. What is the missing value of y?`, gxTabFig(xs, ys.map((y, t) => (t === k ? '?' : y))), gxOptsN(ys[k], [-a * x * x + c, 2 * a * x + c, a * x * x - c, ys[k] + 1])); },
    () => {
      if (Math.random() < .5) { const a = pick([1, -1, 2]), c = nz(-5, 5), F = { T: [[a, 3], [c, 0]] }, xs = gxRange(-2, 2), ys = xs.map(x => gxV(F, x)), k = pick([0, 1]), x = xs[k]; return gxMcq(`Table of values for y = ${gxE(F)}. What is the missing value of y?`, gxTabFig(xs, ys.map((y, t) => (t === k ? '?' : y))), gxOptsN(ys[k], [-a * x * x * x + c, 3 * a * x + c, a * x * x + c, a * x * x * x - c])); }
      const D = gxTabData(GXRG, 'sal'), { xs, ys, F } = D, neg = xs.map((x, i) => i).filter(i => xs[i] < 0), k = pick(neg);
      return gxMcq(`Table of values for y = ${D.e}. What is the missing value of y?`, gxTabFig(xs, ys.map((y, t) => (t === k ? '?' : y))), gxOptsN(ys[k], [-ys[k], F.rec * xs[k], F.rec + xs[k], ys[k] / 2]));
    }
  ],
  graf: [
    () => { const j = pick(GXJK), G = gxShapeF(GXRG, j); return gxMcq('What type of function is this graph?', gxGraphFig(G), gxOptsT(GXJN[j], GXJK.map(k => GXJN[k]))); },
    () => {
      if (Math.random() < .5) { const j = pick(GXJK), F = gxPersF(GXRG, j); return gxMcq('What type of function is this?', gxCardFig(F), gxOptsT(GXJN[j], GXJK.map(k => GXJN[k]))); }
      const a = pick([1, 2, -1, -2]), b = ri(-2, 3), F = { T: [[a, 1], [b, 0]] }, x0 = -1, x1 = 4, vals = gxRange(x0, x1).map(x => gxV(F, x)), y0 = Math.min(0, ...vals) - 1, y1 = Math.max(0, ...vals) + 1, k = ri(1, 3), v = gxV(F, k);
      const box = { F, x0, x1, y0, y1, ys: y1 - y0 > 12 ? 2 : 1 };
      return gxMcq(`From the graph, what is the value of y when x = ${k}?`, gxGraphFig(box), gxOptsN(v, [v + 1, v - 1, k, v + a, -v]), gxGraphFig(Object.assign({}, box, { only: true, guide: [{ x: k, y: v }], pts: [{ x: k, y: v }] })));
    },
    () => {
      if (Math.random() < .5) {
        const a = pick([1, -1]), c = a > 0 ? ri(-5, 0) : ri(0, 5), F = { T: [[a, 2], [c, 0]] }, s = ri(1, 3), v = gxV(F, s), vals = gxRange(-3, 3).map(x => gxV(F, x)), y0 = Math.min(0, ...vals) - 1, y1 = Math.max(0, ...vals) + 1;
        const box = { F, x0: -3, x1: 3, y0, y1, ys: y1 - y0 > 12 ? 2 : 1 };
        return gxMcq(`From the graph, find the values of x when y = ${gxN(v)}.`, gxGraphFig(box), gxOptsT(`x = −${s} and x = ${s}`, [`x = ${s} only`, `x = −${s} only`, `x = ${gxN(v)}`, `x = 0 and x = ${s}`]), gxGraphFig(Object.assign({}, box, { only: true, guide: [{ x: -s, y: v }, { x: s, y: v }], pts: [{ x: -s, y: v }, { x: s, y: v }] })));
      }
      const j = pick(GXJK), G = gxShapeF(GXRG, j), eq = 'y = ' + gxE(G.F);
      return gxMcq('Which equation may represent this graph?', gxGraphFig(G), gxOptsT(eq, GXJK.filter(k => k !== j).map(k => 'y = ' + gxE(gxShapeF(GXRG, k).F))));
    }
  ]
};
const CQT = { hubungan: 'Relations & functions', nilaiF: 'Values of functions', jadual: 'Table of values', graf: 'Types & readings of graphs' };
function gxCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.hubungan;
  // aras lebih tinggi kadang-kadang mengulang soalan aras lebih rendah supaya pelbagai
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['hubungan', 'nilaiF', 'nilaiF', 'jadual', 'graf'] : Object.keys(CQT);
  return gxCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return gxCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
