// How the place gets onto the screen smoothly, on every device.
// The points of a sharp picture are too many for one screen refresh of a phone. So a picture is drawn in parts beside the screen, a part per refresh,
// and in the meantime every refresh shows the last finished picture, laid over the measured shape of the land and seen from where the camera is now.
// So the view follows the hand at once, and its details follow a blink later. When it rests, one picture in full sharpness is made.
// Below lies the land itself as seen from straight above: it is there first, and it fills the edges when the view flies fast.
// A fast device draws everything in one go, without any of this.
import * as THREE from 'three';
import {prog} from './splat.js';
const {min,max,abs,ceil,floor,round,hypot,log,sqrt,exp,acos}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v,V3=THREE.Vector3,Q4=THREE.Quaternion,M4=THREE.Matrix4;
// height of what stands on the land: with the houses of today, or with the imagined ones
export const LAND=`
uniform sampler2D uH,uG;uniform float uB;
float hN(vec2 p,float l){vec4 t=textureLod(uH,(p+vec2(1100.,550.))/vec2(2200.,1100.),l);return mix(t.r,t.g,uB)*100.-25.;}
float hW(vec2 p){return textureLod(uG,(p+5120.)/10240.,0.).r*200.-40.;}
float hAt(vec2 p,float l){vec2 e=vec2(1100.,550.)-abs(p);float k=clamp(min(e.x,e.y)/60.,0.,1.);return k>=1.?hN(p,l):k<=0.?hW(p):mix(hW(p),hN(p,l),k);}
// the bare ground
float gAt(vec2 p){vec2 e=vec2(1100.,550.)-abs(p);float k=clamp(min(e.x,e.y)/60.,0.,1.);return mix(hW(p),textureLod(uH,(p+vec2(1100.,550.))/vec2(2200.,1100.),0.).b*100.-25.,k);}
`;
const GRID='int c=uN.x+1;vec2 g=vec2(float(gl_VertexID%c)/float(uN.x),float(gl_VertexID/c)/float(uN.y));';
// a finished picture, bent to the camera of this moment: every corner of a fine net knows which place on the land it shows
const WV=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform mat4 uI,uVP;uniform vec3 uO,uZ;uniform ivec2 uN;out vec3 v;
${LAND}
float meet(vec3 o,vec3 d){
 if(d.y>-.012)return 9e4;float s=1./-d.y,t=max(0.,(o.y-34.)*s);
 for(int i=0;i<6;i++){vec3 p=o+d*t;t=max(0.,t+(p.y-hAt(p.xz,5.)-15.)*s*.9);}
 float e=17.5*s/13.;bool q=false;for(int i=0;i<13;i++){t+=e;vec3 p=o+d*t;if(p.y<hAt(p.xz,0.)){q=true;break;}}
 if(q){float a=t-e;for(int i=0;i<4;i++){float m=.5*(a+t);vec3 p=o+d*m;if(p.y<hAt(p.xz,0.))t=m;else a=m;}}return clamp(t,.5,9e4);}
