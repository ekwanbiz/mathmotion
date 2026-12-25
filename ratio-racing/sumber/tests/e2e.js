/* Ujian hujung-ke-hujung: setiap mod dimainkan dalam pelayar pada fail akhir. Jalankan: npm run test:e2e */
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),assert=require('assert');
const URL='file://'+path.join(__dirname,'../dist/ratio-racing.html'),SH=path.join(__dirname,'../shots');fs.mkdirSync(SH,{recursive:true});
let B;const errs=[];
async function open(name,seed,vp){
 const c=await B.newContext({viewport:vp||{width:375,height:667},hasTouch:!vp,deviceScaleFactor:1}),p=await c.newPage();
 p.on('pageerror',e=>errs.push(name+': '+e.message));p.on('console',m=>m.type()==='error'&&errs.push(name+': '+m.text()));
 p.on('request',r=>/^https?:/.test(r.url())&&errs.push(name+' rangkaian: '+r.url()));
 if(seed)await p.addInitScript(s=>{if(!localStorage.getItem('ratioRacing.v1'))localStorage.setItem('ratioRacing.v1',s)},JSON.stringify(seed));
 await p.goto(URL);p.shot=n=>p.screenshot({path:`${SH}/${n}.png`});return p}
const base=o=>Object.assign({v:1,name:'Hana',xp:0,coins:0,seenIntro:true},o);
/* pandu automatik: how = right|wrong */
const pilot=(p,how)=>p.evaluate(h=>{const s=RR.Race.start;RR.Race.start=(e,o)=>s(e,Object.assign(o,{autopilot:h}))},how);
const drive=async(p,shot)=>{await p.waitForFunction(()=>RR.UI.race);if(shot){await p.evaluate(()=>RR.UI.race.step(13));await p.shot(shot)}
 await p.evaluate(()=>{for(let i=0;i<150&&RR.UI.race;i++)RR.UI.race.step(1)});await p.waitForSelector('.ui-res',{timeout:15000})};
/* jawab kuiz: guna objek soalan sebenar yang ditangkap */
const trap=p=>p.evaluate(()=>{const q=RR.UI.quiz;RR.UI.quiz=(h,x,o)=>{window.__q=x;return q(h,x,o)}});
const answer=async(p,ok)=>{const i=await p.evaluate(k=>k?__q.correct:(__q.correct+1)%4,ok);await p.locator('.ui-qh button:not(.go), .ui-rq button:not(.go)').nth(i).click()};
const st=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('ratioRacing.v1')));
const wide=async(p,n)=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),n+' melimpah ke sisi');

const T={
async 'lawatan pertama, lumba menang, data kekal'(){
 const p=await open('A');await p.fill('#ui-name','Hana');await p.shot('intro');await p.click('.ui-box .btn.go');await p.waitForTimeout(600);await p.shot('home');
 await pilot(p,'right');await trap(p);await p.click('.ui-play');await p.shot('race');await p.click('[data-start]');
 await answer(p,false);await p.shot('pit-hint');await answer(p,true);await p.waitForTimeout(300);await p.shot('pit-explain');await p.click('.ui-qh .btn.go');await p.shot('grid');
 await p.click('[data-run]');await drive(p,'drive-kl');await p.waitForTimeout(900);await p.screenshot({path:SH+'/result.png',fullPage:true});
 const s=await st(p);assert.equal(s.name,'Hana');assert.equal(s.races.played,1);assert.ok(s.xp>0&&s.coins>0);
 await p.reload();assert.deepEqual((await st(p)).xp,s.xp);await p.evaluate(()=>RR.UI.go('home'));assert.ok((await p.textContent('.ui-lvl')).includes('Hana'))},
async 'garaj: salah dahulu, kemudian semua komponen tepat'(){
 const p=await open('B',base({xp:900}));await p.click('[data-go=garage]');await p.waitForTimeout(500);await p.shot('garage');await wide(p,'garaj');
 const n=await p.evaluate(()=>RR.Store.unlockedComponents().length);assert.equal(n,5);
 const btn=p.getByRole('button',{name:/UJI DYNO/i});await btn.click();await p.waitForTimeout(3500);await p.shot('garage-wrong');
 assert.equal((await st(p)).modes.garage.tests,1);
 for(const c of['gear','wheel','power','fuel','balance']){await p.click(`[data-comp=${c}]`);const v=await p.evaluate(c=>{const t=RR.Setup.target(RR.Data.tracks[RR.Store.get()&&RR.Data.tracks.findIndex(t=>document.querySelector('[data-track="'+t.id+'"]').getAttribute('aria-pressed')==='true')],c);return[].concat(t)},c);
  const r=p.locator('.ga-ctl input[type=range]'),n=await r.count();for(let k=0;k<2;k++)for(let i=0;i<n;i++){const val=c==='balance'||n===v.length?v[i]:n===1?(v.length===1?v[0]:c==='gear'||c==='wheel'?v[1]:v[0]):v[i];await r.nth(i).evaluate((e,x)=>{e.value=x;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))},val)}
  await p.shot('ga-'+c);await btn.click();await p.waitForFunction(c=>document.querySelector('[data-comp='+c+']').classList.contains('ok'),c,{timeout:8000});await p.waitForTimeout(300)}
 await p.screenshot({path:SH+'/garage-done.png',fullPage:true});assert.ok((await st(p)).achievements.full_setup);
 await p.evaluate(()=>{RR.Store.get().coins=500});await p.click('[data-view=cars]');await p.click('[data-car=rimau]');await p.shot('cars');await p.click('[data-act=buy]');assert.ok((await st(p)).cars.includes('rimau'))},
