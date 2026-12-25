// node build.js [--out fail] : gabung src/ menjadi satu fail HTML. Fail src yang belum wujud dilangkau.
const fs=require('fs'),p=require('path'),S=p.join(__dirname,'src');
const oi=process.argv.indexOf('--out'),out=oi>0?process.argv[oi+1]:p.join(__dirname,'dist','algebra-hacker.html');
const rd=f=>fs.existsSync(p.join(S,f))?fs.readFileSync(p.join(S,f),'utf8'):(console.warn('tiada',f),'');
const face=(n,f,w)=>`@font-face{font-family:'${n}';font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(p.join(__dirname,'fonts',f)).toString('base64')}) format('woff2')}`;
const css=[face('Chakra Petch','chakra-petch-latin-500-normal.woff2',500),face('Chakra Petch','chakra-petch-latin-700-normal.woff2',700),face('JetBrains Mono','jetbrains-mono-latin-500-normal.woff2',500),face('JetBrains Mono','jetbrains-mono-latin-700-normal.woff2',700),...['base.css','fx.css','mechanics.css','boss.css','app.css'].map(rd)].join('\n');
const js=['core.js','content.js','logic.js','fx.js','audio.js','art.js','mechanics.js','explain.js','boss.js','app.js'].map(f=>`/* ==== ${f} ==== */\n`+rd(f)).join('\n;\n').replace(/<\/script/gi,'<\\/script');
let h=rd('template.html').replace('/*CSS*/',()=>css).replace('/*JS*/',()=>js);
fs.mkdirSync(p.dirname(out),{recursive:true});fs.writeFileSync(out,h);console.log(out,(h.length/1024|0)+'KB');
