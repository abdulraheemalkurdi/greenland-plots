// The place itself, as the drone saw it: several million soft points worked out from the footage. It can be turned and flown through freely.
// A light set of the whole land comes first. Squares of 64 m are then exchanged for a middle and, close to the camera, a fine version,
// as far as the screen can show the difference and the device can carry the points.
// The imagined houses are points as well, in the same three steps. While they stand, the points of the empty plots rest.
import {inflateSync} from 'fflate';
const {min,max,abs,sqrt,ceil,floor,tan,hypot}=Math,TW=2048;
/* unpacking and sorting run beside the page */
const WORK=()=>{
  let pos=null,F=null,Z=null;const K=new Uint32Array(65536);
  const inflate=async b=>{if(typeof DecompressionStream==='undefined')return null;const r=new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')));return new Uint8Array(await r.arrayBuffer())};
  // planes of bytes -> four whole numbers per point for the graphics card, and its place for sorting
  const open=(u,n,base,o,e,w)=>{const d=new Uint32Array(w*2048*4),P=i=>u.subarray(i*n,(i+1)*n),[x0,x1,y0,y1,z0,z1,s0,s1,s2,a0,b0,c0,ix,g,rg,bg,op]=Array.from({length:17},(_,i)=>P(i)),k=e/65535;let x=0,y=0,z=0,G=0,RG=0,BG=0;const un=v=>v&1?-(v+1>>1):v>>1;
    for(let i=0;i<n;i++){x=x+un(x0[i]|x1[i]<<8)&65535;y=y+un(y0[i]|y1[i]<<8)&65535;z=z+un(z0[i]|z1[i]<<8)&65535;G=G+un(g[i])&255;RG=RG+un(rg[i])&255;BG=BG+un(bg[i])&255;const j=ix[i],qa=a0[i]|(j>>2&1)<<8,qb=b0[i]|(j>>3&1)<<8,qc=c0[i]|(j>>4&1)<<8,q=4*i;
      d[q]=x|y<<16;d[q+1]=(z|s0[i]<<16|s1[i]<<23|(j&3)<<30)>>>0;d[q+2]=((RG+G&255)|G<<8|(BG+G&255)<<16|op[i]<<24|(qa&3)<<30)>>>0;d[q+3]=(qa>>2|qb<<7|qc<<16|s2[i]<<25)>>>0;const t=3*(base+i);pos[t]=o[0]+x*k;pos[t+1]=o[1]+y*k;pos[t+2]=o[2]+z*k}
    return d};
  onmessage=async ev=>{const m=ev.data;
    if(m.t==='init'){pos=new Float32Array(m.cap*3);F=new Float32Array(m.cap);Z=new Uint32Array(F.buffer)}
    else if(m.t==='get'){try{let b=m.b;if(!b){const r=await fetch(m.u);if(!r.ok)throw 0;b=await r.arrayBuffer()}const u=m.raw?new Uint8Array(b):await inflate(b);if(!u){postMessage({t:'help',k:m.k,b},[b]);return}postMessage({t:'here',k:m.k})
        ;self.held=self.held||new Map();self.held.set(m.k,u)}catch(e){postMessage({t:'bad',k:m.k})}}
    else if(m.t==='put'){const u=self.held.get(m.k);self.held.delete(m.k);if(!u)return;const d=open(u,m.n,m.base,m.o,m.e,m.rows);postMessage({t:'data',k:m.k,d},[d.buffer])}
    else if(m.t==='sort'){const {r,d,id,c:h}=m,[a,b,c]=d;let n=0;for(let q=0;q<r.length;q+=3)n+=Math.ceil(r[q+1]/r[q+2]);const o=m.buf&&m.buf.byteLength>=n*4?new Uint32Array(m.buf):new Uint32Array(n+(n>>3)+1024);
      // the leading bits of a distance as a number: fine steps close up, wider ones far away
      K.fill(0);let w=0;for(let q=0;q<r.length;q+=3){const e=r[q]+r[q+1],f=r[q+2];for(let i=r[q];i<e;i+=f)F[w++]=pos[3*i]*a+pos[3*i+1]*b+pos[3*i+2]*c-h}
      for(let i=0;i<n;i++){let k=(Z[i]>>>11)-520192;k=F[i]<=1||k<0?0:k>65535?65535:k;Z[i]=65535-k;K[65535-k]++}
      let s=0;for(let i=0;i<65536;i++){const q=K[i];K[i]=s;s+=q}w=0;for(let q=0;q<r.length;q+=3){const e=r[q]+r[q+1],f=r[q+2];for(let i=r[q];i<e;i+=f)o[K[Z[w++]]++]=i}
      postMessage({t:'order',id,n,o:o.buffer},[o.buffer])}};
};
const VS=`#version 300 es
precision highp float;precision highp int;precision highp usampler2D;precision highp sampler2D;
uniform usampler2D uD;uniform sampler2D uB;uniform mat4 uV,uP;uniform vec2 uF,uS;uniform float uEv;layout(location=0) in uint aI;out vec2 vq;out vec4 vc;
void main(){vec2 k=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1)*2.-1.);ivec2 t=ivec2(int(aI&2047u),int(aI>>11));uvec4 d=texelFetch(uD,t,0);vec4 b=texelFetch(uB,ivec2(0,t.y),0),g=texelFetch(uB,ivec2(1,t.y),0);
 vec3 p=b.xyz+vec3(float(d.x&65535u),float(d.x>>16),float(d.y&65535u))*b.w;vec4 c=uV*vec4(p,1.);gl_Position=vec4(0.,0.,2.,1.);if(c.z>-.8)return;vec4 q=uP*c;if(abs(q.x)>q.w*1.25||abs(q.y)>q.w*1.25)return;
 vec3 s=exp(${(-4.6).toFixed(3)}+vec3(float((d.y>>16)&127u),float((d.y>>23)&127u),float(d.w>>25))*${(9.1/127).toFixed(6)})*(1.+g.y);
 int j=int(d.y>>30);vec3 e=(vec3(float((d.z>>30)|((d.w&127u)<<2)),float((d.w>>7)&511u),float((d.w>>16)&511u))/511.*2.-1.)*.70710678;float m=sqrt(max(0.,1.-dot(e,e)));vec4 r=j==0?vec4(m,e):j==1?vec4(e.x,m,e.yz):j==2?vec4(e.xy,m,e.z):vec4(e,m);
 float x=r.x,y=r.y,z=r.z,w=r.w;mat3 R=mat3(1.-2.*(y*y+z*z),2.*(x*y+w*z),2.*(x*z-w*y),2.*(x*y-w*z),1.-2.*(x*x+z*z),2.*(y*z+w*x),2.*(x*z+w*y),2.*(y*z-w*x),1.-2.*(x*x+y*y)),M=mat3(uV)*R;M[0]*=s.x;M[1]*=s.y;M[2]*=s.z;
 float iz=-1./c.z;vec3 r2=vec3(M[0].z,M[1].z,M[2].z),B0=uF.x*iz*(vec3(M[0].x,M[1].x,M[2].x)+c.x*iz*r2),B1=uF.y*iz*(vec3(M[0].y,M[1].y,M[2].y)+c.y*iz*r2);
 float a=dot(B0,B0)+.22,f=dot(B0,B1),h=dot(B1,B1)+.22,o=.5*(a+h),u=sqrt(max(1e-9,.25*(a-h)*(a-h)+f*f)),l1=o+u,l2=max(.05,o-u);vec2 v=abs(f)<1e-5?(a>=h?vec2(1.,0.):vec2(0.,1.)):normalize(vec2(f,l1-a));
 vq=k*2.8284;vec2 px=k.x*min(sqrt(l1)*2.8284,900.)*v+k.y*min(sqrt(l2)*2.8284,900.)*vec2(-v.y,v.x);
 vc=vec4(float(d.z&255u),float((d.z>>8)&255u),float((d.z>>16)&255u),float((d.z>>24)&63u)*(255./63.)*g.x)/255.;gl_Position=vec4(q.xy/q.w+px/uS*2.,0.,1.);}`;
const FS=`#version 300 es
precision mediump float;in vec2 vq;in vec4 vc;out vec4 o;void main(){float r=dot(vq,vq);if(r>8.)discard;float a=vc.a*exp(-.5*r);o=vec4(vc.rgb*a,a);}`;
const SKV=`#version 300 es
precision highp float;uniform mat4 uI;out vec3 d;void main(){vec2 p=vec2(float(gl_VertexID==1)*4.-1.,float(gl_VertexID==2)*4.-1.);vec4 a=uI*vec4(p,1.,1.);d=a.xyz;gl_Position=vec4(p,1.,1.);}`;
const SKF=`#version 300 es
precision highp float;in vec3 d;out vec4 o;void main(){float e=normalize(d).y;vec3 c=mix(vec3(.880,.905,.925),vec3(.690,.775,.870),smoothstep(-.01,.50,e));o=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/255.,1.);}`;
export class Splats{
  constructor(W,{mob=false,changed}){this.W=W;this.mob=mob;this.changed=changed;this.gl=W.r.getContext();this.ready=false;this.busy=0;this.up=[];this.id=0;this.sent=null;this.n=0;this.buf=[];this.tick=0;this.max=mob?260000:3000000;this.r1=mob?1.6:.95;this.r2=mob?4.2:2.7;this.thin=[1,1];this.full=0;this.key='';this.bk=0;this.goal=0;this.ids=[];this.hid=null;
    const u=URL.createObjectURL(new Blob(['('+WORK.toString()+')()'],{type:'text/javascript'}));this.wk=new Worker(u);this.wk.onmessage=e=>this.msg(e.data)}
  // the whole land first
  async load(base,v,step=()=>{}){
    this.base=base;const J=this.J=await fetch(base+'gs.json'+v).then(r=>{if(!r.ok)throw Error('no scene');return r.json()});this.v='?v='+J.v;const rows=this.rows=min(this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE),this.mob?1216:2432),gl=this.gl;this.cap=rows*TW;this.wk.postMessage({t:'init',cap:this.cap});
    this.fr=[[0,rows]];this.T=new Map();this.M=new Map();this.H=new Map();this.N=new Map();this.A=(this.mob&&J.z||J.a).map((a,i)=>({k:'a'+i,f:a.f,n:a.n,o:a.o,e:a.e,wide:!!a.s,t:a.t&&a.t.map(q=>({k:q[0],s:q[1],n:q[2],g:q[5],...this.sq(q[0],q[3],q[4],a.s?a:J)}))}));
    for(const [L,c,K] of [[J.d,'s',this.T],[J.m||[],'m',this.M]])for(const [k,n,y0,y1,g] of L)K.set(k,{k:c+k,q:k,f:c+k,n,g,...this.sq(k,y0,y1,J),o:[J.x0+k.split('_')[0]*J.s,y0,J.z0+k.split('_')[1]*J.s],e:J.s,st:0,use:0});
    if(J.b){this.hb={k:'b',f:J.b.f,n:J.b.n,o:J.b.o,e:J.b.e,st:0,h:1};for(const [id,n,o,e,cs,cn,y1,mn] of J.b.t){const q={q:id,id,o,e,cs,cn,x:o[0]+e/2,z:o[2]+e/2,y:(o[1]+y1)/2,hx:e/2,hy:(y1-o[1])/2,m:3,st:0,use:0,h:1};this.H.set(id,{...q,k:'h'+id,f:'h'+id,n});if(mn)this.N.set(id,{...q,k:'n'+id,f:'n'+id,n:mn})}}
    // a square of the coarse set gives way to the same square of the fine one
    this.build();let n=0;await Promise.all(this.A.map(a=>this.get(a).then(()=>step(++n/this.A.length))));this.ready=true;this.W.r.resetState();return this;
  }
  sq(k,y0,y1,J){const [i,j]=k.split('_').map(Number);return {x:J.x0+(i+.5)*J.s,y:(y0+y1)/2,z:J.z0+(j+.5)*J.s,hx:J.s/2,hy:(y1-y0)/2,m:J.s>99?40:3}}
  build(){const gl=this.gl,sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},pg=(a,b)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,a));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,b));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p};
    const p=this.pg=pg(VS,FS);this.L={};for(const k of ['uD','uB','uV','uP','uF','uS','uEv'])this.L[k]=gl.getUniformLocation(p,k);this.sk=pg(SKV,SKF);this.sI=gl.getUniformLocation(this.sk,'uI');
    const tx=(w,h,f,F,T)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,f,w,h);for(const q of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,q,gl.NEAREST);for(const q of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);return t};
    this.tD=tx(TW,this.rows,gl.RGBA32UI);this.tB=tx(2,this.rows,gl.RGBA32F);this.va=gl.createVertexArray();this.vb=gl.createBuffer();gl.bindVertexArray(this.va);gl.bindBuffer(gl.ARRAY_BUFFER,this.vb);this.vbn=0;gl.enableVertexAttribArray(0);gl.vertexAttribIPointer(0,1,gl.UNSIGNED_INT,0,0);gl.vertexAttribDivisor(0,1);gl.bindVertexArray(null);this.ve=gl.createVertexArray();this.W.r.resetState()}
  /* room on the graphics card, in rows */
  room(h){for(let i=0;i<this.fr.length;i++){const f=this.fr[i];if(f[1]>=h){const r=f[0];f[0]+=h;f[1]-=h;if(!f[1])this.fr.splice(i,1);return r}}return -1}
  free(r,h){this.fr.push([r,h]);this.fr.sort((a,b)=>a[0]-b[0]);for(let i=0;i<this.fr.length-1;)if(this.fr[i][0]+this.fr[i][1]===this.fr[i+1][0]){this.fr[i][1]+=this.fr[i+1][1];this.fr.splice(i+1,1)}else i++}
  drop(o){this.free(o.r,o.h_);o.st=0;this.full-=o.n}
  find(k){const c=k[0];return c==='b'?this.hb:c==='a'?this.A[+k.slice(1)]:({h:this.H,n:this.N,m:this.M,s:this.T})[c].get(k.slice(1))}
  *all(){yield*this.T.values();yield*this.M.values();yield*this.H.values();yield*this.N.values()}
  get(o){if(o.p)return o.p;o.st=1;this.busy++;o.p=new Promise((a,b)=>{o.ok=a;o.no=b});this.wk.postMessage({t:'get',k:o.k,u:new URL(this.base+o.f+'.s'+this.v,location.href).href});return o.p}
  msg(m){
    if(m.t==='help'){let b;try{b=inflateSync(new Uint8Array(m.b))}catch(e){return this.msg({t:'bad',k:m.k})}const u=b.slice();this.wk.postMessage({t:'get',k:m.k,b:u.buffer,raw:true},[u.buffer]);return}
    if(m.t==='bad'){const o=this.find(m.k);this.busy--;o.st=0;o.p=null;o.bad=(o.bad||0)+1;o.no(Error('scene part'));return}
    if(m.t==='here'){const o=this.find(m.k),h=ceil(o.n/TW);let r=this.room(h);while(r<0){const old=[...this.all()].filter(q=>q.st===2&&q.use<this.tick-2).sort((a,b)=>a.use-b.use)[0];if(!old)break;this.drop(old);r=this.room(h)}if(r<0){this.wk.postMessage({t:'put',k:m.k,n:0,base:0,o:[0,0,0],e:1,rows:0});o.none=true;return}o.r=r;o.h_=h;o.b=r*TW;this.wk.postMessage({t:'put',k:m.k,n:o.n,base:o.b,o:o.o,e:o.e,rows:h});return}
    if(m.t==='data'){const o=this.find(m.k);this.busy--;if(o.none){o.none=false;o.st=0;o.p=null;o.rest=this.tick+240;o.ok();return}this.up.push([o,m.d]);this.changed();if(o.k[0]==='a')this.attach(9);return}
    if(m.t==='order'){this.ord={o:m.o,n:m.n,sent:this.sent};this.sent=null;this.changed()}
  }
  attach(k=1){const gl=this.gl;let ok=false;while(k--&&this.up.length){const [o,d]=this.up.shift();gl.activeTexture(gl.TEXTURE0);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.bindTexture(gl.TEXTURE_2D,this.tD);gl.texSubImage2D(gl.TEXTURE_2D,0,0,o.r,TW,o.h_,gl.RGBA_INTEGER,gl.UNSIGNED_INT,d);
      const b=new Float32Array(o.h_*8);for(let i=0;i<o.h_;i++){b.set([o.o[0],o.o[1],o.o[2],o.e/65535,o.h?this.op():1,o.k[0]==='a'?[0,0,.30,.50][this.thin[+o.k[1]]]:0,0,0],8*i)}gl.bindTexture(gl.TEXTURE_2D,this.tB);gl.texSubImage2D(gl.TEXTURE_2D,0,0,o.r,2,o.h_,gl.RGBA,gl.FLOAT,b);o.st=2;o.p=null;o.use=this.tick;this.full+=o.n;o.ok();ok=true;this.key='';this.W.r.resetState()}return ok}
  // what this camera needs. fr: view frustum
  update(p,px,fr){
    if(!this.ready)return false;const ok=this.attach(this.mob?1:2);this.tick++;const vis=o=>{for(const f of fr.planes){const n=f.normal;if(n.x*o.x+n.y*o.y+n.z*o.z+f.constant<-((abs(n.x)+abs(n.z))*(o.hx+o.m)+abs(n.y)*(o.hy+o.m)))return false}return true},far=o=>hypot(max(0,abs(p.x-o.x)-o.hx),max(0,abs(p.z-o.z)-o.hx),p.y-o.y);
    const L=[],S=this.bk>0||this.goal?this.ids.map(k=>this.H.get(k)).filter(o=>o&&vis(o)):[];for(const o of this.T.values())if(vis(o)){o.d=far(o);L.push(o)}for(const o of S){o.d=far(o)*.8;L.push(o)}L.sort((a,b)=>a.d-b.d);
    // every square in the version that suits its size on screen, the nearest first, as long as the device can carry them. until it is here, the best that is
    let sum=0;const R=[],take=new Map(),hid=this.hid;this.pend=this.up.length;const ask=o=>{if(o.st===0&&(o.bad||0)<3&&!(o.rest>this.tick)&&this.busy<(this.mob?3:6))this.get(o).catch(()=>{});if(o.st===1)this.pend++};
    for(const o of L){const m=(o.h?this.N:this.M).get(o.q),r=px/max(1,o.d),w=r>this.r2&&sum+o.n<=this.max?o:m&&r>this.r1&&sum+m.n<=this.max?m:null;if(!w)continue;sum+=w.n;w.use=this.tick;ask(w);const u=w.st===2?w:o.st===2?o:m&&m.st===2?m:null;if(u){u.use=this.tick;take.set((o.h?'h':'')+o.q,u)}}
    if(this.goal&&this.hb&&this.hb.st===0&&(this.hb.bad||0)<3)this.get(this.hb).catch(()=>{});
    const add=(s,n,f=1)=>{const l=R.length;if(!n)return;if(l&&R[l-1]===f&&R[l-3]+R[l-2]===s)R[l-2]+=n;else R.push(s,n,f)},part=(b,n,g,f)=>{if(!g||!hid){add(b,n,f);return}let m=n;for(const q of g)m-=q[2];add(b,m,f);for(const q of g)if(!hid.has(q[0]))add(b+q[1],q[2],f)};
    for(const a of this.A){const f=this.thin[+a.k[1]];if(a.st!==2)continue;if(!a.t){add(a.b,a.n,f);continue}for(const q of a.t)if((a.wide||!take.has(q.k))&&vis(q))part(a.b+q.s,q.n,q.g,f)}
    for(const [k,o] of take)if(k[0]!=='h')part(o.b,o.n,o.g);
    if(this.bk>0)for(const o of S){const u=take.get('h'+o.q);if(u)add(u.b,u.n);else if(this.hb.st===2)add(this.hb.b+o.cs,o.cn)}
    this.R=R;const c=this.W.cam,e=c.matrixWorldInverse.elements,d=[-e[2],-e[6],-e[10]],h=d[0]*p.x+d[1]*p.y+d[2]*p.z;let q=R.length;for(let i=0;i<R.length;i++)q=(q*31+R[i])|0;const key=d.map(v=>v.toFixed(3)).join()+[p.x,p.y,p.z].map(v=>v.toFixed(p.y<200?1:0)).join()+q;
    if(key!==this.key&&!this.sent){this.key=key;this.sent=key;const b=this.buf.pop();this.wk.postMessage({t:'sort',id:++this.id,r:R,d,c:h,buf:b},b?[b]:[])}
    return ok||this.ord||key!==this.key}
  /* the houses that stand there once built: they come up out of nothing in a second, all together */
  op(){const k=this.bk;return k*k*(3-2*k)}
  show(ids,quick){if(!this.H||!this.H.size)return;if(ids.length)this.ids=ids;this.goal=ids.length?1:0;this.now=!!quick;this.key='';this.changed()}
  step(dt){
    if(this.bk===this.goal)return false;const hb=this.hb;if(this.goal&&hb.st!==2){if((hb.bad||0)>2)this.goal=0;return false}      // wait until there is something to show
    this.bk=this.now?this.goal:this.goal?min(1,this.bk+dt/1.15):max(0,this.bk-dt/.6);if(this.bk>.55&&!this.hid||this.bk<=.55&&this.hid){this.hid=this.bk>.55?new Set(this.ids):null;this.key=''}
    const gl=this.gl,v=this.op();gl.activeTexture(gl.TEXTURE0);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.bindTexture(gl.TEXTURE_2D,this.tB);for(const o of [hb,...this.H.values(),...this.N.values()])if(o.st===2){const a=new Float32Array(o.h_*4);for(let i=0;i<a.length;i+=4)a[i]=v;gl.texSubImage2D(gl.TEXTURE_2D,0,1,o.r,1,o.h_,gl.RGBA,gl.FLOAT,a)}this.W.r.resetState();if(this.bk===0)this.key='';return true}
  get waiting(){return !!this.sent||!!this.ord||this.up.length>0||this.goal&&this.hb.st===1}
  draw(c,w,h){
    const gl=this.gl;if(!this.ready)return false;gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.disable(gl.SCISSOR_TEST);gl.disable(gl.STENCIL_TEST);gl.colorMask(true,true,true,true);gl.disable(gl.BLEND);
    const m=this.mI||(this.mI=c.projectionMatrixInverse.clone());m.copy(c.matrixWorld);m.elements[12]=m.elements[13]=m.elements[14]=0;m.multiply(c.projectionMatrixInverse);gl.useProgram(this.sk);gl.uniformMatrix4fv(this.sI,false,m.elements);gl.bindVertexArray(this.ve);gl.drawArrays(gl.TRIANGLES,0,3);
    if(this.ord){const o=this.ord;this.ord=null;gl.bindBuffer(gl.ARRAY_BUFFER,this.vb);const a=new Uint32Array(o.o,0,o.n);if(o.n>this.vbn){this.vbn=o.n+(o.n>>3);gl.bufferData(gl.ARRAY_BUFFER,this.vbn*4,gl.DYNAMIC_DRAW)}gl.bufferSubData(gl.ARRAY_BUFFER,0,a);this.n=o.n;if(this.buf.length<2)this.buf.push(o.o)}
    if(this.n){gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(this.pg);const L=this.L,P=c.projectionMatrix.elements;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.tD);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.tB);gl.uniform1i(L.uD,0);gl.uniform1i(L.uB,1);gl.uniformMatrix4fv(L.uV,false,c.matrixWorldInverse.elements);gl.uniformMatrix4fv(L.uP,false,P);gl.uniform2f(L.uF,P[0]*w/2,P[5]*h/2);gl.uniform2f(L.uS,w,h);gl.bindVertexArray(this.va);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,this.n)}
    gl.bindVertexArray(null);gl.depthMask(true);this.W.r.resetState();return true}
}
