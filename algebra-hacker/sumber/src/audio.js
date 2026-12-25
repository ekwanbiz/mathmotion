/* ALGEBRA HACKER: bunyi sintesis WebAudio, tiada fail (Ejen 4) */
(function () {
  'use strict';
  var AH = window.AH = window.AH || {}, A = AH.audio = {}, ctx = null, sBus, mBus, nBuf, on = { sfx: true, music: true }, want = null, cur = null, tm = 0, step = 0, nextT = 0, lastAt = {};
  function make() {
    if (ctx) return ctx; var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    try {
      ctx = new C(); var out = ctx.createDynamicsCompressor(); out.connect(ctx.destination);
      sBus = ctx.createGain(); sBus.gain.value = 0.5; sBus.connect(out); mBus = ctx.createGain(); mBus.gain.value = 0; mBus.connect(out);
      nBuf = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate); var d = nBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { ctx = null; } return ctx;
  }
  /* nada: f0 -> f1 dalam d saat */
  function tone(o) {
    var t = (o.at || ctx.currentTime) + (o.t || 0), d = o.d || 0.12, v = o.v || 0.2, os = ctx.createOscillator(), g = ctx.createGain();
    os.type = o.w || 'square'; os.frequency.setValueAtTime(o.f, t); if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.a || 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    var last = os; if (o.lp) { var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; os.connect(f); last = f; }
    last.connect(g); g.connect(o.bus || sBus); os.start(t); os.stop(t + d + 0.03); os.onended = function () { try { g.disconnect(); } catch (e) { } };
  }
  function noise(o) {
    var t = (o.at || ctx.currentTime) + (o.t || 0), d = o.d || 0.15, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = nBuf; s.loop = true;
    f.type = o.ft || 'bandpass'; f.frequency.setValueAtTime(o.f || 1200, t); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + d); f.Q.value = o.q || 1;
    g.gain.setValueAtTime(o.v || 0.2, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(f); f.connect(g); g.connect(o.bus || sBus); s.start(t); s.stop(t + d + 0.02); s.onended = function () { try { g.disconnect(); } catch (e) { } };
  }
  function seq(fs, gap, o) { fs.forEach(function (f, i) { var q = {}; for (var k in o) q[k] = o[k]; q.f = f; q.t = i * gap + (o.t || 0); tone(q); }); }
  var S = {
    tap: function () { tone({ f: 620, to: 420, d: 0.05, v: 0.12 }); },
    key: function () { tone({ f: 880, d: 0.045, v: 0.1 }); noise({ f: 3200, d: 0.02, v: 0.08 }); },
    select: function () { seq([520, 780], 0.045, { d: 0.07, v: 0.12 }); },
    drop: function () { tone({ f: 260, to: 120, d: 0.1, v: 0.2, w: 'triangle' }); noise({ f: 900, d: 0.04, v: 0.12 }); },
    merge: function () { tone({ f: 320, to: 960, d: 0.16, v: 0.16, w: 'sawtooth', lp: 2400 }); seq([960, 1280], 0.07, { t: 0.12, d: 0.12, v: 0.12, w: 'triangle' }); },
    ok: function () { seq([660, 990], 0.07, { d: 0.12, v: 0.15, w: 'triangle' }); },
    granted: function () { seq([392, 523, 659, 1047], 0.085, { d: 0.26, v: 0.15, lp: 3400 }); tone({ f: 98, d: 0.35, v: 0.25, w: 'triangle' }); },
    denied: function () { seq([196, 147, 147], 0.11, { d: 0.12, v: 0.2, w: 'sawtooth', lp: 1500 }); noise({ f: 500, d: 0.2, v: 0.12 }); },
    door: function () { noise({ f: 200, to: 900, d: 0.55, v: 0.4, q: 0.8 }); tone({ f: 58, to: 90, d: 0.5, v: 0.3, w: 'sawtooth', lp: 300 }); noise({ t: 0.02, f: 2600, d: 0.05, v: 0.2 }); },
    coin: function () { seq([1175, 1760], 0.05, { d: 0.13, v: 0.09, w: 'square', lp: 5000 }); },
    hint: function () { seq([587, 740, 880], 0.08, { d: 0.2, v: 0.12, w: 'sine' }); },
    levelup: function () { seq([262, 330, 392, 523, 659, 784, 1047], 0.08, { d: 0.32, v: 0.14, lp: 3600 }); seq([131, 196], 0.3, { d: 0.5, v: 0.2, w: 'triangle' }); },
    unlock: function () { noise({ f: 2400, d: 0.05, v: 0.25 }); seq([330, 494, 659, 988], 0.11, { t: 0.14, d: 0.32, v: 0.14, w: 'triangle' }); },
    alarm: function () { seq([740, 494, 740, 494], 0.16, { d: 0.15, v: 0.17, w: 'sawtooth', lp: 2200 }); },
    hit: function () { tone({ f: 190, to: 50, d: 0.22, v: 0.4, w: 'triangle' }); noise({ f: 1400, to: 300, d: 0.18, v: 0.3 }); },
    crit: function () { tone({ f: 260, to: 36, d: 0.42, v: 0.5, w: 'triangle' }); noise({ f: 3800, to: 250, d: 0.36, v: 0.4 }); seq([1319, 1760, 2093], 0.05, { d: 0.2, v: 0.1 }); },
    bossdown: function () { for (var i = 0; i < 6; i++) { noise({ t: i * 0.19, f: 1600 - i * 200, to: 90, d: 0.36, v: 0.32 }); tone({ t: i * 0.19, f: 220 - i * 22, to: 34, d: 0.36, v: 0.32, w: 'sawtooth', lp: 900 }); } tone({ t: 1.15, f: 70, to: 24, d: 1.1, v: 0.5, w: 'triangle' }); seq([392, 523, 659, 1047], 0.13, { t: 1.4, d: 0.5, v: 0.14, lp: 3200 }); },
    star: function () { seq([1047, 1568], 0.07, { d: 0.26, v: 0.12, w: 'triangle' }); },
    scan: function () { tone({ f: 300, to: 1500, d: 0.32, v: 0.09, w: 'sawtooth', lp: 2600 }); },
    link: function () { noise({ f: 2800, d: 0.035, v: 0.2 }); tone({ f: 440, to: 880, d: 0.09, v: 0.13 }); },
    op: function () { tone({ f: 440, to: 330, d: 0.1, v: 0.15, w: 'triangle' }); tone({ f: 660, t: 0.07, d: 0.1, v: 0.12, w: 'triangle' }); },
    type: function () { noise({ f: 4200, d: 0.014, v: 0.05 }); }
  };
  A.names = Object.keys(S);
  A.sfx = function (n) {
    if (!on.sfx || !ctx || ctx.state !== 'running' || document.hidden || !S[n]) return; var t = Date.now(); if (t - (lastAt[n] || 0) < 28) return; lastAt[n] = t;
    try { S[n](); } catch (e) { }
  };
  /* muzik: 32 langkah, nada MIDI, 0 = senyap. Kelantangan rendah supaya tidak mengganggu fikiran. */
  var M = {
    home: { bpm: 84, v: 0.13, bass: [45, 0, 0, 0, 0, 0, 45, 0, 41, 0, 0, 0, 0, 0, 41, 0, 48, 0, 0, 0, 0, 0, 48, 0, 43, 0, 0, 0, 0, 0, 43, 0], arp: [69, 0, 72, 0, 76, 0, 72, 0, 65, 0, 69, 0, 72, 0, 69, 0, 67, 0, 72, 0, 76, 0, 72, 0, 67, 0, 71, 0, 74, 0, 71, 0], w: 'triangle', kick: [0, 16], hat: 0 },
    mission: { bpm: 96, v: 0.1, bass: [38, 0, 0, 38, 0, 0, 38, 0, 38, 0, 0, 38, 0, 0, 41, 0, 34, 0, 0, 34, 0, 0, 34, 0, 36, 0, 0, 36, 0, 0, 40, 0], arp: [62, 0, 0, 69, 0, 0, 65, 0, 0, 0, 69, 0, 0, 0, 0, 0, 62, 0, 0, 70, 0, 0, 65, 0, 0, 0, 67, 0, 0, 0, 0, 0], w: 'sine', kick: [0, 8, 16, 24], hat: 0 },
    boss: { bpm: 124, v: 0.13, bass: [33, 0, 33, 33, 0, 33, 0, 33, 33, 0, 33, 33, 0, 36, 0, 35, 29, 0, 29, 29, 0, 29, 0, 29, 31, 0, 31, 31, 0, 32, 0, 32], arp: [57, 0, 0, 60, 0, 0, 64, 0, 63, 0, 0, 60, 0, 0, 0, 0, 57, 0, 0, 60, 0, 0, 65, 0, 64, 0, 0, 59, 0, 0, 0, 0], w: 'square', kick: [0, 4, 8, 12, 16, 20, 24, 28], hat: 2 }
  };
  function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  function tick() {
    if (!ctx || !cur || ctx.state !== 'running') return; var m = M[cur], sp = 60 / m.bpm / 4; if (nextT < ctx.currentTime) nextT = ctx.currentTime + 0.05;
    while (nextT < ctx.currentTime + 0.35) {
      var i = step % 32;
      if (m.bass[i]) tone({ at: nextT, f: hz(m.bass[i]), d: sp * 2.6, v: 0.55, w: 'sawtooth', lp: cur === 'boss' ? 520 : 340, bus: mBus });
      if (m.arp[i]) tone({ at: nextT, f: hz(m.arp[i]), d: sp * 3.4, v: 0.26, w: m.w, lp: 1700, bus: mBus });
      if (m.kick.indexOf(i) >= 0) tone({ at: nextT, f: 120, to: 38, d: 0.16, v: 0.7, w: 'sine', bus: mBus });
      if (m.hat && i % m.hat === 1) noise({ at: nextT, f: 7000, ft: 'highpass', d: 0.03, v: 0.12, bus: mBus });
      nextT += sp; step++;
    }
  }
  function sync() {
    if (!ctx) return; var n = on.music && !document.hidden ? want : null, t = ctx.currentTime;
    if (n !== cur) { cur = n; step = 0; nextT = 0; mBus.gain.cancelScheduledValues(t); mBus.gain.setValueAtTime(mBus.gain.value, t); mBus.gain.linearRampToValueAtTime(n ? M[n].v : 0, t + (n ? 0.8 : 0.25)); }
    clearInterval(tm); tm = 0; if (cur) { tm = setInterval(tick, 90); tick(); }
  }
  A.set = function (o) { o = o || {}; if ('sfx' in o) on.sfx = !!o.sfx; if ('music' in o) on.music = !!o.music; sync(); };
  A.music = function (n) { want = M[n] ? n : null; sync(); };
  A.unlock = function () { if (document.hidden || !make()) return; try { var p = ctx.state !== 'running' && ctx.resume(); if (p && p.then) p.then(sync, function () { }); else sync(); } catch (e) { } };
  ['pointerup', 'touchend', 'keydown', 'click'].forEach(function (e) { document.addEventListener(e, function () { if (!ctx || ctx.state !== 'running') A.unlock(); }, { passive: true, capture: true }); });
  document.addEventListener('visibilitychange', function () {
    if (!ctx) return; try { if (document.hidden) { sync(); ctx.suspend(); } else { var p = ctx.resume(); if (p && p.then) p.then(sync, function () { }); } } catch (e) { }
  });
})();
