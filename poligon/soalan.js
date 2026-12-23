'use strict';
/* =================== POLIGON · SOALAN BAB 4 POLIGON (Tingkatan 2) =================== */
// Semua nama global berawalan "pg" / "PG". Gaya ayat: ikut cara buku teks bertanya (satu arahan, satu ayat).
// Masalah harian ditulis penuh satu per satu bersama set nombor yang munasabah (tiada ayat bercantum rawak).
// Semua rajah poligon dilukis mengikut skala daripada nilai sudut sebenar.

/* =================== pembantu nombor & teks =================== */
const pgJum = n => (n - 2) * 180;                       // hasil tambah sudut pedalaman
const pgPed = n => 180 - 360 / n;                       // sudut pedalaman poligon sekata
const pgN = v => String(Math.round(v * 100) / 100).replace(/^(\d+)/, x => x.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'));
const pgD = v => `${pgN(v)}°`;
const pgE = h => `<i>${h}</i>`;
const PGNAMA = { 3: 'segi tiga', 4: 'segi empat', 5: 'pentagon', 6: 'heksagon', 7: 'heptagon', 8: 'oktagon', 9: 'nonagon', 10: 'dekagon' };
const pgNama = n => PGNAMA[n] || `poligon ${n} sisi`;
const pgSek = n => (n === 3 ? 'segi tiga sama sisi' : n === 4 ? 'segi empat sama' : PGNAMA[n] ? `${PGNAMA[n]} sekata` : `poligon sekata ${n} sisi`);
const pgCap = s => s[0].toUpperCase() + s.slice(1);
const pgSum = a => a.reduce((s, v) => s + v, 0);
const pgDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const pgJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcd'[i]})</b> ${b}</span>`).join('')}</span>`;
const pgA = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const pgTbl = (kepala, baris) => `<table class="jd"><thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${baris.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const pgRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const pgRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const pgShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pgIkut = (r, i, a) => a[i == null ? r.i(0, a.length - 1) : i % a.length];
const PGORANG = ['Aina', 'Hakim', 'Mei Xin', 'Wei Jie', 'Kavitha', 'Arvind', 'Nurin', 'Jeffrey'];
// sudut pedalaman poligon tak sekata (dipilih supaya bentuknya elok)
const PGSUDUT = {
  3: [[60, 70, 50], [45, 75, 60], [80, 55, 45], [65, 40, 75], [50, 95, 35]],
  4: [[80, 110, 95, 75], [70, 120, 100, 70], [85, 95, 110, 70], [100, 75, 115, 70], [65, 115, 105, 75], [90, 110, 85, 75]],
  5: [[110, 100, 120, 95, 115], [90, 125, 110, 120, 95], [105, 130, 90, 115, 100], [120, 85, 125, 110, 100]],
  6: [[120, 130, 110, 125, 115, 120], [105, 135, 125, 110, 130, 115], [130, 120, 100, 140, 115, 115]]
};
const pgPutar = (r, a) => { const k = r.i(0, a.length - 1); return a.slice(k).concat(a.slice(0, k)); };
const pgSudut = (r, n) => pgPutar(r, r.p(PGSUDUT[n]));

/* =================== rajah =================== */
const pgR1 = v => +v.toFixed(1);
const pgIt = t => String(t).replace(/(?<![a-zA-Z])([a-zA-Z])(?![a-zA-Z])/g, '<tspan font-style="italic">$1</tspan>');
const pgT = (x, y, t, c = 'tx', sz = 16, a = 'middle') => `<text x="${pgR1(x)}" y="${pgR1(y)}" style="fill:var(--${c})" font-size="${sz}" font-weight="700" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${pgIt(t)}</text>`;
const pgL = (p, q, c, w = 3, dash) => `<line x1="${pgR1(p[0])}" y1="${pgR1(p[1])}" x2="${pgR1(q[0])}" y2="${pgR1(q[1])}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"${dash ? ' stroke-dasharray="6 5"' : ''}/>`;
const pgPoly = (pts, c, w = 3.5, fo = .16) => `<polygon points="${pts.map(p => pgR1(p[0]) + ',' + pgR1(p[1])).join(' ')}" style="fill:var(--${c});fill-opacity:${fo};stroke:var(--${c})" stroke-width="${w}" stroke-linejoin="round"/>`;
const pgDot = (p, c = 'tx', r = 4.5) => `<circle cx="${pgR1(p[0])}" cy="${pgR1(p[1])}" r="${r}" style="fill:var(--${c})"/>`;
const pgSvg = (s, label, w = 320, h = 260) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${s}</svg>`;
const pgUnit = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1; return [dx / L, dy / L]; };
const pgAdd = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
const pgBis = (V, A, B) => { const u = pgUnit(V, A), w = pgUnit(V, B), b = [u[0] + w[0], u[1] + w[1]], L = Math.hypot(b[0], b[1]) || 1; return [b[0] / L, b[1] / L]; };
// lengkok sudut di V antara arah VA dan VB (sudut < 180°)
function pgArc(V, A, B, r, c, w = 2.5, right) {
  const u1 = pgUnit(V, A), u2 = pgUnit(V, B), p1 = pgAdd(V, u1, r), p2 = pgAdd(V, u2, r);
  if (right) { const q = pgAdd(p1, u2, r); return `<path d="M${pgR1(p1[0])} ${pgR1(p1[1])} L${pgR1(q[0])} ${pgR1(q[1])} L${pgR1(p2[0])} ${pgR1(p2[1])}" style="fill:none;stroke:var(--${c})" stroke-width="${w}"/>`; }
  const a1 = Math.atan2(u1[1], u1[0]), a2 = Math.atan2(u2[1], u2[0]);
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d <= -Math.PI) d += 2 * Math.PI;
  return `<path d="M${pgR1(V[0])} ${pgR1(V[1])} L${pgR1(p1[0])} ${pgR1(p1[1])} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${pgR1(p2[0])} ${pgR1(p2[1])} Z" style="fill:var(--${c});fill-opacity:.22;stroke:var(--${c})" stroke-width="${w}"/>`;
}
const pgALab = (V, A, B, t, c, k = 30, sz = 15) => { const b = pgBis(V, A, B); return pgT(V[0] + b[0] * k, V[1] + b[1] * k, t, c, sz); };
const pgTick = (p, q, c = 'tx', n = 1) => {
  const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u = pgUnit(p, q), nv = [-u[1], u[0]]; let s = '';
  for (let i = 0; i < n; i++) { const c0 = pgAdd(m, u, (i - (n - 1) / 2) * 5); s += pgL(pgAdd(c0, nv, -6), pgAdd(c0, nv, 6), c, 2); }
  return s;
};
const pgSideLab = (p, q, t, cen, c = 'mu', k = 15, sz = 14) => {   // label sisi di luar poligon
  const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u = pgUnit(p, q); let nv = [-u[1], u[0]];
  if ((m[0] - cen[0]) * nv[0] + (m[1] - cen[1]) * nv[1] < 0) nv = [-nv[0], -nv[1]];
  return pgT(m[0] + nv[0] * k, m[1] + nv[1] * k, t, c, sz);
};
const pgCen = pts => [pgSum(pts.map(p => p[0])) / pts.length, pgSum(pts.map(p => p[1])) / pts.length];
// bucu poligon sekata (skrin, y ke bawah)
const pgReg = (cx, cy, R, n, rot) => { rot = rot == null ? (n % 2 ? -90 : -90 + 180 / n) : rot; return Array.from({ length: n }, (_, i) => { const a = (rot + 360 * i / n) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; }); };
// muatkan titik dalam kotak [L, T, R, B]
function pgFit(pts, box) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), [l, t, r, b] = box;
  const s = Math.min((r - l) / (Math.max(...xs) - Math.min(...xs)), (b - t) / (Math.max(...ys) - Math.min(...ys)));
  const ox = (l + r) / 2 - s * (Math.max(...xs) + Math.min(...xs)) / 2, oy = (t + b) / 2 - s * (Math.max(...ys) + Math.min(...ys)) / 2;
  return pts.map(([x, y]) => [ox + s * x, oy + s * y]);
}
const pgGagal = { n: 0 };
// poligon cembung dengan sudut pedalaman yang diberi (dilukis mengikut skala)
function pgAngPoly(r, angles, box) {
  const n = angles.length, ext = angles.map(a => 180 - a), th = [];
  for (let k = 0; k < n; k++) th.push(pgSum(ext.slice(1, k + 1)) * Math.PI / 180);
  const u = th.map(t => [Math.cos(t), Math.sin(t)]);
  let L = null;
  for (let tr = 0; tr < 600 && !L; tr++) {
    const sp = .25 + Math.min(.45, tr / 600), lo = 1 - sp, hi = 1 + sp;
    const l = Array.from({ length: n - 2 }, () => lo + (hi - lo) * r.f());
    let sx = 0, sy = 0; for (let k = 0; k < n - 2; k++) { sx += l[k] * u[k][0]; sy += l[k] * u[k][1]; }
    const a = u[n - 2][0], b = u[n - 1][0], c = u[n - 2][1], d = u[n - 1][1], det = a * d - b * c;
    if (Math.abs(det) < 1e-9) continue;
    const x = (-sx * d + sy * b) / det, y = (-a * sy + c * sx) / det;
    if (x > .55 && x < 1.7 && y > .55 && y < 1.7) L = l.concat([x, y]);
  }
  if (!L) L = null;
  let pts;
  if (L) { pts = [[0, 0]]; for (let k = 0; k < n - 1; k++) pts.push([pts[k][0] + L[k] * u[k][0], pts[k][1] - L[k] * u[k][1]]); }
  else { pgGagal.n++; pts = pgReg(0, 0, 1, n); }   // sandaran (tidak sepatutnya berlaku; disemak dalam ujian)
  return pgFit(pts, box);
}
// rajah poligon sekata: o = { axes, ticks, center, ang, ext, lab, labs, side }
function pgRegFig(n, o = {}) {
  const C = [160, o.lab ? 120 : 130], R = o.R || (o.lab ? 92 : 100), pts = pgReg(C[0], C[1], R, n); let s = '';
  if (o.axes) {
    for (let i = 0; i < n; i++) {
      let a, b;
      if (n % 2) { const j = (i + (n - 1) / 2) % n, k = (j + 1) % n; a = pts[i]; b = [(pts[j][0] + pts[k][0]) / 2, (pts[j][1] + pts[k][1]) / 2]; }
      else if (i < n / 2) { a = pts[i]; b = pts[i + n / 2]; }
      else { const j = i - n / 2, k = (j + 1) % n, j2 = j + n / 2, k2 = (j2 + 1) % n; a = [(pts[j][0] + pts[k][0]) / 2, (pts[j][1] + pts[k][1]) / 2]; b = [(pts[j2][0] + pts[k2][0]) / 2, (pts[j2][1] + pts[k2][1]) / 2]; }
      const u = pgUnit(a, b); s += pgL(pgAdd(a, u, -12), pgAdd(b, u, 12), 'pu', 2, true);
    }
  }
  if (o.circle) s += `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" style="fill:none;stroke:var(--mu)" stroke-width="2" stroke-dasharray="6 5"/>`;
  if (o.center) { pts.forEach(p => { s += pgL(C, p, 'mu', 1.8); }); s += pgArc(C, pts[0], pts[1], 26, 'am', 2.5) + pgALab(C, pts[0], pts[1], o.center, 'am', 44, 15) + pgDot(C, 'tx', 3.5) + pgT(C[0], C[1] + 15, 'O', 'mu', 13); }
  s += pgPoly(pts, 'tr', 3.5, .14);
  if (o.ticks) for (let i = 0; i < n; i++) s += pgTick(pts[i], pts[(i + 1) % n]);
  if (o.angAll) for (let i = 0; i < n; i++) { const A = pts[(i + n - 1) % n], B = pts[(i + 1) % n]; s += pgArc(pts[i], A, B, n > 6 ? 11 : 14, 'am', 2) + pgALab(pts[i], A, B, o.angAll, 'am', n > 6 ? 27 : 32, n > 6 ? 12 : 14); }
  if (o.ang || o.ext) {
    const i = n % 2 ? Math.floor(n / 2) + 1 : n / 2 + 1, V = pts[i % n], A = pts[(i + n - 1) % n], B = pts[(i + 1) % n];
    if (o.ang) s += pgArc(V, A, B, 18, 'am', 2.5) + pgALab(V, A, B, o.ang, 'am', 36, 15);
    if (o.ext) { const e = pgAdd(V, pgUnit(A, V), 52); s += pgL(V, e, 'mu', 2, true) + pgArc(V, e, B, 21, 'pk', 2.5) + pgALab(V, e, B, o.ext, 'pk', 40, 16); }
  }
  if (o.side) { let bi = 0; pts.forEach((p, i) => { if (p[1] + pts[(i + 1) % n][1] > pts[bi][1] + pts[(bi + 1) % n][1] + .01) bi = i; }); s += pgSideLab(pts[bi], pts[(bi + 1) % n], o.side, C, 'mu', 14, 14); }
  if (o.labs) pts.forEach((p, i) => { const u = pgUnit(C, p); s += pgT(p[0] + u[0] * 15, p[1] + u[1] * 15, o.labs[i], 'tx', 15); });
  if (o.lab) s += pgT(160, 245, o.lab, 'mu', 15);
  return pgSvg(s, o.label || `Poligon sekata ${n} sisi`);
}
// poligon tak sekata dengan label sudut pedalaman (labs[i] = teks atau null)
function pgAngFig(r, angles, labs, o = {}) {
  const n = angles.length, pts = pgAngPoly(r, angles, o.box || [52, 28, 268, 232]); let s = pgPoly(pts, 'tr', 3.5, .12);
  const K = o.k || (n > 5 ? 31 : 33), FS = o.fs || 14;
  pts.forEach((V, i) => {
    const A = pts[(i + n - 1) % n], B = pts[(i + 1) % n], t = labs[i];
    if (o.ticks) s += pgTick(V, B, 'tx', 1);
    if (t == null) return;
    const unk = /[a-z]/.test(t), c = unk ? 'pk' : 'am';
    s += pgArc(V, A, B, 14, c, 2.2, o.right && angles[i] === 90) + pgALab(V, A, B, t, c, K, FS);
  });
  if (o.verts) pts.forEach((p, i) => { const u = pgUnit(pgCen(pts), p); s += pgT(p[0] + u[0] * 14, p[1] + u[1] * 14, o.verts[i], 'tx', 14); });
  if (o.sides) { const cen = pgCen(pts); pts.forEach((p, i) => { if (o.sides[i]) s += pgSideLab(p, pts[(i + 1) % n], o.sides[i], cen, 'mu', 14, 13); }); }
  return pgSvg(s, o.label || `Poligon ${n} sisi`, o.w || 320, o.h || 260);
}
// dua poligon sekata berkongsi sisi AB (n1 di kiri, n2 di kanan)
function pgDuaFig(n1, n2, showX = true) {
  const side = 64, A = [160, 72], Bv = [160, 72 + side];
  const build = (n, sg) => { const pts = [A, Bv]; let d = [0, 1]; for (let k = 0; k < n - 2; k++) { const a = Math.atan2(d[1], d[0]) + sg * 2 * Math.PI / n; d = [Math.cos(a), Math.sin(a)]; pts.push(pgAdd(pts[pts.length - 1], d, side)); } return pts; };
  const p1 = build(n1, -1), p2 = build(n2, 1);
  const all = pgFit(p1.concat(p2), [24, 20, 296, 232]), q1 = all.slice(0, n1), q2 = all.slice(n1);
  let s = pgPoly(q1, 'pu', 3.5, .16) + pgPoly(q2, 'gr', 3.5, .16);
  const B = q1[1];
  s += pgArc(B, q1[0], q1[2], 14, 'am', 2) + pgArc(B, q2[0], q2[2], 14, 'am', 2);
  if (showX) s += pgArc(B, q1[2], q2[2], 18, 'pk', 2.5) + pgALab(B, q1[2], q2[2], 'x', 'pk', 34, 17);
  s += pgDot(q1[0]) + pgDot(B) + pgT(q1[0][0], q1[0][1] - 13, 'A', 'tx', 15) + pgT(B[0] + 12, B[1] - 12, 'B', 'tx', 15, 'start');
  return pgSvg(s, `Poligon sekata ${n1} sisi dan ${n2} sisi berkongsi sisi AB`);
}
// bulatan dengan sudut pusat (pembinaan)
function pgPusatFig(n, lab, full) {
  const C = [160, 128], R = 98, pts = pgReg(C[0], C[1], R, n, -90); let s = `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" style="fill:none;stroke:var(--mu)" stroke-width="2" stroke-dasharray="6 5"/>`;
  (full ? pts : pts.slice(0, 2)).forEach(p => { s += pgL(C, p, 'mu', 1.8); });
  s += pgArc(C, pts[0], pts[1], 26, 'am', 2.5) + pgALab(C, pts[0], pts[1], lab, 'am', n > 9 ? 76 : 48, 15);
  if (full) s += pgPoly(pts, 'tr', 3.5, .14);
  (full ? pts : pts.slice(0, 2)).forEach(p => { s += pgDot(p, 'tr'); });
  s += pgDot(C, 'tx', 3.5) + pgT(C[0], C[1] + 15, 'O', 'mu', 13);
  return pgSvg(s, 'Sudut pusat dalam bulatan');
}
// pembinaan heksagon / segi tiga dengan jangka lukis (jawapan)
function pgJangkaFig(tri, j) {
  const C = [160, 125], R = 96, pts = pgReg(C[0], C[1], R, 6, 180); let s = `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" style="fill:none;stroke:var(--mu)" stroke-width="2" stroke-dasharray="6 5"/>`;
  pts.forEach((p, i) => { const nx = pts[(i + 1) % 6], a = Math.atan2(nx[1] - p[1], nx[0] - p[0]); const p1 = [p[0] + R * Math.cos(a - .17), p[1] + R * Math.sin(a - .17)], p2 = [p[0] + R * Math.cos(a + .17), p[1] + R * Math.sin(a + .17)]; s += `<path d="M${pgR1(p1[0])} ${pgR1(p1[1])} A${R} ${R} 0 0 1 ${pgR1(p2[0])} ${pgR1(p2[1])}" style="fill:none;stroke:var(--pk)" stroke-width="2"/>`; });
  s += tri ? pgPoly([pts[0], pts[2], pts[4]], 'tr', 3.5, .14) + pgPoly(pts, 'mu', 1.5, 0) : pgPoly(pts, 'tr', 3.5, .14);
  pts.forEach((p, i) => { const u = pgUnit(C, p); s += pgDot(p, 'tr') + pgT(p[0] + u[0] * 15, p[1] + u[1] * 15, 'ABCDEF'[i], 'tx', 14); });
  s += pgL(C, pts[0], 'am', 2.2) + pgT((C[0] + pts[0][0]) / 2, C[1] - 11, `${j} cm`, 'am', 13) + pgDot(C, 'tx', 3.5);
  return pgSvg(s, tri ? 'Pembinaan segi tiga sama sisi dengan jangka lukis' : 'Pembinaan heksagon sekata dengan jangka lukis');
}


