// Gaussian splats on two CPU cores: render, loss, exact gradients, Adam. One splat = 16 floats:
// 0-2 place, 3-5 log size, 6-9 turn (w x y z), 10 opacity (logit), 11-13 colour, 14 free, 15 free
#include <immintrin.h>
#include <omp.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
typedef float v16 __attribute__((vector_size(64)));
#define CUT 8.f
#define EPS2 .2f
#define BL 256
typedef struct{float u,v,A,B2,C,o,r,g,b,rx,ry,z,B,p0,p1,p2;}Spl;
typedef struct{int cap,n;float*P,*M,*V;float*cnt,*acc,*num;float*bmin,*bmax;}Mod;
static void*al(size_t n){void*p;if(posix_memalign(&p,64,n+64))return 0;return p;}
static inline __m512 S1(float x){return _mm512_set1_ps(x);}
static inline __m512 vexp(__m512 x){__m512 t=_mm512_mul_ps(x,S1(1.44269504f)),n=_mm512_roundscale_ps(t,8),f=_mm512_sub_ps(t,n),p=S1(1.8775767e-3f);
 p=_mm512_fmadd_ps(p,f,S1(8.9893397e-3f));p=_mm512_fmadd_ps(p,f,S1(5.5826318e-2f));p=_mm512_fmadd_ps(p,f,S1(2.4015361e-1f));p=_mm512_fmadd_ps(p,f,S1(6.9315308e-1f));p=_mm512_fmadd_ps(p,f,S1(9.9999994e-1f));return _mm512_scalef_ps(p,n);}
static inline void tr16(__m512*r){__m512 t[16];
 for(int i=0;i<16;i+=2){t[i]=_mm512_unpacklo_ps(r[i],r[i+1]);t[i+1]=_mm512_unpackhi_ps(r[i],r[i+1]);}
 for(int i=0;i<16;i+=4){r[i]=_mm512_shuffle_ps(t[i],t[i+2],0x44);r[i+1]=_mm512_shuffle_ps(t[i],t[i+2],0xEE);r[i+2]=_mm512_shuffle_ps(t[i+1],t[i+3],0x44);r[i+3]=_mm512_shuffle_ps(t[i+1],t[i+3],0xEE);}
 for(int i=0;i<4;i++){t[i]=_mm512_shuffle_f32x4(r[i],r[i+4],0x88);t[i+4]=_mm512_shuffle_f32x4(r[i],r[i+4],0xDD);t[i+8]=_mm512_shuffle_f32x4(r[i+8],r[i+12],0x88);t[i+12]=_mm512_shuffle_f32x4(r[i+8],r[i+12],0xDD);}
 for(int i=0;i<4;i++){r[i]=_mm512_shuffle_f32x4(t[i],t[i+8],0x88);r[i+8]=_mm512_shuffle_f32x4(t[i],t[i+8],0xDD);r[i+4]=_mm512_shuffle_f32x4(t[i+4],t[i+12],0x88);r[i+12]=_mm512_shuffle_f32x4(t[i+4],t[i+12],0xDD);}}
