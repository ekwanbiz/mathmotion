'use strict';
/* =================== Bab 13 Kebarangkalian Mudah (T2) · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Teks slaid tidak diubah. Rajah asal dikekalkan
   (dibalut .lv supaya boleh disentuh) dan ditambah interaksi: lambung syiling/dadu, cabut kad, ruang sampel
   dibina dengan ketik, peristiwa pelengkap diserlahkan, garis nombor kebarangkalian boleh diseret.
   Simulasi guna Math.random; keadaan awal paparan sama dengan rajah asal.
   Warna SVG dilukis dalam palet gelap C.* lalu ditukar dengan ctx.th(); widget HTML guna pemboleh ubah CSS tema. */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, fx, T, el, svgPt } = window.TMLV;
  const NS = 'http://www.w3.org/2000/svg';
  const SURF = '#131C2E', BD = '#22304A';

  /* ---------- gaya khas bab ini (sekali sahaja) ---------- */
  if (!document.getElementById('pb-lv-css')) {
    const st = document.createElement('style'); st.id = 'pb-lv-css';
    st.textContent = `
.pb-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 10px}
.pb-coin{width:46px;height:46px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;line-height:1;border:3px solid var(--am);background:color-mix(in srgb,var(--am) 18%,var(--surf));color:var(--tx);flex:none}
.pb-coin.g{border-color:var(--tr);background:color-mix(in srgb,var(--tr) 18%,var(--surf))}
.pb-flip{animation:pbFlip .5s ease}
@keyframes pbFlip{0%{transform:rotateY(0) translateY(0)}50%{transform:rotateY(540deg) translateY(-14px)}100%{transform:rotateY(1080deg) translateY(0)}}
.pb-pop{animation:pbPop .45s ease}
@keyframes pbPop{0%{transform:scale(.6);opacity:.2}60%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}}
.lv .pb-die{width:40px;height:40px;flex:none}
.pb-chips{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;align-items:center}
.pb-chip{min-width:34px;min-height:32px;padding:0 6px;border-radius:9px;border:2px dashed var(--bd);display:inline-flex;align-items:center;justify-content:center;font-weight:800;color:var(--mu);background:var(--surf)}
.pb-chip.on{border-style:solid;border-color:var(--gr);color:var(--tx);background:color-mix(in srgb,var(--gr) 16%,var(--surf))}
.pb-grid{display:grid;gap:4px;width:100%}
.pb-grid button{min-height:30px;padding:0;border-radius:8px;border:2px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit;font-weight:800;cursor:pointer}
.pb-grid button.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 22%,var(--surf))}
.pb-grid button.ok{border-color:var(--gr)}.pb-grid button.no{border-color:var(--rd)}
.lv-cuba .pb-wide{flex-basis:100%;display:flex;flex-direction:column;gap:4px;font-weight:700}
.pb-pilih{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;font-weight:700}
.pb-pilih .lv-btn{min-height:34px;padding:0 9px;font-weight:700}
.pb-pilih .lv-btn.ok{border-color:var(--gr);background:color-mix(in srgb,var(--gr) 16%,var(--surf))}
.pb-pilih .lv-btn.no{border-color:var(--rd);background:color-mix(in srgb,var(--rd) 12%,var(--surf))}
.lv .lv-info .fr{font-size:.92em}
.pb-tap{cursor:pointer}
.lv-cuba.pb-k2{padding:5px 10px;gap:4px 8px}.pb-k2 input{min-height:32px}.pb-k2 .lv-btn{min-height:34px}
.pb-card{cursor:pointer;transition:box-shadow .2s,opacity .2s,transform .2s}
.pb-card.on{box-shadow:0 0 0 3px var(--c);transform:scale(1.02)}
.pb-card.off{opacity:.5}
td.pb-hl,th.pb-hl{background:color-mix(in srgb,var(--am) 24%,transparent)!important;box-shadow:inset 0 0 0 2px var(--am)}
.sl-table td.pb-k,.sl-table th.pb-k{cursor:pointer}
@media (max-width:600px){.pb-grid button{min-height:28px}.lv .pb-die{width:34px;height:34px}}`;
    document.head.appendChild(st);
  }

  /* ---------- pembantu ---------- */
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const ringkas = (a, b) => { const g = gcd(a, b) || 1; return [a / g, b / g]; };
  const frR = (a, b) => { const [p, q] = ringkas(a, b); return q === 1 ? String(p) : fr(p, q); };
  const frS = (a, b) => { const [p, q] = ringkas(a, b); return (p === a ? fr(a, b) : `${fr(a, b)} = ${q === 1 ? p : fr(p, q)}`); };
  const dp = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toFixed(d);
  const PA = `<i>P</i>(<i>A</i>)`, PAc = `<i>P</i>(<i>A</i>')`, nA = `<i>n</i>(<i>A</i>)`, nAc = `<i>n</i>(<i>A'</i>)`, nS = `<i>n</i>(<i>S</i>)`;
  const rint = n => Math.floor(Math.random() * n);
  const mkG = h => { const g = document.createElementNS(NS, 'g'); g.innerHTML = h; return g; };
  const svgOf = ctx => ctx.fig.querySelector('svg.sl-svg');
  /* balut rajah asal dalam .lv (sentuhan tidak mencetus leret slaid); vb = viewBox baharu (pangkas ruang kosong sahaja),
     px = ruang yang diperlukan oleh widget di bawah rajah */
  function balut(ctx, vb, px) {
    const svg = svgOf(ctx); const w = el('<div class="lv"></div>');
    ctx.fig.insertBefore(w, svg); w.appendChild(svg); svg.classList.add('lv-svg');
    if (vb) svg.setAttribute('viewBox', vb);
    tinggi(svg, px);
    return { w, svg };
  }
  const tinggi = (svg, px) => { svg.style.maxHeight = `max(150px, calc(100dvh - ${215 + px}px))`; };

  /* ---------- nilai: nombor, pecahan "a/b", peratus, tolak unikod ---------- */
  const parse = s => {
    s = String(s).trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/^rm/i, '');
    const m = /^([+-]?)(\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)$/.exec(s);
    if (m) { const d = +m[3].replace(',', '.'); if (!d) return NaN; const v = +m[2].replace(',', '.') / d; return m[1] === '-' ? -v : v; }
    let pc = false; if (/%$/.test(s)) { pc = true; s = s.slice(0, -1); }
    s = s.replace(',', '.');
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    return pc ? +s / 100 : +s;
  };
  /* jawapan pecahan: pecahan setara tepat, atau perpuluhan/peratus dalam toleransi 0.005 */
  const padan = (raw, it) => {
    const v = parse(raw); if (isNaN(v)) return false;
    if (it.f !== undefined) { const a = parse(it.f); return /\//.test(raw) ? Math.abs(v - a) < 1e-9 : Math.abs(v - a) <= 0.005 + 1e-9; }
    return Math.abs(v - it.a) < 1e-9;
  };

  /* ---------- kotak "Cuba dulu" (versi bab: terima a/b, perpuluhan setara, peratus) ----------
     items: { l: label HTML, a: nombor | f: 'a/b', u: unit selepas }  o: { at: 'fig' | 'txt' | elemen, pra: elemen tambahan, cek: () => bool } */
  function cubaP(ctx, items, o = {}) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>${items.map((it, i) => `<label><span>${it.l}</span><input data-i="${i}" inputmode="${it.f !== undefined ? 'text' : 'decimal'}" autocomplete="off"${it.w ? ` style="width:${it.w}em"` : ''} aria-label="${(it.l.replace(/<[^>]+>/g, '') || '?').trim()}">${it.u || ''}</label>`).join('')}<button type="button" class="lv-btn" data-s>${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    if (o.pra) [].concat(o.pra).reverse().forEach(x => box.insertBefore(x, box.children[1]));
    if (o.kompak) box.classList.add('pb-k2');
    if (o.at === 'fig') ctx.fig.appendChild(box);
    else if (o.at && o.at.appendChild) o.at.appendChild(box);
    else {
      const tgt = [...ctx.txt.children].find(c => c.tagName === 'P' && /^(Penyelesaian|Solution):?$/.test(c.textContent.trim()));
      if (tgt) ctx.txt.insertBefore(box, tgt); else ctx.txt.appendChild(box);
    }
    const inp = [...box.querySelectorAll('input')], fb = box.querySelector('.lv-fb');
    let cubaan = 0;
    const semak = () => {
      let ok = 0, n = inp.length;
      inp.forEach((x, i) => { const b = padan(x.value, items[i]); x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++; });
      if (o.cek) { n++; if (o.cek()) ok++; }
      cubaan++;
      if (ok === n) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; (o.onOk || ctx.revealAll)(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = (n > 1 ? `${ok}/${n} ${en ? 'correct. ' : 'betul. '}` : '') + (en ? 'Try again.' : 'Cuba lagi.');
        if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => { if (o.onShow) o.onShow(); ctx.revealAll(); }; box.appendChild(s); }
      }
    };
    box.querySelector('[data-s]').onclick = semak;
    inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
    return box;
  }

  /* ---------- Cuba dulu berbentuk pilihan (mungkin / tidak mungkin ...) ---------- */
  function cubaPilih(ctx, items, ops, o = {}) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b>
      ${items.map((it, i) => `<div class="pb-pilih pb-wide" data-i="${i}" style="flex-direction:row"><span style="min-width:2.2em">${it.l}</span>${ops.map((t, j) => `<button type="button" class="lv-btn" data-j="${j}" aria-pressed="false">${t}</button>`).join('')}</div>`).join('')}
      <button type="button" class="lv-btn" data-s>${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    if (o.at === 'fig') ctx.fig.appendChild(box); else ctx.txt.appendChild(box);
    const pil = items.map(() => -1), fb = box.querySelector('.lv-fb');
    box.querySelectorAll('.pb-pilih').forEach(r => r.querySelectorAll('[data-j]').forEach(b => b.onclick = () => {
      pil[+r.dataset.i] = +b.dataset.j; r.querySelectorAll('[data-j]').forEach(x => { x.classList.toggle('on', x === b); x.classList.remove('ok', 'no'); x.setAttribute('aria-pressed', x === b); });
    }));
    let cubaan = 0;
    box.querySelector('[data-s]').onclick = () => {
      let ok = 0; cubaan++;
      box.querySelectorAll('.pb-pilih').forEach(r => { const i = +r.dataset.i, b = r.querySelector(`[data-j="${pil[i]}"]`); const y = pil[i] === items[i].a; if (y) ok++; if (b) { b.classList.remove('on'); b.classList.add(y ? 'ok' : 'no'); } });
      if (ok === items.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = `${ok}/${items.length} ${en ? 'correct. Try again.' : 'betul. Cuba lagi.'}`;
        if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => ctx.revealAll(); box.appendChild(s); }
      }
    };
    return box;
  }

  /* ---------- muka dadu (SVG) ---------- */
  const PIP = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const dadu = (cx, cy, s, v, st, fill, pip) => `<rect x="${fx(cx - s / 2)}" y="${fx(cy - s / 2)}" width="${fx(s)}" height="${fx(s)}" rx="${fx(s * 0.18)}" fill="${fill}" stroke="${st}" stroke-width="${fx(Math.max(2, s * 0.06))}"/>`
    + PIP[v].map(([a, b]) => `<circle cx="${fx(cx + a * s * 0.26)}" cy="${fx(cy + b * s * 0.26)}" r="${fx(s * 0.085)}" fill="${pip}"/>`).join('');
  const daduSvg = (ctx, v, col) => ctx.th(`<svg class="pb-die" viewBox="0 0 40 40" aria-hidden="true">${dadu(20, 20, 34, v, col || C.am, SURF, C.tx)}</svg>`);
  /* putar muka dadu sebentar sebelum berhenti pada v */
  function gulung(holder, ctx, v, done, col) {
    let k = 0; const t = setInterval(() => {
      holder.innerHTML = daduSvg(ctx, k < 6 ? 1 + rint(6) : v, col); k++;
      if (k > 6) { clearInterval(t); holder.firstChild.classList.add('pb-pop'); if (done) done(); }
    }, 55);
  }
  /* bar ujian berulang: ×1 ×10 ×100 ↺ */
  const ujiBar = (en, pre = '') => `<div class="lv-bar">${pre}<button type="button" class="lv-btn" data-k="1">${en ? 'Try' : 'Cuba'} ×1</button><button type="button" class="lv-btn" data-k="10">×10</button><button type="button" class="lv-btn" data-k="100">×100</button><button type="button" class="lv-btn" data-k="0" aria-label="${en ? 'Reset' : 'Set semula'}">↺</button></div>`;

  /* ---------- gambar rajah Venn: titik + label, dalam / luar elips ---------- */
  function vennParts(svg) {
    const e = svg.querySelector('ellipse'), cx = +e.getAttribute('cx'), cy = +e.getAttribute('cy'), rx = +e.getAttribute('rx'), ry = +e.getAttribute('ry');
    const dots = [...svg.querySelectorAll('circle')].map(c => {
      const x = +c.getAttribute('cx'), y = +c.getAttribute('cy'), t = c.nextElementSibling;
      return { c, t, x, y, v: +t.textContent, inA: ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1 };
    });
    const r = svg.querySelector('rect');
    return { e, cx, cy, rx, ry, dots, rect: [+r.getAttribute('x'), +r.getAttribute('y'), +r.getAttribute('width'), +r.getAttribute('height')] };
  }
  /* lapisan kawasan A' (luar elips dalam ξ), disisip di bawah elips */
  function lapisPelengkap(ctx, svg, V) {
    const [x, y, w, h] = V.rect;
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', `M${x},${y} h${w} v${h} h${-w} Z M${fx(V.cx - V.rx)},${V.cy} a${V.rx},${V.ry} 0 1,0 ${fx(2 * V.rx)},0 a${V.rx},${V.ry} 0 1,0 ${fx(-2 * V.rx)},0 Z`);
    p.setAttribute('fill', ctx.th(C.tr) + '30'); p.setAttribute('fill-rule', 'evenodd'); p.style.opacity = 0; p.style.transition = 'opacity .4s';
    svg.insertBefore(p, V.e); return p;
  }
  const warnaTitik = (ctx, d, col) => { d.c.setAttribute('fill', ctx.th(col)); d.c.setAttribute('r', col === C.tx ? 3.5 : 6); d.t.setAttribute('fill', ctx.th(col)); };
  const kilat = (node, ctx) => { node.animate ? node.animate([{ opacity: 1 }, { opacity: .2 }, { opacity: 1 }], { duration: 500 }) : 0; };

  /* ---------- gambar rajah pokok: cabang (line, path, rect, label, pasangan) ---------- */
  function pokokParts(svg) {
    return [...svg.querySelectorAll('line')].filter(l => l.nextElementSibling && l.nextElementSibling.tagName === 'path').map(l => {
      const p = l.nextElementSibling, r = p.nextElementSibling, t = r.nextElementSibling, pr = t.nextElementSibling;
      const o = { l, p, r, t, pr, lab: t.textContent.trim(), pair: pr.textContent.trim(), y: +r.getAttribute('y') + 20 };
      o.st0 = l.getAttribute('stroke'); o.f0 = pr.getAttribute('fill'); return o;
    });
  }
  function serlahCabang(ctx, B, i, col) {
    B.forEach((b, k) => {
      const on = Array.isArray(i) ? i.includes(k) : k === i, c = on ? ctx.th(col) : b.st0;
      b.l.setAttribute('stroke', c); b.p.setAttribute('stroke', c); b.r.setAttribute('stroke', c); b.l.setAttribute('stroke-width', on ? 4.5 : 2.5);
      b.pr.setAttribute('fill', on ? ctx.th(col) : b.f0); b.pr.setAttribute('font-size', on ? 19 : 17);
    });
  }
  /* sasaran ketik selebar baris bagi setiap cabang */
  function sasaranCabang(svg, B, x0, cb) {
    B.forEach((b, k) => {
      const r = document.createElementNS(NS, 'rect');
      r.setAttribute('x', x0); r.setAttribute('y', b.y - 30); r.setAttribute('width', 400 - x0 + 60); r.setAttribute('height', 60); r.setAttribute('fill', 'transparent');
      r.setAttribute('class', 'pb-tap'); r.setAttribute('role', 'button'); r.setAttribute('tabindex', '0'); r.setAttribute('aria-label', b.pair);
      r.addEventListener('click', () => cb(k)); r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cb(k); } });
      svg.appendChild(r);
    });
  }
  /* animasi pilihan rawak: lompat antara cabang lalu berhenti */
  function rawakAnim(n, step, done) {
    const akhir = rint(n); let k = 0; const L0 = 8 + rint(n);
    const t = setInterval(() => { const i = k < L0 ? k % n : akhir; step(i); k++; if (k > L0) { clearInterval(t); done(akhir); } }, 90);
  }

  /* ================= 13.1/1 Skala kebarangkalian: penanda boleh diseret ================= */
  L['13.1/1'] = ctx => {
    const en = ctx.en;
    const { w, svg } = balut(ctx, '0 90 500 300', 110);
    const X = p => 50 + 400 * p;
    const g = mkG(''); svg.appendChild(g);
    const info = el('<p class="lv-info" aria-live="polite"></p>');
    const bar = el(`<div class="lv-bar"><button type="button" class="lv-btn" data-v="0">0</button><button type="button" class="lv-btn" data-v="0.25">0.25</button><button type="button" class="lv-btn" data-v="0.5">0.5</button><button type="button" class="lv-btn" data-v="0.75">0.75</button><button type="button" class="lv-btn" data-v="1">1</button><span style="font-weight:700;color:var(--mu)">${en ? 'or drag the marker' : 'atau seret penanda'}</span></div>`);
    w.appendChild(bar); w.appendChild(info);
    let p = 0.5, drag = false;
    const draw = () => {
      const col = p === 0 ? C.rd : p === 1 ? C.gr : C.am, x = X(p);
      g.innerHTML = ctx.th(`<line x1="50" y1="220" x2="${fx(x)}" y2="220" stroke="${col}" stroke-width="8" stroke-linecap="round" opacity=".55"/>`
        + `<circle class="lv-drag" cx="${fx(x)}" cy="220" r="13" fill="${col}" stroke="${C.tx}" stroke-width="3"/>`
        + T(Math.max(70, Math.min(430, x)), 140, `P = ${+dp(p)}`, col, 20, 800));
      const k = Math.round(p * 20), [a, b] = ringkas(k, 20);
      const kat = p === 0 ? (en ? 'Will not happen' : 'Tidak akan berlaku') : p === 1 ? (en ? 'Will certainly happen' : 'Pasti akan berlaku') : (en ? 'May happen' : 'Mungkin berlaku');
      const frac = b === 1 ? a : fr(a, b);
      info.innerHTML = `${en ? 'Fraction' : 'Pecahan'} ${frac} = ${en ? 'decimal' : 'perpuluhan'} ${+dp(p)} = ${Math.round(p * 100)}% &nbsp;→&nbsp; <b style="color:var(--${p === 0 ? 'rd' : p === 1 ? 'gr' : 'am'})">${kat}</b>`;
      bar.querySelectorAll('[data-v]').forEach(b2 => b2.classList.toggle('on', +b2.dataset.v === p));
    };
    const set = e => { const q = svgPt(svg, e); p = Math.round(Math.max(0, Math.min(1, (q.x - 50) / 400)) * 20) / 20; draw(); };
    svg.addEventListener('pointerdown', e => { const q = svgPt(svg, e); if (q.y < 160 || q.y > 260) return; drag = true; svg.setPointerCapture(e.pointerId); set(e); e.preventDefault(); });
    svg.addEventListener('pointermove', e => { if (drag) set(e); });
    const up = () => { drag = false; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    bar.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { p = +b.dataset.v; draw(); });
    draw();
  };

  /* ================= 13.1/2 Lambung syiling: graf kebarangkalian eksperimen sendiri ================= */
  L['13.1/2'] = ctx => {
    const en = ctx.en, MAX = 1200;
    const { w, svg } = balut(ctx, null, 120);
    const X = n => 80 + 370 * n / 1200, Y = p => 330 - 280 * p;
    const g = mkG(''); svg.appendChild(g);
    const ANG = en ? 'Head' : 'Angka', GAM = en ? 'Tail' : 'Gambar';
    const bar = el(ujiBar(en, `<span class="pb-coin" aria-hidden="true">?</span>`));
    const info = el(`<p class="lv-info" aria-live="polite"></p>`);
    w.appendChild(bar); w.appendChild(info);
    const coin = bar.querySelector('.pb-coin');
    let n = 0, a = 0, pts = [], tanda = null;
    const draw = () => {
      let h = '';
      if (pts.length > 1) h += `<polyline points="${pts.map(([x, y]) => `${fx(X(x))},${fx(Y(y))}`).join(' ')}" fill="none" stroke="${C.tr}" stroke-width="2.5" stroke-linejoin="round"/>`;
      if (n) h += `<circle cx="${fx(X(n))}" cy="${fx(Y(a / n))}" r="5" fill="${C.tr}"/>`;
      if (tanda) h += `<circle cx="${fx(X(tanda[0]))}" cy="${fx(Y(tanda[1]))}" r="7" fill="${C.am}" stroke="${C.tx}" stroke-width="2"/>`;
      g.innerHTML = ctx.th(h);
      info.innerHTML = n ? `<span style="color:var(--tr)">●</span> ${en ? 'Your experiment' : 'Eksperimen anda'}: ${en ? 'heads' : 'angka'} ${a} ${en ? 'out of' : 'daripada'} ${n} ${en ? 'tosses' : 'lambungan'} → ${fr(a, n)} = <b>${dp(a / n)}</b>`
        : (en ? 'Toss the coin. Your line (blue) is drawn on the same graph.' : 'Lambung syiling. Garis anda (biru) dilukis pada graf yang sama.');
      bar.querySelectorAll('[data-k]').forEach(b => { if (+b.dataset.k) b.disabled = n >= MAX; });
    };
    const lambung = k => {
      let last = 0;
      for (let i = 0; i < k && n < MAX; i++) { last = Math.random() < 0.5 ? 1 : 0; a += last; n++; pts.push([n, a / n]); }
      coin.textContent = last ? ANG : GAM; coin.classList.toggle('g', !last);
      coin.classList.remove('pb-flip'); void coin.offsetWidth; coin.classList.add('pb-flip');
      draw();
    };
    bar.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (!k) { n = a = 0; pts = []; coin.textContent = '?'; coin.classList.remove('g'); draw(); } else lambung(k); });
    /* jadual: ketik lajur 25 / 50 / 100 → kira nisbah & tanda pada graf */
    const tb = ctx.txt.querySelector('.sl-table table');
    if (tb) {
      const rows = [...tb.rows];
      for (let c = 1; c < rows[0].cells.length; c++) {
        const cells = rows.map(r => r.cells[c]), N = +cells[0].textContent, F = +cells[1].textContent;
        cells.forEach(td => { td.classList.add('pb-k'); td.tabIndex = 0; td.setAttribute('role', 'button'); });
        const go = () => {
          rows.forEach(r => [...r.cells].forEach(x => x.classList.remove('pb-hl'))); cells.forEach(td => td.classList.add('pb-hl'));
          tanda = [N, F / N]; draw();
          info.innerHTML = `<span style="color:var(--am)">●</span> ${N} ${en ? 'tosses' : 'lambungan'}: ${fr(F, N)} = ${F} ÷ ${N} = <b>${dp(F / N)}</b>`;
        };
        cells.forEach(td => { td.onclick = go; td.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
      }
    }
    draw();
  };

  /* ================= 13.2/1 Ruang sampel: lambung dadu & ambil kad ================= */
  L['13.2/1'] = ctx => {
    const en = ctx.en;
    const { w, svg } = balut(ctx, '0 96 500 340', 192);
    const B = pokokParts(svg);
    const bar1 = el(`<div class="lv-bar"><span class="pb-dh" aria-hidden="true"></span><button type="button" class="lv-btn" data-d>${en ? '🎲 Throw dice' : '🎲 Lambung dadu'}</button><span class="pb-chips">${[1, 2, 3, 4, 5, 6].map(v => `<span class="pb-chip" data-v="${v}">${v}</span>`).join('')}</span></div>`);
    const bar2 = el(`<div class="lv-bar"><button type="button" class="lv-btn" data-r aria-label="${en ? 'Reset' : 'Set semula'}">↺</button><button type="button" class="lv-btn" data-c>${en ? 'Take a card from box B' : 'Ambil kad dari kotak B'}</button></div>`);
    const info = el('<p class="lv-info" aria-live="polite"></p>');
    w.appendChild(bar1); w.appendChild(bar2); w.appendChild(info);
    const dh = bar1.querySelector('.pb-dh'); dh.innerHTML = daduSvg(ctx, 1, C.mu);
    let seen = new Set(), n = 0;
    const tulis = () => {
      bar1.querySelectorAll('.pb-chip').forEach(c => c.classList.toggle('on', seen.has(+c.dataset.v)));
      const s = [...seen].sort((x, y) => x - y).join(', ');
      info.innerHTML = !n ? (en ? 'Throw the dice until every outcome has appeared.' : 'Lambung dadu sehingga semua kesudahan muncul.')
        : seen.size < 6 ? `${n} ${en ? 'throws' : 'lambungan'}: ${en ? 'outcomes so far' : 'kesudahan setakat ini'} {${s}}`
          : `${n} ${en ? 'throws' : 'lambungan'}: ${en ? 'all outcomes have appeared' : 'semua kesudahan telah muncul'} → <b><i>S</i> = {1, 2, 3, 4, 5, 6}</b>`;
    };
    bar1.querySelector('[data-d]').onclick = () => { const v = 1 + rint(6); gulung(dh, ctx, v, () => { seen.add(v); n++; tulis(); const c = bar1.querySelector(`[data-v="${v}"]`); c.classList.remove('pb-pop'); void c.offsetWidth; c.classList.add('pb-pop'); }); };
    bar2.querySelector('[data-r]').onclick = () => { seen = new Set(); n = 0; dh.innerHTML = daduSvg(ctx, 1, C.mu); serlahCabang(ctx, B, -1); tulis(); };
    const pilih = k => { serlahCabang(ctx, B, k, C.am); info.innerHTML = `${en ? 'Box A' : 'Kotak A'}: 4, ${en ? 'box B' : 'kotak B'}: ${B[k].lab} → ${en ? 'outcome' : 'kesudahan'} <b>${B[k].pair}</b>`; };
    bar2.querySelector('[data-c]').onclick = e => { e.currentTarget.disabled = true; const bt = e.currentTarget; rawakAnim(B.length, i => serlahCabang(ctx, B, i, C.mu), k => { pilih(k); bt.disabled = false; }); };
    sasaranCabang(svg, B, 136, pilih);
    tulis();
  };

  /* ================= 13.2/2 Contoh 1 & 2: bina ruang sampel nombor perdana dengan ketik ================= */
  L['13.2/2'] = ctx => {
    const en = ctx.en, PR = [41, 43, 47, 53, 59];
    const nums = Array.from({ length: 21 }, (_, i) => 40 + i);
    const hd = el(`<span style="font-weight:700">${en ? 'Example 2: tap the prime numbers from 40 to 60' : 'Contoh 2: ketik nombor perdana dari 40 hingga 60'} &nbsp;<span class="pb-s" style="color:var(--mu)"></span></span>`);
    const pra = el(`<div class="pb-wide"><div class="pb-grid" style="grid-template-columns:repeat(11,1fr);gap:3px">${nums.map(v => `<button type="button" data-v="${v}" aria-pressed="false" style="min-height:22px;font-size:.9em">${v}</button>`).join('')}</div></div>`);
    const sel = new Set(), sOut = hd.querySelector('.pb-s');
    const tulis = () => { const s = [...sel].sort((a, b) => a - b); sOut.innerHTML = `<i>S</i> = {${s.join(', ')}}`; };
    pra.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const v = +b.dataset.v; sel.has(v) ? sel.delete(v) : sel.add(v); b.classList.toggle('on', sel.has(v)); b.classList.remove('ok', 'no'); b.setAttribute('aria-pressed', sel.has(v)); tulis(); });
    const cek = () => {
      const ok = sel.size === PR.length && PR.every(v => sel.has(v));
      pra.querySelectorAll('[data-v]').forEach(b => { const v = +b.dataset.v; b.classList.remove('ok', 'no'); if (sel.has(v)) b.classList.add(PR.includes(v) ? 'ok' : 'no'); });
      return ok;
    };
    const tunjuk = () => { sel.clear(); PR.forEach(v => sel.add(v)); pra.querySelectorAll('[data-v]').forEach(b => { const on = sel.has(+b.dataset.v); b.classList.toggle('on', on); b.classList.toggle('ok', on); b.classList.remove('no'); }); tulis(); };
    cubaP(ctx, [{ l: `${en ? 'Example 1' : 'Contoh 1'}: ${nS} =`, a: 6 }, { l: `${en ? 'Example 2' : 'Contoh 2'}: ${nS} =`, a: 5 }], { at: 'fig', pra: [hd, pra], kompak: true, cek, onShow: tunjuk, onOk: () => { tunjuk(); ctx.revealAll(); } });
    tulis();
  };

  /* ================= 13.2/3 Contoh 3: gambar rajah pokok pembaris & pemadam ================= */
  L['13.2/3'] = ctx => {
    const en = ctx.en;
    const { w, svg } = balut(ctx, '20 66 470 340', 165);
    const B = pokokParts(svg);
    const WN = en ? { Rd: 'red', G: 'green', B: 'blue', P: 'purple' } : { M: 'merah', H: 'hijau', B: 'biru', U: 'ungu' };
    const bar = el(`<div class="lv-bar"><button type="button" class="lv-btn" data-c>${en ? 'Lina chooses at random' : 'Lina pilih secara rawak'}</button><span style="font-weight:700;color:var(--mu)">${en ? 'or tap a branch' : 'atau ketik satu cabang'}</span></div>`);
    const info = el('<p class="lv-info" aria-live="polite"></p>');
    w.appendChild(bar); w.appendChild(info);
    const pilih = k => { serlahCabang(ctx, B, k, C.am); info.innerHTML = `${en ? `Ruler <i>R</i> + ${WN[B[k].lab] || B[k].lab} eraser` : `Pembaris <i>R</i> + pemadam ${WN[B[k].lab] || B[k].lab}`} → <b>${B[k].pair}</b>`; };
    bar.querySelector('[data-c]').onclick = e => { const bt = e.currentTarget; bt.disabled = true; rawakAnim(B.length, i => serlahCabang(ctx, B, i, C.mu), k => { pilih(k); bt.disabled = false; }); };
    sasaranCabang(svg, B, 116, pilih);
    info.textContent = en ? 'Each branch gives one pair (one outcome).' : 'Setiap cabang memberi satu pasangan (satu kesudahan).';
    cubaP(ctx, [{ l: `${nS} =`, a: 4 }], { at: 'fig' });
  };

  /* ================= 13.2/4 Contoh 4: kad 1–8, serlah peristiwa & cabut kad ================= */
  L['13.2/4'] = ctx => {
    const en = ctx.en;
    const { w, svg } = balut(ctx, '20 150 460 160', 230);
    const cards = [...svg.querySelectorAll('rect')].map(r => ({ r, t: r.nextElementSibling, v: +r.nextElementSibling.textContent, st0: r.getAttribute('stroke') }));
    const EV = [
      { k: '(i)', f: v => v < 3, l: en ? 'A number less than 3' : 'Nombor kurang daripada 3' },
      { k: '(ii)', f: v => v > 10, l: en ? 'A number greater than 10' : 'Nombor lebih besar daripada 10' },
      { k: '(iii)', f: v => v % 4 === 0, l: en ? 'A multiple of 4' : 'Gandaan 4' }];
    const bar = el(`<div class="lv-bar">${EV.map((e, i) => `<button type="button" class="lv-btn" data-e="${i}">${e.k}</button>`).join('')}<button type="button" class="lv-btn" data-c>${en ? 'Draw a card' : 'Cabut kad'}</button></div>`);
    const info = el('<p class="lv-info" aria-live="polite"></p>');
    w.appendChild(bar); w.appendChild(info);
    const warna = (on, col) => cards.forEach((c, i) => { const y = on(i); c.r.setAttribute('stroke', y ? ctx.th(col) : c.st0); c.r.setAttribute('fill', y ? ctx.th(col) + '33' : ctx.th(SURF)); c.r.setAttribute('stroke-width', y ? 4 : 2.5); });
    bar.querySelectorAll('[data-e]').forEach(b => b.onclick = () => {
      const e = EV[+b.dataset.e], m = cards.filter(c => e.f(c.v)).map(c => c.v);
      bar.querySelectorAll('[data-e]').forEach(x => x.classList.toggle('on', x === b));
      warna(i => e.f(cards[i].v), C.am);
      info.innerHTML = `${e.k} ${e.l}: ${m.length ? `${en ? 'cards' : 'kad'} {${m.join(', ')}}` : `<b>${en ? 'no card' : 'tiada kad'}</b>`}`;
    });
    bar.querySelector('[data-c]').onclick = e => {
      const bt = e.currentTarget; bt.disabled = true; bar.querySelectorAll('[data-e]').forEach(x => x.classList.remove('on'));
      rawakAnim(cards.length, i => warna(j => j === i, C.mu), k => { warna(j => j === k, C.pk); info.innerHTML = `${en ? 'Card drawn' : 'Kad yang dicabut'}: <b>${cards[k].v}</b>`; bt.disabled = false; });
    };
    info.textContent = en ? 'Choose an event to highlight its cards.' : 'Pilih satu peristiwa untuk menyerlahkan kadnya.';
    const M = en ? 'May happen' : 'Mungkin berlaku', TM = en ? 'May not happen' : 'Tidak mungkin berlaku';
    cubaPilih(ctx, [{ l: '(i)', a: 0 }, { l: '(ii)', a: 1 }, { l: '(iii)', a: 0 }], [M, TM], { at: 'fig' });
  };

  /* ================= 13.2/5 Contoh 5: ketik kad konsonan / vokal ================= */
  L['13.2/5'] = ctx => {
    const en = ctx.en;
    const { w, svg } = balut(ctx, '35 140 430 126', 220);
    const cards = [...svg.querySelectorAll('rect')].map(r => ({ r, t: r.nextElementSibling, h: r.nextElementSibling.textContent.trim(), st0: r.getAttribute('stroke') }));
    const JAW = { a: ['B', 'K', 'T'], b: ['U', 'I'] }, COL = { a: C.tr, b: C.pk };
    const sel = { a: new Set(), b: new Set() }; let mod = 'a';
    const NM = { a: en ? '(a) Consonants' : '(a) Huruf konsonan', b: en ? '(b) Vowels' : '(b) Huruf vokal' };
    const bar = el(`<div class="lv-bar"><button type="button" class="lv-btn on" data-m="a">${NM.a}</button><button type="button" class="lv-btn" data-m="b">${NM.b}</button><button type="button" class="lv-btn" data-c>${en ? 'Draw a card' : 'Cabut kad'}</button></div>`);
    const info = el('<p class="lv-info" aria-live="polite"></p>');
    w.appendChild(bar); w.appendChild(info);
    const draw = (hi = -1) => {
      cards.forEach((c, i) => {
        const on = sel[mod].has(c.h), col = i === hi ? C.am : on ? COL[mod] : null;
        c.r.setAttribute('stroke', col ? ctx.th(col) : c.st0); c.r.setAttribute('fill', col ? ctx.th(col) + '30' : ctx.th(SURF)); c.r.setAttribute('stroke-width', col ? 4.5 : 2.5);
      });
      const s = cards.filter(c => sel[mod].has(c.h)).map(c => `<i>${c.h}</i>`).join(', ');
      info.innerHTML = `${NM[mod]} = {${s}}`;
    };
    cards.forEach(c => {
      c.r.classList.add('pb-tap'); c.t.style.pointerEvents = 'none'; c.r.setAttribute('role', 'button'); c.r.setAttribute('tabindex', '0'); c.r.setAttribute('aria-label', c.h);
      const go = () => { sel[mod].has(c.h) ? sel[mod].delete(c.h) : sel[mod].add(c.h); draw(); };
      c.r.addEventListener('click', go); c.r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    bar.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mod = b.dataset.m; bar.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    bar.querySelector('[data-c]').onclick = e => {
      const bt = e.currentTarget; bt.disabled = true;
      rawakAnim(cards.length, i => draw(i), k => { draw(k); info.innerHTML = `${en ? 'Card drawn' : 'Kad yang dicabut'}: <b><i>${cards[k].h}</i></b>`; bt.disabled = false; });
    };
    const sama = (s, a) => s.size === a.length && a.every(x => s.has(x));
    const box = cubaP(ctx, [], {
      at: 'fig', pra: el(`<span style="font-weight:700">${en ? 'Choose (a) or (b), then tap the cards.' : 'Pilih (a) atau (b), kemudian ketik kad.'}</span>`),
      cek: () => sama(sel.a, JAW.a) && sama(sel.b, JAW.b),
      onShow: () => { ['a', 'b'].forEach(k => { sel[k] = new Set(JAW[k]); }); draw(); }
    });
    box.querySelector('[data-s]').addEventListener('click', () => {
      const r = ['a', 'b'].map(k => `${k === 'a' ? '(a)' : '(b)'} ${sama(sel[k], JAW[k]) ? '✓' : '✗'}`).join(' ');
      const fb = box.querySelector('.lv-fb'); if (fb.classList.contains('no')) fb.textContent = r + ' · ' + (en ? 'Try again.' : 'Cuba lagi.');
    });
    draw();
  };

  /* ================= 13.2/6 Contoh 6: pokok balang A & B, ketik pasangan bagi X dan Y ================= */
  L['13.2/6'] = ctx => {
    const en = ctx.en;
    const { w, svg } = balut(ctx, '20 66 470 340', 192);
    const B = pokokParts(svg);
    const JAW = { X: ['(E, E)'], Y: ['(E, M)', '(E, S)'] }, COL = { X: C.pk, Y: C.gr };
    const sel = { X: new Set(), Y: new Set() }; let mod = 'X';
    const NM = { X: en ? '(i) Same letters, <i>X</i>' : '(i) Huruf sama, <i>X</i>', Y: en ? '(ii) At least one consonant, <i>Y</i>' : '(ii) Sekurang-kurangnya satu konsonan, <i>Y</i>' };
    const bar = el(`<div class="lv-bar"><button type="button" class="lv-btn on" data-m="X">${en ? 'Event' : 'Peristiwa'} <i>X</i></button><button type="button" class="lv-btn" data-m="Y">${en ? 'Event' : 'Peristiwa'} <i>Y</i></button><button type="button" class="lv-btn" data-c>${en ? 'Take cards' : 'Ambil kad'}</button></div>`);
    const info = el('<p class="lv-info" aria-live="polite"></p>');
    w.appendChild(bar); w.appendChild(info);
    const draw = () => {
      serlahCabang(ctx, B, B.map((b, k) => sel[mod].has(b.pair) ? k : -1).filter(k => k >= 0), COL[mod]);
      info.innerHTML = `${NM[mod]} = {${B.filter(b => sel[mod].has(b.pair)).map(b => b.pair).join(', ')}}`;
    };
    sasaranCabang(svg, B, 116, k => { const p = B[k].pair; sel[mod].has(p) ? sel[mod].delete(p) : sel[mod].add(p); draw(); });
    bar.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mod = b.dataset.m; bar.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    bar.querySelector('[data-c]').onclick = e => {
      const bt = e.currentTarget; bt.disabled = true;
      rawakAnim(B.length, i => serlahCabang(ctx, B, i, C.mu), k => { serlahCabang(ctx, B, k, C.am); info.innerHTML = `${en ? 'Jar A' : 'Balang A'}: <i>E</i>, ${en ? 'jar B' : 'balang B'}: <i>${B[k].lab}</i> → <b>${B[k].pair}</b>`; bt.disabled = false; });
    };
    const sama = (s, a) => s.size === a.length && a.every(x => s.has(x));
    const box = cubaP(ctx, [], {
      at: 'fig', pra: el(`<span style="font-weight:700">${en ? 'Choose <i>X</i> or <i>Y</i>, then tap the pairs.' : 'Pilih <i>X</i> atau <i>Y</i>, kemudian ketik pasangan.'}</span>`),
      cek: () => sama(sel.X, JAW.X) && sama(sel.Y, JAW.Y),
      onShow: () => { sel.X = new Set(JAW.X); sel.Y = new Set(JAW.Y); draw(); }
    });
    box.querySelector('[data-s]').addEventListener('click', () => {
      const fb = box.querySelector('.lv-fb'); if (fb.classList.contains('no')) fb.innerHTML = `<i>X</i> ${sama(sel.X, JAW.X) ? '✓' : '✗'} <i>Y</i> ${sama(sel.Y, JAW.Y) ? '✓' : '✗'} · ${en ? 'Try again.' : 'Cuba lagi.'}`;
    });
    draw();
  };

  /* ================= 13.2/7 Rumus: pilih peristiwa, lambung dadu ================= */
  L['13.2/7'] = ctx => {
    const en = ctx.en;
    const kad = [...ctx.fig.firstElementChild.children];
    const EV = [{ A: [4] }, { A: [1, 3, 5] }];
    let ev = 0, n = 0, k = 0, last = 0;
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 78" role="img" aria-label="${en ? 'Six faces of a dice' : 'Enam muka dadu'}" style="max-height:80px"></svg>${ujiBar(en, `<span class="pb-dh" aria-hidden="true"></span>`)}<p class="lv-info" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), info = w.querySelector('.lv-info'), dh = w.querySelector('.pb-dh');
    dh.innerHTML = daduSvg(ctx, 1, C.mu);
    const col = () => (ev ? C.pk : C.tr);
    const draw = () => {
      let h = '';
      for (let v = 1; v <= 6; v++) { const x = 45 + (v - 1) * 82, on = EV[ev].A.includes(v); h += dadu(x, 38, 56, v, on ? col() : C.dim, on ? col() + '30' : SURF, C.tx); if (v === last) h += `<rect x="${x - 34}" y="4" width="68" height="68" rx="14" fill="none" stroke="${C.am}" stroke-width="3" stroke-dasharray="5 4"/>`; }
      svg.innerHTML = ctx.th(h);
      const A = EV[ev].A, nm = ev ? (en ? 'an odd number' : 'nombor ganjil') : (en ? 'the number 4' : 'nombor 4');
      info.innerHTML = `${PA} = ${fr(nA, nS)} = ${frS(A.length, 6)}` + (n ? ` &nbsp;·&nbsp; ${en ? 'Got' : 'Dapat'} ${nm}: ${k}/${n} = <b>${dp(k / n)}</b>` : '');
      kad.forEach((c, i) => { c.classList.toggle('on', i === ev); c.classList.toggle('off', i !== ev); });
    };
    kad.forEach((c, i) => {
      c.classList.add('pb-card'); c.setAttribute('role', 'button'); c.tabIndex = 0; c.style.setProperty('--c', ctx.th(i ? C.pk : C.tr));
      const go = () => { ev = i; n = k = 0; last = 0; draw(); };
      c.onclick = go; c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
    });
    w.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const m = +b.dataset.k; if (!m) { n = k = 0; last = 0; dh.innerHTML = daduSvg(ctx, 1, C.mu); draw(); return; }
      for (let i = 0; i < m; i++) { last = 1 + rint(6); n++; if (EV[ev].A.includes(last)) k++; }
      if (m === 1) gulung(dh, ctx, last, draw); else { dh.innerHTML = daduSvg(ctx, last); dh.firstChild.classList.add('pb-pop'); draw(); }
    });
    draw();
  };

  /* ================= 13.2/8 Jadual dua dadu: ketik petak, lambung dua dadu ================= */
  L['13.2/8'] = ctx => {
    const en = ctx.en;
    const { w, svg } = balut(ctx, null, 125);
    /* petak badan jadual: baris r (dadu 2), lajur c (dadu 1), x = 80 + 56c, y = 60 + 56r */
    const cell = {};
    [...svg.querySelectorAll('rect')].forEach(r => { const c = (+r.getAttribute('x') - 80) / 56, rr = (+r.getAttribute('y') - 60) / 56; if (c >= 1 && rr >= 1) cell[`${rr},${c}`] = { r, t: r.nextElementSibling }; });
    const f0 = ctx.th(SURF), fHi = ctx.th(C.pk) + '55';
    let s = 7, n = 0, k = 0, last = null;
    const g = mkG(''); svg.appendChild(g);
    const bar = el(ujiBar(en, `<span class="pb-dh" aria-hidden="true"></span><span class="pb-dh2" aria-hidden="true"></span>`));
    const info = el('<p class="lv-info" aria-live="polite"></p>');
    w.appendChild(bar); w.appendChild(info);
    const d1 = bar.querySelector('.pb-dh'), d2 = bar.querySelector('.pb-dh2');
    d1.innerHTML = daduSvg(ctx, 1, C.mu); d2.innerHTML = daduSvg(ctx, 1, C.mu);
    const draw = () => {
      let m = 0;
      for (let r = 1; r <= 6; r++) for (let c = 1; c <= 6; c++) { const on = r + c === s; if (on) m++; cell[`${r},${c}`].r.setAttribute('fill', on ? fHi : f0); }
      g.innerHTML = last ? ctx.th(`<rect x="${80 + 56 * last[1] + 3}" y="${60 + 56 * last[0] + 3}" width="50" height="50" rx="6" fill="none" stroke="${C.am}" stroke-width="4"/>`) : '';
      info.innerHTML = `${en ? 'Sum' : 'Hasil tambah'} ${s}: ${m} ${en ? (m === 1 ? 'time' : 'times') : 'kali'} → ${en ? 'theory' : 'teori'} ${frS(m, 36)}` + (n ? ` &nbsp;·&nbsp; ${en ? 'experiment' : 'eksperimen'} ${k}/${n} = <b>${dp(k / n)}</b>` : '');
    };
    Object.entries(cell).forEach(([key, o]) => {
      const [r, c] = key.split(',').map(Number); o.r.classList.add('pb-tap'); o.t.style.pointerEvents = 'none';
      o.r.addEventListener('click', () => { s = r + c; n = k = 0; last = null; draw(); });
    });
    bar.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const m = +b.dataset.k; if (!m) { n = k = 0; last = null; d1.innerHTML = daduSvg(ctx, 1, C.mu); d2.innerHTML = daduSvg(ctx, 1, C.mu); draw(); return; }
      let a = 1, c = 1; for (let i = 0; i < m; i++) { a = 1 + rint(6); c = 1 + rint(6); n++; if (a + c === s) k++; }
      last = [c, a];
      if (m === 1) { gulung(d1, ctx, a, null); gulung(d2, ctx, c, draw); } else { d1.innerHTML = daduSvg(ctx, a); d2.innerHTML = daduSvg(ctx, c); draw(); }
    });
    draw();
  };

  /* ================= 13.2/9 Contoh 7 & 8: kalendar 3 minggu (ketik hari wang saku) ================= */
  L['13.2/9'] = ctx => {
    const en = ctx.en;
    cubaP(ctx, [{ l: `${en ? 'Example 7' : 'Contoh 7'}: ${PA} =`, f: '3/8', w: 4.4 }, { l: `${en ? 'Example 8' : 'Contoh 8'}: ${PA} =`, f: '2/7', w: 4.4 }], { at: 'txt', kompak: true });
    const HARI = en ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Aha'];
    const sel = new Set();
    const w = el(`<div class="lv" style="gap:3px"><span style="font-weight:700">${en ? 'Tap the days Mei Mei gets RM4 (3 weeks)' : 'Ketik hari Mei Mei dapat RM4 (3 minggu)'}: <span class="pb-s" style="color:var(--c)"></span></span><div class="pb-grid" style="grid-template-columns:repeat(7,1fr);gap:3px">${Array.from({ length: 21 }, (_, i) => `<button type="button" data-i="${i}" aria-pressed="false" aria-label="${HARI[i % 7]}, ${en ? 'week' : 'minggu'} ${Math.floor(i / 7) + 1}" style="min-height:24px;font-size:.85em">${HARI[i % 7]}</button>`).join('')}</div></div>`);
    ctx.fig.appendChild(w);
    const out = w.querySelector('.pb-s');
    const tulis = () => { out.innerHTML = `${nA} = ${sel.size}, ${nS} = 21`; };
    w.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle('on', sel.has(i)); b.setAttribute('aria-pressed', sel.has(i)); tulis(); });
    tulis();
  };

  /* ================= 13.3/1 Venn gandaan 4: serlah A / A', pilih nombor rawak ================= */
  L['13.3/1'] = ctx => {
    const en = ctx.en;
    const { w, svg } = balut(ctx, '10 40 470 375', 110);
    const V = vennParts(svg), lap = lapisPelengkap(ctx, svg, V), fe0 = V.e.getAttribute('fill');
    const bar = el(`<div class="lv-bar"><button type="button" class="lv-btn" data-m="A"><i>A</i></button><button type="button" class="lv-btn" data-m="Ac"><i>A'</i></button><button type="button" class="lv-btn" data-c>${en ? 'Choose a number at random' : 'Pilih nombor secara rawak'}</button></div>`);
    const info = el('<p class="lv-info" aria-live="polite"></p>');
    w.appendChild(bar); w.appendChild(info);
    const A = V.dots.filter(d => d.inA).map(d => d.v).sort((a, b) => a - b), Ac = V.dots.filter(d => !d.inA).map(d => d.v).sort((a, b) => a - b);
    let mod = '';
    const draw = (hi) => {
      lap.style.opacity = mod === 'Ac' ? 1 : 0; V.e.setAttribute('fill', mod === 'A' ? ctx.th(C.pk) + '55' : fe0);
      V.dots.forEach(d => warnaTitik(ctx, d, d === hi ? C.am : mod === 'A' && d.inA ? C.pk : mod === 'Ac' && !d.inA ? C.tr : C.tx));
      bar.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === mod));
      info.innerHTML = mod === 'A' ? `<i>A</i> = {${A.join(', ')}}, ${nA} = ${A.length}` : mod === 'Ac' ? `<i>A'</i> = {${Ac.join(', ')}}, ${nAc} = ${Ac.length}`
        : (en ? 'Tap <i>A</i> or <i>A\'</i> to highlight the event.' : 'Ketik <i>A</i> atau <i>A\'</i> untuk menyerlahkan peristiwa.');
    };
    bar.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mod = mod === b.dataset.m ? '' : b.dataset.m; draw(); });
    bar.querySelector('[data-c]').onclick = e => {
      const bt = e.currentTarget; bt.disabled = true;
      rawakAnim(V.dots.length, i => draw(V.dots[i]), k => { const d = V.dots[k]; draw(d); info.innerHTML = `${en ? 'Chosen' : 'Terpilih'}: <b>${d.v}</b> → ${d.inA ? (en ? 'greater than 25, in <i>A</i>' : 'lebih besar daripada 25, dalam <i>A</i>') : (en ? 'not greater than 25, in <i>A\'</i>' : 'bukan lebih besar daripada 25, dalam <i>A\'</i>')}`; bt.disabled = false; });
    };
    draw();
  };

  /* ================= 13.3/2 Rumus P(A) + P(A') = 1: bar boleh diseret, n(S) = 9 ================= */
  L['13.3/2'] = ctx => {
    const en = ctx.en, N = 9;
    const kad = [...ctx.fig.firstElementChild.children];
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 100" role="img" aria-label="${en ? 'Bar of P(A) and P(A\')' : 'Bar P(A) dan P(A\')'}" style="max-height:100px"></svg>
      <div class="lv-bar"><button type="button" class="lv-btn" data-d="-1" aria-label="${en ? 'Decrease n(A)' : 'Kurangkan n(A)'}">−</button><span style="font-weight:800">${nA} = <span class="lv-n"></span></span><button type="button" class="lv-btn" data-d="1" aria-label="${en ? 'Increase n(A)' : 'Tambah n(A)'}">+</button><span style="font-weight:700;color:var(--mu)">${nS} = 9</span></div></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), nOut = w.querySelector('.lv-n');
    let k = 3, drag = false;
    const X0 = 30, WD = 440;
    const draw = () => {
      const xa = X0 + WD * k / N;
      let h = `<rect x="${X0}" y="40" width="${WD}" height="34" rx="8" fill="${C.tr}33" stroke="${C.tr}" stroke-width="2"/>`;
      if (k) h += `<rect x="${X0}" y="40" width="${fx(WD * k / N)}" height="34" rx="8" fill="${C.pk}88" stroke="${C.pk}" stroke-width="2"/>`;
      for (let i = 1; i < N; i++) h += `<line x1="${fx(X0 + WD * i / N)}" y1="40" x2="${fx(X0 + WD * i / N)}" y2="74" stroke="${BD}" stroke-width="1.5"/>`;
      h += `<rect class="lv-drag" x="${fx(xa - 7)}" y="30" width="14" height="54" rx="5" fill="${C.am}" stroke="${C.tx}" stroke-width="2"/>`;
      h += T(k ? X0 + WD * k / N / 2 : X0 + 30, 18, `P(A) = ${k}/9`, C.pk, 16, 800, k ? 'middle' : 'start');
      h += T(k < N ? xa + (X0 + WD - xa) / 2 : X0 + WD - 30, 92, `P(A') = ${N - k}/9`, C.tr, 16, 800, k < N ? 'middle' : 'end');
      h += T(X0, 92, '0', C.mu, 13, 700, 'start') + T(X0 + WD, 18, '1', C.mu, 13, 700, 'end');
      svg.innerHTML = ctx.th(h); nOut.textContent = k;
      const cat = k === 0 ? 0 : k === N ? 2 : 1;
      kad.forEach((c, i) => { c.classList.toggle('on', i === cat); c.classList.toggle('off', i !== cat); });
    };
    kad.forEach((c, i) => { c.classList.add('pb-card'); c.style.cursor = 'default'; c.style.setProperty('--c', ctx.th([C.rd, C.am, C.gr][i])); });
    const set = e => { const q = svgPt(svg, e); k = Math.round(Math.max(0, Math.min(1, (q.x - X0) / WD)) * N); draw(); };
    svg.addEventListener('pointerdown', e => { drag = true; svg.setPointerCapture(e.pointerId); set(e); e.preventDefault(); });
    svg.addEventListener('pointermove', e => { if (drag) set(e); });
    const up = () => { drag = false; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    w.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { k = Math.max(0, Math.min(N, k + +b.dataset.d)); draw(); });
    draw();
  };

  /* ================= 13.3/3 Contoh 9: ketik unsur A' pada gambar rajah Venn ================= */
  L['13.3/3'] = ctx => {
    const en = ctx.en;
    const { w, svg } = balut(ctx, '10 40 470 375', 195);
    const V = vennParts(svg), lap = lapisPelengkap(ctx, svg, V);
    const sel = new Set();
    const info = el('<p class="lv-info" aria-live="polite"></p>');
    const bar = el(`<div class="lv-bar"><button type="button" class="lv-btn" data-c>${en ? 'Sell a bouquet at random' : 'Jual satu jambak secara rawak'}</button></div>`);
    w.appendChild(bar); w.appendChild(info);
    const draw = hi => {
      V.dots.forEach(d => warnaTitik(ctx, d, d === hi ? C.am : sel.has(d) ? C.tr : C.tx));
      info.innerHTML = `<i>A'</i> = {${[...sel].map(d => d.v).sort((a, b) => a - b).join(', ')}}`;
    };
    V.dots.forEach(d => {
      const r = document.createElementNS(NS, 'rect');
      r.setAttribute('x', d.x - 12); r.setAttribute('y', d.y - 16); r.setAttribute('width', 50); r.setAttribute('height', 32); r.setAttribute('fill', 'transparent');
      r.setAttribute('class', 'pb-tap'); r.setAttribute('role', 'button'); r.setAttribute('tabindex', '0'); r.setAttribute('aria-label', d.v);
      const go = () => { sel.has(d) ? sel.delete(d) : sel.add(d); draw(); };
      r.addEventListener('click', go); r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      svg.appendChild(r);
    });
    bar.querySelector('[data-c]').onclick = e => {
      const bt = e.currentTarget; bt.disabled = true;
      rawakAnim(V.dots.length, i => draw(V.dots[i]), k => { const d = V.dots[k]; draw(d); info.innerHTML = `${en ? 'Bouquet sold' : 'Jambak dijual'}: <b>${d.v}</b> ${en ? 'flowers' : 'kuntum'} → ${d.inA ? (en ? 'multiple of 6, in <i>A</i>' : 'gandaan 6, dalam <i>A</i>') : (en ? 'not a multiple of 6, in <i>A\'</i>' : 'bukan gandaan 6, dalam <i>A\'</i>')}`; bt.disabled = false; });
    };
    const tunjuk = () => { sel.clear(); V.dots.filter(d => !d.inA).forEach(d => sel.add(d)); lap.style.opacity = 1; draw(); };
    cubaP(ctx, [], {
      at: 'fig', pra: el(`<span style="font-weight:700">${en ? 'Tap every element of <i>A\'</i> on the Venn diagram.' : 'Ketik setiap unsur <i>A\'</i> pada gambar rajah Venn.'}</span>`),
      cek: () => { const ok = sel.size === V.dots.filter(d => !d.inA).length && [...sel].every(d => !d.inA); if (ok) lap.style.opacity = 1; return ok; },
      onShow: tunjuk
    });
    draw();
  };

  /* ================= 13.3/4 Contoh 10: grid 1–20, A gandaan 3, pilihan rawak ================= */
  L['13.3/4'] = ctx => {
    const en = ctx.en;
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 236" role="img" aria-label="${en ? 'Integers 1 to 20' : 'Integer 1 hingga 20'}"></svg>
      <div class="lv-bar"><button type="button" class="lv-btn on" data-m="A"><i>A</i></button><button type="button" class="lv-btn" data-m="Ac"><i>A'</i></button></div>
      ${ujiBar(en)}<p class="lv-info" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), info = w.querySelector('.lv-info');
    svg.style.maxHeight = 'max(140px, calc(100dvh - 520px))';
    let mod = 'A', n = 0, k = 0, last = 0;
    const draw = () => {
      let h = '';
      for (let v = 1; v <= 20; v++) {
        const c = (v - 1) % 5, r = Math.floor((v - 1) / 5), x = 30 + c * 90, y = 8 + r * 56, inA = v % 3 === 0;
        const on = mod === 'A' ? inA : !inA, col = mod === 'A' ? C.pk : C.tr;
        h += `<rect x="${x}" y="${y}" width="80" height="48" rx="9" fill="${on ? col + '33' : SURF}" stroke="${on ? col : BD}" stroke-width="${on ? 3 : 2}"/>` + T(x + 40, y + 25, v, on ? col : C.mu, 20, 800);
        if (v === last) h += `<rect x="${x - 4}" y="${y - 4}" width="88" height="56" rx="12" fill="none" stroke="${C.am}" stroke-width="3.5"/>`;
      }
      svg.innerHTML = ctx.th(h);
      w.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === mod));
      const nm = mod === 'A' ? `<i>A</i>` : `<i>A'</i>`, m = mod === 'A' ? 6 : 14;
      info.innerHTML = `${nm}: ${m} ${en ? 'numbers' : 'nombor'}` + (n ? ` &nbsp;·&nbsp; ${last} ${en ? 'chosen' : 'dipilih'}; ${nm} ${en ? 'occurred' : 'berlaku'} ${k}/${n} = <b>${dp(k / n)}</b>` : ` &nbsp;·&nbsp; ${en ? 'Choose numbers at random.' : 'Pilih nombor secara rawak.'}`);
    };
    const kira = v => (mod === 'A' ? v % 3 === 0 : v % 3 !== 0);
    w.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mod = b.dataset.m; n = k = 0; last = 0; draw(); });
    w.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const m = +b.dataset.k; if (!m) { n = k = 0; last = 0; draw(); return; }
      for (let i = 0; i < m; i++) { last = 1 + rint(20); n++; if (kira(last)) k++; }
      draw();
    });
    draw();
    cubaP(ctx, [{ l: `${PA} =`, f: '3/10', w: 4.4 }, { l: `${PAc} =`, f: '7/10', w: 4.4 }], { at: 'fig' });
  };

  /* ================= 13.3/5 Contoh 11: Venn 60–71, serlah A' & pilih rawak ================= */
  L['13.3/5'] = ctx => {
    const en = ctx.en;
    const { w, svg } = balut(ctx, '10 40 470 375', 120);
    const V = vennParts(svg), lap = lapisPelengkap(ctx, svg, V);
    const bar = el(ujiBar(en, `<button type="button" class="lv-btn" data-m><i>A'</i></button>`));
    const info = el('<p class="lv-info" aria-live="polite"></p>');
    w.appendChild(bar); w.appendChild(info);
    let on = false, n = 0, k = 0, last = null;
    const Ac = V.dots.filter(d => !d.inA);
    const draw = () => {
      lap.style.opacity = on ? 1 : 0; bar.querySelector('[data-m]').classList.toggle('on', on);
      V.dots.forEach(d => warnaTitik(ctx, d, d === last ? C.am : on && !d.inA ? C.tr : C.tx));
      info.innerHTML = (on ? `<i>A'</i> = {${Ac.map(d => d.v).sort((a, b) => a - b).join(', ')}} &nbsp;·&nbsp; ` : '')
        + (n ? `${en ? 'Chosen' : 'Terpilih'} ${last.v}; <i>A'</i> ${en ? 'occurred' : 'berlaku'} ${k}/${n} = <b>${dp(k / n)}</b>` : (en ? 'Choose an element at random.' : 'Pilih satu unsur secara rawak.'));
    };
    bar.querySelector('[data-m]').onclick = () => { on = !on; draw(); };
    bar.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const m = +b.dataset.k; if (!m) { n = k = 0; last = null; draw(); return; }
      for (let i = 0; i < m; i++) { last = V.dots[rint(V.dots.length)]; n++; if (!last.inA) k++; }
      draw();
    });
    draw();
    cubaP(ctx, [{ l: `${nAc} =`, a: 4 }, { l: `${PAc} =`, f: '1/3', w: 4.4 }], { at: 'txt' });
  };

  /* ================= 13.4/1 Contoh 12: 100 helai tudung, 20 terjual seminggu ================= */
  function gridTudung(ctx, svg, ox, oy, s, jual, warnaFn) {
    let h = '';
    for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10, col = warnaFn(i); h += `<rect x="${fx(ox + c * s)}" y="${fx(oy + r * s)}" width="${fx(s - 3)}" height="${fx(s - 3)}" rx="3" fill="${col ? col + '88' : SURF}" stroke="${col || C.dim}" stroke-width="1.5"/>`; }
    return h;
  }
  L['13.4/1'] = ctx => {
    const en = ctx.en;
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 250" role="img" aria-label="${en ? '100 tudung, 20 sold each week' : '100 helai tudung, 20 terjual setiap minggu'}"></svg>
      <div class="lv-bar"><button type="button" class="lv-btn" data-d="-1" aria-label="${en ? 'Previous week' : 'Minggu sebelum'}">−</button><span style="font-weight:800">${en ? 'Week' : 'Minggu'} <span class="lv-n"></span>/4</span><button type="button" class="lv-btn" data-d="1">${en ? '+ 1 week' : '+ 1 minggu'}</button><button type="button" class="lv-btn" data-p>▶ ${en ? 'One month' : 'Sebulan'}</button></div>
      <p class="lv-info" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), info = w.querySelector('.lv-info'), nOut = w.querySelector('.lv-n');
    svg.style.maxHeight = 'max(150px, calc(100dvh - 500px))';
    const WK = [C.tr, C.gr, C.pu, C.pk];
    let m = 0, tm = null;
    const draw = () => {
      const h = gridTudung(ctx, svg, 135, 8, 24, 0, i => (i < 20 * m ? WK[Math.floor(i / 20)] : null));
      let lg = ''; for (let j = 0; j < 4; j++) lg += `<rect x="20" y="${30 + j * 50}" width="18" height="18" rx="3" fill="${WK[j]}${j < m ? '88' : '22'}" stroke="${WK[j]}"/>` + T(44, 40 + j * 50, `${en ? 'W' : 'M'}${j + 1}: 20`, j < m ? C.tx : C.mu, 14, 700, 'start');
      svg.innerHTML = ctx.th(h + lg); nOut.textContent = m;
      info.innerHTML = `${en ? 'Sold' : 'Terjual'}: <b>${20 * m}</b> ${en ? 'out of' : 'daripada'} 100 ${en ? 'tudung' : 'helai'}` + (m === 4 ? ` (${en ? 'one month' : 'sebulan'})` : '');
    };
    w.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { clearInterval(tm); m = Math.max(0, Math.min(4, m + +b.dataset.d)); draw(); });
    w.querySelector('[data-p]').onclick = () => { clearInterval(tm); m = 0; draw(); tm = setInterval(() => { m++; draw(); if (m >= 4) clearInterval(tm); }, 600); };
    draw();
    cubaP(ctx, [{ l: `${nS} =`, a: 100 }, { l: `${nA} =`, a: 80 }], { at: 'fig' });
  };

  /* ================= 13.4/2 Contoh 12 (sambungan): (a) (b) (c) pada grid tudung ================= */
  L['13.4/2'] = ctx => {
    const en = ctx.en;
    const w = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 160" role="img" aria-label="${en ? 'Tudung in two months' : 'Tudung dalam dua bulan'}"></svg>
      <div class="lv-bar"><button type="button" class="lv-btn on" data-b="a">(a)</button><button type="button" class="lv-btn" data-b="b">(b)</button><button type="button" class="lv-btn" data-b="c">(c)</button></div>
      <p class="lv-info" aria-live="polite"></p></div>`);
    ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), info = w.querySelector('.lv-info');
    svg.style.maxHeight = 'max(110px, calc(100dvh - 560px))';
    let bh = 'a', siap = false;
    const GR = [C.tr, C.gr];
    const draw = () => {
      let h = '';
      [0, 1].forEach(b => {
        const ox = 20 + b * 250, show = bh === 'b' || b === 0;
        h += gridTudung(ctx, svg, ox, 26, 13, 0, i => {
          if (!show) return null;
          if (bh === 'c') return i >= 80 ? C.pk : null;
          if (bh === 'b') { const gi = (b * 80 + i) / 20 | 0; return i < 80 ? GR[gi % 2] : null; }
          return i < 80 ? C.am : null;
        });
        h += T(ox + 64, 12, `${en ? 'Month' : 'Bulan'} ${b + 1}`, show ? C.tx : C.dim, 14, 800);
      });
      svg.innerHTML = ctx.th(h);
      w.querySelectorAll('[data-b]').forEach(x => x.classList.toggle('on', x.dataset.b === bh));
      info.innerHTML = bh === 'a' ? `(a) ${en ? 'Sold' : 'Terjual'} 80 ${en ? 'out of' : 'daripada'} 100 → ${PA} = ${siap ? frS(80, 100) : fr(80, 100) + ' = ?'}`
        : bh === 'b' ? `(b) ${en ? 'Sold in two months' : 'Terjual dalam dua bulan'}: 160 ${en ? 'pieces' : 'helai'} = 8 × 20 → 8 × RM150 = ${siap ? '<b>RM1 200</b>' : '?'}`
          : `(c) ${en ? 'Not sold' : 'Tidak terjual'} 20 ${en ? 'out of' : 'daripada'} 100 → ${PAc} = ${siap ? frS(20, 100) : fr(20, 100) + ' = ?'}`;
    };
    w.querySelectorAll('[data-b]').forEach(x => x.onclick = () => { bh = x.dataset.b; draw(); });
    draw();
    cubaP(ctx, [{ l: `(a) ${PA} =`, f: '4/5', w: 4.2 }, { l: '(b) RM', a: 1200, w: 4.6 }, { l: `(c) ${PAc} =`, f: '1/5', w: 4.2 }], { at: ctx.txt, onOk: () => { siap = true; draw(); ctx.revealAll(); }, onShow: () => { siap = true; draw(); } });
  };
})();
