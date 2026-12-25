/* Rangka app: navigasi antara skrin, toast, dialog, kuiz, penerangan dan ganjaran. Awalan CSS: ui- */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{};
var U=RR.U,UI=RR.UI={};
RR.Screens=RR.Screens||{};
var NAV=[['home','HOME'],['race','RACE'],['garage','GARAGE'],['challenge','CHALLENGE'],['profile','PROFILE']];
var app,view,nav,toasts,cur=null,host=null,modals=[];

UI.STATS=[['top','Laju'],['accel','Pecutan'],['grip','Cengkaman'],['nitro','Nitro']];
UI.fmt=function(n){return String(Math.round(n||0)).replace(/\B(?=(\d{3})+$)/g,',')};
UI.calm=function(){return!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)};

/* ---------- rangka ---------- */
UI.init=function(root){
 app=root;
 app.innerHTML='<div class="ui-app"><main class="ui-view" id="ui-view" tabindex="-1"></main><nav class="ui-nav" aria-label="Menu utama">'+
  NAV.map(function(n){return'<button type="button" data-go="'+n[0]+'">'+U.icon(n[0])+'<span>'+n[1]+'</span></button>'}).join('')+
  '</nav></div><div class="ui-toasts" role="status" aria-live="polite"></div>';
 view=app.querySelector('.ui-view');nav=app.querySelector('.ui-nav');toasts=app.querySelector('.ui-toasts');
 nav.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b)UI.go(b.dataset.go)});
 window.addEventListener('hashchange',function(){var n=location.hash.slice(1);if(n!==cur&&isScreen(n))UI.go(n)});
};
function isScreen(n){return NAV.some(function(x){return x[0]===n})}
UI.go=function(name,params){
 if(!isScreen(name)||!RR.Screens[name])name='home';
 modals.slice().forEach(function(m){m.close(true)});
 if(cur&&RR.Screens[cur].unmount)RR.Screens[cur].unmount();
 UI.dropHost();
 cur=name;UI.nav(true);
 view.innerHTML='';view.className='ui-view ui-v-'+name;
 nav.querySelectorAll('button').forEach(function(b){
  if(b.dataset.go===name)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 window.scrollTo(0,0);
 RR.Screens[name].mount(view,params||{});
 /* Butang Back telefon kembali ke skrin sebelumnya, bukan keluar dari game */
 if(location.hash.slice(1)!==name){try{location.hash=name}catch(e){}}
};
UI.current=function(){return cur};
UI.nav=function(on){app.firstElementChild.classList.toggle('ui-full',!on)};

/* ---------- div skrin penuh untuk RR.Race ---------- */
UI.raceHost=function(){UI.dropHost();host=U.el('<div class="ui-racehost"></div>');document.body.appendChild(host);document.documentElement.classList.add('ui-lock');return host};
UI.dropHost=function(){if(host){host.remove();host=null}if(!modals.length)document.documentElement.classList.remove('ui-lock')};

/* ---------- toast ---------- */
UI.toast=function(html){
 var t=U.el('<div class="ui-toast">'+html+'</div>');toasts.appendChild(t);
 while(toasts.children.length>3)toasts.firstChild.remove();
 setTimeout(function(){t.classList.add('out');setTimeout(function(){t.remove()},260)},3400);
};

UI.clearToasts=function(){toasts.innerHTML=''};

/* ---------- dialog ---------- */
var mid=0;
UI.modal=function(o){
 var id='ui-m'+(++mid),dis=o.dismissable!==false,last=document.activeElement,acts=o.actions||[],open=true;
 var el=U.el('<div class="ui-modal"><div class="ui-box '+(o.cls||'')+'" role="dialog" aria-modal="true" aria-labelledby="'+id+'" tabindex="-1">'+
  '<header><h2 id="'+id+'">'+U.esc(o.title)+'</h2>'+(dis?'<button type="button" class="ui-x" aria-label="Tutup">'+U.icon('x')+'</button>':'')+'</header>'+
  '<div class="ui-mb">'+(o.html||'')+'</div>'+
  (acts.length?'<footer>'+acts.map(function(a,i){return'<button type="button" class="btn '+(a.kind||'')+'" data-i="'+i+'">'+U.esc(a.label)+'</button>'}).join('')+'</footer>':'')+'</div></div>');
 var box=el.firstElementChild;
 function close(silent){
  if(!open)return;open=false;
  document.removeEventListener('keydown',key,true);el.remove();modals.splice(modals.indexOf(m),1);
  if(!modals.length&&!host)document.documentElement.classList.remove('ui-lock');
  if(last&&last.isConnected&&!silent)last.focus({preventScroll:true});
  if(o.onClose&&!silent)o.onClose();
 }
 function key(e){
  if(modals[modals.length-1]!==m)return;
  if(e.key==='Escape'&&dis){e.preventDefault();e.stopPropagation();close()}
  if(e.key!=='Tab')return;
  var f=[].slice.call(box.querySelectorAll('button:not(:disabled),input,a[href]')).filter(function(x){return x.offsetParent});
  if(!f.length)return e.preventDefault();
  var a=f[0],z=f[f.length-1],n=document.activeElement;
  if(e.shiftKey?(n===a||n===box):n===z){e.preventDefault();(e.shiftKey?z:a).focus()}
  else if(!box.contains(n)){e.preventDefault();a.focus()}
 }
 el.addEventListener('click',function(e){
  if(e.target===el&&dis)return close();
  if(e.target.closest('.ui-x'))return close();
  var b=e.target.closest('footer [data-i]');
  if(b){var a=acts[+b.dataset.i];
   /* onClick boleh pulangkan false supaya dialog kekal terbuka */
   if(!(a.onClick&&a.onClick(m)===false))close()}
 });
 var m={el:el,close:close};
 modals.push(m);document.addEventListener('keydown',key,true);
 document.body.appendChild(el);document.documentElement.classList.add('ui-lock');
 (box.querySelector('[data-focus]')||box).focus({preventScroll:true});
 return m;
};

/* ---------- penerangan ---------- */
UI.bar=function(parts,labels){
 var sum=parts.reduce(function(a,b){return a+b},0)||1,ok=true;
 labels=labels&&labels.length===parts.length?labels:parts;
 parts.forEach(function(p,i){if(String(labels[i]).length*9+12>p/sum*280)ok=false});
 if(ok)return U.ratioBar(parts,labels);
 var same=labels.every(function(l,i){return String(l)===String(parts[i])});
 return U.ratioBar(parts,parts.map(function(p){return p/sum*280>26?p:''}))+(same&&parts.every(function(p){return p/sum*280>26})?'':'<div class="ui-leg">'+labels.map(function(l,i){return'<span class="k'+i+'">'+U.esc(l)+'</span>'}).join('')+'</div>');
};
UI.explain=function(q){
 var v=q.visual,h='<div class="ui-exp">';
 if(v&&v.parts&&v.parts.length>1&&v.parts.every(function(p){return p>0}))h+=UI.bar(v.parts,v.labels);
 if(q.steps&&q.steps.length)h+='<ol>'+q.steps.map(function(s){return'<li>'+U.esc(s)+'</li>'}).join('')+'</ol>';
 if(q.answer!=null&&q.answer!=='')h+='<p class="ui-ans">Jawapan: <b>'+U.esc(q.answer)+'</b></p>';
 return h+'</div>';
};

/* ---------- kuiz ----------
   opts: tries (lalai 2), next (label butang), onAnswer({ok,tries}) sebaik soalan selesai, onDone({ok,tries}) selepas butang ditekan,
   auto (ms): jawapan betul terus ke soalan seterusnya tanpa penerangan. Pulangan {destroy}. */
UI.quiz=function(el,q,o){
 o=o||{};var max=o.tries||2,n=0,done=false,timer=0;
 var long=q.options.some(function(x){return String(x).length>13});
 el.innerHTML='<div class="ui-quiz"><p class="ui-q" tabindex="-1">'+U.esc(q.prompt).replace(/\n/g,'<br>')+'</p>'+
  '<div class="ui-opts'+(long?' one':'')+'">'+q.options.map(function(x,i){return'<button type="button" data-o="'+i+'"><i>'+'ABCD'[i]+'</i><span>'+U.esc(x)+'</span></button>'}).join('')+'</div>'+
  '<div class="ui-fb" aria-live="polite"></div></div>';
 var fb=el.querySelector('.ui-fb'),bs=el.querySelectorAll('[data-o]');
 function mark(i,ok){bs[i].classList.add(ok?'ok':'no');bs[i].disabled=true;bs[i].insertAdjacentHTML('beforeend',U.icon(ok?'check':'x'))}
 function finish(ok){
  var r={ok:ok,tries:n};done=true;
  bs.forEach(function(b){b.disabled=true});mark(q.correct,true);
  if(o.onAnswer)o.onAnswer(r);
  if(ok&&o.auto){fb.innerHTML='<p class="ui-say ok">Betul.</p>';timer=setTimeout(function(){o.onDone&&o.onDone(r)},o.auto);return}
  fb.innerHTML='<p class="ui-say '+(ok?'ok':'no')+'">'+(ok?(n===1?'Betul pada cubaan pertama.':'Betul pada cubaan kedua.'):'Belum tepat. Begini caranya:')+'</p>'+UI.explain(q)+
   '<button type="button" class="btn go ui-next">'+U.esc(o.next||'Teruskan')+U.icon('arrow')+'</button>';
  var nx=fb.querySelector('.ui-next');
  nx.onclick=function(){nx.disabled=true;o.onDone&&o.onDone(r)};
  nx.focus({preventScroll:true});
  nx.scrollIntoView({block:'nearest',behavior:UI.calm()?'auto':'smooth'});
 }
 el.querySelector('.ui-opts').onclick=function(e){
  var b=e.target.closest('[data-o]');if(!b||b.disabled||done)return;
  var i=+b.dataset.o;n++;
  if(i===q.correct)return finish(true);
  mark(i,false);
  if(n>=max)return finish(false);
  fb.innerHTML='<p class="ui-hint">'+U.icon('hint')+'<span>'+U.esc(q.hint)+'</span></p>';
  fb.scrollIntoView({block:'nearest'});
 };
 el.querySelector('.ui-q').focus({preventScroll:true});
 return{destroy:function(){clearTimeout(timer);done=true}};
};

/* ---------- ganjaran ----------
   Memulangkan HTML XP dan syiling, dan memainkan detik naik level / buka kunci / pencapaian di atas skrin semasa. */
var KIND={track:['race','Trek baharu'],car:['garage','Kereta baharu di bilik pameran'],component:['gear','Komponen baharu untuk ditala'],mode:['challenge','Mod baharu']};
UI.rewards=function(r){
 if(!r)return'';
 var up=r.levelAfter>r.levelBefore,un=r.unlocked||[],ac=(r.achievements||[]).map(function(a){return typeof a==='string'?RR.Data.by('achievements',a):(RR.Data.by('achievements',a.id)||a)}).filter(Boolean);
 if(up||un.length)setTimeout(function(){
  if(!cur)return;
  UI.modal({title:up?'Naik level':'Dibuka',cls:'ui-up',actions:[{label:'Teruskan',kind:'cy'}],html:
   (up?'<div class="ui-lv"><span>'+r.levelBefore+'</span>'+U.icon('arrow')+'<b class="num">'+r.levelAfter+'</b></div>':'')+
   '<ul class="ui-got">'+un.map(function(x){var k=KIND[x.type]||['star','Dibuka'];return'<li>'+U.icon(k[0])+'<div><b>'+U.esc(x.name)+'</b><small>'+k[1]+'</small></div></li>'}).join('')+ac.map(achLi).join('')+'</ul>'});
 },650);
 return'<div class="ui-rew"><span class="xp"><b class="num">+'+UI.fmt(r.xp)+'</b> XP</span>'+(r.coins?'<span class="co">'+U.icon('coin')+'<b class="num">+'+UI.fmt(r.coins)+'</b> syiling</span>':'')+'</div>'+(ac.length&&!up&&!un.length?'<ul class="ui-got in">'+ac.map(achLi).join('')+'</ul>':'');
};
function achLi(a){return'<li>'+U.icon(a.icon||'medal')+'<div><b>'+U.esc(a.name)+'</b><small>Pencapaian: '+U.esc(a.desc)+'</small></div></li>'}

/* ---------- serpihan kongsi ---------- */
UI.xpBar=function(){var l=RR.Store.levelInfo(),p=l.into/l.need;
 return'<div class="ui-xp" role="img" aria-label="XP '+l.into+' daripada '+l.need+'"><i style="width:'+U.clamp(p*100,0,100)+'%"></i></div>'};
UI.stars=function(n){var h='<span class="ui-stars" role="img" aria-label="'+n+' daripada 3 bintang">';for(var i=0;i<3;i++)h+=U.icon('star',i<n?'on':'');return h+'</span>'};
UI.statBars=function(s,base){return'<div class="ui-stats">'+UI.STATS.map(function(k){var v=Math.round(s[k[0]]),b=base&&base[k[0]];
 return'<div><span>'+k[1]+'</span><div class="t"><i style="width:'+v+'%"></i>'+(b?'<u style="left:'+b+'%"></u>':'')+'</div><b class="num">'+v+'</b></div>'}).join('')+'</div>'};
})();
