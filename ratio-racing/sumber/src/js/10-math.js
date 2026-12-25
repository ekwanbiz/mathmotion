/* Penjana soalan nisbah. Tiada DOM. Setiap soalan membawa `check` (data mentah) supaya ujian boleh mengira semula jawapan. */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{};
var U=RR.U,int=U.int,pick=U.pick,r=U.r;
/* Julat nombor: sebutan nisbah lo-hi, pendarab k */
var LV={rookie:{lo:1,hi:6,k:[2,6]},pro:{lo:2,hi:9,k:[3,9]},elite:{lo:3,hi:12,k:[4,12]}};

/* ---------- alat asas ---------- */
function sum(a){return a.reduce(function(x,y){return x+y},0)}
function times(a,k){return a.map(function(x){return x*k})}
/* Jumlah bahagian yang mudah dibahagi dengan pengiraan mental */
function easy(n){return n<=12||[14,15,16,18,20,24,25,30].indexOf(n)>=0}
function whole(x){return x>0&&Math.floor(x)===x}
/* Ulang fn sehingga syarat dipenuhi (fn memulangkan null jika nombor tidak sesuai) */
function until(fn){for(var i=0;i<5000;i++){var v=fn();if(v)return v}throw new Error('RR.Math: tiada nombor yang sesuai')}
/* n sebutan tanpa faktor sepunya; dua sebutan sentiasa berbeza */
function terms(rng,d,n,ok){var L=LV[d];return until(function(){
 var a=[];for(var i=0;i<(n||2);i++)a.push(int(rng,L.lo,L.hi));
 if(a.reduce(U.gcd)!==1||a[0]===a[1]||(n===3&&(a[1]===a[2]||a[0]===a[2])))return null;
 return !ok||ok(a)?a:null})}
function kOf(rng,d){return int(rng,LV[d].k[0],LV[d].k[1])}
function desc(a){return a[0]>a[1]}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function unit(u){return u==='RM'?function(n){return'RM'+n}:function(n){return u?n+' '+u:String(n)}}

/* Jawapan betul + pengacau unik, susunan rawak. n = bilangan pilihan */
function choices(rng,ans,wrong,n){
 var out=[],seen={};seen[ans]=1;
 wrong.forEach(function(w){if(!seen[w]){seen[w]=1;out.push(w)}});
 if(out.length<n-1)throw new Error('RR.Math: pengacau tidak cukup untuk '+ans);
 var opts=U.shuffle(rng,[ans].concat(out.slice(0,n-1)));
 return{options:opts,correct:opts.indexOf(ans)}}
/* Pengacau nisbah: buang nisbah yang setara dengan jawapan, kecuali equiv=true (soalan bentuk termudah) */
function ratioWrong(rng,ans,wrong,equiv,n){
 var ok=function(w){return w&&w.every(whole)&&!(w.length===2&&w[0]===w[1])&&(equiv?w.join()!==ans.join():!U.same(w,ans))};
 var real=wrong.filter(ok),seen={};
 real=real.filter(function(w){var s=r(w);if(seen[s])return false;return seen[s]=true});
 /* pengacau pertama paling penting, selebihnya rawak */
 real=real.slice(0,1).concat(U.shuffle(rng,real.slice(1)));
 var extra=[];
 for(var d=1;d<4;d++)ans.forEach(function(x,i){[d,-d].forEach(function(e){var w=ans.slice();w[i]+=e;if(ok(w)&&!U.same(w,ans))extra.push(w)})});
 return real.concat(U.shuffle(rng,extra)).map(r)}
function numWrong(rng,ans,wrong,step,avoid){
 var ok=function(w){return whole(w)&&w!==ans&&w!==avoid&&w<=ans*6};
 var real=U.shuffle(rng,wrong.filter(ok).filter(function(w,i,a){return a.indexOf(w)===i}));
 var extra=[ans+step,ans-step,ans+2*step,ans-2*step,ans+3*step,ans+4*step,ans+5*step].filter(ok);
 return real.concat(extra)}
function build(rng,q,ans,wrong){
 var c=choices(rng,ans,wrong,4);
 return{topic:q.topic,difficulty:q.difficulty,prompt:q.prompt,options:c.options,correct:c.correct,hint:q.hint,steps:q.steps,answer:ans,visual:q.visual,check:q.check}}
function bar(parts,labels){return{parts:parts,labels:(labels||parts).map(String)}}

/* ---------- soalan jenis "bentuk termudah" ---------- */
function simplify(rng,o){ /* o: topic,difficulty,prompt,raw,[pre],[hint],[wrong],[check] */
 var raw=o.raw,g=raw.reduce(U.gcd),a=U.simp(raw),two=raw.length===2,all=two?'kedua-dua':'ketiga-tiga',w=[];
 for(var f=2;f<g;f++)if(g%f===0)w.push(times(a,g/f));
 w=w.length?[pick(rng,w)]:[];
 w=w.concat(o.wrong||[],[a.slice().reverse()]);
 if(two){w.push([a[0],raw[1]],[raw[0],a[1]]);if(g>1)w.push([a[0]+1,a[1]+1])}
 else w.push([a[1],a[0],a[2]],[a[0],a[2],a[1]],[a[0],a[1],raw[2]]);
 var div=raw.map(function(x){return x+' ÷ '+g+' = '+x/g});
 var steps=(o.pre||[]).slice();
 if(g>1){steps.push('Bahagi '+all+' nombor dengan FSTB, iaitu '+g+'.');
  if(two&&!steps[1])steps=steps.concat(div);else steps.push(div.join(', '))}
 steps.push('Nisbah termudah ialah '+r(a)+'.');
 return build(rng,{topic:o.topic,difficulty:o.difficulty,prompt:o.prompt,
  hint:o.hint||'Cari FSTB bagi '+(two?raw.join(' dan '):raw[0]+', '+raw[1]+' dan '+raw[2])+', iaitu faktor sepunya yang paling besar. Bahagi '+all+' nombor dengannya.',
  steps:steps,visual:bar(a),check:o.check||{kind:'simplify',raw:raw}},r(a),ratioWrong(rng,a,w,true))}

/* ---------- soalan jenis "nilai bahagian" ----------
 known/ask: ['part',i] | ['total'] | ['diff',besar,kecil]. mul = harga atau bilangan kali selepas nilai diperoleh. */
function portion(rng,o){
 var R=o.ratio,k=o.k,S=sum(R),names=o.names,f=unit(o.unit),fa=o.outUnit!=null?unit(o.outUnit):f,m=o.mul||1;
 function cnt(s){return s[0]==='part'?R[s[1]]:s[0]==='total'?S:R[s[1]]-R[s[2]]}
 function label(s){return s[0]==='part'?cap(names[s[1]]):s[0]==='total'?'Jumlah':'Beza'}
 function expr(s){return s[0]==='part'?String(R[s[1]]):s[0]==='total'?'('+R.join(' + ')+')':'('+R[s[1]]+' − '+R[s[2]]+')'}
 var K=o.known,A=o.ask,V=cnt(K)*k,x=cnt(A)*k,ans=x*m,w=[];
 if(x===V||ans===V||(K[0]==='total'&&!easy(S)))return null;
 R.forEach(function(p,i){if(!(A[0]==='part'&&A[1]===i))w.push(p*k)}); /* menjawab kuantiti lain */
 if(K[0]==='total'){
  w.push(V/R.length,k);
  if(A[0]==='part')w.push(V/R[A[1]]);
  if(R.length===2)w.push(V/Math.abs(R[0]-R[1])*cnt(A)); /* guna beza, bukan jumlah */
 }else if(K[0]==='part'){
  if(A[0]==='part')w.push(V<100?V+R[A[1]]-R[K[1]]:0,V*R[K[1]]/R[A[1]],S*k); /* tambah, bukan darab */
  else w.push(V+S,V*2);
  w.push(V*cnt(A)<=ans*3?V*cnt(A):0);
 }else w.push(V/S*cnt(A),V+cnt(A),S*k,k); /* anggap beza sebagai jumlah */
 w=w.filter(function(v){return v!==V});
 if(m>1){w=times(w,m);w.push(x)}
 w=w.concat(o.wrong||[]);
 var steps=(o.pre||[]).slice(),last=label(A)+' = '+expr(A)+' × '+k+' = '+f(x);
 if(K[0]==='part'){
  if(R[K[1]]===1)steps.push('1 bahagian = '+f(V));
  else steps.push('1 bahagian = '+V+' ÷ '+R[K[1]]+' = '+k);
 }else{
  steps.push((K[0]==='total'?'Jumlah bahagian = '+R.join(' + '):'Beza bahagian = '+R[K[1]]+' − '+R[K[2]])+' = '+cnt(K));
  steps.push('1 bahagian = '+(cnt(K)===1?f(k):V+' ÷ '+cnt(K)+' = '+k));
 }
 steps.push(last);
 if(m>1)steps.push(o.mulStep(x,ans));
 var hint=o.hint||(K[0]==='total'?'Tambah semua bahagian dalam nisbah dahulu. Kemudian cari nilai satu bahagian.'
  :K[0]==='diff'?f(V)+' ialah beza, bukan jumlah. Cari beza bahagian dalam nisbah dahulu.'
  :R[K[1]]===1?cap(names[K[1]])+' ialah 1 bahagian. Berapa bahagian pula yang ditanya?'
  :cap(names[K[1]])+' ialah '+R[K[1]]+' bahagian. Cari nilai satu bahagian dahulu.');
 return build(rng,{topic:o.topic,difficulty:o.difficulty,prompt:o.prompt,hint:hint,steps:steps,visual:bar(R,times(R,k)),
  check:{kind:'portion',ratio:R,known:K,value:V,ask:A,mul:m,given:o.given||[V]}},fa(ans),numWrong(rng,ans,w,k*m,m>1?-1:V).map(fa))}

/* ---------- konteks dua kuantiti ---------- */
var COUNT=[ /* [ayat pembuka, kuantiti 1, kuantiti 2, semua, penjodoh] */
 ['Stor pit menyimpan','tayar hujan','tayar kering','semua tayar',''],
 ['Sebuah pasukan lumba terdiri daripada','mekanik','jurutera','semua ahli pasukan','orang'],
 ['Koperasi sekolah menjual','pen biru','pen hitam','semua pen yang dijual','batang'],
 ['Di atas sebuah dulang ada','karipap','donat','semua kuih','biji'],
 ['Di tempat letak kenderaan ada','kereta','motosikal','semua kenderaan','buah'],
 ['Sebuah kotak mengandungi','bendera merah','bendera kuning','semua bendera','helai'],
 ['Kelab Robotik mempunyai','murid lelaki','murid perempuan','semua ahli','orang'],
 ['Sebuah peti sejuk mengandungi','botol jus','botol air mineral','semua botol','']];
function qty(n,c,name){return n+' '+(c?c+' ':'')+name}

