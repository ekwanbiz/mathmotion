/* Fungsi kecil yang dikongsi semua modul. Tiada DOM pada masa muat, boleh diuji dalam Node. */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{};
var U=RR.U={};
U.gcd=function(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a};
U.lcm=function(a,b){return a/U.gcd(a,b)*b};
U.simp=function(arr){var g=arr.reduce(U.gcd);return arr.map(function(x){return x/g})};
U.same=function(a,b){return a.length===b.length&&U.simp(a).join()===U.simp(b).join()};
U.r=function(arr){return arr.join(' : ')};
U.clamp=function(x,a,b){return x<a?a:x>b?b:x};
/* rng(seed) memulangkan fungsi () => [0,1). Tanpa seed: Math.random */
U.rng=function(seed){if(seed==null)return Math.random;var s=seed>>>0;return function(){s=(s+0x6D2B79F5)>>>0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
U.int=function(rng,a,b){return a+Math.floor(rng()*(b-a+1))};
U.pick=function(rng,arr){return arr[Math.floor(rng()*arr.length)]};
U.shuffle=function(rng,arr){arr=arr.slice();for(var i=arr.length-1;i>0;i--){var j=Math.floor(rng()*(i+1)),t=arr[i];arr[i]=arr[j];arr[j]=t}return arr};
/* Selamatkan teks untuk HTML; nisbah seperti 1 : 3 tidak dipecahkan ke baris baharu */
U.esc=function(s){return String(s).replace(/(\d|\?) : (?=\d|\?)/g,'$1\u00a0:\u00a0').replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})};
U.time=function(ms){var t=Math.max(0,Math.round(ms/10)),m=Math.floor(t/6000),s=Math.floor(t/100)%60,c=t%100;return m+':'+String(s).padStart(2,'0')+'.'+String(c).padStart(2,'0')};
U.icon=function(n,cls){return'<svg class="ic '+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(RR.ICONS[n]||'')+'</svg>'};
/* ratioBar([2,3],['40','60']) -> HTML bar nisbah. labels lalai = nombor bahagian */
U.ratioBar=function(parts,labels){return'<div class="rbar" role="img" aria-label="Nisbah '+U.r(parts)+'">'+parts.map(function(p,i){return'<i style="flex:'+p+' 1 0;--n:'+Math.min(p,24)+'"><b>'+U.esc(labels?labels[i]:p)+'</b></i>'}).join('')+'</div>'};
/* el('<div>..</div>') -> elemen DOM */
U.el=function(html){var t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};
})();