static inline v16 vsqrt(v16 a){return (v16)_mm512_sqrt_ps((__m512)a);}
static inline v16 vex(v16 a){return (v16)vexp((__m512)a);}
#define SP(x) ((v16)_mm512_set1_ps(x))
// everything the projection needs, for 16 splats at once
typedef struct{v16 X,Y,Z,iz,u,v,T0[3],T1[3],R[3][3],S[3],B0[3],B1[3],A,B,C,a,c,o,qw,qx,qy,qz,qn;}Prj;
static inline void prj(const v16*p,const float*W,const float*t,float f,float cx,float cy,Prj*q){
 q->X=W[0]*p[0]+W[1]*p[1]+W[2]*p[2]+t[0];q->Y=W[3]*p[0]+W[4]*p[1]+W[5]*p[2]+t[1];q->Z=W[6]*p[0]+W[7]*p[1]+W[8]*p[2]+t[2];q->Z=(v16)_mm512_max_ps((__m512)q->Z,S1(.2f));
 v16 iz=1.f/q->Z,xz=q->X*iz,yz=q->Y*iz,fz=f*iz;q->iz=iz;q->u=f*xz+cx;q->v=f*yz+cy;
 for(int k=0;k<3;k++){q->T0[k]=fz*(W[k]-xz*W[6+k]);q->T1[k]=fz*(W[3+k]-yz*W[6+k]);}
 v16 n=1.f/vsqrt(p[6]*p[6]+p[7]*p[7]+p[8]*p[8]+p[9]*p[9]+1e-20f),w=p[6]*n,x=p[7]*n,y=p[8]*n,z=p[9]*n;q->qn=n;q->qw=w;q->qx=x;q->qy=y;q->qz=z;
 q->R[0][0]=1-2*(y*y+z*z);q->R[0][1]=2*(x*y-w*z);q->R[0][2]=2*(x*z+w*y);q->R[1][0]=2*(x*y+w*z);q->R[1][1]=1-2*(x*x+z*z);q->R[1][2]=2*(y*z-w*x);q->R[2][0]=2*(x*z-w*y);q->R[2][1]=2*(y*z+w*x);q->R[2][2]=1-2*(x*x+y*y);
 v16 a=SP(EPS2),b=SP(0),c=SP(EPS2);
 for(int k=0;k<3;k++){v16 s=vex(p[3+k]);q->S[k]=s;q->B0[k]=(q->T0[0]*q->R[0][k]+q->T0[1]*q->R[1][k]+q->T0[2]*q->R[2][k])*s;q->B1[k]=(q->T1[0]*q->R[0][k]+q->T1[1]*q->R[1][k]+q->T1[2]*q->R[2][k])*s;a+=q->B0[k]*q->B0[k];b+=q->B0[k]*q->B1[k];c+=q->B1[k]*q->B1[k];}
 v16 id=1.f/(a*c-b*b);q->A=c*id;q->B=-b*id;q->C=a*id;q->a=a;q->c=c;q->o=1.f/(1.f+vex(-p[10]));
}
typedef struct{int w,h,tw,th,nv,cap,nt;int*vis,*ord,*tmp;uint32_t*key,*key2;Spl*S,*S0;int*rank;int*tc;int*tl;size_t tlc;float*C[3],*T,*G[3];float*gb[2];size_t gbc;int*tn;float*L[12];size_t lc;}Ctx;
Mod*mod_new(int cap){Mod*m=calloc(1,sizeof(Mod));m->cap=cap;m->P=al(cap*64ul);m->M=al(cap*64ul);m->V=al(cap*64ul);m->cnt=al(cap*4ul);m->acc=al(cap*4ul);m->num=al(cap*4ul);m->bmin=al((cap/BL+2)*16ul);m->bmax=al((cap/BL+2)*16ul);return m;}
float*mod_ptr(Mod*m,int k){return k==0?m->P:k==1?m->M:k==2?m->V:k==3?m->cnt:k==4?m->acc:m->num;}
void mod_set(Mod*m,int n){m->n=n;}
void mod_boxes(Mod*m){int nb=(m->n+BL-1)/BL;
#pragma omp parallel for num_threads(2) schedule(static)
 for(int b=0;b<nb;b++){float lo[3]={1e9,1e9,1e9},hi[3]={-1e9,-1e9,-1e9};for(int i=b*BL;i<m->n&&i<(b+1)*BL;i++){float*p=m->P+i*16ul;float s=2.9f*expf(fmaxf(p[3],fmaxf(p[4],p[5])));for(int k=0;k<3;k++){lo[k]=fminf(lo[k],p[k]-s);hi[k]=fmaxf(hi[k],p[k]+s);}}
  memcpy(m->bmin+b*4,lo,12);memcpy(m->bmax+b*4,hi,12);}}
Ctx*ctx_new(){return calloc(1,sizeof(Ctx));}
static void size(Ctx*c,int w,int h){if(c->w==w&&c->h==h)return;c->w=w;c->h=h;c->tw=(w+15)/16;c->th=(h+15)/16;size_t n=(size_t)c->tw*16*c->th*16;if(n>c->lc){c->lc=n;for(int k=0;k<3;k++){free(c->C[k]);free(c->G[k]);c->C[k]=al(n*4);c->G[k]=al(n*4);}free(c->T);c->T=al(n*4);for(int k=0;k<12;k++){free(c->L[k]);c->L[k]=al(n*4);}}
 free(c->tc);free(c->tn);c->tc=al((c->tw*c->th+1)*4ul);c->tn=al(c->tw*c->th*4ul);}
static void grow(Ctx*c,int n){if(n<=c->cap)return;c->cap=n*5/4+1024;n=c->cap;free(c->vis);free(c->ord);free(c->tmp);free(c->key);free(c->key2);free(c->S);free(c->S0);free(c->rank);
 c->vis=al(n*4ul);c->ord=al(n*4ul);c->tmp=al(n*4ul);c->key=al(n*4ul);c->key2=al(n*4ul);c->S=al(n*sizeof(Spl));c->S0=al(n*sizeof(Spl));c->rank=al(n*4ul);for(int k=0;k<2;k++){free(c->gb[k]);c->gb[k]=al(n*64ul);}}
