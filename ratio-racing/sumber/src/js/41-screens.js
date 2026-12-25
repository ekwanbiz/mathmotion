/* Skrin HOME, RACE, CHALLENGE dan PROFILE, serta aliran lumba: soalan pit > grid > lumba > keputusan. */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{};
var U=RR.U,UI=RR.UI,D=RR.Data,S=RR.Screens=RR.Screens||{};
var GATES={race:6,time:5,boss:6},esc=U.esc,ic=U.icon;
var COACH={
 tulis:'Tulis kuantiti ikut susunan yang disebut dalam soalan. Unit mesti sama.',
 termudah:'Bahagi setiap sebutan dengan FSTB sehingga tiada faktor sepunya lagi.',
 setara:'Darab atau bahagi setiap sebutan dengan nombor yang sama.',
 nilai:'Cari pengganda daripada sebutan yang diketahui, kemudian guna pada sebutan satu lagi.',
 tiga:'Ketiga-tiga sebutan mesti didarab atau dibahagi dengan nombor yang sama.',
 bahagi:'Jumlahkan bahagian, cari nilai satu bahagian, kemudian darab.',
 banding:'Samakan satu sebutan dahulu, kemudian banding sebutan yang satu lagi.',
 berayat:'Tulis nisbah daripada cerita dahulu, kemudian cari nilai satu bahagian.',
 gabung:'Samakan sebutan yang dikongsi oleh kedua-dua nisbah, kemudian gabungkan.'};

/* ---------- pembersihan: setiap skrin ada satu skop ---------- */
var sc=null;
function scope(){
 end();UI.clearToasts();var off=[];
 sc={add:function(f){off.push(f)},later:function(f,ms){var t=setTimeout(f,ms);off.push(function(){clearTimeout(t)})},
  end:function(){off.splice(0).reverse().forEach(function(f){f()})}};
 return sc;
}
function end(){if(sc){sc.end();sc=null}}
function on(el,sel,fn){el.querySelectorAll(sel).forEach(function(b){b.addEventListener('click',function(e){fn(b,e)})})}
function st(){return RR.Store.get()}
function ids(a){return(a||[]).map(function(x){return x.id||x})}
function car(){return D.by('cars',st().car)||D.cars[0]}
function setup(t){return Object.assign({},RR.Setup.defaults(t),st().setups[t.id])}
function comps(){return ids(RR.Store.unlockedComponents())}
function tuned(t){var d=st().tuned[t.id]||{};return comps().filter(function(c){return d[c]})}
function stats(t,full){var s=setup(t),c=comps();
 if(full){c=ids(D.components);c.forEach(function(k){s[k]=RR.Setup.target(t,k)})}
 return RR.Setup.stats(car(),t,s,c)}
function art(c,w){return RR.Art&&RR.Art.carSide?RR.Art.carSide(c,{w:w}):''}
function attract(host,o){try{var a=RR.Race.attract(host,o);sc.add(function(){a.destroy()});return a}catch(e){host.classList.add('ui-noscene');host.innerHTML=scene(o.track.theme)+art(o.car,320);return null}}
function secs(ms){return U.time(ms)}

/* ---------- lukisan: tanda nama, peta litar, pemandangan trek ---------- */
/* RATIO ada 5 huruf, RACING ada 6: bar di tengah ialah nisbah 5 : 6 yang sebenar. */
function wordmark(){
 var c='',i,u=50;
 for(i=0;i<11;i++)c+='<path d="M'+(i*u+(i>4?6:0))+' 0h'+(u-5)+'v13h-'+(u-5)+'z" fill="'+(i<5?'var(--cyan)':'var(--orange)')+'"/>';
 return'<svg class="ui-word" viewBox="0 0 640 268" role="img" aria-label="Ratio Racing"><g font-family="Barlow Condensed" font-weight="800" font-style="italic" font-size="148" fill="#fff" stroke="#070d1f" stroke-width="14" stroke-linejoin="round" paint-order="stroke">'+
  '<text x="66" y="108" textLength="430" lengthAdjust="spacingAndGlyphs">RATIO</text><text x="12" y="252" textLength="562" lengthAdjust="spacingAndGlyphs">RACING</text></g>'+
  '<g transform="translate(48 122) skewX(-14)">'+c+'</g></svg>';
}
var MAPS={
 kl:'M12 44 14 20q1-8 9-8h52q10 0 10 9t-9 10l-22 2q-8 1-9 7t-9 7H20q-8 0-8-3z',
 langkawi:'M10 34C10 16 26 8 42 12s18 14 30 10 20 2 16 14-18 18-34 14-14-8-24-4-20 2-20-12z',
 cameron:'M12 48q-4-10 6-13t6-11 4-13 14 2 6 13 10 5 5-13 13-9 6 14-7 12 7 10-7 10-13-5-13-3-15 6-32-5z',
 titiwangsa:'M10 40 30 14q4-5 10-3l42 12q9 3 5 11l-7 13q-3 6-10 4L58 47q-6-2-8-8t-8-4l-14 11q-14 8-18-6z',
 sepang:'M10 22q0-10 10-10h46q9 0 9 6t-9 7H48q-6 1-5 6t8 4l28-6q10-1 9 8t-10 10L30 52q-10 1-9-8t-3-10-8-12z'};
