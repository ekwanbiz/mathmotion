/* =================== DUNIA: penyaji, langit, pentas, kamera, sentuhan =================== */
import * as THREE from 'three';
THREE.ColorManagement.enabled = false; // warna terus seperti kod heks, tanpa penukaran
const K = THREE.MathUtils;
export const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const lembut = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
export class Dunia {
  constructor(kanvas) {
    this.k = kanvas; const R = this.R = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true, alpha: false, powerPreference: 'high-performance' }); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.setClearColor('#0B0524');
    this.dpr = Math.min(devicePixelRatio || 1, 2); this.S = new THREE.Scene(); this.C = new THREE.PerspectiveCamera(38, 1, .1, 200); this.jarak = this.jarakS = 9; this.zum = this.zumS = 1; this.naik = 0;
    this.q = new THREE.Quaternion(); this.qs = null; this.w = [0, 0]; this.inset = { atas: 0, bawah: 0, kiri: 0, kanan: 0 }; this.insetS = { ...this.inset }; this.anim = []; this.tugas = new Set(); this.benar = true;
    this.pentas = new THREE.Group(); this.S.add(this.pentas); this.langit(); this.alas(); this.sentuh(); this.saiz(); addEventListener('resize', () => this.saiz()); if (window.visualViewport) visualViewport.addEventListener('resize', () => this.saiz());
    this.jam = performance.now(); this.lama = []; const gelung = t => { requestAnimationFrame(gelung); if (document.hidden) { this.jam = t; return; } const ms = t - this.jam, dt = Math.min(ms / 1000, .05); this.jam = t; this.mutu(ms); this.kemas(dt, t / 1000); R.render(this.S, this.C); }; requestAnimationFrame(gelung);
  }
  mutu(ms) { if (ms > 400 || ms <= 0) return; this.lama.push(ms); if (this.lama.length < 90) return; const p = this.lama.reduce((a, b) => a + b) / 90; this.lama = []; if (p > 27 && this.dpr > 1) { this.dpr = Math.max(1, this.dpr - .5); this.saiz(); } else if (p > 40 && this.dpr > .7) { this.dpr = .7; this.saiz(); } }
  saiz() { const w = this.k.clientWidth || innerWidth, h = this.k.clientHeight || innerHeight; this.lebar = w; this.tinggi = h; this.R.setPixelRatio(this.dpr); this.R.setSize(w, h, false); this.C.aspect = w / h; this.bayang(); if (this.padaSaiz) this.padaSaiz(); }
  /* langit: nebula dilukis sekali ke kanvas kecil (ringan), bintang sebagai titik */
  langit() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512; const x = c.getContext('2d'); let g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#120735'); g.addColorStop(.55, '#1D0B52'); g.addColorStop(1, '#0A0424'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); x.globalCompositeOperation = 'lighter';
    let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647, tompok = (px, py, rr, w) => { const q = x.createRadialGradient(px, py, 0, px, py, rr); q.addColorStop(0, w); q.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = q; x.fillRect(0, 0, 512, 512); };
    for (let i = 0; i < 34; i++) { const u = i / 34, a = 40 + 430 * u, b = 330 - 210 * u + 60 * Math.sin(u * 7) + (r() - .5) * 90; tompok(a, b, 40 + r() * 90, ['rgba(91,43,224,.13)', 'rgba(46,107,255,.075)', 'rgba(39,230,255,.055)', 'rgba(190,60,230,.09)'][i % 4]); }
    const t = new THREE.CanvasTexture(c); this.neb = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), new THREE.MeshBasicMaterial({ map: t, depthWrite: false, depthTest: false, toneMapped: false })); this.neb.position.z = -60; this.neb.renderOrder = -10; this.S.add(this.neb);
    const N = 420, P = new Float32Array(N * 3), W = new Float32Array(N * 3); for (let i = 0; i < N; i++) { P.set([(r() - .5) * 90, (r() - .5) * 70, -14 - r() * 40], i * 3); const k = .55 + r() * .75; W.set(r() < .3 ? [.5 * k, .95 * k, k] : [.85 * k, .8 * k, k], i * 3); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(P, 3)); bg.setAttribute('color', new THREE.BufferAttribute(W, 3)); const tk = document.createElement('canvas'); tk.width = tk.height = 32; const y = tk.getContext('2d'), q = y.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, '#fff'); q.addColorStop(.3, 'rgba(255,255,255,.7)'); q.addColorStop(1, 'rgba(255,255,255,0)'); y.fillStyle = q; y.fillRect(0, 0, 32, 32); this.titikT = new THREE.CanvasTexture(tk);
    this.bintang = new THREE.Points(bg, new THREE.PointsMaterial({ size: .4, map: this.titikT, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); this.S.add(this.bintang);
  }
  /* alas: gelang cahaya di bawah objek */
  alas() {
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uA: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'precision mediump float;varying vec2 u;uniform float uT,uA;float g(float r,float a,float w){return smoothstep(w,0.,abs(r-a));}void main(){float r=length(u),a=atan(u.y,u.x);float s=step(.5,fract(a*3.8197+uT*.05)),t=step(.12,fract(a*11.459-uT*.04));vec3 c=vec3(.15,.9,1.)*g(r,.62,.012)*.9+vec3(.36,.42,1.)*g(r,.72,.02)*s*.8+vec3(.55,.3,1.)*g(r,.9,.008)*t*.7;c+=vec3(.25,.2,.9)*pow(max(0.,1.-r),2.)*.55;float p=fract(uT*.16);c+=vec3(.15,.8,1.)*g(r,p,.03)*(1.-p)*.35;gl_FragColor=vec4(c*uA,1.);}' });
    this.al = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); this.al.rotation.x = -Math.PI / 2; this.al.renderOrder = -2; this.alasG = new THREE.Group(); this.alasG.add(this.al); this.S.add(this.alasG); this.alasA = 1;
  }
  bingkai(i, cepat) { Object.assign(this.inset, { atas: 0, bawah: 0, kiri: 0, kanan: 0 }, i); if (cepat) this.insetS = { ...this.inset }; }
  bayang() { const i = this.insetS, w = this.lebar, h = this.tinggi; this.C.setViewOffset(w, h, (i.kanan - i.kiri) / 2, (i.bawah - i.atas) / 2, w, h); this.C.updateProjectionMatrix(); }
  /* jarak supaya jejari r muat dalam ruang bebas */
  muat(r) { const i = this.inset, w = Math.max(120, this.lebar - i.kiri - i.kanan), h = Math.max(120, this.tinggi - i.atas - i.bawah), f = Math.tan(K.degToRad(this.C.fov / 2)), px = Math.min(w, h) * .5; return r * 1.12 * (this.tinggi / 2) / (px * f); }
  muatKotak(w, h) { const i = this.inset, W = Math.max(120, this.lebar - i.kiri - i.kanan - 40 - 2 * (this.tepi || 0)), H = Math.max(120, this.tinggi - i.atas - i.bawah - 36), f = Math.tan(K.degToRad(this.C.fov / 2)) * 2; return (Math.max(w * this.tinggi / (W * f), h * this.tinggi / (H * f)) + h * .16) * 1.04; }
  arahPandang(tilt, yaw, cepat) { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, 0, 0)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, 0))); this.w = [0, 0]; if (cepat) { this.q.copy(q); this.qs = null; } else this.qs = q; }
  tween(ms, f, siap) { const a = { t: 0, ms: Math.max(1, ms), f, siap }; this.anim.push(a); return a; }
  henti(a) { this.anim = this.anim.filter(x => x !== a); }
  sentuh() {
    const P = new Map(); let g0 = 0, z0 = 1, mula = null; const k = this.k;
    k.addEventListener('pointerdown', e => { if (!this.benar) return; try { k.setPointerCapture(e.pointerId); } catch (x) {} P.set(e.pointerId, [e.clientX, e.clientY]); this.qs = null; this.w = [0, 0]; if (P.size === 1) mula = { x: e.clientX, y: e.clientY, t: performance.now(), jauh: 0 }; if (P.size === 2) { const a = [...P.values()]; g0 = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); z0 = this.zumS; mula = null; } });
    k.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) { if (this.padaApung && e.pointerType === 'mouse') this.padaApung(e.clientX, e.clientY); return; } const dx = e.clientX - p[0], dy = e.clientY - p[1]; P.set(e.pointerId, [e.clientX, e.clientY]);
      if (P.size === 2) { const a = [...P.values()], d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); this.setZum(z0 * d / g0); return; } if (mula) mula.jauh += Math.abs(dx) + Math.abs(dy); if (mula && mula.jauh < 7) return; if (this.padaSeret) this.padaSeret(dx, dy); else this.pusing(dx * .0092, dy * .0092); this.w = [dx * .0092, dy * .0092]; this.gerakAkhir = performance.now(); });
    const lepas = e => { if (!P.has(e.pointerId)) return; P.delete(e.pointerId); if (mula && mula.jauh < 7 && performance.now() - mula.t < 450 && e.type === 'pointerup' && this.padaKetik) this.padaKetik(e.clientX, e.clientY); if (performance.now() - (this.gerakAkhir || 0) > 60) this.w = [0, 0]; if (P.size === 0) { if (this.padaLepas && !(mula && mula.jauh < 7)) this.padaLepas(); mula = null; } };
    k.addEventListener('pointerup', lepas); k.addEventListener('pointercancel', lepas); k.addEventListener('wheel', e => { if (!this.benar) return; e.preventDefault(); this.setZum(this.zumS * Math.exp(-e.deltaY * .0012)); }, { passive: false }); k.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); this.jari = P;
  }
  setZum(z) { this.zumS = K.clamp(z, .55, 2.6); }
  pusing(a, b) { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(b, a, 0, 'XYZ')); this.q.premultiply(q).normalize(); }
  kemas(dt, t) {
    this.anim.slice().forEach(a => { a.t += dt * 1000; const u = Math.min(1, a.t / a.ms); a.f(u); if (u >= 1) { this.henti(a); if (a.siap) a.siap(); } });
    const k = 1 - Math.exp(-dt * 7); for (const n in this.inset) this.insetS[n] += (this.inset[n] - this.insetS[n]) * k; this.bayang();
    if (this.qs) { this.q.slerp(this.qs, 1 - Math.exp(-dt * 5)); if (this.q.angleTo(this.qs) < .002) this.qs = null; } else if (!this.jari.size && !this.padaSeret) { if (Math.hypot(...this.w) > .0002) { const f = Math.exp(-dt * 3.2); this.pusing(this.w[0], this.w[1]); this.w = [this.w[0] * f, this.w[1] * f]; } }
    this.zum += (this.zumS - this.zum) * k; this.jarak += (this.jarakS - this.jarak) * k; this.C.position.set(0, 0, this.jarak / this.zum); this.C.lookAt(0, 0, 0);
    this.pentas.quaternion.copy(this.q); if (!tenang) { this.bintang.rotation.z = t * .006; this.neb.rotation.z = Math.sin(t * .03) * .05; }
    const i = this.insetS, fy = (60 + this.C.position.z) * Math.tan(K.degToRad(19)) * 2; this.neb.scale.setScalar(Math.max(fy * (1 + Math.abs(i.bawah - i.atas) / this.tinggi), fy * this.C.aspect * (1 + Math.abs(i.kanan - i.kiri) / this.lebar)) * 1.12 / 150); this.al.material.uniforms.uT.value = tenang ? 0 : t; const u = this.al.material.uniforms.uA; u.value += (this.alasA - u.value) * k; this.al.visible = u.value > .02;
    this.tugas.forEach(f => f(dt, t));
  }
  /* titik dunia → piksel skrin */
  skrin(v) { v.project(this.C); return [(v.x + 1) / 2 * this.lebar, (1 - v.y) / 2 * this.tinggi, v.z]; }
}
export { THREE };
