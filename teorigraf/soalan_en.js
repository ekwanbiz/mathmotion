'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py teorigraf; jangan sunting dengan tangan. */
/* =================== TEORI GRAF · SOALAN BAB 5 RANGKAIAN DALAM TEORI GRAF (Tingkatan 4) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "tg5" / "TG5" supaya tidak bertembung dengan teras.

/* =================== pembantu rawak & teks =================== */
// tg5RG untuk Latihan Kelas / games, tg5RW (berbenih) untuk Lembaran Kerja
const tg5RG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random(), n: (a, b) => nz(a, b) };
const tg5RW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR(), n: (a, b) => wnz(a, b) };
const tg5Shuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tg5Dan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
const tg5Sum = a => a.reduce((s, x) => s + x, 0);

/* =================== struktur graf =================== */
// g = { nm:[nama bucu], pos:[[x,y]], E:[{a, b, w?}], dir:bool }  (a, b = indeks bucu; a === b ialah gelung)
const TG5NAMA = [['A', 'B', 'C', 'D', 'E', 'F'], ['P', 'Q', 'R', 'S', 'T', 'U'], ['J', 'K', 'L', 'M', 'N', 'P'], ['K', 'L', 'M', 'N', 'P', 'Q'], ['S', 'T', 'U', 'V', 'W', 'X']];
const TG5LAY = {
  3: [[70, 62], [250, 62], [160, 190]],
  4: [[72, 58], [248, 58], [248, 184], [72, 184]],
  5: [[160, 36], [252, 102], [216, 202], [104, 202], [68, 102]],
  6: [[62, 66], [160, 30], [258, 66], [258, 178], [160, 212], [62, 178]]
};
const tg5Key = (a, b) => (a < b ? a + ',' + b : b + ',' + a);
function tg5Deg(g) { const d = g.nm.map(() => 0); g.E.forEach(e => { if (e.a === e.b) d[e.a] += 2; else { d[e.a]++; d[e.b]++; } }); return d; }
const tg5Out = (g, v) => g.E.filter(e => e.a === v).length;
const tg5In = (g, v) => g.E.filter(e => e.b === v).length;
function tg5Conn(g) {
  const n = g.nm.length, seen = new Set([0]), st = [0];
  while (st.length) { const u = st.pop(); g.E.forEach(e => { [[e.a, e.b], [e.b, e.a]].forEach(([x, y]) => { if (x === u && !seen.has(y)) { seen.add(y); st.push(y); } }); }); }
  return seen.size === n;
}
function tg5Simple(g) { const s = new Set(); for (const e of g.E) { if (e.a === e.b) return false; const k = tg5Key(e.a, e.b); if (s.has(k)) return false; s.add(k); } return true; }
const tg5Tree = g => tg5Simple(g) && tg5Conn(g) && g.E.length === g.nm.length - 1;
// tepi sebagai teks: (A, B)
const tg5Ed = (g, e) => `(${g.nm[e.a]}, ${g.nm[e.b]})`;
const tg5Vset = g => `{${g.nm.join(', ')}}`;
const tg5Eset = g => `{${g.E.map(e => tg5Ed(g, e)).join(', ')}}`;
function tg5Sort(g) { if (!g.dir) g.E.forEach(e => { if (e.a > e.b) [e.a, e.b] = [e.b, e.a]; }); g.E.sort((x, y) => x.a - y.a || x.b - y.b); return g; }

// graf rawak: n bucu, m tepi biasa (tanpa gelung/berbilang), terkait jika conn
function tg5Make(r, n, m, o = {}) {
  const nm = (o.nm || r.p(TG5NAMA)).slice(0, n), pos = TG5LAY[n].map(p => p.slice());
  const all = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) all.push([i, j]);
  m = Math.min(m, all.length);
  let E;
  for (let t = 0; t < 200; t++) {
    const used = new Set(); E = [];
    if (o.conn !== false) { const ord = tg5Shuf(r, [...Array(n).keys()]); for (let i = 1; i < n; i++) { const a = ord[i], b = ord[r.i(0, i - 1)]; used.add(tg5Key(a, b)); E.push({ a: Math.min(a, b), b: Math.max(a, b) }); } }
    for (const [a, b] of tg5Shuf(r, all)) { if (E.length >= m) break; if (!used.has(tg5Key(a, b))) { used.add(tg5Key(a, b)); E.push({ a, b }); } }
    if (E.length === m) break;
  }
  return tg5Sort({ nm, pos, E, dir: false });
}
// tambah gelung pada bucu v dan/atau satu tepi berganda
function tg5AddLoop(g, v) { g.E.push({ a: v, b: v }); return tg5Sort(g); }
function tg5AddMulti(r, g) { const ok = g.E.filter(e => e.a !== e.b); const e = r.p(ok); g.E.push({ a: e.a, b: e.b }); return tg5Sort(g); }

/* =================== rajah graf (var(--…)) =================== */
const tg5T = (x, y, t, c = 'tx', sz = 16, a = 'middle', halo = true) => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" style="fill:var(--${c})${halo ? ';stroke:var(--diag);stroke-width:5px;paint-order:stroke;stroke-linejoin:round' : ''}" font-size="${sz}" font-weight="700" font-family="Space Grotesk, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const tg5Head = (tip, ux, uy, c) => { const k = 12, nx = -uy, ny = ux; return `<polygon points="${+tip[0].toFixed(1)},${+tip[1].toFixed(1)} ${+(tip[0] - ux * k + nx * k * .55).toFixed(1)},${+(tip[1] - uy * k + ny * k * .55).toFixed(1)} ${+(tip[0] - ux * k - nx * k * .55).toFixed(1)},${+(tip[1] - uy * k - ny * k * .55).toFixed(1)}" style="fill:var(--${c});stroke:var(--${c})" stroke-width="1.5" stroke-linejoin="round"/>`; };
function tg5W(x, y, t, c = 'am') {
  const w = String(t).length * 8.6 + 12;
  return `<rect x="${+(x - w / 2).toFixed(1)}" y="${+(y - 12).toFixed(1)}" width="${+w.toFixed(1)}" height="24" rx="8" style="fill:var(--diag);stroke:var(--${c})" stroke-width="2"/>` + tg5T(x, y + 1, t, c, 14, 'middle', false);
}
// o: { col, vc, hl:Set(indeks tepi), hlc, dim:Set, vr, sub:{indeks bucu: label bawah}, cx, cy }
function tg5G(g, o = {}) {
  const col = o.col || 'tr', vr = o.vr || 15, cx = o.cx ?? 160, cy = o.cy ?? 120;
  const cnt = {}, idx = {};
  g.E.forEach(e => { if (e.a !== e.b) { const k = tg5Key(e.a, e.b); cnt[k] = (cnt[k] || 0) + 1; } });
  let s = '', w = '';
  g.E.forEach((e, i) => {
    const c = o.hl && o.hl.has(i) ? (o.hlc || 'gr') : o.dim && o.dim.has(i) ? 'dim' : col, sw = o.hl && o.hl.has(i) ? 5 : 3.5;
    const dash = o.dim && o.dim.has(i) ? ' stroke-dasharray="6 6"' : '';
    const p = g.pos[e.a], q = g.pos[e.b];
    if (e.a === e.b) {
      let ux = p[0] - cx, uy = p[1] - cy; const L = Math.hypot(ux, uy) || 1; ux /= L; uy /= L;
      const R = 12, lx = p[0] + ux * (vr + R - 3), ly = p[1] + uy * (vr + R - 3);
      s += `<circle cx="${+lx.toFixed(1)}" cy="${+ly.toFixed(1)}" r="${R}" style="fill:none;stroke:var(--${c})" stroke-width="${sw}"${dash}/>`;
      if (e.w != null) w += tg5W(p[0] + ux * (vr + 2 * R + 12), p[1] + uy * (vr + 2 * R + 12), e.w);
      return;
    }
    const k = tg5Key(e.a, e.b), n = cnt[k], j = idx[k] = (idx[k] ?? -1) + 1;
    const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const bend = n > 1 ? (j - (n - 1) / 2) * 30 : 0;
    const mx = (p[0] + q[0]) / 2 + nx * bend, my = (p[1] + q[1]) / 2 + ny * bend;
    const kx = (p[0] + q[0]) / 2 + nx * bend * 2, ky = (p[1] + q[1]) / 2 + ny * bend * 2;
    s += bend ? `<path d="M${p[0]} ${p[1]} Q${+kx.toFixed(1)} ${+ky.toFixed(1)} ${q[0]} ${q[1]}" style="fill:none;stroke:var(--${c})" stroke-width="${sw}" stroke-linecap="round"${dash}/>`
      : `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" style="stroke:var(--${c})" stroke-width="${sw}" stroke-linecap="round"${dash}/>`;
    if (g.dir) {
      let tx = ux, ty = uy;
      if (bend) { tx = q[0] - kx; ty = q[1] - ky; const tl = Math.hypot(tx, ty); tx /= tl; ty /= tl; }
      s += tg5Head([q[0] - tx * (vr + 2), q[1] - ty * (vr + 2)], tx, ty, c);
    }
    if (e.w != null) w += tg5W(mx, my, e.w, o.wc || 'am');
  });
  g.nm.forEach((nm, i) => {
    const [x, y] = g.pos[i], vc = (o.vcol && o.vcol[i]) || o.vc || 'am';
    s += `<circle cx="${x}" cy="${y}" r="${vr}" style="fill:var(--surf);stroke:var(--${vc})" stroke-width="3.5"/>` + tg5T(x, y + 1, nm, 'tx', vr > 13 ? 16 : 13, 'middle', false);
    if (o.sub && o.sub[i]) s += tg5T(x, y + (y > cy ? vr + 13 : -vr - 13), o.sub[i], 'mu', 13);
  });
  return s + w;
}
const tg5Svg = (g, o = {}, label) => `<svg viewBox="${o.sub ? '0 -18 320 276' : '0 0 320 240'}" role="img" aria-label="${esc(label || 'Graph')}" font-family="Inter, sans-serif">${tg5G(g, o)}</svg>`;
// dua graf bersebelahan (G dan H)
function tg5Svg2(g1, g2, l1, l2, label) {
  const sc = .72;
  return `<svg viewBox="0 0 480 214" role="img" aria-label="${esc(label || 'Two graphs')}" font-family="Inter, sans-serif">`
    + `<rect x="4" y="4" width="232" height="206" rx="16" style="fill:none;stroke:var(--bd)" stroke-width="2"/><rect x="244" y="4" width="232" height="206" rx="16" style="fill:none;stroke:var(--bd)" stroke-width="2"/>`
    + `<g transform="translate(4 18) scale(${sc})">${tg5G(g1, { col: 'tr' })}</g><g transform="translate(244 18) scale(${sc})">${tg5G(g2, { col: 'pa' })}</g>`
    + tg5T(22, 22, l1, 'tr', 18, 'start') + tg5T(262, 22, l2, 'pa', 18, 'start') + '</svg>';
}

