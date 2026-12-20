'use strict';
/* =================== Bab 9 Laju dan Pecutan (T2) · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Teks slaid tidak diubah. Rajah asal dikekalkan dan
   ditambah lapisan interaktif; kad jalan kerja (HTML) diberi panel "Simulasi" terapung yang menutup kad itu sahaja
   (ketinggian sama, jadi slaid tidak melimpah). Bila langkah kad didedah, panel ditutup supaya kad kelihatan.
   Warna SVG dilukis dalam palet gelap (C.*) dan ditukar dengan ctx.th(); widget HTML guna pemboleh ubah CSS tema.
   Animasi guna requestAnimationFrame dan berhenti sendiri bila elemen tiada lagi dalam DOM. Cetakan kekal statik. */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, fx, el, svgPt } = window.TMLV;
  const HALO = '#0E1626', MU3 = '#B6C2D3', DIM = '#334155';

  /* ---------- gaya khas bab ini (sekali sahaja) ---------- */
  if (!document.getElementById('pc-lv-css')) {
    const st = document.createElement('style'); st.id = 'pc-lv-css';
    st.textContent = `
.pc-pan{position:absolute;z-index:2;display:flex;flex-direction:column;gap:6px;padding:10px 12px;background:var(--surf);border:1px solid var(--bd);border-radius:22px;overflow:hidden;box-sizing:border-box}
.pc-pan[hidden]{display:none}
.sl-fig>.lv-ov.pc-ov{z-index:3}
.pc-pan svg.lv-svg{flex:1 1 0;min-height:70px;height:auto;max-height:none}
.pc-pan>*{flex-shrink:0}.pc-pan>svg.lv-svg,.pc-pan>.pc-html{flex-shrink:1}
.pc-pan.pc-statik{position:relative;width:100%}.pc-pan.pc-statik svg.lv-svg{flex:none}
.pc-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;justify-content:flex-start}
.pc-pan>.pc-row:first-child{padding-right:118px;min-height:34px}
.pc-row .lv-btn{min-height:34px;padding:0 10px}
.pc-row input[type=range]{flex:1 1 120px;min-width:100px;accent-color:var(--c);height:26px}
.pc-row .lv-n{min-width:0;font-size:1.05em;white-space:nowrap}
.pc-html{flex:1 1 auto;display:flex;flex-direction:column;justify-content:center;gap:6px;font-size:1.12em;font-weight:600;line-height:1.5;text-align:center}
.pc-html[hidden]{display:none}
.pc-html .pc-l{transition:opacity .35s ease}.pc-html .pc-l.off{opacity:.12}
.lv .lv-info.pc-i{font-size:.98em;min-height:3.1em}
.pc-pil{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}
.pc-pil .lv-btn{min-height:36px;padding:0 10px}
.pc-pil .lv-btn.ok{border-color:var(--gr)}.pc-pil .lv-btn.no{border-color:var(--rd)}
.lv-cuba.pc-sempit{padding:4px 10px;gap:4px 8px}.lv-cuba.pc-sempit input{width:3.6em;min-height:32px}.lv-cuba.pc-sempit .lv-btn{min-height:32px}
.pc-bar{gap:6px 8px}.pc-bar label{gap:4px}.pc-bar input[type=range]{width:clamp(70px,7.5vw,150px)}.pc-bar .lv-n{min-width:0;font-size:1.05em}
@media (max-width:600px){.pc-pan>.pc-row:first-child{padding-right:104px}.pc-html{font-size:1em}}`;
    document.head.appendChild(st);
  }

  /* ---------- pembantu teks & nombor ---------- */
  const TT = (x, y, s, col, size = 16, w = 700, anc = 'middle', extra = '') => `<text x="${fx(x)}" y="${fx(y)}" fill="${col}" font-family="Inter, sans-serif" font-size="${size}" font-weight="${w}" text-anchor="${anc}" dominant-baseline="middle" paint-order="stroke" stroke="${HALO}" stroke-width="5" stroke-linejoin="round"${extra}>${s}</text>`;
  const ln = (x1, y1, x2, y2, col, w = 2.5, dash) => `<line x1="${fx(x1)}" y1="${fx(y1)}" x2="${fx(x2)}" y2="${fx(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const dot = (x, y, col = C.tx, r = 5.5) => `<circle cx="${fx(x)}" cy="${fx(y)}" r="${r}" fill="${col}" stroke="${HALO}" stroke-width="2"/>`;
  const it = s => `<tspan font-style="italic">${s}</tspan>`;
  const sup2 = '²';
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ribu = s => s.replace(/^(\d+)(\d{3})/, '$1\u00A0$2');
  /* nombor: bundar d tempat perpuluhan, buang sifar di hujung, tanda − Unicode, ruang ribuan seperti buku teks */
  const nf = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; const s = String(Math.abs(r)); const [a, b] = s.split('.'); return (r < 0 ? '−' : '') + (Math.abs(r) >= 1000 ? ribu(a) : a) + (b ? '.' + b : ''); };
  const nf2 = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return (r < 0 ? '−' : '') + Math.abs(r).toFixed(d); };
  const U = en => ({ kmj: en ? 'km/h' : 'km/j', j: en ? 'h' : 'j', jam: en ? 'hour' : 'jam', min: 'min', s: 's', ms: 'm/s', ms2: 'm/s' + sup2 });
  /* jam perpuluhan → "3 j 20 min" */
  const jm = (h, en) => { let tot = Math.round(h * 60), j = Math.floor(tot / 60), m = tot - j * 60; const u = en ? 'h' : 'j'; return j && m ? `${j} ${u} ${m} min` : j ? `${j} ${u}` : `${m} min`; };
  /* minit perpuluhan → "50 min 24 s" */
  const ms_ = (mnt) => { let tot = Math.round(mnt * 60), m = Math.floor(tot / 60), s = tot - m * 60; return s ? `${m} min ${s} s` : `${m} min`; };
  /* kecilkan rajah supaya lajur rajah tidak melepasi pentas (atau lajur teks jika lajur teks lebih panjang) */
  function muat(ctx, svg, min = 150) {
    const st = document.getElementById('stage'); if (!svg || !st) return;
    const asal = svg.style.maxHeight;
    const f = () => {
      if (!svg.isConnected) { window.removeEventListener('resize', f); return; }
      svg.style.maxHeight = asal;
      if (matchMedia('(max-width:900px)').matches) return;
      const bawah = el => Math.max(0, ...[...el.children].filter(c => getComputedStyle(c).position !== 'absolute').map(c => c.getBoundingClientRect().bottom));
      const lim = st.getBoundingClientRect().top + st.clientHeight - 4;
      const lebih = bawah(ctx.fig) - lim;
      if (lebih > 0) svg.style.maxHeight = Math.max(min, svg.getBoundingClientRect().height - lebih) + 'px';
    };
    requestAnimationFrame(() => requestAnimationFrame(f)); window.addEventListener('resize', f);
  }
  const TINGGI = (sv, mx) => { if (sv && !matchMedia('(max-width:600px)').matches) sv.style.maxHeight = `max(200px, calc(100vh - ${mx}px))`; };

  /* ---------- kenderaan & objek (menghadap kanan, tapak pada y) ---------- */
  function objek(jenis, x, y, col, k = 1, flip = false) {
    const W = (s) => `<g transform="translate(${fx(x)},${fx(y)}) scale(${flip ? -k : k},${k})">${s}</g>`;
    const roda = (cx, r = 5) => `<circle cx="${cx}" cy="${-r}" r="${r}" fill="${C.mu}" stroke="${HALO}" stroke-width="2.5"/>`;
    const badan = `stroke="${HALO}" stroke-width="1.5" stroke-linejoin="round"`;
    switch (jenis) {
      case 'kereta': return W(`<path d="M-20,-6 L-19,-14 L-9,-16 L-3,-23 L9,-23 L15,-16 L21,-13 L21,-6 Z" fill="${col}" ${badan}/><path d="M-5,-16 L-0.5,-21 L8,-21 L12,-16 Z" fill="${HALO}" opacity=".55"/>${roda(-11)}${roda(12)}`);
      case 'lori': return W(`<rect x="-24" y="-26" width="30" height="19" rx="2" fill="${col}" ${badan}/><path d="M8,-7 L8,-20 L17,-20 L23,-13 L23,-7 Z" fill="${col}" ${badan}/><path d="M11,-18 L16,-18 L20,-13 L11,-13 Z" fill="${HALO}" opacity=".55"/>${roda(-15)}${roda(-3)}${roda(16)}`);
      case 'bas': return W(`<rect x="-26" y="-27" width="52" height="20" rx="4" fill="${col}" ${badan}/>${[-20, -10, 0, 10].map(v => `<rect x="${v}" y="-23" width="7" height="6" rx="1" fill="${HALO}" opacity=".55"/>`).join('')}<rect x="19" y="-23" width="5" height="9" rx="1" fill="${HALO}" opacity=".55"/>${roda(-15)}${roda(15)}`);
      case 'motor': return W(`${roda(-12, 6)}${roda(13, 6)}<path d="M-12,-6 L-4,-13 L8,-13 L13,-6" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6,-14 L6,-14 L9,-18 L-4,-18 Z" fill="${col}" ${badan}/><circle cx="0" cy="-27" r="5" fill="${col}" ${badan}/><path d="M0,-22 L-2,-15" stroke="${col}" stroke-width="3" stroke-linecap="round"/><path d="M8,-13 L11,-20" stroke="${C.mu}" stroke-width="2.5" stroke-linecap="round"/>`);
      case 'basikal': return W(`<circle cx="-11" cy="-7" r="7" fill="none" stroke="${C.mu}" stroke-width="2.5"/><circle cx="11" cy="-7" r="7" fill="none" stroke="${C.mu}" stroke-width="2.5"/><path d="M-11,-7 L-3,-7 L5,-17 L-6,-17 Z M-3,-7 L-7,-20 M5,-17 L11,-7 M3,-21 L7,-21" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-1" cy="-33" r="4.5" fill="${col}" ${badan}/><path d="M-3,-29 L-6,-20 M-4,-26 L4,-20" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`);
      case 'orang': return W(`<circle cx="2" cy="-31" r="5" fill="${col}" ${badan}/><path d="M1,-25 L-2,-13 M-2,-13 L5,-6 L4,0 M-2,-13 L-8,-5 L-12,-4 M0,-22 L7,-17 L11,-20 M0,-22 L-7,-19 L-9,-13" fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`);
      case 'renang': return W(`<circle cx="9" cy="-11" r="5" fill="${col}" ${badan}/><path d="M4,-10 L-12,-9 M-2,-10 L8,-19" fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round"/><path d="M-22,-3 q5,-4 10,0 t10,0 t10,0 t10,0" fill="none" stroke="${C.tr}" stroke-width="2.2" stroke-linecap="round"/>`);
      case 'bola': return W(`<circle cx="0" cy="-7" r="7" fill="${col}" ${badan}/><circle cx="-2" cy="-9" r="2" fill="${HALO}" opacity=".35"/>`);
      default: return W(`<circle cx="0" cy="-7" r="7" fill="${col}" ${badan}/>`);
    }
  }
  /* jalan lurus x0..x1 pada aras y */
  const jalan = (x0, x1, y) => `<line x1="${fx(x0)}" y1="${fx(y + 4)}" x2="${fx(x1)}" y2="${fx(y + 4)}" stroke="${DIM}" stroke-width="9" stroke-linecap="round"/><line x1="${fx(x0)}" y1="${fx(y + 4)}" x2="${fx(x1)}" y2="${fx(y + 4)}" stroke="${C.mu}" stroke-width="1.5" stroke-dasharray="7 7"/>`;
  const bendera = (x, y, col = C.gr) => `<path d="M${fx(x)},${fx(y)} L${fx(x)},${fx(y - 30)} L${fx(x + 13)},${fx(y - 25)} L${fx(x)},${fx(y - 20)}" fill="${col}" stroke="${col}" stroke-width="2" stroke-linejoin="round"/>`;

  /* meter laju (separuh bulatan). v dan vmax dalam unit sama; langkah tanda = step */
  function meter(cx, cy, r, v, vmax, step, unit, col, vmin = 0) {
    const a = q => Math.PI * (1 - (clamp(q, vmin, vmax) - vmin) / (vmax - vmin)), P = (q, rr) => [cx + rr * Math.cos(a(q)), cy - rr * Math.sin(a(q))];
    const p1 = P(v, r);
    let h = `<path d="M${fx(cx - r)},${fx(cy)} A${r},${r} 0 0 1 ${fx(cx + r)},${fx(cy)}" fill="none" stroke="${DIM}" stroke-width="10" stroke-linecap="round"/>`;
    if (v > vmin + 1e-9) h += `<path d="M${fx(cx - r)},${fx(cy)} A${r},${r} 0 0 1 ${fx(p1[0])},${fx(p1[1])}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round"/>`;
    for (let q = vmin; q <= vmax + 1e-9; q += step) { const o = P(q, r - 9), i = P(q, r - 15), tl = P(q, r - 27); h += ln(o[0], o[1], i[0], i[1], C.mu, 2) + TT(tl[0], tl[1], nf(q), C.mu, 11, 600); }
    const nd = P(v, r - 12);
    h += ln(cx, cy, nd[0], nd[1], C.tx, 3.5) + dot(cx, cy, C.tx, 5);
    h += TT(cx, cy + 20, `${nf(v, 1)} ${unit}`, col, 17, 800);
    return h;
  }

  /* ---------- gelung animasi (berhenti bila nod tiada dalam DOM) ---------- */
  function pemain(node, onT) {
    let raf = null, mula = 0, dari = 0, hujung = 1, laju = 1, akhir = null;
    const henti = () => { if (raf) cancelAnimationFrame(raf); raf = null; };
    const f = now => {
      if (!node.isConnected) { henti(); return; }
      const t = Math.min(hujung, dari + (now - mula) / 1000 * laju); onT(t);
      if (t < hujung) raf = requestAnimationFrame(f); else { raf = null; if (akhir) akhir(); }
    };
    return {
      main(t0, t1, kadar, cb) { henti(); dari = t0; hujung = t1; laju = kadar; akhir = cb || null; mula = performance.now(); raf = requestAnimationFrame(f); },
      henti, get jalan() { return !!raf; }
    };
  }

  /* ---------- kotak "Cuba dulu": nombor (terima − Unicode) atau pilihan butang ----------
     items: { l, a, u, t (toleransi), br, o:[pilihan] (a = indeks betul) }. opt: { dalam: elemen, sebelum: elemen, sempit } */
  function cubaP(ctx, items, opt = {}) {
    const en = ctx.en, bersih = s => s.replace(/<[^>]+>/g, '');
    const html = items.map((t, i) => (t.br ? '<span style="flex-basis:100%;height:0"></span>' : '') + (t.o
      ? `<span class="pc-pil" data-i="${i}"><span style="font-weight:700">${t.l}</span>${t.o.map((o, k) => `<button type="button" class="lv-btn" data-k="${k}">${o}</button>`).join('')}</span>`
      : `<label>${t.l}<input data-i="${i}" inputmode="${t.a < 0 ? 'text' : 'decimal'}" autocomplete="off" aria-label="${bersih(t.al || t.l)}">${t.u || ''}</label>`)).join('');
    const box = el(`<div class="lv lv-cuba${opt.sempit ? ' pc-sempit' : ''}" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${html}<button type="button" class="lv-btn pc-semak">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    if (opt.dalam) opt.dalam.appendChild(box);
    else if (opt.sebelum) opt.sebelum.parentNode.insertBefore(box, opt.sebelum);
    else { const tg = [...ctx.txt.children].find(c => c.classList.contains('rv') || c.querySelector('.rv')); if (tg) ctx.txt.insertBefore(box, tg); else ctx.txt.appendChild(box); }
    const pil = items.map(() => null), fb = box.querySelector('.lv-fb');
    box.querySelectorAll('.pc-pil').forEach(p => p.querySelectorAll('button').forEach(b => b.onclick = () => { pil[+p.dataset.i] = +b.dataset.k; p.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.classList.remove('ok', 'no'); }); }));
    let cubaan = 0;
    const semak = () => {
      let ok = 0;
      items.forEach((t, i) => {
        if (t.o) { const p = box.querySelector(`.pc-pil[data-i="${i}"]`), b = pil[i] === t.a; p.querySelectorAll('button').forEach(x => x.classList.remove('ok', 'no')); if (pil[i] != null) p.querySelector(`[data-k="${pil[i]}"]`).classList.add(b ? 'ok' : 'no'); if (b) ok++; return; }
        const x = box.querySelector(`input[data-i="${i}"]`);
        const s = String(x.value).trim().replace(/[−–—]/g, '-').replace(',', '.').replace(/[^\d.\-]/g, '');
        const v = parseFloat(s), a = t.a, tol = t.t != null ? t.t : Number.isInteger(a) ? 1e-6 : Math.min(0.05, Math.abs(a) * 0.02) + 1e-9;
        const b = s !== '' && isFinite(v) && Math.abs(v - a) <= tol; x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++;
      });
      cubaan++;
      if (ok === items.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); if (opt.onOk) opt.onOk(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = (items.length > 1 ? `${ok}/${items.length} ${en ? 'correct. ' : 'betul. '}` : '') + (en ? 'Try again.' : 'Cuba lagi.');
        if (cubaan >= 2 && !box.querySelector('.lv-show') && document.querySelector('#stage .rv')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => ctx.revealAll(); box.appendChild(s); }
      }
    };
    box.querySelector('.pc-semak').onclick = semak;
    box.querySelectorAll('input').forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
    return box;
  }

  /* ---------- panel "Simulasi" terapung yang menutup kad jalan kerja (ketinggian kad tidak berubah) ---------- */
  function tukar(ctx, bina) {
    const en = ctx.en, kad = ctx.fig.firstElementChild; if (!kad) return null;
    const pan = el(`<div class="lv pc-pan" hidden></div>`); ctx.fig.appendChild(pan);
    const bar = el(`<div class="lv lv-bar lv-ov pc-ov"><button type="button" class="lv-btn">${en ? '▶ Simulation' : '▶ Simulasi'}</button></div>`); ctx.fig.appendChild(bar);
    const btn = bar.querySelector('button'); let buka = false, dibina = false;
    /* skrin lebar: panel terapung setinggi kad (susun atur tidak berubah); telefon/tablet: panel menggantikan kad dalam aliran */
    const sempit = () => matchMedia('(max-width:900px)').matches;
    const letak = () => {
      pan.classList.toggle('pc-statik', sempit());
      if (sempit()) { ['top', 'left', 'width', 'height'].forEach(k => pan.style[k] = ''); pan.style.minHeight = kad.offsetHeight ? kad.offsetHeight + 'px' : ''; return; }
      const st = document.getElementById('stage'), ruang = st ? st.getBoundingClientRect().bottom - kad.getBoundingClientRect().top - 6 : 1e9;
      pan.style.minHeight = ''; pan.style.top = kad.offsetTop + 'px'; pan.style.left = kad.offsetLeft + 'px'; pan.style.width = kad.offsetWidth + 'px'; pan.style.height = Math.max(220, Math.min(kad.offsetHeight, ruang)) + 'px';
    };
    const set = b => {
      buka = b; if (b && !dibina) { dibina = true; bina(pan); }
      if (b) letak(); pan.hidden = !b;
      kad.style.visibility = b && !sempit() ? 'hidden' : ''; kad.style.display = b && sempit() ? 'none' : '';
      if (b && sempit()) ctx.fig.insertBefore(pan, kad.nextSibling);
      btn.textContent = b ? (en ? '✕ Close' : '✕ Tutup') : (en ? '▶ Simulation' : '▶ Simulasi'); btn.classList.toggle('on', b);
    };
    btn.onclick = () => set(!buka);
    const ob = new MutationObserver(ms => { if (buka && ms.some(m => m.oldValue && /\bhid\b/.test(m.oldValue) && !m.target.classList.contains('hid'))) set(false); });
    kad.querySelectorAll('.rv').forEach(r => ob.observe(r, { attributes: true, attributeFilter: ['class'], attributeOldValue: true }));
    const rs = () => { if (!pan.isConnected) { window.removeEventListener('resize', rs); return; } if (buka) letak(); };
    window.addEventListener('resize', rs);
    return { pan, set };
  }

  /* ---------- simulasi bertab: setiap tab { n, T, v (unit model sesaat), f: t => ({ svg, info, html }), vb, html } ---------- */
  function sim(ctx, host, tabs, opt = {}) {
    const en = ctx.en;
    const w = el(`<div class="lv"${opt.gaya ? ` style="${opt.gaya}"` : ''}>
      <div class="pc-row">${tabs.length > 1 ? tabs.map((t, i) => `<button type="button" class="lv-btn${i ? '' : ' on'}" data-t="${i}">${t.n}</button>`).join('') : ''}</div>
      <div class="pc-row"><button type="button" class="lv-btn" data-p>▶ ${en ? 'Play' : 'Main'}</button><input type="range" min="0" max="1000" step="1" value="0" aria-label="${en ? 'Time' : 'Masa'}"></div>
      <svg class="lv-svg" viewBox="0 0 500 230" role="img" aria-label="${opt.label || (en ? 'Motion simulation' : 'Simulasi gerakan')}" style="touch-action:pan-y"></svg><div class="pc-html" hidden></div>
      <p class="lv-info pc-i" aria-live="polite"></p></div>`);
    if (host.classList.contains('pc-pan')) { while (w.firstChild) host.appendChild(w.firstChild); } else host.appendChild(w);
    const R = host.classList.contains('pc-pan') ? host : w;
    if (tabs.length < 2) { const [r0, r1] = R.querySelectorAll('.pc-row'); r0.innerHTML = opt.atas || ''; while (r1.firstChild) r0.appendChild(r1.firstChild); r1.remove(); }
    if (opt.atas && tabs.length > 1) R.querySelector('.pc-row').insertAdjacentHTML('beforeend', opt.atas);
    const svg = R.querySelector('svg'), info = R.querySelector('.pc-i'), hDiv = R.querySelector('.pc-html'), rg = R.querySelector('input[type=range]'), bp = R.querySelector('[data-p]');
    if (opt.mx) TINGGI(svg, opt.mx);
    if (!host.classList.contains('pc-pan')) muat(ctx, svg, opt.min || 120);
    let cur = 0, t = 0;
    const P = pemain(R, v => { t = v; lukis(); });
    const lukis = () => {
      const tb = tabs[cur], o = tb.f(t);
      if (tb.html) { svg.style.display = 'none'; hDiv.hidden = false; hDiv.innerHTML = o.html; } else { svg.style.display = ''; hDiv.hidden = true; svg.setAttribute('viewBox', tb.vb || '0 0 500 230'); svg.innerHTML = ctx.th(o.svg); }
      info.innerHTML = o.info || '';
      rg.value = Math.round(t / tb.T * 1000);
      bp.textContent = P.jalan ? (en ? '❚❚ Pause' : '❚❚ Henti') : (t >= tb.T - 1e-9 ? (en ? '↻ Replay' : '↻ Ulang') : `▶ ${en ? 'Play' : 'Main'}`);
    };
    bp.onclick = () => {
      const tb = tabs[cur];
      if (P.jalan) { P.henti(); lukis(); return; }
      if (t >= tb.T - 1e-9) t = 0;
      P.main(t, tb.T, tb.v, lukis); lukis();
    };
    rg.oninput = () => { P.henti(); t = +rg.value / 1000 * tabs[cur].T; lukis(); };
    R.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { P.henti(); cur = +b.dataset.t; t = tabs[cur].t0 || 0; R.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)); if (opt.onTab) opt.onTab(cur); lukis(); });
    t = tabs[0].t0 || 0; lukis();
    return { R, svg, info, lukis, get cur() { return cur; }, set t(v) { t = v; } };
  }

  /* ---------- graf jarak-masa / laju-masa bagi perjalanan bersegmen: jalur jalan di atas, graf di bawah ---------- */
  function trip(o, en) {
    /* o: { seg:[[d,t]], titik:[...], ud, ut, kend, col, uL (unit laju), lbl:i=>teks, akhir: teks rumusan, xl, yl, nT, nD } */
    const D = o.seg.reduce((s, q) => s + q[0], 0), T = o.seg.reduce((s, q) => s + q[1], 0);
    const cum = [[0, 0]]; o.seg.forEach(q => { const p = cum[cum.length - 1]; cum.push([p[0] + q[0], p[1] + q[1]]); });
    const sx = 40, ex = 460, gx = d => sx + (ex - sx) * d / D;
    const ox = 70, oy = 214, gw = 380, gh = 112, X = q => ox + gw * q / T, Y = d => oy - gh * d / D;
    const pos = t => { for (let i = 0; i < o.seg.length; i++) { const [d0, t0] = cum[i], [d1, t1] = cum[i + 1]; if (t <= t1 + 1e-9) return d0 + (d1 - d0) * (t1 > t0 ? (t - t0) / (t1 - t0) : 1); } return D; };
    return {
      T, f: t => {
        const d = pos(t);
        let h = jalan(sx, ex, 46);
        cum.forEach((c, i) => { const akh = i === cum.length - 1; h += ln(gx(c[0]), 36, gx(c[0]), 58, C.mu, 2) + TT(gx(c[0]), 66, akh ? `${nf(c[0])} ${o.ud}` : nf(c[0]), C.mu, 11, 600, akh ? 'end' : 'middle'); if (o.titik) h += TT(gx(c[0]), 22, it(o.titik[i]), C.tx, 15); });
        h += objek(o.kend, gx(d), 48, o.col, 0.95);
        /* graf */
        h += ln(ox, oy, ox + gw + 12, oy, C.mu, 2) + ln(ox, oy, ox, oy - gh - 14, C.mu, 2);
        h += TT(ox + gw / 2, oy + 12, o.xl, C.mu, 11, 600) + TT(ox - 6, oy - gh - 12, o.yl, C.mu, 11, 600, 'start');
        cum.forEach((c, i) => { if (i) h += ln(X(c[1]), oy - 3, X(c[1]), oy + 3, C.mu, 1.5) + TT(X(c[1]), oy + 12, nf(c[1]), C.mu, 10, 600); });
        h += TT(ox - 5, Y(D), nf(D), C.mu, 10, 600, 'end') + TT(ox - 5, oy, '0', C.mu, 10, 600, 'end');
        h += `<polyline points="${cum.map(c => fx(X(c[1])) + ',' + fx(Y(c[0]))).join(' ')}" fill="none" stroke="${DIM}" stroke-width="3" stroke-dasharray="5 5"/>`;
        const sudah = cum.filter(c => c[1] <= t + 1e-9).map(c => fx(X(c[1])) + ',' + fx(Y(c[0])));
        h += `<polyline points="${[...sudah, fx(X(t)) + ',' + fx(Y(d))].join(' ')}" fill="none" stroke="${o.col}" stroke-width="3.5" stroke-linejoin="round"/>`;
        o.seg.forEach((q, i) => { if (t >= cum[i + 1][1] - 1e-9) { const mx = (X(cum[i][1]) + X(cum[i + 1][1])) / 2, my = (Y(cum[i][0]) + Y(cum[i + 1][0])) / 2; h += TT(mx - 6, my - 12, `${nf(q[0] / q[1])} ${o.uL}`, C.am, 12, 800, 'end'); } });
        h += dot(X(t), Y(d), o.col, 5);
        const siap = o.seg.map((q, i) => t >= cum[i + 1][1] - 1e-9 ? o.lbl(i) : null).filter(Boolean);
        let info = siap.join('<br>');
        if (t >= T - 1e-9) info += `<br><b>${o.akhir}</b>`;
        else if (!siap.length) info = `<span style="font-weight:600;color:var(--mu)">${o.mula}</span>`;
        return { svg: h, info };
      }
    };
  }

  /* =================== 9.1 LAJU =================== */

  /* ---------- 9.1/1 Segi tiga J-L-M: ketik untuk tutup; gelangsar jarak & masa; orang berjalan ---------- */
  L['9.1/1'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    const N = en ? { J: 'distance', L: 'speed', M: 'time' } : { J: 'jarak', L: 'laju', M: 'masa' };
    const RUM = { L: 'L = J ÷ M', M: 'M = J ÷ L', J: 'J = L × M' };
    const kaw = { J: '250,60 335,205 165,205', L: '165,205 250,205 250,320 100,320', M: '250,205 335,205 400,320 250,320' };
    const tri = svg.querySelector('polygon');
    tri.insertAdjacentHTML('afterend', '<g class="pc-tt"></g>');
    svg.insertAdjacentHTML('beforeend', '<g class="pc-bw"></g>' + Object.keys(kaw).map(k => `<polygon class="pc-kaw" data-k="${k}" points="${kaw[k]}" fill="transparent" style="cursor:pointer" role="button" aria-label="${k}"/>`).join(''));
    svg.style.touchAction = 'manipulation'; svg.setAttribute('viewBox', '50 40 400 425'); muat(ctx, svg, 170);
    const kmj = en ? 'km/h' : 'km/jam', jam = en ? 'hour' : 'jam', jams = v => en ? (v === 1 ? 'hour' : 'hours') : 'jam';
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 92" role="img" aria-label="${en ? 'A person walking along a road' : 'Orang berjalan di sepanjang jalan'}" style="touch-action:pan-y"></svg>
      <div class="lv-bar pc-bar"><label>J <input type="range" data-g="J" min="1" max="20" step="1" value="10"></label><span class="lv-n" data-o="J"></span>
      <label>M <input type="range" data-g="M" min="0.5" max="4" step="0.5" value="1"></label><span class="lv-n" data-o="M"></span>
      <button type="button" class="lv-btn" data-p>▶ ${en ? 'Walk' : 'Jalan'}</button></div><p class="lv-info" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w);
    const s2 = w.querySelector('svg'), info = w.querySelector('.lv-info'), gJ = w.querySelector('[data-g="J"]'), gM = w.querySelector('[data-g="M"]'), bp = w.querySelector('[data-p]');
    let sel = null, t = null;
    const P = pemain(w, v => { t = v; jln(); });
    const jln = () => {
      const J = +gJ.value, M = +gM.value, px = d => 30 + 22 * d, tt = t == null ? M : t, d = J * tt / M;
      let h = jalan(30, 470, 52);
      for (let k = 0; k <= 20; k += 5) h += ln(px(k), 62, px(k), 70, C.mu, 2) + TT(px(k), 80, k === 20 ? '20 km' : k, C.mu, 11, 600);
      h += bendera(px(J), 52, C.gr) + objek('orang', px(d), 54, C.pk, 0.95);
      h += TT(12, 14, `${en ? 't' : 't'} = ${nf(tt)} ${jams(tt)}`, C.tx, 13, 700, 'start') + TT(488, 14, `${en ? 'distance' : 'jarak'} = ${nf(d)} km`, C.tx, 13, 700, 'end');
      s2.innerHTML = ctx.th(h);
      bp.textContent = P.jalan ? (en ? '❚❚ Pause' : '❚❚ Henti') : `▶ ${en ? 'Walk' : 'Jalan'}`;
    };
    const draw = () => {
      const J = +gJ.value, M = +gM.value, Lj = J / M;
      w.querySelector('[data-o="J"]').textContent = `${J} km`; w.querySelector('[data-o="M"]').textContent = `${nf(M)} ${jams(M)}`;
      let h = '';
      if (sel) h += `<polygon points="${kaw[sel]}" fill="${C.am}" fill-opacity="0.32" stroke="${C.am}" stroke-width="3" stroke-linejoin="round"/>`;
      svg.querySelector('.pc-tt').innerHTML = ctx.th(h);
      svg.querySelector('.pc-bw').innerHTML = ctx.th(sel ? TT(250, 448, `${en ? 'Cover' : 'Tutup'} ${sel}: ${RUM[sel]}`, C.am, 21, 800) : TT(250, 448, en ? 'Tap J, L or M to cover it' : 'Ketik J, L atau M untuk menutupnya', MU3, 15, 600));
      const baris = {
        L: `L = J ÷ M = ${J} km ÷ ${nf(M)} ${jams(M)} = <b>${nf(Lj)} ${kmj}</b>`,
        M: `M = J ÷ L = ${J} km ÷ ${nf(Lj)} ${kmj} = <b>${nf(M)} ${jams(M)}</b>`,
        J: `J = L × M = ${nf(Lj)} ${kmj} × ${nf(M)} ${jams(M)} = <b>${J} km</b>`
      };
      info.innerHTML = baris[sel || 'L'] + (sel ? ` <span style="font-weight:600;color:var(--mu)">(${sel}: ${N[sel]})</span>` : '');
      jln();
    };
    svg.querySelectorAll('.pc-kaw').forEach(p => p.addEventListener('click', () => { sel = sel === p.dataset.k ? null : p.dataset.k; draw(); }));
    [gJ, gM].forEach(g => g.oninput = () => { P.henti(); t = null; draw(); });
    bp.onclick = () => { if (P.jalan) { P.henti(); jln(); return; } const M = +gM.value; P.main(0, M, M / Math.max(1.5, M * 1.2), () => jln()); };
    draw();
  };

  /* ---------- 9.1/2 Contoh 1 & 2: Mei Ling berjalan; Faiz lawan Hakim 100 m ---------- */
  L['9.1/2'] = ctx => {
    const en = ctx.en;
    const T = tukar(ctx, pan => sim(ctx, pan, [
      {
        n: 'Mei Ling', T: 6, v: 1, vb: '0 0 500 170', f: t => {
          const px = d => 40 + 2.8 * d, d = 25 * t;
          let h = jalan(40, 460, 96);
          for (let k = 0; k <= 150; k += 25) { const lalu = t >= k / 25 - 1e-9; h += ln(px(k), 106, px(k), 114, C.mu, 2) + TT(px(k), 125, k === 150 ? '150 m' : k, C.mu, 11, 600); if (k && lalu) h += dot(px(k), 84, C.am, 4) + TT(px(k) - 35, 70, '+25 m', C.am, 11, 800); }
          h += objek('orang', px(d), 98, C.pk, 0.95);
          h += TT(14, 22, `t = ${nf(t, 1)} min`, C.tx, 15, 700, 'start') + TT(486, 22, `${en ? 'distance' : 'jarak'} = ${nf(d, 1)} m`, C.tx, 15, 700, 'end');
          h += TT(250, 152, en ? '1 minute of animation = 1 second' : '1 minit = 1 saat animasi', MU3, 11, 600);
          return { svg: h, info: t >= 6 - 1e-9 ? `${fr('150 m', '6 min')} = <b>25 m/min</b>` : `<span style="font-weight:600;color:var(--mu)">${en ? 'How far does she walk every minute?' : 'Berapa jauh dia berjalan setiap minit?'}</span>` };
        }
      },
      {
        n: 'Faiz & Hakim', T: 10.4, v: 1, vb: '0 0 500 170', f: t => {
          const px = d => 60 + 3.9 * d;
          let h = '';
          [['Faiz', 10.24, 62, C.tr], ['Hakim', 10.40, 122, C.pa]].forEach(([nm, tm, y, col]) => {
            const d = Math.min(100, 100 * t / tm);
            h += jalan(60, 450, y) + TT(52, y - 8, nm, col, 13, 800, 'end') + bendera(450, y + 4, C.gr);
            h += objek('orang', px(d), y + 2, col, 0.9);
            if (t >= tm - 1e-9) h += TT(450, y + 26, `${nf2(tm)} s → ${nf(100 / tm)} m/s`, col, 13, 800, 'end');
          });
          h += TT(60, 18, `t = ${nf2(t)} s`, C.tx, 15, 700, 'start') + TT(450, 18, '100 m', C.mu, 12, 700, 'end');
          const habis = t >= 10.4 - 1e-9;
          return { svg: h, info: habis ? `Faiz: ${fr('100 m', '10.24 s')} = <b>9.77 m/s</b> &nbsp; Hakim: ${fr('100 m', '10.40 s')} = <b>9.62 m/s</b>` : `<span style="font-weight:600;color:var(--mu)">${en ? 'Real-time race: who is faster?' : 'Perlumbaan masa sebenar: siapa lebih laju?'}</span>` };
        }
      }
    ]));
    cubaP(ctx, [{ l: 'Mei Ling', a: 25, u: 'm/min' }, { l: 'Faiz', a: 9.77, u: 'm/s' }, { l: 'Hakim', a: 9.62, u: 'm/s' }], { dalam: ctx.fig, sempit: true });
  };

  /* ---------- 9.1/3 Guli A & B: animasi 4 saat, guli bergerak pada paksi jarak ---------- */
  L['9.1/3'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    muat(ctx, svg);
    svg.insertAdjacentHTML('beforeend', '<g class="pc-g"></g>');
    const A = [0, 2, 4, 6, 8], B = [0, 1, 2.5, 5, 8];
    const at = (arr, t) => { const k = Math.min(3, Math.floor(t)); return arr[k] + (arr[k + 1] - arr[k]) * (t - k); };
    const w = el(`<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn" data-p>▶ ${en ? 'Roll the marbles' : 'Gerakkan guli'}</button><label>t <input type="range" min="0" max="400" step="1" value="0" aria-label="${en ? 'Time' : 'Masa'}"></label><span class="lv-n">0 s</span></div><p class="lv-info pc-i" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w);
    const rg = w.querySelector('input'), bp = w.querySelector('[data-p]'), nOut = w.querySelector('.lv-n'), info = w.querySelector('.lv-info');
    let t = null;
    const P = pemain(w, v => { t = v; draw(); });
    const draw = () => {
      let h = '';
      if (t != null) {
        [[70, A, C.tr], [312, B, C.pa]].forEach(([x0, arr, col]) => {
          const d = at(arr, t), y = 370 - 35 * d, xc = x0 + 40 * t;
          h += ln(xc, 370, xc, y, MU3, 1.6, '4 4') + ln(x0, y, xc, y, MU3, 1.6, '4 4');
          for (let k = 1; k <= Math.floor(t + 1e-9) && k <= 4; k++) {
            const dd = arr[k] - arr[k - 1], ym = 370 - 35 * (arr[k] + arr[k - 1]) / 2;
            h += TT(x0 + 40 * k - 2, ym + 4, `+${nf(dd)}`, C.am, 12, 800, 'start');
          }
          h += `<circle cx="${fx(x0)}" cy="${fx(y)}" r="8" fill="${col}" stroke="${HALO}" stroke-width="2"/>` + dot(xc, y, C.tx, 4.5);
        });
      }
      svg.querySelector('.pc-g').innerHTML = ctx.th(h);
      const tt = t == null ? 0 : t;
      rg.value = Math.round(tt * 100); nOut.textContent = `${nf(tt, 1)} s`;
      bp.textContent = P.jalan ? (en ? '❚❚ Pause' : '❚❚ Henti') : `▶ ${en ? 'Roll the marbles' : 'Gerakkan guli'}`;
      if (t == null) { info.innerHTML = `<span style="font-weight:600;color:var(--mu)">${en ? 'Roll the marbles and compare the distance covered each second.' : 'Gerakkan guli dan bandingkan jarak yang dilalui setiap saat.'}</span>`; return; }
      const k = Math.floor(tt + 1e-9), sA = A.slice(1, k + 1).map((v, i) => nf(v - A[i])), sB = B.slice(1, k + 1).map((v, i) => nf(v - B[i]));
      info.innerHTML = k ? `${en ? 'Marble' : 'Guli'} <i>A</i>: ${sA.map(v => '+' + v).join(', ')} cm &nbsp;(<b>${en ? 'equal' : 'sama'}</b>)<br>${en ? 'Marble' : 'Guli'} <i>B</i>: ${sB.map(v => '+' + v).join(', ')} cm &nbsp;(<b>${k > 1 ? (en ? 'different' : 'berbeza') : '…'}</b>)`
        : `<i>A</i> = ${nf(at(A, tt), 1)} cm &nbsp; <i>B</i> = ${nf(at(B, tt), 1)} cm`;
    };
    bp.onclick = () => { if (P.jalan) { P.henti(); draw(); return; } const s = t == null || t >= 4 - 1e-9 ? 0 : t; P.main(s, 4, 1, draw); };
    rg.oninput = () => { P.henti(); t = +rg.value / 100; draw(); };
    draw();
  };

  /* ---------- 9.1/4 Contoh 3 & 4: lori Lim (tak seragam) dan bola golf (seragam) ---------- */
  L['9.1/4'] = ctx => {
    const en = ctx.en, kmj = U(en).kmj, j = U(en).j;
    tukar(ctx, pan => sim(ctx, pan, [
      Object.assign({ n: en ? "Lim's lorry" : 'Lori Lim', v: 1, vb: '0 0 500 236' }, trip({
        seg: [[150, 2], [200, 4]], ud: 'km', uL: kmj, kend: 'lori', col: C.pa, xl: en ? 'Time (h)' : 'Masa (j)', yl: en ? 'Distance (km)' : 'Jarak (km)',
        lbl: i => i ? `${en ? 'Next 4 hours' : '4 jam berikutnya'}: ${fr('200 km', '4 ' + j)} = 50 ${kmj}` : `${en ? 'First 2 hours' : '2 jam pertama'}: ${fr('150 km', '2 ' + j)} = 75 ${kmj}`,
        akhir: en ? 'Different speeds: non-uniform speed' : 'Laju berbeza: laju tak seragam', mula: en ? '1 hour = 1 second of animation' : '1 jam = 1 saat animasi'
      }, en)),
      Object.assign({ n: en ? 'Golf ball' : 'Bola golf', v: 2, vb: '0 0 500 236' }, trip({
        seg: [[45, 3], [75, 5], [60, 4]], titik: ['P', 'Q', 'R', 'S'], ud: 'm', uL: 'm/s', kend: 'bola', col: C.tx, xl: en ? 'Time (s)' : 'Masa (s)', yl: en ? 'Distance (m)' : 'Jarak (m)',
        lbl: i => [`<i>PQ</i>: ${fr('45 m', '3 s')} = 15 m/s`, `<i>QR</i>: ${fr('75 m', '5 s')} = 15 m/s`, `<i>RS</i>: ${fr('60 m', '4 s')} = 15 m/s`][i],
        akhir: en ? 'Same speed throughout: uniform speed (a straight line graph)' : 'Laju sama sepanjang masa: laju seragam (graf garis lurus)', mula: en ? 'Animation at 2× speed' : 'Animasi 2× laju'
      }, en))
    ]));
    cubaP(ctx, [{ l: en ? 'First 2 h' : '2 j pertama', a: 75, u: kmj }, { l: en ? 'Next 4 h' : '4 j berikutnya', a: 50, u: kmj }, { l: '', o: [en ? 'Uniform' : 'Seragam', en ? 'Non-uniform' : 'Tak seragam'], a: 1 }], { dalam: ctx.fig, sempit: true });
  };

  /* ---------- 9.1/5 Kecerunan graf jarak-masa = laju: seret dua titik pada garis ---------- */
  L['9.1/5'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    /* buang segi tiga statik (garis putus-putus amber & labelnya) dan lukis semula sebagai lapisan boleh seret */
    [...svg.querySelectorAll('line[stroke-dasharray]')].forEach(e => e.remove());
    const tk = [...svg.querySelectorAll('text')].filter(e => /perubahan|change|Kecerunan|Gradient/.test(e.textContent)); tk.forEach(e => e.remove());
    svg.insertAdjacentHTML('beforeend', '<g class="pc-g"></g>');
    svg.style.touchAction = 'none'; muat(ctx, svg);
    const X = t => 90 + 58.333 * t, Y = d => 380 - 5.3333 * d;
    const w = el(`<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn" data-p>▶ ${en ? 'Move the object' : 'Gerakkan objek'}</button></div><p class="lv-info pc-i" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w);
    const info = w.querySelector('.lv-info'), bp = w.querySelector('[data-p]');
    const Pt = { a: 2, b: 4 }; let t = null, gerak = false;
    const P = pemain(w, v => { t = v; draw(); });
    const draw = () => {
      const a = Math.min(Pt.a, Pt.b), b = Math.max(Pt.a, Pt.b), dx = b - a, dy = 10 * dx;
      let h = ln(X(a), Y(10 * a), X(b), Y(10 * a), C.am, 2.5, '6 5') + ln(X(b), Y(10 * a), X(b), Y(10 * b), C.am, 2.5, '6 5');
      h += TT((X(a) + X(b)) / 2, Y(10 * a) + 26.7, `${en ? 'change in' : 'perubahan'} ${it('x')} = ${dx} s`, C.am, 14, 700);
      h += TT(X(b) + 8.8, (Y(10 * a) + Y(10 * b)) / 2, `${en ? 'change in' : 'perubahan'} ${it('y')} = ${dy} m`, C.am, 14, 700, 'start');
      h += TT(250, 440, `${en ? 'Gradient' : 'Kecerunan'} = ${dy} m ÷ ${dx} s = 10 m/s = ${en ? 'speed' : 'laju'}`, MU3, 17, 700).replace(/ paint-order="[^"]*" stroke="[^"]*" stroke-width="5" stroke-linejoin="round"/, '');
      [['a', Pt.a], ['b', Pt.b]].forEach(([k, v]) => { h += `<circle cx="${fx(X(v))}" cy="${fx(Y(10 * v))}" r="11" fill="${C.pk}" fill-opacity="0.22" stroke="${C.pk}" stroke-width="1.5"/>` + dot(X(v), Y(10 * v), C.pk, 5.5) + `<circle class="lv-drag" data-p="${k}" cx="${fx(X(v))}" cy="${fx(Y(10 * v))}" r="22" fill="transparent"/>`; });
      if (t != null) { h += dot(X(t), Y(10 * t), C.tr, 7) + TT(X(t) - 10, Y(10 * t) - 14, `${nf(t, 1)} s, ${nf(10 * t, 0)} m`, C.tr, 13, 800, 'end'); }
      svg.querySelector('.pc-g').innerHTML = ctx.th(h);
      bp.textContent = P.jalan ? (en ? '❚❚ Pause' : '❚❚ Henti') : `▶ ${en ? 'Move the object' : 'Gerakkan objek'}`;
      info.innerHTML = t != null ? `${en ? 'At' : 'Pada'} t = ${nf(t, 1)} s: ${en ? 'distance' : 'jarak'} = ${nf(10 * t, 0)} m${t > 0.05 ? ` &nbsp;·&nbsp; ${fr(nf(10 * t, 0) + ' m', nf(t, 1) + ' s')} = <b>10 m/s</b>` : ''}`
        : gerak ? `${en ? 'Gradient' : 'Kecerunan'} = ${fr(dy + ' m', dx + ' s')} = <b>10 m/s</b> &nbsp;${en ? '(the same for any two points)' : '(sama bagi mana-mana dua titik)'}`
          : `<span style="font-weight:600;color:var(--mu)">${en ? 'Drag the pink points along the line.' : 'Seret titik merah jambu di sepanjang garis.'}</span>`;
    };
    let d = null;
    svg.addEventListener('pointerdown', e => { const c = e.target.closest('[data-p]'); if (!c) return; d = c.dataset.p; try { svg.setPointerCapture(e.pointerId); } catch (er) { } e.preventDefault(); });
    svg.addEventListener('pointermove', e => { if (!d) return; const p = svgPt(svg, e), v = clamp(Math.round((p.x - 90) / 58.333), 0, 6), o = d === 'a' ? Pt.b : Pt.a; if (v === o || v === Pt[d]) return; Pt[d] = v; gerak = true; P.henti(); t = null; draw(); });
    const up = () => { d = null; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    bp.onclick = () => { if (P.jalan) { P.henti(); draw(); return; } const s = t == null || t >= 6 - 1e-9 ? 0 : t; P.main(s, 6, 1.2, draw); };
    draw();
  };

  /* ---------- 9.1/6 Contoh 5 & 6: jalur masa (lompatan jam) dan laju purata ---------- */
  L['9.1/6'] = ctx => {
    const en = ctx.en, kmj = U(en).kmj, j = U(en).j;
    /* jalur masa: lompatan [label, jam], titik mula, label waktu */
    const garis = (o) => ({
      n: o.n, T: o.hop.length, v: 1.2, vb: '0 0 500 200', f: t => {
        const tot = o.hop.reduce((s, q) => s + q[1], 0), X = q => 40 + 420 * q / tot;
        let h = ln(40, 96, 460, 96, C.mu, 2.5), acc = 0;
        o.waktu.forEach((wk, i) => { const q = o.hop.slice(0, i).reduce((s, x) => s + x[1], 0); h += ln(X(q), 90, X(q), 102, C.mu, 2) + TT(X(q), i % 2 && o.selang ? 124 : 114, wk, C.tx, 12, 700); });
        o.hop.forEach((hp, i) => {
          const a = X(acc), b = X(acc + hp[1]); acc += hp[1];
          const k = clamp(t - i, 0, 1); if (k <= 0) return;
          const mx = (a + b) / 2, r = (b - a) / 2, ht = Math.min(34, r * 1.4 + 6);
          const path = `M${fx(a)},92 Q${fx(mx)},${fx(92 - ht * 2)} ${fx(b)},92`;
          h += `<path d="${path}" fill="none" stroke="${i === o.hop.length - 1 ? C.pk : C.am}" stroke-width="2.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${fx(1 - k)}"/>`;
          if (k >= 1) h += TT(mx, 92 - ht - 8, hp[0], i === o.hop.length - 1 ? C.pk : C.am, 11, 800);
        });
        /* jarak */
        let x0 = 40; const Dt = o.jarak.reduce((s, q) => s + q[0], 0);
        h += TT(40, 152, o.tempat[0], MU3, 12, 700, 'start');
        o.jarak.forEach((q, i) => { const x1 = x0 + 420 * q[0] / Dt; h += ln(x0, 170, x1, 170, [C.tr, C.gr][i % 2], 6) + TT((x0 + x1) / 2, 186, `${nf(q[0])} km`, [C.tr, C.gr][i % 2], 12, 800); x0 = x1; h += TT(x1, 152, o.tempat[i + 1], MU3, 12, 700, i === o.jarak.length - 1 ? 'end' : 'middle'); });
        h += TT(250, 24, `${en ? 'Time taken' : 'Masa diambil'}: ${jm(o.hop.slice(0, Math.floor(t + 1e-9)).reduce((s, q) => s + q[1], 0) + (t < o.hop.length ? o.hop[Math.floor(t)][1] * (t - Math.floor(t)) : 0), en)}`, C.tx, 15, 800);
        return { svg: h, info: t >= o.hop.length - 1e-9 ? o.akhir : `<span style="font-weight:600;color:var(--mu)">${en ? 'Count the hours, then the minutes.' : 'Kira jam dahulu, kemudian minit.'}</span>` };
      }
    });
    tukar(ctx, pan => sim(ctx, pan, [
      garis({ n: en ? 'Example 5' : 'Contoh 5', hop: [[`+1 ${j}`, 1], [`+1 ${j}`, 1], [`+1 ${j}`, 1], ['+30 min', 0.5]], waktu: ['8:00', '9:00', '10:00', '11:00', '11:30'],
        tempat: [en ? 'House' : 'Rumah', en ? 'Restaurant' : 'Restoran', (en ? 'Town ' : 'Bandar ') + it('B')], jarak: [[12], [30]],
        akhir: `3 ${j} 30 min = 3.5 ${j} &nbsp;·&nbsp; ${en ? 'Average speed' : 'Laju purata'} = ${fr('42 km', '3.5 ' + j)} = <b>12 ${kmj}</b>` }),
      garis({ n: en ? 'Example 6' : 'Contoh 6', hop: [...Array(6)].map(() => [`+1 ${j}`, 1]).concat([['+20 min', 1 / 3]]), waktu: ['0915', '1015', '1115', '1215', '1315', '1415', '1515', '1535'], selang: true,
        tempat: ['Kuantan', 'Kota Bharu'], jarak: [[360]],
        akhir: `6 ${j} 20 min = 6.33 ${j} &nbsp;·&nbsp; ${en ? 'Average speed' : 'Laju purata'} = ${fr('360 km', '6.33 ' + j)} = <b>56.87 ${kmj}</b>` })
    ]));
    cubaP(ctx, [{ l: en ? 'Example 5' : 'Contoh 5', a: 12, u: kmj }, { l: en ? 'Example 6' : 'Contoh 6', a: 56.87, u: kmj }], { dalam: ctx.fig, sempit: true });
  };

  /* ---------- 9.1/7 Contoh 7 & 8: penukar unit laju langkah demi langkah ---------- */
  L['9.1/7'] = ctx => {
    const en = ctx.en, kmj = U(en).kmj, j = U(en).j;
    const MOD = [
      { n: `${kmj} → m/s`, min: 6, max: 144, st: 6, v0: 72, u0: kmj, f: v => [`${nf(v)} ${kmj} = ${fr(nf(v) + ' km', '1 ' + j)}`, `= ${fr(`${nf(v)} × 1 000 m`, '1 × 3 600 s')}`, `= ${fr(nf(v * 1000) + ' m', '3 600 s')}`, `= <b>${nf(v / 3.6)} m/s</b>`] },
      { n: `${kmj} → km/min`, min: 6, max: 144, st: 6, v0: 72, u0: kmj, f: v => [`${nf(v)} ${kmj} = ${fr(nf(v) + ' km', '1 ' + j)}`, `= ${fr(nf(v) + ' km', '1 × 60 min')}`, `= ${fr(nf(v) + ' km', '60 min')}`, `= <b>${nf(v / 60)} km/min</b>`] },
      { n: 'm/s → km/min', min: 10, max: 300, st: 10, v0: 150, u0: 'm/s', f: v => [`${nf(v)} m/s = ${fr(nf(v) + ' m', '1 s')}`, `= ${fr(`${nf(v)} ÷ 1 000 km`, '1 ÷ 60 min')}`, `= ${fr(nf(v / 1000, 3) + ' km', '1 min')} × 60`, `= <b>${nf(v * 0.06)} km/min</b>`] }
    ];
    tukar(ctx, pan => {
    const w = el(`<div class="lv"><div class="pc-row">${MOD.map((m, i) => `<button type="button" class="lv-btn${i ? '' : ' on'}" data-m="${i}">${m.n}</button>`).join('')}</div>
      <div class="pc-row"><button type="button" class="lv-btn" data-p>▶ ${en ? 'Step' : 'Langkah'}</button><input type="range" aria-label="${en ? 'Value' : 'Nilai'}"><span class="lv-n"></span></div>
      <div class="pc-html" style="font-size:1em;gap:2px"></div><p class="lv-info pc-i" style="min-height:0;font-weight:600;color:var(--mu)">1 km = 1 000 m &nbsp;·&nbsp; 1 ${U(en).jam} = 60 min = 3 600 s</p></div>`);
    while (w.firstChild) pan.appendChild(w.firstChild);
    const rg = pan.querySelector('input'), nOut = pan.querySelector('.lv-n'), hd = pan.querySelector('.pc-html'), bp = pan.querySelector('[data-p]');
    let m = 0, k = 4;
    const draw = () => {
      const M = MOD[m], v = +rg.value, L4 = M.f(v);
      nOut.textContent = `${nf(v)} ${M.u0}`;
      hd.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:2px 8px">${L4.map((s, i) => `<span class="pc-l${i < k ? '' : ' off'}">${s}</span>`).join('')}</div>`;
      bp.textContent = k >= 4 ? (en ? '↻ Steps' : '↻ Langkah') : `▶ ${en ? 'Step' : 'Langkah'} ${k + 1}/4`;
    };
    const setM = i => { m = i; const M = MOD[i]; rg.min = M.min; rg.max = M.max; rg.step = M.st; rg.value = M.v0; k = 1; pan.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', +b.dataset.m === i)); draw(); };
    pan.querySelectorAll('[data-m]').forEach(b => b.onclick = () => setM(+b.dataset.m));
    rg.oninput = draw;
    bp.onclick = () => { k = k >= 4 ? 1 : k + 1; draw(); };
    setM(0);
    });
    cubaP(ctx, [{ l: '(a)', a: 20, u: 'm/s' }, { l: '(b)', a: 1.2, u: 'km/min' }, { l: en ? 'Ex. 8' : 'Contoh 8', a: 9, u: 'km/min' }], { dalam: ctx.fig, sempit: true });
  };

  /* ---------- 9.1/8 Contoh 9: triatlon, tukar 2 000 m ke km, jumlahkan jarak dan masa ---------- */
  L['9.1/8'] = ctx => {
    const en = ctx.en, kmj = U(en).kmj, j = U(en).j;
    const LEG = [[15, en ? 'Run' : 'Lari', '15 km', 'orang', C.tr], [2, en ? 'Swim' : 'Renang', '2 000 m', 'renang', C.gr], [25, en ? 'Cycle' : 'Basikal', '25 km', 'basikal', C.pa]];
    sim(ctx, ctx.fig, [{
      n: '', T: 42, v: 7, vb: '0 0 500 146', f: t => {
        const X = d => 30 + 440 * d / 42;
        let h = '', x0 = 0, leg = 0, tukar_ = t >= 42 - 1e-9;
        LEG.forEach(([d, nm, lb, , col], i) => {
          const a = X(x0), b = X(x0 + d);
          h += ln(a, 92, b, 92, col, 9) + ln(a, 84, a, 100, C.tx, 2);
          h += TT((a + b) / 2 + (i === 1 ? 0 : 0), i === 1 ? 128 : 116, i === 1 && tukar_ ? '2 km' : lb, col, 12, 800);
          h += TT((a + b) / 2, i === 1 ? 142 : 132, nm, MU3, 11, 600);
          if (t >= x0) leg = i; x0 += d;
        });
        h += ln(X(42), 84, X(42), 100, C.tx, 2) + bendera(X(42), 88, C.gr);
        const L_ = LEG[leg]; h += objek(L_[3], X(Math.min(t, 42)), 86, L_[4], 1);
        h += TT(250, 22, tukar_ ? `15 km + 2 km + 25 km = 42 km` : `${en ? 'Distance covered' : 'Jarak dilalui'}: ${nf(t, 1)} km`, C.tx, 15, 800);
        return { svg: h, info: tukar_ ? `${fr('2 000', '1 000')} km = 2 km &nbsp;·&nbsp; 2 ${j} + ${fr(6, 60)} ${j} = 2.1 ${j} &nbsp;·&nbsp; ${fr('42 km', '2.1 ' + j)} = <b>20 ${kmj}</b>` : `<span style="font-weight:600;color:var(--mu)">${en ? 'Follow Nurul through all three events.' : 'Ikut Nurul melalui ketiga-tiga acara.'}</span>` };
      }
    }]);
    cubaP(ctx, [{ l: en ? 'Total distance' : 'Jumlah jarak', a: 42, u: 'km' }, { l: en ? 'Total time' : 'Jumlah masa', a: 2.1, u: j }, { l: en ? 'Average speed' : 'Laju purata', a: 20, u: kmj, br: 1 }], { dalam: ctx.fig, sempit: true });
  };

  /* ---------- 9.1/9 Contoh 10: bas pada graf jarak-masa (seret garis masa) ---------- */
  L['9.1/9'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    const kmj = U(en).kmj, j = U(en).j;
    svg.insertAdjacentHTML('beforeend', '<g class="pc-g"></g>'); svg.style.touchAction = 'none'; muat(ctx, svg);
    const X = t => 90 + 58.333 * t, Y = d => 390 - 1.375 * d;
    const dist = t => t <= 2 ? 50 * t : t <= 3 ? 100 : Math.min(220, 100 + 60 * (t - 3));
    const w = el(`<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn" data-p>▶ ${en ? 'Drive' : 'Jalan'}</button><span style="font-weight:600;color:var(--mu)">${en ? 'or drag on the graph' : 'atau seret pada graf'}</span></div><p class="lv-info pc-i" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w);
    const info = w.querySelector('.lv-info'), bp = w.querySelector('[data-p]');
    let t = null;
    const P = pemain(w, v => { t = v; draw(); });
    const draw = () => {
      let h = '';
      if (t != null) {
        const d = dist(t), x = X(t), y = Y(d);
        h += ln(x, 390, x, y, C.tr, 1.8, '4 4') + objek('bas', x, y - 4, C.am, 0.62) + dot(x, y, C.tr, 5);
        const jam = 7 + t, hh = Math.floor(jam + 1e-9), mm = Math.round((jam - hh) * 60);
        h += TT(Math.min(x, 410), 452, `${hh}:${String(mm === 60 ? 0 : mm).padStart(2, '0')}`, C.tr, 13, 800);
      }
      svg.querySelector('.pc-g').innerHTML = ctx.th(h);
      bp.textContent = P.jalan ? (en ? '❚❚ Pause' : '❚❚ Henti') : `▶ ${en ? 'Drive' : 'Jalan'}`;
      if (t == null) { info.innerHTML = `<span style="font-weight:600;color:var(--mu)">${en ? 'Follow the bus from O to C.' : 'Ikut bas dari O ke C.'}</span>`; return; }
      const d = dist(t), fasa = t < 2 - 1e-9 ? (en ? 'moving from O to B' : 'bergerak dari O ke B') : t <= 3 + 1e-9 ? (en ? 'resting at B: distance does not change' : 'berehat di B: jarak tidak berubah') : t < 5 - 1e-9 ? (en ? 'moving from B to C' : 'bergerak dari B ke C') : (en ? 'arrived at C' : 'tiba di C');
      info.innerHTML = `t = ${nf(t, 1)} ${j}, ${en ? 'distance' : 'jarak'} = ${nf(d, 0)} km: ${fasa}` + (t >= 5 - 1e-9 ? `<br>${en ? 'Average speed' : 'Laju purata'} = ${fr('220 km', '5 ' + j)} = <b>44 ${kmj}</b>` : '');
    };
    const ke = e => { const p = svgPt(svg, e); return clamp(Math.round((p.x - 90) / 58.333 * 4) / 4, 0, 5); };
    let seret = false;
    svg.addEventListener('pointerdown', e => { const p = svgPt(svg, e); if (p.x < 80 || p.x > 450 || p.y < 40 || p.y > 410) return; seret = true; P.henti(); t = ke(e); try { svg.setPointerCapture(e.pointerId); } catch (er) { } e.preventDefault(); draw(); });
    svg.addEventListener('pointermove', e => { if (!seret) return; t = ke(e); draw(); });
    const up = () => { seret = false; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    bp.onclick = () => { if (P.jalan) { P.henti(); draw(); return; } const s = t == null || t >= 5 - 1e-9 ? 0 : t; P.main(s, 5, 1, draw); };
    draw();
    cubaP(ctx, [{ l: en ? 'Average speed' : 'Laju purata', a: 44, u: kmj }], { dalam: ctx.fig, sempit: true });
  };

  /* ---------- 9.1/10 Contoh 11: Haziq lawan pemenang tempat kedua (42 km) ---------- */
  L['9.1/10'] = ctx => {
    const en = ctx.en, kmj = U(en).kmj;
    tukar(ctx, pan => sim(ctx, pan, [{
      n: '', T: 52.5, v: 10, vb: '0 0 500 190', f: t => {
        const px = d => 60 + 8.6 * d;
        let h = '';
        [['Haziq', 50.4, 70, C.tr], [en ? '2nd' : 'Ke-2', 52.5, 140, C.pa]].forEach(([nm, tm, y, col]) => {
          const d = Math.min(42, 42 * t / tm);
          h += jalan(60, 421, y) + TT(52, y - 8, nm, col, 13, 800, 'end') + bendera(421, y + 4, C.gr);
          h += objek('basikal', px(d), y + 2, col, 0.85);
          if (t >= tm - 1e-9) h += TT(421, y + 26, ms_(tm), col, 12, 800, 'end');
        });
        h += TT(60, 20, `t = ${ms_(Math.floor(t * 60 + 1e-6) / 60)}`, C.tx, 15, 700, 'start') + TT(421, 20, '42 km', C.mu, 12, 700, 'end');
        const habis = t >= 52.5 - 1e-9;
        let info = `<span style="font-weight:600;color:var(--mu)">${en ? '1 minute of race = 0.1 s of animation' : '1 minit perlumbaan = 0.1 saat animasi'}</span>`;
        if (t >= 50.4 - 1e-9) info = `Haziq: ${fr('42 km', '0.84 ' + U(en).jam)} = <b>50 ${kmj}</b>`;
        if (habis) info += `<br>${en ? 'Time difference' : 'Beza masa'} = 52 min 30 s − 50 min 24 s = <b>2 min 6 s</b>`;
        return { svg: h, info };
      }
    }]));
    cubaP(ctx, [{ l: '(a)', a: 50, u: kmj }, { l: '(b)', a: 2, u: 'min' }, { l: '', a: 6, u: 's', al: en ? '(b) seconds' : '(b) saat' }], { sempit: true });
  };

  /* ---------- 9.1/11 Contoh 12: perjalanan pergi dan pulang Encik Lee ---------- */
  L['9.1/11'] = ctx => {
    const en = ctx.en, kmj = U(en).kmj, j = U(en).j;
    tukar(ctx, pan => sim(ctx, pan, [{
      n: '', T: 23 / 6, v: 1, vb: '0 0 500 204', f: t => {
        const px = d => 60 + 1.3 * d;
        let h = TT(60, 190, 'Kuala Lumpur', MU3, 12, 700, 'middle') + TT(450, 190, 'Johor Bahru', MU3, 12, 700, 'middle');
        [[en ? 'Out' : 'Pergi', 10 / 3, 72, C.tr, false], [en ? 'Return' : 'Pulang', 23 / 6, 142, C.pa, true]].forEach(([nm, tm, y, col, balik]) => {
          const k = Math.min(1, t / tm), d = balik ? 300 * (1 - k) : 300 * k;
          h += jalan(60, 450, y) + TT(12, y - 22, nm, col, 13, 800, 'start') + bendera(balik ? 60 : 450, y + 4, C.gr);
          h += objek('kereta', px(d), y + 2, col, 0.95, balik);
          if (t >= tm - 1e-9) h += TT(balik ? 60 : 450, y + 24, jm(tm, en), col, 12, 800, balik ? 'start' : 'end');
        });
        h += TT(255, 20, `t = ${jm(t, en)}`, C.tx, 15, 700) + TT(255, 104, '300 km', C.mu, 12, 700);
        const habis = t >= 23 / 6 - 1e-9;
        return { svg: h, info: (t >= 10 / 3 - 1e-9 ? `90 ${kmj} × ${fr(10, 3)} ${j} = <b>300 km</b>` : `<span style="font-weight:600;color:var(--mu)">${en ? '1 hour = 1 second of animation' : '1 jam = 1 saat animasi'}</span>`) + (habis ? `<br>${fr('300 km', fr(23, 6) + ' ' + j)} = <b>78.26 ${kmj}</b> ${en ? '(½ hour longer)' : '(½ jam lebih lama)'}` : '') };
      }
    }]));
    cubaP(ctx, [{ l: en ? 'Distance' : 'Jarak', a: 300, u: 'km' }, { l: en ? 'Return speed' : 'Laju pulang', a: 78.26, u: kmj }], { dalam: ctx.fig, sempit: true });
  };

  /* =================== 9.2 PECUTAN =================== */

  /* simulasi meter laju: v0 → v1 dalam T (unit masa), bar laju setiap dk unit masa */
  const pecut = o => ({
    n: o.n, T: o.T, v: o.v, vb: '0 0 500 214', f: t => {
      const vt = o.v0 + (o.v1 - o.v0) * t / o.T;
      let h = jalan(24, 476, 34);
      const s = k => { const a = (o.v1 - o.v0) / o.T; return o.v0 * k + a * k * k / 2; }, sT = s(o.T) || 1;
      h += objek(o.kend, 40 + 400 * s(t) / sT, 36, o.col, 0.95);
      h += meter(106, 174, 80, vt, o.vmax, o.step, o.u, o.col, o.vmin || 0);
      /* bar laju */
      const bx = 222, bw = 260, by = 182, bh = 112, n = Math.round(o.T / o.dk);
      h += ln(bx, by, bx + bw, by, C.mu, 2) + TT(bx + bw / 2, by + 25, o.xl, C.mu, 11, 600);
      for (let i = 0; i <= n; i++) {
        const tk = i * o.dk, x = bx + 10 + (bw - 20) * i / n, v = o.v0 + (o.v1 - o.v0) * tk / o.T, hh = bh * (v - (o.vmin || 0)) / (o.vmax - (o.vmin || 0));
        if (n <= 12 && !(i % (n > 8 ? 2 : 1))) h += TT(x, by + 11, nf(tk), C.mu, 10, 600);
        if (tk > t + 1e-9) continue;
        const bwid = Math.max(3, Math.min(18, (bw - 20) / n * 0.6));
        h += `<rect x="${fx(x - bwid / 2)}" y="${fx(by - hh)}" width="${fx(bwid)}" height="${fx(hh)}" rx="2" fill="${o.col}" fill-opacity="0.75"/>`;
        if (i && n <= 8) h += TT(x, by - hh - 10, (o.v1 > o.v0 ? '+' : '−') + nf(Math.abs(o.v1 - o.v0) * o.dk / o.T), C.am, 11, 800);
      }
      h += TT(250, 10, `t = ${nf(t, 1)} ${o.ut}`, C.tx, 13, 700);
      return { svg: h, info: o.info(t, vt) };
    }
  });

  /* ---------- 9.2/1 Pecutan, laju seragam, nyahpecutan: pelari & meter laju mengikut graf ---------- */
  L['9.2/1'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    svg.insertAdjacentHTML('beforeend', '<g class="pc-g"></g>'); muat(ctx, svg);
    const X = t => 90 + 43.75 * t, Y = v => 380 - 26.667 * v;
    const vAt = t => t <= 3 ? 10 * t / 3 : t <= 5 ? 10 : 10 - 10 * (t - 5) / 3;
    const pAt = t => t <= 3 ? 5 * t * t / 3 : t <= 5 ? 15 + 10 * (t - 3) : 35 + 10 * (t - 5) - 5 * (t - 5) * (t - 5) / 3;
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 112" role="img" aria-label="${en ? 'Runner and speedometer' : 'Pelari dan meter laju'}" style="touch-action:pan-y;max-height:max(70px,12vh)"></svg>
      <div class="lv-bar"><button type="button" class="lv-btn" data-p>▶ ${en ? 'Run' : 'Lari'}</button><label>t <input type="range" min="0" max="800" step="1" value="0" aria-label="${en ? 'Time' : 'Masa'}"></label><span class="lv-n">0 s</span></div><p class="lv-info pc-i" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w);
    const s2 = w.querySelector('svg'), rg = w.querySelector('input'), nOut = w.querySelector('.lv-n'), info = w.querySelector('.lv-info'), bp = w.querySelector('[data-p]');
    let t = null;
    const P = pemain(w, v => { t = v; draw(); });
    const draw = () => {
      const tt = t == null ? 0 : t, v = vAt(tt), fs = tt < 3 ? 0 : tt <= 5 ? 1 : 2;
      const col = [C.gr, C.am, C.rd][fs], nm = en ? ['acceleration', 'uniform speed', 'deceleration'][fs] : ['pecutan', 'laju seragam', 'nyahpecutan'][fs];
      svg.querySelector('.pc-g').innerHTML = ctx.th(t == null ? '' : ln(X(tt), 380, X(tt), Y(v), col, 1.8, '4 4') + ln(90, Y(v), X(tt), Y(v), col, 1.8, '4 4') + dot(X(tt), Y(v), col, 7));
      let h = jalan(14, 330, 78) + bendera(330, 82, C.gr) + objek('orang', 22 + 300 * pAt(tt) / 50, 80, col, 1);
      h += meter(418, 82, 62, v, 12, 2, 'm/s', col);
      s2.innerHTML = ctx.th(h);
      rg.value = Math.round(tt * 100); nOut.textContent = `${nf(tt, 1)} s`;
      bp.textContent = P.jalan ? (en ? '❚❚ Pause' : '❚❚ Henti') : `▶ ${en ? 'Run' : 'Lari'}`;
      info.innerHTML = t == null ? `<span style="font-weight:600;color:var(--mu)">${en ? 'Play and watch the speed change.' : 'Mainkan dan perhatikan perubahan laju.'}</span>`
        : `t = ${nf(tt, 1)} s, ${en ? 'speed' : 'laju'} = ${nf(v, 1)} m/s: <b style="color:${ctx.th(col)}">${nm}</b> (${en ? ['speed increases', 'speed unchanged', 'speed decreases'][fs] : ['laju bertambah', 'laju tidak berubah', 'laju berkurang'][fs]})`;
    };
    bp.onclick = () => { if (P.jalan) { P.henti(); draw(); return; } const s = t == null || t >= 8 - 1e-9 ? 0 : t; P.main(s, 8, 1, draw); };
    rg.oninput = () => { P.henti(); t = +rg.value / 100; draw(); };
    draw();
  };

  /* ---------- 9.2/2 Contoh 13 & 14: meter laju kereta lumba dan motosikal ---------- */
  L['9.2/2'] = ctx => {
    const en = ctx.en, kmj = U(en).kmj;
    tukar(ctx, pan => sim(ctx, pan, [
      pecut({ n: en ? 'Example 13' : 'Contoh 13', T: 5, v: 1, v0: 0, v1: 90, vmax: 100, step: 20, u: kmj, ut: 's', kend: 'kereta', col: C.pk, dk: 1, xl: en ? 'Time (s)' : 'Masa (s)',
        info: (t, v) => t >= 5 - 1e-9 ? `90 ${kmj} = ${fr('90 km', '60 × 60 s')} = 0.025 km/s &nbsp;·&nbsp; ${fr('0.025 km/s', '5 s')} = <b>0.005 km/s${sup2}</b>` : `${en ? 'From rest' : 'Daripada keadaan pegun'} (0 ${kmj}) ${en ? 'to' : 'ke'} 90 ${kmj}` }),
      pecut({ n: en ? 'Example 14' : 'Contoh 14', T: 6, v: 1, v0: 0, v1: 18, vmax: 20, step: 4, u: 'm/s', ut: 's', kend: 'motor', col: C.tr, dk: 1, xl: en ? 'Time (s)' : 'Masa (s)',
        info: (t, v) => t >= 6 - 1e-9 ? `${fr('(18 − 0) m/s', '6 s')} = <b>3 m/s${sup2}</b> &nbsp;${en ? '(+3 m/s every second: uniform acceleration)' : '(+3 m/s setiap saat: pecutan seragam)'}` : `${en ? 'Speed' : 'Laju'} = ${nf(v, 1)} m/s` })
    ]));
    cubaP(ctx, [{ l: en ? 'Example 13' : 'Contoh 13', a: 0.005, t: 0.0002, u: `km/s${sup2}` }, { l: en ? 'Example 14' : 'Contoh 14', a: 3, u: `m/s${sup2}` }], { sempit: true });
  };

  /* ---------- 9.2/3 Contoh 14 (sambungan): nyahpecutan, −4 m/s setiap saat ---------- */
  L['9.2/3'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    svg.insertAdjacentHTML('beforeend', '<g class="pc-g"></g>'); muat(ctx, svg);
    const X = t => 90 + 58.333 * t, Y = v => 330 - 11.25 * v;
    const w = el(`<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn" data-p>▶ ${en ? 'Brake' : 'Brek'}</button><label>t <input type="range" min="0" max="600" step="1" value="0" aria-label="${en ? 'Time' : 'Masa'}"></label><span class="lv-n">0 s</span></div><p class="lv-info pc-i" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w);
    const rg = w.querySelector('input'), nOut = w.querySelector('.lv-n'), info = w.querySelector('.lv-info'), bp = w.querySelector('[data-p]');
    let t = null;
    const P = pemain(w, v => { t = v; draw(); });
    const draw = () => {
      const tt = t == null ? 0 : t, v = 24 - 4 * tt;
      let h = '';
      if (t != null) {
        for (let k = 1; k <= Math.floor(tt + 1e-9); k++) h += ln(X(k - 1), Y(28 - 4 * k), X(k), Y(28 - 4 * k), C.am, 2, '4 3') + ln(X(k), Y(28 - 4 * k), X(k), Y(24 - 4 * k), C.am, 2.5) + TT(X(k) + 6, Y(26 - 4 * k), '−4', C.am, 12, 800, 'start');
        h += dot(X(tt), Y(v), C.tr, 7);
        h += meter(395, 150, 62, v, 24, 4, 'm/s', C.rd);
      }
      svg.querySelector('.pc-g').innerHTML = ctx.th(h);
      rg.value = Math.round(tt * 100); nOut.textContent = `${nf(tt, 1)} s`;
      bp.textContent = P.jalan ? (en ? '❚❚ Pause' : '❚❚ Henti') : `▶ ${en ? 'Brake' : 'Brek'}`;
      info.innerHTML = t == null ? `<span style="font-weight:600;color:var(--mu)">${en ? 'Apply the brake: how much does the speed drop each second?' : 'Tekan brek: berapakah laju berkurang setiap saat?'}</span>`
        : `t = ${nf(tt, 1)} s, ${en ? 'speed' : 'laju'} = ${nf(v, 1)} m/s` + (tt >= 1 ? ` &nbsp;·&nbsp; ${en ? 'drops' : 'berkurang'} <b>4 m/s ${en ? 'every second' : 'setiap saat'}</b>` : '');
    };
    bp.onclick = () => { if (P.jalan) { P.henti(); draw(); return; } const s = t == null || t >= 6 - 1e-9 ? 0 : t; P.main(s, 6, 1, draw); };
    rg.oninput = () => { P.henti(); t = +rg.value / 100; draw(); };
    draw();
    cubaP(ctx, [{ l: en ? 'Acceleration' : 'Pecutan', a: -4, u: `m/s${sup2}` }, { l: en ? 'Deceleration' : 'Nyahpecutan', a: 4, u: `m/s${sup2}` }], { dalam: ctx.fig, sempit: true });
  };

  /* ---------- 9.2/4 Contoh 15 (penukaran unit) & 16 (Rani: pergi lawan balik) ---------- */
  L['9.2/4'] = ctx => {
    const en = ctx.en, kmj = U(en).kmj, j = U(en).j;
    let nilai = 360;
    tukar(ctx, pan => {
      const S = sim(ctx, pan, [
        {
          n: en ? 'Example 15' : 'Contoh 15', html: true, T: 3, v: 1, f: t => {
            const k = Math.floor(t + 1e-9), v = nilai;
            const L3 = [`${fr(`${nf(v)} m/min`, 'min')} = ${fr(`${nf(v)} × 1 m`, 'min')} ÷ min`, `= ${fr(`${nf(v)} × ${fr(1, '1 000')} km`, 'min')} ÷ min`, `= ${fr(nf(v / 1000, 3) + ' km', 'min')} × ${fr(1, 'min')}`, `= <b>${nf(v / 1000, 3)} km/min${sup2}</b>`];
            return { html: L3.map((s, i) => `<div class="pc-l${i <= k ? '' : ' off'}">${s}</div>`).join(''), info: `<span style="font-weight:600;color:var(--mu)">1 m = ${fr(1, '1 000')} km</span>` };
          }
        },
        {
          n: en ? 'Example 16' : 'Contoh 16', T: 0.5, v: 0.1, vb: '0 0 500 200', f: t => {
            let h = '';
            [[en ? 'Going' : 'Pergi', 0.5, 70, C.tr], [en ? 'Return' : 'Balik', 0.4, 150, C.pa]].forEach(([nm, tm, y, col]) => {
              const k = Math.min(1, t / tm), x0 = 110, x1 = 450;
              h += TT(100, y, nm, col, 14, 800, 'end') + `<rect x="${x0}" y="${y - 13}" width="${x1 - x0}" height="26" rx="8" fill="${DIM}"/>` + `<rect x="${x0}" y="${y - 13}" width="${fx((x1 - x0) * k)}" height="26" rx="8" fill="${col}" fill-opacity="0.8"/>`;
              h += TT(x0 + 8, y, `${en ? 'change in speed' : 'perubahan laju'} ${nf(15 * k, 1)} ${kmj}`, C.tx, 12, 800, 'start');
              h += TT(x1, y + 26, `${nf(Math.min(t, tm), 2)} / ${nf(tm)} ${j}`, MU3, 11, 700, 'end');
              if (k >= 1) h += TT(x0, y + 26, `${nf(15 / tm, 1)} ${kmj}${sup2}`, C.am, 13, 800, 'start');
            });
            h += TT(250, 18, `t = ${nf(t, 2)} ${j}`, C.tx, 14, 700);
            const habis = t >= 0.5 - 1e-9;
            return { svg: h, info: habis ? `${fr('15 ' + kmj, '0.4 ' + j)} − ${fr('15 ' + kmj, fr(1, 2) + ' ' + j)} = 37.5 − 30 = <b>7.5 ${kmj}${sup2}</b>` : `<span style="font-weight:600;color:var(--mu)">${en ? 'Return time = 0.5 h − 0.1 h = 0.4 h' : 'Masa balik = 0.5 j − 0.1 j = 0.4 j'}</span>` };
          }
        }
      ], { atas: '' });
      /* gelangsar nilai bagi Contoh 15 */
      const g = el(`<div class="pc-row"><label style="font-weight:700;color:var(--mu);display:flex;align-items:center;gap:6px">${en ? 'Value' : 'Nilai'} <input type="range" min="60" max="1200" step="60" value="360" aria-label="${en ? 'Value' : 'Nilai'}"></label><span class="lv-n">360</span></div>`);
      pan.insertBefore(g, pan.querySelector('.pc-html'));
      const gi = g.querySelector('input'); gi.oninput = () => { nilai = +gi.value; g.querySelector('.lv-n').textContent = nf(nilai); S.lukis(); };
      const onTab = () => { g.style.display = S.cur === 0 ? '' : 'none'; };
      pan.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', onTab)); onTab();
    });
    cubaP(ctx, [{ l: en ? 'Example 15' : 'Contoh 15', a: 0.36, t: 0.001, u: `km/min${sup2}` }, { l: en ? 'Ex. 16 difference' : 'Contoh 16 beza', a: 7.5, u: `${kmj}${sup2}` }], { sempit: true });
  };

  /* ---------- 9.2/5 Contoh 17: Kumar 60 → 90 km/j dalam 20 minit, dua unit pecutan ---------- */
  L['9.2/5'] = ctx => {
    const en = ctx.en, kmj = U(en).kmj, j = U(en).j;
    let unit = 0;
    const S = sim(ctx, ctx.fig, [pecut({ n: '', T: 20, v: 5, v0: 60, v1: 90, vmin: 0, vmax: 100, step: 20, u: kmj, ut: 'min', kend: 'kereta', col: C.pk, dk: 5, xl: en ? 'Time (min)' : 'Masa (min)',
      info: (t, v) => t >= 20 - 1e-9 ? (unit ? `20 min = 20 × 60 s = 1 200 s &nbsp;·&nbsp; ${fr('30 ' + kmj, '1 200 s')} = <b>0.025 ${kmj} ${en ? 'per second' : 'per saat'}</b>` : `20 min = ${fr(20, 60)} ${U(en).jam} = ${fr(1, 3)} ${U(en).jam} &nbsp;·&nbsp; ${fr('30 ' + kmj, `(${fr(1, 3)}) ${j}`)} = <b>90 ${kmj} ${en ? 'per hour' : 'per jam'}</b>`)
        : `t = ${nf(t, 1)} min = ${nf(t * 60, 0)} s &nbsp;·&nbsp; ${en ? 'speed' : 'laju'} = ${nf(v, 1)} ${kmj}` })],
      { atas: `<button type="button" class="lv-btn on" data-u="0">${en ? 'per hour' : 'per jam'}</button><button type="button" class="lv-btn" data-u="1">${en ? 'per second' : 'per saat'}</button>` });
    S.R.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { unit = +b.dataset.u; S.R.querySelectorAll('[data-u]').forEach(x => x.classList.toggle('on', x === b)); S.lukis(); });
    cubaP(ctx, [{ l: '(a)', a: 90, al: `(a) ${kmj} ${en ? 'per hour' : 'per jam'}` }, { l: '(b)', a: 0.025, t: 0.0005, al: `(b) ${kmj} ${en ? 'per second' : 'per saat'}` }], { dalam: ctx.fig, sempit: true });
  };

  /* ---------- 9.2/6 Contoh 18 (Mira memecut) & 19 (motosikal memperlahankan) ---------- */
  L['9.2/6'] = ctx => {
    const en = ctx.en, kmj = U(en).kmj;
    const T = tukar(ctx, pan => {
      sim(ctx, pan, [
        pecut({ n: en ? 'Example 18' : 'Contoh 18', T: 6, v: 1, v0: 80, v1: 98, vmin: 0, vmax: 120, step: 20, u: kmj, ut: 's', kend: 'kereta', col: C.pk, dk: 1, xl: en ? 'Time (s)' : 'Masa (s)',
          info: (t, v) => t >= 6 - 1e-9 ? `3 ${kmj} × 6 = 18 ${kmj} &nbsp;·&nbsp; 80 + 18 = <b>98 ${kmj}</b>` : `+3 ${kmj} ${en ? 'every second' : 'setiap saat'} &nbsp;·&nbsp; ${nf(v, 1)} ${kmj}` }),
        pecut({ n: en ? 'Example 19' : 'Contoh 19', T: 25, v: 5, v0: 50, v1: 35, vmin: 0, vmax: 60, step: 10, u: kmj, ut: 's', kend: 'motor', col: C.tr, dk: 5, xl: en ? 'Time (s)' : 'Masa (s)',
          info: (t, v) => t >= 25 - 1e-9 ? `${fr(`(35 − 50) ${kmj}`, '25 s')} = <b>−0.6 ${kmj} ${en ? 'per second' : 'per saat'}</b>` : `${en ? 'Speed' : 'Laju'} = ${nf(v, 1)} ${kmj} (70% × 50 = 35)` })
      ]);
      cubaP(ctx, [{ l: en ? 'Ex. 18' : 'Contoh 18', a: 98, u: kmj }, { l: en ? 'Ex. 19' : 'Contoh 19', a: -0.6, u: `${kmj} ${en ? 'per second' : 'per saat'}` }], { dalam: pan, sempit: true });
    });
    if (T) { const b = ctx.fig.querySelector('.pc-ov button'); const lb = () => { const tx = en ? '▶ Simulation · Try' : '▶ Simulasi · Cuba'; if (!b.classList.contains('on') && b.textContent !== tx) b.textContent = tx; }; new MutationObserver(lb).observe(b, { childList: true }); lb(); }
  };

  /* ---------- 9.2/7 Contoh 20: seret titik v; nyahpecutan = v ÷ 30 ---------- */
  L['9.2/7'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    /* garis asal (ada dua salinan bertindih dalam rajah) dan label v dibuang, dilukis semula sebagai lapisan boleh seret */
    [...svg.querySelectorAll('line')].filter(e => e.getAttribute('x2') === '418.1').forEach(e => e.remove());
    [...svg.querySelectorAll('text')].filter(e => e.textContent.trim() === 'v').forEach(e => e.remove());
    svg.insertAdjacentHTML('beforeend', '<g class="pc-g"></g>'); svg.style.touchAction = 'none';
    const Y = v => 380 - 11.4286 * v;
    const w = el(`<div class="lv"><p class="lv-info pc-i" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w); muat(ctx, svg);
    const info = w.querySelector('.lv-info');
    let v = 24, gerak = false;
    const draw = () => {
      const y = Y(v), ok = gerak && v === 24;
      let h = ln(90, y, 418.1, 380, ok ? C.gr : C.pk, 4);
      h += `<circle cx="90" cy="${fx(y)}" r="12" fill="${C.pk}" fill-opacity="0.22" stroke="${C.pk}" stroke-width="1.5"/>` + dot(90, y, C.pk, 6);
      h += TT(74, y, gerak ? `${v}` : it('v'), gerak ? C.pk : C.tx, 17, 700, 'end');
      h += `<rect class="lv-drag" data-p="v" x="40" y="${fx(y - 22)}" width="80" height="44" fill="transparent"/>`;
      svg.querySelector('.pc-g').innerHTML = ctx.th(h);
      info.innerHTML = gerak ? `<i>v</i> = ${v} m/s: ${en ? 'deceleration' : 'nyahpecutan'} = ${fr(`${v} m/s`, '30 s')} = <b>${nf(v / 30)} m/s${sup2}</b>${ok ? ` <span style="color:var(--gr)">= 0.8 ✓</span>` : ''}`
        : `<span style="font-weight:600;color:var(--mu)">${en ? 'Drag the point <i>v</i> up or down: for which <i>v</i> is the deceleration 0.8 m/s²?' : 'Seret titik <i>v</i> ke atas atau ke bawah: pada <i>v</i> berapakah nyahpecutan = 0.8 m/s²?'}</span>`;
    };
    let d = false;
    svg.addEventListener('pointerdown', e => { if (!e.target.closest('[data-p]')) return; d = true; try { svg.setPointerCapture(e.pointerId); } catch (er) { } e.preventDefault(); });
    svg.addEventListener('pointermove', e => { if (!d) return; const p = svgPt(svg, e), nv = clamp(Math.round((380 - p.y) / 11.4286), 1, 28); if (nv === v && gerak) return; v = nv; gerak = true; draw(); });
    const up = () => { d = false; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    draw();
    cubaP(ctx, [{ l: '(a) <i>v</i> =', a: 24, u: 'm/s' }], { sempit: true });
  };

  /* ---------- 9.2/8 Contoh 20 (sambungan): lori mainan, jarak anggaran 24 × 2.5 ---------- */
  L['9.2/8'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    svg.insertAdjacentHTML('beforeend', '<g class="pc-g"></g>'); muat(ctx, svg);
    const X = t => 90 + 10.937 * t, Y = v => 380 - 11.4286 * v;
    const w = el(`<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn" data-p>▶ 2.5 s</button><button type="button" class="lv-btn" data-a>▶ 30 s</button></div><p class="lv-info pc-i" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w);
    const info = w.querySelector('.lv-info'), bp = w.querySelector('[data-p]'), ba = w.querySelector('[data-a]');
    let t = null, sorot = false;
    const P = pemain(w, v => { t = v; draw(); });
    const draw = () => {
      let h = '';
      if (t != null) {
        const v = 24 - 0.8 * t;
        if (sorot) { const tt = Math.min(t, 2.5); h += `<rect x="90" y="${fx(Y(24))}" width="${fx(X(tt) - 90)}" height="${fx(380 - Y(24))}" fill="${C.am}" fill-opacity="0.3" stroke="${C.am}" stroke-width="2"/>`; if (t >= 2.5 - 1e-9) h += ln(X(2.5), 380, X(2.5), 392, C.am, 2) + TT(X(2.5), 404, '2.5', C.am, 12, 800) + TT(X(2.5) + 10, Y(24) + 30, '24 m/s × 2.5 s = 60 m', C.am, 14, 800, 'start'); }
        h += ln(X(t), 380, X(t), Y(v), C.tr, 1.8, '4 4') + dot(X(t), Y(v), C.tr, 7) + objek('lori', X(t) + 4, Y(v) - 8, C.tr, 0.7);
        h += TT(440, 40, `t = ${nf(t, 1)} s, ${nf(v, 1)} m/s`, C.tx, 14, 700, 'end');
      }
      svg.querySelector('.pc-g').innerHTML = ctx.th(h);
      info.innerHTML = t == null ? `<span style="font-weight:600;color:var(--mu)">${en ? 'Play the first 2.5 s, or the whole 30 s.' : 'Mainkan 2.5 s pertama, atau keseluruhan 30 s.'}</span>`
        : sorot && t >= 2.5 - 1e-9 ? `${en ? 'Distance' : 'Jarak'} = 24 m/s × 2.5 s = <b>60 m</b> ${en ? '(estimate: the speed decreases)' : '(anggaran: laju berkurang)'}`
          : `${en ? 'Speed decreases by 0.8 m/s every second' : 'Laju berkurang 0.8 m/s setiap saat'}: ${nf(24 - 0.8 * t, 1)} m/s`;
    };
    bp.onclick = () => { sorot = true; P.main(0, 2.5, 1, draw); };
    ba.onclick = () => { sorot = false; P.main(0, 30, 7.5, draw); };
    draw();
    cubaP(ctx, [{ l: '(a) <i>v</i> =', a: 24, u: 'm/s' }, { l: '(b)', a: 60, u: 'm' }], { dalam: ctx.fig, sempit: true });
  };
})();
