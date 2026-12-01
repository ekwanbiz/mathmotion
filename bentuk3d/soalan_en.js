'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py bentuk3d; jangan sunting dengan tangan. */
/* =================== BENTUK3D · SOALAN BAB 6 BENTUK GEOMETRI TIGA DIMENSI (Tingkatan 2) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "b3" / "B3" supaya tidak bertembung dengan teras.

/* =================== pembantu nombor & rawak =================== */
// nombor kemas: maksimum 2 t.p., tiada sifar mengekor, tiada −0, ruang ribuan bagi ≥ 10 000
const b3n = x => {
  let v = Math.round(x * 100) / 100; if (Math.abs(v) < 1e-9) v = 0;
  let s = v.toFixed(2); s = s.replace(/0+$/, '').replace(/\.$/, '');
  const [a, b] = s.split('.');
  const g = a.length > 4 ? a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : a;
  return b ? g + '.' + b : g;
};
// nilai pertengahan (hingga 4 t.p.)
const b3x = x => { const v = Math.round(x * 1e4) / 1e4; return Math.abs(v - Math.round(v * 100) / 100) < 1e-9 ? b3n(v) : String(v); };
// jumlah pertengahan hanya jika setiap sebutan tepat (≤ 3 t.p.)
const b3xs = a => (a.every(x => Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-6) ? `= ${a.map(b3x).join(' + ')}` : null);
const b3ex = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
const b3eq = (x, u) => `${b3ex(x) ? '=' : '≈'} ${b3n(x)}${u ? ' ' + u : ''}`;
const b3u = (x, u) => `${b3n(x)} ${u}`;
const b3RG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const b3RW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const b3Sh = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const b3Dan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
// π: 22/7 bagi jejari gandaan 3.5, selainnya 3.142
const B3P22 = { t: fr(22, 7), m: x => x * 22 / 7 }, B3P3 = { t: '3.142', m: x => x * 3.142 };
const b3PiFor = j => (Math.abs(j / 3.5 - Math.round(j / 3.5)) < 1e-9 ? B3P22 : B3P3);
const b3PiTx = pi => ` (Use π = ${pi.t}.)`;
const B3J22 = [3.5, 7, 7, 10.5, 14, 14, 21];
const B3J3 = [2, 3, 4, 5, 6, 8, 9, 10, 12];
const b3Jej = (r, use22) => (use22 == null ? r.f() < .55 : use22) ? r.p(B3J22) : r.p(B3J3);
const b3vis = a => { const m = Math.max(...a); return a.map(x => Math.max(.38, x / m)); };

/* =================== data bentuk =================== */
const B3POLY = { 3: 'triangular', 4: 'quadrilateral', 5: 'pentagonal', 6: 'hexagonal', 7: 'heptagonal', 8: 'octagonal', 9: 'nonagonal', 10: 'decagonal', 12: 'dodecagonal' }; const b3W = w => ({ muka: 'faces', tepi: 'edges', bucu: 'vertices' })[w] || w; const aan = s => (/^([aeio]|8|11|18)/i.test(String(s)) ? 'an ' : 'a ') + s;
const B3S = {
  kubus: { nm: 'cube', n: 4, pr: 1, F: 6, E: 12, V: 8, d: '6 equal square faces, 12 edges and 8 vertices' },
  kuboid: { nm: 'cuboid', n: 4, pr: 1, F: 6, E: 12, V: 8, d: '6 rectangular faces (not all of them squares), 12 edges and 8 vertices' },
  prisma3: { nm: 'triangular prism', n: 3, pr: 1, F: 5, E: 9, V: 6, d: '2 parallel and equal triangular bases and 3 rectangular side faces' },
  prisma5: { nm: 'pentagonal prism', n: 5, pr: 1, F: 7, E: 15, V: 10, d: '2 parallel and equal pentagonal bases and 5 rectangular side faces' },
  prisma6: { nm: 'hexagonal prism', n: 6, pr: 1, F: 8, E: 18, V: 12, d: '2 parallel and equal hexagonal bases and 6 rectangular side faces' },
  piramid4: { nm: 'square-based pyramid', n: 4, py: 1, F: 5, E: 8, V: 5, d: '1 square base and 4 triangular side faces that meet at an apex' },
  piramid3: { nm: 'triangular-based pyramid', n: 3, py: 1, F: 4, E: 6, V: 4, d: '4 triangular faces, 6 edges and 4 vertices' },
  piramid5: { nm: 'pentagonal-based pyramid', n: 5, py: 1, F: 6, E: 10, V: 6, d: '1 pentagonal base and 5 triangular side faces that meet at an apex' },
  silinder: { nm: 'cylinder', cv: 1, rata: 2, lengkung: 1, bucu: 0, d: '2 parallel and equal circular bases and 1 curved surface' },
  kon: { nm: 'cone', cv: 1, rata: 1, lengkung: 1, bucu: 1, d: '1 circular base, 1 curved surface and 1 vertex' },
  sfera: { nm: 'sphere', cv: 1, rata: 0, lengkung: 1, bucu: 0, d: 'only 1 curved surface and every point on its surface is equidistant from the centre' }
};
const B3POLYK = ['kubus', 'kuboid', 'prisma3', 'prisma5', 'prisma6', 'piramid4', 'piramid3', 'piramid5'];
const B3ALLK = Object.keys(B3S);
const B3CONF = { kubus: 'cuboid', kuboid: 'cube', prisma3: 'triangular-based pyramid', prisma5: 'pentagonal-based pyramid', prisma6: 'pentagonal prism', piramid4: 'quadrilateral prism', piramid3: 'triangular prism', piramid5: 'pentagonal prism', silinder: 'circular prism', kon: 'pyramid', sfera: 'circle' };
const B3WHY = { kubus: 'All the faces of a cube are equal squares.', kuboid: 'The faces of a cuboid are rectangles and not all of them are squares.', prisma3: 'This shape has a uniform triangular cross section, not an apex.', prisma5: 'This shape has a uniform pentagonal cross section, not an apex.', prisma6: 'The base of this shape has 6 sides, that is a hexagon.', piramid4: 'Its side faces are triangles that meet at an apex.', piramid3: 'Its side faces meet at an apex; there is no uniform cross section.', piramid5: 'Its side faces meet at an apex; there is no uniform cross section.', silinder: 'A cylinder has a curved surface; a prism has only flat faces.', kon: 'The base of a cone is a circle and it has a curved surface.', sfera: 'A circle is a 2D shape, whereas this object is a 3D shape.' };
const b3FEVwork = (k, what) => {
  const s = B3S[k], n = s.n, P = k === 'kubus' ? 'square' : k === 'kuboid' ? 'rectangular' : B3POLY[n];
  if (s.pr) return {
    muka: [`2 ${P} bases + ${n} side faces = ${s.F} faces`],
    tepi: [`${n} edges on each base: ${n} × 2 = ${2 * n}`, `${n} side edges that join the two bases`, `Total = ${2 * n} + ${n} = ${s.E} edges`],
    bucu: [`${n} vertices on each base`, `Total = ${n} × 2 = ${s.V} vertices`]
  }[what];
  return {
    muka: [`1 ${P} base + ${n} triangular side faces = ${s.F} faces`],
    tepi: [`${n} base edges + ${n} side edges that meet at the apex = ${s.E} edges`],
    bucu: [`${n} base vertices + 1 apex = ${s.V} vertices`]
  }[what];
};
const B3BS1 = [
  ['A prism has a uniform cross section.', true, 'The cross section of a prism has the same shape and size along its length.'],
  ['A pyramid has a uniform cross section.', false, 'The cross section of a pyramid gets smaller towards the apex, so it is not uniform.'],
  ['A cube is a type of prism.', true, 'A cube has a uniform square cross section.'],
  ['A cylinder has 2 vertices.', false, 'A cylinder has no vertices.'],
  ['A cone has 1 vertex.', true, 'The apex of a cone is the only vertex of the cone.'],
  ['A sphere has 1 flat surface.', false, 'A sphere has only 1 curved surface and no flat surfaces.'],
  ['All the side faces of a pyramid are triangles.', true, 'The side faces of a pyramid meet at the apex, so each side face is a triangle.'],
  ['A triangular prism has 6 faces.', false, 'A triangular prism has 5 faces: 2 triangles and 3 rectangles.'],
  ['The name of a prism or pyramid is determined by the shape of its base.', true, 'For example, a prism with a hexagonal base is named a hexagonal prism.'],
  ['A cuboid has 12 edges and 8 vertices.', true, 'Cuboid: 6 faces, 12 edges and 8 vertices.']
];

/* =================== rajah: pepejal polihedron (unjuran ortografik condong) =================== */
const b3Cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const b3Dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const b3Sb = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const B3VW = (() => { const v = [.62, -1, .5], L = Math.hypot(...v); return v.map(x => x / L); })();
const B3RT = (() => { const a = [-B3VW[1], B3VW[0], 0], L = Math.hypot(...a); return a.map(x => x / L); })();
const B3UP = b3Cr(B3VW, B3RT);
const b3Pj = p => [b3Dt(p, B3RT), -b3Dt(p, B3UP)];
const b3T = (x, y, t, c = 'tx', sz = 16, a = 'middle') => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="700" font-family="Space Grotesk, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const b3Svg = (s, label, W = 320, H = 240) => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label || '3D shape diagram')}" font-family="Inter, sans-serif">${s}</svg>`;
// o = { V, F, c, hl:[muka], lab:[[i,j,teks,warna]], ex:[{a,b,c,dash,t,at,dx,dy,an}], flab:[[muka, teks]], label }
function b3Solid(o) {
  const { V, F } = o, c = o.c || 'tr', W = 320, H = 240;
  const C3 = V.reduce((s, p) => [s[0] + p[0], s[1] + p[1], s[2] + p[2]], [0, 0, 0]).map(x => x / V.length);
  const fc = f => f.reduce((s, i) => [s[0] + V[i][0], s[1] + V[i][1], s[2] + V[i][2]], [0, 0, 0]).map(x => x / f.length);
  const vis = F.map(f => { let n = b3Cr(b3Sb(V[f[1]], V[f[0]]), b3Sb(V[f[2]], V[f[0]])); if (b3Dt(n, b3Sb(fc(f), C3)) < 0) n = n.map(x => -x); return b3Dt(n, B3VW) > 1e-6; });
  const P0 = V.map(b3Pj), allP = P0.concat((o.ex || []).flatMap(e => [b3Pj(e.a), b3Pj(e.b)]));
  const xs = allP.map(p => p[0]), ys = allP.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), bw = Math.max(...xs) - x0 || 1, bh = Math.max(...ys) - y0 || 1;
  const sc = Math.min((W - 2 * (o.padX || 58)) / bw, (H - 2 * (o.padY || 34)) / bh), ox = (W - bw * sc) / 2, oy = (H - bh * sc) / 2;
  const M = p => [ox + (p[0] - x0) * sc, oy + (p[1] - y0) * sc], P = P0.map(M), Pp = p3 => M(b3Pj(p3));
  const G = P.reduce((s, p) => [s[0] + p[0] / P.length, s[1] + p[1] / P.length], [0, 0]);
  const ed = new Map();
  F.forEach((f, fi) => f.forEach((a, k) => { const b = f[(k + 1) % f.length], key = Math.min(a, b) + '-' + Math.max(a, b); if (!ed.has(key)) ed.set(key, [a, b, false]); if (vis[fi]) ed.get(key)[2] = true; }));
  const L = (p, q, st) => `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" ${st}/>`;
  let s = '';
  ed.forEach(([a, b, v]) => { if (!v) s += L(P[a], P[b], 'style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="6 5"'); });
  F.forEach((f, fi) => { if (vis[fi]) s += `<polygon points="${f.map(i => P[i].map(x => x.toFixed(1)).join(',')).join(' ')}" style="fill:var(--${(o.hl || []).includes(fi) ? (o.hc || 'am') : c});fill-opacity:${(o.hl || []).includes(fi) ? .34 : .13};stroke:none"/>`; });
  ed.forEach(([a, b, v]) => { if (v) s += L(P[a], P[b], `style="stroke:var(--${c})" stroke-width="3" stroke-linecap="round"`); });
  (o.ex || []).forEach(e => { const p = Pp(e.a), q = Pp(e.b); s += L(p, q, `style="stroke:var(--${e.c || 'pk'})" stroke-width="2.5"${e.dash !== false ? ' stroke-dasharray="6 4"' : ''}`); if (e.t) { const at = e.at ?? .5, m = [p[0] + (q[0] - p[0]) * at, p[1] + (q[1] - p[1]) * at]; s += b3T(m[0] + (e.dx ?? 8), m[1] + (e.dy ?? 0), e.t, e.c || 'pk', 16, e.an || 'start'); } });
  (o.flab || []).forEach(([fi, t]) => { const p = Pp(fc(F[fi])); s += b3T(p[0], p[1], t, 'am', 15); });
  (o.lab || []).forEach(([a, b, t, lc, dir]) => {
    const m = [(P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2]; let dx = dir ? dir[0] : m[0] - G[0], dy = dir ? dir[1] : m[1] - G[1]; const ln = Math.hypot(dx, dy) || 1; dx /= ln; dy /= ln;
    s += b3T(m[0] + dx * 15, m[1] + dy * 13, t, lc || 'tx', 16, dx > .35 ? 'start' : dx < -.35 ? 'end' : 'middle');
  });
  return b3Svg(s, o.label);
}
const b3Box = (p, l, t) => ({ V: [[0, 0, 0], [p, 0, 0], [p, l, 0], [0, l, 0], [0, 0, t], [p, 0, t], [p, l, t], [0, l, t]], F: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] });
// prisma berbaring: keratan rentas [[x,z]] di depan (y = 0), panjang L ke belakang. F[0] = muka depan
const b3PrLie = (pts, L) => { const n = pts.length, V = pts.map(([x, z]) => [x, 0, z]).concat(pts.map(([x, z]) => [x, L, z])), F = [pts.map((_, i) => i), pts.map((_, i) => n + i)]; for (let i = 0; i < n; i++) F.push([i, (i + 1) % n, n + (i + 1) % n, n + i]); return { V, F }; };
// prisma tegak: tapak [[x,y]] pada z = 0, tinggi h
const b3PrUp = (pts, h) => { const n = pts.length, V = pts.map(([x, y]) => [x, y, 0]).concat(pts.map(([x, y]) => [x, y, h])), F = [pts.map((_, i) => i), pts.map((_, i) => n + i)]; for (let i = 0; i < n; i++) F.push([i, (i + 1) % n, n + (i + 1) % n, n + i]); return { V, F }; };
const b3Pyr = (pts, ap) => { const n = pts.length, V = pts.map(([x, y]) => [x, y, 0]).concat([ap]), F = [pts.map((_, i) => i)]; for (let i = 0; i < n; i++) F.push([i, (i + 1) % n, n]); return { V, F }; };
const b3Reg = (n, R) => Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + Math.PI / n + 2 * Math.PI * i / n; return [R * Math.cos(a), R * Math.sin(a)]; });