/* ---------- topik ---------- */
var T={};
T.tulis=function(rng,d){
 if(d==='elite')return pick(rng,[units,rest])(rng,d,'tulis');
 var c=pick(rng,COUNT),part=d==='pro',a=terms(rng,d,2,function(a){return a[0]+a[1]>4}),x=a[0],y=a[1],t=x+y,s=int(rng,0,1);
 var n=[c[1],c[2]],ask=a[s],oth=a[1-s];
 var open=c[0]+' '+qty(x,c[4],n[0])+' dan '+qty(y,c[4],n[1])+'.';
 if(part&&rng()<.5){ /* jumlah diberi, cari yang satu lagi dahulu */
  return build(rng,{topic:'tulis',difficulty:d,prompt:c[0]+' '+qty(t,c[4],n[0])+' dan '+n[1]+'. '+cap(qty(ask,c[4],''))
    .trim()+' daripadanya ialah '+n[s]+'. Apakah nisbah bilangan '+n[s]+' kepada bilangan '+n[1-s]+'?',
   hint:'Nombor '+t+' ialah jumlah kedua-duanya. Cari bilangan '+n[1-s]+' dahulu.',
   steps:['Bilangan '+n[1-s]+' = '+t+' − '+ask+' = '+oth,'Tulis mengikut susunan soalan: '+n[s]+' dahulu.','Nisbahnya '+ask+' : '+oth+'.'],
   visual:bar([ask,oth]),check:{kind:'write',terms:[ask,[t,ask]]}},r([ask,oth]),ratioWrong(rng,[ask,oth],[[ask,t],[oth,ask],[t,ask],[oth,t]]))}
 if(part)return build(rng,{topic:'tulis',difficulty:d,prompt:open+' Apakah nisbah bilangan '+n[s]+' kepada bilangan '+c[3]+'?',
   hint:'Cari bilangan '+c[3]+' dahulu. Kemudian tulis '+n[s]+' sebagai sebutan pertama.',
   steps:['Bilangan '+c[3]+' = '+x+' + '+y+' = '+t,'Bilangan '+n[s]+' = '+ask,'Nisbahnya '+ask+' : '+t+'.'],
   visual:bar([ask,oth]),check:{kind:'write',terms:[ask,{sum:[x,y]}]}},r([ask,t]),ratioWrong(rng,[ask,t],[[ask,oth],[t,ask],[oth,t],[oth,ask]]));
 return build(rng,{topic:'tulis',difficulty:d,prompt:open+' Apakah nisbah bilangan '+n[s]+' kepada bilangan '+n[1-s]+'?',
  hint:'Susunan penting. Kuantiti yang disebut dahulu dalam soalan ditulis dahulu.',
  steps:['Bilangan '+n[s]+' = '+ask,'Bilangan '+n[1-s]+' = '+oth,'Nisbahnya '+ask+' : '+oth+'.'],
  visual:bar([ask,oth]),check:{kind:'write',terms:[ask,oth]}},r([ask,oth]),ratioWrong(rng,[ask,oth],[[oth,ask],[ask,t],[oth,t],[t,ask]]))};

/* Unit berbeza: tukar kepada unit sama dahulu */
var UNITS=[ /* [unit besar, unit kecil, faktor, langkah, ayat(besar,kecil), a, b] */
 ['minit','saat',60,5,function(b,s){return'Satu pusingan litar mengambil masa '+b+' minit. Satu hentian pit mengambil masa '+s+' saat. Apakah nisbah masa satu pusingan kepada masa hentian pit'}],
 ['jam','minit',60,5,function(b,s){return'Pasukan berlatih memandu selama '+b+' jam dan berlatih menukar tayar selama '+s+' minit. Apakah nisbah masa memandu kepada masa menukar tayar'}],
 ['m','cm',100,10,function(b,s){return'Panjang sebuah meja pit ialah '+b+' m dan lebarnya '+s+' cm. Apakah nisbah panjang kepada lebar meja itu'}],
 ['kg','g',1000,50,function(b,s){return'Satu resipi kuih menggunakan '+b+' kg tepung dan '+s+' g gula. Apakah nisbah jisim tepung kepada jisim gula'}],
 ['RM','sen',100,10,function(b,s){return'Harga sebuah buku latihan ialah RM'+b+' dan harga sebatang pensel ialah '+s+' sen. Apakah nisbah harga buku latihan kepada harga pensel'}]];
function units(rng,d,topic){return until(function(){
 var u=pick(rng,UNITS),b=int(rng,1,2),s=int(rng,2,19)*u[3],raw=[b*u[2],s],a=U.simp(raw);
 if(s>=raw[0]||(u[0]==='minit'&&s>60)||s<u[2]*.2||a[0]>24||a[0]<3||U.gcd(raw[0],s)===1)return null;
 var big=u[0]==='RM'?'RM'+b:b+' '+u[0],conv=u[2]===1000?b+' 000':raw[0];
 return simplify(rng,{topic:topic,difficulty:d,prompt:u[4](b,s)+' dalam bentuk termudah?',raw:raw,
  pre:[big+' = '+conv+' '+u[1]],hint:'Unitnya belum sama. Tukar '+big+' kepada '+u[1]+' dahulu, kemudian permudahkan.',
  wrong:[U.simp([b,s]),[a[1],a[0]]],check:{kind:'units',big:b,factor:u[2],small:s}})})}
/* Tiga warna, nisbah satu warna kepada selebihnya */
function rest(rng,d,topic){return until(function(){
 var a=[int(rng,4,18),int(rng,4,18),int(rng,4,18)],o=a[1]+a[2],s=U.simp([a[0],o]);
 if(U.gcd(a[0],o)<2||s[0]===s[1]||s[1]>24)return null;
 var c=pick(rng,[['Sebuah kotak mengandungi','bendera merah','bendera kuning','bendera hijau','bendera selain bendera merah'],
  ['Stor pit menyimpan','tayar hujan','tayar lembut','tayar keras','tayar selain tayar hujan'],
  ['Koperasi sekolah menjual','pen biru','pen hitam','pen merah','pen selain pen biru']]);
 return simplify(rng,{topic:topic,difficulty:d,raw:[a[0],o],
  prompt:c[0]+' '+a[0]+' '+c[1]+', '+a[1]+' '+c[2]+' dan '+a[2]+' '+c[3]+'. Apakah nisbah bilangan '+c[1]+' kepada bilangan '+c[4]+' dalam bentuk termudah?',
  pre:[cap(c[4])+' = '+a[1]+' + '+a[2]+' = '+o],hint:'Cari bilangan '+c[4]+' dahulu. Kemudian permudahkan nisbah itu.',
  wrong:[U.simp([a[0],a[0]+o]),U.simp([a[0],a[1]])],check:{kind:'rest',parts:a}})})}

T.termudah=function(rng,d){
 if(d==='elite'&&rng()<.35)return units(rng,d,'termudah');
 return until(function(){
  var a=terms(rng,d),k=d==='rookie'?pick(rng,[2,3,4,4,5,6,6]):d==='pro'?pick(rng,[4,6,6,8,9,10,12]):pick(rng,[12,14,15,16,18,20]),raw=times(a,k),x=raw[0],y=raw[1];
  var c=pick(rng,[
   ['Permudahkan nisbah '+r(raw)+' kepada bentuk termudah.',1,999],
   ['Apakah bentuk termudah bagi nisbah '+r(raw)+'?',1,999],
   ['Gear A mempunyai '+x+' gigi dan gear B mempunyai '+y+' gigi. Apakah nisbah bilangan gigi gear A kepada gear B dalam bentuk termudah?',8,96],
   ['Sebuah jag diisi dengan '+x+' cawan sirap dan '+y+' cawan air. Apakah nisbah sirap kepada air dalam bentuk termudah?',2,24,'asc'],
   ['Aiman mengumpul '+x+' mata dan Sofea mengumpul '+y+' mata dalam satu kejohanan. Apakah nisbah mata Aiman kepada mata Sofea dalam bentuk termudah?',8,250],
   ['Pasukan mencampurkan '+x+' liter petrol dengan '+y+' liter etanol. Apakah nisbah petrol kepada etanol dalam bentuk termudah?',2,80,'desc'],
   ['Kelab Automotif mempunyai '+x+' orang murid lelaki dan '+y+' orang murid perempuan. Apakah nisbah murid lelaki kepada murid perempuan dalam bentuk termudah?',4,40]]);
  if(Math.min(x,y)<c[1]||Math.max(x,y)>c[2]||(c[3]&&(c[3]==='desc')!==desc(a)))return null;
  return simplify(rng,{topic:'termudah',difficulty:d,prompt:c[0],raw:raw})})};

T.setara=function(rng,d){return until(function(){
 var three=d==='elite'&&rng()<.4,a=three?terms(rng,'rookie',3):terms(rng,d),j=d==='rookie'?1:int(rng,2,d==='pro'?4:6),k=kOf(rng,d);
 if(k===j||(k%j===0&&d==='elite'))return null;
 var b=times(a,j),ans=times(a,k),n=a.length,add=ans[0]-b[0];
 var w=[b.map(function(x){return x+add})]; /* tambah nombor sama */
 if(n===2)w.push([ans[1],ans[0]],[ans[0],ans[1]+a[1]],[ans[0]+a[0],ans[1]],[ans[0],b[1]+k]);
 else w.push([ans[0],ans[2],ans[1]],[ans[0],ans[1],ans[2]+a[2]],[ans[0]+a[0],ans[1],ans[2]]);
 var p=['Nisbah manakah yang setara dengan '+r(b)+'?','Pilih nisbah yang setara dengan '+r(b)+'.'];
 if(n===2&&b[0]<b[1])p.push('Resipi air sirap menggunakan sirap dan air dengan nisbah '+r(b)+'. Campuran sirap kepada air manakah yang memberikan rasa yang sama?');
 if(n===2&&Math.min(ans[0],ans[1])>=8&&Math.max(ans[0],ans[1])<=90)p.push('Nisbah bilangan gigi gear A kepada gear B ialah '+r(b)+'. Pasangan gear A dan gear B manakah yang mempunyai nisbah setara?');
 var all=n===2?'kedua-dua':'ketiga-tiga';
 var steps=j===1?['Darab '+all+' sebutan dengan nombor yang sama, iaitu '+k+'.']
  :['Bentuk termudah: '+r(b)+' = '+r(a),'Darab '+all+' sebutan dengan '+k+'.'];
 steps.push(a.map(function(x){return x+' × '+k+' = '+x*k}).join(', '),r(ans)+' setara dengan '+r(b)+'.');
 return build(rng,{topic:'setara',difficulty:d,prompt:pick(rng,p),
  hint:j===1?'Nisbah setara diperoleh dengan mendarab semua sebutan dengan nombor yang sama, bukan menambah.':'Tulis '+r(b)+' dalam bentuk termudah dahulu. Kemudian permudahkan setiap pilihan dan bandingkan.',
  steps:steps,visual:bar(a,ans),check:{kind:'equiv',base:b}},r(ans),ratioWrong(rng,ans,w))})};

