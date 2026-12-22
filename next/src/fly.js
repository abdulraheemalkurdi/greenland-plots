// Drone flights placed where they were filmed: the video plays inside the real model, and the plots are drawn on it live.
import * as THREE from 'three';
import {RU} from './real.js';
import {U} from './world.js';
const {PI,min,max,abs,hypot,sin,cos,tan,atan,exp}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v,f1=v=>({value:v}),V3=THREE.Vector3,Q4=THREE.Quaternion,ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
export class Flights{
  constructor(W,R,cam,h){this.W=W;this.R=R;this.cam=cam;this.h=h;this.i=-1;this.k=0;this.p=new V3();this.q=new Q4();this.look={a:0,p:0};this.rate=1.5;this.best={}}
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
    const t=this.t=new THREE.VideoTexture(v);t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=false;t.minFilter=t.magFilter=THREE.LinearFilter;t.flipY=true;
    const u=this.u={uV:f1(t),uPI:f1(new THREE.Matrix4()),uRel:f1(new THREE.Matrix3()),uF:f1(this.J.f),uAs:f1(this.J.asp),uK1:f1(this.J.k),uOp:f1(0)};
    this.qs=new THREE.Scene();const m=new THREE.ShaderMaterial({uniforms:u,transparent:true,depthTest:false,depthWrite:false,vertexShader:'varying vec2 s;void main(){s=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`varying vec2 s;uniform sampler2D uV;uniform mat4 uPI;uniform mat3 uRel;uniform float uF,uAs,uK1,uOp;void main(){vec4 p=uPI*vec4(s,-1.,1.);vec3 d=uRel*(p.xyz/p.w);if(d.z>-1e-4)discard;vec2 n=d.xy/-d.z;float r=dot(n,n);if(r>1.4)discard;vec2 q=n*(1.+uK1*r)*uF*vec2(1.,uAs);vec2 e=.5-abs(q);if(min(e.x,e.y)<=0.)discard;float a=smoothstep(0.,.016,e.x)*smoothstep(0.,.016*uAs,e.y);gl_FragColor=vec4(texture2D(uV,q+.5).rgb*vec3(.921,1.,1.033),a*uOp);}`});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));const e=new THREE.Mesh(g,m);e.frustumCulled=false;this.qs.add(e);
    // a small drone, its line of flight and the pyramid of what it sees, for the view from outside
    const G=this.G=new THREE.Group();G.visible=false;this.W.scene.add(G);const c=new THREE.Group(),bm=new THREE.MeshBasicMaterial({color:'#ffffff'}),dm=new THREE.MeshBasicMaterial({color:'#00874b'});this.dr=c;G.add(c);
    c.add(new THREE.Mesh(new THREE.BoxGeometry(3.4,1.1,4.6),bm));for(const [x,z] of [[-3,-3],[3,-3],[-3,3],[3,3]]){const a=new THREE.Mesh(new THREE.BoxGeometry(.5,.4,5),bm);a.position.set(x/2,.1,z/2);a.rotation.y=Math.atan2(x,z);c.add(a);const r=new THREE.Mesh(new THREE.CylinderGeometry(1.9,1.9,.16,20),dm);r.position.set(x,.6,z);c.add(r)}
    this.pl=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.75}));this.pl.frustumCulled=false;G.add(this.pl);
    this.fg=new THREE.BufferGeometry();this.fg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(24*3),3));this.fl=new THREE.LineSegments(this.fg,new THREE.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.55}));this.fl.frustumCulled=false;G.add(this.fl);
  }
  src(i){const c=this.J.c[i],w=this.W.w*this.W.r.getPixelRatio();return this.R.base+`f${c.id}.${w>1500&&!this.h.mob()?'h':'m'}.mp4`}
  // mode 1: through the drone's camera. mode 2: from outside, the film falls on the land where it was shot
  open(i,t=0,mode=1){
    t=max(t,this.J.c[i].a||0);const W=this.W,n=this.i!==i;this.i=i;this.mode=mode;this.look={a:0,p:0};this.end=false;if(n){this.v.src=this.src(i);const c=this.J.c[i],a=new Float32Array(c.m*3);for(let k=0;k<c.m;k++)for(let j=0;j<3;j++)a[3*k+j]=this.d[(c.o+k)*7+j];this.pl.geometry.dispose();this.pl.geometry=new THREE.BufferGeometry();this.pl.geometry.setAttribute('position',new THREE.BufferAttribute(a,3))}
    this.at=t;const s=()=>{this.v.currentTime=t};if(this.v.readyState>0)s();else this.v.addEventListener('loadedmetadata',s,{once:true});this.v.playbackRate=this.rate;this.play();
    this.on=true;this.last=-1;if(mode===1&&!this.cam.ext){this.from={p:W.cam.position.clone(),q:W.cam.quaternion.clone(),f:W.cam.fov};this.k=0;this.kt=1;this.cam.ext=c=>this.drive(c)}else if(mode===2){this.cam.ext=null;this.k=0}
    this.G.visible=mode===2;this.cam.apply();this.h.wake();
  }
  play(){this.want=true;const p=this.v.play();p&&p.catch(()=>{this.want=false;this.h.ui()})}
  pause(){this.want=false;this.v.pause();this.h.ui()}
  seek(t){this.v.currentTime=cl(t,this.J.c[this.i].a||0,this.J.c[this.i].dur-.05);this.end=false;this.h.wake()}
  time(){return this.v.readyState>1?(this.vt??this.v.currentTime):this.at}
  // the exact moment of the picture on screen, where the browser tells us
  watch(){if(this.v.requestVideoFrameCallback&&!this.wt){this.wt=true;const f=(n,m)=>{this.vt=m.mediaTime;this.vn=performance.now();if(this.on)this.v.requestVideoFrameCallback(f);else this.wt=false};this.v.requestVideoFrameCallback(f)}}
  fov(){const W=this.W,a=W.w/W.h,f=this.J.f,v=.5/f/this.J.asp,h=.5/f;return 2*atan(max(v*.985,min(h*.985/a,v*1.85)))*180/PI}
  // an upright phone shows only part of the film's width: turn towards the chosen plot, but never past the film's edge
  follow(){
    const f=this.focus,W=this.W,n=performance.now(),dt=min(.1,(n-(this.ft||n))/1000);this.ft=n;if(!f)return this.fa=0;const half=atan(.5/this.J.f),view=atan(tan(this.fov()*PI/360)*W.w/W.h),s=max(0,half-view-.02);if(s<=0)return this.fa=0;
    const d=new V3(f.x,f.y,f.z).sub(this.p).applyQuaternion(this.q.clone().invert()),a=d.z<0?cl(-Math.atan2(d.x,-d.z),-s,s):0;this.fa=this.fa===undefined||this.k<.05?a:this.fa+(a-this.fa)*(1-exp(-dt*2.2));return this.fa;
  }
  drive(c){
    this.pose(this.i,this.time(),this.p,this.q);const k=ease(this.k);c.clearViewOffset();const l=this.look,q=this.q.clone(),w=this.follow();if(l.a||l.p||w){q.premultiply(new Q4().setFromAxisAngle(new V3(0,1,0),l.a+w));q.multiply(new Q4().setFromAxisAngle(new V3(1,0,0),l.p))}
    if(k<1&&this.from){c.position.copy(this.from.p).lerp(this.p,k);c.quaternion.copy(this.from.q).slerp(q,k);c.fov=this.from.f+(this.fov()-this.from.f)*k}else{c.position.copy(this.p);c.quaternion.copy(q);c.fov=this.fov()}
    c.near=1;c.far=12000;c.updateProjectionMatrix();c.updateMatrixWorld();U.uCam.value.copy(c.position);this.W.skyMesh.position.copy(c.position);const d=new V3(0,0,-1).applyQuaternion(c.quaternion),a=Math.atan2(-d.x,-d.z);U.uAz.value.set(cos(a),sin(a));this.az=a;
  }
  step(dt){
    if(!this.on)return false;let mv=this.v.readyState>1&&!this.v.paused;this.watch();if(this.mode===1){if(this.k<this.kt){this.k=min(1,this.k+dt/1.5);mv=true}
      if(!this.hold&&(abs(this.look.a)>.001||abs(this.look.p)>.001)&&!this.v.paused){const e=exp(-dt*1.6);this.look.a*=e;this.look.p*=e;mv=true}}
    if(this.v.ended&&!this.end){this.end=true;this.h.ended()}
    if(mv||this.last!==this.time()){this.last=this.time();if(this.mode===1)this.cam.apply();else this.outside();return true}return false;
  }
  outside(){
    this.pose(this.i,this.time(),this.p,this.q);this.dr.position.copy(this.p);this.dr.quaternion.setFromEuler(new THREE.Euler(0,Math.atan2(...(d=>[-d.x,-d.z])(new V3(0,0,-1).applyQuaternion(this.q))),0));const c=this.pc||(this.pc=new THREE.PerspectiveCamera(1,1,2,2000));c.aspect=this.J.asp;c.fov=2*atan(.5/this.J.f/this.J.asp)*180/PI;c.position.copy(this.p);c.quaternion.copy(this.q);c.updateProjectionMatrix();c.updateMatrixWorld();RU.uVM.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);RU.uVC.value.copy(this.p);const t2=tan(c.fov*PI/360);RU.uVP.value.set(this.v.readyState>1?1:0,0,1/this.J.asp,0);RU.uVid.value=this.t;
    // corners of the view, followed down to the ground
    const A=this.fg.attributes.position,C=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>{const d=new V3(x*t2*this.J.asp,y*t2,-1).applyQuaternion(this.q).normalize();let t=20;while(t<260&&this.p.y+d.y*t>this.W.g.at(this.p.x+d.x*t,this.p.z+d.z*t))t+=4;return this.p.clone().addScaledVector(d,min(t,260))});let n=0;for(let i=0;i<4;i++){A.setXYZ(n++,this.p.x,this.p.y,this.p.z);A.setXYZ(n++,C[i].x,C[i].y,C[i].z);const j=(i+1)%4;A.setXYZ(n++,C[i].x,C[i].y,C[i].z);A.setXYZ(n++,C[j].x,C[j].y,C[j].z)}A.needsUpdate=true;this.fg.setDrawRange(0,n);
  }
  // draw: the model fills the screen, the film lies over it, plots and numbers go on top and hide behind houses and trees
  render(){
    const W=this.W,r=W.r,c=W.cam,k=this.mode===1?ease(cl((this.k-.55)/.45,0,1)):0;if(!this.on||this.mode!==1){W.render();return}
    const pg=RU.uPG.value;RU.uPG.value=0;c.layers.set(0);r.autoClear=true;W.render();r.autoClear=false;
    const vq=this.q,m=new THREE.Matrix4().makeRotationFromQuaternion(vq.clone().invert().multiply(c.quaternion));this.u.uRel.value.setFromMatrix4(m);this.u.uPI.value.copy(c.projectionMatrixInverse);this.u.uOp.value=this.v.readyState>1?k:0;const sh=r.shadowMap.enabled;if(this.u.uOp.value>0)r.render(this.qs,c);
    c.layers.set(2);const bg=W.scene.background;r.shadowMap.enabled=false;r.render(W.scene,c);r.shadowMap.enabled=sh;c.layers.set(0);c.layers.enable(1);r.autoClear=true;RU.uPG.value=pg;
  }
  close(){
    if(!this.on)return;this.on=false;this.v.pause();this.want=false;this.G.visible=false;RU.uVP.value.x=0;const W=this.W,c=W.cam;
    if(this.cam.ext){// carry on from the same spot: turn the drone's view into the normal camera
      const d=new V3(0,0,-1).applyQuaternion(c.quaternion);let t=5;while(t<520&&c.position.y+d.y*t>W.g.at(c.position.x+d.x*t,c.position.z+d.z*t))t+=2;const x=c.position.x+d.x*t,z=c.position.z+d.z*t,s=this.cam.s;s.x=x;s.z=z;s.D=t;s.p=cl(Math.asin(-d.y),.17,1.5);s.a=Math.atan2(-d.x,-d.z);s.f=c.fov;this.cam.ext=null;this.cam.limits();this.cam.apply()}
  }
}
