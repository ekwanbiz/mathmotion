/* Enjin lumba, bahagian 1: fizik, AI dan peraturan. Tiada DOM, jadi boleh disimulasi dalam Node.
   21-race-art.js dan 21-race-view.js melukis, 22-race-run.js mengurus HUD, kawalan dan bunyi. */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{},U=RR.U;
var R=RR.Race=RR.Race||{},C=R._=R._||{};
var SEG=C.SEG=4;        /* panjang satu segmen jalan (m) */
var HW=C.HW=4.5;        /* separuh lebar jalan (m); x=-1..1 ialah tepi ke tepi */
var CM=C.CM=.075;       /* selekoh paling tajam (m per segmen kuasa dua) */
var DT=C.DT=1/60;
C.KMH=5.2;              /* m/s -> km/j pada meter laju */
C.LANES=[-2/3,0,2/3];

/* Semua angka imbangan di satu tempat */
var B=C.B={
 vBase:34.5,vStat:.145,      /* laju maksimum = vBase + top*vStat */
 aBase:8,aStat:.13,
 boostT:2,boostV:8,boostA:18,
 nitroStart:.3,nitroFill:.42,nitroV:6,nitroStat:6,nitroA:15,nitroT:2,nitroTS:1.1,
 wrongCut:.58,wrongT:1.5,
 bonus:3,penalty:2,
 /* purata laju kereta rujukan yang ditala penuh dengan semua gerbang betul, setiap trek */
 pace:{kl:46.2,langkawi:46.2,cameron:46.6,titiwangsa:48,sepang:50.3},
 spread:[.985,.945,.915,.885,.855],form:.05,
 diff:{rookie:.965,pro:.98,elite:.99},
 bossPace:.965,
 /* pesaing di depan memperlahankan kereta mengikut ketepatan gerbang pemain: nisbah betul sentiasa memberi peluang mengejar */
 ease:{rookie:.11,pro:.08,elite:.05}
};

function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
C.hash=hash;
function smooth(t){t=U.clamp(t,0,1);return t*t*(3-2*t)}
C.smooth=smooth;

/* Kedudukan gerbang: sekata, gerbang pertama selepas 7 s, terakhir jauh sebelum garisan penamat */
C.gatePositions=function(L,n,first){
 if(!n)return[];
 var a=Math.max(L*.125,first||0),b=L-Math.max(170,L*.075),out=[];
 for(var i=0;i<n;i++)out.push(n===1?(a+b)/2:a+(b-a)*i/(n-1));
 return out;
};

/* Bina geometri trek. Trek yang sama sentiasa menghasilkan jalan yang sama. */
C.buildTrack=function(track,L,gates,loop){
 var rng=U.rng(hash(track.id||'x')),n=Math.ceil((L+(loop?0:480))/SEG),i,j;
 var cv=new Float32Array(n),sl=new Float32Array(n),y=new Float32Array(n+1),tun=new Uint8Array(n);
 var dir=rng()<.5?-1:1;
 i=loop?0:22;
 while(i<n){
  var len=U.int(rng,16,38),amp=0,q=rng();
  if(q>.24){amp=(q>.62?.72+rng()*.28:.3+rng()*.3)*track.curve*CM*dir;if(rng()<.75)dir=-dir}
  for(j=0;j<len&&i+j<n;j++){var t=j/len;cv[i+j]=amp*smooth(Math.min(t,1-t)*3.4)}
  i+=len;
 }
 i=0;var sd=1;
 while(i<n){
  var l2=U.int(rng,14,30),s2=(rng()<.2?0:.035+rng()*.09)*track.hill*sd*SEG;sd=-sd;
  for(j=0;j<l2&&i+j<n;j++)sl[i+j]=s2*Math.sin(Math.PI*j/l2);
  i+=l2;
 }
 /* jalan lebih lurus dan rata menjelang gerbang supaya papan boleh dibaca */
 (gates||[]).concat(loop?[]:[L]).forEach(function(g){
  for(var k=Math.max(0,Math.floor((g-190)/SEG));k<Math.min(n,(g+24)/SEG);k++){
   var d=g-k*SEG,m=d<0?1-smooth(1+d/24)*.8:.2+.8*smooth((d-90)/100);
   cv[k]*=m;sl[k]*=Math.min(1,m+.1);
  }
 });
 for(i=0;i<n;i++)y[i+1]=y[i]+sl[i];
 if(loop)for(i=0;i<=n;i++)y[i]-=y[n]*i/n;
 if(track.theme==='tunnel'){
  /* laluan terbuka pendek di permulaan dan di antara dua terowong */
  for(i=0;i<n;i++){var m2=i*SEG;tun[i]=(m2>110&&!(m2>L*.44&&m2<L*.44+130)&&(loop||m2<L-60))?1:0}
  if(loop)tun[0]=0;
 }
 return{n:n,curve:cv,slope:sl,y:y,tunnel:tun,len:n*SEG,loop:!!loop,theme:track.theme,L:L};
};
C.yAt=function(T,z){
 var s=z/SEG,i=Math.floor(s),t=s-i;
 if(T.loop){i=((i%T.n)+T.n)%T.n}else if(i<0)return T.y[0];else if(i>=T.n)return T.y[T.n];
 return T.y[i]+(T.y[i+1]-T.y[i])*t;
};
C.seg=function(T,z){var i=Math.floor(z/SEG);return T.loop?((i%T.n)+T.n)%T.n:U.clamp(i,0,T.n-1)};
C.lane=function(x){return x<-1/3?0:x>1/3?2:1};