/* =================== templat rangkaian berpemberat =================== */
// T6: A kiri, F kanan; T5: A kiri, D/E kanan. diag = pilihan tepi pepenjuru
const TG5T6 = { pos: [[36, 120], [120, 44], [120, 196], [214, 44], [214, 196], [288, 120]], base: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5]], diag: [[1, 4], [2, 3]], s: 0, t: 5 };
const TG5T5 = { pos: [[40, 120], [146, 44], [146, 196], [276, 44], [276, 196]], base: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4]], diag: [[1, 4], [2, 3]], s: 0, t: 4 };
function tg5Paths(g, s, t) {
  const out = [], adj = g.nm.map(() => []);
  g.E.forEach((e, i) => { adj[e.a].push([e.b, i]); if (!g.dir) adj[e.b].push([e.a, i]); });
  const go = (u, path, es) => { if (u === t) { out.push({ v: path.slice(), e: es.slice(), w: tg5Sum(es.map(i => g.E[i].w || 0)) }); return; } for (const [v, i] of adj[u]) if (!path.includes(v)) { path.push(v); es.push(i); go(v, path, es); path.pop(); es.pop(); } };
  go(s, [s], []);
  return out;
}
const tg5PStr = (g, p) => p.v.map(i => g.nm[i]).join(' → ');
const tg5PSum = (g, p) => `${p.e.map(i => g.E[i].w).join(' + ')} = ${p.w}`;
// rangkaian berpemberat dengan laluan terpendek unik dari s ke t
function tg5Wnet(r, o = {}) {
  const T = o.five ? TG5T5 : TG5T6, nm = o.nm || r.p(TG5NAMA);
  for (let tries = 0; tries < 400; tries++) {
    const pairs = T.base.concat(r.f() < .6 ? [r.p(T.diag)] : []);
    const E = pairs.map(([a, b]) => {
      let A = a, B = b;
      if (o.dir) { const pa = T.pos[a], pb = T.pos[b]; if (pa[0] > pb[0] || (pa[0] === pb[0] && r.f() < .5)) { A = b; B = a; } }
      return { a: A, b: B, w: r.i(o.lo || 1, o.hi || 9) };
    });
    const g = { nm: nm.slice(0, T.pos.length), pos: T.pos.map(p => p.slice()), E, dir: !!o.dir };
    const P = tg5Paths(g, T.s, T.t); if (P.length < 3) continue;
    const mn = Math.min(...P.map(p => p.w)), best = P.filter(p => p.w === mn);
    if (best.length !== 1) continue;
    const minE = Math.min(...P.map(p => p.e.length));
    if (o.tricky && best[0].e.length === minE) continue;     // laluan terpendek bukan laluan paling sedikit tepi
    return { g, P, best: best[0], s: T.s, t: T.t };
  }
  return null;
}

