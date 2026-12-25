// Kamera: hanya condong, geser dan zum; tidak pernah berpusing. Jadi +x sentiasa ke kanan.
// Titik satah (x, y) berada di dunia pada (x, 0, -y).
import { PerspectiveCamera } from 'three';

const CONDONG_MAKS = 1.05;
const ZUM_MIN = 0.85;
const ZUM_MAKS = 4.5;
const kepit = (v, a, b) => Math.min(b, Math.max(a, v));

export function createKamera(had) {
  const kamera = new PerspectiveCamera(30, 1, 1, 200);
  const k = { condong: 0.6, ox: 0, oz: 0, zum: 1 };
  const inset = { top: 0, right: 0, bottom: 0, left: 0 };
  let lebar = 1, tinggi = 1;
  let f = 1, D = 1, cx = 0, cz = 0, px0 = 0, py0 = 0, sin = 0, cos = 1;

  // Titik yang mesti muat dalam kawasan bebas: satah, label, dan penjelajah di baris teratas.
  const tepi = had + 0.95;
  const SUDUT = [[-tepi, 0, -had - 0.3], [tepi, 0, -had - 0.3], [-tepi, 0, had + 0.45], [tepi, 0, had + 0.45], [0, 0, -had - 1], [0, 1.45, -had]];

  // Dunia -> anjakan piksel daripada titik prinsipal (v ke atas).
  function unjur(x, y, z, jarak, tx, tz) {
    const dx = x - tx, dy = y - jarak * cos, dz = z - tz - jarak * sin;
    const dalam = -dy * cos - dz * sin;
    return [f * dx / dalam, f * (dy * sin - dz * cos) / dalam, dalam];
  }

  function terap() {
    const w = Math.max(120, lebar - inset.left - inset.right);
    const h = Math.max(120, tinggi - inset.top - inset.bottom);
    px0 = inset.left + (lebar - inset.left - inset.right) / 2;
    py0 = inset.top + (tinggi - inset.top - inset.bottom) / 2;
    f = 1.35 * Math.max(lebar, tinggi);
    sin = Math.sin(k.condong); cos = Math.cos(k.condong);

    let jarak = f * 2 * tepi / w, tz = 0;
    for (let i = 0; i < 14; i++) {
      let maksX = 0, minV = Infinity, maksV = -Infinity;
      for (const [x, y, z] of SUDUT) {
        const [u, v] = unjur(x, y, z, jarak, 0, tz);
        maksX = Math.max(maksX, Math.abs(u)); minV = Math.min(minV, v); maksV = Math.max(maksV, v);
      }
      tz -= (maksV + minV) / 2 * jarak / (f * cos);
      jarak *= Math.max(2 * maksX / w, (maksV - minV) / h);
    }
    const had2 = had * (1 - 1 / Math.max(1, k.zum)) + 2;
    k.ox = kepit(k.ox, -had2, had2); k.oz = kepit(k.oz, -had2, had2);
    D = jarak / k.zum; cx = k.ox; cz = tz + k.oz;

    kamera.position.set(cx, D * cos, cz + D * sin);
    kamera.rotation.set(k.condong - Math.PI / 2, 0, 0);
    kamera.fov = 2 * Math.atan(tinggi / 2 / f) * 180 / Math.PI;
    kamera.aspect = lebar / tinggi;
    kamera.near = D * 0.25; kamera.far = D + 90;
    kamera.setViewOffset(lebar, tinggi, lebar / 2 - px0, tinggi / 2 - py0, lebar, tinggi);
    kamera.updateMatrixWorld();
  }

  function keKoordinat(px, py) {
    const u = (px - px0) / f, v = (py0 - py) / f;
    const turun = cos - v * sin;
    if (turun < 1e-4) return null;
    const t = D * cos / turun;
    return { x: cx + t * u, y: -(cz + D * sin - t * (sin + v * cos)) };
  }

  function keSkrin(x, y, tinggiDunia = 0) {
    const [u, v] = unjur(x, tinggiDunia, -y, D, cx, cz);
    return { px: px0 + u, py: py0 - v };
  }

  function alih(dari, ke) {
    if (!dari || !ke) return;
    k.ox += dari.x - ke.x; k.oz -= dari.y - ke.y;
    terap();
  }

  // Skrin menegak disekat oleh lebar, jadi condong kurang supaya satah lebih tinggi; skrin melintang sebaliknya.
  function condongBagi(mod, pandangan) {
    if (mod === 'menu') return 0.95;
    if (pandangan === 'atas') return 0;
    const nisbah = (lebar - inset.left - inset.right) / Math.max(1, tinggi - inset.top - inset.bottom);
    return 0.58 + 0.2 * kepit((nisbah - 0.9) / 0.6, 0, 1);
  }

  return {
    kamera, k, condongBagi, inset, terap, keKoordinat, keSkrin,
    setSaiz(w, h) { lebar = w; tinggi = h; terap(); },
    geser(dx, dy, px = px0, py = py0) { alih(keKoordinat(px - dx, py - dy), keKoordinat(px, py)); },
    zum(faktor, px = px0, py = py0) {
      const asal = keKoordinat(px, py);
      k.zum = kepit(k.zum * faktor, ZUM_MIN, ZUM_MAKS);
      terap();
      alih(asal, keKoordinat(px, py));
    },
    setCondong(r) { k.condong = kepit(r, 0, CONDONG_MAKS); terap(); },
    // Anjakan satah minimum supaya (x, y) kembali ke dalam kawasan bebas; null jika sudah nampak.
    anjakanUntuk(x, y) {
      const s = keSkrin(x, y);
      const j = Math.min(k.zum > 1.05 ? 1.6 * f / D : 0, (lebar - inset.left - inset.right) * 0.4, (tinggi - inset.top - inset.bottom) * 0.4);
      const qx = kepit(s.px, inset.left + j, lebar - inset.right - j);
      const qy = kepit(s.py, inset.top + j, tinggi - inset.bottom - j);
      if (Math.abs(qx - s.px) < 1 && Math.abs(qy - s.py) < 1) return null;
      const q = keKoordinat(qx, qy);
      return q && { ox: k.ox + x - q.x, oz: k.oz - (y - q.y) };
    },
    get pxSeunit() { return f / D; },
    get lebar() { return lebar; },
    get tinggi() { return tinggi; },
  };
}