/* Konteks "satu kuantiti diberi, cari satu lagi": [ayat nisbah, nama1, nama2, unit, ayat diberi(i,v), soalan(i), min, max, susunan] */
var FIND=[
 ['Nisbah bilangan gigi gear A kepada gear B ialah ','gear A','gear B','gigi',function(i,v){return'Gear '+'AB'[i]+' mempunyai '+v+' gigi.'},function(i){return'Berapakah bilangan gigi gear '+'AB'[i]+'?'},8,96],
 ['Air sirap dibancuh dengan nisbah sirap kepada air ','sirap','air','cawan',function(i,v){return'Kantin menggunakan '+v+' cawan '+['sirap','air'][i]+'.'},function(i){return'Berapa cawan '+['sirap','air'][i]+' diperlukan?'},2,60,'asc'],
 ['Bahan api dicampur dengan nisbah petrol kepada etanol ','petrol','etanol','liter',function(i,v){return'Pasukan menggunakan '+v+' liter '+['petrol','etanol'][i]+'.'},function(i){return'Berapa liter '+['petrol','etanol'][i]+' diperlukan?'},2,90,'desc'],
 ['Nisbah bilangan murid lelaki kepada murid perempuan dalam Kelab Automotif ialah ','murid lelaki','murid perempuan','orang',function(i,v){return'Ada '+v+' orang '+['murid lelaki','murid perempuan'][i]+'.'},function(i){return'Berapakah bilangan '+['murid lelaki','murid perempuan'][i]+'?'},4,48],
 ['Warna kereta lumba dibuat dengan mencampurkan cat biru dan cat putih dengan nisbah ','cat biru','cat putih','tin',function(i,v){return'Pasukan menggunakan '+v+' tin '+['cat biru','cat putih'][i]+'.'},function(i){return'Berapa tin '+['cat biru','cat putih'][i]+' diperlukan?'},2,40]];
T.nilai=function(rng,d){return until(function(){
 var a=terms(rng,d),k=kOf(rng,d),i=int(rng,0,1),v=times(a,k),o=1-i;
 if(rng()<.45||d==='elite'&&rng()<.4){ /* bentuk persamaan; elite: nisbah asal belum termudah */
  var j=d==='elite'?int(rng,2,5):1;if(j>1&&(k%j===0||k===j))return null;
  var b=times(a,j),s=v.slice();s[o]='x';
  var steps=j>1?['Permudahkan: '+r(b)+' = '+r(a)]:[];
  steps.push(a[i]===1?'1 × '+k+' = '+k+', jadi darab dengan '+k+'.':a[i]+' × '+k+' = '+v[i]+', jadi darab dengan '+k+'.',a[o]+' × '+k+' = '+v[o],'Jadi x = '+v[o]+'.');
  return build(rng,{topic:'nilai',difficulty:d,prompt:rng()<.7?r(b)+' = '+r(s)+'\nApakah nilai x?':'Nisbah '+r(s)+' setara dengan '+r(b)+'. Apakah nilai x?',
   hint:j>1?'Permudahkan '+r(b)+' dahulu. Kemudian bandingkan sebutan yang sudah diketahui.':'Bandingkan '+b[i]+' dengan '+v[i]+'. Didarab dengan berapa? Buat perkara yang sama pada '+b[o]+'.',
   steps:steps,visual:bar(a,v),check:{kind:'prop',base:b,known:i,value:v[i]}},String(v[o]),
   numWrong(rng,v[o],[v[i]+b[o]-b[i],b[o]*v[i],k===j?0:k,b[o]*k,v[i]+a[o]*1],a[o],v[i]).map(String))}
 var c=pick(rng,FIND);
 if(Math.min(v[0],v[1])<c[6]||Math.max(v[0],v[1])>c[7]||(c[8]&&(c[8]==='desc')!==desc(a)))return null;
 return portion(rng,{topic:'nilai',difficulty:d,prompt:c[0]+r(a)+'. '+c[4](i,v[i])+' '+c[5](o),ratio:a,k:k,names:[c[1],c[2]],unit:c[3],known:['part',i],ask:['part',o]})})};

/* Konteks pembahagian jumlah: [ayat jumlah(T,nisbah), nama[], unit, soalan(nama), min, max, gandaan, susunan] */
var SHARE=[
 [function(t,s){return'Sebuah tangki berisi '+t+' liter campuran petrol dan etanol dengan nisbah '+s+'.'},['petrol','etanol'],'liter',function(n){return'Berapa liter '+n+' di dalam tangki itu?'},10,120,1,'desc',function(v){return'Isi padu petrol melebihi etanol sebanyak '+v+' liter.'}],
 [function(t,s){return'Kuasa enjin sebanyak '+t+' unit dibahagikan kepada gandar depan dan gandar belakang mengikut nisbah '+s+'.'},['gandar depan','gandar belakang'],'unit',function(n){return'Berapa unit kuasa diterima oleh '+n+'?'},40,240,1],
 [function(t,s){return'Wang hadiah RM'+t+' dibahagikan antara Aiman dan Mei Ling mengikut nisbah '+s+'.'},['Aiman','Mei Ling'],'RM',function(n){return'Berapakah wang yang diterima oleh '+n+'?'},20,600,10],
 [function(t,s){return'Kantin mengagihkan '+t+' biji karipap kepada Kelab Robotik dan Kelab Automotif mengikut nisbah '+s+'.'},['Kelab Robotik','Kelab Automotif'],'biji',function(n){return'Berapa biji karipap diterima oleh '+n+'?'},15,150,1],
 [function(t,s){return'Pasukan membahagikan '+t+' minit latihan kepada latihan memandu dan latihan pit mengikut nisbah '+s+'.'},['latihan memandu','latihan pit'],'minit',function(n){return'Berapa minit diberikan untuk '+n+'?'},30,180,5]];
T.bahagi=function(rng,d){return until(function(){
 var a=terms(rng,d),k=kOf(rng,d),S=sum(a),t=S*k,i=int(rng,0,1);
 if(!easy(S))return null;
 if(rng()<.25){
  if(t<12)return null;
  var w=[[a[1]*k,a[0]*k],[t/2,t/2],[a[0]*(k-1),t-a[0]*(k-1)],[a[0]*(k+1),t-a[0]*(k+1)],[t-a[1]*(k+1),a[1]*(k+1)]].filter(function(p){return whole(p[0])&&whole(p[1])});
  var say=function(p){return p[0]+' dan '+p[1]};
  return build(rng,{topic:'bahagi',difficulty:d,prompt:'Bahagikan '+t+' kepada dua bahagian mengikut nisbah '+r(a)+'. Apakah nilai bahagian pertama dan bahagian kedua?',
   hint:'Tambah sebutan nisbah untuk mendapat jumlah bahagian. Kemudian cari nilai satu bahagian.',
   steps:['Jumlah bahagian = '+a[0]+' + '+a[1]+' = '+S,'1 bahagian = '+t+' ÷ '+S+' = '+k,a[0]+' × '+k+' = '+a[0]*k,a[1]+' × '+k+' = '+a[1]*k],
   visual:bar(a,times(a,k)),check:{kind:'split',ratio:a,total:t}},say(times(a,k)),w.map(say))}
 var c=pick(rng,SHARE);if(t<c[4]||t>c[5]||t%c[6]||(c[7]&&!desc(a)))return null;
 if(d==='elite'&&rng()<.5){ /* satu bahagian diberi, cari jumlah atau beza */
  var P=[['Kuasa enjin dibahagikan kepada gandar depan dan gandar belakang mengikut nisbah ','Gandar depan','gandar belakang',' menerima ',' unit kuasa','unit','Berapakah jumlah kuasa enjin itu?'],
   ['Wang hadiah dibahagikan antara Aiman dan Mei Ling mengikut nisbah ','Aiman','Mei Ling',' menerima RM','','RM','Berapakah jumlah wang hadiah itu?'],
   ['Karipap diagihkan kepada Kelab Robotik dan Kelab Automotif mengikut nisbah ','Kelab Robotik','Kelab Automotif',' menerima ',' biji karipap','biji','Berapakah jumlah karipap yang diagihkan?']],p=pick(rng,P);
  return portion(rng,{topic:'bahagi',difficulty:d,prompt:p[0]+r(a)+'. '+cap(p[1+i])+p[3]+a[i]*k+p[4]+'. '+p[6],ratio:a,k:k,names:[p[1],p[2]],unit:p[5],known:['part',i],ask:['total']})}
 return portion(rng,{topic:'bahagi',difficulty:d,prompt:c[0](t,r(a))+' '+c[3](c[1][i]),ratio:a,k:k,names:c[1],unit:c[2],known:['total'],ask:['part',i]})})};

/* Tiga kuantiti */
var TRIO=[
 {n:['pecutan','laju','cengkaman'],u:'mata',lead:'Mata tala dibahagikan kepada pecutan, laju dan cengkaman mengikut nisbah ',tot:function(t){return'Jumlahnya '+t+' mata.'},part:function(n,v){return cap(n)+' menerima '+v+' mata.'},gap:function(a,b,v){return cap(a)+' menerima '+v+' mata lebih banyak daripada '+b+'.'},ask:function(n){return'Berapa mata diterima oleh '+n+'?'},all:'Berapakah jumlah mata tala itu?',raw:function(v){return'Pasukan memberikan '+v[0]+' mata kepada pecutan, '+v[1]+' mata kepada laju dan '+v[2]+' mata kepada cengkaman. Apakah nisbah pecutan kepada laju kepada cengkaman'},max:240},
 {n:['sirap','susu','air'],u:'cawan',lead:'Sirap bandung dibancuh menggunakan sirap, susu dan air dengan nisbah ',tot:function(t){return'Jumlah bancuhan ialah '+t+' cawan.'},part:function(n,v){return cap(n)+' yang digunakan ialah '+v+' cawan.'},gap:function(a,b,v){return cap(a)+' yang digunakan ialah '+v+' cawan lebih banyak daripada '+b+'.'},ask:function(n){return'Berapa cawan '+n+' digunakan?'},all:'Berapakah jumlah bancuhan itu?',raw:function(v){return'Sirap bandung dibancuh menggunakan '+v[0]+' cawan sirap, '+v[1]+' cawan susu dan '+v[2]+' cawan air. Apakah nisbah sirap kepada susu kepada air'},max:80,air:1},
 {n:['Aiman','Kavin','Sofea'],u:'RM',lead:'Aiman, Kavin dan Sofea berkongsi wang hadiah mengikut nisbah ',tot:function(t){return'Jumlah wang hadiah ialah RM'+t+'.'},part:function(n,v){return n+' menerima RM'+v+'.'},gap:function(a,b,v){return a+' menerima RM'+v+' lebih daripada '+b+'.'},ask:function(n){return'Berapakah wang yang diterima oleh '+n+'?'},all:'Berapakah jumlah wang hadiah itu?',raw:function(v){return'Aiman menerima RM'+v[0]+', Kavin menerima RM'+v[1]+' dan Sofea menerima RM'+v[2]+'. Apakah nisbah wang Aiman kepada Kavin kepada Sofea'},max:300},
 {n:['tayar lembut','tayar sederhana','tayar keras'],u:'biji',lead:'Pasukan membeli tayar lembut, tayar sederhana dan tayar keras dengan nisbah ',tot:function(t){return'Jumlahnya '+t+' biji tayar.'},part:function(n,v){return'Bilangan '+n+' ialah '+v+' biji.'},gap:function(a,b,v){return'Bilangan '+a+' ialah '+v+' biji lebih banyak daripada '+b+'.'},ask:function(n){return'Berapakah bilangan '+n+'?'},all:'Berapakah jumlah tayar yang dibeli?',raw:function(v){return'Pasukan membeli '+v[0]+' tayar lembut, '+v[1]+' tayar sederhana dan '+v[2]+' tayar keras. Apakah nisbah tayar lembut kepada tayar sederhana kepada tayar keras'},max:120}];
