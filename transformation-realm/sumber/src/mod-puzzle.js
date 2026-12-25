/* Transformation Puzzle: imbas objek dan imej misteri, bina transformasinya, kemudian aktifkan rune. */
(() => {
  const TR = globalThis.TR, G = TR.geo, L = 'ABCDEFGH', DEG = Math.PI / 180;
  TR.modules = TR.modules || {};
  const T = (...v) => ({ t: 'T', v }), M = (l, k) => k == null ? { t: 'M', l } : { t: 'M', l, k }, R = (c, d, dir) => ({ t: 'R', c, d, dir });
  const mod = a => ((a % 360) + 360) % 360, sub = (p, q) => [G.clean(p[0] - q[0]), G.clean(p[1] - q[1])], cross = (u, v) => u[0] * v[1] - u[1] * v[0], zero = v => Math.hypot(...v) < 1e-6;
  const NAME = { T: 'Translasi', M: 'Pantulan', R: 'Putaran' }, LINES = ['x=k', 'y=k', 'y=x', 'y=-x'];

  /* ---------- peraturan tulen ---------- */
  // x = 0 ialah paksi-y dan y = 0 ialah paksi-x
  const norm = X => X.t === 'M' && !X.k ? M({ 'x=k': 'y', 'y=k': 'x' }[X.l] || X.l) : X;
  const fam = X => ({ x: 'y=k', y: 'x=k' })[X.l] || X.l;
  /* satu lontaran rune X ke atas pts; used = jenis rune yang sudah digunakan (misi gabungan) */
  function cast(q, pts, X, used = []) {
    if (q.runes && !q.runes.includes(X.t)) return { why: 'tiada' };
    if (q.runes && used.includes(X.t)) return { why: 'guna' };
    if (X.t === 'T' && zero(X.v)) return { why: 'kosong' };
    if (X.t === 'M' && !(q.axes ? ['x', 'y'].includes(norm(X).l) : LINES.includes(fam(X)))) return { why: 'garis' };
    if (X.t === 'R' && (!mod(X.d) || mod(X.d) % 90 || X.c.some(v => Math.abs(v) > q.R) || (q.atO && !zero(X.c)))) return { why: 'pusat' };
    const img = G.apply(X, pts), out = img.findIndex(p => p.some(v => Math.abs(v) > q.R));
    if (out >= 0) return { why: 'luar', out, img };
    if ((q.zones || []).some(z => G.overlap(img, z))) return { why: 'zon', img };
    return { ok: true, img };
  }
  function simulate(q, sol) {
    if (!q.runes) { let used = 0; for (const X of sol) { const r = cast(q, q.obj, X); if (!r.ok) return { ok: false, used, why: r.why }; used++; if (G.same(r.img, q.goal)) return { ok: true, used }; } return { ok: false, used, why: 'belum sepadan' }; }
    let pts = q.obj; const used = [];
    for (const X of sol) { const r = cast(q, pts, X, used); if (!r.ok) return { ok: false, used: used.length, why: r.why }; pts = r.img; used.push(X.t); if (G.same(pts, q.goal)) return { ok: true, used: used.length }; }
    return { ok: false, used: used.length, why: 'belum sepadan' };
  }

  /* ---------- bukti matematik ---------- */
  const spin = P => G.area(P) > 0 ? 'lawan arah jam' : 'ikut arah jam', flip = (P, Q) => G.area(P) * G.area(Q) < 0;
  const far = ([a, b]) => [a && `${TR.txt.n(Math.abs(a))} unit ke ${a > 0 ? 'kanan' : 'kiri'}`, b && `${TR.txt.n(Math.abs(b))} unit ke ${b > 0 ? 'atas' : 'bawah'}`].filter(Boolean).join(' dan ');
  const shift = (P, Q) => { const v = sub(Q[0], P[0]); return G.same(G.apply(T(...v), P), Q) ? v : null; };
  const tour = n => L.slice(0, n).split('').join('→');
  function threads(P, Q) { // pemerhatian tentang garis AA′, BB′, CC′
    const D = P.map((p, i) => sub(Q[i], p)), m = D.filter(d => !zero(d));
    if (!m.length) return 'Semua bucu sudah bertindih.';
    if (shift(P, Q)) return `Semua garis selari dan sama panjang: ${TR.txt.n(Math.hypot(...D[0]))} unit.`;
    return m.every(d => Math.abs(cross(d, m[0])) < 1e-6) ? 'Semua garis selari, tetapi panjangnya berbeza.' : 'Garis-garis ini tidak selari.';
  }
  function bisect(P, Q) { // pemerhatian tentang pembahagi dua sama serenjang
    const b = P.map((p, i) => { const n = sub(Q[i], p); return [n, n[0] * (p[0] + Q[i][0]) / 2 + n[1] * (p[1] + Q[i][1]) / 2]; }).filter(x => !zero(x[0])); if (b.length < 2) return '';
    const [n, c] = b[0], o = b.find(x => Math.abs(cross(n, x[0])) > 1e-6);
    if (!o) return b.every(x => Math.abs(c * Math.hypot(...x[0]) * Math.sign(n[0] * x[0][0] + n[1] * x[0][1]) - x[1] * Math.hypot(...n)) < 1e-6) ? 'Semua pembahagi serenjang bertindih pada satu garis.' : 'Semua pembahagi serenjang selari, tidak bertemu.';
    const d = cross(n, o[0]), p = [(c * o[0][1] - o[1] * n[1]) / d, (n[0] * o[1] - o[0][0] * c) / d];
    return b.every(x => Math.abs(x[0][0] * p[0] + x[0][1] * p[1] - x[1]) < 1e-6) ? 'Semua pembahagi serenjang bertemu di satu titik.' : 'Pembahagi serenjang tidak bertemu di satu titik.';
  }
  const orient = (P, Q) => `${tour(P.length)} pada objek ${spin(P)}, pada imej ${spin(Q)}. Orientasi ${flip(P, Q) ? 'songsang' : 'sama'}.`;
  /* mengapa imej sebenar Q (hasil X ke atas P) tidak sama dengan sasaran */
  function diagnose(P, X, Q, goal) {
    const v = shift(Q, goal), i = Q.findIndex((p, k) => !G.eq(p, goal[k])), other = X.t === 'T' ? 'Translasi' : 'Putaran';
    if (G.cover(Q, goal)) return `Bentuknya bertindih, tetapi bucunya tidak sepadan: ${L[i]}′ berada di ${TR.txt.co(Q[i])}, sepatutnya di ${TR.txt.co(goal[i])}.${flip(Q, goal) ? ' Orientasi juga berbeza.' : ''}`;
    if (flip(Q, goal)) return X.t === 'M' ? `Pantulan menyongsangkan orientasi, tetapi ${tour(P.length)} pada imej misteri masih ${spin(goal)} seperti objek. Jadi ini bukan pantulan.` : `Orientasi imej misteri songsang. ${other} tidak mengubah orientasi, jadi ini bukan ${other.toLowerCase()}.`;
    if (v) return X.t === 'T' ? `Jenisnya betul, tetapi imej masih perlu bergerak ${far(v)}.` : X.t === 'M' ? `Arah garis pantulan sudah betul, tetapi garis itu perlu dianjakkan. Imej tersasar ${far(v)}.` : `Sudut dan arah sudah betul, tetapi pusatnya belum. Imej tersasar ${far(v)}.`;
    if (X.t === 'T') return 'Sisi AB pada imej misteri menghala ke arah lain. Translasi tidak mengubah arah sisi, jadi ini bukan translasi.';
    if (X.t === 'M') return 'Orientasi sudah sepadan, tetapi garis pantulan perlu menghala ke arah lain.';
    return shift(P, goal) ? 'Setiap sisi imej misteri menghala ke arah yang sama seperti objek. Jadi objek ini tidak berputar.' : 'Orientasi sudah sepadan, tetapi sudut atau arah putaran belum betul.';
  }
  function gap(Q, goal, left) { // misi gabungan: apa yang masih berbeza; left = masih ada rune
    const v = shift(Q, goal); if (v) return left ? 'Orientasi dan arah sisi sudah sepadan. Imbas semula untuk rune seterusnya.' : `Imej tersasar: perlu ${far(v)} lagi.`;
    return flip(Q, goal) ? 'Orientasi belum sepadan dengan imej misteri.' : 'Orientasi sepadan, tetapi arah sisi AB belum sama.';
  }
  const proof = { T: 'AA′, BB′ dan CC′ selari dan sama panjang. Itulah tanda translasi.', M: 'Orientasi songsang, dan garis pantulan membahagi dua sama serenjang setiap garis AA′, BB′ dan CC′.', R: 'Orientasi kekal tetapi arah sisi berubah. Pembahagi dua sama serenjang bagi AA′, BB′ dan CC′ bertemu di pusat putaran.' };

  /* ---------- misi ---------- */
  const missions = [
    { title: 'Mata Terbuka', obj: [[-6, 1], [-3, 2], [-4, 5], [-6, 4]], solution: [T(8, -5)],
      brief: 'Imej emas ini misteri. <b>Imbas</b> pasangan bucu, pilih rune, tetapkan parameternya, kemudian aktifkan.',
      hint: 'Sambungkan setiap bucu dengan imejnya. Jika semua garis selari dan sama panjang, kira petak dari A ke A′: ke kanan atau kiri dahulu, kemudian ke atas atau bawah.' },
    { title: 'Bayang Songsang', obj: [[-5, -3], [0, -1], [-4, 3]], solution: [M('x=k', 1)],
      brief: 'Ada sesuatu yang berubah pada imej ini. Semak <b>orientasi</b> sebelum memilih rune.',
      hint: 'Orientasi songsang ialah tanda pantulan. Garis pantulan melalui titik tengah AA′, BB′ dan CC′. Tekan Pembahagi untuk melihatnya.' },
    { title: 'Pusaran O', obj: [[3, 1], [6, 3], [2, 6]], solution: [R([0, 0], 90, 'ikut')],
      brief: 'Sisi AB menghala ke arah lain, tetapi <b>orientasinya</b> kekal. Cari rune, sudut dan arahnya.',
      hint: 'Pembahagi dua sama serenjang bertemu di pusat putaran. Dari pusat itu, ukur sudut dari A ke A′ dan perhatikan arahnya.' },
    { title: 'Bentuk yang Menipu', obj: [[-5, 1], [-2, 1], [-5, 4]], solution: [R([-1, 5], 90, 'lawan')],
      brief: 'Mata mudah tertipu oleh bentuk simetri. Percayai <b>label bucu</b>, bukan rupa bentuk.',
      hint: 'Bentuk ini kelihatan seperti dipantulkan, tetapi semak orientasi A→B→C. Kemudian gunakan Pembahagi untuk mencari titik pertemuan.' },
    { title: 'Dua Rune', runes: ['M', 'T'], obj: [[-6, 2], [-2, 3], [-5, 6]], solution: [M('y=k', 1), T(7, -1)],
      brief: 'Guna <b>pantulan dan translasi</b> sekali setiap satu, dalam apa-apa urutan.',
      hint: 'Bandingkan arah sisi AB pada objek dan imej misteri. Pantulkan pada garis mengufuk dahulu supaya arahnya sepadan, kemudian imbas semula untuk mencari vektor.' },
    { title: 'Tiga Rune', runes: ['T', 'M', 'R'], axes: true, atO: true, obj: [[1, 4], [4, 4], [1, 6]], solution: [R([0, 0], 90, 'ikut'), M('y'), T(2, 2)],
      zones: [[[4, -1], [6, 0], [5, 2], [3, 1]], [[0, -5], [2, -4], [1, -2], [-1, -3]], [[-5, 3], [-3, 4], [-4, 6], [-6, 5]]],
      brief: 'Guna setiap rune sekali. Pantulan hanya pada <b>paksi</b>, putaran hanya di <b>O</b>. Elak zon retak.',
      hint: 'Selesaikan arah sisi dan orientasi dahulu menggunakan putaran dan pantulan. Simpan translasi untuk akhir kerana vektornya boleh diukur terus daripada A ke A′.' }
  ].map((q, i) => ({ id: 'puzzle-' + (i + 1), R: 7, unit: q.runes ? 'rune' : 'cubaan', par: q.solution.length, goal: G.chain(q.solution, q.obj), ...q }));

  /* ---------- pentas: mata penilik ---------- */
  function eye(S) {
    const { mk, X, Y, U, R } = S, g = mk('g', { class: 'eye' }), e = R + .6, a = (h, c) => mk('path', { class: c, d: `M${X(-e)} ${Y(0)}Q${X(0)} ${Y(h)} ${X(e)} ${Y(0)}Q${X(0)} ${Y(-h)} ${X(-e)} ${Y(0)}Z` }, g); S.lay.grid.prepend(g);
    mk('rect', { x: X(-R - .5), y: Y(R + .5), width: (2 * R + 1) * U, height: (2 * R + 1) * U, class: 'e0' }, g); a(R * 2 + .4, 'e1'); a(R * 1.72, 'e2');
    const i = mk('g', {}, g); mk('circle', { r: 118, class: 'i0' }, i); let d = ''; for (let k = 0; k < 24; k++) { const t = k * 15 * DEG; d += `M${74 * Math.cos(t)} ${74 * Math.sin(t)}L${108 * Math.cos(t)} ${108 * Math.sin(t)}`; } mk('path', { d, class: 'i1' }, i); mk('circle', { r: 58, class: 'i2' }, i);
    let at = [0, 0], id = 0; const put = p => { at = p; i.setAttribute('transform', `translate(${X(p[0])} ${Y(p[1])})`); }; put(at);
    return p => { const o = at, n = [p[0] * .3, p[1] * .3], me = ++id; S.tween(300, f => { if (me === id) put([o[0] + (n[0] - o[0]) * f, o[1] + (n[1] - o[1]) * f]); }); };
  }
  const RUNE = { T: '<path d="M4 18L18 6M10 5.500h8.500V14"/>', M: '<path d="M12 3v18M9 7v10H3zM15 7v10h6z"/>', R: '<path d="M19 12a7 7 0 1 1-3-5.700M16.500 2.500l-.3 4.200 4.200.4"/><circle cx="12" cy="12" r="1.200"/>' };
  const spinIc = f => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-3-5.700M16.500 2.500l-.3 4.200 4.200.4"${f ? ' transform="translate(24 0) scale(-1 1)"' : ''}/></svg>`;

  // vektor permulaan pendek dengan hujung yang tidak menutup mana-mana bucu
  const clearTip = (P, Q, r) => { let best = [2, 1], d = -1; for (const v of [[2, 1], [2, -1], [1, -2], [-1, -2], [-2, 1], [1, 2]]) { const t = [P[0][0] + v[0], P[0][1] + v[1]], m = Math.min(2.2, ...P.concat(Q).map(p => G.dist(p, t))); if (t.every(c => Math.abs(c) <= r) && m > d + .01) { d = m; best = v; } } return best; };

  function start(ctx, q) {
    const S = ctx.stage, U = TR.ui, x = TR.txt, el = TR.el, combo = !!q.runes, goal = q.goal, n = goal.length, kinds = q.runes || ['T', 'M', 'R'], max = q.R;
    let pts = q.obj, k = kinds[0], v = clearTip(q.obj, goal, max), ln = q.axes ? 'x' : 'x=k', lk = 0, c = [0, 0], a = 90, used = 0, busy = false, miss = null, note = ''; const hist = [];
    const link = goal.map(() => false); let bi = false;
    const look = eye(S); (q.zones || []).forEach(z => S.wall(z)); S.poly(goal, { kind: 'target', labels: true, prime: '′' });
    const mir = S.mirror(M('y')), bis = goal.map(() => S.seg([0, 0], [0, 0], { cls: 'bi' })), mids = goal.map(() => S.dot([0, 0], { cls: 'mid', r: 4, layer: 'guide' })), th = goal.map(() => S.seg([0, 0], [0, 0], { cls: 'th', layer: 'over' }));
    const obj = S.poly(pts, { kind: 'obj', labels: true }), vo = goal.map((_, i) => S.dot(pts[i], { cls: 'scan', layer: 'main', hit: 34, r: 7 })), vg = goal.map((p, i) => S.dot(p, { cls: 'scan g', layer: 'main', hit: 34, r: 7 })), beam = S.seg([0, 0], [0, 0], { cls: 'th live', layer: 'over' }).show(false);
    const run = [0, 1].map(() => S.dot([0, 0], { cls: 'runner', r: 6 }).show(false));
    const arrow = S.arrow([0, 0], [1, 1]), tip = S.dot([0, 0], { cls: 'tip', r: 7, hit: 42 });
    const dial = S.mk('circle', { class: 'dial', r: 76 }, S.lay.guide), arm = [0, 1].map(() => S.seg([0, 0], [0, 0], { cls: 'arm', layer: 'over' })), arc = S.arc([0, 0], [1, 0], 90, { layer: 'over' }), deg = S.mk('text', { class: 'deg' }, S.lay.over), pin = S.dot(c, { cls: 'pin' + (q.atO ? ' fix' : ''), r: 8, hit: 38 }), grip = S.dot(c, { cls: 'grip', r: 7, hit: 40 });

    /* ---- panel ---- */
    const usedK = () => hist.map(h => h.T.t), locked = () => busy || ctx.ended, dir = () => a < 0 ? 'ikut' : 'lawan';
    const cur = () => k === 'T' ? T(...v) : k === 'M' ? norm(q.axes || ln[2] !== 'k' ? M(ln) : M(ln, lk)) : R(c, Math.abs(a), dir());
    const tools = el('div', 'seg-c tools'), tb = (t, on) => { const b = U.btn(t, 'sg', on); b.setAttribute('aria-pressed', false); tools.append(b); return b; };
    const bL = tb('Garis AA′', () => scanAll()), bB = tb('Pembahagi', () => { if (locked()) return; bi = !bi; ctx.sfx('orb'); note = bi ? bisect(pts, goal) : ''; draw(); if (bi) S.tween(500, f => bis.forEach(b => { b.el.style.strokeDasharray = `${f * 1400} 1400`; })); }), bO = tb('Orientasi', () => orientation());
    const rd = el('p', 'rd'), put = f => (...z) => { if (locked()) return draw(); f(...z); draw(); }, o = { min: -max, max: max }, w = { min: -2 * max, max: 2 * max };
    const rs = U.seg('Rune', kinds.map(t => [t, `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${RUNE[t]}</svg>${NAME[t]}`]), k, put(t => { if (combo && usedK().includes(t)) { ctx.toast(`Rune ${NAME[t].toLowerCase()} sudah digunakan. Tekan Undur untuk mendapatkannya semula.`, 'bad'); ctx.sfx('bad'); } else k = t; }));
    const va = U.stepper('a', v[0], w, put(z => v = [z, v[1]])), vb = U.stepper('b', v[1], w, put(z => v = [v[0], z]));
    const ls = U.seg('Garis pantulan', q.axes ? [['x', 'paksi-x'], ['y', 'paksi-y']] : [['x=k', 'x = k'], ['y=k', 'y = k'], ['y=x', 'y = x'], ['y=-x', 'y = −x']], ln, put(z => ln = z)), lks = U.stepper('k', 0, o, put(z => lk = z));
    const ds = U.seg('Sudut putaran', [90, 180, 270].map(d => [d, d + '°']), 90, put(d => a = a < 0 ? -d : d)), dr = U.seg('Arah putaran', [['lawan', spinIc(true) + 'Lawan', 'Lawan arah jam'], ['ikut', spinIc() + 'Ikut', 'Ikut arah jam']], 'lawan', put(d => a = d === 'ikut' ? -Math.abs(a) : Math.abs(a)));
    const cx = U.stepper('Pusat x', 0, o, put(z => c = [z, c[1]])), cy = U.stepper('Pusat y', 0, o, put(z => c = [c[0], z]));
    const row = (cls, ...e) => { const r = el('div', cls); r.append(...e.map(z => z.el)); return r; }, box = { T: [row('xy', va, vb)], M: q.axes ? [ls.el] : [ls.el, lks.el], R: q.atO ? [row('ang', ds, dr)] : [row('ang', ds, dr), row('xy', cx, cy)] }, co = U.coords();
    const par = el('div', 'par'); Object.values(box).flat().forEach(e => par.append(e)); ctx.panel.append(tools, rd, rs.el, par, co.el);
    const go = U.btn('Aktifkan', 'pri', () => commit()); ctx.actions.append(go); const un = combo && U.btn(TR.icon('undo') + 'Undur', 'sec', () => undo()); if (un) ctx.actions.append(un);

    function draw() {
      const A = pts[0], b0 = c[0] > max - 2.5 ? 180 : 0, on = !ctx.ended && !busy, at = t => [c[0] + 1.9 * Math.cos(t * DEG), c[1] + 1.9 * Math.sin(t * DEG)], g = at(b0 + a);
      obj.set(pts); vo.forEach((d, i) => d.set(pts[i])); goal.forEach((p, i) => {
        const o = pts[i], d = G.dist(o, p) || 1, m = [(o[0] + p[0]) / 2, (o[1] + p[1]) / 2], u = [(o[1] - p[1]) / d * 17, (p[0] - o[0]) / d * 17], far = !G.eq(o, p);
        th[i].set(o, p).show(link[i]); vo[i].el.classList.toggle('lit', link[i]); vg[i].el.classList.toggle('lit', link[i]);
        bis[i].set([m[0] - u[0], m[1] - u[1]], [m[0] + u[0], m[1] + u[1]]).show(bi && far); mids[i].set(m).show(bi && far);
      });
      const X = cur(); arrow.set(A, [A[0] + v[0], A[1] + v[1]]).show(on && k === 'T'); tip.set([A[0] + v[0], A[1] + v[1]]).show(on && k === 'T');
      mir.set(k === 'M' ? X : M('y')).show(k === 'M' && !ctx.ended); mir.el.classList.toggle('slide', ln[2] === 'k');
      const up = X.l === 'y' || X.l === 'x=k', flat = X.l === 'x' || X.l === 'y=k';
      if (up || flat) { // label garis di hujung yang tidak ditutup bucu
        const e = mir.el.querySelector('.ml'), z = X.k || 0, pos = up ? [[z + 1.2, max - .4], [z + 1.2, .3 - max]] : [[max - 1, z + .5], [1 - max, z + .5]], room = o => Math.min(...pts.concat(goal).map(p => G.dist(p, o)));
        if (room(pos[0]) < 1.6 && room(pos[1]) > room(pos[0])) up ? e.setAttribute('y', S.Y(.15 - max)) : (e.setAttribute('x', S.X(.2 - max)), e.style.textAnchor = 'start');
      }
      [dial, deg].forEach(e => e.style.display = on && k === 'R' ? '' : 'none'); [pin, grip, arc, ...arm].forEach(e => e.show(on && k === 'R'));
      dial.setAttribute('cx', S.X(c[0])); dial.setAttribute('cy', S.Y(c[1])); pin.set(c); grip.set(g); arm[0].set(c, at(b0)); arm[1].set(c, g); arc.set(c, [c[0] + (b0 ? -1.2 : 1.2), c[1]], a);
      const h = (b0 + a / 2) * DEG, r = Math.abs(a) === 180 ? 1.35 : 2.35; deg.setAttribute('x', S.X(c[0] + r * Math.cos(h))); deg.setAttribute('y', S.Y(c[1] + r * Math.sin(h)) + 9); deg.textContent = Math.abs(a) + '°';
      rs.set(k); if (combo) rs.buttons.forEach((b, i) => b.classList.toggle('spent', usedK().includes(kinds[i])));
      Object.entries(box).forEach(([t, e]) => e.forEach(z => z.style.display = t === k ? '' : 'none')); if (k === 'M' && ln[2] !== 'k' && !q.axes) lks.el.style.display = 'none';
      va.set(v[0]); vb.set(v[1]); ls.set(ln); lks.set(lk); lks.el.querySelector('.sl').textContent = ln[2] === 'k' ? `Kedudukan garis ${ln[0]} =` : ''; ds.set(Math.abs(a)); dr.set(dir()); cx.set(c[0]); cy.set(c[1]);
      bL.setAttribute('aria-pressed', link.every(Boolean)); bB.setAttribute('aria-pressed', bi); [bL, bB].forEach(b => b.classList.toggle('on', b.getAttribute('aria-pressed') === 'true'));
      rd.innerHTML = note || 'Imbas dahulu: seret dari <b>A</b> ke <b>A′</b>, atau tekan alat di atas.'; co.set(pts, goal); if (un) un.disabled = busy || !hist.length; go.disabled = busy || ctx.ended; ctx.moves(used, q.unit);
    }

    /* ---- alat imbas ---- */
    const seen = () => { const m = link.filter(Boolean).length; note = m === n ? threads(pts, goal) : `${m} daripada ${n} pasangan bucu disambung.`; };
    async function join(i) { if (link[i]) return; const A = pts[i], B = goal[i]; look([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]); beam.show(true); await S.tween(240, f => beam.set(A, [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f])); beam.show(false); if (locked()) return; link[i] = true; ctx.sfx('orb'); seen(); draw(); }
    async function scanAll() { if (locked()) return; if (link.every(Boolean)) { link.fill(false); note = ''; ctx.sfx('tick'); return draw(); } for (let i = 0; i < n; i++) await join(i); }
    let runId = 0; async function orientation() {
      if (locked()) return; const me = ++runId, P = pts; ctx.sfx('go'); bO.classList.add('on'); run.forEach(d => d.show(true)); const pos = (Z, f) => { const t = Math.min(n - 1e-6, f * n), i = Math.floor(t), A = Z[i], B = Z[(i + 1) % n]; return [A[0] + (B[0] - A[0]) * (t - i), A[1] + (B[1] - A[1]) * (t - i)]; };
      note = orient(P, goal); draw(); await S.tween(1500, f => { if (me === runId) { run[0].set(pos(P, f)); run[1].set(pos(goal, f)); } }); if (me === runId) { run.forEach(d => d.show(false)); bO.classList.remove('on'); }
    }
    const stopRun = () => { runId++; run.forEach(d => d.show(false)); bO.classList.remove('on'); };
    [[vo, () => pts, () => goal, '', '′'], [vg, () => goal, () => pts, '′', '']].forEach(([ds, from, to, a1, a2]) => ds.forEach((d, i) => S.onDrag(d.el, {
      start() { if (locked()) return false; ctx.sfx('pick'); },
      move(p) { if (!busy) beam.set(from()[i], p).show(true); },
      end(p, z, moved) {
        beam.show(false); if (locked()) return; if (!moved) return join(i); const j = to().findIndex(t => G.dist(t, p) < .9);
        if (j === i) { link[i] = true; ctx.sfx('orb'); seen(); draw(); } else if (j >= 0) { ctx.toast(`${L[i]}${a1} mesti disambung dengan bucu yang sepadan, iaitu ${L[i]}${a2}.`, 'bad'); ctx.sfx('bad'); }
      }
    })));

    /* ---- parameter pada papan ---- */
    const setT = p => { const z = sub(p, pts[0]); if (!G.eq(z, v)) { v = z; ctx.sfx('tick'); draw(); look(p); } }, ok = t => !locked() && k === t;
    S.onDrag(tip.el, { start() { if (!ok('T')) return false; ctx.sfx('pick'); }, move(p) { if (!busy) setT(S.snap(p)); } });
    let v0; S.onDrag(obj.el, { start() { if (!ok('T')) return false; v0 = v; ctx.sfx('pick'); }, move(p, d) { if (!busy) setT(S.snap([pts[0][0] + v0[0] + d[0], pts[0][1] + v0[1] + d[1]])); } });
    S.onDrag(mir.el, { start() { if (!ok('M')) return false; ctx.sfx('pick'); }, move(p) { if (busy || ln[2] !== 'k' || q.axes) return; const z = S.snap(p)[ln === 'x=k' ? 0 : 1]; if (z !== lk) { lk = z; ctx.sfx('tick'); draw(); look(p); } } });
    const setC = p => { if (!G.eq(p, c)) { c = p; ctx.sfx('tick'); draw(); look(p); } };
    if (!q.atO) { S.onDrag(pin.el, { start() { if (!ok('R')) return false; ctx.sfx('pick'); }, move(p) { if (!busy) setC(S.snap(p)); } }); S.onTap(p => { if (ok('R')) setC(p); }); }
    let raw, last; const ang = p => Math.atan2(p[1] - c[1], p[0] - c[0]) / DEG;
    S.onDrag(grip.el, { start(p) { if (!ok('R')) return false; raw = a; last = ang(p); ctx.sfx('pick'); }, move(p) { if (busy || G.dist(p, c) < .3) return; const z = ang(p); raw = Math.max(-300, Math.min(300, raw + mod(z - last + 180) - 180)); last = z; const s = Math.max(-270, Math.min(270, Math.round(raw / 90) * 90)); if (s && s !== a) { a = s; ctx.sfx('tick'); draw(); } } });

    /* ---- lontaran ---- */
    const fail = m => { ctx.toast(m, 'bad'); ctx.sfx('bad'); S.shake(); };
    async function commit() {
      if (locked()) return; const X = cur(), P = pts, r = cast(q, P, X, usedK());
      if (r.why === 'kosong') return fail(`Vektor masih ${x.vec(0, 0)}. Seret hujung anak panah dahulu.`);
      if (r.why === 'guna') return fail('Rune ini sudah digunakan.');
      if (r.why === 'luar') return fail(`Rune ditahan: ${L[r.out]}′${x.co(r.img[r.out])} akan terkeluar dari grid. Ubah parameter rune.`);
      if (r.why === 'zon') return fail('Rune ditahan: imej akan mendarat di zon retak. Ubah parameter atau urutan rune.');
      if (!r.ok) return fail('Rune ini tidak boleh digunakan di sini.');
      stopRun(); if (miss) { miss.remove(); miss = null; } used++; busy = true; draw(); if (k === 'M') mir.el.classList.add('flash'); th.forEach(t => t.show(false)); bis.forEach(t => t.show(false)); mids.forEach(t => t.show(false)); ctx.sfx('go'); look(G.centroid(r.img));
      const trail = S.poly(P, { kind: 'trail' }); await S.run(obj, P, X, 950); if (S.dead) return; mir.el.classList.remove('flash');
      if (G.same(r.img, goal)) return won(X, P, r.img);
      if (combo) {
        hist.push({ T: X, P, trail }); pts = r.img; busy = false; const f = kinds.find(t => !usedK().includes(t)); if (f) k = f; note = gap(pts, goal, f); draw();
        if (!f) fail(`Semua rune sudah digunakan. ${gap(pts, goal)} Tekan Undur.`); return;
      }
      trail.remove(); obj.cls('bad', true); note = diagnose(P, X, r.img, goal); rd.innerHTML = note; fail(note); await S.wait(TR.reduced() ? 500 : 1900); obj.cls('bad', false);
      miss = S.poly(r.img, { kind: 'trail' }); miss.el.classList.add('miss'); await S.tween(420, f => obj.set(G.partial(X, P, 1 - f))); if (S.dead) return; busy = false; draw();
    }
    function won(X, P, Q) {
      const all = [...hist, { T: X, P }]; hist.push({ T: X, P }); busy = false; ctx.win({ used, at: G.centroid(Q), explain: (combo ? `<p class="sum">Urutan rune: ${all.map(h => NAME[h.T.t].toLowerCase()).join(', kemudian ')}. Hanya pantulan menyongsangkan orientasi, jadi orientasi imej akhir ${flip(q.obj, goal) ? 'songsang' : 'sama'}. Urutan lain mungkin juga sah, tetapi parameternya berbeza.</p>` : `<p class="sum">${n > 3 && X.t !== 'R' ? proof[X.t].replace('AA′, BB′ dan CC′', 'AA′, BB′, CC′ dan DD′') : proof[X.t]}</p>`) + all.map(h => x.explain(h.T, h.P)).join('') });
      pts = Q; note = ''; link.fill(false); bi = false; draw(); co.set(P, Q);
    }
    async function undo() {
      if (locked() || !hist.length) return; stopRun(); const h = hist.pop(); busy = true; used--; draw(); th.forEach(t => t.show(false)); ctx.sfx('pick'); await S.tween(380, f => obj.set(G.partial(h.T, h.P, 1 - f))); if (S.dead) return;
      h.trail.remove(); pts = h.P; k = h.T.t; busy = false; note = ''; draw();
    }
    draw();
    return { commit, undo, get pts() { return pts; }, get T() { return cur(); }, get busy() { return busy; }, get links() { return link.filter(Boolean).length; }, get note() { return note; } };
  }

  TR.modules.puzzle = {
    name: 'Transformation Puzzle', about: 'Imbas objek dan imej misteri, bina transformasi yang menghubungkannya, kemudian aktifkan rune untuk membuktikannya.',
    missions, simulate, start, rules: { cast, diagnose, threads, bisect }
  };
})();
