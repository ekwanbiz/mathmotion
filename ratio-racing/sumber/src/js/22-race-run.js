/* Enjin lumba, bahagian 4: HUD, kawalan, bunyi dan kitar hayat. RR.Race.start dan RR.Race.attract. */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{},U=RR.U,R=RR.Race,C=R._,DT=C.DT;

function calm(){return typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches}

/* ---------- Bunyi: satu AudioContext dikongsi (iOS mengehadkan bilangannya) ---------- */
var ctx=null,noiseBuf=null;
function audio(){
 var AC=globalThis.AudioContext||globalThis.webkitAudioContext;
 var a={ok:false,muted:false};
 ['engine','gate','beep','go','nitro','bump','finish','mute','hush','unlock','stop'].forEach(function(k){a[k]=function(){}});
 if(!AC)return a;
 try{if(!ctx)ctx=new AC();if(!noiseBuf){noiseBuf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);var d=noiseBuf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}}catch(e){return a}
 var out=ctx.createGain(),comp=ctx.createDynamicsCompressor(),nodes=[],hush=false,dead=false;
 out.gain.value=0;out.connect(comp);comp.connect(ctx.destination);
 function src(n,to){n.connect(to);n.start();nodes.push(n);return n}
 var ef=ctx.createBiquadFilter(),eg=ctx.createGain();ef.type='lowpass';ef.frequency.value=500;ef.Q.value=3;eg.gain.value=0;ef.connect(eg);eg.connect(out);
 var o1=ctx.createOscillator(),o2=ctx.createOscillator(),o3=ctx.createOscillator(),g2=ctx.createGain(),g3=ctx.createGain();
 o1.type='sawtooth';o2.type='square';o3.type='sawtooth';g2.gain.value=.45;g3.gain.value=.35;g2.connect(ef);g3.connect(ef);src(o1,ef);src(o2,g2);src(o3,g3);
 function noise(type,f,q){var n=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=noiseBuf;n.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;b.connect(g);g.connect(out);src(n,b);return{g:g.gain,f:b.frequency}}
 var wind=noise('bandpass',900,.5),jet=noise('bandpass',1500,.8),skid=noise('bandpass',2600,5);
 function to(p,v,t){p.setTargetAtTime(v,ctx.currentTime,t||.05)}
 function level(){to(out.gain,a.muted||hush||dead?0:.55,.03)}
 function tone(f,t,d,type,v,slide){var o=ctx.createOscillator(),g=ctx.createGain(),n=ctx.currentTime+t;o.type=type||'triangle';o.frequency.setValueAtTime(f,n);if(slide)o.frequency.exponentialRampToValueAtTime(slide,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v||.25,n+.012);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(out);o.start(n);o.stop(n+d+.05)}
 function burst(f,d,v){var n=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain(),t=ctx.currentTime;n.buffer=noiseBuf;b.type='lowpass';b.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(b);b.connect(g);g.connect(out);n.start(t,Math.random()*.5,d+.05)}
 a.ok=true;
 a.engine=function(v,o){
  var g=Math.min(5,Math.floor(v/11)),r=(v-g*11)/11,rev=o.count?.16+.22*Math.abs(Math.sin(o.t*3.1)):.34+.5*U.clamp(r,0,1)+g*.035,f=38+rev*96+(o.boost?14:0);
  to(o1.frequency,f,.045);to(o2.frequency,f/2,.045);to(o3.frequency,f*1.507,.045);to(ef.frequency,320+rev*1500+(o.boost?900:0),.06);
  to(eg.gain,o.dead?.02:.12+rev*.07,.08);to(wind.g,Math.min(.16,v/60*.12),.1);to(wind.f,500+v*18,.1);to(jet.g,o.nitro?.32:o.boost?.13:0,.07);to(skid.g,o.skid?.09:0,.05)};
 a.gate=function(ok){if(ok){[523,784,1047,1568].forEach(function(f,i){tone(f,i*.065,.32,'triangle',.3)});burst(1800,.5,.22)}else{tone(220,0,.42,'sawtooth',.26,82);tone(233,.02,.42,'square',.12,78);burst(500,.35,.4)}};
 a.beep=function(){tone(440,0,.22,'square',.16)};a.go=function(){tone(880,0,.6,'square',.2);burst(900,.6,.3)};
 a.nitro=function(){tone(150,0,.5,'sawtooth',.18,620);burst(2400,.4,.3)};a.bump=function(h){burst(420,.28,.3+h*.35)};
 a.finish=function(w){(w?[523,659,784,1047,784,1047,1319]:[440,392,349,294]).forEach(function(f,i){tone(f,i*(w?.13:.2),w?.42:.5,w?'square':'triangle',w?.15:.24)})};
 a.mute=function(m){a.muted=!!m;level()};a.hush=function(h){hush=!!h;level()};
 a.unlock=function(){if(!dead&&ctx.state!=='running'){var q=ctx.resume();if(q&&q.catch)q.catch(function(){})}};
 a.stop=function(){if(dead)return;dead=true;out.gain.cancelScheduledValues(0);out.gain.value=0;nodes.forEach(function(n){try{n.stop()}catch(e){}n.disconnect()});out.disconnect();comp.disconnect();var q=ctx.suspend&&ctx.suspend();if(q&&q.catch)q.catch(function(){})};
 a.unlock();level();
 return a;
}

