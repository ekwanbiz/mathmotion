// Bot pemain: berjalan ikut laluan dengan joystick, menjawab soalan, sampai boss tewas.
window.makeBot = (g) => { window.__manual = 1; const L = () => g.W.layout, dt = 1 / 30, log = [];
  const aim = (x, z) => { const a = Math.atan2(-(x - g.p.pos.x), -(z - g.p.pos.z)) - g.cam.yaw, j = g.input._joy; j.id = 99; j.x = -Math.sin(a); j.y = Math.cos(a); }, halt = () => { const j = g.input._joy; j.id = null; j.x = j.y = 0; };
  const bot = { log, dt, halt, aim, foesSeen: 0,
    // satu langkah; pulangkan true jika stop(g) benar
    run(sec, stop, { right = 1, dodge = true } = {}) { let stuck = 0, lx = 0, lz = 0, think = 0;
      for (let t = 0; t < sec; t += dt) { if (stop?.(g)) return true; if (g.mode !== 'play') { g.step(dt); if (stop?.(g)) return true; continue; }
        const f = g.B.foe; if (f) { halt(); if (dodge && g.B.rings.length) { const r = g.B.rings.find(r => Math.hypot(r.pos.x - g.p.pos.x, r.pos.z - g.p.pos.z) < r.r + .5); if (r) { let ax = g.p.pos.x - r.pos.x, az = g.p.pos.z - r.pos.z; if (Math.hypot(ax, az) < .2) { ax = 1; az = .3; } aim(g.p.pos.x + ax, g.p.pos.z + az); if (r.t < .15) g.input._tap('dash'); } }
          if (g.B.q && !g.B.lock) { think += dt; if (think > 1.2) { think = 0; const c = g.B.q.correct; g.answer(Math.random() < right ? c : (c + 1) % 3); } } }
        else if (!g.W.done) { const foes = g.W.foes.filter(e => !e.dead && e.area === g.W.area); let tx, tz, bd = 1e9; for (const e of foes) { const q = e.m.group.position, d = Math.hypot(q.x - g.p.pos.x, q.z - g.p.pos.z); if (d < bd) { bd = d; tx = q.x; tz = q.z; } }
          if (bd > 14) { const P = L().path; for (const q of P) if (q[1] < g.p.pos.z - 1.5 && q[1] > tz) { tx = q[0]; tz = q[1]; break; } } aim(tx, tz);
          const m = Math.hypot(g.p.pos.x - lx, g.p.pos.z - lz); lx = g.p.pos.x; lz = g.p.pos.z; stuck = m < .02 ? stuck + dt : 0; if (stuck > 4) throw new Error('tersangkut di ' + JSON.stringify([lx, g.p.pos.y, lz, g.W.id, g.W.area])); } else halt();
        g.step(dt); if (!Number.isFinite(g.p.pos.x + g.p.pos.y + g.cam.pos.x + g.p.hp)) throw new Error('NaN'); }
      return false; } }; return bot; };
