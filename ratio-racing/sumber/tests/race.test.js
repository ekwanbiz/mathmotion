/* Ujian enjin lumba: fizik, peraturan gerbang, imbangan dan (jika Playwright ada) kitar hayat dalam pelayar. */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const S=path.join(__dirname,'../src');
['01-icons','02-util','03-data','20-race','21-race-art','21-race-view','22-race-run'].forEach(f=>require(S+'/js/'+f+'.js'));
const RR=globalThis.RR,D=RR.Data,N=40;
const scale=(car,k)=>Object.fromEntries(Object.entries(car.stats).map(([a,v])=>[a,Math.min(100,v*k)]));
const gates=(n,off=0)=>Array.from({length:n},(_,i)=>({prompt:'soalan '+i,options:['1 : 2','2 : 3','3 : 4'],correct:(i*5+i*i+off)%3,explain:'sebab '+i}));
const REF={kl:'kilat',langkawi:'kilat',cameron:'rimau',titiwangsa:'helang',sepang:'tedung'};
function many(o,n=N){const r=[];for(let s=0;s<n;s++)r.push(RR.Race.simulate({...o,gates:o.gates||gates(o.n||6,s),seed:s*101+7}));return r}
const avg=(r,f)=>r.reduce((a,x)=>a+f(x),0)/r.length,wins=r=>avg(r,x=>x.won?1:0);
const race=(t,d,k,how,launch,extra)=>{const car=D.by('cars',REF[t.id]);return many({mode:'race',track:t,car,stats:scale(car,k),launch,difficulty:d,autopilot:how,...extra})};

