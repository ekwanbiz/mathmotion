// Pergerakan dan perlanggaran watak. Tiada Three.js, boleh diuji dalam Node.
// Pelanggar: { type:'cyl', x,z,r,y0,y1 } atau { type:'box', x,z,hx,hz,rot,y0,y1 }, dengan enabled !== false.
import { clamp, damp, dampAngle } from './util.js';

export const P = { radius: 0.38, height: 1.7, walk: 3.6, run: 7.2, jump: 8, gravity: 21, step: 0.42, maxSlope: 1.25, slip: 1.4, coyote: 0.12, buffer: 0.14, climb: 2.6 };

export function createColliders(cell = 8) {
  const grid = new Map(), all = new Set();
  const span = (c) => { const e = c.type === 'cyl' ? c.r : Math.hypot(c.hx, c.hz); return [c.x - e, c.x + e, c.z - e, c.z + e].map((v) => Math.floor(v / cell)); };
  const each = (c, f) => { const [a, b, d, e] = span(c); for (let i = a; i <= b; i++) for (let j = d; j <= e; j++) f(i + ',' + j); };
  return {
    all,
    add(c) { if (Array.isArray(c)) { c.forEach((q) => this.add(q)); return c; } all.add(c); each(c, (k) => { if (!grid.has(k)) grid.set(k, new Set()); grid.get(k).add(c); }); return c; },
    remove(c) { all.delete(c); each(c, (k) => grid.get(k)?.delete(c)); },
    near(x, z, r = 2) { const o = new Set(); for (let i = Math.floor((x - r) / cell); i <= Math.floor((x + r) / cell); i++) for (let j = Math.floor((z - r) / cell); j <= Math.floor((z + r) / cell); j++) grid.get(i + ',' + j)?.forEach((c) => c.enabled !== false && o.add(c)); return o; },
  };
}
const local = (c, x, z) => { const s = Math.sin(c.rot || 0), k = Math.cos(c.rot || 0), dx = x - c.x, dz = z - c.z; return [dx * k - dz * s, dx * s + dz * k]; };
function over(c, x, z, pad) {
  if (c.type === 'cyl') return Math.hypot(x - c.x, z - c.z) <= c.r + pad;
  const [a, b] = local(c, x, z); return Math.abs(a) <= c.hx + pad && Math.abs(b) <= c.hz + pad;
}
// Tinggi permukaan pijak di (x,z) untuk kaki pada ketinggian y.
export function supportAt(world, x, z, y) {
  let h = world.heightAt(x, z), on = null;
  for (const c of world.colliders.near(x, z, 1)) if (c.y1 <= y + P.step && c.y1 > h && over(c, x, z, 0.12)) { h = c.y1; on = c; }
  return { h, on };
}
function pushOut(world, b) {
  for (let it = 0; it < 3; it++) {
    let hit = false;
    for (const c of world.colliders.near(b.x, b.z, 2)) {
      if (b.y + P.height <= c.y0 || b.y + P.step >= c.y1) continue;
      if (c.type === 'cyl') {
        const dx = b.x - c.x, dz = b.z - c.z, d = Math.hypot(dx, dz), m = c.r + P.radius;
        if (d < m) { const k = d > 1e-5 ? m / d : 0; b.x = c.x + (k ? dx * k : m); b.z = c.z + dz * k; hit = true; }
      } else {
        const s = Math.sin(c.rot || 0), k = Math.cos(c.rot || 0), [lx, lz] = local(c, b.x, b.z);
        const qx = clamp(lx, -c.hx, c.hx), qz = clamp(lz, -c.hz, c.hz); let nx = lx, nz = lz;
        if (qx === lx && qz === lz) { const ex = c.hx - Math.abs(lx), ez = c.hz - Math.abs(lz); if (ex < ez) nx = Math.sign(lx || 1) * (c.hx + P.radius); else nz = Math.sign(lz || 1) * (c.hz + P.radius); }
        else { const dx = lx - qx, dz = lz - qz, d = Math.hypot(dx, dz); if (d >= P.radius) continue; nx = qx + dx / d * P.radius; nz = qz + dz / d * P.radius; }
        b.x = c.x + nx * k + nz * s; b.z = c.z - nx * s + nz * k; hit = true;
      }
    }
    if (!hit) break;
  }
}