function map(id,cls){return'<svg class="ui-map '+(cls||'')+'" viewBox="0 0 98 62" aria-hidden="true"><path d="'+MAPS[id]+'"/></svg>'}
function rect(x,y,w,h,f){return'<path fill="'+f+'" d="M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z"/>'}
function scene(theme){
 var r=U.rng(theme.length*97+5),h='',i,x,w,t,ground='#0a1430',road='#1a2748',edge='#21e0ff';
 if(theme==='city'){
  h=rect(0,0,400,200,'#0b1536');
  for(x=0;x<400;x+=w+3){w=U.int(r,16,34);t=U.int(r,40,95);h+=rect(x,140-t,w,t,'#14224d');for(i=0;i<4;i++)h+=rect(x+4+U.int(r,0,w-9),146-t+i*13,3,4,i%3?'#5f7fd0':'#ff8a1f')}
  [150,186].forEach(function(a){h+='<path fill="#24387a" d="M'+a+' 140V62h3V46h3V34h3V24l2-14 2 14v10h3v12h3v16h3v78z"/>';for(i=0;i<8;i++)h+=rect(a+3,60+i*9,14,2,'#9fc2ff')});
  h+=rect(170,84,17,4,'#24387a')+'<path fill="#1d2f69" d="M289 140V52h-7l3-10h6l1-22 1 22h6l3 10h-7v88z"/>';
 }else if(theme==='coast'){
  h=rect(0,0,400,200,'#2a1f55')+rect(0,52,400,40,'#5a2f63')+rect(0,82,400,30,'#a8485a')+'<circle cx="250" cy="106" r="34" fill="#ffb35c"/>'+rect(0,108,400,40,'#183468');
  for(i=0;i<6;i++)h+=rect(222+i*5,112+i*5,56-i*9,2,'#ffb35c');
  h+='<path fill="#1b1c48" d="M0 108q30-34 62-26t48 26zM318 108q26-22 48-20t34 8v12z"/>'+
   '<g fill="none" stroke="#0b1230" stroke-width="5" stroke-linecap="round"><path d="M58 150q6-46 22-72"/><path stroke-width="4" d="M80 78q-22-10-36 8M80 78q-8-20-28-18M80 78q12-18 30-10M80 78q20-2 26 16M80 78q4 10-4 24"/></g>';
  ground='#101c3e';
 }else if(theme==='hills'){
  h=rect(0,0,400,200,'#10244a')+'<circle cx="318" cy="38" r="15" fill="#dfe9ff"/><path fill="#1c3a62" d="M0 104 60 48l44 34 58-62 70 66 44-30 60 42 64-40v90H0z"/><path fill="#1c5650" d="M0 128q60-52 130-22t120-10 150 12v40H0z"/><path fill="#174540" d="M0 144q90-40 190-14t210-14v40H0z"/><g fill="none" stroke="#2f7a68" stroke-width="2">';
  for(i=0;i<4;i++)h+='<path d="M'+(18+i*8)+' '+(120+i*6)+'q50-28 104-9M'+(252+i*8)+' '+(112+i*7)+'q58-20 120-4"/>';
  h+='</g>';ground='#0d2a30';
 }else if(theme==='tunnel'){
  h=rect(0,0,400,200,'#0a1128');
  ['#1b2750','#16204a','#111a3c','#0c1430','#070d1f'].forEach(function(f,i){w=190-i*36;t=170-i*30;h+='<path fill="'+f+'" d="M'+(200-w)+' 150V'+(150-t/2)+'a'+w+' '+(t*.62)+' 0 0 1 '+(2*w)+' 0V150z"/>'});
  for(i=0;i<5;i++){w=170-i*33;h+='<path fill="'+(i%2?'#ff8a1f':'#ffc37d')+'" d="M'+(200-w)+' '+(92+i*9)+'l'+(16-i*3)+' 3v'+(7-i)+'l-'+(16-i*3)+' -2zM'+(200+w)+' '+(92+i*9)+'l-'+(16-i*3)+' 3v'+(7-i)+'l'+(16-i*3)+' -2z"/>'}
  ground='#0b1228';edge='#ff8a1f';
 }else{
  h=rect(0,0,400,200,'#0a1331');
  [40,130,270,360].forEach(function(a){h+=rect(a-1,34,3,106,'#2c3f78')+rect(a-15,26,31,12,'#2c3f78');for(i=0;i<4;i++)h+=rect(a-12+i*7,29,4,5,'#eef4ff')});
  h+=rect(0,112,400,30,'#17265a');for(i=0;i<90;i++)h+=rect(U.int(r,0,396),U.int(r,114,134),3,3,['#5f7fd0','#ff8a1f','#eef4ff','#21e0ff'][i%4]);
  h+='<path fill="#2a3f86" d="M60 104q36-34 72-8 34-30 70 0 36-30 70 0 36-26 70 8l-6 8H66z"/>';
  ground='#0e2036';edge='#ff5470';
 }
 return'<svg class="ui-scene" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+h+rect(0,138,400,62,ground)+
  '<path fill="'+road+'" d="M192 138h16l130 62H62z"/><path fill="'+edge+'" d="M192 138h1L70 200h-8zM208 138h-1l123 62h8z"/><path fill="#eef4ff" d="M199.500 142h1l1 8h-3zM198 157h4l2 12h-8zM195 178h10l4 22h-18z"/></svg>';
}
function head(t,sub,back){return'<header class="ui-head">'+(back?'<button type="button" class="ui-back" data-back aria-label="Kembali">'+ic('left')+'</button>':'')+'<div><h1>'+esc(t)+'</h1>'+(sub?'<p>'+sub+'</p>':'')+'</div></header>'}
function purse(){return'<span class="ui-coin">'+ic('coin')+'<b class="num">'+UI.fmt(st().coins)+'</b></span>'}

