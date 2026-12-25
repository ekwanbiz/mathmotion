// Paparan 3D yang boleh pulih sendiri: jika GPU gagal (konteks hilang atau semua piksel hitam),
// bina semula pada canvas baharu dengan tetapan yang lebih ringan.
import * as THREE from '../lib/three.js';

const KUNCI = 'mathrobot-paparan';
const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
// 0 penuh, 1 tanpa bloom dan antialias, 2 paling ringan (tanpa bayang dan pantulan)
export const TAHAP_AKHIR = 2;
const NAMA = ['penuh', 'ringan', 'paling ringan'];

function bacaTahap() { try { return Math.min(TAHAP_AKHIR, Math.max(0, parseInt(localStorage.getItem(KUNCI), 10) || 0)); } catch { return 0; } }
function simpanTahap(n) { try { localStorage.setItem(KUNCI, n); } catch { /* abaikan */ } }

export class Paparan {
  /** padaTukar(tahap, sebab) dipanggil selepas paparan dibina semula. */
  constructor({ kanvas, scene, camera, tinggi, bloom, padaTukar }) {
    Object.assign(this, { kanvas, scene, camera, tinggi, bloom, padaTukar });
    this.tahap = Math.max(iOS ? 1 : 0, bacaTahap());        // GPU iPhone: terus guna mod ringan
    this.ralat = []; this.kira = 0; this.hitam = 0; this.gagal = false; this.sebab = '';
    this.isi = new THREE.AmbientLight(0xffffff, 1.6);        // ganti cahaya pantulan pada tahap 2
    this._bina();
  }

  _bina() {
    const t = this.tahap, { scene } = this;
    this.hilang = false;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas: this.kanvas, antialias: t === 0, powerPreference: t === 0 ? 'high-performance' : 'default' });
    const saya = this.kanvas;
    saya.addEventListener('webglcontextlost', e => { e.preventDefault(); if (saya === this.kanvas) this.hilang = true; });
    r.debug.onShaderError = (gl, program, vs, fs) => {
      const m = [gl.getProgramInfoLog(program), gl.getShaderInfoLog(vs), gl.getShaderInfoLog(fs)].filter(Boolean).join(' ').trim().slice(0, 160);
      if (this.ralat.length < 3) this.ralat.push(m || 'shader'); console.error('Shader gagal: ' + m);
    };
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.shadowMap.enabled = t < 2; r.shadowMap.type = THREE.PCFShadowMap;
    this.nisbah = Math.min(devicePixelRatio || 1, t === 2 ? 1 : t === 1 ? 1.6 : this.tinggi ? 2 : 1.5);
    scene.environment = null; scene.remove(this.isi);
    if (t < 2) {
      const pm = new THREE.PMREMGenerator(r);
      scene.environment = pm.fromScene(new THREE.RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
      pm.dispose();
    } else scene.add(this.isi);
    this.composer = null;
    if (t === 0 && this.bloom) {
      const c = this.composer = new THREE.EffectComposer(r, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
      c.addPass(new THREE.RenderPass(scene, this.camera));
      c.addPass(new THREE.UnrealBloomPass(new THREE.Vector2(1, 1), 0.32, 0.5, 0.92));
      c.addPass(new THREE.OutputPass());
    }
    this.kira = 0; this.hitam = 0;
    this.saiz();
  }

  saiz() {
    const w = Math.max(1, innerWidth), h = Math.max(1, innerHeight), c = this.camera;
    this.renderer.setPixelRatio(this.nisbah); this.renderer.setSize(w, h, false);
    this.composer?.setPixelRatio(this.nisbah); this.composer?.setSize(w, h);
    c.aspect = w / h; c.fov = w < h ? 72 : 58; c.updateProjectionMatrix();
  }

  /** Tukar ke tahap lain pada canvas baharu (konteks lama dibuang). */
  tukar(tahap, sebab = '') {
    const lama = this.renderer, k = this.kanvas;
    this.scene.traverse(o => { if (o.isLight && o.shadow?.map) { o.shadow.map.dispose(); o.shadow.map = null; } });
    this.composer?.dispose?.(); this.scene.environment?.dispose();
    const baharu = k.cloneNode(false); k.replaceWith(baharu); this.kanvas = baharu;
    try { lama.dispose(); lama.forceContextLoss(); } catch { /* konteks sudah hilang */ }
    this.tahap = tahap; this.sebab = sebab; simpanTahap(tahap);
    this._bina();
    this.padaTukar?.(tahap, sebab);
  }

  lukis() {
    if (this.hilang) return this._turun('GPU berhenti');
    this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera);
    const n = ++this.kira;
    if (n === 4 || n === 20 || n % 240 === 0 || (this.hitam && n % 10 === 0)) {
      if (!this.semuaHitam()) this.hitam = 0;
      else if (++this.hitam >= 2) this._turun('skrin hitam');
    }
  }

  _turun(sebab) {
    if (this.tahap < TAHAP_AKHIR) this.tukar(this.tahap + 1, sebab);
    else if (!this.gagal) { this.gagal = true; this.tukar(TAHAP_AKHIR, sebab); }      // satu cubaan akhir
    else if (this.sebab !== 'gagal') { this.sebab = 'gagal'; this.hilang = false; this.kira = -1e9; this.padaTukar?.(-1, sebab); }
  }

  /** Mesti dipanggil sejurus selepas melukis, dalam tugas yang sama. */
  semuaHitam() {
    const gl = this.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, p = Paparan.px;
    for (let i = 0; i < 16; i++) {
      gl.readPixels(Math.floor(W * (0.1 + 0.26 * (i % 4))), Math.floor(H * (0.1 + 0.26 * (i >> 2))), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p);
      if (Math.max(p[0], p[1], p[2]) > 8) return false;
    }
    return true;
  }

  /** Satu baris maklumat untuk tangkapan skrin bila ada masalah. */
  info() {
    let g = 'tiada';
    try { const gl = this.renderer.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'); g = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)).slice(0, 48); } catch { /* abaikan */ }
    const v = /OS (\d+[_\d]*) like Mac/.exec(navigator.userAgent)?.[1].replace(/_/g, '.') || /(?:Chrome|Version)\/[\d.]+/.exec(navigator.userAgent)?.[0] || '';
    return `Mod ${NAMA[this.tahap]} · ${g} · ${v} · ${this.sebab || 'normal'}${this.ralat.length ? ' · ' + this.ralat[0] : ''}`;
  }
}
Paparan.px = new Uint8Array(4);
