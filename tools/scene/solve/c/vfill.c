// places no picture saw take the colour of the same wall or ground next to them, spread along the surface itself
// gcc -O3 -march=native -ffast-math -shared -fPIC -o vfill.so vfill.c -lm
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
#include <string.h>
static inline void bary(const float*g,const float*a,const float*b,const float*c,float*w){float u0=b[0]-a[0],u1=b[1]-a[1],u2=b[2]-a[2],v0=c[0]-a[0],v1=c[1]-a[1],v2=c[2]-a[2],p0=g[0]-a[0],p1=g[1]-a[1],p2=g[2]-a[2];float d00=u0*u0+u1*u1+u2*u2,d01=u0*v0+u1*v1+u2*v2,d11=v0*v0+v1*v1+v2*v2,d20=p0*u0+p1*u1+p2*u2,d21=p0*v0+p1*v1+p2*v2,q=d00*d11-d01*d01;if(q<1e-12f){w[0]=w[1]=w[2]=1.f/3;return;}w[1]=(d11*d20-d01*d21)/q;w[2]=(d00*d21-d01*d20)/q;w[0]=1-w[1]-w[2];float s=0;for(int e=0;e<3;e++){if(w[e]<0)w[e]=0;s+=w[e];}for(int e=0;e<3;e++)w[e]/=s;}
// V,N per atlas point; mp: atlas point -> joined point (nm of them)
void vfill(const float*G,const int32_t*I,int n,const float*conf,uint8_t*rgb,const float*V,const float*N,const int32_t*F,int nf,const int32_t*mp,int nv,int nm,int it,float dark){
  float*C=calloc((size_t)nm*4,4),*Q=calloc((size_t)nm*3,4),*D=malloc((size_t)nm*16);
  for(int i=0;i<nv;i++)for(int e=0;e<3;e++)Q[3*mp[i]+e]=N[3*i+e];
  double m[3]={0,0,0},mw=0;
  for(int i=0;i<n;i++)if(I[i]>=0&&conf[i]>0){const int32_t*k=F+3*(I[i]&~(1<<30));float w[3];bary(G+6*i,V+3*k[0],V+3*k[1],V+3*k[2],w);for(int e=0;e<3;e++){float*c=C+4*mp[k[e]];float q=w[e]*w[e];c[0]+=q*rgb[3*i];c[1]+=q*rgb[3*i+1];c[2]+=q*rgb[3*i+2];c[3]+=q;}m[0]+=rgb[3*i];m[1]+=rgb[3*i+1];m[2]+=rgb[3*i+2];mw++;}
  if(mw<1){free(C);free(Q);free(D);return;}for(int e=0;e<3;e++)m[e]/=mw;
  uint8_t*S=malloc(nm);for(int v=0;v<nm;v++){float*c=C+4*v;if(c[3]>.6f){S[v]=1;for(int e=0;e<3;e++)c[e]/=c[3];c[3]=1;}else{S[v]=0;for(int e=0;e<3;e++)c[e]=0;c[3]=0;}}
  // first a quick flood so that far places start with something, then even it out
  for(int t=0;t<it;t++){memset(D,0,(size_t)nm*16);
    for(int f=0;f<nf;f++)for(int e=0;e<3;e++){int a=mp[F[3*f+e]],b=mp[F[3*f+(e+1)%3]];if(a==b||(S[a]&&S[b]))continue;float d=Q[3*a]*Q[3*b]+Q[3*a+1]*Q[3*b+1]+Q[3*a+2]*Q[3*b+2];d=d>0?d*d:0;float w=.04f+d*d;
      if(C[4*b+3]>0&&!S[a]){float q=w*C[4*b+3];D[4*a]+=q*C[4*b];D[4*a+1]+=q*C[4*b+1];D[4*a+2]+=q*C[4*b+2];D[4*a+3]+=q;}if(C[4*a+3]>0&&!S[b]){float q=w*C[4*a+3];D[4*b]+=q*C[4*a];D[4*b+1]+=q*C[4*a+1];D[4*b+2]+=q*C[4*a+2];D[4*b+3]+=q;}}
    for(int v=0;v<nm;v++)if(!S[v]&&D[4*v+3]>0){float q=1/D[4*v+3];for(int e=0;e<3;e++)C[4*v+e]=D[4*v+e]*q;C[4*v+3]=1;}}
  for(int v=0;v<nm;v++)if(C[4*v+3]<=0)for(int e=0;e<3;e++)C[4*v+e]=m[e];
  for(int i=0;i<n;i++)if(I[i]>=0&&conf[i]<=0){const int32_t*k=F+3*(I[i]&~(1<<30));float w[3];bary(G+6*i,V+3*k[0],V+3*k[1],V+3*k[2],w);for(int e=0;e<3;e++){float x=(w[0]*C[4*mp[k[0]]+e]+w[1]*C[4*mp[k[1]]+e]+w[2]*C[4*mp[k[2]]+e])*dark+.5f;rgb[3*i+e]=x>255?255:x<0?0:x;}}
  free(C);free(Q);free(D);free(S);
}
