/* Gabung src/ menjadi satu fail: dist/ratio-racing.html */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
const cat=(d,x)=>fs.readdirSync(path.join(R,d)).filter(f=>f.endsWith(x)).sort().map(f=>fs.readFileSync(path.join(R,d,f),'utf8')).join('\n');
const js=cat('src/js','.js').replace(/<\/script/gi,'<\\/script');
const out=fs.readFileSync(path.join(R,'src/index.template.html'),'utf8').replace('/*CSS*/',()=>cat('src/css','.css')).replace('/*JS*/',()=>js);
fs.mkdirSync(path.join(R,'dist'),{recursive:true});fs.writeFileSync(path.join(R,'dist/ratio-racing.html'),out);
console.log('dist/ratio-racing.html',Math.round(out.length/1024)+' KB');
