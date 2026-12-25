/* Enjin lumba, bahagian 3: paparan pseudo-3D di atas kanvas. Tiada peraturan permainan di sini. */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{},U=RR.U,C=RR.Race._,A=C.A;
var SEG=C.SEG,HW=C.HW,DRAW=78,TAU=Math.PI*2;
var FONT='"Barlow Condensed","Arial Narrow",sans-serif';

C.view=function(canvas,S,opt){
 var x=canvas.getContext('2d',{alpha:false}),T=S.T,theme=T.theme,P=A.THEMES[theme]||A.THEMES.city,p=S.p;
 if(!A.THEMES[theme])theme='city';
 var calm=!!opt.calm,attract=S.mode==='attract';
 var spr=A.sprites(theme),dress=A.dress(T,theme,S.gates.map(function(g){return g.z}).concat(attract?[]:[S.L]));
 var car=A.carSet(opt.car.shape,opt.car.color,opt.car.accent,2),riv=S.rivals.map(function(r){return A.carSet(r.shape,r.color,r.accent,1.3)}),veh={};
 var W=0,H=0,dpr=1,q=1,F=300,CAMH=3,CARY=0,HOR=0,sky=null,vigC=null,portrait=true;
 var V={boost:0,shake:0,shx:0,shy:0,yaw:0,roll:0,sky:0,hor:0,flash:0,flashC:'#fff',win:0,lose:0,t:0,cx:0,cvx:0,pulse:0,spin:0,skyT:0};
 var X=new Float64Array(DRAW+2),Y=new Float64Array(DRAW+2),Z=new Float64Array(DRAW+2),K=new Float64Array(DRAW+2);
 var pools=[],parts=[],lines=[],labels={},boards={},i;
 for(i=0;i<46;i++)lines.push({a:Math.random()*TAU,r:3+Math.random()*9,z:Math.random()*90});

 /* warna mengikut jarak: [segmen][selang] supaya kabut tidak perlu alpha */
 var tab={};
 function shades(name,col){var o=[];for(var n=0;n<=DRAW;n++){var f=Math.pow(n/DRAW,1.7)*P.dens;o.push(A.mix(col,P.fog,Math.min(1,f)))}tab[name]=o}
 ['g1','g2','r1','r2','k1','k2','line','rail','rail2'].forEach(function(k){shades(k,P[k])});
 if(P.sea1){shades('sea1',P.sea1);shades('sea2',P.sea2);shades('sea3','#ffb98a')}
 shades('cy','#21e0ff');shades('bl','#2f6bff');
 if(theme==='tunnel'){shades('w1','#3a4055');shades('w2','#343a4e');shades('c1','#262b3a');shades('c2','#222736');shades('lamp','#ffd08a');shades('band','#b8772e')}

 /* cahaya siap lukis */
 function glowS(col,a){var c=A.canvas(128,128),g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,A.rgba(col,a));r.addColorStop(.35,A.rgba(col,a*.35));r.addColorStop(1,A.rgba(col,0));g.fillStyle=r;g.fillRect(0,0,128,128);return c}
 var G={lamp:glowS(P.lampC,.6),head:glowS('#dfeaff',.55),red:glowS('#ff3b4e',.7),flame:glowS('#ff8a1f',.95),blue:glowS('#6fd6ff',.95),cy:glowS('#21e0ff',.7),good:glowS('#3fe08f',.7),bad:glowS('#ff5470',.7),smoke:glowS('#aab6d6',.5),shadow:glowS('#01030a',.95)};

 function resize(w,h,dp){
  W=Math.max(1,w);H=Math.max(1,h);dpr=Math.min(2,dp||1)*q;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
  portrait=W<H*1.05;V.cx=W/2;
  if(portrait){F=Math.min(W*.95,H*.72);CAMH=attract?2.1:3;CARY=H*(attract?.86:.735)}
  else{F=Math.min(W*.62,H*1.02);CAMH=attract?1.9:2.3;CARY=H*.9}
  HOR=CARY-CAMH*F/(attract?4.5:5.6);
  sky=A.sky(theme,W,H,HOR+14,dpr);boards={};
  var c=A.canvas(W/4,H/4),g=c.getContext('2d'),r=g.createRadialGradient(W/8,H*.13,Math.min(W,H)*.1,W/8,H*.13,Math.max(W,H)*.17);
  r.addColorStop(0,'rgba(3,6,16,0)');r.addColorStop(1,'rgba(3,6,16,.62)');g.fillStyle=r;g.fillRect(0,0,c.width,c.height);vigC=c;
 }

 function quad(x1,y1,w1,x2,y2,w2,col){x.fillStyle=col;x.beginPath();x.moveTo(x1-w1,y1);x.lineTo(x1+w1,y1);x.lineTo(x2+w2,y2);x.lineTo(x2-w2,y2);x.fill()}
 function q4(a,b,c,d,e,f,g,h,col){x.fillStyle=col;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(e,f);x.lineTo(g,h);x.fill()}
 function add(img,cx,cy,w,h,a){x.globalCompositeOperation='lighter';x.globalAlpha=a==null?1:a;x.drawImage(img,cx-w/2,cy-h/2,w,h);x.globalAlpha=1;x.globalCompositeOperation='source-over'}

 /* papan pilihan gerbang: 4 keadaan */
 function board(i,k,st){
  var key=i+'_'+k+st;if(boards[key])return boards[key];
  var w=300,h=150,c=A.canvas(w,h),g=c.getContext('2d'),t=S.gates[i].g.options[k],sk=26;
  var col={n:['#0b1738','#5b8cff','#ffffff'],s:['#21e0ff','#dffaff','#00202a'],g:['#3fe08f','#e2fff0','#00240f'],b:['#ff5470','#ffe0e6','#2a0009']}[st];
  g.beginPath();g.moveTo(sk+6,7);g.lineTo(w-6,7);g.lineTo(w-sk-6,h-7);g.lineTo(6,h-7);g.closePath();
  g.fillStyle=col[0];g.globalAlpha=st==='n'?.94:1;g.fill();g.globalAlpha=1;g.lineWidth=7;g.strokeStyle=col[1];g.stroke();
  g.fillStyle=col[2];g.textAlign='center';g.textBaseline='middle';
  var f=96;do{g.font='800 '+f+'px '+FONT;f-=4}while(g.measureText(t).width>w-sk*2-22&&f>30);
  g.fillText(t,w/2,h/2+5);
  return boards[key]=c;
 }
 function label(t){
  if(labels[t])return labels[t];
  var c=A.canvas(10,10),g=c.getContext('2d'),f='600 32px '+FONT;g.font=f;var w=g.measureText(t).width+28;c.width=w;c.height=44;g=c.getContext('2d');
  g.fillStyle='rgba(7,13,31,.8)';g.beginPath();g.moveTo(10,0);g.lineTo(w,0);g.lineTo(w-10,44);g.lineTo(0,44);g.fill();g.font=f;g.fillStyle='#eef4ff';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,23);
  return labels[t]=c;
 }

 function emit(o){if(parts.length<170)parts.push(o)}
 function smoke(cx,cy,n,sp,col){for(var k=0;k<n;k++)emit({k:col||'smoke',x:cx+(Math.random()-.5)*20,y:cy,vx:(Math.random()-.5)*sp,vy:-20-Math.random()*50,r:12+Math.random()*16,gr:70,life:.9,t:0,a:.55})}
 function sparks(cx,cy,n,dir){for(var k=0;k<n;k++)emit({k:'spark',x:cx,y:cy,vx:(dir||0)*160+(Math.random()-.5)*420,vy:-80-Math.random()*260,life:.55,t:0,c:Math.random()<.5?'#ffd98a':'#ff8a1f'})}
 var fx={
  boost:function(){V.pulse=1},
  shake:function(a){if(!calm)V.shake=Math.max(V.shake,a)},
  gate:function(e){
   V.flash=e.ok?.5:.6;V.flashC=e.ok?'#3fe08f':'#ff5470';
   if(e.ok){V.pulse=1;for(var k=0;k<(calm?6:26);k++)emit({k:'spark',x:V.cx+(Math.random()-.5)*W*.5,y:CARY-40-Math.random()*90,vx:(Math.random()-.5)*620,vy:-160-Math.random()*320,life:.7,t:0,c:k%3?'#3fe08f':'#dffaff'})}
   else if(!e.skip){fx.shake(.8);smoke(V.cx,CARY-20,10,160);sparks(V.cx,CARY-30,12)}
  },
  bump:function(e){fx.shake(.35+e.hard*.75);sparks(V.cx+(e.wall||0)*F*.17,CARY-24,8+e.hard*10,-(e.wall||0))},
  crash:function(){fx.shake(1.5);V.spin=1;smoke(V.cx,CARY-20,20,320);sparks(V.cx,CARY-30,26);V.flash=.6;V.flashC='#ff5470'},
  confetti:function(){var cs=['#21e0ff','#ff8a1f','#2f6bff','#f4f7ff','#ffd23f'];for(var k=0;k<(calm?0:110);k++)emit({k:'conf',x:(k%2?1:0)*W+(k%2?-1:1)*Math.random()*20,y:H*.62,vx:(k%2?-1:1)*(80+Math.random()*W*.95),vy:-H*(.55+Math.random()*.85),life:3.2,t:-Math.random()*.7,c:cs[k%5],s:5+Math.random()*7,ph:Math.random()*6})}
 };

 /* keadaan visual bergerak pada langkah tetap yang sama dengan fizik */
 function update(dt){
  V.t+=dt;var on=(p.nitroOn?1:0)||(p.boostT>0?.75:0);
  V.boost+=(on-V.boost)*Math.min(1,dt*(on>V.boost?7:2.6));
  V.pulse=Math.max(0,V.pulse-dt*1.8);V.flash=Math.max(0,V.flash-dt*1.9);V.spin=Math.max(0,V.spin-dt*.9);
  V.shake=Math.max(0,V.shake-dt*2.1);
  var amp=calm?0:V.shake*V.shake*13+V.boost*1.1+(p.off&&p.v>8?2.6:0);
  V.shx=(Math.random()-.5)*2*amp;V.shy=(Math.random()-.5)*2*amp;
  var c=T.curve[C.seg(T,p.z+10)]/C.CM;
  V.yaw+=((p.steer*.75+c*.35*Math.min(1,p.v/30))-V.yaw)*Math.min(1,dt*9);
  V.sky+=c*p.v*dt*1.15;
  var sl=(C.yAt(T,p.z+26)-C.yAt(T,p.z))/26;V.hor+=(sl-V.hor)*Math.min(1,dt*4);
  if(S.finished){if(S.won)V.win=Math.min(1,V.win+dt*.9);else V.lose=Math.min(1,V.lose+dt*.8)}
  var sp=p.v*1.5*dt*(1+V.boost*.9);
  lines.forEach(function(l){l.z-=sp;if(l.z<1.5){l.z=80+Math.random()*14;l.a=Math.random()*TAU;l.r=3+Math.random()*9}});
  /* asap */
  if(!attract||p.crashT>0){
   if(p.slowT>0||p.crashT>0||(S.finished&&!S.won)){if(Math.random()<.4)smoke(V.cx+(Math.random()-.5)*60,CARY-26,1,60)}
   else if((p.skid||(p.brake&&p.v>12))&&Math.random()<.35)smoke(V.cx+(Math.random()<.5?-1:1)*F*.13,CARY-4,1,40);
   if(p.off&&p.v>10&&Math.random()<.5)emit({k:'spark',x:V.cx+(Math.random()-.5)*F*.3,y:CARY-4,vx:(Math.random()-.5)*240,vy:-60-Math.random()*150,life:.4,t:0,c:tab.g1[0]})
  }
  for(var k=parts.length-1;k>=0;k--){var a=parts[k];a.t+=dt;if(a.t>a.life){parts.splice(k,1);continue}if(a.t<0)continue;a.x+=a.vx*dt;a.y+=a.vy*dt;if(a.k==='spark')a.vy+=620*dt;else if(a.k==='conf'){a.vx*=1-1.5*dt;a.vy=a.vy*(1-1.4*dt)+430*dt}else{a.r+=a.gr*dt}}
 }

 function sceneryAt(si,n,X1,Y1,K1){
  var L=dress[si];if(!L)return;
  var fade=n>DRAW-14?(DRAW-n)/14:1;
  for(var i=0;i<L.length;i++){
   var o=L[i],s=spr[o.s];if(!s)continue;
   var w=s.w*K1,h=s.h*K1,cx=X1+o.x*K1,cy=Y1-o.y*K1;
   if(cx+w/2<-10||cx-w/2>W+10||h<1.5)continue;
   x.globalAlpha=fade;
   if(o.f){x.save();x.translate(cx,0);x.scale(-1,1);x.drawImage(s.img,-w/2,cy-h,w,h+.5);x.restore()}
   else x.drawImage(s.img,cx-w/2,cy-h,w,h+.5);
   x.globalAlpha=1;
   /* kolam cahaya lampu dan pantulan di jalan */
   if(o.s==='lamp'&&n<44&&n>0){var lx=X1+(o.f?1:-1)*3.2*K1;pools.push([lx,Y1,6.4*K1,1.5*K1,.55*P.night+.1]);if(theme==='city')pools.push([lx,Y1+1.6*K1,.9*K1,4.4*K1,.4])}
  }
 }
 function carAt(set,cx,cy,k,yaw,brake,al){
  var B=A.CAR,u=k/100;x.globalAlpha=(al==null?1:al);
  x.drawImage(G.shadow,cx-1.45*k,cy-.2*k,2.9*k,.42*k);
  x.drawImage(set(yaw,brake),cx-B.cx*u,cy-B.cy*u,B.w*u,B.h*u);x.globalAlpha=1;
 }
 function gateAt(g,gi,X1,Y1,K1,z){
  var cur=p.x,sel=C.lane(U.clamp(cur,-1,1)),near=gi===S.gi||(g.done&&V.t>0),k,w=HW*K1;
  /* struktur sebenar */
  var ph=5.3*K1,st=g.res;
  x.fillStyle='#1b2a57';x.fillRect(X1-w*1.13,Y1-ph,w*.07,ph);x.fillRect(X1+w*1.06,Y1-ph,w*.07,ph);
  x.fillStyle='#2f6bff';x.fillRect(X1-w*1.13,Y1-ph,w*.02,ph);x.fillRect(X1+w*1.11,Y1-ph,w*.02,ph);
  x.fillStyle='#14204a';x.fillRect(X1-w*1.13,Y1-ph,w*2.26,.5*K1);x.fillStyle='#2f6bff';x.fillRect(X1-w*1.13,Y1-ph+.42*K1,w*2.26,.1*K1);
  /* tirai cahaya setiap lorong */
  for(k=0;k<3;k++){
   var cx=X1+C.LANES[k]*w,lw=w*.3,on=near&&k===sel,col=st&&k===g.g.correct?'63,224,143':st&&k===g.chosen?'255,84,112':on?'33,224,255':'91,140,255';
   x.fillStyle='rgba('+col+','+(on||st?.24:.1)+')';x.fillRect(cx-lw,Y1-3.6*K1,lw*2,3.6*K1);
   x.fillStyle='rgba('+col+',.95)';x.fillRect(cx-lw,Y1-.12*K1,lw*2,.14*K1);
   x.fillStyle='rgba('+col+',.5)';x.fillRect(cx-lw,Y1-3.6*K1,Math.max(1,.05*K1),3.6*K1);x.fillRect(cx+lw,Y1-3.6*K1,Math.max(1,.05*K1),3.6*K1);
  }
  g._d={X:X1,Y:Y1,K:K1,z:z,sel:sel,near:near};
 }
 /* papan jawapan dilukis selepas dunia supaya sentiasa boleh dibaca, membesar bila semakin hampir */
 function gateBoards(g,gi){
  var d=g._d;if(!d)return;g._d=null;
  if(gi!==S.gi&&!g.done)return;
  var base=Math.min(W,H*1.1),bw=Math.max(2.75*d.K,base*.195*Math.pow(170/Math.max(8,d.z),.27)),big=bw/2.75,a=U.clamp((205-d.z)/22,0,1);
  if(a<=0)return;
  var gap=big*3,mid=U.clamp(d.X,gap*1.38,W-gap*1.38);if(gap*2.76>W||d.z<14)mid+=(d.X-mid)*(gap*2.76>W?1:U.clamp((14-d.z)/6,0,1));
  var lift=2.55+U.clamp((30-d.z)/24,0,1)*1.75,k,cx,bh=bw*.5,cy=d.Y-lift*big;
  if(d.z>12)cy=Math.max(cy,(opt.top||0)+bh*.54+4);
  x.globalAlpha=a;
  for(k=0;k<3;k++){
   cx=mid+(k-1)*gap;var gx=d.X+C.LANES[k]*HW*d.K,on=k===d.sel&&!g.done;
   if(d.z>16){x.strokeStyle=on?'rgba(33,224,255,.85)':'rgba(120,160,255,.35)';x.lineWidth=on?2.5:1.3;x.beginPath();x.moveTo(cx,cy+bh/2);x.lineTo(gx,d.Y-3.6*d.K);x.lineTo(gx,d.Y);x.stroke()}
  }
  for(k=0;k<3;k++){
   cx=mid+(k-1)*gap;
   var s=g.done?(k===g.g.correct?'g':k===g.chosen?'b':'n'):k===d.sel?'s':'n',e=s==='s'?1.07:1;
   x.drawImage(board(gi,k,s),cx-bw*e/2,cy-bh*e/2,bw*e,bh*e);
  }
  x.globalAlpha=1;
 }
 function finishAt(X1,Y1,K1){
  var w=HW*K1,h=6.4*K1,b=1.5*K1,n=18,s=w*2.4/n,i;
  x.fillStyle='#e9eefc';x.fillRect(X1-w*1.24,Y1-h,.35*K1,h);x.fillRect(X1+w*1.24-.35*K1,Y1-h,.35*K1,h);
  x.fillStyle='#0a1024';x.fillRect(X1-w*1.2,Y1-h-b*.95,w*2.4,b*.95);
  x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';if(K1>2){x.font='800 '+(b*.72)+'px '+FONT;x.fillText('PENAMAT',X1,Y1-h-b*.45)}
  for(i=0;i<n;i++)for(var j=0;j<3;j++){x.fillStyle=(i+j)%2?'#0a0d18':'#f4f7ff';x.fillRect(X1-w*1.2+i*s,Y1-h+j*b*.28,s+.6,b*.28+.6)}
  /* tapak berkotak di jalan */
  for(i=0;i<12;i++){x.fillStyle=i%2?'#0a0d18':'#f4f7ff';x.fillRect(X1-w+i*w/6,Y1-.16*K1,w/6+.5,.22*K1)}
 }

 function draw(al){
  var pz=p.pz+(p.z-p.pz)*al,px=p.px+(p.x-p.px)*al,sm=C.smooth;
  if(p.z-p.pz>5||p.z<p.pz){pz=p.z;px=p.x}
  var b=calm?V.boost*.3:V.boost,win=sm(V.win),f=F*(1-.17*b-.05*Math.min(1,p.v/60))*(1+.32*win),D=(attract?4.5:5.6)+.55*b-1*win-(S.phase==='count'&&!attract?-sm(-S.t-1.6)*2.6:0),ch=CAMH*(1-.42*win);
  var hor=HOR+V.hor*f*.55+(CARY-(HOR+CAMH*F/(attract?4.5:5.6)))+win*H*.06+V.shy;
  /* kereta kekal pada CARY: laraskan ufuk */
  var carY=hor+ch*f/D;if(!win&&S.phase!=='count')hor+=(CARY-carY)*.75;carY=hor+ch*f/D;
  var cz=pz-D,base=Math.floor(cz/SEG),pc=cz/SEG-base,py=C.yAt(T,pz),cy=py+ch,camx=px*HW*.8,N=T.n,n,si;
  var ox=0,dx=-T.curve[C.seg(T,cz)]*pc;
  for(n=0;n<=DRAW;n++){
   var z=(n-pc)*SEG,zz=Math.max(.9,z),k=f/zz;
   si=T.loop?(((base+n)%N)+N)%N:base+n;
   var yy=T.loop?T.y[si]:C.yAt(T,Math.max(0,si*SEG));
   Z[n]=z;K[n]=k;X[n]=W/2+V.shx+(ox-camx)*k;Y[n]=Math.round((hor+(cy-yy)*k)*dpr)/dpr;
   ox+=dx;dx+=T.loop?T.curve[si]:T.curve[U.clamp(si,0,N-1)];
  }
  x.setTransform(dpr,0,0,dpr,0,0);
  /* langit */
  var hy=Math.min(H,Math.max(20,hor+4)),sh=sky.H;
  x.drawImage(sky.back,0,hy-(HOR+14),W,sh);if(hy-(HOR+14)>0){x.fillStyle=P.sky[0][1];x.fillRect(0,0,W,hy-(HOR+14)+1)}
  sky.layers.forEach(function(l){var o=((-V.sky*l.f*6)%l.w-l.w)%l.w;for(var a=o;a<W;a+=l.w)if(a+l.w>0)x.drawImage(l.img,a,hy-l.h+1,l.w,l.h)});
  x.fillStyle=P.fog;x.fillRect(0,hy,W,H-hy);

  /* objek bergerak, disusun ikut jarak */
  var ob=[];
  function car1(r,kind,i){var rz=r.pz+(r.z-r.pz)*al-cz;if(rz>1.2&&rz<DRAW*SEG-SEG)ob.push({z:rz,x:r.px+(r.x-r.px)*al,r:r,k:kind,i:i})}
  S.rivals.forEach(function(r,i){car1(r,1,i)});S.traffic.forEach(function(r){car1(r,2)});
  S.gates.forEach(function(g,i){var gz=g.z-cz;if(gz>.9&&gz<DRAW*SEG-SEG)ob.push({z:gz,k:3,g:g,i:i})});
  if(!attract){var fz=S.L-cz;if(fz>.9&&fz<DRAW*SEG-SEG)ob.push({z:fz,k:4})}
  ob.sort(function(a,b){return b.z-a.z});
  var oi=0,ng=S.gates[S.gi],sel=C.lane(p.x),labelsQ=[];pools.length=0;
  for(n=DRAW-1;n>=0;n--){
   var x1=X[n],y1=Y[n],k1=K[n],x2=X[n+1],y2=Y[n+1],k2=K[n+1],ab=base+n;
   si=T.loop?((ab%N)+N)%N:U.clamp(ab,0,N-1);
   var tun=T.tunnel[si],w1=HW*k1,w2=HW*k2,alt=((ab>>1)&1),inT=tun&&!T.tunnel[T.loop?(si+1)%N:Math.min(N-1,si+1)];
   if(tun&&(n===DRAW-1)){x.fillStyle=P.fog;x.fillRect(x1-6.1*k1,y1-6.6*k1,12.2*k1,6.6*k1)}
   if(y2<y1+.01&&y2<H+4){
    var yb=Math.min(y1,H+2)+1;
    /* tanah */
    x.fillStyle=tab[alt?'g1':'g2'][n];x.fillRect(0,y2,W,yb-y2);
    if(P.sea1){var e1=x1-w1*1.75,e2=x2-w2*1.75;q4(-2,y1+1,e1,y1+1,e2,y2,-2,y2,tab[((ab*7)%5)<2?'sea1':'sea2'][n]);
     if(y1-y2>.35){x.fillStyle='rgba(255,196,140,'+(.12+.12*Math.sin(ab*2.4+V.t*3))+')';var gx=W*.36-W*.09;x.fillRect(gx-(ab%3)*W*.02,y2,W*.18+(ab%4)*W*.03,Math.max(1,(y1-y2)*.4))}
     quad(x1-w1*1.7,y1+1,w1*.06,x2-w2*1.7,y2,w2*.06,tab.sea3[n])}
    if(theme==='circuit'){quad(x1,y1+1,w1*1.55,x2,y2,w2*1.55,tab.rail2[n])}
    /* bahu, kerb, jalan */
    quad(x1,y1+1,w1*1.17,x2,y2,w2*1.17,tab.r2[n]);
    quad(x1,y1+1,w1*1.075,x2,y2,w2*1.075,tab[alt?'k1':'k2'][n]);
    quad(x1,y1+1,w1,x2,y2,w2,tab[alt?'r1':'r2'][n]);
    /* lorong pilihan menyala menjelang gerbang */
    var dg=ng?(ng.z-ab*SEG):-1;
    if(ng&&dg>-2&&dg<120&&n<60){
     var o1=C.LANES[sel];x.globalAlpha=.1+.16*(1-dg/120);quad(x1+o1*w1,y1+1,w1*.32,x2+o1*w2,y2,w2*.32,'#21e0ff');x.globalAlpha=1;
     if(((ab*4-Math.floor(V.t*46))%28+28)%28<6){x.globalAlpha=.5;quad(x1+o1*w1,y1+1,w1*.2,x2+o1*w2,y2,w2*.2,'#21e0ff');x.globalAlpha=1}
     [-1/3,1/3].forEach(function(o){quad(x1+o*w1,y1+1,Math.max(.5,w1*.012),x2+o*w2,y2,Math.max(.4,w2*.012),tab.cy[n])});
    }else if(alt&&n<64){[-1/3,1/3].forEach(function(o){quad(x1+o*w1,y1+1,Math.max(.45,w1*.014),x2+o*w2,y2,Math.max(.4,w2*.014),tab.line[n])})}
    if(n<60)[-.955,.955].forEach(function(o){quad(x1+o*w1,y1+1,w1*.011,x2+o*w2,y2,w2*.011,tab.line[n])});
   }
   if(tun){
    /* dinding dan siling terowong */
    var a1=5.7*k1,a2=5.7*k2,h1=6.2*k1,h2=6.2*k2,al2=ab&1,wc=tab[al2?'w1':'w2'][n];
    q4(x1-a1,y1+1,x2-a2,y2,x2-a2,y2-h2,x1-a1,y1-h1,wc);q4(x1+a1,y1+1,x2+a2,y2,x2+a2,y2-h2,x1+a1,y1-h1,wc);
    [-1,1].forEach(function(s){q4(x1+s*a1,y1-1.5*k1,x2+s*a2,y2-1.5*k2,x2+s*a2,y2-1.75*k2,x1+s*a1,y1-1.75*k1,tab.band[n]);
     if(ab%4===0)q4(x1+s*a1,y1-3.9*k1,x2+s*a2,y2-3.9*k2,x2+s*a2,y2-4.3*k2,x1+s*a1,y1-4.3*k1,tab.lamp[n])});
    q4(x1-a1,y1-h1,x1+a1,y1-h1,x2+a2,y2-h2,x2-a2,y2-h2,tab[al2?'c1':'c2'][n]);
    if(ab%3===0)[-2.6,2.6].forEach(function(s){q4(x1+(s-.3)*k1,y1-h1,x1+(s+.3)*k1,y1-h1,x2+(s+.3)*k2,y2-h2,x2+(s-.3)*k2,y2-h2,'#fff0cf')});
    if(ab%3===0&&n<40)pools.push([x1,y1,10*k1,1.8*k1,.3]);
    /* muka pintu terowong */
    var prev=T.tunnel[T.loop?(si+N-1)%N:Math.max(0,si-1)];
    if(!prev){x.fillStyle=n>40?A.mix('#26314f',P.fog,.4):'#26314f';x.beginPath();x.moveTo(x1-60*k1,y1);x.lineTo(x1-34*k1,y1-15*k1);x.lineTo(x1-12*k1,y1-20*k1);x.lineTo(x1+16*k1,y1-18*k1);x.lineTo(x1+40*k1,y1-11*k1);x.lineTo(x1+62*k1,y1);
     x.lineTo(x1+a1,y1);x.lineTo(x1+a1,y1-h1);x.lineTo(x1-a1,y1-h1);x.lineTo(x1-a1,y1);x.closePath();x.fill();
     x.fillStyle='#77819c';x.fillRect(x1-a1-.8*k1,y1-h1-1.5*k1,2*a1+1.6*k1,1.5*k1);x.fillRect(x1-a1-.8*k1,y1-h1,.8*k1,h1);x.fillRect(x1+a1,y1-h1,.8*k1,h1);x.fillStyle='#ffb347';x.fillRect(x1-a1,y1-h1-.2*k1,2*a1,.2*k1);
     if(k1>3){x.fillStyle='#0c1530';x.font='800 '+(.95*k1)+'px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText('TITIWANGSA',x1,y1-h1-.8*k1)}}
   }else if(n<70){
    /* pagar tepi jalan */
    var both=theme!=='coast',r=1.2;
    (both?[-1,1]:[-1]).forEach(function(s){
     q4(x1+s*r*w1,y1-.42*k1,x2+s*r*w2,y2-.42*k2,x2+s*r*w2,y2-.78*k2,x1+s*r*w1,y1-.78*k1,tab.rail[n]);
     q4(x1+s*r*w1,y1-.42*k1,x2+s*r*w2,y2-.42*k2,x2+s*r*w2,y2-.55*k2,x1+s*r*w1,y1-.55*k1,tab.rail2[n]);
     if(ab%2===0&&n<40){x.fillStyle=tab.rail2[n];x.fillRect(x1+s*r*w1-.06*k1,y1-.5*k1,.12*k1,.5*k1)}
    });
   }
   if(n>0&&Z[n]>1)sceneryAt(si,n,x1,y1,k1);
   while(oi<ob.length&&ob[oi].z>=Z[n]){
    var o=ob[oi++],t=U.clamp((o.z-Z[n])/SEG,0,1),ko=f/o.z,xo,yo;
    /* interpolasi dalam ruang dunia */
    var wx1=(x1-W/2)/k1,wx2=(x2-W/2)/k2,wy1=(y1-hor)/k1,wy2=(y2-hor)/k2;
    xo=W/2+(wx1+(wx2-wx1)*t)*ko;yo=hor+(wy1+(wy2-wy1)*t)*ko;
    if(o.k===3)gateAt(o.g,o.i,xo,yo,ko,o.z-D);
    else if(o.k===4)finishAt(xo,yo,ko);
    else{
     var cx=xo+o.x*HW*ko,fade=U.clamp((DRAW*SEG-SEG-o.z)/60,0,1);
     if(cx<-3*ko||cx>W+3*ko)continue;
     if(o.k===1){
      var rel=U.clamp(-(cx-W/2)/W*.9,-.8,.8)+U.clamp((o.r.tx-o.r.x)*.35,-.3,.3);
      carAt(riv[o.i],cx,yo,ko,rel,o.r.brake,fade);
      if(o.z>26&&ko>1.2)add(G.red,cx,yo-.5*ko,Math.max(8,2.8*ko),Math.max(5,1.1*ko),.55*fade);
      if(o.z<72&&o.z>D+3)labelsQ.push([o.r.name,cx,yo-1.55*ko,U.clamp((72-o.z)/14,0,1)]);
     }else{
      var v=veh[o.r.kind]||(veh[o.r.kind]=A.vehicle(o.r.kind));x.globalAlpha=fade;x.drawImage(G.shadow,cx-v.w*.62*ko,yo-.22*ko,v.w*1.24*ko,.46*ko);
      x.drawImage(v.img,cx-v.w/2*ko,yo-(v.h-v.b)*ko,v.w*ko,v.h*ko);x.globalAlpha=1;if(o.z>24)add(G.red,cx,yo-.6*ko,Math.max(9,3*ko),Math.max(5,1.1*ko),.6*fade);
     }
    }
   }
  }
  var kD=f/D,cX=W/2+V.shx+(px*HW-camx)*kD,cYy=carY;
  V.cx=cX;
  /* kolam cahaya lampu jalan */
  pools.forEach(function(q){add(G.lamp,q[0],q[1],q[2],q[3],q[4])});
  /* lampu depan di jalan */
  if(P.night>.15){var hz=f/17,hyy=hor+ch*hz;add(G.head,cX+(W/2-cX)*.55+V.yaw*20,hyy,11*hz,3.2*hz,P.night*.75)}
  /* nama pesaing: yang terdekat dahulu, tanpa bertindih */
  var used=[];labelsQ.reverse().forEach(function(l){var im=label(l[0]),w=im.width*.48,h=im.height*.48;if(used.some(function(u){return Math.abs(u[0]-l[1])<(u[1]+w)/2+3&&Math.abs(u[2]-l[2])<h}))return;used.push([l[1],w,l[2]]);x.globalAlpha=l[3];x.drawImage(im,l[1]-w/2,l[2]-h,w,h);x.globalAlpha=1});
  S.gates.forEach(function(g,i){gateBoards(g,i)});

  /* garis laju */
  var sp=calm?0:U.clamp((p.v-26)/34,0,1)*.4+V.boost*.6;
  if(sp>.03){
   x.lineCap='round';var L=lines.length*(V.boost>.3?1:.55);
   for(n=0;n<L;n++){var l=lines[n];if(l.z<3||l.z>76)continue;var z2=l.z+2.5+V.boost*8+p.v*.05,sa=Math.sin(l.a),ca=Math.cos(l.a),ly=1.4+sa*l.r;if(ly<-.4)ly=-.4+ly*.05;
    if(Math.abs(ca*l.r)<2.4&&ly<4)continue;
    var u1=f/l.z,u2=f/z2;x.strokeStyle=V.boost>.4&&n%3===0?'rgba(255,190,120,'+(.5*sp)+')':'rgba(205,228,255,'+(.42*sp)+')';x.lineWidth=Math.min(3.2,.035*u1+.5);
    x.beginPath();x.moveTo(W/2+ca*l.r*u1,hor-ly*u1+ch*u1*.3);x.lineTo(W/2+ca*l.r*u2,hor-ly*u2+ch*u2*.3);x.stroke()}
  }
  if(V.boost>.05)x.globalAlpha=Math.min(1,V.boost*1.1),x.drawImage(vigC,0,0,W,H),x.globalAlpha=1;

  /* kereta pemain */
  var bob=calm?0:Math.sin(V.t*31)*.006*Math.min(1,p.v/30)+(p.off?Math.sin(V.t*47)*.03:0),rot=-V.yaw*.035+(V.spin?Math.sin(V.spin*17)*.13*V.spin:0),squat=V.boost*.03;
  var gy=cYy;
  if(theme==='city'||theme==='circuit'){x.globalAlpha=.16;x.save();x.translate(cX,gy+.05*kD);x.scale(1,-.55);var im0=car(V.yaw,p.brake),B=A.CAR,u0=kD/100;x.drawImage(im0,-B.cx*u0,-B.cy*u0,B.w*u0,B.h*u0);x.restore();x.globalAlpha=1}
  if(V.lose>0&&!S.won){x.drawImage(G.shadow,cX-2*kD,gy-.35*kD,4*kD,.8*kD)}
  x.save();x.translate(cX,gy+(bob+squat)*kD);x.rotate(rot);
  carAt(car,0,0,kD,V.yaw+(V.spin?Math.sin(V.spin*13)*V.spin:0),p.brake||(S.finished&&!S.won));
  if(V.boost>.05){var ex=A.exhaust(opt.car.shape),fl=(p.nitroOn?1:.62)*V.boost*(.85+Math.random()*.3);
   ex.forEach(function(e){var ey=e[1]/100*kD,exx=(e[0]/100+V.yaw*.0)*kD;
    add(G.flame,exx,ey+.12*kD*fl,.95*kD*fl,1.15*kD*fl,.9);add(G.blue,exx,ey,.42*kD*fl,.42*kD*fl,1);
    x.globalCompositeOperation='lighter';x.fillStyle='rgba(255,150,50,.75)';x.beginPath();x.moveTo(exx-.07*kD,ey);x.lineTo(exx+.07*kD,ey);x.lineTo(exx+(Math.random()-.5)*.05*kD,ey+.55*kD*fl);x.fill();x.fillStyle='rgba(200,240,255,.9)';x.beginPath();x.moveTo(exx-.04*kD,ey);x.lineTo(exx+.04*kD,ey);x.lineTo(exx,ey+.28*kD*fl);x.fill();x.globalCompositeOperation='source-over'});
   add(G.flame,0,.02*kD,3.6*kD,.8*kD,.35*fl)}
  x.restore();
  if(V.pulse>0&&!calm){var pr=1-V.pulse;x.globalAlpha=V.pulse*.8;x.strokeStyle='#dffaff';x.lineWidth=1+V.pulse*7;x.beginPath();x.ellipse(cX,gy-.5*kD,kD*(.8+pr*4),kD*(.5+pr*2.6),0,0,TAU);x.stroke();x.globalAlpha=1}
  /* zarah */
  parts.forEach(function(a){if(a.t<0)return;var q2=1-a.t/a.life;
   if(a.k==='spark'){x.strokeStyle=a.c;x.globalAlpha=q2;x.lineWidth=2.2;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(a.x-a.vx*.035,a.y-a.vy*.035);x.stroke()}
   else if(a.k==='conf'){x.globalAlpha=Math.min(1,q2*3);x.fillStyle=a.c;x.save();x.translate(a.x,a.y);x.rotate(a.ph+a.t*5);x.scale(1,Math.cos(a.t*9+a.ph));x.fillRect(-a.s/2,-a.s*.3,a.s,a.s*.6);x.restore()}
   else{x.globalAlpha=a.a*q2;x.drawImage(G.smoke,a.x-a.r,a.y-a.r,a.r*2,a.r*2)}});
  x.globalAlpha=1;
  if(V.flash>0){x.globalAlpha=V.flash*(calm?.25:.5);x.fillStyle=V.flashC;var fw=Math.max(6,W*.018);x.fillRect(0,0,W,fw);x.fillRect(0,H-fw,W,fw);x.fillRect(0,0,fw,H);x.fillRect(W-fw,0,fw,H);x.globalAlpha=V.flash*.1;x.fillRect(0,0,W,H);x.globalAlpha=1}
  if(V.lose>0&&!S.won){x.fillStyle='rgba(5,9,22,'+(.42*V.lose)+')';x.fillRect(0,0,W,H)}
 }
 return{resize:resize,update:update,draw:draw,fx:fx,V:V,
  refont:function(){boards={};labels={}},
  quality:function(k){q=k},
  free:function(){canvas.width=canvas.height=1;boards={};labels={};parts.length=0;sky=null}};
};
})();
