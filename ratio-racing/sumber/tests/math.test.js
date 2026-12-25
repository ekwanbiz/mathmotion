/* Ujian penjana soalan: jawapan dikira semula dengan kaedah lain (cubaan nilai satu bahagian), bukan dengan kod modul. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
for(const f of ['02-util','03-data','10-math'])require('../src/js/'+f+'.js');
const {U,Math:M,Data:D}=globalThis.RR,DIFF=['rookie','pro','elite'],TOPICS=Object.keys(D.topics);
const nums=s=>(String(s).match(/\d+/g)||[]).map(Number);
const add=(a,b)=>a+b;
/* pembahagi sepunya terbesar secara cubaan, bebas daripada U.gcd */
function low(a){for(let d=Math.min(...a);d>1;d--)if(a.every(x=>x%d===0))return a.map(x=>x/d);return a.slice()}
const equal=(a,b)=>a.length===b.length&&a.every((x,i)=>x*b[0]===b[i]*a[0]);
function scale(ratio,size,value){for(let k=1;k<=2000;k++)if(size(ratio.map(x=>x*k))===value)return ratio.map(x=>x*k);throw new Error('tiada penyelesaian '+ratio+' '+value)}
const pickOf=s=>v=>s[0]==='part'?v[s[1]]:s[0]==='total'?v.reduce(add):v[s[1]]-v[s[2]];
const tot=v=>v.reduce(add);
function chain(c){for(let b=1;b<=400;b++){const a=c.ab[0]*b/c.ab[1],z=c.bc[1]*b/c.bc[0];if(Number.isInteger(a)&&Number.isInteger(z))return[a,b,z]}}
/* pulangkan {ratio} atau {value} atau {text} */
function solve(q){const c=q.check;switch(c.kind){
 case'write':return{ratio:c.terms.map(t=>Array.isArray(t)?t[0]-t[1]:t.sum?tot(t.sum):t)};
 case'simplify':return{ratio:low(c.raw)};
 case'units':return{ratio:low([c.big*c.factor,c.small])};
 case'rest':return{ratio:low([c.parts[0],c.parts[1]+c.parts[2]])};
 case'equiv':{const ok=q.options.filter(o=>equal(nums(o),c.base));assert.equal(ok.length,1,'satu sahaja nisbah setara: '+q.prompt);return{ratio:nums(ok[0])}}
 case'prop':return{value:c.value*c.base[1-c.known]/c.base[c.known]};
 case'portion':return{value:pickOf(c.ask)(scale(c.ratio,pickOf(c.known),c.value))*c.mul};
 case'split':return{pair:scale(c.ratio,tot,c.total)};
 case'compare':{const d=c.p[0]/c.p[1]-c.q[0]/c.q[1];return{text:Math.abs(d)<1e-9?/^Kedua-duanya sama /:d>0?/ P$/:/ Q$/}}
 case'extreme':{const v=c.mixes.map(m=>m[0]/m[1]),t=Math[c.want](...v),i=v.indexOf(t);assert.equal(v.filter(x=>Math.abs(x-t)<1e-9).length,1);return q.hint?{text:new RegExp(' '+'PQRS'[i]+'$')}:{ratio:c.mixes[i]}}
 case'chain':{const v=chain(c);if(c.ask==='abc')return{ratio:v};if(c.ask==='ac')return{ratio:low([v[0],v[2]])};
  return{value:(c.total?scale(v,tot,c.total):scale(v,x=>x[0],c.first))[c.ask]}}
 case'change':{const v=scale(c.ratio,tot,c.total);return{ratio:low(v.map((x,i)=>x+c.add[i]))}}
 case'pour':{const v=c.jugs.map(j=>scale(j.ratio,tot,j.total));return{ratio:low([v[0][0]+v[1][0],v[0][1]+v[1][1]])}}
 case'rebatch':return{value:c.total*c.batch[c.ask]/tot(c.batch)};
 case'grow':return{value:c.known==='total'?(c.from+c.add)*c.ratio[c.ask]/tot(c.ratio):(c.from+c.add)*c.ratio[c.ask]/c.ratio[c.known]};
 case'adjust':return{value:c.value*c.ratio[c.ask]/c.ratio[c.known]-c.now};
 case'shift':return{value:c.now[0]-tot(c.now)*c.ratio[0]/tot(c.ratio)};
 default:throw new Error('check tidak dikenali: '+c.kind)}}
