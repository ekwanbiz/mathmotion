/* Simpanan kemajuan murid. localStorage, atau memori jika disekat. Tiada DOM. */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{},U=RR.U,D=RR.Data;
var KEY='ratioRacing.v1',S=RR.Store={},st=null,mem=null,subs=[],counted=new WeakSet();
var pend={level:1,ach:[]}; /* naik level dan pencapaian yang belum dipaparkan */
var MULT={rookie:1,pro:1.5,elite:2.2};

/* ---------- baca, bersihkan, simpan ---------- */
function obj(x){return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}
function own(o,k){return Object.prototype.hasOwnProperty.call(o,k)?o[k]:undefined}
function n(x,max){return typeof x==='number'&&isFinite(x)&&x>0?Math.min(Math.floor(x),max||1e7):0}
function text(x,len){return typeof x==='string'?x.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g,'').slice(0,len):''}
function cleanName(s){return Array.from(text(String(s==null?'':s),200).replace(/\s+/g,' ').trim()).slice(0,16).join('').trim()}
function sanitise(raw){
 raw=obj(raw);
 var races=obj(raw.races),best=obj(races.best),modes=obj(raw.modes),mg=obj(modes.garage),mr=obj(modes.race),stars=obj(obj(modes.time).stars),mm=obj(modes.master),tp=obj(raw.topics),ac=obj(raw.achievements),su=obj(raw.setups),tu=obj(raw.tuned);
 var o={v:1,name:cleanName(typeof raw.name==='string'?raw.name:''),xp:n(raw.xp),coins:n(raw.coins),cars:[],car:'kilat',tracks:[],setups:{},tuned:{},
  races:{played:n(races.played),won:0,best:{}},score:n(raw.score,1e9),
  modes:{garage:{tests:n(mg.tests),perfect:0},race:{played:n(mr.played),won:0},time:{stars:{}},master:{best:n(mm.best,8),cleared:mm.cleared===true}},
  topics:{},solved:n(raw.solved),answeredLog:[],achievements:{},topKmh:n(raw.topKmh,600),muted:raw.muted===true,
  difficulty:D.by('difficulties',raw.difficulty)?raw.difficulty:'rookie',seenIntro:raw.seenIntro===true};
 o.races.won=Math.min(n(races.won),o.races.played);
 o.modes.race.won=Math.min(n(mr.won),o.modes.race.played);
 o.modes.garage.perfect=Math.min(n(mg.perfect),o.modes.garage.tests);
 D.cars.forEach(function(c){if(c.price===0||Array.isArray(raw.cars)&&raw.cars.indexOf(c.id)>=0)o.cars.push(c.id)});
 if(o.cars.indexOf(raw.car)>=0)o.car=raw.car;
 D.tracks.forEach(function(t){
  var def=RR.Setup.defaults(t),s=obj(own(su,t.id)),q=obj(own(tu,t.id)),a={},b={},ms=n(own(best,t.id));
  D.components.forEach(function(c){
   if(own(q,c.id)===true){b[c.id]=true;a[c.id]=RR.Setup.target(t,c.id)}
   else a[c.id]=RR.Setup.valid(t,c.id,s[c.id])?s[c.id]:def[c.id];
  });
  o.setups[t.id]=a;o.tuned[t.id]=b;
  if(ms)o.races.best[t.id]=ms;
 });
 D.timeStages.forEach(function(s){var v=n(own(stars,s.id),3);if(v)o.modes.time.stars[s.id]=v});
 Object.keys(D.topics).forEach(function(k){var x=obj(own(tp,k)),tot=n(x.total);if(tot)o.topics[k]={ok:Math.min(n(x.ok),tot),total:tot}});
 D.achievements.forEach(function(a){var v=n(own(ac,a.id),1e14);if(v)o.achievements[a.id]=v});
 if(Array.isArray(raw.answeredLog))o.answeredLog=raw.answeredLog.slice(-50).filter(function(x){return x&&typeof x==='object'}).map(function(x){return{t:n(x.t,1e14),topic:own(D.topics,x.topic)?x.topic:'',ok:x.ok===true,prompt:text(x.prompt,300)}});
 return o;
}
/* Versi akan datang: tambah langkah di sini, contoh if(raw.v===1){...;raw.v=2} */
function migrate(raw){return obj(raw)}
function load(){
 var raw=null;
 try{var s=globalThis.localStorage.getItem(KEY);if(s)raw=JSON.parse(s)}catch(e){try{raw=mem&&JSON.parse(mem)}catch(e2){}}
 st=sanitise(migrate(raw));
 syncTracks();pend={level:S.level(),ach:[]};
}
function syncTracks(){st.tracks=S.unlockedTracks().map(function(t){return t.id})}
S.get=function(){if(!st)load();return st};
S.save=function(){
 S.get();var s=JSON.stringify(st);mem=s;
 try{globalThis.localStorage.setItem(KEY,s)}catch(e){}
 subs.slice().forEach(function(f){f(st)});
};
S.on=function(fn){subs.push(fn);return function(){subs=subs.filter(function(f){return f!==fn})}};
S.reload=function(){st=null;return S.get()};
S.reset=function(){var m=S.get().muted;st=sanitise({muted:m});syncTracks();pend={level:1,ach:[]};S.save()};

