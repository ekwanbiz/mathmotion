/* Rotation Chamber: objek berputar mengelilingi pusat yang dipilih, seperti memutar roda. */
(() => {
  const TR = globalThis.TR, G = TR.geo, L = 'ABCDEFGH', DEG = Math.PI / 180;
  TR.modules = TR.modules || {};
  const rect = ([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]], R = (c, d, dir) => ({ t: 'R', c, d, dir }), rot = (c, a) => R(c, Math.abs(a), a < 0 ? 'ikut' : 'lawan');
  const mod = a => ((a % 360) + 360) % 360, signed = T => T.dir === 'ikut' ? -T.d : T.d;

  /* ---------- peraturan tulen ---------- */
  /* Sudut pertama (darjah) apabila poligon P bertindih dengan W semasa berputar a darjah pada c; null jika laluan bebas.
     Keadaan bertindih hanya boleh berubah apabila satu bucu melintasi satu sisi, jadi semua sudut itu diselesaikan
     secara tepat (bulatan bertemu garis) dan setiap selang diuji sekali. Bersentuh di tepi dibenarkan. */
  function sweep(P, c, a, W) {
    const s = Math.sign(a), end = Math.abs(a), ev = [0, end];
    const meet = (A, B, k) => A.forEach(p => { // bucu A berputar k arah, sisi B diam
      const r = G.dist(p, c), al = Math.atan2(p[1] - c[1], p[0] - c[0]); if (r < 1e-9) return;
      B.forEach((u, i) => { const v = B[(i + 1) % B.length], n = [v[1] - u[1], u[0] - v[0]], m = ((u[0] - c[0]) * n[0] + (u[1] - c[1]) * n[1]) / Math.hypot(...n) / r; if (Math.abs(m) > 1) return; const f = Math.atan2(n[1], n[0]), g = Math.acos(m); [f + g, f - g].forEach(t => { const d = mod((t - al) / DEG * k); if (d < end) ev.push(d); }); });
    });
    meet(P, W, s); meet(W, P, -s); ev.sort((x, y) => x - y);
    for (let i = 1; i < ev.length; i++) if (ev[i] - ev[i - 1] > 1e-5 && G.overlap(G.apply(rot(c, s * (ev[i] + ev[i - 1]) / 2), P), W)) return ev[i - 1];
    return null;
  }
  const outside = (r, Q) => Q.findIndex(p => p.some(v => Math.abs(v) > r + 1e-9));
  /* satu putaran; used = indeks tiang yang telah digunakan */
  function turn(q, pts, T, used = []) {
    if (!mod(T.d)) return { why: 'sudut' };
    const i = q.pil ? q.pil.findIndex(p => G.eq(p, T.c)) : -1;
    if (q.pil ? i < 0 : q.c ? !G.eq(q.c, T.c) : outside(q.R, [T.c]) >= 0) return { why: 'pusat' };
    if (q.once && used.includes(i)) return { why: 'guna' };
    const img = G.apply(T, pts), out = outside(q.R, img); if (out >= 0) return { why: 'luar', out, img };
    let hit = null; (q.walls || []).forEach((w, k) => { const at = sweep(pts, T.c, signed(T), rect(w)); if (at != null && (!hit || at < hit.at)) hit = { why: 'dinding', at, k, img }; });
    return hit || { ok: true, img, i };
  }
  function simulate(q, sol) {
    let pts = q.obj; const used = [];
    for (const T of sol) { const r = turn(q, pts, T, used); if (!r.ok) return { ok: false, used: used.length, why: r.why }; pts = r.img; used.push(r.i); }
    return { ok: G.same(pts, q.goal), used: used.length };
  }

  /* ---------- misi ---------- */
  const missions = [
    { title: 'Roda Pertama', c: [0, 0], obj: [[-5, 2], [-2, 3], [-4, 6]], solution: [R([0, 0], 90, 'ikut')],
      brief: 'Seret objek mengelilingi <b>pusat O</b>, atau pilih sudut dan arah. Putar objek ke dalam dok emas.',
      hint: 'Bayangkan garis dari O ke A dan dari O ke dok A. Sudut antara dua garis itu ialah sudut putaran. Pergerakan ke kanan melalui bahagian atas ialah ikut arah jam.' },
    { title: 'Pusat Beralih', c: [1, -1], obj: [[3, 0], [6, 1], [5, 4], [3, 3]], solution: [R([1, -1], 180, 'lawan')],
      brief: 'Pusat putaran kini di <b>(1, −1)</b>, bukan di O. Tentukan sudut yang membawa objek ke dok.',
      hint: 'Sambungkan A dengan dok A. Garis itu melalui pusat, jadi A dan imejnya berada pada sisi bertentangan pusat.' },
    { title: 'Pusat yang Hilang', find: true, obj: [[3, 1], [6, 2], [4, 5]], solution: [R([1, -2], 90, 'lawan')],
      brief: 'Pusat putaran hilang. Seret <b>pusat</b> ke kedudukan yang betul, kemudian pilih sudut dan arah.',
      hint: 'Pusat sama jarak dari A dan dok A. Tekan Pembahagi untuk melukis pembahagi dua sama serenjang bagi AA′ dan BB′. Kedua-dua garis bertemu di pusat.' },
    { title: 'Tiga Tiang', obj: [[-3, -3], [0, -3], [-3, -1]], pil: [[3, -1], [-5, -1], [-1, -4]], solution: [R([-1, -4], 180, 'lawan'), R([-5, -1], 90, 'lawan')],
      brief: 'Hanya <b>tiang</b> P, Q dan R boleh menjadi pusat. Rantaikan dua putaran untuk sampai ke dok.',
      hint: 'Jumlah sudut dua putaran mesti sama dengan sudut antara objek dengan dok, iaitu 270° lawan arah jam. Cuba 180° dahulu pada tiang yang paling dekat dengan objek.' },
    { title: 'Jalan Jauh', obj: [[-1, -4], [2, -4], [-1, -2]], pil: [[-2, 1], [5, 4], [3, 1]], walls: [[-6, 3, -2, 4], [-6, -5, -2, -4]], solution: [R([-2, 1], 180, 'lawan'), R([5, 4], 270, 'ikut')],
      brief: 'Objek tidak boleh terkena <b>dinding</b> semasa berputar. Jalan pendek mungkin tersekat.',
      hint: 'Mulakan dengan 180° pada tiang P dan pilih arah yang tidak terhalang. Kemudian ingat: 90° ke satu arah memberi imej yang sama dengan 270° ke arah bertentangan.' },
    { title: 'Tiang Rapuh', once: true, obj: [[-5, -4], [-3, -4], [-5, -1]], pil: [[1, 0], [3, -5], [5, 0], [3, 3]], walls: [[-1, 2, 0, 5], [-1, -3, 4, -2]], solution: [R([1, 0], 180, 'lawan'), R([3, 3], 90, 'ikut'), R([5, 0], 270, 'ikut')],
      brief: 'Setiap tiang runtuh selepas <b>sekali guna</b>. Sampai ke dok tanpa terkena dinding.',
      hint: 'Satu tiang tidak diperlukan. Bawa objek ke sebelah kanan dahulu dengan 180° pada P. Tiang S digunakan sebelum R, dan putaran terakhir perlu mengambil jalan jauh.' }
  ].map((q, i) => ({ id: 'rotation-' + (i + 1), R: 7, unit: 'putaran', goal: G.chain(q.solution, q.obj), par: q.solution.length, ...q }));

  /* ---------- pentas ---------- */
  function chamber(S) { // lantai batu bulat dengan takuk sudut setiap 15 darjah
    const { mk, X, Y, U, R } = S, g = mk('g', { class: 'floor' }), o = [X(0), Y(0)], r = (R + .45) * U; S.lay.grid.prepend(g);
    [[r, 'f0'], [r * .94, 'f1'], [r * .62, 'f1'], [r * .3, 'f1']].forEach(([n, c]) => mk('circle', { cx: o[0], cy: o[1], r: n, class: c }, g));
    let d = '', big = ''; for (let i = 0; i < 24; i++) { const a = i * 15 * DEG, k = i % 6 ? i % 2 ? .97 : .955 : .9, s = `M${o[0] + r * Math.cos(a)} ${o[1] + r * Math.sin(a)}L${o[0] + r * k * Math.cos(a)} ${o[1] + r * k * Math.sin(a)}`; i % 6 ? d += s : big += s; }
    mk('path', { class: 'f2', d }, g); mk('path', { class: 'f3', d: big }, g);
    const e = r + 4, k = r * .36; [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => mk('path', { class: 'f4', d: `M${o[0] + a * e} ${o[1] + b * e}h${-a * k}L${o[0] + a * e} ${o[1] + b * (e - k)}Z` }, g));
  }
  function wheel(S) { // gear kecil pada pusat, berpusing bersama objek
    const g = S.mk('g', { class: 'gear' }, S.lay.under), n = S.mk('g', {}, g); S.mk('circle', { r: 34, class: 'w-a' }, n);
    let d = ''; for (let i = 0; i < 12; i++) { const a = i * 30 * DEG, k = i % 3 ? 41 : 48; d += `M${34 * Math.cos(a)} ${34 * Math.sin(a)}L${k * Math.cos(a)} ${k * Math.sin(a)}`; } S.mk('path', { d, class: 'w-b' }, n);
    return { set(c, a) { g.setAttribute('transform', `translate(${S.X(c[0])} ${S.Y(c[1])})`); n.setAttribute('transform', `rotate(${-a})`); } };
  }
  const tips = P => { const c = G.centroid(P); return P.map(p => { const d = G.dist(p, c) || 1; return [p[0] + (p[0] - c[0]) / d * .62, p[1] + (p[1] - c[1]) / d * .62]; }); };
  const other = (d, dir) => `${360 - d}° ${TR.txt.dir(dir === 'ikut' ? 'lawan' : 'ikut')}`;

  function start(ctx, q) {
    const S = ctx.stage, U = TR.ui, x = TR.txt, free = ctx.free, STEP = free ? 15 : 90, MAX = 360 - STEP, open = !q.c && !q.pil;
    let pts = q.obj, c = q.c || (q.pil && q.pil[0]) || q.c0 || [0, 0], a = q.a || 0, dir = a < 0 ? 'ikut' : 'lawan', busy = false, who = -1, tool = false; const hist = [];
    chamber(S); const walls = (q.walls || []).map(w => S.wall(rect(w)));
    if (q.goal) S.poly(q.goal, { kind: 'target', labels: true });
    const gear = wheel(S), ring = S.mk('circle', { class: 'orbit' }, S.lay.under), bis = [0, 1].map(() => [S.seg([0, 0], [0, 0], { cls: 'bi' }), S.seg([0, 0], [0, 0])]);
    const arcs = pts.map((p, i) => S.arc(c, p, 0, { cls: i ? 'thin' : '' })), rad = [0, 1].map(() => S.seg(c, c, { cls: 'rad' }));
    const ghost = S.poly(pts, { kind: 'ghost', labels: true, prime: '′' }), obj = S.poly(pts, { kind: 'obj', labels: true });
    const lab = S.mk('text', { class: 'deg' }, S.lay.over), pil = (q.pil || []).map((p, i) => S.dot(p, { cls: 'pil', r: 8, hit: 44, label: 'PQRS'[i] }));
    const pin = q.pil ? null : S.dot(c, { cls: 'pin' + (open ? '' : ' fix'), r: 8, hit: 44 }), grip = S.dot(c, { cls: 'grip', r: 7, hit: 44 }), verts = free ? pts.map(p => S.dot(p, { cls: 'vert', r: 7, hit: 34 })) : [];
    const T = () => R(c, Math.abs(a), dir), usedI = () => hist.map(h => h.i), locked = () => busy || ctx.ended, ph = () => G.dist(pts[0], c) > .4 ? 0 : pts.reduce((b, p, i) => G.dist(p, c) > G.dist(pts[b], c) ? i : b, 0);

    /* ---- panel ---- */
    const ds = U.seg('Sudut putaran', [90, 180, 270].map(d => [d, d + '°']), 0, d => { if (locked()) return draw(); setA(dir === 'ikut' ? -d : d); });
    const dr = U.seg('Arah putaran', [['lawan', TR.icon('ccw') + 'Lawan arah jam'], ['ikut', TR.icon('cw') + 'Ikut arah jam']], dir, d => { if (locked()) return draw(); dir = d; setA(d === 'ikut' ? -Math.abs(a) : Math.abs(a)); });
    const turnIc = (b, f) => b.querySelector('svg').innerHTML = `<path d="M19 12a7 7 0 1 1-3-5.700M16.500 2.500l-.3 4.200 4.200.4"${f ? ' transform="translate(24 0) scale(-1 1)"' : ''}/>`; turnIc(dr.buttons[0], true); turnIc(dr.buttons[1]);
    let sl, pk, px, py, ps;
    if (free) { sl = TR.el('label', 'sld', '<span>Sudut</span><input type="range" min="0" max="345" step="15" aria-label="Sudut putaran"><output></output>'); const r = sl.querySelector('input'); r.addEventListener('input', () => { if (locked()) return draw(); ctx.sfx('tick'); setA(dir === 'ikut' ? -r.value : +r.value); }); pk = U.seg('Titik yang diubah', [[-1, 'Pusat'], ...pts.map((_, i) => [i, 'Bucu ' + L[i]])], -1, i => { who = i; draw(); }); }
    if (open) {
      const mv = k => n => { if (locked()) return draw(); if (who < 0) setC(c.map((v, i) => i === k ? n : v)); else setV(who, pts[who].map((v, i) => i === k ? n : v)); }, o = { min: -q.R, max: q.R };
      px = U.stepper(free ? 'x' : 'Pusat x', c[0], o, mv(0)); py = U.stepper(free ? 'y' : 'Pusat y', c[1], o, mv(1));
    }
    if (q.pil) ps = U.seg('Tiang pusat', q.pil.map((p, i) => [i, `<b>${'PQRS'[i]}</b>${x.co(p)}`]), 0, i => pickP(i));
    const rd = TR.el('p', 'rd'), co = U.coords(), xy = open && TR.el('div', 'xy'); if (xy) xy.append(px.el, py.el);
    ctx.panel.append(...(free ? [pk.el, xy, sl, dr.el] : [...(ps ? [ps.el] : []), ds.el, dr.el, ...(xy ? [xy] : [])]), rd, co.el);
    const go = U.btn('Putar', 'pri', () => commit()), un = U.btn(TR.icon('undo') + 'Undur', 'sec', () => undo()); ctx.actions.append(go, un);
    if (q.find) { const b = U.btn('Pembahagi', 'sec', () => { tool = !tool; b.setAttribute('aria-pressed', tool); ctx.sfx('pick'); if (tool) ctx.toast('Garis putih ialah pembahagi dua sama serenjang bagi AA′ dan BB′. Pusat sama jarak dari A dan A′, jadi pusat berada pada garis ini.'); draw(); }); b.setAttribute('aria-pressed', false); ctx.actions.append(b); }

    /* ---- keadaan ---- */
    const setA = n => { n = n || 0; if (n) dir = n < 0 ? 'ikut' : 'lawan'; a = n; draw(); };
    const setC = p => { if (G.eq(p, c)) return draw(); c = p; ctx.sfx('tick'); draw(); };
    const put = P => { if (outside(q.R, P) >= 0 || Math.abs(G.area(P)) < .5) return draw(); if (!G.same(P, pts)) { pts = P; draw(); } };
    const setV = (i, p) => put(pts.map((o, k) => k === i ? p : o));
    function pickP(i) { if (locked()) return draw(); if (q.once && usedI().includes(i)) { fail(`Tiang ${'PQRS'[i]} sudah digunakan. Setiap tiang hanya boleh menjadi pusat sekali.`); return draw(); } setC(q.pil[i]); }

    function draw(vis = a) {
      const Q = G.apply(T(), pts), V = G.apply(rot(c, vis), pts), i = ph(), on = Math.abs(vis) > .5, out = outside(q.R, Q) >= 0, u = usedI();
      obj.set(pts); ghost.set(V).show(on).cls('bad', a !== 0 && (out || (q.walls || []).some(w => G.overlap(Q, rect(w)))));
      gear.set(c, vis); ring.setAttribute('cx', S.X(c[0])); ring.setAttribute('cy', S.Y(c[1])); ring.setAttribute('r', G.dist(pts[i], c) * S.U);
      arcs.forEach((e, k) => { e.set(c, pts[k], vis).show(on); e.el.classList.toggle('thin', k !== i); }); rad[0].set(c, pts[i]); rad[1].set(c, V[i]).show(on);
      pin && pin.set(c); grip.set(V[i]); verts.forEach((d, k) => d.set(pts[k]).el.classList.toggle('sel', k === who));
      pil.forEach((d, k) => { d.el.classList.toggle('on', G.eq(q.pil[k], c)); d.el.classList.toggle('spent', !!q.once && u.includes(k)); });
      if (q.find) bis.forEach((b, k) => { const p = pts[k], g = q.goal[k], m = [(p[0] + g[0]) / 2, (p[1] + g[1]) / 2], d = G.dist(p, g) || 1, n = [(p[1] - g[1]) / d * 30, (g[0] - p[0]) / d * 30]; b[0].set([m[0] - n[0], m[1] - n[1]], [m[0] + n[0], m[1] + n[1]]).show(tool); b[1].set(p, g).show(tool); });
      // label sudut di tempat paling lapang sepanjang lengkok
      lab.style.display = on ? '' : 'none';
      if (on) {
        const r = G.dist(pts[i], c), al = Math.atan2(pts[i][1] - c[1], pts[i][0] - c[0]), av = [...tips(pts), ...tips(V), ...(q.goal ? tips(q.goal) : []), ...(q.pil || []).flatMap(p => [p, [p[0], p[1] + .7]]), c, V[i], pts[i]]; let best = -1, bp;
        for (const f of [.5, .4, .6, .3, .7]) for (const k of [r + .75, r - .75, r * .55, 1.7]) { const t = al + vis * DEG * f, p = [c[0] + k * Math.cos(t), c[1] + k * Math.sin(t)]; if (k < 1 || Math.abs(p[0]) > S.R - .4 || Math.abs(p[1]) > S.R - .4) continue; const s = Math.min(1.5, ...av.map(o => Math.hypot((o[0] - p[0]) * .75, o[1] - p[1]))) - ([pts, V, ...(q.walls || []).map(rect)].some(o => G.inside(o, p)) ? .5 : 0) - Math.abs(f - .5) * .3; if (s > best) { best = s; bp = p; } }
        bp = bp || [c[0], c[1] + .8]; lab.setAttribute('x', S.X(bp[0])); lab.setAttribute('y', S.Y(bp[1]) + 9); lab.textContent = Math.abs(a) + '°';
      }
      const d = Math.abs(a); ds.set(d); dr.set(dir); if (sl) { sl.querySelector('input').value = d; sl.querySelector('output').textContent = d + '°'; } if (pk) pk.set(who);
      if (px) { const p = who < 0 ? c : pts[who]; px.set(p[0]); py.set(p[1]); }
      if (ps) { ps.set(q.pil.findIndex(p => G.eq(p, c))); ps.buttons.forEach((b, k) => b.classList.toggle('spent', !!q.once && u.includes(k))); }
      const n = L[i], note = !d ? 'Seret objek mengelilingi pusat untuk memutarnya' : out ? '<span class="no">Imej terkeluar dari grid</span>' : d === 180 ? '180°: kedua-dua arah memberi imej sama' : `Imej sama dengan ${other(d, dir)}`;
      rd.innerHTML = `<span>Pusat <b>${x.co(c)}</b>, jarak ke ${n} dan ${n}′ <b>${x.n(G.dist(pts[i], c))}</b> unit</span><span>${note}</span>`;
      co.set(pts, Q); un.disabled = !hist.length; if (!free) ctx.moves(hist.length, 'putaran');
    }

    /* ---- gerakan ---- */
    const fail = m => { ctx.toast(m, 'bad'); ctx.sfx('bad'); S.shake(); }, ms = d => 380 + 4.2 * d;
    const quiet = b => { busy = b; S.svg.classList.toggle('busy', b); go.disabled = b; if (b) un.disabled = true; };
    const spin = (P, t, f0, f1, time) => S.tween(time, f => { const k = f0 + (f1 - f0) * f; obj.set(G.partial(t, P, k)); gear.set(t.c, signed(t) * k); });
    async function commit() {
      if (locked()) return; const t = T(), P = pts, r = turn(q, P, t, usedI());
      if (r.why === 'sudut') return fail('Sudut masih 0°. Seret objek mengelilingi pusat, atau pilih sudut dan arah.');
      if (r.why === 'guna') return fail('Tiang ini sudah digunakan. Pilih tiang lain sebagai pusat.');
      if (r.why === 'luar') return fail(`${L[r.out]}′${x.co(r.img[r.out])} terkeluar dari grid. Ubah ${q.c ? 'sudut atau arah' : 'pusat, sudut atau arah'}.`);
      quiet(true); ctx.sfx('go'); ghost.show(false); lab.style.display = 'none';
      if (r.why === 'dinding') {
        const f = r.at / t.d, W = walls[r.k].el; await spin(P, t, 0, f, Math.max(140, ms(r.at))); W.classList.add('lit'); obj.cls('bad', true);
        fail(`Objek terkena dinding selepas berputar kira-kira ${Math.round(r.at)}°. ${t.d === 180 ? 'Cuba 180° ikut arah yang bertentangan.' : `Imej yang sama boleh dicapai dari arah bertentangan: 360° − ${t.d}° = ${360 - t.d}°.`}`);
        await S.wait(TR.reduced() ? 300 : 700); obj.cls('bad', false); await spin(P, t, f, 0, 340); W.classList.remove('lit'); quiet(false); return draw();
      }
      const trail = S.poly(P, { kind: 'trail' }), tr = S.arc(c, P[ph()], a, { cls: 'past' }); if (free && hist.length) hist[hist.length - 1].hide(true);
      const h = { P, T: t, i: r.i, hide(v) { trail.show(!v); tr.show(!v); }, remove() { trail.remove(); tr.remove(); } }; hist.push(h);
      await spin(P, t, 0, 1, ms(t.d)); if (S.dead) return; pts = r.img; quiet(false);
      if (!free && G.same(pts, q.goal)) return won();
      if (!free) a = 0;
      if (q.once) { const n = q.pil.findIndex((_, i) => !usedI().includes(i)); if (n >= 0) c = q.pil[n]; }
      draw(); if (free) return;
      if (q.once && hist.length === q.pil.length) return fail('Semua tiang sudah digunakan. Tekan Undur untuk mencuba susunan lain.');
      if (q.par === 1) {
        const id = G.identify(P, q.goal), ok = id && mod(signed(id)) === mod(signed(t));
        ctx.toast(`${ok ? 'Sudut dan arah sudah betul, tetapi pusatnya belum tepat.' : 'Sudut atau arah belum sepadan dengan dok.'} A kini di ${x.co(pts[0])}, dok A di ${x.co(q.goal[0])}. Tekan Undur.`);
      }
    }
    function won() {
      ghost.show(false); grip.show(false); lab.style.display = 'none'; [...arcs, ...rad].forEach(e => e.show(false)); go.disabled = un.disabled = true; const l = hist[hist.length - 1]; co.set(l.P, pts); ctx.moves(hist.length, 'putaran');
      const n = hist.length, ex = hist.slice(-3), eq = l.T.d === 180 ? 'Putaran 180° ikut arah jam dan lawan arah jam memberi imej yang sama.' : `Putaran ${l.T.d}° ${x.dir(l.T.dir)} memberi imej yang sama dengan ${other(l.T.d, l.T.dir)} pada pusat yang sama${q.walls ? ', tetapi laluannya berbeza' : ''}.`;
      ctx.win({ used: n, at: G.centroid(pts), explain: `<p class="sum">${n > 1 ? `${n} putaran berturut-turut mengekalkan orientasi objek. ` : ''}${eq}${n > 3 ? ' Tiga putaran terakhir:' : ''}</p>` + ex.map(h => x.explain(h.T, h.P)).join('') });
    }
    async function undo() {
      if (locked() || !hist.length) return; const h = hist.pop(); quiet(true); ctx.sfx('pick'); ghost.show(false); lab.style.display = 'none'; arcs.forEach(e => e.show(false)); h.remove(); if (free && hist.length) hist[hist.length - 1].hide(false); c = h.T.c;
      await spin(h.P, h.T, 1, 0, 380); if (S.dead) return; pts = h.P; dir = h.T.dir; a = free ? signed(h.T) : 0; quiet(false); draw();
    }

    /* ---- seretan ---- */
    const ang = p => Math.atan2(p[1] - c[1], p[0] - c[0]) / DEG;
    const turnDrag = (h, tap) => { let raw, last; S.onDrag(h.el, {
      start(p) { if (locked()) return false; raw = a; last = G.dist(p, c) > .3 ? ang(p) : null; ctx.sfx('pick'); },
      move(p) {
        if (locked() || G.dist(p, c) < .3) return; const n = ang(p); if (last == null) { last = n; return; }
        raw = Math.max(-MAX - STEP * .45, Math.min(MAX + STEP * .45, raw + mod(n - last + 180) - 180)); last = n;
        const s = Math.max(-MAX, Math.min(MAX, Math.round(raw / STEP) * STEP)) || 0; if (s !== a) { a = s; if (s) dir = s < 0 ? 'ikut' : 'lawan'; ctx.sfx('tick'); }
        const e = (raw - s) / STEP * 2; draw(s + e * e * e * STEP / 2); // lekat pada gandaan, bergerak lancar di antaranya
      },
      end(p, d, moved) { if (locked()) return; if (!moved) { tap && open && setC(S.snap(p)); return; } const e = (raw - a) / STEP * 2, z = e * e * e * STEP / 2, k = a; S.tween(130, f => { if (!busy && a === k) draw(k + z * (1 - f)); }); }
    }); };
    turnDrag(ghost, true); turnDrag(grip);
    if (free) { let P0; S.onDrag(obj.el, { start() { if (locked()) return false; P0 = pts; ctx.sfx('pick'); }, move(p, d) { if (busy) return; const m = d.map((v, k) => { const z = P0.map(o => o[k]); return Math.max(Math.ceil(-q.R - Math.min(...z)), Math.min(Math.floor(q.R - Math.max(...z)), Math.round(v))); }); put(P0.map(o => [G.clean(o[0] + m[0]), G.clean(o[1] + m[1])])); }, end(p, d, moved) { if (!moved && !locked()) setC(S.snap(p)); } }); } else turnDrag(obj, true);
    if (open) { S.onDrag(pin.el, { start() { if (locked()) return false; who = -1; ctx.sfx('pick'); draw(); }, move(p) { if (!busy) setC(S.snap(p)); } }); S.onTap(p => { if (!locked()) { who = -1; setC(p); } }); }
    pil.forEach((d, i) => S.onDrag(d.el, { start() { if (locked()) return false; ctx.sfx('pick'); pickP(i); } }));
    verts.forEach((d, i) => S.onDrag(d.el, { start() { if (locked()) return false; who = i; ctx.sfx('pick'); draw(); }, move(p) { if (!busy) setV(i, S.snap(p)); } }));
    pil.forEach((d, i) => { // label tiang pada sisi yang paling lapang
      const p = q.pil[i], av = [...tips(pts), ...tips(q.goal), ...pts, ...q.goal, ...q.pil.filter(o => o !== p)], bx = [pts, q.goal, ...(q.walls || []).map(rect)]; let best = -9, b;
      [[0, .75], [0, -.75], [.7, 0], [-.7, 0]].forEach((o, k) => { const l = [p[0] + o[0], p[1] + o[1]], n = Math.min(1.2, ...av.map(v => G.dist(v, l))) - (bx.some(P => G.inside(P, l)) ? 1 : 0) - k * .05; if (n > best) { best = n; b = o; } });
      const t = d.el.querySelector('.dl'); t.setAttribute('x', b[0] * S.U); t.setAttribute('y', -b[1] * S.U + 8);
    });
    if (free) ctx.panel.closest('.play').classList.add('lab');
    draw();
    return { commit, undo, get pts() { return pts; }, get T() { return T(); }, get a() { return a; }, get c() { return c; }, get busy() { return busy; } };
  }

  TR.modules.rotation = {
    name: 'Rotation Chamber', about: 'Pilih pusat, sudut dan arah, kemudian putar objek seperti roda sehingga masuk ke dok.',
    missions, sandbox: { R: 8, obj: [[2, 1], [6, 2], [3, 5]], c0: [-1, 0], a: 60 }, free: 'Seret pusat, bucu atau objek. Seret imej untuk memutarnya.',
    simulate, start, rules: { turn, sweep }
  };
})();
