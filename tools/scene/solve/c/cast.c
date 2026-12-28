// vertical lines through the surface: every crossing with its height and whether it faces up
// gcc -O3 -march=native -ffast-math -shared -fPIC -o cast.so cast.c -lm
#include <stddef.h>
#include <stdint.h>
#include <math.h>
long cast(const float*V,const int32_t*F,int nf,float x0,float z0,float cell,int nx,int nz,int32_t*oc,float*oh,int32_t*of,long cap){
  long n=0;for(int f=0;f<nf;f++){const float*a=V+3*F[3*f],*b=V+3*F[3*f+1],*c=V+3*F[3*f+2];float ax=(a[0]-x0)/cell-.5f,az=(a[2]-z0)/cell-.5f,bx=(b[0]-x0)/cell-.5f,bz=(b[2]-z0)/cell-.5f,cx=(c[0]-x0)/cell-.5f,cz=(c[2]-z0)/cell-.5f;
    float d=(bx-ax)*(cz-az)-(bz-az)*(cx-ax);if(fabsf(d)<1e-7f)continue;float id=1/d;int i0=(int)ceilf(fminf(ax,fminf(bx,cx))),i1=(int)floorf(fmaxf(ax,fmaxf(bx,cx))),j0=(int)ceilf(fminf(az,fminf(bz,cz))),j1=(int)floorf(fmaxf(az,fmaxf(bz,cz)));if(i0<0)i0=0;if(j0<0)j0=0;if(i1>=nx)i1=nx-1;if(j1>=nz)j1=nz-1;
    for(int j=j0;j<=j1;j++)for(int i=i0;i<=i1;i++){float u=((i-ax)*(cz-az)-(j-az)*(cx-ax))*id,v=((bx-ax)*(j-az)-(bz-az)*(i-ax))*id;if(u<0||v<0||u+v>1)continue;if(n==cap)return n;oc[n]=j*nx+i;oh[n]=a[1]+u*(b[1]-a[1])+v*(c[1]-a[1]);of[n++]=d>0?-f-1:f;}}
  return n;}
