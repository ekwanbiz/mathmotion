'use strict';
/* =================== Bab 3 Rumus Algebra (T2) · SLAID INTERAKTIF ===================
   Didaftar ke TM_LIVE['sub/n'] (enjin: teras/app.js tmLive). Teks slaid tidak diubah; interaksi ditambah
   di bawah rajah asal (atau rajah asal dilukis semula dengan keadaan awal yang sama). Cetakan kekal statik.
   Warna SVG dilukis dalam palet gelap dan ditukar dengan ctx.th(); widget HTML guna pemboleh ubah CSS tema. */
(function () {
  const L = window.TM_LIVE = window.TM_LIVE || {};
  const { C, el, cuba } = window.TMLV;

  /* ---------- gaya khas bab ini (sekali sahaja) ---------- */
  if (!document.getElementById('rm-lv-css')) {
    const st = document.createElement('style'); st.id = 'rm-lv-css';
    st.textContent = `
.rm-g{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.lv-bar .rm-g input[type=range]{width:clamp(90px,10vw,170px)}
.rm-tabs{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center}
.rm-tabs .lv-btn{min-height:36px;padding:0 10px}
.rm-tabs .lv-btn.done{border-color:var(--gr);color:var(--gr)}
.rm-tabs .lv-btn.on.done{color:var(--on);background:var(--gr);border-color:var(--gr)}
.rm-ner{display:grid;grid-template-columns:1fr auto 1fr;align-items:stretch;gap:6px;padding:0 4px}
.rm-pan{min-height:50px;display:flex;align-items:center;justify-content:center;padding:4px 8px;border:2px solid var(--bd);border-bottom:5px solid var(--c);border-radius:8px 8px 16px 16px;background:color-mix(in srgb,var(--c) 9%,var(--surf));font-size:1.22em;font-weight:600;line-height:1.2;white-space:nowrap}
.rm-mid{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;font-size:1.35em;font-weight:800;gap:2px}
.rm-mid::after{content:"";width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-bottom:16px solid var(--mu)}
.rm-pan.flash{animation:rmFlash .7s ease}
@keyframes rmFlash{0%{transform:translateY(-6px);background:color-mix(in srgb,var(--am) 35%,var(--surf))}100%{transform:none}}
.rm-tabs .rm-ops{margin-left:10px}
.rm-ops{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center}
.rm-ops>span{font-weight:700;color:var(--mu)}
.rm-ops .lv-btn{min-width:56px;min-height:38px}
.rm-ops .lv-btn.no{border-color:var(--rd);color:var(--rd)}
.rm-msg{margin:0;text-align:center;font-weight:700;min-height:1.4em;line-height:1.35}
.rm-msg.ok{color:var(--gr)}.rm-msg.no{color:var(--rd)}
.rm-pilih{align-items:center}
.rm-pilih .lv-btn{min-height:38px;padding:0 10px;font-weight:700}
.rm-pilih .lv-btn.ok{border-color:var(--gr);background:color-mix(in srgb,var(--gr) 16%,var(--surf))}
.rm-pilih .lv-btn.no{border-color:var(--rd);background:color-mix(in srgb,var(--rd) 12%,var(--surf))}
.rm-kad{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.rm-kad button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:62px;padding:4px 6px;border-radius:12px;border:2px solid var(--bd);border-bottom-width:4px;background:var(--surf);color:var(--tx);font:inherit;cursor:pointer;line-height:1.2}
.rm-kad button .f{font-size:1.12em;font-weight:600;white-space:nowrap}
.rm-kad button .k{font-size:.82em;font-weight:800;color:var(--mu)}
.rm-kad button.a{border-color:var(--tr)}.rm-kad button.a .k{color:var(--tr)}
.rm-kad button.b{border-color:var(--pa)}.rm-kad button.b .k{color:var(--pa)}
.rm-kad button.c{border-color:var(--pk)}.rm-kad button.c .k{color:var(--pk)}
.rm-kad button.ok{background:color-mix(in srgb,var(--gr) 16%,var(--surf))}.rm-kad button.no{background:color-mix(in srgb,var(--rd) 14%,var(--surf))}
.lv .rm-var{color:var(--tr);font-weight:800}.lv .rm-con{color:var(--am);font-weight:800}
td.rm-hl{background:color-mix(in srgb,var(--c) 22%,transparent)!important;box-shadow:inset 0 0 0 2px var(--c)}
@media (max-width:600px){.rm-pan{font-size:1.08em;min-height:44px}.rm-kad button{min-height:54px}}`;
    document.head.appendChild(st);
  }

  /* ---------- pembantu ---------- */
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const RT = x => (typeof rt === 'function' ? rt(x) : `√<span style="display:inline-block;border-top:2px solid currentColor;padding:2px 3px 0;line-height:1.15">${x}</span>`);
  const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; const s = String(Math.abs(r)); return (r < 0 ? '−' : '') + s; };
  const par = v => (v < 0 ? `(${num(v)})` : num(v));
  const RM = v => 'RM' + (Math.round(v * 100) / 100).toFixed(2);
  const i_ = s => `<i>${s}</i>`;
  const [a, b, c, d, k, m, n, p, q, r, s, t, u, w, x, y, z] = 'abcdkmnpqrstuwxyz'.split('').map(i_);
  const P = 'P';
  /* minus Unicode → '-' supaya kotak Cuba dulu (parseFloat) menerima jawapan negatif */
  const tolak = box => box && box.querySelectorAll('input').forEach(e => e.addEventListener('input', () => { if (/−/.test(e.value)) e.value = e.value.replace(/−/g, '-'); }));
  const cubaBox = ctx => ctx.root.querySelector('.lv-cuba:not(.rm-pilih)');

  /* gelangsar ringkas: [{id,l,min,max,st,v}] → HTML lv-bar */
  const gel = list => `<div class="lv-bar">${list.map(g => `<span class="rm-g"><label>${g.l} <input type="range" data-g="${g.id}" min="${g.min}" max="${g.max}" step="${g.st || 1}" value="${g.v}"></label><span class="lv-n" data-o="${g.id}">${num(g.v)}</span></span>`).join('')}</div>`;
  const ambil = (w_, id) => +w_.querySelector(`[data-g="${id}"]`).value;
  const tulis = (w_, id, v) => { w_.querySelector(`[data-o="${id}"]`).textContent = num(v); };

  /* ---------- pilihan A/B/C (jawapan berbentuk rumus) ---------- */
  function pilih(ctx, soal, ops, betul) {
    const en = ctx.en;
    const box = el(`<div class="lv lv-cuba rm-pilih" role="group" aria-label="${en ? 'Try first' : 'Cuba dulu'}"><b>${en ? 'TRY FIRST' : 'CUBA DULU'}</b><span style="font-weight:700">${soal}</span>
      ${ops.map((o, i) => `<button type="button" class="lv-btn" data-i="${i}">${'ABC'[i]}. ${o}</button>`).join('')}<span class="lv-fb" aria-live="polite"></span></div>`);
    ctx.txt.appendChild(box);
    const fb = box.querySelector('.lv-fb');
    box.querySelectorAll('[data-i]').forEach(bt => bt.onclick = () => {
      const ok = +bt.dataset.i === betul; bt.classList.add(ok ? 'ok' : 'no');
      if (ok) { fb.className = 'lv-fb ok'; fb.textContent = en ? 'Correct! Well done 🎉' : 'Betul! Syabas 🎉'; ctx.revealAll(); }
      else { fb.className = 'lv-fb no'; fb.textContent = en ? 'Try again.' : 'Cuba lagi.'; }
    });
    return box;
  }

  /* ---------- NERACA: tukar perkara rumus langkah demi langkah ----------
     parts: [{ tag, eq:[kiri,kanan], steps:[{ ops:[label...], ok:index, mid:'baris jalan kerja'|'', to:[kiri,kanan] }] }] */
  function neraca(ctx, subj, parts, diTeks) {
    const en = ctx.en;
    const w_ = el(`<div class="lv">
      <div class="rm-tabs">${parts.map((pt, i) => `<button type="button" class="lv-btn${i ? '' : ' on'}" data-t="${i}">${pt.tag}</button>`).join('')}<button type="button" class="lv-btn" data-r aria-label="${en ? 'Restart' : 'Mula semula'}">↻</button>${diTeks ? '<span class="rm-ops"></span>' : ''}</div>
      <div class="rm-ner" aria-live="polite"><div class="rm-pan" data-s="0"></div><div class="rm-mid">=</div><div class="rm-pan" data-s="1"></div></div>
      ${diTeks ? '' : '<div class="rm-ops"></div>'}<p class="rm-msg"></p></div>`);
    (diTeks ? ctx.txt : ctx.fig).appendChild(w_);
    const pans = [...w_.querySelectorAll('.rm-pan')], ops = w_.querySelector('.rm-ops'), msg = w_.querySelector('.rm-msg'), tabs = [...w_.querySelectorAll('[data-t]')];
    const st = parts.map(pt => ({ k: 0, eq: pt.eq.slice() })); let cur = 0;
    const flash = () => pans.forEach(e => { e.classList.remove('flash'); void e.offsetWidth; e.classList.add('flash'); });
    const draw = () => {
      const pt = parts[cur], S = st[cur];
      pans[0].innerHTML = `<span>${S.eq[0]}</span>`; pans[1].innerHTML = `<span>${S.eq[1]}</span>`;
      tabs.forEach((tb, i) => { tb.classList.toggle('on', i === cur); tb.classList.toggle('done', st[i].k >= parts[i].steps.length); });
      if (S.k >= pt.steps.length) { ops.innerHTML = `<span>${en ? 'Done' : 'Selesai'} ✓</span>`; return; }
      ops.innerHTML = `<span>${en ? 'Both sides:' : 'Kedua-dua belah:'}</span>` + pt.steps[S.k].ops.map((o, i) => `<button type="button" class="lv-btn" data-o="${i}">${o}</button>`).join('');
      ops.querySelectorAll('[data-o]').forEach(bt => bt.onclick = () => {
        const stp = pt.steps[S.k];
        if (+bt.dataset.o !== stp.ok) { bt.classList.add('no'); msg.className = 'rm-msg no'; msg.innerHTML = en ? `Still balanced, but this does not isolate ${subj}. Try again.` : `Masih seimbang, tetapi langkah ini tidak mengasingkan ${subj}. Cuba lagi.`; return; }
        S.k++; S.eq = stp.to.slice(); flash();
        const habis = S.k >= pt.steps.length;
        msg.className = 'rm-msg ok';
        msg.innerHTML = (stp.mid ? stp.mid + ' &nbsp;→&nbsp; ' : '✓ ') + (habis ? `<b>${en ? 'Hence' : 'Maka'}, ${S.eq[0]} = ${S.eq[1]}</b>` : `${S.eq[0]} = ${S.eq[1]}`);
        draw();
        if (st.every((v, i) => v.k >= parts[i].steps.length)) { msg.innerHTML += en ? ' &nbsp;All parts done! 🎉' : ' &nbsp;Semua bahagian selesai! 🎉'; ctx.revealAll(); }
      });
    };
    tabs.forEach(tb => tb.onclick = () => { cur = +tb.dataset.t; msg.className = 'rm-msg'; msg.innerHTML = en ? `Make ${subj} the subject: choose an operation.` : `Jadikan ${subj} perkara rumus: pilih operasi.`; draw(); });
    w_.querySelector('[data-r]').onclick = () => { st[cur] = { k: 0, eq: parts[cur].eq.slice() }; msg.className = 'rm-msg'; msg.innerHTML = en ? `Make ${subj} the subject: choose an operation.` : `Jadikan ${subj} perkara rumus: pilih operasi.`; draw(); };
    msg.innerHTML = en ? `Make ${subj} the subject: choose an operation.` : `Jadikan ${subj} perkara rumus: pilih operasi.`;
    draw();
    return w_;
  }

  /* ---------- segi tiga sama kaki (tapak a, sisi b) ---------- */
  const segi3 = (A, B, cx, yb, kMax, wMax, hMax) => {
    const h = Math.sqrt(Math.max(0.01, B * B - A * A / 4)); const kk = Math.min(kMax, wMax / A, hMax / h);
    return { L: [cx - kk * A / 2, yb], R: [cx + kk * A / 2, yb], T: [cx, yb - kk * h] };
  };
  const pt2 = Q => `${Q[0].toFixed(1)},${Q[1].toFixed(1)}`;
  const txtI = (X, Y, s_, col, size = 22) => `<text x="${X.toFixed(1)}" y="${Y.toFixed(1)}" fill="${col}" font-family="Inter, sans-serif" font-size="${size}" font-weight="700" font-style="italic" text-anchor="middle">${s_}</text>`;

  /* ===== 3.1.1/1 Pemboleh ubah & pemalar: P = a + 2b ===== */
  L['3.1.1/1'] = ctx => {
    const en = ctx.en;
    const w_ = el(`<div class="lv"><svg class="lv-svg" viewBox="0 0 500 200" style="max-height:24vh" role="img" aria-label="${en ? 'Isosceles triangle with base a and sides b' : 'Segi tiga sama kaki dengan tapak a dan sisi b'}"></svg>
      ${gel([{ id: 'a', l: a, min: 2, max: 14, v: 6 }, { id: 'b', l: b, min: 2, max: 14, v: 9 }])}
      <p class="lv-info"></p><p class="lv-info" style="font-weight:600;color:var(--mu)"></p></div>`);
    ctx.fig.appendChild(w_);
    const svg = w_.querySelector('svg'), info = w_.querySelectorAll('.lv-info');
    const draw = src => {
      let A = ambil(w_, 'a'), B = ambil(w_, 'b');
      if (2 * B <= A) { if (src === 'a') { B = Math.floor(A / 2) + 1; w_.querySelector('[data-g="b"]').value = B; } else { A = 2 * B - 1; w_.querySelector('[data-g="a"]').value = A; } }
      tulis(w_, 'a', A); tulis(w_, 'b', B);
      const G = segi3(A, B, 250, 175, 15, 420, 150);
      let h = `<polygon points="${pt2(G.L)} ${pt2(G.R)} ${pt2(G.T)}" fill="${C.tr}22" stroke="${C.tr}" stroke-width="4" stroke-linejoin="round"/>`;
      h += txtI(250, 196, `a = ${A}`, C.tr, 17);
      h += txtI((G.L[0] + G.T[0]) / 2 - 34, (G.L[1] + G.T[1]) / 2 + 6, `b = ${B}`, C.tr, 17) + txtI((G.R[0] + G.T[0]) / 2 + 34, (G.R[1] + G.T[1]) / 2 + 6, `b = ${B}`, C.tr, 17);
      svg.innerHTML = ctx.th(h);
      info[0].innerHTML = `<span class="rm-var">P</span> = <span class="rm-var">${a}</span> + <span class="rm-con">2</span><span class="rm-var">${b}</span> = ${A} + <span class="rm-con">2</span>(${B}) = <b>${A + 2 * B}</b>`;
      info[1].innerHTML = en ? `Slide <span class="rm-var">a</span> and <span class="rm-var">b</span>: the variables change, but <span class="rm-con">2</span> stays the same (constant).`
        : `Gerakkan <span class="rm-var">a</span> dan <span class="rm-var">b</span>: pemboleh ubah berubah, tetapi <span class="rm-con">2</span> kekal (pemalar).`;
    };
    w_.querySelectorAll('[data-g]').forEach(g => g.oninput = () => draw(g.dataset.g));
    draw();
  };

  /* ===== 3.1.1/2 Sorot sel jadual untuk setiap perkara rumus ===== */
  L['3.1.1/2'] = ctx => {
    const en = ctx.en, tb = ctx.fig.querySelector('table'); if (!tb) return;
    const rows = [...tb.tBodies[0].rows];
    const SET = {
      s: { sel: (ri, ci) => ci === 2, f: `${s} = 3${c} + ${b} + 2${a}` },
      d: { sel: (ri, ci) => ri === 1 && ci > 0, f: `${d} = 2${b} + ${b} + 4${b} = 7${b}` },
      w: { sel: (ri, ci) => ci === 1 || ci === 3, f: `${w} = (${a} + 2${b} + 2${c}) + (2${a} + 4${b} + ${c}) = 3${a} + 6${b} + 3${c}` }
    };
    const w_ = el(`<div class="lv"><div class="lv-bar">
      <button type="button" class="lv-btn" data-k="s">${s}: ${en ? 'Chinese' : 'Cina'}</button>
      <button type="button" class="lv-btn" data-k="d">${d}: Kuda Kepang</button>
      <button type="button" class="lv-btn" data-k="w">${w}: ${en ? 'Indian + Malay' : 'India + Melayu'}</button></div>
      <p class="lv-info">${en ? 'Tap a subject to highlight its cells in the table.' : 'Ketik perkara rumus untuk menyorot sel dalam jadual.'}</p></div>`);
    ctx.fig.appendChild(w_);
    const info = w_.querySelector('.lv-info');
    w_.querySelectorAll('[data-k]').forEach(bt => bt.onclick = () => {
      const K = SET[bt.dataset.k];
      w_.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('on', x === bt));
      rows.forEach((tr, ri) => [...tr.cells].forEach((td, ci) => td.classList.toggle('rm-hl', K.sel(ri, ci))));
      info.innerHTML = K.f;
    });
  };

  /* ===== 3.1.1/3 Contoh 1: kalkulator harga jualan kek + pilihan rumus ===== */
  L['3.1.1/3'] = ctx => {
    const en = ctx.en;
    pilih(ctx, en ? 'The formula is' : 'Rumusnya ialah', [`${z} = 0.2(4${m} + 8${n})`, `${z} = 3.2${m} + 6.4${n}`, `${z} = 4${m} + 8${n}`], 1);
    const w_ = el(`<div class="lv">${gel([{ id: 'm', l: m, min: 0, max: 20, v: 10 }, { id: 'n', l: n, min: 0, max: 20, v: 5 }])}<p class="lv-info"></p><p class="lv-info" style="font-weight:600"></p></div>`);
    ctx.fig.appendChild(w_);
    const info = w_.querySelectorAll('.lv-info');
    const draw = () => {
      const M = ambil(w_, 'm'), N = ambil(w_, 'n'); tulis(w_, 'm', M); tulis(w_, 'n', N);
      const asal = 4 * M + 8 * N;
      info[0].innerHTML = `${en ? 'Before discount' : 'Sebelum diskaun'}: 4(${M}) + 8(${N}) = ${RM(asal)}`;
      info[1].innerHTML = `${z} = 3.2(${M}) + 6.4(${N}) = <b>${RM(0.8 * asal)}</b> &nbsp;(80% × ${RM(asal)})`;
    };
    w_.querySelectorAll('[data-g]').forEach(g => g.oninput = draw); draw();
  };

  /* ===== 3.1.2/1 Tukar perkara rumus P = a + 2b (rajah asal dilukis semula, boleh diubah) ===== */
  L['3.1.2/1'] = ctx => {
    const en = ctx.en, svg = ctx.fig.querySelector('svg.sl-svg'); if (!svg) return;
    const tip = [...svg.querySelectorAll('text')].filter(e => e.getAttribute('fill') && /Tip/.test(e.textContent) || +e.getAttribute('font-size') === 15).map(e => e.outerHTML).join('');
    svg.style.maxHeight = '40vh'; svg.setAttribute('viewBox', '0 40 500 430');
    const w_ = el(`<div class="lv"><div class="lv-bar">
      <button type="button" class="lv-btn" data-k="P">P = ${a} + 2${b}</button><button type="button" class="lv-btn" data-k="a">${a} = P − 2${b}</button><button type="button" class="lv-btn" data-k="b">${b} = ${fr(`P − ${a}`, 2)}</button></div>
      ${gel([{ id: 'a', l: a, min: 2, max: 14, v: 6 }, { id: 'b', l: b, min: 2, max: 14, v: 9 }])}<p class="lv-info"></p></div>`);
    ctx.fig.appendChild(w_);
    const info = w_.querySelector('.lv-info');
    let sub = '', disentuh = false;
    const draw = src => {
      let A = ambil(w_, 'a'), B = ambil(w_, 'b');
      if (2 * B <= A) { if (src === 'a') { B = Math.floor(A / 2) + 1; w_.querySelector('[data-g="b"]').value = B; } else { A = 2 * B - 1; w_.querySelector('[data-g="a"]').value = A; } }
      tulis(w_, 'a', A); tulis(w_, 'b', B);
      const G = segi3(A, B, 250, 370, 220 / 6, 440, 310), Pv = A + 2 * B;
      const hl = C.am, col = C.pu;
      let h = `<polygon points="${pt2(G.T)} ${pt2(G.R)} ${pt2(G.L)}" fill="${col}33" stroke="${sub === 'P' ? hl : col}" stroke-width="${sub === 'P' ? 6 : 4}" stroke-linejoin="round"/>`;
      if (sub === 'a') h += `<line x1="${G.L[0].toFixed(1)}" y1="370" x2="${G.R[0].toFixed(1)}" y2="370" stroke="${hl}" stroke-width="7" stroke-linecap="round"/>`;
      if (sub === 'b') h += `<polyline points="${pt2(G.L)} ${pt2(G.T)} ${pt2(G.R)}" fill="none" stroke="${hl}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
      const lb = v => disentuh ? `${v === 'a' ? 'a' : 'b'} = ${v === 'a' ? A : B}` : v;
      const ml = [(G.L[0] + G.T[0]) / 2 - 23, (G.L[1] + G.T[1]) / 2], mr = [(G.R[0] + G.T[0]) / 2 + 23, (G.R[1] + G.T[1]) / 2];
      h += txtI(250, 405, lb('a'), sub === 'a' ? hl : C.tx) + txtI(ml[0] - (disentuh ? 20 : 0), ml[1], lb('b'), sub === 'b' ? hl : C.tx) + txtI(mr[0] + (disentuh ? 20 : 0), mr[1], lb('b'), sub === 'b' ? hl : C.tx);
      svg.innerHTML = ctx.th(h) + tip;
      const S = sub || 'P';
      info.innerHTML = S === 'P' ? `P = ${a} + 2${b} = ${A} + 2(${B}) = <b>${Pv}</b>`
        : S === 'a' ? `${a} = P − 2${b} = ${Pv} − 2(${B}) = <b>${A}</b>`
          : `${b} = ${fr(`P − ${a}`, 2)} = ${fr(`${Pv} − ${A}`, 2)} = <b>${B}</b>`;
    };
    w_.querySelectorAll('[data-k]').forEach(bt => bt.onclick = () => { sub = bt.dataset.k; w_.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('on', x === bt)); draw(); });
    w_.querySelectorAll('[data-g]').forEach(g => g.oninput = () => { disentuh = true; draw(g.dataset.g); });
    draw();
  };

  /* ===== 3.1.2/2 Kelaskan cara menentukan perkara rumus (a)/(b)/(c) ===== */
  L['3.1.2/2'] = ctx => {
    const en = ctx.en;
    const KAT = { a: en ? '(a) basic operation' : '(a) operasi asas', b: en ? '(b) square / square root' : '(b) kuasa / punca kuasa', c: en ? '(c) combination' : '(c) gabungan' };
    const F = [
      [`${k} = ${m} + ${r}`, m, 'a'], [`${k} = ${RT(p)}`, p, 'b'],
      [`${c} = 3${s} − ${m}`, m, 'a'], [`${r} = ${p}²`, p, 'b'],
      [`${a} = ${fr(7, `3${m}`)}`, m, 'a'], [`${w} = ${RT(fr(p, 5))}`, p, 'c'],
      [`${t} = ${fr(`${m} − ${n}`, '−4')}`, m, 'a'], [`${t} = ${fr(1, `${p}²`)}`, p, 'c']
    ];
    const ord = ['', 'a', 'b', 'c'];
    const w_ = el(`<div class="lv"><p class="lv-info">${en ? 'Which process makes the subject? Tap each card: ? → (a) → (b) → (c)' : 'Proses manakah untuk menjadikan perkara rumus? Ketik setiap kad: ? → (a) → (b) → (c)'}</p>
      <div class="rm-kad">${F.map((f, i) => `<button type="button" data-i="${i}" data-v=""><span class="f">${f[0]}</span><span class="k">${en ? 'subject' : 'perkara'}: ${f[1]} · ?</span></button>`).join('')}</div>
      <div class="lv-bar"><button type="button" class="lv-btn" data-c>${en ? 'Check my answers' : 'Semak jawapan saya'}</button><span class="lv-fb" aria-live="polite"></span></div></div>`);
    ctx.fig.appendChild(w_); ctx.fig.style.alignSelf = 'center';
    const kad = [...w_.querySelectorAll('[data-i]')], fb = w_.querySelector('.lv-fb');
    kad.forEach(kb => kb.onclick = () => {
      const v = ord[(ord.indexOf(kb.dataset.v) + 1) % 4]; kb.dataset.v = v; kb.className = v;
      kb.querySelector('.k').innerHTML = `${en ? 'subject' : 'perkara'}: ${F[+kb.dataset.i][1]} · ${v ? KAT[v] : '?'}`; fb.textContent = '';
    });
    w_.querySelector('[data-c]').onclick = () => {
      let ok = 0; kad.forEach((kb, i) => { const bt = kb.dataset.v === F[i][2]; kb.classList.toggle('ok', bt); kb.classList.toggle('no', !bt); if (bt) ok++; });
      fb.className = 'lv-fb ' + (ok === F.length ? 'ok' : 'no'); fb.textContent = ok === F.length ? (en ? '8/8 Excellent! 🎉' : '8/8 Hebat! 🎉') : `${ok}/${F.length}`;
    };
  };

  /* ===== 3.1.2/3 Contoh 2: neraca, m sebagai perkara rumus ===== */
  L['3.1.2/3'] = ctx => neraca(ctx, m, [
    { tag: '(a)', eq: [`${m} + ${r}`, k], steps: [{ ops: [`+ ${r}`, `− ${r}`, `÷ ${r}`], ok: 1, mid: `${m} + ${r} − ${r} = ${k} − ${r}`, to: [m, `${k} − ${r}`] }] },
    { tag: '(b)', eq: [`3${s} − ${m}`, c], steps: [
      { ops: [`÷ 3`, `+ 3${s}`, `− 3${s}`], ok: 2, mid: `3${s} − 3${s} − ${m} = ${c} − 3${s}`, to: [`−${m}`, `${c} − 3${s}`] },
      { ops: [`× (−1)`, `+ 3${s}`, `− ${c}`], ok: 0, mid: '', to: [m, `3${s} − ${c}`] }] },
    { tag: '(c)', eq: [a, fr(7, `3${m}`)], steps: [
      { ops: [`× 3`, `÷ 7`, `× 3${m}`], ok: 2, mid: `${a} × 3${m} = ${fr(7, `3${m}`)} × 3${m}`, to: [`3${a}${m}`, '7'] },
      { ops: [`÷ 3${a}`, `÷ 3`, `− 3${a}`], ok: 0, mid: '', to: [m, fr(7, `3${a}`)] }] },
    { tag: '(d)', eq: [fr(`${m} − ${n}`, '−4'), t], steps: [
      { ops: [`× 4`, `× (−4)`, `+ ${n}`], ok: 1, mid: `${fr(`${m} − ${n}`, '−4')} × (−4) = ${t} × (−4)`, to: [`${m} − ${n}`, `−4${t}`] },
      { ops: [`− ${n}`, `÷ (−4)`, `+ ${n}`], ok: 2, mid: '', to: [m, `${n} − 4${t}`] }] }
  ], true);

  /* ===== 3.1.2/4 Contoh 3: neraca dengan kuasa dua & punca kuasa dua ===== */
  L['3.1.2/4'] = ctx => {
    const SQ = '( )²', RTb = '√( )';
    neraca(ctx, p, [
      { tag: '(a)', eq: [RT(p), k], steps: [{ ops: [RTb, `× ${k}`, SQ], ok: 2, mid: `(${RT(p)})² = (${k})²`, to: [p, `${k}²`] }] },
      { tag: '(b)', eq: [`${p}²`, r], steps: [{ ops: [`÷ 2`, RTb, SQ], ok: 1, mid: `${RT(`${p}²`)} = ${RT(r)}`, to: [p, RT(r)] }] },
      { tag: '(c)', eq: [RT(fr(p, 5)), w], steps: [
        { ops: [SQ, `× 5`, RTb], ok: 0, mid: `(${RT(fr(p, 5))})² = ${w}²`, to: [fr(p, 5), `${w}²`] },
        { ops: [`÷ 5`, SQ, `× 5`], ok: 2, mid: '', to: [p, `5${w}²`] }] },
      { tag: '(d)', eq: [t, fr(1, `${p}²`)], steps: [
        { ops: [SQ, `× ${p}²`, `− 1`], ok: 1, mid: '', to: [`${t}${p}²`, '1'] },
        { ops: [`× ${t}`, `− ${t}`, `÷ ${t}`], ok: 2, mid: '', to: [`${p}²`, fr(1, t)] },
        { ops: [RTb, `÷ 2`, SQ], ok: 0, mid: '', to: [p, RT(fr(1, t))] }] }
    ]);
  };

  /* ===== 3.1.3/1 Contoh 4: mesin rumus w = 6t − 4u ===== */
  L['3.1.3/1'] = ctx => {
    const en = ctx.en;
    tolak(cuba(ctx, [{ l: `(a) ${w} =`, a: 42 }, { l: `(b) ${t} =`, a: 5 }]) || cubaBox(ctx));
    const w_ = el(`<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn on" data-k="w">${en ? 'Find' : 'Cari'} ${w}</button><button type="button" class="lv-btn" data-k="t">${en ? 'Find' : 'Cari'} ${t}</button></div>
      <div data-gw>${gel([{ id: 't', l: t, min: -10, max: 10, v: 5 }, { id: 'u', l: u, min: -10, max: 10, v: -3 }])}</div>
      <div data-gt hidden>${gel([{ id: 'w', l: w, min: -40, max: 60, v: 18 }, { id: 'u2', l: u, min: -10, max: 10, v: 3 }])}</div>
      <p class="lv-info"></p></div>`);
    ctx.fig.appendChild(w_);
    const info = w_.querySelector('.lv-info'); let mod = 'w';
    const draw = () => {
      if (mod === 'w') {
        const T = ambil(w_, 't'), U = ambil(w_, 'u'); tulis(w_, 't', T); tulis(w_, 'u', U);
        info.innerHTML = `${w} = 6(${num(T)}) − 4(${num(U)}) = ${num(6 * T)} ${-4 * U < 0 ? '−' : '+'} ${num(Math.abs(4 * U))} = <b>${num(6 * T - 4 * U)}</b>`;
      } else {
        const W = ambil(w_, 'w'), U = ambil(w_, 'u2'); tulis(w_, 'w', W); tulis(w_, 'u2', U);
        const R = W + 4 * U, tv = R / 6;
        info.innerHTML = `6${t} − 4(${num(U)}) = ${num(W)} → 6${t} = ${num(W)} ${4 * U < 0 ? '−' : '+'} ${num(Math.abs(4 * U))} → ${t} = ${fr(num(R), 6)} ${Number.isInteger(tv) ? '=' : '≈'} <b>${num(tv)}</b>`;
      }
    };
    w_.querySelectorAll('[data-k]').forEach(bt => bt.onclick = () => { mod = bt.dataset.k; w_.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('on', x === bt)); w_.querySelector('[data-gw]').hidden = mod !== 'w'; w_.querySelector('[data-gt]').hidden = mod !== 't'; draw(); });
    w_.querySelectorAll('[data-g]').forEach(g => g.oninput = draw); draw();
  };

  /* ===== 3.1.3/2 Contoh 5: mesin rumus q = p − √(4m) ===== */
  L['3.1.3/2'] = ctx => {
    const en = ctx.en;
    tolak(cuba(ctx, [{ l: `${q} =`, a: -4 }]) || cubaBox(ctx));
    const w_ = el(`<div class="lv">${gel([{ id: 'm', l: m, min: 0, max: 25, v: 9 }, { id: 'p', l: p, min: -5, max: 10, v: 2 }])}<p class="lv-info"></p><p class="lv-info" style="font-weight:600;color:var(--mu)"></p></div>`);
    ctx.fig.appendChild(w_);
    const info = w_.querySelectorAll('.lv-info');
    const draw = () => {
      const M = ambil(w_, 'm'), Pp = ambil(w_, 'p'); tulis(w_, 'm', M); tulis(w_, 'p', Pp);
      const rr = Math.sqrt(4 * M), bulat = Number.isInteger(rr), Q = Pp - rr;
      const sm = bulat ? '=' : '≈';
      info[0].innerHTML = `${q} = ${p} − ${RT(`4${m}`)} = ${num(Pp)} − ${RT(`4(${num(M)})`)} ${sm} ${num(Pp)} − ${num(rr)} ${sm} <b>${num(Q)}</b>`;
      info[1].innerHTML = `${en ? 'Check' : 'Semak'}: ${fr(1, 4)}(${num(Pp)} − ${par(Q)})² = ${fr(1, 4)}(${num(rr)})² ${sm} ${num(M)} ✓`;
    };
    w_.querySelectorAll('[data-g]').forEach(g => g.oninput = draw); draw();
  };

  /* ===== 3.1.3/3 Contoh 6: belanja di kantin ===== */
  L['3.1.3/3'] = ctx => {
    const en = ctx.en;
    cuba(ctx, [{ l: en ? `Bun, ${x} = RM` : `Roti, ${x} = RM`, a: 1 }, { l: `${y} =`, a: 6, u: en ? ' pieces' : ' ketul' }]);
    const w_ = el(`<div class="lv"><div class="lv-bar"><button type="button" class="lv-btn on" data-k="x">RM10: ${en ? 'price' : 'harga'} ${x}</button><button type="button" class="lv-btn" data-k="y">RM20: ${en ? 'chicken' : 'ayam'} ${y}</button>
      <label data-l></label><input type="range" data-s min="0" max="8" step="1" value="2"><span class="lv-n" data-v></span></div>
      <p class="lv-info"></p></div>`);
    ctx.txt.appendChild(w_);
    const sl = w_.querySelector('[data-s]'), lab = w_.querySelector('[data-l]'), out = w_.querySelector('[data-v]'), info = w_.querySelector('.lv-info');
    let mod = 'x';
    const draw = () => {
      const v = +sl.value;
      if (mod === 'x') {
        const X = v * 0.5; lab.innerHTML = x; out.textContent = 'RM' + X.toFixed(2);
        const roti = 2 * X, ayam = 3 * X, jum = roti + ayam + 5;
        info.innerHTML = `2(${RM(X)}) + 3(${RM(X)}) + RM5 = <b>${RM(jum)}</b> ${Math.abs(jum - 10) < 1e-9 ? '✓' : '≠ RM10.00'}`;
      } else {
        const Y = v; lab.innerHTML = y; out.textContent = Y;
        const jum = 2 + 3 * Y;
        info.innerHTML = `(RM1 × 2) + (RM3 × ${Y}) = <b>${RM(jum)}</b> ${jum === 20 ? '✓' : (jum > 20 ? (en ? '> RM20 (not enough)' : '> RM20 (tidak cukup)') : (en ? `· balance ${RM(20 - jum)}` : `· baki ${RM(20 - jum)}`))}`;
      }
    };
    w_.querySelectorAll('[data-k]').forEach(bt => bt.onclick = () => { mod = bt.dataset.k; w_.querySelectorAll('[data-k]').forEach(o => o.classList.toggle('on', o === bt)); sl.max = mod === 'x' ? 4 : 8; sl.value = mod === 'x' ? 1 : 3; draw(); });
    sl.max = 4; sl.value = 1; sl.oninput = draw; draw();
  };
})();