/* nombor yang diberi dalam check mesti memang tertulis dalam soalan */
function given(c){switch(c.kind){
 case'write':return c.terms.flatMap(t=>t.sum||t);case'simplify':return c.raw;case'units':return[c.big,c.small];case'rest':return c.parts;case'equiv':return c.base;
 case'prop':return[...c.base,c.value];case'portion':return[...c.ratio,...(c.given||[c.value])];case'split':return[...c.ratio,c.total];
 case'compare':return[...c.p,...c.q];case'extreme':return c.mixes.flat();case'chain':return[...c.ab,...c.bc,...(c.total?[c.total]:[]),...(c.first?[c.first]:[])];
 case'change':return[...c.ratio,c.total,Math.max(...c.add)];case'pour':return c.jugs.flatMap(j=>[...j.ratio,j.total]);case'rebatch':return[...c.batch,c.total];
 case'grow':return[...c.ratio,c.from,c.add];case'adjust':return[...c.ratio,c.value,c.now];case'shift':return[...c.ratio,...c.now]}}
function common(q,n){
 const where=q.topic+' | '+q.prompt+' | '+q.options.join(' / '),ans=q.options[q.correct],s=solve(q);
 assert.equal(q.options.length,n,where);assert.equal(new Set(q.options).size,n,'pilihan berulang: '+where);
 for(const o of q.options){assert.ok(typeof o==='string'&&!/undefined|NaN|null|\.\d|-\d/.test(o),where);assert.ok(nums(o).every(x=>x>0),where)}
 if(s.ratio)assert.equal(ans,s.ratio.join(' : '),where);
 if(s.pair)assert.deepEqual(nums(ans),s.pair,where);
 if(s.value!=null){assert.ok(Number.isInteger(s.value)&&s.value>0,where);assert.deepEqual(nums(ans),[s.value],where);assert.equal(q.options.filter(o=>nums(o)[0]===s.value).length,1,where)}
 if(s.text){assert.match(ans,s.text,where);assert.equal(q.options.filter(o=>s.text.test(o)).length,1,where)}
 /* nisbah setara dengan jawapan hanya dibenarkan jika soalan minta bentuk termudah */
 if(s.ratio&&!/termudah/i.test(q.prompt)&&q.check.kind!=='extreme')assert.equal(q.options.filter(o=>equal(nums(o),nums(ans))).length,1,'dua jawapan setara: '+where);
 if(/termudah/i.test(q.prompt)&&s.ratio)assert.deepEqual(low(nums(ans)),nums(ans),where);
 const have=nums(q.prompt+(q.hint?'':' '+q.options.join(' ')));for(const x of given(q.check))assert.ok(have.includes(x),x+' tiada dalam soalan: '+where);
 const all=[q.prompt,q.hint||'',...(q.steps||[q.explain])].join('\n');
 assert.ok(!/undefined|NaN|null|\[object|—|  |\.\./.test(all),all);
 assert.ok(D.topics[q.topic],where)}
/* setiap "a op b = c" dalam langkah mesti benar */
function sums(lines){for(const l of lines)for(const m of l.matchAll(/(?<![\d(] [+−×÷] |\d)(\d+) ([+−×÷]) (?:RM)?(\d+) = (?:RM)?(\d+)(?! \d)/g)){
 const a=+m[1],b=+m[3],r={'+':a+b,'−':a-b,'×':a*b,'÷':a/b}[m[2]];assert.equal(+m[4],r,'pengiraan salah: '+l)}}
function full(q){
 common(q,4);sums(q.steps);
 const where=q.prompt+' || '+q.steps.join(' // ');
 assert.equal(q.answer,q.options[q.correct]);assert.ok(q.steps.length>=1&&q.steps.length<=4,where);
 q.steps.forEach(s=>assert.ok(s.length<=85,'langkah panjang: '+s));assert.ok(q.prompt.length<=300,where);assert.ok(q.hint.length>20&&q.hint.length<=150,q.hint);
 assert.ok(q.visual.parts.length===q.visual.labels.length&&q.visual.parts.every(x=>Number.isInteger(x)&&x>0&&x<=24),JSON.stringify(q.visual)+where);
 /* petunjuk tidak membocorkan jawapan */
 assert.ok(!q.hint.includes(q.answer)||q.prompt.includes(q.answer),'petunjuk bocor: '+q.hint+' | '+q.answer);
 if(/^\D*\d+\D*$/.test(q.answer)){const v=nums(q.answer)[0];assert.ok(!nums(q.hint).includes(v)||nums(q.prompt).includes(v)||Object.values(q.check.ratio||[]).includes(v)||v===1,'petunjuk bocor: '+q.hint+' | '+q.answer)}
 /* langkah terakhir atau sebelumnya memuatkan jawapan */
 assert.ok(nums(q.answer).every(x=>q.steps.join(' ').match(new RegExp('(^|\\D)'+x+'(\\D|$)')))||q.check.kind==='extreme',where)}
function even(count,n,what){const t=count.reduce(add),e=t/n;count.forEach(c=>assert.ok(Math.abs(c-e)<4.5*Math.sqrt(e*(1-1/n)),what+' tidak sekata: '+count))}

for(const t of TOPICS)test('soalan '+t,()=>{for(const d of DIFF){
 const rng=U.rng(TOPICS.indexOf(t)*1000+DIFF.indexOf(d)),pos=[0,0,0,0],seen=new Set();
 for(let i=0;i<3000;i++){const q=M.question({topic:t,difficulty:d,rng});assert.equal(q.topic,t);assert.equal(q.difficulty,d);full(q);pos[q.correct]++;seen.add(q.prompt)}
 even(pos,4,t+' '+d);assert.ok(seen.size>=60,t+' '+d+' kurang variasi: '+seen.size)}});
for(const t of TOPICS)test('gerbang '+t,()=>{for(const d of DIFF){
 const rng=U.rng(77+TOPICS.indexOf(t)),pos=[0,0,0];
 for(let i=0;i<3000;i++){const g=M.gate({topic:t,difficulty:d,rng});common(g,3);sums([g.explain]);pos[g.correct]++;
  assert.ok(g.prompt.length<=34,g.prompt);assert.ok(g.explain.length<=60,g.explain);assert.ok(g.options.every(o=>o.length<=9),g.options.join())}
 even(pos,3,t+' '+d)}});
test('gates: tiada soalan berulang, lorong betul diagih',()=>{const rng=U.rng(5);
 for(const d of DIFF)for(const t of [undefined,...TOPICS])for(let i=0;i<60;i++){
  const g=M.gates({difficulty:d,topic:t,count:6,rng});assert.equal(g.length,6);assert.equal(new Set(g.map(x=>x.prompt)).size,6);g.forEach(x=>common(x,3));
  assert.deepEqual([0,1,2].map(p=>g.filter(x=>x.correct===p).length),[2,2,2]);
  if(!t)assert.deepEqual(new Set(g.map(x=>x.topic)),new Set(D.topicsBy[d]));else assert.ok(g.every(x=>x.topic===t))}});
test('tala: betul bagi setiap trek, komponen dan tahap',()=>{const rng=U.rng(9);
 for(const track of D.tracks)for(const c of D.components)for(const d of DIFF){const seen=new Set();
  for(let i=0;i<500;i++){const q=M.tuning({track,difficulty:d,component:c.id,rng});assert.equal(q.component,c.id);full(q);seen.add(q.prompt+q.answer);assert.ok(q.prompt.includes(track.name));
   if(q.check.ratio)assert.deepEqual(q.check.ratio,track.target[c.id]);else assert.ok(equal(q.check.raw||q.check.base,track.target[c.id]))}
  assert.ok(seen.size>=5,[track.id,c.id,d,seen.size].join(' '))}
 for(const track of D.tracks)for(let i=0;i<50;i++){const q=M.tuning({track,difficulty:'pro',rng});assert.ok(D.by('components',q.component).level<=track.level)}});
test('masterRun: 8 soalan mengikut susunan',()=>{for(let s=0;s<200;s++){const r=M.masterRun(U.rng(s));r.forEach(full);
 assert.deepEqual(r.map(q=>q.topic),['setara','termudah','nilai','bahagi','tiga','banding','berayat','gabung']);
 const l=r.map(q=>DIFF.indexOf(q.difficulty));assert.deepEqual(l,l.slice().sort())}});
test('lalai: topik ikut tahap, rng pilihan, benih sama memberi soalan sama',()=>{
 for(const d of DIFF)for(let i=0;i<50;i++){const q=M.question({difficulty:d});assert.ok(D.topicsBy[d].includes(q.topic));full(q)}
 assert.deepEqual(M.question({difficulty:'elite',rng:U.rng(3)}),M.question({difficulty:'elite',rng:U.rng(3)}));
 assert.equal(M.masterRun().length,8)});
