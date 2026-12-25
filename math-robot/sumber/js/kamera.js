// Kamera third-person. Kedudukan mendatar ikut pemain tepat (tiada lengah); hanya sudut, tinggi dan jarak dilembutkan.
import { jarakBebas, jarakBatas, arenaSemasa } from './fizik.js';

const KEPALA = 2.1;                        // titik asal garis pandang
const JARAK = 7.12, TUNDUK = 0.184;        // = 7 m ke belakang, 3.4 m tinggi
const TUNDUK_MIN = -0.16, TUNDUK_MAKS = 0.95;
const TUNGGU = 1.2;                        // saat tanpa input sebelum kamera membetulkan diri
const bungkus = a => Math.atan2(Math.sin(a), Math.cos(a));
const jepit = (v, a, b) => v < a ? a : v > b ? b : v;
const lembut = (kadar, dt) => 1 - Math.exp(-kadar * dt);

export class Kamera {
  constructor(camera) {
    this.camera = camera;
    this.yaw = 0; this.tunduk = TUNDUK;
    this.asasFov = this.fovSaya = camera.fov; this.tendang = 0;
    this.kadar = 0; this.senyap = 9; this.jarak = 1; this.trauma = 0; this.masa = 0; this.besar = 0; this.sisi = 1;
    this.y = 0; this.px = 0; this.pz = 0; this.vx = 0; this.vz = 0;
    this._a = { x: 0, y: 0, z: 0 }; this._b = { x: 0, y: 0, z: 0 };
    this.kuatGoncang = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.25 : 1;
  }

  reset(pos, yaw = 0) {
    this.yaw = bungkus(yaw); this.tunduk = TUNDUK; this.kadar = 0; this.senyap = 9;
    this.trauma = 0; this.besar = 0; this.jarak = 1; this.tendang = 0; this.vx = this.vz = 0;
    this.y = pos.y; this.px = pos.x; this.pz = pos.z;
    this._fov(); this._letak(pos, null, null, 0);
  }

  goncang(k) { this.trauma = Math.min(1, this.trauma + k); }

  update(dt, { pos, laju = 0, kamX = 0, kamY = 0, sasaran = null, tinggiSasaran = 0, batas = arenaSemasa()?.batas }, colliders) {
    if (kamX || kamY) {
      this.yaw = bungkus(this.yaw - kamX);
      this.tunduk = jepit(this.tunduk + kamY, TUNDUK_MIN, TUNDUK_MAKS);
      this.senyap = 0; this.kadar = 0;
    } else this.senyap += dt;

    if (dt > 0) {
      const a = lembut(12, dt);
      this.vx += ((pos.x - this.px) / dt - this.vx) * a; this.vz += ((pos.z - this.pz) / dt - this.vz) * a;
      this.px = pos.x; this.pz = pos.z;
      this.kadar += (this._kadarAuto(pos, laju, sasaran) - this.kadar) * lembut(6, dt);
      this.yaw = bungkus(this.yaw + this.kadar * dt);
      if (this.senyap > TUNGGU && laju > 1.5) this.tunduk += (TUNDUK - this.tunduk) * lembut(0.9, dt);
      this.besar += (jepit((tinggiSasaran - 3) / 3.5, 0, 1) - this.besar) * lembut(1.8, dt);
      this.y += (pos.y - this.y) * lembut(9, dt);
      this.tendang += (jepit((laju - 6.5) / 14, 0, 1) * 7 - this.tendang) * lembut(6, dt);
      this.trauma = Math.max(0, this.trauma - 1.5 * dt); this.masa += dt;
    }
    this._fov();
    this._letak(pos, colliders, batas, dt);
  }

