// Semua bunyi disintesis dengan WebAudio. Tiada fail audio.
import { clamp, rng } from '../core/util.js';

const MAX_VOICES = 22;
const PENTA = [0, 2, 4, 7, 9]; // pentatonik major
const hz = (deg, root = 293.66) => root * 2 ** (Math.floor(deg / 5) + PENTA[((deg % 5) + 5) % 5] / 12);
const TRIM = { step: 1.9, jump: 1.8, climb: 1.9, click: 1.7, splash: 1.8, sink: 1.7, land: 1.3, coin: 1.3, close: 1.3, stone: 0.8, artifact: 0.85 }; // imbangan kelantangan
const LOW = { step: 1, climb: 1, jump: 1 }; // bunyi yang boleh digugurkan apabila sesak

// Lagu: setiap bar 8 not 1/8, '.' = senyap, digit = darjah pentatonik dari D4.
const TUNE = [
  '4.7.5.42', '3..20...', '2.3.5.4.', '3.......', '4.7.5.78', '7..54...', '5.4.3.2.', '0.......',
  '6..5.4..', '4.3.4...', '5..4.2..', '3.2.3...', '6..7.8..', '7.5.4...', '2.3.4.3.', '3.......',
  '4.7.5.42', '3..20...', '2.3.5.4.', '3.......', '7.8.7.54', '5..42...', '3.2.0.2.', '0.......',
  '........', '........', '........', '........',
];
const BASS = [73.42, 61.74, 98, 110, 73.42, 61.74, 98, 73.42, 82.41, 61.74, 98, 110, 82.41, 61.74, 98, 110, 73.42, 61.74, 98, 110, 73.42, 61.74, 110, 73.42, 73.42, 98, 73.42, 110];
const WEAVE = [[5, 7, 5, 8], [4, 7, 5, 7], [5, 8, 6, 8], [4, 6, 8, 6]]; // jalinan gamelan perlahan
export const MUSIC_STEPS = TUNE.length * 8;
export const MUSIC_GAIN = 0.2;
export const STEP_LEN = 60 / 88 / 2;