test('keputusan lengkap dan boleh diulang dengan benih yang sama',()=>{
 const o={mode:'race',track:D.tracks[0],car:D.cars[0],stats:D.cars[0].stats,launch:1,difficulty:'pro',gates:gates(6),seed:42};
 const a=RR.Race.simulate(o),b=RR.Race.simulate(o);assert.deepEqual(a,b);
 assert.equal(a.total,5);assert.equal(a.gatesTotal,6);assert.equal(a.gateLog.length,6);assert.equal(a.gatesOk,6);
 a.gateLog.forEach((g,i)=>{assert.equal(g.prompt,'soalan '+i);assert.equal(g.chosen,g.answer);assert.equal(g.ok,true);assert.equal(g.explain,'sebab '+i)});
 assert.equal(a.won,a.place===1);assert.ok(a.topKmh>200&&a.topKmh<400);
});
test('gerbang salah dan gerbang dilangkau direkod dengan betul',()=>{
 const o={mode:'race',track:D.tracks[1],car:D.cars[0],stats:D.cars[0].stats,launch:1,difficulty:'pro',gates:gates(6),seed:3};
 const w=RR.Race.simulate({...o,autopilot:'wrong'});assert.equal(w.gatesOk,0);w.gateLog.forEach(g=>{assert.equal(g.ok,false);assert.notEqual(g.chosen,g.answer)});
 const s=RR.Race.simulate({...o,autopilot:'skip'});assert.equal(s.gatesOk,0);assert.ok(s.gateLog.every(g=>g.chosen===null));
});
test('sekurang-kurangnya 7 s ke gerbang pertama dan 6 s antara gerbang, semua kereta dan trek',()=>{
 for(const t of D.tracks)for(const car of D.cars)for(const n of [5,6])
  many({mode:'race',track:t,car,stats:{top:100,accel:100,grip:100,nitro:100},launch:1,difficulty:'elite',n,autopilot:'right'},4).forEach(r=>assert.ok(r.minGap>=6.5,t.id+' '+car.id+' '+r.minGap));
 for(const t of D.tracks){const z=RR.Race._.gatePositions(t.length,6);assert.ok(t.length-z[5]>=170);const g=z[1]-z[0];z.slice(1).forEach((v,i)=>assert.ok(Math.abs(v-z[i]-g)<1e-6))}
});
for(const t of D.tracks)for(const d of ['rookie','pro','elite'])test('imbangan '+t.id+' '+d,()=>{
 const tr=race(t,d,1.25,'right',1),ur=race(t,d,.75,'right',.6),ts=race(t,d,1.25,'skip',.6),uw=race(t,d,.75,'wrong',.2);
 assert.ok(wins(tr)>=.88,'ditala + betul menang '+wins(tr));
 assert.ok(avg(tr,x=>x.gatesOk)>=5.9,'juruterbang betul lepasi gerbang');
 assert.ok(avg(tr,x=>x.timeMs)/1000>=53&&avg(tr,x=>x.timeMs)/1000<=73,'masa '+avg(tr,x=>x.timeMs)/1000);
 assert.ok(avg(uw,x=>x.place)>=4.6,'tidak ditala + salah tempat '+avg(uw,x=>x.place));
 assert.ok(wins(ur)<=.4);assert.ok(avg(ur,x=>x.place)>1.7&&avg(ur,x=>x.place)<4.6,'tidak ditala + betul '+avg(ur,x=>x.place));
 assert.ok(wins(ts)<=.25);assert.ok(avg(ts,x=>x.place)>1.7&&avg(ts,x=>x.place)<4.6,'langkau '+avg(ts,x=>x.place));
});
for(const d of ['rookie','pro','elite'])test('murid biasa (berfikir lama, tidak mengelak) mendapat ganjaran setimpal: '+d,()=>{
 for(const t of D.tracks){const tr=race(t,d,1.25,'manusia',1),ur=race(t,d,.75,'manusia',1);
  /* Titiwangsa penuh trafik: di situ mengelak memang perlu untuk menang */
  if(t.id==='titiwangsa')assert.ok(avg(tr,x=>x.place)<=4,'titiwangsa '+avg(tr,x=>x.place));
  else assert.ok(wins(tr)>=(d==='rookie'?.6:.4),t.id+' ditala menang '+wins(tr));
  assert.ok(avg(ur,x=>x.place)<=(d==='rookie'?4.5:4.95),t.id+' tidak ditala tempat '+avg(ur,x=>x.place))}
});
test('bos: ditala dan hampir semua betul untuk menang, bagi setiap kereta',()=>{
 for(const car of D.cars){const o={mode:'boss',track:D.tracks[4],car,launch:1,difficulty:'elite'};
  const w=wins(many({...o,stats:scale(car,1.25),autopilot:'right'},24));assert.ok(w>=.88,car.id+' '+w);
  assert.ok(wins(many({...o,stats:scale(car,.75),autopilot:'right'},24))<=.1);assert.equal(wins(many({...o,stats:scale(car,1.25),autopilot:'skip'},24)),0);
  assert.equal(many({...o,stats:car.stats},1)[0].total,2)}
});
test('Time Attack: gerbang salah atau dilangkau kehabisan masa pada setiap peringkat',()=>{
 for(const s of D.timeStages){const t=D.by('tracks',s.track),car=D.by('cars',REF[s.track]),o={mode:'time',track:t,car,stats:scale(car,1.25),launch:.6,difficulty:s.difficulty,timeLimit:s.time,n:5};
  for(const how of ['wrong','skip'])many({...o,autopilot:how},10).forEach(r=>{assert.equal(r.won,false,s.id+how);assert.equal(r.timeLeft,0)})}
});
test('Time Attack: +3 s betul, -2 s salah, baki masa dikira',()=>{
 const o={mode:'time',track:D.tracks[0],car:D.cars[0],stats:scale(D.cars[0],1.25),launch:1,difficulty:'rookie',gates:gates(5),seed:9,timeLimit:90};
 const r=RR.Race.simulate({...o,autopilot:'right'}),w=RR.Race.simulate({...o,autopilot:'wrong'});
 assert.ok(r.won&&Math.abs(r.timeLeft-(90+15-r.timeMs/1000))<.11);assert.ok(w.won&&Math.abs(w.timeLeft-(90-10-w.timeMs/1000))<.11);assert.equal(r.total,1);
});

