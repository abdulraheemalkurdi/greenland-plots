// The view from far away: satellite pictures laid on the measured hills, with the plots drawn on them. Close looks are real pictures (photo.js).
// The shapes of the houses, worked out from the drone's videos, stay invisible: they only hide what lies behind a house in a film.
import * as THREE from 'three';
import {MeshoptDecoder as MD} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {U,SEEN,SU} from './world.js';
const V3=THREE.Vector3,f1=v=>({value:v}),{PI,min,max,abs,hypot,tan,log,floor}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v;
export const RU={uPoly:f1(null),uInf:f1(null),uTile:f1(null),uPG:f1(1),uMax:f1(.56),uLift:f1(3.2),uFogR:f1(1),uGrade:f1(1),uRef:f1(1),uRs:f1(.5)};
// plots as clean surfaces of their own: straight borders, one line between neighbours, the same thickness from every side
const PLOTS=`
uniform highp sampler2D uPoly,uInf,uTile;uniform float uPG,uPx,uMax;flat varying float vI;
void main(){vec2 p=vW.xz,dx=dFdx(p),dy=dFdy(p);int t=int(vI+.5);vec4 s=texelFetch(uTile,ivec2(t,0),0);if(s.a<.02)discard;
 float mpx=(length(dx)+length(dy))*.5*uPx,near=smoothstep(.05,.62,mpx);vec2 f=texelFetch(uInf,ivec2(t,0),0).xy;float d=1e9;vec2 n=vec2(1.,0.);bool q=false;int a=int(f.x),m=int(f.y);
 for(int j=0;j<24;j++){if(j>=m)break;vec4 e=texelFetch(uPoly,ivec2(a+j,0),0);vec2 b=e.zw-e.xy,r=p-e.xy;float u=clamp(dot(r,b)/dot(b,b),0.,1.);vec2 v=r-b*u;float l=length(v);if(l<d){d=l;n=l>1e-3?v/l:normalize(vec2(-b.y,b.x));}if((e.y>p.y)!=(e.w>p.y)&&p.x<b.x*r.y/b.y+e.x)q=!q;}
 float sd=q?d:-d,pn=length(vec2(dot(n,dx),dot(n,dy)))+1e-5,hi=smoothstep(.15,.4,s.b),hw=max(mix(.14,.22,hi),mix(1.05,1.75,hi)*uPx*pn),aa=.75*pn;
 float L=(1.-smoothstep(hw-aa,hw+aa,d))*min(1.,s.a*1.6),in_=smoothstep(-aa,aa,sd);
 // a soft rim inside the border keeps the picture itself visible in the middle
 float fa=mix(.15,uMax,near)*(s.g>.5?1.:.85)+s.b*.16;fa*=mix(1.,.6+1.25*(1.-smoothstep(0.,mix(3.4,5.,hi),sd)),1.-near);
 vec3 fc=mix(vec3(.17,.24,.36),mix(vec3(.0,.50,.25),vec3(.0,.42,.19),near),s.g)*(1.+.35*s.b),lc=mix(vec3(.80,.87,.96),vec3(1.),max(s.g,hi));float F=in_*s.a*clamp(fa,0.,.86);
 float o=max(F*(1.-L),L*.97)*uPG*seen();if(o<.004)discard;vec3 k=mix(fc,lc,L);k*=mix(1.,.6,uNight);gl_FragColor=vec4(k,o);}
`;
const FOG=`
uniform float uFogR,uGrade,uRef,uRs;
vec3 fogR(vec3 c,vec3 w){float d=distance(w,uCam);d*=d*1.1e-8;return mix(c,uFogC,uFogR*(1.-exp(-d*d)));}
vec3 soft(vec3 c){return mix(c,.72+(1.-exp(-(c-.72)/.28))*.28,step(.72,c));}
`;
function satMat(){
  const m=new THREE.MeshLambertMaterial({side:THREE.FrontSide,toneMapped:false});m.uT=f1(null);
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,RU,{uT:m.uT});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aT;varying vec3 vW;varying vec2 vT;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;vT=aT;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec2 vT;uniform sampler2D uT;uniform float uTime,uNight,uCloud,uLamp,uWipe;uniform sampler2D uShade;uniform vec3 uCam,uFogC;\n'+NOISE+FOG)
      .replace('#include <color_fragment>',`if(vW.x>uWipe)discard;vec3 k=texture2D(uT,vT).rgb;k=mix(vec3(dot(k,vec3(.2126,.7152,.0722))),k,.90);k=pow(k*.95+.05,vec3(2.2));diffuseColor=vec4(1.);`)
      .replace('#include <normal_fragment_begin>',`vec3 normal=normalize(normalize(vNormal)+(viewMatrix*vec4(0.,1.,0.,0.)).xyz*.4);vec3 nonPerturbedNormal=normal;`)
      .replace('#include <aomap_fragment>',`#include <aomap_fragment>\nreflectedLight.directDiffuse*=cloudAt(vW.xz);`)
      .replace('#include <emissivemap_fragment>','')
      .replace('#include <opaque_fragment>',`{vec3 r=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*uRef;outgoingLight=k*mix(vec3(1.),r,uRs)*uGrade+k*lampAt(vW.xz)*uLamp*vec3(1.25,.84,.48);}outgoingLight=soft(fogR(outgoingLight,vW));\n#include <opaque_fragment>`);
  };m.customProgramCacheKey=()=>'sat';return m;
}
// the shapes stay invisible but hide what is behind them. set back a little, so that bumps in the ground do not cut into a garden
const hideMat=()=>new THREE.ShaderMaterial({colorWrite:false,side:THREE.FrontSide,vertexShader:'void main(){vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;vec4 q=projectionMatrix*vec4(v.xyz*(1.+2.4/max(4.,length(v.xyz))),1.);gl_Position.z=q.z/q.w*gl_Position.w;}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}'});
// the plots themselves, a little in front of the measured surface so that its bumps cannot bite into a border
function plotMat(){
  return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uPoly:RU.uPoly,uInf:RU.uInf,uTile:RU.uTile,uPG:RU.uPG,uPx:U.uPx,uMax:RU.uMax,uNight:U.uNight,uLift:RU.uLift,...SU()},
    vertexShader:'attribute float aI;uniform float uLift;varying vec3 vW;flat varying float vI;void main(){vW=position;vI=aI;vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float l=length(v.xyz);vec4 q=projectionMatrix*vec4(v.xyz*(1.-min(.5,uLift/l)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}',
    fragmentShader:SEEN+'varying vec3 vW;uniform float uNight;'+PLOTS});
}
const NOISE=`
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec2 suv(vec2 p){return clamp((p+vec2(820.,320.))/vec2(1640.,640.),.002,.998);}
float lampAt(vec2 p){vec2 e=smoothstep(vec2(820.,320.),vec2(780.,290.),abs(p));return texture2D(uShade,suv(p)*vec2(.5,.3333)+vec2(0.,.6667)).r*e.x*e.y;}
float cloudAt(vec2 p){float c=vn(p*.0031+vec2(uTime*.012,uTime*.004))*.65+vn(p*.0093+vec2(uTime*.02,0.))*.35;return 1.-uCloud*.22*smoothstep(.52,.74,c);}
`;
// older phones know fewer options
async function pic(b,o){try{return await createImageBitmap(b,o)}catch(e){try{return await createImageBitmap(b)}catch(e){const i=new Image();i.src=URL.createObjectURL(b);await i.decode();return i}}}
// neighbours share one border: corners that nearly meet become one, and a corner beside a neighbour's side moves onto it. only for drawing, sizes stay as given
function weld(R,at){
  const N=[],G=R.map((r,p)=>{const o=[];for(let i=0;i<r.length;i+=2){const x=r[i],z=r[i+1];let n=null,b=1.1;for(const q of N){if(q.p.has(p)){if(hypot(q.x-x,q.z-z)<.05)n=q;continue}const d=hypot(q.x-x,q.z-z);if(d<b){b=d;n=q}}
      if(!n)N.push(n={x,z,k:0,p:new Set()});if(!n.p.has(p)){n.x=(n.x*n.k+x)/(n.k+1);n.z=(n.z*n.k+z)/(n.k+1);n.k++;n.p.add(p)}if(o[o.length-1]!==n)o.push(n)}if(o[0]===o[o.length-1])o.pop();return o});
  for(let t=0;t<6;t++)for(const n of N){let B=null;G.forEach((c,p)=>{if(n.p.has(p))return;for(let i=0;i<c.length;i++){const a=c[i],b=c[(i+1)%c.length],bx=b.x-a.x,bz=b.z-a.z,l=bx*bx+bz*bz;if(l<9)continue;const u=((n.x-a.x)*bx+(n.z-a.z)*bz)/l;if(u<.01||u>.99)continue;const d=hypot(n.x-a.x-bx*u,n.z-a.z-bz*u);if(d<.9&&(!B||d<B.d))B={d,a,b,u}}});if(B){n.t=B;n.x=B.a.x+(B.b.x-B.a.x)*B.u;n.z=B.a.z+(B.b.z-B.a.z)*B.u}}
  for(const n of N)n.y=at(n.x,n.z);for(let t=0;t<12;t++)for(const n of N)if(n.t)n.y=n.t.a.y+(n.t.b.y-n.t.a.y)*n.t.u;
  return G;
}
class Node{constructor(k,l,x,z,s,y0,y1){this.k=k;this.l=l;this.x=x;this.z=z;this.s=s;this.box=new THREE.Box3(new V3(x,y0,z),new V3(x+s,y1,z+s));this.ch=null;this.m=null;this.st=0;this.use=0}}
export class Real{
  constructor(W,{mob=false}={}){this.W=W;this.mob=mob;this.on=false;this.g=new THREE.Group();this.g.visible=false;W.scene.add(this.g);this.sg=new THREE.Group();this.g.add(this.sg);this.pg=new THREE.Group();this.g.add(this.pg);this.busy=0;this.t=0;this.pending=1;this.film=()=>false;this.fr=new THREE.Frustum();this.pm=new THREE.Matrix4();this.up=[];this.loaded=0;this.changed=()=>{}}
  async load(base,v=''){
    this.base=base;this.v=v;await MD.ready;const J=this.J=await fetch(base+'index.json'+v).then(r=>r.json()),tv=this.tv='?v='+J.v,b=await fetch(base+J.gr.file+tv).then(r=>r.arrayBuffer()),n=J.gr.w*J.gr.h,h=new Int16Array(b,0,n),h2=new Int16Array(b,n*2,J.g5.w*J.g5.h);
    this.far=new Float32Array(n);for(let i=0;i<n;i++)this.far[i]=h[i]/20;this.near=new Float32Array(h2.length);for(let i=0;i<h2.length;i++)this.near[i]=h2[i]/100;
    this.nodes=new Map();for(const k in J.t){const [l,i,j]=k.split('_').map(Number),s=J.lv[l],q=J.t[k];this.nodes.set(k,new Node(k,l,J.x0+i*s,J.z0+j*s,s,q[1],q[2]))}
    for(const o of this.nodes.values()){const [l,i,j]=o.k.split('_').map(Number);o.ch=[0,1,2,3].map(c=>this.nodes.get(`${l+1}_${2*i+(c&1)}_${2*j+(c>>1)}`)).filter(Boolean)}this.roots=[...this.nodes.values()].filter(o=>o.l===0);
    this.plots();this.sat=KEY?new Sat(this):new Pics(this);return this;
  }
  farAt(x,z){const g=this.J.gr;let u=cl((x-g.x0)/g.s,0,g.w-1.001),v=cl((z-g.z0)/g.s,0,g.h-1.001);const a=u|0,b=v|0,s=u-a,t=v-b,h=this.far,i=b*g.w+a;return (h[i]*(1-s)+h[i+1]*s)*(1-t)+(h[i+g.w]*(1-s)+h[i+g.w+1]*s)*t}
  // every plot as a surface with straight sides in space. neighbours share corners, so there is one border between them
  plots(){
    const W=this.W,P=W.meta.plots,ids=W.tid,n=ids.length,g=this.J.g5,E=[],I=new Float32Array(n*4),G0=Float32Array.from(this.near),at=(x,z)=>{const u=cl((x+820)/g.s,0,g.w-1.001),v=cl((z+320)/g.s,0,g.h-1.001),a=u|0,b=v|0,s=u-a,t=v-b,i=b*g.w+a;return (G0[i]*(1-s)+G0[i+1]*s)*(1-t)+(G0[i+g.w]*(1-s)+G0[i+g.w+1]*s)*t};
    const C=weld(ids.map(id=>P[id].r),at);
    const V=[],A=[],T=[],w=2.4;C.forEach((c,t)=>{
      const m=c.length;I[4*t]=E.length/4;I[4*t+1]=m;let ar=0;c.forEach((a,i)=>{const b=c[(i+1)%m];E.push(a.x,a.z,b.x,b.z);ar+=a.x*b.z-b.x*a.z});const sg=ar>0?1:-1,o=V.length/3,out=(a,b)=>{const l=hypot(b.x-a.x,b.z-a.z);return [(b.z-a.z)/l*sg,-(b.x-a.x)/l*sg]};
      for(const a of c){V.push(a.x,a.y,a.z);A.push(t)}const tr=THREE.ShapeUtils.triangulateShape(c.map(a=>new THREE.Vector2(a.x,a.z)),[]);
      for(const q of tr){T.push(o+q[0],o+q[1],o+q[2]);
        // the numbers and side lengths lie on the same surface
        const [a,b,d]=q.map(i=>c[i]),D=(b.z-d.z)*(a.x-d.x)+(d.x-b.x)*(a.z-d.z);if(abs(D)<1e-6)continue;for(let j=max(0,floor((min(a.z,b.z,d.z)+320)/g.s));j<=min(g.h-1,(max(a.z,b.z,d.z)+320)/g.s+1);j++)for(let i=max(0,floor((min(a.x,b.x,d.x)+820)/g.s));i<=min(g.w-1,(max(a.x,b.x,d.x)+820)/g.s+1);i++){const x=i*g.s-820,z=j*g.s-320,u=((b.z-d.z)*(x-d.x)+(d.x-b.x)*(z-d.z))/D,v=((d.z-a.z)*(x-d.x)+(a.x-d.x)*(z-d.z))/D,k=1-u-v;if(u>=-.02&&v>=-.02&&k>=-.02)this.near[j*g.w+i]=u*a.y+v*b.y+k*d.y}}
      const o2=V.length/3;c.forEach((a,i)=>{const p=out(c[(i+m-1)%m],a),q=out(a,c[(i+1)%m]);let x=p[0]+q[0],z=p[1]+q[1];const l=hypot(x,z)||1;x/=l;z/=l;const k=w/max(.4,x*q[0]+z*q[1]);V.push(a.x+x*k,a.y,a.z+z*k);A.push(t)});for(let i=0;i<m;i++){const j=(i+1)%m;T.push(o+i,o2+i,o+j,o+j,o2+i,o2+j)}});
    const tx=(d,w,h,f,ty)=>{const t=new THREE.DataTexture(d,w,h,f,ty);t.needsUpdate=true;return t};RU.uPoly.value=tx(new Float32Array(E),E.length/4,1,THREE.RGBAFormat,THREE.FloatType);RU.uInf.value=tx(I,n,1,THREE.RGBAFormat,THREE.FloatType);RU.uTile.value=W.tt;
    const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(V,3));q.setAttribute('aI',new THREE.Float32BufferAttribute(A,1));q.setIndex(T);const m=this.pm_=new THREE.Mesh(q,plotMat());m.frustumCulled=false;m.renderOrder=2;m.matrixAutoUpdate=false;m.layers.enable(2);m.visible=false;W.scene.add(m);
  }
  // shapes of the houses for the films: download and unpack
  async get(o){
    o.st=1;this.busy++;try{
      const b=await fetch(this.base+o.k+'.g'+this.tv).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}),d=new DataView(b),I=i=>d.getUint32(4*i,true),nv=I(1),ni=I(2),ev=I(3),ei=I(4),y0=d.getFloat32(32,true),q=d.getFloat32(36,true),a=40,c=a+ev+(-ev&3);
      const vb=new Uint8Array(nv*16),ib=new Uint8Array(ni*4);MD.decodeVertexBuffer(vb,nv,16,new Uint8Array(b,a,ev));MD.decodeIndexBuffer(ib,ni,4,new Uint8Array(b,c,ei));const u=new Uint16Array(vb.buffer),P=new Float32Array(nv*3);for(let i=0;i<nv;i++){P[3*i]=o.x-2+u[8*i]*q;P[3*i+1]=y0+u[8*i+1]*q;P[3*i+2]=o.z-2+u[8*i+2]*q}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(nv<65536?new Uint16Array(new Uint32Array(ib.buffer)):new Uint32Array(ib.buffer),1));g.boundingBox=o.box.clone();g.boundingSphere=o.box.getBoundingSphere(new THREE.Sphere());this.up.push([o,g]);this.changed();
    }catch(e){o.st=0;o.bad=(o.bad||0)+1}this.busy--;
  }
  tex(im){const t=new THREE.Texture(im);t.flipY=false;t.colorSpace=THREE.NoColorSpace;t.anisotropy=this.mob?4:8;t.needsUpdate=true;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t}
  attach(){
    // one or two per frame, so moving stays smooth
    let k=this.mob?1:2,ok=false;while(k--&&this.up.length){const [o,g]=this.up.shift(),w=o.v=new THREE.Mesh(g,this.ov||(this.ov=hideMat()));w.visible=false;w.matrixAutoUpdate=false;w.layers.set(4);w.renderOrder=-9;this.pg.add(w);o.st=2;this.loaded++;ok=true}return ok;
  }
  drop(o){this.pg.remove(o.v);o.v.geometry.dispose();o.v=null;o.st=0;this.loaded--}
  // choose which shapes a film needs, and what to fetch next
  update(){
    if(!this.on)return false;const W=this.W,c=W.cam,p=c.position,film=this.film(),ok=this.attach();this.t++;this.pm.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.pm);
    const pr=W.r.getPixelRatio(),px=W.h*pr/(2*tan(c.fov*PI/360)),K=this.mob?4:2.6,want=[],show=[];
    if(film){
      const sees=o=>this.fr.intersectsBox(o.box),err=o=>o.s/1016*px/max(4,o.box.distanceToPoint(p));
      const go=o=>{const e=err(o);if(e>K&&o.ch.length){const v=o.ch.filter(sees);let r=true;for(const q of v){q.use=this.t;if(q.st!==2){r=false;if(q.st===0&&(q.bad||0)<3)want.push([err(q)*(4-q.l),q])}}
          if(o.st!==2&&o.st===0)want.push([1e6,o]);if(r||(o.st!==2&&v.every(q=>q.st===2))){for(const q of v)go(q);return}}
        if(o.st===2)show.push(o);else if(o.st===0&&(o.bad||0)<3)want.push([1e5+e,o])};
      for(const o of this.roots)if(sees(o))go(o)}
    const old=this.shown||[],ch=old.length!==show.length||show.some((o,i)=>old[i]!==o);for(const o of old)if(o.v)o.v.visible=false;for(const o of show){o.v.visible=true;o.use=this.t}this.shown=show;
    want.sort((a,b)=>b[0]-a[0]);for(const [,o] of want){if(this.busy>=(this.mob?4:8))break;if(o.st===0)this.get(o)}
    const lim=this.mob?40:127;if(this.loaded>lim){const l=[...this.nodes.values()].filter(o=>o.st===2&&o.l>1&&o.use<this.t-30).sort((a,b)=>a.use-b.use);while(this.loaded>lim&&l.length)this.drop(l.shift())}
    const s=!film&&this.sat.update(p,px,this.fr);this.pending=want.length+this.busy+this.up.length+(this.sat.busy?1:0);return ok||ch||s||this.up.length>0;
  }
  light(){                                       // daylight keeps the photo's own look; low sun and night take over more of it
    const W=this.W,L=c=>.2126*c.r+.7152*c.g+.0722*c.b,s=max(0,W.sdir.y),n=W.night,ref=(W.sun.intensity*s*L(W.sun.color)+W.hemi.intensity*L(W.hemi.color))/PI,low=1-cl((W.alt-4)/22,0,1);RU.uRef.value=1/max(.05,ref);RU.uRs.value=(1-n)*(.34+.34*low)+n;RU.uGrade.value=(1-n)*(1.02-.16*low)+n*.17;
  }
}
/* satellite pictures (Mapbox Satellite), draped on the hills */
const KEY=(document.querySelector('meta[name=mapbox-token]')||{}).content||'';
// Without a key: pictures the main map already has, laid on the hills in three rings. f: file, x,y: centre in pixels of zoom 21 from the map's origin, z: zoom, w: width, h: height kept, H: full height
const PIC=[['z14',0,0,14,1000,974,1000],['z16',0,0,16,1280,1254,1280],['z17a',-10240,-10240,17,1280,1254,1280],['z17b',10240,-10240,17,1280,1254,1280],['z17c',-10240,10239,17,1280,1254,1280],['z17d',10240,10239,17,1280,1254,1280]],N21=512*2**21;
// the pictures are asked for as early as possible, together with the page's own data
let early=null;const satPic=async f=>pic(await fetch('../sat/'+f+'.webp').then(r=>{if(!r.ok)throw 0;return r.blob()}),{premultiplyAlpha:'none',colorSpaceConversion:'none'});
export const preSat=()=>{if(!KEY&&!early){early=[...PIC.map(p=>p[0]),'z11'].map(satPic);early.forEach(p=>p.catch(()=>{}))}return early};
class Pics{
  constructor(R){this.R=R;this.up=[];this.busy=0;this.n=0;this.pend=0;this.shown=[];this.ready=this.load()}
  // picture pixels of zoom 21 around the origin -> model metres
  xz(x,y){const T=PI*2,X=((35.8427+180)/360*N21+x)/N21,Y=(1-Math.asinh(tan(31.8557*PI/180))/PI)/2+y/N21;return Sat.prototype.xz.call({G:this.R.J.geo},Math.atan(Math.sinh(PI*(1-2*Y)))*180/PI,X*360-180)}
  async load(){
    this.busy=1;try{
      const U1=2**21/2**14*500,I=await Promise.all(preSat()),far=I.pop(),W=2560,H=2534,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.imageSmoothingQuality='high';return [c,g]};
      // the project itself at full sharpness, melting into the wider picture at its rim
      const [c,g]=mk(),[o,q]=mk();for(const [i,x] of [[0,g],[1,q]]){const [,,,z,w,h,H_]=PIC[i],k=2**(17-z);x.drawImage(I[i],1280-w*k/2,1280-H_*k/2,w*k,h*k)}PIC.forEach(([f,x,y,z],i)=>{if(z===17)q.drawImage(I[i],Math.round((x+20480)/16-640),Math.round((y+20480)/16-640))});
      q.globalCompositeOperation='destination-in';for(const [a,b,m,n] of [[0,0,130,0],[W,0,W-130,0],[0,0,0,130],[0,H,0,H-130]]){const e=q.createLinearGradient(a,b,m,n);e.addColorStop(0,'rgba(0,0,0,0)');e.addColorStop(1,'#000');q.fillStyle=e;q.fillRect(0,0,W,H)}g.drawImage(o,0,0);
      this.ring(c,20480,20480,20480,H*16-20480,0,96);this.ring(I[0],U1,U1,U1,(974-500)*2**7,19400,150);
      const F=2**(21-11.5);this.ring(far,500*F,500*F,500*F,(974-500)*F,U1*.93,90);
    }catch(e){console.warn('satellite pictures',e);const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d');x.fillStyle='#b39a78';x.fillRect(0,0,4,4);this.ring(c,64e3,64e3,64e3,64e3,0,120)}this.busy=0;this.R.changed();
  }
  // a square of land from -l..r, -t..b around the origin, without its middle
  ring(im,l,t,r,b,hole,N){const P=[],A=[],I=[],q=N+1;for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const u=i/N,v=j/N,x=-l+(l+r)*u,y=-t+(t+b)*v,[X,Z]=this.xz(x,y);P.push(X,this.R.farAt(X,Z)-(hole?1.5+hole/40000:0),Z);A.push(u,v)}
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x0=-l+(l+r)*i/N,x1=-l+(l+r)*(i+1)/N,y0=-t+(t+b)*j/N,y1=-t+(t+b)*(j+1)/N;if(hole&&x0>-hole&&x1<hole&&y0>-hole&&y1<hole)continue;const a=j*q+i;I.push(a,a+q,a+1,a+1,a+q,a+q+1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(A,2));g.setIndex(I);g.computeVertexNormals();const m=satMat();m.uT.value=this.R.tex(im,false);const e=new THREE.Mesh(g,m);e.renderOrder=-2;e.matrixAutoUpdate=false;this.R.sg.add(e);this.shown.push({z:im.width})}
  update(){if(this.done||this.busy)return false;this.done=true;return true}
}
class Sat{
  constructor(R){this.R=R;const g=this.G=R.J.geo;this.t=new Map();this.busy=0;this.up=[];this.n=0;this.zs=[13,R.mob?17:18];const c=this.ll(0,0),r=6500,k=2**13,d=r/111000,X=lo=>floor((lo+180)/360*k),Y=la=>floor((1-Math.asinh(tan(la*PI/180))/PI)/2*k);this.roots=[];for(let x=X(c[1]-d*1.18);x<=X(c[1]+d*1.18);x++)for(let y=Y(c[0]+d);y<=Y(c[0]-d);y++)this.roots.push(this.mk(13,x,y))}
  // model metres <-> latitude, longitude
  xz(la,lo){const g=this.G,e=(lo-g.lo)*g.mlo-g.t[0],n=(la-g.la)*g.mla-g.t[1],a=(e*g.r[0]+n*g.r[2])/g.s,b=(e*g.r[1]+n*g.r[3])/g.s,w=g.w;let dx=0,dz=0;if(w){const q=cl((a-w.x0)/w.s,0,w.d.length-1.001),i=q|0,f=q-i;dx=w.d[i][0]*(1-f)+w.d[i+1][0]*f;dz=w.d[i][1]*(1-f)+w.d[i+1][1]*f}return [a-dx,-b-dz]}
  ll(x,z){const g=this.G,a=x*g.s,b=-z*g.s,e=a*g.r[0]+b*g.r[1]+g.t[0],n=a*g.r[2]+b*g.r[3]+g.t[1];return [g.la+n/g.mla,g.lo+e/g.mlo]}
  mk(z,x,y){const k=z+'/'+y+'/'+x;let o=this.t.get(k);if(o)return o;const s=2**z,LO=i=>i/s*360-180,LA=j=>Math.atan(Math.sinh(PI*(1-2*j/s)))*180/PI,N=z>15?16:z>13?24:32,P=[],A=[],I=[];let q=N+3;
    for(let j=-1;j<=N+1;j++)for(let i=-1;i<=N+1;i++){const u=cl(i,0,N)/N,v=cl(j,0,N)/N,[X,Z]=this.xz(LA(y+v),LO(x+u)),sk=i<0||j<0||i>N||j>N;P.push(X,this.R.farAt(X,Z)-(sk?25+400/(z-11):0),Z);A.push(u,v)}
    for(let j=0;j<q-1;j++)for(let i=0;i<q-1;i++){const a=j*q+i;I.push(a,a+q,a+1,a+1,a+q,a+q+1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(A,2));g.setIndex(I);g.computeVertexNormals();
    // the lowered rim must not darken the edge
    {const n=g.attributes.normal;for(let j=0;j<q;j++)for(let i=0;i<q;i++){const a=cl(i,1,q-2),b=cl(j,1,q-2);if(a!==i||b!==j){const c=b*q+a,d=j*q+i;n.setXYZ(d,n.getX(c),n.getY(c),n.getZ(c))}}for(let j=1;j<q-1;j++)for(let i=1;i<q-1;i++)if(i===1||j===1||i===q-2||j===q-2){const X=P[3*(j*q+i)],Z=P[3*(j*q+i)+2],e=12,dx=(this.R.farAt(X+e,Z)-this.R.farAt(X-e,Z))/(2*e),dz=(this.R.farAt(X,Z+e)-this.R.farAt(X,Z-e))/(2*e),l=1/hypot(dx,1,dz);n.setXYZ(j*q+i,-dx*l,l,-dz*l)}}
    g.computeBoundingBox();g.computeBoundingSphere();o={k,z,x,y,g,box:g.boundingBox,st:0,m:null,use:0};o.w=hypot(P[3*(q+1)]-P[3*(q+1+N)],P[3*(q+1)+2]-P[3*(q+1+N)+2]);this.t.set(k,o);return o}
  under(o){return false;if(o.un===undefined){const n=this.R.J.ins,b=o.box;let r=!!n;if(n)for(let z=floor((b.min.z+400)/50);r&&z<=floor((b.max.z+400)/50);z++)for(let x=floor((b.min.x+800)/50);x<=floor((b.max.x+800)/50);x++)if(!n[z]||n[z][x]!=='1'){r=false;break}o.un=r}return o.un}
  kids(o){return o.c||(o.c=[0,1,2,3].map(i=>this.mk(o.z+1,2*o.x+(i&1),2*o.y+(i>>1))))}
  async get(o){o.st=1;this.busy++;try{const b=await fetch(`https://api.mapbox.com/v4/mapbox.satellite/${o.z}/${o.x}/${o.y}@2x.jpg90?access_token=${KEY}`,{mode:'cors'}).then(r=>{if(!r.ok)throw 0;return r.blob()});const im=await pic(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'});this.up.push([o,im]);this.R.changed()}catch(e){
    if(o.z===this.zs[0]){const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d');x.fillStyle='#b39a78';x.fillRect(0,0,4,4);this.up.push([o,c]);this.R.changed()}else o.st=3}this.busy--}      // no pictures: plain ground instead of a hole
  update(p,px,fr){
    let ok=false,k=this.R.mob?2:4;while(k--&&this.up.length){const [o,im]=this.up.shift(),m=satMat();m.uT.value=this.R.tex(im,false);this.R.W.r.initTexture(m.uT.value);im.close&&im.close();const e=o.m=new THREE.Mesh(o.g,m);e.renderOrder=-1;e.visible=false;e.matrixAutoUpdate=false;this.R.sg.add(e);o.st=2;this.n++;ok=true}
    const show=[],want=[],K=this.R.mob?1.7:1.25,err=o=>o.w/512*px/max(20,o.box.distanceToPoint(p));
    const go=o=>{const e=err(o);if(e>K&&o.z<this.zs[1]&&!o.top&&!(o.z>14&&this.under(o))){const c=this.kids(o).filter(q=>fr.intersectsBox(q.box));let r=true;for(const q of c){q.use=this.R.t;if(q.st!==2){if(q.st===3){o.top=true;r=false}else{r=false;if(q.st===0)want.push([err(q)*(22-q.z),q])}}}if(r){for(const q of c)go(q);return}}if(o.st===2)show.push(o);else if(o.st===0)want.push([1e5+e,o])};
    for(const o of this.roots)if(fr.intersectsBox(o.box))go(o);
    for(const o of this.shown||[])if(o.m)o.m.visible=false;for(const o of show){o.m.visible=true;o.use=this.R.t}const ch=!this.shown||this.shown.length!==show.length||show.some((o,i)=>this.shown[i]!==o);this.shown=show;
    want.sort((a,b)=>b[0]-a[0]);for(const [,o] of want){if(this.busy>=(this.R.mob?6:12))break;this.get(o)}this.pend=want.length+this.busy+this.up.length;
    const lim=this.R.mob?40:110;if(this.n>lim){const l=[...this.t.values()].filter(o=>o.st===2&&o.z>14&&o.use<this.R.t-30).sort((a,b)=>a.use-b.use);while(this.n>lim&&l.length){const o=l.shift();this.R.sg.remove(o.m);o.m.material.uT.value.dispose();o.m.material.dispose();o.m=null;o.st=0;this.n--}}
    return ok||ch||this.up.length>0;
  }
}
