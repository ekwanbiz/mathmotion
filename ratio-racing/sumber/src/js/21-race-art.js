/* Enjin lumba, bahagian 2: seni prosedur. Kereta dari belakang, objek tepi jalan, langit dan palet setiap tema.
   Semuanya dilukis sekali ke kanvas kecil, kemudian hanya disalin setiap bingkai. */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{},U=RR.U,C=RR.Race._;
var A=C.A={};
var TAU=Math.PI*2;

function rgb(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function mix(a,b,t){a=rgb(a);b=rgb(b);return'#'+a.map(function(v,i){return Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')}).join('')}
function rgba(h,a){var c=rgb(h);return'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')'}
A.mix=mix;A.rgba=rgba;
function cv(w,h){var c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c}
A.canvas=cv;
/* poligon dengan bucu dibulatkan */
function poly(x,p,r){
 var n=p.length,i;x.beginPath();x.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);
 for(i=0;i<n;i++){var a=p[i],b=p[(i+1)%n];x.arcTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2,a[2]==null?r||0:a[2]);x.lineTo((a[0]+b[0])/2,(a[1]+b[1])/2)}
 x.closePath();
}
/* titik sebelah kanan sahaja, dari atas ke bawah; dicerminkan ke kiri */
function sym(p){return p.concat(p.slice().reverse().map(function(q){return q[2]==null?[-q[0],q[1]]:[-q[0],q[1],q[2]]}))}
function lin(x,y0,y1,st){var g=x.createLinearGradient(0,y0,0,y1);st.forEach(function(s){g.addColorStop(s[0],s[1])});return g}
function rad(x,cx,cy,r,st){var g=x.createRadialGradient(cx,cy,0,cx,cy,r);st.forEach(function(s){g.addColorStop(s[0],s[1])});return g}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
A.rr=rr;

/* ---------- Kereta ----------
   Unit: 200 = 2.0 m lebar, asal di tengah bawah, y ke atas negatif. */
var SHAPES={
 coupe:{
  body:[[62,-74,10],[90,-66,14],[97,-46,12],[95,-22,8],[82,-14,6]],
  cab:[[40,-117,12],[60,-108,14],[78,-72,4]],glass:[[36,-110,8],[52,-104,8],[65,-78,4]],
  panel:[[72,-60,7],[86,-55,7],[84,-41,7],[60,-38,6]],
  wheel:[64,30,46],cabD:14,deep:26,
  lights:function(x,on){[[72,-50],[-72,-50],[53,-50],[-53,-50]].forEach(function(p,i){ring(x,p[0],p[1],i<2?9:7,on)})},
  extra:function(x,c,a){poly(x,sym([[58,-81,3],[70,-75,3],[68,-71,2]]),2);x.fillStyle=mix(c,'#ffffff',.35);x.fill()},
  exhaust:[[58,-20,6],[-58,-20,6]]},
 gt:{
  body:[[58,-82,8],[84,-80,12],[101,-58,14],[100,-22,8],[86,-13,6]],
  cab:[[38,-124,9],[54,-117,10],[72,-80,4]],glass:[[34,-117,6],[47,-112,7],[60,-86,4]],
  panel:[[90,-64,6],[92,-44,6],[70,-40,6]],
  wheel:[66,34,50],cabD:14,deep:24,
  lights:function(x,on){[1,-1].forEach(function(s){for(var i=0;i<3;i++){x.beginPath();x.moveTo(s*(46+i*15),-62);x.lineTo(s*(57+i*15),-62);x.lineTo(s*(55+i*15),-46);x.lineTo(s*(44+i*15),-46);x.closePath();x.fillStyle=on?'#ff5a66':'#e0142e';x.fill();x.fillStyle='rgba(255,210,210,.65)';x.fillRect(s*(47+i*15)-(s<0?7:0),-60,7,2)}})},
  extra:function(x,c,a){
   /* jalur tengah dan sayap tinggi */
   x.fillStyle=a;[1,-1].forEach(function(s){x.beginPath();x.moveTo(s*5,-82);x.lineTo(s*17,-82);x.lineTo(s*18,-66);x.lineTo(s*5,-66);x.closePath();x.fill()});
   x.fillStyle='#0b0f1c';x.fillRect(-48,-104,6,26);x.fillRect(42,-104,6,26);
   poly(x,sym([[88,-112,4],[96,-104,3],[94,-99,3]]),3);x.fillStyle=lin(x,-112,-99,[[0,mix(c,'#ffffff',.4)],[.5,c],[1,mix(c,'#000000',.4)]]);x.fill();
   x.fillStyle='#0b0f1c';x.fillRect(-99,-118,5,26);x.fillRect(94,-118,5,26)},
  exhaust:[[40,-20,7],[24,-20,7],[-24,-20,7],[-40,-20,7]]},
 wedge:{
  body:[[70,-70,4],[96,-64,5],[101,-44,4],[92,-18,4],[78,-12,4]],
  cab:[[34,-104,6],[48,-99,6],[84,-68,3]],glass:[[30,-99,4],[41,-95,4],[58,-76,3]],
  panel:[[94,-58,3],[96,-46,3],[80,-34,3]],
  wheel:[68,32,48],cabD:18,deep:32,
  lights:function(x,on){x.fillStyle=on?'#ff6673':'#ee1a36';poly(x,sym([[92,-56,2],[94,-50,2],[40,-50,2]]),1);x.fill();x.fillStyle='rgba(255,220,220,.75)';x.fillRect(-88,-54.5,176,1.6);[1,-1].forEach(function(s){x.fillStyle=on?'#ff6673':'#c5122b';x.beginPath();x.moveTo(s*92,-49);x.lineTo(s*70,-49);x.lineTo(s*80,-41);x.lineTo(s*91,-41);x.closePath();x.fill()})},
  extra:function(x,c,a){
   for(var i=0;i<4;i++){x.fillStyle=i%2?'#0a0e1a':'#131a2c';poly(x,sym([[52+i*5,-92+i*6,1],[56+i*5,-88+i*6,1]]),1);x.fill()}
   x.strokeStyle=a;x.lineWidth=2.5;x.beginPath();x.moveTo(-90,-19);x.lineTo(90,-19);x.stroke()},
  exhaust:[[12,-30,6.5],[-12,-30,6.5]]},
 proto:{
  body:[[36,-58,8],[62,-56,8],[70,-68,10],[96,-66,12],[102,-40,8],[98,-16,5],[70,-10,4]],
  cab:[[20,-101,12],[34,-90,12],[44,-54,4]],glass:[[17,-95,8],[26,-88,9],[33,-66,5]],
  panel:[[66,-50,5],[92,-52,5],[94,-34,5],[60,-26,5]],
  wheel:[66,34,50],cabD:26,deep:34,
  lights:function(x,on){[1,-1].forEach(function(s){for(var i=0;i<4;i++){x.fillStyle=on?'#ff6673':'#e3152f';x.save();x.translate(s*(66+i*8),-43);x.transform(1,0,s*-.35,1,0,0);x.fillRect(-2.2,-8,4.4,16);x.restore()}})},
  extra:function(x,c,a){
   /* sirip tengah dan sayap besar */
   poly(x,[[-2.5,-116,2],[2.5,-116,2],[4,-54,1],[-4,-54,1]],1);x.fillStyle=lin(x,-116,-54,[[0,a],[1,mix(a,'#000000',.45)]]);x.fill();
   poly(x,sym([[98,-114,3],[102,-106,3],[100,-102,2]]),2);x.fillStyle=lin(x,-114,-102,[[0,mix(c,'#ffffff',.45)],[.6,c],[1,mix(c,'#000000',.5)]]);x.fill();
   x.fillStyle='#0a0e1a';x.fillRect(-52,-103,5,48);x.fillRect(47,-103,5,48);
   x.fillStyle=mix(c,'#000000',.35);x.fillRect(-105,-120,5,34);x.fillRect(100,-120,5,34);x.fillStyle=a;x.fillRect(-105,-120,5,7);x.fillRect(100,-120,5,7)},
  exhaust:[[0,-36,8]]},
 hyper:{
  body:[[48,-78,12],[78,-74,16],[100,-56,12],[99,-26,6],[84,-10,5]],
  cab:[[24,-112,14],[42,-104,14],[72,-72,6]],glass:[[21,-106,10],[34,-99,10],[46,-80,6]],
  panel:[[62,-62,8],[90,-54,5],[90,-34,5],[52,-24,6]],
  wheel:[66,34,50],cabD:20,deep:30,
  lights:function(x,on){x.lineCap='round';[1,-1].forEach(function(s){x.strokeStyle=on?'#ff6673':'#f01a38';x.lineWidth=4.5;x.beginPath();x.moveTo(s*90,-59);x.lineTo(s*66,-50);x.lineTo(s*40,-50);x.moveTo(s*66,-50);x.lineTo(s*82,-37);x.stroke();x.strokeStyle='rgba(255,220,220,.8)';x.lineWidth=1.3;x.beginPath();x.moveTo(s*88,-58.5);x.lineTo(s*66,-50.3);x.lineTo(s*42,-50.3);x.stroke()})},
  extra:function(x,c,a){
   [1,-1].forEach(function(s){x.fillStyle='#0a0e1a';x.beginPath();x.moveTo(s*50,-82);x.lineTo(s*74,-73);x.lineTo(s*60,-70);x.lineTo(s*44,-73);x.closePath();x.fill();
    x.fillStyle=a;x.beginPath();x.moveTo(s*96,-30);x.lineTo(s*99,-44);x.lineTo(s*88,-28);x.closePath();x.fill()});
   poly(x,sym([[70,-90,3],[80,-84,3],[76,-80,2]]),2);x.fillStyle=lin(x,-90,-80,[[0,mix(c,'#ffffff',.6)],[1,mix(c,'#000000',.35)]]);x.fill();
   x.fillStyle=a;x.fillRect(-1.6,-111,3.2,34)},
  exhaust:[[9,-36,6],[-9,-36,6]]}
};
function ring(x,cx,cy,r,on){
 x.beginPath();x.arc(cx,cy,r,0,TAU);x.fillStyle='#4a0610';x.fill();
 x.lineWidth=r*.42;x.strokeStyle=on?'#ff6673':'#ee1a36';x.beginPath();x.arc(cx,cy,r*.76,0,TAU);x.stroke();
 x.beginPath();x.arc(cx,cy,r*.3,0,TAU);x.fillStyle=on?'#ffd0d0':'#ff4a5a';x.fill();
}
/* yaw -1..1: positif = hidung ke kanan */
A.drawCar=function(x,shape,color,accent,yaw,brake){
 var s=SHAPES[shape]||SHAPES.coupe,i,t;
 var dark=mix(color,'#050914',.62),bodyP=sym(s.body),W=s.wheel;
 /* tayar belakang */
 [1,-1].forEach(function(d){
  var wx=d>0?W[0]:-W[0]-W[1];
  rr(x,wx,-W[2],W[1],W[2],7);x.fillStyle='#07090f';x.fill();
  x.fillStyle=lin(x,-W[2],0,[[0,'#05060a'],[.55,'#1b2130'],[1,'#07090f']]);rr(x,wx+3,-W[2]+4,W[1]-6,W[2]-5,5);x.fill();
  x.fillStyle='rgba(0,0,0,.55)';for(i=1;i<4;i++)x.fillRect(wx+i*W[1]/4-1,-W[2]+4,2,W[2]-6);
 });
 /* badan dari depan ke belakang: memberi isipadu bila kereta berpaling */
 for(i=9;i>0;i--){
  t=i/9;x.save();x.translate(yaw*s.deep*1.5*t,-7*t);x.scale(1-.13*t,1-.07*t);
  poly(x,bodyP);x.fillStyle=mix(mix(color,'#050914',.5),'#04070f',t*.62);x.fill();x.restore();
 }
 /* kabin */
 var cab=sym(s.cab),glass=sym(s.glass);
 for(i=6;i>=0;i--){
  t=i/6;x.save();x.translate(yaw*(6+s.cabD*1.5*t),-2.5*t);x.scale(1-.1*t,1);
  poly(x,cab);x.fillStyle=i?mix(color,'#050914',.55+.25*t):lin(x,-120,-70,[[0,mix(color,'#ffffff',.28)],[.22,mix(color,'#0a1022',.25)],[1,mix(color,'#050914',.55)]]);x.fill();x.restore();
 }
 x.save();x.translate(yaw*6,0);
 poly(x,glass);x.fillStyle=lin(x,-112,-72,[[0,'#39507f'],[.4,'#121c36'],[1,'#060a15']]);x.fill();
 x.clip();x.fillStyle='rgba(190,215,255,.16)';x.beginPath();x.moveTo(-34+yaw*30,-125);x.lineTo(-10+yaw*30,-125);x.lineTo(-34+yaw*30,-60);x.lineTo(-62+yaw*30,-60);x.closePath();x.fill();
 x.restore();
 /* muka belakang */
 var top=s.body[0][1],bg=lin(x,top-3,-8,[[0,mix(color,'#ffffff',.42)],[.1,mix(color,'#ffffff',.12)],[.34,color],[.72,mix(color,'#050914',.42)],[1,mix(color,'#050914',.72)]]);
 poly(x,bodyP);x.fillStyle=bg;x.fill();
 x.save();poly(x,bodyP);x.clip();
 /* pantulan sisi */
 var sg=x.createLinearGradient(-102,0,102,0);sg.addColorStop(0,'rgba(255,255,255,.22)');sg.addColorStop(.1,'rgba(0,0,0,.12)');sg.addColorStop(.5,'rgba(0,0,0,0)');sg.addColorStop(.9,'rgba(0,0,0,.12)');sg.addColorStop(1,'rgba(255,255,255,.22)');
 x.fillStyle=sg;x.fillRect(-105,-90,210,90);
 poly(x,sym(s.panel),3);x.fillStyle='rgba(6,9,18,.9)';x.fill();
 /* resap belakang */
 poly(x,sym([[50,-32,5],[80,-28,5],[90,-8,2],[90,0,0]]),2);x.fillStyle='#070a13';x.fill();
 x.fillStyle='#1c2438';for(i=-3;i<=3;i++){x.beginPath();x.moveTo(i*13-1.2,-26);x.lineTo(i*13+1.2,-26);x.lineTo(i*17+1.8,-8);x.lineTo(i*17-1.8,-8);x.closePath();x.fill()}
 x.restore();
 /* garis cahaya di bahu badan */
 x.save();x.beginPath();x.rect(-110,top-6,220,16);x.clip();poly(x,bodyP);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.8;x.stroke();x.restore();
 s.extra(x,color,accent);
 s.lights(x,brake);
 s.exhaust.forEach(function(e){x.beginPath();x.arc(e[0],e[1],e[2],0,TAU);x.fillStyle='#8b96ad';x.fill();x.beginPath();x.arc(e[0],e[1],e[2]*.72,0,TAU);x.fillStyle='#0a0c12';x.fill()});
 /* plat */
 if(shape!=='proto'&&shape!=='wedge'&&shape!=='hyper'){x.fillStyle='#0a0d16';rr(x,-21,-56,42,13,2);x.fill();x.fillStyle='#e9eefc';x.font='700 10.5px "Barlow Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('RR 2026',0,-49)}
};
A.exhaust=function(shape){return(SHAPES[shape]||SHAPES.coupe).exhaust};

var CW=300,CH=176,CX=150,CY=160; /* bingkai kereta: 300x176 unit, skala 1.6 */
A.CAR={w:CW,h:CH,cx:CX,cy:CY};
/* satu set kereta: 9 sudut x lampu brek, dibuat bila perlu */
A.carSet=function(shape,color,accent,scale){
 var m={},k=scale||1.6;
 return function(yaw,brake){
  var i=Math.round(U.clamp(yaw,-1,1)*5),key=i+(brake?'b':'');
  if(m[key])return m[key];
  var c=cv(CW*k,CH*k),x=c.getContext('2d');x.scale(k,k);x.translate(CX,CY);
  A.drawCar(x,shape,color,accent,i/5,brake);
  if(brake){x.globalCompositeOperation='lighter';[1,-1].forEach(function(d){x.fillStyle=rad(x,d*72,-50,34,[[0,'rgba(255,60,70,.55)'],[.4,'rgba(255,50,66,.16)'],[1,'rgba(255,40,60,0)']]);x.fillRect(d*72-34,-84,68,68)})}
  return m[key]=c;
 };
};

/* ---------- Trafik ---------- */
A.vehicle=function(kind){
 var k=1.4,c,x;
 if(kind==='lorry'){
  c=cv(280*k,380*k);x=c.getContext('2d');x.scale(k,k);x.translate(140,366);
  x.fillStyle='#07090f';[-104,70].forEach(function(a){rr(x,a,-46,34,46,6);x.fill()});
  x.fillStyle='#10172b';x.fillRect(-108,-62,216,34);
  x.fillStyle=lin(x,-340,-60,[[0,'#8fa0c8'],[.05,'#5d6e9b'],[1,'#33416b']]);rr(x,-116,-340,232,282,5);x.fill();
  x.strokeStyle='#22305a';x.lineWidth=3;x.beginPath();x.moveTo(0,-334);x.lineTo(0,-64);x.stroke();x.strokeRect(-106,-330,212,262);
  x.save();x.transform(1,0,-.25,1,0,0);x.fillStyle='#e9eefc';x.fillRect(-130,-226,66,34);x.fillStyle='#7c8fc4';x.fillRect(-58,-226,100,34);x.restore();
  x.fillStyle='#ff2f45';x.fillRect(-106,-54,30,14);x.fillRect(76,-54,30,14);x.fillStyle='#ffd23f';x.fillRect(-74,-54,12,14);x.fillRect(62,-54,12,14);
  x.fillStyle='#ff5b6b';[-90,-30,30,90].forEach(function(a){x.fillRect(a-5,-338,10,5)});
  return{img:c,w:2.8,h:3.8,b:.14};
 }
 if(kind==='van'){
  c=cv(240*k,250*k);x=c.getContext('2d');x.scale(k,k);x.translate(120,238);
  x.fillStyle='#07090f';[-88,58].forEach(function(a){rr(x,a,-42,30,42,6);x.fill()});
  poly(x,sym([[74,-218,14],[90,-200,14],[98,-110,8],[98,-26,8]]));x.fillStyle=lin(x,-218,-20,[[0,'#f2f5ff'],[.12,'#c4cee8'],[.6,'#8d9ac0'],[1,'#4e5a80']]);x.fill();
  poly(x,sym([[66,-200,9],[80,-190,9],[84,-134,6]]));x.fillStyle=lin(x,-200,-134,[[0,'#3a4d7c'],[1,'#0a1020']]);x.fill();
  x.strokeStyle='#5f6c94';x.lineWidth=2;x.beginPath();x.moveTo(0,-206);x.lineTo(0,-34);x.stroke();
  x.fillStyle='#ff2f45';rr(x,-94,-112,14,44,4);x.fill();rr(x,80,-112,14,44,4);x.fill();
  x.fillStyle='#e9eefc';x.fillRect(-24,-70,48,14);x.fillStyle='#1a2340';x.fillRect(-92,-42,184,16);
  return{img:c,w:2.4,h:2.5,b:.12};
 }
 c=cv(CW*1.4,CH*1.4);x=c.getContext('2d');x.scale(1.4,1.4);x.translate(CX,CY);
 A.drawCar(x,kind==='racer'?'gt':'coupe',kind==='racer'?'#9aa7c8':'#6f7da3',kind==='racer'?'#e9eefc':'#0c1530',0,false);
 return{img:c,w:3,h:1.76,b:.16};
};

/* ---------- Palet tema ---------- */
A.THEMES={
 city:{sky:[[0,'#040818'],[.45,'#0e1645'],[.78,'#3a2a78'],[1,'#8a3f86']],fog:'#3a2a6e',g1:'#0c1129',g2:'#0a0e23',r1:'#1d2338',r2:'#1a2033',k1:'#2f6bff',k2:'#0f1a3f',line:'#dfe8ff',rail:'#51618f',rail2:'#1a2447',dens:1,night:.8,lampC:'#ffd9a0'},
 coast:{sky:[[0,'#1a1c50'],[.4,'#5c3278'],[.7,'#c9506a'],[.88,'#ff8f52'],[1,'#ffcf7a']],fog:'#c4685f',g1:'#6b4a4c',g2:'#634448',sea1:'#7d4668',sea2:'#6a3f68',r1:'#3b3549',r2:'#373145',k1:'#f1e4d6',k2:'#8a5a5e',line:'#fff0d8',rail:'#e9d3c0',rail2:'#7a5560',dens:.8,night:.25,lampC:'#ffd9a0'},
 hills:{sky:[[0,'#04101c'],[.5,'#0c2f3b'],[.85,'#2a6b68'],[1,'#5fa08c']],fog:'#2b5f5c',g1:'#123a2c',g2:'#0f3327',r1:'#252d31',r2:'#22292d',k1:'#d9e6df',k2:'#2b4a40',line:'#e6f2ea',rail:'#8ba39b',rail2:'#24403a',dens:1.45,night:.7,lampC:'#d8fff0'},
 tunnel:{sky:[[0,'#050912'],[.6,'#121b30'],[1,'#33415f']],fog:'#6a4320',g1:'#1b2130',g2:'#181e2b',r1:'#2c2b30',r2:'#28272c',k1:'#ffb347',k2:'#3a2f28',line:'#ffe9c4',rail:'#6d7488',rail2:'#232a3b',dens:1.15,night:.5,lampC:'#ffc36b'},
 circuit:{sky:[[0,'#02050d'],[.55,'#08142f'],[.88,'#17366e'],[1,'#3a68b0']],fog:'#1d3a6b',g1:'#135038',g2:'#0f4530',r1:'#303542',r2:'#2c313d',k1:'#e8384f',k2:'#f3f5fb',line:'#ffffff',rail:'#b9c6ea',rail2:'#223058',dens:.8,night:.2,lampC:'#eaf2ff'}
};

/* ---------- Langit: dua lapisan parallax boleh ulang + latar tetap ---------- */
A.sky=function(theme,w,h,horizon,dpr){
 var P=A.THEMES[theme],k=Math.min(dpr,1.5),H=horizon+h*.1,c=cv(w*k,H*k),x=c.getContext('2d'),i,rng=U.rng(C.hash(theme)),u=Math.min(1.25,Math.max(.8,h/760));
 x.scale(k,k);x.fillStyle=lin(x,0,horizon,P.sky);x.fillRect(0,0,w,H);
 if(theme!=='coast')for(i=0;i<90;i++){x.fillStyle='rgba(220,232,255,'+(.15+rng()*.5)+')';var sz=rng()<.12?1.8:1;x.fillRect(rng()*w,Math.pow(rng(),1.5)*horizon*.72,sz,sz)}
 var sun=null;
 if(theme==='coast'){
  var sx=w*.36,sy=horizon-8*u,sr=Math.min(w,h)*.115;
  x.fillStyle=rad(x,sx,sy,sr*4.6,[[0,'rgba(255,226,150,.85)'],[.25,'rgba(255,170,90,.45)'],[1,'rgba(255,120,80,0)']]);x.fillRect(0,0,w,H);
  x.beginPath();x.arc(sx,sy,sr,0,TAU);x.fillStyle=lin(x,sy-sr,sy+sr,[[0,'#fff3c4'],[1,'#ffb35a']]);x.fill();
  /* jalur awan */
  for(i=0;i<13;i++){var cy=horizon*(.3+rng()*.62),cw=w*(.2+rng()*.5),cx=rng()*w;x.fillStyle=i%2?'rgba(255,190,140,.20)':'rgba(70,34,92,.26)';x.beginPath();x.ellipse(cx,cy,cw/2,2.5+rng()*7,0,0,TAU);x.fill()}
 }
 if(theme==='hills'){x.fillStyle=rad(x,w*.7,horizon*.36,h*.2,[[0,'rgba(210,255,240,.42)'],[1,'rgba(160,230,220,0)']]);x.fillRect(0,0,w,H);x.beginPath();x.arc(w*.7,horizon*.36,h*.034,0,TAU);x.fillStyle='#eafff6';x.fill();x.beginPath();x.arc(w*.7-h*.013,horizon*.36-h*.007,h*.03,0,TAU);x.fillStyle='rgba(20,66,76,.55)';x.fill()}
 return{back:c,H:H,k:k,layers:layers(theme,h,k,u)};
};
function strip(wd,hh,k,draw){var c=cv(wd*k,hh*k),x=c.getContext('2d');x.scale(k,k);x.translate(0,hh);draw(x,wd,hh);return{img:c,w:wd,h:hh}}
function windows(x,a,b,w,h,rng,cols,p){for(var i=a+3;i<a+w-3;i+=5)for(var j=b+5;j<b+h-3;j+=6)if(rng()<p){x.fillStyle=U.pick(rng,cols);x.fillRect(i,j,2.4,3)}}
function layers(theme,h,k,u){
 var rng=U.rng(77),i,W=1100*u;
 if(theme==='city')return[
  Object.assign(strip(W,210*u,k,function(x){
   for(i=0;i<46;i++){var w=(16+rng()*30)*u,b=(28+rng()*80)*u,a=rng()*W;x.fillStyle='#34296b';x.fillRect(a,-b,w,b)}
   /* menara berkembar */
   var tx=W*.3;[0,44*u].forEach(function(d){var c=tx+d;x.fillStyle='#4a3a8a';
    [[13,0,118],[10.5,118,22],[8,140,16],[5,156,12]].forEach(function(s){x.fillRect(c-s[0]*u,-(s[1]+s[2])*u,2*s[0]*u,s[2]*u+1)});
    x.beginPath();x.moveTo(c-3*u,-168*u);x.lineTo(c,-204*u);x.lineTo(c+3*u,-168*u);x.fill();
    for(var r=8;r<164;r+=5){x.fillStyle='rgba(255,236,190,'+(r>116?.85:.5)+')';var hw=r<118?12:r<140?9.5:r<156?7:4;x.fillRect(c-hw*u,-r*u,hw*2*u,1.3*u)}});
   x.fillStyle='#ffe9b8';x.fillRect(tx+12*u,-76*u,20*u,3*u);
   /* menara KL */
   var kx=W*.72;x.fillStyle='#46367f';x.beginPath();x.moveTo(kx-6*u,0);x.lineTo(kx-2.5*u,-120*u);x.lineTo(kx+2.5*u,-120*u);x.lineTo(kx+6*u,0);x.fill();
   x.beginPath();x.ellipse(kx,-128*u,13*u,10*u,0,0,TAU);x.fill();x.fillStyle='#ff7ad0';x.fillRect(kx-12*u,-129*u,24*u,2.4*u);x.fillStyle='#46367f';x.fillRect(kx-1.4*u,-186*u,2.8*u,50*u)
  }),{f:.35}),
  Object.assign(strip(W*1.15,140*u,k,function(x,wd){
   var a=0;while(a<wd){var w=(24+rng()*46)*u,b=(34+rng()*76)*u;x.fillStyle=i++%2?'#1a1a4a':'#15163f';x.fillRect(a,-b,Math.min(w,wd-a),b);windows(x,a,-b,Math.min(w,wd-a),b,rng,['#ffd98a','#ffd98a','#8fd8ff','#ff9ad5'],.3);
    if(rng()<.3){x.fillStyle=U.pick(rng,['#21e0ff','#ff5fae','#ffb347']);x.fillRect(a+3,-b-2,Math.min(w,wd-a)-6,2)}a+=w+(rng()<.3?6*u:0)}
  }),{f:.62})];
 function ridge(col,hh,amp,f,per,seed,deco){return Object.assign(strip(W,hh*u,k,function(x,wd,H){
  var p=[seed,seed*2.3,seed*4.1],y=function(a){var t=a/wd*TAU;return-H*(.42+amp*(Math.sin(t*per+p[0])*.5+Math.sin(t*per*2+p[1])*.28+Math.sin(t*per*5+p[2])*.1))};
  x.beginPath();x.moveTo(0,0);for(var a=0;a<=wd;a+=4)x.lineTo(a,y(a));x.lineTo(wd,0);x.closePath();x.fillStyle=lin(x,-H*.8,0,col);x.fill();if(deco)deco(x,wd,y,H)}),{f:f})}
 if(theme==='coast')return[ridge([[0,'#8a4a78'],[1,'#d0706a']],58,.75,.25,2,1.3),ridge([[0,'#54305f'],[1,'#8d4a66']],40,1.05,.5,3,4)];
 if(theme==='hills')return[ridge([[0,'#1d5058'],[1,'#3a7f78']],190,.62,.3,2,.6),
  ridge([[0,'#113b3f'],[1,'#22605a']],130,.72,.5,3,2.2),
  ridge([[0,'#0c2c2a'],[1,'#164a41']],92,.8,.75,4,5.1,function(x,wd,y,H){
   /* teres ladang teh */
   x.strokeStyle='rgba(130,220,170,.16)';x.lineWidth=1.4;for(var d=8;d<H*.7;d+=6){x.beginPath();for(var a=0;a<=wd;a+=8){var q=Math.min(0,y(a)+d);a?x.lineTo(a,q):x.moveTo(a,q)}x.stroke()}
   for(var i=0;i<16;i++){var a2=rng()*wd,yy=y(a2)+8+rng()*20;x.fillStyle='#ffe2a0';x.fillRect(a2,yy,2.4,2.4)}})];
 if(theme==='tunnel')return[ridge([[0,'#1a2540'],[1,'#2c3a5c']],180,.7,.3,2,3),ridge([[0,'#0d1424'],[1,'#1a2540']],110,.9,.6,3,1)];
 return[
  Object.assign(strip(W,150*u,k,function(x,wd){
   x.fillStyle='#0c1c42';x.fillRect(0,-20*u,wd,20*u);
   for(i=0;i<9;i++){var a=(i+.5)*wd/9,hh=(74+rng()*26)*u;x.fillStyle='#16294f';x.fillRect(a-1.3*u,-hh,2.6*u,hh);x.fillStyle=rad(x,a,-hh,40*u,[[0,'rgba(220,235,255,.65)'],[.25,'rgba(160,200,255,.22)'],[1,'rgba(120,170,255,0)']]);x.fillRect(a-40*u,-hh-40*u,80*u,80*u);x.fillStyle='#fff';for(var j=-2;j<=2;j++)x.fillRect(a+j*4*u-1.4*u,-hh-3*u,2.8*u,3*u)}
  }),{f:.3}),
  Object.assign(strip(W,92*u,k,function(x,wd){
   /* bumbung grandstand berbentuk daun */
   for(i=0;i<5;i++){var a=i*wd/5,w=wd/5;x.fillStyle='#0b1836';x.fillRect(a,-30*u,w,30*u);
    for(var q=0;q<130;q++){x.fillStyle=U.pick(rng,['#ffd98a','#8fb4ff','#ff7a8a','#ffffff']);x.globalAlpha=.55;x.fillRect(a+rng()*w,-28*u+rng()*22*u,1.6,1.6)}x.globalAlpha=1;
    x.fillStyle='#20407f';[0,.5].forEach(function(o){x.beginPath();x.moveTo(a+w*o,-44*u);x.quadraticCurveTo(a+w*(o+.25),-84*u,a+w*(o+.5),-44*u);x.quadraticCurveTo(a+w*(o+.25),-58*u,a+w*o,-44*u);x.fill();x.fillStyle='#2b5199'});x.fillStyle='#16294f';x.fillRect(a+w*.25-1.5,-60*u,3,40*u);x.fillRect(a+w*.75-1.5,-60*u,3,40*u)}
  }),{f:.6})];
}

/* ---------- Objek tepi jalan: {img,w,h} dalam meter ---------- */
function spr(wm,hm,ppm,draw){var c=cv(wm*ppm,hm*ppm),x=c.getContext('2d');x.scale(ppm,ppm);x.translate(wm/2,hm);draw(x);return{img:c,w:wm,h:hm}}
function glow(x,cx,cy,r,c,a){x.globalCompositeOperation='lighter';x.fillStyle=rad(x,cx,cy,r,[[0,rgba(c,a)],[.3,rgba(c,a*.35)],[1,rgba(c,0)]]);x.fillRect(cx-r,cy-r,r*2,r*2);x.globalCompositeOperation='source-over'}
A.sprites=function(theme){
 var P=A.THEMES[theme],rng=U.rng(9),m={},i,j;
 function lamp(arm,col,pole){return spr(9,10,30,function(x){
  x.fillStyle=pole;x.fillRect(-2.6,-8.2,.18,8.2);x.fillRect(-2.6,-8.3,arm,.14);x.fillStyle=col;x.fillRect(-2.6+arm-1,-8.2,1,.16);glow(x,-2.6+arm-.5,-8,2.1,col,.85)})}
 if(theme==='city'){
  m.lamp=lamp(3.6,P.lampC,'#39456f');
  var signs=[['KOPITIAM','#ff5fae'],['NISBAH 24 JAM','#21e0ff'],['MAMAK','#ffb347'],['TAYAR','#7fa2ff']];
  signs.forEach(function(s,n){m['b'+n]=spr(14,22+n%3*5,14,function(x){
   var h=20+n%3*5,cw=['#1a1f4a','#231d4d','#161c42','#201a45'][n];
   x.fillStyle=lin(x,-h,0,[[0,cw],[1,mix(cw,'#050914',.45)]]);x.fillRect(-6.6,-h,13.2,h);x.fillStyle='rgba(255,255,255,.08)';x.fillRect(-6.6,-h,13.2,.3);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(5,-h,1.6,h);
   for(var a=-6;a<4.6;a+=1.5)for(var b=-h+1.2;b<-6.4;b+=1.7)if(rng()<.5){x.fillStyle=U.pick(rng,['#ffd98a','#ffe9b8','#8fd8ff']);x.globalAlpha=.5+rng()*.5;x.fillRect(a,b,.85,.95)}x.globalAlpha=1;
   x.fillStyle='#070b1c';x.fillRect(-6.2,-5.9,12.4,2.3);x.strokeStyle=s[1];x.lineWidth=.13;x.strokeRect(-6.1,-5.8,12.2,2.1);
   x.fillStyle=s[1];x.font='800 1.75px "Barlow Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(s[0],0,-4.7,11.4);glow(x,0,-4.7,5.5,s[1],.24);
   x.fillStyle='rgba(255,225,160,.75)';x.fillRect(-5.8,-3,5,3);x.fillStyle='rgba(255,225,160,.45)';x.fillRect(.6,-3,5,3)})});
  m.neon=spr(4,7,34,function(x){x.fillStyle='#2b3560';x.fillRect(-.1,-7,.2,7);x.fillStyle='#070b1c';x.fillRect(-1.5,-6.7,3,3.9);x.strokeStyle='#21e0ff';x.lineWidth=.1;x.strokeRect(-1.4,-6.6,2.8,3.7);
   x.save();x.transform(1,0,-.25,1,-1.2,0);x.fillStyle='#21e0ff';x.fillRect(-.95,-5.7,.75,1.8);x.fillStyle='#ff8a1f';x.fillRect(-.05,-5.7,1.15,1.8);x.restore();glow(x,0,-4.8,2.2,'#21e0ff',.3)});
 }else if(theme==='coast'){
  [0,1].forEach(function(n){m['palm'+n]=spr(8,10,26,function(x){
   var lean=n?1.5:-1;x.strokeStyle='#2c1a35';x.lineCap='round';for(i=0;i<14;i++){var t=i/14;x.lineWidth=.46-.2*t;x.beginPath();x.moveTo(lean*t*t,-7.6*t);x.lineTo(lean*Math.pow(t+.08,2),-7.6*(t+.08));x.stroke()}
   for(i=0;i<11;i++){var a=-Math.PI*.5+(i-5)*.52,L=2.9+rng()*.6,ex=lean+Math.cos(a)*L,ey=-7.8+Math.sin(a)*L*.62+1.1;x.strokeStyle=i%2?'#2a1c3c':'#3a2546';x.lineWidth=.12;
    var mx=lean+Math.cos(a)*L*.55,my=-7.9+Math.sin(a)*L*.95;x.beginPath();x.moveTo(lean,-7.7);x.quadraticCurveTo(mx,my,ex,ey);x.stroke();
    for(j=1;j<11;j++){var q=j/11,bx=(1-q)*(1-q)*lean+2*q*(1-q)*mx+q*q*ex,by=(1-q)*(1-q)*-7.7+2*q*(1-q)*my+q*q*ey;x.beginPath();x.moveTo(bx,by);x.lineTo(bx+Math.cos(a)*.35,by+.75*(1-q*.5));x.stroke()}}
   x.fillStyle='#4a2c3c';[[.2,-7.4],[-.25,-7.3],[0,-7.1]].forEach(function(q){x.beginPath();x.arc(lean+q[0],q[1],.2,0,TAU);x.fill()})})});
  m.stall=spr(6,4.6,40,function(x){x.fillStyle='#3a2338';x.fillRect(-2.4,-1.3,4.8,1.3);x.fillStyle='#ffcf7a';x.fillRect(-2.2,-2.6,4.4,1.3);x.fillStyle='#4b2c40';[-2.4,2.25].forEach(function(a){x.fillRect(a,-3,.16,3)});
   for(i=0;i<7;i++){x.fillStyle=i%2?'#fff0d8':'#2f6bff';x.beginPath();x.moveTo(-2.8+i*.8,-3.1);x.lineTo(-2+i*.8,-3.1);x.lineTo(-1.8+i*.72-.2,-4);x.lineTo(-2.5+i*.72,-4);x.fill()}
   x.fillStyle='#2c1a35';x.fillRect(-1,-2.1,.5,.8);x.beginPath();x.arc(-.75,-2.25,.24,0,TAU);x.fill();glow(x,0,-2,2.6,'#ffb347',.4)});
  m.boat=spr(9,8,18,function(x){x.fillStyle='#3a2048';x.beginPath();x.moveTo(-3.4,-1);x.lineTo(3.6,-1);x.lineTo(2.6,0);x.lineTo(-2.6,0);x.fill();x.fillStyle='#f3cdb0';x.beginPath();x.moveTo(0,-7.6);x.lineTo(0,-1.3);x.lineTo(3,-1.3);x.fill();x.fillStyle='#d8967e';x.beginPath();x.moveTo(-.3,-6.4);x.lineTo(-.3,-1.3);x.lineTo(-2.4,-1.3);x.fill()});
  m.rock=spr(3.4,1.7,30,function(x){x.fillStyle='#4a3148';x.beginPath();x.moveTo(-1.6,0);x.lineTo(-1.2,-.9);x.lineTo(-.2,-1.5);x.lineTo(1,-1.1);x.lineTo(1.6,0);x.fill();x.fillStyle='#b8685f';x.beginPath();x.moveTo(-1.2,-.9);x.lineTo(-.2,-1.5);x.lineTo(1,-1.1);x.lineTo(-.1,-.9);x.fill()});
  m.lamp=lamp(2.8,P.lampC,'#4b3050');
 }else if(theme==='hills'){
  [0,1,2].forEach(function(n){m['pine'+n]=spr(6,10+n,24,function(x){var h=9.4+n;x.fillStyle='#1c2420';x.fillRect(-.18,-1.6,.36,1.6);
   for(i=0;i<6;i++){var y=-1-i*(h-1.6)/6,w=2.5*(1-i/7.2);x.fillStyle=lin(x,y-2.6,y,[[0,'#1f5a45'],[1,'#0a2620']]);x.beginPath();x.moveTo(0,y-2.7);x.lineTo(w,y+.25);x.lineTo(w*.5,y);x.lineTo(0,y+.3);x.lineTo(-w*.5,y);x.lineTo(-w,y+.25);x.fill();x.fillStyle='rgba(150,235,200,.14)';x.beginPath();x.moveTo(0,y-2.7);x.lineTo(-w,y+.25);x.lineTo(-w*.55,y);x.fill()}})});
  m.tea=spr(12,2,24,function(x){for(j=2;j>=0;j--)for(i=0;i<9;i++){x.fillStyle=lin(x,-.9-j*.45,-.1-j*.45,[[0,j?'#2c7a52':'#37905f'],[1,'#0f3a2a']]);x.beginPath();x.ellipse(-5+i*1.25+(j%2)*.6,-.25-j*.45,.78,.6,0,Math.PI,TAU);x.lineTo(-4.2+i*1.25+(j%2)*.6,0);x.lineTo(-5.8+i*1.25+(j%2)*.6,0);x.fill()}});
  m.mist=spr(30,8,6,function(x){for(i=0;i<9;i++){var a=-11+rng()*22;x.save();x.translate(a,-3+rng()*1.6);x.scale(1,.36);x.fillStyle=rad(x,0,0,6,[[0,'rgba(190,235,222,.2)'],[1,'rgba(190,235,222,0)']]);x.fillRect(-7,-7,14,14);x.restore()}});
  m.house=spr(8,6,26,function(x){x.fillStyle='#e6ece4';x.fillRect(-3,-3.2,6,3.2);x.fillStyle='#3a2a26';for(i=-3;i<=3;i+=1)x.fillRect(i-.06,-3.2,.13,3.2);x.fillRect(-3,-1.7,6,.13);x.fillStyle='#8c3d34';x.beginPath();x.moveTo(-3.6,-3.1);x.lineTo(-1.8,-5.4);x.lineTo(1.8,-5.4);x.lineTo(3.6,-3.1);x.fill();x.fillStyle='#ffd98a';x.fillRect(-2,-2.7,.9,.9);x.fillRect(1.1,-2.7,.9,.9);x.fillRect(-.4,-1.6,.9,1.6);glow(x,0,-1.8,2.8,'#ffd98a',.3)});
 }else if(theme==='tunnel'){
  m.fan=spr(4,2,34,function(x){[-.95,.95].forEach(function(a){x.beginPath();x.arc(a,-1,.86,0,TAU);x.fillStyle='#4c5266';x.fill();x.beginPath();x.arc(a,-1,.7,0,TAU);x.fillStyle='#11151f';x.fill();x.strokeStyle='#5d6478';x.lineWidth=.08;for(i=0;i<6;i++){x.beginPath();x.moveTo(a,-1);x.lineTo(a+Math.cos(i*1.05)*.7,-1+Math.sin(i*1.05)*.7);x.stroke()}x.beginPath();x.arc(a,-1,.2,0,TAU);x.fillStyle='#7d859c';x.fill()})});
  m.exit=spr(1.6,1,60,function(x){x.fillStyle='#0d6b45';x.fillRect(-.8,-.95,1.6,.9);x.strokeStyle='#d8ffe9';x.lineWidth=.05;x.strokeRect(-.74,-.89,1.48,.78);x.fillStyle='#d8ffe9';x.font='800 .5px "Barlow Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('KELUAR',0,-.48,1.3)});
  m.lamp=lamp(3.2,P.lampC,'#48506a');
  m.rock=spr(9,7,16,function(x){x.fillStyle='#1b2540';x.beginPath();x.moveTo(-4.4,0);x.lineTo(-3.6,-3.4);x.lineTo(-1.4,-6.2);x.lineTo(1.2,-5.4);x.lineTo(3.4,-3);x.lineTo(4.4,0);x.fill();x.fillStyle='#2b3860';x.beginPath();x.moveTo(-3.6,-3.4);x.lineTo(-1.4,-6.2);x.lineTo(1.2,-5.4);x.lineTo(-.6,-3.6);x.fill()});
 }else{
  m.stand=spr(26,11,16,function(x){x.fillStyle='#101f45';x.fillRect(-12.6,-7,25.2,7);for(j=0;j<7;j++){x.fillStyle=j%2?'#1d3470':'#182c60';x.fillRect(-12.6,-6.6+j*.75,25.2,.75);for(i=0;i<84;i++)if(rng()<.8){x.fillStyle=U.pick(rng,['#ffd23f','#e8384f','#f3f5fb','#7fa2ff','#21e0ff','#ffb98a']);x.fillRect(-12.4+i*.3,-6.5+j*.75,.2,.34)}}
   x.fillStyle='#2f6bff';x.fillRect(-12.6,-1.4,25.2,1.4);x.fillStyle='#fff';x.font='800 1.15px "Barlow Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('RATIO RACING',-6.3,-.66,10);x.fillText('SEPANG MALAM',6.3,-.66,10);
   x.fillStyle='#e9eefc';x.beginPath();x.moveTo(-13,-9);x.quadraticCurveTo(0,-11.8,13,-9);x.lineTo(13,-8.6);x.quadraticCurveTo(0,-11,-13,-8.6);x.fill();x.fillStyle='#3b5290';[-12,-4,4,11.7].forEach(function(a){x.fillRect(a,-9,.25,8)});x.fillStyle='rgba(220,235,255,.10)';x.beginPath();x.moveTo(-12,-9);x.lineTo(12,-9);x.lineTo(12.6,-1.4);x.lineTo(-12.6,-1.4);x.fill()});
  m.flood=spr(9,19,18,function(x){x.fillStyle='#4a5a86';x.fillRect(-.16,-16,.32,16);x.fillStyle='#1a2548';x.fillRect(-2,-17.6,4,2);for(j=0;j<2;j++)for(i=0;i<5;i++){x.fillStyle='#fff';x.beginPath();x.arc(-1.6+i*.8,-17.1+j*.9,.3,0,TAU);x.fill()}glow(x,0,-16.6,4.4,'#cfe2ff',.9)});
  m.tyre=spr(6,1.4,34,function(x){for(j=0;j<2;j++)for(i=0;i<7;i++){x.fillStyle=(i+j)%2?'#e8384f':'#f3f5fb';rr(x,-2.95+i*.84,-1.3+j*.65,.8,.62,.2);x.fill();x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-2.95+i*.84,-.85+j*.65,.8,.1)}});
  m.board=spr(8,1.5,34,function(x){x.fillStyle='#0c1530';x.fillRect(-4,-1.4,8,1.3);x.save();x.transform(1,0,-.25,1,-.2,0);x.fillStyle='#21e0ff';x.fillRect(-3.8,-1.2,.6,.9);x.fillStyle='#ff8a1f';x.fillRect(-3.1,-1.2,.9,.9);x.restore();x.fillStyle='#fff';x.font='800 .95px "Barlow Condensed",sans-serif';x.textBaseline='middle';x.fillText('RATIO RACING',-1.8,-.7,5.5)});
 }
 /* anak panah selekoh, dipakai oleh semua tema */
 m.chev=spr(1.7,2.1,44,function(x){x.fillStyle='#2b3560';x.fillRect(-.08,-1,.16,1);x.fillStyle='#0c1530';x.fillRect(-.8,-2.05,1.6,1.25);x.strokeStyle='#ffd23f';x.lineWidth=.26;x.beginPath();x.moveTo(-.25,-1.85);x.lineTo(.25,-1.42);x.lineTo(-.25,-1);x.stroke()});
 return m;
};
/* susun objek ikut segmen: [segmen] -> [{s,x(m dari tengah),flip}] */
A.dress=function(T,theme,gz){
 var n=T.n,out=[],rng=U.rng(C.hash(theme)+3),i,S=C.SEG;
 for(i=0;i<n;i++)out.push(null);
 function put(i,s,x,flip,up){if(i<0||i>=n)return;(out[i]=out[i]||[]).push({s:s,x:x,f:!!flip,y:up||0})}
 for(i=2;i<n;i++){
  var near=gz.some(function(g){return Math.abs(g-i*S)<16}),c=T.curve[i],big=Math.abs(c)>C.CM*.42;
  if(big&&i%5===0&&!T.tunnel[i]){var sd=c>0?-1:1;put(i,'chev',sd*6.6,c<0)}
  if(near)continue;
  if(theme==='city'){
   if(i%10===0){put(i,'lamp',-6.1,false);put(i,'lamp',6.1,true)}
   if(i%5===2){put(i,'b'+U.int(rng,0,3),-15-rng()*5);if(rng()<.8)put(i,'b'+U.int(rng,0,3),15+rng()*5,false)}
   if(i%23===7)put(i,'neon',(rng()<.5?-1:1)*7.6);
  }else if(theme==='coast'){
   if(i%6===0)put(i,'palm'+U.int(rng,0,1),7.6+rng()*5,rng()<.5);
   if(i%13===4)put(i,'palm'+U.int(rng,0,1),-7.4-rng()*1.5,rng()<.5);
   if(i%34===20)put(i,'stall',11,false);
   if(i%29===11)put(i,'boat',-34-rng()*50,rng()<.5);
   if(i%9===3)put(i,'rock',(rng()<.6?-7.6:9)-rng());
   if(i%22===0)put(i,'lamp',-6,false);
  }else if(theme==='hills'){
   if(i%3===0)put(i,'pine'+U.int(rng,0,2),(rng()<.5?-1:1)*(9+rng()*13));
   if(i%2===0)put(i,'tea',(i%4?-1:1)*(12.5+rng()*8));
   if(i%17===5)put(i,'mist',(rng()<.5?-1:1)*(4+rng()*18));
   if(i%47===30)put(i,'house',(rng()<.5?-1:1)*13);
  }else if(theme==='tunnel'){
   if(T.tunnel[i]){if(i%16===8)put(i,'fan',0,false,4.5);if(i%24===0){put(i,'exit',-5.35,false,1.9)}}
   else{if(i%8===0){put(i,'lamp',-6,false);put(i,'lamp',6,true)}if(i%3===0)put(i,'rock',(i%2?-1:1)*(12+rng()*7),rng()<.5)}
  }else{
   if(i%30===4)put(i,'stand',(i%60===4?-1:1)*24,false);
   if(i%15===9){put(i,'flood',-11,false);put(i,'flood',11,true)}
   if(i%7===2)put(i,'board',9.4);if(i%7===5)put(i,'board',-9.4);
   if(big&&i%4===1)put(i,'tyre',(c>0?-1:1)*9.6);
  }
 }
 return out;
};
})();
