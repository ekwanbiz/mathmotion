import { pelayan } from '../alat/pelayan.mjs'; import { buka } from '../alat/pelayar.mjs';
const s = await pelayan(), b = await buka();
const t = async (nama, opsyen, awal, fn) => { const c = await b.newContext({viewport:{width:402,height:760},hasTouch:true,isMobile:true,...opsyen}); if (awal) await c.addInitScript(awal); const p = await c.newPage(), er=[]; p.on('pageerror',e=>er.push(e.message)); await p.goto(s.url+'index.html?ujian=1'); await p.waitForFunction('window.sedia===true'); const r = await p.evaluate(fn); await p.waitForTimeout(400); await p.screenshot({path:`/tmp/s/p-${nama}.png`}); console.log(nama, JSON.stringify(r), er); await c.close(); };
const main = () => { const g=__game; g.mulaArena(0); g.langkah(.033,60); for(let i=0;i<30;i++) g.lukis(); return [g.paparan.tahap,g.paparan.info(),g.paparan.semuaHitam()]; };
const ios={userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 26_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.2 Mobile/15E148 Safari/604.1'};
await t('biasa',{},null,main);
await t('ios',ios,null,main);
await t('hilang',ios,null,async()=>{const g=__game;g.mulaArena(0);g.langkah(.033,60);g.lukis();g.renderer.getContext().getExtension('WEBGL_lose_context').loseContext();await new Promise(r=>setTimeout(r,300));for(let i=0;i<6;i++)g.lukis();return [g.paparan.tahap,g.paparan.info(),g.paparan.semuaHitam()]});
await t('hitam',{},()=>{ // GPU tiruan: selagi bayang dihidupkan, semua keluaran hitam
  const P=WebGL2RenderingContext.prototype,r=P.readPixels;P.readPixels=function(...a){r.apply(this,a);if(window.__game&&__game.paparan.tahap<2&&a[6])a[6].fill(0)}},main);
await t('jeda',ios,null,()=>{const g=__game;g.mulaArena(1);g.langkah(.033,60);g.lukis();dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape',bubbles:true}));return g.G.mod});
await b.close(); s.tutup();
