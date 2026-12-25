// Kecerdasan musuh: gerakan, amaran, serangan, peluru dan serangan khas boss.
import * as THREE from '../lib/three.js';
import { MUSUH } from './config.js';
import { gerakBadan, terhalang } from './fizik.js';
import { ciptaModelMusuh } from './musuh-model.js';

const MERAH = 0xff3b30, JINGGA = 0xff7a2a, GRAVITI = 27;
// Tingkah laku setiap jenis (jarak = ruang yang dijaga, putar = rad/s, julat = jarak boleh mula menyerang).
const GAYA = {
  mini:    { jarak: 5.8, putar: 7,   julat: 8.5, keliling: 0.8, pecut: 7 },
  warrior: { jarak: 4.6, putar: 5.5, julat: 3.3, keliling: 0.5, pecut: 7 },
  heavy:   { jarak: 7.2, putar: 2.8, julat: 10.5, keliling: 0.4, pecut: 4 },
  titan:   { jarak: 7.8, putar: 2.4, julat: 14,  keliling: 0.35, pecut: 3 },
};
const T_TEMBAK = 0.75, T_TETAK = 0.8, T_HENTAK = 0.95, T_PELURU = 1.35, T_METEOR = 1.15, T_PANCAR = 1.6;
const KUNCI_PANCAR = 0.6, SAPU = 0.85, PANJANG_PANCAR = 21, LEBAR_PANCAR = 1.0;
const AMAN_MULA = 1.5, JEDA_KUMPULAN = 0.7, HENTAM_KUAT = 15;
const SIASAT = [0, 0.6, 1.15, 1.7, 2.3];          // sudut cubaan mengelak halangan

const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();
const ATAS = new THREE.Vector3(0, 1, 0);
const had = (x, a, b) => x < a ? a : x > b ? b : x;
const bezaSudut = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

export class Musuhan {
  constructor({ scene, kesan, bunyi, kualiti = 'tinggi', padaKena, padaMati, goncang = () => {},
    ciptaModel = ciptaModelMusuh, fizik = null, rng = Math.random }) {
    Object.assign(this, { scene, kesan, bunyi, kualiti, padaKena, padaMati, goncang, ciptaModel, rng });
    this.gerak = fizik?.gerakBadan || gerakBadan;
    this.halang = fizik?.terhalang || terhalang;
    this.senarai = [];
    this.sekarat = [];                            // model yang sedang memainkan animasi mati
    this.balasan = [];                            // serangan balas tertunda
    this.token = null; this.jeda = 0; this.lindung = 0; this.id = 0; this.yLantai = 0;
    this.p = null; this.A = null;
    this.lajuModel = { laju: 0, maks: 1 };
    this._binaKolam();
  }

