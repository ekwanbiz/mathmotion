import * as G from './src/geometri.js';
let gagal=0;const s=(n,ok,x='')=>{if(!ok)gagal++;console.log(ok?'LULUS':'GAGAL',n,x)};
const P=G.PEPEJAL;
for(const k of ['kubus','kuboid','prisma3','piramid4','piramid3','prisma6','silinder','kon']){const S=P[k],L=G.senaraiSah(S),X=G.senaraiPalsu(S);
 const F=S.F.length,E=S.E.length,V=S.V.length;s(k+' Euler',V-E+F===2,`${F} muka ${V} bucu ${E} tepi`);
 s(k+' semua sah',L.length>0&&L.every(B=>G.semak(B).sah),L.length);s(k+' semua palsu tidak sah',X.length>0&&X.every(B=>!G.semak(B).sah||B.ralat),X.length+' / '+(S.palsuPenuh||[]).length);
 // rata: semua bucu pada satah tapak; luas kekal
 const luas=p=>Math.abs(p.reduce((a,q,i)=>{const r=p[(i+1)%p.length];return a+q[0]*r[1]-r[0]*q[1]},0)/2),l3=f=>{let a=[0,0,0];const v=f.v.map(i=>S.V[i]);v.forEach((q,i)=>{a=G.jumlah(a,G.silang(q,v[(i+1)%v.length]))});return G.pjg(a)/2};
 s(k+' rata dan luas sama',L.every(B=>{const M=G.pose(B,1);return B.N.every((x,i)=>S.F[x.f].v.every(v=>Math.abs(G.guna(M[i],S.V[v])[1]-S.V[S.F[0].v[0]][1])<1e-6))&&Math.abs(G.rata(B).reduce((a,p)=>a+luas(p),0)-S.F.reduce((a,f)=>a+l3(f),0))<1e-6}));
 // terlipat t=0: setiap muka di tempat asal; di tengah: panjang engsel kekal
 s(k+' tepi engsel tidak terpisah',L.concat(X).every(B=>[.2,.5,.8].every(t=>{const M=G.pose(B,t);return B.N.every((x,i)=>{if(!i||x.skala||B.N[x.p].skala)return true;const e=S.E[x.e];return[e.a,e.b].every(v=>G.pjg(G.tolak(G.guna(M[i],S.V[v]),G.guna(M[x.p],S.V[v])))<1e-6)})})));}
s('kubus 11 bentangan',G.senaraiSah(P.kubus).length===11);s('kuboid 54 bentangan',G.senaraiSah(P.kuboid).length===54);s('tetrahedron 2',G.senaraiSah(P.piramid3).length>=2,G.senaraiSah(P.piramid3).length);s('piramid 8',G.senaraiSah(P.piramid4).length===8);
// semua 35 heksomino: tepat 11 sah
const K=new Map();const norm=c=>{let b=null;for(let m=0;m<2;m++)for(let r=0;r<4;r++){let d=c.map(([x,y])=>{if(m)x=-x;for(let i=0;i<r;i++)[x,y]=[-y,x];return[x,y]});const mx=Math.min(...d.map(p=>p[0])),my=Math.min(...d.map(p=>p[1]));const k=d.map(p=>(p[0]-mx)+','+(p[1]-my)).sort().join(' ');if(!b||k<b)b=k}return b};
let L=[[[0,0]]];for(let n=1;n<6;n++){const m=new Map();L.forEach(c=>c.forEach(([x,y])=>[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{if(!c.some(p=>p[0]===x+a&&p[1]===y+b)){const d=[...c,[x+a,y+b]];m.set(norm(d),d)}})));L=[...m.values()]}
const kc=new Set(G.senaraiSah(P.kubus).map(G.kunci));let sah=0,beza=0;L.forEach(c=>{const B=G.petakKubus(c),a=kc.has(G.kunci(B)),b=G.semak(B);const d=!b.ganda.length&&!b.hilang.length;if(a)sah++;if(a!==d)beza++});
s('35 heksomino, 11 sah',L.length===35&&sah===11&&beza===0,[L.length,sah,beza].join());
s('garis luar silinder 1 segi empat + 2 bulatan',G.garisLuar(G.senaraiSah(P.silinder)[0]).length===3);
const B=G.kulitSfera(P.sfera);s('sfera: kulit lengkap, tapi bukan bentangan',B.N.length===P.sfera.F.length,B.N.length);
console.log(gagal?gagal+' GAGAL':'SEMUA LULUS');process.exit(gagal?1:0);
