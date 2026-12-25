// Enjin WebKit (keluarga Safari iPhone) melalui WebKitWebDriver. Perlu: apt install webkit2gtk-driver xvfb
import { spawn } from 'node:child_process'; import { FAIL } from './alat.mjs';
const tidur = ms => new Promise(r => setTimeout(r, ms));
export async function bukaWK({ port = 4600, w = 390, h = 844, url = 'file://' + FAIL + '#uji' } = {}) {
  const env = { ...process.env, LIBGL_ALWAYS_SOFTWARE: '1', WEBKIT_DISABLE_COMPOSITING_MODE: '', WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS: '1', NO_AT_BRIDGE: '1', GDK_BACKEND: 'x11' }; delete env.WEBKIT_DISABLE_COMPOSITING_MODE;
  const x = spawn('Xvfb', [':' + port, '-screen', '0', '1500x1000x24'], { stdio: 'ignore' }); await tidur(700); env.DISPLAY = ':' + port;
  const d = spawn('WebKitWebDriver', ['--port=' + port], { env, stdio: 'ignore' }); await tidur(700);
  const api = async (m, p, b) => { const r = await fetch(`http://127.0.0.1:${port}${p}`, { method: m, body: b && JSON.stringify(b) }), j = await r.json(); if (j.value?.error) throw new Error(j.value.error + ': ' + j.value.message); return j.value; };
  const tutup = async () => { try { await api('DELETE', '/session/' + id); } catch { } d.kill(); x.kill(); };
  let id;
  try {
    const s = await api('POST', '/session', { capabilities: { alwaysMatch: { 'webkitgtk:browserOptions': { binary: '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args: ['--automation'] } } } }); id = s.sessionId;
    const S = '/session/' + id;
    await api('POST', S + '/window/rect', { x: 0, y: 0, width: w, height: h }).catch(() => {});
    await api('POST', S + '/url', { url });
    const js = (script, ...args) => api('POST', S + '/execute/sync', { script, args });
    const tunggu = async (s, had = 30000) => { const t = Date.now(); while (!(await js('return !!(' + s + ')'))) { if (Date.now() - t > had) throw new Error('had masa: ' + s); await tidur(100); } };
    /** titik: [{x,y},...] ; jari turun di titik pertama, gerak, angkat di titik akhir */
    const jari = async (titik, { jenis = 'touch', tempoh = 25 } = {}) => { const a = [{ type: 'pointerMove', duration: 0, x: Math.round(titik[0].x), y: Math.round(titik[0].y) }, { type: 'pointerDown', button: 0 }]; for (const q of titik.slice(1)) a.push({ type: 'pointerMove', duration: tempoh, x: Math.round(q.x), y: Math.round(q.y) }); a.push({ type: 'pointerUp', button: 0 }); await api('POST', S + '/actions', { actions: [{ type: 'pointer', id: 'jari', parameters: { pointerType: jenis }, actions: a }] }); };
    const ketik = async sel => { const r = await js(`const e=document.querySelector(${JSON.stringify(sel)});e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}`); await jari([r]); };
    return { js, tunggu, jari, ketik, tutup, tidur, gambar: async () => Buffer.from(await api('GET', S + '/screenshot'), 'base64') };
  } catch (e) { await tutup(); throw e; }
}
