// The real place: a model built from the drone's own videos, with satellite pictures around it. Tiles load by themselves as the view gets closer.
import * as THREE from 'three';
import {MeshoptDecoder as MD} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {U,patch} from './world.js';
const V3=THREE.Vector3,f1=v=>({value:v}),{PI,min,max,abs,hypot,tan,log,floor}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v;
export const RU={uGrid:f1(null),uPoly:f1(null),uInf:f1(null),uTile:f1(null),uPG:f1(1),uFogR:f1(1),uGrade:f1(1),uVid:f1(null),uVZ:f1(null),uVM:f1(new THREE.Matrix4()),uVP:f1(new THREE.Vector4(0,0,1,0)),uVC:f1(new V3()),uSel:f1(-1),uFar:f1(1),uRef:f1(1),uRs:f1(.5),uWB:f1(new V3(.835,1,1.075))};
// plots painted straight onto the photographed ground, sharp at any distance
const PLOTS=`
uniform highp usampler2D uGrid;uniform highp sampler2D uPoly,uInf,uTile;uniform float uPG,uFogR,uGrade,uSel,uRef,uRs;uniform sampler2D uVid;uniform highp sampler2D uVZ;uniform mat4 uVM;uniform vec4 uVP;uniform vec3 uVC;
vec4 plotAt(vec2 p,float px,out float edge){edge=0.;vec4 o=vec4(0.);ivec2 c=ivec2(floor(p+vec2(820.,320.)));if(c.x<0||c.y<0||c.x>=1640||c.y>=640)return o;uvec2 g=texelFetch(uGrid,c,0).rg;
 for(int k=0;k<2;k++){uint i=k==0?g.r:g.g;if(i==0u)break;int t=int(i)-1;vec4 s=texelFetch(uTile,ivec2(t,0),0);if(s.a<.02)continue;vec2 f=texelFetch(uInf,ivec2(t,0),0).xy;float d=1e9;bool q=false;int a=int(f.x),n=int(f.y);
  for(int j=0;j<20;j++){if(j>=n)break;vec4 e=texelFetch(uPoly,ivec2(a+j,0),0);vec2 b=e.zw-e.xy,r=p-e.xy;float u=clamp(dot(r,b)/dot(b,b),0.,1.);d=min(d,length(r-b*u));if((e.y>p.y)!=(e.w>p.y)&&p.x<b.x*r.y/b.y+e.x)q=!q;}
  float sd=q?d:-d,w=max(s.b>.3?.42:.24,1.25*px),h=.6*px+.02,l=smoothstep(-h,h,sd)*(1.-smoothstep(w-h,w+h,sd)),in_=smoothstep(-h,h,sd);
  vec3 A=vec3(.0,.42,.17),R=vec3(.16,.22,.34);vec3 col=mix(R,A,s.g);float near=smoothstep(.05,.6,px);float fa=mix(.20,.58,near)*(s.g>.5?1.:.8)+s.b*.22;
  // a soft rim inside the border keeps the photo visible in the middle
  fa*=mix(1.,.55+.75*(1.-smoothstep(0.,3.2,sd)),1.-near);vec3 lc=mix(vec3(.80,.86,.95),vec3(.90,1.,.94),s.g);
  float m=in_*s.a;o=mix(o,vec4(col*(1.+.5*s.b),1.),m*clamp(fa,0.,.86));o.a=max(o.a,m*clamp(fa,0.,.86));edge=max(edge,l*s.a);o.rgb=mix(o.rgb,lc,l*s.a);o.a=max(o.a,l*s.a*.96);}
 return o;}
vec3 fogR(vec3 c,vec3 w){float d=distance(w,uCam);d*=d*4.e-8;return mix(c,uFogC,uFogR*(1.-exp(-d*d)));}
vec3 soft(vec3 c){return mix(c,.72+(1.-exp(-(c-.72)/.28))*.28,step(.72,c));}
`;
const VIDEO=`
 if(uVP.x>0.){vec4 q=uVM*vec4(vW,1.);if(q.w>0.){vec2 s=q.xy/q.w;if(abs(s.x)<1.&&abs(s.y)<1.){vec2 t=vec2(s.x,s.y*uVP.z);float r2=dot(t,t);vec2 uv=s*(1.+uVP.y*r2)*.5+.5;float z=texture2D(uVZ,s*.5+.5).r,d=distance(vW,uVC);float vis=1.-smoothstep(.012*d+.5,.03*d+1.2,d-z);vec2 e=smoothstep(vec2(1.),vec2(.94),abs(s));k=mix(k,pow(texture2D(uVid,uv).rgb,vec3(2.2))*uWB,uVP.x*vis*e.x*e.y);vv=uVP.x*vis*e.x*e.y;}}}`;