void main(){${GRID}vec4 a=uI*vec4(g*2.-1.,1.,1.);vec3 d=normalize(a.xyz);float t=meet(uO,d),w=t*dot(d,uZ);v=vec3(g*w,w);gl_Position=uVP*vec4(uO+d*t,1.);gl_Position.z=min(gl_Position.z,gl_Position.w*.99999);}`;
const WF=`#version 300 es
precision highp float;in vec3 v;uniform sampler2D uT;uniform vec2 uR,uE;uniform float uK;out vec4 o;
void main(){vec2 g=v.xy/v.z,e=min(g,1.-g)/uE;o=vec4(texture(uT,g*uR).rgb,uK*smoothstep(0.,1.,min(e.x,e.y)));}`;
// the same picture for the very camera it was made for: pixel for pixel
const CV=`#version 300 es
void main(){gl_Position=vec4(float(gl_VertexID==1)*4.-1.,float(gl_VertexID==2)*4.-1.,0.,1.);}`;
const CF=`#version 300 es
precision highp float;uniform sampler2D uT;uniform vec2 uA,uQ;out vec4 o;void main(){o=vec4(texture(uT,(gl_FragCoord.xy*uA+uQ)/vec2(textureSize(uT,0))).rgb,1.);}`;
// the land from above, on its real heights
const BV=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform mat4 uVP;uniform vec4 uQ;uniform ivec2 uN;uniform float uL;out vec2 w;
${LAND}
void main(){${GRID}w=uQ.xy+g*uQ.zw;gl_Position=uVP*vec4(w.x,uL<0.?gAt(w):hAt(w,uL),w.y,1.);}`;
const BF=`#version 300 es
precision highp float;in vec2 w;uniform sampler2D uC0,uC1,uC2;uniform float uF;out vec4 o;
void main(){vec2 e=vec2(1100.,550.)-abs(w);float k=clamp(min(e.x,e.y)/90.,0.,1.);vec3 a=texture(uC1,(w+5120.)/10240.).rgb,b=texture(uC0,(w+vec2(1100.,550.))/vec2(2200.,1100.)).rgb,c=texture(uC2,(w+vec2(850.,340.))/vec2(1700.,680.)).rgb;e=vec2(845.,335.)-abs(w);o=vec4(mix(mix(a,b,k),c,uF*clamp(min(e.x,e.y)/25.,0.,1.)),1.);}`;
const KQ=1.2;                       // what a point costs beside its place: its pixels
export class View{
  constructor(W,A,{mob=false}={}){
    this.W=W;this.A=A;this.mob=mob;this.gl=A.gl;this.ready=false;this.f=this.o=null;this.job=this.nx=null;this.pool=[];this.l=null;this.rest=0;this.speed=0;this.vel=new V3();this.om=new V3();this.t=0;this.f0=-1e9;this.fd=1;
    // work per refresh: found out while it runs, and remembered for the next visit
    this.lo=mob?45e3:12e4;let u=0;try{u=+localStorage.getItem('gl3_u')||0}catch(e){}this.U=cl(u||(mob?24e4:7e5),this.lo,6e7);this.r0=1/60;this.hs=[];this.hc=[];this.good=this.hold=this.dull=this.even=this.late=0;this.met=false;this.nf=1e9;this.one_=false;
    this.cr=min(devicePixelRatio||1,2);this.mq=min(this.cr,1.25);this.fr=new THREE.Frustum();this.m0=new M4();this.m1=new M4();this.st={img:0,parts:0,ms:0};
  }
  async load(base,v){
    // unpacked beside the page where the browser can do that
    const r=this.W.r,old=u=>{const im=new Image();im.decoding='async';im.src=u;return im.decode().then(()=>im)},open=u=>typeof createImageBitmap==='undefined'?old(u):fetch(u).then(q=>{if(!q.ok)throw Error('no picture');return q.blob()}).then(b=>createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'})).catch(()=>old(u));
    const L=this.pic=(f,mip)=>{return open(base+f+v).then(im=>{const t=new THREE.Texture(im);t.flipY=false;t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=mip;t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.magFilter=THREE.LinearFilter;if(mip)t.anisotropy=4;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.needsUpdate=true;r.initTexture(t);im.close&&im.close();return t})};
    [this.tH,this.tG,this.c0,this.c1]=await Promise.all([L('bh.webp',true),L('bg.webp',false),L('bo.webp',true),L('bw.webp',true)]);const gl=this.gl;
    this.pw=prog(gl,WV,WF);this.pc=prog(gl,CV,CF);this.pb=prog(gl,BV,BF);this.va=new Map();this.v0=gl.createVertexArray();r.resetState();this.ready=true;return this}
  // the project in half-metre detail follows once something is on the screen
  async finer(){if(this.c2)return;try{this.c2=await this.pic('bp.webp',true);this.W.r.resetState();this.A.ver++;this.A.changed()}catch(e){}}
  raw(t){return this.W.r.properties.get(t).__webglTexture}
  // a net of a x b cells
  net(a,b){const k=a+'x'+b;let n=this.va.get(k);if(!n){const gl=this.gl,c=a+1,I=new Uint32Array(a*b*6);let q=0;for(let j=0;j<b;j++)for(let i=0;i<a;i++){const s=j*c+i;I[q++]=s;I[q++]=s+1;I[q++]=s+c;I[q++]=s+1;I[q++]=s+c+1;I[q++]=s+c}const v=gl.createVertexArray(),e=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);gl.bindVertexArray(null);n={v,n:q};this.va.set(k,n)}return n}
  /* cameras */
  snap(c){return {p:c.position.clone(),q:c.quaternion.clone(),P:c.projectionMatrix.elements.slice()}}
  same(a,c){const p=a.p,q=a.q,e=c.projectionMatrix.elements;return abs(p.x-c.position.x)+abs(p.y-c.position.y)+abs(p.z-c.position.z)<1e-5&&abs(q.x*c.quaternion.x+q.y*c.quaternion.y+q.z*c.quaternion.z+q.w*c.quaternion.w)>1-1e-12&&abs(a.P[0]-e[0])+abs(a.P[5]-e[5])+abs(a.P[8]-e[8])+abs(a.P[9]-e[9])<1e-7}
  // how far the camera is from the land it looks at, roughly
  dist(p){return max(45,(p.y-10)*1.8)}
  // how different two views are: 1 is far apart
  off(a,c){return 2*acos(min(1,abs(a.q.dot(c.quaternion))))+a.p.distanceTo(c.position)/this.dist(c.position)+abs(log(a.P[5]/c.projectionMatrix.elements[5]))}
  covers(f,c){
    const M=this.turned(c.quaternion,c.projectionMatrix.elements).slice(),E=this.m0.fromArray(f.P).multiply(this.m1.fromArray(f.V)).elements,o=c.position;
    for(const [x,y] of [[-1,-1],[0,-1],[1,-1],[-1,-.5],[1,-.5],[-1,0],[1,0],[-1,.5],[1,.5],[-1,1],[0,1],[1,1]]){const dx=M[0]*x+M[4]*y+M[8]+M[12],dy=M[1]*x+M[5]*y+M[9]+M[13],dz=M[2]*x+M[6]*y+M[10]+M[14],t=dy<-1e-6?min(1e5,(o.y-14)/-dy):1e5,X=o.x+dx*t,Y=o.y+dy*t,Z=o.z+dz*t,w=E[3]*X+E[7]*Y+E[11]*Z+E[15];if(w<=0)return false;const a=(E[0]*X+E[4]*Y+E[8]*Z+E[12])/w,b=(E[1]*X+E[5]*Y+E[9]*Z+E[13])/w;if(abs(a)>.93||abs(b)>.93)return false}return true}
  usable(f,c){return !!f&&this.off(f.c,c)<.75}
  track(c,dt){
    const l=this.l,p=c.position,q=c.quaternion;if(!l||dt>.3){this.l=this.snap(c);this.vel.set(0,0,0);this.om.set(0,0,0);this.speed=0;this.rest=0;return}
    if(this.same(l,c)){this.rest++;this.vel.set(0,0,0);this.om.set(0,0,0);this.speed=0;return}this.rest=0;
    const d=p.clone().sub(l.p),r=(this.q0||(this.q0=new Q4())).copy(l.q).invert().premultiply(q);if(r.w<0)r.set(-r.x,-r.y,-r.z,-r.w);const s=sqrt(max(0,1-r.w*r.w)),a=2*acos(min(1,r.w)),w=new V3(r.x,r.y,r.z).multiplyScalar(s>1e-7?a/s:2),D=this.dist(p);this.l=this.snap(c);
    if(d.length()/D+a>.35){this.vel.set(0,0,0);this.om.set(0,0,0);this.speed=1;return}      // a cut, not a movement
    const k=1-exp(-dt/.045);dt=max(dt,.004);this.vel.lerp(d.divideScalar(dt),k);this.om.lerp(w.divideScalar(dt),k);this.speed=this.vel.length()/D+this.om.length()}
  // where the camera will be in s seconds, if it goes on like this
  ahead(c,s){const a=this.snap(c);if(this.speed<1e-4)return a;a.p.addScaledVector(this.vel,s);const w=this.om,n=w.length()*s;if(n>1e-6){const h=n/2,k=Math.sin(h)/n*s;a.q.premultiply(new Q4(w.x*k,w.y*k,w.z*k,Math.cos(h))).normalize()}return a}
  // a little more than the screen shows, in whole pixels
  wide(q){const W=this.W,w0=floor(W.w*q),h0=floor(W.h*q),gx=round(min(26,W.w*.06)*q),gy=round(min(30,W.h*.05)*q);return {w0,h0,gx,gy,w:w0+2*gx,h:h0+2*gy}}
  lens(P,z){const a=P.slice(),x=z.w0/z.w,y=z.h0/z.h;for(const i of [0,4,8,12])a[i]*=x;for(const i of [1,5,9,13])a[i]*=y;return a}
  eye(a){return this.m0.compose(a.p,a.q,this.one1||(this.one1=new V3(1,1,1))).invert().elements.slice()}
  dir(V){return [-V[2],-V[6],-V[10]]}
  sees(P,V){this.m1.fromArray(P).multiply(this.m0.fromArray(V));this.fr.setFromProjectionMatrix(this.m1);return this.fr}
  /* ---- one picture ---- */
  // what the next picture is, or nothing if the present one is as good as it gets
  make(c,t,lead=0){
    const A=this.A,f=this.f,mv=this.rest<2;let q,most,a,rest=false,u=0,K=1;
    if(!mv){if(f&&f.best&&f.ver===A.ver&&this.same(f.c,c))return null;if(f&&f.best&&this.same(f.c,c)&&A.busy&&t-f.t<420)return null;rest=true;q=this.cr;most=A.max;a=this.snap(c)}
    else{const per=max(this.r0,1/62);K=this.usable(f,c)?cl(.06/(max(.02,this.speed)*per),3,22):3;u=this.U*K;q=this.mq;most=min(A.max,u/(1+KQ*q*q));a=this.ahead(c,min(.24,lead+1.4*(this.lm||per*(1+K))))}
    const V=this.eye(a);let z=this.wide(q);const pl=A.plan(a.p,a.P[5]*z.h0/2,this.sees(this.lens(a.P,z),V),most,rest);if(rest)this.nf=pl.n;
    if(mv&&pl.n){const b=cl(sqrt(max(0,(u/pl.n-1)/KQ)),this.mq,this.cr);if(b>q*1.08){q=b;z=this.wide(q)}}
    // while the view only drifts, the work is spread over the time there is: the device stays cool
    const j={c:a,V,P:this.lens(a.P,z),z,q,u:mv&&this.speed<.25&&this.usable(f,c)?max(this.lo*.5,pl.n*(1+KQ*q*q)/K):1e12,best:rest,ver:A.ver,n:pl.n,i:0,o:null,t,k:0,turn:A.turn&&A.bk===A.goal};A.sort(pl.r,this.dir(V),a.p,m=>{if(j.off){A.give(m.o);return}j.n=m.n;j.o=new Uint32Array(m.o);j.b=m.o;A.changed()});return j}
  // room for a picture beside the screen
  target(j){const gl=this.gl,b=this.b||this.pool.pop()||{},w=j.z.w,h=j.z.h;if(b.tex&&b.w>=w&&b.h>=h)return b;if(b.tex){gl.deleteTexture(b.tex);gl.deleteFramebuffer(b.fb);gl.deleteRenderbuffer(b.z)}const g=this.wide(this.cr);b.w=max(w,g.w);b.h=max(h,g.h);b.tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,b.tex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,b.w,b.h);
    for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);b.fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,b.tex,0);b.z=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,b.z);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,b.w,b.h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,b.z);return b}
  // sky and land, as the ground for the points
  under(q,P,V,fb){const gl=this.gl;this.A.sky(this.turned(q,P));gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.clear(gl.DEPTH_BUFFER_BIT);this.land(this.m0.fromArray(P).multiply(this.m1.fromArray(V)).elements.slice());gl.disable(gl.DEPTH_TEST);gl.depthMask(false);if(fb)gl.invalidateFramebuffer(gl.FRAMEBUFFER,[gl.DEPTH_ATTACHMENT])}
  kill(j){if(!j)return;j.off=true;if(j.b)this.A.give(j.b)}
  // the next part of the picture in the making
  work(c,t){
    const A=this.A,gl=this.gl;let j=this.job;const mv=this.rest<2;this.full=false;if(this.f&&this.f.turn&&t-this.f0<this.fd)return;
    if(j&&(j.best?mv&&this.off(j.c,c)>.05:!mv&&this.usable(this.f,c))){this.kill(j);this.kill(this.nx);j=this.nx=null}      // the hand has moved on, or has come to rest
    if(!j){j=this.nx;this.nx=null;if(!j)j=this.make(c,t)}this.job=j;if(!j||!j.o)return;
    const S=max(1500,floor(min(this.U,j.u)/(1+KQ*j.q*j.q))),m=min(S,j.n-j.i);if(!j.i)this.b=this.target(j);const b=this.b;
    this.plain();gl.bindFramebuffer(gl.FRAMEBUFFER,b.fb);gl.viewport(0,0,j.z.w,j.z.h);if(!j.i)this.under(j.c.q,j.P,j.V,true);
    if(m>0){A.bind(j.V,j.P,j.z.w,j.z.h);A.run(j.o,j.i,m);j.i+=m}j.k++;this.full=m>=S*.85&&j.u>=this.U;this.st.parts++;
    if(j.i>=j.n){
      // finished: it takes the place of the last one, softly
      if(this.o)this.pool.push(this.o.b);this.o=this.f;this.f=j;j.b_=j.b;j.b=b;A.give(j.b_);j.o=null;this.b=null;this.st.img++;this.st.ms=t-j.t;if(!j.best)this.lm=(this.lm||.1)*.6+.4*cl((t-j.t)/1000,.01,.35);j.t=t;this.f0=t;if(j.turn)A.turn=false;if(this.gone){this.gone=false;A.give(this.ord.o.buffer);this.ord=null}this.fd=j.turn?620:j.best?170:min(110,j.k*this.r0*800);this.job=null}
    // the way there is long: the next one is thought out while the last parts are drawn
    else if(mv&&!this.nx&&!j.best&&(j.n-j.i)<=S*1.6)this.nx=this.make(c,t,this.r0*1.5)}
  // direction of the view through every point of a picture
  turned(q,P){return this.m0.makeRotationFromQuaternion(q).multiply(this.m1.fromArray(P).invert()).elements}
  plain(){const gl=this.gl;gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.disable(gl.SCISSOR_TEST);gl.disable(gl.STENCIL_TEST);gl.disable(gl.POLYGON_OFFSET_FILL);gl.colorMask(true,true,true,true);gl.disable(gl.BLEND)}
  /* ---- the screen ---- */
  // everything that is drawn beside it. comes first, so that the screen is drawn in one go
  before(c,t,also=true){
    const dt=min(1,(t-this.t)/1000);this.t=t;const A=this.A;if(A.up.length&&A.attach(this.mob?1:2))this.W.r.resetState();if(!A.ready)return;this.track(c,dt);
    // a phone asks for finer squares only where the view stays for a while, not for every place it flies over
    if(t-(this.tw||0)>220&&(this.rest<2||this.wv!==A.ver)&&(!this.mob||also&&this.speed<.4)){this.tw=t;this.wv=A.ver;this.want(c)}if(!also)return;
    // everything in one go?
    const n=this.nf*(1+KQ*this.cr*this.cr),w=this.one_;this.one_=this.sync||(w?n<this.U*1.1:n<this.U*.8)&&!!this.f&&t>(this.sl||0)&&!A.turn;
    // back from everything in one go: the last order serves until there is a picture
    if(w&&!this.one_&&this.ord){this.gone=true;this.key=''}if(this.one_&&this.gone){this.gone=false}if(this.one_){this.direct(c);return}
    this.work(c,t);this.W.r.resetState()}
  // the imagined houses come or go: what is on the screen now is kept as a picture, so that one can turn into the other
  keepOld(c){const gl=this.gl,A=this.A;if(!this.one_||!this.ord||this.sync||this.gone)return;const z=this.wide(this.cr),q=this.snap(c),j={c:q,V:this.eye(q),P:this.lens(q.P,z),z,q:this.cr,best:false,ver:-1,n:this.ord.n,k:1,t:this.t};this.b=this.target(j);this.plain();gl.bindFramebuffer(gl.FRAMEBUFFER,this.b.fb);gl.viewport(0,0,z.w,z.h);this.under(q.q,j.P,j.V,true);A.bind(j.V,j.P,z.w,z.h);A.whole(this.ord);if(this.o)this.pool.push(this.o.b);this.o=this.f;this.f=j;j.b=this.b;this.b=null;this.f0=-1e9;this.fd=1;this.sl=this.t+1500;this.one_=false;A.give(this.ord.o.buffer);this.ord=null;this.key='';gl.bindVertexArray(null);this.W.r.resetState()}
  // asks for the squares this view deserves
  want(c){const e=c.projectionMatrix.elements;this.A.plan(c.position,e[5]*this.W.h*this.cr/2,this.sees(e,c.matrixWorldInverse.elements),this.A.max,true)}
  direct(c){const A=this.A,p=c.position,V=c.matrixWorldInverse.elements,P=c.projectionMatrix.elements,q=this.W.r.getPixelRatio();this.kill(this.job);this.kill(this.nx);this.job=this.nx=null;
    const k=A.ver+[...V,P[0],P[5],P[8],P[9]].map(v=>v.toFixed(5)).join();if(this.sent||k===this.key)return;this.key=k;const pl=A.plan(p,P[5]*this.W.h*q/2,this.sees(P,V),A.max,true);this.more=pl.more;this.nf=pl.n;this.sent=true;
    A.sort(pl.r,this.dir(V),p,m=>{this.sent=false;if(this.ord)A.give(this.ord.o.buffer);this.ord={o:new Uint32Array(m.o),n:m.n};this.fresh=true;A.changed()})}
  // what is on the screen at this moment
  compose(c,t){
    const gl=this.gl,cv=gl.canvas,w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);this.plain();const A=this.A;
    if((this.one_||this.gone)&&this.ord){this.under(c.quaternion,c.projectionMatrix.elements,c.matrixWorldInverse.elements);A.bind(c.matrixWorldInverse.elements,c.projectionMatrix.elements,w,h);A.whole(this.ord);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);this.fresh=false;this.fading=false;gl.bindVertexArray(null);this.W.r.resetState();return}
    const f=this.f,o=this.o,ok=this.usable(f,c),a=cl((t-this.f0)/this.fd,0,1);this.fading=a<1;
    if(ok&&a>=1&&this.same(f.c,c)){const u=this.pc.u;gl.useProgram(this.pc.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,f.b.tex);gl.uniform1i(u.uT,0);gl.uniform2f(u.uA,f.z.w0/w,f.z.h0/h);gl.uniform2f(u.uQ,f.z.gx,f.z.gy);gl.bindVertexArray(this.v0);gl.drawArrays(gl.TRIANGLES,0,3)}
    else{
      const E=this.m0.fromArray(c.projectionMatrix.elements).multiply(this.m1.fromArray(c.matrixWorldInverse.elements)).elements.slice(),ot=ok&&a<1&&this.usable(o,c),cv_=ot?this.covers(o,c):ok&&a>=1&&this.covers(f,c);if(!cv_)A.sky(this.turned(c.quaternion,c.projectionMatrix.elements));
      gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);if(!cv_)this.land(E);
      if(ot){gl.clear(gl.DEPTH_BUFFER_BIT);this.bend(o,E,1)}if(ok){gl.clear(gl.DEPTH_BUFFER_BIT);this.bend(f,E,ot||!o||a>=1?a:max(a,0))}gl.clear(gl.DEPTH_BUFFER_BIT)}
    gl.bindVertexArray(null);this.W.r.resetState()}
  heights(u,k){const gl=this.gl;for(const [n,t,i] of [['uH',this.tH,k],['uG',this.tG,k+1]]){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,this.raw(t));gl.uniform1i(u[n],i)}gl.uniform1f(u.uB,this.A.bk)}
  bend(f,E,k){
    const gl=this.gl,u=this.pw.u,z=f.z,a=max(24,round(this.W.w/(this.mob?7:9))),b=max(24,round(this.W.h/(this.mob?7:9))),n=this.net(a,b);gl.useProgram(this.pw.p);this.heights(u,1);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,f.b.tex);gl.uniform1i(u.uT,0);
    const p=f.c.p,d=this.dir(f.V);gl.uniformMatrix4fv(u.uI,false,this.turned(f.c.q,f.P));gl.uniformMatrix4fv(u.uVP,false,E);gl.uniform3f(u.uO,p.x,p.y,p.z);gl.uniform3f(u.uZ,d[0],d[1],d[2]);gl.uniform2i(u.uN,a,b);gl.uniform2f(u.uR,z.w/f.b.w,z.h/f.b.h);gl.uniform2f(u.uE,.45*z.gx/z.w,.45*z.gy/z.h);gl.uniform1f(u.uK,k);
    gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(n.v);gl.drawElements(gl.TRIANGLES,n.n,gl.UNSIGNED_INT,0);gl.disable(gl.BLEND)}
  land(E){const gl=this.gl,u=this.pb.u;gl.useProgram(this.pb.p);this.heights(u,2);gl.uniform1f(u.uF,this.c2?1:0);for(const [n,t,i] of [['uC0',this.c0,0],['uC1',this.c1,1],['uC2',this.c2||this.c0,4]]){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,this.raw(t));gl.uniform1i(u[n],i)}gl.uniformMatrix4fv(u.uVP,false,E);
    for(const [x,y,w,h,a,b,l] of [[-5120,-5120,10240,10240,96,96,-1],[-1100,-550,2200,1100,200,100,-1]]){const n=this.net(a,b);gl.uniform4f(u.uQ,x,y,w,h);gl.uniform2i(u.uN,a,b);gl.uniform1f(u.uL,l);gl.bindVertexArray(n.v);gl.drawElements(gl.TRIANGLES,n.n,gl.UNSIGNED_INT,0)}}
  // only the shape of what stands around a place, for things that are drawn into the scene
  shape(c,x,z,r=90){const gl=this.gl,u=this.pb.u,E=this.m0.fromArray(c.projectionMatrix.elements).multiply(this.m1.fromArray(c.matrixWorldInverse.elements)).elements,n=this.net(100,100);this.plain();gl.useProgram(this.pb.p);this.heights(u,2);gl.uniformMatrix4fv(u.uVP,false,E);gl.colorMask(false,false,false,false);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.uniform4f(u.uQ,x-r,z-r,2*r,2*r);gl.uniform2i(u.uN,100,100);gl.uniform1f(u.uL,0);gl.bindVertexArray(n.v);gl.drawElements(gl.TRIANGLES,n.n,gl.UNSIGNED_INT,0);gl.colorMask(true,true,true,true);gl.bindVertexArray(null);this.W.r.resetState()}
  // is there anything left to do, although nothing moves?
  get busy(){const A=this.A;if(!this.ready||!A.ready)return false;if(A.up.length)return true;if(this.one_)return !!this.sent||!!this.fresh||this.rest<2;return this.rest<2||!!this.job||this.fading||!this.f||!this.f.best||this.f.ver!==A.ver||!this.l||!this.same(this.f.c,this.W.cam)}
  // one picture right now in full sharpness, straight onto the screen: for pictures that are shared
  get settled(){return !this.sent&&!this.fresh&&!this.more&&!this.A.busy&&!this.A.up.length&&!!this.ord}
  /* ---- pace: as much work per refresh as this device does without missing one ---- */
  pace(s){
    const H=this.hs,C=this.hc,hard=this.full||this.one_,T=max(this.r0,1/62);if(s<=0||s>2.5||s>.3&&!document.hasFocus()){H.length=C.length=this.late=0;return}      // a window in the background says nothing about the device

    // far too slow three times in a row: less work at once, by as much as it was too slow
    if(hard&&s>T*2.2){if(++this.late>2){if(this.U<=this.lo*1.05){if(++this.dull>2)this.fewer()}else this.less(cl(T/s*1.2,.2,.8),s);H.length=C.length=this.late=0;return}}else this.late=0;
    H.push(s);C.push(hard);if(H.length<6)return;const m=H.slice().sort((a,b)=>a-b)[3],k=C.filter(Boolean).length;H.length=C.length=0;this.r0=cl(min(this.r0*1.004,m),1/125,1/28);
    if(m>T*1.28){this.good=this.even=0;
      // half the work and still the same rhythm: then it is the screen's own, as on a phone that saves power
      const w=this.was;if(w&&abs(m-w.m)<w.m*.07&&m<1/27&&this.U<w.U*.56){this.r0=m;this.U=w.U;this.was=null;this.hold=2;return}
      const low=this.U<=this.lo*1.05;if(k>=4&&!low)this.less(m>T*1.9?.6:.74,m);
      // slow with hardly any points to draw: the screen itself has too many pixels for this device
      if((k===0||low)&&++this.dull>(low?2:7))this.fewer()}
    else{this.dull=0;this.was=null;if(m<T*1.12){if(this.hold>0)this.hold--;else if(k>=4){if(++this.good>1){this.good=0;this.U=min(6e7,this.U*(this.met?1.08:1.35));this.keep()}}
      // nearly everything fits into one refresh: try it
      else if(!this.one_&&this.nf*(1+KQ*this.cr*this.cr)<this.U*3&&++this.even>7){this.even=0;this.U*=1.18}}}}
  fewer(){this.dull=0;if(this.cr<=1)return;this.cr=this.cr>1.5?1.5:this.cr>1.25?1.25:1;this.mq=min(this.mq,this.cr);this.W.sharp&&this.W.sharp(this.cr)}
  less(k,m){if(!this.was||abs(m-this.was.m)>this.was.m*.07)this.was={U:this.U,m};if(this.one_)this.U=min(this.U,this.nf*(1+KQ*this.cr*this.cr));this.U=max(this.lo,this.U*k);this.hold=this.mob?28:10;this.met=true;this.good=this.even=0;this.keep()}
  keep(){const n=performance.now();if(n-(this.kt||0)<4000)return;this.kt=n;try{localStorage.setItem('gl3_u',Math.round(this.U))}catch(e){}}
}
