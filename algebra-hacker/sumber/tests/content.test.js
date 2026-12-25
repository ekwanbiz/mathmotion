'use strict';
/* Semakan bebas untuk AH.content: struktur, matematik, bahasa. Jalankan: node --test tests/content.test.js */
const test = require('node:test');
const assert = require('node:assert/strict');
require('../src/core.js');
require('../src/content.js');
const AH = globalThis.AH, C = AH.content, F = AH.frac;

const TYPES = ['password', 'matcher', 'balance', 'sequence', 'scanner', 'grid', 'builder', 'link'];
const missions = C.zones.flatMap(z => z.missions);
const all = missions.flatMap(m => m.challenges);
const of = t => all.filter(c => c.type === t);
const each = (list, fn) => list.forEach(c => { try { fn(c); } catch (e) { e.message = c.id + ': ' + e.message; throw e; } });
const squash = s => String(s).replace(/[\s`]/g, '');
const ticks = s => String(s).split('`').filter((_, i) => i % 2);
const letters = s => [...new Set(String(s).match(/[a-z]/g) || [])];
const near = (a, b) => Math.abs(a - b) < 1e-9;
const ev = (s, v) => AH.evalExpr(s, v || {});
const anyVars = Object.fromEntries('abcdefghijklmnopqrstuvwxyz'.split('').map((l, i) => [l, 1.37 + i * 0.41]));
const parses = s => s.split('=').forEach(p => { assert.ok(Number.isFinite(ev(p, anyVars)), s); });
const equiv = (a, b) => a.includes('=') ? AH.equivEq(a, b) : AH.equivExpr(a, b);
/* lhs - rhs = p*v + q (linear) */
function linear(eq) {
  const vs = letters(eq); assert.equal(vs.length, 1, 'satu pemboleh ubah: ' + eq);
  const v = vs[0], [L, R] = eq.split('='), f = x => ev(L, { [v]: x }) - ev(R, { [v]: x });
  const q = f(0), p = f(1) - q;
  for (const x of [2, -3, 7.5]) assert.ok(Math.abs(f(x) - (p * x + q)) < 1e-6, 'tidak linear: ' + eq);
  assert.ok(Math.abs(p) > 1e-9, 'tiada penyelesaian unik: ' + eq);
  return -q / p;
}
/* semua rentetan dalam satu objek */
function strings(o, out = []) {
  if (typeof o === 'string') out.push(o); else if (o && typeof o === 'object') Object.values(o).forEach(x => strings(x, out));
  return out;
}
/* sebutan tunggal: pekali dan bahagian huruf kanonik */
function mono(t) {
  const m = /^(-?)(\d*)((?:[a-z](?:\^\d+)?)*)$/.exec(t); assert.ok(m && (m[2] || m[3]), 'bukan sebutan: ' + t);
  const pw = {}; for (const x of m[3].matchAll(/([a-z])(?:\^(\d+))?/g)) pw[x[1]] = (pw[x[1]] || 0) + +(x[2] || 1);
  return { c: (m[1] ? -1 : 1) * (m[2] ? +m[2] : 1), pw, v: Object.keys(pw).sort().map(k => k + pw[k]).join('') };
}
const subMultiset = (need, tray) => { const t = tray.slice(); return need.every(n => { const i = t.indexOf(n); if (i < 0) return false; t.splice(i, 1); return true; }); };

test('struktur: 5 zon, 30 misi, 125 cabaran, medan dan id', () => {
  assert.equal(C.zones.length, 5); assert.equal(all.length, 125);
  assert.deepEqual(C.zones.map(z => z.name), ['BASIC ACCESS', 'CODE BREAKER', 'SYSTEM OVERRIDE', 'ENCRYPTED NETWORK', 'CORE SYSTEM']);
  const ids = [...missions, ...all].map(x => x.id); assert.equal(new Set(ids).size, ids.length);
  C.zones.forEach((z, i) => {
    assert.equal(z.id, i + 1); assert.equal(z.code, 'ZONE 0' + (i + 1)); assert.ok(z.sub && z.story);
    assert.equal(z.boss.taunts.length, 4); assert.equal(z.boss.hitLines.length, 3); assert.ok(z.boss.name && z.boss.defeat);
    assert.equal(z.missions.length, 6);
    z.missions.forEach((m, j) => {
      const boss = j === 5;
      assert.equal(m.id, 'z' + z.id + (boss ? 'b' : 'm' + (j + 1))); assert.equal(m.zone, z.id); assert.equal(m.n, j + 1);
      assert.equal(m.boss, boss); assert.equal(m.challenges.length, boss ? 5 : 4, m.id);
      assert.ok(['ROOKIE', 'ADVANCED', 'ELITE'].includes(m.diff)); assert.ok(m.title && m.brief && m.learn.title);
      assert.ok(m.learn.points.length >= 2 && m.learn.points.length <= 3, m.id);
      m.challenges.forEach((c, k) => { assert.equal(c.id, m.id + 'c' + (k + 1)); if (boss) assert.ok(c.layer, c.id); });
    });
  });
  assert.equal(new Set(C.zones.map(z => z.boss.name)).size, 5); assert.equal(C.zones[4].boss.name, 'SENTINEL CORE');
  each(all, c => {
    assert.ok(TYPES.includes(c.type)); assert.ok(C.skills[c.skill], 'skill ' + c.skill); assert.ok(c.ask && c.answerText);
    assert.equal(c.hints.length, 3); assert.ok(c.hints.every(h => h.length > 8)); assert.equal(new Set(c.hints).size, 3);
    assert.ok(c.explain.length >= 2 && c.explain.length <= 4, 'explain ' + c.explain.length); assert.ok(c.explain.every(e => e.m && e.t));
  });
  assert.ok(Object.keys(C.skills).every(k => all.some(c => c.skill === k)), 'kemahiran tidak digunakan');
});

test('kepelbagaian jenis dan kesukaran', () => {
  missions.forEach(m => assert.ok(new Set(m.challenges.map(c => c.type)).size >= (m.boss ? 5 : 3), m.id));
  C.zones.forEach(z => assert.ok(new Set(z.missions.flatMap(m => m.challenges.map(c => c.type))).size >= 5, 'zon ' + z.id));
  TYPES.forEach(t => assert.ok(of(t).length >= 10, t + ' ' + of(t).length));
  const rank = { ROOKIE: 0, ADVANCED: 1, ELITE: 2 };
  missions.reduce((p, m) => { assert.ok(rank[m.diff] >= p, m.id); return rank[m.diff]; }, 0);
  const sig = all.map(c => JSON.stringify([c.type, c.eq, c.terms, c.start, c.expr, c.cells, c.answer, c.pairs, c.left, c.right]));
  assert.equal(new Set(sig).size, sig.length, 'item berulang');
});

test('bahasa: tiada em dash, emoji, frasa iklan; backtick berpasangan dan sah', () => {
  strings(C).forEach(s => {
    assert.ok(!/[\u2010-\u2015\u2212]/.test(s), 'dash: ' + s); assert.ok(!/\p{Extended_Pictographic}/u.test(s), 'emoji: ' + s);
    assert.ok(!/bukan sekadar/i.test(s), s); assert.equal(s.split('`').length % 2, 1, 'backtick: ' + s);
    assert.ok(!/undefined|NaN/.test(s + AH.rich(s)), s);
    ticks(s).forEach(m => {
      try { parses(m); } catch (e) { assert.fail('backtick tidak sah `' + m + '` dalam: ' + s); }
      if (m.includes('=') && !/[a-z]/.test(m)) { const p = m.split('=').map(x => ev(x)); assert.ok(p.every(x => near(x, p[0])), 'palsu: ' + m); }
      assert.ok(AH.mathHTML(m).startsWith('<span class="m">'));
    });
  });
});

test('hint tidak mendedahkan jawapan', () => each(all, c => {
  const ans = squash(c.answerText);
  c.hints.forEach(h => {
    assert.ok(!squash(h).includes(ans), h);
    ticks(h).forEach(m => {
      const s = squash(m);
      if (c.type === 'password' || c.type === 'balance') assert.ok(!/^-?\d+$/.test(s) || +s !== c.answer, h);
      if (c.answer != null && c.type !== 'builder') { const v = letters(c.eq || '')[0] || c.v; assert.notEqual(s, v + '=' + c.answer, h); }
      if (c.type === 'builder') assert.notEqual(s, squash(c.answer), h);
      if (c.type === 'sequence' && !c.start.includes('=')) assert.notEqual(s, squash(c.steps.at(-1).m), h);
      if (c.type === 'matcher') assert.notEqual(s, squash(AH.termsStr(AH.combine(c.terms))), h);
      if (c.type === 'grid') { assert.notEqual(s, squash(c.result), h); }
    });
  });
}));

test('LEARN tidak menunjukkan soalan atau jawapan misi yang sama', () => missions.filter(m => !m.boss).forEach(m => {
  const shown = m.learn.points.flatMap(ticks).map(squash);
  m.challenges.forEach(c => {
    const own = [c.eq, c.start, c.expr, c.result, c.answer, c.terms && AH.termsStr(c.terms), ...(c.pairs || []).map(p => p.l)].filter(x => typeof x === 'string').map(squash);
    shown.forEach(s => own.forEach(o => assert.ok(s !== o && s.split('=')[0] !== o, m.id + ' LEARN mendedahkan ' + o)));
  });
}));

test('password', () => each(of('password'), c => {
  assert.ok(Number.isInteger(c.answer)); assert.ok(squash(c.answerText).endsWith(String(c.answer)));
  if (c.given) {
    assert.ok(!c.eq.includes('=')); assert.deepEqual(letters(c.eq).sort(), Object.keys(c.given).sort()); assert.ok(near(ev(c.eq, c.given), c.answer));
    c.explain.forEach(e => assert.ok(near(ev(e.m, c.given), c.answer), e.m));
  } else { assert.ok(near(linear(c.eq), c.answer)); c.explain.forEach(e => assert.ok(near(linear(e.m), c.answer), e.m)); }
}));

test('matcher', () => each(of('matcher'), c => {
  assert.ok(c.terms.length >= 3 && c.terms.length <= 6); assert.ok(c.terms.every(t => t.c && Number.isInteger(t.c)));
  const r = AH.combine(c.terms), str = AH.termsStr(r);
  assert.ok(r.length < c.terms.length, 'tiada gabungan'); assert.equal(squash(c.answerText), squash(str));
  assert.equal(squash(c.explain.at(-1).m), squash(str));
  c.explain.forEach(e => assert.ok(AH.equivExpr(e.m, AH.termsStr(c.terms)), e.m));
}));

test('balance: BFS mencapai v = jawapan dalam 4 langkah dengan pemalar integer', () => each(of('balance'), c => {
  const sideStr = s => `(${F.str(F.of(s.x))})*${c.v} + (${s.k})`, eq = sideStr(c.left) + ' = ' + sideStr(c.right);
  assert.ok(near(linear(eq), c.answer)); assert.equal(squash(c.answerText), c.v + '=' + c.answer);
  assert.ok(c.ops.length >= 4 && c.ops.length <= 6);
  assert.equal(new Set(c.ops.map(o => JSON.stringify(o))).size, c.ops.length);
  assert.ok(c.ops.every(o => '+-*/'.includes(o.op) && o.n > 0 && (!o.v || '+-'.includes(o.op))));
  const st = s => [F.of(s.x), F.of(s.k)];
  const app = ([x, k], o) => { const n = F.of(o.n); if (o.op === '*' || o.op === '/') { const f = o.op === '*' ? F.mul : F.div; return [f(x, n), f(k, n)]; } const f = o.op === '+' ? F.add : F.sub; return o.v ? [f(x, n), k] : [x, f(k, n)]; };
  const done = ([a, b]) => { const is = (p, x, k) => p[0].n === x && p[0].d === 1 && p[1].n === k && p[1].d === 1; return is(a, 1, 0) && is(b, 0, c.answer); };
  let q = [[st(c.left), st(c.right)]], ok = false;
  for (let d = 0; d < 4 && !ok; d++) {
    q = q.flatMap(s => c.ops.map(o => s.map(p => app(p, o)))).filter(s => s.every(p => F.isInt(p[1])));
    ok = q.some(done);
  }
  assert.ok(ok, 'tidak dapat diselesaikan (v di kiri)');
  c.explain.forEach(e => assert.ok(near(linear(e.m), c.answer), e.m));
  const shown = c.ask.match(/`[^`]*=[^`]*`/); if (shown) assert.ok(AH.equivEq(squash(shown[0]), eq), 'ask lain daripada neraca');
}));

test('sequence: setiap langkah setara, urutan unik', () => each(of('sequence'), c => {
  assert.ok(c.steps.length >= 3 && c.steps.length <= 5); assert.ok(ticks(c.ask).some(m => squash(m) === squash(c.start)) || c.id === 'z1m5c2' /* nilai sudah diganti */, 'start tiada dalam ask');
  c.steps.forEach(s => { assert.ok(equiv(c.start, s.m), s.m); if (squash(s.m) !== squash(c.start)) assert.ok(!squash(s.t).includes(squash(s.m)), 'teks mendedahkan m'); });
  c.explain.forEach(e => assert.ok(equiv(c.start, e.m), e.m));
  assert.equal(new Set(c.steps.map(s => s.t)).size, c.steps.length); if (c.decoy) assert.ok(!c.steps.some(s => s.t === c.decoy.t));
  const last = c.steps.at(-1).m;
  if (c.start.includes('=')) {
    assert.ok(/^([a-z])=-?\d+$|^-?\d+=[a-z]$/.test(squash(last))); const a = +linear(c.start).toFixed(9);
    assert.ok(Number.isInteger(a)); assert.equal(squash(c.answerText), letters(c.start)[0] + '=' + a);
    /* operasi yang disebut dalam teks benar-benar menghasilkan m daripada m sebelumnya */
    let prev = c.start;
    c.steps.forEach((s, i) => {
      const m = /^(Tambah|Tolak|Darab|Bahagi) (?:`([^`]+)` |(\d+) )?(?:pada |daripada )?kedua-dua belah(?: dengan (\d+))?/.exec(s.t);
      if (m) {
        const n = m[2] || m[3] || m[4], v = letters(c.start)[0], o = { Tambah: '+', Tolak: '-', Darab: '*', Bahagi: '/' }[m[1]];
        [0, 1].forEach(k => [1.7, -4.2].forEach(x => assert.ok(Math.abs(ev(`(${prev.split('=')[k]})${o}(${n})`, { [v]: x }) - ev(s.m.split('=')[k], { [v]: x })) < 1e-9, s.t)));
        const nx = c.steps[i + 1]; /* dua operasi tambah/tolak berturut-turut boleh ditukar: ask mesti menetapkan urutan */
        if (nx && /^(Tambah|Tolak)/.test(s.t) && /^(Tambah|Tolak)/.test(nx.t)) assert.ok(/dahulu|sebelum/.test(c.ask), 'urutan tidak unik');
      } else [0, 1].forEach(k => { if (!/^Kembangkan|^Gabungkan|^Permudahkan|^Kira/.test(s.t)) assert.fail('teks langkah: ' + s.t); assert.ok(AH.equivExpr(prev.split('=')[k], s.m.split('=')[k]), s.t); });
      prev = s.m;
    });
  } else assert.equal(squash(c.answerText), squash(last));
}));

test('scanner: token, indeks dan makna', () => each(of('scanner'), c => {
  const T = c.tokens.map(t => t.t), n = T.length;
  assert.equal(squash(T.join('')), squash(c.expr)); parses(c.expr);
  assert.ok(c.rounds.length >= 2 && c.rounds.length <= 3);
  const eq = T.indexOf('='), cand = T.map((_, i) => i).filter(i => !c.tokens[i].op);
  const isVar = i => /^[a-z](\^\d+)?$/.test(T[i]), num = i => /^-?\d+$/.test(T[i]);
  const split = c.rounds.some(r => /coef$/.test(r.kind) && r.kind !== 'mincoef' || r.kind === 'var');
  const coef = i => split && num(i) && i + 1 < n && isVar(i + 1), konst = i => num(i) && !coef(i), M = i => mono(T[i]);
  const val = (k, i) => k.split(':')[1];
  const rule = {
    var: i => isVar(i), coef, const: konst, hasvar: i => /[a-z]/.test(T[i]), neg: i => T[i][0] === '-', negcoef: i => coef(i) && T[i][0] === '-',
    left: i => i < eq, leftconst: i => konst(i) && i < eq, rightconst: i => konst(i) && i > eq, 'coef=1': i => M(i).v && M(i).c === 1,
    mincoef: i => M(i).v && M(i).c === Math.min(...cand.filter(j => M(j).v).map(j => M(j).c)),
    possquare: i => M(i).c > 0 && Number.isInteger(Math.sqrt(M(i).c)) && Object.values(M(i).pw).every(p => p % 2 === 0),
    term: (i, a) => M(i).v === mono(a).v, fac: (i, a) => a in M(i).pw, not: (i, a) => !(a in M(i).pw), div: (i, a) => M(i).c % +a === 0, is: (i, a) => T[i] === a,
    divt: (i, a) => { const d = mono(a); return M(i).c % d.c === 0 && Object.keys(d.pw).every(k => (M(i).pw[k] || 0) >= d.pw[k]); }
  };
  c.rounds.forEach(r => {
    const f = rule[r.kind] || rule[r.kind.split(':')[0]]; assert.ok(f, 'jenis ' + r.kind);
    assert.ok(r.hit.length); assert.ok(r.hit.every(i => cand.includes(i)), 'indeks'); assert.deepEqual(r.hit, cand.filter(i => f(i, val(r.kind))), r.ask);
    assert.equal(/semua/.test(r.ask), r.hit.length > 1, 'kata semua: ' + r.ask);
    r.hit.forEach(i => assert.ok(r.kind === 'divt:6a' || squash(c.answerText).includes(T[i]), 'answerText tiada ' + T[i]));
    const w = { var: /pemboleh ubah/, coef: /pekali/, const: /pemalar/i }[r.kind]; if (w) assert.match(r.ask, w);
  });
  if (!c.expr.includes('=')) c.explain.forEach(e => assert.ok(AH.equivExpr(e.m, c.expr), e.m)); else c.explain.forEach(e => assert.ok(near(linear(e.m), linear(c.expr)), e.m));
}));

test('grid: darab, tray, FSTB terbesar, isian unik', () => each(of('grid'), c => {
  assert.ok(c.col.length === 2 && c.row.length >= 1 && c.row.length <= 2); assert.equal(c.cells.length, c.row.length);
  c.row.forEach((r, i) => c.col.forEach((k, j) => assert.ok(AH.equivExpr(`(${r})*(${k})`, c.cells[i][j]), c.cells[i][j])));
  const sum = c.cells.flat().map(x => `(${x})`).join('+'), prod = `(${c.row.map(x => `(${x})`).join('+')})*(${c.col.map(x => `(${x})`).join('+')})`;
  assert.ok(AH.equivExpr(sum, prod)); assert.ok(AH.equivExpr(c.result, sum)); assert.equal(squash(c.answerText), squash(c.result));
  assert.ok(c.tray.length >= 5 && c.tray.length <= 7);
  const need = c.mode === 'expand' ? c.cells.flat() : [...c.row, ...c.col];
  assert.ok(subMultiset(need, c.tray), 'tray'); assert.ok(c.tray.length > need.length, 'tiada pengeliru');
  c.explain.forEach(e => assert.ok(AH.equivExpr(e.m, c.result), e.m));
  const disp = ticks(c.ask).filter(m => m.length > 1); if (disp.length) assert.ok(disp.every(m => AH.equivExpr(m, c.result)), 'ask');
  if (c.mode === 'expand') { need.forEach(x => assert.equal([...new Set(c.tray)].filter(t => AH.equivExpr(t, x)).length, 1, 'cip setara')); return; }
  assert.equal(c.mode, 'factor'); assert.ok(c.result.includes('('));
  if (c.row.length === 1) {
    const g = mono(c.row[0]), ms = c.cells[0].map(mono);
    assert.equal(g.c, ms.reduce((a, m) => AH.gcd(a, m.c), 0));
    letters(c.cells[0].join('')).forEach(l => assert.equal(g.pw[l] || 0, Math.min(...ms.map(m => m.pw[l] || 0)), 'kuasa ' + l));
  }
  const sols = new Set(), R = c.row.length;
  (function fill(got, tray) {
    if (got.length === R + 2) { const row = got.slice(0, R), col = got.slice(R); if (row.every((r, i) => col.every((k, j) => AH.equivExpr(`(${r})*(${k})`, c.cells[i][j])))) sols.add(got.join('|')); return; }
    tray.forEach((t, i) => { if (tray.indexOf(t) === i) fill([...got, t], tray.filter((_, j) => j !== i)); });
  })([], c.tray);
  assert.deepEqual([...sols], [[...c.row, ...c.col].join('|')], 'isian lain juga sah');
}));

test('builder: boleh dibina daripada tray, penyelesaian betul', () => each(of('builder'), c => {
  const target = squash(c.answer);
  const can = (rest, tray) => !rest || tray.some((t, i) => tray.indexOf(t) === i && rest.startsWith(t) && can(rest.slice(t.length), tray.filter((_, j) => j !== i)));
  assert.ok(can(target, c.tray), 'tray'); parses(c.answer); assert.ok(squash(c.answerText).includes(target));
  const v = letters(c.answer); v.forEach(x => assert.ok(c.story.includes('`' + x + '`') || ticks(c.story).some(m => letters(m).includes(x)), 'cerita tidak menyebut ' + x));
  assert.equal(c.answer.includes('='), !!c.solve);
  if (c.solve) {
    assert.ok(Number.isInteger(c.solve.answer) && c.solve.answer > 0); assert.ok(near(linear(c.answer), c.solve.answer)); assert.ok(c.solve.ask);
    assert.ok(c.answerText.includes(String(c.solve.answer))); c.explain.forEach(e => assert.ok(near(linear(e.m), c.solve.answer), e.m));
  } else assert.ok(c.explain.some(e => AH.equivExpr(e.m, c.answer)));
}));

test('link: pasangan setara, unik, pengeliru tidak sepadan', () => each(of('link'), c => {
  assert.ok(c.pairs.length >= 3 && c.pairs.length <= 4); assert.ok(c.decoys.length >= 1 && c.decoys.length <= 2);
  const ports = [...c.pairs.map(p => p.r), ...c.decoys]; assert.equal(new Set(ports).size, ports.length);
  c.pairs.forEach((p, i) => { parses(p.l); assert.deepEqual(ports.map((r, j) => equiv(p.l, r) ? j : -1).filter(j => j >= 0), [i], p.l); assert.ok(squash(c.answerText).includes(squash(p.r)), 'answerText ' + p.r); });
  ports.forEach((a, i) => { parses(a); ports.forEach((b, j) => { if (i < j) assert.ok(!equiv(a, b), a + ' ~ ' + b); }); });
  c.explain.forEach(e => { const [l, r] = e.m.split('='); assert.ok(r && AH.equivExpr(l, r), 'bukan identiti: ' + e.m); });
}));
