// Small drawings: plot shape with its sides, hour bars, sun curve, QR code.
import {encode} from 'uqr';
import {sunAt,riseSet,azOf} from './sun.js';
const E=[.825,-.565],No=[-.565,-.825];                       // east and north, seen on the model
export const nu=(x,z)=>[x*E[0]+z*E[1],-(x*No[0]+z*No[1])];   // model metres -> north-up drawing
const f1=v=>v.toFixed(1);
export function thumb(p){
  const P=[];for(let i=0;i<p.r.length;i+=2)P.push(nu(p.r[i],p.r[i+1]));const xs=P.map(q=>q[0]),ys=P.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=Math.max(x1-x0,y1-y0,34)*1.12,cx=(x0+x1)/2,cy=(y0+y1)/2;
  return `<svg class="sh" viewBox="${f1(cx-s/2)} ${f1(cy-s/2)} ${f1(s)} ${f1(s)}" aria-hidden="true"><path d="M${P.map(q=>f1(q[0])+' '+f1(q[1])).join('L')}Z"/></svg>`;
}
export function shape(p,L,season){
  const P=[];for(let i=0;i<p.r.length;i+=2)P.push(nu(p.r[i],p.r[i+1]));const c=nu(...p.c),R=Math.max(...P.map(q=>Math.hypot(q[0]-c[0],q[1]-c[1]))),G=R+10.5,W=(G+5)*2,H=(G+6.5)*2,ox=c[0],oy=c[1],fs=Math.max(2.7,W/25),X=q=>f1(q[0]-ox),Y=q=>f1(q[1]-oy);let o='';
  // where the sun rises and sets, on a circle round the plot
  const D=season===1?[2026,6,21]:[2026,12,21],[r,s]=riseSet(...D),a0=sunAt(...D,r).az,a1=sunAt(...D,s).az,pt=a=>[Math.sin(a*Math.PI/180)*G,-Math.cos(a*Math.PI/180)*G],A=pt(a0),B=pt(a1);
  o+=`<circle r="${f1(G)}" fill="none" stroke="var(--ha)" stroke-width=".5"/><path d="M${f1(A[0])} ${f1(A[1])}A${f1(G)} ${f1(G)} 0 ${a1-a0>180?1:0} 1 ${f1(B[0])} ${f1(B[1])}" fill="none" stroke="var(--go)" stroke-width="1.1"/>`;
  for(const [q,t] of [[A,L.rise],[B,L.set]]){const left=q[0]<0;o+=`<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="1.9" fill="var(--go)"/><text x="${f1(q[0]+(left?3:-3))}" y="${f1(q[1]+(q[1]>0?-3:5.4))}" font-size="${f1(fs*.8)}" text-anchor="${left?'start':'end'}" style="fill:var(--go)" direction="ltr">${t}</text>`}
  o+=`<path d="M${P.map(q=>X(q)+' '+Y(q)).join('L')}Z" fill="var(--bg)" stroke="var(--ln)" stroke-width=".9"/>`;
  for(const f of p.fr){if(!f[3])continue;const n=nu(f[6],f[7]);let x,y,tx=-n[1],ty=n[0],bs=null;for(const s of p.s||[]){const e=[s[7]-s[5],s[8]-s[6]],l=Math.hypot(...e)||1,al=Math.abs((e[0]*f[6]+e[1]*f[7])/l),ds=Math.abs((s[2]-f[4])*f[6]+(s[3]-f[5])*f[7]);if(al<.35&&ds<3.5&&(!bs||l>bs.l))bs={l,a:nu(s[5],s[6]),b:nu(s[7],s[8])}}
    if(bs){x=(bs.a[0]+bs.b[0])/2-ox;y=(bs.a[1]+bs.b[1])/2-oy;o+=`<path d="M${X(bs.a)} ${Y(bs.a)}L${X(bs.b)} ${Y(bs.b)}" stroke="var(--ln)" stroke-width="2.4"/>`}else{const m=nu(f[4],f[5]);x=m[0]-ox;y=m[1]-oy}
    let an=Math.atan2(ty,tx)*180/Math.PI;if(an>90)an-=180;if(an<-90)an+=180;o+=`<text transform="translate(${f1(x+n[0]*6)} ${f1(y+n[1]*6)}) rotate(${f1(an)})" text-anchor="middle" dominant-baseline="central" font-size="${f1(fs)}" font-weight="600">${L.street(f[3])}</text>`}
  let ap=false;for(const s of p.s||[]){const m=nu(s[2],s[3]),a=nu(s[5],s[6]),b=nu(s[7],s[8]);let nx=-(b[1]-a[1]),ny=b[0]-a[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;const x=m[0]-ox,y=m[1]-oy;if(x*nx+y*ny>0){nx=-nx;ny=-ny}let an=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;if(an>90)an-=180;if(an<-90)an+=180;if(!s[1])ap=true;o+=`<text transform="translate(${f1(x+nx*3.3)} ${f1(y+ny*3.3)}) rotate(${f1(an)})" text-anchor="middle" dominant-baseline="central" font-size="${f1(l<8?fs*.8:fs*.94)}" direction="ltr">${s[1]?s[0]:'≈'+s[0].toFixed(1)}</text>`}
  o+=`<g transform="translate(0 ${f1(-G)})"><path d="M0 -4.6L2 -.2L0 -1.2L-2 -.2Z" fill="var(--fg)"/><text y="${f1(fs*.95)}" text-anchor="middle" font-size="${f1(fs*.8)}">${L.north}</text></g>`;
  return {svg:`<svg viewBox="${f1(-W/2)} ${f1(-H/2)} ${f1(W)} ${f1(H)}" role="img" aria-label="${L.shape}">${o}</svg>`,ap};
}
export function bars(lit){return `<div class="bars">${lit.map(v=>`<i class="${v<3?'z':''}" style="height:${Math.max(3,v)}%"></i>`).join('')}</div><div class="bx">${lit.map((_,i)=>`<span class="num">${i%3===1?i+5:''}</span>`).join('')}</div>`}
export function qr(t,cls='qr'){const q=encode(t,{ecc:'M',border:0}),n=q.size;let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.data[y][x])d+=`M${x} ${y}h1v1h-1z`;return `<svg class="${cls}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR"><path d="${d}" fill="#10261b"/></svg>`}
export function qrTo(x,t,px,py,s){const q=encode(t,{ecc:'M',border:0}),n=q.size,k=s/n;x.fillStyle='#fff';x.fillRect(px-14,py-14,s+28,s+28);x.fillStyle='#10261b';for(let y=0;y<n;y++)for(let i=0;i<n;i++)if(q.data[y][i])x.fillRect(px+i*k,py+y*k,k+.4,k+.4)}
// the day as a curve: x = hour (4..21), y = height of the sun
export const H0=4,H1=21.5;
export function curve(y,m,d,rtl,w=400,h=58){const X=t=>{const u=(t-H0)/(H1-H0);return (rtl?1-u:u)*w},Y=a=>h*.72-a/90*h*.72-(a<0?a*.0:0),P=[];for(let t=H0;t<=H1+.01;t+=.25){const a=sunAt(y,m,d,t).alt;P.push([X(t),Math.min(h-3,h*.74-Math.max(a,-26)*(a>0?h*.62/84:h*.24/26))])}
  const [r,s]=riseSet(y,m,d),b=h*.74,line=P.map(q=>f1(q[0])+' '+f1(q[1])).join('L'),id='u'+Math.round(r*1e3);
  return {svg:`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><clipPath id="${id}"><rect x="0" y="0" width="${w}" height="${b}"/></clipPath></defs><g clip-path="url(#${id})"><path d="M${line}L${P[P.length-1][0]} ${b}L${P[0][0]} ${b}Z" fill="var(--go)" opacity=".20"/></g><path d="M0 ${f1(b)}H${w}" stroke="var(--ha)" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="M${line}" fill="none" stroke="var(--go)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`,at:t=>{const a=sunAt(y,m,d,t).alt;return [(rtl?1-(t-H0)/(H1-H0):(t-H0)/(H1-H0)),Math.min(h-3,h*.74-Math.max(a,-26)*(a>0?h*.62/84:h*.24/26))/h]},r,s};
}