/* ---------- pepejal bulat (silinder, kon, hemisfera, sfera) ---------- */
// parts dari bawah ke atas: {k:'cyl'|'cone'|'vcone'|'hemi'|'hemiD'|'sph', r, h, lr, lh, ls}
function b3Round(parts, o = {}) {
  const W = 320, H = 240, E = .3, c = o.c || 'pu';
  const mr = Math.max(...parts.map(p => p.r)), hOf = p => (p.k === 'hemi' || p.k === 'hemiD' ? p.r : p.k === 'sph' ? 2 * p.r : p.h);
  const tot = parts.reduce((s, p) => s + hOf(p), 0) + 2 * mr * E;
  const sc = Math.min(176 / (2 * mr), 200 / tot), cx = 150;
  let y = (H + tot * sc) / 2 - mr * E * sc, fill = '', ln = '', dsh = '', lab = '';
  const f1 = v => v.toFixed(1);
  const front = (R, ry, yy) => `M${f1(cx - R)} ${f1(yy)} A${f1(R)} ${f1(ry)} 0 0 0 ${f1(cx + R)} ${f1(yy)}`;
  const back = (R, ry, yy) => `M${f1(cx + R)} ${f1(yy)} A${f1(R)} ${f1(ry)} 0 0 0 ${f1(cx - R)} ${f1(yy)}`;
  const seam = (R, ry, yy) => { ln += front(R, ry, yy) + ' '; dsh += back(R, ry, yy) + ' '; };
  const L = (a, b) => { ln += `M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])} `; };
  const rlab = (R, yy, t) => { lab += `<line x1="${cx}" y1="${f1(yy)}" x2="${f1(cx + R)}" y2="${f1(yy)}" style="stroke:var(--pk)" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="${cx}" cy="${f1(yy)}" r="3" style="fill:var(--pk)"/>` + b3T(cx + R + 7, yy, t, 'pk', 15, 'start'); };
  const axis = (ya, yb2, t) => { lab += `<line x1="${cx}" y1="${f1(ya)}" x2="${cx}" y2="${f1(yb2)}" style="stroke:var(--gr)" stroke-width="2.5" stroke-dasharray="5 4"/>` + b3T(cx + 7, (ya + yb2) / 2, t, 'gr', 15, 'start'); };
  parts.forEach((p, i) => {
    const R = p.r * sc, ry = R * E, h = hOf(p) * sc, yb = y, yt = y - h, last = i === parts.length - 1;
    if (i === 0 && (p.k === 'cyl' || p.k === 'cone' || p.k === 'hemi')) seam(R, ry, yb);
    if (p.k === 'cyl') {
      fill += `<path d="${front(R, ry, yb)} L${f1(cx + R)} ${f1(yt)} A${f1(R)} ${f1(ry)} 0 0 0 ${f1(cx - R)} ${f1(yt)} Z" style="fill:var(--${c});fill-opacity:.14"/>`;
      L([cx - R, yb], [cx - R, yt]); L([cx + R, yb], [cx + R, yt]);
      if (last) { fill += `<ellipse cx="${cx}" cy="${f1(yt)}" rx="${f1(R)}" ry="${f1(ry)}" style="fill:var(--${c});fill-opacity:.22"/>`; ln += `${front(R, ry, yt)} A${f1(R)} ${f1(ry)} 0 0 0 ${f1(cx - R)} ${f1(yt)} `; } else seam(R, ry, yt);
      if (p.lr) rlab(R, last ? yt : yb, p.lr);
      if (p.lh) lab += b3T(cx + R + 8, (yb + yt) / 2, p.lh, 'gr', 15, 'start');
    } else if (p.k === 'cone') {
      fill += `<path d="${front(R, ry, yb)} L${cx} ${f1(yt)} Z" style="fill:var(--${c});fill-opacity:.14"/>`;
      L([cx - R, yb], [cx, yt]); L([cx + R, yb], [cx, yt]);
      if (p.lr) rlab(R, yb, p.lr);
      if (p.lh) axis(yb, yt, p.lh);
      if (p.ls) lab += b3T(cx - R / 2 - 9, (yb + yt) / 2, p.ls, 'am', 15, 'end');
    } else if (p.k === 'vcone') {
      fill += `<path d="M${f1(cx - R)} ${f1(yt)} L${cx} ${f1(yb)} L${f1(cx + R)} ${f1(yt)} A${f1(R)} ${f1(ry)} 0 0 0 ${f1(cx - R)} ${f1(yt)} Z" style="fill:var(--${c});fill-opacity:.14"/>`;
      L([cx - R, yt], [cx, yb]); L([cx + R, yt], [cx, yb]);
      if (last) ln += `${front(R, ry, yt)} A${f1(R)} ${f1(ry)} 0 0 0 ${f1(cx - R)} ${f1(yt)} `; else seam(R, ry, yt);
      if (p.lh) axis(yb, yt, p.lh);
      if (p.ls) lab += b3T(cx - R / 2 - 9, (yb + yt) / 2, p.ls, 'am', 15, 'end');
      if (p.lr) rlab(R, yt, p.lr);
    } else if (p.k === 'hemi') {
      fill += `<path d="M${f1(cx - R)} ${f1(yb)} A${f1(R)} ${f1(R)} 0 0 1 ${f1(cx + R)} ${f1(yb)} A${f1(R)} ${f1(ry)} 0 0 1 ${f1(cx - R)} ${f1(yb)} Z" style="fill:var(--${c});fill-opacity:.14"/>`;
      ln += `M${f1(cx - R)} ${f1(yb)} A${f1(R)} ${f1(R)} 0 0 1 ${f1(cx + R)} ${f1(yb)} `;
      if (p.lr) rlab(R, yb, p.lr);
    } else if (p.k === 'hemiD') {
      fill += `<path d="M${f1(cx - R)} ${f1(yt)} A${f1(R)} ${f1(R)} 0 0 0 ${f1(cx + R)} ${f1(yt)} Z" style="fill:var(--${c});fill-opacity:.14"/>`;
      ln += `M${f1(cx - R)} ${f1(yt)} A${f1(R)} ${f1(R)} 0 0 0 ${f1(cx + R)} ${f1(yt)} `;
      seam(R, ry, yt);
      if (p.lr) rlab(R, yt, p.lr);
    } else if (p.k === 'sph') {
      const cy = y - R;
      fill += `<circle cx="${cx}" cy="${f1(cy)}" r="${f1(R)}" style="fill:var(--${c});fill-opacity:.14"/>`;
      ln += `M${f1(cx - R)} ${f1(cy)} A${f1(R)} ${f1(R)} 0 1 1 ${f1(cx + R)} ${f1(cy)} A${f1(R)} ${f1(R)} 0 1 1 ${f1(cx - R)} ${f1(cy)} `;
      seam(R, ry, cy);
      if (p.lr) rlab(R, cy, p.lr);
    }
    y = yt;
  });
  const s = fill + `<path d="${dsh}" style="fill:none;stroke:var(--mu)" stroke-width="2" stroke-dasharray="6 5"/>` + `<path d="${ln}" style="fill:none;stroke:var(--${c})" stroke-width="3" stroke-linecap="round"/>` + lab;
  return b3Svg(s, o.label || 'Solid');
}

/* ---------- rajah rata (bentangan) ---------- */
// items: {p:[[x,y]...], c, t, hi} · {o:[x,y,r], c, t} · {sec:[x,y,r,a0,a1], c, t} · {l:[[x,y],[x,y]], c, dash} · {tx:[x,y,teks,warna,anchor]}
function b3Flat(items, o = {}) {
  const W = o.W || 320, H = o.H || 240, pts = [];
  items.forEach(it => {
    if (it.p) pts.push(...it.p);
    if (it.o) { const [x, y, r] = it.o; pts.push([x - r, y - r], [x + r, y + r]); }
    if (it.sec) { const [x, y, r, a0, a1] = it.sec; pts.push([x, y]); for (let k = 0; k <= 16; k++) { const a = (a0 + (a1 - a0) * k / 16) * Math.PI / 180; pts.push([x + r * Math.cos(a), y + r * Math.sin(a)]); } }
    if (it.l) pts.push(...it.l);
    if (it.tx) pts.push([it.tx[0], it.tx[1]]);
  });
  let x0, y0, bw, bh;
  if (o.grid) { x0 = 0; y0 = 0; bw = o.grid[0]; bh = o.grid[1]; }
  else { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); x0 = Math.min(...xs); y0 = Math.min(...ys); bw = Math.max(...xs) - x0 || 1; bh = Math.max(...ys) - y0 || 1; }
  const pad = o.grid ? 12 : (o.pad ?? 30), sc = Math.min((W - 2 * pad) / bw, (H - 2 * pad) / bh), ox = (W - bw * sc) / 2, oy = (H - bh * sc) / 2;
  const X = x => +(ox + (x - x0) * sc).toFixed(1), Y = y => +(oy + (y - y0) * sc).toFixed(1);
  let s = '';
  if (o.grid) { for (let i = 0; i <= bw; i++) s += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(bh)}" style="stroke:var(--grid)" stroke-width="1.5"/>`; for (let j = 0; j <= bh; j++) s += `<line x1="${X(0)}" y1="${Y(j)}" x2="${X(bw)}" y2="${Y(j)}" style="stroke:var(--grid)" stroke-width="1.5"/>`; }
  const st = (c, hi) => `style="fill:var(--${c || 'tr'});fill-opacity:${hi ? .38 : .16};stroke:var(--${c || 'tr'})" stroke-width="2.5" stroke-linejoin="round"`;
  items.forEach(it => {
    if (it.p) { s += `<polygon points="${it.p.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')}" ${st(it.c, it.hi)}/>`; if (it.t != null) { const cx = it.p.reduce((a, p) => a + p[0], 0) / it.p.length, cy = it.p.reduce((a, p) => a + p[1], 0) / it.p.length; s += b3T(X(cx), Y(cy), it.t, it.tc || 'tx', it.ts || 18); } }
    if (it.o) { const [x, y, r] = it.o; s += `<circle cx="${X(x)}" cy="${Y(y)}" r="${+(r * sc).toFixed(1)}" ${st(it.c, it.hi)}/>`; if (it.t != null) s += b3T(X(x), Y(y), it.t, 'tx', it.ts || 15); }
    if (it.sec) { const [x, y, r, a0, a1] = it.sec, A = a => [X(x + r * Math.cos(a * Math.PI / 180)), Y(y + r * Math.sin(a * Math.PI / 180))], p0 = A(a0), p1 = A(a1); s += `<path d="M${X(x)} ${Y(y)} L${p0[0]} ${p0[1]} A${+(r * sc).toFixed(1)} ${+(r * sc).toFixed(1)} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1[0]} ${p1[1]} Z" ${st(it.c, it.hi)}/>`; if (it.t != null) { const am = (a0 + a1) / 2 * Math.PI / 180; s += b3T(X(x + r * .55 * Math.cos(am)), Y(y + r * .55 * Math.sin(am)), it.t, 'tx', 15); } }
    if (it.l) s += `<line x1="${X(it.l[0][0])}" y1="${Y(it.l[0][1])}" x2="${X(it.l[1][0])}" y2="${Y(it.l[1][1])}" style="stroke:var(--${it.c || 'pk'})" stroke-width="2.5"${it.dash ? ' stroke-dasharray="6 4"' : ''}/>`;
    if (it.tx) { const [x, y, t, c, a] = it.tx; s += b3T(X(x), Y(y), t, c || 'tx', it.ts || 15, a || 'middle'); }
  });
  return b3Svg(s, o.label || 'Net', W, H);
}

/* ---------- bentangan kubus: lipatan (gulingkan kubus) ---------- */
const b3Roll = (o, d) => d === 'e' ? { b: o.e, e: o.t, t: o.w, w: o.b, n: o.n, s: o.s } : d === 'w' ? { b: o.w, w: o.t, t: o.e, e: o.b, n: o.n, s: o.s } : d === 'n' ? { b: o.n, n: o.t, t: o.s, s: o.b, e: o.e, w: o.w } : { b: o.s, s: o.t, t: o.n, n: o.b, e: o.e, w: o.w };
// muka kubus bagi setiap petak (0/1, 2/3, 4/5 bertentangan)
function b3Fold(cells) {
  const key = (x, y) => x + ',' + y, idx = new Map(cells.map((c, i) => [key(c[0], c[1]), i])), face = cells.map(() => -1);
  face[0] = 0; const st = [[0, { b: 0, t: 1, n: 2, s: 3, e: 4, w: 5 }]];
  while (st.length) {
    const [i, o] = st.pop(), [x, y] = cells[i];
    for (const [dx, dy, d] of [[1, 0, 'e'], [-1, 0, 'w'], [0, -1, 'n'], [0, 1, 's']]) { const j = idx.get(key(x + dx, y + dy)); if (j == null || face[j] >= 0) continue; const no = b3Roll(o, d); face[j] = no.b; st.push([j, no]); }
  }
  return face;
}
const b3NetOK = cells => new Set(b3Fold(cells)).size === 6;
const b3Norm = cells => { const mx = Math.min(...cells.map(c => c[0])), my = Math.min(...cells.map(c => c[1])); return cells.map(([x, y]) => [x - mx, y - my]); };
function b3Hexo(r) {
  const cells = [[0, 0]], has = new Set(['0,0']);
  while (cells.length < 6) { const [x, y] = r.p(cells), [dx, dy] = r.p([[1, 0], [-1, 0], [0, 1], [0, -1]]), k = (x + dx) + ',' + (y + dy); if (!has.has(k)) { has.add(k); cells.push([x + dx, y + dy]); } }
  return b3Norm(cells);
}
const b3Sz = c => [Math.max(...c.map(p => p[0])) + 1, Math.max(...c.map(p => p[1])) + 1];
const b3Has22 = c => { const s = new Set(c.map(p => p.join(','))); return c.some(([x, y]) => s.has((x + 1) + ',' + y) && s.has(x + ',' + (y + 1)) && s.has((x + 1) + ',' + (y + 1))); };
function b3CubeNet(r, valid) {
  for (let t = 0; t < 600; t++) {
    const c = b3Hexo(r), [w, h] = b3Sz(c);
    if (w > 5 || h > 4 || b3NetOK(c) !== valid) continue;
    if (!valid && b3Has22(c) && r.f() < .75) continue;
    return c;
  }
  return valid ? [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]] : [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]];
}
const b3CellFig = (cells, labs, o = {}) => b3Flat(cells.map(([x, y], i) => ({ p: [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], c: o.c || 'tr', t: labs ? labs[i] : null, hi: o.hi === i })), { label: o.label || 'Net of a cube', pad: 24 });

/* ---------- bentangan lain ---------- */
// kuboid: p (panjang), l (lebar), t (tinggi) dalam unit; susunan salib
function b3CuboidNet(p, l, t, o = {}) {
  const R = (x, y, w, h, tt) => ({ p: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c: o.c || 'tr', t: tt });
  const it = [R(0, l, l, t), R(l, l, p, t), R(l + p, l, l, t), R(2 * l + p, l, p, t), R(l, 0, p, l), R(l, l + t, p, l)];
  (o.extra || []).forEach(e => it.push(e));
  if (o.grid) it.forEach(i => { if (i.p) i.p = i.p.map(([x, y]) => [x + o.off[0], y + o.off[1]]); });
  return it;
}
// prisma segi tiga sama sisi: 3 segi empat tepat (lebar a, tinggi L) + 2 segi tiga pada [rect, atas?]
function b3TriPrismNet(tris, c = 'tr') {
  const a = 1, L = 1.7, h = Math.sqrt(3) / 2, it = [0, 1, 2].map(i => ({ p: [[i * a, 0], [(i + 1) * a, 0], [(i + 1) * a, L], [i * a, L]], c }));
  tris.forEach(([i, top]) => it.push({ p: top ? [[i * a, 0], [(i + 1) * a, 0], [(i + .5) * a, -h]] : [[i * a, L], [(i + 1) * a, L], [(i + .5) * a, L + h]], c: 'pa' }));
  return b3Flat(it, { label: 'Net', pad: 26 });
}
function b3PyrNet(sides, c = 'tr') {
  const s = 1, h = 1.05, it = [{ p: [[0, 0], [s, 0], [s, s], [0, s]], c }];
  const T = { u: [[0, 0], [s, 0], [s / 2, -h]], d: [[0, s], [s, s], [s / 2, s + h]], l: [[0, 0], [0, s], [-h, s / 2]], r: [[s, 0], [s, s], [s + h, s / 2]] };
  sides.forEach(k => it.push({ p: T[k], c: 'pa' }));
  return b3Flat(it, { label: 'Net', pad: 26 });
}
function b3TetraNet() {
  const h = Math.sqrt(3) / 2, A = [0, 2 * h], B = [2, 2 * h], C = [1, 0], ab = [1, 2 * h], bc = [1.5, h], ca = [.5, h];
  return b3Flat([{ p: [A, ab, ca], c: 'pa' }, { p: [ab, B, bc], c: 'pa' }, { p: [ca, bc, C], c: 'pa' }, { p: [ab, bc, ca], c: 'tr' }], { label: 'Net', pad: 30 });
}
// silinder: segi empat tepat + 2 bulatan; pos: [[x (0–1), atas?]...]
function b3CylNet(pos, o = {}) {
  const w = 3.2, h = 1.5, r = .5, it = [{ p: [[0, 0], [w, 0], [w, h], [0, h]], c: 'tr' }];
  pos.forEach(([fx, top]) => it.push({ o: [fx * w, top ? -r : h + r, r], c: 'pa' }));
  if (o.tw) it.push({ l: [[0, h * .72], [w, h * .72]], c: 'pk', dash: true }, { tx: [w / 2, h * .45, `length = ${o.tw}`, 'pk'] });
  if (o.th) it.push({ tx: [-.12, h / 2, o.th, 'gr', 'end'] });
  if (o.tr) it.push({ tx: [pos[0][0] * w + r + .12, pos[0][1] ? -r : h + r, o.tr, 'pk', 'start'] });
  return b3Flat(it, { label: 'Net of a cylinder', pad: 44 });
}
function b3ConeNet(theta, o = {}) {
  const R = 1.6, a0 = 90 - theta / 2, a1 = 90 + theta / 2, rr = R * theta / 360, it = [{ sec: [0, 0, R, a0, a1], c: 'tr', t: o.ts }, { o: [0, R + rr, rr], c: 'pa', t: o.tc }];
  if (o.tl) it.push({ tx: [R * Math.cos(a0 * Math.PI / 180) / 2 + .15, R * Math.sin(a0 * Math.PI / 180) / 2 - .3, o.tl, 'am', 'start'] });
  return b3Flat(it, { label: 'net of a cone', pad: 26 });
}

