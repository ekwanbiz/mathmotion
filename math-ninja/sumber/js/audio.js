// Bunyi & muzik disintesis dengan WebAudio. Semua kaedah selamat dipanggil walaupun AudioContext tiada atau belum dibuka.
const midi = m => 440 * 2 ** ((m - 69) / 12);
// Skala Jepun (semiton): in/miyako-bushi, hirajoshi, yo, iwato, insen
const SC = { in: [0, 1, 5, 7, 8], hira: [0, 2, 3, 7, 8], yo: [0, 2, 5, 7, 9], iwato: [0, 1, 5, 6, 10], insen: [0, 1, 5, 7, 10] };
// Melodi: 8 langkah (not kelapan) sebar; angka = darjah skala (5 = oktaf atas), '.' = diam, '~' selepas angka = hiasan lentur.
// bass: satu darjah sebar. drum: D = taiko besar, d = kecil, k = ketuk kayu.
const TRACKS = {
  title: { bpm: 76, root: 62, sc: 'hira', lead: 'flute', drum: 'D.......|....d...|D.......|....d.k.', bass: '0 0 3 3 4 4 3 0',
    mel: '0 . 2 3~ . . 5 .|4 . 3 . 2 . . .|3 . 4 5 . 7~ . .|5 . 4 3 . . . .|0 . 2 3 . 5 . 7~|8 . 7 5 . 4 . .|5 . 3 . 2 . 1 .|0 . . 3 0 . . .', fl: '. . . . 7 . . .|. . . . . . . .|. . . . 10 . 9 .|8 . . . . . . .' },
  w1: { bpm: 104, root: 62, sc: 'yo', lead: 'koto', drum: 'D..d..d.|D..dk.d.|D..d..d.|D.dd.kdk', bass: '0 0 3 3 1 1 3 0',
    mel: '5 . 7 6 5 . 3 .|2 . 3 . 5 . . .|5 6 7 . 8 . 7 5|6 . 5 . 3 . . .|3 . 5 6 7~ . 5 .|3 . 2 . 0 . 2 .|3 5 3 2 0 . 1 2|0 . . 5 0 . . .', fl: '. . . . . . . .|10 . . 8 7 . . .|. . . . . . . .|8 . 7 . 5 . . .' },
  w2: { bpm: 88, root: 57, sc: 'in', lead: 'koto', drum: 'D.....k.|..d...k.|D.....k.|..d.d.k.', bass: '0 0 1 1 3 3 1 0',
    mel: '5 . . 6~ 5 . 4 .|3 . . . 4 . . .|5 . 4 . 3 . 1 .|0 . . . . . 3 .|8 . . 6 5~ . . 4|3 . 4 . 6 . . .|5 . 4 3 1 . 3 .|0 . . 1~ 0 . . .', fl: '. . . . . . . .|. . . . 8 . 6 .|5 . . . . . . .|. . . . 10 . 11 10' },
  w3: { bpm: 82, root: 55, sc: 'hira', lead: 'flute', drum: 'D..D....|D...d.d.|D..D....|D.d.d.dd', bass: '0 0 4 4 3 3 1 0',
    mel: '0 5 7 5 0 5 7 5|4 5 7 5 4 5 7 5|3 5 6 5 3 5 6 5|1 3 5 3 1 3 5 3|0 5 7 8 7 5 7 5|4 5 9 8 7 5 4 5|3 6 8 6 5 3 6 3|0 3 5 7 5 3 0 .', fl: '10 . . . . . 9 .|8 . . . 7 . . .|8 . . . 6 . 8 .|5 . . . . . . .' },
  w4: { bpm: 112, root: 57, sc: 'insen', lead: 'shami', drum: 'D.dD.dD.|D.dD.ddk|D.dD.dD.|DddDddDD', bass: '0 0 0 1 3 3 1 0',
    mel: '5 . 5 6 5 . 3 .|5 . 7 . 8 . 7 .|5 . 5 6 5 3 1 .|0 . 1 3 5 . . .|8 . 8 9 8 . 7 .|5 6 7 5 6 . 5 .|3 . 5 3 1 . 3 1|0 . 0 1~ 0 . . .', fl: '. . . . . . . .|10 . . . 11 . 10 .|. . . . . . . .|8 . . . 6 . 5 .' },
  boss: { bpm: 138, root: 52, sc: 'iwato', lead: 'shami', drum: 'D.dDd.Dd|D.dDddDk|D.dDd.Dd|DdDdDDDD', bass: '0 0 1 0 3 3 1 1',
    mel: '5 5 . 6 5 . 3 5|. 5 6 . 8 . 6 5|5 5 . 6 5 . 3 1|0 . 1 3 . 1 0 .|10 . 9 8 . 8 6 .|8 . 6 5 . 5 3 .|5 6 5 3 5 3 1 3|0 0 . 1~ 0 . 5 .', fl: '10 . . . . . . .|11 . . . 10 . . .|8 . . . . . . .|6 . 8 . 6 . 5 .' } };
