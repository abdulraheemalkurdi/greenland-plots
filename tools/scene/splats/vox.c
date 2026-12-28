#include <stdint.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
typedef struct{uint64_t k;float p[3],n[3],c[3],w;}V;static V*T;static uint64_t M;static int64_t N;
void vox_new(int bits){M=(1ull<<bits)-1;free(T);T=calloc(M+1,sizeof(V));N=0;}
int64_t vox_count(){return N;}
// depth picture -> points in the grid. cam: 9 turn 3 shift f cx cy. lev: spacing level per 5 m cell (255 = skip)
void vox_add(const float*z,const uint8_t*rgb,int w,int h,int st,int off,const double*cam,const uint8_t*lev,int nx,int nz,double x0,double z0,double cs,const float*sp,float zmax){const double*R=cam,*t=cam+9;double f=cam[12],cx=cam[13],cy=cam[14];
 for(int y=2+off%st;y<h-2;y+=st)for(int x=2+(off/st)%st;x<w-2;x+=st){float d=z[y*w+x];if(d<4||d>zmax)continue;float a=z[y*w+x-1],b=z[y*w+x+1],e=z[(y-1)*w+x],g=z[(y+1)*w+x];if(a<=0||b<=0||e<=0||g<=0)continue;
  double qx=(x-cx)/f*d-t[0],qy=(y-cy)/f*d-t[1],qz=d-t[2],px=R[0]*qx+R[3]*qy+R[6]*qz,py=R[1]*qx+R[4]*qy+R[7]*qz,pz=R[2]*qx+R[5]*qy+R[8]*qz;int gx=(int)floor((px-x0)/cs),gz=(int)floor((pz-z0)/cs);if(gx<0||gz<0||gx>=nx||gz>=nz)continue;int l=lev[gz*nx+gx];if(l==255)continue;
  // normal from the neighbours, on the nearer side of a step
  double dx=fabsf(b-d)<fabsf(d-a)?b-d:d-a,dy=fabsf(g-d)<fabsf(d-e)?g-d:d-e;double ux=(d+(x-cx)*dx)/f,uy=(y-cy)*dx/f,uz=dx,vx=(x-cx)*dy/f,vy=(d+(y-cy)*dy)/f,vz=dy;double nx_=uy*vz-uz*vy,ny_=uz*vx-ux*vz,nz_=ux*vy-uy*vx,q=sqrt(nx_*nx_+ny_*ny_+nz_*nz_)+1e-12;nx_/=-q;ny_/=-q;nz_/=-q;
  double Nx=R[0]*nx_+R[3]*ny_+R[6]*nz_,Ny=R[1]*nx_+R[4]*ny_+R[7]*nz_,Nz=R[2]*nx_+R[5]*ny_+R[8]*nz_;double s=sp[l];int64_t ix=(int64_t)floor(px/s)+(1<<19),iy=(int64_t)floor(py/s)+(1<<19),iz=(int64_t)floor(pz/s)+(1<<19);uint64_t k=((uint64_t)ix<<43)|((uint64_t)iy<<23)|((uint64_t)iz<<3)|l;k|=0;
  uint64_t H=k*0x9E3779B97F4A7C15ull;H^=H>>29;H&=M;while(T[H].k&&T[H].k!=k)H=(H+1)&M;V*v=T+H;if(!v->k){if(N>(int64_t)(M*.8))return;v->k=k;N++;}float wt=1.f/(d*d);const uint8_t*c=rgb+(y*w+x)*3;v->p[0]+=wt*px;v->p[1]+=wt*py;v->p[2]+=wt*pz;v->n[0]+=wt*Nx;v->n[1]+=wt*Ny;v->n[2]+=wt*Nz;v->c[0]+=wt*c[0];v->c[1]+=wt*c[1];v->c[2]+=wt*c[2];v->w+=wt;}}
int64_t vox_get(float*o){int64_t n=0;for(uint64_t i=0;i<=M;i++)if(T[i].k){V*v=T+i;float w=1/v->w;float*q=o+n*10;for(int k=0;k<3;k++){q[k]=v->p[k]*w;q[3+k]=v->n[k]*w;q[6+k]=v->c[k]*w/255.f;}q[9]=(float)(v->k&7);n++;}free(T);T=0;return n;}