/* =================== rajah tambahan =================== */
// poligon dengan label sudut pedalaman (d) dan/atau sudut peluaran (l) pada setiap bucu
function pgMix(r, ang, L, o = {}) {
  const n = ang.length, pts = pgAngPoly(r, ang, [80, 60, 270, 226]); let s = pgPoly(pts, 'tr', 3.2, .12);
  pts.forEach((V, i) => {
    const A = pts[(i + n - 1) % n], B = pts[(i + 1) % n], t = L[i] || {}, hr = x => (/[a-z]/.test(x) ? 'pk' : 'am');
    if (t.d) { const tegak = ang[i] === 90 && t.d === '90°'; s += pgArc(V, A, B, 15, hr(t.d), 2.2, tegak) + (tegak ? '' : pgALab(V, A, B, t.d, hr(t.d), ang[i] < 60 ? 44 : 33, 14)); }
    if (t.l) { const e = pgAdd(V, pgUnit(A, V), 52), tegak = ang[i] === 90 && t.l === '90°'; s += pgL(V, e, 'mu', 2) + pgArc(V, e, B, 15, hr(t.l), 2.2, tegak) + (tegak ? '' : pgALab(V, e, B, t.l, hr(t.l), 180 - ang[i] < 60 ? 42 : 32, 14)); }
  });
  return pgSvg(s, `${pgCap(pgNama(n))}`, 350, 290);
}
// satu sisi AB dan poligon sekata n sisi di sebelahnya (sg = arah pusingan)
function pgPadaSisi(A, B, n, sg = 1) { const pts = [A, B], s = Math.hypot(B[0] - A[0], B[1] - A[1]); let a = Math.atan2(B[1] - A[1], B[0] - A[0]); for (let k = 0; k < n - 2; k++) { a += sg * 2 * Math.PI / n; const p = pts[pts.length - 1]; pts.push([p[0] + s * Math.cos(a), p[1] + s * Math.sin(a)]); } return pts; }
const pgMuat = (G, box) => { const semua = pgFit(G.flat(), box), o = []; let k = 0; G.forEach(g => { o.push(semua.slice(k, k + g.length)); k += g.length; }); return o; };
// sebahagian poligon sekata: label sudut pedalaman (d) atau sudut peluaran (l)
function pgSebahagian(n, o) {
  const e = 2 * Math.PI / n, s = 74, P1 = [160 - s / 2, 58], P2 = [160 + s / 2, 58], P0 = [P1[0] - s * Math.cos(e), P1[1] + s * Math.sin(e)], P3 = [P2[0] + s * Math.cos(e), P2[1] + s * Math.sin(e)];
  const Z = [P0[0] - 44 * Math.cos(2 * e), P0[1] + 44 * Math.sin(2 * e)], Y = [P3[0] + 44 * Math.cos(2 * e), P3[1] + 44 * Math.sin(2 * e)];
  let g = `<polyline points="${[P0, P1, P2, P3].map(p => p.map(pgR1).join(',')).join(' ')}" fill="none" style="stroke:var(--tr)" stroke-width="3.5" stroke-linejoin="round"/>` + pgL(P0, Z, 'tr', 3, true) + pgL(P3, Y, 'tr', 3, true) + pgTick(P0, P1) + pgTick(P1, P2) + pgTick(P2, P3);
  if (o.d) g += pgArc(P1, P0, P2, 16, 'am', 2.2) + pgALab(P1, P0, P2, o.d, 'am', 36, 15) + pgArc(P2, P1, P3, 16, 'am', 2.2) + pgALab(P2, P1, P3, o.d, 'am', 36, 15);
  if (o.l) { const X = [P1[0] - 66, P1[1]]; g += pgL(P1, X, 'mu', 2) + pgArc(P1, X, P0, 24, 'pk', 2.2) + pgT(P1[0] - (360 / n < 32 ? 52 : 44), P1[1] + (360 / n < 32 ? -14 : 360 / n < 50 ? 14 : 20), o.l, 'pk', 15); }
  return pgSvg(g, 'Sebahagian daripada poligon sekata', 320, 210);
}
// separuh poligon sekata; garis putus-putus = paksi simetri
function pgSeparuh(n, lab) {
  const R = 104, C = [205, 130], v = Array.from({ length: n }, (_, i) => { const a = (-90 - 360 * i / n) * Math.PI / 180; return [C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)]; }), h = Math.floor(n / 2), pts = v.slice(0, h + 1);
  if (n % 2) pts.push([C[0], v[h][1]]);
  const [a, b] = [pts[0], pts[pts.length - 1]], u = pgUnit(a, b), k = 2 > h - 1 ? 1 : 2;
  let s = `<polygon points="${pts.map(p => p.map(pgR1).join(',')).join(' ')}" style="fill:var(--gr);fill-opacity:.16"/><polyline points="${pts.map(p => p.map(pgR1).join(',')).join(' ')}" fill="none" style="stroke:var(--gr)" stroke-width="3.5" stroke-linejoin="round"/>` + pgL(pgAdd(a, u, -16), pgAdd(b, u, 16), 'pu', 2.5, true);
  if (lab) s += pgArc(pts[k], pts[k - 1], pts[k + 1], 16, 'pk', 2.2) + pgALab(pts[k], pts[k - 1], pts[k + 1], lab, 'pk', 34, 16);
  if (n % 2) s += `<path d="M${pgR1(b[0] - 11)} ${pgR1(b[1])}v-11h11" fill="none" style="stroke:var(--tx)" stroke-width="2"/>`;
  return pgSvg(s, 'Separuh daripada poligon sekata dengan paksi simetri', 320, 262);
}
// beberapa poligon sekata bertemu di satu titik P, berkongsi sisi; ruang yang tinggal berlabel x
function pgDiTitik(ns, lab, nama) {
  const jum = pgSum(ns.map(pgPed)), gap = 360 - jum; let a = 90 + gap / 2; const G = [], S = 60, arah = [];
  ns.forEach(n => { const d = pgPed(n), A = [S * Math.cos(a * Math.PI / 180), S * Math.sin(a * Math.PI / 180)]; G.push(pgPadaSisi(A, [0, 0], n, -1)); arah.push(a); a += d; });
  const q = pgMuat(G, [16, 16, 304, 284]); let s = q.map((g, i) => pgPoly(g, ['tr', 'gr', 'pu', 'pa'][i % 4], 3, .16)).join('');
  if (nama) q.forEach((g, i) => { const c = pgCen(g); s += pgT(c[0], c[1], nama[i], 'tx', 14); });
  const P = q[0][1]; if (lab) { const x1 = q[0][0], xe = q[q.length - 1], x2 = xe[2]; const K = gap < 25 ? 62 : gap < 60 ? 38 : 32; s += pgArc(P, x1, x2, gap < 25 ? 40 : 20, 'pk', 2.2) + pgALab(P, x1, x2, lab, 'pk', K, 17); }
  return pgSvg(s, 'Poligon sekata yang bertemu di satu titik', 320, 300);
}
// corak jubin: dua keping jubin A (n sisi) dan sekeping jubin B (m sisi) bertemu tanpa ruang di satu titik
function pgJubin(a, b) {
  const dA = pgPed(a), dB = pgPed(b), S = 60; let t = 90 - dB / 2; const G = [b, a, a].map(n => { const g = pgPadaSisi([S * Math.cos(t * Math.PI / 180), S * Math.sin(t * Math.PI / 180)], [0, 0], n, -1); t += n === b ? dB : dA; return g; }), q = pgMuat(G, [16, 16, 324, 284]);
  return pgSvg(q.map((g, i) => { const c = pgCen(g); return pgPoly(g, i ? 'tr' : 'am', 3, .16) + pgT(c[0], c[1], i ? 'Jubin A' : b < 5 && a > 8 ? 'B' : 'Jubin B', 'tx', i || b > 4 ? 15 : 13); }).join(''), 'Corak jubin', 340, 300);
}
// segi empat sama dikelilingi empat poligon sekata n sisi
function pgKeliling(n) {
  const Q = [[0, 0], [60, 0], [60, 60], [0, 60]], G = [Q].concat(Q.map((p, i) => pgPadaSisi(Q[i], Q[(i + 1) % 4], n, -1))), q = pgMuat(G, [16, 14, 304, 286]);
  let s = q.map((g, i) => pgPoly(g, i ? 'gr' : 'tr', 3, .16)).join(''); const V = q[0][3], K = q[4], B = q[3]; // sudut kiri bawah
  const na = K[n - 1], nb = B[2];
  s += pgArc(V, na, nb, 18, 'pk', 2.2) + pgALab(V, na, nb, 'x', 'pk', 34, 17);
  return pgSvg(s, `Segi empat sama dan empat ${pgSek(n)}`, 320, 300);
}
// poligon sekata n sisi diapit dua buah rombus pada garis yang sama
function pgRombus(n) {
  const g = pgPadaSisi([0, 0], [60, 0], n, -1), v = [g[2][0] - 60, g[2][1]], w = [-v[0], v[1]], kn = [[60, 0], [120, 0], [120 + v[0], v[1]], [60 + v[0], v[1]]], kr = [[0, 0], [-60, 0], [-60 + w[0], w[1]], [w[0], w[1]]], q = pgMuat([g, kn, kr], [18, 20, 322, 210]);
  let s = pgPoly(q[0], 'pu', 3, .18) + pgPoly(q[1], 'am', 3, .16) + pgPoly(q[2], 'am', 3, .16); const V = q[1][2]; s += pgArc(V, q[1][1], q[1][3], 18, 'pk', 2.2) + pgALab(V, q[1][1], q[1][3], 'x', 'pk', 34, 17);
  return pgSvg(s, `${pgCap(pgSek(n))} dan dua buah rombus`, 340, 230);
}
// poligon sekata berlabel dengan garis atau sudut tambahan. o: { diag: [i, j], sudut: [[V, A, B, label, jarak]], sambung: [i, j, huruf], pel }
function pgSekLab(n, o) {
  const tapak = Math.PI / 180, C = [165, 128], R = 96, v = Array.from({ length: n }, (_, i) => { const a = (n % 2 ? -90 : -90 - 180 / n) + 360 * i / n; return [C[0] + R * Math.cos(a * tapak), C[1] + R * Math.sin(a * tapak)]; });
  let s = pgPoly(v, 'tr', 3.2, .12); if (o.bulat) s = `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" style="stroke:var(--mu)" stroke-width="2"/>` + s + pgL(C, v[0], 'gr', 2.4) + pgL(C, v[1], 'gr', 2.4) + pgDot(C, 'tx', 3.5) + pgT(C[0], C[1] + 17, 'O', 'tx', 15); (o.diag || []).forEach(([a, b]) => { s += pgL(v[a], v[b], 'gr', 2.6); });
  if (o.sambung) { const [a, b, h] = o.sambung, u = pgUnit(v[a], v[b]), e = pgAdd(v[b], u, 62); s += pgL(v[b], e, 'mu', 2) + pgT(e[0] + u[0] * 13, e[1] + u[1] * 13, h, 'tx', 15); if (o.pel) { const c = v[(b + (b - a + n) % n) % n]; s += pgArc(v[b], e, c, 17, 'pk', 2.2) + pgALab(v[b], e, c, o.pel, 'pk', 33, 16); } }
  (o.sudut || []).forEach(([a, b, c, t, k]) => { s += pgArc(v[a], v[b], v[c], 20, 'pk', 2.2) + pgALab(v[a], v[b], v[c], t, 'pk', k || 36, 16); });
  v.forEach((p, i) => { const u = pgUnit(C, p); s += pgT(p[0] + u[0] * 14, p[1] + u[1] * 14, 'ABCDEFGHIJ'[i], 'tx', 15); });
  return pgSvg(s, `${pgCap(pgSek(n))} ${'ABCDEFGHIJ'.slice(0, n)}`, 330, 256);
}
// poligon sekata kecil (m sisi) di dalam poligon sekata besar (n sisi), berkongsi satu sisi
function pgDalam(n, m) {
  const g = pgPadaSisi([0, 0], [60, 0], n, -1), h = pgPadaSisi([0, 0], [60, 0], m, -1), q = pgMuat([g, h], [40, 28, 300, 262]), N = 'ABCDEFGHIJ', C = pgCen(q[0]);
  let s = pgPoly(q[0], 'pk', 3, .12) + pgPoly(q[1], 'tr', 3, .22) + pgL(q[0][2], q[1][2], 'gr', 2.6);
  q[0].forEach((p, i) => { const u = pgUnit(C, p); s += pgT(p[0] + u[0] * 14, p[1] + u[1] * 14, N[i], 'tx', 15); });
  const c = pgCen(q[1]); q[1].slice(2).forEach((p, i) => { const u = pgUnit(p, c); s += pgT(p[0] + u[0] * 15, p[1] + u[1] * 15, 'PQRSTU'[i], 'tx', 14); });
  return pgSvg(s, `${pgCap(pgSek(m))} di dalam ${pgSek(n)}`, 340, 288);
}
// bentuk dengan tanda sisi dan sudut (sekata atau tak sekata) serta paksi simetrinya
const PGBTK = {
  tepat: { n: 'segi empat tepat', p: [[50, 60], [270, 60], [270, 180], [50, 180]], t: [2, 1, 2, 1], s: ['90°', '90°', '90°', '90°'], x: [[[160, 40], [160, 200]], [[30, 120], [290, 120]]], sb: 'Tidak semua sisinya sama panjang.' },
  rombus: { n: 'rombus', p: pgAngEq([60, 120, 60, 120]), t: [1, 1, 1, 1], s: ['60°', '120°', '60°', '120°'], pep: 1, sb: 'Tidak semua sudut pedalamannya sama saiz.' },
  sama: { n: 'segi empat sama', p: [[95, 55], [225, 55], [225, 185], [95, 185]], t: [1, 1, 1, 1], s: ['90°', '90°', '90°', '90°'], ok: 1 },
  kaki: { n: 'segi tiga sama kaki', p: [[160, 40], [240, 190], [80, 190]], t: [1, 0, 1], s: ['56°', '62°', '62°'], x: [[[160, 22], [160, 208]]], sb: 'Tidak semua sisinya sama panjang.' },
  heks: { n: 'heksagon', p: pgAngEq([100, 130, 130, 100, 130, 130]), t: [1, 1, 1, 1, 1, 1], s: ['100°', '130°', '130°', '100°', '130°', '130°'], sb: 'Tidak semua sudut pedalamannya sama saiz.' },
  rumah: { n: 'pentagon', p: pgAngEq([90, 90, 150, 60, 150], [50, 20, 270, 222]), t: [1, 1, 1, 1, 1], s: ['90°', '90°', '150°', '60°', '150°'], x: [[[160, 4], [160, 238]]], sb: 'Tidak semua sudut pedalamannya sama saiz.' },
  lelayang: { n: 'lelayang', p: [[160, 30], [235, 90], [160, 215], [85, 90]], t: [1, 2, 2, 1], x: [[[160, 12], [160, 232]]] },
  selari: { n: 'segi empat selari', p: [[100, 65], [285, 65], [220, 180], [35, 180]], t: [2, 1, 2, 1], x: [] },
  trap: { n: 'trapezium sama kaki', p: [[110, 60], [210, 60], [275, 180], [45, 180]], t: [0, 1, 0, 1], x: [[[160, 40], [160, 200]]] },
  takSama: { n: 'segi tiga', p: [[90, 50], [280, 180], [40, 180]], t: [0, 0, 0], x: [] }
};
// poligon dengan semua sisi sama panjang dan sudut pedalaman yang diberi
function pgAngEq(a, kotak) { const p = [[0, 0]]; let d = 0; for (let i = 1; i < a.length; i++) { const u = p[p.length - 1]; p.push([u[0] + Math.cos(d), u[1] - Math.sin(d)]); d += (180 - a[i]) * Math.PI / 180; } return pgFit(p, kotak || [50, 42, 270, 200]); }
function pgBtk(k, o = {}) {
  const b = PGBTK[k], p = b.p, n = p.length; let s = pgPoly(p, 'tr', 3.2, .13); p.forEach((V, i) => { const A = p[(i + n - 1) % n], B = p[(i + 1) % n]; if (b.t[i]) s += pgTick(V, B, 'tx', b.t[i]); if (o.sudut && b.s) s += b.s[i] === '90°' ? pgArc(V, A, B, 13, 'am', 2.2, true) : pgArc(V, A, B, 14, 'am', 2.2) + pgALab(V, A, B, b.s[i], 'am', b.s[i] === '150°' ? 31 : 34, 13); });
  if (o.paksi) (b.pep ? [[p[0], p[2]], [p[1], p[3]]] : b.x).forEach(([a, c]) => { const u = pgUnit(a, c), k2 = b.pep ? 14 : 0; s += pgL(pgAdd(a, u, -k2), pgAdd(c, u, k2), 'pu', 2.5, true); });
  return pgSvg(s, pgCap(b.n), 320, 240);
}
// jawapan pembinaan segi tiga sama sisi / segi empat sama dengan jangka lukis dan pembaris
function pgBina(jenis, j) {
  const A = [85, 210], B = [235, 210], R = 150; let s = '';
  const lengkok = (c, a1, a2) => { const f = a => [c[0] + R * Math.cos(a * Math.PI / 180), c[1] - R * Math.sin(a * Math.PI / 180)], p = f(a1), q = f(a2); return `<path d="M${p.map(pgR1).join(' ')}A${R} ${R} 0 0 0 ${q.map(pgR1).join(' ')}" fill="none" style="stroke:var(--pk)" stroke-width="2"/>`; };
  if (jenis === 'tiga') { const C = [160, 210 - R * Math.sin(Math.PI / 3)]; s = pgPoly([A, B, C], 'tr', 3.2, .13) + lengkok(A, 48, 72) + lengkok(B, 108, 132) + pgT(160, C[1] - 16, 'C'); }
  else { const D = [85, 60], C = [235, 60]; s = pgL([85, 210], [85, 36], 'mu', 1.8) + pgPoly([A, B, C, D], 'tr', 3.2, .13) + lengkok(A, 80, 100) + lengkok(B, 80, 100) + lengkok(D, -10, 10) + `<path d="M85 197h13v13" fill="none" style="stroke:var(--tx)" stroke-width="2"/>` + pgT(68, 44, 'D') + pgT(252, 44, 'C'); }
  return pgSvg(s + pgT(72, 218, 'A') + pgT(248, 218, 'B') + pgT(160, 228, `${j} cm`, 'mu', 14), 'Pembinaan dengan jangka lukis dan pembaris', 320, 244);
}

