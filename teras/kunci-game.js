/* Kunci game yang belum dilancarkan (Dunia Math dan MathArena).
   Untuk lancarkan semua: tukar true kepada false, naikkan CACHE dalam sw.js, push.
   Peranti cikgu: buka /game/?cikgu=1 sekali untuk buka kunci, ?cikgu=0 untuk kunci semula. */
var TM_KUNCI=true;
(function(){
  var b=false,h=document.documentElement;
  try{var q=new URLSearchParams(location.search).get('cikgu');if(q==='1')localStorage.setItem('terokamath-uji','1');if(q==='0')localStorage.removeItem('terokamath-uji');b=localStorage.getItem('terokamath-uji')==='1'}catch(e){}
  if(b)TM_KUNCI=false;
  if(TM_KUNCI&&!h.hasAttribute('data-senarai-game'))location.replace('../game/index.html');
})();
