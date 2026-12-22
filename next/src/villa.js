// A concept house that fits itself into the chosen plot: setbacks, street front, ground slope, terraces, roof.
import * as THREE from 'three';
import {inRing} from './data.js';
import {patch,U} from './world.js';
const {hypot,min,max,abs,sin,cos,atan2,PI,round}=Math,FL=3.35,f1=v=>({value:v});
export const STONES=[[.95,.93,.88],[.90,.82,.68],[.84,.71,.52],[.86,.72,.63]];
export const DEF={f:2,s:.62,r:0,c:1,p:1,t:1};
// a frame on the plot: u runs along the main street front, v points into the plot
export function plotFrame(p){
  const r=p.r,n=r.length/2;let ar=0;for(let i=0;i<n;i++){const j=(i+1)%n;ar+=r[2*i]*r[2*j+1]-r[2*j]*r[2*i+1]}const sg=ar>0?1:-1,E=[];
  for(let i=0;i<n;i++){const j=(i+1)%n,x0=r[2*i],z0=r[2*i+1],x1=r[2*j],z1=r[2*j+1],l=hypot(x1-x0,z1-z0);if(l<.3)continue;const ix=-(z1-z0)/l*sg,iz=(x1-x0)/l*sg;let st=0;for(const f of p.fr)if(ix*f[6]+iz*f[7]<-.93&&abs((f[4]-x0)*ix+(f[5]-z0)*iz)<2.2)st=f[3]||12;E.push({x0,z0,x1,z1,l,ix,iz,st})}
  const F=p.fr.filter(f=>f[3]).sort((a,b)=>b[3]*1.2+b[0]*.2-a[3]*1.2-a[0]*.2)[0]||p.fr[0];let vx=-F[6],vz=-F[7];
  // square up with the longest side that runs along or across the front
  const c=E.filter(e=>{const d=abs(e.ix*vx+e.iz*vz);return d>.93||d<.36}).sort((a,b)=>b.l-a.l)[0];if(c){let a=c.ix*vx+c.iz*vz;if(abs(a)>.7){vx=c.ix*Math.sign(a);vz=c.iz*Math.sign(a)}else{const q=(-c.iz)*vx+c.ix*vz;vx=-c.iz*Math.sign(q);vz=c.ix*Math.sign(q)}}
  const ux=vz,uz=-vx;return {E,F,ux,uz,vx,vz,o:[F[4],F[5]],P:[...Array(n).keys()].map(i=>[r[2*i],r[2*i+1]])};
}
// shortest distance between a rectangle (centre 0,0) and a segment
const segRect=(ax,ay,bx,by,w,d)=>{let t0=0,t1=1;const dx=bx-ax,dy=by-ay;for(const [p,q] of [[-dx,ax+w],[dx,w-ax],[-dy,ay+d],[dy,d-ay]]){if(abs(p)<1e-9){if(q<0){t0=2}}else{const r=q/p;if(p<0)t0=max(t0,r);else t1=min(t1,r)}}if(t0<=t1)return 0;
  const pr=(x,y)=>hypot(max(abs(x)-w,0),max(abs(y)-d,0));let m=min(pr(ax,ay),pr(bx,by));const l=dx*dx+dy*dy;for(const [x,y] of [[-w,-d],[w,-d],[w,d],[-w,d]]){const t=max(0,min(1,((x-ax)*dx+(y-ay)*dy)/l));m=min(m,hypot(ax+dx*t-x,ay+dy*t-y))}return m};
