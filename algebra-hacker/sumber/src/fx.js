/* ALGEBRA HACKER: latar bergerak dan kesan visual (Ejen 4)
   Semua Promise selesai melalui setTimeout, bukan rAF, supaya tab tersembunyi tidak menyebabkan ia tergantung. */
(function () {
  'use strict';
  var AH = window.AH = window.AH || {}, fx = AH.fx = {}, el = AH.el;
  var RGB = { bl: [56, 182, 255], ac: [61, 255, 158], pu: [176, 123, 255], rd: [255, 84, 112], am: [255, 200, 87], tx: [230, 241, 255] };
  var mood = 'normal', active = 0;
  function layer() { return document.getElementById('fx') || document.body; }
  function sfx(n) { try { if (AH.audio) AH.audio.sfx(n); } catch (e) { } }
  function ico(n) { return AH.icon ? AH.icon(n) : ''; }
  function hexRGB(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function css(n) { return (getComputedStyle(document.documentElement).getPropertyValue(n) || '').trim(); }

  /* ---------- overlay generik ---------- */
  /* tunjuk e selama ms; tap melangkau jika skip. Sentiasa dibuang dan selesai tepat sekali. */
  function show(e, ms, o) {
    o = o || {};
    return new Promise(function (res) {
      var done = false, t0 = Date.now(), t, late;
      active++;
      if (AH.reduced()) e.classList.add('fx-still');
      function end() {
        if (done) return; done = true; clearTimeout(t); clearTimeout(late); active = Math.max(0, active - 1);
        e.removeEventListener('click', tap); document.removeEventListener('keydown', key);
        if (e.parentNode) e.parentNode.removeChild(e); res();
      }
      function out() { if (done) return; clearTimeout(t); e.style.pointerEvents = 'none'; e.classList.add('fx-out'); late = setTimeout(end, 140); }
      function tap(ev) { ev.stopPropagation(); if (Date.now() - t0 > (o.guard == null ? 220 : o.guard)) out(); }
      function key(ev) { if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Escape') { ev.preventDefault(); tap(ev); } }
      if (o.skip) { e.style.pointerEvents = 'auto'; e.addEventListener('click', tap); document.addEventListener('keydown', key); }
      layer().appendChild(e);
      if (ms != null) t = setTimeout(end, ms);
      e._end = end;
    });
  }
  fx.show = show;
  fx.active = function () { return active; };

  /* ---------- latar kanvas ---------- */
  var cv, cx, W = 0, H = 0, D = 1, cols = [], drift = [], sprites = {}, raf = 0, last = 0, ready = false;
  var CH = ['x', 'y', '3x', '=', '+', '7', '2x', '(', ')', '4', 'a', 'b', '0', '1', 'x²', '-', '5', 'n', '9', '÷'];
  var EX = ['3x + 5 = 20', '2(x + 3)', 'x = 5', '4a - 7b', '6x + 15', '5y = 35', '7 - 2n', 'ab + 3a'];
  function tint() { return mood === 'boss' ? RGB.pu : mood === 'fail' ? RGB.rd : mood === 'win' ? RGB.ac : RGB.bl; }
  function sprite(ch, size, c) {
    var k = ch + size + c.join(); if (sprites[k]) return sprites[k];
    var s = document.createElement('canvas'), x = s.getContext('2d'), w = Math.ceil(size * 0.64 * ch.length + 4);
    s.width = w * D; s.height = Math.ceil(size * 1.3) * D; x.scale(D, D); x.font = '500 ' + size + 'px "JetBrains Mono",monospace'; x.textBaseline = 'middle';
    x.fillStyle = 'rgb(' + c.join() + ')'; x.fillText(ch, 2, size * 0.65);
    sprites[k] = { c: s, w: w, h: size * 1.3 }; return sprites[k];
  }
  function mkCol(any) {
    var d = Math.random(), z = d < 0.55 ? 0 : d < 0.88 ? 1 : 2; /* kedalaman: jauh, tengah, dekat */
    var sz = [10, 14, 20][z], n = [9, 11, 6][z], g = [];
    for (var i = 0; i < n; i++) g.push(CH[Math.random() * CH.length | 0]);
    return { x: Math.random() * W, y: any ? Math.random() * (H + n * sz) : -Math.random() * H * 0.4, z: z, sz: sz, g: g, v: [16, 30, 52][z] * (0.75 + Math.random() * 0.5), a: [0.16, 0.2, 0.1][z] };
  }
  function mkDrift(any) { return { t: EX[Math.random() * EX.length | 0], x: any ? Math.random() * W : W + 20, y: Math.random() * H, v: 5 + Math.random() * 9, sz: 13 + (Math.random() * 3 | 0) * 5, p: Math.random() * 6 }; }
  function size() {
    if (!cv) return;
    D = Math.min(window.devicePixelRatio || 1, 1.5); W = window.innerWidth; H = window.innerHeight; cv.width = W * D; cv.height = H * D; sprites = {};
    var n = Math.min(46, Math.round(W / 17)); cols = []; drift = []; while (cols.length < n) cols.push(mkCol(true)); for (var i = 0; i < 5; i++) drift.push(mkDrift(true));
    draw(0);
  }
  function draw(dt) {
    if (!cx || !W) return;
    var c = tint(), sp = mood === 'boss' ? 1.9 : mood === 'win' ? 1.4 : mood === 'fail' ? 0.45 : 1, i, j, k, s, y, a;
    cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H);
    for (i = 0; i < drift.length; i++) {
      k = drift[i]; k.x -= k.v * dt * sp; k.p += dt; s = sprite(k.t, k.sz, c);
      if (k.x < -s.w) drift[i] = mkDrift(); else { cx.globalAlpha = 0.07 + 0.035 * Math.sin(k.p); cx.drawImage(s.c, k.x, k.y, s.w, s.h); }
    }
    for (i = 0; i < cols.length; i++) {
      k = cols[i]; k.y += k.v * dt * sp;
      if (k.y - k.g.length * k.sz * 1.35 > H) { cols[i] = mkCol(); continue; }
      if (dt && Math.random() < 0.04) k.g[Math.random() * k.g.length | 0] = CH[Math.random() * CH.length | 0];
      for (j = 0; j < k.g.length; j++) {
        y = k.y - j * k.sz * 1.35; if (y < -20 || y > H + 20) continue;
        a = k.a * (1 - j / k.g.length); s = sprite(k.g[j], k.sz, j === 0 && k.z < 2 ? RGB.ac : c);
        cx.globalAlpha = j === 0 ? a * 2 : a; cx.drawImage(s.c, k.x, y, s.w, s.h);
      }
    }
    cx.globalAlpha = 1;
  }
  function loop(t) { raf = requestAnimationFrame(loop); if (t - last < 32) return; var dt = Math.min(0.1, (t - last) / 1000); last = t; draw(dt); }
  function run() { cancelAnimationFrame(raf); raf = 0; if (cx && !document.hidden && !AH.reduced()) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  fx.init = function () {
    if (ready) return; cv = document.getElementById('bg'); if (!cv) return; ready = true;
    try { cx = cv.getContext('2d'); } catch (e) { } if (!cx) return;
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 160); });
    document.addEventListener('visibilitychange', run); size(); run();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { sprites = {}; draw(0); });
  };
  fx.mood = function (m) { mood = m || 'normal'; if (cv) cv.setAttribute('data-mood', mood); if (!raf) draw(0); };
  fx.setSkin = function (id) {
    var s = AH.skinOf ? AH.skinOf(id) : null; if (!s) return; var r = document.documentElement.style, c = s.col;
    r.setProperty('--ac', c.ac); r.setProperty('--ac-ink', c.ink); r.setProperty('--ac-dim', c.dim); r.setProperty('--bl', c.bl);
    RGB.ac = hexRGB(c.ac); RGB.bl = hexRGB(c.bl); sprites = {}; if (!raf) draw(0);
  };

  /* ---------- pintu keselamatan ---------- */
  function doorHalf() {
    /* separuh kiri, jahitan di x = 400; tinggi 860. Separuh kanan dicermin dengan CSS. */
    var s = '', y;
    s += '<path d="M0 0H400V250L372 278V582L400 610V860H0Z" fill="var(--panel)"/>';
    s += '<path d="M0 0H400V250L372 278V400H0Z" fill="var(--panel2)" opacity=".55"/>';
    s += '<path d="M396 0V250L368 278V582L396 610V860" fill="none" stroke="var(--line2)" stroke-width="4"/>';
    s += '<path d="M382 0V244L354 272V588L382 616V860" fill="none" stroke="var(--bg)" stroke-width="3"/>';
    [[40, 210], [640, 180]].forEach(function (b) {
      s += '<path d="M150 ' + b[0] + 'H350L366 ' + (b[0] + 16) + 'V' + (b[0] + b[1] - 16) + 'L350 ' + (b[0] + b[1]) + 'H150Z" fill="var(--bg2)" stroke="var(--line)" stroke-width="2"/>';
      for (y = b[0] + 30; y < b[0] + b[1] - 20; y += 22) s += '<path d="M176 ' + y + 'H330" stroke="var(--line)" stroke-width="6"/>';
      [[166, 14], [344, 14], [166, b[1] - 14], [344, b[1] - 14]].forEach(function (q) { s += '<circle cx="' + q[0] + '" cy="' + (b[0] + q[1]) + '" r="4" fill="var(--line2)"/>'; });
    });
    s += '<path d="M0 300H352V560H0Z" fill="var(--bg2)"/><path d="M0 300H352V560H0" fill="none" stroke="var(--line)" stroke-width="2"/>';
    for (y = 0; y < 12; y++) s += '<path d="M' + (y * 32) + ' 284h16l-10 12h-16zM' + (y * 32) + ' 564h16l-10 12h-16z" fill="var(--line2)"/>';
    s += '<path d="M200 330H330M200 530H330" stroke="var(--line)" stroke-width="3"/><path class="fx-led" d="M250 344h50M250 516h50" stroke="var(--rd)" stroke-width="5"/>';
    return '<svg viewBox="0 0 400 860" preserveAspectRatio="xMaxYMid meet">' + s + '</svg>';
  }
  function lockSVG() {
    var t = '', i; for (i = 0; i < 12; i++) t += '<path d="M97 8h6v10h-6z" fill="var(--line2)" transform="rotate(' + i * 30 + ' 100 100)"/>';
    return '<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="var(--bg)" stroke="var(--line2)" stroke-width="4"/><g class="fx-dial">' + t +
      '<path d="M100 24A76 76 0 0 1 176 100M100 176A76 76 0 0 1 24 100" fill="none" stroke="var(--fxc)" stroke-width="8"/><path d="M34 62 62 34M138 166l28-28" stroke="var(--line2)" stroke-width="8"/></g>' +
      '<circle cx="100" cy="100" r="56" fill="var(--panel)" stroke="var(--fxc)" stroke-width="3"/>' +
      '<g fill="none" stroke="var(--fxc)" stroke-width="8" stroke-linejoin="miter"><path class="fx-shk" d="M82 96V78l8-9h20l8 9v18"/><path d="M74 96h52v36H74z" fill="var(--fxc)"/></g><path d="M100 107v14" stroke="var(--bg)" stroke-width="7"/></svg>';
  }
  fx.granted = function (o) {
    o = o || {}; var ms = o.quick ? 760 : 1550, bolts = ''; for (var i = 0; i < 4; i++) bolts += '<i class="fx-bolt" style="top:' + [14, 34, 66, 86][i] + '%"></i>';
    var e = el('div', { class: 'fx-ov fx-door' + (o.quick ? ' fx-quick' : ''), style: '--t:' + ms + 'ms', role: 'status', html:
      '<div class="fx-ray"></div><div class="fx-half fx-l">' + doorHalf() + '</div><div class="fx-half fx-r">' + doorHalf() + '</div><div class="fx-seam"></div><div class="fx-bolts">' + bolts + '</div><div class="fx-lock">' + lockSVG() + '</div>' +
      '<div class="fx-gt"><b>ACCESS GRANTED</b>' + (o.sub ? '<span>' + AH.rich(o.sub) + '</span>' : '') + '</div>' });
    sfx('granted'); setTimeout(function () { sfx('door'); }, ms * 0.42);
    return show(e, ms, { skip: true });
  };
  /* sepanduk sahaja; mesej diagnosis kekal kelihatan dalam papan permainan */
  fx.denied = function () {
    var t = '<b>ACCESS DENIED</b>', s = ''; for (var i = 0; i < 5; i++) s += '<div class="fx-sl fx-s' + i + '" aria-hidden="' + (i > 0) + '">' + t + '</div>';
    sfx('denied'); return show(el('div', { class: 'fx-ov fx-den', role: 'status', html: '<div class="fx-red"></div><div class="fx-band">' + s + '</div>' }), 900);
  };

  /* ---------- naik pangkat, zon, pencapaian ---------- */
  function rays() { return '<div class="fx-rays"></div>'; }
  fx.levelUp = function (rank, lv) {
    var e = el('div', { class: 'fx-ov fx-lvl', role: 'status', html: rays() + '<div class="fx-badge"><svg viewBox="0 0 200 220"><path class="fx-hx" d="M100 6 190 58V162L100 214 10 162V58Z" fill="var(--panel)" stroke="var(--ac)" stroke-width="5"/><path d="M100 24 174 67V153L100 196 26 153V67Z" fill="var(--bg)" stroke="var(--line2)" stroke-width="2"/><path d="m72 60 28-20 28 20M72 74l28-20 28 20" fill="none" stroke="var(--ac)" stroke-width="7"/></svg><b>' + AH.esc(lv == null ? '' : lv) + '</b></div><div class="fx-t1">LEVEL UP</div><div class="fx-t2">' + AH.esc(rank || '') + '</div><div class="fx-t3">Tap untuk teruskan</div>' });
    sfx('levelup'); setTimeout(function () { fx.burst(innerWidth / 2, innerHeight * 0.4, 'var(--ac)', 22); }, 380);
    return show(e, 2700, { skip: true, guard: 500 });
  };
  fx.zoneOpen = function (z) {
    var o = typeof z === 'object' && z ? z : null; if (!o && AH.content) o = AH.content.zones.filter(function (q) { return q.id === +z; })[0]; o = o || { id: +z || 1 };
    var e = el('div', { class: 'fx-ov fx-zone', role: 'status', html: rays() + '<div class="fx-zart">' + (AH.art ? AH.art.zone(o.id) : '') + '<div class="fx-chain"><i></i><i></i></div><div class="fx-pad">' + ico('unlock') + '</div></div><div class="fx-t3 fx-zc">' + AH.esc(o.code || 'ZONE 0' + o.id) + '</div><div class="fx-t1">' + AH.esc(o.name || '') + '</div><div class="fx-t2 fx-zs">Zon baharu dibuka</div><div class="fx-t3">Tap untuk teruskan</div>' });
    sfx('unlock'); return show(e, 3000, { skip: true, guard: 500 });
  };
  var toasts = [], toasting = false;
  function nextToast() {
    if (toasting || !toasts.length) return; toasting = true; var n = toasts.shift(); sfx('star');
    var e = el('div', { class: 'fx-toast', role: 'status', html: '<div class="fx-ti">' + ico('trophy') + '</div><div><small>ACHIEVEMENT UNLOCKED</small><b>' + AH.esc(n) + '</b></div>' });
    layer().appendChild(e); setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); toasting = false; nextToast(); }, 3000);
  }
  fx.achievement = function (n) { toasts.push(n); nextToast(); };

  /* ---------- gerakan kecil ---------- */
  function again(e, c, ms) { if (!e || AH.reduced()) return; e.classList.remove(c); void e.offsetWidth; e.classList.add(c); setTimeout(function () { e.classList.remove(c); }, ms); }
  fx.shake = function (e) { again(e, 'fx-shake', 420); };
  fx.glitch = function (e) { again(e, 'fx-glitch', 480); };
  function anim(e, kf, o, ms) { try { if (e.animate) e.animate(kf, o); } catch (x) { } setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, ms); }
  fx.burst = function (x, y, color, n) {
    if (AH.reduced() || document.hidden) return; n = n || 14; var L = layer();
    for (var i = 0; i < n; i++) {
      var a = Math.PI * 2 * i / n + Math.random() * 0.5, r = 46 + Math.random() * 70, s = 4 + Math.random() * 7, d = 420 + Math.random() * 320;
      var p = el('i', { class: 'fx-p', style: 'left:' + x + 'px;top:' + y + 'px;width:' + s + 'px;height:' + (i % 3 ? s : 2) + 'px;background:' + (color || 'var(--ac)') }); L.appendChild(p);
      anim(p, [{ transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * r + 'px,' + (Math.sin(a) * r + 24) + 'px) rotate(' + (Math.random() * 360 | 0) + 'deg) scale(.3)', opacity: 0 }], { duration: d, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' }, d);
    }
  };
  function mid(e) { if (!e || !e.getBoundingClientRect) return [innerWidth / 2, innerHeight / 2]; var r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
  fx.flyCoins = function (from, to, n) {
    n = Math.max(1, Math.min(12, n || 6)); var a = mid(from), b = mid(to), still = AH.reduced() || document.hidden;
    return new Promise(function (res) {
      if (still) { sfx('coin'); return res(); }
      for (var i = 0; i < n; i++) (function (i) {
        setTimeout(function () {
          var c = el('i', { class: 'fx-coin', html: ico('coin'), style: 'left:' + a[0] + 'px;top:' + a[1] + 'px' }), dx = (Math.random() - 0.5) * 110, dy = -30 - Math.random() * 60; layer().appendChild(c);
          anim(c, [{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 0 }, { transform: 'translate(calc(-50% + ' + dx + 'px),calc(-50% + ' + dy + 'px)) scale(1.1)', opacity: 1, offset: 0.35, easing: 'cubic-bezier(.6,0,.8,.4)' }, { transform: 'translate(calc(-50% + ' + (b[0] - a[0]) + 'px),calc(-50% + ' + (b[1] - a[1]) + 'px)) scale(.6)', opacity: 1 }], { duration: 720, fill: 'forwards' }, 720);
          setTimeout(function () { sfx('coin'); if (to && to.animate) try { to.animate([{ transform: 'scale(1.18)' }, { transform: 'scale(1)' }], 160); } catch (e) { } if (i === n - 1) res(); }, 700);
        }, i * 70);
      })(i);
    });
  };
  fx.type = function (e, text, cps) {
    text = String(text); if (!e) return Promise.resolve(); if (e._ty) e._ty();
    return new Promise(function (res) {
      if (AH.reduced()) { e.textContent = text; return res(); }
      var t0 = Date.now(), iv, k = 0; cps = cps || 40;
      e.textContent = ''; e.setAttribute('aria-label', text); e.classList.add('fx-typing');
      function fin() { clearInterval(iv); e.removeEventListener('click', fin); e.classList.remove('fx-typing'); e._ty = null; e.textContent = text; res(); }
      e._ty = fin; e.addEventListener('click', fin);
      iv = setInterval(function () { var n = Math.floor((Date.now() - t0) / 1000 * cps); if (n >= text.length) return fin(); if (n > k) { k = n; e.textContent = text.slice(0, n); if (k % 3 === 0 && !document.hidden) sfx('type'); } }, 28);
    });
  };
  fx.boot = function (lines) {
    lines = [].concat(lines || []); var body = el('div', { class: 'fx-bl' }), bar = el('i'), e = el('div', { class: 'fx-ov fx-boot', role: 'status' }, [
      el('div', { class: 'fx-bh', html: '<i></i><i></i><i></i><span>nexus://boot</span>' }), body, el('div', { class: 'fx-bb' }, [bar]), el('div', { class: 'fx-t3', text: 'Tap untuk langkau' })]);
    var p = show(e, null, { skip: true, guard: 150 }), i = 0, stop = false, still = AH.reduced(); p.then(function () { stop = true; });
    (function next() {
      if (stop) return; if (i >= lines.length) { bar.style.transform = 'scaleX(1)'; setTimeout(function () { e._end(); }, still ? 700 : 480); return; }
      var s = String(lines[i++]), hot = /(OK|ONLINE|GRANTED|SEDIA|READY)\b/.test(s), r = el('div', { class: 'fx-br' + (hot ? ' fx-ok' : /SENTINEL|AMARAN|WARNING/.test(s) ? ' fx-wr' : '') }); body.appendChild(r); bar.style.transform = 'scaleX(' + i / (lines.length + 1) + ')';
      if (still) { r.textContent = s; return setTimeout(next, 40); }
      fx.type(r, s, 95).then(function () { setTimeout(next, 110); });
    })();
    setTimeout(function () { e._end(); }, 15000);
    return p;
  };
})();
