import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../src/logic.js';

const SEEDS = 500;
const LV = [1, 2, 3];
const each = (type, fn) => LV.forEach((lv) => {
  for (let s = 0; s < SEEDS; s++) {
    const p = L.generate(type, lv, L.makeRng(s * 7919 + lv));
    try { fn(p, lv); } catch (e) { e.message = `${type} T${lv} seed ${s}: ${e.message}`; throw e; }
  }
});
const key = (o) => JSON.stringify(o);
const eq = (s) => { // nilai ungkapan BM: "45° + 3 × 90°"
  const js = s.replace(/°/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/²/g, '**2')
    .replace(/(\d)n/g, '$1*n').replace(/([n\d])\(/g, '$1*(');
  return (n) => Function('n', `return ${js}`)(n);
};
const m360 = (x) => ((x % 360) + 360) % 360;

test('rng deterministik; generator tidak guna Math.random', () => {
  const old = Math.random;
  Math.random = () => { throw new Error('Math.random dipanggil'); };
  try {
    for (const t of L.TYPES) for (const lv of LV) {
      const g = () => key(L.generate(t, lv, L.makeRng(42)));
      assert.equal(g(), g());
    }
  } finally { Math.random = old; }
  const r = L.makeRng(1);
  for (let i = 0; i < 1000; i++) { const x = r(); assert.ok(x >= 0 && x < 1); }
  assert.throws(() => L.generate('x', 1, r));
  assert.throws(() => L.generate('arca', 4, r));
});

test('teks: lengkap, bersih, tanpa sempang panjang atau emoji', () => {
  for (const t of L.TYPES) each(t, (p) => {
    assert.equal(p.hints.length, 2);
    const all = [...p.hints, p.explain.tajuk, p.explain.teks, p.explain.rumus];
    for (const s of all) {
      assert.ok(typeof s === 'string' && s.length > 2, s);
      assert.doesNotMatch(s, /undefined|NaN|null|\[object|[\u2013\u2014]|\p{Extended_Pictographic}|  /u);
    }
  });
});

test('kristal: penyelesai bebas mendapat jawapan unik', () => {
  each('kristal', (p, lv) => {
    const n = p.seq.length;
    assert.ok(n >= 8 && n <= 12);
    assert.ok(lv === 1 ? [1, 2].includes(p.blanks.length) : p.blanks.length === lv);
    assert.equal(new Set(p.blanks).size, p.blanks.length);
    for (const k of ['shape', 'color', 'size']) {
      const v = p.seq.map((c) => c[k]);
      const isPer = (q) => v.every((x, i) => i < q || x === v[i - q]);
      let min = 1; while (!isPer(min)) min++;
      assert.equal(p.periods[k], min);
      assert.ok(n >= 2 * min);
      const lihat = v.map((_, i) => i).filter((i) => !p.blanks.includes(i));
      let fits = 0;
      for (let q = 1; q <= Math.floor(n / 2); q++) {
        if (lihat.some((i) => lihat.some((j) => i % q === j % q && v[i] !== v[j]))) continue;
        fits++;
        for (const b of p.blanks) {
          const cand = new Set(lihat.filter((i) => i % q === b % q).map((i) => v[i]));
          assert.deepEqual([...cand], [v[b]], `${k} tempoh ${q} kosong ${b}`);
        }
      }
      assert.ok(fits > 0);
    }
    const ps = [p.periods.shape, p.periods.color, p.periods.size];
    let c = 1; while (ps.some((q) => c % q)) c++;
    assert.equal(p.period, c);
    if (lv < 3) assert.ok(p.seq.every((x) => x.size === 1));
    if (lv === 2) assert.notEqual(p.periods.shape, p.periods.color);
    if (lv === 3) assert.ok(ps.every((q) => q > 1) && new Set(ps).size > 1);
    if (lv === 1) {
      const pos = p.blanks.at(-1) + 1;
      const [a, b] = p.explain.rumus.split(' = ');
      assert.equal(+a, pos); assert.equal(eq(b)(), pos);
    } else assert.match(p.explain.rumus, new RegExp(`= ${c}$`));
  });
});

test('kristal: dulang cukup, tanpa pendua berlebihan; semakan', () => {
  each('kristal', (p) => {
    const count = (list) => list.reduce((m, c) => m.set(key([c.shape, c.color, c.size]), (m.get(key([c.shape, c.color, c.size])) || 0) + 1), new Map());
    const need = count(p.blanks.map((b) => p.seq[b])), have = count(p.tray);
    assert.ok(p.tray.length >= 4 && p.tray.length <= 6);
    for (const [k, c] of have) assert.equal(c, need.get(k) ?? 1);
    for (const k of need.keys()) assert.ok(have.has(k));
    assert.ok(have.size > need.size, 'ada pengganggu');
    for (const b of p.blanks) for (const t of p.tray) {
      const s = p.seq[b];
      assert.equal(L.checkKristal(p, b, t), t.shape === s.shape && t.color === s.color && t.size === s.size);
    }
    assert.equal(L.checkKristal(p, p.blanks[0], null), false);
  });
});

test('bunga: bilangan, sarang, beza, grid, formula', () => {
  each('bunga', (p, lv) => {
    const st = [...p.stages, p.target.cells];
    const set = st.map((s) => new Set(s.map(String)));
    st.forEach((s, i) => {
      assert.equal(set[i].size, s.length, 'sel berulang');
      assert.equal(s.length, p.counts[i]);
      assert.equal(p.nth(i + 1), s.length);
      if (i) for (const c of set[i - 1]) assert.ok(set[i].has(c), 'tidak bersarang');
      for (const [x, y] of s) assert.ok(Number.isInteger(x) && Number.isInteger(y) && x >= 0 && y >= 0 && x < p.grid.w && y < p.grid.h);
    });
    assert.ok(p.grid.w <= 7 && p.grid.h <= 7);
    assert.ok(p.grid.w * p.grid.h > p.target.cells.length);
    assert.deepEqual(p.given, p.stages[2]);
    const d = [1, 2, 3].map((i) => p.counts[i] - p.counts[i - 1]);
    if (lv === 3) {
      assert.ok(d[0] < d[1] && d[1] < d[2]);
      assert.equal(d[2] - d[1], d[1] - d[0]);
      assert.ok(p.predict.n >= 6 && p.predict.n <= 12);
      // jangkaan bebas: teruskan beza kedua yang tetap
      let v = p.counts[3], step = d[2];
      for (let n = 5; n <= p.predict.n; n++) v += (step += d[1] - d[0]);
      assert.equal(p.predict.answer, v);
      assert.ok(L.checkPredict(p, v) && !L.checkPredict(p, v + 1) && !L.checkPredict(p, ''));
      const [kiri, kanan] = p.explain.teks.match(/Pada peringkat \d+, bilangan petak ialah ([^=]+) = (\d+)\.$/).slice(1);
      assert.equal(eq(kiri)(), v); assert.equal(+kanan, v);
      assert.ok(!p.hints.join().includes(` ${v} `));
    } else {
      assert.ok(d.every((x) => x === d[0]) && (lv === 1 ? d[0] <= 2 : d[0] >= 3));
      assert.equal(p.predict, null);
      assert.equal(L.checkPredict(p, 0), false);
    }
    for (const side of p.explain.rumus.split(' = ')) if (!side.includes('...')) for (let n = 1; n <= 12; n++) assert.equal(eq(side)(n), p.nth(n), side);
  });
});

test('bunga: checkBunga', () => {
  each('bunga', (p) => {
    const t = p.target.cells;
    assert.deepEqual(L.checkBunga(p, [...t].reverse()), { ok: true, missing: [], extra: [] });
    const g = L.checkBunga(p, p.given);
    assert.ok(!g.ok && g.extra.length === 0 && g.missing.length === p.counts[3] - p.counts[2]);
    const x = L.checkBunga(p, [...t, [9, 9], [9, 9]]);
    assert.deepEqual(x, { ok: false, missing: [], extra: [[9, 9]] });
  });
});

test('arca: penyelesai bebas mendapat jawapan unik', () => {
  const kinds = new Set();
  each('arca', (p, lv) => {
    const n = p.items.length;
    assert.ok(n >= 5 && n <= 7);
    assert.equal(p.blanks.length, lv === 1 ? 1 : 2);
    assert.equal(new Set(p.blanks).size, p.blanks.length);
    const nilai = p.explain.rumus.split('; ');
    ['outer', 'inner'].forEach((ring, ri) => {
      const v = p.items.map((i) => i[ring]);
      if (v[0] === null) { assert.ok(v.every((x) => x === null) && p.start.inner === null && p.rule.inner === null); return; }
      assert.ok(v.every((x) => Number.isInteger(x) && x >= 0 && x < 360 && x % p.snap === 0));
      // jalan langkah demi langkah dari setiap sudut mula, setiap langkah dan setiap pertambahan
      const jawapan = new Set(), keluarga = new Set();
      for (let a = 0; a < 360; a += p.snap) for (let s = 0; s < 360; s += p.snap) for (let d = 0; d < 360; d += p.snap) {
        const seq = [a];
        for (let i = 1, st = s; i < n; i++, st += d) seq.push(m360(seq[i - 1] + st));
        if (seq.every((x, i) => p.blanks.includes(i) || x === v[i])) {
          jawapan.add(key(p.blanks.map((b) => seq[b])));
          keluarga.add(d === 0 ? 'tetap' : 'membesar');
        }
      }
      assert.deepEqual([...jawapan], [key(p.blanks.map((b) => v[b]))]);
      assert.equal(keluarga.size, 1, 'dua keluarga serasi');
      const kel = [...keluarga][0];
      if (lv < 3) assert.equal(kel, 'tetap');
      if (lv === 3) kinds.add(p.items[0].inner === null ? `satu-${kel}` : `dua-${kel}`);
      assert.notEqual(m360(v[1] - v[0]), 180);
      if (lv === 1) assert.ok([45, 90].includes(m360(v[1] - v[0])));
      for (const b of p.blanks) assert.notEqual(p.start[ring], v[b]);
      assert.equal(p.start[ring] % p.snap, 0);
      // rumus dalam penerangan betul
      const b = p.blanks.at(-1);
      const langkah = nilai[ri].replace(/^\w+: /, '').split(', ');
      for (const e of langkah) { const [k, r] = e.split(' = '); assert.equal(eq(k)(), eq(r)(), e); }
      assert.equal(eq(langkah.at(-1).split(' = ')[1])(), v[b]);
    });
    for (const b of p.blanks) {
      const { outer, inner } = p.items[b];
      assert.ok(L.checkArca(p, b, { outer: outer + 360, inner: inner === null ? null : inner - 720 }));
      assert.ok(!L.checkArca(p, b, p.start));
      assert.ok(!L.checkArca(p, b, { outer: outer + p.snap, inner }));
      if (inner !== null) assert.ok(!L.checkArca(p, b, { outer, inner: inner + p.snap }));
      assert.ok(!L.checkArca(p, b));
    }
  });
  assert.deepEqual([...kinds].sort(), ['dua-tetap', 'satu-membesar']);
});

test('kepelbagaian; kosong tidak sentiasa di hujung', () => {
  for (const t of L.TYPES) for (const lv of LV) {
    const seen = new Set(); let dalam = 0;
    for (let s = 0; s < SEEDS; s++) {
      const p = L.generate(t, lv, L.makeRng(s));
      seen.add(key(t === 'kristal' ? [p.seq, p.blanks] : t === 'bunga' ? [p.stages, p.grid] : [p.items, p.blanks]));
      if (p.blanks && p.blanks[0] < (p.seq ?? p.items).length - p.blanks.length) dalam++;
    }
    assert.ok(seen.size > 150, `${t} T${lv}: ${seen.size}`);
    if (t !== 'bunga') assert.ok(dalam > SEEDS / 2, `${t} T${lv} dalam ${dalam}`);
  }
});

test('xp, bintang dan pangkat monoton', () => {
  for (let m = 0; m < 12; m++) for (let h = 0; h < 4; h++) {
    for (const lv of LV) {
      const x = L.xpFor(lv, m, h);
      assert.ok(Number.isInteger(x) && x > 0);
      assert.ok(L.xpFor(lv, m + 1, h) <= x && L.xpFor(lv, m, h + 1) <= x);
      if (lv < 3) assert.ok(L.xpFor(lv + 1, m, h) > x);
    }
    const s = L.starsFor(m, h);
    assert.ok(s >= 1 && s <= 3 && L.starsFor(m + 1, h) <= s && L.starsFor(m, h + 1) <= s);
    assert.equal(s === 3, m === 0 && h === 0);
  }
  let prev = L.rankFor(0); assert.equal(prev.lv, 1);
  for (let xp = 1; xp < 3000; xp++) {
    const r = L.rankFor(xp);
    assert.ok(r.lv >= prev.lv && r.min <= xp && (r.next === null || xp < r.next));
    if (r.lv > prev.lv) assert.equal(r.min, prev.next);
    prev = r;
  }
  assert.ok(prev.lv >= 6 && prev.next === null);
});

test('migrate tahan data rosak', () => {
  const bad = [undefined, null, 5, 'x', [], {}, { xp: -4, best: null }, { xp: 'abc', best: { kristal: 'zzz', bunga: [9, -1, NaN], arca: [1] } },
    { xp: Infinity, plays: 2.7, lencana: ['bunga', 'bunga', 'palsu', 3, null], sound: 'ya' }, { best: [], lencana: {} }];
  const keys = Object.keys(L.newSave()).sort();
  for (const b of bad) {
    const s = L.migrate(b);
    assert.deepEqual(Object.keys(s).sort(), keys);
    assert.ok(Number.isInteger(s.xp) && s.xp >= 0 && Number.isInteger(s.plays) && typeof s.sound === 'boolean' && s.v === 1);
    for (const t of L.TYPES) assert.ok(s.best[t].length === 3 && s.best[t].every((x) => [0, 1, 2, 3].includes(x)));
    assert.ok(s.lencana.every((id) => L.LENCANA.some((l) => l.id === id)) && new Set(s.lencana).size === s.lencana.length);
    assert.deepEqual(L.migrate(JSON.parse(JSON.stringify(s))), s);
  }
  assert.equal(L.migrate({ sound: false }).sound, false);
  assert.deepEqual(L.migrate(bad[7]).best.bunga, [3, 0, 0]);
});

test('record tidak mutasi, simpan terbaik, beri lencana', () => {
  const freeze = (o) => { Object.values(o).forEach((v) => v && typeof v === 'object' && freeze(v)); return Object.freeze(o); };
  let s = freeze(L.newSave());
  const a = freeze(L.record(s, 'arca', 3, { stars: 3, xp: 50 }));
  assert.deepEqual(s, L.newSave());
  assert.deepEqual([a.xp, a.plays, a.best.arca[2], a.lencana.includes('cemerlang3')], [50, 1, 3, true]);
  const b = L.record(a, 'arca', 3, { stars: 1, xp: 10 });
  assert.deepEqual([b.xp, b.plays, b.best.arca[2]], [60, 2, 3]);
  for (const t of L.TYPES) for (const lv of LV) s = freeze(L.record(s, t, lv, { stars: 2, xp: 20 }));
  assert.deepEqual([...s.lencana].sort(), ['arca', 'bunga', 'kristal', 'taman']);
  for (const t of L.TYPES) for (const lv of LV) s = freeze(L.record(s, t, lv, { stars: 3, xp: 20 }));
  assert.equal(s.lencana.length, L.LENCANA.length);
  assert.equal(new Set(s.lencana).size, s.lencana.length);
});

test('arca: pola gandaan (s, 2s, 4s) tidak memberi jawapan lain', () => {
  const m = (x) => ((x % 360) + 360) % 360;
  for (let seed = 1; seed <= 1500; seed++) {
    const p = L.generate('arca', 3, L.makeRng(seed));
    for (const k of ['outer', 'inner']) {
      const v = p.items.map((x) => x[k]); if (v[0] == null) continue;
      for (let s = -345; s < 360; s += 15) {
        const g = v.map((_, i) => m(v[0] + s * (2 ** i - 1)));
        if (s && v.every((x, i) => p.blanks.includes(i) || g[i] === x)) for (const b of p.blanks) assert.equal(g[b], v[b], `benih ${seed}`);
      }
    }
  }
});
test('kristal: setiap ciri ada sekurang-kurangnya dua bukti ulangan', () => {
  for (const lv of [1, 2, 3]) for (let seed = 1; seed <= 500; seed++) {
    const p = L.generate('kristal', lv, L.makeRng(seed));
    for (const q of Object.values(p.periods)) assert.ok(p.seq.filter((_, i) => i >= q && !p.blanks.includes(i)).length >= 2);
  }
});
