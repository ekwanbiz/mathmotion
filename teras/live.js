'use strict';
/* =================== TerokaMath · PEMBANTU SLAID INTERAKTIF (TMLV) ===================
   Dikongsi oleh <bab>/interaktif.js yang mendaftar TM_LIVE['sub/n'] = ctx => {...} (enjin: teras/app.js tmLive).
   ctx = { root, txt (.sl-text), fig (.sl-fig), s (slaid), light, th(str) (tukar warna palet gelap -> mod/tema semasa),
           en (mod BI), revealAll() (dedah semua langkah .rv) }.
   Lukis dalam palet gelap C.* dan sentiasa lalukan rentetan SVG melalui ctx.th(). Kelas CSS: .lv, .lv-svg, .lv-bar,
   .lv-n, .lv-btn(.on), .lv-info, .lv-chips/.lv-chip, .lv-cuba, .lv-fb, .lv-drag, .lv-ov (butang terapung atas rajah). */
(function () {
  const C = { tx: '#E6EDF7', mu: '#94A3B8', grid: '#1E2A40', dim: '#334155', tr: '#38BDF8', pa: '#FB923C', pu: '#A78BFA', am: '#FBBF24', gr: '#34D399', pk: '#F472B6', rd: '#F87171' };
  const WARNA = [C.tr, C.pa, C.gr, C.pu, C.pk, C.am, C.rd, C.tr, C.pa, C.gr];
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
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${items.map((it, i) => `<label>${it.l}<input data-i="${i}" inputmode="${items.some(t => t.a < 0) ? 'text' : 'decimal'}" autocomplete="off" aria-label="${it.l.replace(/<[^>]+>/g, '')}">${it.u || ''}</label>`).join('')}<button type="button" class="lv-btn">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    const tgt = [...ctx.txt.children].find(c => /Penyelesaian|Solution/.test(c.textContent) && c.querySelector('.rv, b') && c.textContent.trim().length < 40) || [...ctx.txt.children].find(c => c.classList.contains('rv') || c.querySelector('.rv'));
    if (diFig) { ctx.fig.appendChild(box); const sv = ctx.fig.querySelector('svg.sl-svg'); if (sv) sv.style.maxHeight = '40vh'; }
    else if (tgt) ctx.txt.insertBefore(box, tgt); else ctx.txt.appendChild(box);
    const inp = [...box.querySelectorAll('input')], fb = box.querySelector('.lv-fb'), btn = box.querySelector('button');
    let cubaan = 0;
    const semak = () => {
      let ok = 0;
      inp.forEach((x, i) => { const v = parseFloat(String(x.value).replace(/[−–]/g, '-').replace(',', '.').replace(/[^\d.\-]/g, '')); const b = Math.abs(v - items[i].a) < 0.05; x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++; });
      cubaan++;
      if (ok === inp.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = (inp.length > 1 ? `${ok}/${inp.length} ${en ? 'correct. ' : 'betul. '}` : '') + (en ? 'Try again.' : 'Cuba lagi.');
        if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => ctx.revealAll(); box.appendChild(s); }
      }
    };
    btn.onclick = semak; inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
  }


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
  window.TMLV = { C, WARNA, f1, fx, sudutStr, rad, deg, regular, pts, T, arc, ang, midAng, between, el, svgPt, rnd, cuba, lukisAnim };
})();