// which splats this camera sees, projected, sorted front to back, listed per 16x16 tile
static void see(Mod*m,Ctx*c,const float*W,const float*t,float f,float cx,float cy,int w,int h,float zfar){
 size(c,w,h);int nb=(m->n+BL-1)/BL;grow(c,m->n);
 int*bv=c->tmp,nbv=0;float ex=(w*.5f+8)/f,ey=(h*.5f+8)/f;
 for(int b=0;b<nb;b++){float*l=m->bmin+b*4,*g=m->bmax+b*4;float C[3],H[3];for(int k=0;k<3;k++){C[k]=(l[k]+g[k])*.5f;H[k]=(g[k]-l[k])*.5f;}float r=sqrtf(H[0]*H[0]+H[1]*H[1]+H[2]*H[2]);
  float x=W[0]*C[0]+W[1]*C[1]+W[2]*C[2]+t[0],y=W[3]*C[0]+W[4]*C[1]+W[5]*C[2]+t[1],z=W[6]*C[0]+W[7]*C[1]+W[8]*C[2]+t[2];
  if(z+r<1||z-r>zfar)continue;float nx=sqrtf(1+ex*ex),ny=sqrtf(1+ey*ey);if((fabsf(x)-ex*z)/nx>r||(fabsf(y)-ey*z)/ny>r)continue;bv[nbv++]=b;}
 int cn[2]={0,0};Spl*S0=c->S0;
#pragma omp parallel num_threads(2)
 {int id=omp_get_thread_num(),nt=omp_get_num_threads();int lo=nbv*id/nt,hi=nbv*(id+1)/nt;int o=lo*BL,k0=o;
  for(int q=lo;q<hi;q++){int b=bv[q];for(int i=b*BL;i<(b+1)*BL&&i<m->n;i+=16){__m512 r[16];int e=m->n-i<16?m->n-i:16;for(int j=0;j<16;j++)r[j]=_mm512_load_ps(m->P+(size_t)(j<e?i+j:i)*16);tr16(r);Prj p;prj((v16*)r,W,t,f,cx,cy,&p);
    __m512 rx=_mm512_sqrt_ps(_mm512_mul_ps(S1(CUT),(__m512)p.a)),ry=_mm512_sqrt_ps(_mm512_mul_ps(S1(CUT),(__m512)p.c));
    __mmask16 k=_mm512_cmp_ps_mask((__m512)p.Z,S1(1.f),_CMP_GT_OQ)&_mm512_cmp_ps_mask((__m512)p.Z,S1(zfar),_CMP_LT_OQ)&_mm512_cmp_ps_mask(_mm512_add_ps((__m512)p.u,rx),S1(0),_CMP_GT_OQ)&_mm512_cmp_ps_mask(_mm512_sub_ps((__m512)p.u,rx),S1(w-1),_CMP_LT_OQ)&_mm512_cmp_ps_mask(_mm512_add_ps((__m512)p.v,ry),S1(0),_CMP_GT_OQ)&_mm512_cmp_ps_mask(_mm512_sub_ps((__m512)p.v,ry),S1(h-1),_CMP_LT_OQ)&_mm512_cmp_ps_mask((__m512)p.o,S1(.004f),_CMP_GT_OQ)&_mm512_cmp_ps_mask(rx,S1(w*1.5f),_CMP_LT_OQ);
    k&=(1u<<e)-1;if(!k)continue;__m512 s[16]={(__m512)p.u,(__m512)p.v,(__m512)p.A,(__m512)(2*p.B),(__m512)p.C,(__m512)p.o,r[11],r[12],r[13],rx,ry,(__m512)p.Z,(__m512)p.B,S1(0),S1(0),S1(0)};tr16(s);
    while(k){int j=__builtin_ctz(k);k&=k-1;_mm512_store_ps((float*)(S0+o),s[j]);c->vis[o]=i+j;o++;}}}
  cn[id]=o-k0;
#pragma omp barrier
#pragma omp single
  {int l1=nbv/2*BL;l1=nbv*1/nt*BL;if(nt>1&&cn[0]<l1){memmove(S0+cn[0],S0+l1,cn[1]*sizeof(Spl));memmove(c->vis+cn[0],c->vis+l1,cn[1]*4ul);}}}
 int n=c->nv=cn[0]+cn[1];
 // radix sort by depth
 uint32_t*K=c->key,*K2=c->key2;int*O=c->ord,*O2=c->tmp;for(int i=0;i<n;i++){float z=S0[i].z;K[i]=(uint32_t)(fminf(z/zfar,1.f)*4194303.f);O[i]=i;}
 for(int s=0;s<22;s+=11){static int H[2048];memset(H,0,sizeof H);for(int i=0;i<n;i++)H[(K[i]>>s)&2047]++;int a=0;for(int i=0;i<2048;i++){int q=H[i];H[i]=a;a+=q;}for(int i=0;i<n;i++){int d=H[(K[i]>>s)&2047]++;K2[d]=K[i];O2[d]=O[i];}uint32_t*k=K;K=K2;K2=k;int*o=O;O=O2;O2=o;}
 c->ord=O;c->tmp=O2;c->key=K;c->key2=K2;
#pragma omp parallel for num_threads(2) schedule(static)
 for(int i=0;i<n;i++){_mm512_store_ps((float*)(c->S+i),_mm512_load_ps((float*)(S0+O[i])));c->rank[O[i]]=i;}
 // tile lists
 int tw=c->tw,th=c->th;memset(c->tc,0,(tw*th+1)*4ul);
#pragma omp parallel num_threads(2)
 {int id=omp_get_thread_num(),nt=omp_get_num_threads();int r0=th*id/nt,r1=th*(id+1)/nt-1;for(int i=0;i<n;i++){Spl*s=c->S+i;int y0=(int)fmaxf(0,ceilf(s->v-s->ry))>>4,y1=(int)fminf(h-1,floorf(s->v+s->ry))>>4;if(y0<r0)y0=r0;if(y1>r1)y1=r1;if(y0>y1)continue;int x0=(int)fmaxf(0,ceilf(s->u-s->rx))>>4,x1=(int)fminf(w-1,floorf(s->u+s->rx))>>4;for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++)c->tc[y*tw+x+1]++;}
#pragma omp barrier
#pragma omp single
  {for(int i=0;i<tw*th;i++)c->tc[i+1]+=c->tc[i];size_t N=c->tc[tw*th];if(N>c->tlc){c->tlc=N*5/4+4096;free(c->tl);c->tl=al(c->tlc*4);}memset(c->tn,0,tw*th*4ul);}
  for(int i=0;i<n;i++){Spl*s=c->S+i;int y0=(int)fmaxf(0,ceilf(s->v-s->ry))>>4,y1=(int)fminf(h-1,floorf(s->v+s->ry))>>4;if(y0<r0)y0=r0;if(y1>r1)y1=r1;if(y0>y1)continue;int x0=(int)fmaxf(0,ceilf(s->u-s->rx))>>4,x1=(int)fminf(w-1,floorf(s->u+s->rx))>>4;for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){int q=y*tw+x;c->tl[c->tc[q]+c->tn[q]++]=i;}}}
}
static const float RAMP[16] __attribute__((aligned(64)))={0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15};
// pictures are kept tile by tile: 256 floats per tile
static void fwd(Ctx*c,const float*bg){int nt=c->tw*c->th;
#pragma omp parallel for num_threads(2) schedule(dynamic,16)
 for(int q=0;q<nt;q++){int tx=q%c->tw*16,ty=q/c->tw*16;float*Cr=c->C[0]+q*256ul,*Cg=c->C[1]+q*256ul,*Cb=c->C[2]+q*256ul,*Tt=c->T+q*256ul;__m512 T[16],R[16],G[16],B[16];for(int y=0;y<16;y++){T[y]=S1(1);R[y]=G[y]=B[y]=S1(0);}
  __m512 X=_mm512_add_ps(S1(tx),_mm512_load_ps(RAMP));int n=c->tn[q],*L=c->tl+c->tc[q],k=0;
  for(;k<n;k++){Spl*s=c->S+L[k];__m512 dx=_mm512_sub_ps(X,S1(s->u)),Adx=_mm512_mul_ps(dx,S1(s->A)),o=S1(s->o),cr=S1(s->r),cg=S1(s->g),cb=S1(s->b);
   int y0=(int)ceilf(s->v-s->ry)-ty,y1=(int)floorf(s->v+s->ry)-ty;if(y0<0)y0=0;if(y1>15)y1=15;
   for(int y=y0;y<=y1;y++){float dy=ty+y-s->v;__m512 d=_mm512_fmadd_ps(dx,_mm512_add_ps(Adx,S1(s->B2*dy)),S1(s->C*dy*dy));__mmask16 m=_mm512_cmp_ps_mask(d,S1(CUT),_CMP_LT_OQ);if(!m)continue;
    __m512 w=_mm512_maskz_mul_ps(m,_mm512_mul_ps(o,T[y]),vexp(_mm512_mul_ps(d,S1(-.5f))));R[y]=_mm512_fmadd_ps(w,cr,R[y]);G[y]=_mm512_fmadd_ps(w,cg,G[y]);B[y]=_mm512_fmadd_ps(w,cb,B[y]);T[y]=_mm512_sub_ps(T[y],w);}
   if((k&15)==15){__m512 a=T[0];for(int y=1;y<16;y++)a=_mm512_max_ps(a,T[y]);if(!_mm512_cmp_ps_mask(a,S1(.003f),_CMP_GT_OQ)){k++;break;}}}
  c->tn[q]=k;for(int y=0;y<16;y++){_mm512_store_ps(Cr+y*16,_mm512_fmadd_ps(T[y],S1(bg[0]),R[y]));_mm512_store_ps(Cg+y*16,_mm512_fmadd_ps(T[y],S1(bg[1]),G[y]));_mm512_store_ps(Cb+y*16,_mm512_fmadd_ps(T[y],S1(bg[2]),B[y]));_mm512_store_ps(Tt+y*16,T[y]);}}
}
static void bwd(Ctx*c,const float*bg){int nt=c->tw*c->th;
#pragma omp parallel num_threads(2)
 {float*GB=c->gb[omp_get_thread_num()];memset(GB,0,c->nv*64ul);
#pragma omp for schedule(dynamic,16)
 for(int q=0;q<nt;q++){int tx=q%c->tw*16,ty=q/c->tw*16;size_t o_=q*256ul;__m512 T[16],D[16],gr[16],gg[16],gb[16];for(int y=0;y<16;y++){T[y]=S1(1);gr[y]=_mm512_load_ps(c->G[0]+o_+y*16);gg[y]=_mm512_load_ps(c->G[1]+o_+y*16);gb[y]=_mm512_load_ps(c->G[2]+o_+y*16);
   D[y]=_mm512_fmadd_ps(gr[y],_mm512_load_ps(c->C[0]+o_+y*16),_mm512_fmadd_ps(gg[y],_mm512_load_ps(c->C[1]+o_+y*16),_mm512_mul_ps(gb[y],_mm512_load_ps(c->C[2]+o_+y*16))));}
  __m512 X=_mm512_add_ps(S1(tx),_mm512_load_ps(RAMP));int n=c->tn[q],*L=c->tl+c->tc[q];
  for(int k=0;k<n;k++){Spl*s=c->S+L[k];__m512 dx=_mm512_sub_ps(X,S1(s->u)),Adx=_mm512_mul_ps(dx,S1(s->A)),o=S1(s->o),cr=S1(s->r),cg=S1(s->g),cb=S1(s->b),V0=S1(0),V1=V0,V2=V0,Gr=V0,Gg=V0,Gb=V0;
   int y0=(int)ceilf(s->v-s->ry)-ty,y1=(int)floorf(s->v+s->ry)-ty;if(y0<0)y0=0;if(y1>15)y1=15;int any=0;
   for(int y=y0;y<=y1;y++){float dy=ty+y-s->v;__m512 d=_mm512_fmadd_ps(dx,_mm512_add_ps(Adx,S1(s->B2*dy)),S1(s->C*dy*dy));__mmask16 m=_mm512_cmp_ps_mask(d,S1(CUT),_CMP_LT_OQ);if(!m)continue;any=1;
    __m512 a=_mm512_maskz_mul_ps(m,o,vexp(_mm512_mul_ps(d,S1(-.5f)))),w=_mm512_mul_ps(T[y],a),gc=_mm512_fmadd_ps(gr[y],cr,_mm512_fmadd_ps(gg[y],cg,_mm512_mul_ps(gb[y],cb)));
    D[y]=_mm512_fnmadd_ps(w,gc,D[y]);__m512 wg=_mm512_mul_ps(a,_mm512_fmsub_ps(T[y],gc,_mm512_mul_ps(D[y],_mm512_rcp14_ps(_mm512_sub_ps(S1(1.0001f),a)))));T[y]=_mm512_sub_ps(T[y],w);
    __m512 vy=S1(dy),wy=_mm512_mul_ps(wg,vy);V0=_mm512_add_ps(V0,wg);V1=_mm512_add_ps(V1,wy);V2=_mm512_fmadd_ps(wy,vy,V2);Gr=_mm512_fmadd_ps(w,gr[y],Gr);Gg=_mm512_fmadd_ps(w,gg[y],Gg);Gb=_mm512_fmadd_ps(w,gb[y],Gb);}
   if(!any)continue;float*g=GB+(size_t)L[k]*16;__m512 v0x=_mm512_mul_ps(V0,dx);
   g[0]+=_mm512_reduce_add_ps(V0);g[1]+=_mm512_reduce_add_ps(v0x);g[2]+=_mm512_reduce_add_ps(V1);g[3]+=_mm512_reduce_add_ps(_mm512_mul_ps(v0x,dx));g[4]+=_mm512_reduce_add_ps(_mm512_mul_ps(V1,dx));g[5]+=_mm512_reduce_add_ps(V2);g[6]+=_mm512_reduce_add_ps(Gr);g[7]+=_mm512_reduce_add_ps(Gg);g[8]+=_mm512_reduce_add_ps(Gb);}}
 }}
