/* Penyelesai UI sebenar: solve(page, ch, {rootSel}) dan wrong(page, ch, {rootSel}).
   Semua sasaran dipilih melalui atribut data-*, diklik dengan tetikus pada koordinat sebenar. */
'use strict';
function kit(page, o) {
  const root = (o && o.rootSel) || 'body', T = (o && o.timeout) || 15000, q = s => `${root} .mk ${s}`, B = `${root} .mk`;
  const K = {
    q, B,
    /* tunggu elemen wujud, aktif, stabil dan tidak dilindungi overlay, kemudian klik */
    async tap(sel) {
      const end = Date.now() + T; let last = 'tiada';
      while (Date.now() < end) {
        const p = await page.evaluate(async s => {
          const e = document.querySelector(s); if (!e) return { w: 'tiada elemen' }; if (e.disabled) return { w: 'disabled' };
          const board = e.closest('.mk'); if (board && board.hasAttribute('data-busy')) return { w: 'busy' };
          let r = e.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) { e.scrollIntoView({ block: 'center' }); r = e.getBoundingClientRect(); }
          await new Promise(k => setTimeout(k, 34)); const z = e.getBoundingClientRect(); if (Math.abs(z.left - r.left) + Math.abs(z.top - r.top) > 3) return { w: 'bergerak' };
          const x = z.left + z.width / 2, y = z.top + z.height / 2, h = document.elementFromPoint(x, y); if (!h || !(e.contains(h) || h.contains(e) && h.closest('.mk') === board && getComputedStyle(e).pointerEvents !== 'none' && h !== board)) { const fb = h && h.closest('.ap-fb'); if (fb) { const f = fb.getBoundingClientRect(); return { fb: 1, x: f.left + f.width / 2, y: f.top + f.height / 2 }; } if (h && h.closest('.ap-tools,.bs-hud')) e.scrollIntoView({ block: 'center' }); return { w: 'dilindungi ' + (h && (h.id || h.className)) }; }
          return { x, y };
        }, sel);
        if (p.fb) { await page.mouse.click(p.x, p.y); await page.waitForTimeout(120); continue; } /* tutup mesej salah seperti pemain */
        if (p.x != null) { await page.mouse.click(p.x, p.y); return; } last = p.w; await page.waitForTimeout(40);
      }
      throw new Error(`tap gagal: ${sel} (${last})`);
    },
    /* papan sedia menerima input, atau sudah selesai/hilang */
    async idle() { await page.waitForFunction(s => { const b = document.querySelector(s); return !b || b.hasAttribute('data-done') || !b.hasAttribute('data-busy'); }, B, { timeout: T }); return page.evaluate(s => { const b = document.querySelector(s); return !!b && !b.hasAttribute('data-done'); }, B); },
    async finished() { await page.waitForFunction(s => { const b = document.querySelector(s); return !b || b.hasAttribute('data-done'); }, B, { timeout: T }); },
    ev: (fn, a) => page.evaluate(fn, a),
    code: async (v) => { while (await page.evaluate(s => document.querySelector(s).getAttribute('data-value') !== '', q('[data-slots]'))) await K.tap(q('[data-k="del"]')); for (const d of String(Math.abs(v))) await K.tap(q(`[data-k="${d}"]`)); if (v < 0) await K.tap(q('[data-k="neg"]')); await K.tap(q('[data-k="enter"]')); },
    /* prompt pilihan: nilai yang setara dengan data-ask (atau sengaja salah) */
    async option(right) { const v = await page.evaluate(([b, r]) => { const B = document.querySelector(b), a = B.querySelector('[data-ask]').getAttribute('data-ask'); const o = [...B.querySelectorAll('[data-opt]')].filter(x => !x.disabled && AH.equivExpr(x.dataset.val, a) === r)[0]; return o && o.dataset.val; }, [B, right]); if (v == null) throw new Error('tiada pilihan ' + right); await K.tap(q(`[data-opt][data-val="${v}"]`)); },
    has: s => page.evaluate(x => !!document.querySelector(x), s)
  };
  return K;
}
/* pecahkan jawapan kepada indeks cip dalam tray */
function tokenise(ans, tray) {
  const s = ans.replace(/\s+/g, ''), used = new Set(), out = [];
  return (function go(i) { if (i === s.length) return out.slice(); for (let k = 0; k < tray.length; k++) { const t = String(tray[k]).replace(/\s+/g, ''); if (used.has(k) || !s.startsWith(t, i) || (/^\d/.test(t) && /\d/.test(s[i + t.length] || ''))) continue; used.add(k); out.push(k); const r = go(i + t.length); if (r) return r; used.delete(k); out.pop(); } return null; })(0);
}
const equiv = (page, a, b) => page.evaluate(([x, y]) => AH.equivExpr(x, y), [a, b]);
/* jawapan grid: { cellKey: indeks cip } */
async function gridPlan(page, ch) {
  const need = [], used = new Set(), out = {};
  if (ch.mode === 'factor') { ch.col.forEach((c, j) => need.push(['col' + j, c])); ch.row.forEach((r, i) => need.push(['row' + i, r])); } else ch.cells.forEach((r, i) => r.forEach((c, j) => need.push([`cell${i}-${j}`, c])));
  for (const [k, v] of need) { let f = -1; for (let t = 0; t < ch.tray.length; t++) if (!used.has(t) && await equiv(page, String(ch.tray[t]), String(v))) { f = t; break; } if (f < 0) throw new Error(`tray tiada ${v}`); used.add(f); out[k] = f; } return out;
}
async function placeGrid(K, plan) {
  for (const [k, c] of Object.entries(plan)) {
    const st = await K.ev(([b, k]) => { const s = document.querySelector(`${b} [data-cell="${k}"] [data-chip]`); return s ? s.dataset.chip : null; }, [K.B, k]); if (st === String(c)) continue;
    if (st != null) await K.tap(K.q(`[data-chip="${st}"]`)); if (await K.has(K.q(`[data-cell] [data-chip="${c}"]`))) await K.tap(K.q(`[data-chip="${c}"]`));
    await K.tap(K.q(`.mk-tray [data-chip="${c}"]`)); await K.tap(K.q(`[data-cell="${k}"]`));
  }
}
const S = {
  password: (p, ch, K) => K.code(ch.answer),
  async matcher(p, ch, K) {
    while (await K.idle()) {
      if (await K.has(`${K.B}[data-prompt]`)) { await K.option(true); continue; }
      const pr = await K.ev(b => { const m = {}; for (const e of document.querySelectorAll(b + ' [data-b]')) { if (m[e.dataset.v]) return [m[e.dataset.v], e.dataset.b]; m[e.dataset.v] = e.dataset.b; } return null; }, K.B);
      if (!pr) break; await K.tap(K.q(`[data-b="${pr[0]}"]`)); await K.tap(K.q(`[data-b="${pr[1]}"]`)); await p.waitForTimeout(30);
    }
  },
  async balance(p, ch, K) {
    let guard = 0;
    while (await K.idle()) {
      if (guard++ > 20) throw new Error('balance tidak tamat');
      if (await K.has(`${K.B}[data-prompt]`)) { await K.option(true); continue; }
      const pl = await K.ev(([b, c]) => AH.mechanics.balance.plan(c, document.querySelector(b).getAttribute('data-eq')), [K.B, ch]); if (!pl) throw new Error('tiada laluan'); if (!pl.length) break; await K.tap(K.q(`[data-op="${pl[0]}"]`)); await p.waitForTimeout(30);
    }
  },
  async sequence(p, ch, K) {
    await K.idle(); const at = i => K.ev(([b, i]) => { const c = document.querySelector(`${b} [data-slot="${i}"] [data-card]`); return c ? c.dataset.card : null; }, [K.B, i]);
    const okk = c => c != null && c !== 'd' && true; for (let i = 0; i < ch.steps.length; i++) { const c = await at(i); if (c != null && !(okk(c) && ch.steps[+c].t === ch.steps[i].t)) await K.tap(K.q(`[data-card="${c}"]`)); }
    for (let i = 0; i < ch.steps.length; i++) if (await at(i) == null) await K.tap(K.q(`.mk-tray2 [data-card="${i}"]`)); await K.tap(K.q('[data-act="run"]'));
  },
  async scanner(p, ch, K) {
    for (;;) {
      if (!await K.idle()) break; const s = await K.ev(b => { const e = document.querySelector(b); return { r: +e.dataset.round, on: [...e.querySelectorAll('[data-tok][aria-pressed="true"]')].map(x => +x.dataset.tok) }; }, K.B); const hit = ch.rounds[s.r].hit;
      for (const k of s.on.filter(k => !hit.includes(k)).concat(hit.filter(k => !s.on.includes(k)))) await K.tap(K.q(`[data-tok="${k}"]`)); await K.tap(K.q('[data-act="scan"]')); await p.waitForTimeout(30); if (s.r === ch.rounds.length - 1) break;
    }
  },
  async grid(p, ch, K) { await K.idle(); await placeGrid(K, await gridPlan(p, ch)); await K.tap(K.q('[data-act="check"]')); },
  async builder(p, ch, K) {
    await K.idle();
    if (!await K.has(`${K.B}[data-stage="2"]`)) {
      const c = await K.ev(b => [...document.querySelectorAll(b + ' [data-line] [data-chip]')].map(e => e.dataset.chip), K.B); for (const k of c.reverse()) await K.tap(K.q(`[data-line] [data-chip="${k}"]`));
      const t = tokenise(ch.answer, ch.tray); if (!t) throw new Error('tray tidak membentuk jawapan'); for (const k of t) await K.tap(K.q(`.mk-tray [data-chip="${k}"]`)); await K.tap(K.q('[data-act="compile"]')); if (!ch.solve) return;
      await p.waitForSelector(`${K.B}[data-stage="2"]`, { timeout: 8000 });
    }
    await K.code(ch.solve.answer);
  },
  async link(p, ch, K) {
    while (await K.idle()) { const n = await K.ev(b => { const e = document.querySelector(b + ' [data-side="l"]:not(.mk-onp)'); return e && e.dataset.port.slice(1); }, K.B); if (n == null) break; await K.tap(K.q(`[data-port="l${n}"]`)); await K.tap(K.q(`[data-port="r${n}"]`)); await p.waitForTimeout(30); }
  }
};
const W = {
  password: (p, ch, K) => K.code(ch.answer === -1 ? 3 : ch.answer + 1),
  async matcher(p, ch, K) { const v = ch.terms.map(t => t.v || ''), j = v.findIndex(x => x !== v[0]); if (j > 0) { await K.tap(K.q('[data-b="0"]')); await K.tap(K.q(`[data-b="${j}"]`)); } else { await K.tap(K.q('[data-b="0"]')); await K.tap(K.q('[data-b="1"]')); await p.waitForSelector(`${K.B}[data-prompt]`); await K.option(false); } },
  async balance(p, ch, K) { const j = await K.ev(c => c.ops.map((_, i) => AH.mechanics.balance.judge(c, i)), ch), b = j.indexOf('bad'); if (b >= 0) await K.tap(K.q(`[data-op="${b}"]`)); else { await K.tap(K.q(`[data-op="${j.indexOf('ok')}"]`)); await p.waitForSelector(`${K.B}[data-prompt]`); await K.option(false); } },
  async sequence(p, ch, K) { const n = ch.steps.length, o = ch.steps.map((_, i) => (i + 1) % n); if (ch.steps[o[0]].t === ch.steps[0].t) o.reverse(); for (const k of o) await K.tap(K.q(`.mk-tray2 [data-card="${k}"]`)); await K.tap(K.q('[data-act="run"]')); },
  async scanner(p, ch, K) { const h = ch.rounds[0].hit, x = ch.tokens.findIndex((t, i) => !t.op && !h.includes(i)); await K.tap(K.q(`[data-tok="${x >= 0 ? x : h[0]}"]`)); await K.tap(K.q('[data-act="scan"]')); },
  async grid(p, ch, K) {
    const pl = await gridPlan(p, ch), ks = Object.keys(pl), used = Object.values(pl); let done = false;
    for (const k of ks) { for (let t = 0; t < ch.tray.length && !done; t++) if (!used.includes(t) && !await equiv(p, String(ch.tray[t]), String(ch.tray[pl[k]]))) { pl[k] = t; done = true; } if (done) break; }
    if (!done) { const t = pl[ks[0]]; pl[ks[0]] = pl[ks[1]]; pl[ks[1]] = t; } await placeGrid(K, pl); await K.tap(K.q('[data-act="check"]'));
  },
  async builder(p, ch, K) { await K.tap(K.q('.mk-tray [data-chip="0"]')); if (String(ch.tray[0]) === ch.answer.trim()) await K.tap(K.q('.mk-tray [data-chip="1"]')); await K.tap(K.q('[data-act="compile"]')); },
  async link(p, ch, K) { const r = ch.decoys && ch.decoys.length ? 'd0' : '1'; await K.tap(K.q('[data-port="l0"]')); await K.tap(K.q(`[data-port="r${r}"]`)); }
};
module.exports.solve = async (page, ch, o) => { const K = kit(page, o); await page.waitForSelector(K.B); await S[ch.type](page, ch, K); await K.finished(); };
/* satu kesilapan sebenar; kembali selepas papan sedia semula */
module.exports.wrong = async (page, ch, o) => { const K = kit(page, o); await page.waitForSelector(K.B); await K.idle(); await W[ch.type](page, ch, K); await page.waitForTimeout(60); await K.idle(); };
module.exports.kit = kit; module.exports.gridPlan = gridPlan;
