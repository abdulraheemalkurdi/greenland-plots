// Depth from many photos: sweep planes in front of each reference frame, compare with its neighbours (9x7 census),
// smooth with semi-global matching inside a per-pixel depth window taken from the known terrain.
// gcc -O3 -march=native -ffast-math -o mvs mvs.c -lm
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
#include <immintrin.h>
#define MAXN 10
typedef struct{double K[4],R[9],t[3];}Cam;          // fx fy cx cy, world->camera
static int W,H,D;static uint8_t *ref,*nb[MAXN];
static void*al(size_t n){void*p=aligned_alloc(64,(n+127)&~(size_t)63);if(!p){fprintf(stderr,"memory\n");exit(1);}return p;}
static void rd(const char*f,void*p,size_t n){FILE*q=fopen(f,"rb");if(!q||fread(p,1,n,q)!=n){fprintf(stderr,"cannot read %s\n",f);exit(1);}fclose(q);}
// warp one row span of a neighbour onto plane w=1/d of the reference; out of view -> valid=0
static void warp_row(const uint8_t*I,const float A[9],const float b[3],float w,int y,int x0,int x1,uint8_t*out,uint8_t*ok){
  float cx=A[1]*y+A[2]+b[0]*w,cy=A[4]*y+A[5]+b[1]*w,cz=A[7]*y+A[8]+b[2]*w;
  __m512 a0=_mm512_set1_ps(A[0]),a3=_mm512_set1_ps(A[3]),a6=_mm512_set1_ps(A[6]),c0=_mm512_set1_ps(cx),c1=_mm512_set1_ps(cy),c2=_mm512_set1_ps(cz),st=_mm512_setr_ps(0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15),mx=_mm512_set1_ps(W-2.01f),my=_mm512_set1_ps(H-2.01f),z0=_mm512_setzero_ps(),k128=_mm512_set1_ps(128.f),two=_mm512_set1_ps(2.f);
  __m512i vW=_mm512_set1_epi32(W),ff=_mm512_set1_epi32(255);
  for(int x=x0;x<x1;x+=16){
    __m512 X=_mm512_add_ps(_mm512_set1_ps(x),st),den=_mm512_fmadd_ps(a6,X,c2),Z=_mm512_rcp14_ps(den);Z=_mm512_mul_ps(Z,_mm512_fnmadd_ps(den,Z,two));
    __m512 u=_mm512_mul_ps(_mm512_fmadd_ps(a0,X,c0),Z),v=_mm512_mul_ps(_mm512_fmadd_ps(a3,X,c1),Z);
    __mmask16 g=_mm512_cmp_ps_mask(u,z0,_CMP_GE_OQ)&_mm512_cmp_ps_mask(v,z0,_CMP_GE_OQ)&_mm512_cmp_ps_mask(u,mx,_CMP_LT_OQ)&_mm512_cmp_ps_mask(v,my,_CMP_LT_OQ)&_mm512_cmp_ps_mask(den,z0,_CMP_GT_OQ);
    u=_mm512_maskz_mov_ps(g,u);v=_mm512_maskz_mov_ps(g,v);
    __m512i iu=_mm512_cvttps_epi32(u),iv=_mm512_cvttps_epi32(v),fu=_mm512_cvttps_epi32(_mm512_mul_ps(_mm512_sub_ps(u,_mm512_cvtepi32_ps(iu)),k128)),fv=_mm512_cvttps_epi32(_mm512_mul_ps(_mm512_sub_ps(v,_mm512_cvtepi32_ps(iv)),k128));
    __m512i ix=_mm512_add_epi32(_mm512_mullo_epi32(iv,vW),iu),p=_mm512_i32gather_epi32(ix,(const int*)I,1),q=_mm512_i32gather_epi32(ix,(const int*)(I+W),1);
    __m512i p0=_mm512_and_si512(p,ff),p1=_mm512_and_si512(_mm512_srli_epi32(p,8),ff),q0=_mm512_and_si512(q,ff),q1=_mm512_and_si512(_mm512_srli_epi32(q,8),ff);
    // small products fit 16 bits, so the cheap multiply does
    __m512i t0=_mm512_add_epi32(_mm512_slli_epi32(p0,7),_mm512_madd_epi16(_mm512_and_si512(_mm512_sub_epi32(p1,p0),_mm512_set1_epi32(0xffff)),fu)),t1=_mm512_add_epi32(_mm512_slli_epi32(q0,7),_mm512_madd_epi16(_mm512_and_si512(_mm512_sub_epi32(q1,q0),_mm512_set1_epi32(0xffff)),fu));
    __m512i r=_mm512_srli_epi32(_mm512_add_epi32(_mm512_slli_epi32(t0,7),_mm512_mullo_epi32(_mm512_sub_epi32(t1,t0),fv)),14);
    _mm_storeu_si128((__m128i*)(out+x),_mm512_cvtepi32_epi8(r));_mm_storeu_si128((__m128i*)(ok+x),_mm_maskz_set1_epi8(g,-1));
  }
}
static int OFF[64][2],NO=0;
int main(int c,char**v){
  // mvs W H D N refimg nbimgs... cams.bin(ref first) range.f32(w0 per pixel at 1/8 size, w step) out
  W=atoi(v[1]);H=atoi(v[2]);D=atoi(v[3]);int N=atoi(v[4]);if(N>MAXN)N=MAXN;
  ref=al(W*H+W);rd(v[5],ref,W*H);for(int i=0;i<N;i++){nb[i]=al(W*(H+1)+64);rd(v[6+i],nb[i],W*H);memcpy(nb[i]+W*H,nb[i]+W*(H-1),W);}
  Cam*C=malloc(sizeof(Cam)*(N+1));rd(v[6+N],C,sizeof(Cam)*(N+1));int w8=W/8,h8=H/8;float dw,*off8=al(w8*h8*4);{FILE*f=fopen(v[7+N],"rb");float hd[2];if(!f||fread(hd,4,2,f)!=2||fread(off8,4,w8*h8,f)!=(size_t)w8*h8)return 2;dw=hd[0];fclose(f);}
  for(int dy=-3;dy<=3;dy++)for(int dx=-4;dx<=4;dx++)if((dx||dy)&&((dx+dy)&1||(abs(dx)<=1&&abs(dy)<=1)))OFF[NO][0]=dx,OFF[NO][1]=dy,NO++;
  float A[MAXN][9],B[MAXN][3];
  for(int i=0;i<N;i++){Cam*r=C,*n=C+i+1;double Rr[9],tr[3];for(int a=0;a<3;a++)for(int b=0;b<3;b++){Rr[3*a+b]=0;for(int k=0;k<3;k++)Rr[3*a+b]+=n->R[3*a+k]*r->R[3*b+k];}
    for(int a=0;a<3;a++){tr[a]=n->t[a];for(int k=0;k<3;k++)tr[a]-=Rr[3*a+k]*r->t[k];}
    double Kn[9]={n->K[0],0,n->K[2],0,n->K[1],n->K[3],0,0,1},Ki[9]={1/r->K[0],0,-r->K[2]/r->K[0],0,1/r->K[1],-r->K[3]/r->K[1],0,0,1},T[9];
    for(int a=0;a<3;a++)for(int b=0;b<3;b++){T[3*a+b]=0;for(int k=0;k<3;k++)T[3*a+b]+=Kn[3*a+k]*Rr[3*k+b];}
    for(int a=0;a<3;a++){for(int b=0;b<3;b++){double s=0;for(int k=0;k<3;k++)s+=T[3*a+k]*Ki[3*k+b];A[i][3*a+b]=s;}B[i][a]=Kn[3*a]*tr[0]+Kn[3*a+1]*tr[1]+Kn[3*a+2]*tr[2];}}
  // first plane index of every pixel, smooth in space
  int16_t*O=al(W*H*2);int lo=1<<20,hi=0;for(int y=0;y<H;y++)for(int x=0;x<W;x++){float fx=(x+.5f)/8-.5f,fy=(y+.5f)/8-.5f;int a=fx<0?0:fx>w8-1.001f?w8-2:(int)fx,b=fy<0?0:fy>h8-1.001f?h8-2:(int)fy;float s=fx-a,t=fy-b;s=s<0?0:s>1?1:s;t=t<0?0:t>1?1:t;
    float o=(off8[b*w8+a]*(1-s)+off8[b*w8+a+1]*s)*(1-t)+(off8[(b+1)*w8+a]*(1-s)+off8[(b+1)*w8+a+1]*s)*t;int k=(int)floorf(o/dw);if(k<1)k=1;O[y*W+x]=k;if(k<lo)lo=k;if(k+D>hi)hi=k+D;}
  uint8_t*CV=al((size_t)W*H*D);memset(CV,40,(size_t)W*H*D);
  int W6=W/64;uint64_t*RM=al((size_t)W6*H*NO*8);for(int y=3;y<H-3;y++)for(int x=0;x<W;x+=64){__m512i rc=_mm512_loadu_si512(ref+y*W+x);for(int q=0;q<NO;q++)RM[((size_t)y*W6+x/64)*NO+q]=_mm512_cmpgt_epu8_mask(_mm512_loadu_si512(ref+y*W+x+OFF[q][1]*W+OFF[q][0]),rc);}
  int BND=16;uint8_t*wr=al(W*H+64),*ok=al(W*H+64);uint8_t*hm[MAXN];for(int i=0;i<N;i++)hm[i]=al(W*H+128);int take=N>=6?3:N>=4?2:N>=2?1:1;if(N>=8)take=4;
  uint8_t*AG=al((size_t)16*W*H+64);memset(AG,40,(size_t)16*W*H);static int ga[4096],gb[4096];for(int y=0;y<H;y++)ga[y]=W,gb[y]=0;
#define FLUSH(K0) {int k0_=(K0);for(int y=0;y<H;y++){if(gb[y]<=ga[y])continue;const int16_t*o=O+y*W;for(int x0=ga[y]&~15;x0<gb[y];x0+=16){__m128i v[16],t[16];for(int i=0;i<16;i++)v[i]=_mm_loadu_si128((__m128i*)(AG+((size_t)i*H+y)*W+x0));\
      for(int r=0;r<4;r++){for(int i=0;i<8;i++){t[2*i]=_mm_unpacklo_epi8(v[i],v[i+8]);t[2*i+1]=_mm_unpackhi_epi8(v[i],v[i+8]);}memcpy(v,t,sizeof v);}\
      for(int e=0;e<16;e++){int j=k0_-o[x0+e];if(j<=-16||j>=D)continue;uint32_t m=0xffff;if(j<0)m&=0xffffu<<(-j);if(j+16>D)m&=0xffffu>>(j+16-D);_mm_mask_storeu_epi8(CV+((size_t)y*W+x0+e)*D+j,(__mmask16)m,v[e]);}}\
      for(int i=0;i<16;i++)memset(AG+((size_t)i*H+y)*W+(ga[y]&~15),40,((gb[y]+15)&~15)-(ga[y]&~15));ga[y]=W;gb[y]=0;}}
  // which rows contain plane k
  for(int k=lo;k<hi;k++){
    static int xa[4096],xb[4096];int any=0;for(int y=0;y<H;y++){int a=W,b=0;const int16_t*o=O+y*W;for(int x=0;x<W;x+=8)if(k>=o[x]-6&&k<o[x]+D+6){if(x<a)a=x;b=x+8;}xa[y]=a;xb[y]=b;if(b>a)any=1;}if(!any){if(((k-lo)&15)==15||k==hi-1){FLUSH(k-((k-lo)&15))}continue;}
    float w=k*dw;
    for(int i=0;i<N;i++){
      for(int y=0;y<H;y++){int a=W,b=0;for(int q=-3;q<=3;q++){int yy=y+q;if(yy<0||yy>=H)continue;if(xa[yy]<a)a=xa[yy];if(xb[yy]>b)b=xb[yy];}a=a<8?0:a-8;b=b+8>W?W:b+8;if(b<=a)continue;a&=~15;warp_row(nb[i],A[i],B[i],w,y,a,b,wr+y*W,ok+y*W);}
      for(int y=0;y<H;y++){int a=xa[y],b=xb[y];if(b<=a)continue;uint8_t*h=hm[i]+y*W;if(y<3||y>=H-3){memset(h+a,NO,b-a);continue;}
        const uint8_t*s=wr+y*W,*o=ok+y*W;int a1=a&~63;const __m512i one=_mm512_set1_epi8(1);
        for(int x=a1;x<b;x+=64){__m512i sum=_mm512_setzero_si512(),sc=_mm512_loadu_si512(s+x);const uint64_t*rm=RM+((size_t)y*W6+x/64)*NO;
          for(int q=0;q<NO;q++){__mmask64 n=_mm512_cmpgt_epu8_mask(_mm512_loadu_si512(s+x+OFF[q][1]*W+OFF[q][0]),sc);sum=_mm512_mask_add_epi8(sum,n^rm[q],sum,one);}
          _mm512_storeu_si512(h+x,_mm512_mask_blend_epi8(_mm512_movepi8_mask(_mm512_loadu_si512(o+x)),_mm512_set1_epi8(NO),sum));}
      }
    }
    // mean of the best few neighbours, so a hidden or moving thing in some views does not matter
    for(int y=0;y<H;y++){if(xb[y]<=xa[y])continue;const int16_t*o=O+y*W;static uint8_t ag[4160] __attribute__((aligned(64)));int a0=xa[y]&~63;
      for(int x=a0;x<xb[y];x+=64){__m512i q[MAXN];for(int i=0;i<N;i++)q[i]=_mm512_loadu_si512(hm[i]+y*W+x);
        for(int t=0;t<take;t++)for(int i=N-1;i>t;i--){__m512i lo_=_mm512_min_epu8(q[i-1],q[i]);q[i]=_mm512_max_epu8(q[i-1],q[i]);q[i-1]=lo_;}
        __m512i s0=_mm512_setzero_si512();for(int t=0;t<take;t++)s0=_mm512_add_epi8(s0,_mm512_min_epu8(q[t],_mm512_set1_epi8(60)));   // up to 4 x 34 fits a byte
        if(take==1)s0=_mm512_add_epi8(s0,s0);else if(take==3)s0=_mm512_and_si512(_mm512_srli_epi16(_mm512_avg_epu8(s0,_mm512_add_epi8(s0,_mm512_and_si512(_mm512_srli_epi16(s0,2),_mm512_set1_epi8(63)))),0),_mm512_set1_epi8(-1));
        else if(take==4)s0=_mm512_and_si512(_mm512_srli_epi16(s0,1),_mm512_set1_epi8(127));
        _mm512_store_si512(ag+x,s0);}
      if(take==3)for(int x=xa[y];x<xb[y];x++){int s1=0,m[3]={255,255,255};for(int i=0;i<N;i++){int q=hm[i][y*W+x];if(q<m[0]){m[2]=m[1];m[1]=m[0];m[0]=q;}else if(q<m[1]){m[2]=m[1];m[1]=q;}else if(q<m[2])m[2]=q;}s1=m[0]+m[1]+m[2];ag[x]=s1*2/3;}
      if(xa[y]<ga[y])ga[y]=xa[y];if(xb[y]>gb[y])gb[y]=xb[y];memcpy(AG+((size_t)((k-lo)&15)*H+y)*W+a0,ag+a0,xb[y]-a0);}
    if(((k-lo)&15)==15||k==hi-1){FLUSH(k-((k-lo)&15))}
  }
  (void)BND;
  // semi-global smoothing, 8 directions, with each pixel's own depth window
  uint16_t*S=al((size_t)W*H*D*2);memset(S,0,(size_t)W*H*D*2);const int PAD=64,L=D+2*PAD+32;const int P1=7,P2a=62,P2b=22;
  static const int DR[8][2]={{1,0},{-1,0},{0,1},{0,-1},{1,1},{-1,-1},{1,-1},{-1,1}};
  uint16_t*cur=al((size_t)W*L*2),*prv=al((size_t)W*L*2);uint16_t*mc=al(W*2+64),*mp=al(W*2+64);
  for(int r=0;r<8;r++){int dx=DR[r][0],dy=DR[r][1];
    int ys=dy<0?H-1:0,ye=dy<0?-1:H,yi=dy<0?-1:1;
    for(int y=ys;y!=ye;y+=yi){
      int xs=dx<0?W-1:0,xe=dx<0?-1:W,xi=dx<0?-1:1;
      for(int x=xs;x!=xe;x+=xi){
        uint16_t*l=cur+(size_t)x*L+PAD;const uint8_t*cv=CV+((size_t)y*W+x)*D;int px=x-dx,py=y-dy;int in=px>=0&&px<W&&py>=0&&py<H;
        uint16_t mn=65535;for(int q=-PAD;q<0;q+=32)_mm512_storeu_si512(l+q,_mm512_set1_epi16(20000));for(int q=D;q<D+PAD;q+=32)_mm512_storeu_si512(l+q,_mm512_set1_epi16(20000));
        if(!in){for(int j=0;j<D;j++){l[j]=cv[j];if(l[j]<mn)mn=l[j];}}
        else{const uint16_t*p=(dy?prv:cur)+(size_t)px*L+PAD;uint16_t m0=(dy?mp:mc)[px];int sh=O[y*W+x]-O[py*W+px];if(sh>PAD-18)sh=PAD-18;if(sh<-(PAD-18))sh=-(PAD-18);
          int g=abs((int)ref[y*W+x]-(int)ref[py*W+px]);int P2=P2a-g;if(P2<P2b)P2=P2b;
          __m512i vm=_mm512_set1_epi16(m0),v2=_mm512_set1_epi16(m0+P2),v1=_mm512_set1_epi16(P1),best=_mm512_set1_epi16(-1);
          for(int j=0;j<D;j+=32){__m512i a=_mm512_loadu_si512(p+j+sh),b=_mm512_add_epi16(_mm512_min_epu16(_mm512_loadu_si512(p+j+sh-1),_mm512_loadu_si512(p+j+sh+1)),v1);
            __m512i e=_mm512_sub_epi16(_mm512_min_epu16(_mm512_min_epu16(a,b),v2),vm);e=_mm512_add_epi16(e,_mm512_cvtepu8_epi16(_mm256_loadu_si256((__m256i*)(cv+j))));_mm512_storeu_si512(l+j,e);best=_mm512_min_epu16(best,e);}
          mn=_mm512_reduce_min_epu32(_mm512_min_epu32(_mm512_and_si512(best,_mm512_set1_epi32(0xffff)),_mm512_srli_epi32(best,16)));}
        mc[x]=mn;uint16_t*s=S+((size_t)y*W+x)*D;for(int j=0;j<D;j+=32)_mm512_storeu_si512(s+j,_mm512_add_epi16(_mm512_loadu_si512(s+j),_mm512_loadu_si512(l+j)));
      }
      uint16_t*q=cur;cur=prv;prv=q;q=mc;mc=mp;mp=q;
    }
  }
  float*out=al(W*H*4);uint8_t*cf=al(W*H);
  for(int i=0;i<W*H;i++){const uint16_t*s=S+(size_t)i*D;uint16_t mn=65535;for(int j=0;j<D;j++)mn=s[j]<mn?s[j]:mn;int b=0;while(s[b]!=mn)b++;uint16_t s2=65535;for(int j=0;j<b-3;j++)s2=s[j]<s2?s[j]:s2;for(int j=b+4;j<D;j++)s2=s[j]<s2?s[j]:s2;
    float o=b;if(b>0&&b<D-1){float a=s[b-1],m=s[b],c2=s[b+1],q=a+c2-2*m;if(q>0)o+=.5f*(a-c2)/q;}
    int cst=CV[(size_t)i*D+b];float u=s2>0?1.f-(float)s[b]/s2:0;int cq=(int)(255*fminf(1,u*7)*(1-cst/70.f));if(b<=1||b>=D-2)cq=0;cf[i]=cq<0?0:cq;out[i]=1.f/((O[i]+o)*dw);}
  char fn[512];snprintf(fn,512,"%s.d",v[8+N]);FILE*f=fopen(fn,"wb");fwrite(out,4,W*H,f);fclose(f);snprintf(fn,512,"%s.c",v[8+N]);f=fopen(fn,"wb");fwrite(cf,1,W*H,f);fclose(f);return 0;}