T.tiga=function(rng,d){return until(function(){
 var a=terms(rng,d==='rookie'?'rookie':'pro',3),k=kOf(rng,d),v=times(a,k),t=sum(v),c=pick(rng,TRIO);
 if(t>c.max||(c.air&&a[2]<Math.max(a[0],a[1])))return null;
 if(d==='rookie')return simplify(rng,{topic:'tiga',difficulty:d,raw:v,prompt:rng()<.35?'Apakah bentuk termudah bagi nisbah '+r(v)+'?':c.raw(v)+' dalam bentuk termudah?'});
 var o=U.shuffle(rng,[0,1,2]),i=o[0],j=o[1],base={topic:'tiga',difficulty:d,ratio:a,k:k,names:c.n,unit:c.u},lead=c.lead+r(a)+'. ';
 if(d==='pro'){
  if(rng()<.5){base.known=['total'];base.ask=['part',i];base.prompt=lead+c.tot(t)+' '+c.ask(c.n[i])}
  else{base.known=['part',j];base.ask=['part',i];base.prompt=lead+c.part(c.n[j],v[j])+' '+c.ask(c.n[i])}
 }else{
  if(rng()<.4){base.known=['part',j];base.ask=['total'];base.prompt=lead+c.part(c.n[j],v[j])+' '+c.all}
  else{if(a[i]<a[j]){var x=i;i=j;j=x}
   if(a[i]-a[j]<2)return null;
   base.known=['diff',i,j];base.ask=rng()<.5?['total']:['part',o[2]];
   var gap=v[i]-v[j];
   base.prompt=lead+c.gap(c.n[i],c.n[j],gap)+' '+(base.ask[0]==='total'?c.all:c.ask(c.n[o[2]]))}
 }
 return portion(rng,base)})};

/* Membanding: kuantiti pertama yang menentukan kepekatan */
var MIX=[['Bancuhan','sirap','air','pekat'],['Bancuhan','kordial oren','air','pekat'],['Larutan','sabun cuci kereta','air','pekat'],['Bancuhan','serbuk koko','air','pekat'],['Campuran','cat biru','cat putih','gelap']];
function levels(m){var l=m.map(function(x){return x[1]}).reduce(U.lcm);return{l:l,a:m.map(function(x){return x[0]*l/x[1]})}}
T.banding=function(rng,d){return until(function(){
 var c=pick(rng,MIX),N='PQRS';
 if(d==='elite'){
  var m=[],sec=U.shuffle(rng,[3,4,5,6,8,9,10,12]).slice(0,2);
  for(var i=0;i<4;i++)m.push([int(rng,1,9),sec[i%2]]);
  if(m.some(function(x){return x[0]>=x[1]||U.gcd(x[0],x[1])>1}))return null;
  var L=levels(m),s=L.a.slice().sort(function(x,y){return x-y});if(L.l>60||s.some(function(x,i){return i&&x===s[i-1]}))return null;
  var most=rng()<.6,b=L.a.indexOf(most?s[3]:s[0]);
  return build(rng,{topic:'banding',difficulty:d,prompt:'Empat '+c[0].toLowerCase()+' dibuat dengan nisbah '+c[1]+' kepada '+c[2]+' yang berikut:\n'+m.map(function(x,i){return N[i]+' = '+r(x)}).join(', ')+'\n'+c[0]+' manakah yang paling '+(most?c[3]:c[3]==='gelap'?'cerah':'cair')+'?',
   hint:'Tukar semua nisbah supaya sebutan kedua ('+c[2]+') sama. Kemudian bandingkan '+c[1]+'.',
   steps:['Samakan '+c[2]+' kepada '+L.l+' (GSTK).',L.a.map(function(x,i){return N[i]+' = '+x+' : '+L.l}).join(', '),cap(c[1])+' paling '+(most?'banyak':'sedikit')+' bagi '+c[2]+' yang sama: '+N[b]+'.'],
   visual:bar(m[b]),check:{kind:'extreme',mixes:m,want:most?'max':'min'}},c[0]+' '+N[b],[0,1,2,3].filter(function(i){return i!==b}).map(function(i){return c[0]+' '+N[i]}))}
 var p,q,same=rng()<.25;
 if(same){var e=terms(rng,'rookie',2,function(a){return a[0]<a[1]}),ks=U.shuffle(rng,[1,2,3,4]);p=times(e,ks[0]);q=times(e,ks[1])}
 else if(d==='rookie'){var y=int(rng,4,9);p=[int(rng,1,y-1),y];q=[int(rng,1,y-1),y];if(p[0]===q[0])return null}
 else{p=terms(rng,d,2,function(a){return a[0]<a[1]});q=terms(rng,d,2,function(a){return a[0]<a[1]});if(p[1]===q[1]||p[0]*q[1]===q[0]*p[1])return null}
 var l=levels([p,q]),best=l.a[0]===l.a[1]?2:l.a[0]>l.a[1]?0:1;if(l.l>72||l.a[0]>24||l.a[1]>24)return null;
 var op=[c[0]+' P',c[0]+' Q','Kedua-duanya sama '+c[3],'Tidak dapat ditentukan'],st=p[1]===q[1]?[cap(c[2])+' sudah sama, iaitu '+l.l+' bahagian.']:['Samakan '+c[2]+': GSTK bagi '+p[1]+' dan '+q[1]+' ialah '+l.l+'.'];
 st.push('P = '+l.a[0]+' : '+l.l+', Q = '+l.a[1]+' : '+l.l,best===2?'Kedua-dua nisbah setara, jadi sama '+c[3]+'.':cap(c[1])+' lebih banyak dalam '+'PQ'[best]+', jadi '+'PQ'[best]+' lebih '+c[3]+'.');
 return build(rng,{topic:'banding',difficulty:d,prompt:'Nisbah '+c[1]+' kepada '+c[2]+':\n'+c[0]+' P = '+r(p)+'\n'+c[0]+' Q = '+r(q)+'\nYang manakah lebih '+c[3]+'?',
  hint:'Jadikan kuantiti '+c[2]+' sama bagi P dan Q. Kemudian bandingkan kuantiti '+c[1]+'.',
  steps:st,visual:{parts:l.a,labels:['P: '+l.a[0],'Q: '+l.a[1]]},check:{kind:'compare',p:p,q:q}},op[best],op.filter(function(_,i){return i!==best}))})};

