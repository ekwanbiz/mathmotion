/* Enjin talaan: nilai sasaran, pilihan nilai, kualiti dan kesan pada stats kereta. Tiada DOM. */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{},U=RR.U;
var S=RR.Setup={};
var BAL={pecutan:0,laju:1,cengkaman:2};
S.BAL=BAL;
function sum(a){return a.reduce(function(x,y){return x+y},0)}
S.total=function(t,c){return t.given[{power:'powerT',fuel:'fuelT',balance:'balanceT'}[c]]};
S.fixed=function(t,c){return t.given[{gear:'gearA',wheel:'wheelF'}[c]]};
S.target=function(t,c){
 var r=t.target[c];
 if(c==='gear'||c==='wheel')return S.fixed(t,c)/r[0]*r[1];
 var u=S.total(t,c)/sum(r);
 return c==='balance'?[r[0]*u,r[1]*u]:r[0]*u;
};
S.ratio=function(t,c,v){
 if(c==='gear'||c==='wheel')return[S.fixed(t,c),v];
 if(c==='balance')return[v[0],v[1],S.total(t,c)-v[0]-v[1]];
 return[v,S.total(t,c)-v];
};
/* Langkah slider: cukup halus supaya murid mengira, bukan meneka */
S.step=function(t,c){
 var g=S.target(t,c),i;
 if(c==='gear'||c==='wheel')return S.fixed(t,c)%2===0&&g%2===0?2:1;
 var all=c==='balance'?g.concat(S.total(t,c)):[g,S.total(t,c)];
 for(i=5;i>1;i--)if(all.every(function(x){return x%i===0}))return i;
 return 1;
};
S.range=function(t,c){
 var st=S.step(t,c),f=S.fixed(t,c),T=S.total(t,c);
 if(c==='gear')return{min:f,max:f+Math.floor((Math.min(f*3.5,60)-f)/st)*st,step:st};
 if(c==='wheel')return{min:f-8,max:f+24,step:st};
 var lo=Math.ceil(T*.05/st)*st;
 return{min:lo,max:T-(c==='balance'?2:1)*lo,step:st};
};
S.options=function(t,c){
 var r=S.range(t,c),o=[],a,b;
 for(a=r.min;a<=r.max;a+=r.step){
  if(c!=='balance')o.push(a);
  else for(b=r.min;a+b<=S.total(t,c)-r.min;b+=r.step)o.push([a,b]);
 }
 return o;
};
S.valid=function(t,c,v){
 if(c==='balance')return Array.isArray(v)&&v.length===2&&S.options(t,c).some(function(o){return o[0]===v[0]&&o[1]===v[1]});
 return S.options(t,c).indexOf(v)>=0;
};
function snap(t,c,x){var r=S.range(t,c);return U.clamp(r.min+Math.round((x-r.min)/r.step)*r.step,r.min,r.max)}
S.defaults=function(t){
 var b=snap(t,'balance',S.total(t,'balance')/3);
 return{gear:snap(t,'gear',S.fixed(t,'gear')*1.5),wheel:S.fixed(t,'wheel'),power:snap(t,'power',S.total(t,'power')/2),fuel:snap(t,'fuel',S.total(t,'fuel')/2),balance:[b,b]};
};
function err(t,c,v){
 var p=S.ratio(t,c,v),g=t.target[c],sp=sum(p),sg=sum(g);
 return p.reduce(function(e,x,i){return e+Math.abs(x/sp-g[i]/sg)},0);
}
/* 1 hanya jika nisbah tepat. Hampir tepat paling tinggi 0.8, talaan asal 0. */
S.quality=function(t,c,v){
 if(U.same(S.ratio(t,c,v),t.target[c]))return 1;
 return .8*U.clamp(1-err(t,c,v)/err(t,c,S.defaults(t)[c]),0,1);
};
var OWN={top:'wheel',accel:'gear',grip:'power',nitro:'fuel'};
S.stats=function(car,t,setup,unlocked){
 var d=S.defaults(t),out={},tot=0;
 function q(c){return S.quality(t,c,setup&&setup[c]!=null?setup[c]:d[c])*2-1}
 unlocked=unlocked||[];
 var ids=unlocked.map(function(c){return c&&c.id||c}),bal=ids.indexOf('balance')>=0?q('balance'):null;
 Object.keys(OWN).forEach(function(k){
  var own=ids.indexOf(OWN[k])>=0?q(OWN[k]):0,f=bal===null?own:own*.75+bal*.25;
  out[k]=Math.round(U.clamp(car.stats[k]*(1+.25*f),0,100));tot+=out[k];
 });
 out.overall=Math.round(tot/4);
 return out;
};
})();
