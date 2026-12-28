// The living model: ground, houses, trees, light. Everything is built from model.bin.
import * as THREE from 'three';
import {decode,Ground,ux,uz,QX,OX,OZ} from './data.js';
import {sunAt,dir} from './sun.js';
const V3=THREE.Vector3,C=h=>new THREE.Color(h),f1=v=>({value:v});
export const U={uTime:f1(0),uNight:f1(0),uShade:f1(null),uPlot:f1(null),uCol:f1([]),uTint:f1(.8),uWin:f1(0),uLamp:f1(0),uGrow:f1(1),uCloud:f1(1),uAz:f1(new THREE.Vector2(1,0)),uSky:f1(C('#cfe3ee')),uLab:f1(1),uArea:f1(0),uFar:f1(0),uWalk:f1(0),uBlink:f1(0),uCam:f1(new V3()),uFogC:f1(C('#dfe8ea')),uFogK:f1(0),uCut:f1(0),uNear:f1(0),uWipe:f1(-1e9),uHm:f1(null),uHk:f1(new THREE.Vector2(0,0)),uTall:f1(1),uPx:f1(1),uVS:f1(new THREE.Color(.9,.82,.68))};
// in the real place: how much of the ground can be seen at this pixel. a look from there to the camera, past the measured houses, walls and trees
export const SEEN=`
uniform sampler2D uHm;uniform vec2 uHk;varying vec3 vO;
float seen(){if(uHk.x<.5)return 1.;vec3 d=normalize(cameraPosition-vO);float L=14./max(.12,d.y),m=-9.;for(int i=0;i<10;i++){vec3 p=vO+d*(L*(float(i)+.6)*.1);vec4 h=textureLod(uHm,(p.xz+vec2(1100.,550.))/vec2(2200.,1100.),0.);m=max(m,mix(h.r,h.g,uHk.y)*100.-25.-p.y);}return 1.-smoothstep(1.1,2.3,m);}
`;
export const SU=()=>({uHm:U.uHm,uHk:U.uHk});
const GL=`
uniform float uTime,uNight,uTint,uWin,uLamp,uCloud,uFar,uWalk,uBlink,uFogK,uCut,uWipe;uniform sampler2D uShade,uPlot;uniform vec3 uSky,uCam,uFogC,uVS;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec2 suv(vec2 p){return clamp((p+vec2(820.,320.))/vec2(1640.,640.),.002,.998);}
float aoAt(vec2 p){return texture2D(uShade,suv(p)*vec2(1.,.6667)).r;}
float lampAt(vec2 p){return texture2D(uShade,suv(p)*vec2(.5,.3333)+vec2(0.,.6667)).r;}
float cloudAt(vec2 p){float c=vn(p*.0031+vec2(uTime*.012,uTime*.004))*.65+vn(p*.0093+vec2(uTime*.02,0.))*.35;return 1.-uCloud*.34*smoothstep(.52,.74,c);}
vec3 fogIt(vec3 c,vec3 w){if(uFogK<=0.)return c;float d=distance(w,uCam);return mix(c,uFogC,uFogK*(1.-exp(-d*d*5.2e-7)));}
`;
const AFTER=`#include <aomap_fragment>
 {float ao_=ao0;reflectedLight.indirectDiffuse*=ao_;reflectedLight.directDiffuse*=mix(1.,ao_,.22)*cloudAt(vW.xz);}`;
export function patch(mat,o){
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,U);if(o.u)Object.assign(s.uniforms,o.u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;\n'+(o.vp||'')).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+(o.vn||'')).replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.vb||'')+'\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;\n'+GL+(o.fp||'')).replace('#include <color_fragment>','float ao0=1.;if(vW.x<uWipe&&uWipe<1e8)discard;\n'+(o.fc||'')).replace('#include <emissivemap_fragment>',o.fe||'').replace('#include <aomap_fragment>',AFTER)
      .replace('#include <opaque_fragment>','outgoingLight=fogIt(outgoingLight,vW);\n#include <opaque_fragment>');
  };
  mat.customProgramCacheKey=()=>o.key;return mat;
}
export const CODES=['asph','side','track','plot','line','garden','patio','pool','isl','svc','tan','terr','grove','plough','red','pave','scrub','cream','orch','scrubtan','crop','grovered','yard','redsoil','pitch','sand','basin','lawn','path'];
const COL={asph:'#979a97',side:'#e8e3d7',track:'#e6d5b4',plot:'#dfcfac',line:'#f7f0df',garden:'#97b06f',patio:'#ece4d5',pool:'#46b7ca',isl:'#86ab64',svc:'#bdbb8e',tan:'#d6b98b',terr:'#ccb28c',grove:'#c69c76',plough:'#d1ab7d',red:'#c48a65',pave:'#ece5d8',scrub:'#a3ab84',cream:'#ecdcbe',orch:'#d2ab80',scrubtan:'#c3b78b',crop:'#88b066',grovered:'#b98162',yard:'#d6d1c5',redsoil:'#ba7a5c',pitch:'#469c60',sand:'#efdab0',basin:'#66bba6',lawn:'#8bb36d',path:'#ece5d8'};
// light through the day, by height of the sun in degrees: sun colour, strength | sky, ground, strength | horizon, zenith, table | exposure
const KEY=[
 [-18,'#9db4ff',.0,'#2a3d63','#1a2430',1.5,'#22365a','#0b1526','#152132',1.0],
 [-7,'#9db4ff',.0,'#44598a','#2a3344',1.8,'#4c6194','#1b2d50','#22334f',1.0],
 [-3.6,'#ff9a5e',.0,'#7f8ec4','#565468',1.95,'#c08c97','#405f92','#4d6493',1.0],
 [-1.2,'#ff9a5e',.0,'#959fca','#756763',2.0,'#f0a988','#5a7bab','#8a93b5',1.0],
 [1.2,'#ff9450',3.0,'#a3b2d6','#8f7c6c',1.8,'#fac79f','#7ba0c8','#d8b9a6',1.0],
 [8,'#ffbd80',3.9,'#b3c8e4','#a08c74',1.75,'#fadcb8','#8fb9d6','#e6d6c1',1.0],
 [22,'#ffdfb2',4.1,'#c3d8ea','#ab9a80',1.8,'#eef0e8','#9cc7e2','#e9e8dd',1.0],
 [45,'#fff0d6',4.1,'#cbdeed','#b3a284',1.6,'#eaf1f1','#9fcae5','#e8ece4',1.0],
 [90,'#fff5e4',4.0,'#d0e1ee','#b6a689',1.5,'#eaf1f1','#9fcae5','#e9ede5',1.0]].map(k=>k.map((v,i)=>typeof v==='string'?C(v):v));
const tmp=C('#000');
function keyAt(a){let i=0;while(i<KEY.length-2&&a>KEY[i+1][0])i++;const p=KEY[i],q=KEY[i+1],t=Math.min(1,Math.max(0,(a-p[0])/(q[0]-p[0])));return p.map((v,j)=>typeof v==='number'?v+(q[j]-v)*t:v.clone().lerp(q[j],t))}
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};