/* ---------- masalah berayat: setiap templat memulangkan soalan atau null ---------- */
var STORY=[
 function(rng,d){ /* skala model */
  var s=pick(rng,d==='rookie'?[10,20]:d==='pro'?[12,16,20]:[16,18,24]),m=int(rng,Math.ceil(400/s),Math.floor(480/s)),f=rng()<.6;
  return{ratio:[1,s],k:m,names:['model','kereta sebenar'],unit:'cm',known:['part',f?0:1],ask:['part',f?1:0],
   prompt:'Model sebuah kereta lumba dibina dengan skala 1 : '+s+'. '+(f?'Panjang model itu ialah '+m+' cm. Berapakah panjang kereta sebenar?':'Panjang kereta sebenar ialah '+m*s+' cm. Berapakah panjang model itu?'),
   wrong:f?[m*10,m*s/2]:[m*2,m+s]}},
 function(rng,d){ /* bandung, isi padu daripada bilangan gelas */
  var a=terms(rng,d==='rookie'?d:'pro',2,function(a){return a[0]<a[1]}),g=int(rng,2,5),ml=pick(rng,[150,200,240,250]),t=g*ml,i=int(rng,0,1);if(t%sum(a)||t/sum(a)%5||t>999)return null;
  return{ratio:a,k:t/sum(a),names:['sirap','susu'],unit:'ml',known:['total'],ask:['part',i],given:[g,ml],pre:['Jumlah isi padu = '+g+' × '+ml+' = '+t+' ml'],
   hint:'Cari jumlah isi padu semua gelas dahulu. Kemudian bahagikan mengikut nisbah.',wrong:[ml/sum(a)*a[i]],
   prompt:'Mei Ling membancuh '+g+' gelas minuman daripada sirap dan susu. Setiap gelas berisi '+ml+' ml. Nisbah sirap kepada susu ialah '+r(a)+'. Berapakah isi padu '+['sirap','susu'][i]+' yang digunakan?'}},
 function(rng,d){ /* wang hadiah, beza diberi */
  var a=terms(rng,d,2,desc),k=kOf(rng,d)*5,v=(a[0]-a[1])*k;if(a[0]-a[1]<2||sum(a)*k>900)return null;
  return{ratio:a,k:k,names:['Aiman','Kavin'],unit:'RM',known:['diff',0,1],ask:rng()<.5?['total']:['part',1],
   prompt:function(o){return'Aiman dan Kavin berkongsi wang hadiah perlumbaan mengikut nisbah '+r(a)+'. Aiman menerima RM'+v+' lebih daripada Kavin. '+(o.ask[0]==='total'?'Berapakah jumlah wang hadiah itu?':'Berapakah wang yang diterima oleh Kavin?')}}},
 function(rng,d){ /* koperasi, hasil jualan */
  var a=terms(rng,d),k=kOf(rng,d),p=int(rng,2,4),i=int(rng,0,1),n=['pen','buku latihan'];if(sum(a)*k>150)return null;
  return{ratio:a,k:k,names:n,unit:'',outUnit:'RM',known:['total'],ask:['part',i],mul:p,given:[sum(a)*k,p],mulStep:function(x,y){return'Hasil jualan = '+x+' × RM'+p+' = RM'+y},
   hint:'Cari bilangan '+n[i]+' yang dijual dahulu. Kemudian darab dengan harganya.',
   prompt:'Koperasi sekolah menjual pen dan buku latihan dengan nisbah bilangan '+r(a)+'. Jumlah yang dijual ialah '+sum(a)*k+' unit. Harga '+['sebatang pen','sebuah buku latihan'][i]+' ialah RM'+p+'. Berapakah hasil jualan '+n[i]+'?'}},
 function(rng,d){ /* kelab, beza bilangan */
  var a=terms(rng,d,2,function(a){return a[1]-a[0]>1}),k=int(rng,2,d==='elite'?6:5);if(sum(a)*k>100)return null;
  return{ratio:a,k:k,names:['murid lelaki','murid perempuan'],unit:'orang',known:['diff',1,0],ask:['total'],
   prompt:'Nisbah bilangan murid lelaki kepada murid perempuan dalam Kelab Automotif ialah '+r(a)+'. Bilangan murid perempuan melebihi murid lelaki seramai '+(a[1]-a[0])*k+' orang. Berapakah jumlah ahli kelab itu?'}},
 function(rng,d){ /* lawatan */
  var m=pick(rng,d==='rookie'?[8,10]:d==='pro'?[10,12,15]:[12,15,18]),k=int(rng,3,8);
  return{ratio:[1,m],k:k,names:['guru','murid'],unit:'orang',known:['part',1],ask:['total'],
   prompt:'Seramai '+m*k+' orang murid menyertai lawatan ke litar lumba. Nisbah bilangan guru kepada murid ialah 1 : '+m+'. Berapakah jumlah guru dan murid yang menyertai lawatan itu?'}},
 function(rng,d){ /* kos etanol */
  var a=terms(rng,d,2,desc),k=kOf(rng,d),p=int(rng,3,6),t=sum(a)*k;if(t<20||t>90)return null;
  return{ratio:a,k:k,names:['petrol','etanol'],unit:'liter',outUnit:'RM',known:['total'],ask:['part',1],mul:p,given:[t,p],mulStep:function(x,y){return'Kos etanol = '+x+' × RM'+p+' = RM'+y},
   hint:'Cari isi padu etanol dahulu. Kemudian darab dengan harga seliter.',
   prompt:'Pasukan menyediakan '+t+' liter bahan api dengan nisbah petrol kepada etanol '+r(a)+'. Harga etanol ialah RM'+p+' seliter. Berapakah kos etanol yang digunakan?'}},
 function(rng,d){ /* perimeter petak pit */
  var a=terms(rng,d,2,desc),k=int(rng,1,d==='rookie'?4:3),i=int(rng,0,1),h=sum(a)*k;if(a[0]>a[1]*3||h<12||h>45)return null;
  return{ratio:a,k:k,names:['panjang','lebar'],unit:'m',known:['total'],ask:['part',i],given:[2*h],pre:['Panjang + lebar = '+2*h+' ÷ 2 = '+h+' m'],wrong:[2*a[i]*k],
   hint:'Perimeter ialah dua kali (panjang + lebar). Cari panjang + lebar dahulu.',
   prompt:'Sebuah kawasan pit berbentuk segi empat tepat. Nisbah panjang kepada lebarnya ialah '+r(a)+' dan perimeternya '+2*h+' m. Berapakah '+['panjang','lebar'][i]+' kawasan itu?'}},
 function(rng,d){ /* beza masa latihan */
  var a=terms(rng,d,2,desc),k=pick(rng,[5,10,15]),t=sum(a)*k;if(t<40||t>240)return null;
  return{ratio:a,k:k,names:['pusingan litar','latihan pit'],unit:'minit',known:['total'],ask:['diff',0,1],
   hint:'Cari nilai satu bahagian dahulu. Kemudian lihat beza bahagian dalam nisbah.',
   prompt:'Pasukan berlatih selama '+t+' minit. Masa itu dibahagikan kepada pusingan litar dan latihan pit mengikut nisbah '+r(a)+'. Berapakah beza masa antara pusingan litar dengan latihan pit?'}},
 function(rng,d){ /* resipi */
  var a=terms(rng,d==='rookie'?d:'pro',2,desc),k=pick(rng,d==='rookie'?[50,100]:[25,50,75]),i=int(rng,0,1),n=['tepung','marjerin'];if(a[0]*k>900||a[0]*k<200||a[0]>a[1]*5)return null;
  return{ratio:a,k:k,names:n,unit:'g',known:['part',i],ask:['part',1-i],
   prompt:'Resipi kulit karipap menggunakan tepung dan marjerin dengan nisbah '+r(a)+'. Sofea menggunakan '+a[i]*k+' g '+n[i]+'. Berapakah jisim '+n[1-i]+' yang diperlukan?'}},
 function(rng,d){ /* set tayar semusim */
  var a=terms(rng,d,2,desc),k=int(rng,2,6);if(sum(a)*k>90||a[0]-a[1]<2)return null;
  return{ratio:a,k:k,names:['set tayar lembut','set tayar keras'],unit:'set',known:['diff',0,1],ask:['part',0],
   prompt:'Sepanjang satu musim, nisbah bilangan set tayar lembut kepada set tayar keras yang digunakan ialah '+r(a)+'. Bilangan set tayar lembut ialah '+(a[0]-a[1])*k+' set lebih banyak daripada set tayar keras. Berapakah bilangan set tayar lembut yang digunakan?'}},
 function(rng,d){ /* simpanan */
  var a=terms(rng,d==='rookie'?d:'pro',2,function(a){return a[0]<a[1]}),k=int(rng,2,6),w=int(rng,3,6);if(a[1]*k>50)return null;
  return{ratio:a,k:k,names:['wang simpanan','wang belanja'],unit:'RM',known:['part',0],ask:['part',1],mul:w,given:[a[0]*k,w],mulStep:function(x,y){return w+' minggu = '+w+' × RM'+x+' = RM'+y},
   hint:'Cari wang belanja bagi satu minggu dahulu. Kemudian darab dengan bilangan minggu.',
   prompt:'Setiap minggu, nisbah wang simpanan kepada wang belanja Sofea ialah '+r(a)+'. Dia menyimpan RM'+a[0]*k+' seminggu. Berapakah jumlah wang yang dibelanjakannya dalam '+w+' minggu?'}}];
T.berayat=function(rng,d){var s=pick(rng,STORY);return until(function(){var o=s(rng,d);if(!o)return null;
 o.topic='berayat';o.difficulty=d;if(typeof o.prompt==='function')o.prompt=o.prompt(o);return portion(rng,o)})};

/* ---------- gabungan konsep ---------- */
function chain(rng,d){ /* A:B dan B:C, nilai B dalam dua nisbah itu berbeza */
 return until(function(){var ab=terms(rng,d==='elite'?'pro':d),bc=terms(rng,d==='elite'?'pro':d),l=U.lcm(ab[1],bc[0]);
  if(ab[1]===bc[0]||ab[1]===1||bc[0]===1)return null;
  if(d==='rookie'&&bc[0]%ab[1]&&ab[1]%bc[0])return null;
  var x=l/ab[1],y=l/bc[0],abc=[ab[0]*x,l,bc[1]*y],g=abc.reduce(U.gcd);
  if(g>1||abc.some(function(z){return z>24})||abc[0]===abc[2])return null;
  return{ab:ab,bc:bc,l:l,x:x,y:y,abc:abc}})}
