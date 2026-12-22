// Loads model.bin / model.json / shade.webp and turns them into typed arrays (metres, y up).
import {gunzipSync} from 'fflate';
const T={uint8:Uint8Array,int8:Int8Array,uint16:Uint16Array,int16:Int16Array};
export const QX=39.9,OX=820,OZ=320;
export function decode(buf){
  const u8=gunzipSync(new Uint8Array(buf)),dv=new DataView(u8.buffer,u8.byteOffset),hl=dv.getUint32(0,true);
  const head=JSON.parse(new TextDecoder().decode(u8.subarray(4,4+hl)));let p=4+hl;const out={};
  for(const k in head){
    const [dt,shape,delta,len]=head[k],n=shape[0],m=shape[1]||1,C=T[dt],bs=C.BYTES_PER_ELEMENT,src=u8.subarray(p,p+len),tmp=new C(n*m),a=new C(n*m);p+=len;
    if(bs===1)new Uint8Array(tmp.buffer).set(src);
    else{const N=n*m,t=new Uint16Array(tmp.buffer);for(let i=0;i<N;i++)t[i]=src[i]|src[N+i]<<8}
    for(let c=0;c<m;c++){let s=0;for(let i=0;i<n;i++){const v=tmp[c*n+i];if(delta){s=s+v|0;a[i*m+c]=s}else a[i*m+c]=v}}
    out[k]=a;
  }
  return out;
}
const HW=329,HH=129;
export class Ground{
  constructor(hg){const f=this.h0=new Float32Array(hg.length);for(let i=0;i<f.length;i++)f[i]=hg[i]/100;this.use()}
  // heights of the plan by default, or measured heights on their own grid
  use(h,w,m,s){this.h=h||this.h0;this.w=w||HW;this.m=m||HH;this.s=s||5}
  at(x,z){const W=this.w,M=this.m;let u=(x+OX)/this.s,v=(z+OZ)/this.s;u=u<0?0:u>W-1.001?W-1.001:u;v=v<0?0:v>M-1.001?M-1.001:v;const a=u|0,b=v|0,s=u-a,t=v-b,h=this.h,i=b*W+a;
    return (h[i]*(1-s)+h[i+1]*s)*(1-t)+(h[i+W]*(1-s)+h[i+W+1]*s)*t}
  // upward normal from the slope, smoothed over a few metres
  n(x,z,o){const e=4,dx=(this.at(x+e,z)-this.at(x-e,z))/(2*e),dz=(this.at(x,z+e)-this.at(x,z-e))/(2*e),l=1/Math.hypot(dx,1,dz);o[0]=-dx*l;o[1]=l;o[2]=-dz*l;return o}
}
export const ux=q=>q/QX-OX,uz=q=>q/QX-OZ;
export function inRing(r,x,z){let c=false;for(let i=0,n=r.length/2,j=n-1;i<n;j=i++){const xi=r[2*i],zi=r[2*i+1],xj=r[2*j],zj=r[2*j+1];if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c}return c}
