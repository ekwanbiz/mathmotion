/* Lukisan sisi kereta (RR.Art.carSide) dan skrin Ratio Garage. Awalan CSS: ga- */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{},U=RR.U;
var Art=RR.Art=RR.Art||{},uid=0;

/* ================= LUKISAN SISI KERETA =================
   Kanvas 320 x 104, hidung ke kanan, tanah pada y=98. */
function mix(a,b,t){
 function p(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
 a=p(a);b=p(b);return'#'+a.map(function(x,i){return('0'+Math.round(x+(b[i]-x)*t).toString(16)).slice(-2)}).join('');
}
Art.mix=mix;
/* w: [pusat x, jejari] roda belakang dan depan. top: badan atas. glass, lines, dark, extra ikut bentuk. */
var CARS={
 coupe:{no:'01',wheels:[[68,20],[248,19.5]],
  body:'M15 78L13 62Q14 53 26 50L54 46C78 30 104 23.500 136 23.500C160 23.500 180 32 200 46.500C244 48 280 55 298 66Q305 71 304 79L301 88H15Z',
  glass:['M72 46C88 35 106 30 128 29.500L129 47Z','M135 29.500C155 30 171 37 186 47H135Z'],
  under:'M13 82H304L308 91Q160 95 16 91Z',
  shade:'M13 66C80 60 200 64 303 76L303 90H13Z',
  lines:['M58 50C110 53 230 49 294 63','M132 48C128 62 130 74 137 84','M196 49C194 62 198 72 203 80'],
  dark:['M279 73L302 75L301 84L286 83Z','M98 68L124 64L119 75L102 78Z','M16 68L34 66L36 76L17 78Z'],
  accent:['M100 81L214 81L218 86H97Z','M214 47.500L238 48.500L228 56L206 55Z','M243 49L252 50L242 57.500L233 56.500Z'],
  wing:'<path d="M26 40L33 51M42 37L48 48" stroke="@k" stroke-width="3.500"/><path d="M8 34L50 30L53 35L11 40Z" fill="@c"/><path d="M8 34L50 30L51 32L9 36.500Z" fill="@a"/>',
  lamp:'M272 58L293 65L300 71L281 68Z',tail:'M13 59L31 54L31 59L13 65Z',num:[160,70]},
 gt:{no:'07',wheels:[[62,20.500],[250,19.500]],
  body:'M13 76L12 60Q14 51 27 49C46 34 72 24 104 22.500C128 22 146 29 164 44C214 42 268 48 292 60Q306 67 306 78L303 88H14Z',
  glass:['M62 44C76 34 88 30 103 29L104 46Z','M110 29C126 29 137 34 150 46.500L110 47Z'],
  under:'M12 82H307L310 91Q160 95 14 92Z',
  shade:'M13 64C90 62 210 60 306 74L304 91H14Z',
  lines:['M30 51C100 56 220 50 300 66','M108 47C103 60 105 76 110 85','M164 45C166 52 162 58 158 62'],
  dark:['M198 63L228 60L222 70L204 72Z','M203 74L224 72L219 79L208 80Z','M284 74L306 76L304 85L290 85Z','M84 60L99 56L98 66L88 69Z'],
  accent:['M118 60L128 59L121 80L113 81Z','M134 59L144 58L138 79L128 80Z','M150 58L160 57L155 73L145 78Z','M236 46.500L246 47.500L238 57L230 58Z','M252 48.500L262 50.500L255 58L246 58Z','M34 46L46 38L44 50L36 52Z'],
  wing:'<path d="M30 50L25 20M42 47L36 19" stroke="@k" stroke-width="3.500"/><path d="M4 17L52 14L54 19L6 24Z" fill="@k"/><path d="M4 11L12 11L14 27L6 28Z" fill="@c"/>',
  lamp:'M266 53L290 61L298 69L276 64Z',tail:'M12 60L28 56L29 61L12 66Z',num:[186,72]},
 wedge:{no:'23',wheels:[[66,20.500],[250,19]],
  body:'M16 74L20 54L34 46L62 41L112 20L150 19L212 47L270 57L306 74L307 82L300 88H18Z',
  glass:['M96 41L122 26L142 25L140 44Z','M147 25.500L152 25.500L194 46L145 45Z'],
  under:'M16 82H308L311 90L160 94L20 91Z',
  shade:'M17 66L92 62L118 72L210 74L250 64L307 78L304 91H18Z',
  lines:['M34 47L92 55L122 47L210 49','M142 45L136 60L146 84','M212 48L262 64L304 76'],
  dark:['M88 58L124 50L112 72L98 74Z','M62 42L108 24L92 41Z','M276 75L304 77L302 85L288 86Z','M20 66L34 64L36 76L20 78Z'],
  accent:['M104 82L222 82L214 86H108Z','M128 58L200 53L188 57L126 63Z'],
  wing:'<path d="M34 46L38 34M52 43L55 32" stroke="@k" stroke-width="3"/><path d="M16 33L66 26L68 30L20 39Z" fill="@c"/><path d="M16 33L20 39L68 30L67.500 28.500L20.500 36.500Z" fill="@k"/>',
  lamp:'M262 57L293 69L284 69L268 64Z',tail:'M20 55L42 51L40 55L19 60Z',num:[176,72]},
 proto:{no:'44',wheels:[[62,20],[256,19]],
  body:'M10 78L10 58Q14 50 28 47C38 40 56 36 74 40C88 43 96 46 108 40C124 26 142 19 164 19C190 19 204 32 216 46C228 42 240 39 254 40C278 42 298 58 310 76L310 86L304 89H12Z',
  glass:['M152 27C158 25 164 25 170 25L168 43L146 44Z','M176 25.500C190 28 199 37 206 48L174 43Z'],
  under:'M10 82H298L316 88V92H14Z',
  shade:'M10 66C60 58 92 66 112 72L206 74C226 64 250 58 310 82V90H12Z',
  lines:['M108 41C112 56 110 68 104 80','M216 47C210 58 212 70 220 80','M140 46C150 50 196 48 212 50'],
  dark:['M120 58L150 54L146 74L114 76Z','M126 34L142 25L140 33L128 40Z','M204 60L214 58L216 78L206 76Z','M290 72L308 78L306 84L292 82Z'],
  accent:['M104 80L222 80L226 85H100Z','M38 43C50 38 62 37 76 41L98 48L92 50C74 44 56 43 36 48Z','M236 42C252 40 266 44 278 52L268 50C258 45 248 44 234 46Z'],
  wing:'<path d="M42 46L58 13L136 21L108 47Z" fill="@c"/><path d="M58 13L136 21L134 24L57 17Z" fill="@a"/><path d="M24 48L20 18M36 44L31 17" stroke="@k" stroke-width="3"/><path d="M2 15L46 11L48 16L4 21Z" fill="@k"/><path d="M0 9L9 9L13 32L4 33Z" fill="@c"/>',
  lamp:'M272 49L290 60L298 69L278 60Z',tail:'M10 58L20 55L20 70L10 71Z',num:[180,70]},
 hyper:{no:'99',wheels:[[64,21],[254,20]],
  body:'M12 72C13 58 24 50 44 45C76 36 100 21 146 18.500C184 17 208 32 228 47C264 47 292 60 308 77L309 84L302 89H16Z',
  glass:['M136 27C158 23 180 26 197 36L206 46.500L160 45C146 44 134 38 124 33Z'],
  under:'M14 81L110 86H236L312 82L314 90L160 95L18 91Z',
  shade:'M12 70C60 58 96 66 124 78L214 79C232 64 268 60 309 80L304 91H16Z',
  lines:['M160 45C150 60 160 74 176 80','M206 47C216 50 222 56 222 64'],
  dark:['M122 34C104 42 92 52 88 64C104 70 116 74 126 79C122 62 128 48 152 46C142 44 130 39 122 34Z','M282 68L306 77L304 84L288 80Z','M14 64L36 60L40 72L16 76Z'],
  accent:['M122 33C104 41 92 51 88 63L93 65C98 53 110 44 127 37Z','M128 80L212 81L206 85H134Z','M228 47C246 47 262 51 276 57L262 55C250 51 240 50 230 50Z'],
  wing:'<path d="M46 45L50 31M64 40L66 28" stroke="@k" stroke-width="3.500"/><path d="M22 30L82 21L86 25L28 36Z" fill="@c"/><path d="M22 30L28 36L86 25L85 23.500L28 33.500Z" fill="@a"/>',
  lamp:'M262 52L284 60L300 71L292 69L280 63L264 57Z',tail:'M13 63L15 58L48 50L47 53Z',num:[188,71]}
};
function wheel(x,r,acc,id){
 var y=98-r,s='',i,R=r*.7;
 for(i=0;i<5;i++)s+='<path transform="rotate('+i*72+')" d="M-1.500 -2L'+(-R*.34).toFixed(1)+' '+(-R*.94).toFixed(1)+'L'+(-R*.1).toFixed(1)+' '+(-R*.98).toFixed(1)+'L0 -3L'+(R*.1).toFixed(1)+' '+(-R*.98).toFixed(1)+'L'+(R*.34).toFixed(1)+' '+(-R*.94).toFixed(1)+'L1.500 -2Z"/>';
 return'<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="#0a0d16"/><circle r="'+(r*.93).toFixed(1)+'" fill="none" stroke="#2a3142" stroke-width=".8"/>'+
  '<circle r="'+(r*.74).toFixed(1)+'" fill="#161c2b"/><circle r="'+(r*.5).toFixed(1)+'" fill="#4a5368"/><path d="M'+(r*.2).toFixed(1)+' '+(-r*.5).toFixed(1)+'A'+(r*.54).toFixed(1)+' '+(r*.54).toFixed(1)+' 0 0 1 '+(r*.5).toFixed(1)+' '+(r*.2).toFixed(1)+'" fill="none" stroke="'+acc+'" stroke-width="'+(r*.17).toFixed(1)+'"/>'+
  '<g class="ga-spin"><g fill="url(#'+id+'r)">'+s+'</g><circle r="'+(r*.74).toFixed(1)+'" fill="none" stroke="#aeb9d2" stroke-width="1.600"/><circle r="2.600" fill="'+acc+'"/></g></g>';
}
/* carSide(car,{w,lights}) -> rentetan SVG. w = lebar px (lalai 100%). */
Art.carSide=function(car,o){
 o=o||{};
 var s=CARS[car.shape]||CARS.coupe,id='gc'+(++uid),c=car.color,light=parseInt(c.slice(1,3),16)>200&&parseInt(c.slice(5),16)>200,
  acc=car.accent,k='#3a4870',w=s.wheels,lines=mix(c,'#000000',light?.35:.5);
 function P(list,at){return list.map(function(d){return'<path d="'+d+'" '+at+'/>'}).join('')}
 function sub(t){return t.replace(/@k/g,k).replace(/@c/g,'url(#'+id+'w)').replace(/@a/g,acc)}
 var arches=w.map(function(q){var r=q[1]+3.2;return'<path d="M'+(q[0]-r)+' 89V'+(98-q[1])+'A'+r+' '+r+' 0 0 1 '+(q[0]+r)+' '+(98-q[1])+'V89Z" fill="#05070e"/>'}).join('');
 return'<svg class="ga-car" viewBox="0 0 320 104"'+(o.w?' width="'+o.w+'" height="'+Math.round(o.w*.325)+'"':'')+' role="img" aria-label="Kereta '+U.esc(car.name)+'">'+
  '<defs><linearGradient id="'+id+'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+mix(c,'#ffffff',.5)+'"/><stop offset=".34" stop-color="'+c+'"/><stop offset=".62" stop-color="'+mix(c,'#050a1c',light?.2:.25)+'"/><stop offset="1" stop-color="'+mix(c,'#050a1c',.62)+'"/></linearGradient>'+
  '<linearGradient id="'+id+'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+mix(c,'#ffffff',.3)+'"/><stop offset="1" stop-color="'+mix(c,'#050a1c',.4)+'"/></linearGradient>'+
  '<linearGradient id="'+id+'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d7299"/><stop offset=".45" stop-color="#18233f"/><stop offset="1" stop-color="#0a1022"/></linearGradient>'+
  '<linearGradient id="'+id+'r" x1="0" y1="-14" x2="0" y2="14" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e8eefb"/><stop offset="1" stop-color="#8391ae"/></linearGradient>'+
  '<linearGradient id="'+id+'l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eaf6ff" stop-opacity=".4"/><stop offset=".9" stop-color="#eaf6ff" stop-opacity="0"/></linearGradient>'+
  '<clipPath id="'+id+'c"><path d="'+s.body+'"/></clipPath></defs>'+
  '<ellipse cx="160" cy="98" rx="150" ry="4" fill="#000" opacity=".55"/>'+
  '<path d="'+s.under+'" fill="#0b101d"/>'+sub(s.wing)+
  '<path d="'+s.body+'" fill="url(#'+id+'b)"/>'+
  '<g clip-path="url(#'+id+'c)"><path d="'+s.shade+'" fill="#040817" opacity="'+(light?.2:.26)+'"/>'+P(s.accent,'fill="'+acc+'"')+
  '<path d="'+s.body+'" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.600"/></g>'+
  P(s.dark,'fill="#0a1020"')+P(s.glass,'fill="url(#'+id+'g)" stroke="#0a1020" stroke-width="1.400" stroke-linejoin="round"')+
  P(s.lines,'fill="none" stroke="'+lines+'" stroke-width="1.100" stroke-linecap="round" opacity=".75"')+
  '<text x="'+s.num[0]+'" y="'+s.num[1]+'" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-style="italic" font-size="19" fill="'+(light?'#0c1530':'#fff')+'">'+s.no+'</text>'+
  arches+w.map(function(q){return wheel(q[0],q[1],acc==='#0c1530'?'#ff5470':acc,id)}).join('')+
  '<path d="'+s.tail+'" fill="#ff3b52"/><path d="'+s.lamp+'" fill="#f2fbff"/>'+
  (o.lights===false?'':'<path d="M'+s.lamp.slice(1).split('L')[2]+'L320 64V90Z" fill="url(#'+id+'l)"/>')+
  '</svg>';
};

/* ================= ADEGAN BENGKEL =================
   Setiap adegan: {html, set(v), tick(dt), drag(dx,dy)}. viewBox lebar 340, jadi 1 unit kira-kira 1px di telefon. */
var C1='#21e0ff',C2='#ff8a1f',C3='#7fa2ff',PI=Math.PI,Setup;
function svg(h,b,label){return'<svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+b+'</svg>'}
function f1(x){return x.toFixed(1)}
function gearPath(N,m){
 var r=N*m/2,d='',i,k,a,ro=r-1.15*m,tip=r+.95*m,h=PI/N;
 for(i=0;i<N;i++){a=i*2*PI/N;
  [[ro,-.68],[r,-.47],[tip,-.24],[tip,.24],[r,.47],[ro,.68]].forEach(function(q){k=a+q[1]*h;d+=(d?'L':'M')+(q[0]*Math.cos(k)).toFixed(2)+' '+(q[0]*Math.sin(k)).toFixed(2)});
 }
 return d+'Z';
}
function gearBody(N,m,c){
 var r=N*m/2,ro=r-1.15*m,h='<path d="'+gearPath(N,m)+'" fill="'+c+'"/>',i,rr=(ro*.86+13)/2,hole=Math.min((ro*.86-13)/2*.9,ro*.24);
 h+='<circle r="'+f1(ro*.88)+'" fill="none" stroke="#070d1f" stroke-opacity=".35" stroke-width="1.500"/>';
 if(hole>4)for(i=0;i<6;i++)h+='<circle cx="'+f1(rr*Math.cos(i*PI/3+.26))+'" cy="'+f1(rr*Math.sin(i*PI/3+.26))+'" r="'+f1(hole)+'" fill="#0c1530"/>';
 /* tanda putih pada gigi pertama supaya pusingan boleh dikira */
 return h+'<path d="M'+f1(ro*.8)+' 0L'+f1(r+m*.7)+' 0" stroke="#fff" stroke-width="'+f1(Math.max(2.4,m*.7))+'" stroke-linecap="round"/>';
}
var SCENE={
 gear:function(t,box){
  var A=t.given.gearA,mx=Setup.range(t,'gear').max,H=188,m=Math.min(322/(A+mx+2),(H-10)/(mx+2)),B=A,th=0,hold=0,cy=H/2;
  box.innerHTML=svg(H,'<g data-a></g><g data-b></g><g data-t font-family="Barlow Condensed,sans-serif" font-weight="800" text-anchor="middle" fill="#fff"></g>','Dua gear bercantum. Gear A memutar gear B.')+
   '<div class="ga-read"><span class="k0">Gear A <b class="num" data-ra></b> pusingan</span><span class="k1">Gear B <b class="num" data-rb></b> pusingan</span></div>';
  var ga=box.querySelector('[data-a]'),gb=box.querySelector('[data-b]'),tx=box.querySelector('[data-t]'),ra=box.querySelector('[data-ra]'),rb=box.querySelector('[data-rb]'),xa,xb;
  ga.innerHTML=gearBody(A,m,C1);
  function draw(){
   ga.setAttribute('transform','translate('+f1(xa)+' '+cy+') rotate('+(th*180/PI).toFixed(2)+')');
   gb.setAttribute('transform','translate('+f1(xb)+' '+cy+') rotate('+((PI+PI/B-th*A/B)*180/PI).toFixed(2)+')');
   ra.textContent=f1(Math.abs(th/(2*PI)));rb.textContent=f1(Math.abs(th*A/B/(2*PI)));
  }
  function hub(x,n){return'<circle cx="'+f1(x)+'" cy="'+cy+'" r="13" fill="#070d1f"/><text x="'+f1(x)+'" y="'+(cy+6)+'" font-size="17">'+n+'</text>'}
  return{
   set:function(v){B=v;th=0;hold=0;var w=(A+B)*m;xa=170-w/2+A*m/2;xb=xa+w/2;gb.innerHTML=gearBody(B,m,C2);tx.innerHTML=hub(xa,A)+hub(xb,B);draw()},
   /* berhenti sebentar setiap kali kedua-dua tanda kembali ke tempat asal, kemudian kira semula */
   tick:function(dt){
    if(hold>0){hold-=dt;if(hold<=0)th=0;else return}
    th+=dt*2.6;var end=B/U.gcd(A,B)*2*PI;if(th>=end){th=end;hold=1.1}draw();
   },
   drag:function(dx){hold=0;th+=dx/(A*m/2);draw()}
  };
 },
 wheel:function(t,box){
  var F=t.given.wheelF,mx=Setup.range(t,'wheel').max,k=322/((PI+1)*mx),H=202,g=[74,172],d=[F,F],p=0,hold=0;
  function one(c){return'<g><circle r="50" fill="#0a0d16"/><circle r="48" fill="none" stroke="#39445f" stroke-width="2" stroke-dasharray="7 5"/><circle r="35" fill="#1a2338" stroke="'+c+'" stroke-width="4"/>'+[0,1,2,3,4].map(function(i){return'<path transform="rotate('+(i*72)+')" d="M-3 0L-7 -33H7L3 0Z" fill="#9fb0d6"/>'}).join('')+'<circle r="6" fill="'+c+'"/><path d="M0 35V49" stroke="#fff" stroke-width="7"/></g>'}
  box.innerHTML=svg(H,g.map(function(y,i){return'<path d="M0 '+(y+4)+'H340" stroke="#22335f" stroke-width="8"/><rect data-l="'+i+'" y="'+y+'" height="8" fill="'+[C1,C2][i]+'"/><path data-s="'+i+'" stroke="#fff" stroke-width="2"/><text data-d="'+i+'" x="332" y="'+(y+23)+'" text-anchor="end" font-size="15" fill="#9fb0d6" font-family="Barlow,sans-serif"></text><g data-w="'+i+'">'+one([C1,C2][i])+'</g>'}).join(''),'Dua roda bergolek satu pusingan untuk dibandingkan jaraknya.')+
   '<div class="ga-read"><span class="k0">Depan <b class="num" data-r="0"></b> cm</span><span class="k1">Belakang <b class="num" data-r="1"></b> cm</span></div>';
  function el(a,i){return box.querySelector('['+a+'="'+i+'"]')}
  function draw(){g.forEach(function(y,i){
   var r=d[i]*k/2,x0=8+mx*k/2,x=x0+p*PI*d[i]*k,l=el('data-l',i);
   el('data-w',i).setAttribute('transform','translate('+f1(x)+' '+f1(y-r)+') scale('+(r/50).toFixed(3)+') rotate('+(p*360).toFixed(1)+')');
   l.setAttribute('x',f1(x0));l.setAttribute('width',f1(x-x0));
   el('data-s',i).setAttribute('d','M'+f1(x0)+' '+(y-3)+'V'+(y+12)+'M'+f1(x0+PI*d[i]*k)+' '+(y-3)+'V'+(y+12));
  })}
  return{
   set:function(v){d[1]=v;p=calm?1:0;hold=0;[0,1].forEach(function(i){el('data-r',i).textContent=Math.round(PI*d[i]);el('data-d',i).textContent='Diameter '+d[i]+' cm'});draw()},
   tick:function(dt){if(hold>0){hold-=dt;if(hold<=0)p=0;return draw()}p+=dt*.42;if(p>=1){p=1;hold=1.3}draw()},
   drag:function(dx){hold=0;p=U.clamp(p+dx/200,0,1);draw()}
  };
 },
 power:function(t,box){
  var T=t.given.powerT,st=Setup.step(t,'power'),n=T/st,ax=[84,256],off=0,v=0;
  function tyre(x,y){return'<g transform="translate('+x+' '+y+')"><rect x="-19" y="-9" width="38" height="18" rx="4" fill="#05070e" stroke="#4d5f91"/><path data-tr d="M-12 -8V8M-4 -8V8M4 -8V8M12 -8V8" stroke="#4d5f91" stroke-width="2"/></g>'}
  box.innerHTML=svg(190,
   ax.map(function(x){return tyre(x,24)+tyre(x,116)+'<path d="M'+x+' 30V110" stroke="#4d5f91" stroke-width="5"/>'}).join('')+
   '<path d="M22 70C22 48 34 40 60 39L112 41C130 36 170 34 200 35L292 38C306 40 312 50 312 70C312 90 306 100 292 102L200 105C170 106 130 104 112 99L60 101C34 100 22 92 22 70Z" fill="#182650" stroke="#4d5f91" stroke-width="1.500"/>'+
   '<path d="M124 48C116 60 116 80 124 92L146 87C142 76 142 64 146 53Z" fill="#070d1f"/><path d="M216 53C220 64 220 76 216 87L234 91C238 78 238 62 234 49Z" fill="#070d1f"/><path d="M318 34V106" stroke="#4d5f91" stroke-width="7"/><path d="M27 56L40 47M27 84L40 93" stroke="#eaf6ff" stroke-width="4" stroke-linecap="round"/>'+
   '<path data-f="0" d="M164 70H84V34M84 70V106" fill="none" stroke="'+C1+'" stroke-dasharray="7 6"/><path data-f="1" d="M176 70H256V34M256 70V106" fill="none" stroke="'+C2+'" stroke-dasharray="7 6"/>'+
   '<g transform="translate(170 70)"><rect x="-19" y="-19" width="38" height="38" fill="#070d1f" stroke="#eef4ff" stroke-width="1.500"/><path d="M3 -12L-7 2H0L-3 12L7 -2H0Z" fill="#eef4ff"/></g>'+
   '<g data-c></g>','Pandangan atas kereta. Kuasa enjin mengalir ke gandar depan dan belakang.')+
   '<div class="ga-read"><span class="k0">Depan <b class="num" data-r="0"></b> unit</span><span class="k1">Belakang <b class="num" data-r="1"></b> unit</span></div>';
  var c=box.querySelector('[data-c]'),h='',i,f=box.querySelectorAll('[data-f]'),trd=box.querySelectorAll('[data-tr]');
  for(i=0;i<n;i++)h+='<rect width="6.500" height="15"/>';c.innerHTML=h;
  return{
   set:function(x){v=x;var a=x/st;
    [].forEach.call(c.children,function(r,i){var first=i<a,j=first?i:n-1-i,col=j%17,row=Math.floor(j/17);
     r.style.transform='translate('+(first?14+col*8.6:319.5-col*8.6)+'px,'+(148+row*19)+'px) skewX(-14deg)';r.setAttribute('fill',first?C1:C2)});
    [x,T-x].forEach(function(q,i){f[i].setAttribute('stroke-width',(1.5+q/T*9).toFixed(1));box.querySelector('[data-r="'+i+'"]').textContent=q})},
   tick:function(dt){off+=dt;[v,T-v].forEach(function(q,i){var s=off*(20+q/T*90);f[i].setAttribute('stroke-dashoffset',(-s%13).toFixed(1));[0,1].forEach(function(j){trd[i*2+j].setAttribute('transform','translate('+(s%8-4).toFixed(1)+' 0)')})})}
  };
 },
 fuel:function(t,box){
  var T=t.given.fuelT,X=84,W=150,Y0=24,Y1=176,h=Y1-Y0,v=0,cur=null,ph=0,g='',i;
  for(i=0;i<=T;i+=10)g+='<path d="M'+(X-10)+' '+f1(Y1-i/T*h)+'H'+(X-3)+'" stroke="#9fb0d6" stroke-width="1.500"/><text x="'+(X-15)+'" y="'+f1(Y1-i/T*h+5)+'" text-anchor="end">'+i+'</text>';
  box.innerHTML=svg(188,'<defs><clipPath id="ga-tank"><path d="M'+X+' '+(Y0+12)+'L'+(X+12)+' '+Y0+'H'+(X+W)+'V'+(Y1-12)+'L'+(X+W-12)+' '+Y1+'H'+X+'Z"/></clipPath></defs>'+
   '<g fill="#9fb0d6" font-size="14" font-family="Barlow,sans-serif">'+g+'</g>'+
   '<path d="M'+(X+34)+' 0V'+Y0+'" stroke="#4d5f91" stroke-width="16"/><path d="M'+(X+W-34)+' 0V'+Y0+'" stroke="#4d5f91" stroke-width="16"/>'+
   '<g clip-path="url(#ga-tank)"><rect x="'+X+'" y="'+Y0+'" width="'+W+'" height="'+h+'" fill="'+C2+'"/><path data-p fill="'+C1+'"/><path data-p2 fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><g data-bub fill="#fff" fill-opacity=".35"></g><rect x="'+(X+8)+'" y="'+Y0+'" width="9" height="'+h+'" fill="#fff" fill-opacity=".22"/></g>'+
   '<path d="M'+X+' '+(Y0+12)+'L'+(X+12)+' '+Y0+'H'+(X+W)+'V'+(Y1-12)+'L'+(X+W-12)+' '+Y1+'H'+X+'Z" fill="none" stroke="#9fb0d6" stroke-width="3"/>'+
   '<g data-h class="ga-handle"><rect x="'+(X-6)+'" y="-22" width="'+(W+60)+'" height="44" fill="transparent"/><path d="M'+(X+W+6)+' 0L'+(X+W+20)+' -14H'+(X+W+46)+'V14H'+(X+W+20)+'Z" fill="#eef4ff"/><path d="M'+(X+W+26)+' -3L'+(X+W+32)+' -9L'+(X+W+38)+' -3M'+(X+W+26)+' 3L'+(X+W+32)+' 9L'+(X+W+38)+' 3" stroke="#070d1f" stroke-width="2.500" fill="none"/></g>','Tangki minyak. Petrol di bawah, etanol di atas.')+
   '<div class="ga-read"><span class="k0">Petrol <b class="num" data-r="0"></b> liter</span><span class="k1">Etanol <b class="num" data-r="1"></b> liter</span></div>';
  var p=box.querySelector('[data-p]'),p2=box.querySelector('[data-p2]'),hd=box.querySelector('[data-h]'),bb=box.querySelector('[data-bub]');
  bb.innerHTML=[.2,.45,.7,.85,.33].map(function(){return'<circle r="2.500"/>'}).join('');
  function draw(){
   var y=Y1-cur/T*h,w='M'+X+' '+f1(y),i,amp=1.6+Math.min(5,Math.abs(v-cur)*.6);
   for(i=0;i<=W;i+=10)w+='L'+(X+i)+' '+f1(y+Math.sin(i/19+ph*3)*amp);
   p2.setAttribute('d',w);p.setAttribute('d',w+'V'+(Y1+2)+'H'+X+'Z');hd.setAttribute('transform','translate(0 '+f1(y)+')');
   [].forEach.call(bb.children,function(b,i){var q=(ph*.22+i*.23)%1;b.setAttribute('cx',X+22+i*27);b.setAttribute('cy',f1(Y1-q*(Y1-y)))});
  }
  return{
   set:function(x){v=x;if(cur===null||calm)cur=x;[x,T-x].forEach(function(q,i){box.querySelector('[data-r="'+i+'"]').textContent=q});draw()},
   tick:function(dt){ph+=dt;cur+=(v-cur)*Math.min(1,dt*7);draw()},
   handle:hd,
   at:function(y){return(Y1-y)/h*T}
  };
 },
 balance:function(t,box){
  var T=t.given.balanceT,st=Setup.step(t,'balance'),n=T/st,X=[62,170,278],L=['Pecutan','Laju','Cengkaman'],K=[C1,C2,C3];
  box.innerHTML=svg(186,X.map(function(x,i){return'<path d="M'+(x-42)+' 8V152H'+(x+42)+'V8" fill="#0c1530" stroke="#4d5f91" stroke-width="2"/><path d="M'+(x-42)+' 158H'+(x+42)+'" stroke="'+K[i]+'" stroke-width="4"/><text x="'+x+'" y="180" text-anchor="middle" font-size="17" font-weight="600" font-family="Barlow Condensed,sans-serif" fill="#eef4ff">'+L[i]+'</text>'}).join('')+'<g data-c>'+new Array(n+1).join('<rect width="22" height="13"/>')+'</g>','Tiga silinder berisi mata tala.')+
   '<div class="ga-read three">'+L.map(function(l,i){return'<span class="k'+i+'"><b class="num" data-r="'+i+'"></b> mata</span>'}).join('')+'</div>';
  var c=box.querySelector('[data-c]');
  return{
   set:function(v){var q=Setup.ratio(t,'balance',v),a=q[0]/st,b=q[1]/st;
    [].forEach.call(c.children,function(r,i){var g=i<a?0:i<a+b?1:2,j=g===0?i:g===1?i-a:n-1-i;
     r.style.transform='translate('+(X[g]-36+j%3*25)+'px,'+(136-Math.floor(j/3)*16)+'px)';r.setAttribute('fill',K[g])});
    q.forEach(function(x,i){box.querySelector('[data-r="'+i+'"]').textContent=x})},
   tick:function(){}
  };
 }
};

/* ================= AYAT KEJURUTERAAN ================= */
function job(t,c){
 var r=U.r(t.target[c]),g=t.given;
 return{gear:'Litar ini perlukan gear '+r+'. Gear A ada '+g.gearA+' gigi. Berapa gigi gear B?',
  wheel:'Diameter roda depan '+g.wheelF+' cm. Berapa cm roda belakang supaya nisbahnya '+r+'?',
  power:'Bahagi '+g.powerT+' unit kuasa kepada gandar depan dan belakang ikut nisbah '+r+'.',
  fuel:'Campur petrol dan etanol ikut nisbah '+r+' untuk isi tangki '+g.fuelT+' liter.',
  balance:'Bahagi '+g.balanceT+' mata tala kepada pecutan, laju dan cengkaman ikut nisbah '+r+'.'}[c];
}
var ABOUT={gear:'Gear B lebih besar daripada gear A: putaran lebih perlahan, tolakan lebih kuat.',wheel:'Roda lebih besar bergerak lebih jauh dalam satu pusingan.',power:'Kuasa di depan menarik kereta, kuasa di belakang menolak kereta.',fuel:'Petrol memberi tenaga, etanol menyejukkan enjin.',balance:'Tiga sifat kereta berkongsi jumlah mata yang sama.'};
function diagnose(t,c,v){
 var r=t.target[c],q=Setup.ratio(t,c,v),g=Setup.ratio(t,c,Setup.target(t,c)),hi=v>Setup.target(t,c);
 if(c==='gear'&&v===q[0]+r[1]-r[0]||c==='wheel'&&v===q[0]+r[1]-r[0])return'Kamu menambah beza '+(r[1]-r[0])+'. Nisbah berubah melalui darab atau bahagi, bukan tambah.';
 if(c==='gear')return hi?'Gear B terlalu besar. Tolakan kuat, tetapi enjin mencecah had putaran terlalu awal.':'Gear B terlalu kecil. Tolakan ke roda lemah, kereta lambat memecut.';
 if(c==='wheel')return hi?'Roda belakang terlalu besar. Bahagian belakang ternaik dan kereta menunduk ke depan.':'Roda belakang terlalu kecil. Bahagian belakang rendah dan kereta mendongak.';
 if(c==='balance'){
  var L=['Pecutan','Laju','Cengkaman'],d=q.map(function(x,i){return x-g[i]}),mx=Math.max.apply(0,d),mn=Math.min.apply(0,d);
  return L[d.indexOf(mx)]+' terlalu tinggi, '+L[d.indexOf(mn)].toLowerCase()+' terlalu rendah.';
 }
 if(v===g[1])return'Susunan terbalik. Nombor pertama dalam nisbah ialah '+(c==='power'?'gandar depan':'petrol')+'.';
 if(c==='power')return hi?'Kuasa depan terlalu tinggi. Roda depan tergelincir dan kereta lari keluar selekoh.':'Kuasa depan terlalu rendah. Kuasa berlebihan di belakang, ekor kereta terbabas.';
 return hi?'Petrol terlalu banyak. Enjin menjadi terlalu panas.':'Petrol terlalu sedikit. Campuran cair, enjin kurang tenaga.';
}
function hint(t,c,n){
 var r=t.target[c],f=Setup.fixed(t,c),s;
 if(f)return n<2?'Cari nisbah setara. Darab kedua-dua bahagian dengan nombor yang sama.':r[0]+' didarab dengan berapa untuk jadi '+f+'? Darab '+r[1]+' dengan nombor itu juga.';
 s=r.reduce(function(a,b){return a+b});
 return n<2?'Cari jumlah bahagian dahulu: '+r.join(' + ')+'.':'Jumlah bahagian ialah '+s+'. Bahagi '+Setup.total(t,c)+' dengan '+s+' untuk dapat nilai satu bahagian.';
}
/* Jalan kira bagi sebarang nisbah r dengan nilai satu bahagian u */
function method(c,r,u){
 var D=RR.Data.by('components',c),n=r.map(function(x){return x*u}),un=D.unit,s;
 if(c==='gear'||c==='wheel')s=[D.labels[0]+' ialah '+r[0]+' bahagian = '+n[0]+' '+un+'.',n[0]+' ÷ '+r[0]+' = '+u+', jadi satu bahagian ialah '+u+' '+un+'.',D.labels[1]+' ialah '+r[1]+' bahagian: '+r[1]+' × '+u+' = '+n[1]+' '+un+'.'];
 else{var T=r.reduce(function(a,b){return a+b});
  s=['Jumlah bahagian: '+r.join(' + ')+' = '+T+'.','Satu bahagian: '+T*u+' ÷ '+T+' = '+u+' '+un+'.',D.labels.map(function(l,i){return l+': '+r[i]+' × '+u+' = '+n[i]}).join(', ')+'.'];}
 return{visual:{parts:r,labels:n.map(String)},steps:s,answer:U.r(r)+' = '+U.r(n)};
}
var DEMO={gear:[[2,3],8],wheel:[[3,4],12],power:[[1,3],20],fuel:[[3,2],9],balance:[[1,2,2],15]};
function demo(c){
 var d=DEMO[c],T=d[0].reduce(function(a,b){return a+b})*d[1],r=U.r(d[0]),q=method(c,d[0],d[1]);
 var intro={gear:'gear '+r+', gear A ada '+d[0][0]*d[1]+' gigi',wheel:'roda '+r+', roda depan '+d[0][0]*d[1]+' cm'}[c]||T+' '+RR.Data.by('components',c).unit+' dibahagi ikut nisbah '+r;
 return'<p class="ga-say">Contoh lain: '+intro+'.</p>'+explain(q)+'<p>Sekarang guna langkah yang sama untuk kereta kamu.</p>';
}
function explain(q){return RR.UI&&RR.UI.explain?RR.UI.explain(q):U.ratioBar(q.visual.parts,q.visual.labels)+'<ol>'+q.steps.map(function(s){return'<li>'+U.esc(s)+'</li>'}).join('')+'</ol>'}

/* ================= SKRIN ================= */
var STATS=[['top','Laju'],['accel','Pecutan'],['grip','Cengkaman'],['nitro','Nitro']],SHORT={gear:'Gear',wheel:'Wheel',power:'Power',fuel:'Fuel',balance:'Speed'};
var root,St,calm=false,raf=0,mult=1,scene=null,timers=[],view,trackId=null,comp='gear',val,shop,busy=false,tries={},dragging=false;
function $(s){return root.querySelector(s)}
function track(){return RR.Data.by('tracks',trackId)}
function car(){return RR.Data.by('cars',St.get().car)}
function tuned(c){return!!St.get().tuned[trackId][c]}
function open(c){return St.unlockedComponents().some(function(x){return x.id===c})}
function later(f,ms){timers.push(setTimeout(f,ms))}
function stats(){return Setup.stats(car(),track(),St.get().setups[trackId],St.unlockedComponents())}
function nextComp(){return St.unlockedComponents().find(function(c){return!tuned(c.id)})}

function mount(el,params){
 params=params||{};St=RR.Store;Setup=RR.Setup;
 calm=!!(globalThis.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
 var un=St.unlockedTracks(),ids=un.map(function(t){return t.id});
 if(ids.indexOf(params.track)>=0)trackId=params.track;
 else if(ids.indexOf(trackId)<0)trackId=(un.find(function(t){trackId=t.id;return!!nextComp()})||un[un.length-1]).id;
 var n=nextComp();comp=n?n.id:'gear';shop=St.get().car;busy=false;view=params.view==='cars'?'cars':'bench';
 root=U.el('<div class="ga"><header class="ga-top"><h1>Ratio Garage</h1><span class="ga-coins">'+U.icon('coin')+'<b class="num"></b><span class="ga-vh"> syiling</span></span>'+
  '<div class="ga-seg"><button type="button" data-view="bench">'+U.icon('garage')+'Tala</button><button type="button" data-view="cars">'+U.icon('race')+'Kereta</button></div></header><div class="ga-main"></div></div>');
 el.appendChild(root);
 root.addEventListener('click',click);
 show();
 var last=0;
 raf=requestAnimationFrame(function loop(ts){
  var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;
  if(scene&&!dragging&&(!calm||mult>1))scene.tick(dt*mult);
  raf=requestAnimationFrame(loop);
 });
}
function unmount(){cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[];stopHold();scene=null;busy=false;dragging=false;mult=1;if(root)root.remove();root=null}

function click(e){
 var b=e.target.closest('button');if(!b||b.disabled||busy)return;
 var d=b.dataset;
 if(d.view){view=d.view;shop=St.get().car;show()}
 else if(d.track){trackId=d.track;var n=nextComp();if(n)comp=n.id;else if(!open(comp))comp='gear';show();}
 else if(d.comp){comp=d.comp;bench()}
 else if(d.car){shop=d.car;show()}
 else if(d.act==='dyno')dyno();
 else if(d.act==='demo'){$('.ga-fb').className='ga-fb';$('.ga-fb').innerHTML=demo(comp);seen($('.ga-fb'))}
 else if(d.act==='next'){comp=d.next;bench();seen($('.ga-tabs'),'start')}
 else if(d.act==='race')RR.UI.go('race',{track:trackId});
 else if(d.act==='use'){St.set('car',shop);show()}
 else if(d.act==='buy'){if(St.buyCar(shop).ok){show();$('.ga-stage').classList.add('new');if(RR.UI)RR.UI.toast(U.icon('check')+'<span>'+U.esc(car().name)+' kini milik kamu.</span>')}}
}
function seen(el,b){el.scrollIntoView({block:b||'nearest',behavior:calm?'auto':'smooth'})}
function coins(){$('.ga-coins b').textContent=St.get().coins}

function stageHTML(c){
 return'<div class="ga-stage"><div class="ga-lights" aria-hidden="true"><i></i><i></i><i></i></div><div class="ga-carbox">'+Art.carSide(c,{})+'<div class="ga-refl" aria-hidden="true">'+Art.carSide(c,{lights:false}).replace('role="img"','')+'</div></div><i class="ga-roller r1"></i><i class="ga-roller r2"></i></div>';
}
function statsHTML(){return'<dl class="ga-stats">'+STATS.map(function(s){return'<div data-s="'+s[0]+'"><dt>'+s[1]+'</dt><dd><span class="t"><i></i><u></u></span><b class="num"></b><em></em></dd></div>'}).join('')+'</dl>'}
function paintStats(now,base,pend,old){
 STATS.forEach(function(s){
  var r=$('[data-s="'+s[0]+'"]'),k=s[0],q=pend==='all'||pend===k,d=old?now[k]-old[k]:0,em=r.querySelector('em');
  r.classList.toggle('q',!!q);r.querySelector('i').style.width=now[k]+'%';r.querySelector('u').style.left=base[k]+'%';
  r.querySelector('b').textContent=now[k];em.textContent=d?(d>0?'+':'')+d:'';em.className=d<0?'dn':'';
 });
}
function show(){
 stopHold();scene=null;coins();
 root.querySelectorAll('[data-view]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.view===view)});
 if(view==='cars')return cars();
 var c=car();
 $('.ga-main').innerHTML='<div class="ga-left"><div class="ga-tracks" role="group" aria-label="Pilih trek untuk ditala"></div>'+stageHTML(c)+
  '<div class="ga-cap"><h2>'+U.esc(c.name)+'</h2><span></span></div>'+statsHTML()+'<p class="ga-note">Garis putih ialah nilai asal kereta. Komponen yang belum ditala menurunkan prestasi.</p></div>'+
  '<div class="ga-right"><div class="ga-tabs" role="tablist" aria-label="Komponen"></div><section class="ga-bench" role="tabpanel" aria-label="Meja kerja"></section></div>';
 $('.ga-tabs').onkeydown=function(e){
  var k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k||busy)return;e.preventDefault();
  var l=RR.Data.components,i=l.findIndex(function(x){return x.id===comp});comp=l[(i+k+l.length)%l.length].id;bench();$('[data-comp="'+comp+'"]').focus();
 };
 tracks();bench();paintStats(stats(),car().stats,null);
 var a=$('.ga-tracks [aria-pressed=true]');if(a)$('.ga-tracks').scrollLeft=a.offsetLeft-16;
}
function tracks(){
 var L=St.level(),cs=St.unlockedComponents(),done=cs.filter(function(c){return tuned(c.id)}).length;
 $('.ga-tracks').innerHTML=RR.Data.tracks.map(function(t){
  var lock=t.level>L,tu=St.get().tuned[t.id],n=cs.filter(function(c){return tu[c.id]}).length;
  return'<button type="button" data-track="'+t.id+'" aria-pressed="'+(t.id===trackId)+'"'+(lock?' disabled':'')+'><b>'+U.esc(t.name)+'</b><small>'+(lock?U.icon('lock')+'Level '+t.level:'<span class="ga-pips" aria-hidden="true">'+cs.map(function(c,i){return'<i class="'+(i<n?'on':'')+'"></i>'}).join('')+'</span>'+n+'/'+cs.length+' ditala')+'</small></button>';
 }).join('');
 $('.ga-cap span').textContent=done===cs.length?'Siap untuk trek ini':done+' daripada '+cs.length+' ditala';
 $('.ga-cap span').className=done===cs.length?'ok':'';
}
function bench(){
 var C=RR.Data.by('components',comp),t=track(),b=$('.ga-bench');stopHold();scene=null;
 $('.ga-tabs').innerHTML=RR.Data.components.map(function(c){
  var o=open(c.id),k=o&&tuned(c.id);
  return'<button type="button" role="tab" data-comp="'+c.id+'" aria-selected="'+(c.id===comp)+'" tabindex="'+(c.id===comp?0:-1)+'" class="'+(o?k?'ok':'':'lock')+'" aria-label="'+c.name+(o?k?', sudah ditala':'':', perlu level '+c.level)+'">'+U.icon(o?c.icon:'lock')+'<span>'+SHORT[c.id]+'</span>'+(k?U.icon('check','tick'):'')+'</button>'}).join('');
 if(!open(comp)){
  b.innerHTML='<div class="ga-locked">'+U.icon('lock')+'<h2>'+C.name+'</h2><p>Dibuka pada level '+C.level+'. Kamu di level '+St.level()+'.</p><p>'+ABOUT[comp]+'</p></div>';
  paintStats(stats(),car().stats,null);return;
 }
 val=St.get().setups[trackId][comp];val=Array.isArray(val)?val.slice():val;
 var r=t.target[comp];
 b.innerHTML='<div class="ga-job"><div><h2>'+C.name+'</h2><p>'+job(t,comp)+'</p></div><div class="ga-target"><small>Sasaran</small><b class="num">'+r.map(function(x,i){return'<i class="k'+i+'">'+x+'</i>'}).join('<s>:</s>')+'</b></div></div>'+
  '<div class="ga-scene s-'+comp+'"></div>'+
  '<div class="ga-now"><span>Nisbah sekarang</span><b class="num"></b></div><div class="ga-raw">'+U.ratioBar(r,r.map(function(){return''}))+'</div>'+
  '<div class="ga-fb" aria-live="polite" hidden></div><div class="ga-ctl"></div><div class="ga-dyno" hidden></div><div class="ga-act"></div>';
 scene=SCENE[comp](t,$('.ga-scene'));
 control(C,t);dragOn();action();setVal(val);
}
function control(C,t){
 var g=Setup.range(t,comp),rows=comp==='balance'?[0,1]:[0],name=comp==='balance'?C.labels:[{gear:'Gear B',wheel:'Roda belakang',power:'Kuasa depan',fuel:'Petrol'}[comp]];
 $('.ga-ctl').innerHTML=rows.map(function(i){return'<div class="ga-row k'+(comp==='gear'||comp==='wheel'?1:i)+'"><label for="ga-r'+i+'">'+name[i]+'<b class="num"></b></label><button type="button" data-d="-1" data-i="'+i+'" aria-label="Kurangkan '+name[i]+'">'+U.icon('minus')+'</button><input type="range" id="ga-r'+i+'" data-i="'+i+'" min="'+g.min+'" max="'+g.max+'" step="'+g.step+'"><button type="button" data-d="1" data-i="'+i+'" aria-label="Tambah '+name[i]+'">'+U.icon('plus')+'</button></div>'}).join('')+
  (comp==='balance'?'<p class="ga-rest k2">Cengkaman mendapat baki: <b class="num"></b> mata</p>':'');
 var ct=$('.ga-ctl');
 ct.oninput=function(e){change(+e.target.dataset.i,+e.target.value)};
 ct.onpointerdown=function(e){var b=e.target.closest('[data-d]');if(!b||e.button||busy)return;nudge(b);stopHold();hold=setTimeout(function rep(){nudge(b);hold=setTimeout(rep,75)},380)};
 ct.onpointerup=ct.onpointercancel=ct.onpointerleave=stopHold;
 ct.oncontextmenu=function(e){e.preventDefault()};
 ct.onclick=function(e){var b=e.target.closest('[data-d]');if(b&&e.detail===0)nudge(b)};
}
var hold=0;
function stopHold(){clearTimeout(hold);hold=0}
function nudge(b){if(!root||busy)return stopHold();var i=+b.dataset.i,c=Array.isArray(val)?val[i]:val;change(i,c+b.dataset.d*Setup.step(track(),comp))}
function change(i,x){
 if(busy)return;
 var g=Setup.range(track(),comp),v;
 x=U.clamp(g.min+Math.round((x-g.min)/g.step)*g.step,g.min,g.max);
 if(comp==='balance'){var top=Setup.total(track(),comp)-g.min;v=val.slice();v[i]=x;if(v[0]+v[1]>top)v[1-i]=top-x}else v=x;
 if(String(v)===String(val))return;
 var fb=$('.ga-fb');if(!tuned(comp)&&fb.classList.contains('no'))fb.hidden=true;
 setVal(v);
}
function setVal(v){
 val=v;var t=track(),q=Setup.ratio(t,comp,v),st=Setup.step(t,comp),vs=Array.isArray(v)?v:[v],C=RR.Data.by('components',comp),segs=root.querySelectorAll('.ga-raw .rbar>i'),T=q.reduce(function(a,b){return a+b});
 root.querySelectorAll('.ga-row').forEach(function(r,i){var n=r.querySelector('input'),m=n.max-n.min;n.value=vs[i];n.setAttribute('aria-valuetext',vs[i]+' '+C.unit);n.style.setProperty('--p',(vs[i]-n.min)/m*100+'%');r.querySelector('label b').textContent=vs[i]+' '+C.unit;
  r.querySelector('[data-d="-1"]').disabled=vs[i]<=+n.min;r.querySelector('[data-d="1"]').disabled=vs[i]>=+n.max});
 $('.ga-now b').innerHTML=q.map(function(x,i){return'<i class="k'+i+'">'+x+'</i>'}).join('<s>:</s>');
 var u=q.every(function(x){return x%st===0})?st:1;
 $('.ga-raw').classList.toggle('plain',T/u>40);
 $('.ga-raw .rbar').setAttribute('aria-label','Nisbah sekarang '+U.r(q));
 segs.forEach(function(s,i){s.style.flexGrow=q[i];s.style.setProperty('--n',q[i]/u);s.firstElementChild.textContent=q[i]/T>.1?q[i]:''});
 if(comp==='balance')$('.ga-rest b').textContent=q[2];
 scene.set(v);
 paintStats(stats(),car().stats,!tuned(comp)&&String(v)!==String(St.get().setups[trackId][comp])?C.stat:null);
}
/* Seret adegan: putar gear, golek roda, atau tarik paras minyak */
function dragOn(){
 var s=$('.ga-scene'),px=0,sv=s.querySelector('svg'),sc=scene;
 if(sc.handle){
  sc.handle.onpointerdown=function(e){if(busy)return;e.preventDefault();sc.handle.setPointerCapture(e.pointerId);px=1};
  sc.handle.onpointermove=function(e){if(!px||busy)return;var r=sv.getBoundingClientRect();change(0,sc.at((e.clientY-r.top)/r.width*340))};
  sc.handle.onpointerup=sc.handle.onpointercancel=function(){px=0};
 }else if(sc.drag){
  s.classList.add('grab');
  s.insertAdjacentHTML('beforeend','<p class="ga-tip">'+(comp==='gear'?'Seret untuk memutar gear':'Jarak satu pusingan. Seret untuk menggolek.')+'</p>');
  s.onpointerdown=function(e){if(busy)return;px=e.clientX;dragging=true;try{s.setPointerCapture(e.pointerId)}catch(x){}};
  s.onpointermove=function(e){if(!dragging||scene!==sc)return;sc.drag((e.clientX-px)/sv.getBoundingClientRect().width*340);px=e.clientX};
  s.onpointerup=s.onpointercancel=function(){dragging=false};
 }
}
function action(){
 var a=$('.ga-act'),n=nextComp();
 if(!tuned(comp))a.innerHTML='<button type="button" class="btn go" data-act="dyno">'+U.icon('gauge')+'UJI DYNO</button>';
 else a.innerHTML='<p class="ga-done">'+U.icon('check')+'<span>Sudah ditala tepat. Kamu masih boleh mencuba nilai lain di sini, kereta tidak berubah.</span></p>'+
  (n?'<button type="button" class="btn go" data-act="next" data-next="'+n.id+'">Tala '+n.name+U.icon('arrow')+'</button>':'<button type="button" class="btn go" data-act="race">'+U.icon('race')+'Lumba di trek ini</button>');
}
/* Graf dyno: licin jika tepat, tersentak jika belum */
function graph(q){
 var d='M6 74',i,x,y;
 for(i=1;i<=40;i++){x=i/40;y=Math.sin(Math.min(1,x*1.12)*PI*.56)*62;if(q<1)y=y*(.42+.3*q)+Math.sin(i*1.7)*(3+x*6);d+='L'+(6+x*320).toFixed(1)+' '+(74-y).toFixed(1)}
 return'<svg viewBox="0 0 332 80" preserveAspectRatio="none" aria-hidden="true"><path d="M6 4V74H328M6 51H328M6 28H328" fill="none" stroke="#22335f"/><path class="ga-curve'+(q<1?' no':'')+'" pathLength="100" d="'+d+'" fill="none"/></svg><p>Dyno sedang menguji</p>';
}
function dyno(){
 var t=track(),c=comp,v=val,q=Setup.quality(t,c,v),ok=q===1,key=trackId+c,old=stats(),ms=calm?250:1600,dy=$('.ga-dyno');
 busy=true;dragging=false;stopHold();mult=calm?1:5;
 root.classList.add('testing');$('.ga-fb').hidden=true;$('.ga-ctl').hidden=true;dy.hidden=false;dy.innerHTML=graph(q);$('.ga-act .btn').disabled=true;seen(dy);
 later(function(){
  busy=false;mult=1;root.classList.remove('testing');dy.hidden=true;$('.ga-ctl').hidden=false;
  var n=tries[key]=(tries[key]||0)+1,C=RR.Data.by('components',c),fb=$('.ga-fb'),h,rew;
  if(!ok){St.setSetup(trackId,c,v);St.componentTested(trackId,c,false,n)}
  else rew=St.componentTested(trackId,c,true,n);
  var now=stats();coins();tracks();
  fb.hidden=false;fb.className='ga-fb '+(ok?'ok':'no');
  if(ok){
   var ks=C.stat==='all'?STATS:STATS.filter(function(s){return s[0]===C.stat});
   h='<h3>'+U.icon('check')+C.name+' tepat</h3><p class="ga-gain">'+ks.map(function(s){return s[1]+' <b class="num">'+old[s[0]]+' → '+now[s[0]]+'</b>'}).join('<br>')+'</p>'+
    explain(method(c,t.target[c],Setup.ratio(t,c,v)[0]/t.target[c][0]));
   if(RR.UI&&RR.UI.rewards){var rh=RR.UI.rewards(rew);if(typeof rh==='string')h+=rh}
   $('.ga-ctl').hidden=true;
   $('[data-comp="'+c+'"]').classList.add('ok');$('[data-comp="'+c+'"]').insertAdjacentHTML('beforeend',U.icon('check','tick'));
  }else h='<h3>'+U.icon('gauge')+'Belum tepat</h3><p>'+diagnose(t,c,v)+'</p><p class="ga-hint">'+U.icon('hint')+'<span>'+hint(t,c,n)+'</span></p>'+(n>=3?'<button type="button" class="btn" data-act="demo">Tunjuk cara</button>':'');
  fb.innerHTML=h;action();if(ok)$('.ga-done').remove();
  paintStats(now,car().stats,null,old);
  seen(ok?$('.ga-act'):fb);
 },ms);
}

/* ---------- bilik pameran ---------- */
function cars(){
 var c=RR.Data.by('cars',shop),s=St.get(),own=s.cars.indexOf(shop)>=0,use=s.car===shop,can=St.canBuy(shop),me=car(),b;
 if(use)b='<button type="button" class="btn" disabled>'+U.icon('check')+'Sedang digunakan</button>';
 else if(own)b='<button type="button" class="btn cy" data-act="use">Guna kereta ini</button>';
 else b='<button type="button" class="btn go" data-act="buy"'+(can.ok?'':' disabled')+'>'+(can.ok?U.icon('coin')+'Beli '+c.price+' syiling':U.esc(can.reason))+'</button>';
 $('.ga-main').innerHTML='<div class="ga-show"><div class="ga-left">'+stageHTML(c)+'</div><div class="ga-right ga-info"><div class="ga-cap"><h2>'+U.esc(c.name)+'</h2><span>'+(own?'Milik kamu':c.price+' syiling')+'</span></div><p>'+U.esc(c.desc)+'</p>'+statsHTML()+
  '<p class="ga-note">'+(use?'Nilai asal sebelum ditala.':'Garis putih ialah '+U.esc(me.name)+', kereta kamu sekarang.')+'</p><div class="ga-act">'+b+'</div></div></div>'+
  '<div class="ga-shelf" role="group" aria-label="Pilih kereta">'+RR.Data.cars.map(function(x){var o=s.cars.indexOf(x.id)>=0,lock=!o&&x.level>St.level();
   return'<button type="button" data-car="'+x.id+'" aria-pressed="'+(x.id===shop)+'">'+Art.carSide(x,{lights:false})+'<b>'+U.esc(x.name)+'</b><small>'+(o?'Milik kamu':lock?U.icon('lock')+'Level '+x.level:U.icon('coin')+x.price)+'</small></button>'}).join('')+'</div>';
 paintStats(c.stats,me.stats,null);
 var a=$('.ga-shelf [aria-pressed=true]');$('.ga-shelf').scrollLeft=a.offsetLeft-16;
}
RR.Screens=RR.Screens||{};
RR.Screens.garage={mount:mount,unmount:unmount};
})();
