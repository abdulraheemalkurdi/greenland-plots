// put many depth maps together into one surface: signed distance in a box of small cubes, then one vertex per crossed cube (surface nets)
// fuse W H n list.txt cams.bin x0 y0 z0 nx ny nz vox mu out
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
#include <immintrin.h>
typedef struct{double K[4],R[9],t[3];}Cam;
int main(int c,char**v){int W=atoi(v[1]),H=atoi(v[2]),n=atoi(v[3]);Cam*C=malloc(sizeof(Cam)*n);FILE*f=fopen(v[5],"rb");if(!f||fread(C,sizeof(Cam),n,f)!=(size_t)n)return 1;fclose(f);
  float x0=atof(v[6]),y0=atof(v[7]),z0=atof(v[8]);int nx=atoi(v[9]),ny=atoi(v[10]),nz=atoi(v[11]);float vx=atof(v[12]),mu=atof(v[13]);size_t N=(size_t)nx*ny*nz;
  float*S=calloc(N+16,4),*G=calloc(N+16,4),*d=malloc((size_t)W*H*4);uint8_t*seen=calloc(N+16,1);f=fopen(v[4],"r");char fn[512];float pw;
  // optional: heights of the bare ground (nx x nz floats). A weak sheet there closes places nobody measured
  float*gh=0;if(c>15){gh=malloc((size_t)nx*nz*4);FILE*q=fopen(v[15],"rb");if(!q||fread(gh,4,(size_t)nx*nz,q)!=(size_t)nx*nz)return 4;fclose(q);
    for(int z=0;z<nz;z++)for(int x=0;x<nx;x++){float g=gh[(size_t)z*nx+x];if(g!=g)continue;size_t i=((size_t)z*nx+x)*ny;for(int y=0;y<ny;y++,i++){float s=y0+(y+.5f)*vx-g;if(s<-mu||s>mu)continue;S[i]=s*.02f;G[i]=.02f;seen[i]=1;}}}
  for(int k=0;k<n;k++){if(fscanf(f,"%511s %f",fn,&pw)!=2)return 2;FILE*q=fopen(fn,"rb");if(!q||fread(d,4,(size_t)W*H,q)!=(size_t)W*H){fprintf(stderr,"%s?\n",fn);return 3;}fclose(q);Cam*m=C+k;float r[9],t[3];for(int i=0;i<9;i++)r[i]=m->R[i];for(int i=0;i<3;i++)t[i]=m->t[i];float fx=m->K[0],fy=m->K[1],cx=m->K[2],cy=m->K[3];
    for(int z=0;z<nz;z++)for(int x=0;x<nx;x++){float X=x0+(x+.5f)*vx,Z=z0+(z+.5f)*vx,Y=y0+.5f*vx;float a=r[0]*X+r[1]*Y+r[2]*Z+t[0],b=r[3]*X+r[4]*Y+r[5]*Z+t[1],g=r[6]*X+r[7]*Y+r[8]*Z+t[2];float da=r[1]*vx,db=r[4]*vx,dg=r[7]*vx;size_t i=((size_t)z*nx+x)*ny;
      {const __m512 id=_mm512_setr_ps(0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15),VA=_mm512_set1_ps(da),VB=_mm512_set1_ps(db),VG=_mm512_set1_ps(dg),VM=_mm512_set1_ps(mu),FX=_mm512_set1_ps(fx),FY=_mm512_set1_ps(fy),CX=_mm512_set1_ps(cx),CY=_mm512_set1_ps(cy);const __m512i W_=_mm512_set1_epi32(W),lo=_mm512_set1_epi32(2),hx=_mm512_set1_epi32(W-2),hy=_mm512_set1_epi32(H-2);
      for(int y=0;y<ny;y+=16,i+=16){__m512 k=_mm512_add_ps(_mm512_set1_ps(y),id),g1=_mm512_fmadd_ps(VG,k,_mm512_set1_ps(g));__mmask16 m0=ny-y>=16?0xffff:(1u<<(ny-y))-1;m0=_mm512_mask_cmp_ps_mask(m0,g1,_mm512_set1_ps(4),_CMP_GT_OQ);if(!m0)continue;
        __m512 ig=_mm512_rcp14_ps(g1);ig=_mm512_mul_ps(ig,_mm512_fnmadd_ps(g1,ig,_mm512_set1_ps(2)));__m512i iu=_mm512_cvtps_epi32(_mm512_fmadd_ps(_mm512_mul_ps(_mm512_fmadd_ps(VA,k,_mm512_set1_ps(a)),ig),FX,CX)),iw=_mm512_cvtps_epi32(_mm512_fmadd_ps(_mm512_mul_ps(_mm512_fmadd_ps(VB,k,_mm512_set1_ps(b)),ig),FY,CY));
        m0=_mm512_mask_cmpge_epi32_mask(m0,iu,lo);m0=_mm512_mask_cmpge_epi32_mask(m0,iw,lo);m0=_mm512_mask_cmplt_epi32_mask(m0,iu,hx);m0=_mm512_mask_cmplt_epi32_mask(m0,iw,hy);if(!m0)continue;
        __m512 p=_mm512_mask_i32gather_ps(_mm512_setzero_ps(),m0,_mm512_add_epi32(_mm512_mullo_epi32(iw,W_),iu),d,4);m0=_mm512_mask_cmp_ps_mask(m0,p,_mm512_setzero_ps(),_CMP_GT_OQ);__m512 s=_mm512_sub_ps(p,g1);m0=_mm512_mask_cmp_ps_mask(m0,s,_mm512_set1_ps(-mu),_CMP_GE_OQ);if(!m0)continue;
        __mmask16 fr=_mm512_mask_cmp_ps_mask(m0,s,VM,_CMP_GT_OQ);__m512 wt=_mm512_mul_ps(_mm512_min_ps(_mm512_mul_ps(_mm512_set1_ps(2500.f),_mm512_mul_ps(ig,ig)),_mm512_set1_ps(4)),_mm512_set1_ps(pw));wt=_mm512_mask_mul_ps(wt,fr,wt,_mm512_set1_ps(.10f));s=_mm512_min_ps(s,VM);
        _mm512_mask_storeu_ps(S+i,m0,_mm512_fmadd_ps(s,wt,_mm512_loadu_ps(S+i)));_mm512_mask_storeu_ps(G+i,m0,_mm512_add_ps(wt,_mm512_loadu_ps(G+i)));__m128i sn=_mm_loadu_si128((__m128i*)(seen+i));_mm_mask_storeu_epi8(seen+i,m0&~fr,_mm_adds_epu8(sn,_mm_set1_epi8(1)));}}}}
  fclose(f);
#pragma GCC ivdep
  for(size_t i=0;i<N;i++)S[i]=G[i]>0&&(seen[i]>0||G[i]>.25f)?S[i]/G[i]:NAN;
  // surface nets
  int32_t*id=malloc(N*4);memset(id,255,N*4);size_t cap=1<<20,nv=0;float*V=malloc(cap*12);
#define I(x,y,z) (((size_t)(z)*nx+(x))*ny+(y))
  for(int z=0;z<nz-1;z++)for(int x=0;x<nx-1;x++)for(int y=0;y<ny-1;y++){float s[8];int ng=0,bad=0;for(int k=0;k<8;k++){s[k]=S[I(x+(k&1),y+(k>>1&1),z+(k>>2&1))];if(s[k]!=s[k]){bad=1;break;}if(s[k]<0)ng++;}if(bad||ng==0||ng==8)continue;
    float px=0,py=0,pz=0;int m=0;static const int E[12][2]={{0,1},{2,3},{4,5},{6,7},{0,2},{1,3},{4,6},{5,7},{0,4},{1,5},{2,6},{3,7}};for(int e=0;e<12;e++){int a=E[e][0],b=E[e][1];if((s[a]<0)==(s[b]<0))continue;float t=s[a]/(s[a]-s[b]);px+=(a&1)+t*((b&1)-(a&1));py+=(a>>1&1)+t*((b>>1&1)-(a>>1&1));pz+=(a>>2&1)+t*((b>>2&1)-(a>>2&1));m++;}
    if(nv==cap){cap*=2;V=realloc(V,cap*12);}V[3*nv]=x0+(x+.5f+px/m)*vx;V[3*nv+1]=y0+(y+.5f+py/m)*vx;V[3*nv+2]=z0+(z+.5f+pz/m)*vx;id[I(x,y,z)]=nv++;}
  size_t qc=1<<21,nf=0;int32_t*F=malloc(qc*12);
#define TRI(a,b,c_) {if(nf==qc){qc*=2;F=realloc(F,qc*12);}F[3*nf]=a;F[3*nf+1]=b;F[3*nf+2]=c_;nf++;}
#define QUAD(a,b,c_,d_,flip) {int A_=a,B_=b,C_=c_,D_=d_;if(A_>=0&&B_>=0&&C_>=0&&D_>=0){if(flip){TRI(A_,B_,C_);TRI(A_,C_,D_);}else{TRI(A_,C_,B_);TRI(A_,D_,C_);}}}
  for(int z=1;z<nz-1;z++)for(int x=1;x<nx-1;x++)for(int y=1;y<ny-1;y++){float a=S[I(x,y,z)];if(a!=a)continue;float b;
    b=S[I(x+1,y,z)];if(b==b&&(a<0)!=(b<0))QUAD(id[I(x,y-1,z-1)],id[I(x,y,z-1)],id[I(x,y,z)],id[I(x,y-1,z)],a<0);
    b=S[I(x,y+1,z)];if(b==b&&(a<0)!=(b<0))QUAD(id[I(x-1,y,z-1)],id[I(x-1,y,z)],id[I(x,y,z)],id[I(x,y,z-1)],a<0);
    b=S[I(x,y,z+1)];if(b==b&&(a<0)!=(b<0))QUAD(id[I(x-1,y-1,z)],id[I(x,y-1,z)],id[I(x,y,z)],id[I(x-1,y,z)],a<0);}
  f=fopen(v[14],"wb");int64_t h[2]={(int64_t)nv,(int64_t)nf};fwrite(h,8,2,f);fwrite(V,12,nv,f);fwrite(F,12,nf,f);fclose(f);printf("%zu vertices %zu faces\n",nv,nf);return 0;}