/* =================== QV =================== */
const PG1 = d => ({ q: d.q });
const QV = { pg: [PG1] };
const pgPanjang = q => (!q.includes('"qj"') && (q.includes('"bh"') || q.replace(/<[^>]+>/g, '').length > 135) ? `<span class="qj">${q}</span>` : q);
const pgQ = o => GEN_LQ('pg', { q: pgPanjang(o.q), ans: o.ans, work: o.work }, Object.assign({}, o.fig ? { fig: o.fig } : {}, o.figAns ? { figAns: o.figAns } : {}, o.kind ? { kind: o.kind } : {}));
const pgPilih = (senarai, r, i) => pgQ(senarai[i == null ? r.i(0, senarai.length - 1) : i % senarai.length](r));
const PG = {};
const PGX = pgE('x');

/* =================== 4.1 · mudah =================== */
PG.nama = (r, i) => {
  if (i == null ? r.i(0, 2) : i % 3) { const n = r.p([5, 6, 7, 8, 9, 10]); return pgQ({ q: 'Namakan poligon yang ditunjukkan dalam gambar rajah.', ans: pgCap(pgNama(n)), work: [`Poligon itu mempunyai ${n} sisi.`, `Poligon yang mempunyai ${n} sisi ialah ${pgNama(n)}.`], fig: n <= 6 && r.i(0, 1) ? pgAngFig(r, pgSudut(r, n), Array(n).fill(null)) : pgRegFig(n) }); }
  const n = r.p([5, 6, 7, 8, 9, 10]); return pgQ({ q: `Nyatakan bilangan sisi dan bilangan bucu bagi sebuah ${pgNama(n)}.`, ans: `${n} sisi dan ${n} bucu`, work: [`${pgCap(pgNama(n))} mempunyai ${n} sisi.`, 'Bilangan bucu sebuah poligon sama dengan bilangan sisinya.'] });
};
PG.jadual = r => {
  const [a, b, c] = r.p([[6, 7, 8], [5, 8, 9], [7, 9, 10], [5, 6, 10], [6, 9, 7]]), k = r.i(0, 2), N = [a, b, c].map((_, i, S) => S[(i + k) % 3]);
  return pgQ({ q: 'Lengkapkan jadual dengan ciri-ciri poligon sekata.', ans: N.map(n => `${pgCap(pgSek(n))}: ${n} sisi, ${n} bucu, ${n} paksi simetri`).join('<br>'), work: ['Bilangan bucu sebuah poligon sama dengan bilangan sisinya.', 'Bilangan paksi simetri bagi sebuah poligon sekata adalah sama dengan bilangan sisi poligon itu.'], fig: pgTbl(['Poligon', 'Sisi', 'Bucu', 'Paksi simetri'], [[pgCap(PGNAMA[N[0]]), '', '', ''], ['', N[1], '', ''], ['', '', '', N[2]]]) });
};
PG.sekata = (r, i) => {
  const k = pgIkut(r, i, ['tepat', 5, 'rombus', 'kaki', 8, 'heks', 'sama', 'rumah', 3, 7, 6]);
  if (typeof k === 'number') return pgQ({ q: 'Tentukan sama ada poligon dalam gambar rajah ialah poligon sekata atau poligon tak sekata. Berikan sebab untuk jawapan anda.', ans: 'Poligon sekata. Semua sisinya sama panjang dan semua sudut pedalamannya sama saiz.', work: ['Tanda pada sisi menunjukkan semua sisi sama panjang.', 'Tanda pada sudut menunjukkan semua sudut pedalaman sama saiz.'], fig: pgRegFig(k, { ticks: true, angAll: ' ' }) });
  const b = PGBTK[k]; return pgQ({ q: 'Tentukan sama ada poligon dalam gambar rajah ialah poligon sekata atau poligon tak sekata. Berikan sebab untuk jawapan anda.', ans: b.ok ? 'Poligon sekata. Semua sisinya sama panjang dan semua sudut pedalamannya sama saiz.' : `Poligon tak sekata. ${b.sb}`, work: ['Poligon sekata mempunyai semua sisi yang sama panjang dan semua sudut pedalaman yang sama saiz.', b.ok ? 'Kedua-dua syarat dipenuhi.' : b.sb], fig: pgBtk(k, { sudut: true }) });
};
PG.paksi = (r, i) => {
  const k = pgIkut(r, i, ['tepat', 'kaki', 5, 'selari', 'rombus', 'trap', 6, 'lelayang', 'takSama', 4, 'rumah']);
  if (typeof k === 'number') { const n = r.p({ 5: [5, 7, 9], 6: [6, 8, 10], 4: [3, 4] }[k]); return pgQ({ q: `Gambar rajah menunjukkan sebuah ${pgSek(n)}. Nyatakan bilangan paksi simetrinya.`, ans: `${n} paksi simetri`, work: ['Bilangan paksi simetri bagi sebuah poligon sekata adalah sama dengan bilangan sisinya.', `${pgCap(pgSek(n))} mempunyai ${n} sisi.`], fig: pgRegFig(n, { ticks: true }), figAns: pgRegFig(n, { axes: true }) }); }
  const b = PGBTK[k], m = b.pep ? 2 : b.x.length; return pgQ({ q: `Gambar rajah menunjukkan sebuah ${b.n}. Tentukan bilangan paksi simetrinya, jika ada.`, ans: m ? `${m} paksi simetri` : 'Tiada paksi simetri', work: [m ? 'Apabila dilipat di sepanjang paksi simetri, kedua-dua bahagian bertindih dengan tepat.' : 'Tiada lipatan yang menghasilkan dua bahagian yang bertindih dengan tepat.'], fig: pgBtk(k), figAns: m ? pgBtk(k, { paksi: true }) : '' });
};
const PGBS1 = [
  ['Rombus ialah poligon sekata kerana semua sisinya sama panjang.', 0, 'Sudut pedalaman rombus tidak semuanya sama saiz.'],
  ['Heksagon sekata mempunyai enam paksi simetri.', 1, 'Bilangan paksi simetri bagi poligon sekata sama dengan bilangan sisinya.'],
  ['Segi empat tepat ialah poligon sekata kerana semua sudut pedalamannya 90°.', 0, 'Sisi segi empat tepat tidak semuanya sama panjang.'],
  ['Segi empat sama hanya mempunyai dua paksi simetri.', 0, 'Segi empat sama ialah poligon sekata dengan empat sisi, maka terdapat empat paksi simetri.'],
  ['Segi tiga sama sisi ialah poligon sekata.', 1, 'Semua sisinya sama panjang dan semua sudut pedalamannya 60°.'],
  ['Semua sudut pedalaman sebuah nonagon sekata adalah kongruen.', 1, 'Semua sudut pedalaman poligon sekata sama saiz.'],
  ['Poligon sekata yang mempunyai lapan bucu ialah heksagon sekata.', 0, 'Poligon yang mempunyai lapan bucu ialah oktagon.']
];
PG.bs1 = (r, i) => { const [s, ok, w] = pgIkut(r, i, PGBS1); return pgQ({ q: `Tentukan sama ada pernyataan yang berikut betul atau salah. Berikan sebab untuk jawapan anda.<br>${s}`, ans: `${ok ? 'Betul' : 'Salah'}. ${w}`, work: ['Poligon sekata mempunyai semua sisi yang sama panjang dan semua sudut pedalaman yang sama saiz.', w] }); };
PG.pusat = r => { const n = r.p([4, 5, 6, 8, 9, 10, 12]); return pgQ({ q: `Sebuah ${pgSek(n)} dilukis dengan membahagi sudut di pusat bulatan secara sama saiz. Hitung nilai setiap sudut di pusat bulatan itu.`, ans: pgD(360 / n), work: [`Sudut di pusat bulatan dibahagi kepada ${n} bahagian yang sama saiz.`, `360° ÷ ${n} = ${pgD(360 / n)}`] }); };