/* ================= HOME ================= */
S.home={mount:function(el){
 scope();var s=st(),l=RR.Store.levelInfo(),c=car();
 el.innerHTML='<section class="ui-title"><div class="ui-live"></div><div class="ui-shade"></div>'+
  '<header class="ui-top"><button type="button" class="ui-lvl" data-go="profile" aria-label="Level '+l.level+', buka profil"><b class="num">'+l.level+'</b><span><em>'+(s.name?esc(s.name):'Pelumba')+'</em>'+UI.xpBar()+'<small class="num">'+UI.fmt(l.into)+' / '+UI.fmt(l.need)+' XP</small></span></button>'+purse()+'</header>'+
  '<div class="ui-brand"><h1>'+wordmark()+'</h1><p>Master the Ratio. Own the Race.</p></div>'+
  '<div class="ui-menu"><button type="button" class="ui-play" data-go="race">'+ic('play')+'<span>PLAY</span></button>'+
  '<div><button type="button" class="btn" data-go="garage">'+ic('garage')+'GARAGE</button><button type="button" class="btn" data-go="profile">'+ic('gauge')+'MY PROGRESS</button></div></div></section>'+FOOT;
 on(el,'[data-go]',function(b){UI.go(b.dataset.go)});
 var a=attract(el.querySelector('.ui-live'),{car:c,track:lastTrack()});
 if(a&&a.setSpeed)a.setSpeed(UI.calm()?0:.55);
 if(!s.seenIntro)intro();
},unmount:end};
function intro(){
 UI.modal({title:'Selamat datang, pelumba',cls:'ui-intro',onClose:function(){RR.Store.set('seenIntro',true)},html:
  '<ol class="ui-how"><li>'+ic('gear')+'<span>Tala kereta dengan nisbah yang tepat.</span></li><li>'+ic('target')+'<span>Pandu melalui gerbang yang ada jawapan betul.</span></li><li>'+ic('bolt')+'<span>Jawapan betul mengisi nitro dan melajukan kereta.</span></li></ol>'+
  '<label class="ui-field"><span>Nama pelumba</span><input data-focus id="ui-name" maxlength="16" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="Contoh: Hana"></label>',
  actions:[{label:'Langkau'},{label:'Simpan nama',kind:'go',onClick:saveName}]});
 var i=document.getElementById('ui-name');
 i.onkeydown=function(e){if(e.key==='Enter')i.closest('.ui-box').querySelector('.btn.go').click()};
 function saveName(){var v=i.value.trim();
  if(!v){i.focus();i.placeholder='Tulis nama dahulu';return false}
  RR.Store.setName(v);RR.Store.set('seenIntro',true);var n=document.querySelector('.ui-lvl em');if(n)n.textContent=st().name;
 }
}
var TG='https://t.me/cgikhwann',FOOT='<footer class="ui-own"><div class="mk"><a class="tgk" href="'+TG+'" target="_blank" rel="noopener" aria-label="Komuniti Telegram Cikgu Ikhwan"><svg viewBox="0 0 240 240"><defs><linearGradient id="tgg" x1=".5" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#2AABEE"/><stop offset="1" stop-color="#229ED9"/></linearGradient></defs><circle cx="120" cy="120" r="120" fill="url(#tgg)"/><path fill="#fff" d="M54.3 118.8c35-15.2 58.3-25.3 70-30.2 33.3-13.9 40.3-16.3 44.8-16.4 1 0 3.2.2 4.7 1.4 1.2 1 1.5 2.3 1.7 3.3.2 1 .4 3.1.2 4.7-1.8 19-9.6 65.1-13.6 86.3-1.7 9-5 12-8.2 12.3-7 .6-12.3-4.6-19-9-10.6-6.9-16.5-11.2-26.8-18-11.9-7.8-4.2-12.1 2.6-19.1 1.8-1.800 32.5-29.8 33.1-32.3.1-.3.1-1.500-.6-2.1-.7-.6-1.7-.4-2.5-.2-1.1.2-17.9 11.4-50.6 33.5-4.8 3.3-9.1 4.9-13 4.8-4.3-.1-12.500-2.4-18.7-4.4-7.5-2.4-13.5-3.7-13-7.9.3-2.2 3.3-4.4 8.9-6.7z"/></svg></a>'+
 '<div><b class="mn">Ratio<span>Racing</span></b><span class="mp">Cikgu Ikhwan</span><a class="tgt" href="'+TG+'" target="_blank" rel="noopener">Sertai komuniti di Telegram →</a></div></div>'+
 '<p class="mc">© 2026 Ratio Racing · <span>Hak cipta terpelihara</span></p><p class="mc mj">Percuma untuk guru dan murid · Dilarang dijual</p></footer>';

/* ================= RACE ================= */
var pick={track:null};
function openTracks(){return ids(RR.Store.unlockedTracks())}
function lastTrack(){var o=openTracks();return D.by('tracks',o.indexOf(pick.track)>=0?pick.track:o[o.length-1])||D.tracks[0]}
S.race={mount:function(el,p){
 scope();if(p.track)pick.track=p.track;pick.track=lastTrack().id;
 if(p.start)return brief(el,{mode:'race',track:lastTrack(),difficulty:st().difficulty||'rookie'});
 draw();
 function draw(){
  var t=D.by('tracks',pick.track),open=openTracks(),df=st().difficulty||'rookie',tn=tuned(t),cs=comps(),best=st().races.best[t.id];
  el.innerHTML=head('Race','Pilih trek dan tahap soalan')+'<div class="ui-cols"><div>'+
   '<div class="ui-trk">'+scene(t.theme)+'<div class="ui-trkt"><h2>'+esc(t.name)+'</h2><p>'+esc(t.desc)+'</p></div>'+map(t.id)+
   '<span class="ui-best">'+(best?'Rekod <b class="num">'+secs(best)+'</b>':'Belum ada rekod')+'</span></div>'+
   '<div class="ui-tiles" role="group" aria-label="Trek">'+D.tracks.map(function(x){var o=open.indexOf(x.id)>=0;
    return'<button type="button" data-t="'+x.id+'" aria-pressed="'+(x.id===t.id)+'" class="'+(o?'':'lk')+'" aria-label="'+esc(x.name)+(o?'':', dibuka pada level '+x.level)+'">'+(o?map(x.id):ic('lock'))+'<span>'+(o?esc(x.name.split(' ').pop()):'Level '+x.level)+'</span></button>'}).join('')+'</div></div>'+
   '<div><div class="ui-seg" role="group" aria-label="Tahap soalan">'+D.difficulties.map(function(d){return'<button type="button" data-d="'+d.id+'" aria-pressed="'+(d.id===df)+'">'+d.name+'</button>'}).join('')+'</div>'+
   '<p class="ui-note">'+esc(D.by('difficulties',df).desc)+'.</p>'+
   '<div class="ui-tune"><div class="cr">'+art(car(),112)+'</div><div><b>'+esc(car().name)+'</b><span>'+tn.length+' daripada '+cs.length+' bahagian ditala untuk trek ini</span></div><button type="button" class="ui-link" data-tune>'+ic('garage')+'Tala</button></div>'+
   UI.statBars(stats(t),car().stats)+'<p class="ui-key">Garis putih ialah stat asas kereta.</p>'+
   '<div class="ui-go"><button type="button" class="btn go" data-start>START</button></div></div></div>';
  on(el,'[data-t]',function(b){var id=b.dataset.t;
   if(open.indexOf(id)<0){UI.toast(ic('lock')+'<span><b>'+esc(D.by('tracks',id).name)+'</b><br>Dibuka pada level '+D.by('tracks',id).level+'.</span>');return}
   pick.track=id;draw();el.querySelector('[data-t="'+id+'"]').focus({preventScroll:true})});
  on(el,'[data-d]',function(b){RR.Store.set('difficulty',b.dataset.d);draw();el.querySelector('[data-d="'+b.dataset.d+'"]').focus({preventScroll:true})});
  on(el,'[data-tune]',function(){UI.go('garage',{track:t.id})});
  on(el,'[data-start]',function(){brief(el,{mode:'race',track:t,difficulty:df})});
 }
},unmount:end};