// Enjin bebas daripada AudioContext atau OfflineAudioContext, supaya boleh dirender untuk ujian.
export function createEngine(ctx) {
  const R = Math.random, sr = ctx.sampleRate;
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  const filt = (type, f, q, to) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; if (to) n.connect(to); return n; };

  // sfx + ambien + muzik -> pemampat -> had lembut -> keluar
  const clip = ctx.createWaveShaper(), curve = new Float32Array(2049);
  for (let i = 0; i < 2049; i++) { const x = i / 1024 - 1, a = Math.abs(x); curve[i] = Math.sign(x) * (a < 0.6 ? a : 0.6 + 0.34 * Math.tanh((a - 0.6) / 0.34)); }
  clip.curve = curve; clip.connect(ctx.destination);
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -12; comp.knee.value = 10; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.2; comp.connect(clip);
  const master = gain(1, comp), sfx = gain(0.8, master), duck = gain(1, master), music = gain(0, duck), amb = gain(1, master);
  const verb = ctx.createConvolver(), wet = gain(0.3, master), ir = ctx.createBuffer(2, Math.floor(sr * 1.3), sr);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c), r = rng(7 + c); let lp = 0; for (let i = 0; i < d.length; i++) { lp += ((r() * 2 - 1) - lp) * 0.35; d[i] = lp * (1 - i / d.length) ** 3; } }
  verb.buffer = ir; verb.connect(wet);
  const sfxSend = gain(0.35, verb), musicSend = gain(0.5, verb); sfx.connect(sfxSend); music.connect(musicSend);

  const noiseBuf = ctx.createBuffer(1, sr * 3, sr);
  { const d = noiseBuf.getChannelData(0), r = rng(99); for (let i = 0; i < d.length; i++) d[i] = r() * 2 - 1; }

  // ---------- Bahan asas ----------
  const voices = new Set();
  function env(g, t, a, d, v) { // naik linear, turun eksponen, tamat tepat pada sifar: tiada klik
    g.setValueAtTime(0, t); g.linearRampToValueAtTime(v, t + a); g.exponentialRampToValueAtTime(v * 0.001, t + Math.max(d, a + 0.02)); g.linearRampToValueAtTime(0, t + Math.max(d, a + 0.02) + 0.01);
  }
  function hold(v, src, end, nodes) {
    v.left++; v.end = Math.max(v.end, end);
    src.onended = () => { src.disconnect(); for (const n of nodes) n.disconnect(); if (--v.left === 0) { v.bus.disconnect(); v.pan?.disconnect(); voices.delete(v); } };
    src.stop(end);
  }
  function tone(v, { f, f2, t = 0, d = 0.2, a = 0.004, g = 0.2, type = 'sine', vib = 0, lp = 0, slide = 0 }) {
    const at = v.t + t, o = ctx.createOscillator(), e = ctx.createGain(), nodes = [e];
    o.type = type; o.frequency.setValueAtTime(f, at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, at + (slide || d));
    env(e.gain, at, a, d, g); let head = o;
    if (lp) { const n = filt('lowpass', lp, 0.7); o.connect(n); head = n; nodes.push(n); }
    head.connect(e); e.connect(v.bus);
    if (vib) { const l = ctx.createOscillator(), lg = gain(f * 0.02, o.frequency); l.frequency.value = vib; l.connect(lg); l.start(at); hold(v, l, at + d + 0.03, [lg]); }
    o.start(at); hold(v, o, at + Math.max(d, a + 0.02) + 0.03, nodes);
  }
  function noise(v, { t = 0, d = 0.1, a = 0.004, g = 0.2, type = 'bandpass', f = 1000, f2, q = 0.8, trem = 0 }) {
    const at = v.t + t, s = ctx.createBufferSource(), n = filt(type, f, q), e = gain(0, v.bus), nodes = [n, e];
    s.buffer = noiseBuf; s.loop = true; s.playbackRate.value = 0.9 + R() * 0.2;
    if (f2) { n.frequency.setValueAtTime(f, at); n.frequency.exponentialRampToValueAtTime(f2, at + d); }
    env(e.gain, at, a, d, g); s.connect(n);
    if (trem) { const m = gain(0.6, e), l = ctx.createOscillator(), lg = gain(0.4, m.gain); n.connect(m); l.type = 'triangle'; l.frequency.value = trem; l.connect(lg); l.start(at); hold(v, l, at + d + 0.03, [lg]); nodes.push(m); } else n.connect(e);
    s.start(at, R() * 2); hold(v, s, at + Math.max(d, a + 0.02) + 0.03, nodes);
  }
  // Kalimba: nada bulat dengan ketukan logam pendek. Gamelan: dua nada hampir sama yang beralun.
  function kal(v, f, t = 0, g = 0.2, d = 0.9) { tone(v, { f, t, g, d, a: 0.003 }); tone(v, { f: f * 2, t, g: g * 0.22, d: d * 0.5 }); tone(v, { f: f * 5.4, t, g: g * 0.1, d: 0.09, a: 0.002 }); }
  function gam(v, f, t = 0, g = 0.16, d = 1.4) { tone(v, { f, t, g, d, a: 0.003 }); tone(v, { f: f * 1.006, t, g: g * 0.55, d: d * 0.9 }); tone(v, { f: f * 2.74, t, g: g * 0.2, d: d * 0.35, a: 0.002 }); }
  function gong(v, f, t = 0, g = 0.3, d = 3) { tone(v, { f, f2: f * 0.985, t, g, d, a: 0.02 }); tone(v, { f: f * 1.01, t, g: g * 0.5, d: d * 0.8, a: 0.02 }); tone(v, { f: f * 2.4, t, g: g * 0.16, d: d * 0.4, a: 0.01 }); }
  const thud = (v, f, t = 0, g = 0.3, d = 0.14) => tone(v, { f, f2: f * 0.5, t, g, d, a: 0.003 });

  let coinAt = -9, coinN = 0;
  const S = {
    step(v, o) {
      const k = 0.92 + R() * 0.16;
      if (o.surface === 'wood') { thud(v, 210 * k, 0, 0.2, 0.09); noise(v, { f: 700 * k, d: 0.05, g: 0.14, q: 1.5 }); }
      else if (o.surface === 'stone') { noise(v, { f: 2300 * k, d: 0.045, g: 0.16, q: 1.2 }); thud(v, 150 * k, 0, 0.13, 0.06); }
      else if (o.surface === 'water') { noise(v, { f: 1300 * k, f2: 500, d: 0.17, g: 0.2, a: 0.012 }); tone(v, { f: 380 * k, f2: 760 * k, t: 0.05, d: 0.07, g: 0.06 }); }
      else { noise(v, { f: 1500 * k, f2: 900, d: 0.1, g: 0.13, a: 0.014, q: 0.6 }); thud(v, 95 * k, 0, 0.13, 0.08); }
    },
    jump(v) { noise(v, { f: 500, f2: 1700, d: 0.17, g: 0.12, a: 0.03 }); tone(v, { f: 230, f2: 430, d: 0.16, g: 0.09, a: 0.01, type: 'triangle' }); },
    land(v) { thud(v, 125, 0, 0.36, 0.16); noise(v, { f: 700, f2: 260, d: 0.13, g: 0.2, q: 0.5 }); },
    coin(v, o) {
      if (ctx.currentTime - coinAt > 1.4) coinN = 0; coinAt = ctx.currentTime;
      const n = Math.min(o.streak ?? coinN++, 9), f = hz(5 + n, 392);
      tone(v, { f, d: 0.1, g: 0.13, a: 0.002 }); tone(v, { f: f * 1.5, t: 0.06, d: 0.45, g: 0.15, a: 0.002 }); tone(v, { f: f * 4.1, t: 0.06, d: 0.1, g: 0.03, a: 0.002 });
    },
    crystal(v) { [5, 7, 9, 12, 14].forEach((n, i) => { const f = hz(n, 392); tone(v, { f, t: i * 0.075, d: 1.1, g: 0.1, a: 0.006 }); tone(v, { f: f * 1.004, t: i * 0.075, d: 0.9, g: 0.06, a: 0.02 }); }); noise(v, { f: 7000, t: 0.1, d: 0.7, a: 0.2, g: 0.02, q: 2 }); },
    pickup(v) { kal(v, hz(5), 0, 0.2, 0.4); kal(v, hz(8), 0.08, 0.2, 0.6); },
    place(v) { thud(v, 170, 0, 0.42, 0.18); noise(v, { f: 520, d: 0.09, g: 0.3, q: 1.2 }); thud(v, 240, 0.1, 0.18, 0.08); kal(v, hz(3), 0.14, 0.17, 0.8); },
    wrong(v) { kal(v, 246.9, 0, 0.2, 0.3); kal(v, 207.7, 0.15, 0.2, 0.5); thud(v, 90, 0.15, 0.16, 0.2); },
    sink(v) { tone(v, { f: 330, f2: 85, d: 0.6, g: 0.22, a: 0.01, type: 'triangle', lp: 900 }); noise(v, { type: 'lowpass', f: 600, f2: 120, d: 0.7, g: 0.35, trem: 17 }); },
    splash(v) { noise(v, { f: 2200, f2: 500, d: 0.6, g: 0.42, a: 0.012, q: 0.4 }); thud(v, 130, 0, 0.3, 0.2); for (let i = 0; i < 4; i++) { const f = 350 + R() * 350; tone(v, { f, f2: f * 1.9, t: 0.18 + i * 0.09 + R() * 0.04, d: 0.08, g: 0.07 }); } },
    stone(v) { noise(v, { type: 'lowpass', f: 260, f2: 170, d: 2.5, a: 0.25, g: 0.9, trem: 11, q: 1 }); noise(v, { f: 1100, f2: 700, d: 2.3, a: 0.3, g: 0.13, trem: 23, q: 1.4 }); thud(v, 75, 2.15, 0.6, 0.45); noise(v, { f: 400, t: 2.15, d: 0.3, g: 0.3 }); },
    chest(v) {
      noise(v, { f: 2600, d: 0.03, g: 0.3, q: 2 }); thud(v, 300, 0.02, 0.2, 0.06);
      tone(v, { f: 130, f2: 215, t: 0.12, d: 0.5, a: 0.08, g: 0.13, type: 'sawtooth', lp: 750, vib: 19 });
      thud(v, 110, 0.6, 0.3, 0.15); [3, 5, 7, 8, 10, 12].forEach((n, i) => gam(v, hz(n), 0.65 + i * 0.09, 0.13, 1.2));
    },
    artifact(v) {
      gong(v, 73.4, 0, 0.42, 4.2); [0, 2, 3, 5, 7, 8, 10].forEach((n, i) => gam(v, hz(n), 0.35 + i * 0.17, 0.13, 1.8));
      [0, 5, 7, 8].forEach((n) => { gam(v, hz(n), 1.75, 0.11, 2.8); tone(v, { f: hz(n), t: 1.7, d: 2.8, a: 0.5, g: 0.045, type: 'triangle' }); }); gong(v, 110, 1.75, 0.2, 2.8);
    },
    levelup(v) { [3, 5, 7, 8].forEach((n, i) => gam(v, hz(n), i * 0.11, 0.17, 0.9)); [5, 7, 8, 10].forEach((n) => kal(v, hz(n), 0.5, 0.11, 1.6)); gong(v, 146.8, 0.5, 0.2, 1.8); },
    mission(v) { [3, 5, 8].forEach((n, i) => kal(v, hz(n), [0, 0.13, 0.3][i], 0.21, i === 2 ? 1.4 : 0.5)); gong(v, 146.8, 0.3, 0.16, 1.4); },
    badge(v) { gam(v, hz(7), 0, 0.15, 0.5); gam(v, hz(10), 0.12, 0.17, 1.3); gam(v, hz(12), 0.2, 0.07, 1.3); },
    click(v) { tone(v, { f: 900, f2: 520, d: 0.045, g: 0.2, a: 0.002, type: 'triangle' }); noise(v, { f: 2400, d: 0.03, g: 0.08, a: 0.002 }); },
    open(v) { noise(v, { f: 900, f2: 3200, d: 0.2, g: 0.15, a: 0.04 }); kal(v, hz(5), 0.07, 0.12, 0.4); },
    close(v) { noise(v, { f: 2800, f2: 700, d: 0.17, g: 0.15, a: 0.02 }); kal(v, hz(3), 0.03, 0.11, 0.3); },
    climb(v) { const k = 0.9 + R() * 0.2; noise(v, { f: 1100 * k, f2: 1900 * k, d: 0.15, g: 0.16, a: 0.035, q: 0.8 }); tone(v, { f: 170 * k, f2: 220 * k, t: 0.04, d: 0.12, g: 0.05, a: 0.02, type: 'sawtooth', lp: 600 }); },
    hornbill(v) { [0, 0.24, 0.56].forEach((t, i) => { const f = [430, 455, 520][i], d = i === 2 ? 0.34 : 0.17; tone(v, { f: f * 0.82, f2: f, t, d, a: 0.025, slide: 0.06, g: 0.17, type: 'sawtooth', lp: 1300, vib: 27 }); tone(v, { f: f * 1.64, f2: f * 2, t, d: d * 0.8, a: 0.03, slide: 0.06, g: 0.06, type: 'triangle' }); noise(v, { f: 1500, t, d: d * 0.7, a: 0.02, g: 0.04, q: 3 }); }); },
    // Ambien rawak
    bird(v, o) {
      const f = 1900 + R() * 1500, kind = Math.floor(R() * 3), g = 0.035;
      if (kind === 0) for (let i = 0, n = 2 + R() * 4; i < n; i++) tone(v, { f, f2: f * 1.25, t: i * 0.13, d: 0.09, a: 0.015, g });
      else if (kind === 1) { tone(v, { f: f * 0.7, f2: f, d: 0.28, a: 0.05, g }); tone(v, { f, f2: f * 0.66, t: 0.32, d: 0.4, a: 0.05, g }); }
      else tone(v, { f: f * 0.8, f2: f * 0.7, d: 0.6, a: 0.08, g: g * 0.9, vib: 13 });
    },
    drip(v) { const f = 700 + R() * 700; tone(v, { f, f2: f * 1.7, d: 0.09, g: 0.07 }); tone(v, { f: f * 1.02, f2: f * 1.7, t: 0.21, d: 0.07, g: 0.025 }); },
  };

  function voice(dest, t, pan = 0, vol = 1) {
    const v = { t, end: t, left: 0, bus: ctx.createGain(), pan: null };
    v.bus.gain.value = vol;
    if (pan && ctx.createStereoPanner) { v.pan = ctx.createStereoPanner(); v.pan.pan.value = clamp(pan, -1, 1); v.bus.connect(v.pan); v.pan.connect(dest); } else v.bus.connect(dest);
    return v;
  }
  function play(name, o = {}, t = ctx.currentTime + 0.005) {
    if (!Object.hasOwn(S, name)) return false;
    if (voices.size >= MAX_VOICES) {
      if (LOW[name] || name === 'bird' || name === 'drip') return false;
      const old = voices.values().next().value, now = ctx.currentTime; // pudarkan suara paling lama
      old.bus.gain.setTargetAtTime(0, now, 0.012); voices.delete(old);
    }
    const v = voice(name === 'bird' || name === 'drip' ? amb : sfx, t, o.pan || 0, clamp(o.volume ?? 1, 0, 1) * (TRIM[name] || 1));
    voices.add(v); S[name](v, o);
    if (name === 'artifact' || name === 'levelup') { duck.gain.cancelScheduledValues(t); duck.gain.setTargetAtTime(0.3, t, 0.08); duck.gain.setTargetAtTime(1, t + (name === 'artifact' ? 3.6 : 1.4), 0.6); }
    return true;
  }

  // ---------- Muzik ----------
  function musicStep(i, t) {
    const s = i % MUSIC_STEPS, bar = Math.floor(s / 8), b = s % 8, pass = Math.floor(i / MUSIC_STEPS);
    const v = voice(music, t + (b % 2 ? 0.018 : 0)); // hayunan kecil
    const c = TUNE[bar][b], calm = bar >= 24;
    if (c !== '.') kal(v, hz(+c), 0, b === 0 ? 0.2 : 0.16, 1.1);
    if (bar % 4 === 0 && b === 0) gong(v, BASS[bar], 0, 0.2, 3.2); else if (b === 0 || (b === 5 && !calm)) tone(v, { f: BASS[bar], d: b ? 0.5 : 0.95, a: 0.012, g: b ? 0.1 : 0.17, type: 'triangle', lp: 420 });
    if (calm ? b % 2 === 0 : (b % 2 === 1 && (bar >= 8 || pass > 0))) gam(v, hz(WEAVE[bar % 4][b >> 1]), 0, calm ? 0.07 : 0.042, 0.8);
    if (!calm && bar >= 8 && (b === 2 || b === 6)) noise(v, { f: 5200, d: 0.045, g: 0.022, a: 0.006, q: 1.2 });
    if (!v.left) v.bus.disconnect();
  }

  // ---------- Ambien berterusan ----------
  const loop = (buf, rate, to) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; s.connect(to); s.start(); return s; };
  const riverG = gain(0, amb), riverLp = filt('lowpass', 1500, 0.4, riverG); loop(noiseBuf, 0.83, filt('highpass', 180, 0.5, riverLp));
  const windG = gain(0, amb), windF = filt('bandpass', 420, 1.1, windG); loop(noiseBuf, 0.61, windF);
  const wl = ctx.createOscillator(), wg = gain(170, windF.frequency); wl.frequency.value = 0.13; wl.connect(wg); wl.start();
  const caveG = gain(0, amb); for (const f of [55, 82.6]) { const o = ctx.createOscillator(); o.frequency.value = f; o.connect(caveG); o.start(); }
  // Serangga: getaran pendek, sampul sifar di sempadan gelung.
  const bugs = ctx.createBuffer(2, sr * 5, sr);
  for (let c = 0; c < 2; c++) {
    const d = bugs.getChannelData(c), f = 3900 + c * 270, rate = 26 + c * 3;
    for (let i = 0; i < d.length; i++) { const t = i / sr, slow = Math.max(0, Math.sin(Math.PI * 2 * t * (c + 2) / 5)); d[i] = Math.sin(2 * Math.PI * f * t) * Math.sin(Math.PI * rate * t) ** 2 * slow ** 0.7; }
  }
  const bugG = gain(0, amb); loop(bugs, 1, bugG);
  function ambience({ river, cave, height }, tc = 0.5) {
    const t = ctx.currentTime, set = (p, v) => p.setTargetAtTime(v, t, tc);
    set(riverG.gain, 0.012 + river ** 1.4 * 0.15); set(riverLp.frequency, 1700 - cave * 1100);
    set(windG.gain, 0.03 + height * 0.16); set(caveG.gain, cave * 0.02); set(bugG.gain, 0.011 * (1 - cave) * (1 - height * 0.7)); set(sfxSend.gain, 0.3 + cave * 0.9);
  }

  return { ctx, play, musicStep, ambience, names: Object.keys(S), master, musicGain: music, get voices() { return voices.size; } };
}

