'use strict';
/* =================== Bab 7 Koordinat · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Teks slaid kekal; rajah statik ditambah interaksi
   atau diganti dengan rajah yang boleh dimain (keadaan awal sama dengan rajah asal). Cetakan kekal statik.
   Semua warna dilukis dalam palet gelap (C.*) dan ditukar dengan ctx.th() untuk mod cerah / tema bab. */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, fx, el, svgPt, lukisAnim } = window.TMLV;
  const GR = '#26344F', HALO = '#0E1626', MU3 = '#B6C2D3';

  /* ---------- pembantu teks & nombor ---------- */
  const TT = (x, y, s, col, size = 16, w = 700, anc = 'middle') => `<text x="${fx(x)}" y="${fx(y)}" fill="${col}" font-family="Inter, sans-serif" font-size="${size}" font-weight="${w}" text-anchor="${anc}" dominant-baseline="middle" paint-order="stroke" stroke="${HALO}" stroke-width="5" stroke-linejoin="round">${s}</text>`;
  const it = s => `<tspan font-style="italic">${s}</tspan>`;
  const sb = s => `<tspan baseline-shift="sub" font-size="70%">${s}</tspan>`;
  const ln = (x1, y1, x2, y2, col, w = 2.5, dash) => `<line x1="${fx(x1)}" y1="${fx(y1)}" x2="${fx(x2)}" y2="${fx(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const dot = (x, y, col = C.tx, r = 5.5) => `<circle cx="${fx(x)}" cy="${fx(y)}" r="${r}" fill="${col}" stroke="${HALO}" stroke-width="2"/>`;
  /* titik boleh seret: cincin lembut + kawasan sentuh besar */
  const drag = (id, x, y, col = C.tx) => `<circle cx="${fx(x)}" cy="${fx(y)}" r="12" fill="${col}" fill-opacity="0.22" stroke="${col}" stroke-width="1.5" stroke-opacity="0.6"/>${dot(x, y, col, 6.5)}<circle class="lv-drag" data-p="${id}" cx="${fx(x)}" cy="${fx(y)}" r="22" fill="transparent"/>`;
  const nf = v => { const r = Math.round(v * 100) / 100; return (r < 0 ? '−' : '') + String(Math.abs(r)); };
  const pn = v => v < 0 ? `(${nf(v)})` : nf(v);                       /* kurungan bagi nombor negatif */
  const dS = d => Math.abs(d - Math.round(d)) < 1e-9 ? String(Math.round(d)) : d.toFixed(2);
  const R = x => typeof rt === 'function' ? rt(x) : `√(${x})`;         /* punca kuasa dua, bar penuh (teras/asas.js) */
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const I = s => `<i>${s}</i>`, X = n => `<i>x</i><sub>${n}</sub>`, Y = n => `<i>y</i><sub>${n}</sub>`;
  const u = (n, en) => en ? (Math.abs(n) === 1 ? 'unit' : 'units') : 'unit';
  const pt = (x, y) => `(${nf(x)}, ${nf(y)})`;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- satah Cartes (susun atur sama dengan rajah asal) ---------- */
  function satah(o) {
    const uy = o.uy || o.ux, gx = o.gx || 1, gy = o.gy || 1, lx = o.lx || 1, ly = o.ly || 1;
    const px = x => o.ox + x * o.ux, py = y => o.oy - y * uy;
    const inv = (X0, Y0) => [(X0 - o.ox) / o.ux, (o.oy - Y0) / uy];
    const svg = () => {
      let h = '';
      const Lf = px(o.x0), Rt = px(o.x1), Tp = py(o.y1), Bt = py(o.y0);
      for (let x = o.x0; x <= o.x1 + 1e-9; x += gx) h += ln(px(x), Tp, px(x), Bt, GR, 1.2);
      for (let y = o.y0; y <= o.y1 + 1e-9; y += gy) h += ln(Lf, py(y), Rt, py(y), GR, 1.2);
      h += ln(Lf - 6, o.oy, Rt + 14, o.oy, C.mu, 2.5) + `<path d="M${fx(Rt + 5.2)} ${fx(o.oy + 5.2)} L${fx(Rt + 16)} ${fx(o.oy)} L${fx(Rt + 5.2)} ${fx(o.oy - 5.2)}" fill="none" stroke="${C.mu}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      h += ln(o.ox, Bt + 6, o.ox, Tp - 14, C.mu, 2.5) + `<path d="M${fx(o.ox + 5.2)} ${fx(Tp - 5.2)} L${fx(o.ox)} ${fx(Tp - 16)} L${fx(o.ox - 5.2)} ${fx(Tp - 5.2)}" fill="none" stroke="${C.mu}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      h += TT(Rt + 22, o.oy + 2, it('x'), C.mu, 16, 700, 'start') + TT(o.ox, Tp - 26, it('y'), C.mu);
      if (o.nums !== false) {
        for (let x = o.x0; x <= o.x1 + 1e-9; x += lx) if (Math.abs(x) > 1e-9) h += ln(px(x), o.oy - 4, px(x), o.oy + 4, C.mu, 2) + TT(px(x), o.oy + 15, nf(x), C.mu, 12, 600);
        for (let y = o.y0; y <= o.y1 + 1e-9; y += ly) if (Math.abs(y) > 1e-9) h += ln(o.ox - 4, py(y), o.ox + 4, py(y), C.mu, 2) + TT(o.ox - 7, py(y), nf(y), C.mu, 12, 600, 'end');
      }
      h += TT(o.ox - 7, o.oy + 14, 'O', C.mu, 12, 600);
      return h;
    };
    /* titik grid terdekat (langkah snap) dalam julat */
    const snap = (p, st = 1, xr = [o.x0, o.x1], yr = [o.y0, o.y1]) => { const q = inv(p.x, p.y); return [clamp(Math.round(q[0] / st) * st, xr[0], xr[1]), clamp(Math.round(q[1] / st) * st, yr[0], yr[1])]; };
    return { px, py, inv, svg, snap, o };
  }
  /* tanda sudut tegak di bucu c, ke arah titik a dan b (piksel) */
  const tegak = (c, a, b, s = 18) => { const sx = Math.sign(a[0] - c[0]) || 1, sy = Math.sign(b[1] - c[1]) || 1; return `<path d="M${fx(c[0] + sx * s)} ${fx(c[1])} L${fx(c[0] + sx * s)} ${fx(c[1] + sy * s)} L${fx(c[0])} ${fx(c[1] + sy * s)}" fill="none" stroke="${MU3}" stroke-width="2"/>`; };

  /* ---------- seret / ketik pada SVG ---------- */
  function seret(svg, onDrag, onTap) {
    let d = null;
    svg.addEventListener('pointerdown', e => {
      const c = e.target.closest('[data-p]'); const p = svgPt(svg, e);
      d = c ? c.dataset.p : (onTap ? onTap(p) : null); if (d == null) return;
      try { svg.setPointerCapture(e.pointerId); } catch (er) { }
      e.preventDefault(); if (!c) onDrag(d, p);
    });
    svg.addEventListener('pointermove', e => { if (d == null) return; onDrag(d, svgPt(svg, e)); });
    const up = () => { d = null; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  }

  /* ---------- animasi "lukis" untuk kumpulan yang baru ditambah ---------- */
  function lukisG(g, tunda = 0) {
    [...g.querySelectorAll('path,line,polyline')].forEach((s, i) => {
      let len = 0; try { len = s.getTotalLength(); } catch (e) { return; } if (!len) return;
      s.style.transition = 'none'; s.style.strokeDasharray = len; s.style.strokeDashoffset = len; s.getBoundingClientRect();
      const d = tunda + i * 160; s.style.transition = `stroke-dashoffset 700ms ease ${d}ms`; s.style.strokeDashoffset = 0;
      setTimeout(() => { s.style.strokeDasharray = ''; s.style.strokeDashoffset = ''; s.style.transition = ''; }, d + 760);
    });
    [...g.querySelectorAll('text,circle')].forEach(t => { const d = t.dataset.t ? +t.dataset.t : tunda + 500; t.style.transition = 'none'; t.style.opacity = 0; t.getBoundingClientRect(); t.style.transition = `opacity 350ms ease ${d}ms`; t.style.opacity = 1; });
  }
  /* tambah kumpulan SVG (rentetan palet gelap) ke rajah asal */
  const tambahG = (ctx, svg, h, cls) => { const old = svg.querySelector('g.' + cls); if (old) old.remove(); svg.insertAdjacentHTML('beforeend', `<g class="${cls}">${ctx.th(h)}</g>`); return svg.querySelector('g.' + cls); };
  /* butang terapung atas rajah asal */
  function butangOv(ctx, btns) {
    let bar = ctx.fig.querySelector('.lv-ov');
    if (!bar) { bar = el(`<div class="lv lv-bar lv-ov"></div>`); ctx.fig.appendChild(bar); }
    return btns.map(([t, f]) => { const b = el(`<button type="button" class="lv-btn">${t}</button>`); b.onclick = f; bar.appendChild(b); return b; });
  }

  /* ---------- kotak "Cuba dulu" (versi tempatan: terima tanda − Unicode, papan kekunci teks untuk koordinat,
     panggilan balik bila betul). Toleransi: 0.05 bagi jawapan perpuluhan, tepat bagi integer. ---------- */
  function cubaK(ctx, items, opt = {}) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${items.map((t, i) => `${t.br ? '<span style="flex-basis:100%;height:0"></span>' : ''}<label>${t.l}<input data-i="${i}" inputmode="${t.k ? 'text' : 'decimal'}" autocomplete="off" aria-label="${(t.al || t.l).replace(/<[^>]+>/g, '')}">${t.u || ''}</label>`).join('')}<button type="button" class="lv-btn">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    const tgt = [...ctx.txt.children].find(c => /Penyelesaian|Solution/.test(c.textContent) && c.querySelector('.rv, b') && c.textContent.trim().length < 40) || [...ctx.txt.children].find(c => c.classList.contains('rv') || c.querySelector('.rv'));
    if (opt.diFig) { ctx.fig.appendChild(box); const sv = ctx.fig.querySelector('svg.sl-svg, svg.lv-svg'); if (sv) { sv.style.maxHeight = '40vh'; TINGGI(sv, opt.mx || 380); } }
    else if (tgt && !opt.akhir) ctx.txt.insertBefore(box, tgt); else ctx.txt.appendChild(box);
    const inp = [...box.querySelectorAll('input')], fb = box.querySelector('.lv-fb'), btn = box.querySelector('button');
    if (opt.sempit) { box.style.padding = '6px 10px'; box.style.gap = '4px 8px'; inp.forEach(x => { x.style.width = '3.2em'; x.style.minHeight = '34px'; }); }
    const ada = () => !!document.querySelector('#stage .rv');
    let cubaan = 0;
    const semak = () => {
      let ok = 0;
      inp.forEach((x, i) => {
        const s = String(x.value).trim().replace(/[−–—]/g, '-').replace(',', '.').replace(/[^\d.\-]/g, '');
        const v = parseFloat(s), a = items[i].a, tol = Number.isInteger(a) ? 1e-6 : 0.05;
        const b = s !== '' && isFinite(v) && Math.abs(v - a) <= tol; x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++;
      });
      cubaan++;
      if (ok === inp.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); if (opt.onOk) opt.onOk(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = (inp.length > 1 ? `${ok}/${inp.length} ${en ? 'correct. ' : 'betul. '}` : '') + (en ? 'Try again.' : 'Cuba lagi.');
        if (cubaan >= 2 && !box.querySelector('.lv-show')) {
          if (ada()) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => ctx.revealAll(); box.appendChild(s); }
          else if (opt.nanti) box.appendChild(el(`<span class="lv-show" style="font-weight:700;color:var(--mu)">${opt.nanti}</span>`));
        }
      }
    };
    btn.onclick = semak; inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
    return box;
  }
  /* pilihan huruf (cth. titik tengah ialah M / D) */
  function pilih(ctx, rows) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${rows.map((r, i) => `<span class="lv-bar" style="gap:6px;justify-content:flex-start" data-r="${i}"><span style="font-weight:700">${r.l}</span>${r.o.map(o => `<button type="button" class="lv-btn" data-v="${o}" style="min-width:44px"><i>${o}</i></button>`).join('')}</span>`).join('')}<span class="lv-fb" aria-live="polite"></span></div>`);
    ctx.fig.appendChild(box); const sv = ctx.fig.querySelector('svg.sl-svg'); if (sv) { sv.style.maxHeight = '40vh'; TINGGI(sv, 400); }
    const pil = rows.map(() => null), fb = box.querySelector('.lv-fb');
    box.querySelectorAll('[data-r]').forEach(rw => {
      const i = +rw.dataset.r;
      rw.querySelectorAll('button').forEach(b => b.onclick = () => {
        pil[i] = b.dataset.v; rw.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.style.borderColor = ''; });
        const ok = pil[i] === rows[i].a; b.style.borderColor = ctx.th(ok ? C.gr : C.rd);
        const semua = pil.every((p, k) => p === rows[k].a);
        fb.className = 'lv-fb ' + (semua ? 'ok' : ok ? '' : 'no');
        fb.textContent = semua ? (en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉') : ok ? (en ? 'Correct.' : 'Betul.') : (en ? 'Try again.' : 'Cuba lagi.');
        if (semua) ctx.revealAll();
      });
    });
  }
  /* had tinggi rajah: ruang pentas tolak kawalan (px); telefon guna gaya teras */
  const TINGGI = (sv, mx) => { if (sv && !matchMedia('(max-width:600px)').matches) sv.style.maxHeight = `max(240px, calc(100vh - ${mx}px))`; };
  /* bina rajah langsung (ganti rajah asal) */
  function rajah(ctx, label, bars = '', mx = 330) {
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 470" role="img" aria-label="${label}"></svg>${bars}<p class="lv-info"></p></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w); TINGGI(w.querySelector('svg'), mx);
    return { w, svg: w.querySelector('svg'), info: w.querySelector('.lv-info') };
  }

  /* =================== 7.1 JARAK =================== */

  /* ---------- 7.1/1 Satah Cartes: seret / ketik untuk plot titik P ---------- */
  L['7.1/1'] = ctx => {
    const en = ctx.en, S = satah({ ox: 260, oy: 230, ux: 47.5, x0: -4, x1: 4, y0: -4, y1: 4 });
    const { w, svg, info } = rajah(ctx, en ? 'Cartesian plane: drag point P' : 'Satah Cartes: seret titik P',
      `<div class="lv-bar"><button type="button" class="lv-btn" data-c>${en ? 'Challenge: plot a point' : 'Cabaran: plot titik'}</button><button type="button" class="lv-btn" data-r>↻ <i>P</i> (3, 2)</button></div>`, 350);
    let P = [3, 2], tg = null, skor = 0;
    const arah = () => {
      const [x, y] = P;
      const hx = x > 0 ? (en ? `${x} ${u(x, en)} to the <b>right</b>` : `${x} unit ke <b>kanan</b>`) : x < 0 ? (en ? `${-x} ${u(x, en)} to the <b>left</b>` : `${-x} unit ke <b>kiri</b>`) : (en ? `0 units across` : `0 unit mengufuk`);
      const hy = y > 0 ? (en ? `${y} ${u(y, en)} <b>up</b>` : `${y} unit ke <b>atas</b>`) : y < 0 ? (en ? `${-y} ${u(y, en)} <b>down</b>` : `${-y} unit ke <b>bawah</b>`) : (en ? `0 units up or down` : `0 unit mencancang`);
      return `${I('P')} ${pt(x, y)}: ${en ? 'from the origin, ' : 'dari asalan, '}${hx} ${en ? 'and' : 'dan'} ${hy}.`;
    };
    const draw = () => {
      const [x, y] = P, X0 = S.px(x), Y0 = S.py(y);
      let h = S.svg();
      if (x !== 0) h += ln(S.px(0), Y0, X0, Y0, C.am, 2.5, '6 5') + TT((S.px(0) + X0) / 2, Y0 + (y < 0 ? 19 : -19), en ? `${Math.abs(x)} ${u(x, en)} from the ${it('y')}-axis` : `${Math.abs(x)} unit dari paksi-${it('y')}`, C.am, 14, 700);
      if (y !== 0) { const kn = X0 > 420 || (x < 0 && X0 > 90); h += ln(X0, S.py(0), X0, Y0, C.am, 2.5, '6 5') + TT(X0 + (kn ? -9.5 : 9.5), (S.py(0) + Y0) / 2, `${Math.abs(y)} ${u(y, en)}`, C.am, 14, 700, kn ? 'end' : 'start'); }
      h += dot(S.px(0), S.py(0)) + TT(248.1, 265.6, en ? 'origin (0, 0)' : 'asalan (0, 0)', MU3, 15, 700, 'end');
      h += TT(260, 391.5, en ? `Coordinates (${it('x')}, ${it('y')}): the value of ${it('x')} is written first` : `Koordinat (${it('x')}, ${it('y')}): nilai ${it('x')} ditulis dahulu`, C.tx, 16, 700);
      h += drag('P', X0, Y0, C.pk);
      const kanan = X0 > 440;
      h += TT(X0 + (kanan ? -10 : 10), Y0 - 14 + (y === 4 ? 28 : 0), `${it('P')} ${pt(x, y)}`, C.pk, 16, 700, kanan ? 'end' : 'start');
      svg.innerHTML = ctx.th(h);
      if (tg) {
        if (tg[0] === x && tg[1] === y) { skor++; info.innerHTML = `<span style="color:${ctx.th(C.gr)}">${en ? 'Correct!' : 'Betul!'}</span> ${I('P')} ${pt(x, y)} ✓ &nbsp;·&nbsp; ${en ? 'Score' : 'Skor'}: <b>${skor}</b>`; tg = null; }
        else info.innerHTML = `${en ? 'Challenge: move' : 'Cabaran: letakkan'} ${I('P')} ${en ? 'to' : 'pada'} <b>${pt(tg[0], tg[1])}</b> &nbsp;·&nbsp; ${en ? 'now at' : 'kini'} ${pt(x, y)}`;
      } else info.innerHTML = arah() + `<br><span style="font-weight:600;color:var(--mu)">${en ? 'Drag P or tap the grid.' : 'Seret P atau ketik pada grid.'}</span>`;
    };
    seret(svg, (id, p) => { const q = S.snap(p); if (q[0] === P[0] && q[1] === P[1]) return; P = q; draw(); }, p => { const q = S.inv(p.x, p.y); return (q[0] > -4.6 && q[0] < 4.6 && q[1] > -4.6 && q[1] < 4.6) ? 'P' : null; });
    w.querySelector('[data-c]').onclick = () => { do { tg = [Math.floor(Math.random() * 9) - 4, Math.floor(Math.random() * 9) - 4]; } while (tg[0] === P[0] && tg[1] === P[1]); draw(); };
    w.querySelector('[data-r]').onclick = () => { P = [3, 2]; tg = null; draw(); };
    draw();
  };

  /* ---------- 7.1/2 Seret A dan B: jarak mengufuk, mencancang, AB (Pythagoras) ---------- */
  L['7.1/2'] = ctx => {
    const en = ctx.en, S = satah({ ox: 50, oy: 410, ux: 60, x0: 0, x1: 7, y0: 0, y1: 6 });
    const { svg, info } = rajah(ctx, en ? 'Drag points A and B' : 'Seret titik A dan B');
    const P = { A: [1, 1], B: [5, 4] };
    const draw = () => {
      const a = [S.px(P.A[0]), S.py(P.A[1])], b = [S.px(P.B[0]), S.py(P.B[1])], c = [b[0], a[1]];
      const kn = b[0] > a[0], at = b[1] < a[1];
      let h = S.svg();
      h += ln(a[0], a[1], c[0], c[1], C.am, 3, '7 6') + ln(c[0], c[1], b[0], b[1], C.am, 3, '7 6') + tegak(c, a, b, 21) + ln(a[0], a[1], b[0], b[1], C.pk, 4);
      h += TT((a[0] + c[0]) / 2, a[1] + (at ? 27 : -27), en ? 'horizontal distance' : 'jarak mengufuk', C.am, 15);
      const vx = c[0] + (kn ? 21 : -21), va = kn ? 'start' : 'end', vm = (c[1] + b[1]) / 2;
      h += TT(vx, vm - 10.5, en ? 'vertical' : 'jarak', C.am, 15, 700, va) + TT(vx, vm + 10.5, en ? 'distance' : 'mencancang', C.am, 15, 700, va);
      h += dot(c[0], c[1]) + drag('A', a[0], a[1]) + drag('B', b[0], b[1]);
      h += TT(a[0] + (kn ? -14 : 14), a[1] + (at ? -14 : 14), 'A', C.tx, 16, 700, kn ? 'end' : 'start');
      h += TT(b[0] + (kn ? 10 : -10), b[1] + (at ? -12 : 12), 'B', C.tx, 16, 700, kn ? 'start' : 'end');
      h += TT(c[0] + (kn ? 10 : -10), c[1] + (at ? 14 : -14), 'C', C.tx, 16, 700, kn ? 'start' : 'end');
      svg.innerHTML = ctx.th(h);
      const hz = Math.abs(P.B[0] - P.A[0]), vt = Math.abs(P.B[1] - P.A[1]), s2 = hz * hz + vt * vt;
      info.innerHTML = `${I('AC')} = <b>${hz}</b> ${u(hz, en)} &nbsp;·&nbsp; ${I('CB')} = <b>${vt}</b> ${u(vt, en)}<br>${I('AB')} = ${R(`${I('AC')}² + ${I('CB')}²`)} = ${R(`${hz}² + ${vt}²`)} = ${R(s2)} = <b>${dS(Math.sqrt(s2))}</b> ${u(2, en)}`
        + `<br><span style="font-weight:600;color:var(--mu)">${en ? 'Drag A or B.' : 'Seret A atau B.'}</span>`;
    };
    seret(svg, (id, p) => { const q = S.snap(p), o = P[id === 'A' ? 'B' : 'A']; if (q[0] === o[0] || q[1] === o[1]) return; if (q[0] === P[id][0] && q[1] === P[id][1]) return; P[id] = q; draw(); });
    draw();
  };

  /* ---------- 7.1/3 Contoh 1: kira kotak x skala ---------- */
  L['7.1/3'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg');
    /* [titik mula (px), langkah px [dx,dy], bilangan kotak, skala, kedudukan label] diambil daripada rajah asal */
    const P = [[[117.1, 74.9], [0, 22.84], 5, 1, 'l'], [[315.1, 103.4], [25.16, 0], 5, 5, 'b'], [[108.7, 414.7], [29.33, 0], 3, 10, 'b'], [[424.5, 309.7], [0, 21.72], 5, 2, 'l']];
    const kira = () => {
      let h = '', t = 0;
      P.forEach(([s, d, n, k, pos]) => {
        for (let i = 1; i <= n; i++) {
          const x = s[0] + d[0] * i, y = s[1] + d[1] * i, tx = pos === 'r' ? x + 12 : pos === 'l' ? x - 12 : x, ty = pos === 'b' ? y + 15 : y + (i === n && pos === 'l' && d[1] ? 14 : 0);
          h += `<circle data-t="${t}" cx="${fx(x)}" cy="${fx(y)}" r="3.5" fill="${C.am}"/>` + TT(tx, ty, String(i * k), C.am, 12, 800, pos === 'r' ? 'start' : pos === 'l' ? 'end' : 'middle').replace('<text ', `<text data-t="${t}" `);
          t += 220;
        }
        t += 250;
      });
      lukisG(tambahG(ctx, svg, h, 'kk'));
    };
    butangOv(ctx, [[en ? '▶ Count the boxes' : '▶ Kira kotak', kira]]);
    cubaK(ctx, [{ l: '(a) <i>AB</i> =', a: 5, u: 'unit' }, { l: '(b) <i>PQ</i> =', a: 25, u: en ? 'units' : 'unit' }, { l: '(c) <i>DE</i> =', a: 30, u: en ? 'units' : 'unit', br: 1 }, { l: '(d) <i>FG</i> =', a: 10, u: en ? 'units' : 'unit' }], { diFig: true, mx: 390 });
  };

  /* ---------- 7.1/4 Rumus jarak: garis selari paksi (seret titik) ---------- */
  L['7.1/4'] = ctx => {
    const en = ctx.en, U = 40;
    const { svg, info } = rajah(ctx, en ? 'Drag the points along the lines' : 'Seret titik di sepanjang garis');
    const P = { A: 2, B: 7, C: 3, D: 1 };   /* A, B: koordinat-x (y = 2); C, D: koordinat-y (x = 4) */
    const paksi = (oy, top) => {
      let h = `<rect x="14.0" y="${oy - 186}" width="472.0" height="214.0" rx="18" fill="#131C2E" stroke="#22304A" stroke-width="2"/>`;
      h += ln(80, oy, 440, oy, C.mu, 2.5) + `<path d="M429.2 ${oy + 5.2} L440.0 ${oy} L429.2 ${oy - 5.2}" fill="none" stroke="${C.mu}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      h += ln(100, oy + 15, 100, top, C.mu, 2.5) + `<path d="M105.2 ${top + 10.8} L100.0 ${top} L94.8 ${top + 10.8}" fill="none" stroke="${C.mu}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      for (let i = 1; i <= 8; i++) h += ln(100 + i * U, oy - 4, 100 + i * U, oy + 4, C.mu, 2) + TT(100 + i * U, oy + 14, i, C.mu, 11, 600);
      for (let j = 1; j <= 3; j++) h += ln(96, oy - j * U, 104, oy - j * U, C.mu, 2) + TT(90, oy - j * U, j, C.mu, 11, 600, 'end');
      return h + TT(92, oy + 14, 'O', C.mu, 12, 600, 'end');
    };
    const draw = () => {
      let h = paksi(200, 40) + TT(32, 36, '(i)', C.tr, 16, 800, 'start');
      const ya = 200 - 2 * U, xa = 100 + P.A * U, xb = 100 + P.B * U;
      h += ln(xa, ya, xb, ya, C.pk, 4) + drag('A', xa, ya) + drag('B', xb, ya);
      h += TT(xa, ya - 25, 'A', C.tx, 17) + TT(xb, ya - 25, 'B', C.tx, 17);
      h += TT(xa, ya + 28, `(${it('x')}${sb(1)}, ${it('y')}${sb(1)})`, C.tx, 16) + TT(xb, ya + 28, `(${it('x')}${sb(2)}, ${it('y')}${sb(1)})`, C.tx, 16);
      h += paksi(428, 268) + TT(32, 264, '(ii)', C.tr, 16, 800, 'start');
      const xc = 100 + 4 * U, yc = 428 - P.C * U, yd = 428 - P.D * U;
      h += ln(xc, yc, xc, yd, C.pk, 4) + drag('C', xc, yc) + drag('D', xc, yd);
      h += TT(xc - 15, yc, 'C', C.tx, 17, 700, 'end') + TT(xc - 15, yd, 'D', C.tx, 17, 700, 'end');
      h += TT(xc + 18, yc, `(${it('x')}${sb(1)}, ${it('y')}${sb(2)})`, C.tx, 16, 700, 'start') + TT(xc + 18, yd, `(${it('x')}${sb(1)}, ${it('y')}${sb(1)})`, C.tx, 16, 700, 'start');
      svg.innerHTML = ctx.th(h);
      const ab = P.B - P.A, cd = P.C - P.D;
      info.innerHTML = `(i) ${I('AB')} = ${X(2)} − ${X(1)} = ${P.B} − ${P.A} = <b>${ab}</b> ${u(ab, en)}<br>(ii) ${I('CD')} = ${Y(2)} − ${Y(1)} = ${P.C} − ${P.D} = <b>${cd}</b> ${u(cd, en)}`
        + `<br><span style="font-weight:600;color:var(--mu)">${en ? 'Drag A, B, C or D.' : 'Seret A, B, C atau D.'}</span>`;
    };
    seret(svg, (id, p) => {
      if (id === 'A' || id === 'B') { const v = clamp(Math.round((p.x - 100) / U), 0, 8); if (id === 'A' ? v >= P.B : v <= P.A) return; P[id] = v; }
      else { const v = clamp(Math.round((428 - p.y) / U), 0, 3); if (id === 'C' ? v <= P.D : v >= P.C) return; P[id] = v; }
      draw();
    });
    draw();
  };

  /* ---------- 7.1/5 Contoh 2 & 3: kira unit dari C ---------- */
  L['7.1/5'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg');
    const kira = () => {   /* C (2, 1) = (230, 350); 1 unit = 40 px */
      let h = '', t = 0;
      for (let i = 1; i <= 6; i++) { h += `<circle data-t="${t}" cx="230" cy="${350 - 40 * i}" r="4" fill="${C.am}"/>` + TT(242, 350 - 40 * i + 0, i, C.am, 13, 800, 'start').replace('<text ', `<text data-t="${t}" `); t += 230; }
      t += 300;
      for (let i = 1; i <= 5; i++) { h += `<circle data-t="${t}" cx="${230 + 40 * i}" cy="350" r="4" fill="${C.am}"/>` + TT(230 + 40 * i, 334, i, C.am, 13, 800).replace('<text ', `<text data-t="${t}" `); t += 230; }
      lukisG(tambahG(ctx, svg, h, 'kk'));
    };
    butangOv(ctx, [[en ? '▶ Count units from C' : '▶ Kira unit dari C', kira]]);
    cubaK(ctx, [{ l: '(a)', a: 6, u: en ? 'units' : 'unit' }, { l: '(b)', a: 7, u: en ? 'units' : 'unit' },
      { l: '<i>A</i> (', a: 2, k: 1, br: 1, al: 'A x' }, { l: ',', a: 7, u: ')', k: 1, al: 'A y' }, { l: '<i>B</i> (', a: 7, k: 1, al: 'B x' }, { l: ',', a: 1, u: ')', k: 1, al: 'B y' }], { diFig: true, mx: 390 });
  };

  /* ---------- 7.1/6 Rumus jarak dua titik: seret A dan B ---------- */
  L['7.1/6'] = ctx => {
    const en = ctx.en, S = satah({ ox: 60, oy: 409.4, ux: 51.25, x0: 0, x1: 8, y0: 0, y1: 7 });
    const { svg, info } = rajah(ctx, en ? 'Drag points A and B' : 'Seret titik A dan B');
    const P = { A: [1.5, 5.5], B: [6.5, 1.5] }; let gerak = false;
    const draw = () => {
      const a = [S.px(P.A[0]), S.py(P.A[1])], b = [S.px(P.B[0]), S.py(P.B[1])], c = [a[0], b[1]];
      const kn = b[0] >= a[0], bw = b[1] >= a[1];
      let h = S.svg();
      h += ln(a[0], a[1], c[0], c[1], C.am, 2.5, '7 6') + ln(c[0], c[1], b[0], b[1], C.am, 2.5, '7 6');
      if (a[0] !== b[0] && a[1] !== b[1]) h += tegak(c, b, a, 18);
      h += ln(a[0], a[1], b[0], b[1], C.pk, 4) + drag('A', a[0], a[1]) + drag('B', b[0], b[1]);
      h += TT(c[0] + (kn ? -12.8 : 12.8), (a[1] + c[1]) / 2, `${it('y')}${sb(2)} − ${it('y')}${sb(1)}`, C.am, 15, 700, kn ? 'end' : 'start');
      h += TT((c[0] + b[0]) / 2, c[1] + (bw ? 23 : -23), `${it('x')}${sb(2)} − ${it('x')}${sb(1)}`, C.am, 15);
      h += TT(a[0] + 10, a[1] + (bw ? -14 : 16), `${it('A')} (${it('x')}${sb(1)}, ${it('y')}${sb(1)})`, C.tx, 16, 700, 'start');
      h += TT(b[0] - 8, b[1] + (bw ? 18 : -18), `${it('B')} (${it('x')}${sb(2)}, ${it('y')}${sb(2)})`, C.tx, 16);
      svg.innerHTML = ctx.th(h);
      if (!gerak) { info.innerHTML = `${en ? 'Distance' : 'Jarak'} = ${R(`(${X(2)} − ${X(1)})² + (${Y(2)} − ${Y(1)})²`)}<br><span style="font-weight:600;color:var(--mu)">${en ? 'Drag A or B to substitute the coordinates.' : 'Seret A atau B untuk menggantikan koordinat.'}</span>`; return; }
      const dx = P.B[0] - P.A[0], dy = P.B[1] - P.A[1], s2 = dx * dx + dy * dy;
      info.innerHTML = `${I('A')} ${pt(...P.A)}, ${I('B')} ${pt(...P.B)}<br>${I('AB')} = ${R(`(${nf(P.B[0])} − ${pn(P.A[0])})² + (${nf(P.B[1])} − ${pn(P.A[1])})²`)} = ${R(`${pn(dx)}² + ${pn(dy)}²`)} = ${R(s2)} = <b>${dS(Math.sqrt(s2))}</b> ${u(2, en)}`;
    };
    seret(svg, (id, p) => {
      const q = S.snap(p), ob = id === 'A' ? 'B' : 'A';
      if (!gerak) { const r = P[ob].map(Math.round); if (r[0] === q[0] && r[1] === q[1]) return; P[ob] = r; }   /* titik asal pada separuh unit: bundar sekali */
      const o = P[ob]; if (q[0] === o[0] && q[1] === o[1]) return; if (gerak && q[0] === P[id][0] && q[1] === P[id][1]) return; gerak = true; P[id] = q; draw();
    });
    draw();
  };

  /* ---------- 7.1/7 Contoh 4: seret A atau B, kira AB langsung ---------- */
  L['7.1/7'] = ctx => {
    const en = ctx.en, S = satah({ ox: 80, oy: 400.6, ux: 48.75, x0: 0, x1: 8, y0: 0, y1: 7 });
    const { svg, info } = rajah(ctx, en ? 'Points A and B with right-angled triangle ACB' : 'Titik A dan B dengan segi tiga bersudut tegak ACB',
      `<div class="lv-bar"><button type="button" class="lv-btn" data-r>↻ <i>A</i> (2, 6), <i>B</i> (7, 2)</button></div>`, 350);
    const P = { A: [2, 6], B: [7, 2] }; let gerak = false;
    const draw = () => {
      const a = [S.px(P.A[0]), S.py(P.A[1])], b = [S.px(P.B[0]), S.py(P.B[1])], c = [a[0], b[1]];
      const kn = b[0] >= a[0], bw = b[1] >= a[1];
      const dx = P.B[0] - P.A[0], dy = P.B[1] - P.A[1];
      let h = S.svg();
      h += ln(a[0], a[1], c[0], c[1], C.am, 3, '7 6') + ln(c[0], c[1], b[0], b[1], C.am, 3, '7 6');
      if (dx && dy) h += tegak(c, b, a, 17);
      h += ln(a[0], a[1], b[0], b[1], C.pk, 4) + dot(c[0], c[1]) + drag('A', a[0], a[1]) + drag('B', b[0], b[1]);
      if (dy) h += TT(c[0] + (kn ? -14.6 : 14.6), (a[1] + c[1]) / 2, `${Math.abs(dy)} ${u(dy, en)}`, C.am, 15, 700, kn ? 'end' : 'start');
      if (dx) h += TT((c[0] + b[0]) / 2, c[1] + (bw ? 22 : -22), `${Math.abs(dx)} ${u(dx, en)}`, C.am, 15);
      h += TT(a[0] + (kn ? 10 : -10), a[1] + (bw ? -12 : 14), `${it('A')} ${pt(...P.A)}`, C.tx, 16, 700, kn ? 'start' : 'end');
      h += TT(b[0], b[1] + (bw ? -18 : 18), `${it('B')} ${pt(...P.B)}`, C.tx, 16);
      h += TT(c[0] + (kn ? -12 : 12), c[1] + (bw ? 14 : -14), it('C'), C.tx, 16);
      svg.innerHTML = ctx.th(h);
      if (!gerak) { info.innerHTML = `<span style="font-weight:600;color:var(--mu)">${en ? 'Drag A or B to explore: AB is calculated for you.' : 'Seret A atau B untuk meneroka: AB dikira serta-merta.'}</span>`; return; }
      const s2 = dx * dx + dy * dy;
      info.innerHTML = `${I('AB')} = ${R(`(${nf(P.B[0])} − ${pn(P.A[0])})² + (${nf(P.B[1])} − ${pn(P.A[1])})²`)} = ${R(`${pn(dx)}² + ${pn(dy)}²`)} = ${R(s2)} = <b>${dS(Math.sqrt(s2))}</b> ${u(2, en)}`;
    };
    seret(svg, (id, p) => { const q = S.snap(p), o = P[id === 'A' ? 'B' : 'A']; if (q[0] === o[0] && q[1] === o[1]) return; if (q[0] === P[id][0] && q[1] === P[id][1]) return; gerak = true; P[id] = q; draw(); });
    ctx.fig.querySelector('[data-r]').onclick = () => { P.A = [2, 6]; P.B = [7, 2]; gerak = false; draw(); };
    draw();
    cubaK(ctx, [{ l: '<i>AB</i> =', a: 6.40, u: en ? 'units' : 'unit' }]);
  };

  /* ---------- 7.1/8 Contoh 5: bina segi tiga bersudut tegak bagi (b) ---------- */
  L['7.1/8'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg');
    /* panel (b): P (−3, 5) = (167.2, 284.0), Q (3, −1) = (300.6, 417.7), bucu tegak (3, 5) = (300.6, 284.0) */
    const bina = () => {
      const h = ln(167.2, 284, 300.6, 284, C.am, 3, '7 6') + ln(300.6, 284, 300.6, 417.7, C.am, 3, '7 6') + `<path d="M286.6 284 L286.6 298 L300.6 298" fill="none" stroke="${MU3}" stroke-width="2"/>`
        + TT(262, 296, `6 ${u(6, en)}`, C.am, 13, 800) + TT(308, 352, `6 ${u(6, en)}`, C.am, 13, 800, 'start');
      lukisG(tambahG(ctx, svg, h, 'kk'));
    };
    butangOv(ctx, [[en ? '▶ Triangle for (b)' : '▶ Segi tiga (b)', bina]]);
    cubaK(ctx, [{ l: '(a) <i>PQ</i> =', a: 7.21, u: 'cm' }, { l: '(b) <i>PQ</i> =', a: 8.49, u: en ? 'units' : 'unit' }]);
  };

  /* ---------- 7.1/9 Contoh 6: seret B, panjang sisi & perimeter ---------- */
  L['7.1/9'] = ctx => {
    const en = ctx.en, S = satah({ ox: 114.4, oy: 341.1, ux: 44.44, x0: -1, x1: 8, y0: -1, y1: 6 });
    const { w, svg, info } = rajah(ctx, en ? 'Triangle ABC: drag vertex B' : 'Segi tiga ABC: seret bucu B',
      `<div class="lv-bar"><button type="button" class="lv-btn" data-s>${en ? 'Show side lengths' : 'Tunjuk panjang sisi'}</button><button type="button" class="lv-btn" data-r>↻ <i>B</i> (4, 5)</button></div>`);
    const A = [1, 1], Cc = [7, 1]; let B = [4, 5], tunjuk = false;
    const d = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
    const draw = () => {
      const a = [S.px(A[0]), S.py(A[1])], b = [S.px(B[0]), S.py(B[1])], c = [S.px(Cc[0]), S.py(Cc[1])];
      let h = S.svg() + `<polygon points="${[a, b, c].map(p => fx(p[0]) + ',' + fx(p[1])).join(' ')}" fill="${C.tr}22" stroke="${C.tr}" stroke-width="3.5" stroke-linejoin="round"/>`;
      h += dot(...a) + dot(...c) + drag('B', b[0], b[1]);
      const ab = d(A, B), bc = d(B, Cc), ac = d(A, Cc);
      if (tunjuk) {
        const g = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3];
        [[a, b, ab], [b, c, bc], [a, c, ac]].forEach(([p, q, v]) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], k = Math.hypot(m[0] - g[0], m[1] - g[1]) || 1; h += TT(m[0] + (m[0] - g[0]) / k * 26, m[1] + (m[1] - g[1]) / k * 22, dS(v), C.am, 15, 800); });
      }
      const atas = B[1] > 1;
      h += TT(a[0] - 6, a[1] + (atas ? 18 : -18), `${it('A')} (1, 1)`, C.tx) + TT(c[0] + 6, c[1] + (atas ? 18 : -18), `${it('C')} (7, 1)`, C.tx);
      h += TT(b[0], b[1] + (atas ? -19 : 19), `${it('B')} ${pt(...B)}`, C.tx);
      svg.innerHTML = ctx.th(h);
      if (!tunjuk) { info.innerHTML = `<span style="font-weight:600;color:var(--mu)">${en ? 'Drag B, then tap “Show side lengths”.' : 'Seret B, kemudian ketik “Tunjuk panjang sisi”.'}</span>`; return; }
      const sk = Math.abs(ab - bc) < 1e-9;
      info.innerHTML = `${I('AB')} = ${dS(ab)}, ${I('BC')} = ${dS(bc)}, ${I('AC')} = ${dS(ac)}${sk ? ` <span style="color:${ctx.th(C.gr)}">(${I('AB')} = ${I('BC')}: ${en ? 'isosceles' : 'sama kaki'})</span>` : ''}<br>${en ? 'Perimeter' : 'Perimeter'} = ${dS(ab)} + ${dS(bc)} + ${dS(ac)} = <b>${dS(ab + bc + ac)}</b> ${u(2, en)}`;
    };
    seret(svg, (id, p) => { const q = S.snap(p, 1, [-1, 8], [-1, 6]); if (q[1] === 1 || (q[0] === B[0] && q[1] === B[1])) return; B = q; draw(); });
    const bs = w.querySelector('[data-s]');
    bs.onclick = () => { tunjuk = !tunjuk; bs.classList.toggle('on', tunjuk); draw(); };
    w.querySelector('[data-r]').onclick = () => { B = [4, 5]; draw(); };
    draw();
    cubaK(ctx, [{ l: '<i>AB</i> =', a: 5 }, { l: '<i>AC</i> =', a: 6 }, { l: en ? 'Perimeter =' : 'Perimeter =', a: 16, u: en ? 'units' : 'unit' }], { diFig: true, mx: 430 });
  };

  /* ---------- 7.1/10 Contoh 7: gelangsar v, AB berubah ---------- */
  L['7.1/10'] = ctx => {
    const en = ctx.en, S = satah({ ox: 156, oy: 420, ux: 25.33, x0: 0, x1: 9, y0: 0, y1: 15, gy: 2, ly: 2 });
    const { w, svg, info } = rajah(ctx, en ? 'Line AB with A(v, 2) and B(7, 14)' : 'Garis AB dengan A(v, 2) dan B(7, 14)',
      `<div class="lv-bar"><label><i>v</i> <input type="range" min="0" max="9" step="1" value="2"></label><span class="lv-n">?</span></div>`);
    const rg = w.querySelector('input'), nOut = w.querySelector('.lv-n'); let gerak = false;
    const draw = () => {
      const v = +rg.value, a = [S.px(v), S.py(2)], b = [S.px(7), S.py(14)], c = [S.px(7), S.py(2)];
      const d = Math.hypot(7 - v, 12), ok = gerak && Math.abs(d - 13) < 1e-9;
      let h = S.svg() + ln(a[0], a[1], c[0], c[1], C.am, 3, '7 6') + ln(c[0], c[1], b[0], b[1], C.am, 3, '7 6');
      if (v !== 7) h += tegak(c, a, b, 12);
      h += ln(a[0], a[1], b[0], b[1], ok ? C.gr : C.pk, 4) + dot(...a) + dot(...b) + dot(...c);
      const m = [(a[0] + b[0]) / 2 - 10, (a[1] + b[1]) / 2 - 20];
      h += TT(m[0], m[1], gerak ? `${dS(d)} ${u(2, en)}` : `13 ${u(13, en)}`, ok ? C.gr : C.pk, 16, 700, 'end');
      h += TT(a[0] - 10 + (v === 0 ? 30 : 0), a[1] + 16, `${it('A')} (${it('v')}, 2)`, C.tx, 16, 700, v === 0 ? 'start' : 'end') + TT(b[0] - 10, b[1] - 4, `${it('B')} (7, 14)`, C.tx, 16, 700, 'end') + TT(c[0] + 10, c[1] + 14, it('C'), C.tx, 16, 700, 'start');
      svg.innerHTML = ctx.th(h);
      nOut.textContent = gerak ? v : '?';
      info.innerHTML = gerak ? `<i>v</i> = ${v}: ${I('AB')} = ${R(`(7 − ${v})² + 12²`)} = ${R((7 - v) * (7 - v) + 144)} = <b>${dS(d)}</b> ${u(2, en)}${ok ? ` <span style="color:${ctx.th(C.gr)}">= 13 ✓</span>` : ''}`
        : `<span style="font-weight:600;color:var(--mu)">${en ? 'Move the slider: for which value of v is AB = 13 units?' : 'Gerakkan gelangsar: pada nilai v berapakah AB = 13 unit?'}</span>`;
    };
    rg.oninput = () => { gerak = true; draw(); };
    draw();
    cubaK(ctx, [{ l: '<i>v</i> =', a: 2 }], { diFig: true, mx: 400 });
  };

  /* =================== 7.2 TITIK TENGAH =================== */

  /* ---------- 7.2/1 Titik tengah: seret titik pada AB ---------- */
  L['7.2/1'] = ctx => {
    const en = ctx.en, K = 30;   /* 1 unit = 30 px */
    const { svg, info } = rajah(ctx, en ? 'Midpoint M bisects line segment AB' : 'Titik tengah M membahagi dua sama tembereng garis AB');
    const P = { A: 70, B: 430, M: 250 };
    const draw = () => {
      const { A, B, M } = P, mid = (A + B) / 2, sama = Math.abs(M - mid) < 0.5, nm = sama ? 'M' : 'P';
      let h = ln(mid, 90, mid, 320, C.gr, 2.5, '6 6') + TT(mid, 340, en ? 'perpendicular bisector' : 'pembahagi dua sama serenjang', C.gr, 15);
      h += ln(A, 200, B, 200, C.tr, 4);
      const tk = (x, n) => { let s = ''; for (let k = 0; k < n; k++) { const o = (k - (n - 1) / 2) * 8; s += ln(x + o, 188, x + o, 212, MU3, 2.5); } return s; };
      if (M - A > 20) h += tk((A + M) / 2, sama ? 2 : 1); if (B - M > 20) h += tk((M + B) / 2, 2);
      const am = (M - A) / K, mb = (B - M) / K;
      h += TT((A + M) / 2, 236, sama ? (en ? 'equal length' : 'sama panjang') : `${nf(am)} ${u(am, en)}`, sama ? MU3 : C.am, 15);
      h += TT((M + B) / 2, 236, sama ? (en ? 'equal length' : 'sama panjang') : `${nf(mb)} ${u(mb, en)}`, sama ? MU3 : C.am, 15);
      h += drag('A', A, 200) + drag('B', B, 200) + drag('M', M, 200, sama ? C.gr : C.pk);
      h += TT(A, 170, it('A'), C.tx, 20) + TT(B, 170, it('B'), C.tx, 20) + TT(M, 170, it(nm), sama ? C.gr : C.pk, 20);
      h += TT(250, 400, sama ? `${it('AM')} = ${it('MB')}` : `${it('AP')} ≠ ${it('PB')}`, sama ? C.tx : C.pk, 20);
      svg.innerHTML = ctx.th(h);
      info.innerHTML = (sama ? `${I('AM')} = ${nf(am)} ${u(am, en)}, ${I('MB')} = ${nf(mb)} ${u(mb, en)}: <b>${en ? 'M is the midpoint of AB' : 'M ialah titik tengah AB'}</b>`
        : `${I('AP')} = ${nf(am)} ${u(am, en)}, ${I('PB')} = ${nf(mb)} ${u(mb, en)}: ${en ? 'P is not the midpoint' : 'P bukan titik tengah'}`)
        + `<br><span style="font-weight:600;color:var(--mu)">${en ? 'Drag the middle point, or move A and B.' : 'Seret titik di tengah, atau gerakkan A dan B.'}</span>`;
    };
    seret(svg, (id, p) => {
      if (id === 'M') { const v = clamp(Math.round((p.x - P.A) / (K / 2)) * (K / 2) + P.A, P.A, P.B); if (v === P.M) return; P.M = v; }
      else {
        const r = P.B - P.A ? (P.M - P.A) / (P.B - P.A) : 0.5, v = clamp(Math.round((p.x - 10) / K) * K + 10, 40, 460);
        if (id === 'A' ? v > P.B - 2 * K : v < P.A + 2 * K) return; if (v === P[id]) return;
        P[id] = v; const t = P.A + r * (P.B - P.A); P.M = Math.round((t - P.A) / (K / 2)) * (K / 2) + P.A;
      }
      draw();
    });
    draw();
  };

  /* ---------- 7.2/2 Contoh 8 ---------- */
  L['7.2/2'] = ctx => { lukisAnim(ctx); pilih(ctx, [{ l: ctx.en ? '(a) Midpoint of AB:' : '(a) Titik tengah AB:', o: ['K', 'M', 'N'], a: 'M' }, { l: ctx.en ? '(b) Midpoint of AB:' : '(b) Titik tengah AB:', o: ['D', 'C'], a: 'D' }]); };

  /* ---------- 7.2/3 Contoh 9: pembinaan ---------- */
  L['7.2/3'] = ctx => { lukisAnim(ctx); cubaK(ctx, [{ l: '<i>P</i> (', a: 4, k: 1, al: 'P x' }, { l: ',', a: 4, u: ')', k: 1, al: 'P y' }], { diFig: true, mx: 340 }); };

  /* ---------- 7.2/4 Rumus titik tengah: seret A dan B ---------- */
  L['7.2/4'] = ctx => {
    const en = ctx.en, S = satah({ ox: 60, oy: 383.8, ux: 51.25, x0: 0, x1: 8, y0: 0, y1: 6 });
    const { svg, info } = rajah(ctx, en ? 'Midpoint M of line AB: drag A or B' : 'Titik tengah M bagi garis AB: seret A atau B', '', 345);
    const P = { A: [1, 1], B: [7, 5] };
    const draw = () => {
      const M = [(P.A[0] + P.B[0]) / 2, (P.A[1] + P.B[1]) / 2];
      const a = [S.px(P.A[0]), S.py(P.A[1])], b = [S.px(P.B[0]), S.py(P.B[1])], m = [S.px(M[0]), S.py(M[1])];
      let h = S.svg() + ln(a[0], a[1], b[0], b[1], C.pk, 4);
      h += ln(a[0], a[1], b[0], a[1], C.am, 2.5, '7 6') + ln(b[0], a[1], b[0], b[1], C.am, 2.5, '7 6');
      h += ln(m[0], a[1], m[0], m[1], C.gr, 2.5, '5 5') + ln(b[0], m[1], m[0], m[1], C.gr, 2.5, '5 5');
      h += drag('A', a[0], a[1]) + drag('B', b[0], b[1]) + dot(m[0], m[1], C.gr);
      const bw = b[1] < a[1] ? 1 : -1, kn = b[0] >= a[0] ? 1 : -1;
      h += TT(a[0], a[1] + 18 * bw, `${it('A')} ${pt(...P.A)}`, C.tx) + TT(b[0] - 10 * kn, b[1] - 14 * bw, `${it('B')} ${pt(...P.B)}`, C.tx);
      h += TT(m[0] - 10 * kn, m[1] - 14 * bw, `${it('M')} ${pt(...M)}`, C.gr, 16, 700, kn > 0 ? 'end' : 'start');
      svg.innerHTML = ctx.th(h);
      info.innerHTML = `${I('M')} = (${fr(`${nf(P.A[0])} + ${pn(P.B[0])}`, 2)}, ${fr(`${nf(P.A[1])} + ${pn(P.B[1])}`, 2)}) = <b style="color:${ctx.th(C.gr)}">${pt(...M)}</b>`
        + `<br><span style="font-weight:600;color:var(--mu)">${en ? 'Drag A or B: M stays in the middle.' : 'Seret A atau B: M sentiasa di tengah.'}</span>`;
    };
    seret(svg, (id, p) => { const q = S.snap(p), o = P[id === 'A' ? 'B' : 'A']; if (q[0] === o[0] && q[1] === o[1]) return; if (q[0] === P[id][0] && q[1] === P[id][1]) return; P[id] = q; draw(); });
    draw();
  };

  /* ---------- 7.2/5 Contoh 10 & 11 ---------- */
  L['7.2/5'] = ctx => {
    lukisAnim(ctx);
    cubaK(ctx, [{ l: '10. (', a: 3, k: 1, al: '10 x' }, { l: ',', a: 4, u: ')', k: 1, al: '10 y' }, { l: '11. (', a: 7, k: 1, br: 1, al: '11 x' }, { l: ',', a: 5, u: ')', k: 1, al: '11 y' }], { diFig: true });
  };

  /* ---------- 7.2/6 Contoh 12: A titik tengah PQ; seret Q atau A ---------- */
  L['7.2/6'] = ctx => {
    const en = ctx.en, S = satah({ ox: 275, oy: 347, ux: 39, x0: -5, x1: 5, y0: -1, y1: 7 });
    const { w, svg, info } = rajah(ctx, en ? 'Line PAQ with midpoint A: drag Q or A' : 'Garis PAQ dengan titik tengah A: seret Q atau A',
      `<div class="lv-bar"><button type="button" class="lv-btn" data-r>↻ <i>A</i> (0, 3), <i>Q</i> (4, 0)</button></div>`);
    let A = [0, 3], Q = [4, 0], lulus = false;
    const asal = () => A[0] === 0 && A[1] === 3 && Q[0] === 4 && Q[1] === 0;
    const draw = () => {
      const P = [2 * A[0] - Q[0], 2 * A[1] - Q[1]], dx = A[0] - Q[0], dy = A[1] - Q[1];
      const p = [S.px(P[0]), S.py(P[1])], a = [S.px(A[0]), S.py(A[1])], q = [S.px(Q[0]), S.py(Q[1])];
      let h = S.svg() + ln(p[0], p[1], q[0], q[1], C.tr, 3.5);
      /* langkah Q → A dan A → P: mengufuk kemudian mencancang */
      [[q, a], [a, p]].forEach(([s, e]) => {
        const k = [s[0], e[1]];   /* bucu: mencancang dari s, kemudian mengufuk ke e */
        h += ln(e[0], e[1], k[0], k[1], C.am, 2.5, '7 6') + ln(k[0], k[1], s[0], s[1], C.am, 2.5, '7 6');
        if (dx) h += TT((e[0] + k[0]) / 2, e[1] + (dy > 0 ? 13.7 : -13.7), `${Math.abs(dx)} ${u(dx, en)}`, C.am, 14);
        if (dy) h += TT(k[0] + (dx < 0 ? 7.8 : -7.8), (k[1] + s[1]) / 2, `${Math.abs(dy)} ${u(dy, en)}`, C.am, 14, 700, dx < 0 ? 'start' : 'end');
      });
      h += dot(p[0], p[1]) + drag('A', a[0], a[1]) + drag('Q', q[0], q[1]);
      const nyata = lulus || !asal();
      h += TT(p[0] - 4, p[1] - 16, nyata ? `${it('P')} ${pt(...P)}` : `${it('P')} (${it('x')}, ${it('y')})`, nyata ? C.pk : C.tx);
      h += TT(a[0] - 10, a[1] + 14, `${it('A')} ${pt(...A)}`, C.tx, 16, 700, 'end') + TT(q[0] - 4, q[1] - 16, `${it('Q')} ${pt(...Q)}`, C.tx, 16, 700, 'start');
      svg.innerHTML = ctx.th(h);
      info.innerHTML = !nyata ? `<span style="font-weight:600;color:var(--mu)">${en ? 'A is the midpoint of PQ. Drag Q or A and watch P.' : 'A ialah titik tengah PQ. Seret Q atau A dan perhatikan P.'}</span>`
        : `${en ? 'Midpoint' : 'Titik tengah'}, ${I('A')} ${pt(...A)}: ${fr(`${I('x')} + ${pn(Q[0])}`, 2)} = ${nf(A[0])}, ${fr(`${I('y')} + ${pn(Q[1])}`, 2)} = ${nf(A[1])} → ${I('P')} = <b style="color:${ctx.th(C.pk)}">${pt(...P)}</b>`;
    };
    const ok = (A2, Q2) => { const P = [2 * A2[0] - Q2[0], 2 * A2[1] - Q2[1]]; return !(A2[0] === Q2[0] && A2[1] === Q2[1]) && P[0] >= -5 && P[0] <= 5 && P[1] >= -1 && P[1] <= 7; };
    seret(svg, (id, p) => { const q = S.snap(p); if (id === 'Q') { if (!ok(A, q) || (q[0] === Q[0] && q[1] === Q[1])) return; Q = q; } else { if (!ok(q, Q) || (q[0] === A[0] && q[1] === A[1])) return; A = q; } draw(); });
    w.querySelector('[data-r]').onclick = () => { A = [0, 3]; Q = [4, 0]; draw(); };
    draw();
    cubaK(ctx, [{ l: '<i>P</i> (', a: -4, k: 1, al: 'P x' }, { l: ',', a: 6, u: ')', k: 1, al: 'P y' }], { diFig: true, mx: 390, onOk: () => { lulus = true; draw(); } });
  };

  /* ---------- 7.2/7 Contoh 13: langkah K → P → L ---------- */
  L['7.2/7'] = ctx => {
    const en = ctx.en; lukisAnim(ctx);
    const svg = ctx.fig.querySelector('svg.sl-svg');
    /* K (−4, 10) = (112.5, 83.8), P (1, 7) = (275, 181.2), L (6, 4) = (437.5, 278.8); 1 unit = 32.5 px */
    butangOv(ctx, [[en ? '▶ Steps K → P → L' : '▶ Langkah K → P → L', () => {
      let h = '';
      [[[112.5, 83.8], [275, 181.2]], [[275, 181.2], [437.5, 278.8]]].forEach(([s, e]) => {
        h += ln(s[0], s[1], e[0], s[1], C.am, 2.5, '7 6') + ln(e[0], s[1], e[0], e[1], C.am, 2.5, '7 6');
        h += TT((s[0] + e[0]) / 2, s[1] + 13, `5 ${u(5, en)}`, C.am, 13, 800) + TT(e[0] + 7, (s[1] + e[1]) / 2, `3 ${u(3, en)}`, C.am, 13, 800, 'start');
      });
      lukisG(tambahG(ctx, svg, h, 'kk'));
    }]]);
    cubaK(ctx, [{ l: '<i>L</i> (', a: 6, k: 1, al: 'L x' }, { l: ',', a: 4, u: ')', k: 1, al: 'L y' }], { diFig: true, mx: 340 });
  };

  /* =================== 7.3 SISTEM KOORDINAT CARTES =================== */

  /* ---------- 7.3/1 Contoh 14 (soalan) ---------- */
  L['7.3/1'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg');
    /* x px = 60 + 27.33x, y px = 353 − 27.33y; B (14, 8) = (442.7, 134.3) */
    butangOv(ctx, [[en ? '▶ 6 units from B' : '▶ 6 unit dari B', () => {
      let h = '', t = 0;
      for (let i = 1; i <= 6; i++) { const x = 442.7 - 27.33 * i; h += `<circle data-t="${t}" cx="${fx(x)}" cy="134.3" r="4" fill="${C.am}"/>` + TT(x, 150, i, C.am, 13, 800).replace('<text ', `<text data-t="${t}" `); t += 260; }
      lukisG(tambahG(ctx, svg, h, 'kk'));
    }], [en ? 'Midpoint of AC' : 'Titik tengah AC', () => {
      const h = dot(278.7, 202.7, C.gr, 6.5) + TT(290, 202.7, it('M'), C.gr, 16, 800, 'start');
      lukisG(tambahG(ctx, svg, h, 'tt'));
    }]]);
    cubaK(ctx, [{ l: '(a) <i>A</i> (', a: 8, k: 1, al: 'A x' }, { l: ',', a: 8, u: ')', k: 1, al: 'A y' }, { l: en ? '(b) Midpoint (' : '(b) Titik tengah (', a: 8, k: 1, br: 1, al: 'midpoint x' }, { l: ',', a: 5.5, u: ')', k: 1, al: 'midpoint y' }],
      { nanti: en ? 'The solution is on the next slide.' : 'Jalan kerja di slaid seterusnya.' });
  };

  /* ---------- 7.3/2 Contoh 14 (penyelesaian) ---------- */
  L['7.3/2'] = ctx => {
    const en = ctx.en;
    cubaK(ctx, [{ l: '(a) <i>A</i> (', a: 8, k: 1, al: 'A x' }, { l: ',', a: 8, u: ')', k: 1, al: 'A y' }, { l: '(b) (', a: 8, k: 1, al: en ? 'midpoint of AC x' : 'titik tengah AC x' }, { l: ',', a: 5.5, u: ')', k: 1, al: en ? 'midpoint of AC y' : 'titik tengah AC y' }], { diFig: true, sempit: true });
  };
})();
