// Drone films: every moment is a picture whose place is known, so the plots are drawn on it live and the 3D scene can take over at any moment.
import * as THREE from 'three';
const {PI,min,max,abs,tan,atan}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v,f1=v=>({value:v}),V3=THREE.Vector3,Q4=THREE.Quaternion;
export class Flights{
  constructor(W,R,cam,PH,h){this.W=W;this.R=R;this.cam=cam;this.PH=PH;this.h=h;this.i=-1;this.p=new V3();this.q=new Q4();this.rate=1.35;this.best={}}
  async load(){
    const b=this.R.base,v=this.R.v,J=this.J=await fetch(b+'flights.json'+v).then(r=>r.json());this.d=new Float32Array(await fetch(b+'flights.bin'+v).then(r=>r.arrayBuffer()));this.F=J.f;            // focal length as a share of the picture's width
    // which flight shows each plot best, and from which second
    const W=this.W,P=W.meta.plots,g=W.g,q=new Q4(),v3=new V3(),tx=.5/J.f,ty=tx/J.asp,lx=this.h.mob()?.68:.85;this.best={};
    // six seconds in which the plot stays in the picture, as near and as central as possible; if there is no such stretch, the longest one
    const L=13;for(const id in P){if(id==='225')continue;const p=P[id],y=g.at(p.c[0],p.c[1]);let B=null,F=null;J.c.forEach((c,i)=>{const k0=Math.ceil((c.a||0)*J.hz),w=[],e=[];for(let k=k0;k<c.m;k+=6){const o=(c.o+k)*7,d=this.d;v3.set(p.c[0]-d[o],y-d[o+1],p.c[1]-d[o+2]);const D=v3.length();v3.applyQuaternion(q.set(-d[o+3],-d[o+4],-d[o+5],d[o+6]));const z=-v3.z,X=v3.x/z/tx,Y=v3.y/z/ty;w.push(z>5&&abs(X)<lx&&abs(Y)<.8?(1-.55*max(abs(X)*.85/lx,abs(Y)))*cl(150/D,.15,1.6):0);e.push(D)}
      let run=0,s=0;for(let a=0;a<w.length;a++){if(w[a]>.12){run++;s+=w[a];const t=(k0+6*(a-run+1))/J.hz;if(!F||s>F.s)F={i,t,s,D:e[a]};if(run>=L){let q=0;for(let b=a-L+1;b<=a;b++)q+=w[b];if(!B||q>B.s)B={i,t:(k0+6*(a-L+1))/J.hz,s:q,D:e[a-(L>>1)]}}}else run=s=0}});const b=B||(F&&F.s>3?F:null);if(b){
        // it starts a little earlier, for the way there, and runs for as long as the plot stays in the picture
        const c=J.c[b.i],d=this.d;let k=Math.ceil(b.t*J.hz),out=0;const k1=min(c.m,k+J.hz*30);for(;k<k1&&out<6;k++){const o=(c.o+k)*7;v3.set(p.c[0]-d[o],y-d[o+1],p.c[1]-d[o+2]).applyQuaternion(q.set(-d[o+3],-d[o+4],-d[o+5],d[o+6]));const z=-v3.z;out=z>5&&abs(v3.x/z/tx)<lx*1.04&&abs(v3.y/z/ty)<.88?0:out+1}
        b.e=max(b.t+4,(k-out)/J.hz-.3);b.t=max(c.a||0,b.t-1.6);this.best[id]=b}}
    this.build();return this;
  }
  pose(i,t,p,q){const c=this.J.c[i],x=cl(t*this.J.hz,0,c.m-1.001),k=x|0,f=x-k,d=this.d,a=(c.o+k)*7,b=a+7;p.set(d[a]+(d[b]-d[a])*f,d[a+1]+(d[b+1]-d[a+1])*f,d[a+2]+(d[b+2]-d[a+2])*f);q.set(d[a+3],d[a+4],d[a+5],d[a+6]).slerp(this.tq||(this.tq=new Q4()),0);this.tq.set(d[b+3],d[b+4],d[b+5],d[b+6]);q.slerp(this.tq,f)}
  build(){
    const v=this.v=document.createElement('video');Object.assign(v,{muted:true,playsInline:true,crossOrigin:'anonymous',preload:'auto',loop:false});v.setAttribute('playsinline','');v.setAttribute('muted','');for(const e of ['seeked','loadeddata','canplay'])v.addEventListener(e,()=>{this.last=-1;if(this.on)this.h.wake()});
    const t=this.t=new THREE.VideoTexture(v);t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=false;t.minFilter=t.magFilter=THREE.LinearFilter;t.flipY=false;
    // place, direction, lens and picture of the film at this moment, for film.js
    this.live={p:this.p,q:this.q,R:new THREE.Matrix3(),L:new V3(this.J.f,this.J.k,1),tex:t};
  }
  // the sharp file on large screens, the small one on phones and slow connections: it starts sooner and is easier to draw
  src(i){const c=this.J.c[i],n=navigator.connection||{},slow=this.h.mob()||n.saveData||/2g|3g/.test(n.effectiveType||''),need=max(this.W.w,this.W.h*this.J.asp)*min(devicePixelRatio||1,2);return this.R.base+`f${c.id}.${need>1900&&!slow?'h':'m'}.mp4`}
  // it runs from the first moment on. it is shown as soon as there are pictures, and until then the view flies towards it through the scene
  open(i,t=0,F=null,end=null){
    t=max(t,this.J.c[i].a||0);const n=this.i!==i;this.i=i;if(n)this.v.src=this.src(i);
    this.at=t;this.vt=undefined;const s=()=>{this.v.currentTime=t};if(this.v.readyState>0)s();else this.v.addEventListener('loadedmetadata',s,{once:true});this.v.playbackRate=this.rate;this.on=true;this.shown=false;this.done=false;this.t0=performance.now();this.t1=t;this.stop=end;this.last=-1;this.focus=F;this.play();this.put(t);this.h.wake();
  }
  // the 3D view that shows what the film shows at a moment
  view(i,t,F){this.i0=this.i;this.i=i;this.put(min(t,this.J.c[i].dur-.1));const [S,x,y]=this.PH.frame(this.live,F),s=this.cam.from(this.p,this.q,this.live.L.x*S,x,y);this.i=this.i0;return s}
  // where the drone looks at the ground
  eye(){const d=new V3(0,0,-1).applyQuaternion(this.q),g=this.W.g;let t=5;while(t<340&&this.p.y+d.y*t>g.at(this.p.x+d.x*t,this.p.z+d.z*t))t+=2;return new V3(this.p.x+d.x*t,g.at(this.p.x+d.x*t,this.p.z+d.z*t),this.p.z+d.z*t)}
  put(t){this.pose(this.i,t,this.p,this.q);this.live.R.setFromMatrix4((this.m4||(this.m4=new THREE.Matrix4())).makeRotationFromQuaternion((this.qi||(this.qi=new Q4())).copy(this.q).invert()))}
  play(){const p=this.v.play();p&&p.catch(e=>{if(this.on&&e&&e.name!=='AbortError')this.h.no()})}      // some phones do not start a film by themselves when they save power
  time(){return this.v.readyState>1?(this.vt??this.v.currentTime):this.at}
  // the exact moment of the picture on screen, where the browser tells us
  watch(){if(this.v.requestVideoFrameCallback&&!this.wt){this.wt=true;const f=(n,m)=>{this.vt=m.mediaTime;this.vn=performance.now();if(this.on)this.v.requestVideoFrameCallback(f);else this.wt=false};this.v.requestVideoFrameCallback(f)}}
  step(dt){
    if(!this.on)return false;const v=this.v,mv=v.readyState>1&&!v.paused,t=this.time(),n=performance.now()-this.t0;this.watch();
    if(!this.shown){if(v.readyState>2&&!v.seeking&&!v.paused&&n>420&&v.currentTime>=this.t1-.3){this.shown=true;this.put(t);this.PH.show(this.live,this.focus||this.eye(),{ms:cl(1500-n*.35,850,1400),run:this.cam.busy()});this.h.began();return true}if(n>9000){this.h.no();return false}return false}
    if(!this.done&&(v.ended||this.stop!=null&&t>=this.stop)){this.done=true;this.h.over();return true}
    // a film has 25 pictures a second: nothing to draw in between
    if(this.last!==t){this.last=t;this.put(t);if(this.cam.ext)this.cam.apply();return true}return mv?2:false;
  }
  // stop here. in the drone's view the last picture stays, and the next view glides on from it
  close(){if(!this.on)return;if(this.shown)this.put(this.time());this.on=false;this.shown=false;this.v.pause()}
}