var CHAIN=[['mata','Aiman','Kavin','Sofea'],['bilangan pusingan latihan','Mei Ling','Jelani','Aiman'],['bilangan kemenangan','Pasukan P','Pasukan Q','Pasukan R'],['bilangan gigi','gear A','gear B','gear C']];
function chainText(c,h){return'Nisbah '+c[0]+' '+c[1]+' kepada '+c[2]+' ialah '+r(h.ab)+'. Nisbah '+c[0]+' '+c[2]+' kepada '+c[3]+' ialah '+r(h.bc)+'. '}
function chainSteps(c,h){return['Samakan '+c[2]+': GSTK bagi '+h.ab[1]+' dan '+h.bc[0]+' ialah '+h.l+'.',r(h.ab)+' = '+h.abc[0]+' : '+h.l+' dan '+r(h.bc)+' = '+h.l+' : '+h.abc[2]]}
function chainHint(c){return cap(c[2])+' ada dalam kedua-dua nisbah. Jadikan sebutannya sama dengan mencari GSTK.'}
var COMBO=[
 function(rng,d){var h=chain(rng,d),c=pick(rng,CHAIN),a=h.abc;
  return build(rng,{topic:'gabung',difficulty:d,prompt:chainText(c,h)+'Apakah nisbah '+c[0]+' '+c[1]+' kepada '+c[2]+' kepada '+c[3]+' dalam bentuk termudah?',hint:chainHint(c),
   steps:chainSteps(c,h).concat('Gabungkan: '+r(a)),visual:bar(a),check:{kind:'chain',ab:h.ab,bc:h.bc,ask:'abc'}},r(a),
   ratioWrong(rng,a,[[h.ab[0],h.ab[1],h.bc[1]],[h.ab[0],h.ab[1]+h.bc[0],h.bc[1]],[h.ab[0],h.l,h.bc[1]],[h.ab[0],h.bc[0],h.bc[1]],[a[2],a[1],a[0]]],true))},
 function(rng,d){var h=chain(rng,d),c=pick(rng,CHAIN),e=[h.abc[0],h.abc[2]],a=U.simp(e),st=chainSteps(c,h);
  st.push(cap(c[1])+' : '+c[3]+' = '+r(e)+(a[0]===e[0]?'':' = '+r(a)));
  return build(rng,{topic:'gabung',difficulty:d,prompt:chainText(c,h)+'Apakah nisbah '+c[0]+' '+c[1]+' kepada '+c[3]+' dalam bentuk termudah?',hint:chainHint(c),
   steps:st,visual:bar(a),check:{kind:'chain',ab:h.ab,bc:h.bc,ask:'ac'}},r(a),ratioWrong(rng,a,[[h.ab[0],h.bc[1]],[a[1],a[0]],[h.ab[0]+h.bc[0],h.ab[1]+h.bc[1]],[h.ab[1],h.bc[0]]],true))},
 function(rng,d){return until(function(){var h=chain(rng,d),a=h.abc,k=int(rng,2,d==='rookie'?4:6),t=sum(a)*k,i=pick(rng,[0,2]),n=['Aiman','Kavin','Sofea'];if(t>300||!easy(sum(a)))return null;
  var w=[t/3,a[1]*k,a[2-i]*k,t/(h.ab[0]+h.ab[1]+h.bc[1])*(i?h.bc[1]:h.ab[0])];
  return build(rng,{topic:'gabung',difficulty:d,prompt:'Aiman, Kavin dan Sofea mengumpul '+t+' mata kesemuanya. '+chainText(CHAIN[0],h)+'Berapakah mata '+n[i]+'?',
   hint:'Gabungkan dua nisbah itu menjadi satu nisbah tiga kuantiti dahulu. Samakan sebutan Kavin.',
   steps:[r(h.ab)+' dan '+r(h.bc)+' digabungkan: '+r(a),'Jumlah bahagian = '+a.join(' + ')+' = '+sum(a),'1 bahagian = '+t+' ÷ '+sum(a)+' = '+k,n[i]+' = '+a[i]+' × '+k+' = '+a[i]*k+' mata'],
   visual:bar(a,times(a,k)),check:{kind:'chain',ab:h.ab,bc:h.bc,ask:i,total:t}},a[i]*k+' mata',numWrong(rng,a[i]*k,w,k).map(unit('mata')))})},
 function(rng,d){return until(function(){ /* tambah satu bahan */
  var a=terms(rng,d==='rookie'?d:'pro',2,desc),k=int(rng,2,d==='rookie'?5:6),i=int(rng,0,1),add=int(rng,2,12),v=times(a,k),z=v.slice();z[i]+=add;
  var s=U.simp(z),n=['petrol','etanol'],t=sum(v);if(t>80||!easy(sum(a))||s[0]===z[0]||s[0]>24||s[0]<=s[1]||U.same(s,a))return null;
  return build(rng,{topic:'gabung',difficulty:d,prompt:'Sebuah tangki berisi '+t+' liter campuran petrol dan etanol dengan nisbah '+r(a)+'. Kemudian '+add+' liter '+n[i]+' ditambah. Apakah nisbah petrol kepada etanol yang baharu dalam bentuk termudah?',
   hint:'Cari isi padu petrol dan etanol yang asal dahulu. Kemudian tambah '+add+' liter pada '+n[i]+' sahaja.',
   steps:['1 bahagian = '+t+' ÷ '+sum(a)+' = '+k,'Asal: petrol '+v[0]+' liter, etanol '+v[1]+' liter',cap(n[i])+' baharu = '+v[i]+' + '+add+' = '+z[i]+' liter',r(z)+' = '+r(s)],
   visual:bar(s,z),check:{kind:'change',ratio:a,total:t,add:i?[0,add]:[add,0]}},r(s),
   ratioWrong(rng,s,[U.simp(i?[a[0],a[1]+add]:[a[0]+add,a[1]]),a,U.simp(i?[v[0]+add,v[1]]:[v[0],v[1]+add]),[s[1],s[0]],z],true))})},
 function(rng,d){return until(function(){ /* campur dua jag */
  var o=d==='rookie'?d:'pro',f=function(a){return a[0]<a[1]&&sum(a)<13},a=terms(rng,o,2,f),b=terms(rng,o,2,f),k=int(rng,1,4),m=int(rng,1,4),p=times(a,k),q=times(b,m),z=[p[0]+q[0],p[1]+q[1]],s=U.simp(z);
  if(U.same(a,b)||s[0]===z[0]||s[1]>24||sum(p)<5||sum(q)<5||sum(z)>50)return null;
  return build(rng,{topic:'gabung',difficulty:d,prompt:'Jag P berisi '+sum(p)+' cawan air sirap dengan nisbah sirap kepada air '+r(a)+'. Jag Q berisi '+sum(q)+' cawan dengan nisbah '+r(b)+'. Kedua-duanya dituang ke dalam satu bekas. Apakah nisbah sirap kepada air yang baharu dalam bentuk termudah?',
   hint:'Nisbah tidak boleh ditambah terus. Cari bilangan cawan sirap dan air dalam setiap jag dahulu.',
   steps:['Jag P: sirap '+p[0]+' cawan, air '+p[1]+' cawan','Jag Q: sirap '+q[0]+' cawan, air '+q[1]+' cawan','Sirap = '+p[0]+' + '+q[0]+' = '+z[0]+', air = '+p[1]+' + '+q[1]+' = '+z[1],r(z)+' = '+r(s)],
   visual:bar(s,z),check:{kind:'pour',jugs:[{ratio:a,total:sum(p)},{ratio:b,total:sum(q)}]}},r(s),ratioWrong(rng,s,[U.simp([a[0]+b[0],a[1]+b[1]]),z,[s[1],s[0]],a,b],true))})},
 function(rng,d){return until(function(){ /* permudahkan, kemudian bahagikan jumlah baharu */
  var a=terms(rng,d==='rookie'?d:'pro',2,desc),j=int(rng,2,5),k=int(rng,3,9),b=times(a,j),t=sum(a)*k,i=int(rng,0,1),n=['petrol','etanol'];if(k<=j||t>90||sum(b)>60||!easy(sum(a)))return null;
  return build(rng,{topic:'gabung',difficulty:d,prompt:'Semalam, pasukan mencampurkan '+b[0]+' liter petrol dengan '+b[1]+' liter etanol. Hari ini, pasukan memerlukan '+t+' liter campuran dengan nisbah yang sama. Berapa liter '+n[i]+' diperlukan?',
   hint:'Tulis nisbah semalam dalam bentuk termudah dahulu. Kemudian bahagikan '+t+' liter mengikut nisbah itu.',
   steps:['Petrol : etanol = '+r(b)+' = '+r(a),'Jumlah bahagian = '+a[0]+' + '+a[1]+' = '+sum(a),'1 bahagian = '+t+' ÷ '+sum(a)+' = '+k,cap(n[i])+' = '+a[i]+' × '+k+' = '+a[i]*k+' liter'],
   visual:bar(a,times(a,k)),check:{kind:'rebatch',batch:b,total:t,ask:i}},a[i]*k+' liter',numWrong(rng,a[i]*k,[a[1-i]*k,t/2,t-sum(b)+b[i],b[i]+k],k,t).map(unit('liter')))})},
 function(rng,d){return until(function(){ /* tiga gear */
  var h=chain(rng,d),k=int(rng,1,6),v=times(h.abc,k),c=CHAIN[3];if(v.some(function(x){return x<8||x>90}))return null;
  return build(rng,{topic:'gabung',difficulty:d,prompt:chainText(c,h)+'Gear A mempunyai '+v[0]+' gigi. Berapakah bilangan gigi gear C?',hint:'Cari bilangan gigi gear B dahulu. Kemudian gunakan nisbah kedua untuk gear C.',
   steps:['Gear A : gear B = '+r(h.ab)+' = '+v[0]+' : '+v[1],'Gear B = '+v[1]+' gigi','Gear B : gear C = '+r(h.bc)+' = '+v[1]+' : '+v[2],'Gear C = '+v[2]+' gigi'],
   visual:bar(h.abc,v),check:{kind:'chain',ab:h.ab,bc:h.bc,ask:2,first:v[0]}},v[2]+' gigi',numWrong(rng,v[2],[v[1],v[0]/h.ab[0]*h.bc[1],v[0]+h.bc[1]-h.ab[0],v[1]+h.bc[1]-h.bc[0]],h.abc[2]===1?k:Math.max(2,h.bc[1]),v[0]).map(unit('gigi')))})}];
T.gabung=function(rng,d){return pick(rng,COMBO)(rng,d)};

/* ---------- gerbang: dibaca semasa memandu ---------- */
var G={},s2=function(a){return a.join(':')};
function gate(rng,topic,prompt,ans,wrong,explain,check){
 if(prompt.length>34||explain.length>60||ans.length>9)return null;
 wrong=wrong.filter(function(w){return w.length<10&&w!==ans}).filter(function(w,i,a){return a.indexOf(w)===i});
 if(wrong.length<2)return null;
 var c=choices(rng,ans,wrong,3);
 return{prompt:prompt,options:c.options,correct:c.correct,explain:explain,topic:topic,check:check}}
G.tulis=function(rng,d){
 var n=pick(rng,[['merah','biru'],['gear','skru'],['kereta','van'],['pen','buku'],['guru','murid'],['karipap','donat'],['hujan','cerah']]),a=terms(rng,d==='elite'?'pro':d),s=int(rng,0,1),x=a[s],y=a[1-s],t=x+y;
 if(n[1]==='murid'&&a[0]>a[1])return null;
 var u=n[0]==='hujan'?' hari ':' ',open=a[0]+u+n[0]+', '+a[1]+u+n[1]+'. ',all=d!=='rookie'&&rng()<(d==='pro'?.5:.8),A=all?[x,t]:[x,y];
 return gate(rng,'tulis',open+cap(n[s])+' : '+(all?'semua':n[1-s])+'?',r(A),ratioWrong(rng,A,all?[[x,y],[t,x],[y,t]]:[[y,x],[x,t],[y,t]]),
  all?'Semua = '+x+' + '+y+' = '+t+', jadi '+r(A)+'.':cap(n[s])+' disebut dahulu, jadi '+r(A)+'.',{kind:'write',terms:all?[x,{sum:[x,y]}]:[x,y]})};
G.termudah=function(rng,d){
 var a=terms(rng,d==='rookie'?d:'pro'),k=d==='rookie'?pick(rng,[2,3,4,5,6]):d==='pro'?pick(rng,[4,6,8,9,10]):pick(rng,[10,12,15,16]),b=times(a,k),w=[];
 for(var f=2;f<k;f++)if(k%f===0)w.push(times(a,f));
 w=(w.length?[pick(rng,w)]:[]).concat([[a[1],a[0]],[a[0],a[1]+1],[a[0]+1,a[1]]]);
 return gate(rng,'termudah',pick(rng,[r(b)+' termudah?','Bentuk termudah '+r(b)+'?']),r(a),ratioWrong(rng,a,w,true),'Bahagi dengan FSTB, iaitu '+k+': '+r(b)+' = '+r(a),{kind:'simplify',raw:b})};
G.setara=function(rng,d){
 var a=terms(rng,d==='rookie'?d:'pro'),j=d==='rookie'?1:pick(rng,d==='pro'?[1,2,3]:[2,3,4]),k=int(rng,2,d==='rookie'?5:7);if(j===k)return null;
 var b=times(a,j),A=times(a,k),e=A[0]-b[0];
 return gate(rng,'setara','Setara dengan '+r(b)+'?',r(A),ratioWrong(rng,A,[[b[0]+e,b[1]+e],[A[1],A[0]],[A[0],A[1]+a[1]]]),
  j===1?'Darab kedua-duanya dengan '+k+', jadi '+r(A):'Kedua-duanya '+r(a)+' dalam bentuk termudah.',{kind:'equiv',base:b})};
G.nilai=function(rng,d){
 var a=terms(rng,d==='rookie'?d:'pro'),k=int(rng,2,d==='rookie'?5:9),j=d==='elite'?int(rng,2,3):1,i=int(rng,0,1),b=times(a,j),v=times(a,k),q=v.slice();if(k%j===0&&j>1)return null;q[1-i]='?';
 return gate(rng,'nilai',r(b)+' = '+r(q),String(v[1-i]),numWrong(rng,v[1-i],[v[i]+b[1-i]-b[i],b[1-i]*(k+1)],a[1-i],v[i]).map(String),
  (j>1?r(b)+' = '+r(a)+'. ':'')+a[i]+' × '+k+' = '+v[i]+', '+a[1-i]+' × '+k+' = '+v[1-i],{kind:'prop',base:b,known:i,value:v[i]})};