// from what each splat did on screen back to its own numbers, then one Adam step
typedef struct{float lr[16],b1,b2;float tb[1024];int stat;}Opt;
static void step(Mod*m,Ctx*c,const float*W,const float*t,float f,float cx,float cy,Opt*op,double*pg){int n=c->nv;double acc[2][6]={{0}};__m512 LR=_mm512_loadu_ps(op->lr),b1=S1(op->b1),b2=S1(op->b2),c1=S1(1-op->b1),c2=S1(1-op->b2);
#pragma omp parallel num_threads(2)
 {double*pa=acc[omp_get_thread_num()];
#pragma omp for schedule(static)
 for(int i0=0;i0<n;i0+=16){int e=n-i0<16?n-i0:16;__m512 r[16],g[16];for(int j=0;j<16;j++){int k=i0+(j<e?j:0),rk=c->rank[k];r[j]=_mm512_load_ps(m->P+(size_t)c->vis[k]*16);g[j]=_mm512_add_ps(_mm512_load_ps(c->gb[0]+(size_t)rk*16),_mm512_load_ps(c->gb[1]+(size_t)rk*16));if(i0+j+40<n){_mm_prefetch(c->gb[0]+(size_t)c->rank[i0+j+32]*16,0);_mm_prefetch(c->gb[1]+(size_t)c->rank[i0+j+32]*16,0);}}
  tr16(r);tr16(g);v16*p=(v16*)r,*G=(v16*)g;Prj q;prj(p,W,t,f,cx,cy,&q);v16 A=q.A,B=q.B,C=q.C,S0=G[0],Sx=G[1],Sy=G[2],xx=G[3],xy=G[4],yy=G[5];
  v16 m00=A*xx+B*xy,m01=A*xy+B*yy,m10=B*xx+C*xy,m11=B*xy+C*yy,g00=.5f*(m00*A+m01*B),g01=.5f*(m00*B+m01*C),g11=.5f*(m10*B+m11*C),o[16],H[3][3],zs=SP(0);
  for(int k=0;k<3;k++){v16 a=2*(g00*q.B0[k]+g01*q.B1[k]),b=2*(g01*q.B0[k]+g11*q.B1[k]);o[3+k]=a*q.B0[k]+b*q.B1[k];zs+=o[3+k];for(int j=0;j<3;j++)H[j][k]=(q.T0[j]*a+q.T1[j]*b)*q.S[k];}
  v16 w=q.qw,x=q.qx,y=q.qy,z=q.qz;
  v16 dw=2*(-z*H[0][1]+y*H[0][2]+z*H[1][0]-x*H[1][2]-y*H[2][0]+x*H[2][1]),dx=2*(y*H[0][1]+z*H[0][2]+y*H[1][0]-2*x*H[1][1]-w*H[1][2]+z*H[2][0]+w*H[2][1]-2*x*H[2][2]),dy=2*(-2*y*H[0][0]+x*H[0][1]+w*H[0][2]+x*H[1][0]+z*H[1][2]-w*H[2][0]+z*H[2][1]-2*y*H[2][2]),dz=2*(-2*z*H[0][0]-w*H[0][1]+x*H[0][2]+w*H[1][0]-2*z*H[1][1]+y*H[1][2]+x*H[2][0]+y*H[2][1]);
  v16 dt=dw*w+dx*x+dy*y+dz*z;o[6]=(dw-dt*w)*q.qn;o[7]=(dx-dt*x)*q.qn;o[8]=(dy-dt*y)*q.qn;o[9]=(dz-dt*z)*q.qn;
  v16 gu=A*Sx+B*Sy,gv=B*Sx+C*Sy,fz=f*q.iz,cX=gu*fz,cY=gv*fz,cZ=-(gu*q.X+gv*q.Y)*fz*q.iz-zs*q.iz;for(int k=0;k<3;k++)o[k]=W[k]*cX+W[3+k]*cY+W[6+k]*cZ;
  o[10]=(1-q.o)*S0;o[11]=G[6];o[12]=G[7];o[13]=G[8];o[14]=o[15]=SP(0);
  if(pg){v16 a=q.Y*cZ-q.Z*cY,b=q.Z*cX-q.X*cZ,d=q.X*cY-q.Y*cX;__mmask16 k=(1u<<e)-1;pa[0]+=_mm512_mask_reduce_add_ps(k,(__m512)cX);pa[1]+=_mm512_mask_reduce_add_ps(k,(__m512)cY);pa[2]+=_mm512_mask_reduce_add_ps(k,(__m512)cZ);pa[3]+=_mm512_mask_reduce_add_ps(k,(__m512)a);pa[4]+=_mm512_mask_reduce_add_ps(k,(__m512)b);pa[5]+=_mm512_mask_reduce_add_ps(k,(__m512)d);}
  v16 gl=vsqrt(gu*gu+gv*gv);__m512*Q=(__m512*)o;tr16(Q);
  for(int j=0;j<e;j++){size_t i=c->vis[i0+j];if(_mm512_test_epi32_mask(_mm512_castps_si512(Q[j]),_mm512_set1_epi32(0x7fffffff))==0)continue;float*P=m->P+i*16,*M=m->M+i*16,*V=m->V+i*16;__m512 gr=Q[j],M1=_mm512_fmadd_ps(b1,_mm512_load_ps(M),_mm512_mul_ps(c1,gr)),V1=_mm512_fmadd_ps(b2,_mm512_load_ps(V),_mm512_mul_ps(c2,_mm512_mul_ps(gr,gr)));_mm512_store_ps(M,M1);_mm512_store_ps(V,V1);
   int ct=(int)m->cnt[i];if(ct<1023)m->cnt[i]+=1;__m512 u=_mm512_div_ps(_mm512_mul_ps(_mm512_mul_ps(LR,S1(op->tb[ct])),M1),_mm512_add_ps(_mm512_sqrt_ps(V1),S1(1e-8f)));u=_mm512_mask_mul_ps(u,7,u,S1(fminf(fmaxf(P[15]*1.5f,1.f),30.f)));_mm512_store_ps(P,_mm512_sub_ps(_mm512_load_ps(P),u));if(op->stat){m->acc[i]+=((float*)&gl)[j];m->num[i]+=1;}}}
 }if(pg)for(int k=0;k<6;k++)pg[k]=acc[0][k]+acc[1][k];}
