// The real place: the scene worked out from the drone's footage (splat.js), the measured ground, and the plots drawn on it.
import * as THREE from 'three';
import {U,SEEN,SU} from './world.js';
import {Splats} from './splat.js';
import {View} from './view.js';
const V3=THREE.Vector3,f1=v=>({value:v}),{PI,min,max,abs,hypot,tan,log,floor}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v;
export const RU={uPoly:f1(null),uInf:f1(null),uTile:f1(null),uPG:f1(1),uMax:f1(.5),uLift:f1(3.2)};
// plots as clean surfaces of their own: straight borders, one line between neighbours, the same thickness from every side
const PLOTS=`
uniform highp sampler2D uPoly,uInf,uTile;uniform float uPG,uPx,uMax;flat varying float vI;
void main(){vec2 p=vO.xz,dx=dFdx(p),dy=dFdy(p);int t=int(vI+.5);vec4 s=texelFetch(uTile,ivec2(t,0),0);if(s.a<.02)discard;
 float mpx=(length(dx)+length(dy))*.5*uPx,near=smoothstep(.05,.62,mpx);vec2 f=texelFetch(uInf,ivec2(t,0),0).xy;float d=1e9;vec2 n=vec2(1.,0.);bool q=false;int a=int(f.x),m=int(f.y);
 for(int j=0;j<24;j++){if(j>=m)break;vec4 e=texelFetch(uPoly,ivec2(a+j,0),0);vec2 b=e.zw-e.xy,r=p-e.xy;float u=clamp(dot(r,b)/dot(b,b),0.,1.);vec2 v=r-b*u;float l=length(v);if(l<d){d=l;n=l>1e-3?v/l:normalize(vec2(-b.y,b.x));}if((e.y>p.y)!=(e.w>p.y)&&p.x<b.x*r.y/b.y+e.x)q=!q;}
 float sd=q?d:-d,pn=length(vec2(dot(n,dx),dot(n,dy)))+1e-5,hi=smoothstep(.15,.4,s.b),hw=max(mix(.14,.22,hi),mix(1.05,1.75,hi)*uPx*pn),aa=.75*pn;
 float L=(1.-smoothstep(hw-aa,hw+aa,d))*min(1.,s.a*1.6),in_=smoothstep(-aa,aa,sd);
 // a soft rim inside the border keeps the picture itself visible in the middle
 float fa=mix(.15,uMax,near)*(s.g>.5?1.:.85)+s.b*.16;fa*=mix(1.,.6+1.25*(1.-smoothstep(0.,mix(3.4,5.,hi),sd)),1.-near);
 vec3 fc=mix(vec3(.17,.24,.36),mix(vec3(.0,.50,.25),vec3(.0,.42,.19),near),s.g)*(1.+.35*s.b),lc=mix(vec3(.80,.87,.96),vec3(1.),max(s.g,hi));float F=in_*s.a*clamp(fa,0.,.86);
 float o=max(F*(1.-L),L*.97)*uPG*seen();if(o<.004)discard;vec3 k=mix(fc,lc,L);k*=mix(1.,.6,uNight);gl_FragColor=vec4(k,o);}
`;
// the plots themselves, a little in front of the measured surface so that its bumps cannot bite into a border
function plotMat(){
  return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uPoly:RU.uPoly,uInf:RU.uInf,uTile:RU.uTile,uPG:RU.uPG,uPx:U.uPx,uMax:RU.uMax,uNight:U.uNight,uLift:RU.uLift,...SU()},
    vertexShader:'attribute float aI;uniform float uLift;varying vec3 vO;flat varying float vI;void main(){vO=position;vI=aI;vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float l=length(v.xyz);vec4 q=projectionMatrix*vec4(v.xyz*(1.-min(.5,uLift/l)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}',
    fragmentShader:SEEN+'uniform float uNight;'+PLOTS});
}
// neighbours share one border: corners that nearly meet become one, and a corner beside a neighbour's side moves onto it. only for drawing, sizes stay as given
function weld(R,at){
  const N=[],G=R.map((r,p)=>{const o=[];for(let i=0;i<r.length;i+=2){const x=r[i],z=r[i+1];let n=null,b=1.1;for(const q of N){if(q.p.has(p)){if(hypot(q.x-x,q.z-z)<.05)n=q;continue}const d=hypot(q.x-x,q.z-z);if(d<b){b=d;n=q}}
      if(!n)N.push(n={x,z,k:0,p:new Set()});if(!n.p.has(p)){n.x=(n.x*n.k+x)/(n.k+1);n.z=(n.z*n.k+z)/(n.k+1);n.k++;n.p.add(p)}if(o[o.length-1]!==n)o.push(n)}if(o[0]===o[o.length-1])o.pop();return o});
  for(let t=0;t<6;t++)for(const n of N){let B=null;G.forEach((c,p)=>{if(n.p.has(p))return;for(let i=0;i<c.length;i++){const a=c[i],b=c[(i+1)%c.length],bx=b.x-a.x,bz=b.z-a.z,l=bx*bx+bz*bz;if(l<9)continue;const u=((n.x-a.x)*bx+(n.z-a.z)*bz)/l;if(u<.01||u>.99)continue;const d=hypot(n.x-a.x-bx*u,n.z-a.z-bz*u);if(d<.9&&(!B||d<B.d))B={d,a,b,u}}});if(B){n.t=B;n.x=B.a.x+(B.b.x-B.a.x)*B.u;n.z=B.a.z+(B.b.z-B.a.z)*B.u}}
  for(const n of N)n.y=at(n.x,n.z);for(let t=0;t<12;t++)for(const n of N)if(n.t)n.y=n.t.a.y+(n.t.b.y-n.t.a.y)*n.t.u;
  return G;
}
export class Real{
  constructor(W,{mob=false}={}){this.W=W;this.mob=mob;this.on=false;this.changed=()=>{};this.air=new Splats(W,{mob,changed:()=>this.changed()});this.view=new View(W,this.air,{mob})}
  // everything that can be fetched before the page knows its plots
  start(base,v='',step=()=>{}){this.base=base;this.v=v;let n=0;const k=()=>step(++n/6);this.p0=fetch(base+'index.json'+v).then(r=>r.json()).then(async J=>{const b=await fetch(base+J.gr.file+'?v='+J.v).then(r=>r.arrayBuffer());k();return [J,b]});this.pv=this.view.load(base,v).then(k).then(k);this.pa=this.air.load(base,v,()=>k());for(const p of [this.p0,this.pv,this.pa])p.catch(()=>{});return this}
  async load(){
    const [J,b]=await this.p0,n=J.gr.w*J.gr.h,h2=new Int16Array(b,n*2,J.g5.w*J.g5.h);this.near=new Float32Array(h2.length);for(let i=0;i<h2.length;i++)this.near[i]=h2[i]/100;
    this.J=J;await this.pv;this.plots();U.uHm.value=this.view.tH;
    // the land from above is enough to begin with. on a slow connection its points follow while the page is already open
    let ok=0;await Promise.race([this.pa.then(()=>{ok=1}),new Promise(r=>setTimeout(r,4500))]);if(!ok)await this.air.known;return this;
  }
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
}