export function plan(p,opt){
  const fr=plotFrame(p),{ux,uz,vx,vz,o,E}=fr,L=(x,z)=>[(x-o[0])*ux+(z-o[1])*uz,(x-o[0])*vx+(z-o[1])*vz],Q=fr.P.map(q=>L(q[0],q[1])),ring=Q.flat();
  const ed=E.map(e=>{const a=L(e.x0,e.z0),b=L(e.x1,e.z1);return {a,b,nu:e.ix*ux+e.iz*uz,nv:e.ix*vx+e.iz*vz,s:e.st?4:3}});
  const u0=min(...Q.map(q=>q[0])),u1=max(...Q.map(q=>q[0])),v0=min(...Q.map(q=>q[1])),v1=max(...Q.map(q=>q[1]));
  const fits=(cu,cv,w,d)=>{if(!inRing(ring,cu,cv))return false;for(const e of ed){const k=(cu-e.a[0])*e.nu+(cv-e.a[1])*e.nv-abs(e.nu)*w/2-abs(e.nv)*d/2;if(k<e.s-.01&&segRect(e.a[0]-cu,e.a[1]-cv,e.b[0]-cu,e.b[1]-cv,w/2,d/2)<e.s-.01)return false}return true};
  const place=(A,g=.8)=>{let b=null;for(const k of [1.45,1.25,1.05,1.7,.88,2,.72,.6,2.4]){const w=Math.sqrt(A*k),d=A/w;if(d<7.2||w<7.2)continue;for(let cv=v0+d/2;cv<=v1-d/2+.01;cv+=g)for(let cu=u0+w/2;cu<=u1-w/2+.01;cu+=g)if(fits(cu,cv,w,d)){const s=cv*1+abs(cu-(u0+u1)/2)*.35+abs(k-1.3)*5;if(!b||s<b.s)b={s,cu,cv,w,d}}}return b};
  const area=p.a||p.wh[0]*p.wh[1]*p.sq;let lo=60,hi=min(area*.52,620);if(p._mx===undefined){for(let i=0;i<8;i++){const m=(lo+hi)/2;if(place(m,1.1))lo=m;else hi=m}p._mx=lo}lo=p._mx;
  const amax=Math.floor(lo/5)*5,amin=max(80,Math.ceil(amax*.42/5)*5),A=round((amin+(amax-amin)*opt.s)/5)*5,h=place(A)||place(lo);if(!h)return null;
  const top=opt.f===3?.52:1,total=round(A*min(opt.f,2)+(opt.f===3?A*top:0)-(opt.f>1?h.w*.36*3:0));
  return {fr,h,A,amin,amax,total,area,garden:max(0,round(area-A-(opt.p?28:0))),cover:round(A/area*100)};
}
class Mesher{
  constructor(){this.P=[];this.N=[];this.U=[];this.M=[];this.S=[];this.B=[];this.I=[];this.b=0}
  quad(a,b,c,d,n,uv,m,s){const o=this.P.length/3;for(const q of [a,b,c,d])this.P.push(...q);for(let i=0;i<4;i++){this.N.push(...n);this.U.push(...uv[i]);this.M.push(m);this.S.push(s);this.B.push(this.b)}const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],x=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];if(x[0]*n[0]+x[1]*n[1]+x[2]*n[2]>=0)this.I.push(o,o+1,o+2,o,o+2,o+3);else this.I.push(o,o+2,o+1,o,o+3,o+2)}
  tri(a,b,c,uv,m,s){const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=hypot(...n)||1;n=n.map(v=>v/l);let q=[a,b,c],u=uv;if(n[1]<0){n=n.map(v=>-v);q=[a,c,b];u=[uv[0],uv[2],uv[1]]}const o=this.P.length/3;for(let i=0;i<3;i++){this.P.push(...q[i]);this.N.push(...n);this.U.push(...u[i]);this.M.push(m);this.S.push(s);this.B.push(this.b)}this.I.push(o,o+1,o+2)}
  geo(){const g=new THREE.BufferGeometry(),a=(k,v,n)=>g.setAttribute(k,new THREE.Float32BufferAttribute(v,n));a('position',this.P,3);a('normal',this.N,3);a('aU',this.U,2);a('aM',this.M,1);a('aS',this.S,1);a('aB',this.B,1);g.setIndex(this.I);return g}
}
export class Villa{
  constructor(W){this.W=W;this.g=new THREE.Group();this.g.visible=false;W.scene.add(this.g);this.k=1;
    this.yU={uH:f1(new THREE.Vector4()),uF:f1(new THREE.Vector4()),uO:f1(new THREE.Vector2()),uPool:f1(new THREE.Vector4()),uDr:f1(new THREE.Vector3()),uIn:f1(1)};
    this.yM=patch(new THREE.MeshLambertMaterial({polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),{key:'yard',u:this.yU,fp:'uniform vec4 uH,uF,uPool;uniform vec2 uO;uniform vec3 uDr;float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}',
      fc:`vec2 q=vW.xz-uO;vec2 p=vec2(dot(q,uF.xy),dot(q,uF.zw));float px=length(fwidth(vW.xz))*.7+.01;
      vec3 k=vec3(.27,.40,.13);float st=sin(p.y*2.1);k*=1.+.07*smoothstep(-.2,.2,st)+(vn(vW.xz*.9)-.5)*.22+(vn(vW.xz*4.)-.5)*.10;
      float h=bx(p-uH.xy,uH.zw);float path=1.-smoothstep(-px,px,h-2.0);vec2 dq=vec2(p.x-uDr.x,p.y-uDr.z*.5);path=max(path,1.-smoothstep(-px,px,bx(dq,vec2(uDr.y,uDr.z*.5+.6))));
      float walk=1.-smoothstep(-px,px,bx(vec2(p.x-uH.x,p.y-uH.y*.5),vec2(.85,uH.y*.5+.6)));path=max(path,walk);
      vec2 til=abs(fract(vW.xz*.0+p/1.2)-.5);vec3 pv=vec3(.80,.73,.61)*(.94+.1*h21(floor(p/1.2)));pv*=1.-.13*smoothstep(.46,.49,max(til.x,til.y))*(1.-smoothstep(.15,.6,px));k=mix(k,pv,path);
      float bed=smoothstep(.0,.25,-abs(h-2.35)+.32)*(1.-path);k=mix(k,mix(vec3(.16,.30,.09),vec3(.75,.30,.38),step(.62,vn(vW.xz*3.1))),bed*.9);
      float wq=0.;if(uPool.z>0.){float d=bx(p-uPool.xy,uPool.zw);k=mix(k,vec3(.88,.83,.73),1.-smoothstep(-px,px,d-1.5));float w=1.-smoothstep(-px,px,d);wq=w;float c=vn(p*1.7+uTime*.45)+vn(p*2.9-uTime*.33);vec3 wa=mix(vec3(.05,.42,.52),vec3(.10,.60,.68),smoothstep(-2.2,.0,d));wa=mix(wa,vec3(.8,.97,1.),smoothstep(1.18,1.5,c)*.6);k=mix(k,wa,w);}
      diffuseColor.rgb=k;float sh=1.-.45*exp(-max(h,0.)*.55);ao0=mix(aoAt(vW.xz),1.,.6)*sh;`,fe:'{totalEmissiveRadiance+=wq*vec3(.03,.42,.52)*uNight*1.5;float l=exp(-max(h,0.)*.30)*uWin;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.0,.66,.34)*.8;}'});
  }
  clear(){for(const c of [...this.g.children]){this.g.remove(c);if(c.geometry&&!c.userData.keep)c.geometry.dispose()}}
  show(id,p,opt){
    const W=this.W,g=W.g,pl=plan(p,opt);this.clear();this.g.visible=!!pl;this.pl=pl;if(!pl)return null;
    const {fr,h}=pl,{ux,uz,vx,vz,o}=fr,X=(u,v,y)=>[o[0]+u*ux+v*vx,y,o[1]+u*uz+v*vz],gy=(u,v)=>{const q=X(u,v,0);return g.at(q[0],q[2])};
    const {cu,cv,w,d}=h,cs=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>gy(cu+a*w/2,cv+b*d/2)),lo=min(...cs)-1,front=(cs[0]+cs[1])/2,y=max(front,(front+max(...cs))/2)+.35,sd=253+opt.c*0,S=252;
    const m=new Mesher();m.b=lo;U.uVS.value.setRGB(...STONES[opt.c]);
    const N=(du,dv)=>[du*ux+dv*vx,0,du*uz+dv*vz];
    // a box in the house frame: a..b along the front, c..e into the plot
    const box=(a,b,c,e,y0,y1,mt,tp,sk='')=>{const F=[[a,c,b,c,0,-1],[b,c,b,e,1,0],[b,e,a,e,0,1],[a,e,a,c,-1,0]];F.forEach(([p0,q0,p1,q1,nu,nv],i)=>{if(sk.includes(i))return;const L=hypot(p1-p0,q1-q0),k=mt===0&&L>1.7?max(1,round(L/3.6)):(mt===0?0:L);m.quad(X(p0,q0,y0),X(p0,q0,y1),X(p1,q1,y1),X(p1,q1,y0),N(nu,nv),[[0,y0-y],[0,y1-y],[k,y1-y],[k,y0-y]],mt,S)});if(tp!=null)m.quad(X(a,c,y1),X(b,c,y1),X(b,e,y1),X(a,e,y1),[0,1,0],[[a,c],[b,c],[b,e],[a,e]],tp,S)};
    const rail=(a,b,c,e,yy,sides)=>{const t=.22,H=.95;if(sides.includes('f'))box(a,b,c,c+t,yy,yy+H,3,3);if(sides.includes('b'))box(a,b,e-t,e,yy,yy+H,3,3);if(sides.includes('l'))box(a,a+t,c,e,yy,yy+H,3,3);if(sides.includes('r'))box(b-t,b,c,e,yy,yy+H,3,3)};
    const hip=(a,b,c,e,yy)=>{const ov=.55,sl=.44;a-=ov;b+=ov;c-=ov;e+=ov;const wu=b-a,dv=e-c,r=min(wu,dv)/2,H=r*sl,y0=yy-.12;box(a,b,c,e,y0-.16,y0,3,null);
      const A=X(a,c,y0),B=X(b,c,y0),C=X(b,e,y0),D=X(a,e,y0);if(wu>=dv){const p=X(a+r,c+r,y0+H),q=X(b-r,c+r,y0+H);const f=(t,...k)=>k;const T=(P,uv)=>m.tri(P[0],P[1],P[2],uv,1,S);T([A,B,q],[[0,0],[wu,0],[wu-r,r]]);T([A,q,p],[[0,0],[wu-r,r],[r,r]]);T([C,D,p],[[0,0],[wu,0],[wu-r,r]]);T([C,p,q],[[0,0],[wu-r,r],[r,r]]);T([B,C,q],[[0,0],[dv,0],[r,r]]);T([D,A,p],[[0,0],[dv,0],[r,r]])}
      else{const p=X(a+r,c+r,y0+H),q=X(a+r,e-r,y0+H),T=(P,uv)=>m.tri(P[0],P[1],P[2],uv,1,S);T([B,C,q],[[0,0],[dv,0],[dv-r,r]]);T([B,q,p],[[0,0],[dv-r,r],[r,r]]);T([D,A,p],[[0,0],[dv,0],[dv-r,r]]);T([D,p,q],[[0,0],[dv-r,r],[r,r]]);T([A,B,p],[[0,0],[wu,0],[r,r]]);T([C,D,q],[[0,0],[wu,0],[r,r]])}return y0+H};
    const a=cu-w/2,b=cu+w/2,c=cv-d/2,e=cv+d/2,n=opt.f,y1=y+FL,y2=y+2*FL,tu=w*.36,td=3,tile=opt.r===0;
    box(a,b,c,e,lo,y1,0,2);                                   // ground floor on a stone base that follows the slope
    // entrance: two columns and a slab, wide glass beside it
    const eu=cu-w*.13;box(eu-1.9,eu+1.9,c-1.7,c+.02,y+2.75,y+3.05,3,3);for(const s of [-1.65,1.65])box(eu+s-.17,eu+s+.17,c-1.6,c-1.26,lo,y+2.75,3,null);box(eu-1.95,eu+1.95,c-1.8,c+.02,lo,y+.02,3,3);{const gd=gy(eu,c-2.6);for(let i=0;i<8&&y-.17*(i+1)>gd+.03;i++)box(eu-1.3,eu+1.3,c-1.8-.33*(i+1),c-1.8-.33*i,lo,y-.17*(i+1),3,3)}box(eu-.62,eu+.62,c-.05,c+.02,y,y+2.35,9,null);
    const gl=(a0,a1,v0,y0,y3,nv)=>{const v=v0;m.quad(X(a0,v,y0),X(a0,v,y3),X(a1,v,y3),X(a1,v,y0),N(0,nv),[[0,0],[0,y3-y0],[a1-a0,y3-y0],[a1-a0,0]],8,S)};
    gl(eu+2.4,min(b-.5,eu+2.4+w*.30),c-.05,y+.12,y+2.7,-1);gl(cu-w*.28,cu+w*.28,e+.05,y+.1,y+2.75,1);
    let top=y1;
    if(n===1){if(tile)top=hip(a,b,c,e,y1);else{rail(a,b,c,e,y1,'fblr');top=y1+.95}}
    else{ // upper floor with a corner terrace over the street
      box(a,b-tu,c,e,y1,y2,0,2);box(b-tu,b,c+td,e,y1,y2,0,2,'3');m.quad(X(b-tu,c,y1),X(b-tu,c,y2),X(b-tu,c+td,y2),X(b-tu,c+td,y1),N(1,0),[[0,FL],[0,2*FL],[1,2*FL],[1,FL]],0,S);rail(b-tu,b,c,c+td,y1,'fr');gl(b-tu+.5,b-.5,c+td-.05,y1+.1,y1+2.6,-1);
      for(let i=0;i<5;i++)box(b-tu+.1,b-.05,c+.25+i*.62,c+.37+i*.62,y1+2.75,y1+2.9,9,9);box(b-.2,b-.05,c+.1,c+.25,y1,y1+2.75,9,null);box(b-tu,b,c+.08,c+.25,y1+2.6,y1+2.77,9,9);
      if(n===2){if(tile){top=hip(a,b-tu,c,e,y2);top=max(top,hip(b-tu-.3,b,c+td,e,y2-.02))}else{rail(a,b-tu,c,e,y2,'fbl');rail(b-tu,b,c+td,e,y2,'fbr');rail(b-tu-.22,b-tu,c,c+td,y2,'r');top=y2+.95;const q=[a+w*.62,c+d*.72];box(q[0]-2,q[0]+2,q[1]-1.7,q[1]+1.7,y2,y2+2.6,3,2)}}
      else{const y3=y2+2.95,a2=a+w*.08,b2=a+w*.70,c2=c+d*.32,e2=e-.02;rail(a,b-tu,c,e,y2,'fl');rail(b-tu,b,c+td,e,y2,'fr');rail(a,b,c,e,y2,'b');box(a2,b2,c2,e2,y2,y3,0,2);gl(a2+.8,b2-.8,c2-.05,y2+.1,y2+2.55,-1);for(let i=0;i<6;i++)box(a2,b2,c2-3.3+i*.62,c2-3.18+i*.62,y2+2.6,y2+2.74,9,9);for(const q of [a2+.1,b2-.25])box(q,q+.15,c2-3.3,c2-3.15,y2,y2+2.6,9,null);if(tile)top=hip(a2,b2,c2,e2,y3);else{rail(a2,b2,c2,e2,y3,'fblr');top=y3+.95}}
    }
    const mesh=new THREE.Mesh(m.geo(),W.houseM.material);mesh.castShadow=mesh.receiveShadow=true;mesh.customDepthMaterial=W.houseM.customDepthMaterial;mesh.frustumCulled=false;const hold=new THREE.Group();hold.position.y=lo;mesh.position.y=-lo;hold.add(mesh);this.g.add(hold);this.hold=hold;
    // yard drawn on the plot's own ground
    const tg=W.tileGeo(id),yard=new THREE.Mesh(tg,this.yM);yard.receiveShadow=true;yard.renderOrder=1;this.g.add(yard);
    this.yU.uH.value.set(cu,cv,w/2,d/2);this.yU.uF.value.set(ux,uz,vx,vz);this.yU.uO.value.set(o[0],o[1]);this.yU.uDr.value.set(b-1.7,1.75,cv);
    // pool: the largest free corner behind or beside the house
    this.pool=null;const inP=(u,v,r)=>{const q=X(u,v,0),k=[[-r[0],-r[1]],[r[0],-r[1]],[r[0],r[1]],[-r[0],r[1]]];return k.every(z=>{const s=X(u+z[0],v+z[1],0);return inRing(p.r,s[0],s[2])})};
    if(opt.p){let bs=null;for(const r of [[4.2,2.1],[2.1,4.2],[3.4,1.8],[1.8,3.4]]){for(let v=-1;v<48;v+=.8)for(let u=cu-34;u<cu+34;u+=.8){if(abs(u-cu)<w/2+r[0]+2.6&&abs(v-cv)<d/2+r[1]+2.6)continue;if(abs(u-(b-1.7))<r[0]+2.4&&v<cv)continue;if(!inP(u,v,[r[0]+1.9,r[1]+1.9]))continue;const s=(v>cv?0:14)+abs(u-cu)*.4+abs(v-(cv+d/2+r[1]+3.2))*.6;if(!bs||s<bs.s)bs={s,u,v,r}}if(bs)break}this.pool=bs}
    this.yU.uPool.value.set(...(this.pool?[this.pool.u,this.pool.v,...this.pool.r]:[0,0,0,0]));
    // garden wall with an opening for the drive
    const fm=new Mesher();fm.b=lo;const P=fr.P;for(let i=0;i<P.length;i++){const q=P[i],s=P[(i+1)%P.length],L=hypot(s[0]-q[0],s[1]-q[1]),k=max(1,round(L/3));for(let j=0;j<k;j++){const p0=[q[0]+(s[0]-q[0])*j/k,q[1]+(s[1]-q[1])*j/k],p1=[q[0]+(s[0]-q[0])*(j+1)/k,q[1]+(s[1]-q[1])*(j+1)/k],mx=(p0[0]+p1[0])/2-o[0],mz=(p0[1]+p1[1])/2-o[1],mu=mx*ux+mz*uz,mv=mx*vx+mz*vz;if(mv<cv-d/2&&(abs(mu-(b-1.7))<2.6||abs(mu-cu)<1.5))continue;
        const nx=(s[1]-q[1])/L,nz=-(s[0]-q[0])/L,ya=g.at(p0[0],p0[1]),yb=g.at(p1[0],p1[1]),t=.11,H=1.25;for(const sg of [1,-1])fm.quad([p0[0]+nx*t*sg,ya-.3,p0[1]+nz*t*sg],[p0[0]+nx*t*sg,ya+H,p0[1]+nz*t*sg],[p1[0]+nx*t*sg,yb+H,p1[1]+nz*t*sg],[p1[0]+nx*t*sg,yb-.3,p1[1]+nz*t*sg],[nx*sg,0,nz*sg],[[0,0],[0,1],[1,1],[1,0]],3,S);fm.quad([p0[0]+nx*t,ya+H,p0[1]+nz*t],[p1[0]+nx*t,yb+H,p1[1]+nz*t],[p1[0]-nx*t,yb+H,p1[1]-nz*t],[p0[0]-nx*t,ya+H,p0[1]-nz*t],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],3,S)}}
    if(fm.P.length){const f=new THREE.Mesh(fm.geo(),W.houseM.material);f.castShadow=f.receiveShadow=true;f.customDepthMaterial=W.houseM.customDepthMaterial;f.frustumCulled=false;this.g.add(f)}
    if(opt.t){const pts=[[],[]];let sd2=+id*7919;const rnd=()=>{sd2=(sd2*16807)%2147483647;return sd2/2147483647};
      for(let i=0;i<P.length;i++){const q=P[i],s=P[(i+1)%P.length],L=hypot(s[0]-q[0],s[1]-q[1]);for(let t=2.4;t<L-1.6;t+=3.3+rnd()*1.4){const x0=q[0]+(s[0]-q[0])*t/L,z0=q[1]+(s[1]-q[1])*t/L;let nx=-(s[1]-q[1])/L,nz=(s[0]-q[0])/L;if(!inRing(p.r,x0+nx*1.5,z0+nz*1.5)){nx=-nx;nz=-nz}const x=x0+nx*1.7,z=z0+nz*1.7;if(!inRing(p.r,x,z))continue;const mu=(x-o[0])*ux+(z-o[1])*uz,mv=(x-o[0])*vx+(z-o[1])*vz;if(mv<cv-d/2&&(abs(mu-(b-1.7))<3.6||abs(mu-cu)<2.6))continue;if(abs(mu-cu)<w/2+1.9&&abs(mv-cv)<d/2+1.9)continue;if(this.pool&&abs(mu-this.pool.u)<this.pool.r[0]+2.2&&abs(mv-this.pool.v)<this.pool.r[1]+2.2)continue;
          const k=rnd()<.55?1:0;pts[k].push([x,z,k?.95:1.75+rnd()*.5,k?4.6+rnd()*1.6:3.9+rnd()*1.3,rnd()*16])}}
      [1,2].forEach((ty,k)=>{if(!pts[k].length)return;const src=W.treeMs.find(q=>q.material===W.treeMats[ty]),G=new THREE.InstancedBufferGeometry();for(const n of ['position','normal','aK'])G.setAttribute(n,src.geometry.getAttribute(n));G.setIndex(src.geometry.index);const A=new Float32Array(pts[k].length*4),B=new Float32Array(pts[k].length*2);pts[k].forEach((q,i)=>{A.set([q[0],g.at(q[0],q[1]),q[1],q[4]],4*i);B.set([q[2],q[3]],2*i)});G.setAttribute('iP',new THREE.InstancedBufferAttribute(A,4));G.setAttribute('iS',new THREE.InstancedBufferAttribute(B,2));G.instanceCount=pts[k].length;const t=new THREE.Mesh(G,src.material);t.castShadow=t.receiveShadow=true;t.customDepthMaterial=src.customDepthMaterial;t.frustumCulled=false;this.g.add(t)})}
    this.top=top;this.base=y;W.dirtyShadow=true;return pl;
  }
  hide(){this.clear();this.g.visible=false;this.pl=null;this.W.dirtyShadow=true}
  grow(k){if(this.hold){const e=k>=1?1:(1-Math.pow(1-k,3))*(1+.10*sin(k*PI)*(1-k));this.hold.scale.y=max(.001,e);this.W.dirtyShadow=true}}
}
