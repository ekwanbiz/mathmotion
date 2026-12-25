// Kesan visual: tebasan, zarah, teks terapung, amaran tanah, peluru, jejak pedang, halangan pintu, zarah ambient.
import * as THREE from '../vendor/three.module.min.js';

const MAX = 720, TAU = Math.PI * 2, R = (a, b) => a + Math.random() * (b - a);
const GLOW = 0, STREAK = 1, SMOKE = 2, COIN = 3, PLUS = 4, STAR = 5;
const _c = new THREE.Color(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _z = new THREE.Vector3(0, 0, 1), _vp = new THREE.Vector4();
// Adunan pradarab: bahagian "a" rendah = bercahaya (tambah), "a" penuh = legap. Nampak di latar terang dan gelap.
const PREMUL = { transparent: true, depthWrite: false, toneMapped: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };
const OUT = /*glsl*/`void put(vec3 col, float a, float solid){ if(a<.004) discard; gl_FragColor=vec4(linearToOutputTexel(vec4(min(col,vec3(1.)),1.)).rgb*a, a*solid); }`;
const HASH = /*glsl*/`float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;
const mat = (uniforms, vertexShader, frag, extra) => new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader: OUT + HASH + frag, side: THREE.DoubleSide, ...PREMUL, ...extra });
const val = v => ({ value: v });

/* ---------- tebasan ---------- */
const ARC = 3.7; // radian
function slashGeometry() { // lapis 0 = bilah utama, lapis 1 = gema luar yang nipis
  const N = 40, M = 4, pos = [], uv = [], lay = [], idx = [];
  [[.45, 2.05, 0], [1.75, 2.5, 1]].forEach(([r0, r1, l]) => { const base = pos.length / 3;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) { const u = i / N, v = j / M, a = (u - .5) * ARC, r = r0 + (r1 - r0) * v; pos.push(Math.sin(a) * r, (r - 1.35) * .8 + (.5 - u) * .5, Math.cos(a) * r); uv.push(u, v); lay.push(l);
      if (i < N && j < M) { const k = base + i * (M + 1) + j; idx.push(k, k + 1, k + M + 1, k + 1, k + M + 2, k + M + 1); } } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('layer', new THREE.Float32BufferAttribute(lay, 1)); g.setIndex(idx); return g;
}
const slashMat = () => mat({ t: val(0), color: val(new THREE.Color()), seed: val(0) },
  `attribute float layer; varying vec2 vUv; varying float vL; uniform float t; void main(){ vUv=uv; vL=layer; float s=.86+.2*(1.-pow(1.-t,3.)); gl_Position=projectionMatrix*modelViewMatrix*vec4(position*vec3(s,1.,s),1.); }`,
  `varying vec2 vUv; varying float vL; uniform float t,seed; uniform vec3 color; void main(){
    float tt=clamp(t-vL*.07,0.,1.), head=1.-pow(1.-min(tt/.42,1.),2.6), u=vUv.x, v=vUv.y;
    float back=head*1.06-u; if(back<0.) discard;                       // belum disapu bilah
    float tail=pow(clamp(1.-back/mix(1.35,.95,tt),0.,1.),.7), fade=1.-smoothstep(.5,1.,tt);
    float w=pow(max(0.,sin(3.1416*clamp(u*.96+.02,0.,1.))),.55)*mix(1.,.35,smoothstep(.3,1.,tt)); // sabit: tirus di hujung
    float d=(1.-v)/max(w,.02);                                         // 0 di mata bilah, 1 di pinggir dalam
    if(d>1.) discard;
    float grain=vn(vec2(u*5.+seed,v*15.+seed*3.)), body=pow(1.-d,1.35);
    body*=mix(1.,smoothstep(.22,.75,grain),smoothstep(.12,.6,d)*(.5+.5*tt)); // calitan berus
    float edge=smoothstep(.0,.05,d)*(1.-smoothstep(.10,.30,d)), tip=smoothstep(.13,0.,back)*step(tt,.42);
    vec3 col=mix(color*.4,color,smoothstep(0.,.45,body)); col=mix(col,mix(color,vec3(1.),.3),smoothstep(.6,.95,body)); col=mix(col,vec3(1.),clamp(edge*.95+tip,0.,1.));
    float a=(smoothstep(0.,.42,body)*.95+edge*.7+tip*.8)*tail*fade*smoothstep(0.,.05,d); if(vL>.5) a*=.42;
    put(col,min(a,1.),mix(.95,.6,clamp(edge,0.,1.))); }`);

/* ---------- zarah serba guna (satu draw call) ---------- */
const partMat = () => mat({ px: val(500) },
  `attribute vec3 vel,color; attribute vec4 data; uniform float px; varying vec3 vC; varying vec4 vD; varying vec2 vDir; varying float vR;
   void main(){ vec4 mv=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; vC=color; vD=data; vR=data.w; vec3 vv=(viewMatrix*vec4(vel,0.)).xyz; vv.xy-=mv.xy/mv.z*vv.z; float L=length(vv.xy); vDir=L>.001?vv.xy/L:vec2(1.,0.);
     gl_PointSize=clamp(data.x*px/max(.3,-mv.z),1.,320.); if(-mv.z<.25) gl_PointSize=0.; }`,
  `varying vec3 vC; varying vec4 vD; varying vec2 vDir; varying float vR; void main(){ vec2 p=(gl_PointCoord-.5)*vec2(2.,-2.); float r=length(p),k=vD.z,a=0.,s=.2; vec3 c=vC;
    if(k<.5){ a=pow(max(0.,1.-r),1.8); c=mix(c,vec3(1.),smoothstep(.55,.95,a)); }
    else if(k<1.5){ vec2 q=vec2(dot(p,vDir),dot(p,vec2(-vDir.y,vDir.x))); float w=.13*(q.x*.5+.55); a=(1.-smoothstep(w*.35,w,abs(q.y)))*smoothstep(-1.,.2,q.x)*(1.-smoothstep(.75,1.,q.x)); c=mix(c,vec3(1.),smoothstep(-.1,.8,q.x)*.85); s=.55; }
    else if(k<2.5){ float n=vn(p*1.7+vR*7.); a=smoothstep(1.,.25,r+n*.45-.1)*.8; c*=.82+.3*n+.12*p.y; s=1.; }
    else if(k<3.5){ float w=abs(cos(vR)),x=p.x/max(w,.14); r=length(vec2(x,p.y))*1.15; if(r>1.) discard; a=1.; s=1.; c=mix(vec3(.55,.27,.03),vec3(1.,.66,.12),smoothstep(1.,.82,r)); c=mix(c,vec3(1.,.84,.35),step(r,.68)); if(max(abs(x),abs(p.y))<.24) c=vec3(.42,.2,.03); c+=.5*smoothstep(.25,0.,abs(x+p.y-sin(vR*.7)))*step(r,.9); }
    else if(k<4.5){ vec2 q=abs(p); float d=min(max(q.x-.24,q.y-.78),max(q.y-.24,q.x-.78)); a=1.-smoothstep(-.04,.06,d); c=mix(c,vec3(1.),smoothstep(-.05,-.2,d)*.7); s=.85; float g=pow(max(0.,1.-r),2.)*.5; a=max(a,g); }
    else { float cs=cos(vR),sn=sin(vR); vec2 q=abs(mat2(cs,-sn,sn,cs)*p); a=max(0.,1.-r)*(.035/(q.x*q.y*3.+.03)); a+=pow(max(0.,1.-r*1.6),2.); a=min(a,1.); c=mix(c,vec3(1.),smoothstep(.45,.95,a)); s=.3; }
    put(c,a*vD.y,s); }`);

/* ---------- zarah ambient: seluruh gerakan dalam shader, tiada kos CPU ---------- */
const AMB = { // bilangan, saiz, kelajuan (x,y,z), goyang, bentuk, warna A/B, alfa, padu
  leaves: [150, .42, [.7, -.75, .3], .9, 0, 0x6f9a34, 0xd9b84a, 1, 1], petals: [190, .28, [.9, -.6, .35], .9, 1, 0xffb3c4, 0xf07f9e, 1, 1],
  mist: [26, 11, [.55, .02, .2], .5, 2, 0xb9b3d6, 0xdcd8ee, .2, .8], snow: [300, .17, [.5, -1.15, .25], .5, 3, 0xffffff, 0xcfe6f5, .95, .9], embers: [210, .26, [.4, 1.05, .25], .7, 4, 0xff7a1e, 0xffc34d, 1, .15] };
const ambMat = () => mat({ px: val(500), time: val(0), mid: val(new THREE.Vector3()), drift: val(new THREE.Vector3()), box: val(new THREE.Vector3(36, 13, 36)), size: val(.2), sway: val(1), kind: val(0), ca: val(new THREE.Color()), cb: val(new THREE.Color()), alpha: val(1), solid: val(1) },
  `attribute vec4 seed; uniform float px,time,size,sway,kind,alpha; uniform vec3 mid,drift,box,ca,cb; varying vec3 vC; varying float vA; varying vec2 vS;
   void main(){ float sp=.65+.7*seed.w, ph=seed.w*40.; vec3 p=seed.xyz*box+drift*time*sp; p.x+=sin(time*(.7+seed.w)+ph)*sway; p.z+=cos(time*(.5+seed.x)+ph)*sway*.7; p=mod(p-mid,box)-box*.5+mid; p.y+=box.y*.5-1.5; if(kind==2.) p.y=mid.y+.2+seed.y*3.2;
     vec4 mv=viewMatrix*vec4(p,1.); float d=-mv.z; gl_Position=projectionMatrix*mv; vec2 e=abs(p.xz-mid.xz)/(box.xz*.5);
     vA=alpha*(1.-smoothstep(.72,1.,max(e.x,e.y)))*(kind==2.?smoothstep(2.5,8.,d):smoothstep(.8,2.4,d)); if(kind==4.) vA*=.55+.45*sin(time*6.*sp+ph)*(1.-.5*(p.y-mid.y)/box.y);
     float sz=size*(.6+.8*seed.y); gl_PointSize=vA<.005?0.:clamp(sz*px/max(d,.3),kind==2.?1.:2.,kind==2.?420.:90.); vC=mix(ca,cb,seed.x)*(kind<1.5?.8+.35*seed.z:1.); vS=vec2(time*(1.+1.6*seed.w)+ph, kind==2.?(p.y-mid.y)/sz*2.:time*(1.3+seed.x)+ph*1.7); }`,
  `uniform float kind,solid; varying vec3 vC; varying float vA; varying vec2 vS; void main(){ vec2 p=(gl_PointCoord-.5)*2.; float r=length(p),a; vec3 c=vC;
    if(kind<1.5){ float cs=cos(vS.x),sn=sin(vS.x); p=mat2(cs,-sn,sn,cs)*p; float f=cos(vS.y); p.y/=.25+.75*abs(f); float x=p.x*.5+.5, w; if(kind<.5) w=.34*pow(max(0.,sin(3.1416*pow(clamp(x,0.,1.),.8))),1.1); else { w=.62*sqrt(max(0.,x*(1.-x)))*1.5; w-=smoothstep(.12,0.,abs(p.y))*smoothstep(.75,1.,x)*.5; }
      a=smoothstep(.0,.07,w-abs(p.y)); if(x<0.||x>1.) a=0.; c*=.72+.4*abs(f)+(f>0.?.12:0.); c*=1.-.25*smoothstep(.06,0.,abs(p.y))*(1.-kind); }
    else if(kind<2.5) a=pow(max(0.,1.-r),1.6)*(.6+.7*vn(p*1.6+vS.x*.05))*smoothstep(-vS.y,-vS.y+.85,p.y); else if(kind<3.5) a=smoothstep(1.,.35,r); else { a=pow(max(0.,1.-r),2.)*1.3; c=mix(c,vec3(1.,.95,.75),smoothstep(.6,1.,a)); }
    put(c,min(a,1.)*vA,solid); }`);

/* ---------- tanda di tanah ---------- */
function discGeometry() { const A = 40, B = 5, p = [], idx = []; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const a = i / A * TAU, r = j / B; p.push(Math.cos(a) * r, 0, Math.sin(a) * r); if (i < A && j < B) { const k = j * (A + 1) + i; idx.push(k, k + 1, k + A + 1, k + 1, k + A + 2, k + A + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); return g; }
// kedalaman dianjak ke arah kamera supaya tanda tidak tenggelam dalam tanah beralun
const DECAL_V = `varying vec2 vP; uniform float bias; void main(){ vP=position.xz; vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; vec4 q=projectionMatrix*vec4(mv.xy,mv.z+bias,1.); gl_Position.z=q.z/q.w*gl_Position.w; }`;
const ringMat = () => mat({ t: val(0), color: val(new THREE.Color()), bias: val(.35), R: val(2) }, DECAL_V,
  `varying vec2 vP; uniform float t,R; uniform vec3 color; void main(){ float r=length(vP),a=atan(vP.y,vP.x),e=.09/R; if(r>1.) discard; float inA=smoothstep(0.,.06,t), last=smoothstep(.72,1.,t), pulse=.5+.5*sin(t*t*60.);
    float rim=smoothstep(1.-e*2.2,1.-e*1.6,r), line2=(1.-smoothstep(e*.35,e*.7,abs(r-(1.-e*3.6)))); float ticks=step(.62,fract(a/6.2832*24.+t*.8))*step(1.-e*6.4,r)*step(r,1.-e*4.4);
    float fill=smoothstep(t+.012,t-.012,r), front=1.-smoothstep(0.,e*1.3,abs(r-t)); float hatch=smoothstep(.40,.5,abs(fract((vP.x+vP.y)*R*1.1)-.5));
    float al=max(max(rim,line2*.7),ticks*.8); al=max(al,.13+.05*r); al=max(al,fill*(.36+.14*hatch+last*.25*pulse)); al=max(al,front*.95);
    vec3 c=mix(color*.8,color,rim); c=mix(c,vec3(1.),max(front*.6,last*pulse*.2)); put(c,al*inA*(1.-smoothstep(.965,1.,t)),.92); }`, { side: THREE.FrontSide });
const waveMat = () => mat({ t: val(0), color: val(new THREE.Color()), bias: val(.45) }, DECAL_V,
  `varying vec2 vP; uniform float t; uniform vec3 color; void main(){ float r=length(vP),a=atan(vP.y,vP.x),h=1.-pow(1.-t,2.4),d=h-r; float crack=vn(vec2(a*9.,r*3.)); float f=smoothstep(0.,.03,d)*(1.-smoothstep(.04,.2+.16*crack,d)); float core=smoothstep(0.,.02,d)*(1.-smoothstep(.02,.07,d));
    float inner=smoothstep(.0,.3,d)*.0+(1.-smoothstep(.0,.55,abs(d-.25)))*step(0.,d)*.22; put(mix(color,vec3(1.),core*.85),(max(f*.85,core)+inner)*(1.-smoothstep(.5,1.,t))*(1.-smoothstep(.93,1.,r)),.85); }`, { side: THREE.FrontSide });
const wallMat = () => mat({ t: val(0), color: val(new THREE.Color()) }, `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  `varying vec2 vUv; uniform float t; uniform vec3 color; void main(){ float n=vn(vec2(vUv.x*46.,vUv.y*2.-t*5.)),n2=vn(vec2(vUv.x*17.,3.)); float y=vUv.y/(.35+.65*n2); float a=pow(max(0.,1.-y),1.5)*smoothstep(.1,.75,n+(1.-y)*.45); put(mix(color,vec3(1.),pow(max(0.,1.-y*1.6),2.)*.8),a*(1.-t)*.9,.35); }`);