/* pendengar acara yang boleh ditanggalkan sekali gus */
function bag(){var l=[];return{on:function(t,e,f,o){t.addEventListener(e,f,o);l.push([t,e,f,o])},off:function(){l.forEach(function(q){q[0].removeEventListener(q[1],q[2],q[3])});l.length=0}}}
function fonts(cb){var f=document.fonts;if(f&&f.load)Promise.all([f.load('800 40px "Barlow Condensed"','0'),f.load('600 40px "Barlow Condensed"','0')]).then(cb,function(){})}

/* kitar bingkai: langkah tetap 60 Hz, lukisan di antara langkah */
function loop(view,tick,after,size){
 var raf=0,last=0,acc=0,on=false,slow=0,cnt=0,qual=1;
 function frame(ts){
  if(!on)return;raf=requestAnimationFrame(frame);
  var d=last?(ts-last)/1000:DT;last=ts;
  if(d<.2){slow+=d;if(++cnt===50){if(slow/cnt>.0245&&qual>.6){qual*=.82;view.quality(qual);size()}slow=cnt=0}}
  acc+=Math.min(.1,Math.max(0,d));
  while(acc>=DT&&on){acc-=DT;tick()}
  if(!on)return;
  view.draw(acc/DT);after();
 }
 return{start:function(){if(on)return;on=true;last=0;raf=requestAnimationFrame(frame)},stop:function(){on=false;cancelAnimationFrame(raf);raf=0},get on(){return on}};
}

/* ---------- Meter laju ---------- */
var MAX=360,A0=-215,A1=35;
function polar(r,deg){var a=deg*Math.PI/180;return(80+r*Math.cos(a)).toFixed(1)+' '+(80+r*Math.sin(a)).toFixed(1)}
function arc(r,a,b){return'M'+polar(r,a)+'A'+r+' '+r+' 0 '+(b-a>180?1:0)+' 1 '+polar(r,b)}
function dial(){
 var t='',i;for(i=0;i<=12;i++){var a=A0+(A1-A0)*i/12,big=i%2===0;t+='<path d="M'+polar(big?60:64,a)+'L'+polar(70,a)+'" class="'+(i>=10?'rc-hot':'')+(big?' rc-big':'')+'"/>'}
 return'<svg class="rc-dial" viewBox="0 0 160 124" aria-hidden="true"><circle class="rc-face" cx="80" cy="80" r="78"/><path class="rc-arc0" d="'+arc(73,A0,A1)+'"/><path class="rc-arcv" pathLength="100" d="'+arc(73,A0,A1)+'"/><g class="rc-tick">'+t+'</g><path class="rc-nit0" d="'+arc(51,A0,A1)+'"/><path class="rc-nitv" pathLength="100" d="'+arc(51,A0,A1)+'"/><path class="rc-ndl" d="M77 40L79.2 9L80.8 9L83 40Z"/></svg>';
}