const parse = s => s.split('|').join(' ').trim().split(/\s+/).map(x => x === '.' ? null : { d: parseInt(x), b: x.includes('~') });
const deg = (T, d) => T.root + SC[T.sc][((d % 5) + 5) % 5] + 12 * Math.floor(d / 5);
const MUSIC_VOL = .34, NAMES = ['click', 'correct', 'wrong', 'slash', 'hit', 'hurt', 'jump', 'land', 'dash', 'coin', 'levelup', 'gate', 'bossRoar', 'special', 'die', 'win', 'lose', 'break', 'combo'];

export function createAudio(makeCtx = () => { const C = globalThis.AudioContext || globalThis.webkitAudioContext; return C ? new C({ latencyHint: 'interactive' }) : null; }) {
  let ctx = null, master, sfxBus, noise, pluckBuf = {}, wanted = null, cur = null, timer = 0, muted = false; const last = {};
  const hidden = () => globalThis.document?.hidden === true;
  const quiet = p => { p?.catch?.(() => {}); };

  function init() {
    if (ctx) return true;
    try { ctx = makeCtx(); } catch { ctx = null; } if (!ctx) return false;
    master = ctx.createGain(); master.gain.value = muted ? 0 : .8; const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .18; master.connect(comp); comp.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 1; sfxBus.connect(master);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }
  /* --- blok bunyi asas --- */
  const env = (out, t, a, peak, dur) => { const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(peak * .015, t + dur * .93); g.gain.linearRampToValueAtTime(0, t + dur); g.connect(out); return g; };
  function tone(out, t, type, f0, f1, dur, vol, a = .004) { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); o.connect(env(out, t, a, vol, dur)); o.start(t); o.stop(t + dur + .02); return o; }
  function hiss(out, t, type, f0, f1, dur, vol, q = 1, a = .004) { const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true; const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); s.connect(f); f.connect(env(out, t, a, vol, dur)); s.start(t, Math.random() * .8); s.stop(t + dur + .02); }
  // petikan Karplus-Strong, dirender sekali bagi setiap 5 semiton lalu ditala dengan playbackRate
  function pluck(out, t, note, vol, bright = .5, bend = false, dur = 1.5) {
    const base = Math.round(note / 5) * 5, key = base + (bright > .6 ? 's' : 'k'); let b = pluckBuf[key];
    if (!b) { const sr = ctx.sampleRate, N = Math.max(2, Math.round(sr / midi(base))), len = Math.floor(sr * 1.6); b = pluckBuf[key] = ctx.createBuffer(1, len, sr); const d = b.getChannelData(0), ring = new Float32Array(N); let lp = 0, mean = 0;
      for (let i = 0; i < N; i++) { lp += (Math.random() * 2 - 1 - lp) * (bright > .6 ? .85 : .5); ring[i] = lp; mean += lp / N; } for (let i = 0; i < N; i++) ring[i] -= mean;
      const decay = bright > .6 ? .988 : .9965; for (let i = 0, k = 0; i < len; i++) { const n = (k + 1) % N; d[i] = ring[k] - .55 * ring[(k + Math.floor(N * .13)) % N]; ring[k] = decay * (.5 * ring[k] + .5 * ring[n]); k = n; } let m = 0; for (const v of d) m = Math.max(m, Math.abs(v)); for (let i = 0; i < len; i++) d[i] /= m; b.tune = midi(base) / (sr / (N + .5)); }
    const s = ctx.createBufferSource(), r = midi(note) / midi(base) * b.tune; s.buffer = b; s.playbackRate.setValueAtTime(bend ? r * .944 : r, t); if (bend) s.playbackRate.linearRampToValueAtTime(r, t + .13); s.connect(env(out, t, .002, vol, dur)); s.start(t); s.stop(t + dur + .02);
  }
  function taiko(out, t, vol, big) { tone(out, t, 'sine', big ? 128 : 210, big ? 46 : 105, big ? .5 : .24, vol, .002); hiss(out, t, 'lowpass', big ? 900 : 1800, 200, .06, vol * .5); }
  const wood = (out, t, vol) => { tone(out, t, 'sine', 1150, 1050, .07, vol, .001); hiss(out, t, 'bandpass', 2300, 1900, .03, vol * .6, 4, .001); };
  function flute(out, t, note, vol, dur) { const f = midi(note), o = ctx.createOscillator(), l = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f * .965, t); o.frequency.linearRampToValueAtTime(f, t + .1); l.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .011, t + dur * .6); l.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .09); g.gain.setValueAtTime(vol, t + dur * .6); g.gain.linearRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(out); o.start(t); l.start(t); o.stop(t + dur + .02); l.stop(t + dur + .02); hiss(out, t, 'bandpass', f * 2, f * 2, dur * .8, vol * .22, 3, .05); }
  const metal = (out, t, vol, f = 1) => [2140, 3310, 4720, 6050].forEach((h, i) => tone(out, t, i ? 'sine' : 'triangle', h * f, h * f * .985, .32 - i * .05, vol / (i + 1.5), .001));

  const SFX = {
    click: (o, t) => wood(o, t, .6),
    correct: (o, t) => [74, 79, 86].forEach((n, i) => pluck(o, t + i * .065, n, .5, .5, false, .9)),
    wrong: (o, t) => { tone(o, t, 'triangle', 196, 185, .2, .4); tone(o, t + .15, 'triangle', 147, 116, .38, .45); wood(o, t, .15); },
    slash: (o, t) => { const k = .9 + Math.random() * .25; hiss(o, t, 'bandpass', 900 * k, 6500 * k, .17, .85, 1.3, .03); hiss(o, t + .05, 'highpass', 5000, 8000, .13, .22); metal(o, t + .06, .1, k); },
    hit: (o, t) => { tone(o, t, 'sine', 190, 52, .2, .85, .001); hiss(o, t, 'lowpass', 3800, 400, .11, .7, 1, .001); metal(o, t, .11, 1.1); },
    hurt: (o, t) => { tone(o, t, 'sawtooth', 240, 85, .22, .3); tone(o, t, 'sine', 130, 48, .26, .7, .001); hiss(o, t, 'lowpass', 1500, 300, .14, .45); },
    jump: (o, t) => { tone(o, t, 'triangle', 270, 590, .17, .4); hiss(o, t, 'bandpass', 700, 1900, .15, .5); },
    land: (o, t) => { tone(o, t, 'sine', 115, 52, .11, .45, .001); hiss(o, t, 'lowpass', 900, 250, .1, .3); },
    dash: (o, t) => { hiss(o, t, 'bandpass', 2600, 480, .25, .75, 1.1, .015); hiss(o, t, 'highpass', 6000, 3000, .1, .16); },
    coin: (o, t) => { tone(o, t, 'triangle', 1318, 1318, .09, .24, .001); tone(o, t + .065, 'triangle', 1976, 1976, .32, .26, .001); tone(o, t + .065, 'sine', 3952, 3952, .16, .08, .001); },
    levelup: (o, t) => { [62, 67, 69, 74, 79, 81, 86].forEach((n, i) => pluck(o, t + i * .07, n, .42, .5, false, 1.3)); taiko(o, t, .55, true); taiko(o, t + .49, .8, true); metal(o, t + .49, .08, .8); },
    gate: (o, t) => { tone(o, t, 'sine', 58, 84, .95, .55, .12); hiss(o, t, 'lowpass', 300, 1500, .9, .4, 1, .2); [81, 86, 93].forEach((n, i) => tone(o, t + .28 + i * .11, 'sine', midi(n), midi(n), .75, .13, .01)); taiko(o, t + .8, .65, true); },
    bossRoar: (o, t) => { const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(320, t); f.frequency.linearRampToValueAtTime(950, t + .3); f.frequency.linearRampToValueAtTime(230, t + 1.3); f.connect(o); [74, 78.5, 111].forEach(h => { const s = tone(f, t, 'sawtooth', h * 1.15, h * .6, 1.4, .55, .12), l = ctx.createOscillator(), g = ctx.createGain(); l.frequency.value = 27 + h * .06; g.gain.value = h * .16; l.connect(g); g.connect(s.frequency); l.start(t); l.stop(t + 1.45); }); hiss(o, t, 'bandpass', 420, 240, 1.3, .8, .8, .15); tone(o, t, 'sine', 62, 34, 1.3, .6, .05); },
    special: (o, t) => { tone(o, t, 'sine', 130, 520, .45, .28, .2); hiss(o, t, 'bandpass', 400, 5200, .45, .4, 2, .3); hiss(o, t + .44, 'bandpass', 1400, 7000, .2, .8, 1, .01); metal(o, t + .45, .14, .85); taiko(o, t + .45, .45, true); tone(o, t + .46, 'sine', 95, 33, .8, .35, .02); },
    die: (o, t) => { tone(o, t, 'triangle', 420, 75, .55, .33); hiss(o, t + .06, 'bandpass', 2200, 280, .6, .42, 1); [79, 75, 72, 67].forEach((n, i) => pluck(o, t + i * .06, n, .2, .5, true, .6)); },
    win: (o, t) => { [[0, 62], [.14, 67], [.28, 69], [.42, 74], [.7, 71], [.84, 74], [.98, 79]].forEach(([d, n]) => { pluck(o, t + d, n, .45, .5, false, 1.4); pluck(o, t + d, n - 12, .3, .5, false, 1.2); }); [0, .42, .98].forEach(d => taiko(o, t + d, .5, true)); [.84, .91].forEach(d => taiko(o, t + d, .45, false)); flute(o, t + .98, 86, .15, 1.2); metal(o, t + .98, .09, .7); },
    lose: (o, t) => { [69, 68, 64, 57].forEach((n, i) => pluck(o, t + i * .27, n, .45, .5, i === 1, 1.5)); taiko(o, t + .81, .5, true); flute(o, t + .81, 57, .13, 1.3); },
    break: (o, t) => { hiss(o, t, 'highpass', 1600, 700, .12, .5, 1, .001); tone(o, t, 'sine', 250, 85, .12, .5, .001); [0, .035, .075, .12].forEach((d, i) => { tone(o, t + d, 'triangle', 640 - i * 95, 430 - i * 60, .06, .26, .001); hiss(o, t + d, 'bandpass', 1500 - i * 200, 900, .05, .32, 2, .001); }); },
    combo: (o, t, n = 1) => { const N = deg(TRACKS.w1, 5 + Math.min(12, Math.max(0, n | 0))); pluck(o, t, N, .8, .5, false, .9); pluck(o, t + .05, N + 12, .55, .5, false, .9); wood(o, t, .2); } };

  /* --- muzik --- */
  function step(c, i, t) { // satu not kelapan
    const T = c.T, out = c.bus, bar = Math.floor(i / 8), s = i % 8, L = c.len, half = Math.floor(i / 64) % 2, e = 30 / T.bpm;
    const m = c.mel[i % c.mel.length]; if (m) { const n = deg(T, m.d), v = s === 0 ? .5 : .38; if (T.lead === 'shami') { pluck(out, t, n, v * .8, .8, m.b, .7); if (s === 0) pluck(out, t, n - 12, v * .5, .8, false, .6); } else { pluck(out, t, n, v, .5, m.b, 1.5); if (s === 0) pluck(out, t + .025, n - 12, v * .5, .5, false, 1.4); } }
    else if (s === 6 && T.lead !== 'shami' && bar % 2) pluck(out, t, deg(T, c.bass[bar % c.bass.length] + 5), .16, .5, false, 1); // iringan lembut
    if (half || T.lead === 'flute') { const f = c.fl[i % c.fl.length]; if (f) { let k = 1; while (k < 8 && !c.fl[(i + k) % c.fl.length]) k++; flute(out, t, deg(T, f.d), .1, Math.min(k * e, 2.2)); } }
    if (s === 0 || s === 4 && T.bpm > 100) { const f = midi(deg(T, c.bass[bar % c.bass.length]) - 24); tone(out, t, 'triangle', f, f, e * (s ? 3 : 4) * .95, .42, .015); tone(out, t, 'sine', f * 2, f * 2, e * 2, .1, .01); }
    const d = c.drum[i % L]; if (d === 'D') taiko(out, t, .6, true); else if (d === 'd') taiko(out, t, .3, false); else if (d === 'k') wood(out, t, .16);
  }
  function schedule(until) { const c = cur; if (!c) return; if (c.next < ctx.currentTime - .05) c.next = ctx.currentTime + .05; // selepas jeda, jangan kejar not lama
    while (c.next < until) { step(c, c.i++, c.next); c.next += 30 / c.T.bpm; } }
  const tick = () => { if (ctx && cur && !muted && !hidden() && ctx.state === 'running') schedule(ctx.currentTime + .22); };
  function stopMusic(fade = .5) { if (!cur) return; const b = cur.bus, t = ctx.currentTime; b.gain.cancelScheduledValues(t); b.gain.setValueAtTime(b.gain.value, t); b.gain.linearRampToValueAtTime(0, t + fade); setTimeout(() => b.disconnect(), fade * 1000 + 300); cur = null; }
  function startMusic() { if (!ctx || cur?.name === wanted) return; stopMusic(); if (!wanted) { clearInterval(timer); timer = 0; return; } const T = TRACKS[wanted], bus = ctx.createGain(), t = ctx.currentTime; bus.gain.setValueAtTime(0, t); bus.gain.linearRampToValueAtTime(MUSIC_VOL, t + .7); bus.connect(master);
    const drum = T.drum.replace(/\|/g, ''); cur = { name: wanted, T, bus, i: 0, next: t + .08, mel: parse(T.mel), fl: parse(T.fl), bass: T.bass.split(' ').map(Number), drum, len: drum.length }; if (!timer) timer = setInterval(tick, 50); }
  const wake = () => { if (ctx?.resume && ctx.state !== 'running' && ctx.state !== 'closed' && !hidden()) quiet(ctx.resume()); };

  const api = {
    // Panggil dalam gerak isyarat pengguna (tap/klik/kekunci); selamat dipanggil berulang kali.
    unlock() { try { const first = !ctx; if (!init()) return false; wake(); if (first) { const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0); startMusic(); } return true; } catch { return false; } },
    sfx(name, arg) { if (!ctx || muted || hidden() || !Object.hasOwn(SFX, name) || ctx.state !== 'running') return; const t = ctx.currentTime; if (t - (last[name] ?? -1) < .035) return; last[name] = t; try { SFX[name](sfxBus, t + .002, arg); } catch { /* bunyi tidak boleh menghentikan permainan */ } },
    music(track) { wanted = track && Object.hasOwn(TRACKS, track) ? track : null; try { startMusic(); } catch { cur = null; } },
    setMuted(b) { muted = !!b; if (master) { const t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setTargetAtTime(muted ? 0 : .8, t, .03); } },
    get muted() { return muted; }, get track() { return wanted; },
    _offline(kind, name, secs) { init(); if (kind === 'sfx') SFX[name](sfxBus, .01, 3); else { wanted = name; startMusic(); clearInterval(timer); timer = 0; schedule(secs); } } }; // untuk ujian sahaja
  globalThis.document?.addEventListener?.('visibilitychange', () => { if (!ctx) return; if (hidden()) { if (ctx.suspend && ctx.state === 'running') quiet(ctx.suspend()); } else wake(); });
  return api;
}
export const SFX_NAMES = NAMES, TRACK_NAMES = Object.keys(TRACKS);
export const audio = createAudio();
