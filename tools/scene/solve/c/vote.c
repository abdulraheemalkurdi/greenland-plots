// does each face agree with the measured distances? count pictures that measured it there, and pictures that looked straight through it
// gcc -O3 -march=native -ffast-math -shared -fPIC -o vote.so vote.c -lm
#include <stddef.h>
#include <stdint.h>
#include <math.h>
void vote(const float*C,int n,const double*K,int W,int H,const float*d,uint8_t*sup,uint8_t*thr,float far){
  float r[9],t[3];for(int i=0;i<9;i++)r[i]=K[4+i];for(int i=0;i<3;i++)t[i]=K[13+i];float fx=K[0],fy=K[1],cx=K[2]+.5f,cy=K[3]+.5f;
  for(int i=0;i<n;i++){const float*p=C+3*i;float g=r[6]*p[0]+r[7]*p[1]+r[8]*p[2]+t[2];if(g<5||g>far)continue;float ig=1/g,u=(r[0]*p[0]+r[1]*p[1]+r[2]*p[2]+t[0])*ig*fx+cx;if(u<2||u>=W-2)continue;float v=(r[3]*p[0]+r[4]*p[1]+r[5]*p[2]+t[1])*ig*fy+cy;if(v<2||v>=H-2)continue;
    int a=(int)u,b=(int)v;const float*q=d+(size_t)b*W+a;if(q[0]<=0)continue;float lo=q[0],hi=q[0];for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float z=q[y*W+x];if(z<=0){lo=0;continue;}if(z<lo)lo=z;if(z>hi)hi=z;}
    float e=.45f+.008f*g;if(q[0]>g-e&&q[0]<g+e){if(sup[i]<255)sup[i]++;}else if(lo>g+e*2.2f){if(thr[i]<255)thr[i]++;}}
}