/* =================== 4.1 · sederhana =================== */
PG.pusatN = r => { const n = r.p([5, 6, 8, 9, 10, 12, 15]), a = 360 / n; return pgQ({ q: `Gambar rajah menunjukkan sebahagian daripada pembinaan sebuah poligon sekata di dalam bulatan berpusat ${pgE('O')}.<br>Berapakah bilangan sisi poligon sekata itu?`, ans: `${n} sisi`, work: ['Sudut di pusat bulatan = 360° ÷ bilangan sisi', `Bilangan sisi = 360° ÷ ${pgD(a)} = ${n}`], fig: pgPusatFig(n, pgD(a), false), figAns: pgPusatFig(n, pgD(a), true) }); };
const PGPERI = [
  r => { const [n, a, m] = r.p([[6, 10, 5], [8, 9, 6], [5, 12, 10], [10, 6, 4], [9, 8, 6]]), P = n * a; return { q: `Seutas dawai dibengkokkan untuk membentuk sebuah ${pgSek(n)} dengan panjang sisi ${a} cm. Dawai yang sama kemudian dibengkokkan semula untuk membentuk sebuah ${pgSek(m)}.<br>Hitung panjang sisi, dalam cm, ${pgSek(m)} itu.`, ans: `${pgN(P / m)} cm`, work: [`Panjang dawai = ${n} × ${a} = ${P} cm`, `Panjang sisi = ${P} ÷ ${m} = ${pgN(P / m)} cm`] }; },
  r => { const [n, a] = r.p([[7, 6], [8, 5], [9, 4], [10, 7]]); return { q: `Perimeter sebuah poligon sekata ialah ${n * a} cm. Panjang setiap sisinya ialah ${a} cm.<br>Namakan poligon itu dan nyatakan bilangan paksi simetrinya.`, ans: `${pgCap(pgSek(n))}, ${n} paksi simetri`, work: [`Bilangan sisi = ${n * a} ÷ ${a} = ${n}`, `Poligon sekata yang mempunyai ${n} sisi ialah ${pgSek(n)}.`] }; },
  r => { const [n, p] = r.p([[6, 84], [8, 120], [5, 95], [9, 108]]); return { q: `Sebuah poligon sekata mempunyai ${n} paksi simetri. Perimeter poligon itu ialah ${p} cm.<br>Hitung panjang setiap sisinya.`, ans: `${p / n} cm`, work: [`Bilangan sisi = bilangan paksi simetri = ${n}`, `Panjang setiap sisi = ${p} ÷ ${n} = ${p / n} cm`] }; }
];
PG.perimeter = (r, i) => pgPilih(PGPERI, r, i);
const PGLANGKAH = {
  tiga: j => [`Bina tembereng garis ${pgE('AB')} dengan panjang ${j} cm.`, `Bina lengkok dengan jejari ${j} cm dari titik ${pgE('A')}.`, `Bina lengkok dengan jejari ${j} cm dari titik ${pgE('B')} supaya bersilang dengan lengkok pertama. Label titik persilangan sebagai ${pgE('C')}.`, `Lukis garis dari ${pgE('A')} ke ${pgE('C')} dan dari ${pgE('B')} ke ${pgE('C')}.`],
  empat: j => [`Bina tembereng garis ${pgE('AB')} dengan panjang ${j} cm.`, `Bina satu garis serenjang dengan ${pgE('AB')} yang melalui titik ${pgE('A')}.`, `Bina lengkok dengan jejari ${j} cm dari titik ${pgE('A')} supaya memotong garis serenjang itu. Label titik persilangan sebagai ${pgE('D')}.`, `Bina lengkok dengan jejari ${j} cm dari titik ${pgE('B')} dan dari titik ${pgE('D')}. Label titik persilangan sebagai ${pgE('C')} dan lengkapkan segi empat sama itu.`],
  enam: j => [`Bina sebuah bulatan berjejari ${j} cm dan tandakan titik ${pgE('A')} pada lilitannya.`, `Bina lengkok dengan jejari ${j} cm dari titik ${pgE('A')} dan label titik persilangan pada lilitan sebagai ${pgE('B')}.`, `Ulang langkah yang sama dari titik ${pgE('B')} dan seterusnya sehingga mendapat titik ${pgE('F')}.`, `Sambungkan titik ${pgE('A')}, ${pgE('B')}, ${pgE('C')}, ${pgE('D')}, ${pgE('E')} dan ${pgE('F')} dengan garis lurus.`]
};
PG.bina = (r, i) => {
  const k = pgIkut(r, i, ['tiga', 'empat', 'enam', 'pusat', 'pusat2']), j = r.p(k === 'enam' ? [3, 3.5, 4, 4.5, 5] : [4, 4.5, 5, 5.5, 6]);
  if (k === 'pusat' || k === 'pusat2') { const n = r.p(k === 'pusat' ? [5, 10] : [8, 9]), a = 360 / n, R = r.p([4, 5, 6]); return pgQ({ q: `Lukis sebuah ${pgSek(n)} di dalam bulatan berjejari ${R} cm dengan membahagi sudut di pusat bulatan secara sama saiz.`, ans: `Setiap sudut di pusat bulatan ialah ${pgD(a)}.`, work: [`Lukis sebuah bulatan berjejari ${R} cm dan tandakan pusatnya, ${pgE('O')}.`, `Sudut di pusat bulatan = 360° ÷ ${n} = ${pgD(a)}`, `Dengan menggunakan protraktor, bahagikan sudut di pusat kepada ${n} sudut yang bersaiz ${pgD(a)}.`, 'Sambungkan titik-titik pada lilitan dengan garis lurus.'], figAns: pgPusatFig(n, pgD(a), true), kind: 'lukis' }); }
  return pgQ({ q: `Bina sebuah ${pgSek({ tiga: 3, empat: 4, enam: 6 }[k])} ${k === 'tiga' ? 'dengan panjang sisi' : 'bersisi'} ${j} cm dengan menggunakan pembaris dan jangka lukis.`, ans: 'Rujuk rajah pembinaan.', work: PGLANGKAH[k](j), figAns: k === 'enam' ? pgJangkaFig(false, j) : pgBina(k, j), kind: 'lukis' });
};
PG.susun = (r, i) => {
  const k = pgIkut(r, i, ['enam', 'tiga', 'empat']), j = r.p([4, 5, 6]), L = PGLANGKAH[k](j), t = r.p([[2, 0, 3, 1], [1, 3, 0, 2], [3, 0, 2, 1], [2, 3, 1, 0]]);
  return pgQ({ q: `Berikut ialah langkah untuk membina sebuah ${pgSek({ tiga: 3, empat: 4, enam: 6 }[k])} bersisi ${j} cm. Susun langkah itu mengikut urutan yang betul.${t.map((x, n) => `<span class="bh"><b>${pgE('PQRS'[n])}</b> &nbsp;${L[x]}</span>`).join('')}`, ans: [0, 1, 2, 3].map(x => pgE('PQRS'[t.indexOf(x)])).join(', '), work: L.map((s, n) => `Langkah ${n + 1}: ${s}`) });
};
PG.rasional = (r, i) => pgQ(pgIkut(r, i, [
  () => { const j = r.p([4, 5, 6, 7]); return { q: `Dalam pembinaan segi tiga sama sisi ${pgE('ABC')}, lengkok dibina dari titik ${pgE('A')} dan dari titik ${pgE('B')} dengan jejari ${j} cm, iaitu sama dengan panjang ${pgE('AB')}.<br>Mengapakah kedua-dua lengkok itu mesti mempunyai jejari yang sama dengan panjang ${pgE('AB')}?`, ans: `Supaya ${pgE('AC')} = ${pgE('BC')} = ${pgE('AB')} = ${j} cm, iaitu ketiga-tiga sisi sama panjang.`, work: [`Titik ${pgE('C')} terletak pada lengkok dari ${pgE('A')}, maka ${pgE('AC')} = ${j} cm.`, `Titik ${pgE('C')} juga terletak pada lengkok dari ${pgE('B')}, maka ${pgE('BC')} = ${j} cm.`], fig: pgBina('tiga', j) }; },
  () => { const j = r.p([3, 4, 5, 6]); return { q: `Sebuah heksagon sekata dibina di dalam bulatan berjejari ${j} cm. Setiap bucunya ditandakan dengan bukaan jangka lukis ${j} cm.<br>Mengapakah panjang sisi heksagon sekata itu sama dengan jejari bulatan?`, ans: `Setiap segi tiga yang dibentuk oleh dua jejari dan satu sisi heksagon ialah segi tiga sama sisi.`, work: ['Sudut di pusat bulatan = 360° ÷ 6 = 60°', 'Dua sisi segi tiga itu ialah jejari, maka dua sudut yang lain = (180° − 60°) ÷ 2 = 60°.', 'Semua sudutnya 60°, maka segi tiga itu ialah segi tiga sama sisi.'], fig: pgJangkaFig(false, j) }; }])());
