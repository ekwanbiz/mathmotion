'use strict';
/* =================== Bab 11 Transformasi Isometri · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Teks slaid kekal. Rajah contoh dikekalkan dan ditambah
   lapisan interaksi (animasi gelongsor / terbalik / pusing, ketik padanan, Cuba dulu). Rajah definisi / konsep diganti
   dengan penjelajah transformasi yang boleh dimain (grid diambil terus daripada rajah asal; keadaan awal sama).
   Semua warna dilukis dalam palet gelap C.* dan ditukar dengan ctx.th() untuk mod cerah / tema bab. Cetakan kekal statik. */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, fx, rad, el, svgPt, lukisAnim } = window.TMLV;
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- nombor & teks ---------- */
  const nf = v => { const r = Math.round(v * 100) / 100; return (r < 0 ? '−' : '') + String(Math.abs(r)); };
  const pt = (x, y) => `(${nf(x)}, ${nf(y)})`;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const live = n => n && n.isConnected;
  const unit = (n, en) => en ? (Math.abs(n) === 1 ? 'unit' : 'units') : 'unit';
  const gx = (a, en) => a > 0 ? `${a} ${unit(a, en)} ${en ? 'to the right' : 'ke kanan'}` : a < 0 ? `${-a} ${unit(a, en)} ${en ? 'to the left' : 'ke kiri'}` : '';
  const gy = (b, en) => b > 0 ? `${b} ${unit(b, en)} ${en ? 'up' : 'ke atas'}` : b < 0 ? `${-b} ${unit(b, en)} ${en ? 'down' : 'ke bawah'}` : '';
  const gerak = (a, b, en) => [gx(a, en), gy(b, en)].filter(Boolean).join(en ? ' and ' : ' dan ') || (en ? 'no movement' : 'tiada pergerakan');
  const arah = cw => (typeof ARAH === 'function' ? ARAH(cw) : (cw ? 'ikut arah jam' : 'lawan arah jam'));
  const VEC = (ctx, a, b, col = C.gr) => `<span class="vec" style="--c:${ctx.th(col)}">${typeof a === 'number' ? nf(a) : a}<br>${typeof b === 'number' ? nf(b) : b}</span>`;
  const KW = (ctx, s, col) => `<b style="color:${ctx.th(col)}">${s}</b>`;
  const I = s => `<i>${s}</i>`;
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  /* ---------- lukisan (gaya sama dengan rajah asal) ---------- */
  const LB = (x, y, s, col, size = 19, anc = 'middle', ex = '') => `<text x="${fx(x)}" y="${fx(y)}" fill="${col}" font-family="Space Grotesk, sans-serif" font-size="${size}" font-weight="700" text-anchor="${anc}"${ex}>${s}</text>`;
  const TX = (x, y, s, col, size = 15, anc = 'middle', ex = '') => `<text x="${fx(x)}" y="${fx(y)}" fill="${col}" font-family="Inter, sans-serif" font-size="${size}" font-weight="700" text-anchor="${anc}"${ex}>${s}</text>`;
  const LN = (a, b, col, w = 3, dash, ex = '') => `<line x1="${fx(a[0])}" y1="${fx(a[1])}" x2="${fx(b[0])}" y2="${fx(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}${ex}/>`;
  const DOT = (p, col, r = 7, ex = '') => `<circle cx="${fx(p[0])}" cy="${fx(p[1])}" r="${r}" fill="${col}"${ex}/>`;
  const POLY = (P, col, dash, ex = '') => `<polygon points="${P.map(p => `${fx(p[0])},${fx(p[1])}`).join(' ')}" fill="${col}33" stroke="${col}" stroke-width="4" stroke-linejoin="round"${dash ? ' stroke-dasharray="10 7"' : ''}${ex}/>`;
  const HEAD = (a, b, col, w = 3) => {
    const L0 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L0, uy = (b[1] - a[1]) / L0;
    const p1 = [b[0] - 11.7 * ux - 5.7 * uy, b[1] - 11.7 * uy + 5.7 * ux], p2 = [b[0] - 11.7 * ux + 5.7 * uy, b[1] - 11.7 * uy - 5.7 * ux];
    return `<path d="M${fx(p1[0])} ${fx(p1[1])} L${fx(b[0])} ${fx(b[1])} L${fx(p2[0])} ${fx(p2[1])}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  const ARW = (a, b, col, w = 3, dash) => LN(a, b, col, w, dash) + HEAD(a, b, col, w);
  const HIT = (p, k, r = 22) => `<circle class="lv-drag" data-d="${k}" cx="${fx(p[0])}" cy="${fx(p[1])}" r="${r}" fill="#000000" fill-opacity="0"/>`;
  const RING = (p, col, r = 13) => `<circle cx="${fx(p[0])}" cy="${fx(p[1])}" r="${r}" fill="${col}" fill-opacity="0.2" stroke="${col}" stroke-width="1.5" stroke-opacity="0.7"/>`;
  /* lengkok putaran (skrin): pusat c, dari sudut a0 (darjah skrin) sebanyak s darjah (+ = ikut arah jam) */
  function lengkok(c, r, a0, s, col, w = 3) {
    const g = 8 * Math.sign(s), b0 = a0 + g, b1 = a0 + s - g, P = a => [c[0] + r * Math.cos(rad(a)), c[1] + r * Math.sin(rad(a))];
    const p0 = P(b0), p1 = P(b1), big = Math.abs(b1 - b0) > 180 ? 1 : 0, sw = s > 0 ? 1 : 0;
    const tg = [-Math.sin(rad(b1)) * Math.sign(s), Math.cos(rad(b1)) * Math.sign(s)];
    return `<path d="M${fx(p0[0])} ${fx(p0[1])} A${r} ${r} 0 ${big} ${sw} ${fx(p1[0])} ${fx(p1[1])}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>` + HEAD([p1[0] - tg[0] * 20, p1[1] - tg[1] * 20], p1, col, w);
  }

  /* ---------- geometri ---------- */
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const tambah = (P, v, t = 1) => P.map(p => [p[0] + v[0] * t, p[1] + v[1] * t]);
  /* putaran (unit, paksi-y ke atas): s darjah, + = lawan arah jam */
  const putU = (p, c, s) => { const th = rad(s), dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(th) - dy * Math.sin(th), c[1] + dx * Math.sin(th) + dy * Math.cos(th)].map(v => Math.round(v * 1e6) / 1e6); };
  /* putaran (piksel skrin): s darjah, + = ikut arah jam */
  const putS = (p, c, s) => { const th = rad(s), dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(th) - dy * Math.sin(th), c[1] + dx * Math.sin(th) + dy * Math.cos(th)]; };
  /* pantulan "terbalik" berperingkat: t=0 objek, t=1 imej (paksi menegak x=k atau mengufuk y=k) */
  const balikX = (p, k, t = 1) => [k + (p[0] - k) * (1 - 2 * t), p[1]];
  const balikY = (p, k, t = 1) => [p[0], k + (p[1] - k) * (1 - 2 * t)];
  const sama = (A, B) => A.length === B.length && A.every((p, i) => Math.abs(p[0] - B[i][0]) < 1e-6 && Math.abs(p[1] - B[i][1]) < 1e-6);

  /* ---------- grid daripada rajah asal (garisan, paksi, nombor) ---------- */
  function grid(raw) {
    const at = (t, a) => { const m = t.match(new RegExp(' ' + a + '="([^"]*)"')); return m ? m[1] : null; };
    let base = '', vx = [], hy = [], ox = 0, oy = 0;
    (raw.match(/<line\b[^>]*\/>|<text\b[^>]*>[^<]*<\/text>/g) || []).forEach(t => {
      if (t.startsWith('<line')) {
        const st = at(t, 'stroke'), w = at(t, 'stroke-width'), x1 = +at(t, 'x1'), x2 = +at(t, 'x2'), y1 = +at(t, 'y1'), y2 = +at(t, 'y2');
        if (st === '#1E2A40' && w === '1.5') { base += t; if (x1 === x2) vx.push(x1); else hy.push(y1); }
        else if (st === '#94A3B8' && w === '2.5' && !/linecap|dasharray/.test(t) && (x1 === x2 || y1 === y2)) { base += t; if (x1 === x2) ox = x1; else oy = y1; }
      } else if (at(t, 'fill') === '#94A3B8' && (at(t, 'font-size') === '13' || at(t, 'font-style') === 'italic')) base += t;
    });
    vx = [...new Set(vx)].sort((a, b) => a - b); hy = [...new Set(hy)].sort((a, b) => a - b);
    const ux = (vx[vx.length - 1] - vx[0]) / (vx.length - 1), uy = (hy[hy.length - 1] - hy[0]) / (hy.length - 1);
    const x0 = Math.round((vx[0] - ox) / ux), x1 = Math.round((vx[vx.length - 1] - ox) / ux), y0 = Math.round((oy - hy[hy.length - 1]) / uy), y1 = Math.round((oy - hy[0]) / uy);
    const px = x => ox + x * ux, py = y => oy - y * uy, P = p => [px(p[0]), py(p[1])], inv = (X, Y) => [(X - ox) / ux, (oy - Y) / uy];
    const dalam = Q => Q.every(q => q[0] >= x0 - 1e-6 && q[0] <= x1 + 1e-6 && q[1] >= y0 - 1e-6 && q[1] <= y1 + 1e-6);
    const snap = (p, st = 1) => { const q = inv(p.x, p.y); return [clamp(Math.round(q[0] / st) * st, x0, x1), clamp(Math.round(q[1] / st) * st, y0, y1)]; };
    return { base, ox, oy, ux, uy, x0, x1, y0, y1, px, py, P, inv, dalam, snap };
  }

  /* ---------- susun atur ---------- */
  const TINGGI = (sv, mx) => { if (sv && !matchMedia('(max-width:600px)').matches) sv.style.maxHeight = `max(230px, calc(100vh - ${mx}px))`; };
  const bar = html => el(`<div class="lv-bar">${html}</div>`);
  const btn = (t, k, ex = '') => `<button type="button" class="lv-btn" ${k}${ex}>${t}</button>`;
  const togol = (bs, on) => bs.forEach(b => b.classList.toggle('on', b === on));
  /* rajah baharu (ganti rajah asal; grid sama) */
  function pentas(ctx, label, mx = 330) {
    const G = grid(ctx.s.fig);
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 470" role="img" aria-label="${label}"></svg></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'); TINGGI(svg, mx);
    const info = el('<p class="lv-info" style="font-weight:600"></p>');
    return { w, svg, G, info, set: h => { svg.innerHTML = ctx.th(G.base + h); } };
  }
  /* kekalkan rajah asal + lapisan interaksi */
  function wrap(ctx, mx = 330) {
    const svg = ctx.fig.querySelector('svg'); const w = el('<div class="lv"></div>');
    ctx.fig.insertBefore(w, svg); w.appendChild(svg); svg.classList.add('lv-svg'); svg.style.touchAction = 'none'; TINGGI(svg, mx);
    const g = document.createElementNS(NS, 'g'); svg.appendChild(g);
    const info = el('<p class="lv-info" style="font-weight:600"></p>');
    return { w, svg, g, info, put: h => { g.innerHTML = ctx.th(h); } };
  }
  function seret(svg, onMove, onDown, onUp) {
    let d = null;
    svg.addEventListener('pointerdown', e => {
      const c = e.target.closest('[data-d]'); if (!c) return; d = c.dataset.d;
      try { svg.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); if (onDown) onDown(d, svgPt(svg, e));
    });
    svg.addEventListener('pointermove', e => { if (d == null) return; onMove(d, svgPt(svg, e)); });
    const up = () => { if (d != null && onUp) onUp(d); d = null; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  }
  function anim(ms, step, done, guard) {
    const t0 = performance.now();
    const f = now => { if (guard && !live(guard)) return; const t = Math.min(1, (now - t0) / ms); step(ease(t), t); if (t < 1) requestAnimationFrame(f); else if (done) done(); };
    requestAnimationFrame(f);
  }
  const tunggu = (ms, f, guard) => setTimeout(() => { if (!guard || live(guard)) f(); }, ms);

  /* ---------- Cuba dulu ---------- */
  function letak(ctx, box, o) {
    if (o.fig && ctx.fig) {
      ctx.fig.appendChild(box);
      const sv = ctx.fig.querySelector('svg.lv-svg, svg.sl-svg'); if (sv) TINGGI(sv, o.mx || 400);
      return;
    }
    const tgt = [...ctx.txt.children].find(c => /Penyelesaian|Solution/.test(c.textContent) && c.querySelector('.rv, b') && c.textContent.trim().length < 40) || [...ctx.txt.children].find(c => c.classList.contains('rv') || c.querySelector('.rv'));
    if (tgt && !o.akhir) ctx.txt.insertBefore(box, tgt); else ctx.txt.appendChild(box);
  }
  const ada = () => !!document.querySelector('#stage .rv');
  function tunjuk(ctx, box, en, onOk) {
    if (box.querySelector('.lv-show') || !ada()) return;
    const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`);
    s.onclick = () => { ctx.revealAll(); if (onOk) onOk(); }; box.appendChild(s);
  }
  /* isian nombor: tpl HTML dengan @ bagi setiap kotak; ans ikut tertib @ */
  function cubaN(ctx, tpl, ans, o = {}) {
    const en = ctx.en, neg = ans.some(a => a < 0); let i = 0;
    const html = tpl.replace(/@/g, () => { const k = i++; return `<input data-i="${k}" inputmode="${neg ? 'text' : 'decimal'}" autocomplete="off" aria-label="${en ? 'Answer' : 'Jawapan'} ${k + 1}" style="width:${o.w || 3.4}em;min-height:${o.h || 36}px">`; });
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${html}<button type="button" class="lv-btn">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    if (o.rapat) { box.style.padding = '6px 10px'; box.style.gap = '4px 8px'; }
    letak(ctx, box, o);
    const inp = [...box.querySelectorAll('input')], fb = box.querySelector('.lv-fb');
    let cubaan = 0;
    const semak = () => {
      let ok = 0;
      inp.forEach((x, k) => {
        const s = String(x.value).trim().replace(/[−–—]/g, '-').replace(',', '.').replace(/[^\d.\-]/g, '');
        const v = parseFloat(s), a = ans[k], tol = Number.isInteger(a) ? 1e-6 : 0.05;
        const b = s !== '' && isFinite(v) && Math.abs(v - a) <= tol; x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++;
      });
      cubaan++;
      if (ok === inp.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); if (o.onOk) o.onOk(); }
      else { fb.className = 'lv-fb no'; fb.textContent = (inp.length > 1 ? `${ok}/${inp.length} ${en ? 'correct. ' : 'betul. '}` : '') + (en ? 'Try again.' : 'Cuba lagi.'); if (cubaan >= 2) tunjuk(ctx, box, en, o.onOk); }
    };
    box.querySelector('.lv-btn').onclick = semak; inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
    return box;
  }
  /* pilihan butang: rows = [{l, o:[...], a:indeks}] */
  function pilihan(ctx, rows, o = {}) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${rows.map((r, i) => `<span class="lv-bar" style="gap:6px;justify-content:flex-start;${o.inline ? 'margin-right:10px' : 'flex-basis:100%'}" data-r="${i}">${r.l ? `<span style="font-weight:700;min-width:${o.lw || 0}">${r.l}</span>` : ''}${r.o.map((t, j) => `<button type="button" class="lv-btn" data-v="${j}" style="min-height:36px;padding:0 11px">${t}</button>`).join('')}</span>`).join('')}<span class="lv-fb" aria-live="polite"></span></div>`);
    if (o.rapat) { box.style.padding = '6px 10px'; box.style.gap = '4px 8px'; }
    letak(ctx, box, o);
    const pil = rows.map(() => null), fb = box.querySelector('.lv-fb'); let salah = 0, siap = false;
    box.querySelectorAll('[data-r]').forEach(rw => {
      const i = +rw.dataset.r, bs = [...rw.querySelectorAll('button')];
      bs.forEach(b => b.onclick = () => {
        if (siap) return;
        pil[i] = +b.dataset.v; togol(bs, b); bs.forEach(x => { x.style.borderColor = ''; });
        const ok = pil[i] === rows[i].a; b.style.borderColor = ctx.th(ok ? C.gr : C.rd); if (!ok) salah++;
        const semua = pil.every((p, k) => p === rows[k].a);
        fb.className = 'lv-fb ' + (semua ? 'ok' : ok ? '' : 'no');
        fb.textContent = semua ? (en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉') : ok ? (en ? 'Correct.' : 'Betul.') : (en ? 'Try again.' : 'Cuba lagi.');
        if (semua) { siap = true; ctx.revealAll(); if (o.onOk) o.onOk(); }
        else if (salah >= 2) tunjuk(ctx, box, en, o.onOk);
      });
    });
    return box;
  }

  /* =========================================================================================
     PENJELAJAH TRANSLASI (11.1/1, 11.2/1, 11.2/3): ubah vektor dengan butang, seret objek / imej
     c = { label, obj (unit), names, lo (ofset label px), v, ref (titik anak panah), anak ('satu'|'semua'|'komponen'),
           titik (objek satu titik), lw (lebar anak panah), dash, info(fn) }
     ========================================================================================= */
  function exT(ctx, c) {
    const en = ctx.en, S = pentas(ctx, c.label, c.mx || 360), G = S.G;
    const st = { v: c.v.slice(), d: [0, 0], t: null, sepadan: false };
    const b1 = bar(`<span style="font-weight:800"><i>a</i></span>${btn('−', 'data-k="a-"', ' aria-label="a −1"')}<span class="lv-n" data-n="a"></span>${btn('+', 'data-k="a+"', ' aria-label="a +1"')}<span style="font-weight:800;margin-left:6px"><i>b</i></span>${btn('−', 'data-k="b-"', ' aria-label="b −1"')}<span class="lv-n" data-n="b"></span>${btn('+', 'data-k="b+"', ' aria-label="b +1"')}`);
    const b2 = bar(btn(en ? '▶ Translate' : '▶ Translasi', 'data-g') + (c.titik ? '' : btn(en ? 'Matching points' : 'Titik sepadan', 'data-s')) + btn('↻', 'data-r', ` aria-label="${en ? 'Reset' : 'Set semula'}"`));
    b1.append(...b2.children); S.w.append(b1, S.info);
    const obj = () => tambah(c.obj, st.d), img = () => tambah(c.obj, [st.d[0] + st.v[0], st.d[1] + st.v[1]]);
    const ok = (d, v) => G.dalam(tambah(c.obj, d)) && G.dalam(tambah(c.obj, [d[0] + v[0], d[1] + v[1]]));
    const nama = (s, k) => (c.names ? c.names : '').split('').map(x => x + (k ? '′' : '')).join('');
    const draw = () => {
      const O = obj(), Im = st.t == null ? img() : tambah(O, st.v, st.t), Op = O.map(G.P), Ip = Im.map(G.P);
      const lw = c.lw || 3, lc = c.lc || C.tx;
      let h = '';
      if (c.titik) {
        const p = Op[0], q = Ip[0], m = [q[0], p[1]];
        h += DOT(p, C.tr) + LB(p[0] + (c.lo ? c.lo[0][0] : -26), p[1] + (c.lo ? c.lo[0][1] : -8), 'P', C.tr, 20, 'start');
        if (st.v[0]) h += ARW(p, [lerp(p, m, st.t == null ? 1 : Math.min(1, st.t * 2))[0], p[1]], C.tr, 4) + (st.t == null ? TX((p[0] + m[0]) / 2, p[1] - 20.7, (st.v[0] > 0 ? '+' : '') + nf(st.v[0]), C.tr, 18) : '');
        if (st.v[1] && (st.t == null || st.t > .5)) { const e = st.t == null ? q : lerp(m, q, (st.t - .5) * 2); if (Math.abs(e[1] - m[1]) > 13) h += ARW(m, e, C.pa, 4); if (st.t == null) h += TX(m[0] > 430 ? m[0] - 30 : m[0] + 30, (m[1] + q[1]) / 2 + 6.3, (st.v[1] > 0 ? '+' : '') + nf(st.v[1]), C.pa, 18); }
        const qq = st.t == null ? q : (st.t <= .5 ? lerp(p, m, st.t * 2) : lerp(m, q, (st.t - .5) * 2));
        if (st.t != null || st.v[0] || st.v[1]) h += DOT(qq, C.pa) + (st.t == null ? LB(qq[0] + 12, qq[1] + 24 > 440 ? qq[1] - 14 : qq[1] + 24, 'P′', C.pa, 20, 'start') : '');
        h += RING(Op[0], C.tr) + HIT(Op[0], 'o') + (st.t == null ? HIT(Ip[0], 'i') : '');
      } else {
        h += POLY(Op, C.tr, false, ' class="lv-drag" data-d="o"');
        if (st.sepadan || c.anak === 'semua') Op.forEach((p, i) => { if (st.t == null && (st.v[0] || st.v[1])) h += ARW(p, Ip[i], C.tx, c.anak === 'semua' ? 2.5 : 2, '9 7'); });
        h += POLY(Ip, C.pa, true);
        if (c.names) {
          c.names.split('').forEach((n, i) => { h += LB(Op[i][0] + c.lo[i][0], Op[i][1] + c.lo[i][1], n, C.tr); });
          if (st.t == null) c.names.split('').forEach((n, i) => { h += LB(Ip[i][0] + c.lo[i][0], Ip[i][1] + c.lo[i][1], n + '′', C.pa); });
        }
        if (c.anak === 'satu' && !st.sepadan && st.t == null && (st.v[0] || st.v[1])) { const r = G.P([c.ref[0] + st.d[0], c.ref[1] + st.d[1]]), e = G.P([c.ref[0] + st.d[0] + st.v[0] * .9, c.ref[1] + st.d[1] + st.v[1] * .9]); h += ARW(r, e, C.tx, 3, '9 7'); }
        if (st.t == null) h += `<polygon points="${Ip.map(p => `${fx(p[0])},${fx(p[1])}`).join(' ')}" fill="#000000" fill-opacity="0" class="lv-drag" data-d="i"/>`;
      }
      S.set(h);
      b1.querySelector('[data-n="a"]').textContent = nf(st.v[0]); b1.querySelector('[data-n="b"]').textContent = nf(st.v[1]);
      const nm = c.titik ? 'P' : nama(0, 0), nm2 = c.titik ? 'P′' : nama(0, 1);
      S.info.innerHTML = c.info ? c.info(st, en) : `${nm} → ${nm2}: ${gerak(st.v[0], st.v[1], en)}. ${en ? 'Translation vector' : 'Vektor translasi'} ${VEC(ctx, st.v[0], st.v[1])}`;
    };
    b1.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      if (st.t != null) return; const k = b.dataset.k, v = st.v.slice(); v[k[0] === 'a' ? 0 : 1] += k[1] === '+' ? 1 : -1;
      if (ok(st.d, v)) { st.v = v; draw(); }
    });
    b1.querySelector('[data-g]').onclick = () => { if (st.t != null) return; st.t = 0; anim(1500, t => { st.t = t; draw(); }, () => { st.t = null; draw(); }, S.svg); };
    const bs = b1.querySelector('[data-s]'); if (bs) bs.onclick = () => { st.sepadan = !st.sepadan; bs.classList.toggle('on', st.sepadan); draw(); };
    b1.querySelector('[data-r]').onclick = () => { if (st.t != null) return; st.v = c.v.slice(); st.d = [0, 0]; draw(); };
    let g0 = null;
    seret(S.svg, (d, p) => {
      if (st.t != null) return; const q = G.inv(p.x, p.y);
      if (d === 'o') { const nd = [Math.round(q[0] - g0[0]), Math.round(q[1] - g0[1])]; if ((nd[0] !== st.d[0] || nd[1] !== st.d[1]) && ok(nd, st.v)) { st.d = nd; draw(); } }
      else { const nv = [Math.round(q[0] - g0[0]) - st.d[0], Math.round(q[1] - g0[1]) - st.d[1]]; if ((nv[0] !== st.v[0] || nv[1] !== st.v[1]) && ok(st.d, nv)) { st.v = nv; draw(); } }
    }, (d, p) => { const q = G.inv(p.x, p.y); g0 = d === 'o' ? [q[0] - st.d[0], q[1] - st.d[1]] : [q[0] - st.d[0] - st.v[0], q[1] - st.d[1] - st.v[1]]; });
    draw();
    return S;
  }

  /* =================== 11.1 TRANSFORMASI =================== */

  /* 11.1/1 Transformasi: ABCD → A′B′C′D′ (4 ke kanan, 3 ke atas); ubah pergerakan, seret objek */
  L['11.1/1'] = ctx => {
    const en = ctx.en;
    exT(ctx, {
      label: en ? 'Quadrilateral ABCD and its image: change the movement' : 'Sisi empat ABCD dan imejnya: ubah pergerakan',
      obj: [[1, 1], [3, 1], [3, 3], [1, 4]], names: 'ABCD', lo: [[-13.5, 23.5], [13.5, 23.5], [17.3, -6.3], [-10.7, -12.1]],
      v: [4, 3], ref: [2.1, 2.3], anak: 'satu', mx: 405,
      info: (st, en) => `${en ? 'Object' : 'Objek'} ABCD → ${en ? 'image' : 'imej'} A′B′C′D′: ${gerak(st.v[0], st.v[1], en)}.<br><span style="color:var(--mu)">${en ? 'Every point of the object follows the same movement. Drag ABCD or A′B′C′D′.' : 'Setiap titik objek mengikut corak pergerakan yang sama. Seret ABCD atau A′B′C′D′.'}</span>`
    });
  };

  /* 11.1/2 Contoh 1: animasi setiap pasangan + Cuba dulu */
  L['11.1/2'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420);
    const PR = {
      a: { o: [[50, 190], [110, 190], [50, 110]], f: (p, t) => [p[0] + 90 * t, p[1] - 30 * t], ok: 1 },
      b: { o: [[300, 200], [300, 100], [350, 125], [300, 150]], f: (p, t) => balikX(p, 360, t), ok: 1 },
      c: { o: [[50, 400], [100, 400], [100, 350], [50, 350]], m: [[130, 400], [225, 400], [225, 370], [130, 370]], ok: 0 },
      d: { o: [[290, 410], [350, 410], [320, 375], [290, 340]], m: [[380, 410], [450, 410], [440, 340], [390, 350]], ok: 0 }
    };
    const b1 = bar(['a', 'b', 'c', 'd'].map(k => btn(`▶ (${k})`, `data-k="${k}"`)).join(''));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Tap (a)–(d) to watch the object move to its image.' : 'Ketik (a)–(d) untuk melihat objek bergerak ke imejnya.';
    let sibuk = false;
    b1.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      if (sibuk) return; sibuk = true; togol([...b1.children], b); const p = PR[b.dataset.k];
      anim(1600, t => {
        const Q = p.m ? p.o.map((q, i) => lerp(q, p.m[i], t)) : p.o.map(q => p.f(q, t));
        S.put(POLY(Q, C.am, false, ' fill-opacity="0.5"'));
      }, () => {
        sibuk = false;
        S.info.innerHTML = `(${b.dataset.k}) ` + (p.ok ? KW(ctx, en ? 'The shape and size stay the same.' : 'Bentuk dan saiz kekal sama.', C.gr) : KW(ctx, en ? 'The shape changes.' : 'Rupa bentuk berubah.', C.rd));
        tunggu(1300, () => S.put(''), S.svg);
      }, S.svg);
    });
    const T = en ? ['Transformation', 'Not'] : ['Transformasi', 'Bukan'];
    pilihan(ctx, ['a', 'b', 'c', 'd'].map((k, i) => ({ l: `(${k})`, o: T, a: i < 2 ? 0 : 1 })), { fig: 1, mx: 470, rapat: 1, inline: 1 });
  };

  /* 11.1/3 Kekongruenan: tindih B dan C pada A */
  L['11.1/3'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 330);
    const A = [[40, 330], [170, 330], [40, 170]], B = [[230, 200], [390, 200], [230, 330]], Cc = [[330, 120], [395, 120], [330, 40]];
    const b1 = bar(btn(en ? '▶ Place B on A' : '▶ Tindih B pada A', 'data-k="B"') + btn(en ? '▶ Place C on A' : '▶ Tindih C pada A', 'data-k="C"') + btn('↻', 'data-r', ` aria-label="${en ? 'Reset' : 'Set semula'}"`));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Move B and C onto A. Which one fits exactly?' : 'Gerakkan B dan C ke atas A. Yang manakah menepati A dengan tepat?';
    let sibuk = false;
    b1.querySelector('[data-k="B"]').onclick = () => {
      if (sibuk) return; sibuk = true;
      anim(1800, t => { const c0 = lerp(B[0], A[0], t); S.put(POLY(B.map(p => { const q = putS(p, B[0], -90 * t); return [q[0] - B[0][0] + c0[0], q[1] - B[0][1] + c0[1]]; }), C.pa, true)); },
        () => { sibuk = false; S.put(POLY(A, C.gr, false, ' fill-opacity="0.45"')); S.info.innerHTML = KW(ctx, en ? 'B fits A exactly' : 'B menepati A dengan tepat', C.gr) + (en ? ': same shape and same size, only the orientation differs → <b>congruent</b>.' : ': sama bentuk dan sama saiz, hanya orientasi berbeza → <b>kongruen</b>.'); }, S.svg);
    };
    b1.querySelector('[data-k="C"]').onclick = () => {
      if (sibuk) return; sibuk = true;
      anim(1500, t => { const c0 = lerp(Cc[0], A[0], t); S.put(POLY(Cc.map(p => [p[0] - Cc[0][0] + c0[0], p[1] - Cc[0][1] + c0[1]]), C.pk, true)); },
        () => { sibuk = false; S.info.innerHTML = KW(ctx, en ? 'C does not cover A' : 'C tidak menutupi A', C.rd) + (en ? ': same shape but smaller → <b>not congruent</b>.' : ': sama bentuk tetapi lebih kecil → <b>tidak kongruen</b>.'); }, S.svg);
    };
    b1.querySelector('[data-r]').onclick = () => { if (sibuk) return; S.put(''); S.info.innerHTML = en ? 'Move B and C onto A. Which one fits exactly?' : 'Gerakkan B dan C ke atas A. Yang manakah menepati A dengan tepat?'; };
  };

  /* 11.1/4 Contoh 2: ketik bucu untuk melihat padanan, animasi objek → imej, Cuba dulu */
  L['11.1/4'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    const O = [[1, 1], [4, 1], [4, 3], [2, 5]].map(G.P), Im = [[9, 1], [6, 1], [6, 3], [8, 5]].map(G.P), N = 'ABCD', M = 'PQRS';
    const b1 = bar(btn(en ? '▶ Object → image' : '▶ Objek → imej', 'data-g'));
    S.w.append(b1, S.info);
    const asal = en ? 'Tap a vertex of ABCD to see its image.' : 'Ketik bucu ABCD untuk melihat imejnya.';
    S.info.innerHTML = asal;
    const hits = () => O.map((p, i) => HIT(p, 'v' + i, 20)).join('');
    S.put(hits());
    let sibuk = false;
    S.svg.addEventListener('pointerdown', e => {
      const c = e.target.closest('[data-d]'); if (!c || sibuk) return; const i = +c.dataset.d.slice(1);
      S.put(RING(O[i], C.tr, 14) + RING(Im[i], C.pa, 14) + LN(O[i], Im[i], C.mu, 2, '6 6') + hits());
      S.info.innerHTML = en ? `The image of point ${N[i]} is ${KW(ctx, M[i], C.pa)}.` : `Imej bagi titik ${N[i]} ialah ${KW(ctx, M[i], C.pa)}.`;
    });
    b1.querySelector('[data-g]').onclick = () => {
      if (sibuk) return; sibuk = true; const k = G.px(5);
      anim(1700, t => { const Q = O.map(p => balikX(p, k, t)); S.put(POLY(Q, C.am, false, ' fill-opacity="0.45"') + Q.map((q, i) => LB(q[0], q[1] - 12, N[i], C.am, 17)).join('')); },
        () => { sibuk = false; tunggu(900, () => { S.put(hits()); S.info.innerHTML = asal; }, S.svg); S.info.innerHTML = 'A → P, B → Q, C → R, D → S'; }, S.svg);
    };
    pilihan(ctx, [
      { l: en ? '(a) image of C:' : '(a) imej C:', o: ['P', 'Q', 'R', 'S'], a: 2 },
      { l: en ? '(b) image of AB:' : '(b) imej AB:', o: ['PQ', 'QR', 'RS', 'PS'], a: 0 },
      { l: en ? '(c) image of ∠BCD:' : '(c) imej ∠BCD:', o: ['∠PQR', '∠QRS', '∠RSP'], a: 1 }
    ], { fig: 1, mx: 480, rapat: 1 });
  };

  /* 11.1/5 Contoh 3: tindih objek pada imej + Cuba dulu */
  L['11.1/5'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 400);
    const oa = [[50, 300], [120, 300], [50, 200]], ob = [[270, 300], [340, 300], [270, 200]];
    const b1 = bar(btn(en ? '▶ Place (a)' : '▶ Tindih (a)', 'data-k="a"') + btn(en ? '▶ Place (b)' : '▶ Tindih (b)', 'data-k="b"'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Move each object onto its pair.' : 'Gerakkan setiap objek ke atas pasangannya.';
    let sibuk = false;
    b1.querySelector('[data-k="a"]').onclick = () => {
      if (sibuk) return; sibuk = true;
      anim(1300, t => S.put(POLY(oa.map(p => [p[0] + 90 * t, p[1]]), C.am, false, ' fill-opacity="0.5"')),
        () => { sibuk = false; S.info.innerHTML = '(a) ' + KW(ctx, en ? 'Does not cover the image: different size.' : 'Tidak menutupi imej: saiz berbeza.', C.rd); }, S.svg);
    };
    b1.querySelector('[data-k="b"]').onclick = () => {
      if (sibuk) return; sibuk = true;
      anim(1600, t => S.put(POLY(ob.map(p => putS(p, [355, 250], 180 * t)), C.am, false, ' fill-opacity="0.5"')),
        () => { sibuk = false; S.info.innerHTML = '(b) ' + KW(ctx, en ? 'Fits exactly after turning: same size.' : 'Menepati dengan tepat selepas dipusing: saiz sama.', C.gr); }, S.svg);
    };
    const T = en ? ['Congruent', 'Not congruent'] : ['Kongruen', 'Tidak kongruen'];
    pilihan(ctx, [{ l: '(a)', o: T, a: 1 }, { l: '(b)', o: T, a: 0 }], { fig: 1, mx: 415, rapat: 1, inline: 1 });
  };

  /* =================== 11.2 TRANSLASI =================== */

  /* 11.2/1 Translasi: segi tiga, vektor boleh diubah */
  L['11.2/1'] = ctx => {
    const en = ctx.en;
    exT(ctx, {
      label: en ? 'Triangle translated: change the translation vector' : 'Segi tiga ditranslasi: ubah vektor translasi',
      obj: [[1, 1], [3, 1], [1, 4]], v: [5, 2], anak: 'semua', lw: 2.5, mx: 415,
      info: (st, en) => `${gerak(st.v[0], st.v[1], en)} ${VEC(ctx, st.v[0], st.v[1])}<br><span style="color:var(--mu)">${en ? 'All points move in the same direction and the same distance: same shape, size and orientation.' : 'Semua titik bergerak mengikut arah yang sama dan jarak yang sama: bentuk, saiz dan orientasi sama.'}</span>`
    });
  };

  /* 11.2/2 Contoh 4: gelongsor objek ke imej + Cuba dulu */
  L['11.2/2'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 400);
    const oa = [[50, 300], [110, 300], [110, 260], [80, 260], [80, 200], [50, 200]], ob = [[270, 300], [330, 300], [330, 260], [300, 260], [300, 200], [270, 200]];
    const b1 = bar(btn(en ? '▶ Slide (a)' : '▶ Gelongsor (a)', 'data-k="a"') + btn(en ? '▶ Slide (b)' : '▶ Gelongsor (b)', 'data-k="b"'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Slide each object without turning it. Does it land exactly on the image?' : 'Gelongsorkan objek tanpa memusingnya. Adakah ia mendarat tepat pada imej?';
    let sibuk = false;
    const go = (P, v, okk, k) => {
      if (sibuk) return; sibuk = true;
      anim(1500, t => S.put(POLY(tambah(P, v, t), C.am, false, ' fill-opacity="0.5"')), () => {
        sibuk = false; const Q = tambah(P, v);
        S.put(POLY(Q, okk ? C.gr : C.rd, false, ' fill-opacity="0.35"'));
        S.info.innerHTML = `(${k}) ` + (okk ? KW(ctx, en ? 'Lands exactly: same orientation.' : 'Mendarat tepat: orientasi sama.', C.gr) : KW(ctx, en ? 'Does not match: the orientation is different.' : 'Tidak padan: orientasi berbeza.', C.rd));
      }, S.svg);
    };
    b1.querySelector('[data-k="a"]').onclick = () => go(oa, [90, -80], 1, 'a');
    b1.querySelector('[data-k="b"]').onclick = () => go(ob, [110, -40], 0, 'b');
    const T = en ? ['Translation', 'Not'] : ['Translasi', 'Bukan'];
    pilihan(ctx, [{ l: '(a)', o: T, a: 0 }, { l: '(b)', o: T, a: 1 }], { fig: 1, mx: 435, rapat: 1, inline: 1 });
  };

  /* 11.2/3 Vektor translasi: P(1, 5) → P′ dengan vektor (3, −2) */
  L['11.2/3'] = ctx => {
    const en = ctx.en;
    exT(ctx, {
      label: en ? 'Point P translated: change the vector' : 'Titik P ditranslasi: ubah vektor', mx: 390,
      obj: [[1, 5]], v: [3, -2], titik: 1,
      info: (st, en) => `${VEC(ctx, KW(ctx, nf(st.v[0]), C.tr), KW(ctx, nf(st.v[1]), C.pa), C.tx)} ${KW(ctx, I('a'), C.tr)}: ${gx(st.v[0], en) || (en ? 'no horizontal movement' : 'tiada gerakan mengufuk')}; ${KW(ctx, I('b'), C.pa)}: ${gy(st.v[1], en) || (en ? 'no vertical movement' : 'tiada gerakan mencancang')}. <span style="color:var(--mu)">${en ? 'Drag P or P′.' : 'Seret P atau P′.'}</span>`
    });
  };

  /* ---------- titik bergerak unit demi unit (contoh translasi) ---------- */
  function jalan(ctx, S, G, from, v, col, ms, done, ekor = '') {
    const p0 = G.P(from), m = G.P([from[0] + v[0], from[1]]), q = G.P([from[0] + v[0], from[1] + v[1]]);
    const nx = Math.abs(v[0]), ny = Math.abs(v[1]), tot = (nx + ny) || 1;
    anim(ms || 400 * tot + 600, (e, t) => {
      const s = t * tot; let p, h = ekor;
      if (s <= nx) { p = lerp(p0, m, nx ? s / nx : 1); }
      else p = lerp(m, q, ny ? (s - nx) / ny : 1);
      if (nx) h += LN(p0, s <= nx ? p : m, col, 3, '9 7');
      if (ny && s > nx) h += LN(m, p, col, 3, '9 7');
      const kx = Math.min(nx, Math.floor(s + 1e-9)), ky = Math.max(0, Math.min(ny, Math.floor(s - nx + 1e-9)));
      if (nx) h += TX((p0[0] + m[0]) / 2, p0[1] + (v[1] > 0 ? 26 : -14), String(kx), col, 17);
      if (ny && s > nx) h += TX(m[0] + (v[0] < 0 || G.px(from[0] + v[0]) < 120 ? 22 : -22), (m[1] + q[1]) / 2 + 5, String(ky), col, 17);
      h += DOT(p, C.am, 9, ` stroke="${C.tx}" stroke-width="2"`);
      S.put(h);
    }, done, S.svg);
  }

  /* 11.2/4 Contoh 5 */
  L['11.2/4'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const b1 = bar(btn('▶ (a)', 'data-k="a"') + btn('▶ (b)', 'data-k="b"'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Watch P move unit by unit.' : 'Lihat P bergerak unit demi unit.';
    let sibuk = false;
    const go = (v, col, k) => { if (sibuk) return; sibuk = true; S.info.innerHTML = `(${k}) ${gerak(v[0], v[1], en)}`; jalan(ctx, S, G, [1, 1], v, col, 0, () => { sibuk = false; S.info.innerHTML = `(${k}) ${gerak(v[0], v[1], en)} → ${VEC(ctx, v[0], v[1])}`; }); };
    b1.querySelector('[data-k="a"]').onclick = () => go([-3, -2], C.pa, 'a');
    b1.querySelector('[data-k="b"]').onclick = () => go([4, 1], C.pu, 'b');
    cubaN(ctx, `<label>(a) P′(@, @)</label><label>(b) P′(@, @)</label>`, [-2, -1, 5, 2], { fig: 1, mx: 430, rapat: 1 });
  };

  /* 11.2/5 Contoh 6 */
  L['11.2/5'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const b1 = bar(btn(en ? '▶ Move Q' : '▶ Gerakkan Q', 'data-g'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Count the units: left or right first, then up or down.' : 'Kira unit: ke kiri atau ke kanan dahulu, kemudian ke atas atau ke bawah.';
    let sibuk = false;
    b1.querySelector('[data-g]').onclick = () => { if (sibuk) return; sibuk = true; jalan(ctx, S, G, [-2, 1], [4, -3], C.am, 0, () => { sibuk = false; S.info.innerHTML = `Q → Q′: ${gerak(4, -3, en)}.`; }); };
    cubaN(ctx, `<label>${en ? 'Translation' : 'Translasi'} <span class="vec" style="--c:${ctx.th(C.gr)};gap:4px;padding:4px 8px">@@</span></label>`, [4, -3], { fig: 1, mx: 470, rapat: 1 });
  };

  /* 11.2/6 Contoh 7 */
  L['11.2/6'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const b1 = bar(btn(en ? '▶ Translate T' : '▶ Translasi T', 'data-g'));
    S.w.append(b1, S.info);
    S.info.innerHTML = `${VEC(ctx, -6, 3)}: ${gerak(-6, 3, en)}.`;
    let sibuk = false;
    b1.querySelector('[data-g]').onclick = () => { if (sibuk) return; sibuk = true; jalan(ctx, S, G, [4, 2], [-6, 3], C.am, 0, () => { sibuk = false; }); };
    cubaN(ctx, `<label>T′(@, @)</label>`, [-2, 5], { fig: 1, mx: 440, rapat: 1 });
  };

  /* 11.2/7 Contoh 8 */
  L['11.2/7'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const b1 = bar(btn(en ? '▶ Back from A′' : '▶ Undur dari A′', 'data-g'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? `Object = image moved back: ${VEC(ctx, -4, 2)}, i.e. ${gerak(-4, 2, en)}.` : `Objek = imej digerakkan balik: ${VEC(ctx, -4, 2)}, iaitu ${gerak(-4, 2, en)}.`;
    let sibuk = false;
    b1.querySelector('[data-g]').onclick = () => { if (sibuk) return; sibuk = true; jalan(ctx, S, G, [-1, 3], [-4, 2], C.am, 0, () => { sibuk = false; }); };
    cubaN(ctx, `<label>(a) A(@, @)</label><label>(b) A(@, @)</label>`, [-5, 5, 2, 2], { fig: 1, mx: 450, rapat: 1 });
  };

  /* 11.2/8 Contoh 9 */
  L['11.2/8'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const b1 = bar(btn(en ? '▶ Move P' : '▶ Gerakkan P', 'data-g'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Count the units from P to P′.' : 'Kira unit dari P ke P′.';
    let sibuk = false;
    b1.querySelector('[data-g]').onclick = () => { if (sibuk) return; sibuk = true; jalan(ctx, S, G, [1, 7], [3, -4], C.am, 0, () => { sibuk = false; S.info.innerHTML = `P → P′: ${gerak(3, -4, en)}.`; }); };
    cubaN(ctx, `<label>${en ? 'Translation' : 'Translasi'} <span class="vec" style="--c:${ctx.th(C.gr)};gap:4px;padding:4px 8px">@@</span></label>`, [3, -4], { rapat: 1 });
  };

  /* 11.2/9 Contoh 10: buah dam bergerak petak demi petak */
  L['11.2/9'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 440);
    const A = [125, 100], B = [275, 200], Cc = [175, 350];
    const b1 = bar(btn('▶ A → B', 'data-k="ab"') + btn('▶ B → C', 'data-k="bc"'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Count the squares: across first, then up or down.' : 'Kira petak: mengufuk dahulu, kemudian ke atas atau ke bawah.';
    let sibuk = false;
    const go = (p, v, k) => {
      if (sibuk) return; sibuk = true;
      const m = [p[0] + v[0] * 50, p[1]], q = [m[0], p[1] - v[1] * 50], nx = Math.abs(v[0]), ny = Math.abs(v[1]), tot = nx + ny;
      anim(420 * tot + 500, (e, t) => {
        const s = t * tot, c = s <= nx ? lerp(p, m, s / nx) : lerp(m, q, (s - nx) / ny);
        let h = LN(p, s <= nx ? c : m, C.pa, 4, '9 7') + (s > nx ? LN(m, c, C.pa, 4, '9 7') : '');
        h += TX((p[0] + m[0]) / 2, p[1] - 28, String(Math.min(nx, Math.floor(s + 1e-9))), C.pa, 18, 'middle', ` paint-order="stroke" stroke="${C.tx}" stroke-width="4"`);
        if (s > nx) h += TX(m[0] + 30, (m[1] + q[1]) / 2, String(Math.max(0, Math.min(ny, Math.floor(s - nx + 1e-9)))), C.pa, 18, 'middle', ` paint-order="stroke" stroke="${C.tx}" stroke-width="4"`);
        h += `<circle cx="${fx(c[0])}" cy="${fx(c[1])}" r="19" fill="${C.am}" fill-opacity="0.75" stroke="${C.pa}" stroke-width="3"/>`;
        S.put(h);
      }, () => { sibuk = false; S.info.innerHTML = `${k}: ${gerak(v[0], v[1], en)} → ${VEC(ctx, v[0], v[1])}`; tunggu(1600, () => S.put(''), S.svg); }, S.svg);
    };
    b1.querySelector('[data-k="ab"]').onclick = () => go(A, [3, -2], '(a) A → B');
    b1.querySelector('[data-k="bc"]').onclick = () => go(B, [-2, -3], '(b) B → C');
    const V = `<span class="vec" style="--c:${ctx.th(C.gr)};gap:4px;padding:4px 8px">@@</span>`;
    cubaN(ctx, `<label>(a) ${V}</label><label>(b) ${V}</label>`, [3, -2, -2, -3], { fig: 1, mx: 480, rapat: 1 });
  };

  /* =================== 11.3 PANTULAN =================== */

  /* 11.3/1 Pantulan: seret paksi pantulan atau bendera; animasi terbalik; garis penyambung */
  L['11.3/1'] = ctx => {
    const en = ctx.en, S = pentas(ctx, en ? 'Flag reflected in a line: drag the axis or the flag' : 'Bendera dipantulkan pada garis: seret paksi atau bendera', 360), G = S.G;
    const F = [[3, 1], [3, 4], [1, 3.4], [3, 2.8]];
    const st = { k: 4, d: [0, 0], t: null, gp: false };
    const b1 = bar(btn(en ? '▶ Reflect' : '▶ Pantulkan', 'data-g') + btn(en ? 'Joining lines' : 'Garis penyambung', 'data-s') + btn('↻', 'data-r', ` aria-label="${en ? 'Reset' : 'Set semula'}"`));
    S.w.append(b1, S.info);
    const ok = (d, k) => { const O = tambah(F, d); return G.dalam(O) && G.dalam(O.map(p => balikX(p, k))); };
    const draw = () => {
      const O = tambah(F, st.d), Im = O.map(p => balikX(p, st.k, st.t == null ? 1 : st.t)), Op = O.map(G.P), Ip = Im.map(G.P), kx = G.px(st.k);
      let h = '';
      if (st.gp && st.t == null) Op.forEach((p, i) => { h += LN(p, Ip[i], C.mu, 2, '6 6') + DOT([kx, p[1]], C.am, 4); });
      h += LN([kx, G.py(0)], [kx, G.py(6)], C.am, 3.5, '9 7') + TX(kx, 102.5, en ? 'axis of reflection' : 'paksi pantulan', C.am, 15);
      h += POLY(Op, C.tr, false, ' class="lv-drag" data-d="o"') + POLY(Ip, C.pa, true);
      h += LN([kx, G.py(0)], [kx, G.py(6)], '#000000', 26, '', ' stroke-opacity="0" class="lv-drag" data-d="k"');
      S.set(h);
      S.info.innerHTML = en ? `The object and image are on opposite sides of the axis, at the same distance from it. ${st.gp ? 'The axis is the <b>perpendicular bisector</b> of each joining line.' : ''}<br><span style="color:var(--mu)">Drag the axis or the flag.</span>`
        : `Objek dan imej berada pada sebelah bertentangan, sama jarak dari paksi. ${st.gp ? 'Paksi ialah <b>pembahagi dua sama serenjang</b> bagi setiap garis penyambung.' : ''}<br><span style="color:var(--mu)">Seret paksi pantulan atau bendera.</span>`;
    };
    let g0 = null;
    seret(S.svg, (d, p) => {
      if (st.t != null) return; const q = G.inv(p.x, p.y);
      if (d === 'k') { const k = Math.round(q[0] * 2) / 2; if (k !== st.k && ok(st.d, k)) { st.k = k; draw(); } }
      else { const nd = [Math.round(q[0] - g0[0]), Math.round(q[1] - g0[1])]; if ((nd[0] !== st.d[0] || nd[1] !== st.d[1]) && ok(nd, st.k)) { st.d = nd; draw(); } }
    }, (d, p) => { const q = G.inv(p.x, p.y); g0 = [q[0] - st.d[0], q[1] - st.d[1]]; });
    b1.querySelector('[data-g]').onclick = () => { if (st.t != null) return; st.t = 0; anim(1500, t => { st.t = t; draw(); }, () => { st.t = null; draw(); }, S.svg); };
    const bs = b1.querySelector('[data-s]'); bs.onclick = () => { st.gp = !st.gp; bs.classList.toggle('on', st.gp); draw(); };
    b1.querySelector('[data-r]').onclick = () => { if (st.t != null) return; st.k = 4; st.d = [0, 0]; draw(); };
    draw();
  };

  /* 11.3/2 Sifat pantulan: seret A, B atau paksi; jarak serenjang sentiasa sama */
  L['11.3/2'] = ctx => {
    const en = ctx.en, S = pentas(ctx, en ? 'Point A and its image: drag A, B or the axis' : 'Titik A dan imejnya: seret A, B atau paksi', 330), G = S.G;
    const st = { A: [1, 3], B: 5, k: 3 };
    S.w.append(S.info);
    const draw = () => {
      const kx = G.px(st.k), A = st.A, A2 = [2 * st.k - A[0], A[1]], ap = G.P(A), bp = G.P(A2), Bp = G.P([st.k, st.B]), dd = Math.abs(A[0] - st.k);
      let h = LN([kx, G.py(0)], [kx, G.py(6)], C.am, 3.5, '9 7');
      if (dd) {
        h += LN(ap, bp, C.mu, 2, '9 7');
        const kiri = A[0] < st.k, yl = ap[1] + 32.2 > 440 ? ap[1] - 22 : ap[1] + 32.2;
        h += TX((ap[0] + kx) / 2, yl, `${dd} ${unit(dd, en)}`, C.tr, 15) + TX((bp[0] + kx) / 2, yl, `${dd} ${unit(dd, en)}`, C.pa, 15);
        h += DOT(bp, C.pa) + LB(bp[0] + (kiri ? 12 : -12), bp[1] - 8, 'A′', C.pa, 20, kiri ? 'start' : 'end');
        h += DOT(ap, C.tr) + LB(ap[0] + (kiri ? -12 : 12), ap[1] - 8, 'A', C.tr, 20, kiri ? 'end' : 'start');
      } else h += DOT(ap, C.gr) + LB(ap[0] + 12, ap[1] - 8, 'A = A′', C.gr, 20, 'start');
      h += DOT(Bp, C.gr) + LB(Bp[0] + 12, Bp[1] - 8, 'B = B′', C.gr, 20, 'start');
      h += LN([kx, G.py(0)], [kx, G.py(6)], '#000000', 24, '', ' stroke-opacity="0" class="lv-drag" data-d="k"');
      h += RING(Bp, C.gr) + HIT(Bp, 'B') + RING(ap, dd ? C.tr : C.gr) + HIT(ap, 'A');
      S.set(h);
      S.info.innerHTML = (dd ? (en ? `A and A′ are both ${KW(ctx, dd + ' ' + unit(dd, en), C.am)} from the axis, on opposite sides.` : `A dan A′ masing-masing ${KW(ctx, dd + ' unit', C.am)} dari paksi, pada sebelah bertentangan.`)
        : (en ? `A is on the axis: its image is ${KW(ctx, 'A itself', C.gr)}.` : `A pada paksi: imejnya ialah ${KW(ctx, 'A sendiri', C.gr)}.`))
        + `<br><span style="color:var(--mu)">${en ? 'Drag A, B or the axis.' : 'Seret A, B atau paksi.'}</span>`;
    };
    seret(S.svg, (d, p) => {
      const q = G.snap(p);
      if (d === 'A') { if (2 * st.k - q[0] < G.x0 || 2 * st.k - q[0] > G.x1) return; if (q[0] !== st.A[0] || q[1] !== st.A[1]) { st.A = q; draw(); } }
      else if (d === 'B') { if (q[1] !== st.B) { st.B = q[1]; draw(); } }
      else { const k = q[0]; if (k !== st.k && 2 * k - st.A[0] >= G.x0 && 2 * k - st.A[0] <= G.x1) { st.k = k; draw(); } }
    });
    draw();
  };

  /* 11.3/3 Contoh 11: animasi setiap corak + Cuba dulu */
  L['11.3/3'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 400);
    const PR = {
      a: { o: [[85, 300], [85, 180], [45, 200], [85, 225]], f: (p, t) => balikX(p, 98, t), ok: 1 },
      b: { o: [[195, 300], [195, 200], [235, 220], [195, 240]], f: (p, t) => [p[0] + 55 * t, p[1] - 40 * t], ok: 0 },
      c: { o: [[355, 220], [455, 220], [355, 150]], f: (p, t) => balikY(p, 235, t), ok: 1 }
    };
    const b1 = bar(['a', 'b', 'c'].map(k => btn(`▶ (${k})`, `data-k="${k}"`)).join(''));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Watch how each object reaches its image.' : 'Lihat bagaimana setiap objek sampai ke imejnya.';
    let sibuk = false;
    b1.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      if (sibuk) return; sibuk = true; const k = b.dataset.k, p = PR[k];
      anim(1500, t => S.put(POLY(p.o.map(q => p.f(q, t)), C.am, false, ' fill-opacity="0.5"')), () => {
        sibuk = false;
        S.info.innerHTML = `(${k}) ` + (p.ok ? KW(ctx, en ? 'Flipped over the axis: a mirror image, opposite orientation.' : 'Dibalikkan pada paksi: imej cermin, orientasi songsang.', C.gr) : KW(ctx, en ? 'Only slid: same orientation, not a mirror image.' : 'Hanya digelongsor: orientasi sama, bukan imej cermin.', C.rd));
        tunggu(1300, () => S.put(''), S.svg);
      }, S.svg);
    });
    const T = en ? ['Yes', 'No'] : ['Ya', 'Tidak'];
    pilihan(ctx, [{ l: '(a)', o: T, a: 0 }, { l: '(b)', o: T, a: 1 }, { l: '(c)', o: T, a: 0 }], { fig: 1, mx: 430, rapat: 1, inline: 1 });
  };

  /* 11.3/4 Pantulan pada paksi-x dan paksi-y: seret titik */
  L['11.3/4'] = ctx => {
    const en = ctx.en, S = pentas(ctx, en ? 'Point (3, 2) and its images: drag the point' : 'Titik (3, 2) dan imejnya: seret titik', 360), G = S.G;
    const st = { p: [3, 2], an: null, t: 0 };
    const b1 = bar(btn(en ? '▶ In the <i>x</i>-axis' : '▶ Pada paksi-<i>x</i>', 'data-k="x"') + btn(en ? '▶ In the <i>y</i>-axis' : '▶ Pada paksi-<i>y</i>', 'data-k="y"'));
    S.w.append(b1, S.info);
    const lab = (q, s, col) => { const p = G.P(q); return LB(clamp(p[0], 40, 460), q[1] >= 0 ? p[1] - 14 : p[1] + 28, s, col, 20); };
    const draw = () => {
      const [x, y] = st.p, P0 = G.P(st.p), X = [x, -y], Y = [-x, y];
      let h = '';
      if (st.an) {
        const tg = st.an === 'x' ? X : Y, ax = st.an === 'x';
        h += ax ? LN([G.px(G.x0), G.oy], [G.px(G.x1), G.oy], C.am, 5, '', ' stroke-opacity="0.6"') : LN([G.ox, G.py(G.y0)], [G.ox, G.py(G.y1)], C.am, 5, '', ' stroke-opacity="0.6"');
        h += LN(P0, G.P(tg), C.mu, 2, '6 6') + DOT(lerp(P0, G.P(tg), st.t), ax ? C.pa : C.pu, 9);
      }
      h += DOT(G.P(X), C.pa) + lab(X, pt(X[0], X[1]), C.pa) + DOT(G.P(Y), C.pu) + lab(Y, pt(Y[0], Y[1]), C.pu);
      h += DOT(P0, C.tr) + lab(st.p, pt(x, y), C.tr) + RING(P0, C.tr) + HIT(P0, 'p');
      S.set(h);
      S.info.innerHTML = `${KW(ctx, en ? '<i>x</i>-axis' : 'paksi-<i>x</i>', C.pa)}: ${pt(x, y)} → ${pt(x, -y)} &nbsp;·&nbsp; ${KW(ctx, en ? '<i>y</i>-axis' : 'paksi-<i>y</i>', C.pu)}: ${pt(x, y)} → ${pt(-x, y)}<br><span style="color:var(--mu)">${en ? 'Drag the blue point.' : 'Seret titik biru.'}</span>`;
    };
    seret(S.svg, (d, p) => { if (st.an) return; const q = G.snap(p); if (q[0] !== st.p[0] || q[1] !== st.p[1]) { st.p = q; draw(); } });
    b1.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (st.an) return; st.an = b.dataset.k; anim(1300, t => { st.t = t; draw(); }, () => tunggu(500, () => { st.an = null; draw(); }, S.svg), S.svg); });
    draw();
  };

  /* 11.3/5 Contoh 12: ketik baris jadual untuk animasi + Cuba dulu */
  L['11.3/5'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 400), G = grid(ctx.s.fig);
    const R = [[[2, 5], 'x'], [[-4, -1], 'x'], [[2, 5], 'y'], [[-4, -1], 'y']];
    const b1 = bar(R.map((r, i) => btn(`▶ ${i + 1}`, `data-k="${i}"`)).join(''));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Tap a table row (or 1–4) to watch the reflection.' : 'Ketik baris jadual (atau 1–4) untuk melihat pantulan.';
    let sibuk = false;
    const main = i => {
      if (sibuk) return; sibuk = true; const [p, ax] = R[i], q = ax === 'x' ? [p[0], -p[1]] : [-p[0], p[1]], col = ax === 'x' ? C.pa : C.pu;
      togol([...b1.children], b1.children[i]);
      const axis = ax === 'x' ? LN([G.px(G.x0), G.oy], [G.px(G.x1), G.oy], C.am, 5, '', ' stroke-opacity="0.6"') : LN([G.ox, G.py(G.y0)], [G.ox, G.py(G.y1)], C.am, 5, '', ' stroke-opacity="0.6"');
      anim(1400, t => S.put(axis + LN(G.P(p), G.P(q), C.mu, 2, '6 6') + DOT(lerp(G.P(p), G.P(q), t), col, 9, ` stroke="${C.tx}" stroke-width="2"`)), () => {
        sibuk = false; S.info.innerHTML = `${pt(p[0], p[1])} → ${en ? 'reflection in the' : 'pantulan pada paksi-'}${en ? ' ' + I(ax) + '-axis' : I(ax)}`;
        tunggu(1500, () => S.put(''), S.svg);
      }, S.svg);
    };
    b1.querySelectorAll('[data-k]').forEach(b => b.onclick = () => main(+b.dataset.k));
    ctx.txt.querySelectorAll('.sl-table tbody tr').forEach((tr, i) => { tr.style.cursor = 'pointer'; tr.addEventListener('click', () => main(i)); });
    cubaN(ctx, R.map((r, i) => `<label>${i + 1}: (@, @)</label>`).join(''), [2, -5, -4, 1, -2, 5, 4, -1], { akhir: 1, rapat: 1, w: 3 });
  };

  /* 11.3/6 Contoh 13: pantulkan M + garis penyambung + Cuba dulu */
  L['11.3/6'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 400), G = grid(ctx.s.fig);
    const M = [[1, 1], [3, 1], [1, 3]].map(G.P);
    const b1 = bar(btn(en ? '▶ Reflect M' : '▶ Pantulkan M', 'data-g') + btn(en ? 'Joining lines' : 'Garis penyambung', 'data-s'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Where is the axis of reflection?' : 'Di manakah paksi pantulan?';
    let sibuk = false, gp = false;
    const garis = () => gp ? M.map(p => LN(p, balikX(p, G.ox), C.mu, 2, '6 6') + DOT([G.ox, p[1]], C.am, 5)).join('') : '';
    b1.querySelector('[data-g]').onclick = () => {
      if (sibuk) return; sibuk = true;
      anim(1500, t => S.put(garis() + POLY(M.map(p => balikX(p, G.ox, t)), C.am, false, ' fill-opacity="0.5"')), () => { sibuk = false; tunggu(900, () => S.put(garis()), S.svg); }, S.svg);
    };
    const bs = b1.querySelector('[data-s]'); bs.onclick = () => { if (sibuk) return; gp = !gp; bs.classList.toggle('on', gp); S.put(garis()); S.info.innerHTML = gp ? (en ? 'Each joining line is cut in half at right angles by the axis.' : 'Setiap garis penyambung dibahagi dua sama serenjang oleh paksi.') : (en ? 'Where is the axis of reflection?' : 'Di manakah paksi pantulan?'); };
    pilihan(ctx, [{ l: en ? 'Axis of reflection:' : 'Paksi pantulan:', o: en ? ['<i>x</i>-axis', '<i>y</i>-axis'] : ['paksi-<i>x</i>', 'paksi-<i>y</i>'], a: 1 }], { rapat: 1 });
  };

  /* 11.3/7 Contoh 14: lukisan langkah + animasi pantulan + Cuba dulu */
  L['11.3/7'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const T = [[-2, 1], [0, 1], [-2, 4]].map(G.P), N = 'ABC';
    const b1 = bar(btn(en ? '▶ Reflect in LM' : '▶ Pantulkan pada LM', 'data-g'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Each vertex moves straight across LM, to the same distance on the other side.' : 'Setiap bucu bergerak serenjang merentasi LM, ke jarak yang sama di sebelah lagi.';
    let sibuk = false;
    b1.querySelector('[data-g]').onclick = () => {
      if (sibuk) return; sibuk = true; const k = G.px(2);
      anim(1600, t => { const Q = T.map(p => balikX(p, k, t)); S.put(POLY(Q, C.am, false, ' fill-opacity="0.45"') + Q.map((q, i) => LB(q[0], q[1] - 12, N[i], C.am, 16)).join('')); },
        () => { sibuk = false; tunggu(1000, () => S.put(''), S.svg); }, S.svg);
    };
    cubaN(ctx, `<label>A′(@, @)</label><label>C′(@, @)</label>`, [6, 1, 6, 4], { fig: 1, mx: 440, rapat: 1 });
  };

  /* 11.3/8 Contoh 15: uji paksi pantulan (seret) + Cuba dulu */
  L['11.3/8'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 440), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const M = [[2, 0], [4, 0], [2, 1]], Md = [[2, 6], [4, 6], [2, 5]];
    const b1 = bar(btn(en ? 'Test an axis' : 'Uji paksi', 'data-u'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Find the axis that maps M onto M′.' : 'Cari paksi yang memetakan M kepada M′.';
    let k = null;
    const draw = () => {
      if (k == null) { S.put(''); return; }
      const Q = M.map(p => balikY(p, k)), ok = sama([Q[0], Q[1], Q[2]], Md), y = G.py(k), col = ok ? C.gr : C.pu;
      S.put(POLY(Q.map(G.P), col, true, ' fill-opacity="0.4"') + LN([G.px(G.x0), y], [G.px(G.x1), y], col, 3.5, '4 6') + TX(G.px(G.x1) - 30, y - 11, `y = ${nf(k)}`, col, 15)
        + RING([G.px(-3.3), y], col, 14) + LN([G.px(G.x0), y], [G.px(G.x1), y], '#000000', 26, '', ' stroke-opacity="0" class="lv-drag" data-d="k"'));
      S.info.innerHTML = ok ? KW(ctx, en ? `y = ${nf(k)}: the image of M lands exactly on M′ ✓` : `y = ${nf(k)}: imej M menepati M′ ✓`, C.gr) : (en ? `y = ${nf(k)}: the image of M (purple) is not M′. Drag the line.` : `y = ${nf(k)}: imej M (ungu) bukan M′. Seret garis.`);
    };
    b1.querySelector('[data-u]').onclick = e => { k = k == null ? 1 : null; e.currentTarget.classList.toggle('on', k != null); draw(); if (k == null) S.info.innerHTML = en ? 'Find the axis that maps M onto M′.' : 'Cari paksi yang memetakan M kepada M′.'; };
    seret(S.svg, (d, p) => { const q = G.inv(p.x, p.y), nk = clamp(Math.round(q[1] * 2) / 2, 0.5, 6.5); if (nk !== k) { k = nk; draw(); } });
    cubaN(ctx, `<label>${en ? 'Axis' : 'Paksi'}: <i>y</i> = @</label><label>P′(@, @)</label>`, [3, -2, 6], { fig: 1, mx: 470, rapat: 1 });
  };

  /* =========================================================================================
     PENJELAJAH PUTARAN (11.4/1, 11.4/2): sudut 90°/180°/270°, arah, animasi, seret pusat / titik
     ========================================================================================= */
  function exR(ctx, c) {
    const en = ctx.en, S = pentas(ctx, c.label, c.mx || 380), G = S.G;
    const st = { ang: c.ang, cw: c.cw, c: c.ctr.slice(), o: c.obj.map(p => p.slice()), t: null };
    const b1 = bar([90, 180, 270].map(a => btn(a + '°', `data-a="${a}"`)).join('') + btn(arah(true), 'data-w="1"') + btn(arah(false), 'data-w="0"'));
    const b2 = bar(btn(en ? '▶ Rotate' : '▶ Putar', 'data-g') + btn('↻', 'data-r', ` aria-label="${en ? 'Reset' : 'Set semula'}"`));
    S.w.append(b1, b2, S.info);
    const sU = () => st.cw ? -st.ang : st.ang;
    const imej = (o = st.o, cc = st.c) => o.map(p => putU(p, cc, sU()));
    const ok = (o, cc) => G.dalam(o) && G.dalam(o.map(p => putU(p, cc, sU())));
    const draw = () => {
      const Op = st.o.map(G.P), Cp = G.P(st.c), s = sU() * (st.t == null ? 1 : st.t), Im = st.o.map(p => putU(p, st.c, s)), Ip = Im.map(G.P);
      let h = c.lukis(st, { Op, Ip, Cp, G, s, akhir: st.t == null });
      h += RING(Cp, C.am) + (c.dragC ? HIT(Cp, 'c') : '');
      if (c.dragO) h += RING(Op[0], C.tr) + HIT(Op[0], 'o');
      S.set(h);
      [...b1.querySelectorAll('[data-a]')].forEach(b => b.classList.toggle('on', +b.dataset.a === st.ang));
      [...b1.querySelectorAll('[data-w]')].forEach(b => b.classList.toggle('on', !!+b.dataset.w === st.cw));
      S.info.innerHTML = c.info(st, en);
    };
    b1.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (st.t != null) return; const o = st.ang; st.ang = +b.dataset.a; if (!ok(st.o, st.c)) st.ang = o; draw(); });
    b1.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { if (st.t != null) return; const o = st.cw; st.cw = !!+b.dataset.w; if (!ok(st.o, st.c)) st.cw = o; draw(); });
    b2.querySelector('[data-g]').onclick = () => { if (st.t != null) return; st.t = 0; anim(400 + st.ang * 9, t => { st.t = t; draw(); }, () => { st.t = null; draw(); }, S.svg); };
    b2.querySelector('[data-r]').onclick = () => { if (st.t != null) return; st.ang = c.ang; st.cw = c.cw; st.c = c.ctr.slice(); st.o = c.obj.map(p => p.slice()); draw(); };
    seret(S.svg, (d, p) => {
      if (st.t != null) return; const q = G.snap(p);
      if (d === 'c') { if ((q[0] !== st.c[0] || q[1] !== st.c[1]) && ok(st.o, q)) { st.c = q; draw(); } }
      else if (d === 'o') { if ((q[0] !== st.o[0][0] || q[1] !== st.o[0][1]) && (q[0] !== st.c[0] || q[1] !== st.c[1]) && ok([q], st.c)) { st.o = [q]; draw(); } }
    });
    draw();
    return S;
  }
  const sudutS = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
  const jarakS = (dx, dy, en) => { const d2 = dx * dx + dy * dy, r = Math.round(Math.sqrt(d2)); return (r * r === d2 ? String(r) : '√' + d2) + ' ' + (en ? (d2 === 1 ? 'unit' : 'units') : 'unit'); };

  /* 11.4/1 Putaran: segi tiga diputar pada M */
  L['11.4/1'] = ctx => {
    const en = ctx.en;
    exR(ctx, {
      label: en ? 'Triangle rotated about point M: choose the angle and direction' : 'Segi tiga diputar pada titik M: pilih sudut dan arah',
      obj: [[5, 3], [7, 3], [5, 4]], ctr: [4, 3], ang: 90, cw: false, dragC: 1,
      lukis: (st, k) => {
        const { Op, Ip, Cp, s, akhir } = k; let h = '';
        h += POLY(Op, C.tr) + POLY(Ip, C.pa, true);
        if (akhir) {
          h += LN(Cp, Op[1], C.mu, 2, '9 7') + LN(Cp, Ip[1], C.mu, 2, '9 7');
          const a0 = sudutS(Cp, Op[1]), sw = -s, r = 62;
          h += lengkok(Cp, r, a0, sw, C.tx);
          const mid = a0 + sw / 2, lx = Cp[0] + (r + 58) * Math.cos(rad(mid)), ly = Cp[1] + (r + 58) * Math.sin(rad(mid)) + 6;
          h += TX(clamp(lx, 30, 470), clamp(ly, 30, 450), st.ang + '°', C.tx, 16);
        }
        h += DOT(Cp, C.am) + LB(Cp[0] - 26, Cp[1] + 22, 'M', C.am, 20, 'start');
        return h;
      },
      info: (st, en) => `${en ? 'Rotation' : 'Putaran'} ${KW(ctx, st.ang + '°', C.pa)} ${st.ang === 180 ? (en ? '(clockwise or anticlockwise gives the same image)' : '(ikut atau lawan arah jam memberi imej yang sama)') : KW(ctx, arah(st.cw), C.pa)} ${en ? 'about point' : 'pada titik'} M.<br><span style="color:var(--mu)">${en ? 'Drag the centre of rotation M.' : 'Seret pusat putaran M.'}</span>`
    });
  };

  /* 11.4/2 Sifat putaran: OA = OA′ walau di mana A */
  L['11.4/2'] = ctx => {
    const en = ctx.en;
    exR(ctx, {
      label: en ? 'Point A rotated about O: drag A' : 'Titik A diputar pada O: seret A', mx: 380,
      obj: [[6, 2]], ctr: [3, 2], ang: 90, cw: false, dragO: 1,
      lukis: (st, k) => {
        const { Op, Ip, Cp, akhir } = k, a = Op[0], b = Ip[0]; let h = '';
        h += LN(Cp, a, C.tr, 3) + LN(Cp, b, C.pa, 3, '9 7');
        if (akhir) {
          const dx = st.o[0][0] - st.c[0], dy = st.o[0][1] - st.c[1], t = jarakS(dx, dy, en);
          const mA = lerp(Cp, a, .5), mB = lerp(Cp, b, .5);
          const nrm = (p, q, m2) => { const L0 = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; let n = [-(q[1] - p[1]) / L0, (q[0] - p[0]) / L0]; const m = lerp(p, q, .5), dd = n[0] * (m2[0] - m[0]) + n[1] * (m2[1] - m[1]); if (dd > 1 || (Math.abs(dd) <= 1 && n[1] < 0)) n = [-n[0], -n[1]]; return [m[0] + n[0] * (28 + 18 * Math.abs(n[0])), m[1] + n[1] * (28 + 18 * Math.abs(n[0])) + 5]; };
          const lA = nrm(Cp, a, mB), lB = nrm(Cp, b, mA);
          h += TX(clamp(lA[0], 40, 460), lA[1], t, C.tr, 15) + TX(clamp(lB[0], 40, 460), lB[1], t, C.pa, 15);
        }
        h += DOT(Cp, C.am) + LB(Cp[0] - 26, Cp[1] + 22, 'O', C.am, 20, 'start');
        h += DOT(a, C.tr) + LB(a[0] + 10, a[1] + 22, 'A', C.tr, 20, 'start');
        h += DOT(b, C.pa) + (akhir ? LB(b[0] + 12, b[1] - 6, 'A′', C.pa, 20, 'start') : '');
        return h;
      },
      info: (st, en) => `OA = OA′ = ${KW(ctx, jarakS(st.o[0][0] - st.c[0], st.o[0][1] - st.c[1], en), C.am)}. ${en ? 'The centre O does not move.' : 'Pusat O tidak bergerak (titik pegun).'}<br><span style="color:var(--mu)">${en ? 'Drag A, or change the angle and direction.' : 'Seret A, atau ubah sudut dan arah.'}</span>`
    });
  };

  /* putar hantu poligon pada pusat (piksel) dengan jejak lengkok */
  function putarHantu(S, P, c, sw, ms, col, done, ref = 0, tambahan = '') {
    const a0 = sudutS(c, P[ref]), r = Math.hypot(P[ref][0] - c[0], P[ref][1] - c[1]);
    anim(ms, t => {
      const Q = P.map(p => putS(p, c, sw * t));
      let h = tambahan + LN(c, Q[ref], C.am, 2.5, '6 6');
      if (Math.abs(sw * t) > 3) { const p0 = [c[0] + r * Math.cos(rad(a0)), c[1] + r * Math.sin(rad(a0))], p1 = Q[ref]; h += `<path d="M${fx(p0[0])} ${fx(p0[1])} A${fx(r)} ${fx(r)} 0 ${Math.abs(sw * t) > 180 ? 1 : 0} ${sw > 0 ? 1 : 0} ${fx(p1[0])} ${fx(p1[1])}" fill="none" stroke="${C.am}" stroke-width="2" stroke-dasharray="3 6"/>`; }
      h += P.length > 1 ? POLY(Q, col, false, ' fill-opacity="0.45"') : DOT(Q[0], col, 9, ` stroke="${C.tx}" stroke-width="2"`);
      S.put(h + DOT(c, C.am, 7));
    }, done, S.svg);
  }

  /* 11.4/3 Contoh 16 */
  L['11.4/3'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    const T = [[3, 1], [5, 1], [3, 2]].map(G.P), Tc = G.P([2, 1]);
    const b1 = bar(btn(en ? '▶ Rotate (tracing paper)' : '▶ Putar (kertas surih)', 'data-g'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'State the centre, angle and direction.' : 'Nyatakan pusat, sudut dan arah.';
    let sibuk = false;
    b1.querySelector('[data-g]').onclick = () => { if (sibuk) return; sibuk = true; putarHantu(S, T, Tc, 90, 1800, C.am, () => { sibuk = false; tunggu(1200, () => S.put(''), S.svg); }); };
    pilihan(ctx, [
      { l: en ? 'Centre:' : 'Pusat:', o: ['A', 'T', 'B′'], a: 1 },
      { l: en ? 'Angle:' : 'Sudut:', o: ['90°', '180°', '270°'], a: 0 },
      { l: en ? 'Direction:' : 'Arah:', o: [arah(true), arah(false)], a: 0 }
    ], { fig: 1, mx: 480, rapat: 1 });
  };

  /* 11.4/4 Contoh 17 */
  L['11.4/4'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const T = [[4, 1], [6, 1], [4, 3]].map(G.P), M = G.P([2, 1]);
    const b1 = bar(btn(en ? '▶ Rotate (tracing paper)' : '▶ Putar (kertas surih)', 'data-g'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? `90° ${arah(false)} about M.` : `90° ${arah(false)} pada titik M.`;
    let sibuk = false;
    b1.querySelector('[data-g]').onclick = () => { if (sibuk) return; sibuk = true; putarHantu(S, T, M, -90, 1800, C.am, () => { sibuk = false; tunggu(1200, () => S.put(''), S.svg); }); };
    cubaN(ctx, `<label>P′(@, @)</label><label>R′(@, @)</label>`, [2, 3, 0, 3], { fig: 1, mx: 440, rapat: 1 });
  };

  /* Cuba dulu: ketik titik grid */
  function ketikCuba(ctx, S, G, tg, nama) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}" style="padding:6px 10px;gap:4px 8px"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b><span style="font-weight:700">${en ? `Tap the diagram to mark ${nama}.` : `Ketik pada rajah untuk menandakan ${nama}.`}</span><span class="lv-fb" aria-live="polite"></span></div>`);
    letak(ctx, box, { fig: 1, mx: 440 });
    const fb = box.querySelector('.lv-fb'); let n = 0, siap = false;
    S.svg.addEventListener('pointerdown', e => {
      if (siap || e.target.closest('[data-d]')) return; const q = G.snap(svgPt(S.svg, e)), ok = q[0] === tg[0] && q[1] === tg[1];
      S.put(RING(G.P(q), ok ? C.gr : C.rd, 12) + DOT(G.P(q), ok ? C.gr : C.rd, 6)); n++;
      if (ok) { siap = true; fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); tunggu(1200, () => S.put(''), S.svg); }
      else { fb.className = 'lv-fb no'; fb.textContent = en ? 'Try again.' : 'Cuba lagi.'; if (n >= 2) tunjuk(ctx, box, en); }
    });
  }

  /* 11.4/5 Contoh 18 */
  L['11.4/5'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const b1 = bar(btn(en ? '▶ Rotate Q′ 180°' : '▶ Putar Q′ 180°', 'data-g'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Under a 180° rotation, M is the midpoint of QQ′.' : 'Bagi putaran 180°, M ialah titik tengah QQ′.';
    let sibuk = false;
    b1.querySelector('[data-g]').onclick = () => { if (sibuk) return; sibuk = true; putarHantu(S, [G.P([5, 4])], G.P([3, 3]), -180, 2000, C.tr, () => { sibuk = false; tunggu(1200, () => S.put(''), S.svg); }); };
    ketikCuba(ctx, S, G, [1, 2], 'Q');
  };

  /* 11.4/6 Contoh 19: uji pusat putaran (seret) + Cuba dulu */
  L['11.4/6'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 440), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const T = [[1, 2], [1, 4], [2, 4]], Td = [[5, 6], [7, 6], [7, 5]];
    const b1 = bar(btn(en ? 'Test a centre' : 'Uji pusat', 'data-u') + btn(en ? '▶ Rotate about D' : '▶ Putar pada D', 'data-g'));
    S.w.append(b1, S.info);
    const asal = en ? 'Drag a trial centre: the image under 90° clockwise is shown in purple.' : 'Seret pusat cubaan: imej putaran 90° ikut arah jam ditunjuk ungu.';
    S.info.innerHTML = en ? 'Find the centre of rotation.' : 'Cari pusat putaran.';
    let c = null, sibuk = false;
    const draw = () => {
      if (c == null) { S.put(''); return; }
      const Q = T.map(p => putU(p, c, -90)), ok = sama(Q, Td), col = ok ? C.gr : C.pu;
      S.put(POLY(Q.map(G.P), col, true, ' fill-opacity="0.4"') + RING(G.P(c), col, 14) + DOT(G.P(c), col, 7) + HIT(G.P(c), 'c', 24));
      S.info.innerHTML = ok ? KW(ctx, en ? 'The image lands exactly on A′B′C′: this is the centre D ✓' : 'Imej menepati A′B′C′: inilah pusat D ✓', C.gr) : asal;
    };
    b1.querySelector('[data-u]').onclick = e => { if (sibuk) return; c = c == null ? [3, 4] : null; e.currentTarget.classList.toggle('on', c != null); draw(); if (c == null) S.info.innerHTML = en ? 'Find the centre of rotation.' : 'Cari pusat putaran.'; };
    b1.querySelector('[data-g]').onclick = () => { if (sibuk) return; sibuk = true; c = null; b1.querySelector('[data-u]').classList.remove('on'); putarHantu(S, T.map(G.P), G.P([5, 2]), 90, 1800, C.am, () => { sibuk = false; tunggu(1200, () => S.put(''), S.svg); }); };
    seret(S.svg, (d, p) => { if (c == null) return; const q = G.snap(p); if (q[0] !== c[0] || q[1] !== c[1]) { c = q; draw(); } });
    pilihan(ctx, [
      { l: en ? 'Angle:' : 'Sudut:', o: ['90°', '180°', '270°'], a: 0 },
      { l: en ? 'Direction:' : 'Arah:', o: [arah(true), arah(false)], a: 0 }
    ], { fig: 1, mx: 480, rapat: 1 });
  };

  /* 11.4/7 Putaran pada asalan: seret A, tiga imej berubah */
  L['11.4/7'] = ctx => {
    const en = ctx.en, S = pentas(ctx, en ? 'Point A and its images under rotations about the origin: drag A' : 'Titik A dan imejnya di bawah putaran pada asalan: seret A', 360), G = S.G;
    const st = { p: [3, 1], an: null, t: 0 };
    const R = [{ k: 'l', s: 90, col: C.pu, f: ([x, y]) => [-y, x], n: en ? '90° anticlockwise' : '90° lawan', dy: -8 }, { k: 's', s: 180, col: C.gr, f: ([x, y]) => [-x, -y], n: '180°', dy: 24, dx: -20 }, { k: 'i', s: -90, col: C.pa, f: ([x, y]) => [y, -x], n: en ? '90° clockwise' : '90° ikut', dy: 6 }];
    const b1 = bar(R.map(r => btn('▶ ' + r.n, `data-k="${r.k}"`)).join(''));
    S.w.append(b1, S.info);
    const lab = (p, s, col, dy, dx = 10) => { const w = s.length * 10.5, kanan = p[0] + dx + w > 490; return LB(kanan ? p[0] - 10 : p[0] + dx, p[1] + dy, s, col, 20, kanan ? 'end' : 'start'); };
    const draw = () => {
      const P0 = G.P(st.p); let h = '';
      if (st.an) { const r = R.find(x => x.k === st.an); h += LN([G.ox, G.oy], G.P(putU(st.p, [0, 0], r.s * st.t)), C.am, 2.5, '6 6') + LN([G.ox, G.oy], P0, C.tr, 2.5); }
      R.forEach(r => { const q = G.P(r.f(st.p)); h += DOT(q, r.col) + lab(q, r.n, r.col, r.dy, r.dx); });
      if (st.an) { const r = R.find(x => x.k === st.an); h += DOT(G.P(putU(st.p, [0, 0], r.s * st.t)), r.col, 10, ` stroke="${C.tx}" stroke-width="2"`); }
      h += DOT(P0, C.tr) + lab(P0, 'A', C.tr, -8) + RING(P0, C.tr) + HIT(P0, 'p');
      S.set(h);
      const [x, y] = st.p;
      S.info.innerHTML = `A${pt(x, y)}: ${R.map(r => `${KW(ctx, r.n, r.col)} → ${pt(...r.f(st.p))}`).join(' &nbsp;·&nbsp; ')}<br><span style="color:var(--mu)">${en ? 'Drag A.' : 'Seret A.'}</span>`;
    };
    seret(S.svg, (d, p) => { if (st.an) return; const q = G.snap(p); if ((q[0] || q[1]) && (q[0] !== st.p[0] || q[1] !== st.p[1])) { st.p = q; draw(); } });
    b1.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (st.an) return; st.an = b.dataset.k; togol([...b1.children], b); anim(1600, t => { st.t = t; draw(); }, () => tunggu(500, () => { st.an = null; togol([...b1.children], null); draw(); }, S.svg), S.svg); });
    draw();
  };

  /* 11.4/8 Contoh 20 */
  L['11.4/8'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const b1 = bar(btn(en ? '▶ Rotate OA 90°' : '▶ Putar OA 90°', 'data-g'));
    S.w.append(b1, S.info);
    S.info.innerHTML = `90° ${arah(true)}, ${en ? 'centre' : 'pusat'} O.`;
    let sibuk = false;
    b1.querySelector('[data-g]').onclick = () => { if (sibuk) return; sibuk = true; const O = G.P([0, 0]); putarHantu(S, [G.P([3, 1])], O, 90, 1800, C.pa, () => { sibuk = false; tunggu(1200, () => S.put(''), S.svg); }, 0); };
    cubaN(ctx, `<label>A′(@, @)</label>`, [1, -3], { rapat: 1 });
  };

  /* 11.4/9 Contoh 21 */
  L['11.4/9'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    lukisAnim(ctx);
    const b1 = bar(btn(en ? '▶ Rotate K′L back 90°' : '▶ Putar balik K′L 90°', 'data-g'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? `To find the object, rotate 90° ${arah(false)} (the opposite direction).` : `Untuk mencari objek, putar 90° ${arah(false)} (arah bertentangan).`;
    let sibuk = false;
    b1.querySelector('[data-g]').onclick = () => { if (sibuk) return; sibuk = true; putarHantu(S, [G.P([3, 2])], G.P([1, 0]), -90, 1800, C.tr, () => { sibuk = false; tunggu(1200, () => S.put(''), S.svg); }); };
    cubaN(ctx, `<label>K(@, @)</label>`, [-1, 2], { fig: 1, mx: 440, rapat: 1 });
  };

  /* =================== 11.5 ISOMETRI =================== */

  /* 11.5/1 Isometri: animasi objek → setiap imej; ukuran sisi kekal */
  L['11.5/1'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 360), G = grid(ctx.s.fig);
    const O = [[-4, 1], [-2, 1], [-4, 3]].map(G.P), Oc = G.P([0, 0]);
    const K = [
      { n: en ? 'translation' : 'translasi', col: C.pa, f: (p, t) => [p[0] + 200 * t, p[1] - 40 * t] },
      { n: en ? 'reflection' : 'pantulan', col: C.pu, f: (p, t) => balikY(p, Oc[1], t) },
      { n: en ? 'rotation' : 'putaran', col: C.gr, f: (p, t) => putS(p, Oc, 180 * t) }
    ];
    const b1 = bar(K.map((k, i) => btn('▶ ' + k.n, `data-k="${i}"`)).join(''));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Watch the object move to each image.' : 'Lihat objek bergerak ke setiap imej.';
    let sibuk = false;
    b1.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      if (sibuk) return; sibuk = true; const k = K[+b.dataset.k]; togol([...b1.children], b);
      anim(1700, t => { const Q = O.map(p => k.f(p, t)); S.put(POLY(Q, C.am, false, ' fill-opacity="0.45"') + TX((Q[0][0] + Q[1][0]) / 2, (Q[0][1] + Q[1][1]) / 2 + (t < .5 ? 18 : -8), '2', C.am, 14) + TX((Q[0][0] + Q[2][0]) / 2 - 12, (Q[0][1] + Q[2][1]) / 2 + 5, '2', C.am, 14)); },
        () => { sibuk = false; S.info.innerHTML = en ? `${KW(ctx, k.n, k.col)}: the sides are still 2 units and 2 units: distances are preserved, the image is congruent.` : `${KW(ctx, k.n, k.col)}: sisi masih 2 unit dan 2 unit: jarak dikekalkan, imej kongruen.`; tunggu(1500, () => S.put(''), S.svg); }, S.svg);
    });
  };

  /* 11.5/2 Contoh 22: tindih A, B, C pada objek + Cuba dulu */
  L['11.5/2'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420);
    const O0 = [40, 200];
    const D = {
      A: { P: [[300, 110], [300, 170], [275, 170], [275, 135], [230, 135], [230, 110]], z: [300, 110], col: C.pa, sw: 1, ok: 1 },
      B: { P: [[360, 230], [450, 230], [450, 192.5], [397.5, 192.5], [397.5, 125], [360, 125]], z: [360, 230], col: C.pu, sw: 0, ok: 0, m: en ? 'bigger: the size is different' : 'lebih besar: saiz tidak sama' },
      C: { P: [[130, 420], [220, 420], [220, 395], [155, 395], [155, 350], [130, 350]], z: [130, 420], col: C.gr, sw: 0, ok: 0, m: en ? 'does not match: the shape and size are different' : 'tidak padan: bentuk dan saiz tidak sama' }
    };
    const b1 = bar(Object.keys(D).map(k => btn((en ? '▶ Place ' : '▶ Tindih ') + k, `data-k="${k}"`)).join(''));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Place each diagram on the object.' : 'Tindihkan setiap rajah pada objek.';
    let sibuk = false;
    b1.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      if (sibuk) return; sibuk = true; const k = b.dataset.k, d = D[k];
      anim(1700, t => {
        const c0 = lerp(d.z, O0, t), m = d.sw ? [[1 - t, t], [t, 1 - t]] : [[1, 0], [0, 1]];
        S.put(POLY(d.P.map(p => { const dx = p[0] - d.z[0], dy = p[1] - d.z[1]; return [c0[0] + m[0][0] * dx + m[0][1] * dy, c0[1] + m[1][0] * dx + m[1][1] * dy]; }), d.col, true, ' fill-opacity="0.5"'));
      }, () => { sibuk = false; S.info.innerHTML = `${k}: ` + (d.ok ? KW(ctx, en ? 'fits the object exactly: same shape and size.' : 'menepati objek dengan tepat: bentuk dan saiz sama.', C.gr) : KW(ctx, d.m, C.rd)); }, S.svg);
    });
    const T = en ? ['Isometric', 'Not'] : ['Isometri', 'Bukan'];
    pilihan(ctx, ['A', 'B', 'C'].map((k, i) => ({ l: k, o: T, a: i ? 1 : 0 })), { fig: 1, mx: 440, rapat: 1, inline: 1 });
  };

  /* 11.5/3 Isometri dan kekongruenan: ketik bucu untuk padanan; animasi */
  L['11.5/3'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 360), G = grid(ctx.s.fig);
    const A = [[1, 1], [4, 1], [4, 3], [2, 4]].map(G.P), B = [[9, 1], [6, 1], [6, 3], [8, 4]].map(G.P), N = 'ABCD', M = 'SRQP';
    const b1 = bar(btn(en ? '▶ Map ABCD onto SRQP' : '▶ Petakan ABCD kepada SRQP', 'data-g'));
    S.w.append(b1, S.info);
    const dah = new Set();
    const asal = en ? 'Tap a vertex of ABCD to find the corresponding vertex.' : 'Ketik bucu ABCD untuk mencari bucu sepadan.';
    S.info.innerHTML = asal;
    const hits = () => A.map((p, i) => HIT(p, 'v' + i, 20)).join('');
    S.put(hits());
    let sibuk = false;
    S.svg.addEventListener('pointerdown', e => {
      const c = e.target.closest('[data-d]'); if (!c || sibuk) return; const i = +c.dataset.d.slice(1); dah.add(i);
      S.put(RING(A[i], C.tr, 14) + RING(B[i], C.pa, 14) + LN(A[i], B[i], C.mu, 2, '6 6') + hits());
      const nmA = [...N].map((x, k) => dah.has(k) ? x : '_').join(''), nmB = [...M].map((x, k) => dah.has(k) ? x : '_').join('');
      S.info.innerHTML = `${N[i]} ↔ ${KW(ctx, M[i], C.pa)} &nbsp;·&nbsp; ${dah.size === 4 ? KW(ctx, 'ABCD ≅ SRQP', C.gr) : `${nmA} ≅ ${nmB}`}`;
    });
    b1.querySelector('[data-g]').onclick = () => {
      if (sibuk) return; sibuk = true; const k = G.px(5);
      anim(1700, t => { const Q = A.map(p => balikX(p, k, t)); S.put(POLY(Q, C.am, false, ' fill-opacity="0.45"') + Q.map((q, i) => LB(q[0], q[1] - 12, N[i], C.am, 17)).join('')); },
        () => { sibuk = false; S.info.innerHTML = 'A → S, B → R, C → Q, D → P'; tunggu(1000, () => S.put(hits()), S.svg); }, S.svg);
    };
  };

  /* 11.5/4 Contoh 23 */
  L['11.5/4'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420), G = grid(ctx.s.fig);
    const O = [[-3, 1], [-1, 1], [-3, 3]].map(G.P), Oc = G.P([0, 0]);
    const K = { B: (p, t) => putS(p, Oc, 180 * t), C: (p, t) => [p[0] + 200 * t, p[1] - 40 * t], D: (p, t) => balikY(p, Oc[1], t) };
    const b1 = bar(['B', 'C', 'D'].map(k => btn('▶ A → ' + k, `data-k="${k}"`)).join(''));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Watch how A moves to B, C and D.' : 'Lihat bagaimana A bergerak ke B, C dan D.';
    let sibuk = false;
    b1.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      if (sibuk) return; sibuk = true; const f = K[b.dataset.k]; togol([...b1.children], b);
      anim(1700, t => S.put(POLY(O.map(p => f(p, t)), C.am, false, ' fill-opacity="0.45"')), () => { sibuk = false; tunggu(1000, () => S.put(''), S.svg); }, S.svg);
    });
    const T = en ? ['Translation', 'Reflection', 'Rotation'] : ['Translasi', 'Pantulan', 'Putaran'];
    pilihan(ctx, [{ l: '(a) A → B', o: T, a: 2 }, { l: '(b) A → C', o: T, a: 0 }, { l: '(c) A → D', o: T, a: 1 }], { fig: 1, mx: 480, rapat: 1 });
  };

  /* 11.5/5 Contoh 24 */
  L['11.5/5'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 420);
    const PQCS = [[460, 340], [341, 340], [250, 90], [460, 90]], Cp = [250, 90];
    let tahu = false;
    const sudut = () => {
      const r = 42, aB = sudutS(Cp, [159, 340]), aQ = sudutS(Cp, [341, 340]);
      const arcP = (a1, a2) => { const p1 = [Cp[0] + r * Math.cos(rad(a1)), Cp[1] + r * Math.sin(rad(a1))], p2 = [Cp[0] + r * Math.cos(rad(a2)), Cp[1] + r * Math.sin(rad(a2))]; return `<path d="M${fx(Cp[0])} ${fx(Cp[1])} L${fx(p1[0])} ${fx(p1[1])} A${r} ${r} 0 0 ${a2 > a1 ? 1 : 0} ${fx(p2[0])} ${fx(p2[1])} Z" fill="${C.gr}" fill-opacity="0.3" stroke="${C.gr}" stroke-width="2"/>`; };
      const lbB = [Cp[0] + 66 * Math.cos(rad((aB + 180) / 2)), Cp[1] + 66 * Math.sin(rad((aB + 180) / 2)) + 6], lbQ = [Cp[0] + 66 * Math.cos(rad(aQ / 2)), Cp[1] + 66 * Math.sin(rad(aQ / 2)) + 6];
      return arcP(aB, 180) + arcP(0, aQ) + TX(lbB[0], lbB[1], tahu ? '70°' : '?', C.gr, 16) + TX(lbQ[0], lbQ[1], tahu ? '70°' : '?', C.gr, 16);
    };
    const b1 = bar(btn(en ? '▶ Map PQCS onto ABCD' : '▶ Petakan PQCS kepada ABCD', 'data-g') + btn(en ? 'Equal angles' : 'Sudut sama', 'data-s'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Under an isometry, corresponding angles are equal.' : 'Di bawah isometri, sudut yang sepadan adalah sama.';
    let sibuk = false, tunjukS = false;
    b1.querySelector('[data-g]').onclick = () => {
      if (sibuk) return; sibuk = true;
      anim(1700, t => S.put((tunjukS ? sudut() : '') + POLY(PQCS.map(p => balikX(p, 250, t)), C.am, false, ' fill-opacity="0.35"')), () => { sibuk = false; tunggu(900, () => S.put(tunjukS ? sudut() : ''), S.svg); S.info.innerHTML = 'P → A, Q → B, C → C, S → D'; }, S.svg);
    };
    const bs = b1.querySelector('[data-s]'); bs.onclick = () => { if (sibuk) return; tunjukS = !tunjukS; bs.classList.toggle('on', tunjukS); S.put(tunjukS ? sudut() : ''); S.info.innerHTML = tunjukS ? '∠BCD = ∠QCS, ∠BCD + 40° + ∠QCS = 180°' : (en ? 'Under an isometry, corresponding angles are equal.' : 'Di bawah isometri, sudut yang sepadan adalah sama.'); };
    cubaN(ctx, `<label>∠QCS = @°</label><label>∠PQC = @°</label>`, [70, 110], { fig: 1, mx: 440, rapat: 1, onOk: () => { tahu = true; if (tunjukS) S.put(sudut()); } });
  };

  /* 11.5/6 Rumusan: ketik transformasi untuk animasi dan serlah lajur jadual */
  L['11.5/6'] = ctx => {
    const en = ctx.en;
    const tb = ctx.root.querySelector('.sl-table table'); if (!tb) return;
    const w = el(`<div class="lv" style="flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 16px"><div class="lv-bar"></div><svg class="lv-svg" viewBox="0 0 500 160" role="img" aria-label="${en ? 'Animation of the transformation' : 'Animasi transformasi'}" style="width:min(100%,420px);max-height:120px"></svg></div>`);
    tb.closest('.sl-table').after(w);
    const svg = w.querySelector('svg'), br = w.querySelector('.lv-bar');
    const O = [[60, 110], [120, 110], [60, 50]];
    const K = [
      { col: C.tr, f: (p, t) => [p[0] + 300 * t, p[1]], x: t => ARW([140, 80], [140 + 200 * t + 1, 80], C.tx, 2.5, '8 6') },
      { col: C.pa, f: (p, t) => balikX(p, 240, t), x: () => LN([240, 20], [240, 150], C.am, 3, '8 6') },
      { col: C.pu, f: (p, t) => putS(p, [240, 80], 180 * t), x: () => DOT([240, 80], C.am, 7) }
    ];
    const heads = [...tb.querySelectorAll('thead th')].slice(1);
    heads.forEach((h, i) => { br.insertAdjacentHTML('beforeend', btn('▶ ' + h.textContent, `data-k="${i}"`)); });
    const bs = [...br.children];
    const serlah = j => tb.querySelectorAll('tr').forEach(tr => [...tr.children].forEach((c, k) => { c.style.background = k === j + 1 ? `color-mix(in srgb, ${ctx.th(K[j].col)} 16%, transparent)` : ''; }));
    let sibuk = false;
    const main = i => {
      if (sibuk) return; sibuk = true; togol(bs, bs[i]); serlah(i); const k = K[i];
      anim(1600, t => { svg.innerHTML = ctx.th(k.x(t) + POLY(O, C.tr) + POLY(O.map(p => k.f(p, t)), C.pa, true)); }, () => { sibuk = false; }, svg);
    };
    bs.forEach((b, i) => b.onclick = () => main(i));
    heads.forEach((h, i) => { h.style.cursor = 'pointer'; h.addEventListener('click', () => main(i)); });
    svg.innerHTML = ctx.th(POLY(O, C.tr));
  };

  /* =================== 11.6 SIMETRI PUTARAN =================== */

  /* 11.6/1 Simetri putaran: putar segi tiga (seret atau butang) */
  L['11.6/1'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 330);
    const poly = S.svg.querySelector('polygon'), c = [250, 230], V = [[250, 80], [379.9, 305], [120.1, 305]];
    const b1 = bar(btn(en ? '↺ Rotate 120°' : '↺ Putar 120°', 'data-g') + btn('↺ 30°', 'data-k') + btn(en ? 'Reset' : 'Asal', 'data-r'));
    S.w.append(b1, S.info);
    let a = 0, sibuk = false;
    const draw = () => {
      poly.setAttribute('transform', `rotate(${fx(a)} 250 230)`);
      const tip = putS(V[0], c, a);
      S.put((a ? `<polygon points="${V.map(p => p.join(',')).join(' ')}" fill="none" stroke="${C.tx}" stroke-width="2" stroke-dasharray="6 6" stroke-opacity="0.6"/>` : '') + (a ? DOT(tip, C.am, 8, ` stroke="${C.tx}" stroke-width="2"`) : '') + RING(tip, C.pk, 16) + HIT(tip, 'h', 26));
      const m = ((Math.round(a) % 360) + 360) % 360;
      S.info.innerHTML = !a ? (en ? 'Drag the corner or tap a button to rotate.' : 'Seret bucu atau ketik butang untuk memutar.')
        : `${en ? 'Rotated' : 'Diputar'} ${Math.abs(Math.round(a))}° ${arah(a > 0)}: ` + (m % 120 === 0 ? KW(ctx, en ? 'the shape looks the same ✓' : 'bentuk kelihatan sama ✓', C.gr) : (en ? 'the shape does not fit itself yet.' : 'bentuk belum menepati dirinya.'));
    };
    const ke = (b, ms = 900) => { if (sibuk) return; sibuk = true; const a0 = a; anim(ms, t => { a = a0 + (b - a0) * t; draw(); }, () => { a = b; sibuk = false; draw(); }, S.svg); };
    b1.querySelector('[data-g]').onclick = () => ke(Math.round(a / 120) * 120 - 120);
    b1.querySelector('[data-k]').onclick = () => ke(Math.round(a / 30) * 30 - 30, 500);
    b1.querySelector('[data-r]').onclick = () => { if (sibuk) return; a = 0; draw(); };
    seret(S.svg, (d, p) => { if (sibuk) return; let n = Math.atan2(p.y - c[1], p.x - c[0]) * 180 / Math.PI + 90; n = Math.round(n / 5) * 5; n = ((n % 360) + 360) % 360; const k = Math.round((a - n) / 360); a = n + 360 * k; draw(); });
    draw();
  };

  /* 11.6/2 Contoh 25: putar setiap objek 90° demi 90° + Cuba dulu */
  L['11.6/2'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 400);
    const pg = [...S.svg.querySelectorAll('polygon')].slice(0, 3);
    const D = { a: { i: 0, c: [83.3, 256.7], m: [] }, b: { i: 1, c: [240, 230], m: [90, 180, 270] }, c: { i: 2, c: [395, 235], m: [] } };
    const b1 = bar(['a', 'b', 'c'].map(k => btn(`↻ (${k})`, `data-k="${k}"`)).join(''));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Rotate each object 90° at a time. Does it look the same before 360°?' : 'Putar setiap objek 90° demi 90°. Adakah ia kelihatan sama sebelum 360°?';
    let sibuk = false;
    b1.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      if (sibuk) return; sibuk = true; const k = b.dataset.k, d = D[k], el0 = pg[d.i], pts0 = el0.getAttribute('points');
      const ghost = `<polygon points="${pts0}" fill="none" stroke="${C.tx}" stroke-width="2" stroke-dasharray="6 6" stroke-opacity="0.6"/>`;
      let lang = 0, jumpa = [];
      const langkah = () => {
        if (lang === 4) { el0.removeAttribute('transform'); S.put(''); sibuk = false; S.info.innerHTML = `(${k}) ` + (jumpa.length ? KW(ctx, en ? `looks the same after ${jumpa.join('°, ')}°: has rotational symmetry.` : `kelihatan sama selepas ${jumpa.join('°, ')}°: ada simetri putaran.`, C.gr) : KW(ctx, en ? 'only looks the same after a full 360° turn.' : 'hanya kelihatan sama selepas satu putaran lengkap 360°.', C.rd)); return; }
        const a0 = lang * 90;
        anim(650, t => { el0.setAttribute('transform', `rotate(${fx(a0 + 90 * t)} ${d.c[0]} ${d.c[1]})`); S.put(ghost); }, () => {
          lang++; const a = lang * 90, sm = d.m.includes(a) || a === 360;
          if (d.m.includes(a)) jumpa.push(a);
          S.put(ghost + (sm ? `<polygon points="${pts0}" fill="none" stroke="${C.gr}" stroke-width="4"/>` : '') + TX(d.c[0], 130, a + '°', sm ? C.gr : C.mu, 17));
          tunggu(450, langkah, S.svg);
        }, S.svg);
      };
      langkah();
    });
    const T = en ? ['Yes', 'No'] : ['Ya', 'Tidak'];
    pilihan(ctx, [{ l: '(a)', o: T, a: 1 }, { l: '(b)', o: T, a: 0 }, { l: '(c)', o: T, a: 1 }], { fig: 1, mx: 440, rapat: 1, inline: 1 });
  };

  /* 11.6/3 Peringkat simetri putaran: satu putaran lengkap, kira padanan */
  L['11.6/3'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 330);
    const pg = [...S.svg.querySelectorAll('polygon')], ci = S.svg.querySelectorAll('circle')[0];
    const b1 = bar(btn(en ? '▶ One full turn' : '▶ Satu putaran lengkap', 'data-g'));
    S.w.append(b1, S.info);
    S.info.innerHTML = en ? 'Rotate the original triangle and count how many times it fits onto itself.' : 'Putar segi tiga asal dan kira berapa kali ia menepati dirinya.';
    let sibuk = false;
    b1.querySelector('[data-g]').onclick = () => {
      if (sibuk) return; sibuk = true; let n = 0;
      const ghost = `<polygon points="${pg[0].getAttribute('points')}" fill="none" stroke="${C.tx}" stroke-width="2" stroke-dasharray="6 6" stroke-opacity="0.6"/>`;
      const langkah = () => {
        if (n === 3) { [pg[0], ci].forEach(e => e.removeAttribute('transform')); sibuk = false; S.put(''); S.info.innerHTML = KW(ctx, en ? '3 fits in one full turn: order 3.' : '3 kali menepati dalam satu putaran lengkap: peringkat 3.', C.gr); return; }
        const a0 = n * 120;
        anim(900, t => { const tr = `rotate(${fx(a0 + 120 * t)} 70 200)`; pg[0].setAttribute('transform', tr); ci.setAttribute('transform', tr); S.put(ghost); }, () => {
          n++; S.put(ghost + `<polygon points="${pg[n].getAttribute('points')}" fill="none" stroke="${C.gr}" stroke-width="4"/>`);
          S.info.innerHTML = `${n * 120}°: ${en ? 'fit' : 'padanan'} ${KW(ctx, String(n), C.gr)}`;
          tunggu(600, langkah, S.svg);
        }, S.svg);
      };
      langkah();
    };
  };

  /* 11.6/4 Contoh 26: putar heksagon 60° demi 60°, kira peringkat + Cuba dulu */
  L['11.6/4'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 400);
    const c = [250, 170], N = 'ABCDEF', V = [[250, 50], [353.9, 110], [353.9, 230], [250, 290], [146.1, 230], [146.1, 110]];
    const ORD = en ? ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'] : ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima', 'keenam'];
    const b1 = bar(btn(en ? '↻ Rotate 60°' : '↻ Putar 60°', 'data-g') + btn(en ? 'Reset' : 'Asal', 'data-r'));
    S.w.append(b1, S.info);
    let k = 0, sibuk = false;
    const tanda = p => DOT(p, C.pk, 11, ` stroke="${C.tx}" stroke-width="2.5"`) + LB(p[0], p[1] + 5, 'A', C.tx, 13);
    const asal = () => { k = 0; S.put(tanda(V[0])); S.info.innerHTML = en ? 'Rotate the hexagon about its centre and follow A.' : 'Putar heksagon pada pusatnya dan ikuti A.'; };
    b1.querySelector('[data-g]').onclick = () => {
      if (sibuk) return; if (k === 6) { asal(); return; } sibuk = true; const a0 = k * 60;
      anim(800, t => { const p = putS(V[0], c, a0 + 60 * t); S.put(`<path d="M${fx(V[0][0])} ${fx(V[0][1])} A120 120 0 ${a0 + 60 * t > 180 ? 1 : 0} 1 ${fx(p[0])} ${fx(p[1])}" fill="none" stroke="${C.pk}" stroke-width="2" stroke-dasharray="3 6"/>` + tanda(p)); }, () => {
        sibuk = false; k++;
        S.info.innerHTML = k === 6 ? (en ? 'A is back at A: one full turn.' : 'A kembali ke A: satu putaran lengkap.') : `A → ${KW(ctx, N[k], C.pk)}: ${en ? 'the' : 'peringkat'} ${KW(ctx, ORD[k - 1], C.pk)}${en ? ' order' : ''}`;
      }, S.svg);
    };
    b1.querySelector('[data-r]').onclick = () => { if (!sibuk) asal(); };
    asal();
    pilihan(ctx, [{ l: en ? 'A at E:' : 'A di E:', o: ORD.slice(0, 4), a: 3 }], { fig: 1, mx: 440, rapat: 1 });
  };

  /* 11.6/5 Latihan: ketik bentuk untuk memutarnya satu pusingan + Cuba dulu */
  L['11.6/5'] = ctx => {
    const en = ctx.en, S = wrap(ctx, 330);
    const pg = [...S.svg.querySelectorAll('polygon')].slice(0, 6);
    const D = [{ c: [90, 120], n: 4 }, { c: [250, 120], n: 2 }, { c: [410, 120], n: 6 }, { c: [125, 310], n: 2 }, { c: [253.3, 320], n: 1 }, { c: [410, 305], n: 5 }];
    S.w.append(S.info);
    S.info.innerHTML = en ? 'Tap a shape to rotate it one full turn and count the fits.' : 'Ketik satu bentuk untuk memutarnya satu putaran lengkap dan kira padanan.';
    let sibuk = false;
    pg.forEach((p, i) => { p.style.cursor = 'pointer'; p.addEventListener('click', () => {
      if (sibuk) return; sibuk = true; const d = D[i], pts0 = p.getAttribute('points'), step = 360 / d.n;
      const ghost = `<polygon points="${pts0}" fill="none" stroke="${C.tx}" stroke-width="2" stroke-dasharray="6 6" stroke-opacity="0.6"/>`;
      let n = 0;
      const langkah = () => {
        if (n === d.n) { p.removeAttribute('transform'); S.put(''); sibuk = false; S.info.innerHTML = `${KW(ctx, String(d.n), C.gr)} ${en ? 'fit(s) in one full turn.' : 'kali menepati dalam satu putaran lengkap.'}`; return; }
        const a0 = n * step;
        anim(Math.max(500, step * 4), t => { p.setAttribute('transform', `rotate(${fx(a0 + step * t)} ${d.c[0]} ${d.c[1]})`); S.put(ghost); }, () => {
          n++; S.put(ghost + `<polygon points="${pts0}" fill="none" stroke="${C.gr}" stroke-width="4"/>`); S.info.innerHTML = `${Math.round(n * step)}°: ${en ? 'fit' : 'padanan'} ${KW(ctx, String(n), C.gr)}`;
          tunggu(450, langkah, S.svg);
        }, S.svg);
      };
      langkah();
    }); });
    const nm = [...ctx.s.fig.matchAll(/font-size="14"[^>]*>([^<]+)<\/text>/g)].map(m => m[1]);
    cubaN(ctx, nm.map(n => `<label style="font-size:.92em">${n} @</label>`).join(''), [4, 2, 6, 2, 1, 5], { akhir: 1, rapat: 1, w: 2.6 });
  };

})();
