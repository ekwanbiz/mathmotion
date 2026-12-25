// Bunyi disintesis terus (tiada fail audio). Semua nada dari skala pentatonik supaya sentiasa harmoni.
const NADA = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22];
let ctx, induk, gema, hidup = true, langkah = 0;
const hz = n => 261.63 * 2 ** (n / 12);

function mula() {
  if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  induk = ctx.createGain(); induk.gain.value = hidup ? 0.5 : 0; induk.connect(ctx.destination);
  gema = ctx.createDelay(1); gema.delayTime.value = 0.27;
  const balik = ctx.createGain(), basah = ctx.createGain();
  balik.gain.value = 0.35; basah.gain.value = 0.3;
  gema.connect(balik); balik.connect(gema); gema.connect(basah); basah.connect(induk);
}
function not(n, { t = 0, d = 0.5, v = 0.2, type = 'sine', ke } = {}) {
  const s = ctx.currentTime + t, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(hz(n), s);
  if (ke != null) o.frequency.exponentialRampToValueAtTime(hz(ke), s + d);
  g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(v, s + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, s + d);
  o.connect(g); g.connect(induk); g.connect(gema); o.start(s); o.stop(s + d + 0.05);
}
const BUNYI = {
  pick: () => not(7, { d: 0.25, v: 0.12, type: 'triangle' }),
  drop: () => { const n = NADA[langkah++ % NADA.length]; not(n, { d: 0.7 }); not(n + 12, { d: 0.5, v: 0.08 }); },
  tap: () => not(NADA[langkah++ % NADA.length] + 12, { d: 0.3, v: 0.1 }),
  turn: () => not(-5, { d: 0.09, v: 0.12, type: 'triangle' }),
  grow: () => not(0, { d: 0.9, v: 0.1, ke: 12 }),
  whoosh: () => not(-12, { d: 0.6, v: 0.08, ke: 0 }),
  good: () => [0, 3, 7, 12, 15].forEach((n, i) => not(n + 12, { t: i * 0.09, d: 0.9, v: 0.15 })),
  bad: () => { not(-2, { d: 0.35, v: 0.13, type: 'triangle', ke: -7 }); },
  menang: () => [0, 7, 3, 10, 12, 15, 19, 24].forEach((n, i) => not(n, { t: i * 0.12, d: 1.4, v: 0.16 })),
};
export const bunyi = {
  mula,
  main(nama) { if (hidup && ctx && BUNYI[nama]) BUNYI[nama](); },
  set(on) { hidup = on; if (induk) induk.gain.value = on ? 0.5 : 0; },
};