PG.separuh = r => { const n = r.p([6, 8, 9, 10, 5]), N = r.p(['Encik Zaidi', 'Puan Mary', 'Encik Siva']); return pgQ({ q: `Gambar rajah menunjukkan separuh daripada kebun sayur ${N} yang berbentuk poligon sekata. Garis putus-putus ialah paksi simetri kebun itu.<br>Apakah bentuk sebenar kebun sayur itu?`, ans: pgCap(pgSek(n)), work: [n % 2 ? `Terdapat ${(n - 1) / 2} sisi penuh dan separuh sisi pada bahagian yang ditunjukkan.` : `Terdapat ${n / 2} sisi pada bahagian yang ditunjukkan.`, n % 2 ? `Bilangan sisi = 2 × ${(n - 1) / 2} + 1 = ${n}` : `Bilangan sisi = 2 × ${n / 2} = ${n}`], fig: pgSeparuh(n, '') }); };

/* =================== 4.1 · sukar =================== */
const PGK1A = [
  r => { const j = r.p([4, 5, 6, 8]); return { q: pgJ(`Azreen melukis logo kelabnya yang berbentuk heksagon sekata ${pgE('ABCDEF')} di dalam sebuah bulatan. Pusat bulatan itu ialah ${pgE('O')} dan jejarinya ialah ${j} cm.`, `Hitung ∠${pgE('AOB')}.`, `Apakah jenis segi tiga ${pgE('OAB')}? Berikan sebab untuk jawapan anda.`, 'Hitung perimeter logo itu.'), ans: pgA('60°', 'Segi tiga sama sisi, kerana semua sudutnya ialah 60°.', `${6 * j} cm`), work: [`∠${pgE('AOB')} = 360° ÷ 6 = 60°`, `${pgE('OA')} = ${pgE('OB')}, maka ∠${pgE('OAB')} = ∠${pgE('OBA')} = (180° − 60°) ÷ 2 = 60°`, `${pgE('AB')} = ${pgE('OA')} = ${j} cm, maka perimeter = 6 × ${j} = ${6 * j} cm`], fig: pgSekLab(6, { bulat: 1 }) }; },
  r => { const [L, m] = r.p([[60, 6], [72, 8], [90, 9], [48, 6]]), F = [3, 4, 5, 6, 7, 8, 9, 10].filter(n => L % n === 0 && L / n >= m); return { q: `Seutas dawai yang panjangnya ${L} cm akan dibengkokkan untuk membentuk sebuah poligon sekata yang mempunyai tidak lebih daripada 10 sisi. Panjang setiap sisi mesti nombor bulat, dalam cm, dan tidak kurang daripada ${m} cm.<br>Senaraikan semua poligon sekata yang boleh dibentuk.`, ans: F.map(n => `${pgCap(pgSek(n))} (sisi ${L / n} cm)`).join('<br>'), work: [`Bilangan sisi mesti faktor bagi ${L}, iaitu dari 3 hingga 10.`, ...F.map(n => `${L} ÷ ${n} = ${L / n} cm`), [3, 4, 5, 6, 7, 8, 9, 10].filter(n => L % n === 0 && L / n < m).map(n => `${L} ÷ ${n} = ${L / n} cm (kurang daripada ${m} cm)`).join(', ')].filter(Boolean) }; },
  r => { const [k, t] = r.p([[2, 3], [4, 3], [2, 4], [3, 2]]), n = 12 / k, m = 12 / t, U = (a, s) => Array.from({ length: 12 / s }, (_, i) => (i * s) || 12); return { q: pgJ('Nombor 1 hingga 12 pada muka sebuah jam berbentuk bulatan disusun pada jarak yang sama.', `Arvind menyambungkan nombor ${U(0, k).join(', ')} dan kembali ke nombor 12 dengan garis lurus. Namakan poligon sekata yang terbentuk.`, `Nombor yang manakah perlu disambungkan untuk membentuk sebuah ${pgSek(m)} bermula dengan nombor 12?`), ans: pgA(pgCap(pgSek(n)), U(0, t).join(', ')), work: [`${n} titik pada jarak yang sama disambungkan, maka terbentuk ${pgSek(n)}.`, `${pgCap(pgSek(m))} mempunyai ${m} bucu.`, `12 ÷ ${m} = ${t}, maka sambungkan setiap nombor yang ke-${t}.`] }; }
];
const PGK1B = [
  r => { const [a, ok] = r.p([[50, 0], [80, 0], [24, 1], [40, 1], [100, 0]]), N = r.p(PGORANG); return { q: `${N} ingin melukis sebuah poligon sekata dengan membahagi sudut di pusat bulatan kepada beberapa sudut yang sama saiz, iaitu ${a}° setiap satu.<br>Bolehkah ${N} melukis poligon sekata itu? Jelaskan jawapan anda.`, ans: ok ? `Boleh. 360° ÷ ${a}° = ${360 / a}, maka poligon sekata itu mempunyai ${360 / a} sisi.` : `Tidak boleh. 360° tidak boleh dibahagi tepat dengan ${a}°, sedangkan bilangan sisi mesti nombor bulat.`, work: ['Bilangan sisi = 360° ÷ sudut di pusat bulatan', `360° ÷ ${a}° = ${pgN(360 / a)}`] }; },
  r => { const [n, s, j] = r.p([[5, 24, 3], [6, 20, 4], [8, 15, 3], [9, 12, 2]]); return { q: pgJ(`Sebuah taman permainan berbentuk ${pgSek(n)} dengan panjang sisi ${s} m. Tiang pagar dipasang di setiap bucu dan di sepanjang setiap sisi. Jarak antara dua batang tiang yang bersebelahan ialah ${j} m.`, 'Hitung perimeter taman permainan itu.', 'Berapakah bilangan tiang pagar yang diperlukan?'), ans: pgA(`${n * s} m`, `${n * s / j} batang`), work: [`Perimeter = ${n} × ${s} = ${n * s} m`, 'Tiang dipasang mengelilingi taman, maka bilangan tiang sama dengan bilangan jarak antara tiang.', `Bilangan tiang = ${n * s} ÷ ${j} = ${n * s / j}`] }; },
  r => { const k = r.i(0, 1), N = r.p(PGORANG); return { q: `${N} berkata, "Jika semua ${k ? 'sudut pedalaman' : 'sisi'} sebuah segi empat ${k ? 'sama saiz' : 'sama panjang'}, segi empat itu mesti sebuah poligon sekata."<br>Adakah pernyataan ${N} betul? Berikan satu contoh untuk menyokong jawapan anda.`, ans: k ? 'Tidak betul. Contohnya, semua sudut pedalaman segi empat tepat ialah 90° tetapi sisinya tidak semuanya sama panjang.' : 'Tidak betul. Contohnya, semua sisi rombus sama panjang tetapi sudut pedalamannya tidak semuanya sama saiz.', work: ['Poligon sekata mesti memenuhi dua syarat: semua sisi sama panjang dan semua sudut pedalaman sama saiz.', k ? 'Segi empat tepat hanya memenuhi syarat sudut.' : 'Rombus hanya memenuhi syarat sisi.'], figAns: pgBtk(k ? 'tepat' : 'rombus', { sudut: true }) }; }
];
const PGK1C = [
  r => { const [n, p] = r.p([[8, 96], [9, 108], [5, 85], [10, 120]]); return { q: pgJ(`Sebuah bingkai cermin berbentuk poligon sekata mempunyai ${n} paksi simetri. Perimeter bingkai itu ialah ${p} cm.`, 'Namakan bentuk bingkai itu.', 'Hitung panjang setiap sisinya.', 'Bingkai itu dilukis dengan membahagi sudut di pusat bulatan secara sama saiz. Hitung nilai setiap sudut di pusat bulatan.'), ans: pgA(pgCap(pgSek(n)), `${p / n} cm`, pgD(360 / n)), work: [`Bilangan sisi = bilangan paksi simetri = ${n}`, `Panjang setiap sisi = ${p} ÷ ${n} = ${p / n} cm`, `Sudut di pusat bulatan = 360° ÷ ${n} = ${pgD(360 / n)}`] }; },
  r => { const n = r.p([5, 8, 9, 10]), a = 360 / n, b = (180 - a) / 2; return { q: pgJ(`Sebuah ${pgSek(n)} dilukis di dalam bulatan berpusat ${pgE('O')}. ${pgE('P')} dan ${pgE('Q')} ialah dua bucu yang bersebelahan.`, `Hitung ∠${pgE('POQ')}.`, `Hitung ∠${pgE('OPQ')}.`, `Seterusnya, tentukan sudut pedalaman ${pgSek(n)} itu.`), ans: pgA(pgD(a), pgD(b), pgD(2 * b)), work: [`∠${pgE('POQ')} = 360° ÷ ${n} = ${pgD(a)}`, `${pgE('OP')} = ${pgE('OQ')}, maka ∠${pgE('OPQ')} = (180° − ${pgD(a)}) ÷ 2 = ${pgD(b)}`, `Garis ${pgE('OP')} membahagi dua sama sudut pedalaman di ${pgE('P')}.`, `Sudut pedalaman = 2 × ${pgD(b)} = ${pgD(2 * b)}`] }; }
];
PG.k1a = (r, i) => pgPilih(PGK1A, r, i);
PG.k1b = (r, i) => pgPilih(PGK1B, r, i);
PG.k1c = (r, i) => pgPilih(PGK1C, r, i);