export function createBody(spawn, world) {
  return { x: spawn.x, z: spawn.z, y: world.heightAt(spawn.x, spawn.z), vx: 0, vy: 0, vz: 0, yaw: spawn.yaw || 0, grounded: true, coyote: 0, buffer: 0, state: 'idle', climb: null, climbT: 0, on: null, speed: 0, landed: 0, jumped: false };
}
// input: { x, z } arah dunia (panjang 0..1), run, jump (baru ditekan), jumpHeld, climbDir (-1..1)
export function stepBody(b, input, world, dt) {
  b.jumped = false; b.landed = 0;
  if (b.climb) return stepClimb(b, input, world, dt);
  const len = Math.min(1, Math.hypot(input.x, input.z)), top = (input.run ? P.run : P.walk) * len;
  const ux = len > 0.01 ? input.x / Math.hypot(input.x, input.z) : 0, uz = len > 0.01 ? input.z / Math.hypot(input.x, input.z) : 0;
  const wade = b.grounded && world.waterY != null && b.y < world.waterY - 0.1 && !b.on ? 0.55 : 1;
  const k = b.grounded ? 12 : 7;
  b.vx = damp(b.vx, ux * top * wade, k, dt); b.vz = damp(b.vz, uz * top * wade, k, dt);
  if (len > 0.05) b.yaw = dampAngle(b.yaw, Math.atan2(ux, uz), 12, dt);
  b.buffer = input.jump ? P.buffer : Math.max(0, b.buffer - dt);
  b.coyote = b.grounded && !b.slip ? P.coyote : Math.max(0, b.coyote - dt);
  if (b.buffer > 0 && b.coyote > 0) { b.vy = P.jump; b.grounded = false; b.coyote = b.buffer = 0; b.jumped = true; }
  if (!b.grounded) { b.vy -= P.gravity * (b.vy > 0 && !input.jumpHeld ? 1.7 : 1) * dt; b.vy = Math.max(b.vy, -28); }

  // Gerak mendatar, paksi demi paksi supaya pemain menggelongsor pada cerun curam.
  const steps = Math.max(1, Math.ceil(Math.hypot(b.vx, b.vz) * dt / 0.2)), sx = b.vx * dt / steps, sz = b.vz * dt / steps;
  for (let i = 0; i < steps; i++) {
    for (const [dx, dz] of [[sx, 0], [0, sz]]) {
      if (!dx && !dz) continue;
      const nx = b.x + dx, nz = b.z + dz, h = world.heightAt(nx, nz), now = world.heightAt(b.x, b.z), d = Math.abs(dx + dz);
      const steep = h > b.y + 0.02 && (h - now) / d > P.maxSlope;
      if (steep || h > b.y + P.step + 0.1) { if (dx) b.vx *= 0.2; else b.vz *= 0.2; continue; }
      b.x = nx; b.z = nz;
    }
    const ox = b.x, oz = b.z; pushOut(world, b);
    if (world.heightAt(b.x, b.z) > b.y + P.step + 0.3) { b.x = ox - sx; b.z = oz - sz; }
  }
  const r = Math.hypot(b.x, b.z); if (r > world.bound) { b.x *= world.bound / r; b.z *= world.bound / r; }

  // Menegak
  const was = b.y; if (!b.grounded) b.y += b.vy * dt;
  if (b.vy > 0) for (const c of world.colliders.near(b.x, b.z, 1)) if (was + P.height <= c.y0 + 0.05 && b.y + P.height > c.y0 && over(c, b.x, b.z, 0)) { b.y = c.y0 - P.height; b.vy = 0; }
  const { h, on } = supportAt(world, b.x, b.z, Math.max(was, b.y));
  if (b.grounded) {
    if (h < b.y - 0.45) { b.grounded = false; b.vy = 0; b.on = null; } else { b.y = h; b.on = on; b.vy = 0; }
  } else if (b.vy <= 0 && b.y <= h) { b.landed = -b.vy; b.y = h; b.vy = 0; b.grounded = true; b.on = on; }
  else b.y = Math.max(b.y, world.heightAt(b.x, b.z)); // melompat mendaki cerun: kaki tidak tenggelam dalam tanah
  // Cerun terlalu curam: tergelincir turun, dan tidak boleh dijadikan tapak melompat (jika tidak tebing boleh didaki).
  b.slip = false;
  if (b.grounded && !b.on) {
    const e = 0.4, gx = (world.heightAt(b.x + e, b.z) - world.heightAt(b.x - e, b.z)) / (2 * e), gz = (world.heightAt(b.x, b.z + e) - world.heightAt(b.x, b.z - e)) / (2 * e), g = Math.hypot(gx, gz);
    if (g > P.slip) { b.slip = true; b.x -= gx / g * 5 * dt; b.z -= gz / g * 5 * dt; pushOut(world, b); b.y = supportAt(world, b.x, b.z, b.y).h; }
  }
  b.speed = Math.hypot(b.vx, b.vz);
  b.state = !b.grounded ? (b.vy > 0 ? 'jump' : 'fall') : b.speed < 0.25 ? 'idle' : b.speed < 4.6 ? 'walk' : 'run';
}
export function findClimb(b, climbs) {
  for (const c of climbs) {
    const dx = b.x - c.base[0], dz = b.z - c.base[2], out = dx * c.nx + dz * c.nz, side = Math.abs(dx * c.nz - dz * c.nx);
    if (side < c.half && out > -0.9 && out < 1.5 && b.y < c.top[1] - 1.2 && b.y > c.base[1] - 1.2) return { climb: c, end: 'base' };
    const tx = b.x - c.top[0], tz = b.z - c.top[2];
    if (Math.abs(b.y - c.top[1]) < 0.8 && Math.hypot(tx, tz) < 1.5) return { climb: c, end: 'top' };
  }
  return null;
}
export function startClimb(b, hit) {
  const c = hit.climb; b.climb = c; b.climbT = 0; b.vx = b.vy = b.vz = 0; b.grounded = false;
  b.x = c.base[0]; b.z = c.base[2]; b.y = hit.end === 'top' ? c.top[1] - 0.9 : Math.max(b.y, c.base[1]) + 0.15; b.yaw = Math.atan2(-c.nx, -c.nz); b.state = 'climb'; b.speed = 0;
}
function stepClimb(b, input, world, dt) {
  const c = b.climb;
  if (b.climbT > 0) { // tarik badan naik ke atas tebing
    b.climbT += dt * 2.2; const t = Math.min(1, b.climbT), up = Math.min(1, t * 1.8), fw = clamp((t - 0.4) / 0.6, 0, 1);
    b.y = c.top[1] - 0.9 + 0.95 * up; b.x = c.base[0] + (c.top[0] - c.base[0]) * fw; b.z = c.base[2] + (c.top[2] - c.base[2]) * fw; b.state = 'mantle';
    if (t >= 1) { b.climb = null; b.climbT = 0; b.grounded = true; b.y = supportAt(world, b.x, b.z, c.top[1] + 0.3).h; b.state = 'idle'; }
    return;
  }
  b.state = 'climb'; b.vy = input.climbDir * P.climb; b.y += b.vy * dt; b.speed = Math.abs(b.vy);
  if (input.jump) { b.climb = null; b.vx = c.nx * 4; b.vz = c.nz * 4; b.vy = 3.5; b.yaw = Math.atan2(c.nx, c.nz); b.jumped = true; return; }
  if (b.y >= c.top[1] - 0.9) { b.y = c.top[1] - 0.9; b.climbT = 0.001; }
  if (b.y <= c.base[1]) { b.y = c.base[1]; if (input.climbDir < 0) { b.climb = null; b.grounded = true; b.vy = 0; } }
}