/* ---------- soalan sebelum lumba ---------- */
/* cfg: {mode:'race'|'time'|'boss', track, difficulty, stage?} */
function brief(el,cfg){
 scope();UI.nav(false);window.scrollTo(0,0);
 var time=cfg.mode==='time',q,c=null;
 if(time)q=RR.Math.question({difficulty:cfg.difficulty,topic:cfg.stage.topic});
 else{c=U.pick(Math.random,comps());q=RR.Math.tuning({track:cfg.track,difficulty:cfg.difficulty,component:c});c=q.component||c}
 var co=c&&D.by('components',c),stat=co&&(co.stat==='all'?'semua stat':(UI.STATS.find(function(x){return x[0]===co.stat})||[])[1].toLowerCase());
 el.innerHTML='<section class="ui-pit"><header class="ui-pith"><button type="button" class="ui-back" data-back aria-label="Batal dan kembali">'+ic('x')+'</button><div><b>'+
  (time?'Peringkat '+cfg.stage.id+': '+esc(D.topics[cfg.stage.topic]):'Jurutera pit')+'</b><span>'+esc(cfg.track.name)+'</span></div></header>'+
  '<div class="ui-job">'+ic(time?'challenge':co.icon)+'<p>'+(time?'<b>Ingat:</b> '+esc(COACH[cfg.stage.topic]):'<b>'+esc(co.name)+'.</b> Kereta perlu ditala sebelum lampu hijau.')+'</p></div>'+
  '<div class="ui-lights" aria-hidden="true"><i></i><i></i><i></i></div><p class="ui-stake">Betul kali pertama: pelancaran penuh'+(time?'.':' dan +6 '+stat+'.')+'</p>'+
  '<div class="ui-qh"></div></section>';
 on(el,'[data-back]',function(){UI.go(time?'challenge':'race')});
 var li=el.querySelector('.ui-lights'),z=UI.quiz(el.querySelector('.ui-qh'),q,{next:'Ke grid permulaan',
  onAnswer:function(r){
   RR.Store.answer(q,r.ok,r.tries);
   cfg.launch=r.ok?(r.tries===1?1:.6):.2;cfg.bonus={comp:co,n:time||!r.ok?0:r.tries===1?6:3};
   li.className='ui-lights l'+(r.ok?(r.tries===1?3:2):1);
   el.querySelector('.ui-stake').textContent=r.ok?(r.tries===1?'Pelancaran penuh.':'Pelancaran sederhana.')+(cfg.bonus.n?' +'+cfg.bonus.n+' '+stat+' untuk perlumbaan ini.':''):'Pelancaran perlahan. Kamu masih boleh memintas di trek.';
  },onDone:function(){grid(el,cfg)}});
 sc.add(z.destroy);
}

/* ---------- grid permulaan ---------- */
function rivals(cfg){return cfg.mode==='boss'?[D.boss]:cfg.mode==='time'?[]:D.rivals.slice(0,cfg.difficulty==='elite'?5:4)}
function grid(el,cfg){
 scope();UI.nav(false);window.scrollTo(0,0);
 var rv=rivals(cfg),me=st().name||'Kamu',boss=cfg.mode==='boss',time=cfg.mode==='time';
 var goal=boss?'Tewaskan The Master untuk gelaran Ratio Legend.':time?'Sampai ke garisan penamat dalam '+cfg.stage.time+' saat.':'Tamatkan di tempat pertama.';
 el.innerHTML='<section class="ui-grid '+cfg.mode+'">'+scene(cfg.track.theme)+'<header><h1>'+esc(cfg.track.name)+'</h1><p>'+goal+'</p></header>'+
  '<div class="ui-vs"><div class="me">'+art(car(),260)+'<b>'+esc(me)+'</b><span>'+esc(car().name)+'</span></div>'+
  (rv.length?'<strong aria-hidden="true">VS</strong><ul>'+rv.map(function(r,i){return'<li style="--c:'+r.color+'">'+art(Object.assign({},D.cars[boss?4:(i+1)%5],{color:r.color}),boss?230:120)+'<b>'+esc(r.name)+'</b></li>'}).join('')+'</ul>':
   '<div class="ui-clock"><b class="num">'+cfg.stage.time+'</b><span>saat</span></div>')+'</div>'+
  '<ul class="ui-tip"><li>'+ic('target')+GATES[cfg.mode]+' gerbang nisbah. Lalu di lorong jawapan yang betul.</li><li>'+ic('bolt')+(time?'Betul +3 saat, salah -2 saat.':'Betul mengisi nitro, salah memperlahankan kereta.')+'</li>'+(time&&tuned(cfg.track).length<comps().length?'<li class="tn">'+ic('garage')+'<span>'+tuned(cfg.track).length+' daripada '+comps().length+' bahagian kereta ditala untuk trek ini.</span><button type="button" class="ui-link" data-tune>Tala dahulu</button></li>':'')+'</ul>'+
  '<button type="button" class="btn go" data-run>Mula lumba</button></section>';
 /* Lumba mesti bermula dalam sentuhan pengguna supaya iPhone membenarkan bunyi */
 on(el,'[data-tune]',function(){UI.go('garage',{track:cfg.track.id})});
 on(el,'[data-run]',function(){run(el,cfg)});
 el.querySelector('[data-run]').focus({preventScroll:true});
}

