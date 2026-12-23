// One-hand camera: far away a drag turns the model like a turntable, close up a drag moves over it like a map.
import * as THREE from 'three';
import {U} from './world.js';
const {PI,sin,cos,min,max,hypot,exp,log,abs}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v,ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,eo=t=>1-(1-t)**3;
const wrap=a=>{a=(a+PI)%(2*PI);return a<0?a+PI:a-PI};
export class Cam{
  constructor(W,el,on){this.W=W;this.el=el;this.on=on;this.s={x:0,z:10,D:1900,a:0,p:.7,f:30};this.in={l:0,r:0,t:0,b:0};this.ins={...this.in};this.v={x:0,z:0,a:0,p:0};this.k=0;this.st=null;this.home=null;this.tw=null;this.pt=new Map();this.ray=new THREE.Raycaster();this.idle=0;this.spin=false;this.q0=new THREE.Quaternion();this.q1=new THREE.Quaternion();this.p1=new THREE.Vector3();this.m=new THREE.Matrix4();this.bind()}
  limits(){const s=this.s;s.D=cl(s.D,this.minD||46,this.maxD||3400);s.p=cl(s.p,.16,1.5);s.x=cl(s.x,-780,780);s.z=cl(s.z,-270,280)}
  // distance at which the whole board fits the free part of the screen
  fit(a,p,f,pts,n=14){
    const W=this.W,w=W.w,h=W.h,fw=max(160,w-this.in.l-this.in.r),fh=max(160,h-this.in.t-this.in.b),c=new THREE.PerspectiveCamera(f,w/h,1,9000),v=new THREE.Vector3();let bx=0,bz=0,R=1;
    for(const q of pts){bx+=q[0]/pts.length;bz+=q[2]/pts.length}for(const q of pts)R=max(R,hypot(q[0]-bx,q[2]-bz));let D=R/Math.tan(f*PI/360)*1.5*max(1,h/w);   // start centred and far enough, then close in gently
    const box=(x,z,d)=>{const y=W.g.at(x,z);c.position.set(x+d*cos(p)*sin(a),y+d*sin(p),z+d*cos(p)*cos(a));c.lookAt(x,y,z);c.updateMatrixWorld();c.updateProjectionMatrix();let x0=9,x1=-9,y0=9,y1=-9;for(const q of pts){v.set(q[0],q[1],q[2]).project(c);x0=min(x0,v.x);x1=max(x1,v.x);y0=min(y0,v.y);y1=max(y1,v.y)}return [x0,x1,y0,y1]};
    for(let i=0;i<n;i++){const b=box(bx,bz,D),sx=(b[1]-b[0])*w/2/fw,sy=(b[3]-b[2])*h/2/fh,mx=(b[0]+b[1])/2,my=(b[2]+b[3])/2;D*=cl(max(sx,sy)**.9,.62,1.6);const k=D*Math.tan(f*PI/360),r=mx*k*w/h,u=my*k/max(.35,sin(p));bx+=r*cos(a)-u*sin(a);bz+=-r*sin(a)-u*cos(a)}
    return {x:bx,z:bz,D,a,p,f};
  }
  whole(a){const b=this.W.b.bd,n=b.length/2,P=[];for(let i=0;i<n;i+=6){const x=b[2*i]/39.9-820,z=b[2*i+1]/39.9-320;P.push([x,this.W.g.at(x,z)+4,z],[x,-20,z])}return this.fit(a,this.home.p,this.home.f,P,14)}
  setHome(){
    const b=this.W.b.bd,n=b.length/2,P=[];if(this.pts)for(const [x,z] of this.pts)P.push([x,this.W.g.at(x,z),z]);else for(let i=0;i<n;i+=6){const x=b[2*i]/39.9-820,z=b[2*i+1]/39.9-320;P.push([x,this.W.g.at(x,z)+4,z],[x,-20,z])}
    const w=this.W.w-this.in.l-this.in.r,h=this.W.h-this.in.t-this.in.b,ar=w/h;this.port=ar<1.02;
    // turn the long side of the land along the screen in the way that shows it largest
    const o=this.pts&&ar>.8&&ar<1.4?{r:[-.34,1.75],p:.84,f:34}:this.port?{r:[1.1,1.75],p:.84,f:36}:{r:[-.34,-.10],p:.74,f:30};let best=null;for(let a=o.r[0];a<=o.r[1]+.001;a+=.055){const q=this.fit(a,o.p,o.f,P,7);q.c=q.D*(this.cost?this.cost(q):1);if(!best||q.c<best.c)best=q}this.home=this.fit(best.a,o.p,o.f,P,16);this.maxD=this.home.D*1.35;return this.home;
  }
  busy(){return !!this.tw}
  fly(to,{ms=1500,flat=false,then}={}){if(this.minD&&to.D<this.minD)to={...to,D:this.minD};if(this.away&&this.away(to,{ms,then}))return;
    const f={...this.s},t={...this.s,...to};t.a=f.a+wrap(t.a-f.a);const d=hypot(t.x-f.x,t.z-f.z),lift=flat?0:cl(log(1+d/(.9*max(f.D,t.D)))*.55,0,.5);this.v={x:0,z:0,a:0,p:0};
    if(this.on.still||ms<=0){Object.assign(this.s,t);this.apply();this.on.move();then&&then();return}
    this.tw={f,t,lift,t0:0,ms,then};this.on.wake();
  }
  // step onto a plot: eye height e above ground at x,z looking along a
  stand(x,z,e,a,ms=2200){this.st={x,z,e,a,p:-.03,f:64,te:e};this.kt=1;this.kms=this.on.still?0:ms;this.on.wake()}
  leave(ms=1500){this.kt=0;this.kms=this.on.still?0:ms;this.on.wake()}
  step(dt){
    let mv=false;const s=this.s,v=this.v;
    for(const k in this.in){const d=this.in[k]-this.ins[k];if(abs(d)>.4){this.ins[k]+=this.on.still?d:d*(1-exp(-dt*9));mv=true}else this.ins[k]=this.in[k]}
    if(this.tw){const T=this.tw;T.t0+=dt*1000;const u=min(1,T.t0/T.ms),e=ease(u);for(const k of ['x','z','a','p','f'])s[k]=T.f[k]+(T.t[k]-T.f[k])*e;s.D=exp(log(T.f.D)+(log(T.t.D)-log(T.f.D))*e+T.lift*sin(PI*e));mv=true;if(u>=1){this.tw=null;T.then&&T.then()}}
    else if(!this.pt.size){
      if(hypot(v.x,v.z)>.4||abs(v.a)>.002||abs(v.p)>.002){s.x+=v.x*dt;s.z+=v.z*dt;s.a+=v.a*dt;s.p+=v.p*dt;const q=exp(-dt*4.2);v.x*=q;v.z*=q;v.a*=q;v.p*=q;this.limits();mv=true}
      else if(this.spin&&!this.on.still){s.a+=dt*.035;mv=true}
    }
    if(this.kt!==undefined&&this.k!==this.kt){this.k=this.kms?cl(this.k+(this.kt>this.k?1:-1)*dt*1000/this.kms,0,1):this.kt;mv=true;if(this.k===0){this.st=null}this.on.stand(this.k)}
    if(this.st&&abs(this.st.te-this.st.e)>.01){this.st.e+=(this.st.te-this.st.e)*(1-exp(-dt*3.5));mv=true}
    if(mv)this.apply();return mv;
  }
  apply(){
    const W=this.W,c=W.cam,s=this.s,g=W.g,ty=g.at(s.x,s.z);c.aspect=W.w/W.h;if(this.ext){this.ext(c);this.on.move();return}   // riding on a drone flight
    c.position.set(s.x+s.D*cos(s.p)*sin(s.a),ty+s.D*sin(s.p),s.z+s.D*cos(s.p)*cos(s.a));const gy=g.at(cl(c.position.x,-800,800),cl(c.position.z,-300,300))+5;if(c.position.y<gy)c.position.y=gy;c.up.set(0,1,0);c.lookAt(s.x,ty,s.z);let f=s.f,near=max(.6,s.D*.02),az=s.a;
    if(this.k>0&&this.st){const t=this.st,e=ease(this.k);this.p1.set(t.x,g.at(t.x,t.z)+t.e,t.z);this.q0.copy(c.quaternion);this.m.lookAt(new THREE.Vector3(0,0,0),new THREE.Vector3(-sin(t.a)*cos(t.p),sin(t.p),-cos(t.a)*cos(t.p)),c.up);this.q1.setFromRotationMatrix(this.m);c.position.lerp(this.p1,eo(e));c.quaternion.copy(this.q0).slerp(this.q1,e);f=s.f+(t.f-s.f)*e;near=near+(.12-near)*e;az=e>.5?t.a:s.a}
    c.fov=f;c.near=near;c.far=9000;const i=this.ins,ox=(i.r-i.l)/2*(1-this.k),oy=(i.b-i.t)/2*(1-this.k*.5);if(ox||oy)c.setViewOffset(W.w,W.h,ox,oy,W.w,W.h);else c.clearViewOffset();c.updateProjectionMatrix();c.updateMatrixWorld();
    U.uAz.value.set(cos(az),sin(az));U.uCam.value.copy(c.position);W.skyMesh.position.copy(c.position);
    if(this.k>.55&&this.st)W.fitShadow(this.st.x,this.st.z,190);else W.fitShadow(s.x,s.z,s.D);this.on.move();
  }
  rayAt(px,py){this.ray.setFromCamera(new THREE.Vector2(px/this.W.w*2-1,1-py/this.W.h*2),this.W.cam);return this.ray.ray}
  plane(px,py,y){const r=this.rayAt(px,py),t=(y-r.origin.y)/r.direction.y;if(!(t>0)||t>7000)return null;return [r.origin.x+r.direction.x*t,r.origin.z+r.direction.z*t]}
  // where a ray meets the land
  hit(px,py){const r=this.rayAt(px,py),o=r.origin,d=r.direction,g=this.W.g,f=t=>o.y+d.y*t-g.at(o.x+d.x*t,o.z+d.z*t);let t=max(0,d.y<0?(62-o.y)/d.y:0),q=max(3,this.s.D*.008);if(f(t)<0)t=0;for(let i=0;i<900;i++){const n=t+q;if(f(n)<0){let a=t,b=n;for(let j=0;j<14;j++){const m=(a+b)/2;if(f(m)<0)b=m;else a=m}const x=o.x+d.x*b,z=o.z+d.z*b;return abs(x)>812||abs(z)>312?null:[x,z]}t=n;if(o.y+d.y*t<-40)return null}return null}
  zoomAt(px,py,k){const s=this.s,y=this.W.g.at(s.x,s.z),a=this.plane(px,py,y);if(this.minD&&k<1&&s.D*k<this.minD){this.over=(this.over||1)*min(1,s.D*k/this.minD);if(this.over<.88){this.over=1;if(this.on.deep&&this.on.deep(px,py))return}}else this.over=1;s.D*=k;this.limits();this.apply();const b=this.plane(px,py,y);if(a&&b){const w=cl(1.6-s.p,.4,1);s.x+=(a[0]-b[0])*w;s.z+=(a[1]-b[1])*w;this.limits();this.apply()}}
  turning(){return this.s.D>this.home.D*.62}
  bind(){
    const el=this.el,P=this.pt,xy=e=>{const r=el.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};let g=null,last=0,lx=0,ly=0,tap=null;
    const start=()=>{const a=[...P.values()];this.v={x:0,z:0,a:0,p:0};if(a.length===1){const [x,y]=a[0].c;const s=this.s;g={n:1,x,y,x0:x,y0:y,s:{...s},turn:a[0].b===2||a[0].sh||this.turning(),y0g:this.W.g.at(s.x,s.z),t:performance.now()};g.g=this.plane(x,y,g.y0g)}
      else if(a.length>1){const [p,q]=[a[0].c,a[1].c];g={n:2,d:hypot(p[0]-q[0],p[1]-q[1]),r:Math.atan2(q[1]-p[1],q[0]-p[0]),mx:(p[0]+q[0])/2,my:(p[1]+q[1])/2,mode:0,my0:(p[1]+q[1])/2,d0:hypot(p[0]-q[0],p[1]-q[1])}}};
    el.addEventListener('contextmenu',e=>e.preventDefault());
    el.addEventListener('pointerdown',e=>{if(this.on.lock&&this.on.lock())return;try{el.setPointerCapture(e.pointerId)}catch(_){}const c=xy(e);P.set(e.pointerId,{c,b:e.button,sh:e.shiftKey||e.ctrlKey});this.spin=false;this.idle=0;if(this.tw){this.tw=null}if(P.size===1)tap={x:c[0],y:c[1],t:performance.now(),ok:e.button===0};else tap=null;start();this.on.touch();this.on.wake()});
    el.addEventListener('pointermove',e=>{
      const c=xy(e),o=P.get(e.pointerId);if(!o){this.on.hover(c[0],c[1],e.pointerType);return}
      const now=performance.now();o.c=c;if(tap&&hypot(c[0]-tap.x,c[1]-tap.y)>(e.pointerType==='touch'?9:5))tap.ok=false;if(!g)return;const s=this.s;
      if(this.ext){if(g.n===1){if(this.on.look)this.on.look(c[0]-g.x,c[1]-g.y,true,max(4,now-g.t)/1000);g.t=now;g.x=c[0];g.y=c[1]}else{const a=[...P.values()];if(a.length<2)return;const p=a[0].c,q=a[1].c,d=hypot(p[0]-q[0],p[1]-q[1]),mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;if(this.on.look)this.on.look(mx-g.mx,my-g.my,true,.016);if(this.on.zoom)this.on.zoom(mx,my,d/max(1,g.d));g.d=d;g.mx=mx;g.my=my}return}
      if(this.st&&this.k>.5){if(g.n===1){const t=this.st,k=t.f/this.W.h*PI/180*1.15;t.a+=(c[0]-g.x)*k;t.p=cl(t.p+(c[1]-g.y)*k,-1.1,1.0);g.x=c[0];g.y=c[1];this.apply()}else{const a=[...P.values()],d=hypot(a[0].c[0]-a[1].c[0],a[0].c[1]-a[1].c[1]);this.st.f=cl(this.st.f*g.d/d,28,80);g.d=d;this.apply()}return}
      if(g.n===1){const dx=c[0]-g.x,dy=c[1]-g.y,dt=max(8,now-g.t)/1000;g.t=now;
        if(g.turn){const kx=2.6/max(360,min(this.W.w,900)),ky=1.7/max(500,this.W.h);s.a-=dx*kx;s.p+=dy*ky;this.limits();this.v.a=this.v.a*.6-.4*dx*kx/dt;this.v.p=this.v.p*.6+.4*dy*ky/dt}
        else{const p=this.plane(c[0],c[1],g.y0g);if(p&&g.g){let mx=g.g[0]-p[0],mz=g.g[1]-p[1];const m=hypot(mx,mz),lim=s.D*.35;if(m>lim){mx*=lim/m;mz*=lim/m}s.x+=mx;s.z+=mz;this.limits();this.v.x=this.v.x*.6+.4*mx/dt;this.v.z=this.v.z*.6+.4*mz/dt}}
        g.x=c[0];g.y=c[1];this.apply()}
      else{const a=[...P.values()];if(a.length<2)return;const p=a[0].c,q=a[1].c,d=hypot(p[0]-q[0],p[1]-q[1]),r=Math.atan2(q[1]-p[1],q[0]-p[0]),mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;
        if(!g.mode){if(abs(my-g.my0)>14&&abs(d-g.d0)<18&&abs(sin(r))<.7)g.mode=2;else if(abs(d-g.d0)>8||abs(wrap(r-g.r))>.05)g.mode=1}
        if(g.mode===2){s.p+=(my-g.my)*.005;this.limits();this.apply()}
        else if(g.mode===1){const y=this.W.g.at(s.x,s.z),w=this.plane(g.mx,g.my,y);s.a+=wrap(r-g.r);s.D*=g.d/d;if(this.minD&&s.D<this.minD){this.over=(this.over||1)*s.D/this.minD;if(this.over<.88){this.over=1;if(this.on.deep&&this.on.deep(mx,my)){g.d=d;return}}}this.limits();this.apply();const w2=this.plane(mx,my,y);if(w&&w2){const m=hypot(w[0]-w2[0],w[1]-w2[1]),k=min(1,s.D*.5/max(1,m));s.x+=(w[0]-w2[0])*k;s.z+=(w[1]-w2[1])*k;this.limits();this.apply()}}
        if(g.mode){g.d=d;g.r=r}g.mx=mx;g.my=my}
      this.on.wake()});
    const up=e=>{const o=P.get(e.pointerId);if(!o)return;P.delete(e.pointerId);const now=performance.now();if(this.ext&&this.on.look&&!P.size)this.on.look(0,0,false,0,now-(g&&g.t||now)>70);if(P.size)start();else{if(g&&g.n===1&&now-g.t>70)this.v={x:0,z:0,a:0,p:0};if(this.st)this.v={x:0,z:0,a:0,p:0};g=null;
        if(tap&&tap.ok&&e.type==='pointerup'&&now-tap.t<420){const [x,y]=[tap.x,tap.y];if(now-last<310&&hypot(x-lx,y-ly)<34&&this.ext&&this.on.zoom){last=0;this.on.dbl();this.on.tapZoom&&this.on.tapZoom(x,y)}else if(now-last<310&&hypot(x-lx,y-ly)<34&&!this.st&&!this.ext){last=0;this.on.dbl();const s={...this.s},w=this.hit(x,y);if(w&&this.minD&&s.D*.5<this.minD*.8&&this.on.deep&&this.on.deep(x,y)){}else if(w)this.fly({x:s.x+(w[0]-s.x)*.6,z:s.z+(w[1]-s.z)*.6,D:cl(s.D*.5,this.minD||60,9999)},{ms:520,flat:true})}else{last=now;lx=x;ly=y;this.on.tap(x,y,e.pointerType)}}}
      tap=null;this.on.wake()};
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    el.addEventListener('wheel',e=>{e.preventDefault();if(this.on.lock&&this.on.lock())return;const c=xy(e),k=exp(cl(e.deltaY*(e.deltaMode===1?18:1),-240,240)*(e.ctrlKey?.008:.0014));if(this.ext){if(this.on.zoom)this.on.zoom(c[0],c[1],1/k);this.on.wake();return}this.spin=false;this.tw=null;if(this.st){this.st.f=cl(this.st.f*k,28,80);this.apply()}else this.zoomAt(c[0],c[1],k);this.on.touch();this.on.wake()},{passive:false});
    el.addEventListener('keydown',e=>{if(this.ext){this.on.key&&this.on.key(e);return}const s=this.s,k=e.key,m=s.D*.08;let h=true;if(this.st){if(k==='ArrowLeft')this.st.a+=.12;else if(k==='ArrowRight')this.st.a-=.12;else if(k==='ArrowUp')this.st.p=min(1,this.st.p+.08);else if(k==='ArrowDown')this.st.p=max(-1.1,this.st.p-.08);else h=false}
      else if(k==='+'||k==='=')s.D*=.8;else if(k==='-')s.D*=1.25;else if(k==='ArrowLeft'){if(e.shiftKey)s.a-=.12;else{s.x-=cos(s.a)*m;s.z+=sin(s.a)*m}}else if(k==='ArrowRight'){if(e.shiftKey)s.a+=.12;else{s.x+=cos(s.a)*m;s.z-=sin(s.a)*m}}else if(k==='ArrowUp'){if(e.shiftKey)s.p+=.08;else{s.x-=sin(s.a)*m;s.z-=cos(s.a)*m}}else if(k==='ArrowDown'){if(e.shiftKey)s.p-=.08;else{s.x+=sin(s.a)*m;s.z+=cos(s.a)*m}}else h=false;
      if(h){e.preventDefault();this.spin=false;this.tw=null;this.limits();this.apply();this.on.wake()}});
  }
}
