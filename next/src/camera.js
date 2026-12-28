// One-hand camera. In the real place (air): a swipe to the side turns around what is in the middle, a swipe up or down flies on over the land,
// two fingers move, turn, zoom and tilt. The view follows the hand softly: s is where the hand wants it, o is what is on screen.
// In the drawn model: far away a drag turns it like a turntable, close up a drag moves over it like a map.
import * as THREE from 'three';
import {U} from './world.js';
const {PI,sin,cos,min,max,hypot,exp,log,abs}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v,ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,eo=t=>1-(1-t)**3;
const wrap=a=>{a=(a+PI)%(2*PI);return a<0?a+PI:a-PI};
export class Cam{
  constructor(W,el,on){this.W=W;this.el=el;this.on=on;this.s={x:0,z:10,D:1900,a:0,p:.7,f:30};this.in={l:0,r:0,t:0,b:0};this.ins={...this.in};this.v={x:0,z:0,a:0,p:0};this.k=0;this.st=null;this.home=null;this.tw=null;this.pt=new Map();this.ray=new THREE.Raycaster();this.idle=0;this.spin=false;this.q0=new THREE.Quaternion();this.q1=new THREE.Quaternion();this.p1=new THREE.Vector3();this.m=new THREE.Matrix4();this.air=false;this.o={...this.s,h:0};this.vc=new THREE.PerspectiveCamera(30,1,1,9000);this.bind()}
  // how low the view looks at a distance: from far above more from the top, close by more to the side
  low(D){const L=[[60,.36],[110,.42],[220,.50],[480,.60],[1000,.68],[2400,.74]],q=log(cl(D,60,2400));for(let i=1;i<L.length;i++)if(D<=L[i][0]||i===L.length-1){const a=log(L[i-1][0]),b=log(L[i][0]);return L[i-1][1]+(L[i][1]-L[i-1][1])*cl((q-a)/(b-a),0,1)}}
  // how near this place may be seen from this side before it has less detail than the screen: worked out from every picture the drone took of it
  setReach(q){if(!q)return;const b=atob(q.d),d=new Uint8Array(b.length);for(let i=0;i<d.length;i++)d[i]=b.charCodeAt(i);this.rq={...q,d,k:log(q.hi/q.lo)/255}}
  reach(x,z,a){
    const q=this.rq,m=this.minD||0;if(!q)return m;const u=cl((x-q.x0)/q.s,0,q.w-1.001),v=cl((z-q.z0)/q.s,0,q.h-1.001),t=((a/(2*PI)*q.n)%q.n+q.n)%q.n,i=u|0,j=v|0,l=t|0,fu=u-i,fv=v-j,ft=t-l;let r=0;
    for(let e=0;e<8;e++)r+=(e&1?fu:1-fu)*(e&2?fv:1-fv)*(e&4?ft:1-ft)*q.d[((j+(e>>1&1))*q.w+i+(e&1))*q.n+(l+(e>>2))%q.n];
    return max(m,q.lo*exp(r*q.k)*cl(this.W.h/2/Math.tan((this.home?this.home.f:42)*PI/360)/990,.85,1.35))}
  // the view keeps that distance: it backs off softly over places and sides the drone saw only from afar, and comes back by itself
  hold(){const s=this.s,D=cl(max(s.w||s.D,this.reach(s.x,s.z,s.a)),this.minD||60,this.maxD||2600);if(abs(D-s.D)>.01){s.p+=(this.low(D)-this.low(s.D))*.9;s.D=D}}
  // the side near a wanted one from which a place looks best
  side(x,z,a,span=1){let b=a,c=1e9;for(let d=-span;d<=span+.001;d+=span/12){const q=log(this.reach(x,z,a+d))+.22*abs(d);if(q<c){c=q;b=a+d}}return b}
  // puts a camera where a state says
  place(c,s,i){
    const W=this.W,g=W.g,ty=g.at(s.x,s.z)+(s.h||0);c.aspect=W.w/W.h;c.position.set(s.x+s.D*cos(s.p)*sin(s.a),ty+s.D*sin(s.p),s.z+s.D*cos(s.p)*cos(s.a));const gy=g.at(cl(c.position.x,-800,800),cl(c.position.z,-300,300))+22;if(c.position.y<gy)c.position.y=gy;
    c.up.set(0,1,0);c.lookAt(s.x,ty,s.z);c.fov=s.f;c.near=2;c.far=9000;i=i||this.ins;const ox=(i.r-i.l)/2,oy=(i.b-i.t)/2;if(ox||oy)c.setViewOffset(W.w,W.h,ox,oy,W.w,W.h);else c.clearViewOffset();c.updateProjectionMatrix();c.updateMatrixWorld();return c;
  }
  // the view on screen jumps to the wanted one
  snap(){this.s.w=this.s.D;this.ha=NaN;Object.assign(this.o,{h:0},this.s);this.apply()}
  // the state of the view that is on screen now, whoever moves it
  now(){const c=this.W.cam,e=c.projectionMatrix.elements;return this.from(c.position,c.quaternion,e[5]*this.W.h/2,(1-e[8])*this.W.w/2,(1+e[9])*this.W.h/2)}
  // the state that shows what another camera shows (a drone film): same place, same direction through the middle of the free screen
  from(pos,q,f,cx,cy){
    const W=this.W,i=this.ins,X=W.w/2-(i.r-i.l)/2,Y=W.h/2-(i.b-i.t)/2,d=new THREE.Vector3((X-cx)/f,(cy-Y)/f,-1).normalize().applyQuaternion(q),g=W.g;let t=20;while(t<420&&pos.y+d.y*t>g.at(pos.x+d.x*t,pos.z+d.z*t))t+=1.5;
    const x=pos.x+d.x*t,z=pos.z+d.z*t;return {x,z,h:pos.y+d.y*t-g.at(x,z),D:t,a:Math.atan2(-d.x,-d.z),p:Math.asin(cl(-d.y,-1,1)),f:2*Math.atan(W.h/2/f)*180/PI};
  }
  limits(){const s=this.s;if(this.air){if(s.x!==this.hx||s.z!==this.hz||s.a!==this.ha||s.w!==this.hw){this.hold();this.hx=s.x;this.hz=s.z;this.ha=s.a;this.hw=s.w}s.p=cl(s.p,min(.2,this.p0??.2),1.32);s.x=cl(s.x,-700,700);s.z=cl(s.z,-262,272);return}s.D=cl(s.D,this.minD||46,this.maxD||3400);s.p=cl(s.p,.16,1.5);s.x=cl(s.x,-780,780);s.z=cl(s.z,-270,280)}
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
    const o=this.air?{r:[1.15,1.95],p:this.port?.60:.46,f:this.port?48:42}:this.pts&&ar>.8&&ar<1.4?{r:[-.34,1.75],p:.84,f:34}:this.port?{r:[1.1,1.75],p:.84,f:36}:{r:[-.34,-.10],p:.74,f:30};let best=null;for(let a=o.r[0];a<=o.r[1]+.001;a+=.055){const q=this.fit(a,o.p,o.f,P,7);q.c=q.D*(this.cost?this.cost(q):1);if(!best||q.c<best.c)best=q}this.home=this.fit(best.a,o.p,o.f,P,16);this.maxD=this.home.D*(this.air?1.12:1.35);return this.home;
  }
  busy(){return !!this.tw}
  fly(to,{ms=1500,flat=false,then,run=false,free=false}={}){this.long=0;if(this.minD&&!this.air&&to.D<this.minD)to={...to,D:this.minD};if(this.away&&this.away(to,{ms,then}))return;
    const f=this.air?{...this.o}:{...this.s},t={...this.s,h:0,...to};t.a=f.a+wrap(t.a-f.a);if(this.air){Object.assign(this.s,f);if(!run&&!free)t.D=cl(max(t.D,this.reach(t.x,t.z,t.a)),this.minD||60,this.maxD||2600);this.s.w=t.w=t.D}f.h=f.h||0;const d=hypot(t.x-f.x,t.z-f.z),lift=flat?0:cl(log(1+d/(.9*max(f.D,t.D)))*.55,0,.5);this.v={x:0,z:0,a:0,p:0};
    if(this.on.still||ms<=0){Object.assign(this.s,t);this.ha=NaN;this.air?this.snap():this.apply();this.on.move();then&&then();return}
    this.tw={f,t,lift,t0:0,ms,then,run};this.on.goal&&this.on.goal(t);this.on.wake();
  }
  // step onto a plot: eye height e above ground at x,z looking along a
  stand(x,z,e,a,ms=2200){this.st={x,z,e,a,p:-.03,f:64,te:e};this.kt=1;this.kms=this.on.still?0:ms;this.on.wake()}
  leave(ms=1500){this.kt=0;this.kms=this.on.still?0:ms;this.on.wake()}
  step(dt){
    let mv=false;const s=this.s,v=this.v;
    for(const k in this.in){const d=this.in[k]-this.ins[k];if(abs(d)>.4){this.ins[k]+=this.on.still?d:d*(1-exp(-dt*9));mv=true}else this.ins[k]=this.in[k]}
    if(this.tw){const T=this.tw;T.t0+=dt*1000;const u=min(1,T.t0/T.ms),e=T.run?eo(u):ease(u);for(const k of ['x','z','a','p','f','h'])s[k]=T.f[k]+(T.t[k]-T.f[k])*e;s.D=exp(log(T.f.D)+(log(T.t.D)-log(T.f.D))*e+T.lift*sin(PI*e));mv=true;if(u>=1){this.tw=null;s.w=T.t.D;T.then&&T.then()}}
    else if(!this.pt.size){
      if(this.air){
        if(hypot(v.x,v.z)>.4||abs(v.a)>.003||abs(v.p)>.003){s.x+=v.x*dt;s.z+=v.z*dt;s.a+=v.a*dt;s.p+=v.p*dt;const q=exp(-dt*2.9);v.x*=q;v.z*=q;v.a*=q;v.p*=q;this.limits();mv=true}
        else if(this.spin&&!this.on.still&&(this.long=this.ever?0:(this.long||0)+dt)<45){this.sv=min(1,(this.sv||0)+dt/1.6,(45-this.long)/2);s.a+=dt*.055*this.sv*(this.spin===true?1:this.spin);this.limits();mv=true}else{this.sv=0;if(!this.spin)this.long=0}
      }else if(hypot(v.x,v.z)>.4||abs(v.a)>.002||abs(v.p)>.002){s.x+=v.x*dt;s.z+=v.z*dt;s.a+=v.a*dt;s.p+=v.p*dt;const q=exp(-dt*4.2);v.x*=q;v.z*=q;v.a*=q;v.p*=q;this.limits();mv=true}
      else if(this.spin&&!this.on.still){s.a+=dt*.035;mv=true}
    }
    if(this.kt!==undefined&&this.k!==this.kt){this.k=this.kms?cl(this.k+(this.kt>this.k?1:-1)*dt*1000/this.kms,0,1):this.kt;mv=true;if(this.k===0){this.st=null}this.on.stand(this.k)}
    if(this.st&&abs(this.st.te-this.st.e)>.01){this.st.e+=(this.st.te-this.st.e)*(1-exp(-dt*3.5));mv=true}
    if(this.air&&!this.ext){
      // the picture on screen follows where the hand wants it
      const o=this.o;if(this.tw||this.on.still)Object.assign(o,{h:0},s);else{const k=1-exp(-dt*(this.pt.size?24:this.spin?30:10)),d=(q)=>{const e=(s[q]||0)-(o[q]||0);o[q]=(o[q]||0)+e*k;return abs(e)};const r=abs(log(s.D/o.D));o.D=exp(log(o.D)+(log(s.D)-log(o.D))*k);
        const e=max(d('x')/o.D,d('z')/o.D,d('h')/o.D,d('a'),d('p'),d('f')*.02,r);if(e>2e-5)mv=true;else Object.assign(o,{h:0},s)}
    }
    if(mv)this.apply();return mv;
  }
  apply(){
    const W=this.W,c=W.cam,s=this.s,g=W.g,ty=g.at(s.x,s.z);c.aspect=W.w/W.h;if(this.ext){this.ext(c);this.on.move();return}   // riding on a drone flight
    if(this.air){const o=this.o;this.place(c,o);U.uAz.value.set(cos(o.a),sin(o.a));U.uCam.value.copy(c.position);const gx=cl(c.position.x,-820,820),gz=cl(c.position.z,-320,320);U.uTall.value=cl(.62/max(.2,sin(o.p)),1,1.75);this.on.move();return}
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
  zoomAir(px,py,k){
    const s=this.s,c=this.vc,D0=s.D,y=this.W.g.at(s.x,s.z);this.place(c,s);const a=this.on_(c,px,py,y);s.w=s.D=cl(k<1?max(D0*k,min(D0,this.reach(s.x,s.z,s.a))):D0*k,this.minD||60,this.maxD||2600);s.p+=(this.low(s.D)-this.low(D0))*.9;s.h=(s.h||0)*min(1,k);if(s.f!==this.home.f&&k>1)s.f+=(this.home.f-s.f)*.12;this.limits();this.place(c,s);const b=this.on_(c,px,py,y);
    if(a&&b){let dx=a[0]-b[0],dz=a[1]-b[1];const m=hypot(dx,dz),l=abs(D0-s.D)*1.6+1;if(m>l){dx*=l/m;dz*=l/m}s.x+=dx;s.z+=dz;this.limits()}
  }
  // where a point of the screen lies on a level plane, for any camera
  on_(c,px,py,y){this.ray.setFromCamera(new THREE.Vector2(px/this.W.w*2-1,1-py/this.W.h*2),c);const r=this.ray.ray;if(r.direction.y>-.05)return null;const t=(y-r.origin.y)/r.direction.y;return t>0&&t<5000?[r.origin.x+r.direction.x*t,r.origin.z+r.direction.z*t]:null}
  // metres of land under one pixel of height, straight ahead
  gain(py){const s=this.s,i=this.ins,H=this.W.h,f=H/2/Math.tan(s.f*PI/360),q=Math.atan((py-H/2+(i.b-i.t)/2)/f),t=max(.13,s.p+q);return min(s.D*sin(s.p)/sin(t)**2*cos(q)**2/f,2.6*s.D/H)}
  zoomAt(px,py,k){if(this.air)return this.zoomAir(px,py,k);const s=this.s,y=this.W.g.at(s.x,s.z),a=this.plane(px,py,y);if(this.minD&&k<1&&s.D*k<this.minD){this.over=(this.over||1)*min(1,s.D*k/this.minD);if(this.over<.88){this.over=1;if(this.on.deep&&this.on.deep(px,py))return}}else this.over=1;s.D*=k;this.limits();this.apply();const b=this.plane(px,py,y);if(a&&b){const w=cl(1.6-s.p,.4,1);s.x+=(a[0]-b[0])*w;s.z+=(a[1]-b[1])*w;this.limits();this.apply()}}
  turning(){return this.s.D>this.home.D*.62}
  bind(){
    const el=this.el,P=this.pt,xy=e=>{const r=el.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};let g=null,last=0,lx=0,ly=0,tap=null;
    const start=()=>{const a=[...P.values()];this.v={x:0,z:0,a:0,p:0};if(a.length===1){const [x,y]=a[0].c;const s=this.s;g={n:1,x,y,x0:x,y0:y,s:{...s},turn:a[0].b===2||a[0].b===1||a[0].sh||!this.air&&this.turning(),y0g:this.W.g.at(s.x,s.z),t:performance.now()};g.g=this.plane(x,y,g.y0g)}
      else if(a.length>1){const [p,q]=[a[0].c,a[1].c];g={n:2,d:hypot(p[0]-q[0],p[1]-q[1]),r:Math.atan2(q[1]-p[1],q[0]-p[0]),mx:(p[0]+q[0])/2,my:(p[1]+q[1])/2,mode:0,mx0:(p[0]+q[0])/2,my0:(p[1]+q[1])/2,d0:hypot(p[0]-q[0],p[1]-q[1]),r0:Math.atan2(q[1]-p[1],q[0]-p[0])}}};
    // the real place under the fingers
    const air=(c,now,e)=>{const s=this.s,v=this.v;
      if(g.n===1){if(tap&&tap.ok)return;if(this.ext){if(!this.on.grab||!this.on.grab())return;g.x=c[0];g.y=c[1];g.t=now;return}
        let dx=c[0]-g.x,dy=c[1]-g.y;const dt=max(8,now-g.t)/1000;g.t=now;g.x=c[0];g.y=c[1];const kx=(e.pointerType==='touch'?2.1:1.9)/max(380,min(this.W.w,1000));
        if(g.turn){const ky=1.5/max(500,this.W.h);s.a-=dx*kx;s.p+=dy*ky;v.a=v.a*.5-.5*dx*kx/dt;v.p=v.p*.5+.5*dy*ky/dt;v.x=v.z=0;this.limits();this.on.wake();return}
        // mostly sideways: only turn. mostly up or down: only fly on. a long move the other way frees both
        g.sx=(g.sx||0)+dx;g.sy=(g.sy||0)+dy;if(!g.ax){const X=abs(g.sx),Y=abs(g.sy);if(max(X,Y)<5)return;g.ax=X>1.4*Y?'x':Y>1.4*X?'y':'b';this.on.moved&&this.on.moved();dx=g.sx;dy=g.sy;g.sx=g.sy=0}
        else if(g.ax==='x'){if(abs(g.sy)>70)g.ax='b';else dy=0;if(abs(dx)>abs(g.sy)*.02)g.sy*=.97}else if(g.ax==='y'){if(abs(g.sx)>60)g.ax='b';else dx=0;g.sx*=.97}
        const m=dy*(this.gain(c[1])+this.gain(c[1]-dy))/2,fx=-sin(s.a),fz=-cos(s.a);s.a-=dx*kx;s.x+=fx*m;s.z+=fz*m;s.h=(s.h||0)*exp(-abs(dy)*.01);v.a=v.a*.5-.5*dx*kx/dt;v.x=v.x*.5+.5*fx*m/dt;v.z=v.z*.5+.5*fz*m/dt;v.p=0;this.limits()}
      else{if(this.ext&&(!this.on.grab||!this.on.grab()))return;const a=[...P.values()];if(a.length<2)return;const p=a[0].c,q=a[1].c,d=hypot(p[0]-q[0],p[1]-q[1]),r=Math.atan2(q[1]-p[1],q[0]-p[0]),mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;
        if(!g.mode){if(abs(d-g.d0)>10||abs(wrap(r-g.r0))*d>12)g.mode=1;else if(abs(my-g.my0)>12&&abs(my-g.my0)>1.4*abs(mx-g.mx0))g.mode=2;else if(abs(mx-g.mx0)>10)g.mode=1;else return}
        if(g.mode===2){s.p+=(my-g.my)*.0045;s.a-=(mx-g.mx)*1.4/max(380,min(this.W.w,1000));this.limits();if(abs(d-g.d0)>46)g.mode=1}
        else{const y=this.W.g.at(s.x,s.z),D0=s.D,C=this.vc;this.place(C,s);const w=this.on_(C,g.mx,g.my,y);s.a+=wrap(r-g.r);{const k=g.d/max(1,d);s.w=s.D=cl(k<1?max(D0*k,min(D0,this.reach(s.x,s.z,s.a))):D0*k,this.minD||60,this.maxD||2600)}s.p+=(this.low(s.D)-this.low(D0))*.9;s.h=(s.h||0)*.95;this.limits();this.place(C,s);const w2=this.on_(C,mx,my,y);if(w&&w2){const m=hypot(w[0]-w2[0],w[1]-w2[1]),k=min(1,s.D*.4/max(1,m));s.x+=(w[0]-w2[0])*k;s.z+=(w[1]-w2[1])*k;this.limits()}}
        g.d=d;g.r=r;g.mx=mx;g.my=my}
      this.on.wake()};
    el.addEventListener('contextmenu',e=>e.preventDefault());
    el.addEventListener('pointerdown',e=>{if(this.on.lock&&this.on.lock())return;try{el.setPointerCapture(e.pointerId)}catch(_){}const c=xy(e);P.set(e.pointerId,{c,b:e.button,sh:e.shiftKey||e.ctrlKey});this.spin=false;this.idle=0;const moving=!!this.tw&&!this.ext;if(moving)this.tw=null;if(this.air&&!this.ext){const w=moving?this.o.D:this.s.w||this.o.D;Object.assign(this.s,this.o);this.s.w=w}if(P.size===1)tap={x:c[0],y:c[1],t:performance.now(),ok:e.button===0};else tap=null;start();this.on.touch();this.on.wake()});
    el.addEventListener('pointermove',e=>{
      const c=xy(e),o=P.get(e.pointerId);if(!o){this.on.hover(c[0],c[1],e.pointerType);return}
      const now=performance.now();o.c=c;if(tap&&hypot(c[0]-tap.x,c[1]-tap.y)>(e.pointerType==='touch'?9:5))tap.ok=false;if(!g)return;const s=this.s;
      if(this.air){air(c,now,e);return}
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
    const up=e=>{const o=P.get(e.pointerId);if(!o)return;P.delete(e.pointerId);const now=performance.now();if(!this.air&&this.ext&&this.on.look&&!P.size)this.on.look(0,0,false,0,now-(g&&g.t||now)>70);if(P.size)start();else{if(g&&g.n===1&&now-g.t>70)this.v={x:0,z:0,a:0,p:0};if(this.st)this.v={x:0,z:0,a:0,p:0};g=null;
        if(tap&&tap.ok&&e.type==='pointerup'&&now-tap.t<420){const [x,y]=[tap.x,tap.y];if(this.air&&now-last<310&&hypot(x-lx,y-ly)<34&&!this.ext){last=0;this.on.dbl();const s={...this.s},w=this.hit(x,y);if(w){const D=cl(s.D*.45,this.minD||60,9999);this.fly({x:s.x+(w[0]-s.x)*.75,z:s.z+(w[1]-s.z)*.75,D,p:s.p+(this.low(D)-this.low(s.D))*.9},{ms:750,flat:true})}}else if(now-last<310&&hypot(x-lx,y-ly)<34&&this.ext&&this.on.zoom){last=0;this.on.dbl();this.on.tapZoom&&this.on.tapZoom(x,y)}else if(now-last<310&&hypot(x-lx,y-ly)<34&&!this.st&&!this.ext){last=0;this.on.dbl();const s={...this.s},w=this.hit(x,y);if(w&&this.minD&&s.D*.5<this.minD*.8&&this.on.deep&&this.on.deep(x,y)){}else if(w)this.fly({x:s.x+(w[0]-s.x)*.6,z:s.z+(w[1]-s.z)*.6,D:cl(s.D*.5,this.minD||60,9999)},{ms:520,flat:true})}else{last=now;lx=x;ly=y;this.on.tap(x,y,e.pointerType)}}}
      tap=null;this.on.wake()};
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    el.addEventListener('wheel',e=>{e.preventDefault();if(this.on.lock&&this.on.lock())return;const c=xy(e),k=exp(cl(e.deltaY*(e.deltaMode===1?18:1),-240,240)*(e.ctrlKey?.008:.0014));if(this.air){if(this.ext&&(!this.on.grab||!this.on.grab()))return;this.spin=false;if(this.tw){this.tw=null;Object.assign(this.s,this.o);this.s.w=this.o.D}const sx=e.shiftKey?0:e.deltaX*(e.deltaMode===1?18:1);if(abs(sx)>abs(e.deltaY)*1.3&&!e.ctrlKey){this.s.a+=sx*.0022}else this.zoomAir(c[0],c[1],k);this.on.touch();this.on.wake();return}if(this.ext){if(this.on.zoom)this.on.zoom(c[0],c[1],1/k);this.on.wake();return}this.spin=false;this.tw=null;if(this.st){this.st.f=cl(this.st.f*k,28,80);this.apply()}else this.zoomAt(c[0],c[1],k);this.on.touch();this.on.wake()},{passive:false});
    el.addEventListener('keydown',e=>{if(this.air){const s=this.s,k=e.key,m=s.D*.12,fx=-sin(s.a),fz=-cos(s.a);if(!/^(Arrow(Left|Right|Up|Down)|\+|=|-)$/.test(k)||e.metaKey||e.altKey)return;e.preventDefault();if(this.ext&&(!this.on.grab||!this.on.grab()))return;this.spin=false;if(this.tw){this.tw=null;Object.assign(this.s,this.o);this.s.w=this.o.D}
      if(k==='ArrowLeft')s.a-=.16;else if(k==='ArrowRight')s.a+=.16;else if(k==='ArrowUp'){if(e.shiftKey)s.p+=.08;else{s.x+=fx*m;s.z+=fz*m}}else if(k==='ArrowDown'){if(e.shiftKey)s.p-=.08;else{s.x-=fx*m;s.z-=fz*m}}else this.zoomAir(this.W.w/2-(this.ins.r-this.ins.l)/2,this.W.h/2-(this.ins.b-this.ins.t)/2,k==='-'?1.3:.77);this.limits();this.on.touch();this.on.wake();return}
      if(this.ext){this.on.key&&this.on.key(e);return}const s=this.s,k=e.key,m=s.D*.08;let h=true;if(this.st){if(k==='ArrowLeft')this.st.a+=.12;else if(k==='ArrowRight')this.st.a-=.12;else if(k==='ArrowUp')this.st.p=min(1,this.st.p+.08);else if(k==='ArrowDown')this.st.p=max(-1.1,this.st.p-.08);else h=false}
      else if(k==='+'||k==='=')s.D*=.8;else if(k==='-')s.D*=1.25;else if(k==='ArrowLeft'){if(e.shiftKey)s.a-=.12;else{s.x-=cos(s.a)*m;s.z+=sin(s.a)*m}}else if(k==='ArrowRight'){if(e.shiftKey)s.a+=.12;else{s.x+=cos(s.a)*m;s.z-=sin(s.a)*m}}else if(k==='ArrowUp'){if(e.shiftKey)s.p+=.08;else{s.x-=sin(s.a)*m;s.z-=cos(s.a)*m}}else if(k==='ArrowDown'){if(e.shiftKey)s.p-=.08;else{s.x+=sin(s.a)*m;s.z+=cos(s.a)*m}}else h=false;
      if(h){e.preventDefault();this.spin=false;this.tw=null;this.limits();this.apply();this.on.wake()}});
  }
}
