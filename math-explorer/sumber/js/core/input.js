// Kawalan pemain: papan kekunci, tetikus dan sentuhan berbilang jari. Satu bentuk keluaran untuk semua peranti.
import { createBus, clamp } from './util.js';
import { icon } from '../ui/icons.js';

const root = document.documentElement;
export const prefersTouch = () => matchMedia('(pointer: coarse)').matches && !matchMedia('(any-hover: hover) and (any-pointer: fine)').matches;
root.classList.toggle('in-touch', prefersTouch()); // CSS UI membaca kelas ini

const MOVE = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
const ACT = { Escape: 'pause', KeyP: 'pause', KeyB: 'backpack', KeyM: 'missions', KeyL: 'map', KeyQ: 'drop' };
const R = 54, DEAD = 0.14, EDGE = 0.93; // jejari joystick (px), zon mati, tolak ke tepi = lari

export function createInput(el, touchRoot) {
  const bus = createBus(), keys = new Set(), look = { dx: 0, dy: 0 }, move = { x: 0, y: 0 };
  let enabled = true, jumpEdge = false, actEdge = false, zoom = 0, stickRun = false, touch = root.classList.contains('in-touch');
  let stick = null, stickId = null, lookId = null, lx = 0, ly = 0, jumpId = null;

  const layer = document.createElement('div'); layer.className = 'in-layer';
  layer.innerHTML = `<div class="in-stick"><i class="in-ring"></i><i class="in-knob"></i></div>
    <button type="button" class="in-btn in-act" tabindex="-1" hidden>${icon('hand', 34)}<span></span></button>
    <button type="button" class="in-btn in-jump" tabindex="-1" aria-label="Lompat">${icon('jump', 40)}</button>`;
  touchRoot.append(layer);
  const $ = (s) => layer.querySelector(s), stickEl = $('.in-stick'), knob = $('.in-knob'), actB = $('.in-act'), jumpB = $('.in-jump'), actT = actB.querySelector('span');

  const setTouch = (b) => { if (touch !== b) { touch = b; root.classList.toggle('in-touch', b); } };
  function recompute() {
    let x = 0, y = 0;
    for (const k of keys) if (MOVE[k]) { x += MOVE[k][0]; y += MOVE[k][1]; }
    x = clamp(x, -1, 1); y = clamp(y, -1, 1);
    const n = Math.hypot(x, y); if (n > 1) { x /= n; y /= n; }
    if (stick && !n) { x = stick.x; y = stick.y; }
    move.x = x; move.y = y;
  }
  function endStick() { stickId = null; stick = null; stickRun = false; stickEl.classList.remove('on', 'run'); stickEl.style.cssText = ''; knob.style.transform = ''; recompute(); }
  function endJump() { jumpId = null; jumpB.classList.remove('on'); }
  function release() {
    keys.clear(); endStick(); endJump(); lookId = null; look.dx = look.dy = 0; zoom = 0; jumpEdge = actEdge = false; actB.classList.remove('on'); recompute();
  }

  // ---- penunjuk: kiri = joystick, kanan = kamera; setiap jari dijejak dengan pointerId ----
  function down(e) {
    if (!enabled || e.inSeen) return; e.inSeen = true; // el mungkin membungkus lapisan
    const isT = e.pointerType !== 'mouse';
    if (isT) { setTouch(true); if (e.cancelable) e.preventDefault(); } else if (e.button !== 0 && e.button !== 2) return;
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    const b = layer.getBoundingClientRect();
    if (isT && stickId === null && e.clientX - b.left < b.width * 0.5) {
      stickId = e.pointerId; stick = { x: 0, y: 0, cx: e.clientX - b.left, cy: e.clientY - b.top };
      stickEl.classList.add('on'); stickEl.style.left = stick.cx + 'px'; stickEl.style.top = stick.cy + 'px'; stickEl.style.bottom = 'auto';
    } else if (lookId === null) { lookId = e.pointerId; lx = e.clientX; ly = e.clientY; }
  }
  function moved(e) {
    if (e.pointerId === stickId) {
      const b = layer.getBoundingClientRect(); let x = (e.clientX - b.left - stick.cx) / R, y = (e.clientY - b.top - stick.cy) / R; const d = Math.hypot(x, y);
      if (d > 1) { x /= d; y /= d; }
      knob.style.transform = `translate(${x * R}px,${y * R}px)`;
      const m = Math.min(d, 1), k = m < DEAD ? 0 : (m - DEAD) / (1 - DEAD) / (m || 1);
      stick.x = x * k; stick.y = -y * k; stickRun = d >= EDGE; stickEl.classList.toggle('run', stickRun); recompute();
    } else if (e.pointerId === lookId) {
      if (e.pointerType === 'mouse' && !e.buttons) { lookId = null; return; }
      const s = e.pointerType === 'mouse' ? 1 : 1.5; look.dx += (e.clientX - lx) * s; look.dy += (e.clientY - ly) * s; lx = e.clientX; ly = e.clientY;
    }
  }
  function up(e) {
    if (e.pointerId === stickId) endStick();
    if (e.pointerId === lookId) lookId = null;
    if (e.pointerId === jumpId) endJump();
    actB.classList.remove('on');
  }
  for (const t of [el, layer]) { t.addEventListener('pointerdown', down); t.addEventListener('contextmenu', (e) => e.preventDefault()); t.addEventListener('wheel', wheel, { passive: false }); }
  function wheel(e) { if (!enabled || e.inSeen) return; e.inSeen = true; e.preventDefault(); zoom += clamp(e.deltaY, -120, 120) / 120; }
  addEventListener('pointermove', moved); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  // Butang tidak menghantar sentuhan ke lapisan di bawah.
  jumpB.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); if (!enabled) return; jumpId = e.pointerId; jumpEdge = true; jumpB.classList.add('on'); });
  actB.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); if (!enabled) return; actEdge = true; actB.classList.add('on'); });
  // iOS lama masih cuba zum dengan dua jari walaupun touch-action: none.
  layer.addEventListener('touchmove', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  addEventListener('gesturestart', (e) => e.preventDefault());

  // ---- papan kekunci ----
  addEventListener('keydown', (e) => {
    if (!enabled || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const k = e.code;
    if (MOVE[k] || k === 'ShiftLeft' || k === 'ShiftRight') { keys.add(k); setTouch(false); if (k[0] === 'A') e.preventDefault(); recompute(); }
    else if (k === 'Space') { e.preventDefault(); setTouch(false); if (!e.repeat) { jumpEdge = true; keys.add(k); } }
    else if (k === 'KeyE') { if (!e.repeat) actEdge = true; }
    else if (ACT[k] && !e.repeat) { e.preventDefault(); bus.emit(ACT[k]); }
  });
  addEventListener('keyup', (e) => { if (keys.delete(e.code)) { if (e.code === 'Space') e.preventDefault(); recompute(); } });
  addEventListener('blur', release);
  document.addEventListener('visibilitychange', () => { if (document.hidden) release(); });

  return {
    move, look,
    get run() { return stickRun || keys.has('ShiftLeft') || keys.has('ShiftRight'); },
    get jump() { return jumpEdge; },
    get jumpHeld() { return jumpId !== null || keys.has('Space'); },
    get interact() { return actEdge; },
    get climbDir() { return move.y > 0.25 ? 1 : move.y < -0.25 ? -1 : 0; },
    get isTouch() { return touch; },
    get enabled() { return enabled; },
    consumeLook() { const o = { dx: look.dx, dy: look.dy }; look.dx = look.dy = 0; return o; },
    consumeZoom() { const z = zoom; zoom = 0; return z; },
    consumeJump() { const j = jumpEdge; jumpEdge = false; return j; },
    consumeInteract() { const a = actEdge; actEdge = false; return a; },
    setEnabled(b) { if (enabled === !!b) return; enabled = !!b; layer.hidden = !b; release(); },
    setInteractVisible(b, label = '', ic) {
      actB.hidden = !b; if (!b) { actB.classList.remove('on'); return; }
      if (actT.textContent !== label) { actT.textContent = label; actB.setAttribute('aria-label', label || 'Guna'); }
      const want = ic || 'hand'; if (actB.dataset.i !== want) { actB.dataset.i = want; actB.querySelector('svg').outerHTML = icon(want, 34); }
    },
    on: bus.on,
    release,
  };
}
