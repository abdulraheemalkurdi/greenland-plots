# the country around the project, out to the horizon: coarse splats on the measured terrain, coloured from the pictures
import numpy as np,sys,os,cv2,time
from scipy import ndimage as ndi
from data import *
os.chdir('/home/claude/real')
from maketiles import Reg
T=Reg();F=np.load('/home/claude/next/data/far20.npy')-60;D=np.load('/home/claude/gs/cells.npz');seen=D['seen'];x0,z0,cs=D['o'];Z=np.load('cams.npz');X=Z['X'].astype(float);E=Z['E']
# heights on a 40 m grid out to 5 km: satellite terrain near, triangulated points further out
g=40.;n=251;ax=(np.arange(n)-125)*g;GX,GZ=np.meshgrid(ax,ax);px,pz=T.inv(GX,GZ);H=ndi.map_coordinates(F,[(pz+1100)/20,(px+1400)/20],order=1,mode='nearest');H=(H-T.dy)*T.k;ins=(abs(px)<1400)&(abs(pz)<1100)
q=(E<1.6)&(np.hypot(X[:,0],X[:,2])<5400);i=((X[q,2]/g+125).round().astype(int)).clip(0,n-1);j=((X[q,0]/g+125).round().astype(int)).clip(0,n-1);S=np.zeros((n,n));W=S.copy();np.add.at(S,(i,j),X[q,1]);np.add.at(W,(i,j),1);W[ins]=0;S[ins]=0;nu,de=np.zeros((n,n)),np.zeros((n,n))
for s in (1,2,4,8,16): a=ndi.gaussian_filter(S,s);b=ndi.gaussian_filter(W,s);nu+=a/s**2;de+=b/s**2
m=nu/np.maximum(de,1e-12);d=ndi.distance_transform_edt(~ins)*g;w=np.clip(d/400,0,1)*np.clip(de/1e-6,0,1);H=np.where(ins,H,H*(1-w)+m*w);print('terrain heights',np.percentile(H,[0,5,50,95,100]).round())
hz=lambda x,z:ndi.map_coordinates(H,[z/g+125,x/g+125],order=1,mode='nearest')
near=ndi.distance_transform_edt(~np.pad(seen,200))*cs;dn=lambda x,z:ndi.map_coordinates(near,[(z-z0)/cs-.5+200,(x-x0)/cs-.5+200],order=1,mode='nearest')
rng=np.random.default_rng(3);out=[]
for s,a,b,R in ((3.4,3.,420.,1500.),(7.5,420.,1000.,2300.),(24.,1000.,1e9,4900.)):
    u=np.arange(-R,R,s);x,z=np.meshgrid(u,u);x=(x+rng.uniform(-.35,.35,x.shape)*s).ravel();z=(z+rng.uniform(-.35,.35,z.shape)*s).ravel();q=dn(x,z);k=(q>a)&(q<=b)&(np.hypot(x,z)<4900);x,z=x[k],z[k];out.append(np.c_[x,hz(x,z)+.02*s,z,np.full(len(x),s)]);print('spacing',s,len(x))
P_=np.concatenate(out);C=np.zeros((len(P_),3));N=np.zeros(len(P_));t=time.time()
ks=[int(i) for i in IDS if V.kind[i]==0 and V.C[i][1]>60];ks=[ks[a] for a in np.linspace(0,len(ks)-1,220).astype(int)]
for i in ks:
    u,v,w=V.proj(i,P_[:,:3]);ok=(w>40)&(u>4)&(v>4)&(u<955)&(v<539);zb=np.load('zb/%d.npy'%i,mmap_mode='r');a=np.flatnonzero(ok);uu,vv=u[a].round().astype(int),v[a].round().astype(int);f=np.asarray(zb)[vv,uu]<=0;a,uu,vv=a[f],uu[f],vv[f];c=np.load('c2/%d.npy'%i,mmap_mode='r');c=np.asarray(c[::2,::2]);wt=1/w[a]**1.5;C[a]+=c[vv,uu]*wt[:,None];N[a]+=wt
k=N>0;print('coloured %.0f%%'%(100*k.mean()),'%.0fs'%(time.time()-t));P_,C=P_[k],C[k]/N[k][:,None]/255
p=np.zeros((len(P_),16),np.float32);p[:,:3]=P_[:,:3];s=P_[:,3];p[:,3]=p[:,5]=np.log(.55*s);p[:,4]=np.log(.16*s);p[:,6]=1;p[:,10]=np.log(.75/.25);p[:,11:14]=C;p[:,15]=s;np.save('/home/claude/gs/pfar.npy',p);a=np.load('/home/claude/gs/p0.npy');np.save('/home/claude/gs/p1.npy',np.concatenate([a,p]));print('near',len(a),'far',len(p))
