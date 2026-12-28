// flat walls and roofs with sharp edges: average the directions of neighbouring faces that agree, then move the points to fit them
// gcc -O3 -march=native -ffast-math -shared -fPIC -o denoise.so denoise.c -lm
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
#include <string.h>
void denoise(float*V,int nv,const int32_t*F,int nf,const uint8_t*fix,int n1,int n2,float T,float lim){
  int32_t*s=calloc(nv+2,4),*L=malloc((size_t)nf*12);for(int i=0;i<3*nf;i++)s[F[i]+2]++;for(int i=0;i<nv;i++)s[i+2]+=s[i+1];for(int f=0;f<nf;f++)for(int e=0;e<3;e++)L[s[F[3*f+e]+1]++]=f;
  float*N=malloc((size_t)nf*16),*M=malloc((size_t)nf*16);
  for(int f=0;f<nf;f++){const float*a=V+3*F[3*f],*b=V+3*F[3*f+1],*c=V+3*F[3*f+2];float u0=b[0]-a[0],u1=b[1]-a[1],u2=b[2]-a[2],v0=c[0]-a[0],v1=c[1]-a[1],v2=c[2]-a[2],x=u1*v2-u2*v1,y=u2*v0-u0*v2,z=u0*v1-u1*v0,l=sqrtf(x*x+y*y+z*z)+1e-12f;N[4*f]=x/l;N[4*f+1]=y/l;N[4*f+2]=z/l;N[4*f+3]=l*.5f+1e-6f;}
  // sums per point first, so each round is quick: a face looks at the faces around its three corners
  for(int it=0;it<n1;it++){
    for(int f=0;f<nf;f++){const float*n=N+4*f;float x=0,y=0,z=0;for(int e=0;e<3;e++){int v=F[3*f+e];for(int k=s[v];k<s[v+1];k++){const float*m=N+4*L[k];float d=n[0]*m[0]+n[1]*m[1]+n[2]*m[2]-T;if(d<=0)continue;d=d*d*m[3];x+=d*m[0];y+=d*m[1];z+=d*m[2];}}float l=sqrtf(x*x+y*y+z*z)+1e-12f;M[4*f]=x/l;M[4*f+1]=y/l;M[4*f+2]=z/l;M[4*f+3]=n[3];}
    float*t=N;N=M;M=t;}
  float*D=malloc((size_t)nv*12);float*V0=malloc((size_t)nv*12);memcpy(V0,V,(size_t)nv*12);
  for(int it=0;it<n2;it++){
    for(int v=0;v<nv;v++){float x=0,y=0,z=0;const float*p=V+3*v;int c=s[v+1]-s[v];for(int k=s[v];k<s[v+1];k++){int f=L[k];const float*n=N+4*f;const float*a=V+3*F[3*f],*b=V+3*F[3*f+1],*q=V+3*F[3*f+2];float h=n[0]*((a[0]+b[0]+q[0])/3-p[0])+n[1]*((a[1]+b[1]+q[1])/3-p[1])+n[2]*((a[2]+b[2]+q[2])/3-p[2]);x+=h*n[0];y+=h*n[1];z+=h*n[2];}
      D[3*v]=c?x/c:0;D[3*v+1]=c?y/c:0;D[3*v+2]=c?z/c:0;}
    for(int v=0;v<nv;v++)if(!fix[v]){float*p=V+3*v;const float*o=V0+3*v;for(int e=0;e<3;e++){p[e]+=D[3*v+e];float d=p[e]-o[e];if(d>lim)p[e]=o[e]+lim;else if(d<-lim)p[e]=o[e]-lim;}}}
  free(s);free(L);free(N);free(M);free(D);free(V0);
}
