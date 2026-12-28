// The place itself, as the drone saw it: several million soft points worked out from the footage. It can be turned and flown through freely.
// Every device first gets one very light set of the whole land. Squares of 64 m are then exchanged for a middle and, close to the camera, a fine version,
// as far as the screen can show the difference and the device can carry the points. view.js decides when they are drawn and how many at a time.
// The imagined houses are points as well, in three steps of their own. While they stand, the points of the empty plots rest.
import {inflateSync} from 'fflate';
const {min,max,abs,ceil,hypot}=Math,TW=2048;
/* two helpers beside the page, made from one text: one unpacks, one sorts, so that neither has to wait for the other */
const WORK=()=>{
  let pos=null,F=null,Z=null,port=null;const K=new Uint32Array(65536),held=new Map();
  const inflate=async b=>{if(typeof DecompressionStream==='undefined')return null;const r=new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')));return new Uint8Array(await r.arrayBuffer())};
  // planes of bytes -> four whole numbers per point for the graphics card, and its place for sorting
  const open=(u,n,o,e,w)=>{const d=new Uint32Array(w*2048*4),p=new Float32Array(n*3),P=i=>u.subarray(i*n,(i+1)*n),[x0,x1,y0,y1,z0,z1,s0,s1,s2,a0,b0,c0,ix,g,rg,bg,op]=Array.from({length:17},(_,i)=>P(i)),k=e/65535;let x=0,y=0,z=0,G=0,RG=0,BG=0;const un=v=>v&1?-(v+1>>1):v>>1;
    for(let i=0;i<n;i++){x=x+un(x0[i]|x1[i]<<8)&65535;y=y+un(y0[i]|y1[i]<<8)&65535;z=z+un(z0[i]|z1[i]<<8)&65535;G=G+un(g[i])&255;RG=RG+un(rg[i])&255;BG=BG+un(bg[i])&255;const j=ix[i],qa=a0[i]|(j>>2&1)<<8,qb=b0[i]|(j>>3&1)<<8,qc=c0[i]|(j>>4&1)<<8,q=4*i,t=3*i;
      d[q]=x|y<<16;d[q+1]=(z|s0[i]<<16|s1[i]<<23|(j&3)<<30)>>>0;d[q+2]=((RG+G&255)|G<<8|(BG+G&255)<<16|op[i]<<24|(qa&3)<<30)>>>0;d[q+3]=(qa>>2|qb<<7|qc<<16|s2[i]<<25)>>>0;p[t]=o[0]+x*k;p[t+1]=o[1]+y*k;p[t+2]=o[2]+z*k}
    return {d,p}};
  onmessage=async ev=>{const m=ev.data;
    if(m.t==='init'){port=ev.ports[0];if(m.cap){pos=new Float32Array(m.cap*3);F=new Float32Array(m.cap);Z=new Uint32Array(F.buffer);port.onmessage=e=>{const q=e.data;pos.set(q.p,q.b*3);postMessage({t:'pos',k:q.k})}}}
    else if(m.t==='get'){try{let b=m.b;if(!b){const r=await fetch(m.u);if(!r.ok)throw 0;b=await r.arrayBuffer()}const u=m.raw?new Uint8Array(b):await inflate(b);if(!u){postMessage({t:'help',k:m.k,b},[b]);return}held.set(m.k,u);postMessage({t:'here',k:m.k})}catch(e){postMessage({t:'bad',k:m.k})}}
    else if(m.t==='put'){const u=held.get(m.k);held.delete(m.k);if(!u||!m.n)return;const r=open(u,m.n,m.o,m.e,m.rows);port.postMessage({k:m.k,b:m.base,p:r.p},[r.p.buffer]);postMessage({t:'data',k:m.k,d:r.d},[r.d.buffer])}
    else if(m.t==='sort'){const {r,d,id,c:h}=m,[a,b,c]=d;let n=0;for(let q=0;q<r.length;q+=2)n+=r[q+1];const o=m.buf&&m.buf.byteLength>=n*4?new Uint32Array(m.buf):new Uint32Array(n+(n>>3)+1024);
      // the leading bits of a distance as a number: fine steps close up, wider ones far away
      K.fill(0);let w=0;for(let q=0;q<r.length;q+=2){const e=3*(r[q]+r[q+1]);for(let i=3*r[q];i<e;i+=3)F[w++]=pos[i]*a+pos[i+1]*b+pos[i+2]*c-h}
      for(let i=0;i<n;i++){let k=(Z[i]>>>11)-520192;k=F[i]<=1||k<0?0:k>65535?65535:k;Z[i]=65535-k;K[65535-k]++}
      let s=0;for(let i=0;i<65536;i++){const q=K[i];K[i]=s;s+=q}w=0;for(let q=0;q<r.length;q+=2){const e=r[q]+r[q+1];for(let i=r[q];i<e;i++)o[K[Z[w++]]++]=i}
      postMessage({t:'order',id,n,o:o.buffer},[o.buffer])}};
};
// a point is a small soft disc. it is drawn only as wide as it can be seen
const VS=`#version 300 es
precision highp float;precision highp int;precision highp usampler2D;precision highp sampler2D;
uniform usampler2D uD;uniform sampler2D uB;uniform mat4 uV,uP;uniform vec2 uF,uS;layout(location=0) in uint aI;out vec2 vq;flat out mediump vec4 vc;
void main(){vec2 k=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1)*2.-1.);ivec2 t=ivec2(int(aI&2047u),int(aI>>11));uvec4 d=texelFetch(uD,t,0);vec4 b=texelFetch(uB,ivec2(0,t.y),0);gl_Position=vec4(0.,0.,2.,1.);
 float al=float((d.z>>24)&63u)/63.*texelFetch(uB,ivec2(1,t.y),0).x;if(al<.012)return;
 vec3 p=b.xyz+vec3(float(d.x&65535u),float(d.x>>16),float(d.y&65535u))*b.w;vec4 c=uV*vec4(p,1.);if(c.z>-.8)return;vec4 q=uP*c;if(abs(q.x)>q.w*1.2||abs(q.y)>q.w*1.2)return;
 vec3 s=exp(${(-4.6).toFixed(3)}+vec3(float((d.y>>16)&127u),float((d.y>>23)&127u),float(d.w>>25))*${(9.1/127).toFixed(6)});
 int j=int(d.y>>30);vec3 e=(vec3(float((d.z>>30)|((d.w&127u)<<2)),float((d.w>>7)&511u),float((d.w>>16)&511u))/511.*2.-1.)*.70710678;float m=sqrt(max(0.,1.-dot(e,e)));vec4 r=j==0?vec4(m,e):j==1?vec4(e.x,m,e.yz):j==2?vec4(e.xy,m,e.z):vec4(e,m);
 float x=r.x,y=r.y,z=r.z,w=r.w;mat3 R=mat3(1.-2.*(y*y+z*z),2.*(x*y+w*z),2.*(x*z-w*y),2.*(x*y-w*z),1.-2.*(x*x+z*z),2.*(y*z+w*x),2.*(x*z+w*y),2.*(y*z-w*x),1.-2.*(x*x+y*y)),M=mat3(uV)*R;M[0]*=s.x;M[1]*=s.y;M[2]*=s.z;
 float iz=-1./c.z;vec3 r2=vec3(M[0].z,M[1].z,M[2].z),B0=uF.x*iz*(vec3(M[0].x,M[1].x,M[2].x)+c.x*iz*r2),B1=uF.y*iz*(vec3(M[0].y,M[1].y,M[2].y)+c.y*iz*r2);
 float a=dot(B0,B0)+.22,f=dot(B0,B1),h=dot(B1,B1)+.22,o=.5*(a+h),u=sqrt(max(1e-9,.25*(a-h)*(a-h)+f*f)),l1=o+u,l2=max(.05,o-u);vec2 v=abs(f)<1e-5?(a>=h?vec2(1.,0.):vec2(0.,1.)):normalize(vec2(f,l1-a));
 float g=sqrt(min(8.,2.*log(al*170.)));vq=k*g;vec2 px=k.x*min(sqrt(l1)*g,900.)*v+k.y*min(sqrt(l2)*g,900.)*vec2(-v.y,v.x);
 vc=vec4(vec3(float(d.z&255u),float((d.z>>8)&255u),float((d.z>>16)&255u))/255.,al);gl_Position=vec4(q.xy/q.w+px/uS*2.,0.,1.);}`;
const FS=`#version 300 es
precision mediump float;in vec2 vq;flat in vec4 vc;out vec4 o;void main(){float a=vc.a*exp(-.5*dot(vq,vq));o=vec4(vc.rgb*a,a);}`;
const SKV=`#version 300 es
precision highp float;uniform mat4 uI;out vec3 d;void main(){vec2 p=vec2(float(gl_VertexID==1)*4.-1.,float(gl_VertexID==2)*4.-1.);vec4 a=uI*vec4(p,1.,1.);d=a.xyz;gl_Position=vec4(p,1.,1.);}`;
const SKF=`#version 300 es
precision highp float;in vec3 d;out vec4 o;void main(){float e=normalize(d).y;vec3 c=mix(vec3(.880,.905,.925),vec3(.690,.775,.870),smoothstep(-.01,.50,e));o=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/255.,1.);}`;
export const prog=(gl,a,b)=>{const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram(),x=sh(gl.VERTEX_SHADER,a),y=sh(gl.FRAGMENT_SHADER,b);gl.attachShader(p,x);gl.attachShader(p,y);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error((gl.getShaderInfoLog(x)||'')+(gl.getShaderInfoLog(y)||'')+gl.getProgramInfoLog(p));const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return {p,u}};
export class Splats{
  constructor(W,{mob=false,changed}){
    this.W=W;this.mob=mob;this.changed=changed;this.gl=W.r.getContext();this.ready=false;this.busy=0;this.up=[];this.tick=0;this.ver=0;
    this.max=mob?620000:3000000;this.r1=mob?2.5:1.15;this.r2=mob?3.4:2.8;                                    // most points of one picture; from how many pixels per metre on a square is worth its middle and its fine version
    this.full=0;this.buf=[];this.cb=new Map();this.id=0;this.bk=0;this.goal=0;this.ids=[];this.hid=null;
    const s=URL.createObjectURL(new Blob(['('+WORK.toString()+')()'],{type:'text/javascript'}));this.wu=new Worker(s);this.ws=new Worker(s);this.wu.onmessage=this.ws.onmessage=e=>this.msg(e.data)}
  async load(base,v,step=()=>{}){
    this.base=base;let got;this.known=new Promise(r=>{got=r});const J=this.J=await fetch(base+'gs.json'+v).then(r=>{if(!r.ok)throw Error('no scene');return r.json()});this.v='?v='+J.v;const gl=this.gl,rows=this.rows=min(gl.getParameter(gl.MAX_TEXTURE_SIZE),this.mob?800:2432),ch=new MessageChannel();
    this.wu.postMessage({t:'init'},[ch.port1]);this.ws.postMessage({t:'init',cap:rows*TW},[ch.port2]);this.fr=[[0,rows]];
    // the whole land, very light: a run of points for every square. the country around it as well, and for computers a richer version of the country
    const set=(a,k)=>({k,f:a.f,n:a.n,o:a.o,e:a.e,st:0,use:1e9,t:a.t.map(q=>({k:q[0],s:q[1],n:q[2],g:q[5],...this.box(q[0],q[3],q[4],a.s?a:J)}))});
    this.Z=J.z.map((a,i)=>set(a,'z'+i));this.C=!this.mob&&J.a&&J.a[1]?set(J.a[1],'c0'):null;
    this.M=new Map();this.T=new Map();this.H=new Map();this.N=new Map();for(const [L,c,K] of [[J.d,'s',this.T],[J.m,'m',this.M]])for(const [k,n,y0,y1,g] of L)if(!/_9\d\d$/.test(k))K.set(k,{k:c+k,q:k,f:c+k,n,g,...this.box(k,y0,y1,J),o:[J.x0+k.split('_')[0]*J.s,y0,J.z0+k.split('_')[1]*J.s],e:J.s,st:0,use:0});
    if(J.b){this.hb={k:'b',f:J.b.f,n:J.b.n,o:J.b.o,e:J.b.e,st:0,use:1e9,h:1};for(const [id,n,o,e,cs,cn,y1,mn] of J.b.t){const q={q:id,id,o,e,cs,cn,x:o[0]+e/2,z:o[2]+e/2,y:(o[1]+y1)/2,hx:e/2,hy:(y1-o[1])/2,m:3,st:0,use:0,h:1};this.H.set(id,{...q,k:'h'+id,f:'h'+id,n});if(mn)this.N.set(id,{...q,k:'n'+id,f:'n'+id,n:mn})}}
    this.build();got();let n=0;await Promise.all(this.Z.map(a=>this.get(a).then(()=>step(++n/this.Z.length))));this.ready=true;this.ver++;if(this.C)setTimeout(()=>this.get(this.C).catch(()=>{}),2500);return this;
  }
  // squares before the first row carry a name like 5_999
  box(k,y0,y1,J){let [i,j]=k.split('_').map(Number);if(j>900){i++;j-=1000}return {x:J.x0+(i+.5)*J.s,y:(y0+y1)/2,z:J.z0+(j+.5)*J.s,hx:J.s/2,hy:(y1-y0)/2,m:J.s>99?40:5}}
  build(){const gl=this.gl;this.P=prog(gl,VS,FS);this.S=prog(gl,SKV,SKF);
    const tx=(w,h,f)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,f,w,h);for(const q of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,q,gl.NEAREST);for(const q of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);return t};
    this.tD=tx(TW,this.rows,gl.RGBA32UI);this.tB=tx(2,this.rows,gl.RGBA32F);
    // small buffers for the parts of a picture, taken in turns, and one for a whole order
    this.vs=Array.from({length:4},()=>{const a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(0);gl.vertexAttribIPointer(0,1,gl.UNSIGNED_INT,0,0);gl.vertexAttribDivisor(0,1);gl.bindVertexArray(null);return {a,b,n:0}});this.vi=0;this.ve=gl.createVertexArray();this.W.r.resetState()}
  /* room on the graphics card, in rows */
  room(h){for(let i=0;i<this.fr.length;i++){const f=this.fr[i];if(f[1]>=h){const r=f[0];f[0]+=h;f[1]-=h;if(!f[1])this.fr.splice(i,1);return r}}return -1}
  free(r,h){this.fr.push([r,h]);this.fr.sort((a,b)=>a[0]-b[0]);for(let i=0;i<this.fr.length-1;)if(this.fr[i][0]+this.fr[i][1]===this.fr[i+1][0]){this.fr[i][1]+=this.fr[i+1][1];this.fr.splice(i+1,1)}else i++}
  drop(o){this.free(o.r,o.h_);o.st=0;this.full-=o.n}
  find(k){const c=k[0];return c==='b'?this.hb:c==='c'?this.C:c==='z'?this.Z[+k.slice(1)]:({h:this.H,n:this.N,m:this.M,s:this.T})[c].get(k.slice(1))}
  *all(){yield*this.T.values();yield*this.M.values();yield*this.H.values();yield*this.N.values()}
  get(o){if(o.p)return o.p;o.st=1;this.busy++;o.p=new Promise((a,b)=>{o.ok=a;o.no=b});this.wu.postMessage({t:'get',k:o.k,u:new URL(this.base+o.f+'.s'+this.v,location.href).href});return o.p}
  msg(m){
    if(m.t==='order'){const f=this.cb.get(m.id);this.cb.delete(m.id);if(f)f(m);return}
    if(m.t==='help'){let b;try{b=inflateSync(new Uint8Array(m.b))}catch(e){return this.msg({t:'bad',k:m.k})}const u=b.slice();this.wu.postMessage({t:'get',k:m.k,b:u.buffer,raw:true},[u.buffer]);return}
    const o=this.find(m.k);
    if(m.t==='bad'){this.busy--;o.st=0;o.p=null;o.bad=(o.bad||0)+1;o.no(Error('scene part'));return}
    if(m.t==='here'){const h=ceil(o.n/TW);let r=this.room(h);
      // no room: what was not needed for the longest time goes. never what the picture in the making still needs
      while(r<0){const old=[...this.all()].filter(q=>q.st===2&&q.use<this.tick-6).sort((a,b)=>a.use-b.use)[0];if(!old)break;this.drop(old);r=this.room(h)}
      if(r<0){this.busy--;this.wu.postMessage({t:'put',k:m.k,n:0});o.st=0;o.p=null;o.rest=this.tick+90;o.ok();return}o.r=r;o.h_=h;o.b=r*TW;o.w=2;this.wu.postMessage({t:'put',k:m.k,n:o.n,base:o.b,o:o.o,e:o.e,rows:h});return}
    if(m.t==='data'){this.up.push([o,m.d]);this.changed();return}
    if(m.t==='pos'){this.done(o)}
  }
  done(o){if(--o.w)return;this.busy--;o.st=2;o.p=null;if(o.use<1e9)o.use=this.tick;this.full+=o.n;this.ver++;o.ok();this.changed()}
  // unpacked squares go to the graphics card a few at a time, so moving stays smooth
  attach(k=1){const gl=this.gl;let ok=false;while(k-->0&&this.up.length){const [o,d]=this.up.shift();gl.activeTexture(gl.TEXTURE0);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.bindTexture(gl.TEXTURE_2D,this.tD);gl.texSubImage2D(gl.TEXTURE_2D,0,0,o.r,TW,o.h_,gl.RGBA_INTEGER,gl.UNSIGNED_INT,d);
      const b=new Float32Array(o.h_*8);for(let i=0;i<o.h_;i++)b.set([o.o[0],o.o[1],o.o[2],o.e/65535,1,0,0,0],8*i);gl.bindTexture(gl.TEXTURE_2D,this.tB);gl.texSubImage2D(gl.TEXTURE_2D,0,0,o.r,2,o.h_,gl.RGBA,gl.FLOAT,b);this.done(o);ok=true}return ok}
  sees(fr){const L=fr.planes.map(f=>[f.normal.x,f.normal.y,f.normal.z,f.constant,abs(f.normal.x)+abs(f.normal.z),abs(f.normal.y)]);return o=>{for(const f of L)if(f[0]*o.x+f[1]*o.y+f[2]*o.z+f[3]<-(f[4]*(o.hx+o.m)+f[5]*(o.hy+o.m)))return false;return true}}
  /* which points a picture takes: every square in the version that suits its size on screen, the nearest first, as many as allowed.
     p: place of the camera, px: pixels per metre at one metre, fr: what it sees. fetch: also ask for squares that are not here yet */
  plan(p,px,fr,most,fetch=false){
    const vis=this.sees(fr),far=o=>hypot(max(0,abs(p.x-o.x)-o.hx),max(0,abs(p.z-o.z)-o.hx),p.y-o.y),L=[],R=[],hid=this.hid,take=new Map(),up=this.bk>0,wide=this.C&&this.C.st===2?this.C:this.Z[1];let n=0,more=false,left=0;this.tick++;
    const add=(s,c)=>{const l=R.length;if(!c)return;n+=c;if(l&&R[l-2]+R[l-1]===s)R[l-1]+=c;else R.push(s,c)},part=(b,c,g)=>{if(!g||!hid){add(b,c);return}let m=c;for(const q of g)m-=q[2];add(b,m);for(const q of g)if(!hid.has(q[0]))add(b+q[1],q[2])};
    for(const q of this.Z[0].t)if(vis(q)){q.d=far(q);left+=q.n;L.push(q)}for(const q of wide.t)if(vis(q)){part(wide.b+q.s,q.n,q.g);left+=q.n}
    if(up)for(const k of this.ids){const o=this.H.get(k);if(o&&vis(o)){o.d=far(o)*.8;left+=o.cn;L.push(o)}}
    left=most-left;L.sort((a,b)=>a.d-b.d);const ask=o=>{if(!o)return;if(o.st!==2){more=true;if(fetch&&o.st===0&&(o.bad||0)<3&&!(o.rest>this.tick)&&this.busy<(this.mob?3:6))this.get(o).catch(()=>{})}else o.use=this.tick};
    // first the middle version for everything that deserves it, then the fine one for as much as there is room for
    for(const o of L){const h=o.h,k=h?o.q:o.k,m=(h?this.N:this.M).get(k),f=h?o:this.T.get(k),r=px/max(1,o.d),c0=h?o.cn:o.n;o.w_=null;o.r_=r;o.m_=m;o.f_=f;if(r<=this.r1)continue;const w=m||f;if(w&&left+c0>=w.n){o.w_=w;left-=w.n-c0}}
    for(const o of L){const f=o.f_,w=o.w_;if(f&&w&&w!==f&&o.r_>this.r2&&left+w.n>=f.n){o.w_=f;left-=f.n-w.n}}
    for(const o of L){
      const h=o.h,m=o.m_,f=o.f_;let w=o.w_;
      if(w){ask(w);w=w.st===2?w:m&&m.st===2?m:f&&f.st===2&&left>f.n-w.n?f:null;if(w)w.use=this.tick}
      if(!h){if(w)part(w.b,w.n,w.g);else part(this.Z[0].b+o.s,o.n,o.g)}else if(w)add(w.b,w.n);else if(this.hb.st===2)add(this.hb.b+o.cs,o.cn)}
    if(this.goal&&this.hb&&this.hb.st===0&&(this.hb.bad||0)<3)this.get(this.hb).catch(()=>{});
    return {r:R,n,more}}
  // from the farthest to the nearest, for a view in direction d from p
  sort(r,d,p,f){const id=++this.id,b=this.buf.pop();this.cb.set(id,f);this.ws.postMessage({t:'sort',id,r,d,c:d[0]*p.x+d[1]*p.y+d[2]*p.z,buf:b},b?[b]:[])}
  give(b){if(this.buf.length<3)this.buf.push(b)}
  /* the houses that stand there once built */
  show(ids,quick){if(!this.H||!this.H.size)return;if(ids.length)this.ids=ids;this.goal=ids.length?1:0;this.changed()}
  // they stand as soon as their light version is here. the change itself is a soft one, see view.js
  step(){if(this.bk===this.goal)return false;const hb=this.hb;if(this.goal&&hb.st!==2){if(hb.st===0){if((hb.bad||0)>2)this.goal=0;else this.get(hb).catch(()=>{})}return false}this.bk=this.goal;this.hid=this.goal?new Set(this.ids):null;this.ver++;this.turn=true;return true}
  /* drawing: raw calls beside three.js, which is told to look at everything afresh afterwards */
  sky(I){const gl=this.gl;gl.disable(gl.BLEND);gl.useProgram(this.S.p);gl.uniformMatrix4fv(this.S.u.uI,false,I);gl.bindVertexArray(this.ve);gl.drawArrays(gl.TRIANGLES,0,3)}
  bind(V,P,w,h){const gl=this.gl,u=this.P.u;gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(this.P.p);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.tB);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.tD);gl.uniform1i(u.uD,0);gl.uniform1i(u.uB,1);gl.uniformMatrix4fv(u.uV,false,V);gl.uniformMatrix4fv(u.uP,false,P);gl.uniform2f(u.uF,P[0]*w/2,P[5]*h/2);gl.uniform2f(u.uS,w,h)}
  // n points of an order from the i-th on
  run(o,i,n){const gl=this.gl,v=this.vs[1+(this.vi=(this.vi+1)%3)];gl.bindVertexArray(v.a);gl.bindBuffer(gl.ARRAY_BUFFER,v.b);gl.bufferData(gl.ARRAY_BUFFER,o.subarray(i,i+n),gl.STREAM_DRAW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)}
  // a whole order at once. it stays on the graphics card until there is a new one
  whole(q){const gl=this.gl,v=this.vs[0];gl.bindVertexArray(v.a);if(v.q!==q){v.q=q;gl.bindBuffer(gl.ARRAY_BUFFER,v.b);if(q.n>v.n){v.n=q.n+(q.n>>3);gl.bufferData(gl.ARRAY_BUFFER,v.n*4,gl.DYNAMIC_DRAW)}gl.bufferSubData(gl.ARRAY_BUFFER,0,q.o.subarray(0,q.n))}gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,q.n)}
}
