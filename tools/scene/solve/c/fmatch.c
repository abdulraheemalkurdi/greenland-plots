// nearest-neighbour matching of SIFT descriptors, both ways, with the usual ratio test. Uses the processor's byte dot-product instructions.
// fmatch desc.bin index.bin pairs.bin out.bin ratio     gcc -O3 -march=native -fopenmp -o fmatch fmatch.c -lm
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
#include <immintrin.h>
#include <sys/mman.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <omp.h>
typedef struct{int64_t off;int32_t n,pad;}Ix;
static float ANG[262145/8+2];
static inline float ang(int d){if(d<0)d=0;if(d>262144)d=262144;return ANG[d>>3];}
int main(int c,char**v){
  struct stat st;int fd=open(v[1],O_RDONLY);fstat(fd,&st);uint8_t*D=mmap(0,st.st_size,PROT_READ,MAP_SHARED,fd,0);
  FILE*f=fopen(v[2],"rb");fseek(f,0,SEEK_END);int N=ftell(f)/sizeof(Ix);rewind(f);Ix*I=malloc(N*sizeof(Ix));if(fread(I,sizeof(Ix),N,f)!=(size_t)N)return 1;fclose(f);
  f=fopen(v[3],"rb");fseek(f,0,SEEK_END);int P=ftell(f)/8;rewind(f);int32_t*Q=malloc(P*8);if(fread(Q,8,P,f)!=(size_t)P)return 1;fclose(f);
  float ratio=atof(v[5]);for(int i=0;i<=262144/8;i++)ANG[i]=acosf(fminf(1,i*8/262144.f));
  FILE*o=fopen(v[4],"wb");int done=0;double t0=omp_get_wtime();
#pragma omp parallel num_threads(2)
  {int cap=16384;int32_t*b1=aligned_alloc(64,cap*4),*b2=aligned_alloc(64,cap*4),*bi=aligned_alloc(64,cap*4),*q1=malloc(cap*4),*q2=malloc(cap*4),*qi=malloc(cap*4);uint8_t*T=aligned_alloc(64,(size_t)cap*128+4096);int32_t*sa=malloc(cap*4);uint32_t*M=malloc(cap*8);int last=-1;
#pragma omp for schedule(dynamic,8)
  for(int p=0;p<P;p++){int a=Q[2*p],b=Q[2*p+1];int na=I[a].n,nb=I[b].n;const uint8_t*A=D+I[a].off,*B=D+I[b].off;if(na<8||nb<8){
#pragma omp critical
      {int32_t h[4]={a,b,0,0};fwrite(h,4,4,o);done++;}continue;}
    int nk=(nb+15)/16;
    if(last!=b){memset(T,0,(size_t)nk*2048);for(int j=0;j<nb;j++){uint8_t*t=T+(j/16)*2048+(j%16)*4;const uint8_t*s=B+j*128;for(int g=0;g<32;g++)for(int e=0;e<4;e++)t[g*64+e]=s[4*g+e]^128;}for(int j=nb;j<nk*16;j++){uint8_t*t=T+(j/16)*2048+(j%16)*4;for(int g=0;g<32;g++)for(int e=0;e<4;e++)t[g*64+e]=128;}last=b;}
    for(int i=0;i<na;i++){int s=0;for(int e=0;e<128;e++)s+=A[i*128+e];sa[i]=s*128;q1[i]=q2[i]=-1;qi[i]=-1;}
    for(int j=0;j<nk*16;j++){b1[j]=b2[j]=-1;bi[j]=-1;}
    // blocks of B that fit in the inner cache, six queries at a time
    for(int k0=0;k0<nk;k0+=12){int k1=k0+12<nk?k0+12:nk;
      for(int i=0;i<na;i+=6){int m=na-i<6?na-i:6;
        __m512i r1[6],r2[6],ri[6];for(int q=0;q<m;q++){r1[q]=_mm512_set1_epi32(q1[i+q]);r2[q]=_mm512_set1_epi32(q2[i+q]);ri[q]=_mm512_set1_epi32(qi[i+q]);}
        for(int k=k0;k<k1;k++){const uint8_t*t=T+(size_t)k*2048;__m512i s[6];for(int q=0;q<6;q++)s[q]=_mm512_setzero_si512();
          if(m==6)for(int g=0;g<32;g++){__m512i y=_mm512_load_si512(t+g*64);
#define DP(q) s[q]=_mm512_dpbusd_epi32(s[q],_mm512_set1_epi32(*(const int32_t*)(A+(i+q)*128+4*g)),y);
            DP(0)DP(1)DP(2)DP(3)DP(4)DP(5)}
          else for(int g=0;g<32;g++){__m512i y=_mm512_load_si512(t+g*64);for(int q=0;q<m;q++)DP(q)}
          __m512i B1=_mm512_load_si512(b1+k*16),B2=_mm512_load_si512(b2+k*16),BI=_mm512_load_si512(bi+k*16),J=_mm512_add_epi32(_mm512_set1_epi32(k*16),_mm512_setr_epi32(0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15));
          for(int q=0;q<m;q++){__m512i d=_mm512_add_epi32(s[q],_mm512_set1_epi32(sa[i+q]));
            __mmask16 u=_mm512_cmpgt_epi32_mask(d,B1);B2=_mm512_mask_blend_epi32(u,_mm512_max_epi32(B2,d),B1);B1=_mm512_max_epi32(B1,d);BI=_mm512_mask_mov_epi32(BI,u,_mm512_set1_epi32(i+q));
            u=_mm512_cmpgt_epi32_mask(d,r1[q]);r2[q]=_mm512_mask_blend_epi32(u,_mm512_max_epi32(r2[q],d),r1[q]);r1[q]=_mm512_max_epi32(r1[q],d);ri[q]=_mm512_mask_mov_epi32(ri[q],u,J);}
          _mm512_store_si512(b1+k*16,B1);_mm512_store_si512(b2+k*16,B2);_mm512_store_si512(bi+k*16,BI);}
        for(int q=0;q<m;q++){int32_t x[16],y[16],z[16];_mm512_storeu_si512(x,r1[q]);_mm512_storeu_si512(y,r2[q]);_mm512_storeu_si512(z,ri[q]);int b_=-1,s_=-1,g=-1;
          for(int e=0;e<16;e++)if(x[e]>b_){b_=x[e];g=e;}
          s_=y[g];for(int e=0;e<16;e++)if(e!=g&&z[e]!=z[g]&&x[e]>s_)s_=x[e];q1[i+q]=b_;q2[i+q]=s_;qi[i+q]=z[g];}
      }}
    int m=0;for(int i=0;i<na;i++){int j=qi[i];if(j<0||j>=nb||bi[j]!=i)continue;float d1=ang(q1[i]);if(d1>.7f)continue;if(d1>=ratio*ang(q2[i])||d1>=ratio*ang(b2[j]))continue;M[2*m]=i;M[2*m+1]=j;m++;}
#pragma omp critical
    {int32_t h[4]={a,b,m,0};fwrite(h,4,4,o);fwrite(M,8,m,o);if(++done%2000==0)fprintf(stderr,"%d/%d %.0fs\n",done,P,omp_get_wtime()-t0);}
  }}
  fclose(o);fprintf(stderr,"%d pairs %.0fs\n",P,omp_get_wtime()-t0);return 0;}
