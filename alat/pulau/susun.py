"""Tambah tiga cadangan susunan halaman GAMES ke dalam pratonton (selepas bina.py)."""
import shutil,re,json,os
O='/home/claude/pratonton_layout/keluar/game/';P='/home/claude/pulau/'
L=[('dimensi','Math Dimension','Bentuk 3D dan bentangan','#7C5CFF'),('pecahan','Kota Pecahan','Pecahan','#DB4079'),('koordinat','Lautan Koordinat','Koordinat','#0E8FD6'),('sudut','Menara Laser','Garis dan sudut','#12A277'),('dadu','Planet Dadu','Kebarangkalian','#B57300'),('timbang','Timbangan Ajaib','Persamaan linear','#1F9C95'),('isipadu','Kilang Isi Padu','Isi padu','#5C6FA8'),('integer','Menara Integer','Integer','#3F8A28'),('laju','Litar Laju','Laju dan pecutan','#E2542B'),('pola','Kuil Pola','Pola dan jujukan','#B9781B'),('cermin','Hutan Cermin','Pantulan','#6A54C9')]
for k,*_ in L:shutil.copy(P+k+'.webp',O+'pulau-'+k+'.webp')
h=open(O+'index.html').read()
D=[dict(id=k,nama=n,topik=t,w=w,url='../dimensi/index.html' if k=='dimensi' else '') for k,n,t,w in L]
css='''
/* ===== dunia 3D ===== */
html,body{overflow-x:clip}
.tb{display:flex;gap:6px;margin-left:auto;padding:4px;border-radius:16px;border:2px solid var(--line);border-bottom-width:5px;background:var(--card)}.tb button{border:0;background:none;border-radius:11px;height:38px;padding:0 16px;font-weight:900;color:var(--p);cursor:pointer}.tb [aria-pressed=true]{background:var(--pil);color:#fff}
@media(max-width:480px){.tb button{padding:0 11px;font-size:14px}header h1{display:none}}
[hidden]{display:none!important}
#tiga{padding-bottom:92px}
/* 1. pulau */
.s1{background:linear-gradient(#8FDBFF,#5FB4F5 34%,#5C74E8 68%,#3A2C93);min-height:calc(100vh - 80px);position:relative;overflow:hidden;padding:26px 0 130px}
.s1 .aw{position:absolute;width:260px;height:70px;border-radius:60px;background:#fff;opacity:.55}.s1 .aw:before,.s1 .aw:after{content:'';position:absolute;border-radius:50%;background:inherit}.s1 .aw:before{width:110px;height:110px;left:44px;top:-54px}.s1 .aw:after{width:84px;height:84px;right:46px;top:-36px}
.s1 .lt{position:relative;max-width:1280px;margin:0 auto;padding:0 24px;display:grid;grid-template-columns:repeat(8,1fr);gap:18px 6px}
.s1 button{grid-column:span 2;position:relative;border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center}
.s1 button:nth-child(7n+5){grid-column:2/span 2}.s1 button:nth-child(2n){margin-top:44px}
.s1 img{width:100%;height:auto;aspect-ratio:1/.95;object-fit:contain;object-position:50% 100%;animation:ap 5s ease-in-out infinite alternate;filter:drop-shadow(0 26px 16px #1a1f6a40);transition:scale .25s}.s1 button:nth-child(3n) img{animation-delay:-2.2s;animation-duration:6s}.s1 button:nth-child(3n+1) img{animation-delay:-3.6s}
@keyframes ap{to{translate:0 -12px}}
.nm{display:block;text-align:center;padding:8px 18px 9px;border-radius:18px;background:#fff;color:#2A2550;border-bottom:5px solid #cfd3ee;margin-top:5px;position:relative;font-size:18px;font-weight:900;line-height:1.15}.nm small{display:block;font-size:14px;font-weight:800;color:#5B5785}
.s1 button:focus-visible{outline:none}.s1 button:focus-visible .nm{outline:4px solid #FFC800}
@media(hover:hover){.s1 button:hover img{scale:1.07}}
@media(max-width:820px){.s1 .lt{grid-template-columns:repeat(4,1fr);padding:0 10px;gap:6px 0}.s1 button:nth-child(n){grid-column:span 2;margin-top:0}.s1 button:nth-child(2n){margin-top:78px;margin-bottom:-78px}.nm{font-size:15.5px;padding:7px 12px 8px;border-radius:15px}.nm small{font-size:13px}.s1{padding-bottom:150px}}
/* 2. pentas */
.s2{--w:#7C5CFF;background:var(--w);transition:background .45s;height:calc(100vh - 80px);height:calc(100dvh - 80px);min-height:520px;display:flex;flex-direction:column;padding-bottom:74px;position:relative;overflow:hidden}
.s2:before{content:'';position:absolute;left:50%;top:44%;width:150vmax;height:150vmax;translate:-50% -50%;background:radial-gradient(circle,#ffffff55,#ffffff00 42%)}
.s2 .rl{flex:1;min-height:0;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;position:relative}.rl::-webkit-scrollbar,.jl::-webkit-scrollbar{display:none}
.s2 article{flex:0 0 100%;scroll-snap-align:center;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:center;gap:20px;max-width:none;padding:10px max(40px,calc(50vw - 580px));min-height:0;color:#fff}
.s2 article h2{font-size:clamp(38px,6vw,84px);font-weight:900;line-height:.98;letter-spacing:-.03em;margin:0}.s2 article p{font-size:clamp(17px,1.7vw,23px);font-weight:800;margin:12px 0 22px}
.s2 article img{width:100%;height:100%;max-height:62vh;object-fit:contain;min-height:0;filter:drop-shadow(0 30px 24px #0004)}
.bt{border:0;height:58px;padding:0 44px;border-radius:18px;background:#fff;border-bottom:6px solid #0003;color:#231C4D;font-size:21px;font-weight:900;cursor:pointer}.bt:active{translate:0 3px;border-bottom-width:3px}
.s2 .jl{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:6px 24px 10px;position:relative;justify-content:safe center}.jl button{flex:none;width:92px;height:76px;padding:4px;border-radius:16px;border:3px solid transparent;background:#ffffff2e;cursor:pointer}.jl img{width:100%;height:100%;object-fit:contain}.jl [aria-pressed=true]{background:#fff}
@media(max-width:820px) and (orientation:portrait){.s2 article{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;padding:8px 24px 14px;text-align:center;gap:6px}.s2 article img{grid-row:1;max-height:none}.s2 article>div{grid-row:2}.s2 .jl{padding:6px 14px 8px}.jl button{width:70px;height:60px}}
@media(max-height:560px){.s2{min-height:300px;padding-bottom:58px}.s2 .jl{display:none}.s2 article p{margin:6px 0 10px}.bt{height:48px}}
/* 3. dinding poster */
.s3{max-width:1280px;margin:0 auto;padding:22px 24px 30px;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:clamp(190px,17.5vw,232px);grid-auto-flow:dense;gap:14px}
.s3 button{position:relative;overflow:hidden;border:0;border-radius:24px;border-bottom:7px solid #0003;background:var(--w);color:#fff;text-align:left;cursor:pointer;padding:0}
.s3 button:before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 60% 34%,#ffffff66,#ffffff00 62%)}
.s3 img{position:absolute;left:6%;right:6%;width:88%;top:5%;height:68%;object-fit:contain;transition:scale .25s}
.s3 span{position:absolute;left:16px;right:12px;bottom:11px;font-size:20px;font-weight:900;line-height:1.12}.s3 small{display:block;font-size:14.5px;font-weight:800;margin-top:2px}
.s3 .b{grid-column:span 2;grid-row:span 2}.s3 .b span{font-size:42px;left:26px;bottom:22px;letter-spacing:-.02em}.s3 .b small{font-size:19px;letter-spacing:0}.s3 .b img{height:74%;top:4%}
.s3 .l{grid-column:span 2}.s3 .l img{left:auto;right:3%;width:56%;height:90%}.s3 .l span{right:50%;font-size:26px}
@media(hover:hover){.s3 button:hover img{scale:1.06}}
@media(max-width:820px){.s3{grid-template-columns:1fr 1fr;grid-auto-rows:178px;padding:14px;gap:11px}.s3 span{font-size:17px;left:13px;bottom:9px}.s3 small{font-size:13.5px}.s3 .b span{font-size:33px;left:20px;bottom:18px}.s3 .b small{font-size:16px}.s3 .l span{font-size:21px}}
/* kad contoh + bar pilihan pratonton */
.cth{padding:20px 24px 24px;text-align:center}.cth img{width:min(320px,80%);height:auto}.cth h2{margin:6px 0 0;font-size:28px}.cth p{color:var(--p);margin:6px 0 18px}.cth .bt{background:var(--pil);color:#fff}
.pb{position:fixed;z-index:5;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));translate:-50% 0;display:flex;align-items:center;gap:5px;padding:6px;border-radius:18px;background:#14152B;color:#fff;box-shadow:0 8px 24px #0006;max-width:calc(100% - 16px)}.pb b{padding:0 6px 0 10px;font-size:14px;white-space:nowrap}.pb button{border:0;border-radius:12px;height:42px;padding:0 15px;background:#ffffff1c;color:#fff;font-weight:900;cursor:pointer;white-space:nowrap}.pb [aria-pressed=true]{background:#FFC800;color:#3A2600}@media(max-width:480px){.pb b{display:none}}
@media(prefers-reduced-motion:reduce){.s1 img{animation:none}}
</style>'''
h=h.replace('</style>',css,1)
h=h.replace('<h1>Games</h1></header>','<h1>Games</h1><div class="tb" role="group" aria-label="Jenis game"><button type="button" data-tb="tiga" aria-pressed="true">Dunia 3D</button><button type="button" data-tb="bebas" aria-pressed="false">Game bebas</button></div></header>\n<section id="tiga" aria-label="Dunia 3D"></section>')
h=h.replace('<main>\n <section class="dunia" id="dunia" aria-label="Dunia 3D"></section>\n <h2>Game bebas</h2>','<main id="bebas" hidden>\n <h2 style="margin-top:4px">Pilih game, kemudian pilih bab</h2>')
h=h.replace('<dialog id="dg"','<div class="pb" id="pb" role="group" aria-label="Cadangan susunan"><b>Susunan</b><button type="button" data-s="1">1 Pulau</button><button type="button" data-s="2">2 Pentas</button><button type="button" data-s="3">3 Poster</button></div>\n<dialog id="dg"')
h=re.sub(r"/\* dunia 3D: tambah.*?\n.*?\n",'const D3='+json.dumps(D,ensure_ascii=False)+';\n',h);h=re.sub(r"\$\('#dunia'\).innerHTML.*\n",'',h)
js='''/* tiga cadangan susunan */
const im=(k,l)=>`<img src="pulau-${k.id}.webp" alt=""${l?' loading="lazy"':''}>`,T3=$('#tiga');let sus=1;try{sus=+localStorage.getItem('pratonton-susun')||1}catch(e){}
function buka(i){const k=D3[i];if(k.url){location.href=k.url;return}dg.innerHTML=`<div class="cth">${im(k)}<h2 id="dgn">${k.nama}</h2><p>${k.topik}. Ini contoh sahaja. Game sebenar akan diletakkan di sini.</p><button type="button" class="bt">Tutup</button></div>`;dg.querySelector('.bt').onclick=()=>dg.close();dg.showModal()}
function susun(){document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===sus));const nm=k=>`${k.nama}<small>${k.topik}</small>`;
 if(sus===1)T3.innerHTML=`<div class="s1"><i class="aw" style="left:-4%;top:9%"></i><i class="aw" style="right:-3%;top:26%;scale:1.2"></i><i class="aw" style="left:6%;top:52%;opacity:.25"></i><i class="aw" style="right:8%;top:76%;opacity:.16;scale:1.3"></i><div class="lt">${D3.map((k,i)=>`<button type="button" data-g="${i}">${im(k,i>7)}<span class="nm">${nm(k)}</span></button>`).join('')}</div></div>`;
 else if(sus===3)T3.innerHTML=`<div class="s3">${D3.map((k,i)=>`<button type="button" data-g="${i}" class="${i===0?'b':i===5||i===8?'l':''}" style="--w:${k.w}">${im(k,i>7)}<span>${nm(k)}</span></button>`).join('')}</div>`;
 else{T3.innerHTML=`<div class="s2"><div class="rl" tabindex="0" aria-label="Leret untuk tukar game">${D3.map((k,i)=>`<article><div><h2>${k.nama}</h2><p>${k.topik}</p><button type="button" class="bt" data-g="${i}">Main</button></div>${im(k)}</article>`).join('')}</div><div class="jl">${D3.map((k,i)=>`<button type="button" data-j="${i}" aria-label="${k.nama}">${im(k)}</button>`).join('')}</div></div>`;
  const rl=T3.querySelector('.rl'),s=T3.firstChild,J=[...T3.querySelectorAll('[data-j]')];let kini=-1;const tk=()=>{const i=Math.min(D3.length-1,Math.max(0,Math.round(rl.scrollLeft/rl.clientWidth)));if(i===kini)return;kini=i;s.style.setProperty('--w',D3[i].w);J.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));const jl=J[i].parentElement;jl.scrollTo({left:J[i].offsetLeft-jl.clientWidth/2+46,behavior:'smooth'})};
  rl.onscroll=tk;tk();const pergi=i=>rl.scrollTo({left:i*rl.clientWidth,behavior:'smooth'});J.forEach((b,j)=>b.onclick=()=>pergi(j));rl.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();pergi(kini+(e.key==='ArrowRight'?1:-1))}}}
 T3.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>buka(+b.dataset.g))}
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sus=+b.dataset.s;try{localStorage.setItem('pratonton-susun',sus)}catch(e){}susun();scrollTo(0,0)});
document.querySelectorAll('[data-tb]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tb]').forEach(x=>x.setAttribute('aria-pressed',x===b));const t=b.dataset.tb==='tiga';T3.hidden=!t;$('#pb').hidden=!t;$('#bebas').hidden=t;scrollTo(0,0)});
'''
h=h.replace("const dg=$('#dg');let g=null;",js.replace("/* tiga","const dg=$('#dg');let g=null;\n/* tiga",1)+"susun();\n")
if 1:
    # kembali dari game bebas: terus ke tab game bebas
    h=h.replace("susun();\n","susun();if(P.get('b'))$('[data-tb=bebas]').click();\n",1)
open(O+'index.html','w').write(h)