/* ---------- lumba ---------- */
function run(el,cfg){
 scope();
 var s=stats(cfg.track,cfg.mode==='boss'),b=cfg.bonus,s2={};
 UI.STATS.forEach(function(k){s2[k[0]]=s[k[0]]});
 if(b&&b.n&&b.comp){if(b.comp.stat==='all')UI.STATS.forEach(function(k){s2[k[0]]+=b.n/3});else s2[b.comp.stat]+=b.n}
 UI.STATS.forEach(function(k){s2[k[0]]=U.clamp(Math.round(s2[k[0]]),0,100)});
 var o={difficulty:cfg.difficulty,count:GATES[cfg.mode]};if(cfg.stage)o.topic=cfg.stage.topic;
 var gates=RR.Math.gates(o),h=UI.raceHost();
 var ctl=RR.Race.start(h,{mode:cfg.mode,track:cfg.track,car:car(),stats:s2,launch:cfg.launch==null?1:cfg.launch,rivals:rivals(cfg),difficulty:cfg.difficulty,gates:gates,timeLimit:cfg.stage&&cfg.stage.time,muted:!!st().muted,seed:Math.floor(Math.random()*1e9),
  onMute:function(m){RR.Store.set('muted',!!m)},
  onQuit:function(){UI.go(cfg.mode==='race'?'race':'challenge',cfg.mode==='boss'?{view:'master'}:{})},
  onFinish:function(res){
   (res.gateLog||[]).forEach(function(g,i){if(!g.topic){var m=gates.find(function(x){return x.prompt===g.prompt})||gates[i];if(m)g.topic=m.topic}});
   result(el,cfg,res)}});
 RR.UI.race=ctl;/* pengawal lumba semasa, untuk ujian */
 sc.add(function(){ctl.destroy();RR.UI.race=null;UI.dropHost()});
}

/* ---------- keputusan ---------- */
function result(el,cfg,res){
 var old=st().races.best[cfg.track.id],time=cfg.mode==='time',boss=cfg.mode==='boss',r;
 if(time)r=RR.Store.finishStage(cfg.stage.id,res);
 else if(boss)r=RR.Store.finishMaster({correct:8,bossWon:res.won,result:res});
 else r=RR.Store.finishRace({mode:'race',track:cfg.track.id,difficulty:cfg.difficulty,result:res});
 scope();UI.nav(false);window.scrollTo(0,0);
 var log=res.gateLog||[],bad=res.gatesTotal-res.gatesOk,rec=cfg.mode==='race'&&(!old||res.timeMs<old),stars=time?(res.won?r.stars||1:0):0;
 var nx=time&&res.won&&D.timeStages[cfg.stage.id],nextOpen=nx&&RR.Store.stageOpen(nx.id)&&stageReady(nx);
 var half=tuned(cfg.track).length<comps().length;
 var title=time?(res.won?'Peringkat '+cfg.stage.id+' tamat':'Masa tamat'):boss?(res.won?'Ratio Legend':'The Master menang'):res.won?'Kamu menang':res.place===2?'Tempat kedua':res.place===res.total?'Tempat terakhir':'Tempat ke-'+res.place;
 var say=time?(res.won?'Baki '+Math.max(0,res.timeLeft||0).toFixed(1)+' saat.':half?'Kereta belum ditala sepenuhnya untuk trek ini. Tala dahulu supaya lebih laju.':'Setiap gerbang betul menambah 3 saat.'):boss?(res.won?'8 soalan dan The Master, kedua-duanya selesai.':'Lapan soalan kamu sudah selesai. Cabar dia sekali lagi.'):
  res.won?(bad?'Tinggal '+bad+' gerbang lagi untuk larian sempurna.':'Semua gerbang betul.'):half?'Kereta belum ditala sepenuhnya untuk trek ini.':'Lepasi lebih banyak gerbang untuk nitro.';
 el.innerHTML='<section class="ui-res '+cfg.mode+(res.won?' win':' lose')+'"><header>'+
  (time?UI.stars(stars):'<div class="ui-place"><b class="num">'+res.place+'</b><span>/'+res.total+'</span></div>')+
  '<div><h1>'+title+'</h1><p>'+say+'</p></div></header>'+
  '<div class="ui-cols"><div>'+UI.rewards(r)+'<div class="ui-lvrow"><b>Level '+RR.Store.level()+'</b>'+UI.xpBar()+'</div>'+
  '<dl class="ui-facts"><div><dt>Masa</dt><dd class="num">'+secs(res.timeMs)+(rec?'<em>Rekod baharu</em>':'')+'</dd></div><div><dt>Laju tertinggi</dt><dd class="num">'+Math.round(res.topKmh)+' <small>km/j</small></dd></div></dl></div>'+
  '<div><h2>Gerbang nisbah</h2><div class="ui-gr"><span>'+res.gatesOk+' betul</span><span>'+bad+' terlepas</span></div>'+gateBar(res.gatesOk,bad)+
  '<ul class="ui-gl">'+log.map(function(g,i){var skip=g.chosen==null||g.chosen==='';
   return g.ok?'<li class="ok">'+ic('check')+'<span>'+esc(g.prompt)+'</span><b>'+esc(g.answer)+'</b></li>':
    '<li class="no"><button type="button" aria-expanded="false" data-g="'+i+'">'+ic('x')+'<span>'+esc(g.prompt)+'</span><em>Kenapa</em></button><div hidden><p>'+(skip?'Kamu tidak melalui mana-mana lorong.':'Kamu pilih <b class="w">'+esc(g.chosen)+'</b>.')+' Jawapan: <b class="r">'+esc(g.answer)+'</b></p><p>'+esc(g.explain||'')+'</p></div></li>'}).join('')+'</ul></div></div>'+
  '<div class="ui-acts"><button type="button" class="btn go" data-again>'+(nextOpen?'Peringkat '+nx.id:time?'Cuba lagi':boss?'Lawan sekali lagi':'Lumba lagi')+'</button>'+
  (openTracks().indexOf(cfg.track.id)>=0?'<button type="button" class="btn" data-tune>'+ic('garage')+'Tala kereta</button>':'<button type="button" class="btn" data-ch>'+ic('challenge')+'Challenge</button>')+
  '<button type="button" class="btn" data-home>'+ic('home')+'Home</button></div></section>';
 on(el,'[data-g]',function(b){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.nextElementSibling.hidden=!o});
 on(el,'[data-again]',function(){
  if(boss)return grid(el,cfg);
  if(nextOpen)return brief(el,stageCfg(nx));
  brief(el,{mode:cfg.mode,track:cfg.track,difficulty:cfg.difficulty,stage:cfg.stage})});
 on(el,'[data-tune]',function(){UI.go('garage',{track:cfg.track.id})});
 on(el,'[data-ch]',function(){UI.go('challenge')});
 on(el,'[data-home]',function(){UI.go('home')});
}
/* Bar betul : terlepas, lebar ikut nisbah sebenar */
function gateBar(ok,bad){return'<div class="ui-gb" role="img" aria-label="'+ok+' betul, '+bad+' terlepas">'+new Array(ok+1).join('<i class="ok"></i>')+new Array(bad+1).join('<i></i>')+'</div>'}