R.start=function(host,opts){
 var o=Object.assign({},opts),time=o.mode==='time',rm=calm();
 if(o.seed==null)o.seed=(Math.random()*4294967296)>>>0;
 var S=C.create(o),p=S.p,L=bag(),alive=true,paused=false,manual=false,fired=false,muted=!!o.muted,lastFocus=document.activeElement;
 var ops='<b><i></i></b>'.repeat(3);
 var root=U.el('<div class="rc-root'+(time?' rc-time':'')+'" data-theme="'+S.T.theme+'">'
  +'<canvas class="rc-cv" aria-label="Litar lumba '+U.esc(o.track.name||'')+'"></canvas>'
  +'<div class="rc-hud"><div class="rc-top">'
  +'<button class="rc-ib" data-a="pause" aria-label="Jeda">'+U.icon('pause')+'</button>'
  +'<div class="rc-pos"'+(S.total<2?' hidden':'')+'><span>Kedudukan</span><b class="num"><em>1</em><small>/'+S.total+'</small></b></div>'
  +'<div class="rc-clk"><span>'+(time?'Baki masa':'Masa')+'</span><b class="num">0:00.0</b></div>'
  +'<button class="rc-ib" data-a="mute"></button></div>'
  +'<div class="rc-prog" aria-hidden="true"><i class="rc-pf"></i>'+S.gates.map(function(g){return'<u style="left:'+(g.z/S.L*100).toFixed(2)+'%"></u>'}).join('')+S.rivals.map(function(r){return'<s style="background:'+U.esc(r.color)+'"></s>'}).join('')+'<s class="rc-me"></s></div>'
  +'<div class="rc-ask" hidden><div class="rc-ah"><span></span><span class="num"></span></div><p aria-live="polite"></p><div class="rc-ops">'+ops+'</div><div class="rc-fuse"><i></i></div></div>'
  +'<div class="rc-fb" role="status"></div></div>'
  +'<div class="rc-mid" aria-live="assertive"></div>'
  +'<div class="rc-ctl"><button class="rc-b rc-l" data-k="left" aria-label="Pandu ke kiri">'+U.icon('left')+'</button><button class="rc-b rc-r" data-k="right" aria-label="Pandu ke kanan">'+U.icon('right')+'</button>'
  +'<button class="rc-b rc-brk" data-k="brake" aria-label="Brek"><span>BREK</span></button>'
  +'<button class="rc-b rc-n" data-k="nitro" aria-label="Nitro"><i></i>'+U.icon('bolt')+'<span>NITRO</span></button>'
  +'<div class="rc-spd">'+dial()+'<div><b class="num">0</b><span>km/j</span></div></div></div>'
  +'<div class="rc-pz" role="dialog" aria-modal="true" aria-label="Lumba dijeda" hidden><div><h2>Dijeda</h2><button class="btn go" data-a="resume">'+U.icon('play')+'Sambung</button><button class="btn" data-a="sound"></button><button class="btn" data-a="quit">'+U.icon('x')+'Keluar</button></div></div>'
  +'</div>');
 host.textContent='';host.appendChild(root);
 var $=function(s){return root.querySelector(s)},$$=function(s){return Array.from(root.querySelectorAll(s))};
 var cvs=$('.rc-cv'),ask=$('.rc-ask'),fb=$('.rc-fb'),mid=$('.rc-mid'),pz=$('.rc-pz'),posB=$('.rc-pos em'),pos=$('.rc-pos'),clk=$('.rc-clk'),clkB=$('.rc-clk b'),askN=$('.rc-ah span'),askD=$('.rc-ah .num'),askP=$('.rc-ask p'),chips=$$('.rc-ops b'),fuse=$('.rc-fuse i'),
  me=$('.rc-me'),rv=$$('.rc-prog s:not(.rc-me)'),pf=$('.rc-pf'),spd=$('.rc-spd b'),ndl=$('.rc-ndl'),av=$('.rc-arcv'),nv=$('.rc-nitv'),nb=$('.rc-n'),nbf=$('.rc-n i');
 var vo={car:o.car,calm:rm,top:0},view=C.view(cvs,S,vo),snd=audio();
 snd.mute(muted);
 function size(){if(!alive)return;var r=root.getBoundingClientRect();if(!r.width||!r.height)return;var a=ask.hidden;ask.hidden=false;vo.top=ask.getBoundingClientRect().bottom-r.top;ask.hidden=a;if(askI>=0&&!a)ratioFit(askP,askP.textContent);view.resize(r.width,r.height,globalThis.devicePixelRatio);if(!lp.on)view.draw(1)}

 /* --- kawalan --- */
 var key={},btn={},drag=null,inp={};
 function read(){
  if(o.autopilot)return S.pilot(o.autopilot);
  var l=key.left||btn.left,r=key.right||btn.right;
  inp.steer=(r?1:0)-(l?1:0);inp.target=drag&&!inp.steer?drag.t:null;
  inp.brake=!!(key.brake||btn.brake);inp.nitro=!!(key.nitro||btn.nitro);return inp;
 }
 function clear(){key={};btn={};drag=null;$$('.rc-on').forEach(function(b){b.classList.remove('rc-on')})}
 var MAP={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowDown:'brake',s:'brake',' ':'nitro',ArrowUp:'nitro',w:'nitro',Shift:'nitro'};
 L.on(window,'keydown',function(e){
  if(e.ctrlKey||e.metaKey||e.altKey)return;snd.unlock();
  if(e.key==='Escape'||e.key==='p'||e.key==='P'){e.preventDefault();if(!e.repeat)paused?api.resume():api.pause();return}
  if(paused){
   if(e.key==='Tab'){var f=$$('.rc-pz button'),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}
   return;
  }
  var k=MAP[e.key.length===1?e.key.toLowerCase():e.key];if(k){key[k]=true;e.preventDefault()}
 });
 L.on(window,'keyup',function(e){var k=MAP[e.key.length===1?e.key.toLowerCase():e.key];if(k)key[k]=false});
 L.on(window,'blur',clear);
 $$('.rc-b').forEach(function(b){
  var k=b.dataset.k,ids=new Set();
  function up(e){ids.delete(e.pointerId);if(!ids.size){btn[k]=false;b.classList.remove('rc-on')}}
  L.on(b,'pointerdown',function(e){e.preventDefault();snd.unlock();ids.add(e.pointerId);btn[k]=true;b.classList.add('rc-on');try{b.setPointerCapture(e.pointerId)}catch(_){}});
  L.on(b,'pointerup',up);L.on(b,'pointercancel',up);L.on(b,'lostpointercapture',up);
 });
 L.on(cvs,'pointerdown',function(e){snd.unlock();if(drag)return;drag={id:e.pointerId,x:e.clientX,p:p.x,t:p.x};try{cvs.setPointerCapture(e.pointerId)}catch(_){}});
 L.on(cvs,'pointermove',function(e){if(drag&&drag.id===e.pointerId){var w=Math.min(root.clientWidth,560);drag.t=U.clamp(drag.p+(e.clientX-drag.x)/(w*.3),-1.3,1.3)}});
 ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){L.on(cvs,n,function(e){if(drag&&drag.id===e.pointerId)drag=null})});
 L.on(root,'contextmenu',function(e){e.preventDefault()});
 L.on(root,'touchmove',function(e){e.preventDefault()},{passive:false});
 L.on(root,'click',function(e){
  var b=e.target.closest('[data-a]');if(!b)return;snd.unlock();var a=b.dataset.a;
  if(a==='pause')api.pause();else if(a==='resume')api.resume();else if(a==='mute'||a==='sound')mute();
  else if(a==='quit'){api.destroy();if(o.onQuit)o.onQuit()}
  if(a==='mute')b.blur();
 });
 L.on(document,'visibilitychange',function(){if(document.hidden)api.pause()});
 L.on(window,'resize',size);L.on(window,'orientationchange',size);
 var ro=typeof ResizeObserver==='function'?new ResizeObserver(size):null;

 function icons(){var m=$('[data-a=mute]');m.innerHTML=U.icon(muted?'mute':'sound');m.setAttribute('aria-label',muted?'Hidupkan bunyi':'Matikan bunyi');$('[data-a=sound]').innerHTML=U.icon(muted?'mute':'sound')+(muted?'Bunyi: mati':'Bunyi: hidup')}
 function mute(){muted=!muted;snd.mute(muted);icons();if(o.onMute)o.onMute(muted)}
 icons();

 /* --- HUD --- */
 var mem={};
 function txt(k,el,v){if(mem[k]!==v){mem[k]=v;el.textContent=v}}
 function sty(k,el,prop,v){if(mem[k]!==v){mem[k]=v;el.style[prop]=v}}
 function cls(k,el,c,v){v=!!v;if(mem[k]!==v){mem[k]=v;el.classList.toggle(c,v)}}
 var fbT=0,midT=0,askI=-1,askS=null,span=1;
 function feedback(kind,html,s){fb.className='rc-fb rc-show '+kind;fb.innerHTML=html;fbT=s}
 function big(html,c,s){mid.innerHTML='<div class="'+c+'">'+html+'</div>';midT=s}
 /* soalan sentiasa satu baris: kecilkan huruf hanya jika perlu */
 function ratioFit(el,t){el.classList.toggle('rc-sm',t.length>24);el.style.fontSize='';var w=el.scrollWidth,c=el.clientWidth;if(w>c)el.style.fontSize=Math.floor(parseFloat(getComputedStyle(el).fontSize)*c/w*10)/10+'px'}
 function hud(){
  if(!alive)return;
  var kmh=p.v*C.KMH,k1=Math.round(kmh),g=S.gates[S.gi],i;
  txt('spd',spd,k1);
  var fr=U.clamp(kmh/MAX,0,1);sty('nd',ndl,'transform','rotate('+(A0+90+(A1-A0)*fr).toFixed(1)+'deg)');
  sty('av',av,'strokeDasharray',(fr*100).toFixed(1)+' 200');sty('nv',nv,'strokeDasharray',(p.nitro*100).toFixed(1)+' 200');
  sty('nf',nbf,'transform','scaleY('+p.nitro.toFixed(3)+')');cls('nr',nb,'rc-rdy',p.nitro>.25);cls('no',nb,'rc-act',p.nitroOn);
  if(S.total>1)txt('pos',posB,S.place);
  if(time){var tl=S.phase==='count'?S.limit:Math.max(0,S.timeLeft);txt('clk',clkB,tl.toFixed(1));cls('low',clk,'rc-low',tl<8)}
  else{var ms=S.finished?S.timeMs:S.time*1000;txt('clk',clkB,U.time(ms).slice(0,-1))}
  var pc=function(z){return(U.clamp(z/S.L,0,1)*100).toFixed(1)+'%'};
  sty('me',me,'left',pc(p.z));sty('pf',pf,'transform','scaleX('+U.clamp(p.z/S.L,0,1).toFixed(3)+')');
  for(i=0;i<rv.length;i++)sty('r'+i,rv[i],'left',pc(S.rivals[i].z));
  if(S.gi!==askI){
   askI=S.gi;
   if(g){ask.hidden=false;ask.classList.remove('rc-end');txt('an',askN,'Gerbang '+(S.gi+1)+'/'+S.gates.length);txt('ap',askP,g.g.prompt);ratioFit(askP,g.g.prompt);chips.forEach(function(b,j){b.firstChild.textContent=g.g.options[j]});askS=null}
   else if(S.gates.length){ask.classList.add('rc-end');txt('an',askN,'Semua gerbang selesai');txt('ap',askP,'Pecut ke garisan penamat');ratioFit(askP,askP.textContent)}
   else ask.hidden=true;
   var from=S.gi?S.gates[S.gi-1].z:0;span=g?g.z-from:1;
  }
  if(g){
   var d=Math.max(0,g.z-p.z);txt('ad',askD,Math.ceil(d/10)*10+' m');sty('fu',fuse,'transform','scaleX('+U.clamp(d/span,0,1).toFixed(3)+')');cls('hot',ask,'rc-hot',d<p.v*2.4&&S.phase==='race');
   var ln=C.lane(p.x);if(ln!==askS){askS=ln;chips.forEach(function(b,j){b.classList.toggle('rc-sel',j===ln)})}
  }else if(mem.ad!==''){txt('ad',askD,'')}
 }
 
 function events(){
  var e;while((e=S.events.shift())){
   if(e.type==='beep'){big(e.n,'rc-cd',1);snd.beep()}
   else if(e.type==='go'){root.classList.remove('rc-pre');big('<b>MULA</b>'+(e.launch>=.9?'<span>Pelancaran sempurna</span>':e.launch<.35?'<span>Tayar berputar, pelancaran perlahan</span>':''),'rc-go',1.1);snd.go();view.fx.shake(.4);if(e.launch>=.9)view.fx.boost()}
   else if(e.type==='gate'){
    view.fx.gate(e);snd.gate(e.ok);
    var a=U.esc(e.gate.options[e.gate.correct]);
    if(e.ok)feedback('rc-ok',U.icon('check')+'<div><b>Betul</b>'+(time?'<em>+3 s</em>':'<em>Nitro bertambah</em>')+'</div>',1.7);
    else feedback(e.skip?'rc-skip':'rc-no',U.icon('x')+'<div><b>'+(e.skip?'Gerbang terlepas':'Jawapan '+a)+'</b>'+(time&&!e.skip?'<em>-2 s</em>':'')+'<p>'+U.esc(e.skip?'Pandu masuk salah satu lorong.':e.gate.explain||'')+'</p></div>',e.skip?2:3.8);
   }
   else if(e.type==='nitro'){view.fx.boost();snd.nitro()}
   else if(e.type==='bump'){view.fx.bump(e);snd.bump(e.hard)}
   else if(e.type==='place'){pos.classList.remove('rc-up','rc-dn');void pos.offsetWidth;pos.classList.add(e.to<e.from?'rc-up':'rc-dn')}
   else if(e.type==='finish'){
    root.classList.add('rc-done');fb.className='rc-fb';clear();snd.finish(S.won);
    if(S.won)view.fx.confetti();
    if(time)big(S.timeout?'<b>Masa tamat</b><span>Garisan penamat belum dilepasi</span>':'<b>Sampai</b><span>Baki '+S.timeLeft.toFixed(1)+' s</span>','rc-res '+(S.won?'rc-win':'rc-lose'),9);
    else big('<b>'+(S.timeout?'Tidak tamat':S.won?'Juara':'Tempat '+S.place)+'</b><span>'+(S.timeout?'Masa perlumbaan habis':U.time(S.timeMs))+'</span>','rc-res '+(S.won?'rc-win':'rc-lose'),9);
   }
  }
 }
 function tick(){
  if(!alive)return;
  S.step(S.phase==='race'?read():{});view.update(DT);events();
  if(!alive)return;
  if(fbT>0&&(fbT-=DT)<=0)fb.className='rc-fb';
  if(midT>0&&(midT-=DT)<=0)mid.textContent='';
  if(S.finished&&S.finT>=2.8&&!fired){
   fired=true;S.phase='done';lp.stop();snd.hush(true);view.draw(1);hud();
   if(o.onFinish)o.onFinish(S.result());
  }
 }
 var sf=0;
 function after(){hud();if(++sf%2===0)snd.engine(p.v,{t:S.t,count:S.phase==='count',boost:p.boostT>0||p.nitroOn,nitro:p.nitroOn,skid:p.skid&&p.v>20,dead:S.finished&&!S.won})}
 var lp=loop(view,tick,after,size);

 var api={
  pause:function(){
   if(!alive||paused||fired||S.finished)return;paused=true;clear();lp.stop();snd.hush(true);pz.hidden=false;$('[data-a=resume]').focus({preventScroll:true});
  },
  resume:function(){
   if(!alive||fired)return;manual=false;if(paused){paused=false;pz.hidden=true;snd.hush(false);var f=document.activeElement;if(f&&root.contains(f))f.blur()}snd.unlock();lp.start();
  },
  /* untuk ujian: majukan permainan s saat tanpa menunggu masa sebenar. Kitaran biasa berhenti sehingga resume(). */
  step:function(s){
   if(!alive)return;manual=true;lp.stop();
   for(var n=Math.round(s/DT);n>0&&alive&&!fired;n--)tick();
   if(alive){view.draw(1);hud()}
  },
  destroy:function(){
   if(!alive)return;alive=false;lp.stop();L.off();if(ro)ro.disconnect();snd.stop();view.free();root.remove();
   if(lastFocus&&lastFocus.isConnected&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(_){}
  },
  get state(){return{phase:S.phase,paused:paused,manual:manual,alive:alive,time:S.time,timeLeft:S.timeLeft,z:p.z,length:S.L,x:p.x,kmh:Math.round(p.v*C.KMH),nitro:p.nitro,place:S.place,total:S.total,gate:S.gi,gatesTotal:S.gates.length,gatesOk:S.gatesOk,muted:muted}}
 };
 root.classList.add('rc-pre');
 mid.innerHTML='<div class="rc-tip"><b>Pandu masuk lorong jawapan</b><span class="rc-tt">Anak panah atau seret untuk pandu</span><span class="rc-tk">Anak panah untuk pandu, Space untuk nitro</span></div>';midT=1.9;
 size();if(ro)ro.observe(root);hud();view.draw(1);
 fonts(function(){if(alive){view.refont();ratioFit(askP,askP.textContent);if(!lp.on)view.draw(1)}});
 lp.start();
 if(document.hidden)api.pause();
 return api;
};