/* =================== 4.2 · mudah =================== */
PG.segiTiga = (r, i) => {
  const n = r.p([5, 6, 7, 8, 9, 10]);
  if (i == null ? r.i(0, 1) : i % 2 === 0) { const v = pgReg(160, 130, 102, n), f = b => pgSvg(pgPoly(v, 'tr', 3.2, .13) + (b ? v.slice(2, -1).map(p => pgL(v[0], p, 'am', 2, true)).join('') : ''), pgCap(pgNama(n))); return pgQ({ q: `Nyatakan bilangan segi tiga yang terbentuk dalam sebuah ${pgNama(n)} apabila satu bucunya disambungkan kepada bucu-bucu yang lain. Seterusnya, hitung hasil tambah sudut pedalaman ${pgNama(n)} itu.`, ans: `${n - 2} segi tiga<br>Hasil tambah sudut pedalaman = ${pgD(pgJum(n))}`, work: [`Bilangan segi tiga = ${n} − 2 = ${n - 2}`, `Hasil tambah sudut pedalaman = ${n - 2} × 180° = ${pgD(pgJum(n))}`], fig: f(0), figAns: f(1) }); }
  const m = r.p([11, 12, 13, 14, 15, 16, 18, 20]); return pgQ({ q: `Nyatakan bilangan segi tiga yang terbentuk apabila satu bucu sebuah poligon ${m} sisi disambungkan kepada bucu-bucu yang lain.`, ans: `${m - 2} segi tiga`, work: [`Bilangan segi tiga = ${pgE('n')} − 2`, `= ${m} − 2 = ${m - 2}`] });
};
PG.jumlah = r => { const n = r.p([5, 6, 7, 8, 9, 10, 11, 12, 13, 15]); return pgQ({ q: `Hitung hasil tambah sudut pedalaman sebuah ${pgNama(n)}.`, ans: pgD(pgJum(n)), work: [`Hasil tambah sudut pedalaman = (${pgE('n')} − 2) × 180°`, `= (${n} − 2) × 180°`, `= ${pgD(pgJum(n))}`] }); };
PG.jumlahN = r => { const n = r.p([5, 6, 7, 8, 9, 10, 11, 12, 14, 17]), S = pgJum(n); return pgQ({ q: `Tentukan bilangan sisi bagi poligon yang mempunyai hasil tambah sudut pedalaman ${pgD(S)}.`, ans: `${n} sisi`, work: [`(${pgE('n')} − 2) × 180° = ${pgD(S)}`, `${pgE('n')} − 2 = ${pgN(S)} ÷ 180 = ${n - 2}`, `${pgE('n')} = ${n}`] }); };
PG.namaSudut = r => { const n = r.p([3, 4]), h = 'abcdefgh'.slice(0, 2 * n).split(''), k = r.i(0, 1), L = Array.from({ length: n }, (_, i) => ((i + k) % 2 ? { d: h[2 * i], l: h[2 * i + 1] } : { d: h[2 * i + 1], l: h[2 * i] })); return pgQ({ q: `Namakan semua sudut pedalaman dan sudut peluaran bagi ${pgNama(n)} dalam gambar rajah.`, ans: `Sudut pedalaman: ${pgDan(L.map(x => x.d).sort().map(pgE))}<br>Sudut peluaran: ${pgDan(L.map(x => x.l).sort().map(pgE))}`, work: ['Sudut pedalaman terbentuk oleh dua sisi bersebelahan di dalam poligon.', 'Sudut peluaran terbentuk apabila satu sisi poligon dipanjangkan.'], fig: pgMix(r, pgSudut(r, n), L) }); };
PG.cariPed = r => { const n = r.p([4, 4, 5, 6]), a = pgSudut(r, n), k = r.i(0, n - 1), g = a.filter((_, i) => i !== k), s = pgSum(g); return pgQ({ q: `Gambar rajah menunjukkan sebuah ${pgNama(n)}. Hitung nilai ${PGX}.`, ans: `${PGX} = ${a[k]}°`, work: [`Hasil tambah sudut pedalaman = (${n} − 2) × 180° = ${pgD(pgJum(n))}`, `${PGX} + ${g.map(v => v + '°').join(' + ')} = ${pgD(pgJum(n))}`, `${PGX} = ${pgD(pgJum(n))} − ${pgD(s)} = ${a[k]}°`], fig: pgMix(r, a, a.map((v, i) => ({ d: i === k ? 'x' : v + '°' }))) }); };
PG.cariPel = r => { const n = r.p([3, 4, 4, 5]), a = pgSudut(r, n), k = r.i(0, n - 1), e = a.map(v => 180 - v), g = e.filter((_, i) => i !== k), s = pgSum(g); return pgQ({ q: `Hitung nilai ${PGX} bagi ${pgNama(n)} dalam gambar rajah.`, ans: `${PGX} = ${e[k]}°`, work: ['Hasil tambah sudut peluaran = 360°', `${PGX} + ${g.map(v => v + '°').join(' + ')} = 360°`, `${PGX} = 360° − ${pgD(s)} = ${e[k]}°`], fig: pgMix(r, a, e.map((v, i) => ({ l: i === k ? 'x' : v + '°' }))) }); };
const PGDIV = [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20];
PG.sudutSekata = (r, i) => { const n = r.p(PGDIV.slice(1)); return (i == null ? r.i(0, 1) : i % 2) ? pgQ({ q: `Hitung nilai sudut peluaran bagi sebuah ${pgSek(n)}.`, ans: pgD(360 / n), work: ['Hasil tambah sudut peluaran = 360°', `Sudut peluaran = 360° ÷ ${n} = ${pgD(360 / n)}`] }) : pgQ({ q: `Hitung nilai sudut pedalaman bagi sebuah ${pgSek(n)}.`, ans: pgD(pgPed(n)), work: [`Hasil tambah sudut pedalaman = (${n} − 2) × 180° = ${pgD(pgJum(n))}`, `Sudut pedalaman = ${pgD(pgJum(n))} ÷ ${n} = ${pgD(pgPed(n))}`] }); };

/* =================== 4.2 · sederhana =================== */
PG.pqr = r => {
  const n = r.p([3, 4, 4, 5]), a = pgSudut(r, n), h = ['p', 'q', 'r'];
  // satu bucu tidak diberi langsung (dicari dengan hasil tambah sudut); bucu lain: satu sudut diberi, satu dicari
  const t = pgShuf(r, a.map((_, i) => i)), L = a.map(() => ({})), kerja = [], jwp = {}; let hi = 0;
  const X0 = t[0], lain = t.slice(1), dedah = {}; lain.forEach((v, i) => {
    if (i < 2) { const H = h[hi++]; if (i % 2 === 0) { L[v] = { d: H, l: (180 - a[v]) + '°' }; jwp[H] = a[v]; kerja.push(`${pgE(H)} = 180° − ${180 - a[v]}° = ${a[v]}°`); } else { L[v] = { d: a[v] + '°', l: H }; jwp[H] = 180 - a[v]; kerja.push(`${pgE(H)} = 180° − ${a[v]}° = ${180 - a[v]}°`); } }
    else L[v] = { d: a[v] + '°' };
  });
  const H = h[hi]; L[X0] = { d: H }; jwp[H] = a[X0]; const g = a.filter((_, i) => i !== X0);
  kerja.push(`${pgE(H)} + ${g.map(v => v + '°').join(' + ')} = ${pgD(pgJum(n))}`, `${pgE(H)} = ${pgD(pgJum(n))} − ${pgD(pgSum(g))} = ${a[X0]}°`);
  return pgQ({ q: `Hitung nilai ${pgE('p')}, ${pgE('q')} dan ${pgE('r')} dalam gambar rajah.`, ans: h.map(x => `${pgE(x)} = ${jwp[x]}°`).join(', '), work: kerja, fig: pgMix(r, a, L) });
};
PG.abc = (r, i) => {
  const n = r.p([4, 5]), a = pgSudut(r, n), luar = i == null ? r.i(0, 1) : i % 2 === 0, h = ['a', 'b', 'c'], t = [0, 1, 2], L = a.map(() => ({})); let u = 0;
  t.forEach(v => { L[v] = luar ? { l: h[u++] } : { d: h[u++] }; });
  const baki = a.map((_, k) => k).slice(3); baki.forEach((v, k) => { L[v] = luar ? { d: a[v] + '°' } : { l: (180 - a[v]) + '°' }; });
  const dik = baki.map(v => (luar ? 180 - a[v] : a[v])), T = luar ? 360 : pgJum(n), S = T - pgSum(dik);
  return pgQ({ q: `Hitung nilai ${pgE('a')} + ${pgE('b')} + ${pgE('c')} bagi ${pgNama(n)} dalam gambar rajah.`, ans: `${pgE('a')} + ${pgE('b')} + ${pgE('c')} = ${S}°`, work: [...baki.map((v, k) => `Sudut ${luar ? 'peluaran' : 'pedalaman'} = 180° − ${luar ? a[v] : 180 - a[v]}° = ${dik[k]}°`), luar ? 'Hasil tambah sudut peluaran = 360°' : `Hasil tambah sudut pedalaman = (${n} − 2) × 180° = ${pgD(T)}`, `${pgE('a')} + ${pgE('b')} + ${pgE('c')} = ${pgD(T)} − ${dik.map(v => v + '°').join(' − ')} = ${S}°`], fig: pgMix(r, a, L) });
};
PG.duaX = r => {
  const [a, x, k1, k2] = r.p([[[55, 90, 105, 110], 55, 0, 3], [[60, 120, 80, 100], 60, 0, 1], [[70, 95, 140, 55], 70, 0, 2], [[65, 110, 130, 55], 65, 0, 2], [[60, 120, 130, 110, 120], 60, 0, 1], [[115, 65, 130, 120, 110], 65, 1, 2]]), g = a.filter((_, i) => i !== k1 && i !== k2), n = a.length, T = pgJum(n);
  return pgQ({ q: `Gambar rajah menunjukkan sebuah ${pgNama(n)}. Hitung nilai ${PGX}.`, ans: `${PGX} = ${x}°`, work: [`Hasil tambah sudut pedalaman = ${pgD(T)}`, `${PGX} + 2${PGX} + ${g.map(v => v + '°').join(' + ')} = ${pgD(T)}`, `3${PGX} = ${pgD(T - pgSum(g))}`, `${PGX} = ${x}°`], fig: pgMix(r, a, a.map((v, i) => ({ d: i === k1 ? 'x' : i === k2 ? '2x' : v + '°' }))) });
};
PG.cariN = (r, i) => {
  const n = r.p([8, 9, 10, 12, 15, 18]), l = i == null ? r.i(0, 1) : i % 2 === 0;
  return pgQ({ q: 'Gambar rajah menunjukkan sebahagian daripada sebuah poligon sekata. Hitung bilangan sisi poligon itu.', ans: `${n} sisi`, work: l ? [`Bilangan sisi = 360° ÷ sudut peluaran`, `= 360° ÷ ${pgD(360 / n)} = ${n}`] : [`Sudut peluaran = 180° − ${pgD(pgPed(n))} = ${pgD(360 / n)}`, `Bilangan sisi = 360° ÷ ${pgD(360 / n)} = ${n}`], fig: pgSebahagian(n, l ? { l: pgD(360 / n) } : { d: pgD(pgPed(n)) }) });
};
PG.jumlahSekata = r => { const n = r.p([5, 6, 8, 9, 10, 12, 15, 18, 20]), S = pgJum(n); return pgQ({ q: `Hasil tambah semua sudut pedalaman sebuah poligon sekata ialah ${pgD(S)}. Hitung bilangan sisi dan sudut peluaran poligon sekata itu.`, ans: `${n} sisi, sudut peluaran = ${pgD(360 / n)}`, work: [`(${pgE('n')} − 2) × 180° = ${pgD(S)}`, `${pgE('n')} − 2 = ${n - 2}, maka ${pgE('n')} = ${n}`, `Sudut peluaran = 360° ÷ ${n} = ${pgD(360 / n)}`] }); };
const PGDUA = [[8, 5], [6, 5], [5, 4], [6, 4], [10, 5], [8, 4], [9, 6], [12, 5], [10, 4]];
PG.dua = r => { const [n1, n2] = r.p(PGDUA), a = pgPed(n1), b = pgPed(n2), [c, d] = r.p([['dua buah kolam renang di sebuah pusat sukan', 'Kolam itu'], ['dua keping jubin yang dicantumkan', 'Jubin itu'], ['dua petak bunga di sebuah taman', 'Petak bunga itu']]); return pgQ({ q: `Gambar rajah menunjukkan ${c}. ${d} berbentuk ${pgSek(n1)} dan ${pgSek(n2)} yang berkongsi sisi ${pgE('AB')}. Hitung nilai ${PGX}.`, ans: `${PGX} = ${pgD(360 - a - b)}`, work: [`Sudut pedalaman ${pgSek(n1)} = 180° − (360° ÷ ${n1}) = ${pgD(a)}`, `Sudut pedalaman ${pgSek(n2)} = 180° − (360° ÷ ${n2}) = ${pgD(b)}`, `${PGX} = 360° − ${pgD(a)} − ${pgD(b)} = ${pgD(360 - a - b)}`], fig: pgDuaFig(n1, n2) }); };
const PGSILAP = [
  (r, N) => { const n = r.p([5, 6, 7, 8]); return { q: `${N} menghitung hasil tambah sudut pedalaman sebuah ${pgNama(n)} seperti yang berikut.<br>${n} × 180° = ${pgD(n * 180)}<br>Kenal pasti kesilapan ${N}. Seterusnya, hitung jawapan yang betul.`, ans: `Bilangan segi tiga dalam ${pgNama(n)} ialah ${n - 2}, bukan ${n}.<br>Hasil tambah sudut pedalaman = ${pgD(pgJum(n))}`, work: [`Bilangan segi tiga = ${n} − 2 = ${n - 2}`, `Hasil tambah sudut pedalaman = ${n - 2} × 180° = ${pgD(pgJum(n))}`] }; },
  (r, N) => { const n = r.p([5, 9, 10, 12]), a = pgPed(n); return { q: `Sudut pedalaman sebuah poligon sekata ialah ${a}°. ${N} menghitung bilangan sisinya seperti yang berikut.<br>360° ÷ ${a}° = ${pgN(360 / a)}<br>Kenal pasti kesilapan ${N}. Seterusnya, hitung jawapan yang betul.`, ans: `360° perlu dibahagi dengan sudut peluaran, bukan sudut pedalaman.<br>${n} sisi`, work: [`Sudut peluaran = 180° − ${a}° = ${pgD(360 / n)}`, `Bilangan sisi = 360° ÷ ${pgD(360 / n)} = ${n}`] }; },
  (r, N) => { const [n, m] = r.p([[5, 10], [6, 12], [9, 18], [4, 8]]); return { q: `${N} berkata, "Hasil tambah sudut peluaran sebuah ${pgNama(m)} adalah dua kali hasil tambah sudut peluaran sebuah ${pgNama(n)} kerana bilangan sisinya dua kali ganda."<br>Adakah pernyataan ${N} betul? Berikan sebab untuk jawapan anda.`, ans: `Tidak betul. Hasil tambah sudut peluaran bagi mana-mana poligon ialah 360°.`, work: [`Hasil tambah sudut peluaran ${pgNama(n)} = 360°`, `Hasil tambah sudut peluaran ${pgNama(m)} = 360°`] }; }
];
PG.silap = (r, i) => pgQ(PGSILAP[i == null ? r.i(0, 2) : i % 3](r, r.p(PGORANG)));