/* =================== data bersama =================== */
const TG5BS1 = [
  ['The degree of a vertex is the number of edges connected to that vertex.', true, 'This is the definition of the degree of a vertex.'],
  ['A loop at vertex A adds 1 to the degree of A.', false, 'A loop touches vertex A at both ends, so it adds 2 to the degree of A.'],
  ['The sum of the degrees of all the vertices in a graph is twice the number of edges.', true, 'Each edge has two ends, so each edge contributes 2 to the sum of degrees.'],
  ['A simple graph can have loops.', false, 'A simple graph has no loops and no multiple edges.'],
  ['The sum of degrees of a graph can be an odd number.', false, 'Sum of degrees = 2 × number of edges, so it is always an even number.'],
  ['Multiple edges are two or more edges that connect the same pair of vertices.', true, 'This is the definition of multiple edges.'],
  ['The point where two edges cross in a drawing of a graph is a vertex.', false, 'Vertices are only the marked points. Two edges can cross without meeting at a vertex.'],
  ['A network is a graph that has at least one pair of connected vertices.', true, 'This is the definition of a network.']
];
const TG5BS2 = [
  ['In a directed graph, edge (A, B) is the same as edge (B, A).', false, 'In a directed graph, (A, B) means from A to B, whereas (B, A) means from B to A.'],
  ['A weighted graph has a value on each of its edges.', true, 'The value is called a weight, for example distance, time or cost.'],
  ['An edge that is drawn longer always has a greater weight.', false, 'The length of the drawing is not important. The weight is read from the value written on the edge.'],
  ['The direction of each edge in a directed graph is shown by an arrow.', true, 'The arrow shows the direction from the initial vertex to the terminal vertex.'],
  ['A graph can be directed and weighted at the same time.', true, 'For example, a map of one-way roads that shows distances.'],
  ['A network of friends who are friends with each other is best represented by a directed graph.', false, 'Friendship is two-way, so an undirected graph is more suitable.'],
  ['Weights can represent distance, time or cost.', true, 'A weight is a value on an edge that represents a quantity such as distance, time or cost.'],
  ['An undirected graph cannot have weights.', false, 'An undirected graph can be weighted, for example a map of two-way roads with distances.']
];
const TG5BS3 = [
  ['A tree does not have any circuits.', true, 'A tree is a connected graph that has no circuits.'],
  ['A tree with 8 vertices has 8 edges.', false, 'Number of edges of a tree = number of vertices − 1 = 8 − 1 = 7.'],
  ['A subgraph can have edges that are not in the original graph.', false, 'All the vertices and edges of a subgraph must come from the original graph.'],
  ['Every graph is a subgraph of itself.', true, 'All its vertices and edges are the vertices and edges of the graph itself.'],
  ['Any graph with number of edges = number of vertices − 1 is a tree.', false, 'The graph must also be connected and have no circuits. For example, a triangle with one isolated vertex is not a tree.'],
  ['In a tree, there is only one path between any two vertices.', true, 'If there were two paths, both of them would form a circuit.'],
  ['A tree can have loops.', false, 'A loop is a circuit, and a tree has no circuits.'],
  ['If a vertex is removed from a graph, all the edges connected to it are also removed.', true, 'An edge cannot exist without vertices at both of its ends.']
];
const TG5SIT = [
  ['a network of friends on social media, where both parties must agree to become friends', false, false, 'The friend relationship is two-way and there are no values on the edges.'],
  ['followers on a social media app, where A can follow B without B following A', true, false, 'The follow relationship is one-way and there are no values on the edges.'],
  ['a map of two-way roads that shows the distances between towns', false, true, 'Two-way roads have no direction, and the distance is the weight.'],
  ['one-way roads in a town centre that show the travel time', true, true, 'One-way roads have direction, and the time is the weight.'],
  ['a family tree that shows parents to children', true, false, 'The parent-to-child relationship is one-way and there are no values on the edges.'],
  ['a two-way LRT route that shows the travel time between stations', false, true, 'Trains move two ways, and the time is the weight.'],
  ['the sending of e-mails that shows who sends e-mails to whom', true, false, 'Sending e-mails is one-way and there are no values on the edges.'],
  ['a network of electric cables between houses that shows the installation cost of each cable', false, true, 'Cables connect two ways, and the cost is the weight.'],
  ['one-way flights of an airline that show the ticket prices', true, true, 'One-way flights have direction, and the ticket price is the weight.']
];
const tg5JenisTxt = (d, w) => `${d ? 'Directed' : 'Undirected'} and ${w ? 'weighted' : 'unweighted'} graph`;
const TG5ORANG = ['Aina', 'Ben', 'Chong', 'Devi', 'Emir', 'Farah', 'Gopal', 'Hana', 'Iqbal', 'Jia Hui', 'Kumar', 'Lina', 'Mei', 'Nabil', 'Puteri', 'Rizal', 'Sofia', 'Tan', 'Umar', 'Wani'];
const TG5BANDAR = [['Alor Setar', 'Kangar', 'Sungai Petani', 'George Town', 'Ipoh', 'Taiping'], ['Kuala Lumpur', 'Seremban', 'Melaka', 'Muar', 'Batu Pahat', 'Johor Bahru'], ['Kota Bharu', 'Kuala Terengganu', 'Kuantan', 'Temerloh', 'Jerantut', 'Gua Musang'], ['Kuching', 'Sibu', 'Bintulu', 'Miri', 'Sri Aman', 'Kapit'], ['Kota Kinabalu', 'Sandakan', 'Tawau', 'Lahad Datu', 'Keningau', 'Kudat']];
const TG5UNIT = [['km', 'distance', 'distance'], ['minutes', 'time', 'travel time'], ['RM', 'cost', 'fare']];
const tg5U = (u, v) => (u[0] === 'RM' ? `RM${v}` : `${v} ${u[0]}`);

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 5.1.1 Graf & Darjah ---------- */
  darjah: [
    ({ v }) => ({ q: `The diagram below shows a graph. State the degree of vertex ${v}.` }),
    ({ v }) => ({ q: `Based on the graph below, find d(${v}).` }),
    ({ v }) => ({ q: `The graph below represents the roads that connect several villages. What is the degree of vertex ${v}?` }),
    ({ v, wrong, why, ans }) => { const N = vnama(); return Object.assign({ q: `${N} says the degree of vertex ${v} in the graph below is ${wrong}. Is ${N} correct?` }, salah(N, ans, why)); },
    ({ v }) => ({ q: `Complete: In the graph below, d(${v}) = ___` })
  ],
  bilVE: [
    () => ({ q: 'The diagram below shows a graph. State the number of vertices and the number of edges of the graph.' }),
    () => ({ q: 'Based on the graph below, find n(V) and n(E).' }),
    () => ({ q: 'The graph below represents several bus stations and the roads that connect them. What is the number of vertices and the number of edges?' }),
    () => ({ q: 'Count the number of vertices and the number of edges in the graph below. Remember: loops and multiple edges are also counted as edges.' })
  ],
  jumDarjah: [
    ({ V, E }) => ({ q: `Given V = ${V} and E = ${E}. Find the sum of the degrees of all the vertices of the graph.` }),
    ({ V, E }) => ({ q: `A graph G has V = ${V} and E = ${E}. Calculate the sum of the degrees of the vertices of G.` }),
    ({ E }) => ({ q: `The set of edges of a graph is E = ${E}. Without drawing the graph, determine the sum of the degrees of all its vertices.` }),
    ({ E, m }) => ({ q: `Complete: The graph with E = ${E} has ${m} edges, so the sum of degrees = 2 × ${m} = ___` })
  ],
  mudah: [
    () => ({ q: 'Is the graph below a simple graph? Give a reason.' }),
    () => ({ q: 'State whether the graph below is a simple graph or not. Explain.' }),
    ({ ans }) => { const N = vnama(); return { q: `${N} says the graph below is a simple graph. Is ${N} correct? Explain.`, ans: ans.startsWith('Yes') ? `Yes, ${N} is correct, ${ans.slice(5)}` : `No, ${N} is not correct, ${ans.slice(4)}` }; },
    () => ({ q: 'Observe the graph below. Does it have loops or multiple edges? Hence state whether it is a simple graph.' })
  ],
  bs: [
    ({ s, ok }) => ({ q: `State whether the following statement is true or false: "${s}"`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => ({ q: `True or false? ${s}`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => { const N = vnama(); return { q: `${N} says, "${s}" Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; }
  ],
  tepiDarjah: [
    ({ n, ds }) => ({ q: `A graph has ${n} vertices with degrees ${tg5Dan(ds)}. What is the number of edges of the graph?` }),
    ({ n, ds }) => ({ q: `A road network connects ${n} towns. The degree of each town is ${tg5Dan(ds)}. What is the number of roads in the network?` }),
    ({ ds, ans }) => { const N = vnama(); return Object.assign({ q: `The degrees of the vertices of a graph are ${tg5Dan(ds)}. ${N} says the number of edges is ${tg5Sum(ds)}. Is ${N} correct?` }, salah(N, ans, `${N} forgot that the sum of degrees is 2 × the number of edges.`)); },
    ({ ds }) => ({ q: `Complete: Sum of degrees = ${ds.join(' + ')} = ${tg5Sum(ds)}, so the number of edges = ___` })
  ],
  darjahHilang: [
    ({ m, nm, ds }) => ({ q: `A graph has ${m} edges. The degrees of vertices ${tg5Dan(nm.slice(0, -1))} are ${tg5Dan(ds.slice(0, -1))} respectively. Find the degree of vertex ${nm[nm.length - 1]}.` }),
    ({ m, nm, ds }) => ({ q: `Graph G has ${nm.length} vertices and ${m} edges. Given ${nm.slice(0, -1).map((v, i) => `d(${v}) = ${ds[i]}`).join(', ')}. Find d(${nm[nm.length - 1]}).` }),
    ({ m, nm, ds }) => ({ q: `A network has ${m} edges. ${nm.length - 1} vertices have degrees ${tg5Dan(ds.slice(0, -1))}. The last vertex, ${nm[nm.length - 1]}, has degree x. Find the value of x.` })
  ],
  senaraiVE: [
    () => ({ q: 'Based on the graph below, list the set of vertices, V and the set of edges, E.' }),
    () => ({ q: 'Write the graph below in the form G = (V, E).' }),
    () => ({ q: 'The diagram below shows a graph G. State V(G) and E(G).' })
  ],
  k511: [
    ({ L }) => ({ q: `In a tournament, ${L.n} teams play. Each team plays exactly once against every other team. This tournament is represented by a graph: teams as vertices and matches as edges. (a) State the degree of each vertex. (b) Calculate the number of matches.`, ans: `(a) ${L.n - 1} (b) ${L.n * (L.n - 1) / 2} matches`, work: [`(a) Each team plays against ${L.n} − 1 = ${L.n - 1} other teams, so the degree of each vertex = ${L.n - 1}.`, `(b) Sum of degrees = ${L.n} × ${L.n - 1} = ${L.n * (L.n - 1)}`, `Number of edges = ${L.n * (L.n - 1)} ÷ 2 = ${L.n * (L.n - 1) / 2}`] }),
    ({ O }) => ({ q: `Does a graph with ${O.ds.length} vertices that have degrees ${tg5Dan(O.ds)} exist? Explain.`, ans: `It does not exist, because the sum of degrees = ${tg5Sum(O.ds)} is an odd number`, work: [`Sum of degrees = ${O.ds.join(' + ')} = ${tg5Sum(O.ds)}`, 'The sum of degrees must be equal to 2 × the number of edges, which is an even number.', `${tg5Sum(O.ds)} is an odd number, so the graph does not exist.`] }),
    ({ Mx }) => ({ q: `A graph has V = ${Mx.V} and E = ${Mx.E}. (a) State the degree of each vertex. (b) Show that the sum of degrees = 2 × the number of edges. (c) Is this graph a simple graph? Explain.`, ans: `(a) ${Mx.dtxt} (b) ${Mx.sum} = 2 × ${Mx.m} (c) No, because there are loops and multiple edges`, work: [`(a) ${Mx.dtxt} (a loop is counted as 2)`, `(b) Sum of degrees = ${Mx.ds.join(' + ')} = ${Mx.sum}; number of edges = ${Mx.m}; 2 × ${Mx.m} = ${Mx.sum}`, `(c) ${Mx.loop} is a loop and ${Mx.multi} appears twice (multiple edges), so it is not a simple graph.`] }),
    ({ Rg }) => ({ q: `A simple graph has ${Rg.n} vertices and each vertex has degree ${Rg.d}. (a) Calculate the number of edges. (b) If one new edge is added, what is the new sum of degrees?`, ans: `(a) ${Rg.n * Rg.d / 2} (b) ${Rg.n * Rg.d + 2}`, work: [`(a) Sum of degrees = ${Rg.n} × ${Rg.d} = ${Rg.n * Rg.d}`, `Number of edges = ${Rg.n * Rg.d} ÷ 2 = ${Rg.n * Rg.d / 2}`, `(b) One edge adds 2 to the sum of degrees: ${Rg.n * Rg.d} + 2 = ${Rg.n * Rg.d + 2}`] })
  ],

  /* ---------- 5.1.2 Terarah & Pemberat ---------- */
  jenisG: [
    () => ({ q: 'State whether the graph below is directed or undirected, and weighted or unweighted.' }),
    () => ({ q: 'Classify the graph below according to the direction and weights of its edges.' }),
    () => ({ q: 'The diagram below shows a network. What type of graph is this?' }),
    ({ ans, wrong }) => { const N = vnama(); return Object.assign({ q: `${N} says the graph below is a ${wrong.toLowerCase()}. Is ${N} correct?` }, salah(N, ans, 'Check whether the edges have arrows (directed) and values (weighted).')); }
  ],
  situasi: [
    ({ s }) => ({ q: `Situation: ${s}. Is the graph that represents this situation directed or undirected, and weighted or unweighted?` }),
    ({ s }) => ({ q: `State the most suitable type of graph to represent ${s}.` }),
    ({ s }) => ({ q: `A network is drawn to represent ${s}. Classify the graph.` })
  ],
  keluarMasuk: [
    ({ v, io }) => ({ q: `The diagram below shows a directed graph. How many edges ${io} vertex ${v}?` }),
    ({ v, io }) => ({ q: `The directed graph below represents one-way roads. How many roads ${io} junction ${v}?` }),
    ({ v, io }) => ({ q: `Based on the directed graph below, count the edges that ${io} vertex ${v}.` }),
    ({ v, io }) => ({ q: `The directed graph below shows who sends messages to whom. How many arrows ${io} ${v}?` })
  ],
  jumPemberat: [
    ({ path, u }) => ({ q: `The weighted graph below shows ${u[2]} (${u[0]}). Calculate the total weight of the route ${path}.` }),
    ({ path, u }) => ({ q: `Based on the graph below, the weight of each edge is the ${u[1]} in ${u[0]}. What is the total ${u[1]} of the route ${path}?` }),
    ({ path }) => ({ q: `Find the total weight of the route ${path} in the graph below.` }),
    ({ path, u, ans }) => { const N = vnama(); return { q: `${N} travels along the route ${path} in the network below. The weight is the ${u[2]} (${u[0]}). What is the total ${u[1]} of ${N}'s journey?`, ans }; }
  ],
  laluanCepat: [
    ({ s, t, u }) => ({ q: `The directed graph below shows one-way roads and the ${u[2]} (${u[0]}). Find the route from ${s} to ${t} that has the smallest total ${u[1]}.` }),
    ({ s, t }) => ({ q: `By following the direction of the arrows, determine the route from ${s} to ${t} whose total weight is the minimum. State the total weight.` }),
    ({ s, t }) => ({ q: `List all the routes from ${s} to ${t} in the directed graph below. Hence, identify the route with the smallest total weight.` }),
    ({ s, t, u }) => ({ q: `A delivery van travels from ${s} to ${t} through the one-way roads in the diagram below. The weight is the ${u[2]} (${u[0]}). Which route is the most economical?` })
  ],
  tertib: [
    () => ({ q: 'List all the edges of the directed graph below as ordered pairs.' }),
    () => ({ q: 'Write the set of edges, E of the directed graph below. Remember: the order of the vertices in each pair is important.' }),
    () => ({ q: 'The directed graph below represents one-way routes. State the set E.' })
  ],
  k512: [
    ({ D }) => ({ q: `The diagram below shows one-way roads and the travel time (minutes) between several locations. (a) List all the routes from ${D.s} to ${D.t}. (b) Which route is the fastest? What is its time?`, ans: `(a) ${D.list} (b) ${D.best}, ${D.bw} minutes`, work: D.work }),
    ({ D }) => ({ q: `The diagram below shows a weighted directed network. The weight is the cost (RM). (a) What is the number of routes from ${D.s} to ${D.t}? (b) Find the route with the minimum cost and state its cost.`, ans: `(a) ${D.n} routes (b) ${D.best}, RM${D.bw}`, work: D.work }),
    ({ D }) => ({ q: `The weighted directed graph below represents delivery routes (km). (a) State the shortest route from ${D.s} to ${D.t}. (b) What is the difference in distance between the longest route and the shortest route?`, ans: `(a) ${D.best}, ${D.bw} km (b) ${D.mx} − ${D.bw} = ${D.mx - D.bw} km`, work: D.work.concat([`Longest route: ${D.mx} km, so the difference = ${D.mx} − ${D.bw} = ${D.mx - D.bw} km`]) })
  ],

  /* ---------- 5.1.3 Subgraf & Pokok ---------- */
  subYa: [
    () => ({ q: 'The diagram below shows graph G and graph H. Is H a subgraph of G? Give a reason.' }),
    () => ({ q: 'Determine whether graph H is a subgraph of graph G. Explain.' }),
    ({ ans }) => { const N = vnama(); return { q: `${N} says graph H is a subgraph of graph G in the diagram below. Is ${N} correct?`, ans: ans.startsWith('Yes') ? `Yes, ${N} is correct, ${ans.slice(5)}` : `No, ${N} is not correct, ${ans.slice(4)}` }; },
    () => ({ q: 'Compare the vertices and edges of graph H with graph G. Is H a subgraph of G?' })
  ],
  pokokYa: [
    () => ({ q: 'Is the graph below a tree? Give a reason.' }),
    () => ({ q: 'State whether the graph below is a tree or not. Explain.' }),
    ({ ans }) => { const N = vnama(); return { q: `${N} says the graph below is a tree. Is ${N} correct? Explain.`, ans: ans.startsWith('Yes') ? `Yes, ${N} is correct, ${ans.slice(5)}` : `No, ${N} is not correct, ${ans.slice(4)}` }; },
    () => ({ q: 'Check whether the graph below is connected and has no circuits. Hence determine whether the graph is a tree.' })
  ],
  tepiPokok: [
    ({ n, find }) => ({ q: find === 'e' ? `A tree has ${n} vertices. What is its number of edges?` : `A tree has ${n - 1} edges. What is its number of vertices?` }),
    ({ n, find }) => ({ q: find === 'e' ? `A total of ${n} houses need to be connected with cables so that all the houses are connected and there are no circuits (a tree). How many cables are needed?` : `A tree-shaped cable network uses ${n - 1} cables. How many houses are connected?`, ans: find === 'e' ? `${n - 1} cables` : `${n} houses` }),
    ({ n, find }) => ({ q: find === 'e' ? `Complete: A tree with ${n} vertices has ${n} − 1 = ___ edges.` : `Complete: A tree with ${n - 1} edges has ${n - 1} + 1 = ___ vertices.` }),
    ({ n, find, ans }) => { const N = vnama(); const w = find === 'e' ? n : n - 2; return Object.assign({ q: find === 'e' ? `${N} says a tree with ${n} vertices has ${w} edges. Is ${N} correct?` : `${N} says a tree with ${n - 1} edges has ${w} vertices. Is ${N} correct?` }, salah(N, ans, find === 'e' ? `${N} equated the number of edges with the number of vertices.` : `${N} subtracted 1 from the number of edges, when 1 should have been added.`)); }
  ],
  buangTepi: [
    ({ n, m }) => ({ q: `The connected graph below has ${n} vertices and ${m} edges. How many edges need to be removed so that the graph becomes a tree that includes all the vertices?` }),
    () => ({ q: 'What is the minimum number of edges that need to be removed from the graph below to obtain a tree that still connects all the vertices?' }),
    () => ({ q: 'A company wants to reduce the cables in the network below but all the vertices must remain connected without circuits. How many cables can be removed?' }),
    ({ n, m }) => ({ q: `Complete: The graph below has ${n} vertices and ${m} edges. A tree needs ${n} − 1 = ${n - 1} edges, so the number of edges removed = ___` })
  ],
  buangBucu: [
    ({ v }) => ({ q: `Vertex ${v} and all the edges connected to it are removed from the graph below. How many edges are there in the remaining subgraph?` }),
    ({ v }) => ({ q: `A subgraph is formed by removing vertex ${v} from the graph below. State the number of vertices and the number of edges of the subgraph.`, ans: null }),
    ({ v }) => ({ q: `Station ${v} in the network below is closed, so all the routes to the station are also closed. How many routes are still available?` })
  ],
  k513: [
    ({ A }) => ({ q: `The diagram below shows graph G with ${A.n} vertices and ${A.m} edges. (a) How many edges does a tree that includes all the vertices of G have? (b) How many edges need to be removed? (c) Draw a tree for G.`, ans: `(a) ${A.n - 1} (b) ${A.m - A.n + 1} (c) Example: ${A.tree} (answer diagram)`, work: [`(a) Edges of the tree = ${A.n} − 1 = ${A.n - 1}`, `(b) Edges removed = ${A.m} − ${A.n - 1} = ${A.m - A.n + 1}`, `(c) Choose ${A.n - 1} edges that connect all the vertices without circuits, for example ${A.tree}. Other answers that satisfy the conditions are also accepted.`] }),
    ({ Bp }) => ({ q: `A tree has ${Bp.n} vertices. The degrees of ${Bp.n - 1} of its vertices are ${tg5Dan(Bp.ds.slice(0, -1))}. (a) What is the number of edges of the tree? (b) Find the degree of the last vertex.`, ans: `(a) ${Bp.n - 1} (b) ${Bp.ds[Bp.ds.length - 1]}`, work: [`(a) Edges = ${Bp.n} − 1 = ${Bp.n - 1}`, `(b) Sum of degrees = 2 × ${Bp.n - 1} = ${2 * (Bp.n - 1)}`, `Degree of the last vertex = ${2 * (Bp.n - 1)} − (${Bp.ds.slice(0, -1).join(' + ')}) = ${2 * (Bp.n - 1)} − ${tg5Sum(Bp.ds.slice(0, -1))} = ${Bp.ds[Bp.ds.length - 1]}`] }),
    ({ Cd }) => ({ q: `The diagram below shows a tree. (a) List the vertices that can be removed so that the remaining graph is still a tree. (b) If vertex ${Cd.x} is removed, is the remaining graph still a tree? Explain.`, ans: `(a) ${Cd.leaves} (b) No, because the remaining graph is not connected`, work: [`(a) Only vertices of degree 1 can be removed without breaking the tree: ${Cd.leaves}.`, `(b) d(${Cd.x}) = ${Cd.dx}. When ${Cd.x} is removed, ${Cd.dx} edges are also removed and the tree separates into ${Cd.dx} parts.`, 'A graph that is not connected is not a tree.'] })
  ],

  /* ---------- 5.1.4 Rangkaian & Masalah ---------- */
  sosial: [
    ({ v }) => ({ q: `The diagram below shows a network of friends in a group of pupils. How many friends does ${v} have?` }),
    ({ v }) => ({ q: `In the social network below, each edge means two pupils are friends. State the degree of vertex ${v} and explain its meaning.` }),
    ({ top }) => ({ q: 'The network below shows friendships. Who is the pupil with the most friends?', ans: top }),
    ({ v, non }) => ({ q: `Based on the network of friends below, who is <b>not</b> friends with ${v}?`, ans: non })
  ],
  jadual: [
    ({ list }) => ({ q: `The direct bus routes provided are: ${list}. Represent this information as a graph. What is the number of vertices and the number of edges?` }),
    ({ list, top }) => ({ q: `A bus company provides the following direct routes: ${list}. Which town has the most direct routes? Use the concept of degree.`, ans: top }),
    ({ list, v }) => ({ q: `Two-way flight routes: ${list}. If this information is represented as a graph, what is the degree of vertex ${v}?` })
  ],
  terpendek: [
    ({ s, t, u }) => ({ q: `The graph below shows the ${u[2]} (${u[0]}) between several places. Find the route from ${s} to ${t} with the smallest total ${u[1]}.` }),
    ({ s, t }) => ({ q: `Determine the shortest route from ${s} to ${t} in the weighted graph below and state its total weight.` }),
    ({ s, t, u }) => { const N = vnama(); return { q: `${N} wants to travel from ${s} to ${t}. The weight in the network below is the ${u[2]} (${u[0]}). Which route should ${N} choose to minimise the ${u[1]}?` }; },
    ({ s, t, few, fw }) => { const N = vnama(); return { q: `${N} chooses the route ${few} from ${s} to ${t} because the route passes through the fewest edges. Its total weight is ${fw}. Is the route the shortest? If not, state the shortest route.` }; }
  ],
  kosOpt: [
    ({ T }) => ({ q: `The diagram below shows the time (minutes) and toll charges (RM) for the roads from home (R) to the office (L). Encik Hadi must arrive within ${T} minutes with the lowest toll charges. Which route should be chosen?` }),
    ({ T }) => ({ q: `Puan Siti drives from R to L in the network below. She has at most ${T} minutes. Find the route with the minimum toll cost that satisfies the time condition.` }),
    ({ T }) => ({ q: `Based on the network below, list all the routes from R to L that take no more than ${T} minutes. Hence, choose the cheapest route.` })
  ],
  pengikut: [
    () => ({ q: 'The directed graph below shows who follows whom on social media (arrows from the follower to the person followed). Who has the most followers?' }),
    () => ({ q: 'In the network below, X → Y means X follows Y. Who is followed the most?' }),
    () => ({ q: 'The diagram below shows a social media follow network. Identify the individual who receives the most arrows and state the number.' })
  ],
  k514: [
    ({ R }) => ({ q: `The diagram below shows the distances (km) of the roads between several places. (a) Find the shortest route from ${R.s} to ${R.t} and its distance. (b) Road ${R.cl} is closed for repair works. Find the new shortest route and the increase in distance.`, ans: `(a) ${R.b1}, ${R.w1} km (b) ${R.b2}, ${R.w2} km; an increase of ${R.w2 - R.w1} km`, work: R.work }),
    ({ R }) => ({ q: `An ambulance travels from ${R.s} to ${R.t} in the network below (time in minutes). (a) State the fastest route. (b) If road ${R.cl} is congested and cannot be used, how much additional time is needed?`, ans: `(a) ${R.b1}, ${R.w1} minutes (b) ${R.w2 - R.w1} minutes (new route ${R.b2}, ${R.w2} minutes)`, work: R.work }),
    ({ R }) => ({ q: `The network below shows the delivery costs (RM) between warehouses. (a) Find the minimum cost from ${R.s} to ${R.t}. (b) Route ${R.cl} is no longer used. What is the new minimum cost?`, ans: `(a) RM${R.w1} through ${R.b1} (b) RM${R.w2} through ${R.b2}`, work: R.work })
  ]
};

/* =================== pembina soalan (r = tg5RG atau tg5RW) =================== */
const TG5 = {};
/* ---------- 5.1.1 ---------- */
TG5.darjah = (r, k) => {
  const n = r.i(4, 6), g = tg5Make(r, n, r.i(n, Math.min(n + 2, n * (n - 1) / 2)));
  const loop = k == null ? r.f() < .5 : k % 2 === 0, v = r.i(0, n - 1);
  if (loop) tg5AddLoop(g, v);
  if (r.f() < .4) tg5AddMulti(r, g);
  const d = tg5Deg(g)[v], V = g.nm[v], es = g.E.filter(e => e.a === v || e.b === v);
  const nLoop = es.filter(e => e.a === e.b).length;
  const wrong = nLoop ? d - 1 : d + 1, why = nLoop ? `A loop at ${V} must be counted as 2, not 1.` : `Recount the edges connected to ${V}.`;
  const work = [`Edges at ${V}: ${es.map(e => tg5Ed(g, e)).join(', ')}`].concat(nLoop ? [`Loop (${V}, ${V}) is counted as 2.`, `d(${V}) = ${es.length - nLoop} + ${2 * nLoop} = ${d}`] : [`d(${V}) = ${d}`]);
  return GEN_LQ('darjah', { v: V, ans: String(d), wrong, why, work }, { fig: tg5Svg(g, {}, 'Graph') });
};
TG5.bilVE = r => {
  const n = r.i(4, 6), g = tg5Make(r, n, r.i(n - 1, n + 2));
  if (r.f() < .6) tg5AddLoop(g, r.i(0, n - 1));
  if (r.f() < .5) tg5AddMulti(r, g);
  const loops = g.E.filter(e => e.a === e.b).length;
  return GEN_LQ('bilVE', { ans: `${n} vertices, ${g.E.length} edges`, work: [`Vertices: ${g.nm.join(', ')} → ${n} vertices`, `Edges: ${tg5Eset(g)} → ${g.E.length} edges` + (loops ? ` (including ${loops} loops)` : '')] }, { fig: tg5Svg(g, {}, 'Graph') });
};
TG5.jumDarjah = r => {
  const n = r.i(4, 6), g = tg5Make(r, n, r.i(n - 1, n + 2), { conn: r.f() < .8 });
  if (r.f() < .4) tg5AddLoop(g, r.i(0, n - 1));
  const d = tg5Deg(g), m = g.E.length;
  return GEN_LQ('jumDarjah', { V: tg5Vset(g), E: tg5Eset(g), m, ans: String(2 * m), work: [`Number of edges = ${m}`, `Sum of degrees = 2 × ${m} = ${2 * m}`, `Check: ${g.nm.map((v, i) => `d(${v}) = ${d[i]}`).join(', ')}; sum = ${tg5Sum(d)}`] }, { figAns: tg5Svg(g, {}, 'Graph') });
};
TG5.mudah = (r, k) => {
  const n = r.i(3, 5), g = tg5Make(r, n, r.i(n - 1, Math.min(n + 1, n * (n - 1) / 2)));
  const kind = k == null ? r.p(['ya', 'gelung', 'multi']) : ['ya', 'gelung', 'multi'][k % 3];
  let ans;
  if (kind === 'gelung') { const v = r.i(0, n - 1); tg5AddLoop(g, v); ans = `No, because there is a loop at vertex ${g.nm[v]}`; }
  else if (kind === 'multi') { tg5AddMulti(r, g); const c = {}; let e2; g.E.forEach(e => { const kk = tg5Key(e.a, e.b); if (c[kk]) e2 = e; c[kk] = 1; }); ans = `No, because there are multiple edges between ${g.nm[e2.a]} and ${g.nm[e2.b]}`; }
  else ans = 'Yes, because the graph is undirected, has no loops and no multiple edges';
  return GEN_LQ('mudah', { ans, work: ['Simple graph: undirected, no loops and no multiple edges.', ans + '.'] }, { fig: tg5Svg(g, {}, 'Graph') });
};
TG5.bs = (r, list, k) => { const [s, ok, why] = k == null ? r.p(list) : list[k % list.length]; return GEN_LQ('bs', { s, ok, work: [why] }); };
TG5.tepiDarjah = r => {
  const n = r.i(4, 7), g = tg5Make(r, Math.min(n, 6), r.i(n, n + 3));
  if (r.f() < .4) tg5AddLoop(g, r.i(0, g.nm.length - 1));
  const ds = tg5Deg(g), S = tg5Sum(ds);
  return GEN_LQ('tepiDarjah', { n: ds.length, ds, ans: String(S / 2), work: [`Sum of degrees = ${ds.join(' + ')} = ${S}`, 'Sum of degrees = 2 × number of edges', `Number of edges = ${S} ÷ 2 = ${S / 2}`] });
};
TG5.darjahHilang = r => {
  let g, ds; do { const n = r.i(4, 6); g = tg5Make(r, n, r.i(n, n + 3)); if (r.f() < .3) tg5AddLoop(g, r.i(0, n - 1)); ds = tg5Deg(g); } while (ds[ds.length - 1] < 1);
  const m = g.E.length, rest = tg5Sum(ds.slice(0, -1)), x = ds[ds.length - 1];
  return GEN_LQ('darjahHilang', { m, nm: g.nm, ds, ans: String(x), work: [`Sum of degrees = 2 × ${m} = ${2 * m}`, `Sum of the given degrees = ${ds.slice(0, -1).join(' + ')} = ${rest}`, `Degree of ${g.nm[g.nm.length - 1]} = ${2 * m} − ${rest} = ${x}`] });
};
TG5.senaraiVE = r => {
  const n = r.i(4, 5), g = tg5Make(r, n, r.i(n - 1, n + 1));
  if (r.f() < .5) tg5AddLoop(g, r.i(0, n - 1));
  return GEN_LQ('senaraiVE', { ans: `V = ${tg5Vset(g)}, E = ${tg5Eset(g)}`, work: ['List all the vertices in V.', 'Write each edge as the pair of vertices at its ends. A loop at X is written as (X, X).'] }, { fig: tg5Svg(g, {}, 'Graph') });
};
TG5.k511 = r => {
  const L = { n: r.i(5, 9) };
  let O; do { const n = r.i(4, 6); O = { ds: Array.from({ length: n }, () => r.i(1, 5)) }; } while (tg5Sum(O.ds) % 2 === 0);
  // graf dengan gelung & berbilang tepi
  const n = r.i(4, 5), g = tg5Make(r, n, n, {}); const lv = r.i(0, n - 1); tg5AddLoop(g, lv); tg5AddMulti(r, g);
  const cnt = {}; let mul; g.E.forEach(e => { const kk = tg5Key(e.a, e.b); if (cnt[kk] && e.a !== e.b) mul = e; cnt[kk] = 1; });
  const dsM = tg5Deg(g);
  const Mx = { V: tg5Vset(g), E: tg5Eset(g), ds: dsM, sum: tg5Sum(dsM), m: g.E.length, dtxt: g.nm.map((v, i) => `d(${v}) = ${dsM[i]}`).join(', '), loop: `(${g.nm[lv]}, ${g.nm[lv]})`, multi: tg5Ed(g, mul) };
  let Rg; do { Rg = { n: r.i(4, 8), d: r.i(2, 4) }; } while ((Rg.n * Rg.d) % 2 || Rg.d > Rg.n - 1);
  return vq('k511', { L, O, Mx, Rg });
};

/* ---------- 5.1.2 ---------- */
TG5.jenisG = (r, k) => {
  const kind = k == null ? r.i(0, 3) : k % 4, dir = kind % 2 === 1, wt = kind >= 2;
  const n = r.i(4, 5), g = tg5Make(r, n, r.i(n, n + 1));
  if (dir) { g.dir = true; g.E.forEach(e => { if (r.f() < .5) [e.a, e.b] = [e.b, e.a]; }); }
  if (wt) g.E.forEach(e => { e.w = r.i(2, 15); });
  const ans = tg5JenisTxt(dir, wt), wrong = tg5JenisTxt(!dir, r.f() < .5 ? wt : !wt);
  return GEN_LQ('jenisG', { ans, wrong, work: [dir ? 'The edges have arrows, so the graph is directed.' : 'The edges have no arrows, so the graph is undirected.', wt ? 'Each edge has a value, so the graph is weighted.' : 'The edges have no values, so the graph is unweighted.'] }, { fig: tg5Svg(g, {}, 'Graph') });
};
TG5.situasi = (r, k) => {
  const [s, dir, wt, why] = k == null ? r.p(TG5SIT) : TG5SIT[k % TG5SIT.length];
  return GEN_LQ('situasi', { s, ans: tg5JenisTxt(dir, wt), work: [why] });
};
TG5.keluarMasuk = (r, k) => {
  let g, v, c; const out = k == null ? r.f() < .5 : k % 2 === 0;
  do {
    const n = r.i(4, 5); g = tg5Make(r, n, r.i(n + 1, n + 3)); g.dir = true; g.E.forEach(e => { if (r.f() < .5) [e.a, e.b] = [e.b, e.a]; });
    v = r.i(0, n - 1); c = out ? tg5Out(g, v) : tg5In(g, v);
  } while (c < 1 || tg5Out(g, v) === tg5In(g, v) && r.f() < .7);
  const V = g.nm[v], es = g.E.filter(e => (out ? e.a : e.b) === v).map(e => tg5Ed(g, e));
  return GEN_LQ('keluarMasuk', { v: V, io: out ? 'go out of' : 'come into', ans: String(c), work: [`Edges that ${out ? 'go out of' : 'come into'} ${V}: ${es.join(', ')}`, `Number = ${c}`] }, { fig: tg5Svg(g, {}, 'Directed graph') });
};
TG5.jumPemberat = r => {
  const D = tg5Wnet(r, { five: r.f() < .5 }), u = r.p(TG5UNIT), p = r.p(D.P.filter(x => x.e.length >= 2)), g = D.g;
  return GEN_LQ('jumPemberat', { path: tg5PStr(g, p), u, ans: tg5U(u, p.w), work: [`Weights: ${p.e.map(i => `${tg5Ed(g, g.E[i])} = ${g.E[i].w}`).join(', ')}`, `Total = ${tg5PSum(g, p)}`] }, { fig: tg5Svg(g, {}, 'Weighted graph') });
};
TG5.laluanCepat = r => {
  const D = tg5Wnet(r, { dir: true, five: r.f() < .4 }), g = D.g, u = r.p(TG5UNIT);
  const work = D.P.map(p => `${tg5PStr(g, p)}: ${tg5PSum(g, p)}`).concat([`Smallest: ${tg5PStr(g, D.best)} (${tg5U(u, D.best.w)})`]);
  return GEN_LQ('laluanCepat', { s: g.nm[D.s], t: g.nm[D.t], u, ans: `${tg5PStr(g, D.best)}, ${tg5U(u, D.best.w)}`, work }, { fig: tg5Svg(g, {}, 'Weighted directed graph'), figAns: tg5Svg(g, { hl: new Set(D.best.e) }, 'Best route highlighted') });
};
TG5.tertib = r => {
  const n = r.i(3, 5), g = tg5Make(r, n, r.i(n, Math.min(n + 2, n * (n - 1) / 2))); g.dir = true;
  g.E.forEach(e => { if (r.f() < .5) [e.a, e.b] = [e.b, e.a]; });
  if (r.f() < .5) { const e = r.p(g.E); g.E.push({ a: e.b, b: e.a }); }
  tg5Sort(g);
  return GEN_LQ('tertib', { ans: `E = ${tg5Eset(g)}`, work: ['Each edge is written as (initial vertex, terminal vertex) following the direction of the arrow.', `E = ${tg5Eset(g)}`] }, { fig: tg5Svg(g, {}, 'Directed graph') });
};
TG5.k512 = r => {
  const Dn = tg5Wnet(r, { dir: true, tricky: true }), g = Dn.g;
  const D = { s: g.nm[Dn.s], t: g.nm[Dn.t], n: Dn.P.length, list: Dn.P.map(p => tg5PStr(g, p)).join('; '), best: tg5PStr(g, Dn.best), bw: Dn.best.w, mx: Math.max(...Dn.P.map(p => p.w)) };
  D.work = Dn.P.map(p => `${tg5PStr(g, p)}: ${tg5PSum(g, p)}`).concat([`Minimum route: ${D.best} = ${D.bw}`]);
  const v = vq('k512', { D });
  return { q: v.q, ans: v.ans, work: v.work, fig: tg5Svg(g, {}, 'Weighted directed graph'), figAns: tg5Svg(g, { hl: new Set(Dn.best.e) }, 'Minimum route highlighted') };
};

/* ---------- 5.1.3 ---------- */
TG5.subYa = (r, k) => {
  const n = r.i(4, 5), g = tg5Make(r, n, r.i(n + 1, Math.min(n + 2, n * (n - 1) / 2)));
  const yes = k == null ? r.f() < .5 : k % 2 === 0;
  let keep, HE, ans, extra;
  for (let t = 0; t < 100; t++) {
    keep = tg5Shuf(r, [...Array(n).keys()]).slice(0, r.i(3, n)).sort();
    const ind = g.E.filter(e => keep.includes(e.a) && keep.includes(e.b));
    if (ind.length < 2) continue;
    HE = tg5Shuf(r, ind).slice(0, r.i(Math.max(1, ind.length - 2), ind.length)).map(e => ({ a: e.a, b: e.b }));
    if (yes) break;
    const have = new Set(g.E.map(e => tg5Key(e.a, e.b))), cand = [];
    keep.forEach((a, i) => keep.slice(i + 1).forEach(b => { if (!have.has(tg5Key(a, b))) cand.push([a, b]); }));
    if (!cand.length) continue;
    const [a, b] = r.p(cand); extra = { a, b }; HE.push(extra); break;
  }
  if (!yes && !extra) return TG5.subYa(r, 0);
  const H = tg5Sort({ nm: keep.map(i => g.nm[i]), pos: keep.map(i => g.pos[i].slice()), E: HE.map(e => ({ a: keep.indexOf(e.a), b: keep.indexOf(e.b) })), dir: false });
  ans = yes ? 'Yes, because all the vertices and all the edges of H are vertices and edges of G' : `No, because edge (${g.nm[Math.min(extra.a, extra.b)]}, ${g.nm[Math.max(extra.a, extra.b)]}) is not in G`;
  return GEN_LQ('subYa', { ans, work: [`Vertices of H: ${tg5Vset(H)} ⊆ ${tg5Vset(g)}`, `Edges of H: ${tg5Eset(H)}`, ans + '.'] }, { fig: tg5Svg2(g, H, 'G', 'H', 'Graph G and graph H') });
};
TG5.pokokYa = (r, k) => {
  const kind = k == null ? r.p(['ya', 'litar', 'pisah', 'ya']) : ['ya', 'litar', 'pisah', 'ya2'][k % 4];
  const n = r.i(4, 6); let g, ans;
  if (kind === 'ya' || kind === 'ya2') { g = tg5Make(r, n, n - 1); ans = `Yes, because the graph is connected, has no circuits and the number of edges = ${n} − 1 = ${n - 1}`; }
  else if (kind === 'litar') { g = tg5Make(r, n, n + r.i(0, 1)); ans = `No, because the graph has a circuit (${g.E.length} edges, whereas a tree with ${n} vertices has only ${n - 1} edges)`; }
  else {
    // tepi = n − 1 tetapi tidak terkait (ada litar segi tiga)
    do { g = tg5Make(r, n, n - 1, { conn: false }); } while (tg5Conn(g));
    ans = `No, because the graph is not connected even though the number of edges = ${n - 1}`;
  }
  return GEN_LQ('pokokYa', { ans, work: ['Tree: a connected graph, no circuits, and number of edges = number of vertices − 1.', `This graph: ${n} vertices, ${g.E.length} edges, ${tg5Conn(g) ? 'connected' : 'not connected'}.`, ans + '.'] }, { fig: tg5Svg(g, {}, 'Graph') });
};
TG5.tepiPokok = (r, k) => {
  const n = r.i(5, 25), find = k == null ? (r.f() < .6 ? 'e' : 'v') : (k % 3 === 2 ? 'v' : 'e');
  return GEN_LQ('tepiPokok', { n, find, ans: find === 'e' ? `${n - 1} edges` : `${n} vertices`, work: ['For a tree: number of edges = number of vertices − 1.', find === 'e' ? `Number of edges = ${n} − 1 = ${n - 1}` : `Number of vertices = ${n - 1} + 1 = ${n}`] });
};
TG5.buangTepi = r => {
  const n = r.i(4, 6), m = r.i(n + 1, Math.min(n + 4, n * (n - 1) / 2)), g = tg5Make(r, n, m);
  // pokok rentang (BFS) untuk rajah jawapan
  const seen = new Set([0]), q = [0], T = new Set();
  while (q.length) { const u = q.shift(); g.E.forEach((e, i) => { const o = e.a === u ? e.b : e.b === u ? e.a : -1; if (o >= 0 && !seen.has(o)) { seen.add(o); q.push(o); T.add(i); } }); }
  const dim = new Set(g.E.map((e, i) => i).filter(i => !T.has(i)));
  return GEN_LQ('buangTepi', { n, m, ans: String(m - n + 1), work: [`A tree with ${n} vertices has ${n} − 1 = ${n - 1} edges.`, `Edges removed = ${m} − ${n - 1} = ${m - n + 1}`] }, { fig: tg5Svg(g, { col: 'gr' }, 'Connected graph'), figAns: tg5Svg(g, { col: 'gr', hl: T, dim }, 'A possible tree') });
};
TG5.buangBucu = r => {
  const n = r.i(4, 6), g = tg5Make(r, n, r.i(n, n + 3)), v = r.i(0, n - 1), d = tg5Deg(g)[v], m = g.E.length, V = g.nm[v];
  const d0 = { v: V, ans: `${m - d} edges`, work: [`d(${V}) = ${d}, so ${d} edges are also removed.`, `Remaining edges = ${m} − ${d} = ${m - d}`] };
  const out = GEN_LQ('buangBucu', d0, { fig: tg5Svg(g, { col: 'gr' }, 'Graph'), figAns: tg5Svg(g, { col: 'gr', dim: new Set(g.E.map((e, i) => i).filter(i => g.E[i].a === v || g.E[i].b === v)), vcol: { [v]: 'rd' } }, 'Edges removed') });
  if (out.q.includes('number of vertices and')) out.ans = `${n - 1} vertices, ${m - d} edges`;
  if (out.q.includes('Station')) out.ans = `${m - d} routes`;
  return out;
};
TG5.k513 = r => {
  // (a) lukis pokok
  const n = r.i(5, 6), m = r.i(n + 2, n + 3), g = tg5Make(r, n, m);
  const seen = new Set([0]), q = [0], T = []; while (q.length) { const u = q.shift(); g.E.forEach((e, i) => { const o = e.a === u ? e.b : e.b === u ? e.a : -1; if (o >= 0 && !seen.has(o)) { seen.add(o); q.push(o); T.push(i); } }); }
  const A = { n, m, tree: T.map(i => tg5Ed(g, g.E[i])).join(', ') };
  // (b) darjah dalam pokok
  let Bp; do { const nn = r.i(5, 8), ds = Array.from({ length: nn - 1 }, () => r.i(1, 3)), last = 2 * (nn - 1) - tg5Sum(ds); Bp = { n: nn, ds: ds.concat([last]) }; } while (Bp.ds[Bp.ds.length - 1] < 1 || Bp.ds[Bp.ds.length - 1] > 4);
  // (c) pokok, buang bucu dalaman
  let tg, dg; do { const nt = r.i(5, 6); tg = tg5Make(r, nt, nt - 1); dg = tg5Deg(tg); } while (Math.max(...dg) < 2);
  const xi = dg.findIndex(x => x === Math.max(...dg));
  const Cd = { leaves: tg5Dan(tg.nm.filter((v, i) => dg[i] === 1)), x: tg.nm[xi], dx: dg[xi] };
  const v = vq('k513', { A, Bp, Cd });
  if (v.q.includes('Draw a tree')) return { q: v.q, ans: v.ans, work: v.work, kind: 'lukis', fig: tg5Svg(g, { col: 'gr' }, 'Graph G'), figAns: tg5Svg(g, { col: 'gr', hl: new Set(T), dim: new Set(g.E.map((e, i) => i).filter(i => !T.includes(i))) }, 'A tree for G') };
  if (v.q.includes('The diagram below shows a tree')) return { q: v.q, ans: v.ans, work: v.work, fig: tg5Svg(tg, { col: 'gr' }, 'Tree') };
  return { q: v.q, ans: v.ans, work: v.work };
};

/* ---------- 5.1.4 ---------- */
function tg5Sosial(r, n, dir) {
  const ppl = tg5Shuf(r, TG5ORANG).slice(0, n), ini = ppl.map(p => p[0]);
  if (new Set(ini).size < n) return tg5Sosial(r, n, dir);
  const g = tg5Make(r, n, r.i(n, n + 2), { nm: ini });
  if (dir) { g.dir = true; g.E.forEach(e => { if (r.f() < .5) [e.a, e.b] = [e.b, e.a]; }); }
  return { g, ppl, sub: Object.fromEntries(ppl.map((p, i) => [i, p])) };
}
TG5.sosial = r => {
  let S, d, top; do { S = tg5Sosial(r, r.i(5, 6), false); d = tg5Deg(S.g); top = d.indexOf(Math.max(...d)); } while (d.filter(x => x === d[top]).length > 1);
  const v = r.i(0, S.ppl.length - 1);
  const nbr = new Set(); S.g.E.forEach(e => { if (e.a === v) nbr.add(e.b); if (e.b === v) nbr.add(e.a); });
  const nonL = S.ppl.filter((p, i) => i !== v && !nbr.has(i));
  const V = S.ppl[v];
  const out = GEN_LQ('sosial', { v: V, top: `${S.ppl[top]} (${d[top]} friends)`, non: nonL.length ? tg5Dan(nonL) : 'None (friends with everyone)', ans: `${d[v]} friends`, work: [`Friends of ${V}: ${tg5Dan(S.ppl.filter((p, i) => nbr.has(i)))}`, `d(${V[0]}) = ${d[v]}`, `Degrees: ${S.ppl.map((p, i) => `${p} ${d[i]}`).join(', ')}`] }, { fig: tg5Svg(S.g, { col: 'pu', sub: S.sub }, 'Network of friends') });
  if (out.q.includes('State the degree')) out.ans = `d(${V[0]}) = ${d[v]}, that is ${V} has ${d[v]} friends`;
  return out;
};
TG5.jadual = r => {
  let g, d, top, B; do { B = r.p(TG5BANDAR); const n = r.i(5, 6); g = tg5Make(r, n, r.i(n, n + 2), { nm: B.map(b => b[0] + b[1]) }); d = tg5Deg(g); top = d.indexOf(Math.max(...d)); } while (d.filter(x => x === d[top]).length > 1);
  const nmL = B.slice(0, g.nm.length), list = g.E.map(e => `${nmL[e.a]} – ${nmL[e.b]}`).join(', ');
  const v = r.i(0, g.nm.length - 1);
  const fig = tg5Svg({ nm: g.nm.map((x, i) => String.fromCharCode(65 + i)), pos: g.pos, E: g.E, dir: false }, { col: 'pu', sub: Object.fromEntries(nmL.map((b, i) => [i, b])) }, 'Network of towns');
  const out = GEN_LQ('jadual', { list, top: `${nmL[top]} (degree ${d[top]})`, v: nmL[v], ans: `${g.nm.length} vertices, ${g.E.length} edges`, work: [`Vertices: ${tg5Dan(nmL)}`, `Each route is one edge: ${g.E.length} edges`, `Degrees: ${nmL.map((b, i) => `${b} ${d[i]}`).join(', ')}`] }, { figAns: fig });
  if (out.q.includes('what is the degree')) out.ans = String(d[v]);
  return out;
};
TG5.terpendek = r => {
  const D = tg5Wnet(r, { five: r.f() < .35, tricky: r.f() < .7 }), g = D.g, u = r.p(TG5UNIT);
  const minE = Math.min(...D.P.map(p => p.e.length)), fewL = D.P.filter(p => p.e.length === minE).sort((a, b) => a.w - b.w), few = fewL[fewL.length - 1];
  const work = D.P.slice().sort((a, b) => a.w - b.w).slice(0, 5).map(p => `${tg5PStr(g, p)}: ${tg5PSum(g, p)}`).concat([`Shortest: ${tg5PStr(g, D.best)} = ${tg5U(u, D.best.w)}`]);
  const data = { s: g.nm[D.s], t: g.nm[D.t], u, few: tg5PStr(g, few), fw: tg5U(u, few.w), ans: `${tg5PStr(g, D.best)}, ${tg5U(u, D.best.w)}`, work };
  const out = GEN_LQ('terpendek', data, { fig: tg5Svg(g, { col: 'pu' }, 'Weighted network'), figAns: tg5Svg(g, { col: 'pu', hl: new Set(D.best.e) }, 'Shortest route highlighted') });
  if (out.q.includes('fewest edges')) out.ans = few === D.best ? `Yes, ${data.ans}` : `No. The shortest route is ${data.ans}`;
  return out;
};
TG5.kosOpt = r => {
  for (let t = 0; t < 300; t++) {
    const pos = [[30, 120], [160, 30], [160, 210], [290, 120]], ed = [[0, 1], [1, 3], [0, 2], [2, 3], [1, 2]];
    const E = ed.map(([a, b]) => ({ a, b, m: r.i(2, 9) * 5, k: r.p([0, 0, 2, 3, 4, 5, 6]) }));
    E.forEach(e => { e.w = ''; });
    const g = { nm: ['R', 'X', 'Y', 'L'], pos, E, dir: false };
    const P = tg5Paths(g, 0, 3).map(p => ({ p, m: tg5Sum(p.e.map(i => E[i].m)), k: tg5Sum(p.e.map(i => E[i].k)) }));
    const T = r.p([40, 45, 50, 55, 60]), ok = P.filter(x => x.m <= T);
    if (ok.length < 2 || ok.length === P.length) continue;
    const mk = Math.min(...ok.map(x => x.k)), best = ok.filter(x => x.k === mk);
    if (best.length !== 1) continue;
    const cheapAll = Math.min(...P.map(x => x.k)); if (cheapAll === mk) continue;   // laluan termurah mesti melebihi masa
    const g2 = Object.assign({}, g, { E: E.map(e => ({ a: e.a, b: e.b, w: `${e.m} min, RM${e.k}` })) });
    const work = P.map(x => `${tg5PStr(g, x.p)}: ${x.m} min, RM${x.k}${x.m <= T ? '' : ' (exceeds the time)'}`).concat([`Within ${T} minutes, the lowest toll: ${tg5PStr(g, best[0].p)}`]);
    return GEN_LQ('kosOpt', { T, ans: `${tg5PStr(g, best[0].p)} (${best[0].m} minutes, RM${best[0].k})`, work }, { fig: tg5Svg(g2, { col: 'pu' }, 'Network of time and tolls'), figAns: tg5Svg(g2, { col: 'pu', hl: new Set(best[0].p.e) }, 'Chosen route') });
  }
  return TG5.kosOpt(r);
};
TG5.pengikut = r => {
  let S, din, top; do { S = tg5Sosial(r, r.i(5, 6), true); din = S.g.nm.map((x, i) => tg5In(S.g, i)); top = din.indexOf(Math.max(...din)); } while (din.filter(x => x === din[top]).length > 1);
  const ans = `${S.ppl[top]} (${din[top]} followers)`;
  return GEN_LQ('pengikut', { ans, work: ['Followers = the arrows that come into the vertex.', S.ppl.map((p, i) => `${p}: ${din[i]}`).join(', '), `Most: ${ans}`] }, { fig: tg5Svg(S.g, { col: 'pu', sub: S.sub }, 'Follow network') });
};
TG5.k514 = r => {
  for (let t = 0; t < 300; t++) {
    const D = tg5Wnet(r, {}); if (!D) continue;
    const g = D.g, ci = r.p(D.best.e);
    const g2 = Object.assign({}, g, { E: g.E.filter((e, i) => i !== ci) });
    const P2 = tg5Paths(g2, D.s, D.t); if (!P2.length) continue;
    const mn = Math.min(...P2.map(p => p.w)), b2 = P2.filter(p => p.w === mn); if (b2.length !== 1 || mn === D.best.w) continue;
    const ce = g.E[ci], R = { s: g.nm[D.s], t: g.nm[D.t], cl: `${g.nm[ce.a]} – ${g.nm[ce.b]}`, b1: tg5PStr(g, D.best), w1: D.best.w, b2: tg5PStr(g2, b2[0]), w2: mn };
    R.work = [`(a) ${R.b1}: ${tg5PSum(g, D.best)} (smallest)`, `(b) Without ${R.cl}: ${R.b2}: ${tg5PSum(g2, b2[0])}`, `Increase = ${mn} − ${D.best.w} = ${mn - D.best.w}`];
    const v = vq('k514', { R });
    return { q: v.q, ans: v.ans, work: v.work, fig: tg5Svg(g, { col: 'pu' }, 'Weighted network'), figAns: tg5Svg(g, { col: 'pu', hl: new Set(D.best.e) }, 'Original shortest route') };
  }
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '5.1.1': {
    m: [() => TG5.darjah(tg5RG), () => TG5.darjah(tg5RG), () => TG5.bilVE(tg5RG), () => TG5.jumDarjah(tg5RG), () => TG5.mudah(tg5RG), () => TG5.bs(tg5RG, TG5BS1)],
    s: [() => TG5.tepiDarjah(tg5RG), () => TG5.darjahHilang(tg5RG), () => TG5.senaraiVE(tg5RG)],
    k: [() => TG5.k511(tg5RG)]
  },
  '5.1.2': {
    m: [() => TG5.jenisG(tg5RG), () => TG5.situasi(tg5RG), () => TG5.keluarMasuk(tg5RG), () => TG5.jumPemberat(tg5RG), () => TG5.bs(tg5RG, TG5BS2)],
    s: [() => TG5.laluanCepat(tg5RG), () => TG5.laluanCepat(tg5RG), () => TG5.tertib(tg5RG)],
    k: [() => TG5.k512(tg5RG)]
  },
  '5.1.3': {
    m: [() => TG5.subYa(tg5RG), () => TG5.pokokYa(tg5RG), () => TG5.tepiPokok(tg5RG), () => TG5.bs(tg5RG, TG5BS3)],
    s: [() => TG5.buangTepi(tg5RG), () => TG5.buangBucu(tg5RG)],
    k: [() => TG5.k513(tg5RG)]
  },
  '5.1.4': {
    m: [() => TG5.sosial(tg5RG), () => TG5.jadual(tg5RG), () => TG5.jumPemberat(tg5RG)],
    s: [() => TG5.terpendek(tg5RG), () => TG5.terpendek(tg5RG), () => TG5.kosOpt(tg5RG), () => TG5.pengikut(tg5RG)],
    k: [() => TG5.k514(tg5RG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
// 5.1.1
WG.darjah = i => TG5.darjah(tg5RW, i);
WG.bilVE = () => TG5.bilVE(tg5RW);
WG.jumDarjah = () => TG5.jumDarjah(tg5RW);
WG.mudah = i => TG5.mudah(tg5RW, i);
WG.bs1 = i => TG5.bs(tg5RW, TG5BS1, [0, 4, 2][i % 3] + wri(0, 1) * [1, 3, 5][i % 3]);
WG.tepiDarjah = () => TG5.tepiDarjah(tg5RW);
WG.darjahHilang = () => TG5.darjahHilang(tg5RW);
WG.senaraiVE = () => TG5.senaraiVE(tg5RW);
WG.k511 = () => TG5.k511(tg5RW);
// 5.1.2
WG.jenisG = i => TG5.jenisG(tg5RW, i);
WG.situasi = i => TG5.situasi(tg5RW, i * 2 + wri(0, 1));
WG.keluarMasuk = i => TG5.keluarMasuk(tg5RW, i);
WG.jumPemberat = () => TG5.jumPemberat(tg5RW);
WG.bs2 = i => TG5.bs(tg5RW, TG5BS2, [0, 2, 5][i % 3] + wri(0, 1) * [1, 4, 2][i % 3]);
WG.laluanCepat = () => TG5.laluanCepat(tg5RW);
WG.tertib = () => TG5.tertib(tg5RW);
WG.k512 = () => TG5.k512(tg5RW);
// 5.1.3
WG.subYa = i => TG5.subYa(tg5RW, i);
WG.pokokYa = i => TG5.pokokYa(tg5RW, i);
WG.tepiPokok = i => TG5.tepiPokok(tg5RW, i);
WG.bs3 = i => TG5.bs(tg5RW, TG5BS3, [1, 4, 2][i % 3] + wri(0, 1) * [5, 1, 4][i % 3]);
WG.buangTepi = () => TG5.buangTepi(tg5RW);
WG.buangBucu = () => TG5.buangBucu(tg5RW);
WG.k513 = () => TG5.k513(tg5RW);
// 5.1.4
WG.sosial = () => TG5.sosial(tg5RW);
WG.jadual = () => TG5.jadual(tg5RW);
WG.jumPemberat4 = () => TG5.jumPemberat(tg5RW);
WG.terpendek = () => TG5.terpendek(tg5RW);
WG.kosOpt = () => TG5.kosOpt(tg5RW);
WG.pengikut = () => TG5.pengikut(tg5RW);
WG.k514 = () => TG5.k514(tg5RW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '5.1.1': [['m', 'darjah', 6], ['m', 'bilVE', 4], ['m', 'jumDarjah', 3], ['m', 'mudah', 3], ['m', 'bs1', 2], ['s', 'tepiDarjah', 3], ['s', 'darjahHilang', 3], ['s', 'senaraiVE', 3], ['k', 'k511', 3]],
  '5.1.2': [['m', 'jenisG', 4], ['m', 'situasi', 4], ['m', 'keluarMasuk', 4], ['m', 'jumPemberat', 4], ['m', 'bs2', 2], ['s', 'laluanCepat', 5], ['s', 'tertib', 4], ['k', 'k512', 3]],
  '5.1.3': [['m', 'subYa', 6], ['m', 'pokokYa', 5], ['m', 'tepiPokok', 4], ['m', 'bs3', 3], ['s', 'buangTepi', 5], ['s', 'buangBucu', 4], ['k', 'k513', 3]],
  '5.1.4': [['m', 'sosial', 7], ['m', 'jadual', 6], ['m', 'jumPemberat4', 5], ['s', 'terpendek', 4], ['s', 'kosOpt', 3], ['s', 'pengikut', 2], ['k', 'k514', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function tg5OptsN(ans, cands, f, pos) {
  f = f || (v => String(v));
  const A = f(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (!Number.isInteger(c) || (pos && c <= 0)) continue; const s = f(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const vv = ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2); if (pos && vv <= 0) continue; const s = f(vv); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
function tg5OptsT(ans, cands) {
  const w = shuffle(cands.filter(c => c !== ans)).filter((c, i, a) => a.indexOf(c) === i).slice(0, 3), opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const tg5Mcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
// empat graf kecil berlabel W, X, Y, Z
function tg5Four(r, gs) {
  const L = ['W', 'X', 'Y', 'Z'];
  let s = '';
  gs.forEach((g, i) => {
    const x0 = (i % 2) * 160, y0 = Math.floor(i / 2) * 120;
    s += `<rect x="${x0 + 4}" y="${y0 + 4}" width="152" height="112" rx="12" style="fill:none;stroke:var(--bd)" stroke-width="2"/>`;
    s += `<g transform="translate(${x0 + 20} ${y0 + 12}) scale(.42)">${tg5G(g, { col: 'gr', vr: 15 })}</g>` + tg5T(x0 + 18, y0 + 20, L[i], 'pa', 17);
  });
  return `<svg viewBox="0 0 320 240" role="img" aria-label="Four graphs W, X, Y and Z" font-family="Inter, sans-serif">${s}</svg>`;
}
const CQGEN = {
  darjah: [
    () => { const n = ri(4, 5), g = tg5Make(tg5RG, n, ri(n, n + 2)), v = ri(0, n - 1); if (Math.random() < .4) tg5AddLoop(g, v); const d = tg5Deg(g)[v]; return tg5Mcq(`What is the degree of vertex <b>${g.nm[v]}</b>?`, tg5Svg(g), tg5OptsN(d, [d - 1, d + 1, d + 2, g.E.length], null, true)); },
    () => { const n = ri(4, 5), g = tg5Make(tg5RG, n, ri(n, n + 3)); if (Math.random() < .5) tg5AddLoop(g, ri(0, n - 1)); const ds = tg5Deg(g), S = tg5Sum(ds); return tg5Mcq(`Degrees of the vertices: ${ds.join(', ')}. What is the number of edges?`, tg5Svg(g), tg5OptsN(S / 2, [S, S / 2 + 1, S / 2 - 1, S - 2], null, true)); },
    () => {
      if (Math.random() < .5) { const n = ri(4, 5), g = tg5Make(tg5RG, n, n); tg5AddLoop(g, ri(0, n - 1)); tg5AddMulti(tg5RG, g); const m = g.E.length; return tg5Mcq('What is the <b>sum of the degrees</b> of all the vertices?', tg5Svg(g), tg5OptsN(2 * m, [m, 2 * m - 1, 2 * m - 2, 2 * m + 2], null, true)); }
      let ds, m; do { const n = ri(4, 6); m = ri(n, n + 4); ds = Array.from({ length: n - 1 }, () => ri(1, 4)); } while (2 * m - tg5Sum(ds) < 1 || 2 * m - tg5Sum(ds) > 6);
      const x = 2 * m - tg5Sum(ds), g = tg5Make(tg5RG, 4, 5);
      return tg5Mcq(`The graph has ${m} edges. Degrees of ${ds.length} vertices: ${ds.join(', ')}. Degree of the last vertex?`, tg5Svg(g), tg5OptsN(x, [m - tg5Sum(ds), x + 1, x - 1, x + 2], null, true));
    }
  ],
  jenis: [
    () => { const kind = ri(0, 3), dir = kind % 2 === 1, wt = kind >= 2, n = ri(4, 5), g = tg5Make(tg5RG, n, n); if (dir) { g.dir = true; g.E.forEach(e => { if (Math.random() < .5) [e.a, e.b] = [e.b, e.a]; }); } if (wt) g.E.forEach(e => { e.w = ri(2, 12); }); return tg5Mcq('What type of graph is this?', tg5Svg(g), tg5OptsT(tg5JenisTxt(dir, wt), [0, 1, 2, 3].map(k => tg5JenisTxt(k % 2 === 1, k >= 2)))); },
    () => { let g, v, c; do { const n = ri(4, 5); g = tg5Make(tg5RG, n, n + 1); g.dir = true; g.E.forEach(e => { if (Math.random() < .5) [e.a, e.b] = [e.b, e.a]; }); v = ri(0, n - 1); c = tg5Out(g, v); } while (c < 1); const io = tg5In(g, v); return tg5Mcq(`How many edges go <b>out</b> of vertex ${g.nm[v]}?`, tg5Svg(g), tg5OptsN(c, [io, c + io, c + 1, c - 1], null, false)); },
    () => { const D = tg5Wnet(tg5RG, { five: Math.random() < .5 }), p = pick(D.P.filter(x => x.e.length >= 3).concat(D.P.filter(x => x.e.length >= 2))); const ws = p.e.map(i => D.g.E[i].w); return tg5Mcq(`Total weight of the route <b>${tg5PStr(D.g, p)}</b>?`, tg5Svg(D.g), tg5OptsN(p.w, [p.w - ws[0], p.w + 1, p.w + ws[ws.length - 1], p.w - 1, p.w + 2], null, true)); }
  ],
  pokok: [
    () => { const n = ri(5, 20), e = Math.random() < .6; return tg5Mcq(e ? `A tree has ${n} vertices. What is its number of edges?` : `A tree has ${n - 1} edges. What is its number of vertices?`, tg5Svg(tg5Make(tg5RG, 6, 5), { col: 'gr' }, 'Example of a tree'), e ? tg5OptsN(n - 1, [n, n + 1, n - 2, 2 * n], null, true) : tg5OptsN(n, [n - 1, n - 2, n + 1, 2 * (n - 1)], null, true)); },
    () => {
      const n = 4, tree = tg5Make(tg5RG, n, n - 1), cyc = tg5Make(tg5RG, n, n), m5 = tg5Make(tg5RG, n, n + 1);
      let dis; do { dis = tg5Make(tg5RG, n, n - 1, { conn: false }); } while (tg5Conn(dis));
      const gs = shuffle([tree, cyc, m5, dis]), L = ['W', 'X', 'Y', 'Z'], a = L[gs.indexOf(tree)];
      return tg5Mcq('Which graph is a <b>tree</b>?', tg5Four(tg5RG, gs), { opts: L, c: L.indexOf(a) });
    },
    () => { const n = ri(4, 6), m = ri(n + 1, Math.min(n + 4, n * (n - 1) / 2)), g = tg5Make(tg5RG, n, m), a = m - n + 1; return tg5Mcq('How many edges must be removed so that this graph becomes a <b>tree</b>?', tg5Svg(g, { col: 'gr' }), tg5OptsN(a, [m - n, n - 1, a + 1, m - n + 2], null, true)); }
  ],
  laluan: [
    () => { const D = tg5Wnet(tg5RG, { five: true }), p = pick(D.P.filter(x => x.e.length === 2)); const ws = p.e.map(i => D.g.E[i].w); return tg5Mcq(`Total weight of the route <b>${tg5PStr(D.g, p)}</b>?`, tg5Svg(D.g, { col: 'pu' }), tg5OptsN(p.w, [ws[0], ws[1], p.w + 1, p.w - 1, ws[0] * ws[1]], null, true)); },
    () => { const D = tg5Wnet(tg5RG, { five: Math.random() < .5 }), g = D.g, ws = [...new Set(D.P.map(p => p.w))].sort((a, b) => a - b); return tg5Mcq(`<b>Shortest</b> distance from ${g.nm[D.s]} to ${g.nm[D.t]}?`, tg5Svg(g, { col: 'pu' }), tg5OptsN(D.best.w, ws.slice(1, 4).concat([D.best.w + 1, D.best.w - 1]), null, true)); },
    () => {
      const D = tg5Wnet(tg5RG, { tricky: true, dir: Math.random() < .4 }), g = D.g, others = shuffle(D.P.filter(p => p !== D.best)).slice(0, 3);
      if (others.length < 3) return CQGEN.laluan[1]();
      const A = tg5PStr(g, D.best), opts = shuffle([A, ...others.map(p => tg5PStr(g, p))]);
      return { type: 'mcq', q: `<b>Shortest</b> route from ${g.nm[D.s]} to ${g.nm[D.t]}?`, fig: tg5Svg(g, { col: 'pu' }), opts, c: opts.indexOf(A) };
    }
  ]
};
const CQT = { darjah: 'Degrees & edges', jenis: 'Types of graphs', pokok: 'Subgraphs & trees', laluan: 'Shortest routes' };
function tg5CqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.darjah;
  // aras lebih tinggi kadang-kadang mengulang soalan aras lebih rendah supaya pelbagai
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['darjah', 'darjah', 'jenis', 'pokok', 'laluan'] : Object.keys(CQT);
  return tg5CqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return tg5CqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
