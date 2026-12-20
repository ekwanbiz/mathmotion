'use strict';
/* =================== Bab 4 Poligon · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Isi dan ayat slaid kekal; rajah statik
   diganti/ditambah dengan rajah yang boleh dimain. Cetakan kekal statik (slideHTML asal).
   Warna dilukis dalam palet gelap dan ditukar dengan ctx.th() untuk mod cerah / tema bab. */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const C = { tx: '#E6EDF7', mu: '#94A3B8', grid: '#1E2A40', dim: '#334155', tr: '#38BDF8', pa: '#FB923C', pu: '#A78BFA', am: '#FBBF24', gr: '#34D399', pk: '#F472B6', rd: '#F87171' };
  const WARNA = [C.tr, C.pa, C.gr, C.pu, C.pk, C.am, C.rd, C.tr, C.pa, C.gr];
  const NAMA = {
    3: ['Segi tiga', 'Triangle'], 4: ['Sisi empat', 'Quadrilateral'], 5: ['Pentagon', 'Pentagon'], 6: ['Heksagon', 'Hexagon'], 7: ['Heptagon', 'Heptagon'],
    8: ['Oktagon', 'Octagon'], 9: ['Nonagon', 'Nonagon'], 10: ['Dekagon', 'Decagon'], 11: ['Hendekagon', 'Hendecagon'], 12: ['Dodekagon', 'Dodecagon'],
    15: ['Pentadekagon', 'Pentadecagon'], 20: ['Ikosagon', 'Icosagon']
  };
  const nama = (n, en) => NAMA[n] ? NAMA[n][en ? 1 : 0] : (en ? `${n}-sided polygon` : `Poligon ${n} sisi`);
  const f1 = v => Math.round(v * 10) / 10, fx = v => (Math.round(v * 10) / 10).toFixed(1);
  const sudutStr = v => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : String(f1(v)).replace('.', ',')) + '°';
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const regular = (n, cx, cy, r, rot = -90) => Array.from({ length: n }, (_, k) => { const a = rad(rot + 360 * k / n + (n % 2 ? 0 : 180 / n)); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  const pts = P => P.map(p => `${fx(p[0])},${fx(p[1])}`).join(' ');
  const T = (x, y, s, col, size = 18, w = 700, anc = 'middle') => `<text x="${fx(x)}" y="${fx(y)}" fill="${col}" font-family="Inter, sans-serif" font-size="${size}" font-weight="${w}" text-anchor="${anc}" dominant-baseline="middle">${s}</text>`;
  /* lengkok sudut di bucu c dari arah a1 ke a2 (darjah), ikut sapuan terkecil */
  function arc(c, r, a1, a2, fill) {
    let d = ((a2 - a1) % 360 + 360) % 360; let sw = 1; if (d > 180) { d = 360 - d; sw = 0; }
    const p1 = [c[0] + r * Math.cos(rad(a1)), c[1] + r * Math.sin(rad(a1))], p2 = [c[0] + r * Math.cos(rad(sw ? a1 + d : a1 - d)), c[1] + r * Math.sin(rad(sw ? a1 + d : a1 - d))];
    return fill ? `M${fx(c[0])},${fx(c[1])} L${fx(p1[0])},${fx(p1[1])} A${r},${r} 0 0 ${sw} ${fx(p2[0])},${fx(p2[1])} Z` : `M${fx(p1[0])},${fx(p1[1])} A${r},${r} 0 0 ${sw} ${fx(p2[0])},${fx(p2[1])}`;
  }
  const ang = (a, b) => deg(Math.atan2(b[1] - a[1], b[0] - a[0]));
  const midAng = (a1, a2) => { let d = ((a2 - a1) % 360 + 360) % 360; if (d > 180) d -= 360; return a1 + d / 2; };
  const between = (a1, a2) => { let d = Math.abs(((a2 - a1) % 360 + 360) % 360); return d > 180 ? 360 - d : d; };
  const el = (h) => { const t = document.createElement('div'); t.innerHTML = h.trim(); return t.firstElementChild; };
  const svgPt = (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  let seedN = 7; const rnd = () => { seedN = (seedN * 9301 + 49297) % 233280; return seedN / 233280; };

  /* ---------- kotak "Cuba dulu" (contoh) ---------- */
  function cuba(ctx, items, diFig) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${items.map((it, i) => `<label>${it.l}<input data-i="${i}" inputmode="decimal" autocomplete="off" aria-label="${it.l.replace(/<[^>]+>/g, '')}">${it.u || ''}</label>`).join('')}<button type="button" class="lv-btn">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    const tgt = [...ctx.txt.children].find(c => /Penyelesaian|Solution/.test(c.textContent) && c.querySelector('.rv, b') && c.textContent.trim().length < 40) || [...ctx.txt.children].find(c => c.classList.contains('rv') || c.querySelector('.rv'));
    if (diFig) { ctx.fig.appendChild(box); const sv = ctx.fig.querySelector('svg.sl-svg'); if (sv) sv.style.maxHeight = '40vh'; }
    else if (tgt) ctx.txt.insertBefore(box, tgt); else ctx.txt.appendChild(box);
    const inp = [...box.querySelectorAll('input')], fb = box.querySelector('.lv-fb'), btn = box.querySelector('button');
    let cubaan = 0;
    const semak = () => {
      let ok = 0;
      inp.forEach((x, i) => { const v = parseFloat(String(x.value).replace(',', '.').replace(/[^\d.\-]/g, '')); const b = Math.abs(v - items[i].a) < 0.05; x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++; });
      cubaan++;
      if (ok === inp.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = (inp.length > 1 ? `${ok}/${inp.length} ${en ? 'correct. ' : 'betul. '}` : '') + (en ? 'Try again.' : 'Cuba lagi.');
        if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => ctx.revealAll(); box.appendChild(s); }
      }
    };
    btn.onclick = semak; inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
  }

  /* ---------- 4.1/1 Penjelajah poligon sekata & tak sekata ---------- */
  L['4.1/1'] = ctx => {
    const en = ctx.en, col = C.tr;
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 380" role="img" aria-label="${en ? 'Polygon explorer' : 'Penjelajah poligon'}"></svg>
      <div class="lv-bar"><label>${en ? 'Sides' : 'Bilangan sisi'} <input type="range" min="3" max="10" value="5"></label><span class="lv-n">5</span></div>
      <div class="lv-bar"><button type="button" class="lv-btn on" data-m="s">${en ? 'Regular' : 'Sekata'}</button><button type="button" class="lv-btn" data-m="t">${en ? 'Irregular' : 'Tak sekata'}</button><button type="button" class="lv-btn" data-r hidden>${en ? '↻ Another shape' : '↻ Bentuk lain'}</button></div>
      <p class="lv-info"></p></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), rg = w.querySelector('input'), nOut = w.querySelector('.lv-n'), info = w.querySelector('.lv-info'), rb = w.querySelector('[data-r]');
    let mode = 's', jitter = [];
    const newJ = n => { jitter = Array.from({ length: n }, () => [0.62 + rnd() * 0.45, (rnd() - 0.5) * 0.55]); };
    const draw = () => {
      const n = +rg.value; nOut.textContent = n; if (jitter.length !== n) newJ(n);
      let P = regular(n, 250, 185, 150);
      if (mode === 't') P = P.map((p, k) => { const a0 = Math.atan2(p[1] - 185, p[0] - 250) + jitter[k][1] * (2 * Math.PI / n); const r = 150 * jitter[k][0]; return [250 + r * Math.cos(a0), 185 + r * Math.sin(a0)]; });
      let h = `<polygon points="${pts(P)}" fill="${col}2E" stroke="${col}" stroke-width="4" stroke-linejoin="round"/>`;
      if (mode === 's') {
        const tick = Math.min(3, 1 + (n > 6 ? 0 : 0));
        P.forEach((p, k) => {
          const q = P[(k + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], a = Math.atan2(q[1] - p[1], q[0] - p[0]), nx = -Math.sin(a), ny = Math.cos(a);
          for (let t = 0; t < tick; t++) { const o = (t - (tick - 1) / 2) * 6, cx = m[0] + Math.cos(a) * o, cy = m[1] + Math.sin(a) * o; h += `<line x1="${fx(cx + nx * 8)}" y1="${fx(cy + ny * 8)}" x2="${fx(cx - nx * 8)}" y2="${fx(cy - ny * 8)}" stroke="${C.tx}" stroke-width="2.5"/>`; }
          const pr = P[(k + n - 1) % n]; h += `<path d="${arc(p, 22, ang(p, pr), ang(p, q))}" fill="none" stroke="${C.am}" stroke-width="3"/>`;
        });
      } else {
        P.forEach((p, k) => { const q = P[(k + 1) % n], pr = P[(k + n - 1) % n]; h += `<path d="${arc(p, 20, ang(p, pr), ang(p, q))}" fill="none" stroke="${WARNA[k]}" stroke-width="3"/>`; });
      }
      P.forEach(p => { h += `<circle cx="${fx(p[0])}" cy="${fx(p[1])}" r="5" fill="${C.tx}"/>`; });
      h += T(250, 362, `${nama(n, en)}${mode === 's' ? (en ? ' (regular)' : ' sekata') : (en ? ' (irregular)' : ' tak sekata')}`, mode === 's' ? col : C.pa, 22, 800);
      svg.innerHTML = ctx.th(h);
      info.innerHTML = mode === 's'
        ? (en ? `All <b>${n} sides</b> are equal and all <b>${n} interior angles</b> are equal.` : `Semua <b>${n} sisi</b> sama panjang dan semua <b>${n} sudut pedalaman</b> sama saiz.`)
        : (en ? `The sides are <b>not all equal</b>, so it is an irregular polygon.` : `Sisi-sisinya <b>tidak semua sama panjang</b>, maka poligon ini tak sekata.`);
      rb.hidden = mode !== 't';
    };
    rg.oninput = draw;
    w.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; w.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    rb.onclick = () => { newJ(+rg.value); draw(); };
    draw();
  };

  /* ---------- 4.1/2 Teka: sekata atau tak sekata ---------- */
  L['4.1/2'] = ctx => {
    const en = ctx.en, jaw = ['t', 't', 's', 's', 't', 's'];
    const w = el(`<div class="lv"><div class="lv-chips">${jaw.map((_, i) => `<button type="button" class="lv-chip" data-i="${i}" data-v="">(${'abcdef'[i]})<br>?</button>`).join('')}</div>
      <div class="lv-bar"><button type="button" class="lv-btn" data-k>${en ? 'Check my answers' : 'Semak jawapan saya'}</button><span class="lv-fb" aria-live="polite"></span></div>
      <p class="lv-info" style="font-weight:600;color:var(--mu)">${en ? 'Tap each letter: ? → Regular → Irregular' : 'Ketik setiap huruf: ? → Sekata → Tak sekata'}</p></div>`);
    ctx.fig.appendChild(w); const sv = ctx.fig.querySelector('svg.sl-svg'); if (sv) sv.style.maxHeight = '44vh';
    const chips = [...w.querySelectorAll('.lv-chip')], fb = w.querySelector('.lv-fb');
    const lbl = v => v === 's' ? (en ? 'Regular' : 'Sekata') : v === 't' ? (en ? 'Irregular' : 'Tak sekata') : '?';
    chips.forEach(c => c.onclick = () => { const v = c.dataset.v === '' ? 's' : c.dataset.v === 's' ? 't' : ''; c.dataset.v = v; c.className = 'lv-chip' + (v ? ' ' + v : ''); c.innerHTML = `(${'abcdef'[+c.dataset.i]})<br>${lbl(v)}`; fb.textContent = ''; });
    w.querySelector('[data-k]').onclick = () => {
      let ok = 0; chips.forEach((c, i) => { const b = c.dataset.v === jaw[i]; c.classList.toggle('ok', b); c.classList.toggle('no', !b); if (b) ok++; });
      fb.className = 'lv-fb ' + (ok === 6 ? 'ok' : 'no'); fb.textContent = ok === 6 ? (en ? '6/6 Excellent! 🎉' : '6/6 Hebat! 🎉') : `${ok}/6`;
      if (ok === 6) ctx.revealAll();
    };
  };

  /* ---------- 4.1/3 Paksi simetri ---------- */
  L['4.1/3'] = ctx => {
    const en = ctx.en, col = C.tr;
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 400" role="img" aria-label="${en ? 'Axes of symmetry' : 'Paksi simetri'}"></svg>
      <div class="lv-bar"><label>${en ? 'Sides' : 'Bilangan sisi'} <input type="range" min="3" max="10" value="5"></label><span class="lv-n">5</span></div>
      <div class="lv-bar"><button type="button" class="lv-btn" data-a="1">${en ? '+ Next axis' : '+ Paksi seterusnya'}</button><button type="button" class="lv-btn" data-a="all">${en ? 'All' : 'Semua'}</button><button type="button" class="lv-btn" data-a="0">${en ? 'Clear' : 'Padam'}</button></div>
      <p class="lv-info"></p></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), rg = w.querySelector('input'), nOut = w.querySelector('.lv-n'), info = w.querySelector('.lv-info');
    let k = 0;
    const draw = () => {
      const n = +rg.value; nOut.textContent = n; const cx = 250, cy = 200, R = 160; const P = regular(n, cx, cy, R);
      let h = `<polygon points="${pts(P)}" fill="${col}2E" stroke="${col}" stroke-width="4" stroke-linejoin="round"/>`;
      // paksi: melalui bucu k (atau titik tengah sisi) dan pusat
      for (let i = 0; i < k; i++) {
        const base = Math.atan2(P[0][1] - cy, P[0][0] - cx) + i * Math.PI / n, r = R + 26;
        h += `<line x1="${fx(cx + r * Math.cos(base))}" y1="${fx(cy + r * Math.sin(base))}" x2="${fx(cx - r * Math.cos(base))}" y2="${fx(cy - r * Math.sin(base))}" stroke="${WARNA[(i + 5) % WARNA.length]}" stroke-width="3" stroke-dasharray="10 7" stroke-linecap="round"/>`;
      }
      h += `<circle cx="${cx}" cy="${cy}" r="4" fill="${C.tx}"/>`;
      svg.innerHTML = ctx.th(h);
      info.innerHTML = en ? `${nama(n, true)} (regular): <b>${k} / ${n}</b> axes of symmetry` : `${nama(n, false)} sekata: <b>${k} / ${n}</b> paksi simetri`;
    };
    rg.oninput = () => { k = 0; draw(); };
    w.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const n = +rg.value, a = b.dataset.a; k = a === 'all' ? n : a === '0' ? 0 : Math.min(n, k + 1); draw(); });
    draw();
  };

  /* ---------- 4.1/4–6 Pembinaan: lengkok dan garis "dilukis" bila langkah dipapar ---------- */
  function lukisAnim(ctx) {
    const en = ctx.en, svg = ctx.fig.querySelector('svg'); if (!svg) return;
    const bentuk = g => [...(g.matches && g.matches('path,line,circle,polyline,polygon') ? [g] : []), ...g.querySelectorAll('path,line,circle,polyline,polygon')];
    const anim = (list, texts, tunda) => {
      list.forEach((s, i) => {
        let len = 0; try { len = s.getTotalLength(); } catch (e) { return; }
        const st = s.getAttribute('stroke'); if (!len || !st || st === 'none') return;
        s.style.transition = 'none'; s.style.strokeDasharray = len; s.style.strokeDashoffset = len; s.getBoundingClientRect();
        const d = tunda + i * 120; s.style.transition = `stroke-dashoffset 900ms ease ${d}ms`; s.style.strokeDashoffset = 0;
        setTimeout(() => { s.style.strokeDasharray = ''; s.style.strokeDashoffset = ''; s.style.transition = ''; }, d + 960);
      });
      texts.forEach(t => { t.style.transition = 'none'; t.style.opacity = 0; t.getBoundingClientRect(); t.style.transition = `opacity 400ms ease ${tunda + 600}ms`; t.style.opacity = 1; });
    };
    const lukis = (g, tunda = 0) => anim(bentuk(g), [...g.querySelectorAll('text')], tunda);
    const rvs = [...svg.querySelectorAll('.rv')];
    const ob = new MutationObserver(ms => ms.forEach(m => { const g = m.target; if (m.oldValue && /\bhid\b/.test(m.oldValue) && !g.classList.contains('hid')) lukis(g); }));
    rvs.forEach(g => ob.observe(g, { attributes: true, attributeFilter: ['class'], attributeOldValue: true }));
    const bar = el(`<div class="lv lv-bar lv-ov"><button type="button" class="lv-btn">${en ? '↻ Replay drawing' : '↻ Ulang lukisan'}</button></div>`);
    ctx.fig.appendChild(bar);
    bar.querySelector('button').onclick = () => {
      anim(bentuk(svg).filter(s => !s.closest('.rv')), [], 0);
      let t = 700; rvs.filter(g => !g.classList.contains('hid')).forEach(g => { lukis(g, t); t += 800; });
    };
  }
  L['4.1/4'] = L['4.1/5'] = L['4.1/6'] = lukisAnim;

  /* ---------- 4.2/1 Seret bucu segi tiga: sudut pedalaman & peluaran ---------- */
  L['4.2/1'] = ctx => {
    const en = ctx.en;
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 400" role="img" aria-label="${en ? 'Drag the vertices of the triangle' : 'Seret bucu segi tiga'}"></svg><p class="lv-info"></p>
      <p class="lv-info" style="font-weight:600;color:var(--mu)">${en ? 'Drag the dots to change the triangle.' : 'Seret titik bucu untuk mengubah segi tiga.'}</p></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), info = w.querySelector('.lv-info');
    const V = [[150, 300], [370, 300], [210, 120]], IN = ['a', 'b', 'c'], OUT = ['x', 'y', 'z'];
    let drag = -1;
    const draw = () => {
      const intA = V.map((p, i) => between(ang(p, V[(i + 2) % 3]), ang(p, V[(i + 1) % 3])));
      const a0 = Math.round(intA[0]), a1 = Math.round(intA[1]), a2 = 180 - a0 - a1, ints = [a0, a1, a2];
      let h = '';
      V.forEach((p, i) => { const pr = V[(i + 2) % 3], ex = [p[0] + (p[0] - pr[0]), p[1] + (p[1] - pr[1])], d = Math.hypot(ex[0] - p[0], ex[1] - p[1]), e2 = [p[0] + (ex[0] - p[0]) / d * 80, p[1] + (ex[1] - p[1]) / d * 80]; h += `<line x1="${fx(p[0])}" y1="${fx(p[1])}" x2="${fx(e2[0])}" y2="${fx(e2[1])}" stroke="${C.mu}" stroke-width="2.5" stroke-dasharray="7 5"/>`; });
      h += `<polygon points="${pts(V)}" fill="${C.tr}22" stroke="${C.tr}" stroke-width="4" stroke-linejoin="round"/>`;
      V.forEach((p, i) => {
        const pr = V[(i + 2) % 3], nx = V[(i + 1) % 3], aPr = ang(p, pr), aNx = ang(p, nx), aEx = ang(pr, p);
        h += `<path d="${arc(p, 30, aPr, aNx, true)}" fill="${C.am}40" stroke="${C.am}" stroke-width="2.5"/>`;
        h += `<path d="${arc(p, 44, aEx, aNx, true)}" fill="${C.pk}33" stroke="${C.pk}" stroke-width="2.5"/>`;
        const mi = rad(midAng(aPr, aNx)), me = rad(midAng(aEx, aNx));
        h += T(p[0] + 52 * Math.cos(mi), p[1] + 52 * Math.sin(mi), `${IN[i]} = ${ints[i]}°`, C.am, 15, 800);
        h += T(p[0] + 72 * Math.cos(me), p[1] + 72 * Math.sin(me), `${OUT[i]} = ${180 - ints[i]}°`, C.pk, 15, 800);
      });
      V.forEach((p, i) => { h += `<circle class="lv-drag" data-v="${i}" cx="${fx(p[0])}" cy="${fx(p[1])}" r="13" fill="${C.tr}" stroke="${C.tx}" stroke-width="3"/>`; });
      svg.innerHTML = ctx.th(h);
      info.innerHTML = en ? `a + x = ${ints[0]}° + ${180 - ints[0]}° = <b>180°</b> &nbsp;·&nbsp; a + b + c = <b>180°</b> &nbsp;·&nbsp; x + y + z = <b>360°</b>`
        : `a + x = ${ints[0]}° + ${180 - ints[0]}° = <b>180°</b> &nbsp;·&nbsp; a + b + c = <b>180°</b> &nbsp;·&nbsp; x + y + z = <b>360°</b>`;
    };
    const area = Q => Math.abs((Q[1][0] - Q[0][0]) * (Q[2][1] - Q[0][1]) - (Q[2][0] - Q[0][0]) * (Q[1][1] - Q[0][1])) / 2;
    svg.addEventListener('pointerdown', e => { const c = e.target.closest('[data-v]'); if (!c) return; drag = +c.dataset.v; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
    svg.addEventListener('pointermove', e => {
      if (drag < 0) return; const p = svgPt(svg, e), q = [Math.max(70, Math.min(430, p.x)), Math.max(70, Math.min(330, p.y))];
      const Q = V.map((v, i) => i === drag ? q : v); if (area(Q) < 3500) return;
      const ok = Q.every((v, i) => { const t = between(ang(v, Q[(i + 2) % 3]), ang(v, Q[(i + 1) % 3])); return t > 12; }); if (!ok) return;
      V[drag] = q; draw();
    });
    const up = () => { drag = -1; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    draw();
  };

  /* ---------- Pembahagian poligon kepada segi tiga (4.2/2, 4.2/3) ---------- */
  function segitiga(ctx, n0, nMax) {
    const en = ctx.en, col = C.tr;
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 380" role="img" aria-label="${en ? 'Polygon divided into triangles' : 'Poligon dibahagi kepada segi tiga'}"></svg>
      <div class="lv-bar"><label>n <input type="range" min="3" max="${nMax}" value="${n0}"></label><span class="lv-n">${n0}</span><button type="button" class="lv-btn" data-p>${en ? '▶ Draw diagonals' : '▶ Lukis pepenjuru'}</button></div>
      <p class="lv-info"></p></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), rg = w.querySelector('input'), nOut = w.querySelector('.lv-n'), info = w.querySelector('.lv-info');
    let shown = 999, timer = null;
    const draw = () => {
      const n = +rg.value; nOut.textContent = n; const P = regular(n, 250, 182, 160, -90 - 180 / n * (n % 2 ? 0 : 1)); const t = n - 2, k = Math.min(shown, t);
      let h = '';
      for (let i = 0; i < k; i++) h += `<polygon points="${pts([P[0], P[i + 1], P[i + 2]])}" fill="${WARNA[i % WARNA.length]}38" stroke="none"/>`;
      for (let i = 2; i < n - 1; i++) if (i - 1 <= k) h += `<line x1="${fx(P[0][0])}" y1="${fx(P[0][1])}" x2="${fx(P[i][0])}" y2="${fx(P[i][1])}" stroke="${C.am}" stroke-width="2.5"/>`;
      h += `<polygon points="${pts(P)}" fill="none" stroke="${col}" stroke-width="4" stroke-linejoin="round"/>`;
      h += `<circle cx="${fx(P[0][0])}" cy="${fx(P[0][1])}" r="7" fill="${C.am}"/>`;
      if (n <= 12) for (let i = 0; i < k; i++) { const g = [(P[0][0] + P[i + 1][0] + P[i + 2][0]) / 3, (P[0][1] + P[i + 1][1] + P[i + 2][1]) / 3]; h += T(g[0], g[1], i + 1, C.tx, 15, 800); }
      h += T(250, 365, nama(n, en), col, 20, 800);
      svg.innerHTML = ctx.th(h);
      info.innerHTML = en ? `${n} sides → <b>${n} − 2 = ${t}</b> triangles → sum of interior angles = (${n} − 2) × 180° = <b>${t * 180}°</b>`
        : `${n} sisi → <b>${n} − 2 = ${t}</b> segi tiga → hasil tambah sudut pedalaman = (${n} − 2) × 180° = <b>${t * 180}°</b>`;
    };
    rg.oninput = () => { clearInterval(timer); shown = 999; draw(); };
    w.querySelector('[data-p]').onclick = () => { clearInterval(timer); shown = 0; draw(); timer = setInterval(() => { shown++; draw(); if (shown >= +rg.value - 2) clearInterval(timer); }, Math.max(150, 700 - +rg.value * 25)); };
    draw();
  }
  L['4.2/2'] = ctx => segitiga(ctx, 6, 12);
  L['4.2/3'] = ctx => { segitiga(ctx, 15, 20); cuba(ctx, [{ l: '(a)', a: 13 }, { l: '(b)', a: 18 }]); };

  /* ---------- 4.2/5 Sudut peluaran bercantum menjadi 360° ---------- */
  L['4.2/5'] = ctx => {
    const en = ctx.en;
    const w = el(`<div class="lv"><svg class="lv-svg" style="max-height:44vh" viewBox="0 0 500 400" role="img" aria-label="${en ? 'Exterior angles join to form 360 degrees' : 'Sudut peluaran bercantum membentuk 360 darjah'}"></svg>
      <div class="lv-bar"><label>${en ? 'Shrink' : 'Kecutkan'} <input type="range" min="0" max="100" value="0" data-k></label><button type="button" class="lv-btn" data-p>▶</button></div>
      <div class="lv-bar"><label>n <input type="range" min="3" max="8" value="6" data-n></label><span class="lv-n">6</span><button type="button" class="lv-btn" data-r>${en ? '↻ Another shape' : '↻ Bentuk lain'}</button></div>
      <p class="lv-info"></p></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), rk = w.querySelector('[data-k]'), rn = w.querySelector('[data-n]'), nOut = w.querySelector('.lv-n'), info = w.querySelector('.lv-info');
    let base = [], timer = null;
    const bentuk = n => { const a = Array.from({ length: n }, (_, i) => 360 * i / n + (rnd() - 0.5) * (200 / n)).sort((x, y) => x - y); base = a.map(t => { const r = 120 * (0.78 + rnd() * 0.3); return [r * Math.cos(rad(t - 90)), r * Math.sin(rad(t - 90))]; }); };
    const draw = () => {
      const n = base.length, s = 1 - +rk.value / 100 * 0.985, cx = 250, cy = 190;
      const P = base.map(p => [cx + p[0] * s, cy + p[1] * s]);
      const dirs = P.map((p, i) => ang(P[(i + n - 1) % n], p));
      const ex = dirs.map((d, i) => { let t = ((dirs[(i + 1) % n] - d) % 360 + 360) % 360; if (t > 180) t -= 360; return Math.abs(t); });
      const rnd2 = ex.map(Math.round); rnd2[n - 1] = 360 - rnd2.slice(0, n - 1).reduce((a, b) => a + b, 0);
      let h = `<polygon points="${pts(P)}" fill="${C.tr}22" stroke="${C.tr}" stroke-width="3.5" stroke-linejoin="round"/>`;
      const R = 54;
      P.forEach((p, i) => {
        const d1 = dirs[i], d2 = dirs[(i + 1) % n], e2 = [p[0] + Math.cos(rad(d1)) * (R + 14), p[1] + Math.sin(rad(d1)) * (R + 14)];
        h += `<line x1="${fx(p[0])}" y1="${fx(p[1])}" x2="${fx(e2[0])}" y2="${fx(e2[1])}" stroke="${C.mu}" stroke-width="2" stroke-dasharray="6 4"/>`;
        h += `<path d="${arc(p, R, d1, d2, true)}" fill="${WARNA[i]}66" stroke="${WARNA[i]}" stroke-width="2"/>`;
        const m = rad(midAng(d1, d2)); h += T(p[0] + (R + 18) * Math.cos(m), p[1] + (R + 18) * Math.sin(m), rnd2[i] + '°', WARNA[i], 14, 800);
      });
      svg.innerHTML = ctx.th(h);
      info.innerHTML = `${rnd2.join('° + ')}° = <b>360°</b>`;
    };
    const baru = () => { clearInterval(timer); bentuk(+rn.value); nOut.textContent = rn.value; draw(); };
    rk.oninput = () => { clearInterval(timer); draw(); };
    rn.oninput = baru; w.querySelector('[data-r]').onclick = baru;
    w.querySelector('[data-p]').onclick = () => { clearInterval(timer); let v = +rk.value >= 100 ? 0 : +rk.value; timer = setInterval(() => { v = Math.min(100, v + 2); rk.value = v; draw(); if (v >= 100) clearInterval(timer); }, 40); };
    bentuk(6); draw();
  };

  /* ---------- 4.2/7 Kalkulator poligon sekata ---------- */
  L['4.2/7'] = ctx => {
    const en = ctx.en, col = C.pu, fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 300" role="img" aria-label="${en ? 'Regular polygon' : 'Poligon sekata'}"></svg>
      <div class="lv-bar"><label>${en ? 'Number of sides, n' : 'Bilangan sisi, n'} <input type="range" min="3" max="20" value="8"></label><span class="lv-n">8</span></div>
      <div class="lv-info" style="display:grid;gap:6px;text-align:left;font-weight:600"></div></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w); ctx.fig.style.alignSelf = 'center';
    const svg = w.querySelector('svg'), rg = w.querySelector('input'), nOut = w.querySelector('.lv-n'), info = w.querySelector('.lv-info');
    const draw = () => {
      const n = +rg.value; nOut.textContent = n; const P = regular(n, 250, 140, 115), J = (n - 2) * 180, D = J / n, E = 360 / n;
      let h = `<polygon points="${pts(P)}" fill="${col}2E" stroke="${col}" stroke-width="4" stroke-linejoin="round"/>`;
      if (n <= 12) { const p = P[1], pr = P[0], q = P[2]; h += `<path d="${arc(p, 26, ang(p, pr), ang(p, q), true)}" fill="${C.am}55" stroke="${C.am}" stroke-width="2"/>`; const ex = [p[0] + (p[0] - pr[0]) * .5, p[1] + (p[1] - pr[1]) * .5]; h += `<line x1="${fx(p[0])}" y1="${fx(p[1])}" x2="${fx(ex[0])}" y2="${fx(ex[1])}" stroke="${C.mu}" stroke-width="2" stroke-dasharray="6 4"/><path d="${arc(p, 34, ang(pr, p), ang(p, q), true)}" fill="${C.pk}44" stroke="${C.pk}" stroke-width="2"/>`; }
      h += T(250, 285, nama(n, en) + (en ? ' (regular)' : ' sekata'), col, 20, 800);
      svg.innerHTML = ctx.th(h);
      info.innerHTML = `<div>${en ? 'Sum of interior angles' : 'Jumlah sudut pedalaman'} = (${n} − 2) × 180° = <b>${J}°</b></div>
        <div>${en ? 'Interior angle' : 'Sudut pedalaman'} = ${fr(J + '°', n)} = <b style="color:${ctx.th(C.am)}">${sudutStr(D)}</b></div>
        <div>${en ? 'Exterior angle' : 'Sudut peluaran'} = ${fr('360°', n)} = <b style="color:${ctx.th(C.pk)}">${sudutStr(E)}</b> &nbsp;(${sudutStr(D)} + ${sudutStr(E)} = 180°)</div>`;
    };
    rg.oninput = draw; draw();
  };

  /* ---------- Contoh: Cuba dulu ---------- */
  L['4.2/4'] = ctx => cuba(ctx, [{ l: '(a) x =', a: 150, u: '°' }, { l: '(b) x =', a: 85, u: '°' }], true);
  L['4.2/6'] = ctx => cuba(ctx, [{ l: '(a) x =', a: 85, u: '°' }, { l: '(b) x =', a: 36, u: '°' }], true);
  L['4.2/8'] = ctx => cuba(ctx, [{ l: ctx.en ? 'Interior angle =' : 'Sudut pedalaman =', a: 135, u: '°' }]);
  L['4.2/9'] = ctx => cuba(ctx, [{ l: 'b =', a: 60, u: '°' }], true);
  L['4.2/10'] = ctx => cuba(ctx, [{ l: ctx.en ? 'Exterior angle =' : 'Sudut peluaran =', a: 36, u: '°' }]);
  L['4.2/11'] = ctx => cuba(ctx, [{ l: '(a) n =', a: 6 }, { l: '(b) n =', a: 18 }]);
  L['4.2/12'] = ctx => cuba(ctx, [{ l: '(a) y =', a: 120, u: '°' }, { l: ctx.en ? '(b) difference =' : '(b) perbezaan =', a: 60, u: '°' }], true);
})();
