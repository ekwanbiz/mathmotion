import { pelayan } from '../alat/pelayan.mjs'; import { buka } from '../alat/pelayar.mjs';
const s = await pelayan(), b = await buka();
const c = await b.newContext({viewport:{width:402,height:700},hasTouch:true,isMobile:true,deviceScaleFactor:3}); const p = await c.newPage(); p.on('pageerror',e=>console.log('RALAT',e.message)); p.on('console',m=>m.type()=='error'&&console.log(m.text()));
await p.goto(s.url+'index.html?ujian=1'); await p.waitForFunction('window.sedia===true');
console.log(JSON.stringify(await p.evaluate(()=>{const g=__game,o=[];const f=n=>o.push([n,...g.kam3.position.toArray().map(x=>+x.toFixed(2)),g.kam3.fov,g.kam3.aspect,g.G.badan.pos.x,g.robot.group.rotation.y]);
 f('menu');g.langkah(0,3);f('menu0');g.mulaArena(0);f('mula');g.langkah(0,3);f('dt0');g.langkah(.033,5);g.langkah(0,2);f('dt0b');g.langkah(-.01,2);f('neg');g.langkah(.033,60);g.langkah(0,3);f('musuh');
 const tx=[];g.scene.traverse(x=>{for(const m of [].concat(x.material||[]))for(const k in m){const t=m[k];if(t?.isTexture&&t.image?.width)tx.push(k+t.image.width+'x'+t.image.height)}});
 const gl=g.renderer.getContext();o.push([...new Set(tx)].join(' '),g.scene.background?.isColor?'bg warna '+g.scene.background.getHexString():String(g.scene.background?.isTexture),g.renderer.info.memory,gl.getContextAttributes());return o}),null,1));
await b.close(); s.tutup();