export function createAudio() {
  let E = null, muted = false, musicOn = false, paused = false, timer = null, grace = 0;
  let step = 0, nextAt = 0, nextBird = 0;
  const want = { river: 0, cave: 0, height: 0 }, sent = { river: -1, cave: -1, height: -1 }, last = new Map();
  const wall = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
  const alive = () => E && !paused && (E.ctx.state === 'running' || wall() < grace);

  function tick() {
    if (!E || paused || E.ctx.state !== 'running') return;
    const now = E.ctx.currentTime;
    if (musicOn) {
      if (nextAt < now) nextAt = now + 0.06; // tab lama tertidur: jangan kejar not yang terlepas
      while (nextAt < now + 0.4) { if (!muted) E.musicStep(step, nextAt); step++; nextAt += STEP_LEN; }
    }
    if (now > nextBird) {
      if (nextBird && !muted) E.play(want.cave > 0.5 ? 'drip' : 'bird', { pan: Math.random() * 1.6 - 0.8, volume: 0.5 + Math.random() * 0.5 });
      nextBird = now + (want.cave > 0.5 ? 1 : 2.5) + Math.random() * 5;
    }
  }
  function pushAmbience() {
    if (!E) return;
    let diff = false;
    for (const k in want) if (Math.abs(want[k] - sent[k]) > 0.015) diff = true;
    if (diff) { Object.assign(sent, want); E.ambience(want); }
  }
  const setMusic = () => { if (E) { const g = E.musicGain.gain, t = E.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(musicOn ? MUSIC_GAIN : 0, t, musicOn ? 0.8 : 0.25); } };
  const wake = () => { try { E.ctx.resume()?.catch?.(() => {}); } catch { /* biar senyap */ } };

  return {
    // Mesti dipanggil dari sentuhan atau kekunci pertama. Boleh dipanggil berulang kali.
    unlock() {
      if (!E) {
        const C = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!C) return;
        try { E = createEngine(new C({ latencyHint: 'interactive' })); } catch { E = null; return; }
        E.master.gain.value = muted ? 0 : 1; pushAmbience(); setMusic();
        timer ??= setInterval(tick, 110);
      }
      if (!paused && E.ctx.state !== 'running') { grace = wall() + 400; wake(); }
    },
    play(name, opts) {
      if (muted || !alive()) return;
      const t = wall();
      if (t - (last.get(name) ?? -1e9) < 35) return; // elak bunyi sama bertindih
      last.set(name, t);
      try { E.play(name, opts || {}); } catch { /* bunyi tidak boleh menjatuhkan permainan */ }
    },
    setAmbience(a = {}) { for (const k in want) if (Number.isFinite(a[k])) want[k] = clamp(a[k], 0, 1); pushAmbience(); },
    music(on) { on = !!on; if (on === musicOn) return; musicOn = on; if (on) nextAt = 0; setMusic(); },
    setMuted(b) { muted = !!b; if (E) E.master.gain.setTargetAtTime(muted ? 0 : 1, E.ctx.currentTime, 0.03); },
    get muted() { return muted; },
    suspend() { paused = true; try { E?.ctx.suspend()?.catch?.(() => {}); } catch { /* abaikan */ } },
    resume() { paused = false; if (E) wake(); },
  };
}
