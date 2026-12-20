'use strict';
/* =================== Bab 2 Pemfaktoran dan Pecahan Algebra · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Teks slaid tidak diubah. Rajah asal dikekalkan
   (viewBox dipadatkan sahaja) dan diberi interaksi: kotak luas boleh diketik / diuji dengan nombor,
   rajah pendaraban silang boleh dicuba dengan pasangan faktor lain, dan kotak "Cuba dulu" (pilihan jawapan)
   pada setiap slaid contoh. Warna dilukis dalam palet gelap dan ditukar dengan ctx.th(). */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, fx, T, el } = window.TMLV;

  /* ---------- gaya tambahan (khusus bab ini) ---------- */
  if (!document.getElementById('lv-pf-css')) {
    const st = document.createElement('style'); st.id = 'lv-pf-css';
    st.textContent = `.lvp-tabs{display:inline-flex;flex-wrap:wrap;gap:4px}
.lvp-tabs .lv-chip{min-height:34px;padding:0 9px;font-size:.92em}
.lvp-tabs .lv-chip.cur{border-color:var(--c);box-shadow:inset 0 -3px 0 var(--c)}
.lvp-o{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.lvp-o .lv-chip{min-height:40px;padding:3px 11px;font-weight:700;font-size:.98em;line-height:1.2}
.lvp-o .lv-chip.sel{border-color:var(--c);background:color-mix(in srgb,var(--c) 16%,transparent)}
.lvp-o .lv-chip[disabled]{cursor:default;opacity:.75}
.lvp-o .lvp-l{font-weight:800;color:var(--c)}
.lvp-o .lv-chip:has(.fr){font-size:1.12em;padding:4px 12px}
.lv-pilih.kecil{padding:4px 10px}.lv-pilih.kecil .lv-chip{min-height:34px}
.lv-cuba .lv-btn{min-height:36px}
.lvx{transition:opacity .4s}.lvx.on{text-decoration:line-through;text-decoration-thickness:3px;text-decoration-color:var(--rd);opacity:.55}
.lv-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;justify-content:center}
.lv-row>b{width:100%;text-align:center;color:var(--mu)}
.lv-row .lv-chip{min-width:2.8em;font-size:1em}
.lv svg [data-k]{cursor:pointer}
`;
    document.head.appendChild(st);
  }

  /* ---------- pembantu teks matematik ---------- */
  const M = s => s.replace(/[a-z]/g, '<i>$&</i>');                       // huruf -> <i>
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const neg = v => (v < 0 ? '−' + Math.abs(v) : String(v));
  const tsp = v => `<tspan font-style="italic">${v}</tspan>`;
  /* sebutan pekali × pemboleh ubah, cth. 2x, −x, −5m (svg: tspan; html: <i>) */
  const sbt = (k, v, svg) => { const vv = svg ? tsp(v) : `<i>${v}</i>`; return k === 1 ? vv : k === -1 ? '−' + vv : neg(k) + vv; };
  const nb = v => (v > 0 ? '+' + v : '−' + Math.abs(v));               // +2, −5
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const sorot = (e, on) => { e.style.fill = on ? e.getAttribute('stroke') : ''; e.style.fillOpacity = on ? '.45' : ''; e.style.strokeWidth = on ? '6' : ''; };

  function letak(ctx, box, diFig, svgMax) {
    if (diFig) {
      ctx.fig.appendChild(box);
      const sv = ctx.fig.querySelector('svg'); if (sv && svgMax) sv.style.maxHeight = svgMax;
      return;
    }
    const tgt = [...ctx.txt.children].find(c => /Penyelesaian|Solution/.test(c.textContent) && c.querySelector('b') && c.textContent.trim().length < 40)
      || [...ctx.txt.children].find(c => c.classList.contains('rv') || c.querySelector('.rv'));
    if (tgt) ctx.txt.insertBefore(box, tgt); else ctx.txt.appendChild(box);
  }

  /* ---------- Cuba dulu: pilih jawapan A/B/C (jawapan betul TEPAT dari slaid) ----------
     parts: [{ l:'(a)', o:[betul, pengganggu1, pengganggu2] }]  (pilihan pertama = betul; susunan diputar) */
  function pilih(ctx, parts, diFig, svgMax, kecil) {
    const en = ctx.en;
    const Q = parts.map((p, i) => { const r = i % 3; const o = p.o.map((h, k) => ({ h, ok: k === 0 })); return { l: p.l, o: o.slice(r).concat(o.slice(0, r)), done: false }; });
    const box = el(`<div class="lv lv-cuba lv-pilih" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>
      ${Q.length > 1 ? `<span class="lvp-tabs">${Q.map((q, i) => `<button type="button" class="lv-chip" data-t="${i}">${q.l}</button>`).join('')}</span>` : ''}
      <span class="lvp-o"></span><span class="lv-fb" aria-live="polite"></span></div>`);
    if (kecil) box.classList.add('kecil');
    letak(ctx, box, diFig, svgMax);
    const tabs = [...box.querySelectorAll('[data-t]')], ob = box.querySelector('.lvp-o'), fb = box.querySelector('.lv-fb');
    let cur = 0, salah = 0;
    const tunjuk = () => {
      if (box.querySelector('.lv-show')) return;
      const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`);
      s.onclick = () => ctx.revealAll(); box.appendChild(s);
    };
    const papar = () => {
      const q = Q[cur];
      tabs.forEach((t, i) => t.classList.toggle('cur', i === cur));
      ob.innerHTML = (Q.length > 1 ? '' : `<span class="lvp-l">${q.l}</span>`) + q.o.map((o, k) => `<button type="button" class="lv-chip${q.done && o.ok ? ' ok' : ''}" data-k="${k}"${q.done ? ' disabled' : ''}>${o.h}</button>`).join('');
      ob.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
        const o = q.o[+b.dataset.k];
        if (o.ok) {
          q.done = true; b.classList.add('ok'); ob.querySelectorAll('[data-k]').forEach(x => { x.disabled = true; });
          if (tabs[cur]) tabs[cur].classList.add('ok');
          const lagi = Q.findIndex(x => !x.done);
          if (lagi < 0) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); }
          else { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct!' : 'Betul!'; setTimeout(() => { if (Q[cur].done) { cur = lagi; papar(); } }, 650); }
        } else {
          b.classList.add('no'); b.disabled = true; salah++;
          fb.className = 'lv-fb no'; fb.textContent = en ? 'Try again.' : 'Cuba lagi.';
          if (salah >= 2) tunjuk();
        }
      });
    };
    tabs.forEach((t, i) => t.onclick = () => { cur = i; fb.textContent = ''; papar(); });
    papar();
  }

  /* ---------- Cuba dulu: pilih SEMUA jawapan yang betul (faktor sepunya) ---------- */
  function pilihBanyak(ctx, parts) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba lv-pilih" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>
      <span class="lvp-tabs">${parts.map((q, i) => `<button type="button" class="lv-chip" data-t="${i}">${q.l}</button>`).join('')}</span>
      <span style="font-weight:600;color:var(--mu)">${en ? 'Tap every common factor, then check.' : 'Ketik semua faktor sepunya, kemudian semak.'}</span>
      <span class="lvp-o"></span><button type="button" class="lv-btn" data-s>${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    letak(ctx, box, false);
    const tabs = [...box.querySelectorAll('[data-t]')], ob = box.querySelector('.lvp-o'), fb = box.querySelector('.lv-fb');
    const S = parts.map(() => new Set()), D = parts.map(() => false);
    let cur = 0, salah = 0;
    const papar = () => {
      tabs.forEach((t, i) => t.classList.toggle('cur', i === cur));
      ob.innerHTML = parts[cur].o.map((h, k) => `<button type="button" class="lv-chip${S[cur].has(k) ? (D[cur] ? ' ok' : ' sel') : ''}" data-k="${k}" aria-pressed="${S[cur].has(k)}"${D[cur] ? ' disabled' : ''}>${h}</button>`).join('');
      ob.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (S[cur].has(k)) S[cur].delete(k); else S[cur].add(k); fb.textContent = ''; papar(); });
    };
    box.querySelector('[data-s]').onclick = () => {
      const a = parts[cur].a, s = S[cur];
      const ok = a.length === s.size && a.every(k => s.has(k));
      if (ok) {
        D[cur] = true; tabs[cur].classList.add('ok'); papar();
        const lagi = D.findIndex(x => !x);
        fb.className = 'lv-fb ok';
        if (lagi < 0) { fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); }
        else { fb.textContent = en ? 'Correct!' : 'Betul!'; setTimeout(() => { cur = lagi; papar(); }, 650); }
      } else {
        const btul = [...s].filter(k => a.includes(k)).length;
        fb.className = 'lv-fb no'; fb.textContent = `${btul}/${a.length} ${en ? 'correct' : 'betul'}${[...s].some(k => !a.includes(k)) ? (en ? ', with wrong choices' : ', ada pilihan salah') : ''}. ${en ? 'Try again.' : 'Cuba lagi.'}`;
        if (++salah >= 2 && !box.querySelector('.lv-show')) { const b = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); b.onclick = () => ctx.revealAll(); box.appendChild(b); }
      }
    };
    tabs.forEach((t, i) => t.onclick = () => { cur = i; fb.textContent = ''; papar(); });
    papar();
  }

  /* ---------- kotak luas: rajah asal (mod algebra) <-> grid petak unit (mod nombor) ----------
     cfg: { vb, max, rows:[{k,col}], cols:[{k,col}], hit:[[rectIndex, rowLbl, colLbl, hasil]], sl:[{id,lbl,min,max,v}], grid(vals)->{rows:[n,col,lbl],cols:[...]} , info(vals) } */
  function kotakLuas(ctx, cfg) {
    const en = ctx.en, svg = ctx.fig.querySelector('svg'); if (!svg) return;
    svg.setAttribute('viewBox', cfg.vb); svg.style.maxHeight = cfg.max;
    const asal = [...svg.children].filter(c => !c.classList.contains('rv'));
    const rects = [...svg.querySelectorAll(':scope > rect')];
    svg.querySelectorAll('text').forEach(t => { t.style.pointerEvents = 'none'; });   /* ketikan pada label sampai ke petak */
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); svg.appendChild(g);
    const w = el(`<div class="lv">
      <div class="lv-bar"><button type="button" class="lv-btn on" data-m="a">${en ? 'Algebra' : 'Algebra'}</button><button type="button" class="lv-btn" data-m="n">${en ? 'Test with numbers' : 'Uji dengan nombor'}</button></div>
      <div class="lv-bar">${cfg.sl.map(s => `<label>${s.lbl} <input type="range" min="${s.min}" max="${s.max}" value="${s.v}" data-s="${s.id}"></label><span class="lv-n" data-n="${s.id}">${s.v}</span>`).join('')}</div>
      <p class="lv-info" aria-live="polite">${en ? 'Tap a part of the rectangle.' : 'Ketik satu bahagian segi empat.'}</p></div>`);
    ctx.fig.appendChild(w);
    const info = w.querySelector('.lv-info'), ins = [...w.querySelectorAll('[data-s]')];
    let mode = 'a';
    const vals = () => Object.fromEntries(ins.map(i => [i.dataset.s, +i.value]));
    const setMode = m => {
      mode = m; w.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m));
      asal.forEach(c => { c.style.display = m === 'n' ? 'none' : ''; });
      rects.forEach(r => sorot(r, false));
      if (m === 'a') { g.innerHTML = ''; info.innerHTML = en ? 'Tap a part of the rectangle.' : 'Ketik satu bahagian segi empat.'; } else lukis();
    };
    const lukis = () => {
      const v = vals(); ins.forEach(i => { w.querySelector(`[data-n="${i.dataset.s}"]`).textContent = i.value; });
      const G = cfg.grid(v), nc = G.cols.reduce((a, c) => a + c[0], 0), nr = G.rows.reduce((a, r) => a + r[0], 0);
      const B = cfg.box, u = Math.min(B[2] / nc, B[3] / nr, 46), x0 = B[0] + (B[2] - nc * u) / 2, y0 = B[1];
      let h = '', yy = y0;
      G.rows.forEach((r, ri) => {
        let xx = x0;
        G.cols.forEach((c, ci) => {
          const col = cfg.cell(ri, ci);
          h += `<rect x="${fx(xx)}" y="${fx(yy)}" width="${fx(c[0] * u)}" height="${fx(r[0] * u)}" fill="${col}33" stroke="${col}" stroke-width="3"/>`;
          for (let i = 1; i < c[0]; i++) h += `<line x1="${fx(xx + i * u)}" y1="${fx(yy)}" x2="${fx(xx + i * u)}" y2="${fx(yy + r[0] * u)}" stroke="${col}" stroke-width="1" stroke-opacity=".6"/>`;
          for (let i = 1; i < r[0]; i++) h += `<line x1="${fx(xx)}" y1="${fx(yy + i * u)}" x2="${fx(xx + c[0] * u)}" y2="${fx(yy + i * u)}" stroke="${col}" stroke-width="1" stroke-opacity=".6"/>`;
          const sz = Math.max(13, Math.min(24, Math.min(c[0], r[0]) * u * 0.42));
          h += T(xx + c[0] * u / 2, yy + r[0] * u / 2, r[0] * c[0], C.tx, sz, 800);
          if (ri === 0) h += T(xx + c[0] * u / 2, yy - 17, c[1], c[2] || C.tx, 21, 800);
          xx += c[0] * u;
        });
        h += T(x0 - 10, yy + r[0] * u / 2, r[1], C.tx, 21, 800, 'end');
        yy += r[0] * u;
      });
      g.innerHTML = ctx.th(h);
      info.innerHTML = cfg.info(v);
    };
    rects.forEach((r, i) => {
      const hit = cfg.hit[i]; if (!hit) return; r.dataset.k = i;
      r.addEventListener('click', () => {
        if (mode !== 'a') return;
        rects.forEach(x => sorot(x, false)); sorot(r, true);
        info.innerHTML = hit;
      });
    });
    w.querySelectorAll('[data-m]').forEach(b => b.onclick = () => setMode(b.dataset.m));
    ins.forEach(i => i.oninput = () => { if (mode !== 'n') setMode('n'); else lukis(); });
  }

  /* ---------- 2.1/1 x(x + 3) ---------- */
  L['2.1/1'] = ctx => {
    const en = ctx.en;
    kotakLuas(ctx, {
      vb: '0 68 500 350', max: '42vh', box: [60, 98, 400, 255],
      hit: [`${M('x')} × ${M('x')} = ${M('x')}²`, `${M('x')} × 3 = 3${M('x')}`],
      sl: [{ id: 'x', lbl: '<i>x</i> =', min: 1, max: 8, v: 4 }],
      grid: v => ({ rows: [[v.x, v.x]], cols: [[v.x, `${tsp('x')} = ${v.x}`, C.tr], [3, '3', C.am]] }),
      cell: (r, c) => (c ? C.am : C.tr),
      info: v => `<i>x</i> = ${v.x}: &nbsp;${v.x} × (${v.x} + 3) = ${v.x * (v.x + 3)} &nbsp;·&nbsp; ${v.x}² + 3(${v.x}) = ${v.x * v.x} + ${3 * v.x} = <b>${v.x * (v.x + 3)}</b>`
    });
  };

  /* ---------- 2.1/3 (a + b)² ---------- */
  L['2.1/3'] = ctx => {
    const en = ctx.en;
    kotakLuas(ctx, {
      vb: '0 26 500 440', max: '42vh', box: [70, 62, 380, 350],
      hit: [`${M('a')} × ${M('a')} = ${M('a')}²`, `${M('a')} × ${M('b')} = ${M('ab')}`, `${M('b')} × ${M('a')} = ${M('ab')}`, `${M('b')} × ${M('b')} = ${M('b')}²`],
      sl: [{ id: 'a', lbl: '<i>a</i> =', min: 1, max: 6, v: 3 }, { id: 'b', lbl: '<i>b</i> =', min: 1, max: 5, v: 2 }],
      grid: v => ({ rows: [[v.a, `${tsp('a')} = ${v.a}`], [v.b, `${tsp('b')} = ${v.b}`]], cols: [[v.a, `${tsp('a')} = ${v.a}`], [v.b, `${tsp('b')} = ${v.b}`]] }),
      cell: (r, c) => [[C.tr, C.pu], [C.am, C.gr]][r][c],
      info: v => { const s = (v.a + v.b) ** 2, t = v.a * v.a + v.b * v.b; return `(<i>a</i> + <i>b</i>)² = ${v.a + v.b}² = <b>${s}</b> &nbsp;·&nbsp; <i>a</i>² + 2<i>ab</i> + <i>b</i>² = ${v.a * v.a} + ${2 * v.a * v.b} + ${v.b * v.b} = <b>${s}</b><br><span style="color:var(--rd)"><i>a</i>² + <i>b</i>² = ${v.a * v.a} + ${v.b * v.b} = ${t} ≠ ${s}</span>`; }
    });
  };

  /* ---------- 2.1/5 Hukum Kalis Agihan (rajah asal kosong) ---------- */
  L['2.1/5'] = ctx => {
    const en = ctx.en;
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 300" style="max-height:40vh" role="img" aria-label="${en ? 'Distributive law: a × (b + c)' : 'Hukum Kalis Agihan: a × (b + c)'}"></svg>
      <div class="lv-bar">${['a', 'b', 'c'].map((k, i) => `<span style="display:inline-flex;align-items:center;gap:4px"><label><i>${k}</i> <input type="range" min="1" max="5" value="${[3, 4, 2][i]}" data-s="${k}" style="width:clamp(80px,8vw,140px)"></label><span class="lv-n" data-n="${k}">${[3, 4, 2][i]}</span></span>`).join('')}</div>
      <div class="lv-info" style="display:grid;gap:4px"></div></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), info = w.querySelector('.lv-info'), ins = [...w.querySelectorAll('[data-s]')];
    const draw = () => {
      const v = Object.fromEntries(ins.map(i => [i.dataset.s, +i.value])); ins.forEach(i => { w.querySelector(`[data-n="${i.dataset.s}"]`).textContent = i.value; });
      const n = v.b + v.c, u = Math.min(400 / n, 210 / v.a, 50), x0 = 250 - n * u / 2 + 14, y0 = 50;
      let h = '';
      [[0, v.b, C.tr], [v.b, v.c, C.am]].forEach(([s, k, col]) => {
        const xx = x0 + s * u;
        h += `<rect x="${fx(xx)}" y="${y0}" width="${fx(k * u)}" height="${fx(v.a * u)}" fill="${col}33" stroke="${col}" stroke-width="3"/>`;
        for (let i = 1; i < k; i++) h += `<line x1="${fx(xx + i * u)}" y1="${y0}" x2="${fx(xx + i * u)}" y2="${fx(y0 + v.a * u)}" stroke="${col}" stroke-width="1" stroke-opacity=".6"/>`;
        for (let i = 1; i < v.a; i++) h += `<line x1="${fx(xx)}" y1="${fx(y0 + i * u)}" x2="${fx(xx + k * u)}" y2="${fx(y0 + i * u)}" stroke="${col}" stroke-width="1" stroke-opacity=".6"/>`;
        h += T(xx + k * u / 2, y0 - 18, `${s ? tsp('c') : tsp('b')} = ${k}`, col, 18, 800);
        h += T(xx + k * u / 2, y0 + v.a * u / 2, `${v.a} × ${k} = ${v.a * k}`, C.tx, Math.max(13, Math.min(20, k * u * 0.22)), 800);
      });
      h += T(x0 - 12, y0 + v.a * u / 2, `${tsp('a')} = ${v.a}`, C.tx, 18, 800, 'end');
      h += T(250, y0 + v.a * u + 30, `${tsp('b')} + ${tsp('c')} = ${v.b} + ${v.c} = ${n}`, C.mu, 17, 700);
      svg.innerHTML = ctx.th(h); svg.setAttribute('viewBox', `0 0 500 ${fx(y0 + v.a * u + 50)}`);
      info.innerHTML = `<div><i>a</i> × (<i>b</i> + <i>c</i>) = ${v.a} × (${v.b} + ${v.c}) = ${v.a} × ${n} = <b>${v.a * n}</b></div>
        <div><i>a</i> × <i>b</i> + <i>a</i> × <i>c</i> = ${v.a} × ${v.b} + ${v.a} × ${v.c} = ${v.a * v.b} + ${v.a * v.c} = <b>${v.a * n}</b></div>`;
    };
    ins.forEach(i => i.oninput = draw); draw();
  };

  /* ---------- 2.1/7 permaidani (2r − 1) × (r + 3) ---------- */
  L['2.1/7'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg'); if (!svg) return;
    svg.setAttribute('viewBox', '-10 70 560 272');
    const rect = svg.querySelector('rect'), lb = svg.querySelectorAll('text')[1];
    if (lb) { lb.setAttribute('x', '452'); lb.setAttribute('text-anchor', 'start'); }   /* label lebar tidak lagi menindih segi empat */
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); svg.insertBefore(g, rect.nextSibling);
    const w = el(`<div class="lv"><div class="lv-bar"><label>${en ? 'Test' : 'Uji'} <i>r</i> = <input type="range" min="1" max="6" value="3"></label><span class="lv-n">?</span></div>
      <p class="lv-info" aria-live="polite">${en ? 'Slide to choose a value of <i>r</i>; each small square is 1 m².' : 'Gerakkan untuk memilih nilai <i>r</i>; setiap petak kecil ialah 1 m².'}</p></div>`);
    ctx.fig.appendChild(w);
    const rg = w.querySelector('input'), nOut = w.querySelector('.lv-n'), info = w.querySelector('.lv-info');
    rg.oninput = () => {
      const r = +rg.value, P = 2 * r - 1, Lb = r + 3, u = Math.min(380 / P, 200 / Lb), W = P * u, H = Lb * u, x = 250 - W / 2, y = 220 - H / 2;
      nOut.textContent = r;
      rect.setAttribute('x', fx(x)); rect.setAttribute('y', fx(y)); rect.setAttribute('width', fx(W)); rect.setAttribute('height', fx(H));
      let h = '';
      for (let i = 1; i < P; i++) h += `<line x1="${fx(x + i * u)}" y1="${fx(y)}" x2="${fx(x + i * u)}" y2="${fx(y + H)}" stroke="${C.am}" stroke-width="1" stroke-opacity=".55"/>`;
      for (let i = 1; i < Lb; i++) h += `<line x1="${fx(x)}" y1="${fx(y + i * u)}" x2="${fx(x + W)}" y2="${fx(y + i * u)}" stroke="${C.am}" stroke-width="1" stroke-opacity=".55"/>`;
      g.innerHTML = ctx.th(h);
      info.innerHTML = en
        ? `<i>r</i> = ${r}: length = 2(${r}) − 1 = ${P} m, width = ${r} + 3 = ${Lb} m, area = ${P} × ${Lb} = <b>${P * Lb} m²</b>`
        : `<i>r</i> = ${r}: panjang = 2(${r}) − 1 = ${P} m, lebar = ${r} + 3 = ${Lb} m, luas = ${P} × ${Lb} = <b>${P * Lb} m²</b>`;
    };
    pilih(ctx, [{ l: en ? 'Area =' : 'Luas =', o: [`(${M('2r² + 5r − 3')}) m²`, `(${M('2r² + 6r − 3')}) m²`, `(${M('2r² + 5r + 3')}) m²`] }], true, '30vh');
  };

  /* ---------- 2.2/1 kembangan <-> pemfaktoran ---------- */
  L['2.2/1'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg'); if (!svg) return;
    svg.setAttribute('viewBox', '0 84 500 272'); svg.style.maxHeight = '34vh';
    const tx = svg.querySelectorAll(':scope > text'), pa = svg.querySelectorAll(':scope > path');
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dot.setAttribute('r', '11'); dot.style.display = 'none'; svg.appendChild(dot);
    const w = el(`<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn" data-a="k">▶ ${en ? 'Expansion' : 'Kembangan'}</button><button type="button" class="lv-btn" data-a="p">▶ ${en ? 'Factorisation' : 'Pemfaktoran'}</button></div>
      <p class="lv-info" aria-live="polite">${en ? 'Factorisation is the reverse of expansion.' : 'Pemfaktoran ialah songsangan kembangan.'}</p>
      <div class="lv-bar" style="gap:6px"><span style="font-weight:700;color:var(--mu)">${en ? 'Factors of' : 'Faktor bagi'} 5<i>q</i>:</span><button type="button" class="lv-chip" data-f="0">1 × 5<i>q</i></button><button type="button" class="lv-chip" data-f="1">5 × <i>q</i></button></div>
      <p class="lv-info" data-fo>${en ? 'Tap each product.' : 'Ketik setiap hasil darab.'}</p></div>`);
    ctx.fig.appendChild(w);
    const info = w.querySelector('.lv-info'), fo = w.querySelector('[data-fo]');
    let raf = 0;
    const jalan = (path, col, dari, ke, teks) => {
      cancelAnimationFrame(raf); const len = path.getTotalLength(), t0 = performance.now();
      dot.setAttribute('fill', ctx.th(col)); dot.style.display = '';
      [...tx].forEach(t => { t.style.opacity = ''; });
      tx[ke].style.opacity = '.35';
      const step = now => {
        const k = Math.min(1, (now - t0) / 1100), p = path.getPointAtLength(len * (dari ? 1 - k : k));
        dot.setAttribute('cx', fx(p.x)); dot.setAttribute('cy', fx(p.y));
        if (k < 1) raf = requestAnimationFrame(step); else { dot.style.display = 'none'; tx[ke].style.transition = 'opacity .5s'; tx[ke].style.opacity = '1'; info.innerHTML = teks; }
      };
      raf = requestAnimationFrame(step);
    };
    const AB = `<i>a</i>(<i>b</i> + <i>c</i>)`, AC = `<i>ab</i> + <i>ac</i>`;
    w.querySelector('[data-a="k"]').onclick = () => jalan(pa[0], C.gr, 0, 1, `${en ? 'Expansion' : 'Kembangan'}: ${AB} = <b>${AC}</b>`);
    w.querySelector('[data-a="p"]').onclick = () => jalan(pa[2], C.pu, 0, 0, `${en ? 'Factorisation' : 'Pemfaktoran'}: ${AC} = <b>${AB}</b>`);
    const F = [false, false];
    w.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
      F[+b.dataset.f] = true; b.classList.add('ok');
      const s = [...(F[0] ? ['1'] : []), ...(F[1] ? ['5', '<i>q</i>'] : []), ...(F[0] ? ['5<i>q</i>'] : [])];
      fo.innerHTML = (en ? 'Factors of 5<i>q</i>: ' : 'Faktor bagi 5<i>q</i>: ') + `<b>${s.join(', ')}</b>${F[0] && F[1] ? ' ✓' : ''}`;
    });
  };

  /* ---------- 2.2/2 faktor sepunya & FSTB bagi 6x + 3 (rajah asal kosong) ---------- */
  L['2.2/2'] = ctx => {
    const en = ctx.en;
    const A = ['1', '2', '3', '6', 'x', '2x', '3x', '6x'], B = ['1', '3'], SP = ['1', '3'];
    const chip = (s, r) => `<button type="button" class="lv-chip" data-r="${r}" data-v="${s}">${M(s)}</button>`;
    const w = el(`<div class="lv"><p class="lv-info" style="font-size:1.25em">6<i>x</i> + 3</p>
      <div class="lv-row"><b>${en ? 'Factors of' : 'Faktor bagi'} 6<i>x</i></b>${A.map(s => chip(s, 'a')).join('')}</div>
      <div class="lv-row"><b>${en ? 'Factors of' : 'Faktor bagi'} 3</b>${B.map(s => chip(s, 'b')).join('')}</div>
      <p class="lv-info" style="font-weight:600;color:var(--mu)">${en ? 'Tap a factor of 6<i>x</i>: is it also a factor of 3?' : 'Ketik faktor bagi 6<i>x</i>: adakah ia juga faktor bagi 3?'}</p>
      <div class="lv-bar"><button type="button" class="lv-btn" data-h>${en ? 'Show HCF' : 'Tunjuk FSTB'}</button></div>
      <p class="lv-info" aria-live="polite" data-hasil></p></div>`);
    w.style.fontSize = 'calc(var(--fs) * .8)'; ctx.fig.appendChild(w); ctx.fig.style.alignSelf = 'center';
    const out = w.querySelector('[data-hasil]'), jumpa = new Set();
    const akhir = () => {
      out.innerHTML = (en ? 'Common factors: ' : 'Faktor sepunya: ') + `<b>1, 3</b> &nbsp;→&nbsp; ${en ? 'HCF' : 'FSTB'} = <b>3</b><br>6<i>x</i> + 3 = 3(2<i>x</i> + 1)`;
      w.querySelectorAll('[data-v="3"]').forEach(b => { b.style.boxShadow = '0 0 0 3px var(--gr)'; });
    };
    w.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
      const v = b.dataset.v;
      if (SP.includes(v)) {
        jumpa.add(v); w.querySelectorAll(`[data-v="${v}"]`).forEach(x => { x.classList.remove('no'); x.classList.add('ok'); });
        if (jumpa.size === SP.length) akhir();
        else out.innerHTML = `${M(v)} ${en ? 'is a factor of both 6<i>x</i> and 3 → <b>common factor</b>' : 'ialah faktor bagi 6<i>x</i> dan 3 → <b>faktor sepunya</b>'}`;
      } else {
        b.classList.add('no');
        out.innerHTML = `${M(v)} ${en ? 'is <b>not</b> a factor of 3.' : '<b>bukan</b> faktor bagi 3.'}`;
      }
    });
    w.querySelector('[data-h]').onclick = () => { SP.forEach(v => { jumpa.add(v); w.querySelectorAll(`[data-v="${v}"]`).forEach(x => x.classList.add('ok')); }); akhir(); };
  };

  /* ---------- Pendaraban silang: cuba pasangan faktor pada rajah asal ----------
     set: { l, ex (html ungkapan), v, A, B, c, b (pekali sasaran), pairs:[[p,q],...] (pertama = betul) } */
  function silang(ctx, sets, mula) {
    const en = ctx.en, svg = ctx.fig.querySelector('svg'); if (!svg) return;
    svg.setAttribute('viewBox', '0 62 500 290'); svg.style.maxHeight = '30vh';
    const tx = [...svg.querySelectorAll('text')], ln = [...svg.querySelectorAll(':scope > line')].slice(0, 2);
    const w = el(`<div class="lv">${sets.length > 1 ? `<div class="lv-bar">${sets.map((s, i) => `<button type="button" class="lv-btn${i === mula ? ' on' : ''}" data-x="${i}">${s.l}</button>`).join('')}</div>` : ''}
      <p class="lv-info" data-e></p><div class="lv-bar" data-p style="gap:6px"></div><p class="lv-info" aria-live="polite" data-hasil></p></div>`);
    ctx.fig.appendChild(w);
    const ex = w.querySelector('[data-e]'), pb = w.querySelector('[data-p]'), out = w.querySelector('[data-hasil]');
    const tulis = (s, p, q) => {
      tx[0].innerHTML = sbt(s.A, s.v, 1); tx[1].innerHTML = sbt(s.B, s.v, 1);
      if (p == null) { [2, 3, 4, 5].forEach(i => { tx[i].textContent = '?'; }); tx[8].textContent = '?'; tx[8].setAttribute('fill', ctx.th(C.mu)); return; }
      const t1 = p * s.B, t2 = q * s.A, sm = t1 + t2;
      tx[2].textContent = nb(p); tx[3].textContent = nb(q); tx[4].innerHTML = sbt(t1, s.v, 1); tx[5].innerHTML = sbt(t2, s.v, 1);
      tx[8].innerHTML = sbt(sm, s.v, 1); tx[8].setAttribute('fill', ctx.th(sm === s.b ? C.gr : C.rd));
    };
    const kilat = () => ln.forEach(l => { l.style.transition = 'none'; l.style.strokeWidth = '7'; l.getBoundingClientRect(); l.style.transition = 'stroke-width .7s'; l.style.strokeWidth = ''; });
    const pilihSet = (i, awal) => {
      const s = sets[i];
      w.querySelectorAll('[data-x]').forEach(b => b.classList.toggle('on', +b.dataset.x === i));
      ex.innerHTML = `${s.ex} &nbsp;·&nbsp; ${en ? 'factor pairs of' : 'pasangan faktor bagi'} ${neg(s.c)}:`;
      pb.innerHTML = s.pairs.map(([p, q], k) => `<button type="button" class="lv-chip" data-k="${k}" style="padding:0 12px">${neg(p)}, ${neg(q)}</button>`).join('');
      out.innerHTML = '';
      if (awal) tulis(s, s.pairs[0][0], s.pairs[0][1]); else tulis(s, null);
      pb.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
        const [p, q] = s.pairs[+b.dataset.k], t1 = p * s.B, t2 = q * s.A, sm = t1 + t2, ok = sm === s.b;
        pb.querySelectorAll('[data-k]').forEach(x => x.classList.remove('ok', 'no')); b.classList.add(ok ? 'ok' : 'no');
        tulis(s, p, q); kilat();
        out.innerHTML = `${neg(p)} × ${neg(q)} = ${neg(p * q)} &nbsp;·&nbsp; ${sbt(t1, s.v)} + ${t2 < 0 ? `(${sbt(t2, s.v)})` : sbt(t2, s.v)} = <b style="color:var(--${ok ? 'gr' : 'rd'})">${sbt(sm, s.v)}</b> ${ok ? '✓' : (en ? `✗ (not ${sbt(s.b, s.v)})` : `✗ (bukan ${sbt(s.b, s.v)})`)}`;
      });
    };
    w.querySelectorAll('[data-x]').forEach(b => b.onclick = () => pilihSet(+b.dataset.x, false));
    pilihSet(mula, true);
  }

  L['2.2/6'] = ctx => silang(ctx, [{ l: '', ex: `${M('x')}² + 7${M('x')} + 10`, v: 'x', A: 1, B: 1, c: 10, b: 7, pairs: [[2, 5], [1, 10]] }], 0);

  L['2.2/7'] = ctx => {
    silang(ctx, [
      { l: '(a)', ex: `${M('x')}² − 8${M('x')} + 16`, v: 'x', A: 1, B: 1, c: 16, b: -8, pairs: [[-4, -4], [-2, -8], [-1, -16], [4, 4]] },
      { l: '(b)', ex: `${M('m')}² − 3${M('m')} − 10`, v: 'm', A: 1, B: 1, c: -10, b: -3, pairs: [[2, -5], [-2, 5], [1, -10], [-1, 10]] }
    ], 1);
    pilih(ctx, [
      { l: '(a)', o: [M('(x − 4)(x − 4)'), M('(x + 4)(x − 4)'), M('(x − 2)(x − 8)')] },
      { l: '(b)', o: [M('(m + 2)(m − 5)'), M('(m − 2)(m + 5)'), M('(m + 1)(m − 10)')] }
    ], false);
  };

  L['2.2/8'] = ctx => {
    silang(ctx, [{ l: '', ex: `3${M('m')}² + 10${M('m')} + 8`, v: 'm', A: 3, B: 1, c: 8, b: 10, pairs: [[4, 2], [2, 4], [1, 8], [8, 1]] }], 0);
    pilih(ctx, [{ l: '', o: [M('(3m + 4)(m + 2)'), M('(3m + 2)(m + 4)'), M('(3m + 8)(m + 1)')] }], true);
  };

  L['2.2/9'] = ctx => {
    silang(ctx, [
      { l: '(a)', ex: `−3${M('y')}² − 7${M('y')} + 6`, v: 'y', A: 3, B: -1, c: 6, b: -7, pairs: [[-2, -3], [2, 3], [-3, -2], [-1, -6]] },
      { l: '(b)', ex: `−2${M('x')}² + 5${M('x')} + 3`, v: 'x', A: 2, B: -1, c: 3, b: 5, pairs: [[1, 3], [3, 1], [-1, -3], [-3, -1]] }
    ], 0);
    pilih(ctx, [
      { l: '(a)', o: [M('(3y − 2)(−y − 3)'), M('(3y + 2)(−y − 3)'), M('(3y − 2)(−y + 3)')] },
      { l: '(b)', o: [M('(2x + 1)(−x + 3)'), M('(2x − 1)(−x + 3)'), M('(2x + 1)(−x − 3)')] }
    ], false);
  };

  /* ---------- 2.2/11 padang: ketik kawasan ---------- */
  L['2.2/11'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg'); if (!svg) return;
    svg.style.maxHeight = '22vh';
    const tri = [...svg.querySelectorAll('polygon')];
    const NS = 'http://www.w3.org/2000/svg', mid = document.createElementNS(NS, 'polygon');
    mid.setAttribute('points', '50,210 250,20 450,210'); mid.setAttribute('fill', ctx.th(C.gr)); mid.setAttribute('fill-opacity', '0'); mid.dataset.k = 'm';
    svg.insertBefore(mid, tri[0]);
    const info = el(`<p class="lv lv-info" aria-live="polite" style="font-size:calc(var(--fs) * .66)">${en ? 'Tap the flooded or the dry region.' : 'Ketik kawasan ditenggelami air atau kawasan kering.'}</p>`);
    svg.after(info);
    const set = k => {
      tri.forEach(t => sorot(t, k === 't'));
      mid.setAttribute('fill-opacity', k === 'm' ? '.45' : '0');
      info.innerHTML = k === 't' ? (en ? '<b>Flooded:</b> two congruent right-angled triangles.' : '<b>Ditenggelami air:</b> dua segi tiga bersudut tegak yang sama saiz.')
        : (en ? '<b>Not flooded:</b> area of the field − area of two triangles.' : '<b>Tidak ditenggelami air:</b> luas padang − luas dua segi tiga.');
    };
    tri.forEach(t => { t.dataset.k = 't'; t.addEventListener('click', () => set('t')); });
    mid.addEventListener('click', () => set('m'));
    pilih(ctx, [{ l: en ? 'Area =' : 'Luas =', o: [`(${M('3x² + 9x')}) m²`, `(${M('3x² + 18x')}) m²`, `(${M('6x² + 9x')}) m²`] }], true);
  };

  /* ---------- 2.3/6 faktorkan & mansuhkan; uji dengan nombor ---------- */
  L['2.3/6'] = ctx => {
    const en = ctx.en;
    const baris = ctx.fig.querySelector('.rv'); const fs = baris ? baris.querySelectorAll('.fr') : [];
    const x = [];
    if (fs[1]) [...fs[1].children].forEach(sp => { sp.innerHTML = sp.innerHTML.replace('(<i>p</i> + 3)', '<span class="lvx">(<i>p</i> + 3)</span>'); x.push(...sp.querySelectorAll('.lvx')); });
    const P = [-5, -4, -2, -1, 0, 1, 2, 4, 5, 6, 7, 8], i0 = P.indexOf(5);
    const w = el(`<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn" data-m>${en ? 'Cancel the common factor' : 'Mansuhkan faktor sepunya'}</button></div>
      <div class="lv-bar"><label>${en ? 'Test' : 'Uji'} <i>p</i> = <input type="range" min="0" max="${P.length - 1}" value="${i0}"></label><span class="lv-n">5</span></div>
      <div class="lv-info" style="display:grid;gap:8px;justify-items:center" aria-live="polite"></div>
      <p class="lv-info" style="font-weight:600;color:var(--mu);font-size:.9em">${en ? '<i>p</i> ≠ 3 and <i>p</i> ≠ −3 (the denominator cannot be 0).' : '<i>p</i> ≠ 3 dan <i>p</i> ≠ −3 (penyebut tidak boleh 0).'}</p></div>`);
    ctx.fig.appendChild(w);
    const rg = w.querySelector('input'), nOut = w.querySelector('.lv-n'), info = w.querySelector('.lv-info');
    const ringkas = (n, d) => { const g = gcd(n, d), s = d < 0 ? -1 : 1, a = s * n / g, b = s * d / g; return b === 1 ? neg(a) : (a < 0 ? '−' : '') + fr(Math.abs(a), b); };
    const draw = () => {
      const p = P[+rg.value], ps = `(${neg(p)})`, pk = p < 0 ? ps : String(p), n1 = 2 * p + 6, d1 = p * p - 9, d2 = p - 3;
      nOut.textContent = neg(p);
      info.innerHTML = `<div>${fr(`2${ps} + 6`, `${pk}² − 9`)} = ${fr(neg(n1), neg(d1))} = <b>${ringkas(n1, d1)}</b></div>
        <div>${fr('2', `${neg(p)} − 3`)} = ${fr('2', neg(d2))} = <b>${ringkas(2, d2)}</b> &nbsp;<span style="color:var(--gr)">✓ ${en ? 'equal' : 'sama'}</span></div>`;
    };
    w.querySelector('[data-m]').onclick = () => { ctx.revealAll(); x.forEach(s => s.classList.toggle('on')); };
    rg.oninput = draw; draw();
  };

  /* ---------- Contoh: Cuba dulu (pilihan jawapan; betul = jawapan akhir slaid) ---------- */
  L['2.1/2'] = ctx => pilih(ctx, [
    { l: '(a)', o: [M('8 + 20w'), M('8 + 5w'), M('6 + 20w')] },
    { l: '(b)', o: [M('2p² − 6pq'), M('2p² − 3pq'), M('2p − 6pq')] },
    { l: '(c)', o: [M('−3km − 12k'), M('−3km + 12k'), M('−3km − 4')] },
    { l: '(d)', o: [M('−6y² + 3yz − 9xy'), M('−6y² − 3yz − 9xy'), M('6y² + 3yz − 9xy')] }
  ]);
  L['2.1/4'] = ctx => pilih(ctx, [
    { l: '(a)', o: [M('y² − 3y − 10'), M('y² + 3y − 10'), M('y² − 3y + 10')] },
    { l: '(b)', o: [M('2r² + 11r + 12'), M('2r² + 8r + 12'), M('2r² + 11r + 7')] },
    { l: '(c)', o: [M('2r² − rs − 15s²'), M('2r² + rs − 15s²'), M('2r² − 11rs − 15s²')] },
    { l: '(d)', o: [M('4p² + 12p + 9'), M('4p² + 9'), M('4p² + 6p + 9')] }
  ]);
  L['2.1/6'] = ctx => pilih(ctx, [
    { l: '(a)', o: [M('6w² − 16w + 3'), M('6w² − 6w + 3'), M('6w² − 16w − 3')] },
    { l: '(b)', o: [M('r² − rt + 4t²'), M('r² + 3rt + 4t²'), M('r² − 7rt + 4t²')] },
    { l: '(c)', o: [M('2x² − 3xy − y²'), M('2x² − 3xy + y²'), M('x² − 3xy − y²')] }
  ]);
  L['2.1/8'] = ctx => pilih(ctx, [{ l: en2(ctx, 'Baki =', 'Balance ='), o: [`RM(${M('45 − 2xy − y + 10x')})`, `RM(${M('35 − 2xy − y + 10x')})`, `RM(${M('45 − 2xy + y − 10x')})`] }], true);
  L['2.2/3'] = ctx => pilihBanyak(ctx, [
    { l: '(a)', o: ['1', '2', '3', '4', M('m'), M('2m'), M('4m'), M('n')], a: [0, 1, 4, 5] },
    { l: '(b)', o: ['1', '2', '4', '8', M('p'), M('2p'), M('q'), M('2q'), M('4q'), M('r')], a: [0, 1, 2, 6, 7, 8] }
  ]);
  L['2.2/4'] = ctx => pilih(ctx, [
    { l: '1(a)', o: [M('4k'), M('2k'), M('4km')] },
    { l: '1(b)', o: [M('3xy'), M('3xyz'), M('3x²y²')] },
    { l: '2(a)', o: [M('5(x + 4)'), M('5(x + 20)'), M('4(x + 5)')] },
    { l: '2(b)', o: [M('3m(3 + 5m)'), M('3m(3 + 15m)'), M('3m(3m + 5)')] }
  ]);
  L['2.2/5'] = ctx => pilih(ctx, [
    { l: '(a)', o: [M('(c + 1)(c − 1)'), M('(c − 1)(c − 1)'), M('(c + 1)(c + 1)')] },
    { l: '(b)', o: [M('(4n + 5)(4n − 5)'), M('(16n + 5)(n − 5)'), M('(4n − 5)(4n − 5)')] },
    { l: '(c)', o: [M('2(y + 5)(y − 5)'), M('(2y + 5)(y − 5)'), M('2(y − 5)(y − 5)')] },
    { l: '(d)', o: [M('3(k + 3)(k − 3)'), M('3(k + 9)(k − 9)'), M('3(k − 3)(k − 3)')] }
  ], false, null, true);
  L['2.2/10'] = ctx => pilih(ctx, [
    { l: '(a)', o: [M('(n + 3)(m + 2)'), M('(n + 2)(m + 3)'), M('(n + 6)(m + 1)')] },
    { l: '(b)', o: [M('(x − 2y)(3p − 5q)'), M('(x + 2y)(3p − 5q)'), M('(x − 2y)(3p + 5q)')] }
  ], true);
  L['2.3/1'] = ctx => pilih(ctx, [
    { l: '(a)', o: [M('3(x − 3)(x + 2)'), M('3(x + 3)(x − 2)'), M('3(x − 6)(x + 1)')] },
    { l: '(b)', o: [M('2(w + 4)(w − 1)'), M('2(w − 4)(w + 1)'), M('2(w + 2)(w − 2)')] }
  ]);
  L['2.3/2'] = ctx => pilih(ctx, [
    { l: '(a)', o: [fr(M('5a'), '7'), fr(M('5a'), '14'), fr(M('6a²'), '49')] },
    { l: '(b)', o: ['−' + fr(M('m'), M('n')), fr(M('m'), M('n')), '−' + fr(M('3m'), M('n'))] },
    { l: '(c)', o: [fr('5', M('4y')), fr('1', M('4y')), fr(M('2x + 1'), M('4y'))] }
  ]);
  L['2.3/3'] = ctx => pilih(ctx, [
    { l: '(a)', o: [fr('1', M('2p')), fr('4', M('3p')), fr('1', M('3p'))] },
    { l: '(b)', o: [fr(M('3 − 2km'), M('mn')), fr(M('3 − 2k'), M('mn')), fr(M('3 − 2km'), M('n'))] }
  ]);
  L['2.3/4'] = ctx => pilih(ctx, [
    { l: '(a)', o: [fr(M('2x'), '15'), M('x'), fr(M('2x'), '8')] },
    { l: '(b)', o: [fr(M('15ac + 4b'), M('20c')), fr(M('3a + b'), M('4 + 5c')), fr(M('15ac + b'), M('20c'))] }
  ]);
  L['2.3/5'] = ctx => pilih(ctx, [
    { l: '(a)', o: [fr('11', M('12p')), fr('4', M('10p')), fr('11', M('24p'))] },
    { l: '(b)', o: [fr(M('5ns − 3n'), M('10rs')), fr(M('5n − 3n'), M('10rs')), fr(M('5ns − 3n'), M('2r'))] }
  ]);
  L['2.3/7'] = ctx => pilih(ctx, [
    { l: '(a)', o: [fr(M('b(a − 2)'), M('3a')), fr(M('b(a + 2)'), M('3a')), fr(M('a − 2'), M('3a'))] },
    { l: '(b)', o: [fr(M('2(h + k)'), M('3(h − k)')), fr(M('2(h − k)'), M('3(h + k)')), fr('2', '3')] }
  ]);
  L['2.3/8'] = ctx => pilih(ctx, [
    { l: '(c)', o: [fr('10', M('b')), fr(M('10a'), M('b')), fr(M('8a²b'), M('5(a + 3b)²'))] },
    { l: '(d)', o: [fr(M('2(m + n)'), M('3(m − n)')), fr(M('3(m + n)'), M('2(m − n)')), fr(M('2(m − n)'), M('3(m + n)'))] }
  ]);
  L['2.3/9'] = ctx => pilih(ctx, [
    { l: '(a)', o: [fr(M('7a + 9b'), M('b')), fr(M('6a + 9b'), M('b')), fr(M('7a + 9b'), M('5b'))] },
    { l: '(b)', o: [fr(M('2k − 1'), M('2k + 1')), fr(M('2k + 1'), M('2k − 1')), fr('1', M('2k + 1'))] }
  ]);
  L['2.3/10'] = ctx => pilih(ctx, [
    { l: '(c)', o: [fr(M('5(2 − 3m)'), M('6(n − 3)')), fr(M('5m(2 − 3m)'), M('6(n − 3)')), fr(M('5(2 + 3m)'), M('6(n + 3)'))] },
    { l: '(d)', o: [fr('3', M('p − q')), fr(M('p − q'), '3'), M('3(p − q)')] }
  ]);
  function en2(ctx, ms, en) { return ctx.en ? en : ms; }
})();