G.tiga=function(rng,d){
 var a=terms(rng,d==='rookie'?'rookie':'pro',3),k=int(rng,2,d==='elite'?9:5),b=times(a,k),m=int(rng,0,2);
 if(d==='rookie'||rng()<.35)return gate(rng,'tiga',r(b)+' termudah?',r(a),ratioWrong(rng,a,[k===4?times(a,2):null,[a[1],a[0],a[2]],[a[0],a[2],a[1]],[a[0],a[1],a[2]+1]],true),'Bahagi ketiga-tiga dengan FSTB, iaitu '+k+'.',{kind:'simplify',raw:b});
 if(d==='pro'){var q=b.slice();q[m]='?';var i=(m+1)%3;return gate(rng,'tiga',r(a)+' = '+r(q),String(b[m]),numWrong(rng,b[m],[b[i]+a[m]-a[i]],a[m]).map(String),a[i]+' × '+k+' = '+b[i]+', jadi '+a[m]+' × '+k+' = '+b[m],{kind:'portion',ratio:a,known:['part',i],value:b[i],ask:['part',m],mul:1})}
 var big=rng()<.5,x=a.indexOf(Math.max.apply(0,a)),n=a.indexOf(Math.min.apply(0,a)),z=big?x:n,t=sum(b);if(!easy(sum(a)))return null;
 return gate(rng,'tiga','Bahagi '+t+' ikut '+s2(a)+'. '+(big?'Terbesar?':'Terkecil?'),String(b[z]),numWrong(rng,b[z],[b[big?n:x],t/3],k,t).map(String),t+' ÷ '+sum(a)+' = '+k+', '+a[z]+' × '+k+' = '+b[z],{kind:'portion',ratio:a,known:['total'],value:t,ask:['part',z],mul:1})};
G.bahagi=function(rng,d){
 var a=terms(rng,d==='rookie'?d:'pro'),k=d==='rookie'?int(rng,2,5):d==='pro'?pick(rng,[2,3,4,5,10]):int(rng,6,11),v=times(a,k),t=sum(v),say=function(p){return p[0]+' dan '+p[1]};
 if(Math.max(v[0],v[1])>99||!easy(sum(a)))return null;
 var w=[[v[1],v[0]],[t/2,t/2],[v[0]-a[0],v[1]+a[0]],[v[0]+a[0],v[1]-a[0]]].filter(function(p){return whole(p[0])&&whole(p[1])});
 return gate(rng,'bahagi','Bahagi '+t+' ikut '+r(a),say(v),U.shuffle(rng,w.map(say)),t+' ÷ '+sum(a)+' = '+k+', jadi '+a[0]+' × '+k+' dan '+a[1]+' × '+k,{kind:'split',ratio:a,total:t})};
G.banding=function(rng,d){
 var c=pick(rng,['Sirap','Kordial','Sabun','Koko','Kopi','Cuka','Teh','Gula']),m=[],y=int(rng,4,9),z=d==='rookie'?y:pick(rng,[3,4,5,6,8,10].filter(function(q){return q!==y&&U.lcm(q,y)<=40}));
 for(var i=0;i<3;i++){var q=i===1?z:y;m.push([int(rng,1,Math.min(q-1,7)),q])}
 var L=levels(m),s=L.a.slice().sort(function(p,q){return p-q});if(s[0]===s[1]||s[1]===s[2]||(d!=='rookie'&&m.some(function(p){return U.gcd(p[0],p[1])>1})))return null;
 var most=rng()<.6,b=L.a.indexOf(most?s[2]:s[0]),A=r(m[b]);
 return gate(rng,'banding',c+' : air, '+(most?'paling pekat?':'paling cair?'),A,m.filter(function(_,i){return i!==b}).map(r),
  'Air '+L.l+': '+c.toLowerCase()+' '+U.shuffle(rng,L.a).join(', ')+'. Paling '+(most?'banyak '+s[2]:'sedikit '+s[0])+', iaitu '+A,{kind:'extreme',mixes:m,want:most?'max':'min'})};
G.berayat=function(rng,d){
 var c=pick(rng,[['Guru','murid','asc',40,200],['Gula','tepung','asc',90,300],['Sirap','air','asc',60,90],['Gear A','B','',40,90],['Petrol','etanol','desc',80,80],['Pen','buku','',90,90],['Lelaki','wanita','',90,90],['Tin','botol','',90,90]]);
 var a=c[0]==='Guru'?[1,int(rng,8,15)]:terms(rng,d==='rookie'?d:'pro'),k=int(rng,2,d==='rookie'?5:9),v=times(a,k),i=int(rng,0,1);
 if((c[2]&&(c[2]==='desc')!==desc(a))||v[0]>c[3]||v[1]>c[4]||(c[0]==='Gear A'&&Math.min(v[0],v[1])<8))return null;
 var n=[c[0],c[1]];
 return gate(rng,'berayat',n[0]+':'+n[1]+' '+s2(a)+'. '+cap(n[i])+' '+v[i]+', '+(i?n[0]==='Gear A'?'A':n[0].toLowerCase():n[1])+'?',String(v[1-i]),numWrong(rng,v[1-i],[v[i]+a[1-i]-a[i]],a[1-i]===1?2:a[1-i],v[i]).map(String),
  (a[i]===1?'Darab dengan '+k:a[i]+' × '+k+' = '+v[i])+', jadi '+a[1-i]+' × '+k+' = '+v[1-i],{kind:'portion',ratio:a,known:['part',i],value:v[i],ask:['part',1-i],mul:1})};
G.gabung=function(rng,d){
 var h;if(d==='rookie'){var p=terms(rng,d),q=[p[1],int(rng,1,9)];if(p[1]===1||U.gcd(q[0],q[1])>1||p[0]===q[1])return null;h={ab:p,bc:q,l:p[1],abc:[p[0],p[1],q[1]]}}
 else h=chain(rng,d==='pro'?'rookie':'pro');
 var A=[h.abc[0],h.abc[2]];if(U.gcd(A[0],A[1])>1)return null;
 return gate(rng,'gabung','A:B = '+s2(h.ab)+', B:C = '+s2(h.bc)+'. A:C?',r(A),ratioWrong(rng,A,[d==='rookie'?[A[1],A[0]]:[h.ab[0],h.bc[1]],[A[1],A[0]],[h.ab[0],h.ab[1]+h.bc[1]]]),
  d==='rookie'?'B sama, iaitu '+h.l+'. Jadi A : C = '+r(A)+'.':'Samakan B = '+h.l+': '+h.abc[0]+' : '+h.l+' : '+h.abc[2]+', A:C = '+s2(A),{kind:'chain',ab:h.ab,bc:h.bc,ask:'ac'})};

/* ---------- soalan tala mengikut trek ---------- */
var TUNE={
 gear:{key:'gearA',min:10,max:32,full:'Nisbah bilangan gigi gear A kepada gear B',v:['gear A','gear B'],raw:function(v){return'Gear A mempunyai '+v[0]+' gigi dan gear B mempunyai '+v[1]+' gigi.'},have:function(i,x){return'Gear '+'AB'[i]+' mempunyai '+x+' gigi.'},ask:function(i){return'Berapakah bilangan gigi gear '+'AB'[i]+' yang diperlukan?'}},
 wheel:{key:'wheelF',min:35,max:60,full:'Nisbah diameter roda depan kepada roda belakang',v:['roda depan','roda belakang'],raw:function(v){return'Diameter roda depan ialah '+v[0]+' cm dan diameter roda belakang ialah '+v[1]+' cm.'},have:function(i,x){return'Diameter '+this.v[i]+' ialah '+x+' cm.'},ask:function(i){return'Berapakah diameter '+this.v[i]+' yang diperlukan?'}},
 power:{key:'powerT',min:80,max:240,full:'Nisbah kuasa gandar depan kepada gandar belakang',v:['gandar depan','gandar belakang'],raw:function(v){return'Gandar depan menerima '+v[0]+' unit kuasa dan gandar belakang menerima '+v[1]+' unit kuasa.'},tot:function(t){return'Jumlah kuasa ialah '+t+' unit.'},ask:function(i){return'Berapa unit kuasa perlu diterima oleh '+this.v[i]+'?'}},
 fuel:{key:'fuelT',min:40,max:90,full:'Nisbah petrol kepada etanol',v:['petrol','etanol'],raw:function(v){return'Tangki berisi '+v[0]+' liter petrol dan '+v[1]+' liter etanol.'},tot:function(t){return'Tangki perlu diisi dengan '+t+' liter campuran.'},ask:function(i){return'Berapa liter '+this.v[i]+' diperlukan?'}},
 balance:{key:'balanceT',min:40,max:120,full:'Nisbah pecutan kepada laju kepada cengkaman',v:['pecutan','laju','cengkaman'],raw:function(v){return'Pecutan menerima '+v[0]+' mata, laju '+v[1]+' mata dan cengkaman '+v[2]+' mata.'},tot:function(t){return'Jumlah mata tala ialah '+t+' mata.'},ask:function(i){return'Berapa mata perlu diberikan kepada '+this.v[i]+'?'}}};
