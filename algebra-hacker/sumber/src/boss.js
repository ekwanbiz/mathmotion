/* ALGEBRA HACKER: pertempuran SENTINEL (Ejen 4)
   Aliran: intro -> pilih nod -> selesaikan (AH.playChallenge) -> EXPLOIT -> hentaman -> ulang -> tumbang. */
(function () {
  'use strict';
  var AH = window.AH = window.AH || {}, el = AH.el, HP = 1000;
  /* secs: masa untuk TRACE penuh tanpa kesilapan. jump: lompatan apabila salah. sweep: tempoh satu ayunan penanda. */
  var CFG = {
    1: { secs: 170, jump: 15, sweep: 2100, rule: 'Pengawal ini lambat menjejak. TRACE bergerak perlahan, jadi fikir dengan tenang.' },
    2: { secs: 150, jump: 17, sweep: 1900, rule: 'Satu nod tersembunyi. Pecahkan dua nod untuk mendedahkannya.' },
    3: { secs: 140, jump: 18, sweep: 1750, rule: 'Selepas tiga nod pecah, reaktor terlampau panas dan TRACE menjadi lebih laju.' },
    4: { secs: 135, jump: 19, sweep: 1650, rule: 'Setiap hentaman menukar kedudukan nod yang tinggal. Baca label sebelum memilih.' },
    5: { secs: 125, jump: 20, sweep: 1500, rule: 'Perisai dijana semula sekali. Apabila itu berlaku, EXPLOIT dua kali.' }
  };
  AH.boss = { CFG: CFG };
  function sfx(n) { try { if (AH.audio) AH.audio.sfx(n); } catch (e) { } }
  function fx(n) { var a = [].slice.call(arguments, 1); try { return AH.fx && AH.fx[n] && AH.fx[n].apply(null, a); } catch (e) { } }
  function ico(n) { return AH.icon ? AH.icon(n) : ''; }
  function pick(a, i) { return a && a.length ? a[i % a.length] : ''; }

  AH.boss.mount = function (root, mission, ctx) {
    ctx = ctx || {}; var zone = ctx.zone || {}, z = CFG[zone.id || mission.zone] ? +(zone.id || mission.zone) : 1, C = CFG[z], B = zone.boss || { name: 'SENTINEL' };
    var chs = mission.challenges, N = chs.length, still = AH.reduced();
    var alive = true, state = 'intro', hp = HP, trace = 0, integ = 3, combo = 0, maxCombo = 0, wrongs = 0, hints = 0, bypassed = 0, ms = 0;
    var broken = [], left = N, cur = -1, play = null, solved = false, attacking = false, confirm = null, weak = -1, slot = chs.map(function (_, i) { return i; }), hiddenNode = z === 2 ? N - 1 : -1, shield = false, shieldUsed = false, phase2 = false, tauntN = 0, hitN = 0, over = false;
    var timers = [], sayT = 0, raf = 0, tick0 = performance.now(), iv, U = {};
    function later(t, f) { var id = setTimeout(function () { timers.splice(timers.indexOf(id), 1); if (alive) f(); }, t); timers.push(id); return id; }

    /* ================= DOM ================= */
    function q(c) { return U.r.querySelector('.' + c); }
    var svg = AH.art ? AH.art.sentinel(z) : '';
    U.r = el('section', { class: 'bs bs-z' + z, 'data-m': 'select', html:
      '<header class="bs-hud"><button type="button" class="bs-quit" data-t="quit" aria-label="Keluar daripada boss">' + ico('close') + '</button><div class="bs-thumb" aria-hidden="true">' + (AH.art ? AH.art.sentinel(z) : '') + '</div>' +
      '<div class="bs-id"><b class="bs-name"></b><span class="bs-fw"></span></div><div class="bs-combo" hidden></div>' +
      '<div class="bs-hp" role="meter" aria-label="HP SENTINEL" aria-valuemin="0" aria-valuemax="100"><i class="bs-hpd"></i><i class="bs-hpv"></i><span></span></div>' +
      '<div class="bs-tr"><div class="bs-trl"><span>TRACE</span><em></em></div><div class="bs-trb" role="meter" aria-label="TRACE" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>' +
      '<div class="bs-in" role="img"><span>INTEGRITI</span><div><i></i><i></i><i></i></div></div></header>' +
      '<div class="bs-stage"><div class="bs-say" aria-live="polite"><p></p></div><div class="bs-port"><div class="bs-halo"></div><div class="bs-fig">' + svg + '</div><div class="bs-sh"><svg viewBox="0 0 200 200"><path d="M100 4 183 52v96l-83 48-83-48V52z" fill="var(--pu)" fill-opacity=".16" stroke="var(--pu)" stroke-width="3"/><path d="M100 4v192M17 52l166 96M183 52 17 148" stroke="var(--pu)" stroke-width="1" opacity=".5"/></svg></div></div><svg class="bs-beam" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true"><polyline points="50,300 38,232 60,214 42,150 58,132 46,70 54,52 50,0" fill="none" stroke="var(--ac)" stroke-width="9" vector-effect="non-scaling-stroke"/><polyline points="50,300 38,232 60,214 42,150 58,132 46,70 54,52 50,0" fill="none" stroke="var(--tx)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><div class="bs-dmg" aria-hidden="true"></div></div>' +
      '<div class="bs-dock"><div class="bs-rule"></div><p class="bs-pick"></p><div class="bs-net"><svg class="bs-wires" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"></svg></div></div>' +
      '<div class="bs-board"></div><div class="bs-ex"></div><p class="bs-live" role="status"></p>' });
    root.appendChild(U.r);
    U.name = q('bs-name'); U.fw = q('bs-fw'); U.combo = q('bs-combo'); U.hp = q('bs-hp'); U.tr = q('bs-trb'); U.trt = U.r.querySelector('.bs-trl em'); U.in = q('bs-in'); U.say = U.r.querySelector('.bs-say p'); U.port = q('bs-port'); U.stage = q('bs-stage'); U.board = q('bs-board'); U.ex = q('bs-ex'); U.net = q('bs-net'); U.pick = q('bs-pick'); U.dmg = q('bs-dmg'); U.live = q('bs-live');
    U.name.textContent = B.name; q('bs-rule').innerHTML = ico('info') + '<span>' + AH.esc(C.rule) + '</span>';
    q('bs-quit').addEventListener('click', askQuit);
    U.nodes = chs.map(function (c, i) {
      var M = AH.mechanics && AH.mechanics[c.type], sk = AH.content && AH.content.skills && AH.content.skills[c.skill];
      var b = el('button', { class: 'bs-node', 'data-t': 'boss-node-' + i, onclick: function () { choose(i); } });
      b._h = '<span class="bs-hex">' + ico(M && M.icon || 'lock') + '</span><b>' + AH.esc(c.layer || (M && M.name) || 'FIREWALL ' + (i + 1)) + '</b><small>' + AH.esc(sk || (M && M.name) || c.type) + '</small>';
      U.net.appendChild(b); return b;
    });

    /* ================= HUD ================= */
    function say(t) { U.live.textContent = t; }
    function hud() {
      var p = Math.ceil(hp / HP * 100); U.hp.querySelector('.bs-hpv').style.transform = U.hp.querySelector('.bs-hpd').style.transform = 'scaleX(' + hp / HP + ')';
      U.hp.querySelector('span').textContent = 'HP ' + hp; U.hp.setAttribute('aria-valuenow', p); U.r.classList.toggle('bs-worn', hp > 0 && hp <= HP * 0.45);
      U.fw.innerHTML = '<span>FIREWALL </span>' + (N - left) + '/' + N; U.combo.hidden = combo < 2; U.combo.textContent = 'COMBO x' + combo;
      [].forEach.call(U.in.querySelectorAll('i'), function (s, i) { s.className = i < integ ? '' : 'off'; }); U.in.setAttribute('aria-label', 'Integriti ' + integ + ' daripada 3'); meter();
    }
    function meter() { var t = Math.min(100, trace); U.tr.firstChild.style.transform = 'scaleX(' + t / 100 + ')'; U.trt.textContent = Math.floor(t) + '%'; U.tr.setAttribute('aria-valuenow', Math.floor(t)); U.r.classList.toggle('bs-hot', t >= 70); }
    function pop(e) { e.classList.remove('bs-pop'); void e.offsetWidth; e.classList.add('bs-pop'); }
    function mode(m) { U.r.setAttribute('data-m', m); if (U.in.getBoundingClientRect) window.scrollTo(0, 0); }
    function pose(p, t) { U.r.setAttribute('data-p', p); [].forEach.call(U.r.querySelectorAll('.ar-sen'), function (s) { s.classList.toggle('is-hurt', p === 'hurt' || p === 'dead'); }); if (t) later(t, function () { if (U.r.getAttribute('data-p') === p) pose('idle'); }); }
    function taunt(t) { if (t) { t = String(t).replace(/`/g, ''); if (AH.fx && AH.fx.type) AH.fx.type(U.say, t, 45); else U.say.textContent = t; clearTimeout(sayT); sayT = later(4500 + t.length * 45, function () { if (U.say._ty) U.say._ty(); U.say.textContent = ''; }); } }

    /* ================= NOD ================= */
    var WX = [50, 150, 250, 100, 200];
    function nodes() {
      var w = '';
      U.nodes.forEach(function (b, i) {
        var s = slot[i], cls = broken[i] ? ' is-broken' : i === hiddenNode ? ' is-cloak' : i === weak ? ' is-weak' : '';
        b.className = 'bs-node bs-s' + s + cls; b.disabled = !!broken[i] || i === hiddenNode;
        b.innerHTML = i === hiddenNode ? '<span class="bs-hex">' + ico('lock') + '</span><b>TERSEMBUNYI</b><small>Pecahkan ' + Math.max(0, 2 - (N - left)) + ' lagi</small>' : broken[i] ? '<span class="bs-hex">' + ico('unlock') + '</span><b>' + AH.esc(chs[i].layer || 'FIREWALL') + '</b><small>PECAH</small>' : b._h + (i === weak ? '<em>TITIK LEMAH</em>' : '');
        w += '<path d="M150 0V' + (s < 3 ? 5 : 6) + 'L' + (s < 3 ? WX[s] + ' 9V14' : (s === 3 ? 101 : 199) + ' 12V56') + '" class="' + (broken[i] ? 'off' : i === weak ? 'wk' : '') + '"/>';
      });
      q('bs-wires').innerHTML = w; U.pick.innerHTML = '<b>Pilih nod untuk diserang.</b> Titik lemah memberi zon kritikal yang lebih lebar.';
    }
    function newWeak() { var a = chs.map(function (_, i) { return i; }).filter(function (i) { return !broken[i] && i !== hiddenNode; }), b = a.filter(function (i) { return i !== weak; }); a = b.length ? b : a; weak = a.length ? a[Math.random() * a.length | 0] : -1; }
    function shuffleSlots() {
      var a = chs.map(function (_, i) { return i; }).filter(function (i) { return !broken[i]; }); if (a.length < 2) return;
      var old = U.nodes.map(function (b) { return b.getBoundingClientRect(); }), s = a.map(function (i) { return slot[i]; }); s.push(s.shift()); if (a.length > 2 && Math.random() < 0.5) s.push(s.shift()); a.forEach(function (i, k) { slot[i] = s[k]; }); nodes();
      if (still) return; sfx('scan');
      a.forEach(function (i) { var b = U.nodes[i], r = b.getBoundingClientRect(); if (b.animate) try { b.animate([{ transform: 'translate(' + (old[i].left - r.left) + 'px,' + (old[i].top - r.top) + 'px)' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.6,0,.2,1)' }); } catch (e) { } });
    }
    function select() {
      state = 'select'; cur = -1; mode('select'); pose('idle'); nodes(); hud(); taunt(pick(B.taunts, tauntN++)); say('Pilih nod. ' + left + ' firewall tinggal.');
    }
    /* nod sedang bertukar tempat: belum boleh ditekan */
    function hold(v) { U.nodes.forEach(function (b) { if (v) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); }); }
    function choose(i) {
      if (state !== 'select' || broken[i] || i === hiddenNode || confirm) return; state = 'enter'; cur = i; sfx('select'); U.nodes[i].classList.add('is-pick'); U.net.classList.add('bs-lock'); fx('glitch', U.port);
      later(still ? 60 : 420, function () { U.net.classList.remove('bs-lock'); solve(); });
    }

    /* ================= SELESAIKAN ================= */
    function solve() {
      state = 'solve'; solved = false; mode('solve'); U.board.innerHTML = ''; attacking = false; grace = 5;
      play = AH.playChallenge(U.board, chs[cur], {
        index: N - left, total: N, boss: true,
        onCorrect: function (s) {
          if (!alive || solved) return; solved = true; if (s && s.wrongs === 0 && !s.bypassed) addCombo(); lower(45); hud();
        },
        onWrong: function () { if (!alive || solved || over) return; wrongs++; combo = 0; trace += C.jump; hud(); pop(q('bs-tr')); if (trace >= 100) attack(true); },
        onSolved: function (s) {
          if (!alive || state !== 'solve') return; s = s || {}; hints += s.hintsUsed || 0; bypassed += s.bypassed ? 1 : 0; endPlay(); exploit();
        }
      });
    }
    function endPlay() { if (play && play.destroy) play.destroy(); play = null; U.board.innerHTML = ''; }
    function addCombo() { combo++; maxCombo = Math.max(maxCombo, combo); hud(); if (combo > 1) pop(U.combo); }
    function lower(n) { trace = Math.max(0, trace - n); meter(); }
    /* jam TRACE: hanya bergerak ketika pemain benar-benar menyelesaikan cabaran */
    var grace = 0;
    function blocked() { return document.hidden || confirm || attacking || solved || state !== 'solve' || (AH.fx && AH.fx.active && AH.fx.active() > 0) || !!document.querySelector('[aria-modal="true"]'); }
    iv = setInterval(function () {
      var n = performance.now(), dt = Math.min(0.4, (n - tick0) / 1000); tick0 = n; if (blocked()) { U.r.classList.toggle('bs-frz', state === 'solve'); return; } U.r.classList.remove('bs-frz'); ms += dt * 1000;
      if (grace > 0) { grace -= dt; return; }
      var was = trace; trace += dt * 100 / C.secs * (phase2 ? 1.35 : 1) * (still ? 0.65 : 1); meter(); if (was < 70 && trace >= 70) { sfx('alarm'); say('Amaran: TRACE hampir penuh.'); }
      if (trace >= 100) attack(false);
    }, 120);

    /* ================= SERANGAN SENTINEL ================= */
    function attack(afterWrong) {
      if (attacking || over) return; attacking = true; if (play && play.pause) play.pause();
      later(afterWrong && !still ? 850 : 0, function () {
        if (over) return; sfx('alarm'); pose('attack');
        var o = el('div', { class: 'bs-atk', role: 'alert', html: '<div class="bs-atf">' + (AH.art ? AH.art.sentinel(z, { hurt: false }) : '') + '</div><svg class="bs-claw" viewBox="0 0 390 844" preserveAspectRatio="none"><path d="M330-20 40 860 70 860 348-20zM400 60 130 900 154 900 412 60zM230-40-30 720-4 720 246-40z" fill="var(--rd)"/></svg><p><b>SERANGAN BALAS</b><span>Integriti -1</span></p>' });
        U.r.appendChild(o);
        later(still ? 200 : 520, function () { integ--; combo = 0; trace = 0; sfx('hit'); fx('shake', U.r); hud(); pop(U.in); });
        later(still ? 1000 : 1350, function () { if (o.parentNode) o.remove(); pose('idle'); if (integ <= 0) revive(); else { attacking = false; grace = 3; if (play && play.resume) play.resume(); say('Integriti tinggal ' + integ + ' daripada 3.'); } });
      });
    }
    function revive() {
      Promise.resolve(AH.reviveOffer ? AH.reviveOffer(U.r) : false).then(function (y) {
        if (!alive || over) return;
        if (y) { integ = 2; trace = 0; attacking = false; grace = 4; hud(); pop(U.in); if (play && play.resume) play.resume(); }
        else lose();
      });
    }

    /* ================= EXPLOIT ================= */
    function exploit() {
      state = 'exploit'; mode('exploit'); pose('idle'); hud();
      var wk = cur === weak, cw = wk ? 0.1 : 0.062, gw = 0.19, c0 = 0.28 + Math.random() * 0.44, per = C.sweep * (still ? 1.5 : 1), t0 = performance.now(), hid = 0, pos = 0, used = false;
      U.ex.innerHTML = '<div class="bs-ext"><b>EXPLOIT</b><span>' + (shield ? 'Pecahkan perisai dahulu.' : wk ? 'Titik lemah: zon kritikal lebih lebar.' : 'Tap ketika penanda di zon hijau.') + '</span></div>' +
        '<div class="bs-bar"><i class="bs-zg" style="left:' + (c0 - gw) * 100 + '%;width:' + gw * 200 + '%"></i><i class="bs-zc" style="left:' + (c0 - cw) * 100 + '%;width:' + cw * 200 + '%"></i><div class="bs-mk"><i></i></div></div>' +
        '<button type="button" class="btn pri full bs-fire" data-t="exploit">' + ico('target') + 'EXPLOIT</button>';
      var mk = U.ex.querySelector('.bs-mk'), bar = U.ex.querySelector('.bs-bar'), bt = U.ex.querySelector('.bs-fire');
      function at() { var p = ((performance.now() - t0) % (per * 2)) / per; return p > 1 ? 2 - p : p; }
      (function f() { if (used || !alive) return; if (confirm) { if (!hid) hid = performance.now(); } else { if (hid) { t0 += performance.now() - hid; hid = 0; } pos = at(); mk.style.transform = 'translateX(' + pos * 100 + '%)'; } raf = requestAnimationFrame(f); })();
      function fire(e) {
        if (e) e.preventDefault(); if (used || confirm || !alive || state !== 'exploit') return; used = true; cancelAnimationFrame(raf); pos = at(); mk.style.transform = 'translateX(' + pos * 100 + '%)';
        var d = Math.abs(pos - c0), g = d <= cw ? 2 : d <= gw ? 1 : 0; bar.classList.add('bs-g' + g); bt.disabled = true; strike(g);
      }
      bar.addEventListener('pointerdown', fire); bt.addEventListener('click', fire); bt.focus({ preventScroll: true });
    }
    function strike(g) {
      state = 'strike'; var wasShield = shield, last = left === 1 && !shield, d = 0;
      if (wasShield) shield = false;
      else {
        left--; broken[cur] = true; if (g === 2) addCombo();
        /* kerosakan dihadkan supaya HP hanya mencapai 0 pada nod terakhir */
        d = last ? hp : Math.min(hp - left * 70, Math.round([130, 165, 205][g] * (1 + 0.08 * Math.min(5, combo)))); hp -= d;
      }
      lower([0, 12, 30][g]);
      U.stage.classList.add('bs-shoot'); sfx('scan');
      later(still ? 30 : 190, function () {
        sfx(g === 2 || last ? 'crit' : 'hit'); pose('hurt', wasShield || last ? 0 : 900); hud(); fx('shake', g === 2 || last ? U.r : U.port);
        var r = U.port.getBoundingClientRect(); fx('burst', r.left + r.width / 2, r.top + r.height / 2, wasShield ? 'var(--pu)' : 'var(--ac)', g === 2 ? 24 : 14);
        U.dmg.innerHTML = '<b>' + (wasShield ? 'PERISAI PECAH' : '-' + d) + '</b><span>' + (g === 2 ? 'CRITICAL' : g ? 'TEPAT' : 'LEMAH') + (g ? ' · TRACE -' + [0, 12, 30][g] : '') + '</span>'; U.dmg.className = 'bs-dmg on bs-d' + g;
        U.r.classList.toggle('bs-shd', shield);
        if (!last && !wasShield) taunt(pick(B.hitLines, hitN++));
        say(wasShield ? 'Perisai pecah. EXPLOIT sekali lagi.' : 'Firewall pecah. Kerosakan ' + d + '.');
      });
      later(still ? 500 : 480, function () { U.stage.classList.remove('bs-shoot'); });
      later(still ? 1100 : 1500, function () {
        U.dmg.className = 'bs-dmg'; if (wasShield) { pose('idle'); return exploit(); } if (last) return win(); after();
      });
    }
    /* keistimewaan setiap zon selepas satu nod pecah */
    function after() {
      var done = N - left, msg = null; U.ex.innerHTML = '';
      if (z === 2 && hiddenNode >= 0 && done >= 2) { hiddenNode = -1; msg = ['NOD TERDEDAH', 'Nod terakhir kini boleh diserang.', 'scan']; }
      if (z === 3 && !phase2 && done >= 3) { phase2 = true; U.r.classList.add('bs-ph2'); msg = ['FASA 2', 'Reaktor terlampau panas. TRACE lebih laju.', 'alarm']; }
      if (z === 5 && !shieldUsed && done >= 3) { shieldUsed = shield = true; U.r.classList.add('bs-shd'); msg = ['PERISAI DIJANA SEMULA', 'Hentaman seterusnya perlu EXPLOIT dua kali.', 'unlock']; }
      newWeak(); select(); if (z === 4) { state = 'move'; hold(true); later(240, function () { shuffleSlots(); later(still ? 0 : 540, function () { state = 'select'; hold(false); }); }); }
      if (msg) banner(msg[0], msg[1], msg[2]);
    }
    function banner(a, b, s) { sfx(s); var e = el('div', { class: 'bs-ban', role: 'status', html: '<b>' + AH.esc(a) + '</b><span>' + AH.esc(b) + '</span>' }); U.stage.appendChild(e); later(2600, function () { e.remove(); }); }

    /* ================= TAMAT ================= */
    function result(w) { return { win: w, wrongs: wrongs, hints: hints, bypassed: bypassed, ms: Math.round(ms), maxCombo: maxCombo }; }
    function finish(w) { if (over !== 'x') { over = 'x'; if (alive && ctx.onFinish) ctx.onFinish(result(w)); } }
    function lose() {
      over = true; state = 'over'; endPlay(); U.r.classList.remove('bs-hot'); fx('mood', 'fail'); sfx('denied'); mode('end'); pose('attack');
      U.ex.innerHTML = '<div class="bs-end bad"><b>SAMBUNGAN DIPUTUSKAN</b><p>' + AH.esc(B.name) + ' menemui kedudukan kamu.</p></div>'; tapEnd(false, 500, 2200);
    }
    function win() {
      over = true; state = 'over'; U.ex.innerHTML = ''; mode('end'); pose('dead'); fx('mood', 'win'); sfx('bossdown'); U.say.textContent = ''; say(B.name + ' tumbang.');
      var fig = q('bs-fig'), s = fig.innerHTML, i; U.port.classList.add('bs-die');
      if (!still) {
        for (i = 0; i < 4; i++) fig.appendChild(el('div', { class: 'bs-slice bs-sl' + i, 'aria-hidden': 'true', html: s }));
        for (i = 0; i < 7; i++) later(120 + i * 170, function () { var r = U.port.getBoundingClientRect(); fx('burst', r.left + r.width * (0.2 + Math.random() * 0.6), r.top + r.height * (0.2 + Math.random() * 0.6), Math.random() < 0.5 ? 'var(--pu)' : 'var(--tx)', 10); });
        later(300, function () { fx('shake', U.r); });
      }
      later(still ? 100 : 1500, function () {
        U.ex.innerHTML = '<div class="bs-end"><small>SENTINEL DIMATIKAN</small><b>' + AH.esc(B.name) + '</b><p></p><span>Tap untuk teruskan</span></div>'; if (AH.art) U.port.appendChild(el('div', { class: 'bs-free', html: AH.art.zone(z) })); var p = U.ex.querySelector('p'), t = String(B.defeat || 'Semua firewall sudah pecah.').replace(/`/g, '');
        if (AH.fx && AH.fx.type) AH.fx.type(p, t, 42); else p.textContent = t; tapEnd(true, 500, 3400 + t.length * 45);
      });
    }
    function tapEnd(w, guard, auto) { later(guard, function () { U.r.addEventListener('click', function () { finish(w); }); }); later(auto, function () { finish(w); }); }

    /* ================= KELUAR ================= */
    function askQuit() {
      if (confirm || over || attacking) return; sfx('tap'); if (play && play.pause) play.pause(); var back = document.activeElement;
      function close() { document.removeEventListener('keydown', key); confirm._off = null; confirm.remove(); confirm = null; }
      function stay() { close(); if (play && play.resume && !solved) play.resume(); if (back && back.focus) back.focus({ preventScroll: true }); }
      function key(e) { if (e.key === 'Escape') stay(); }
      var no = el('button', { class: 'btn pri full', 'data-t': 'quit-no', text: 'SAMBUNG BERTEMPUR', onclick: stay });
      confirm = el('div', { class: 'bs-cf', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Keluar daripada pertempuran' }, el('div', { class: 'bs-cfb' }, [el('b', { text: 'Tinggalkan pertempuran?' }), el('p', { text: 'Firewall yang sudah pecah akan pulih. TRACE dijeda sekarang.' }), no, el('button', { class: 'btn full', 'data-t': 'quit-yes', text: 'KELUAR', onclick: function () { close(); over = 'x'; if (ctx.onQuit) ctx.onQuit(); } })]));
      confirm._off = key; document.addEventListener('keydown', key); U.r.appendChild(confirm); no.focus({ preventScroll: true });
    }

    /* ================= INTRO ================= */
    newWeak(); nodes(); hud(); fx('mood', 'boss'); try { if (AH.audio) AH.audio.music('boss'); } catch (e) { }
    (function intro() {
      var o = el('div', { class: 'bs-intro', role: 'status', html: '<div class="bs-hz"></div><div class="bs-if">' + svg.replace(/id="ars/g, 'id="arx').replace(/url\(#ars/g, 'url(#arx') + '</div><small>' + AH.esc(zone.name ? 'PENGAWAL ' + zone.name : 'PENGAWAL SENTINEL') + '</small><h2>' + AH.esc(B.name) + '</h2><p>' + AH.esc(C.rule) + '</p><div class="bs-hz"></div>' }), gone = false;
      function go() { if (gone || !alive) return; gone = true; o.classList.add('bs-bye'); later(still ? 20 : 260, function () { o.remove(); select(); }); }
      o.addEventListener('click', go); U.r.appendChild(o); sfx('alarm'); later(still ? 1500 : 3300, go);
    })();

    return {
      destroy: function () {
        if (!alive) return; alive = false; clearInterval(iv); cancelAnimationFrame(raf); timers.forEach(clearTimeout); timers = []; if (confirm && confirm._off) document.removeEventListener('keydown', confirm._off);
        if (U.say._ty) U.say._ty(); if (play && play.destroy) play.destroy(); play = null; U.r.remove();
      },
      debug: function () { return { state: state, hp: hp, trace: trace, integ: integ, combo: combo, left: left, solved: solved, attacking: attacking, setTrace: function (v) { trace = v; grace = 0; meter(); } }; }
    };
  };
})();
