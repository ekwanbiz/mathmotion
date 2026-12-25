/* Portal Shift: pemain tidak menyentuh objek. Dia membina rantaian portal, kemudian melancarkan. */
(() => {
  const TR = globalThis.TR, G = TR.geo, L = 'ABCDEFGH', at = (s, x, y) => s.map(p => [p[0] + x, p[1] + y]);
  TR.modules = TR.modules || {};

  /* ---------- peraturan tulen, dikongsi oleh simulate dan UI ----------
     portals: [T + {free:1 jika kedudukan/vektor boleh dilaras}]. rantaian: [{i, v|k|c}] ikut urutan laluan.
     tenaga = bilangan portal dalam rantaian + bilangan pelancaran gagal */
  const fill = (m, a) => { const p = m.portals[a.i], T = { ...p }; delete T.free; if (p.free) ['v', 'k', 'c'].forEach(n => { if (a[n] != null) T[n] = a[n]; }); return T; };
  const edge = (P, p) => P.some((a, i) => { const b = P[(i + 1) % P.length]; return Math.abs(G.dist(a, p) + G.dist(p, b) - G.dist(a, b)) < 1e-6; });
  const holds = (P, p) => G.inside(P, p) || edge(P, p);
  function trace(m, chain) { // hanya kedudukan mendarat yang diuji; objek melompat antara portal
    const steps = [], got = [], seen = []; let P = m.obj, err = null;
    for (const a of chain) {
      if (!m.portals[a.i] || seen.includes(a.i)) return { ok: false, steps, got, end: P, why: 'portal' }; seen.push(a.i);
      const T = fill(m, a), Q = G.apply(T, P), o = Q.findIndex(p => p.some(v => Math.abs(v) > m.R)), s = { i: a.i, T, P, Q, orbs: [] };
      if (o >= 0) { s.err = 'luar'; s.o = o; } else if ((m.walls || []).some(w => G.overlap(Q, w))) s.err = 'zon';
      if (!s.err && !err) (m.orbs || []).forEach((p, j) => { if (!got.includes(j) && holds(Q, p)) { got.push(j); s.orbs.push(j); } });
      if (s.err && !err) err = { ...s, n: steps.length + 1 }; steps.push(s); P = Q;
    }
    const why = err ? err.err : !m.goal || !G.same(P, m.goal) ? 'dok' : got.length < (m.orbs || []).length ? 'orb' : '';
    return { ok: !why, steps, got, end: P, err, why };
  }
  function simulate(m, launches) { // setiap tindakan = satu pelancaran (satu rantaian)
    let fails = 0, why = 'tiada rantaian';
    for (const c of launches) { const r = trace(m, c); if (r.ok) return { ok: true, used: fails + c.length }; fails++; why = r.why; }
    return { ok: false, used: fails, why };
  }

  /* ---------- misi (setiap penyelesaian misi 3 hingga 6 unik, disahkan dengan carian menyeluruh) ---------- */
  const o1 = [[-6, -5], [-3, -5], [-6, -3]], o2 = [[2, 2], [5, 2], [4, 5], [2, 4]];
  const missions = [
    { title: 'Gerbang Pertama', par: 2, obj: o1, goal: G.chain([{ t: 'M', l: 'y' }, { t: 'T', v: [-2, 8] }], o1), portals: [{ t: 'M', l: 'y' }, { t: 'T', v: [1, 1], free: 1 }],
      brief: 'Pasang dua portal dan laras <b>vektor</b>. Setiap portal dan setiap pelancaran gagal guna 1 tenaga.',
      hint: 'Pasang cermin dahulu dan lihat imej 1. Kemudian kira petak dari A pada imej itu ke A pada dok: berapa ke kiri dan berapa ke atas?', solution: [[{ i: 0 }, { i: 1, v: [-2, 8] }]] },
    { title: 'Cermin Terapung', par: 2, obj: o2, goal: G.chain([{ t: 'M', l: 'x=k', k: 1 }, { t: 'T', v: [-3, -6] }], o2), portals: [{ t: 'T', v: [-3, -6] }, { t: 'M', l: 'x=k', k: 4, free: 1 }],
      brief: 'Vektor sudah dikunci. Seret <b>cermin x = k</b> supaya imej akhir berlabuh pada dok emas.',
      hint: 'Pasang portal translasi dahulu. Cermin mesti berada tepat di tengah-tengah antara A pada imej 1 dengan A pada dok.', solution: [[{ i: 0 }, { i: 1, k: -2 }]] },
    { title: 'Susunan Kunci', par: 3, obj: [[-5, -4], [-2, -4], [-5, -2]], goal: [[1, -2], [1, 1], [3, -2]], portals: [{ t: 'T', v: [5, 5] }, { t: 'R', c: [0, 0], d: 90, dir: 'ikut' }, { t: 'M', l: 'x=k', k: -3, free: 1 }], walls: [[[0, 2], [1, 3], [3, 3], [4, 2], [3, 1], [1, 1]]],
      brief: '<b>Urutan</b> portal menentukan hasil. Imej tidak boleh mendarat di zon merah.',
      hint: 'Fikir dari belakang. Jika translasi ialah portal terakhir, imej 2 mesti berada 5 ke kiri dan 5 ke bawah dari dok. Cermin perlu digunakan sebelum putaran.', solution: [[{ i: 2, k: 1 }, { i: 1 }, { i: 0 }]] },
    { title: 'Teras Berpusing', par: 3, obj: [[-4, 4], [-1, 4], [-2, 6], [-4, 6]], goal: [[2, -1], [2, -4], [0, -3], [0, -1]], orbs: [[2, 3], [-2, 3]], portals: [{ t: 'R', c: [0, 0], d: 90, dir: 'lawan', free: 1 }, { t: 'M', l: 'y' }, { t: 'T', v: [5, -2] }],
      brief: 'Tentukan urutan dan letakkan <b>pusat putaran</b>. Imej mesti mendarat di atas kedua-dua orb.',
      hint: 'Dua orb itu ialah pantulan antara satu sama lain pada paksi-y. Gunakan portal lain untuk sampai ke orb kanan dahulu. Putaran digunakan paling akhir.', solution: [[{ i: 2 }, { i: 1 }, { i: 0, c: [2, 2] }]] },
    { title: 'Kabus Nexus', par: 3, fog: 1, up: 1, obj: [[0, -6], [3, -6], [0, -4]], goal: [[0, 4], [3, 4], [0, 2]], orbs: [[5, -3]], walls: [[[-5, 2], [-4, 3], [-3, 2], [-4, 1]]], portals: [{ t: 'M', l: 'x=k', k: -2, free: 1 }, { t: 'R', c: [0, 0], d: 180, dir: 'lawan' }, { t: 'T', v: [4, 2] }],
      brief: 'Hanya <b>imej portal pertama</b> kelihatan. Kira koordinat imej lain sendiri.',
      hint: 'Orb menentukan portal pertama. Kemudian fikir dari belakang: putaran 180° pada O menukar (x, y) kepada (−x, −y), jadi sebelum putaran A mesti berada di (0, −4).', solution: [[{ i: 2 }, { i: 0, k: 2 }, { i: 1 }]] },
    { title: 'Pintu Akhir', par: 3, fog: 1, obj: [[1, 0], [3, 0], [1, 3]], goal: [[-6, 1], [-6, -1], [-3, 1]], orbs: [[0, -5]], walls: [[[4, 4], [5, 5], [6, 4], [6, 3], [5, 2], [4, 3]], [[-6, 6], [-5, 7], [-4, 6], [-4, 5], [-5, 4], [-6, 5]]],
      portals: [{ t: 'R', c: [0, 0], d: 90, dir: 'ikut', free: 1 }, { t: 'M', l: 'y=x' }, { t: 'M', l: 'x=k', k: 3, free: 1 }, { t: 'T', v: [-4, -6] }],
      brief: 'Satu portal di sini <b>palsu</b>. Rancang dengan koordinat sebelum melancarkan.',
      hint: 'Orientasi dok sama dengan objek, jadi bilangan cermin mesti genap. Pantulan pada y = x menukar (x, y) kepada (y, x). Jika itu portal terakhir, A sebelumnya di (1, −6).', solution: [[{ i: 3 }, { i: 2, k: -1 }, { i: 1 }]] }
  ].map((q, i) => ({ id: 'portal-' + (i + 1), R: 7, unit: 'tenaga', ...q }));

  /* ---------- rupa portal ---------- */
  const HEX = r => [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3 + Math.PI / 6; return (r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1); }).join(' ');
  const turn = T => T.t === 'T' ? `rotate(${-Math.atan2(T.v[1], T.v[0]) * 180 / Math.PI})` : T.t === 'R' ? (T.dir === 'ikut' ? '' : 'scale(-1 1)') : `rotate(${{ x: 90, 'y=k': 90, 'y=x': 45, 'y=-x': -45 }[T.l] || 0})`;
  const MARK = { T: '<path d="M-11 0H10M3-7L11 0 3 7"/>', M: '<path d="M0-14V14"/><path class="f" d="M-4-7V7H-13zM4-7V7H13z"/>', R: '<path d="M-9 5A10.300 10.300 0 1 1 5 9M11.900 9.700L5 9 8.100 2.700"/><circle r="2.500" class="f"/>' };
  const glyph = T => `<g transform="${turn(T)}">${MARK[T.t]}</g>`;
  const icon = T => `<svg class="hx t-${T.t}" viewBox="-30 -30 60 60" aria-hidden="true"><polygon points="${HEX(27)}"/>${glyph(T)}</svg>`;
  const ln = T => TR.txt.line(T).replace('garis ', '');
  const spin = P => G.area(P) > 0 ? 'lawan arah jam' : 'ikut arah jam';
  const curl = (d, dir) => `${d}°` + (d === 180 ? '' : `<svg class="cu" viewBox="-16 -16 32 32" aria-hidden="true">${glyph({ t: 'R', dir })}</svg>`);

  function nexus(S, m) { // ruang nexus: gelang heksagon berpusat di O, nod cahaya, kabus
    const { mk, lay, X, Y, U, R } = S, g = mk('g', { class: 'nx' }), c = `translate(${X(0)} ${Y(0)})`; lay.grid.prepend(g);
    const e = R + .5, n = 2.2, path = P => 'M' + P.map(p => X(p[0]) + ' ' + Y(p[1])).join('L');
    const rim = path([[-e, e - n], [-e + n * .6, e], [e - n * .6, e], [e, e - n], [e, -e + n], [e - n * .6, -e], [-e + n * .6, -e], [-e, -e + n]]) + 'Z'; mk('path', { class: 'fl', d: rim }, g);
    [7.4, 5.1, 2.8].forEach((r, i) => mk('polygon', { points: HEX(r * U), transform: c, class: 'rg r' + i }, g));
    mk('path', { class: 'sp', transform: c, d: [30, 90, 150, 210, 270, 330].map(a => { const q = r => (Math.cos(a * Math.PI / 180) * r * U).toFixed(1) + ' ' + (Math.sin(a * Math.PI / 180) * r * U).toFixed(1); return `M${q(2.8)}L${q(5.1)}`; }).join('') }, g);
    if (m.fog) {
      const df = mk('defs', {}, S.svg), gr = mk('radialGradient', { id: 'pt-fog' }, df), fg = mk('g', { 'clip-path': 'url(#pt-rim)' }, lay.under); mk('path', { d: rim }, mk('clipPath', { id: 'pt-rim' }, df)); mk('stop', { offset: 0, 'stop-color': '#b4abe6', 'stop-opacity': .42 }, gr); mk('stop', { offset: 1, 'stop-color': '#b4abe6', 'stop-opacity': 0 }, gr);
      [[-4, 4, 5, 2.2], [4, 1.500, 5.500, 2.400], [-3, -3, 6, 2.500], [3.500, -5, 5, 2], [1, 5.500, 5, 1.900]].forEach((f, i) => mk('ellipse', { cx: X(f[0]), cy: Y(f[1]), rx: f[2] * U, ry: f[3] * U, fill: 'url(#pt-fog)', class: 'fog f' + i % 2 }, fg));
    }
  }

  function start(ctx, m) {
    const S = ctx.stage, R = m.R, U = TR.ui, x = TR.txt, el = TR.el, free = ctx.free, max = 4;
    let ps = m.portals.map(p => ({ ...p })), seq = free ? ps.map((_, i) => i) : [], obj0 = m.obj, sel = 0, who = -1, busy = false, fails = 0, views = [], tiles = [], key = '', ups = []; const hist = [];
    const cfg = () => ({ ...m, obj: obj0, portals: ps }), chain = () => seq.map(i => ({ ...ps[i], i })), look = () => trace(cfg(), chain());
    nexus(S, m); S.svg.style.overflow = 'hidden';
    (m.walls || []).forEach(S.wall); const orbs = (m.orbs || []).map(S.orb); if (m.goal) S.poly(m.goal, { kind: 'target', labels: true });
    const ghosts = Array.from({ length: max }, (_, i) => ({ p: S.poly(m.obj, { kind: 'ghost', labels: true, prime: '′' }), n: S.mk('text', { class: 'gn' }, S.lay.guide) }));
    const obj = S.poly(obj0, { kind: 'obj', labels: true });

    /* ---- sejarah susun atur ---- */
    const snap = () => JSON.stringify([seq, ps, obj0]);
    const push = s => { if (s !== snap()) { hist.push(s); return true; } };
    const act = fn => { if (busy || ctx.ended) return draw(); const s = snap(); fn(); if (push(s)) ctx.sfx('tick'); draw(); };
    function undo() { if (busy || ctx.ended || !hist.length) return; [seq, ps, obj0] = JSON.parse(hist.pop()); if (free && typeof sel === 'number' && !ps[sel]) sel = 'obj'; ctx.sfx('pick'); build(); draw(); }

    /* ---- mengubah portal ---- */
    const cl = (n, a = R) => Math.max(-a, Math.min(a, Math.round(n))) + 0;
    const put = (i, j) => { const n = seq.filter(k => k !== i); if (j <= n.length) n.splice(j, 0, i); seq = n; }; // j melebihi rantaian = simpan
    function tune(i, p) { const T = ps[i]; if (!T.free) return; if (T.t === 'M' && T.k != null) T.k = cl(p[T.l === 'x=k' ? 0 : 1]); if (T.t === 'R') T.c = p.map(n => cl(n)); }
    const label = T => T.t === 'T' ? x.vec(...T.v) : T.t === 'M' ? ln(T) : curl(T.d, T.dir);

    /* ---- portal di papan ---- */
    function gate(i) {
      const T = ps[i], g = S.mk('g', { class: `gate t-${T.t}${T.free ? '' : ' fix'}` }, S.lay.over), a = T.t === 'T' && S.arrow([0, 0], [1, 1]), mm = T.t === 'M' && S.mirror(T), arms = T.t === 'R' && [0, 1].map(() => S.seg([0, 0], [0, 0], { cls: 'arm' })), arc = T.t === 'R' && S.arc([0, 0], [1, 0], 90, { cls: 'sw' }), tip = T.t === 'T' && T.free && S.dot([0, 0], { cls: 'tip', r: 7, hit: 40 });
      S.lay.over.append(g); g.innerHTML = `<circle r="44" class="hit"/><polygon class="ho" points="${HEX(33)}"/><polygon class="hi" points="${HEX(26)}"/><g class="mk"></g><text x="27" y="-18"></text>`;
      const kids = [mm, a, arc, tip, ...(arms || [])].filter(Boolean), v = {
        g,
        show(on) { g.style.display = on ? '' : 'none'; kids.forEach(k => k.show(on)); },
        set(s, n) { // s = langkah dalam jejak
          const T = ps[i]; let p; g.querySelector('.mk').innerHTML = glyph(T); g.querySelector('text').textContent = n || '';
          if (a) { const [f, t] = [s.P[0], s.Q[0]]; a.set(f, t); const in_ = q => q.map(n => Math.max(-R - .1, Math.min(R + .1, n))); tip && tip.set(in_(t)); p = in_([(f[0] + t[0]) / 2, (f[1] + t[1]) / 2]); }
          if (mm) { mm.set(T); const e = -R + .45; const f = m.up ? -e : e; const ml = mm.el.querySelector('.ml'); if (m.up) ml.setAttribute('y', S.Y(R - 1.7)); if (T.k == null && T.l.length > 1) { const w = T.l === 'y=x' ? -1 : 1; ml.setAttribute('x', S.X(w * (R - 1.7))); ml.setAttribute('y', S.Y(-R + .55)); ml.style.textAnchor = w < 0 ? 'start' : 'end'; } p = { 'x=k': [T.k, f], y: [0, f], 'y=k': [e, T.k], x: [e, 0], 'y=x': [e + .3, e + .3], 'y=-x': [-e - .3, e + .3] }[T.l]; }
          if (arc) { p = T.c; arc.set(p, s.P[0], G.signed(T)); arms[0].set(p, s.P[0]); arms[1].set(p, s.Q[0]); [arc, ...arms].forEach(k => k.show(!v.bare)); }
          v.at = p; g.setAttribute('transform', `translate(${S.X(p[0])} ${S.Y(p[1])})`);
        },
        cls(c, on) { g.classList.toggle(c, on); mm && mm.el.classList.toggle(c, on); },
        remove() { g.remove(); kids.forEach(k => k.remove()); }
      };
      let s0, v0, told; const grab = h => h && S.onDrag(h, {
        start() { if (busy || ctx.ended) return false; sel = i; s0 = snap(); v0 = ps[i].v; told = false; ctx.sfx('pick'); draw(); },
        move(p, d) {
          if (busy || !ps[i]) return; const b = JSON.stringify(ps[i]);
          if (!ps[i].free || ps[i].l && ps[i].k == null) { if (!told && Math.hypot(...d) > .6) { told = true; ctx.toast('Portal ini tetap. Hanya urutannya boleh diubah.'); } return; }
          if (v0) ps[i].v = [0, 1].map(k => cl(v0[k] + d[k], 2 * R)); else tune(i, p);
          if (b !== JSON.stringify(ps[i])) { ctx.sfx('tick'); draw(); }
        }, end() { push(s0); draw(); }
      });
      grab(g); grab(tip && tip.el); grab(mm && mm.el); return v;
    }

    /* ---- rel urutan ---- */
    const rail = el('div', 'rail'), order = () => [...seq, ...ps.map((p, i) => i).filter(i => ps[i] && !seq.includes(i))];
    function tile(i) {
      const b = U.btn('', 'tile', () => { if (b.skip) { b.skip = false; return; } if (busy || ctx.ended) return; const on = seq.includes(i); sel = i; on ? (ctx.sfx('tick'), draw()) : act(() => put(i, seq.length)); });
      b.addEventListener('pointerdown', e => {
        b.skip = false; if (busy || ctx.ended || e.button) return; const x0 = e.clientX, y0 = e.clientY, s0 = snap(), q0 = [...seq], id = e.pointerId; let live = false;
        const mv = e => {
          if (e.pointerId !== id) return; if (busy || !ps[i]) return up(e);
          if (!live) { if (Math.hypot(e.clientX - x0, e.clientY - y0) < 8) return; live = true; sel = i; try { b.setPointerCapture(id); } catch (_) { } b.classList.add('lift'); }
          const q = S.svg.getBoundingClientRect(), was = snap();
          if (e.clientX > q.left && e.clientX < q.right && e.clientY > q.top && e.clientY < q.bottom) { seq = q0.includes(i) ? [...q0] : [...q0, i]; tune(i, S.snap(S.world(e))); b.classList.add('over'); }
          else {
            b.classList.remove('over'); const r = rail.getBoundingClientRect(), n = rail.children.length, w = r.width / n, z = free ? 1 : 0, j = Math.max(0, Math.min(order().length - 1, Math.floor((e.clientX - r.left) / w) - z));
            if (Math.abs(e.clientY - r.top - r.height / 2) < r.height * .65) { if (order().indexOf(i) !== j) put(i, free ? Math.min(j, seq.length - 1) : j); }
          }
          if (was !== snap()) { ctx.sfx('tick'); draw(); }
          const r = rail.getBoundingClientRect(), w = r.width / rail.children.length, k = order().indexOf(i) + (free ? 1 : 0); b.style.transform = `translate(${e.clientX - r.left - w * (k + .5)}px,${e.clientY - r.top - r.height / 2}px)`;
        };
        const up = e => { if (e.pointerId !== id) return; ['pointermove', 'pointerup', 'pointercancel'].forEach((n, k) => removeEventListener(n, k ? up : mv)); b.classList.remove('lift', 'over'); b.style.transform = ''; if (live) { b.skip = true; setTimeout(() => b.skip = false, 60); push(s0); if (ps[i]) draw(); } };
        addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
      });
      return b;
    }
    const oT = free && U.btn('<svg class="hx" viewBox="-30 -30 60 60" aria-hidden="true"><path class="ob" d="M-16 14L18 10-6-18z"/></svg><span>Objek</span>', 'tile ot', () => { if (busy) return; sel = 'obj'; ctx.sfx('tick'); draw(); });
    const aT = free && U.btn(TR.icon('plus') + '<span>Portal</span>', 'tile add', () => { if (busy) return; sel = 'add'; ctx.sfx('tick'); draw(); });
    function build() { views.forEach(v => v && v.remove()); views = ps.map((p, i) => p && gate(i)); tiles = ps.map((p, i) => p && tile(i)); rail.replaceChildren(...[oT, ...tiles, ps.filter(Boolean).length < max && aT].filter(Boolean)); key = ''; }

    /* ---- panel kawalan ---- */
    const ra = el('div', 'ra'), nm = el('span', 'nm'), mvB = (d, ic, t) => { const b = U.btn(TR.icon(ic), 'mvb', () => act(() => { const j = seq.indexOf(sel) + d; if (j >= 0 && j < seq.length) put(sel, j); })); b.setAttribute('aria-label', t); return b; };
    const bl = mvB(-1, 'back', 'Awalkan portal'), br = mvB(1, 'next', 'Lewatkan portal'), bt = U.btn('', 'mvb tx', () => act(() => {
      if (!free) return put(sel, seq.includes(sel) ? 99 : seq.length); const i = sel; seq = seq.filter(k => k !== i); ps[i] = null; sel = seq.length ? seq[seq.length - 1] : 'add'; build();
    })); const msg = el('span', 'st'), tx = el('div', 'tx2'); tx.append(nm, msg); ra.append(tx, bl, br, bt);
    const rb = el('div', 'rb'), tb = U.coords(), hd = tb.el.querySelector('.ch .c-img');
    ctx.panel.append(rail, ra, rb, tb.el); build();
    const go = U.btn('Aktifkan', 'pri', () => launch()), un = U.btn(TR.icon('undo') + 'Undur', 'sec', () => undo()); ctx.actions.append(go, un);

    const pair = (a, b) => { const w = el('div', 'xy'); w.append(a.el, b.el); rb.append(w); };
    const two = (names, lim, get, set) => { const s = [0, 1].map(k => U.stepper(names[k], 0, { min: -lim, max: lim }, n => act(() => set(k, n)))); pair(...s); ups.push(() => s.forEach((q, k) => q.set(get()[k]))); };
    const move = P => { if (P.every(p => p.every(c => Math.abs(c) <= R)) && Math.abs(G.area(P)) >= 1) obj0 = P; };
    const ADD = [['T', 'Vektor', { t: 'T', v: [3, 2] }], ['x', 'x = k', { t: 'M', l: 'x=k', k: 1 }], ['y', 'y = k', { t: 'M', l: 'y=k', k: -1 }], ['d', 'y = x', { t: 'M', l: 'y=x' }], ['e', 'y = −x', { t: 'M', l: 'y=-x' }], ['R', 'Putaran', { t: 'R', c: [0, 0], d: 90, dir: 'lawan' }]];
    function controls() { // bina semula hanya apabila jenis kawalan berubah
      const T = ps[sel], on = seq.includes(sel), k = [sel, on, T && T.t].join(); if (k !== key) {
        key = k; ups = []; rb.replaceChildren(); const note = t => rb.append(el('p', 'nt', t));
        if (sel === 'add') { const s = U.seg('Jenis portal', ADD.map(a => [a[0], a[1]]), null, v => act(() => { let i = ps.findIndex(p => !p); if (i < 0) i = ps.length; ps[i] = { ...JSON.parse(JSON.stringify(ADD.find(a => a[0] === v)[2])), free: 1 }; seq.push(i); sel = i; build(); })); rb.append(s.el); }
        else if (sel === 'obj') {
          two(['x', 'y'], R, () => obj0[Math.max(0, who)], (a, n) => { const d = n - obj0[Math.max(0, who)][a]; move(obj0.map((p, i) => who < 0 || i === who ? p.map((c, j) => j === a ? c + d : c) : p)); });
          const s = U.seg('Bahagian objek', [[-1, 'Semua'], ...obj0.map((_, i) => [i, 'Bucu ' + L[i]])], who, n => { who = n; draw(); }); rb.append(s.el); ups.push(() => s.set(who));
        }
        else if (!on) note('Ketik portal untuk memasangnya, atau seret ke papan.');
        else if (!T.free || T.t === 'M' && T.k == null) note(T.free ? 'Garis pantulan ini tetap. Ubah urutannya dalam rantaian.' : `${T.t === 'R' ? 'Pusat ' + x.co(T.c) + ' sudah tetap.' : 'Portal ini tetap.'} Hanya urutannya boleh diubah.`);
        else if (T.t === 'T') two(['a', 'b'], 2 * R, () => ps[sel].v, (a, n) => ps[sel].v = ps[sel].v.map((c, j) => j === a ? n : c));
        else if (T.t === 'M') { const i = sel, s = U.stepper('Cermin ' + T.l[0] + ' =', T.k, { min: -R, max: R }, n => act(() => ps[i].k = n)); rb.append(s.el); ups.push(() => s.set(ps[i].k)); }
        else {
          two(['x', 'y'], R, () => ps[sel].c, (a, n) => ps[sel].c = ps[sel].c.map((c, j) => j === a ? n : c));
          if (free) { const s = U.seg('Sudut dan arah putaran', [[90, 'lawan'], [90, 'ikut'], [180, 'lawan'], [270, 'lawan'], [270, 'ikut']].map(([d, r]) => [d + r, curl(d, r), d === 180 ? '180 darjah' : `${d} darjah ${x.dir(r)}`]), '', v => act(() => { ps[sel].d = parseInt(v); ps[sel].dir = v.replace(/\d+/, ''); })); rb.append(s.el); ups.push(() => s.set(ps[sel].d + (ps[sel].d === 180 ? 'lawan' : ps[sel].dir))); }
        }
      }
      ups.forEach(f => f()); nm.innerHTML = T ? T.t === 'T' ? 'Translasi ' + x.vec(...T.v) : T.t === 'M' ? 'Pantulan pada ' + ln(T) : T.d === 180 ? 'Putaran 180°' : `Putaran ${T.d}° ${x.dir(T.dir)}` : sel === 'obj' ? 'Objek asal' : 'Tambah portal';
      const j = seq.indexOf(sel); [bl, br, bt].forEach(b => b.style.display = T ? '' : 'none'); bl.disabled = j <= 0; br.disabled = j < 0 || j === seq.length - 1; bt.textContent = free ? 'Buang' : on ? 'Simpan' : 'Pasang';
    }

    /* ---- lukis semua ---- */
    function draw() {
      const t = look(), n = seq.length, fog = m.fog, seen = fog ? 1 : n, P = fog ? (n ? t.steps[0].Q : null) : t.end;
      obj.set(obj0);
      ghosts.forEach((g, i) => {
        const s = t.steps[i], on = !!s && i < seen, last = i === n - 1 || fog; g.p.show(on); g.n.style.display = on && !last ? '' : 'none'; if (!on) return;
        g.p.set(s.Q).cls('bad', !!s.err).cls('mid', !last); const c = G.centroid(s.Q); g.n.textContent = i + 1; g.n.setAttribute('x', S.X(c[0])); g.n.setAttribute('y', S.Y(c[1]) + 9);
      });
      views.forEach((v, i) => {
        if (!v) return; const j = seq.indexOf(i), hide = j < 0 || ps[i].t === 'T' && j >= seen; v.bare = j >= seen; v.show(!hide); if (!hide) v.set(t.steps[j], j + 1); v.cls('sel', i === sel);
      });
      const od = order(); tiles.forEach((b, i) => {
        if (!b) return; const j = seq.indexOf(i), T = ps[i]; b.style.order = od.indexOf(i) + 1; b.classList.toggle('on', j >= 0); b.classList.toggle('sel', i === sel); b.classList.toggle('lk', j >= 0 && j < seq.length - 1); b.innerHTML = `<i class="no">${j < 0 ? '–' : j + 1}</i>${icon(T)}<span>${label(T)}</span>`;
        b.setAttribute('aria-label', (T.t === 'T' ? `Translasi vektor ${x.n(T.v[0])}, ${x.n(T.v[1])}` : x.name(T)) + (j < 0 ? ', belum dipasang' : ', portal ke-' + (j + 1)));
      });
      if (free) { aT.style.order = 9; oT.classList.toggle('sel', sel === 'obj'); aT.classList.toggle('sel', sel === 'add'); }
      controls(); orbs.forEach((o, i) => { o.reset(); o.el.classList.toggle('lit', fog ? !!(n && t.steps[0].orbs.includes(i)) : t.got.includes(i)); });
      const e = t.err && t.err.n <= seen && t.err; msg.className = 'st' + (e ? ' no' : t.ok && !fog ? ' ok' : '');
      msg.innerHTML = e ? `Imej ${e.n} ${e.err === 'luar' ? 'terkeluar dari papan' : 'jatuh di zon merah'}` : !n ? 'Rantaian kosong' : free ? same() : fog ? (n > 1 ? `Imej 2${n > 3 ? ' hingga ' : n > 2 ? ' dan ' : ''}${n > 2 ? n : ''} dalam kabus` : 'Imej portal pertama kelihatan') : t.ok ? 'Imej akhir tepat pada dok' : `Imej akhir selepas ${n} portal`;
      hd.textContent = fog && n > 1 ? 'Imej 1' : 'Imej'; tb.set(obj0, P); un.disabled = !hist.length; go.disabled = busy || !n; if (!free) ctx.moves(n + fails, 'tenaga');
    }
    const still = T => T.t === 'T' && !T.v[0] && !T.v[1];
    function same() { const T = G.identify(obj0, look().end); return !T ? G.area(obj0) * G.area(look().end) < 0 ? 'Orientasi songsang: tiada satu cermin dalam inventori yang setara' : 'Tiada portal tunggal dalam inventori yang setara' : still(T) ? 'Imej akhir kembali ke kedudukan objek asal' : 'Setara dengan <b>' + x.name(T) + '</b>'; }

    /* ---- pelancaran ---- */
    function reason(t) {
      const P = t.end, Q = m.goal; if (t.err) { const e = t.err; return e.err === 'luar' ? `Terhenti di portal ${e.n}: ${L[e.o]}′${x.co(e.Q[e.o])} berada di luar papan. Nilai x dan y mesti antara ${x.n(-R)} dan ${R}.` : `Terhenti di portal ${e.n}: imej mendarat di zon merah. Ubah urutan atau kedudukan portal.`; }
      if (t.why === 'orb') return 'Imej sampai ke dok, tetapi masih ada orb yang belum dikutip. Satu imej mesti mendarat di atasnya.';
      if (G.area(P) * G.area(Q) < 0) return `Orientasi imej ${spin(P)}, tetapi dok ${spin(Q)}. Bilangan pantulan mesti ${G.area(obj0) * G.area(Q) < 0 ? 'ganjil' : 'genap'}.`;
      const D = G.identify(P, Q); return D && D.t === 'T' ? `Imej menghadap arah yang betul, tetapi A′ di ${x.co(P[0])} dan dok A di ${x.co(Q[0])}.` : 'Orientasi sepadan, tetapi imej belum menghadap arah yang sama dengan dok. Semak putaran, cermin dan urutannya.';
    }
    const pulse = (p, c) => { const g = S.mk('polygon', { points: HEX(30), class: 'pulse t-' + c, transform: `translate(${S.X(p[0])} ${S.Y(p[1])})` }, S.lay.fx); S.tween(700, f => { g.setAttribute('points', HEX(30 + 95 * f)); g.style.opacity = 1 - f; }).then(() => g.remove()); };
    async function launch() {
      if (busy || ctx.ended || !seq.length) return; const t = look(), trails = [S.poly(obj0, { kind: 'trail' })]; busy = true; go.disabled = un.disabled = true; ctx.panel.classList.add('lock'); S.svg.classList.add('fly');
      ghosts.forEach(g => { g.p.show(false); g.n.style.display = 'none'; }); orbs.forEach(o => o.el.classList.remove('lit')); views.forEach(v => { if (v) { v.bare = true; v.cls('sel', false); } }); seq.forEach(i => ps[i].t === 'T' ? views[i].show(false) : views[i].set(t.steps[seq.indexOf(i)], seq.indexOf(i) + 1));
      for (let n = 0; n < t.steps.length; n++) {
        const s = t.steps[n], v = views[s.i], b = tiles[s.i]; v.bare = false; v.show(true); v.set(s, n + 1); v.cls('hot', true); b.classList.add('hot'); ctx.sfx('go'); pulse(v.at, s.T.t);
        await S.run(obj, s.P, s.T, 820); if (S.dead) return; v.cls('hot', false); b.classList.remove('hot'); if (s.T.t === 'T') v.show(false); else { v.bare = true; v.set(s, n + 1); }
        if (s.err) { obj.cls('bad', true); break; }
        S.burst(G.centroid(s.Q), 8); if (s.orbs.length) { ctx.sfx('orb'); s.orbs.forEach(j => orbs[j].take()); }
        if (n < t.steps.length - 1) { trails.push(S.poly(s.Q, { kind: 'trail' })); await S.wait(TR.reduced() ? 0 : 220); if (S.dead) return; }
      }
      if (t.ok) { tb.set(obj0, t.end); hd.textContent = 'Imej'; obj.cls('in', true); S.svg.classList.add('open'); return ctx.win({ used: seq.length + fails, at: G.centroid(t.end), explain: story(t) }); }
      if (!free) { fails++; ctx.moves(seq.length + fails, 'tenaga'); }
      if (!free || t.err) { ctx.toast(reason(t), 'bad'); ctx.sfx('bad'); S.shake(); }
      await S.wait(TR.reduced() ? 300 : 1300); if (S.dead) return; const P = t.err ? t.err.Q : t.end; obj.el.classList.add('back');
      await S.tween(320, f => { obj.el.style.opacity = 1 - f; }); obj.set(obj0).cls('bad', false); obj.el.style.opacity = ''; trails.forEach(q => q.remove()); busy = false; ctx.panel.classList.remove('lock'); S.svg.classList.remove('fly'); draw();
    }
    function story(t) {
      const T = G.identify(obj0, t.end), odd = t.steps.filter(s => s.T.t === 'M').length;
      return `<p class="sum">${T ? `Rantaian ${t.steps.length} portal ini setara dengan satu transformasi: <b>${x.name(T)}</b>.` : `Objek melalui ${t.steps.length} portal, dan setiap imej menjadi objek bagi portal seterusnya.`} ${odd ? `Ada ${odd} pantulan, jadi orientasi ${odd % 2 ? 'menjadi songsang' : 'kembali seperti asal'}.` : ''}</p>` + t.steps.map(s => x.explain(s.T, s.P)).join('');
    }

    /* ---- objek: tetap dalam misi, boleh diseret dalam makmal ---- */
    let p0, s0, vi, told; S.onDrag(obj.el, {
      start(p) { if (busy || ctx.ended) return false; told = false; p0 = obj0; s0 = snap(); vi = -1; if (free) { obj0.forEach((q, i) => { if (G.dist(q, p) < .8) vi = i; }); sel = 'obj'; who = vi; ctx.sfx('pick'); draw(); } },
      move(p, d) {
        if (busy) return; if (!free) { if (!told && Math.hypot(...d) > .5) { told = true; ctx.toast('Objek ini tidak boleh diseret. Bina rantaian portal untuk memindahkannya.'); ctx.sfx('bad'); } return; }
        const s = [0, 1].map(k => { const a = p0.map(q => q[k]).filter((_, i) => vi < 0 || i === vi); return Math.max(-R - Math.min(...a), Math.min(R - Math.max(...a), Math.round(d[k]))); }), b = obj0; move(p0.map((q, i) => vi < 0 || i === vi ? [q[0] + s[0], q[1] + s[1]] : q)); if (b !== obj0 && !G.same(b, obj0)) { ctx.sfx('tick'); draw(); }
      }, end() { if (free) { push(s0); draw(); } }
    });
    draw();
    return { launch, undo, get busy() { return busy; }, get trace() { return look(); }, get seq() { return seq; }, get portals() { return ps; }, get obj() { return obj0; }, get fails() { return fails; }, get views() { return views; } };
  }

  TR.modules.portal = {
    name: 'Portal Shift', about: 'Susun rantaian portal, tentukan urutannya, kemudian lancarkan objek terus ke dok.', missions, simulate, start, trace,
    sandbox: { R: 8, obj: [[-6, -5], [-3, -5], [-6, -3]], portals: [{ t: 'M', l: 'x=k', k: -2, free: 1 }, { t: 'R', c: [0, 0], d: 90, dir: 'lawan', free: 1 }] },
    free: 'Seret portal, objek atau bucu. Cuba rantaian hingga empat portal.'
  };
})();
