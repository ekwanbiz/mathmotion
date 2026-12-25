/* Mula app apabila halaman sedia. Dalam Node (ujian) fail ini tidak berbuat apa-apa. */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{};
RR.boot=function(){
 var n=location.hash.slice(1);
 RR.UI.init(document.getElementById('app'));
 RR.UI.go(RR.Screens[n]&&RR.Store.get().seenIntro?n:'home');
};
if(typeof document!=='undefined'){
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',RR.boot);else RR.boot();
}
})();