/* ---------- rajah mengikut jenis pepejal ---------- */
function b3Fig(k, o = {}) {
  const c = o.c || 'tr';
  if (k === 'kubus') return b3Solid(Object.assign({ c, label: 'Cube' }, b3Box(2, 2, 2), o.s ? { lab: [[0, 1, o.s]] } : {}));
  if (k === 'kuboid') { const [p, l, t] = o.dims ? b3vis(o.dims) : [1, .62, .5]; return b3Solid(Object.assign({ c, label: 'Cuboid' }, b3Box(p * 2.4, l * 2.4, t * 2.4), o.dims && o.lab !== false ? { lab: [[0, 1, `${o.dims[0]} cm`], [1, 2, `${o.dims[1]} cm`], [2, 6, `${o.dims[2]} cm`]] } : {})); }
  if (k === 'prisma3') return b3Solid(Object.assign({ c, label: 'Triangular prism', hl: o.hl ? [0] : [] }, b3PrLie([[0, 0], [1.6, 0], [.8, 1.3]], 2.4)));
  if (k === 'prisma5' || k === 'prisma6') { const n = k === 'prisma5' ? 5 : 6, pr = b3PrUp(b3Reg(n, 1.1).map(([x, y]) => [x * Math.cos(.35) - y * Math.sin(.35), x * Math.sin(.35) + y * Math.cos(.35)]), 2); return b3Solid(Object.assign({ c, label: B3S[k].nm, hl: o.hl ? [1] : [] }, pr)); }
  if (k === 'piramid4') return b3Solid(Object.assign({ c, label: 'Pyramid' }, b3Pyr([[0, 0], [2, 0], [2, 2], [0, 2]], [1, 1, 2.2])));
  if (k === 'piramid3') return b3Solid(Object.assign({ c, label: 'Pyramid' }, b3Pyr([[0, 0], [2.2, .3], [.8, 1.9]], [1, .75, 2])));
  if (k === 'piramid5') return b3Solid(Object.assign({ c, label: 'Pyramid' }, b3Pyr(b3Reg(5, 1.2), [0, 0, 2.2])));
  if (k === 'silinder') return b3Round([{ k: 'cyl', r: 1, h: 1.9 }], { c: 'pu', label: 'Cylinder' });
  if (k === 'kon') return b3Round([{ k: 'cone', r: 1, h: 2 }], { c: 'pu', label: 'Cone' });
  return b3Round([{ k: 'sph', r: 1 }], { c: 'pu', label: 'Sphere' });
}
// rajah berlabel bagi luas permukaan / isi padu
const B3F = {
  kubus: s => { const t = typeof s === 'number' ? `${s} cm` : s; return b3Solid(Object.assign({ c: 'pa', label: 'Cube', lab: [[0, 1, t], [1, 2, t], [2, 6, t]] }, b3Box(2, 2, 2))); },
  kuboid: (p, l, t) => b3Fig('kuboid', { dims: [p, l, t], c: 'pa' }),
  // prisma keratan rentas segi tiga bersudut tegak: kaki a (mengufuk), b (tegak), hipotenus c, panjang L
  prismaT: (a, b, c, L) => { const [va, vb, vL] = b3vis([a, b, L]).map(x => x * 2.6); return b3Solid(Object.assign({ c: 'pa', label: 'Triangular prism', hl: [0], lab: [[0, 1, `${a} cm`], [0, 2, `${b} cm`]].concat(c ? [[1, 2, `${c} cm`, 'tx', [1, -1.2]]] : []).concat([[1, 4, `${L} cm`]]) }, b3PrLie([[0, 0], [va, 0], [0, vb]], vL))); },
  // prisma trapezium sama kaki: sisi selari a (bawah), b (atas), tinggi h, panjang L
  prismaTrap: (a, b, h, L) => { const [va, vb, vh, vL] = b3vis([a, b, h, L]).map(x => x * 2.6), d = (va - vb) / 2; return b3Solid(Object.assign({ c: 'pa', label: 'Trapezium prism', hl: [0], lab: [[0, 1, `${a} cm`], [2, 3, `${b} cm`, 'tx', [-.3, -1]], [2, 6, `${L} cm`]], ex: [{ a: [d, 0, 0], b: [d, 0, vh], t: `${h} cm`, dx: 6, c: 'gr' }] }, b3PrLie([[0, 0], [va, 0], [va - d, vh], [d, vh]], vL))); },
  prismaA: (A, L, n) => { const pr = b3PrLie(n === 5 ? [[0, 0], [1.8, 0], [2.2, 1.1], [.9, 1.9], [-.4, 1.1]] : [[0, 0], [2, 0], [2, 1.2], [1, 1.9], [0, 1.2]], 2.6); return b3Solid(Object.assign({ c: 'pa', label: 'Prism', hl: [0], flab: [[0, `${A} cm²`]], lab: [[1, pr.V.length / 2 + 1, `${L} cm`]] }, pr)); },
  piramid: (s, hs, H, Hl) => {
    const l2 = 0, sl = s, [vs, vl, vH] = b3vis([s, sl, H || hs]).map(x => x * 2.4), ap = [vs / 2, vl / 2, vH], ex = [];
    if (hs) ex.push({ a: ap, b: [vs / 2, 0, 0], t: `${hs} cm`, c: 'am', dx: 7, at: .45 });
    if (H) ex.push({ a: ap, b: [vs / 2, vl / 2, 0], t: Hl || `${H} cm`, c: 'gr', dx: 7, at: .5 });
    return b3Solid(Object.assign({ c: 'pa', label: 'Pyramid', lab: [[0, 1, `${s} cm`]].concat(l2 ? [[1, 2, `${l2} cm`]] : []), ex }, b3Pyr([[0, 0], [vs, 0], [vs, vl], [0, vl]], ap)));
  },
  silinder: (j, t) => { const [vr, vh] = b3vis([j, t]); return b3Round([{ k: 'cyl', r: vr, h: Math.max(.7, vh * 2), lr: `${b3n(j)} cm`, lh: `${b3n(t)} cm` }], { c: 'pu', label: 'Cylinder' }); },
  kon: (j, s, t) => { const [vr, vh] = b3vis([j, t || s]); return b3Round([{ k: 'cone', r: vr, h: Math.max(.9, vh * 2), lr: `${b3n(j)} cm`, ls: s ? `${b3n(s)} cm` : '', lh: t ? `${b3n(t)} cm` : '' }], { c: 'pu', label: 'Cone' }); },
  sfera: j => b3Round([{ k: 'sph', r: 1, lr: typeof j === 'number' ? `${b3n(j)} cm` : j }], { c: 'pu', label: 'Sphere' })
};

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 6.1 Sifat Geometri ---------- */
  namaBentuk: [
    () => ({ q: 'Name the 3D shape in the diagram below.' }),
    () => ({ q: 'What is the name of the geometric solid shown in the diagram below?' }),
    () => ({ q: 'The diagram below shows a solid model. Identify the 3D shape.' }),
    ({ k, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the 3D shape in the diagram below is a ${B3CONF[k]}. Is ${N} correct?` }, salah(N, ans, B3WHY[k])); }
  ],
  kiraFEV: [
    ({ what, nm }) => ({ q: `How many ${b3W(what)} does the ${nm} in the diagram below have?` }),
    ({ what, nm }) => ({ q: `State the number of ${b3W(what)} of ${aan(nm)}.` }),
    ({ what }) => ({ q: `Count the number of ${b3W(what)} of the solid in the diagram below. (The dashed lines represent hidden edges.)` }),
    ({ what, nm, ans, claim }) => { const N = vnama(); return Object.assign({ q: `${N} counted the number of ${b3W(what)} of the ${nm} in the diagram below and got ${claim}. Is ${N} correct?` }, salah(N, ans, `${N} forgot the hidden ${b3W(what)} at the back (dashed lines).`)); }
  ],
  ciri: [
    ({ attr, nm }) => ({ q: `How many ${b3W(attr)} does ${aan(nm)} have?` }),
    ({ attr, nm }) => ({ q: `State the number of ${b3W(attr)} of the ${nm} in the diagram below.` }),
    ({ attr, nm, obj }) => ({ q: `${vcap(obj)} is in the shape of ${aan(nm)}. How many ${b3W(attr)} does the object have?` }),
    ({ attr, nm, ans, claim }) => { const N = vnama(); return Object.assign({ q: `${N} says ${aan(nm)} has ${claim} ${b3W(attr)}. Is ${N} correct?` }, salah(N, ans, `The number of ${b3W(attr)} of ${aan(nm)} is ${ans}.`)); }
  ],
  ciriNama: [
    ({ d }) => ({ q: `Name the 3D shape that has ${d}.` }),
    ({ d }) => ({ q: `I am a solid. I have ${d}. What am I?` }),
    ({ d }) => ({ q: `A solid has ${d}. What is the name of the solid?` })
  ],
  keratan: [
    ({ P }) => ({ q: `The uniform cross section of a prism is ${P}. Name the prism.` }),
    ({ nm }) => ({ q: `What is the shape of the uniform cross section of ${aan(nm)}?` }),
    () => ({ q: 'The diagram below shows a prism. The shaded face is its uniform cross section. Name the prism.' }),
    ({ P, nm }) => ({ q: `A chocolate bar in the shape of a prism is cut parallel to its base. Each cut is ${P}. Name the shape of the chocolate bar.`, ans: vcap(nm) })
  ],
  bs: [
    ({ s, ok }) => ({ q: `State whether the following statement is true or false: "${s}"`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => ({ q: `True or false? ${s}`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => { const N = vnama(); return { q: `${N} says, "${s}" Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; }
  ],
  nGon: [
    ({ nm }) => ({ q: `How many faces, edges and vertices does ${aan(nm)} have?` }),
    ({ type, P }) => ({ q: `The base of a ${type === 'prisma' ? 'prism' : 'pyramid'} is ${P}. State its number of faces, edges and vertices.` }),
    ({ nm }) => ({ q: `Complete: ${vcap(aan(nm))} has ___ faces, ___ edges and ___ vertices.` }),
    ({ nm, n, type }) => ({ q: `Without drawing, determine the number of faces, edges and vertices of ${aan(nm)}. (Hint: its base has ${n} sides; ${type === 'prisma' ? 'a prism has 2 bases' : 'a pyramid has 1 base and 1 apex'}.)` })
  ],
  dariFEV: [
    ({ F, E, V }) => ({ q: `A solid has ${F} faces, ${E} edges and ${V} vertices. Name the solid.` }),
    ({ F, E, V }) => ({ q: `I have ${V} vertices, ${E} edges and ${F} faces. All my faces are flat. What am I?` }),
    ({ F, E, V, type }) => ({ q: `A ${type === 'prisma' ? 'prism' : 'pyramid'} has ${F} faces, ${E} edges and ${V} vertices. What is the shape of its base?` })
  ],
  euler: [
    ({ nm }) => ({ q: `For ${aan(nm)}, verify Euler's formula F + V − E = 2, where F = number of faces, V = number of vertices and E = number of edges.` }),
    ({ V, E }) => ({ q: `A polyhedron has ${V} vertices and ${E} edges. Use Euler's formula F + V − E = 2 to find its number of faces.` }),
    ({ F, E }) => ({ q: `A polyhedron has ${F} faces and ${E} edges. Using Euler's formula F + V − E = 2, calculate its number of vertices.` })
  ],
  k61: [
    ({ g }) => ({ q: `A ${g.P}-based pyramid is joined on top of a ${g.P} prism so that its base fits exactly on the top base of the prism. Calculate the number of faces, edges and vertices of the combined solid.`, ans: `${g.F} faces, ${g.E} edges, ${g.V} vertices`, work: [`${vcap(g.P)} prism: ${g.n + 2} faces, ${3 * g.n} edges, ${2 * g.n} vertices. Pyramid: ${g.n + 1} faces, ${2 * g.n} edges, ${g.n + 1} vertices.`, `The two joined bases disappear (no longer outer faces): faces = ${g.n + 2} + ${g.n + 1} − 2 = ${g.F}`, `The base edges are shared: edges = ${3 * g.n} + ${2 * g.n} − ${g.n} = ${g.E}`, `The base vertices are shared: vertices = ${2 * g.n} + ${g.n + 1} − ${g.n} = ${g.V}`] }),
    ({ e }) => ({ q: `A prism has ${e.E} edges. (a) Name the prism. (b) How many faces and vertices does it have?`, ans: `(a) ${vcap(e.P)} prism (b) ${e.n + 2} faces, ${2 * e.n} vertices`, work: ['A prism with an n-sided base has 3n edges.', `3n = ${e.E}, so n = ${e.n}: its base is ${e.P}.`, `Faces = n + 2 = ${e.n + 2}; vertices = 2n = ${2 * e.n}`] }),
    ({ d }) => ({ q: `Two identical ${d.P}-based pyramids are joined base to base. Calculate the number of faces, edges and vertices of the solid formed.`, ans: `${2 * d.n} faces, ${3 * d.n} edges, ${d.n + 2} vertices`, work: [`Each pyramid: ${d.n} side faces, ${d.n} base edges, ${d.n} side edges, ${d.n} base vertices + 1 apex.`, `Faces: the bases are hidden, leaving ${d.n} + ${d.n} = ${2 * d.n} triangular faces`, `Edges: ${d.n} base edges (shared) + ${d.n} + ${d.n} side edges = ${3 * d.n}`, `Vertices: ${d.n} base vertices (shared) + 2 apexes = ${d.n + 2}`] }),
    ({ s }) => ({ q: `The total number of faces, edges and vertices of a prism is ${s.S}. Name the prism.`, ans: `${vcap(s.P)} prism`, work: ['A prism with an n-sided base: faces = n + 2, edges = 3n, vertices = 2n.', `Total = (n + 2) + 3n + 2n = 6n + 2`, `6n + 2 = ${s.S} → 6n = ${s.S - 2} → n = ${s.n}`, `The base has ${s.n} sides, so it is ${aan(s.P)} prism.`] })
  ],

  /* ---------- 6.2 Bentangan ---------- */
  netNama: [
    () => ({ q: 'The diagram below shows a net. Name the solid formed when the net is folded.' }),
    () => ({ q: 'What solid will the net in the diagram below form?' }),
    () => ({ q: 'A piece of cardboard is cut according to the net below and folded. What 3D shape is formed?' }),
    ({ ans, claim, why }) => { const N = vnama(); return Object.assign({ q: `${N} says the net below forms a ${claim}. Is ${N} correct?` }, salah(N, ans, why)); }
  ],
  netKubus: [
    () => ({ q: 'Can the net below form a cube? Give a reason.' }),
    () => ({ q: 'Six squares are arranged as shown in the diagram below. Can this arrangement be folded into a cube?' }),
    () => { const N = vnama(); return { q: `${N} cut the net below from a piece of cardboard. Can ${N} fold it into a closed cube-shaped box?` }; }
  ],
  netLain: [
    ({ nm }) => ({ q: `Is the diagram below the net of ${aan(nm)}? Give a reason.` }),
    ({ nm }) => ({ q: `Can the net below be folded into a closed ${nm}?` }),
    ({ nm }) => { const N = vnama(); return { q: `${N} drew the diagram below as the net of ${aan(nm)}. Can the net form ${aan(nm)}?` }; }
  ],
  lukis: [
    ({ desc }) => ({ q: `Draw the net of ${desc} on the 1-unit square grid below.` }),
    ({ desc }) => ({ q: `On the grid below, draw a net that can be folded into ${desc}.` }),
    ({ desc }) => ({ q: `A box in the shape of ${desc} is to be made from cardboard. Draw the net of the box on the grid below.` })
  ],
  netBertentang: [
    ({ X }) => ({ q: `The net below is folded into a cube. Which face is opposite the face ${X}?` }),
    ({ X }) => ({ q: `When the cube net below is folded, the face ${X} becomes the base. Which face becomes the top cover?` }),
    ({ X, claim, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the face ${claim} is opposite the face ${X} when the net below is folded into a cube. Is ${N} correct?` }, salah(N, ans, `The face ${claim} is adjacent to the face ${X} (they share an edge), so they are not opposite.`)); }
  ],
  netSilP: [
    ({ j, t, pi }) => ({ q: `The diagram below shows the net of a cylinder with a radius of ${b3n(j)} cm and a height of ${t} cm. Calculate the length of the rectangle in the net.${b3PiTx(pi)}` }),
    ({ j, pi }) => ({ q: `A cylindrical tin has a radius of ${b3n(j)} cm. A rectangular paper label is wrapped exactly once around the tin. What is the length of the label?${b3PiTx(pi)}` }),
    ({ j, pi }) => ({ q: `Complete: The length of the rectangle in the net of a cylinder with a radius of ${b3n(j)} cm = 2πr = 2 × ${fr(22, 7)} × ${b3n(j)} = ___ cm` }),
    ({ j, t, pi }) => ({ q: `The net of a cylinder with a radius of ${b3n(j)} cm consists of 2 circles and a rectangle ${t} cm wide. Find the length of the rectangle.${b3PiTx(pi)}` })
  ],
  netSilJ: [
    ({ L, pi }) => ({ q: `The length of the rectangle in the net of a cylinder is ${b3n(L)} cm. Find the radius of the base of the cylinder.${b3PiTx(pi)}` }),
    ({ L, pi }) => ({ q: `A rectangular piece of paper ${b3n(L)} cm long is rolled exactly into the curved surface of a cylinder. Calculate the radius of the cylinder.${b3PiTx(pi)}` }),
    ({ L, pi }) => ({ q: `A label ${b3n(L)} cm long wraps exactly once around a cylindrical tin. What is the radius of the tin?${b3PiTx(pi)}` })
  ],
  netKuboid: [
    ({ p, t, tot }) => ({ q: `The diagram below shows the net of a cuboid. The length of the horizontal strip is ${tot} cm. Find the value of x.` }),
    () => ({ q: 'Based on the measurements in the net below, find the value of x.' }),
    ({ tot }) => { const N = vnama(); return { q: `${N} cut out the net of the cuboid below. The strip of four joined rectangles is ${tot} cm long. Calculate x.` }; }
  ],
  k62: [
    ({ dc }) => ({ q: 'The diagram below shows the net of a dice. The total of the numbers on each pair of opposite faces is 7. Find the values of x and y.', ans: `x = ${dc.x}, y = ${dc.y}`, work: [`The face x is opposite the face ${dc.ox}, so x = 7 − ${dc.ox} = ${dc.x}.`, `The face y is opposite the face ${dc.oy}, so y = 7 − ${dc.oy} = ${dc.y}.`] }),
    ({ kn }) => ({ q: `The net of a cone consists of a sector and a circle. The radius of the base of the cone is ${kn.j} cm and its slant height is ${kn.s} cm. Calculate the angle of the sector.`, ans: `${kn.th}°`, work: ['Length of arc of sector = circumference of base of cone', `${fr('θ', '360°')} × 2π(${kn.s}) = 2π(${kn.j})`, `θ = 360° × ${fr(kn.j, kn.s)} = ${kn.th}°`] }),
    ({ kn }) => ({ q: `A sector of a circle with a radius of ${kn.s} cm and an angle of ${kn.th}° is rolled into the curved surface of a cone. Calculate the radius of the base of the cone.`, ans: `${kn.j} cm`, work: ['Length of arc of sector = circumference of base of cone', `${fr(kn.th, 360)} × 2π(${kn.s}) = 2πj`, `j = ${kn.th} × ${kn.s} ÷ 360 = ${kn.j} cm`] }),
    ({ kb }) => ({ q: `The net of a cuboid measuring ${kb.p} cm × ${kb.l} cm × ${kb.t} cm as shown in the diagram is cut from the smallest rectangular piece of cardboard. (a) State the measurements of the cardboard. (b) Calculate the area of the cardboard wasted.`, ans: `(a) ${kb.W} cm × ${kb.H} cm (b) ${kb.waste} cm²`, work: [`Width of cardboard = ${kb.l} + ${kb.p} + ${kb.l} + ${kb.p} = ${kb.W} cm; height = ${kb.l} + ${kb.t} + ${kb.l} = ${kb.H} cm`, `Area of cardboard = ${kb.W} × ${kb.H} = ${kb.W * kb.H} cm²`, `Area of net = 2(${kb.p}×${kb.l} + ${kb.p}×${kb.t} + ${kb.l}×${kb.t}) = ${kb.A} cm²`, `Wasted = ${kb.W * kb.H} − ${kb.A} = ${kb.waste} cm²`] })
  ],

  /* ---------- 6.3 Luas Permukaan & 6.4 Isi Padu ---------- */
  lp: [
    ({ desc, pt }) => ({ q: `Calculate the surface area of ${desc}.${pt}` }),
    ({ desc, pt }) => ({ q: `${vcap(desc)}. What is its total surface area?${pt}` }),
    ({ desc, nm, pt }) => ({ q: `The diagram below shows ${desc}. Find the surface area of the ${nm}.${pt}` }),
    ({ desc, pt, wrong, why, ans }) => { const N = vnama(); return Object.assign({ q: `${N} calculated the surface area of ${desc} and got ${wrong}. Is ${N} correct?${pt}` }, salah(N, ans, why.replace('N', N))); },
    ({ ctx, desc, pt }) => ({ q: (ctx || `Find the total surface area of ${desc}.`) + pt })
  ],
  lpR: [
    ({ nm, pt }) => ({ q: `Calculate the surface area of the ${nm} in the diagram below.${pt}` }),
    ({ nm, pt }) => ({ q: `Based on the measurements in the diagram below, find the total surface area of the ${nm}.${pt}` }),
    ({ nm, pt }) => ({ q: `The diagram below shows a solid ${nm}. What is its surface area?${pt}` })
  ],
  lpCari: [
    ({ A, nm, what, given, pt }) => ({ q: `The surface area of ${aan(nm)}${given} is ${A} cm². Find the ${what}.${pt}` }),
    ({ A, nm, what, given, pt }) => ({ q: `Given the total surface area of ${aan(nm)}${given} is ${A} cm². Calculate the ${what}.${pt}` }),
    ({ A, nm, what, given, pt }) => { const N = vnama(); return { q: `${N} builds ${aan(nm)}${given} from ${A} cm² of cardboard without any excess. What is the ${what}?${pt}` }; },
    ({ A, nm, what, given, pt }) => ({ q: `${vcap(aan(nm))}${given} has a surface area of ${A} cm². Determine the ${what}.${pt}` })
  ],
  lpPyth: [
    ({ desc, pt }) => ({ q: `Calculate the surface area of ${desc}.${pt}` }),
    ({ desc, pt, hint }) => ({ q: `${vcap(desc)}. Find its total surface area. (${hint})${pt}` }),
    ({ desc, pt }) => ({ q: `The diagram below shows ${desc}. What is the surface area of the solid?${pt}` })
  ],
  lpBuka: [
    ({ desc, pt }) => ({ q: `Calculate the outer surface area of ${desc}.${pt}` }),
    ({ desc, pt, use }) => ({ q: `${vcap(desc)} is used as ${use}. What is the area of material needed to make it?${pt}` }),
    ({ desc, pt }) => ({ q: `Find the total surface area of ${desc}. Remember: the top is open.${pt}` })
  ],
  k63: [
    ({ cp }) => ({ q: `A capsule consists of a cylinder with a radius of ${b3n(cp.j)} cm and a length of ${cp.t} cm with a hemisphere at each end. Calculate the surface area of the capsule.${b3PiTx(cp.pi)}`, ans: b3u(cp.A, 'cm²'), work: ['Area = curved surface area of cylinder + 2 × curved surface area of hemisphere', `= 2πjt + 2 × 2πj² = 2πjt + 4πj²`, `= 2 × ${cp.pi.t} × ${b3n(cp.j)} × ${cp.t} + 4 × ${cp.pi.t} × ${b3n(cp.j)}²`, b3xs([cp.a1, cp.a2]), `${b3eq(cp.A, 'cm²')}`] }),
    ({ rk }) => ({ q: `A model rocket consists of a cone on top of a cylinder. Both have a radius of ${b3n(rk.j)} cm. The height of the cylinder is ${rk.t} cm and the slant height of the cone is ${rk.s} cm. The base of the cylinder is closed. Calculate the surface area of the model.${b3PiTx(rk.pi)}`, ans: b3u(rk.A, 'cm²'), work: ['Area = circular base + curved surface of cylinder + curved surface of cone', '= πj² + 2πjt + πjs', `= ${rk.pi.t} × ${b3n(rk.j)}² + 2 × ${rk.pi.t} × ${b3n(rk.j)} × ${rk.t} + ${rk.pi.t} × ${b3n(rk.j)} × ${rk.s}`, b3xs([rk.a1, rk.a2, rk.a3]), `${b3eq(rk.A, 'cm²')}`] }),
    ({ hm }) => ({ q: `A solid hemisphere has a radius of ${b3n(hm.j)} cm. Calculate its total surface area.${b3PiTx(hm.pi)}`, ans: b3u(hm.A, 'cm²'), work: ['Area = curved surface (half a sphere) + circular base', ('= ' + fr(1, 2) + ' × 4πj² + πj² = 3πj²'), `= 3 × ${hm.pi.t} × ${b3n(hm.j)}²`, `${b3eq(hm.A, 'cm²')}`] }),
    ({ ct }) => ({ q: `An open cuboid-shaped water tank measures ${ct.p} m × ${ct.l} m × ${ct.t} m. The outside of the tank (including the base) will be painted at a cost of RM${ct.rate} per square metre. Calculate the cost of painting the tank.`, ans: `RM${ct.cost.toFixed(2)}`, work: ['Area = base + 4 side faces (no cover)', `= ${ct.p} × ${ct.l} + 2(${ct.p} × ${ct.t}) + 2(${ct.l} × ${ct.t})`, `= ${b3n(ct.p * ct.l)} + ${b3n(2 * ct.p * ct.t)} + ${b3n(2 * ct.l * ct.t)} = ${b3n(ct.A)} m²`, `Cost = ${b3n(ct.A)} × RM${ct.rate} = RM${ct.cost.toFixed(2)}`] }),
    ({ kv }) => ({ q: `The volume of a cube is ${kv.V} cm³. Calculate the surface area of the cube.`, ans: `${kv.A} cm²`, work: [`s³ = ${kv.V}, so s = ${rt(kv.V, 3)} = ${kv.s} cm`, 'Surface area = 6s²', `= 6 × ${kv.s}² = ${kv.A} cm²`] })
  ],
  iv: [
    ({ desc, pt }) => ({ q: `Calculate the volume of ${desc}.${pt}` }),
    ({ desc, pt }) => ({ q: `${vcap(desc)}. What is its volume?${pt}` }),
    ({ desc, nm, pt }) => ({ q: `The diagram below shows ${desc}. Find the volume of the ${nm}.${pt}` }),
    ({ desc, pt, wrong, why, ans }) => { const N = vnama(); return Object.assign({ q: `${N} calculated the volume of ${desc} and got ${wrong}. Is ${N} correct?${pt}` }, salah(N, ans, why.replace('N', N))); },
    ({ ctx, desc, pt }) => ({ q: (ctx || `Determine the volume of ${desc}.`) + pt })
  ],
  ivR: [
    ({ nm, pt }) => ({ q: `Calculate the volume of the ${nm} in the diagram below.${pt}` }),
    ({ nm, pt }) => ({ q: `Based on the measurements in the diagram below, find the volume of the ${nm}.${pt}` }),
    ({ nm, pt }) => ({ q: `The diagram below shows ${aan(nm)}. What is its volume?${pt}` })
  ],
  unit: [
    ({ v, from, to }) => ({ q: `Convert ${v} ${from} to ${to}.` }),
    ({ v, from, to }) => ({ q: `Complete: ${v} ${from} = ___ ${to}` }),
    ({ v, from, to, obj }) => ({ q: `${vcap(obj)} contains ${v} ${from} of water. State the volume of the water in ${to}.` }),
    ({ v, from, to }) => ({ q: `How many ${to} are there in ${v} ${from}?` })
  ],
  ivCari: [
    ({ V, nm, what, given, pt }) => ({ q: `The volume of ${aan(nm)}${given} is ${V} cm³. Find the ${what}.${pt}` }),
    ({ V, nm, what, given, pt }) => ({ q: `Given the volume of ${aan(nm)}${given} is ${V} cm³. Calculate the ${what}.${pt}` }),
    ({ V, nm, what, given, pt }) => ({ q: `A container in the shape of ${aan(nm)}${given} can be filled completely with ${V} cm³ of water. What is the ${what}?${pt}` }),
    ({ V, nm, what, given, pt }) => ({ q: `${vcap(aan(nm))}${given} has a volume of ${V} cm³. Determine the ${what}.${pt}` })
  ],
  pindahA: [
    ({ p, l, t }) => ({ q: `The water that fills a cuboid container measuring ${p} cm × ${l} cm × ${t} cm is all poured into an empty cylindrical container with a radius of 7 cm. Calculate the height of the water in the cylindrical container. (Use π = ${fr(22, 7)}.)` }),
    ({ p, l, t }) => ({ q: `A cuboid aquarium measuring ${p} cm × ${l} cm × ${t} cm is full of water. All the water is transferred into a cylindrical jar with a radius of 7 cm. What is the height of the water in the jar? (Use π = ${fr(22, 7)}.)` }),
    ({ p, l, t }) => { const N = vnama(); return { q: `${N} pours water from a full cuboid box measuring ${p} cm × ${l} cm × ${t} cm into an empty cylindrical container with a radius of 7 cm. No water is spilled. Find the height of the water in the cylindrical container. (Use π = ${fr(22, 7)}.)` }; }
  ],
  pindahB: [
    ({ t, p, l }) => ({ q: `A cylindrical container with a radius of 7 cm and a height of ${t} cm is full of water. All the water is poured into an empty cuboid container with a base of ${p} cm × ${l} cm. What is the depth of the water in the cuboid container? (Use π = ${fr(22, 7)}.)` }),
    ({ t, p, l }) => ({ q: `The water in a full cylindrical tin with a radius of 7 cm and a height of ${t} cm is transferred into a cuboid container with a base of ${p} cm × ${l} cm. Calculate the height of the water in the cuboid container. (Use π = ${fr(22, 7)}.)` }),
    ({ t, p, l }) => ({ q: `A cylindrical jar (radius 7 cm, height ${t} cm) is filled with juice. All the juice is poured into a cuboid container with a base of ${p} cm × ${l} cm. Find the depth of the juice in the cuboid container. (Use π = ${fr(22, 7)}.)` })
  ],
  pindahC: [
    ({ j, t }) => ({ q: `A cylindrical water barrel has a radius of ${b3n(j)} cm and a height of ${t} cm. What is the capacity of the barrel in litres? (Use π = ${fr(22, 7)}.)` }),
    ({ j, t }) => ({ q: `Calculate the volume, in litres, of a cylindrical tank with a radius of ${b3n(j)} cm and a height of ${t} cm. (Use π = ${fr(22, 7)}.)` }),
    ({ j, t }) => ({ q: `How many litres of water are needed to fill a cylindrical container with a radius of ${b3n(j)} cm and a height of ${t} cm? (Use π = ${fr(22, 7)}.)` })
  ],
  pindahD: [
    ({ p, l, t }) => ({ q: `A cuboid fish pond measures ${p} m × ${l} m × ${t} m. How many litres of water are needed to fill the pond?` }),
    ({ p, l, t }) => ({ q: `Calculate the capacity, in litres, of a cuboid tank measuring ${p} m × ${l} m × ${t} m.` }),
    ({ p, l, t }) => ({ q: `A small cuboid swimming pool measures ${p} m × ${l} m × ${t} m. State the volume of the pool in litres.` })
  ],
  ivTrap: [
    ({ a, b, h, L }) => ({ q: `The diagram below shows a prism with a trapezium cross section. Its parallel sides are ${a} cm and ${b} cm, the height of the trapezium is ${h} cm and the length of the prism is ${L} cm. Calculate the volume of the prism.` }),
    ({ a, b, h, L }) => ({ q: `A piece of wood in the shape of a prism has a trapezium cross section with parallel sides of ${a} cm and ${b} cm and a height of ${h} cm. The length of the wood is ${L} cm. Find its volume.` }),
    () => ({ q: 'Calculate the volume of the prism in the diagram below.' }),
    ({ a, b, h, L, wrong, ans }) => { const N = vnama(); return Object.assign({ q: `${N} calculated the volume of the prism in the diagram below as (${a} + ${b}) × ${h} × ${L} = ${wrong} cm³. Is ${N} correct?` }, salah(N, ans, `${N} forgot the ${fr(1, 2)} in the formula for the area of a trapezium, ${fr(1, 2)} × (a + b) × h.`)); }
  ],
  k64: [
    ({ cp }) => ({ q: `A capsule consists of a cylinder with a radius of ${b3n(cp.j)} cm and a length of ${cp.t} cm with a hemisphere at each end. Calculate the volume of the capsule.${b3PiTx(cp.pi)}`, ans: b3u(cp.V, 'cm³'), work: ['Volume = volume of cylinder + 2 hemispheres (= 1 sphere)', ('= πj²t + ' + fr(4, 3) + ' πj³'), `= ${cp.pi.t} × ${b3n(cp.j)}² × ${cp.t} + ${fr(4, 3)} × ${cp.pi.t} × ${b3n(cp.j)}³`, b3xs([cp.v1, cp.v2]), b3eq(cp.V, 'cm³')] }),
    ({ ai }) => ({ q: `An ice cream consists of a cone with a radius of ${b3n(ai.j)} cm and a height of ${ai.t} cm with a hemisphere of ice cream of the same radius on top. Calculate the volume of the ice cream if the cone is completely filled.${b3PiTx(ai.pi)}`, ans: b3u(ai.V, 'cm³'), work: ['Volume = volume of cone + volume of hemisphere', ('= ' + fr(1, 3) + ('πj²t + ' + fr(2, 3) + 'πj³')), `= ${fr(1, 3)} × ${ai.pi.t} × ${b3n(ai.j)}² × ${ai.t} + ${fr(2, 3)} × ${ai.pi.t} × ${b3n(ai.j)}³`, b3xs([ai.v1, ai.v2]), b3eq(ai.V, 'cm³')] }),
    ({ hb }) => ({ q: `A cuboid block of wood measures ${hb.p} cm × ${hb.l} cm × ${hb.t} cm. A cylindrical hole with a radius of ${b3n(hb.j)} cm is drilled through from the top surface to the base. Calculate the volume of the remaining wood.${b3PiTx(hb.pi)}`, ans: b3u(hb.V, 'cm³'), work: [`Volume of cuboid = ${hb.p} × ${hb.l} × ${hb.t} = ${hb.v1} cm³`, `Volume of hole = πr²h = ${hb.pi.t} × ${b3n(hb.j)}² × ${hb.t} = ${b3x(hb.v2)} cm³`, `Remaining volume = ${hb.v1} − ${b3x(hb.v2)}`, b3eq(hb.V, 'cm³')] }),
    ({ lb }) => ({ q: `A metal sphere with a radius of ${lb.R} cm is melted and recast into several identical small spheres with a radius of ${lb.r} cm. How many small spheres can be formed?`, ans: `${lb.n} spheres`, work: [`Volume of large sphere = ${fr(4, 3)} π(${lb.R})³`, `Volume of small sphere = ${fr(4, 3)} π(${lb.r})³`, `Number = (${fr(4, 3)} π × ${lb.R}³) ÷ (${fr(4, 3)} π × ${lb.r}³) = ${lb.R ** 3} ÷ ${lb.r ** 3}`, `= ${lb.n} spheres`] }),
    ({ tk }) => ({ q: `An empty cuboid tank measures ${tk.p} cm × ${tk.l} cm × ${tk.t} cm. Water flows in at a rate of ${tk.rate} litres per minute. How many minutes does it take to fill the tank completely?`, ans: `${tk.min} minutes`, work: [`Volume = ${tk.p} × ${tk.l} × ${tk.t} = ${b3n(tk.V)} cm³`, `= ${b3n(tk.V)} ÷ 1000 = ${b3n(tk.L)} litres`, `Time = ${b3n(tk.L)} ÷ ${tk.rate} = ${tk.min} minutes`] })
  ]
};

/* =================== pembina soalan (r = b3RG atau b3RW) =================== */
const B3 = {};
/* ---------- 6.1 ---------- */
B3.namaBentuk = (r, k) => {
  k = k || r.p(B3ALLK);
  return GEN_LQ('namaBentuk', { k, ans: vcap(B3S[k].nm), work: [`This shape has ${B3S[k].d}.`, `Hence this shape is ${aan(B3S[k].nm)}.`] }, { fig: b3Fig(k) });
};
B3.kiraFEV = (r, i) => {
  const k = r.p(B3POLYK), what = ['muka', 'tepi', 'bucu'][i == null ? r.i(0, 2) : i % 3], s = B3S[k], ans = { muka: s.F, tepi: s.E, bucu: s.V }[what];
  const claim = ans - (what === 'muka' ? 1 : what === 'tepi' ? (s.py ? 1 : 3) : 1);
  return GEN_LQ('kiraFEV', { what, nm: s.nm, ans: String(ans), claim, work: b3FEVwork(k, what) }, { fig: b3Fig(k) });
};
B3.ciri = (r, i) => {
  const k = r.p(['silinder', 'kon', 'sfera']), s = B3S[k], attrs = [['flat surfaces', s.rata], ['curved surfaces', s.lengkung], ['bucu', s.bucu]], [attr, ans] = attrs[i == null ? r.i(0, 2) : i % 3];
  const obj = { silinder: 'a closed milk tin', kon: 'a block of wood', sfera: 'a glass marble' }[k];
  return GEN_LQ('ciri', { k, attr, nm: s.nm, obj, ans: String(ans), claim: ans === 0 ? 1 : ans + 1, work: [`${vcap(aan(s.nm))} has ${s.d}.`, `Hence the number of ${b3W(attr)} = ${ans}.`] }, { fig: b3Fig(k) });
};
B3.ciriNama = (r, k) => {
  k = k || r.p(B3ALLK);
  return GEN_LQ('ciriNama', { d: B3S[k].d, ans: vcap(B3S[k].nm), work: [`The solid that has ${B3S[k].d} is ${aan(B3S[k].nm)}.`] });
};
B3.keratan = (r) => {
  const k = r.p(['prisma3', 'prisma5', 'prisma6']), n = B3S[k].n, P = B3POLY[n];
  return GEN_LQ('keratan', { P, nm: B3S[k].nm, ans: vcap(B3S[k].nm), work: ['The name of a prism is determined by the shape of its uniform cross section (base).', `The cross section is ${P} (${n} sides), so it is ${aan(B3S[k].nm)}.`] }, { fig: b3Fig(k, { hl: true }) });
};
B3.bs = (r, list, k) => { const [s, ok, why] = k == null ? r.p(list) : list[k % list.length]; return GEN_LQ('bs', { s, ok, work: [why] }); };
B3.nGon = (r, i) => {
  const type = i == null ? r.p(['prisma', 'piramid']) : (i % 2 ? 'piramid' : 'prisma'), n = r.p([5, 6, 7, 8, 9, 10, 12]), P = B3POLY[n];
  const nm = type === 'prisma' ? `${P} prism` : `${P}-based pyramid`;
  const [F, E, V] = type === 'prisma' ? [n + 2, 3 * n, 2 * n] : [n + 1, 2 * n, n + 1];
  const work = type === 'prisma' ? [`The ${P} base has ${n} sides and a prism has 2 bases.`, `Faces = 2 + ${n} = ${F}`, `Edges = ${n} × 3 = ${E}`, `Vertices = ${n} × 2 = ${V}`] : [`The ${P} base has ${n} sides and a pyramid has 1 apex.`, `Faces = 1 + ${n} = ${F}`, `Edges = ${n} × 2 = ${E}`, `Vertices = ${n} + 1 = ${V}`];
  return GEN_LQ('nGon', { type, n, P, nm, ans: `${F} faces, ${E} edges, ${V} vertices`, work });
};
B3.dariFEV = (r, i) => {
  const type = i == null ? r.p(['prisma', 'piramid']) : (i % 2 ? 'prisma' : 'piramid'), n = r.p(type === 'prisma' ? [3, 5, 6, 7, 8, 10] : [3, 4, 5, 6, 7, 8, 9]), P = B3POLY[n];
  const [F, E, V] = type === 'prisma' ? [n + 2, 3 * n, 2 * n] : [n + 1, 2 * n, n + 1];
  const nm = type === 'prisma' ? `${P} prism` : `${n === 4 ? 'quadrilateral' : P}-based pyramid`;
  const work = type === 'prisma' ? [`The number of vertices is even (${V}) and edges = 3 × ${n}: a property of a prism with an ${n}-sided base.`, `Check: faces = ${n} + 2 = ${F}, edges = 3 × ${n} = ${E}, vertices = 2 × ${n} = ${V}.`] : [`Number of faces = number of vertices (${F}): a property of a pyramid.`, `The base has ${n} sides because edges = 2 × ${n} = ${E}, vertices = ${n} + 1 = ${V}.`];
  const v = vq('dariFEV', { F, E, V, type, ans: vcap(nm), work });
  if (v.q.includes('shape of its base')) v.ans = vcap(n === 4 ? 'quadrilateral' : P) + ' base';
  delete v.rev; return v;
};
B3.euler = r => {
  const pr = r.f() < .5, n = r.p([3, 5, 6, 7, 8, 9, 10]), P = B3POLY[n], nm = pr ? `${P} prism` : `${P}-based pyramid`;
  const F = pr ? n + 2 : n + 1, E = pr ? 3 * n : 2 * n, V = pr ? 2 * n : n + 1;
  const v = vq('euler', { nm, F, E, V, ans: '', work: [] });
  if (v.q.includes('sahkan')) return { q: v.q, ans: `${F} + ${V} − ${E} = 2 (verified)`, work: [`${vcap(nm)}: F = ${F}, V = ${V}, E = ${E}`, `F + V − E = ${F} + ${V} − ${E} = ${F + V - E}`, "The result is 2, so Euler's formula is verified."] };
  if (v.q.includes('its number of faces')) return { q: v.q, ans: `${F} faces`, work: ['F + V − E = 2', `F + ${V} − ${E} = 2`, `F = 2 − ${V} + ${E} = ${F}`] };
  return { q: v.q, ans: `${V} vertices`, work: ['F + V − E = 2', `${F} + V − ${E} = 2`, `V = 2 − ${F} + ${E} = ${V}`] };
};
B3.k61 = r => {
  const n = r.p([3, 4, 5, 6]), g = { n, P: B3POLY[n] === 'quadrilateral' ? 'square' : B3POLY[n], F: 2 * n + 1, E: 4 * n, V: 2 * n + 1 };
  const en = r.p([5, 6, 7, 8, 10, 12]), e = { E: 3 * en, n: en, P: B3POLY[en] };
  const dn = r.p([3, 4, 5, 6]), d = { n: dn, P: B3POLY[dn] === 'quadrilateral' ? 'square' : B3POLY[dn] };
  const sn = r.p([5, 6, 7, 8, 9, 10]), s = { n: sn, S: 6 * sn + 2, P: B3POLY[sn] };
  const v = vq('k61', { g, e, d, s });
  let fig;
  if (v.q.includes('joined on top') && n === 4) fig = b3Solid({ c: 'tr', label: 'Cube with a pyramid on top', V: [[0, 0, 0], [2, 0, 0], [2, 2, 0], [0, 2, 0], [0, 0, 2], [2, 0, 2], [2, 2, 2], [0, 2, 2], [1, 1, 3.4]], F: [[0, 1, 2, 3], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 8], [5, 6, 8], [6, 7, 8], [7, 4, 8]] });
  else if (v.q.includes('base to base') && dn === 4) fig = b3Solid({ c: 'tr', label: 'Two joined pyramids', V: [[0, 0, 0], [2, 0, 0], [2, 2, 0], [0, 2, 0], [1, 1, 1.8], [1, 1, -1.8]], F: [[0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4], [0, 1, 5], [1, 2, 5], [2, 3, 5], [3, 0, 5]] });
  return Object.assign({ q: v.q, ans: v.ans, work: v.work }, fig ? { fig } : {});
};

/* ---------- 6.2 ---------- */
const B3NETK = ['kubus', 'kuboid', 'prisma3', 'piramid4', 'piramid3', 'silinder', 'kon'];
const B3NETWHY = {
  kubus: 'The net consists of 6 equal squares, so it forms a cube.',
  kuboid: 'The net consists of 6 rectangles (3 equal pairs), so it forms a cuboid.',
  prisma3: 'The net consists of 2 triangles and 3 rectangles, so it forms a triangular prism.',
  piramid4: 'The net consists of 1 square and 4 triangles, so it forms a square-based pyramid.',
  piramid3: 'The net consists of 4 triangles, so it forms a triangular-based pyramid.',
  silinder: 'The net consists of 1 rectangle and 2 circles, so it forms a cylinder.',
  kon: 'The net consists of 1 sector of a circle and 1 circle, so it forms a cone.'
};
const B3NETCL = { kubus: 'cuboid', kuboid: 'cube', prisma3: 'triangular-based pyramid', piramid4: 'quadrilateral prism', piramid3: 'triangular prism', silinder: 'cone', kon: 'cylinder' };
function b3NetFig(r, k) {
  if (k === 'kubus') return b3CellFig(b3CubeNet(r, true));
  if (k === 'kuboid') { const [p, l, t] = r.p([[3, 2, 1], [3, 1, 2], [2, 1, 3], [4, 2, 1], [3, 2, 2]]); return b3Flat(b3CuboidNet(p, l, t), { label: 'Net of a cuboid', pad: 22 }); }
  if (k === 'prisma3') return b3TriPrismNet(r.p([[[1, true], [1, false]], [[0, true], [2, false]], [[2, true], [0, false]], [[0, true], [1, false]]]));
  if (k === 'piramid4') return b3PyrNet(['u', 'd', 'l', 'r']);
  if (k === 'piramid3') return b3TetraNet();
  if (k === 'silinder') return b3CylNet([[r.p([.2, .5, .8]), true], [r.p([.2, .5, .8]), false]]);
  return b3ConeNet(r.p([150, 180, 216, 240]));
}
B3.netNama = (r, i) => {
  const k = i == null ? r.p(B3NETK) : B3NETK[i % B3NETK.length], nm = B3S[k].nm;
  return GEN_LQ('netNama', { ans: vcap(nm), claim: B3NETCL[k], why: B3NETWHY[k], work: [B3NETWHY[k]] }, { fig: b3NetFig(r, k) });
};
B3.netKubus = (r, i) => {
  const ok = i == null ? r.f() < .5 : i % 2 === 0, cells = b3CubeNet(r, ok);
  return GEN_LQ('netKubus', { ans: ok ? 'Yes' : 'No', work: ok ? ['Fold the net with one square as the base.', 'Each square becomes a different face.', 'All six faces of the cube are complete without overlapping, so this net can form a cube.'] : ['Fold the net with one square as the base.', 'At least two squares overlap at the same face position.', 'So one face of the cube will be open; this net cannot form a cube.'] }, { fig: b3CellFig(cells, null, { c: ok ? 'tr' : 'tr' }) });
};
B3.netLain = (r, i) => {
  const k = r.p(['prisma3', 'silinder', 'piramid4']), ok = i == null ? r.f() < .5 : i % 2 === 1;
  let fig, work;
  if (k === 'prisma3') {
    const a = r.i(0, 2), b = r.i(0, 2);
    const top = r.f() < .5, bb = (a + r.i(1, 2)) % 3;
    fig = b3TriPrismNet(ok ? [[a, true], [b, false]] : [[a, top], [bb, top]]);
    work = ok ? ['A triangular prism needs 3 rectangles and 2 triangles.', 'One triangle is at the top end and the other at the bottom end, so both bases are closed.', 'So this net can form a triangular prism.'] : ['A triangular prism needs 2 triangles at two opposite ends.', 'In the diagram, both triangles are at the same end, so they will overlap.', 'The other end is open, so this net cannot form a triangular prism.'];
  } else if (k === 'silinder') {
    const x1 = r.p([.2, .5, .8]), x2 = r.p([.2, .5, .8]);
    fig = b3CylNet(ok ? [[x1, true], [x2, false]] : [[.25, true], [.75, true]]);
    work = ok ? ['A cylinder needs 1 rectangle and 2 circles.', 'One circle on the top side and one on the bottom side of the rectangle.', 'So this net can form a cylinder.'] : ['Both circles are on the same side (top).', 'When rolled, both circles cover the same end, while the bottom end is open.', 'So this net cannot form a cylinder.'];
  } else {
    const all = ['u', 'd', 'l', 'r'], drop = r.p(all);
    fig = b3PyrNet(ok ? all : all.filter(x => x !== drop));
    work = ok ? ['A square-based pyramid needs 1 square and 4 triangles.', 'Each side of the square has a triangle, and all the triangles meet at the apex.', 'So this net can form a pyramid.'] : ['A square-based pyramid needs 4 triangular faces.', 'This net has only 3 triangles, so one side face is open.', 'So this net cannot form a closed pyramid.'];
  }
  return GEN_LQ('netLain', { nm: B3S[k].nm, ans: ok ? 'Yes' : 'No', work }, { fig });
};
B3.lukis = (r, i) => {
  const cube = i == null ? r.f() < .35 : i % 3 === 0;
  let p, l, t;
  if (cube) { p = l = t = r.p([2, 3]); } else { do { p = r.i(2, 4); l = r.i(1, 3); t = r.i(1, 3); } while ((p === l && l === t) || 2 * (l + p) > 13 || t + 2 * l > 9); }
  const GW = 15, GH = 10, off = [Math.floor((GW - 2 * (l + p)) / 2), Math.floor((GH - t - 2 * l) / 2)];
  const desc = cube ? `a cube with sides of ${p} units` : `a cuboid measuring ${p} units × ${l} units × ${t} units`;
  const fig = b3Flat([], { grid: [GW, GH], label: 'Square grid' });
  const figAns = b3Flat(b3CuboidNet(p, l, t, { grid: true, off }), { grid: [GW, GH], label: 'Net' });
  const work = cube ? ['A cube has 6 equal square faces.', `Draw 4 joined ${p} × ${p} squares in a row.`, 'Draw one square above and one below the second square.'] : [`A cuboid has 2 faces of ${p} × ${l}, 2 faces of ${p} × ${t} and 2 faces of ${l} × ${t}.`, `Draw 4 joined rectangles in a row (widths ${l}, ${p}, ${l}, ${p}) with a height of ${t}.`, `Draw a ${p} × ${l} rectangle above and below the first ${p} × ${t} rectangle.`, 'Other correct nets are also accepted.'];
  const v = GEN_LQ('lukis', { desc, ans: 'Refer to the answer diagram (one of the possible nets).', work }, { fig });
  return Object.assign(v, { fig, figAns, kind: 'lukis' });
};
B3.netBertentang = (r) => {
  const cells = b3CubeNet(r, true), face = b3Fold(cells), labs = b3Sh(r, ['P', 'Q', 'R', 'S', 'T', 'U']);
  const xi = r.i(0, 5), oi = face.findIndex(f => f === (face[xi] ^ 1)), adj = [0, 1, 2, 3, 4, 5].filter(j => j !== xi && j !== oi);
  const X = labs[xi], Y = labs[oi], ci = r.p(adj);
  return GEN_LQ('netBertentang', { X, ans: Y, claim: labs[ci], work: [`Make the face ${X} the base and fold the net.`, `The faces adjacent to ${X} become the side faces: ${b3Dan(adj.map(j => labs[j]).sort())}.`, `The remaining face, ${Y}, becomes the top cover, so ${Y} is opposite ${X}.`] }, { fig: b3CellFig(cells, labs, { hi: xi }) });
};
B3.netSil = (r, i) => {
  const j = r.p([3.5, 7, 7, 10.5, 14]), t = r.i(5, 20), pi = B3P22, L = pi.m(2 * j);
  const findJ = i == null ? r.f() < .4 : i % 3 === 2;
  if (findJ) return GEN_LQ('netSilJ', { L, pi, ans: `${b3n(j)} cm`, work: ['Length of rectangle = circumference of base = 2πr', `2 × ${fr(22, 7)} × j = ${b3n(L)}`, `j = ${b3n(L)} × 7 ÷ 44 = ${b3n(j)} cm`] }, { fig: b3CylNet([[.5, true], [.5, false]], { tw: `${b3n(L)} cm` }) });
  return GEN_LQ('netSilP', { j, t, pi, ans: `${b3n(L)} cm`, work: ['Length of rectangle = circumference of the circular base', '= 2πj', `= 2 × ${fr(22, 7)} × ${b3n(j)}`, `= ${b3n(L)} cm`] }, { fig: b3CylNet([[.5, true], [.5, false]], { tw: '?', th: `${t} cm`, tr: `j = ${b3n(j)}` }) });
};
B3.netKuboid = r => {
  let p, l, t; do { p = r.i(4, 12); l = r.i(2, 8); t = r.i(2, 9); } while (p === l || p === t);
  const tot = 2 * (l + p), [vp, vl, vt] = b3vis([p, l, t]).map(x => x * 2);
  const it = b3CuboidNet(vp, vl, vt);
  it[1].t = null; it[0].t = 'x';
  it.push({ tx: [vl + vp / 2, -.22, `${p} cm`, 'pk'] }, { tx: [-.12, vl + vt / 2, `${t} cm`, 'gr', 'end'] });
  it.push({ l: [[0, vl + vt + vl + .25], [2 * (vl + vp), vl + vt + vl + .25]], c: 'am' }, { tx: [vl + vp, vl + vt + vl + .5, `${tot} cm`, 'am'] });
  return GEN_LQ('netKuboid', { p, t, tot, ans: `x = ${l} cm`, work: ['Horizontal strip = x + p + x + p', `2x + 2(${p}) = ${tot}`, `2x = ${tot} − ${2 * p} = ${tot - 2 * p}`, `x = ${l} cm`] }, { fig: b3Flat(it, { label: 'Net of a cuboid', pad: 46 }) });
};
B3.k62 = r => {
  // dadu
  const cells = b3CubeNet(r, true), face = b3Fold(cells), pairs = b3Sh(r, [[1, 6], [2, 5], [3, 4]]).map(pq => (r.f() < .5 ? pq : [pq[1], pq[0]]));
  const num = []; pairs.forEach(([a, b], k) => { num[2 * k] = a; num[2 * k + 1] = b; });
  const vals = face.map(f => num[f]);
  let xi, yi; do { xi = r.i(0, 5); yi = r.i(0, 5); } while (xi === yi || face[xi] === (face[yi] ^ 1));
  const opp = i => face.findIndex(f => f === (face[i] ^ 1));
  const labs = vals.map((v, i) => (i === xi ? 'x' : i === yi ? 'y' : String(v)));
  const dc = { x: vals[xi], y: vals[yi], ox: vals[opp(xi)], oy: vals[opp(yi)] };
  // kon
  const [kj, ks] = r.p([[3, 5], [4, 5], [3, 6], [2, 6], [3, 9], [4, 6], [5, 9], [2, 8], [5, 6], [4, 9], [5, 12], [3, 8]]), kn = { j: kj, s: ks, th: 360 * kj / ks };
  // kadbod
  const [p, l, t] = r.p([[10, 6, 4], [12, 5, 8], [8, 4, 6], [15, 10, 5], [9, 6, 3], [14, 8, 6], [10, 4, 7]]), A = 2 * (p * l + p * t + l * t), W = 2 * (l + p), H = 2 * l + t;
  const kb = { p, l, t, A, W, H, waste: W * H - A };
  const v = vq('k62', { dc, kn, kb });
  let fig;
  if (v.q.includes('dice')) fig = b3CellFig(cells, labs, { label: 'Net of a dice' });
  else if (v.q.includes('net of a cone')) fig = b3ConeNet(kn.th, { ts: 'θ', tl: `${ks} cm` });
  else if (v.q.includes('rolled')) fig = b3ConeNet(kn.th, { ts: `${kn.th}°`, tl: `${ks} cm` });
  else { const [vp, vl, vt] = b3vis([p, l, t]).map(x => x * 2), it = b3CuboidNet(vp, vl, vt); it.push({ tx: [vl + vp / 2, -.22, `${p} cm`, 'pk'] }, { tx: [-.12, vl + vt / 2, `${t} cm`, 'gr', 'end'] }, { tx: [vl / 2, vl - .22, `${l} cm`, 'am'] }); fig = b3Flat(it, { label: 'Net of a cuboid', pad: 46 }); }
  return { q: v.q, ans: v.ans, work: v.work, fig };
};

/* ---------- 6.3 Luas permukaan ---------- */
const b3TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [9, 12, 15], [12, 5, 13], [8, 15, 17]];
function b3LpData(r, k) {
  if (k === 'kubus') { const s = r.i(2, 15), A = 6 * s * s; return { nm: 'cube', desc: `a cube with sides of ${s} cm`, ctx: `A gift box is in the shape of a cube with sides of ${s} cm. What is the minimum area of wrapping paper needed to wrap the whole box?`, A, wrong: `${4 * s * s} cm²`, why: 'N only counted 4 faces. A cube has 6 faces.', work: ['Surface area of a cube = 6s²', `= 6 × ${s}²`, `= 6 × ${s * s}`, `= ${A} cm²`], fig: B3F.kubus(s) }; }
  if (k === 'kuboid') { let p, l, t; do { p = r.i(3, 15); l = r.i(2, 12); t = r.i(2, 10); } while (p === l || l === t || p === t); const A = 2 * (p * l + p * t + l * t); return { nm: 'cuboid', desc: `a cuboid measuring ${p} cm × ${l} cm × ${t} cm`, ctx: `A cuboid shoe box measures ${p} cm × ${l} cm × ${t} cm. Calculate the area of cardboard needed to make the box (including the cover).`, A, wrong: `${A / 2} cm²`, why: 'Each face of a cuboid has a pair of the same size; the total area of three faces must be multiplied by 2.', work: ['Surface area = 2(lw + lh + wh)', `= 2(${p} × ${l} + ${p} × ${t} + ${l} × ${t})`, `= 2(${p * l} + ${p * t} + ${l * t})`, `= ${A} cm²`], fig: B3F.kuboid(p, l, t) }; }
  if (k === 'prisma') { const [a, b, c] = r.p(b3TRI), L = r.i(5, 20), A = a * b + (a + b + c) * L; return { nm: 'prism', desc: `a right prism with a right-angled triangular cross section with sides of ${a} cm, ${b} cm and ${c} cm, and a length of ${L} cm`, ctx: `A door stopper is in the shape of a right prism with a right-angled triangular cross section with sides of ${a} cm, ${b} cm and ${c} cm. Its length is ${L} cm. The whole surface is painted. Calculate the area painted.`, A, wrong: `${a * b / 2 + (a + b + c) * L} cm²`, why: 'N only counted one triangular face. A prism has 2 triangular faces.', work: [`Area of 2 triangular faces = 2 × ${fr(1, 2)} × ${a} × ${b} = ${a * b} cm²`, `Area of 3 rectangular faces = (${a} + ${b} + ${c}) × ${L} = ${(a + b + c) * L} cm²`, `Total = ${a * b} + ${(a + b + c) * L} = ${A} cm²`], fig: B3F.prismaT(a, b, c, L) }; }
  if (k === 'piramid') { const s = r.i(3, 14), h = r.i(s / 2 + 2 | 0, 18), A = s * s + 2 * s * h; return { nm: 'pyramid', desc: `a right pyramid with a square base of sides ${s} cm and a slant height of each triangular face of ${h} cm`, ctx: `A model pyramid has a square base with sides of ${s} cm. The slant height of each triangular face is ${h} cm. The whole surface of the model is painted. Calculate the area painted.`, A, wrong: `${s * s + 4 * s * h} cm²`, why: ('N forgot the ' + fr(1, 2) + ' in the area of a triangle (' + fr(1, 2) + ' × base × height).'), work: [`Area of base = ${s} × ${s} = ${s * s} cm²`, `Area of 4 triangular faces = 4 × ${fr(1, 2)} × ${s} × ${h} = ${2 * s * h} cm²`, `Total = ${s * s} + ${2 * s * h} = ${A} cm²`], fig: B3F.piramid(s, h) }; }
  if (k === 'silinder') { const j = b3Jej(r), pi = b3PiFor(j), t = r.i(3, 20), a1 = pi.m(2 * j * j), a2 = pi.m(2 * j * t), A = a1 + a2; return { nm: 'cylinder', desc: `a closed cylinder with a radius of ${b3n(j)} cm and a height of ${t} cm`, ctx: `A closed milk tin is in the shape of a cylinder with a radius of ${b3n(j)} cm and a height of ${t} cm. Calculate the area of the metal sheet used to make the tin.`, pi, A, wrong: `${b3n(pi.m(j * j) + a2)} cm²`, why: 'N only counted one circular base. A closed cylinder has 2 bases.', work: ['Surface area = 2πr² + 2πrh', `= 2 × ${pi.t} × ${b3n(j)}² + 2 × ${pi.t} × ${b3n(j)} × ${t}`, b3xs([a1, a2]), b3eq(A, 'cm²')], fig: B3F.silinder(j, t) }; }
  if (k === 'kon') { const j = b3Jej(r), pi = b3PiFor(j), s = Math.ceil(j) + r.i(2, 12), a1 = pi.m(j * j), a2 = pi.m(j * s), A = a1 + a2; return { nm: 'cone', desc: `a solid cone with a radius of ${b3n(j)} cm and a slant height of ${s} cm`, ctx: `A block of wood in the shape of a cone has a radius of ${b3n(j)} cm and a slant height of ${s} cm. The whole surface is varnished. Calculate the area varnished.`, pi, A, wrong: `${b3n(a2)} cm²`, why: 'N only counted the curved surface πrs. The base area πr² must also be added.', work: ['Surface area = πr² + πrs', `= ${pi.t} × ${b3n(j)}² + ${pi.t} × ${b3n(j)} × ${s}`, b3xs([a1, a2]), b3eq(A, 'cm²')], fig: B3F.kon(j, s) }; }
  const j = b3Jej(r), pi = b3PiFor(j), A = pi.m(4 * j * j);
  return { nm: 'sphere', desc: `a sphere with a radius of ${b3n(j)} cm`, ctx: `A ball in the shape of a sphere has a radius of ${b3n(j)} cm. Calculate the surface area of the ball.`, pi, A, wrong: `${b3n(pi.m(j * j))} cm²`, why: 'N used the formula for the area of a circle πr². Surface area of a sphere = 4πr².', work: ['Surface area of a sphere = 4πr²', `= 4 × ${pi.t} × ${b3n(j)}²`, b3eq(A, 'cm²')], fig: B3F.sfera(j) };
}
B3.lp = (r, k, i) => {
  const d = b3LpData(r, k), pt = d.pi ? b3PiTx(d.pi) : '', ans = b3u(d.A, 'cm²');
  const useR = i == null ? r.f() < .3 : i % 3 === 2;
  return GEN_LQ(useR ? 'lpR' : 'lp', Object.assign({}, d, { pt, ans }), { fig: d.fig });
};
B3.lpCari = (r, i) => {
  const k = ['kubus', 'kuboid', 'silinder', 'sfera', 'kon'][i == null ? r.i(0, 4) : i % 5];
  let d;
  if (k === 'kubus') { const s = r.i(2, 15), A = 6 * s * s; d = { nm: 'cube', given: '', what: 'length of the side of the cube', A, ans: `${s} cm`, work: ['6s² = ' + A, `s² = ${A} ÷ 6 = ${s * s}`, `s = ${rt(s * s)} = ${s} cm`], fig: B3F.kubus('s') }; }
  else if (k === 'kuboid') { let p, l, t; do { p = r.i(3, 15); l = r.i(2, 12); t = r.i(2, 12); } while (p === l); const A = 2 * (p * l + p * t + l * t); d = { nm: 'cuboid', given: ` measuring ${p} cm × ${l} cm × t cm`, what: 'value of t', A, ans: `t = ${t} cm`, work: [`2(${p} × ${l} + ${p}t + ${l}t) = ${A}`, `${p * l} + ${p + l}t = ${A / 2}`, `${p + l}t = ${A / 2 - p * l}`, `t = ${t} cm`] }; }
  else if (k === 'silinder') { const j = r.p([3.5, 7, 7, 14]), t = r.i(3, 20), pi = B3P22, a1 = pi.m(2 * j * j), A = a1 + pi.m(2 * j * t); d = { nm: 'closed cylinder', given: ` with a radius of ${b3n(j)} cm`, what: 'height of the cylinder', pi, A: b3n(A), ans: `${t} cm`, work: ['2πj² + 2πjt = ' + b3n(A), `2 × ${fr(22, 7)} × ${b3n(j)}² + 2 × ${fr(22, 7)} × ${b3n(j)} × t = ${b3n(A)}`, `${b3n(a1)} + ${b3n(pi.m(2 * j))}t = ${b3n(A)}`, `${b3n(pi.m(2 * j))}t = ${b3n(A - a1)}`, `t = ${t} cm`] }; }
  else if (k === 'sfera') { const j = r.p([3.5, 7, 10.5, 14, 21]), pi = B3P22, A = pi.m(4 * j * j); d = { nm: 'sphere', given: '', what: 'radius of the sphere', pi, A: b3n(A), ans: `${b3n(j)} cm`, work: ['4πj² = ' + b3n(A), `j² = ${b3n(A)} ÷ (4 × ${fr(22, 7)}) = ${b3n(j * j)}`, `j = ${rt(b3n(j * j))} = ${b3n(j)} cm`] }; }
  else { const j = r.p([3.5, 7, 7, 14]), s = Math.ceil(j) + r.i(2, 12), pi = B3P22, a1 = pi.m(j * j), A = a1 + pi.m(j * s); d = { nm: 'solid cone', given: ` with a radius of ${b3n(j)} cm`, what: 'slant height of the cone', pi, A: b3n(A), ans: `${s} cm`, work: ['πj² + πjs = ' + b3n(A), `${fr(22, 7)} × ${b3n(j)}² + ${fr(22, 7)} × ${b3n(j)} × s = ${b3n(A)}`, `${b3n(a1)} + ${b3n(pi.m(j))}s = ${b3n(A)}`, `${b3n(pi.m(j))}s = ${b3n(A - a1)}`, `s = ${s} cm`] }; }
  const v = GEN_LQ('lpCari', Object.assign(d, { pt: d.pi ? b3PiTx(d.pi) : '' }));
  return Object.assign(v, d.fig ? { fig: d.fig } : {});
};
B3.lpPyth = (r, i) => {
  const kind = i == null ? r.p(['pir', 'kon']) : (i % 2 ? 'kon' : 'pir');
  if (kind === 'pir') {
    const [hb, H, hs] = r.p([[3, 4, 5], [6, 8, 10], [5, 12, 13], [4, 3, 5], [8, 6, 10], [12, 5, 13], [8, 15, 17], [9, 12, 15]]), s = 2 * hb, A = s * s + 2 * s * hs;
    return GEN_LQ('lpPyth', { desc: `a right pyramid with a square base of sides ${s} cm and a vertical height of ${H} cm`, pt: '', hint: 'Find the slant height of the triangular face first.', ans: `${A} cm²`, work: [`Slant height of the triangular face = ${rt(`${H}² + ${hb}²`)} = ${rt(H * H + hb * hb)} = ${hs} cm (Pythagoras theorem)`, `Area of base = ${s} × ${s} = ${s * s} cm²`, `Area of 4 triangles = 4 × ${fr(1, 2)} × ${s} × ${hs} = ${2 * s * hs} cm²`, `Total = ${s * s} + ${2 * s * hs} = ${A} cm²`] }, { fig: B3F.piramid(s, null, H) });
  }
  const [j, t, s] = r.p([[3, 4, 5], [6, 8, 10], [5, 12, 13], [7, 24, 25], [9, 12, 15], [8, 15, 17], [21, 20, 29], [12, 5, 13], [14, 48, 50]]), pi = b3PiFor(j), a1 = pi.m(j * j), a2 = pi.m(j * s), A = a1 + a2;
  return GEN_LQ('lpPyth', { desc: `a solid cone with a radius of ${j} cm and a vertical height of ${t} cm`, pt: b3PiTx(pi), hint: 'Find the slant height of the cone first.', ans: b3u(A, 'cm²'), work: [`Slant height s = ${rt(`${j}² + ${t}²`)} = ${rt(j * j + t * t)} = ${s} cm`, 'Surface area = πr² + πrs', `= ${pi.t} × ${j}² + ${pi.t} × ${j} × ${s}`, b3xs([a1, a2]), b3eq(A, 'cm²')] }, { fig: B3F.kon(j, null, t) });
};
B3.lpBuka = (r, i) => {
  const cyl = i == null ? r.f() < .5 : i % 2 === 0;
  if (cyl) {
    const j = b3Jej(r), pi = b3PiFor(j), t = r.i(5, 25), a1 = pi.m(j * j), a2 = pi.m(2 * j * t), A = a1 + a2;
    return GEN_LQ('lpBuka', { desc: `an open cylindrical container with a radius of ${b3n(j)} cm and a height of ${t} cm`, use: 'a pencil holder', pt: b3PiTx(pi), ans: b3u(A, 'cm²'), work: ['Open container: 1 circular base + curved surface', 'Area = πr² + 2πrh', `= ${pi.t} × ${b3n(j)}² + 2 × ${pi.t} × ${b3n(j)} × ${t}`, b3xs([a1, a2]), b3eq(A, 'cm²')] }, { fig: B3F.silinder(j, t) });
  }
  let p, l, t; do { p = r.i(5, 30); l = r.i(4, 20); t = r.i(3, 15); } while (p === l);
  const A = p * l + 2 * p * t + 2 * l * t;
  return GEN_LQ('lpBuka', { desc: `an open cuboid box measuring ${p} cm × ${l} cm × ${t} cm`, use: 'a storage box', pt: '', ans: `${A} cm²`, work: ['Open box: base + 4 side faces', `Area = ${p} × ${l} + 2(${p} × ${t}) + 2(${l} × ${t})`, `= ${p * l} + ${2 * p * t} + ${2 * l * t}`, `= ${A} cm²`] }, { fig: B3F.kuboid(p, l, t) });
};
B3.k63 = r => {
  const j1 = b3Jej(r), p1 = b3PiFor(j1), t1 = r.i(4, 20), cp = { j: j1, t: t1, pi: p1, a1: p1.m(2 * j1 * t1), a2: p1.m(4 * j1 * j1) }; cp.A = cp.a1 + cp.a2;
  const j2 = r.p([3, 4, 5, 6, 7, 7, 14]), p2 = b3PiFor(j2), rk = { j: j2, t: r.i(6, 25), s: j2 + r.i(3, 10), pi: p2 }; rk.a1 = p2.m(j2 * j2); rk.a2 = p2.m(2 * j2 * rk.t); rk.a3 = p2.m(j2 * rk.s); rk.A = rk.a1 + rk.a2 + rk.a3;
  const j3 = b3Jej(r), p3 = b3PiFor(j3), hm = { j: j3, pi: p3, A: p3.m(3 * j3 * j3) };
  const [cpL, clL, ctL] = r.p([[2, 1.5, 1], [3, 2, 1.5], [2.5, 2, 1], [4, 2, 1.5], [1.5, 1, 1], [3, 1.5, 2]]), rate = r.p([8, 12, 15, 18, 20, 25]), cA = cpL * clL + 2 * cpL * ctL + 2 * clL * ctL, ct = { p: cpL, l: clL, t: ctL, rate, A: cA, cost: Math.round(cA * rate * 100) / 100 };
  const ks = r.i(3, 12), kv = { s: ks, V: ks ** 3, A: 6 * ks * ks };
  const v = vq('k63', { cp, rk, hm, ct, kv });
  let fig;
  if (v.q.includes('capsule')) { const [vr, vh] = b3vis([j1, t1]); fig = b3Round([{ k: 'hemiD', r: vr }, { k: 'cyl', r: vr, h: Math.max(.6, vh * 2), lh: `${t1} cm` }, { k: 'hemi', r: vr, lr: `${b3n(j1)} cm` }], { label: 'Capsule' }); }
  else if (v.q.includes('rocket')) { const [vr, vh, vs] = b3vis([j2, rk.t, rk.s]); fig = b3Round([{ k: 'cyl', r: vr, h: vh * 1.8, lr: `${j2} cm`, lh: `${rk.t} cm` }, { k: 'cone', r: vr, h: vs * 1.2, ls: `${rk.s} cm` }], { label: 'Model rocket' }); }
  else if (v.q.includes('solid hemisphere')) fig = b3Round([{ k: 'hemi', r: 1, lr: `${b3n(j3)} cm` }], { label: 'Hemisphere' });
  else if (v.q.includes('water tank')) fig = b3Solid(Object.assign({ c: 'pa', label: 'Open tank', lab: [[0, 1, `${cpL} m`], [1, 2, `${clL} m`], [2, 6, `${ctL} m`]] }, (() => { const [a, b, c] = b3vis([cpL, clL, ctL]).map(x => x * 2.4); const bx = b3Box(a, b, c); bx.F = bx.F.filter((_, fi) => fi !== 1); return bx; })()));
  else fig = B3F.kubus('s');
  return { q: v.q, ans: v.ans, work: v.work, fig };
};

/* ---------- 6.4 Isi padu ---------- */
function b3IvData(r, k) {
  if (k === 'kubus') { const s = r.i(2, 15), V = s ** 3; return { nm: 'cube', desc: `a cube with sides of ${s} cm`, ctx: `A container in the shape of a cube with sides of ${s} cm is filled with sand. What is the volume of the sand?`, V, wrong: `${s * s} cm³`, why: 'N only calculated the area of one face. Volume of a cube = s × s × s.', work: ['Volume of a cube = s³', `= ${s} × ${s} × ${s}`, `= ${V} cm³`], fig: B3F.kubus(s) }; }
  if (k === 'kuboid') { let p, l, t; do { p = r.i(3, 20); l = r.i(2, 12); t = r.i(2, 15); } while (p === l || l === t); const V = p * l * t; return { nm: 'cuboid', desc: `a cuboid measuring ${p} cm × ${l} cm × ${t} cm`, ctx: `A block of wood in the shape of a cuboid measures ${p} cm × ${l} cm × ${t} cm. Calculate the volume of the block of wood.`, V, wrong: `${p * l} cm³`, why: 'N only calculated the base area. Volume = base area × height.', work: ['Volume = l × w × h', `= ${p} × ${l} × ${t}`, `= ${V} cm³`], fig: B3F.kuboid(p, l, t) }; }
  if (k === 'prisma') { let b, h; do { b = r.i(3, 14); h = r.i(3, 12); } while ((b * h) % 2); const L = r.i(4, 20), A = b * h / 2, V = A * L; return { nm: 'prism', desc: `a right prism with a right-angled triangular cross section with a base of ${b} cm and a height of ${h} cm, and a length of ${L} cm`, ctx: `A chocolate bar is in the shape of a right prism with a right-angled triangular cross section with a base of ${b} cm and a height of ${h} cm. Its length is ${L} cm. Calculate the volume of the chocolate.`, V, wrong: `${b * h * L} cm³`, why: ('N forgot the ' + fr(1, 2) + ' in the area of the triangle. Area of cross section = ' + fr(1, 2) + ' × base × height.'), work: ['Volume of a prism = area of cross section × length', `Area of cross section = ${fr(1, 2)} × ${b} × ${h} = ${A} cm²`, `Volume = ${A} × ${L} = ${V} cm³`], fig: B3F.prismaT(b, h, null, L) }; }
  if (k === 'prismaA') { const A = r.i(12, 60), L = r.i(5, 25), V = A * L; return { nm: 'prism', desc: `a prism with a cross-sectional area of ${A} cm² and a length of ${L} cm`, ctx: `A piece of wood in the shape of a prism has a cross-sectional area of ${A} cm² and a length of ${L} cm. Calculate the volume of the wood.`, V, wrong: `${A + L} cm³`, why: 'N added the area to the length. Volume = area of cross section × length.', work: ['Volume of a prism = area of cross section × length', `= ${A} × ${L}`, `= ${V} cm³`], fig: B3F.prismaA(A, L, r.p([5, 6])) }; }
  if (k === 'silinder') { const j = b3Jej(r), pi = b3PiFor(j), t = r.i(3, 20), V = pi.m(j * j * t); return { nm: 'cylinder', desc: `a cylinder with a radius of ${b3n(j)} cm and a height of ${t} cm`, ctx: `A drink can in the shape of a cylinder has a radius of ${b3n(j)} cm and a height of ${t} cm. Calculate the volume of the can.`, pi, V, wrong: `${b3n(pi.m(4 * j * j * t))} cm³`, why: 'N used the diameter, not the radius, in the formula πr²h.', work: ['Volume of a cylinder = πr²h', `= ${pi.t} × ${b3n(j)}² × ${t}`, b3eq(V, 'cm³')], fig: B3F.silinder(j, t) }; }
  if (k === 'piramid') { let s, H; do { s = r.i(3, 15); H = r.i(3, 18); } while ((s * s * H) % 3); const V = s * s * H / 3; return { nm: 'pyramid', desc: `a right pyramid with a square base of sides ${s} cm and a height of ${H} cm`, ctx: `A glass model pyramid has a square base with sides of ${s} cm and a height of ${H} cm. Calculate the volume of the model.`, V, wrong: `${s * s * H} cm³`, why: ('N forgot to multiply by ' + fr(1, 3) + '. Volume of a pyramid = ' + fr(1, 3) + ' × base area × height.'), work: [('Volume of a pyramid = ' + fr(1, 3) + ' × base area × height'), `Area of base = ${s} × ${s} = ${s * s} cm²`, `Volume = ${fr(1, 3)} × ${s * s} × ${H}`, `= ${V} cm³`], fig: B3F.piramid(s, null, H) }; }
  if (k === 'kon') { const j = b3Jej(r), pi = b3PiFor(j), t = r.i(3, 24), V = pi.m(j * j * t) / 3; return { nm: 'cone', desc: `a cone with a radius of ${b3n(j)} cm and a height of ${t} cm`, ctx: `A cone-shaped container with a radius of ${b3n(j)} cm and a height of ${t} cm is filled with water. Calculate the volume of the water.`, pi, V, wrong: `${b3n(pi.m(j * j * t))} cm³`, why: ('N forgot to multiply by ' + fr(1, 3) + '. Volume of a cone = ' + fr(1, 3) + 'πj²t.'), work: [('Volume of a cone = ' + fr(1, 3) + 'πj²t'), `= ${fr(1, 3)} × ${pi.t} × ${b3n(j)}² × ${t}`, b3eq(V, 'cm³')], fig: B3F.kon(j, null, t) }; }
  const j = b3Jej(r), pi = b3PiFor(j), V = pi.m(4 * j ** 3) / 3;
  return { nm: 'sphere', desc: `a sphere with a radius of ${b3n(j)} cm`, ctx: `A chocolate ball in the shape of a sphere has a radius of ${b3n(j)} cm. Calculate the volume of the chocolate ball.`, pi, V, wrong: `${b3n(pi.m(4 * j * j) / 3)} cm³`, why: ('N used r², not r³. Volume of a sphere = ' + fr(4, 3) + ' πj³.'), work: [('Volume of a sphere = ' + fr(4, 3) + ' πj³'), `= ${fr(4, 3)} × ${pi.t} × ${b3n(j)}³`, b3eq(V, 'cm³')], fig: B3F.sfera(j) };
}
B3.iv = (r, k, i) => {
  const d = b3IvData(r, k), pt = d.pi ? b3PiTx(d.pi) : '', ans = b3u(d.V, 'cm³');
  const useR = k !== 'prismaA' && (i == null ? r.f() < .3 : i % 3 === 2);
  return GEN_LQ(useR ? 'ivR' : 'iv', Object.assign({}, d, { pt, ans }), { fig: d.fig });
};
const B3UNIT = [
  r => { const v = r.p([250, 500, 750, 1500, 2500, 3200, 4750, 600, 1250]); return { v, from: 'cm³', to: 'liter', a: v / 1000, work: ['1 litre = 1000 cm³', `${v} cm³ = ${v} ÷ 1000`, `= ${b3n(v / 1000)} litres`] }; },
  r => { const v = r.p([1.5, 2, 2.5, 3.2, 0.75, 4, 1.25, 0.6]); return { v: b3n(v), from: 'liter', to: 'ml', a: v * 1000, work: ['1 litre = 1000 ml', `${b3n(v)} litres = ${b3n(v)} × 1000`, `= ${b3n(v * 1000)} ml`] }; },
  r => { const v = r.p([2, 3, 0.5, 1.5, 0.25, 4, 1.2]); return { v: b3n(v), from: 'm³', to: 'cm³', a: v * 1e6, work: ['1 m = 100 cm, so 1 m³ = 100 × 100 × 100 = 1 000 000 cm³', `${b3n(v)} m³ = ${b3n(v)} × 1 000 000`, `= ${b3n(v * 1e6)} cm³`] }; },
  r => { const v = r.p([2, 3, 0.5, 1.5, 4, 2.4, 0.8]); return { v: b3n(v), from: 'm³', to: 'liter', a: v * 1000, work: ['1 m³ = 1 000 000 cm³ = 1000 litres', `${b3n(v)} m³ = ${b3n(v)} × 1000`, `= ${b3n(v * 1000)} litres`] }; },
  r => { const v = r.p([350, 1200, 2750, 500, 900, 1800]); return { v, from: 'ml', to: 'liter', a: v / 1000, work: ['1 litre = 1000 ml', `${v} ml = ${v} ÷ 1000`, `= ${b3n(v / 1000)} litres`] }; }
];
B3.unit = (r, i) => {
  const d = B3UNIT[i == null ? r.i(0, B3UNIT.length - 1) : i % B3UNIT.length](r), obj = r.p(['a bottle', 'a tank', 'a pail', 'a container']);
  return GEN_LQ('unit', Object.assign(d, { obj, ans: `${b3n(d.a)} ${d.to}` }), { fig: b3Solid(Object.assign({ c: 'tr', label: 'Container' }, b3Box(2, 1.4, 1.8))) });
};
B3.ivCari = (r, i) => {
  const k = ['kuboid', 'kubus', 'silinder', 'kon', 'piramid'][i == null ? r.i(0, 4) : i % 5];
  let d;
  if (k === 'kuboid') { let p, l, t; do { p = r.i(4, 20); l = r.i(3, 12); t = r.i(2, 15); } while (p === l); const V = p * l * t; d = { nm: 'cuboid', given: ` with a length of ${p} cm and a width of ${l} cm`, what: 'height of the cuboid', V, ans: `${t} cm`, work: [`${p} × ${l} × t = ${V}`, `${p * l}t = ${V}`, `t = ${V} ÷ ${p * l} = ${t} cm`], fig: b3Solid(Object.assign({ c: 'pa', label: 'Cuboid', lab: [[0, 1, `${p} cm`], [1, 2, `${l} cm`], [2, 6, 't']] }, (() => { const [a, b, c] = b3vis([p, l, t]).map(x => x * 2.4); return b3Box(a, b, c); })())) }; }
  else if (k === 'kubus') { const s = r.i(2, 15), V = s ** 3; d = { nm: 'cube', given: '', what: 'length of the side of the cube', V, ans: `${s} cm`, work: [`s³ = ${V}`, `s = ${rt(V, 3)}`, `= ${s} cm`], fig: B3F.kubus('s') }; }
  else if (k === 'silinder') { const j = r.p([3.5, 7, 7, 14]), t = r.i(2, 20), pi = B3P22, base = pi.m(j * j), V = base * t; d = { nm: 'cylinder', given: ` with a radius of ${b3n(j)} cm`, what: 'height of the cylinder', pi, V: b3n(V), ans: `${t} cm`, work: ['πj²t = ' + b3n(V), `${fr(22, 7)} × ${b3n(j)}² × t = ${b3n(V)}`, `${b3n(base)}t = ${b3n(V)}`, `t = ${b3n(V)} ÷ ${b3n(base)} = ${t} cm`], fig: b3Round([{ k: 'cyl', r: 1, h: 1.8, lr: `${b3n(j)} cm`, lh: 't' }], { label: 'Cylinder' }) }; }
  else if (k === 'kon') { const j = r.p([3.5, 7, 7, 14]), t = 3 * r.i(1, 8), pi = B3P22, base = pi.m(j * j), V = base * t / 3; d = { nm: 'cone', given: ` with a radius of ${b3n(j)} cm`, what: 'height of the cone', pi, V: b3n(V), ans: `${t} cm`, work: [(fr(1, 3) + 'πj²t = ') + b3n(V), `${fr(1, 3)} × ${fr(22, 7)} × ${b3n(j)}² × t = ${b3n(V)}`, `${b3n(base)}t = ${b3n(V)} × 3 = ${b3n(3 * V)}`, `t = ${b3n(3 * V)} ÷ ${b3n(base)} = ${t} cm`], fig: b3Round([{ k: 'cone', r: 1, h: 2, lr: `${b3n(j)} cm`, lh: 't' }], { label: 'Cone' }) }; }
  else { let s, H; do { s = r.i(3, 15); H = r.i(3, 20); } while ((s * s * H) % 3); const V = s * s * H / 3; d = { nm: 'right pyramid', given: ` with a square base of sides ${s} cm`, what: 'height of the pyramid', V, ans: `${H} cm`, work: [`${fr(1, 3)} × ${s} × ${s} × H = ${V}`, `${s * s}H = ${V} × 3 = ${3 * V}`, `H = ${3 * V} ÷ ${s * s} = ${H} cm`], fig: B3F.piramid(s, null, H, 'H') }; }
  const v = GEN_LQ('ivCari', Object.assign(d, { pt: d.pi ? b3PiTx(d.pi) : '' }));
  return Object.assign(v, { fig: d.fig });
};
B3.pindah = (r, i) => {
  const m = i == null ? r.i(0, 3) : i % 4;
  if (m === 0) { // kuboid → silinder (j = 7, πj² = 154)
    const h = r.i(2, 9), [p, l, k] = r.p([[11, 14, 1], [22, 7, 1], [11, 7, 2], [14, 11, 1], [22, 14, .5], [28, 11, .5]]), t = h * k, V = p * l * t;
    return GEN_LQ('pindahA', { p, l, t: b3n(t), ans: `${h} cm`, work: [`Volume of water = ${p} × ${l} × ${b3n(t)} = ${V} cm³`, ('Base area of cylinder = ' + fr(22, 7) + ' × 7² = 154 cm²'), `Height of water = ${V} ÷ 154 = ${h} cm`] }, { fig: b3Round([{ k: 'cyl', r: 1, h: 1.8, lr: '7 cm', lh: '?' }], { label: 'Cylindrical container' }) });
  }
  if (m === 1) { // silinder → kuboid
    const t = r.i(3, 12), V = 154 * t, [p, l] = r.p([[11, 7], [14, 11], [22, 7], [14, 22], [11, 28]]), h = V / (p * l);
    return GEN_LQ('pindahB', { t, p, l, ans: b3u(h, 'cm'), work: [`Volume of water = ${fr(22, 7)} × 7² × ${t} = ${V} cm³`, `Base area of cuboid = ${p} × ${l} = ${p * l} cm²`, `Depth = ${V} ÷ ${p * l} ${b3eq(h, 'cm')}`] }, { fig: b3Round([{ k: 'cyl', r: 1, h: 1.6, lr: '7 cm', lh: `${t} cm` }], { label: 'Cylindrical container' }) });
  }
  if (m === 2) { // kapasiti silinder dalam liter
    const j = r.p([7, 14, 21, 10.5]), t = r.p([20, 30, 40, 50, 60]), V = B3P22.m(j * j * t);
    return GEN_LQ('pindahC', { j, t, ans: b3u(V / 1000, 'liter'), work: [`Volume = ${fr(22, 7)} × ${b3n(j)}² × ${t} = ${b3n(V)} cm³`, '1 litre = 1000 cm³', `Capacity = ${b3n(V)} ÷ 1000 ${b3eq(V / 1000, 'litres')}`] }, { fig: B3F.silinder(j, t) });
  }
  const [p, l, t] = r.p([[2, 1.5, 1], [3, 2, 1.5], [2.5, 2, 1.2], [1.5, 1.2, 1], [4, 2.5, 1.5], [2, 2, 0.8]]), V = p * l * t;
  return GEN_LQ('pindahD', { p, l, t, ans: b3u(V * 1000, 'liter'), work: [`Volume = ${p} × ${l} × ${t} = ${b3n(V)} m³`, '1 m³ = 1000 litres', `Volume = ${b3n(V)} × 1000 = ${b3n(V * 1000)} litres`] }, { fig: b3Solid(Object.assign({ c: 'tr', label: 'Pond', lab: [[0, 1, `${p} m`], [1, 2, `${l} m`], [2, 6, `${t} m`]] }, (() => { const [a, b, c] = b3vis([p, l, t]).map(x => x * 2.4); return b3Box(a, b, c); })())) });
};
B3.ivTrap = r => {
  let a, b, h; do { a = r.i(6, 16); b = r.i(3, a - 2); h = r.i(3, 10); } while (((a + b) * h) % 2);
  const L = r.i(5, 20), A = (a + b) * h / 2, V = A * L;
  return GEN_LQ('ivTrap', { a, b, h, L, wrong: (a + b) * h * L, ans: `${V} cm³`, work: ['Volume = area of cross section × length', `Area of trapezium = ${fr(1, 2)} × (${a} + ${b}) × ${h} = ${A} cm²`, `Volume = ${A} × ${L} = ${V} cm³`] }, { fig: B3F.prismaTrap(a, b, h, L) });
};
B3.k64 = r => {
  const j1 = b3Jej(r), p1 = b3PiFor(j1), t1 = r.i(4, 20), cp = { j: j1, t: t1, pi: p1, v1: p1.m(j1 * j1 * t1), v2: p1.m(4 * j1 ** 3) / 3 }; cp.V = cp.v1 + cp.v2;
  const j2 = r.p([2, 3, 3.5, 4, 7]), p2 = b3PiFor(j2), t2 = r.i(6, 15), ai = { j: j2, t: t2, pi: p2, v1: p2.m(j2 * j2 * t2) / 3, v2: p2.m(2 * j2 ** 3) / 3 }; ai.V = ai.v1 + ai.v2;
  const [hp, hl, ht, hj] = r.p([[10, 10, 12, 3.5], [14, 14, 10, 3.5], [20, 15, 10, 7], [12, 10, 8, 3], [15, 15, 20, 5], [10, 8, 15, 2]]), p3 = b3PiFor(hj), hb = { p: hp, l: hl, t: ht, j: hj, pi: p3, v1: hp * hl * ht, v2: p3.m(hj * hj * ht) }; hb.V = hb.v1 - hb.v2;
  const [R, rr] = r.p([[6, 2], [9, 3], [10, 2], [8, 2], [12, 3], [6, 3], [12, 4], [10, 5]]), lb = { R, r: rr, n: (R / rr) ** 3 };
  let tk; do { const p = r.p([60, 80, 100, 120, 150]), l = r.p([40, 50, 60]), t = r.p([30, 40, 50, 60]), rate = r.p([4, 5, 6, 8, 10, 12]), V = p * l * t; tk = { p, l, t, rate, V, L: V / 1000, min: V / 1000 / rate }; } while (!Number.isInteger(tk.min));
  const v = vq('k64', { cp, ai, hb, lb, tk });
  let fig;
  if (v.q.includes('capsule')) { const [vr, vh] = b3vis([j1, t1]); fig = b3Round([{ k: 'hemiD', r: vr }, { k: 'cyl', r: vr, h: Math.max(.6, vh * 2), lh: `${t1} cm` }, { k: 'hemi', r: vr, lr: `${b3n(j1)} cm` }], { label: 'Capsule' }); }
  else if (v.q.includes('ice cream')) fig = b3Round([{ k: 'vcone', r: 1, h: 2.4, lh: `${t2} cm` }, { k: 'hemi', r: 1, lr: `${b3n(j2)} cm` }], { label: 'Ice cream' });
  else if (v.q.includes('hole')) fig = b3Fig('kuboid', { dims: [hp, hl, ht], c: 'pa' });
  else if (v.q.includes('melted')) fig = b3Round([{ k: 'sph', r: 1, lr: `${R} cm` }], { label: 'Metal sphere' });
  else fig = b3Fig('kuboid', { dims: [tk.p, tk.l, tk.t], c: 'tr' });
  return { q: v.q, ans: v.ans, work: v.work, fig };
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '6.1': {
    m: [() => B3.namaBentuk(b3RG), () => B3.kiraFEV(b3RG), () => B3.kiraFEV(b3RG), () => B3.ciri(b3RG), () => B3.ciriNama(b3RG), () => B3.keratan(b3RG), () => B3.bs(b3RG, B3BS1)],
    s: [() => B3.nGon(b3RG), () => B3.dariFEV(b3RG)], // rumus Euler dibuang: tiada dalam DSKP T2
    k: [() => B3.k61(b3RG)]
  },
  '6.2': {
    m: [() => B3.netNama(b3RG), () => B3.netNama(b3RG), () => B3.netKubus(b3RG), () => B3.netLain(b3RG), () => B3.lukis(b3RG)],
    s: [() => B3.netBertentang(b3RG), () => B3.netSil(b3RG), () => B3.netKuboid(b3RG)],
    k: [() => B3.k62(b3RG)]
  },
  '6.3': {
    m: ['kubus', 'kuboid', 'prisma', 'piramid', 'silinder', 'kon', 'sfera'].map(k => () => B3.lp(b3RG, k)),
    s: [() => B3.lpCari(b3RG), () => B3.lpCari(b3RG), () => B3.lpPyth(b3RG), () => B3.lpBuka(b3RG)],
    k: [() => B3.k63(b3RG)]
  },
  '6.4': {
    m: ['kubus', 'kuboid', 'prisma', 'prismaA', 'silinder', 'piramid', 'kon', 'sfera'].map(k => () => B3.iv(b3RG, k)).concat([() => B3.unit(b3RG)]),
    s: [() => B3.ivCari(b3RG), () => B3.ivCari(b3RG), () => B3.pindah(b3RG), () => B3.ivTrap(b3RG)],
    k: [() => B3.k64(b3RG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
// 6.1
WG.namaBentuk = i => B3.namaBentuk(b3RW, ['prisma3', 'piramid4', 'silinder', 'kon', 'prisma6', 'sfera', 'piramid3', 'kuboid'][i % 8]);
WG.kiraFEV = i => B3.kiraFEV(b3RW, i);
WG.ciri = i => B3.ciri(b3RW, i);
WG.ciriNama = i => B3.ciriNama(b3RW, ['kon', 'prisma3', 'piramid4', 'silinder'][i % 4]);
WG.keratan = () => B3.keratan(b3RW);
WG.bs1 = i => B3.bs(b3RW, B3BS1, [1, 4][i % 2] + wri(0, 1) * 2);
WG.nGon = i => B3.nGon(b3RW, i);
WG.dariFEV = i => B3.dariFEV(b3RW, i);
WG.euler = i => B3.euler(b3RW, i);
WG.k61 = () => B3.k61(b3RW);
// 6.2
WG.netNama = i => B3.netNama(b3RW, i);
WG.netKubus = i => B3.netKubus(b3RW, i);
WG.netLain = i => B3.netLain(b3RW, i);
WG.lukis = i => B3.lukis(b3RW, i);
WG.netBertentang = () => B3.netBertentang(b3RW);
WG.netSil = i => B3.netSil(b3RW, i);
WG.netKuboid = () => B3.netKuboid(b3RW);
WG.k62 = () => B3.k62(b3RW);
// 6.3
['kubus', 'kuboid', 'prisma', 'piramid', 'silinder', 'kon', 'sfera'].forEach(k => { WG['lp_' + k] = i => B3.lp(b3RW, k, i); });
WG.lpCari = i => B3.lpCari(b3RW, i);
WG.lpPyth = i => B3.lpPyth(b3RW, i);
WG.lpBuka = i => B3.lpBuka(b3RW, i);
WG.k63 = () => B3.k63(b3RW);
// 6.4
['kubus', 'kuboid', 'prisma', 'prismaA', 'silinder', 'piramid', 'kon', 'sfera'].forEach(k => { WG['iv_' + k] = i => B3.iv(b3RW, k, i); });
WG.unit = i => B3.unit(b3RW, i);
WG.ivCari = i => B3.ivCari(b3RW, i);
WG.pindah = i => B3.pindah(b3RW, i);
WG.ivTrap = () => B3.ivTrap(b3RW);
WG.k64 = () => B3.k64(b3RW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '6.1': [['m', 'namaBentuk', 4], ['m', 'kiraFEV', 5], ['m', 'ciri', 3], ['m', 'ciriNama', 2], ['m', 'keratan', 2], ['m', 'bs1', 2], ['s', 'nGon', 4], ['s', 'dariFEV', 5], ['k', 'k61', 3]],
  '6.2': [['m', 'netNama', 7], ['m', 'netKubus', 4], ['m', 'netLain', 3], ['m', 'lukis', 4], ['s', 'netBertentang', 3], ['s', 'netSil', 3], ['s', 'netKuboid', 3], ['k', 'k62', 3]],
  '6.3': [['m', 'lp_kubus', 2], ['m', 'lp_kuboid', 3], ['m', 'lp_prisma', 2], ['m', 'lp_piramid', 2], ['m', 'lp_silinder', 3], ['m', 'lp_kon', 3], ['m', 'lp_sfera', 3], ['s', 'lpCari', 5], ['s', 'lpPyth', 2], ['s', 'lpBuka', 2], ['k', 'k63', 3]],
  '6.4': [['m', 'iv_kuboid', 2], ['m', 'iv_kubus', 1], ['m', 'iv_prisma', 2], ['m', 'iv_prismaA', 1], ['m', 'iv_silinder', 3], ['m', 'iv_piramid', 2], ['m', 'iv_kon', 2], ['m', 'iv_sfera', 2], ['m', 'unit', 3], ['s', 'ivCari', 4], ['s', 'pindah', 3], ['s', 'ivTrap', 2], ['k', 'k64', 3]]
};

// bersihkan baris jalan kerja kosong (cth. jumlah pertengahan yang tidak tepat)
const b3Clean = f => (...a) => { const q = f(...a); q.work = (q.work || []).filter(Boolean); return q; };
Object.keys(GEN).forEach(sub => ['m', 's', 'k'].forEach(l => { GEN[sub][l] = GEN[sub][l].map(b3Clean); }));
Object.keys(WG).forEach(k => { WG[k] = b3Clean(WG[k]); });

/* =================== GAMES: soalan pilih jawapan =================== */
function b3OptsN(ans, cands, unit) {
  const f = v => b3n(v) + (unit ? ' ' + unit : ''), A = f(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (!(c > 0) || !isFinite(c)) continue; const s = f(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  const st = Number.isInteger(ans) ? Math.max(1, Math.round(ans * .1)) : Math.max(.5, Math.round(ans * 10) / 100);
  for (let k = 1; w.length < 3 && k < 80; k++) { const v = ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * st; if (v <= 0) continue; const s = f(v); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
function b3OptsT(ans, cands) {
  const w = shuffle(cands.filter(c => c !== ans)).filter((c, i, a) => a.indexOf(c) === i).slice(0, 3), opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const b3Mcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const B3NAMES = B3ALLK.map(k => vcap(B3S[k].nm));
const CQGEN = {
  sifat: [
    () => { const k = pick(B3ALLK); return b3Mcq('Name this 3D shape.', b3Fig(k), b3OptsT(vcap(B3S[k].nm), [vcap(B3CONF[k])].concat(shuffle(B3NAMES)))); },
    () => {
      if (Math.random() < .3) { const k = pick(['silinder', 'kon', 'sfera']), s = B3S[k], [a, v] = pick([['flat surfaces', s.rata], ['curved surfaces', s.lengkung], ['bucu', s.bucu]]); return b3Mcq(`How many <b>${b3W(a)}</b> does ${aan(s.nm)} have?`, b3Fig(k), b3OptsT(String(v), ['0', '1', '2', '3'])); }
      const k = pick(B3POLYK), s = B3S[k], what = pick(['muka', 'tepi', 'bucu']), ans = { muka: s.F, tepi: s.E, bucu: s.V }[what];
      return b3Mcq(`How many <b>${b3W(what)}</b> does this ${s.nm} have?`, b3Fig(k), b3OptsN(ans, [s.F, s.E, s.V, ans - 1, ans + 1, ans + 2], ''));
    },
    () => {
      const pr = Math.random() < .5, n = pick([5, 6, 7, 8, 9, 10]), [F, E, V] = pr ? [n + 2, 3 * n, 2 * n] : [n + 1, 2 * n, n + 1], what = pick(['muka', 'tepi', 'bucu']), ans = { muka: F, tepi: E, bucu: V }[what];
      if (Math.random() < .35) { const nm = vcap(pr ? `${B3POLY[n]} prism` : `${B3POLY[n]}-based pyramid`), alt = [pr ? `${vcap(B3POLY[n])}-based pyramid` : `${vcap(B3POLY[n])} prism`, vcap(pr ? `${B3POLY[n + 1] || B3POLY[n - 1]} prism` : `${B3POLY[n + 1] || B3POLY[n - 1]}-based pyramid`), vcap(pr ? `${B3POLY[n - 1]}-based pyramid` : `${B3POLY[n - 1]} prism`)]; return b3Mcq(`A solid has ${F} faces, ${E} edges and ${V} vertices. Name the solid.`, b3Fig(pr ? 'prisma6' : 'piramid5'), b3OptsT(nm, alt)); }
      return b3Mcq(`How many <b>${b3W(what)}</b> does ${pr ? `${aan(B3POLY[n])} prism` : `${aan(B3POLY[n])}-based pyramid`} have?`, b3Fig(pr ? (n === 5 ? 'prisma5' : 'prisma6') : 'piramid5'), b3OptsN(ans, [F, E, V, ans + 1, ans - 1, pr ? 2 * n + 2 : 2 * n + 1], ''));
    }
  ],
  bentangan: [
    () => { const k = pick(B3NETK); return b3Mcq('What solid does this net form?', b3NetFig(b3RG, k), b3OptsT(vcap(B3S[k].nm), [vcap(B3NETCL[k])].concat(shuffle(B3NETK.map(x => vcap(B3S[x].nm)))))); },
    () => {
      if (Math.random() < .3) { const ok = Math.random() < .5, c = b3CubeNet(b3RG, ok), o = ['Yes, it can form a cube', 'No, some faces overlap', 'Yes, it can form a cuboid', 'No, one face is missing']; return { type: 'mcq', q: 'Can this net be folded into a cube?', fig: b3CellFig(c), opts: o, c: ok ? 0 : 1 }; }
      const cells = b3CubeNet(b3RG, true), face = b3Fold(cells), labs = shuffle(['A', 'B', 'C', 'D', 'E', 'F']), xi = ri(0, 5), oi = face.findIndex(f => f === (face[xi] ^ 1));
      return b3Mcq(`Which face is opposite the face <b>${labs[xi]}</b>?`, b3CellFig(cells, labs, { hi: xi }), b3OptsT(labs[oi], labs.filter((_, j) => j !== xi)));
    },
    () => {
      if (Math.random() < .5) { const j = pick([3.5, 7, 14, 10.5]), L = 44 * j / 7; return b3Mcq(`A cylinder has a radius of ${b3n(j)} cm. What is the length of the rectangle in its net? (π = ${fr(22, 7)})`, b3CylNet([[.5, true], [.5, false]], { tw: '?' }), b3OptsN(L, [22 * j / 7, 22 * j * j / 7, 2 * j, L * 2, j * 3.14], 'cm')); }
      const [j, s] = pick([[3, 5], [4, 5], [3, 6], [2, 6], [3, 9], [4, 6], [5, 9], [2, 8], [5, 12]]), th = 360 * j / s;
      return b3Mcq(`A cone has a radius of ${j} cm and a slant height of ${s} cm. What is the angle of the sector in its net?`, b3ConeNet(th, { ts: 'θ', tl: `${s} cm` }), b3OptsN(th, [180 * j / s, 360 - th, th + 30, 360 * s / j], '°'));
    }
  ],
  luas: [
    () => {
      if (Math.random() < .5) { const s = ri(2, 12), A = 6 * s * s; return b3Mcq(`A cube has sides of ${s} cm. What is its surface area?`, B3F.kubus(s), b3OptsN(A, [4 * s * s, s ** 3, s * s, 12 * s], 'cm²')); }
      let p, l, t; do { p = ri(3, 12); l = ri(2, 9); t = ri(2, 8); } while (p === l || l === t || p === t);
      const A = 2 * (p * l + p * t + l * t); return b3Mcq('What is the surface area of this cuboid?', B3F.kuboid(p, l, t), b3OptsN(A, [A / 2, p * l * t, A - 2 * p * l, 2 * (p + l + t)], 'cm²'));
    },
    () => {
      const k = pick(['silinder', 'sfera', 'kon']), j = pick([3.5, 7, 14]), pi = B3P22;
      if (k === 'silinder') { const t = ri(3, 15), A = pi.m(2 * j * j + 2 * j * t); return b3Mcq(`Closed cylinder: r = ${b3n(j)} cm, h = ${t} cm. Surface area? (π = ${fr(22, 7)})`, B3F.silinder(j, t), b3OptsN(A, [pi.m(j * j + 2 * j * t), pi.m(2 * j * t), pi.m(j * j * t), pi.m(2 * j * j + j * t)], 'cm²')); }
      if (k === 'sfera') { const A = pi.m(4 * j * j); return b3Mcq(`A sphere has a radius of ${b3n(j)} cm. Surface area? (π = ${fr(22, 7)})`, B3F.sfera(j), b3OptsN(A, [pi.m(j * j), pi.m(2 * j * j), pi.m(4 * j ** 3) / 3, pi.m(3 * j * j)], 'cm²')); }
      const s = Math.ceil(j) + ri(3, 10), A = pi.m(j * j + j * s); return b3Mcq(`Cone: r = ${b3n(j)} cm, slant height ${s} cm. Surface area? (π = ${fr(22, 7)})`, B3F.kon(j, s), b3OptsN(A, [pi.m(j * s), pi.m(j * j), pi.m(2 * j * s + j * j), pi.m(j * j + 2 * j * s)], 'cm²'));
    },
    () => {
      const m = ri(0, 2);
      if (m === 0) { const [hb, H, hs] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [4, 3, 5], [8, 6, 10]]), s = 2 * hb, A = s * s + 2 * s * hs; return b3Mcq(`A square-based pyramid with sides of ${s} cm and a vertical height of ${H} cm. Surface area?`, B3F.piramid(s, null, H), b3OptsN(A, [s * s + 2 * s * H, s * s + 4 * s * hs, 2 * s * hs, s * s * H / 3], 'cm²')); }
      if (m === 1) { const s = ri(2, 12), A = 6 * s * s; return b3Mcq(`The surface area of a cube is ${A} cm². What is the length of its side?`, B3F.kubus('s'), b3OptsN(s, [A / 6, A / 4, Math.sqrt(A / 4), s + 1, s * 2], 'cm')); }
      const j = pick([3.5, 7, 14]), A = 88 * j * j / 7; return b3Mcq(`The surface area of a sphere is ${b3n(A)} cm². What is its radius? (π = ${fr(22, 7)})`, B3F.sfera('j'), b3OptsN(j, [2 * j, j * j, j / 2, j + 7], 'cm'));
    }
  ],
  isipadu: [
    () => {
      const m = ri(0, 2);
      if (m === 0) { let p, l, t; do { p = ri(3, 12); l = ri(2, 9); t = ri(2, 10); } while (p === l || l === t); const V = p * l * t; return b3Mcq('What is the volume of this cuboid?', B3F.kuboid(p, l, t), b3OptsN(V, [2 * (p * l + p * t + l * t), p * l, p + l + t, V / 2], 'cm³')); }
      if (m === 1) { const s = ri(2, 10), V = s ** 3; return b3Mcq(`Volume of a cube with sides of ${s} cm?`, B3F.kubus(s), b3OptsN(V, [6 * s * s, s * s, 3 * s, 4 * s * s], 'cm³')); }
      const d = pick(B3UNIT)(b3RG); return b3Mcq(`${d.v} ${d.from} = ? ${d.to}`, b3Solid(Object.assign({ c: 'tr', label: 'Container' }, b3Box(2, 1.4, 1.8))), b3OptsN(d.a, [d.a * 10, d.a / 10, d.a * 100, d.a / 100], d.to));
    },
    () => {
      const k = pick(['silinder', 'kon', 'piramid']);
      if (k === 'silinder') { const j = pick([3.5, 7, 14]), t = ri(2, 12), V = B3P22.m(j * j * t); return b3Mcq(`Cylinder: r = ${b3n(j)} cm, h = ${t} cm. Volume? (π = ${fr(22, 7)})`, B3F.silinder(j, t), b3OptsN(V, [B3P22.m(2 * j * t), B3P22.m(4 * j * j * t), V / 3, B3P22.m(j * t)], 'cm³')); }
      if (k === 'kon') { const j = pick([3.5, 7, 14]), t = 3 * ri(1, 6), V = B3P22.m(j * j * t) / 3; return b3Mcq(`Cone: r = ${b3n(j)} cm, h = ${t} cm. Volume? (π = ${fr(22, 7)})`, B3F.kon(j, null, t), b3OptsN(V, [V * 3, V / 2 * 3 / 2, B3P22.m(j * t), V * 2], 'cm³')); }
      let s, H; do { s = ri(3, 12); H = ri(3, 15); } while ((s * s * H) % 3); const V = s * s * H / 3;
      return b3Mcq(`A square-based pyramid with sides of ${s} cm and a height of ${H} cm. Volume?`, B3F.piramid(s, null, H), b3OptsN(V, [3 * V, s * s * H / 2, s * H, 2 * V], 'cm³'));
    },
    () => {
      const m = ri(0, 2);
      if (m === 0) { const j = pick([3, 6, 9, 21, 7]), pi = b3PiFor(j), V = pi.m(4 * j ** 3) / 3; return b3Mcq(`A sphere has a radius of ${j} cm. Volume?${b3PiTx(pi).replace('Use ', '')}`, B3F.sfera(j), b3OptsN(V, [pi.m(4 * j * j), pi.m(j ** 3), V * 3 / 4 * 2, pi.m(4 * j * j) / 3], 'cm³')); }
      if (m === 1) { const j = pick([3.5, 7, 14]), t = ri(2, 15), V = B3P22.m(j * j * t); return b3Mcq(`The volume of a cylinder with a radius of ${b3n(j)} cm is ${b3n(V)} cm³. Height of the cylinder? (π = ${fr(22, 7)})`, b3Round([{ k: 'cyl', r: 1, h: 1.8, lr: `${b3n(j)} cm`, lh: 't' }], { label: 'Cylinder' }), b3OptsN(t, [t * 2, t + 3, V / (B3P22.m(2 * j)), t * 3], 'cm')); }
      const [R, rr] = pick([[6, 2], [9, 3], [8, 2], [6, 3], [10, 5]]), n = (R / rr) ** 3;
      return b3Mcq(`A sphere with a radius of ${R} cm is melted into small spheres with a radius of ${rr} cm. How many small spheres?`, b3Round([{ k: 'sph', r: 1, lr: `${R} cm` }], { label: 'Sphere' }), b3OptsN(n, [R / rr, (R / rr) ** 2, 3 * R / rr, n / 2], 'biji'));
    }
  ]
};
const CQT = { sifat: 'Faces, edges & vertices', bentangan: 'Net', luas: 'Surface area', isipadu: 'Volume' };
function b3CqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.sifat;
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['sifat', 'sifat', 'bentangan', 'luas', 'isipadu'] : Object.keys(CQT);
  return b3CqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return b3CqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