/* =================== 4.2 · sukar =================== */
const PGK2A = [
  r => { const n = r.p([5, 6, 5, 3]), a = pgPed(n), nm = pgSek(n); return { q: `Gambar rajah menunjukkan empat buah ${nm} dan sebuah segi empat sama. Hitung nilai ${PGX}.`, ans: `${PGX} = ${pgD(270 - 2 * a)}`, work: [`Sudut pedalaman ${nm} = ${pgD(a)}`, 'Sudut pedalaman segi empat sama = 90°', `${PGX} = 360° − 90° − ${pgD(a)} − ${pgD(a)} = ${pgD(270 - 2 * a)}`], fig: pgKeliling(n) }; },
  r => { const [ns, c] = r.p([[[6, 5, 6], 'sebuah pentagon sekata dan dua buah heksagon sekata'], [[5, 4, 5], 'sebuah segi empat sama dan dua buah pentagon sekata'], [[6, 4, 5], 'sebuah heksagon sekata, sebuah segi empat sama dan sebuah pentagon sekata'], [[8, 3, 4], 'sebuah oktagon sekata, sebuah segi tiga sama sisi dan sebuah segi empat sama'], [[5, 6, 3], 'sebuah pentagon sekata, sebuah heksagon sekata dan sebuah segi tiga sama sisi']]), a = ns.map(pgPed), v = 360 - pgSum(a); return { q: `Gambar rajah menunjukkan ${c} yang bertemu di satu titik. Hitung nilai ${PGX}.`, ans: `${PGX} = ${pgD(v)}`, work: [...[...new Set(ns)].map(n => `Sudut pedalaman ${pgSek(n)} = ${pgD(pgPed(n))}`), `${PGX} = 360° − ${a.map(pgD).join(' − ')} = ${pgD(v)}`], fig: pgDiTitik(ns, 'x') }; },
  r => { const n = r.p([5, 6, 8, 10]), a = 360 / n; return { q: `Devi mereka bentuk sebuah bingkai gambar. Bingkai itu terdiri daripada sebuah ${pgSek(n)} dan dua buah rombus yang terletak pada satu garis lurus. Hitung nilai ${PGX}.`, ans: `${PGX} = ${pgD(a)}`, work: [`Sudut pedalaman ${pgSek(n)} = ${pgD(pgPed(n))}`, `Sudut rombus pada garis lurus = 180° − ${pgD(pgPed(n))} = ${pgD(a)}`, `Sudut bertentangan bagi rombus adalah sama, maka ${PGX} = ${pgD(a)}`], fig: pgRombus(n) }; }
];
const PGK2B = [
  r => { const n = r.p([5, 6, 9, 10]), b = Math.floor(n / 2) + 1, a = b - 1, c = b - 2, H = 'ABCDEFGHIJ'; return { q: pgJ(`Gambar rajah menunjukkan sebuah logo berbentuk ${pgSek(n)}. ${pgE(H[a] + H[b] + 'P')} ialah garis lurus.`, `Hitung nilai ${pgE('x')} dan nilai ${pgE('y')}.`, `Seterusnya, hitung nilai ${pgE('x')} + ${pgE('y')}.`), ans: pgA(`${pgE('x')} = ${pgD(180 / n)}, ${pgE('y')} = ${pgD(360 / n)}`, `${pgE('x')} + ${pgE('y')} = ${pgD(540 / n)}`), work: [`${pgE('y')} = 360° ÷ ${n} = ${pgD(360 / n)}`, `Sudut pedalaman di ${pgE(H[a])} = 180° − ${pgD(360 / n)} = ${pgD(pgPed(n))}`, `Segi tiga ${pgE(H[c] + H[a] + H[b])} ialah segi tiga sama kaki, maka ${pgE('x')} = (180° − ${pgD(pgPed(n))}) ÷ 2 = ${pgD(180 / n)}`, `${pgE('x')} + ${pgE('y')} = ${pgD(180 / n)} + ${pgD(360 / n)} = ${pgD(540 / n)}`], fig: pgSekLab(n, { diag: [[c, b]], sudut: [[c, a, b, 'x', n > 6 ? 56 : 42]], sambung: [a, b, 'P'], pel: 'y' }) }; },
  r => { const n = r.p([5, 6, 9, 10]), k = 180 / n; return { q: pgJ(`Gambar rajah menunjukkan sebuah ${pgSek(n)} ${pgE('ABCDEFGHIJ'.slice(0, n))}.`, `Hitung ∠${pgE('BAC')}.`, `Hitung ∠${pgE('ACD')}.`), ans: pgA(pgD(k), pgD(pgPed(n) - k)), work: [`∠${pgE('ABC')} = ${pgD(pgPed(n))}`, `${pgE('AB')} = ${pgE('BC')}, maka ∠${pgE('BAC')} = ∠${pgE('BCA')} = (180° − ${pgD(pgPed(n))}) ÷ 2 = ${pgD(k)}`, `∠${pgE('ACD')} = ${pgD(pgPed(n))} − ${pgD(k)} = ${pgD(pgPed(n) - k)}`], fig: pgSekLab(n, { diag: [[0, 2]] }) }; },
  r => { const [n, m] = r.p([[6, 4], [10, 5], [9, 6], [5, 3], [10, 4]]), d = pgPed(n) - pgPed(m), O = 'ABCDEFGHIJ'.slice(0, n), I = 'AB' + 'PQRSTU'.slice(0, m - 2); return { q: pgJ(`Dalam gambar rajah, ${pgE(O)} ialah sebuah ${pgSek(n)} dan ${pgE(I)} ialah sebuah ${pgSek(m)}.`, `Hitung ∠${pgE('CBP')}.`, `Hitung ∠${pgE('BCP')}.`), ans: pgA(pgD(d), pgD((180 - d) / 2)), work: [`∠${pgE('ABC')} = ${pgD(pgPed(n))} dan ∠${pgE('ABP')} = ${pgD(pgPed(m))}`, `∠${pgE('CBP')} = ${pgD(pgPed(n))} − ${pgD(pgPed(m))} = ${pgD(d)}`, `${pgE('BC')} = ${pgE('AB')} = ${pgE('BP')}, maka segi tiga ${pgE('BCP')} ialah segi tiga sama kaki.`, `∠${pgE('BCP')} = (180° − ${pgD(d)}) ÷ 2 = ${pgD((180 - d) / 2)}`], fig: pgDalam(n, m) }; }
];
const PGK2C = [
  r => { const [p, q] = r.p([[2, 7], [1, 4], [1, 5], [1, 3], [1, 8]]), h = 180 / (p + q), n = 360 / (p * h), H = k => (k === 1 ? '' : k) + pgE('h'); return { q: pgJ(`Sudut peluaran sebuah poligon sekata ialah ${H(p)}, manakala sudut pedalamannya ialah ${H(q)}.`, `Hitung nilai ${pgE('h')}.`, 'Hitung sudut pedalaman dan sudut peluaran poligon itu.', PGNAMA[n] ? 'Hitung bilangan sisi poligon itu. Seterusnya, namakan poligon tersebut.' : 'Hitung bilangan sisi poligon itu.'), ans: pgA(`${pgE('h')} = ${pgD(h)}`, `Sudut pedalaman = ${pgD(q * h)}, sudut peluaran = ${pgD(p * h)}`, PGNAMA[n] ? `${n} sisi, ${pgSek(n)}` : `${n} sisi`), work: [`${H(p)} + ${H(q)} = 180°`, `${p + q}${pgE('h')} = 180°, maka ${pgE('h')} = ${pgD(h)}`, `Sudut pedalaman = ${q} × ${pgD(h)} = ${pgD(q * h)}, sudut peluaran = ${p > 1 ? `${p} × ${pgD(h)} = ` : ''}${pgD(p * h)}`, `Bilangan sisi = 360° ÷ ${pgD(p * h)} = ${n}`] }; },
  r => { const S = r.p([300, 1260, 1000, 1620, 800]), k = S / 180, ok = Number.isInteger(k), N = r.p(PGORANG); return { q: `${N} ingin melukis sebuah poligon yang mempunyai hasil tambah sudut pedalaman ${pgD(S)}.<br>Bolehkah ${N} melukis poligon tersebut? Jelaskan jawapan anda.`, ans: ok ? `Boleh. Poligon itu mempunyai ${k + 2} sisi.` : `Tidak boleh. ${pgD(S)} tidak boleh dibahagi tepat dengan 180°, sedangkan bilangan segi tiga dalam poligon mesti nombor bulat.`, work: [`(${pgE('n')} − 2) × 180° = ${pgD(S)}`, `${pgE('n')} − 2 = ${pgN(S)} ÷ 180 = ${pgN(k)}`, ok ? `${pgE('n')} = ${k + 2}` : `Nilai ${pgE('n')} bukan nombor bulat.`] }; },
  r => { const [d, a] = r.p([[5, 40], [4, 30], [6, 45], [3, 24], [8, 60]]), n = 360 / a; return { q: pgJ(`Sebuah robot bergerak ${d} m ke hadapan, kemudian berpusing ${a}° ke kanan. Robot itu mengulang pergerakan yang sama sehingga kembali ke titik permulaan. Laluan robot itu membentuk sebuah poligon sekata.`, 'Berapakah bilangan sisi poligon sekata itu?', 'Hitung jumlah jarak yang dilalui oleh robot itu.', 'Hitung sudut pedalaman poligon sekata itu.'), ans: pgA(`${n} sisi`, `${n * d} m`, `${180 - a}°`), work: [`Sudut yang dipusing oleh robot ialah sudut peluaran, iaitu ${a}°.`, `Bilangan sisi = 360° ÷ ${a}° = ${n}`, `Jumlah jarak = ${n} × ${d} = ${n * d} m`, `Sudut pedalaman = 180° − ${a}° = ${180 - a}°`] }; }
];
const PGK2D = [
  r => { const [b, a] = r.p([[3, 12], [4, 8], [10, 5]]), x = pgPed(a); return { q: `Gambar rajah menunjukkan sebahagian daripada corak yang terhasil melalui cantuman jubin. Jubin ${pgE('A')} dan jubin ${pgE('B')} ialah poligon sekata. Jubin ${pgE('B')} ialah ${pgSek(b)}.<br>Hitung bilangan sisi jubin ${pgE('A')}.`, ans: `${a} sisi`, work: [`Sudut pedalaman jubin ${pgE('B')} = ${pgD(pgPed(b))}`, `Dua sudut pedalaman jubin ${pgE('A')} = 360° − ${pgD(pgPed(b))} = ${pgD(2 * x)}`, `Sudut pedalaman jubin ${pgE('A')} = ${pgD(2 * x)} ÷ 2 = ${pgD(x)}`, `Sudut peluaran = 180° − ${pgD(x)} = ${pgD(360 / a)}`, `Bilangan sisi = 360° ÷ ${pgD(360 / a)} = ${a}`], fig: pgJubin(a, b) }; },
  r => { const [k, a, b, n] = r.p([[2, 90, 150, 8], [3, 100, 140, 6], [2, 130, 160, 15], [3, 120, 150, 9]]), KT = { 2: 'Dua', 3: 'Tiga' }[k], N = pgE('n'); return { q: `Sebuah poligon mempunyai ${N} sisi. ${KT} daripada sudut pedalamannya ialah ${a}° setiap satu dan sudut pedalaman yang lain ialah ${b}° setiap satu.<br>Hitung nilai ${N}.`, ans: `${N} = ${n}`, work: [`Sudut peluaran bagi ${KT.toLowerCase()} bucu itu = 180° − ${a}° = ${180 - a}° setiap satu`, `Sudut peluaran bagi bucu yang lain = 180° − ${b}° = ${180 - b}° setiap satu`, 'Hasil tambah sudut peluaran = 360°', `${k} × ${180 - a}° + (${N} − ${k}) × ${180 - b}° = 360°`, `(${N} − ${k}) × ${180 - b}° = ${360 - k * (180 - a)}°`, `${N} − ${k} = ${n - k}, maka ${N} = ${n}`] }; },
  r => { const n = r.p([6, 8, 9, 10]), N = r.p(['Encik Zaidi', 'Puan Mary', 'Encik Siva']); return { q: pgJ(`Gambar rajah menunjukkan separuh daripada kolam ikan ${N} yang berbentuk poligon sekata. Garis putus-putus ialah paksi simetri kolam itu.`, 'Apakah bentuk sebenar kolam itu?', `Hitung nilai ${pgE('y')}.`), ans: pgA(pgCap(pgSek(n)), `${pgE('y')} = ${pgD(pgPed(n))}`), work: [n % 2 ? `Bilangan sisi = 2 × ${(n - 1) / 2} + 1 = ${n}` : `Bilangan sisi = 2 × ${n / 2} = ${n}`, `${pgE('y')} = (${n} − 2) × 180° ÷ ${n} = ${pgD(pgPed(n))}`], fig: pgSeparuh(n, 'y') }; }
];
PG.k2a = (r, i) => pgPilih(PGK2A, r, i);
PG.k2b = (r, i) => pgPilih(PGK2B, r, i);
PG.k2c = (r, i) => pgPilih(PGK2C, r, i);
PG.k2d = (r, i) => pgPilih(PGK2D, r, i);

