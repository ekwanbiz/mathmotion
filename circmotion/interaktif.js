'use strict';
/* =================== Bab 5 Bulatan · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Isi dan ayat slaid kekal; rajah asal dikekalkan
   (keadaan awal sama) dan ditambah interaksi: ketik bahagian, seret titik pada lilitan, animasi, Cuba dulu.
   Cetakan kekal statik. Warna dilukis dalam palet gelap dan ditukar dengan ctx.th(). */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, fx, rad, deg, el, svgPt, arc, ang, lukisAnim } = window.TMLV;
  const CX = 250, CY = 225, R = 160, NS = 'http://www.w3.org/2000/svg';
  const P = (a, r = R, cx = CX, cy = CY) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];
  const nrm = a => ((a % 360) + 360) % 360;
  const span = (s, e) => nrm(e - s);
  const angOf = (p, cx = CX, cy = CY) => deg(Math.atan2(p.y - cy, p.x - cx));
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const LB = (x, y, s, col, size = 19, fam = 'Space Grotesk', anc = 'middle', ex = '') => `<text x="${fx(x)}" y="${fx(y)}" fill="${col}" font-family="${fam}, sans-serif" font-size="${size}" font-weight="700" text-anchor="${anc}"${ex}>${s}</text>`;
  const LN = (a, b, col, w = 3.5, ex = '') => `<line x1="${fx(a[0])}" y1="${fx(a[1])}" x2="${fx(b[0])}" y2="${fx(b[1])}" stroke="${col}" stroke-width="${w}"${ex}/>`;
  const DOT = (p, col, r = 5, ex = '') => `<circle cx="${fx(p[0])}" cy="${fx(p[1])}" r="${r}" fill="${col}"${ex}/>`;
  const HANDLE = (p, k, col = C.am) => `<circle class="lv-drag" data-d="${k}" cx="${fx(p[0])}" cy="${fx(p[1])}" r="11" fill="${col}" stroke="${C.tx}" stroke-width="3"/>`;
  const HIT = (p, k) => `<circle class="lv-drag" data-d="${k}" cx="${fx(p[0])}" cy="${fx(p[1])}" r="18" fill="#000000" fill-opacity="0"/>`;
  /* sektor / lengkok / tembereng: dari sudut s ikut arah jam ke e */
  const sekt = (s, e, r = R, cx = CX, cy = CY) => { const a = P(s, r, cx, cy), b = P(e, r, cx, cy); return `M${fx(cx)} ${fx(cy)} L${fx(a[0])} ${fx(a[1])} A${r} ${r} 0 ${span(s, e) > 180 ? 1 : 0} 1 ${fx(b[0])} ${fx(b[1])} Z`; };
  const lengk = (s, e, r = R, cx = CX, cy = CY) => { const a = P(s, r, cx, cy), b = P(e, r, cx, cy); return `M${fx(a[0])} ${fx(a[1])} A${r} ${r} 0 ${span(s, e) > 180 ? 1 : 0} 1 ${fx(b[0])} ${fx(b[1])}`; };
  const temb = (s, e) => lengk(s, e) + ' Z';
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const ringkas = (a, b) => { const g = gcd(a, b); return [a / g, b / g]; };
  const nf = v => String(Math.round(v * 100) / 100);
  const live = n => n && n.isConnected;

  /* bungkus rajah asal dalam .lv (supaya seret tidak mencetus leret slaid) */
  function wrap(ctx) {
    const svg = ctx.fig.querySelector('svg'); const w = el('<div class="lv"></div>');
    ctx.fig.insertBefore(w, svg); w.appendChild(svg); svg.classList.add('lv-svg'); svg.style.touchAction = 'none';
    return { w, svg };
  }
  function lapis(svg) { const g = document.createElementNS(NS, 'g'); svg.appendChild(g); return g; }
  function seret(svg, onMove, onDown) {
    let d = null;
    svg.addEventListener('pointerdown', e => { const c = e.target.closest('[data-d]'); if (!c) return; d = c.dataset.d; try { svg.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); if (onDown) onDown(d); });
    svg.addEventListener('pointermove', e => { if (d == null) return; onMove(d, svgPt(svg, e)); });
    const up = () => { d = null; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  }
  function lukisMasuk(node, ms = 900) {
    if (!node) return; let len = 0; try { len = node.getTotalLength(); } catch (e) { return; }
    node.style.transition = 'none'; node.style.strokeDasharray = len; node.style.strokeDashoffset = len; node.getBoundingClientRect();
    node.style.transition = `stroke-dashoffset ${ms}ms ease`; node.style.strokeDashoffset = 0;
  }
  function anim(ms, step, done, guard) {
    const t0 = performance.now();
    const f = now => { if (guard && !live(guard)) return; const t = Math.min(1, (now - t0) / ms); step(t); if (t < 1) requestAnimationFrame(f); else if (done) done(); };
    requestAnimationFrame(f);
  }
  const bar = (html) => el(`<div class="lv-bar">${html}</div>`);
  const togol = (btns, on) => btns.forEach(b => b.classList.toggle('on', b === on));

  /* ---------- Cuba dulu (salinan tempatan: toleransi ikut item .t, panggil balik onOk) ---------- */
  function cuba(ctx, items, diFig, onOk) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${items.map((it, i) => `<label>${it.l}<input data-i="${i}" inputmode="decimal" autocomplete="off" aria-label="${it.l.replace(/<[^>]+>/g, '')}">${it.u || ''}</label>`).join('')}<button type="button" class="lv-btn">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    const tgt = [...ctx.txt.children].find(c => /Penyelesaian|Solution/.test(c.textContent) && c.querySelector('.rv, b') && c.textContent.trim().length < 40) || [...ctx.txt.children].find(c => c.classList.contains('rv') || c.querySelector('.rv'));
    if (diFig) { ctx.fig.appendChild(box); const sv = ctx.fig.querySelector('svg.sl-svg'); if (sv) sv.style.maxHeight = '40vh'; }
    else if (tgt) ctx.txt.insertBefore(box, tgt); else ctx.txt.appendChild(box);
    const inp = [...box.querySelectorAll('input')], fb = box.querySelector('.lv-fb'), btn = box.querySelector('button');
    let cubaan = 0;
    const semak = () => {
      let ok = 0;
      inp.forEach((x, i) => { const v = parseFloat(String(x.value).replace(',', '.').replace(/[^\d.\-]/g, '')); const b = Math.abs(v - items[i].a) < (items[i].t || 0.05); x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++; });
      cubaan++;
      if (ok === inp.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); if (onOk) onOk(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = (inp.length > 1 ? `${ok}/${inp.length} ${en ? 'correct. ' : 'betul. '}` : '') + (en ? 'Try again.' : 'Cuba lagi.');
        if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => { ctx.revealAll(); if (onOk) onOk(); }; box.appendChild(s); }
      }
    };
    btn.onclick = semak; inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
  }

  /* nama & definisi daripada senarai slaid (BM/EN ikut slaid) */
  const bullets = ctx => [...ctx.txt.querySelectorAll('.sl-bul li')].map(li => { const b = li.querySelector('b'); const n = b ? b.textContent.replace(':', '').trim() : ''; return { n, d: b ? li.textContent.replace(b.textContent, '').trim() : li.textContent.trim() }; });

  /* =================== 5.1/1 Bulatan dan bahagiannya =================== */
  L['5.1/1'] = ctx => {
    const en = ctx.en, B = bullets(ctx); /* 0 Pusat, 1 Jejari, 2 Lilitan, 3 Diameter */
    const { w, svg } = wrap(ctx);
    const KEY = ['pusat', 'jejari', 'lilitan', 'diameter'];
    const b1 = bar(B.map((b, i) => `<button type="button" class="lv-btn" data-k="${KEY[i]}">${b.n}</button>`).join('') + `<button type="button" class="lv-btn" data-l>${en ? '▶ Locus' : '▶ Lokus'}</button>`);
    const info = el(`<p class="lv-info" style="font-weight:600">${en ? 'Tap a part of the circle, or drag the orange and green dots.' : 'Ketik satu bahagian bulatan, atau seret titik jingga dan hijau.'}</p>`);
    w.append(b1, info);
    const btns = [...b1.querySelectorAll('[data-k]')];
    const S = { aR: -30, aD: -20, sel: null, busy: false };
    const W = en ? ['radius', 'diameter', 'circumference'] : ['jejari', 'diameter', 'lilitan'];
    const draw = () => {
      const sel = S.sel, rE = P(S.aR), d1 = P(S.aD), d2 = P(S.aD + 180);
      let h = `<circle cx="250" cy="225" r="160" fill="${C.tr}18" stroke="${C.tr}" stroke-width="3.5"/>`;
      if (sel === 'lilitan') h += `<circle data-a cx="250" cy="225" r="160" fill="none" stroke="${C.tr}" stroke-width="10" stroke-opacity=".55"/>`;
      if (sel === 'jejari') h += LN([CX, CY], rE, C.pa, 12, ' stroke-opacity=".35" stroke-linecap="round"');
      if (sel === 'diameter') h += LN(d1, d2, C.gr, 12, ' stroke-opacity=".35" stroke-linecap="round"');
      if (sel === 'pusat') h += `<circle cx="250" cy="225" r="16" fill="${C.tx}33" stroke="${C.tx}" stroke-width="2"/>`;
      h += `<circle cx="250" cy="225" r="160" fill="none" stroke="#000000" stroke-opacity="0" stroke-width="18" data-p="lilitan"/>`;
      h += DOT([CX, CY], C.tx) + LB(234, 237, 'O', C.tx);
      h += LN([CX, CY], rE, C.pa); h += LB(...P(S.aR - 6.2, 92.4), W[0], C.pa, 16);
      h += LN(d1, d2, C.gr); h += LB(...P(S.aD + 180 - 16.4, 93.4), W[1], C.gr, 16);
      h += LB(185.7, 54.3, W[2], C.tr, 16, 'Space Grotesk', 'middle', ' data-p="lilitan"');
      h += LN([CX, CY], rE, '#000000', 16, ' stroke-opacity="0" data-p="jejari"') + LN(d1, d2, '#000000', 16, ' stroke-opacity="0" data-p="diameter"');
      h += `<circle cx="250" cy="225" r="14" fill="#000000" fill-opacity="0" data-p="pusat"/>`;
      h += `<circle class="lv-drag" data-d="r" cx="${fx(rE[0])}" cy="${fx(rE[1])}" r="9" fill="${C.pa}" stroke="${C.tx}" stroke-width="2.5"/>`;
      h += `<circle class="lv-drag" data-d="d" cx="${fx(d1[0])}" cy="${fx(d1[1])}" r="9" fill="${C.gr}" stroke="${C.tx}" stroke-width="2.5"/>`;
      svg.innerHTML = ctx.th(h);
      if (sel === 'lilitan') lukisMasuk(svg.querySelector('[data-a]'));
    };
    const pilih = k => {
      S.sel = k; togol(btns, btns.find(b => b.dataset.k === k)); const b = B[KEY.indexOf(k)];
      info.innerHTML = `<b>${b.n}:</b> ${b.d}` + (k === 'diameter' || k === 'jejari' ? ` <span style="color:var(--mu)">(${en ? 'diameter = 2 × radius' : 'diameter = 2 × jejari'})</span>` : '');
      draw();
    };
    btns.forEach(b => b.onclick = () => pilih(b.dataset.k));
    svg.addEventListener('click', e => { const p = e.target.closest('[data-p]'); if (p && !S.busy) pilih(p.dataset.p); });
    seret(svg, (d, p) => { if (S.busy) return; const a = Math.round(angOf(p)); if (d === 'r') S.aR = a; else S.aD = a; draw(); }, d => { if (!S.busy) pilih(d === 'r' ? 'jejari' : 'diameter'); });
    /* lokus: titik bergerak sama jarak dari O */
    b1.querySelector('[data-l]').onclick = () => {
      if (S.busy) return; S.busy = true; togol(btns, null);
      info.innerHTML = en ? `A point moves while staying <b>the same distance</b> from O …` : `Satu titik bergerak dengan jarak <b>yang sama</b> dari O …`;
      anim(2600, t => {
        const a = -90 + 360 * t, q = P(a);
        let h = `<circle cx="250" cy="225" r="160" fill="none" stroke="${C.dim}" stroke-width="2" stroke-dasharray="4 8"/>`;
        if (t > 0) h += t >= 1 ? `<circle cx="250" cy="225" r="160" fill="${C.tr}18" stroke="${C.tr}" stroke-width="3.5"/>` : `<path d="${lengk(-90, a)}" fill="none" stroke="${C.tr}" stroke-width="3.5"/>`;
        h += LN([CX, CY], q, C.pa, 3, ' stroke-dasharray="8 6"') + DOT([CX, CY], C.tx) + LB(234, 237, 'O', C.tx) + DOT(q, C.am, 8);
        svg.innerHTML = ctx.th(h);
      }, () => { S.busy = false; info.innerHTML = `<b>${en ? 'Circle' : 'Bulatan'}</b> — ${ctx.txt.querySelector('.sl-def p').textContent.replace(/^\s*(Bulatan|A circle)\s*/, '')}`; setTimeout(() => { if (live(svg) && !S.busy) draw(); }, 1200); }, svg);
    };
    draw();
  };

  /* =================== 5.1/2 Perentas, lengkok, sektor, tembereng =================== */
  L['5.1/2'] = ctx => {
    const en = ctx.en, B = bullets(ctx); /* Perentas, Lengkok, Sektor, Tembereng */
    const KEY = ['perentas', 'lengkok', 'sektor', 'tembereng'];
    const { w, svg } = wrap(ctx);
    const b1 = bar(B.map((b, i) => `<button type="button" class="lv-btn" data-k="${KEY[i]}">${b.n}</button>`).join('') + `<button type="button" class="lv-btn" data-m hidden>${en ? 'Minor ↔ Major' : 'Minor ↔ Major'}</button>`);
    const info = el(`<p class="lv-info" style="font-weight:600">${en ? 'Tap a part, then drag its dots along the circumference.' : 'Ketik satu bahagian, kemudian seret titiknya di sepanjang lilitan.'}</p>`);
    w.append(b1, info);
    const btns = [...b1.querySelectorAll('[data-k]')], mb = b1.querySelector('[data-m]');
    const S = { sektor: [-80, -20], tembereng: [70, 160], perentas: [-135, -170], lengkok: [-125, -100], sel: null };
    const W = en ? { sektor: 'sector', tembereng: 'segment', perentas: 'chord', lengkok: 'arc' } : { sektor: 'sektor', tembereng: 'tembereng', perentas: 'perentas', lengkok: 'lengkok' };
    const mid = (s, e) => s + span(s, e) / 2;
    const draw = () => {
      const sel = S.sel, [ss, se] = S.sektor, [ts, te] = S.tembereng, [c1, c2] = S.perentas, [ls, le] = S.lengkok;
      let h = `<circle cx="250" cy="225" r="160" fill="none" stroke="${C.tr}" stroke-width="3.5"/>`;
      h += `<path d="${sekt(ss, se)}" fill="${C.pu}${sel === 'sektor' ? '77' : '44'}" stroke="${C.pu}" stroke-width="${sel === 'sektor' ? 5 : 3}" data-p="sektor"/>`;
      h += `<path d="${temb(ts, te)}" fill="${C.am}${sel === 'tembereng' ? '77' : '44'}" stroke="${C.am}" stroke-width="${sel === 'tembereng' ? 5 : 3}" data-p="tembereng"/>`;
      if (sel === 'perentas') h += LN(P(c1), P(c2), C.pa, 12, ' stroke-opacity=".35" stroke-linecap="round"');
      h += LN(P(c1), P(c2), C.pa) + LN(P(c1), P(c2), '#000000', 18, ' stroke-opacity="0" data-p="perentas"');
      h += DOT([CX, CY], C.tx) + LB(264, 249, 'O', C.tx);
      h += LB(...P(mid(ss, se) + 2.7, 83.5), W.sektor, C.pu, 15, 'Space Grotesk', 'middle', ' data-p="sektor"');
      h += LB(...P(mid(ts, te) + 2.8, 134.6), W.tembereng, C.am, 15, 'Space Grotesk', 'middle', ' data-p="tembereng"');
      const hs = Math.min(span(c1, c2), span(c2, c1)) / 2, cmA = span(c1, c2) > 180 ? mid(c2, c1) : mid(c1, c2);
      h += LB(...P(cmA + 5.5, Math.max(30, 160 * Math.cos(rad(hs)) - 51.6)), W.perentas, C.pa, 15, 'Space Grotesk', 'middle', ' data-p="perentas"');
      h += `<path d="${lengk(ls, le)}" fill="none" stroke="${C.gr}" stroke-width="${sel === 'lengkok' ? 10 : 7}"/>`;
      h += `<path d="${lengk(ls, le)}" fill="none" stroke="#000000" stroke-opacity="0" stroke-width="20" data-p="lengkok"/>`;
      h += LB(...P(mid(ls, le) - 0.2, 180.5), W.lengkok, C.gr, 15, 'Space Grotesk', 'middle', ' data-p="lengkok"');
      if (sel) { const [a, b] = S[sel]; h += HANDLE(P(a), 0) + HANDLE(P(b), 1); }
      svg.innerHTML = ctx.th(h);
      if (sel) {
        const b = B[KEY.indexOf(sel)]; let x = '';
        if (sel === 'perentas') { const k = dist(P(c1), P(c2)) / (2 * R); x = k > 0.995 ? (en ? ' — this chord is a <b>diameter</b> (the longest chord)!' : ' — perentas ini ialah <b>diameter</b> (perentas paling panjang)!') : ` <span style="color:var(--mu)">(${en ? 'length' : 'panjang'} = ${k.toFixed(2)} × diameter)</span>`; }
        else { const mj = span(...S[sel]) > 180; x = ` <span style="color:var(--mu)">(${en ? (mj ? 'major ' : 'minor ') + W[sel] : W[sel] + (mj ? ' major' : ' minor')})</span>`; }
        info.innerHTML = `<b>${b.n}:</b> ${b.d}${x}`;
      }
    };
    const pilih = k => { S.sel = k; togol(btns, btns.find(b => b.dataset.k === k)); mb.hidden = k === 'perentas'; draw(); };
    btns.forEach(b => b.onclick = () => pilih(b.dataset.k));
    mb.onclick = () => { const k = S.sel; if (!k || k === 'perentas') return; S[k] = [S[k][1], S[k][0]]; draw(); };
    svg.addEventListener('click', e => { const p = e.target.closest('[data-p]'); if (p) pilih(p.dataset.p); });
    seret(svg, (d, p) => {
      const k = S.sel; if (!k) return; const a = Math.round(angOf(p)), o = S[k][1 - d];
      if (Math.min(span(a, o), span(o, a)) < 8) return; S[k][+d] = a; draw();
    });
    draw();
  };

  /* =================== 5.1/3 Contoh 1: kenal pasti a – f =================== */
  L['5.1/3'] = ctx => {
    const en = ctx.en, { w, svg } = wrap(ctx); svg.style.maxHeight = '36vh';
    const NM = en ? ['Chord', 'Diameter', 'Radius', 'Circumference', 'Sector', 'Arc'] : ['Perentas', 'Diameter', 'Jejari', 'Lilitan', 'Sektor', 'Lengkok'];
    const ORD = [2, 5, 0, 4, 3, 1], HURUF = 'abcdef';
    const HL = [
      LN([127.4, 122.2], [127.4, 327.8], C.pa, 12, ' stroke-opacity=".45" stroke-linecap="round"'),
      LN([222.2, 67.4], [277.8, 382.6], C.gr, 12, ' stroke-opacity=".45" stroke-linecap="round"'),
      LN([250, 225], [330, 86.4], C.am, 12, ' stroke-opacity=".45" stroke-linecap="round"'),
      `<circle cx="250" cy="225" r="160" fill="none" stroke="${C.tr}" stroke-width="11" stroke-opacity=".5"/>`,
      `<path d="M250 225 L372.6 327.8 A160 160 0 0 0 407.6 197.2 Z" fill="${C.pu}66" stroke="${C.pu}" stroke-width="6"/>`,
      `<path d="M404.5 183.6 A160 160 0 0 0 363.1 111.9" fill="none" stroke="${C.tr}" stroke-width="13" stroke-opacity=".55" stroke-linecap="round"/>`
    ];
    const POS = [[112, 231], [241.4, 132.2], [274.6, 163.3], [158, 390.3], [342.7, 255.8], [409.3, 139]];
    const ov = lapis(svg), hit = lapis(svg);
    hit.innerHTML = ctx.th(POS.map((p, i) => `<circle cx="${p[0]}" cy="${p[1] - 7}" r="17" fill="#000000" fill-opacity="0" data-i="${i}" style="cursor:pointer"/>`).join(''));
    const chips = el(`<div class="lv-chips">${[...HURUF].map((h, i) => `<button type="button" class="lv-chip" data-i="${i}"><i>${h}</i><br>?</button>`).join('')}</div>`);
    const nb = bar(ORD.map(k => `<button type="button" class="lv-btn" data-n="${k}" style="min-height:34px;padding:0 9px;font-size:.92em">${NM[k]}</button>`).join(''));
    const kb = bar(`<button type="button" class="lv-btn" data-k>${en ? 'Check my answers' : 'Semak jawapan saya'}</button><span class="lv-fb" aria-live="polite"></span>`);
    w.append(chips, nb, kb);
    const ch = [...chips.querySelectorAll('.lv-chip')], fb = kb.querySelector('.lv-fb'), jaw = Array(6).fill(-1);
    let act = 0;
    const papar = () => {
      ch.forEach((c, i) => { c.innerHTML = `<i>${HURUF[i]}</i><br>${jaw[i] < 0 ? '?' : NM[jaw[i]]}`; c.style.outline = i === act ? '3px solid var(--c)' : ''; });
      ov.innerHTML = act >= 0 ? ctx.th(HL[act] + `<circle cx="${POS[act][0]}" cy="${POS[act][1] - 7}" r="16" fill="none" stroke="${C.am}" stroke-width="3"/>`) : '';
    };
    const aktif = i => { act = i; fb.textContent = ''; papar(); };
    ch.forEach((c, i) => c.onclick = () => aktif(i));
    hit.addEventListener('click', e => { const c = e.target.closest('[data-i]'); if (c) aktif(+c.dataset.i); });
    nb.querySelectorAll('[data-n]').forEach(b => b.onclick = () => {
      if (act < 0) return; jaw[act] = +b.dataset.n; ch[act].classList.remove('ok', 'no');
      const nx = [1, 2, 3, 4, 5, 6].map(k => (act + k) % 6).find(i => jaw[i] < 0); act = nx == null ? act : nx; papar();
    });
    kb.querySelector('[data-k]').onclick = () => {
      let ok = 0; ch.forEach((c, i) => { const b = jaw[i] === i; c.classList.toggle('ok', b); c.classList.toggle('no', !b); if (b) ok++; });
      fb.className = 'lv-fb ' + (ok === 6 ? 'ok' : 'no'); fb.textContent = ok === 6 ? (en ? '6/6 Excellent! 🎉' : '6/6 Hebat! 🎉') : `${ok}/6`;
      if (ok === 6) ctx.revealAll();
    };
    papar();
  };

  /* =================== 5.1/4 Bina bulatan & diameter melalui Q (Q boleh diseret) =================== */
  L['5.1/4'] = ctx => {
    const en = ctx.en, { w, svg } = wrap(ctx); lukisAnim(ctx);
    w.append(el(`<p class="lv-info" style="font-weight:600;color:var(--mu)">${en ? 'Drag point Q: the diameter always passes through Q and O.' : 'Seret titik Q: diameter sentiasa melalui Q dan O.'}</p>`));
    const qc = [...svg.querySelectorAll('circle')].find(c => c.getAttribute('cx') === '187.6');
    const qt = [...svg.querySelectorAll('text')].find(t => t.textContent === 'Q');
    const g6 = svg.querySelector('g[data-o="6"]'), dl = g6 && g6.querySelector('line'), dt = g6 && g6.querySelector('text');
    if (!qc || !qt || !dl || !dt) return;
    const hit = lapis(svg);
    const set = (q) => {
      qc.setAttribute('cx', fx(q[0])); qc.setAttribute('cy', fx(q[1])); qt.setAttribute('x', fx(q[0] - 14)); qt.setAttribute('y', fx(q[1] - 6));
      const a = deg(Math.atan2(q[1] - CY, q[0] - CX)), p1 = P(a), p2 = P(a + 180), lp = P(a + 180 + 7.7, 117.7);
      dl.setAttribute('x1', fx(p1[0])); dl.setAttribute('y1', fx(p1[1])); dl.setAttribute('x2', fx(p2[0])); dl.setAttribute('y2', fx(p2[1]));
      dt.setAttribute('x', fx(lp[0])); dt.setAttribute('y', fx(lp[1]));
      hit.innerHTML = ctx.th(`<circle class="lv-drag" data-d="q" cx="${fx(q[0])}" cy="${fx(q[1])}" r="12" fill="${C.am}" fill-opacity=".25" stroke="${C.am}" stroke-width="2" stroke-dasharray="3 3"/>`);
    };
    hit.innerHTML = ctx.th(`<circle class="lv-drag" data-d="q" cx="187.6" cy="189" r="12" fill="${C.am}" fill-opacity=".25" stroke="${C.am}" stroke-width="2" stroke-dasharray="3 3"/>`);
    seret(svg, (d, p) => { const dx = p.x - CX, dy = p.y - CY, r = Math.hypot(dx, dy); if (r < 1) return; const k = Math.max(25, Math.min(145, r)) / r; set([CX + dx * k, CY + dy * k]); });
  };

  /* =================== 5.1/5 Bina perentas PA = 4 cm (P boleh diseret) =================== */
  L['5.1/5'] = ctx => {
    const en = ctx.en, { w, svg } = wrap(ctx);
    const pc = [...svg.querySelectorAll('circle')].find(c => c.getAttribute('cx') === '170.0');
    const pt = [...svg.querySelectorAll('text')].find(t => t.textContent === 'P');
    const g2 = svg.querySelector('g[data-o="2"]'), g5 = svg.querySelector('g[data-o="5"]');
    if (!pc || !pt || !g2 || !g5) { lukisAnim(ctx); return; }
    const ac = g2.querySelector('circle'), at = g2.querySelector('text'), ln = g5.querySelector('line'), lt = g5.querySelector('text');
    /* lengkok jangka lukis (langkah 3) dimasukkan ke kumpulan titik A */
    const kp = document.createElementNS(NS, 'path'); g2.insertBefore(kp, g2.firstChild);
    const hit = lapis(svg);
    const set = a => {
      const p = P(a), q = P(a + 60);
      pc.setAttribute('cx', fx(p[0])); pc.setAttribute('cy', fx(p[1])); pt.setAttribute('x', fx(p[0] - 14)); pt.setAttribute('y', fx(p[1] - 8));
      ac.setAttribute('cx', fx(q[0])); ac.setAttribute('cy', fx(q[1])); at.setAttribute('x', fx(q[0] + 14)); at.setAttribute('y', fx(q[1] - 8));
      ln.setAttribute('x1', fx(p[0])); ln.setAttribute('y1', fx(p[1])); ln.setAttribute('x2', fx(q[0])); ln.setAttribute('y2', fx(q[1]));
      const m = P(a + 30, 172); lt.setAttribute('x', fx(m[0])); lt.setAttribute('y', fx(m[1]));
      const d0 = ang(p, q); kp.setAttribute('d', arc(p, 160, d0 - 14, d0 + 14));
      hit.innerHTML = ctx.th(`<circle class="lv-drag" data-d="p" cx="${fx(p[0])}" cy="${fx(p[1])}" r="12" fill="${C.am}" fill-opacity=".25" stroke="${C.am}" stroke-width="2" stroke-dasharray="3 3"/>`);
    };
    kp.setAttribute('fill', 'none'); kp.setAttribute('stroke', ctx.th(C.mu)); kp.setAttribute('stroke-width', '2.5'); kp.setAttribute('stroke-dasharray', '7 5');
    { const p = [170, 86.4], d0 = ang(p, [330, 86.4]); kp.setAttribute('d', arc(p, 160, d0 - 14, d0 + 14)); hit.innerHTML = ctx.th(`<circle class="lv-drag" data-d="p" cx="170" cy="86.4" r="12" fill="${C.am}" fill-opacity=".25" stroke="${C.am}" stroke-width="2" stroke-dasharray="3 3"/>`); }
    lukisAnim(ctx);
    w.append(el(`<p class="lv-info" style="font-weight:600;color:var(--mu)">${en ? 'Drag point P around the circle: the arc of radius 4 cm always cuts the circumference at A.' : 'Seret titik P pada lilitan: lengkok berjejari 4 cm sentiasa memotong lilitan di A.'}</p>`));
    seret(svg, (d, p) => set(Math.round(angOf(p))));
  };

  /* =================== 5.1/6 Bina sektor 50° (B boleh diseret) =================== */
  L['5.1/6'] = ctx => {
    const en = ctx.en, { w, svg } = wrap(ctx);
    const g3 = svg.querySelector('g[data-o="3"]'), g5 = svg.querySelector('g[data-o="5"]');
    if (!g3 || !g5) { lukisAnim(ctx); return; }
    const bc = g3.querySelector('circle'), bt = g3.querySelector('text'), sp = g5.querySelector('path'), st = g5.querySelector('text');
    const info = el(`<p class="lv-info" style="font-weight:600;color:var(--mu)">${en ? 'Drag point B to change ∠AOB.' : 'Seret titik B untuk mengubah ∠AOB.'}</p>`);
    const hit = lapis(svg);
    const hnd = b => { hit.innerHTML = ctx.th(`<circle class="lv-drag" data-d="b" cx="${fx(b[0])}" cy="${fx(b[1])}" r="13" fill="${C.am}" fill-opacity=".25" stroke="${C.am}" stroke-width="2" stroke-dasharray="3 3"/>`); };
    const set = th => {
      const aB = 90 - th, b = P(aB), lb = P(90 - 0.974 * th, 83.8), tb = P(aB + 0.6, 182.5);
      bc.setAttribute('cx', fx(b[0])); bc.setAttribute('cy', fx(b[1])); bt.textContent = th + '°'; bt.setAttribute('x', fx(lb[0])); bt.setAttribute('y', fx(lb[1]));
      sp.setAttribute('d', `M250 225 L250.0 385.0 A160 160 0 ${th > 180 ? 1 : 0} 0 ${fx(b[0])} ${fx(b[1])} Z`); st.setAttribute('x', fx(tb[0])); st.setAttribute('y', fx(tb[1]));
      hnd(b); info.innerHTML = en ? `∠AOB = <b>${th}°</b> → sector AOB` : `∠AOB = <b>${th}°</b> → sektor AOB`;
    };
    hnd([372.6, 327.8]);
    lukisAnim(ctx); w.append(info);
    seret(svg, (d, p) => { const th = Math.round(nrm(90 - angOf(p))); if (th < 10 || th > 350) return; set(th); });
  };

  /* =================== 5.2/1 Ciri-ciri bulatan: penjelajah 4 mod =================== */
  L['5.2/1'] = ctx => {
    const en = ctx.en, B = bullets(ctx), orig = ctx.fig.querySelector('svg');
    const cap = orig ? [...orig.querySelectorAll('text')].slice(-2).map(t => t.textContent) : ['', ''];
    const { w, svg } = wrap(ctx);
    const MOD = [['sim', en ? 'Symmetry' : 'Paksi simetri'], ['ser', en ? 'Perpendicular' : 'Serenjang'], ['pus', en ? 'Centre' : 'Pusat'], ['sam', en ? 'Equal chords' : 'Sama panjang']];
    const b1 = bar(MOD.map(m => `<button type="button" class="lv-btn${m[0] === 'ser' ? ' on' : ''}" data-m="${m[0]}" style="min-height:36px;padding:0 10px">${m[1]}</button>`).join('') + `<button type="button" class="lv-btn" data-f hidden style="min-height:36px;padding:0 10px">${en ? '▶ Fold' : '▶ Lipat'}</button>`);
    const info = el(`<p class="lv-info" style="font-weight:600"></p>`);
    w.append(b1, info);
    const btns = [...b1.querySelectorAll('[data-m]')], fbtn = b1.querySelector('[data-f]');
    const J = en ? 'r' : 'j';
    const S = { m: 'ser', ser: [-135, 135], sim: 0, fold: 1, pus: [-110, -20, 160], sam: [-150, 60, 40] };
    const sudutTegak = (Sp, u, v) => `<path d="M${fx(Sp[0] + u[0] * 14)} ${fx(Sp[1] + u[1] * 14)} L${fx(Sp[0] + u[0] * 14 + v[0] * 14)} ${fx(Sp[1] + u[1] * 14 + v[1] * 14)} L${fx(Sp[0] + v[0] * 14)} ${fx(Sp[1] + v[1] * 14)}" fill="none" stroke="${C.tx}" stroke-width="2"/>`;
    const unit = (a, b) => { const d = dist(a, b) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
    const bisek = (a, b) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u = unit(m, [CX, CY]); return LN([m[0] - u[0] * 60, m[1] - u[1] * 60], [CX + u[0] * 130, CY + u[1] * 130], C.am, 2.5, ' stroke-dasharray="8 6"'); };
    const draw = () => {
      let h = '';
      if (S.m === 'ser') {
        const [a1, a2] = S.ser, M = P(a1), N = P(a2), Sm = [(M[0] + N[0]) / 2, (M[1] + N[1]) / 2];
        const so = dist(Sm, [CX, CY]); const phi = so > 2 ? deg(Math.atan2(Sm[1] - CY, Sm[0] - CX)) : nrm(ang(M, N) + 90);
        h += `<circle cx="250" cy="225" r="160" fill="${C.tr}18" stroke="${C.tr}" stroke-width="3.5"/>`;
        h += LN(P(phi + 180), P(phi), C.am, 2.5, ' stroke-dasharray="8 6"') + LN(M, N, C.pa);
        h += DOT([CX, CY], C.tx) + LB(...(a1 === -135 && a2 === 135 ? [266, 219] : [CX + 16, CY - 6]), 'O', C.tx);
        h += LB(...P(a1 - 2.8, 174.3), 'M', C.tx) + LB(...P(a2 - 1.3, 186.9), 'N', C.tx);
        if (so > 2) { h += LN(Sm, [CX, CY], C.tx, 2); h += sudutTegak(Sm, unit(Sm, [CX, CY]), unit(Sm, M)); }
        h += LB(250, 430, cap[0], C.tx, 15, 'Inter') + LB(250, 450, cap[1], C.tx, 15, 'Inter');
        h += HANDLE(M, 0) + HANDLE(N, 1);
        const k = dist(M, Sm) / R;
        info.innerHTML = `MS = SN = <b>${k.toFixed(2)}${J}</b> &nbsp;·&nbsp; ${en ? 'S is the midpoint of MN' : 'S ialah titik tengah MN'}`;
      } else if (S.m === 'sim') {
        const a = S.sim, s = S.fold, half = `M${fx(P(a)[0])} ${fx(P(a)[1])} A160 160 0 0 1 ${fx(P(a + 180)[0])} ${fx(P(a + 180)[1])} Z`;
        h += `<circle cx="250" cy="225" r="160" fill="${C.tr}18" stroke="${C.tr}" stroke-width="3.5"/>`;
        h += `<path d="${half}" fill="${C.pu}55" stroke="${C.pu}" stroke-width="3" transform="translate(250 225) rotate(${fx(a)}) scale(1 ${s.toFixed(3)}) rotate(${fx(-a)}) translate(-250 -225)"/>`;
        h += LN(P(a), P(a + 180), C.am, 3, ' stroke-dasharray="10 7"') + DOT([CX, CY], C.tx) + LB(CX + 16, CY + 22, 'O', C.tx);
        h += HANDLE(P(a), 0);
        info.innerHTML = B[0] ? B[0].d : '';
      } else if (S.m === 'pus') {
        const [pa, qa, ra] = S.pus, p = P(pa), q = P(qa), r = P(ra);
        h += `<circle cx="250" cy="225" r="160" fill="none" stroke="${C.tr}" stroke-width="3.5"/>` + LN(p, q, C.pa, 3) + LN(p, r, C.pa, 3) + bisek(p, q) + bisek(p, r);
        h += DOT([CX, CY], C.gr, 7) + LB(CX + 18, CY + 20, 'O', C.gr);
        [[p, 'P', pa], [q, 'Q', qa], [r, 'R', ra]].forEach(([x, n, a]) => { h += LB(...P(a, 182), n, C.tx); });
        h += HANDLE(p, 0) + HANDLE(q, 1) + HANDLE(r, 2);
        info.innerHTML = B[2] ? B[2].d : '';
      } else {
        const [a, b, wd] = S.sam, A1 = P(a), B1 = P(a + wd), A2 = P(b), B2 = P(b + wd);
        h += `<circle cx="250" cy="225" r="160" fill="${C.tr}18" stroke="${C.tr}" stroke-width="3.5"/>`;
        h += `<path d="${lengk(a, a + wd)}" fill="none" stroke="${C.gr}" stroke-width="7"/><path d="${lengk(b, b + wd)}" fill="none" stroke="${C.gr}" stroke-width="7"/>`;
        h += LN(A1, B1, C.pa) + LN(A2, B2, C.pa);
        [[A1, B1], [A2, B2]].forEach(([x, y]) => { const m = [(x[0] + y[0]) / 2, (x[1] + y[1]) / 2]; h += LN([CX, CY], m, C.am, 2.5, ' stroke-dasharray="7 5"') + sudutTegak(m, unit(m, [CX, CY]), unit(m, x)); });
        h += DOT([CX, CY], C.tx) + LB(CX, CY - 12, 'O', C.tx);
        h += HANDLE(A1, 0) + HANDLE(B1, 1) + HANDLE(A2, 2);
        const dd = 160 * Math.cos(rad(wd / 2)) / R;
        info.innerHTML = `${B[3] ? B[3].d : ''} ${B[4] ? B[4].d : ''} <span style="color:var(--mu)">(${en ? 'distance' : 'jarak'} = ${dd.toFixed(2)}${J})</span>`;
      }
      svg.innerHTML = ctx.th(h);
    };
    btns.forEach(b => b.onclick = () => { S.m = b.dataset.m; S.fold = 1; togol(btns, b); fbtn.hidden = S.m !== 'sim'; draw(); });
    fbtn.onclick = () => { const s0 = S.fold, s1 = s0 > 0 ? -1 : 1; anim(1100, t => { S.fold = s0 + (s1 - s0) * (0.5 - Math.cos(Math.PI * t) / 2); draw(); }, null, svg); };
    seret(svg, (d, p) => {
      const a = Math.round(angOf(p)); d = +d;
      if (S.m === 'ser') { const o = S.ser[1 - d]; if (Math.min(span(a, o), span(o, a)) < 12) return; S.ser[d] = a; }
      else if (S.m === 'sim') S.sim = a;
      else if (S.m === 'pus') { if (S.pus.some((o, i) => i !== d && Math.min(span(a, o), span(o, a)) < 12)) return; S.pus[d] = a; }
      else { if (d === 0) S.sam[0] = a; else if (d === 2) S.sam[1] = a; else { const wd = nrm(a - S.sam[0]); if (wd < 15 || wd > 175) return; S.sam[2] = wd; } }
      draw();
    });
    draw();
  };

  /* ---------- pembantu togol tindanan pada rajah asal ---------- */
  function tindanan(ctx, w, svg, list) {
    const g = lapis(svg), b = bar(list.map((x, i) => `<button type="button" class="lv-btn" data-t="${i}" style="min-height:36px;padding:0 10px">${x[0]}</button>`).join(''));
    w.append(b); const btns = [...b.querySelectorAll('[data-t]')], on = new Set();
    const draw = () => { g.innerHTML = ctx.th([...on].sort().map(i => list[i][1]).join('')); g.querySelectorAll('[data-a]').forEach(n => lukisMasuk(n)); };
    btns.forEach(x => x.onclick = () => { const i = +x.dataset.t; if (on.has(i)) on.delete(i); else on.add(i); x.classList.toggle('on', on.has(i)); draw(); if (list[i][2]) list[i][2](on.has(i)); });
    return b;
  }

  /* =================== 5.2/2 Contoh 2 =================== */
  L['5.2/2'] = ctx => {
    const en = ctx.en, { w, svg } = wrap(ctx), O = [250, 225], N = [153.7, 352.8], K = [153.7, 225], M = [153.7, 97.2];
    tindanan(ctx, w, svg, [
      ['△ONK', `<polygon points="250,225 153.7,352.8 153.7,225" fill="${C.gr}33" stroke="${C.gr}" stroke-width="2"/>` + LB(201.9, 244, '6 cm', C.am, 15) + LB(126, 294, '8 cm', C.am, 15) + LB(216, 300, '?', C.gr, 18)],
      ['∠ONK = ∠OMK', LN(O, M, C.gr, 2.5, ' stroke-dasharray="7 5"') + `<path d="${arc(N, 30, ang(N, O), ang(N, K), true)}" fill="${C.pk}55" stroke="${C.pk}" stroke-width="2"/><path d="${arc(M, 30, ang(M, O), ang(M, K), true)}" fill="${C.pk}55" stroke="${C.pk}" stroke-width="2"/>`]
    ]);
    cuba(ctx, [{ l: 'ON =', a: 10, u: ' cm' }], true);
  };

  /* =================== 5.2/3 Contoh 3 =================== */
  L['5.2/3'] = ctx => {
    const { w, svg } = wrap(ctx), en = ctx.en;
    const tick = x => LN([x - 3, 282], [x - 3, 303], C.am, 2.5) + LN([x + 3, 282], [x + 3, 303], C.am, 2.5);
    tindanan(ctx, w, svg, [
      ['△OSM', `<polygon points="250,225 250,292.6 105,292.6" fill="${C.gr}33" stroke="none"/>` + LB(177.5, 318, '?', C.gr, 18)],
      ['MS = SN', tick(177.5) + tick(322.5)]
    ]);
    cuba(ctx, [{ l: 'MS =', a: 12, u: ' cm' }, { l: 'MN =', a: 24, u: ' cm' }], true);
    void en;
  };

  /* =================== 5.2/4 Contoh 4 =================== */
  L['5.2/4'] = ctx => {
    const { w, svg } = wrap(ctx), en = ctx.en;
    tindanan(ctx, w, svg, [
      ['△OPR', `<polygon points="250,225 250,149.9 108.7,149.9" fill="${C.gr}33" stroke="none"/>` + LB(226, 194, '8 cm', C.am, 15, 'Space Grotesk', 'end') + LB(330, 140, '30 cm', C.am, 15)],
      [en ? 'Arcs RMS & TNU' : 'Lengkok RMS & TNU', `<path data-a d="${lengk(-152, -28)}" fill="none" stroke="${C.am}" stroke-width="8" stroke-linecap="round"/><path data-a d="${lengk(28, 152)}" fill="none" stroke="${C.am}" stroke-width="8" stroke-linecap="round"/>`]
    ]);
    cuba(ctx, [{ l: 'PR =', a: 15, u: ' cm' }, { l: 'OR =', a: 17, u: ' cm' }], true);
  };

  /* =================== 5.2/5 Pusat bulatan: P, Q, R boleh diseret =================== */
  L['5.2/5'] = ctx => {
    const en = ctx.en, { w, svg } = wrap(ctx);
    const lines = [...svg.children].filter(n => n.tagName === 'line'), tx = n => [...svg.children].find(t => t.tagName === 'text' && t.textContent === n);
    const g1 = svg.querySelector('g[data-o="1"] line'), g3 = svg.querySelector('g[data-o="3"] line'), tP = tx('P'), tQ = tx('Q'), tR = tx('R');
    if (lines.length < 2 || !g1 || !g3 || !tP || !tQ || !tR) { lukisAnim(ctx); return; }
    const A = [-110, -20, 160], hit = lapis(svg);
    const setL = (l, a, b) => { l.setAttribute('x1', fx(a[0])); l.setAttribute('y1', fx(a[1])); l.setAttribute('x2', fx(b[0])); l.setAttribute('y2', fx(b[1])); };
    const hnd = () => { hit.innerHTML = ctx.th(A.map((a, i) => { const p = P(a); return `<circle class="lv-drag" data-d="${i}" cx="${fx(p[0])}" cy="${fx(p[1])}" r="12" fill="${C.am}" fill-opacity=".25" stroke="${C.am}" stroke-width="2" stroke-dasharray="3 3"/>`; }).join('')); };
    const bis = (l, a, b) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = dist(m, [CX, CY]) || 1, u = [(CX - m[0]) / d, (CY - m[1]) / d]; setL(l, [m[0] - u[0] * 60, m[1] - u[1] * 60], [CX + u[0] * 127, CY + u[1] * 127]); };
    const set = () => {
      const [p, q, r] = A.map(a => P(a)); setL(lines[0], p, q); setL(lines[1], p, r); bis(g1, p, q); bis(g3, p, r);
      [[tP, A[0]], [tQ, A[1]], [tR, A[2]]].forEach(([t, a]) => { const x = P(a, 180); t.setAttribute('x', fx(x[0])); t.setAttribute('y', fx(x[1] + 6)); });
      hnd();
    };
    hnd(); lukisAnim(ctx);
    w.append(el(`<p class="lv-info" style="font-weight:600;color:var(--mu)">${en ? 'Drag P, Q or R: the two perpendicular bisectors still meet at O.' : 'Seret P, Q atau R: kedua-dua pembahagi dua sama serenjang tetap bertemu di O.'}</p>`));
    seret(svg, (d, p) => { const a = Math.round(angOf(p)); if (A.some((o, i) => i !== +d && Math.min(span(a, o), span(o, a)) < 15)) return; A[+d] = a; set(); });
  };

  /* =================== 5.2/6 Contoh 5 tingkap =================== */
  L['5.2/6'] = ctx => {
    const { w, svg } = wrap(ctx);
    tindanan(ctx, w, svg, [
      ['△OTU', `<polygon points="250,225 309.9,225 309.9,76.7" fill="${C.gr}33" stroke="none"/>` + LN([250, 225], [309.9, 76.7], C.gr, 3) + LB(266, 150, '13 cm', C.gr, 15, 'Space Grotesk', 'end') + LB(318, 150, '12 cm', C.am, 15, 'Space Grotesk', 'start')],
      ['△OQP', `<polygon points="250,225 102.3,225 102.3,163.5" fill="${C.pk}33" stroke="none"/>` + LN([250, 225], [102.3, 163.5], C.pk, 3) + LB(182, 182, '13 cm', C.pk, 15)]
    ]);
    cuba(ctx, [{ l: 'OT =', a: 5, u: ' cm' }, { l: 'OQ =', a: 12, u: ' cm' }, { l: 'PR =', a: 10, u: ' cm' }], true);
  };

  /* =================== 5.3/1 Lilitan ÷ diameter: gulung bulatan =================== */
  L['5.3/1'] = ctx => {
    const en = ctx.en, orig = ctx.fig.querySelector('svg'), cap = orig ? [...orig.querySelectorAll('text')].pop().textContent : '';
    const { w, svg } = wrap(ctx);
    const b1 = bar(`<button type="button" class="lv-btn" data-p>${en ? '▶ Roll the circle' : '▶ Gulung bulatan'}</button><button type="button" class="lv-btn" data-r>↺</button>`);
    const info = el(`<p class="lv-info" style="font-weight:600;color:var(--mu)">${en ? 'Roll the circle one full turn to unroll its circumference.' : 'Gulung bulatan satu pusingan untuk membuka lilitannya.'}</p>`);
    w.append(b1, info);
    const asal = () => `<circle cx="250" cy="225" r="160" fill="${C.gr}18" stroke="${C.gr}" stroke-width="3.5"/>` + DOT([CX, CY], C.tx) + LN([90, 225], [410, 225], C.am) + LB(250, 213, 'd', C.am, 22) + LB(250, 430, cap, C.gr, 22, 'Inter');
    const x0 = 55, rr = 60, yb = 330, Lc = 2 * Math.PI * rr;
    let busy = false;
    const frame = (t) => {
      let h = '';
      if (t < 0.25) { const k = t / 0.25, e = 0.5 - Math.cos(Math.PI * k) / 2, cx = 250 + (x0 - 250) * e, cy = 225 + (yb - rr - 225) * e, r = 160 + (rr - 160) * e; h += `<circle cx="${fx(cx)}" cy="${fx(cy)}" r="${fx(r)}" fill="${C.gr}18" stroke="${C.gr}" stroke-width="3.5"/>` + LN([cx - r, cy], [cx + r, cy], C.am) + DOT([cx, cy + r], C.rd, 6); }
      else {
        const u = Math.min(1, (t - 0.25) / 0.75), cx = x0 + Lc * u, cy = yb - rr, a = 90 + 360 * u;
        h += LN([x0, yb], [x0 + Lc + 20, yb], C.dim, 2) + LN([x0, yb], [cx, yb], C.gr, 6, ' stroke-linecap="round"');
        h += `<circle cx="${fx(cx)}" cy="${fx(cy)}" r="${rr}" fill="${C.gr}18" stroke="${C.gr}" stroke-width="3.5"/>`;
        h += LN(P(a - 90, rr, cx, cy), P(a + 90, rr, cx, cy), C.am) + DOT(P(a, rr, cx, cy), C.rd, 6);
        if (u >= 1) {
          for (let k = 0; k <= 3; k++) { const x = x0 + 2 * rr * k; h += LN([x, yb - 10], [x, yb + 10], C.am, 3); if (k < 3) h += LB(x + rr, yb + 30, 'd', C.am, 20); }
          h += LN([x0 + Lc, yb - 10], [x0 + Lc, yb + 10], C.rd, 3);
          h += LB(250, 395, en ? 'circumference ≈ 3.14 × d' : 'lilitan ≈ 3.14 × d', C.gr, 20, 'Inter');
        }
      }
      h += LB(250, 430, cap, C.gr, 22, 'Inter');
      svg.innerHTML = ctx.th(h);
    };
    b1.querySelector('[data-p]').onclick = () => {
      if (busy) return; busy = true; info.textContent = '…';
      anim(4200, frame, () => { busy = false; info.innerHTML = en ? `The circumference is a little more than <b>3 diameters</b>: circumference ÷ diameter = π ≈ 3.142` : `Lilitan sedikit melebihi <b>3 diameter</b>: lilitan ÷ diameter = π ≈ 3.142`; }, svg);
    };
    b1.querySelector('[data-r]').onclick = () => { if (busy) return; svg.innerHTML = ctx.th(asal()); info.innerHTML = en ? 'Roll the circle one full turn to unroll its circumference.' : 'Gulung bulatan satu pusingan untuk membuka lilitannya.'; };
  };

  /* =================== 5.3/2 Luas bulatan: sektor disusun jadi segi empat tepat =================== */
  L['5.3/2'] = ctx => {
    const en = ctx.en, J = en ? 'r' : 'j', orig = ctx.fig.querySelector('svg'), tx = orig ? [...orig.querySelectorAll('text')] : [];
    const capT = tx[0] ? tx[0].innerHTML : '', capL = tx[2] ? tx[2].innerHTML : '';
    const { w, svg } = wrap(ctx);
    const b1 = bar(`<label>${en ? 'Sectors' : 'Sektor'} <input type="range" min="4" max="40" step="2" value="8" data-n></label><span class="lv-n">8</span>`);
    const b2 = bar(`<label>${en ? 'Circle' : 'Bulatan'} <input type="range" min="0" max="100" value="100" data-t></label><span style="font-weight:700;color:var(--mu)">${en ? 'Rectangle' : 'Segi empat'}</span><button type="button" class="lv-btn" data-p>▶</button>`);
    w.append(b1, b2);
    const rn = b1.querySelector('[data-n]'), nOut = b1.querySelector('.lv-n'), rt = b2.querySelector('[data-t]');
    const RR = 95;
    const draw = () => {
      const n = +rn.value, t = +rt.value / 100, e = 0.5 - Math.cos(Math.PI * t) / 2, al = 180 / n, a = 2 * Math.PI * RR / n, yb = 300;
      const x0 = 250 - Math.PI * RR / 2 + a / 4; nOut.textContent = n;
      let h = '';
      for (let i = 0; i < n; i++) {
        const phi = -90 + (i + 0.5) * 360 / n, k = Math.floor(i / 2), odd = i % 2;
        const tgt = odd ? [x0 + k * a + a / 2, yb - RR] : [x0 + k * a, yb], tdir = odd ? 90 : -90;
        const dl = ((tdir - phi) % 360 + 540) % 360 - 180;
        const ap = [250 + (tgt[0] - 250) * e, 205 + (tgt[1] - 205) * e], dir = phi + dl * e;
        const p1 = P(dir - al, RR, ap[0], ap[1]), p2 = P(dir + al, RR, ap[0], ap[1]), col = odd ? C.tr : C.gr;
        h += `<path d="M${fx(ap[0])} ${fx(ap[1])} L${fx(p1[0])} ${fx(p1[1])} A${RR} ${RR} 0 0 1 ${fx(p2[0])} ${fx(p2[1])} Z" fill="${col}44" stroke="${col}" stroke-width="${n > 24 ? 1 : 2}"/>`;
      }
      const op = Math.max(0, (e - 0.6) / 0.4).toFixed(2);
      h += `<g opacity="${op}">${LB(250, 345, capT, C.tx, 18, 'Inter')}${LB(x0 - a / 2 - 18, 255, `<tspan font-style="italic">${J}</tspan>`, C.tx, 20, 'Inter')}</g>`;
      h += LB(250, 420, capL, C.am, 24, 'Inter');
      svg.innerHTML = ctx.th(h);
    };
    let tm = null;
    rn.oninput = () => { cancelAnimationFrame(tm); draw(); }; rt.oninput = () => { cancelAnimationFrame(tm); draw(); };
    b2.querySelector('[data-p]').onclick = () => {
      cancelAnimationFrame(tm); const v0 = 0, v1 = 100, t0 = performance.now() + 500; rt.value = 0; draw();
      const f = now => { if (!live(svg)) return; const k = Math.max(0, Math.min(1, (now - t0) / 2200)); rt.value = Math.round(v0 + (v1 - v0) * k); draw(); if (k < 1) tm = requestAnimationFrame(f); };
      tm = requestAnimationFrame(f);
    };
  };

  /* ---------- bulatan mini + Cuba dulu (contoh pengiraan 5.3) ---------- */
  function mini(ctx, parts) {
    const en = ctx.en, J = en ? 'r' : 'j';
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 480 190" style="max-height:20vh" role="img" aria-label="${en ? 'Circle diagram' : 'Rajah bulatan'}"></svg></div>`);
    ctx.txt.appendChild(w);
    const svg = w.querySelector('svg'); let cur = 0, solved = false;
    const cx = 95, cy = 95, r = 80;
    const draw = (animate) => {
      const p = parts[cur]; let h = '';
      h += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${p.disc ? C.gr + '44' : C.gr + '12'}" stroke="${C.gr}" stroke-width="3"${p.disc ? ' data-f' : ''}/>`;
      if (p.sek != null) { const s = -90 - p.sek / 2, e = -90 + p.sek / 2; h += `<path d="${sekt(s, e, r, cx, cy)}" fill="${C.gr}66" stroke="${C.gr}" stroke-width="2.5"/>`; if (p.arc) h += `<path data-a d="${lengk(s, e, r, cx, cy)}" fill="none" stroke="${C.am}" stroke-width="7"/>`; h += LB(cx, cy - 26, p.thL || (p.sek + '°'), C.am, 15, 'Inter'); }
      if (p.ring) h += `<circle data-a cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.am}" stroke-width="6" transform="rotate(-90 ${cx} ${cy})"/>`;
      if (p.line === 'd') h += LN([cx - r, cy], [cx + r, cy], C.pa, 3) + LB(cx, cy + 22, p.lt || 'd', C.pa, 16, 'Inter');
      if (p.line === 'j') h += LN([cx, cy], [cx + r, cy], C.pa, 3) + LB(cx + r / 2, cy + 22, p.lt || J, C.pa, 16, 'Inter');
      h += DOT([cx, cy], C.tx, 4);
      p.rows.forEach((row, i) => { const v = row[1] != null ? row[1] : (solved ? row[2] : '?'); h += LB(205, 52 + i * 38, `${row[0]} = <tspan fill="${row[1] != null ? C.tx : C.am}">${v}</tspan>`, C.tx, 21, 'Inter', 'start'); });
      if (parts.length > 1) parts.forEach((q, i) => { const y = 14 + i * 44; h += `<g data-k="${i}" style="cursor:pointer"><rect x="418" y="${y}" width="56" height="34" rx="10" fill="${i === cur ? C.gr : C.dim}" fill-opacity="${i === cur ? 1 : .5}"/>${LB(446, y + 23, q.k, i === cur ? '#0B1220' : C.tx, 17, 'Inter')}</g>`; });
      svg.innerHTML = ctx.th(h);
      if (animate) { svg.querySelectorAll('[data-a]').forEach(n => lukisMasuk(n, 1100)); const f = svg.querySelector('[data-f]'); if (f) { f.style.transition = 'none'; f.style.fillOpacity = 0; f.getBoundingClientRect(); f.style.transition = 'fill-opacity 900ms ease'; f.style.fillOpacity = 1; } }
    };
    svg.addEventListener('click', e => { const g = e.target.closest('[data-k]'); if (g) { cur = +g.dataset.k; draw(true); } else draw(true); });
    draw(true);
    return () => { solved = true; draw(false); };
  }
  const T5 = (en) => ({ lil: en ? 'Circumference' : 'Lilitan', luas: en ? 'Area' : 'Luas', J: en ? 'r' : 'j', pl: en ? 'Length of arc' : 'Panjang lengkok', ls: en ? 'Area of sector' : 'Luas sektor' });

  L['5.3/3'] = ctx => {
    const t = T5(ctx.en);
    const ok = mini(ctx, [
      { k: '(a)', line: 'd', lt: '21 cm', ring: 1, rows: [['d', '21 cm'], [t.lil, null, '66 cm']] },
      { k: '(b)', line: 'j', lt: '12.5 cm', ring: 1, rows: [[t.J, '12.5 cm'], [t.lil, null, '78.55 cm']] }]);
    cuba(ctx, [{ l: '(a)', a: 66, u: ' cm' }, { l: '(b)', a: 78.55, u: ' cm', t: 0.011 }], false, ok);
  };
  L['5.3/4'] = ctx => {
    const t = T5(ctx.en);
    const ok = mini(ctx, [
      { k: '(a)', line: 'd', lt: '?', ring: 1, rows: [[t.lil, '132 cm'], ['d', null, '42 cm']] },
      { k: '(b)', line: 'j', lt: '?', ring: 1, rows: [[t.lil, '40.5 cm'], [t.J, null, '6.44 cm']] }]);
    cuba(ctx, [{ l: '(a) d =', a: 42, u: ' cm' }, { l: `(b) ${t.J} =`, a: 6.44, u: ' cm', t: 0.011 }], false, ok);
  };
  L['5.3/5'] = ctx => {
    const t = T5(ctx.en);
    const ok = mini(ctx, [
      { k: '(a)', line: 'd', lt: '12 cm', disc: 1, rows: [['d', '12 cm'], [t.luas, null, '113.14 cm²']] },
      { k: '(b)', line: 'j', lt: '14 cm', disc: 1, rows: [[t.J, '14 cm'], [t.luas, null, '616 cm²']] }]);
    cuba(ctx, [{ l: '(a)', a: 113.14, u: ' cm²', t: 0.011 }, { l: '(b)', a: 616, u: ' cm²' }], false, ok);
  };
  L['5.3/6'] = ctx => {
    const t = T5(ctx.en);
    const ok = mini(ctx, [{ k: '', line: 'j', lt: '?', disc: 1, rows: [[t.luas, '154 cm²'], [t.J, null, '7 cm'], ['d', null, '14 cm']] }]);
    cuba(ctx, [{ l: `${t.J} =`, a: 7, u: ' cm' }, { l: 'd =', a: 14, u: ' cm' }], false, ok);
  };
  L['5.3/7'] = ctx => {
    const t = T5(ctx.en);
    const ok = mini(ctx, [{ k: '', line: 'j', lt: '?', ring: 1, disc: 1, rows: [[t.lil, '88 cm'], [t.J, null, '14 cm'], [t.luas, null, '616 cm²']] }]);
    cuba(ctx, [{ l: `${t.J} =`, a: 14, u: ' cm' }, { l: `${t.luas} =`, a: 616, u: ' cm²' }], false, ok);
  };
  L['5.3/8'] = ctx => {
    const t = T5(ctx.en);
    const ok = mini(ctx, [{ k: '', line: 'j', lt: '?', ring: 1, disc: 1, rows: [[t.luas, '38.5 cm²'], [t.J, null, '3.5 cm'], [t.lil, null, '22 cm']] }]);
    cuba(ctx, [{ l: `${t.J} =`, a: 3.5, u: ' cm' }, { l: `${t.lil} =`, a: 22, u: ' cm' }], false, ok);
  };
  L['5.3/12'] = ctx => {
    const t = T5(ctx.en);
    const ok = mini(ctx, [{ k: '', line: null, sek: 60, arc: 1, rows: [['θ', '60°'], [t.pl, '22 cm'], [t.J, null, '21 cm']] }]);
    cuba(ctx, [{ l: `${t.J} =`, a: 21, u: ' cm' }], false, ok);
  };
  L['5.3/15'] = ctx => {
    const t = T5(ctx.en);
    const ok = mini(ctx, [{ k: '', line: null, sek: 45, thL: 'θ', rows: [[t.ls, '77 cm²'], [t.J, '14 cm'], ['θ', null, '45°']] }]);
    cuba(ctx, [{ l: 'θ =', a: 45, u: '°' }], false, ok);
  };

  /* =================== 5.3/9 & 5.3/13 Penjelajah lengkok / sektor =================== */
  function penjelajah(ctx, o) {
    const en = ctx.en, J = en ? 'r' : 'j', orig = ctx.fig.querySelector('svg'), tx = orig ? [...orig.querySelectorAll('text')] : [];
    const cap = o.mode === 'lengkok' ? tx.slice(-2).map(t => t.textContent) : null;
    const { w, svg } = wrap(ctx); svg.style.maxHeight = '44vh';
    const b1 = bar(`<label title="${en ? 'Drag A or B, and change the radius' : 'Seret A atau B, dan ubah jejari'}">${J} <input type="range" min="1" max="28" value="7"></label><span class="lv-n">7</span><span style="font-weight:700;color:var(--mu)">cm &nbsp;(π = ${fr(22, 7)})</span>`);
    const info = el(`<div class="lv-info" style="display:grid;gap:4px;font-weight:600"></div>`);
    w.append(b1, info);
    const rg = b1.querySelector('input'), nOut = b1.querySelector('.lv-n');
    const S = { a: o.a, b: o.b };
    const draw = () => {
      const th = Math.round(span(S.a, S.b)), j = +rg.value, mid = S.a + th / 2, init = S.a === o.a && S.b === o.b; nOut.textContent = j;
      let h = `<circle cx="250" cy="225" r="160" fill="none" stroke="${C.gr}" stroke-width="3.5"/>`;
      h += `<path d="${sekt(S.a, S.b)}" fill="${C.gr}44" stroke="${C.gr}" stroke-width="3"/>`;
      h += DOT([CX, CY], C.tx) + LB(250, 251, 'O', C.tx);
      h += LB(...P(mid + (init ? o.dt : 0), 82.3), 'θ', C.am, 22);
      if (o.mode === 'lengkok') h += `<path d="${lengk(S.a, S.b)}" fill="none" stroke="${C.am}" stroke-width="7"/>`;
      h += LB(...P(S.a - o.da[0], o.da[1]), 'A', C.tx) + LB(...P(S.b + o.db[0], o.db[1]), 'B', C.tx);
      if (cap) h += LB(250, 425, cap[0], C.mu, 15, 'Inter') + LB(250, 447, cap[1], C.mu, 15, 'Inter');
      h += HANDLE(P(S.a), 'a') + HANDLE(P(S.b), 'b');
      svg.innerHTML = ctx.th(h);
      const [p, q] = ringkas(th, 360), pi = fr(22, 7);
      if (o.mode === 'lengkok') {
        const v = th / 360 * 2 * 22 / 7 * j;
        info.innerHTML = `<div>θ = <b>${th}°</b> → ${fr(th + '°', '360°')} = ${fr(p, q)} ${en ? 'of the circumference' : 'daripada lilitan'}</div><div>${en ? 'Length of arc AB' : 'Panjang lengkok AB'} = ${fr(th + '°', '360°')} × 2 × ${pi} × ${j} = <b>${nf(v)} cm</b></div>`;
      } else {
        const v = th / 360 * 22 / 7 * j * j;
        info.innerHTML = `<div>θ = <b>${th}°</b> → ${fr(th + '°', '360°')} = ${fr(p, q)} ${en ? 'of the area of the circle' : 'daripada luas bulatan'}</div><div>${en ? 'Area of sector AOB' : 'Luas sektor AOB'} = ${fr(th + '°', '360°')} × ${pi} × ${j}² = <b>${nf(v)} cm²</b></div>`;
      }
    };
    rg.oninput = draw;
    seret(svg, (d, p) => { const a = Math.round(angOf(p) / 5) * 5, other = d === 'a' ? S.b : S.a; if (nrm(a - other) === 0) return; S[d] = a; draw(); });
    draw();
  }
  L['5.3/9'] = ctx => penjelajah(ctx, { mode: 'lengkok', a: -110, b: -50, dt: 0.7, da: [5.9, 169.3], db: [4.6, 172.5] });
  L['5.3/13'] = ctx => penjelajah(ctx, { mode: 'luas', a: -100, b: -30, dt: 1.75, da: [6.4, 167.3], db: [3, 174.3] });

  /* =================== 5.3/10 Contoh 12 =================== */
  L['5.3/10'] = ctx => {
    const en = ctx.en, { w, svg } = wrap(ctx);
    const info = el(`<p class="lv-info" style="font-weight:600" hidden></p>`);
    tindanan(ctx, w, svg, [[en ? 'Compare with circumference' : 'Banding dengan lilitan', `<circle data-a cx="250" cy="225" r="160" fill="none" stroke="${C.am}" stroke-width="4" stroke-dasharray="10 8" transform="rotate(-50 250 225)"/><path data-a d="${lengk(-130, -50)}" fill="none" stroke="${C.am}" stroke-width="11" stroke-linecap="round"/>`, on => { info.hidden = !on; }]]);
    info.innerHTML = `${en ? 'Arc PQ' : 'Lengkok PQ'} = ${fr('80°', '360°')} = ${fr(2, 9)} ${en ? 'of the circumference' : 'daripada lilitan'}`;
    w.append(info);
    cuba(ctx, [{ l: en ? 'Arc PQ =' : 'Lengkok PQ =', a: 29.33, u: ' cm', t: 0.011 }], true);
  };

  /* =================== 5.3/11 Contoh 13 =================== */
  L['5.3/11'] = ctx => {
    const en = ctx.en, { w, svg } = wrap(ctx);
    const info = el(`<p class="lv-info" style="font-weight:600" hidden></p>`);
    tindanan(ctx, w, svg, [[en ? 'Minor arc RS' : 'Lengkok minor RS', `<path data-a d="${lengk(45, 135)}" fill="none" stroke="${C.tr}" stroke-width="9" stroke-linecap="round"/>`, on => { info.hidden = !on; }]]);
    info.innerHTML = en ? `Minor arc: 90° &nbsp;·&nbsp; major arc: 360° − 90°` : `Lengkok minor: 90° &nbsp;·&nbsp; lengkok major: 360° − 90°`;
    w.append(info);
    cuba(ctx, [{ l: 'θ =', a: 270, u: '°' }, { l: en ? 'Arc RS =' : 'Lengkok RS =', a: 66, u: ' cm' }], true);
  };

  /* =================== 5.3/14 Contoh 15 =================== */
  L['5.3/14'] = ctx => {
    const en = ctx.en, { w, svg } = wrap(ctx);
    const info = el(`<p class="lv-info" style="font-weight:600" hidden></p>`);
    tindanan(ctx, w, svg, [[en ? 'Compare with area of circle' : 'Banding dengan luas bulatan', `<circle cx="250" cy="225" r="160" fill="${C.am}22" stroke="${C.am}" stroke-width="3" stroke-dasharray="10 8"/>`, on => { info.hidden = !on; }]]);
    info.innerHTML = `${en ? 'Sector MON' : 'Sektor MON'} = ${fr('135°', '360°')} = ${fr(3, 8)} ${en ? 'of the area of the circle' : 'daripada luas bulatan'}`;
    w.append(info);
    cuba(ctx, [{ l: en ? 'Area MON =' : 'Luas MON =', a: 231, u: ' mm²' }]);
  };

  /* =================== 5.3/16 Contoh 17: taman =================== */
  L['5.3/16'] = ctx => {
    const en = ctx.en, { w, svg } = wrap(ctx);
    const g = lapis(svg);
    const q = 'M60 80 L60 135 A55 55 0 0 0 115 80 Z M440 80 L385 80 A55 55 0 0 0 440 135 Z M440 350 L440 295 A55 55 0 0 0 385 350 Z M60 350 L115 350 A55 55 0 0 0 60 295 Z';
    const kolam = 'M175 215 A75 75 0 1 0 325 215 A75 75 0 1 0 175 215 Z';
    const ST = [
      [en ? 'Park' : 'Taman', `<rect x="60" y="80" width="380" height="270" fill="${C.gr}55" stroke="${C.gr}" stroke-width="5"/>`, en ? 'Area of park = length × width' : 'Luas taman = panjang × lebar'],
      [en ? 'Flowers' : 'Bunga', `<path d="${q}" fill="${C.pk}AA" stroke="${C.pk}" stroke-width="4"/>`, en ? 'Flowers = 4 × ¼ circle of radius 7 m' : 'Bunga = 4 × sukuan bulatan berjejari 7 m'],
      [en ? 'Pond' : 'Kolam', `<path d="${kolam}" fill="${C.tr}AA" stroke="${C.tr}" stroke-width="4"/>`, en ? 'Pond = circle with diameter 28 m' : 'Kolam = bulatan berdiameter 28 m'],
      [en ? 'Grass' : 'Rumput', `<path fill-rule="evenodd" d="M60 80 H440 V350 H60 Z ${q} ${kolam}" fill="${C.gr}99" stroke="${C.am}" stroke-width="3"/>`, en ? 'Grass = park − flowers − pond' : 'Rumput = taman − bunga − kolam']
    ];
    const b = bar(ST.map((s, i) => `<button type="button" class="lv-btn" data-s="${i}" style="min-height:36px;padding:0 10px">${s[0]}</button>`).join(''));
    const info = el(`<p class="lv-info" style="font-weight:600;color:var(--mu)">${en ? 'Tap each region.' : 'Ketik setiap kawasan.'}</p>`);
    w.append(b, info);
    const btns = [...b.querySelectorAll('[data-s]')];
    btns.forEach(x => x.onclick = () => { const i = +x.dataset.s, on = !x.classList.contains('on'); togol(btns, on ? x : null); g.innerHTML = on ? ctx.th(ST[i][1]) : ''; info.textContent = on ? ST[i][2] : (en ? 'Tap each region.' : 'Ketik setiap kawasan.'); });
    cuba(ctx, [{ l: en ? 'Grass =' : 'Rumput =', a: 2730, u: ' m²' }]);
  };
  L['5.3/17'] = ctx => {
    const en = ctx.en;
    cuba(ctx, [{ l: en ? 'Flowers =' : 'Bunga =', a: 154, u: ' m²' }, { l: en ? 'Pond =' : 'Kolam =', a: 616, u: ' m²' }, { l: en ? 'Grass =' : 'Rumput =', a: 2730, u: ' m²' }], true);
  };
})();
