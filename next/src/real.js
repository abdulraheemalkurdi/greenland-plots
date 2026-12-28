// The real place: the scene worked out from the drone's footage (splat.js), the measured ground, and the plots drawn on it.
// The shapes of the houses stay invisible: they only hide what lies behind a house, in the scene and in a film.
import * as THREE from 'three';
import {MeshoptDecoder as MD} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {U,SEEN,SU} from './world.js';
import {Splats} from './splat.js';
const V3=THREE.Vector3,f1=v=>({value:v}),{PI,min,max,abs,hypot,tan,log,floor}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v;
export const RU={uPoly:f1(null),uInf:f1(null),uTile:f1(null),uPG:f1(1),uMax:f1(.5),uLift:f1(3.2)};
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
// the shapes stay invisible but hide what is behind them. set back a little, so that bumps in the ground do not cut into a garden
const hideMat=()=>new THREE.ShaderMaterial({colorWrite:false,side:THREE.FrontSide,vertexShader:'void main(){vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;vec4 q=projectionMatrix*vec4(v.xyz*(1.+2.4/max(4.,length(v.xyz))),1.);gl_Position.z=q.z/q.w*gl_Position.w;}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}'});
// the plots themselves, a little in front of the measured surface so that its bumps cannot bite into a border
function plotMat(){
  return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uPoly:RU.uPoly,uInf:RU.uInf,uTile:RU.uTile,uPG:RU.uPG,uPx:U.uPx,uMax:RU.uMax,uNight:U.uNight,uLift:RU.uLift,...SU()},
    vertexShader:'attribute float aI;uniform float uLift;varying vec3 vW;flat varying float vI;void main(){vW=position;vI=aI;vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float l=length(v.xyz);vec4 q=projectionMatrix*vec4(v.xyz*(1.-min(.5,uLift/l)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}',
    fragmentShader:SEEN+'varying vec3 vW;uniform float uNight;'+PLOTS});
}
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
  constructor(W,{mob=false}={}){this.W=W;this.mob=mob;this.on=false;this.g=new THREE.Group();this.g.visible=false;W.scene.add(this.g);this.pg=new THREE.Group();this.g.add(this.pg);this.busy=0;this.t=0;this.pending=1;this.fr=new THREE.Frustum();this.pm=new THREE.Matrix4();this.up=[];this.loaded=0;this.changed=()=>{}}
  // everything that can be fetched before the page knows its plots
  start(base,v='',step=()=>{}){this.base=base;this.v=v;this.p0=fetch(base+'index.json'+v).then(r=>r.json()).then(async J=>[J,await fetch(base+J.gr.file+'?v='+J.v).then(r=>r.arrayBuffer())]);this.air=new Splats(this.W,{mob:this.mob,changed:()=>this.changed()});this.pa=this.air.load(base,v,step);for(const p of [this.p0,this.pa])p.catch(()=>{});return this}
  async load(){
    await MD.ready;const [J,b]=await this.p0,tv=this.tv='?v='+J.v,n=J.gr.w*J.gr.h,h2=new Int16Array(b,n*2,J.g5.w*J.g5.h);
    this.near=new Float32Array(h2.length);for(let i=0;i<h2.length;i++)this.near[i]=h2[i]/100;
    this.nodes=new Map();for(const k in J.t){const [l,i,j]=k.split('_').map(Number),s=J.lv[l],q=J.t[k];this.nodes.set(k,new Node(k,l,J.x0+i*s,J.z0+j*s,s,q[1],q[2]))}
    for(const o of this.nodes.values()){const [l,i,j]=o.k.split('_').map(Number);o.ch=[0,1,2,3].map(c=>this.nodes.get(`${l+1}_${2*i+(c&1)}_${2*j+(c>>1)}`)).filter(Boolean)}this.roots=[...this.nodes.values()].filter(o=>o.l===0);
    this.J=J;this.plots();await this.pa;return this;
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
  // shapes of the houses for the films: download and unpack
  async get(o){
    o.st=1;this.busy++;try{
      const b=await fetch(this.base+o.k+'.g'+this.tv).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}),d=new DataView(b),I=i=>d.getUint32(4*i,true),nv=I(1),ni=I(2),ev=I(3),ei=I(4),y0=d.getFloat32(32,true),q=d.getFloat32(36,true),a=40,c=a+ev+(-ev&3);
      const vb=new Uint8Array(nv*16),ib=new Uint8Array(ni*4);MD.decodeVertexBuffer(vb,nv,16,new Uint8Array(b,a,ev));MD.decodeIndexBuffer(ib,ni,4,new Uint8Array(b,c,ei));const u=new Uint16Array(vb.buffer),P=new Float32Array(nv*3);for(let i=0;i<nv;i++){P[3*i]=o.x-2+u[8*i]*q;P[3*i+1]=y0+u[8*i+1]*q;P[3*i+2]=o.z-2+u[8*i+2]*q}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(nv<65536?new Uint16Array(new Uint32Array(ib.buffer)):new Uint32Array(ib.buffer),1));g.boundingBox=o.box.clone();g.boundingSphere=o.box.getBoundingSphere(new THREE.Sphere());this.up.push([o,g]);this.changed();
    }catch(e){o.st=0;o.bad=(o.bad||0)+1}this.busy--;
  }
  attach(){
    // one or two per frame, so moving stays smooth
    let k=this.mob?1:2,ok=false;while(k--&&this.up.length){const [o,g]=this.up.shift(),w=o.v=new THREE.Mesh(g,this.ov||(this.ov=hideMat()));w.visible=false;w.matrixAutoUpdate=false;w.layers.set(4);w.renderOrder=-9;this.pg.add(w);o.st=2;this.loaded++;ok=true}return ok;
  }
  drop(o){this.pg.remove(o.v);o.v.geometry.dispose();o.v=null;o.st=0;this.loaded--}
  // choose which shapes this view needs, and what to fetch next
  update(){
    if(!this.on)return false;const W=this.W,c=W.cam,p=c.position,ok=this.attach();this.t++;this.pm.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.pm);
    const pr=W.r.getPixelRatio(),px=W.h*pr/(2*tan(c.fov*PI/360)),K=this.mob?4:2.6,want=[],show=[];
    {
      const sees=o=>this.fr.intersectsBox(o.box),err=o=>o.s/1016*px/max(4,o.box.distanceToPoint(p));
      const go=o=>{const e=err(o);if(e>K&&o.ch.length){const v=o.ch.filter(sees);let r=true;for(const q of v){q.use=this.t;if(q.st!==2){r=false;if(q.st===0&&(q.bad||0)<3)want.push([err(q)*(4-q.l),q])}}
          if(o.st!==2&&o.st===0)want.push([1e6,o]);if(r||(o.st!==2&&v.every(q=>q.st===2))){for(const q of v)go(q);return}}
        if(o.st===2)show.push(o);else if(o.st===0&&(o.bad||0)<3)want.push([1e5+e,o])};
      for(const o of this.roots)if(sees(o))go(o)}
    const old=this.shown||[],ch=old.length!==show.length||show.some((o,i)=>old[i]!==o);for(const o of old)if(o.v)o.v.visible=false;for(const o of show){o.v.visible=true;o.use=this.t}this.shown=show;
    want.sort((a,b)=>b[0]-a[0]);for(const [,o] of want){if(this.busy>=(this.mob?4:8))break;if(o.st===0)this.get(o)}
    const lim=this.mob?40:127;if(this.loaded>lim){const l=[...this.nodes.values()].filter(o=>o.st===2&&o.l>1&&o.use<this.t-30).sort((a,b)=>a.use-b.use);while(this.loaded>lim&&l.length)this.drop(l.shift())}
    const s=this.air.update(p,px/pr*min(devicePixelRatio||1,1.5),this.fr);this.pending=want.length+this.busy+this.up.length+(this.air.pend||0);return ok||ch||s||this.up.length>0;
  }
}