/* ================= CHALLENGE ================= */
function stageCfg(g){return{mode:'time',track:D.by('tracks',g.track),difficulty:g.difficulty,stage:g}}
/* Trek mesti sudah dibuka supaya murid boleh menala keretanya di garaj */
function stageReady(g){return openTracks().indexOf(g.track)>=0}
var chView='time';
S.challenge={mount:function(el,p){
 scope();if(p.view)chView=p.view;draw();
 function draw(){
  var m=st().modes,stars=m.time.stars||{},sum=D.timeStages.reduce(function(a,g){return a+(stars[g.id]||0)},0);
  el.innerHTML=head('Challenge')+'<div class="ui-seg two" role="group" aria-label="Jenis cabaran"><button type="button" data-v="time" aria-pressed="'+(chView==='time')+'">Time Attack</button><button type="button" data-v="master" aria-pressed="'+(chView==='master')+'">Ratio Master</button></div>'+
   (chView==='time'?time(stars,sum):master(m.master||{}));
  on(el,'[data-v]',function(b){chView=b.dataset.v;draw();el.querySelector('[data-v="'+chView+'"]').focus({preventScroll:true})});
  on(el,'[data-s]',function(b){var g=D.timeStages[+b.dataset.s-1];
   if(!RR.Store.stageOpen(g.id))return UI.toast(ic('lock')+'<span>Tamatkan peringkat '+(g.id-1)+' dahulu.</span>');
   if(!stageReady(g))return UI.toast(ic('lock')+'<span>Trek '+esc(D.by('tracks',g.track).name)+' dibuka pada level '+D.by('tracks',g.track).level+'.</span>');
   brief(el,stageCfg(g))});
  on(el,'[data-m]',function(){masterRun(el)});
  on(el,'[data-race]',function(){UI.go('race')});
 }
 function time(stars,sum){
  var next=D.timeStages.find(function(g){return!stars[g.id]&&RR.Store.stageOpen(g.id)&&stageReady(g)});
  return'<div class="ui-sum"><p>Sampai ke garisan sebelum masa tamat. Setiap peringkat menguji satu topik.</p><span>'+ic('star')+'<b class="num">'+sum+'</b>/30</span></div><ol class="ui-stg">'+D.timeStages.map(function(g){
   var t=D.by('tracks',g.track),o=RR.Store.stageOpen(g.id),rd=stageReady(g),ok=o&&rd;
   return'<li><button type="button" data-s="'+g.id+'" class="'+(ok?'':'lk')+(next&&next.id===g.id?' nx':'')+'"><b class="num">'+g.id+'</b><span><em>'+esc(D.topics[g.topic])+'</em><small>'+(o&&!rd?'Trek dibuka pada level '+t.level:esc(t.name)+' · <span class="num">'+g.time+' saat</span>')+'</small></span>'+(ok?UI.stars(stars[g.id]||0):ic('lock','lkic'))+'</button></li>'}).join('')+'</ol>';
 }
 function master(m){
  var open=RR.Store.level()>=D.masterLevel,b=m.best||0;
  return'<div class="ui-mst">'+scene('circuit')+'<div class="bossc">'+art(Object.assign({},D.cars[4],{color:D.boss.color,accent:'#ff5470'}),300)+'</div><div class="tx"><h2>'+(m.cleared?'Ratio Legend':'Lawan The Master')+'</h2><p>'+(m.cleared?'Kamu sudah menewaskan The Master. Gelaran ini milik kamu.':'Dia hanya menerima pencabar yang betul 8 kali berturut-turut.')+'</p></div></div>'+
   '<ul class="ui-rule"><li>'+ic('target')+'<span>8 soalan, semakin sukar, tanpa petunjuk.</span></li><li>'+ic('x')+'<span>Satu kesilapan menamatkan larian.</span></li><li>'+ic('gear')+'<span>8 betul: kereta ditala penuh, kemudian lawan The Master di Sepang.</span></li></ul>'+
   '<div class="ui-gr"><span>Rekod terbaik</span><span class="num">'+b+' / 8</span></div>'+gateBar(b,8-b)+
   '<div class="ui-go">'+(open?'<button type="button" class="btn go" data-m>Mula Ratio Master</button>':'<p class="ui-lockp">'+ic('lock')+'<span>Dibuka pada level '+D.masterLevel+'. Kamu di level '+RR.Store.level()+'.</span></p><button type="button" class="btn go" data-race>Kumpul XP di Race</button>')+'</div>';
 }
},unmount:end};

