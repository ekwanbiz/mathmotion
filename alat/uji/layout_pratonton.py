"""Pratonton layout baharu: halaman utama + murid + GAMES (semua boleh dimain). Bab dibuka di laman sebenar."""
import os,re,shutil,glob
R='/home/claude/ekwanbiz/mathmotion/';O='/home/claude/pratonton_layout/keluar/'
shutil.rmtree(O,ignore_errors=True);os.makedirs(O+'teras')
bersih=lambda h:re.sub(r'<link rel="(?:manifest|apple-touch-icon)"[^>]*>\n?','',re.sub(r'<script src="[./]*teras/(?:ga|kunci)\.js"></script>\n?','',h))
h=bersih(open(R+'index.html').read());h=re.sub(r'<!--seo-->.*?<!--/seo-->','',h,flags=re.S)
h=h.replace("if('serviceWorker' in navigator)","if(0)").replace('src="/','src="').replace("logo:'/","logo:'")
h=h.replace('href="game/"','href="game/index.html"')
h=re.sub(r'<title>[^<]*</title>','<title>TerokaMath: layout baharu (pratonton)</title>',h)
# bab tiada dalam pratonton: buka laman sebenar dalam tab baharu
h=h.replace('</body>','''<script>document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(a){e.preventDefault();window.open('https://terokamath.com'+a.getAttribute('href'),'_blank','noopener')}},true)</script></body>''')
open(O+'index.html','w').write(h)
shutil.copytree(R+'game',O+'game',ignore=shutil.ignore_patterns('*.md'))
for f in('index.html','main.html'):
    p=O+'game/'+f;x=bersih(open(p).read()).replace("if('serviceWorker' in navigator)","if(0)").replace('href="../#/"','href="../index.html#/"').replace("'../#/'+","'../index.html#/'+").replace("/',nama:","/index.html',nama:");x=re.sub(r'<link rel="canonical".*?</script>\n','',x,flags=re.S) if f=='index.html' else x;open(p,'w').write(x)
os.makedirs(O+'dimensi');shutil.copy(R+'dimensi/gambar.webp',O+'dimensi');x=open(R+'dimensi/index.html').read().replace('href="/game/"','href="../game/index.html"');open(O+'dimensi/index.html','w').write(x)
for q in('koordinat3d','transformation-realm','pattern-universe','ratio-racing','algebra-hacker','fraction-factory','math-ninja','math-robot','math-explorer'):
    os.makedirs(O+q);open(O+q+'/index.html','w').write(open(R+q+'/index.html').read().replace("a.href='/game/'","a.href='../game/index.html'"))
for f in('asas.js','bahasa.js','kunci-game.js'):shutil.copy(R+'teras/'+f,O+'teras')
shutil.copytree(R+'teras/fonts',O+'teras/fonts');shutil.copytree(R+'sk/ikon',O+'sk/ikon');os.makedirs(O+'icons');shutil.copy(R+'icons/logo.svg',O+'icons')
for b in re.findall(r'"id": "(\w+)"',open(R+'game/senarai.js').read()):
    os.makedirs(O+b)
    for f in('bab.js','soalan.js','logo.svg'):shutil.copy(R+b+'/'+f,O+b)
F=[os.path.relpath(p,O) for p in glob.glob(O+'**',recursive=True) if os.path.isfile(p)]
print(len(F),sum(os.path.getsize(O+x) for x in F)//1024,'KB');print([x for x in F if x.count('/')<2 and not re.match(r'\w+/(bab|soalan)\.js|\w+/logo.svg',x)])
# ---- padatkan: logo jadi data URI, bab.js+soalan.js digabung ikut tingkatan
import json,urllib.parse
S=[(a,int(t)) for a,t in re.findall(r'"id": "(\w+)", "t": (\d)',open(R+'game/senarai.js').read())]
uri=lambda p:'data:image/svg+xml,'+urllib.parse.quote(open(p).read(),safe=" =:/;,()'").replace("'",'%27')
h=open(O+'index.html').read()
M={b+'/logo.svg':uri(O+b+'/logo.svg') for b,_ in S}|{'sk/ikon/'+os.path.basename(p):uri(p) for p in glob.glob(O+'sk/ikon/*.svg')}
h=h.replace("const APPS=[","const LG="+json.dumps(M)+";const APPS=[",1).replace('src="${a.logo}"','src="${LG[a.logo]}"').replace('src="sk/ikon/${g}.svg"',"src=\"${LG['sk/ikon/'+g+'.svg']}\"").replace('src="${k}/logo.svg"',"src=\"${LG[k+'/logo.svg']}\"").replace('src="/${k}/logo.svg"',"src=\"${LG[k+'/logo.svg']}\"")
open(O+'index.html','w').write(h)
os.makedirs(O+'data')
for t in range(1,6):
    D={b:[open(O+b+'/bab.js').read(),open(O+b+'/soalan.js').read()] for b,x in S if x==t}
    open(O+f'data/t{t}.js','w').write('window.TGD='+json.dumps(D,ensure_ascii=False))
for b,_ in S:shutil.rmtree(O+b)
shutil.rmtree(O+'sk')
p=O+'game/teras-game.js';x=open(p).read();a="await tgMuat('../' + TMG.bab.id + '/bab.js'); await tgMuat('../teras/asas.js'); await tgMuat('../' + TMG.bab.id + '/soalan.js');";assert a in x
x=x.replace(a,"await tgMuat('../data/t' + TMG.bab.t + '.js'); const jal = k => { const e = document.createElement('script'); e.textContent = TGD[TMG.bab.id][k]; document.body.appendChild(e); }; jal(0); await tgMuat('../teras/asas.js'); jal(1);");open(p,'w').write(x)
guna=set(re.findall(r'fonts/([\w-]+\.woff2)',''.join(open(O+f).read() for f in('index.html','game/index.html','game/game.css','game/teras-game.js'))))
for p in glob.glob(O+'teras/fonts/*'):
    if os.path.basename(p) not in guna:os.remove(p)
F=sorted(os.path.relpath(p,O) for p in glob.glob(O+'**',recursive=True) if os.path.isfile(p))
print('AKHIR',len(F),sum(os.path.getsize(O+x) for x in F)//1024,'KB');print(json.dumps([{"as":f,"path":O+f} for f in F]))
