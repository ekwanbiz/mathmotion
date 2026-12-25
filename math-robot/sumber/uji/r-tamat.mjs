import { pelayan } from '../alat/pelayan.mjs'; import { buka } from '../alat/pelayar.mjs';
const s = await pelayan(), b = await buka();
for (const [w,h] of [[1280,720],[390,844]]) { const p = await b.newPage({viewport:{width:w,height:h}}); p.on('pageerror',e=>console.log(e.message)); await p.goto(s.url+'index.html?ujian=1'); await p.waitForFunction('window.sedia===true');
 for (const n of ['kalah','menang','cincin']) { await p.evaluate(n=>{const g=__game,G=g.G;g.data.buka=5;g.mulaArena(3);
  if(n==='menang'){G.badan.pos.set(24,0,0);G.gel=2;G.menunggu=0;g.langkah(.033,150);}
  else if(n==='kalah'){g.langkah(.033,140);G.hp=1;for(let i=0;i<2500&&G.mod==='main';i++){G.energy=0;g.langkah(.033)}g.langkah(.033,20)}
  else {G.menunggu=99;G.gel=1;g.langkah(.033,70);const m=G.musuhan.keluarkan('heavy',{x:G.badan.pos.x+3,z:G.badan.pos.z+5},{hp:9,rosak:.1});for(let i=0;i<900;i++){g.langkah(.033);const c=G.musuhan.cincin.find(c=>c.aktif&&c.r>3);if(c)break;}}
  g.lukis()},n); await p.waitForTimeout(1500); await p.screenshot({path:`/tmp/s/r-${w}-${n}.png`}); } }
await b.close(); s.tutup();
