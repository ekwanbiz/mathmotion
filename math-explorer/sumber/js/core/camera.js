// Kamera orang ketiga: mengikut dari belakang, mengelak dinding dan bumi, perlahan-lahan kembali ke belakang pemain.
import { clamp, damp, dampAngle } from './util.js';

export function createCameraRig(cam, world) {
  const s = { yaw: Math.PI, pitch: 0.34, dist: 6.2, want: 6.2, idle: 9, x: 0, y: 2, z: 0, shake: 0 };
  const solid = (c, x, y, z) => {
    if (y < c.y0 - 0.1 || y > c.y1 + 0.1) return false;
    if (c.type === 'cyl') return c.r > 1.6 && Math.hypot(x - c.x, z - c.z) < c.r + 0.2;
    if (Math.min(c.hx, c.hz) < 0.3) return false; // rel nipis tidak menghalang kamera
    const a = Math.sin(c.rot || 0), k = Math.cos(c.rot || 0), dx = x - c.x, dz = z - c.z;
    return Math.abs(dx * k - dz * a) < c.hx + 0.2 && Math.abs(dx * a + dz * k) < c.hz + 0.2;
  };
  function free(x, y, z, dx, dy, dz, max) { // jarak bebas dari kepala pemain ke arah kamera
    const n = 14; for (let i = 1; i <= n; i++) {
      const d = max * i / n, px = x + dx * d, py = y + dy * d, pz = z + dz * d;
      if (world.heightAt(px, pz) + 0.25 > py) return max * (i - 1) / n;
      for (const c of world.colliders.near(px, pz, 0.5)) if (solid(c, px, py, pz)) return max * (i - 1) / n;
    }
    return max;
  }
  return {
    state: s,
    snap(b, yaw = b.yaw) { s.yaw = yaw; s.pitch = 0.34; s.x = b.x; s.y = b.y + 1.45; s.z = b.z; s.dist = s.want; this.update(0.016, b, { dx: 0, dy: 0 }, 0, 0); },
    shake(a) { s.shake = Math.max(s.shake, a); },
    update(dt, b, look, zoom, moveX) {
      if (look.dx || look.dy) s.idle = 0; else s.idle += dt;
      s.yaw -= look.dx * 0.0052; s.pitch = clamp(s.pitch + look.dy * 0.0042, -0.25, 1.25); s.want = clamp(s.want + zoom * 0.6, 3.2, 9);
      // Bantu pusing hanya bila pemain membelok dan tidak menyentuh kamera.
      if (s.idle > 1 && b.speed > 1 && Math.abs(moveX) > 0.15 && !b.climb) s.yaw = dampAngle(s.yaw, b.yaw, 0.55 * Math.abs(moveX) * Math.min(1, b.speed / 5), dt);
      if (b.climb && s.idle > 0.5) { s.yaw = dampAngle(s.yaw, b.yaw, 2.5, dt); s.pitch = damp(s.pitch, 0.1, 2, dt); }
      s.x = damp(s.x, b.x, 14, dt); s.z = damp(s.z, b.z, 14, dt); s.y = damp(s.y, b.y + 1.45, b.grounded ? 9 : 6, dt);
      const cp = Math.cos(s.pitch), dx = -Math.sin(s.yaw) * cp, dz = -Math.cos(s.yaw) * cp, dy = Math.sin(s.pitch);
      const f = free(s.x, Math.max(s.y, world.heightAt(s.x, s.z) + 0.6), s.z, dx, dy, dz, s.want);
      s.dist = f < s.dist ? damp(s.dist, f, 22, dt) : damp(s.dist, f, 3, dt);
      const d = Math.max(0.3, s.dist); /* badan berjejari .38: lebih jauh daripada ini kamera menembusi dinding di belakang */ let q = 0; if (s.shake > 0.001) { q = s.shake; s.shake = damp(s.shake, 0, 4, dt); }
      cam.position.set(s.x + dx * d + (Math.random() - 0.5) * q, s.y + dy * d + (Math.random() - 0.5) * q, s.z + dz * d);
      cam.position.y = Math.max(cam.position.y, world.heightAt(cam.position.x, cam.position.z) + 0.2);
      cam.lookAt(s.x + Math.sin(s.yaw) * 1.2, s.y + 0.15, s.z + Math.cos(s.yaw) * 1.2);
      return d;
    },
  };
}
