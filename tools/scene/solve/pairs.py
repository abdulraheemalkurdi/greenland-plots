# which frames should be compared: those that look at the same ground from similar directions
import numpy as np,json,glob,os,sys
from geo import *
from cov import T,gnd
from cov2 import base,az2dir
def cams26():
    C=[]
    ker=np.ones(25)/25
    for k in T.files:
        a=T[k];fs=sorted(int(f[-9:-4]) for f in glob.glob('im/%s_f*.jpg'%k))
        if not fs: continue
        x,z=ll2xz(a[:,1],a[:,2]);b=base(k)
        for i in fs: C.append(('im/%s_f%05d.jpg'%(k,i),x[i],b+a[i,4],z[i],a[i,5],a[i,7],1364/960.,k,a[i,1],a[i,2],b+a[i,4]))
    for p in json.load(open('photos.json')):
        if p['f35']>25: continue
        x,z=ll2xz([p['lat']],[p['lon']]);b=base('20260509'+p['n'][8:]);C.append(('ph/%s.jpg'%p['n'],x[0],b+p['rel'],z[0],p['pitch'],p['yaw'],2728/1920.,'ph',p['lat'],p['lon'],b+p['rel']))
    return C
def rot(pt,yw):
    p=np.radians(pt);hx,hz=az2dir(yw);f=np.stack([hx*np.cos(p),np.sin(p)*np.ones_like(hx),hz*np.cos(p)],-1);r=np.stack([-hz,0*hx,hx],-1);d=np.cross(f,r)
    d*=np.sign(-d[...,1:2]);return r,d,f                       # right, down, forward (down has negative y)
if __name__=='__main__':
    C=cams26();N=len(C);P=np.array([c[1:4] for c in C]);r,d,f=rot(np.array([c[4] for c in C]),np.array([c[5] for c in C]));F=np.array([c[6] for c in C]);print(N)
    # points on the ground seen by each frame
    u,v=np.meshgrid(np.linspace(-.86,.86,6),np.linspace(-.46,.50,5));u,v=u.ravel(),v.ravel();G=np.full((N,len(u),3),np.nan)
    for i in range(N):
        D=f[i]+(u[:,None]*r[i]+v[:,None]*d[i])/F[i];D/=np.linalg.norm(D,axis=1)[:,None];t=np.full(len(u),np.nan);
        s=np.arange(8,340,6.);Q=P[i]+D[:,None]*s[None,:,None];g=gnd(Q[...,0].ravel(),Q[...,2].ravel()).reshape(Q.shape[:2]);h=Q[...,1]-g;b=h<0
        for j in range(len(u)):
            if b[j].any():
                k=b[j].argmax();
                if k>0: a=h[j,k-1]/(h[j,k-1]-h[j,k]);t[j]=s[k-1]+a*6
        G[i]=P[i]+D*t[:,None]
    ok=np.isfinite(G[...,0]);print('ground points per frame',ok.sum(1).mean())
    S=np.zeros((N,N),np.float32)
    for i in range(N):
        g=G[i][ok[i]]
        if len(g)<3: continue
        V=g[None]-P[:,None];dist=np.linalg.norm(V,axis=2);z=(V*f[:,None]).sum(2);x=(V*r[:,None]).sum(2)/np.maximum(z,1)*F[:,None];y=(V*d[:,None]).sum(2)/np.maximum(z,1)*F[:,None]
        di=np.linalg.norm(g-P[i],axis=1);w0=(g-P[i])/di[:,None];c=(w0[None]*(V/dist[...,None])).sum(2);sc=np.minimum(dist/di,di/dist)
        S[i]=((z>4)&(abs(x)<.96)&(abs(y)<.54)&(dist<330)).__mul__(np.clip((c-.72)/.2,0,1)*np.clip((sc-.4)/.35,0,1)).sum(1)/len(u)
    S=np.sqrt(S*S.T);np.fill_diagonal(S,0);np.save('S.npy',S);clip=[c[7] for c in C];nm=[c[0] for c in C]
    clip_id=np.unique(clip,return_inverse=True)[1];pairs=set()
    for i in range(N):
        # nearest in the same clip, then the best from other clips, spread over clips
        same=[j for j in range(max(0,i-3),min(N,i+4)) if j!=i and clip[j]==clip[i] and clip[i]!='ph'];
        for j in same: pairs.add((min(i,j),max(i,j)))
        o=np.argsort(-S[i])[:260];n={};m=0
        for j in o:
            if S[i,j]<.10 or m>=22: break
            q=clip_id[j]
            if n.get(q,0)>=(4 if q!=clip_id[i] else 5): continue
            n[q]=n.get(q,0)+1;pairs.add((min(i,j),max(i,j)));m+=1
    open('pairs.txt','w').write('\n'.join(nm[i]+' '+nm[j] for i,j in sorted(pairs)));deg=np.zeros(N,int)
    for i,j in pairs: deg[i]+=1;deg[j]+=1
    print('pairs',len(pairs),'per frame median',np.median(deg),'min',deg.min(),'frames under 6:',(deg<6).sum())
