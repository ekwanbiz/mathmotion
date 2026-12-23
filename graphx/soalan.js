'use strict';
/* =================== GRAPHX · SOALAN BAB 8 GRAF FUNGSI (Tingkatan 2) =================== */
// Semua nama global berawalan "gx" / "GX". Gaya ayat: ikut cara buku teks bertanya (satu arahan, satu ayat).
// Masalah harian ditulis penuh satu per satu dalam GXK1 / GXS2 / GXK2 bersama set nombor yang disemak.

/* =================== pembantu nombor & fungsi =================== */
const gxN = x => { let v = Math.round(x * 1e4) / 1e4; if (v === 0) v = 0; const s = String(Math.abs(v)).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); return (v < 0 ? '−' : '') + s.join('.'); };
const gxP = (x, y) => `(${gxN(x)}, ${gxN(y)})`;
const gxPar = x => (x < 0 ? `(${gxN(x)})` : gxN(x));
const GXRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const GXRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const gxShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gxNz = (r, a, b) => { let v; do v = r.i(a, b); while (v === 0); return v; };
const gxDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const gxAtau = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' atau ' + a[a.length - 1]);
const gxRange = (a, b, s = 1) => { const o = []; for (let i = a; i <= b + 1e-9; i += s) o.push(+i.toFixed(4)); return o; };
const gxSet = a => `{${a.map(gxN).join(', ')}}`;
const gxUniq = a => a.filter((v, i) => a.indexOf(v) === i).sort((p, q) => p - q);
const GXSUP = ['', '', '²', '³'];
const X_ = '<i>x</i>', Y_ = '<i>y</i>', GXFX = '<i>f</i>(<i>x</i>)';
const gxS = t => `<tspan font-style="italic">${t}</tspan>`;           // huruf condong dalam gambar rajah SVG
const gxRM = v => 'RM' + (Number.isInteger(v) ? gxN(v) : v.toFixed(2));
const GXNAMA = ['Aina', 'Hakim', 'Mei Xin', 'Wei Jie', 'Kavitha', 'Arvind', 'Nurin', 'Jeffrey', 'Suria', 'Daniel'];
// soalan panjang: ayat situasi, kemudian bahagian (a), (b), …
const gxJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcde'[i]})</b> ${b}</span>`).join('')}</span>`;
const gxA = (...a) => a.map((x, i) => `(${'abcde'[i]}) ${x}`).join('<br>');

/* Fungsi F = { T:[[pekali, kuasa] …] } (polinomial), { rec:a } (y = a/x) atau { r2:a } (y = ax⁻²). svg = true: teks untuk rajah */
function gxE(F, svg, h) {
  const x = svg ? gxS(h || 'x') : `<i>${h || 'x'}</i>`;
  if (F.rec != null) return svg ? `${gxN(F.rec)}/${x}` : (F.rec < 0 ? '−' : '') + fr(gxN(Math.abs(F.rec)), x);
  if (F.r2 != null) return `${F.r2 === 1 ? '' : gxN(F.r2)}${x}${svg ? '⁻²' : '<sup>−2</sup>'}`;
  let s = '';
  F.T.filter(t => t[0] !== 0).forEach(([c, p], i) => {
    const ac = Math.abs(c), body = (ac === 1 && p > 0 ? '' : gxN(ac)) + (p ? x + GXSUP[p] : '');
    s += i === 0 ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body;
  });
  return s || '0';
}
const gxV = (F, k) => (F.rec != null ? F.rec / k : F.r2 != null ? F.r2 / (k * k) : F.T.reduce((s, [c, p]) => s + c * Math.pow(k, p), 0));
const gx2 = v => Math.round(v * 100 + (v < 0 ? -1e-7 : 1e-7)) / 100;            // dua tempat perpuluhan
const gxLin = (a, b) => ({ T: [[a, 1], [b, 0]] });
const gxTk = (b, a) => ({ T: [[b, 0], [-a, 1]] });                                   // y = b − ax
const gxMaxP = F => (F.rec != null || F.r2 != null ? -1 : Math.max(...F.T.filter(t => t[0] !== 0).map(t => t[1])));
const gxJenis = F => ({ '-1': 'sal', 0: 'lin', 1: 'lin', 2: 'kuad', 3: 'kub' })[gxMaxP(F)];
// langkah penggantian: [ 'y = 3(−2) + 1', '= −6 + 1', '= −5' ] digabung menjadi satu baris
function gxSub(F, k, lhs) {
  const v = gxV(F, k), o = [];
  if (F.rec != null) o.push((F.rec < 0 ? '−' : '') + fr(gxN(Math.abs(F.rec)), gxN(k)));
  else if (F.r2 != null) o.push(`${F.r2 === 1 ? '' : gxN(F.r2)}(${gxN(k)})<sup>−2</sup>`, fr(gxN(F.r2), `(${gxN(k)})²`));
  else {
    let s1 = '', s2 = '';
    F.T.filter(t => t[0] !== 0).forEach(([c, p], i) => {
      const ac = Math.abs(c), body = p === 0 ? gxN(ac) : ac === 1 ? (k < 0 || p > 1 ? `(${gxN(k)})` : gxN(k)) + GXSUP[p] : `${gxN(ac)}(${gxN(k)})${GXSUP[p]}`, tv = c * Math.pow(k, p);
      s1 += i === 0 ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body;
      s2 += i === 0 ? gxN(tv) : (tv < 0 ? ' − ' : ' + ') + gxN(Math.abs(tv));
    });
    o.push(s1); if (s2 !== s1) o.push(s2);
  }
  const e = gxN(gx2(v)); if (o[o.length - 1] !== e) o.push(e);
  return `${lhs} = ${o.join(' = ')}`;
}
const gxAp = (F, k, y = Y_, x = X_) => `Apabila ${x} = ${gxN(k)}, ${gxSub(F, k, y)}`;
const GXJN = { lin: 'Fungsi linear', kuad: 'Fungsi kuadratik', kub: 'Fungsi kubik', sal: 'Fungsi salingan' };
const GXJW = {
  lin: `kuasa tertinggi bagi ${X_} ialah 1`, kuad: `kuasa tertinggi bagi ${X_} ialah 2`, kub: `kuasa tertinggi bagi ${X_} ialah 3`,
  sal: `fungsi itu berbentuk ${Y_} = ${fr('<i>a</i>', X_)} atau ${Y_} = <i>a</i>${X_}<sup>−2</sup>`
};
const GXBW = { lin: 'Graf fungsi linear ialah garis lurus.', kuad: 'Graf fungsi kuadratik berbentuk parabola.', kub: 'Graf fungsi kubik seperti ini ialah satu lengkung yang terus menaik atau terus menurun.', sal: 'Graf fungsi salingan berbentuk hiperbola, iaitu dua lengkung yang berasingan.' };

