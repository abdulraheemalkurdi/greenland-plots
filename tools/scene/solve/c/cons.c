// keep a depth only where neighbouring depth maps agree with it. cons W H N self.d self.c [nb.d ...] cams.bin(self first) out.d32
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
typedef struct{double K[4],R[9],t[3];}Cam;
static void rd(const char*f,void*p,size_t n){FILE*q=fopen(f,"rb");if(!q||fread(p,1,n,q)!=n){fprintf(stderr,"cannot read %s\n",f);exit(1);}fclose(q);}
int main(int c,char**v){int W=atoi(v[1]),H=atoi(v[2]),N=atoi(v[3]);size_t n=(size_t)W*H;float*d=malloc(n*4),*sum=malloc(n*4);uint8_t*q=malloc(n),*ct=calloc(n,1),*bad=calloc(n,1);rd(v[4],d,n*4);rd(v[5],q,n);
  Cam*C=malloc(sizeof(Cam)*(N+1));rd(v[6+N],C,sizeof(Cam)*(N+1));for(size_t i=0;i<n;i++)sum[i]=d[i];float*e=malloc(n*4);
  for(int k=0;k<N;k++){rd(v[6+k],e,n*4);Cam*r=C,*m=C+k+1;double R[9],t[3];for(int a=0;a<3;a++)for(int b=0;b<3;b++){R[3*a+b]=0;for(int j=0;j<3;j++)R[3*a+b]+=m->R[3*a+j]*r->R[3*b+j];}for(int a=0;a<3;a++){t[a]=m->t[a];for(int j=0;j<3;j++)t[a]-=R[3*a+j]*r->t[j];}
    float R0=R[0],R1=R[1],R2=R[2],R3=R[3],R4=R[4],R5=R[5],R6=R[6],R7=R[7],R8=R[8];
    for(int y=0;y<H;y++)for(int x=0;x<W;x++){size_t i=(size_t)y*W+x;if(!q[i])continue;float z=d[i],X=(x-r->K[2])/r->K[0]*z,Y=(y-r->K[3])/r->K[1]*z;float a=R0*X+R1*Y+R2*z+t[0],b=R3*X+R4*Y+R5*z+t[1],g=R6*X+R7*Y+R8*z+t[2];if(g<1)continue;
      float u=a/g*m->K[0]+m->K[2],w=b/g*m->K[1]+m->K[3];int iu=(int)(u+.5f),iw=(int)(w+.5f);if(iu<0||iw<0||iu>=W||iw>=H)continue;float p=e[(size_t)iw*W+iu];float rel=p/g-1;if(fabsf(rel)<.011f){ct[i]++;sum[i]+=z*(1+rel);}else if(rel>.03f&&bad[i]<250)bad[i]++;}}
  float*o=malloc(n*4);for(size_t i=0;i<n;i++)o[i]=q[i]>10&&ct[i]>=bad[i]&&(ct[i]>=2||(ct[i]==1&&q[i]>25)||(bad[i]==0&&q[i]>90))?sum[i]/(ct[i]+1):0;
  // drop lonely specks
  for(int y=1;y<H-1;y++)for(int x=1;x<W-1;x++){size_t i=(size_t)y*W+x;if(!o[i])continue;int s=0;for(int b=-1;b<=1;b++)for(int a=-1;a<=1;a++){float z=o[i+b*W+a];if(z>0&&fabsf(z/o[i]-1)<.02f)s++;}if(s<4)o[i]=0;}
  FILE*f=fopen(v[7+N],"wb");fwrite(o,4,n,f);fclose(f);return 0;}
