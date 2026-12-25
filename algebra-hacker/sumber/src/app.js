/* ALGEBRA HACKER: skrin, aliran misi, playChallenge, reviveOffer */
(function () {
  'use strict';
  var AH = window.AH, L = AH.logic, el = AH.el, app = document.getElementById('app');
  var S = AH.store.load(), cur = null, cleanup = [], sheets = [], main, nav, live, toastT;

  /* ---------- modul visual mungkin belum ada ---------- */
  function fx(n) { var f = AH.fx && AH.fx[n]; if (!f) return Promise.resolve(); try { return Promise.resolve(f.apply(AH.fx, [].slice.call(arguments, 1))).catch(noop); } catch (e) { return Promise.resolve(); } }
  function noop() { }
  function au(n, a) { if (AH.audio && AH.audio[n]) try { AH.audio[n](a); } catch (e) { } }
  function sfx(n) { au('sfx', n); }
  function ic(n) { return AH.icon ? AH.icon(n) : '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"/></svg>'; }
  function art(n) { return AH.art && AH.art[n] ? AH.art[n].apply(AH.art, [].slice.call(arguments, 1)) : ''; }
  function save() { AH.store.save(S); storageNote(); }
  var noted = false;
  function storageNote() { if (AH.store.blocked && !noted) { noted = true; setTimeout(function () { toast('Pelayar menyekat simpanan. Kemajuan akan hilang apabila halaman ditutup.', 'info', 6000); }, 600); } }

  /* ---------- pembantu UI ---------- */
  function btn(cls, icon, label, fn, t, extra) {
    var a = { class: cls, onclick: function (e) { sfx('tap'); fn(e); }, 'data-t': t, html: (icon ? ic(icon) : '') + (label ? '<span>' + label + '</span>' : '') };
    for (var k in extra || {}) a[k] = extra[k]; return el('button', a);
  }
  function h(tag, cls, html) { return el(tag, { class: cls, html: html }); }
  function stars(n, cls) { var o = '<span class="ap-stars ' + (cls || '') + '" role="img" aria-label="' + n + ' daripada 3 bintang">'; for (var i = 0; i < 3; i++) o += '<span class="' + (i < n ? 'on' : '') + '">' + ic('star') + '</span>'; return o + '</span>'; }
  function coinHTML(n) { return '<span class="ap-coin">' + ic('coin') + '<b>' + n + '</b></span>'; }
  function later(ms, fn) { var t = setTimeout(fn, ms); cleanup.push(function () { clearTimeout(t); }); return t; }
  function say(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); }
  function toast(msg, icon, ms) {
    var o = app.querySelector('.ap-toast'); if (o) o.remove(); clearTimeout(toastT);
    var t = el('div', { class: 'ap-toast' + (ms ? ' keep' : ''), html: ic(icon || 'info') + '<span>' + AH.rich(msg) + '</span>', onclick: function () { t.remove(); } }); app.appendChild(t); say(msg);
    toastT = setTimeout(function () { t.remove(); }, ms || 3200);
  }
  function countUp(node, to, ms) {
    if (AH.reduced() || !to) { node.textContent = to; return; }
    var t0 = performance.now(), id, end = false;
    function f(t) { if (end) return; var p = Math.min(1, (t - t0) / ms); node.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) id = requestAnimationFrame(f); }
    id = requestAnimationFrame(f); later(ms + 80, function () { end = true; node.textContent = to; });
    cleanup.push(function () { end = true; cancelAnimationFrame(id); });
  }
  /* panel dialog sendiri: fokus terkunci, Esc = tutup */
  function untoast() { var t = app.querySelector('.ap-toast:not(.keep)'); if (t) t.remove(); }
  function sheet(o) {
    untoast();
    var prev = document.activeElement, id = 'aps' + Date.now() + sheets.length, api;
    var box = el('div', { class: 'ap-sheet ' + (o.cls || ''), role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': id }, [el('h2', { id: id, class: 'ap-sheet-t', tabindex: '-1', text: o.title }), o.body]);
    var acts = el('div', { class: 'ap-sheet-a' }, (o.actions || []).map(function (a) { var b = btn('btn full ' + (a.cls || ''), a.icon, a.label, function () { if (a.keep) return a.fn(api); api.close(); if (a.fn) a.fn(); }, a.t); if (a.disabled) b.disabled = true; return b; }));
    box.appendChild(acts);
    var wrap = el('div', { class: 'ap-shade', onpointerdown: function (e) { if (e.target === wrap && !o.lock) { e.preventDefault(); api.close(); if (o.onClose) o.onClose(); } } }, box);
    function key(e) {
      if (sheets[sheets.length - 1] !== api) return;
      if (e.key === 'Escape' && !o.lock) { api.close(); if (o.onClose) o.onClose(); return; }
      if (e.key !== 'Tab') return;
      var f = [].filter.call(box.querySelectorAll('button,input,a'), function (x) { return !x.disabled && x.offsetParent; }); if (!f.length) return;
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
    document.addEventListener('keydown', key);
    api = { box: box, close: function () { var i = sheets.indexOf(api); if (i < 0) return; sheets.splice(i, 1); document.removeEventListener('keydown', key); wrap.remove(); if (prev && prev.isConnected) prev.focus({ preventScroll: true }); } };
    sheets.push(api); app.appendChild(wrap); box.querySelector('h2').focus({ preventScroll: true }); return api;
  }

  /* ---------- router ---------- */
  var SCR = {}, NAVS = [['home', 'HOME'], ['missions', 'MISSIONS'], ['map', 'MAP'], ['inventory', 'INVENTORY'], ['profile', 'PROFILE']];
  AH.go = function (name, p) {
    untoast();
    while (sheets.length) sheets[sheets.length - 1].close();
    cleanup.splice(0).forEach(function (f) { try { f(); } catch (e) { } });
    var o = SCR[name] || SCR.home; cur = name; p = p || {};
    main.innerHTML = ''; main.className = 'ap-main ap-s-' + name; app.dataset.screen = name;
    var showNav = NAVS.some(function (n) { return n[0] === name; }); nav.hidden = !showNav; app.classList.toggle('ap-has-nav', showNav);
    [].forEach.call(nav.children, function (b, i) { if (NAVS[i][0] === name) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    if (name !== 'boss') { fx('mood', name === 'result' || name === 'ending' ? 'win' : name === 'fail' ? 'fail' : 'normal'); au('music', name === 'play' ? 'mission' : name === 'brief' && p.m && p.m.boss ? null : 'home'); }
    window.scrollTo(0, 0); o(main, p);
    var t = main.querySelector('h1'); if (t && !main.contains(document.activeElement)) { t.tabIndex = -1; t.focus({ preventScroll: true }); }
  };
  function shell() {
    app.innerHTML = '';
    main = el('main', { class: 'ap-main' });
    nav = el('nav', { class: 'ap-nav', 'aria-label': 'Navigasi utama', hidden: true }, NAVS.map(function (n) { return btn('', n[0], n[1], function () { AH.go(n[0]); }, 'nav-' + n[0]); }));
    live = el('div', { class: 'ap-sr', 'aria-live': 'polite', role: 'status' });
    app.appendChild(main); app.appendChild(nav); app.appendChild(live);
  }
  function top(title, right) { return el('header', { class: 'ap-top' }, [el('h1', { text: title }), h('div', 'ap-top-r', right || '')]); }
  function zoneOf(m) { return AH.content.zones.filter(function (z) { return z.id === m.zone; })[0]; }
  function mname(m) { return m.boss ? 'BOSS: ' + zoneOf(m).boss.name : m.title; }
  function sk(k) { return (AH.content.skills && AH.content.skills[k]) || k; }
  function lockMsg(m) {
    if (!L.zoneOpen(S, m.zone)) return 'ZONE 0' + m.zone + ' terkunci. Kalahkan boss ZONE 0' + (m.zone - 1) + ' dahulu.';
    var z = zoneOf(m).missions, p = z[z.indexOf(m) - 1]; return 'Selesaikan "' + p.title + '" dahulu untuk membuka misi ini.';
  }
  function openMission(m, from) { if (L.unlocked(S, m.id)) AH.go('brief', { m: m, from: from }); else { sfx('denied'); toast(lockMsg(m), 'lock'); } }

  /* ---------- MULA: boot, cerita, nama ---------- */
  var STORY = [
    ['NEXUS // MESEJ RAHSIA', 'Kalau mesej ini sampai, kamu masih di luar rangkaian. Bagus. Kami perlukan orang luar.'],
    ['SENTINEL', 'Sistem keselamatan SENTINEL telah mengunci seluruh rangkaian NEXUS. Setiap pintu, setiap fail, setiap kod akses kini ditulis dalam algebra.'],
    ['TUGAS KAMU', 'Ada lima zon dan lima penjaga. Baca kodnya, imbangkan persamaannya, buka kuncinya. Kami akan bantu dari sini. Siapa nama kod kamu?']
  ];
  SCR.intro = function (r) {
    var i = 0, tx, bt, busy;
    function show() {
      tx.className = 'ap-in-t'; tx.textContent = ''; ti.textContent = STORY[i][0]; box.classList.toggle('ap-sen', i === 1); pic.innerHTML = i === 1 ? art('sentinel', 5, {}) : art(i ? 'zone' : 'avatar', i ? 1 : 'ghost');
      dots.innerHTML = STORY.map(function (_, k) { return '<i class="' + (k <= i ? 'on' : '') + '"></i>'; }).join(''); say(STORY[i][1]);
      if (AH.fx && AH.fx.type && !AH.reduced()) fx('type', tx, STORY[i][1], 48); else tx.textContent = STORY[i][1];
    }
    function end() { S.seen.intro = true; save(); AH.go('name'); }
    var ti = el('h1', { class: 'ap-in-h' }), pic = h('div', 'ap-in-p', ''), dots = h('div', 'ap-in-d', '');
    tx = el('p', { class: 'ap-in-t', 'aria-hidden': 'true' }); bt = btn('btn pri full', null, 'TERUSKAN', function () { if (busy) return; if (++i >= STORY.length) return end(); show(); }, 'intro-next');
    var box = el('section', { class: 'ap-intro' }, [el('div', { class: 'ap-in-top' }, [dots, btn('ap-lnk', null, 'LANGKAU', end, 'intro-skip')]), pic, ti, tx, bt]);
    r.appendChild(box); show();
  };
  function nameForm(onOk, label) {
    var er = el('p', { class: 'ap-err', role: 'alert', id: 'aperr' });
    var inp = el('input', { class: 'ap-input', 'data-t': 'name-input', maxlength: 20, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', 'aria-label': 'Nama kod', 'aria-describedby': 'aperr', placeholder: 'contoh: Zero_X' }); inp.value = S.name;
    var f = el('form', { class: 'ap-name-f', novalidate: true, onsubmit: function (e) { e.preventDefault(); var v = L.cleanName(inp.value); if (!v.ok) { er.textContent = v.msg; inp.setAttribute('aria-invalid', 'true'); inp.focus(); sfx('denied'); return; } S.name = v.name; save(); sfx('ok'); onOk(); } },
      [el('div', { class: 'ap-name-r' }, [h('span', 'ap-pr', '&gt;'), inp]), er, el('button', { class: 'btn pri full', type: 'submit', 'data-t': 'name-save', text: label })]);
    inp.addEventListener('input', function () { er.textContent = ''; inp.removeAttribute('aria-invalid'); }); return f;
  }
  SCR.name = function (r) {
    r.appendChild(el('section', { class: 'ap-intro ap-namescr' }, [h('div', 'ap-in-p', art('avatar', S.skin)), el('h1', { class: 'ap-in-h', text: 'DAFTAR NAMA KOD' }), h('p', 'ap-in-t', 'Guna nama samaran, 2 hingga 14 aksara. Jangan guna nama penuh kamu.'), nameForm(function () { AH.go('home'); }, 'MASUK RANGKAIAN')]));
  };

  /* ---------- HOME ---------- */
  var TG = '<svg viewBox="0 0 240 240" aria-hidden="true"><defs><linearGradient id="tgg" x1=".5" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#2AABEE"/><stop offset="1" stop-color="#229ED9"/></linearGradient></defs><circle cx="120" cy="120" r="120" fill="url(#tgg)"/><path fill="#fff" d="M54.3 118.8c35-15.2 58.3-25.3 70-30.2 33.3-13.9 40.3-16.3 44.8-16.4 1 0 3.2.2 4.7 1.4 1.2 1 1.5 2.3 1.7 3.3.2 1 .4 3.1.2 4.7-1.8 19-9.6 65.1-13.6 86.3-1.7 9-5 12-8.2 12.3-7 .6-12.3-4.6-19-9-10.6-6.9-16.5-11.2-26.8-18-11.9-7.8-4.2-12.1 2.6-19.1 1.8-1.8 32.5-29.8 33.1-32.3.1-.3.1-1.5-.6-2.1-.7-.6-1.7-.4-2.5-.2-1.1.2-17.9 11.4-50.6 33.5-4.8 3.3-9.1 4.9-13 4.8-4.3-.1-12.5-2.4-18.7-4.4-7.5-2.4-13.5-3.7-13-7.9.3-2.2 3.3-4.4 8.9-6.7z"/></svg>';
  function footer() {
    return h('footer', 'ap-milik', '<div class="ap-mk"><a class="ap-tgk" href="https://t.me/cgikhwann" target="_blank" rel="noopener" aria-label="Komuniti Telegram Cg. Ikhwan" title="Sertai Komuniti Cg. Ikhwan di Telegram">' + TG + '</a><div><b class="ap-mn">Algebra <span>Hacker</span></b><span class="ap-mp">Cikgu Ikhwan</span><a class="ap-tgt" href="https://t.me/cgikhwann" target="_blank" rel="noopener">Sertai komuniti di Telegram →</a></div></div><p>© 2026 Algebra Hacker · Hak cipta terpelihara</p><p class="ap-mj">Percuma untuk guru dan murid · Dilarang dijual</p>');
  }
  function audioBtn(k, on, off, label) {
    var b = el('button', { class: 'ap-tog', 'data-t': 'audio-' + k, onclick: function () { S.audio[k] = !S.audio[k]; save(); au('set', S.audio); if (k === 'music' && S.audio.music) au('music', 'home'); draw(); sfx('tap'); } });
    function draw() { b.innerHTML = ic(S.audio[k] ? on : off); b.setAttribute('aria-pressed', S.audio[k]); b.setAttribute('aria-label', label + (S.audio[k] ? ': hidup' : ': mati')); } draw(); return b;
  }
  function lvBar(lv) { return '<div class="ap-lv"><div class="ap-lv-b" role="progressbar" aria-label="Kemajuan level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(lv.pct * 100) + '"><i style="transform:scaleX(' + lv.pct + ')"></i></div><span>' + (lv.next ? S.xp + ' / ' + lv.next + ' XP' : S.xp + ' XP · MAX') + '</span></div>'; }
  SCR.home = function (r) {
    var lv = L.levelOf(S.xp), n = L.next(S), all = !n;
    r.appendChild(el('div', { class: 'ap-hud' }, [h('div', '', coinHTML(S.coins)), el('div', { class: 'ap-hud-r' }, [audioBtn('sfx', 'sound', 'mute', 'Kesan bunyi'), audioBtn('music', 'music', 'mute', 'Muzik')])]));
    r.appendChild(h('h1', 'ap-logo', (art('logo') || '<span class="ap-logo-t">ALGEBRA<br>HACKER</span>') + '<span class="ap-sr">Algebra Hacker</span>'));
    r.appendChild(h('div', 'ap-op', '<div class="ap-op-a">' + art('avatar', S.skin) + '<b>LV ' + lv.level + '</b></div><div class="ap-op-i"><p class="ap-op-n">' + AH.esc(S.name) + '</p><p class="ap-op-r">' + lv.name + '</p>' + lvBar(lv) + '</div>'));
    r.appendChild(h('div', 'ap-alert' + (all ? ' ok' : ''), all ? '<p class="ap-al-1">SYSTEM RESTORED</p><p>Semua misi selesai. Ulang misi untuk 3 bintang.</p>' : '<p class="ap-al-1">' + ic('info') + 'INTRUSION DETECTED</p><p>Your mission begins now.</p>'));
    var z = n && zoneOf(n);
    r.appendChild(btn('ap-start', 'play', all ? '<b>MISSION MAP</b><small>Ulang mana-mana misi</small>' : '<b>START MISSION</b><small>' + z.code + ' · ' + AH.esc(mname(n)) + '</small>', function () { if (all) AH.go('map'); else AH.go('brief', { m: n, from: 'home' }); }, 'start-mission'));
    r.appendChild(el('div', { class: 'ap-menu' }, [btn('', 'profile', 'HACKER PROFILE', function () { AH.go('profile'); }, 'go-profile'), btn('', 'inventory', 'INVENTORY', function () { AH.go('inventory'); }, 'go-inventory'), btn('', 'map', 'MISSION MAP', function () { AH.go('map'); }, 'go-map')]));
    r.appendChild(footer());
  };

  /* ---------- MISSIONS ---------- */
  var filter = 'SEMUA';
  SCR.missions = function (r) {
    var list = el('div', { class: 'ap-ml' }), tabs = el('div', { class: 'ap-tabs', role: 'group', 'aria-label': 'Tapis kesukaran' }, ['SEMUA', 'ROOKIE', 'ADVANCED', 'ELITE'].map(function (f) { return btn('', null, f, function () { filter = f; draw(); }, 'filter-' + f); }));
    r.appendChild(top('MISSIONS', '<span class="ap-coin">' + ic('star') + '<b>' + L.starsTotal(S) + '/' + L.list().length * 3 + '</b></span>')); r.appendChild(tabs); r.appendChild(list);
    function draw() {
      [].forEach.call(tabs.children, function (b) { b.setAttribute('aria-pressed', b.textContent === filter); }); list.innerHTML = ''; var nx = L.next(S), any = false;
      AH.content.zones.forEach(function (z) {
        var ms = z.missions.filter(function (m) { return filter === 'SEMUA' || m.diff === filter; }); if (!ms.length) return; any = true; var open = L.zoneOpen(S, z.id);
        list.appendChild(h('div', 'ap-zh' + (open ? '' : ' lock'), '<span>' + z.code + '</span><h2>' + AH.esc(z.name) + '</h2>' + (open ? '<em>' + z.missions.filter(function (m) { return L.done(S, m.id); }).length + '/' + z.missions.length + '</em>' : ic('lock')) + '<p>' + AH.esc(z.sub) + '</p>'));
        list.appendChild(el('ol', { class: 'ap-rows' }, ms.map(function (m) {
          var un = L.unlocked(S, m.id), d = L.done(S, m.id), st = d ? S.missions[m.id].stars : 0;
          return el('li', {}, el('button', { class: 'ap-row' + (m.boss ? ' boss' : '') + (un ? '' : ' lock') + (nx && nx.id === m.id ? ' now' : '') + (d ? ' done' : ''), 'data-t': 'mission-' + m.id, onclick: function () { if (un) sfx('tap'); openMission(m, 'missions'); },
            html: '<span class="ap-row-n">' + (m.boss ? ic('skull') : m.n) + '</span><span class="ap-row-b"><b>' + AH.esc(mname(m)) + '</b><small class="d-' + m.diff + '">' + m.diff + (nx && nx.id === m.id ? ' · MISI SEMASA' : d ? ' · ' + S.missions[m.id].acc + '%' : '') + '</small></span>' + (un ? (d ? stars(st) : ic('arrow')) : ic('lock') + '<span class="ap-sr">terkunci</span>') }));
        })));
      });
      if (!any) list.appendChild(h('p', 'ap-empty', 'Tiada misi pada tahap ini.'));
    } draw();
  };

  /* ---------- MAP ---------- */
  var W = 360, B = 564;
  function mapPts(i, H) {
    var o = i % 2 ? 1 : 0, yb = H - 96 - i * B, a = o ? 92 : 268, b = o ? 268 : 92, P = [{ x: b, y: yb }];
    for (var k = 0; k < 5; k++) P.push({ x: k % 2 ? b : a, y: yb - 108 - k * 62 }); P.push({ x: o ? 262 : 98, y: yb - 108 - 4 * 62 - 88 }); return P;
  }
  function trace(p, q) {
    if (Math.abs(p.x - q.x) < 2) return 'V' + q.y; var m = (p.y + q.y) / 2, c = 12, d = q.x > p.x ? 1 : -1;
    return 'V' + (m + c) + 'L' + (p.x + d * c) + ' ' + m + 'H' + (q.x - d * c) + 'L' + q.x + ' ' + (m - c) + 'V' + q.y;
  }
  SCR.map = function (r) {
    var zs = AH.content.zones, H = zs.length * B + 40, nx = L.next(S), svg = '', pulses = '', btns = [], still = AH.reduced();
    var bx = el('div', { class: 'ap-map', style: 'aspect-ratio:' + W + '/' + H });
    r.appendChild(top('NETWORK MAP', '<span class="ap-coin">' + ic('star') + '<b>' + L.starsTotal(S) + '/' + L.list().length * 3 + '</b></span>'));
    function pos(p) { return 'left:' + (p.x / W * 100).toFixed(3) + '%;top:' + (p.y / H * 100).toFixed(3) + '%'; }
    var rnd = 7; function rn() { rnd = (rnd * 16807) % 2147483647; return rnd / 2147483647; }
    zs.forEach(function (z, i) {
      var P = mapPts(i, H), open = L.zoneOpen(S, z.id), k, bossDone = L.done(S, 'z' + z.id + 'b'), side = i % 2;
      /* litar latar */
      for (k = 0; k < 7; k++) { var x0 = rn() < 0.5 ? 0 : W, y0 = P[0].y + 40 - rn() * (B - 60), dx = (x0 ? -1 : 1) * (14 + rn() * 34), dy = 20 + rn() * 46; svg += '<path class="ap-pcb" d="M' + x0 + ' ' + y0.toFixed(0) + 'h' + dx.toFixed(0) + 'l' + (x0 ? -10 : 10) + ' -10v-' + dy.toFixed(0) + '"/><circle class="ap-pad" cx="' + (x0 + dx + (x0 ? -10 : 10)).toFixed(0) + '" cy="' + (y0 - 10 - dy).toFixed(0) + '" r="3"/>'; }
      /* sempadan zon */
      if (i) { var yb = P[0].y + 62; svg += '<path class="ap-gate' + (open ? ' on' : '') + '" d="M0 ' + yb + 'H' + W + '"/>'; }
      /* talian */
      var full = '', from = 'M' + P[0].x + ' ' + P[0].y, dLen = 0;
      if (i) { var pb = mapPts(i - 1, H)[6]; svg += '<path class="ap-ln ' + (open ? 'on' : '') + '" d="M' + pb.x + ' ' + pb.y + trace(pb, P[0]) + '"/>'; if (open && !still) pulses += pulse('M' + pb.x + ' ' + pb.y + trace(pb, P[0]), 2.2, 0); }
      for (k = 0; k < 6; k++) {
        var m = z.missions[k], reach = L.unlocked(S, m.id), dn = L.done(S, m.id), seg = trace(P[k], P[k + 1]);
        svg += '<path class="ap-ln ' + (dn ? 'on' : reach ? 'go' : '') + (m.boss ? ' b' : '') + '" d="M' + P[k].x + ' ' + P[k].y + seg + '"/>'; if (dn) { full += seg; dLen++; }
      }
      if (dLen && !still) for (k = 0; k < Math.min(3, dLen); k++) pulses += pulse(from + full, dLen * 1.3 + 0.6, k * (dLen * 1.3 + 0.6) / Math.min(3, dLen));
      /* nod zon */
      var here = nx && nx.zone === z.id;
      btns.push(el('button', { class: 'ap-zn' + (open ? '' : ' lock') + (bossDone ? ' done' : '') + (here ? ' now' : '') + (side ? ' r' : ''), style: pos(P[0]), 'data-t': 'node-' + z.id, onclick: function () { sfx('tap'); zoneInfo(z); }, html: '<span class="ap-zn-h"><span>' + (art('zone', z.id) || '<b>' + z.id + '</b>') + '</span></span>' + (open ? '' : '<i class="ap-zn-k">' + ic('lock') + '</i>') + '<span class="ap-zn-t"><small>' + z.code + '</small><b>' + AH.esc(z.name) + '</b><em>' + (bossDone ? 'DITAWAN' : here ? 'LOKASI SEMASA' : open ? 'TERBUKA' : 'TERKUNCI') + '</em></span>' }));
      z.missions.forEach(function (m, j) {
        var p = P[j + 1], un = L.unlocked(S, m.id), d = L.done(S, m.id), now = nx && nx.id === m.id, rt = p.x > W / 2;
        btns.push(el('button', { class: (m.boss ? 'ap-bn' : 'ap-mn2') + (un ? '' : ' lock') + (d ? ' done' : '') + (now ? ' now' : '') + (rt ? ' r' : ''), style: pos(p), 'data-t': 'mission-' + m.id, onclick: function () { if (un) sfx('tap'); openMission(m, 'map'); },
          html: '<span class="ap-nd"><span>' + (m.boss ? art('sentinel', z.id, { hurt: d }) || ic('skull') : un ? (d ? ic('check') : m.n) : ic('lock')) + '</span></span><span class="ap-nl">' + (m.boss ? '<small>BOSS</small>' : '') + '<b>' + AH.esc(m.boss ? z.boss.name : m.title) + '</b>' + (d ? stars(S.missions[m.id].stars) : now ? '<em>MISI SEMASA</em>' : '') + (un ? '' : '<span class="ap-sr">terkunci</span>') + '</span>' }));
      });
    });
    function pulse(d, dur, beg) { return '<circle class="ap-pl" r="3.5"><animateMotion dur="' + dur + 's" begin="' + beg + 's" repeatCount="indefinite" path="' + d + '"/></circle>'; }
    bx.appendChild(h('div', 'ap-map-s', '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + svg + pulses + '</svg>')); btns.forEach(function (b) { bx.appendChild(b); }); r.appendChild(bx);
    var t = bx.querySelector(nx ? '[data-t="mission-' + nx.id + '"]' : '[data-t="node-5"]');
    if (t) { var y = function () { var q = t.getBoundingClientRect(); return q.top + window.scrollY - window.innerHeight * 0.5; }; window.scrollTo(0, y()); }
  };
  function zoneInfo(z) {
    var open = L.zoneOpen(S, z.id), dn = z.missions.filter(function (m) { return L.done(S, m.id); }).length, st = z.missions.reduce(function (a, m) { return a + (S.missions[m.id] ? S.missions[m.id].stars : 0); }, 0), nx = z.missions.filter(function (m) { return !L.done(S, m.id) && L.unlocked(S, m.id); })[0];
    var b = h('div', 'ap-zi', '<div class="ap-zi-a">' + art('zone', z.id) + '</div><p class="ap-zi-s">' + AH.rich(z.sub) + '</p><p>' + AH.rich(z.story) + '</p><dl class="ap-kv"><div><dt>Misi</dt><dd>' + dn + '/' + z.missions.length + '</dd></div><div><dt>Bintang</dt><dd>' + st + '/' + z.missions.length * 3 + '</dd></div><div><dt>Penjaga</dt><dd class="pu">' + AH.esc(z.boss.name) + '</dd></div></dl>' + (open ? '<p class="ap-note">Hadiah 3 bintang penuh: Hint Booster dan XP Booster.</p>' : '<p class="ap-note">' + ic('lock') + 'Kalahkan boss ZONE 0' + (z.id - 1) + ' untuk membuka zon ini.</p>'));
    sheet({ title: z.name, body: b, actions: [open && nx ? { label: 'PERGI KE MISI', cls: 'pri', icon: 'play', t: 'zone-go', fn: function () { openMission(nx, 'map'); } } : null, { label: 'TUTUP', t: 'sheet-close' }].filter(Boolean) });
  }

  /* ---------- INVENTORY ---------- */
  function buyBtn(id, price, done) {
    var w = el('div', { class: 'ap-buy' });
    function idle() { w.innerHTML = ''; w.appendChild(btn('ap-sbtn', 'coin', 'BELI ' + price, function () { if (S.coins < price) { sfx('denied'); toast('Coins tidak cukup. Perlu ' + (price - S.coins) + ' coins lagi. Selesaikan misi untuk dapat coins.', 'coin'); return; } ask(); }, 'buy-' + id)); }
    function ask() {
      w.innerHTML = ''; var y = btn('ap-sbtn am', null, 'SAHKAN ' + price, function () { if (L.buy(S, id)) { sfx('coin'); save(); done(); } else idle(); }, 'buy-yes-' + id);
      w.appendChild(y); w.appendChild(btn('ap-sbtn sq', 'close', '', idle, null, { 'aria-label': 'Batal beli' })); y.focus({ preventScroll: true });
    } idle(); return w;
  }
  SCR.inventory = function (r) {
    function again() { var y = window.scrollY; AH.go('inventory'); window.scrollTo(0, y); }
    r.appendChild(top('INVENTORY', coinHTML(S.coins)));
    r.appendChild(el('ul', { class: 'ap-items' }, L.ITEMS.map(function (i) {
      var n = S.inv[i.id] || 0, act = el('div', { class: 'ap-it-a' });
      if (i.id === 'xp_booster') act.appendChild(S.boost ? h('span', 'ap-armed', ic('check') + 'AKTIF') : btn('ap-sbtn gr', 'booster', 'AKTIFKAN', function () { if (L.use(S, i.id)) { save(); sfx('unlock'); again(); toast('XP Booster aktif. Misi seterusnya yang kamu selesaikan memberi 2x XP.', 'booster'); } }, 'use-xp_booster', n ? {} : { disabled: true }));
      act.appendChild(buyBtn(i.id, i.price, function () { again(); toast(i.name + ' ditambah.', 'check'); }));
      return el('li', { class: 'ap-it' + (n ? '' : ' zero') }, [h('div', 'ap-it-p', (art('item', i.id) || ic(i.icon)) + '<b data-t="count-' + i.id + '">' + n + '</b>'), el('div', { class: 'ap-it-b' }, [h('h2', '', i.name), h('p', '', i.desc), h('p', 'ap-it-u', i.use), act])]);
    })));
    r.appendChild(h('div', 'ap-zh', '<h2>SPECIAL HACKER SKINS</h2><p>Tukar rupa ejen dan warna sistem.</p>'));
    r.appendChild(el('ul', { class: 'ap-skins' }, L.skins().map(function (k) {
      var own = S.skins.indexOf(k.id) >= 0, on = S.skin === k.id;
      return el('li', { class: on ? 'on' : '' }, [h('div', 'ap-sk-a', art('avatar', k.id)), h('h3', '', AH.esc(k.name)), h('p', '', AH.esc(k.desc || '')), on ? h('span', 'ap-armed', ic('check') + 'DIPAKAI') : own ? btn('ap-sbtn gr', 'skin', 'PAKAI', function () { L.equip(S, k.id); save(); fx('setSkin', k.id); sfx('unlock'); again(); }, 'equip-' + k.id) : buyBtn('skin_' + k.id, k.price, function () { again(); toast('Skin ' + k.name + ' dibuka. Tekan PAKAI.', 'skin'); })]);
    })));
  };

  /* ---------- PROFILE ---------- */
  SCR.profile = function (r) {
    var lv = L.levelOf(S.xp), sks = L.skillStats(S), ok = 0, w = 0, sg = L.suggest(S), mins = Math.round(S.stats.ms / 60000); sks.forEach(function (x) { ok += x.ok; w += x.w; });
    r.appendChild(top('PROFILE', coinHTML(S.coins)));
    var nm = el('div', { class: 'ap-pf-n' }, [el('p', { class: 'ap-op-n', 'data-t': 'codename', text: S.name }), btn('ap-ib', 'edit', '', function () { var s = sheet({ title: 'Tukar nama kod', body: nameForm(function () { s.close(); AH.go('profile'); }, 'SIMPAN'), actions: [{ label: 'BATAL' }] }); }, 'edit-name', { 'aria-label': 'Tukar nama kod' })]);
    r.appendChild(el('section', { class: 'ap-pf' }, [h('div', 'ap-pf-a', art('avatar', S.skin)), el('div', { class: 'ap-op-i' }, [nm, h('p', 'ap-op-r', 'LV ' + lv.level + ' · ' + lv.name), h('div', '', lvBar(lv))])]));
    r.appendChild(h('section', 'ap-sec', '<h2>PANGKAT</h2><ol class="ap-rk">' + L.RANKS.map(function (k) { return '<li class="' + (k.level < lv.level ? 'past' : k.level === lv.level ? 'on' : '') + '"' + (k.level === lv.level ? ' aria-current="step"' : '') + '><i>' + k.level + '</i><b>' + k.name + '</b><span>' + k.xp + ' XP</span></li>'; }).join('') + '</ol>'));
    r.appendChild(h('section', 'ap-sec', '<h2>REKOD</h2><dl class="ap-kv ap-kv3">' + [['Misi selesai', Object.keys(S.missions).length + '/' + L.list().length], ['Bintang', L.starsTotal(S)], ['Ketepatan', ok + w ? Math.round(100 * ok / (ok + w)) + '%' : '-'], ['Cabaran', S.stats.solved], ['Hint', S.stats.hints], ['Masa', mins < 60 ? mins + ' min' : Math.floor(mins / 60) + 'j ' + mins % 60 + 'm']].map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>'));
    var ss = h('section', 'ap-sec', '<h2>KETEPATAN IKUT KEMAHIRAN</h2>' + (sks.length ? '<ul class="ap-sks">' + sks.map(function (x) { return '<li><span>' + AH.esc(sk(x.key)) + '</span><b class="' + (x.acc < 60 ? 'lo' : '') + '">' + x.acc + '%</b><i><em style="transform:scaleX(' + x.acc / 100 + ')" class="' + (x.acc < 60 ? 'lo' : '') + '"></em></i></li>'; }).join('') + '</ul>' : '<p class="ap-empty">Belum ada rekod. Selesaikan cabaran pertama untuk melihat ketepatan kamu.</p>'));
    if (sg) ss.appendChild(el('div', { class: 'ap-sg' }, [h('p', '', 'Paling lemah sekarang: <b>' + AH.esc(sk(sg.skill)) + '</b> (' + sg.acc + '%). Latih semula di sini:'), btn('btn blu full', 'target', AH.esc(sg.mission.title), function () { openMission(sg.mission, 'profile'); }, 'suggest')]));
    r.appendChild(ss);
    r.appendChild(h('section', 'ap-sec', '<h2>ACHIEVEMENTS</h2><ul class="ap-ach">' + L.ACH.map(function (a) { return '<li class="' + (S.ach[a.id] ? 'on' : '') + '" data-t="ach-' + a.id + '"><i>' + ic(S.ach[a.id] ? 'trophy' : 'lock') + '</i><div><b>' + a.name + '</b><p>' + a.desc + '</p></div><span class="ap-coin">' + (S.ach[a.id] ? ic('check') + '<span class="ap-sr">Dicapai</span>' : ic('coin') + '<b>' + a.coins + '</b>') + '</span></li>'; }).join('') + '</ul>'));
    function tog(k, label) { var b = el('button', { class: 'ap-sw', role: 'switch', 'aria-checked': String(S.audio[k]), 'data-t': 'set-' + k, html: '<span>' + label + '</span><i></i>', onclick: function () { S.audio[k] = !S.audio[k]; save(); au('set', S.audio); if (S.audio.music) au('music', 'home'); b.setAttribute('aria-checked', String(S.audio[k])); sfx('tap'); } }); return b; }
    r.appendChild(el('section', { class: 'ap-sec' }, [h('h2', '', 'AUDIO'), tog('sfx', 'Kesan bunyi'), tog('music', 'Muzik latar')]));
    r.appendChild(el('section', { class: 'ap-sec' }, [h('h2', '', 'DATA'), S.seen.ending ? btn('btn full ap-mb', 'play', 'TONTON SEMULA PENAMAT', function () { AH.go('ending'); }, 'see-ending') : null, btn('btn full ap-rst', 'reset', 'PADAM SEMUA KEMAJUAN', reset1, 'reset')]));
  };
  function reset1() { sheet({ title: 'Padam semua kemajuan?', body: h('p', '', 'XP, coins, bintang, item dan nama kod akan dipadam daripada peranti ini. Tindakan ini tidak boleh dibatalkan.'), actions: [{ label: 'SIMPAN KEMAJUAN SAYA', cls: 'pri' }, { label: 'TERUSKAN PADAM', t: 'reset-1', fn: reset2 }] }); }
  function reset2() {
    var inp = el('input', { class: 'ap-input', 'data-t': 'reset-input', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', 'aria-label': 'Taip PADAM untuk mengesahkan' });
    var s = sheet({ title: 'Pengesahan terakhir', body: el('div', {}, [h('p', '', 'Taip <b>PADAM</b> untuk mengesahkan.'), el('div', { class: 'ap-name-r' }, [h('span', 'ap-pr', '&gt;'), inp])]), actions: [{ label: 'BATAL' }, { label: 'PADAM SEKARANG', cls: 'bad', t: 'reset-2', disabled: true, fn: function () { AH.store.clear(); S = AH.debug.state = L.newState(); au('set', S.audio); fx('setSkin', 'default'); filter = 'SEMUA'; start(); } }] });
    inp.addEventListener('input', function () { s.box.querySelector('[data-t="reset-2"]').disabled = inp.value.trim().toUpperCase() !== 'PADAM'; });
  }

  /* ---------- BRIEF ---------- */
  SCR.brief = function (r, p) {
    var m = p.m, z = zoneOf(m), d = S.missions[m.id], full = L.rewards(m, { n: m.challenges.length, wrongs: 0, hints: 0, bypassed: 0 }, { full: !d || d.stars < 3, boost: S.boost });
    function back() { AH.go(p.from || 'missions'); }
    r.appendChild(el('header', { class: 'ap-top' }, [btn('ap-ib', 'back', '', back, 'back', { 'aria-label': 'Kembali' }), h('div', 'ap-top-c', '<small>' + z.code + (m.boss ? '' : ' · MISI ' + m.n) + '</small>'), h('span', 'ap-diff d-' + m.diff, m.diff)]));
    if (m.boss) r.appendChild(h('div', 'ap-bossart', art('sentinel', z.id, {})));
    r.appendChild(h('h1', 'ap-br-t' + (m.boss ? ' pu' : ''), AH.esc(m.boss ? z.boss.name : m.title)));
    r.appendChild(h('div', 'ap-msg' + (m.boss ? ' pu' : ''), '<small>' + (m.boss ? 'AMARAN' : 'NEXUS') + '</small><p>' + AH.rich(m.brief) + '</p>'));
    if (m.learn) r.appendChild(h('section', 'ap-learn', '<h2>' + AH.rich(m.learn.title) + '</h2><ul>' + (m.learn.points || []).map(function (x) { return '<li>' + AH.rich(x) + '</li>'; }).join('') + '</ul>'));
    r.appendChild(h('div', 'ap-seq', '<h2 class="ap-sr">Cabaran</h2>' + m.challenges.map(function (c, i) { var q = AH.mechanics && AH.mechanics[c.type]; return '<div><i>' + ic((q && q.icon) || 'lock') + '</i><span>' + AH.esc(m.boss && c.layer ? c.layer : (q && q.name) || c.type.toUpperCase()) + '</span></div>'; }).join('')));
    r.appendChild(el('div', { class: 'ap-cta' }, [h('p', 'ap-rw', '<span>Ganjaran sehingga</span><b class="xp">' + full.xp + ' XP' + (S.boost ? ' (2x)' : '') + '</b>' + coinHTML(full.coins) + (d ? stars(d.stars) : '')), btn('btn full ' + (m.boss ? 'ap-pu' : 'pri'), m.boss ? 'skull' : 'play', m.boss ? 'LAWAN BOSS' : 'MULA MISI', function () { AH.go(m.boss && AH.boss ? 'boss' : 'play', { m: m }); }, 'begin')]));
  };

  /* ---------- PELARI MISI ---------- */
  function quitAsk(yes, no) { return sheet({ title: 'Keluar dari misi?', body: h('p', '', 'Kemajuan misi ini tidak disimpan. Item dan coins yang sudah digunakan tidak dipulangkan.'), onClose: no, actions: [{ label: 'SAMBUNG MISI', cls: 'pri', t: 'quit-no', fn: no }, { label: 'KELUAR', t: 'quit-yes', fn: yes }] }); }
  SCR.play = function (r, p) {
    var m = p.m, n = m.challenges.length, i = 0, hp = 3, run = { n: n, wrongs: 0, hints: 0, bypassed: 0, ms: 0 }, c = null, dead = false;
    var hpEl = h('div', 'ap-hp', '<i></i><i></i><i></i>'), pg = h('div', 'ap-pg', m.challenges.map(function () { return '<i></i>'; }).join('')), box = el('div', { class: 'ap-stage' });
    r.appendChild(h('h1', 'ap-sr', AH.esc(mname(m))));
    r.appendChild(el('header', { class: 'ap-run' }, [btn('ap-ib', 'close', '', function () { if (c) c.pause(); quitAsk(function () { AH.go('map'); }, function () { if (c) c.resume(); }); }, 'quit', { 'aria-label': 'Keluar dari misi' }), pg, el('div', { class: 'ap-hp-w' }, [h('span', '', ic('shield')), hpEl])])); r.appendChild(box);
    hpEl.setAttribute('role', 'img');
    function hud() { [].forEach.call(hpEl.children, function (x, k) { x.className = k < hp ? 'on' : ''; }); hpEl.classList.toggle('low', hp === 1); hpEl.setAttribute('aria-label', 'Integriti ' + hp + ' daripada 3'); [].forEach.call(pg.children, function (x, k) { x.className = k < i ? 'on' : k === i ? 'now' : ''; }); pg.setAttribute('aria-label', 'Cabaran ' + Math.min(i + 1, n) + ' daripada ' + n); } pg.setAttribute('role', 'img');
    cleanup.push(function () { dead = true; if (c) c.destroy(); });
    function play() {
      hud(); if (c) c.destroy(); box.innerHTML = ''; window.scrollTo(0, 0);
      c = AH.playChallenge(box, m.challenges[i], {
        index: i, total: n, boss: false,
        onWrong: function () {
          run.wrongs++; hp--; hud(); fx('shake', box);
          if (hp > 0) return; c.pause();
          AH.wait(AH.reduced() ? 200 : 900).then(function () {
            if (dead) return; AH.reviveOffer(r).then(function (y) {
              if (dead) return; if (y) { hp = 2; hud(); c.resume(); } else { S.stats.fails++; save(); AH.go('fail', { m: m, run: run, skill: m.challenges[i].skill }); }
            });
          });
        },
        onSolved: function (st) { run.hints += st.hintsUsed; run.bypassed += st.bypassed ? 1 : 0; run.ms += st.ms; i++; if (i < n) play(); else { hud(); finish(m, run); } }
      });
    } play();
  };
  function finish(m, run) { var rep = L.complete(S, m, run); save(); AH.go('result', { m: m, rep: rep }); }
  SCR.boss = function (r, p) {
    var m = p.m, b, over = false; au('music', 'boss'); fx('mood', 'boss');
    r.appendChild(h('h1', 'ap-sr', AH.esc(mname(m)))); var root = el('div', { class: 'ap-bossroot' }); r.appendChild(root);
    cleanup.push(function () { if (b && b.destroy) b.destroy(); });
    b = AH.boss.mount(root, m, {
      zone: zoneOf(m),
      onFinish: function (o) { if (over) return; over = true; var x = { n: m.challenges.length, wrongs: o.wrongs || 0, hints: o.hints || 0, bypassed: Number(o.bypassed) || 0, ms: o.ms || 0, maxCombo: o.maxCombo || 0 }; if (o.win) finish(m, x); else { S.stats.fails++; save(); AH.go('fail', { m: m, run: x }); } },
      onQuit: function () { if (!over) { over = true; AH.go('map'); } }
    });
  };

  /* ---------- TAMAT MISI ---------- */
  SCR.result = function (r, p) {
    var m = p.m, q = p.rep, nx = L.next(S), xb = el('b', { text: '0' }), cb = el('b', { text: '0' }), ab = el('b', { text: '0' }), gone = false; cleanup.push(function () { gone = true; });
    r.appendChild(h('p', 'ap-rs-k', m.boss ? 'BOSS DITEWASKAN' : 'MISI SELESAI')); r.appendChild(h('h1', 'ap-rs-t', AH.esc(m.boss ? zoneOf(m).boss.name : m.title)));
    var st = h('div', 'ap-rs-s', stars(q.stars, 'big')); r.appendChild(st);
    [].forEach.call(st.querySelectorAll('.on'), function (s, k) { s.style.animationDelay = (0.25 + k * 0.28) + 's'; later(250 + k * 280, function () { sfx('star'); }); });
    r.appendChild(el('dl', { class: 'ap-rs-n' }, [el('div', { class: 'xp' }, [el('dt', { text: 'XP' + (q.boosted ? ' (2x)' : '') }), el('dd', {}, ['+', xb])]), el('div', { class: 'am' }, [el('dt', { text: 'COINS' }), el('dd', {}, ['+', cb])]), el('div', {}, [el('dt', { text: 'KETEPATAN' }), el('dd', {}, [ab, '%'])])]));
    later(500, function () { countUp(xb, q.xp, 900); countUp(cb, q.coins + q.bonusCoins, 900); countUp(ab, q.acc, 900); sfx('coin'); });
    say((m.boss ? 'Boss ditewaskan. ' : 'Misi selesai. ') + q.stars + ' bintang, ' + q.xp + ' XP, ' + (q.coins + q.bonusCoins) + ' coins, ketepatan ' + q.acc + ' peratus.');
    var why = q.stars === 3 ? 'Prestasi penuh.' : q.bypassed ? 'Firewall Bypass digunakan, jadi bintang dihadkan. Ulang tanpa bypass untuk 3 bintang.' : q.wrongs ? q.wrongs + ' kesilapan. Untuk 3 bintang, selesaikan tanpa salah.' : 'Tiada kesilapan, tetapi ' + q.hints + ' hint dibuka. Untuk 3 bintang, guna paling banyak 1 hint.';
    if (!q.first && !q.improved) why += ' Misi ulangan memberi ganjaran kurang.'; r.appendChild(h('p', 'ap-rs-w', why));
    r.appendChild(h('div', 'ap-rs-l', '<b>LV ' + q.after.level + ' · ' + q.after.name + '</b>' + lvBar(q.after)));
    var lst = q.items.map(function (id) { var k = id.slice(0, 5) === 'skin_' ? L.skins().filter(function (x) { return x.id === id.slice(5); })[0] : null; return '<li>' + (k ? '<i>' + ic('skin') + '</i>' : '<i>' + (art('item', id) || ic(L.item(id).icon)) + '</i>') + '<div><small>ITEM DIPEROLEH</small><b>' + AH.esc(k ? 'Skin ' + k.name : L.item(id).name) + '</b></div></li>'; }).concat(q.ach.map(function (a) { return '<li class="am"><i>' + ic('trophy') + '</i><div><small>ACHIEVEMENT · +' + a.coins + ' coins</small><b>' + a.name + '</b></div></li>'; }));
    if (lst.length) r.appendChild(h('ul', 'ap-loot', lst.join('')));
    var end = q.ending && !S.seen.ending;
    r.appendChild(el('div', { class: 'ap-cta' }, [btn('btn pri full', end || !nx ? 'arrow' : 'play', end ? 'BUKA FAIL TERAKHIR' : nx ? (nx.boss ? 'HADAPI BOSS' : 'MISI SETERUSNYA') : 'KEMBALI KE MAP', function () { if (end) AH.go('ending'); else if (nx) AH.go('brief', { m: nx, from: 'map' }); else AH.go('map'); }, 'result-next'), el('div', { class: 'ap-two' }, [btn('btn', 'reset', 'ULANG', function () { AH.go('brief', { m: m, from: 'map' }); }, 'result-replay'), btn('btn', 'map', 'MAP', function () { AH.go('map'); }, 'result-map')])]));
    later(AH.reduced() ? 100 : 1700, function () {
      var s = Promise.resolve(); if (q.after.level > q.before.level) s = s.then(function () { return gone ? 0 : fx('levelUp', q.after.name, q.after.level); });
      s = s.then(function () { if (!gone && q.zoneOpened) return fx('zoneOpen', AH.content.zones[q.zoneOpened - 1]); });
      s.then(function () { if (!gone) q.ach.forEach(function (a) { fx('achievement', a.name); }); });
    });
  };
  SCR.fail = function (r, p) {
    var m = p.m, k = p.skill;
    sfx('alarm'); r.appendChild(el('section', { class: 'ap-fail' }, [h('div', 'ap-fail-i', m.boss ? art('sentinel', m.zone, {}) : ic('shield')), h('p', 'ap-rs-k rd', 'INTEGRITI 0%'), h('h1', 'ap-rs-t', 'SAMBUNGAN TERPUTUS'), h('p', 'ap-rs-w', 'SENTINEL mengesan kamu di ' + AH.esc(mname(m)) + '. Tiada XP atau coins hilang.'),
      k ? h('p', 'ap-tip', '<b>' + AH.esc(sk(k)) + '</b> menjadi punca kali ini. Baca semula nota misi sebelum masuk. Selepas 3 kesilapan pada cabaran yang sama, hint 2 menjadi percuma.') : h('p', 'ap-tip', 'Selesaikan setiap lapisan dengan tenang. Kesilapan menaikkan TRACE lebih cepat daripada masa.'),
      btn('btn pri full', 'reset', 'CUBA LAGI', function () { AH.go('brief', { m: m, from: 'map' }); }, 'retry'), btn('btn full', 'map', 'KEMBALI KE MAP', function () { AH.go('map'); }, 'fail-map')]));
  };
  SCR.ending = function (r) {
    var lv = L.levelOf(S.xp), ss = L.skillStats(S), best = ss[ss.length - 1]; S.seen.ending = true; save(); fx('burst', innerWidth / 2, innerHeight / 3, 'var(--ac)'); sfx('levelup');
    var tx = el('p', { class: 'ap-in-t', text: '' }), t = 'SENTINEL sudah senyap. Pintu yang dikuncinya dengan algebra kini terbuka, dan rangkaian kembali kepada NEXUS. Kamu membaca setiap kodnya, ' + S.name + '. Nama kod kamu kekal dalam sistem ini.';
    r.appendChild(el('section', { class: 'ap-end' }, [h('p', 'ap-rs-k', 'SYSTEM RESTORED'), h('div', 'ap-end-a', art('avatar', S.skin)), h('h1', 'ap-rs-t', AH.esc(S.name)), h('p', 'ap-end-r', lv.name), tx,
      h('dl', 'ap-kv ap-kv3', [['Misi', Object.keys(S.missions).length + '/' + L.list().length], ['Bintang', L.starsTotal(S) + '/' + L.list().length * 3], ['Cabaran', S.stats.solved], ['Combo terbaik', S.stats.maxCombo], ['XP', S.xp], ['Paling kuat', best ? AH.esc(sk(best.key)) : '-']].map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('')),
      h('p', 'ap-rs-w', lv.level < 7 ? 'Pangkat Nexus Legend menunggu pada ' + L.xpForLevel(7) + ' XP. Naikkan bintang pada misi lama untuk mencapainya.' : 'Tiada pangkat lebih tinggi daripada ini. Semua misi masih boleh diulang.'), btn('btn pri full', 'map', 'TERUSKAN BERMAIN', function () { AH.go('map'); }, 'ending-done')]));
    if (AH.fx && AH.fx.type && !AH.reduced()) fx('type', tx, t, 55); else tx.textContent = t;
  };

  /* ---------- AH.playChallenge ---------- */
  AH.playChallenge = function (root, ch, opts) {
    var st = { wrongs: 0, hintsUsed: 0, bypassed: false, ms: 0 }, t0 = performance.now(), dead = false, solved = false, paused = false, mech = null, exp = null, view = 1, ts = [];
    var M = AH.mechanics && AH.mechanics[ch.type], seen = S.seen.mech[ch.type], N = Math.min(3, (ch.hints || []).length);
    var how = el('p', { class: 'ap-how', html: M ? AH.rich(M.how) : '' }); how.hidden = !!seen; if (!seen && M) { S.seen.mech[ch.type] = 1; save(); }
    var ask = el('h2', { class: 'ap-ask-t', tabindex: '-1', html: AH.rich(ch.ask) }), hint = el('section', { class: 'ap-hint', 'aria-label': 'Hint', hidden: true }), board = el('div', { class: 'ap-board' }), fb = el('div', { class: 'ap-fb', role: 'alert' });
    var hb = btn('ap-tb', 'hint', '', function () { if (hint.hidden) { hint.hidden = false; if (!st.hintsUsed) open(1); else draw(); } else hint.hidden = true; hb.setAttribute('aria-expanded', !hint.hidden); }, 'hint', { 'aria-expanded': 'false' });
    var bb = btn('ap-tb', 'bypass', '', function () { bypassAsk(); }, 'bypass'), tools = el('footer', { class: 'ap-tools' }, [fb, el('div', { class: 'ap-tools-r' }, [hb, bb])]);
    var sec = el('section', { class: 'ap-ch' + (opts.boss ? ' boss' : '') }, [el('header', { class: 'ap-ask' }, [el('div', { class: 'ap-mech' }, [h('span', '', (M ? ic(M.icon) : '') + (M ? M.name : ch.type)), btn('ap-ib', 'info', '', function () { how.hidden = !how.hidden; }, 'how', { 'aria-label': 'Cara main' })]), ask, how]), hint, board, tools]);
    function clock() { if (!paused && !solved) { var n = performance.now(); st.ms += n - t0; t0 = n; } }
    function wallet() { hb.innerHTML = ic('hint') + '<span>HINT</span><small>' + st.hintsUsed + '/' + N + '</small>'; bb.innerHTML = ic('bypass') + '<span>BYPASS</span><small>x' + S.inv.firewall_bypass + '</small>'; }
    function feed(html, cls) { fb.className = 'ap-fb on ' + (cls || ''); fb.innerHTML = html; }
    function unfeed() { fb.className = 'ap-fb'; fb.innerHTML = ''; }
    /* hint */
    function open(n) { st.hintsUsed = n; view = n; sfx('hint'); wallet(); draw(); }
    function pay(n) {
      var c = L.hintCost(n, L.streak(S, ch));
      if (L.spend(S, c)) { save(); open(n); return; }
      sfx('denied'); draw('Coins tidak cukup: ada ' + S.coins + ', perlu ' + c + '. ' + (S.inv.hint_booster ? 'Guna Hint Booster, atau cuba lagi. ' : 'Cuba lagi dengan hint yang ada. ') + 'Selepas 3 kesilapan di sini, hint 2 menjadi percuma.');
    }
    function draw(note) {
      var n = st.hintsUsed + 1, c = L.hintCost(n, L.streak(S, ch)), foc = hint.contains(document.activeElement); hint.innerHTML = '';
      hint.appendChild(el('div', { class: 'ap-hint-t' }, (ch.hints || []).slice(0, 3).map(function (_, k) { return btn(k + 1 === view ? 'on' : '', k < st.hintsUsed ? null : 'lock', String(k + 1), function () { view = k + 1; draw(); }, 'hint-' + (k + 1), { 'aria-label': 'Hint ' + (k + 1) + (k < st.hintsUsed ? '' : ' terkunci'), disabled: k < st.hintsUsed ? null : true }); })));
      hint.appendChild(h('p', 'ap-hint-p', AH.rich((ch.hints || [])[view - 1]))); hint.lastChild.setAttribute('aria-live', 'polite');
      if (note) hint.appendChild(h('p', 'ap-hint-n', AH.esc(note)));
      if (st.hintsUsed < N) {
        var rw = el('div', { class: 'ap-hint-b' }, [btn('ap-sbtn', c ? 'coin' : 'hint', 'HINT ' + n + ' · ' + (c || 'PERCUMA'), function () { pay(n); }, 'hint-next')]);
        if (S.inv.hint_booster) rw.appendChild(btn('ap-sbtn', 'hint', 'BOOSTER x' + S.inv.hint_booster, function () { if (L.use(S, 'hint_booster')) { save(); var v = Math.min(N, st.hintsUsed + 1); open(N); view = v; draw(); } }, 'hint-booster')); hint.appendChild(rw);
      }
      if (foc) { var f = hint.querySelector('[data-t="hint-next"],[data-t="hint-' + view + '"]'); if (f) f.focus({ preventScroll: true }); }
    }
    /* bypass */
    function bypassAsk() {
      if (solved) return; pause(); var n = S.inv.firewall_bypass, p = L.price('firewall_bypass'), can = S.coins >= p;
      sheet({ title: 'Firewall Bypass', onClose: resume, body: h('p', '', (n ? 'Kamu ada ' + n + '. ' : can ? 'Kamu tiada Firewall Bypass. ' : 'Kamu tiada Firewall Bypass dan coins belum cukup (' + S.coins + '/' + p + '). ') + 'Cabaran ini akan dilepasi dan caranya ditunjukkan. Tiada XP untuk cabaran ini, dan misi ini paling tinggi 2 bintang.'), actions: [n || can ? { label: n ? 'GUNA BYPASS' : 'BELI DAN GUNA · ' + p, cls: 'blu', icon: n ? 'bypass' : 'coin', t: 'bypass-yes', fn: function () { if (!S.inv.firewall_bypass) L.buy(S, 'firewall_bypass'); if (L.use(S, 'firewall_bypass')) { save(); resume(); st.bypassed = true; win(); } else resume(); } } : null, { label: 'CUBA SENDIRI', fn: resume, t: 'bypass-no' }].filter(Boolean) });
    }
    /* keputusan */
    function wrong(msg) {
      if (dead || solved || paused) return; st.wrongs++; clock(); L.recordWrong(S, ch); save();
      feed('<b>ACCESS DENIED</b><span>' + AH.rich(msg || 'Belum tepat. Semak semula langkah kamu.') + '</span><i class="ap-fb-x">' + ic('close') + '</i>', 'bad'); fbAt = performance.now();
      if (L.streak(S, ch) === 3 && st.hintsUsed < 2) hb.classList.add('ap-nudge'); if (!hint.hidden) draw();
      fx('denied', msg); if (opts.onWrong) opts.onWrong(st);
    }
    var fbAt = 0;
    function dim(e) { if (fb.classList.contains('bad') && performance.now() - fbAt > 700 && (board.contains(e.target) || fb.contains(e.target))) unfeed(); }
    sec.addEventListener('pointerdown', dim); sec.addEventListener('keydown', dim);
    function win() {
      if (dead || solved) return; clock(); solved = true; st.ms = Math.round(st.ms); L.recordSolved(S, ch, st); save(); unfeed(); board.inert = true; board.classList.add('off'); hint.hidden = true;
      if (opts.onCorrect) opts.onCorrect(st);
      fx('granted', { sub: st.bypassed ? 'BYPASS' : AH.mechanics && M ? M.name : '', quick: !!opts.boss || st.bypassed }).then(function () { if (!dead) explain(); });
    }
    function explain() {
      if (mech && mech.destroy) mech.destroy(); mech = null; sec.classList.add('ap-solved'); board.className = 'ap-board'; board.inert = false; board.innerHTML = ''; how.hidden = true;
      ask.innerHTML = st.bypassed ? 'Begini caranya' : 'Kod diterima'; var eb = el('div', { class: 'ap-exp' });
      if (ch.answerText) board.appendChild(h('p', 'ap-ans', '<small>JAWAPAN</small><span>' + AH.rich(ch.answerText) + '</span>')); board.appendChild(eb);
      var used = false, nb = btn('btn pri full', 'arrow', 'TERUSKAN', function () { if (used || dead) return; used = true; if (opts.onSolved) opts.onSolved(st); }, 'next'); tools.innerHTML = ''; tools.appendChild(nb);
      if (AH.explain) try { exp = AH.explain.mount(eb, ch, { onDone: noop }); } catch (e) { exp = null; }
      if (!exp) eb.innerHTML = '<ol class="ap-exp-l">' + (ch.explain || []).map(function (x) { return '<li>' + AH.mathHTML(x.m) + '<p>' + AH.rich(x.t) + '</p></li>'; }).join('') + '</ol>';
      window.scrollTo(0, 0); nb.focus({ preventScroll: true });
    }
    function pause() { if (paused) return; clock(); paused = true; board.inert = true; board.style.pointerEvents = 'none'; }
    function resume() { if (!paused) return; paused = false; t0 = performance.now(); if (!solved) board.inert = false; board.style.pointerEvents = ''; }
    root.appendChild(sec); wallet();
    try { mech = M.mount(board, ch, { boss: !!opts.boss, onSuccess: win, onWrong: wrong }); }
    catch (e) { console.error(e); board.innerHTML = ''; board.appendChild(h('p', 'ap-empty', 'Cabaran ini gagal dimuatkan.')); board.appendChild(btn('btn full', 'bypass', 'LANGKAU TANPA ITEM', function () { st.bypassed = true; win(); }, 'broken-skip')); }
    ask.focus({ preventScroll: true });
    return { pause: pause, resume: resume, destroy: function () { if (dead) return; dead = true; ts.forEach(clearTimeout); if (mech && mech.destroy) mech.destroy(); if (exp && exp.destroy) exp.destroy(); sec.remove(); } };
  };

  /* ---------- AH.reviveOffer ---------- */
  AH.reviveOffer = function () {
    return new Promise(function (res) {
      var n = S.inv.extra_attempt || 0, p = L.price('extra_attempt'), can = S.coins >= p; sfx('alarm');
      function use() { if (!S.inv.extra_attempt) L.buy(S, 'extra_attempt'); var y = L.use(S, 'extra_attempt'); save(); if (y) sfx('unlock'); res(y); }
      sheet({ title: 'INTEGRITI 0%', cls: 'bad', lock: true, body: h('p', '', 'SENTINEL hampir memutuskan sambungan kamu. ' + (n ? 'Guna Extra Attempt untuk memulihkan integriti dan sambung dari sini. Kamu ada ' + n + '.' : can ? 'Kamu tiada Extra Attempt. Beli satu dengan ' + p + ' coins (baki ' + S.coins + ').' : 'Kamu tiada Extra Attempt dan coins belum cukup (' + S.coins + '/' + p + '). Kamu masih boleh cuba semula misi ini dari awal.')), actions: [n || can ? { label: n ? 'GUNA EXTRA ATTEMPT' : 'BELI DAN GUNA · ' + p, cls: 'pri', icon: n ? 'attempt' : 'coin', t: 'revive-yes', fn: use } : null, { label: 'TAMATKAN CUBAAN', t: 'revive-no', fn: function () { res(false); } }].filter(Boolean) });
    });
  };

  /* ---------- mula ---------- */
  function start() {
    if (S.name) return AH.go('home');
    if (S.seen.intro) return AH.go('name');
    AH.go('intro0');
  }
  SCR.intro0 = function () {
    var gone = false; cleanup.push(function () { gone = true; });
    fx('boot', ['NEXUS TERMINAL v4.1', 'Menyambung ke rangkaian ... OK', 'Mencari pengawal ... SENTINEL dikesan', 'Status sistem ... TERKUNCI', 'Mesej rahsia diterima']).then(function () { if (!gone) AH.go('intro'); });
  };
  AH.debug = { state: S, save: save, go: function (n, p) { if (p && typeof p.m === 'string') p = Object.assign({}, p, { m: L.mission(p.m) }); AH.go(n, p); } };
  shell();
  function unlock() { au('unlock'); au('set', S.audio); document.removeEventListener('pointerdown', unlock, true); document.removeEventListener('keydown', unlock, true); }
  document.addEventListener('pointerdown', unlock, true); document.addEventListener('keydown', unlock, true);
  fx('init'); fx('setSkin', S.skin); au('set', S.audio);
  if (!AH.content || !AH.content.zones.length) { main.textContent = 'Kandungan game gagal dimuatkan.'; return; }
  storageNote(); start();
})();