/* ---------- halangan pintu: corak seigaiha + mon berkunci ---------- */
const barMat = (w, color, seed) => mat({ time: val(seed), open: val(0), hit: val(0), W: val(w), color: val(new THREE.Color(color)) }, `varying vec2 vP; varying float vD; uniform float W; void main(){ vP=vec2(position.x*W,position.y*5.); vec4 mv=modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  `varying vec2 vP; varying float vD; uniform float time,open,W; uniform vec3 color;
   float sei(vec2 p){ p*=vec2(1.,2.); float row=floor(p.y),best=0.; for(float i=1.;i>=-1.;i--){ float y=row+i; vec2 c=vec2(mod(y,2.)*.5,y); vec2 q=vec2(fract(p.x-c.x+.5)-.5,(p.y-c.y)*.5); float r=length(q)/.5; if(r<1.&&q.y>=0.){ float k=r*3.2; best=smoothstep(.27,.12,abs(fract(k)-.6))*step(.5,k)+.12; } } return best; }
   float box(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
   void main(){ vec2 p=vP; float y=p.y+2.5; /* 0 bawah .. 5 atas */ vec2 q=p-vec2(0.,.05); float r=length(q);
    float flow=.62+.38*sin(p.x*.9+y*1.4-time*1.5)*sin(time*.6-p.x*.4), s=sei(p*.72+vec2(0.,-time*.08));
    float top=1.-smoothstep(3.3,5.,y+.35*sin(p.x*1.3+time)), side=smoothstep(W*.5,W*.5-.5,abs(p.x));
    float a=(.2+s*.62*flow)*top; a+=.55*exp(-max(y-1.,0.)*1.9)*.6; a+=smoothstep(.14,0.,abs(abs(p.x)-W*.5+.12))*.5*top;
    float mote=smoothstep(.93,1.,vn(vec2(p.x*7.,y*5.-time*2.6)))*top; a+=mote*.8;
    float clearR=smoothstep(1.16,1.24,r); a*=mix(.25,1.,clearR);
    float aa=.03; float ring=smoothstep(.075+aa,.075,abs(r-1.12)); float an=atan(q.y,q.x)+time*.35; ring=max(ring,smoothstep(.05,.02,abs(r-.94))*step(.3,fract(an/6.2832*18.)));
    float body=smoothstep(aa,-aa,box(q+vec2(0.,.2),vec2(.42,.33),.09)); float sh=smoothstep(aa,-aa,abs(length(q-vec2(0.,.16))-.27)-.075)*step(.1,q.y); sh=max(sh,smoothstep(aa,-aa,box(vec2(abs(q.x)-.27,q.y-.1),vec2(.075,.12),.0)));
    float key=max(smoothstep(aa,-aa,length(q+vec2(0.,.14))-.1),smoothstep(aa,-aa,box(q+vec2(0.,.27),vec2(.04,.13),.02)));
    float mark=max(ring,max(body,sh)*(1.-key)); float disc=(1.-clearR)*.42;
    vec3 c=mix(color*.6,mix(color,vec3(1.),.1),clamp(s*flow+mote,0.,1.)); float solid=.85; c=mix(c,color*.16,disc*(1.-mark)*1.6); a=max(a,disc); solid=mix(solid,1.,1.-clearR);
    c=mix(c,mix(color,vec3(1.),.72),mark); a=max(a,mark*.95); 
    if(open>0.){ float o=open*(W*.62)+0.; float e=r+vn(p*2.2)*1.6-o*1.35; a*=smoothstep(0.,.25,e); float rim=smoothstep(.5,.05,abs(e-.15)); a=max(a,rim*.95*(1.-open)*step(0.,e)); c=mix(c,vec3(1.),rim*.8); a*=1.-smoothstep(.8,1.,open); }
    put(c,min(a,.95)*side*(1.-smoothstep(55.,100.,vD)),solid); }`);

/* ---------- jejak pedang ---------- */
const TS = 16, SUB = 3, TN = (TS - 1) * SUB + 1, LIFE = .17;
const trailMat = () => mat({ color: val(new THREE.Color(0xffe2c4)) }, `attribute float age; attribute float side; varying float vA,vS; void main(){ vA=age; vS=side; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
  `varying float vA,vS; uniform vec3 color; void main(){ float k=max(0.,1.-vA); float a=k*k*(smoothstep(.0,.9,vS)*.55+smoothstep(.8,.94,vS)*.5)*smoothstep(1.,.97,vS); put(mix(color,vec3(1.),smoothstep(.75,.95,vS)*k),a,.4); }`);

export class FX {
  constructor(scene) {
    this.scene = scene; this.root = new THREE.Group(); this.root.name = 'fx'; scene.add(this.root);
    this.time = 0; this.trailOn = false; this.ground = null; // pilihan: (x,z)->y supaya tanda tanah mengikut bentuk bumi
    this._n = 0; this._px = val(500); this._live = []; // {o, t, dur, step, end}
    this._barriers = new Set();
    // zarah
    const P = this._p = { pos: new Float32Array(MAX * 3), vel: new Float32Array(MAX * 3), col: new Float32Array(MAX * 3), dat: new Float32Array(MAX * 4), sim: new Float32Array(MAX * 8) }; // sim: umur, hayat, graviti, seretan, saiz0, saiz1, alfa, pusingan
    const g = new THREE.BufferGeometry(); this._attr = [['position', P.pos, 3], ['vel', P.vel, 3], ['color', P.col, 3], ['data', P.dat, 4]].map(([k, arr, s]) => { const a = new THREE.BufferAttribute(arr, s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; });
    const pm = partMat(); pm.uniforms.px = this._px; this._parts = this._add(new THREE.Points(g, pm), 24);
    // saiz titik bergantung pada tinggi penimbal lukis dan FOV sebenar
    this._sizer = (r, s, cam) => { this._px.value = r.getCurrentViewport(_vp).w * .5 * cam.projectionMatrix.elements[5]; };
    this._parts.onBeforeRender = this._sizer;
    // ambient
    this._ambN = 300; const seeds = new Float32Array(this._ambN * 4).map((_, i) => { const k = i >> 2, c = i & 3; return c === 0 ? k * .7548777 % 1 : c === 2 ? k * .5698403 % 1 : Math.random(); }), ag = new THREE.BufferGeometry(); ag.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this._ambN * 3), 3)); ag.setAttribute('seed', new THREE.BufferAttribute(seeds, 4));
    const am = ambMat(); am.uniforms.px = this._px; this._amb = this._add(new THREE.Points(ag, am), 20); this._amb.onBeforeRender = this._sizer;
    // kolam bentuk
    const sg = slashGeometry(), wall = new THREE.CylinderGeometry(1, 1, 1, 48, 1, true).translate(0, .5, 0), core = new THREE.IcosahedronGeometry(.2, 1);
    this._slash = this._pool(8, () => this._add(new THREE.Mesh(sg, slashMat()), 22));
    this._ring = this._pool(8, () => this._add(new THREE.Mesh(discGeometry(), ringMat()), 10));
    this._wave = this._pool(5, () => { const m = this._add(new THREE.Mesh(discGeometry(), waveMat()), 11), w = new THREE.Mesh(wall, wallMat()); w.frustumCulled = false; w.renderOrder = 21; w.material.uniforms.color = m.material.uniforms.color; m.userData.wall = w; m.add(w); return m; });
    this._proj = this._pool(14, () => this._add(new THREE.Mesh(core, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false })), 23));
    this._text = this._pool(14, () => { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter;
      const s = this._add(new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false })), 40); s.userData.cv = c; return s; });
    // jejak
    const tg = new THREE.BufferGeometry(), ti = []; for (let i = 0; i < TN - 1; i++) { const k = i * 2; ti.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    tg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TN * 6), 3).setUsage(THREE.DynamicDrawUsage)); tg.setAttribute('age', new THREE.BufferAttribute(new Float32Array(TN * 2), 1).setUsage(THREE.DynamicDrawUsage));
    tg.setAttribute('side', new THREE.BufferAttribute(new Float32Array(TN * 2).map((_, i) => i % 2), 1)); tg.setIndex(ti);
    this._trail = this._add(new THREE.Mesh(tg, trailMat()), 22); this._ts = Array.from({ length: TS }, () => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), t: 0 })); this._tn = 0; this._blade = null;
    this._barGeo = new THREE.PlaneGeometry(1, 1);
  }
  _add(o, order) { o.frustumCulled = false; o.renderOrder = order; o.visible = false; this.root.add(o); return o; }
  _pool(n, make) { return { items: Array.from({ length: n }, make), i: 0 }; }
  // ambil objek kolam seterusnya; jika masih hidup, tamatkan kesan lamanya
  _take(pool) { const o = pool.items[pool.i = (pool.i + 1) % pool.items.length], k = this._live.findIndex(l => l.o === o); if (k >= 0) { const l = this._live[k]; this._live.splice(k, 1); l.end?.(); } o.visible = true; return o; }
  _run(o, dur, step, end) { step(0, 0); this._live.push({ o, t: 0, dur, step, end }); }
  _emit(kind, x, y, z, vx, vy, vz, color, life, s0, s1, grav = 0, drag = 0, alpha = 1) {
    const P = this._p, i = this._n < MAX ? this._n++ : Math.floor(Math.random() * MAX), a = i * 3, d = i * 4, s = i * 8;
    P.pos[a] = x; P.pos[a + 1] = y; P.pos[a + 2] = z; P.vel[a] = vx; P.vel[a + 1] = vy; P.vel[a + 2] = vz; _c.set(color); P.col[a] = _c.r; P.col[a + 1] = _c.g; P.col[a + 2] = _c.b;
    P.dat[d] = s0; P.dat[d + 1] = alpha; P.dat[d + 2] = kind; P.dat[d + 3] = kind === STAR ? R(-.3, .3) : R(0, TAU); P.sim.set([0, life, grav, drag, s0, s1, alpha, kind === COIN ? R(8, 15) : kind === STAR ? R(-1, 1) : 0], s);
  }
  _kill(i) { const P = this._p, j = --this._n; if (i === j) return; for (const [A, s] of [[P.pos, 3], [P.vel, 3], [P.col, 3], [P.dat, 4], [P.sim, 8]]) A.copyWithin(i * s, j * s, j * s + s); }

  update(dt, camera, playerPos) {
    this.time += dt; const P = this._p;
    for (let i = this._n - 1; i >= 0; i--) { const s = i * 8, a = i * 3, d = i * 4, age = P.sim[s] += dt, k = age / P.sim[s + 1]; if (k >= 1) { this._kill(i); continue; }
      const dr = Math.max(0, 1 - P.sim[s + 3] * dt); P.vel[a] *= dr; P.vel[a + 1] = P.vel[a + 1] * dr - P.sim[s + 2] * dt; P.vel[a + 2] *= dr; P.pos[a] += P.vel[a] * dt; P.pos[a + 1] += P.vel[a + 1] * dt; P.pos[a + 2] += P.vel[a + 2] * dt;
      P.dat[d] = P.sim[s + 4] + (P.sim[s + 5] - P.sim[s + 4]) * k; P.dat[d + 1] = P.sim[s + 6] * Math.min(1, (1 - k) * 2.2); P.dat[d + 3] += P.sim[s + 7] * dt; }
    for (let i = this._live.length - 1; i >= 0; i--) { const l = this._live[i]; if (!l) continue; l.t += dt; const k = Math.min(1, l.t / l.dur); l.step(k, dt); if (k >= 1) { const j = this._live.indexOf(l); if (j >= 0) this._live.splice(j, 1); l.o.visible = false; l.end?.(); } }
    for (const b of this._barriers) { const u = b.mesh.material.uniforms; u.time.value += dt; if (b.opening) { u.open.value += dt / .95; if (u.open.value >= 1) this._dropBarrier(b); } }
    const n = this._n; this._parts.visible = n > 0; if (n) { this._parts.geometry.setDrawRange(0, n); for (const a of this._attr) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } }
    if (this._amb.visible) { const u = this._amb.material.uniforms; u.time.value = this.time; if (playerPos) { const y = u.mid.value.y; u.mid.value.copy(playerPos); if (u.kind.value === 2) u.mid.value.y = y + (playerPos.y - y) * Math.min(1, dt * .8); } /* kabus tidak ikut melompat */ }
    this._updateTrail(dt);
  }

  setAmbient(kind, low = false) { const A = AMB[kind]; this._amb.visible = !!A; if (!A) return; const u = this._amb.material.uniforms; this._amb.geometry.setDrawRange(0, Math.round(A[0] * (low ? .45 : 1)));
    u.size.value = A[1]; u.drift.value.fromArray(A[2]); u.sway.value = A[3]; u.kind.value = A[4]; u.ca.value.set(A[5]); u.cb.value.set(A[6]); u.alpha.value = A[7]; u.solid.value = A[8]; }

  // pos = pusat badan penyerang (dada, ~1.1m); arka menyapu di hadapan (+Z setempat). tilt = condong radian, skala negatif = arah ayunan songsang.
  slash(pos, rotY = 0, color = 0xff4630, scale = 1, tilt = 0) {
    const m = this._take(this._slash), u = m.material.uniforms, flip = scale < 0 ? -1 : 1, s = Math.abs(scale); m.position.copy(pos); m.rotation.set(0, rotY, tilt, 'YXZ'); m.scale.set(s * flip, s, s); u.color.value.set(color); u.seed.value = R(0, 9);
    m.updateMatrixWorld(); let shown = 0;
    this._run(m, .42, k => { u.t.value = k; // bunga api terpelanting dari hujung bilah
      const head = 1 - Math.pow(1 - Math.min(k / .42, 1), 2.6), want = Math.floor(head * 18); while (shown < want) { const a = (++shown / 18 - .5) * ARC * .96; _a.set(Math.sin(a) * 2.05, (.5 - shown / 18) * .5 + .56, Math.cos(a) * 2.05).applyMatrix4(m.matrixWorld); _b.set(Math.cos(a) * 6 + Math.sin(a) * 2.5, .8, -Math.sin(a) * 6 + Math.cos(a) * 2.5).transformDirection(m.matrixWorld).multiplyScalar(R(3, 7)); this._emit(STREAK, _a.x, _a.y, _a.z, _b.x, _b.y + R(-.5, 1.5), _b.z, color, R(.18, .38), .95 * s, .2, 5, 2.5); } });
    _a.set(0, .5, 1.95).applyMatrix4(m.matrixWorld); this._emit(STAR, _a.x, _a.y, _a.z, 0, 0, 0, color, .22, 2.2 * s, 4 * s);
  }
  hit(pos, color = 0xffb040) { const { x, y, z } = pos; this._emit(GLOW, x, y, z, 0, 0, 0, color, .22, 3, 4.6, 0, 0, .8); this._emit(STAR, x, y, z, 0, 0, 0, color, .28, 6, 2.2);
    for (let i = 0; i < 20; i++) { const a = R(0, TAU), v = R(3, 9.5), e = R(-.35, .95), c = Math.cos(e); this._emit(STREAK, x, y, z, Math.cos(a) * c * v, Math.sin(e) * v + 1, Math.sin(a) * c * v, color, R(.25, .55), R(.8, 1.5), .2, 11, 2); }
    for (let i = 0; i < 6; i++) this._emit(GLOW, x, y, z, R(-2, 2), R(0, 3), R(-2, 2), color, R(.4, .7), .42, .04, 7, 1); }
  dust(pos, n = 6) { for (let i = 0; i < n; i++) { const a = R(0, TAU), v = R(.6, 1.9); this._emit(SMOKE, pos.x + Math.cos(a) * .15, pos.y + .12, pos.z + Math.sin(a) * .15, Math.cos(a) * v, R(.2, .9), Math.sin(a) * v, i % 2 ? 0xbca888 : 0xa08c70, R(.4, .75), .3, R(.7, 1.1), -.3, 2.6, .55); } }
  coins(pos, n = 8) { for (let i = 0; i < Math.min(n, 30); i++) { const a = R(0, TAU), v = R(1.2, 3.2); this._emit(COIN, pos.x, pos.y + .3, pos.z, Math.cos(a) * v, R(4, 7), Math.sin(a) * v, 0xffc53d, R(.75, 1.05), .46, .38, 13, .4); } this._emit(GLOW, pos.x, pos.y + .4, pos.z, 0, 0, 0, 0xffc53d, .3, 1.2, 2.2, 0, 0, .6); }
  heal(pos) { for (let i = 0; i < 14; i++) { const a = R(0, TAU), r = R(.3, .8); this._emit(PLUS, pos.x + Math.cos(a) * r, pos.y + R(0, .9), pos.z + Math.sin(a) * r, 0, R(1, 2.2), 0, 0x4fdc7a, R(.6, 1.1), R(.2, .36), .1, -.3, .6); } this._emit(GLOW, pos.x, pos.y + .9, pos.z, 0, .4, 0, 0x4fdc7a, .6, 2, 2.8, 0, 0, .5); }
  text(pos, str, color = 0xffffff, size = 1) {
    const s = this._take(this._text), c = s.userData.cv, g = c.getContext('2d'); str = String(str); let f = 92; const font = () => g.font = `900 ${f}px "Arial Black","Helvetica Neue",Impact,system-ui,sans-serif`;
    g.clearRect(0, 0, 512, 128); font(); const w = g.measureText(str).width; if (w > 478) { f = Math.floor(f * 478 / w); font(); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.lineWidth = f * .26; g.strokeStyle = '#160c0a'; g.strokeText(str, 256, 68); g.fillStyle = '#' + _c.set(color).getHexString(); g.fillText(str, 256, 66); s.material.map.needsUpdate = true;
    const x = pos.x + R(-.2, .2), y = pos.y, z = pos.z, h = .82 * size; s.material.opacity = 1;
    this._run(s, 1.05, k => { const p = k < .12 ? .4 + k / .12 * .95 : 1 + .35 * Math.max(0, 1 - (k - .12) / .12); s.position.set(x, y + 1.25 * (1 - Math.pow(1 - k, 2.6)), z); s.scale.set(h * 4 * p, h * p, 1); s.material.opacity = Math.min(1, (1 - k) * 3.2); }); }
  _drape(m, pos, radius, lift) { m.position.set(pos.x, pos.y + lift, pos.z); m.scale.set(radius, 1, radius); const a = m.geometry.attributes.position, f = this.ground; if (!f && !m.userData.bent) return; for (let i = 0; i < a.count; i++) a.setY(i, f ? f(pos.x + a.getX(i) * radius, pos.z + a.getZ(i) * radius) - pos.y : 0); m.userData.bent = !!f; a.needsUpdate = true; }
  ring(pos, radius = 2, dur = 1, color = 0xe0331f) { const m = this._take(this._ring), u = m.material.uniforms; this._drape(m, pos, radius, .06); u.color.value.set(color); u.R.value = radius; this._run(m, dur, k => { u.t.value = k; }); }
  clearRings() { this._live = this._live.filter(l => { if (!this._ring.items.includes(l.o)) return true; l.o.visible = false; return false; }); }
  shockwave(pos, radius = 4, color = 0xffa040) { const m = this._take(this._wave), u = m.material.uniforms, w = m.userData.wall; this._drape(m, pos, radius, .08); u.color.value.set(color); const H = Math.min(2.4, .5 + radius * .22);
    this._run(m, .7, k => { u.t.value = k; w.material.uniforms.t.value = k; const r = Math.max(.02, 1 - Math.pow(1 - k, 2.4)); w.scale.set(r, H * (.35 + .65 * Math.sin(Math.min(1, k * 1.6) * Math.PI * .75)), r); });
    const n = Math.min(26, 8 + radius * 3 | 0); for (let i = 0; i < n; i++) { const a = i / n * TAU + R(-.1, .1), c = Math.cos(a), s = Math.sin(a), v = radius * R(1.6, 2.6); this._emit(i % 2 ? SMOKE : STREAK, pos.x + c * .4, pos.y + .2, pos.z + s * .4, c * v, R(1, 3.5), s * v, i % 2 ? 0xa89478 : color, R(.4, .75), i % 2 ? .7 : 1.4, i % 2 ? 1.9 : .3, i % 2 ? 0 : 8, 3, i % 2 ? .5 : 1); } }
  // terbang dari -> ke, kemudian meletup dan panggil onEnd sekali. (clear() membatalkan tanpa onEnd)
  projectile(from, to, dur = .6, color = 0xff7a30, onEnd) { const m = this._take(this._proj), a = from.clone(), b = to.clone(), arc = Math.min(1.2, a.distanceTo(b) * .07); let acc = 0; m.material.color.set(color).lerp(_c.set(0xffffff), .75);
    this._run(m, dur, (k, dt) => { _a.copy(m.position); m.position.lerpVectors(a, b, k); m.position.y += Math.sin(k * Math.PI) * arc; m.scale.setScalar(1 + .15 * Math.sin(k * 60)); const p = m.position; if (!k) { this._emit(GLOW, p.x, p.y, p.z, 0, 0, 0, color, .2, 3, 1); return; }
      for (acc += dt * 75; acc > 1; acc--) { _b.lerpVectors(p, _a, Math.min(1, (acc - 1) / Math.max(1, dt * 75))); this._emit(GLOW, _b.x, _b.y, _b.z, R(-.4, .4), R(-.2, .6), R(-.4, .4), color, R(.18, .36), R(1.1, 1.6), .1, 0, 0, .8); } },
      () => { m.visible = false; if (!this._clearing) { this.hit(b, color); onEnd?.(); } }); }

  trail(getBlade, color) { this._blade = getBlade; this._tn = 0; if (color !== undefined) this._trail.material.uniforms.color.value.set(color); }
  _updateTrail(dt) { const S = this._ts; for (let i = 0; i < this._tn; i++) S[i].t += dt; while (this._tn && S[this._tn - 1].t > LIFE) this._tn--;
    if (this.trailOn && this._blade) { const l = S.pop(); S.unshift(l); this._blade(l.a, l.b); l.t = 0; this._tn = Math.min(TS, this._tn + 1); }
    const n = this._tn, m = this._trail; m.visible = n > 1; if (n < 2) return; const p = m.geometry.attributes.position, g = m.geometry.attributes.age; let v = 0;
    const cr = (k, i, f, out) => { const A = S[Math.max(0, i - 1)][k], B = S[i][k], C = S[i + 1][k], D = S[Math.min(n - 1, i + 2)][k], f2 = f * f, f3 = f2 * f; for (const q of ['x', 'y', 'z']) out[q] = .5 * (2 * B[q] + (C[q] - A[q]) * f + (2 * A[q] - 5 * B[q] + 4 * C[q] - D[q]) * f2 + (3 * B[q] - A[q] - 3 * C[q] + D[q]) * f3); };
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < (i === n - 2 ? SUB + 1 : SUB); j++) { const f = j / SUB, age = (S[i].t + (S[i + 1].t - S[i].t) * f) / LIFE; cr('a', i, f, _a); cr('b', i, f, _b); p.setXYZ(v, _a.x, _a.y, _a.z); g.setX(v++, age); p.setXYZ(v, _b.x, _b.y, _b.z); g.setX(v++, age); }
    m.geometry.setDrawRange(0, (v / 2 - 1) * 6); p.needsUpdate = g.needsUpdate = true; }

  // Halangan pintu setinggi 5m. mesh.position.y boleh diubah (asal: dasar pada y = -1).
  barrier(x, z, rot = 0, width = 6, color = 0xe5482d) { const mesh = new THREE.Mesh(this._barGeo, barMat(width, color, R(0, 9))); mesh.position.set(x, 1.5, z); mesh.rotation.y = rot; mesh.scale.set(width, 5, 1); mesh.renderOrder = 15; this.root.add(mesh);
    const b = { mesh, opening: false, open: () => { if (b.opening || !this._barriers.has(b)) return; b.opening = true; const c = Math.cos(rot), s = Math.sin(rot), y0 = mesh.position.y - 1.4; for (let i = 0; i < 46; i++) { const u = R(-.5, .5) * width, y = y0 + R(0, 3.6), o = R(-3, 3); this._emit(i % 3 ? STREAK : GLOW, mesh.position.x + u * c, y, mesh.position.z - u * s, u * c * 1.5 + s * o, R(.5, 4), -u * s * 1.5 + c * o, color, R(.5, 1.1), i % 3 ? .55 : .3, .05, 4, 1.2); } _a.set(0, .05, 0).add(mesh.position); this._emit(STAR, _a.x, _a.y, _a.z, 0, 0, 0, color, .4, 3.5, 6); } };
    this._barriers.add(b); return b; }
  _dropBarrier(b) { this._barriers.delete(b); this.root.remove(b.mesh); b.mesh.material.dispose(); }

  // Buang semua kesan. keepBarriers=true mengekalkan halangan pintu (contoh: mula semula kawasan).
  clear(keepBarriers = false) { this._clearing = true; for (const l of this._live.splice(0)) { l.o.visible = false; l.end?.(); } this._clearing = false; this._n = 0; this._parts.visible = false; this._tn = 0; this._trail.visible = false; this.trailOn = false; if (!keepBarriers) for (const b of [...this._barriers]) this._dropBarrier(b); }
  dispose() { this.clear(); this.root.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); }); this._barGeo.dispose(); this.scene.remove(this.root); }
}
