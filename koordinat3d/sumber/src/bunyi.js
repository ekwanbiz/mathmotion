// Bunyi disintesis dengan WebAudio supaya fail kekal kecil dan luar talian.
// Setiap not: [frekuensi Hz, mula s, tempoh s, bentuk, kekuatan, frekuensi akhir?]
const BUNYI = {
  klik: [[880, 0, 0.05, 'sine', 0.12]],
  langkah: [[330, 0, 0.08, 'triangle', 0.16, 440]],
  langgar: [[150, 0, 0.14, 'square', 0.1, 80]],
  betul: [[660, 0, 0.12, 'triangle', 0.2], [990, 0.1, 0.22, 'triangle', 0.2]],
  plot: [[520, 0, 0.12, 'triangle', 0.2, 780]],
  garis: [[440, 0, 0.14, 'sine', 0.18, 880]],
  portal: [[260, 0, 0.5, 'sine', 0.2, 1040], [390, 0.12, 0.5, 'triangle', 0.12, 1560]],
  salah: [[300, 0, 0.16, 'triangle', 0.2, 240], [220, 0.15, 0.26, 'triangle', 0.2, 170]],
  siap: [
    [523, 0, 0.16, 'triangle', 0.2], [659, 0.12, 0.16, 'triangle', 0.2],
    [784, 0.24, 0.16, 'triangle', 0.2], [1047, 0.36, 0.5, 'triangle', 0.22],
  ],
  level: [
    [392, 0, 0.4, 'sawtooth', 0.06, 784], [784, 0.3, 0.6, 'triangle', 0.18],
    [988, 0.3, 0.6, 'triangle', 0.14], [1175, 0.3, 0.7, 'triangle', 0.14],
  ],
};

export function createBunyi() {
  let ctx = null;
  let hidup = true;

  // Panggil dari dalam gerak isyarat pengguna. Selamat dipanggil berulang kali:
  // iOS menggantung semula audio selepas panggilan telefon atau tukar app.
  function buka() {
    const Konteks = window.AudioContext ?? window.webkitAudioContext;
    if (!hidup || !Konteks) return;
    ctx ??= new Konteks();
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  }

  function main(nama) {
    if (!hidup || ctx?.state !== 'running') return;
    const kini = ctx.currentTime;
    for (const [hz, mula, tempoh, bentuk, kuat, hzAkhir = hz] of BUNYI[nama]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = kini + mula;
      osc.type = bentuk;
      osc.frequency.setValueAtTime(hz, t);
      osc.frequency.exponentialRampToValueAtTime(hzAkhir, t + tempoh);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(kuat, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + tempoh);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + tempoh + 0.02);
    }
  }

  return {
    buka,
    main,
    setHidup(nilai) {
      hidup = nilai;
    },
  };
}
