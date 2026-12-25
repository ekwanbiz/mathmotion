// Dua mekanisme purba: dail pintu batu dan peti roda gigi. Pemain memutar, menarik dan memasang; bukan memilih jawapan.
import { chestHint, GEAR_MIN, GEAR_MAX } from '../math/questions.js';
import { clamp, rng } from '../core/util.js';

const mod = (n, m) => ((n % m) + m) % m;
const SPOKEN = { '×': 'darab', '÷': 'bahagi', '+': 'tambah', '−': 'tolak', '-': 'tolak' };
const X_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const CHEV = '<svg viewBox="0 0 40 18" aria-hidden="true"><path d="M5 15L20 5l15 10"/></svg>';

// ---------- Tekstur batu dan kayu dilukis sekali sahaja ----------
let textured = false;
function paintTextures() {
  if (textured) return; textured = true;
  const make = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); return `url(${c.toDataURL()})`; };
  const r = rng(77), S = 256;
  const stone = make(S, S, (g) => {
    g.fillStyle = '#a2997f'; g.fillRect(0, 0, S, S);
    const blob = (x, y, rad, col) => { for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { if (x + dx + rad < 0 || x + dx - rad > S || y + dy + rad < 0 || y + dy - rad > S) continue;
      const k = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad); k.addColorStop(0, col); k.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); g.fillStyle = k; g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2); } };
    for (let i = 0; i < 46; i++) blob(r() * S, r() * S, r.range(24, 70), r() < 0.5 ? 'rgba(74,72,54,.17)' : 'rgba(214,202,166,.2)');
    for (let i = 0; i < 9; i++) blob(r() * S, r() * S, r.range(14, 34), 'rgba(88,112,64,.16)');
    for (let i = 0; i < 1500; i++) { const x = r() * S, y = r() * S, s = r.range(0.6, 1.9), d = r() < 0.55; g.fillStyle = d ? 'rgba(52,48,34,.24)' : 'rgba(240,230,198,.24)'; g.fillRect(x, y, s, s); }
    for (let i = 0; i < 26; i++) { const x = r.range(8, S - 8), y = r.range(8, S - 8), s = r.range(1.5, 3.6); g.fillStyle = 'rgba(46,42,30,.34)'; g.beginPath(); g.ellipse(x, y, s, s * 0.7, r() * 3, 0, 7); g.fill(); g.fillStyle = 'rgba(244,234,204,.3)'; g.fillRect(x - s * 0.6, y + s * 0.7, s * 1.3, 1); }
  });
  const wood = make(S * 2, S / 2, (g) => { // dua papan bertindih, urat mendatar
    const W = S * 2, H = S / 4;
    for (let p = 0; p < 2; p++) {
      const y0 = p * H; g.fillStyle = ['#6f4426', '#643c21'][p]; g.fillRect(0, y0, W, H);
      for (let i = 0; i < 26; i++) { const y = y0 + r.range(3, H - 3), a = r.range(0.4, 2.2), ph = r() * 6; g.strokeStyle = r() < 0.6 ? 'rgba(38,19,8,.3)' : 'rgba(190,128,74,.2)'; g.lineWidth = r.range(0.6, 1.8); g.beginPath(); for (let x = 0; x <= W; x += 8) g.lineTo(x, y + Math.sin((x / W) * Math.PI * 4 + ph) * a); g.stroke(); }
      g.fillStyle = 'rgba(20,9,3,.75)'; g.fillRect(0, y0 + H - 3, W, 3); g.fillStyle = 'rgba(222,160,100,.28)'; g.fillRect(0, y0, W, 2);
    }
  });
  document.documentElement.style.setProperty('--ch-stone', stone); document.documentElement.style.setProperty('--ch-wood', wood);
}