/* ---------- level dan akses ---------- */
S.level=function(){var x=S.get().xp,l=1;while(x>=D.xpFor(l+1))l++;return l};
S.levelInfo=function(){var l=S.level(),a=D.xpFor(l),b=D.xpFor(l+1),into=S.get().xp-a;return{level:l,into:into,need:b-a,pct:into/(b-a)}};
function upTo(list){var l=S.level();return D[list].filter(function(x){return x.level<=l})}
S.unlockedTracks=function(){return upTo('tracks')};
S.unlockedComponents=function(){return upTo('components')};
S.stageOpen=function(id){id=+id;return!!D.by('timeStages',id)&&(id===1||S.get().modes.time.stars[id-1]>=1)};
S.setName=function(s){S.get().name=cleanName(s);S.save();return st.name};
S.set=function(k,v){
 S.get();
 if(k==='muted'||k==='seenIntro')v=!!v;
 else if(k==='difficulty'){if(!D.by('difficulties',v))return false}
 else if(k==='car'){if(st.cars.indexOf(v)<0)return false}
 else return false;
 st[k]=v;S.save();return true;
};
S.setSetup=function(trackId,c,v){
 var t=D.by('tracks',trackId);S.get();
 if(!t||!D.by('components',c)||!RR.Setup.valid(t,c,v)||st.tuned[trackId][c])return false;
 st.setups[trackId][c]=v;S.save();return true;
};
S.canBuy=function(id){
 var c=D.by('cars',id);S.get();
 if(!c)return{ok:false,reason:'Kereta tidak ditemui'};
 if(st.cars.indexOf(id)>=0)return{ok:false,reason:'Sudah dimiliki'};
 if(S.level()<c.level)return{ok:false,reason:'Perlu level '+c.level};
 if(st.coins<c.price)return{ok:false,reason:'Perlu '+(c.price-st.coins)+' syiling lagi'};
 return{ok:true,reason:''};
};
S.buyCar=function(id){var r=S.canBuy(id);if(!r.ok)return r;st.coins-=D.by('cars',id).price;st.cars.push(id);st.car=id;S.save();return r};

/* ---------- jawapan ---------- */
function count(topic,ok,prompt){
 if(own(D.topics,topic)){var t=st.topics[topic]=st.topics[topic]||{ok:0,total:0};t.total++;if(ok)t.ok++}else topic='';
 if(ok)st.solved++;
 st.answeredLog.push({t:Date.now(),topic:topic,ok:!!ok,prompt:text(prompt,300)});
 st.answeredLog=st.answeredLog.slice(-50);
}
S.answer=function(q,ok,tries){
 S.get();q=q||{};
 var full=(D.by('difficulties',q.difficulty)||D.difficulties[0]).xp,xp=ok?(tries>1?Math.round(full/2):full):3;
 count(q.topic,ok,q.prompt);st.xp+=xp;syncTracks();achieve({});S.save();
 return{xp:xp};
};
/* Selamat dipanggil dua kali dengan log yang sama: kali kedua diabaikan. Gerbang yang dilangkau tidak dikira sebagai jawapan. */
S.gateLog=function(log){
 S.get();
 if(!Array.isArray(log)||counted.has(log))return;
 counted.add(log);
 log.forEach(function(g){if(g&&(g.ok||g.chosen!=null&&g.chosen!==''&&g.chosen!==-1))count(g.topic,!!g.ok,g.prompt)});
 achieve({});S.save();
};

