// A drone film as a layer over the 3D scene, seen from exactly the place where the drone was at that moment.
// So the view can fly into a film, and at any moment the scene takes over again at the same spot.
import * as THREE from 'three';
import {U} from './world.js';
const {PI,min,max,abs,hypot,sin,cos,atan,atan2,exp,log}=Math,ASP=16/9,cl=(v,a,b)=>v<a?a:v>b?b:v,f1=v=>({value:v}),V3=THREE.Vector3,Q4=THREE.Quaternion,M3=THREE.Matrix3,M4=THREE.Matrix4;
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,sm=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},wrap=a=>{a=(a+PI)%(2*PI);return a<0?a+PI:a-PI};
// the film lies on a plane through the ground around the plot: while the view still moves, it moves with the land
const VS='varying vec2 s;void main(){s=position.xy;gl_Position=vec4(position.xy,0.,1.);}',FS=`varying vec2 s;uniform mat4 uPI;uniform mat3 uCR,uR;uniform vec3 uCP,uC,uPL,uL;uniform sampler2D uT;uniform float uK,uSoft;
void main(){vec4 p=uPI*vec4(s,-1.,1.);vec3 d=uCR*(p.xyz/p.w);float dn=d.y-uPL.x*d.x-uPL.y*d.z,h=uCP.y-uPL.x*uCP.x-uPL.y*uCP.z-uPL.z,t=dn<-1e-5?max(0.,-h/dn):1e7;
 vec3 q=uR*(t<3e4?uCP+d*t-uC:d);float v=-q.z;vec2 n=q.xy/max(1e-4,-q.z);n*=(1.+uL.y*min(dot(n,n),1.5))*uL.x;vec2 o=max(abs(n)-vec2(.5,${(.5/ASP).toFixed(6)}),0.);float c=v>0.?1.-smoothstep(0.,.03,length(o)):0.;
 gl_FragColor=vec4(texture2D(uT,clamp(vec2(n.x+.5,.5-n.y*${ASP.toFixed(6)}),.002,.998)).rgb,uK*mix(1.,c,uSoft));if(gl_FragColor.a<.004)discard;}`;