// ---------- Roda gigi ----------
const teethOf = (n) => n + 10, radiusOf = (n) => teethOf(n) * 2; // modul sama, jadi gigi betul-betul berpadan
function gearSVG(n) {
  const T = teethOf(n), R = radiusOf(n), ro = R + 2.2, ri = R - 2.8, st = Math.PI * 2 / T, pt = (a, r) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  let d = '';
  for (let i = 0; i < T; i++) { const a = i * st; d += `${i ? 'L' : 'M'}${pt(a - st * 0.31, ri)}L${pt(a - st * 0.15, ro)}L${pt(a + st * 0.15, ro)}L${pt(a + st * 0.31, ri)}`; }
  d += 'Z';
  const hub = Math.max(13, R * 0.5), rim = R - 7.5, k = R > 30 ? 5 : 4; let holes = '';
  if (rim - hub > 3.5) for (let i = 0; i < k; i++) { // lubang jejari
    const a0 = (i / k) * Math.PI * 2 + 0.17, a1 = ((i + 1) / k) * Math.PI * 2 - 0.17, i0 = hub + 1.5;
    holes += `M${pt(a0, i0)}L${pt(a0 - 0.05, rim)}A${rim} ${rim} 0 0 1 ${pt(a1 + 0.05, rim)}L${pt(a1, i0)}A${i0} ${i0} 0 0 0 ${pt(a0, i0)}Z`;
  }
  return `<g class="ch-gear${n > 9 ? ' w2' : ''}"><path class="ch-gear-side" d="${d}" transform="translate(0 2.6)"/><g class="ch-spin"><path class="ch-gear-body" fill-rule="evenodd" d="${d}${holes}"/><path class="ch-gear-rim" d="M0 ${-rim - 1.6}A${rim + 1.6} ${rim + 1.6} 0 1 1 -.01 ${-rim - 1.6}Z"/></g>
  <circle class="ch-gear-hub" r="${hub}"/><text class="ch-gear-n" y="${n > 9 ? 5.4 : 6.2}" font-size="${n > 9 ? 15 : 17.5}">${n}</text></g>`;
}
const DEFS = `<svg class="ch-defs" aria-hidden="true"><defs>
<linearGradient id="chBrass" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#ffe59a"/><stop offset=".38" stop-color="#e2ab45"/><stop offset="1" stop-color="#96601d"/></linearGradient>
<linearGradient id="chHub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0be"/><stop offset="1" stop-color="#d79f3d"/></linearGradient>
<linearGradient id="chSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d7672"/><stop offset=".35" stop-color="#dfe5dc"/><stop offset="1" stop-color="#59625e"/></linearGradient>
</defs></svg>`;

const FRIEZE = '<svg class="ch-frieze" aria-hidden="true"><defs><pattern id="chMeander" width="44" height="16" patternUnits="userSpaceOnUse"><path class="lo" d="M0 14H8V3H32V12H18V8M32 14H44"/><path d="M0 13H8V2H32V11H18V7M32 13H44"/></pattern></defs><rect width="100%" height="16" fill="url(#chMeander)"/></svg>';
const EYE = '<svg class="ch-eye" viewBox="0 0 60 60" aria-hidden="true"><path class="lo" d="M4 32C12 14 40 8 56 22C52 46 20 54 4 32Z"/><path d="M4 31C12 13 40 7 56 21C52 45 20 53 4 31Z"/><circle cx="31" cy="29" r="11"/><path class="slit" d="M31 21Q35 29 31 37Q27 29 31 21Z"/><path d="M8 14Q28 -2 54 10"/></svg>';

