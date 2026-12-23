// Drone films: every moment is a picture whose place is known, so the plots are drawn on it live.
import * as THREE from 'three';
const {PI,min,max,abs,tan,atan}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v,f1=v=>({value:v}),V3=THREE.Vector3,Q4=THREE.Quaternion;
export class Flights{
  constructor(W,R,cam,PH,h){this.W=W;this.R=R;this.cam=cam;this.PH=PH;this.h=h;this.i=-1;this.p=new V3();this.q=new Q4();this.rate=1.5;this.best={}}
  async load(){
    const b=this.R.base,v=this.R.v,J=this.J=await fetch(b+'flights.json'+v).then(r=>r.json());this.d=new Float32Array(await fetch(b+'flights.bin'+v).then(r=>r.arrayBuffer()));this.F=J.f;            // focal length as a share of the picture's width
    // which flight shows each plot best, and from which second
    const W=this.W,P=W.meta.plots,g=W.g,q=new Q4(),v3=new V3(),tx=.5/J.f,ty=tx/J.asp,lx=this.h.mob()?.68:.85;this.best={};
    // six seconds in which the plot stays in the picture, as near and as central as possible; if there is no such stretch, the longest one
    const L=13;for(const id in P){if(id==='225')continue;const p=P[id],y=g.at(p.c[0],p.c[1]);let B=null,F=null;J.c.forEach((c,i)=>{const k0=Math.ceil((c.a||0)*J.hz),w=[],e=[];for(let k=k0;k<c.m;k+=6){const o=(c.o+k)*7,d=this.d;v3.set(p.c[0]-d[o],y-d[o+1],p.c[1]-d[o+2]);const D=v3.length();v3.applyQuaternion(q.set(-d[o+3],-d[o+4],-d[o+5],d[o+6]));const z=-v3.z,X=v3.x/z/tx,Y=v3.y/z/ty;w.push(z>5&&abs(X)<lx&&abs(Y)<.8?(1-.55*max(abs(X)*.85/lx,abs(Y)))*cl(150/D,.15,1.6):0);e.push(D)}
      let run=0,s=0;for(let a=0;a<w.length;a++){if(w[a]>.12){run++;s+=w[a];const t=(k0+6*(a-run+1))/J.hz;if(!F||s>F.s)F={i,t,s,D:e[a]};if(run>=L){let q=0;for(let b=a-L+1;b<=a;b++)q+=w[b];if(!B||q>B.s)B={i,t:(k0+6*(a-L+1))/J.hz,s:q,D:e[a-(L>>1)]}}}else run=s=0}});const b=B||(F&&F.s>3?F:null);if(b){b.t=max(J.c[b.i].a||0,b.t-.4);this.best[id]=b}}
    this.build();return this;
  }
  pose(i,t,p,q){const c=this.J.c[i],x=cl(t*this.J.hz,0,c.m-1.001),k=x|0,f=x-k,d=this.d,a=(c.o+k)*7,b=a+7;p.set(d[a]+(d[b]-d[a])*f,d[a+1]+(d[b+1]-d[a+1])*f,d[a+2]+(d[b+2]-d[a+2])*f);q.set(d[a+3],d[a+4],d[a+5],d[a+6]).slerp(this.tq||(this.tq=new Q4()),0);this.tq.set(d[b+3],d[b+4],d[b+5],d[b+6]);q.slerp(this.tq,f)}
  build(){
    const v=this.v=document.createElement('video');Object.assign(v,{muted:true,playsInline:true,crossOrigin:'anonymous',preload:'auto',loop:false});v.setAttribute('playsinline','');v.setAttribute('muted','');for(const e of ['seeked','loadeddata','canplay'])v.addEventListener(e,()=>{this.last=-1;if(this.on)this.h.wake()});
    const t=this.t=new THREE.VideoTexture(v);t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=false;t.minFilter=t.magFilter=THREE.LinearFilter;t.flipY=false;
    // the film is a picture that moves: the picture view shows it, the plots are drawn on it in the same way
    this.live={live:true,p:this.p,q:this.q,R:new THREE.Matrix3(),L:new V3(this.J.f,this.J.k,1),tex:t,g:[0,0]};
  }
  // the sharp file wherever the screen can show it, the small one on slow connections
  src(i){const c=this.J.c[i],n=navigator.connection||{},slow=n.saveData||/2g|3g/.test(n.effectiveType||''),need=max(this.W.w,this.W.h*this.J.asp)*min(devicePixelRatio||1,2);return this.R.base+`f${c.id}.${need>1900&&!slow?'h':'m'}.mp4`}
  open(i,t=0,F=null){
    t=max(t,this.J.c[i].a||0);const n=this.i!==i,PH=this.PH;this.i=i;this.end=false;if(n)this.v.src=this.src(i);
    this.at=t;this.vt=undefined;const s=()=>{this.v.currentTime=t};if(this.v.readyState>0)s();else this.v.addEventListener('loadedmetadata',s,{once:true});this.v.playbackRate=this.rate;this.play();this.on=true;this.last=-1;this.focus=F;
    this.put(t);const show=()=>{if(this.on&&this.i===i&&PH.cur!==this.live)PH.show(this.live,F||this.eye(),{ms:1000})};if(this.v.readyState>1&&!n)show();else{let k=0;const f=()=>{if(!k){k=1;this.v.removeEventListener('canplay',f);show()}};this.v.addEventListener('canplay',f);setTimeout(f,2500)}
    this.h.wake();
  }
  // where the drone looks at the ground
  eye(){const d=new V3(0,0,-1).applyQuaternion(this.q),g=this.W.g;let t=5;while(t<340&&this.p.y+d.y*t>g.at(this.p.x+d.x*t,this.p.z+d.z*t))t+=2;return new V3(this.p.x+d.x*t,g.at(this.p.x+d.x*t,this.p.z+d.z*t),this.p.z+d.z*t)}
  put(t){this.pose(this.i,t,this.p,this.q);this.live.R.setFromMatrix4((this.m4||(this.m4=new THREE.Matrix4())).makeRotationFromQuaternion((this.qi||(this.qi=new Q4())).copy(this.q).invert()))}
  play(){this.want=true;const p=this.v.play();p&&p.catch(()=>{this.want=false;this.h.ui()})}
  pause(){this.want=false;this.v.pause();this.h.ui()}
  seek(t){this.v.currentTime=cl(t,this.J.c[this.i].a||0,this.J.c[this.i].dur-.05);this.end=false;this.h.wake()}
  time(){return this.v.readyState>1?(this.vt??this.v.currentTime):this.at}
  // the exact moment of the picture on screen, where the browser tells us
  watch(){if(this.v.requestVideoFrameCallback&&!this.wt){this.wt=true;const f=(n,m)=>{this.vt=m.mediaTime;this.vn=performance.now();if(this.on)this.v.requestVideoFrameCallback(f);else this.wt=false};this.v.requestVideoFrameCallback(f)}}
  step(dt){
    if(!this.on)return false;const mv=this.v.readyState>1&&!this.v.paused,t=this.time();this.watch();
    if(this.v.ended&&!this.end){this.end=true;this.h.ended()}
    if(mv||this.last!==t){this.last=t;this.put(t);if(this.cam.ext)this.cam.apply();return true}return false;
  }
  // stop here. in the drone's view the last picture stays, and the next view glides on from it
  close(){if(!this.on)return;this.put(this.time());this.on=false;this.v.pause();this.want=false}
}
