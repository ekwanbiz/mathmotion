/* hp.js: bantuan paparan telefon untuk simulasi (lihat hp.css).
   - Butang (i) dalam kotak .info untuk tunjuk/sorok ayat panduan (.tip)
   - <svg data-hp-txt="1.4">: besarkan tulisan dalam rajah di telefon
   - tulisan SVG minimum 10.5px di telefon (ubah dengan data-hp-min="11" pada .stage; "0" = tutup)
   - <div class="stage" data-hp-zoom>: zum viewBox SVG supaya lukisan memenuhi kotak (telefon sahaja)
     data-hp-zoom="0.5" = had zum (lebar viewBox baharu >= 50% asal) */
(function(){
 var mq=window.matchMedia('(max-width:600px) and (orientation:portrait)');
 function addI(info){
  if(!info||!info.querySelector('.tip')||info.querySelector('.hp-i'))return;
  var b=document.createElement('button');b.className='hp-i';b.type='button';b.textContent='i';b.setAttribute('aria-label','Tunjuk panduan');
  b.onclick=function(){document.body.classList.toggle('hp-tip')};info.appendChild(b);
 }
 function attr(svg,n){var e=svg.closest('['+n+']');return e?parseFloat(e.getAttribute(n)):0}
 function bigTxt(svg){
  if(!mq.matches)return;
  var k=attr(svg,'data-hp-txt');
  if(k)svg.querySelectorAll('text:not([data-hpk])').forEach(function(t){
   var s=parseFloat(t.getAttribute('font-size'));if(s){t.setAttribute('font-size',(s*k).toFixed(1))}t.setAttribute('data-hpk','1')});
  minTxt(svg);
 }
 /* data-hp-min="11": tulisan kecil dibesarkan sehingga sekurang-kurangnya 11px di skrin */
 function minTxt(svg){
  var e=svg.closest('[data-hp-min]'),mn=e?parseFloat(e.getAttribute('data-hp-min')):10.5;if(!mn||!mq.matches)return;var m=svg.getScreenCTM();if(!m)return;
  svg.querySelectorAll('text').forEach(function(t){
   var tm=t.getScreenCTM();if(!tm)return;var sc=Math.sqrt(tm.a*tm.a+tm.b*tm.b);if(!sc)return;
   var fs=parseFloat(getComputedStyle(t).fontSize);if(!fs)return;
   if(fs*sc<mn-0.2)t.style.fontSize=(mn/sc).toFixed(2)+'px'});
 }
 var down=false,zq=0;
 function zoom(st){
  var svg=st.querySelector('svg');if(!svg)return;
  var v0=svg.getAttribute('data-hp-vb0');
  if(!mq.matches){if(v0){svg.setAttribute('viewBox',v0);svg.removeAttribute('data-hp-vb0')}return}
  if(down)return;
  if(!v0){v0=svg.getAttribute('viewBox');if(!v0)return;svg.setAttribute('data-hp-vb0',v0)}
  var o=v0.split(/[ ,]+/).map(Number),cur=svg.getAttribute('viewBox');svg.setAttribute('viewBox',v0);
  var m=svg.getScreenCTM();if(!m)return;var inv=m.inverse(),sb=svg.getBoundingClientRect();if(!sb.width||!sb.height)return;
  var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,SK={g:1,defs:1,tspan:1,stop:1,clipPath:1,pattern:1,marker:1,linearGradient:1,radialGradient:1,style:1,title:1,filter:1,mask:1};
  svg.querySelectorAll('*').forEach(function(e){
   if(SK[e.tagName]||e.closest('defs,pattern,clipPath,marker,mask,[data-hp-bg]')||e.hasAttribute('data-hp-bg'))return;
   var r=e.getBoundingClientRect();if(!r.width&&!r.height)return;
   var a=new DOMPoint(r.left,r.top).matrixTransform(inv),b=new DOMPoint(r.right,r.bottom).matrixTransform(inv);
   if(b.x-a.x>=o[2]*0.9&&b.y-a.y>=o[3]*0.9)return;
   if(a.x<x0)x0=a.x;if(a.y<y0)y0=a.y;if(b.x>x1)x1=b.x;if(b.y>y1)y1=b.y});
  if(x1<=x0)return;
  var pad=Math.max(x1-x0,y1-y0)*0.05+6;x0-=pad;y0-=pad;x1+=pad;y1+=pad;
  var w=x1-x0,h=y1-y0,ar=sb.width/sb.height,lim=parseFloat(st.getAttribute('data-hp-zoom'))||0.4;
  if(w/h<ar)w=h*ar;else h=w/ar;
  var mw=o[2]*lim;if(w<mw){h*=mw/w;w=mw}
  if(w>=o[2]*0.97&&h>=o[3]*0.97)return;
  /* kekalkan zum semasa jika lukisan masih muat dan tidak terlalu kecil (elak rajah melompat-lompat) */
  if(cur&&cur!==v0&&st.__hpAr===ar){var c=cur.split(/[ ,]+/).map(Number);
   if(x0>=c[0]&&y0>=c[1]&&x1<=c[0]+c[2]&&y1<=c[1]+c[3]&&w>c[2]*0.7){svg.setAttribute('viewBox',cur);return}}
  st.__hpAr=ar;
  var cx=(x0+x1)/2,cy=(y0+y1)/2;
  svg.setAttribute('viewBox',[cx-w/2,cy-h/2,w,h].map(function(n){return Math.round(n*10)/10}).join(' '));minTxt(svg);
 }
 function zoomSoon(st){if(zq)return;zq=requestAnimationFrame(function(){zq=0;zoom(st)})}
 function topflow(){
  var t=document.querySelector('.wrap>.top');if(!t)return;var on=false;
  for(var i=0;i<t.children.length;i++){var c=t.children[i];if(c.id==='sndslot'||c.classList.contains('snd-btn'))continue;if(c.offsetWidth&&c.offsetHeight)on=true}
  document.body.classList.toggle('hp-topflow',on);
 }
 /* baris grid .wrap: rajah (.stage/.main) = 1fr, yang lain auto */
 function rows(){
  var w=document.querySelector('.wrap');if(!w)return;
  if(!mq.matches){w.style.removeProperty('grid-template-rows');return}
  var r=[];for(var i=0;i<w.children.length;i++){var c=w.children[i],cs=getComputedStyle(c);
   if(cs.display==='none'||cs.position==='absolute'||c.tagName==='SCRIPT')continue;
   r.push(c.classList.contains('stage')||c.classList.contains('main')?'minmax(0,1fr)':'auto')}
  w.style.setProperty('grid-template-rows',r.join(' '),'important');
 }
 /* kecilkan rajah sedikit demi sedikit jika butang terkeluar skrin */
 var fitQ=0;
 function fit(){
  var w=document.querySelector('.wrap'),st=document.querySelector('.wrap .stage');if(!w||!st)return;
  if(!mq.matches){st.style.removeProperty('min-height');return}
  document.body.classList.remove('hp-scroll');st.style.removeProperty('height');
  var h=46;st.style.setProperty('min-height',h+'vh','important');
  var nx=st.nextElementSibling;while(nx&&(nx.offsetParent===null||getComputedStyle(nx).position==='absolute'))nx=nx.nextElementSibling;
  var over=function(){return w.scrollHeight>w.clientHeight+1||(nx&&st.getBoundingClientRect().bottom>nx.getBoundingClientRect().top+1)};
  while(h>38&&over()){h-=2;st.style.setProperty('min-height',h+'vh','important')}
  /* masih tak muat: rajah kekal besar, halaman boleh ditatal ke bawah */
  if(over()){document.body.classList.add('hp-scroll');st.style.setProperty('min-height','44vh','important');st.style.setProperty('height','44vh','important')}
 }
 function fitSoon(){if(fitQ)return;fitQ=requestAnimationFrame(function(){fitQ=0;fit()})}
 function init(){
  topflow();rows();fit();
  window.addEventListener('resize',fitSoon);
  document.querySelectorAll('.wrap>:not(.stage):not(.main)').forEach(function(e){new MutationObserver(fitSoon).observe(e,{childList:true,subtree:true})});
  if(mq.addEventListener)mq.addEventListener('change',function(){topflow();rows();fit()});
  document.querySelectorAll('.info').forEach(function(info){addI(info);new MutationObserver(function(){addI(info)}).observe(info,{childList:true})});
  document.querySelectorAll('svg[data-hp-txt]').forEach(function(svg){bigTxt(svg);new MutationObserver(function(){bigTxt(svg)}).observe(svg,{childList:true,subtree:true})});
  document.querySelectorAll('.wrap .stage').forEach(function(st){var f=function(){st.querySelectorAll('svg').forEach(bigTxt)};f();new MutationObserver(f).observe(st,{childList:true,subtree:true})});
  document.querySelectorAll('.stage[data-hp-zoom]').forEach(function(st){
   st.addEventListener('pointerdown',function(){down=true},true);
   window.addEventListener('pointerup',function(){if(down){down=false;zoomSoon(st)}});
   window.addEventListener('pointercancel',function(){down=false});
   zoomSoon(st);new MutationObserver(function(){zoomSoon(st)}).observe(st,{childList:true,subtree:true,characterData:true});
   window.addEventListener('resize',function(){zoomSoon(st)});
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
