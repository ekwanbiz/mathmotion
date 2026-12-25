/* Mirror Dimension: pantulan sebagai satu-satunya cara bergerak. */
(() => {
  const TR = globalThis.TR, G = TR.geo, L = 'ABCDEFGH', M = (l, k) => k == null ? { t: 'M', l } : { t: 'M', l, k };
  TR.modules = TR.modules || {};
  const AX = [{ l: 'x' }, { l: 'y' }], short = T => TR.txt.line(T).replace('garis ', '');
  const goal = (obj, ...Ts) => G.chain(Ts, obj);
  const o1 = [[-5, 2], [-1, 3], [-4, 6]], o2 = [[5, -3], [2, -2], [3, 4], [5, 1]], o4 = [[-6, 2], [-3, 3], [-5, 6]], o5 = [[1, 3], [2, 6], [4, 5]], o6 = [[-5, 1], [-2, 3], [-4, 6]];
  const s4 = [M('y=k', 1), M('x=k', -1)], s6 = [M('x'), M('y'), M('x=k', 3), M('y=k', -3)];

  /* mir: cermin yang ada ({l,k?,free?}); free = k boleh digelongsorkan; once = setiap cermin sekali sahaja; walls = zon retak */
  const missions = [
    { id: 'mirror-1', title: 'Portal Pertama', R: 7, par: 1, unit: 'pantulan', obj: o1, goal: goal(o1, M('y')), mir: AX, start: 0,
      brief: 'Objek hanya boleh bergerak melalui cermin. Pilih <b>paksi pantulan</b> supaya imej masuk ke dok emas.',
      hint: 'Dok berada di sebelah kanan, pada ketinggian yang sama dengan objek. Paksi yang manakah terletak di tengah-tengah antara objek dengan dok?', solution: [M('y')] },
    { id: 'mirror-2', title: 'Cermin Gelongsor', R: 7, par: 1, unit: 'pantulan', obj: o2, goal: goal(o2, M('x=k', -1)), mir: [{ l: 'x=k', k: 2, free: 1 }], see: 2,
      brief: 'Seret garis cermin <b>x = k</b> ke kedudukan yang betul, kemudian pantulkan objek ke dalam dok.',
      hint: 'Cermin mesti berada tepat di tengah-tengah A dan dok A. Kira jarak mendatar antara kedua-duanya, kemudian bahagi dua.', solution: [M('x=k', -1)] },
    { id: 'mirror-3', title: 'Tempa Imej', R: 6, par: 3, unit: 'letakan', forge: true, obj: [[-4, 4], [1, 1], [3, 3]], T: M('y=k', -1),
      brief: 'Cermin y = −1 kehilangan kuasa. Seret setiap titik ke <b>kedudukan imejnya</b>, atau ketik titik grid.',
      hint: 'Kira petak dari titik terus ke cermin. Teruskan bilangan petak yang sama di sebelah lagi. Garis itu mesti serenjang dengan cermin.', solution: [{ i: 0, p: [-4, -6] }, { i: 1, p: [1, -3] }, { i: 2, p: [3, -5] }] },
    { id: 'mirror-4', title: 'Zon Retak', R: 7, par: 2, unit: 'pantulan', obj: o4, goal: goal(o4, ...s4), mir: [{ l: 'x=k', k: 0, free: 1 }, { l: 'y=k', k: 0, free: 1 }],
      walls: [[[2, 5], [4, 3], [6, 5], [4, 7]], [[-3, -5], [-1, -4], [-1, -2], [-2, -3]]],
      brief: 'Dua pantulan diperlukan. Imej boleh melintasi <b>zon retak</b> tetapi tidak boleh mendarat di situ.',
      hint: 'Satu cermin tegak dan satu cermin mengufuk. Tentukan kedudukan kedua-duanya dahulu, kemudian fikirkan yang mana perlu digunakan dahulu.', solution: s4 },
    { id: 'mirror-5', title: 'Cermin Pepenjuru', R: 7, par: 3, unit: 'pantulan', obj: o5, goal: goal(o5, M('x')), mir: [{ l: 'y' }, { l: 'y=x' }, { l: 'y=-x' }],
      walls: [[[-3, 4], [-1, 5], [-2, 7], [-4, 6]], [[-3, -6], [-1, -5], [-1, -7], [-2, -7]]],
      brief: 'Cermin paksi-x sudah hilang. Gunakan cermin <b>pepenjuru</b> untuk sampai ke dok.',
      hint: 'Orientasi dok songsang, jadi bilangan pantulan mesti ganjil. Cuba mulakan dan tamatkan dengan cermin pepenjuru yang sama.', solution: [M('y=x'), M('y'), M('y=x')] },
    { id: 'mirror-6', title: 'Empat Serpihan', R: 7, par: 4, unit: 'pantulan', once: true, obj: o6, goal: goal(o6, ...s6), mir: [{ l: 'x' }, { l: 'y' }, { l: 'x=k', k: 3 }, { l: 'y=k', k: -3 }, { l: 'y=x' }], start: 1,
      walls: [[[2, 5], [5, 3], [7, 5], [4, 7]]],
      brief: 'Setiap cermin pecah selepas <b>sekali guna</b>. Bawa objek ke dok dengan orientasi asal.',
      hint: 'Orientasi dok sama dengan objek asal, jadi bilangan pantulan mesti genap. Dua cermin tegak menganjakkan objek ke sisi, dua cermin mengufuk menganjakkannya ke bawah. Satu cermin tidak diperlukan.', solution: s6 }
  ];

  /* ---------- peraturan tulen, dikongsi oleh simulate dan UI ---------- */
  const mirAt = (q, T) => q.mir.findIndex(m => m.l === T.l && (m.free || (m.k || 0) === (T.k || 0)));
  function check(q, pts, T, used) {
    const i = mirAt(q, T), img = G.apply(T, pts);
    if (i < 0) return { why: 'tiada' };
    if (q.once && used.includes(i)) return { why: 'guna', i };
    const out = img.findIndex(p => p.some(v => Math.abs(v) > q.R)); if (out >= 0) return { why: 'luar', out, img, i };
    if ((q.walls || []).some(w => G.overlap(img, w))) return { why: 'retak', img, i };
    return { ok: true, img, i };
  }
  function judge(T, P, p) { // semak satu letakan imej P′ = p
    const d = G.distLine(T, P), e = G.distLine(T, p), q = G.pt(T, P), [a, b, c] = G.lineOf(T), s = v => Math.sign(a * v[0] + b * v[1] - c);
    if (G.eq(p, q)) return { ok: true, d, e };
    return { ok: false, d, e, why: Math.abs(a * (p[1] - P[1]) - b * (p[0] - P[0])) > 1e-6 ? 'serong' : s(p) !== -s(P) ? 'sisi' : 'jarak' };
  }
  function simulate(q, sol) {
    if (q.forge) { const got = {}; let used = 0; for (const a of sol) { used++; if (judge(q.T, q.obj[a.i], a.p).ok) got[a.i] = 1; } return { ok: Object.keys(got).length === q.obj.length, used }; }
    let pts = q.obj; const used = [];
    for (const T of sol) { const r = check(q, pts, T, used); if (!r.ok) return { ok: false, used: used.length, why: r.why }; pts = r.img; used.push(r.i); }
    return { ok: G.same(pts, q.goal), used: used.length };
  }

  /* ---------- paparan dikongsi ---------- */
  const spin = P => G.area(P) > 0 ? 'lawan arah jam' : 'ikut arah jam';
  const diag = T => T.l === 'y=x' || T.l === 'y=-x';
  // jarak ke cermin: unit petak, atau bilangan pepenjuru petak bagi cermin condong
  const gap = (T, p) => TR.txt.n(G.distLine(T, p) / (diag(T) ? Math.SQRT2 : 1));
  const unit = T => diag(T) ? 'pepenjuru petak' : 'unit';
  function tint(S) { // dua dimensi: sisi objek sian, sisi imej ungu
    const e = ['obj', 'img'].map(k => S.mk('polygon', { class: 'half h-' + k }, S.lay.grid)); e.forEach(x => S.lay.grid.prepend(x));
    const R = S.R, box = [[-R, -R], [R, -R], [R, R], [-R, R]];
    return (T, side) => {
      const [a, b, c] = G.lineOf(T), f = p => a * p[0] + b * p[1] - c, sg = f(side) < 0 ? -1 : 1;
      e.forEach((x, i) => {
        const s = i ? -sg : sg, out = [];
        box.forEach((p, j) => { const q = box[(j + 1) % 4], u = f(p) * s, v = f(q) * s; if (u >= 0) out.push(p); if (u * v < 0) out.push([p[0] + (q[0] - p[0]) * u / (u - v), p[1] + (q[1] - p[1]) * u / (u - v)]); });
        x.setAttribute('points', out.map(p => S.X(p[0]) + ',' + S.Y(p[1])).join(' '));
      });
    };
  }
  // pilih kedudukan teks yang paling lapang: cands = [[x, y, anchor]] koordinat dunia garis dasar teks
  function roomy(cands, chars, polys) {
    const w = chars * .32, tips = polys.flatMap(P => { const c = G.centroid(P); return P.map(p => { const d = G.dist(p, c) || 1; return [p[0] + (p[0] - c[0]) / d * .62, p[1] + (p[1] - c[1]) / d * .62]; }); });
    let best = cands[0], low = 1e9;
    cands.forEach((c, i) => {
      const x = c[2] === 'end' ? c[0] - w : c[2] === 'start' ? c[0] : c[0] - w / 2, B = [[x, c[1] - .1], [x + w, c[1] - .1], [x + w, c[1] + .5], [x, c[1] + .5]];
      const n = i * .1 + polys.filter(P => G.overlap(B, P)).length * 2 + tips.filter(p => p[0] > x - .4 && p[0] < x + w + .4 && p[1] > c[1] - .5 && p[1] < c[1] + .9).length * 3 + (x < .1 && x + w > -.8 ? .5 : 0) + (c[1] < .1 && c[1] > -1 ? .5 : 0);
      if (n < low) { low = n; best = c; }
    });
    return best;
  }
  function tag(S, m, polys) { // label garis cermin di tempat lapang
    const t = m.el.querySelector('.ml'), R = S.R, { l, k = 0 } = m.T, v = [R - .55, -R + .2, R - 2.5, -R + 2.2, -1.7, 1.4], h = [[R - .2, 'end'], [-R + .2, 'start'], [2.6, 'middle'], [-2.6, 'middle']];
    const c = l === 'y' || l === 'x=k' ? v.flatMap(y => [[k + .3, y, 'start'], [k - .3, y, 'end']]) : l === 'x' || l === 'y=k' ? h.flatMap(([x, a]) => [[x, k + .35, a], [x, k - .85, a]]) : [R - .6, R - 2, 2.5, -2.5, 2 - R, .7 - R].flatMap(a => { const s = l === 'y=x' ? 1 : -1; return [[s * a - s * .55, a, s > 0 ? 'end' : 'start'], [s * a + s * .75, a - .5, s > 0 ? 'start' : 'end']]; });
    const ok = c.filter(q => { const w = t.textContent.length * .32; return (q[2] === 'end' ? q[0] - w : q[0]) > -R - .5 && (q[2] === 'start' ? q[0] + w : q[0]) < R + .5; }), b = roomy(ok, t.textContent.length, polys);
    t.setAttribute('x', S.X(b[0])); t.setAttribute('y', S.Y(b[1])); t.style.textAnchor = b[2];
  }
  function guide(S) { // titik -> kaki serenjang -> titik imej
    const l = [S.seg([0, 0], [0, 0]), S.seg([0, 0], [0, 0])], ra = S.mk('path', { class: 'ra' }, S.lay.guide), t = [0, 1].map(() => S.mk('text', { class: 'gd' }, S.lay.over));
    const h = {
      set(T, p, q, hot, sq = true, polys = []) {
        const [a, b, c] = G.lineOf(T), n = Math.hypot(a, b), f = v => (a * v[0] + b * v[1] - c), fp = f(p), fq = f(q);
        // titik silang p-q dengan cermin; jika sebelah sama, guna kaki serenjang p
        const k = fp * fq < 0 ? fp / (fp - fq) : null, m = k == null ? [p[0] - fp * a / n / n, p[1] - fp * b / n / n] : [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
        l[0].set(p, m); l[1].set(m, q); l.forEach(s => s.el.classList.toggle('hot', !!hot));
        const s = Math.sign(fp) * .36, u = [a / n * s, b / n * s], v = [-b / n * .36, a / n * .36], far = Math.abs(fp) > 1e-6;
        ra.setAttribute('d', hot && sq && far ? `M${S.X(m[0] + u[0])} ${S.Y(m[1] + u[1])}L${S.X(m[0] + u[0] + v[0])} ${S.Y(m[1] + u[1] + v[1])}L${S.X(m[0] + v[0])} ${S.Y(m[1] + v[1])}` : '');
        [[p, m], [m, q]].forEach(([g, w], i) => {
          const len = G.dist(g, w), on = hot && far && len > .4, flat = Math.abs(g[1] - w[1]) < .01, D = [G.clean(w[0] - g[0]), G.clean(w[1] - g[1])], mx = (g[0] + w[0]) / 2, my = (g[1] + w[1]) / 2, txt = gap(T, i ? q : p) + (diag(T) || (flat && len < 1.9) ? '' : ' unit'), up = D[0] * D[1] > 0;
          t[i].style.display = on ? '' : 'none'; if (!on) return;
          const b = roomy(flat ? [[mx, my + .3, 'middle'], [mx, my - .75, 'middle']] : !D[0] ? [[mx + .2, my - .15, 'start'], [mx - .2, my - .15, 'end']] : [[mx + .3, my + (up ? -.5 : .2), 'start'], [mx - .3, my + (up ? .2 : -.5), 'end']], txt.length, polys);
          t[i].setAttribute('x', S.X(b[0])); t[i].setAttribute('y', S.Y(b[1])); t[i].style.textAnchor = b[2]; t[i].textContent = txt;
        });
        return h;
      },
      show(v) { l.forEach(s => s.show(v)); ra.style.display = v ? '' : 'none'; if (!v) t.forEach(e => e.style.display = 'none'); return h; }
    };
    return h;
  }
  
  const nearest = (P, p, r) => { let b = -1, d = r; P.forEach((v, i) => { const e = G.dist(v, p); if (e < d) { d = e; b = i; } }); return b; };

  /* ---------- misi pantulan + makmal ---------- */
  function play(ctx, q) {
    const S = ctx.stage, U = TR.ui, free = ctx.free, mir = q.mir.map(m => ({ ...M(m.l, m.k), free: m.free }));
    let pts = q.obj, sel = q.start || 0, v = q.see || 0, busy = false; const hist = [];
    const usedI = () => hist.map(h => h.i), cur = () => { const m = mir[sel]; return m.k == null ? M(m.l) : M(m.l, m.k); };
    const half = tint(S); (q.walls || []).forEach(S.wall);
    const target = q.goal && S.poly(q.goal, { kind: 'target', labels: true });
    const lines = mir.map(m => S.mirror(m)), gs = pts.map(() => guide(S)), ghost = S.poly(pts, { kind: 'ghost', labels: true, prime: '′' }), obj = S.poly(pts, { kind: 'obj', labels: true });
    const halo = S.mk('circle', { r: 13, class: 'halo' }, S.lay.over);

    const two = mir.length > 1, name = m => m.free ? m.l.replace('=', ' = ') : short(m);
    const pick = i => { if (busy || ctx.ended) return; if (q.once && usedI().includes(i)) { ctx.toast(`Cermin ${short(mir[i])} sudah pecah. Setiap cermin hanya boleh digunakan sekali.`, 'bad'); ctx.sfx('bad'); return draw(); } sel = i; draw(); };
    const seg = two && U.seg('Cermin', mir.map((m, i) => [i, name(m), 'Cermin ' + name(m)]), sel, pick); if (seg) ctx.panel.append(seg.el);
    const st = mir.some(m => m.free) && U.stepper('Kedudukan cermin', 0, { min: -q.R, max: q.R, fmt: n => TR.txt.n(n) }, n => { if (busy || ctx.ended || mir[sel].k == null) return draw(); mir[sel].k = n; draw(); }); if (st) ctx.panel.append(st.el);
    const rd = U.btn('', free ? 'rd slim' : 'rd', () => { v = (v + 1) % pts.length; ctx.sfx('tick'); draw(); }); rd.title = 'Tukar titik'; ctx.panel.append(rd);
    let ed; if (free) { // setara dengan seret titik atau seluruh objek
      const w = TR.el('div', 'xy'); let who = 0; const mv = ax => n => { if (busy) return draw(); const d = n - pts[who < 0 ? 0 : who][ax]; const r = pts.map((p, i) => who < 0 || i === who ? p.map((c, j) => j === ax ? c + d : c) : p); if (!put(r)) draw(); };
      const s = U.seg('Gerakkan', [...pts.map((_, i) => [i, 'Titik ' + L[i]]), [-1, 'Objek']], 0, n => { who = n; if (n >= 0) v = n; draw(); }), x = U.stepper('x', 0, { min: -q.R, max: q.R }, mv(0)), y = U.stepper('y', 0, { min: -q.R, max: q.R }, mv(1));
      w.append(x.el, y.el); ctx.panel.append(s.el, w); ed = { set() { if (who >= 0) { who = v; s.set(v); } const p = pts[who < 0 ? 0 : who]; x.set(p[0]); y.set(p[1]); } };
    }
    const tb = U.coords(); ctx.panel.append(tb.el);
    const go = U.btn('Pantul', 'pri', () => commit()), un = U.btn(TR.icon('undo') + 'Undur', 'sec', () => undo()); ctx.actions.append(un, go);

    const put = r => { if (r.some(p => p.some(c => Math.abs(c) > q.R)) || Math.abs(G.area(r)) < 1) return false; pts = r; obj.set(r); draw(); return true; };
    function draw() {
      const T = cur(), Q = G.apply(T, pts), r = check(q, pts, T, usedI()), u = usedI(), dead = r.why === 'guna', polys = [pts, ...(dead ? [] : [Q]), ...(q.goal ? [q.goal] : []), ...(q.walls || [])];
      ghost.show(!dead).set(Q).cls('bad', !r.ok); half(T, G.centroid(pts));
      gs.forEach((g, i) => { g.show(!dead); if (!dead) g.set(T, pts[i], Q[i], i === v, true, polys); });
      lines.forEach((m, i) => { m.set(mir[i]); tag(S, m, polys); m.el.classList.toggle('dim', i !== sel || dead); m.el.classList.toggle('spent', !!q.once && u.includes(i)); m.el.classList.toggle('slide', !!mir[i].free); });
      halo.setAttribute('cx', S.X(pts[v][0])); halo.setAttribute('cy', S.Y(pts[v][1]));
      if (seg) { seg.set(sel); seg.buttons.forEach((b, i) => b.classList.toggle('spent', !!q.once && u.includes(i))); }
      if (st) { st.el.classList.toggle('off', mir[sel].k == null); if (mir[sel].k != null) st.set(mir[sel].k); st.el.querySelector('.sl').textContent = mir[sel].k == null ? 'Cermin ini tetap' : 'Cermin ' + mir[sel].l[0] + ' ='; if (mir[sel].k == null) { st.el.querySelector('output').textContent = '–'; st.el.querySelectorAll('button').forEach(b => b.disabled = true); } }
      ed && ed.set();
      const g = gap(T, pts[v]), out = r.why === 'luar' ? '<span class="no">Imej terkeluar dari grid</span>' : r.why === 'retak' ? '<span class="no">Imej jatuh di zon retak</span>' : r.why === 'guna' ? '<span class="no">Cermin ini sudah pecah</span>' : '';
      rd.innerHTML = `<span><b>${L[v]}</b> ke cermin <b>${g}</b></span><i></i><span>cermin ke <b>${L[v]}′ ${g}</b> ${unit(T)}</span>` + (out || (q.par > 1 ? `<span class="or">A→B→C ${spin(pts)}. Dok: ${spin(q.goal)}</span>` : ''));
      tb.set(pts, dead ? null : Q); un.disabled = !hist.length; ctx.moves(hist.length, 'pantulan');
    }
    const fail = m => { ctx.toast(m, 'bad'); ctx.sfx('bad'); S.shake(); };
    async function commit() {
      if (busy || ctx.ended) return; const T = cur(), r = check(q, pts, T, usedI());
      if (!r.ok) {
        const p = r.img && r.out != null && r.img[r.out];
        return fail(r.why === 'luar' ? `${L[r.out]}′${TR.txt.co(p)} terkeluar dari grid. ${mir[sel].free ? 'Dekatkan cermin kepada objek.' : 'Pilih cermin lain.'}` : r.why === 'retak' ? 'Imej mendarat di zon retak. Cuba kedudukan cermin atau urutan yang lain.' : 'Cermin ini sudah pecah. Pilih cermin lain.');
      }
      busy = true; go.disabled = un.disabled = true; const from = pts; ctx.sfx('go'); lines[sel].el.classList.add('flash');
      const trail = S.poly(from, { kind: 'trail' }); gs.forEach(g => g.show(false)); halo.style.display = 'none'; hist.push({ pts: from, i: sel, T, trail }); ctx.moves(hist.length, 'pantulan'); if (free && hist.length > 1) hist[hist.length - 2].trail.show(false);
      await S.run(obj, from, T, 850); if (S.dead) return; pts = r.img; busy = false; go.disabled = false; halo.style.display = ''; lines[sel].el.classList.remove('flash');
      if (!free && G.same(pts, q.goal)) return won(T, from);
      if (q.once) { const n = mir.findIndex((_, i) => !usedI().includes(i)); if (n >= 0) sel = n; }
      draw(); if (free) return;
      if (q.once && hist.length === mir.length) return fail('Semua cermin sudah digunakan. Tekan Undur untuk mencuba urutan lain.');
      if (q.par === 1) ctx.toast(`A kini di ${TR.txt.co(pts[0])}, tetapi dok A di ${TR.txt.co(q.goal[0])}. Cermin mesti berada tepat di tengah-tengah. Tekan Undur dan cuba lagi.`);
      else if (G.cover(pts, q.goal)) ctx.toast('Kedudukan betul tetapi orientasi belum sama.');
    }
    function won(T, from) {
      go.disabled = un.disabled = true; ghost.show(false); gs.forEach(g => g.show(false)); halo.style.display = 'none'; tb.set(from, pts); ctx.moves(hist.length, 'pantulan'); target.show(false); obj.el.classList.add('lock');
      const n = hist.length, a = hist.slice(-3), sum = n > 1 ? `<p class="sum">Urutan: ${hist.map(h => short(h.T)).join(', ')}. ${n} pantulan ialah bilangan ${n % 2 ? 'ganjil, jadi orientasi menjadi songsang' : 'genap, jadi orientasi kembali seperti asal'}.${n > 3 ? ' Tiga pantulan terakhir:' : ''}</p>` : '';
      ctx.win({ used: n, at: G.centroid(pts), explain: sum + a.map(h => TR.txt.explain(h.T, h.pts)).join('') });
    }
    function undo() {
      if (busy || ctx.ended || !hist.length) return; const h = hist.pop(); h.trail.remove(); if (free && hist.length) hist[hist.length - 1].trail.show(true);
      pts = h.pts; obj.set(pts); sel = h.i; if (mir[sel].free) mir[sel].k = h.T.k; ctx.sfx('pick'); draw();
    }
    lines.forEach((m, i) => {
      S.onDrag(m.el, {
        start() { if (busy || ctx.ended) return false; pick(i); if (sel !== i) return false; ctx.sfx('pick'); },
        move(p) { if (busy || !mir[i].free) return; const n = S.snap(p)[mir[i].l === 'x=k' ? 0 : 1]; if (n !== mir[i].k) { mir[i].k = n; ctx.sfx('tick'); draw(); } }
      });
    });
    let p0, vi, told; S.onDrag(obj.el, {
      start(p) { if (busy || ctx.ended) return false; const n = nearest(pts, p, 1.1); if (n >= 0) { v = n; draw(); } p0 = pts; vi = n; told = false; },
      move(p, d) {
        if (busy) return;
        if (free) { const s = d.map(Math.round), r = p0.map((c, i) => vi < 0 || i === vi ? [c[0] + s[0], c[1] + s[1]] : c); if (!G.same(r, pts)) { if (vi < 0) { const cl = [0, 1].map(j => { const a = p0.map(c => c[j]); return Math.max(-q.R - Math.min(...a), Math.min(q.R - Math.max(...a), s[j])); }); put(p0.map(c => [c[0] + cl[0], c[1] + cl[1]])); } else put(r); } return; }
        if (!told && Math.hypot(...d) > .5) { told = true; ctx.toast('Objek ini tidak boleh diseret. Di sini, hanya cermin yang boleh memindahkannya.'); ctx.sfx('bad'); }
      }
    });
    draw();
    return { commit, undo, get pts() { return pts; }, get T() { return cur(); }, get busy() { return busy; } };
  }

  /* ---------- misi tempa imej ---------- */
  function forge(ctx, q) {
    const S = ctx.stage, U = TR.ui, T = q.T, P = q.obj, n = P.length, at = P.map(p => p.slice()), ok = P.map(() => false); let v = 0, used = 0, busy = false;
    tint(S)(T, G.centroid(P)); const mm = S.mirror(T); mm.el.style.pointerEvents = 'none'; tag(S, mm, [P]); S.poly(P, { kind: 'obj', labels: true }).el.style.pointerEvents = 'none';
    const edges = P.map((p, i) => S.seg(p, p, { cls: 'edge' }).show(false)), gs = P.map(() => guide(S)), dots = P.map((p, i) => S.dot(p, { cls: 'im', label: L[i] + '′', r: 9, hit: 38 }));
    const seg = U.seg('Titik imej', P.map((_, i) => [i, L[i] + '′', 'Imej ' + L[i]]), 0, i => { if (ok[i] || busy) return draw(); v = i; draw(); });
    const w = TR.el('div', 'xy'), set = ax => c => { if (busy || ctx.ended) return draw(); at[v][ax] = c; draw(); }, x = U.stepper('x', 0, { min: -q.R, max: q.R }, set(0)), y = U.stepper('y', 0, { min: -q.R, max: q.R }, set(1)); w.append(x.el, y.el);
    const rd = TR.el('p', 'rd'), tb = U.coords(), go = U.btn('', 'pri', () => place()); ctx.panel.append(seg.el, w, rd, tb.el); ctx.actions.append(go);
    const home = i => G.eq(at[i], P[i]);
    function draw() {
      dots.forEach((d, i) => { d.set(at[i]); d.el.classList.toggle('sel', i === v && !ctx.ended); d.el.classList.toggle('ok', ok[i]); d.el.classList.toggle('home', home(i)); const t = d.el.querySelector('.dl'); t.setAttribute('x', ok[i] ? 34 : 0); t.setAttribute('y', ok[i] ? 8 : at[i][1] < q.R - 1 ? -24 : 38); });
      gs.forEach((g, i) => { const on = !home(i); g.show(on); if (on) g.set(T, P[i], at[i], i === v || ok[i], judge(T, P[i], at[i]).why !== 'serong'); });
      edges.forEach((e, i) => { const j = (i + 1) % n, on = ok[i] && ok[j]; e.show(on); if (on) e.set(at[i], at[j]); });
      seg.set(v); seg.buttons.forEach((b, i) => { b.classList.toggle('done', ok[i]); }); x.set(at[v][0]); y.set(at[v][1]); go.textContent = `Letak ${L[v]}′` + (home(v) ? '' : ' di ' + TR.txt.co(at[v])); go.disabled = busy || ctx.ended;
      rd.innerHTML = home(v) ? `<span><b>${L[v]}</b> berada <b>${gap(T, P[v])}</b> unit dari cermin</span>` : `<span><b>${L[v]}</b> ke cermin <b>${gap(T, P[v])}</b></span><i></i><span>cermin ke <b>${L[v]}′ ${gap(T, at[v])}</b> unit</span>`;
      tb.set(P, at); [...tb.el.querySelectorAll('.cb .c-img')].forEach((e, i) => { if (home(i)) e.innerHTML = `<b>${L[i]}′</b>(?)`; e.classList.toggle('ok', ok[i]); }); ctx.moves(used, 'letakan');
    }
    async function place() {
      if (busy || ctx.ended) return; const i = v, p = at[i].slice(); if (home(i)) { ctx.toast(`Gerakkan ${L[i]}′ ke sebelah cermin dahulu.`); return; }
      const r = judge(T, P[i], p); used++;
      if (r.ok) {
        ok[i] = true; ctx.sfx('orb'); S.burst(p, 9); const nx = ok.indexOf(false); if (nx >= 0) { v = nx; draw(); return ctx.toast(`${L[i]}′ tepat: ${TR.txt.n(r.d)} unit dari cermin pada kedua-dua sisi.`); }
        busy = true; draw(); const img = S.poly(P, { kind: 'img', labels: false }); dots.forEach(d => d.el.classList.add('fin')); await S.run(img, P, T, 850); if (S.dead) return;
        ctx.win({ used, at: G.centroid(at), explain: '<p class="sum">Garis yang menyambungkan setiap titik dengan imejnya berserenjang dengan cermin dan dibahagi dua sama panjang.</p>' + TR.txt.explain(T, P) }); return;
      }
      busy = true; draw(); ctx.sfx('bad'); S.shake();
      ctx.toast(r.why === 'serong' ? `Garis dari ${L[i]} ke ${L[i]}′ mesti serenjang dengan cermin. Nilai x mesti kekal ${TR.txt.n(P[i][0])}.` : r.why === 'sisi' ? `${L[i]}′ mesti berada di sebelah cermin yang bertentangan dengan ${L[i]}.` : `${L[i]} berada ${TR.txt.n(r.d)} unit dari cermin, tetapi titik ini ${TR.txt.n(r.e)} unit. Kedua-dua jarak mesti sama.`, 'bad');
      await S.wait(TR.reduced() ? 300 : 900); await S.tween(350, f => { at[i] = [p[0] + (P[i][0] - p[0]) * f, p[1] + (P[i][1] - p[1]) * f]; dots[i].set(at[i]); gs[i].show(false); }); at[i] = P[i].slice(); busy = false; draw();
    }
    dots.forEach((d, i) => S.onDrag(d.el, {
      start() { if (busy || ctx.ended || ok[i]) return false; v = i; ctx.sfx('pick'); draw(); },
      move(p) { if (busy) return; const c = S.snap(p); if (!G.eq(c, at[i])) { at[i] = c; ctx.sfx('tick'); draw(); } },
      end(p, d, moved) { if (moved && !home(i)) place(); }
    }));
    S.onTap(p => { if (busy || ctx.ended) return; const k = P.findIndex((c, i) => !ok[i] && G.dist(c, p) < .8); if (k >= 0) { v = k; return draw(); } if (ok.some((o, i) => o && G.eq(at[i], p))) return; at[v] = p; draw(); place(); });
    draw();
    return { place, get at() { return at; }, get busy() { return busy; } };
  }

  TR.modules.mirror = {
    name: 'Mirror Dimension', about: 'Letakkan cermin, lihat imejnya terbentuk secara langsung, kemudian pantulkan objek ke sisi bertentangan.',
    missions, simulate,
    sandbox: { R: 8, obj: [[-6, 1], [-2, 2], [-5, 6]], mir: [{ l: 'x' }, { l: 'y' }, { l: 'x=k', k: 1, free: 1 }, { l: 'y=k', k: -1, free: 1 }, { l: 'y=x' }, { l: 'y=-x' }], start: 1 },
    free: 'Seret objek, bucu atau cermin. Lihat imejnya.',
    start: (ctx, q) => q.forge ? forge(ctx, q) : play(ctx, q)
  };
})();
