# pick the pictures whose distances will be measured: enough good views of every 5 m of land, from different sides
import numpy as np
from view import *
def seen(V,gr,cell=5.,x=(-900,900),z=(-420,420),maxd=170.):
    gx=np.arange(x[0],x[1]+.1,cell);gz=np.arange(z[0],z[1]+.1,cell);X,Z=np.meshgrid(gx,gz);P=np.stack([X,gr(X,Z)+1.,Z],-1).reshape(-1,3).astype(np.float32);Q=np.zeros((V.n,len(P)),np.float32);S=np.zeros((V.n,len(P)),np.int8)
    for i in range(V.n):
        u,v,w=V.proj(i,P);d=P-V.C[i];l=np.linalg.norm(d,axis=1);el=-d[:,1]/l;ok=(w>5)&(u>12)&(v>12)&(u<W-12)&(v<H-12)&(l<maxd)&(el>.24);g=682./np.maximum(l,1);q=np.clip(g/8.,.25,1)*np.clip((el-.12)/.3,.3,1);Q[i]=np.where(ok,q,0);S[i]=(np.floor((np.degrees(np.arctan2(d[:,2],d[:,0]))%360)/90)).astype(np.int8)
    return X.shape,(gx,gz),Q,S
def pick(V,gr,need=5.,limit=700,cost=None,start=None,pre=None):
    # every picture's worth falls as its ground is already covered, so the whole site is reached before any place is repeated
    import time;t=time.time();sh,g,Q,S=pre or seen(V,gr);Q=Q.copy();n=V.n;Q*=(np.ones(n) if cost is None else cost)[:,None].astype(np.float32);have=np.zeros(Q.shape[1],np.float32) if start is None else start.ravel().astype(np.float32).copy();out=[];left=np.ones(n,bool);tot=Q.sum(0);sup=np.ones(n)
    while len(out)<limit:
        if len(out)%5==0: base=Q@np.exp(-have/need*2.2).astype(np.float32);sup[:]=1
        gain=base*sup*left;i=int(gain.argmax())
        if gain[i]<1.5: break
        out.append(i);left[i]=False;sup*=1-.9*np.exp(-(np.linalg.norm(V.C-V.C[i],axis=1)/12.)**2);have+=Q[i]
    print(len(out),'chosen','%.0fs'%(time.time()-t),'cells with 1.5+: %d, 3+: %d of %d reachable; last gain %.1f'%((have>=1.5).sum(),(have>=3).sum(),(tot>0).sum(),gain[i]));return out,have.reshape(sh),tot.reshape(sh)
