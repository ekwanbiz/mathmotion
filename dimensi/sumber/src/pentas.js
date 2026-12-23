/* =================== PENTAS: satu objek di tengah, dengan kawalan buka/lipat =================== */
import { THREE, lembut, tenang } from './dunia.js';
import { Jasad } from './bentuk3d.js';
import * as G from './geometri.js';
const LIPAT = [.44, -.62], RATA = [1.02, 0], ATAS = [Math.PI / 2, 0];
export class Pentas {
  constructor(D) { this.D = D; this.J = null; this.atas = false; D.tugas.add((dt, t) => { if (!this.J) return; this.J.gerak(dt); this.J.g.position.y = tenang || this.J.t > .02 ? 0 : Math.sin(t * 1.3) * .05; }); }
  papar(id, B, o = {}) {
    const lama = this.J; if (lama) { this.D.pentas.remove(lama.g); lama.buang(); } this.D.henti(this.a); this.a = null; const J = this.J = new Jasad(id, B, { huruf: !!o.huruf }); if (o.t) J.setT(o.t); this.D.pentas.add(J.g); this.J.g.visible = true; this.muat(); if (!o.kekalPandang) this.pandang(o.t ? (o.t > .5 ? 'rata' : 'lipat') : 'lipat', o.cepat);
    if (!o.cepat) { J.g.scale.setScalar(.01); this.D.tween(tenang ? 1 : 420, u => J.g.scale.setScalar(Math.max(.01, 1 + 1.6 * Math.pow(u - 1, 3) + .6 * Math.pow(u - 1, 2)))); } this.D.alasA = o.t > .5 ? 0 : 1; return J;
  }
  kosong() { if (this.J) { this.D.pentas.remove(this.J.g); this.J.buang(); this.J = null; } this.D.henti(this.a); this.D.alasA = 0; }
  muat() { if (!this.J) return; const r = this.J.jejari; const t = this.J.t, k = t < .3 ? 0 : t > .8 ? 1 : (t - .3) * 2, [w, h] = this.J.luasan, a3 = this.D.muat(Math.max(1.35, r * 1.12)), a2 = this.D.muatKotak(w, h); this.D.jarakS = a3 + (a2 - a3) * k; const a = this.D.alasG; a.position.set(0, -r * .86, -r * .2); a.rotation.x = .3; a.scale.setScalar(r * 3.5); }
  pandang(m, cepat) { const [a, b] = m === 'lipat' ? LIPAT : this.atas ? ATAS : RATA; this.D.arahPandang(a, b, cepat); }
  /* ke: 1 = buka, 0 = lipat. laju 1 = biasa */
  lipat(ke, laju = 1, siap, tiapLangkah) {
    const J = this.J; if (!J) return; this.D.henti(this.a); const dari = J.t, L = Math.abs(ke - dari); if (L < .001) { if (siap) siap(); return; }
    const ms = (900 + 620 * Math.min(4, J.B.dalam > 6 ? 3.2 : J.B.dalam)) * L / laju; this.D.zumS = 1; if (this.D.qs == null && ke < .5 && dari > .99) this.D.arahPandang(...(this.atas ? ATAS : RATA)); else if (ke > .5 && dari < .01) this.pandang('lipat'); this.D.alasA = ke > .5 ? 0 : 1;
    this.a = this.D.tween(tenang ? 60 : ms, u => { const l = J.t, h = this.ambang(); J.setT(dari + (ke - dari) * (u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2)); if ((l > h) !== (J.t > h)) this.pandang(J.t > h ? 'rata' : 'lipat'); this.muat(); if (tiapLangkah) tiapLangkah(J.t); }, () => { J.setT(ke); this.muat(); this.a = null; if (siap) siap(); });
  }
  seret(t) { this.D.henti(this.a); this.a = null; const l = this.J.t; this.J.setT(t); this.muat(); const h = this.ambang(); if ((l > h) !== (t > h)) this.pandang(t > h ? 'rata' : 'lipat'); this.D.alasA = t > .2 ? 0 : 1; }
  /* selepas bentangan palsu dilipat: pusing supaya bahagian yang tidak bertutup menghadap murid */
  hadap(n) { if (Math.abs(n[1]) > .9) this.D.arahPandang(n[1] > 0 ? .95 : -.6, -.62); else this.D.arahPandang(.5, -Math.atan2(n[0], n[2]) + .5); }
  tunjukLubang() { const J = this.J, r = J.B.ralat || ''; if (J.S.lengkung) { if (/^(Segi|Sektor)/.test(r)) this.D.arahPandang(.44, 2.7); else if (J.id === 'kon') this.D.arahPandang(-.5, -.62); return; } const h = G.semak(J.B).hilang[0]; if (h != null) this.hadap(J.S.F[h].n); }
  /* bila sudut pandang bertukar: lewat sedikit bagi bentuk yang nampak nipis di tengah lipatan */
  ambang() { const s = this.J.S; return s.lengkung && s.lengkung !== 'sfera' ? .8 : this.J.id === 'prisma3' ? .6 : .35; }
  denyut() { const J = this.J; if (!J || tenang) return; this.D.tween(620, u => J.g.scale.setScalar(1 + Math.sin(u * Math.PI) * .13)); }
  /* apa yang diketik: muka, tepi atau bucu */
  cari(x, y, alat) {
    const J = this.J, D = this.D; J.g.updateWorldMatrix(true, true); const W = J.isi.matrixWorld, r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(x / D.lebar * 2 - 1, 1 - y / D.tinggi * 2), D.C); const h = r.intersectObjects(J.K.map(k => k.m), false)[0], depan = h ? h.distance : 1e9;
    if (alat === 'bucu' || alat === 'tepi') { let b = null, bd = 34; if (alat === 'bucu') J.C.forEach(c => { const v = new THREE.Vector3(...c.q).applyMatrix4(W), j = v.distanceTo(D.C.position), [px, py] = D.skrin(v), d = Math.hypot(px - x, py - y); if (d < bd && j < depan + .5) { bd = d; b = { jenis: 'bucu', id: c.v }; } }); else J.T.forEach(e => { if (e.jenis === 'potong') return; const p = D.skrin(new THREE.Vector3(...e.A).applyMatrix4(W)), q = D.skrin(new THREE.Vector3(...e.Bb).applyMatrix4(W)), dx = q[0] - p[0], dy = q[1] - p[1], u = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(p[0] + dx * u - x, p[1] + dy * u - y) + (Math.abs(p[2] - depan) > 9 ? 9 : 0); if (d < bd) { bd = d; b = { jenis: 'tepi', id: e.e }; } }); return b; }
    return h ? { jenis: 'muka', id: h.object.userData.k } : null;
  }
}
export { G };
