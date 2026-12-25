const test=require('node:test'),A=require('node:assert/strict');
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'../src/js/');
let disk={},broken=false;
Object.defineProperty(globalThis,'localStorage',{configurable:true,get(){if(broken)throw new Error('disekat');return{getItem:k=>k in disk?disk[k]:null,setItem:(k,v)=>{disk[k]=String(v)}}}});
['02-util.js','03-data.js','05-store.js','06-setup.js'].forEach(f=>require(dir+f));
const {Store:S,Setup:P,Data:D,U}=globalThis.RR,KEY='ratioRacing.v1';
const fresh=raw=>{disk={};broken=false;if(raw!==undefined)disk[KEY]=typeof raw==='string'?raw:JSON.stringify(raw);return S.reload()};
const race=(place,ok=6,x={})=>({mode:'race',track:'kl',difficulty:'rookie',result:{place,total:5,timeMs:61000,topKmh:220,gatesOk:ok,gatesTotal:6,gateLog:[],won:place===1,...x}});
const each=f=>D.tracks.forEach(t=>D.components.forEach(c=>f(t,c.id)));

test('sasaran tepat, integer, ada dalam pilihan',()=>each((t,c)=>{
 const v=P.target(t,c),r=P.ratio(t,c,v);
 A.ok(r.every(x=>Number.isInteger(x)&&x>0),t.id+c);A.ok(U.same(r,t.target[c]));A.ok(P.valid(t,c,v));
 A.ok(P.options(t,c).length>=7);A.equal(P.quality(t,c,v),1);
 if(P.total(t,c))A.equal(r.reduce((a,b)=>a+b),P.total(t,c));
}));
test('tepat satu pilihan betul, dan talaan asal salah semua',()=>each((t,c)=>{
 A.equal(P.options(t,c).filter(v=>P.quality(t,c,v)===1).length,1,t.id+c);
 P.options(t,c).forEach(v=>{const q=P.quality(t,c,v);A.ok(q>=0&&q<=1);A.ok(P.ratio(t,c,v).every(x=>x>0))});
 const d=P.defaults(t)[c];A.ok(P.valid(t,c,d),t.id+c+d);A.equal(P.quality(t,c,d),0);
}));
test('stats: tala penuh di atas asas, belum tala di bawah, komponen berkunci neutral',()=>D.tracks.forEach(t=>D.cars.forEach(car=>{
 const all=D.components.map(c=>c.id),good={};all.forEach(c=>good[c]=P.target(t,c));
 const hi=P.stats(car,t,good,all),lo=P.stats(car,t,P.defaults(t),all),none=P.stats(car,t,good,[]);
 for(const k in car.stats){A.equal(none[k],car.stats[k]);A.ok(hi[k]>=Math.min(100,car.stats[k]*1.24-1));A.ok(lo[k]<=car.stats[k]*.76+1);A.ok(hi[k]<=100)}
 A.ok(hi.overall>lo.overall);
 A.equal(P.stats(car,t,good,['gear']).top,car.stats.top);
 A.deepEqual(P.stats(car,t,good,D.components),hi);
})));
test('data rosak atau diusik tidak menjatuhkan game',()=>{
 for(const bad of ['{rosak','null','[]','"x"','5',{v:1,xp:'99',coins:-5,cars:'x',car:'garuda',setups:{kl:{gear:9999,balance:[1]}},tuned:7,races:{won:9,played:2,best:{kl:'a'}},topics:{setara:{ok:9,total:3},jahat:{ok:1,total:1}},answeredLog:[null,3,{topic:'__proto__',prompt:{}}],achievements:{x:1,first_victory:'y'},name:{a:1},difficulty:'zzz',modes:{time:{stars:{1:99}},master:null}}]){
  const s=fresh(bad);A.equal(s.v,1);A.ok(s.cars.includes('kilat'));A.equal(s.car,'kilat');A.equal(S.level(),1);A.equal(s.difficulty,'rookie');
  D.tracks.forEach(t=>D.components.forEach(c=>A.ok(P.valid(t,c.id,s.setups[t.id][c.id]))));
  A.doesNotThrow(()=>{S.finishRace(race(1));S.answer({topic:'setara',difficulty:'pro',prompt:'x'},true,1)});
 }
 const s=fresh({topics:{setara:{ok:9,total:3}},races:{won:9,played:2},modes:{time:{stars:{1:99}}}});
 A.deepEqual(s.topics,{setara:{ok:3,total:3}});A.equal(s.races.won,2);A.equal(s.modes.time.stars[1],3);
});
test('localStorage disekat: guna memori',()=>{
 fresh();S.reset();broken=true;S.reload();S.setName('Ali');A.equal(S.get().name,'Ali');A.equal(S.reload().name,'Ali');broken=false;
});
test('simpan dan muat semula sama',()=>{
 fresh();S.setName('  Nur   Aisyah binti Karim ');A.equal(S.get().name.length<=16,true);
 S.finishRace(race(1));S.componentTested('kl','gear',true,1);S.setSetup('kl','power',45);
 const a=JSON.parse(JSON.stringify(S.get()));A.deepEqual(S.reload(),a);
 A.equal(S.set('car','garuda'),false);A.equal(S.set('xp',9),false);A.equal(S.set('muted',1),true);
});
test('ekonomi: level 2 selepas kira-kira 2 lumba, kereta pertama selepas 4-5 lumba',()=>{
 fresh();const q={topic:'setara',difficulty:'rookie',prompt:'x'};let l2=0,buy=0;
 [2,1,3,1,1,1,1].forEach((p,i)=>{S.answer(q,true,1+i%2);S.finishRace(race(p,5));if(!l2&&S.level()>=2)l2=i+1;if(!buy&&S.canBuy('rimau').ok)buy=i+1});
 A.ok(l2===2,'level2 '+l2);A.ok(buy>=4&&buy<=5,'beli '+buy);
 fresh();const r=S.finishRace(race(5,0));A.ok(r.xp>0&&r.coins>0);
});
test('kemenangan, naik level dan buka kunci dilaporkan sekali sahaja',()=>{
 fresh();S.get().xp=D.xpFor(3)-5;S.save();S.reload();
 const r=S.finishRace(race(1));A.equal(r.levelBefore,2);A.equal(r.levelAfter,3);
 A.deepEqual(r.unlocked.map(x=>x.type).sort(),['component','mode']);
 A.deepEqual(r.achievements.map(a=>a.id).sort(),['first_victory','gate_runner']);
 const b=S.finishRace(race(1));A.equal(b.unlocked.length,0);A.equal(b.achievements.length,0);
});
test('naik level melalui jawapan dibawa ke ganjaran seterusnya',()=>{
 fresh();for(let i=0;i<10;i++)S.answer({topic:'nilai',difficulty:'rookie',prompt:'p'+i},true,1);
 const r=S.finishRace(race(4,0));A.equal(r.levelBefore,1);A.ok(r.levelAfter>=2);A.ok(r.achievements.some(a=>a.id==='ratio_rookie'));
});
test('log gerbang tidak dikira dua kali, langkau tidak dikira',()=>{
 fresh();const log=[{topic:'setara',prompt:'a',chosen:'4',ok:true},{topic:'setara',prompt:'b',chosen:'5',ok:false},{topic:'setara',prompt:'c',chosen:null,ok:false},{prompt:'d',chosen:'1',ok:true}];
 S.gateLog(log);S.finishRace(race(1,2,{gateLog:log}));
 A.deepEqual(S.get().topics.setara,{ok:1,total:2});A.equal(S.get().solved,2);
 for(let i=0;i<80;i++)S.answer({topic:'tiga',prompt:'z'},false,2);A.equal(S.get().answeredLog.length,50);
});
test('masa terbaik hanya bertambah baik',()=>{
 fresh();S.finishRace(race(1,6,{timeMs:60000}));S.finishRace(race(1,6,{timeMs:65000}));A.equal(S.get().races.best.kl,60000);
 S.finishRace(race(1,6,{timeMs:58000}));A.equal(S.get().races.best.kl,58000);
});
test('Time Attack: bintang dan urutan buka',()=>{
 fresh();const g=(left,ok,won=true)=>S.finishStage(1,{won,timeLeft:left,gatesOk:ok,gatesTotal:5}).stars;
 A.equal(S.stageOpen(1),true);A.equal(S.stageOpen(2),false);
 A.equal(g(0,5,false),0);A.equal(S.stageOpen(2),false);
 A.equal(g(1,3),1);A.equal(S.stageOpen(2),true);A.equal(g(1,4),2);A.equal(g(3,2),2);A.equal(g(7,4),2);A.equal(g(6,5),3);A.equal(g(1,1),1);
 A.equal(S.get().modes.time.stars[1],3);A.equal(S.stageOpen(11),false);
 for(let i=2;i<=4;i++)S.finishStage(i,{won:true,timeLeft:8,gatesOk:5,gatesTotal:5});
 A.ok(!S.get().achievements.time_lord);
 A.ok(S.finishStage(5,{won:true,timeLeft:8,gatesOk:5,gatesTotal:5}).achievements.some(a=>a.id==='time_lord'));
});
test('Ratio Master hanya tamat dengan 8 betul dan bos tewas',()=>{
 fresh();S.finishMaster({correct:5,bossWon:true});A.equal(S.get().modes.master.cleared,false);
 S.finishMaster({correct:8,bossWon:false});A.equal(S.get().modes.master.cleared,false);
 const r=S.finishMaster({correct:8,bossWon:true});A.ok(r.achievements.some(a=>a.id==='ratio_legend'));A.equal(S.get().modes.master.best,8);
});
test('garaj: ganjaran sekali, Perfect Gear dan Full Setup',()=>{
 fresh();A.equal(S.componentTested('kl','gear',false,1).xp,0);
 let r=S.componentTested('langkawi','gear',true,1);A.ok(r.achievements.some(a=>a.id==='perfect_gear'));
 A.equal(S.componentTested('langkawi','gear',true,1).coins,0);A.equal(S.setSetup('langkawi','gear',20),false);
 S.componentTested('kl','gear',true,2);S.componentTested('kl','wheel',true,1);r=S.componentTested('kl','power',true,1);
 A.ok(r.achievements.some(a=>a.id==='full_setup'));A.equal(S.get().setups.kl.gear,36);
});
test('beli kereta dan reset',()=>{
 fresh({xp:300,coins:450});A.equal(S.canBuy('helang').reason,'Perlu level 4');A.equal(S.buyCar('rimau').ok,true);
 A.equal(S.get().coins,50);A.equal(S.get().car,'rimau');A.equal(S.buyCar('rimau').ok,false);
 let c=0;const off=S.on(()=>c++);S.reset();off();S.save();A.equal(c,1);A.equal(S.get().coins,0);A.equal(S.level(),1);A.deepEqual(S.get().tracks,['kl']);
});