C.vmax=function(top){return B.vBase+B.vStat*top};

/* ---------- Simulasi ---------- */
C.create=function(o){
 var rng=U.rng(o.seed==null?(Math.random()*1e9)|0:o.seed);
 var mode=o.mode||'race',track=o.track,L=track.length,st=o.stats||(o.car&&o.car.stats)||{top:58,accel:60,grip:62,nitro:50};
 var attract=mode==='attract',time=mode==='time',boss=mode==='boss';
 var ns=st.nitro/100,grip=st.grip/100,vm=C.vmax(st.top),ac=B.aBase+B.aStat*st.accel;
 var gates=(o.gates||[]).slice(),launch=o.launch==null?.5:o.launch;
 var gz=C.gatePositions(L,gates.length,vm*7.4+launch*14);
 var T=C.buildTrack(track,L,gz,attract);
 var diff=B.diff[o.difficulty]||B.diff.rookie;
 var list=attract||(time&&!o.rivals)?[]:o.rivals&&o.rivals.length?o.rivals:time?[]:boss?[RR.Data.boss]:RR.Data.rivals.slice(0,4);
 if(boss)list=list.slice(0,1);
 var shapes=['wedge','gt','coupe','proto','hyper'];
 var S={
  T:T,L:L,mode:mode,t:attract?0:-5,phase:attract?'race':'count',time:0,bonus:0,limit:time?(o.timeLimit||60):0,timeLeft:time?(o.timeLimit||60):0,
  p:{z:0,x:0,pz:0,px:0,v:0,vx:0,steer:0,nitro:B.nitroStart,nitroOn:false,boostT:0,slowT:0,bumpT:0,off:false,brake:false,spin:0,crashT:0,skid:0},
  rivals:[],traffic:[],gates:gates.map(function(g,i){return{g:g,z:gz[i],done:false,res:0,chosen:-1}}),gi:0,
  gateLog:[],gatesOk:0,top:0,place:list.length+1,total:list.length+1,events:[],finished:false,timeout:false,vm:vm,wantV:0,
  minGap:1e9,lastGateT:0
 };
 var p=S.p,pace;
 /* Bos diukur atas kereta pemain sebelum ditala: talaan dan gerbang yang menentukan */
 if(boss&&o.car&&o.car.stats)pace=(C.vmax(Math.min(100,o.car.stats.top*1.22))*1.045)*B.bossPace;
 else pace=(B.pace[track.id]||46)*diff;
 var order=U.shuffle(rng,list.map(function(_,i){return i}));
 list.forEach(function(r,i){
  var k=order[i],f=boss?1:B.spread[Math.min(k,4)]+(rng()-.5)*B.form;
  S.rivals.push({name:r.name,color:r.color,accent:boss?'#ff8a1f':'#0c1530',shape:boss?'hyper':shapes[(i+(hash(r.name)%3))%5],
   z:boss?7:8+(list.length-1-k)*7,x:(boss?-.5:(k%2?-.5:.5)),pz:0,px:0,v:0,base:pace*f,tx:0,laneT:rng()*3,ph:rng()*6.28,fin:0,brake:false,hit:0});
 });
 S.rivals.forEach(function(r){r.tx=r.x;r.pz=r.z;r.px=r.x});
 p.x=p.px=attract?0:boss?.5:list.length?((list.length%2)?-.5:.5):0;
 if(attract){p.v=30;p.nitro=1;S.wantV=36}
 var trafficNext=attract?120:gates.length?(gz[0]*.32):200,trafficGap=-1;
 var trafficN={city:1,coast:1,hills:1,tunnel:2,circuit:time||attract?1:0}[track.theme];
 if(trafficN==null)trafficN=1;
 var auto={x:0,wob:rng()*6,miss:0};
 var ev=function(type,d){S.events.push(Object.assign({type:type},d||{}))};

 function spawnTraffic(){
  /* muncul di hujung pandangan, dan pasti dipintas sebelum gerbang seterusnya */
  if(attract){if(S.traffic.length<2&&p.z>trafficNext){addT(250+rng()*40);trafficNext=p.z+140+rng()*200}return}
  if(trafficGap===S.gi)return;
  var prev=S.gi?gz[S.gi-1]:0,next=S.gi<gz.length?gz[S.gi]:L;
  if(p.z<prev+12)return;
  trafficGap=S.gi;
  if(next-prev<230)return;
  for(var i=0;i<trafficN;i++)if(rng()<.85)addT(118+i*30+rng()*14,i);
 }
 var lastLane=1;
 function addT(d,i){
  var l;do{l=U.int(rng,0,2)}while(l===lastLane);lastLane=l;
  S.traffic.push({z:p.z+d,x:C.LANES[l]*.98,v:attract?14:11+rng()*3,kind:U.pick(rng,track.theme==='circuit'?['racer']:['van','lorry','sedan']),pz:p.z+d,px:C.LANES[l]*.98,hit:0});
 }

 /* Pemandu automatik: untuk ujian imbangan, skrin Home dan pusingan kemenangan */
 S.pilot=function(how){
  var inp={steer:0,brake:false,nitro:false},g=S.gates[S.gi],c=T.curve[C.seg(T,p.z+18)]/CM;
  var tx=U.clamp(auto.x-c*.25,-.8,.8),lead=1e9;
  auto.wob+=DT;
  if(g)lead=(g.z-p.z)/Math.max(12,p.v);
  if(how==='manusia'){/* murid biasa: berfikir 2.5 s, terus ke lorong, tidak mengelak kereta lain */
   inp.target=g&&S.time-S.lastGateT>2.5?C.LANES[g.g.correct]:auto.x;
   if(g&&lead<.05)auto.x=C.LANES[g.g.correct];
   inp.nitro=p.nitroOn?p.nitro>.3:p.nitro>.8;return inp;
  }
  if(g&&lead<2.8&&how){
   if(how==='right')tx=C.LANES[g.g.correct];
   else if(how==='wrong')tx=C.LANES[(g.g.correct+1+(S.gi%2))%3];
   else if(how==='skip'&&lead<1.5)tx=p.x>=0?1.12:-1.12;
   tx+=Math.sin(auto.wob*1.7)*.05;
  }
  if(!g||lead>.9){
   var obs=S.traffic.concat(S.rivals),k,near=null,nd=1e9;
   for(k=0;k<obs.length;k++){
    var ob=obs[k],d=ob.z-p.z,cl=p.v-ob.v;
    if(d>1&&d<nd&&d<Math.max(16,cl*1.7)&&Math.abs(ob.x-tx)<.5){near=ob;nd=d}
   }
   if(near){
    var a1=near.x-.62,a2=near.x+.62,ok1=a1>-1,ok2=a2<1;
    tx=!ok2||(ok1&&Math.abs(a1-p.x)<Math.abs(a2-p.x))?a1:a2;
    if(lead>4)auto.x=U.clamp(tx,-.7,.7);
   }
  }
  if(lead<.05)auto.x=U.clamp(p.x,-.66,.66);
  inp.target=tx;
  inp.nitro=!attract&&(p.nitroOn?p.nitro>.02:p.nitro>.42)&&Math.abs(c)<.7&&p.slowT<=0&&p.boostT<=0;
  return inp;
 };

 function passGate(g){
  var x=p.px+(p.x-p.px)*U.clamp((g.z-p.pz)/Math.max(.001,p.z-p.pz),0,1),skip=Math.abs(x)>1.03,ln=C.lane(x),ok=!skip&&ln===g.g.correct;
  g.done=true;g.res=ok?1:skip?2:-1;g.chosen=skip?-1:ln;S.gi++;
  S.minGap=Math.min(S.minGap,S.time-S.lastGateT);S.lastGateT=S.time;
  S.gateLog.push({prompt:g.g.prompt,topic:g.g.topic,chosen:skip?null:g.g.options[ln],answer:g.g.options[g.g.correct],ok:ok,explain:g.g.explain||''});
  if(ok){S.gatesOk++;p.boostT=B.boostT;p.slowT=0;p.v+=3;p.nitro=Math.min(1,p.nitro+B.nitroFill);if(time)S.bonus+=B.bonus}
  else if(!skip){p.v*=B.wrongCut;p.slowT=B.wrongT;p.boostT=0;p.nitroOn=false;if(time)S.bonus-=B.penalty}
  ev('gate',{ok:ok,skip:skip,lane:ln,gate:g.g,index:S.gi-1});
 }

 function stepPlayer(dt,inp,free){
  var si=C.seg(T,p.z),c=T.curve[si]/CM,vf=p.v/45;
  p.pz=p.z;p.px=p.x;
  var steer=inp.steer||0;
  if(inp.target!=null){
   var comp=c*vf*vf*(1.25-grip)*.9/1.95;
   steer=U.clamp((inp.target-p.x)*3.4-p.vx*.35+comp,-1,1);
  }
  p.steer+=(steer-p.steer)*Math.min(1,dt*11);
  var auth=Math.min(1,p.v/14)*(1.55+grip*.6);
  /* bila tangan dilepaskan, kereta dibantu supaya tidak terus hanyut semasa pemain membaca soalan */
  p.vx=p.steer*auth-c*vf*vf*(1.25-grip)*.9*(steer?1:.4);
  p.x+=p.vx*dt;
  p.skid=Math.abs(p.steer)*Math.abs(c)*vf>.45?1:0;
  var lim=T.tunnel[si]?1.17:1.55;
  if(Math.abs(p.x)>lim){p.x=lim*Math.sign(p.x);if(T.tunnel[si]&&p.bumpT<=0&&p.v>14){p.v*=.86;p.bumpT=.5;ev('bump',{hard:.7,wall:Math.sign(p.x)})}}
  p.off=Math.abs(p.x)>1.05;
  var vt=vm*(1-Math.abs(c)*.17*(1.2-grip)),a=ac;
  if(attract){vt=S.wantV;a=16}
  if(p.boostT>0){p.boostT-=dt;vt+=B.boostV;a+=B.boostA}
  if(!attract){
   var can=inp.nitro&&p.nitro>0&&!p.off&&p.slowT<=0&&!inp.brake;
   if(can&&!p.nitroOn&&p.nitro<.05)can=false;
   if(can&&!p.nitroOn)ev('nitro');
   p.nitroOn=!!can;
   if(can){p.nitro=Math.max(0,p.nitro-dt/(B.nitroT+B.nitroTS*ns));vt+=B.nitroV+B.nitroStat*ns;a+=B.nitroA}
  }
  if(!attract&&S.time<2.6)a*=.42+.22*S.time; /* pecutan dari garisan mula dibina perlahan-lahan */
  if(p.slowT>0){p.slowT-=dt;vt*=.62}
  if(p.off)vt*=.58;
  if(p.crashT>0){p.crashT-=dt;vt=2;p.v-=p.v*2.6*dt}
  if(free!=null)vt=free;
  p.brake=!!inp.brake||(free!=null&&free<p.v-1);
  if(inp.brake)p.v=Math.max(0,p.v-30*dt);
  else if(p.v<vt)p.v=Math.min(vt,p.v+a*Math.max(.04,1-Math.pow(p.v/vt,2.4))*dt);
  else p.v=Math.max(vt,p.v-(p.off?26:p.slowT>0?22:9)*dt);
  p.z+=p.v*dt;
  if(p.bumpT>0)p.bumpT-=dt;
 }

 function collide(){
  var all=S.rivals.concat(S.traffic),i;
  for(i=0;i<all.length;i++){
   var r=all[i],dz=r.z-p.z,dx=r.x-p.x,len=r.kind==='lorry'?6:4.3;
   if(r.hit>0)r.hit-=DT;
   if(Math.abs(dz)<len&&Math.abs(dx)<.42){
    var side=dx===0?1:Math.sign(dx);
    if(dz>len*.45&&p.v>r.v){
     var dv=p.v-r.v;
     var push=!r.kind&&(p.boostT>0||p.nitroOn);/* semasa pecutan, pesaing ditolak ke tepi dan pecutan tidak hilang */
     if(push){p.v=Math.max(r.v,p.v*.985);r.x+=side*.09}
     else{p.v=Math.max(6,r.v*(r.kind?.85:.95));p.boostT=0;r.x+=side*.05}
     if(!r.kind){r.tx=U.clamp(r.x+side*.66,-.9,.9);r.laneT=1.4}/* beri laluan, supaya pemain tidak tersekat di belakang */
     r.v+=Math.min(4,dv*.3);p.z=Math.min(p.z,r.z-len);
     p.x-=side*.04;
     if(p.bumpT<=0){p.bumpT=.6;ev('bump',{hard:U.clamp(dv/22,.25,1),wall:0})}
    }else if(dz<-len*.45){r.v=Math.min(r.v,p.v*.95);r.z=Math.min(r.z,p.z-len)}
    else{p.x-=side*.022;r.x+=side*.022;if(p.bumpT<=0){p.bumpT=.4;p.v*=.96;ev('bump',{hard:.3,wall:0})}}
   }
  }
 }

 function stepRivals(dt){
  S.rivals.forEach(function(r,i){
   r.pz=r.z;r.px=r.x;
   var c=T.curve[C.seg(T,r.z)]/CM,gap=p.z-r.z;
   /* getah: perlahan sedikit bila jauh di depan, laju sedikit bila jauh di belakang */
   var band=1+(gap>0?Math.min(1,gap/160)*.035:-Math.min(1,-gap/90)*(.03+(boss?0:(B.ease[o.difficulty]||.08)*(S.gi?S.gatesOk/S.gi:0))));
   var vt=r.base*band*(1-Math.abs(c)*.06)*(1+.022*Math.sin(S.time*.45+r.ph));
   if(r.fin)vt*=.75;
   if(S.finished)vt=r.base*.8;
   r.brake=r.v>vt+1.2;
   r.laneT-=dt;
   if(r.laneT<=0){r.laneT=2.5+rng()*4;r.tx=C.LANES[U.int(rng,0,2)]+(rng()-.5)*.16}
   var obs=S.rivals.concat(S.traffic,[p]);
   for(var k=0;k<obs.length;k++){
    var q=obs[k];if(q===r)continue;
    var d=q.z-r.z;
    if(d>0&&d<Math.max(11,(r.v-q.v)*1.6)&&Math.abs(q.x-r.tx)<.45){
     r.tx=q.x>0?q.x-.66:q.x+.66;r.laneT=1.4;
     if(d<6&&Math.abs(q.x-r.x)<.42)vt=Math.min(vt,q.v);
    }
    if(q!==p&&!q.kind&&Math.abs(d)<4.4&&Math.abs(q.x-r.x)<.42)r.x+=(r.x>=q.x?1:-1)*.012;
   }
   r.x+=U.clamp((r.tx-r.x)*2.2,-1.1,1.1)*dt*Math.min(1,r.v/15);
   r.x=U.clamp(r.x,-.9,.9);
   var a=r.v<vt?((boss?20:17)*(S.time<2.6?.5+.19*S.time:1)*Math.max(.05,1-Math.pow(r.v/vt,2.2))):-14;
   r.v=a>0?Math.min(vt,r.v+a*dt):Math.max(vt,r.v+a*dt);
   r.z+=r.v*dt;
   if(!r.fin&&r.z>=L)r.fin=S.time;
  });
 }

 function rank(){var n=1;S.rivals.forEach(function(r){if(r.fin||r.z>p.z)n++});return n}

 S.end=function(timeout){
  S.finished=true;S.timeout=!!timeout;S.phase='finish';S.finT=0;
  if(time){if(timeout)S.timeLeft=0;S.place=rank();S.won=!timeout}
  else S.won=!timeout&&S.place===1;
  if(timeout&&!time)S.place=S.total;
  S.timeMs=Math.round(S.time*1000);
  ev('finish',{won:S.won});
 };

 S.step=function(inp){
  var dt=DT;inp=inp||{};
  var t0=S.t;S.t+=dt;
  if(S.phase==='count'){
   for(var k=3;k>0;k--)if(t0<-k&&S.t>=-k)ev('beep',{n:k});
   if(S.t>=0){
    S.phase='race';ev('go',{launch:launch});
    p.v=1+launch*9;p.boostT=launch>.5?launch*1.1:0;
    if(launch<.35)p.slowT=.7-launch;
   }
   return;
  }
  if(attract){
   stepPlayer(dt,Object.assign(S.pilot(null),{nitro:false}));spawnTraffic();
   S.traffic.forEach(function(q){q.pz=q.z;q.px=q.x;q.z+=q.v*dt});
   S.traffic=S.traffic.filter(function(q){return q.z>p.z-20});
   if(p.crashT<=0)collide();
   return;
  }
  if(S.phase==='race'){
   S.time+=dt;
   stepPlayer(dt,inp);stepRivals(dt);spawnTraffic();
   S.traffic.forEach(function(q){q.pz=q.z;q.px=q.x;q.z+=q.v*dt});
   collide();
   S.traffic=S.traffic.filter(function(q){return q.z>p.z-20});
   S.top=Math.max(S.top,p.v);
   var g=S.gates[S.gi];if(g&&p.z>=g.z)passGate(g);
   var pl=rank();if(pl!==S.place){if(S.time>2)ev('place',{from:S.place,to:pl});S.place=pl}
   if(time)S.timeLeft=S.limit+S.bonus-S.time;
   if(p.z>=L){
    S.time-=(p.z-L)/Math.max(1,p.v);
    var n=1;S.rivals.forEach(function(r){if(r.fin&&r.fin<=S.time)n++});S.place=n;
    if(time)S.timeLeft=Math.max(0,S.limit+S.bonus-S.time);
    S.end(false);
   }else if(time&&S.timeLeft<=0)S.end(true);
   else if(S.time>150)S.end(true);
  }else{
   S.finT+=dt;
   var free=S.won?Math.max(20,p.v-6*dt):S.timeout?Math.max(0,p.v-26*dt):Math.max(3,p.v-20*dt);
   p.nitroOn=false;
   stepPlayer(dt,{target:S.won?0:p.x*.98,nitro:false},free);
   stepRivals(dt);
   S.traffic.forEach(function(q){q.pz=q.z;q.px=q.x;q.z+=q.v*dt});
  }
 };
 S.result=function(){
  return{place:S.place,total:S.total,timeMs:S.timeMs||0,topKmh:Math.round(S.top*C.KMH),gatesOk:S.gatesOk,gatesTotal:S.gates.length,
   gateLog:S.gateLog.slice(),won:!!S.won,timeLeft:time?Math.max(0,Math.round(S.timeLeft*10)/10):0};
 };
 return S;
};

/* Perlumbaan tanpa skrin dengan fizik yang sama. autopilot lalai: 'right' */
R.simulate=function(o){
 var S=C.create(o),how=o.autopilot||'right',guard=60*200;
 while(!S.finished&&guard-->0)S.step(S.pilot(how));
 var r=S.result();r.minGap=S.minGap;r.bumps=S.events.filter(function(e){return e.type==='bump'}).length;
 return r;
};
})();
