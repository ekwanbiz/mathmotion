// PATTERN UNIVERSE: dunia 3D (lihat KONTRAK.md, bahagian B)
import * as THREE from 'three';
import { Env, TYPES } from './world/env.js';
import { makeUniforms } from './world/mats.js';
import { Kristal, Bunga, Arca } from './world/puzzles.js';

THREE.ColorManagement.enabled = false; // semua warna dikira terus dalam sRGB
const PW = [.55, .95, .6], KIND = { kristal: Kristal, bunga: Bunga, arca: Arca }, ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function createWorld(canvas, opts = {}) {
  let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false, stencil: false }); } catch { throw new Error('WEBGL'); }
  if (!renderer.getContext()) throw new Error('WEBGL');
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping; renderer.autoClear = false; renderer.info.autoReset = false; renderer.setClearColor('#160c33');
  const u = makeUniforms(), pu = makeUniforms(); pu.uFogOn.value = 0; pu.uKey.value = 1.8; pu.uTime = u.uTime; u.uGrow.value.set(0, 0, 0);
  const env = new Env(u), cam = new THREE.PerspectiveCamera(50, 1, .3, 400), mq = matchMedia('(prefers-reduced-motion: reduce)');
  const w = { W: 1, H: 1, ins: { top: 88, bottom: 24, right: 0 }, pu, ratio: 1, calm: mq.matches, sound: n => { try { opts.onSound?.(n); } catch (e) { console.error(e); } } };
  const onMq = () => { w.calm = mq.matches; u.uSway.value = w.calm ? 0 : 1; }; mq.addEventListener?.('change', onMq); onMq();
  let P = null, mode = 'home', locked = false, paused = false, lost = false, raf = 0, last = 0, T = 0, dimT = 1, waveV = 0, booted = false, quality = 1, slow = 0, cnt = 0, naik = 0, dead = false;
  const grow = [0, 0, 0], info = { calls: 0, tris: 0 };
  // ---- kamera ----
  const from = { p: new THREE.Vector3(), q: new THREE.Quaternion(), f: 50 }, to = { p: new THREE.Vector3(), q: new THREE.Quaternion(), f: 50 }, homeQ = new THREE.Quaternion(), fly = { t: 1, d: 1.15 };
  const v1 = new THREE.Vector3(), q1 = new THREE.Quaternion(), e1 = new THREE.Euler(0, 0, 0, 'YXZ');
  function homePose() {
    const land = w.W / w.H > 1; env.place(!land); const a = w.W / w.H; to.p.set(0, land ? 9.4 : 10.4, land ? 20 : 21.5); to.f = land ? 44 : a < .5 ? 57 : 54; e1.set((land ? -11.5 : -12.8) * Math.PI / 180, 0, 0); to.q.setFromEuler(e1);
    if (land && a < 1.5) to.f = 52;
  }
  function start(im) { if (im || w.calm) { fly.t = 1; cam.position.copy(to.p); cam.quaternion.copy(to.q); cam.fov = to.f; return; } from.p.copy(cam.position); from.q.copy(cam.quaternion); from.f = cam.fov; fly.t = 0; }
  function target() { if (P) { to.p.copy(P.cam.position); to.q.copy(P.cam.quaternion); to.f = P.cam.fov; } else homePose(); }
  function size() {
    const r = canvas.getBoundingClientRect(), W = Math.max(1, Math.round(r.width || innerWidth)), H = Math.max(1, Math.round(r.height || innerHeight)); if (W === w.W && H === w.H && booted) return; w.W = W; w.H = H; applyRatio();
    env.place(W <= H); if (P) P.resize(); target(); if (fly.t >= 1) start(true);
  }
  function applyRatio() { w.ratio = Math.max(.6, Math.min(devicePixelRatio || 1, 1.75) * quality); renderer.setPixelRatio(w.ratio); renderer.setSize(w.W, w.H, false); cam.aspect = w.W / w.H; }
  // ---- gelung ----
  function frame(now) {
    raf = 0; if (paused || lost || dead) return; raf = requestAnimationFrame(frame); const real = last ? (now - last) / 1000 : .016; last = now; const dt = Math.min(.12, Math.max(.001, real));
    if (opts.adaptive !== false && real < .5 && ++cnt > 20) { slow += real; if (cnt >= 65) { const avg = slow / 45; /* 30 fps tetap (Mod Kuasa Rendah iPhone, iframe) bukan tanda GPU lemah */ if (avg > .042 && quality > .6) { quality = Math.max(.55, quality * .84); applyRatio(); } else if (avg < .02 && quality < 1 && naik < 4) { naik++; quality = Math.min(1, quality / .84); applyRatio(); } cnt = 0; slow = 0; } }
    step(dt); draw();
  }
  // inset berubah secara licin supaya papan tidak melompat
  let insKe = null; const insSama = (a, b) => Math.abs(a.top - b.top) + Math.abs(a.bottom - b.bottom) + Math.abs(a.right - b.right) < 1;
  function gerakInset(k) { if (!insKe) return; const a = w.ins, b = insKe; if (insSama(a, b) || k >= 1) { w.ins = b; insKe = null; } else w.ins = { top: a.top + (b.top - a.top) * k, bottom: a.bottom + (b.bottom - a.bottom) * k, right: a.right + (b.right - a.right) * k }; P?.resize(); }
  function step(dt) {
    T += dt; gerakInset(w.calm ? 1 : 1 - Math.exp(-dt * 11)); u.uTime.value = T; const k = r => 1 - Math.exp(-dt * r);
    if (fly.t < 1) { fly.t = Math.min(1, fly.t + dt / fly.d); const e = ease(fly.t); cam.position.lerpVectors(from.p, to.p, e); cam.position.y += Math.sin(e * Math.PI) * 1.6; cam.quaternion.slerpQuaternions(from.q, to.q, e); cam.fov = from.f + (to.f - from.f) * e; }
    else { cam.position.copy(to.p); cam.quaternion.copy(to.q); cam.fov = to.f; if (!P && !w.calm) { const s = Math.min(1, (idle += dt) / 3); cam.position.x += Math.sin(T * .16) * .8 * s; cam.position.y += Math.sin(T * .21) * .25 * s; e1.set(0, Math.sin(T * .16) * .022 * s, 0); cam.quaternion.premultiply(q1.setFromEuler(e1)); } }
    if (P) idle = 0;
    env.vis += ((P ? 0 : 1) - env.vis) * k(P ? 7 : 3.5); u.uDim.value += ((P ? Math.min(.95, .44 + P.glow * .55 - P.dim * .16) : 1) - u.uDim.value) * k(3.2); if (P) P.dim = Math.max(0, P.dim - dt * .8);
    for (let i = 0; i < 3; i++) { const g = u.uGrow.value; g.setComponent(i, g.getComponent(i) + (grow[i] - g.getComponent(i)) * k(1.6)); u.uPool.value[i].w = (P ? .2 : PW[i] * (.85 + grow[i] * .1)); }
    if (u.uWave.value.w > .001) { u.uWave.value.z += dt * 13; u.uWave.value.w *= Math.exp(-dt * .55); if (u.uWave.value.z > 60) u.uWave.value.w = 0; }
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(); env.pts.material.uniforms.uPx.value = w.H * w.ratio / (2 * Math.tan(cam.fov * Math.PI / 360)); env.update(T, cam, w.calm ? 0 : 1); if (P) P.tick(dt);
  }
  function draw() { renderer.info.reset(); renderer.clear(); renderer.render(env.scene, cam); if (P) { renderer.clearDepth(); renderer.render(P.scene, cam); } info.calls = renderer.info.render.calls; info.tris = renderer.info.render.triangles; }
  let idle = 0; const kick = () => { if (!raf && !paused && !lost && !dead) { last = 0; raf = requestAnimationFrame(frame); } };
  // ---- input ----
  canvas.style.touchAction = 'none'; let pid = null, d0 = null; const xy = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * w.W / (r.width || 1), (e.clientY - r.top) * w.H / (r.height || 1)]; };
  const live = () => P && !locked && fly.t > .8 && P.t > P.delay + .15;
  // Jari baharu mengambil alih jika sentuhan lama hilang (isPrimary) atau jari lama tidak memegang apa-apa.
  const down = e => { if (e.pointerType === 'mouse' && e.button !== 0) return; if (pid !== null) { if (!e.isPrimary && P?.busy()) return; drop(); } const [x, y] = xy(e); if (P) { if (!live()) return; pid = e.pointerId; P.down(x, y); } else { if (locked) return; pid = e.pointerId; d0 = [x, y]; } try { canvas.setPointerCapture(e.pointerId); } catch { /* penunjuk sintetik */ } e.preventDefault(); };
  const move = e => { if (e.pointerId !== pid || !P || locked) return; P.move(...xy(e)); };
  const up = e => { if (e.pointerId !== pid) return; pid = null; const [x, y] = xy(e); if (P) { if (locked) P.cancel(); else P.up(x, y); return; } if (!d0 || Math.hypot(x - d0[0], y - d0[1]) > 14) return; const S = api.stationPoints(); let b = null, bd = Math.min(150, w.W * .34); for (const t of TYPES) { const d = Math.hypot(S[t].x - x, S[t].y - y); if (d < bd) { bd = d; b = t; } } if (b) { w.sound('tap'); opts.onStation?.(b); } };
  const cancel = e => { if (e.pointerId !== pid) return; pid = null; d0 = null; P?.cancel(); };
  const drop = () => { if (pid !== null) { pid = null; d0 = null; P?.cancel(); } };
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', cancel); canvas.addEventListener('lostpointercapture', cancel);
  // iOS: halang tatal, zum dan pemilihan teks daripada merampas gerakan jari
  const sekat = e => { if (e.cancelable) e.preventDefault(); }; for (const n of ['touchstart', 'touchmove', 'gesturestart']) canvas.addEventListener(n, sekat, { passive: false });
  const vis = () => { if (document.hidden) { drop(); cancelAnimationFrame(raf); raf = 0; } else kick(); }; document.addEventListener('visibilitychange', vis);
  const onLost = e => { e.preventDefault(); lost = true; drop(); cancelAnimationFrame(raf); raf = 0; opts.onContext?.(false); }, onBack = () => { lost = false; opts.onContext?.(true); kick(); }; canvas.addEventListener('webglcontextlost', onLost); canvas.addEventListener('webglcontextrestored', onBack);
  addEventListener('resize', size); const ro = globalThis.ResizeObserver ? new ResizeObserver(size) : null; ro?.observe(canvas);

  const sp = Object.fromEntries(TYPES.map(t => [t, { x: 0, y: 0 }]));
  const api = {
    setInsets({ top = 0, bottom = 0, right = 0 } = {}) { insKe = { top, bottom, right }; if (!P) gerakInset(1); },
    home({ immediate = false } = {}) { api.endPuzzle(); mode = 'home'; target(); start(immediate); if (!immediate && booted) w.sound('whoosh'); },
    stationPoints() { for (const t of TYPES) { const s = env.st[t]; v1.copy(s.p); v1.y += s.g ? env.st[t].top * .75 : 0; v1.project(cam); sp[t].x = (v1.x * .5 + .5) * w.W; sp[t].y = (.5 - v1.y * .5) * w.H; } return sp; },
    setGrowth(g = {}) { TYPES.forEach((t, i) => { if (g[t] != null) grow[i] = Math.max(0, Math.min(3, g[t])); }); },
    startPuzzle(puzzle, cb) { if (insKe) { w.ins = insKe; insKe = null; } const was = !!P && mode === puzzle.type; if (P) { P.dispose(); P = null; } drop(); locked = false; mode = puzzle.type; P = new KIND[puzzle.type](w, puzzle, cb); target(); if (was && fly.t >= 1) P.delay = .1; else { P.delay = w.calm ? .1 : .55; start(false); w.sound('whoosh'); } },
    feedback(r, info) { if (!P) return; if (r === 'good') { P.glow = 1.6; P.good(); wave(); w.sound('good'); } else { P.shake = 1; P.dim = 1; P.bad?.(info); w.sound('bad'); } },
    hint(n) { P?.hint(n); }, reveal() { P?.reveal(); }, solve() { P?.solve(); },
    lock(b) { locked = !!b; if (locked) drop(); },
    endPuzzle() { drop(); if (P) { P.dispose(); P = null; } locked = false; },
    debug() { const o = { type: P ? mode : null, ready: P ? fly.t >= 1 && !insKe && P.t > P.delay + 1.1 : fly.t >= 1, W: w.W, H: w.H, calls: info.calls, tris: info.tris, quality, geometries: renderer.info.memory.geometries, programs: renderer.info.programs?.length }; if (P) Object.assign(o, P.debug()); return o; },
    pause() { paused = true; drop(); cancelAnimationFrame(raf); raf = 0; }, resume() { paused = false; kick(); },
    dispose() { dead = true; api.endPuzzle(); cancelAnimationFrame(raf); removeEventListener('resize', size); ro?.disconnect(); document.removeEventListener('visibilitychange', vis); mq.removeEventListener?.('change', onMq); for (const [n, f] of [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', cancel], ['lostpointercapture', cancel], ['webglcontextlost', onLost], ['webglcontextrestored', onBack]]) canvas.removeEventListener(n, f); renderer.dispose(); },
  };
  function wave() { v1.set(0, 0, -1).applyQuaternion(cam.quaternion); u.uWave.value.set(cam.position.x + v1.x * 9, cam.position.z + v1.z * 9, 0, 1.5); }
  size(); target(); start(true); booted = true; kick(); return api;
}
