'use strict';
/* =================== Bab 8 Graf Fungsi (T2) · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Teks slaid tidak diubah. Interaksi DITAMBAH pada
   rajah asal: lapisan SVG (g.gx-ov) dilukis di atas rajah asal dengan skala yang dibaca daripada senggatan paksi
   rajah itu sendiri, jadi keadaan awal kekal sama dengan rajah statik. Cetakan kekal statik.
   Warna SVG dilukis dalam palet gelap dan ditukar dengan ctx.th(); widget HTML guna pemboleh ubah CSS tema. */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, el, svgPt } = window.TMLV;
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- gaya khas bab ini (sekali sahaja) ---------- */
  if (!document.getElementById('gx-lv-css')) {
    const st = document.createElement('style'); st.id = 'gx-lv-css';
    st.textContent = `
.gx-tap{cursor:pointer}
.sl-fig svg.sl-svg:has(.gx-ov){user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
td.gx-tap{cursor:pointer}
td.gx-hl,th.gx-hl{background:color-mix(in srgb,var(--am) 24%,transparent)!important;box-shadow:inset 0 0 0 2px var(--am)}
li.gx-hl{background:color-mix(in srgb,var(--c) 14%,transparent);border-radius:12px;box-shadow:0 0 0 2px color-mix(in srgb,var(--c) 60%,transparent)}
td.gx-cell{padding:2px 4px!important}
.gx-in{width:3.4em;max-width:100%;height:1.65em;padding:0 2px;border-radius:8px;border:2px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit;font-weight:800;text-align:center}
.gx-in:focus{outline:none;border-color:var(--c)}
.gx-in.ok{border-color:var(--gr);background:color-mix(in srgb,var(--gr) 14%,var(--surf))}.gx-in.no{border-color:var(--rd);background:color-mix(in srgb,var(--rd) 12%,var(--surf))}
td.gx-done{color:var(--gr);font-weight:800!important}
.lv-cuba .gx-pil{display:inline-flex;flex-wrap:wrap;align-items:center;gap:5px}
.lv-cuba .gx-pil>span{font-weight:700}
.lv-cuba .gx-op{min-height:34px;padding:0 9px;font-weight:700}
.lv-cuba .gx-op.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 16%,var(--surf))}
.lv-cuba .gx-op.ok{border-color:var(--gr);background:color-mix(in srgb,var(--gr) 16%,var(--surf))}
.lv-cuba .gx-op.no{border-color:var(--rd);background:color-mix(in srgb,var(--rd) 12%,var(--surf))}
.lv-cuba .gx-op.on,.lv-cuba .gx-op.ok,.lv-cuba .gx-op.no{color:var(--tx)}
.lv-cuba .gx-hint{margin:0;font-weight:600;color:var(--mu)}
.lv-cuba.gx-k input{width:3.3em}
div.gx-hl{background:color-mix(in srgb,var(--am) 18%,transparent);border-radius:8px;box-shadow:0 0 0 2px color-mix(in srgb,var(--am) 70%,transparent)}
.lv .gx-row .lv-info{margin:0 0 0 6px}
.lv-cuba .gx-tblw{flex-basis:100%;overflow-x:auto}
.gx-tbl{border-collapse:collapse;margin:0 auto}
.gx-tbl th,.gx-tbl td{border:1px solid var(--bd);padding:2px 6px;text-align:center;font-weight:700}
.gx-tbl th{color:var(--c)}
.gx-tbl .gx-in{width:3em}
.lv .gx-row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center}
.lv .gx-row .lv-btn{min-height:36px;padding:0 10px}
.lv .gx-mini{border-collapse:collapse;margin:0 auto;font-weight:700}
.lv .gx-mini td,.lv .gx-mini th{border:1px solid var(--bd);padding:1px 8px;text-align:center}
.lv .gx-mini th{color:var(--c)}
.lv .gx-mut{font-weight:600;color:var(--mu)}
.lv-bar input.gx-t{width:clamp(120px,16vw,240px)}
@media (max-width:600px){.gx-in{width:2.8em}.lv .gx-row .lv-btn{min-height:34px;padding:0 8px}}`;
    document.head.appendChild(st);
  }

  /* ---------- pembantu ---------- */
  const fx = v => (Math.round(v * 10) / 10).toFixed(1);
  const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return (r < 0 ? '−' : '') + String(Math.abs(r)); };
  const IV = s => `<tspan font-style="italic">${s}</tspan>`;
  const TT = (x, y, s, col, size = 15, anc = 'middle', w = 800) => `<text x="${fx(x)}" y="${fx(y)}" fill="${col}" font-family="Inter, sans-serif" font-size="${size}" font-weight="${w}" text-anchor="${anc}" dominant-baseline="middle" paint-order="stroke" stroke="#0E1626" stroke-width="5" stroke-linejoin="round">${s}</text>`;
  const GL = (x1, y1, x2, y2, col, w = 2.5, dash = '6 5') => `<line x1="${fx(x1)}" y1="${fx(y1)}" x2="${fx(x2)}" y2="${fx(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const DOT = (x, y, r, col, ex = '') => `<circle cx="${fx(x)}" cy="${fx(y)}" r="${r}" fill="${col}" stroke="#0E1626" stroke-width="2"${ex}/>`;
  const RING = (x, y, r, col, w = 3) => `<circle cx="${fx(x)}" cy="${fx(y)}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}"/>`;
  const svgOf = ctx => ctx.fig.querySelector('svg.sl-svg');
  const at = (e, a) => +e.getAttribute(a);
  function lapis(svg) { const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'gx-ov'); svg.appendChild(g); return g; }
  /* elemen SVG di atas rajah tidak mencetus leret slaid (telefon) */
  const tahanLeret = svg => { svg.style.touchAction = 'none'; svg.addEventListener('touchstart', e => e.stopPropagation(), { passive: true }); };
  const kecil = (svg, h) => { if (svg) svg.style.maxHeight = h; };
  const tambah = (ctx, html) => { const w = el(html); ctx.fig.appendChild(w); return w; };
  const RT = x => (typeof rt === 'function' ? rt(x) : `√${x}`);
  /* rentetan SVG asal (palet gelap): elemen hidup dalam susunan yang sama → warna asal untuk pengelasan */
  function asal(ctx) {
    const t = document.createElement('template'); t.innerHTML = ctx.s.fig || '';
    const o = t.content.querySelector('svg'), live = svgOf(ctx); if (!o || !live) return [];
    const A = [...o.querySelectorAll('*')], B = [...live.querySelectorAll('*')];
    return B.map((e, i) => ({ e, o: A[i] || e, st: ((A[i] || e).getAttribute('stroke') || '').toUpperCase(), fi: ((A[i] || e).getAttribute('fill') || '').toUpperCase() }));
  }

  /* ---------- skala rajah: dibaca daripada senggatan paksi (garis 8 unit + label nombor) ---------- */
  function peta(svg) {
    const val = s => { const v = parseFloat(String(s).replace(/[−–]/g, '-')); return isNaN(v) ? null : v; };
    const tx = [...svg.querySelectorAll('text')].map(t => ({ x: at(t, 'x'), y: at(t, 'y'), s: t.textContent.trim(), a: t.getAttribute('text-anchor') }));
    const xs = [], ys = [];
    svg.querySelectorAll('line').forEach(l => {
      const x1 = at(l, 'x1'), y1 = at(l, 'y1'), x2 = at(l, 'x2'), y2 = at(l, 'y2');
      if (Math.abs(x1 - x2) < 0.01 && Math.abs(Math.abs(y2 - y1) - 8) < 0.01) {
        const yb = Math.max(y1, y2), t = tx.find(t => Math.abs(t.x - x1) < 0.6 && t.y > yb && t.y - yb < 16 && t.a === 'middle' && val(t.s) !== null);
        if (t) xs.push([val(t.s), x1, (y1 + y2) / 2]);
      } else if (Math.abs(y1 - y2) < 0.01 && Math.abs(Math.abs(x2 - x1) - 8) < 0.01) {
        const xa = Math.min(x1, x2), t = tx.find(t => Math.abs(t.y - y1) < 0.6 && t.a === 'end' && t.x < xa && xa - t.x < 8 && val(t.s) !== null);
        if (t) ys.push([val(t.s), y1, (x1 + x2) / 2]);
      }
    });
    if (xs.length < 2 || ys.length < 2) return null;
    xs.sort((a, b) => a[0] - b[0]); ys.sort((a, b) => a[0] - b[0]);
    const [a0, a1] = [xs[0], xs[xs.length - 1]], [b0, b1] = [ys[0], ys[ys.length - 1]];
    const kx = (a1[1] - a0[1]) / (a1[0] - a0[0]), ky = (b1[1] - b0[1]) / (b1[0] - b0[0]);
    const X = v => a0[1] + (v - a0[0]) * kx, Y = v => b0[1] + (v - b0[0]) * ky;
    return { X, Y, iX: p => a0[0] + (p - a0[1]) / kx, iY: p => b0[0] + (p - b0[1]) / ky, ax: ys[0][2], ay: xs[0][2], xmin: a0[0], xmax: a1[0], ymin: b0[0], ymax: b1[0] };
  }

  /* ---------- kotak "Cuba dulu" (nombor, kumpulan tanpa susunan, pilihan A/B/C) ---------- */
  function cubaX(ctx, items, where, opt = {}) {
    const en = ctx.en, tol = opt.tol || 0.05;
    const box = el(`<div class="lv lv-cuba${opt.k ? ' gx-k' : ''}" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${opt.hint ? `<p class="gx-hint">${opt.hint}</p>` : ''}${items.map((it, i) => it.ops
      ? `<span class="gx-pil" data-i="${i}"><span>${it.l}</span>${it.ops.map((o, j) => `<button type="button" class="lv-btn gx-op" data-j="${j}">${'ABC'[j]}. ${o}</button>`).join('')}</span>`
      : `<label>${it.l}<input data-i="${i}" ${it.a < 0 ? 'inputmode="text"' : 'inputmode="decimal"'} autocomplete="off" aria-label="${it.l.replace(/<[^>]+>/g, '')}">${it.u || ''}</label>`).join('')}<button type="button" class="lv-btn" data-k>${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    if (where === 'fig') ctx.fig.appendChild(box);
    else if (where && where.nodeType) where.parentNode.insertBefore(box, where);
    else {
      const tgt = [...ctx.txt.children].find(c => /Penyelesaian|Solution/.test(c.textContent) && c.textContent.trim().length < 40) || [...ctx.txt.children].find(c => c.classList.contains('rv') || c.querySelector('.rv'));
      if (tgt) ctx.txt.insertBefore(box, tgt); else ctx.txt.appendChild(box);
    }
    const fb = box.querySelector('.lv-fb'), pil = {};
    box.querySelectorAll('.gx-pil').forEach(p => p.querySelectorAll('.gx-op').forEach(b => b.onclick = () => { pil[p.dataset.i] = +b.dataset.j; p.querySelectorAll('.gx-op').forEach(x => { x.classList.toggle('on', x === b); x.classList.remove('ok', 'no'); }); fb.textContent = ''; }));
    const inp = [...box.querySelectorAll('input')];
    inp.forEach(x => x.addEventListener('input', () => { if (/[−–]/.test(x.value)) x.value = x.value.replace(/[−–]/g, '-'); }));
    let cubaan = 0;
    const semak = () => {
      let ok = 0; const guna = new Set();
      const nilai = x => { const s = String(x.value).replace(/[−–]/g, '-').replace(',', '.').replace(/[^\d.\-]/g, ''); return s === '' ? NaN : parseFloat(s); };
      items.forEach((it, i) => {
        if (it.ops) { const p = box.querySelector(`.gx-pil[data-i="${i}"]`), b = pil[i] === it.a; p.querySelectorAll('.gx-op').forEach(x => x.classList.remove('ok', 'no')); const on = p.querySelector('.gx-op.on'); if (on) on.classList.add(b ? 'ok' : 'no'); if (b) ok++; return; }
        const x = box.querySelector(`input[data-i="${i}"]`); let b;
        if (it.g) { const v = nilai(x); const j = items.findIndex((jt, k) => jt.g === it.g && !guna.has(k) && Math.abs(v - jt.a) < tol); b = j >= 0; if (b) guna.add(j); }
        else b = Math.abs(nilai(x) - it.a) < tol;
        x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++;
      });
      cubaan++;
      if (ok === items.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); if (opt.onOK) opt.onOK(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = (items.length > 1 ? `${ok}/${items.length} ${en ? 'correct. ' : 'betul. '}` : '') + (en ? 'Try again.' : 'Cuba lagi.');
        if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => ctx.revealAll(); box.appendChild(s); }
      }
    };
    box.querySelector('[data-k]').onclick = semak;
    inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
    return box;
  }

  /* ---------- petak kosong jadual nilai menjadi kotak isian (8.2/4 – 8.2/8) ---------- */
  function jadualIsi(ctx, jaw) {
    const en = ctx.en, tb = ctx.txt.querySelector('table'); if (!tb) return null;
    const rows = [...tb.rows], cells = [...rows[1].cells].slice(1).filter(td => !td.textContent.trim());
    if (cells.length !== jaw.length) { console.warn('graphx: petak kosong', cells.length, jaw.length); return null; }
    const inp = cells.map((td, i) => { td.classList.add('gx-cell'); const x = el(`<input class="gx-in" ${jaw[i] < 0 ? 'inputmode="text"' : 'inputmode="decimal"'} autocomplete="off" aria-label="y">`); td.appendChild(x); x.addEventListener('input', () => { if (/[−–]/.test(x.value)) x.value = x.value.replace(/[−–]/g, '-'); }); return x; });
    const box = cubaX(ctx, [], 'fig', { hint: en ? 'Fill in the blank boxes in the table of values.' : 'Isi petak kosong dalam jadual nilai.' });
    const fb = box.querySelector('.lv-fb'), btn = box.querySelector('[data-k]');
    const nilai = x => { const s = String(x.value).replace(/[−–]/g, '-').replace(',', '.').replace(/[^\d.\-]/g, ''); return s === '' ? NaN : parseFloat(s); };
    let cubaan = 0;
    const siap = () => cells.forEach((td, i) => { if (td.querySelector('input')) { td.textContent = num(jaw[i]); td.classList.add('gx-done'); td.classList.remove('gx-cell'); } });
    const semak = () => {
      let ok = 0; inp.forEach((x, i) => { const b = Math.abs(nilai(x) - jaw[i]) < 0.05; x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++; });
      cubaan++;
      if (ok === inp.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); }
      else { fb.className = 'lv-fb no'; fb.textContent = `${ok}/${inp.length} ${en ? 'correct. Try again.' : 'betul. Cuba lagi.'}`; if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => ctx.revealAll(); box.appendChild(s); } }
    };
    btn.onclick = semak; inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
    /* bila semua langkah jalan kerja dipapar, petak diisi dengan jawapan */
    const rvs = [...ctx.txt.querySelectorAll('.rv')];
    const cek = () => { if (rvs.length && rvs.every(r => !r.classList.contains('hid'))) siap(); };
    const ob = new MutationObserver(cek); rvs.forEach(r => ob.observe(r, { attributes: true, attributeFilter: ['class'] })); cek();
    return box;
  }

  /* ---------- lukis lengkung bila kumpulan .rv dalam rajah dipapar; pulang fungsi ulang ---------- */
  function lukisRv(svg) {
    const bentuk = g => [...g.querySelectorAll('path,line,polyline')].filter(s => s.getAttribute('stroke') && s.getAttribute('stroke') !== 'none');
    const anim = (list, tunda) => list.forEach(s => {
      let len = 0; try { len = s.getTotalLength(); } catch (e) { return; } if (!len) return;
      s.style.transition = 'none'; s.style.strokeDasharray = len; s.style.strokeDashoffset = len; s.getBoundingClientRect();
      s.style.transition = `stroke-dashoffset 1100ms ease ${tunda}ms`; s.style.strokeDashoffset = 0;
      setTimeout(() => { s.style.strokeDasharray = ''; s.style.strokeDashoffset = ''; s.style.transition = ''; }, tunda + 1160);
    });
    const rvs = [...svg.querySelectorAll('.rv')];
    const ob = new MutationObserver(ms => ms.forEach(m => { const g = m.target; if (m.oldValue && /\bhid\b/.test(m.oldValue) && !g.classList.contains('hid')) anim(bentuk(g), 0); }));
    rvs.forEach(g => ob.observe(g, { attributes: true, attributeFilter: ['class'], attributeOldValue: true }));
    return () => { let t = 0; rvs.filter(g => !g.classList.contains('hid')).forEach(g => { anim(bentuk(g), t); t += 500; }); };
  }

  /* ---------- plot titik satu demi satu (titik asal disembunyi sementara) ---------- */
  function plotSatu(ctx, svg, P, g, dots, labels, onStep) {
    let tm = [];
    const henti = () => { tm.forEach(clearTimeout); tm = []; };
    const main = () => {
      henti(); g.innerHTML = '';
      const ord = dots.slice().sort((a, b) => at(a, 'cx') - at(b, 'cx'));
      [...ord, ...labels].forEach(e => { e.style.transition = 'none'; e.style.opacity = 0; });
      ord.forEach((d, i) => tm.push(setTimeout(() => {
        const x = at(d, 'cx'), y = at(d, 'cy'), vx = P.iX(x), vy = P.iY(y);
        g.innerHTML = ctx.th(GL(x, P.ay, x, y, C.am) + GL(x, y, P.ax, y, C.am) + RING(x, y, 11, C.am));
        d.style.transition = 'opacity .3s'; d.style.opacity = 1;
        const lb = labels.find(t => Math.abs(at(t, 'y') - y) < 14 && Math.abs(at(t, 'x') - x) < 16); if (lb) { lb.style.transition = 'opacity .3s'; lb.style.opacity = 1; }
        if (onStep) onStep(i, vx, vy);
      }, 250 + i * 900)));
      tm.push(setTimeout(() => { g.innerHTML = ''; [...dots, ...labels].forEach(e => { e.style.opacity = ''; e.style.transition = ''; }); if (onStep) onStep(-1); }, 250 + ord.length * 900 + 600));
    };
    return { main, henti };
  }

  /* ---------- PEMBACA GRAF: seret pada rajah untuk baca nilai x atau y ----------
     o: { fs:[{f, c, xr}], xr:[a,b], yr:[a,b], st, sty, dp, mode:'x'|'y', x, y, ok(x), aktif(), info(mode, v, hasil)→html, el:info } */
  function pembaca(ctx, svg, P, o) {
    const g = lapis(svg), en = ctx.en; tahanLeret(svg);
    let mode = o.mode || 'x', vx = o.x != null ? o.x : 0, vy = o.y != null ? o.y : 0;
    const xr = o.xr || [P.xmin, P.xmax], yr = o.yr || [P.ymin, P.ymax], st = o.st || 0.1, sty = o.sty || st, dp = o.dp != null ? o.dp : 2;
    const snap = (v, s) => Math.round(v / s) * s, cl = (v, r) => Math.max(r[0], Math.min(r[1], v));
    const sah = (F, x) => { const r = F.xr || xr; return x >= r[0] - 1e-9 && x <= r[1] + 1e-9 && (!o.ok || o.ok(x)); };
    const akar = (F, c) => {
      const r = F.xr || xr, N = 2400, out = []; let px = r[0], pv = sah(F, r[0]) ? F.f(r[0]) - c : NaN; if (pv === 0) out.push(r[0]);
      for (let i = 1; i <= N; i++) {
        const x = r[0] + (r[1] - r[0]) * i / N, v = sah(F, x) ? F.f(x) - c : NaN;
        if (v === 0) out.push(x);
        else if (isFinite(pv) && isFinite(v) && pv * v < 0) { let lo = px, hi = x; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if ((F.f(lo) - c) * (F.f(m) - c) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); }
        px = x; pv = v;
      }
      return out;
    };
    const lbl = (x, y, s, col) => { const kanan = x > 360, ly = Math.abs(y - 15 - P.ay) < 12 ? y + 20 : y - 15; return TT(x + (kanan ? -12 : 12), ly, s, col, 15, kanan ? 'end' : 'start'); };
    const draw = () => {
      if (o.aktif && !o.aktif()) { g.innerHTML = ''; if (o.el) o.el.innerHTML = `<span class="gx-mut">${en ? 'Reveal the graph first to read values.' : 'Paparkan graf dahulu untuk membaca nilai.'}</span>`; return; }
      let h = '', hasil = [];
      if (mode === 'x') {
        const xp = P.X(vx);
        o.fs.forEach(F => {
          if (!sah(F, vx)) { hasil.push(null); return; }
          const y = F.f(vx), yp = P.Y(y), col = F.c || C.am; hasil.push(y);
          h += GL(xp, P.ay, xp, yp, col) + GL(xp, yp, P.ax, yp, col) + DOT(xp, yp, 6, col);
          if (!o.tanpaLabel) h += lbl(xp, yp, `(${num(vx, dp)}, ${num(y, dp)})`, col);
        });
        h += `<circle class="lv-drag" cx="${fx(xp)}" cy="${fx(P.ay)}" r="10" fill="${C.am}" stroke="#0E1626" stroke-width="3"/>`;
        if (o.el) o.el.innerHTML = o.info ? o.info('x', vx, hasil) : (en ? `When ${'<i>x</i>'} = ${num(vx, dp)}, <i>y</i> = <b>${hasil.filter(v => v != null).map(v => num(v, dp)).join(', ') || '–'}</b>` : `Apabila <i>x</i> = ${num(vx, dp)}, <i>y</i> = <b>${hasil.filter(v => v != null).map(v => num(v, dp)).join(', ') || '–'}</b>`);
      } else {
        const yp = P.Y(vy); let xs = [];
        o.fs.forEach(F => akar(F, vy).forEach(x => xs.push([x, F.c || C.am])));
        xs.sort((a, b) => a[0] - b[0]);
        const xps = xs.map(v => P.X(v[0])), lo = Math.min(P.ax, ...xps), hi = Math.max(P.ax, ...xps);
        h += GL(xs.length ? lo : P.X(xr[0]), yp, xs.length ? hi : P.X(xr[1]), yp, C.am, 2.5, xs.length ? '6 5' : '3 6');
        xs.forEach(([x, col]) => { const xp = P.X(x); h += GL(xp, yp, xp, P.ay, col) + DOT(xp, yp, 6, col); if (!o.tanpaLabel) h += lbl(xp, yp, `(${num(x, dp)}, ${num(vy, dp)})`, col); });
        hasil = xs.map(v => v[0]);
        h += `<circle class="lv-drag" cx="${fx(P.ax)}" cy="${fx(yp)}" r="10" fill="${C.am}" stroke="#0E1626" stroke-width="3"/>`;
        const dan = en ? ' and ' : ' dan ';
        if (o.el) o.el.innerHTML = o.info ? o.info('y', vy, hasil) : (en ? `When <i>y</i> = ${num(vy, dp)}, <i>x</i> = <b>${hasil.map(v => num(v, dp)).join(dan) || '–'}</b>` : `Apabila <i>y</i> = ${num(vy, dp)}, <i>x</i> = <b>${hasil.map(v => num(v, dp)).join(dan) || '–'}</b>`);
      }
      g.innerHTML = ctx.th(h);
    };
    let drag = false;
    const ikut = e => { const p = svgPt(svg, e); if (mode === 'x') { vx = cl(snap(P.iX(p.x), st), xr); if (o.ok && !o.ok(vx)) { const s = Math.sign(vx) || 1; let k = vx; while (!o.ok(k) && Math.abs(k) < 1e3) k += s * st; vx = cl(snap(k, st), xr); } } else vy = cl(snap(P.iY(p.y), sty), yr); draw(); };
    svg.addEventListener('pointerdown', e => { if (e.target.closest('.gx-tap')) return; if (o.aktif && !o.aktif()) return; drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); ikut(e); if (o.onUser) o.onUser(); });
    svg.addEventListener('pointermove', e => { if (drag) ikut(e); });
    const up = () => { drag = false; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    draw();
    return { draw, set: (m, v) => { mode = m; if (m === 'x') vx = v; else vy = v; draw(); }, mode: () => mode };
  }

  /* bar butang mod pembaca: Cari nilai y / Cari nilai x */
  function barMod(ctx, R, extra = '', hint = false) {
    const en = ctx.en;
    const w = tambah(ctx, `<div class="lv"><div class="gx-row"><button type="button" class="lv-btn on" data-m="x">${en ? 'Find <i>y</i>' : 'Cari nilai <i>y</i>'}</button><button type="button" class="lv-btn" data-m="y">${en ? 'Find <i>x</i>' : 'Cari nilai <i>x</i>'}</button>${extra}${extra ? '</div>' : ''}<p class="lv-info"></p>${extra ? '' : '</div>'}${hint ? `<p class="lv-info gx-mut" style="font-size:.9em">${en ? 'Drag on the graph to move the reading line.' : 'Seret pada graf untuk menggerakkan garis bacaan.'}</p>` : ''}</div>`);
    return w;
  }
  const ikatMod = (w, R, awal) => w.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { w.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); R.set(b.dataset.m, awal[b.dataset.m]); });

  /* ---------- rajah anak panah: objek, imej dan anak panah dibaca daripada rajah asal ---------- */
  function panah(svg) {
    const E = [...svg.querySelectorAll('ellipse')].map(e => ({ e, cx: at(e, 'cx'), cy: at(e, 'cy'), rx: at(e, 'rx'), ry: at(e, 'ry') }));
    const TX = [...svg.querySelectorAll('text')];
    const dots = [...svg.querySelectorAll('circle')].filter(c => Math.abs(at(c, 'r') - 3.5) < 0.01).map(c => {
      const x = at(c, 'cx'), y = at(c, 'cy');
      const t = TX.find(t => Math.abs(at(t, 'y') - y) < 0.6 && Math.abs(at(t, 'x') - x) < 14);
      const ell = E.find(e => Math.abs(e.cx - x) < 40 && Math.abs(e.cy - y) <= e.ry);
      return { c, x, y, t, v: t ? t.textContent.trim() : '', ell, kiri: ell ? x > ell.cx : false };
    });
    const dekat = (x, y, kiri) => dots.filter(d => d.kiri === kiri).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
    const arrows = [...svg.querySelectorAll('line')].filter(l => l.getAttribute('stroke-width') === '2.2').map(l => {
      const a = dekat(at(l, 'x1'), at(l, 'y1'), true), b = dekat(at(l, 'x2'), at(l, 'y2'), false);
      const hd = l.nextElementSibling && l.nextElementSibling.tagName.toLowerCase() === 'path' ? l.nextElementSibling : null;
      return { l, hd, a, b };
    });
    const panel = d => E.indexOf(d.ell) >> 1; /* 2 elips setiap panel */
    return { E, dots, arrows, panel };
  }
  /* titik bergerak sepanjang anak panah */
  function gerak(g, ctx, x1, y1, x2, y2, col, ms, done) {
    const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 7); c.setAttribute('fill', ctx.th(col)); c.setAttribute('stroke', ctx.th('#0E1626')); c.setAttribute('stroke-width', 2); g.appendChild(c);
    const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; c.setAttribute('cx', x1 + (x2 - x1) * e); c.setAttribute('cy', y1 + (y2 - y1) * e); if (k < 1) requestAnimationFrame(step); else { c.remove(); if (done) done(); } };
    requestAnimationFrame(step);
  }
  /* sorot anak panah tertentu (yang lain dikaburkan) */
  function sorot(A, pilih) { A.arrows.forEach(r => { const on = !pilih || pilih.includes(r); r.l.style.opacity = on ? '' : .18; if (r.hd) r.hd.style.opacity = on ? '' : .18; }); }

  /* ===== 8.1/1 Mesin fungsi punca kuasa tiga: ketik input ===== */
  L['8.1/1'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    const A = panah(svg), ins = A.dots.filter(d => d.kiri), g = lapis(svg);
    kecil(svg, '52vh');
    let hit = ''; ins.forEach((d, i) => { hit += `<rect class="gx-tap" data-i="${i}" x="${fx(d.x - 64)}" y="${fx(d.y - 20)}" width="76" height="40" rx="10" fill="#000000" fill-opacity="0"/>`; });
    const gh = lapis(svg); gh.innerHTML = hit;
    const w = tambah(ctx, `<div class="lv"><div class="gx-row">${ins.map((d, i) => `<button type="button" class="lv-btn" data-i="${i}">∛${d.v}</button>`).join('')}<button type="button" class="lv-btn" data-all>▶ ${en ? 'All' : 'Semua'}</button></div><p class="lv-info">${en ? 'Tap an input to send it through the function.' : 'Ketik satu input untuk dihantar melalui fungsi.'}</p></div>`);
    const info = w.querySelector('.lv-info'); let sibuk = false, tok = 0;
    const hantar = (i, done) => {
      const d = ins[i], r = A.arrows.find(a => a.a === d); if (!r) return; const my = ++tok;
      sorot(A, [r]); w.querySelectorAll('[data-i]').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
      g.innerHTML = ctx.th(RING(d.x - 10, d.y, 20, C.am));
      gerak(g, ctx, d.x, d.y, r.b.x, r.b.y, C.am, 750, () => {
        if (my !== tok) return;
        g.innerHTML = ctx.th(RING(d.x - 10, d.y, 20, C.am) + RING(r.b.x + 10, r.b.y, 20, C.gr));
        info.innerHTML = en ? `Input <b>${d.v}</b> → ∛${d.v} = <b>${r.b.v}</b>. One input, only one output.` : `Input <b>${d.v}</b> → ∛${d.v} = <b>${r.b.v}</b>. Satu input, hanya satu output.`;
        if (done) done();
      });
    };
    const klik = i => { if (sibuk) return; hantar(i); };
    w.querySelectorAll('[data-i]').forEach(b => b.onclick = () => klik(+b.dataset.i));
    gh.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => klik(+b.dataset.i)));
    w.querySelector('[data-all]').onclick = () => { if (sibuk) return; sibuk = true; let i = 0; const nx = () => { if (i >= ins.length) { sibuk = false; sorot(A, null); g.innerHTML = ''; w.querySelectorAll('[data-i]').forEach(b => b.classList.remove('on')); info.innerHTML = en ? 'Every input has <b>only one</b> output: this relation is a function.' : 'Setiap input mempunyai <b>hanya satu</b> output: hubungan ini ialah fungsi.'; return; } hantar(i++, () => setTimeout(nx, 450)); }; nx(); };
  };

  /* ===== 8.1/2 Tiga perwakilan dipautkan: rajah anak panah ↔ graf ↔ pasangan tertib ===== */
  L['8.1/2'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    const A = panah(svg), P = peta(svg), objs = A.dots.filter(d => d.kiri).sort((a, b) => a.y - b.y), g = lapis(svg);
    const titik = [...svg.querySelectorAll('circle')].filter(c => Math.abs(at(c, 'r') - 5) < 0.01);
    kecil(svg, '46vh');
    const pas = objs.map(d => { const r = A.arrows.find(a => a.a === d); return [d.v, r ? r.b.v : '?', r]; });
    const gh = lapis(svg);
    gh.innerHTML = objs.map((d, i) => `<rect class="gx-tap" data-i="${i}" x="${fx(d.x - 40)}" y="${fx(d.y - 16)}" width="52" height="32" rx="8" fill="#000000" fill-opacity="0"/>`).join('') + titik.map(c => { const i = pas.findIndex(p => P && Math.abs(P.X(+p[0]) - at(c, 'cx')) < 1); return `<circle class="gx-tap" data-i="${i}" cx="${fx(at(c, 'cx'))}" cy="${fx(at(c, 'cy'))}" r="16" fill="#000000" fill-opacity="0"/>`; }).join('');
    const w = tambah(ctx, `<div class="lv"><div class="gx-row"><span class="gx-mut">${en ? 'Ordered pairs:' : 'Pasangan tertib:'}</span>${pas.map((p, i) => `<button type="button" class="lv-btn" data-i="${i}">(${p[0]}, ${p[1]})</button>`).join('')}</div><p class="lv-info">${en ? 'Tap an element, a point or an ordered pair.' : 'Ketik unsur, titik atau pasangan tertib.'}</p></div>`);
    const info = w.querySelector('.lv-info');
    const pilih = i => {
      const [x, y, r] = pas[i], d = objs[i]; sorot(A, [r]);
      w.querySelectorAll('[data-i]').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
      let h = RING(d.x - 8, d.y, 16, C.am) + RING(r.b.x + 8, r.b.y, 16, C.am);
      if (P) { const xp = P.X(+x), yp = P.Y(+y); h += GL(xp, P.ay, xp, yp, C.am) + GL(xp, yp, P.ax, yp, C.am) + RING(xp, yp, 11, C.am) + TT(xp + 12, yp - 14, `(${x}, ${y})`, C.am, 14, 'start'); }
      g.innerHTML = ctx.th(h);
      info.innerHTML = `<i>f</i>(${x}) = ${x} + 2 = <b>${y}</b> &nbsp;→&nbsp; (${x}, ${y})`;
    };
    w.querySelectorAll('[data-i]').forEach(b => b.onclick = () => pilih(+b.dataset.i));
    gh.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { if (+b.dataset.i >= 0) pilih(+b.dataset.i); }));
  };

  /* ===== 8.1/3, 8.1/4 Jenis hubungan: ketik objek/imej, kira bilangan anak panah ===== */
  function jenis(ctx) {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    const A = panah(svg), g = lapis(svg), gb = lapis(svg), gh = lapis(svg);
    kecil(svg, '50vh');
    gh.innerHTML = A.dots.map((d, i) => `<rect class="gx-tap" data-i="${i}" x="${fx(d.kiri ? d.x - 40 : d.x - 10)}" y="${fx(d.y - 14)}" width="50" height="28" rx="8" fill="#000000" fill-opacity="0"/>`).join('');
    /* label jenis ikut teks slaid (bukan dikira semula) */
    const NM = en ? ['one-to-one function', 'many-to-one function', 'one-to-many relation', 'many-to-many relation'] : ['fungsi satu kepada satu', 'fungsi banyak kepada satu', 'hubungan satu kepada banyak', 'hubungan banyak kepada banyak'];
    const panelN = A.E.length / 2, lbl = ['(a)', '(b)', '(c)', '(d)'], off = ctx.s.n === 4 ? 2 : 0;
    const w = tambah(ctx, `<div class="lv"><div class="gx-row"><button type="button" class="lv-btn" data-k>${en ? 'Count the arrows' : 'Kira anak panah'}</button></div><p class="lv-info">${en ? 'Tap an object or an image in the diagram.' : 'Ketik satu objek atau imej dalam rajah.'}</p></div>`);
    const info = w.querySelector('.lv-info'), kb = w.querySelector('[data-k]');
    let kira = false;
    const badge = () => {
      if (!kira) { gb.innerHTML = ''; return; }
      let h = '';
      A.dots.forEach(d => { if (!d.kiri && A.panel(d) + off === 2) return; const n = A.arrows.filter(a => (d.kiri ? a.a : a.b) === d).length; const bx = d.kiri ? d.ell.cx - d.ell.rx - 16 : d.ell.cx + d.ell.rx + 16; const col = n > 1 ? C.pa : C.gr; h += `<circle cx="${fx(bx)}" cy="${fx(d.y)}" r="11" fill="${col}" stroke="#0E1626" stroke-width="2"/>` + `<text x="${fx(bx)}" y="${fx(d.y + 1)}" fill="#0E1626" font-family="Inter, sans-serif" font-size="13" font-weight="800" text-anchor="middle" dominant-baseline="middle">${n}</text>`; });
      gb.innerHTML = ctx.th(h);
      info.innerHTML = Array.from({ length: panelN }, (_, p) => { const k = p + off; return `${lbl[k]} ${NM[k]} → <b>${k < 2 ? (en ? 'a function' : 'fungsi') : (en ? 'not a function' : 'bukan fungsi')}</b>`; }).join('<br>') + `<br><span class="gx-mut">${en ? 'Number = how many arrows' : 'Nombor = bilangan anak panah'}</span>`;
    };
    kb.onclick = () => { kira = !kira; kb.classList.toggle('on', kira); badge(); };
    const pilih = i => {
      const d = A.dots[i], rs = A.arrows.filter(a => (d.kiri ? a.a : a.b) === d); sorot(A, rs);
      let h = RING(d.kiri ? d.x - 9 : d.x + 9, d.y, 16, C.am);
      rs.forEach(r => { const e = d.kiri ? r.b : r.a; h += RING(e.kiri ? e.x - 9 : e.x + 9, e.y, 16, C.gr); });
      g.innerHTML = ctx.th(h);
      const lain = rs.map(r => (d.kiri ? r.b : r.a).v).join(', ');
      info.innerHTML = d.kiri
        ? (en ? `Object <b>${d.v}</b> → image${rs.length > 1 ? 's' : ''} ${lain} (<b>${rs.length}</b> image${rs.length > 1 ? 's' : ''})` : `Objek <b>${d.v}</b> → imej ${lain} (<b>${rs.length}</b> imej)`)
        : (en ? `Image <b>${d.v}</b> ← object${rs.length > 1 ? 's' : ''} ${lain} (<b>${rs.length}</b> object${rs.length > 1 ? 's' : ''})` : `Imej <b>${d.v}</b> ← objek ${lain} (<b>${rs.length}</b> objek)`);
    };
    gh.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => pilih(+b.dataset.i)));
  }
  L['8.1/3'] = jenis; L['8.1/4'] = jenis;

  /* ===== 8.1/5 Domain, kodomain, objek, imej, julat ===== */
  L['8.1/5'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    const A = panah(svg), g = lapis(svg), gh = lapis(svg), objs = A.dots.filter(d => d.kiri), kod = A.dots.filter(d => !d.kiri);
    const imej = kod.filter(d => A.arrows.some(a => a.b === d)), bukan = kod.filter(d => !imej.includes(d));
    const [eP, eQ] = A.E;
    kecil(svg, '50vh');
    gh.innerHTML = objs.map((d, i) => `<rect class="gx-tap" data-i="${i}" x="${fx(d.x - 44)}" y="${fx(d.y - 18)}" width="56" height="36" rx="8" fill="#000000" fill-opacity="0"/>`).join('');
    const B = en ? [['dom', 'Domain'], ['obj', 'Objects'], ['kod', 'Codomain'], ['imj', 'Images'], ['jul', 'Range']] : [['dom', 'Domain'], ['obj', 'Objek'], ['kod', 'Kodomain'], ['imj', 'Imej'], ['jul', 'Julat']];
    const w = tambah(ctx, `<div class="lv"><div class="gx-row">${B.map(b => `<button type="button" class="lv-btn" data-k="${b[0]}">${b[1]}</button>`).join('')}</div><p class="lv-info">${en ? 'Tap a term, or tap an object in set <i>P</i>.' : 'Ketik satu istilah, atau ketik objek dalam set <i>P</i>.'}</p></div>`);
    const info = w.querySelector('.lv-info');
    const elip = (e, col) => `<ellipse cx="${e.cx}" cy="${e.cy}" rx="${e.rx + 6}" ry="${e.ry + 6}" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="10 6"/>`;
    const cin = (L_, col, kiri) => L_.map(d => RING(kiri ? d.x - 10 : d.x + 10, d.y, 17, col)).join('');
    const senarai = L_ => L_.map(d => d.v).join(', ');
    const SET = {
      dom: () => [elip(eP, C.am) + cin(objs, C.am, true), en ? `Domain = set <i>P</i> = {${senarai(objs)}}` : `Domain = set <i>P</i> = {${senarai(objs)}}`],
      obj: () => [cin(objs, C.am, true), en ? `Objects: <b>${senarai(objs)}</b> (the elements of the domain)` : `Objek: <b>${senarai(objs)}</b> (unsur-unsur domain)`],
      kod: () => [elip(eQ, C.pk) + cin(kod, C.pk, false), en ? `Codomain = set <i>Q</i> = {${senarai(kod)}}` : `Kodomain = set <i>Q</i> = {${senarai(kod)}}`],
      imj: () => [cin(imej, C.gr, false), en ? `Images: <b>${senarai(imej)}</b> (linked to the objects)` : `Imej: <b>${senarai(imej)}</b> (dihubungkan kepada objek)`],
      jul: () => [cin(imej, C.gr, false) + bukan.map(d => GL(d.x + 2, d.y - 12, d.x + 26, d.y + 12, C.rd, 3, '') + GL(d.x + 2, d.y + 12, d.x + 26, d.y - 12, C.rd, 3, '')).join(''), en ? `Range = {${senarai(imej)}}. ${senarai(bukan)} is not an image, so it is not in the range.` : `Julat = {${senarai(imej)}}. ${senarai(bukan)} bukan imej, maka tidak termasuk dalam julat.`]
    };
    w.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { w.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('on', x === b)); sorot(A, null); const [h, t] = SET[b.dataset.k](); g.innerHTML = ctx.th(h); info.innerHTML = t; });
    gh.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => {
      const d = objs[+b.dataset.i], r = A.arrows.find(a => a.a === d); if (!r) return;
      w.querySelectorAll('[data-k]').forEach(x => x.classList.remove('on')); sorot(A, [r]);
      g.innerHTML = ctx.th(RING(d.x - 10, d.y, 17, C.am) + RING(r.b.x + 10, r.b.y, 17, C.gr));
      info.innerHTML = `<i>f</i>(${d.v}) = ${RT(d.v)} = <b>${r.b.v}</b> &nbsp;·&nbsp; ${en ? 'object' : 'objek'} ${d.v} → ${en ? 'image' : 'imej'} ${r.b.v}`;
    }));
  };

  /* ===== 8.1/6 Contoh 3: plot pasangan tertib pada graf + Cuba dulu ===== */
  L['8.1/6'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return; const P = peta(svg); if (!P) return;
    cubaX(ctx, [{ l: '(a) {(1,', a: 2 }, { l: '), (2,', a: 4 }, { l: '), (3,', a: 6, u: ')}' }, { l: '(d)', ops: ['<i>y</i> = <i>x</i> + 2', '<i>y</i> = 2<i>x</i>', '<i>y</i> = <i>x</i>²'], a: 1 }], 'fig', { k: 1 });
    kecil(svg, '40vh'); tahanLeret(svg);
    const g = lapis(svg), w = tambah(ctx, `<div class="lv"><div class="gx-row"><button type="button" class="lv-btn" data-r>↻ ${en ? 'Clear' : 'Padam'}</button><p class="lv-info">${en ? 'Tap the grid to plot the points of <i>f</i>(<i>x</i>) = 2<i>x</i>.' : 'Ketik grid untuk memplot titik bagi <i>f</i>(<i>x</i>) = 2<i>x</i>.'}</p></div></div>`);
    ctx.fig.insertBefore(w, ctx.fig.querySelector('.lv-cuba'));
    const info = w.querySelector('.lv-info'); let betul = {}, salah = null;
    const draw = () => {
      let h = '';
      Object.keys(betul).forEach(x => { const xp = P.X(+x), yp = P.Y(2 * x); h += DOT(xp, yp, 7, C.gr) + TT(xp - 12, yp + 4, `(${x}, ${2 * x})`, C.gr, 14, 'end'); });
      if (salah) { const xp = P.X(salah[0]), yp = P.Y(salah[1]); h += GL(xp - 7, yp - 7, xp + 7, yp + 7, C.rd, 3.5, '') + GL(xp - 7, yp + 7, xp + 7, yp - 7, C.rd, 3.5, ''); }
      g.innerHTML = ctx.th(h);
    };
    svg.addEventListener('pointerdown', e => {
      const p = svgPt(svg, e), x = Math.round(P.iX(p.x)), y = Math.round(P.iY(p.y));
      if (x < 0 || x > P.xmax || y < 0 || y > P.ymax) return;
      if ([1, 2, 3].includes(x) && y === 2 * x) { betul[x] = 1; salah = null; const n = Object.keys(betul).length; info.innerHTML = n === 3 ? (en ? '<b>All 3 points plotted!</b> (1, 2), (2, 4), (3, 6)' : '<b>Ketiga-tiga titik telah diplot!</b> (1, 2), (2, 4), (3, 6)') : (en ? `(${x}, ${y}) is correct: 2 × ${x} = ${y}. ${n}/3` : `(${x}, ${y}) betul: 2 × ${x} = ${y}. ${n}/3`); }
      else { salah = [x, y]; info.innerHTML = en ? `(${x}, ${y}) is not an ordered pair of <i>f</i>. Try again.` : `(${x}, ${y}) bukan pasangan tertib bagi <i>f</i>. Cuba lagi.`; }
      draw();
    });
    w.querySelector('[data-r]').onclick = () => { betul = {}; salah = null; draw(); info.innerHTML = en ? 'Tap the grid to plot the points of <i>f</i>(<i>x</i>) = 2<i>x</i>.' : 'Ketik grid untuk memplot titik bagi <i>f</i>(<i>x</i>) = 2<i>x</i>.'; };
  };

  /* ===== 8.2/1 Jadual nilai ↔ titik pada satah Cartes ===== */
  L['8.2/1'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx), tb = ctx.txt.querySelector('table'); if (!svg || !tb) return; const P = peta(svg); if (!P) return;
    const g = lapis(svg), gh = lapis(svg);
    const dots = [...svg.querySelectorAll('circle')].filter(c => Math.abs(at(c, 'r') - 5.5) < 0.01);
    const labels = [...svg.querySelectorAll('text')].filter(t => /^\(/.test(t.textContent.trim()));
    const rows = [...tb.rows], nc = rows[0].cells.length - 1;
    kecil(svg, '50vh');
    const xv = i => rows[0].cells[i + 1].textContent.trim(), yv = i => rows[1].cells[i + 1].textContent.trim();
    const val = s => parseFloat(s.replace(/[−–]/g, '-'));
    const w = tambah(ctx, `<div class="lv"><div class="gx-row"><button type="button" class="lv-btn" data-p>▶ ${en ? 'Plot one by one' : 'Plot satu demi satu'}</button></div><p class="lv-info">${en ? 'Tap a column of the table or a point.' : 'Ketik satu lajur jadual atau satu titik.'}</p></div>`);
    const info = w.querySelector('.lv-info');
    const hl = i => rows.forEach(r => [...r.cells].forEach((c, k) => c.classList.toggle('gx-hl', k === i + 1)));
    const pilih = i => {
      pl.henti(); hl(i); const x = val(xv(i)), y = val(yv(i)), xp = P.X(x), yp = P.Y(y);
      g.innerHTML = ctx.th(GL(xp, P.ay, xp, yp, C.am) + GL(xp, yp, P.ax, yp, C.am) + RING(xp, yp, 11, C.am));
      info.innerHTML = en ? `<i>x</i> = ${xv(i)}, <i>y</i> = ${yv(i)} → point <b>(${xv(i)}, ${yv(i)})</b>` : `<i>x</i> = ${xv(i)}, <i>y</i> = ${yv(i)} → titik <b>(${xv(i)}, ${yv(i)})</b>`;
    };
    for (let i = 0; i < nc; i++) rows.forEach(r => { const c = r.cells[i + 1]; c.classList.add('gx-tap'); c.addEventListener('click', () => pilih(i)); });
    gh.innerHTML = dots.map(d => { const x = P.iX(at(d, 'cx')); let i = -1; for (let k = 0; k < nc; k++) if (Math.abs(val(xv(k)) - x) < 0.01) i = k; return `<circle class="gx-tap" data-i="${i}" cx="${fx(at(d, 'cx'))}" cy="${fx(at(d, 'cy'))}" r="16" fill="#000000" fill-opacity="0"/>`; }).join('');
    gh.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { if (+b.dataset.i >= 0) pilih(+b.dataset.i); }));
    const pl = plotSatu(ctx, svg, P, g, dots, labels, (i, x, y) => {
      if (i < 0) { hl(-9); info.innerHTML = en ? 'All the ordered pairs are plotted.' : 'Semua pasangan tertib telah diplot.'; return; }
      let k = -1; for (let j = 0; j < nc; j++) if (Math.abs(val(xv(j)) - x) < 0.01) k = j; hl(k);
      info.innerHTML = en ? `Plot (${num(x)}, ${num(y)})` : `Plot (${num(x)}, ${num(y)})`;
    });
    w.querySelector('[data-p]').onclick = pl.main;
  };

  /* ===== 8.2/2 Langkah melukis graf: bina rajah langkah demi langkah ===== */
  L['8.2/2'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return; const P = peta(svg); if (!P) return;
    const E = asal(ctx), steps = [...ctx.txt.querySelectorAll('.sl-steps > li')];
    const grp = { paksi: [], titik: [], garis: [], label: [] };
    E.forEach(({ e, st, fi }) => {
      const t = e.tagName.toLowerCase();
      if (t === 'polyline') grp.garis.push(e);
      else if (t === 'circle') grp.titik.push(e);
      else if (t === 'text' && fi === '#F472B6') grp.label.push(e);
      else if (st === '#94A3B8' || (t === 'text' && fi === '#94A3B8')) grp.paksi.push(e);
    });
    const tspan = e => e.tagName.toLowerCase() === 'tspan';
    grp.paksi = grp.paksi.filter(e => !tspan(e)); grp.label = grp.label.filter(e => !tspan(e));
    const pts = grp.titik.map(c => [P.iX(at(c, 'cx')), P.iY(at(c, 'cy'))]).sort((a, b) => a[0] - b[0]);
    kecil(svg, '50vh');
    const T1 = en ? ['Table of values', 'Draw the axes', 'Plot the points', 'Join the points'] : ['Jadual nilai', 'Lukis paksi', 'Plot titik', 'Sambung titik'];
    const w = tambah(ctx, `<div class="lv"><div class="gx-row">${T1.map((t, i) => `<button type="button" class="lv-btn" data-s="${i + 1}">${i + 1}. ${t}</button>`).join('')}</div><div class="lv-info"></div></div>`);
    const info = w.querySelector('.lv-info'); let tm = [];
    const jad = `<table class="gx-mini"><tr><th><i>x</i></th>${pts.map(p => `<td>${num(p[0])}</td>`).join('')}</tr><tr><th><i>y</i></th>${pts.map(p => `<td>${num(p[1])}</td>`).join('')}</tr></table>`;
    const nampak = (L_, on, ms = 0) => L_.forEach(e => { e.style.transition = ms ? `opacity ${ms}ms` : 'none'; e.style.opacity = on ? 1 : 0; });
    const lukis = s => { let len = 0; try { len = s.getTotalLength(); } catch (e) { return; } s.style.transition = 'none'; s.style.strokeDasharray = len; s.style.strokeDashoffset = len; s.getBoundingClientRect(); s.style.transition = 'stroke-dashoffset 1200ms ease'; s.style.strokeDashoffset = 0; tm.push(setTimeout(() => { s.style.strokeDasharray = ''; s.style.strokeDashoffset = ''; }, 1260)); };
    const pergi = k => {
      tm.forEach(clearTimeout); tm = [];
      w.querySelectorAll('[data-s]').forEach(b => b.classList.toggle('on', +b.dataset.s === k));
      steps.forEach((li, i) => li.classList.toggle('gx-hl', i === k - 1));
      nampak(grp.paksi, k >= 2, k === 2 ? 600 : 0); nampak(grp.titik, k >= 3 && k !== 3); nampak(grp.garis, k >= 4); nampak(grp.label, k >= 4, k === 4 ? 400 : 0);
      if (k === 2) grp.paksi.filter(e => e.tagName.toLowerCase() !== 'text').forEach(lukis);
      if (k === 3) grp.titik.slice().sort((a, b) => at(a, 'cx') - at(b, 'cx')).forEach((c, i) => tm.push(setTimeout(() => { c.style.transition = 'opacity .3s'; c.style.opacity = 1; }, 200 + i * 350)));
      if (k === 4) grp.garis.forEach(lukis);
      info.innerHTML = k === 1 ? jad : k === 2 ? (en ? 'Draw the <i>x</i>-axis and the <i>y</i>-axis with the given scale.' : 'Lukis paksi-<i>x</i> dan paksi-<i>y</i> dengan skala yang diberikan.')
        : k === 3 ? (en ? 'Plot the points ' : 'Plot titik ') + pts.map(p => `(${num(p[0])}, ${num(p[1])})`).join(', ')
          : (en ? 'Join the points with a straight line: <b><i>y</i> = 2<i>x</i> + 1</b>' : 'Sambung titik dengan garis lurus: <b><i>y</i> = 2<i>x</i> + 1</b>');
    };
    w.querySelectorAll('[data-s]').forEach(b => b.onclick = () => pergi(+b.dataset.s));
  };

  /* ===== 8.2/3 Contoh 4: Cuba dulu dalam bentuk jadual nilai ===== */
  L['8.2/3'] = ctx => {
    const en = ctx.en;
    const A = [[-2, -1, 0, 1], [6, 5, 4, 3]], B = [[-1, 0, 1, 2], [-1, -3, -1, 5]];
    const baris = (lb, fn, D) => `<tr><th rowspan="2">${lb}</th><th><i>x</i></th>${D[0].map(v => `<td>${num(v)}</td>`).join('')}</tr><tr><th><i>y</i></th>${D[1].map((v, i) => `<td><input class="gx-in" data-a="${v}" ${v < 0 ? 'inputmode="text"' : 'inputmode="decimal"'} autocomplete="off" aria-label="${fn}, x = ${num(D[0][i])}"></td>`).join('')}</tr>`;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b><div class="gx-tblw"><table class="gx-tbl">${baris('(a)', 'y = 4 − x', A)}${baris('(b)', 'y = 2x² − 3', B)}</table></div><button type="button" class="lv-btn" data-k>${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    ctx.fig.insertBefore(box, ctx.fig.firstChild);
    const inp = [...box.querySelectorAll('input')], fb = box.querySelector('.lv-fb');
    inp.forEach(x => x.addEventListener('input', () => { if (/[−–]/.test(x.value)) x.value = x.value.replace(/[−–]/g, '-'); }));
    let cubaan = 0;
    const semak = () => {
      let ok = 0; inp.forEach(x => { const s = String(x.value).replace(/[−–]/g, '-').replace(',', '.').replace(/[^\d.\-]/g, ''); const b = s !== '' && Math.abs(parseFloat(s) - +x.dataset.a) < 0.05; x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++; });
      cubaan++;
      if (ok === inp.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); }
      else { fb.className = 'lv-fb no'; fb.textContent = `${ok}/${inp.length} ${en ? 'correct. Try again.' : 'betul. Cuba lagi.'}`; if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => ctx.revealAll(); box.appendChild(s); } }
    };
    box.querySelector('[data-k]').onclick = semak; inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
    /* jadual jawapan dalam rajah dipapar → kotak cuba disorok (jawapan sudah ada) */
    const rvs = [...ctx.fig.querySelectorAll('.rv')];
    const cek = () => { box.style.display = rvs.some(r => !r.classList.contains('hid')) ? 'none' : ''; };
    const ob = new MutationObserver(cek); rvs.forEach(r => ob.observe(r, { attributes: true, attributeFilter: ['class'] })); cek();
    /* ketik lajur jadual jawapan → sorot jalan kerja yang sepadan */
    const lang = [...ctx.txt.querySelectorAll('.rv')], kerja = [lang.slice(0, 4), lang.slice(4, 8)];
    rvs.forEach((r, k) => { const tb = r.querySelector('table'); if (!tb) return; [...tb.rows].forEach(tr => [...tr.cells].slice(1).forEach((td, i) => { td.classList.add('gx-tap'); td.addEventListener('click', () => {
      ctx.fig.querySelectorAll('.gx-hl').forEach(x => x.classList.remove('gx-hl')); lang.forEach(x => x.classList.remove('gx-hl'));
      [...tb.rows].forEach(rr => rr.cells[i + 1].classList.add('gx-hl')); if (kerja[k][i]) kerja[k][i].classList.add('gx-hl');
    }); })); });
  };

  /* ===== 8.2/4 – 8.2/8 Graf fungsi: isi jadual, plot titik, lukis graf, baca nilai ===== */
  function grafFungsi(ctx, jaw, f, o = {}) {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return; const P = peta(svg); if (!P) return;
    jadualIsi(ctx, jaw);
    const ulang = lukisRv(svg);
    const E = asal(ctx), curveG = [...svg.querySelectorAll('.rv')];
    const dots = E.filter(x => x.e.tagName.toLowerCase() === 'circle' && x.fi === '#F472B6').map(x => x.e);
    kecil(svg, o.h || '40vh');
    const g0 = lapis(svg);
    const w = tambah(ctx, `<div class="lv"><div class="gx-row"><button type="button" class="lv-btn" data-p>▶ ${en ? 'Plot the points' : 'Plot titik'}</button><button type="button" class="lv-btn" data-u>↻ ${en ? 'Draw the graph' : 'Lukis graf'}</button></div><p class="lv-info"></p></div>`);
    const info = w.querySelector('.lv-info');
    const aktif = () => curveG.length && curveG.every(r => !r.classList.contains('hid'));
    const R = pembaca(ctx, svg, P, { fs: [{ f }], x: o.x != null ? o.x : 1, st: o.st || 0.1, dp: o.dp != null ? o.dp : 2, ok: o.ok, aktif, el: info });
    const ob = new MutationObserver(() => R.draw()); curveG.forEach(r => ob.observe(r, { attributes: true, attributeFilter: ['class'] }));
    const pl = plotSatu(ctx, svg, P, g0, dots, [], (i, x, y) => { info.innerHTML = i < 0 ? (en ? 'All points from the table are plotted.' : 'Semua titik daripada jadual telah diplot.') : `${en ? 'Plot' : 'Plot'} (${num(x)}, ${num(y)})`; if (i < 0) R.draw(); });
    w.querySelector('[data-p]').onclick = pl.main;
    w.querySelector('[data-u]').onclick = () => { if (!aktif()) { info.innerHTML = en ? 'Press “Next step” to reveal the graph first.' : 'Tekan “Langkah seterusnya” untuk memaparkan graf dahulu.'; return; } ulang(); };
  }
  L['8.2/4'] = ctx => grafFungsi(ctx, [-1, 1, 5], x => 2 * x + 1);
  L['8.2/5'] = ctx => grafFungsi(ctx, [-5, -9, -5], x => x * x - 2 * x - 8);
  L['8.2/6'] = ctx => grafFungsi(ctx, [18, 9, 2], x => 10 - x * x * x);
  L['8.2/7'] = ctx => grafFungsi(ctx, [-4, 12, 4], x => 12 / x, { ok: x => Math.abs(x) >= 0.9 - 1e-9 });
  L['8.2/8'] = ctx => grafFungsi(ctx, [0.44, 16, 0.44], x => 4 / (x * x), { ok: x => Math.abs(x) >= 0.5 - 1e-9 });

  /* ===== 8.2/9 – 8.2/11 Tafsiran graf: garis bacaan boleh diseret ===== */
  function tafsir(ctx, f, o = {}) {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return null; const P = peta(svg); if (!P) return null;
    kecil(svg, o.h || '46vh');
    const w = barMod(ctx, null, '', o.hint), info = w.querySelector('.lv-info');
    const awal = { x: o.x != null ? o.x : 1, y: o.y != null ? o.y : 3 };
    const steps = [...ctx.txt.querySelectorAll('.sl-steps > li')];
    const R = pembaca(ctx, svg, P, { fs: [{ f }], x: awal.x, y: awal.y, st: o.st || 0.1, sty: o.sty || 0.1, xr: o.xr, yr: o.yr, el: info, info: o.info });
    w.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { w.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); R.set(b.dataset.m, awal[b.dataset.m]); if (o.hlStep) steps.forEach((li, i) => li.classList.toggle('gx-hl', i === (b.dataset.m === 'x' ? 0 : 1))); });
    if (o.hlStep) steps.forEach((li, i) => li.classList.toggle('gx-hl', i === 0));
    return { R, w, P, svg };
  }
  L['8.2/9'] = ctx => tafsir(ctx, x => 2 * x + 1, { x: 1, y: 5, hlStep: true, hint: true });
  L['8.2/10'] = ctx => { cubaX(ctx, [{ l: '(a) <i>y</i> =', a: 5 }, { l: '(b) <i>x</i> =', a: 3 }], 'fig', { k: 1 }); tafsir(ctx, x => 2 * x + 1, { x: 1, y: 3, h: '42vh' }); };
  L['8.2/11'] = ctx => { cubaX(ctx, [{ l: '(a) <i>y</i> =', a: 1 }, { l: '(b) <i>x</i> =', a: 3, g: 'b' }, { l: ctx.en ? 'and' : 'dan', a: -3, g: 'b' }], 'fig', { k: 1 }); tafsir(ctx, x => x * x - 3, { x: 1, y: 1, h: '42vh' }); };

  /* ===== 8.2/12 Bola dijatuhkan: baca tinggi / masa ===== */
  L['8.2/12'] = ctx => {
    const en = ctx.en;
    cubaX(ctx, [{ l: '(a)', a: 4, u: en ? ' metres' : ' meter' }, { l: en ? '(b) minute' : '(b) minit ke-', a: 3 }], 'fig', { k: 1 });
    tafsir(ctx, x => 6 - 2 * x, { h: '42vh', x: 0.5, y: 5, xr: [0, 3], yr: [0, 6], info: (m, v, h) => m === 'x'
      ? (en ? `At minute ${num(v)}, the ball is <b>${h[0] != null ? num(h[0]) : '–'} m</b> above the ground.` : `Pada minit ke-${num(v)}, bola berada <b>${h[0] != null ? num(h[0]) : '–'} m</b> dari tanah.`)
      : (en ? `The ball is ${num(v)} m above the ground at minute <b>${h.length ? num(h[0]) : '–'}</b>.` : `Bola berada ${num(v)} m dari tanah pada minit ke-<b>${h.length ? num(h[0]) : '–'}</b>.`) });
  };

  /* ===== 8.2/13, 8.2/14 Keuntungan mi goreng ===== */
  const infoMi = en => (m, v, h) => m === 'x'
    ? (en ? `${num(v)} packets sold → profit <b>RM${h[0] != null ? num(h[0]) : '–'}</b>` : `${num(v)} bungkus dijual → keuntungan <b>RM${h[0] != null ? num(h[0]) : '–'}</b>`)
    : (en ? `Profit RM${num(v)} → <b>${h.length ? num(h[0]) : '–'}</b> packets` : `Keuntungan RM${num(v)} → <b>${h.length ? num(h[0]) : '–'}</b> bungkus`);
  L['8.2/13'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return; const P = peta(svg); if (!P) return;
    cubaX(ctx, [{ l: '(a) RM', a: 8 }, { l: '(b)', a: 50 }, { l: '(c) RM', a: 12 }, { l: '(e) RM', a: 24 },
      { l: en ? '(d) Profit ___ as the number of packets sold increases.' : '(d) Keuntungan ___ jika bilangan bungkus yang dijual bertambah.', ops: en ? ['increases', 'decreases', 'stays the same'] : ['meningkat', 'berkurang', 'tidak berubah'], a: 0 }], 'fig', { k: 1 });
    kecil(svg, '33vh');
    pembaca(ctx, svg, P, { fs: [{ f: x => 0.4 * x }], xr: [0, 50], st: 1, x: 10, dp: 1 });
  };
  L['8.2/14'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return; const P = peta(svg); if (!P) return;
    kecil(svg, '46vh');
    const pre = [['(a)', 'x', 20], ['(b)', 'y', 20], ['(c)', 'x', 30], ['(e)', 'x', 60]];
    const w = barMod(ctx, null, pre.map((p, i) => `<button type="button" class="lv-btn" data-q="${i}">${p[0]}</button>`).join('')), info = w.querySelector('.lv-info');
    const steps = [...ctx.txt.querySelectorAll('.sl-steps > li')], idx = [0, 1, 2, 4];
    const R = pembaca(ctx, svg, P, { fs: [{ f: x => 0.4 * x }], xr: [0, 60], yr: [0, 24], st: 1, sty: 1, x: 10, y: 10, dp: 1, el: info, info: infoMi(en) });
    const mb = [...w.querySelectorAll('[data-m]')], qb = [...w.querySelectorAll('[data-q]')];
    const hl = (m, q) => { mb.forEach(x => x.classList.toggle('on', x.dataset.m === m)); qb.forEach((x, i) => x.classList.toggle('on', i === q)); steps.forEach((li, i) => li.classList.toggle('gx-hl', q >= 0 && i === idx[q])); };
    mb.forEach(b => b.onclick = () => { hl(b.dataset.m, -1); R.set(b.dataset.m, 10); });
    qb.forEach((b, i) => b.onclick = () => { hl(pre[i][1], i); R.set(pre[i][1], pre[i][2]); });
  };

  /* ===== 8.2/15, 8.2/16 Simpanan Johan dan Erika: garis bacaan berganda ===== */
  function simpanan(ctx, pre) {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return null; const P = peta(svg); if (!P) return null;
    const fJ = x => 5 * x, fE = x => 30 + 2 * x;
    const w = tambah(ctx, `<div class="lv">${pre ? `<div class="gx-row">${pre.map((p, i) => `<button type="button" class="lv-btn" data-q="${i}">${p[0]}</button>`).join('')}</div>` : ''}<p class="lv-info"></p>${pre ? '' : `<p class="lv-info gx-mut" style="font-size:.9em">${en ? 'Drag on the graph to change the day.' : 'Seret pada graf untuk menukar hari.'}</p>`}</div>`);
    const info = w.querySelector('.lv-info:not(.gx-mut)');
    const R = pembaca(ctx, svg, P, { fs: [{ f: fJ, c: C.pk }, { f: fE, c: C.gr }], xr: [0, 30], st: 1, x: 5, dp: 0, el: info, tanpaLabel: true,
      info: (m, v, h) => { const d = Math.abs(h[0] - h[1]); return en ? `Day ${num(v)}: <span style="color:var(--pk)">Johan RM${num(h[0])}</span>, <span style="color:var(--gr)">Erika RM${num(h[1])}</span> · difference <b>RM${num(d)}</b>${d === 0 ? ' (same)' : ''}` : `Hari ke-${num(v)}: <span style="color:var(--pk)">Johan RM${num(h[0])}</span>, <span style="color:var(--gr)">Erika RM${num(h[1])}</span> · beza <b>RM${num(d)}</b>${d === 0 ? ' (sama)' : ''}`; } });
    if (pre) w.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { w.querySelectorAll('[data-q]').forEach(x => x.classList.toggle('on', x === b)); R.set('x', pre[+b.dataset.q][1]); });
    return { R, svg };
  }
  L['8.2/15'] = ctx => {
    const en = ctx.en;
    cubaX(ctx, [{ l: '(a)(i) RM', a: 75 }, { l: '(ii) RM', a: 60 }, { l: en ? '(b) day' : '(b) hari ke-', a: 10 }, { l: en ? '(c) day' : '(c) hari ke-', a: 20 }, { l: '(d)', ops: ['Johan', 'Erika'], a: 0 }], 'fig');
    kecil(svgOf(ctx), '36vh');
    simpanan(ctx, null);
  };
  L['8.2/16'] = ctx => { kecil(svgOf(ctx), '46vh'); simpanan(ctx, [['(a) 15', 15], ['(b) 10', 10], ['(c) 20', 20], ['(d) 30', 30]]); };

  /* ===== 8.2/17, 8.2/18 Jibam dan batu: animasi masa ===== */
  function jibam(ctx, pre) {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return; const P = peta(svg); if (!P) return;
    const fJ = t => 8 + 2 * t - t * t, fB = t => 4 * t, g = lapis(svg); tahanLeret(svg);
    const w = tambah(ctx, `<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn" data-p>▶</button><label>${en ? 'Time' : 'Masa'} <input class="gx-t" type="range" min="0" max="4" step="0.1" value="0"></label><span class="lv-n">0</span></div>${pre ? `<div class="gx-row">${pre.map((p, i) => `<button type="button" class="lv-btn" data-q="${i}">${p[0]}</button>`).join('')}</div>` : ''}<p class="lv-info"></p></div>`);
    const rg = w.querySelector('input'), out = w.querySelector('.lv-n'), info = w.querySelector('.lv-info'); let tm = null, q = -1;
    const draw = () => {
      const t = +rg.value, xp = P.X(t), yj = fJ(t), yp = P.Y(yj); out.textContent = num(t, 1) + ' s';
      let h = GL(xp, P.ay, xp, P.Y(Math.max(yj, Math.min(4 * t, 8)) ), C.mu, 1.5, '3 5');
      h += GL(xp, yp, P.ax, yp, C.pk, 2, '6 5');
      const tb = Math.min(t, 2), xb = P.X(tb), yb = P.Y(fB(tb));
      if (t >= 2 - 1e-9) h += `<circle cx="${fx(xb)}" cy="${fx(yb)}" r="16" fill="${C.am}33" stroke="${C.am}" stroke-width="3"/>` + TT(xb - 12, yb - 26, en ? 'Hit! (2, 8)' : 'Kena! (2, 8)', C.am, 15, 'end');
      h += DOT(xb, yb, 8, C.gr);
      h += DOT(xp, yp, 10, C.pk) + TT(xp, yp + 1, 'J', '#0E1626', 12, 'middle', 900).replace(/ paint-order="stroke" stroke="#0E1626" stroke-width="5" stroke-linejoin="round"/, '');
      if (q >= 0) { const [, , , px, py] = pre[q]; h += GL(P.X(px), P.ay, P.X(px), P.Y(py), C.am) + GL(P.X(px), P.Y(py), P.ax, P.Y(py), C.am) + RING(P.X(px), P.Y(py), 12, C.am) + TT(P.X(px) + 14, P.Y(py) - 16, `(${px}, ${py})`, C.am, 15, 'start'); }
      g.innerHTML = ctx.th(h);
      info.innerHTML = q >= 0 ? pre[q][2] : (en ? `<i>t</i> = ${num(t, 1)} s: <span style="color:var(--pk)">Jibam ${num(yj)} m</span>, <span style="color:var(--gr)">${en ? 'stone' : 'batu'} ${num(fB(tb))} m</span>` : `<i>t</i> = ${num(t, 1)} s: <span style="color:var(--pk)">Jibam ${num(yj)} m</span>, <span style="color:var(--gr)">batu ${num(fB(tb))} m</span>`);
    };
    const henti = () => { clearInterval(tm); tm = null; w.querySelector('[data-p]').textContent = '▶'; };
    rg.oninput = () => { henti(); q = -1; w.querySelectorAll('[data-q]').forEach(x => x.classList.remove('on')); draw(); };
    w.querySelector('[data-p]').onclick = () => { if (tm) { henti(); return; } q = -1; w.querySelectorAll('[data-q]').forEach(x => x.classList.remove('on')); if (+rg.value >= 4) rg.value = 0; w.querySelector('[data-p]').textContent = '⏸'; tm = setInterval(() => { rg.value = Math.min(4, +rg.value + 0.05).toFixed(2); draw(); if (+rg.value >= 4) henti(); }, 50); };
    if (pre) w.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { henti(); q = +b.dataset.q; w.querySelectorAll('[data-q]').forEach(x => x.classList.toggle('on', x === b)); rg.value = pre[q][1]; draw(); });
    draw();
    return w;
  }
  L['8.2/17'] = ctx => {
    cubaX(ctx, [{ l: '(a)', a: 9, u: ' m' }, { l: ctx.en ? '(b) second' : '(b) saat ke-', a: 2 }, { l: ctx.en ? '(c) second' : '(c) saat ke-', a: 4 }], 'fig');
    kecil(svgOf(ctx), '40vh'); jibam(ctx, null);
  };
  L['8.2/18'] = ctx => {
    const en = ctx.en; kecil(svgOf(ctx), '44vh');
    jibam(ctx, [
      [en ? '(a) Maximum' : '(a) Maksimum', 1, en ? 'Maximum point (1, 9): maximum height <b>9 m</b>' : 'Titik maksimum (1, 9): ketinggian maksimum <b>9 m</b>', 1, 9],
      [en ? '(b) Intersection' : '(b) Persilangan', 2, en ? 'Intersection point (2, 8): the stone hits Jibam at second <b>2</b>' : 'Titik persilangan (2, 8): batu mengenai Jibam pada saat ke-<b>2</b>', 2, 8],
      [en ? '(c) Ground' : '(c) Tanah', 4, en ? '<i>y</i> = 0, <i>x</i> = 4: Jibam touches the ground at second <b>4</b>' : '<i>y</i> = 0, <i>x</i> = 4: Jibam menyentuh tanah pada saat ke-<b>4</b>', 4, 0]]);
  };
})();
