import base64,re,json
P='/tmp/pk/node_modules/'
o=''
for fam,d,w,s in [('Barlow Condensed','barlow-condensed',600,'normal'),('Barlow Condensed','barlow-condensed',800,'italic'),('Barlow','barlow',500,'normal'),('Barlow','barlow',700,'normal')]:
    b=base64.b64encode(open(f'{P}@fontsource/{d}/files/{d}-latin-{w}-{s}.woff2','rb').read()).decode()
    o+=f"@font-face{{font-family:'{fam}';font-weight:{w};font-style:{s};font-display:swap;src:url(data:font/woff2;base64,{b}) format('woff2')}}\n"
open('src/css/00-fonts.css','w').write(o)
ic={'home':'house','race':'flag','garage':'wrench','challenge':'timer','profile':'user-round','coin':'circle-dollar-sign','lock':'lock','check':'check','x':'x','play':'play','pause':'pause','sound':'volume-2','mute':'volume-x','left':'chevron-left','right':'chevron-right','bolt':'zap','trophy':'trophy','gear':'cog','fuel':'fuel','wheel':'circle-dot','power':'battery-charging','balance':'scale','hint':'lightbulb','reset':'rotate-ccw','plus':'plus','minus':'minus','crown':'crown','star':'star','gauge':'gauge','medal':'medal','target':'target','arrow':'arrow-right','heart':'heart'}
r={}
for k,v in ic.items():
    t=open(f'{P}lucide-static/icons/{v}.svg').read()
    r[k]=re.sub(r'\s+',' ',re.search(r'<svg[^>]*>(.*)</svg>',t,re.S)[1]).strip()
open('src/js/01-icons.js','w').write("/* Ikon Lucide (lesen ISC). Dijana oleh tools/assets.py */\n(function(){var RR=globalThis.RR=globalThis.RR||{};\nRR.ICONS="+json.dumps(r,indent=0)+";\n})();\n")
