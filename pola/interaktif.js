'use strict';
/* =================== Bab 1 Pola dan Jujukan · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Isi dan ayat slaid kekal; rajah asal dikekalkan
   dan ditambah interaksi (atau diganti penjelajah yang keadaan awalnya sama dengan rajah asal).
   Warna dilukis dalam palet gelap C.* dan ditukar dengan ctx.th() untuk mod cerah / tema bab. */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, fx, T, el, svgPt, lukisAnim } = window.TMLV;
  const NS = 'http://www.w3.org/2000/svg';
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const sub = n => `T<sub>${n}</sub>`;
  const mkG = (h, cls) => { const g = document.createElementNS(NS, 'g'); if (cls) g.setAttribute('class', cls); g.innerHTML = h; return g; };
  const svgOf = ctx => ctx.fig.querySelector('svg.sl-svg');
  /* kecilkan rajah asal supaya widget di bawahnya muat (px = ruang tambahan yang diperlukan) */
  const shrink = (svg, px) => { if (svg) svg.style.maxHeight = `calc(100dvh - ${250 + px}px)`; };
  const crop = (svg, vb) => { if (svg) svg.setAttribute('viewBox', vb); };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- nilai: nombor, pecahan "a/b", tolak unikod ---------- */
  const parse = s => {
    s = String(s).trim().replace(/[−–]/g, '-').replace(/\s+/g, '');
    const m = /^([+-]?)(\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)$/.exec(s);
    if (m) { const v = +m[2].replace(',', '.') / +m[3].replace(',', '.'); return m[1] === '-' ? -v : v; }
    s = s.replace(',', '.');
    return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s) ? +s : NaN;
  };
  const sama = (v, a) => Math.abs(v - a) <= 1e-9 + 1e-6 * Math.abs(a);

  /* ---------- kotak "Cuba dulu" (versi bab ini: terima pecahan a/b, tanda −, masa hh:mm) ----------
     items: { l: label HTML, a: nombor | f: 'a/b' | t: ['10:15', ...], u: unit }
     o: { at: 'txt' | 'fig' | elemen induk, onOk, title } */
  function cubaP(ctx, items, o = {}) {
    const en = ctx.en;
    const nilai = it => it.f !== undefined ? parse(it.f) : it.a;
    const km = it => (it.t || it.f !== undefined || nilai(it) < 0) ? 'text' : 'decimal';
    const box = el(`<div class="lv lv-cuba" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${o.title || (en ? 'TRY FIRST' : 'CUBA DULU')}</b>${items.map((it, i) => `<label><span>${it.l}</span><input data-i="${i}" inputmode="${km(it)}" autocomplete="off"${it.w ? ` style="width:${it.w}em"` : ''} aria-label="${(it.l.replace(/<[^>]+>/g, '') || '?').trim()}">${it.u || ''}</label>`).join('')}<button type="button" class="lv-btn">${en ? 'Check' : 'Semak'}</button><span class="lv-fb" aria-live="polite"></span></div>`);
    if (o.at === 'fig') ctx.fig.appendChild(box);
    else if (o.at && o.at.appendChild) o.at.appendChild(box);
    else {
      const tgt = [...ctx.txt.children].find(c => /Penyelesaian|Solution/.test(c.textContent) && c.textContent.trim().length < 40);
      if (tgt) ctx.txt.insertBefore(box, tgt); else ctx.txt.appendChild(box);
    }
    const inp = [...box.querySelectorAll('input')], fb = box.querySelector('.lv-fb');
    let cubaan = 0;
    const semak = () => {
      let ok = 0;
      inp.forEach((x, i) => {
        const it = items[i]; let b;
        if (it.t) { const s = String(x.value).replace(/[^\d:.]/g, '').replace('.', ':'); b = it.t.includes(s.replace(/^0(\d:)/, '$1')); }
        else b = sama(parse(x.value), nilai(it));
        x.classList.toggle('ok', b); x.classList.toggle('no', !b); if (b) ok++;
      });
      cubaan++;
      if (ok === inp.length) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; (o.onOk || ctx.revealAll)(); }
      else {
        fb.className = 'lv-fb no'; fb.textContent = (inp.length > 1 ? `${ok}/${inp.length} ${en ? 'correct. ' : 'betul. '}` : '') + (en ? 'Try again.' : 'Cuba lagi.');
        if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => (o.onShow || ctx.revealAll)(); box.appendChild(s); }
      }
    };
    box.querySelector('button').onclick = semak;
    inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); semak(); } }));
    return box;
  }

  /* ---------- rajah jujukan (nombor + anak panah .rv) : tukar nilai tanpa merosakkan langkah ---------- */
  function seqParts(svg) {
    const tx = [...svg.querySelectorAll(':scope > text')];
    return {
      nums: tx.filter(t => +t.getAttribute('font-size') >= 26 && t.textContent.trim() !== '...'),
      dots: tx.find(t => t.textContent.trim() === '...'),
      arrows: [...svg.querySelectorAll(':scope > g.rv')]
    };
  }
  /* tulis nilai v pada elemen teks t: '' sembunyi, '?' petak kosong, 'a/b' pecahan bertindan, selain itu teks biasa */
  function putVal(ctx, t, v, fs) {
    if (!t.dataset.fs0) t.dataset.fs0 = t.getAttribute('font-size');
    if (t._ov) { t._ov.remove(); t._ov = null; }
    const f = +(fs || t.dataset.fs0); t.setAttribute('font-size', f);
    const x = +t.getAttribute('x'), y = +t.getAttribute('y'), col = t.getAttribute('fill'), cy = y - f * 0.36;
    v = v == null ? '' : String(v);
    const m = /^([+−×÷-]?)(\d+)\/(\d+)$/.exec(v);
    if (v === '?') {
      t.textContent = ''; const w = f * 1.35;
      t._ov = mkG(`<rect x="${fx(x - w / 2)}" y="${fx(cy - w / 2)}" width="${fx(w)}" height="${fx(w)}" rx="5" fill="none" stroke="${ctx.th(C.mu)}" stroke-width="2.5" stroke-dasharray="5 4"/>`);
    } else if (m) {
      t.textContent = ''; const ff = Math.round(f * (f >= 24 ? 0.68 : 0.8)), d = ff * 0.66, hw = ff * 0.42 * Math.max(m[2].length, m[3].length) + 3, sx = m[1] ? ff * 0.45 : 0;
      t._ov = mkG((m[1] ? T(x - hw - sx + 2, cy, m[1], col, ff, 700) : '') + T(x + sx / 2, cy - d, m[2], col, ff, 700) + T(x + sx / 2, cy + d, m[3], col, ff, 700)
        + `<line x1="${fx(x + sx / 2 - hw)}" y1="${fx(cy)}" x2="${fx(x + sx / 2 + hw)}" y2="${fx(cy)}" stroke="${col}" stroke-width="2"/>`);
    } else t.textContent = v;
    if (t._ov) t.parentNode.insertBefore(t._ov, t.nextSibling);
  }
  /* bar butang bahagian (a)(b)... */
  function tabBar(keys, on, label) {
    return `<div class="lv-bar" role="group" aria-label="${label}">${keys.map(k => `<button type="button" class="lv-btn${k === on ? ' on' : ''}" data-k="${k}">(${k})</button>`).join('')}</div>`;
  }

  /* ================= 1.1/1 Pembina corak petak 1, 4, 7, ... ================= */
  L['1.1/1'] = ctx => {
    const en = ctx.en, A = C.am, G = C.gr;
    const w = el(`<div class="lv"><svg class="sl-svg lv-svg" viewBox="0 150 500 290" role="img" aria-label="${en ? 'Square patterns' : 'Corak petak'}"></svg>
      <div class="lv-bar"><button type="button" class="lv-btn" data-d="-1" aria-label="${en ? 'Previous pattern' : 'Corak sebelum'}">−</button><span class="lv-n"></span><button type="button" class="lv-btn" data-d="1">${en ? '+ Next pattern' : '+ Corak seterusnya'}</button><button type="button" class="lv-btn" data-h>${en ? 'Highlight +3' : 'Sorot +3'}</button></div>
      <p class="lv-info"></p></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), info = w.querySelector('.lv-info'), nOut = w.querySelector('.lv-n'), hb = w.querySelector('[data-h]');
    let k = 3, sorot = false;
    const draw = () => {
      const js = [k - 2, k - 1, k], wid = js.map(j => 2 * j - 1);
      let s = 30, cx = [100, 250, 400];
      if (k !== 3) { const gap = 44; s = Math.min(30, (470 - 2 * gap) / wid.reduce((a, b) => a + b, 0)); let x0 = 250 - (wid.reduce((a, b) => a + b, 0) * s + 2 * gap) / 2; cx = wid.map(n => { const c = x0 + n * s / 2; x0 += n * s + gap; return c; }); }
      const by = 280 - s;
      let h = '';
      js.forEach((j, q) => {
        const n = 2 * j - 1, left = cx[q] - n * s / 2;
        const sq = (x, y, baru) => `<rect x="${fx(x)}" y="${fx(y)}" width="${fx(s)}" height="${fx(s)}" rx="4" fill="${baru ? G : A}44" stroke="${baru ? G : A}" stroke-width="3"/>`;
        for (let i = 0; i < n; i++) h += sq(left + i * s, by, sorot && j > 1 && (i === 0 || i === n - 1));
        for (let i = 1; i < j; i++) h += sq(cx[q] - s / 2, by - i * s, sorot && j > 1 && i === j - 1);
        h += T(cx[q], 324, `${en ? 'Pattern' : 'Corak'} ${j}`, C.tx, 17, 700) + T(cx[q], 354, `${3 * j - 2} ${en ? (j === 1 ? 'square' : 'squares') : 'petak'}`, A, 17, 700);
      });
      const seq = Array.from({ length: k }, (_, i) => 3 * i + 1).join(', ');
      h += `<text x="250" y="420" fill="${C.tx}" font-family="Space Grotesk, sans-serif" font-size="20" font-weight="700" text-anchor="middle">${seq}, ...   ${en ? 'add 3' : 'menambah 3'}</text>`;
      svg.innerHTML = ctx.th(h);
      nOut.textContent = `${en ? 'Pattern' : 'Corak'} ${k}`;
      info.innerHTML = sorot
        ? (en ? `Each pattern adds <b style="color:${ctx.th(G)}">3 new squares</b> to the previous pattern.` : `Setiap corak menambah <b style="color:${ctx.th(G)}">3 petak baharu</b> kepada corak sebelumnya.`)
        : (en ? 'Tap <b>+ Next pattern</b> to build the next pattern.' : 'Ketik <b>+ Corak seterusnya</b> untuk membina corak berikutnya.');
      w.querySelector('[data-d="-1"]').disabled = k <= 3; w.querySelector('[data-d="1"]').disabled = k >= 6;
      hb.classList.toggle('on', sorot);
    };
    w.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { k = Math.max(3, Math.min(6, k + +b.dataset.d)); draw(); });
    hb.onclick = () => { sorot = !sorot; draw(); };
    draw();
  };

  /* ================= 1.1/2 Contoh 1: lukis corak seterusnya (ketik titik / segi tiga) ================= */
  L['1.1/2'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    const DOT = [], TRI = [];
    [385, 403].forEach(x => [170, 152, 134, 116, 98].forEach(y => DOT.push({ x, y, on: false })));
    DOT.sort((a, b) => b.y - a.y || a.x - b.x);
    for (let i = 0; i < 6; i++) TRI.push({ x: 375 + 18 * i, on: false });
    const betulD = new Set(['385,170', '403,170', '385,152', '403,152', '385,134', '403,134', '385,116']);
    const g = mkG(''), first = svg.querySelector('g.rv'); svg.insertBefore(g, first);
    const draw = () => {
      let h = '';
      DOT.forEach((d, i) => { h += `<circle data-d="${i}" cx="${d.x}" cy="${d.y}" r="9" fill="transparent"/>` + (d.on ? `<circle cx="${d.x}" cy="${d.y}" r="6" fill="${C.pk}" pointer-events="none"/>` : `<circle cx="${d.x}" cy="${d.y}" r="5" fill="none" stroke="${C.mu}" stroke-width="1.5" stroke-dasharray="3 3" pointer-events="none"/>`); });
      TRI.forEach((t, i) => { const p = `${t.x},380 ${t.x + 16},380 ${t.x + 8},352`; h += `<rect data-t="${i}" x="${t.x - 1}" y="348" width="18" height="36" fill="transparent"/>` + (t.on ? `<polygon points="${p}" fill="${C.pk}33" stroke="${C.pk}" stroke-width="4" stroke-linejoin="round" pointer-events="none"/>` : `<polygon points="${p}" fill="none" stroke="${C.mu}" stroke-width="1.5" stroke-dasharray="3 3" pointer-events="none"/>`); });
      g.innerHTML = ctx.th(h);
    };
    g.style.cursor = 'pointer';
    g.addEventListener('click', e => { const d = e.target.closest('[data-d]'), t = e.target.closest('[data-t]'); if (d) DOT[+d.dataset.d].on ^= 1; if (t) TRI[+t.dataset.t].on ^= 1; fb.textContent = ''; draw(); });
    const box = cubaP(ctx, [], { title: en ? 'TRY FIRST: draw the next object' : 'CUBA DULU: lukis corak seterusnya' });
    box.insertBefore(el(`<span style="font-weight:600;color:var(--mu)">${en ? 'Tap the dotted spots in the diagram to draw (a) and (b).' : 'Ketik tempat bertitik pada rajah untuk melukis (a) dan (b).'}</span>`), box.querySelector('button'));
    const fb = box.querySelector('.lv-fb'), btn = box.querySelector('button');
    const clr = el(`<button type="button" class="lv-btn">${en ? 'Clear' : 'Padam'}</button>`); box.insertBefore(clr, fb);
    clr.onclick = () => { DOT.forEach(d => d.on = false); TRI.forEach(t => t.on = false); fb.textContent = ''; draw(); };
    let cubaan = 0;
    btn.onclick = () => {
      const okA = DOT.every(d => !!d.on === betulD.has(d.x + ',' + d.y)), okB = TRI.every((t, i) => !!t.on === i < 4);
      cubaan++;
      if (okA && okB) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); return; }
      fb.className = 'lv-fb no'; fb.textContent = `(a) ${okA ? '✓' : '✗'}  (b) ${okB ? '✓' : '✗'}  ${en ? 'Try again.' : 'Cuba lagi.'}`;
      if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => ctx.revealAll(); box.appendChild(s); }
    };
    draw();
  };

  /* ================= Rajah jujukan dengan butang bahagian (1.1/3, 1.1/4, 1.2/2) ================= */
  function seqTabs(ctx, parts, on, o = {}) {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    crop(svg, o.vb || '0 150 500 185');
    const P = seqParts(svg), keys = Object.keys(parts);
    const w = el(`<div class="lv">${tabBar(keys, on, en ? 'Choose a part' : 'Pilih bahagian')}<p class="lv-info" style="font-weight:600;color:var(--mu)">${o.hint || (en ? 'Tap a part to show its number pattern.' : 'Ketik bahagian untuk melihat pola nombornya.')}</p></div>`);
    ctx.fig.appendChild(w);
    const show = k => {
      const p = parts[k];
      P.nums.forEach((t, i) => putVal(ctx, t, p.nums[i] !== undefined ? p.nums[i] : '', p.fs));
      P.arrows.forEach((g, i) => { const t = g.querySelector('text'); g.style.display = i < p.nums.length - 1 ? '' : 'none'; if (t) putVal(ctx, t, Array.isArray(p.op) ? p.op[i] : p.op); });
      w.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === k));
    };
    w.querySelectorAll('[data-k]').forEach(b => b.onclick = () => show(b.dataset.k));
    show(on);
    lukisAnim(ctx);
  }
  L['1.1/3'] = ctx => {
    seqTabs(ctx, { a: { nums: ['−12', '−5', '2', '9'], op: '+7' }, b: { nums: ['20', '11', '2', '−7'], op: '−9' }, c: { nums: ['3', '12', '48', '192'], op: '×4' } }, 'a');
    cubaP(ctx, [{ l: '(a) +', a: 7 }, { l: '(b) −', a: 9 }, { l: '(c) ×', a: 4 }], { at: 'fig' });
  };
  L['1.1/4'] = ctx => {
    seqTabs(ctx, { d: { nums: ['128', '32', '8', '2'], op: '÷4' }, e: { nums: ['1', '4/3', '5/3', '2'], op: '+1/3' }, f: { nums: ['−1.5', '−1.9', '−2.3', '−2.7'], op: '−0.4' } }, 'd');
    cubaP(ctx, [{ l: '(d) ÷', a: 4 }, { l: '(e) +', f: '1/3' }, { l: '(f) −', a: 0.4 }], { at: 'fig' });
  };

  /* ================= 1.1/5 Contoh 3: isih nombor ganjil / genap ================= */
  L['1.1/5'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    crop(svg, '0 95 500 330');
    const N = Array.from({ length: 13 }, (_, i) => ({ v: 3 + 5 * i, x: 40 + 70 * (i % 7), y: i < 7 ? 133 : 253, s: 0 }));
    const g = mkG(''); svg.insertBefore(g, svg.querySelector('g.rv')); g.style.cursor = 'pointer';
    const KOL = [null, C.pa, C.pu];
    const draw = () => { g.innerHTML = ctx.th(N.map((n, i) => `<circle data-i="${i}" cx="${n.x}" cy="${n.y}" r="30" fill="${n.s ? KOL[n.s] + '33' : 'transparent'}" stroke="${n.s ? KOL[n.s] : C.dim}" stroke-width="${n.s ? 3 : 1.5}" ${n.s ? '' : 'stroke-dasharray="4 4"'}/>`).join('')); };
    const w = el(`<div class="lv"><div class="lv-bar"><span style="font-weight:700;color:var(--mu)">${en ? 'Tap a number:' : 'Ketik nombor:'}</span><span style="font-weight:800;color:${ctx.th(C.pa)}">${en ? '1× odd' : '1× ganjil'}</span><span style="font-weight:800;color:${ctx.th(C.pu)}">${en ? '2× even' : '2× genap'}</span><button type="button" class="lv-btn" data-k>${en ? 'Check' : 'Semak'}</button><button type="button" class="lv-btn" data-c>${en ? 'Clear' : 'Padam'}</button><span class="lv-fb" aria-live="polite"></span></div></div>`);
    ctx.fig.appendChild(w); shrink(svg, 150);
    const fb = w.querySelector('.lv-fb');
    svg.addEventListener('click', e => {
      const p = svgPt(svg, e); let best = -1, bd = 1e9;
      N.forEach((n, i) => { const d = Math.hypot(n.x - p.x, n.y - p.y); if (d < bd) { bd = d; best = i; } });
      if (best < 0 || bd > 34) return; N[best].s = (N[best].s + 1) % 3; fb.textContent = ''; draw();
    });
    w.querySelector('[data-c]').onclick = () => { N.forEach(n => n.s = 0); fb.textContent = ''; draw(); };
    w.querySelector('[data-k]').onclick = () => {
      const ok = N.filter(n => n.s === (n.v % 2 ? 1 : 2)).length;
      fb.className = 'lv-fb ' + (ok === 13 ? 'ok' : 'no'); fb.textContent = ok === 13 ? (en ? '13/13 Excellent! 🎉' : '13/13 Hebat! 🎉') : `${ok}/13`;
    };
    draw();
    cubaP(ctx, [{ l: en ? '(i) odd: +' : '(i) ganjil: +', a: 10 }, { l: en ? '(ii) even: +' : '(ii) genap: +', a: 10 }], { at: 'fig' });
  };

  /* ================= Segi Tiga Pascal ================= */
  const pas = n => { const r = [[1]]; for (let i = 1; i < n; i++) { const p = r[i - 1]; r.push(Array.from({ length: i + 1 }, (_, j) => j === 0 || j === i ? 1 : p[j - 1] + p[j])); } return r; };
  const ordinal = (r, en) => en ? ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'][r] : ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima', 'keenam', 'ketujuh'][r];

  /* 1.1/6 Penjelajah: ketik nombor untuk lihat dua nombor di atasnya */
  L['1.1/6'] = ctx => {
    const en = ctx.en;
    const w = el(`<div class="lv"><svg class="sl-svg lv-svg" viewBox="0 20 500 420" role="img" aria-label="${en ? 'Pascal\'s Triangle' : 'Segi Tiga Pascal'}"></svg>
      <div class="lv-bar"><button type="button" class="lv-btn" data-d="-1">${en ? '− Row' : '− Baris'}</button><span class="lv-n"></span><button type="button" class="lv-btn" data-d="1">${en ? '+ Row' : '+ Baris'}</button></div>
      <p class="lv-info"></p></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), info = w.querySelector('.lv-info'), nOut = w.querySelector('.lv-n');
    let R = 5, sel = null;
    const geo = () => R === 5 ? { top: 70, dy: 64, dx: 64 } : { top: 30, dy: 60, dx: 66 };
    const pos = (r, j) => { const G = geo(); return [250 + (j - r / 2) * G.dx, G.top + r * G.dy]; };
    const draw = () => {
      const V = pas(R); let h = '';
      const par = sel && sel[1] > 0 && sel[1] < sel[0] ? [[sel[0] - 1, sel[1] - 1], [sel[0] - 1, sel[1]]] : [];
      par.forEach(([r, j]) => { const a = pos(r, j), b = pos(sel[0], sel[1]); h += `<line x1="${fx(a[0])}" y1="${a[1] + 40}" x2="${fx(b[0])}" y2="${b[1]}" stroke="${C.pk}" stroke-width="3"/>`; });
      V.forEach((row, r) => row.forEach((v, j) => {
        const [x, y] = pos(r, j), isS = sel && sel[0] === r && sel[1] === j, isP = par.some(p => p[0] === r && p[1] === j), c = isS ? C.am : isP ? C.pk : C.tr;
        h += `<g data-r="${r}" data-j="${j}" style="cursor:pointer"><rect x="${fx(x - 26)}" y="${y}" width="52" height="40" rx="8" fill="${c}33" stroke="${c}" stroke-width="${isS || isP ? 3 : 2}"/><text x="${fx(x)}" y="${y + 27}" fill="${C.tx}" font-family="Space Grotesk, sans-serif" font-size="19" font-weight="700" text-anchor="middle">${v}</text></g>`;
      }));
      svg.innerHTML = ctx.th(h);
      nOut.textContent = `${R} ${en ? 'rows' : 'baris'}`;
      w.querySelector('[data-d="-1"]').disabled = R <= 5; w.querySelector('[data-d="1"]').disabled = R >= 7;
      if (!sel) info.innerHTML = en ? 'Tap any number in the triangle.' : 'Ketik mana-mana nombor dalam segi tiga.';
      else if (!par.length) info.innerHTML = en ? `Every row starts and ends with <b>1</b>.` : `Setiap baris bermula dan diakhiri dengan <b>1</b>.`;
      else { const a = V[par[0][0]][par[0][1]], b = V[par[1][0]][par[1][1]]; info.innerHTML = en ? `Row ${ordinal(sel[0], true)}: <b>${a} + ${b} = ${a + b}</b> (two numbers in the previous row)` : `Baris ${ordinal(sel[0], false)}: <b>${a} + ${b} = ${a + b}</b> (dua nombor pada baris sebelumnya)`; }
    };
    svg.addEventListener('click', e => { const g = e.target.closest('[data-r]'); if (!g) return; sel = [+g.dataset.r, +g.dataset.j]; draw(); });
    w.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { R = Math.max(5, Math.min(7, R + +b.dataset.d)); if (sel && sel[0] >= R) sel = null; draw(); });
    draw();
  };

  /* 1.1/7 Contoh 4: ketik petak kosong untuk mengisi (jumlah dua nombor di atas) + Cuba dulu */
  L['1.1/7'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    const V = pas(7), pos = (r, j) => [250 + (j - r / 2) * 66, 30 + r * 60];
    const fill = {};
    const g = mkG(''); svg.insertBefore(g, svg.querySelector('g.rv')); g.style.cursor = 'pointer';
    let flash = null;
    const draw = () => {
      let h = '';
      if (flash) flash.forEach(([r, j]) => { const [x, y] = pos(r, j); h += `<rect x="${fx(x - 29)}" y="${y - 3}" width="58" height="46" rx="10" fill="none" stroke="${C.pk}" stroke-width="3.5"/>`; });
      for (let r = 4; r < 7; r++) for (let j = 0; j <= r; j++) {
        const [x, y] = pos(r, j), f = fill[r + ',' + j];
        h += `<g data-r="${r}" data-j="${j}"><rect x="${fx(x - 26)}" y="${y}" width="52" height="40" rx="8" fill="${f ? C.pk + '33' : 'transparent'}" stroke="${f ? C.pk : C.mu}" stroke-width="2" ${f ? '' : 'stroke-dasharray="5 4"'}/>${f ? `<text x="${fx(x)}" y="${y + 27}" fill="${C.tx}" font-family="Space Grotesk, sans-serif" font-size="19" font-weight="700" text-anchor="middle">${V[r][j]}</text>` : ''}</g>`;
      }
      g.innerHTML = ctx.th(h);
    };
    const w = el(`<div class="lv"><div class="lv-bar"><span class="lv-info" style="font-weight:600;color:var(--mu)">${en ? 'Tap an empty box to fill it.' : 'Ketik petak kosong untuk mengisinya.'}</span><button type="button" class="lv-btn" data-c>${en ? 'Clear' : 'Padam'}</button></div><p class="lv-info" data-out aria-live="polite">&nbsp;</p></div>`);
    ctx.fig.appendChild(w); shrink(svg, 95);
    const out = w.querySelector('[data-out]');
    g.addEventListener('click', e => {
      const c = e.target.closest('[data-r]'); if (!c) return; const r = +c.dataset.r, j = +c.dataset.j;
      if (j === 0 || j === r) { fill[r + ',' + j] = 1; flash = null; out.innerHTML = en ? 'Every row starts and ends with <b>1</b>.' : 'Setiap baris bermula dan diakhiri dengan <b>1</b>.'; draw(); return; }
      const kenal = (rr, jj) => rr < 4 || fill[rr + ',' + jj];
      if (!kenal(r - 1, j - 1) || !kenal(r - 1, j)) { out.innerHTML = en ? 'Fill the two numbers above it first.' : 'Isi dua nombor di atasnya dahulu.'; return; }
      fill[r + ',' + j] = 1; flash = [[r - 1, j - 1], [r - 1, j]];
      out.innerHTML = `<b>${V[r - 1][j - 1]} + ${V[r - 1][j]} = ${V[r][j]}</b>`; draw();
      clearTimeout(g._t); g._t = setTimeout(() => { flash = null; draw(); }, 1200);
    });
    w.querySelector('[data-c]').onclick = () => { Object.keys(fill).forEach(k => delete fill[k]); flash = null; out.innerHTML = '&nbsp;'; draw(); };
    draw();
    cubaP(ctx, [{ l: en ? 'Fifth row: 1, 4,' : 'Baris kelima: 1, 4,', a: 6 }, { l: en ? 'Sixth row: 1, 5,' : 'Baris keenam: 1, 5,', a: 10 }, { l: en ? 'Seventh row: 1, 6, 15,' : 'Baris ketujuh: 1, 6, 15,', a: 20 }]);
  };

  /* ================= 1.1/8 Nombor Fibonacci: penjana sebutan ================= */
  L['1.1/8'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    crop(svg, '0 118 500 172');
    const w = el(`<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn" data-n>${en ? '+ Next term' : '+ Sebutan seterusnya'}</button><button type="button" class="lv-btn" data-r>↺</button></div>
      <p class="lv-info" data-s style="font-family:var(--head);font-size:1.15em;letter-spacing:.02em"></p><p class="lv-info" data-out></p></div>`);
    ctx.fig.appendChild(w);
    const sEl = w.querySelector('[data-s]'), out = w.querySelector('[data-out]'), nb = w.querySelector('[data-n]');
    let F = [0, 1, 1, 2, 3, 5, 8];
    const draw = (baru) => {
      sEl.innerHTML = F.map((v, i) => i === F.length - 1 && baru ? `<b style="color:${ctx.th(C.gr)}">${v}</b>` : i >= F.length - 3 && baru ? `<b style="color:${ctx.th(C.am)}">${v}</b>` : v).join(', ') + ', ...';
      const n = F.length; out.innerHTML = baru ? `<b style="color:${ctx.th(C.am)}">${F[n - 3]} + ${F[n - 2]}</b> = <b style="color:${ctx.th(C.gr)}">${F[n - 1]}</b>` : (en ? 'Add the previous two terms to get the next term.' : 'Tambah dua sebutan sebelumnya untuk mendapat sebutan seterusnya.');
      nb.disabled = F.length >= 14;
    };
    nb.onclick = () => { const n = F.length; F.push(F[n - 1] + F[n - 2]); draw(true); };
    w.querySelector('[data-r]').onclick = () => { F = [0, 1, 1, 2, 3, 5, 8]; draw(false); };
    draw(false);
    lukisAnim(ctx);
  };

  /* ================= 1.1/9 Contoh 5 ================= */
  L['1.1/9'] = ctx => {
    const svg = svgOf(ctx); if (!svg) return;
    crop(svg, '0 150 500 185');
    lukisAnim(ctx);
    cubaP(ctx, [{ l: '(a) 0, 1, 1,', a: 2 }, { l: ',', a: 3 }, { l: ',', a: 5 }, { l: ', 8, 13,', a: 21 }, { l: '(b) 2, 5,', a: 7 }, { l: ',', a: 12 }], { at: 'fig' });
  };

  /* ================= 1.2/1 Nombor segi tiga: bina corak titik ================= */
  L['1.2/1'] = ctx => {
    const en = ctx.en;
    const w = el(`<div class="lv"><svg class="sl-svg lv-svg" viewBox="0 105 500 300" role="img" aria-label="${en ? 'Triangular numbers' : 'Nombor segi tiga'}"></svg>
      <div class="lv-bar"><button type="button" class="lv-btn" data-d="-1" aria-label="${en ? 'Remove a pattern' : 'Buang corak'}">−</button><button type="button" class="lv-btn" data-d="1">${en ? '+ Next pattern' : '+ Corak seterusnya'}</button><button type="button" class="lv-btn" data-p>${en ? '▶ Build' : '▶ Bina'}</button></div>
      <p class="lv-info"></p></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), info = w.querySelector('.lv-info');
    let m = 4, shown = 99, sel = -1, timer = null;
    const tri = k => k * (k + 1) / 2;
    const draw = () => {
      const cx = m === 4 ? [75, 190, 305, 420] : [50, 150, 250, 350, 450];
      let h = '', cnt = 0;
      for (let q = 0; q < m; q++) {
        const k = q + 1;
        for (let r = 0; r < k; r++) for (let j = 0; j <= r; j++) {
          cnt++; if (cnt > shown) continue;
          const d = m === 4 ? 22 : 18, y = 208 - (k - 1 - r) * d, x = cx[q] + (j - r / 2) * d, baru = sel === q && r === k - 1;
          h += `<circle cx="${fx(x)}" cy="${y}" r="7" fill="${baru ? C.am : C.gr}"/>`;
        }
        h += `<g data-q="${q}" style="cursor:pointer"><rect x="${cx[q] - 50}" y="110" width="100" height="205" fill="transparent"/>${T(cx[q], 292, tri(k), sel === q ? C.am : C.tx, 22, 700)}</g>`;
      }
      h += `<text x="250" y="380" fill="${C.am}" font-family="Inter, sans-serif" font-size="18" font-weight="700" text-anchor="middle">${en ? 'Triangular numbers' : 'Nombor segi tiga'}: ${Array.from({ length: m }, (_, i) => tri(i + 1)).join(', ')}, ...</text>`;
      svg.innerHTML = ctx.th(h);
      info.innerHTML = sel < 0 ? (en ? 'Tap a pattern to see its new row of dots.' : 'Ketik satu corak untuk melihat baris titik baharunya.')
        : (en ? `Pattern ${sel + 1}: <b>${tri(sel + 1)} dots</b>${sel ? ` = ${tri(sel)} + <span style="color:${ctx.th(C.am)}">${sel + 1}</span>` : ''}` : `Corak ${sel + 1}: <b>${tri(sel + 1)} titik</b>${sel ? ` = ${tri(sel)} + <span style="color:${ctx.th(C.am)}">${sel + 1}</span>` : ''}`);
      w.querySelector('[data-d="-1"]').disabled = m <= 4; w.querySelector('[data-d="1"]').disabled = m >= 5;
    };
    svg.addEventListener('click', e => { const g = e.target.closest('[data-q]'); if (!g) return; sel = +g.dataset.q; draw(); });
    w.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { clearInterval(timer); shown = 99; m = Math.max(4, Math.min(5, m + +b.dataset.d)); if (sel >= m) sel = -1; draw(); });
    w.querySelector('[data-p]').onclick = () => { clearInterval(timer); shown = 0; draw(); const tot = tri(1) + tri(2) + tri(3) + tri(4) + (m > 4 ? tri(5) : 0); timer = setInterval(() => { shown++; draw(); if (shown >= tot) { clearInterval(timer); shown = 99; } }, 110); };
    draw();
  };

  /* ================= 1.2/2 Contoh 6: jujukan atau bukan ================= */
  L['1.2/2'] = ctx => {
    const en = ctx.en;
    seqTabs(ctx, { a: { nums: ['−9', '−4', '1', '6', '11'], op: '+5' }, b: { nums: ['3', '4', '−6', '9', '−13'], op: ['+1', '−10', '+15', '−22'] } }, 'b');
    const jaw = { a: 'j', b: 'x' }, lbl = v => v === 'j' ? (en ? 'Sequence' : 'Jujukan') : v === 'x' ? (en ? 'Not a sequence' : 'Bukan jujukan') : '?';
    const box = cubaP(ctx, []);
    const fb = box.querySelector('.lv-fb'), btn = box.querySelector('button');
    const chips = ['a', 'b'].map(k => { const c = el(`<button type="button" class="lv-chip" data-k="${k}" data-v="" style="min-width:8.5em">(${k}) ?</button>`); box.insertBefore(c, btn); return c; });
    chips.forEach(c => c.onclick = () => { const v = c.dataset.v === '' ? 'j' : c.dataset.v === 'j' ? 'x' : ''; c.dataset.v = v; c.className = 'lv-chip'; c.textContent = `(${c.dataset.k}) ${lbl(v)}`; fb.textContent = ''; });
    let cubaan = 0;
    btn.onclick = () => {
      let ok = 0; chips.forEach(c => { const b = c.dataset.v === jaw[c.dataset.k]; c.classList.toggle('ok', b); c.classList.toggle('no', !b); if (b) ok++; });
      cubaan++;
      if (ok === 2) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); return; }
      fb.className = 'lv-fb no'; fb.textContent = `${ok}/2 ${en ? 'correct. Try again.' : 'betul. Cuba lagi.'}`;
      if (cubaan >= 2 && !box.querySelector('.lv-show')) { const s = el(`<button type="button" class="lv-btn lv-show">${en ? 'Show solution' : 'Tunjuk jalan kerja'}</button>`); s.onclick = () => ctx.revealAll(); box.appendChild(s); }
    };
  };

  /* ================= Lengkapkan jujukan: bahagian + Cuba dulu ikut bahagian (1.2/3, 1.2/4) ================= */
  function lengkap(ctx, parts, on, o = {}) {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    crop(svg, '0 150 500 185');
    const P = seqParts(svg), keys = Object.keys(parts), solved = {};
    const w = el(`<div class="lv">${tabBar(keys, on, en ? 'Choose a part' : 'Pilih bahagian')}<div data-c></div></div>`);
    ctx.fig.appendChild(w); shrink(svg, o.px || 150);
    const holder = w.querySelector('[data-c]');
    const tabs = [...w.querySelectorAll('[data-k]')];
    /* langkah jawapan dalam teks (b.rv) bagi bahagian k sudah didedah? */
    const rvTeks = k => { const li = [...ctx.txt.querySelectorAll('li')].find(x => x.textContent.trim().startsWith(`(${k})`)); const r = li && li.querySelector('.rv'); return !!(r && !r.classList.contains('hid')); };
    let cur = on;
    const show = k => {
      cur = k; const p = parts[k], full = p.full || solved[k] || rvTeks(k);
      P.nums.forEach((t, i) => putVal(ctx, t, i < p.nums.length ? (!full && p.blank.includes(i) ? '?' : p.nums[i]) : '', p.fs));
      if (P.dots) P.dots.textContent = '';
      P.arrows.forEach((g, i) => { const t = g.querySelector('text'); g.style.display = i < p.nums.length - 1 ? '' : 'none'; if (t) putVal(ctx, t, p.op); });
      tabs.forEach(b => { b.classList.toggle('on', b.dataset.k === k); b.textContent = `(${b.dataset.k})${solved[b.dataset.k] ? ' ✓' : ''}`; });
      holder.innerHTML = '';
      const items = p.blank.map((bi, n) => {
        const prev = n === 0 ? -1 : p.blank[n - 1], given = p.nums.slice(prev + 1, bi).map(v => /\//.test(v) ? v.replace(/^([+−-]?)(\d+)\/(\d+)$/, (_, s, a, b) => s + fr(a, b)) : v);
        const l = (n === 0 ? `(${k})` : ',') + given.map(v => ` ${v},`).join('') + (n === 0 && !given.length ? '&nbsp;' : '');
        const w = p.nums[bi].length > 5 ? 5.8 : 0;
        return /\//.test(p.nums[bi]) ? { l, w, f: p.nums[bi].replace('−', '-') } : { l, w, a: parse(p.nums[bi]) };
      });
      const box = cubaP(ctx, items, { at: holder, onOk: () => { solved[k] = true; show(k); const f = holder.querySelector('.lv-fb'); if (f) { f.className = 'lv-fb ok'; f.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; } if (keys.every(x => solved[x])) ctx.revealAll(); } });
      if (solved[k]) box.querySelectorAll('input').forEach((x, i) => { x.value = p.nums[p.blank[i]]; x.classList.add('ok'); });
    };
    tabs.forEach(b => b.onclick = () => show(b.dataset.k));
    /* bila guru dedah langkah, kemas kini rajah bahagian semasa */
    const ob = new MutationObserver(() => { const p = parts[cur]; if (!p.full && !solved[cur] && rvTeks(cur)) show(cur); });
    ctx.txt.querySelectorAll('.rv').forEach(r => ob.observe(r, { attributes: true, attributeFilter: ['class'] }));
    show(on);
    lukisAnim(ctx);
  }
  L['1.2/3'] = ctx => lengkap(ctx, {
    a: { nums: ['5', '12', '19', '26', '33', '40'], blank: [2, 4, 5], op: '+7', full: true },
    b: { nums: ['95', '85', '75', '65', '55', '45'], blank: [1, 4, 5], op: '−10' },
    c: { nums: ['1', '0.2', '0.04', '0.008', '0.0016', '0.00032'], blank: [0, 2, 5], op: '×0.2', fs: 17 },
    d: { nums: ['−1/4', '0', '1/4', '2/4', '3/4'], blank: [0, 1, 4], op: '+1/4' }
  }, 'a');
  L['1.2/4'] = ctx => lengkap(ctx, {
    a: { nums: ['80', '74', '68', '62', '56', '50'], blank: [1, 2, 3, 4, 5], op: '−6' },
    b: { nums: ['6', '12', '24', '48', '96', '192'], blank: [1, 2, 3, 4, 5], op: '×2' },
    c: { nums: ['15.4', '8.4', '1.4', '−5.6', '−12.6', '−19.6'], blank: [1, 2, 3, 4, 5], op: '−7', fs: 21 },
    d: { nums: ['512', '128', '32', '8', '2', '0.5'], blank: [1, 2, 3, 4, 5], op: '÷4', full: true }
  }, 'd', { px: 190 });

  /* ================= 1.3/1 Contoh 9: 3 + 7n dengan gelangsar n ================= */
  L['1.3/1'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    crop(svg, '0 30 500 360');
    const hl = mkG(''); svg.insertBefore(hl, svg.querySelector('g.rv'));
    const w = el(`<div class="lv"><div class="lv-bar"><label><i>n</i> <input type="range" min="0" max="9" value="0"></label><span class="lv-n">0</span></div><p class="lv-info"></p></div>`);
    ctx.fig.appendChild(w); shrink(svg, 200);
    const rg = w.querySelector('input'), nOut = w.querySelector('.lv-n'), info = w.querySelector('.lv-info');
    const draw = () => {
      const n = +rg.value, v = 3 + 7 * n; nOut.textContent = n;
      const line = svg.querySelector(`g.rv[data-o="${n + 2}"]`);
      hl.innerHTML = n <= 4 && line && !line.classList.contains('hid') ? ctx.th(`<rect x="120" y="${110 + 38 * n - 24}" width="260" height="34" rx="9" fill="${C.am}22" stroke="${C.am}" stroke-width="2"/>`) : '';
      info.innerHTML = `<i>n</i> = ${n}: &nbsp;3 + 7(${n}) = <b>${v}</b> &nbsp;→&nbsp; ${Array.from({ length: Math.max(5, n + 1) }, (_, i) => i === n ? `<b>${3 + 7 * i}</b>` : 3 + 7 * i).join(', ')}, ...`;
    };
    rg.oninput = draw; draw();
    const ob = new MutationObserver(draw); svg.querySelectorAll('g.rv').forEach(g => ob.observe(g, { attributes: true, attributeFilter: ['class'] }));
    cubaP(ctx, [{ l: en ? '(i) Pattern: +' : '(i) Pola: +', a: 7 }, { l: en ? '(iii) Expression:' : '(iii) Ungkapan:', a: 3 }, { l: '+', a: 7, u: '<i>n</i>' }], { at: 'fig' });
  };

  /* ================= 1.3/2 Sebutan Tn: ketik sebutan ================= */
  L['1.3/2'] = ctx => {
    const en = ctx.en;
    const w = el(`<div class="lv"><svg class="sl-svg lv-svg" viewBox="0 115 500 255" role="img" aria-label="${en ? 'Terms of a sequence' : 'Sebutan jujukan'}"></svg>
      <div class="lv-bar"><button type="button" class="lv-btn" data-d="-1" aria-label="${en ? 'Remove a term' : 'Buang sebutan'}">−</button><button type="button" class="lv-btn" data-d="1">${en ? '+ Term' : '+ Sebutan'}</button></div><p class="lv-info"></p></div>`);
    ctx.fig.innerHTML = ''; ctx.fig.appendChild(w);
    const svg = w.querySelector('svg'), info = w.querySelector('.lv-info');
    let m = 4, sel = -1;
    const draw = () => {
      const dx = 330 / (m - 1); let h = '';
      for (let i = 0; i < m; i++) {
        const x = 80 + dx * i, s = sel === i;
        h += `<g data-i="${i}" style="cursor:pointer">${s ? `<rect x="${fx(x - dx / 2 + 6)}" y="140" width="${fx(dx - 12)}" height="118" rx="14" fill="${C.am}1F" stroke="${C.am}" stroke-width="2.5"/>` : `<rect x="${fx(x - dx / 2 + 6)}" y="140" width="${fx(dx - 12)}" height="118" fill="transparent"/>`}`
          + `<text x="${fx(x)}" y="180" fill="${s ? C.am : C.tx}" font-family="Space Grotesk, sans-serif" font-size="30" font-weight="700" text-anchor="middle">${5 * (i + 1)}</text>`
          + `<text x="${fx(x)}" y="240" fill="${C.am}" font-family="Space Grotesk, sans-serif" font-size="24" font-weight="700" text-anchor="middle">T<tspan font-size="14" dy="6">${i + 1}</tspan></text></g>`;
      }
      h += `<text x="250" y="340" fill="${C.gr}" font-family="Inter, sans-serif" font-size="24" font-weight="700" text-anchor="middle">${en ? 'Tₙ = nth term' : 'Tₙ = sebutan ke-n'}</text>`;
      svg.innerHTML = ctx.th(h);
      info.innerHTML = sel < 0 ? (en ? 'Tap a term.' : 'Ketik satu sebutan.')
        : (en ? `${sub(sel + 1)} = ${5 * (sel + 1)}: position <i>n</i> = <b>${sel + 1}</b>, term = <b>${5 * (sel + 1)}</b>` : `${sub(sel + 1)} = ${5 * (sel + 1)}: kedudukan <i>n</i> = <b>${sel + 1}</b>, sebutan = <b>${5 * (sel + 1)}</b>`);
      w.querySelector('[data-d="-1"]').disabled = m <= 4; w.querySelector('[data-d="1"]').disabled = m >= 6;
    };
    svg.addEventListener('click', e => { const g = e.target.closest('[data-i]'); if (!g) return; sel = +g.dataset.i; draw(); });
    w.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { m = Math.max(4, Math.min(6, m + +b.dataset.d)); if (sel >= m) sel = -1; draw(); });
    draw();
  };

  /* ================= 1.3/3, 1.3/4: label T1..Tn boleh ditogol ================= */
  function labelT(ctx) {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return null;
    crop(svg, '0 130 500 205');
    const P = seqParts(svg), g = mkG(''); svg.appendChild(g);
    const w = el(`<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn">${en ? `Show ${sub(1)}, ${sub(2)}, ${sub(3)}, ...` : `Tunjuk ${sub(1)}, ${sub(2)}, ${sub(3)}, ...`}</button></div></div>`);
    ctx.fig.appendChild(w);
    const b = w.querySelector('button'); let on = false;
    b.onclick = () => {
      on = !on; b.classList.toggle('on', on);
      g.innerHTML = on ? ctx.th(P.nums.map((t, i) => `<text x="${t.getAttribute('x')}" y="196" fill="${C.am}" font-family="Space Grotesk, sans-serif" font-size="18" font-weight="700" text-anchor="middle">T<tspan font-size="11" dy="4">${i + 1}</tspan></text>`).join('')) : '';
    };
    lukisAnim(ctx);
    return w;
  }
  L['1.3/3'] = ctx => { labelT(ctx); cubaP(ctx, [{ l: ctx.en ? 'Pattern: +' : 'Pola: +', a: 6 }, { l: sub(5) + ' =', a: 27 }]); };
  L['1.3/4'] = ctx => { labelT(ctx); cubaP(ctx, [{ l: ctx.en ? 'Pattern: −' : 'Pola: −', a: 6 }, { l: ctx.en ? '36 is term number' : '36 ialah sebutan ke-', a: 7 }]); };

  /* ================= 1.3/5 Contoh 12: jam dan garis masa (+8 jam) ================= */
  L['1.3/5'] = ctx => {
    const en = ctx.en, svg = svgOf(ctx); if (!svg) return;
    crop(svg, '0 128 500 140');
    const ring = mkG(''); svg.insertBefore(ring, svg.firstChild);
    const TT = [6 * 60 + 15, 14 * 60 + 15, 22 * 60 + 15], X = [90, 250, 410];
    const masa = t => { const h = Math.floor(t / 60) % 24, m = t % 60, h12 = h % 12 || 12; return `${h12}:${String(m).padStart(2, '0')} ${en ? (h < 12 ? 'a.m.' : 'p.m.') : (h < 12 ? 'pagi' : h < 19 ? 'petang' : 'malam')}`; };
    const w = el(`<div class="lv" style="flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px 18px">
      <svg viewBox="0 0 160 160" style="width:clamp(96px,17vh,150px);height:auto;flex:none" role="img" aria-label="${en ? 'Clock' : 'Jam'}"></svg>
      <div style="display:flex;flex-direction:column;gap:8px;align-items:center;min-width:0"><p class="lv-info" data-out></p>
      <div class="lv-bar"><button type="button" class="lv-btn" data-p>${en ? '+8 hours' : '+8 jam'}</button><button type="button" class="lv-btn" data-r>↺</button></div></div></div>`);
    ctx.fig.appendChild(w);
    const jam = w.querySelector('svg'), out = w.querySelector('[data-out]'), pb = w.querySelector('[data-p]');
    let k = 0, t = TT[0], anim = null;
    const lukisJam = () => {
      let h = `<circle cx="80" cy="80" r="74" fill="${C.grid}" stroke="${C.mu}" stroke-width="3"/>`;
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r1 = i % 3 ? 64 : 58; h += `<line x1="${fx(80 + r1 * Math.sin(a))}" y1="${fx(80 - r1 * Math.cos(a))}" x2="${fx(80 + 70 * Math.sin(a))}" y2="${fx(80 - 70 * Math.cos(a))}" stroke="${C.mu}" stroke-width="${i % 3 ? 2 : 3.5}"/>`; }
      [12, 3, 6, 9].forEach((n, i) => { const a = i * Math.PI / 2; h += T(80 + 46 * Math.sin(a), 81 - 46 * Math.cos(a), n, C.tx, 15, 800); });
      const ah = ((t / 60) % 12) * Math.PI / 6, am = (t % 60) * Math.PI / 30;
      h += `<line x1="80" y1="80" x2="${fx(80 + 34 * Math.sin(ah))}" y2="${fx(80 - 34 * Math.cos(ah))}" stroke="${C.am}" stroke-width="6" stroke-linecap="round"/>`;
      h += `<line x1="80" y1="80" x2="${fx(80 + 56 * Math.sin(am))}" y2="${fx(80 - 56 * Math.cos(am))}" stroke="${C.tr}" stroke-width="3.5" stroke-linecap="round"/><circle cx="80" cy="80" r="5" fill="${C.tx}"/>`;
      jam.innerHTML = ctx.th(h);
    };
    const draw = () => {
      lukisJam();
      ring.innerHTML = ctx.th(`<circle cx="${X[k]}" cy="200" r="24" fill="${C.am}22" stroke="${C.am}" stroke-width="3"/>`);
      out.innerHTML = `${sub(k + 1)} = <b>${masa(TT[k])}</b>` + (k ? `<br><span style="font-weight:600;color:var(--mu)">${masa(TT[k - 1])} + 8 ${en ? 'hours' : 'jam'}</span>` : '');
      pb.disabled = k >= 2 || !!anim;
    };
    pb.onclick = () => {
      if (k >= 2 || anim) return; const t0 = TT[k], t1 = TT[k + 1], mula = performance.now(), D = 1600;
      anim = true; pb.disabled = true;
      const step = now => { const p = Math.min(1, (now - mula) / D), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; t = Math.round(t0 + (t1 - t0) * e); lukisJam(); if (p < 1) requestAnimationFrame(step); else { anim = null; k++; t = TT[k]; draw(); } };
      requestAnimationFrame(step);
    };
    w.querySelector('[data-r]').onclick = () => { if (anim) return; k = 0; t = TT[0]; draw(); };
    draw();
    cubaP(ctx, [{ l: en ? 'Each feed =' : '1 kali =', a: 8, u: en ? ' hours' : ' jam' }, { l: sub(3) + ' =', t: ['10:15', '22:15'], u: en ? ' p.m.' : ' malam' }], { at: 'fig' });
  };
})();
