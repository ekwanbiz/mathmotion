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
 function init(){
  document.querySelectorAll('.info').forEach(function(info){addI(info);new MutationObserver(function(){addI(info)}).observe(info,{childList:true})});
  document.querySelectorAll('svg[data-hp-txt]').forEach(function(svg){bigTxt(svg);new MutationObserver(function(){bigTxt(svg)}).observe(svg,{childList:true,subtree:true})});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