  // ---------- kolam objek ----------
  _binaKolam() {
    const bahan = (color, opacity = 1) => new THREE.MeshBasicMaterial({
      color, transparent: opacity < 1, opacity, depthWrite: opacity === 1, side: THREE.DoubleSide,
      blending: opacity < 1 ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false,
    });
    this.akar = new THREE.Group(); this.akar.name = 'serangan-musuh';
    this.scene.add(this.akar);
    const tambah = mesh => { mesh.visible = false; mesh.frustumCulled = false; mesh.renderOrder = 2; this.akar.add(mesh); return mesh; };   // atas hiasan lantai (renderOrder 1)

    const gTeras = new THREE.SphereGeometry(0.15, 12, 8).scale(1, 1, 2.6);
    const gHalo = new THREE.SphereGeometry(0.3, 12, 8).scale(1, 1, 2);
    const bTeras = bahan(0xffd9c8), bHalo = bahan(0xff2418, 0.55);
    this.bolt = Array.from({ length: 8 }, () => {
      const mesh = tambah(new THREE.Mesh(gTeras, bTeras));
      mesh.add(new THREE.Mesh(gHalo, bHalo)); mesh.children[0].renderOrder = 2;
      return { aktif: false, mesh, dx: 0, dy: 0, dz: 0, umur: 0, m: null };
    });

    const gPeluru = new THREE.IcosahedronGeometry(0.34, 1), gApi = new THREE.IcosahedronGeometry(0.56, 1);
    const bPeluru = bahan(0x2a1512), bApi = bahan(0xff5a1e, 0.6);
    this.jatuhan = Array.from({ length: 10 }, () => {
      const mesh = tambah(new THREE.Mesh(gPeluru, bPeluru));
      mesh.add(new THREE.Mesh(gApi, bApi));
      return { aktif: false, mesh, t: 0, T: 1, terbang: 0.8, langit: false, lepas: false, dari: new THREE.Vector3(), ke: new THREE.Vector3(), r: 1, m: null };
    });

    // Dinding cincin kejutan: tinggi tetap supaya jelas perlu dilompat.
    const gCincin = new THREE.CylinderGeometry(1, 1, 0.6, 56, 1, true).translate(0, 0.3, 0);
    const warna = new Float32Array(gCincin.attributes.position.count * 3);
    for (let i = 0; i < warna.length / 3; i++) warna.fill(gCincin.attributes.position.getY(i) > 0.3 ? 0.08 : 1, i * 3, i * 3 + 3);
    gCincin.setAttribute('color', new THREE.BufferAttribute(warna, 3));
    this.cincin = Array.from({ length: 3 }, () => {
      const b = bahan(0xff4a1c, 0.95); b.vertexColors = true;
      return { aktif: false, mesh: tambah(new THREE.Mesh(gCincin, b)), r: 0, maks: 1, laju: 1, kena: false, m: null };
    });

    // Jalur sasaran di lantai dan pancaran titan.
    const gJalur = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5);
    this.jalur = Array.from({ length: 3 }, () => tambah(new THREE.Mesh(gJalur, bahan(0xff2a1a, 0.4))));
    const gPancar = new THREE.CylinderGeometry(0.5, 0.5, 1, 14, 1, true);
    const bPancar = bahan(0xff3010, 0.6), bInti = bahan(0xffe2d0);
    this.pancar = Array.from({ length: 3 }, () => {
      const mesh = tambah(new THREE.Mesh(gPancar, bPancar)), inti = new THREE.Mesh(gPancar, bInti);
      inti.scale.set(0.45, 1, 0.45); mesh.add(inti);
      return mesh;
    });
  }

  _padam(x) { x.aktif = false; x.m = null; x.mesh.visible = false; }
  _padamJalur() { for (const j of this.jalur) j.visible = false; for (const b of this.pancar) b.visible = false; }
  _padamMilik(m) {
    for (const k of [this.bolt, this.jatuhan, this.cincin]) for (const x of k) if (x.m === m) this._padam(x);
  }

  // ---------- API ----------
  keluarkan(jenis, titik, { hp = 1, rosak = 1 } = {}) {
    const c = MUSUH[jenis], model = this.ciptaModel(jenis, { kualiti: this.kualiti });
    this.scene.add(model.group);
    model.group.position.set(titik.x, titik.y || 0, titik.z);
    const h = Math.round(c.hp * hp), r = this.rng;
    const m = {
      id: ++this.id, jenis, nama: c.nama, bos: !!c.bos, hp: h, hpMaks: h, rosak: c.rosak * rosak, mata: c.mata, syiling: c.syiling,
      pos: model.group.position, vel: new THREE.Vector3(), jejari: c.jejari, tinggi: c.tinggi, model, mati: false, diTanah: true,
      cfg: c, gaya: GAYA[jenis], yaw: 0, umur: 0, keadaan: 'muncul', t: 0, T: 1, n: 0, aksi: '', aksiLepas: '', kenaSudah: false,
      cd: AMAN_MULA + r() * 1.2, arah: r() < 0.5 ? 1 : -1, tukar: 2 + r() * 2, sisi: 0, sisiMasa: 0, sekat: 0,
      sudut: 0, bil: 0, sasar: new THREE.Vector3(), fasa2: false, raya: false,
    };
    m.yaw = this.p ? Math.atan2(this.p.pos.x - m.pos.x, this.p.pos.z - m.pos.z) : Math.atan2(-m.pos.x, -m.pos.z);
    model.group.rotation.y = m.yaw;
    model.main('muncul');
    this.kesan.gelombang(m.pos, m.jejari * 3, MERAH, 0.6);
    if (m.bos) { this.goncang(0.7); this.bunyi.main('hentak'); }
    this.senarai.push(m);
    return m;
  }

  cederakan(m, n) {
    if (m.mati) return true;
    m.hp = Math.max(0, m.hp - n);
    if (m.hp <= 0) { this._matikan(m); return true; }
    const menyerang = m.keadaan === 'amaran' || m.keadaan === 'serang';
    if (!(m.bos && menyerang)) m.model.main('kena');
    if (!m.bos && n >= HENTAM_KUAT) {             // laser matematik mengganggu serangan musuh biasa
      if (m.keadaan === 'amaran') { this._padamMilik(m); this._tamatSerang(m, 0.6); }
      if (this.p) {
        v3.subVectors(m.pos, this.p.pos).setY(0).normalize();
        m.vel.addScaledVector(v3, m.jenis === 'heavy' ? 2 : 5);
      }
    }
    if (m.bos && !m.fasa2 && m.hp < m.hpMaks * 0.5) this._fasa2(m);
    return false;
  }

  balas(m) {
    if (!m || m.mati) return;
    m.model.main(m.jenis === 'warrior' ? 'serang' : 'tembak');
    m.cd = Math.max(m.cd, 1.6); this.jeda = Math.max(this.jeda, 1.2);
    this.balasan.push({ m, t: 0, tembak: false });
  }

  raya() { for (const m of this.senarai) { this._henti(m); m.raya = true; m.model.main('menang'); } }

  bersih() {
    for (const m of this.senarai) this._buang(m);
    for (const m of this.sekarat) this._buang(m);
    this.senarai.length = this.sekarat.length = this.balasan.length = 0;
    for (const k of [this.bolt, this.jatuhan, this.cincin]) for (const x of k) this._padam(x);
    this._padamJalur();
    this.token = null; this.jeda = this.lindung = this.yLantai = 0;
  }

  update(dt, p, A) {
    this.p = p; this.A = A;
    this.lindung -= dt;
    this.jeda -= dt * (p.tenang ? 0.5 : 1);
    if (Math.abs(p.vel.y) < 0.01) this.yLantai = p.pos.y;
    if (!p.hidup) this.balasan.length = 0;
    this._balasan(dt);
    for (let i = this.senarai.length - 1; i >= 0; i--) this._musuh(this.senarai[i], dt);
    for (let i = this.sekarat.length - 1; i >= 0; i--) {
      const m = this.sekarat[i];
      this._model(m, dt, 0);
      if ((m.t += dt) > 1.2) { this._buang(m); this.sekarat.splice(i, 1); }
    }
    this._bolt(dt); this._jatuhan(dt); this._cincin(dt);
  }

  // ---------- hayat ----------
  _buang(m) { this.scene.remove(m.model.group); m.model.dispose(); }

  _matikan(m) {
    m.mati = true;
    this._henti(m); this._padamMilik(m);
    this.senarai.splice(this.senarai.indexOf(m), 1);
    m.t = 0; m.vel.set(0, 0, 0);
    this.sekarat.push(m);
    m.model.main('mati');
    this.padaMati(m);
  }

  _fasa2(m) {
    m.fasa2 = true;
    m.model.marah?.(true);
    this.kesan.gelombang(m.pos, 11, MERAH, 0.8);
    v1.copy(m.pos); v1.y += m.tinggi * 0.6;
    this.kesan.letupan(v1, { saiz: 2, warna: MERAH });
    v1.y = m.pos.y + m.tinggi + 0.6;
    this.kesan.teks(v1, 'MARAH!', 0xff5a3a, 1.8);
    this.goncang(0.8); this.bunyi.main('gelombang');
    m.cd = Math.max(m.cd, 1.8);
  }

  _kena(m) {                                      // kerosakan yang boleh dielak
    const p = this.p;
    if (!p.hidup || p.kebal || this.lindung > 0 || m.kenaSudah) return false;
    this.lindung = 0.3; m.kenaSudah = true;
    this.padaKena(m.rosak, m);
    return true;
  }

  _balasan(dt) {
    for (let i = this.balasan.length - 1; i >= 0; i--) {
      const b = this.balasan[i]; b.t += dt;
      if (b.m.mati) { this.balasan.splice(i, 1); continue; }
      if (!b.tembak && b.t >= 0.12) {
        b.tembak = true;
        b.m.model.muzzle.getWorldPosition(v1);
        this.kesan.laser(v1, v2.copy(this.p.pos).setY(this.p.pos.y + 1.2), 'musuh');
        this.bunyi.main('laser');
      }
      if (b.t >= 0.25) { this.balasan.splice(i, 1); this.lindung = 0.5; this.padaKena(b.m.rosak, b.m); }
    }
  }

  // ---------- gerakan ----------
  _model(m, dt, laju) {
    this.lajuModel.laju = laju; this.lajuModel.maks = m.cfg.laju;
    m.model.group.rotation.y = m.yaw;
    m.model.update(dt, this.lajuModel);
  }

  _musuh(m, dt) {
    const p = this.p, g = m.gaya, dx = p.pos.x - m.pos.x, dz = p.pos.z - m.pos.z, d = Math.hypot(dx, dz) || 0.001;
    m.umur += dt; m.t += dt;
    let mx = 0, mz = 0, hadap = Math.atan2(dx, dz);
    if (!p.hidup) {
      if (m.keadaan !== 'gerak') this._henti(m);
    } else {
      m.cd -= dt * (p.tenang ? 0.5 : 1);
      if (m.keadaan === 'muncul') { if (m.t >= 0.8) m.keadaan = 'gerak'; }
      else if (m.keadaan === 'pulih') { if (m.t >= m.T) m.keadaan = 'gerak'; }
      else if (m.keadaan === 'gerak') {
        this._pilihGerak(m, dt, dx / d, dz / d, d); mx = m.gx; mz = m.gz;
        const siap = !this.token && this.jeda <= 0 && m.cd <= 0 && m.umur >= AMAN_MULA && d <= g.julat;
        if (siap && Math.abs(bezaSudut(hadap, m.yaw)) < 0.6 && this._nampak(m)) this._mulaSerang(m, d);
      } else {
        const T = m.T;
        if (m.keadaan === 'amaran') { m.model.amaran(Math.min(1, m.t / T)); if (m.t >= T) m.keadaan = 'serang'; }
        if (m.jenis === 'mini') { mx = dz / d * m.arah * 0.9; mz = -dx / d * m.arah * 0.9; }
        const habis = this['_' + m.aksi](m, dt, d);
        if (m.aksi === 'pancar') hadap = m.sudut;
        if (m.aksi === 'tetak') {
          hadap = Math.atan2(m.sasar.x - m.pos.x, m.sasar.z - m.pos.z);
          const j = Math.hypot(m.sasar.x - m.pos.x, m.sasar.z - m.pos.z);
          if (m.t > T - 0.22 && m.t < T && j > 1.5) { mx = Math.sin(hadap) * 10; mz = Math.cos(hadap) * 10; m.vel.x = mx; m.vel.z = mz; }
        }
        if (habis) this._tamatSerang(m, m.bos ? 1 : 0.5);
      }
    }
    const a = 1 - Math.exp(-g.pecut * dt);
    m.vel.x += (mx - m.vel.x) * a; m.vel.z += (mz - m.vel.z) * a;
    m.vel.y -= GRAVITI * dt;
    const x0 = m.pos.x, z0 = m.pos.z;
    this.gerak(m, dt, this.A);
    // Tersekat: cuba keliling dari sebelah lain.
    if (m.keadaan === 'gerak' && Math.hypot(mx, mz) > 0.8 && Math.hypot(m.pos.x - x0, m.pos.z - z0) < 0.25 * dt * Math.hypot(mx, mz)) {
      if ((m.sekat += dt) > 0.5) { m.sekat = 0; m.sisi = -(m.sisi || m.arah); m.sisiMasa = 1.6; m.arah = -m.arah; }
    } else m.sekat = Math.max(0, m.sekat - dt);
    const w = bezaSudut(hadap, m.yaw), had1 = g.putar * dt;
    m.yaw += had(w * (1 - Math.exp(-9 * dt)), -had1, had1);
    this._model(m, dt, Math.hypot(m.vel.x, m.vel.z));
  }

  _nampak(m) {
    if (m.jenis !== 'mini') return true;
    m.model.muzzle.getWorldPosition(v1);
    return !this.halang(v1, v2.copy(this.p.pos).setY(this.p.pos.y + 1.1), this.A.colliders);
  }

  _pilihGerak(m, dt, ux, uz, d) {                 // hasil dalam m.gx, m.gz
    const g = m.gaya;
    if ((m.tukar -= dt) <= 0) { m.tukar = 2.2 + this.rng() * 2.6; if (this.rng() < 0.6) m.arah = -m.arah; }
    let jarak = g.jarak;
    if (m.jenis === 'warrior' && m.cd <= 0.4 && !this.token) jarak = 1.9;
    if (m.jenis === 'mini' && m.cd <= -1) jarak = 4;     // belum nampak pemain: rapat lagi
    const r = had((d - jarak) / 1.5, -0.8, 1), k = g.keliling * (1 - Math.abs(r) * 0.75) * m.arah;
    let x = ux * r + uz * k, z = uz * r - ux * k;
    for (const o of this.senarai) if (o !== m) {         // jarakkan diri daripada rakan
      const ox = m.pos.x - o.pos.x, oz = m.pos.z - o.pos.z, q = Math.hypot(ox, oz) || 0.01, s = m.jejari + o.jejari + 1.8;
      if (q < s) { const f = 1.1 * (1 - q / s) / q; x += ox * f; z += oz * f; }
    }
    const n = Math.hypot(x, z);
    if (n < 0.05) { m.gx = m.gz = 0; return; }
    const laju = m.cfg.laju * Math.min(1, n) * (d > 11 ? 2.2 : 1);
    let a = Math.atan2(x, z);
    // Cuba arah terus, kemudian sudut semakin besar di sisi yang sama dahulu.
    m.sisiMasa -= dt;
    if (m.sisiMasa <= 0) m.sisi = 0;
    const sisi = m.sisi || m.arah;
    let jumpa = false;
    for (let i = 0; i < SIASAT.length && !jumpa; i++) {
      for (let s = 1; s >= (m.sisi || i === 0 ? 1 : -1); s -= 2) {
        const b = a + SIASAT[i] * sisi * s;
        if (this._lapang(m, Math.sin(b), Math.cos(b))) {
          if (i > 0) { m.sisi = sisi * s; if (m.sisiMasa <= 0.3) m.sisiMasa = 0.9; }
          a = b; jumpa = true; break;
        }
      }
    }
    if (!jumpa && m.sisi) { m.sisi = -m.sisi; m.sisiMasa = 1; }
    m.gx = Math.sin(a) * laju; m.gz = Math.cos(a) * laju;
  }

  _lapang(m, sx, sz) {
    return this._titikLapang(m, m.pos.x + sx * 0.7, m.pos.z + sz * 0.7) && this._titikLapang(m, m.pos.x + sx * 1.7, m.pos.z + sz * 1.7);
  }

  _titikLapang(m, x, z) {
    const r = m.jejari + 0.05, B = this.A.batas, C = this.A.colliders;
    if (B) { if (B.jenis === 'bulat' ? Math.hypot(x, z) > B.r - r : Math.abs(x) > B.x - r || Math.abs(z) > B.z - r) return false; }
    for (let i = 0; i < C.length; i++) {
      const c = C[i];
      if (c.y1 <= m.pos.y + 0.35 || c.y0 > m.pos.y + m.tinggi) continue;
      if (c.jenis === 'silinder') { if (Math.hypot(x - c.x, z - c.z) < c.r + r) return false; }
      else {
        const qx = Math.max(0, Math.abs(x - c.x) - c.sx / 2), qz = Math.max(0, Math.abs(z - c.z) - c.sz / 2);
        if (qx * qx + qz * qz < r * r) return false;
      }
    }
    return true;
  }

  // ---------- serangan ----------
  _mulaSerang(m, d) {
    this.token = m; m.keadaan = 'amaran'; m.t = 0; m.n = 0; m.kenaSudah = false;
    const p = this.p; v1.copy(p.pos).setY(this.yLantai);
    if (m.jenis === 'mini') { m.aksi = 'tembak'; m.T = T_TEMBAK; }
    else if (m.jenis === 'warrior') {
      m.aksi = 'tetak'; m.T = T_TETAK; m.sasar.copy(v1);
      this.kesan.amaran(v1, 1.7, m.T);
    } else if (m.jenis === 'heavy') {
      if (d < 4.6) this._mulaHentak(m, 3.4); else { m.aksi = 'peluru'; m.T = 0.75; }
    } else {
      let a = m.aksiLepas;
      while (a === m.aksiLepas) { const r = this.rng(); a = r < (d < 8.5 ? 0.4 : 0.2) ? 'hentak' : r < 0.7 ? 'meteor' : 'pancar'; }
      m.aksiLepas = a;
      if (a === 'hentak') this._mulaHentak(m, 4.6);
      else if (a === 'meteor') { m.aksi = a; m.T = T_METEOR; m.bil = m.fasa2 ? 5 : 3; m.sudut = this.rng() * 6.283; m.model.main('tembak'); }
      else { m.aksi = a; m.T = T_PANCAR; m.bil = m.fasa2 ? 3 : 1; m.sudut = m.yaw; this.kesan.cas(m.model.muzzle, m.T, MERAH); }
    }
    this.bunyi.main('amaran');
  }

  _mulaHentak(m, r) { m.aksi = 'hentak'; m.T = m.bos ? T_HENTAK + 0.15 : T_HENTAK; this.kesan.amaran(m.pos, r, m.T); }

  _lepasToken(m) {
    if (this.token === m) { this.token = null; this._padamJalur(); }
    m.model.amaran(0);
  }
  _tamatSerang(m, pulih) {
    this._lepasToken(m);
    m.keadaan = 'pulih'; m.t = 0; m.T = pulih;
    m.cd = m.cfg.sela * (m.fasa2 ? 0.75 : 1) * (0.9 + this.rng() * 0.2);
    this.jeda = Math.max(this.jeda, JEDA_KUMPULAN);
  }
  _henti(m) { this._lepasToken(m); if (m.keadaan !== 'muncul') m.keadaan = 'gerak'; m.vel.x = m.vel.z = 0; }

  // Mini Bot: garis sasaran, kemudian dua bolt perlahan.
  _tembak(m) {
    const T = m.T, j = this.jalur[0];
    if (m.t < T) {
      if (m.t < T - 0.2) m.sasar.copy(this.p.pos).setY(this.p.pos.y + 1.1);
      const dx = m.sasar.x - m.pos.x, dz = m.sasar.z - m.pos.z;
      j.visible = true; j.position.set(m.pos.x, m.pos.y + 0.06, m.pos.z);
      j.rotation.y = Math.atan2(dx, dz); j.scale.set(0.14 + 0.1 * m.t / T, 1, Math.hypot(dx, dz));
      j.material.opacity = 0.2 + 0.6 * m.t / T;
      return false;
    }
    j.visible = false;
    if (m.n === 0) { m.n = 1; this._lepasBolt(m); }
    if (m.n === 1 && m.t > T + 0.3) { m.n = 2; m.sasar.copy(this.p.pos).setY(this.p.pos.y + 1.1); this._lepasBolt(m); }
    return m.t > T + 0.5;
  }

  _lepasBolt(m) {
    const b = this.bolt.find(tidakAktif);
    if (!b) return;
    m.model.main('tembak'); this.bunyi.main('laser');
    m.model.muzzle.getWorldPosition(v1);
    v2.subVectors(m.sasar, v1).normalize();
    b.aktif = true; b.m = m; b.umur = 0; b.dx = v2.x; b.dy = v2.y; b.dz = v2.z;
    b.mesh.position.copy(v1); b.mesh.lookAt(m.sasar); b.mesh.visible = true;
    this.kesan.percikan(v1, MERAH, 4);
  }

  _bolt(dt) {
    const p = this.p.pos;
    for (const b of this.bolt) if (b.aktif) {
      const q = b.mesh.position; v1.copy(q);
      const s = 10 * dt; q.x += b.dx * s; q.y += b.dy * s; q.z += b.dz * s; b.umur += dt;
      if (Math.hypot(q.x - p.x, q.z - p.z) < 0.7 && q.y > p.y - 0.1 && q.y < p.y + 2.35 && this.p.hidup) {
        if (this.p.kebal) continue;               // dash menembusi bolt
        b.m.kenaSudah = false; this._kena(b.m); this._padam(b);
      } else if (b.umur > 2.2 || q.y < 0.05 || this.halang(v1, q, this.A.colliders)) {
        this.kesan.percikan(q, MERAH, 5); this._padam(b);
      }
    }
  }

  // Warrior Bot: tetakan menerkam ke kawasan bertanda.
  _tetak(m) {
    if (m.n === 0 && m.t >= m.T - 0.22) { m.n = 1; m.model.main('serang'); this.bunyi.main('dash'); }
    if (m.n === 1 && m.t >= m.T) {
      m.n = 2;
      v1.copy(m.sasar).setY(m.sasar.y + 0.6); this.kesan.percikan(v1, JINGGA, 12);
      this.goncang(0.12); this.bunyi.main('hentak');
      this._zon(m, m.sasar, 1.7);
    }
    return m.t >= m.T + 0.35;
  }

  _zon(m, c, r) {
    const p = this.p.pos, x = p.x - c.x, z = p.z - c.z, y = p.y - c.y, R = r + 0.2;
    if (x * x + z * z < R * R && y < 1.5 && y > -2.2) this._kena(m);
  }

  // Heavy dan titan: hentakan dengan gelombang yang boleh dilompat.
  _hentak(m) {
    if (m.n === 0 && m.t >= m.T - 0.45) { m.n = 1; m.model.main('hentak'); }
    if (m.n === 1 && m.t >= m.T) {
      m.n = 2;
      this.goncang(m.bos ? 0.7 : 0.4); this.bunyi.main('hentak');
      this.kesan.gelombang(m.pos, m.bos ? 4.6 : 3.4, JINGGA, 0.3);
      const c = this.cincin.find(tidakAktif);
      if (c) {
        c.aktif = true; c.m = m; c.r = 0.5; c.laju = m.bos ? 9 : 8; c.maks = m.bos ? 15 : 7.5; c.kena = false;
        c.mesh.position.copy(m.pos); c.mesh.visible = true;
      }
    }
    return m.t >= m.T + (m.bos ? 1.7 : 0.9);
  }

  _cincin(dt) {
    const p = this.p.pos;
    for (const c of this.cincin) if (c.aktif) {
      const r0 = c.r; c.r += c.laju * dt;
      c.mesh.scale.set(c.r, 1, c.r); c.mesh.material.opacity = 0.95 * Math.min(1, (c.maks - c.r) / 3);
      const o = c.mesh.position, d = Math.hypot(p.x - o.x, p.z - o.z), y = p.y - o.y;
      if (d > r0 - 0.3 && d < c.r + 0.3 && y < 0.5 && y > -1) this._kena(c.m);
      if (c.r >= c.maks) this._padam(c);
    }
  }

  // Heavy Bot: dua peluru melambung, setiap satu bertanda cakera.
  _peluru(m) {
    if (m.n < 2 && m.t >= m.n * 0.45) {
      v1.copy(this.p.pos).setY(this.yLantai);
      m.n++; this._tanda(m, v1, 2, T_PELURU, false);
    }
    return m.t >= T_PELURU + 0.6;
  }

  // Titan: hujan meteor di sekeliling pemain; yang pertama tepat di tempat pemain.
  _meteor(m) {
    if (m.n < m.bil && m.t >= m.n * 0.28) {
      v1.copy(this.p.pos).setY(this.yLantai);
      if (m.n > 0) { const a = m.sudut + m.n * 2.4, r = 3.6 + (m.n % 2) * 1.2; v1.x += Math.sin(a) * r; v1.z += Math.cos(a) * r; }
      m.n++; this._tanda(m, v1, 1.9, T_METEOR, true);
    }
    return m.t >= (m.bil - 1) * 0.28 + T_METEOR + 0.3;
  }

  _tanda(m, pos, r, T, langit) {
    const j = this.jatuhan.find(tidakAktif);
    if (!j) return;
    j.aktif = true; j.m = m; j.t = 0; j.T = T; j.r = r; j.langit = langit; j.lepas = false; j.terbang = langit ? 0.6 : 0.8;
    j.ke.copy(pos);
    this.kesan.amaran(pos, r, T);
  }

  _jatuhan(dt) {
    for (const j of this.jatuhan) if (j.aktif) {
      j.t += dt;
      const k = 1 - (j.T - j.t) / j.terbang;
      if (k < 0) continue;
      if (!j.lepas) {
        j.lepas = true; j.mesh.visible = true; j.mesh.scale.setScalar(j.langit ? 1.5 : 1);
        if (j.langit) j.dari.copy(j.ke).add(v1.set(4, 17, 3));
        else { j.m.model.muzzle.getWorldPosition(j.dari); j.m.model.main('tembak'); this.bunyi.main('laser'); this.kesan.percikan(j.dari, JINGGA, 6); }
      }
      const q = Math.min(1, k);
      j.mesh.position.lerpVectors(j.dari, j.ke, q);
      if (!j.langit) j.mesh.position.y += 18 * q * (1 - q);
      j.mesh.rotation.x += dt * 9;
      if (k >= 1) {
        v1.copy(j.ke); v1.y += 0.4;
        this.kesan.letupan(v1, { saiz: 1.1, warna: JINGGA });
        this.bunyi.main('letupan'); this.goncang(0.22);
        const m = j.m; this._padam(j); this._zon(m, j.ke, j.r);
      }
    }
  }

  // Titan: jalur amaran mengikut pemain, terkunci, kemudian laser menyapu lantai dari dekat ke jauh.
  _pancar(m, dt) {
    const T = m.T, p = this.p.pos, kunci = m.t >= T - KUNCI_PANCAR;
    if (m.t < T) {
      if (!kunci) m.sudut = Math.atan2(p.x - m.pos.x, p.z - m.pos.z);
      else if (m.n === 0) { m.n = 1; this.bunyi.main('amaran'); }
      for (let i = 0; i < m.bil; i++) {
        const j = this.jalur[i];
        j.visible = true; j.position.set(m.pos.x, m.pos.y + 0.07, m.pos.z); j.rotation.y = this._sudutPancar(m, i);
        j.scale.set(LEBAR_PANCAR * 2, 1, PANJANG_PANCAR);
        j.material.opacity = kunci ? 0.5 + 0.25 * Math.sin(m.t * 40) : 0.12 + 0.2 * m.t / T;
      }
      return false;
    }
    if (m.n < 2) { m.n = 2; m.model.main('serang'); this.bunyi.main('laserKuat'); this.goncang(0.5); m.percik = 0; }
    const k = (m.t - T) / SAPU;
    if (k >= 1) { this._padamJalur(); return m.t >= T + SAPU + 0.3; }
    const r = m.jejari + 0.5 + (PANJANG_PANCAR - m.jejari - 0.5) * k;
    m.model.muzzle.getWorldPosition(v1);
    const percik = (m.percik -= dt) <= 0;
    if (percik) m.percik = 0.09;
    for (let i = 0; i < m.bil; i++) {
      const a = this._sudutPancar(m, i), b = this.pancar[i];
      v2.set(m.pos.x + Math.sin(a) * r, m.pos.y + 0.1, m.pos.z + Math.cos(a) * r);
      v3.subVectors(v2, v1); const l = v3.length();
      b.visible = true; b.scale.set(0.8, l, 0.8);
      b.quaternion.setFromUnitVectors(ATAS, v3.divideScalar(l));
      b.position.addVectors(v1, v2).multiplyScalar(0.5);
      if (percik) this.kesan.percikan(v2, JINGGA, 6);
      // Pemain kena hanya jika berada dalam jalur ketika titik laser melintas.
      const px = p.x - m.pos.x, pz = p.z - m.pos.z, maju = px * Math.sin(a) + pz * Math.cos(a), tepi = Math.abs(px * Math.cos(a) - pz * Math.sin(a));
      const laju = (PANJANG_PANCAR - m.jejari) / SAPU * dt;
      if (tepi < LEBAR_PANCAR + 0.2 && Math.abs(maju - r) < 0.9 + laju && p.y - m.pos.y < 1.8
        && !this.halang(v1, v3.copy(p).setY(p.y + 1.6), this.A.colliders)) this._kena(m);
    }
    return false;
  }
  _sudutPancar(m, i) { return m.sudut + (i === 0 ? 0 : i === 1 ? 0.5 : -0.5); }
}

const tidakAktif = x => !x.aktif;