/* ---------- ganjaran ---------- */
function achieve(f){
 var s=st,three=D.timeStages.filter(function(x){return s.modes.time.stars[x.id]===3}).length,comps=S.unlockedComponents();
 var hit={
  first_victory:s.races.won>0,ratio_rookie:s.solved>=10,perfect_gear:f.gear,
  full_setup:D.tracks.some(function(t){return comps.every(function(c){return s.tuned[t.id][c.id]})}),
  gate_runner:f.gates,speed_master:s.topKmh>=300,time_lord:three>=5,ratio_legend:s.modes.master.cleared};
 D.achievements.forEach(function(a){if(hit[a.id]&&!s.achievements[a.id]){s.achievements[a.id]=Date.now();pend.ach.push(a)}});
}
function award(xp,coins,score,flags){
 var before=pend.level,un=[];
 xp=Math.round(xp);coins=Math.round(coins);score=Math.round(score);
 st.xp+=xp;st.coins+=coins;st.score+=score;syncTracks();achieve(flags||{});
 var after=S.level();
 function add(type,list){list.forEach(function(x){if(x.level>before&&x.level<=after)un.push({type:type,name:x.name,id:x.id})})}
 add('track',D.tracks);add('component',D.components);add('car',D.cars);add('mode',[{name:'Ratio Master',id:'master',level:D.masterLevel}]);
 var r={xp:xp,coins:coins,score:score,levelBefore:before,levelAfter:after,unlocked:un,achievements:pend.ach};
 pend={level:after,ach:[]};S.save();
 return r;
}
function run(res){
 res=obj(res);S.get();S.gateLog(res.gateLog);
 st.topKmh=Math.max(st.topKmh,n(res.topKmh,600));
 var tot=n(res.gatesTotal,99);
 return{won:res.won===true,ok:Math.min(n(res.gatesOk,99),tot),tot:tot,time:n(res.timeMs),place:n(res.place,99)||99,left:typeof res.timeLeft==='number'&&isFinite(res.timeLeft)?res.timeLeft:0};
}
S.finishRace=function(o){
 var r=run(o.result),m=MULT[o.difficulty]||1,p=Math.min(r.place,5)-1,win=r.place===1;
 st.races.played++;st.modes.race.played++;
 if(win){st.races.won++;st.modes.race.won++}
 if(r.time&&D.by('tracks',o.track)&&!(st.races.best[o.track]<=r.time))st.races.best[o.track]=r.time;
 return award(([28,22,18,14,10][p]+r.ok*3)*m,([65,48,36,26,18][p]+r.ok*5)*(1+(m-1)*.6),([1000,700,500,300,200][p]+r.ok*150)*m,{gates:r.tot>0&&r.ok===r.tot});
};
S.finishStage=function(id,result){
 var r=run(result),s=D.by('timeStages',+id)||D.timeStages[0],m=MULT[s.difficulty],miss=r.tot-r.ok,old=st.modes.time.stars[s.id]||0;
 var stars=!r.won?0:r.left>=6&&miss===0?3:r.left>=3||miss<=1?2:1,fresh=Math.max(0,stars-old);
 if(fresh)st.modes.time.stars[s.id]=stars;
 var out=award((stars?14+r.ok*3:6+r.ok*2)*m,(stars?15:5)+r.ok*3+fresh*20,(stars*300+r.ok*150)*m,{});
 out.stars=stars;return out;
};
S.finishMaster=function(o){
 S.get();o=obj(o);
 var c=n(o.correct,8),win=c===8&&o.bossWon===true,first=win&&!st.modes.master.cleared;
 st.modes.master.best=Math.max(st.modes.master.best,c);
 if(win)st.modes.master.cleared=true;
 return award(c*8+(win?80:0)+(first?120:0),c*6+(win?100:0)+(first?300:0),c*250+(win?3000:0),{});
};
S.componentTested=function(trackId,c,ok,tries){
 S.get();
 var t=D.by('tracks',trackId),k=D.tracks.indexOf(t),i=tries>2?2:tries>1?1:0;
 if(!t||!D.by('components',c)||st.tuned[trackId][c])return award(0,0,0);
 st.modes.garage.tests++;
 if(!ok){S.save();return{xp:0,coins:0,score:0,levelBefore:pend.level,levelAfter:pend.level,unlocked:[],achievements:[]}}
 if(i===0)st.modes.garage.perfect++;
 st.tuned[trackId][c]=true;st.setups[trackId][c]=RR.Setup.target(t,c);st.solved++;
 return award([15,10,6][i]+k*3,[15,10,6][i]+k*3,[300,200,100][i],{gear:c==='gear'&&i===0});
};
})();
