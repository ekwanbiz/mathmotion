const t = require('node:test'), A = require('node:assert/strict'); require('../src/geo.js'); const G = TR.geo;
const pts = [[1, 2], [4, 2], [1, 6]];
t('translasi', () => A.deepEqual(G.apply({ t: 'T', v: [-3, 5] }, pts), [[-2, 7], [1, 7], [-2, 11]]));
t('pantulan ikut rumus buku teks', () => {
  for (let x = -9; x <= 9; x++) for (let y = -9; y <= 9; y++) {
    const e = (T, q) => A.ok(G.eq(G.pt({ t: 'M', ...T }, [x, y]), q), JSON.stringify([T, x, y]));
    e({ l: 'x' }, [x, -y]); e({ l: 'y' }, [-x, y]); e({ l: 'y=x' }, [y, x]); e({ l: 'y=-x' }, [-y, -x]);
    for (let k = -5; k <= 5; k++) { e({ l: 'x=k', k }, [2 * k - x, y]); e({ l: 'y=k', k }, [x, 2 * k - y]); }
  }
});
t('putaran ikut rumus buku teks', () => {
  for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) for (let h = -3; h <= 3; h++) for (let k = -3; k <= 3; k++) {
    const e = (d, dir, q) => A.ok(G.eq(G.pt({ t: 'R', c: [h, k], d, dir }, [x, y]), q));
    e(90, 'lawan', [h - (y - k), k + (x - h)]); e(270, 'ikut', [h - (y - k), k + (x - h)]);
    e(90, 'ikut', [h + (y - k), k - (x - h)]); e(270, 'lawan', [h + (y - k), k - (x - h)]); e(180, 'ikut', [2 * h - x, 2 * k - y]); e(180, 'lawan', [2 * h - x, 2 * k - y]);
  }
});
const all = []; for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { all.push({ t: 'T', v: [a, b] }); for (const d of [90, 180, 270]) for (const dir of ['ikut', 'lawan']) all.push({ t: 'R', c: [a, b], d, dir }); }
for (const l of ['x', 'y', 'y=x', 'y=-x']) all.push({ t: 'M', l }); for (let k = -4; k <= 4; k++) all.push({ t: 'M', l: 'x=k', k }, { t: 'M', l: 'y=k', k });
t('isometri: jarak kekal, songsangan betul, orientasi', () => { for (const T of [...all, { t: 'R', c: [1, 2], d: 37, dir: 'ikut' }]) { const q = G.apply(T, pts); for (const [i, j] of [[0, 1], [1, 2], [2, 0]]) A.ok(Math.abs(G.dist(pts[i], pts[j]) - G.dist(q[i], q[j])) < 1e-9); A.ok(G.same(G.apply(G.inverse(T), q), pts)); A.equal(Math.sign(G.area(q)), T.t === 'M' ? -1 : 1); if (T.t === 'M') pts.forEach(p => A.ok(Math.abs(G.distLine(T, p) - G.distLine(T, G.pt(T, p))) < 1e-9)); if (T.t === 'R') pts.forEach((p, i) => A.ok(Math.abs(G.dist(T.c, p) - G.dist(T.c, q[i])) < 1e-9)); } });
t('identify menjumpai semula transformasi setara', () => { for (const T of all) { const q = G.apply(T, pts), I = G.identify(pts, q); A.ok(I, JSON.stringify(T)); A.ok(G.same(G.apply(I, pts), q)); A.equal(I.t, T.t); } });
t('animasi berakhir tepat pada imej', () => { for (const T of all) { A.ok(G.same(G.partial(T, pts, 1), G.apply(T, pts))); A.ok(G.same(G.partial(T, pts, 0), pts)); } });
t('putaran separa: 90 ikut jam bermula ke arah jam', () => { const p = G.partial({ t: 'R', c: [0, 0], d: 90, dir: 'ikut' }, [[1, 0]], .5)[0]; A.ok(p[1] < 0 && p[0] > 0); });
t('pertindihan', () => { const s = (x, y) => [[x, y], [x + 2, y], [x + 2, y + 2], [x, y + 2]]; A.ok(G.overlap(s(0, 0), s(1, 1))); A.ok(G.overlap(s(0, 0), s(0, 0))); A.ok(!G.overlap(s(0, 0), s(2, 0))); A.ok(!G.overlap(s(0, 0), s(5, 0))); A.ok(G.overlap(s(0, 0), [[-1, .5], [3, .5], [3, 1], [-1, 1]])); A.ok(G.hits({ t: 'T', v: [6, 0] }, s(0, 0), [s(3, 0)])); A.ok(!G.hits({ t: 'T', v: [6, 0] }, s(0, 0), [s(3, 2)])); });
t('teks', () => { A.equal(TR.txt.name({ t: 'M', l: 'x=k', k: -2 }), 'Pantulan pada garis x = −2'); A.match(TR.txt.name({ t: 'R', c: [1, -1], d: 90, dir: 'ikut' }), /90° ikut arah jam pada pusat \(1, −1\)/); A.equal(TR.txt.calc({ t: 'M', l: 'x=k', k: -2 }, [-3, 1]), '(2 × (−2) − (−3), 1)'); });