export function createChallenges(root, { play = () => {} } = {}) {
  let cur = null; // {el, opts, solved, done, keys, dispose[]}
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isOpen = () => !!cur;

  // ---------- Rangka dialog ----------
  function mount(kind, title, opts, html) {
    if (cur) close();
    paintTextures();
    const el = document.createElement('div');
    el.className = `ch-root ch-is-${kind}`; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', title);
    el.innerHTML = html; root.appendChild(el);
    const back = document.activeElement, timers = new Set(), frames = new Set();
    const c = cur = { el, opts, solved: false, back, dead: false,
      after(ms, f) { const id = setTimeout(() => { timers.delete(id); f(); }, ms); timers.add(id); return id; },
      cancel(id) { clearTimeout(id); timers.delete(id); },
      // gelung animasi: f(dt) pulangkan false untuk berhenti
      loop(f) { let last = performance.now(), id; const step = (now) => { frames.delete(id); if (c.dead) return; const dt = clamp((now - last) / 1000, 0.001, 0.034); last = now; if (f(dt) !== false) { id = requestAnimationFrame(step); frames.add(id); } }; id = requestAnimationFrame(step); frames.add(id); },
      note(text, tone = '') { const n = el.querySelector('.ch-note'); n.dataset.tone = tone; n.firstElementChild.textContent = text.replace(/ ([×÷+−=]) /g, '\u00a0$1\u00a0'); if (!calm()) n.animate([{ transform: 'translateY(5px) rotate(.6deg)' }, { transform: 'none' }], { duration: 240, easing: 'ease-out' }); },
      release() { timers.forEach(clearTimeout); frames.forEach(cancelAnimationFrame); window.removeEventListener('keydown', onKey, true); },
    };
    const onKey = (e) => {
      if (cur !== c) return;
      e.stopPropagation(); // permainan tidak patut bergerak semasa mekanisme terbuka
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') { e.preventDefault(); if (!e.repeat) cancel(); return; }
      if (e.key === 'Tab') {
        const f = [...el.querySelectorAll('button,[tabindex="0"]')].filter((n) => !n.disabled && n.tabIndex >= 0 && n.getClientRects().length); if (!f.length) return;
        const i = f.indexOf(document.activeElement); e.preventDefault(); f[mod(i + (e.shiftKey ? -1 : 1), f.length)].focus(); return;
      }
      if (/^(Arrow|Page|Home|End| $)/.test(e.key)) e.preventDefault();
      if (!c.solved) c.keys?.(e);
    };
    window.addEventListener('keydown', onKey, true);
    el.querySelector('.ch-close').addEventListener('click', cancel);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    play('open');
    return c;
  }
  // Pemain keluar sendiri. Jika mekanisme sudah terbuka, biar animasi tamat.
  function cancel() { if (cur && !cur.solved) { play('close'); close(); } }
  // Tutup serta-merta. onSolved dahulu (jika selesai), kemudian onClose({solved}).
  function close() {
    const c = cur; if (!c) return; cur = null; c.dead = true; c.release();
    const inside = c.el.contains(document.activeElement); c.el.style.pointerEvents = 'none'; c.el.setAttribute('aria-hidden', 'true');
    if (inside) { document.activeElement.blur(); if (c.back && c.back !== document.body && c.back.isConnected) c.back.focus({ preventScroll: true }); }
    if (calm()) c.el.remove(); else { c.el.classList.add('is-out'); setTimeout(() => c.el.remove(), 220); }
    if (c.solved) c.opts.onSolved?.();
    c.opts.onClose?.({ solved: c.solved });
  }
  const shake = (el, big = 1) => { if (!calm()) el.animate([0, -7, 6, -5, 3, -1.5, 0].map((x) => ({ transform: `translate(${x * big}px,${Math.abs(x) * 0.25}px) rotate(${x * 0.05}deg)` })), { duration: 430, easing: 'ease-out' }); };
  function dust(host, n, x, y, spread, color) {
    if (calm()) return;
    for (let i = 0; i < n; i++) { const p = document.createElement('i'); p.className = 'ch-dust'; const s = 3 + Math.random() * 7; p.style.cssText = `width:${s}px;height:${s}px;left:${x}%;top:${y}%;margin-left:${(Math.random() - 0.5) * spread}px;background:${color}`; host.appendChild(p);
      p.animate([{ transform: 'none', opacity: 0.95 }, { transform: `translate(${(Math.random() - 0.5) * 46}px,${50 + Math.random() * 90}px) rotate(200deg)`, opacity: 0 }], { duration: 600 + Math.random() * 500, easing: 'cubic-bezier(.4,0,.9,.6)' }).onfinish = () => p.remove(); }
  }

  // ---------- Pintu batu ----------
  function openDoor(opts) {
    const q = opts.question, digits = Math.max(2, String(q.answer).length), names = ['Sa', 'Puluh', 'Ratus'].slice(0, digits).reverse();
    const faces = Array.from({ length: 10 }, (_, i) => `<b style="transform:rotateX(${i * 36}deg) translateZ(var(--r))">${i}</b>`).join('');
    const said = q.text.replace(/[×÷+−-]/, (m) => SPOKEN[m]);
    const c = mount('door', `Pintu batu berukir: ${said}`, opts, `<div class="ch-door" data-digits="${digits}">
      <i class="ch-moss a"></i><i class="ch-moss b"></i>${FRIEZE}
      <button class="ch-close" type="button" aria-label="Tinggalkan pintu">${X_ICON}</button>
      <div class="ch-lintel">${EYE}<div class="ch-carve" role="img" aria-label="${said}">${q.text}</div>${EYE}</div>
      <div class="ch-drums" role="group" aria-label="Dail nombor">${names.map((n, i) => `<div class="ch-col">
        <button class="ch-step" type="button" tabindex="-1" data-i="${i}" data-d="1" aria-label="Naikkan ${n.toLowerCase()}">${CHEV}</button>
        <div class="ch-well" data-i="${i}" role="spinbutton" tabindex="0" aria-label="${n}" aria-valuemin="0" aria-valuemax="9" aria-valuenow="0"><div class="ch-drum">${faces}</div></div>
        <button class="ch-step down" type="button" tabindex="-1" data-i="${i}" data-d="-1" aria-label="Turunkan ${n.toLowerCase()}">${CHEV}</button></div>`).join('')}</div>
      <div class="ch-lever"><button class="ch-pull" type="button" aria-label="Tarik tuas untuk membuka pintu"><i class="ch-rod"></i><i class="ch-grip"></i></button><span aria-hidden="true">Tarik</span></div>
      <p class="ch-note" role="status"><span>Putar dail batu, kemudian tarik tuas.</span></p>
    </div>`);
    const door = c.el.querySelector('.ch-door'), wells = [...c.el.querySelectorAll('.ch-well')], lever = c.el.querySelector('.ch-pull');
    let wrongs = 0, busy = false;

    // Setiap dail: pos (pecahan), v (halaju), target. Spring + inersia supaya terasa berat.
    const drums = wells.map((well) => { const drum = well.firstElementChild; return { well, drum, pos: 0, v: 0, target: 0, seen: 0, held: false, running: false }; });
    const draw = (d) => {
      d.drum.style.transform = `translateZ(calc(var(--r) * -1)) rotateX(${-d.pos * 36}deg)`;
      const n = Math.round(d.pos); if (n !== d.seen) { d.seen = n; play('click'); d.well.setAttribute('aria-valuenow', mod(n, 10)); }
    };
    const settle = (d) => {
      if (calm()) { d.pos = d.target; d.v = 0; draw(d); return; }
      if (d.running) return; d.running = true;
      c.loop((dt) => {
        if (d.held) { d.running = false; return false; }
        d.v += ((d.target - d.pos) * 170 - d.v * 19) * dt; d.pos += d.v * dt;
        if (Math.abs(d.target - d.pos) < 0.002 && Math.abs(d.v) < 0.02) { d.pos = d.target; d.v = 0; draw(d); d.running = false; return false; }
        draw(d);
      });
    };
    const turn = (i, by) => { if (busy) return; const d = drums[i]; d.target = Math.round(d.target) + by; settle(d); };
    const setDigit = (i, n) => { let by = n - mod(Math.round(drums[i].target), 10); if (by > 5) by -= 10; if (by < -5) by += 10; turn(i, by); };
    const value = () => drums.reduce((s, d) => s * 10 + mod(Math.round(d.target), 10), 0);
    drums.forEach((d, i) => {
      draw(d); let id = null, y = 0, moved = 0, t = 0, vel = 0;
      d.well.addEventListener('pointerdown', (e) => { if (busy || id !== null || e.button) return; id = e.pointerId; d.well.setPointerCapture(id); d.held = true; d.v = 0; y = e.clientY; moved = 0; vel = 0; t = e.timeStamp; });
      d.well.addEventListener('pointermove', (e) => { if (e.pointerId !== id || !d.held) return; const dy = e.clientY - y, face = d.drum.firstElementChild.offsetHeight || 50, dt = Math.max(1, e.timeStamp - t) / 1000; y = e.clientY; t = e.timeStamp; moved += Math.abs(dy); d.pos += dy / face; vel = vel * 0.6 + (dy / face / dt) * 0.4; draw(d); });
      const up = (e) => {
        if (e.pointerId !== id) return; id = null; if (!d.held) return; d.held = false; // tuas sudah mengunci dail
        if (moved < 6) { const b = d.well.getBoundingClientRect(), f = (e.clientY - b.top) / b.height; d.target = Math.round(d.pos) + (e.type === 'pointerup' ? (f < 0.36 ? 1 : f > 0.64 ? -1 : 0) : 0); } // ketik nombor atas atau bawah
        else { if (e.timeStamp - t > 90) vel = 0; d.v = clamp(vel, -22, 22); d.target = Math.round(d.pos + d.v * 0.16); }
        settle(d);
      };
      d.well.addEventListener('pointerup', up); d.well.addEventListener('pointercancel', up);
      let acc = 0; d.well.addEventListener('wheel', (e) => { e.preventDefault(); acc += e.deltaY; if (Math.abs(acc) >= 40) { turn(i, acc < 0 ? 1 : -1); acc = 0; } }, { passive: false });
    });
    c.el.querySelectorAll('.ch-step').forEach((b) => b.addEventListener('click', () => turn(+b.dataset.i, +b.dataset.d)));

    // Tuas: seret ke bawah, atau ketik untuk ditarik sendiri.
    let pull = 0, gen = 0; const setPull = (v) => { pull = v; lever.style.setProperty('--p', v.toFixed(3)); };
    const tween = (to, ms, then) => { if (calm()) { setPull(to); then?.(); return; } const from = pull, me = ++gen; let k = 0; c.loop((dt) => { if (me !== gen) return false; k = Math.min(1, k + dt * 1000 / ms); setPull(from + (to - from) * (to ? k * k * (3 - 2 * k) : 1 - (1 - k) ** 3)); if (k === 1) { then?.(); return false; } }); };
    const doPull = () => { if (busy) return; busy = true; play('climb');
      drums.forEach((d) => { if (d.held) { d.held = false; d.target = Math.round(d.pos); settle(d); } }); // jari lain masih memegang dail: kunci pada nombor yang kelihatan
      tween(1, 230, check); };
    let lid = null, ly = 0, travel = 1, dragged = false;
    lever.addEventListener('pointerdown', (e) => { if (busy || lid !== null || e.button) return; lid = e.pointerId; lever.setPointerCapture(lid); gen++; ly = e.clientY; travel = lever.clientHeight * 0.62; dragged = false; });
    lever.addEventListener('pointermove', (e) => { if (e.pointerId !== lid || busy) return; const f = (e.clientY - ly) / travel; if (Math.abs(e.clientY - ly) > 7) dragged = true; if (dragged) setPull(clamp(f, 0, 1) ** 1.15); });
    const lup = (e) => { if (e.pointerId !== lid) return; lid = null; if (busy) return; if (dragged && e.type === 'pointerup' && pull > 0.6) doPull(); else if (dragged || e.type === 'pointercancel') tween(0, 260); };
    lever.addEventListener('pointerup', lup); lever.addEventListener('pointercancel', lup);
    lever.addEventListener('click', (e) => { if (dragged && e.detail) { dragged = false; return; } doPull(); });

    function check() {
      const v = value();
      if (v === q.answer) {
        c.solved = true; play('stone'); door.classList.add('is-lit'); c.note('Kunci batu terlepas. Pintu bergerak.', 'ok');
        c.after(calm() ? 700 : 620, () => { door.classList.add('is-sinking'); dust(c.el, 22, 50, 26, 320, '#b9ae90'); });
        c.after(calm() ? 900 : 1650, () => { if (cur === c) close(); });
        return;
      }
      wrongs++; play('wrong'); shake(door); dust(door, 12, 50, 6, 260, '#c9bea0');
      const dir = v < q.answer ? 'lebih besar' : 'lebih kecil';
      c.note(wrongs >= 2 ? q.hint : `Batu menolak ${v}. Nombornya ${dir}.`, wrongs >= 2 ? 'hint' : 'no');
      tween(0, 420, () => { busy = false; }); opts.onWrong?.(v);
    }

    c.keys = (e) => {
      let i = drums.findIndex((d) => d.well === document.activeElement); const k = e.key;
      if (k === 'ArrowUp' || k === 'ArrowDown') { if (i < 0) wells[i = digits - 1].focus(); turn(i, k === 'ArrowUp' ? 1 : -1); }
      else if (k === 'ArrowLeft' || k === 'ArrowRight') { const row = [...wells, lever]; const at = row.indexOf(document.activeElement); row[clamp((at < 0 ? 0 : at) + (k === 'ArrowRight' ? 1 : -1), 0, digits)].focus(); }
      else if (/^\d$/.test(k)) { if (i < 0) i = 0; setDigit(i, +k); (wells[i + 1] || lever).focus(); }
      else if (k === 'Backspace') { wells[clamp((i < 0 ? digits : i) - 1, 0, digits - 1)].focus(); }
      else if ((k === 'Enter' || k === ' ') && !document.activeElement?.closest('.ch-close,.ch-step')) { e.preventDefault(); if (!e.repeat) doPull(); }
    };
    wells[0].focus({ preventScroll: true });
  }

  // ---------- Peti roda gigi ----------
  function openChest(opts) {
    const targets = opts.question.targets, nums = Array.from({ length: GEAR_MAX - GEAR_MIN + 1 }, (_, i) => i + GEAR_MIN);
    const c = mount('chest', 'Peti harta berkunci tiga', opts, `${DEFS}<div class="ch-chest">
      <div class="ch-light" aria-hidden="true"></div>
      <div class="ch-lid"><i class="ch-strap l"></i><i class="ch-strap r"></i><div class="ch-plaque">Peti Tiga Kunci</div>
        <button class="ch-close" type="button" aria-label="Tinggalkan peti">${X_ICON}</button></div>
      <div class="ch-front"><div class="ch-locks">${targets.map((t, i) => `<div class="ch-lock" data-i="${i}" role="group" aria-label="Kunci ${i + 1}: ${t}">
          <svg class="ch-pad" viewBox="0 0 84 96" aria-hidden="true"><path class="ch-shackle" d="M22 46V28a20 20 0 0 1 40 0V46"/><rect class="ch-pad-side" x="6" y="41" width="72" height="52" rx="9"/><rect class="ch-pad-body" x="6" y="38" width="72" height="52" rx="9"/><rect class="ch-pad-in" x="11" y="43" width="62" height="42" rx="6"/><text x="42" y="${t > 99 ? 72 : 74}" font-size="${t > 99 ? 22 : 28}">${t}</text></svg>
          <svg class="ch-rail" viewBox="0 0 200 100"><rect class="ch-rail-slot" x="6" y="40" width="188" height="20" rx="10"/><g class="ch-axle" data-s="0" transform="translate(56 50)"><circle r="21"/><circle class="pin" r="6"/></g><g class="ch-axle" data-s="1" transform="translate(144 50)"><circle r="21"/><circle class="pin" r="6"/></g><g class="ch-seats"></g></svg></div>`).join('')}</div>
        <div class="ch-tray" role="toolbar" aria-label="Roda gigi">${nums.map((n) => `<button class="ch-cog" type="button" data-n="${n}" tabindex="-1" aria-label="Roda gigi ${n}"><svg viewBox="-50 -48 100 100" aria-hidden="true">${gearSVG(n)}</svg></button>`).join('')}</div>
      </div>
      <p class="ch-note" role="status"><span>Pasang dua roda. Hasil darabnya mesti sama dengan nombor pada kunci.</span></p></div>`);
    const chest = c.el.querySelector('.ch-chest'), cogs = [...c.el.querySelectorAll('.ch-cog')];
    const locks = [...c.el.querySelectorAll('.ch-lock')].map((el, i) => ({ el, i, target: targets[i], gears: [null, null], seats: [null, null], open: false, busy: false, wrongs: 0, last: 0, rail: el.querySelector('.ch-rail'), layer: el.querySelector('.ch-seats') }));
    let active = 0, at = 5;

    const setActive = (i) => { active = i; locks.forEach((l) => l.el.classList.toggle('is-active', l.i === i && !l.open)); paintAxles(); };
    const paintAxles = () => locks.forEach((l) => { const next = l.gears.indexOf(null); l.el.querySelectorAll('.ch-axle').forEach((a, s) => { a.classList.toggle('is-full', l.gears[s] !== null); a.classList.toggle('is-next', l.i === active && !l.open && s === next); }); });
    const roam = (i, focus = true) => { at = mod(i, cogs.length); cogs.forEach((b, k) => { b.tabIndex = k === at ? 0 : -1; }); if (focus) cogs[at].focus({ preventScroll: true }); };
    // kedudukan paksi: roda berpadanan bertemu tepat pada jejari pic
    const seatX = (l) => { const [a, b] = l.gears; return a && b ? [100 - radiusOf(b), 100 + radiusOf(a)] : [56, 144]; };
    const spin = (l, ang) => { const [a, b] = l.gears; if (a && l.seats[0]) l.seats[0].spin.style.transform = `rotate(${ang}rad)`;
      if (b && l.seats[1]) { const T = teethOf(b); l.seats[1].spin.style.transform = `rotate(${(a ? -ang * teethOf(a) / T : ang) + (T % 2 ? 0 : Math.PI / T)}rad)`; } };
    function place2(l) { const x = seatX(l); l.seats.forEach((s, k) => { if (s) s.g.style.transform = `translate(${x[k]}px,50px)`; }); spin(l, 0); paintAxles(); }
    function seat(l, s, n) {
      unseat(l, s, true); const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'ch-seat'); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', `Tanggalkan roda ${n}`);
      g.innerHTML = `<circle r="${Math.max(30, radiusOf(n) + 3)}" fill="transparent"/>${gearSVG(n)}`;
      const x = [56, 144][s]; g.style.transform = `translate(${x}px,50px)`; l.layer.appendChild(g);
      l.gears[s] = n; l.seats[s] = { g, spin: g.querySelector('.ch-spin') }; l.last = s;
      const off = (e) => { e?.stopPropagation(); if (l.busy || l.open || !g.isConnected) return; if (!e?.detail) roam(l.gears[l.seats.findIndex((q) => q?.g === g)] - GEAR_MIN); unseat(l, l.seats.findIndex((q) => q?.g === g)); setActive(l.i); play('pickup'); };
      g.addEventListener('click', off); g.off = off;
      g.getBoundingClientRect(); place2(l); play('place');
      if (!calm()) g.querySelector('.ch-gear').animate([{ transform: 'scale(1.22)' }, { transform: 'scale(.95)' }, { transform: 'scale(1)' }], { duration: 220 });
      l.gears.every(Boolean) ? test(l) : (l.i === active && paintAxles());
    }
    function unseat(l, s, swap, fall) {
      const o = l.seats[s]; if (!o) return; const n = l.gears[s]; l.gears[s] = null; l.seats[s] = null;
      if (fall && !calm()) { const from = o.g.getBoundingClientRect(); fly(n, from, null); }
      o.g.remove(); if (!swap) place2(l);
    }
    // Roda melayang antara dulang dan paksi. to=null bermaksud jatuh keluar.
    function fly(n, from, to, then) {
      const f = ghost(n, from.width * (radiusOf(n) + 6 > 30 ? 1 : 0.9)); const cx = from.left + from.width / 2, cy = from.top + from.height / 2;
      const base = `translate(${cx}px,${cy}px)`; f.style.transform = base;
      const an = to ? f.animate([{ transform: base }, { transform: `translate(${(cx + to.x) / 2}px,${Math.min(cy, to.y) - 26}px) scale(1.12) rotate(40deg)`, offset: 0.55 }, { transform: `translate(${to.x}px,${to.y}px) rotate(70deg)` }], { duration: 250, easing: 'ease-in-out' })
        : f.animate([{ transform: base }, { transform: `translate(${cx + 14}px,${cy - 34}px) rotate(50deg)`, offset: 0.3, easing: 'ease-in' }, { transform: `translate(${cx + 36}px,${cy + 210}px) rotate(260deg)`, opacity: 0 }], { duration: 560, easing: 'ease-out' });
      c.after(to ? 245 : 555, () => { an.cancel(); f.remove(); then?.(); });
    }
    function ghost(n, w) { const f = document.createElement('div'); f.className = 'ch-ghost'; f.style.setProperty('--w', `${w}px`); const R = radiusOf(n) + 3; f.innerHTML = `<svg viewBox="${-R} ${-R} ${R * 2} ${R * 2 + 3}" aria-hidden="true">${gearSVG(n)}</svg>`; c.el.appendChild(f); return f; }
    const scaleOf = (l) => { const b = l.rail.getBoundingClientRect(); return Math.min(b.width / 200, b.height / 100); }; // SVG mungkin dikecilkan ikut tinggi
    const axlePt = (l, s) => { const b = l.rail.getBoundingClientRect(), k = scaleOf(l); return { x: b.left + b.width / 2 + [-44, 44][s] * k, y: b.top + b.height / 2 }; };
    // ketik atau Enter: roda pergi ke paksi kosong seterusnya
    function send(n) {
      const l = locks[active]; if (!l || l.open || l.busy) return; const s = l.gears.indexOf(null); if (s < 0) return;
      const cog = cogs[n - GEAR_MIN]; refill(cog);
      if (calm()) { seat(l, s, n); return; }
      l.busy = true; const k = (radiusOf(n) + 3) * 2 * scaleOf(l), b = cog.getBoundingClientRect();
      fly(n, { left: b.left + b.width / 2 - k / 2, top: b.top + b.height / 2 - k / 2, width: k, height: k }, axlePt(l, s), () => { l.busy = false; seat(l, s, n); });
    }
    const refill = (cog) => { if (!calm()) cog.firstElementChild.animate([{ transform: 'translateY(10px) scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, delay: 90, fill: 'backwards', easing: 'cubic-bezier(.2,1.4,.5,1)' }); };

    function test(l) {
      const [a, b] = l.gears, ok = a * b === l.target; l.busy = true; const slow = !calm();
      if (ok) {
        c.after(slow ? 260 : 0, () => {
          play('stone', { short: true }); let t = 0, ang = 0;
          if (slow) c.loop((dt) => { t += dt; const w = 7 * Math.sin(Math.min(1, t / 1.05) * Math.PI); ang += w * dt; spin(l, ang); return t < 1.05; });
          c.after(slow ? 780 : 50, () => { l.open = true; l.busy = false; l.el.classList.add('is-open'); l.layer.querySelectorAll('.ch-seat').forEach((g) => { g.setAttribute('tabindex', '-1'); g.setAttribute('aria-disabled', 'true'); }); play('coin');
            const left = locks.filter((q) => !q.open); c.note(`${a} × ${b} = ${l.target}. ${left.length ? `Tinggal ${left.length} kunci.` : 'Semua kunci terbuka.'}`, 'ok');
            if (left.length) { if (active === l.i) setActive((locks.find((q) => !q.open && q.i > l.i) || left[0]).i); else paintAxles(); } else finish(); });
        });
        return;
      }
      l.wrongs++;
      c.after(slow ? 250 : 0, () => { // gigi tersangkut, kunci menolak roda terakhir
        play('wrong'); shake(l.el, 0.8); let t = 0; if (slow) c.loop((dt) => { t += dt; spin(l, Math.sin(t * 46) * 0.07 * Math.max(0, 1 - t / 0.5)); return t < 0.5; });
        c.note(l.wrongs >= 2 ? chestHint(l.target, l.gears[1 - l.last], l.gears[l.last]) : `${a} × ${b} = ${a * b}, ${a * b < l.target ? 'belum cukup' : 'terlebih'} untuk ${l.target}. Tukar satu roda.`, l.wrongs >= 2 ? 'hint' : 'no');
        opts.onWrong?.({ target: l.target, gears: [a, b] });
        c.after(slow ? 760 : 300, () => { l.busy = false; unseat(l, l.last, false, true); });
      });
    }
    function finish() {
      c.solved = true; setActive(-1);
      c.after(420, () => { play('chest'); chest.classList.add('is-opening'); });
      c.after(calm() ? 1000 : 1900, () => { if (cur === c) close(); });
    }

    // Seret roda dari dulang; ekor pergerakan memberi rasa berat.
    cogs.forEach((cog, i) => {
      const n = +cog.dataset.n; let id = null, sx = 0, sy = 0, d = null, skip = false;
      const over = (x, y) => { let best = null; for (const l of locks) { if (l.open || l.busy) continue; const r = l.el.getBoundingClientRect(); if (x < r.left - 12 || x > r.right + 12 || y < r.top - 12 || y > r.bottom + 12) continue;
        const free = [0, 1].filter((s) => l.gears[s] === null); const s = (free.length ? free : [0, 1]).reduce((p, q) => (Math.abs(axlePt(l, q).x - x) < Math.abs(axlePt(l, p).x - x) ? q : p)); best = { l, s }; } return best; };
      cog.addEventListener('pointerdown', (e) => { if (c.solved || id !== null || e.button) return; id = e.pointerId; sx = e.clientX; sy = e.clientY; skip = false; cog.setPointerCapture(id); });
      cog.addEventListener('pointermove', (e) => {
        if (e.pointerId !== id) return;
        if (!d && Math.hypot(e.clientX - sx, e.clientY - sy) > 8) {
          const f = ghost(n, (radiusOf(n) + 3) * 2 * scaleOf(locks[active] || locks[0])); f.classList.add('is-held'); d = { f, x: sx, y: sy, tx: sx, ty: sy, r: 0 }; const me = d; skip = true; cog.classList.add('is-away'); roam(i, false); play('pickup');
          c.loop((dt) => { if (d !== me) return false; const k = calm() ? 1 : 1 - Math.exp(-22 * dt), vx = (me.tx - me.x) * k; me.x += vx; me.y += (me.ty - me.y) * k; me.r += (clamp(vx * 1.6, -22, 22) - me.r) * 0.2; f.style.transform = `translate(${me.x}px,${me.y}px) scale(1.1) rotate(${me.r}deg)`; });
        }
        if (d) { d.tx = e.clientX; d.ty = e.clientY - (e.pointerType === 'touch' ? 26 : 0); const o = over(d.tx, d.ty); locks.forEach((l) => l.el.classList.toggle('is-over', l === o?.l)); }
      });
      const up = (e) => {
        if (e.pointerId !== id) return; id = null; if (!d) return; const o = e.type === 'pointerup' && over(d.tx, d.ty); d.f.remove(); d = null; cog.classList.remove('is-away'); locks.forEach((l) => l.el.classList.remove('is-over')); refill(cog);
        if (o) { if (active !== o.l.i) setActive(o.l.i); seat(o.l, o.s, n); } else play('close');
      };
      cog.addEventListener('pointerup', up); cog.addEventListener('pointercancel', up);
      cog.addEventListener('click', (e) => { if (skip && e.detail) { skip = false; return; } if (c.solved) return; roam(i, false); send(n); });
    });
    locks.forEach((l) => l.el.addEventListener('click', () => { if (!l.open && !c.solved && active !== l.i) { setActive(l.i); play('click'); } }));

    let one = null; // '1' menunggu angka kedua: 10, 11, 12
    c.keys = (e) => {
      const k = e.key, seatEl = document.activeElement?.closest?.('.ch-seat');
      if (k === 'ArrowLeft' || k === 'ArrowRight') { const inTray = document.activeElement?.classList.contains('ch-cog'); roam(at + (inTray ? (k === 'ArrowRight' ? 1 : -1) : 0)); play('click'); }
      else if (k === 'ArrowUp' || k === 'ArrowDown') { const d = k === 'ArrowDown' ? 1 : -1; for (let i = 1; i <= locks.length; i++) { const j = mod(active + d * i, locks.length); if (!locks[j].open) { if (j !== active) { setActive(j); play('click'); c.note(`Kunci ${j + 1} dipilih. Nombornya ${locks[j].target}.`); } break; } } }
      else if ((k === 'Enter' || k === ' ') && seatEl) { e.preventDefault(); if (!e.repeat) seatEl.off(); }
      else if (k === 'Enter' && e.repeat) e.preventDefault();
      else if (k === ' ' && document.activeElement?.classList.contains('ch-cog')) { e.preventDefault(); if (!e.repeat) document.activeElement.click(); }
      else if (k === 'Backspace') { const l = locks[active]; if (l && !l.open && !l.busy) { const s = l.gears[l.last] !== null ? l.last : l.gears.findIndex((g) => g !== null); if (s >= 0) { unseat(l, s); play('pickup'); } } }
      else if (/^\d$/.test(k)) { const ten = one; if (one) { c.cancel(one); one = null; } if (ten && +k <= 2) { roam(8 + +k); send(10 + +k); } else if (k === '1') one = c.after(1200, () => { one = null; }); else if (+k >= 2) { roam(+k - GEAR_MIN); send(+k); } }
    };
    setActive(0); roam(at);
  }

  return { isOpen, close, openDoor, openChest };
}