/* ---------- Ratio Master: 8 soalan di atas pemandangan lumba langsung ---------- */
function masterRun(el){
 scope();UI.nav(false);window.scrollTo(0,0);
 var qs=RR.Math.masterRun(),n=0;
 el.innerHTML='<section class="ui-run"><div class="ui-live"></div><header><button type="button" class="ui-back" data-back aria-label="Keluar">'+ic('x')+'</button><div><b class="num" data-n></b>'+gateBar(0,8)+'</div></header><div class="ui-rq"></div></section>';
 var a=attract(el.querySelector('.ui-live'),{car:car(),track:D.by('tracks','sepang')}),box=el.querySelector('.ui-rq'),me=sc;
 function sp(v){if(a)a.setSpeed(v)}
 on(el,'[data-back]',function(){
  UI.modal({title:'Keluar dari larian?',html:'<p>Larian ini akan tamat dengan '+n+' jawapan betul.</p>',actions:[{label:'Teruskan larian',kind:'cy'},{label:'Keluar',onClick:function(){if(n)RR.Store.finishMaster({correct:n,bossWon:false});UI.go('challenge',{view:'master'})}}]})});
 sp(.25);ask();
 function ask(){
  el.querySelector('[data-n]').textContent='Soalan '+(n+1)+' / 8';
  var q=qs[n],z=UI.quiz(box,q,{tries:1,auto:1100,next:'Lihat keputusan',
   onAnswer:function(r){
    RR.Store.answer(q,r.ok,r.tries);
    if(r.ok){n++;el.querySelectorAll('.ui-gb i')[n-1].className='ok';sp(.25+n*.75/8);if(a&&a.boost)a.boost()}
    else{sp(.1);if(a&&a.crash)a.crash()}
   },
   onDone:function(r){if(sc!==me)return;if(!r.ok)return over();if(n<8)return ask();ready()}});
  me.add(z.destroy);
 }
 function over(){
  var r=RR.Store.finishMaster({correct:n,bossWon:false});
  box.innerHTML='<div class="ui-over"><h1>'+n+' betul berturut-turut</h1><p>'+(n>=6?'Hampir. Cuba lagi sementara masih ingat.':'Ulang kaji topik <b>'+esc(D.topics[qs[n].topic]||'nisbah')+'</b>, kemudian cuba lagi.')+'</p>'+UI.rewards(r)+'<div class="ui-acts"><button type="button" class="btn go" data-re>Cuba lagi</button><button type="button" class="btn" data-ex>Challenge</button></div></div>';
  on(box,'[data-re]',function(){masterRun(el)});on(box,'[data-ex]',function(){UI.go('challenge',{view:'master'})});
 }
 function ready(){
  box.innerHTML='<div class="ui-over"><h1>8 daripada 8</h1><p>Kereta kamu kini ditala penuh. The Master menunggu di Sepang.</p><div class="ui-acts"><button type="button" class="btn go" data-boss>Lawan The Master</button></div></div>';
  on(box,'[data-boss]',function(){grid(el,{mode:'boss',track:D.by('tracks','sepang'),difficulty:'elite',launch:1})});
  box.querySelector('[data-boss]').focus({preventScroll:true});
 }
}