/* Babak hidup untuk Home dan Ratio Master: kereta memandu sendiri, tiada HUD */
R.attract=function(host,o){
 var S=C.create({mode:'attract',track:o.track,car:o.car,stats:{top:70,accel:70,grip:80,nitro:60},gates:[],seed:o.seed}),p=S.p,L=bag(),alive=true;
 var cvs=document.createElement('canvas');cvs.className='rc-cv rc-att';cvs.setAttribute('aria-hidden','true');host.appendChild(cvs);
 var view=C.view(cvs,S,{car:o.car,calm:calm()}),sp=.5;
 function size(){if(!alive)return;var r=host.getBoundingClientRect();if(!r.width||!r.height)return;view.resize(r.width,r.height,globalThis.devicePixelRatio);if(!lp.on)view.draw(1)}
 function speed(){S.wantV=20+38*sp}
 function tick(){S.step({});view.update(DT);var e;while((e=S.events.shift()))if(e.type==='bump')view.fx.bump({hard:.2})}
 var lp=loop(view,tick,function(){},size);
 function vis(){if(!alive)return;if(document.hidden)lp.stop();else lp.start()}
 L.on(document,'visibilitychange',vis);L.on(window,'resize',size);
 var ro=typeof ResizeObserver==='function'?new ResizeObserver(size):null;if(ro)ro.observe(host);
 speed();p.v=S.wantV;size();vis();
 fonts(function(){if(alive)view.refont()});
 return{
  setSpeed:function(v){sp=U.clamp(+v||0,0,1);speed()},
  boost:function(){if(!alive)return;p.boostT=1.7;p.v+=4;view.fx.boost()},
  crash:function(){if(!alive)return;p.boostT=0;p.crashT=1.5;p.v*=.7;view.fx.crash()},
  step:function(s){if(!alive)return;lp.stop();for(var n=Math.round(s/DT);n>0;n--)tick();view.draw(1)},
  destroy:function(){if(!alive)return;alive=false;lp.stop();L.off();if(ro)ro.disconnect();view.free();cvs.remove()}
 };
};
})();
