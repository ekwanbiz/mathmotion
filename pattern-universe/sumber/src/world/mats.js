import * as THREE from 'three';

export function makeUniforms() {
  return {
    uTime: { value: 0 }, uDim: { value: 1 }, uGrow: { value: new THREE.Vector3() }, uFogOn: { value: 1 },
    uWave: { value: new THREE.Vector4(0, 0, -50, 0) }, uSway: { value: 1 }, uKey: { value: 1 },
    uPool: { value: [new THREE.Vector4(0, -99, 0, 0), new THREE.Vector4(0, -99, 0, 0), new THREE.Vector4(0, -99, 0, 0)] },
    uPoolC: { value: [new THREE.Color('#38d5ee'), new THREE.Color('#8f5cff'), new THREE.Color('#ffb020')] },
  };
}
const HEAD = /* glsl */`
uniform float uTime,uDim,uFogOn,uSway,uKey; uniform vec3 uGrow; uniform vec4 uWave; uniform vec4 uPool[3]; uniform vec3 uPoolC[3];
attribute vec3 color; attribute float aGlow;
#ifdef USE_INSTANCING
attribute vec4 aInfo; attribute vec3 aTint;
#endif
vec4 place(inout vec3 n,out float lum,out vec3 tint){
  vec3 p=position; n=normal; lum=1.; tint=vec3(1.);
#ifdef USE_INSTANCING
  tint=aTint; float gw=1.;
  if(aInfo.x<2.5){ float g=aInfo.x<.5?uGrow.x:(aInfo.x<1.5?uGrow.y:uGrow.z); float k=smoothstep(0.,1.,g-aInfo.w); gw=mix(.5,1.,k)+.08*sin(k*3.14159)*k; lum=mix(.38,1.35,k); }
  else if(uFogOn<.5) lum=1.+aInfo.w;
  p*=gw; vec4 w=modelMatrix*instanceMatrix*vec4(p,1.); n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*n);
  float s=uSway*aInfo.z*p.y*p.y; w.x+=sin(uTime*1.1+aInfo.y+w.x*.25)*s; w.z+=cos(uTime*.9+aInfo.y*1.7)*s*.6;
#else
  vec4 w=modelMatrix*vec4(p,1.); n=normalize(mat3(modelMatrix)*n);
#endif
  return w; }
float wave(vec3 w){ float d=distance(w.xz,uWave.xy)-uWave.z; return exp(-d*d*.12)*uWave.w; }
`;
export const FOG = /* glsl */`
vec3 fogColor(float h){ return mix(vec3(.225,.125,.46),vec3(.09,.05,.22),smoothstep(-2.,16.,h)); }
float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
`;
// Bahan am: cahaya setiap bucu (murah), berfaset, bersinar, dengan tiga kolam cahaya stesen
export function facetMat(u, extra = {}) {
  return new THREE.ShaderMaterial({
    uniforms: u, ...extra,
    vertexShader: HEAD + `
varying vec3 vC; varying float vD; varying float vH;
void main(){ vec3 n; float lum; vec3 tint; vec4 w=place(n,lum,tint);
  float gl=aGlow; float keep=step(5.,gl); gl-=10.*keep; vec3 base=color*mix(tint,vec3(1.),keep);
  vec3 v=normalize(cameraPosition-w.xyz);
  vec3 hemi=mix(vec3(.17,.11,.36),vec3(.42,.46,.86),n.y*.5+.5);
  float moon=max(dot(n,normalize(vec3(.45,.62,-.35))),0.), key=max(dot(n,normalize(vec3(-.45,.75,.62))),0.);
  vec3 L=hemi*.82+moon*vec3(.72,.86,1.12)*.75+key*vec3(.72,.74,.92)*.62*uKey;
  for(int i=0;i<3;i++){ vec3 d=uPool[i].xyz-w.xyz; float r2=dot(d,d); L+=uPoolC[i]*uPool[i].w*(.35+.65*max(dot(n,d)*inversesqrt(r2+.01),0.))/(1.+r2*.07); }
  float rim=pow(1.-abs(dot(n,v)),3.)*(.35+.65*max(n.y,0.));
  if(uFogOn<.5) L=mix(L,vec3(dot(L,vec3(.34,.4,.26))),.75);
  vec3 c=base*L+vec3(.38,.5,1.)*rim*.24;
  c=mix(c,base*(1.25+.25*sin(uTime*1.6+w.x+w.z))*lum,clamp(gl,0.,1.)*min(1.,.45+.55*lum));
  if(uFogOn<.5) c*=lum;
  float wv=wave(w.xyz); c+=(base*1.3+vec3(.12,.3,.25))*wv*(.22+gl);
  vC=c*uDim; vD=length(cameraPosition-w.xyz); vH=w.y;
  gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: FOG + `
uniform float uFogOn,uDim; varying vec3 vC; varying float vD; varying float vH;
void main(){ float f=uFogOn*(1.-exp(-pow(vD*.0135,2.3))); vec3 c=mix(vC,fogColor(vH)*mix(.55,1.,uDim),clamp(f,0.,.94));
  gl_FragColor=vec4(c+(hash(gl_FragCoord.xy)-.5)/160.,1.); }`,
  });
}
// Permata: Fresnel, biasan palsu, kilau
export function gemMat(u, col = '#ffffff', extra = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { ...u, uCol: { value: new THREE.Color(col) }, uGlow: { value: 0 }, uGrey: { value: 0 } }, ...extra,
    vertexShader: HEAD + `
varying vec3 vN,vV,vP,vT; varying float vD,vH,vW,vL;
void main(){ vec3 n; float lum; vec3 tint; vec4 w=place(n,lum,tint); vN=n; vV=cameraPosition-w.xyz; vP=position; vT=tint*mix(1.,color.r,.7); vD=length(vV); vH=w.y; vW=wave(w.xyz); vL=lum; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: FOG + `
uniform vec3 uCol; uniform float uGlow,uGrey,uFogOn,uDim,uTime; varying vec3 vN,vV,vP,vT; varying float vD,vH,vW,vL;
void main(){ vec3 N=normalize(vN),V=normalize(vV); vec3 b=uCol*vT;
  float ndv=max(dot(N,V),0.), f=pow(1.-ndv,2.6);
  vec3 K=normalize(vec3(-.55,.8,.5)); float d=dot(N,K)*.5+.5; float back=max(dot(N,normalize(vec3(.7,-.1,-.4))),0.);
  vec3 R=reflect(-V,N), T=refract(-V,N,.68);
  float inner=.5+.5*sin(dot(T,vec3(5.,7.,4.))*1.6+vP.y*2.4); inner*=inner;
  float sp=pow(max(dot(R,K),0.),30.)*1.1+pow(max(dot(R,normalize(vec3(.6,.5,.5))),0.),14.)*.28;
  vec3 c=b*(.1+1.02*d*d)+b*inner*.34+b*b*back*.5;
  c+=mix(b,vec3(1.),.3)*f*.6+vec3(1.,.98,.95)*sp+b*smoothstep(.2,1.,R.y)*.12;
  c*=vL*.55+.45; c+=b*uGlow*.65+mix(b,vec3(1.),.4)*vW*.7;
  float mx=max(c.r,max(c.g,c.b)); if(mx>1.) c=mix(c/mx,vec3(1.),min(.85,(mx-1.)*.42));
  float g=dot(c,vec3(.3,.5,.2)); c=mix(c,vec3(g)*vec3(.5,.45,.62),uGrey);
  c*=mix(1.,uDim,uFogOn); float fg=uFogOn*(1.-exp(-pow(vD*.0145,2.2)));
  c=mix(c,fogColor(vH)*mix(.55,1.,uDim),clamp(fg,0.,.9));
  gl_FragColor=vec4(c,1.); }`,
  });
}
export function skyMat(u) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { ...u, uMoon: { value: new THREE.Vector3(.055, .15, -1).normalize() } },
    vertexShader: `varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); }`,
    fragmentShader: FOG + `
uniform float uTime,uDim; uniform vec3 uMoon; varying vec3 vD;
void main(){ vec3 d=normalize(vD); float h=d.y;
  vec3 c=mix(vec3(.30,.17,.56),vec3(.135,.075,.31),smoothstep(-.02,.2,h)); c=mix(c,vec3(.05,.03,.14),smoothstep(.15,.7,h));
  float az=atan(d.x,-d.z);
  float cur=.17+.05*sin(az*4.+uTime*.07)+.025*sin(az*9.-uTime*.11); float a1=exp(-abs(h-cur)*mix(26.,9.,step(cur,h)))*(.55+.45*sin(az*42.+sin(az*13.)*2.+uTime*.25));
  c+=vec3(.05,.5,.42)*a1*.32; float a2=exp(-abs(h-cur-.1)*14.)*(.5+.5*sin(az*30.-uTime*.2)); c+=vec3(.36,.2,.75)*a2*.22;
  vec2 g=vec2(az*60.,h*60.); vec2 id=floor(g); float s=hash(id); vec2 o=vec2(hash(id+3.),hash(id+7.))*.7+.15; float st=smoothstep(.09,.0,length(fract(g)-o))*step(.86,s)*(.6+.4*sin(uTime*(1.+s*2.)+s*50.)); c+=vec3(.8,.85,1.)*st*smoothstep(.02,.15,h);
  float m=acos(clamp(dot(d,uMoon),-1.,1.)); vec3 mx=normalize(cross(vec3(0,1,0),uMoon)); vec3 my=cross(uMoon,mx); vec2 q=vec2(dot(d,mx),dot(d,my)); float ma=atan(q.y,q.x);
  c+=vec3(.42,.38,.85)*exp(-m*7.)*.75+vec3(.7,.75,1.)*exp(-m*26.)*.55;
  float R=.062; float face=.95+.025*sin(floor((ma+3.1416)/1.0472)*2.3)-.13*smoothstep(.017,.012,length(q-vec2(-.018,.015)))-.1*smoothstep(.012,.008,length(q-vec2(.024,.022)))-.12*smoothstep(.021,.015,length(q-vec2(.014,-.022)))-.07*smoothstep(.009,.006,length(q-vec2(-.032,-.018)));
  c=mix(c,vec3(.93,.92,1.)*face,smoothstep(R+.0025,R-.0015,m));
  float ring=smoothstep(.0022,.0,abs(m-.094))+smoothstep(.0016,.0,abs(m-.106))*step(.5,fract(ma/6.28318*36.+uTime*.01)); c+=vec3(1.,.82,.45)*ring*.55;
  gl_FragColor=vec4(c*mix(.6,1.,uDim)*(.35+.65*smoothstep(.0,1.,uDim+.4))+(hash(gl_FragCoord.xy)-.5)/120.,1.); }`,
  });
}
export function waterMat(u) {
  return new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false,
    vertexShader: `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: FOG + `
uniform float uTime,uDim; uniform vec4 uPool[3]; uniform vec3 uPoolC[3]; uniform vec4 uWave; varying vec3 vW;
void main(){ vec3 V=normalize(cameraPosition-vW); vec2 p=vW.xz;
  float n1=sin(p.x*1.7+uTime*.6+sin(p.y*1.1))+sin(p.y*2.9-uTime*.8+sin(p.x*.9)*1.4); vec3 N=normalize(vec3(cos(p.x*1.7+uTime*.6)*.03,1.,cos(p.y*2.9-uTime*.8)*.045+n1*.008));
  float fr=pow(1.-max(dot(N,V),0.),2.2); vec3 R=reflect(-V,N);
  vec3 c=mix(vec3(.04,.17,.30),mix(vec3(.44,.27,.80),vec3(.08,.42,.52),smoothstep(.12,.7,R.y)),clamp(.3+fr*1.1,0.,1.));
  float mg=pow(max(dot(R,normalize(vec3(.055,.2,-1.))),0.),90.); c+=vec3(.75,.75,1.)*mg*.8;
  for(int i=0;i<3;i++){ vec3 P=uPool[i].xyz; vec3 t=P-vW; float a=dot(R,normalize(t)); c+=uPoolC[i]*uPool[i].w*(pow(max(a,0.),24.)*.32+.12/(1.+dot(t.xz,t.xz)*.25)); }
  // riak heksagon
  vec2 h=p-vec2(0.,5.); float hx=max(abs(h.x),abs(h.x)*.5+abs(h.y)*.866); float rp=fract(hx*.42-uTime*.09); c+=vec3(.3,.85,.95)*smoothstep(.07,0.,abs(rp-.5))*.13*smoothstep(9.,1.,hx);
  vec2 gi=floor(p*3.),gf=fract(p*3.)-.5; float hs=hash(gi); float sp=step(.93,hs)*(1.-smoothstep(.0,.16,length(gf*vec2(.5,1.4))))*(.5+.5*sin(uTime*2.+hs*900.)); c+=vec3(.7,.95,1.)*sp*.6;
  float w=distance(p,uWave.xy)-uWave.z; c+=vec3(.3,.8,.7)*exp(-w*w*.2)*uWave.w*.6;
  float e=length(vec2(h.x/9.4,h.y/7.2)); float D=length(cameraPosition-vW); c=mix(c*mix(.55,1.,uDim),fogColor(0.)*mix(.55,1.,uDim),1.-exp(-pow(D*.016,2.2)));
  gl_FragColor=vec4(c,.93); }`,
  });
}
// Titik bercahaya (kelip-kelip + halo tumbuhan)
export function glowMat(u) {
  return new THREE.ShaderMaterial({
    uniforms: { ...u, uPx: { value: 800 } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    vertexShader: `uniform float uTime,uDim,uPx,uSway; uniform vec3 uGrow; attribute vec4 aK; attribute vec3 color; varying vec3 vC;
void main(){ vec3 p=position; float a=1.; if(aK.w<.5){ float t=uTime*.35*uSway+aK.y; p+=vec3(sin(t*1.3+aK.y*3.)*1.6,sin(t*1.9+aK.y)*.7,cos(t*1.1+aK.y*2.)*1.6); a=pow(.5+.5*sin(uTime*1.7+aK.y*9.),2.)*1.1; }
 else if(aK.z<2.5){ float g=aK.z<.5?uGrow.x:(aK.z<1.5?uGrow.y:uGrow.z); a=mix(.12,.36,smoothstep(0.,1.,g-(aK.w-1.)))*(.85+.15*sin(uTime*1.6+aK.y)); } else a=.3*(.8+.2*sin(uTime+aK.y));
 vec4 m=viewMatrix*vec4(p,1.); gl_PointSize=min(aK.x*uPx/-m.z,220.); vC=color*a*mix(.35,1.,uDim)*smoothstep(1.,6.,-m.z)*exp(m.z*.014); gl_Position=projectionMatrix*m; }`,
    fragmentShader: `varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=max(0.,1.-d); a=a*a*a*.8+smoothstep(.22,.0,d)*.6; gl_FragColor=vec4(vC*a,0.); }`,
  });
}
export function sparkMat() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    vertexShader: `attribute float aS; attribute vec3 color; varying vec3 vC; void main(){ vC=color; gl_PointSize=aS; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vC; void main(){ vec2 q=abs(gl_PointCoord-.5)*2.; float d=length(q); float s=max(0.,1.-d)*.5+max(0.,1.-(q.x*q.y*26.+d*1.05))*.9; gl_FragColor=vec4(vC*s,0.); }`,
  });
}
export function pathMat() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, uniforms: { uTime: { value: 0 }, uLen: { value: 1 }, uA: { value: 1 } }, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float uTime,uA; varying vec2 vU; void main(){ float y=abs(vU.y); float core=smoothstep(.3,.12,y), halo=pow(max(0.,1.-y),2.); float f=fract(vU.x*.016-uTime*.35-y*.12); float p=smoothstep(.55,1.,f)*smoothstep(1.,.985,f);
 vec3 c=mix(vec3(.35,.75,1.),vec3(1.,.93,.7),p); vec3 o=c*(core*(.55+p*.75)+halo*(.13+p*.35)); gl_FragColor=vec4(o*uA,core*.5*uA); }`,
  });
}

