'use strict';
/* =================== Bab 10 Kecerunan Garis Lurus · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Teks slaid kekal; rajah asal ditambah interaksi
   atau diganti dengan rajah yang boleh dimain (keadaan awal sama dengan rajah asal). Cetakan kekal statik.
   Semua warna dilukis dalam palet gelap (C.*) dan ditukar dengan ctx.th() untuk mod cerah / tema bab. */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, fx, el, svgPt } = window.TMLV;
  const GR = '#26344F', HALO = '#0E1626', MU3 = '#B6C2D3', SURF = '#131C2E', BD = '#22304A';

  /* ---------- pembantu teks & nombor ---------- */
  const TT = (x, y, s, col, size = 16, w = 700, anc = 'middle', ex = '') => `<text x="${fx(x)}" y="${fx(y)}" fill="${col}" font-family="Inter, sans-serif" font-size="${size}" font-weight="${w}" text-anchor="${anc}" dominant-baseline="middle" paint-order="stroke" stroke="${HALO}" stroke-width="5" stroke-linejoin="round"${ex}>${s}</text>`;
  const it = s => `<tspan font-style="italic">${s}</tspan>`;
  const sb = s => `<tspan baseline-shift="sub" font-size="70%">${s}</tspan>`;
  const ln = (x1, y1, x2, y2, col, w = 2.5, dash, ex = '') => `<line x1="${fx(x1)}" y1="${fx(y1)}" x2="${fx(x2)}" y2="${fx(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}${ex}/>`;
  const dot = (x, y, col = C.tx, r = 5.5) => `<circle cx="${fx(x)}" cy="${fx(y)}" r="${r}" fill="${col}" stroke="${HALO}" stroke-width="2"/>`;
  /* titik boleh seret: cincin lembut + kawasan sentuh besar */
  const drag = (id, x, y, col = C.tx, r = 5.5) => `<circle cx="${fx(x)}" cy="${fx(y)}" r="12" fill="${col}" fill-opacity="0.22" stroke="${col}" stroke-width="1.5" stroke-opacity="0.6"/>${dot(x, y, col, r)}<circle class="lv-drag" data-p="${id}" cx="${fx(x)}" cy="${fx(y)}" r="22" fill="transparent"/>`;
  const rect = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${SURF}" stroke="${BD}" stroke-width="2"/>`;
  const panah = (x1, y1, x2, y2, col, w = 2.5, dash) => { const a = Math.atan2(y2 - y1, x2 - x1), s = 9; return ln(x1, y1, x2, y2, col, w, dash) + `<path d="M${fx(x2 - s * Math.cos(a - 0.45))} ${fx(y2 - s * Math.sin(a - 0.45))} L${fx(x2)} ${fx(y2)} L${fx(x2 - s * Math.cos(a + 0.45))} ${fx(y2 - s * Math.sin(a + 0.45))}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const nf = v => { const r = Math.round(v * 100) / 100; return (r < 0 ? '−' : '') + String(Math.abs(r)); };
  const pn = v => v < 0 ? `(${nf(v)})` : nf(v);
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const I = s => `<i>${s}</i>`, X = n => `<i>x</i><sub>${n}</sub>`, Y = n => `<i>y</i><sub>${n}</sub>`;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  /* pecahan ringkas: tanda pada pengangka */
  const ringkas = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(Math.abs(n), d) || 1; return [n / g, d / g]; };
  const frH = (n, d) => { const [a, b] = ringkas(n, d); return b === 1 ? nf(a) : (a < 0 ? '−' : '') + fr(Math.abs(a), b); };
  /* dy/dx = bentuk ringkas (tunjuk langkah ringkas jika berbeza) */
  const kira = (dy, dx, en) => {
    if (dx === 0) return `${fr(nf(dy), '0')} → <b>${en ? 'undefined' : 'tidak tertakrif'}</b>`;
    const [p, q] = ringkas(dy, dx), r = frH(dy, dx);
    return p === dy && q === dx ? `<b>${r}</b>` : `${fr(nf(dy), nf(dx))} = <b>${r}</b>`;
  };
  const jenis = (dy, dx, en) => dx === 0 ? (en ? 'undefined' : 'tidak tertakrif') : dy === 0 ? (en ? 'zero' : 'sifar') : dy / dx > 0 ? (en ? 'positive' : 'positif') : (en ? 'negative' : 'negatif');
  const live = n => n && n.isConnected;
  const unit = (n, en) => en ? (Math.abs(n) === 1 ? 'unit' : 'units') : 'unit';

  /* ---------- satah Cartes (susun atur sama dengan rajah asal) ---------- */
  function satah(o) {
    const uy = o.uy || o.ux, gx = o.gx || 1, gy = o.gy || 1, lx = o.lx || 1, ly = o.ly || 1, ns = o.ns || 12;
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
      if (o.nums) {
        for (let x = o.x0; x <= o.x1 + 1e-9; x += lx) if (Math.abs(x) > 1e-9) h += ln(px(x), o.oy - 4, px(x), o.oy + 4, C.mu, 2) + TT(px(x), o.oy + 15, nf(x), C.mu, ns, 600);
        for (let y = o.y0; y <= o.y1 + 1e-9; y += ly) if (Math.abs(y) > 1e-9) h += ln(o.ox - 4, py(y), o.ox + 4, py(y), C.mu, 2) + TT(o.ox - 7, py(y), nf(y), C.mu, ns, 600, 'end');
        h += TT(o.ox - 7, o.oy + 14, 'O', C.mu, ns, 600, 'end');
      }
      return h;
    };
    const snap = (p, xr = [o.x0, o.x1], yr = [o.y0, o.y1]) => { const q = inv(p.x, p.y); return [clamp(Math.round(q[0]), xr[0], xr[1]), clamp(Math.round(q[1]), yr[0], yr[1])]; };
    return { px, py, inv, svg, snap, o };
  }
  /* tanda sudut tegak di bucu c ke arah a (mengufuk) dan b (mencancang) */
  const tegak = (c, a, b, s = 14) => { const sx = Math.sign(a[0] - c[0]) || 1, sy = Math.sign(b[1] - c[1]) || 1; return `<path d="M${fx(c[0] + sx * s)} ${fx(c[1])} L${fx(c[0] + sx * s)} ${fx(c[1] + sy * s)} L${fx(c[0])} ${fx(c[1] + sy * s)}" fill="none" stroke="${MU3}" stroke-width="2"/>`; };

  /* ---------- seret / ketik pada SVG ---------- */
  function seret(svg, onDrag, onTap) {
    let d = null;
    svg.addEventListener('pointerdown', e => {
      const c = e.target.closest('[data-p]'); const p = svgPt(svg, e);
      d = c ? c.dataset.p : (onTap ? onTap(p, e) : null); if (d == null) return;
      try { svg.setPointerCapture(e.pointerId); } catch (er) { }
      e.preventDefault(); if (!c) onDrag(d, p);
    });
    svg.addEventListener('pointermove', e => { if (d == null) return; onDrag(d, svgPt(svg, e)); });
    const up = () => { d = null; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  }
  /* animasi "lukis" untuk kumpulan yang baru ditambah */
  function lukisG(g, tunda = 0) {
    if (!g) return;
    [...g.querySelectorAll('path,line,polyline')].forEach((s, i) => {
      let len = 0; try { len = s.getTotalLength(); } catch (e) { return; } if (!len) return;
      const dash = s.getAttribute('stroke-dasharray');
      s.style.transition = 'none'; s.style.strokeDasharray = len; s.style.strokeDashoffset = len; s.getBoundingClientRect();
      const d = tunda + i * 160; s.style.transition = `stroke-dashoffset 650ms ease ${d}ms`; s.style.strokeDashoffset = 0;
      setTimeout(() => { s.style.strokeDasharray = dash ? '' : ''; s.style.strokeDashoffset = ''; s.style.transition = ''; }, d + 700);
    });
    [...g.querySelectorAll('text,circle,polygon')].forEach(t => { const d = t.dataset.t ? +t.dataset.t : tunda + 450; t.style.transition = 'none'; t.style.opacity = 0; t.getBoundingClientRect(); t.style.transition = `opacity 350ms ease ${d}ms`; t.style.opacity = 1; });
  }
  /* tambah kumpulan SVG (palet gelap) ke rajah; ganti kumpulan sama nama */
  const tambahG = (ctx, svg, h, cls) => { const old = svg.querySelector('g.' + cls); if (old) old.remove(); svg.insertAdjacentHTML('beforeend', `<g class="${cls}">${ctx.th(h)}</g>`); return svg.querySelector('g.' + cls); };
  const buangG = (svg, cls) => { const g = svg.querySelector('g.' + cls); if (g) g.remove(); };
  /* had tinggi rajah: ruang pentas tolak kawalan (px); telefon guna gaya teras */
  const TINGGI = (sv, mx) => { if (sv && !matchMedia('(max-width:600px)').matches) sv.style.maxHeight = `max(220px, calc(100vh - ${mx}px))`; };
  /* muat: kandungan rajah (svg + kawalan + Cuba dulu) tidak melebihi tinggi rajah statik asal.
     Tinggi asal diukur sebelum rajah diubah; svg dikecilkan / dibesarkan semula bila kandungan berubah. */
  function muat(ctx, H0) {
    if (matchMedia('(max-width:600px)').matches || !(H0 > 0)) return;
    const f = ctx.fig, sv = f.querySelector('svg.lv-svg');
    if (!sv) return;
    const laras = () => {
      if (!live(sv)) return;
      const k = [...f.children].filter(x => getComputedStyle(x).position !== 'absolute'); if (!k.length) return;
      const isi = k[k.length - 1].getBoundingClientRect().bottom - k[0].getBoundingClientRect().top;
      const h = sv.getBoundingClientRect().height, baru = Math.max(170, Math.floor(h + (H0 - isi)));
      if (Math.abs(isi - H0) > 1 && Math.abs(baru - (parseFloat(sv.style.maxHeight) || 0)) > 1) sv.style.maxHeight = baru + 'px';
    };
    requestAnimationFrame(laras);
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!live(sv)) { ro.disconnect(); return; } laras(); }); [...f.querySelectorAll('.lv')].forEach(x => ro.observe(x)); setTimeout(() => [...f.querySelectorAll('.lv')].forEach(x => ro.observe(x)), 0); }
  }
  /* bungkus rajah asal dalam .lv (seret tidak mencetus leret slaid) + bar kawalan + info */
  function balut(ctx, bars = '', mx = 330) {
    const svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return null;
    const H0 = ctx.fig.getBoundingClientRect().height;
    const w = el(`<div class="lv"></div>`); ctx.fig.insertBefore(w, svg); w.appendChild(svg);
    svg.classList.add('lv-svg'); svg.style.touchAction = 'none';
    if (bars) w.insertAdjacentHTML('beforeend', bars);
    w.insertAdjacentHTML('beforeend', '<p class="lv-info"></p>');
    TINGGI(svg, mx); setTimeout(() => muat(ctx, H0), 0);
    return { w, svg, info: w.querySelector('.lv-info') };
  }
  /* bina rajah langsung (ganti rajah asal) */
  function rajah(ctx, label, bars = '', mx = 330) {
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 470" role="img" aria-label="${label}"></svg>${bars}<p class="lv-info"></p></div>`);
    const H0 = ctx.fig.getBoundingClientRect().height;
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w); TINGGI(w.querySelector('svg'), mx); setTimeout(() => muat(ctx, H0), 0);
    return { w, svg: w.querySelector('svg'), info: w.querySelector('.lv-info') };
  }
  /* bar butang terapung di atas rajah (jimat ruang) */
  const ov = (ctx, html) => { const b = el(`<div class="lv lv-bar lv-ov" style="flex-direction:row;flex-wrap:nowrap;width:auto;gap:6px">${html}</div>`); ctx.fig.insertBefore(b, ctx.fig.firstChild); return b; };
  const butang = (t, attr = '') => `<button type="button" class="lv-btn" ${attr}>${t}</button>`;
  const MUTED = s => `<span style="font-weight:600;color:var(--mu)">${s}</span>`;

  /* ---------- kotak "Cuba dulu" (versi tempatan): terima pecahan a/b, perpuluhan setara (toleransi 0.01)
     dan tanda − Unicode. Integer mesti tepat. Diletakkan di bawah rajah (fig) supaya teks tidak melimpah. ---------- */
  function cubaG(ctx, items, opt = {}) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${items.map((t, i) => `${t.br ? '<span style="flex-basis:100%;height:0"></span>' : ''}<label><span>${t.l}</span><input data-i="${i}" inputmode="${(t.a < 0 || !Number.isInteger(t.a)) ? 'text' : 'decimal'}" autocomplete="off"${!Number.isInteger(t.a) ? ' placeholder="a/b"' : ''} aria-label="${(t.al || t.l).replace(/<[^>]+>/g, '')}">${t.u || ''}</label>`).join('')}<button type="button" class="lv-btn">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    const host = opt.host || ctx.fig.querySelector('.lv:not(.lv-ov)') || ctx.fig;
    host.appendChild(box);
    const inp = [...box.querySelectorAll('input')], fb = box.querySelector('.lv-fb'), btn = box.querySelector('button');
    if (opt.sempit) inp.forEach(x => { x.style.width = '3.6em'; });
    const baca = s => {
      s = String(s).trim().replace(/[−–—]/g, '-').replace(/,/g, '.').replace(/\s+/g, '').replace(/[()]/g, '');
      const m = s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);
      if (m) { const b = parseFloat(m[2]); return b ? parseFloat(m[1]) / b : NaN; }
      return /^-?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
    };
    const ada = () => !!document.querySelector('#stage .rv');
    let cubaan = 0;
    const semak = () => {
      let ok = 0;
      inp.forEach((x, i) => {
        const v = baca(x.value), a = items[i].a, tol = Number.isInteger(a) ? 1e-6 : 0.01;
        const b = isFinite(v) && Math.abs(v - a) <= tol; x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++;
      });
      cubaan++;
      if (ok === inp.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); if (opt.onOk) opt.onOk(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = (inp.length > 1 ? `${ok}/${inp.length} ${en ? 'correct. ' : 'betul. '}` : '') + (en ? 'Try again.' : 'Cuba lagi.');
        if (cubaan >= 2 && !box.querySelector('.lv-show') && ada()) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => ctx.revealAll(); box.appendChild(s); }
      }
    };
    btn.onclick = semak; inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
    return box;
  }
  /* pilihan jawapan (bukan nombor) */
  function pilih(ctx, rows, opt = {}) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${rows.map((r, i) => `<span class="lv-bar" style="gap:6px;justify-content:flex-start" data-r="${i}"><span style="font-weight:700">${r.l}</span>${r.o.map(o => `<button type="button" class="lv-btn" data-v="${o}" style="min-width:44px;min-height:36px">${r.f ? r.f(o) : o}</button>`).join('')}</span>`).join('')}<span class="lv-fb" aria-live="polite"></span></div>`);
    (opt.host || ctx.fig.querySelector('.lv:not(.lv-ov)') || ctx.fig).appendChild(box);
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
    return box;
  }

  /* =================== 10.1.1 KECERUNAN & JARAK =================== */

  /* ---------- 10.1.1/1 Kawasan berbukit: kayuh basikal di sepanjang laluan, ketik laluan ---------- */
  L['10.1.1/1'] = ctx => {
    const en = ctx.en;
    const H = [[30, 400], [120, 330], [200, 160], [260, 110], [320, 180], [470, 400]];
    const NM = ['A', 'C', 'D', '', 'E'];
    const B = balut(ctx, `<div class="lv-bar">${butang('▶ ' + (en ? 'Ride' : 'Kayuh'), 'data-go')}<span style="font-weight:700;color:var(--mu)">${en ? 'Route:' : 'Laluan:'}</span>${['A', 'C', 'D', 'E'].map(n => butang(`<i>${n}</i>`, `data-s="${NM.indexOf(n)}" style="min-width:44px"`)).join('')}</div>`, 300);
    if (!B) return;
    const { w, svg, info } = B;
    const sBtn = [...w.querySelectorAll('[data-s]')];
    const cerun = i => { const [p, q] = [H[i], H[i + 1]]; return (p[1] - q[1]) / (q[0] - p[0]); };   /* + naik, − turun (kiri ke kanan) */
    const meter = (v, col) => `<span style="display:inline-block;vertical-align:middle;width:84px;height:10px;border-radius:5px;background:var(--bd);margin:0 6px"><span style="display:block;height:100%;border-radius:5px;width:${Math.round(clamp(Math.abs(v) / 2.2, 0.06, 1) * 100)}%;background:${ctx.th(col)}"></span></span>`;
    const terang = i => {
      const s = cerun(i), nm = NM[i] ? `${en ? 'Route' : 'Laluan'} ${I(NM[i])}` : (en ? 'From the top' : 'Dari puncak'), naik = s > 0, curam = Math.abs(s) > 1.2;
      const col = naik ? C.gr : C.rd;
      return `${nm}: ${naik ? (en ? 'uphill' : 'mendaki') : (en ? 'downhill' : 'menurun')}, ${curam ? (en ? 'steep' : 'curam') : (en ? 'gentle' : 'landai')} ${meter(s, curam ? C.am : C.tr)}`
        + ` ${en ? 'gradient' : 'kecerunan'} <b style="color:${ctx.th(col)}">${naik ? (en ? 'positive (+)' : 'positif (+)') : (en ? 'negative (−)' : 'negatif (−)')}</b>`;
    };
    const tunjuk = i => {
      sBtn.forEach(b => b.classList.toggle('on', +b.dataset.s === i));
      const [p, q] = [H[i], H[i + 1]], c = [q[0], p[1]];
      let h = ln(p[0], p[1], q[0], q[1], C.am, 7, null, ' stroke-opacity="0.55"');
      h += ln(p[0], p[1], c[0], c[1], C.am, 2.5, '7 6') + ln(c[0], c[1], q[0], q[1], C.am, 2.5, '7 6') + tegak(c, p, q, 12);
      const atas = q[1] < p[1];
      h += TT((p[0] + c[0]) / 2, c[1] + (atas ? 18 : -14), en ? 'horizontal' : 'mengufuk', C.am, 13);
      const kn = c[0] > 400; h += TT(c[0] + (kn ? -8 : 8), c[1] + (q[1] - c[1]) * (kn ? 0.85 : 0.5), en ? 'vertical' : 'mencancang', C.am, 13, 700, kn ? 'end' : 'start');
      lukisG(tambahG(ctx, svg, h, 'sg'));
      info.innerHTML = terang(i);
    };
    sBtn.forEach(b => b.onclick = () => { berhenti(); tunjuk(+b.dataset.s); });
    /* penunggang basikal: perlahan bila mendaki, laju bila menurun */
    let jalan = 0;
    const berhenti = () => { jalan++; buangG(svg, 'bk'); };
    const letak = (x, y) => tambahG(ctx, svg, `<circle cx="${fx(x)}" cy="${fx(y - 11)}" r="9" fill="${C.pk}" stroke="${HALO}" stroke-width="2.5"/><circle cx="${fx(x)}" cy="${fx(y - 11)}" r="3" fill="${C.tx}"/>`, 'bk');
    w.querySelector('[data-go]').onclick = () => {
      const id = ++jalan; let i = 0, t = 0, akhir = -1;
      const f = () => {
        if (id !== jalan || !live(svg)) return;
        const [p, q] = [H[i], H[i + 1]], s = cerun(i), len = Math.hypot(q[0] - p[0], q[1] - p[1]);
        const v = s > 0 ? 2.6 / (1 + 1.6 * s) : 2.6 * (1 + 1.2 * Math.abs(s));
        if (akhir !== i) { akhir = i; tunjuk(i); }
        t += v / len;
        if (t >= 1) { t = 0; i++; if (i >= H.length - 1) { letak(...H[H.length - 1]); return; } }
        const a = H[i], b = H[i + 1]; letak(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t);
        requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    };
    /* ketik laluan pada rajah */
    seret(svg, () => { }, p => {
      let best = -1, bd = 26;
      H.slice(0, -1).forEach((a, k) => {
        const b = H[k + 1], dx = b[0] - a[0], dy = b[1] - a[1], u = clamp(((p.x - a[0]) * dx + (p.y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1);
        const d = Math.hypot(a[0] + u * dx - p.x, a[1] + u * dy - p.y); if (d < bd) { bd = d; best = k; }
      });
      if (best >= 0) { berhenti(); tunjuk(best); } return null;
    });
    info.innerHTML = MUTED(en ? 'Press ▶ Ride or tap a route to compare steepness and direction.' : 'Tekan ▶ Kayuh atau ketik laluan untuk banding kecuraman dan arah.');
  };

  /* ---------- 10.1.1/2 Contoh 1: ubah sudut tangga dan eskalator ---------- */
  L['10.1.1/2'] = ctx => {
    const en = ctx.en;
    const { w, svg, info } = rajah(ctx, en ? 'Stairs and escalator: change the angles' : 'Tangga dan eskalator: ubah sudut',
      `<div class="lv-bar"><label><span>∠${I('MNP')}</span><input type="range" min="15" max="60" step="1" value="25" data-a></label><span class="lv-n" data-va>25°</span><label><span>∠${I('KSL')}</span><input type="range" min="15" max="60" step="1" value="40" data-b></label><span class="lv-n" data-vb>40°</span></div>`, 380);
    const sa = w.querySelector('[data-a]'), sbb = w.querySelector('[data-b]');
    const tri = (x0, a, col, nm, cap) => {
      const top = 360 - 180 * Math.tan(a * Math.PI / 180);
      let h = `<polygon points="${fx(x0)},360.0 ${fx(x0 + 180)},360.0 ${fx(x0 + 180)},${fx(top)}" fill="${col}22" stroke="${col}" stroke-width="3.5" stroke-linejoin="round"/>`;
      h += `<path d="M${fx(x0 + 166)} 360.0 L${fx(x0 + 166)} 346.0 L${fx(x0 + 180)} 346.0" fill="none" stroke="${MU3}" stroke-width="2"/>`;
      h += TT(x0, 384, nm[0], C.tx, 17) + TT(x0 + 180, 384, nm[1], C.tx, 17) + TT(x0 + 180, top - 16, nm[2], C.tx, 17);
      const lx = a >= 25 ? x0 + 40 : x0 + 40 + (25 - a) * 2.6;
      h += TT(lx, 348, a + '°', C.am, 16) + TT(x0 + 89, 420, cap, MU3, 16);
      return h;
    };
    const draw = () => {
      const a = +sa.value, b = +sbb.value;
      w.querySelector('[data-va]').textContent = a + '°'; w.querySelector('[data-vb]').textContent = b + '°';
      svg.innerHTML = ctx.th(rect('14.0', '14.0', '230.0', '442.0') + rect('256.0', '14.0', '230.0', '442.0')
        + tri(40, a, C.tr, ['N', 'P', 'M'], en ? 'Stairs' : 'Tangga') + tri(282, b, C.pk, ['S', 'L', 'K'], en ? 'Escalator' : 'Eskalator'));
      const t = a === b ? (en ? `equal angles → ${I('MN')} and ${I('KL')} are equally steep` : `sudut sama → ${I('MN')} dan ${I('KL')} sama curam`)
        : (() => { const [g, k] = a > b ? ['MN', 'KL'] : ['KL', 'MN']; return en ? `larger angle → ${I(g)} is steeper than ${I(k)}` : `sudut lebih besar → ${I(g)} lebih curam daripada ${I(k)}`; })();
      info.innerHTML = `∠${I('MNP')} = ${a}°, ∠${I('KSL')} = ${b}°: ${t}`;
    };
    sa.oninput = draw; sbb.oninput = draw; draw();
    pilih(ctx, [{ l: en ? 'Steeper line:' : 'Garisan lebih curam:', o: ['MN', 'KL'], a: 'KL', f: o => I(o) }]);
  };

  /* ---------- 10.1.1/3 Definisi: papan gelongsor, ubah jarak mencancang dan mengufuk ---------- */
  L['10.1.1/3'] = ctx => {
    const en = ctx.en;
    const { w, svg, info } = rajah(ctx, en ? 'Slide ABC: change the vertical and horizontal distances' : 'Papan gelongsor ABC: ubah jarak mencancang dan mengufuk',
      `<div class="lv-bar"><label>${I('AB')}<input type="range" min="1" max="6" step="1" value="3" data-v style="width:110px"></label><span class="lv-n" data-nv>3 m</span><label>${I('CB')}<input type="range" min="1" max="8" step="1" value="4" data-h style="width:110px"></label><span class="lv-n" data-nh>4 m</span></div>`, 330);
    const sv = w.querySelector('[data-v]'), sh = w.querySelector('[data-h]');
    const draw = () => {
      const v = +sv.value, h = +sh.value, s = Math.min(80, 320 / h, 250 / v);
      w.querySelector('[data-nv]').textContent = v + ' m'; w.querySelector('[data-nh]').textContent = h + ' m';
      const cx = 400 - h * s, ay = 380 - v * s, mx = (cx + 400) / 2, my = (ay + 380) / 2;
      let g = `<polygon points="${fx(cx)},380.0 400.0,380.0 400.0,${fx(ay)}" fill="${C.am}22" stroke="${C.am}" stroke-width="3.5" stroke-linejoin="round"/>`;
      g += `<path d="M386.0 380.0 L386.0 366.0 L400.0 366.0" fill="none" stroke="${MU3}" stroke-width="2"/>`;
      g += TT(400, ay - 18, 'A', C.tx, 19) + TT(410, 395, 'B', C.tx, 19, 700, 'start') + TT(cx - 14, 394, 'C', C.tx, 19, 700, 'end');
      g += TT(418, my, v + ' m', C.tx, 18, 700, 'start') + TT(mx, 404, h + ' m', C.tx, 18);
      g += TT(418, my + 25, en ? 'vertical distance' : 'jarak mencancang', C.am, 14, 700, 'start') + TT(mx, 428, en ? 'horizontal distance' : 'jarak mengufuk', C.am, 14);
      svg.innerHTML = ctx.th(g);
      info.innerHTML = `${en ? 'Gradient' : 'Kecerunan'}, ${I('m')} = ${fr(en ? 'Vertical distance' : 'Jarak mencancang', en ? 'Horizontal distance' : 'Jarak mengufuk')} = ${kira(v, h, en)}`;
    };
    sv.oninput = draw; sh.oninput = draw; draw();
  };

  /* ---------- 10.1.1/4 Contoh 2: kira petak, seret R pada satah Cartes ---------- */
  L['10.1.1/4'] = ctx => {
    const en = ctx.en, S = satah({ ox: 119, oy: 440, ux: 34, x0: 0, x1: 8, y0: 0, y1: 5 });
    const { svg, info } = rajah(ctx, en ? 'Vertical and horizontal distances; drag R' : 'Jarak mencancang dan mengufuk; seret R', '', 390);
    const w = ov(ctx, `${butang('▶ ' + (en ? 'Count' : 'Kira petak'), 'data-k')}${butang('↻', 'data-r aria-label="reset"')}`);
    const P = [1, 1]; let R = [7, 4], lbl = false;
    const draw = () => {
      let h = rect('14.0', '14.0', '472.0', '214.0') + rect('14.0', '242.0', '472.0', '214.0');
      h += TT(30, 36, '(a)', C.am, 16, 700, 'start') + TT(30, 264, '(b)', C.am, 16, 700, 'start');
      h += `<polygon points="140.0,60.0 140.0,200.0 380.0,200.0" fill="${C.tr}22" stroke="${C.tr}" stroke-width="3.5" stroke-linejoin="round"/><path d="M154.0 200.0 L154.0 186.0 L140.0 186.0" fill="none" stroke="${MU3}" stroke-width="2"/>`;
      h += TT(128, 56, 'P', C.tx, 17, 700, 'end') + TT(128, 204, 'Q', C.tx, 17, 700, 'end') + TT(392, 204, 'R', C.tx, 17, 700, 'start');
      h += TT(128, 130, '3 m', MU3, 16, 700, 'end') + TT(260, 220, '5 m', MU3, 16);
      h += S.svg();
      const p = [S.px(P[0]), S.py(P[1])], r = [S.px(R[0]), S.py(R[1])], s = [r[0], p[1]];
      h += `<polygon points="${fx(p[0])},${fx(p[1])} ${fx(s[0])},${fx(s[1])} ${fx(r[0])},${fx(r[1])}" fill="${C.pk}22" stroke="${C.pk}" stroke-width="3.5" stroke-linejoin="round"/>`;
      h += `<path d="M${fx(s[0] - 12)} ${fx(s[1])} L${fx(s[0] - 12)} ${fx(s[1] - 12)} L${fx(s[0])} ${fx(s[1] - 12)}" fill="none" stroke="${MU3}" stroke-width="2"/>`;
      h += TT(p[0] - 10.2, p[1], it('P'), C.tx, 16, 700, 'end') + TT(r[0] + 10.2, r[1] - 6.8, it('R'), C.tx, 16, 700, 'start') + TT(s[0] + 10.2, s[1] + 6.8, it('S'), C.tx, 16, 700, 'start');
      if (lbl) {
        const hz = R[0] - P[0], vt = R[1] - P[1];
        h += TT((p[0] + s[0]) / 2, p[1] + 17, `${it('PS')} = ${hz} ${unit(hz, en)}`, C.am, 14);
        h += TT(s[0] + 12, (s[1] + r[1]) / 2 + 4, `${it('RS')} = ${vt}`, C.am, 14, 700, 'start');
      }
      h += drag('R', r[0], r[1], C.pk, 4.5);
      svg.innerHTML = ctx.th(h);
    };
    const kotak = () => {
      lbl = false; draw();
      const p = [S.px(P[0]), S.py(P[1])], hz = R[0] - P[0], vt = R[1] - P[1];
      let h = '', t = 0;
      for (let i = 1; i <= hz; i++) { const x = p[0] + 34 * i; h += `<circle data-t="${t}" cx="${fx(x - 17)}" cy="${fx(p[1] - 17)}" r="9" fill="${C.am}" fill-opacity="0.25"/>` + TT(x - 17, p[1] - 17, i, C.am, 12, 800).replace('<text ', `<text data-t="${t}" `); t += 200; }
      t += 250;
      for (let j = 1; j <= vt; j++) { const x = p[0] + 34 * hz, y = p[1] - 34 * j; h += `<circle data-t="${t}" cx="${fx(x + 17)}" cy="${fx(y + 17)}" r="9" fill="${C.gr}" fill-opacity="0.25"/>` + TT(x + 17, y + 17, j, C.gr, 12, 800).replace('<text ', `<text data-t="${t}" `); t += 200; }
      lukisG(tambahG(ctx, svg, h, 'kk'));
      info.innerHTML = `${en ? 'Horizontal distance' : 'Jarak mengufuk'}, ${I('PS')} = <b>${hz}</b> ${unit(hz, en)} &nbsp;·&nbsp; ${en ? 'Vertical distance' : 'Jarak mencancang'}, ${I('RS')} = <b>${vt}</b> ${unit(vt, en)}`;
      setTimeout(() => { if (live(svg)) { lbl = true; draw(); lukisG(tambahG(ctx, svg, h, 'kk'), 0); } }, t + 600);
    };
    seret(svg, (id, p) => { const q = S.snap(p, [2, 8], [2, 5]); if (q[0] === R[0] && q[1] === R[1]) return; R = q; lbl = true; draw(); const hz = R[0] - P[0], vt = R[1] - P[1]; info.innerHTML = `${I('PS')} = <b>${hz}</b> ${unit(hz, en)} &nbsp;·&nbsp; ${I('RS')} = <b>${vt}</b> ${unit(vt, en)}`; });
    w.querySelector('[data-k]').onclick = kotak;
    w.querySelector('[data-r]').onclick = () => { R = [7, 4]; lbl = false; draw(); info.innerHTML = MUTED(en ? 'Drag R or count the squares.' : 'Seret R atau kira petak.'); };
    draw(); info.innerHTML = MUTED(en ? 'Drag R or count the squares.' : 'Seret R atau kira petak.');
    cubaG(ctx, [{ l: '(a) <i>PQ</i> =', a: 3, u: 'm' }, { l: '<i>QR</i> =', a: 5, u: 'm' }, { l: '(b) <i>RS</i> =', a: 3, br: 1, u: en ? 'units' : 'unit' }, { l: '<i>PS</i> =', a: 6, u: en ? 'units' : 'unit' }], { sempit: true });
  };

  /* ---------- 10.1.1/5 Contoh 3: seret P dan B, kecerunan dikira ---------- */
  L['10.1.1/5'] = ctx => {
    const en = ctx.en;
    const SA = satah({ ox: 50, oy: 393.75, ux: 42.5, x0: 0, x1: 4, y0: 0, y1: 7 });
    const SB = satah({ ox: 280, oy: 324.17, ux: 31.667, x0: 0, x1: 6, y0: 0, y1: 5 });
    const { svg, info } = rajah(ctx, en ? 'Drag P or B to change the line' : 'Seret P atau B untuk ubah garis', '', 370);
    const Q = [1, 1], Cc = [1, 1]; let P = [3, 6], B = [5, 3], ubah = false;
    const segi = (S, a, b, la, lb, offA, offB) => {
      const A = [S.px(a[0]), S.py(a[1])], Bp = [S.px(b[0]), S.py(b[1])];
      let h = `<polygon points="${fx(A[0])},${fx(A[1])} ${fx(Bp[0])},${fx(A[1])} ${fx(Bp[0])},${fx(Bp[1])}" fill="${C.pu}22" stroke="${C.pu}" stroke-width="3.5" stroke-linejoin="round"/>`;
      h += TT(A[0] + offA[0], A[1] + offA[1], it(la), C.tx, 16, 700, 'end') + TT(Bp[0] + offB[0], Bp[1] + offB[1], it(lb), C.tx, 16, 700, 'start');
      if (ubah) { h += TT((A[0] + Bp[0]) / 2, A[1] + 15, b[0] - a[0], C.am, 14) + TT(Bp[0] + 8, (A[1] + Bp[1]) / 2, b[1] - a[1], C.am, 14, 700, 'start'); }
      return h + drag(lb, Bp[0], Bp[1], C.pu, 4.5);
    };
    const draw = () => {
      let h = rect('14.0', '14.0', '230.0', '442.0') + rect('256.0', '14.0', '230.0', '442.0');
      h += TT(30, 36, '(a)', C.am, 16, 700, 'start') + TT(272, 36, '(b)', C.am, 16, 700, 'start');
      h += SA.svg() + SB.svg();
      h += segi(SA, Q, P, 'Q', 'P', [-12.7, 0], [12.7, -4.3]) + segi(SB, Cc, B, 'C', 'B', [-9.5, 0], [9.5, -6.4]);
      svg.innerHTML = ctx.th(h);
      if (ubah) info.innerHTML = `(a) ${I('PQ')}: ${kira(P[1] - Q[1], P[0] - Q[0], en)} &nbsp;·&nbsp; (b) ${I('BC')}: ${kira(B[1] - Cc[1], B[0] - Cc[0], en)}<br>`
        + (() => { const a = (P[1] - Q[1]) / (P[0] - Q[0]), b = (B[1] - Cc[1]) / (B[0] - Cc[0]); return a === b ? (en ? 'Equal gradients: equally steep.' : 'Kecerunan sama: sama curam.') : `${I(a > b ? 'PQ' : 'BC')} ${en ? 'is steeper (greater gradient).' : 'lebih curam (kecerunan lebih besar).'}`; })();
      else info.innerHTML = MUTED(en ? 'Drag P or B. Gradient = vertical distance ÷ horizontal distance.' : 'Seret P atau B. Kecerunan = jarak mencancang ÷ jarak mengufuk.');
    };
    seret(svg, (id, p) => {
      if (id === 'P') { const q = SA.snap(p, [2, 4], [2, 7]); if (q[0] === P[0] && q[1] === P[1]) return; P = q; }
      else { const q = SB.snap(p, [2, 6], [2, 5]); if (q[0] === B[0] && q[1] === B[1]) return; B = q; }
      ubah = true; draw();
    });
    draw();
    cubaG(ctx, [{ l: `(a) ${en ? 'gradient of' : 'kecerunan'} <i>PQ</i> =`, a: 5 / 2 }, { l: `(b) ${en ? 'gradient of' : 'kecerunan'} <i>BC</i> =`, a: 1 / 2, br: 1 }]);
  };

  /* =================== 10.1.2 RUMUS DUA TITIK =================== */

  /* ---------- 10.1.2/1 Rumus: seret A dan B, y2 − y1 dan x2 − x1 dikira ---------- */
  L['10.1.2/1'] = ctx => {
    const en = ctx.en, S = satah({ ox: 80, oy: 386.875, ux: 46.25, x0: 0, x1: 8, y0: 0, y1: 7 });
    const { w, svg, info } = rajah(ctx, en ? 'Line AB: drag A or B' : 'Garis AB: seret A atau B', `<div class="lv-bar">${butang('↻ ' + (en ? 'Symbols' : 'Simbol'), 'data-r')}</div>`, 360);
    const A0 = [1.5, 1.5], B0 = [6.5, 5.5]; let A = A0, B = B0, sim = true;
    const XS = n => `${it('x')}${sb(n)}`, YS = n => `${it('y')}${sb(n)}`;
    const draw = () => {
      const a = [S.px(A[0]), S.py(A[1])], b = [S.px(B[0]), S.py(B[1])], c = [b[0], a[1]];
      let h = S.svg() + ln(a[0], a[1], b[0], b[1], C.pk, 4);
      if (A[0] !== B[0]) h += ln(a[0], a[1], c[0], c[1], C.am, 2.5, '7 6');
      if (A[1] !== B[1]) h += ln(c[0], c[1], b[0], b[1], C.am, 2.5, '7 6');
      h += ln(80, b[1], b[0], b[1], MU3, 1.5, '4 4') + ln(80, a[1], a[0], a[1], MU3, 1.5, '4 4') + ln(a[0], 386.9, a[0], a[1], MU3, 1.5, '4 4') + ln(b[0], 386.9, b[0], c[1], MU3, 1.5, '4 4');
      const kn = b[0] >= a[0], at = b[1] <= a[1];
      if (sim) {
        h += TT(143.4, 299.5, `${it('A')} (${XS(1)}, ${YS(1)})`, C.tx, 16) + TT(372.6, 116.5, `${it('B')} (${XS(2)}, ${YS(2)})`, C.tx, 16, 700, 'end');
        h += TT(265, 336, `${XS(2)} − ${XS(1)}`, C.am, 16) + TT(392.2, 225, `${YS(2)} − ${YS(1)}`, C.am, 16, 700, 'start');
        h += TT(a[0], 407.7, XS(1), MU3, 15) + TT(b[0], 407.7, XS(2), MU3, 15) + TT(70.8, a[1], YS(1), MU3, 15, 700, 'end') + TT(70.8, b[1], YS(2), MU3, 15, 700, 'end');
      } else {
        h += TT(a[0] + (kn ? -6 : 6), a[1] + (at ? 18 : -18), `${it('A')} (${A[0]}, ${A[1]})`, C.tx, 16, 700, kn ? 'end' : 'start');
        h += TT(b[0] + (kn ? -6 : 6), b[1] + (at ? -18 : 18), `${it('B')} (${B[0]}, ${B[1]})`, C.tx, 16, 700, kn ? 'end' : 'start');
        if (A[0] !== B[0]) h += TT((a[0] + c[0]) / 2, c[1] + (at ? 19 : -17), `${B[0]} − ${A[0]} = ${nf(B[0] - A[0])}`, C.am, 15);
        if (A[1] !== B[1]) h += TT(c[0] + (kn ? 10 : -10), (c[1] + b[1]) / 2, `${B[1]} − ${A[1]} = ${nf(B[1] - A[1])}`, C.am, 15, 700, kn ? 'start' : 'end');
        h += TT(a[0], 407.7, A[0], MU3, 15) + TT(b[0], 407.7 + (A[0] === B[0] ? 0 : 0), B[0], MU3, 15) + TT(70.8, a[1], A[1], MU3, 15, 700, 'end') + TT(70.8, b[1], B[1], MU3, 15, 700, 'end');
        h += drag('A', a[0], a[1]) + drag('B', b[0], b[1]);
      }
      if (sim) h += drag('A', a[0], a[1]) + drag('B', b[0], b[1]);
      svg.innerHTML = ctx.th(h);
      info.innerHTML = sim ? `${I('m')} = ${fr(Y(2) + ' − ' + Y(1), X(2) + ' − ' + X(1))} &nbsp; ${MUTED(en ? 'Drag A or B onto the grid.' : 'Seret A atau B ke titik grid.')}`
        : `${I('m')} = ${fr(Y(2) + ' − ' + Y(1), X(2) + ' − ' + X(1))} = ${fr(`${B[1]} − ${A[1]}`, `${B[0]} − ${A[0]}`)} = ${kira(B[1] - A[1], B[0] - A[0], en)}`;
    };
    seret(svg, (id, p) => {
      if (sim) { sim = false; A = [2, 2]; B = [6, 5]; }
      const q = S.snap(p), o = id === 'A' ? B : A; if (q[0] === o[0] && q[1] === o[1]) { draw(); return; }
      if (id === 'A') A = q; else B = q; draw();
    });
    w.querySelector('[data-r]').onclick = () => { sim = true; A = A0; B = B0; draw(); };
    draw();
  };

  /* ---------- 10.1.2/2 Contoh 4: tunjuk perubahan x dan y, tukar susunan titik ---------- */
  L['10.1.2/2'] = ctx => {
    const en = ctx.en;
    const B = balut(ctx, `<div class="lv-bar">${butang('(a) ' + I('AB'), 'data-k="a"')}${butang('(b) ' + I('PQ'), 'data-k="b"')}${butang('⇄ (' + X(1) + ', ' + Y(1) + ')', 'data-w')}</div>`, 360);
    if (!B) return;
    const { w, svg, info } = B;
    const ox = 158.6, oy = 323.6, u = 35.45, px = x => ox + x * u, py = y => oy - y * u;
    const D = { a: [['A', [2, 1]], ['B', [5, 7]]], b: [['P', [5, -2]], ['Q', [3, 4]]] };
    let k = null, tukar = false;
    const kb = [...w.querySelectorAll('[data-k]')], wb = w.querySelector('[data-w]');
    const draw = () => {
      kb.forEach(b => b.classList.toggle('on', b.dataset.k === k)); wb.classList.toggle('on', tukar);
      if (!k) return;
      let [[n1, p1], [n2, p2]] = D[k]; if (tukar) [[n1, p1], [n2, p2]] = [[n2, p2], [n1, p1]];
      const a = [px(p1[0]), py(p1[1])], b = [px(p2[0]), py(p2[1])], c = [b[0], a[1]], dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      const col = k === 'a' ? C.pk : C.tr;
      let h = panah(a[0], a[1], c[0], c[1], C.am, 2.5, '6 5') + panah(c[0], c[1], b[0], b[1], C.am, 2.5, '6 5');
      h += TT(a[0] + (c[0] - a[0]) * 0.78, c[1] + (b[1] < a[1] ? 18 : -15), nf(dx), C.am, 16);
      h += TT(c[0] + (a[0] < c[0] ? 10 : -10), c[1] + (b[1] - c[1]) * 0.35, nf(dy), C.am, 16, 700, a[0] < c[0] ? 'start' : 'end');
      h += `<circle cx="${fx(a[0])}" cy="${fx(a[1])}" r="10" fill="none" stroke="${col}" stroke-width="2.5"/>`;
      lukisG(tambahG(ctx, svg, h, 'ln'));
      info.innerHTML = `${I(n1)} = (${X(1)}, ${Y(1)}), ${I(n2)} = (${X(2)}, ${Y(2)}): ${I('m')} = ${fr(`${nf(p2[1])} − ${pn(p1[1])}`, `${nf(p2[0])} − ${pn(p1[0])}`)} = ${kira(dy, dx, en)}`;
    };
    kb.forEach(b => b.onclick = () => { k = b.dataset.k; draw(); });
    wb.onclick = () => { tukar = !tukar; if (!k) k = 'a'; draw(); };
    info.innerHTML = MUTED(en ? `Choose a line to see the change in ${I('y')} and the change in ${I('x')}.` : `Pilih garis untuk lihat perubahan ${I('y')} dan perubahan ${I('x')}.`);
    cubaG(ctx, [{ l: `(a) ${en ? 'gradient' : 'kecerunan'} =`, a: 2 }, { l: '(b)', a: -3 }]);
  };

  /* =================== 10.1.3 ARAH & PINTASAN =================== */

  /* ---------- 10.1.3/1 Pintasan: seret A, B dan kedua-dua pintasan ---------- */
  L['10.1.3/1'] = ctx => {
    const en = ctx.en;
    const S1 = satah({ ox: 70, oy: 180, ux: 46.25, uy: 23.333, x0: 0, x1: 8, y0: 0, y1: 6 });
    const S2 = satah({ ox: 70, oy: 410, ux: 46.25, uy: 23.667, x0: 0, x1: 8, y0: 0, y1: 6 });
    const { svg, info } = rajah(ctx, en ? 'Gradient using two points and using intercepts' : 'Kecerunan menggunakan dua titik dan menggunakan pintasan', '', 340);
    let A = null, B = null, yi = null, xi = null, akhir = '';
    const XS = n => `${it('x')}${sb(n)}`, YS = n => `${it('y')}${sb(n)}`;
    const draw = () => {
      let h = rect('14.0', '14.0', '472.0', '214.0') + rect('14.0', '242.0', '472.0', '214.0') + S1.svg() + S2.svg();
      const a = A ? [S1.px(A[0]), S1.py(A[1])] : [139.4, 156.7], b = B ? [S1.px(B[0]), S1.py(B[1])] : [347.5, 63.3];
      h += ln(a[0], a[1], b[0], b[1], C.pk, 4);
      h += TT(a[0] + 10, a[1] + 10, A ? `${it('A')} (${A[0]}, ${A[1]})` : `${it('A')} (${XS(1)}, ${YS(1)})`, C.tx, 16, 700, 'start');
      h += TT(b[0] - 10, b[1] - 12, B ? `${it('B')} (${B[0]}, ${B[1]})` : `${it('B')} (${XS(2)}, ${YS(2)})`, C.tx, 16, 700, 'end');
      h += TT(250, 212, `${en ? 'Gradient' : 'Kecerunan'}, ${it('m')} = (${YS(2)} − ${YS(1)}) ÷ (${XS(2)} − ${XS(1)})`, C.tx, 15);
      h += drag('A', a[0], a[1], C.tx) + drag('B', b[0], b[1], C.tx);
      const y0 = yi ? S2.py(yi) : 291.7, x0 = xi ? S2.px(xi) : 301.2;
      h += ln(70, y0, x0, 410, C.pk, 4);
      h += TT(80, y0 - 6, `(0, ${yi ? yi : it('y')}) ${en ? it('y') + '-intercept' : 'pintasan-' + it('y')}`, C.tr, 16, 700, 'start');
      h += TT(Math.max(x0, 150), 394, `(${xi ? xi : it('x')}, 0) ${en ? it('x') + '-intercept' : 'pintasan-' + it('x')}`, C.am, 16);
      h += TT(250, 440, `${en ? 'Gradient' : 'Kecerunan'}, ${it('m')} = −${en ? it('y') + '-intercept' : 'pintasan-' + it('y')} ÷ ${en ? it('x') + '-intercept' : 'pintasan-' + it('x')}`, C.tx, 15);
      h += drag('Y', 70, y0, C.tr) + drag('X', x0, 410, C.am);
      svg.innerHTML = ctx.th(h);
      const Ai = A || [2, 1], Bi = B || [6, 5];
      if (akhir === 'atas') info.innerHTML = `${I('m')} = ${fr(`${Bi[1]} − ${Ai[1]}`, `${Bi[0]} − ${Ai[0]}`)} = ${kira(Bi[1] - Ai[1], Bi[0] - Ai[0], en)}`;
      else if (akhir === 'bawah') { const c = yi || 5, d = xi || 5; info.innerHTML = `${I('m')} = −${fr(en ? I('y') + '-intercept' : 'pintasan-' + I('y'), en ? I('x') + '-intercept' : 'pintasan-' + I('x'))} = −${fr(c, d)} = ${kira(-c, d, en)} &nbsp;${MUTED('(' + (en ? 'two points' : 'dua titik') + ': ' + fr(`0 − ${c}`, `${d} − 0`) + ')')}`; }
      else info.innerHTML = MUTED(en ? 'Drag A, B or the intercepts.' : 'Seret A, B atau titik pintasan.');
    };
    seret(svg, (id, p) => {
      if (id === 'A' || id === 'B') {
        if (!A) { A = [2, 1]; B = [6, 5]; }
        const q = S1.snap(p), o = id === 'A' ? B : A; if (q[0] === o[0] && q[1] === o[1]) return;
        if (id === 'A') A = q; else B = q; akhir = 'atas';
      } else if (id === 'Y') { const q = S2.snap(p); yi = clamp(q[1], 1, 6); xi = xi || 5; akhir = 'bawah'; }
      else { const q = S2.snap(p); xi = clamp(q[0], 1, 8); yi = yi || 5; akhir = 'bawah'; }
      draw();
    });
    draw();
  };

  /* ---------- 10.1.3/2 Contoh 5 & 6: tunjuk jarak antara pintasan ---------- */
  L['10.1.3/2'] = ctx => {
    const en = ctx.en;
    const B = balut(ctx, '', 420);
    if (!B) return;
    const { svg, info } = B, w = ov(ctx, `${butang('(a)', 'data-k="a"')}${butang('(b)', 'data-k="b"')}`);
    const kb = [...w.querySelectorAll('[data-k]')];
    const Ypi = en ? I('y') + '-intercept' : 'pintasan-' + I('y'), Xpi = en ? I('x') + '-intercept' : 'pintasan-' + I('x');
    const tunjuk = k => {
      kb.forEach(b => b.classList.toggle('on', b.dataset.k === k));
      let h;
      if (k === 'a') {
        h = panah(65.7, 261.2, 168.6, 261.2, C.am, 3, '6 5') + panah(168.6, 261.2, 168.6, 88.8, C.am, 3, '6 5');
        h += TT(117, 249, '4', C.am, 16) + TT(158, 175, '6', C.am, 16, 700, 'end');
        info.innerHTML = `(a) ${en ? 'inclined to the right' : 'condong ke kanan'}: ${fr(6, 4)} = ${fr(3, 2)} &nbsp;·&nbsp; ${I('m')} = −${fr(6, '(−4)')} = <b>${fr(3, 2)}</b>`;
      } else {
        h = panah(318, 92.9, 318, 257.1, C.am, 3, '6 5') + panah(318, 257.1, 390, 257.1, C.am, 3, '6 5');
        h += TT(328, 175, '5', C.am, 16, 700, 'start') + TT(354, 245, '2', C.am, 16);
        info.innerHTML = `(b) ${en ? 'inclined to the left' : 'condong ke kiri'}: ${fr(5, 2)} &nbsp;·&nbsp; ${I('m')} = −${fr(5, 2)}`;
      }
      lukisG(tambahG(ctx, svg, h, 'pt'));
    };
    kb.forEach(b => b.onclick = () => tunjuk(b.dataset.k));
    info.innerHTML = MUTED(`${I('m')} = −${fr(Ypi, Xpi)}`);
    cubaG(ctx, [{ l: '5(a) <i>m</i> =', a: 3 / 2 }, { l: '5(b)', a: -5 / 2 }, { l: '6(a)', a: -3, br: 1 }, { l: '6(b)', a: 4 }], { sempit: true });
  };

  /* ---------- 10.1.3/3 Contoh 7: pintasan pada graf ---------- */
  L['10.1.3/3'] = ctx => {
    const en = ctx.en;
    const B = balut(ctx, `<div class="lv-bar">${butang(I('AB'), 'data-k="a"')}${butang(I('PQ'), 'data-k="b"')}</div>`, 380);
    if (!B) return;
    const { w, svg, info } = B;
    const ox = 282.2, oy = 313.9, u = 44.444, px = x => ox + x * u, py = y => oy - y * u;
    const kb = [...w.querySelectorAll('[data-k]')];
    const Ypi = en ? I('y') + '-intercept' : 'pintasan-' + I('y'), Xpi = en ? I('x') + '-intercept' : 'pintasan-' + I('x');
    const tunjuk = k => {
      kb.forEach(b => b.classList.toggle('on', b.dataset.k === k));
      let h;
      if (k === 'a') {
        h = panah(px(-4), oy, ox, oy, C.am, 3, '6 5') + panah(ox, oy, ox, py(2), C.am, 3, '6 5');
        h += TT(px(-2), oy - 14, '4', C.am, 16) + TT(ox + 9, py(1), '2', C.am, 16, 700, 'start');
        info.innerHTML = `${I('AB')}: ${Ypi} = 2, ${Xpi} = −4 → ${I('m')} = −${fr(2, '(−4)')} = <b>${fr(1, 2)}</b>`;
      } else {
        h = panah(ox, py(4), ox, oy, C.am, 3, '6 5') + panah(ox, oy, px(2), oy, C.am, 3, '6 5');
        h += TT(ox - 9, py(3.4), '4', C.am, 16, 700, 'end') + TT(px(1), oy - 14, '2', C.am, 16);
        info.innerHTML = `${I('PQ')}: ${Ypi} = 4, ${Xpi} = 2 → ${I('m')} = −${fr(4, 2)} = <b>−2</b>`;
      }
      lukisG(tambahG(ctx, svg, h, 'pt'));
    };
    kb.forEach(b => b.onclick = () => tunjuk(b.dataset.k));
    info.innerHTML = MUTED(en ? 'Choose a line to see its intercepts.' : 'Pilih garis untuk lihat pintasannya.');
    cubaG(ctx, [{ l: `${en ? 'Gradient of' : 'Kecerunan'} <i>AB</i> =`, a: 1 / 2 }, { l: '<i>PQ</i> =', a: -2 }]);
  };

  /* ---------- 10.1.3/4 Empat jenis kecerunan + putar garis ---------- */
  L['10.1.3/4'] = ctx => {
    const en = ctx.en, S = satah({ ox: 250, oy: 230, ux: 46, x0: -4, x1: 4, y0: -4, y1: 4, nums: true });
    const NAMA = en ? ['Positive', 'Negative', 'Zero', 'Undefined (∞)'] : ['Positif', 'Negatif', 'Sifar', 'Tidak tertakrif (∞)'];
    const KET = en ? ['inclined to the right', 'inclined to the left', 'parallel to the x-axis', 'parallel to the y-axis'] : ['condong ke kanan', 'condong ke kiri', 'selari dengan paksi-x', 'selari dengan paksi-y'];
    const PRE = [[3, 2], [3, -2], [3, 0], [0, 3]];
    const { w, svg, info } = rajah(ctx, en ? 'Four types of gradient: positive, negative, zero and undefined' : 'Empat jenis kecerunan: positif, negatif, sifar dan tidak tertakrif',
      `<div class="lv-bar">${butang('▦ ' + (en ? '4 types' : '4 jenis'), 'data-m="4"')}${butang('⟳ ' + (en ? 'Rotate the line' : 'Putar garis'), 'data-m="p"')}</div>`, 340);
    let mod = '4', Bp = [3, 2];
    const mb = [...w.querySelectorAll('[data-m]')];
    const KX = s => s.replace('paksi-x', 'paksi-' + it('x')).replace('paksi-y', 'paksi-' + it('y')).replace('x-axis', it('x') + '-axis').replace('y-axis', it('y') + '-axis');
    const idx = (x, y) => x === 0 ? 3 : y === 0 ? 2 : y / x > 0 ? 0 : 1;
    const empat = () => {
      let h = rect('14.0', '14.0', '230.0', '214.0') + rect('256.0', '14.0', '230.0', '214.0') + rect('14.0', '242.0', '230.0', '214.0') + rect('256.0', '242.0', '230.0', '214.0');
      h += ln(50, 190, 210, 60, C.pk, 4) + TT(129, 40, NAMA[0], C.gr, 17) + TT(129, 214, KET[0], MU3, 14);
      h += ln(292, 60, 452, 190, C.pk, 4) + TT(371, 40, NAMA[1], C.gr, 17) + TT(371, 214, KET[1], MU3, 14);
      h += ln(40, 360, 220, 360, C.pk, 4) + TT(129, 268, NAMA[2], C.gr, 17) + TT(129, 442, KET[2], MU3, 14);
      h += ln(371, 290, 371, 430, C.pk, 4) + TT(371, 268, NAMA[3], C.gr, 17) + TT(371, 442, KET[3], MU3, 14);
      [[14, 14], [256, 14], [14, 242], [256, 242]].forEach(([x, y], i) => { h += `<rect class="lv-drag" data-j="${i}" x="${x}" y="${y}" width="230" height="214" rx="18" fill="transparent"/>`; });
      svg.innerHTML = ctx.th(h);
      info.innerHTML = MUTED(en ? 'Tap a box or “Rotate the line” to explore.' : 'Ketik satu kotak atau “Putar garis” untuk meneroka.');
    };
    const putar = () => {
      const [x, y] = Bp, j = idx(x, y);
      let h = S.svg();
      /* garis melalui O dan B, dipanjangkan ke sempadan grid */
      let e1, e2;
      if (x === 0) { e1 = [0, -4]; e2 = [0, 4]; }
      else { const m = y / x, t = Math.min(4 / Math.abs(x || 1e-9), Math.abs(y) ? 4 / Math.abs(y) : 1e9); e1 = [-x * t, -y * t]; e2 = [x * t, y * t]; void m; }
      h += ln(S.px(e1[0]), S.py(e1[1]), S.px(e2[0]), S.py(e2[1]), C.pk, 4);
      const o = [S.px(0), S.py(0)], b = [S.px(x), S.py(y)], c = [b[0], o[1]];
      if (x !== 0 && y !== 0) h += ln(o[0], o[1], c[0], c[1], C.am, 2.5, '7 6') + ln(c[0], c[1], b[0], b[1], C.am, 2.5, '7 6');
      if (x !== 0) h += TT((o[0] + c[0]) / 2, o[1] + (y > 0 ? 22 : -20), nf(x), C.am, 16);
      if (y !== 0) h += TT(c[0] + (x >= 0 ? 10 : -10), (c[1] + b[1]) / 2, nf(y), C.am, 16, 700, x >= 0 ? 'start' : 'end');
      h += TT(24, 16, `${NAMA[j]}`, C.gr, 18, 700, 'start') + TT(24, 36, KX(KET[j]), MU3, 14, 700, 'start');
      h += dot(o[0], o[1], C.tx, 4.5) + drag('B', b[0], b[1], C.pk) + TT(b[0] + 14, b[1] - 14, it('B'), C.pk, 16, 700, 'start');
      svg.innerHTML = ctx.th(h);
      const ab = x === 0 ? '' : ` &nbsp;·&nbsp; |${I('m')}| ${en ? 'larger → steeper' : 'lebih besar → lebih curam'}`;
      info.innerHTML = `${I('m')} = ${fr(en ? 'vertical' : 'mencancang', en ? 'horizontal' : 'mengufuk')} = ${x === 0 ? fr(nf(y), 0) : kira(y, x, en)} → <b>${NAMA[j].replace(' (∞)', '')}</b>${ab}`;
    };
    const draw = () => { mb.forEach(b => b.classList.toggle('on', b.dataset.m === mod)); if (mod === '4') empat(); else putar(); };
    mb.forEach(b => b.onclick = () => { mod = b.dataset.m; draw(); });
    seret(svg, (id, p) => { if (mod !== 'p') return; const q = S.snap(p); if (q[0] === 0 && q[1] === 0) return; if (q[0] === Bp[0] && q[1] === Bp[1]) return; Bp = q; draw(); },
      (p, e) => { if (mod === '4') { const r = e.target.closest('[data-j]'); if (r) { Bp = PRE[+r.dataset.j]; mod = 'p'; draw(); } return null; } const q = S.inv(p.x, p.y); return (Math.abs(q[0]) < 4.6 && Math.abs(q[1]) < 4.6) ? 'B' : null; });
    draw();
  };

  /* ---------- 10.1.3/5 Contoh 8: ketik garis, kenal pasti jenis kecerunan ---------- */
  L['10.1.3/5'] = ctx => {
    const en = ctx.en;
    const G = { EF: [[70.5, 96.2], [132, 188.8]], GH: [[152.5, 350.6], [214, 165.6]], AB: [[267.3, 82.4], [337, 82.4]], PQ: [[398.5, 119.4], [398.5, 281.2]], MN: [[296, 373.8], [419, 304.4]] };
    const B = balut(ctx, '', 400);
    if (!B) return;
    const { w, svg, info } = B;
    const kb = [...w.querySelectorAll('[data-k]')];
    /* kawasan ketik di atas setiap garis */
    svg.insertAdjacentHTML('beforeend', Object.entries(G).map(([k, [a, b]]) => `<line class="lv-drag" data-g="${k}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#000" stroke-opacity="0" stroke-width="24" stroke-linecap="round"/>`).join(''));
    const tunjuk = k => {
      kb.forEach(b => b.classList.toggle('on', b.dataset.k === k));
      let [a, b] = G[k]; if (b[0] < a[0] || (b[0] === a[0] && b[1] > a[1])) [a, b] = [b, a];
      let h = ln(a[0], a[1], b[0], b[1], C.am, 8, null, ' stroke-opacity="0.45"'), t;
      if (a[0] === b[0]) { h += panah(a[0] + 16, b[1], a[0] + 16, a[1], C.am, 2.5, '6 5'); t = en ? 'the line is vertical: horizontal distance = 0' : 'garisnya mencancang: jarak mengufuk = 0'; }
      else if (a[1] === b[1]) { h += panah(a[0], a[1] - 16, b[0], b[1] - 16, C.am, 2.5, '6 5'); t = en ? 'the line is horizontal: vertical distance = 0' : 'garisnya mengufuk: jarak mencancang = 0'; }
      else {
        h += panah(a[0], a[1], b[0], a[1], C.am, 2.5, '6 5') + panah(b[0], a[1], b[0], b[1], C.am, 2.5, '6 5');
        t = b[1] < a[1] ? (en ? 'moving to the right, the line goes <b>up</b>' : 'bergerak ke kanan, garis <b>naik</b>') : (en ? 'moving to the right, the line goes <b>down</b>' : 'bergerak ke kanan, garis <b>turun</b>');
      }
      lukisG(tambahG(ctx, svg, h, 'sg'));
      const hit = svg.querySelectorAll('[data-g]'); hit.forEach(x => svg.appendChild(x));
      info.innerHTML = `${I(k)}: ${t}`;
    };
    kb.forEach(b => b.onclick = () => tunjuk(b.dataset.k));
    svg.addEventListener('click', e => { const g = e.target.closest('[data-g]'); if (g) tunjuk(g.dataset.g); });
    info.innerHTML = MUTED(en ? 'Tap a line: follow it from left to right.' : 'Ketik garis: ikut garis dari kiri ke kanan.');
    /* Cuba dulu: pilih jenis bagi setiap garis */
    const OP = [['', '?'], ['+', '+'], ['-', '−'], ['0', '0'], ['u', '∞']];
    const JW = { EF: '-', GH: '+', MN: '+', AB: '0', PQ: 'u' };
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b><span style="flex-basis:100%;font-weight:600;color:var(--mu)">${en ? '+ positive, − negative, 0 zero, ∞ undefined' : '+ positif, − negatif, 0 sifar, ∞ tidak tertakrif'}</span>${Object.keys(JW).map(k => `<label>${I(k)}<select data-k="${k}" aria-label="${k}" style="min-height:36px;padding:0 4px;border-radius:10px;border:2px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit;font-weight:800">${OP.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`).join('')}<button type="button" class="lv-btn">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    w.appendChild(box);
    const fb = box.querySelector('.lv-fb'), sel = [...box.querySelectorAll('select')];
    box.querySelector('button').onclick = () => {
      let ok = 0; sel.forEach(s => { const b = s.value === JW[s.dataset.k]; s.style.borderColor = ctx.th(b ? C.gr : C.rd); if (b) ok++; });
      if (ok === sel.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); }
      else { fb.className = 'lv-fb no'; fb.textContent = `${ok}/${sel.length} ${en ? 'correct. Try again.' : 'betul. Cuba lagi.'}`; }
    };
  };

  /* ---------- 10.1.3/6 Contoh 9: jarak mengufuk sama, banding jarak mencancang ---------- */
  L['10.1.3/6'] = ctx => {
    const en = ctx.en;
    const G = { MN: [[126.9, 396.9], [188.4, 73.1], C.pk, 135], KL: [[203.8, 373.8], [383.1, 73.1], C.tr, 300], OJ: [[50, 327.5], [408.8, 225.8], C.gr, 330] };
    const B = balut(ctx, `<div class="lv-bar">${butang('▶ ' + (en ? 'Compare' : 'Banding'), 'data-all')}${Object.keys(G).map(k => butang(I(k), `data-k="${k}" style="min-width:48px"`)).join('')}</div>`, 400);
    if (!B) return;
    const { w, svg, info } = B;
    const kb = [...w.querySelectorAll('[data-k]')], RUN = 40;
    svg.insertAdjacentHTML('beforeend', Object.entries(G).map(([k, [a, b]]) => `<line class="lv-drag" data-g="${k}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#000" stroke-opacity="0" stroke-width="24" stroke-linecap="round"/>`).join(''));
    const segi = k => {
      const [a, b, col, x0] = G[k], m = (b[1] - a[1]) / (b[0] - a[0]), y0 = a[1] + m * (x0 - a[0]), y1 = y0 + m * RUN;
      return ln(x0, y0, x0 + RUN, y0, C.am, 3) + ln(x0 + RUN, y0, x0 + RUN, y1, col, 4) + `<polygon points="${fx(x0)},${fx(y0)} ${fx(x0 + RUN)},${fx(y0)} ${fx(x0 + RUN)},${fx(y1)}" fill="${col}" fill-opacity="0.18"/>`;
    };
    const tunjuk = ks => {
      kb.forEach(b => b.classList.toggle('on', ks.length === 1 && b.dataset.k === ks[0]));
      w.querySelector('[data-all]').classList.toggle('on', ks.length > 1);
      lukisG(tambahG(ctx, svg, ks.map(segi).join(''), 'sg'));
      svg.querySelectorAll('[data-g]').forEach(x => svg.appendChild(x));
      info.innerHTML = ks.length > 1 ? (en ? 'Same horizontal distance (amber): the taller the vertical side, the greater the gradient.' : 'Jarak mengufuk sama (jingga): semakin tinggi sisi mencancang, semakin besar kecerunan.')
        : `${I(ks[0])}: ${en ? 'for the same horizontal distance, compare its vertical distance with the other lines.' : 'bagi jarak mengufuk yang sama, banding jarak mencancangnya dengan garis lain.'}`;
    };
    w.querySelector('[data-all]').onclick = () => tunjuk(Object.keys(G));
    kb.forEach(b => b.onclick = () => tunjuk([b.dataset.k]));
    svg.addEventListener('click', e => { const g = e.target.closest('[data-g]'); if (g) tunjuk([g.dataset.g]); });
    info.innerHTML = MUTED(en ? 'Press ▶ Compare: the same horizontal distance on every line.' : 'Tekan ▶ Banding: jarak mengufuk yang sama pada setiap garis.');
    pilih(ctx, [{ l: en ? 'Highest:' : 'Terbesar:', o: ['MN', 'KL', 'OJ'], a: 'MN', f: o => I(o) }, { l: en ? 'Lowest:' : 'Terkecil:', o: ['MN', 'KL', 'OJ'], a: 'OJ', f: o => I(o) }]);
  };

  /* ---------- 10.1.3/7 Contoh 10: Danial berjalan di sepanjang cerun ---------- */
  L['10.1.3/7'] = ctx => {
    const en = ctx.en;
    const B = balut(ctx, `<div class="lv-bar"><label>${en ? 'Danial' : 'Danial'}<input type="range" min="0" max="12" step="1" value="0" data-s></label>${butang('▶ ' + (en ? 'Walk' : 'Jalan'), 'data-go')}</div>`, 410);
    if (!B) return;
    const { w, svg, info } = B;
    const sl = w.querySelector('[data-s]');
    const draw = () => {
      const k = +sl.value, t = k / 12;
      if (!k) { buangG(svg, 'dn'); info.innerHTML = MUTED(en ? 'Move the slider: the ratio stays the same along each slope.' : 'Gerakkan gelangsar: nisbah kekal sama di sepanjang setiap cerun.'); return; }
      const a = [70 + 80 * t, 260 - 200 * t], b = [290 + 170 * t, 260 - 113 * t];
      let h = ln(70, 260, a[0], 260, C.am, 4) + ln(a[0], 260, a[0], a[1], C.am, 3, '6 5') + `<circle cx="${fx(a[0])}" cy="${fx(a[1])}" r="8" fill="${C.am}" stroke="${HALO}" stroke-width="2.5"/>`;
      h += ln(290, 260, b[0], 260, C.am, 4) + ln(b[0], 260, b[0], b[1], C.am, 3, '6 5') + `<circle cx="${fx(b[0])}" cy="${fx(b[1])}" r="8" fill="${C.am}" stroke="${HALO}" stroke-width="2.5"/>`;
      tambahG(ctx, svg, h, 'dn');
      info.innerHTML = `(a) ${fr(3 * k + ' m', k + ' m')} = <b>3</b> &nbsp;·&nbsp; (b) ${fr(2 * k + ' m', 3 * k + ' m')} = <b>${fr(2, 3)}</b>`;
    };
    sl.oninput = draw;
    let id = 0;
    w.querySelector('[data-go]').onclick = () => {
      const me = ++id; sl.value = 0; draw();
      const step = () => { if (me !== id || !live(svg)) return; sl.value = +sl.value + 1; draw(); if (+sl.value < 12) setTimeout(step, 260); };
      setTimeout(step, 260);
    };
    draw();
    cubaG(ctx, [{ l: `(a) ${en ? 'gradient' : 'kecerunan'} =`, a: 3 }, { l: '(b)', a: 2 / 3 }]);
  };

  /* ---------- 10.1.3/8 Contoh 11: langkah demi langkah mencari pintasan ---------- */
  L['10.1.3/8'] = ctx => {
    const en = ctx.en;
    const KAS = {
      a: { S: satah({ ox: 303.8, oy: 127.8, ux: 48.75, uy: 38.889, x0: -5, x1: 3, y0: -7, y1: 2, nums: true, ns: 11 }), m: [-2, 1], tt: [0, -6], ln: [[-4, 2], [0.4, -6.8]], ip: [-3, 0], lt: `${it('P')} (0, −6)`, ml: [-1.6, -3.2, 'end'], il: 'x' },
      b: { S: satah({ ox: 96, oy: 146, ux: 36, uy: 48, x0: -1, x1: 10, y0: -4, y1: 2, nums: true, ns: 11 }), m: [1, 3], tt: [9, 0], ln: [[-1, -10 / 3], [10, 1 / 3]], ip: [0, -3], lt: `${it('Q')} (9, 0)`, ml: [5, -2.0, 'start'], il: 'y' }
    };
    const { w, svg, info } = rajah(ctx, en ? 'Line with gradient −2 through P(0, −6)' : 'Garis dengan kecerunan −2 melalui P(0, −6)',
      `<div class="lv-bar">${butang('(a)', 'data-k="a"')}${butang('(b)', 'data-k="b"')}${butang('▶ ' + (en ? 'Step by step' : 'Langkah demi langkah'), 'data-go')}</div>`, 400);
    let k = 'a', id = 0;
    const kb = [...w.querySelectorAll('[data-k]')];
    const xp = en ? it('x') + '-intercept' : 'pintasan-' + it('x'), yp = en ? it('y') + '-intercept' : 'pintasan-' + it('y');
    const draw = () => {
      id++; kb.forEach(b => b.classList.toggle('on', b.dataset.k === k));
      const K = KAS[k], S = K.S, p = [S.px(K.tt[0]), S.py(K.tt[1])], q = [S.px(K.ip[0]), S.py(K.ip[1])];
      let h = S.svg() + ln(S.px(K.ln[0][0]), S.py(K.ln[0][1]), S.px(K.ln[1][0]), S.py(K.ln[1][1]), C.pk, 3.5);
      h += dot(p[0], p[1]) + TT(p[0] + 10, p[1] + (k === 'b' ? -16 : 0), K.lt, C.tx, 16, 700, k === 'b' ? 'end' : 'start');
      h += dot(q[0], q[1], C.am) + TT(k === 'a' ? q[0] - 10 : q[0] - 10, k === 'a' ? q[1] - 14 : q[1] + 2, K.il === 'x' ? xp : yp, C.am, 16, 700, 'end');
      h += TT(S.px(K.ml[0]), S.py(K.ml[1]), `${it('m')} = ${k === 'a' ? '−2' : '1/3'}`, C.am, 15, 700, K.ml[2]);
      svg.innerHTML = ctx.th(h);
      svg.setAttribute('aria-label', k === 'a' ? (en ? 'Line with gradient −2 through P(0, −6)' : 'Garis dengan kecerunan −2 melalui P(0, −6)') : (en ? 'Line with gradient 1/3 through Q(9, 0)' : 'Garis dengan kecerunan 1/3 melalui Q(9, 0)'));
      const XP = en ? I('x') + '-intercept' : 'pintasan-' + I('x'), YP = en ? I('y') + '-intercept' : 'pintasan-' + I('y');
      info.innerHTML = k === 'a' ? `${XP} = −${fr('(' + YP + ')', I('m'))}` : `${YP} = −${I('m')} × (${XP})`;
    };
    const langkah = () => {
      draw(); const me = id, K = KAS[k], S = K.S;
      /* (a) dari P: 1 unit ke kiri, naik 2 unit; (b) dari Q: 3 unit ke kiri, turun 1 unit */
      const dx = k === 'a' ? -1 : -3, dy = k === 'a' ? 2 : -1, n = 3;
      let x = K.tt[0], y = K.tt[1], i = 0;
      const step = () => {
        if (me !== id || !live(svg)) return;
        const a = [S.px(x), S.py(y)], c = [S.px(x + dx), S.py(y)], b = [S.px(x + dx), S.py(y + dy)];
        const h = ln(a[0], a[1], c[0], c[1], C.am, 3) + ln(c[0], c[1], b[0], b[1], C.gr, 3) + TT((a[0] + c[0]) / 2, a[1] + (dy > 0 ? 14 : -12), Math.abs(dx), C.am, 13) + TT(c[0] + (k === 'a' ? -8 : -8), (c[1] + b[1]) / 2, Math.abs(dy), C.gr, 13, 700, 'end');
        svg.insertAdjacentHTML('beforeend', `<g class="st">${ctx.th(h)}</g>`); lukisG(svg.lastElementChild);
        x += dx; y += dy; i++;
        info.innerHTML = k === 'a'
          ? `${en ? 'Step' : 'Langkah'} ${i}: ${i} ${unit(i, en)} ${en ? 'left' : 'ke kiri'}, ${en ? 'up' : 'naik'} ${2 * i} ${unit(2 * i, en)}${i === n ? ` → ${en ? 'reaches the ' + I('x') + '-axis at' : 'sampai paksi-' + I('x') + ' pada'} (<b>−3</b>, 0)` : ''}`
          : `${en ? 'Step' : 'Langkah'} ${i}: ${3 * i} ${unit(3 * i, en)} ${en ? 'left' : 'ke kiri'}, ${en ? 'down' : 'turun'} ${i} ${unit(i, en)}${i === n ? ` → ${en ? 'reaches the ' + I('y') + '-axis at' : 'sampai paksi-' + I('y') + ' pada'} (0, <b>−3</b>)` : ''}`;
        if (i < n) setTimeout(step, 750);
      };
      setTimeout(step, 200);
    };
    kb.forEach(b => b.onclick = () => { k = b.dataset.k; draw(); });
    w.querySelector('[data-go]').onclick = langkah;
    draw();
    cubaG(ctx, [{ l: `(a) ${en ? I('x') + '-intercept' : 'pintasan-' + I('x')} =`, a: -3 }, { l: `(b) ${en ? I('y') + '-intercept' : 'pintasan-' + I('y')} =`, a: -3, br: 1 }]);
  };

  /* ---------- 10.1.3/9 Contoh 12: seret titik pada garis, nisbah kekal 3 ---------- */
  L['10.1.3/9'] = ctx => {
    const en = ctx.en;
    const B = balut(ctx, `<div class="lv-bar">${butang('▶ ' + (en ? 'Step by step' : 'Langkah demi langkah'), 'data-go')}</div>`, 370);
    if (!B) return;
    const { w, svg, info } = B;
    const ox = 185.7, oy = 108.3, ux = 52.857, uy = 29.167, px = x => ox + x * ux, py = y => oy - y * uy;
    let T = 1, id = 0, mula = false;
    const draw = () => {
      const y0 = py(-9), a = [px(0), y0], c = [px(T), y0], b = [px(T), py(3 * T - 9)];
      if (!mula) { tambahG(ctx, svg, drag('T', b[0], b[1], C.pk, 4.5), 'tt'); info.innerHTML = MUTED(en ? 'Drag the point along the line or press ▶.' : 'Seret titik di sepanjang garis atau tekan ▶.'); return; }
      let h = ln(a[0], a[1], c[0], c[1], C.am, 3, '6 5') + ln(c[0], c[1], b[0], b[1], C.gr, 3, '6 5');
      h += TT((a[0] + c[0]) / 2, y0 + 16, T, C.am, 14) + TT(c[0] + 9, (c[1] + b[1]) / 2, 3 * T, C.gr, 14, 700, 'start');
      h += drag('T', b[0], b[1], C.pk, 4.5);
      tambahG(ctx, svg, h, 'tt');
      info.innerHTML = `${en ? 'From' : 'Dari'} (0, −9): ${fr(en ? 'vertical' : 'mencancang', en ? 'horizontal' : 'mengufuk')} = ${fr(3 * T, T)} = <b>3</b>`
        + (T === 3 ? ` &nbsp;·&nbsp; ${en ? 'the point is on the ' + I('x') + '-axis' : 'titik di atas paksi-' + I('x')}: ${I('v')} = 3` : '');
    };
    seret(svg, (k, p) => { const x = clamp(Math.round((p.x - ox) / ux), 1, 3); if (x === T && mula) return; T = x; mula = true; draw(); });
    w.querySelector('[data-go]').onclick = () => {
      const me = ++id; T = 1; mula = true; draw(); svg.querySelectorAll('g.st').forEach(g => g.remove());
      let i = 0;
      const step = () => {
        if (me !== id || !live(svg)) return;
        const a = [px(i), py(3 * i - 9)], c = [px(i + 1), py(3 * i - 9)], b = [px(i + 1), py(3 * i - 6)];
        svg.insertAdjacentHTML('beforeend', `<g class="st">${ctx.th(ln(a[0], a[1], c[0], c[1], C.am, 3) + ln(c[0], c[1], b[0], b[1], C.gr, 3) + TT(c[0] + 8, (c[1] + b[1]) / 2, '3', C.gr, 13, 700, 'start'))}</g>`);
        lukisG(svg.lastElementChild); i++; T = i; draw();
        if (i < 3) setTimeout(step, 750);
      };
      setTimeout(step, 200);
    };
    draw();
    cubaG(ctx, [{ l: '<i>v</i> =', a: 3 }]);
  };

  /* ---------- 10.1.3/10 Contoh 13: seret bucu ABCD, semak sisi selari ---------- */
  L['10.1.3/10'] = ctx => {
    const en = ctx.en, S = satah({ ox: 420, oy: 205, ux: 40, x0: -9, x1: 1, y0: -4, y1: 3, nums: true });
    const { w, svg, info } = rajah(ctx, en ? 'Quadrilateral ABCD: drag the vertices' : 'Sisi empat ABCD: seret bucu', `<div class="lv-bar">${butang('↻', 'data-r aria-label="reset"')}</div>`, 390);
    const P0 = { A: [-8, -3], B: [-6, 1], C: [-1, 2], D: [-3, -2] }, OFF = { A: [0, 18, 'middle'], B: [-10, -12, 'end'], C: [0, -16, 'middle'], D: [10, 14, 'start'] };
    let P = JSON.parse(JSON.stringify(P0)), ubah = false;
    const m = (a, b) => [P[b][1] - P[a][1], P[b][0] - P[a][0]];
    const sama = (u, v) => u[1] === 0 || v[1] === 0 ? (u[1] === 0 && v[1] === 0) : u[0] * v[1] === v[0] * u[1];
    const draw = () => {
      const q = k => [S.px(P[k][0]), S.py(P[k][1])];
      const s1 = sama(m('A', 'D'), m('B', 'C')), s2 = sama(m('A', 'B'), m('D', 'C'));
      let h = S.svg() + `<polygon points="${['A', 'B', 'C', 'D'].map(k => q(k).map(fx).join(',')).join(' ')}" fill="${C.tr}22" stroke="${C.tr}" stroke-width="3.5"/>`;
      if (ubah) {
        if (s1) h += ln(...q('A'), ...q('D'), C.gr, 5) + ln(...q('B'), ...q('C'), C.gr, 5);
        if (s2) h += ln(...q('A'), ...q('B'), C.am, 5) + ln(...q('D'), ...q('C'), C.am, 5);
      }
      ['A', 'B', 'C', 'D'].forEach(k => { const p = q(k), o = OFF[k]; h += TT(p[0] + o[0], p[1] + o[1], `${it(k)} (${nf(P[k][0])}, ${nf(P[k][1])})`, C.tx, 16, 700, o[2]) + drag(k, p[0], p[1], C.tx); });
      svg.innerHTML = ctx.th(h);
      if (!ubah) { info.innerHTML = MUTED(en ? 'Drag a vertex: parallel sides have equal gradients.' : 'Seret bucu: sisi yang selari mempunyai kecerunan yang sama.'); return; }
      const g = (a, b) => { const [dy, dx] = m(a, b); return dx === 0 ? (en ? 'undef.' : 'tak tertakrif') : frH(dy, dx); };
      const jn = s1 && s2 ? (en ? 'parallelogram' : 'segi empat selari') : s1 || s2 ? 'trapezium' : (en ? 'quadrilateral (no parallel sides)' : 'sisi empat (tiada sisi selari)');
      info.innerHTML = `${I('m')}<sub>${I('AD')}</sub> = ${g('A', 'D')}, ${I('m')}<sub>${I('BC')}</sub> = ${g('B', 'C')} ${s1 ? '✓' : '✗'} &nbsp;·&nbsp; ${I('m')}<sub>${I('AB')}</sub> = ${g('A', 'B')}, ${I('m')}<sub>${I('DC')}</sub> = ${g('D', 'C')} ${s2 ? '✓' : '✗'}<br>→ <b>${jn}</b>`;
    };
    seret(svg, (id, p) => {
      const q = S.snap(p, [-9, 1], [-4, 3]); if (q[0] === P[id][0] && q[1] === P[id][1]) return;
      if (Object.keys(P).some(k => k !== id && P[k][0] === q[0] && P[k][1] === q[1])) return;
      P[id] = q; ubah = true; draw();
    });
    w.querySelector('[data-r]').onclick = () => { P = JSON.parse(JSON.stringify(P0)); ubah = false; draw(); };
    draw();
    pilih(ctx, [{ l: en ? 'Type:' : 'Jenis:', o: en ? ['Parallelogram', 'Trapezium', 'Kite'] : ['Segi empat selari', 'Trapezium', 'Lelayang'], a: en ? 'Parallelogram' : 'Segi empat selari' }]);
  };

  /* ---------- 10.1.3/11 Contoh 13 (sambungan): kecerunan setiap sisi ---------- */
  L['10.1.3/11'] = ctx => {
    const en = ctx.en;
    const SIS = [['1', 'A', 'D'], ['2', 'B', 'C'], ['3', 'D', 'C'], ['4', 'A', 'B']];
    const B = balut(ctx, `<div class="lv-bar">${SIS.map(([n, a, b]) => butang(`${I('m')}<sub>${n}</sub> ${I(a + b)}`, `data-k="${n}"`)).join('')}</div>`, 400);
    if (!B) return;
    const { w, svg, info } = B;
    const P = { A: [-8, -3], B: [-6, 1], C: [-1, 2], D: [-3, -2] }, px = x => 420 + 40 * x, py = y => 205 - 40 * y;
    const kb = [...w.querySelectorAll('[data-k]')];
    const tunjuk = n => {
      kb.forEach(b => b.classList.toggle('on', b.dataset.k === n));
      const [, a, b] = SIS.find(s => s[0] === n), p1 = P[a], p2 = P[b], dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      const A = [px(p1[0]), py(p1[1])], Bq = [px(p2[0]), py(p2[1])], c = [Bq[0], A[1]];
      let h = ln(A[0], A[1], Bq[0], Bq[1], C.am, 8, null, ' stroke-opacity="0.45"') + panah(A[0], A[1], c[0], c[1], C.am, 2.5, '6 5') + panah(c[0], c[1], Bq[0], Bq[1], C.gr, 2.5, '6 5');
      const curam = Math.abs(dy) >= Math.abs(dx);
      h += TT(curam ? (A[0] + c[0]) / 2 : A[0] + (c[0] - A[0]) * 0.7, A[1] + (curam ? -12 : 16), dx, C.am, 15) + TT(c[0] + 9, (c[1] + Bq[1]) / 2, dy, C.gr, 15, 700, 'start');
      lukisG(tambahG(ctx, svg, h, 'sg'));
      info.innerHTML = `${I('m')}<sub>${n}</sub> (${I(a + b)}) = ${fr(`${nf(p2[1])} − ${pn(p1[1])}`, `${nf(p2[0])} − ${pn(p1[0])}`)} = ${kira(dy, dx, en)}`;
    };
    kb.forEach(b => b.onclick = () => tunjuk(b.dataset.k));
    info.innerHTML = MUTED(en ? 'Choose a side to see its vertical and horizontal distances.' : 'Pilih sisi untuk lihat jarak mencancang dan mengufuknya.');
    cubaG(ctx, [{ l: '<i>m</i><sub>1</sub> =', a: 1 / 5 }, { l: '<i>m</i><sub>2</sub> =', a: 1 / 5 }, { l: '<i>m</i><sub>3</sub> =', a: 2, br: 1 }, { l: '<i>m</i><sub>4</sub> =', a: 2 }], { sempit: true });
  };
})();