export class World{
  constructor(canvas,{hi=true,ar=1,aa=true}={}){
    this.hi=hi;const r=this.r=new THREE.WebGLRenderer({canvas,antialias:aa,powerPreference:'high-performance',preserveDrawingBuffer:false});
    r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.NeutralToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;r.shadowMap.autoUpdate=false;r.info.autoReset=false;
    this.scene=new THREE.Scene();this.cam=new THREE.PerspectiveCamera(30,ar,1,9000);this.cam.layers.enable(1);   // layer 1: numbers and marks; layer 2: what is drawn over a drone film
    const s=this.sun=new THREE.DirectionalLight('#fff',3);s.castShadow=true;s.shadow.mapSize.setScalar(hi?4096:2048);s.shadow.radius=1.6;s.layers.enable(2);s.layers.enable(3);this.scene.add(s,s.target);
    this.hemi=new THREE.HemisphereLight('#fff','#888',1.4);this.hemi.layers.enable(2);this.hemi.layers.enable(3);this.scene.add(this.hemi);
    this.sdir=new V3(0,1,0);this.shadow={x:0,z:0,s:0};this.dirtyShadow=true;
  }
  async load(base,json,v=''){
    const [buf,img]=await Promise.all([fetch(base+'model.bin'+v).then(r=>r.arrayBuffer()),new THREE.TextureLoader().loadAsync(base+'shade.webp'+v)]);
    img.flipY=false;img.colorSpace=THREE.NoColorSpace;img.minFilter=THREE.LinearFilter;img.generateMipmaps=false;U.uShade.value=img;
    this.meta=json;this.b=decode(buf);this.g=new Ground(this.b.hg);this.build();return this;
  }
  build(){
    const b=this.b;U.uCol.value=CODES.map(k=>C(COL[k]));
    const n=this.meta.n;this.pd=new Uint8Array(n*4);const t=new THREE.DataTexture(this.pd,n,1,THREE.RGBAFormat);t.needsUpdate=true;U.uPlot.value=t;this.pt=t;
    this.sky();this.table();this.ground();this.slab();this.tiles();this.houses();this.trees();this.lamps();this.cars();this.labels();this.farLand();this.pickSetup();
  }
  sky(){
    const m=this.skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{uT:f1(C('#9cc6e0')),uH:f1(C('#e2ebec')),uG:f1(C('#e2e5df')),uS:f1(new V3(0,1,0)),uSC:f1(C('#fff')),uN:f1(0),uTime:U.uTime,uR:this.res=f1(new THREE.Vector2(1,1))},
      vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
      fragmentShader:`varying vec3 d;uniform vec3 uT,uH,uG,uS,uSC;uniform float uN,uTime;uniform vec2 uR;
      float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      void main(){vec3 v=normalize(d);float y=v.y;vec3 c=y>0.?mix(uH,uT,pow(min(y*1.7,1.),.62)):mix(uH,uG*mix(1.10,.86,smoothstep(.05,.85,length((gl_FragCoord.xy-.5*uR)/max(uR.x,uR.y))*1.25)),smoothstep(0.,.10,-y));   // a soft pool of light under the model
       float s=max(dot(v,uS),0.);float low=1.-smoothstep(.05,.5,uS.y);c+=uSC*(pow(s,6.)*.22*low+pow(s,48.)*.35+smoothstep(.99955,.9998,s)*3.)*(1.-uN)*step(-.02,y);
       if(uN>.02&&y>0.){vec3 q=floor(v*170.);float r=h(q);float st=smoothstep(.9965,1.,r)*smoothstep(.02,.3,y);vec3 f=fract(v*170.)-.5;c+=vec3(.9,.95,1.)*st*uN*smoothstep(.25,.0,dot(f,f))*(.7+.3*sin(uTime*2.+r*900.));}
       gl_FragColor=vec4(c,1.);
       #include <colorspace_fragment>
       gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/160.;   // fine grain, so wide screens show no rings
      }`});
    const g=new THREE.Mesh(new THREE.SphereGeometry(4000,48,24),m);g.frustumCulled=false;g.renderOrder=-10;this.scene.add(g);this.skyMesh=g;
  }
  ground(){
    const b=this.b,n=b.gc.length,p=new Float32Array(n*3),nr=new Float32Array(n*3),o=[0,0,0];
    for(let i=0;i<n;i++){const x=ux(b.gx[2*i]),z=uz(b.gx[2*i+1]);p[3*i]=x;p[3*i+1]=this.g.at(x,z);p[3*i+2]=z;this.g.n(x,z,o);nr.set(o,3*i)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(nr,3));g.setAttribute('aC',new THREE.BufferAttribute(b.gc,1));g.setAttribute('aP',new THREE.BufferAttribute(b.gp,1));g.setIndex(new THREE.BufferAttribute(b.gi,1));
    this.gpos=p;
    const m=patch(new THREE.MeshLambertMaterial(),{key:'ground',vp:'attribute float aC,aP;flat varying float vC,vP;',vb:'vC=aC;vP=aP;',fp:'flat varying float vC,vP;uniform vec3 uCol[29];',
     fc:`int c=int(vC+.5);vec3 k=uCol[c];vec2 p=vW.xz;float a=vn(p*.031),b2=vn(p*.17),d2=vn(p*.9),px=length(fwidth(p));float fine=1.-smoothstep(.25,1.6,px);
     float lum=1.+(a-.5)*.13+(b2-.5)*.10+(d2-.5)*.10*fine;
     if(c==3){float gr=smoothstep(.38,.72,vn(p*.052+vP*3.1)*.6+vn(p*.21)*.4);k=mix(k,vec3(.40,.44,.20),gr*.55);k=mix(k,vec3(.86,.76,.58),smoothstep(.62,.86,vn(p*.075-vP*1.7))*.6);float nr=1.-smoothstep(.02,.16,px);if(nr>0.){float s1=vn(p*5.3),s2=vn(p*13.);k=mix(k,k*vec3(.62,.70,.45),smoothstep(.52,.78,s1*.6+s2*.4)*nr*(.35+.5*gr));k=mix(k,vec3(.88,.82,.70),smoothstep(.70,.80,vn(p*3.1+9.)*.55+s2*.45)*nr*.7);}}
     else if(c==9||c==16||c==19){k=mix(k,vec3(.30,.34,.15),smoothstep(.4,.75,vn(p*.045)*.6+vn(p*.19)*.4)*.45);}
     else if(c==13||c==10||c==23||c==14||c==21||c==18||c==12){vec2 q=c==13?vec2(.93,.36):(c==23?vec2(.35,.94):vec2(.78,-.62));float s=sin(dot(p,q)*2.05+b2*1.3);lum+=s*.045*(1.-smoothstep(.5,2.4,px));}
     else if(c==5||c==27||c==8){lum+=(vn(p*.42)-.5)*.22;k=mix(k,vec3(.47,.50,.20),smoothstep(.55,.9,vn(p*.09))*.35);}
     else if(c==24){vec2 q=(p-vec2(-547.75,-46.25))/vec2(16.75,10.75);vec2 e=abs(q)*vec2(16.75,10.75);float w=max(.12,px*.6);float l=max(max(1.-smoothstep(w,w*2.,abs(e.x-15.6)),1.-smoothstep(w,w*2.,abs(e.y-9.6)))*step(e.x,15.9)*step(e.y,9.9),max((1.-smoothstep(w,w*2.,e.x))*step(e.y,9.6),1.-smoothstep(w,w*2.,abs(length(e)-3.6))));k=mix(k,vec3(.93),l*.8);lum+=.05*sign(sin(p.x*1.5));}
     else if(c==7||c==26){float w=vn(p*1.4+uTime*.35)+vn(p*2.3-uTime*.28);k=mix(k,vec3(.75,.95,.97),smoothstep(1.15,1.5,w)*.55);}
     else if(c==0){lum=1.+(a-.5)*.05+(d2-.5)*.035*fine+(h21(floor(p*7.))-.5)*.035*(1.-smoothstep(.03,.12,px));}
     else if(c==1||c==28||c==6){vec2 q=abs(fract(p*.62)-.5);lum=1.+(d2-.5)*.05-.07*smoothstep(.455,.49,max(q.x,q.y))*(1.-smoothstep(.08,.35,px));}
     if(c>9&&c<24&&c!=15&&c!=22){float h=vW.y*.5,fw=fwidth(h);float l=1.-smoothstep(fw*.7,fw*1.6,abs(fract(h+.5)-.5));k*=1.-.13*l*(1.-smoothstep(.25,.6,fw));}
     k*=lum;vec4 st=vec4(0.);if(vP>-.5&&(c==3||c==4)){st=texelFetch(uPlot,ivec2(int(vP+.5),0),0);}
     diffuseColor.rgb=k;ao0=aoAt(p);`,
     fe:`{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.55,1.0,.55);if(c==7)totalEmissiveRadiance+=vec3(.05,.42,.5)*uNight*1.3;if(st.r>.2){vec3 gl=st.r>.7?vec3(.05,.95,.48):vec3(.35,.45,.62);totalEmissiveRadiance+=gl*st.g*(c==4?.9:.12)*(.25+uNight);}}`});
    const e=this.groundM=new THREE.Mesh(g,m);e.receiveShadow=true;e.castShadow=true;this.scene.add(e);
  }
  // cut edge of the land with its layers of soil and limestone
  slab(){
    const b=this.b.bd,n=b.length/2,BOT=this.BOT=-20,p=[],nr=[],top=[],ix=[];
    for(let i=0;i<=n;i++){const j=i%n,k=(j+1)%n,h=(j+n-1)%n,x=ux(b[2*j]),z=uz(b[2*j+1]),dx=ux(b[2*k])-ux(b[2*h]),dz=uz(b[2*k+1])-uz(b[2*h+1]),l=Math.hypot(dx,dz),y=this.g.at(x,z);
      for(const q of [y,BOT]){p.push(x,q,z);nr.push(dz/l,0,-dx/l);top.push(y)}
      if(i<n){const a=2*i;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}
    let ar=0;for(let i=0;i<n;i++){const j=(i+1)%n;ar+=ux(b[2*i])*uz(b[2*j+1])-ux(b[2*j])*uz(b[2*i+1])}
    if(ar<0){for(let i=0;i<nr.length;i++)nr[i]=-nr[i]}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nr,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(top,1));g.setIndex(ix);
    const m=patch(new THREE.MeshLambertMaterial({side:THREE.DoubleSide}),{key:'slab',vp:'attribute float aT;varying float vT;',vb:'vT=aT;',fp:'varying float vT;',
     fc:`float d=vT-vW.y;float s=vW.x+vW.z*1.7;float w=(vn(vec2(s*.012,3.))-.5)*7.+(vn(vec2(s*.05,9.))-.5)*2.;float y=vW.y+w;
     vec3 k=mix(vec3(.60,.33,.20),vec3(.70,.45,.29),smoothstep(.0,3.,d));float band=vn(vec2(s*.006,y*.23)),b3=vn(vec2(s*.02,y*.9));
     vec3 lime=mix(vec3(.80,.66,.47),vec3(.93,.84,.66),smoothstep(.35,.65,band));lime=mix(lime,vec3(.66,.54,.40),smoothstep(.68,.82,band)*.7);lime*=.93+.14*b3;
     k=mix(k,lime,smoothstep(3.2+w*.25,5.5+w*.25,d));k*=mix(1.08,.92,smoothstep(8.,60.,d));k=mix(k,vec3(.42,.47,.22),1.-smoothstep(.25,.6,d));diffuseColor.rgb=k;ao0=mix(1.,.55,smoothstep(-6.,-20.,vW.y));`});
    const e=new THREE.Mesh(g,m);e.castShadow=true;e.receiveShadow=false;this.scene.add(e);this.slabM=e;
  }
  table(){
    const m=this.tabM=new THREE.ShadowMaterial({color:'#2b3440',opacity:.26});m.depthWrite=false;
    const e=new THREE.Mesh(new THREE.PlaneGeometry(6000,6000).rotateX(-Math.PI/2),m);e.position.y=-21.5;e.receiveShadow=false;e.renderOrder=-5;this.scene.add(e);this.tableMesh=e;
    // soft contact shadow under the land: the outline blurred on a small canvas
    const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d'),b=this.b.bd,n=b.length/2,S=512/2800;x.fillStyle='#000';x.fillRect(0,0,512,256);
    x.fillStyle='#fff';x.beginPath();for(let i=0;i<n;i++)x.lineTo((ux(b[2*i])+1400)*S,(uz(b[2*i+1])+700)*S);x.fill();
    const im=x.getImageData(0,0,512,256),d=im.data;let a=new Float32Array(512*256),t=new Float32Array(512*256);for(let i=0;i<a.length;i++)a[i]=d[4*i]/255;
    for(let k=0;k<3;k++){const r=9;for(let y=0;y<256;y++)for(let xx=0;xx<512;xx++){let s=0;for(let j=-r;j<=r;j++)s+=a[y*512+Math.min(511,Math.max(0,xx+j))];t[y*512+xx]=s/(2*r+1)}
      for(let y=0;y<256;y++)for(let xx=0;xx<512;xx++){let s=0;for(let j=-r;j<=r;j++)s+=t[Math.min(255,Math.max(0,y+j))*512+xx];a[y*512+xx]=s/(2*r+1)}}
    const o=new Uint8Array(512*256*4);for(let i=0;i<a.length;i++){o[4*i]=o[4*i+1]=o[4*i+2]=a[i]*255;o[4*i+3]=255}
    const tx=new THREE.DataTexture(o,512,256);tx.magFilter=tx.minFilter=THREE.LinearFilter;tx.needsUpdate=true;this.tabS=f1(new THREE.Vector3(0,0,.3));m.onBeforeCompile=q=>{q.uniforms.uBoard={value:tx};q.uniforms.uOff=this.tabS;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=transformed.xz;');
      q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;uniform sampler2D uBoard;uniform vec3 uOff;float bd_(vec2 p){return texture2D(uBoard,clamp((p+vec2(1400.,700.))/vec2(2800.,1400.),0.,1.)).r;}').replace(/gl_FragColor = vec4\( color[^;]*;/,`float a_=bd_(vQ);float c_=(bd_(vQ-uOff.xy*.35)+bd_(vQ-uOff.xy*.7)+bd_(vQ-uOff.xy))/3.;gl_FragColor=vec4(color,(.30*a_*a_+uOff.z*c_)*(1.-smoothstep(900.,1700.,length(vQ*vec2(.62,1.)))));`)};
  }
  // plots for sale: lit acrylic tiles that rise from the land
  tiles(){
    const b=this.b,P=this.meta.plots,ids=this.tid=Object.keys(P).filter(k=>P[k].st==='A'||P[k].st==='R'),of=new Map(ids.map((k,i)=>[P[k].i,i]));this.tix=Object.fromEntries(ids.map((k,i)=>[k,i]));
    const pos=[],nr=[],id=[],ed=[],ix=[],map=new Map(),E=new Map();
    const vert=(v,t)=>{const k=v+'_'+t;let q=map.get(k);if(q===undefined){q=pos.length/3;map.set(k,q);pos.push(ux(b.gx[2*v]),this.gpos[3*v+1],uz(b.gx[2*v+1]));const o=[0,0,0];this.g.n(pos[3*q],pos[3*q+2],o);nr.push(...o);id.push(t);ed.push(b.gc[v]===4?1:0)}return q};
    const gk=v=>b.gx[2*v]*65536+b.gx[2*v+1];
    for(let i=0;i<b.gi.length;i+=3){const v=b.gi[i],t=of.get(b.gp[v]);if(t===undefined||(b.gc[v]!==3&&b.gc[v]!==4))continue;const q=[0,1,2].map(j=>b.gi[i+j]);ix.push(...q.map(w=>vert(w,t)));
      for(let j=0;j<3;j++){const a=gk(q[j]),c=gk(q[(j+1)%3]),r=t+'|'+c+'|'+a;if(E.has(r))E.delete(r);else E.set(t+'|'+a+'|'+c,[q[j],q[(j+1)%3],t])}}
    for(const [v,w,t] of E.values()){const x0=ux(b.gx[2*v]),z0=uz(b.gx[2*v+1]),x1=ux(b.gx[2*w]),z1=uz(b.gx[2*w+1]),l=Math.hypot(x1-x0,z1-z0)||1,q=pos.length/3;
      for(const [x,z,s] of [[x0,z0,1],[x1,z1,1],[x1,z1,-1],[x0,z0,-1]]){pos.push(x,this.g.at(x,z)-(s<0?.6:0),z);nr.push(-(z1-z0)/l,0,(x1-x0)/l);id.push(t+(s<0?.5:0));ed.push(2)}ix.push(q,q+2,q+1,q,q+3,q+2)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nr,3));g.setAttribute('aI',new THREE.Float32BufferAttribute(id,1));g.setAttribute('aE',new THREE.Float32BufferAttribute(ed,1));g.setIndex(ix);
    const n=ids.length;this.td=new Float32Array(n*4);const tx=this.tt=new THREE.DataTexture(this.td,n,1,THREE.RGBAFormat,THREE.FloatType);tx.needsUpdate=true;this.tU={uTile:f1(tx)};
    // texture per tile: r lift in metres, g status (1 available, 0 reserved), b glow, a opacity
    const vp='attribute float aI,aE;uniform sampler2D uTile;flat varying vec4 vS;varying float vE;varying float vSd;',vb='{int i_=int(aI+.01);vec4 s_=texelFetch(uTile,ivec2(i_,0),0);vS=s_;vE=aE;float lo_=step(.25,fract(aI));vSd=1.-lo_;transformed.y+=mix(s_.r,0.,lo_);}';
    const m=patch(new THREE.MeshLambertMaterial({transparent:true}),{key:'tile',u:this.tU,vp,vb,fp:'flat varying vec4 vS;varying float vE,vSd;',
     fc:`if(vS.a<.02)discard;vec2 p=vW.xz;vec3 A=vec3(.0,.245,.088),R=vec3(.058,.082,.125);vec3 k=mix(R,A,vS.g);float edge=step(.5,vE)*step(vE,1.5),side=step(1.5,vE);k*=1.+(vn(p*.05)-.5)*.25;k=mix(k,k*2.1+vec3(.03),vS.b*.75);k=mix(k,mix(vec3(.42,.50,.62),vec3(.52,.92,.70),vS.g),edge*.85);k=mix(k,k*mix(.55,1.35,vSd),side);diffuseColor.rgb=k;diffuseColor.a=vS.a;ao0=mix(aoAt(p),1.,.55);`,
     fe:`{vec3 gl=mix(vec3(.16,.22,.36),vec3(.02,.80,.36),vS.g);float e_=step(.5,vE);totalEmissiveRadiance+=gl*(uNight*(.30+.55*e_)+vS.b*(.10+.25*uNight+.2*e_));}`});
    const e=this.tileM=new THREE.Mesh(g,m);e.receiveShadow=true;e.castShadow=true;e.renderOrder=2;e.frustumCulled=false;
    e.customDepthMaterial=this.depth(this.tU,vp.replace('flat varying vec4 vS;varying float vE;varying float vSd;',''),vb.replace('vS=s_;vE=aE;','').replace('vSd=1.-lo_;',''),'tileD');
    this.scene.add(e);
  }
  // the ground of one plot as its own mesh
  tileGeo(id){
    const b=this.b,q=this.meta.plots[id].i,P=[],N=[],I=[],m=new Map(),o=[0,0,0];
    for(let i=0;i<b.gi.length;i+=3){const v=b.gi[i];if(b.gp[v]!==q)continue;for(let j=0;j<3;j++){const w=b.gi[i+j],k=b.gx[2*w]*65536+b.gx[2*w+1];let t=m.get(k);if(t===undefined){t=P.length/3;m.set(k,t);const x=ux(b.gx[2*w]),z=uz(b.gx[2*w+1]);P.push(x,this.g.at(x,z)+.05,z);this.g.n(x,z,o);N.push(...o)}I.push(t)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g;
  }
  depth(u,vp,vb,key){const m=new THREE.MeshDepthMaterial({side:THREE.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,u||{});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+vp).replace('#include <begin_vertex>','#include <begin_vertex>\n'+vb)};m.customProgramCacheKey=()=>key;return m}
  houses(){
    const b=this.b,mk=(q,uv)=>{const n=b[q+'y'].length,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[3*i]=ux(b[q+'x'][2*i]);p[3*i+1]=b[q+'y'][i]/100-20;p[3*i+2]=uz(b[q+'x'][2*i+1])}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(b[q+'n'],3,true));g.setIndex(new THREE.BufferAttribute(b[q+'i'],1));
      if(uv){const u=new Float32Array(n*2);for(let i=0;i<2*n;i++)u[i]=b.hu[i]/50;g.setAttribute('aU',new THREE.BufferAttribute(u,2));g.setAttribute('aM',new THREE.BufferAttribute(b.hm,1));g.setAttribute('aS',new THREE.BufferAttribute(b.hs,1));const h=new Float32Array(n);for(let i=0;i<n;i++)h[i]=b.hb[i]/100-20;g.setAttribute('aB',new THREE.BufferAttribute(h,1))}return g};
    const grow='uniform float uGrow;float gr_(float x){float t=clamp(uGrow*1.9-(x+800.)/1780.,0.,1.);float q=1.-pow(1.-t,3.);return q*(1.+.12*sin(t*3.1416)*(1.-t));}';
    const vp='attribute vec2 aU;attribute float aM,aS,aB;varying vec2 vU;flat varying float vM,vH;varying float vUp;'+grow,vb='vU=aU;vM=aM;vH=aS;vUp=position.y-aB;if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));';
    const m=patch(new THREE.MeshLambertMaterial({side:THREE.DoubleSide}),{key:'house',vp,vb,fp:'varying vec2 vU;flat varying float vM,vH;varying float vUp;',
     fc:`int c=int(vM+.5);float s=vH;vec3 k;float r1=h21(vec2(s,1.7)),r2=h21(vec2(s,8.3));vec2 fw=fwidth(vU);float lit=0.;ao0=mix(.62,1.,smoothstep(0.,4.5,vUp));
     vec3 stone=r1<.3?vec3(.90,.82,.69):(r1<.55?vec3(.86,.75,.59):(r1<.8?vec3(.93,.89,.81):vec3(.80,.70,.55)));
     bool mine=s>251.5;if(mine)stone=uVS;
     if(c==0||c==6){k=c==6?vec3(.50,.47,.42):stone;float fl=floor(vU.y/3.35),v=vU.y-fl*3.35,q=fract(vU.x),bay=floor(vU.x);
       float cy=.5+.5*sin(vU.y*20.94);k*=1.-.05*cy*(1.-smoothstep(.1,.35,fw.y));
       float hs=h21(vec2(s*1.3+bay*7.1+floor(dot(vNormal,vec3(3.,5.,7.))*2.),fl*3.7+1.));bool door=fl<.5&&hs>.80;
       if(mine)door=false;float w=door?.30:(hs>.6||mine?.30:.21),y0=door?.05:.95,y1=door?2.45:2.45;
       float wx=1.-smoothstep(w-fw.x,w+fw.x,abs(q-.5)),wy=smoothstep(y0-fw.y,y0+fw.y,v)*(1.-smoothstep(y1-fw.y,y1+fw.y,v));
       float ok=step(.01,vU.x+step(.5,abs(vU.x))*1.)*step(-.01,vU.y)*step(.05,fract(vU.x)+floor(abs(vU.x)));
       float fr=(1.-smoothstep(w+.045-fw.x,w+.045+fw.x,abs(q-.5)))*smoothstep(y0-.16-fw.y,y0-.16+fw.y,v)*(1.-smoothstep(y1+.16-fw.y,y1+.16+fw.y,v));
       float g=wx*wy*(c==6?.8:1.);if(vU.y<0.||vU.x<.02&&fw.x<.0001)g=0.;fr=vU.y<0.?0.:fr;
       k=mix(k,k*1.13,fr);vec3 gls=mix(vec3(.09,.12,.15),uSky*.42,.35+.25*h21(vec2(bay,fl+s)));k=mix(k,c==6?vec3(.10):gls,g);
       k*=vU.y<.35?.86:1.;lit=c==6?0.:g*step(h21(vec2(s*3.1+bay*1.9,fl*5.3+2.)),.46*uWin);
     }else if(c==1){k=mix(vec3(.50,.185,.095),vec3(.62,.27,.15),r2);float t=sin(vU.y*17.),q=sin(vU.x*21.);k*=1.+(.10*t+.05*q)*(1.-smoothstep(.12,.4,max(fw.x,fw.y)));k*=.92+.16*vn(vU*.7+s);ao0=1.;}
     else if(c==2){k=vec3(.68,.64,.56)*(.93+.14*vn(vW.xz*.5));ao0=.92;}
     else if(c==3){k=stone*1.08;ao0=1.;}
     else if(c==4){vec2 q=abs(fract(vU*vec2(1.,1.02))-.5);float l=smoothstep(.46-fw.x,.47+fw.x,max(q.x,q.y));k=mix(vec3(.020,.045,.11),vec3(.30,.34,.40),l*.6);k=mix(k,uSky*.6,.12);ao0=1.;}
     else if(c==5){k=vec3(.90,.90,.88);ao0=1.;}
     else if(c==9){k=vec3(.27,.13,.06);}
     else if(c==8){vec2 q=abs(fract(vec2(vU.x/1.35,vU.y/2.62))-.5);float l=smoothstep(.455-fw.x,.47+fw.x,q.x);k=mix(mix(vec3(.05,.08,.10),uSky*.5,.45),vec3(.10,.10,.10),l);lit=(1.-l)*uWin*.85;ao0=1.;}
     else k=vec3(.6);
     diffuseColor.rgb=k;`,
     fe:`{totalEmissiveRadiance+=lit*mix(vec3(1.7,.92,.36),vec3(1.6,1.15,.66),h21(vec2(vH,floor(vU.x))))*1.15;float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*exp(-vUp*.22);}`});
    const e=this.houseM=new THREE.Mesh(mk('h',1),m);e.castShadow=e.receiveShadow=true;e.customDepthMaterial=this.depth(null,'attribute float aB;'+grow,'if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));','houseD');this.scene.add(e);
    const w=patch(new THREE.MeshLambertMaterial(),{key:'fence',vp:grow,vb:'if(uGrow<1.)transformed.y-=1.9*(1.-min(1.,gr_(position.x)));',fc:`diffuseColor.rgb=vec3(.80,.73,.60)*(.94+.12*vn(vW.xz*.6));ao0=.5+.5*aoAt(vW.xz);`,fe:`{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4);}`});
    const f=this.fenceM=new THREE.Mesh(mk('w',0),w);f.castShadow=f.receiveShadow=true;this.scene.add(f);
  }
  trees(){
    const b=this.b,n=b.tx.length/2,hi=this.hi,kinds=[[],[],[]];
    for(let i=0;i<n;i++)kinds[b.tr[4*i+2]].push(i);
    const shape=k=>{const P=[],N=[],K=[],I=[];const tube=(r,h)=>{const s=5,q=P.length/3;for(let i=0;i<=s;i++){const a=i/s*6.2832;for(const y of [0,h]){P.push(Math.cos(a)*r*(y?0.7:1),y,Math.sin(a)*r*(y?0.7:1));N.push(Math.cos(a),0,Math.sin(a));K.push(0)}}for(let i=0;i<s;i++){const a=q+2*i;I.push(a,a+1,a+2,a+1,a+3,a+2)}};
      const blob=(cx,cy,cz,rx,ry,rz,d,sd)=>{const g=new THREE.IcosahedronGeometry(1,d),p=g.attributes.position,m=new Map();for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),key=x.toFixed(3)+y.toFixed(3)+z.toFixed(3);let q=m.get(key);if(q===undefined){q=P.length/3;m.set(key,q);const w=1+.13*Math.sin(x*5.1+sd)*Math.cos(z*4.3+sd*2)+.09*Math.sin(y*6+sd);P.push(cx+x*rx*w,cy+y*ry*w,cz+z*rz*w);const l=Math.hypot(x/rx,y/ry,z/rz);N.push(x/rx/l,y/ry/l,z/rz/l);K.push(1)}I.push(q)}};
      if(k===0){tube(.16,.42);blob(0,.64,0,.96,.36,.96,hi?1:0,1);}
      else if(k===1){tube(.12,.4);blob(.06,.62,0,.84,.37,.84,hi?1:0,3);if(hi)blob(-.34,.5,.3,.5,.24,.5,0,5);}
      else{const s=hi?8:5,pr=[[.0,.06],[.62,.10],[.95,.24],[.88,.45],[.6,.7],[.28,.9],[0,1.02]],q=P.length/3;tube(.16,.12);const o=P.length/3;for(let j=0;j<pr.length;j++)for(let i=0;i<=s;i++){const a=i/s*6.2832,r=pr[j][0]*(1+.08*Math.sin(i*2.4+j*1.7));P.push(Math.cos(a)*r,pr[j][1],Math.sin(a)*r);N.push(Math.cos(a)*.93,.36*(j<2?-1:1),Math.sin(a)*.93);K.push(1)}for(let j=0;j<pr.length-1;j++)for(let i=0;i<s;i++){const a=o+j*(s+1)+i;I.push(a,a+s+1,a+1,a+1,a+s+1,a+s+2)}}
      return [P,N,K,I]};
    const vp='attribute float aK;attribute vec4 iP;attribute vec2 iS;varying float vK,vY;flat varying float vSe;uniform float uTime,uWalk;uniform float uGrow;float tg_(float x){float t=clamp(uGrow*2.1-.35-(x+800.)/1780.,0.,1.);return t*t*(3.-2.*t);}',
      vn='{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_);vec3 n_=vec3(objectNormal.x/iS.x,objectNormal.y/iS.y,objectNormal.z/iS.x);objectNormal=normalize(vec3(n_.x*c_-n_.z*s_,n_.y,n_.x*s_+n_.z*c_));}',
      body='{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_),g_=uGrow<1.?tg_(iP.x):1.;vec3 q_=vec3(position.x*iS.x,position.y*iS.y,position.z*iS.x)*g_;float w_=sin(uTime*1.3+iP.x*.05+iP.w)*.018*position.y*position.y*iS.y;transformed=vec3(q_.x*c_-q_.z*s_+iP.x+w_,q_.y+iP.y-.15,q_.x*s_+q_.z*c_+iP.z+w_*.6);}';
    const cols=[['.235,.285,.125','.33,.36,.19'],['.115,.225,.055','.21,.32,.085'],['.055,.135,.050','.10,.19,.065']];this.treeMs=[];this.treeMats=[];
    for(let k=0;k<3;k++){
      const [P,N,K,I]=shape(k),m=patch(new THREE.MeshLambertMaterial(),{key:'tree'+k,vp,vn,vb:body+'vK=aK;vY=position.y;vSe=iP.w;',fp:'varying float vK,vY;flat varying float vSe;',
        fc:`float r=h21(vec2(vSe,3.1));vec3 f=mix(vec3(${cols[k][0]}),vec3(${cols[k][1]}),r);f*=.80+.42*smoothstep(.25,1.,vY)+.16*(vn(vW.xz*1.7+vW.y)-.5);diffuseColor.rgb=mix(vec3(.16,.10,.06),f,step(.5,vK));ao0=mix(.42,1.,smoothstep(.2,.8,vY))*mix(.75,1.,aoAt(vW.xz));`,
        fe:`{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.2,.85,.45)*(1.1-vY*.6);}`}),dm=this.depth(null,vp.replace('varying float vK,vY;flat varying float vSe;',''),body,'treeD');this.treeMats[k]=m;
      // chunks along the long side, so close views draw only what is near
      const ch=new Map();for(const i of kinds[k]){const c=Math.floor((ux(b.tx[2*i])+OX)/164);(ch.get(c)||ch.set(c,[]).get(c)).push(i)}
      for(const L of ch.values()){
        const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('aK',new THREE.Float32BufferAttribute(K,1));g.setIndex(I);
        const a=new Float32Array(L.length*4),s=new Float32Array(L.length*2);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;L.forEach((i,j)=>{const x=ux(b.tx[2*i]),z=uz(b.tx[2*i+1]);a.set([x,this.g.at(x,z),z,b.tr[4*i+3]&15|0],4*j);a[4*j+3]=b.tr[4*i+3]/16;s[2*j]=b.tr[4*i]/20;s[2*j+1]=b.tr[4*i+1]/10;x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)});
        g.setAttribute('iP',new THREE.InstancedBufferAttribute(a,4));g.setAttribute('iS',new THREE.InstancedBufferAttribute(s,2));g.instanceCount=L.length;g.boundingSphere=new THREE.Sphere(new V3((x0+x1)/2,22,(z0+z1)/2),Math.hypot(x1-x0,z1-z0)/2+45);
        const e=new THREE.Mesh(g,m);e.castShadow=e.receiveShadow=true;e.customDepthMaterial=dm;this.scene.add(e);this.treeMs.push(e);
      }
    }
  }
  lamps(){
    const b=this.b,n=b.la.length,g=new THREE.InstancedBufferGeometry(),post=new THREE.CylinderGeometry(.07,.12,6.4,5,1,true).translate(0,3.2,0),arm=new THREE.BoxGeometry(1.7,.1,.1).translate(.85,6.35,0),head=new THREE.BoxGeometry(.75,.12,.3).translate(1.6,6.28,0);
    const P=[],N=[],K=[],I=[];[[post,0],[arm,0],[head,1]].forEach(([q,k])=>{const o=P.length/3;P.push(...q.attributes.position.array);N.push(...q.attributes.normal.array);for(let i=0;i<q.attributes.position.count;i++)K.push(k);for(const i of q.index.array)I.push(i+o)});
    g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('aK',new THREE.Float32BufferAttribute(K,1));g.setIndex(I);
    const a=new Float32Array(n*4),sp=new Float32Array(n*3);for(let i=0;i<n;i++){const x=ux(b.lx[2*i]),z=uz(b.lx[2*i+1]),t=b.la[i]/255*6.28319;a.set([x,this.g.at(x,z),z,t],4*i);sp.set([x+Math.cos(t)*1.6,a[4*i+1]+6.2,z+Math.sin(t)*1.6],3*i)}
    g.setAttribute('iP',new THREE.InstancedBufferAttribute(a,4));g.instanceCount=n;
    const m=patch(new THREE.MeshLambertMaterial(),{key:'lamp',vp:'attribute float aK;attribute vec4 iP;varying float vK;',vn:'{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}',vb:'{float c_=cos(iP.w),s_=sin(iP.w);transformed=vec3(position.x*c_-position.z*s_+iP.x,position.y+iP.y,position.x*s_+position.z*c_+iP.z);vK=aK;}',fp:'varying float vK;',fc:'diffuseColor.rgb=mix(vec3(.23,.25,.25),vec3(.85,.82,.74),vK);',fe:'totalEmissiveRadiance+=vK*uLamp*vec3(3.,2.1,1.1);'});
    const e=new THREE.Mesh(g,m);e.frustumCulled=false;e.castShadow=false;this.scene.add(e);this.lampM=e;
    const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(sp,3));
    const pm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uLamp:U.uLamp,uPx:f1(1)},vertexShader:'uniform float uPx;varying float a;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float s=uPx*15./-v.z;gl_PointSize=clamp(s,2.4,64.);a=min(1.,s/2.4+.25);}',fragmentShader:'uniform float uLamp;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(vec3(1.,.74,.40)*g*uLamp*a*1.05,1.);}'});
    const q=this.glow=new THREE.Points(pg,pm);q.frustumCulled=false;q.renderOrder=6;this.scene.add(q);
  }
  carGeo(){
    const box=(w,h,d,x,y,z,k,t=1)=>{const g=new THREE.BoxGeometry(w,h,d),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0){p.setX(i,p.getX(i)*t);p.setZ(i,p.getZ(i)*(t<1?.88:1))}g.translate(x,y,z);g.computeVertexNormals();return [g,k]};
    const parts=[box(4.3,.72,1.8,0,.72,0,0),box(2.5,.62,1.62,-.15,1.36,0,1,.74),box(.08,.18,1.5,2.16,.82,0,2),box(.08,.18,1.5,-2.16,.86,0,3),box(.7,.62,1.86,1.35,.33,0,4),box(.7,.62,1.86,-1.35,.33,0,4)];
    const P=[],N=[],K=[],I=[];for(const [q,k] of parts){const o=P.length/3;P.push(...q.attributes.position.array);N.push(...q.attributes.normal.array);for(let i=0;i<q.attributes.position.count;i++)K.push(k);for(const i of q.index.array)I.push(i+o)}
    const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('aK',new THREE.Float32BufferAttribute(K,1));g.setIndex(I);return g;
  }
  cars(){
    const b=this.b,parked=b.ca.length/2,R=this.meta.routes;let o=0;this.routes=R.map(n=>{const p=new Float32Array(n*2);for(let i=0;i<n;i++){p[2*i]=ux(b.rx[2*(o+i)]);p[2*i+1]=uz(b.rx[2*(o+i)+1])}o+=n;return p});
    const mv=this.mv=[];this.routes.forEach((r,i)=>{for(let k=0;k<(this.hi?4:3);k++)mv.push({r,L:(r.length/2-1),t:((k+.31*i)/(this.hi?4:3)%1)*(r.length/2-1),v:(k%2?1:-1)*(.95+.35*((i*7+k*3)%5)/5),c:(i*3+k*5)%7})});
    const n=parked+mv.length,g=this.carGeo(),A=this.carA=new Float32Array(n*4),B=new Float32Array(n*3);
    for(let i=0;i<parked;i++){const x=ux(b.cx[2*i]),z=uz(b.cx[2*i+1]);A.set([x,this.g.at(x,z),z,b.ca[2*i]/255*6.28319],4*i);B.set([b.ca[2*i+1],0,0],3*i)}
    mv.forEach((m,i)=>{B.set([m.c,1,0],3*(parked+i))});this.carN=parked;
    this.carP=new THREE.InstancedBufferAttribute(A,4);this.carP.setUsage(THREE.DynamicDrawUsage);this.carB=new THREE.InstancedBufferAttribute(B,3);g.setAttribute('iP',this.carP);g.setAttribute('iB',this.carB);g.instanceCount=n;
    const vp='attribute float aK;attribute vec4 iP;attribute vec3 iB;varying float vK;flat varying vec3 vB;',vn='{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}',vb='{float c_=cos(iP.w),s_=sin(iP.w);vec3 q_=position;q_.y+=q_.x*iB.z;transformed=vec3(q_.x*c_-q_.z*s_+iP.x,q_.y+iP.y,q_.x*s_+q_.z*c_+iP.z);}';
    const m=patch(new THREE.MeshLambertMaterial(),{key:'car',vp,vn,vb:vb+'vK=aK;vB=iB;',fp:'varying float vK;flat varying vec3 vB;',fc:`float q=vB.x;vec3 k=q<1.5?vec3(.86):(q<2.5?vec3(.55,.56,.58):(q<3.5?vec3(.06):(q<4.5?vec3(.40,.05,.04):(q<5.5?vec3(.06,.13,.28):vec3(.62,.56,.45)))));diffuseColor.rgb=vK<.5?k:(vK<1.5?vec3(.05,.07,.09):(vK<2.5?vec3(.9):(vK<3.5?vec3(.35,.02,.02):vec3(.03))));ao0=.9;`,fe:'if(vB.y>.5){if(vK>1.5&&vK<2.5)totalEmissiveRadiance+=vec3(3.,2.7,2.1)*uNight;if(vK>2.5&&vK<3.5)totalEmissiveRadiance+=vec3(2.2,.08,.04)*uNight;}{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*.7;}'});
    const e=this.carM=new THREE.Mesh(g,m);e.frustumCulled=false;e.castShadow=true;e.customDepthMaterial=this.depth(null,vp.replace('varying float vK;flat varying vec3 vB;',''),vb,'carD');this.scene.add(e);
    // light in front of the moving cars
    const bg=new THREE.InstancedBufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute([2,.35,-1.1,17,.35,-4.6,17,.35,4.6,2,.35,1.1],3));bg.setIndex([0,2,1,0,3,2]);bg.instanceCount=mv.length;
    this.beam=new THREE.InstancedBufferAttribute(new Float32Array(mv.length*4),4);this.beam.setUsage(THREE.DynamicDrawUsage);this.beamS=new THREE.InstancedBufferAttribute(new Float32Array(mv.length),1);this.beamS.setUsage(THREE.DynamicDrawUsage);bg.setAttribute('iP',this.beam);bg.setAttribute('iZ',this.beamS);
    const bm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{uNight:U.uNight},vertexShader:'attribute vec4 iP;attribute float iZ;varying vec2 q;void main(){float c=cos(iP.w),s=sin(iP.w);vec3 p=position;q=vec2((p.x-2.)/15.,p.z/(1.1+3.5*(p.x-2.)/15.));p.y+=p.x*iZ;vec3 w=vec3(p.x*c-p.z*s+iP.x,p.y+iP.y,p.x*s+p.z*c+iP.z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:'uniform float uNight;varying vec2 q;void main(){float a=pow(1.-q.x,1.6)*(1.-q.y*q.y)*uNight*.42;gl_FragColor=vec4(vec3(1.,.93,.76)*a,1.);}'});
    const be=this.beamM=new THREE.Mesh(bg,bm);be.frustumCulled=false;be.renderOrder=5;this.scene.add(be);this.moveCars(0);
  }
  moveCars(dt){
    const A=this.carA,o=this.carN;this.mv.forEach((m,i)=>{
      m.t+=m.v*dt*8.2/6;if(m.t>m.L-.01)m.t=.0;if(m.t<0)m.t=m.L-.02;const k=Math.floor(m.t),f=m.t-k,r=m.r,x0=r[2*k],z0=r[2*k+1],x1=r[2*k+2],z1=r[2*k+3];let dx=x1-x0,dz=z1-z0;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;if(m.v<0){dx=-dx;dz=-dz}
      const x=x0+(x1-x0)*f-dz*1.9,z=z0+(z1-z0)*f+dx*1.9,y=this.g.at(x,z),sl=(this.g.at(x+dx*3,z+dz*3)-this.g.at(x-dx*3,z-dz*3))/6,ta=Math.atan2(dz,dx);
      // turn gently
      if(m.a===undefined||dt===0)m.a=ta;let d=(ta-m.a+9.42478)%6.28319-3.14159;m.a+=d*Math.min(1,dt*5);
      const e=Math.min(m.t,m.L-m.t),s=e<1.2?-60:0;const q=4*(o+i);A[q]=x;A[q+1]=y+s;A[q+2]=z;A[q+3]=m.a;this.carB.array[3*(o+i)+2]=sl;this.beam.array.set([x,y+s,z,m.a],4*i);this.beamS.array[i]=sl;
    });this.carP.needsUpdate=true;this.carB.needsUpdate=true;this.beam.needsUpdate=true;this.beamS.needsUpdate=true;
  }
  // plot numbers printed flat on the tiles, always turned towards the viewer
  labels(){
    const P=this.meta.plots,ids=this.tid,n=ids.length,CW=256,CH=192,W=2048,cols=8,rows=Math.ceil(n/cols),c=document.createElement('canvas');c.width=W;c.height=rows*CH;const x=c.getContext('2d');x.textAlign='center';x.fillStyle='#fff';
    ids.forEach((k,i)=>{const cx=(i%cols)*CW+CW/2,cy=Math.floor(i/cols)*CH;x.font='600 108px "Lexend Variable",sans-serif';x.textBaseline='alphabetic';x.fillText(k,cx,cy+102);x.font='400 52px "Lexend Variable",sans-serif';if(P[k].a)x.fillText(P[k].a+' m²',cx,cy+166)});
    const t=new THREE.CanvasTexture(c);t.anisotropy=8;t.flipY=false;t.colorSpace=THREE.NoColorSpace;
    const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,2,1,0,3,2]);
    const a=new Float32Array(n*4),s=new Float32Array(n*4);ids.forEach((k,i)=>{const p=P[k],[cx,cz]=p.c,e=6,sx=(this.g.at(cx+e,cz)-this.g.at(cx-e,cz))/(2*e),sz=(this.g.at(cx,cz+e)-this.g.at(cx,cz-e))/(2*e);a.set([cx,this.g.at(cx,cz),cz,Math.min(11.5,p.R*1.02)],4*i);s.set([sx,sz,i%cols,Math.floor(i/cols)],4*i)});
    g.setAttribute('iP',new THREE.InstancedBufferAttribute(a,4));g.setAttribute('iS',new THREE.InstancedBufferAttribute(s,4));g.instanceCount=n;
    // the room a number has inside its plot: direction of the longest side, half the length along it and across it
    const ex=this.ex=ids.map(k=>{const r=P[k].r,[cx,cz]=P[k].c;let l=0,u=1,v=0;for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,a=r[j]-r[i],b=r[j+1]-r[i+1],d=Math.hypot(a,b);if(d>l){l=d;u=a/d;v=b/d}}
      const ch=(dx,dz)=>{let m=1e9;for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,x=r[i]-cx,z=r[i+1]-cz,a=r[j]-r[i],b=r[j+1]-r[i+1],D=dx*b-dz*a;if(Math.abs(D)<1e-9)continue;const t=(x*b-z*a)/D,s=(x*dz-z*dx)/D;if(t>0&&s>=0&&s<=1)m=Math.min(m,t)}return m>1e8?10:m};
      return [u,v,Math.min(ch(u,v),ch(-u,-v)),Math.min(ch(-v,u),ch(v,-u))]});
    g.setAttribute('iE',new THREE.InstancedBufferAttribute(new Float32Array(ex.flat()),4));
    const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-20,uniforms:{uT:f1(t),uAz:U.uAz,uLab:U.uLab,uArea:U.uArea,uTile:this.tU.uTile,uGrid:f1(new THREE.Vector2(1/cols,1/rows)),uNight:U.uNight,uSel:this.selU=f1(new THREE.Vector2(-1,1)),uK:this.selK=f1(0),uUp:this.upU=f1(.35),uNear:U.uNear,uTall:U.uTall,...SU()},
      vertexShader:`attribute vec4 iP,iS,iE;uniform vec2 uAz,uGrid;uniform sampler2D uTile;uniform float uArea,uK,uUp,uNear,uTall;uniform vec2 uSel;varying vec2 q;varying vec2 l;flat varying vec4 st;varying vec3 vO;
      void main(){st=texelFetch(uTile,ivec2(gl_InstanceID,0),0);l=position.xy;float z=iP.w*(abs(float(gl_InstanceID)-uSel.x)<.5?mix(1.,uSel.y,uK):1.)*mix(1.,.87,uArea);vec2 o=position.xy*vec2(z,z*.75);o.y+=z*.18*(1.-uArea);{float c_=abs(dot(uAz.yx,iE.xy)),s_=abs(uAz.y*iE.y-uAz.x*iE.x);o.y*=clamp(min(iE.z/max(c_,.001),iE.w/max(s_,.001))*mix(.94,.80,uArea)/(.75*max(z,.01)),1.,uTall);}vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);q=(vec2(position.x,position.y)*.5+.5+iS.zw)*uGrid;
      vec3 p=vec3(iP.x+w.x,iP.y+w.x*iS.x+w.y*iS.y+st.r+uUp,iP.z+w.y);vO=p;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}`,
      fragmentShader:SEEN+`uniform sampler2D uT;uniform float uLab,uArea,uNight;varying vec2 q;varying vec2 l;flat varying vec4 st;void main(){float a=texture2D(uT,q).a;a*=l.y>.14?uArea:1.;a*=uLab*smoothstep(.05,.5,st.a)*mix(.4,1.,seen());if(a<.01)discard;gl_FragColor=vec4(vec3(1.),a*mix(.82,1.,st.g));}`});
    const e=this.labM=new THREE.Mesh(g,m);e.frustumCulled=false;e.renderOrder=4;e.layers.set(1);e.layers.enable(2);this.scene.add(e);
  }
  relabel(at){
    const P=this.meta.plots,g=this.labM.geometry,a=g.attributes.iP,s=g.attributes.iS;this.tid.forEach((k,i)=>{let [cx,cz]=P[k].c,e=6,w=Math.min(11.5,P[k].R*1.02);const o=at&&at[k];if(o){if(o.length>2){cx=o[2];cz=o[3];w*=o[4]}}if(at&&(!o||o[0]<.1))w=0;a.setXYZW(i,cx,this.g.at(cx,cz),cz,w);{const q=this.ex[i],E=g.attributes.iE,r=o&&o.length>2?P[k].R*o[4]:0;E.setXYZW(i,q[0],q[1],r||q[2],r||q[3]);E.needsUpdate=true}const q=v=>Math.max(-.4,Math.min(.4,v));s.setX(i,q((this.g.at(cx+e,cz)-this.g.at(cx-e,cz))/(2*e)));s.setY(i,q((this.g.at(cx,cz+e)-this.g.at(cx,cz-e))/(2*e)))});a.needsUpdate=s.needsUpdate=true;
  }
  // the drawn land, shown or hidden as one
  drawn(on){for(const m of [this.groundM,this.slabM,this.tableMesh,this.tileM,this.houseM,this.fenceM,this.lampM,this.glow,this.carM,this.beamM,this.compG,this.farM,...this.treeMs])if(m&&(on||m!==this.farM))m.visible=on;if(on&&this.farM)this.farM.visible=false;this.isDrawn=on;this.dirtyShadow=true}
  pickSetup(){
    const G=this.pickG=new THREE.Group();G.visible=false;this.scene.add(G);const u=this.pU={uK:f1(0),uC:f1(C('#ffffff')),uNight:U.uNight,uH:f1(7),uTime:U.uTime,uNear:U.uNear,...SU()};
    this.lineMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-30,uniforms:u,vertexShader:'uniform float uNear;varying vec3 vO;void main(){vec3 p=position;vO=p;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}',fragmentShader:SEEN+'uniform float uK;void main(){gl_FragColor=vec4(1.,1.,1.,uK*mix(.34,1.,seen()));}'});
    this.curMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:u,vertexShader:'attribute float aT;varying float t;varying vec3 vO;uniform float uH,uK,uNear;void main(){t=aT;vec3 p=position;p.y+=aT*uH*uK;vO=p;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}',fragmentShader:SEEN+'uniform float uK,uNight;varying float t;void main(){float a=pow(1.-t,2.4);vec3 c=mix(vec3(.10,.72,.38),vec3(.55,1.,.78),uNight);gl_FragColor=vec4(mix(vec3(1.),c,smoothstep(.0,.12,t)),a*uK*mix(.62,.72,uNight)*seen());}'});
    const c=this.dimC=document.createElement('canvas');c.width=1024;c.height=512;this.dimT=new THREE.CanvasTexture(c);this.dimT.flipY=false;this.dimT.anisotropy=8;this.dimT.colorSpace=THREE.NoColorSpace;
    this.dimMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-10,polygonOffsetUnits:-40,uniforms:{...u,uT:f1(this.dimT),uAz:U.uAz},vertexShader:'attribute vec2 aD,aQ,aUV;attribute float aY;uniform vec2 uAz;uniform float uNear;varying vec2 q;varying vec3 vO;void main(){float s=dot(aD,vec2(uAz.x,-uAz.y))<-.02?-1.:1.;vec2 e=aD*s,n=vec2(e.y,-e.x);vec2 w=e*aQ.x-n*aQ.y;vec3 p=vec3(position.x+w.x,position.y+aY,position.z+w.y);q=aUV;vO=p;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}',fragmentShader:SEEN+'uniform sampler2D uT;uniform float uK;varying vec2 q;void main(){vec4 t=texture2D(uT,q);if(t.a<.01)discard;gl_FragColor=vec4(t.rgb,t.a*uK*seen());}'});
  }
  pick(id){
    const G=this.pickG;for(const c of [...G.children]){G.remove(c);c.geometry.dispose()}G.visible=!!id;this.selU.value.x=-1;if(!id)return;const p=this.meta.plots[id],r=p.r,n=r.length/2,g=this.g,L=[],LI=[],K=[],KT=[],KI=[];
    let ar=0;for(let i=0;i<n;i++){const j=(i+1)%n;ar+=r[2*i]*r[2*j+1]-r[2*j]*r[2*i+1]}const sg=ar>0?1:-1;
    for(let i=0;i<n;i++){const j=(i+1)%n,x0=r[2*i],z0=r[2*i+1],x1=r[2*j],z1=r[2*j+1],l=Math.hypot(x1-x0,z1-z0),m=Math.max(1,Math.round(l/3)),nx=-(z1-z0)/l*sg,nz=(x1-x0)/l*sg;
      for(let k=0;k<m;k++){const a=k/m,b=(k+1)/m,pt=[[x0+(x1-x0)*a,z0+(z1-z0)*a],[x0+(x1-x0)*b,z0+(z1-z0)*b]],o=L.length/3,q=K.length/3;for(const w of pt){const y=g.at(w[0],w[1]);L.push(w[0]-nx*.15,y+.22,w[1]-nz*.15,w[0]+nx*.42,y+.22,w[1]+nz*.42);K.push(w[0],y,w[1],w[0],y,w[1]);KT.push(0,1)}LI.push(o,o+1,o+2,o+1,o+3,o+2);KI.push(q,q+1,q+2,q+1,q+3,q+2)}}
    const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(L,3));lg.setIndex(sg>0?LI:LI.reverse());this.lineMat.side=THREE.DoubleSide;const lm=new THREE.Mesh(lg,this.lineMat);lm.renderOrder=5;
    const kg=new THREE.BufferGeometry();kg.setAttribute('position',new THREE.Float32BufferAttribute(K,3));kg.setAttribute('aT',new THREE.Float32BufferAttribute(KT,1));kg.setIndex(KI);const km=new THREE.Mesh(kg,this.curMat);km.renderOrder=7;if(U.uNear.value>0){if(this.tid.includes(id)){lg.dispose();kg.dispose()}else{G.add(lm);kg.dispose()}}else G.add(lm,km);
    {const w=Math.min(11.5,p.R*1.02);this.selU.value.set(this.tid.indexOf(id),Math.min(1,Math.max(.6,(p.R-4.2)/(w*.84))));this.selK=this.pU.uK}this.labM.material.uniforms.uK=this.pU.uK;
    const S=p.s||[];if(S.length){const x=this.dimC.getContext('2d');x.clearRect(0,0,1024,512);x.textAlign='center';x.textBaseline='middle';x.font='600 62px "Lexend Variable",sans-serif';const P=[],D=[],Q=[],V=[],Y=[],I=[];const W=4,CH=128,CW=256;
      S.slice(0,16).forEach((s,i)=>{const t=(s[1]?'':'≈')+(s[1]?String(s[0]):s[0].toFixed(1)),cx=(i%W)*CW,cy=Math.floor(i/W)*CH;x.lineWidth=16;x.lineJoin='round';x.strokeStyle='rgba(6,40,24,.78)';x.strokeText(t,cx+CW/2,cy+CH/2+4);x.fillStyle='#fff';x.fillText(t,cx+CW/2,cy+CH/2+4);
        const ex=Math.cos(s[4]),ez=Math.sin(s[4]);let nx=-ez,nz=ex;const ix=s[2]+nx*2,iz=s[3]+nz*2;let c=false;for(let a=0,b=n-1;a<n;b=a++){const xi=r[2*a],zi=r[2*a+1],xj=r[2*b],zj=r[2*b+1];if((zi>iz)!==(zj>iz)&&ix<(xj-xi)*(iz-zi)/(zj-zi)+xi)c=!c}if(!c){nx=-nx;nz=-nz}
        const len=Math.hypot(s[7]-s[5],s[8]-s[6]),hw=Math.min(3.7,Math.max(1.5,len*.42)),off=hw*.5+.75,mx=s[2]+nx*off,mz=s[3]+nz*off,o=P.length/3;
        for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(mx,g.at(mx,mz),mz);const e=1.5,sx=(g.at(mx+e,mz)-g.at(mx-e,mz))/(2*e),sz=(g.at(mx,mz+e)-g.at(mx,mz-e))/(2*e);D.push(ex,ez);Q.push(a*hw,b*hw*.5);V.push((cx+(a+1)/2*CW)/1024,(cy+(b+1)/2*CH)/512);Y.push(.45+Math.abs(sx)*hw*.6+Math.abs(sz)*hw*.6)}I.push(o,o+2,o+1,o,o+3,o+2)});
      this.dimT.needsUpdate=true;const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));dg.setAttribute('aD',new THREE.Float32BufferAttribute(D,2));dg.setAttribute('aQ',new THREE.Float32BufferAttribute(Q,2));dg.setAttribute('aUV',new THREE.Float32BufferAttribute(V,2));dg.setAttribute('aY',new THREE.Float32BufferAttribute(Y,1));dg.setIndex(I);this.dimMat.side=THREE.DoubleSide;const dm=this.dimM=new THREE.Mesh(dg,this.dimMat);dm.renderOrder=8;dm.frustumCulled=false;G.add(dm)}else this.dimM=null;for(const c of G.children){c.layers.set(1);c.layers.enable(2)}
  }
  // compass ring on the table and the sun's path over the land
  compass(letters){
    const g=this.compG||(this.compG=new THREE.Group());for(const c of [...g.children]){g.remove(c);c.geometry.dispose()}this.scene.add(g);const R=905,y=-20.6,P=[];
    for(let i=0;i<240;i++){const a=i/240*6.28319,b=(i+1)/240*6.28319;P.push(Math.cos(a)*R,y,Math.sin(a)*R,Math.cos(b)*R,y,Math.sin(b)*R)}
    for(let i=0;i<72;i++){const d=dir(i*5,0),l=i%18===0?0:(i%3===0?26:13);if(!l)continue;P.push(d[0]*R,y,d[2]*R,d[0]*(R+l),y,d[2]*(R+l))}
    const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));this.compL=this.compL||new THREE.LineBasicMaterial({transparent:true,opacity:.3,depthWrite:false});const l=new THREE.LineSegments(lg,this.compL);l.renderOrder=-4;g.add(l);
    letters.forEach((t,i)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='500 '+(t.length>1?46:84)+'px "Readex Pro Variable","Lexend Variable",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(t,64,70);const tx=new THREE.CanvasTexture(c);const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:f1(tx),uAz:U.uAz,uC:this.compC||(this.compC=f1(C('#123')))},vertexShader:'uniform vec2 uAz;varying vec2 q;void main(){q=position.xy*.5+.5;q.y=1.-q.y;vec2 o=vec2(position.x,-position.y)*34.;vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(w.x,0.,w.y,1.);}',fragmentShader:'uniform sampler2D uT;uniform vec3 uC;varying vec2 q;void main(){float a=texture2D(uT,vec2(q.x,1.-q.y)).a;gl_FragColor=vec4(uC,a*.62);\n#include <colorspace_fragment>\n}'}),e=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),d=dir(i*90,0);e.position.set(d[0]*(R+44),y,d[2]*(R+44));e.frustumCulled=false;e.renderOrder=-4;m.side=THREE.DoubleSide;g.add(e)});
  }
  path(y,m,d,on){
    if(!this.pathL){this.pathL=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#e8a13a',transparent:true,opacity:0,depthWrite:false}));this.pathL.renderOrder=9;this.pathL.frustumCulled=false;this.scene.add(this.pathL);
      const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,6,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.28,'rgba(255,236,190,1)');q.addColorStop(.34,'rgba(255,205,120,.55)');q.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=q;x.fillRect(0,0,128,128);
      this.sunS=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,opacity:0}));this.sunS.scale.setScalar(120);this.sunS.renderOrder=10;this.scene.add(this.sunS)}
    const P=[],R=620;for(let h=4;h<=21;h+=.2){const s=sunAt(y,m,d,h);if(s.alt<-1)continue;const v=dir(s.az,s.alt);P.push(v[0]*R,20+v[1]*R,v[2]*R)}this.pathL.geometry.setAttribute('position',new THREE.Float32BufferAttribute(P,3));this.pathL.geometry.attributes.position.needsUpdate=true;
  }
  sunMark(k){if(!this.pathL)return;const v=dir(this.saz,this.alt),R=620;this.sunS.position.set(v[0]*R,20+v[1]*R,v[2]*R);this.sunS.material.opacity=this.alt>-1?k:0;this.pathL.material.opacity=k*.75}
  // the land beyond the model, only for the view from a plot
  farLand(){
    const b=this.b.fg,W=141,H=111,p=[],ix=[];for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=-1400+20*i,z=-1100+20*j;p.push(x,b[j*W+i]/10-.9,z)}
    const inB=(x,z)=>x>-770&&x<770&&z>-250&&z<250;
    for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){const a=j*W+i;ix.push(a,a+W,a+1,a+1,a+W,a+W+1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
    const bd=this.b.bd,n=bd.length/2;
    const m=patch(new THREE.MeshLambertMaterial(),{key:'far',fc:`vec2 p=vW.xz;float a=vn(p*.0105),b2=vn(p*.034+7.),r=vn(p*.21);vec2 cell=floor(p/92.+vec2(vn(p*.02)*.35));float h=h21(cell);vec3 k=h<.3?vec3(.52,.27,.15):(h<.55?vec3(.60,.42,.25):(h<.75?vec3(.42,.40,.22):vec3(.66,.54,.36)));k=mix(k,vec3(.24,.27,.13),smoothstep(.52,.8,r)*.75*step(.25,h));k*=.86+.28*b2;diffuseColor.rgb=k;ao0=1.;`});
    const e=this.farM=new THREE.Mesh(g,m);e.visible=false;e.receiveShadow=true;this.scene.add(e);
  }
  setSun(y,m,d,h){
    const s=sunAt(y,m,d,h),a=s.alt,k=keyAt(a);this.alt=a;this.saz=s.az;dir(s.az,Math.max(a,a>-3?1.2:0),this.sdir.toArray?this._d||(this._d=[0,0,0]):0);const D=this._d,night=this.night=smooth(3.5,-6,a);
    let L=k[2],col=k[1];
    if(a<-3.2){dir(232,48,D);L=.85*smooth(-3.2,-8,a);col=C('#9fb8ff')}              // moonlight
    this.sdir.set(...D);this.sun.color.copy(col);if(this.compL){const q=night>.5?'#ffffff':'#163528';this.compL.color.set(q);this.compC.value.set(q)}this.sun.intensity=L;this.hemi.color.copy(k[3]);this.hemi.groundColor.copy(k[4]);this.hemi.intensity=k[5]*1.12;
    const u=this.skyM.uniforms;u.uH.value.copy(k[6]);u.uT.value.copy(k[7]);u.uG.value.copy(k[8]);dir(s.az,a,D);u.uS.value.set(...D);u.uSC.value.copy(k[1]);u.uN.value=night;
    U.uNight.value=night;U.uWin.value=night*(h>=17||h<1?1:h<5.5?.18:.5);U.uLamp.value=smooth(1.5,-4.5,a);U.uSky.value.copy(k[7]).lerp(k[6],.5);U.uFogC.value.copy(k[6]);U.uCloud.value=a>2?1:0;{const k_=Math.min(230,62/Math.max(.16,this.sdir.y)),h_=Math.hypot(this.sdir.x,this.sdir.z)||1;this.tabS.value.set(-this.sdir.x/h_*k_,-this.sdir.z/h_*k_,a>0?.30:.16);}this.r.toneMappingExposure=k[9];this.dirtyShadow=true;return s;
  }
  fitShadow(x,z,dist){
    // shadows are redrawn only when the view leaves the lit square or the light changes
    const want=Math.min(860,Math.max(70,dist*.62)),q=this.shadow;let s=q.s;
    if(!s||want>s*.98||want<s*.52){s=Math.min(860,want*1.35);q.s=0}
    const far=s>=850;if(q.s&&!this.dirtyShadow&&!far&&Math.max(Math.abs(x-q.x),Math.abs(z-q.z))<s*.3)return false;if(q.s&&far&&!this.dirtyShadow)return false;
    q.s=s;q.x=far?0:x;q.z=far?0:z;const c=this.sun.shadow.camera,L=1500;c.left=-s;c.right=s;c.top=s*(far?.52:1);c.bottom=-s*(far?.52:1);c.near=10;c.far=L*2;c.updateProjectionMatrix();
    const y=this.g.at(q.x,q.z);this.sun.target.position.set(q.x,far?20:y,q.z);this.sun.position.copy(this.sun.target.position).addScaledVector(this.sdir,L);this.sun.target.updateMatrixWorld();this.sun.updateMatrixWorld();
    if(far){c.up.set(this.sdir.x*0+0,0,1);const v=new V3(1,0,0);c.up.crossVectors(this.sdir,v).normalize();if(c.up.y<0&&Math.abs(c.up.z)<.1)c.up.negate()}else c.up.set(0,1,0.001);
    this.sun.shadow.normalBias=far?1.1:s>200?.55:.22;this.sun.shadow.bias=far?-.0007:-.0004;this.r.shadowMap.needsUpdate=true;this.dirtyShadow=false;return true;
  }
  resize(w,h,pr){U.uPx.value=pr;this.res.value.set(w*pr,h*pr);this.r.setPixelRatio(pr);this.r.setSize(w,h,false);this.w=w;this.h=h;this.glow.material.uniforms.uPx.value=h*pr*1.1}
  render(){
    const r=this.r,c=this.cam,A=this.view;r.info.reset();if(!A||!A.ready)return r.render(this.scene,c);
    // the real place (view.js), a drone film over it, and over both the plots and their numbers
    const n=U.uNight.value,m=c.layers.mask,f=this.film?this.film():null,t=this.now||performance.now(),all=!f||f.k<1;A.before(c,t,all);r.setRenderTarget(null);r.autoClear=false;r.clear(true,true,true);if(all)A.compose(c,t);if(f)this.paint(f);
    if(this.house3)A.shape(c,this.house3[0],this.house3[1]);U.uHk.value.set(1,A.A.bk);U.uNight.value=0;c.layers.set(2);if(this.house3)c.layers.enable(3);r.render(this.scene,c);c.layers.mask=m;r.autoClear=true;U.uNight.value=n;
  }
}
