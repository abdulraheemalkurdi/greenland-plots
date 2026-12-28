// height histogram per square metre from the measured distances.  gcc -O3 -march=native -ffast-math -shared -fPIC -o ras.so ras.c -lm
#include <stdint.h>
#include <math.h>
void hist(const float*z,const double*K,int W,int H,int st,const float*base,int nx,int nz,float x0,float z0,float cell,float lo,float bin,int nb,uint16_t*h,float maxd){
  float r[9],C[3];for(int i=0;i<9;i++)r[i]=K[4+i];for(int a=0;a<3;a++){double s=0;for(int j=0;j<3;j++)s-=K[4+3*j+a]*K[13+j];C[a]=s;}
  for(int y=0;y<H;y+=st)for(int x=0;x<W;x+=st){float d=z[(long)y*W+x];if(d<=0||d>maxd)continue;float a=(x-K[2])/K[0]*d,b=(y-K[3])/K[1]*d;float X=r[0]*a+r[3]*b+r[6]*d+C[0],Y=r[1]*a+r[4]*b+r[7]*d+C[1],Z=r[2]*a+r[5]*b+r[8]*d+C[2];
    int i=(int)floorf((X-x0)/cell),j=(int)floorf((Z-z0)/cell);if(i<0||j<0||i>=nx||j>=nz)continue;long k=(long)j*nx+i;int q=(int)((Y-base[k]-lo)/bin);if(q<0||q>=nb)continue;uint16_t*p=h+k*nb+q;if(*p<65535)(*p)++;}
}
// starting guess for the surface: a thin sheet on the bare ground, easily overruled by measurements