  // Kelajuan putaran automatik (rad/s) untuk membingkai sasaran atau mengekori arah gerak.
  _kadarAuto(pos, laju, sasaran) {
    if (this.senyap < TUNGGU) return 0;
    const mula = jepit((this.senyap - TUNGGU) / 0.6, 0, 1);
    const gerak = laju > 1.5 && Math.hypot(this.vx, this.vz) > 1.2;
    const bezaGerak = gerak ? bungkus(Math.atan2(this.vx, this.vz) - this.yaw) : 0;
    if (sasaran) {
      const dx = sasaran.x - pos.x, dz = sasaran.z - pos.z;
      if (dx * dx + dz * dz < 0.25) return 0;
      const beza = bungkus(Math.atan2(dx, dz) - this.yaw), jauh = Math.abs(beza);
      // Letak sasaran sedikit ke tepi supaya badan pemain tidak menutupnya.
      if (jauh > 0.12) this.sisi = Math.sign(beza);
      const ralat = beza - this.sisi * (this.camera.aspect < 1 ? 0.32 : 0.5), lebih = Math.abs(ralat) - 0.08;
      if (lebih <= 0) return 0;
      // Pemain sedang lari meninggalkan sasaran: jangan pusingkan dia semula.
      const w = gerak && Math.abs(bezaGerak) < 1.2 ? jepit((1.9 - jauh) / 0.7, 0, 1) : 1;
      return Math.sign(ralat) * Math.min(1.8, lebih * 4) * w * mula;
    }
    if (!gerak) return 0;
    // Pudar ke sifar apabila berlari ke arah kamera; jika tidak, arah "belakang" berputar tanpa henti.
    const w = jepit((2.2 - Math.abs(bezaGerak)) / 0.9, 0, 1);
    return Math.sin(bezaGerak) * 0.75 * w * mula;
  }

  _fov() {
    const c = this.camera;
    if (c.fov !== this.fovSaya) this.asasFov = c.fov;        // main.js menukar fov asas (resize)
    const f = this.asasFov + (this.tendang < 0.02 ? 0 : this.tendang);
    if (Math.abs(f - c.fov) > 0.01) { c.fov = f; c.updateProjectionMatrix(); }
    this.fovSaya = c.fov;
  }

  _letak(pos, colliders, batas, dt) {
    const c = this.camera, a = this._a, b = this._b, s = Math.sin(this.yaw), k = Math.cos(this.yaw);
    const D = JARAK * (c.aspect < 0.8 ? 1.12 : 1) * (1 + 0.5 * this.besar), datar = Math.cos(this.tunduk) * D;
    a.x = pos.x; a.y = this.y + KEPALA; a.z = pos.z;
    b.x = a.x - s * datar; b.y = a.y + Math.sin(this.tunduk) * D; b.z = a.z - k * datar;
    // "keras" tidak boleh dilepasi; "awal" menarik kamera masuk perlahan sebelum sampai ke situ.
    const keras = Math.min(jarakBebas(a, b, colliders, 0.3, 0.15), jarakBatas(a, b, batas, 0.35));
    const awal = Math.min(keras, jarakBebas(a, b, colliders, 0.65, 0.2));
    this.jarak += (awal - this.jarak) * (dt > 0 ? lembut(awal < this.jarak ? 10 : 2.6, dt) : 1);
    this.jarak = Math.min(this.jarak, keras);
    const t = this.jarak, naik = (1 - t) ** 2 * 1.3;          // rapat dinding: pandang dari atas kepala
    const x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t, y = Math.max(0.4, a.y + (b.y - a.y) * t + naik);
    c.position.set(x, y, z);
    c.lookAt(a.x + s * 2, this.y + 2 + 1.7 * this.besar, a.z + k * 2);   // pemain di separuh bawah, ruang atas untuk soalan
    if (this.trauma > 0) {
      const g = this.trauma ** 2 * this.kuatGoncang, m = this.masa;
      c.rotateX(g * 0.035 * Math.sin(m * 47) * Math.cos(m * 19));
      c.rotateY(g * 0.035 * Math.sin(m * 41 + 1.3) * Math.cos(m * 23));
      c.rotateZ(g * 0.05 * Math.sin(m * 37 + 2.1));
    }
    c.updateMatrixWorld?.();
  }
}
