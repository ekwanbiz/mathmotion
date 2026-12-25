// Titik mula: penghasil gambar, gelung permainan, menu dan kualiti automatik.
import * as THREE from 'three';
import * as layout from './world/jungle/layout.js';
import { createProgress, SAVE_KEY } from './core/progress.js';
import { createInput } from './core/input.js';
import { createCameraRig } from './core/camera.js';
import { createExplorer } from './player/explorer.js';
import { createUI } from './ui/ui.js';
import { createChallenges } from './ui/challenge.js';
import { createAudio } from './audio/audio.js';
import { createJungleGame } from './world/jungle/game.js';

const $ = (id) => document.getElementById(id), load = $('load');
// Storan boleh disekat oleh pelayar; permainan tetap berjalan tanpa simpanan.
const storage = (() => { try { localStorage.getItem(SAVE_KEY); return localStorage; } catch { const m = {}; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; } })();
const step = (text, k) => { $('load-t').textContent = text; $('load-b').style.width = k * 100 + '%'; return new Promise((r) => setTimeout(r, 30)); };

async function boot() {
  await step('Membuka peta', 0.05); await Promise.race([Promise.all(['40px "Bowlby One"', '600 16px Barlow'].map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 2500))]).catch(() => {});
  const progress = createProgress(storage), audio = createAudio(), canvas = $('view');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(58, 1, 0.12, 420);
  const input = createInput(canvas, $('touch')), ui = createUI($('ui'), { progress, layout }), challenges = createChallenges($('puzzle'), { play: (...a) => audio.play(...a) });
  const explorer = createExplorer(); scene.add(explorer.object);

  // Kualiti: "auto" menurunkan resolusi dahulu, kemudian butiran, jika telefon tidak mampu.
  const maxRatio = Math.min(devicePixelRatio || 1, input.isTouch ? 1.6 : 2); let ratio = maxRatio, detail = progress.settings.quality === 'low' ? 'low' : 'high', game = null;
  function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 68 : 56; cam.updateProjectionMatrix(); }
  function setQuality(q) { detail = q === 'low' ? 'low' : 'high'; ratio = q === 'low' ? Math.min(maxRatio, 1) : maxRatio; resize(); game?.setQuality(detail); }
  let rig;
  const mk = async () => { const g = {}; g.world = null; const w = { heightAt: layout.heightAt, colliders: { near: () => [] } }; rig = createCameraRig(cam, w); game = await createJungleGame({ scene, quality: detail, explorer, ui, challenges, audio, progress, rig, input, step }); w.colliders = game.world.colliders; };
  await mk(); setQuality(progress.settings.quality); addEventListener('resize', resize);
  await step('Menyusun cahaya', 0.96); audio.setMuted(progress.settings.muted); audio.music(progress.settings.music !== false);

  let mode = 'menu', lost = null, last = 0, slowN = 0, frames = 0, acc = 0, menuT = 0;
  const active = () => mode === 'play' && !ui.panelOpen && !document.hidden && !lost;
  function start(intro) { mode = 'play'; ui.hideMenu(); ui.showHUD(true); input.setEnabled(true); rig.snap(game.body, game.body.yaw); audio.unlock(); if (intro) game.intro(); }
  function toMenu() { game.savePos(); mode = 'menu'; ui.showHUD(false); input.setEnabled(false); ui.showMenu(); }
  // Permainan baharu membina semula dunia dengan memuat semula halaman, supaya tiada keadaan lama tertinggal.
  function restart() { mode = 'restart'; progress.reset(); /* dunia lama berhenti supaya tidak menulis ke simpanan baharu */ try { sessionStorage.setItem('me-start', '1'); } catch { /* menu akan dipaparkan */ } location.reload(); }
  ui.on('play', () => start(true)); ui.on('continue', () => start(true)); ui.on('world', ({ id }) => { if (id === 'jungle') start(mode === 'menu'); });
  ui.on('pause', () => { input.setEnabled(false); game.savePos(); }); ui.on('resume', () => { input.release(); input.setEnabled(mode === 'play' && !challenges.isOpen()); }); ui.on('menu', toMenu); ui.on('restart', restart); ui.on('drop', () => game.drop());
  ui.on('mute', ({ muted }) => { progress.settings.muted = muted; audio.setMuted(muted); progress.save(); }); ui.on('quality', ({ quality }) => { progress.settings.quality = quality; setQuality(quality); progress.save(); });
  for (const p of ['pause', 'backpack', 'missions', 'map']) input.on(p, () => { if (active() && !game.busy) ui.openPanel(p); }); input.on('drop', () => game.drop());
  for (const e of ['pointerdown', 'keydown', 'touchend']) addEventListener(e, () => audio.unlock(), { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { audio.suspend(); if (mode === 'play') game.savePos(); } else { audio.resume(); last = 0; } });
  addEventListener('pagehide', () => mode === 'play' && game.savePos());
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (mode === 'play') game.savePos(); lost ||= fail('Paparan 3D terhenti. Muat semula halaman untuk menyambung; kemajuan anda sudah disimpan.'); });
  canvas.addEventListener('webglcontextrestored', () => { lost?.remove(); lost = null; last = 0; });

  function tick(dt) {
    if (active()) { game.update(dt, input, true); const z = input.consumeZoom(), d = rig.update(dt, game.body, input.consumeLook(), z, input.move.x); explorer.setOpacity(d < 1.3 ? 0.25 : 1); }
    else if (mode === 'menu') {
      menuT += dt; game.update(dt, input, false); const a = 0.35 + Math.sin(menuT * 0.07) * 0.28, b = game.body, wide = innerWidth > innerHeight; explorer.setOpacity(1);
      const yaw = b.yaw + a; cam.position.set(b.x + Math.sin(yaw) * 5.2, Math.max(layout.heightAt(b.x + Math.sin(yaw) * 5.2, b.z + Math.cos(yaw) * 5.2) + 0.7, b.y + 1.5), b.z + Math.cos(yaw) * 5.2);
      cam.lookAt(b.x + (wide ? Math.cos(yaw) * 0.6 : 0), b.y + (wide ? 1.35 : 0.9), b.z - (wide ? Math.sin(yaw) * 0.6 : 0));
    }
  }
  function adapt(dt) { // purata setiap 90 bingkai
    if (progress.settings.quality !== 'auto' || document.hidden) return; frames++; acc += dt; if (frames < 90) return; const fps = frames / acc; frames = acc = 0;
    if (fps < 42 && ++slowN >= 2) { slowN = 0; if (ratio > 1) { ratio = Math.max(1, ratio - 0.3); resize(); } else if (detail === 'high') { detail = 'low'; game.setQuality('low'); } else if (ratio > 0.7) { ratio = Math.max(0.7, ratio - 0.15); resize(); } } else if (fps > 50) slowN = 0;
  }
  let run = true;
  function frame(now) { if (!run) return; requestAnimationFrame(frame); const raw = last ? (now - last) / 1000 : 0.016; last = now; adapt(Math.min(raw, 0.5)); let dt = Math.min(raw, 0.1); while (dt > 0) { const d = Math.min(dt, 1 / 30); tick(d); dt -= d; } renderer.render(scene, cam); }
  // Pintu ujian automatik: hentikan gelung dan langkah permainan secara terkawal.
  window.__me = { game, ui, input, rig, progress, renderer, scene, cam, challenges, tick, stop() { run = false; }, render() { renderer.render(scene, cam); }, get mode() { return mode; } };

  tick(0.016); resize(); renderer.compile(scene, cam); renderer.render(scene, cam); await step('Sedia', 1); load.classList.add('off'); setTimeout(() => load.remove(), 700);
  let auto = false; try { auto = sessionStorage.getItem('me-start') === '1'; sessionStorage.removeItem('me-start'); } catch { /* tiada sessionStorage */ }
  if (auto) start(true); else { input.setEnabled(false); ui.showMenu(); }
  requestAnimationFrame(frame);
}
function fail(text) { const el = Object.assign(document.createElement('div'), { className: 'fail', textContent: text }); document.body.append(el); return el; }
boot().catch((e) => { console.error(e); fail(/webgl|context/i.test(e?.message || '') ? 'Pelayar ini tidak menyokong grafik 3D (WebGL). Cuba Chrome atau Safari versi terkini.' : 'Permainan gagal dimuatkan. Sila muat semula halaman.'); });