/* =================== rajah =================== */
const gxSvg = (inner, label, vb) => `<svg viewBox="${vb}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${inner}</svg>`;
const gxT = (x, y, t, c = 'tx', sz = 18, w = 700, anc = 'middle') => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" text-anchor="${anc}" dominant-baseline="central">${t}</text>`;
const gxHead = (a, b, c, w = 2.5) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, f = p => +p.toFixed(1);
  return `<polygon points="${f(b[0])},${f(b[1])} ${f(b[0] - 11 * ux - 5 * uy)},${f(b[1] - 11 * uy + 5 * ux)} ${f(b[0] - 11 * ux + 5 * uy)},${f(b[1] - 11 * uy - 5 * ux)}" style="fill:var(--${c})"/><line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0] - 8 * ux)}" y2="${f(b[1] - 8 * uy)}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"/>`;
};
/* ---------- rajah anak panah ---------- */
const gxCol = n => { const g = n > 1 ? Math.min(44, 170 / (n - 1)) : 0; return i => +(152 + (i - (n - 1) / 2) * g).toFixed(1); };
function gxArrowFig(P, Q, pairs, o = {}) {
  const yP = gxCol(P.length), yQ = gxCol(Q.length), ry = n => Math.max(58, (n > 1 ? Math.min(44, 170 / (n - 1)) * (n - 1) : 0) / 2 + 32);
  let s = `<ellipse cx="70" cy="152" rx="42" ry="${ry(P.length)}" style="fill:var(--tr);fill-opacity:.1;stroke:var(--tr)" stroke-width="2.5"/><ellipse cx="250" cy="152" rx="42" ry="${ry(Q.length)}" style="fill:var(--pa);fill-opacity:.1;stroke:var(--pa)" stroke-width="2.5"/>`;
  pairs.forEach(([i, j]) => { s += gxHead([94, yP(i)], [226, yQ(j)], 'gr'); });
  const t = v => (typeof v === 'number' ? gxN(v) : /^[a-z]$/.test(v) ? gxS(v) : v);
  P.forEach((v, i) => { s += gxT(70, yP(i), t(v), typeof v === 'number' ? 'tx' : 'pk', 19); });
  Q.forEach((v, i) => { s += gxT(250, yQ(i), t(v), typeof v === 'number' ? 'tx' : 'pk', 19); });
  s += gxT(70, 14, gxS(o.A || 'P'), 'tr', 18) + gxT(250, 14, o.B === 'f(x)' ? `${gxS('f')}(${gxS('x')})` : gxS(o.B || 'Q'), 'pa', 18);
  if (o.rule) s += gxT(160, 14, o.rule, 'gr', 16);
  return gxSvg(s, 'Rajah anak panah', '0 0 320 286');
}
/* ---------- jadual nilai ('' = petak kosong) ---------- */
function gxTabFig(xs, ys, o = {}) {
  const n = xs.length, xl = o.x || gxS('x'), yl = o.y || gxS('y'), panjang = (o.hw || 0), hw = panjang || 46, cw = Math.max(46, Math.min(64, (420 - hw) / n)), h = 42, W = hw + cw * n + 4, y2 = 2 + h;
  let s = `<rect x="2" y="2" width="${hw}" height="${h}" style="fill:var(--tr);fill-opacity:.16;stroke:var(--mu)" stroke-width="1.5"/><rect x="2" y="${y2}" width="${hw}" height="${h}" style="fill:var(--tr);fill-opacity:.16;stroke:var(--mu)" stroke-width="1.5"/>` + gxT(2 + hw / 2, 2 + h / 2, xl, 'tx', panjang ? 15 : 19, 700) + gxT(2 + hw / 2, y2 + h / 2, yl, 'tx', panjang ? 15 : 19, 700);
  xs.forEach((x, i) => {
    const cx = 2 + hw + i * cw, k = ys[i] === '', q = typeof ys[i] === 'string' && !k;
    s += `<rect x="${cx}" y="2" width="${cw}" height="${h}" style="fill:none;stroke:var(--mu)" stroke-width="1.5"/><rect x="${cx}" y="${y2}" width="${cw}" height="${h}" style="fill:${k || q ? 'var(--pa);fill-opacity:.18' : 'none'};stroke:var(--mu)" stroke-width="1.5"/>`;
    s += gxT(cx + cw / 2, 2 + h / 2, typeof x === 'string' ? x : gxN(x), 'tx', 17) + (k ? '' : gxT(cx + cw / 2, y2 + h / 2, q ? (/^[a-z]$/.test(ys[i]) ? gxS(ys[i]) : ys[i]) : gxN(ys[i]), o.baru && o.baru.includes(i) ? 'gr' : q ? 'pk' : 'tx', 17));
  });
  return gxSvg(s, 'Jadual nilai', `0 0 ${(W + 2).toFixed(1)} ${2 * h + 6}`);
}
/* ---------- mesin fungsi ---------- */
function gxMachFig(inp, steps, out = '?') {
  const bw = steps.length > 1 ? 104 : 150, gap = 34, x0 = 76; let s = '', x = x0;
  s += `<circle cx="38" cy="70" r="28" style="fill:var(--tr);fill-opacity:.18;stroke:var(--tr)" stroke-width="3"/>` + gxT(38, 70, inp, 'tx', 20, 800) + gxT(38, 122, 'input', 'mu', 14, 600);
  steps.forEach((st, i) => {
    s += gxHead([i ? x - gap + 2 : 68, 70], [x - 2, 70], 'mu', 3) + `<rect x="${x}" y="30" width="${bw}" height="80" rx="14" style="fill:var(--pu);fill-opacity:.14;stroke:var(--pu)" stroke-width="3"/>` + gxT(x + bw / 2, 70, st, 'pu', st.length > 6 ? 17 : 21, 800);
    x += bw + gap;
  });
  const ox = x - gap + 36;
  s += gxHead([x - gap + 2, 70], [ox - 30, 70], 'mu', 3) + `<circle cx="${ox}" cy="70" r="28" style="fill:var(--pa);fill-opacity:.18;stroke:var(--pa)" stroke-width="3"/>` + gxT(ox, 70, out, 'tx', 20, 800) + gxT(ox, 122, 'output', 'mu', 14, 600);
  return gxSvg(s, 'Mesin fungsi', `0 0 ${ox + 34} 140`);
}
/* ---------- kad ungkapan & set pasangan tertib (game sahaja) ---------- */
function gxCardFig(F) {
  let s = `<rect x="4" y="4" width="312" height="112" rx="18" style="fill:var(--pu);fill-opacity:.1;stroke:var(--pu)" stroke-width="2.5"/>`;
  if (F.rec != null) s += gxT(136, 60, `${gxS('y')} = ${F.rec < 0 ? '−' : ''}`, 'tx', 34, 800, 'end') + gxT(166, 36, gxN(Math.abs(F.rec)), 'tx', 30, 800) + `<line x1="142" y1="60" x2="190" y2="60" style="stroke:var(--tx)" stroke-width="3"/>` + gxT(166, 84, gxS('x'), 'tx', 30, 800);
  else s += gxT(160, 60, `${gxS('y')} = ${gxE(F, true)}`, 'tx', 32, 800);
  return gxSvg(s, 'Persamaan fungsi', '0 0 320 120');
}
function gxTextFig(t) {
  const parts = t.replace(/^\{|\}$/g, '').split(/,\s(?=\()/), lines = [];
  for (let i = 0; i < parts.length; i += 3) lines.push(parts.slice(i, i + 3).join(', ') + (i + 3 < parts.length ? ',' : ''));
  lines[0] = '{' + lines[0]; lines[lines.length - 1] += '}';
  const H = 40 + lines.length * 34;
  return gxSvg(`<rect x="4" y="4" width="352" height="${H - 8}" rx="18" style="fill:var(--pu);fill-opacity:.1;stroke:var(--pu)" stroke-width="2.5"/>` + lines.map((l, i) => gxT(180, 37 + i * 34, l, 'tx', 22, 800)).join(''), 'Set pasangan tertib', `0 0 360 ${H}`);
}
/* ---------- graf pada satah Cartes, ikut skala ----------
   o: x0,x1,y0,y1 julat paksi · lx,ly jarak label · gx,gy jarak garis grid · xl,yl nama paksi · L:[{F,a,b,c,t,dash}] graf (t = petunjuk)
      pts:[{x,y,c,l,dx,dy,anc}] titik ditanda × · guide:[{x,y}] garis putus-putus ke kedua-dua paksi · only: unsur tambahan sahaja (reveal game) */
function gxG(o) {
  const { x0, x1, y0, y1 } = o, lx = o.lx || 1, ly = o.ly || 1, gx = o.gx || lx, gy = o.gy || ly, W = o.W || 340, H = o.H || 270, sit = !!o.yl;
  const lg = (o.L || []).filter(l => l.t), lgH = o.leg === false ? 0 : lg.length ? 22 : 0;
  const L = x0 < 0 ? 30 : 50, T = 40 + lgH, ax = x0 <= 0 && 0 <= x1 ? 0 : x0, ay = y0 <= 0 && 0 <= y1 ? 0 : y0;
  const sx = x => +(L + (x - x0) / (x1 - x0) * W).toFixed(1), sy = y => +(T + (y1 - y) / (y1 - y0) * H).toFixed(1);
  let s = '', e = '';
  if (!o.only) {
    const garis = (v, s0, dir, kuat) => dir === 'x' ? `<line x1="${sx(v)}" y1="${T}" x2="${sx(v)}" y2="${T + H}" style="stroke:var(--mu)" stroke-opacity="${kuat ? .42 : .2}" stroke-width="1"/>` : `<line x1="${L}" y1="${sy(v)}" x2="${L + W}" y2="${sy(v)}" style="stroke:var(--mu)" stroke-opacity="${kuat ? .42 : .2}" stroke-width="1"/>`;
    const gd = (v, l) => Math.abs(v / l - Math.round(v / l)) < 1e-6;
    for (let k = Math.ceil(x0 / gx - 1e-9); k * gx <= x1 + 1e-9; k++) s += garis(k * gx, 0, 'x', gd(k * gx, lx));
    for (let k = Math.ceil(y0 / gy - 1e-9); k * gy <= y1 + 1e-9; k++) s += garis(k * gy, 0, 'y', gd(k * gy, ly));
    s += gxHead([L, sy(ay)], [L + W + 16, sy(ay)], 'tx', 2.2) + gxHead([sx(ax), T + H], [sx(ax), T - 16], 'tx', 2.2);
    for (let k = Math.ceil(x0 / lx - 1e-9); k * lx <= x1 + 1e-9; k++) if (Math.abs(k * lx - ax) > 1e-9) s += gxT(sx(k * lx), sy(ay) + 14, gxN(k * lx), 'tx', 13, 600);
    for (let k = Math.ceil(y0 / ly - 1e-9); k * ly <= y1 + 1e-9; k++) if (Math.abs(k * ly - ay) > 1e-9) s += gxT(sx(ax) - 7, sy(k * ly), gxN(k * ly), 'tx', 13, 600, 'end');
    s += gxT(sx(ax) - 10, sy(ay) + (y0 < 0 && sy(0) - sy(ly) < 30 ? -10 : 13), gxS('O'), 'tx', 14, 600);
    s += sit ? gxT(8, T - 28, o.yl, 'tx', 14, 700, 'start') + gxT(L + W + 14, T + H + 36, o.xl, 'tx', 14, 700, 'end') : gxT(L + W + 24, sy(ay), gxS('x'), 'tx', 17, 700) + gxT(sx(ax) + 14, T - 16, gxS('y'), 'tx', 17, 700);
    let px = L + W + 14; lg.slice().reverse().forEach(l => { const w = 7.6 * String(l.t).replace(/<[^>]*>/g, '').length + 6; s += gxT(px, 14, l.t, l.c || 'pu', 14, 700, 'end') + `<line x1="${px - w - 28}" y1="14" x2="${px - w - 4}" y2="14" style="stroke:var(--${l.c || 'pu'})" stroke-width="3.5"${l.dash ? ' stroke-dasharray="7 5"' : ''}/>`; px -= w + 44; });
    (o.L || []).forEach(l => {
      const F = l.F, bal = F.rec != null || F.r2 != null, a = l.a ?? x0, b = l.b ?? x1, segs = bal && a < 0 && b > 0 ? [[a, -1e-3], [1e-3, b]] : [[a, b]], dalam = y => y >= y0 - 1e-9 && y <= y1 + 1e-9; let d = '';
      for (const [p, q] of segs) { let pr = null; const N = 400;
        for (let i = 0; i <= N; i++) { const c = { x: p + (q - p) * i / N }; c.y = gxV(F, c.x); const mk = u => `${sx(u.x)} ${sy(u.y)}`, potong = (m, n) => { const yb = (dalam(m.y) ? n.y : m.y) > y1 ? y1 : y0; return { x: m.x + (yb - m.y) * (n.x - m.x) / (n.y - m.y), y: yb }; };
          if (dalam(c.y)) { if (!pr || !dalam(pr.y)) d += 'M' + mk(pr ? potong(pr, c) : c); d += 'L' + mk(c); } else if (pr && dalam(pr.y)) d += 'L' + mk(potong(pr, c)); pr = c; } }
      s += `<path d="${d}" style="fill:none;stroke:var(--${l.c || 'pu'})" stroke-width="3" stroke-linejoin="round"${l.dash ? ' stroke-dasharray="9 6"' : ''}/>`;
    });
  }
  for (const g of o.guide || []) e += `<polyline points="${sx(g.x)},${sy(ay)} ${sx(g.x)},${sy(g.y)} ${sx(ax)},${sy(g.y)}" style="fill:none;stroke:var(--gr)" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  for (const p of o.pts || []) { const X = sx(p.x), Y = sy(p.y), c = p.c || 'pk'; e += `<path d="M${X - 5} ${Y - 5}L${X + 5} ${Y + 5}M${X - 5} ${Y + 5}L${X + 5} ${Y - 5}" style="stroke:var(--${c})" stroke-width="2.8" stroke-linecap="round"/>` + (p.l ? gxT(X + (p.dx ?? 9), Y + (p.dy ?? -13), p.l, c, 14, 700, p.anc || 'start') : ''); }
  if (o.only) return e;
  return gxSvg(s + e, 'Graf', `0 0 ${L + W + 34} ${T + H + (sit ? 50 : 26)}`);
}

/* =================== QV =================== */
const GX1 = d => ({ q: d.q });
const QV = { fungsi: [GX1], graf: [GX1], cerita: [GX1] };
const gxQ = (key, q, ans, work, fig, figAns, kind) => GEN_LQ(key, { q, ans, work }, Object.assign({}, fig ? { fig } : {}, figAns ? { figAns } : {}, kind ? { kind } : {}));

/* =================== data hubungan =================== */
const GXTN = { ss: 'satu kepada satu', sb: 'satu kepada banyak', bs: 'banyak kepada satu', bb: 'banyak kepada banyak' };
function gxRel(r, t) {
  const n = t === 'sb' || t === 'bb' ? 3 : 4, P = gxShuf(r, gxRange(1, 12)).slice(0, n).sort((a, b) => a - b), pairs = []; let m;
  if (t === 'ss') { m = n + r.i(0, 1); const pm = gxShuf(r, gxRange(0, m - 1)); for (let i = 0; i < n; i++) pairs.push([i, pm[i]]); }
  if (t === 'sb') { m = n + 1; const pm = gxShuf(r, gxRange(0, m - 1)), d = r.i(0, n - 1); let j = 0; for (let i = 0; i < n; i++) { pairs.push([i, pm[j++]]); if (i === d) pairs.push([i, pm[j++]]); } }
  if (t === 'bs') { m = n - 1 - r.i(0, 1); const im = gxShuf(r, gxRange(0, m - 1)); for (let i = 0; i < n; i++) pairs.push([i, i < m ? im[i] : r.i(0, m - 1)]); m += r.i(0, 1); }
  if (t === 'bb') { m = 3; const po = gxShuf(r, [0, 1, 2]), pi = gxShuf(r, [0, 1, 2]); [[0, 0], [0, 1], [1, 1], [2, 2]].forEach(([a, b]) => pairs.push([po[a], pi[b]])); }
  const Q = gxShuf(r, gxRange(2, 24)).slice(0, m).sort((a, b) => a - b);
  pairs.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return { P, Q, pairs };
}
function gxInfo({ P, Q, pairs }) {
  const out = P.map(() => []), inn = Q.map(() => []);
  pairs.forEach(([i, j]) => { out[i].push(Q[j]); inn[j].push(P[i]); });
  const dua = out.findIndex(o => o.length > 1), ramai = inn.findIndex(o => o.length > 1), t = dua >= 0 && ramai >= 0 ? 'bb' : dua >= 0 ? 'sb' : ramai >= 0 ? 'bs' : 'ss';
  const wD = dua >= 0 ? `Objek ${gxN(P[dua])} mempunyai lebih daripada satu imej, iaitu ${gxDan(out[dua].map(gxN))}.` : '', wR = ramai >= 0 ? `Objek ${gxDan(inn[ramai].map(gxN))} mempunyai imej yang sama, iaitu ${gxN(Q[ramai])}.` : '';
  return { t, fn: dua < 0, ya: 'Setiap objek mempunyai hanya satu imej.', wD, wR, why: { ss: ['Setiap objek mempunyai hanya satu imej yang berlainan.'], sb: [wD], bs: [wR, 'Setiap objek mempunyai hanya satu imej.'], bb: [wD, wR] }[t] };
}
const gxPairs = rel => `{${rel.pairs.map(([i, j]) => gxP(rel.P[i], rel.Q[j])).join(', ')}}`;
const gxFn = inf => (inf.fn ? `Fungsi. ${inf.ya}` : `Bukan fungsi. ${inf.wD}`);
const GXHUB = ['ss', 'sb', 'bs', 'bb'];
const gxIt = (r, i, a) => (i == null ? r.p(a) : a[i % a.length]);

/* =================== 8.1 · mudah =================== */
const GX = {};
GX.jenis = (r, i) => {
  const rel = gxRel(r, gxIt(r, i, GXHUB)), inf = gxInfo(rel);
  return gxQ('fungsi', gxJ('Gambar rajah menunjukkan hubungan antara set <i>P</i> dengan set <i>Q</i>.', 'Nyatakan jenis hubungan itu.', 'Adakah hubungan itu fungsi? Berikan sebab untuk jawapan anda.'), gxA(`Hubungan ${GXTN[inf.t]}`, inf.fn ? 'Ya. ' + inf.ya : 'Bukan. ' + inf.wD), [...inf.why, `Maka, hubungan itu ialah hubungan ${GXTN[inf.t]}.`], gxArrowFig(rel.P, rel.Q, rel.pairs));
};
GX.domJulat = r => {
  const t = r.p(['ss', 'bs']); let rel; do rel = gxRel(r, t); while (gxUniq(rel.pairs.map(p => p[1])).length === rel.Q.length); const J = gxUniq(rel.pairs.map(p => rel.Q[p[1]]));
  return gxQ('fungsi', gxJ('Gambar rajah menunjukkan satu fungsi yang memetakan set <i>P</i> kepada set <i>Q</i>.<br>Nyatakan', 'domain,', 'kodomain,', 'julat bagi fungsi itu.'), gxA(gxSet(rel.P), gxSet(rel.Q), gxSet(J)), ['Domain ialah set <i>P</i> dan kodomain ialah set <i>Q</i>.', 'Julat terdiri daripada unsur set <i>Q</i> yang menjadi imej sahaja.', `Maka, julat = ${gxSet(J)}.`], gxArrowFig(rel.P, rel.Q, rel.pairs));
};
GX.nilaiB = (r, i) => {
  const beri = i == null ? r.i(0, 1) : i % 2, a = r.i(2, 6), b = beri ? gxNz(r, -4, 9) : 0, F = gxLin(a, b), P = gxShuf(r, gxRange(b < 0 ? 3 : 1, 11)).slice(0, 5).sort((p, q) => p - q), Q = P.map(x => gxV(F, x));
  const [m, n] = gxShuf(r, [1, 2, 3, 4]).slice(0, 2), PP = P.map((v, k) => (k === n ? 'b' : v)), QQ = Q.map((v, k) => (k === m ? 'a' : v)), pr = P.map((_, k) => [k, k]);
  const w = beri ? [] : [`${P[0]} × ${a} = ${Q[0]}. Setiap objek didarab dengan ${a}.`];
  return gxQ('fungsi', beri ? `Gambar rajah menunjukkan fungsi ${GXFX} = ${gxE(F)}.<br>Tentukan nilai <i>a</i> dan nilai <i>b</i>.` : 'Gambar rajah menunjukkan satu fungsi yang mendarab setiap objek dengan nombor yang sama.<br>Tentukan nilai <i>a</i> dan nilai <i>b</i>.', `<i>a</i> = ${Q[m]}, <i>b</i> = ${P[n]}`, w.concat([`<i>a</i> = ${gxSub(F, P[m], '').replace(/^ = /, '')}`, beri ? `${gxE(F, false, 'b')} = ${Q[n]}, maka ${a}<i>b</i> = ${Q[n] - b} dan <i>b</i> = ${P[n]}` : `<i>b</i> = ${Q[n]} ÷ ${a} = ${P[n]}`]), gxArrowFig(PP, QQ, pr, { A: 'x', B: 'f(x)' }), gxArrowFig(P, Q, pr, { A: 'x', B: 'f(x)' }));
};
GX.pasangan = (r, i) => {
  const rel = gxRel(r, gxIt(r, i, ['bs', 'sb', 'ss', 'bb'])), inf = gxInfo(rel), H = r.p(['P', 'Q', 'R', 'S']);
  return gxQ('fungsi', `Tentukan sama ada set pasangan tertib berikut ialah fungsi atau bukan fungsi. Berikan sebab untuk jawapan anda.<br><i>${H}</i> = ${gxPairs(rel)}`, gxFn(inf), inf.why.concat([inf.fn ? `Maka, <i>${H}</i> ialah fungsi.` : `Maka, <i>${H}</i> bukan fungsi.`]));
};
GX.jadualF = (r, i) => {
  const ya = i == null ? r.i(0, 1) : 1 - i % 2, xs = gxShuf(r, gxRange(1, 12)).slice(0, 5).sort((a, b) => a - b), ys = gxShuf(r, gxRange(2, 20)).slice(0, 5);
  if (ya) ys[4] = ys[r.i(0, 3)]; else xs[r.p([1, 2, 3, 4])] = 0;
  if (!ya) { const k = xs.indexOf(0); xs[k] = xs[k - 1]; }
  const k = xs.findIndex((x, j) => j && x === xs[j - 1]);
  return gxQ('fungsi', 'Jadual menunjukkan hubungan antara <i>x</i> dengan <i>y</i>. Adakah <i>y</i> fungsi bagi <i>x</i>? Berikan sebab untuk jawapan anda.', ya ? 'Ya. Setiap nilai <i>x</i> dipadankan dengan hanya satu nilai <i>y</i>.' : `Bukan. Apabila <i>x</i> = ${xs[k]}, terdapat dua nilai <i>y</i>, iaitu ${ys[k - 1]} dan ${ys[k]}.`, ['Periksa sama ada terdapat nilai <i>x</i> yang berulang dengan nilai <i>y</i> yang berlainan.', ya ? `Semua nilai <i>x</i> berlainan. Nilai <i>y</i> = ${ys[4]} boleh berulang kerana hubungan banyak kepada satu juga ialah fungsi.` : `Nilai <i>x</i> = ${xs[k]} berulang.`], gxTabFig(xs, ys));
};
GX.nilaiF = r => { const F = gxLin(r.p([2, 3, 4, 5, -2, -3]), gxNz(r, -9, 9)); const [k, m] = [r.i(2, 7), r.i(-5, -1)]; return gxQ('fungsi', gxJ(`Diberi fungsi ${GXFX} = ${gxE(F)}. Cari nilai`, `<i>f</i>(${k})`, `<i>f</i>(${gxN(m)})`), gxA(gxN(gxV(F, k)), gxN(gxV(F, m))), [`Gantikan <i>x</i> dengan nilai yang diberi.`, gxSub(F, k, `<i>f</i>(${k})`), gxSub(F, m, `<i>f</i>(${gxN(m)})`)]); };
GX.mesin = r => {
  const a = r.i(2, 6), b = r.i(1, 9), k = r.i(2, 9), t = r.i(0, 3), M = [
    [`mendarab setiap input dengan ${a}, kemudian menambah ${b}`, [`× ${a}`, `+ ${b}`], [`${k} × ${a} = ${k * a}`, `${k * a} + ${b} = ${k * a + b}`], k * a + b, gxE(gxLin(a, b))],
    [`mendarab setiap input dengan ${a}, kemudian menolak ${b}`, [`× ${a}`, `− ${b}`], [`${k} × ${a} = ${k * a}`, `${k * a} − ${b} = ${gxN(k * a - b)}`], k * a - b, gxE(gxLin(a, -b))],
    [`menambah ${b} kepada setiap input, kemudian mendarab hasilnya dengan ${a}`, [`+ ${b}`, `× ${a}`], [`${k} + ${b} = ${k + b}`, `${k + b} × ${a} = ${(k + b) * a}`], (k + b) * a, `${a}(<i>x</i> + ${b})`],
    [`mengkuasaduakan setiap input, kemudian menambah ${b}`, ['kuasa dua', `+ ${b}`], [`${k}² = ${k * k}`, `${k * k} + ${b} = ${k * k + b}`], k * k + b, `<i>x</i>² + ${b}`]][t];
  return gxQ('fungsi', gxJ(`Sebuah mesin fungsi ${M[0]}.`, `Cari output apabila input ialah ${k}.`, 'Jika input ialah <i>x</i>, tulis outputnya dalam bentuk <i>f</i>(<i>x</i>).'), gxA(gxN(M[3]), `${GXFX} = ${M[4]}`), M[2].concat([`Ikut langkah yang sama bagi input <i>x</i>: ${GXFX} = ${M[4]}`]), gxMachFig(k, M[1]));
};
const GXBS = [
  r => { const h = r.p([2, 3, 4, 5]); return [`Harga sebiji kelapa muda ialah RM${h}. Jumlah bayaran, <i>B</i> ringgit, dikira berdasarkan bilangan kelapa muda yang dibeli, <i>n</i>.`, 'B', 'n', `<i>B</i> = ${h}<i>n</i>`]; },
  () => ['Perimeter sebuah segi empat sama, <i>P</i> cm, ialah empat kali panjang sisinya, <i>s</i> cm.', 'P', 's', '<i>P</i> = 4<i>s</i>'],
  () => ['Luas sebuah bulatan, <i>L</i> cm², ialah hasil darab π dengan kuasa dua jejarinya, <i>j</i> cm.', 'L', 'j', '<i>L</i> = π<i>j</i>²'],
  () => ['Isi padu sebuah kubus, <i>V</i> cm³, ialah kuasa tiga bagi panjang sisinya, <i>s</i> cm.', 'V', 's', '<i>V</i> = <i>s</i>³'],
  r => { const v = r.p([60, 70, 80, 90]); return [`Sebuah kereta bergerak dengan laju seragam ${v} km/j. Jarak yang dilaluinya, <i>d</i> km, bergantung pada masa, <i>t</i> jam.`, 'd', 't', `<i>d</i> = ${v}<i>t</i>`]; },
  r => { const v = r.p([8, 10, 12, 15]); return [`Kamal bekerja sambilan di sebuah kedai buku dengan upah RM${v} sejam. Jumlah upahnya, <i>U</i> ringgit, bergantung pada bilangan jam dia bekerja, <i>j</i>.`, 'U', 'j', `<i>U</i> = ${v}<i>j</i>`]; },
  r => { const v = r.p([6, 8, 9, 12]); return [`Air mengalir ke dalam sebuah tangki pada kadar ${v} liter seminit. Isi padu air di dalam tangki itu selepas <i>m</i> minit ialah <i>V</i> liter.`, 'V', 'm', `<i>V</i> = ${v}<i>m</i>`]; }
];
GX.bersandar = (r, i) => { const [c, y, x, e] = GXBS[i == null ? r.i(0, GXBS.length - 1) : [2, 0, 4, 3][i % 4]](r); return gxQ('fungsi', gxJ(c, 'Nyatakan pemboleh ubah bersandar dan pemboleh ubah tak bersandar.', `Tulis hubungan antara <i>${y}</i> dengan <i>${x}</i>.`), gxA(`Pemboleh ubah bersandar: <i>${y}</i><br>Pemboleh ubah tak bersandar: <i>${x}</i>`, e), [`Nilai <i>${y}</i> berubah apabila nilai <i>${x}</i> berubah.`, `Maka, <i>${y}</i> ialah pemboleh ubah bersandar dan <i>${x}</i> ialah pemboleh ubah tak bersandar.`, e]); };

/* =================== 8.1 · sederhana =================== */
const gxTitik = (pts, o) => gxG(Object.assign({ x0: 0, x1: 7, y0: 0, y1: 7, pts: pts.map(([x, y]) => ({ x, y })) }, o));
GX.grafF = (r, i) => {
  const t = gxIt(r, i, ['bs', 'sb', 'ss', 'bb']), sk = r.p([[1, 1], [1, 5], [1, 2], [2, 1]]), n = t === 'sb' || t === 'bb' ? 3 : 4, X = gxShuf(r, gxRange(1, 6)).slice(0, n).sort((a, b) => a - b), Y = gxShuf(r, gxRange(1, 6)); let p;
  if (t === 'ss') p = X.map((x, k) => [x, Y[k]]); if (t === 'bs') p = X.map((x, k) => [x, k === 3 ? Y[r.i(0, 1)] : Y[k]]);
  if (t === 'sb') p = [...X.map((x, k) => [x, Y[k]]), [X[r.i(0, 2)], Y[3]]]; if (t === 'bb') { const k = r.i(0, 2), m = (k + 1) % 3; p = [...X.map((x, q) => [x, Y[q]]), [X[k], Y[m]]]; }
  p = p.map(([x, y]) => [x * sk[0], y * sk[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const P = gxUniq(p.map(q => q[0])), Q = gxUniq(p.map(q => q[1])), inf = gxInfo({ P, Q, pairs: p.map(q => [P.indexOf(q[0]), Q.indexOf(q[1])]) });
  return gxQ('fungsi', gxJ('Graf menunjukkan satu hubungan antara <i>x</i> dengan <i>y</i>.', 'Tulis semua pasangan tertib bagi hubungan itu.', 'Tentukan sama ada hubungan itu ialah fungsi atau bukan fungsi. Berikan sebab untuk jawapan anda.'), gxA(p.map(q => gxP(...q)).join(', '), gxFn(inf)), ['Baca koordinat setiap titik pada graf.', ...inf.why], gxTitik(p, { x1: 7 * sk[0], y1: 7 * sk[1], lx: sk[0], ly: sk[1] }));
};
GX.domGraf = r => {
  const X = gxShuf(r, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]).slice(0, 4), Y = gxShuf(r, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]).slice(0, 4), p = X.map((x, k) => [x, Y[k]]); if (r.i(0, 1)) p[3][1] = p[0][1]; p.sort((a, b) => a[0] - b[0]);
  return gxQ('fungsi', 'Graf menunjukkan satu fungsi. Nyatakan domain dan julat bagi fungsi itu.', `Domain = ${gxSet(gxUniq(p.map(q => q[0])))}<br>Julat = ${gxSet(gxUniq(p.map(q => q[1])))}`, [`Pasangan tertib: ${p.map(q => gxP(...q)).join(', ')}`, 'Domain ialah semua koordinat-<i>x</i> dan julat ialah semua koordinat-<i>y</i>.'], gxTitik(p, { x0: -6, x1: 6, y0: -6, y1: 6, H: 330 }));
};
const GXWK = [
  { P: [1, 2, 3, 4], F: gxLin(1, 5), s: 'tambah 5' }, { P: [9, 11, 14, 16], F: gxLin(1, -7), s: 'tolak 7' }, { P: [1, 2, 3, 4, 5], F: gxLin(6, 0), s: 'darab 6' }, { P: [2, 3, 4, 5], F: { T: [[1, 2]] }, s: 'kuasa dua' }, { P: [0, 1, 2, 3], F: { T: [[1, 3]] }, s: 'kuasa tiga' }, { P: [1, 2, 3, 4, 5], F: gxLin(8, 0), s: 'darab 8' }, { P: [10, 12, 15, 20], F: gxLin(1, -8), s: 'tolak 8' }, { P: [1, 3, 5, 7], F: gxLin(1, 4), s: 'tambah 4' }];
GX.wakil = (r, i) => {
  const { P, F, s } = gxIt(r, i == null ? i : [3, 1, 2, 4][i % 4], GXWK), Q = P.map(x => gxV(F, x)), [A, B] = r.p([['P', 'Q'], ['A', 'B'], ['S', 'T'], ['M', 'N']]), mx = Math.max(...Q), ly = mx <= 12 ? 2 : mx <= 30 ? 5 : 10, lx = P[P.length - 1] > 8 ? 2 : 1;
  return gxQ('fungsi', gxJ(`Diberi set <i>${A}</i> = ${gxSet(P)} dan set <i>${B}</i> = ${gxSet(Q)}. Hubungan dari set <i>${A}</i> kepada set <i>${B}</i> ialah ‘${s}’. Wakilkan fungsi itu dengan menggunakan`, 'pasangan tertib,', 'jadual,', 'graf,', 'persamaan.'), gxA(`{${P.map((x, k) => gxP(x, Q[k])).join(', ')}}`, `<i>${A}</i>: ${P.join(', ')}<br><i>${B}</i>: ${Q.join(', ')}`, 'Rujuk rajah.', `${GXFX} = ${gxE(F)}`), P.slice(0, 3).map((x, k) => `${gxN(x)} dipetakan kepada ${gxN(Q[k])}`).concat(['Plot setiap pasangan tertib pada satah Cartes. Titik tidak disambungkan.']), '', gxTitik(P.map((x, k) => [x, Q[k]]), { x1: Math.ceil((P[P.length - 1] + .5) / lx) * lx, y1: Math.ceil((mx + ly * .3) / ly) * ly, lx, ly, gy: ly / (ly === 2 ? 2 : 5) }));
};
GX.persamaan = (r, i) => {
  const kuad = i == null ? r.i(0, 3) === 0 : i % 3 === 2, F = kuad ? { T: [[1, 2], [r.p([0, 1, 2, 3, -1]), 0]] } : r.p([() => gxLin(1, gxNz(r, -4, 9)), () => gxLin(r.i(2, 7), 0), () => gxLin(r.i(2, 5), gxNz(r, -1, 5))])(), P = F.T[0][0] === 1 && !kuad && F.T[1][0] < 0 ? [5, 6, 8, 9] : [1, 2, 3, 4], Q = P.map(x => gxV(F, x));
  const [a, b] = [F.T[0][0], (F.T[1] || [0])[0]], w = kuad ? P.map((x, k) => `${Q[k]} = ${x}²${b ? (b < 0 ? ` − ${-b}` : ` + ${b}`) : ''}`) : P.map((x, k) => `${Q[k]} = ${a === 1 ? '' : a + ' × '}${x}${b ? (b < 0 ? ` − ${-b}` : ` + ${b}`) : ''}`), jad = r.i(0, 1);
  return gxQ('fungsi', (jad ? 'Jadual menunjukkan satu fungsi yang memetakan <i>x</i> kepada <i>y</i>.' : `Satu fungsi diwakili oleh set pasangan tertib {${P.map((x, k) => gxP(x, Q[k])).join(', ')}}.`) + `<br>Tulis fungsi itu dengan menggunakan tatatanda ${GXFX}.`, `${GXFX} = ${gxE(F)}`, ['Cari hubungan yang sama antara setiap objek dengan imejnya.', ...w, `Maka, ${GXFX} = ${gxE(F)}.`], jad ? gxTabFig(P, Q) : '');
};
GX.cariObjek = r => {
  const kuad = r.i(0, 3) === 0; if (kuad) { const s = r.i(2, 7), c = gxNz(r, -6, 9), v = s * s + c; return gxQ('fungsi', `Diberi fungsi ${GXFX} = ${gxE({ T: [[1, 2], [c, 0]] })}. Cari dua objek yang mempunyai imej ${gxN(v)}.`, `${s} dan −${s}`, [`${gxE({ T: [[1, 2], [c, 0]] })} = ${gxN(v)}`, `<i>x</i>² = ${s * s}`, `<i>x</i> = ${s} atau <i>x</i> = −${s}`, `Semak: ${s}² = ${s * s} dan (−${s})² = ${s * s}`]); }
  const a = r.p([2, 3, 4, 5, 6, -2, -3]), b = gxNz(r, -9, 9), k = gxNz(r, -5, 8), F = gxLin(a, b), v = gxV(F, k);
  return gxQ('fungsi', `Diberi fungsi ${GXFX} = ${gxE(F)}. Cari objek yang mempunyai imej ${gxN(v)}.`, gxN(k), [`${gxE(F)} = ${gxN(v)}`, `${gxN(a)}<i>x</i> = ${gxN(v)} ${b < 0 ? '+' : '−'} ${Math.abs(b)} = ${gxN(v - b)}`, `<i>x</i> = ${gxN(v - b)} ÷ ${gxPar(a)} = ${gxN(k)}`]);
};
GX.silap81 = (r, i) => {
  const t = i == null ? r.i(0, 4) : [0, 4, 2, 3, 1][i % 5], N = r.p(GXNAMA), T = ` Adakah ${N} betul? Berikan sebab untuk jawapan anda.`;
  if (t === 0) { const rel = gxRel(r, 'bs'), inf = gxInfo(rel); return gxQ('fungsi', `Diberi set pasangan tertib ${gxPairs(rel)}.<br>${N} mengatakan set itu bukan fungsi kerana ada objek yang mempunyai imej yang sama.${T}`, 'Tidak betul. Set itu ialah fungsi kerana setiap objek mempunyai hanya satu imej.', [inf.wR, 'Hubungan banyak kepada satu juga ialah fungsi.']); }
  if (t === 1) { const rel = gxRel(r, 'sb'), inf = gxInfo(rel); return gxQ('fungsi', `Diberi set pasangan tertib ${gxPairs(rel)}.<br>${N} mengatakan set itu ialah fungsi kerana semua imejnya berlainan.${T}`, `Tidak betul. ${inf.wD} Maka, set itu bukan fungsi.`, ['Bagi suatu fungsi, setiap objek mesti mempunyai hanya satu imej.', inf.wD]); }
  if (t === 2) { let rel; do rel = gxRel(r, r.p(['ss', 'bs'])); while (gxUniq(rel.pairs.map(p => p[1])).length === rel.Q.length); const J = gxUniq(rel.pairs.map(p => rel.Q[p[1]])); return gxQ('fungsi', `Gambar rajah menunjukkan satu fungsi. ${N} menulis julat fungsi itu sebagai ${gxSet(rel.Q)}.${T}`, `Tidak betul. Julat fungsi itu ialah ${gxSet(J)}.`, [`${gxSet(rel.Q)} ialah kodomain.`, `${gxDan(rel.Q.filter(v => !J.includes(v)).map(gxN))} bukan imej bagi mana-mana objek.`, `Maka, julat = ${gxSet(J)}.`], gxArrowFig(rel.P, rel.Q, rel.pairs)); }
  if (t === 3) { const k = r.i(2, 6), c = r.i(1, 9), F = { T: [[1, 2], [c, 0]] }; return gxQ('fungsi', `Diberi fungsi ${GXFX} = ${gxE(F)}. ${N} mengira <i>f</i>(−${k}) seperti berikut.<br><i>f</i>(−${k}) = −${k * k} + ${c} = ${gxN(c - k * k)}<br>Adakah pengiraan ${N} betul? Berikan sebab untuk jawapan anda.`, `Tidak betul. (−${k})² = ${k * k}, bukan −${k * k}.<br><i>f</i>(−${k}) = ${k * k + c}`, [`(−${k})² = (−${k}) × (−${k}) = ${k * k}`, gxSub(F, -k, `<i>f</i>(−${k})`)]); }
  const rel = gxRel(r, 'ss'); return gxQ('fungsi', `Diberi set pasangan tertib ${gxPairs(rel)}.<br>${N} mengatakan set itu ialah fungsi satu kepada satu.${T}`, 'Betul. Setiap objek mempunyai hanya satu imej dan semua imejnya berlainan.', [`Objek: ${rel.pairs.map(p => rel.P[p[0]]).join(', ')}`, `Imej: ${rel.pairs.map(p => rel.Q[p[1]]).join(', ')}`]);
};
GX.fBukan = (r, i) => {
  const t = i == null ? r.i(0, 3) : i % 4; let F, k, m;
  if (t === 0) { F = { T: [[r.p([1, 2, 3, -1, -2]), 2], [gxNz(r, -9, 9), 0]] }; [k, m] = [r.i(2, 4), -r.i(1, 5)]; } if (t === 1) { F = { T: [[r.p([1, 2, -1]), 3], [gxNz(r, -9, 9), 0]] }; [k, m] = [r.i(2, 3), -r.i(1, 3)]; }
  if (t === 2) { const a = r.p([12, 24, 36, -12, -24]), d = [2, 3, 4, 6]; F = { rec: a }; k = r.p(d); do m = -r.p(d); while (m === -k); } if (t === 3) { F = { T: [[1, 2], [gxNz(r, -5, 5), 1], [gxNz(r, -6, 6), 0]] }; [k, m] = [r.i(2, 5), -r.i(1, 4)]; }
  return gxQ('fungsi', gxJ(`Diberi fungsi ${GXFX} = ${gxE(F)}. Cari nilai`, `<i>f</i>(${k})`, `<i>f</i>(${gxN(m)})`), gxA(gxN(gxV(F, k)), gxN(gxV(F, m))), [gxSub(F, k, `<i>f</i>(${k})`), gxSub(F, m, `<i>f</i>(${gxN(m)})`)]);
};

/* =================== 8.1 · sukar =================== */
const GXK1 = [
  r => { const [a, b, m] = r.p([[3, 2, 11], [2, 1, 6], [4, 3, 16], [5, 2, 13]]), xs = gxRange(1, 7), ys = xs.map(x => Math.min(m, a + b * (x - 1))); return { q: gxJ(`Bayaran letak kereta di sebuah pusat beli-belah ialah RM${a} bagi jam pertama dan RM${b} bagi setiap jam yang berikutnya. Bayaran maksimum dalam sehari ialah RM${m}.`, 'Lengkapkan jadual.', 'Adakah bayaran itu fungsi bagi masa? Berikan sebab untuk jawapan anda.', 'Nyatakan jenis hubungan antara masa dengan bayaran itu.'), ans: gxA(xs.map((x, i) => `${x} jam: RM${ys[i]}`).join(', '), 'Ya. Setiap tempoh masa mempunyai hanya satu bayaran.', 'Hubungan banyak kepada satu'), work: [`Bayaran bertambah RM${b} setiap jam sehingga mencapai RM${m}.`, `${xs.filter((x, i) => ys[i] === m).join(', ').replace(/, (\d)$/, ' dan $1')} jam mempunyai bayaran yang sama, iaitu RM${m}.`], fig: gxTabFig(xs, ys.map((y, i) => (i ? '' : y)), { x: 'Masa (jam)', y: 'Bayaran (RM)', hw: 112 }), figAns: gxTabFig(xs, ys, { x: 'Masa (jam)', y: 'Bayaran (RM)', hw: 112 }) }; },
  r => { const [t, h, k, v] = r.p([['kumpulan darah lima orang murid', 'Kumpulan darah', 'kumpulan darah', ['O', 'A', 'O', 'B', 'AB']], ['rumah sukan lima orang murid', 'Rumah sukan', 'rumah sukan', ['Merah', 'Biru', 'Hijau', 'Merah', 'Kuning']], ['bulan kelahiran lima orang murid', 'Bulan kelahiran', 'bulan kelahiran', ['Mac', 'Julai', 'Ogos', 'Mac', 'Mei']], ['kelab yang disertai oleh lima orang murid', 'Kelab', 'kelab', ['Robotik', 'Catur', 'Seni', 'Catur', 'Kebudayaan']]]), nm = gxShuf(r, ['Alia', 'Bala', 'Chong', 'Dania', 'Elvis', 'Farid', 'Gita']).slice(0, 5).sort(), u = v.find((x, i) => v.indexOf(x) !== i), dua = nm.filter((_, i) => v[i] === u); return { q: gxJ(`Jadual menunjukkan ${t}.`, `Adakah hubungan daripada murid kepada ${k} itu fungsi? Berikan sebab untuk jawapan anda.`, `Jika hubungan itu ditulis daripada ${k} kepada murid, adakah hubungan itu masih fungsi? Berikan sebab untuk jawapan anda.`), ans: gxA(`Ya. Setiap murid dipadankan dengan hanya satu ${k}.`, `Bukan. ${u} dipadankan dengan dua orang murid, iaitu ${gxDan(dua)}.`), work: [`Murid kepada ${k}: banyak kepada satu.`, `${wcap(k)} kepada murid: satu kepada banyak.`], fig: `<table class="jd"><thead><tr><th>Murid</th><th>${h}</th></tr></thead><tbody>${nm.map((n, i) => `<tr><td>${n}</td><td>${v[i]}</td></tr>`).join('')}</tbody></table>` }; },
  r => { const [c, d] = r.p([[25, 30], [35, 40], [15, 20], [40, 15], [10, 35]]), f = x => x * 9 / 5 + 32; return { q: gxJ(`Suhu dalam darjah Celsius, <i>x</i>, boleh ditukar kepada suhu dalam darjah Fahrenheit dengan menggunakan fungsi ${GXFX} = ${fr(9, 5)}<i>x</i> + 32.`, `Tukarkan ${c} °C kepada darjah Fahrenheit.`, `Suhu di sebuah bandar ialah ${f(d)} °F. Berapakah suhu itu dalam darjah Celsius?`), ans: gxA(`${f(c)} °F`, `${d} °C`), work: [`<i>f</i>(${c}) = ${fr(9, 5)} × ${c} + 32 = ${c * 9 / 5} + 32 = ${f(c)}`, `${fr(9, 5)}<i>x</i> + 32 = ${f(d)}`, `${fr(9, 5)}<i>x</i> = ${f(d) - 32}`, `<i>x</i> = ${f(d) - 32} × ${fr(5, 9)} = ${d}`] }; },
  r => { const [a, b, c, k, p] = r.p([[2, 4, 6, 8, [5, 7, 9, 11]], [1, 3, 7, 5, [4, 6, 8, 12]], [3, 5, 8, 10, [2, 6, 4, 14]], [2, 5, 9, 7, [10, 8, 6, 4]]]); return { q: gxJ(`Diberi set pasangan tertib <i>A</i> = {(${a}, ${p[0]}), (${b}, ${p[1]}), (<i>k</i>, ${p[2]}), (${c}, ${p[3]})}.`, 'Nyatakan semua nilai <i>k</i> yang menjadikan <i>A</i> bukan fungsi.', `Jika <i>k</i> = ${k}, nyatakan jenis hubungan bagi set <i>A</i>.`), ans: gxA(gxDan([a, b, c]), 'Hubungan satu kepada satu'), work: ['<i>A</i> bukan fungsi jika satu objek mempunyai lebih daripada satu imej.', `Hal ini berlaku apabila <i>k</i> sama dengan objek lain, iaitu ${gxAtau([a, b, c])}.`, `Apabila <i>k</i> = ${k}, semua objek berlainan dan semua imej berlainan.`] }; },
  r => { const [a, b, m, k] = r.p([[5, 4, 3, 6], [4, -3, 5, 8], [3, 7, 4, 9], [6, -5, 2, 5], [-2, 15, 4, 9]]), F = gxLin(a, b), v = gxV(F, m), w = gxV(F, k); return { q: gxJ(`Diberi fungsi ${GXFX} = <i>px</i> ${b < 0 ? '−' : '+'} ${Math.abs(b)} dan <i>f</i>(${m}) = ${gxN(v)}.`, 'Cari nilai <i>p</i>.', `Seterusnya, cari objek yang mempunyai imej ${gxN(w)}.`), ans: gxA(`<i>p</i> = ${gxN(a)}`, `<i>x</i> = ${k}`), work: [`${m}<i>p</i> ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${gxN(v)}`, `${m}<i>p</i> = ${gxN(v - b)}, maka <i>p</i> = ${gxN(a)}`, `${gxE(F)} = ${gxN(w)}`, `${gxN(a)}<i>x</i> = ${gxN(w - b)}, maka <i>x</i> = ${k}`] }; },
  r => { const [n, m, z] = r.p([[8, 11, 600], [6, 9, 800], [10, 13, 1000], [7, 12, 500]]), S = x => (x - 2) * 180; return { q: gxJ(`Jumlah sudut pedalaman sebuah poligon yang mempunyai <i>n</i> sisi, dalam darjah, diwakili oleh fungsi <i>f</i>(<i>n</i>) = 180(<i>n</i> − 2).`, `Cari <i>f</i>(${n}).`, `Jumlah sudut pedalaman sebuah poligon ialah ${gxN(S(m))}°. Berapakah bilangan sisi poligon itu?`, `Bolehkah ${gxN(z)} menjadi imej bagi fungsi itu? Berikan sebab untuk jawapan anda.`), ans: gxA(gxN(S(n)), `${m} sisi`, `Tidak boleh. Bilangan sisi, <i>n</i>, yang diperoleh bukan nombor bulat.`), work: [`<i>f</i>(${n}) = 180(${n} − 2) = 180 × ${n - 2} = ${gxN(S(n))}`, `<i>n</i> − 2 = ${gxN(S(m))} ÷ 180 = ${m - 2}, maka <i>n</i> = ${m}`, `${gxN(z)} ÷ 180 = ${gx2(z / 180)} (betul kepada dua tempat perpuluhan), bukan nombor bulat.`] }; },
  r => { const P = r.p([[-3, -2, 1, 2], [-5, -3, 2, 3], [-4, -1, 1, 3], [-6, -4, 4, 5]]), Q = gxUniq(P.map(x => x * x)), s = P.find(x => x > 0 && P.includes(-x)); return { q: gxJ(`Gambar rajah menunjukkan fungsi ${GXFX} = <i>x</i>².`, 'Nyatakan jenis fungsi itu.', 'Satu objek perlu dikeluarkan supaya fungsi itu menjadi fungsi satu kepada satu. Nyatakan semua objek yang mungkin dikeluarkan.'), ans: gxA('Fungsi banyak kepada satu', `−${s} atau ${s}`), work: [`(−${s})² = ${s * s} dan ${s}² = ${s * s}`, `Objek −${s} dan ${s} mempunyai imej yang sama.`, 'Jika salah satu objek itu dikeluarkan, setiap imej hanya mempunyai satu objek.'], fig: gxArrowFig(P, Q, P.map((x, i) => [i, Q.indexOf(x * x)]), { A: 'x', B: 'f(x)' }) }; },
  r => { const [P, Q] = r.p([[[2, 4, 6, 8], [1, 3]], [[1, 3, 5, 7], [2, 4, 6]], [[5, 10, 15, 20], [0, 1]], [[3, 6, 9, 12], [1, 2, 3]]]); return { q: gxJ(`Satu fungsi mempunyai domain ${gxSet(P)} dan julat ${gxSet(Q)}.`, 'Tulis satu set pasangan tertib yang mungkin bagi fungsi itu.', 'Bolehkah fungsi itu menjadi fungsi satu kepada satu? Berikan sebab untuk jawapan anda.'), ans: gxA(`Contoh: {${P.map((x, i) => gxP(x, Q[Math.min(i, Q.length - 1)])).join(', ')}}<br>(Terima jawapan lain yang betul.)`, `Tidak boleh. Terdapat ${P.length} objek tetapi hanya ${Q.length} imej, jadi ada objek yang berkongsi imej yang sama.`), work: ['Setiap objek mesti mempunyai hanya satu imej.', `Semua unsur dalam ${gxSet(Q)} mesti digunakan sebagai imej.`] }; },
  r => { const [a, b, h, kata] = r.p([[2, 3, 'E', 'BUKU'], [3, 1, 'H', 'GURU'], [2, 5, 'J', 'PADI'], [3, 2, 'F', 'IKAN']]), n = c => c.charCodeAt(0) - 64, F = gxLin(a, b), kod = [...kata].map(c => gxV(F, n(c))); return { q: gxJ(`${r.p(GXNAMA)} mencipta kod rahsia. Huruf A hingga Z diwakili oleh nombor 1 hingga 26 mengikut susunan. Setiap nombor <i>x</i> kemudian ditukar kepada kod ${GXFX} = ${gxE(F)}.`, `Cari kod bagi huruf ${h}.`, `Kod bagi satu perkataan ialah ${kod.join(', ')}. Apakah perkataan itu?`), ans: gxA(gxN(gxV(F, n(h))), kata), work: [`${h} ialah huruf ke-${n(h)}, maka ${gxSub(F, n(h), `<i>f</i>(${n(h)})`)}`, `Cari objek bagi setiap kod: <i>x</i> = (kod − ${b}) ÷ ${a}`, ...[...new Set(kata)].map(c => `(${gxV(F, n(c))} − ${b}) ÷ ${a} = ${n(c)}, iaitu huruf ${c}`)] }; },
  r => { const [P, k, z] = r.p([[20, 6, 12], [24, 7, 15], [30, 9, 16], [36, 10, 20]]), h = P / 2; return { q: gxJ(`Perimeter sebuah segi empat tepat ialah ${P} cm. Panjangnya ialah <i>x</i> cm dan lebarnya ialah ${GXFX} cm.`, `Tulis ${GXFX} dalam sebutan <i>x</i>.`, `Cari <i>f</i>(${k}) dan terangkan maksudnya.`, `Mengapakah ${z} tidak boleh menjadi objek bagi fungsi itu?`), ans: gxA(`${GXFX} = ${h} − <i>x</i>`, `<i>f</i>(${k}) = ${h - k}. Apabila panjang ialah ${k} cm, lebarnya ialah ${h - k} cm.`, `<i>f</i>(${z}) = ${gxN(h - z)}. Lebar tidak boleh bernilai negatif.`), work: [`2(<i>x</i> + lebar) = ${P}, maka <i>x</i> + lebar = ${h}`, `Lebar = ${h} − <i>x</i>`, `<i>f</i>(${k}) = ${h} − ${k} = ${h - k}`, `<i>f</i>(${z}) = ${h} − ${z} = ${gxN(h - z)}`] }; }
];
const gxCerita = (A, r, i) => { const o = A[i == null ? r.i(0, A.length - 1) : i % A.length](r); return gxQ('cerita', o.q, o.ans, o.work, o.fig, o.figAns, o.kind); };
GX.k81 = (r, i) => gxCerita(GXK1, r, i);

/* =================== 8.2 · mudah =================== */
const gxJul = (a, b) => `${gxN(a)} ≤ ${X_} ≤ ${gxN(b)}`;
// jadual dengan n petak kosong (r memilih kedudukan)
function gxJad(r, F, xs, n) {
  const dp = xs.some(x => Math.abs(gx2(gxV(F, x)) - gxV(F, x)) > 1e-9), ys = xs.map(x => gx2(gxV(F, x))), ks = gxShuf(r, xs.map((_, i) => i)).slice(0, n).sort((a, b) => a - b);
  return { xs, ys, ks, dp, fig: gxTabFig(xs, ys.map((y, i) => (ks.includes(i) ? '' : y))), figAns: gxTabFig(xs, ys, { baru: ks }), ans: ks.map(i => `Apabila ${X_} = ${gxN(xs[i])}, ${Y_} = ${gxN(ys[i])}`).join('<br>'), work: ks.map(i => gxAp(F, xs[i])) };
}
const GXDP = '<br>Berikan jawapan betul kepada dua tempat perpuluhan jika perlu.';
const gxLengkap = (r, F, xs, n) => { const J = gxJad(r, F, xs, n); return gxQ('graf', `Lengkapkan jadual nilai bagi fungsi ${Y_} = ${gxE(F)}.${J.dp ? GXDP : ''}`, J.ans, J.work, J.fig, J.figAns); };
GX.jadLin = r => { const [lo, hi] = r.p([[0, 4], [-2, 2], [-2, 3], [-3, 2], [-1, 4]]); return gxLengkap(r, gxLin(r.p([2, 3, 4, 5, -1, -2, -3]), gxNz(r, -6, 8)), gxRange(lo, hi), 3); };
GX.jadKuad = r => gxLengkap(r, { T: [[r.p([1, 2, 3, -1, -2]), 2], [r.p([0, 0, -5, -3, -1, 2, 4, 6]), 0]] }, r.p([[0, 1, 2, 3, 4], [-2, -1, 0, 1, 2], [-3, -2, -1, 0, 1, 2]]), 3);
function gxPersF(r, j) {
  if (j === 'lin') return r.p([() => gxLin(gxNz(r, -5, 5), gxNz(r, -9, 9)), () => ({ T: [[r.i(1, 9), 0], [-r.i(1, 5), 1]] }), () => gxLin(r.i(2, 7), 0)])();
  if (j === 'kuad') return r.p([() => ({ T: [[gxNz(r, -3, 3), 2], [gxNz(r, -9, 9), 0]] }), () => ({ T: [[r.i(1, 9), 0], [-1, 2]] }), () => ({ T: [[1, 2], [gxNz(r, -5, 5), 1], [gxNz(r, -6, 6), 0]] })])();
  if (j === 'kub') return r.p([() => ({ T: [[gxNz(r, -3, 3), 3], [gxNz(r, -9, 9), 0]] }), () => ({ T: [[r.i(1, 9), 0], [-r.i(1, 2), 3]] })])();
  return r.p([() => ({ rec: r.p([2, 3, 4, 5, 6, 8, 10, -2, -4, -6]) }), () => ({ rec: r.p([12, 18, 20, -8, -12]) }), () => ({ r2: r.p([1, 2, 3, 4, 6]) })])();
}
const GXJK = ['lin', 'kuad', 'kub', 'sal'];
GX.jenisPers = r => { const js = gxShuf(r, GXJK), F = js.map(j => gxPersF(r, j)); return gxQ('graf', gxJ('Nyatakan sama ada setiap fungsi berikut ialah fungsi linear, fungsi kuadratik, fungsi kubik atau fungsi salingan.', ...F.map(f => `${Y_} = ${gxE(f)}`)), gxA(...js.map(j => GXJN[j])), js.map((j, i) => `(${'abcd'[i]}) ${GXJN[j]} kerana ${GXJW[j]}.`)); };
function gxShapeF(r, j) {
  const B = { x0: -4, x1: 4, y0: -6, y1: 6 };
  if (j === 'lin') return Object.assign({ F: gxLin(r.p([1, 2, -1, -2]), gxNz(r, -3, 3)) }, B);
  if (j === 'kuad') { const a = r.p([1, -1]); return Object.assign({ F: { T: [[a, 2], [a > 0 ? r.i(-5, -1) : r.i(1, 5), 0]] } }, B); }
  if (j === 'kub') return { F: { T: [[r.p([1, -1]), 3], [gxNz(r, -2, 2), 0]] }, x0: -3, x1: 3, y0: -8, y1: 8, ly: 2 };
  return Object.assign({ F: r.p([0, 1, 2]) ? { rec: r.p([2, 3, 4, 6, -2, -3, -4, -6]) } : { r2: r.p([1, 2, 4]) } }, B);
}
const gxShapeFig = G => gxG(Object.assign({}, G, { L: [{ F: G.F }] }));
GX.jenisGraf = (r, i) => {
  const j = gxIt(r, i, ['kuad', 'sal', 'kub', 'lin']), G = gxShapeF(r, j), set = gxShuf(r, GXJK), Fs = set.map(k => (k === j ? G.F : gxShapeF(r, k).F)), jw = set.indexOf(j);
  return gxQ('graf', gxJ(`Gambar rajah menunjukkan graf suatu fungsi.`, 'Nyatakan jenis fungsi itu.', `Antara persamaan berikut, yang manakah sepadan dengan graf itu?<br>${Fs.map(f => `${Y_} = ${gxE(f)}`).join(', &nbsp;')}`), gxA(GXJN[j], `${Y_} = ${gxE(Fs[jw])}`), [GXBW[j], `Maka, graf itu ialah graf ${GXJN[j].toLowerCase()}.`, `Hanya ${Y_} = ${gxE(Fs[jw])} ialah ${GXJN[j].toLowerCase()} kerana ${GXJW[j]}.`], gxShapeFig(G));
};
GX.skala = (r, i) => {
  const t = i == null ? r.i(0, 2) : i % 3, k = r.p([1, 2, 4, 5, 10, 20]), ax = k <= 2 ? r.p(['x', 'y']) : 'y', m = r.i(2, 6), S = `Paksi-<i>${ax}</i> suatu graf dilukis dengan skala 2 cm kepada ${k} unit.`;
  if (t === 0) return gxQ('graf', `${S}<br>Berapakah jarak, dalam cm, dari asalan <i>O</i> ke titik (${ax === 'x' ? `${m * k}, 0` : `0, ${m * k}`})?`, `${2 * m} cm`, [`${k} unit diwakili oleh 2 cm.`, `${m * k} unit = ${m * k} ÷ ${k} × 2 cm = ${2 * m} cm`]);
  if (t === 1) return gxQ('graf', `${S}<br>Satu titik pada paksi-<i>${ax}</i> positif terletak ${2 * m + 1} cm dari asalan <i>O</i>. Nyatakan koordinat titik itu.`, ax === 'x' ? gxP((2 * m + 1) * k / 2, 0) : gxP(0, (2 * m + 1) * k / 2), [`2 cm mewakili ${k} unit.`, `${2 * m + 1} cm mewakili ${2 * m + 1} ÷ 2 × ${k} = ${gxN((2 * m + 1) * k / 2)} unit.`]);
  const lo = -r.i(1, 3) * k, hi = r.i(3, 6) * k; return gxQ('graf', `Paksi-<i>${ax}</i> perlu dilukis untuk ${gxN(lo)} ≤ <i>${ax}</i> ≤ ${gxN(hi)} dengan skala 2 cm kepada ${k} unit. Hitung panjang paksi itu, dalam cm.`, `${(hi - lo) / k * 2} cm`, [`Beza nilai = ${hi} − (${gxN(lo)}) = ${hi - lo} unit`, `Panjang paksi = ${hi - lo} ÷ ${k} × 2 cm = ${(hi - lo) / k * 2} cm`]);
};
function gxKotak(F, x0, x1) { const v = gxRange(x0, x1, .5).map(x => gxV(F, x)), y0 = Math.floor(Math.min(0, ...v) - .5), y1 = Math.ceil(Math.max(0, ...v) + .5), b = y1 - y0 > 12; return { x0, x1, y0: b && y0 % 2 ? y0 - 1 : y0, y1: b && y1 % 2 ? y1 + 1 : y1, ly: b ? 2 : 1, gy: 1, H: 290, L: [{ F, t: `${gxS('y')} = ${gxE(F, true)}` }] }; }
const gxTanda = (B, p) => gxG(Object.assign({}, B, { guide: p, pts: p }));
GX.bacaLin = r => {
  const F = gxLin(r.p([1, 2, 3, -1, -2]), r.i(-3, 4)), [x0, x1] = F.T[0][0] === 3 ? [-1, 3] : [-2, 4], B = gxKotak(F, x0, x1), ks = gxShuf(r, gxRange(x0 + 1, x1 - (F.T[0][0] === 3 ? 0 : 1)).filter(x => x && gxV(F, x))).slice(0, 2), [k, m] = ks;
  return gxQ('graf', gxJ(`Gambar rajah menunjukkan graf fungsi ${Y_} = ${gxE(F)}. Berdasarkan graf, tentukan`, `nilai ${Y_} apabila ${X_} = ${gxN(k)}.`, `nilai ${X_} apabila ${Y_} = ${gxN(gxV(F, m))}.`), gxA(`${Y_} = ${gxN(gxV(F, k))}`, `${X_} = ${gxN(m)}`), [`Pada ${X_} = ${gxN(k)}, lukis garis mencancang hingga bertemu dengan graf. Kemudian, lukis garis mengufuk ke paksi-${Y_}.`, `Pada ${Y_} = ${gxN(gxV(F, m))}, lukis garis mengufuk hingga bertemu dengan graf. Kemudian, lukis garis mencancang ke paksi-${X_}.`], gxG(B), gxTanda(B, ks.map(x => ({ x, y: gxV(F, x) }))));
};
GX.titikPada = (r, i) => {
  const ya = i == null ? r.i(0, 1) : i % 2, F = r.i(0, 2) ? gxLin(r.p([2, 3, 4, -2, -3]), gxNz(r, -7, 7)) : { T: [[r.p([1, 2, -1]), 2], [gxNz(r, -7, 7), 0]] }, x = gxNz(r, -4, 5), y = gxV(F, x), q = ya ? y : y + r.p([-3, -2, 1, 2, 4]);
  return gxQ('graf', `Tentukan sama ada titik ${gxP(x, q)} terletak pada graf fungsi ${Y_} = ${gxE(F)}. Tunjukkan pengiraan anda.`, ya ? `Ya. Apabila ${X_} = ${gxN(x)}, ${Y_} = ${gxN(y)}.` : `Tidak. Apabila ${X_} = ${gxN(x)}, ${Y_} = ${gxN(y)}, bukan ${gxN(q)}.`, [gxAp(F, x), ya ? `Nilai ini sama dengan koordinat-${Y_} titik itu.` : `Nilai ini tidak sama dengan koordinat-${Y_} titik itu.`]);
};

/* =================== 8.2 · sederhana =================== */
GX.jadKub = r => gxLengkap(r, r.i(0, 1) ? { T: [[r.p([1, 2, -1]), 3], [gxNz(r, -8, 9), 0]] } : { T: [[r.i(1, 15), 0], [-1, 3]] }, r.p([[-3, -2, -1, 0, 1, 2, 3], [-2, -1, 0, 1, 2, 3]]), 4);
GX.jadSal = (r, i) => gxIt(r, i, [0, 1, 0]) ? gxLengkap(r, { r2: r.p([1, 2, 4, 6]) }, [-4, -2, -1, -0.5, 0.5, 1, 2, 4], 4) : gxLengkap(r, { rec: r.p([4, 6, 8, 12, 24, -6, -12]) }, [-4, -3, -2, -1, 1, 2, 3, 4], 4);
GX.bina = (r, i) => {
  const [F, lo, hi] = [r => [gxLin(r.p([2, 3, 4, -2, -3]), gxNz(r, -7, 7)), -3, 3], r => [{ T: [[r.p([1, 2, 3]), 2], [gxNz(r, -4, 4), 1], [gxNz(r, -7, 7), 0]] }, ...r.p([[-1, 3], [-2, 3], [-3, 2]])], r => [{ T: [[r.p([1, 2, 3, -1]), 3], [gxNz(r, -9, 9), 0]] }, -2, r.p([2, 3])]][i == null ? r.i(0, 2) : i % 3](r), xs = gxRange(lo, hi), ys = xs.map(x => gxV(F, x));
  return gxQ('graf', `Bina jadual nilai bagi fungsi ${Y_} = ${gxE(F)} untuk ${gxJul(lo, hi)}.`, xs.map((x, k) => gxP(x, ys[k])).join(', ') + '<br>Rujuk jadual.', xs.map(x => gxAp(F, x)), '', gxTabFig(xs, ys));
};
// [F, lo, hi, skala y, xs khas]
const GXLK = {
  lin: [[gxLin(2, 3), -3, 3, 2], [gxLin(3, -2), -2, 3, 2], [gxTk(5, 2), -2, 4, 2], [gxTk(4, 1), -3, 4, 1], [gxLin(4, -1), -2, 3, 5], [gxLin(2, -5), -1, 5, 2]],
  kuad: [[{ T: [[1, 2], [-5, 0]] }, -3, 3, 1], [{ T: [[6, 0], [-1, 2]] }, -3, 3, 1], [{ T: [[2, 2], [-7, 0]] }, -3, 3, 2], [{ T: [[1, 2], [2, 0]] }, -3, 3, 2]],
  kuad3: [[{ T: [[1, 2], [-4, 1], [1, 0]] }, -1, 5, 1], [{ T: [[-1, 2], [2, 1], [5, 0]] }, -2, 4, 1], [{ T: [[2, 2], [-3, 1], [-4, 0]] }, -2, 3, 2], [{ T: [[1, 2], [1, 1], [-6, 0]] }, -4, 3, 2]],
  kub: [[{ T: [[1, 3], [4, 0]] }, -3, 3, 5], [{ T: [[6, 0], [-1, 3]] }, -3, 3, 10], [{ T: [[1, 3], [-2, 0]] }, -3, 3, 5], [{ T: [[2, 3], [1, 0]] }, -2, 2, 5]],
  sal: [[{ rec: 6 }, -4, 4, 1, [-4, -3, -2, -1, 1, 2, 3, 4]], [{ rec: 8 }, -4, 4, 2, [-4, -3, -2, -1, 1, 2, 3, 4]], [{ rec: -12 }, -4, 4, 2, [-4, -3, -2, -1, 1, 2, 3, 4]], [{ rec: 2 }, -4, 4, 1, [-4, -2, -1, -0.5, 0.5, 1, 2, 4]], [{ r2: 2 }, -4, 4, 1, [-4, -2, -1, -0.5, 0.5, 1, 2, 4]]]
};
const gxSkala = (ly, lx = 1) => `skala 2 cm kepada ${lx} unit pada paksi-${X_} dan 2 cm kepada ${ly} unit pada paksi-${Y_}`;
const gxGraf = (F, lo, hi, ly, xs, extra) => { const ys = xs.map(x => gxV(F, x)); return gxG(Object.assign({ x0: Math.min(0, lo), x1: Math.max(0, hi), y0: Math.floor(Math.min(0, ...ys) / ly - .2) * ly, y1: Math.ceil(Math.max(0, ...ys) / ly + .2) * ly, ly, gx: .5, gy: ly / (ly === 1 || ly === 2 ? 2 : 5), H: 340, L: [{ F, a: lo, b: hi, t: `${gxS('y')} = ${gxE(F, true)}` }], pts: xs.map((x, k) => ({ x, y: ys[k] })) }, extra || {})); };
GX.lukis = (r, i) => {
  const j = gxIt(r, i, ['lin', 'kuad', 'kub', 'sal', 'kuad3', 'sal']), [F, lo, hi, ly, x2] = r.p(j === 'sal' && i != null ? (i % 6 === 5 ? GXLK.sal.slice(3) : GXLK.sal.slice(0, 3)) : GXLK[j]), xs = x2 || gxRange(lo, hi), J = gxJad(r, F, xs, x2 ? 4 : 3);
  return gxQ('graf', gxJ('', `Lengkapkan jadual nilai bagi fungsi ${Y_} = ${gxE(F)}.${J.dp ? ' Berikan jawapan betul kepada dua tempat perpuluhan jika perlu.' : ''}`, `Dengan menggunakan ${gxSkala(ly)}, lukis graf bagi fungsi itu untuk ${gxJul(lo, hi)}.`), `(a) ${J.ks.map(k => `${X_} = ${gxN(xs[k])}, ${Y_} = ${gxN(J.ys[k])}`).join('; ')}<br>(b) Rujuk graf.`, J.work.concat([`Plotkan titik ${xs.map((x, k) => gxP(x, J.ys[k])).join(', ')}.`, j === 'lin' ? 'Sambungkan semua titik dengan garis lurus.' : x2 ? 'Sambungkan titik di setiap bahagian dengan lengkung yang licin. Kedua-dua lengkung itu tidak menyentuh paksi.' : 'Sambungkan semua titik dengan lengkung yang licin.']), J.fig, gxGraf(F, lo, hi, ly, xs), 'lukis');
};
const GXBK = [{ T: [[1, 2], [-4, 0]] }, { T: [[1, 2], [-2, 0]] }, { T: [[1, 2], [1, 0]] }, { T: [[5, 0], [-1, 2]] }, { T: [[8, 0], [-1, 2]] }, { T: [[1, 2], [-2, 1], [-3, 0]] }, { T: [[1, 2], [-2, 1], [2, 0]] }, { T: [[-1, 2], [2, 1], [6, 0]] }];
GX.bacaKuad = r => {
  const F = r.p(GXBK), s = F.T.length === 3 ? 1 : 0, d = r.i(2, 3), v = gxV(F, s + d), B = gxKotak(F, s - 4 + (s ? 1 : 0), s + 4 - (s ? 1 : 0)), k = s + r.p([-1, 1]), A = [s - d, s + d];
  return gxQ('graf', gxJ(`Gambar rajah menunjukkan graf fungsi ${Y_} = ${gxE(F)}. Berdasarkan graf, tentukan`, `nilai ${Y_} apabila ${X_} = ${gxN(k)}.`, `nilai-nilai ${X_} apabila ${Y_} = ${gxN(v)}.`), gxA(`${Y_} = ${gxN(gxV(F, k))}`, `${X_} = ${gxN(A[0])} dan ${X_} = ${gxN(A[1])}`), [`Pada ${X_} = ${gxN(k)}, lukis garis mencancang hingga bertemu dengan graf. Baca nilai ${Y_}.`, `Lukis garis mengufuk ${Y_} = ${gxN(v)}. Garis itu bertemu dengan graf pada dua titik.`, `Dari setiap titik, lukis garis mencancang ke paksi-${X_}. Baca kedua-dua nilai ${X_}.`], gxG(B), gxTanda(B, [k, ...A].map(x => ({ x, y: gxV(F, x) }))));
};
GX.silapJad = (r, i) => {
  const t = i == null ? r.i(0, 2) : i % 3, N = r.p(GXNAMA), c = gxNz(r, -7, 8), a = r.p([1, 2]), F = t === 0 ? { T: [[a, 2], [c, 0]] } : t === 1 ? gxLin(-r.i(2, 3), c) : { T: [[1, 3], [c, 0]] }, xs = [-2, -1, 0, 1, 2, 3], k = r.i(0, 1), ys = xs.map(x => gxV(F, x)), sl = ys.slice();
  sl[k] = t === 0 ? c - a * xs[k] * xs[k] : t === 1 ? c + F.T[0][0] * -xs[k] : c - xs[k] ** 3;
  return gxQ('graf', `${N} membina jadual nilai bagi fungsi ${Y_} = ${gxE(F)}. Satu daripada nilai ${Y_} dalam jadual itu salah.<br>Kenal pasti nilai yang salah dan betulkan nilai itu.`, `Nilai ${Y_} apabila ${X_} = ${gxN(xs[k])} salah. Nilai yang betul ialah ${gxN(ys[k])}.`, [...xs.map(x => gxAp(F, x)), `Dalam jadual, ${Y_} = ${gxN(sl[k])} apabila ${X_} = ${gxN(xs[k])}. Nilai ini salah.`], gxTabFig(xs, sl), gxTabFig(xs, ys, { baru: [k] }));
};
GX.titikK = r => {
  const F = gxLin(r.p([2, 3, 4, 5, -2, -3]), gxNz(r, -9, 9)), h = gxNz(r, -4, 6), k = r.p([-3, -2, 2, 3, 4].filter(x => x !== h)), v = gxV(F, h), [a, b] = [F.T[0][0], F.T[1][0]];
  return gxQ('graf', gxJ(`Graf fungsi ${Y_} = ${gxE(F)} melalui titik <i>P</i>(${gxN(k)}, <i>r</i>) dan titik <i>Q</i>(<i>s</i>, ${gxN(v)}). Cari nilai`, '<i>r</i>,', '<i>s</i>.'), gxA(`<i>r</i> = ${gxN(gxV(F, k))}`, `<i>s</i> = ${gxN(h)}`), [`Gantikan ${X_} = ${gxN(k)}: ${gxSub(F, k, '<i>r</i>')}`, `Gantikan ${Y_} = ${gxN(v)}: ${gxE(F, false, 's')} = ${gxN(v)}`, `${gxN(a)}<i>s</i> = ${gxN(v - b)}, maka <i>s</i> = ${gxN(h)}`]);
};
// titik persilangan dua graf: [F, G, x0, x1, nilai x]
const GXSL = [
  [gxLin(2, -1), gxTk(5, 1), -1, 5, [2]], [gxLin(1, 2), gxTk(8, 2), -1, 5, [2]], [gxLin(3, -4), gxLin(1, 2), -1, 4, [3]], [gxTk(1, 1), gxLin(2, 7), -4, 3, [-2]], [gxTk(3, 2), gxLin(1, 6), -4, 3, [-1]],
  [{ T: [[1, 2], [-2, 0]] }, gxLin(1, 0), -3, 3, [-1, 2]], [{ T: [[1, 2], [-3, 0]] }, gxLin(2, 0), -3, 4, [-1, 3]], [{ T: [[6, 0], [-1, 2]] }, gxLin(1, 0), -4, 3, [-3, 2]], [{ T: [[1, 2]] }, gxLin(1, 2), -3, 3, [-1, 2]], [{ T: [[4, 0], [-1, 2]] }, gxTk(2, 1), -3, 3, [-1, 2]]];
GX.silang = (r, i) => {
  const [F, G, x0, x1, X] = r.p(i == null ? GXSL : i % 2 ? GXSL.slice(5) : GXSL.slice(0, 5)), B = gxKotak(F, x0, x1), C = gxKotak(G, x0, x1), b = Object.assign({}, B, { y0: Math.min(B.y0, C.y0), y1: Math.max(B.y1, C.y1) }), dua = X.length > 1, p = X.map(x => ({ x, y: gxV(F, x) })); if (b.y1 - b.y0 > 12) { b.ly = 2; if (b.y0 % 2) b.y0--; if (b.y1 % 2) b.y1++; }
  b.L = [B.L[0], Object.assign({}, C.L[0], { c: 'pa', dash: true })];
  return gxQ('graf', gxJ(`Gambar rajah menunjukkan graf bagi fungsi ${Y_} = ${gxE(F)} dan ${Y_} = ${gxE(G)}.`, dua ? 'Nyatakan koordinat dua titik persilangan graf itu.' : 'Nyatakan koordinat titik persilangan dua graf itu.', `Seterusnya, nyatakan ${dua ? 'nilai-nilai' : 'nilai'} ${X_} yang memuaskan persamaan ${gxE(F)} = ${gxE(G)}.`), gxA(p.map(q => gxP(q.x, q.y)).join(' dan '), X.map(x => `${X_} = ${gxN(x)}`).join(' dan ')), ['Baca koordinat titik persilangan daripada graf.', ...X.map(x => `Semak: apabila ${X_} = ${gxN(x)}, kedua-dua fungsi memberikan ${Y_} = ${gxN(gxV(F, x))}.`), `Nilai ${X_} pada titik persilangan ialah penyelesaian bagi persamaan itu.`], gxG(b), gxG(Object.assign({}, b, { guide: p, pts: p })));
};
const gxSit = (F, o) => gxG(Object.assign({ x0: 0, y0: 0, gx: (o.lx || 1) / 5, L: [{ F, b: o.b }] }, o));
const GXS2 = [
  r => { const [m, y] = r.p([[.5, 20], [.4, 20], [.6, 24], [1, 50]]), F = gxLin(m, 0), N = r.p(['Puan Rohana', 'Mak Cik Leha', 'Puan Selvi']), o = { x1: 60, y1: m === 1 ? 60 : m === .6 ? 40 : m === .5 ? 30 : 25, lx: 10, ly: m >= .6 ? 10 : 5, xl: 'Bilangan bungkus', yl: 'Keuntungan (RM)' }; o.gy = o.ly / 5; const p = [{ x: 30, y: 30 * m }, { x: y / m, y }]; return { q: gxJ(`Graf menunjukkan keuntungan yang diperoleh ${N} daripada jualan nasi lemak. Berdasarkan graf:`, 'Berapakah keuntungan jika 30 bungkus nasi lemak dijual?', `Berapa bungkuskah nasi lemak yang perlu dijual untuk mendapat keuntungan RM${y}?`, 'Ramalkan keuntungan jika 80 bungkus nasi lemak dijual.'), ans: gxA(gxRM(30 * m), `${y / m} bungkus`, gxRM(80 * m)), work: [`Apabila bilangan ialah 30, keuntungan ialah ${gxRM(30 * m)}.`, `Apabila keuntungan ialah RM${y}, bilangan ialah ${y / m} bungkus.`, `Keuntungan bertambah ${gxRM(m * 10)} bagi setiap 10 bungkus.`, `Maka, keuntungan bagi 80 bungkus = 8 × ${gxRM(m * 10)} = ${gxRM(80 * m)}`], fig: gxSit(F, o), figAns: gxSit(F, Object.assign({ guide: p, pts: p }, o)) }; },
  r => { const [h, k] = r.p([[20, 4], [24, 4], [18, 3], [15, 3]]), F = gxLin(-k, h), o = { x1: 8, y1: 25, ly: 5, gy: 1, b: h / k, xl: 'Masa (jam)', yl: 'Tinggi (cm)' }, p = [{ x: 3, y: h - 3 * k }]; return { q: gxJ('Graf menunjukkan tinggi sebatang lilin selepas dinyalakan. Berdasarkan graf, tentukan', 'tinggi asal lilin itu.', 'tinggi lilin selepas 3 jam.', 'masa yang diambil sehingga lilin itu habis terbakar.'), ans: gxA(`${h} cm`, `${h - 3 * k} cm`, `${h / k} jam`), work: [`Pada masa 0 jam, tinggi lilin ialah ${h} cm.`, `Pada masa 3 jam, tinggi lilin ialah ${h - 3 * k} cm.`, `Apabila lilin habis terbakar, tingginya ialah sifar. Graf bertemu dengan paksi masa pada ${h / k} jam.`], fig: gxSit(F, o), figAns: gxSit(F, Object.assign({ guide: p, pts: [...p, { x: 0, y: h }, { x: h / k, y: 0 }] }, o)) }; },
  r => { const [m, x, y, ly] = r.p([[12, 5, 96, 20], [15, 4, 90, 30], [10, 6, 80, 20], [14, 6, 56, 20]]), F = gxLin(m, 0), o = { x1: 10, y1: m === 15 ? 150 : m === 10 ? 100 : m === 12 ? 120 : 140, ly, gy: ly / 5, xl: 'Petrol (liter)', yl: 'Jarak (km)' }, p = [{ x, y: m * x }, { x: y / m, y }]; return { q: gxJ('Graf menunjukkan jarak yang boleh dilalui oleh sebuah kereta dengan isi padu petrol tertentu. Berdasarkan graf:', `Berapakah jarak yang boleh dilalui dengan ${x} liter petrol?`, `Berapa literkah petrol yang diperlukan untuk perjalanan sejauh ${y} km?`, `Jika harga petrol ialah RM2.05 seliter, hitung kos petrol bagi perjalanan di (b).`), ans: gxA(`${m * x} km`, `${y / m} liter`, gxRM(y / m * 2.05)), work: [`Apabila petrol = ${x} liter, jarak = ${m * x} km.`, `Apabila jarak = ${y} km, petrol = ${y / m} liter.`, `Kos petrol = ${y / m} × RM2.05 = ${gxRM(y / m * 2.05)}`], fig: gxSit(F, o), figAns: gxSit(F, Object.assign({ guide: p, pts: p }, o)) }; },
  r => { const [c, m, t, y] = r.p([[28, 12, 3, 100], [20, 16, 3, 100], [24, 12, 3, 96], [28, 8, 3, 92]]), F = gxLin(m, c), o = { x1: 8, y1: 100, ly: 20, gy: 4, b: Math.min(8, (100 - c) / m), xl: 'Masa (minit)', yl: 'Suhu (°C)' }, p = [{ x: t, y: c + m * t }, { x: (y - c) / m, y }]; return { q: gxJ('Graf menunjukkan suhu air di dalam sebuah cerek yang sedang dipanaskan. Berdasarkan graf, tentukan', 'suhu awal air itu.', `suhu air selepas ${t} minit.`, `masa yang diambil untuk suhu air mencapai ${y} °C.`), ans: gxA(`${c} °C`, `${c + m * t} °C`, `${(y - c) / m} minit`), work: [`Pada masa 0 minit, suhu air ialah ${c} °C.`, `Pada masa ${t} minit, suhu air ialah ${c + m * t} °C.`, `Suhu ${y} °C dicapai pada masa ${(y - c) / m} minit.`], fig: gxSit(F, o), figAns: gxSit(F, Object.assign({ guide: p, pts: [...p, { x: 0, y: c }] }, o)) }; },
  r => { const [v, k, ly] = r.p([[120, 10, 20], [90, 15, 15], [160, 20, 20], [80, 8, 20]]), F = gxLin(-k, v), o = { x1: Math.ceil(v / k) + (v === 120 ? 2 : 1), lx: v === 120 ? 2 : 1, y1: v + ly, ly, gy: ly / 5, b: v / k, xl: 'Masa (minit)', yl: 'Isi padu air (liter)' }, p = [{ x: v / 2 / k, y: v / 2 }]; return { q: gxJ('Graf menunjukkan isi padu air di dalam sebuah tangki selepas pilinya dibuka. Berdasarkan graf:', 'Berapakah isi padu asal air di dalam tangki itu?', 'Selepas berapa minitkah isi padu air tinggal separuh?', 'Nyatakan satu inferens tentang isi padu air di dalam tangki itu.'), ans: gxA(`${v} liter`, `${v / 2 / k} minit`, `Isi padu air berkurang sebanyak ${k} liter setiap minit sehingga tangki kosong pada minit ke-${v / k}.`), work: [`Pada masa 0 minit, isi padu air ialah ${v} liter.`, `Separuh daripada ${v} liter ialah ${v / 2} liter. Isi padu ini dicapai pada masa ${v / 2 / k} minit.`, `${v} ÷ ${v / k} = ${k} liter seminit`], fig: gxSit(F, o), figAns: gxSit(F, Object.assign({ guide: p, pts: p }, o)) }; },
  r => { const [m, a, b, c, d] = r.p([[7.5, 40, 150, 240, 35], [8, 40, 160, 280, 38], [7, 50, 210, 280, 45]]), F = gxLin(m, 0), o = { x1: 60, y1: m === 8 ? 500 : 450, lx: 10, gx: 2, ly: 50, gy: 10, xl: 'Ringgit Malaysia (RM)', yl: 'Baht Thailand' }, p = [{ x: a, y: a * m }, { x: b / m, y: b }]; return { q: gxJ('Graf menunjukkan nilai tukaran antara Ringgit Malaysia dengan baht Thailand pada suatu hari. Berdasarkan graf:', `Tukarkan RM${a} kepada baht.`, `Tukarkan ${b} baht kepada Ringgit Malaysia.`, `Sebuah beg dijual pada harga ${c} baht di Hat Yai dan RM${d} di Kota Bharu. Di manakah harga beg itu lebih murah? Berikan sebab untuk jawapan anda.`), ans: gxA(`${a * m} baht`, `RM${b / m}`, `Hat Yai. ${c} baht bersamaan dengan RM${c / m}, iaitu kurang daripada RM${d}.`), work: [`Apabila RM${a}, nilai baht ialah ${a * m}.`, `Apabila ${b} baht, nilai ringgit ialah RM${b / m}.`, `Apabila ${c} baht, nilai ringgit ialah RM${c / m}. RM${c / m} < RM${d}`], fig: gxSit(F, o), figAns: gxSit(F, Object.assign({ guide: [...p, { x: c / m, y: c }], pts: [...p, { x: c / m, y: c }] }, o)) }; }
];
GX.situasi82 = (r, i) => gxCerita(GXS2, r, i);

/* =================== 8.2 · sukar =================== */
const gxDua = (F, G, t, o) => gxG(Object.assign({ x0: 0, y0: 0, gx: (o.lx || 1) / 5, L: [{ F, t: t[0], b: o.bF }, { F: G, t: t[1], c: 'pa', dash: true, b: o.bG }] }, o));
const GXK2 = [
  r => { const [a, b, c, D, ly, y1] = r.p([[3, 1, 20, 30, 10, 90], [5, 2, 30, 45, 25, 150], [4, 2, 30, 20, 20, 120], [6, 3, 30, 45, 30, 180]]), F = gxLin(a, 0), G = gxLin(b, c), s = c / (a - b), d = (D + c) / (a - b), [M, N] = r.p([['Jia Wen', 'Haziq'], ['Kavitha', 'Danish'], ['Nurin', 'Arvind']]), o = { x1: 30, y1, lx: 5, gx: 1, ly, gy: 5, xl: 'Bilangan hari', yl: 'Simpanan (RM)' }, p = [{ x: s, y: a * s }]; return { q: gxJ(`${M} dan ${N} menyimpan wang di dalam tabung masing-masing setiap hari. Graf menunjukkan jumlah simpanan mereka mengikut bilangan hari. Berdasarkan graf:`, 'Berapakah simpanan mereka masing-masing pada hari ke-20?', 'Pada hari keberapakah jumlah simpanan mereka sama?', `Selepas hari di (b), pada hari keberapakah beza simpanan mereka ialah RM${D}?`, 'Jika trend ini berterusan, siapakah yang mempunyai simpanan lebih banyak pada hari ke-40? Berapakah bezanya?'), ans: gxA(`${M}: RM${20 * a}, ${N}: RM${20 * b + c}`, `Hari ke-${s}`, `Hari ke-${d}`, `${M}, lebih sebanyak RM${40 * a - 40 * b - c}`), work: [`Pada hari ke-20, baca nilai pada setiap graf: RM${20 * a} dan RM${20 * b + c}.`, `Titik persilangan ialah ${gxP(s, a * s)}.`, `Pada hari ke-${d}, RM${a * d} − RM${b * d + c} = RM${D}.`, `Simpanan ${M} bertambah RM${a} sehari: 40 × RM${a} = RM${40 * a}`, `Simpanan ${N} bertambah RM${b} sehari: RM${c} + 40 × RM${b} = RM${40 * b + c}`, `Beza = RM${40 * a} − RM${40 * b + c} = RM${40 * a - 40 * b - c}`], fig: gxDua(F, G, [M, N], o), figAns: gxDua(F, G, [M, N], Object.assign({ guide: p, pts: p }, o)) }; },
  r => { const [b, y, y1, ly, gy] = r.p([[20, 15, 25, 5, 1], [30, 25, 50, 10, 5], [40, 60, 90, 10, 5]]), F = { T: [[-5, 2], [b, 1]] }, n = b / 5, t1 = y / 5 === 3 ? 1 : y / 5 === 5 ? 1 : 2, o = { x1: n + 1, y1, ly, gy, b: n, xl: 'Masa (s)', yl: 'Tinggi (m)' }, p = [{ x: n / 2, y: gxV(F, n / 2) }, { x: t1, y }, { x: n - t1, y }]; return { q: gxJ(`Semasa pertandingan roket air, roket kumpulan ${r.p(GXNAMA)} dilancarkan dari permukaan tanah. Graf menunjukkan tinggi roket itu, dalam meter, mengikut masa, dalam saat. Berdasarkan graf:`, 'Berapakah tinggi maksimum yang dicapai oleh roket itu?', `Pada saat keberapakah roket itu berada pada ketinggian ${y} m?`, 'Pada saat keberapakah roket itu jatuh ke tanah?', 'Terangkan perubahan tinggi roket itu dari mula hingga akhir.'), ans: gxA(`${gxV(F, n / 2)} m`, `Saat ke-${t1} dan saat ke-${n - t1}`, `Saat ke-${n}`, `Tinggi roket bertambah sehingga saat ke-${n / 2}, kemudian berkurang sehingga roket jatuh ke tanah.`), work: [`Titik maksimum ialah ${gxP(n / 2, gxV(F, n / 2))}.`, `Garis mengufuk pada ${y} m bertemu dengan graf pada ${gxP(t1, y)} dan ${gxP(n - t1, y)}.`, `Apabila roket jatuh ke tanah, tingginya ialah sifar. Nilai masa ialah ${n} s.`], fig: gxSit(F, o), figAns: gxSit(F, Object.assign({ guide: p, pts: p }, o)) }; },
  r => { const [c, a, b, ly, y1] = r.p([[6, 2, 4, 4, 32], [10, 3, 5, 5, 40], [8, 2, 4, 4, 32], [12, 1, 4, 4, 32]]), F = gxLin(a, c), G = gxLin(b, 0), s = c / (b - a), o = { x1: 8, y1, ly, gy: 1, xl: 'Masa (jam)', yl: 'Bayaran (RM)' }, p = [{ x: s, y: b * s }], t = ['Kedai <i>P</i>', 'Kedai <i>Q</i>'], ts = [`Kedai ${gxS('P')}`, `Kedai ${gxS('Q')}`], N = r.p(['Encik Hafiz', 'Encik Lim', 'Puan Devi']); return { q: gxJ(`${N} ingin menyewa basikal di sebuah taman rekreasi. Graf menunjukkan bayaran sewa yang dikenakan oleh Kedai <i>P</i> dan Kedai <i>Q</i>. Berdasarkan graf:`, `Berapakah bayaran yang dikenakan oleh Kedai <i>P</i> bagi sewaan selama 2 jam?`, 'Untuk tempoh berapa jamkah bayaran sewa di kedua-dua kedai itu adalah sama?', `${N} ingin menyewa basikal selama 6 jam. Kedai yang manakah patut dipilih? Berikan sebab untuk jawapan anda.`, `Pada masa 0 jam, bayaran di Kedai <i>P</i> ialah RM${c}. Apakah yang mungkin diwakili oleh nilai ini?`), ans: gxA(`RM${c + 2 * a}`, `${s} jam`, `Kedai <i>P</i>, kerana bayarannya RM${c + 6 * a} manakala bayaran Kedai <i>Q</i> ialah RM${6 * b}.`, `Contoh: bayaran tetap, seperti pendaftaran atau sewa topi keledar, sebelum kadar sejam dikira.`), work: [`Pada ${2} jam, graf Kedai <i>P</i> menunjukkan RM${c + 2 * a}.`, `Titik persilangan ialah ${gxP(s, b * s)}.`, `Pada 6 jam, Kedai <i>P</i>: RM${c + 6 * a}, Kedai <i>Q</i>: RM${6 * b}.`, `Kedai <i>P</i> lebih murah sebanyak RM${6 * b - c - 6 * a}.`], fig: gxDua(F, G, ts, o), figAns: gxDua(F, G, ts, Object.assign({ guide: p, pts: p }, o)) }; },
  r => { const [c, m, n] = r.p([[60, 14, 15], [40, 16, 25], [80, 12, 35]]), F = gxLin(m, c), xs = [10, 20, 30], tb = b => `<table class="jd"><tbody><tr><th>Bilangan baju</th>${xs.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>Kos (RM)</th>${xs.map(x => `<td>${b ? gxV(F, x) : '&nbsp;'}</td>`).join('')}</tr></tbody></table>`, o = { x1: 40, y1: 700, lx: 10, gx: 1, ly: 100, gy: 20, xl: 'Bilangan baju (helai)', yl: 'Kos (RM)' }, p = xs.map(x => ({ x, y: gxV(F, x) })); return { q: gxJ(`Kelab Kebudayaan ingin menempah baju-T untuk ahlinya. Graf menunjukkan kos tempahan mengikut bilangan baju.`, 'Berdasarkan graf, nyatakan kos bagi 10 helai, 20 helai dan 30 helai baju.', `Kos bagi 0 helai baju ialah RM${c}. Berikan satu penjelasan yang munasabah.`, `Kelab itu mempunyai peruntukan sebanyak RM${c + m * n}. Berapakah bilangan maksimum baju yang boleh ditempah?`), ans: gxA(xs.map(x => `${x} helai: RM${gxV(F, x)}`).join(', '), `Contoh: RM${c} ialah kos tetap, seperti upah reka bentuk, yang dikenakan sebelum baju dicetak.`, `${n} helai`), work: [`Kos bertambah RM${m * 10} bagi setiap 10 helai baju. Maka, kos sehelai baju ialah RM${m}.`, `Peruntukan untuk baju = RM${c + m * n} − RM${c} = RM${m * n}`, `Bilangan baju = ${m * n} ÷ ${m} = ${n}`], fig: gxSit(F, o), figAns: gxSit(F, Object.assign({ guide: p, pts: p }, o)) }; },
  r => { const [c, m, s, hi, ly, y] = r.p([[80, 5, 2, 16, 10, 35], [50, 5, 2, 10, 10, 15], [60, 3, 5, 20, 10, 24], [100, 4, 5, 25, 20, 28]]), F = gxTk(c, m), xs = gxRange(0, hi, s), J = gxJad(r, F, xs.slice(1), xs.length > 6 ? 4 : 2), ys = xs.map(x => gxV(F, x)), t = (c - y) / m, N = r.p(['Mei Yee', 'Syafiq', 'Priya']), ks = J.ks.map(k => k + 1), p = [{ x: t, y }]; return { kind: 'lukis', q: gxJ(`Baki kad kantin ${N} ialah RM${c}. ${N} membelanjakan RM${m} pada setiap hari persekolahan. Baki kad selepas <i>x</i> hari, <i>y</i> ringgit, diwakili oleh fungsi ${Y_} = ${c} − ${m}<i>x</i>.`, 'Lengkapkan jadual nilai.', `Dengan menggunakan ${gxSkala(ly, s)}, lukis graf bagi fungsi itu untuk 0 ≤ ${X_} ≤ ${hi}.`, `Daripada graf, tentukan bilangan hari apabila baki kad ialah RM${y}.`, 'Selepas berapa harikah wang di dalam kad itu habis dibelanjakan?'), ans: `(a) ${ks.map(k => `${X_} = ${xs[k]}, ${Y_} = ${ys[k]}`).join('; ')}<br>(b) Rujuk graf.<br>(c) ${t} hari<br>(d) ${c / m} hari`, work: [...ks.map(k => gxSub(F, xs[k], `Apabila ${X_} = ${xs[k]}, ${Y_}`)), `Garis mengufuk ${Y_} = ${y} bertemu dengan graf pada ${X_} = ${t}.`, `Wang habis apabila ${Y_} = 0, iaitu pada ${X_} = ${c / m}.`], fig: gxTabFig(xs, ys.map((v, k) => (ks.includes(k) ? '' : v))), figAns: gxG({ x0: 0, x1: hi + s, y0: 0, y1: c + ly, lx: s, gx: s === 2 ? .5 : 1, ly, gy: ly === 20 ? 4 : ly / 5 / (y % 2 ? 2 : 1), H: 320, L: [{ F, b: c / m, t: `${gxS('y')} = ${c} − ${m}${gxS('x')}` }], pts: xs.map((x, k) => ({ x, y: ys[k] })), guide: p }) }; },
  r => { const [k, x, w] = r.p([[2, 3.5, 24], [3, 2.5, 32], [2, 4.5, 30], [3, 3.5, 24]]), F = { T: [[k, 2]] }, xs = gxRange(0, 5), J = gxJad(r, F, xs.slice(1), 3), ks = J.ks.map(v => v + 1), ys = xs.map(v => gxV(F, v)), v = gxV(F, x), pp = w / (2 * (k + 1)), p = [{ x, y: v }, { x: pp, y: gxV(F, pp) }]; return { kind: 'lukis', q: gxJ(`Encik Salleh ingin membina sebuah reban ayam berbentuk segi empat tepat dengan lebar <i>p</i> meter dan panjang ${k}<i>p</i> meter. Luas reban itu, <i>A</i> m², diwakili oleh fungsi <i>A</i> = ${k}<i>p</i>².`, 'Lengkapkan jadual nilai.', `Dengan menggunakan skala 2 cm kepada 1 unit pada paksi-<i>p</i> dan 2 cm kepada 10 unit pada paksi-<i>A</i>, lukis graf bagi fungsi itu untuk 0 ≤ <i>p</i> ≤ 5.`, `Daripada graf, tentukan luas reban itu apabila lebarnya ialah ${x} m.`, `Encik Salleh mempunyai dawai pagar sepanjang ${w} m untuk memagari reban itu. Tentukan luas reban yang boleh dibina.`), ans: `(a) ${ks.map(q => `<i>p</i> = ${xs[q]}, <i>A</i> = ${ys[q]}`).join('; ')}<br>(b) Rujuk graf.<br>(c) ${gxN(v)} m² (Terima bacaan antara ${Math.floor(v)} m² hingga ${Math.ceil(v)} m².)<br>(d) ${gxV(F, pp)} m²`, work: [...ks.map(q => gxAp(F, xs[q], '<i>A</i>', '<i>p</i>')), `Pada <i>p</i> = ${x}, nilai <i>A</i> ialah lebih kurang ${gxN(v)}.`, `Perimeter = 2(<i>p</i> + ${k}<i>p</i>) = ${2 * (k + 1)}<i>p</i>`, `${2 * (k + 1)}<i>p</i> = ${w}, maka <i>p</i> = ${pp}`, `Apabila <i>p</i> = ${pp}, <i>A</i> = ${gxV(F, pp)}`], fig: gxTabFig(xs, ys.map((q, n) => (ks.includes(n) ? '' : q)), { x: gxS('p'), y: gxS('A') }), figAns: gxG({ x0: 0, x1: 5.5, y0: 0, y1: k * 25 + 5, gx: .5, ly: 10, gy: 2, H: 330, xl: gxS('p'), yl: gxS('A'), L: [{ F, b: 5 }], pts: xs.map((q, n) => ({ x: q, y: ys[n] })), guide: p }) }; },
  r => { const [c, b, m, k, s] = r.p([[8, 2, 1, 2, 3], [8, 2, 2, 4, 2], [5, 4, 2, 2, 3], [3, 2, 1, 1, 2]]), F = { T: [[c, 0], [b, 1], [-1, 2]] }, G = gxLin(m, k), n = (b + Math.sqrt(b * b + 4 * c)) / 2, mx = b / 2, o = { x1: n + 1, y1: 10, gy: .5, bF: n, bG: Math.min(n + 1, (10 - k) / m), xl: 'Masa (s)', yl: 'Tinggi (m)' }, p = [{ x: s, y: gxV(F, s) }, { x: mx, y: gxV(F, mx) }]; if (c === 3) o.y1 = 6, o.bG = n + 1; const t = ['Arnab', 'Bola']; return { q: gxJ(`Dalam sebuah permainan komputer, seekor arnab melompat dari atas pelantar. Pada masa yang sama, sebiji bola dilontarkan ke arahnya. Tinggi arnab dan tinggi bola, dalam meter, selepas <i>x</i> saat masing-masing diwakili oleh ${Y_} = ${gxE(F)} dan ${Y_} = ${gxE(G)}. Berdasarkan graf:`, 'Berapakah tinggi pelantar itu?', 'Berapakah tinggi maksimum yang dicapai oleh arnab itu?', 'Pada saat keberapakah bola itu mengenai arnab?', 'Jika bola itu tidak mengenai arnab, pada saat keberapakah arnab itu sampai ke tanah?'), ans: gxA(`${c} m`, `${gxV(F, mx)} m`, `Saat ke-${s}`, `Saat ke-${n}`), work: [`Pada <i>x</i> = 0, tinggi arnab ialah ${c} m.`, `Titik maksimum bagi graf arnab ialah ${gxP(mx, gxV(F, mx))}.`, `Titik persilangan dua graf ialah ${gxP(s, gxV(F, s))}.`, `Arnab sampai ke tanah apabila ${Y_} = 0, iaitu pada <i>x</i> = ${n}.`], fig: gxDua(F, G, t, o), figAns: gxDua(F, G, t, Object.assign({ guide: p, pts: p }, o)) }; },
  r => { const [d, x, y, ly, gy] = r.p([[240, 60, 3, 2, .5], [120, 60, 1.5, 1, .1], [180, 60, 2, 1, .5], [360, 60, 4, 2, .5]]), F = { rec: d }, o = { x1: 120, lx: 20, gx: 5, y1: d / 20, ly, gy: gy === .1 ? .25 : gy, xl: 'Laju (km/j)', yl: 'Masa (jam)' }, p = [{ x, y: d / x }, { x: d / y, y }], f = q => gxG(Object.assign({ x0: 0, y0: 0, L: [{ F, a: 20 }] }, o, q || {})); return { q: gxJ(`Sebuah bas pelancong perlu bergerak sejauh ${d} km. Graf menunjukkan masa perjalanan bas itu pada laju seragam yang berbeza. Berdasarkan graf:`, `Berapakah masa perjalanan jika laju bas ialah ${x} km/j?`, `Berapakah laju bas jika masa perjalanan ialah ${y} jam?`, 'Apakah yang berlaku kepada masa perjalanan apabila laju bas bertambah?', 'Bolehkah graf itu menyentuh paksi mengufuk? Berikan sebab untuk jawapan anda.'), ans: gxA(`${d / x} jam`, `${d / y} km/j`, 'Masa perjalanan berkurang.', 'Tidak boleh. Masa perjalanan sentiasa lebih daripada 0 jam walaupun bas bergerak dengan sangat laju.'), work: [`Pada laju ${x} km/j, masa ialah ${d / x} jam. Semak: ${d} ÷ ${x} = ${d / x}`, `Pada masa ${y} jam, laju ialah ${d / y} km/j. Semak: ${d} ÷ ${y} = ${d / y}`, `Graf ini ialah graf fungsi salingan, iaitu masa = ${fr(d, 'laju')}.`], fig: f(), figAns: f({ guide: p, pts: p }) }; },
  r => { const [a, m, b, n, ly, y1] = r.p([[100, 10, 20, 10, 20, 120], [120, 20, 0, 10, 20, 120], [90, 10, 10, 10, 10, 100], [160, 20, 40, 20, 20, 200]]), F = gxLin(-m, a), G = gxLin(n, b), s = (a - b) / (m + n), z = a / m, o = { x1: z, y1, ly, gy: 5, bF: z, xl: 'Masa (minit)', yl: 'Isi padu air (liter)' }, p = [{ x: s, y: a - m * s }], t = [`Tangki ${gxS('P')}`, `Tangki ${gxS('Q')}`]; return { q: gxJ('Air dipam keluar daripada tangki <i>P</i>. Pada masa yang sama, air diisi ke dalam tangki <i>Q</i>. Graf menunjukkan isi padu air di dalam kedua-dua tangki itu. Berdasarkan graf:', 'Berapakah beza isi padu air di dalam kedua-dua tangki itu pada awalnya?', 'Selepas berapa minitkah isi padu air di dalam kedua-dua tangki itu sama? Nyatakan isi padu tersebut.', 'Berapakah isi padu air di dalam tangki <i>Q</i> apabila tangki <i>P</i> kosong?'), ans: gxA(`${a - b} liter`, `${s} minit, ${a - m * s} liter`, `${b + n * z} liter`), work: [`Pada masa 0 minit, tangki <i>P</i> berisi ${a} liter dan tangki <i>Q</i> berisi ${b} liter. Beza = ${a} − ${b} = ${a - b} liter`, `Titik persilangan ialah ${gxP(s, a - m * s)}.`, `Tangki <i>P</i> kosong pada minit ke-${z}. Pada masa itu, isi padu air di dalam tangki <i>Q</i> ialah ${b + n * z} liter.`], fig: gxDua(F, G, t, o), figAns: gxDua(F, G, t, Object.assign({ guide: p, pts: p }, o)) }; },
  r => { const [a, c, m, n] = r.p([[2, -3, 2, 3], [-1, 6, 2, 4], [3, 1, 1, 2], [1, -4, 3, 5], [-2, 9, 2, 3]]), F = { T: [[a, 2], [c, 0]] }, v = gxV(F, m), w = gxV(F, n), ys = [0, c, v, a > 0 ? v * 1.3 + 1 : v - 2], y0 = Math.min(...ys) - 1.5, y1 = Math.max(...ys) + 1.5; return { q: gxJ(`Gambar rajah menunjukkan graf fungsi ${Y_} = <i>ax</i>² + <i>c</i> yang melalui titik ${gxP(0, c)} dan ${gxP(m, v)}. Rajah tidak mengikut skala.`, 'Nyatakan nilai <i>c</i>.', 'Cari nilai <i>a</i>.', `Seterusnya, cari nilai ${Y_} apabila ${X_} = −${n}.`), ans: gxA(`<i>c</i> = ${gxN(c)}`, `<i>a</i> = ${gxN(a)}`, `${Y_} = ${gxN(w)}`), work: [`Pada titik ${gxP(0, c)}, ${X_} = 0. Maka, <i>c</i> = ${gxN(c)}.`, `Gantikan ${gxP(m, v)}: <i>a</i>(${m})² ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${gxN(v)}`, `${m === 1 ? '' : m * m}<i>a</i> = ${gxN(v - c)}${m === 1 ? '' : `, maka <i>a</i> = ${gxN(a)}`}`, gxAp(F, -n)], fig: gxG({ x0: -m - 1.2, x1: m + 1.6, y0, y1, lx: 1000, ly: 1000, gx: 1000, gy: 1000, H: 250, L: [{ F }], pts: [{ x: 0, y: c, l: gxP(0, c), dx: 14, dy: a > 0 ? 14 : -14 }, { x: m, y: v, l: gxP(m, v), dx: 12, dy: 0 }] }) }; },
  r => { const [F, lo, hi, ly, A, sg] = r.p([[{ T: [[1, 2], [-3, 1], [-2, 0]] }, -2, 5, 2, [-0.6, 3.6]], [{ T: [[2, 2], [-1, 1], [-8, 0]] }, -3, 3, 2, [-1.8, 2.3]], [{ T: [[-1, 2], [3, 1], [5, 0]] }, -2, 5, 2, [-1.2, 4.2]], [{ T: [[1, 2], [2, 1], [-5, 0]] }, -4, 3, 2, [-3.4, 1.4]]]), xs = gxRange(lo, hi), J = gxJad(r, F, xs, 3); return { kind: 'lukis', q: gxJ(`Diberi fungsi ${Y_} = ${gxE(F)}.`, `Lengkapkan jadual nilai bagi fungsi itu untuk ${gxJul(lo, hi)}.`, `Dengan menggunakan ${gxSkala(ly)}, lukis graf bagi fungsi itu.`, `Daripada graf, tentukan nilai-nilai ${X_} apabila ${Y_} = 0. Berikan jawapan betul kepada satu tempat perpuluhan.`), ans: `(a) ${J.ks.map(k => `${X_} = ${gxN(xs[k])}, ${Y_} = ${gxN(J.ys[k])}`).join('; ')}<br>(b) Rujuk graf.<br>(c) ${X_} = ${gxN(A[0])} dan ${X_} = ${gxN(A[1])}`, work: [...J.work, `Apabila ${Y_} = 0, graf bertemu dengan paksi-${X_}.`, `Baca nilai ${X_} pada dua titik itu: ${gxN(A[0])} dan ${gxN(A[1])}. (Terima bacaan ±0.1.)`], fig: J.fig, figAns: gxGraf(F, lo, hi, ly, xs) }; },
  r => { const [m, c, k, cerita, unit] = r.p([[5, 10, 6, 'Sebuah kedai mencetak gambar dengan bayaran tetap RM10 dan RM5 bagi setiap keping gambar', 'jumlah bayaran, dalam RM, bagi 6 keping gambar'], [3, 20, 8, 'Sebatang pokok setinggi 20 cm bertambah tinggi sebanyak 3 cm setiap minggu', 'tinggi pokok, dalam cm, selepas 8 minggu'], [2, 15, 10, 'Alia mempunyai simpanan RM15 dan menyimpan RM2 lagi setiap hari', 'simpanan Alia, dalam RM, selepas 10 hari'], [10, 50, 4, 'Sebuah tangki mengandungi 50 liter air dan diisi pada kadar 10 liter seminit', 'isi padu air, dalam liter, selepas 4 minit']]), F = gxLin(m, c), v = gxV(F, k), hi = 10, y1 = Math.ceil((m * hi + c) / 20) * 20, ly = y1 > 80 ? 20 : 10; return { q: gxJ(`Gambar rajah menunjukkan graf fungsi ${Y_} = ${gxE(F)}.`, 'Tulis satu situasi harian yang boleh diwakili oleh graf itu. Nyatakan maksud <i>x</i> dan <i>y</i> dalam situasi anda.', `Cari nilai ${Y_} apabila ${X_} = ${k}. Terangkan maksud nilai itu berdasarkan situasi anda.`), ans: gxA(`Contoh: ${cerita}. (Terima situasi lain yang sesuai.)`, `${Y_} = ${v}. Contoh: ${unit} ialah ${v}.`), work: [`Apabila ${X_} = 0, ${Y_} = ${c}. Ini ialah nilai permulaan.`, `Nilai ${Y_} bertambah sebanyak ${m} apabila ${X_} bertambah sebanyak 1.`, gxAp(F, k)], fig: gxG({ x0: 0, x1: hi, y0: 0, y1, ly, gy: ly / 5, L: [{ F, t: `${gxS('y')} = ${gxE(F, true)}` }] }) }; }
];
GX.k82 = (r, i) => gxCerita(GXK2, r, i);

/* =================== GEN / WG / WSPLAN =================== */
const gxGen = (...k) => k.map(n => () => GX[n](GXRG));
const GEN = {
  '8.1': { m: gxGen('jenis', 'domJulat', 'nilaiB', 'pasangan', 'jadualF', 'nilaiF', 'mesin', 'bersandar'), s: gxGen('grafF', 'domGraf', 'wakil', 'persamaan', 'cariObjek', 'silap81', 'fBukan'), k: gxGen('k81') },
  '8.2': { m: gxGen('jadLin', 'jadKuad', 'jenisPers', 'jenisGraf', 'skala', 'bacaLin', 'titikPada'), s: gxGen('jadKub', 'jadSal', 'bina', 'lukis', 'bacaKuad', 'silapJad', 'titikK', 'silang', 'situasi82'), k: gxGen('k82') }
};
const WG = {};
Object.keys(GX).forEach(n => { WG[n] = i => GX[n](GXRW, i); });
const WSPLAN = {
  '8.1': [['m', 'jenis', 4], ['m', 'domJulat', 3], ['m', 'nilaiB', 3], ['m', 'pasangan', 4], ['m', 'jadualF', 2], ['m', 'nilaiF', 3], ['m', 'mesin', 3], ['m', 'bersandar', 3], ['s', 'grafF', 3], ['s', 'domGraf', 2], ['s', 'wakil', 3], ['s', 'persamaan', 3], ['s', 'cariObjek', 2], ['s', 'silap81', 5], ['s', 'fBukan', 2], ['k', 'k81', 10]],
  '8.2': [['m', 'jadLin', 4], ['m', 'jadKuad', 4], ['m', 'jenisPers', 3], ['m', 'jenisGraf', 4], ['m', 'skala', 3], ['m', 'bacaLin', 4], ['m', 'titikPada', 4], ['s', 'jadKub', 2], ['s', 'jadSal', 2], ['s', 'bina', 3], ['s', 'lukis', 6], ['s', 'bacaKuad', 2], ['s', 'silapJad', 2], ['s', 'titikK', 2], ['s', 'silang', 3], ['s', 'situasi82', 6], ['k', 'k82', 12]]
};

/* =================== GAMES =================== */
function gxMcq(q, fig, ans, wrongs, f = String, reveal) {
  const A = f(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(wrongs)) { if (typeof c === 'number' && !isFinite(c)) continue; const s = f(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60 && typeof ans === 'number'; k++) { const s = f(ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2)); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return Object.assign({ type: 'mcq', q, fig, opts, c: opts.indexOf(A) }, reveal ? { reveal } : {});
}
const GXHUBN = Object.keys(GXTN).map(k => vcap(GXTN[k]));
const GXFS = ['Fungsi, kerana setiap objek mempunyai hanya satu imej', 'Bukan fungsi, kerana ada objek yang mempunyai dua imej', 'Bukan fungsi, kerana ada imej yang mempunyai dua objek', 'Fungsi, kerana semua unsur set <i>Q</i> ialah imej'];
const gxHilang = (F, xs, k, wr) => { const ys = xs.map(x => gxV(F, x)); return gxMcq(`Apakah nilai ${Y_} yang hilang dalam jadual nilai bagi ${Y_} = ${gxE(F)}?`, gxTabFig(xs, ys.map((y, t) => (t === k ? '?' : y))), ys[k], wr(xs[k], ys[k]), gxN); };
const CQGEN = {
  hubungan: L => {
    const rel = gxRel(GXRG, pick(GXHUB)), inf = gxInfo(rel), fig = gxArrowFig(rel.P, rel.Q, rel.pairs);
    if (L === 0) return gxMcq('Apakah jenis hubungan ini?', fig, vcap(GXTN[inf.t]), GXHUBN);
    if (L === 1) return gxMcq('Adakah hubungan ini fungsi?', fig, GXFS[inf.fn ? 0 : 1], inf.fn ? [GXFS[1], GXFS[2], 'Bukan fungsi, kerana ada unsur set <i>P</i> yang tiada imej'] : GXFS);
    if (ri(0, 1)) return gxMcq('Apakah jenis hubungan bagi set pasangan tertib ini?', gxTextFig(gxPairs(rel)), vcap(GXTN[inf.t]), GXHUBN);
    let q; do q = gxRel(GXRG, pick(['ss', 'bs'])); while (gxUniq(q.pairs.map(p => p[1])).length === q.Q.length); const J = gxUniq(q.pairs.map(p => q.Q[p[1]]));
    return gxMcq('Apakah julat bagi fungsi ini?', gxArrowFig(q.P, q.Q, q.pairs), gxSet(J), [gxSet(q.Q), gxSet(q.P), gxSet(J.slice(1).concat(q.Q.filter(v => !J.includes(v))).sort((a, b) => a - b))]);
  },
  nilaiF: L => {
    if (L === 0) { const a = ri(2, 5), b = ri(1, 9), k = ri(2, 6), F = gxLin(a, b); return gxMcq(`Diberi ${GXFX} = ${gxE(F)}. Cari <i>f</i>(${k}).`, '', a * k + b, [a + k + b, a * k, a * (k + b), a * k - b], gxN); }
    if (L === 1) { if (ri(0, 1)) { const a = pick([2, 3, 4, -2, -3]), b = nz(-9, 9), k = ri(-5, -1), F = gxLin(a, b), v = gxV(F, k); return gxMcq(`Diberi ${GXFX} = ${gxE(F)}. Cari <i>f</i>(${gxN(k)}).`, '', v, [-a * k + b, a * k - b, a + k + b, -v], gxN); } const a = ri(2, 5), b = ri(1, 9), k = ri(2, 9), t = ri(0, 1), v = t ? a * k + b : (k + b) * a; return gxMcq('Apakah output bagi mesin fungsi ini?', gxMachFig(k, t ? [`× ${a}`, `+ ${b}`] : [`+ ${b}`, `× ${a}`]), v, [t ? (k + b) * a : a * k + b, a * k, k + b + a, v + a], gxN); }
    if (ri(0, 1)) { const a = pick([2, 3, 4, 5]), b = nz(-9, 9), k = nz(-5, 7), F = gxLin(a, b), v = gxV(F, k); return gxMcq(`Diberi ${GXFX} = ${gxE(F)}. Apakah objek yang mempunyai imej ${gxN(v)}?`, '', k, [(v + b) / a, v - b, a * v + b, -k].filter(Number.isInteger), gxN); }
    const a = pick([1, 2, -1]), c = nz(-6, 6), k = pick([-4, -3]), F = { T: [[a, 2], [c, 0]] }, v = gxV(F, k); return gxMcq(`Diberi ${GXFX} = ${gxE(F)}. Cari <i>f</i>(${gxN(k)}).`, '', v, [-a * k * k + c, 2 * a * k + c, a * k * k - c], gxN);
  },
  jadual: L => {
    if (L === 0) { const a = ri(2, 4), b = nz(-5, 6); return gxHilang(gxLin(a, b), gxRange(0, 4), ri(2, 4), (x, y) => [y - a, y + 1, a + x + b, a * x - b]); }
    if (L === 1) { const a = pick([1, 2, -1]), c = nz(-5, 5); return gxHilang({ T: [[a, 2], [c, 0]] }, gxRange(-3, 2), pick([0, 1]), (x, y) => [-a * x * x + c, 2 * a * x + c, a * x * x - c]); }
    if (ri(0, 1)) { const a = pick([1, -1, 2]), c = nz(-5, 5); return gxHilang({ T: [[a, 3], [c, 0]] }, gxRange(-2, 2), 0, (x, y) => [-a * x * x * x + c, 3 * a * x + c, a * x * x + c]); }
    const a = pick([12, 24, -12]); return gxHilang({ rec: a }, [-4, -3, -2, -1, 1, 2, 3], pick([0, 1, 2]), (x, y) => [-y, a + x, a * x]);
  },
  graf: L => {
    const j = pick(GXJK), G = gxShapeF(GXRG, j);
    if (L === 0) return gxMcq('Apakah jenis fungsi bagi graf ini?', gxShapeFig(G), GXJN[j], GXJK.map(k => GXJN[k]));
    if (L === 1) {
      if (ri(0, 1)) return gxMcq('Apakah jenis fungsi ini?', gxCardFig(gxPersF(GXRG, j)), GXJN[j], GXJK.map(k => GXJN[k]));
      const a = pick([1, 2, -1, -2]), F = gxLin(a, ri(-2, 3)), B = gxKotak(F, -1, 4), k = ri(1, 3), v = gxV(F, k); B.L[0].t = ''; return gxMcq(`Daripada graf, apakah nilai ${Y_} apabila ${X_} = ${k}?`, gxG(B), v, [v + 1, v - 1, k, v + a], gxN, gxG(Object.assign({}, B, { only: true, guide: [{ x: k, y: v }], pts: [{ x: k, y: v }] })));
    }
    if (ri(0, 1)) { const F = pick(GXBK.slice(0, 5)), s = ri(2, 3), v = gxV(F, s), B = gxKotak(F, -4, 4), pt = [{ x: -s, y: v }, { x: s, y: v }]; B.L[0].t = ''; return gxMcq(`Daripada graf, cari nilai-nilai ${X_} apabila ${Y_} = ${gxN(v)}.`, gxG(B), `−${s} dan ${s}`, [`${s} sahaja`, `−${s} sahaja`, `0 dan ${s}`], String, gxG(Object.assign({}, B, { only: true, guide: pt, pts: pt }))); }
    const F = gxLin(pick([1, 2, -1, -2]), nz(-3, 3)), [[a], [b]] = F.T, e = (p, q) => `${Y_} = ${gxE(gxLin(p, q))}`; return gxMcq('Persamaan yang manakah mewakili graf ini?', gxG({ x0: -4, x1: 4, y0: -6, y1: 6, L: [{ F }] }), e(a, b), [e(-a, b), e(a, -b), e(-a, -b)]);
  }
};
const CQT = { hubungan: 'Hubungan & fungsi', nilaiF: 'Nilai fungsi', jadual: 'Jadual nilai', graf: 'Jenis & bacaan graf' };
function gq(level) { return CQGEN[pick(Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
