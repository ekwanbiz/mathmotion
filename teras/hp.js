/* hp.js: bantuan paparan telefon untuk simulasi (lihat hp.css).
   - Butang (i) dalam kotak .info untuk tunjuk/sorok ayat panduan (.tip)
   - <svg data-hp-txt="1.4">: besarkan tulisan dalam rajah di telefon */
(function(){
 var mq=window.matchMedia('(max-width:600px) and (orientation:portrait)');
 function addI(info){
  if(!info||!info.querySelector('.tip')||info.querySelector('.hp-i'))return;
  var b=document.createElement('button');b.className='hp-i';b.type='button';b.textContent='i';b.setAttribute('aria-label','Tunjuk panduan');
  b.onclick=function(){document.body.classList.toggle('hp-tip')};info.appendChild(b);
 }
 function bigTxt(svg){
  var k=parseFloat(svg.getAttribute('data-hp-txt'));if(!k||!mq.matches)return;
  svg.querySelectorAll('text:not([data-hpk])').forEach(function(t){
   var s=parseFloat(t.getAttribute('font-size'));if(s){t.setAttribute('font-size',(s*k).toFixed(1))}t.setAttribute('data-hpk','1')});
 }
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
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
