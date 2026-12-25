import { janaSoalan } from '../js/soalan.js';
const N=50000; let q=null, bad=[], c={}, pos=[0,0,0], rank=[0,0,0], maxOp=0,maxAns=0, rep=0; const uniq=new Set();
for(let i=0;i<N;i++){const l=q;q=janaSoalan(Math.random,l);const m=q.teks.match(/^(\d+) (\+|−|×|÷) (\d+) = \?$/);
 const e=x=>bad.push([x,JSON.stringify(q)]); if(!m){e('fmt');continue}
 const a=+m[1],b=+m[3],o=m[2],r=o=='+'?a+b:o=='−'?a-b:o=='×'?a*b:a/b;
 if(r!==q.jawapan||q.pilihan[q.betul]!==r)e('salah'); if(new Set(q.pilihan).size!==3)e('dup'); if(q.pilihan.length!==3)e('n');
 if(q.pilihan.some(x=>!Number.isInteger(x)||x<0))e('neg/dec'); if((o=='+')&&(a>20||b>20||r>30))e('besar'); if(o=='−'&&a>20)e('besar');
 if(o=='×'&&!((a>=2&&a<=5)||(b>=2&&b<=5)))e('sifir'); if(o=='÷'&&!(b>=2&&b<=5))e('bahagi');
 if(l&&l.teks===q.teks)rep++; uniq.add(q.teks); c[o]=(c[o]||0)+1;pos[q.betul]++;rank[q.pilihan.filter(x=>x<r).length]++;maxOp=Math.max(maxOp,a,b);maxAns=Math.max(maxAns,r)}
console.log({N,bad:bad.length,contoh:bad.slice(0,3),c,pos,rank,maxOp,maxAns,rep,uniq:uniq.size});
