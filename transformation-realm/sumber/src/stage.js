/* Pentas SVG: satah Cartes bercahaya + objek yang boleh diseret. */
TR.reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
TR.Stage = function (host, opt = {}) {
  const NS = 'http://www.w3.org/2000/svg', U = 40, R = opt.R || 8, PAD = .75;
  const W = (2 * R + 2 * PAD) * U, X = x => (x + R + PAD) * U, Y = y => (R + PAD - y) * U;
  const mk = (tag, at = {}, par) => { const e = document.createElementNS(NS, tag); for (const k in at) if (at[k] != null) e.setAttribute(k, at[k]); if (par) par.appendChild(e); return e; };
  const svg = mk('svg', { viewBox: `0 0 ${W} ${W}`, class: 'stage' + (opt.bare ? ' bare' : ''), role: 'img', 'aria-label': opt.label || 'Satah Cartes' });
  host.appendChild(svg);
  svg.addEventListener('touchmove', e => e.cancelable && e.preventDefault(), { passive: false }); // iPhone: jangan tatal halaman semasa menyeret
  const lay = {}; ['grid', 'under', 'walls', 'guide', 'target', 'main', 'over', 'fx'].forEach(k => lay[k] = mk('g', { class: 'L-' + k }, svg));
  const P = pts => pts.map(p => X(p[0]).toFixed(2) + ',' + Y(p[1]).toFixed(2)).join(' ');
  let dead = false; const off = [];

  // grid
  for (let i = -R; i <= R; i++) {
    const c = i === 0 ? 'ax' : i % 2 ? 'g1' : 'g2';
    if (opt.bare && i === 0) { mk('path', { class: 'g2', d: `M${X(0)} ${Y(-R)}V${Y(R)}M${X(-R)} ${Y(0)}H${X(R)}` }, lay.grid); continue; }
    mk('path', { class: c, d: `M${X(i)} ${Y(-R)}V${Y(R)}M${X(-R)} ${Y(i)}H${X(R)}` }, lay.grid);
  }
  if (!opt.bare) {
    const tx = (x, y, s, c) => { const t = mk('text', { x, y, class: c || 'num' }, lay.grid); t.textContent = s; };
    for (let i = -R; i <= R; i++) if (i && i % 2 === 0) { tx(X(i), Y(0) + 24, TR.txt.n(i)); tx(X(0) - 17, Y(i) + 7, TR.txt.n(i)); }
    tx(X(0) - 15, Y(0) + 24, 'O'); tx(X(R) + 18, Y(0) + 7, 'x', 'axn'); tx(X(0), Y(R) - 12, 'y', 'axn');
    lay.grid.appendChild(lay.grid.querySelector('.ax'));
  }

  const L = 'ABCDEFGH';
  /* kind: obj (cyan) | img (ungu) | ghost (bayangan imej) | target (sasaran putus-putus) | trail
     o = {kind, labels:true|string, prime:'′', layer} */
  function poly(pts, o = {}) {
    const kind = o.kind || 'obj';
    const g = mk('g', { class: 'poly p-' + kind }, lay[o.layer || (kind === 'target' ? 'target' : kind === 'obj' || kind === 'img' ? 'main' : 'guide')]);
    const glow = mk('polygon', { class: 'glow' }, g), body = mk('polygon', { class: 'body' }, g), facets = mk('path', { class: 'facet' }, g);
    const lb = o.labels ? (o.labels === true ? L : o.labels) : '', vs = [], ts = [];
    pts.forEach((p, i) => { if (kind !== 'target' && kind !== 'trail') vs.push(mk('circle', { r: 6, class: 'vx' }, g)); if (lb) { const t = mk('text', { class: 'vl' }, g); t.textContent = lb[i] + (o.prime || ''); ts.push(t); } });
    const h = {
      el: g, pts,
      set(q) {
        h.pts = q; const s = P(q), c = TR.geo.centroid(q);
        glow.setAttribute('points', s); body.setAttribute('points', s);
        facets.setAttribute('d', q.map(p => `M${X(c[0])} ${Y(c[1])}L${X(p[0])} ${Y(p[1])}`).join(''));
        q.forEach((p, i) => {
          if (vs[i]) { vs[i].setAttribute('cx', X(p[0])); vs[i].setAttribute('cy', Y(p[1])); }
          if (ts[i]) { const d = TR.geo.dist(p, c) || 1; ts[i].setAttribute('x', X(p[0] + (p[0] - c[0]) / d * .62)); ts[i].setAttribute('y', Y(p[1] + (p[1] - c[1]) / d * .62) + 8); }
        });
        return h;
      },
      show(v) { g.style.display = v ? '' : 'none'; return h; },
      cls(c, v) { g.classList.toggle(c, v); return h; },
      remove() { g.remove(); }
    };
    return h.set(pts);
  }
  /* garis pantulan; T = {t:'M', l, k}. Kelas .mirror */
  function mirror(T, o = {}) {
    const g = mk('g', { class: 'mirror ' + (o.cls || '') }, lay[o.layer || 'under']);
    const hit = mk('line', { class: 'hit' }, g), a = mk('line', { class: 'm0' }, g), b = mk('line', { class: 'm1' }, g), t = mk('text', { class: 'ml' }, g);
    const h = {
      el: g, T,
      set(T) {
        h.T = T; const [A, B, C] = TR.geo.lineOf(T), n = A * A + B * B, p = [A * C / n, B * C / n], d = [-B, A], ts = [];
        [0, 1].forEach(i => { if (d[i]) [-R, R].forEach(e => { const s = (e - p[i]) / d[i], q = [p[0] + s * d[0], p[1] + s * d[1]]; if (Math.abs(q[0]) <= R + 1e-9 && Math.abs(q[1]) <= R + 1e-9) ts.push(q); }); });
        ts.sort((u, v) => u[1] - v[1] || v[0] - u[0]); const [u, v] = [ts[0], ts[ts.length - 1]];
        [hit, a, b].forEach(e => { e.setAttribute('x1', X(u[0])); e.setAttribute('y1', Y(u[1])); e.setAttribute('x2', X(v[0])); e.setAttribute('y2', Y(v[1])); });
        t.textContent = TR.txt.line(T).replace('garis ', '');
        // label di dalam pentas, dekat hujung garis
        const tl = T.l, k = T.k || 0;
        const L = tl === 'x' || tl === 'y=k' ? [R - .2, (tl === 'x' ? 0 : k) + (k > R - 1 ? -.75 : .35), 'end'] : tl === 'y' || tl === 'x=k' ? [(tl === 'y' ? 0 : k) + (k > R - 3 ? -.25 : .25), R - .55, k > R - 3 ? 'end' : 'start'] : tl === 'y=x' ? [R - 1.1, R - .5, 'end'] : [-R + 1.1, R - .5, 'start'];
        t.setAttribute('x', X(L[0])); t.setAttribute('y', Y(L[1])); t.style.textAnchor = L[2];
        return h;
      },
      show(v) { g.style.display = v ? '' : 'none'; return h; }, remove() { g.remove(); }
    };
    return h.set(T);
  }
  /* anak panah vektor dari p ke q */
  function arrow(p, q, o = {}) {
    const g = mk('g', { class: 'arrow ' + (o.cls || '') }, lay[o.layer || 'over']), l0 = mk('line', { class: 'a0' }, g), l1 = mk('line', { class: 'a1' }, g), hd = mk('path', { class: 'ah' }, g);
    const h = {
      el: g,
      set(p, q) {
        h.p = p; h.q = q; const x1 = X(p[0]), y1 = Y(p[1]), x2 = X(q[0]), y2 = Y(q[1]), d = Math.hypot(x2 - x1, y2 - y1);
        g.style.visibility = d < 1 ? 'hidden' : ''; if (d < 1) return h;
        const a = Math.atan2(y2 - y1, x2 - x1), s = Math.min(22, d * .6), bx = x2 - Math.cos(a) * s * .8, by = y2 - Math.sin(a) * s * .8;
        [l0, l1].forEach(e => { e.setAttribute('x1', x1); e.setAttribute('y1', y1); e.setAttribute('x2', bx); e.setAttribute('y2', by); });
        const w = r => [x2 - Math.cos(a + r) * s, y2 - Math.sin(a + r) * s]; const [m, k] = [w(.42), w(-.42)];
        hd.setAttribute('d', `M${x2} ${y2}L${m[0]} ${m[1]}L${bx} ${by}L${k[0]} ${k[1]}Z`); return h;
      },
      show(v) { g.style.display = v ? '' : 'none'; return h; }, remove() { g.remove(); }
    };
    return h.set(p, q);
  }
  /* pemegang/titik: r unit svg; ada kawasan sentuh besar */
  function dot(p, o = {}) {
    const g = mk('g', { class: 'dot ' + (o.cls || '') }, lay[o.layer || 'over']);
    mk('circle', { r: o.hit || 42, class: 'hit' }, g); mk('circle', { r: (o.r || 9) + 7, class: 'd0' }, g); mk('circle', { r: o.r || 9, class: 'd1' }, g);
    let t; if (o.label) { t = mk('text', { class: 'dl', y: -24 }, g); t.textContent = o.label; }
    const h = { el: g, set(p) { h.p = p; g.setAttribute('transform', `translate(${X(p[0])} ${Y(p[1])})`); return h; }, text(s) { if (t) t.textContent = s; return h; }, show(v) { g.style.display = v ? '' : 'none'; return h; }, remove() { g.remove(); } };
    return h.set(p);
  }
  /* garis putus-putus / panduan */
  function seg(p, q, o = {}) {
    const e = mk('line', { class: 'seg ' + (o.cls || '') }, lay[o.layer || 'guide']);
    const h = { el: e, set(p, q) { e.setAttribute('x1', X(p[0])); e.setAttribute('y1', Y(p[1])); e.setAttribute('x2', X(q[0])); e.setAttribute('y2', Y(q[1])); return h; }, show(v) { e.style.display = v ? '' : 'none'; return h; }, remove() { e.remove(); } };
    return h.set(p, q);
  }
  /* lengkok sudut dari titik p mengelilingi pusat c sebanyak deg (positif = lawan arah jam) */
  function arc(c, p, deg, o = {}) {
    const e = mk('path', { class: 'arc ' + (o.cls || '') }, lay[o.layer || 'guide']);
    const h = {
      el: e, set(c, p, deg) {
        const r = Math.hypot(p[0] - c[0], p[1] - c[1]), a = Math.atan2(p[1] - c[1], p[0] - c[0]), N = Math.max(2, Math.ceil(Math.abs(deg) / 5)), q = [];
        for (let i = 0; i <= N; i++) { const t = a + deg * Math.PI / 180 * i / N; q.push(X(c[0] + r * Math.cos(t)).toFixed(1) + ' ' + Y(c[1] + r * Math.sin(t)).toFixed(1)); }
        e.setAttribute('d', 'M' + q.join('L')); return h;
      }, show(v) { e.style.display = v ? '' : 'none'; return h; }, remove() { e.remove(); }
    };
    return h.set(c, p, deg);
  }
  const wall = pts => { const g = mk('g', { class: 'wall' }, lay.walls); mk('polygon', { points: P(pts), class: 'w0' }, g); mk('polygon', { points: P(pts), class: 'w1' }, g); return { el: g, pts, remove() { g.remove(); } }; };
  const orb = p => { const g = mk('g', { class: 'orb', transform: `translate(${X(p[0])} ${Y(p[1])})` }, lay.walls); mk('circle', { r: 20, class: 'o0' }, g); mk('path', { d: 'M0-13L10 0 0 13-10 0Z', class: 'o1' }, g); return { el: g, p, take() { g.classList.add('taken'); }, reset() { g.classList.remove('taken'); }, remove() { g.remove(); } }; };

  const world = ev => { const r = svg.getBoundingClientRect(), k = W / r.width; return [(ev.clientX - r.left) * k / U - R - PAD, R + PAD - (ev.clientY - r.top) * k / U]; };
  const snap = (p, s = 1) => p.map(v => Math.max(-R, Math.min(R, TR.geo.clean(Math.round(v / s) * s))));
  /* seret: cb.start(p) cb.move(p, delta) cb.end(p, delta, moved); p koordinat dunia mentah. Pulangkan false pada start untuk batalkan. */
  function onDrag(el, cb) {
    el.classList.add('drag');
    const down = ev => {
      if (dead || ev.isPrimary === false || (ev.button && ev.button !== 0)) return; const p0 = world(ev);
      if (cb.start && cb.start(p0) === false) return;
      ev.preventDefault(); ev.stopPropagation(); let moved = false; const id = ev.pointerId;
      try { svg.setPointerCapture(id); } catch (e) { }
      el.classList.add('dragging');
      const d = p => [p[0] - p0[0], p[1] - p0[1]];
      const mv = e => { if (e.pointerId !== id) return; const p = world(e); if (Math.hypot(...d(p)) > .2) moved = true; cb.move && cb.move(p, d(p)); };
      const up = e => { if (e.pointerId !== id) return; svg.removeEventListener('pointermove', mv); svg.removeEventListener('pointerup', up); svg.removeEventListener('pointercancel', up); el.classList.remove('dragging'); const p = world(e); cb.end && cb.end(p, d(p), moved); };
      svg.addEventListener('pointermove', mv); svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    };
    el.addEventListener('pointerdown', down); return () => el.removeEventListener('pointerdown', down);
  }
  /* ketik di mana-mana pada grid (bukan pada benda yang boleh diseret); cb(p dibundarkan ke titik grid) */
  function onTap(cb) { const f = ev => { if (!dead && ev.isPrimary !== false) cb(snap(world(ev))); }; svg.addEventListener('pointerdown', f); return () => svg.removeEventListener('pointerdown', f); }

  /* tween: fn(f 0..1 sudah dilicinkan). Janji selesai; berhenti jika pentas dibuang */
  function tween(ms, fn) {
    return new Promise(res => {
      if (TR.reduced() || ms <= 0) { fn(1); return res(); }
      const t0 = performance.now(), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const f = t => { if (dead) return; const k = Math.min(1, Math.max(0, (t - t0) / ms)); fn(k >= 1 ? 1 : ease(k)); k < 1 ? requestAnimationFrame(f) : res(); };
      requestAnimationFrame(f);
    });
  }
  const wait = ms => new Promise(r => { const t = setTimeout(() => dead || r(), ms); off.push(() => clearTimeout(t)); });
  /* gerakkan poligon h daripada pts melalui T */
  const run = (h, pts, T, ms = 800) => tween(ms, f => h.set(TR.geo.partial(T, pts, f)));
  function burst(p, n = 22) {
    if (TR.reduced()) return; const g = mk('g', { transform: `translate(${X(p[0])} ${Y(p[1])})` }, lay.fx), a = [];
    const ring = mk('circle', { r: 10, class: 'ring' }, g);
    for (let i = 0; i < n; i++) a.push({ e: mk('path', { d: 'M0-9L7 7-7 5Z', class: 'sh s' + i % 3 }, g), t: i / n * 6.283 + Math.random() * .4, d: 90 + Math.random() * 150, r: Math.random() * 540 });
    tween(1000, f => { ring.setAttribute('r', 10 + 190 * f); ring.style.opacity = 1 - f; a.forEach(s => { s.e.setAttribute('transform', `translate(${Math.cos(s.t) * s.d * f} ${Math.sin(s.t) * s.d * f}) rotate(${s.r * f}) scale(${1.3 - f})`); s.e.style.opacity = 1 - f * f; }); }).then(() => g.remove());
  }
  const shake = () => { svg.classList.remove('shake'); void svg.getBoundingClientRect(); svg.classList.add('shake'); };
  return { svg, R, U, X, Y, mk, lay, poly, mirror, arrow, dot, seg, arc, wall, orb, world, snap, onDrag, onTap, tween, wait, run, burst, shake, get dead() { return dead; }, destroy() { dead = true; off.forEach(f => f()); svg.remove(); } };
};
