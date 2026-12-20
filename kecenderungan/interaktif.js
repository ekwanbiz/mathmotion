'use strict';
/* =================== Bab 12 Sukatan Kecenderungan Memusat (T2) · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['12.1/n'] (subtopik digabung: 12.1.1–12.1.4 → 12.1, slaid 1–30; enjin: teras/app.js tmLive).
   Teks slaid tidak diubah. Interaksi ditambah pada rajah/jadual asal (atau di bawahnya); data, nombor dan label
   diambil daripada slaid. Warna SVG dilukis dalam palet gelap C.* dan ditukar dengan ctx.th(); widget HTML guna
   pemboleh ubah CSS tema. Cetakan kekal statik. */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, el, svgPt } = window.TMLV;
  const K = '12.1/';

  /* ---------- gaya khas bab ini (sekali sahaja) ---------- */
  if (!document.getElementById('kc-lv-css')) {
    const st = document.createElement('style'); st.id = 'kc-lv-css';
    st.textContent = `
.sl-fig:has(>.lv){gap:6px}
.slide .lv{gap:5px}
.slide .lv-cuba{padding:4px 10px;gap:4px 8px}
.slide .lv-cuba input{min-height:32px;width:3.2em}
.slide .lv-cuba .lv-btn{min-height:32px;padding:0 10px}
.kc-src{cursor:pointer;text-decoration:underline dotted color-mix(in srgb,var(--c) 70%,transparent);text-underline-offset:4px}
.kc-src.on{background:color-mix(in srgb,var(--am) 18%,transparent);border-radius:6px}
.kc-ovl{position:relative}
.kc-ovl input.kc-in{position:absolute;transform:translate(-50%,-50%)}
.kc-row{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;justify-content:center}
.kc-row .lv-btn{min-height:32px;padding:0 10px}
.kc-row .lv-btn.done{border-color:var(--gr);color:var(--gr)}
.kc-msg{margin:0;text-align:center;font-weight:700;line-height:1.35;min-height:1.35em}
.kc-msg.ok{color:var(--gr)}.kc-msg.no{color:var(--rd)}
.kc-msg b{color:var(--c)}
.kc-msg .fr{font-size:.84em}
.kc-k{transition:transform .5s cubic-bezier(.3,1.25,.5,1),opacity .35s}
.kc-k rect{transition:fill .3s,stroke .3s}
.kc-tap{cursor:pointer}
.sl-steps li.kc-hl{border-color:var(--am);background:color-mix(in srgb,var(--am) 16%,var(--surf))}
.kc-card{cursor:pointer;transition:box-shadow .25s,transform .25s}
.kc-card:hover{transform:translateY(-2px)}
.kc-card.kc-sel{box-shadow:0 0 0 4px color-mix(in srgb,var(--am) 70%,transparent)}
.kc-card.ok{box-shadow:0 0 0 4px color-mix(in srgb,var(--gr) 75%,transparent)}
.kc-card.no{box-shadow:0 0 0 4px color-mix(in srgb,var(--rd) 75%,transparent)}
.kc-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.kc-chip{min-width:40px;min-height:36px;padding:0 9px;border-radius:10px;border:2px solid var(--bd);border-bottom-width:4px;background:var(--surf);color:var(--tx);font:inherit;font-weight:800;cursor:pointer}
.kc-chip.done{opacity:.4;border-color:var(--gr);transform:translateY(2px);border-bottom-width:2px}
.kc-chip.sel{border-color:var(--am);background:color-mix(in srgb,var(--am) 22%,var(--surf))}
.kc-fq{display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;align-items:center;min-height:30px}
.kc-fq span{display:inline-flex;align-items:center;gap:5px;font-weight:700}
.kc-fq i.bar{display:inline-block;height:12px;border-radius:4px;background:var(--tr);transition:width .3s}
.kc-fq span.m{color:var(--am)}.kc-fq span.m i.bar{background:var(--am)}
td.kc-hl,th.kc-hl,tr.kc-hl>td{background:color-mix(in srgb,var(--am) 24%,transparent)!important}
tr.kc-hl2>td,td.kc-hl2{background:color-mix(in srgb,var(--gr) 22%,transparent)!important}
tr.kc-bad>td{background:color-mix(in srgb,var(--rd) 22%,transparent)!important}
tr.kc-vis,tr.rv.hid.kc-vis{visibility:visible!important}
.kc-d{cursor:pointer;border-radius:6px;transition:background .2s,opacity .2s}
.kc-d.sel{background:color-mix(in srgb,var(--am) 40%,transparent);outline:2px solid var(--am)}
.kc-d.done{opacity:.3;text-decoration:line-through}
.kc-d.lit{background:color-mix(in srgb,var(--tr) 35%,transparent)}
.kc-gd tr.kc-target{cursor:pointer}
.kc-gd tr.kc-target:hover>td{background:color-mix(in srgb,var(--am) 12%,transparent)}
.kc-in{width:3.6em;min-height:32px;padding:0 4px;border-radius:8px;border:2px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit;font-weight:800;text-align:center;visibility:visible}
.kc-in.ok{border-color:var(--gr);background:color-mix(in srgb,var(--gr) 16%,var(--surf))}
.kc-in.no{border-color:var(--rd)}
.kc-pick td.kc-c{cursor:pointer;animation:kcPulse 2.4s ease-in-out infinite}
@keyframes kcPulse{0%,100%{box-shadow:inset 0 0 0 0 transparent}50%{box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--am) 70%,transparent)}}
.kc-pick td.ok{background:color-mix(in srgb,var(--gr) 26%,transparent)!important;animation:none}
.kc-pick td.no{background:color-mix(in srgb,var(--rd) 22%,transparent)!important;animation:none}
.kc-sit{display:grid;grid-template-columns:1fr auto;gap:6px 8px;align-items:center}
.kc-sit>span{font-weight:600;line-height:1.3}
.kc-sit .kc-ops{display:flex;gap:4px}
.kc-sit .lv-btn{min-height:34px;padding:0 8px;font-size:.92em}
.lv-btn.ok{border-color:var(--gr);background:color-mix(in srgb,var(--gr) 18%,var(--surf))}
.lv-btn.no{border-color:var(--rd);background:color-mix(in srgb,var(--rd) 14%,var(--surf))}
.kc-cuba-pick .lv-btn{min-height:36px;padding:0 10px}
.lv input[type=range].kc-rg{width:clamp(120px,16vw,240px);accent-color:var(--c)}
@media (max-width:600px){.kc-chip{min-width:34px;min-height:34px}.kc-sit{grid-template-columns:1fr}.kc-sit .kc-ops{justify-content:flex-end}}`;
    document.head.appendChild(st);
  }

  /* ---------- pembantu ---------- */
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; const s = String(Math.abs(r)); return (Math.abs(r) < 1e-12 ? '' : r < 0 ? '−' : '') + s; };
  const RM = v => { const s = (Math.round(v * 100) / 100).toFixed(2).split('.'); return 'RM' + s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + '.' + s[1]; };
  const t = (ctx, bm, en) => ctx.en ? en : bm;
  const TX = (x, y, s, col, size = 13, w = 700, anc = 'middle', extra = '') => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" fill="${col}" font-family="Inter, sans-serif" font-size="${size}" font-weight="${w}" text-anchor="${anc}" dominant-baseline="middle"${extra}>${s}</text>`;
  const shrink = (svg, px) => { if (svg) svg.style.maxHeight = `calc(100dvh - ${px}px)`; };
  const noSwipe = node => node.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  const timers = new Set();
  const later = (ms, f) => { const id = setTimeout(() => { timers.delete(id); f(); }, ms); timers.add(id); return id; };
  const tween = (ms, step, done) => { const t0 = performance.now(); const go = now => { const k = Math.min(1, (now - t0) / ms); step(k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2); if (k < 1) requestAnimationFrame(go); else if (done) done(); }; requestAnimationFrame(go); };
  const sorted = a => a.slice().sort((x, y) => x - y);
  const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
  const median = a => { const s = sorted(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const modes = a => { const m = new Map(); a.forEach(v => { const k = Math.round(v * 1e6) / 1e6; m.set(k, (m.get(k) || 0) + 1); }); const c = [...m.values()]; const mx = Math.max(...c); if (c.every(x => x === mx)) return []; return [...m.keys()].filter(k => m.get(k) === mx).sort((x, y) => x - y); };
  const msg = (node, h, cls = '') => { node.className = 'kc-msg' + (cls ? ' ' + cls : ''); node.innerHTML = h; };
  const OK = ctx => t(ctx, '✓ Syabas! 🎉', '✓ Well done! 🎉');

  /* ---------- kotak "Cuba dulu": nombor, pecahan a/b, tanda − ----------
     items: [{ l, a | f:'a/b', u, w }]; o: { at:'txt'|'fig'|Element, before:Element, onOk } */
  const parse = s => {
    s = String(s).trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/^RM/i, '');
    const m = /^([+-]?)(\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)$/.exec(s);
    if (m) { const v = +m[2].replace(',', '.') / +m[3].replace(',', '.'); return m[1] === '-' ? -v : v; }
    s = s.replace(',', '.');
    return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s) ? +s : NaN;
  };
  function cubaK(ctx, items, o = {}) {
    const en = ctx.en, val = it => it.f !== undefined ? parse(it.f) : it.a;
    const km = it => (it.f !== undefined || val(it) < 0) ? 'text' : 'decimal';
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${items.map((it, i) => `<label><span>${it.l}</span><input data-i="${i}" inputmode="${km(it)}" autocomplete="off"${it.w ? ` style="width:${it.w}em"` : ''} aria-label="${(it.l.replace(/<[^>]+>/g, '') || '?').trim()}">${it.u || ''}</label>`).join('')}<button type="button" class="lv-btn">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    if (o.before) o.before.parentNode.insertBefore(box, o.before);
    else if (o.at === 'fig') ctx.fig.appendChild(box);
    else if (o.at && o.at.appendChild) o.at.appendChild(box);
    else {
      const tg = [...ctx.txt.children].find(c => /^\s*(Penyelesaian|Solution)/.test(c.textContent) && c.textContent.trim().length < 40);
      if (tg) ctx.txt.insertBefore(box, tg); else ctx.txt.appendChild(box);
    }
    const inp = [...box.querySelectorAll('input')], fb = box.querySelector('.lv-fb');
    inp.forEach(x => x.addEventListener('input', () => { if (/−/.test(x.value)) x.value = x.value.replace(/−/g, '-'); }));
    let n = 0;
    const semak = () => {
      let ok = 0;
      inp.forEach((x, i) => { const v = parse(x.value), a = val(items[i]); const b = Math.abs(v - a) < (items[i].tol || 0.005 + 1e-6 * Math.abs(a)); x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++; });
      n++;
      if (ok === inp.length) { box.querySelectorAll('.lv-btn').forEach(b => { b.style.display = 'none'; }); const tt = box.querySelector(':scope > b'); tt.textContent = OK(ctx); tt.style.color = 'var(--gr)'; fb.className = 'lv-fb'; fb.textContent = ''; (o.onOk || ctx.revealAll)(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = '✗' + (inp.length > 1 ? ` ${ok}/${inp.length}` : '');
        if (n >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => (o.onShow || ctx.revealAll)(); box.appendChild(s); }
      }
    };
    box.querySelector('button').onclick = semak;
    inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
    return box;
  }
  /* pilihan butang (jawapan kategori). groups: [{ q, ops:[...], ok:index }] */
  function pilihK(ctx, groups, o = {}) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba kc-cuba-pick" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${groups.map((g, gi) => `<span style="font-weight:700">${g.q}</span>${g.ops.map((op, i) => `<button type="button" class="lv-btn" data-g="${gi}" data-i="${i}">${op}</button>`).join('')}`).join('')}<span class="lv-fb" aria-live="polite"></span></div>`);
    if (o.before) o.before.parentNode.insertBefore(box, o.before);
    else if (o.at === 'fig') ctx.fig.appendChild(box); else ctx.txt.appendChild(box);
    const fb = box.querySelector('.lv-fb'), done = new Set();
    box.querySelectorAll('[data-g]').forEach(bt => bt.onclick = () => {
      const g = +bt.dataset.g, ok = +bt.dataset.i === groups[g].ok;
      box.querySelectorAll(`[data-g="${g}"]`).forEach(b => b.classList.remove('no'));
      bt.classList.add(ok ? 'ok' : 'no');
      if (ok) done.add(g);
      if (done.size === groups.length) { fb.className = 'lv-fb ok'; fb.textContent = OK(ctx); (o.onOk || ctx.revealAll)(); }
      else { fb.className = 'lv-fb ' + (ok ? 'ok' : 'no'); fb.textContent = ok ? '✓' : (en ? 'Try again.' : 'Cuba lagi.'); }
    });
    return box;
  }

  /* ---------- deretan kad (susun mengikut tertib, hapus berpasangan) ---------- */
  function kad(ctx, svg, vals, o = {}) {
    const n = vals.length, cw = o.cw || 40, ch = o.ch || 36, gap = o.gap == null ? 6 : o.gap, y = o.y == null ? 20 : o.y;
    const x0 = (500 - (n * cw + (n - 1) * gap)) / 2, slot = i => x0 + i * (cw + gap), fmt = o.fmt || (v => String(v));
    let pos = vals.map((_, i) => i), tm = [];
    svg.style.overflow = 'visible';
    svg.innerHTML = ctx.th((o.head || '') + vals.map((v, i) => `<g class="kc-k" style="transform:translate(${slot(i)}px,${y}px)"><rect width="${cw}" height="${ch}" rx="8" fill="#131C2E" stroke="${C.tr}" stroke-width="2"/>${TX(cw / 2, ch / 2 + 1, fmt(v), C.tx, o.fs || 15)}<line x1="6" y1="${ch - 6}" x2="${cw - 6}" y2="6" stroke="${C.rd}" stroke-width="3" stroke-linecap="round" opacity="0"/></g>`).join('') + (o.tail || ''));
    const g = [...svg.querySelectorAll('.kc-k')];
    const place = (i, s, dy = 0) => { g[i].style.transform = `translate(${slot(s)}px,${y + dy}px)`; };
    const later_ = (ms, f) => tm.push(later(ms, f));
    const api = {
      g, slot, sorted: false,
      stop() { tm.forEach(clearTimeout); tm = []; },
      color(i, col, fill) { const r = g[i].querySelector('rect'); r.setAttribute('stroke', ctx.th(col)); r.setAttribute('fill', fill ? ctx.th(col) + '38' : ctx.th('#131C2E')); },
      reset() { api.stop(); pos = vals.map((_, i) => i); api.sorted = false; g.forEach((e, i) => { place(i, i); api.color(i, C.tr); e.style.opacity = 1; e.querySelector('line').setAttribute('opacity', 0); }); },
      at: s => pos.indexOf(s),
      sort(done) {
        const ord = vals.map((_, i) => i).sort((a, b) => vals[a] - vals[b] || a - b); ord.forEach((it, s) => { pos[it] = s; });
        g.forEach((e, i) => later_(i * 40, () => place(i, pos[i], -16)));
        later_(420, () => g.forEach((e, i) => place(i, pos[i])));
        api.sorted = true; later_(950, () => done && done());
      },
      strike(i) { g[i].style.opacity = .4; g[i].querySelector('line').setAttribute('opacity', 1); },
      /* hapus berpasangan dari kiri & kanan; done(slot tengah[]) */
      pairs(done) {
        const go = () => {
          let k = 0; const step = () => {
            if (n - 2 * k > (n % 2 ? 1 : 2)) { api.strike(api.at(k)); api.strike(api.at(n - 1 - k)); k++; later_(420, step); }
            else { const mid = n % 2 ? [k] : [k, k + 1]; mid.forEach(s => api.color(api.at(s), C.am, true)); done && done(mid.map(s => vals[api.at(s)])); }
          }; step();
        };
        if (!api.sorted) api.sort(go); else go();
      }
    };
    return api;
  }

  /* ---------- plot titik + penanda min / median / mod ----------
     o: { a, b, step, H, lab(v), nm:{min,med,mod} }  draw(vals, {names, show:{min,med,mod}, arrows, col}) */
  function titik(ctx, svg, o) {
    const H = o.H || 118, Ay = H - 22, x0 = o.x0 || 34, x1 = o.x1 || 466, X = v => x0 + (v - o.a) / (o.b - o.a) * (x1 - x0), r = o.r || 7;
    const lab = o.lab || (v => num(v));
    const en = ctx.en, NM = { min: en ? 'Mean' : 'Min', med: 'Median', mod: en ? 'Mode' : 'Mod' };
    svg.setAttribute('viewBox', `0 0 500 ${H}`);
    return (vals, op = {}) => {
      const sh = op.show || { min: 1, med: 1, mod: 1 };
      let h = `<line x1="${x0 - 12}" y1="${Ay}" x2="${x1 + 12}" y2="${Ay}" stroke="${C.mu}" stroke-width="2.5" stroke-linecap="round"/>`;
      for (let v = o.a; v <= o.b + 1e-9; v += o.step) h += `<line x1="${X(v)}" y1="${Ay - 4}" x2="${X(v)}" y2="${Ay + 4}" stroke="${C.mu}" stroke-width="2"/>` + TX(X(v), Ay + 14, (o.tick || lab)(v), C.mu, 11, 600);
      const mk = [];
      if (sh.mod) { const md = modes(vals); if (md.length) md.forEach(m => mk.push([m, C.am, `${NM.mod} = ${lab(m)}`, 10])); else mk.push([null, C.am, en ? 'No mode' : 'Tiada mod', 10]); }
      if (sh.med) mk.push([median(vals), C.pk, `${NM.med} = ${lab(median(vals))}`, 23]);
      if (sh.min) mk.push([mean(vals), C.gr, `${NM.min} = ${lab(mean(vals))}`, 36]);
      const modN = mk.filter(m => m[3] === 10 && m[0] != null).length;
      mk.forEach((m, i) => {
        if (m[0] == null) { h += TX(x1, m[3], m[2], m[1], 12, 800, 'end'); return; }
        const x = X(m[0]); let lx = Math.min(x1 - 6, Math.max(x0 + 6, x));
        let txt = m[2];
        if (m[3] === 10 && modN > 1) { const md = mk.filter(q => q[3] === 10); if (md[0] !== m) txt = ''; else { txt = `${NM.mod} = ${md.map(q => lab(q[0])).join(en ? ' and ' : ' dan ')}`; lx = Math.min(x1 - 6, Math.max(x0 + 6, (X(md[0][0]) + X(md[md.length - 1][0])) / 2)); } }
        h += `<line x1="${x}" y1="${m[3] + 7}" x2="${x}" y2="${Ay}" stroke="${m[1]}" stroke-width="2" stroke-dasharray="4 3"/>`;
        if (txt) h += TX(lx, m[3], txt, m[1], 12, 800, lx > 400 ? 'end' : lx < 100 ? 'start' : 'middle');
      });
      const stack = new Map();
      vals.forEach((v, i) => {
        const k = Math.round(v * 1e6), s = stack.get(k) || 0; stack.set(k, s + 1);
        const cy = Ay - r - 3 - s * (2 * r + 2), col = (op.col && op.col[i]) || C.tr;
        h += `<circle cx="${X(v)}" cy="${cy}" r="${r}" fill="${col}"/>`;
        if (op.names) h += TX(X(v), cy + 0.5, op.names[i], '#0B1220', 9, 800);
      });
      (op.arrows || []).forEach(a => { const y = Ay - 2 * r - 10; h += `<path d="M${X(a[0])},${y} Q${(X(a[0]) + X(a[1])) / 2},${y - 16} ${X(a[1]) - 4},${y - 2}" fill="none" stroke="${C.pa}" stroke-width="2"/><path d="M${X(a[1]) - 9},${y - 6} L${X(a[1]) - 3},${y - 1} L${X(a[1]) - 10},${y + 2}" fill="none" stroke="${C.pa}" stroke-width="2"/>`; });
      svg.innerHTML = ctx.th(h + (op.extra || ''));
    };
  }
  /* tween nilai a → b lalu lukis */
  const gerak = (from, to, draw, ms = 650, done) => tween(ms, k => draw(from.map((v, i) => v + (to[i] - v) * k)), done);

  /* ---------- gundalan: tap data → tap kelas (atau animasi) ---------- */
  function tally(n) { const g = '<span style="display:inline-block;position:relative;letter-spacing:1px;margin-right:6px">||||<span style="position:absolute;left:-2px;right:-2px;top:50%;border-top:2px solid currentColor;transform:rotate(-20deg)"></span></span>'; return g.repeat(Math.floor(n / 5)) + '|'.repeat(n % 5); }
  function gundal(ctx, o) {
    const en = ctx.en, spans = [...o.data.children], rows = [...o.table.tBodies[0].rows].filter(r => r.cells.length >= 3), tb = o.table;
    tb.classList.add('kc-gd');
    const orig = rows.map(r => [r.cells[1].innerHTML, r.cells[2].innerHTML]);
    const w = el(`<div class="lv"><div class="kc-row"><button type="button" class="lv-btn" data-a>▶ ${en ? 'Tally' : 'Gundal'}</button><button type="button" class="lv-btn" data-m>✋ ${en ? 'Tally it yourself' : 'Gundal sendiri'}</button></div><p class="kc-msg"></p></div>`);
    (o.at || ctx.fig).appendChild(w);
    const m = w.querySelector('.kc-msg'); let cnt = [], sel = -1, mode = '', done = new Set();
    msg(m, en ? 'Tap a data value, then tap its class.' : 'Ketik satu data, kemudian ketik kelasnya.');
    const clear = () => { cnt = rows.map(() => 0); done = new Set(); sel = -1; rows.forEach(r => { r.classList.add('kc-vis'); r.cells[1].innerHTML = ''; r.cells[2].innerHTML = '0'; r.classList.remove('kc-hl', 'kc-bad'); }); spans.forEach(s => s.classList.remove('done', 'sel', 'lit')); };
    const add = (i, r) => { cnt[r]++; done.add(i); spans[i].classList.add('done'); spans[i].classList.remove('sel'); rows[r].cells[1].innerHTML = tally(cnt[r]); rows[r].cells[2].innerHTML = cnt[r]; rows.forEach(x => x.classList.toggle('kc-hl', x === rows[r])); };
    const fin = () => { rows.forEach((r, k) => { r.cells[1].innerHTML = orig[k][0]; r.cells[2].innerHTML = orig[k][1]; r.classList.remove('kc-vis', 'kc-hl', 'kc-target'); }); mode = ''; ctx.revealAll(); o.onDone && o.onDone(); };
    spans.forEach((s, i) => { s.classList.add('kc-d'); s.onclick = () => { if (mode !== 'm' || done.has(i)) return; sel = i; spans.forEach(x => x.classList.toggle('sel', x === s)); msg(m, en ? `<b>${s.textContent}</b> → tap its class.` : `<b>${s.textContent}</b> → ketik kelasnya.`); }; });
    rows.forEach((r, k) => r.addEventListener('click', () => {
      if (mode !== 'm') return;
      if (sel < 0) { msg(m, en ? 'Tap a data value first.' : 'Ketik satu data dahulu.', 'no'); return; }
      const v = o.val(spans[sel].textContent);
      if (o.cls(v) === k) { add(sel, k); const left = spans.length - done.size; sel = -1; if (!left) { msg(m, (en ? 'All data tallied! ' : 'Semua data telah digundal! ') + '🎉', 'ok'); later(900, fin); } else msg(m, `✓ ${en ? 'Data left' : 'Baki data'}: ${left}`, 'ok'); }
      else { r.classList.add('kc-bad'); later(500, () => r.classList.remove('kc-bad')); msg(m, `✗ ${spans[sel].textContent} ${en ? 'is not in' : 'bukan dalam'} ${r.cells[0].textContent}`, 'no'); }
    }));
    w.querySelector('[data-m]').onclick = () => { mode = 'm'; clear(); rows.forEach(r => r.classList.add('kc-target')); msg(m, en ? 'Tap a data value, then tap its class.' : 'Ketik satu data, kemudian ketik kelasnya.'); };
    w.querySelector('[data-a]').onclick = () => {
      mode = 'a'; clear(); let i = 0; const run = mode;
      const step = () => { if (mode !== run) return; if (i < spans.length) { spans.forEach(x => x.classList.remove('lit')); spans[i].classList.add('lit'); add(i, o.cls(o.val(spans[i].textContent))); i++; later(170, step); } else { spans.forEach(x => x.classList.remove('lit')); msg(m, en ? 'Done: compare the frequencies.' : 'Selesai: bandingkan kekerapan.', 'ok'); later(700, fin); } };
      step();
    };
    return w;
  }

  /* ====================================================================================
     12.1.1 Mod, Median dan Min
     ==================================================================================== */

  /* ===== 1 Definisi: ketik kad MOD / MEDIAN / MIN → data Contoh 3 ===== */
  L[K + 1] = ctx => {
    const box = ctx.fig.firstElementChild; if (!box) return;
    const cards = [...box.children].slice(0, 3), D = [0, 3, 2, 4, 1, 5, 2, 4, 3, 2];
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 55" style="max-height:none" role="img" aria-label="${t(ctx, 'Data Contoh 3', 'Data of Example 3')}"></svg><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), m = w.querySelector('.kc-msg');
    const S = kad(ctx, svg, D, { y: 19, cw: 40, ch: 34, head: TX(250, 9, t(ctx, 'Contoh 3: bilangan gol pasukan Rusa (10 permainan)', 'Example 3: goals of team Rusa (10 games)'), C.mu, 12) });
    msg(m, t(ctx, 'Ketik kad <b>MOD</b>, <b>MEDIAN</b> atau <b>MIN</b>.', 'Tap the <b>MODE</b>, <b>MEDIAN</b> or <b>MEAN</b> card.'));
    const go = k => {
      S.reset(); cards.forEach((c, i) => c.classList.toggle('kc-sel', i === k));
      if (k === 0) { D.forEach((v, i) => v === 2 && S.color(i, C.am, true)); msg(m, t(ctx, `2 muncul 3 kali (paling kerap) → <b>Mod = 2</b>`, `2 appears 3 times (most often) → <b>Mode = 2</b>`)); }
      else if (k === 1) { msg(m, t(ctx, 'Susun mengikut tertib menaik…', 'Arranging in ascending order…')); S.sort(() => { S.color(S.at(4), C.pk, true); S.color(S.at(5), C.pk, true); msg(m, `${t(ctx, 'Nilai tengah', 'Middle values')}: 2, 3 → <b>Median = ${fr('2 + 3', 2)} = 2.5</b>`); }); }
      else { D.forEach((v, i) => S.color(i, C.gr, true)); msg(m, `${t(ctx, 'Jumlah', 'Sum')} = 26, n = 10 → <b>${t(ctx, 'Min', 'Mean')} = ${fr(26, 10)} = 2.6</b>`); }
    };
    cards.forEach((c, i) => { c.classList.add('kc-card'); c.tabIndex = 0; c.setAttribute('role', 'button'); c.onclick = () => go(i); c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); } }; });
  };

  /* ===== 2 Contoh 1 Mod: ketik data untuk kira kekerapan ===== */
  L[K + 2] = ctx => {
    const en = ctx.en, lis = [...ctx.txt.querySelectorAll('.sl-bul li')]; if (lis.length < 4) return;
    const sets = lis.map(li => li.textContent.replace(/^\s*\([a-d]\)\s*/, '').split(',').map(s => s.trim()));
    const ans = ctx.fig.firstElementChild;
    if (ans) { ans.style.display = 'grid'; ans.style.gridTemplateColumns = '1fr 1fr'; ans.style.gap = '6px 14px'; }
    const w = el(`<div class="lv"><div class="kc-row">${['a', 'b', 'c', 'd'].map((k, i) => `<button type="button" class="lv-btn${i ? '' : ' on'}" data-t="${i}">(${k})</button>`).join('')}<button type="button" class="lv-btn" data-auto>▶ ${en ? 'Count' : 'Kira'}</button></div>
      <div class="kc-chips"></div><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const chips = w.querySelector('.kc-chips'), m = w.querySelector('.kc-msg');
    let cur = 0, done = new Set(), run = 0;
    const show = v => /^[A-Z]$/.test(v) ? `<i>${v}</i>` : v;
    const draw = () => {
      const S = sets[cur];
      chips.innerHTML = S.map((v, i) => `<button type="button" class="kc-chip${done.has(i) ? ' done' : ''}" data-i="${i}">${show(v)}</button>`).join('');
      const keys = [...new Set(S)], c = keys.map(k => S.filter((v, i) => v === k && done.has(i)).length);
      const all = done.size === S.length, mx = Math.max(...c), same = c.every(x => x === mx);
      const fq = keys.map((k, i) => `<span style="white-space:nowrap;color:var(${all && !same && c[i] === mx ? '--am' : '--tx'})">${show(k)}: ${c[i]}</span>`).join(' &nbsp;');
      if (!done.size) msg(m, en ? 'Tap each value to count its frequency.' : 'Ketik setiap nilai untuk mengira kekerapannya.');
      else if (!all) msg(m, fq);
      else if (same) msg(m, fq + (en ? ' → <b>No mode</b>' : ' → <b>Tiada mod</b>'), 'ok');
      else { const md = keys.filter((k, i) => c[i] === mx).map(show); msg(m, `${fq} → <b>${en ? 'Mode' : 'Mod'} = ${md.join(en ? ' and ' : ' dan ')}</b>`, 'ok'); }
      chips.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { done.add(+b.dataset.i); draw(); });
    };
    w.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { cur = +b.dataset.t; done = new Set(); run++; w.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    w.querySelector('[data-auto]').onclick = () => { done = new Set(); const r = ++run; let i = 0; const st = () => { if (r !== run || i >= sets[cur].length) return; done.add(i++); draw(); later(260, st); }; st(); };
    draw();
    cubaK(ctx, [{ l: `(a) ${en ? 'Mode' : 'Mod'} =`, a: 6 }], { at: 'fig' });
  };

  /* ===== 3 Definisi median: carta alir + kad disusun & dihapus berpasangan ===== */
  L[K + 3] = ctx => {
    const en = ctx.en, svg0 = ctx.fig.querySelector('svg.sl-svg'); if (!svg0) return;
    svg0.setAttribute('viewBox', '0 36 500 330');
    const boxes = [...svg0.querySelectorAll('rect')].filter(r => r.getAttribute('y') === '195');
    const SET = [{ v: [6, 9, 4, 8, 6], f: v => 'RM' + v, b: 1 }, { v: [0, 3, 2, 4, 1, 5, 2, 4, 3, 2], f: String, b: 0 }];
    const w = el(`<div class="lv"><div class="kc-row"><button type="button" class="lv-btn on" data-s="0">${en ? 'Odd' : 'Ganjil'}</button><button type="button" class="lv-btn" data-s="1">${en ? 'Even' : 'Genap'}</button><button type="button" class="lv-btn" data-k="s">1. ${en ? 'Arrange' : 'Susun'}</button><button type="button" class="lv-btn" data-k="p">2. ${en ? 'Cross out in pairs' : 'Hapus berpasangan'}</button></div>
      <svg class="lv-svg" viewBox="0 0 500 46" style="max-height:none"></svg><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), m = w.querySelector('.kc-msg'); let S, cur = 0;
    const fill0 = boxes.map(b => b.getAttribute('fill'));
    const set = k => {
      cur = k; const d = SET[k]; S = kad(ctx, svg, d.v, { y: 5, cw: d.v.length > 5 ? 40 : 54, ch: 36, gap: d.v.length > 5 ? 6 : 10, fmt: d.f });
      boxes.forEach((b, i) => b.setAttribute('fill', i === d.b ? ctx.th((i ? C.pk : C.tr)) + '30' : fill0[i]));
      w.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', +x.dataset.s === k));
      msg(m, `${k ? (en ? 'Example 3' : 'Contoh 3') : (en ? 'Example 2' : 'Contoh 2')}: ${en ? 'number of data' : 'bilangan data'} = ${d.v.length} (${k ? (en ? 'even' : 'genap') : (en ? 'odd' : 'ganjil')}).`);
    };
    w.querySelectorAll('[data-s]').forEach(b => b.onclick = () => set(+b.dataset.s));
    w.querySelector('[data-k="s"]').onclick = () => { S.reset(); S.sort(() => msg(m, en ? 'Arranged in ascending order.' : 'Disusun mengikut tertib menaik.')); };
    w.querySelector('[data-k="p"]').onclick = () => { S.reset(); S.pairs(mid => { const f = SET[cur].f; msg(m, mid.length === 1 ? `${en ? 'Value in the middle' : 'Nilai di tengah-tengah'} → <b>Median = ${f(mid[0])}</b>` : `${en ? 'Average of the two middle values' : 'Purata dua nilai di tengah'} → <b>Median = ${fr(`${mid[0]} + ${mid[1]}`, 2)} = ${num((mid[0] + mid[1]) / 2)}</b>`, 'ok'); }); };
    set(0);
  };

  /* ===== 4 Contoh 2, 3, 4: ketik soalan → kad disusun & dihapus berpasangan ===== */
  L[K + 4] = ctx => {
    const en = ctx.en, box = ctx.fig.firstElementChild;
    if (box && box.children.length >= 3) { box.style.display = 'grid'; box.style.gridTemplateColumns = '1fr 1fr'; box.style.gap = '6px 14px'; box.children[0].style.gridColumn = '1 / -1'; }
    const qs = [...ctx.txt.querySelectorAll(':scope > p.sl-p')].slice(0, 2), lb = box ? [box.children[1], box.children[2]].map(d => d && d.querySelector('b')) : [];
    const SRC = [qs[0], qs[1], lb[0], lb[1]];
    const SET = [[en ? 'Ex. 2' : 'Contoh 2', [6, 9, 4, 8, 6], v => 'RM' + v], [en ? 'Ex. 3' : 'Contoh 3', [0, 3, 2, 4, 1, 5, 2, 4, 3, 2], String], ['4(a)', [5, 8, 3, 6, 5, 9, 7, 4, 2], String], ['4(b)', [32, 30, 25, 27, 28, 25, 29, 28], String]];
    const w = el(`<div class="lv"><svg class="lv-svg kc-tap" viewBox="0 0 500 44" style="max-height:none" role="button" tabindex="0" aria-label="${en ? 'Arrange and cross out in pairs' : 'Susun dan hapus berpasangan'}"></svg><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), m = w.querySelector('.kc-msg'); let S, cur = 0;
    const set = k => { cur = k; const d = SET[k]; S = kad(ctx, svg, d[1], { y: 4, cw: d[1].length > 5 ? 40 : 54, ch: 36, gap: d[1].length > 5 ? 6 : 10, fmt: d[2], fs: 14 }); SRC.forEach((e, i) => e && e.classList.toggle('on', i === k)); msg(m, `<b>${d[0]}</b> · ${en ? 'tap the cards → median · tap another question → new data' : 'ketik kad → median · ketik soalan lain → tukar data'}`); };
    SRC.forEach((e, i) => { if (!e) return; e.classList.add('kc-src'); e.addEventListener('click', () => set(i)); });
    const run = () => { S.reset(); S.pairs(mid => { const f = SET[cur][2]; msg(m, `<b>${SET[cur][0]}</b>: ` + (mid.length === 1 ? `<b>Median = ${f(mid[0])}</b>` : `<b>Median = ${fr(`${mid[0]} + ${mid[1]}`, 2)} = ${num((mid[0] + mid[1]) / 2)}</b>`), 'ok'); }); };
    svg.onclick = run; svg.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); run(); } };
    set(0);
    cubaK(ctx, [{ l: en ? 'Ex. 3' : 'Contoh 3', a: 2.5, w: 2.8 }, { l: '4(a)', a: 5, w: 2.8 }, { l: '4(b)', a: 28, w: 2.8 }], { at: 'fig' });
  };

  /* ===== 5 Contoh 5: kedudukan data daripada jadual kekerapan ===== */
  L[K + 5] = ctx => {
    const en = ctx.en, tA = ctx.txt.querySelector('table'), tB = ctx.fig.querySelector('table');
    const R = [{ x: [10, 20, 30, 40], f: [3, 2, 5, 1], t: tA }, { x: [15, 25, 35, 45], f: [3, 3, 4, 2], t: tB }];
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 34" style="max-height:none" role="img" aria-label="${en ? 'Data positions' : 'Kedudukan data'}"></svg><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w); noSwipe(w);
    const svg = w.querySelector('svg'), m = w.querySelector('.kc-msg'); let run = 0, cur = 0;
    const COL = [C.tr, C.pk, C.gr, C.am];
    const draw = (hl = [], upto = 0) => {
      const d = R[cur], y = 2;
      let h = [0, 1].map(k => `<g class="kc-tap" data-r="${k}"><rect x="0" y="${k * 17}" width="38" height="17" rx="5" fill="${k === cur ? C.am : '#131C2E'}${k === cur ? '33' : ''}" stroke="${k === cur ? C.am : C.dim}" stroke-width="1.2"/>` + TX(19, k * 17 + 9, `▶ ${k ? '(b)' : '(a)'}`, k === cur ? C.am : C.mu, 10, 800) + '</g>').join('');
      let p = 0; d.f.forEach((f, j) => { for (let q = 0; q < f; q++, p++) { const x = 44 + p * 38, on = hl.includes(p + 1), lit = p < upto; h += `<rect x="${x}" y="${y}" width="35" height="19" rx="5" fill="${COL[j]}${on ? 'CC' : lit ? '55' : '26'}" stroke="${on ? C.am : COL[j]}" stroke-width="${on ? 3 : 1.2}"/>` + TX(x + 17.5, y + 10, d.x[j], on ? '#0B1220' : C.tx, 12, 800) + TX(x + 17.5, y + 27, p + 1, on ? C.am : C.mu, 9, on ? 800 : 600); } });
      svg.innerHTML = ctx.th(h); svg.querySelectorAll('[data-r]').forEach(g => g.onclick = () => go(+g.dataset.r));
    };
    const colHL = (k, js) => { R.forEach(r => r.t && r.t.querySelectorAll('td').forEach(c => c.classList.remove('kc-hl'))); if (R[k].t) js.forEach(j => [...R[k].t.rows].forEach(tr => { const c = tr.cells[j + 1]; if (c) c.classList.add('kc-hl'); })); };
    const go = k => {
      const r = ++run; cur = k; const d = R[k], n = d.f.reduce((a, b) => a + b, 0), P = n % 2 ? [(n + 1) / 2] : [n / 2, n / 2 + 1];
      let u = 0; colHL(k, []);
      const vAt = p => { let s = 0; for (let j = 0; j < d.f.length; j++) { s += d.f[j]; if (p <= s) return j; } return -1; };
      const fin = () => {
        draw(P, 0); const js = P.map(vAt); colHL(k, [...new Set(js)]);
        msg(m, P.length === 1 ? `(a) n = ${n} → ${en ? 'data at position' : 'data ke-'}${P[0]} = <b>${d.x[js[0]]}</b>` : `(b) n = ${n} → ${en ? 'positions' : 'data ke-'}${P[0]} ${en ? 'and' : 'dan'} ${P[1]}: ${fr(`${d.x[js[0]]} + ${d.x[js[1]]}`, 2)} = <b>${num((d.x[js[0]] + d.x[js[1]]) / 2)}</b>`, 'ok');
      };
      const step = () => { if (r !== run) return; if (u < P[P.length - 1]) { u++; draw([], u); msg(m, `${en ? 'Counting position' : 'Mengira kedudukan'} ${u}…`); later(140, step); } else fin(); };
      step();
    };
    draw(); msg(m, en ? 'Tap ▶ (a) or ▶ (b) to count the positions.' : 'Ketik ▶ (a) atau ▶ (b) untuk mengira kedudukan data.');
    cubaK(ctx, [{ l: '(a) Median =', a: 30 }, { l: '(b) Median =', a: 30 }], { at: 'fig' });
  };

  /* ===== 6 Contoh 6: nombor kedudukan pada plot titik & carta palang ===== */
  L[K + 6] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    shrink(svg, 384);
    const NS = 'http://www.w3.org/2000/svg';
    const dots = [...svg.querySelectorAll('circle')].sort((a, b) => (+a.getAttribute('cx')) - (+b.getAttribute('cx')) || (+b.getAttribute('cy')) - (+a.getAttribute('cy')));
    const bars = [...svg.querySelectorAll('rect')].filter(r => Math.abs(+r.getAttribute('width') - 41) < 1);
    const lay = document.createElementNS(NS, 'g'); svg.appendChild(lay);
    const w = el(`<div class="lv"><div class="kc-row"><button type="button" class="lv-btn" data-k="1">▶ 1. ${en ? 'Dot plot' : 'Plot titik'}</button><button type="button" class="lv-btn" data-k="2">▶ 2. ${en ? 'Bar chart' : 'Carta palang'}</button></div><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const m = w.querySelector('.kc-msg'); let run = 0;
    msg(m, en ? 'Number the data in order to find the middle position.' : 'Nombori data mengikut tertib untuk mencari kedudukan tengah.');
    const one = () => {
      const r = ++run; lay.innerHTML = ''; let k = 0, h = '';
      const step = () => {
        if (r !== run) return;
        if (k < dots.length) { const c = dots[k]; h += `<circle cx="${c.getAttribute('cx')}" cy="${c.getAttribute('cy')}" r="7.5" fill="${C.tr}"/>` + TX(c.getAttribute('cx'), +c.getAttribute('cy') + .5, k + 1, '#0B1220', 9, 800); lay.innerHTML = ctx.th(h); k++; later(150, step); }
        else { const c = dots[6]; lay.innerHTML = ctx.th(h + `<circle cx="${c.getAttribute('cx')}" cy="${c.getAttribute('cy')}" r="10" fill="none" stroke="${C.am}" stroke-width="3"/>`); msg(m, `n = 13 → ${en ? 'data at position 7' : 'data ke-7'} = <b>3</b>`, 'ok'); }
      }; step();
    };
    const two = () => {
      const r = ++run; lay.innerHTML = ''; const base = 410, u = 23.333; const cellsP = [];
      bars.forEach((b, i) => { const n = Math.round(+b.getAttribute('height') / u); for (let q = 0; q < n; q++) cellsP.push([+b.getAttribute('x'), base - (q + 1) * u, i + 1]); });
      let k = 0, h = '';
      const step = () => {
        if (r !== run) return;
        if (k < cellsP.length) { const [x, y] = cellsP[k]; h += `<rect x="${x}" y="${y}" width="41" height="${u}" fill="none" stroke="#0B1220" stroke-width="1.5"/>` + TX(x + 20.5, y + u / 2 + .5, k + 1, '#0B1220', 11, 800); lay.innerHTML = ctx.th(h); k++; later(120, step); }
        else { lay.innerHTML = ctx.th(h + [7, 8].map(i => `<rect x="${cellsP[i][0] + 1.5}" y="${cellsP[i][1] + 1.5}" width="38" height="${u - 3}" fill="none" stroke="${C.am}" stroke-width="3" rx="3"/>`).join('')); msg(m, `n = 16 → ${en ? 'positions 8 and 9' : 'data ke-8 dan ke-9'}: ${fr('2 + 3', 2)} = <b>2.5</b>`, 'ok'); }
      }; step();
    };
    w.querySelector('[data-k="1"]').onclick = one; w.querySelector('[data-k="2"]').onclick = two;
    cubaK(ctx, [{ l: '1. Median =', a: 3 }, { l: '2. Median =', a: 2.5 }], { at: 'fig' });
  };

  /* ===== 7 Min: seret palang, garis min, ratakan ===== */
  L[K + 7] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    shrink(svg, 380); noSwipe(svg); svg.style.touchAction = 'none';
    const V0 = [312.4, 405, 288.6, 450.2, 343.8], S = 0.62, B = 380;
    const bars = [...svg.querySelectorAll('rect')].filter(r => Math.abs(+r.getAttribute('width') - 49.9) < 1).slice(0, 5);
    const labs = V0.map(v => [...svg.querySelectorAll('text')].find(x => Math.abs(parseFloat(x.textContent) - v) < 1e-6));
    if (bars.length < 5) return;
    const NS = 'http://www.w3.org/2000/svg', ml = document.createElementNS(NS, 'g'); svg.appendChild(ml);
    let V = V0.slice(), lvl = false;
    const w = el(`<div class="lv"><div class="kc-row"><button type="button" class="lv-btn" data-k="r">⚖ ${en ? 'Level out' : 'Ratakan'}</button><button type="button" class="lv-btn" data-k="o">↻ ${en ? 'Original' : 'Asal'}</button></div><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const m = w.querySelector('.kc-msg');
    const draw = () => {
      V.forEach((v, i) => { bars[i].setAttribute('y', (B - v * S).toFixed(1)); bars[i].setAttribute('height', (v * S).toFixed(1)); if (labs[i]) { labs[i].setAttribute('y', (B - v * S - 12).toFixed(1)); labs[i].textContent = num(v, 1); } });
      const mu = mean(V), y = B - mu * S, tot = V.reduce((a, b) => a + b, 0);
      ml.innerHTML = ctx.th(`<line x1="84" y1="${y}" x2="466" y2="${y}" stroke="${C.gr}" stroke-width="2.5" stroke-dasharray="7 5"/>` + `<line x1="330" y1="46" x2="352" y2="46" stroke="${C.gr}" stroke-width="2.5" stroke-dasharray="7 5"/>` + TX(466, 46, `${en ? 'mean' : 'min'} = ${RM(mu)}`, C.gr, 13, 800, 'end'));
      msg(m, `${en ? 'Sum' : 'Jumlah'} = ${RM(tot)} → ${en ? 'Mean' : 'Min'} = ${fr(RM(tot), 5)} = <b>${RM(mu)}</b>`);
    };
    let drag = -1;
    bars.forEach((b, i) => { b.style.cursor = 'ns-resize'; b.addEventListener('pointerdown', e => { drag = i; svg.setPointerCapture(e.pointerId); e.preventDefault(); }); });
    svg.addEventListener('pointermove', e => { if (drag < 0) return; const p = svgPt(svg, e); V[drag] = Math.max(0, Math.min(500, Math.round((B - p.y) / S * 5) / 5)); draw(); });
    svg.addEventListener('pointerup', () => { drag = -1; });
    w.querySelector('[data-k="r"]').onclick = () => { const a = V.slice(), mu = mean(V); gerak(a, a.map(() => mu), x => { V = x; draw(); }, 900); lvl = true; };
    w.querySelector('[data-k="o"]').onclick = () => { gerak(V.slice(), V0, x => { V = x; draw(); }, 700, () => { V = V0.slice(); draw(); }); lvl = false; };
    draw(); msg(m, en ? 'Drag a bar, or press <b>Level out</b> to share the total equally.' : 'Seret palang, atau tekan <b>Ratakan</b> untuk membahagikan jumlah sama rata.');
    cubaK(ctx, [{ l: `${en ? 'Mean' : 'Min'} = RM`, a: 360 }], { at: 'fig' });
  };

  /* ===== 8 Contoh 8: neraca – plot titik diimbangkan pada titik tumpu ===== */
  L[K + 8] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    svg.setAttribute('viewBox', '0 210 500 260'); noSwipe(svg); svg.style.touchAction = 'none';
    const NS = 'http://www.w3.org/2000/svg', beam = document.createElementNS(NS, 'g');
    const title = [...svg.querySelectorAll('text')].find(x => +x.getAttribute('y') > 440);
    [...svg.childNodes].filter(n => n !== title).forEach(n => beam.appendChild(n)); svg.insertBefore(beam, title || null);
    beam.style.transition = 'transform .45s ease'; beam.style.transformBox = 'view-box';
    const piv = document.createElementNS(NS, 'g'); svg.appendChild(piv);
    const X = v => 70 + 60 * v, F = [2, 3, 4, 6, 4, 3, 2];
    let p = null;
    const w = el(`<div class="lv"><div class="kc-row"><button type="button" class="lv-btn" data-k="n">⚖ ${en ? 'Place the pivot' : 'Letak titik tumpu'}</button><button type="button" class="lv-btn" data-k="c">▶ ${en ? 'Find balance point' : 'Cari titik imbang'}</button></div><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const m = w.querySelector('.kc-msg');
    const draw = () => {
      if (p == null) { piv.innerHTML = ''; beam.style.transform = ''; return; }
      const T = F.reduce((s, f, i) => s + f * (i - p), 0), ang = Math.max(-9, Math.min(9, T * 0.35));
      beam.style.transformOrigin = `${X(p)}px 400px`; beam.style.transform = `rotate(${Math.abs(T) < 0.05 ? 0 : ang}deg)`;
      piv.innerHTML = ctx.th(`<path d="M${X(p)},402 L${X(p) - 16},432 L${X(p) + 16},432 Z" fill="${C.am}" fill-opacity=".85" stroke="${C.am}" stroke-width="2" style="cursor:ew-resize"/>`);
      msg(m, Math.abs(T) < 0.05 ? `${en ? 'Balanced at' : 'Seimbang pada'} ${num(p, 1)} → <b>${en ? 'mean' : 'min'} = ${fr('72', '24')} = 3</b>` : `${en ? 'Pivot' : 'Titik tumpu'} = ${num(p, 1)} → ${T > 0 ? (en ? 'tips to the right' : 'condong ke kanan') : (en ? 'tips to the left' : 'condong ke kiri')}`, Math.abs(T) < 0.05 ? 'ok' : '');
    };
    let drag = false;
    svg.addEventListener('pointerdown', e => { if (p == null) return; drag = true; svg.setPointerCapture(e.pointerId); move(e); });
    const move = e => { if (!drag) return; const q = svgPt(svg, e); let v = Math.round((q.x - 70) / 60 * 10) / 10; v = Math.max(0, Math.min(6, v)); if (Math.abs(v - 3) < 0.15) v = 3; p = v; draw(); };
    svg.addEventListener('pointermove', move); svg.addEventListener('pointerup', () => { drag = false; });
    w.querySelector('[data-k="n"]').onclick = () => { p = 1; draw(); };
    w.querySelector('[data-k="c"]').onclick = () => { const a = p == null ? 0 : p; tween(1400, k => { p = Math.round((a + (3 - a) * k) * 10) / 10; draw(); }); };
    msg(m, en ? 'Place a pivot under the dot plot and drag it until the plot balances.' : 'Letak titik tumpu di bawah plot titik dan seret sehingga plot seimbang.');
    cubaK(ctx, [{ l: `${en ? 'Mean' : 'Min'} =`, a: 3 }], { at: 'fig' });
  };

  /* ===== 9 Contoh 9: hasil darab data × kekerapan langkah demi langkah ===== */
  L[K + 9] = ctx => {
    const en = ctx.en, tF = ctx.fig.querySelector('table'), tT = ctx.txt.querySelector('table'); if (!tF) return;
    const rows = [...tF.tBodies[0].rows], X = [1, 2, 3, 4, 5], F = [3, 5, 10, 8, 4];
    const w = el(`<div class="lv"><div class="kc-row" style="flex-wrap:nowrap"><button type="button" class="lv-btn" data-k style="flex:none">▶ ${en ? 'Multiply & add' : 'Darab & tambah'}</button><p class="kc-msg" style="flex:1;text-align:left"></p></div></div>`);
    ctx.fig.appendChild(w);
    const m = w.querySelector('.kc-msg'); let run = 0;
    const hl = i => { rows.forEach((r, k) => r.classList.toggle('kc-hl', k === i)); if (tT) [...tT.rows].forEach(tr => [...tr.cells].forEach((c, j) => c.classList.toggle('kc-hl', j === i + 1))); };
    const show = i => { const S = X.slice(0, i + 1).map((x, k) => x * F[k]); hl(i); msg(m, `${i + 1 < 5 ? '' : ''}${X[i]} × ${F[i]} = ${X[i] * F[i]} &nbsp;→&nbsp; Σ = ${S.join(' + ')} = <b>${S.reduce((a, b) => a + b, 0)}</b>`); };
    rows.slice(0, 5).forEach((r, i) => { r.classList.add('kc-tap'); r.onclick = () => { run++; show(i); }; });
    w.querySelector('[data-k]').onclick = () => {
      const r = ++run; let i = 0;
      const st = () => { if (r !== run) return; if (i < 5) { show(i++); later(900, st); } else { hl(-1); if (rows[5]) rows[5].classList.add('kc-hl2'); msg(m, `${en ? 'Mean' : 'Min'} = ${fr(95, 30)} = <b>3.17 ${en ? 'hours' : 'jam'}</b>`, 'ok'); later(2200, () => rows[5] && rows[5].classList.remove('kc-hl2')); } };
      st();
    };
    msg(m, en ? 'Tap a row, or press ▶ to build the sum step by step.' : 'Ketik satu baris, atau tekan ▶ untuk membina hasil tambah langkah demi langkah.');
    cubaK(ctx, [{ l: `${en ? 'Mean' : 'Min'} =`, a: 3.17, u: en ? ' hours' : ' jam' }], { at: 'fig' });
  };

  /* ===== 10 Contoh 10: nilai ekstrem menarik min, median kekal ===== */
  L[K + 10] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    svg.setAttribute('viewBox', '0 132 500 180');
    const txts = [...svg.querySelectorAll('text')], dot = [...svg.querySelectorAll('circle')].find(c => c.getAttribute('cx') === '440');
    const lab = txts.find(x => x.getAttribute('x') === '440.0' && x.getAttribute('y') === '220.0'), tag = txts.find(x => x.getAttribute('y') === '150.0');
    const dash = [...svg.querySelectorAll('line')].find(l => l.getAttribute('stroke-dasharray'));
    const NS = 'http://www.w3.org/2000/svg', mk = document.createElementNS(NS, 'g'); svg.appendChild(mk);
    const base = [4, 5, 6, 6, 7, 8];
    const w = el(`<div class="lv"><div class="kc-row"><label>${en ? 'Last value' : 'Nilai terakhir'} <input type="range" class="kc-rg" min="9" max="40" value="25"></label><b class="lv-n">25</b></div><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const rg = w.querySelector('input'), out = w.querySelector('.lv-n'), m = w.querySelector('.kc-msg');
    const X = v => 60 + (v - 4) * 60;
    const draw = () => {
      const v = +rg.value, all = base.concat(v), mu = mean(all), md = median(all); out.textContent = v;
      const near = v <= 10, x = near ? X(v) : 440;
      dot.setAttribute('cx', x); if (lab) { lab.setAttribute('x', x); lab.textContent = v; }
      if (tag) tag.style.visibility = near ? 'hidden' : ''; if (dash) dash.setAttribute('stroke-dasharray', near ? '' : '6 5');
      mk.innerHTML = ctx.th(`<path d="M${X(md)},232 l-7,11 h14 Z" fill="${C.pk}"/>` + TX(X(md), 255, `median ${num(md)}`, C.pk, 13, 800) + `<path d="M${X(mu)},232 l-7,11 h14 Z" fill="${C.gr}"/>` + TX(X(mu), 272, `${en ? 'mean' : 'min'} ${num(mu)}`, C.gr, 13, 800));
      msg(m, `${en ? 'Mean' : 'Min'} = ${fr(base.reduce((a, b) => a + b, 0) + v, 7)} = <b>${num(mu)}</b> &nbsp;·&nbsp; Median = <b>${num(md)}</b>`);
    };
    rg.oninput = draw; draw();
    cubaK(ctx, [{ l: en ? 'Extreme value =' : 'Nilai ekstrem =', a: 25 }], { at: 'fig' });
  };

  /* ===== 11 Contoh 11: seret nilai −8 ===== */
  L[K + 11] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    svg.setAttribute('viewBox', '0 150 500 140'); noSwipe(svg); svg.style.touchAction = 'none';
    const dot = [...svg.querySelectorAll('circle')].find(c => c.getAttribute('cx') === '60'), tag = [...svg.querySelectorAll('text')].find(x => x.getAttribute('y') === '170.0');
    const NS = 'http://www.w3.org/2000/svg', mk = document.createElementNS(NS, 'g'); svg.appendChild(mk);
    const base = [1, 2, 3, 4, 4, 6], X = v => 276 + 27 * v;
    const w = el(`<div class="lv"><div class="kc-row"><label>${en ? 'Smallest value' : 'Nilai terkecil'} <input type="range" class="kc-rg" min="-8" max="0" value="-8"></label><b class="lv-n">−8</b></div><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const rg = w.querySelector('input'), out = w.querySelector('.lv-n'), m = w.querySelector('.kc-msg');
    const draw = () => {
      const v = +rg.value, all = [v].concat(base), mu = mean(all), md = median(all); out.textContent = num(v);
      dot.setAttribute('cx', X(v)); if (tag) { tag.setAttribute('x', X(v)); tag.style.visibility = v <= -6 ? '' : 'hidden'; }
      mk.innerHTML = ctx.th(`<path d="M${X(md)},256 l-7,11 h14 Z" fill="${C.pk}"/>` + TX(X(md), 279, `median ${num(md)}`, C.pk, 13, 800) + `<path d="M${X(mu)},256 l-7,11 h14 Z" fill="${C.gr}"/>` + TX(X(mu), 279, `${en ? 'mean' : 'min'} ${num(mu)}`, C.gr, 13, 800, X(mu) < X(md) - 20 ? 'end' : 'start'));
      msg(m, `${en ? 'Mean' : 'Min'} = ${fr(num(base.reduce((a, b) => a + b, 0) + v), 7)} = <b>${num(mu)}</b> &nbsp;·&nbsp; Median = <b>${num(md)}</b>`);
    };
    dot.style.cursor = 'ew-resize'; let drag = false;
    dot.addEventListener('pointerdown', e => { drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
    svg.addEventListener('pointermove', e => { if (!drag) return; const q = svgPt(svg, e); rg.value = Math.max(-8, Math.min(0, Math.round((q.x - 276) / 27))); draw(); });
    svg.addEventListener('pointerup', () => { drag = false; });
    rg.oninput = draw; draw();
    cubaK(ctx, [{ l: en ? 'Extreme value =' : 'Nilai ekstrem =', a: -8 }], { at: 'fig' });
  };

  /* ===== 12 Contoh 12: RM7 → RM37 ===== */
  L[K + 12] = ctx => {
    const en = ctx.en;
    const w = el(`<div class="lv"><svg class="lv-svg" style="max-height:none" role="img" aria-label="${en ? 'Dot plot of pocket money' : 'Plot titik wang saku'}"></svg>
      <div class="kc-row"><label>${en ? 'Last value' : 'Nilai terakhir'} RM<input type="range" class="kc-rg" min="7" max="40" value="7" style="width:clamp(100px,10vw,180px)"></label><b class="lv-n">7</b><button type="button" class="lv-btn" data-k>RM7 → RM37</button></div></div>`);
    ctx.fig.appendChild(w);
    const rg = w.querySelector('input'), out = w.querySelector('.lv-n');
    const draw = titik(ctx, w.querySelector('svg'), { a: 0, b: 40, step: 5, H: 94, lab: v => 'RM' + num(v), tick: v => num(v), r: 6 });
    const go = () => { const v = +rg.value; out.textContent = v; draw([2, 5, 5, 6, v], { col: [0, 0, 0, 0, v > 7 ? C.pk : 0] }); };
    rg.oninput = go;
    w.querySelector('[data-k]').onclick = () => { const a = +rg.value; tween(1100, k => { rg.value = Math.round(a + (37 - a) * k); go(); }); };
    go();
    cubaK(ctx, [{ l: `1. ${en ? 'Mean' : 'Min'} = RM`, a: 5 }, { l: `2. ${en ? 'Mean' : 'Min'} = RM`, a: 11 }], { at: 'fig' });
  };

  /* ====================================================================================
     12.1.2 Kesan Perubahan Data
     ==================================================================================== */

  /* ===== 13 Konsep: n, n + 1, n × 2 ===== */
  L[K + 13] = ctx => {
    const en = ctx.en, tb = ctx.txt.querySelector('table'), rows = tb ? [...tb.tBodies[0].rows] : [];
    const D = [[2, 3, 3, 5, 7], [3, 4, 4, 6, 8], [4, 6, 6, 10, 14]];
    const w = el(`<div class="lv"><div class="kc-row"><button type="button" class="lv-btn on" data-k="0"><i>n</i></button><button type="button" class="lv-btn" data-k="1"><i>n</i> + 1</button><button type="button" class="lv-btn" data-k="2"><i>n</i> × 2</button></div><svg class="lv-svg" style="max-height:none"></svg></div>`);
    if (tb) tb.closest('.sl-table').after(w); else ctx.txt.appendChild(w);
    const draw = titik(ctx, w.querySelector('svg'), { a: 0, b: 15, step: 1, H: 98, r: 6.5 });
    let cur = D[0];
    const go = k => { w.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('on', +b.dataset.k === k)); rows.forEach((r, i) => r.classList.toggle('kc-hl', i === k)); gerak(cur, D[k], v => draw(v, { names: ['A', 'B', 'C', 'D', 'E'] }), 700); cur = D[k]; };
    w.querySelectorAll('[data-k]').forEach(b => b.onclick = () => go(+b.dataset.k));
    rows.forEach((r, i) => { r.classList.add('kc-tap'); r.addEventListener('click', () => go(i)); });
    draw(cur, { names: ['A', 'B', 'C', 'D', 'E'] });
  };

  /* ===== 14 Contoh 13: ketik (a) / (b)(i) / (b)(ii) → kad harga berubah secara seragam ===== */
  L[K + 14] = ctx => {
    const en = ctx.en, D = [[2, 3, 4, 4, 7], [4, 5, 6, 6, 9], [6, 9, 12, 12, 21]];
    const SRC = [ctx.txt.querySelector('b'), ...[...ctx.fig.querySelectorAll('b')].slice(0, 2)];
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 40" style="max-height:none" role="img" aria-label="${en ? 'Prices of the stationery' : 'Harga alat tulis'}"></svg></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'); let cur = D[0];
    const NM = en ? ['Mean', 'Median', 'Mode'] : ['Min', 'Median', 'Mod'];
    const draw = (v, k) => {
      let h = '';
      v.forEach((x, i) => { const X = 2 + i * 56; h += `<rect x="${X}" y="4" width="50" height="32" rx="8" fill="${[C.tr, C.gr, C.pu][k]}26" stroke="${[C.tr, C.gr, C.pu][k]}" stroke-width="2"/>` + TX(X + 25, 21, 'RM' + num(x, 0), C.tx, 14, 800); });
      const mo = modes(v.map(Math.round));
      [`${NM[0]} = RM${num(mean(v), 1)}`, `${NM[1]} = RM${num(median(v), 1)}`, `${NM[2]} = RM${mo.length ? mo.join(', ') : '–'}`].forEach((q, i) => { h += TX(296, 7 + i * 13, q, [C.gr, C.pk, C.am][i], 12, 800, 'start'); });
      svg.innerHTML = ctx.th(h);
    };
    const go = k => { SRC.forEach((e, i) => e && e.classList.toggle('on', i === k)); const a = cur; gerak(a, D[k], v => draw(v, k), 700, () => draw(D[k], k)); cur = D[k]; };
    SRC.forEach((e, i) => { if (!e) return; e.classList.add('kc-src'); e.title = en ? 'Tap to show the data' : 'Ketik untuk papar data'; e.addEventListener('click', () => go(i)); });
    draw(cur, 0); if (SRC[0]) SRC[0].classList.add('on');
    cubaK(ctx, [{ l: `${en ? 'Mean' : 'Min'} (a) =`, a: 4 }, { l: '(i) =', a: 6 }, { l: '(ii) =', a: 12 }], { at: 'fig' });
  };

  /* ===== 15 Contoh 14: +1, +2, +3 (tidak seragam) ===== */
  L[K + 15] = ctx => {
    const en = ctx.en, A = [2, 5, 5], B = [3, 7, 8];
    const w = el(`<div class="lv"><div class="kc-row"><button type="button" class="lv-btn on" data-k="0">(a) ${en ? 'Original' : 'Asal'}</button><button type="button" class="lv-btn" data-k="1">(b) +1, +2, +3</button></div><svg class="lv-svg" style="max-height:none"></svg></div>`);
    ctx.txt.appendChild(w);
    const draw = titik(ctx, w.querySelector('svg'), { a: 0, b: 10, step: 1, H: 96, r: 7 });
    let cur = A;
    const go = k => { w.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('on', +b.dataset.k === k)); const to = k ? B : A; gerak(cur, to, v => draw(v), 800, () => draw(to, k ? { arrows: [] } : {})); cur = to; };
    w.querySelectorAll('[data-k]').forEach(b => b.onclick = () => go(+b.dataset.k));
    draw(cur);
    cubaK(ctx, [{ l: `(a) ${en ? 'Mean' : 'Min'}`, a: 4, w: 3 }, { l: 'Median', a: 5, w: 3 }, { l: `(b) ${en ? 'Mean' : 'Min'}`, a: 6, w: 3 }, { l: 'Median', a: 7, w: 3 }], { at: ctx.txt });
  };

  /* ====================================================================================
     12.1.3 Data Terkumpul
     ==================================================================================== */

  /* ===== 16 Contoh 15: gundalan markah ===== */
  L[K + 16] = ctx => {
    const data = [...ctx.fig.querySelectorAll('div')].find(d => d.children.length === 30 && [...d.children].every(s => s.tagName === 'SPAN'));
    const table = ctx.fig.querySelector('table'); if (!data || !table) return;
    gundal(ctx, { data, table, val: s => +s, cls: v => Math.min(4, Math.floor(v / 20)) });
  };

  /* ===== 17 Contoh 16: gundalan masa bangun ===== */
  L[K + 17] = ctx => {
    const en = ctx.en, data = [...ctx.fig.querySelectorAll('div')].find(d => d.children.length === 20 && [...d.children].every(s => s.tagName === 'SPAN'));
    const table = ctx.fig.querySelector('table'); if (!data || !table) return;
    gundal(ctx, { data, table, val: s => { const [h, mm] = s.split(':').map(Number); return h * 60 + mm; }, cls: v => Math.floor((v - 300) / 30) });
    cubaK(ctx, [{ l: `(a) ${en ? 'Number of pupils' : 'Bilangan murid'} =`, a: 6 }], { at: 'fig' });
  };

  /* ===== 18 Contoh 17: gundalan wang saku → kelas mod ===== */
  L[K + 18] = ctx => {
    const en = ctx.en, data = [...ctx.txt.querySelectorAll('div')].find(d => d.children.length === 30 && [...d.children].every(s => s.tagName === 'SPAN'));
    const table = ctx.fig.querySelector('table'); if (!data || !table) return;
    const g = gundal(ctx, { data, table, val: s => +s, cls: v => Math.max(0, Math.ceil(v / 10) - 1), at: ctx.txt });
    data.after(g);
    const rows = [...table.tBodies[0].rows];
    rows.forEach(r => r.cells[0].addEventListener('click', () => { if (r.classList.contains('kc-target')) return; rows.forEach(x => x.cells[0].classList.toggle('kc-hl', x === r)); }));
  };

  /* ===== 19 Contoh 18 (ketik kelas mod) & Contoh 19 (isi titik tengah dalam jadual) ===== */
  L[K + 19] = ctx => {
    const en = ctx.en, tA = ctx.txt.querySelector('table'), tB = ctx.fig.querySelector('table');
    const w = el(`<div class="lv"><p class="kc-msg" style="font-weight:600"></p></div>`); ctx.fig.appendChild(w);
    const m = w.querySelector('.kc-msg');
    msg(m, en ? 'Try first: tap the modal class · type the midpoints.' : 'Cuba dulu: ketik kelas mod · taip titik tengah.');
    if (tA) {
      const cls = [...tA.rows[0].cells].slice(1), fq = [...tA.rows[1].cells].slice(1), steps = [...ctx.txt.querySelectorAll('.sl-steps li')];
      tA.classList.add('kc-pick'); tA.title = en ? 'Tap the modal class' : 'Ketik kelas mod';
      cls.forEach((c, i) => { c.classList.add('kc-c'); c.onclick = () => {
        const ok = i === 3; cls.forEach(x => x.classList.remove('no')); c.classList.add(ok ? 'ok' : 'no'); fq[i].classList.add(ok ? 'kc-hl2' : 'kc-hl'); if (!ok) later(700, () => fq[i].classList.remove('kc-hl'));
        if (ok) { cls.forEach(x => x.classList.remove('kc-c')); steps.forEach(s => s.classList.remove('hid')); msg(m, `✓ ${en ? 'Modal class' : 'Kelas mod'} = 55 - 59`, 'ok'); }
        else msg(m, en ? `Frequency ${fq[i].textContent} is not the highest.` : `Kekerapan ${fq[i].textContent} bukan yang tertinggi.`, 'no');
      }; });
    }
    if (tB) {
      const rows = [...tB.tBodies[0].rows], mid = [62, 67, 72, 77], got = new Set();
      rows.forEach((r, i) => {
        const c = r.cells[1]; c.style.position = 'relative';
        [r.cells[0], r.cells[2]].forEach(x => x.style.visibility = 'visible');
        const inp = el(`<input class="kc-in" inputmode="decimal" autocomplete="off" aria-label="${en ? 'Midpoint' : 'Titik tengah'} ${r.cells[0].textContent}" placeholder="?">`);
        inp.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)';
        c.appendChild(inp);
        const sync = () => { inp.style.display = r.classList.contains('hid') && !got.has(i) ? '' : 'none'; };
        new MutationObserver(sync).observe(r, { attributes: true, attributeFilter: ['class'] }); sync();
        const chk = () => { const v = parse(inp.value); if (Math.abs(v - mid[i]) < 1e-9) { inp.className = 'kc-in ok'; got.add(i); later(350, () => { r.classList.remove('hid'); sync(); if (got.size === 4) { msg(m, OK(ctx), 'ok'); ctx.revealAll(); } }); } else inp.className = 'kc-in' + (inp.value.trim() ? ' no' : ''); };
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); chk(); } });
        inp.addEventListener('input', () => { if (String(parse(inp.value)).length >= 2) chk(); else inp.className = 'kc-in'; });
      });
    }
  };

  /* ===== 20 Contoh 20: Σf dan Σfx langkah demi langkah + histogram titik tengah ===== */
  L[K + 20] = ctx => {
    const en = ctx.en, tb = ctx.fig.querySelector('table'); if (!tb) return;
    const rows = [...tb.tBodies[0].rows], X = [7, 12, 17, 22, 27, 32], F = [3, 6, 5, 7, 6, 3], LB = [5, 10, 15, 20, 25, 30];
    const w = el(`<div class="lv"><div class="kc-row"><button type="button" class="lv-btn" data-k>▶ ${en ? 'Fill in step by step' : 'Isi langkah demi langkah'}</button></div><svg class="lv-svg" viewBox="0 4 500 88" style="max-height:none"></svg><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), m = w.querySelector('.kc-msg'); let run = 0;
    const Xp = v => 30 + (v - 5) * 14.5, Y = f => 72 - f * 7.5;
    const draw = (upto, showMean) => {
      let h = `<line x1="22" y1="72" x2="480" y2="72" stroke="${C.mu}" stroke-width="2"/>`;
      LB.concat(35).forEach(v => { h += `<line x1="${Xp(v - .5)}" y1="70" x2="${Xp(v - .5)}" y2="76" stroke="${C.mu}" stroke-width="1.5"/>`; });
      X.forEach((x, i) => { const on = i < upto; h += `<rect x="${Xp(LB[i] - .5)}" y="${Y(F[i])}" width="${5 * 14.5}" height="${F[i] * 7.5}" fill="${on ? C.pu : C.dim}" fill-opacity="${on ? .75 : .35}" stroke="#0E1626" stroke-width="1.5"/>` + TX(Xp(x), 84, x, on ? C.pu : C.mu, 11, 700) + (on ? TX(Xp(x), Y(F[i]) - 7, `${F[i]}×${x}`, C.tx, 10, 700) : ''); });
      h += TX(14, 84, 'x', C.mu, 11, 700, 'start', ' font-style="italic"');
      if (showMean) { const xm = 590 / 30; h += `<line x1="${Xp(xm)}" y1="4" x2="${Xp(xm)}" y2="72" stroke="${C.gr}" stroke-width="2.5" stroke-dasharray="5 4"/>` + TX(Xp(xm) + 6, 12, `x̄ = 19.67`, C.gr, 12, 800, 'start'); }
      svg.innerHTML = ctx.th(h);
    };
    const show = i => { rows.forEach((r, k) => r.classList.toggle('kc-hl', k === i)); const sf = F.slice(0, i + 1).reduce((a, b) => a + b, 0), sfx = F.slice(0, i + 1).reduce((a, f, k) => a + f * X[k], 0); msg(m, `<i>x</i> = ${X[i]}, &nbsp;<i>fx</i> = ${F[i]} × ${X[i]} = ${F[i] * X[i]} &nbsp;→&nbsp; ∑<i>f</i> = ${sf}, ∑<i>fx</i> = ${sfx}`); draw(i + 1, false); };
    rows.slice(0, 6).forEach((r, i) => { r.classList.add('kc-tap'); r.onclick = () => { run++; show(i); }; });
    w.querySelector('[data-k]').onclick = () => { const r = ++run; let i = 0; const st = () => { if (r !== run) return; if (i < 6) { show(i++); later(1000, st); } else { rows.forEach(x => x.classList.remove('kc-hl')); draw(6, true); msg(m, `x̄ = ${fr('∑<i>fx</i>', '∑<i>f</i>')} = ${fr(590, 30)} = <b>19.67 cm</b>`, 'ok'); } }; st(); };
    draw(0, false); msg(m, en ? 'Tap a row or press ▶: midpoint, then <i>fx</i>.' : 'Ketik satu baris atau tekan ▶: titik tengah, kemudian <i>fx</i>.');
    cubaK(ctx, [{ l: 'x̄ =', a: 19.67, u: ' cm' }], { at: 'fig' });
  };

  /* ====================================================================================
     12.1.4 Memilih Sukatan
     ==================================================================================== */

  /* ===== 21 Konsep: padankan situasi dengan kad MIN / MEDIAN / MOD ===== */
  L[K + 21] = ctx => {
    const en = ctx.en, box = ctx.fig.firstElementChild; if (!box) return;
    const cards = [...box.children].slice(0, 3); // MIN, MEDIAN, MOD
    const SIT = [
      { l: en ? 'Masses of marbles: 48, 51, 52, 55, 57, 60, 61, 63, 66, 69 g' : 'Berat guli: 48, 51, 52, 55, 57, 60, 61, 63, 66, 69 g', ok: 0, d: [48, 51, 52, 55, 57, 60, 61, 63, 66, 69], a: 45, b: 70, s: 5 },
      { l: en ? 'Drivers’ time: 3, 3, 4, 4, 4, 4, 5, 5, 5, 12 hours' : 'Masa pemandu: 3, 3, 4, 4, 4, 4, 5, 5, 5, 12 jam', ok: 1, d: [3, 3, 4, 4, 4, 4, 5, 5, 5, 12], a: 2, b: 13, s: 1 },
      { l: en ? 'Favourite ice cream flavours (pictograph)' : 'Perisa aiskrim kegemaran (piktograf)', ok: 2 }];
    const w = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}" style="flex-direction:column;align-items:stretch"><b>${en ? 'TRY FIRST: choose a situation, then tap the suitable card' : 'CUBA DULU: pilih situasi, kemudian ketik kad yang sesuai'}</b>
      <div class="kc-row" style="justify-content:flex-start">${SIT.map((s, i) => `<button type="button" class="lv-btn" data-s="${i}" style="text-align:left;line-height:1.25;padding:4px 10px">${i + 1}. ${s.l}</button>`).join('')}</div>
      <p class="kc-msg"></p></div>`);
    ctx.txt.appendChild(w);
    const m = w.querySelector('.kc-msg'); let cur = -1;
    msg(m, en ? 'Which measure is the most suitable?' : 'Sukatan manakah yang paling sesuai?');
    w.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
      cur = +b.dataset.s; w.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', x === b)); cards.forEach(c => c.classList.remove('ok', 'no', 'kc-sel'));
      msg(m, en ? 'Now tap the MEAN, MEDIAN or MODE card.' : 'Sekarang ketik kad MIN, MEDIAN atau MOD.');
    });
    cards.forEach((c, i) => { c.classList.add('kc-card'); c.onclick = () => {
      if (cur < 0) { msg(m, en ? 'Choose a situation first.' : 'Pilih satu situasi dahulu.', 'no'); return; }
      cards.forEach(x => x.classList.remove('ok', 'no')); const ok = i === SIT[cur].ok; c.classList.add(ok ? 'ok' : 'no');
      const why = [en ? 'no extreme value: the mean uses all the data.' : 'tiada nilai ekstrem: min melibatkan keseluruhan data.', en ? '12 is an extreme value: it pulls the mean, not the median.' : '12 ialah nilai ekstrem: ia menarik min, bukan median.', en ? 'categorical data: the favourite item.' : 'data kategori: item kegemaran.'][cur];
      msg(m, ok ? `✓ ${why}` : (en ? 'Not quite. Look at the type of data.' : 'Belum tepat. Lihat jenis data.'), ok ? 'ok' : 'no');
    }; });
  };

  /* ===== 22 Contoh 21: pilih sukatan bagi setiap situasi ===== */
  L[K + 22] = ctx => {
    const en = ctx.en, tb = ctx.txt.querySelector('table'); if (!tb) return;
    const rows = [...tb.tBodies[0].rows], ANS = [0, 2, 0, 1, 2];
    const SL = en ? ['Masses of marbles: 48, 51, 52, 55, 57, 60, 61, 63, 66, 69 g', 'Ice cream flavours favoured (pictograph)', 'Internet time: 1 to 7 hours', 'Drivers’ time: 3, 3, 4, 4, 4, 4, 5, 5, 5, 12 hours', 'Favourite fruits (pie chart)']
      : ['Berat guli: 48, 51, 52, 55, 57, 60, 61, 63, 66, 69 g', 'Perisa aiskrim yang digemari (piktograf)', 'Masa melayari Internet: 1 hingga 7 jam', 'Masa pemandu: 3, 3, 4, 4, 4, 4, 5, 5, 5, 12 jam', 'Buah-buahan kegemaran (carta pai)'];
    const NM = en ? ['Mean', 'Median', 'Mode'] : ['Min', 'Median', 'Mod'];
    const w = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}" style="flex-direction:column;align-items:stretch"><b>${en ? 'TRY FIRST: choose the suitable measure' : 'CUBA DULU: pilih sukatan yang sesuai'}</b>
      <div class="kc-sit">${SL.map((s, i) => `<span>${i + 1}. ${s}</span><span class="kc-ops">${NM.map((n, j) => `<button type="button" class="lv-btn" data-r="${i}" data-j="${j}">${n}</button>`).join('')}</span>`).join('')}</div>
      <svg class="lv-svg" viewBox="0 0 500 96" style="max-height:none"></svg><span class="lv-fb" aria-live="polite"></span></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), fb = w.querySelector('.lv-fb'), done = new Set();
    const plot = i => { const P = i === 3 ? { a: 2, b: 13, s: 1, d: [3, 3, 4, 4, 4, 4, 5, 5, 5, 12] } : { a: 45, b: 70, s: 5, d: [48, 51, 52, 55, 57, 60, 61, 63, 66, 69] }; titik(ctx, svg, { a: P.a, b: P.b, step: P.s, H: 112, r: 5 })(P.d, { show: { min: 1, med: 1 } }); };
    plot(3);
    w.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
      const i = +b.dataset.r, ok = +b.dataset.j === ANS[i];
      w.querySelectorAll(`[data-r="${i}"]`).forEach(x => x.classList.remove('no')); b.classList.add(ok ? 'ok' : 'no');
      if (i === 0 || i === 3) plot(i);
      if (ok) { done.add(i); rows[i] && rows[i].classList.remove('hid'); }
      fb.className = 'lv-fb ' + (ok ? 'ok' : 'no'); fb.textContent = done.size === 5 ? OK(ctx) : ok ? '✓' : (en ? 'Try again.' : 'Cuba lagi.');
      if (done.size === 5) ctx.revealAll();
    });
  };

  /* ===== 23 Contoh 22: ketik mod pada carta palang & carta pai ===== */
  L[K + 23] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    const bars = [...svg.querySelectorAll('rect')].filter(r => Math.abs(+r.getAttribute('height') - 19.5) < .1), secs = [...svg.querySelectorAll('path')].filter(p => /^M250 352/.test(p.getAttribute('d')));
    const VB = [9, 5, 10, 4], VS = [100, 150, 30, 80];
    const NS = 'http://www.w3.org/2000/svg', lay = document.createElementNS(NS, 'g'); svg.appendChild(lay);
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b><span style="font-weight:700">${en ? 'Tap the mode on chart (a) and on chart (c).' : 'Ketik mod pada carta (a) dan carta (c).'}</span><span class="lv-fb" aria-live="polite"></span></div>`);
    ctx.txt.appendChild(box);
    const fb = box.querySelector('.lv-fb'); const ok = { a: false, c: false }; const lab = { a: '', c: '' };
    const draw = () => { lay.innerHTML = ctx.th(lab.a + lab.c); };
    const fin = () => { if (ok.a && ok.c) { fb.className = 'lv-fb ok'; fb.textContent = OK(ctx); ctx.revealAll(); } };
    bars.forEach((b, i) => { b.style.cursor = 'pointer'; b.onclick = () => {
      const g = i === 2; const y = +b.getAttribute('y'), x = 180 + +b.getAttribute('width');
      lab.a = TX(x + 8, y + 10, `${VB[i]} ${en ? 'thousand' : 'ribu'} ${g ? '✓' : '✗'}`, g ? C.gr : C.rd, 13, 800, 'start') + (g ? `<rect x="178" y="${y - 2}" width="${+b.getAttribute('width') + 4}" height="23.5" rx="4" fill="none" stroke="${C.am}" stroke-width="3"/>` : '');
      if (g) ok.a = true; draw(); fb.className = 'lv-fb ' + (g ? 'ok' : 'no'); fb.textContent = g ? '✓' : (en ? 'Not the highest. Try again.' : 'Bukan yang tertinggi. Cuba lagi.'); fin();
    }; });
    secs.forEach((s, i) => { s.style.cursor = 'pointer'; s.onclick = () => {
      const g = i === 1; secs.forEach(x => x.setAttribute('fill-opacity', '.75')); s.setAttribute('fill-opacity', '1');
      lab.c = TX(360, 440, `${VS[i]}° ${g ? (en ? '(largest) ✓' : '(terbesar) ✓') : '✗'}`, g ? C.gr : C.rd, 13, 800, 'start') + (g ? `<path d="${s.getAttribute('d')}" fill="none" stroke="${C.am}" stroke-width="3"/>` : '');
      if (g) ok.c = true; draw(); fb.className = 'lv-fb ' + (g ? 'ok' : 'no'); fb.textContent = g ? '✓' : (en ? 'Not the largest sector. Try again.' : 'Bukan sektor terbesar. Cuba lagi.'); fin();
    }; });
  };

  /* ===== 24 Contoh 23: carta palang komisen ===== */
  L[K + 24] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    shrink(svg, 400);
    const bars = [...svg.querySelectorAll('rect')].filter(r => Math.abs(+r.getAttribute('width') - 40.5) < .2), F = [3, 6, 8, 7, 4, 2], Xv = [40, 41, 42, 43, 44, 45], U = 32;
    const NS = 'http://www.w3.org/2000/svg', lay = document.createElementNS(NS, 'g'); svg.appendChild(lay);
    const w = el(`<div class="lv"><div class="kc-row"><button type="button" class="lv-btn" data-k="p">▶ ${en ? 'Positions' : 'Kedudukan'}</button><button type="button" class="lv-btn" data-k="m">${en ? 'Mean line' : 'Garis min'}</button><button type="button" class="lv-btn" data-k="b">≤ RM42</button></div><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const m = w.querySelector('.kc-msg'); let run = 0;
    const cellsP = []; bars.forEach((b, i) => { for (let q = 0; q < F[i]; q++) cellsP.push([+b.getAttribute('x'), 380 - (q + 1) * U, i]); });
    w.querySelector('[data-k="p"]').onclick = () => {
      const r = ++run; let k = 0, h = '';
      const st = () => { if (r !== run) return; if (k < 30) { const [x, y] = cellsP[k]; h += `<rect x="${x}" y="${y}" width="40.5" height="${U}" fill="none" stroke="#0B1220" stroke-width="1.5"/>` + TX(x + 20.25, y + U / 2 + .5, k + 1, '#0B1220', 12, 800); lay.innerHTML = ctx.th(h); k++; later(90, st); }
        else { lay.innerHTML = ctx.th(h + [14, 15].map(i => `<rect x="${cellsP[i][0] + 1.5}" y="${cellsP[i][1] + 1.5}" width="37.5" height="${U - 3}" rx="3" fill="none" stroke="${C.am}" stroke-width="3"/>`).join('')); msg(m, `n = 30 → ${en ? 'positions 15 and 16' : 'data ke-15 dan ke-16'}: ${fr('42 + 42', 2)} = <b>RM42</b>`, 'ok'); } };
      st();
    };
    w.querySelector('[data-k="m"]').onclick = () => { run++; const xm = 111.7 + (42.3 - 40) * 63.33; lay.innerHTML = ctx.th(`<line x1="${xm}" y1="40" x2="${xm}" y2="380" stroke="${C.gr}" stroke-width="2.5" stroke-dasharray="6 4"/>` + TX(xm + 6, 46, `${en ? 'mean' : 'min'} = RM42.30`, C.gr, 13, 800, 'start', ' paint-order="stroke" stroke="#0E1626" stroke-width="4"')); msg(m, `${en ? 'Mean' : 'Min'} = ${fr(1269, 30)} = <b>RM42.30</b>`, 'ok'); };
    w.querySelector('[data-k="b"]').onclick = () => { run++; lay.innerHTML = ctx.th(bars.slice(0, 3).map(b => `<rect x="${+b.getAttribute('x') - 2}" y="${+b.getAttribute('y') - 2}" width="44.5" height="${+b.getAttribute('height') + 4}" rx="4" fill="none" stroke="${C.am}" stroke-width="3"/>`).join('')); msg(m, `${en ? 'Fraction' : 'Pecahan'} = ${fr('3 + 6 + 8', 30)} = <b>${fr(17, 30)}</b>`, 'ok'); };
    msg(m, en ? 'Press a button to explore the bar chart.' : 'Tekan butang untuk meneroka carta palang.');
    cubaK(ctx, [{ l: `${en ? 'Mean' : 'Min'} = RM`, a: 42.3 }, { l: 'Median = RM', a: 42 }, { l: `${en ? 'Mode' : 'Mod'} = RM`, a: 42 }, { l: `(b)`, f: '17/30', w: 4.6 }], { at: 'fig' });
  };

  /* ===== 25 Contoh 24: gelangsar x ===== */
  L[K + 25] = ctx => {
    const en = ctx.en, tb = ctx.txt.querySelector('table'), xc = tb ? [...tb.querySelectorAll('td')].find(td => td.textContent.trim() === 'x') : null;
    const w = el(`<div class="lv"><div class="kc-row"><label><i>x</i> = <input type="range" class="kc-rg" min="0" max="12" value="0"></label><b class="lv-n">0</b></div><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const rg = w.querySelector('input'), out = w.querySelector('.lv-n'), m = w.querySelector('.kc-msg');
    const go = () => {
      const x = +rg.value; out.textContent = x; if (xc) xc.classList.add('kc-hl');
      const F = [3, 5, x, 6, 7, 4], n = F.reduce((a, b) => a + b, 0), data = []; F.forEach((f, i) => { for (let q = 0; q < f; q++) data.push(i); });
      const mu = (2 * x + 71) / (x + 25), md = median(data), mo = modes(data);
      const okA = x === 3, okB = md === 3, okC = mo.length === 1 && mo[0] === 2;
      msg(m, `${en ? 'Mean' : 'Min'} = ${fr(`2(${x}) + 71`, `${x} + 25`)} = <b style="color:var(${okA ? '--gr' : '--tx'})">${num(mu)}</b> &nbsp;·&nbsp; Median = <b style="color:var(${okB ? '--gr' : '--tx'})">${num(md)}</b> &nbsp;·&nbsp; ${en ? 'Mode' : 'Mod'} = <b style="color:var(${okC ? '--gr' : '--tx'})">${mo.length ? mo.join(en ? ' and ' : ' dan ') : (en ? 'none' : 'tiada')}</b>`);
    };
    rg.oninput = go; go();
    cubaK(ctx, [{ l: '(a) <i>x</i> =', a: 3 }, { l: '(b) <i>x</i> =', a: 8 }, { l: '(c) <i>x</i> =', a: 8 }], { at: ctx.txt });
  };

  /* ===== 26 Contoh 25: skor boling Arif & Daniel (min sama, julat berbeza; isi julat pada rajah) ===== */
  L[K + 26] = ctx => {
    const en = ctx.en, A = [150, 155, 190, 198, 207], D = [230, 228, 90, 240, 112];
    const w = el(`<div class="lv kc-ovl"><svg class="lv-svg" viewBox="0 0 500 56" style="max-height:none" role="img" aria-label="${en ? 'Bowling scores' : 'Skor balingan'}"></svg></div>`);
    ctx.fig.appendChild(w);
    w.style.marginTop = '-3px';
    const svg = w.querySelector('svg'), X = v => 70 + (v - 80) * 1.95, RY = [11, 33];
    let h = `<line x1="62" y1="44" x2="392" y2="44" stroke="${C.mu}" stroke-width="2"/>`;
    for (let v = 80; v <= 240; v += 20) h += `<line x1="${X(v)}" y1="40" x2="${X(v)}" y2="48" stroke="${C.mu}" stroke-width="1.5"/>` + TX(X(v), 53, v, C.mu, 9, 600);
    h += `<line x1="${X(180)}" y1="2" x2="${X(180)}" y2="41" stroke="${C.gr}" stroke-width="2" stroke-dasharray="4 3"/><line x1="2" y1="53" x2="14" y2="53" stroke="${C.gr}" stroke-width="2" stroke-dasharray="4 3"/>` + TX(17, 53, `${en ? 'mean' : 'min'} 180`, C.gr, 9, 800, 'start');
    [[A, C.tr, RY[0], 'Arif'], [D, C.pa, RY[1], 'Daniel']].forEach(([S, col, y, nm]) => {
      h += `<line x1="${X(Math.min(...S))}" y1="${y}" x2="${X(Math.max(...S))}" y2="${y}" stroke="${col}" stroke-width="5" stroke-opacity=".35" stroke-linecap="round"/>`;
      S.forEach(v => { h += `<circle cx="${X(v)}" cy="${y}" r="5.5" fill="${col}"/>`; });
      h += TX(4, y, nm, col, 11, 800, 'start') + TX(400, y, en ? 'range =' : 'julat =', col, 11, 800, 'start');
    });
    h += TX(498, 53, en ? 'TRY FIRST' : 'CUBA DULU', C.am, 9, 800, 'end');
    svg.innerHTML = ctx.th(h);
    const ans = [57, 150], got = new Set();
    ans.forEach((a, i) => {
      const inp = el(`<input class="kc-in" inputmode="decimal" autocomplete="off" placeholder="?" aria-label="${en ? 'Range' : 'Julat'} ${i ? 'Daniel' : 'Arif'}">`);
      inp.style.left = 'auto'; inp.style.right = '1px'; inp.style.transform = 'translateY(-50%)'; inp.style.top = `${(RY[i] / 56) * 100}%`; inp.style.width = '3.2em'; inp.style.minHeight = '0'; inp.style.height = '20px'; inp.style.fontSize = '.9em'; inp.style.borderRadius = '6px';
      w.appendChild(inp);
      const chk = () => { const ok = Math.abs(parse(inp.value) - a) < 1e-9; inp.className = 'kc-in' + (ok ? ' ok' : inp.value.trim() ? ' no' : ''); if (ok) got.add(i); if (got.size === 2) ctx.revealAll(); };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); chk(); } });
      inp.addEventListener('input', () => { if (inp.value.trim().length >= String(a).length) chk(); else inp.className = 'kc-in'; });
    });
  };

  /* ===== 27 Contoh 26: min & median setiap pasukan ===== */
  L[K + 27] = ctx => {
    const en = ctx.en, tb = ctx.fig.querySelector('table'); if (!tb) return;
    const rows = [...tb.tBodies[0].rows], T = rows.map(r => ({ n: r.cells[0].textContent.trim(), v: [...r.cells].slice(1).map(c => +c.textContent) }));
    const COL = [C.tr, C.pa, C.pk];
    const w = el(`<div class="lv"><div class="kc-row"><button type="button" class="lv-btn" data-k="min">${en ? 'Mean' : 'Min'}</button><button type="button" class="lv-btn" data-k="med">Median</button></div><svg class="lv-svg" viewBox="0 0 500 150" style="max-height:none"></svg><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), m = w.querySelector('.kc-msg'), X = v => 70 + (v - 25) * 5.3;
    const draw = k => {
      let h = `<line x1="62" y1="128" x2="480" y2="128" stroke="${C.mu}" stroke-width="2"/>`;
      for (let v = 30; v <= 100; v += 10) h += `<line x1="${X(v)}" y1="124" x2="${X(v)}" y2="132" stroke="${C.mu}" stroke-width="1.5"/>` + TX(X(v), 142, v, C.mu, 10, 600);
      const st = T.map(s => k === 'min' ? mean(s.v) : median(s.v)), best = k ? st.indexOf(Math.max(...st)) : -1;
      T.forEach((s, i) => {
        const y = 22 + i * 38, sv = st[i];
        h += TX(4, y, s.n, COL[i], 12, 800, 'start') + `<line x1="${X(Math.min(...s.v))}" y1="${y}" x2="${X(Math.max(...s.v))}" y2="${y}" stroke="${COL[i]}" stroke-opacity=".3" stroke-width="3"/>`;
        s.v.forEach(v => { h += `<circle cx="${X(v)}" cy="${y}" r="5.5" fill="${COL[i]}"/>`; });
        if (k) h += `<path d="M${X(sv)},${y + 8} l-6,9 h12 Z" fill="${i === best ? C.am : C.gr}"/>` + TX(X(sv), y - 12, num(sv, 1), i === best ? C.am : C.gr, 11, 800);
        rows[i].classList.toggle('kc-hl', i === best);
      });
      svg.innerHTML = ctx.th(h); w.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === k));
      msg(m, !k ? (en ? 'Press Mean or Median to compare the teams.' : 'Tekan Min atau Median untuk membandingkan pasukan.') : `${k === 'min' ? (en ? 'Highest mean' : 'Min tertinggi') : (en ? 'Highest median' : 'Median tertinggi')}: <b>${T[best].n}</b> (${num(st[best], 1)})`);
    };
    w.querySelectorAll('[data-k]').forEach(b => b.onclick = () => draw(b.dataset.k));
    draw('');
    cubaK(ctx, [{ l: `${en ? 'Mean' : 'Min'} ${T[0].n} =`, a: 71.4 }, { l: `${T[1].n} =`, a: 75.4 }, { l: `${T[2].n} =`, a: 68.2 }], { at: 'fig' });
  };

  /* ===== 28 Contoh 26 (sambungan): susun data setiap pasukan → median ===== */
  L[K + 28] = ctx => {
    const en = ctx.en;
    const T = [[en ? 'Kijang' : 'Kijang', [60, 90, 30, 92, 85]], ['Harimau', [52, 88, 68, 84, 85]], ['Seladang', [88, 82, 48, 45, 78]]];
    const w = el(`<div class="lv"><div class="kc-row">${T.map((s, i) => `<button type="button" class="lv-btn${i ? '' : ' on'}" data-s="${i}">${s[0]}</button>`).join('')}<button type="button" class="lv-btn" data-k>▶ Median</button></div><svg class="lv-svg" viewBox="0 0 500 48" style="max-height:none"></svg><p class="kc-msg"></p></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), m = w.querySelector('.kc-msg'); let S, cur = 0;
    const set = k => { cur = k; S = kad(ctx, svg, T[k][1], { y: 6, cw: 60, ch: 36, gap: 14 }); w.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', +x.dataset.s === k)); msg(m, en ? 'Press ▶ to arrange and find the median.' : 'Tekan ▶ untuk menyusun dan mencari median.'); };
    w.querySelectorAll('[data-s]').forEach(b => b.onclick = () => set(+b.dataset.s));
    w.querySelector('[data-k]').onclick = () => { S.reset(); S.pairs(mid => msg(m, `${T[cur][0]}: <b>median = ${mid[0]}</b>`, 'ok')); };
    set(0);
    cubaK(ctx, [{ l: 'Median Kijang =', a: 85 }, { l: 'Harimau =', a: 84 }, { l: 'Seladang =', a: 78 }], { at: 'fig' });
  };

  /* ---------- carta kantin (Januari & Februari): palang boleh diketik ---------- */
  function kantin(ctx, svg) {
    const bars = [...svg.querySelectorAll('rect')].filter(r => Math.abs(+r.getAttribute('width') - 47.4) < .2);
    const names = [...svg.querySelectorAll('text')].filter(x => x.getAttribute('y') === '206.0').map(x => x.textContent);
    const val = b => Math.round(+b.getAttribute('height') / (18.57 / 20) / 10) * 10;
    const NS = 'http://www.w3.org/2000/svg', lay = document.createElementNS(NS, 'g'); svg.appendChild(lay);
    return { bars, names, val, lay, mon: i => i < 5 ? 0 : 1, idx: i => i % 5,
      ring: (list, col) => list.map(i => { const b = bars[i]; return `<rect x="${+b.getAttribute('x') - 2.5}" y="${+b.getAttribute('y') - 2.5}" width="52.4" height="${+b.getAttribute('height') + 5}" rx="4" fill="none" stroke="${col}" stroke-width="3"/>`; }).join(''),
      lbl: i => { const b = bars[i]; return TX(+b.getAttribute('x') + 23.7, +b.getAttribute('y') - 9, val(b), C.tx, 12, 800, 'middle', ' paint-order="stroke" stroke="#0E1626" stroke-width="4"'); } };
  }

  /* ===== 29 Contoh 27: ketik palang, cari mod ===== */
  L[K + 29] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    const Kt = kantin(ctx, svg); if (Kt.bars.length < 10) return;
    let shown = new Set();
    const draw = (extra = '') => { Kt.lay.innerHTML = ctx.th([...shown].map(Kt.lbl).join('') + extra); };
    Kt.bars.forEach((b, i) => { b.style.cursor = 'pointer'; b.onclick = () => { shown.add(i); draw(); }; });
    const ov = el(`<div class="lv lv-bar lv-ov"><button type="button" class="lv-btn">▶ ${en ? 'Find the mode' : 'Cari mod'}</button></div>`);
    ctx.fig.appendChild(ov);
    ov.querySelector('button').onclick = () => { shown = new Set(Kt.bars.map((_, i) => i)); draw(Kt.ring([3, 8], C.am)); };
    pilihK(ctx, [{ q: en ? '(a) Suitable measure:' : '(a) Sukatan yang sesuai:', ops: en ? ['Mean', 'Median', 'Mode'] : ['Min', 'Median', 'Mod'], ok: 2 }]);
  };

  /* ===== 30 Contoh 27 (sambungan): ketik langkah → sorot palang ===== */
  L[K + 30] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    const Kt = kantin(ctx, svg); if (Kt.bars.length < 10) return;
    const all = Kt.bars.map((_, i) => i);
    const lis = [...ctx.txt.querySelectorAll('.sl-steps li')];
    const HL = [() => Kt.ring(all, C.pu), () => Kt.ring([3, 8], C.am) + [3, 8].map(Kt.lbl).join(''), () => Kt.ring([0, 5], C.rd) + [0, 5].map(Kt.lbl).join('')];
    lis.forEach((li, i) => { li.classList.add('kc-tap'); li.addEventListener('click', () => { lis.forEach(x => x.classList.toggle('kc-hl', x === li)); Kt.lay.innerHTML = ctx.th(HL[i]()); }); });
    Kt.bars.forEach((b, i) => { b.style.cursor = 'pointer'; b.onclick = () => { Kt.lay.innerHTML = ctx.th(Kt.lbl(i)); }; });
    pilihK(ctx, [{ q: en ? '(c) Reduce the sales of:' : '(c) Kurangkan jualan:', ops: Kt.names.slice(0, 5), ok: 0 }], { before: ctx.txt.querySelector('.sl-steps') });
  };
})();
