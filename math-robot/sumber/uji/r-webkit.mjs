// Jalankan game dalam WebKitGTK melalui WebDriver. node uji/r-webkit.mjs <query> <keluar.png>
import { pelayan } from '../alat/pelayan.mjs'; import { spawn } from 'node:child_process'; import fs from 'node:fs';
const [,, q='', out='/tmp/s/wk.png'] = process.argv; const PORT = 4700 + Math.floor(Math.random()*200);
const s = await pelayan();
const d = spawn('xvfb-run', ['-a','-s','-screen 0 1000x1000x24','WebKitWebDriver','--port='+PORT], { env: { ...process.env, LIBGL_ALWAYS_SOFTWARE:'1', WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS:'1', no_proxy:'127.0.0.1,localhost', NO_PROXY:'127.0.0.1,localhost', http_proxy:'', https_proxy:'', HTTP_PROXY:'', HTTPS_PROXY:'' }, detached: true });
d.stderr.on('data', x => process.env.V && console.log(String(x).slice(0,300)));
const w = async (m, p, b) => { const r = await fetch(`http://127.0.0.1:${PORT}${p}`, { method: m, body: b && JSON.stringify(b) }); const j = await r.json(); if (j.value?.error) throw Error(j.value.message || j.value.error); return j.value; };
const tidur = ms => new Promise(r => setTimeout(r, ms));
try {
  await tidur(2500);
  const v = await w('POST','/session',{capabilities:{alwaysMatch:{'webkitgtk:browserOptions':{binary:'/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser',args:['--automation']}}}}); const S='/session/'+v.sessionId;
  console.log(v.capabilities.browserName, v.capabilities.browserVersion);
  const js = (script, args=[]) => w('POST',S+'/execute/sync',{script,args});
  await w('POST',S+'/window/rect',{width:402,height:850});
  await w('POST',S+'/url',{url:s.url+'index.html'+q});
  for (let i=0;i<30 && !(await js('return window.sedia===true'));i++) await tidur(1000);
  console.log('sedia', await js('return window.sedia===true'));
  await js(`window.__r=[];addEventListener('error',e=>__r.push(e.message));const ce=console.error;console.error=(...a)=>{__r.push(a.join(' ').slice(0,900))}`);
  if (!q.includes('ujian')) { await js(`__game.mulaArena(0)`); await tidur(8000); }
  else await js(`__game.mulaArena(0);__game.langkah(.033,60);__game.lukis()`);
  console.log(await js(`const g=__game,gl=g.renderer.getContext();g.lukis();const px=[];const b=new Uint8Array(4);for(const f of [.1,.3,.5,.7,.9]){gl.readPixels(gl.drawingBufferWidth/2,gl.drawingBufferHeight*f,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);px.push([...b].join())}return JSON.stringify({px,lost:gl.isContextLost(),err:gl.getError(),r:__r,calls:g.renderer.info.render.calls,prog:g.renderer.info.programs.map(p=>p.diagnostics?p.name+JSON.stringify(p.diagnostics).slice(0,500):0).filter(Boolean),dim:[innerWidth,innerHeight,gl.drawingBufferWidth],mod:g.G.mod,gel:g.G.gel})`));
  fs.writeFileSync(out, Buffer.from(await w('GET',S+'/screenshot'),'base64'));
  await w('DELETE',S);
} catch (e) { console.log('GAGAL', e.message); } finally { try { process.kill(-d.pid); } catch {} s.tutup(); process.exit(0); }