// blur with an 11-tap bell, pictures in rows here
static void blur(const float*a,float*b,float*tmp,int w,int h){static const float k[6]={.26601172f,.21300553f,.10939896f,.03604997f,.00759732f,.00102873f};
#pragma omp parallel num_threads(2)
 {
#pragma omp for schedule(static)
 for(int y=0;y<h;y++){const float*r[11];for(int j=-5;j<=5;j++){int q=y+j;q=q<0?-q:q>=h?2*h-2-q:q;r[j+5]=a+(size_t)q*w;}float*o=tmp+(size_t)y*w;for(int x=0;x<w;x+=16){__m512 s=_mm512_mul_ps(S1(k[0]),_mm512_load_ps(r[5]+x));for(int j=1;j<6;j++)s=_mm512_fmadd_ps(S1(k[j]),_mm512_add_ps(_mm512_load_ps(r[5-j]+x),_mm512_load_ps(r[5+j]+x)),s);_mm512_store_ps(o+x,s);}}
#pragma omp for schedule(static)
 for(int y=0;y<h;y++){float ln[w+32] __attribute__((aligned(64)));float*l=ln+16;memcpy(l,tmp+(size_t)y*w,w*4ul);for(int j=1;j<=8;j++){l[-j]=l[j];l[w-1+j]=l[w-1-j];}float*o=b+(size_t)y*w;for(int x=0;x<w;x+=16){__m512 s=_mm512_mul_ps(S1(k[0]),_mm512_loadu_ps(l+x));for(int j=1;j<6;j++)s=_mm512_fmadd_ps(S1(k[j]),_mm512_add_ps(_mm512_loadu_ps(l+x-j),_mm512_loadu_ps(l+x+j)),s);_mm512_store_ps(o+x,s);}}
 }}
