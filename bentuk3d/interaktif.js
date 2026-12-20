'use strict';
/* =================== Bab 6 Bentuk Geometri Tiga Dimensi · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Teks slaid tidak diubah. Rajah dilukis semula dengan
   pelukis 3D ringkas (unjuran ortografik, port daripada alat/nota/pepejal.py) supaya keadaan awal sama dengan rajah
   asal, kemudian boleh diputar (seret), dilipat/dibuka, diserlah dan diubah dengan gelangsar. Label rajah diambil
   daripada rajah asal (BM/EN ikut fail slaid). Warna dilukis dalam palet gelap dan ditukar dengan ctx.th(). */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, el } = window.TMLV;
  const NAV = '#0E1626', MU3 = '#B6C2D3', SURF = '#131C2E', BD = '#22304A', TEAL = '#2DD4BF';
  const TR = C.tr, PA = C.pa, PU = C.pu, AM = C.am, PK = C.pk, GR = C.gr, TX = C.tx;
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const r1 = v => String(Math.round(v * 10) / 10);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const cen = P => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const P0 = deg(Math.asin(0.32)), PS = deg(Math.asin(0.3)); // condongan rajah asal: silinder/kon (ry = 0.32r), sfera (ry = 0.3r)

  /* ---------- primitif SVG (sama seperti pepejal.py) ---------- */
  const T = (x, y, t, col = TX, size = 20, anc = 'middle', halo = true) => `<text x="${r1(x)}" y="${r1(y)}" fill="${col}" font-family="Inter, sans-serif" font-size="${size}" font-weight="700" text-anchor="${anc}" dominant-baseline="middle"${halo ? ` paint-order="stroke" stroke="${NAV}" stroke-width="6" stroke-linejoin="round"` : ''}>${t}</text>`;
  const LINE = (p, q, col = TX, sw = 4, dash) => `<line x1="${r1(p[0])}" y1="${r1(p[1])}" x2="${r1(q[0])}" y2="${r1(q[1])}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const POLY = (P, fill, stroke = 'none', sw = 0, dash, extra = '') => `<polygon points="${P.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}${extra}/>`;
  const PATH = (d, fill = 'none', stroke = TX, sw = 4, dash, extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}${extra}/>`;
  const DOT = (p, col = TX, r = 6.5) => `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r}" fill="${col}" stroke="${NAV}" stroke-width="2.5"/>`;
  const RECT = (x, y, w, h, fill = SURF, stroke = BD, rx = 18, sw = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const rect = (x, y, w, h, col, op = '33', sw = 3, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${col}${op}" stroke="${col}" stroke-width="${sw}"${extra}/>`;
  const CIRC = (c, r, fill = 'none', stroke = TX, sw = 4, dash, extra = '') => `<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}${extra}/>`;
  const ELL = (c, rx, ry, fill = 'none', stroke = TX, sw = 4, dash) => `<ellipse cx="${r1(c[0])}" cy="${r1(c[1])}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const arcPts = (c, rx, ry, a0, a1, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = rad(a0 + (a1 - a0) * i / n); return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)]; });
  const ARC = (c, rx, ry, a0, a1, col = TX, sw = 4, dash) => `<path d="M${arcPts(c, rx, ry, a0, a1).map(p => r1(p[0]) + ' ' + r1(p[1])).join(' L')}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const DIMLINE = (p, q, lab, col = MU3, off = 22, size = 18, side = 1) => {
    const dx = q[0] - p[0], dy = q[1] - p[1], Ln = Math.hypot(dx, dy) || 1, nx = -dy / Ln * off * side, ny = dx / Ln * off * side;
    const a = [p[0] + nx, p[1] + ny], b = [q[0] + nx, q[1] + ny], m = [(a[0] + b[0]) / 2 + nx * 0.9, (a[1] + b[1]) / 2 + ny * 0.9];
    return LINE(a, b, col, 2, '5 5') + T(m[0], m[1], lab, col, size);
  };
  const rightAngle = (M, u, v, col = TX, k = 14) => { const a = [M[0] + u[0] * k, M[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [M[0] + v[0] * k, M[1] + v[1] * k]; return `<path d="M${r1(a[0])} ${r1(a[1])} L${r1(b[0])} ${r1(b[1])} L${r1(c[0])} ${r1(c[1])}" fill="none" stroke="${col}" stroke-width="2.5"/>`; };
  const arrow = (a, b, col = MU3, w = 3) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), Lh = 13, p1 = [b[0] - Lh * Math.cos(g - .45), b[1] - Lh * Math.sin(g - .45)], p2 = [b[0] - Lh * Math.cos(g + .45), b[1] - Lh * Math.sin(g + .45)]; return LINE(a, b, col, w) + PATH(`M${r1(p1[0])} ${r1(p1[1])} L${r1(b[0])} ${r1(b[1])} L${r1(p2[0])} ${r1(p2[1])}`, 'none', col, w); };
  const sector = (c, R, a0, a1, col, op = '33', sw = 3, extra = '') => { const x0 = c[0] + R * Math.cos(rad(a0)), y0 = c[1] + R * Math.sin(rad(a0)), x1 = c[0] + R * Math.cos(rad(a1)), y1 = c[1] + R * Math.sin(rad(a1)), lg = ((a1 - a0) % 360 + 360) % 360 > 180 ? 1 : 0; return `<path d="M${r1(c[0])} ${r1(c[1])} L${r1(x0)} ${r1(y0)} A${r1(R)} ${r1(R)} 0 ${lg} 1 ${r1(x1)} ${r1(y1)} Z" fill="${col}${op}" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`; };
  const tri = (a, b, c, col, op = '33', sw = 3) => POLY([a, b, c], col + op, col, sw);

  /* ---------- pelukis 3D (unjuran ortografik; port pepejal.py: Cam + Solid) ---------- */
  const rot3 = (yaw, pitch) => { const cy = Math.cos(rad(yaw)), sy = Math.sin(rad(yaw)), cp = Math.cos(rad(pitch)), sp = Math.sin(rad(pitch)); return p => { const x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy; return [x1, p[1] * cp - z1 * sp, p[1] * sp + z1 * cp]; }; };
  const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const cross = (u, w) => [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], dot3 = (u, w) => u[0] * w[0] + u[1] * w[1] + u[2] * w[2];
  const mean3 = V => [0, 1, 2].map(i => V.reduce((s, p) => s + p[i], 0) / V.length);
  function hull(P) {
    const p = P.map(q => [q[0], q[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (p.length < 3) return p;
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }
  /* rantai segmen [i,j] kepada laluan (supaya corak sengkang tidak bermula semula setiap segmen) */
  function chain(segs, P) {
    const adj = new Map(); segs.forEach(([a, b], i) => { [a, b].forEach(v => { if (!adj.has(v)) adj.set(v, []); adj.get(v).push(i); }); });
    const used = new Array(segs.length).fill(false); let d = '';
    const ends = [...adj.keys()].sort((x, y) => adj.get(x).length - adj.get(y).length);
    for (const s0 of ends) for (const si of adj.get(s0)) {
      if (used[si]) continue; let cur = s0, e = si; d += `M${r1(P[cur][0])} ${r1(P[cur][1])}`;
      while (e != null) { used[e] = true; const [a, b] = segs[e]; cur = a === cur ? b : a; d += ` L${r1(P[cur][0])} ${r1(P[cur][1])}`; const nx = adj.get(cur).find(j => !used[j]); e = nx === undefined ? null : nx; }
    }
    return d;
  }
  class Body {
    /* V bucu 3D, F muka. o: {box:[L,T,R,B], yaw, pitch} (padan kotak seperti pepejal.py) atau {scale, at, pivot, yaw, pitch}; smooth: Set muka melengkung */
    constructor(V, F, o = {}) {
      this.F = F; this.smooth = o.smooth || null; this.yaw0 = o.yaw ?? -32; this.pitch0 = o.pitch ?? 22;
      this.E = new Map(); F.forEach((f, fi) => f.forEach((v, k) => { const w = f[(k + 1) % f.length], key = v < w ? v + ',' + w : w + ',' + v; if (!this.E.has(key)) this.E.set(key, []); this.E.get(key).push(fi); }));
      this.setV(V);
      if (o.box) {
        const f = rot3(this.yaw0, this.pitch0), R = V.map(f), xs = R.map(p => p[0]), ys = R.map(p => p[1]);
        const [L0, T0, R0, B0] = o.box, s = Math.min((R0 - L0) / (Math.max(...xs) - Math.min(...xs)), (B0 - T0) / (Math.max(...ys) - Math.min(...ys)));
        const mx = (Math.max(...xs) + Math.min(...xs)) / 2, my = (Math.max(...ys) + Math.min(...ys)) / 2, at = [(L0 + R0) / 2, (T0 + B0) / 2];
        this.s = s; this.pivot = o.pivot || this.cen; const rc = f(this.pivot); this.ps = [at[0] + s * (rc[0] - mx), at[1] - s * (rc[1] - my)];
      } else { this.s = o.scale || 1; this.pivot = o.pivot || this.cen; this.ps = o.at || [250, 235]; }
      this.view(this.yaw0, this.pitch0);
    }
    setV(V) {
      this.V = V; this.cen = mean3(V);
      this.N = this.F.map(f => { const a = V[f[0]], b = V[f[1]], c = V[f[2]]; let n = cross(sub3(b, a), sub3(c, a)); const fc = mean3(f.map(k => V[k])); if (dot3(n, sub3(fc, this.cen)) < 0) n = mul3(n, -1); return n; });
      return this;
    }
    view(yaw, pitch) {
      this.yaw = yaw; this.pitch = pitch; const f = this.f = rot3(yaw, pitch); this.rc = f(this.pivot);
      this.R = this.V.map(f); this.P = this.R.map(p => [this.ps[0] + this.s * (p[0] - this.rc[0]), this.ps[1] - this.s * (p[1] - this.rc[1])]);
      this.vis = this.N.map(n => f(n)[2] > 1e-9); this.ctr = cen(this.P); return this;
    }
    pt(p) { const q = this.f(p); return [this.ps[0] + this.s * (q[0] - this.rc[0]), this.ps[1] - this.s * (q[1] - this.rc[1])]; }
    dir(p, v, k) { const a = this.pt(p), b = this.pt(add3(p, v)), dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy) || 1; return [dx / Ln * k, dy / Ln * k]; }
    draw(o = {}) {
      const fill = o.fill || TR, edge = o.edge || AM, sw = o.sw ?? 4.5, op = o.op || '26', hidden = o.hidden !== false, hl = o.hl || [], hlcol = o.hlcol || PA;
      let s = '';
      if (this.smooth) {
        s += POLY(hull(this.P), o.hullFill || fill + op);
        this.F.forEach((f, i) => { if (!this.smooth.has(i) && this.vis[i] && o.cap) { const cf = o.cap(i); if (cf) s += POLY(f.map(k => this.P[k]), cf); } });
      } else this.F.forEach((f, i) => { if (this.vis[i]) { const h = hl.includes(i); s += POLY(f.map(k => this.P[k]), o.faceFill ? o.faceFill(i) : h ? hlcol + '55' : fill + op); } });
      const vis = [], hid = [];
      for (const [key, fs] of this.E) {
        const e = key.split(',').map(Number);
        if (this.smooth && fs.length === 2 && this.smooth.has(fs[0]) && this.smooth.has(fs[1])) { if (this.vis[fs[0]] !== this.vis[fs[1]]) vis.push(e); continue; }
        if (fs.some(k => this.vis[k])) vis.push(e); else if (hidden) hid.push(e);
      }
      if (this.smooth) { if (hid.length) s += PATH(chain(hid, this.P), 'none', edge, 2.5, '7 7'); if (vis.length) s += PATH(chain(vis, this.P), 'none', edge, sw); }
      else { hid.forEach(e => { s += LINE(this.P[e[0]], this.P[e[1]], edge, 2.5, '7 7'); }); vis.forEach(e => { s += LINE(this.P[e[0]], this.P[e[1]], edge, sw); }); }
      return s;
    }
    lab(i, j, t, col = TX, size = 19, off = 24) {
      const a = this.P[i], b = this.P[j], m = mid(a, b), dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy) || 1; let nx = -dy / Ln, ny = dx / Ln;
      if (nx * (m[0] - this.ctr[0]) + ny * (m[1] - this.ctr[1]) < 0) { nx = -nx; ny = -ny; }
      return T(m[0] + nx * off, m[1] + ny * off, t, col, size);
    }
  }
  const range = n => Array.from({ length: n }, (_, i) => i);
  const prism = (base, h) => { const n = base.length; return [[...base.map(([x, z]) => [x, 0, z]), ...base.map(([x, z]) => [x, h, z])], [range(n), range(n).map(i => n + i), ...range(n).map(i => [i, (i + 1) % n, n + (i + 1) % n, n + i])]]; };
  const prismX = (sec, Ln) => { const n = sec.length; return [[...sec.map(([y, z]) => [0, y, z]), ...sec.map(([y, z]) => [Ln, y, z])], [range(n), range(n).map(i => n + i), ...range(n).map(i => [i, (i + 1) % n, n + (i + 1) % n, n + i])]]; };
  const pyramid = (base, h) => { const n = base.length, ax = base.reduce((s, p) => s + p[0], 0) / n, az = base.reduce((s, p) => s + p[1], 0) / n; return [[...base.map(([x, z]) => [x, 0, z]), [ax, h, az]], [range(n), ...range(n).map(i => [i, (i + 1) % n, n])]]; };
  const cuboid = (p, l, t) => prism([[0, 0], [p, 0], [p, l], [0, l]], t);
  const SQ = n => [[0, 0], [n, 0], [n, n], [0, n]];
  /* silinder & kon licin (jaring 96 segmen), disusun supaya keadaan awal = lukisan 2D asal (ry = 0.32r) */
  const NS = 96;
  function silinder(c, r, h, o = {}) {
    const H = h / Math.cos(rad(P0)), V = [], F = [range(NS), range(NS).map(i => NS + i)], sm = new Set();
    for (let i = 0; i < NS; i++) V.push([r * Math.cos(2 * Math.PI * i / NS), 0, r * Math.sin(2 * Math.PI * i / NS)]);
    for (let i = 0; i < NS; i++) V.push([V[i][0], H, V[i][2]]);
    for (let i = 0; i < NS; i++) { sm.add(F.length); F.push([i, (i + 1) % NS, NS + (i + 1) % NS, NS + i]); }
    const b = new Body(V, F, { smooth: sm, scale: 1, pivot: o.pivot || [0, H / 2, 0], at: o.at || [c[0], c[1] - h / 2], yaw: 0, pitch: P0 }); b.r = r; b.H = H; return b;
  }
  function kon(c, r, h, o = {}) {
    const H = h / Math.cos(rad(P0)), V = [], F = [range(NS)], sm = new Set();
    for (let i = 0; i < NS; i++) V.push([r * Math.cos(2 * Math.PI * i / NS), 0, r * Math.sin(2 * Math.PI * i / NS)]);
    V.push([0, H, 0]);
    for (let i = 0; i < NS; i++) { sm.add(F.length); F.push([i, (i + 1) % NS, NS]); }
    const b = new Body(V, F, { smooth: sm, scale: 1, pivot: o.pivot || [0, H / 2, 0], at: o.at || [c[0], c[1] - h / 2], yaw: 0, pitch: P0 }); b.r = r; b.H = H; b.apex = NS; return b;
  }
  const drawCyl = (b, o = {}) => b.draw({ fill: o.fill || TR, edge: o.edge || AM, sw: o.sw, op: '26', hullFill: o.hullFill, cap: i => i === 1 ? (o.top || (o.fill || TR) + '40') : (o.bot || (o.fill || TR) + '40') });
  const drawCone = (b, o = {}) => b.draw({ fill: o.fill || TR, edge: o.edge || AM, sw: o.sw, op: '2E', hullFill: o.hullFill, cap: () => o.base || (o.fill || TR) + '26' });
  /* sfera: bulatan + khatulistiwa (hadapan penuh, belakang sengkang) */
  function sfera(c, r, pitch, o = {}) {
    const f = rot3(0, pitch), pts = range(97).map(i => { const a = 2 * Math.PI * i / 96, q = f([r * Math.cos(a), 0, r * Math.sin(a)]); return [c[0] + q[0], c[1] - q[1], q[2]]; });
    let back = '', front = '';
    for (let i = 0; i < 96; i++) { const a = pts[i], b = pts[i + 1], seg = `M${r1(a[0])} ${r1(a[1])} L${r1(b[0])} ${r1(b[1])} `; if ((a[2] + b[2]) / 2 >= 0) front += seg; else back += seg; }
    return CIRC(c, r, o.fill || (TR + '26'), o.edge || AM, 4.5) + (back ? PATH(lineJoin(back), 'none', o.edge || AM, 2.5, '7 7') : '') + (front ? PATH(lineJoin(front), 'none', o.edge || AM, 3) : '');
  }
  /* gabung "M a L b M b L c" menjadi "M a L b L c" */
  function lineJoin(d) {
    const segs = d.trim().split(/\s*M/).filter(Boolean).map(s => s.split('L').map(t => t.trim()));
    let out = '', last = null;
    segs.forEach(([a, b]) => { if (a !== last) out += `M${a}`; out += ` L${b}`; last = b; });
    return out;
  }

  /* ---------- pembantu interaksi ---------- */
  const sched = fn => { let q = false; return () => { if (q) return; q = true; requestAnimationFrame(() => { q = false; fn(); }); }; };
  const desktop = () => window.matchMedia('(min-width: 901px)').matches;
  const lbls = root => [...root.querySelectorAll('text')].map(t => t.innerHTML);
  /* kosongkan svg asal kecuali kumpulan .rv; pulangkan <g> untuk lukisan dinamik */
  function prep(svg) {
    [...svg.childNodes].forEach(n => { if (!(n.classList && n.classList.contains('rv'))) n.remove(); });
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); svg.insertBefore(g, svg.firstChild); return g;
  }
  /* seret untuk putar (yaw kiri-kanan, pitch atas-bawah) + ketik elemen [data-k] */
  function putar(svg, render, o = {}) {
    const st = { dy: 0, dp: 0, moved: false }; let last = null, down = null, jarak = 0;
    const req = sched(render);
    svg.style.touchAction = o.noDrag ? 'manipulation' : 'none'; if (!o.noDrag) svg.style.cursor = 'grab'; svg.style.userSelect = 'none';
    svg.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
    svg.addEventListener('pointerdown', e => { last = [e.clientX, e.clientY]; down = e.target; jarak = 0; try { svg.setPointerCapture(e.pointerId); } catch (_) { } e.preventDefault(); });
    svg.addEventListener('pointermove', e => {
      if (!last) return; const dx = e.clientX - last[0], dy = e.clientY - last[1]; last = [e.clientX, e.clientY]; jarak += Math.abs(dx) + Math.abs(dy);
      if (o.noDrag || jarak < 4) return;
      if (!o.tiltOnly) st.dy += dx * 0.6; st.dp = clamp(st.dp + dy * 0.45, -70, 75); st.moved = true; req(); if (o.onDrag) o.onDrag();
    });
    const up = () => { if (last && jarak < 6 && o.tap && down && down.closest) { const k = down.closest('[data-k]'); if (k) o.tap(k.getAttribute('data-k')); } last = null; };
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', () => { last = null; });
    st.reset = () => { st.dy = 0; st.dp = 0; st.moved = false; req(); }; st.req = req;
    return st;
  }
  const P = (b, st, lo = -35, hi = 89) => b.view(b.yaw0 + st.dy, clamp(b.pitch0 + st.dp, lo, hi));
  const Pt = (b, st, lo = -35, hi = 89) => b.view(b.yaw0, clamp(b.pitch0 + st.dp, lo, hi)); // condong sahaja (bentuk putaran)
  /* butang terapung "seret untuk putar / set semula" di atas rajah (tiada tambahan tinggi) */
  function ovPutar(ctx, st) {
    const en = ctx.en, b = el(`<div class="lv lv-bar lv-ov"><button type="button" class="lv-btn">${en ? '✋ Drag to rotate' : '✋ Seret untuk putar'}</button></div>`);
    ctx.fig.appendChild(b); const btn = b.querySelector('button');
    btn.onclick = () => { st.reset(); btn.textContent = en ? '✋ Drag to rotate' : '✋ Seret untuk putar'; };
    return () => { btn.textContent = en ? '↺ Reset view' : '↺ Pandangan asal'; };
  }
  /* bar kawalan di bawah rajah; kecilkan rajah supaya slaid tidak melimpah */
  function bar(ctx, html, info = true) {
    const w = el(`<div class="lv">${html ? `<div class="lv-bar">${html}</div>` : ''}${info ? '<p class="lv-info"></p>' : ''}</div>`);
    w._ctx = ctx; ctx.fig.appendChild(w); requestAnimationFrame(() => muat(ctx)); return w;
  }
  function muat(ctx) {
    const svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg || !desktop()) return;
    const h = [...ctx.fig.children].filter(c => c !== svg && !c.classList.contains('lv-ov')).reduce((s, c) => s + c.getBoundingClientRect().height + 8, 0);
    svg.style.maxHeight = `calc(100dvh - ${Math.ceil(250 + h)}px)`;
  }
  const info = (w, h) => { const p = w.querySelector('.lv-info'); if (!p || p._h === h) return; p.innerHTML = h; p._h = h; if (w._ctx && w.isConnected) muat(w._ctx); };
  const pill = (txt, on, k) => `<button type="button" class="lv-btn${on ? ' on' : ''}" data-b="${k}">${txt}</button>`;
  /* animasi ringan: panggil f(t) 0..1 selama ms, berhenti jika svg tiada lagi */
  function anim(node, ms, f, done) {
    const t0 = performance.now(); let stop = false;
    const step = now => { if (stop || !node.isConnected) return; const t = Math.min(1, (now - t0) / ms); f(t); if (t < 1) requestAnimationFrame(step); else if (done) done(); };
    requestAnimationFrame(step); return () => { stop = true; };
  }
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  /* ---------- "Cuba dulu" (seperti TMLV.cuba, dengan toleransi setiap item) ---------- */
  function cuba(ctx, items, diFig, tgtEl) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${items.map((it, i) => `<label>${it.l}<input data-i="${i}" inputmode="decimal" autocomplete="off" aria-label="${it.l.replace(/<[^>]+>/g, '')}">${it.u || ''}</label>`).join('')}<button type="button" class="lv-btn">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    const tgt = tgtEl || [...ctx.txt.children].find(c => c.classList.contains('rv') || c.querySelector('.rv'));
    if (diFig) { ctx.fig.appendChild(box); const sv = ctx.fig.querySelector('svg.sl-svg'); if (sv && desktop()) sv.style.maxHeight = '40vh'; }
    else if (tgt) ctx.txt.insertBefore(box, tgt); else ctx.txt.appendChild(box);
    const inp = [...box.querySelectorAll('input')], fb = box.querySelector('.lv-fb'), btn = box.querySelector('button');
    let cubaan = 0;
    const semak = () => {
      let ok = 0;
      inp.forEach((x, i) => { const v = parseFloat(String(x.value).replace(',', '.').replace(/[^\d.\-]/g, '')); const b = Math.abs(v - items[i].a) <= (items[i].tol ?? 0.05); x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++; });
      cubaan++;
      if (ok === inp.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); if (items.onOk) items.onOk(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = (inp.length > 1 ? `${ok}/${inp.length} ${en ? 'correct. ' : 'betul. '}` : '') + (en ? 'Try again.' : 'Cuba lagi.');
        if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => { ctx.revealAll(); if (items.onOk) items.onOk(); }; box.appendChild(s); }
      }
    };
    btn.onclick = semak; inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
    return box;
  }
  const cm2 = ' cm²', cm3 = ' cm³';

  /* label kubus/kuboid (cub_lab) */
  function cubLab(S, tp, tl, tt, col = TX, size = 17) {
    let v = 0; for (let i = 1; i < 4; i++) if (S.P[i][1] > S.P[v][1]) v = i;
    let o = ''; const nb = [(v + 1) % 4, (v + 3) % 4];
    nb.forEach(n => { const s2 = [v, n].sort().join(); o += S.lab(v, n, (s2 === '0,1' || s2 === '2,3') ? tp : tl, col, size); });
    const far = S.P[nb[1]][0] > S.P[nb[0]][0] ? nb[1] : nb[0];
    return o + S.lab(far, far + 4, tt, col, size, 30);
  }
  function frontEdge(S, idx) { let best = null; for (let k = 0; k < idx.length; k++) { const a = idx[k], b = idx[(k + 1) % idx.length], m = mid(S.P[a], S.P[b]); if (!best || m[1] > best[0][1]) best = [m, a, b]; } return best; }

  /* ===================================================================== 6.1 */
  /* ---------- 6.1/1 2D vs 3D: putar kuboid + gelangsar kedalaman ---------- */
  L['6.1/1'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const [V0, F] = cuboid(1.5, 1.1, 1.2), cb = new Body(V0, F, { box: [300, 160, 430, 290] });
    let k = 1;
    const w = bar(ctx, `<label>${en ? 'Depth' : 'Kedalaman'} <input type="range" min="0" max="100" value="100"></label><button type="button" class="lv-btn" data-p>▶ 2D → 3D</button><button type="button" class="lv-btn" data-r>↺</button>`);
    const rg = w.querySelector('input');
    const draw = () => {
      cb.setV(cuboid(1.5, Math.max(0.002, 1.1 * k), 1.2)[0]); P(cb, st);
      let h = RECT(14, 14, 230, 442) + RECT(256, 14, 230, 442) + T(129, 52, LB[0], TEAL, 20) + T(371, 52, LB[1], TEAL, 20);
      h += rect(74, 160, 130, 110, TR, '33', 4) + T(139, 296, LB[2], MU3, 17) + T(66, 221, LB[3], MU3, 17, 'end') + T(139, 221, LB[4], TX, 16);
      h += cb.draw({ fill: TR, edge: AM }) + (k > 0.08 ? cubLab(cb, LB[5], LB[6], LB[7], MU3, 15) : cb.lab(0, 1, LB[5], MU3, 15) + cb.lab(1, 5, LB[7], MU3, 15, 30));
      h += T(129, 400, LB[8], TX, 17) + T(371, 400, k > 0.02 ? LB[9] : LB[8], TX, 16);
      g.innerHTML = ctx.th(h);
      info(w, k <= 0.02 ? (en ? 'Depth = 0: the shape is <b>two-dimensional</b> (flat).' : 'Kedalaman = 0: bentuk menjadi <b>dua dimensi</b> (rata).')
        : (en ? 'Drag the cuboid to rotate it. It has <b>length, width and depth</b>.' : 'Seret kuboid untuk memutarnya. Kuboid ada <b>panjang, lebar dan kedalaman</b>.'));
    };
    const st = putar(svg, draw);
    rg.oninput = () => { k = +rg.value / 100; draw(); };
    let stop = null;
    w.querySelector('[data-p]').onclick = () => { if (stop) stop(); stop = anim(svg, 1600, t => { k = ease(t); rg.value = Math.round(k * 100); draw(); }); };
    w.querySelector('[data-r]').onclick = () => { if (stop) stop(); k = 1; rg.value = 100; st.reset(); };
    draw();
  };

  /* ---------- 6.1/2 Prisma & piramid: putar, serlah muka/tepi/bucu ---------- */
  L['6.1/2'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const [Vp, Fp] = prismX([[0, 0], [0, 2], [1.75, 1]], 3.2), pr = new Body(Vp, Fp, { box: [70, 52, 340, 212], yaw: -38, pitch: 20 });
    const [Vy, Fy] = pyramid(SQ(2), 1.9), py = new Body(Vy, Fy, { box: [90, 282, 330, 436], yaw: -30, pitch: 18 });
    let mode = '';
    const w = bar(ctx, [['m', en ? 'Faces' : 'Muka'], ['t', en ? 'Edges' : 'Tepi'], ['b', en ? 'Vertices' : 'Bucu']].map(([k, t]) => pill(t, false, k)).join('') + `<button type="button" class="lv-btn" data-r>↺</button>`);
    const WC = [PA, TR, GR, PU, PK];
    const extra = (S, faceCols) => {
      let h = '';
      if (mode === 't') { for (const [key, fs] of S.E) { const [a, b] = key.split(',').map(Number), v = fs.some(i => S.vis[i]); h += LINE(S.P[a], S.P[b], PK, v ? 6 : 3, v ? null : '7 7'); } }
      if (mode === 'b') S.P.forEach(p => { h += DOT(p, PK, 8); });
      return h;
    };
    const draw = () => {
      P(pr, st, -30, 80); P(py, st, -30, 80);
      let h = RECT(14, 14, 472, 214) + RECT(14, 242, 472, 214);
      h += mode === 'm' ? pr.draw({ fill: TR, edge: AM, faceFill: i => (i < 2 ? PA : WC[i % 5]) + '66' }) : pr.draw({ fill: TR, edge: AM, hl: [0, 1], hlcol: PA });
      [0, 1].forEach(fi => { if (pr.vis[fi]) { const q = cen(Fp[fi].map(k => pr.P[k])); h += T(q[0], q[1], LB[0], TX, 15); } });
      h += extra(pr);
      h += T(420, 110, LB[1], TEAL, 20) + T(420, 140, LB[2], MU3, 15) + T(420, 162, LB[3], MU3, 15);
      h += mode === 'm' ? py.draw({ fill: TR, edge: AM, faceFill: i => (i === 0 ? PA : WC[i % 5]) + '66' }) : py.draw({ fill: TR, edge: AM });
      h += extra(py);
      h += DOT(py.P[4], PK, 7) + T(py.P[4][0], py.P[4][1] - 22, LB[4], PK, 17);
      const bq = cen(py.P.slice(0, 4)); h += T(bq[0], bq[1] + 4, LB[5], TX, 15);
      h += T(420, 340, LB[6], TEAL, 20) + T(420, 370, LB[7], MU3, 15) + T(420, 392, LB[8], MU3, 15);
      g.innerHTML = ctx.th(h);
      const I = {
        m: en ? 'Prism: <b>5 faces</b> (2 triangular bases, 3 rectangles) · Pyramid: <b>5 faces</b> (1 square base, 4 triangles)' : 'Prisma: <b>5 muka</b> (2 tapak segi tiga, 3 segi empat) · Piramid: <b>5 muka</b> (1 tapak segi empat, 4 segi tiga)',
        t: en ? 'Prism: <b>9 edges</b> · Pyramid: <b>8 edges</b>' : 'Prisma: <b>9 tepi</b> · Piramid: <b>8 tepi</b>',
        b: en ? 'Prism: <b>6 vertices</b> · Pyramid: <b>5 vertices</b>' : 'Prisma: <b>6 bucu</b> · Piramid: <b>5 bucu</b>',
        '': en ? 'Drag to rotate. Tap Faces, Edges or Vertices to count them.' : 'Seret untuk memutar. Ketik Muka, Tepi atau Bucu untuk mengira.'
      };
      info(w, I[mode]);
    };
    const st = putar(svg, draw);
    w.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { mode = mode === b.dataset.b ? '' : b.dataset.b; w.querySelectorAll('[data-b]').forEach(x => x.classList.toggle('on', x.dataset.b === mode)); draw(); });
    w.querySelector('[data-r]').onclick = () => st.reset();
    draw();
  };

  /* ---------- 6.1/3 Silinder, kon, sfera: condongkan + serlah ---------- */
  L['6.1/3'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const cy = silinder([89, 330], 52, 190), kn = kon([250, 330], 56, 210);
    let mode = '';
    const w = bar(ctx, [['t', en ? 'Bases' : 'Tapak'], ['l', en ? 'Curved surface' : 'Melengkung'], ['p', en ? 'Apex / centre' : 'Puncak / pusat']].map(([k, t]) => pill(t, false, k)).join('') + `<button type="button" class="lv-btn" data-r>↺</button>`);
    const draw = () => {
      Pt(cy, st); Pt(kn, st); const ps = clamp(PS + st.dp, -35, 89);
      let h = RECT(14, 14, 150, 442) + RECT(175, 14, 150, 442) + RECT(336, 14, 150, 442) + T(89, 50, LB[0], TEAL, 20) + T(250, 50, LB[1], TEAL, 20) + T(411, 50, LB[2], TEAL, 20);
      const lk = mode === 'l' ? PK + '55' : null, tp = mode === 't';
      h += drawCyl(cy, { top: PA + '55', bot: tp ? PA + '55' : null, hullFill: lk });
      if (tp) [0, 1].forEach(fi => { if (!cy.vis[fi]) h += POLY(cy.F[fi].map(k => cy.P[k]), PA + '33', PA, 2.5, '6 5'); });
      const topC = cy.pt([0, cy.H, 0]); h += T(topC[0], topC[1], LB[3], TX, 14) + T(89, 392, LB[4], MU3, 15);
      h += drawCone(kn, { hullFill: lk, base: tp ? PA + '55' : null });
      if (tp && !kn.vis[0]) h += POLY(kn.F[0].map(k => kn.P[k]), PA + '33', PA, 2.5, '6 5');
      const A = kn.P[kn.apex]; h += DOT(A, PK, mode === 'p' ? 11 : 7) + T(A[0], A[1] - 22, LB[5], PK, 16) + T(250, 392, LB[6], MU3, 15);
      h += sfera([411, 250], 62, ps, { fill: lk || TR + '26' }) + DOT([411, 250], PK, mode === 'p' ? 10 : 6) + T(411, 345, LB[7], PK, 15);
      h += T(89, 425, LB[8], MU3, 13) + T(250, 425, LB[9], MU3, 13) + T(411, 425, LB[10], MU3, 13);
      g.innerHTML = ctx.th(h);
      const I = {
        t: en ? 'Cylinder: <b>2 flat circular bases</b> · Cone: <b>1</b> · Sphere: <b>none</b>' : 'Silinder: <b>2 tapak bulatan</b> · Kon: <b>1</b> · Sfera: <b>tiada</b>',
        l: en ? 'Each of them has <b>1 curved surface</b>.' : 'Setiap satu mempunyai <b>1 permukaan melengkung</b>.',
        p: en ? 'Cone: <b>1 apex</b>. Sphere: every point on its surface is the same distance from the <b>centre</b>.' : 'Kon: <b>1 puncak</b>. Sfera: semua titik pada permukaan berjarak sama dari <b>pusat</b>.',
        '': en ? 'Drag up or down to tilt the shapes.' : 'Seret ke atas atau ke bawah untuk mencondongkan bentuk.'
      };
      info(w, I[mode]);
    };
    const st = putar(svg, draw, { tiltOnly: true });
    w.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { mode = mode === b.dataset.b ? '' : b.dataset.b; w.querySelectorAll('[data-b]').forEach(x => x.classList.toggle('on', x.dataset.b === mode)); draw(); });
    w.querySelector('[data-r]').onclick = () => st.reset();
    draw();
  };

  /* ---------- 6.1/4 Contoh 1: pilih nama bentuk ---------- */
  L['6.1/4'] = ctx => {
    const en = ctx.en, OPS = en ? ['Cone', 'Pyramid', 'Sphere', 'Cylinder', 'Prism'] : ['Kon', 'Piramid', 'Sfera', 'Silinder', 'Prisma'], JAW = [0, 1, 2];
    const sel = i => `<label>(${'abc'[i]})<select data-i="${i}" style="min-height:38px;border-radius:10px;border:2px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit;font-weight:800;padding:0 6px"><option value="">?</option>${OPS.map((o, k) => `<option value="${k}">${o}</option>`).join('')}</select></label>`;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${[0, 1, 2].map(sel).join('')}<button type="button" class="lv-btn">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    const pen = [...ctx.txt.children].find(c => /^(Penyelesaian|Solution)/.test(c.textContent.trim()));
    if (pen) { ctx.txt.insertBefore(box, pen); pen.style.transition = 'filter .3s'; pen.style.filter = 'blur(7px)'; }
    else ctx.txt.appendChild(box);
    const buka = () => { if (pen) pen.style.filter = ''; };
    const rvs = [...ctx.fig.querySelectorAll('.rv')];
    if (rvs.length) { const last = rvs[rvs.length - 1]; const ob = new MutationObserver(() => { if (!last.classList.contains('hid')) buka(); }); ob.observe(last, { attributes: true, attributeFilter: ['class'] }); if (!last.classList.contains('hid')) buka(); }
    const ss = [...box.querySelectorAll('select')], fb = box.querySelector('.lv-fb'); let n = 0;
    box.querySelector('button').onclick = () => {
      let ok = 0; ss.forEach((s, i) => { const b = s.value !== '' && +s.value === JAW[i]; s.style.borderColor = b ? 'var(--gr)' : 'var(--rd)'; if (b) ok++; }); n++;
      if (ok === 3) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); buka(); }
      else { fb.className = 'lv-fb no'; fb.textContent = `${ok}/3 ${en ? 'correct. Try again.' : 'betul. Cuba lagi.'}`; if (n >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show answer' : 'Tunjuk jawapan'}</button>`); s.onclick = () => { ctx.revealAll(); buka(); }; box.appendChild(s); } }
    };
  };

  /* ===================================================================== 6.2 */
  /* ---------- pelipat bentangan: muka 2D + engsel, dilipat ke atas (+y) ---------- */
  function rodr(v, k, th) { const c = Math.cos(th), s = Math.sin(th); return add3(add3(mul3(v, c), mul3(cross(k, v), s)), mul3(k, dot3(k, v) * (1 - c))); }
  /* faces: [{p:[[x,z]..], par, hinge:[[x,z],[x,z]], ang, fill, stroke, sw}] ; root par = -1. Pulang titik 3D bagi t */
  function lipat(faces, t) {
    const out = faces.map(f => f.p.map(([x, z]) => [x, 0, z]));
    faces.forEach((f, i) => {
      let j = i; let pts = out[i];
      while (j >= 0 && faces[j].par >= 0) {
        const fj = faces[j], a = [fj.hinge[0][0], 0, fj.hinge[0][1]], b = [fj.hinge[1][0], 0, fj.hinge[1][1]];
        let d = sub3(b, a); d = mul3(d, 1 / Math.hypot(...d));
        const c = mean3(fj.p.map(([x, z]) => [x, 0, z])); let u = sub3(c, a); u = sub3(u, mul3(d, dot3(u, d))); u = mul3(u, 1 / Math.hypot(...u));
        const k = cross(u, [0, 1, 0]), th = rad(fj.ang * t);
        pts = pts.map(p => add3(a, rodr(sub3(p, a), k, th)));
        j = fj.par;
      }
      out[i] = pts;
    });
    return out;
  }
  /* lukis bentangan terlipat; kamera berubah dari pandangan atas (t=0, sama dengan bentangan 2D) ke pandangan serong */
  function lukisLipat(faces, t, piv2, cam, st) {
    const pts = lipat(faces, t), yaw = lerp(0, cam[0], t) + st.dy * t, pitch = clamp(lerp(90, cam[1], t) + st.dp * t, -30, 90);
    const f = rot3(yaw, pitch), pv = [piv2[0], 0, piv2[1]], rc = f(pv);
    const pr = p => { const q = f(p); return [piv2[0] + (q[0] - rc[0]), piv2[1] - (q[1] - rc[1]), q[2]]; };
    const L2 = pts.map(ps => ps.map(pr));
    const order = L2.map((ps, i) => [ps.reduce((s, q) => s + q[2], 0) / ps.length, i]).sort((a, b) => a[0] - b[0]);
    let h = ''; const tutup = t > 0.985;
    order.forEach(([, i]) => {
      const fc = faces[i], ps = L2[i];
      /* muka yang menunjukkan bahagian dalam (normal "atas" menghala ke pemerhati) apabila tertutup: garis sengkang */
      let inside = false;
      if (tutup) { const a = pts[i][0], b = pts[i][1], c = pts[i][2], q = fc.p, n0 = cross(sub3([q[1][0], 0, q[1][1]], [q[0][0], 0, q[0][1]]), sub3([q[2][0], 0, q[2][1]], [q[0][0], 0, q[0][1]])); const n = mul3(cross(sub3(b, a), sub3(c, a)), Math.sign(n0[1]) || 1); inside = f(n)[2] > 1e-6; }
      h += POLY(ps, inside ? fc.stroke + '14' : fc.fill, fc.stroke, inside ? 2 : (fc.sw || 3), inside ? '6 5' : null);
    });
    return { h, pr };
  }
  /* sel bentangan kubus -> muka + engsel (pokok BFS dari tapak) */
  function netKubus(cells, base, x0, y0, k) {
    const key = c => c.join(','), set = new Map(cells.map(c => [key(c), c])), faces = [], idx = new Map();
    const q = [[base, -1, null]]; const seen = new Set([key(base)]);
    while (q.length) {
      const [c, par, hinge] = q.shift(); const i = faces.length; idx.set(key(c), i);
      const [cx, cy] = c, x = x0 + cx * k, y = y0 + cy * k;
      faces.push({ p: [[x, y], [x + k, y], [x + k, y + k], [x, y + k]], par, hinge, ang: 90, fill: (par < 0 ? PA + '66' : PU + '33'), stroke: PU, sw: 3, cell: c });
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
        const nb = [cx + dx, cy + dy]; if (!set.has(key(nb)) || seen.has(key(nb))) return; seen.add(key(nb));
        const h = dx === 1 ? [[x + k, y], [x + k, y + k]] : dx === -1 ? [[x, y], [x, y + k]] : dy === 1 ? [[x, y + k], [x + k, y + k]] : [[x, y], [x + k, y]];
        q.push([nb, i, h]);
      });
    }
    return faces;
  }
  /* bentangan kubus yang sah (semua muat dalam grid 4 × 3); tapak = sel kedua */
  const NETS = [
    [[[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [1, 1]],
    [[[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [1, 1]],
    [[[2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [1, 1]],
    [[[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]], [1, 1]],
    [[[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [1, 1]]
  ];

  /* ---------- 6.2/1 Bentangan kubus: lipat / buka ---------- */
  L['6.2/1'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const [Vc, Fc] = cuboid(1, 1, 1), cb = new Body(Vc, Fc, { box: [30, 150, 160, 290], yaw: -30, pitch: 24 });
    let t = 0, ni = 0, stop = null;
    const w = bar(ctx, `<label>${en ? 'Fold' : 'Lipat'} <input type="range" min="0" max="100" value="0"></label><button type="button" class="lv-btn" data-p>▶ ${en ? 'Fold' : 'Lipat'}</button><button type="button" class="lv-btn" data-n>${en ? '↻ Another net' : '↻ Bentangan lain'}</button>`);
    const rg = w.querySelector('input'), bp = w.querySelector('[data-p]');
    const draw = () => {
      P(cb, st, -30, 80);
      let h = cb.draw({ fill: PU, edge: PU }) + T(95, 120, LB[0], TX, 20);
      h += PATH('M170 220 C 190 200, 210 200, 228 220', 'none', MU3, 3) + PATH('M220 210 L230 222 L216 226', 'none', MU3, 3) + T(200, 186, LB[1], MU3, 17);
      const [cells, base] = NETS[ni], k = 56, x0 = 252, y0 = 148, faces = netKubus(cells, base, x0, y0, k), pv = [x0 + base[0] * k + k / 2, y0 + base[1] * k + k / 2];
      const r = lukisLipat(faces, t, pv, [-30, 24], st); h += r.h;
      const bc = r.pr([pv[0], 0, pv[1]]); if (t < 0.6) h += T(bc[0], bc[1], LB[2], TX, 16);
      h += T(250, 68, LB[3], MU3, 19, 'middle', false) + T(250, 400, LB[4], PU, 19, 'middle', false);
      g.innerHTML = ctx.th(h);
      info(w, t >= 0.999 ? (en ? 'The 6 squares fold along the edges to form a <b>cube</b>.' : '6 segi empat sama dilipat di sepanjang tepi menjadi <b>kubus</b>.')
        : (en ? `Net ${ni + 1} of ${NETS.length}: a cube has many nets. Drag to rotate.` : `Bentangan ${ni + 1} daripada ${NETS.length}: kubus ada pelbagai bentangan. Seret untuk memutar.`));
      bp.textContent = t >= 0.5 ? (en ? '◀ Unfold' : '◀ Buka') : (en ? '▶ Fold' : '▶ Lipat');
    };
    const st = putar(svg, draw);
    rg.oninput = () => { if (stop) stop(); t = +rg.value / 100; draw(); };
    bp.onclick = () => { if (stop) stop(); const a = t, b = t >= 0.5 ? 0 : 1; stop = anim(svg, 1400, u => { t = lerp(a, b, ease(u)); rg.value = Math.round(t * 100); draw(); }); };
    w.querySelector('[data-n]').onclick = () => { if (stop) stop(); ni = (ni + 1) % NETS.length; t = 0; rg.value = 0; draw(); };
    draw();
  };

  /* ---------- 6.2/2 Bentangan silinder & kon: ketik untuk padankan ---------- */
  L['6.2/2'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const cy = silinder([110, 205], 48, 112), kn = kon([110, 420], 52, 140);
    let sel = '';
    const w = bar(ctx, pill(en ? 'Bases' : 'Tapak', false, 'b') + pill(en ? 'Curved surface' : 'Permukaan melengkung', false, 'l'));
    const HL = AM + '88', hc = k => sel === k ? HL : null;
    const draw = () => {
      const j = en ? '<i>r</i>' : '<i>j</i>', t = en ? '<i>h</i>' : '<i>t</i>';
      let h = RECT(14, 14, 472, 214) + RECT(14, 242, 472, 214);
      h += drawCyl(cy, { hullFill: hc('l'), top: hc('b'), bot: hc('b') });
      h += POLY(hull(cy.P), 'transparent', 'none', 0, null, ' data-k="l" style="cursor:pointer"') + POLY(cy.F[1].map(k => cy.P[k]), 'transparent', 'none', 0, null, ' data-k="b" style="cursor:pointer"');
      const top = cy.pt([0, cy.H, 0]); h += LINE(top, [top[0] + 48, top[1]], PK, 3) + DOT(top, PK, 5) + T(top[0] + 24, top[1] - 16, LB[0], TX, 18) + DIMLINE([158, 93], [158, 205], LB[1], MU3, 24, 18, -1);
      h += T(40, 40, LB[2], PU, 19, 'start') + arrow([190, 120], [240, 120]);
      const ex = k => ` data-k="${k}" style="cursor:pointer"`;
      h += CIRC([360, 56], 30, sel === 'b' ? HL : PU + '33', PU, 3, null, ex('b')) + rect(265, 86, 190, 92, sel === 'l' ? AM : PU, sel === 'l' ? '88' : '33', 3, ex('l')) + CIRC([360, 208], 30, sel === 'b' ? HL : PU + '33', PU, 3, null, ex('b'));
      h += T(360, 104, LB[3], TX, 16) + T(463, 132, LB[4], TX, 18) + T(360, 42, LB[5], TX, 16);
      h += drawCone(kn, { hullFill: hc('l'), base: hc('b') }) + POLY(hull(kn.P), 'transparent', 'none', 0, null, ex('l')) + POLY(kn.F[0].map(k => kn.P[k]), sel === 'b' ? HL : 'transparent', 'none', 0, null, ex('b'));
      const m = mid(kn.P[kn.apex], [162, 420]); h += T(m[0] + 30, m[1] - 4, LB[6], TX, 18, 'start') + T(110, 268, LB[7], PU, 19);
      h += arrow([190, 350], [240, 350]);
      h += sector([360, 262], 118, 32, 148, sel === 'l' ? AM : PU, sel === 'l' ? '88' : '33', 3, ex('l')) + CIRC([360, 414], 34, sel === 'b' ? HL : PU + '33', PU, 3, null, ex('b'));
      h += T(330, 330, LB[8], TX, 18) + T(360, 414, LB[9], TX, 16);
      g.innerHTML = ctx.th(h);
      info(w, sel === 'b' ? (en ? `Each circular base becomes a <b>circle</b> of radius ${j}: cylinder → 2 circles, cone → 1 circle.` : `Setiap tapak menjadi <b>bulatan</b> berjejari ${j}: silinder → 2 bulatan, kon → 1 bulatan.`)
        : sel === 'l' ? (en ? `Cylinder: curved surface → <b>rectangle</b> (length = 2π${j}, width = ${t}). Cone: curved surface → <b>sector</b> of radius <i>s</i>.` : `Silinder: permukaan melengkung → <b>segi empat tepat</b> (panjang = 2π${j}, lebar = ${t}). Kon: permukaan melengkung → <b>sektor</b> berjejari <i>s</i>.`)
          : (en ? 'Tap a part of a shape or its net to match them.' : 'Ketik bahagian bentuk atau bentangan untuk memadankannya.'));
      w.querySelectorAll('[data-b]').forEach(x => x.classList.toggle('on', x.dataset.b === sel));
    };
    putar(svg, draw, { noDrag: true, tap: k => { sel = sel === k ? '' : k; draw(); } });
    w.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { sel = sel === b.dataset.b ? '' : b.dataset.b; draw(); });
    draw();
  };

  /* ---------- 6.2/3 Bentangan piramid & prisma: lipat ---------- */
  function netPiramid(cx, cy, a, hs) {
    const h = a / 2, H = Math.sqrt(hs * hs - h * h), ang = 180 - deg(Math.atan2(H, h));
    const s = [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]], f = [{ p: s, par: -1, fill: PA + '55', stroke: PA }];
    [[s[0], s[1], [cx, cy - h - hs]], [s[3], s[2], [cx, cy + h + hs]], [s[0], s[3], [cx - h - hs, cy]], [s[1], s[2], [cx + h + hs, cy]]].forEach(([a1, b1, c1]) => f.push({ p: [a1, b1, c1], par: 0, hinge: [a1, b1], ang, fill: PU + '33', stroke: PU }));
    return f;
  }
  function netPrisma(x0, y0, a, Ln, col = PU, triCol = PA, triOp = '55') {
    const hh = a * Math.sqrt(3) / 2, R = x => [[x, y0], [x + a, y0], [x + a, y0 + Ln], [x, y0 + Ln]];
    return [
      { p: R(x0 + a), par: -1, fill: col + '33', stroke: col },
      { p: R(x0), par: 0, hinge: [[x0 + a, y0], [x0 + a, y0 + Ln]], ang: 120, fill: col + '33', stroke: col },
      { p: R(x0 + 2 * a), par: 0, hinge: [[x0 + 2 * a, y0], [x0 + 2 * a, y0 + Ln]], ang: 120, fill: col + '33', stroke: col },
      { p: [[x0 + a, y0], [x0 + 2 * a, y0], [x0 + 1.5 * a, y0 - hh]], par: 0, hinge: [[x0 + a, y0], [x0 + 2 * a, y0]], ang: 90, fill: triCol + triOp, stroke: triCol },
      { p: [[x0 + a, y0 + Ln], [x0 + 2 * a, y0 + Ln], [x0 + 1.5 * a, y0 + Ln + hh]], par: 0, hinge: [[x0 + a, y0 + Ln], [x0 + 2 * a, y0 + Ln]], ang: 90, fill: triCol + triOp, stroke: triCol }
    ];
  }
  L['6.2/3'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const [Vy, Fy] = pyramid(SQ(2), 1.8), py = new Body(Vy, Fy, { box: [40, 70, 180, 200], yaw: -30, pitch: 18 });
    const [Vp, Fp] = prismX([[0, 0], [0, 2], [1.73, 1]], 3), pr = new Body(Vp, Fp, { box: [30, 300, 190, 420], yaw: -38, pitch: 20 });
    const fPy = netPiramid(370, 121, 64, 44), fPr = netPrisma(282, 296, 52, 108);
    let t = 0, stop = null;
    const w = bar(ctx, `<label>${en ? 'Fold the nets' : 'Lipat bentangan'} <input type="range" min="0" max="100" value="0"></label><button type="button" class="lv-btn" data-p>▶</button><button type="button" class="lv-btn" data-r>↺</button>`);
    const rg = w.querySelector('input');
    const draw = () => {
      P(py, st, -30, 80); P(pr, st, -30, 80);
      const [fm] = frontEdge(py, [0, 1, 2, 3]);
      let h = RECT(14, 14, 472, 214) + RECT(14, 242, 472, 214);
      h += py.draw({ fill: PU, edge: PU }) + LINE(py.P[4], fm, PK, 2.5, '6 5') + T(fm[0] + 6, fm[1] + 22, LB[0], TX, 16) + T(110, 46, LB[1], PU, 17);
      h += arrow([200, 120], [250, 120]) + lukisLipat(fPy, t, [370, 121], [-30, 22], st).h;
      h += pr.draw({ fill: PU, edge: PU, hl: [0, 1], hlcol: PA }) + T(110, 268, LB[2], PU, 17);
      h += arrow([200, 350], [250, 350]) + lukisLipat(fPr, t, [360, 350], [-58, 24], st).h;
      g.innerHTML = ctx.th(h);
      info(w, t >= 0.999 ? (en ? 'The nets fold along the edges to rebuild the pyramid and the prism.' : 'Bentangan dilipat di sepanjang tepi untuk membina semula piramid dan prisma.')
        : (en ? 'Press ▶ to fold the nets. Drag to rotate.' : 'Tekan ▶ untuk melipat bentangan. Seret untuk memutar.'));
    };
    const st = putar(svg, draw);
    rg.oninput = () => { if (stop) stop(); t = +rg.value / 100; draw(); };
    w.querySelector('[data-p]').onclick = () => { if (stop) stop(); const a = t, b = t >= 0.5 ? 0 : 1; stop = anim(svg, 1500, u => { t = lerp(a, b, ease(u)); rg.value = Math.round(t * 100); draw(); }); };
    w.querySelector('[data-r]').onclick = () => { if (stop) stop(); t = 0; rg.value = 0; st.reset(); };
    draw();
  };

  /* ---------- 6.2/4 Contoh 2 ---------- */
  L['6.2/4'] = ctx => {
    const en = ctx.en;
    cuba(ctx, [{ l: en ? '(b) triangles:' : '(b) segi tiga:', a: 4 }, { l: en ? '(c) rectangles:' : '(c) segi empat tepat:', a: 3 }, { l: en ? '(c) triangles:' : '(c) segi tiga:', a: 2 }], true);
  };

  /* ===================================================================== 6.3 */
  /* ---------- 6.3/1 Jadual luas permukaan: ketik baris → bentangan berwarna ---------- */
  L['6.3/1'] = ctx => {
    const en = ctx.en, tb = ctx.fig.querySelector('table'); if (!tb) return;
    const rows = [...tb.querySelectorAll('tbody tr')];
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 150" role="img" aria-label="${en ? 'Shape and its net' : 'Bentuk dan bentangannya'}" style="max-height:12.5vh"></svg><p class="lv-info"></p></div>`);
    ctx.fig.appendChild(w); const svg = w.querySelector('svg');
    let sel = -1;
    const A = TR, B = PA; // A = muka jenis pertama dalam rumus, B = jenis kedua
    const draw = () => {
      rows.forEach((r, i) => { r.style.cursor = 'pointer'; r.style.background = i === sel ? 'color-mix(in srgb, var(--c) 18%, transparent)' : ''; });
      if (sel < 0) { svg.innerHTML = ''; svg.style.display = 'none'; info(w, en ? 'Tap a row of the table to see the shape and its net.' : 'Ketik satu baris jadual untuk melihat bentuk dan bentangannya.'); return; }
      svg.style.display = '';
      let h = '', b;
      if (sel === 0) { const [V, F] = cuboid(1, 1, 1); b = new Body(V, F, { box: [30, 22, 140, 128] }); h += b.draw({ fill: A, edge: A, op: '55' }); const k = 30; [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]].forEach(([x, y]) => { h += rect(250 + x * k, 30 + y * k, k, k, A, '55', 2.5); }); }
      if (sel === 1) { const [V, F] = cuboid(9, 5, 5); b = new Body(V, F, { box: [20, 40, 160, 115], yaw: -18, pitch: 20 }); h += b.draw({ fill: A, edge: TX, sw: 2.5, op: '55', hl: [3, 5], hlcol: B }); const u = 7, x0 = 262, y0 = 8; [0, 1, 2, 3].forEach(i => { h += rect(x0 + i * 5 * u, y0 + 5 * u, 5 * u, 9 * u, A, '55', 2.5); }); h += rect(x0 + 5 * u, y0, 5 * u, 5 * u, B, '66', 2.5) + rect(x0 + 5 * u, y0 + 14 * u, 5 * u, 5 * u, B, '66', 2.5); }
      if (sel === 2) { const [V, F] = pyramid(SQ(2), 1.8); b = new Body(V, F, { box: [30, 20, 140, 130], yaw: -30, pitch: 18 }); h += b.draw({ fill: A, edge: TX, sw: 2.5, op: '55', hl: [0], hlcol: B }); const cx = 330, cy = 75, a = 44, hs = 30; h += rect(cx - a / 2, cy - a / 2, a, a, B, '66', 2.5) + tri([cx - a / 2, cy - a / 2], [cx + a / 2, cy - a / 2], [cx, cy - a / 2 - hs], A, '55', 2.5) + tri([cx - a / 2, cy + a / 2], [cx + a / 2, cy + a / 2], [cx, cy + a / 2 + hs], A, '55', 2.5) + tri([cx - a / 2, cy - a / 2], [cx - a / 2, cy + a / 2], [cx - a / 2 - hs, cy], A, '55', 2.5) + tri([cx + a / 2, cy - a / 2], [cx + a / 2, cy + a / 2], [cx + a / 2 + hs, cy], A, '55', 2.5); }
      if (sel === 3) { const [V, F] = prismX([[0, 0], [0, 2], [1.73, 1]], 3); b = new Body(V, F, { box: [20, 30, 150, 125], yaw: -38, pitch: 20 }); h += b.draw({ fill: B, edge: TX, sw: 2.5, op: '55', hl: [0, 1], hlcol: A }); h += netPrisma(276, 40, 34, 70, B, A, '66').map(f => POLY(f.p, f.fill, f.stroke, 2.5)).join(''); }
      if (sel === 4) { b = silinder([85, 125], 34, 90); h += drawCyl(b, { fill: B, edge: TX, sw: 2.5, top: A + '77', bot: A + '77' }); h += CIRC([330, 22 + 18], 18, A + '66', A, 2.5) + rect(270, 58, 120, 56, B, '55', 2.5) + CIRC([330, 132], 18, A + '66', A, 2.5); }
      if (sel === 5) { b = kon([85, 120], 38, 95); h += drawCone(b, { fill: B, edge: TX, sw: 2.5 }); h += sector([330, 12], 76, 50, 130, B, '55', 2.5) + CIRC([330, 122], 22, A + '66', A, 2.5); }
      h += arrow([175, 75], [215, 75]);
      svg.innerHTML = ctx.th(h);
      const cells = rows[sel].querySelectorAll('td'), parts = cells[1].textContent.split(' + ');
      const COLS = sel === 0 ? [A] : sel === 3 || sel === 4 || sel === 5 ? [A, B] : sel === 1 ? [A, B] : [B, A];
      info(w, `<b style="color:var(--tx)">${cells[0].textContent}</b> = ` + parts.map((p, i) => `<span style="color:${ctx.th(COLS[i] || A)}">${p}</span>`).join(' + '));
    };
    rows.forEach((r, i) => { r.onclick = () => { sel = sel === i ? -1 : i; draw(); }; });
    draw();
  };

  /* ---------- 6.3/2 Luas permukaan silinder: gelangsar j dan t ---------- */
  L['6.3/2'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const jL = en ? 'r' : 'j', tL = en ? 'h' : 't';
    let J = 7, Tt = 10, num = false;
    const w = bar(ctx, `<label><i>${jL}</i> <input type="range" min="1" max="14" value="7" data-j style="width:min(110px,22vw)"></label><span class="lv-n" data-jn>7</span><label><i>${tL}</i> <input type="range" min="1" max="20" value="10" data-t style="width:min(110px,22vw)"></label><span class="lv-n" data-tn>10</span><button type="button" class="lv-btn" data-r>↺</button>`);
    const rj = w.querySelector('[data-j]'), rt = w.querySelector('[data-t]');
    const nf = v => { const r = Math.round(v * 100) / 100; return (Number.isInteger(r) ? String(r) : r.toFixed(2)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
    const draw = () => {
      let h = '';
      if (!num) {
        const cy = silinder([90, 310], 52, 150); h += drawCyl(cy) + T(90, 120, LB[0], PA, 19) + arrow([165, 235], [215, 235]);
        h += CIRC([340, 85], 38, PU + '33', PU, 3) + LINE([340, 85], [378, 85], PK, 3) + T(359, 72, LB[1], TX, 18);
        h += rect(240, 123, 200, 130, PU) + CIRC([340, 291], 38, PU + '33', PU, 3) + DIMLINE([240, 253], [440, 253], LB[2], MU3, 70, 18) + T(465, 188, LB[3], TX, 20);
        h += T(250, 420, LB[4], MU3, 17, 'middle', false) + T(250, 448, LB[5], MU3, 17, 'middle', false);
      } else {
        const kc = Math.min(52 / J, 170 / Tt), cy = silinder([90, 310], J * kc, Tt * kc); h += drawCyl(cy) + T(90, 300 - Tt * kc - J * kc * 0.32 - 22, LB[0], PA, 19) + arrow([165, 235], [215, 235]);
        const Wd = 2 * 22 / 7 * J, k = Math.min(230 / Wd, 300 / (4 * J + Tt)), R = J * k, Ww = Wd * k, Hh = Tt * k, top = 190 - (4 * R + Hh) / 2, x0 = 340 - Ww / 2;
        h += CIRC([340, top + R], R, PU + '33', PU, 3) + LINE([340, top + R], [340 + R, top + R], PK, 3) + T(340 + R / 2, top + R - 13, J, TX, 16);
        h += rect(x0, top + 2 * R, Ww, Hh, PU) + CIRC([340, top + 3 * R + Hh], R, PU + '33', PU, 3);
        h += T(340, top + 2 * R + Hh / 2, `2π<tspan font-style="italic">${jL}</tspan> = ${nf(Wd)}`, TX, 15) + T(x0 + Ww + 10, top + 2 * R + Hh / 2, Tt, TX, 18, 'start');
        h += T(250, 420, LB[4].replace(/2π.*$/, '') + nf(Wd) + ' cm', MU3, 17, 'middle', false) + T(250, 448, LB[5] + ' = ' + Tt + ' cm', MU3, 17, 'middle', false);
      }
      g.innerHTML = ctx.th(h);
      const a = 2 * 22 / 7 * J * J, b = 2 * 22 / 7 * J * Tt;
      info(w, num ? `2π<i>${jL}</i>² + 2π<i>${jL}</i><i>${tL}</i> = (2 × ${fr(22, 7)} × ${J}²) + (2 × ${fr(22, 7)} × ${J} × ${Tt}) = ${nf(a)} + ${nf(b)} = <b>${nf(a + b)} cm²</b>`
        : (en ? 'Move the sliders to try your own radius and height.' : 'Gerakkan gelangsar untuk mencuba jejari dan tinggi sendiri.'));
      w.querySelector('[data-jn]').textContent = J; w.querySelector('[data-tn]').textContent = Tt;
    };
    rj.oninput = () => { J = +rj.value; num = true; draw(); }; rt.oninput = () => { Tt = +rt.value; num = true; draw(); };
    w.querySelector('[data-r]').onclick = () => { J = 7; Tt = 10; rj.value = 7; rt.value = 10; num = false; draw(); };
    draw();
  };

  /* ---------- 6.3/3 Luas permukaan kon: bilangan sektor ---------- */
  L['6.3/3'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); svg.style.userSelect = 'none'; const texts = [...svg.querySelectorAll('text')], label = texts[2], LB2 = label.innerHTML;
    const comb = [...svg.querySelectorAll(':scope > polygon')].filter(p => p.getAttribute('stroke-width') === '1.5');
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); if (comb.length) comb[0].before(g); comb.forEach(p => p.remove());
    const gs = document.createElementNS('http://www.w3.org/2000/svg', 'g'); const sec = svg.querySelector(':scope > path'); if (sec) sec.after(gs);
    const VALS = [4, 8, 16, 24, 44, 88];
    const w = bar(ctx, `<label>${en ? 'Number of sectors' : 'Bilangan sektor'} <input type="range" min="0" max="5" value="5"></label><span class="lv-n">88</span>`);
    const rg = w.querySelector('input'), nOut = w.querySelector('.lv-n');
    const x0 = 200, y0 = 120, W = 280, H = 110;
    const draw = (N, asal) => {
      let z = '', s = '';
      if (asal) { const n = 22; for (let i = 0; i < n; i++) { const xa = x0 + W * i / n, xb = x0 + W * (i + .5) / n, xc = x0 + W * (i + 1) / n; z += POLY([[xa, y0 + H], [xb, y0], [xc, y0 + H]], PU + '33', PU, 1.5); if (i < n - 1) z += POLY([[xb, y0], [xc, y0 + H], [x0 + W * (i + 1.5) / n, y0]], AM + '26', AM, 1.5); } }
      else {
        const n = N / 2, wd = W / n;
        for (let i = 0; i < n; i++) { const xa = x0 + wd * i; z += POLY([[xa, y0 + H], [xa + wd / 2, y0], [xa + wd, y0 + H]], PU + '33', PU, 1.5); z += POLY([[xa + wd / 2, y0], [xa + wd, y0 + H], [xa + wd * 1.5, y0]], AM + '26', AM, 1.5); }
        const c = [95, 60], R = 120; for (let i = 1; i < N; i++) { const a = rad(25 + 130 * i / N); s += LINE(c, [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)], i % 2 ? AM : PU, 1); }
      }
      g.innerHTML = ctx.th(z); gs.innerHTML = ctx.th(s);
      label.innerHTML = asal ? LB2 : LB2.replace(/\d+/, N);
      nOut.textContent = N;
      info(w, N <= 8 && !asal ? (en ? 'With few sectors the shape is still bumpy.' : 'Dengan sedikit sektor, susunan masih bergerigi.') : (en ? 'The more sectors, the closer the arrangement is to a <b>rectangle</b>: area = π<i>r</i> × <i>s</i>.' : 'Semakin banyak sektor, susunan semakin menyerupai <b>segi empat tepat</b>: luas = π<i>j</i> × <i>s</i>.'));
    };
    rg.oninput = () => draw(VALS[+rg.value], false);
    draw(88, true);
  };

  /* ---------- 6.3/4 & 6.3/5 Contoh 3 ---------- */
  L['6.3/4'] = ctx => {
    const svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const [V1, F1] = cuboid(1, 1, 1), cb = new Body(V1, F1, { box: [150, 46, 340, 206] });
    const [V2, F2] = cuboid(9, 5, 5), kb = new Body(V2, F2, { box: [90, 290, 400, 420], yaw: -18, pitch: 20 });
    const draw = () => {
      P(cb, st, 0, 60); P(kb, st, 0, 60);
      let h = RECT(14, 14, 472, 214) + RECT(14, 242, 472, 214) + T(40, 46, LB[0], PA, 19, 'start') + T(40, 274, LB[1], PA, 19, 'start');
      h += cb.draw() + cubLab(cb, LB[2], LB[3], LB[4]) + kb.draw() + cubLab(kb, LB[5], LB[6], LB[7]);
      g.innerHTML = ctx.th(h);
    };
    const st = putar(svg, draw, { onDrag: () => tanda() }); const tanda = ovPutar(ctx, st);
    draw();
    cuba(ctx, [{ l: '(a)', a: 150, u: cm2 }, { l: '(b)', a: 230, u: cm2 }]);
  };
  L['6.3/5'] = ctx => {
    const svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const [V1, F1] = pyramid(SQ(10), 4.9), py = new Body(V1, F1, { box: [130, 40, 370, 212], yaw: -30, pitch: 20 });
    const [V2, F2] = prismX([[0, 0], [0, 3], [4, 0]], 8), pr = new Body(V2, F2, { box: [70, 270, 430, 436], yaw: -35, pitch: 18 });
    const draw = () => {
      P(py, st, 0, 60); P(pr, st, 0, 60);
      let h = RECT(14, 14, 472, 214) + RECT(14, 242, 472, 214) + T(40, 46, LB[0], PA, 19, 'start') + T(40, 274, LB[1], PA, 19, 'start');
      const [fm, a, b] = frontEdge(py, [0, 1, 2, 3]), A = py.P[4];
      h += py.draw() + LINE(A, fm, PK, 2.5, '6 5') + T((A[0] + fm[0]) / 2 + 12, (A[1] + fm[1]) / 2, LB[2], PK, 17, 'start');
      h += py.lab(a, b, LB[3], TX, 17) + py.lab(b, [(b + 1) % 4, (b + 3) % 4].filter(k => k !== a)[0], LB[4], TX, 17);
      h += pr.draw() + pr.lab(3, 4, LB[5], TX, 17) + pr.lab(3, 5, LB[6], TX, 17) + pr.lab(1, 4, LB[7], TX, 17) + pr.lab(4, 5, LB[8], TX, 17, 40);
      g.innerHTML = ctx.th(h);
    };
    const st = putar(svg, draw, { onDrag: () => tanda() }); const tanda = ovPutar(ctx, st);
    draw();
    cuba(ctx, [{ l: '(c)', a: 240, u: cm2 }, { l: '(d)', a: 108, u: cm2 }]);
  };

  /* ---------- 6.3/6 Contoh 4 silinder ---------- */
  function figSil(ctx, c, r, h, lj, lt, o = {}) {
    const svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg), cy = silinder(c, r, h);
    const draw = () => {
      Pt(cy, st); const top = cy.pt([0, cy.H, 0]), rt = cy.pt([r, cy.H, 0]), rb = cy.pt([r, 0, 0]);
      let s = drawCyl(cy) + LINE(top, rt, PK, 3) + DOT(top, PK, 5) + T((top[0] + rt[0]) / 2, top[1] - 16, LB[lj], TX, 18);
      s += DIMLINE(rt, rb, LB[lt], MU3, 24, 18, -1);
      g.innerHTML = ctx.th(s);
    };
    const st = putar(svg, draw, { tiltOnly: true, onDrag: () => tanda() }); const tanda = ovPutar(ctx, st);
    draw();
  }
  L['6.3/6'] = ctx => { figSil(ctx, [220, 380], 95, 250, 0, 1); cuba(ctx, [{ l: ctx.en ? 'Surface area =' : 'Luas permukaan =', a: 748, u: cm2 }], true); };

  /* ---------- kon berlabel (cone_lab) ---------- */
  function konLab(kn, c, r, LBt, LBj, LBs, st) {
    const A = kn.P[kn.apex], C0 = kn.pt([0, 0, 0]), Rr = kn.pt([r, 0, 0]); let o = '';
    if (LBt != null) { o += LINE(A, C0, PK, 2.5, '7 6') + rightAngle(C0, kn.dir([0, 0, 0], [-1, 0, 0], 1), kn.dir([0, 0, 0], [0, 1, 0], 1), MU3, 12) + T(C0[0] - 18, (A[1] + C0[1]) / 2, LBt, TX, 18, 'end'); }
    if (LBj != null) { o += LINE(C0, Rr, PK, 3) + DOT(C0, PK, 5) + T((C0[0] + Rr[0]) / 2, C0[1] + 22, LBj, TX, 18); }
    if (LBs != null) { const m = mid(A, Rr); o += T(m[0] + 30, m[1] - 4, LBs, TX, 18, 'start'); }
    return o;
  }
  L['6.3/7'] = ctx => {
    const svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg), kn = kon([220, 400], 120, 300);
    const draw = () => { Pt(kn, st, -20, 89); g.innerHTML = ctx.th(drawCone(kn) + konLab(kn, [220, 400], 120, LB[0], LB[1], LB[2])); };
    const st = putar(svg, draw, { tiltOnly: true, onDrag: () => tanda() }); const tanda = ovPutar(ctx, st);
    draw();
    cuba(ctx, [{ l: ctx.en ? 'Surface area =' : 'Luas permukaan =', a: 301.71, tol: 0.011, u: cm2 }], true);
  };

  /* ---------- sfera berlabel (sph_lab) ---------- */
  function figSfera(ctx, c, r, lab) {
    const svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const draw = () => { const p = clamp(PS + st.dp, -60, 89); g.innerHTML = ctx.th(sfera(c, r, p) + LINE(c, [c[0] + r, c[1]], PK, 3) + DOT(c, PK, 5) + T(c[0] + r / 2, c[1] - 16, LB[lab], TX, 18)); };
    const st = putar(svg, draw, { tiltOnly: true, onDrag: () => tanda() }); const tanda = ovPutar(ctx, st);
    draw();
  }
  L['6.3/8'] = ctx => { figSfera(ctx, [250, 235], 165, 0); cuba(ctx, [{ l: ctx.en ? 'Surface area =' : 'Luas permukaan =', a: 616, u: cm2 }], true); };

  /* ---------- 6.3/9 Contoh 7: bongkah boleh diputar + Cuba dulu ---------- */
  L['6.3/9'] = ctx => {
    const en = ctx.en, sv = ctx.txt.querySelector('svg');
    if (sv) {
      const LB = lbls(sv), g = prep(sv);
      const V = [[0, 0, 0], [6, 0, 0], [6, 0, 6], [0, 0, 6], [0, 6, 0], [6, 6, 0], [6, 6, 6], [0, 6, 6], [3, 10, 3]];
      const F = [[0, 1, 2, 3], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 8], [5, 6, 8], [6, 7, 8], [7, 4, 8]];
      const bk = new Body(V, F, { box: [150, 20, 330, 230], yaw: -30, pitch: 16 });
      const draw = () => { P(bk, st, -10, 60); g.innerHTML = ctx.th(bk.draw({ fill: GR, edge: AM }) + bk.lab(0, 1, LB[0], TX, 26, 30)); };
      const st = putar(sv, draw); sv.setAttribute('aria-label', en ? 'Drag to rotate the object' : 'Seret untuk memutar bongkah'); sv.style.overflow = 'visible';
      draw();
    }
    cuba(ctx, [{ l: '', a: 240, u: cm2 }, { l: '=', a: 0.024, tol: 0.0005, u: ' m²' }], true);
  };

  /* ===================================================================== 6.4 */
  /* ---------- 6.4/1 Keratan rentas: gelangsar ketinggian keratan ---------- */
  L['6.4/1'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    let [V1, F1] = cuboid(1.2, 1, 2); V1 = V1.concat([[0, 1, 0], [1.2, 1, 0], [1.2, 1, 1], [0, 1, 1]]);
    const k1 = new Body(V1, F1, { box: [36, 90, 142, 330] });
    const tb = [[1.6, 0], [2.8, 1.6], [0.6, 1.8]]; let [V2, F2] = prism(tb, 2); V2 = V2.concat(tb.map(([x, z]) => [x, 1, z]));
    const k2 = new Body(V2, F2, { box: [192, 90, 308, 330] });
    const cy = silinder([411, 320], 52, 220);
    let y = 0.5;
    const w = bar(ctx, `<label>${en ? 'Height of the cross section' : 'Kedudukan keratan rentas'} <input type="range" min="0" max="100" value="50"></label><button type="button" class="lv-btn" data-r>↺</button>`);
    const rg = w.querySelector('input');
    const draw = () => {
      const h1 = 2 * y; k1.setV(V1.slice(0, 8).concat([[0, h1, 0], [1.2, h1, 0], [1.2, h1, 1], [0, h1, 1]])); k2.setV(V2.slice(0, 6).concat(tb.map(([x, z]) => [x, h1, z])));
      P(k1, st, -30, 80); P(k2, st, -30, 80); Pt(cy, st);
      let h = RECT(14, 14, 150, 442) + RECT(175, 14, 150, 442) + RECT(336, 14, 150, 442);
      h += k1.draw({ fill: TR, edge: AM }) + POLY([8, 9, 10, 11].map(i => k1.P[i]), PK + '55', PK, 2.5, '6 5');
      h += k2.draw({ fill: TR, edge: AM }) + POLY([6, 7, 8].map(i => k2.P[i]), PK + '55', PK, 2.5, '6 5');
      h += drawCyl(cy) + POLY(range(64).map(i => cy.pt([52 * Math.cos(2 * Math.PI * i / 64), cy.H * y, 52 * Math.sin(2 * Math.PI * i / 64)])), PK + '55', PK, 2.5, '6 5');
      h += T(250, 380, LB[0], PK, 18) + T(250, 408, LB[1], MU3, 15) + T(89, 50, LB[2], TR, 18) + T(250, 50, LB[3], TR, 18) + T(411, 50, LB[4], TR, 18);
      g.innerHTML = ctx.th(h);
      info(w, en ? 'The cross section always has the same shape and size as the base. Drag to rotate.' : 'Keratan rentas sentiasa sama bentuk dan saiz dengan tapak. Seret untuk memutar.');
    };
    const st = putar(svg, draw);
    rg.oninput = () => { y = +rg.value / 100; draw(); };
    w.querySelector('[data-r]').onclick = () => { y = 0.5; rg.value = 50; st.reset(); };
    draw();
  };

  /* ---------- 6.4/2 Kuboid dipotong kepada dua prisma ---------- */
  L['6.4/2'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const [V, F] = cuboid(2.4, 1.4, 1.6), kb = new Body(V, F, { box: [60, 70, 440, 330] });
    /* prisma A: tapak (0,1,3); prisma B: tapak (1,2,3); anjakan sepanjang normal satah potongan */
    const pA = prism([[0, 0], [2.4, 0], [0, 1.4]], 1.6), pB = prism([[2.4, 0], [2.4, 1.4], [0, 1.4]], 1.6);
    const n = (() => { const d = [-2.4, 0, 1.4], m = Math.hypot(...d); return [1.4 / m, 0, 2.4 / m]; })();
    const bA = new Body(pA[0], pA[1], { scale: kb.s, at: kb.ps, pivot: kb.pivot }), bB = new Body(pB[0], pB[1], { scale: kb.s, at: kb.ps, pivot: kb.pivot });
    let d = 0, stop = null;
    const w = bar(ctx, `<label>${en ? 'Separate' : 'Pisahkan'} <input type="range" min="0" max="100" value="0"></label><button type="button" class="lv-btn" data-p>▶</button><button type="button" class="lv-btn" data-r>↺</button>`);
    const rg = w.querySelector('input');
    const draw = () => {
      let h = '';
      if (d < 0.005) {
        P(kb, st, -30, 80); h += kb.draw({ fill: TR, edge: AM }) + POLY([1, 3, 7, 5].map(i => kb.P[i]), PA + '55', PA, 3) + cubLab(kb, LB[0], LB[1], LB[2], MU3);
      } else {
        const off = 0.55 * d;
        bA.setV(pA[0].map(p => sub3(p, mul3(n, off)))); bB.setV(pB[0].map(p => add3(p, mul3(n, off))));
        [bA, bB].forEach(b => { b.yaw0 = kb.yaw0; b.pitch0 = kb.pitch0; P(b, st, -30, 80); });
        const zA = mean3(bA.R)[2], zB = mean3(bB.R)[2], ord = zA < zB ? [bA, bB] : [bB, bA];
        ord.forEach(b => { h += b.draw({ fill: TR, edge: AM, faceFill: i => (i === 3 && b === bA) || (i === 4 && b === bB) ? PA + '55' : TR + '26' }); });
      }
      h += T(250, 400, LB[3], MU3, 17, 'middle', false);
      g.innerHTML = ctx.th(h);
      info(w, d < 0.005 ? (en ? 'Slide to separate the cuboid along the cut. Drag to rotate.' : 'Gerakkan gelangsar untuk memisahkan kuboid di sepanjang potongan. Seret untuk memutar.')
        : (en ? `Two identical triangular prisms: each = ${fr(1, 2)} × volume of cuboid.` : `Dua prisma segi tiga yang sama: setiap satu = ${fr(1, 2)} × isi padu kuboid.`));
    };
    const st = putar(svg, draw);
    rg.oninput = () => { if (stop) stop(); d = +rg.value / 100; draw(); };
    w.querySelector('[data-p]').onclick = () => { if (stop) stop(); const a = d, b = d >= 0.5 ? 0 : 1; stop = anim(svg, 1200, u => { d = lerp(a, b, ease(u)); rg.value = Math.round(d * 100); draw(); }); };
    w.querySelector('[data-r]').onclick = () => { if (stop) stop(); d = 0; rg.value = 0; st.reset(); };
    draw();
  };

  /* ---------- 6.4/3 Syiling disusun menjadi silinder ---------- */
  function cyl2D(c, r, h, col = TR, edge = AM, sw = 4.5) {
    const ry = r * 0.32, top = [c[0], c[1] - h];
    return `<path d="M${r1(c[0] - r)} ${r1(top[1])} L${r1(c[0] - r)} ${r1(c[1])} A${r1(r)} ${r1(ry)} 0 0 0 ${r1(c[0] + r)} ${r1(c[1])} L${r1(c[0] + r)} ${r1(top[1])} Z" fill="${col}26"/>`
      + ELL(top, r, ry, col + '40', edge, sw) + ARC(c, r, ry, 180, 360, edge, 2.5, '7 7') + ARC(c, r, ry, 0, 180, edge, sw) + LINE([c[0] - r, top[1]], [c[0] - r, c[1]], edge, sw) + LINE([c[0] + r, top[1]], [c[0] + r, c[1]], edge, sw);
  }
  L['6.4/3'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    let n = 10, stop = null;
    const w = bar(ctx, `<label>${en ? 'Coins' : 'Bilangan syiling'} <input type="range" min="1" max="10" value="10"></label><span class="lv-n">10</span><button type="button" class="lv-btn" data-p>▶ ${en ? 'Stack' : 'Susun'}</button>`);
    const rg = w.querySelector('input'), nOut = w.querySelector('.lv-n');
    const draw = () => {
      let h = cyl2D([90, 260], 60, 14) + T(90, 160, LB[0], MU3, 16, 'middle', false) + arrow([170, 240], [230, 240]);
      for (let k = 0; k < n; k++) h += cyl2D([360, 330 - k * 15], 70, 15, TR, AM, 3);
      h += DIMLINE([430, 330 - n * 15], [430, 330], LB[1], MU3, 26, 20, -1) + T(360, 300 - n * 15, LB[2], TX, 17);
      h += T(360, 400, en && n === 1 ? '1 coin' : LB[3].replace(/\d+/, n), MU3, 16, 'middle', false);
      g.innerHTML = ctx.th(h); nOut.textContent = n;
      info(w, en ? `Height <i>h</i> = ${n} × thickness of a coin. Volume = base area × height.` : `Tinggi <i>t</i> = ${n} × tebal syiling. Isi padu = luas tapak × tinggi.`);
    };
    rg.oninput = () => { if (stop) stop(); n = +rg.value; draw(); };
    w.querySelector('[data-p]').onclick = () => { if (stop) stop(); stop = anim(svg, 1800, u => { const m = 1 + Math.floor(u * 9.999); if (m !== n) { n = m; rg.value = n; draw(); } }); n = 1; rg.value = 1; draw(); };
    draw();
  };

  /* ---------- 6.4/4 Enam piramid memenuhi kubus ---------- */
  L['6.4/4'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const [V, F] = cuboid(2, 2, 2), cbq = new Body(V.concat([[1, 1, 1]]), F, { box: [90, 40, 410, 360] });
    const MUKA = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], WC = [GR, PA, PK, PU, TR, AM];
    let k = 1;
    const w = bar(ctx, `<button type="button" class="lv-btn" data-a>${en ? '+ Next pyramid' : '+ Piramid seterusnya'}</button><button type="button" class="lv-btn" data-s>${en ? 'All 6' : 'Semua 6'}</button><button type="button" class="lv-btn" data-r>↺</button>`);
    const draw = () => {
      P(cbq, st, -30, 80); const A = cbq.P[8];
      let h = cbq.draw({ fill: TR, edge: AM, op: '14' });
      const zA = cbq.R[8][2];
      for (let i = 0; i < k; i++) {
        const f = MUKA[i], col = WC[i];
        f.forEach(v => { const dpn = cbq.R[v][2] >= zA - 1e-9; h += LINE(A, cbq.P[v], i === 0 ? PK : col, 3, dpn ? null : '6 5'); });
        h += POLY(f.map(v => cbq.P[v]), col + '40', col, 2);
      }
      h += DOT(A, PK, 6) + cubLab(cbq, LB[0], LB[1], LB[2], TX, 20) + T(250, 420, LB[3], MU3, 16, 'middle', false);
      g.innerHTML = ctx.th(h);
      info(w, en ? `<b>${k}</b> pyramid${k > 1 ? 's' : ''} = ${k === 6 ? '<b>1 cube</b>' : fr(k, 6) + ' × volume of cube'} (apex at the centre of the cube)`
        : `<b>${k}</b> piramid = ${k === 6 ? '<b>1 kubus</b>' : fr(k, 6) + ' × isi padu kubus'} (puncak di pusat kubus)`);
    };
    const st = putar(svg, draw);
    w.querySelector('[data-a]').onclick = () => { k = k % 6 + 1; draw(); };
    w.querySelector('[data-s]').onclick = () => { k = 6; draw(); };
    w.querySelector('[data-r]').onclick = () => { k = 1; st.reset(); };
    draw();
  };

  /* ---------- 6.4/5 Tiga kon memenuhi satu silinder; sfera ---------- */
  L['6.4/5'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const kn = kon([80, 300], 44, 150), cy = silinder([180, 300], 44, 150);
    let isi = 0, kali = 0, stop = null;
    const w = bar(ctx, `<button type="button" class="lv-btn" data-p>▶ ${en ? 'Pour a cone' : 'Tuang satu kon'}</button><button type="button" class="lv-btn" data-r>↺</button>`);
    const draw = () => {
      const ps = clamp(PS + st.dp, -60, 89);
      let h = RECT(14, 14, 230, 442) + RECT(256, 14, 230, 442);
      h += drawCone(kn) + T(80, 350, LB[0], TX, 22);
      /* sagu dalam silinder (2D, ry = 0.32r) */
      const c = [180, 300], r = 44, ry = r * 0.32, lv = c[1] - 150 * isi;
      let sg = '';
      if (isi > 0.001) sg = `<path d="M${c[0] - r} ${r1(lv)} L${c[0] - r} ${c[1]} A${r} ${r1(ry)} 0 0 0 ${c[0] + r} ${c[1]} L${c[0] + r} ${r1(lv)} A${r} ${r1(ry)} 0 0 1 ${c[0] - r} ${r1(lv)} Z" fill="${AM}55"/>` + ELL([c[0], lv], r, ry, AM + '88', AM, 2);
      h += drawCyl(cy, { top: isi > 0.999 ? AM + '88' : null }) + sg + T(180, 350, LB[1], TX, 22) + T(129, 395, LB[2], MU3, 15);
      h += T(129, 52, LB[3], TR, 19) + T(371, 52, LB[4], TR, 19);
      h += sfera([371, 240], 92, ps) + LINE([371, 240], [463, 240], PK, 3) + DOT([371, 240], PK, 5) + T(417, 224, LB[5], TX, 18);
      g.innerHTML = ctx.th(h);
      info(w, kali === 0 ? (en ? 'Pour cones of sago into the cylinder. Drag to tilt the sphere.' : 'Tuang kon berisi sagu ke dalam silinder. Seret untuk mencondongkan sfera.')
        : kali < 3 ? (en ? `${kali} cone${kali > 1 ? 's' : ''} = ${fr(kali, 3)} of the cylinder` : `${kali} kon = ${fr(kali, 3)} silinder`)
          : (en ? '3 × volume of cone = 1 × volume of cylinder' : '3 × isi padu kon = 1 × isi padu silinder'));
    };
    const st = putar(svg, draw, { tiltOnly: true });
    w.querySelector('[data-p]').onclick = () => { if (stop) stop(); if (kali >= 3) { kali = 0; isi = 0; } const a = isi, b = (kali + 1) / 3; kali++; stop = anim(svg, 900, u => { isi = lerp(a, b, ease(u)); draw(); }); };
    w.querySelector('[data-r]').onclick = () => { if (stop) stop(); kali = 0; isi = 0; st.reset(); };
    draw();
  };

  /* ---------- 6.4/6 Contoh 8 prisma ---------- */
  L['6.4/6'] = ctx => {
    const svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const [V, F] = prismX([[0, 0], [0, 6], [4, 3]], 10), pr = new Body(V, F, { box: [50, 80, 450, 360], yaw: -32, pitch: 20 });
    const draw = () => { P(pr, st, -20, 70); g.innerHTML = ctx.th(pr.draw() + pr.lab(3, 4, LB[0], TX, 17) + pr.lab(4, 5, LB[1], TX, 17, 40) + pr.lab(1, 4, LB[2], TX, 17)); };
    const st = putar(svg, draw, { onDrag: () => tanda() }); const tanda = ovPutar(ctx, st);
    draw();
    cuba(ctx, [{ l: ctx.en ? 'Volume =' : 'Isi padu =', a: 120, u: cm3 }], true);
  };

  /* ---------- 6.4/7 Contoh 9 silinder & kon ---------- */
  L['6.4/7'] = ctx => {
    const svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const cy = silinder([129, 360], 80, 230), kn = kon([371, 380], 80, 260);
    const draw = () => {
      Pt(cy, st, -20, 89); Pt(kn, st, -20, 89);
      let h = RECT(14, 14, 230, 442) + RECT(256, 14, 230, 442) + T(40, 46, LB[0], TR, 19, 'start') + T(282, 46, LB[1], TR, 19, 'start');
      const a = cy.pt([-80, cy.H, 0]), b = cy.pt([80, cy.H, 0]), rb = cy.pt([80, 0, 0]);
      h += drawCyl(cy) + LINE(a, b, PK, 3) + T((a[0] + b[0]) / 2, a[1] - 18, LB[2], TX, 17) + DIMLINE(b, rb, LB[3], MU3, 22, 17, -1);
      h += drawCone(kn) + konLab(kn, [371, 380], 80, LB[4], LB[5], null);
      g.innerHTML = ctx.th(h);
    };
    const st = putar(svg, draw, { tiltOnly: true, onDrag: () => tanda() }); const tanda = ovPutar(ctx, st);
    draw();
    cuba(ctx, [{ l: '(a)', a: 1540, u: cm3 }, { l: '(b)', a: 462, u: cm3 }], true);
  };

  /* ---------- 6.4/8 Contoh 10 piramid ---------- */
  L['6.4/8'] = ctx => {
    const svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const [V, F] = pyramid(SQ(6), 5), py = new Body(V, F, { box: [80, 50, 420, 380], yaw: -30, pitch: 18 });
    const draw = () => {
      P(py, st, -20, 75);
      let h = py.draw() + py.lab(0, 1, LB[0], TX, 17) + py.lab(1, 2, LB[1], TX, 17);
      const bc = cen(py.P.slice(0, 4)), A = py.P[4];
      h += LINE(A, bc, PK, 2.5, '6 5') + T(bc[0] + 10, (bc[1] + A[1]) / 2, LB[2], PK, 17, 'start');
      for (let i = 0; i < 4; i++) { const q = py.P[i], dx = q[0] - bc[0], dy = q[1] - bc[1], Ln = Math.hypot(dx, dy) || 1; h += T(q[0] + dx / Ln * 20, q[1] + dy / Ln * 20, LB[3 + i], TX, 18); }
      h += T(A[0], A[1] - 20, LB[7], TX, 18);
      g.innerHTML = ctx.th(h);
    };
    const st = putar(svg, draw, { onDrag: () => tanda() }); const tanda = ovPutar(ctx, st);
    draw();
    cuba(ctx, [{ l: ctx.en ? 'Volume =' : 'Isi padu =', a: 60, u: cm3 }]);
  };

  /* ---------- 6.4/9 Contoh 11 sfera & hemisfera ---------- */
  L['6.4/9'] = ctx => {
    const svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const draw = () => {
      const p = clamp(PS + st.dp, 4, 89), ry = 92 * Math.sin(rad(p));
      let h = RECT(14, 14, 230, 442) + RECT(256, 14, 230, 442) + T(40, 46, LB[0], TR, 19, 'start') + T(282, 46, LB[1], TR, 19, 'start');
      h += sfera([129, 240], 90, clamp(PS + st.dp, -60, 89)) + LINE([129, 240], [219, 240], PK, 3) + DOT([129, 240], PK, 5) + T(174, 224, LB[2], TX, 18);
      const hc = [371, 290], r = 92;
      h += `<path d="M${hc[0] - r} ${hc[1]} A${r} ${r} 0 0 1 ${hc[0] + r} ${hc[1]} Z" fill="${TR}26"/>` + ARC(hc, r, r, 180, 360, AM, 4.5);
      h += ELL(hc, r, ry, TR + '33', AM, 4.5) + LINE(hc, [hc[0] + r, hc[1]], PK, 3) + DOT(hc, PK, 5) + T(hc[0] + r / 2, hc[1] - 16, LB[3], TX, 18);
      g.innerHTML = ctx.th(h);
    };
    const st = putar(svg, draw, { tiltOnly: true, onDrag: () => tanda() }); const tanda = ovPutar(ctx, st);
    draw();
    cuba(ctx, [{ l: '(a)', a: 113.14, tol: 0.006, u: cm3 }, { l: '(b)', a: 718.67, tol: 0.006, u: cm3 }], true);
  };

  /* ---------- 6.4/10 Contoh 12: bekas aiskrim ---------- */
  L['6.4/10'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'), LB = lbls(svg), g = prep(svg);
    const H = 150 / Math.cos(rad(P0)), cy = silinder([250, 400], 80, 150, { pivot: [0, H, 0], at: [250, 250] }), kn = kon([250, 250], 80, 150, { pivot: [0, 0, 0], at: [250, 250] });
    let sel = '';
    const w = bar(ctx, pill(en ? 'Cylinder' : 'Silinder', false, 's') + pill(en ? 'Cone' : 'Kon', false, 'k'));
    const draw = () => {
      Pt(cy, st, -10, 89); Pt(kn, st, -10, 89);
      let h = drawCyl(cy, { hullFill: sel === 's' ? PK + '44' : null }) + drawCone(kn, { hullFill: sel === 'k' ? PK + '44' : null });
      if (st.dp === 0) h += DIMLINE([330, 250], [330, 400], LB[0], MU3, 30, 17, -1) + DIMLINE([250, 100], [250, 250], LB[1], MU3, 110, 17, -1) + LINE([170, 438], [330, 438], MU3, 2, '5 5') + T(250, 456, LB[2], MU3, 17);
      g.innerHTML = ctx.th(h);
      const j = en ? 'r' : 'j', t = en ? 'h' : 't';
      info(w, sel === 's' ? (en ? `Cylinder: <i>r</i> = 3 cm, <i>h</i> = 5 cm → volume = π<i>r</i>²<i>h</i>` : `Silinder: <i>j</i> = 3 cm, <i>t</i> = 5 cm → isi padu = π<i>j</i>²<i>t</i>`)
        : sel === 'k' ? (en ? `Cone: <i>r</i> = 3 cm, <i>h</i> = 4 cm → volume = ${fr(1, 3)}π<i>r</i>²<i>h</i>` : `Kon: <i>j</i> = 3 cm, <i>t</i> = 4 cm → isi padu = ${fr(1, 3)}π<i>j</i>²<i>t</i>`)
          : (en ? 'Tap Cylinder or Cone to see each part. Drag to tilt.' : 'Ketik Silinder atau Kon untuk melihat setiap bahagian. Seret untuk condongkan.'));
      w.querySelectorAll('[data-b]').forEach(x => x.classList.toggle('on', x.dataset.b === sel));
    };
    const st = putar(svg, draw, { tiltOnly: true });
    w.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { sel = sel === b.dataset.b ? '' : b.dataset.b; draw(); });
    draw();
    cuba(ctx, [{ l: en ? 'Volume of 1 container =' : 'Isi padu 1 bekas =', a: 179.14, tol: 0.011, u: cm3 }, { l: en ? 'Ice cream =' : 'Aiskrim =', a: 1791, tol: 0.01, u: en ? ' litres' : ' liter' }]);
  };

  /* ---------- 6.4/11 Contoh 12 (sambungan) ---------- */
  L['6.4/11'] = ctx => {
    const en = ctx.en;
    cuba(ctx, [{ l: en ? 'Cylinder =' : 'Silinder =', a: 141.43, tol: 0.011, u: cm3 }, { l: en ? 'Cone =' : 'Kon =', a: 37.71, tol: 0.011, u: cm3 }], true);
  };
})();
