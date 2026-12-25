/* Translation Runner: objek melompat mengikut vektor translasi. */
(() => {
  const G = TR.geo, X = () => TR.txt, T = v => ({ t: 'T', v });
  const add = (p, v) => [p[0] + v[0], p[1] + v[1]], sub = (p, q) => [p[0] - q[0], p[1] - q[1]], rect = ([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]];

  /* ---------- peraturan tulen ---------- */
  // Sapuan poligon cembung P sepanjang v bertemu Q? Ujian paksi pemisah, tepat untuk integer.
  // Poligon: mesti bertindih luas (tepi bersentuh dibenarkan). Titik (orb): sentuhan sudah dikira.
  function swept(P, v, Q) {
    const nrm = A => A.length < 2 ? [] : A.map((p, i) => { const q = A[(i + 1) % A.length]; return [q[1] - p[1], p[0] - q[0]]; });
    const s = A => n => A.map(p => p[0] * n[0] + p[1] * n[1]), e = Q.length < 2 ? 1e-9 : -1e-9;
    return [...nrm(P), ...nrm(Q), [-v[1], v[0]]].every(n => {
      if (!n[0] && !n[1]) return true;
      const a = s(P)(n), b = s(Q)(n), d = v[0] * n[0] + v[1] * n[1];
      return Math.min(...a) + Math.min(0, d) < Math.max(...b) + e && Math.min(...b) < Math.max(...a) + Math.max(0, d) + e;
    });
  }
  // pecahan perjalanan ketika sentuhan pertama
  function when(P, v, Q) { let a = 0, b = 1; if (swept(P, [0, 0], Q)) return 0; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; swept(P, [v[0] * m, v[1] * m], Q) ? b = m : a = m; } return a; }
  const begin = m => ({ P: m.obj, got: [], gems: [], log: [] });
  const dockOf = m => m.dock || (m.to && G.apply(T(m.to), m.obj));
  const outside = (R, Q) => Q.findIndex(p => Math.abs(p[0]) > R || Math.abs(p[1]) > R);
  /* satu lompatan. {err:'zero'|'gem'|'out'|'wall'} atau {next, orbs:[{i,f}]} */
  function step(m, s, v) {
    if (!v[0] && !v[1]) return { err: 'zero' };
    let g = -1; if (m.gems) { g = m.gems.findIndex((q, i) => !s.gems.includes(i) && G.eq(q, v)); if (g < 0) return { err: 'gem' }; }
    const Q = G.apply(T(v), s.P), o = outside(m.R, Q); if (o >= 0) return { err: 'out', i: o, at: Q[o] };
    let hit = null; (m.walls || []).forEach((w, i) => { if (swept(s.P, v, rect(w))) { const f = when(s.P, v, rect(w)); if (!hit || f < hit.f) hit = { err: 'wall', i, f }; } }); if (hit) return hit;
    const orbs = []; (m.orbs || []).forEach((p, i) => { if (!s.got.includes(i) && swept(s.P, v, [p])) orbs.push({ i, f: when(s.P, v, [p]) }); });
    return { orbs, next: { P: Q, got: [...s.got, ...orbs.map(x => x.i)], gems: g < 0 ? s.gems : [...s.gems, g], log: [...s.log, { v, P: s.P }] } };
  }
  const docked = (m, s) => !!dockOf(m) && G.same(s.P, dockOf(m)), won = (m, s) => docked(m, s) && s.got.length === (m.orbs || []).length;
  const placeA = (m, a) => G.apply(T(sub(a, m.obj[0])), m.obj);
  function simulate(m, sol) {
    if (m.launch) { // setiap tindakan = kedudukan A sebelum dilancarkan
      let used = 0; for (const a of sol) { const P = placeA(m, a); if (outside(m.R, P) >= 0) return { ok: false, used, why: 'luar papan' }; const r = step(m, { ...begin(m), P }, m.launch); if (r.err) return { ok: false, used, why: r.err }; used++; if (won(m, r.next)) return { ok: true, used }; }
      return { ok: false, used, why: 'belum tepat pada dok' };
    }
    let s = begin(m); for (const v of sol) { const r = step(m, s, v); if (r.err) return { ok: false, used: s.log.length, why: r.err }; s = r.next; if (won(m, s)) break; }
    return { ok: won(m, s), used: s.log.length, why: won(m, s) ? '' : 'belum di dok atau orb belum lengkap' };
  }

  /* ---------- misi ---------- */
  const at = (s, x, y) => s.map(p => [p[0] + x, p[1] + y]);
  const tri = [[0, 0], [3, 0], [0, 2]], sirip = [[0, 0], [2, 0], [0, 3]], trap = [[0, 0], [3, 0], [2, 2], [0, 2]];
  const missions = [
    { title: 'Lompatan pertama', brief: 'Seret objek untuk menetapkan vektor, kemudian tekan <b>Lompat</b>. Letakkan imej tepat pada dok emas.', hint: 'Kira petak dari A ke bucu sepadan pada dok: ke kanan dahulu, kemudian ke atas.', par: 1, obj: at(tri, -5, -4), to: [6, 7], solution: [[6, 7]] },
    { title: 'Arah negatif', brief: 'Kutip <b>orb tenaga</b> dahulu, kemudian mendarat pada dok. Komponen negatif bergerak ke kiri atau ke bawah.', hint: 'Lompatan pertama ke kiri sehingga objek menyapu orb. Dok berada di bawah kedudukan itu, jadi nilai b bagi lompatan kedua ialah negatif.', par: 2, obj: at(sirip, 4, 3), to: [-9, -8], orbs: [[-5, 3]], solution: [[-9, 0], [0, -8]] },
    { title: 'Lorong dua dinding', brief: 'Seluruh laluan objek mesti bebas daripada <b>dinding</b>. Bahagikan perjalanan kepada beberapa lompatan.', hint: 'Panjat di sebelah kiri dahulu sehingga objek melepasi puncak dinding pertama. Kemudian turun serong melalui ruang antara dua dinding.', par: 3, obj: at(tri, -6, -6), to: [10, 1], walls: [[-2, -7, -1, 2], [2, 2, 7, 3]], solution: [[1, 11], [8, -6], [1, -4]] },
    { title: 'Dua orb, dua sisi', brief: 'Kutip kedua-dua orb dan berlabuh di bawah dinding kanan. Rancang <b>empat</b> lompatan.', hint: 'Orb kiri dicapai semasa memanjat. Selepas melepasi dinding kiri, jatuh lurus ke bawah melalui ruang tengah untuk mengutip orb kedua.', par: 4, obj: at(trap, -6, -6), to: [9, 3], walls: [[-2, -7, -1, 1], [2, -1, 7, 0]], orbs: [[-4, 5], [4, -5]], solution: [[-1, 7], [6, 4], [0, -12], [4, 4]] },
    { title: 'Kristal terhad', brief: 'Pendorong hanya menerima vektor <b>kristal</b>. Setiap kristal digunakan sekali. Pilih kristal dan susunannya.', hint: 'Jumlah semua vektor yang dipilih mesti sama dengan vektor dari A ke bucu sepadan pada dok, iaitu 10 ke kanan dan 9 ke bawah. Satu kristal tidak diperlukan.', par: 4, obj: at(sirip, -6, 3), to: [10, -9], walls: [[-7, 0, -3, 1], [1, -2, 2, 7]], orbs: [[-5, -4]], gems: [[9, 0], [-3, -4], [4, 0], [5, -3], [-1, -2]], solution: [[5, -3], [-1, -2], [-3, -4], [9, 0]] },
    { title: 'Jejak songsang', unit: 'cubaan', brief: 'Vektor pelancar sudah dikunci dan imejnya diketahui. Seret objek ke <b>kedudukan asal</b> yang betul, kemudian lancarkan.', hint: 'Imej = objek + vektor. Jadi objek = imej − vektor. Tolak setiap komponen vektor daripada koordinat A′.', par: 1, obj: at(trap, 2, 0), dock: at(trap, -5, 2), launch: [-8, 5], solution: [[3, -3]] }
  ].map((q, i) => ({ id: 'translation-' + (i + 1), R: 7, unit: 'lompatan', ...q }));

  /* ---------- pentas ---------- */
  function deck(S, m) { // platform terapung, lampu tepi, jalur amaran pada dinding, pad pendaratan
    const { mk, X, Y, R, lay } = S, e = R + .5, c = 1.1, path = P => 'M' + P.map(p => X(p[0]) + ' ' + Y(p[1])).join('L');
    const g = mk('g', { class: 'deck' }); lay.grid.prepend(g);
    mk('path', { class: 'dk', d: path([[-e + c, e], [e - c, e], [e, e - c], [e, -e + c], [e - c, -e], [-e + c, -e], [-e, -e + c], [-e, e - c]]) + 'Z' }, g);
    let lane = ''; for (let i = -R + 1; i < R; i += 2) lane += path([[i, -R - .32], [i + .8, -R - .32]]) + path([[i, R + .32], [i + .8, R + .32]]) + path([[-R - .32, i], [-R - .32, i + .8]]) + path([[R + .32, i], [R + .32, i + .8]]);
    mk('path', { class: 'lamp', d: lane }, g);
    const pt = mk('pattern', { id: 'tr-hz', width: 18, height: 18, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, mk('defs', {}, S.svg)); mk('rect', { width: 18, height: 18, fill: '#3a0d38' }, pt); mk('rect', { width: 8, height: 18, fill: '#8a2a58' }, pt);
    const D = dockOf(m); if (D) {
      const xs = D.map(p => p[0]), ys = D.map(p => p[1]), a = Math.min(...xs) - .3, b = Math.max(...xs) + .3, k = Math.min(...ys) - .3, h = Math.max(...ys) + .3, l = .7;
      if (!m.launch) mk('path', { class: 'pad', d: path([[a, k + l], [a, k], [a + l, k]]) + path([[b - l, k], [b, k], [b, k + l]]) + path([[b, h - l], [b, h], [b - l, h]]) + path([[a + l, h], [a, h], [a, h - l]]) }, lay.under);
      S.poly(D, { kind: 'target', labels: !!m.launch, prime: '′' });
    }
  }

  function start(ctx, m) {
    const S = ctx.stage, R = m.R, ui = TR.ui, x = X(), free = ctx.free, launch = m.launch, el = TR.el;
    let s = begin(m), v = launch || (free ? [...m.v] : [0, 0]), busy = false, used = 0, sel = 'v'; const hist = [], trails = [];
    deck(S, m);
    const walls = (m.walls || []).map(w => S.wall(rect(w))), orbs = (m.orbs || []).map(p => S.orb(p));
    const fan = (m.gems || []).map(() => S.arrow([0, 0], [1, 1], { cls: 'opt', layer: 'guide' }));
    const rays = m.obj.map(() => S.seg([0, 0], [0, 0])), ghost = S.poly(m.obj, { kind: 'ghost', labels: true, prime: '′' }), obj = S.poly(m.obj, { kind: 'obj', labels: true });
    const grab = S.dot([0, 0], { cls: 'grab', layer: 'main', hit: 46 }), arrow = S.arrow([0, 0], [0, 0]);
    const verts = free ? m.obj.map(p => S.dot(p, { cls: 'vert', r: 7, hit: 36 })) : [], tip = launch ? null : S.dot([0, 0], { cls: 'tip', r: 7, hit: 48 });

    /* had supaya objek P beranjak d masih di dalam papan */
    const lim = (P, i) => [-R - Math.min(...P.map(p => p[i])), R - Math.max(...P.map(p => p[i]))];
    const fit = (P, d) => d.map((n, i) => { const [a, b] = lim(P, i); return Math.max(a, Math.min(b, Math.round(n))) + 0; });
    const avail = () => m.gems.filter((_, i) => !s.gems.includes(i));
    const near = d => [[0, 0], ...avail()].reduce((a, b) => G.dist(b, d) < G.dist(a, d) ? b : a);
    const setV = n => { if (G.eq(n, v)) return; v = n; ctx.sfx('tick'); sync(); };
    const setP = P => { if (G.same(P, s.P)) return; s = { ...s, P }; ctx.sfx('tick'); sync(); };
    const setVert = (i, p) => { // bucu dan imejnya kekal di dalam papan, bentuk tidak menjadi garis
      const q = p.map((n, k) => Math.max(-R, -R - v[k], Math.min(R, R - v[k], Math.round(n)))), P = s.P.map((o, k) => k === i ? q : o); if (Math.abs(G.area(P)) >= .5) setP(P); else sync();
    };

    /* ---- panel ---- */
    const co = ui.coords(), box = el('div', 'vp'), vb = el('div', 'vb'), st = el('div', 'st'); let gems, A, B;
    vb.innerHTML = '<small>Vektor</small><div></div>';
    if (m.gems) { gems = ui.seg('Kristal vektor', m.gems.map((g, i) => [i, x.vec(...g), `vektor ${x.n(g[0])}, ${x.n(g[1])}`]), -1, i => busy ? sync() : setV(m.gems[i])); st.append(gems.el); st.classList.add('gm'); }
    else {
      const oa = { min: -2 * R, max: 2 * R }, ob = { min: -2 * R, max: 2 * R };
      const go = i => n => {
        if (busy || ctx.ended) return sync();
        if (launch) { const d = [0, 0]; d[i] = n - s.P[0][i]; setP(G.apply(T(d), s.P)); }
        else if (sel === 'v') setV(v.map((c, k) => k === i ? n : c)); else setVert(sel, s.P[sel].map((c, k) => k === i ? n : c));
      };
      A = ui.stepper('a', 0, oa, go(0)); B = ui.stepper('b', 0, ob, go(1)); st.append(A.el, B.el);
      const name = (w, t, plain) => { w.el.querySelector('.sl').innerHTML = t; const b = w.el.querySelectorAll('button'); b[0].setAttribute('aria-label', 'Kurangkan ' + plain); b[1].setAttribute('aria-label', 'Tambah ' + plain); };
      A.up = () => {
        const vec = !launch && sel === 'v', i = launch ? 0 : sel, L = 'ABC'[i];
        [[A, oa, 'a', 'kanan +, kiri −', 'x'], [B, ob, 'b', 'atas +, bawah −', 'y']].forEach(([w, o, n, d, c], k) => {
          vec ? name(w, `<b>${n}</b> <span>${d}</span>`, n) : name(w, `<b>${c}</b> <span>bagi ${L}</span>`, `${c} bagi ${L}`);
          const l = launch ? lim(s.P, k).map(q => q + s.P[0][k]) : vec ? [-2 * R, 2 * R] : [Math.max(-R, -R - v[k]), Math.min(R, R - v[k])];
          o.min = l[0]; o.max = l[1]; w.set(vec ? v[k] : s.P[i][k]);
        });
      };
    }
    box.append(vb, st);
    if (free) { const pick = ui.seg('Perkara yang diubah', [['v', 'Vektor'], [0, 'Bucu A'], [1, 'Bucu B'], [2, 'Bucu C']], 'v', k => { sel = k; sync(); }); ctx.panel.append(pick.el); start.pick = pick; }
    ctx.panel.append(box, co.el);
    const main = ui.btn(launch ? 'Lancarkan' : 'Lompat', 'pri', () => commit()); ctx.actions.append(main);
    const un = launch ? null : ui.btn(TR.icon('undo') + 'Undur', 'sec', () => undo()); if (un) ctx.actions.append(un);

    function sync() {
      const P = s.P, Q = launch ? dockOf(m) : G.apply(T(v), P), on = !launch && !!(v[0] || v[1]), o = outside(R, Q) >= 0;
      obj.set(P); grab.set(G.centroid(P)); ghost.set(Q).show(on).cls('bad', o || walls.some(w => swept(Q, [0, 0], w.pts)));
      S.svg.classList.toggle('clip', o); rays.forEach((r, i) => r.set(P[i], Q[i]).show(on && i > 0)); arrow.set(P[0], launch ? P[0] : Q[0]).show(on); tip && tip.set(Q[0]).show(!free || on);
      verts.forEach((d, i) => d.set(P[i]).el.classList.toggle('sel', sel === i));
      fan.forEach((f, i) => f.set(P[0], add(P[0], m.gems[i])).show(!s.gems.includes(i) && !G.eq(m.gems[i], v) && outside(R, G.apply(T(m.gems[i]), P)) < 0));
      if (gems) { gems.set(m.gems.findIndex((g, i) => !s.gems.includes(i) && G.eq(g, v))); gems.buttons.forEach((b, i) => b.disabled = s.gems.includes(i)); }
      A && A.up(); vb.lastChild.innerHTML = x.vec(...v); co.set(P, Q); orbs.forEach((b, i) => s.got.includes(i) ? b.take() : b.reset());
      if (un) un.disabled = !hist.length; if (free) trails.forEach((t, i) => t.show(i === trails.length - 1)); if (!free) ctx.moves(used, m.unit);
    }

    /* ---- gerakan ---- */
    const ms = d => 420 + 55 * Math.hypot(...d), slide = (P, d, f0, f1, t, cb) => S.tween(t, f => { const k = f0 + (f1 - f0) * f; obj.set(G.partial(T(d), P, k)); cb && cb(k); });
    const no = (html) => { ctx.toast(html, 'bad'); ctx.sfx('bad'); S.shake(); };
    const lock = b => { busy = b; S.svg.classList.toggle('busy', b); };
    async function commit() {
      if (busy || ctx.ended) return; const P = s.P, r = step(m, s, v), here = v;
      if (r.err === 'zero') return no(`Vektor masih ${x.vec(0, 0)}, jadi objek tidak bergerak. Seret objek atau pilih vektor dahulu.`);
      if (r.err === 'gem') return no('Pilih satu kristal yang masih ada.');
      if (r.err === 'out') { const i = Math.abs(r.at[0]) > R ? 0 : 1; return no(`Lompatan dibatalkan. ${'ABCDEFGH'[r.i]}′${x.co(r.at)} berada di luar papan kerana nilai ${'xy'[i]} mesti antara ${x.n(-R)} dan ${R}.`); }
      lock(true); ctx.sfx('go');
      if (r.err === 'wall') {
        const w = m.walls[r.i], W = walls[r.i].el; await slide(P, here, 0, r.f, Math.max(160, ms(here) * r.f));
        W.classList.add('lit'); obj.cls('bad', true); no(`Laluan ${x.vec(...here)} terkena dinding pada ${x.n(w[0])} ≤ x ≤ ${x.n(w[2])}, ${x.n(w[1])} ≤ y ≤ ${x.n(w[3])}. Ubah vektor atau bahagikan lompatan.`);
        await S.wait(650); obj.cls('bad', false); await slide(P, here, r.f, 0, 320); W.classList.remove('lit'); lock(false); return sync();
      }
      ghost.show(!launch); await slide(P, here, 0, 1, ms(here), k => r.orbs.forEach(o => { if (k >= o.f && !o.done) { o.done = 1; orbs[o.i].take(); ctx.sfx('orb'); } }));
      used++;
      if (launch) return landed(P, r.next);
      hist.push(s); s = r.next; const t = S.poly(P, { kind: 'trail' }), a = S.arrow(P[0], s.P[0], { cls: 'past', layer: 'guide' }); trails.push({ show(b) { t.show(b); a.show(b); }, remove() { t.remove(); a.remove(); } });
      if (!free) v = [0, 0]; else if (outside(R, G.apply(T(v), s.P)) >= 0) v = [-v[0], -v[1]];
      lock(false); sync(); if (free) return;
      if (won(m, s)) return ctx.win({ used, explain: story(s.log), at: G.centroid(s.P) });
      if (docked(m, s)) no('Objek sudah di dok, tetapi masih ada orb yang belum dikutip. Tekan Undur atau teruskan melompat.');
      else if (m.gems && !avail().length) no('Semua kristal sudah digunakan. Tekan Undur dan cuba susunan lain.');
    }
    async function landed(P, n) {
      if (won(m, n)) { ctx.moves(used, m.unit); return ctx.win({ used, at: G.centroid(n.P), explain: `<p>Kedudukan asal dicari dengan menolak vektor daripada imej: A = (${x.n(n.P[0][0])} − ${v[0] < 0 ? `(${x.n(v[0])})` : v[0]}, ${x.n(n.P[0][1])} − ${v[1] < 0 ? `(${x.n(v[1])})` : v[1]}) = ${x.co(P[0])}.</p>` + x.explain(T(v), P) }); }
      obj.cls('bad', true); no(`Dari A${x.co(P[0])}, objek mendarat dengan A′${x.co(n.P[0])}. Dok memerlukan A′${x.co(dockOf(m)[0])}.`);
      await S.wait(1100); obj.cls('bad', false); await slide(P, v, 1, 0, 450); lock(false); sync();
    }
    async function undo() {
      if (busy || ctx.ended || !hist.length) return; lock(true); ctx.sfx('pick'); const p = hist.pop(), l = s.log[s.log.length - 1]; ghost.show(false); arrow.show(false); rays.forEach(r => r.show(false)); trails.pop().remove();
      obj.set(G.apply(T(l.v), l.P)); await slide(l.P, l.v, 1, 0, 350); s = p; used--; v = free ? l.v : [0, 0]; lock(false); sync();
    }
    function story(log) {
      const sum = log.reduce((a, l) => add(a, l.v), [0, 0]), n = log.length, ex = l => x.explain(T(l.v), l.P); if (n === 1) return ex(log[0]);
      const line = `<p>${log.map(l => x.vec(...l.v)).join(' + ')} = ${x.vec(...sum)}</p><p>Hasil tambah semua vektor memberi satu translasi dari kedudukan asal terus ke dok.</p>`;
      return line + (n <= 3 ? log.map(ex).join('') : ex(log[0]) + ex(log[n - 1]) + ex({ v: sum, P: log[0].P }));
    }

    /* ---- seretan ---- */
    const drag = (h, from, move) => { let o; S.onDrag(h.el, { start() { if (busy || ctx.ended) return false; o = from(); ctx.sfx('pick'); }, move(p, d) { if (!busy && Math.hypot(...d) > .2) move(add(o, d), d, o); } }); };
    const aim = d => setV(m.gems ? near(d) : fit(s.P, d));
    [obj, grab].forEach(h => launch ? (() => { let P0; drag(h, () => { P0 = s.P; return [0, 0]; }, d => setP(G.apply(T(fit(P0, d)), P0))); })() : drag(h, () => [0, 0], aim));
    if (!launch) { drag(ghost, () => v, aim); drag(tip, () => v, aim); }
    verts.forEach((h, i) => drag(h, () => { sel = i; start.pick.set(i); sync(); return s.P[i]; }, p => setVert(i, p)));
    sync();
    return { get v() { return v; }, get P() { return s.P; }, get busy() { return busy; }, get used() { return used; }, get state() { return s; }, setV(n) { if (!busy) setV(n); }, commit, undo };
  }

  TR.modules = TR.modules || {};
  TR.modules.translation = {
    name: 'Translation Runner', about: 'Gerakkan objek mengikut vektor translasi, elak dinding dan berlabuh tepat pada dok.',
    missions, sandbox: { R: 7, obj: at(tri, -5, -3), v: [6, 4] }, free: 'Seret mana-mana bucu untuk mengubah bentuk. Seret objek atau hujung anak panah untuk mengubah vektor.',
    simulate, start, rules: { step, begin, won, swept }
  };
})();