async 'Time Attack menang dan kalah'(){
 const p=await open('C',base({xp:300,setups:{kl:{gear:36,wheel:50,power:40,fuel:50,balance:[20,30]}},tuned:{kl:{gear:true,wheel:true,power:true}}}));
 await trap(p);await pilot(p,'right');await p.evaluate(()=>RR.UI.go('challenge'));await p.shot('challenge');await p.click('[data-s="1"]');await answer(p,true);await p.click('.ui-qh .btn.go');await p.click('[data-run]');await drive(p);await p.shot('stage-win');
 assert.equal((await st(p)).modes.time.stars[1],3);
 const q=await open('C2',base());await trap(q);await pilot(q,'wrong');await q.evaluate(()=>RR.UI.go('challenge'));await q.click('[data-s="1"]');await answer(q,true);await q.click('.ui-qh .btn.go');await q.click('[data-run]');await drive(q);await q.shot('stage-lose');
 assert.ok(!(await st(q)).modes.time.stars[1])},
async 'Ratio Master: silap tamat, 8 betul lalu bos'(){
 const p=await open('D',base({xp:3000}));await trap(p);await pilot(p,'right');await p.evaluate(()=>RR.UI.go('challenge',{view:'master'}));await p.shot('master');
 await p.click('[data-m]');await answer(p,true);await p.waitForTimeout(1900);await p.shot('master-q');await answer(p,false);await p.click('.ui-rq .btn.go');await p.waitForSelector('[data-re]');assert.equal((await st(p)).modes.master.best,1);
 await p.click('[data-re]');for(let i=0;i<8;i++){const pr=await p.evaluate(()=>__q.prompt);await answer(p,true);if(i<7)await p.waitForFunction(x=>__q.prompt!==x,pr);}
 await p.click('[data-boss]');await p.shot('boss-grid');await p.click('[data-run]');await drive(p,'boss-drive');await p.waitForTimeout(800);await p.shot('boss-win');
 const s=await st(p);assert.ok(s.modes.master.cleared&&s.achievements.ratio_legend)},
async 'profil dan padam kemajuan (tahan 2 saat)'(){
 const p=await open('E',base({xp:900,coins:500}));await p.evaluate(()=>RR.UI.go('profile'));await p.screenshot({path:SH+'/profile.png',fullPage:true});await wide(p,'profil');
 await p.click('[data-reset]');await p.shot('reset');const b=await p.locator('[data-hold]').boundingBox();await p.mouse.move(b.x+60,b.y+20);await p.mouse.down();await p.waitForTimeout(2300);await p.mouse.up();
 const s=await st(p);assert.ok(!s||!s.xp&&!s.name)},
async 'stereng, jeda dan keluar dengan input sebenar'(){
 const p=await open('F',base(),{width:1280,height:800});await trap(p);await p.evaluate(()=>RR.UI.go('race'));await p.shot('race-wide');await p.click('[data-start]');await answer(p,true);await p.click('.ui-qh .btn.go');await p.click('[data-run]');
 await p.waitForTimeout(9000);const x=()=>p.evaluate(()=>{const s=RR.UI.race.state;return(s.player||s.p||s).x});const a=await x();await p.keyboard.down('ArrowLeft');await p.waitForTimeout(600);await p.keyboard.up('ArrowLeft');const b=await x();
 assert.ok(b<a-.05,`stereng kiri ${a} -> ${b}`);await p.shot('drive-wide');
 await p.keyboard.press('Escape');await p.waitForTimeout(300);await p.shot('pause');await p.getByRole('button',{name:'Keluar'}).click();await p.waitForSelector('[data-start]')},
async 'semua halaman tidak melimpah pada 320 px'(){
 const p=await open('G',base({xp:4000,coins:5000}),{width:320,height:568});for(const s of['home','race','garage','challenge','profile']){await p.evaluate(n=>RR.UI.go(n),s);await p.waitForTimeout(150);await wide(p,s)}},
};
(async()=>{B=await chromium.launch();let bad=0;
 await Promise.all(Object.entries(T).filter(([n])=>!process.argv[2]||n.includes(process.argv[2])).map(async([n,f])=>{try{await f();console.log('ok   '+n)}catch(e){bad++;console.log('GAGAL '+n+'\n     '+e.stack.split('\n').slice(0,6).join('\n     '))}}));
 await B.close();if(errs.length){bad++;console.log('Ralat halaman:',errs)}console.log(bad?bad+' gagal':'Semua lulus');process.exit(bad?1:0)})();
