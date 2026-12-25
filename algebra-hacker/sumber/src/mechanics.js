/* ALGEBRA HACKER: 8 mekanik permainan. Setiap mount(root, ch, ctx) -> {destroy()} */
(function (G) {
  'use strict';
  var AH = G.AH = G.AH || {}, X = AH.mechanics = {}, Q = AH.frac;
  function el(t, a, k) { return AH.el(t, a, k); }
  function M(s) { return AH.mathHTML(s); }
  function T(s) { return '`' + s + '`'; }
  function ico(n, alt) {
    var s = ''; try { s = AH.icon ? AH.icon(n) : ''; } catch (e) { s = ''; }
    return s ? '<span class="mk-i" aria-hidden="true">' + s + '</span>' : (alt ? '<span class="mk-i mk-ia" aria-hidden="true">' + alt + '</span>' : '');
  }
  function sfx(n) { try { AH.audio && AH.audio.sfx && AH.audio.sfx(n); } catch (e) { /* bunyi tidak kritikal */ } }
  function num(v) { return String(Math.round(v * 100) / 100); }
  function par(s) { s = String(s); return s[0] === '-' || /[ +]/.test(s) ? '(' + s + ')' : s; }
  function firstVar(s) { var m = /[a-z]/i.exec(s); return m ? m[0] : ''; }
  /* cantum sebutan string: ['6x','-15'] -> 6x - 15 */
  function joinTerms(a) { return a.map(function (s, i) { s = String(s).trim(); return i === 0 ? s : s[0] === '-' ? '- ' + s.slice(1) : '+ ' + s; }).join(' '); }

  /* ---------- skop: semua timer, animasi dan listener mati bersama destroy() ---------- */
  function scope(root, ctx, cls) {
    ctx = ctx || {};
    var dead = false, fin = false, ts = [], an = [], offs = [];
    var b = el('div', { class: cls + (ctx.boss ? ' mk-boss' : '') }); root.appendChild(b);
    var S = {
      b: b,
      alive: function () { return !dead && !fin; },
      after: function (ms, fn) { if (dead) return; var id = setTimeout(function () { ts.splice(ts.indexOf(id), 1); if (!dead) fn(); }, ms); ts.push(id); },
      wait: function (ms) { return new Promise(function (r) { S.after(ms, r); }); },
      on: function (t, e, f, o) { t.addEventListener(e, f, o); offs.push(function () { t.removeEventListener(e, f, o); }); },
      anim: function (e, kf, o) {
        if (dead || !e.animate) return Promise.resolve();
        o = typeof o === 'number' ? { duration: o } : Object.assign({}, o);
        if (!o.easing) o.easing = 'cubic-bezier(.2,.8,.3,1)';
        if (AH.reduced()) { o.duration = 1; o.delay = 0; o.iterations = 1; }
        var a = e.animate(kf, o); an.push(a); e._mka = a;
        return new Promise(function (r) { a.onfinish = a.oncancel = function () { var i = an.indexOf(a); if (i >= 0) an.splice(i, 1); if (!dead) r(); }; });
      },
      busy: function (v) { if (v) b.setAttribute('data-busy', '1'); else b.removeAttribute('data-busy'); },
      isBusy: function () { return dead || fin || b.hasAttribute('data-busy'); },
      wrong: function (msg) { if (dead || fin) return; ctx.onWrong && ctx.onWrong(msg); },
      finish: function () { if (dead || fin) return; fin = true; b.setAttribute('data-done', '1'); ctx.onSuccess && ctx.onSuccess(); },
      shake: function (e, d) { d = d || 7; return S.anim(e, [{ transform: 'translateX(0)' }, { transform: 'translateX(' + -d + 'px)' }, { transform: 'translateX(' + d + 'px)' }, { transform: 'translateX(' + -d * 0.6 + 'px)' }, { transform: 'translateX(' + d * 0.4 + 'px)' }, { transform: 'translateX(0)' }], { duration: 340, easing: 'linear' }); },
      pop: function (e, from) { return S.anim(e, [{ transform: 'scale(' + (from || 0.6) + ')', opacity: 0.3 }, { transform: 'scale(1.08)', opacity: 1, offset: 0.65 }, { transform: 'scale(1)', opacity: 1 }], 300); },
      /* percikan data dalam elemen host (host mesti position:relative) */
      spark: function (host, x, y, cls2, n) {
        if (dead || AH.reduced()) return;
        for (var i = 0; i < (n || 12); i++) {
          var p = el('span', { class: 'mk-spark ' + (cls2 || '') }); p.style.left = x + 'px'; p.style.top = y + 'px'; host.appendChild(p);
          var a = Math.PI * 2 * i / (n || 12) + Math.random() * 0.5, d = 26 + Math.random() * 44;
          S.anim(p, [{ transform: 'translate(0,0) scale(1.4)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) scale(.2)', opacity: 0 }], 420 + Math.random() * 240).then(rm(p));
        }
      },
      destroy: function () {
        if (dead) return; dead = true; ts.forEach(clearTimeout); ts = [];
        an.slice().forEach(function (a) { a.onfinish = a.oncancel = null; try { a.cancel(); } catch (e) { /* sudah tamat */ } });
        offs.forEach(function (f) { f(); }); if (b.parentNode) b.parentNode.removeChild(b);
      }
    };
    return S;
  }
  function rm(e) { return function () { if (e.parentNode) e.parentNode.removeChild(e); }; }
  /* kecilkan fon sehingga kandungan muat selebar elemen */
  function fit(e, max, min) {
    var s = max; e.style.fontSize = s + 'px';
    while (e.clientWidth && s > (min || 13) && e.scrollWidth > e.clientWidth + 1) { s -= 1; e.style.fontSize = s + 'px'; }
  }
  /* animasi pindah: rekod kedudukan, ubah DOM, luncur dari tempat lama */
  function flip(S, els, fn, ms) {
    var r = els.map(function (e) { return e.isConnected ? e.getBoundingClientRect() : null; });
    els.forEach(function (e) { if (e._mka) e._mka.cancel(); e.style.transform = ''; });
    fn();
    els.forEach(function (e, i) {
      if (!r[i] || !e.isConnected) return;
      var q = e.getBoundingClientRect(), dx = r[i].left - q.left, dy = r[i].top - q.top;
      if (Math.abs(dx) + Math.abs(dy) > 2) S.anim(e, [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(0,0)' }], ms || 230);
    });
  }
  /* seret (Pointer Events) dengan tap/klik/papan kekunci sebagai alternatif */
  function drag(S, e, o) {
    var id = null, sx = 0, sy = 0, mv = false, sup = false;
    e.classList.add('mk-dr');
    e.addEventListener('pointerdown', function (v) {
      sup = false; if (id !== null || (v.button && v.button > 0) || S.isBusy() || (o.can && !o.can())) return;
      id = v.pointerId; sx = v.clientX; sy = v.clientY; mv = false; try { e.setPointerCapture(id); } catch (x) { /* penunjuk sintetik */ }
    });
    e.addEventListener('pointermove', function (v) {
      if (v.pointerId !== id) return; var dx = v.clientX - sx, dy = v.clientY - sy;
      if (!mv) { if (dx * dx + dy * dy < 49) return; mv = true; sup = true; e.classList.add('mk-dragging'); sfx('select'); if (o.start) o.start(); }
      o.move(dx, dy, v.clientX, v.clientY);
    });
    function up(v) {
      if (v.pointerId !== id) return; id = null; if (!mv) return; mv = false; e.classList.remove('mk-dragging');
      o.drop(v.clientX, v.clientY, v.type === 'pointercancel');
    }
    e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up);
    e.addEventListener('click', function () { if (sup) { sup = false; return; } if (S.isBusy() || (o.can && !o.can())) return; o.tap(); });
  }
  function hit(list, x, y, pad) {
    var best = null, bd = 1e9; pad = pad || 0;
    list.forEach(function (e) {
      var r = e.getBoundingClientRect(); if (x < r.left - pad || x > r.right + pad || y < r.top - pad || y > r.bottom + pad) return;
      var d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)); if (d < bd) { bd = d; best = e; }
    });
    return best;
  }
  /* tray cip: bilangan lajur tetap dan tinggi tidak berubah apabila cip keluar */
  function cols(n) { return n <= 5 ? n : n <= 10 ? Math.ceil(n / 2) : 6; }
  function lay(tray, n) { tray.style.gridTemplateColumns = 'repeat(' + cols(n) + ',minmax(0,1fr))'; tray.style.minHeight = tray.offsetHeight + 'px'; }
  /* setiap cip ada petak tetap dalam tray: cip lain tidak beralih apabila satu diambil, jadi tap laju tidak tersasar */
  function seat(tray, o) { var n = tray._n || 1; o.e.style.gridArea = (Math.floor(o.ord / n) + 1) + ' / ' + (o.ord % n + 1); }
  function btn(act, label, icon, cls) { return el('button', { class: 'btn full mk-go ' + (cls || 'pri'), 'data-act': act, html: ico(icon) + '<span>' + label + '</span>' }); }
  /* tiga pilihan nilai; cb(value, button) */
  function optRow(S, ask, vals, cb) {
    return el('div', { class: 'mk-opts' }, vals.map(function (v) {
      var b = el('button', { class: 'mk-opt mk-c', 'data-opt': '1', 'data-val': v, html: M(v), onclick: function () { if (!S.isBusy()) cb(v, b); } }); return b;
    }));
  }
  function pickOpts(right, cands) {
    var o = [right]; cands.forEach(function (c) { if (o.length < 3 && c != null && !o.some(function (k) { return k === c || AH.equivExpr(k, c); })) o.push(c); }); return AH.shuffle(o);
  }
  /* cerita: kuantiti penting ditanda halus */
  function storyHTML(s) {
    return String(s).split('`').map(function (p, i) {
      return i % 2 ? '<span class="mk-key">' + M(p) + '</span>' : AH.esc(p).replace(/&#?\w+;|(RM\s?)?\d+(?:\.\d+)?/g, function (m) { return m[0] === '&' ? m : '<b class="mk-key">' + m + '</b>'; });
    }).join('');
  }
  function storyCard(s) { return el('div', { class: 'mk-story', html: storyHTML(s) }); }
  AH.mkUtil = { scope: scope, flip: flip, fit: fit };

  /* ---------- pad kod: slot + kekunci (dikongsi password dan builder) ---------- */
  function codePad(S, o) {
    var neg = false, dg = '', max = Math.max(3, String(Math.abs(o.answer)).length), cells = [], i;
    var slots = el('div', { class: 'mk-slots' + (max > 3 ? ' mk-long' : ''), 'aria-live': 'polite', 'data-slots': '1' });
    if (o.pre) slots.appendChild(el('span', { class: 'mk-unit', html: o.pre }));
    for (i = 0; i <= max; i++) { var c = el('span', { class: 'mk-slot' + (i ? '' : ' mk-sign') }); cells.push(c); slots.appendChild(c); }
    if (o.post) slots.appendChild(el('span', { class: 'mk-unit', html: o.post }));
    function draw() {
      cells[0].textContent = neg ? '−' : '';
      for (var j = 1; j <= max; j++) { cells[j].textContent = dg[j - 1] || ''; cells[j].classList.toggle('mk-cur', j - 1 === dg.length); cells[j].classList.toggle('mk-full', j - 1 < dg.length); }
      slots.setAttribute('data-value', (neg ? '-' : '') + dg);
    }
    function press(k) {
      if (S.isBusy()) return;
      if (k === 'enter') { if (!dg) { sfx('tap'); S.shake(slots, 4); return; } o.enter((neg ? -1 : 1) * +dg || 0); return; }
      if (k === 'del') { if (dg) dg = dg.slice(0, -1); else neg = false; }
      else if (k === 'neg') neg = !neg;
      else if (dg.length >= max) { S.shake(slots, 3); return; }
      else dg = dg === '0' ? k : dg + k;
      sfx('key'); draw(); if (o.key) o.key(k, dg);
    }
    var pad = el('div', { class: 'mk-pad' });
    [['1', '1'], ['2', '2'], ['3', '3'], ['del', ico('delete', '⌫'), 'Padam'], ['4', '4'], ['5', '5'], ['6', '6'], ['neg', '±', 'Tukar tanda'], ['7', '7'], ['8', '8'], ['9', '9'], ['enter', ico('unlock') + '<b>ENTER</b>', 'Hantar kod'], ['0', '0']].forEach(function (k) {
      pad.appendChild(el('button', { class: 'mk-key-b mk-k-' + k[0], 'data-k': k[0], 'aria-label': k[2] || k[0], html: k[1], onclick: function () { press(k[0]); } }));
    });
    S.on(document, 'keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || !S.b.isConnected || /INPUT|TEXTAREA/.test((e.target || {}).tagName || '')) return;
      var k = /^\d$/.test(e.key) ? e.key : e.key === 'Backspace' ? 'del' : e.key === '-' ? 'neg' : e.key === 'Enter' && (e.target || {}).tagName !== 'BUTTON' ? 'enter' : null;
      if (k && S.alive()) { e.preventDefault(); press(k); }
    });
    draw();
    return { slots: slots, pad: pad, clear: function () { dg = ''; neg = false; draw(); }, state: function (c2) { slots.classList.remove('mk-bad', 'mk-good'); if (c2) slots.classList.add(c2); } };
  }
  function unitParts(u) { u = u || ''; return /^RM$/i.test(u) ? { pre: 'RM' } : { post: AH.esc(u) }; }
  /* gantikan nilai salah ke dalam persamaan dan terangkan apa yang berlaku */
  function subDiag(eq, val) {
    try {
      var s = eq.split('='), v = firstVar(eq), o = {}; if (s.length !== 2 || !v) throw 0; o[v] = val;
      var a = AH.evalExpr(s[0], o), b = AH.evalExpr(s[1], o); if (!isFinite(a) || !isFinite(b)) throw 0;
      var h = 'Jika ' + T(v + ' = ' + val) + ', sebelah kiri jadi ' + T(num(a));
      if (!/[a-z]/i.test(s[1])) return h + ', bukan ' + T(s[1].trim()) + '.';
      if (!/[a-z]/i.test(s[0])) return 'Jika ' + T(v + ' = ' + val) + ', sebelah kanan jadi ' + T(num(b)) + ', bukan ' + T(s[0].trim()) + '.';
      return h + ' tetapi sebelah kanan jadi ' + T(num(b)) + '. Kedua-duanya mesti sama.';
    } catch (e) { return 'Kod ' + T(val) + ' tidak sepadan dengan ' + T(eq) + '. Kira semula langkah demi langkah.'; }
  }

  /* ==================== 1. PASSWORD ==================== */
  function dialSVG() {
    var t = '', i, a;
    for (i = 0; i < 40; i++) { a = i * 9; t += '<path d="M60 4v' + (i % 4 ? 4 : 8) + '" transform="rotate(' + a + ' 60 60)" class="' + (i % 4 ? 'mk-tka' : 'mk-tkb') + '"/>'; }
    function ring(r, w, n, cls) {
      var C = 2 * Math.PI * r, gap = 13, seg = C / n - gap / n;
      return '<g class="mk-ring ' + cls + '"><circle cx="60" cy="60" r="' + r + '" fill="none" stroke-width="' + w + '" stroke-dasharray="' + (C - gap) + ' ' + gap + '" stroke-dashoffset="' + (-gap / 2) + '" transform="rotate(-90 60 60)"/>' +
        '<circle cx="60" cy="60" r="' + r + '" fill="none" stroke-width="2" class="mk-rl" stroke-dasharray="3 ' + (seg / 3 - 3) + '"/></g>';
    }
    return '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="58" class="mk-dbg"/><g class="mk-ring mk-r0">' + t + '</g>' + ring(43, 9, 1, 'mk-r1') + ring(31, 8, 1, 'mk-r2') +
      '<path class="mk-ptr" d="M60 13l-5-9h10z"/><g class="mk-core"><circle cx="60" cy="60" r="20"/><path class="mk-spoke" d="M60 45v30M47 52.500l26 15M47 67.500l26-15"/><circle cx="60" cy="60" r="7" class="mk-hub"/></g></svg>';
  }
  X.password = {
    name: 'PASSWORD CRACKER', icon: 'lock', how: 'Kira nilai yang betul, masukkan sebagai kod akses, kemudian tekan ENTER.',
    mount: function (root, ch, ctx) {
      var S = scope(root, ctx, 'mk mk-pw'), giv = ch.given || null, rot = [0, 0, 0], n = 0;
      var v = giv ? '' : firstVar(ch.eq), up = unitParts(ch.unit);
      if (giv) S.b.classList.add('mk-hg');
      if (ch.story) { S.b.classList.add('mk-hs'); S.b.appendChild(storyCard(ch.story)); }
      var eqE = el('div', { class: 'mk-eq', html: M(ch.eq) });
      S.b.appendChild(el('div', { class: 'mk-screen' + (giv ? ' mk-inlg' : '') }, [eqE, giv ? el('div', { class: 'mk-given' }, Object.keys(giv).map(function (k) { return el('span', { class: 'mk-gv', html: M(k + ' = ' + giv[k]) }); })) : null]));
      var dial = el('div', { class: 'mk-dial', html: dialSVG() }), rings = dial.querySelectorAll('.mk-ring');
      var led = el('div', { class: 'mk-led' }, [el('i'), el('i'), el('i'), el('span', { text: 'TERKUNCI' })]);
      function turn(k) { rings.forEach(function (r, i) { r.style.transform = 'rotate(' + rot[i] + 'deg)'; }); if (k) S.anim(dial, [{ transform: 'scale(1)' }, { transform: 'scale(.97)' }, { transform: 'scale(1)' }], 110); }
      var pad = codePad(S, {
        answer: ch.answer, pre: (v ? M(v + ' =') : up.pre ? '' : '<span class="m">=</span>') + (up.pre ? ' RM' : ''), post: up.post,
        key: function (k, d) { n++; var q = k === 'del' ? -1 : 1; rot[n % 3] += q * (47 + (+k || 5) * 17); rot[(n + 1) % 3] -= q * 31; turn(1); led.className = 'mk-led mk-l' + Math.min(3, d.length); },
        enter: function (val) {
          S.busy(true);
          if (val === ch.answer) {
            sfx('unlock'); pad.state('mk-good'); led.className = 'mk-led mk-l3 mk-lok'; led.lastChild.textContent = 'TERBUKA';
            rot = rot.map(function (r) { return Math.round(r / 360) * 360 + 360; }); turn(); dial.classList.add('mk-open');
            S.after(950, S.finish); return;
          }
          pad.state('mk-bad'); dial.classList.add('mk-jam'); led.classList.add('mk-lbad'); led.lastChild.textContent = 'DITOLAK';
          rot = rot.map(function (r, i) { return r + (i % 2 ? 22 : -22); }); turn(); S.shake(dial); S.shake(pad.slots);
          S.wrong(giv ? evalDiag(val) : ch.eq.indexOf('=') < 0 ? 'Kod ' + T(val) + ' tidak sepadan dengan ' + T(ch.eq) + '. Baca semula arahan.' : subDiag(ch.eq, val));
          S.after(620, function () { pad.state(); pad.clear(); dial.classList.remove('mk-jam'); led.className = 'mk-led'; led.lastChild.textContent = 'TERKUNCI'; S.busy(false); });
        }
      });
      function evalDiag(val) {
        var ks = Object.keys(giv), g = ks.map(function (k) { return T(k + ' = ' + giv[k]); }).join(', '), hd = 'Bila ' + g + ', ' + T(ch.eq) + ' bukan ' + T(val) + '. ', bad = null;
        ks.forEach(function (k) {
          var m = new RegExp('(\\d+)' + k).exec(ch.eq); if (!m || bad) return;
          try { if (giv[k] >= 0 && AH.evalExpr(ch.eq.split(m[0]).join('(' + m[1] + giv[k] + ')'), giv) === val) bad = [m[1], k]; } catch (e) { /* abaikan */ }
        });
        if (bad) return hd + T(bad[0] + bad[1]) + ' bermaksud ' + T(bad[0] + ' * ' + bad[1]) + ', bukan nombor yang disusun sebelah-menyebelah.';
        if (val === -ch.answer) return hd + 'Semak semula tanda positif dan negatif.';
        var p = /(\d+)([a-z])/i.exec(ch.eq); return hd + (p ? 'Ingat, ' + T(p[0]) + ' bermaksud ' + T(p[1] + ' * ' + p[2]) + '. Darab dahulu, kemudian tambah atau tolak.' : 'Gantikan nilai itu dan kira semula.');
      }
      S.b.appendChild(el('div', { class: 'mk-vault mk-c' }, [dial, el('div', { class: 'mk-code' }, [el('div', { class: 'mk-lab', text: 'KOD AKSES' }), pad.slots, led])]));
      S.b.appendChild(pad.pad); fit(eqE, ch.story ? (giv ? 22 : 26) : giv ? 28 : 34, 16);
      return S;
    }
  };

  /* ==================== 2. MATCHER ==================== */
  X.matcher = {
    name: 'BLOCK MERGER', icon: 'blocks', how: 'Seret satu blok ke atas blok yang serupa, atau tap kedua-duanya, kemudian pilih hasil gabungan.',
    mount: function (root, ch, ctx) {
      var S = scope(root, ctx, 'mk mk-mt'), sel = null, bl = [], W, H = 252;
      var line = el('div', { class: 'mk-screen mk-line' }), ar = el('div', { class: 'mk-arena' }), dock = el('div', { class: 'mk-dock' });
      S.b.appendChild(line); S.b.appendChild(ar); S.b.appendChild(dock);
      W = ar.clientWidth || 328;
      function label(b) { return b.c === 0 ? '0' : (b.i && b.c > 0 ? '+' : '') + AH.termStr(b); }
      function drawLine() { line.innerHTML = '<div class="mk-eq">' + M(AH.termsStr(bl)) + '</div>'; fit(line.firstChild, 24, 13); line.setAttribute('data-expr', AH.termsStr(bl)); }
      function tip() { dock.innerHTML = ''; dock.appendChild(el('p', { class: 'mk-tip', text: sel ? 'Sekarang tap blok yang serupa dengannya.' : 'Cari dua blok serupa. Seret atau tap untuk mencantumkannya.' })); }
      function put(b, x, y, ms) {
        var o = b.x == null ? null : 'translate(' + b.x + 'px,' + b.y + 'px)'; b.x = x; b.y = y; var t = 'translate(' + x + 'px,' + y + 'px)';
        if (b.e._mka) b.e._mka.cancel(); b.e.style.transform = t; if (o && ms) return S.anim(b.e, [{ transform: o }, { transform: t }], ms); return Promise.resolve();
      }
      function home(b) { return put(b, b.hx, b.hy, 380); }
      function layout(anim) {
        var n = bl.length, cols = n < 3 ? n : n <= 4 ? 2 : 3, rows = Math.ceil(n / cols), cw = W / cols, rh = H / rows;
        bl.forEach(function (b, i) {
          var r = Math.floor(i / cols), k = i - r * cols, inRow = r === rows - 1 ? n - r * cols : cols, w = b.e.offsetWidth, h = b.e.offsetHeight;
          var jx = ((b.i * 37) % 17 - 8) * (cols === 3 ? 0.35 : 1.6), jy = ((b.i * 53) % 19 - 9) * (rows > 2 ? 0.5 : 1.1);
          b.hx = Math.max(4, Math.min(W - w - 4, (W - inRow * cw) / 2 + cw * (k + 0.5) - w / 2 + jx)); b.hy = Math.max(4, Math.min(H - h - 4, rh * (r + 0.5) - h / 2 + jy)); put(b, b.hx, b.hy, anim ? 420 : 0);
        });
      }
      function make(c, v, i) {
        var b = { c: c, v: v, i: i, x: null, y: 0 };
        b.e = el('button', { class: 'mk-blk', 'data-b': i, 'data-v': v, 'data-c': c, 'aria-label': 'Blok ' + label(b), html: '<span class="mk-fl mk-c">' + M(label(b)) + '</span>' });
        b.e.firstChild.style.animationDelay = -(i * 0.9) + 's'; ar.appendChild(b.e);
        var ox, oy;
        drag(S, b.e, {
          start: function () { pick(null); ox = b.x; oy = b.y; },
          move: function (dx, dy, x, y) { b.x = ox + dx; b.y = oy + dy; if (b.e._mka) b.e._mka.cancel(); b.e.style.transform = 'translate(' + b.x + 'px,' + b.y + 'px) scale(1.08)'; mark(over(b)); },
          drop: function (x, y, c2) { var t = over(b); mark(null); if (t && !c2) attempt(b, t); else home(b); },
          tap: function () { if (!sel) { sfx('select'); pick(b); } else if (sel === b) pick(null); else { var a = sel; pick(null); attempt(a, b); } }
        });
        return b;
      }
      function over(b) { var r = b.e.getBoundingClientRect(), e = hit(bl.filter(function (o) { return o !== b; }).map(function (o) { return o.e; }), r.left + r.width / 2, r.top + r.height / 2, 16); return e ? bl.filter(function (o) { return o.e === e; })[0] : null; }
      function mark(t) { bl.forEach(function (o) { o.e.classList.toggle('mk-over', o === t); }); }
      function pick(b) { sel = b; bl.forEach(function (o) { o.e.classList.toggle('mk-sel', o === b); }); tip(); }
      function why(a, b) {
        var s = T(AH.termStr(a)) + ' dan ' + T(AH.termStr(b)) + ' bukan sebutan serupa. ';
        if (!a.v || !b.v) return s + T(AH.termStr(a.v ? a : b)) + ' ada pemboleh ubah ' + T(a.v || b.v) + ', tetapi ' + T(AH.termStr(a.v ? b : a)) + ' ialah pemalar.';
        if (a.v.replace(/\^\d+/g, '') === b.v.replace(/\^\d+/g, '')) return s + 'Kuasa pemboleh ubahnya berbeza: ' + T(a.v) + ' dan ' + T(b.v) + '.';
        return s + 'Pemboleh ubahnya berbeza: ' + T(a.v) + ' dan ' + T(b.v) + '.';
      }
      async function attempt(a, b) {
        S.busy(true);
        var aw = a.e.offsetWidth, bw = b.e.offsetWidth, h = a.e.offsetHeight;
        if (a.v !== b.v) {
          var mx = (a.x + b.x) / 2, dir = a.hx <= b.hx ? -1 : 1; a.e.classList.add('mk-gl'); b.e.classList.add('mk-gl');
          await put(a, b.x + dir * (aw * 0.72), b.y, 160); sfx('hit'); S.spark(ar, b.x + bw / 2, b.y + h / 2, 'mk-sr', 10);
          put(a, Math.max(0, Math.min(W - aw, mx + dir * 130)), Math.max(0, a.y - 20), 220); await put(b, Math.max(0, Math.min(W - bw, b.x - dir * 34)), b.y + 10, 220);
          S.wrong(why(a, b)); home(a); await home(b); a.e.classList.remove('mk-gl'); b.e.classList.remove('mk-gl'); S.busy(false); return;
        }
        if (a.i > b.i) { var t = a; a = b; b = t; t = aw; aw = bw; bw = t; }
        bl.forEach(function (o) { o.e.classList.toggle('mk-dim', o !== a && o !== b); }); ar.classList.add('mk-fuse');
        var cy = H / 2 - h / 2 + 8; put(a, W / 2 - aw - 7, cy, 320); await put(b, W / 2 + 7, cy, 320); sfx('link');
        prompt(a, b, aw, cy);
      }
      function prompt(a, b, aw, cy) {
        var c = a.c + b.c, v = a.v, st = function (k, w) { return k === 0 ? '0' : AH.termStr({ c: k, v: w == null ? v : w }); }, ask = AH.termsStr([a, b]);
        var sq = v && (v.indexOf('^') < 0 && v.length === 1 ? v + '^2' : null), p = a.c * b.c;
        var cand = [c ? st(-c) : st(2 * Math.abs(a.c)), (a.c < 0 || b.c < 0) ? st(Math.abs(a.c) + Math.abs(b.c)) : null, sq && c ? st(c, sq) : null, Math.abs(p) < 100 ? st(p) : null, st(a.c - b.c), c === 0 ? st(1) : null, st(c + 1), st(c - 1), st(c + 2)];
        /* pastikan pengelirú berubah-ubah: ambil dua yang pertama selepas kocok separa */
        cand = cand.filter(Boolean); cand = AH.shuffle(cand.slice(0, 4)).concat(cand.slice(4));
        dock.innerHTML = ''; var q = el('div', { class: 'mk-ask', 'data-ask': ask, html: M(ask + ' = ?') }); ar.appendChild(q); S.pop(q);
        dock.appendChild(optRow(S, ask, pickOpts(st(c), cand), function (val, bt) { chosen(val, bt); })); S.busy(false);
        S.b.setAttribute('data-prompt', '1');
        async function chosen(val, bt) {
          S.busy(true); S.b.removeAttribute('data-prompt');
          if (val === st(c)) {
            bt.classList.add('mk-okb'); q.remove(); var cx = W / 2 - aw / 2; put(a, cx, cy, 200); await put(b, cx, cy, 200); sfx('merge'); S.spark(ar, W / 2, cy + 28, c ? '' : 'mk-spb', 16);
            b.e.remove(); bl.splice(bl.indexOf(b), 1); a.c = c; a.e.setAttribute('data-c', c); a.e.firstChild.innerHTML = M(label(a)); a.e.classList.add('mk-new'); await S.pop(a.e.firstChild, 1.35);
            if (!c) { dock.innerHTML = ''; dock.appendChild(el('p', { class: 'mk-tip', html: AH.rich('Jumlahnya ' + T('0') + ', jadi kedua-duanya saling menghapus.') })); await S.anim(a.e, [{ opacity: 1 }, { opacity: 0 }], 420); a.e.remove(); bl.splice(bl.indexOf(a), 1); }
            else a.e.classList.remove('mk-new');
            clear(); drawLine(); var left = {}, more = bl.some(function (o) { var k = left[o.v]; left[o.v] = 1; return k; });
            if (more) { layout(true); tip(); await S.wait(300); S.busy(false); } else assemble(); return;
          }
          bt.classList.add('mk-badb'); q.remove(); sfx('hit'); S.shake(a.e.firstChild); await S.shake(b.e.firstChild);
          S.wrong(diag(val)); clear(); home(a); await home(b); tip(); S.busy(false);
        }
        function diag(val) {
          var h2 = T(ask) + ' bukan ' + T(val) + '. ';
          if (sq && val.indexOf('^2') > 0) return h2 + 'Apabila menggabung sebutan serupa, pemboleh ubah kekal ' + T(v) + '. Hanya pekali berubah.';
          if (val === st(p) && val !== st(-c)) return h2 + (v ? 'Pekali' : 'Nombor') + ' itu didarab. Yang perlu dikira ialah ' + T(joinTerms([a.c, b.c])) + '.';
          if (a.c < 0 || b.c < 0) return h2 + 'Perhatikan tanda negatif semasa mengira ' + T(joinTerms([a.c, b.c])) + '.';
          return h2 + 'Kira ' + (v ? 'pekalinya' : 'nombornya') + ' sekali lagi: ' + T(joinTerms([a.c, b.c])) + '.';
        }
      }
      function clear() { ar.classList.remove('mk-fuse'); bl.forEach(function (o) { o.e.classList.remove('mk-dim'); }); }
      async function assemble() {
        dock.innerHTML = ''; dock.appendChild(el('p', { class: 'mk-tip mk-tok', text: 'Semua sebutan serupa sudah bercantum.' }));
        var tot = bl.reduce(function (s, b) { return s + b.e.offsetWidth; }, 0), x = (W - tot) / 2; await S.wait(120);
        bl.forEach(function (b) { put(b, x, H / 2 - 28, 360); x += b.e.offsetWidth; }); await S.wait(420);
        var f = el('div', { class: 'mk-final', html: M(AH.termsStr(bl)) }); bl.forEach(function (b) { S.anim(b.e, [{ opacity: 1 }, { opacity: 0 }], 160).then(rm(b.e)); b.e.style.opacity = 0; });
        ar.appendChild(f); fit(f, 38, 18); sfx('ok'); S.pop(f, 1.4); S.spark(ar, W / 2, H / 2, '', 18); await S.wait(850); S.finish();
      }
      ch.terms.forEach(function (t, i) { bl.push(make(t.c, t.v || '', i)); }); drawLine(); layout(false); tip();
      bl.forEach(function (b, i) { S.anim(b.e.firstChild, [{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 260, delay: i * 60, fill: 'backwards' }); });
      S.on(G, 'resize', function () { var w = ar.clientWidth; if (w && w !== W && !S.isBusy() && !S.b.hasAttribute('data-prompt')) { W = w; layout(false); } });
      return S;
    }
  };

  /* ==================== 3. BALANCE ==================== */
  var Z = Q.of(0);
  function side(x, k) { return { x: Q.of(x || 0), k: Q.of(k || 0) }; }
  function eqF(a, b) { return a.n === b.n && a.d === b.d; }
  function isN(a, n) { return a.d === 1 && a.n === n; }
  function coef(f, v) { if (!f.n) return ''; var s = f.n === 1 ? v : f.n === -1 ? '-' + v : f.n + v; return f.d === 1 ? s : s + '/' + f.d; }
  function sideStr(s, v) { var p = []; if (s.x.n) p.push(coef(s.x, v)); if (s.k.n) p.push(Q.str(s.k)); return p.length ? joinTerms(p) : '0'; }
  function eqStr(st, v) { return sideStr(st.L, v) + ' = ' + sideStr(st.R, v); }
  function normOp(o) { var s = String(o.op).replace(/[×x]/, '*').replace('÷', '/').replace(/[−–]/, '-'); return { op: s, n: Q.of(o.n), v: !!o.v }; }
  function opStr(o, v) { var n = o.v ? coef(o.n, v) : Q.str(o.n); return (o.op === '/' ? '÷' : o.op) + ' ' + par(n); }
  function apS(s, o) {
    if (o.op === '*') return { x: Q.mul(s.x, o.n), k: Q.mul(s.k, o.n) }; if (o.op === '/') return { x: Q.div(s.x, o.n), k: Q.div(s.k, o.n) };
    var f = o.op === '+' ? Q.add : Q.sub; return o.v ? { x: f(s.x, o.n), k: s.k } : { x: s.x, k: f(s.k, o.n) };
  }
  function apply(st, o) { return { L: apS(st.L, o), R: apS(st.R, o) }; }
  function nz(f) { return f.n ? 1 : 0; }
  function dist(s) { return Math.min(nz(s.L.k) + nz(s.R.x) + (s.L.x.n ? 0 : 9), nz(s.L.x) + nz(s.R.k) + (s.R.x.n ? 0 : 9)); }
  function frs(s) { return [s.L.x, s.L.k, s.R.x, s.R.k].filter(function (f) { return f.d !== 1; }).length; }
  function solved(s) { return dist(s) === 0 && (isN(s.L.x, 1) || isN(s.R.x, 1)); }
  function mag(s) { return [s.L.x, s.L.k, s.R.x, s.R.k].reduce(function (t, f) { return t + Math.abs(f.n) + (f.d - 1); }, 0); }
  function useful(st, o) {
    var nx = apply(st, o); if (solved(nx)) return 'ok';
    if (o.op === '+' || o.op === '-') return dist(nx) < dist(st) ? 'ok' : 'bad';
    var f0 = frs(st), f1 = frs(nx); if (f1 > f0) return f0 ? 'bad' : 'frac';
    if (f1 < f0) return 'ok'; if (mag(nx) < mag(st)) return 'ok';
    return Q.str(o.n) === '-1' && (dist(st) === 0) && (st.L.x.n < 0 || st.R.x.n < 0) ? 'ok' : 'bad';
  }
  /* laluan terpendek: senarai indeks ops, atau null */
  function plan(st, ops) {
    var q = [{ s: st, p: [] }], seen = {}, i = 0;
    while (i < q.length && i < 4000) {
      var c = q[i++]; if (solved(c.s)) return c.p; if (c.p.length > 6) continue;
      for (var j = 0; j < ops.length; j++) { if (useful(c.s, ops[j]) !== 'ok') continue; var nx = apply(c.s, ops[j]), key = eqStr(nx, 'x'); if (seen[key]) continue; seen[key] = 1; q.push({ s: nx, p: c.p.concat(j) }); }
    }
    return null;
  }
  function judge(st, o, ops) { var u = useful(st, o); return u === 'ok' && !plan(apply(st, o), ops) ? 'stuck' : u; }
  function initSt(ch) { return { L: side(ch.left.x, ch.left.k), R: side(ch.right.x, ch.right.k) }; }
  function parseEq(e) { /* '3x + 5 = 20' -> state (untuk penyelesai ujian) */
    var s = e.split('=').map(function (h) {
      var o = side(0, 0); h.replace(/\s+/g, '').replace(/-/g, '+-').split('+').filter(Boolean).forEach(function (t) { var m = /^(-?\d*)([a-z])(?:\/(\d+))?$/i.exec(t); if (m) o.x = Q.of((m[1] === '' ? '1' : m[1] === '-' ? '-1' : m[1]) + '/' + (m[3] || 1)); else o.k = Q.of(t); }); return o;
    }); return { L: s[0], R: s[1] };
  }
  X.balance = {
    name: 'BALANCE CORE', icon: 'balance', how: 'Pilih satu operasi untuk dikenakan pada kedua-dua belah neraca sehingga pemboleh ubah tinggal sendirian.',
    plan: function (ch, eq) { return plan(eq ? parseEq(eq) : initSt(ch), ch.ops.map(normOp)); },
    judge: function (ch, i, eq) { var o = ch.ops.map(normOp); return judge(eq ? parseEq(eq) : initSt(ch), o[i], o); },
    mount: function (root, ch, ctx) {
      var S = scope(root, ctx, 'mk mk-ba'), v = ch.v || 'x', st = initSt(ch), ops = ch.ops.map(normOp), HX = 0;
      var log = el('div', { class: 'mk-log', 'aria-live': 'polite' }), stage = el('div', { class: 'mk-stage' }), dock = el('div', { class: 'mk-dock2' });
      var cap = ['L', 'R'].map(function (k) { return el('div', { class: 'mk-cap', 'data-side': k }); });
      var tray = ['L', 'R'].map(function () { return el('div', { class: 'mk-tiles' }); });
      var pan = [0, 1].map(function (i) { return el('div', { class: 'mk-pan mk-p' + i }, [tray[i], el('div', { class: 'mk-plate' })]); });
      var beam = el('div', { class: 'mk-beam' }), led = el('div', { class: 'mk-bled', text: 'SEIMBANG' });
      stage.appendChild(el('div', { class: 'mk-caps' }, [cap[0], el('span', { class: 'mk-eqs', text: '=' }), cap[1]]));
      [pan[0], pan[1], beam, el('div', { class: 'mk-ful' }), led].forEach(function (e) { stage.appendChild(e); });
      S.b.appendChild(log); S.b.appendChild(stage); S.b.appendChild(dock);
      var cur = el('div', { class: 'mk-ll mk-lcur', html: '<span class="mk-pr">&gt;</span><i></i>' }); log.appendChild(cur);
      function logLine(eq, note, cls) {
        var l = el('div', { class: 'mk-ll ' + (cls || ''), html: '<span class="mk-pr">&gt;</span><span class="mk-lt">' + (cls === 'mk-note' ? AH.rich(eq) : M(eq)) + '</span>' + (note ? '<em>' + M(note) + '</em>' : '') });
        log.insertBefore(l, cur); log.classList.toggle('mk-noting', cls === 'mk-note'); log.scrollTop = 1e5; S.anim(l, [{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'none' }], 240); return l;
      }
      function dropNote() { log.classList.remove('mk-noting'); log.querySelectorAll('.mk-note').forEach(function (n) { n.remove(); }); }
      function tile(h, cls) { return el('span', { class: 'mk-tile ' + cls, html: h }); }
      function tiles(i, s) {
        var t = tray[i]; t.innerHTML = '';
        if (s.x.n) { var a = Math.abs(s.x.n), ng = s.x.n < 0 ? ' mk-ng' : ''; if (s.x.d === 1 && a <= 6) for (var j = 0; j < a; j++) t.appendChild(tile(M((ng ? '-' : '') + v), 'mk-tx' + ng)); else t.appendChild(tile(M(coef(s.x, v)), 'mk-tx mk-tw' + ng)); }
        if (s.k.n) t.appendChild(tile(M(Q.str(s.k)), 'mk-tk' + (s.k.n < 0 ? ' mk-ng' : '')));
        if (!s.x.n && !s.k.n) t.appendChild(tile(M('0'), 'mk-t0'));
      }
      function setCap(i, s) { cap[i].innerHTML = M(s); cap[i].setAttribute('data-expr', s); fit(cap[i], 24, 13); }
      function show() { [st.L, st.R].forEach(function (s, i) { setCap(i, sideStr(s, v)); tiles(i, s); }); S.b.setAttribute('data-eq', eqStr(st, v)); }
      function tilt(d) {
        beam.style.transform = 'rotate(' + d + 'deg)'; HX = (stage.clientWidth || 328) / 4; var y = Math.sin(d * Math.PI / 180) * HX;
        pan[0].style.transform = 'translateY(' + -y + 'px)'; pan[1].style.transform = 'translateY(' + y + 'px)'; stage.classList.toggle('mk-off', !!d); led.textContent = d ? 'SENGET' : 'SEIMBANG';
      }
      /* ungkapan selepas operasi ditulis, sebelum dipermudah */
      function pend(s, o) {
        var a = sideStr(s, v), n = o.v ? coef(o.n, v) : Q.str(o.n), two = s.x.n && s.k.n;
        if (o.op === '+' || o.op === '-') return a + ' ' + o.op + ' ' + par(n);
        if (o.op === '/') return (two ? '(' + a + ')' : a) + (/\/|^$/.test(a) ? ' / ' : '/') + par(n);
        return (two ? '(' + a + ')' : a) + ' * ' + par(n);
      }
      function heavier(o, i) { /* arah senget: belah i berubah dahulu */
        var up = o.op === '+' ? o.n.n > 0 : o.op === '-' ? o.n.n < 0 : o.op === '*'; return (up ? 1 : -1) * (i ? 1 : -1) * 8;
      }
      async function fly(o, from, i) {
        var r = stage.getBoundingClientRect(), a = from.getBoundingClientRect(), p = tray[i].getBoundingClientRect(), c = el('div', { class: 'mk-chip', html: M(opStr(o, v)) }); stage.appendChild(c);
        var x0 = a.left + a.width / 2 - r.left, y0 = a.top - r.top, x1 = p.left + p.width / 2 - r.left, y1 = p.top + p.height / 2 - r.top;
        await S.anim(c, [{ transform: 'translate(' + x0 + 'px,' + y0 + 'px) translate(-50%,-50%) scale(1)' }, { transform: 'translate(' + (x0 + x1) / 2 + 'px,' + (Math.min(y0, y1) - 26) + 'px) translate(-50%,-50%) scale(1.15)', offset: 0.55 }, { transform: 'translate(' + x1 + 'px,' + y1 + 'px) translate(-50%,-50%) scale(.95)' }], 340); c.remove(); sfx('op');
      }
      function drawOps() {
        dock.innerHTML = ''; S.b.removeAttribute('data-prompt');
        dock.appendChild(el('div', { class: 'mk-ops' + (ops.length === 4 ? ' mk-op4' : '') }, ops.map(function (o, i) { var b = el('button', { class: 'mk-op mk-c', 'data-op': i, html: M(opStr(o, v)), 'aria-label': 'Kenakan ' + opStr(o, v) + ' pada kedua-dua belah', onclick: function () { if (!S.isBusy()) run(o, b); } }); return b; })));
      }
      async function run(o, b) {
        S.busy(true); dropNote(); sfx('select'); b.classList.add('mk-on'); var j = judge(st, o, ops), nx = apply(st, o), add = o.op === '+' || o.op === '-';
        await fly(o, b, 0); setCap(0, pend(st.L, o)); tray[0].appendChild(tile(M(opStr(o, v)), 'mk-tc')); tilt(heavier(o, 0)); await S.wait(330);
        await fly(o, b, 1); setCap(1, pend(st.R, o)); tray[1].appendChild(tile(M(opStr(o, v)), 'mk-tc')); tilt(0); await S.wait(360);
        if (j !== 'ok') {
          setCap(0, sideStr(nx.L, v)); setCap(1, sideStr(nx.R, v)); tiles(0, nx.L); tiles(1, nx.R); await S.wait(650);
          var e = T(eqStr(nx, v)), msg;
          if (j === 'bad') {
            if (add && dist(st) === 0) msg = 'Neraca masih seimbang, tetapi persamaan jadi ' + e + '. ' + T(coef(st.L.x.n ? st.L.x : st.R.x, v)) + ' tadi sudah bersendirian. Sekarang fikirkan pekalinya.';
            else if (add) msg = 'Neraca masih seimbang, tetapi persamaan jadi ' + e + '. ' + (o.v ? 'Pemboleh ubah belum hilang dari mana-mana belah.' : 'Pemboleh ubah masih belum bersendirian.');
            else msg = 'Neraca masih seimbang, tetapi ' + e + ' lebih rumit daripada ' + T(eqStr(st, v)) + '.';
            S.wrong(msg); logLine('Operasi dibatalkan. Persamaan kembali asal.', '', 'mk-note');
          } else if (j === 'frac') logLine('Sah, tetapi jadi pecahan: ' + e + '. Cuba operasi lain dahulu.', '', 'mk-note');
          else logLine('Sah, tetapi butang yang ada tidak dapat menamatkan ' + e + '. Cuba yang lain.', '', 'mk-note');
          sfx('drop'); show(); tray.forEach(function (t) { S.pop(t, 0.85); }); b.classList.remove('mk-on'); await S.wait(250); S.busy(false); return;
        }
        ask(o, nx, add);
      }
      function ask(o, nx, add) {
        /* belah yang perlu dikira: bukan belah yang sebutannya terus hilang */
        var i;
        if (add) { var gone = function (s) { return !(o.v ? s.x : s.k).n; }; i = gone(nx.R) && !gone(nx.L) ? 0 : 1; if (gone(nx.R) && gone(nx.L)) i = 1; }
        else i = st.L.x.n && st.L.k.n ? 0 : st.R.x.n && st.R.k.n ? 1 : st.R.x.n ? 0 : 1;
        var s = i ? st.R : st.L, r = i ? nx.R : nx.L, q = pend(s, o), right = sideStr(r, v), one = Q.of(1), c = [], f = function (x, k) { return sideStr({ x: x, k: k }, v); };
        setCap(1 - i, sideStr(i ? nx.L : nx.R, v)); tiles(1 - i, i ? nx.L : nx.R);
        if (add) {
          var inv = apS(s, { op: o.op === '+' ? '-' : '+', n: o.n, v: o.v }); c.push(f(inv.x, inv.k));
          if (o.v) { c.push(f(Q.mul(r.x, Q.of(-1)), r.k)); if (!s.k.n) c.push(Q.str(r.x)); else c.push(f(s.x, Q.sub(s.k, o.n))); c.push(f(Q.add(r.x, one), r.k), f(Q.sub(r.x, one), r.k)); }
          else { if (r.k.n) c.push(f(r.x, Q.mul(r.k, Q.of(-1)))); c.push(f(r.x, Q.sub(r.k, one)), f(r.x, Q.add(r.k, one)), f(r.x, Q.add(r.k, Q.of(2)))); }
        } else if (s.x.n && s.k.n) c.push(f(r.x, s.k), f(s.x, r.k), f(r.x, Q.mul(r.k, Q.of(-1))), f(r.x, Q.add(r.k, one)));
        else {
          var key = s.x.n ? 'x' : 'k', mk = function (z) { return key === 'x' ? f(z, Z) : f(Z, z); }, sm = o.op === '/' ? Q.sub(s[key], o.n) : Q.add(s[key], o.n);
          c.push(mk(sm)); if (r[key].n) c.push(mk(Q.mul(r[key], Q.of(-1)))); c.push(mk(Q.add(r[key], one)), mk(Q.sub(r[key], one)), mk(Q.add(r[key], Q.of(2))));
        }
        c = c.filter(function (z) { return z.indexOf('/') < 0 || right.indexOf('/') >= 0; }); c = AH.shuffle(c.slice(0, 3)).concat(c.slice(3));
        dock.innerHTML = ''; cap[i].classList.add('mk-hot');
        dock.appendChild(el('div', { class: 'mk-ask', 'data-ask': q, html: '<small>Sebelah ' + (i ? 'kanan' : 'kiri') + '</small>' + M(q + ' = ?') }));
        dock.appendChild(optRow(S, q, pickOpts(right, c), async function (val, bt) {
          S.busy(true);
          if (val !== right) {
            bt.classList.add('mk-badb'); S.shake(cap[i]); bt.disabled = true;
            S.wrong(T(q) + ' bukan ' + T(val) + '. ' + (s.x.n && s.k.n && !add ? 'Setiap sebutan di sebelah itu mesti ' + (o.op === '/' ? 'dibahagi' : 'didarab') + ' dengan ' + T(Q.str(o.n)) + '.' : o.v ? 'Kira pekali ' + T(v) + ' sahaja dan perhatikan tandanya.' : /-/.test(q.replace(/^-/, '')) || s.k.n < 0 ? 'Perhatikan tanda semasa mengira.' : 'Kira sekali lagi.')); await S.wait(350); S.busy(false); return;
          }
          bt.classList.add('mk-okb'); sfx('ok'); cap[i].classList.remove('mk-hot'); st = nx; show(); tray.forEach(function (t) { S.pop(t, 0.8); }); logLine(eqStr(st, v), opStr(o, v)); await S.wait(380);
          if (solved(st)) return done(); drawOps(); S.busy(false);
        }));
        S.b.setAttribute('data-prompt', '1'); S.busy(false);
      }
      async function done() {
        dock.innerHTML = ''; var k = isN(st.L.x, 1) && !st.L.k.n ? st.R.k : st.L.k, f = el('div', { class: 'mk-final mk-inl', html: M(v + ' = ' + Q.str(k)) }); dock.appendChild(f);
        S.pop(f, 1.5); stage.classList.add('mk-win'); sfx('unlock'); S.spark(stage, (stage.clientWidth || 328) / 2, 120, '', 18); await S.wait(950); S.finish();
      }
      logLine(eqStr(st, v)); show(); tilt(0); drawOps();
      return S;
    }
  };

  /* ==================== 4. SEQUENCE ==================== */
  X.sequence = {
    name: 'CODE SEQUENCE', icon: 'list', how: 'Tap kad arahan mengikut urutan yang betul (atau seret ke barisnya), kemudian tekan RUN.',
    mount: function (root, ch, ctx) {
      var S = scope(root, ctx, 'mk mk-sq'), n = ch.steps.length, slots = [], okN = 0;
      var start = el('div', { class: 'mk-sl0', html: '<span class="mk-ln">00</span>' + M(ch.start) }), pipe = el('div', { class: 'mk-pipe' }, start), tray = el('div', { class: 'mk-tray2' }), go = btn('run', 'RUN', 'play');
      function lift(c) { return function (dx, dy) { c.e.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.03)'; }; }
      for (var i = 0; i < n; i++) (function (i) {
        var s = { i: i, card: null, m: el('div', { class: 'mk-sm' }) }; s.h = el('div', { class: 'mk-sh' });
        s.e = el('div', { class: 'mk-sl', 'data-slot': i }, [el('span', { class: 'mk-ln', text: '0' + (i + 1) }), el('div', { class: 'mk-sb' }, [s.h, s.m]), el('span', { class: 'mk-st', 'aria-hidden': 'true' })]); slots.push(s); pipe.appendChild(s.e);
      })(i);
      var cards = ch.steps.map(function (s, k) { return { k: k, t: s.t, m: s.m }; }); if (ch.decoy) cards.push({ k: 'd', t: ch.decoy.t, m: null });
      cards.forEach(function (c) { c.slot = null; c.e = el('button', { class: 'mk-card', 'data-card': c.k, html: '<span class="mk-cd mk-c"><span>' + AH.rich(c.t) + '</span></span>' });
        var mv = lift(c), all = function () { return slots.slice(okN).map(function (s) { return s.e; }); };
        drag(S, c.e, {
          can: function () { return !c.slot || c.slot.i >= okN; },
          move: function (dx, dy, x, y) { mv(dx, dy); var t = hit(all(), x, y, 6); slots.forEach(function (s) { s.e.classList.toggle('mk-over', s.e === t); }); },
          drop: function (x, y, no) { var t = no ? null : hit(all(), x, y, 10); slots.forEach(function (s) { s.e.classList.remove('mk-over'); }); var s = t && slots.filter(function (q) { return q.e === t; })[0]; move(function () { if (s) set(c, s); else if (!no && c.slot) set(c, null); }); },
          tap: function () { move(function () { if (c.slot) set(c, null); else { var s = slots.filter(function (q) { return !q.card; })[0]; if (s) set(c, s); } }); }
        }); });
      function set(c, s) { var from = c.slot, o = s && s.card; if (from) from.card = null; c.slot = null; if (o && o !== c) { o.slot = from || null; if (from) { from.card = o; from.h.appendChild(o.e); } else tray.appendChild(o.e); } if (s) { s.card = c; c.slot = s; s.h.appendChild(c.e); } else tray.appendChild(c.e); }
      function move(fn) { sfx('drop'); flip(S, cards.map(function (c) { return c.e; }), function () { fn(); upd(); }); }
      function upd() { slots.forEach(function (s, i) { s.e.classList.toggle('mk-has', !!s.card); s.e.classList.toggle('mk-nx', !s.card && slots.filter(function (q) { return !q.card; })[0] === s); s.e.classList.toggle('mk-okl', i < okN); }); go.disabled = !slots.every(function (s) { return s.card; }); tray.classList.toggle('mk-empty', !tray.children.length); }
      go.addEventListener('click', async function () {
        if (S.isBusy() || go.disabled) return; S.busy(true); go.classList.add('mk-running'); var i;
        for (i = 0; i < n; i++) {
          var s = slots[i], c = s.card; if (i < okN) continue; s.e.classList.add('mk-exe'); sfx('type'); await S.wait(300); s.e.classList.remove('mk-exe');
          if (c.t !== ch.steps[i].t) { await bad(i, s, c); return; }
          okN = i + 1; s.m.innerHTML = M(ch.steps[i].m); s.e.classList.add('mk-okl'); sfx('ok'); S.anim(s.m, [{ opacity: 0, transform: 'translateX(-12px)' }, { opacity: 1, transform: 'none' }], 240); await S.wait(260);
        }
        go.innerHTML = ico('check') + '<span>PROGRAM SELESAI</span>'; pipe.classList.add('mk-win'); await S.wait(650); S.finish();
      });
      async function bad(i, s, c) {
        s.e.classList.add('mk-err'); sfx('hit'); var pm = i ? ch.steps[i - 1].m : ch.start, a = 'Baris 0' + (i + 1) + ' gagal. ';
        S.wrong(c.k === 'd' ? a + 'Langkah "' + c.t + '" tidak diperlukan dalam penyelesaian ini.' : a + 'Persamaan semasa ialah ' + T(pm) + '. Langkah "' + c.t + '" belum sesuai di sini.');
        await S.shake(s.e, 9); await S.wait(420); s.e.classList.remove('mk-err');
        move(function () { slots.slice(i).forEach(function (q) { if (q.card) set(q.card, null); }); }); go.classList.remove('mk-running'); await S.wait(240); S.busy(false);
      }
      AH.shuffle(cards).forEach(function (c) { tray.appendChild(c.e); });
      [pipe, tray, go].forEach(function (e) { S.b.appendChild(e); }); upd();
      return S;
    }
  };

  /* ==================== 5. SCANNER ==================== */
  X.scanner = {
    name: 'PACKET SCANNER', icon: 'scan', how: 'Tap paket data yang diminta untuk menguncinya, kemudian tekan SCAN.',
    mount: function (root, ch, ctx) {
      var S = scope(root, ctx, 'mk mk-sc'), rd = 0, lock = {}, pk = [];
      var dots = el('div', { class: 'mk-rd' }), ask = el('div', { class: 'mk-rask' }), belt = el('div', { class: 'mk-belt' }), row = el('div', { class: 'mk-pks' }), beam = el('div', { class: 'mk-sbeam' }), go = btn('scan', 'SCAN', 'scan', 'blu');
      belt.appendChild(el('div', { class: 'mk-rail' })); belt.appendChild(row); belt.appendChild(beam);
      ch.tokens.forEach(function (t, i) {
        if (t.op) { row.appendChild(el('span', { class: 'mk-pop', html: M(t.t) })); pk.push(null); return; }
        var b = el('button', { class: 'mk-pk', 'data-tok': i, 'aria-pressed': 'false', html: '<span class="mk-pb mk-c">' + M(t.t) + '</span><span class="mk-ret" aria-hidden="true"><i></i><i></i><i></i><i></i></span>', onclick: function () { if (!S.isBusy()) tog(i); } }); b.style.animationDelay = -(i * 0.7) + 's'; row.appendChild(b); pk.push(b);
      });
      function tog(i, v) { v = v == null ? !lock[i] : v; if (v) lock[i] = 1; else delete lock[i]; pk[i].classList.toggle('mk-lkd', v); pk[i].setAttribute('aria-pressed', v); if (S.alive() && !S.isBusy()) sfx(v ? 'select' : 'tap'); upd(); }
      function upd() { var n = Object.keys(lock).length; go.disabled = !n; go.lastChild.textContent = n ? 'SCAN ' + n + ' PAKET' : 'KUNCI PAKET DAHULU'; }
      function draw() {
        S.b.setAttribute('data-round', rd); dots.innerHTML = '<span>IMBASAN ' + (rd + 1) + '/' + ch.rounds.length + '</span>' + ch.rounds.map(function (_, i) { return '<i class="' + (i < rd ? 'mk-dn' : i === rd ? 'mk-at' : '') + '"></i>'; }).join('');
        ask.innerHTML = AH.rich(ch.rounds[rd].ask); S.anim(ask, [{ opacity: 0, transform: 'translateX(14px)' }, { opacity: 1, transform: 'none' }], 260);
      }
      function kind(i) {
        var t = ch.tokens[i].t.replace(/\s/g, ''), nx = ch.tokens[i + 1], v = firstVar(t), name = T(t);
        if (!v) return nx && !nx.op && /^[a-z(]/i.test(nx.t) ? name + ' ialah nombor yang mendarab ' + T(nx.t) : name + ' ialah nombor tanpa pemboleh ubah';
        if (/^-?[a-z]$/i.test(t)) return name + ' ialah huruf yang mewakili suatu nilai';
        return name + ' ialah sebutan dengan pemboleh ubah ' + T(t.replace(/^[-+]?[\d./]*/, ''));
      }
      go.addEventListener('click', async function () {
        if (S.isBusy() || go.disabled) return; S.busy(true); sfx('scan'); belt.classList.add('mk-scan');
        var hs = ch.rounds[rd].hit, W = belt.clientWidth || 328, L = belt.getBoundingClientRect().left, ks = Object.keys(lock).map(Number), extra = ks.filter(function (k) { return hs.indexOf(k) < 0; }), miss = hs.filter(function (k) { return !lock[k]; });
        ks.forEach(function (k) { var r = pk[k].getBoundingClientRect(); S.after((AH.reduced() ? 0 : 620) * (r.left + r.width / 2 - L) / W, function () { pk[k].classList.add(extra.indexOf(k) < 0 ? 'mk-yes' : 'mk-no'); }); });
        S.anim(beam, [{ transform: 'translateX(-20px)', opacity: 1 }, { transform: 'translateX(' + W + 'px)', opacity: 1 }], { duration: 640, easing: 'linear' }); await S.wait(760); belt.classList.remove('mk-scan');
        if (extra.length || miss.length) {
          sfx('hit'); extra.forEach(function (k) { S.shake(pk[k].firstChild); });
          S.wrong(extra.length ? kind(extra[0]) + ', jadi bukan sasaran imbasan ini.' + (extra.length > 1 ? ' Ada ' + extra.length + ' paket terlebih kunci.' : '') : 'Paket yang dikunci betul, tetapi masih ada ' + miss.length + ' lagi yang belum dikunci.'); await S.wait(480);
          extra.forEach(function (k) { tog(k, false); }); ks.forEach(function (k) { pk[k].classList.remove('mk-yes', 'mk-no'); }); S.busy(false); return;
        }
        sfx('ok'); ks.forEach(function (k) { S.pop(pk[k].firstChild, 1.25); }); await S.wait(520); rd++;
        if (rd >= ch.rounds.length) { dots.querySelectorAll('i').forEach(function (d) { d.className = 'mk-dn'; }); belt.classList.add('mk-win'); go.lastChild.textContent = 'IMBASAN LENGKAP'; await S.wait(450); S.finish(); return; }
        ks.forEach(function (k) { tog(k, false); pk[k].classList.remove('mk-yes'); }); draw(); S.busy(false);
      });
      S.b.appendChild(el('div', { class: 'mk-rhead' }, [dots, ask])); S.b.appendChild(belt); S.b.appendChild(go); draw(); upd();
      return S;
    }
  };

  /* ==================== 6. GRID ==================== */
  X.grid = {
    name: 'GRID MAPPER', icon: 'grid', how: 'Panjang darab lebar memberi luas. Letakkan cip pada petak kosong, kemudian tekan CHECK.',
    mount: function (root, ch, ctx) {
      var S = scope(root, ctx, 'mk mk-gr'), fac = ch.mode === 'factor', R = ch.cells.length, C = ch.cells[0].length, sel = null, slots = [], W = function (s) { return /[a-z]/i.test(s) ? 1.65 : 1; };
      /* saiz petak: lajur/baris pemboleh ubah lebih panjang daripada pemalar */
      var map = el('div', { class: 'mk-map' + (R > 1 ? ' mk-two' : '') }), cw = [], rh = [], i, j;
      for (j = 0; j < C; j++) cw.push(fac ? W(ch.cells[0][j]) : W(ch.col[j])); for (i = 0; i < R; i++) rh.push(R < 2 ? 1 : fac ? W(ch.cells[i][C - 1]) : W(ch.row[i]));
      if (cw[0] === cw[1]) cw[0] *= 1.25; if (R > 1 && rh[0] === rh[1]) rh[0] *= 1.2;
      map.style.gridTemplateColumns = '66px ' + cw.map(function (w) { return 'minmax(0,' + w + 'fr)'; }).join(' '); map.style.gridTemplateRows = '52px ' + rh.map(function (h) { return (R > 1 ? 58 * Math.min(h, 1.25) : 104) + 'px'; }).join(' ');
      map.appendChild(el('div', { class: 'mk-corner', html: '<span class="m">×</span>' }));
      function cell(kind, i, j, txt) {
        var cls = 'mk-g mk-g-' + kind; if (txt != null) return el('div', { class: cls + ' mk-fix', html: M(txt) });
        var s = { kind: kind, i: i, j: j, chip: null }; s.e = el('div', { class: cls + ' mk-hole', role: 'button', tabindex: '0', 'data-cell': kind + (kind === 'cell' ? i + '-' + j : kind === 'row' ? i : j), 'aria-label': 'Petak kosong', onclick: function () { if (S.isBusy()) return; if (!s.chip && sel) { var c = sel; pick(null); move(function () { set(c, s); }); } }, onkeydown: function (e) { if (e.key === 'Enter' && e.target === s.e) s.e.click(); } });
        slots.push(s); return s.e;
      }
      for (j = 0; j < C; j++) map.appendChild(cell('col', 0, j, fac ? null : ch.col[j]));
      for (i = 0; i < R; i++) { map.appendChild(cell('row', i, 0, fac ? null : ch.row[i])); for (j = 0; j < C; j++) map.appendChild(cell('cell', i, j, fac ? ch.cells[i][j] : null)); }
      var tray = el('div', { class: 'mk-tray' }), foot = el('div', { class: 'mk-foot' }), go = btn('check', 'CHECK', 'check'); foot.appendChild(go);
      var chips = ch.tray.map(function (t, k) { return { k: k, t: String(t), slot: null, e: el('button', { class: 'mk-cp', 'data-chip': k, 'data-val': t, html: '<span class="mk-cpi mk-c">' + M(t) + '</span>' }) }; });
      function el2() { return slots.map(function (s) { return s.e; }); }
      chips.forEach(function (c) {
        drag(S, c.e, {
          start: function () { pick(null); },
          move: function (dx, dy, x, y) { c.e.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.08)'; var t = hit(el2(), x, y, 8); slots.forEach(function (s) { s.e.classList.toggle('mk-over', s.e === t); }); },
          drop: function (x, y, no) { var t = no ? null : hit(el2(), x, y, 14), s = t && slots.filter(function (q) { return q.e === t; })[0]; slots.forEach(function (q) { q.e.classList.remove('mk-over'); }); move(function () { if (s) set(c, s); else if (!no) set(c, null); }); },
          tap: function () { if (c.slot) { var d = sel, s = c.slot; pick(null); move(function () { if (d) set(d, s); else set(c, null); }); } else { sfx('select'); pick(sel === c ? null : c); } }
        });
      });
      function pick(c) { sel = c; chips.forEach(function (o) { o.e.classList.toggle('mk-sel', o === c); }); map.classList.toggle('mk-aim', !!c); }
      function set(c, s) { var from = c.slot, o = s && s.chip; if (o === c) return; if (from) from.chip = null; c.slot = null; if (o) { o.slot = from || null; if (from) { from.chip = o; from.e.appendChild(o.e); } else home(o); } if (s) { s.chip = c; c.slot = s; s.e.appendChild(c.e); } else home(c); }
      function home(c) { seat(tray, c); tray.appendChild(c.e); }
      function move(fn) { sfx('drop'); flip(S, chips.map(function (c) { return c.e; }), function () { fn(); upd(); }); }
      function upd() { slots.forEach(function (s) { s.e.classList.toggle('mk-has', !!s.chip); }); go.disabled = !slots.every(function (s) { return s.chip; }); }
      function val(kind, i, j) { return slots.filter(function (s) { return s.kind === kind && s.i === i && s.j === j; })[0]; }
      function mul(a, b) { return par(a) + ' * ' + par(b); }
      go.addEventListener('click', async function () {
        if (S.isBusy() || go.disabled) return; S.busy(true); sfx('scan'); var bad = [], msg = '', r = [], c = [], i, j, eq = AH.equivExpr;
        if (!fac) slots.forEach(function (s) {
          var a = ch.row[s.i], b = ch.col[s.j], want = ch.cells[s.i][s.j], g = s.chip.t; if (eq(g, want)) return; bad.push(s); if (msg) return;
          msg = 'Petak ' + T(mul(a, b)) + ' bukan ' + T(g) + '. ' + (eq(g, '-(' + want + ')') ? 'Semak tanda apabila mendarab.' : eq(g, par(a) + '+' + par(b)) ? 'Luas ialah hasil darab, bukan hasil tambah.' : /[a-z]/i.test(want) && !/[a-z]/i.test(g) ? 'Pemboleh ubah tidak boleh hilang apabila mendarab.' : 'Darabkan nombor di tepi dengan nombor di atas, kemudian semak pemboleh ubahnya.');
        });
        else {
          for (i = 0; i < R; i++) r.push(val('row', i, 0).chip.t); for (j = 0; j < C; j++) c.push(val('col', 0, j).chip.t);
          var direct = true, swap = R > 1; for (i = 0; i < R; i++) for (j = 0; j < C; j++) {
            if (!eq(mul(r[i], c[j]), ch.cells[i][j])) { direct = false; [val('row', i, 0), val('col', 0, j)].forEach(function (s) { if (bad.indexOf(s) < 0) bad.push(s); }); if (!msg) msg = T(mul(r[i], c[j])) + ' tidak menghasilkan petak ' + T(ch.cells[i][j]) + '. Cari faktor yang sepadan dengan petak itu.'; }
            if (swap && !eq(mul(r[i], c[j]), ch.cells[j][i])) swap = false;
          }
          if (direct || swap) bad = [];
          if (direct && R === 1 && !eq(r[0], ch.row[0]) && !eq('-(' + r[0] + ')', ch.row[0])) { bad = slots.slice(); msg = 'Hasil darabnya betul, tetapi belum FSTB. ' + T(joinTerms(c)) + ' masih ada faktor sepunya yang boleh dikeluarkan.'; }
          else if (!bad.length && swap && !direct) msg = '';
          else if (bad.length && R === 1 && eq(r[0], ch.row[0])) bad = bad.filter(function (s) { return s.kind === 'col'; });
        }
        await S.wait(220);
        if (bad.length) {
          sfx('hit'); bad.forEach(function (s) { s.e.classList.add('mk-err'); S.shake(s.e, 5); }); S.wrong(msg); await S.wait(560); bad.forEach(function (s) { s.e.classList.remove('mk-err'); });
          move(function () { bad.forEach(function (s) { if (s.chip) set(s.chip, null); }); }); await S.wait(240); S.busy(false); return;
        }
        var fx = function (a) { return a.length > 1 ? '(' + joinTerms(a) + ')' : par(a[0]); }, lhs = fac ? ch.result : (R > 1 ? fx(ch.row) : ch.row[0][0] === '-' && ch.row[0].length < 4 ? ch.row[0] : fx(ch.row)) + '(' + joinTerms(ch.col) + ')';
        var cl = map.querySelectorAll('.mk-g-cell'); for (i = 0; i < cl.length; i++) { cl[i].classList.add('mk-lit'); sfx('key'); await S.wait(110); }
        var f = el('div', { class: 'mk-final mk-inl', html: M(fac ? lhs : ch.result) }), top = el('div', { class: 'mk-fsub', html: M(fac ? joinTerms([].concat.apply([], ch.cells)) : lhs) + '<span>=</span>' });
        tray.classList.add('mk-gone'); foot.innerHTML = ''; foot.appendChild(top); foot.appendChild(f); fit(top, 17, 13); fit(f, 30, 16); S.pop(f, 1.4); sfx('ok'); await S.wait(950); S.finish();
      });
      tray._n = cols(chips.length); AH.shuffle(chips).forEach(function (c, k) { c.ord = k; home(c); });
      [map, tray, foot].forEach(function (e) { S.b.appendChild(e); }); lay(tray, chips.length); chips.forEach(function (c) { fit(c.e.firstChild, 21, 13); }); upd(); map.querySelectorAll('.mk-fix').forEach(function (e) { fit(e, e.classList.contains('mk-g-cell') ? 24 : 21, 13); });
      return S;
    }
  };

  /* ==================== 7. BUILDER ==================== */
  X.builder = {
    name: 'CODE BUILDER', icon: 'build', how: 'Tap token untuk menyusun kod daripada cerita. Tap token dalam baris kod untuk mengeluarkannya, kemudian COMPILE.',
    mount: function (root, ch, ctx) {
      var S = scope(root, ctx, 'mk mk-bu'), seq = [], cur = 0, gap = 0, isEq = ch.answer.indexOf('=') >= 0;
      var ed = el('div', { class: 'mk-ed', 'data-line': '1' }), caret = el('span', { class: 'mk-caret', 'aria-hidden': 'true' }), ph = el('span', { class: 'mk-ph', text: isEq ? 'bina persamaan di sini' : 'bina ungkapan di sini' }), tray = el('div', { class: 'mk-tray' }), go = btn('compile', 'COMPILE', 'build');
      var frame = el('div', { class: 'mk-edf mk-c' }, [el('div', { class: 'mk-lab', text: isEq ? 'persamaan.alg' : 'ungkapan.alg' }), ed]);
      var tk = ch.tray.map(function (t, i) { var o = { i: i, t: String(t) }; o.e = el('button', { class: 'mk-cp' + (/^[-+*/=()]$/.test(o.t) ? ' mk-opk' : ''), 'data-chip': i, 'data-val': o.t, html: '<span class="mk-cpi mk-c">' + M(o.t) + '</span>', onclick: function () { if (S.isBusy()) return; var k = seq.indexOf(o); move(function () { if (k >= 0) { seq.splice(k, 1); gap = gap && (k === cur || k === cur - 1) ? gap + 1 : 1; cur = k; } else { seq.splice(cur, 0, o); cur++; if (gap && !--gap) cur = seq.length; } draw(); }); } }); return o; });
      ed.addEventListener('click', function (e) { if (e.target === ed || e.target === ph) { cur = seq.length; gap = 0; draw(); } });
      function move(fn) { sfx('drop'); flip(S, tk.map(function (o) { return o.e; }), fn, 190); }
      function draw() {
        seq.forEach(function (o, k) { if (k === cur) ed.appendChild(caret); ed.appendChild(o.e); }); if (cur >= seq.length) ed.appendChild(caret);
        tk.forEach(function (o) { if (seq.indexOf(o) < 0) { seat(tray, o); if (o.e.parentNode !== tray) tray.appendChild(o.e); } else o.e.style.gridArea = ''; });
        if (seq.length) ph.remove(); else ed.appendChild(ph); go.disabled = !seq.length; ed.setAttribute('data-value', text());
      }
      function text() { return seq.map(function (o) { return o.t; }).join(' ').replace(/(\d) (?=[a-z(])/gi, '$1').replace(/([a-z)]) (?=[a-z(])/gi, '$1').replace(/\( /g, '(').replace(/ \)/g, ')'); }
      var vars = {}; (ch.answer.match(/[a-z]/gi) || []).forEach(function (c) { vars[c] = 1; });
      function parses(s) { var o = {}, k; for (k = 0; k < 26; k++) o[String.fromCharCode(97 + k)] = 1.37 + k; try { AH.evalExpr(s, o); return true; } catch (e) { return false; } }
      function diag() {
        var t = seq.map(function (o) { return o.t; }), k, op = /^[-+*/=]$/, s = text(), p = s.split('=');
        for (k = 1; k < t.length; k++) { if (/[\dA-Za-z]$/.test(t[k - 1]) && /^\d/.test(t[k])) return T(t[k - 1]) + ' dan ' + T(t[k]) + ' bersebelahan tanpa operasi. Letakkan simbol di antaranya.'; if (op.test(t[k - 1]) && /^[+*/=]$/.test(t[k])) return 'Dua simbol bersebelahan: ' + T(t[k - 1]) + ' dan ' + T(t[k]) + '. Mesti ada nilai di antaranya.'; }
        if (op.test(t[t.length - 1])) return 'Kod belum lengkap: ' + T(s) + ' berakhir dengan simbol ' + T(t[t.length - 1]) + '.';
        if (/^[+*/=]$/.test(t[0])) return 'Kod tidak boleh bermula dengan simbol ' + T(t[0]) + '.';
        if (isEq && p.length < 2) return 'Persamaan mesti ada tanda ' + T('=') + '. Cari dua nilai yang sama dalam cerita.';
        if (!isEq && p.length > 1) return 'Yang diminta ialah ungkapan, jadi tanda ' + T('=') + ' tidak diperlukan.';
        if (p.length > 2) return 'Satu persamaan hanya ada satu tanda ' + T('=') + '.';
        if (!p.every(parses)) return 'Kod ' + T(s) + ' tidak dapat dibaca. Semak kurungan dan susunan simbol.';
        var miss = (ch.answer.match(/\d+/g) || []).filter(function (n) { return !new RegExp('(^|\\D)' + n + '(\\D|$)').test(s) && new RegExp('(^|\\D)' + n + '(\\D|$)').test(ch.story); })[0], h = T(s) + ' boleh dibaca, tetapi tidak sama maksud dengan cerita. ';
        if (miss) return h + 'Nilai ' + T(miss) + ' dalam cerita belum digunakan.';
        if (Object.keys(vars).some(function (c) { return s.indexOf(c) < 0; })) return h + 'Pemboleh ubah ' + T(Object.keys(vars)[0]) + ' belum digunakan.';
        return h + 'Semak nombor mana yang berganda dengan ' + T(Object.keys(vars)[0] || 'x') + ' dan nombor mana yang ditambah atau ditolak sekali sahaja.';
      }
      function valid() {
        var t = seq.map(function (o) { return o.t; }), k; for (k = 1; k < t.length; k++) if (/[\da-z]$/i.test(t[k - 1]) && /^\d/.test(t[k])) return false; var s = text(); return isEq ? AH.equivEq(s, ch.answer) : AH.equivExpr(s, ch.answer);
      }
      go.addEventListener('click', async function () {
        if (S.isBusy() || go.disabled) return; S.busy(true); sfx('scan'); frame.classList.add('mk-comp'); await S.wait(420); frame.classList.remove('mk-comp');
        if (!valid()) { sfx('hit'); frame.classList.add('mk-err'); S.wrong(diag()); await S.shake(frame); await S.wait(260); frame.classList.remove('mk-err'); S.busy(false); return; }
        sfx('ok'); frame.classList.add('mk-okf'); caret.remove(); go.innerHTML = ico('check') + '<span>KOD SAH</span>'; await S.wait(650); if (ch.solve) stage2(); else S.finish();
      });
      function stage2() {
        var s = text(), u = unitParts(ch.solve.unit), v = firstVar(ch.answer);
        [frame, tray, go].forEach(function (e) { e.remove(); }); S.b.classList.add('mk-s2'); S.b.setAttribute('data-stage', '2');
        var eqE = el('div', { class: 'mk-eq', html: M(s) }), pad = codePad(S, { answer: ch.solve.answer, pre: u.pre, post: u.post, enter: function (val) {
          S.busy(true); if (val === ch.solve.answer) { pad.state('mk-good'); sfx('unlock'); S.pop(pad.slots, 1.1); S.after(800, S.finish); return; }
          pad.state('mk-bad'); S.shake(pad.slots); S.wrong(isEq && AH.equivEq(ch.answer, v + ' = ' + ch.solve.answer) ? subDiag(s, val) : 'Kod ' + T(val) + ' belum menjawab soalan ini. Baca semula apa yang ditanya.'); S.after(560, function () { pad.state(); pad.clear(); S.busy(false); });
        } });
        S.b.appendChild(el('div', { class: 'mk-screen' }, [eqE, el('div', { class: 'mk-sask', html: AH.rich(ch.solve.ask) })])); S.b.appendChild(pad.slots); S.b.appendChild(pad.pad); fit(eqE, 26, 14);
        S.anim(S.b, [{ opacity: 0.2, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], 300); S.busy(false);
      }
      tray._n = cols(tk.length); AH.shuffle(tk).forEach(function (o, k) { o.ord = k; }); [storyCard(ch.story), frame, tray, go].forEach(function (e) { S.b.appendChild(e); }); draw(); lay(tray, tk.length);
      return S;
    }
  };

  /* ==================== 8. LINK ==================== */
  function anyHTML(s) { s = String(s); if (s.indexOf('`') >= 0) return AH.rich(s); return /[a-z]{3,}/i.test(s) ? AH.esc(s) : M(s); }
  X.link = {
    name: 'CABLE LINK', icon: 'cable', how: 'Tarik kabel dari port kiri ke port kanan yang sama nilainya, atau tap kedua-dua port.',
    mount: function (root, ch, ctx) {
      var S = scope(root, ctx, 'mk mk-lk'), sel = null, done = 0, NS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'mk-svg'); svg.setAttribute('aria-hidden', 'true');
      var Lc = el('div', { class: 'mk-col' }), Rc = el('div', { class: 'mk-col mk-cr' }), box = el('div', { class: 'mk-patch' }, [svg, Lc, Rc]), tip = el('p', { class: 'mk-tip' }); S.b.appendChild(box); S.b.appendChild(tip);
      var ports = [];
      function port(sd, txt, pair, k) {
        var p = { sd: sd, t: txt, pair: pair, on: false }; p.dot = el('span', { class: 'mk-jack' }); p.e = el('button', { class: 'mk-port', 'data-port': sd + k, 'data-side': sd, 'data-txt': txt }, [el('span', { class: 'mk-ptx mk-c', html: anyHTML(txt) }), p.dot]); ports.push(p); (sd === 'l' ? Lc : Rc).appendChild(p.e);
        var tmp;
        drag(S, p.e, {
          can: function () { return !p.on; },
          start: function () { pick(p); tmp = path('mk-tmp'); },
          move: function (dx, dy, x, y) { var b = box.getBoundingClientRect(), a = at(p), t = near(p, x, y); ports.forEach(function (o) { o.e.classList.toggle('mk-over', o === t); }); var q = t ? at(t) : { x: x - b.left, y: y - b.top }; set(tmp, a, q, p.sd === 'l' ? 1 : -1); },
          drop: function (x, y, no) { tmp.remove(); var t = no ? null : near(p, x, y); ports.forEach(function (o) { o.e.classList.remove('mk-over'); }); pick(null); if (t) join(p, t); },
          tap: function () { if (!sel || sel.sd === p.sd) { sfx('select'); pick(sel === p ? null : p); } else { var a = sel; pick(null); join(a, p); } }
        });
      }
      function near(p, x, y) { var o = ports.filter(function (q) { return q.sd !== p.sd && !q.on; }), e = hit(o.map(function (q) { return q.e; }), x, y, 12); return e && o.filter(function (q) { return q.e === e; })[0]; }
      function at(p) { var b = box.getBoundingClientRect(), r = p.dot.getBoundingClientRect(); return { x: r.left + r.width / 2 - b.left, y: r.top + r.height / 2 - b.top }; }
      function path(cls) { var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'mk-cab ' + cls); g.innerHTML = '<path class="mk-c0"/><path class="mk-c1"/><path class="mk-c2"/>'; svg.appendChild(g); return g; }
      function set(g, a, b, dir) { var d = Math.max(34, Math.abs(b.x - a.x) * 0.55) * (dir || 1), sag = 16, s = 'M' + a.x + ' ' + a.y + 'C' + (a.x + d) + ' ' + (a.y + sag) + ' ' + (b.x - d) + ' ' + (b.y + sag) + ' ' + b.x + ' ' + b.y; g.childNodes.forEach(function (p) { p.setAttribute('d', s); }); }
      function pick(p) { sel = p; ports.forEach(function (o) { o.e.classList.toggle('mk-sel', o === p); }); box.classList.toggle('mk-aiml', !!p && p.sd === 'l'); box.classList.toggle('mk-aimr', !!p && p.sd === 'r'); say(); }
      function say() { tip.textContent = done === ch.pairs.length ? 'Semua kabel hidup.' : sel ? 'Pilih port ' + (sel.sd === 'l' ? 'kanan' : 'kiri') + ' yang setara.' : 'Kabel tersambung: ' + done + '/' + ch.pairs.length; tip.classList.toggle('mk-tok', done === ch.pairs.length); }
      function diag(l, r) {
        var h = T(l) + ' tidak setara dengan ' + T(r) + '. ', vs = {}, tries = [2, 3, 5], i, a, b; if (/`|[a-z]{3,}/i.test(l + r)) return l + ' tidak sepadan dengan ' + r + '. Baca semula maksud kedua-duanya.';
        ((l + r).match(/[a-z]/gi) || []).forEach(function (c) { vs[c] = 1; });
        for (i = 0; i < 3; i++) { try { var o = {}; Object.keys(vs).forEach(function (c, k) { o[c] = tries[(i + k) % 3]; }); a = AH.evalExpr(l, o); b = AH.evalExpr(r, o); if (a !== b && isFinite(a) && isFinite(b)) return h + (Object.keys(o).length ? 'Cuba ' + Object.keys(o).map(function (c) { return T(c + ' = ' + o[c]); }).join(', ') + ': kiri jadi ' : 'Kiri bernilai ') + T(num(a)) + ', kanan ' + (Object.keys(o).length ? 'jadi ' : 'bernilai ') + T(num(b)) + '.'; } catch (e) { break; } }
        return h + 'Permudahkan sebelah kiri dahulu.';
      }
      async function join(a, b) {
        if (S.isBusy()) return; S.busy(true); var l = a.sd === 'l' ? a : b, r = a.sd === 'l' ? b : a, g = path('mk-new'), ok = l.pair === r.pair || (r.pair >= 0 && l.t === ch.pairs[r.pair].l) || (r.pair >= 0 && r.t === ch.pairs[l.pair].r); set(g, at(l), at(r));
        if (ok) {
          g.setAttribute('class', 'mk-cab mk-live'); g._p = [l, r]; l.on = r.on = true; [l, r].forEach(function (p) { p.e.classList.add('mk-onp'); S.pop(p.dot, 1.8); }); sfx('link'); done++; say(); var q = at(r); S.spark(box, q.x, q.y, '', 9); await S.wait(260);
          if (done === ch.pairs.length) { box.classList.add('mk-win'); sfx('ok'); await S.wait(800); S.finish(); } else S.busy(false); return;
        }
        g.setAttribute('class', 'mk-cab mk-short'); [l, r].forEach(function (p) { p.e.classList.add('mk-err'); }); var m = at(l), n = at(r); sfx('hit'); S.spark(box, (m.x + n.x) / 2, (m.y + n.y) / 2 + 12, 'mk-sr', 14); S.shake(box, 4); S.wrong(diag(l.t, r.t)); await S.wait(560); g.remove(); [l, r].forEach(function (p) { p.e.classList.remove('mk-err'); }); S.busy(false);
      }
      AH.shuffle(ch.pairs.map(function (p, i) { return [p.l, i]; })).forEach(function (p) { port('l', p[0], p[1], p[1]); });
      AH.shuffle(ch.pairs.map(function (p, i) { return [p.r, i]; }).concat((ch.decoys || []).map(function (d, i) { return [d, -1 - i]; }))).forEach(function (p) { port('r', p[0], p[1], p[1] < 0 ? 'd' + (-1 - p[1]) : p[1]); });
      if (ports.length > 9) box.classList.add('mk-dense'); if (ports.some(function (p) { return p.t.replace(/`/g, '').length > 10; })) box.classList.add('mk-wide'); say(); ports.forEach(function (p) { fit(p.e.firstChild, 18, 12); });
      S.on(G, 'resize', function () { svg.querySelectorAll('.mk-live').forEach(function (g) { set(g, at(g._p[0]), at(g._p[1])); }); });
      return S;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