// ---------- Quads: semua lapisan 2D dalam satu panggilan lukis ----------
let atlas;
function glyphs() {
  if (atlas) return atlas; const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff';
  for (let i = 0; i < 16; i++) { x.font = `800 ${i > 9 ? 76 : 88}px system-ui,"Segoe UI",Roboto,Arial,sans-serif`; x.fillText(String(i), (i % 4) * 128 + 64, (i >> 2) * 128 + 69); }
  atlas = new THREE.CanvasTexture(c); atlas.generateMipmaps = true; atlas.minFilter = THREE.LinearMipmapLinearFilter; return atlas;
}
export const GLOW = 0, RING = 1, RECT = 2, NUM = 3, CHEV = 4, BEAM = 5, TRI = 6;
const _m = new THREE.Matrix4(), _s = new THREE.Vector3();
export class Quads {
  constructor(cap, depthTest = false) {
    const g = new THREE.PlaneGeometry(2, 2); this.a = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.b = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.c = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
    g.setAttribute('aA', this.a); g.setAttribute('aB', this.b); g.setAttribute('aCol', this.c);
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest, side: THREE.DoubleSide, uniforms: { uMap: { value: glyphs() } }, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 aA,aB,aCol; varying vec2 vU; flat varying vec4 vA,vB,vC; void main(){ vU=position.xy; vA=aA; vB=aB; vC=aCol; gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }`,
      fragmentShader: `uniform sampler2D uMap; varying vec2 vU; flat varying vec4 vA,vB,vC;
void main(){ int m=int(vA.x+.5); float a=0.; vec3 c=vC.rgb; float add=vC.a; float r=length(vU); float w=fwidth(r)+.0001;
 if(m==0){ a=pow(max(0.,1.-r),2.); }
 else if(m==1){ a=smoothstep(vA.y-w,vA.y+w,r)*smoothstep(vA.z+w,vA.z-w,r); float an=atan(vU.x,vU.y); an=an-vB.x; an=mod(an*sign(vB.y),6.28318); float sw=abs(vB.y); if(sw<6.28){ float aw=w*1.5/max(r,.1); a*=smoothstep(-aw,0.,an)*smoothstep(sw+aw,sw,an)+smoothstep(6.28318-aw,6.28318,an);} if(vB.z>.5){ float q=abs(fract(an/6.28318*vB.z)-.5); a*=smoothstep(.18,.24,q);} }
 else if(m==2){ vec2 hs=vA.yz; vec2 q=abs(vU*hs)-hs+vA.w; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-vA.w; float e=fwidth(d); a=smoothstep(e*.5,-e*.5,d); if(vB.x>0.) a*=mix(1.,smoothstep(-vB.x-e,-vB.x+e,d),1.-vB.y); }
 else if(m==3){ float i=vA.y; vec2 cell=vec2(mod(i,4.),floor(i/4.)); vec2 uv=(cell+vU*vec2(.5,-.5)*vA.z+.5)/4.; float g=texture2D(uMap,vec2(uv.x,1.-uv.y)).a; if(abs(vU.x*vA.z)>1.||abs(vU.y*vA.z)>1.) g=0.; float disc=smoothstep(1.,1.-w*1.5,r); float edge=disc*smoothstep(.84-w,.84,r); c=mix(c,mix(c,vec3(1.),.35),edge); c=mix(c,vec3(vB.x),g); a=disc; }
 else if(m==4){ float y=vU.y+abs(vU.x)*.8; float e=fwidth(y); a=smoothstep(.1,.1+e,y)*smoothstep(.62+e,.62,y)*step(abs(vU.x),.75); }
 else if(m==6){ float d=max(abs(vU.x)*.9+vU.y*.5-.45,-vU.y-.75); float e=fwidth(d); a=smoothstep(e,-e,d); c=mix(vec3(.08,.05,.2),c,smoothstep(-.13,-.13-e*1.5,d)); }
 else { float t=vU.y*.5+.5; a=pow(max(0.,1.-abs(vU.x)),1.6)*smoothstep(0.,.35,t)*pow(1.-t,vA.y); }
 a*=vB.w; if(a<.003) discard; gl_FragColor=vec4(c*a,a*(1.-add)); }`,
    });
    this.mesh = new THREE.InstancedMesh(g, this.mat, cap); this.mesh.frustumCulled = false; this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.cap = cap; this.n = 0;
  }
  begin() { this.n = 0; }
  // col: THREE.Color; add 1 = aditif, 0 = biasa
  put(pos, quat, sx, sy, mode, col, add, alpha, p1 = 0, p2 = 0, p3 = 0, b1 = 0, b2 = 0, b3 = 0) {
    const i = this.n; if (i >= this.cap || alpha <= .003) return; this.n++;
    _s.set(sx, sy, 1); _m.compose(pos, quat, _s); _m.toArray(this.mesh.instanceMatrix.array, i * 16);
    this.a.setXYZW(i, mode, p1, p2, p3); this.b.setXYZW(i, b1, b2, b3, alpha); this.c.setXYZW(i, col.r, col.g, col.b, add);
  }
  end() { const m = this.mesh; m.count = this.n; m.visible = this.n > 0; m.instanceMatrix.needsUpdate = this.a.needsUpdate = this.b.needsUpdate = this.c.needsUpdate = true; }
  dispose() { this.mesh.geometry.dispose(); this.mat.dispose(); this.mesh.dispose(); }
}