/* =================== GEN / WG / WSPLAN =================== */
const pgGen = (...k) => k.map(n => () => PG[n](pgRG));
const GEN = {
  '4.1': { m: pgGen('nama', 'jadual', 'sekata', 'paksi', 'bs1', 'pusat'), s: pgGen('pusatN', 'perimeter', 'bina', 'susun', 'rasional', 'separuh'), k: pgGen('k1a', 'k1b', 'k1c') },
  '4.2': { m: pgGen('segiTiga', 'jumlah', 'jumlahN', 'namaSudut', 'cariPed', 'cariPel', 'sudutSekata'), s: pgGen('pqr', 'abc', 'duaX', 'cariN', 'jumlahSekata', 'dua', 'silap'), k: pgGen('k2a', 'k2b', 'k2c', 'k2d') }
};
const WG = {};
Object.keys(PG).forEach(n => { WG[n] = i => PG[n](pgRW, i); });
const WSPLAN = {
  '4.1': [['m', 'nama', 3], ['m', 'jadual', 2], ['m', 'sekata', 6], ['m', 'paksi', 6], ['m', 'bs1', 4], ['m', 'pusat', 2], ['s', 'pusatN', 2], ['s', 'perimeter', 3], ['s', 'bina', 5], ['s', 'susun', 2], ['s', 'rasional', 2], ['s', 'separuh', 1], ['k', 'k1a', 3], ['k', 'k1b', 3], ['k', 'k1c', 2]],
  '4.2': [['m', 'segiTiga', 4], ['m', 'jumlah', 3], ['m', 'jumlahN', 3], ['m', 'namaSudut', 2], ['m', 'cariPed', 4], ['m', 'cariPel', 4], ['m', 'sudutSekata', 5], ['s', 'pqr', 4], ['s', 'abc', 3], ['s', 'duaX', 2], ['s', 'cariN', 3], ['s', 'jumlahSekata', 2], ['s', 'dua', 2], ['s', 'silap', 3], ['k', 'k2a', 3], ['k', 'k2b', 3], ['k', 'k2c', 3], ['k', 'k2d', 3]]
};

/* =================== GAMES =================== */
// pilihan salah = kesilapan lazim; tambahan dijana hanya jika kurang daripada tiga
function pgMcq(q, fig, ans, salahS, lebih) {
  const A = String(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(salahS.map(String))) { if (seen.has(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const c = String(lebih(k)); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([A, ...w]); return { type: 'mcq', q, fig: fig || '', opts, c: opts.indexOf(A) };
}
const pgMd = (q, fig, v, s) => pgMcq(q, fig, pgD(v), s.filter(x => x > 0 && x !== v && Number.isInteger(x * 2)).map(pgD), k => pgD(v + (k % 2 ? 10 : -10) * Math.ceil(k / 2)));
const pgMn = (q, fig, v, s) => pgMcq(q, fig, v, s.filter(x => x > 2 && x !== v && Number.isInteger(x)), k => v + k);
const PGGN = [4, 5, 6, 8, 9, 10, 12];
const CQGEN = {
  nama: L => {
    if (L === 0) { const n = ri(5, 10); return pgMcq('Namakan poligon ini.', pgRegFig(n), pgCap(PGNAMA[n]), [4, 5, 6, 7, 8, 9, 10].filter(k => k !== n && Math.abs(k - n) < 4).map(k => pgCap(PGNAMA[k]))); }
    if (L === 1) { const n = pick([3, 4, 5, 6, 7, 8, 9, 10]); return pgMn(`Bilangan paksi simetri bagi sebuah ${pgSek(n)} ialah`, '', n, [n * 2, n + 1, n - 1, n - 2]); }
    const [k, m] = pick([['tepat', 2], ['rombus', 2], ['kaki', 1], ['trap', 1], ['lelayang', 1], ['selari', 0]]); return pgMcq(`Bilangan paksi simetri bagi ${PGBTK[k].n} ini ialah`, pgBtk(k), m, [0, 1, 2, 4].filter(x => x !== m));
  },
  sekata: L => {
    if (L === 0) { const ya = pick(['Segi empat sama', 'Segi tiga sama sisi']); return pgMcq('Antara berikut, yang manakah poligon sekata?', '', ya, ['Rombus', 'Segi empat tepat', 'Segi tiga sama kaki', 'Trapezium', 'Segi empat selari', 'Lelayang']); }
    if (L === 1) { const n = pick(PGGN); return pgMd(`Untuk melukis sebuah ${pgSek(n)}, sudut di pusat bulatan dibahagi kepada sudut yang sama saiz, iaitu`, '', 360 / n, [pgPed(n), 180 / n, 360 / n + 10, 720 / n]); }
    const n = pick([5, 6, 8, 9, 10, 12, 15]), j = pick([4, 5, 6]); return ri(0, 1) ? pgMn(`Setiap sudut di pusat bulatan bagi sebuah poligon sekata ialah ${pgD(360 / n)}. Bilangan sisinya ialah`, pgPusatFig(n, pgD(360 / n), false), n, [n + 1, n - 1, n * 2, n + 2]) : pgMcq(`Sebuah heksagon sekata dibina di dalam bulatan berjejari ${j} cm. Perimeter heksagon itu ialah`, '', `${6 * j} cm`, [`${2 * j} cm`, `${3 * j} cm`, `${12 * j} cm`]);
  },
  jumlah: L => {
    if (L === 0) { const n = ri(4, 8); return pgMd(`Hasil tambah sudut pedalaman sebuah ${PGNAMA[n]} ialah`, '', pgJum(n), [n * 180, (n - 1) * 180, (n - 3) * 180]); }
    if (L === 1) { const n = ri(5, 13); return pgMn(`Hasil tambah sudut pedalaman sebuah poligon ialah ${pgD(pgJum(n))}. Bilangan sisinya ialah`, '', n, [n - 2, n + 2, n - 1, n + 1]); }
    const n = pick([5, 6, 7, 8, 9, 10]); return pgMd(`Hasil tambah sudut peluaran sebuah ${PGNAMA[n]} ialah`, '', 360, [180, pgJum(n), n * 180, 720]);
  },
  sudutSekata: L => {
    const n = pick(L === 0 ? [4, 5, 6, 8, 9, 10] : PGGN);
    if (L === 0) return pgMd(`Sudut peluaran sebuah ${pgSek(n)} ialah`, '', 360 / n, [pgPed(n), 180 / n, 360 / n + 10]);
    if (L === 1) return pgMd(`Sudut pedalaman sebuah ${pgSek(n)} ialah`, '', pgPed(n), [360 / n, pgPed(n) + 10, pgPed(n) - 10, 180 - 180 / n]);
    const [k, m] = pick([[2, 6], [3, 8], [4, 10], [5, 12], [8, 18]]); return pgMn(`Sudut pedalaman sebuah poligon sekata ialah ${k} kali sudut peluarannya. Bilangan sisinya ialah`, '', m, [k + 1, k * 2, m + 2, m - 2]);
  },
  bilSisi: L => {
    if (L === 0) { const n = pick([5, 6, 8, 9, 10, 12]); return pgMn(`Sudut peluaran sebuah poligon sekata ialah ${pgD(360 / n)}. Bilangan sisinya ialah`, '', n, [n / 2, n + 2, n - 1, n * 2]); }
    if (L === 1) { const n = pick([8, 9, 10, 12, 15]); return pgMn('Bilangan sisi poligon sekata ini ialah', pgSebahagian(n, { d: pgD(pgPed(n)) }), n, [n + 1, n - 1, n + 3, n - 2]); }
    const n = pick([10, 12, 15, 18, 20, 24]); return pgMn(`Sudut pedalaman sebuah poligon sekata ialah ${pgD(pgPed(n))}. Bilangan sisinya ialah`, '', n, [n - 2, n + 2, n / 2, n + 4]);
  },
  cariSudut: L => {
    const r = pgRG;
    if (L === 0) { const a = pgSudut(r, 4), k = ri(0, 3), x = a[k]; return pgMd(`Hitung nilai ${PGX}.`, pgMix(r, a, a.map((v, i) => ({ d: i === k ? 'x' : v + '°' }))), x, [180 - x, x + 10, x - 10, 360 - x]); }
    if (L === 1) { const a = pgSudut(r, pick([4, 5])), n = a.length, k = ri(0, n - 1), x = 180 - a[k]; return pgMd(`Hitung nilai ${PGX}.`, pgMix(r, a, a.map((v, i) => ({ l: i === k ? 'x' : 180 - v + '°' }))), x, [180 - x, x + 10, x - 10, x + 20]); }
    const [p, q] = pick(PGDUA), x = 360 - pgPed(p) - pgPed(q); return pgMd(`Gambar rajah menunjukkan ${pgSek(p)} dan ${pgSek(q)}. Hitung nilai ${PGX}.`, pgDuaFig(p, q), x, [360 - x, x + 18, x - 18, 180 - x]);
  }
};
const CQT = { nama: 'Nama & paksi simetri', sekata: 'Poligon sekata', jumlah: 'Hasil tambah sudut', sudutSekata: 'Sudut poligon sekata', bilSisi: 'Bilangan sisi', cariSudut: 'Cari sudut' };
const pgAras = L => Math.max(0, Math.min(2, L | 0));
function gq(level) { return CQGEN[pick(Object.keys(CQT))](pgAras(level)); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](pgAras(level)); }