/* Nilai satu bahagian yang mudah dikira */
function neat(k,d){return k<=12||k%5===0&&k<=30||d!=='rookie'&&[14,16,18,24].indexOf(k)>=0}
function tuning(o){
 var rng=o.rng||U.rng(),tr=o.track,d=o.difficulty||'rookie',id=o.component||pick(rng,RR.Data.components.filter(function(c){return c.level<=tr.level})).id;
 var c=TUNE[id],R=tr.target[id],S=sum(R),un=RR.Data.by('components',id).unit,pair=id==='gear'||id==='wheel',three=R.length===3,base=pair?R[0]:S;
 var given=tr.given[c.key]/base,ks=[given,given];
 for(var k=2;k<60;k++)if(base*k>=c.min&&base*k<=c.max&&k!==given&&neat(k,d)&&(id!=='gear'||R[1]*k<=90))ks.push(k);
 k=pick(rng,ks);
 var v=times(R,k),lead=c.full+' untuk '+tr.name+' ialah '+r(R)+'. ',q=until(function(){
  if(d==='rookie'){
   if(rng()<.5)return simplify(rng,{topic:three?'tiga':'termudah',difficulty:d,raw:v,prompt:'Tetapan untuk '+tr.name+': '+c.raw(v)+' Apakah '+c.full.charAt(0).toLowerCase()+c.full.slice(1)+' dalam bentuk termudah?'});
   var w=[v.map(function(x,i){return x+(i?0:Math.max(1,R[0]))}),v.map(function(x){return x+k}),v.slice().reverse()];
   if(three)w.push([v[0],v[2],v[1]],[v[1],v[0],v[2]]);else w.push([v[0],v[1]+R[1]],[v[0],v[1]-R[1]]);
   return build(rng,{topic:three?'tiga':'setara',difficulty:d,prompt:lead+'Tetapan manakah yang mempunyai nisbah setara? (Susunan: '+c.v.join(' : ')+')',
    hint:'Permudahkan setiap pilihan. Cari yang menjadi '+r(R)+'.',steps:['Bahagi setiap sebutan dengan '+k+'.',v.map(function(x){return x+' ÷ '+k+' = '+x/k}).join(', '),r(v)+' setara dengan '+r(R)+'.'],
    visual:bar(R,v),check:{kind:'equiv',base:R}},r(v),ratioWrong(rng,v,w))}
  var b={difficulty:d,ratio:R,k:k,names:c.v,unit:un},i=int(rng,0,R.length-1),n=pick(rng,[1,2,3,4,5,6].filter(function(n){return neat(k+n,d)}).concat(k===30?[5]:[])),t=S*k;
  if(d==='pro'){
   b.topic=pair?'nilai':three?'tiga':'bahagi';
   if(pair){i=rng()<.7?1:0;b.known=['part',1-i];b.prompt=lead+c.have(1-i,v[1-i])+' '+c.ask(i)}
   else{b.known=['total'];b.prompt=lead+c.tot(t)+' '+c.ask(i)}
   b.ask=['part',i];return portion(rng,b)}
  b.topic='berayat';
  var kind=int(rng,0,2);
  if(pair){
   var nm=c.v,G2=id==='gear';
   if(kind===0){ /* jumlah gigi / beza diameter */
    if(G2){b.known=['total'];b.ask=['part',i];b.prompt=lead+'Jumlah gigi kedua-dua gear ialah '+t+'. '+c.ask(i)}
    else{b.known=['diff',1,0];b.ask=['part',i];b.prompt=lead+'Diameter roda belakang mesti '+(R[1]-R[0])*k+' cm lebih besar daripada roda depan. '+c.ask(i)}
    return portion(rng,b)}
   if(kind===1){ /* saiz pertama ditukar */
    var m=k+n,nx=R[0]*m,y=R[1]*m,x=R[0]*k;if(nx>(G2?40:64)||(G2&&y>96)||n>4)return null;
    return build(rng,{topic:'berayat',difficulty:d,prompt:lead+(G2?'Gear A yang mempunyai '+x+' gigi diganti dengan gear A yang mempunyai '+R[0]*n+' gigi lebih banyak. Berapakah bilangan gigi gear B yang diperlukan sekarang?'
      :'Roda depan berdiameter '+x+' cm diganti dengan roda yang '+R[0]*n+' cm lebih besar. Berapakah diameter roda belakang yang diperlukan sekarang?'),
     hint:'Cari '+(G2?'bilangan gigi gear A':'diameter roda depan')+' yang baharu dahulu. Kemudian gunakan nisbah.',steps:[cap(nm[0])+' baharu = '+x+' + '+R[0]*n+' = '+nx+' '+un,(R[0]===1?'1 bahagian = '+nx:R[0]+' × '+m+' = '+nx+', jadi darab dengan '+m+'.'),cap(nm[1])+' = '+R[1]+' × '+m+' = '+y+' '+un],
     visual:bar(R,[nx,y]),check:{kind:'grow',ratio:R,known:0,from:x,add:R[0]*n,ask:1}},y+' '+un,numWrong(rng,y,[R[1]*k,R[1]*k+R[0]*n,nx+R[1]-R[0]],R[1],nx).map(unit(un)))}
   /* saiz kedua sekarang belum tepat */
   var cur=R[1]*k-n*(G2?2:1),gap=R[1]*k-cur;if(n>4||cur<=v[0])return null;
   return build(rng,{topic:'berayat',difficulty:d,prompt:lead+c.have(0,v[0])+(G2?' Gear B yang dipasang sekarang mempunyai '+cur+' gigi. Berapakah beza bilangan gigi antara gear B yang betul dengan gear B sekarang?':' Roda belakang yang dipasang sekarang berdiameter '+cur+' cm. Berapakah beza diameter antara roda belakang yang betul dengan roda belakang sekarang?'),
    hint:'Cari '+(G2?'bilangan gigi gear B':'diameter roda belakang')+' yang betul dahulu. Kemudian bandingkan dengan '+cur+' '+un+'.',
    steps:[(R[0]===1?'1 bahagian = '+v[0]:R[0]+' × '+k+' = '+v[0]+', jadi darab dengan '+k+'.'),cap(nm[1])+' yang betul = '+R[1]+' × '+k+' = '+v[1]+' '+un,'Beza = '+v[1]+' − '+cur+' = '+gap+' '+un],
    visual:bar(R,v),check:{kind:'adjust',ratio:R,known:0,value:v[0],now:cur,ask:1}},gap+' '+un,numWrong(rng,gap,[v[1]-v[0],cur-v[0],R[1]-R[0]],1).concat(numWrong(rng,gap,[gap+3,gap+5,gap+6],2)).map(unit(un)))}
  if(kind===0){ /* jumlah dinaikkan, nisbah kekal */
   var add=S*n,T1=t+add,K1=k+n;if(n>5)return null;if(id==='fuel'&&T1>100)return null;
   return build(rng,{topic:'berayat',difficulty:d,prompt:lead+{power:'Jumlah kuasa '+t+' unit dinaikkan sebanyak '+add+' unit selepas turbo dipasang.',fuel:'Pasukan merancang '+t+' liter campuran, kemudian menambah '+add+' liter lagi campuran dengan nisbah yang sama.',balance:'Jumlah '+t+' mata tala ditambah '+add+' mata lagi.'}[id]+(id==='fuel'?' Berapa liter '+c.v[i]+' diperlukan kesemuanya?':' Nisbah mesti dikekalkan. '+c.ask(i)),
    hint:'Cari jumlah yang baharu dahulu. Kemudian bahagikan mengikut nisbah.',steps:['Jumlah baharu = '+t+' + '+add+' = '+T1+' '+un,'Jumlah bahagian = '+R.join(' + ')+' = '+S,'1 bahagian = '+T1+' ÷ '+S+' = '+K1,cap(c.v[i])+' = '+R[i]+' × '+K1+' = '+R[i]*K1+' '+un],
    visual:bar(R,times(R,K1)),check:{kind:'grow',ratio:R,known:'total',from:t,add:add,ask:i}},R[i]*K1+' '+un,numWrong(rng,R[i]*K1,[R[i]*k,R[i]*k+add,T1/R.length].concat(times(R,K1)),K1,T1).map(unit(un)))}
  if(kind===1){ /* beza diberi */
   var hi=0,lo=0;R.forEach(function(p,j){if(p>R[hi])hi=j;if(p<R[lo])lo=j});var df=v[hi]-v[lo];
   b.known=['diff',hi,lo];b.ask=three||rng()<.5?['total']:['part',i];
   b.prompt=lead+{power:cap(c.v[hi])+' menerima '+df+' unit kuasa lebih banyak daripada '+c.v[lo]+'. ',fuel:'Isi padu petrol melebihi etanol sebanyak '+df+' liter. ',balance:cap(c.v[hi])+' menerima '+df+' mata lebih banyak daripada '+c.v[lo]+'. '}[id]+
    (b.ask[0]==='total'?{power:'Berapakah jumlah kuasa itu?',fuel:'Berapakah jumlah campuran di dalam tangki?',balance:'Berapakah jumlah mata tala itu?'}[id]:id==='power'?'Berapa unit kuasa diterima oleh '+c.v[i]+'?':'Berapa liter '+c.v[i]+' di dalam tangki?');
   return portion(rng,b)}
  if(id==='fuel'){var pr=int(rng,3,6);b.known=['total'];b.ask=['part',1];b.mul=pr;b.outUnit='RM';b.given=[t,pr];b.mulStep=function(x,y){return'Kos etanol = '+x+' × RM'+pr+' = RM'+y};
   b.hint='Cari isi padu etanol dahulu. Kemudian darab dengan harga seliter.';b.prompt=lead+c.tot(t)+' Harga etanol ialah RM'+pr+' seliter. Berapakah kos etanol?';return portion(rng,b)}
  if(three){b.known=['part',i];b.ask=['total'];b.prompt=lead+cap(c.v[i])+' sudah menerima '+v[i]+' mata, iaitu bahagian yang tepat. Berapakah jumlah mata tala yang perlu dibahagikan?';return portion(rng,b)}
  /* kuasa: pindahkan unit dari depan ke belakang */
  var mv=5*n,now=[v[0]+mv,v[1]-mv];if(now[1]<10||n>4)return null;
  return build(rng,{topic:'berayat',difficulty:d,prompt:lead+'Sekarang gandar depan menerima '+now[0]+' unit dan gandar belakang '+now[1]+' unit. Berapa unit perlu dipindahkan dari gandar depan ke gandar belakang?',
   hint:'Jumlah kuasa tidak berubah. Cari kuasa gandar depan yang betul dahulu.',steps:['Jumlah kuasa = '+now[0]+' + '+now[1]+' = '+t+' unit','1 bahagian = '+t+' ÷ '+S+' = '+k,'Gandar depan yang betul = '+R[0]+' × '+k+' = '+v[0]+' unit','Pindahkan '+now[0]+' − '+v[0]+' = '+mv+' unit'],
   visual:bar(R,v),check:{kind:'shift',ratio:R,now:now}},mv+' unit',numWrong(rng,mv,[Math.abs(now[0]-now[1]),mv*2,Math.abs(now[0]-now[1])/2,k],5).map(unit('unit')))
 });
 q.component=id;return q}

/* ---------- API ---------- */
RR.Math={
 question:function(o){var rng=o.rng||U.rng(),d=o.difficulty||'rookie';return T[o.topic||pick(rng,RR.Data.topicsBy[d])](rng,d)},
 gate:function(o){var rng=o.rng||U.rng(),d=o.difficulty||'rookie',t=o.topic||pick(rng,RR.Data.topicsBy[d]);return until(function(){return G[t](rng,d)})},
 gates:function(o){
  var rng=o.rng||U.rng(),d=o.difficulty||'rookie',list=o.topic?[o.topic]:U.shuffle(rng,RR.Data.topicsBy[d]),seen={},out=[],bag=[];
  for(var i=0;i<o.count;i++){
   var g=until(function(){var x=RR.Math.gate({difficulty:d,topic:list[i%list.length],rng:rng});return seen[x.prompt]?null:x});
   seen[g.prompt]=1;
   /* lorong betul diagih sama rata dalam satu perlumbaan */
   if(!bag.length)bag=U.shuffle(rng,[0,1,2]);
   var p=bag.pop(),a=g.options[g.correct];g.options[g.correct]=g.options[p];g.options[p]=a;g.correct=p;out.push(g)}
  return out},
 tuning:tuning,
 masterRun:function(rng){rng=rng||U.rng();return[['setara','rookie'],['termudah','pro'],['nilai','pro'],['bahagi','pro'],['tiga','pro'],['banding','elite'],['berayat','elite'],['gabung','elite']].map(function(x){return RR.Math.question({topic:x[0],difficulty:x[1],rng:rng})})}
};
})();
