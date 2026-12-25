// Every close look is one of the drone's own pictures, with the plots drawn on it live. The model is only for the view from far away.
import * as THREE from 'three';
import {U} from './world.js';
import {RU} from './real.js';
const {PI,min,max,abs,hypot,sin,cos,atan,atan2,asin,exp,log,sqrt}=Math,ASP=16/9,cl=(v,a,b)=>v<a?a:v>b?b:v,f1=v=>({value:v}),V3=THREE.Vector3,Q4=THREE.Quaternion,M3=THREE.Matrix3,M4=THREE.Matrix4;
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,sm=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},wrap=a=>{a=(a+PI)%(2*PI);return a<0?a+PI:a-PI};
async function pic(b,o){try{return await createImageBitmap(b,o)}catch(e){try{return await createImageBitmap(b)}catch(e){const i=new Image();i.src=URL.createObjectURL(b);await i.decode();return i}}}
const QUAD=`varying vec2 s;uniform mat4 uPI;uniform mat3 uCR,uRA,uRB;uniform vec3 uCP,uCA,uCB,uPL,uLA,uLB;uniform sampler2D uA,uB;
vec3 ray(out float t){vec4 p=uPI*vec4(s,-1.,1.);vec3 d=uCR*(p.xyz/p.w);float dn=d.y-uPL.x*d.x-uPL.y*d.z,h=uCP.y-uPL.x*uCP.x-uPL.y*uCP.z-uPL.z;t=dn<-1e-5?max(0.,-h/dn):1e7;return d;}
vec2 at(mat3 R,vec3 C,vec3 L,vec3 d,float t,out float v){vec3 q=R*(t<3e4?uCP+d*t-C:d);v=-q.z;vec2 n=q.xy/max(1e-4,-q.z);return n*(1.+L.y*min(dot(n,n),1.5))*L.x;}
`;
// a = the photograph. The houses come up along the time written in the map (red); green says how much of the picture is theirs, blue which plot
const BUILT=`uniform sampler2D uAl,uAt,uAh,uAe,uBl,uBt,uBh,uBe;uniform vec4 uAr,uBr,uAk,uBk;uniform vec3 uAn,uBn;
vec3 bu(vec3 a,sampler2D lo,sampler2D mp,sampler2D hi,sampler2D ev,vec4 r,vec4 k,vec3 n,vec2 c){
 if(k.x+k.y<=0.)return a;vec2 m=(c-r.xy)/r.zw;vec3 o=a;
 if(m.x>0.&&m.y>0.&&m.x<1.&&m.y<1.){vec4 t=texture2D(mp,m);if(t.g>.003){
  float id=floor(texelFetch(mp,ivec2(m*vec2(textureSize(mp,0))),0).b*255.+.5),own=step(abs(id-n.x),.5),s0=(1.-n.z)*max(0.,id-1.)/n.y,h=clamp((t.r*1.02-s0)/n.z,0.,1.),q=mix(k.x,k.y,own),d=mix((q*(1.+.2*n.z)-.1*n.z-s0)/n.z,q*1.2-.1,own)-h;
  vec3 b=texture2D(lo,c).rgb;if(k.w>0.)b=mix(b,texture2D(hi,m).rgb,k.w);
  o=mix(a,b,t.g*smoothstep(-.06,.06,d));o+=vec3(.30,.62,.42)*exp(-d*d*520.)*t.g*(1.-smoothstep(.96,1.,q))*smoothstep(0.,.02,q)*mix(.3,1.,step(.04,h));}}
 if(k.z>0.){vec3 e=texture2D(ev,c).rgb;float l=max(clamp((e.r-e.b*1.35-.06)*3.5,0.,1.)*smoothstep(.42,.66,e.r),clamp((e.g-e.r*1.4)*4.,0.,1.)*smoothstep(.38,.58,e.b)),h=fract(sin(dot(floor(c*vec2(96.,54.)),vec2(12.9898,78.233)))*43758.5453)*.28,x=smoothstep(0.,.72,k.z);
  o=mix(mix(o,e,x),mix(o*mix(vec3(1.),vec3(.36,.38,.42),x),e,smoothstep(.48+h,.72+h,k.z)),l);}
 return o;}
`;
export class Photos{
  constructor(W,cam,h){this.W=W;this.cam=cam;this.h=h;this.on=false;this.cur=null;this.tr=null;this.vw={S:0,u:.5,v:.5};this.vel=[0,0];this.rec=new Map();this.fr=null;this.foc=null;this.id=null;this.goal=[0,0];this.push=0;this.tick=0;this.dim=1;this.house=false;this.bm=0;this.bk=0;this.bo=0;this.ev=0;this.own=null;this.B=null;this.grp=null}
  async load(base,v){
    this.base=base;const J=this.J=await fetch(base+'photos.json'+v).then(r=>r.json());this.tv='?v='+J.v;const e=new M4();
    this.P=J.p.map((a,i)=>{const q=new Q4(a[5],a[6],a[7],a[8]);return {i,id:a[0],k:a[1],p:new V3(a[2],a[3],a[4]),q,R:new M3().setFromMatrix4(e.makeRotationFromQuaternion(q.clone().invert())),L:new V3(J.f[a[1]][0],J.f[a[1]][1],1),g:[a[9],a[10]],h:a[11],w:J.w[i],b:J.b&&J.b.p[i]||null}});this.B=J.b||null;
    this.build();return this;
  }
  build(){
    const z=()=>f1(new M3()),v=()=>f1(new V3()),e=new Uint8Array([120,130,120,255]),t0=this.t0=new THREE.DataTexture(e,1,1);t0.needsUpdate=true;
    const u=this.u={uPI:f1(new M4()),uCR:z(),uRA:z(),uRB:z(),uCP:v(),uCA:v(),uCB:v(),uPL:v(),uLA:v(),uLB:v(),uA:f1(t0),uB:f1(t0),uB2:f1(t0),uSh:f1(0),uK:f1(1),uOp:f1(1),uBg:f1(0),uMk:U.uMk,uZ:f1(new THREE.Vector4())};for(const x of 'AB'){for(const t of 'lthe')u['u'+x+t]=f1(t0);for(const t of 'rk')u['u'+x+t]=f1(new THREE.Vector4());u['u'+x+'n']=f1(new V3())}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
    const vs='varying vec2 s;void main(){s=position.xy;gl_Position=vec4(position.xy,0.,1.);}',mk=(fs,o)=>{const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:QUAD+BUILT+fs,depthWrite:false,...o}));m.frustumCulled=false;const s=new THREE.Scene();s.add(m);return s};
    // two pictures laid on the ground plane: between them the view glides, and at either end each one is exactly the photograph
    this.qs=mk(`uniform float uK,uOp,uBg,uSh;uniform sampler2D uB2;
     vec3 smp(sampler2D t,vec2 q,float v,out float cov){vec2 b=vec2(.5,${(.5/ASP).toFixed(6)}),o=max(abs(q)-b,0.);float e=length(o);cov=v>0.?1.-smoothstep(0.,.03,e):0.;vec2 c=clamp(vec2(q.x+.5,.5-q.y*${ASP.toFixed(6)}),.002,.998);vec3 a=texture2D(t,c).rgb;return e>0.?mix(a,textureLod(t,c,min(9.,3.5+e*16.)).rgb,smoothstep(0.,.02,e)):a;}
     void main(){float t;vec3 d=ray(t);float va,vb,ca,cb;vec2 qb=at(uRB,uCB,uLB,d,t,vb);vec3 b=smp(uB,qb,vb,cb);if(uSh>0.){float x_;vec3 h=smp(uB2,qb,vb,x_);b=mix(b,h,uSh);}if(vb>0.)b=bu(b,uBl,uBt,uBh,uBe,uBr,uBk,uBn,vec2(qb.x+.5,.5-qb.y*${ASP.toFixed(6)}));
      if(uBg>.5){gl_FragColor=vec4(b,uOp*cb);return;}
      if(uK>=1.){gl_FragColor=vec4(b,uOp);return;}
      vec2 qa=at(uRA,uCA,uLA,d,t,va);vec3 a=smp(uA,qa,va,ca);if(va>0.)a=bu(a,uAl,uAt,uAh,uAe,uAr,uAk,uAn,vec2(qa.x+.5,.5-qa.y*${ASP.toFixed(6)}));float wa=(1.-uK)*(ca+.015),wb=uK*(cb+.015);gl_FragColor=vec4((a*wa+b*wb)/(wa+wb),uOp);}`,{transparent:true,depthTest:false});
    // the parts of the picture that stand in front of an imagined house
    this.fs=mk(`uniform sampler2D uMk,uB2;uniform float uSh;uniform vec4 uZ;void main(){float t,v;vec3 d=ray(t);vec2 q=at(uRB,uCB,uLB,d,t,v);vec2 c=vec2(q.x+.5,.5-q.y*${ASP.toFixed(6)});vec4 m=texture2D(uMk,c);if(m.r<.04||m.g<.002)discard;float z=1./((m.g*255./254.)*uZ.x+uZ.y);gl_FragDepth=((uZ.z*-z+uZ.w)/z)*.5+.5;vec3 b=texture2D(uB,c).rgb;if(uSh>0.)b=mix(b,texture2D(uB2,c).rgb,uSh);gl_FragColor=vec4(b,smoothstep(.3,.7,m.r));}`,{transparent:true,depthTest:true});
    const [a,b]=this.J.z;this.zk=[1/a-1/b,1/b];
  }
  /* ---- pictures in memory ---- */
  tx(im,mip){const t=new THREE.Texture(im);t.flipY=false;t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=mip;t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=mip?4:1;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.needsUpdate=true;return t}
  async img(f,o={},v){const r=await fetch(this.base+f+(v||this.tv));if(!r.ok)throw Error(f);return pic(await r.blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none',...o})}
  // a small version and the mask come first, the full picture follows
  want(i){let r=this.rec.get(i);const P=this.P[i];if(!r){r={i,use:0,lo:null,mk:null,hi:null,st:0};this.rec.set(i,r);r.p=Promise.all([this.img('q'+P.id+'.webp'),this.img('m'+P.id+'.webp')]).then(([a,m])=>{r.lo=this.tx(a,true);r.mk=this.tx(m,false);this.W.r.initTexture(r.lo);this.W.r.initTexture(r.mk);a.close&&a.close();m.close&&m.close();return r}).catch(e=>{this.rec.delete(i);throw e})}r.use=++this.tick;return r}
  // the same place once built: a small picture, the map of the houses and the hide-behind mask first, the sharp houses follow
  im2(f,o){return this.img(f,o,'?v='+this.B.v)}
  wantB(i){const P=this.P[i],r=this.want(i);r.use=++this.tick;if(!P.b)return Promise.reject(Error('no'));if(!r.bp)r.bp=Promise.all([this.im2('qb'+P.id+'.webp'),this.im2('t'+P.id+'.webp'),this.im2('mb'+P.id+'.webp')]).then(([a,t,m])=>{const b=r.b={lo:this.tx(a,true),t:this.tx(t,false),mk:this.tx(m,false),ti:t,f:0,st:0};for(const k of ['lo','t','mk'])this.W.r.initTexture(b[k]);a.close&&a.close();m.close&&m.close();return r}).catch(e=>{r.bp=null;throw e});return r.bp}
  fullB(r){const b=r.b;if(!b||b.st)return;b.st=1;const id=this.P[r.i].id,low=this.h.mob()&&(navigator.deviceMemory||4)<4,w=this.P[r.i].b.r[2]*3840;this.im2('b'+id+'.webp',low?{resizeWidth:Math.round(w*.66),resizeQuality:'high'}:{}).then(im=>{b.hi_=im;this.h.wake()}).catch(()=>{b.st=0})}
  wantE(i){const r=this.want(i);if(!this.P[i].b||!this.P[i].b.e)return Promise.reject(Error('no'));if(!r.ep)r.ep=this.wantB(i).then(()=>this.im2('e'+this.P[i].id+'.webp')).then(im=>{r.b.e=this.tx(im,true);this.W.r.initTexture(r.b.e);im.close&&im.close();return r}).catch(e=>{r.ep=null;throw e});return r.ep}
  dropB(r){const b=r.b;if(b)for(const k of ['lo','t','mk','hi','e'])b[k]&&b[k].dispose();r.b=r.bp=r.ep=null}
  full(r){if(r.st)return;r.st=1;const low=this.h.mob()&&(navigator.deviceMemory||4)<4;this.img('p'+this.P[r.i].id+'.webp',low?{resizeWidth:2560,resizeHeight:1440,resizeQuality:'high'}:{}).then(im=>{r.im=im;r.st=2;this.h.wake()}).catch(()=>{r.st=0})}
  trim(){
    const keep=new Set([this.cur,this.tr&&this.tr.a,this.tr&&this.tr.b].filter(p=>p&&!p.live).map(p=>p.i)),mob=this.h.mob(),A=[...this.rec.values()].filter(r=>!keep.has(r.i)).sort((a,b)=>a.use-b.use);
    let hi=A.filter(r=>r.hi).length;for(const r of A)if(r.hi&&hi>(mob?0:2)){r.hi.dispose();r.hi=null;r.st=0;hi--}for(const r of A)if(r.b&&(mob||!this.bm)){this.dropB(r)}let n=A.filter(r=>r.lo).length;for(const r of A)if(r.lo&&n>(mob?8:24)){r.lo.dispose();r.mk.dispose();r.hi&&r.hi.dispose();this.dropB(r);this.rec.delete(r.i);n--}
  }
  /* ---- which picture ---- */
  az(P,F){return atan2(P.p.x-F.x,P.p.z-F.z)}
  F(x,z){return new V3(x,this.W.g.at(x,z),z)}
  // place of a point in a picture: 0..1 from the left and from the top, and how far away it is
  see(P,F){const q=F.clone().sub(P.p).applyMatrix3(P.R),z=-q.z;if(z<4)return null;const x=q.x/z,y=q.y/z,d=(1+P.L.y*min(x*x+y*y,1.5))*P.L.x;return {u:x*d+.5,v:.5-y*d*ASP,d:z}}
  ringOf(id){return (this.J.pl[id]||[]).map(([i,s])=>({i,s}))}
  // around a free spot: the best pictures of the nearest measured spot
  around(x,z){let b=null,bd=1e9;for(const s of this.J.sp){const d=hypot(s[0]-x,s[1]-z);if(d<bd){bd=d;b=s}}const o=[];if(b&&bd<60)for(let k=2;k<b.length;k+=2)o.push({i:b[k],s:b[k+1]/100});const F=this.F(x,z);return o.filter(c=>{const q=this.see(this.P[c.i],F);return q&&q.u>.03&&q.u<.97&&q.v>.05&&q.v<.97})}
  // wide looks at a spot and its surroundings
  wideOf(x,z){let b=null,bd=1e9;for(const s of this.J.sw){const d=hypot(s[0]-x,s[1]-z);if(d<bd){bd=d;b=s}}const o=[];if(b&&bd<70)for(let k=2;k<b.length;k+=2)o.push({i:b[k],s:b[k+1]/100});const F=this.F(x,z);return o.filter(c=>{const q=this.see(this.P[c.i],F);return q&&q.u>.05&&q.u<.95&&q.v>.06&&q.v<.94})}
  choose(L,F,az,not){let b=null;for(const c of L){if(c.i===not)continue;const s=c.s*(az===undefined?1:.45+.55*cos(wrap(this.az(this.P[c.i],F)-az)));if(!b||s>b.s)b={i:c.i,s}}return b&&b.s>.05?b.i:null}
  // spot nearest to x,z that some picture shows well
  spot(x,z){let b=null;for(const s of this.J.sp){const d=hypot(s[0]-x,s[1]-z);if(s[3]>=25&&(!b||d<b.d))b={d,x:s[0],z:s[1]}}return b}
  /* ---- opening ---- */
  // a plot, the villa, or any spot on the land
  plot(id,o={}){const p=this.W.meta.plots[id],F=this.F(p.c[0],p.c[1]),L=this.ringOf(id);let i=o.i??this.choose(L,F,o.az);if(o.az===undefined&&L.length&&o.i===undefined)i=L[0].i;if(i==null)return false;this.id=id;return this.open(i,F,{ring:L,box:this.box(this.P[i],p.r,id==='225'?11:2),...o})}
  ground(x,z,o={}){let L=o.wide?this.wideOf(x,z):this.around(x,z),F=this.F(x,z),i=this.choose(L,F,o.az,o.not);if(i==null&&o.wide){L=this.around(x,z);i=this.choose(L,F,o.az,o.not)}if(i==null){const s=this.spot(x,z);if(!s||s.d>(o.reach||140))return false;L=this.around(s.x,s.z);F=this.F(s.x,s.z);i=this.choose(L,F,o.az,o.not);if(i==null)return false}this.id=null;return this.open(i,F,{ring:L,...o})}
  // all plots of a project in one picture
  group(g,r,o={}){const L=(this.J.gp[g]||[]).map(([i,s])=>({i,s}));if(!L.length)return false;let x=0,z=0;for(let k=0;k<r.length;k+=2){x+=r[k];z+=r[k+1]}const F=this.F(2*x/r.length,2*z/r.length),i=o.az===undefined?L[0].i:this.choose(L,F,o.az)??L[0].i;this.id=null;this.boxR=r;return this.open(i,F,{ring:L,box:this.box(this.P[i],r,2),fill:this.h.mob()?.92:.72,...o,grp:+g})}
  // the frame around a plot in a picture
  box(P,r,h=0){let a=9,b=-9,c=9,d=-9;for(let i=0;i<r.length;i+=2)for(const y of [0,h]){const f=this.F(r[i],r[i+1]);f.y+=y;const q=this.see(P,f);if(!q)continue;a=min(a,q.u);b=max(b,q.u);c=min(c,q.v);d=max(d,q.v)}return b>a?{a,b,c,d}:null}
  aim(P,F,o){                                     // size and centre on screen for the wanted view
    const R=this.fr||(this.fr={...this.h.free()}),w=R.W-R.cl-R.cr,h=R.H-R.ct-R.cb,lo=this.lo(P),hi=this.hi(P);let S=lo*(o.zoom||1),u=.5,v=.5;const q=F&&this.see(P,F);if(q){u=q.u;v=q.v}
    if(o.S)S=o.S;else if(o.box){const b=o.box,k=o.fill||(this.h.mob()?.74:.46);S=min(k*w/max(.02,b.b-b.a),k*h*ASP/max(.02,b.d-b.c));u=(b.a+b.b)/2;v=(b.c+b.d)/2}
    return {S:cl(S,lo,max(lo,min(hi*.72,lo*2.1))),u,v};
  }
  async open(i,F,o={}){
    const n=this.seq=(this.seq||0)+1,late=setTimeout(()=>this.h.busy(true),220);let r;
    try{r=await this.want(i).p;if(o.bm){await(o.bm===2&&this.bk>=1?this.wantE(i):this.wantB(i));if(o.bm===2)this.wantE(i).then(()=>this.h.wake()).catch(()=>{})}}catch(e){clearTimeout(late);this.h.busy(false);return false}clearTimeout(late);this.h.busy(false);if(n!==this.seq)return false;
    this.show(this.P[i],F,o);this.full(r);if(o.bm)this.fullB(r);this.trim();this.near();return true;
  }
  /* ---- today, built, evening ---- */
  // pictures of a plot (or of all of them) that have a built version; m=2: also an evening one
  ringB(id,m){const L=!this.B?[]:id?this.B.pl[id]||[]:this.grp!=null?this.B.gp[this.grp]||[]:this.B.all,o=L.filter(a=>m<2||this.P[a[0]].b.e).map(([i,s])=>({i,s}));return id&&o.length>1?o.map(q=>({i:q.i,s:q.s*(.1+.9*this.clear(this.P[q.i],id)**2)})).sort((a,b)=>b.s-a.s):o}
  // the frame around a house in a built picture: the house in the middle, with as much around it as its plot has
  front(P,id){const q=P.b&&P.b.p.find(a=>a[0]===id),b=this.box(P,this.W.meta.plots[id].r,10);if(!q||q.length<9||!b)return b;const u=(q[5]+q[7])/2,v=(q[6]+q[8])/2,w=max(q[7]-q[5],b.b-b.a)/2,h=max(q[8]-q[6],b.d-b.c)/2;return {a:u-w,b:u+w,c:v-h,d:v+h,f:q.slice(5)}}
  // share of a house that stands clear of the buttons and of the picture's own edges on this screen
  clear(P,id){const b=this.front(P,id);if(!b||!b.f)return 0;const R=this.h.free(),S=this.aim(P,null,{box:b,fill:this.h.mob()?.84:.5}).S,h=S/ASP,[x0,y0,x1,y1]=b.f,q=(a,b,l,r)=>max(0,min(b,r)-max(a,l))/max(.001,b-a);return q(y0,y1,max(0,R.ct-R.t)/h,1-max(0,R.cb-R.b)/h)*q(x0,x1,(R.tl||0)/S,1-(R.tr||0)/S)}
  // can the visitor see this place built (1), and in the evening (2)?
  can(m){if(!this.B||!this.on)return false;const c=this.tr?this.tr.b:this.cur;if(!c||c.live)return false;if(this.id)return this.id!=='225'&&!!this.ringB(this.id,m).length;return this.grp!=null?!!this.ringB(null,m).length:this.bm?!!this.ringB(null,m).length:!!(c.b&&(m<2||c.b.e))}
  async mode(m,o={}){
    if(!this.B)return false;const c=this.on?(this.tr?this.tr.b:this.cur):null,id='id' in o?o.id:this.id;if(id||o.all)this.grp=null;const g=this.grp;if(m===2&&!this.ringB(id,2).length)m=1;
    if(!m){this.bm=0;if(c&&!c.live&&this.on){this.ring=id?this.ringOf(id):g!=null?(this.J.gp[g]||[]).map(([i,s])=>({i,s})):this.around(this.foc.x,this.foc.z);if(id&&!this.ring.some(q=>q.i===c.i))this.ring.push({i:c.i,s:.3})}this.goal=[0,0];this.h.shown(c);this.h.wake();return true}
    const L=this.ringB(id,m);let i=o.i;if(i===undefined){const q=c&&!c.live&&c.b&&(m<2||c.b.e)&&(!id||L.some(q=>q.i===c.i&&q.s>=L[0].s*(o.stay?.45:.55)));i=q?c.i:L.length?(c&&!c.live&&!o.best?this.choose(L,this.foc,this.az(c,this.foc))??L[0].i:L[0].i):null}
    if(i==null||!this.P[i].b)return false;const P=this.P[i],p=id&&this.W.meta.plots[id],r=p?p.r:g!=null?this.boxR:null,F=o.F||(p?this.F(p.c[0],p.c[1]):this.on&&c&&(c.i===i||r)&&this.foc?this.foc:this.F(P.b.c[0],P.b.c[1]));
    const same=this.own===(id||null);if(this.own!==id&&this.bk>0)this.bk=this.bo=1;this.own=id&&P.b.p.some(q=>q[0]===id)?id:null;this.id=id||null;
    const box=p?this.front(P,id):r?this.box(P,r,10):null;return this.open(i,F,{ring:L.length?L:[{i,s:1}],...(box?{box,fill:this.h.mob()?.84:g!=null?.72:.5}:{zoom:o.zoom||1.02}),keep:c&&c.i===i&&!o.zoom&&(!box||this.bm>0&&same&&!o.re),still:o.still,ms:o.ms,grp:g,bm:m});
  }
  dusk(){const c=this.cur;if(!c||!c.b||!c.b.e||!this.bm)return;this.bm=2;this.goal=[1,1];this.wantE(c.i).then(()=>this.h.wake()).catch(()=>{});this.h.wake()}
  // has the house with this place in the list been finished?
  risen(a,id){const n=this.cur.b.p.length,w=n>3?.30:.45;return id===this.own?this.bo>=1:this.bk*(1+.2*w)-.1*w>=(1-w)*a/max(1,n-1)+w*.95}
  // how far each house has come, one step in time
  grow(dt){
    const [g,e]=this.goal,s=this.h.still(),w0=this.bk+this.ev,c=this.cur,r=c&&!c.live&&this.rec.get(c.i),n=c&&c.b?c.b.p.length:1;let mv=false;const go=(k,t,d)=>{const v=this[k];if(v===t)return false;this[k]=s?t:t>v?min(t,v+dt/d):max(t,v-dt/d);mv=true;return true};
    if(this.tr)return false;if(r&&r.b){const b=r.b;if(b.hi_&&!b.hi){b.hi=this.tx(b.hi_,true);this.W.r.initTexture(b.hi);b.hi_.close&&b.hi_.close();b.hi_=null;b.f=0;mv=true}if(b.hi&&b.f<1){b.f=min(1,b.f+dt/.35);mv=true}}
    if(g&&!(r&&r.b))return mv;
    if(g){if(this.own)go('bo',1,1.9);else this.bo=this.bk;if(!this.own||this.bo>.8)go('bk',1,cl(.9+n*.13,1.6,5.6));if(!this.own)this.bo=this.bk;if(this.bk>.985&&(!e||r.b.e))go('ev',e,e?2.8:.9)}
    else if(this.ev>0)go('ev',0,.5);else{go('bk',0,.8);go('bo',0,.8);if(mv&&this.bk<=0&&this.bo<=0){this.mask(c);this.h.grown&&this.h.grown()}}
    if(g&&w0!==this.bk+this.ev&&this.bk>=1&&this.ev===e)this.h.grown&&this.h.grown();return mv;
  }
  // the house under a point of the screen
  houseAt(x,y){const c=this.cur,r=c&&!c.live&&c.b&&this.bk>.5&&!this.tr?this.rec.get(c.i):null;if(!r||!r.b)return null;const b=r.b;if(!b.px){const e=document.createElement('canvas');e.width=b.ti.width;e.height=b.ti.height;const g=e.getContext('2d',{willReadFrequently:true});g.drawImage(b.ti,0,0);b.px=g.getImageData(0,0,e.width,e.height)}
    const [ox,oy]=this.clamp(),S=this.vw.S,L=c.L,X=(x-ox)/(L.x*S),Y=(oy-y)/(L.x*S),d=(1+L.y*min(X*X+Y*Y,1.5))*L.x,u=(X*d+.5-c.b.r[0])/c.b.r[2],v=(.5-Y*d*ASP-c.b.r[1])/c.b.r[3];if(u<0||v<0||u>=1||v>=1)return null;const q=((v*b.px.height|0)*b.px.width+(u*b.px.width|0))*4,n=b.px.data[q+2];return b.px.data[q+1]>90&&n&&c.b.p[n-1]?c.b.p[n-1][0]:null}
  // which layers the picture shader gets for a picture
  layer(x,P){
    const u=this.u,T=this.tr,on=P&&!P.live&&P.b&&(!T||P!==T.b||T.bm||T.out),r=on?this.rec.get(P.i):null,b=r&&r.b&&r.b.lo?r.b:null,t=this.t0,k=u['u'+x+'k'].value;if(!b||this.bk<=0&&this.bo<=0){k.set(0,0,0,0);for(const q of 'lthe')u['u'+x+q].value=t;return}
    u['u'+x+'l'].value=b.lo;u['u'+x+'t'].value=b.t;u['u'+x+'h'].value=b.hi||t;u['u'+x+'e'].value=b.e||t;k.set(this.bk,this.bo,b.e?this.ev:0,b.hi?sm(0,1,b.f):0);u['u'+x+'r'].value.set(...P.b.r);const n=P.b.p.length;u['u'+x+'n'].value.set(this.own?P.b.p.findIndex(q=>q[0]===this.own)+1||-9:-9,max(1,n-1),n>3?.30:.45);
  }
  // glide to a picture (or to a film, which is a picture that moves) from wherever the camera is now
  show(P,F,o={}){
    if(this.tr)this.finish();if(P.live)this.seq=(this.seq||0)+1;this.ring=o.ring||[];this.foc=F;const c=this.W.cam,was=this.on,a=o.keep&&this.on&&this.cur===P?{...this.vw}:this.aim(P,F,o);this.vel=[0,0];this.held=0;
    if(this.cur===P&&this.on){this.pan=o.still?null:{f:{...this.vw},t:a,k:0};if(o.still){Object.assign(this.vw,a);this.cam.apply();this.h.grown()}this.bm=o.bm||0;this.grp=o.grp??null;this.goal=[this.bm?1:0,this.bm===2?1:0];this.mask(P);this.h.shown(P);this.h.wake();return}
    const from={p:c.position.clone(),q:c.quaternion.clone(),m:c.projectionMatrix.clone()},D0=from.p.distanceTo(F),D1=P.p.distanceTo(F);this.vw=a;this.pan=null;this.push=0;
    this.tr={a:was?this.cur:null,b:P,from,t:0,ms:o.still||this.h.still()?0:o.ms||cl(820+260*abs(log(max(1,D0)/max(1,D1))),820,1600),F:F.clone(),out:false,bm:o.bm||0};this.bm=o.bm||0;this.grp=o.grp??null;this.on=true;this.cam.tw=null;this.cam.spin=false;this.cam.ext=c=>this.drive(c);if(!was)this.h.enter();this.h.shown(P);this.plane(F);this.mask(null);this.W.relabel(P.live?null:P.w);if(this.tr.ms===0)this.finish();this.h.wake();
  }
  // get the neighbours ready while the visitor looks
  near(){clearTimeout(this.nt);this.nt=setTimeout(()=>{if(!this.on||!this.cur||this.cur.live)return;for(const d of [1,-1]){const n=this.next(d);if(n!=null)this.want(n).p.catch(()=>{})}},900)}
  // calm plane through the ground around the place, for the glide between two pictures
  plane(F){const g=this.W.g,r=45,a=(g.at(F.x+r,F.z)-g.at(F.x-r,F.z))/(2*r),b=(g.at(F.x,F.z+r)-g.at(F.x,F.z-r))/(2*r);let s=0,n=0;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const x=F.x+i*15,z=F.z+j*15;s+=g.at(x,z)-a*x-b*z;n++}this.u.uPL.value.set(a,b,s/n)}
  // turn to the next picture of the same place, to the left or to the right
  next(d){const F=this.foc;if(!F||!this.cur)return null;if(this.bm&&!this.id&&this.grp==null){const n=this.ring.length,k=this.ring.findIndex(c=>c.i===this.cur.i);return n>1?this.ring[(k+d+n)%n].i:null}const a0=this.az(this.cur,F);let b=null;for(const c of this.ring){if(c.i===this.cur.i)continue;let q=wrap(this.az(this.P[c.i],F)-a0)*d;if(q<=0)q+=2*PI;if(q<.12)q+=2*PI;if(!b||q<b.q)b={q,i:c.i}}return b&&b.i}
  turn(d){const i=this.next(d);if(i==null)return false;if(this.bm&&!this.id&&this.grp==null){const q=this.P[i].b.c;this.open(i,this.F(q[0],q[1]),{ring:this.ring,zoom:1.02,bm:this.bm});return true}const p=this.id&&this.W.meta.plots[this.id];const D=this.cur.p.distanceTo(this.foc),b=p?this.box(this.P[i],p.r,this.id==='225'||this.bm?10:2):null;this.open(i,this.foc,{bm:this.bm,grp:this.grp,...(b?{ring:this.ring,box:b,...(this.bm?{fill:this.h.mob()?.84:.5}:{})}:{ring:this.ring,S:this.vw.S*this.P[i].p.distanceTo(this.foc)/D})});return true}
  /* ---- the view inside a picture ---- */
  lo(P){const R=this.fr||this.h.free(),w=R.W-R.l-R.r,h=R.H-R.t-R.b;return max(w,h*ASP)*1.012}
  hi(P){return P.live?this.lo(P)*2:max(this.lo(P)*1.9,1.35*3840/this.W.r.getPixelRatio())}
  mid(){const R=this.fr;return [(R.cl+R.W-R.cr)/2,(R.ct+R.H-R.cb)/2]}
  clamp(){
    const P=this.tr?this.tr.b:this.cur,R=this.fr,v=this.vw;v.S=cl(v.S,this.lo(P),this.hi(P));const m=.994*.5*v.S,n=m/ASP,[cx,cy]=this.mid();let ox=cx+(.5-v.u)*v.S,oy=cy+(.5-v.v)*v.S/ASP;const x=cl(ox,R.W-R.r-m,R.l+m),y=cl(oy,R.H-R.b-n,R.t+n);this.ov=[ox-x,oy-y];v.u=.5-(x-cx)/v.S;v.v=.5-(y-cy)*ASP/v.S;return [x,y];
  }
  proj(P,S,ox,oy,m){const W=this.W,n=2,f=9000,a=2*P.L.x*S;return m.set(a/W.w,0,1-2*ox/W.w,0,0,a/W.h,2*oy/W.h-1,0,0,0,-(f+n)/(f-n),-2*f*n/(f-n),0,0,-1,0)}
  drive(c){
    if(!this.fr)this.fr={...this.h.free()};const T=this.tr,P=T?T.b:this.cur,[ox,oy]=this.clamp(),m=this.m1||(this.m1=new M4());this.proj(P,this.vw.S,ox,oy,m);let p=P.p,q=P.q;
    if(T&&T.t<1){const e=ease(T.t),F=T.F,to=T.to||{p,q,m},A=T.from,a=A.p.clone().sub(F),b=to.p.clone().sub(F),ra=hypot(a.x,a.z),rb=hypot(b.x,b.z),t0=atan2(a.x,a.z),dt=wrap(atan2(b.x,b.z)-t0),th=t0+dt*e,r=exp(log(max(1,ra))*(1-e)+log(max(1,rb))*e),hy=exp(log(max(1,a.y))*(1-e)+log(max(1,b.y))*e);
      p=new V3(F.x+r*sin(th),F.y+hy,F.z+r*cos(th));q=A.q.clone().slerp(to.q,e);const M=this.m2||(this.m2=new M4()),x=M.elements,u=A.m.elements,w=to.m.elements;for(let i=0;i<16;i++)x[i]=u[i]+(w[i]-u[i])*e;
      // the place itself travels on a straight line across the screen
      const nd=(P,Q,E)=>{const v=F.clone().sub(P).applyQuaternion(Q.clone().invert());return v.z>-1?null:[(E[0]*v.x+E[8]*v.z)/-v.z,(E[5]*v.y+E[9]*v.z)/-v.z]},s0=nd(A.p,A.q,u),s1=nd(to.p,to.q,w),s=nd(p,q,x);if(s0&&s1&&s&&max(abs(s0[0]),abs(s0[1]))<1.6){x[8]+=s[0]-(s0[0]+(s1[0]-s0[0])*e);x[9]+=s[1]-(s0[1]+(s1[1]-s0[1])*e)}
      c.projectionMatrix.copy(M)}
    else c.projectionMatrix.copy(m);
    c.position.copy(p);c.quaternion.copy(q);c.projectionMatrixInverse.copy(c.projectionMatrix).invert();c.fov=2*atan(1/c.projectionMatrix.elements[5])*180/PI;c.near=2;c.far=9000;c.updateMatrixWorld();U.uCam.value.copy(c.position);this.W.skyMesh.position.copy(c.position);
    const d=new V3(0,0,-1).applyQuaternion(c.quaternion),a=atan2(-d.x,-d.z);U.uAz.value.set(cos(a),sin(a));this.a=a;U.uTall.value=cl(.62/max(.2,-d.y),1,1.75);
  }
  // hide-behind mask for the picture on screen
  mask(P){const r=P&&!P.live&&this.rec.get(P.i);if(!r||!r.mk){U.uMl.value.w=0;U.uMk.value=this.t0;return}U.uMk.value=this.bm&&r.b&&r.b.mk?r.b.mk:r.mk;U.uMl.value.set(P.L.x,P.L.y,ASP,1)}
  finish(){const T=this.tr;if(!T)return;this.tr=null;if(T.out){this.shut();T.then&&T.then();return}this.cur=T.b;this.fresh=0;if(!T.bm)this.bk=this.bo=this.ev=0;this.goal=[T.bm?1:0,T.bm===2?1:0];this.mask(this.cur);this.cam.apply();this.h.landed(this.cur);this.h.wake()}
  done(){return new Promise(r=>{const f=()=>this.tr?setTimeout(f,60):r();f()})}
  // a slow, steady move inside the picture, for the office screen and the tour
  drift(z,ms){if(!this.cur)return;const v={...this.vw},S=v.S,q=this.foc&&this.see(this.cur,this.foc),k=z>1?1-1/z:0;this.pan={f:v,t:{S:S*z,u:q?v.u+(q.u-v.u)*k:v.u,v:q?v.v+(q.v-v.v)*k:v.v},k:0,ms,lin:true};this.h.wake()}
  // back to the view from above: the picture fades while the camera rises
  leave(s,o={}){
    if(!this.on)return false;if(this.tr)this.finish();if(!this.on)return false;this.seq=(this.seq||0)+1;const c=this.cam,W=this.W.cam,ext=c.ext,from={p:W.position.clone(),q:W.quaternion.clone(),m:W.projectionMatrix.clone()},P=this.cur,F=this.foc?this.foc.clone():this.F(P.g[0],P.g[1]);
    U.uTall.value=1;c.ext=null;Object.assign(c.s,s);c.limits();c.v={x:0,z:0,a:0,p:0};c.apply();const to={p:W.position.clone(),q:W.quaternion.clone(),m:W.projectionMatrix.clone()};c.ext=ext;this.W.relabel();this.mask(null);this.tr={a:null,b:P,from,to,t:0,ms:o.still||this.h.still()?0:o.ms||1250,F,out:true,then:o.then};this.plane(F);if(this.tr.ms===0)this.finish();else c.apply();this.h.wake();return true;
  }
  shut(){this.bm=0;this.bk=this.bo=this.ev=0;this.goal=[0,0];this.own=null;this.on=false;this.cur=null;this.tr=null;this.id=null;this.foc=null;U.uTall.value=1;this.mask(null);this.W.relabel();this.cam.ext=null;this.cam.apply();this.h.left();this.trim();this.h.wake()}
  // one step in time; true while something moves
  step(dt){
    if(!this.on)return false;let mv=false;const f=this.h.free(),R=this.fr||(this.fr={...f});for(const k in f){const d=f[k]-R[k];if(abs(d)>.4){R[k]=k==='W'||k==='H'||this.h.still()?f[k]:R[k]+d*(1-exp(-dt*10));mv=true}else R[k]=f[k]}
    const T=this.tr;if(T){T.t=min(1,T.t+dt*1000/max(1,T.ms));mv=true;if(T.t>=1){this.finish();if(!this.on)return true}}
    if(this.pan){const p=this.pan;p.k=min(1,p.k+dt*1000/(p.ms||550));const e=p.lin?p.k:ease(p.k);this.vw.S=exp(log(p.f.S)*(1-e)+log(p.t.S)*e);this.vw.u=p.f.u+(p.t.u-p.f.u)*e;this.vw.v=p.f.v+(p.t.v-p.f.v)*e;if(p.k>=1)this.pan=null;mv=true}
    else if(!this.hold&&hypot(...this.vel)>12){this.shift(this.vel[0]*dt,this.vel[1]*dt);const q=exp(-dt*5);this.vel[0]*=q;this.vel[1]*=q;mv=true}
    // a film on a narrow screen follows the chosen plot, unless the visitor has just moved it himself
    if(this.cur&&this.cur.live&&!this.tr&&!this.pan&&!this.hold&&performance.now()-(this.held||0)>2600){const q=this.foc&&this.see(this.cur,this.foc),u=q&&q.u>0&&q.u<1?q.u:.5,v=q&&q.v>0&&q.v<1?q.v:.5,k=1-exp(-dt*2),a=(u-this.vw.u)*k,b=(v-this.vw.v)*k;if(abs(a)+abs(b)>2e-4){const o=this.vw.u,p=this.vw.v;this.vw.u+=a;this.vw.v+=b;this.clamp();if(abs(this.vw.u-o)+abs(this.vw.v-p)>1e-4)mv=true}}
    // the full picture replaces the small one as soon as the glide is over
    const c=this.cur&&!this.tr&&!this.cur.live?this.rec.get(this.cur.i):null;if(c){if(c.im&&!c.hi){c.hi=this.tx(c.im,true);this.W.r.initTexture(c.hi);c.im.close&&c.im.close();c.im=null;this.fresh=0;mv=true}if(c.hi&&this.fresh<1){this.fresh=min(1,this.fresh+dt/.35);mv=true}}
    if(this.grow(dt))mv=true;if(mv)this.cam.apply();return mv;
  }
  shift(dx,dy){this.vw.u-=dx/this.vw.S;this.vw.v-=dy*ASP/this.vw.S;this.clamp()}
  // fingers and mouse
  drag(dx,dy,h,dt){if(this.tr||!this.cur)return;this.held=performance.now();if(this.cur.live){this.hold=h;if(h){this.pan=null;this.shift(dx,dy);this.cam.apply()}return}if(!h){this.hold=false;const p=this.push,v=this.pv;this.push=0;if(p>64&&v)this.beyond(v);return}if(!this.hold){this.hold=true;this.vel=[0,0];this.push=0}this.pan=null;this.shift(dx,dy);const o=this.ov||[0,0],l=hypot(o[0],o[1]);if(l>.5){this.push+=l;this.pv=[-o[0],-o[1]]}else this.push=max(0,this.push-hypot(dx,dy));const t=max(.008,dt||.016);this.vel=[this.vel[0]*.6+.4*dx/t,this.vel[1]*.6+.4*dy/t];this.cam.apply()}
  // pulled past the edge: the picture that shows the land beyond it
  beyond(v){
    if(this.bm)return;
    const R=this.fr,W=this.W,l=hypot(v[0],v[1])||1,[cx,cy]=this.mid(),w=(R.W-R.cl-R.cr)/2,h=(R.H-R.ct-R.cb)/2,k=min(w/max(.01,abs(v[0]/l)),h/max(.01,abs(v[1]/l)))*1.18,w0=this.cam.plane(cx+v[0]/l*k,cy+v[1]/l*k,this.foc?this.foc.y:0);if(!w0)return;const P=this.cur,c=this.F(P.g[0],P.g[1]);let x=w0[0],z=w0[1];const D=P.p.distanceTo(c)*1.1,q=hypot(x-c.x,z-c.z);if(q>D){x=c.x+(x-c.x)*D/q;z=c.z+(z-c.z)*D/q}
    if(this.ground(x,z,{az:this.az(P,c),not:P.i,reach:70,zoom:this.vw.S/this.lo(P)}))this.h.moved();
  }
  zoom(px,py,k){
    if(this.tr||!this.cur)return;const v=this.vw,lo=this.lo(this.cur),hi=this.hi(this.cur),S0=v.S,S=S0*k;this.pan=null;this.vel=[0,0];
    if(this.cur.live)this.held=performance.now();if(k<1&&S0<=lo*1.004){if(this.cur.live)return;this.back=(this.back||1)*k;if(this.back<.82){this.back=1;this.h.up()}return}this.back=1;
    if(k>1&&S0>=hi*.998){if(this.cur.live)return;this.deep=(this.deep||1)*k;if(this.deep>1.25){this.deep=1;this.closer(px,py)}return}this.deep=1;
    const [cx,cy]=this.mid(),S1=cl(S,lo,hi);v.u+=(px-cx)*(1/S0-1/S1);v.v+=(py-cy)*ASP*(1/S0-1/S1);v.S=S1;this.clamp();this.cam.apply();
  }
  // a picture taken from nearer, if there is one
  closer(px,py){if(this.bm)return;const w=this.cam.hit(px,py);if(!w)return;const F=this.F(...w),d=this.P[this.cur.i].p.distanceTo(F),az=this.az(this.cur,F),L=this.around(w[0],w[1]).filter(c=>c.i!==this.cur.i&&this.P[c.i].p.distanceTo(F)<d*.72);const i=this.choose(L,F,az);if(i!=null){const P=this.P[i];this.id=null;this.open(i,F,{ring:this.around(w[0],w[1]),S:this.vw.S*P.p.distanceTo(F)/d*1.12});this.h.moved()}}
  // a picture taken from farther away, about the same side, that shows the place with its surroundings
  wider(){const P=this.cur;if(!P||P.live)return false;if(this.bm){const a=this.B.all[0][0];if(P.i===a)return false;this.mode(this.bm,{i:a,id:null,all:1,F:this.foc.clone(),zoom:1.02});this.h.moved();return true}const F=(this.foc||this.F(P.g[0],P.g[1])).clone(),d=P.p.distanceTo(F),L=this.wideOf(F.x,F.z),i=this.choose(L.filter(c=>c.i!==P.i&&this.P[c.i].p.distanceTo(F)>d*1.4),F,this.az(P,F));if(i==null)return false;const Q=this.P[i];this.open(i,F,{ring:L,S:this.vw.S*Q.p.distanceTo(F)/d*.62});return true}
  tapZoom(px,py){if(this.tr||!this.cur)return;const lo=this.lo(this.cur),hi=this.hi(this.cur),v=this.vw,S=v.S>lo*1.7?lo:min(hi,v.S*2),[cx,cy]=this.mid(),t={S,u:v.u+(px-cx)*(1/v.S-1/S),v:v.v+(py-cy)*ASP*(1/v.S-1/S)};this.pan={f:{...v},t,k:0};this.h.wake()}
  // the same picture drawn once at another size, for the card a visitor can send
  async shot(id,w,h,house,x,before){
    const c=this.cur,L=this.ringOf(id),bu=this.bm&&this.bk>=1&&c&&c.b&&!c.live&&c.b.p.some(q=>q[0]===id),i=bu||c&&!c.live&&L.some(q=>q.i===c.i)?c.i:L[0].i,P=this.P[i],W=this.W,p=W.meta.plots[id],F=this.F(p.c[0],p.c[1]);let r;try{r=await this.want(i).p;this.full(r);for(let k=0;k<80&&!r.hi&&!r.im;k++)await new Promise(q=>setTimeout(q,100))}catch(e){return false}if(this.tr)await this.done();
    if(r.im&&!r.hi){r.hi=this.tx(r.im,true);W.r.initTexture(r.hi);r.im.close&&r.im.close();r.im=null}
    const k={on:this.on,cur:this.cur,vw:this.vw,fr:this.fr,foc:this.foc,fresh:this.fresh,ext:this.cam.ext,house:this.house,w:W.w,h:W.h,pr:W.r.getPixelRatio()};W.resize(w,h,1);this.fr={W:w,H:h,l:0,r:0,t:0,b:0,cl:40,cr:40,ct:60,cb:40};this.on=true;this.cur=P;this.foc=F;this.fresh=1;this.house=house;this.vw=this.aim(P,F,{box:bu?this.front(P,id):this.box(P,p.r,house?11:2),fill:house||bu?.62:.6});this.cam.ext=c=>this.drive(c);this.cam.apply();this.mask(P);W.relabel(P.w);before&&before();this.render();x.drawImage(W.r.domElement,0,0,w,h);
    Object.assign(this,{on:k.on,cur:k.cur,vw:k.vw,fr:k.fr,foc:k.foc,fresh:k.fresh,house:k.house});this.cam.ext=k.ext;W.resize(k.w,k.h,k.pr);if(k.on){this.mask(k.cur);W.relabel(k.cur.live?null:k.cur.w)}else{this.mask(null);W.relabel();U.uTall.value=1}this.cam.apply();return bu?'built':true;
  }
  /* ---- drawing ---- */
  tex(P){if(P.tex)return [P.tex,P.tex,0];const r=this.rec.get(P.i);return r&&r.lo?[r.lo,r.hi||r.lo,r.hi?1:0]:[this.t0,this.t0,0]}
  quad(c,a,b,k,op,bg){const u=this.u,[l,h,q]=this.tex(b),m=new M4().makeRotationFromQuaternion(c.quaternion);u.uPI.value.copy(c.projectionMatrixInverse);u.uCR.value.setFromMatrix4(m);u.uCP.value.copy(c.position);u.uRB.value.copy(b.R);u.uCB.value.copy(b.p);u.uLB.value.copy(b.L);u.uB.value=l;u.uB2.value=h;u.uSh.value=q*(this.cur===b&&!this.tr?sm(0,1,this.fresh):1);if(a){const [x,y,z]=this.tex(a);u.uA.value=z?y:x;u.uRA.value.copy(a.R);u.uCA.value.copy(a.p);u.uLA.value.copy(a.L)}else u.uA.value=this.t0;this.layer('B',b);this.layer('A',a);u.uK.value=a?k:1;u.uOp.value=op;u.uBg.value=bg?1:0;this.W.r.render(this.qs,c)}
  render(){
    const W=this.W,r=W.r,c=W.cam,T=this.tr,P=T?T.b:this.cur;r.info.reset();if(!P)return W.render();const sh=r.shadowMap.enabled,bg=W.scene.background;let ov=1;
    if(T&&(T.out||!T.a)){                          // to or from the view of the whole land
      const e=ease(T.t),k=T.out?1-sm(.05,.7,e):sm(.3,.92,e);if(k<.999){r.autoClear=true;W.render();r.autoClear=false}else r.autoClear=true;c.layers.set(0);this.quad(c,null,P,1,k,true);r.autoClear=false;ov=T.out?0:sm(.86,1,T.t)}
    else{r.autoClear=true;c.layers.set(0);this.quad(c,T?T.a:null,P,T?sm(.12,.88,ease(T.t)):1,1,false);r.autoClear=false;if(T)ov=sm(.86,1,T.t)}
    if(ov>0){
      if(T)this.mask(P);{const e=c.projectionMatrix.elements,p=r.getPixelRatio();U.uMs.value.set(2/(W.w*p*e[0]),2/(W.h*p*e[5]),(-1+e[8])/e[0],(-1+e[9])/e[5])}
      const a=RU.uPG.value,b=U.uLab.value,k=W.pU.uK.value,n=U.uNight.value;U.uNight.value=0;RU.uMax.value=.34;const g=T&&!T.bm?1:1-sm(0,.22,max(this.bk,this.bo));RU.uPG.value=a*ov*g;U.uLab.value=b*ov*g;W.pU.uK.value=k*ov*g;r.shadowMap.enabled=false;c.layers.set(2);if(P.live){c.layers.enable(4);if(this.house)c.layers.enable(3)}r.clearDepth();r.render(W.scene,c);RU.uPG.value=a;U.uLab.value=b;W.pU.uK.value=k;U.uNight.value=n;RU.uMax.value=.56;r.shadowMap.enabled=sh;
      if(this.house&&!T&&!P.live){const u=this.u,e=c.projectionMatrix.elements;r.clearDepth();c.layers.set(3);r.render(W.scene,c);u.uZ.value.set(this.zk[0],this.zk[1],e[10],e[14]);r.shadowMap.enabled=false;c.layers.set(0);r.render(this.fs,c);r.shadowMap.enabled=sh}
      if(T)this.mask(null);
    }
    c.layers.set(0);c.layers.enable(1);r.autoClear=true;W.scene.background=bg;
  }
}