function photoMat(sat){
  const m=new THREE.MeshLambertMaterial({side:THREE.FrontSide,shadowSide:THREE.DoubleSide,transparent:!sat,toneMapped:false});m.uT=f1(null);
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,RU,{uT:m.uT,uOp:m.uOp||(m.uOp=f1(1))});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aT;attribute float aA;varying vec3 vW;varying vec2 vT;varying float vA;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;vT=aT;vA=aA;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec2 vT;varying float vA;uniform sampler2D uT;uniform float uOp;\nuniform vec3 uWB;uniform float uTime,uNight,uCloud,uLamp,uWipe,uSat;uniform sampler2D uShade;uniform vec3 uCam,uFogC;\n'+NOISE+PLOTS)
      .replace('#include <color_fragment>',`${sat?'if(abs(vW.x)<850.&&abs(vW.z)<350.){if(vW.x>uWipe)discard;}else if(h21(floor(gl_FragCoord.xy))>uSat)discard;':'if(vW.x>uWipe)discard;'}vec3 k=texture2D(uT,vT).rgb;float vv=0.;${sat?'{float l=dot(k,vec3(.2126,.7152,.0722));k=mix(vec3(l),k,.70);k=pow(k,vec3(.90))*vec3(.93,.96,.98);}':'k*=uWB;'}
       float px=length(fwidth(vW.xz))*.7071;${VIDEO}diffuseColor.rgb=vec3(1.);diffuseColor.a=vA*uOp${sat?'':'*smoothstep(800.,784.,abs(vW.x))*smoothstep(400.,386.,abs(vW.z))'};`)
      .replace('#include <normal_fragment_begin>',`float faceDirection=gl_FrontFacing?1.:-1.;vec3 normal=normalize(normalize(vNormal)+(viewMatrix*vec4(0.,1.,0.,0.)).xyz*${sat?'.4':'1.05'});vec3 nonPerturbedNormal=normal;`)
      .replace('#include <aomap_fragment>',`#include <aomap_fragment>\nreflectedLight.directDiffuse*=cloudAt(vW.xz);`)
      .replace('#include <emissivemap_fragment>','')
      .replace('#include <opaque_fragment>',`{vec3 r=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*uRef;k=mix(vec3(dot(k,vec3(.2126,.7152,.0722))),k,1.1);k=mix(k,k*(.55+.75*smoothstep(0.,.75,k)),.45);outgoingLight=k*mix(vec3(1.),r,uRs)*uGrade+k*lampAt(vW.xz)*uLamp*vec3(1.25,.84,.48);}outgoingLight=mix(outgoingLight,k,vv*(1.-uNight*.3));if(uVP.x>0.)outgoingLight*=mix(.60,1.,vv);{float eg;vec4 pl=plotAt(vW.xz,px,eg);if(pl.a>0.){float lit=mix(1.,.55,uNight);outgoingLight=mix(outgoingLight,pl.rgb*lit,pl.a*uPG*(1.-.45*eg*0.));outgoingLight+=pl.rgb*uNight*pl.a*(.12+.4*eg);}}outgoingLight=soft(fogR(outgoingLight,vW));\n#include <opaque_fragment>`);
  };m.customProgramCacheKey=()=>'photo'+(sat?1:0);return m;
}
// only the plots, for drawing over a film: the model itself stays invisible but still hides what is behind it
function overMat(){
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.FrontSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4,uniforms:{...RU,uNight:U.uNight,uCam:U.uCam,uFogC:U.uFogC},
    vertexShader:'varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 vW;uniform float uNight;uniform vec3 uCam,uFogC;'+PLOTS+'void main(){float px=length(fwidth(vW.xz))*.7071,eg;vec4 p=plotAt(vW.xz,px,eg);if(p.a<.01)discard;gl_FragColor=vec4(p.rgb,p.a);\n#include <colorspace_fragment>\n}'});
  m.uniforms.uPG=RU.uPG;return m;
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
class Node{constructor(k,l,x,z,s,y0,y1){this.k=k;this.l=l;this.x=x;this.z=z;this.s=s;this.box=new THREE.Box3(new V3(x,y0,z),new V3(x+s,y1,z+s));this.ch=null;this.m=null;this.st=0;this.use=0}}
export class Real{
  constructor(W,{mob=false}={}){this.W=W;this.mob=mob;this.on=false;this.g=new THREE.Group();this.g.visible=false;W.scene.add(this.g);this.sg=new THREE.Group();this.g.add(this.sg);this.pg=new THREE.Group();this.g.add(this.pg);this.q=[];this.busy=0;this.t=0;this.fr=new THREE.Frustum();this.pm=new THREE.Matrix4();this.up=[];this.loaded=0;this.changed=()=>{}}
  async load(base,v=''){
    this.base=base;this.v=v;await MD.ready;const J=this.J=await fetch(base+'index.json'+v).then(r=>r.json()),tv=this.tv='?v='+J.v,b=await fetch(base+J.gr.file+tv).then(r=>r.arrayBuffer()),n=J.gr.w*J.gr.h,h=new Int16Array(b,0,n),h2=new Int16Array(b,n*2,J.g5.w*J.g5.h);
    this.far=new Float32Array(n);for(let i=0;i<n;i++)this.far[i]=h[i]/20;this.near=new Float32Array(h2.length);for(let i=0;i<h2.length;i++)this.near[i]=h2[i]/100;
    this.nodes=new Map();for(const k in J.t){const [l,i,j]=k.split('_').map(Number),s=J.lv[l],q=J.t[k];this.nodes.set(k,new Node(k,l,J.x0+i*s,J.z0+j*s,s,q[1],q[2]))}
    for(const o of this.nodes.values()){const [l,i,j]=o.k.split('_').map(Number);o.ch=[0,1,2,3].map(c=>this.nodes.get(`${l+1}_${2*i+(c&1)}_${2*j+(c>>1)}`)).filter(Boolean)}this.roots=[...this.nodes.values()].filter(o=>o.l===0);
    this.plots();this.sat=KEY?new Sat(this):new Pics(this);return this;
  }
  farAt(x,z){const g=this.J.gr;let u=cl((x-g.x0)/g.s,0,g.w-1.001),v=cl((z-g.z0)/g.s,0,g.h-1.001);const a=u|0,b=v|0,s=u-a,t=v-b,h=this.far,i=b*g.w+a;return (h[i]*(1-s)+h[i+1]*s)*(1-t)+(h[i+g.w]*(1-s)+h[i+g.w+1]*s)*t}
  // which plot is under each metre, and the exact sides of each plot
  plots(){
    const W=this.W,P=W.meta.plots,ids=W.tid,n=ids.length,E=[],I=new Float32Array(n*4),G=new Uint8Array(1640*640*2);
    ids.forEach((id,t)=>{const r=P[id].r,m=r.length/2;I[4*t]=E.length/4;I[4*t+1]=m;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<m;i++){const j=(i+1)%m;E.push(r[2*i],r[2*i+1],r[2*j],r[2*j+1]);x0=min(x0,r[2*i]);x1=max(x1,r[2*i]);z0=min(z0,r[2*i+1]);z1=max(z1,r[2*i+1])}
      for(let z=floor(z0)-2;z<=z1+2;z++)for(let x=floor(x0)-2;x<=x1+2;x++){const px=x+.5,pz=z+.5;let q=false,d=1e9;for(let i=0;i<m;i++){const j=(i+1)%m,ax=r[2*i],az=r[2*i+1],bx=r[2*j]-ax,bz=r[2*j+1]-az,ux=px-ax,uz=pz-az,k=cl((ux*bx+uz*bz)/(bx*bx+bz*bz),0,1);d=min(d,hypot(ux-bx*k,uz-bz*k));if((az>pz)!==(r[2*j+1]>pz)&&px<bx*uz/bz+ax)q=!q}
        if(q||d<1.6){const o=((z+320)*1640+x+820)*2;if(o<0||o>=G.length)continue;if(!G[o])G[o]=t+1;else if(G[o]!==t+1&&!G[o+1])G[o+1]=t+1}}});
    const tx=(d,w,h,f,ty,i)=>{const t=new THREE.DataTexture(d,w,h,f,ty);if(i)t.internalFormat=i;t.needsUpdate=true;return t};
    RU.uGrid.value=tx(G,1640,640,THREE.RGIntegerFormat,THREE.UnsignedByteType,'RG8UI');RU.uPoly.value=tx(new Float32Array(E),E.length/4,1,THREE.RGBAFormat,THREE.FloatType);RU.uInf.value=tx(I,n,1,THREE.RGBAFormat,THREE.FloatType);RU.uTile.value=W.tt;
    const e=new Uint8Array([0,0,0,255]);RU.uVid.value=tx(e,1,1,THREE.RGBAFormat,THREE.UnsignedByteType);RU.uVZ.value=tx(new Float32Array([1e6,0,0,0]),1,1,THREE.RGBAFormat,THREE.FloatType);
  }
  // download, unpack and hand to the graphics chip
  async get(o){
    o.st=1;this.busy++;try{
      const b=await fetch(this.base+o.k+'.bin'+this.tv).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}),d=new DataView(b),I=i=>d.getUint32(4*i,true),nv=I(1),ni=I(2),ev=I(3),ei=I(4),y0=d.getFloat32(32,true),q=d.getFloat32(36,true),p4=x=>x+(-x&3),a=40,c=a+p4(ev),w=c+p4(ei);
      const vb=new Uint8Array(nv*16),ib=new Uint8Array(ni*4);MD.decodeVertexBuffer(vb,nv,16,new Uint8Array(b,a,ev));MD.decodeIndexBuffer(ib,ni,4,new Uint8Array(b,c,ei));
      const u=new Uint16Array(vb.buffer),s8=new Int8Array(vb.buffer),P=new Float32Array(nv*3),N=new Int8Array(nv*4),T=new Uint16Array(nv*2),A=new Uint8Array(nv),H=I(6);
      for(let i=0;i<nv;i++){P[3*i]=o.x-2+u[8*i]*q;P[3*i+1]=y0+u[8*i+1]*q;P[3*i+2]=o.z-2+u[8*i+2]*q;A[i]=u[8*i+3]*255/31;{const a=s8[16*i+8],b=s8[16*i+9],c=s8[16*i+10],z=a*a+b*b+c*c<20;N[4*i]=z?0:a*8;N[4*i+1]=z?120:b*8;N[4*i+2]=z?0:c*8}T[2*i]=u[8*i+6]/4096*65535;T[2*i+1]=u[8*i+7]/(4*H)*65535}
      const im=await pic(new Blob([new Uint8Array(b,w,I(7))],{type:'image/webp'}),{premultiplyAlpha:'none',colorSpaceConversion:'none',...(this.mob?{resizeWidth:768,resizeHeight:Math.round(H*.75),resizeQuality:'medium'}:{})});   // smaller pictures on phones: they have little memory
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,4,true));g.setAttribute('aT',new THREE.BufferAttribute(T,2,true));g.setAttribute('aA',new THREE.BufferAttribute(A,1,true));g.setIndex(new THREE.BufferAttribute(nv<65536?new Uint16Array(new Uint32Array(ib.buffer)):new Uint32Array(ib.buffer),1));g.boundingBox=o.box.clone();g.boundingSphere=o.box.getBoundingSphere(new THREE.Sphere());
      this.up.push([o,g,im]);this.changed();
    }catch(e){o.st=0;o.bad=(o.bad||0)+1}this.busy--;
  }
  tex(im,srgb=true){const t=new THREE.Texture(im);t.flipY=false;t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.anisotropy=this.mob?4:8;t.needsUpdate=true;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t}
  attach(){
    // one or two per frame, so moving stays smooth
    let k=this.mob?1:2,ok=false;while(k--&&this.up.length){const [o,g,im]=this.up.shift(),m=photoMat(false),t=this.tex(im);m.uT.value=t;this.W.r.initTexture(t);im.close&&im.close();const e=o.m=new THREE.Mesh(g,m);e.visible=false;e.castShadow=e.receiveShadow=true;e.renderOrder=0;e.matrixAutoUpdate=false;this.pg.add(e);const w=o.v=new THREE.Mesh(g,this.ov||(this.ov=overMat()));w.visible=false;w.matrixAutoUpdate=false;w.layers.set(2);w.renderOrder=3;this.pg.add(w);o.st=2;this.loaded++;ok=true}return ok;
  }
  drop(o){this.pg.remove(o.m,o.v);o.v=null;o.m.geometry.dispose();o.m.material.uT.value.dispose();o.m.material.dispose();o.m=null;o.st=0;this.loaded--}
  // choose what to draw and what to fetch next
  update(){
    if(!this.on)return false;const W=this.W,c=W.cam,p=c.position,ok=this.attach();this.t++;this.pm.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.pm);
    const pr=W.r.getPixelRatio(),px=W.h*pr/(2*tan(c.fov*PI/360)),K=this.mob?2.1:1.55,want=[],show=[];
    const sees=o=>this.fr.intersectsBox(o.box),err=o=>o.s/1016*px/max(4,o.box.distanceToPoint(p));
    const go=o=>{const e=err(o);o.e=e;if(e>K&&o.ch.length){const v=o.ch.filter(sees);let r=true;for(const q of v){q.use=this.t;if(q.st!==2){r=false;if(q.st===0&&(q.bad||0)<3)want.push([err(q)*(4-q.l),q])}}
        if(o.st!==2&&o.st===0)want.push([1e6,o]);if(r||(o.st!==2&&v.every(q=>q.st===2))){for(const q of v)go(q);return}}
      if(o.st===2)show.push(o);else if(o.st===0&&(o.bad||0)<3)want.push([1e5+e,o])};
    for(const o of this.roots)if(sees(o)||o.st!==2)go(o);
    for(const o of this.shown||[])if(o.m)o.m.visible=o.v.visible=false;for(const o of show){o.m.visible=o.v.visible=true;o.use=this.t}const ch=!this.shown||this.shown.length!==show.length||show.some((o,i)=>this.shown[i]!==o);this.shown=show;
    want.sort((a,b)=>b[0]-a[0]);for(const [,o] of want){if(this.busy>=(this.mob?4:8))break;if(o.st===0)this.get(o)}
    const lim=this.mob?28:150;if(this.loaded>lim){const l=[...this.nodes.values()].filter(o=>o.st===2&&o.l>1&&o.use<this.t-30).sort((a,b)=>a.use-b.use);while(this.loaded>lim&&l.length)this.drop(l.shift())}
    const s=this.sat.update(p,px,this.fr);this.pending=want.length+this.busy+this.up.length;if(ch)W.dirtyShadow=true;return ok||ch||s||this.up.length>0;
  }
  light(){                                       // daylight keeps the photo's own look; low sun and night take over more of it
    const W=this.W,L=c=>.2126*c.r+.7152*c.g+.0722*c.b,s=max(0,W.sdir.y),n=W.night,ref=(W.sun.intensity*s*L(W.sun.color)+W.hemi.intensity*L(W.hemi.color))/PI,low=1-cl((W.alt-4)/22,0,1);RU.uRef.value=1/max(.05,ref);RU.uRs.value=(1-n)*(.34+.34*low)+n;RU.uGrade.value=(1-n)*(1.02-.16*low)+n*.17;
  }
}
/* satellite pictures (Mapbox Satellite), draped on the hills */
const KEY=(document.querySelector('meta[name=mapbox-token]')||{}).content||'';
// Without a key: the twelve pictures the main map already has, laid on the hills in three rings. f: file, x,y: centre in pixels of zoom 21 from the map's origin, z: zoom, w: width, h: height kept, H: full height
const PIC=[['z14',0,0,14,1000,974,1000],['z16',0,0,16,1280,1254,1280],['z17a',-10240,-10240,17,1280,1254,1280],['z17b',10240,-10240,17,1280,1254,1280],['z17c',-10240,10239,17,1280,1254,1280],['z17d',10240,10239,17,1280,1254,1280]],N21=512*2**21;
class Pics{
  constructor(R){this.R=R;this.up=[];this.busy=0;this.n=0;this.pend=0;this.shown=[];this.load()}
  // picture pixels of zoom 21 around the origin -> model metres
  xz(x,y){const T=PI*2,X=((35.8427+180)/360*N21+x)/N21,Y=(1-Math.asinh(tan(31.8557*PI/180))/PI)/2+y/N21;return Sat.prototype.xz.call({G:this.R.J.geo},Math.atan(Math.sinh(PI*(1-2*Y)))*180/PI,X*360-180)}
  async img(f){return pic(await fetch('../sat/'+f+'.webp').then(r=>{if(!r.ok)throw 0;return r.blob()}),{premultiplyAlpha:'none',colorSpaceConversion:'none'})}
  async load(){
    this.busy=1;try{
      const U1=2**21/2**14*500,half=U1*.52,Q=this.R.mob?2048:4096,I=await Promise.all(PIC.map(p=>this.img(p[0]))),far=await this.img('z11');
      // near ring: everything drawn into one picture, sharper ones on top, with soft edges
      const c=document.createElement('canvas');c.width=c.height=Q;const g=c.getContext('2d'),k=Q/(2*half);g.imageSmoothingQuality='high';
      PIC.forEach(([f,x,y,z,w,h,H],i)=>{const s=2**(21-z)*k,W=w*s,T=h*s,l=(x+half)*k-w*s/2,t=(y+half)*k-H*s/2;if(!i){g.drawImage(I[i],l,t,W,T);return}
        const o=document.createElement('canvas');o.width=w;o.height=h;const q=o.getContext('2d');q.drawImage(I[i],0,0);if(z===16){q.globalCompositeOperation='destination-in';for(const [a,b,m,n] of [[0,0,48,0],[w,0,w-48,0],[0,0,0,48],[0,h,0,h-48]]){const e=q.createLinearGradient(a,b,m,n);e.addColorStop(0,'rgba(0,0,0,0)');e.addColorStop(1,'#000');q.fillStyle=e;q.fillRect(0,0,w,h)}}g.drawImage(o,l,t,W,T)});
      const near=c;this.ring(near,half,half,half,half,0,170);
      const z14=I[0];this.ring(z14,U1,U1,U1,(974-500)*2**7,half*.985,130);
      const F=2**(21-11.5);this.ring(far,500*F,500*F,500*F,(974-500)*F,U1*.93,90);
    }catch(e){console.warn('satellite pictures',e)}this.busy=0;this.R.changed();
  }
  // a square of land from -l..r, -t..b around the origin, without its middle
  ring(im,l,t,r,b,hole,N){const P=[],A=[],I=[],q=N+1;for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const u=i/N,v=j/N,x=-l+(l+r)*u,y=-t+(t+b)*v,[X,Z]=this.xz(x,y);P.push(X,this.R.farAt(X,Z)-(hole?1.5+hole/40000:0),Z);A.push(u,v)}
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x0=-l+(l+r)*i/N,x1=-l+(l+r)*(i+1)/N,y0=-t+(t+b)*j/N,y1=-t+(t+b)*(j+1)/N;if(hole&&x0>-hole&&x1<hole&&y0>-hole&&y1<hole)continue;const a=j*q+i;I.push(a,a+q,a+1,a+1,a+q,a+q+1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(A,2));g.setAttribute('aA',new THREE.BufferAttribute(new Uint8Array(P.length/3).fill(255),1,true));g.setIndex(I);g.computeVertexNormals();const m=photoMat(true);m.uT.value=this.R.tex(im);const e=new THREE.Mesh(g,m);e.renderOrder=-2;e.matrixAutoUpdate=false;this.R.sg.add(e);this.shown.push({z:im.width})}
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
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(A,2));g.setAttribute('aA',new THREE.BufferAttribute(new Uint8Array(P.length/3).fill(255),1,true));g.setIndex(I);g.computeVertexNormals();
    // the lowered rim must not darken the edge
    {const n=g.attributes.normal;for(let j=0;j<q;j++)for(let i=0;i<q;i++){const a=cl(i,1,q-2),b=cl(j,1,q-2);if(a!==i||b!==j){const c=b*q+a,d=j*q+i;n.setXYZ(d,n.getX(c),n.getY(c),n.getZ(c))}}for(let j=1;j<q-1;j++)for(let i=1;i<q-1;i++)if(i===1||j===1||i===q-2||j===q-2){const X=P[3*(j*q+i)],Z=P[3*(j*q+i)+2],e=12,dx=(this.R.farAt(X+e,Z)-this.R.farAt(X-e,Z))/(2*e),dz=(this.R.farAt(X,Z+e)-this.R.farAt(X,Z-e))/(2*e),l=1/hypot(dx,1,dz);n.setXYZ(j*q+i,-dx*l,l,-dz*l)}}
    g.computeBoundingBox();g.computeBoundingSphere();o={k,z,x,y,g,box:g.boundingBox,st:0,m:null,use:0};o.w=hypot(P[3*(q+1)]-P[3*(q+1+N)],P[3*(q+1)+2]-P[3*(q+1+N)+2]);this.t.set(k,o);return o}
  under(o){if(o.un===undefined){const n=this.R.J.ins,b=o.box;let r=!!n;if(n)for(let z=floor((b.min.z+400)/50);r&&z<=floor((b.max.z+400)/50);z++)for(let x=floor((b.min.x+800)/50);x<=floor((b.max.x+800)/50);x++)if(!n[z]||n[z][x]!=='1'){r=false;break}o.un=r}return o.un}
  kids(o){return o.c||(o.c=[0,1,2,3].map(i=>this.mk(o.z+1,2*o.x+(i&1),2*o.y+(i>>1))))}
  async get(o){o.st=1;this.busy++;try{const b=await fetch(`https://api.mapbox.com/v4/mapbox.satellite/${o.z}/${o.x}/${o.y}@2x.jpg90?access_token=${KEY}`,{mode:'cors'}).then(r=>{if(!r.ok)throw 0;return r.blob()});const im=await pic(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'});this.up.push([o,im]);this.R.changed()}catch(e){
    if(o.z===this.zs[0]){const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d');x.fillStyle='#b39a78';x.fillRect(0,0,4,4);this.up.push([o,c]);this.R.changed()}else o.st=3}this.busy--}      // no pictures: plain ground instead of a hole
  update(p,px,fr){
    let ok=false,k=this.R.mob?2:4;while(k--&&this.up.length){const [o,im]=this.up.shift(),m=photoMat(true);m.uT.value=this.R.tex(im);this.R.W.r.initTexture(m.uT.value);im.close&&im.close();const e=o.m=new THREE.Mesh(o.g,m);e.renderOrder=-1;e.visible=false;e.matrixAutoUpdate=false;this.R.sg.add(e);o.st=2;this.n++;ok=true}
    const show=[],want=[],K=this.R.mob?1.7:1.25,err=o=>o.w/512*px/max(20,o.box.distanceToPoint(p));
    const go=o=>{const e=err(o);if(e>K&&o.z<this.zs[1]&&!o.top&&!(o.z>14&&this.under(o))){const c=this.kids(o).filter(q=>fr.intersectsBox(q.box));let r=true;for(const q of c){q.use=this.R.t;if(q.st!==2){if(q.st===3){o.top=true;r=false}else{r=false;if(q.st===0)want.push([err(q)*(22-q.z),q])}}}if(r){for(const q of c)go(q);return}}if(o.st===2)show.push(o);else if(o.st===0)want.push([1e5+e,o])};
    for(const o of this.roots)if(fr.intersectsBox(o.box))go(o);
    for(const o of this.shown||[])if(o.m)o.m.visible=false;for(const o of show){o.m.visible=true;o.use=this.R.t}const ch=!this.shown||this.shown.length!==show.length||show.some((o,i)=>this.shown[i]!==o);this.shown=show;
    want.sort((a,b)=>b[0]-a[0]);for(const [,o] of want){if(this.busy>=(this.R.mob?6:12))break;this.get(o)}this.pend=want.length+this.busy+this.up.length;
    const lim=this.R.mob?40:110;if(this.n>lim){const l=[...this.t.values()].filter(o=>o.st===2&&o.z>14&&o.use<this.R.t-30).sort((a,b)=>a.use-b.use);while(this.n>lim&&l.length){const o=l.shift();this.R.sg.remove(o.m);o.m.material.uT.value.dispose();o.m.material.dispose();o.m=null;o.st=0;this.n--}}
    return ok||ch||this.up.length>0;
  }
}