export class Film{
  // h: free() tells which part of the screen the film has to fill and where its plot belongs
  constructor(W,cam,h){
    this.W=W;this.cam=cam;this.h=h;this.on=false;this.cur=null;this.tr=null;this.gh=null;this.fr=null;this.foc=null;this.vw={S:0,u:.5,v:.5};
    const u=this.u={uPI:f1(new M4()),uCR:f1(new M3()),uR:f1(new M3()),uCP:f1(new V3()),uC:f1(new V3()),uPL:f1(new V3()),uL:f1(new V3()),uT:f1(null),uK:f1(1),uSoft:f1(0)},g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
    const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS,transparent:true,depthTest:false,depthWrite:false}));m.frustumCulled=false;this.sc=new THREE.Scene();this.sc.add(m);
  }
  // a point on the land
  F(x,z){return new V3(x,this.W.g.at(x,z),z)}
  // which film is there, and how much of it
  film(){const g=this.gh;if(g)return {P:g.P,k:g.k*(1-sm(0,1,g.t))};if(!this.on)return null;const T=this.tr,P=T?T.P:this.cur;return P?{P,k:T?sm(.28,.94,ease(T.t)):1}:null}
  paint(f){const u=this.u,c=this.W.cam,P=f.P,m=c.layers.mask;c.layers.set(0);u.uPI.value.copy(c.projectionMatrixInverse);u.uCR.value.setFromMatrix4((this.m0||(this.m0=new M4())).makeRotationFromQuaternion(c.quaternion));u.uCP.value.copy(c.position);u.uR.value.copy(P.R);u.uC.value.copy(P.p);u.uL.value.copy(P.L);u.uT.value=P.tex;u.uK.value=f.k;u.uSoft.value=f.k<1?1:0;this.W.r.render(this.sc,c);c.layers.mask=m}
  // place of a point in the film: 0..1 from the left and from the top
  see(P,F){const q=F.clone().sub(P.p).applyMatrix3(P.R),z=-q.z;if(z<4)return null;const x=q.x/z,y=q.y/z,d=(1+P.L.y*min(x*x+y*y,1.5))*P.L.x;return {u:x*d+.5,v:.5-y*d*ASP}}
  /* ---- the film fills the free part of the screen, with its plot as near to the middle as it can be ---- */
  lo(){const R=this.fr,w=R.W-R.l-R.r,h=R.H-R.t-R.b;return max(w,h*ASP)*1.012}
  mid(){const R=this.fr;return [(R.cl+R.W-R.cr)/2,(R.ct+R.H-R.cb)/2]}
  aim(P,F){const q=F&&this.see(P,F);return {S:this.lo(),u:q?q.u:.5,v:q?q.v:.5}}
  // middle of the film on the screen: no empty edges
  put(a){const R=this.fr,m=.994*.5*a.S,n=m/ASP,[cx,cy]=this.mid();return [cl(cx+(.5-a.u)*a.S,R.W-R.r-m,R.l+m),cl(cy+(.5-a.v)*a.S/ASP,R.H-R.b-n,R.t+n)]}
  // size and middle of a film on the screen, before it is shown
  frame(P,F){this.fr={...this.h.free()};const a=this.aim(P,F);return [a.S,...this.put(a)]}
  clamp(){const v=this.vw,[cx,cy]=this.mid();v.S=this.lo();const [x,y]=this.put(v);v.u=.5-(x-cx)/v.S;v.v=.5-(y-cy)*ASP/v.S;return [x,y]}
  proj(P,S,ox,oy,m){const W=this.W,n=2,f=9000,a=2*P.L.x*S;return m.set(a/W.w,0,1-2*ox/W.w,0,0,a/W.h,2*oy/W.h-1,0,0,0,-(f+n)/(f-n),-2*f*n/(f-n),0,0,-1,0)}
  /* ---- in and out ---- */
  // fly from wherever the view is now into the film, which may already be running
  show(P,F,o={}){
    const c=this.W.cam;this.gh=null;this.foc=F;this.fr={...this.h.free()};this.vw=this.aim(P,F);this.tr={P,from:{p:c.position.clone(),q:c.quaternion.clone(),m:c.projectionMatrix.clone()},t:0,ms:this.h.still()?0:o.ms||1100,F:F.clone(),run:o.run};
    this.on=true;this.cam.tw=null;this.cam.spin=false;this.cam.ext=c=>this.drive(c);this.plane(F);this.h.enter();if(!this.tr.ms)this.land();this.h.wake();
  }
  land(){this.cur=this.tr.P;this.tr=null;this.cam.apply()}
  // the hand takes over: the last moment of the film lies on the land for a blink longer, while the scene already follows the hand
  drop(ms=460){if(!this.on)return;const f=this.film(),P=f&&f.P;this.tr=null;this.on=false;this.cur=null;this.foc=null;this.cam.ext=null;U.uTall.value=1;this.gh=P&&f.k>.02?{P:{p:P.p.clone(),q:P.q.clone(),R:P.R.clone(),L:P.L,tex:P.tex},k:f.k,t:0,ms:this.h.still()?1:ms}:null;this.h.left();this.h.wake()}
  plane(F){const g=this.W.g,r=45,a=(g.at(F.x+r,F.z)-g.at(F.x-r,F.z))/(2*r),b=(g.at(F.x,F.z+r)-g.at(F.x,F.z-r))/(2*r);let s=0,n=0;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const x=F.x+i*15,z=F.z+j*15;s+=g.at(x,z)-a*x-b*z;n++}this.u.uPL.value.set(a,b,s/n)}
  // the camera rides on the film
  drive(c){
    const T=this.tr,P=T?T.P:this.cur,[ox,oy]=this.clamp(),m=this.proj(P,this.vw.S,ox,oy,this.m1||(this.m1=new M4()));let p=P.p,q=P.q;
    if(T&&T.t<1){
      // around the plot and towards the drone at the same time
      const e=T.run?1-(1-T.t)**3:ease(T.t),F=T.F,A=T.from,a=A.p.clone().sub(F),b=P.p.clone().sub(F),ra=hypot(a.x,a.z),rb=hypot(b.x,b.z),t0=atan2(a.x,a.z),th=t0+wrap(atan2(b.x,b.z)-t0)*e,r=exp(log(max(1,ra))*(1-e)+log(max(1,rb))*e),hy=exp(log(max(1,a.y))*(1-e)+log(max(1,b.y))*e);
      p=new V3(F.x+r*sin(th),F.y+hy,F.z+r*cos(th));q=A.q.clone().slerp(P.q,e);const M=this.m2||(this.m2=new M4()),x=M.elements,u=A.m.elements,w=m.elements;for(let i=0;i<16;i++)x[i]=u[i]+(w[i]-u[i])*e;
      // the plot itself travels on a straight line across the screen
      const nd=(P,Q,E)=>{const v=F.clone().sub(P).applyQuaternion(Q.clone().invert());return v.z>-1?null:[(E[0]*v.x+E[8]*v.z)/-v.z,(E[5]*v.y+E[9]*v.z)/-v.z]},s0=nd(A.p,A.q,u),s1=nd(P.p,P.q,w),s=nd(p,q,x);if(s0&&s1&&s&&max(abs(s0[0]),abs(s0[1]))<1.6){x[8]+=s[0]-(s0[0]+(s1[0]-s0[0])*e);x[9]+=s[1]-(s0[1]+(s1[1]-s0[1])*e)}
      c.projectionMatrix.copy(M)}
    else c.projectionMatrix.copy(m);
    c.position.copy(p);c.quaternion.copy(q);c.projectionMatrixInverse.copy(c.projectionMatrix).invert();c.fov=2*atan(1/c.projectionMatrix.elements[5])*180/PI;c.near=2;c.far=9000;c.updateMatrixWorld();U.uCam.value.copy(c.position);
    const d=new V3(0,0,-1).applyQuaternion(c.quaternion),a=atan2(-d.x,-d.z);U.uAz.value.set(cos(a),sin(a));U.uTall.value=cl(.62/max(.2,-d.y),1,1.75);
  }
  // one step in time; true while something moves
  step(dt){
    if(this.gh){const g=this.gh;if(this.on||!this.W.wait||!this.W.wait()||(g.w=(g.w||0)+dt)>1.1)g.t+=dt*1000/g.ms;if(this.gh.t>=1)this.gh=null;if(!this.on)return true}if(!this.on)return false;
    let mv=false;const f=this.h.free(),R=this.fr;for(const k in f){const d=f[k]-R[k];if(abs(d)>.4){R[k]=k==='W'||k==='H'||this.h.still()?f[k]:R[k]+d*(1-exp(-dt*10));mv=true}else R[k]=f[k]}
    const T=this.tr;if(T){T.t=min(1,T.t+dt*1000/max(1,T.ms));mv=true;if(T.t>=1)this.land()}
    // on a narrow screen the film follows its plot
    else if(this.cur){const q=this.foc&&this.see(this.cur,this.foc),u=q&&q.u>0&&q.u<1?q.u:.5,v=q&&q.v>0&&q.v<1?q.v:.5,k=1-exp(-dt*2),o=this.vw.u,p=this.vw.v;this.vw.u+=(u-o)*k;this.vw.v+=(v-p)*k;this.clamp();if(abs(this.vw.u-o)+abs(this.vw.v-p)>1e-4)mv=true}
    if(mv)this.cam.apply();return mv;
  }
}
