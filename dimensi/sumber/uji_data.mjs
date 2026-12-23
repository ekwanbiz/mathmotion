import {PETUNJUK,MAKLUMAT} from './src/data.js';import * as G from './src/geometri.js';let g=0;const s=(n,o,x='')=>{if(!o)g++;console.log(o?'LULUS':'GAGAL',n,x)};
for(const id in PETUNJUK){const P=PETUNJUK[id];s(id+' semua petunjuk benar',P.every(p=>p[1](id)));const L=Object.keys(PETUNJUK).filter(x=>P.every(p=>p[1](x)));s(id+' petunjuk unik',L.length===1&&L[0]===id,L.join());const S=G.PEPEJAL[id];if(!S.lengkung)s(id+' bilangan muka/bucu/tepi',MAKLUMAT[id].kira.join()===[S.F.length,S.V.length,S.E.length].join())}
console.log(g?'GAGAL '+g:'SEMUA LULUS');