// loss and its slope. im: rows of rgb bytes, ms: weight 0..255 per pixel (may be 0). ex: gain, bias per channel; eg their slopes. returns sum |diff| and squared
static void loss(Ctx*c,const uint8_t*im,const uint8_t*ms,const float*ex,double*eg,float lam,double*out){int w=c->w,h=c->h;float**L=c->L;double s1=0,s2=0,sw=0,e0[6]={0};
#pragma omp parallel for num_threads(2) schedule(static) reduction(+:s1,s2,sw,e0[:6])
 for(int ty=0;ty<c->th;ty++)for(int y=0;y<16&&ty*16+y<h;y++){int Y=ty*16+y;const uint8_t*p=im+(size_t)Y*w*3;const uint8_t*q=ms?ms+(size_t)Y*w:0;float*gx=L[0]+(size_t)Y*w,*gy=L[1]+(size_t)Y*w;
  for(int tx=0;tx<c->tw;tx++){size_t o=((size_t)(ty*c->tw+tx))*256+y*16;float*R=c->C[0]+o,*G=c->C[1]+o,*B=c->C[2]+o,*gr=c->G[0]+o,*gg=c->G[1]+o,*gb=c->G[2]+o;int X=tx*16;float a1=0,a2=0,aw=0,z0=0,z1=0,z2=0,z3=0,z4=0,z5=0;
   for(int x=0;x<16;x++){float wt=q?q[X+x]*(1/255.f):1.f,ir=p[(X+x)*3]*(1/255.f),ig=p[(X+x)*3+1]*(1/255.f),ib=p[(X+x)*3+2]*(1/255.f),cr=R[x]*ex[0]+ex[3],cg=G[x]*ex[1]+ex[4],cb=B[x]*ex[2]+ex[5],dr=cr-ir,dg=cg-ig,db=cb-ib;
    float k=(1-lam)*wt,ar=fabsf(dr),ag=fabsf(dg),ab=fabsf(db),nr=k*dr/(ar+.004f),ng=k*dg/(ag+.004f),nb=k*db/(ab+.004f);gr[x]=nr;gg[x]=ng;gb[x]=nb;a1+=wt*(ar+ag+ab);a2+=wt*(dr*dr+dg*dg+db*db);aw+=wt;
    float yi=.299f*ib+.587f*ig+.114f*ir,yc=.299f*cb+.587f*cg+.114f*cr;gx[X+x]=yi+(yc-yi)*wt;gy[X+x]=yi;}
   s1+=a1;s2+=a2;sw+=aw;}}
 size_t N=(size_t)w*h;float*x_=L[0],*y_=L[1],*mx=L[2],*my=L[3],*xx=L[4],*yy=L[5],*xy=L[6],*t0=L[7],*t1=L[8];
 if(lam>0){
#pragma omp parallel for simd num_threads(2) schedule(static)
 for(size_t i=0;i<N;i++){xx[i]=x_[i]*x_[i];yy[i]=y_[i]*y_[i];xy[i]=x_[i]*y_[i];}
 blur(x_,mx,t0,w,h);blur(y_,my,t0,w,h);blur(xx,xx,t0,w,h);blur(yy,yy,t0,w,h);blur(xy,xy,t0,w,h);const float C1=1e-4f,C2=9e-4f;double ss=0;
#pragma omp parallel for simd num_threads(2) schedule(static) reduction(+:ss)
 for(size_t i=0;i<N;i++){float a=mx[i],b=my[i],n1=2*a*b+C1,n2=2*(xy[i]-a*b)+C2,d1=a*a+b*b+C1,d2=xx[i]-a*a+yy[i]-b*b+C2,id=1/(d1*d2),S=n1*n2*id;ss+=S;mx[i]=2*b*(n2-n1)*id-S*(2*a/d1-2*a/d2);my[i]=-S/d2;t1[i]=2*n1*id;}
 out[3]=ss/N;blur(mx,mx,t0,w,h);blur(my,my,t0,w,h);blur(t1,t1,t0,w,h);
#pragma omp parallel for num_threads(2) schedule(static)
 for(int ty=0;ty<c->th;ty++)for(int y=0;y<16&&ty*16+y<h;y++){size_t Y=(size_t)(ty*16+y)*w;const uint8_t*q=ms?ms+Y:0;for(int tx=0;tx<c->tw;tx++){size_t o=((size_t)(ty*c->tw+tx))*256+y*16,X=Y+tx*16;float*gr=c->G[0]+o,*gg=c->G[1]+o,*gb=c->G[2]+o;for(int x=0;x<16;x++){float g=-(mx[X+x]+2*x_[X+x]*my[X+x]+y_[X+x]*t1[X+x])*lam*3*(q?q[tx*16+x]*(1/255.f):1.f);gr[x]+=.114f*g;gg[x]+=.587f*g;gb[x]+=.299f*g;}}}
 }
 // slopes of gain and bias, then hand the splats a slope that includes the gain
#pragma omp parallel for num_threads(2) schedule(static) reduction(+:e0[:6])
 for(int q=0;q<c->tw*c->th;q++)for(int k=0;k<3;k++){float*g=c->G[k]+q*256ul,*C=c->C[k]+q*256ul,a=0,b=0;if((q/c->tw+1)*16>h){int r=h-(q/c->tw)*16;memset(g+r*16,0,(16-r)*64);}for(int i=0;i<256;i++){a+=g[i]*C[i];b+=g[i];g[i]*=ex[k];}e0[k]+=a;e0[3+k]+=b;}
 for(int k=0;k<6;k++)eg[k]=e0[k];out[0]=s1;out[1]=s2;out[2]=sw;}
