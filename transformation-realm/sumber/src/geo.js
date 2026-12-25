/* Enjin geometri: tulen, tiada DOM. Koordinat dunia: x ke kanan, y ke atas.
   Transformasi T:
     {t:'T', v:[a,b]}                      translasi, vektor lajur (a b)
     {t:'M', l:'x'|'y'|'x=k'|'y=k'|'y=x'|'y=-x', k}   pantulan
     {t:'R', c:[h,k], d:darjah>0, dir:'lawan'|'ikut'}  putaran */
var TR = globalThis.TR = globalThis.TR || {};
TR.geo = (() => {
  const EPS = 1e-6;
  const clean = n => { const r = Math.round(n); return Math.abs(n - r) < EPS ? r + 0 || 0 : n; };
  // garis sebagai ax + by = c
  const LINE = {
    'x': () => [0, 1, 0], 'y': () => [1, 0, 0],
    'x=k': k => [1, 0, k], 'y=k': k => [0, 1, k],
    'y=x': () => [1, -1, 0], 'y=-x': () => [1, 1, 0]
  };
  const lineOf = T => LINE[T.l](T.k || 0);
  const signed = T => { const d = ((T.d % 360) + 360) % 360; return T.dir === 'ikut' ? -d : d; };
  function rotRaw([x, y], [h, k], deg) {
    const q = ((deg % 360) + 360) % 360, X = x - h, Y = y - k;
    let c, s;
    if (q === 0) { c = 1; s = 0; } else if (q === 90) { c = 0; s = 1; }
    else if (q === 180) { c = -1; s = 0; } else if (q === 270) { c = 0; s = -1; }
    else { c = Math.cos(q * Math.PI / 180); s = Math.sin(q * Math.PI / 180); }
    return [clean(h + X * c - Y * s), clean(k + X * s + Y * c)];
  }
  function pt(T, p) {
    if (T.t === 'T') return [clean(p[0] + T.v[0]), clean(p[1] + T.v[1])];
    if (T.t === 'M') {
      const [a, b, c] = lineOf(T), m = 2 * (a * p[0] + b * p[1] - c) / (a * a + b * b);
      return [clean(p[0] - m * a), clean(p[1] - m * b)];
    }
    if (T.t === 'R') return rotRaw(p, T.c, signed(T));
    throw new Error('Transformasi tidak dikenali: ' + JSON.stringify(T));
  }
  const apply = (T, pts) => pts.map(p => pt(T, p));
  const chain = (Ts, pts) => Ts.reduce((q, T) => apply(T, q), pts);
  // kedudukan separa jalan untuk animasi, f dari 0 ke 1
  function partial(T, pts, f) {
    if (f >= 1) return apply(T, pts);
    if (T.t === 'R') return pts.map(p => rotRaw(p, T.c, signed(T) * f));
    return pts.map(p => { const q = pt(T, p); return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; });
  }
  function inverse(T) {
    if (T.t === 'T') return { t: 'T', v: [clean(-T.v[0]), clean(-T.v[1])] };
    if (T.t === 'M') return { ...T };
    return { ...T, dir: T.dir === 'ikut' ? 'lawan' : 'ikut' };
  }
  const eq = (p, q) => Math.abs(p[0] - q[0]) < EPS && Math.abs(p[1] - q[1]) < EPS;
  // bucu sepadan: A ke A', B ke B' ...
  const same = (P, Q) => P.length === Q.length && P.every((p, i) => eq(p, Q[i]));
  // bentuk sama tanpa mengira label
  const cover = (P, Q) => P.length === Q.length && P.every(p => Q.some(q => eq(p, q))) && Q.every(q => P.some(p => eq(p, q)));
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const distLine = (T, p) => { const [a, b, c] = lineOf(T); return Math.abs(a * p[0] + b * p[1] - c) / Math.hypot(a, b); };
  const foot = (T, p) => { const q = pt(T, p); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; };
  const centroid = P => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
  const area = P => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  const inside = (P, p) => { // titik di dalam poligon, tidak termasuk sempadan
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const [xi, yi] = P[i], [xj, yj] = P[j];
      const cr = (xj - xi) * (p[1] - yi) - (yj - yi) * (p[0] - xi);
      if (Math.abs(cr) < EPS && (p[0] - xi) * (p[0] - xj) + (p[1] - yi) * (p[1] - yj) <= EPS) return false;
      if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const crossSeg = (a, b, c, d) => { // silang tulen, sentuh hujung tidak dikira
    const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    const s = [o(a, b, c), o(a, b, d), o(c, d, a), o(c, d, b)].map(v => Math.abs(v) < EPS ? 0 : Math.sign(v));
    return s[0] * s[1] < 0 && s[2] * s[3] < 0;
  };
  // dua poligon bertindih (berkongsi luas). Bersentuh di tepi sahaja tidak dikira.
  function overlap(P, Q) {
    for (let i = 0; i < P.length; i++) for (let j = 0; j < Q.length; j++)
      if (crossSeg(P[i], P[(i + 1) % P.length], Q[j], Q[(j + 1) % Q.length])) return true;
    const probe = A => [...A, ...A.map((p, i) => { const q = A[(i + 1) % A.length]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }), centroid(A)];
    return probe(P).some(p => inside(Q, p)) || probe(Q).some(q => inside(P, q));
  }
  // laluan bergerak melanggar halangan? diuji pada langkah halus
  function hits(T, pts, walls, n = 60) {
    for (let i = 1; i <= n; i++) { const P = partial(T, pts, i / n); for (const w of walls) if (overlap(P, w)) return { f: i / n, w }; }
    return null;
  }
  // kenal pasti isometri tunggal daripada objek dan imej berlabel (putaran gandaan 90 darjah)
  function identify(P, Q) {
    const v = [clean(Q[0][0] - P[0][0]), clean(Q[0][1] - P[0][1])];
    const T = { t: 'T', v };
    if (same(apply(T, P), Q)) return T;
    for (const l of ['x', 'y', 'y=x', 'y=-x']) { const M = { t: 'M', l }; if (same(apply(M, P), Q)) return M; }
    const kx = clean((P[0][0] + Q[0][0]) / 2), ky = clean((P[0][1] + Q[0][1]) / 2);
    for (const M of [{ t: 'M', l: 'x=k', k: kx }, { t: 'M', l: 'y=k', k: ky }]) if (same(apply(M, P), Q)) return M;
    for (const d of [90, 180, 270]) {
      const q = rotRaw(P[0], [0, 0], d), e = Q[0][0] - q[0], f = Q[0][1] - q[1];
      const c = d === 180 ? [e / 2, f / 2] : d === 90 ? [(e - f) / 2, (e + f) / 2] : [(e + f) / 2, (f - e) / 2];
      const R = d === 270 ? { t: 'R', c: c.map(clean), d: 90, dir: 'ikut' } : { t: 'R', c: c.map(clean), d, dir: 'lawan' };
      if (same(apply(R, P), Q)) return R;
    }
    return null;
  }
  return { pt, apply, chain, partial, inverse, eq, same, cover, dist, distLine, foot, centroid, area, inside, overlap, hits, identify, lineOf, signed, clean };
})();

/* Teks matematik KSSM */
TR.txt = (() => {
  const G = TR.geo;
  const n = v => { const r = Math.round(v * 100) / 100; return (r < 0 ? '−' + -r : '' + (r || 0)); };
  const par = v => v < 0 ? '(' + n(v) + ')' : n(v);
  const co = p => '(' + n(p[0]) + ', ' + n(p[1]) + ')';
  const vec = (a, b) => `<span class="vec" role="img" aria-label="vektor ${n(a)}, ${n(b)}"><i>${n(a)}</i><i>${n(b)}</i></span>`;
  const line = T => ({ 'x': 'paksi-x', 'y': 'paksi-y', 'x=k': 'garis x = ' + n(T.k), 'y=k': 'garis y = ' + n(T.k), 'y=x': 'garis y = x', 'y=-x': 'garis y = −x' })[T.l];
  const dir = d => d === 'ikut' ? 'ikut arah jam' : 'lawan arah jam';
  const name = T => T.t === 'T' ? 'Translasi ' + vec(T.v[0], T.v[1])
    : T.t === 'M' ? 'Pantulan pada ' + line(T)
    : T.d % 360 === 180 ? `Putaran 180° pada pusat ${co(T.c)}` : `Putaran ${n(T.d)}° ${dir(T.dir)} pada pusat ${co(T.c)}`;
  const rule = T => {
    if (T.t === 'T') return `Setiap titik bergerak ${n(Math.abs(T.v[0]))} unit ke ${T.v[0] < 0 ? 'kiri' : 'kanan'} dan ${n(Math.abs(T.v[1]))} unit ke ${T.v[1] < 0 ? 'bawah' : 'atas'}. Orientasi, bentuk dan saiz tidak berubah.`;
    if (T.t === 'M') return `Setiap titik dan imejnya sama jarak dari ${line(T)}. Bentuk dan saiz kekal, tetapi orientasi menjadi songsang sisi.`;
    return `Setiap titik kekal sama jarak dari pusat ${co(T.c)} dan berputar melalui sudut yang sama. Bentuk dan saiz tidak berubah.`;
  };
  // jalan kira satu titik
  function calc(T, p) {
    const [x, y] = p, [X, Y] = G.pt(T, p);
    if (T.t === 'T') return `(${n(x)} + ${par(T.v[0])}, ${n(y)} + ${par(T.v[1])})`;
    if (T.t === 'M') return ({
      'x': `(x, −y)`, 'y': `(−x, y)`, 'y=x': `(y, x)`, 'y=-x': `(−y, −x)`,
      'x=k': `(2 × ${par(T.k)} − ${par(x)}, ${n(y)})`, 'y=k': `(${n(x)}, 2 × ${par(T.k)} − ${par(y)})`
    })[T.l];
    const [h, k] = T.c, dx = G.clean(x - h), dy = G.clean(y - k), s = ((G.signed(T) % 360) + 360) % 360;
    const from = `dari pusat: (${n(dx)}, ${n(dy)}) menjadi (${n(X - h)}, ${n(Y - k)})`;
    return s % 90 ? '' : from;
  }
  const L = 'ABCDEFGH';
  function explain(T, pts, labels) {
    labels = labels || L; const q = G.apply(T, pts);
    return `<div class="exp"><h4>${name(T)}</h4><p>${rule(T)}</p><table>${pts.map((p, i) => {
      const c = calc(T, p);
      return `<tr><th>${labels[i]}${co(p)}</th><td class="k">${c}</td><td class="im">${labels[i]}′${co(q[i])}</td></tr>`;
    }).join('')}</table></div>`;
  }
  return { n, co, vec, line, dir, name, rule, calc, explain };
})();
