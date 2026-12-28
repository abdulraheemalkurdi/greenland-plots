// picture baking: depth of the model from each camera, positions of every texel, and the colour of every texel from the best pictures
// gcc -O3 -march=native -ffast-math -fno-finite-math-only -fopenmp -shared -fPIC -o bake.so bake.c -lm
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
#define MIN(a,b) ((a)<(b)?(a):(b))
#define MAX(a,b) ((a)>(b)?(a):(b))
// cam: fx fy cx cy R[9] t[3]
void zrender(const float*V,int nv,const int32_t*F,int nf,const double*K,int W,int H,float*z){
  float*P=malloc((size_t)nv*12);float r[9],t[3];for(int i=0;i<9;i++)r[i]=K[4+i];for(int i=0;i<3;i++)t[i]=K[13+i];float fx=K[0],fy=K[1],cx=K[2],cy=K[3];
  for(int i=0;i<nv;i++){float x=V[3*i],y=V[3*i+1],w=V[3*i+2],a=r[0]*x+r[1]*y+r[2]*w+t[0],b=r[3]*x+r[4]*y+r[5]*w+t[1],g=r[6]*x+r[7]*y+r[8]*w+t[2];float q=g>.5f?1/g:0;P[3*i]=a*q*fx+cx;P[3*i+1]=b*q*fy+cy;P[3*i+2]=q;}
  float*q=calloc((size_t)W*H,4);
  for(int f=0;f<nf;f++){const float*a=P+3*F[3*f],*b=P+3*F[3*f+1],*c=P+3*F[3*f+2];if(a[2]<=0||b[2]<=0||c[2]<=0)continue;
    float x0=MIN(a[0],MIN(b[0],c[0])),x1=MAX(a[0],MAX(b[0],c[0])),y0=MIN(a[1],MIN(b[1],c[1])),y1=MAX(a[1],MAX(b[1],c[1]));if(x1<0||y1<0||x0>W-1||y0>H-1)continue;
    float d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(fabsf(d)<1e-9f)continue;float id=1/d;int ix0=MAX(0,(int)ceilf(x0)),ix1=MIN(W-1,(int)floorf(x1)),iy0=MAX(0,(int)ceilf(y0)),iy1=MIN(H-1,(int)floorf(y1));
    float dux=(c[1]-a[1])*id,duy=-(c[0]-a[0])*id,dvx=-(b[1]-a[1])*id,dvy=(b[0]-a[0])*id;
    for(int y=iy0;y<=iy1;y++){float u=(ix0-a[0])*dux+(y-a[1])*duy,v=(ix0-a[0])*dvx+(y-a[1])*dvy;float*p=q+(size_t)y*W;
      for(int x=ix0;x<=ix1;x++,u+=dux,v+=dvx){if(u<-1e-4f||v<-1e-4f||u+v>1.0001f)continue;float s=a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]);if(s>p[x])p[x]=s;}}}
  for(size_t i=0;i<(size_t)W*H;i++)z[i]=q[i]>0?1/q[i]:0;free(P);free(q);
}
// texel centres on the surface. out: 6 floats per texel (position, normal), id of the face (-1 empty). keep the highest point when faces overlap
void gbuf(const float*V,const float*N,const float*T,const int32_t*F,int nf,int W,int H,float*G,int32_t*I,int top){
  for(int f=0;f<nf;f++){const int32_t*k=F+3*f;const float*a=T+2*k[0],*b=T+2*k[1],*c=T+2*k[2];float x0=MIN(a[0],MIN(b[0],c[0])),x1=MAX(a[0],MAX(b[0],c[0])),y0=MIN(a[1],MIN(b[1],c[1])),y1=MAX(a[1],MAX(b[1],c[1]));
    float d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(fabsf(d)<1e-9f)continue;float id=1/d;int ix0=MAX(0,(int)floorf(x0-.5f)),ix1=MIN(W-1,(int)ceilf(x1+.5f)),iy0=MAX(0,(int)floorf(y0-.5f)),iy1=MIN(H-1,(int)ceilf(y1+.5f));
    float dux=(c[1]-a[1])*id,duy=-(c[0]-a[0])*id,dvx=-(b[1]-a[1])*id,dvy=(b[0]-a[0])*id;float eu=.5f*(fabsf(dux)+fabsf(duy)),ev=.5f*(fabsf(dvx)+fabsf(dvy)),ew=.5f*(fabsf(dux+dvx)+fabsf(duy+dvy));
    for(int y=iy0;y<=iy1;y++)for(int x=ix0;x<=ix1;x++){float u=(x-a[0])*dux+(y-a[1])*duy,v=(x-a[0])*dvx+(y-a[1])*dvy;int in=u>=0&&v>=0&&u+v<=1;if(!in&&(u<-eu||v<-ev||u+v>1+ew))continue;size_t i=(size_t)y*W+x;
      if(!in){if(I[i]>=0)continue;u=MAX(0,u);v=MAX(0,v);float s=u+v;if(s>1){u/=s;v/=s;}}
      float w=1-u-v,p[3];for(int e=0;e<3;e++)p[e]=w*V[3*k[0]+e]+u*V[3*k[1]+e]+v*V[3*k[2]+e];
      if(in&&I[i]>=0&&(I[i]&(1<<30))==0&&top&&G[6*i+1]>=p[1])continue;float*g=G+6*i;g[0]=p[0];g[1]=p[1];g[2]=p[2];for(int e=0;e<3;e++)g[3+e]=w*N[3*k[0]+e]+u*N[3*k[1]+e]+v*N[3*k[2]+e];I[i]=in?f:f|(1<<30);}}
}
typedef struct{const uint8_t*rgb;const float*z;double cam[16];float gain[3];float pri;int w,h,zw,zh;}View;   // cam belongs to the w x h picture; z is zw x zh
#define KN 6
typedef struct{float ub;int k;}Cd;static int cmpC(const void*a,const void*b){float x=((const Cd*)a)->ub,y=((const Cd*)b)->ub;return x<y?1:x>y?-1:0;}
void bake(const float*G,const int32_t*I,int W2,int H2,const View*V,int nv,float pw,float txm,uint8_t*out,float*conf,uint8_t*src){
  float(*M)[16]=malloc(sizeof(float)*16*nv);float(*O)[3]=malloc(sizeof(float)*3*nv);
  for(int k=0;k<nv;k++){for(int i=0;i<16;i++)M[k][i]=V[k].cam[i];for(int a=0;a<3;a++){double s=0;for(int j=0;j<3;j++)s-=V[k].cam[4+3*j+a]*V[k].cam[13+j];O[k][a]=s;}}
  const int BS=32;int bx=(W2+BS-1)/BS,by=(H2+BS-1)/BS;
#pragma omp parallel num_threads(2)
  {Cd*C0=malloc(sizeof(Cd)*nv);
#pragma omp for schedule(dynamic,4)
  for(int bb=0;bb<bx*by;bb++){int X0=(bb%bx)*BS,Y0=(bb/bx)*BS,X1=MIN(W2,X0+BS),Y1=MIN(H2,Y0+BS);float lo[3]={1e9,1e9,1e9},hi[3]={-1e9,-1e9,-1e9};int any=0;
    for(int y=Y0;y<Y1;y++)for(int x=X0;x<X1;x++){int i=y*W2+x;conf[i]=0;if(I[i]<0)continue;any=1;for(int e=0;e<3;e++){lo[e]=MIN(lo[e],G[6*i+e]);hi[e]=MAX(hi[e],G[6*i+e]);}}
    if(!any)continue;float c0=(lo[0]+hi[0])/2,c1=(lo[1]+hi[1])/2,c2=(lo[2]+hi[2])/2,rad=.5f*sqrtf((hi[0]-lo[0])*(hi[0]-lo[0])+(hi[1]-lo[1])*(hi[1]-lo[1])+(hi[2]-lo[2])*(hi[2]-lo[2]));int nc=0;
    // pictures that can reach this patch at all, the most detailed first
    for(int k=0;k<nv;k++){const float*q=M[k];float z=q[10]*c0+q[11]*c1+q[12]*c2+q[15];if(z+rad<4)continue;float zn=MAX(z-rad,4);if(z>rad+4){float u=(q[4]*c0+q[5]*c1+q[6]*c2+q[13])/z*q[0]+q[2],v=(q[7]*c0+q[8]*c1+q[9]*c2+q[14])/z*q[1]+q[3],mg=rad/zn*q[0]*1.5f;if(u<-mg||v<-mg||u>V[k].w+mg||v>V[k].h+mg)continue;}
      float s=q[0]/zn/txm;s=s/(1+.25f*s*s)*1.25f;if(q[0]/zn/txm>2)s=1.25f;C0[nc].ub=powf(s,pw)*V[k].pri;C0[nc++].k=k;}
    qsort(C0,nc,sizeof(Cd),cmpC);
    for(int yy=Y0;yy<Y1;yy++)for(int xx=X0;xx<X1;xx++){int i=yy*W2+xx;if(I[i]<0)continue;const float*g=G+6*i;float nl=1/sqrtf(g[3]*g[3]+g[4]*g[4]+g[5]*g[5]+1e-12f);float nx=g[3]*nl,ny=g[4]*nl,nz=g[5]*nl;
    float bw[KN],bu[KN],bv[KN];int bk[KN],m=0;
    for(int kk=0;kk<nc;kk++){int k=C0[kk].k;if(m&&C0[kk].ub<bw[0]*.004f)break;if(m==KN&&C0[kk].ub<=bw[KN-1])break;float dx=O[k][0]-g[0],dy=O[k][1]-g[1],dz=O[k][2]-g[2],L=sqrtf(dx*dx+dy*dy+dz*dz),c=(dx*nx+dy*ny+dz*nz)/L;if(c<.12f)continue;const float*q=M[k];
      float z=q[10]*g[0]+q[11]*g[1]+q[12]*g[2]+q[15];if(z<4)continue;float iz=1/z,u=(q[4]*g[0]+q[5]*g[1]+q[6]*g[2]+q[13])*iz*q[0]+q[2],v=(q[7]*g[0]+q[8]*g[1]+q[9]*g[2]+q[14])*iz*q[1]+q[3];
      float mx=MIN(MIN(u,V[k].w-1-u),MIN(v,V[k].h-1-v));if(mx<6)continue;
      float s=q[0]*iz*sqrtf(c)/txm;s=s/(1+.25f*s*s)*1.25f;float w=powf(MAX(s,1e-3f),pw)*MIN(1,mx*.012f)*V[k].pri;if(m==KN&&w<=bw[KN-1])continue;
      float sx=(float)V[k].zw/V[k].w,zu=(u+.5f)*sx-.5f,zv=(v+.5f)*sx-.5f;int a=(int)(zu+.5f),b=(int)(zv+.5f);if(a<1||b<1||a>=V[k].zw-1||b>=V[k].zh-1)continue;const float*zb=V[k].z+(size_t)b*V[k].zw;float tol=.25f+z*.004f/MAX(c,.2f);
      float z0=zb[a],zm=z0;for(int e=-1;e<=1;e++)for(int f=-1;f<=1;f++){float r=zb[a+f+e*V[k].zw];if(r>0&&r<zm)zm=r;}
      if(z0>0&&z0<z-tol)continue;if(zm<z-tol*2)w*=.25f;                      // next to something in front: only if nothing better
      int j;if(m<KN)j=m++;else if(w>bw[KN-1])j=KN-1;else continue;while(j>0&&bw[j-1]<w){bw[j]=bw[j-1];bu[j]=bu[j-1];bv[j]=bv[j-1];bk[j]=bk[j-1];j--;}bw[j]=w;bu[j]=u;bv[j]=v;bk[j]=k;}
    if(!m)continue;
    float C[KN][3],l[KN];while(m>1&&bw[m-1]<bw[0]*.004f)m--;
    for(int j=0;j<m;j++){const View*q=V+bk[j];int a=(int)bu[j],b=(int)bv[j];float s=bu[j]-a,t=bv[j]-b;const uint8_t*p=q->rgb+((size_t)b*q->w+a)*3,*p2=p+q->w*3;for(int e=0;e<3;e++)C[j][e]=((p[e]*(1-s)+p[3+e]*s)*(1-t)+(p2[e]*(1-s)+p2[3+e]*s)*t)*q->gain[e];l[j]=C[j][0]*.114f+C[j][1]*.587f+C[j][2]*.299f;}
    // a passing car or person appears in few pictures: stay close to the middle value of the good ones
    float W=0;float cc[3]={0,0,0};
    if(m>=3){int o[KN];for(int j=0;j<m;j++){int a=j;o[j]=j;while(a>0&&l[o[a-1]]>l[j]){o[a]=o[a-1];a--;}o[a]=j;}float T=0,h=0;float cw[KN];for(int j=0;j<m;j++){cw[j]=sqrtf(bw[j]/bw[0])+.15f;T+=cw[j];}int md=o[0];for(int j=0;j<m;j++){h+=cw[o[j]];if(h>=T*.5f){md=o[j];break;}}
      for(int j=0;j<m;j++){float d=0;for(int e=0;e<3;e++)d+=fabsf(C[j][e]-C[md][e]);d=d/(18.f+.18f*l[md]*3);float w=bw[j]/(1+d*d*d*d);W+=w;for(int e=0;e<3;e++)cc[e]+=w*C[j][e];}}
    else for(int j=0;j<m;j++){W+=bw[j];for(int e=0;e<3;e++)cc[e]+=bw[j]*C[j][e];}
    for(int e=0;e<3;e++){float x=cc[e]/W+.5f;out[3*i+e]=x>255?255:x<0?0:x;}conf[i]=bw[0];if(src)src[i]=m;}
  }free(C0);}
  free(M);free(O);
}
// which faces does a camera really see (centre of the face against the depth picture)
void seen(const float*V,const int32_t*F,int nf,const double*K,int W,int H,const float*z,uint8_t*s){
  float r[9],t[3];for(int i=0;i<9;i++)r[i]=K[4+i];for(int i=0;i<3;i++)t[i]=K[13+i];float fx=K[0],fy=K[1],cx=K[2],cy=K[3];
  for(int f=0;f<nf;f++){if(s[f]>=3)continue;const float*a=V+3*F[3*f],*b=V+3*F[3*f+1],*c=V+3*F[3*f+2];float x=(a[0]+b[0]+c[0])/3,y=(a[1]+b[1]+c[1])/3,w=(a[2]+b[2]+c[2])/3;float g=r[6]*x+r[7]*y+r[8]*w+t[2];if(g<2)continue;float ig=1/g,u=(r[0]*x+r[1]*y+r[2]*w+t[0])*ig*fx+cx+.5f,v=(r[3]*x+r[4]*y+r[5]*w+t[1])*ig*fy+cy+.5f;if(u<1||v<1||u>=W-1||v>=H-1)continue;float q=z[(size_t)(int)v*W+(int)u];if(q>0&&g<q+.15f+q*.003f)s[f]++;}
}