// cam: 9 turn, 3 shift, f, cx, cy
int train(Mod*m,Ctx*c,const float*cam,int w,int h,const uint8_t*im,const uint8_t*ms,const float*bg,float zfar,const float*ex,double*eg,float lam,Opt*op,double*pg,double*out,double*tm){double a=omp_get_wtime(),b;
 see(m,c,cam,cam+9,cam[12],cam[13],cam[14],w,h,zfar);b=omp_get_wtime();tm[0]+=b-a;a=b;fwd(c,bg);b=omp_get_wtime();tm[1]+=b-a;a=b;loss(c,im,ms,ex,eg,lam,out);b=omp_get_wtime();tm[2]+=b-a;a=b;bwd(c,bg);b=omp_get_wtime();tm[3]+=b-a;a=b;step(m,c,cam,cam+9,cam[12],cam[13],cam[14],op,pg);b=omp_get_wtime();tm[4]+=b-a;return c->nv;}
int render(Mod*m,Ctx*c,const float*cam,int w,int h,const float*bg,float zfar,uint8_t*o,float*tr){see(m,c,cam,cam+9,cam[12],cam[13],cam[14],w,h,zfar);fwd(c,bg);
#pragma omp parallel for num_threads(2)
 for(int y=0;y<h;y++)for(int x=0;x<w;x++){size_t q=((size_t)(y>>4)*c->tw+(x>>4))*256+(y&15)*16+(x&15);for(int k=0;k<3;k++){float v=c->C[k][q]*255+.5f;o[((size_t)y*w+x)*3+k]=v<0?0:v>255?255:(uint8_t)v;}if(tr)tr[(size_t)y*w+x]=c->T[q];}return c->nv;}
// exact slope check helper: raw gradients without a step
void grads(Mod*m,Ctx*c,float*g){(void)m;for(int i=0;i<c->nv;i++){int r=c->rank[i];for(int k=0;k<16;k++)g[(size_t)c->vis[i]*16+k]=c->gb[0][(size_t)r*16+k]+c->gb[1][(size_t)r*16+k];}}
double probe(Mod*m,Ctx*c,const float*cam,int w,int h,const float*bg,const float*Gw,int back,Opt*op){mod_boxes(m);see(m,c,cam,cam+9,cam[12],cam[13],cam[14],w,h,1e4f);fwd(c,bg);double s=0;size_t N=(size_t)c->tw*c->th*256;for(int k=0;k<3;k++)for(size_t i=0;i<N;i++){c->G[k][i]=Gw[k*N+i];s+=(double)Gw[k*N+i]*c->C[k][i];}if(back){double pg[6];bwd(c,bg);step(m,c,cam,cam+9,cam[12],cam[13],cam[14],op,pg);}return s;}