let pw=null;for(const p of ['playwright','/opt/node22/lib/node_modules/playwright','/opt/node-tools/node_modules/playwright'])if(!pw)try{pw=require(p)}catch(e){}
test('pelayar: mula, jeda, tamat sekali, tiada pendengar atau bingkai tertinggal',{skip:!pw&&'Playwright tiada',timeout:120000},async()=>{
 const b=await pw.chromium.launch();
 try{
  const p=await b.newPage({viewport:{width:375,height:667}}),errs=[];p.on('pageerror',e=>errs.push(e.stack));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  const read=f=>fs.readFileSync(path.join(S,f),'utf8');
  await p.setContent('<style>'+read('css/01-tokens.css')+read('css/20-race.css')+'</style><div id=h style="position:fixed;inset:0"></div>');
  await p.evaluate(()=>{window.L=0;const E=EventTarget.prototype,a=E.addEventListener,r=E.removeEventListener;
   /* pendengar milik Playwright sendiri tidak dikira */
   const own=()=>!/InjectedScript/.test(new Error().stack);
   E.addEventListener=function(){if(own())L++;return a.apply(this,arguments)};E.removeEventListener=function(){if(own())L--;return r.apply(this,arguments)};
   window.F=0;const q=requestAnimationFrame;window.requestAnimationFrame=f=>q(t=>{F++;f(t)})});
  for(const f of ['01-icons','02-util','03-data','20-race','21-race-art','21-race-view','22-race-run'])await p.addScriptTag({content:read('js/'+f+'.js')});
  const wait=ms=>p.waitForTimeout(ms),st=()=>p.evaluate(()=>c.state);
  await p.evaluate(g=>{window.fin=[];window.quit=0;window.mk=o=>window.c=RR.Race.start(h,Object.assign({mode:'race',track:RR.Data.tracks[0],car:RR.Data.cars[0],stats:{top:75,accel:75,grip:75,nitro:60},launch:1,difficulty:'rookie',gates:g,seed:5,onFinish:r=>fin.push(r),onQuit:()=>quit++,onMute:m=>window.muted=m},o||{}));mk()},gates(6));
  /* masa sebenar berjalan, papan kekunci memandu */
  await wait(400);await p.evaluate(()=>{c.step(4.5)});const x0=(await st()).x;await p.keyboard.down('ArrowLeft');await p.evaluate(()=>c.step(.3));await p.keyboard.up('ArrowLeft');assert.ok((await st()).x<x0-.2);
  /* butang di skrin */
  const x1=(await st()).x,bx=await p.locator('.rc-r').boundingBox();await p.mouse.move(bx.x+20,bx.y+40);await p.mouse.down();await p.evaluate(()=>c.step(.35));await p.mouse.up();assert.ok((await st()).x>x1+.2);
  /* seret jalan */
  const x2=(await st()).x;await p.mouse.move(200,420);await p.mouse.down();await p.mouse.move(130,420);await p.evaluate(()=>c.step(.4));await p.mouse.up();assert.ok((await st()).x<x2-.2);
  /* jeda membekukan masa */
  await p.evaluate(()=>c.resume());await wait(200);await p.keyboard.press('Escape');const t1=await st();assert.equal(t1.paused,true);assert.ok(await p.locator('.rc-pz').isVisible());await wait(200);assert.equal((await st()).time,t1.time);
  await p.click('[data-a=sound]');assert.equal(await p.evaluate(()=>muted),true);
  await p.click('[data-a=resume]');await wait(300);assert.ok((await st()).time>t1.time);
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});assert.equal((await st()).paused,true);
  await p.evaluate(()=>{delete document.hidden;c.destroy();c.destroy();c.pause();c.resume();c.step(1)});
  const clean=async()=>{const f0=await p.evaluate(()=>F);await wait(150);assert.deepEqual(await p.evaluate(()=>[L,h.childElementCount]),[0,0]);assert.equal(await p.evaluate(()=>F),f0)};
  await clean();
  /* tamat sekali sahaja */
  await p.evaluate(()=>{mk({autopilot:'right'});c.step(100);c.step(10);c.resume()});await wait(200);assert.equal(await p.evaluate(()=>fin.length),1);assert.equal(await p.evaluate(()=>fin[0].gatesOk),6);await p.evaluate(()=>c.destroy());await clean();
  /* keluar */
  await p.evaluate(()=>{mk();c.pause()});await p.click('[data-a=quit]');assert.equal(await p.evaluate(()=>quit),1);assert.equal(await p.evaluate(()=>fin.length),1);await clean();
  /* attract */
  await p.evaluate(()=>{window.a=RR.Race.attract(h,{car:RR.Data.cars[4],track:RR.Data.tracks[4]});a.setSpeed(1);a.boost();a.step(40);a.crash();a.step(3)});await wait(150);await p.evaluate(()=>{a.destroy();a.destroy();a.crash()});await clean();
  assert.deepEqual(errs,[]);
 }finally{await b.close()}
});