/* ================= PROFILE ================= */
S.profile={mount:function(el){scope();var all=false;draw();
 function draw(){
  var s=st(),l=RR.Store.levelInfo(),m=s.modes,best=s.races.best||{},sum=Object.keys(m.time.stars||{}).reduce(function(a,k){return a+m.time.stars[k]},0);
  var parts=D.tracks.reduce(function(a,t){return a+Object.keys(s.tuned[t.id]||{}).length},0),log=(s.answeredLog||[]).slice().sort(function(a,b){return b.t-a.t}),got=D.achievements.filter(function(a){return s.achievements[a.id]}).length;
  el.innerHTML='<header class="ui-me"><div class="ui-mec">'+art(car(),210)+'</div><div class="who"><h1>'+(s.name?esc(s.name):'Pelumba')+'</h1><button type="button" class="ui-link" data-name>'+(s.name?'Tukar nama':'Letak nama')+'</button></div>'+
   '<div class="lv"><b>Level '+l.level+'</b><span class="num">'+UI.fmt(l.into)+' / '+UI.fmt(l.need)+' XP</span>'+purse()+'</div>'+UI.xpBar()+'</header>'+
   '<div class="ui-cols"><div>'+
   '<section><h2>Rekod</h2><dl class="ui-facts four"><div><dt>Lumba</dt><dd class="num">'+s.races.played+'</dd></div><div><dt>Menang</dt><dd class="num">'+s.races.won+'</dd></div><div><dt>Cabaran betul</dt><dd class="num">'+UI.fmt(s.solved)+'</dd></div><div><dt>Laju tertinggi</dt><dd class="num">'+Math.round(s.topKmh||0)+' <small>km/j</small></dd></div></dl>'+
   '<table class="ui-tab"><caption>Masa terbaik</caption>'+D.tracks.map(function(t){return'<tr><th scope="row">'+esc(t.name)+'</th><td class="num">'+(best[t.id]?secs(best[t.id]):'Belum ada')+'</td></tr>'}).join('')+'</table></section>'+
   '<section><h2>Penguasaan topik</h2><div class="ui-top9">'+Object.keys(D.topics).map(function(k){var t=s.topics[k]||{ok:0,total:0};
    return'<div class="'+(t.total?'':'nil')+'"><span>'+esc(D.topics[k])+'</span><b class="num">'+(t.total?t.ok+' / '+t.total:'Belum dicuba')+'</b><div class="t"><i style="width:'+(t.total?t.ok/t.total*100:0)+'%"></i></div></div>'}).join('')+'</div></section>'+
   '<section><h2>Kemajuan mod</h2><div class="ui-top9">'+[['Ratio Garage',parts,D.tracks.length*D.components.length,'bahagian ditala'],['Race Challenge',m.race.won,m.race.played,'menang'],['Time Attack',sum,D.timeStages.length*3,'bintang'],['Ratio Master',(m.master||{}).best||0,8,(m.master||{}).cleared?'Ratio Legend':'betul berturut-turut']].map(function(x){
    return'<div class="cy"><span>'+x[0]+'</span><b class="num">'+x[1]+' / '+x[2]+' <small>'+x[3]+'</small></b><div class="t"><i style="width:'+(x[2]?U.clamp(x[1]/x[2]*100,0,100):0)+'%"></i></div></div>'}).join('')+'</div></section></div>'+
   '<div><section><h2>Pencapaian <span class="num">'+got+' / '+D.achievements.length+'</span></h2><ul class="ui-ach">'+D.achievements.map(function(a){var g=s.achievements[a.id];
    return'<li class="'+(g?'on':'')+'"><i>'+ic(g?a.icon:'lock')+'</i><div><b>'+esc(a.name)+'</b><small>'+esc(a.desc)+'</small></div></li>'}).join('')+'</ul></section>'+
   '<section><h2>Cabaran terkini</h2>'+(log.length?'<ul class="ui-log">'+log.slice(0,all?50:6).map(function(x){return'<li class="'+(x.ok?'ok':'no')+'">'+ic(x.ok?'check':'x')+'<div><span>'+esc(x.prompt||'')+'</span><small>'+esc(D.topics[x.topic]||'')+(x.ok?', betul':', belum tepat')+'</small></div></li>'}).join('')+'</ul>'+(log.length>6?'<button type="button" class="btn" data-all>'+(all?'Tunjuk sedikit':'Tunjuk semua ('+Math.min(50,log.length)+')')+'</button>':''):'<p class="ui-note">Belum ada. Jawab satu cabaran dan ia akan muncul di sini.</p><button type="button" class="btn" data-race>Pergi ke Race</button>')+'</section>'+
   '<section><h2>Tetapan</h2><button type="button" class="ui-sw" role="switch" aria-checked="'+!s.muted+'" data-snd>'+ic(s.muted?'mute':'sound')+'<span>Bunyi</span><i></i></button><button type="button" class="ui-sw rs" data-reset>'+ic('reset')+'<span>Padam semua kemajuan</span>'+ic('right')+'</button></section></div></div>';
  on(el,'[data-name]',rename);on(el,'[data-reset]',reset);on(el,'[data-race]',function(){UI.go('race')});
  on(el,'[data-all]',function(){all=!all;draw();el.querySelector('[data-all]').focus({preventScroll:true})});
  on(el,'[data-snd]',function(){RR.Store.set('muted',!st().muted);draw();el.querySelector('[data-snd]').focus({preventScroll:true})});
 }
 function rename(){
  UI.modal({title:'Nama pelumba',html:'<label class="ui-field"><span>Nama, maksimum 16 huruf</span><input data-focus id="ui-name" maxlength="16" autocomplete="off" autocapitalize="words" enterkeyhint="done" value="'+esc(st().name||'')+'"></label>',
   actions:[{label:'Batal'},{label:'Simpan',kind:'go',onClick:function(){RR.Store.setName(i.value);draw()}}]});
  var i=document.getElementById('ui-name');i.select();
  i.onkeydown=function(e){if(e.key==='Enter')i.closest('.ui-box').querySelector('.btn.go').click()};
 }
 function reset(){
  var t=0,done=false,m=UI.modal({title:'Padam semua kemajuan?',cls:'ui-reset',onClose:function(){clearTimeout(t)},html:'<p>Level, syiling, kereta, talaan dan pencapaian akan hilang. Tindakan ini tidak boleh dibatalkan.</p><label class="ui-field"><span>Taip RESET</span><input id="ui-rs" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><p class="or">atau tekan dan tahan butang di bawah selama 2 saat</p><button type="button" class="ui-hold" data-hold><i></i><span>Tahan untuk padam</span></button>',actions:[{label:'Batal',kind:'cy'}]});
  var b=m.el.querySelector('[data-hold]'),i=m.el.querySelector('#ui-rs');
  function go(){if(done)return;done=true;clearTimeout(t);RR.Store.reset();pick.track=null;chView='time';m.close(true);UI.go('home');UI.toast(ic('reset')+'<span>Kemajuan telah dipadam.</span>')}
  function typed(){return i.value.trim().toUpperCase()==='RESET'}
  function up(){clearTimeout(t);b.classList.remove('on')}
  i.oninput=function(){b.classList.toggle('rdy',typed());b.lastElementChild.textContent=typed()?'Padam sekarang':'Tahan untuk padam'};
  i.onkeydown=function(e){if(e.key==='Enter'&&typed())go()};
  b.onpointerdown=function(){if(!typed()){b.classList.add('on');t=setTimeout(go,2000)}};
  b.onpointerup=b.onpointerleave=b.onpointercancel=up;b.oncontextmenu=function(e){e.preventDefault()};
  b.onclick=function(e){if(typed())go();else if(!done&&!e.detail)i.focus()};
  sc.add(up);
 }
},unmount:end};
})();
