# all parts in one frame from their own positions, then look for matches across the parts
import pycolmap,numpy as np,time
from align import targets,sim
from blocks import grp
from cov import gnd
T=targets()
def fit(C,B,clip):
    w=np.ones(len(C));off=np.zeros(len(C))
    for it in range(60):
        s,R,t=sim(C,B+np.c_[off*0,off,off*0],w);Q=s*C@R.T+t;e=Q-B
        for k in np.unique(clip): m=clip==k;off[m]=np.median(e[m,1])
        off-=np.median(off);d=np.linalg.norm(e-np.c_[off*0,off,off*0],axis=1);w=1/(1+(d/1.5)**2)
    return s,R,t,d
def collect():
    r0=pycolmap.Reconstruction('rec0/0');rM=pycolmap.Reconstruction('recM/0');out={}
    def add(r,sel,lab,base=None):
        im=[i for i in r.images.values() if i.name in T and sel(i.name)];C=np.array([i.projection_center() for i in im]);B=np.array([T[i.name][0] for i in im]);c=np.array([T[i.name][1] for i in im])
        s,R,t,d=fit(C,B,c) if base is None else base+(None,)
        for i,p in zip(im,C): M=i.cam_from_world().matrix();out[i.name]=(lab,M[:,:3]@R.T,s*R@p+t)
        return s,R,t
    e=add(r0,lambda n:grp(n)=='E','E');add(r0,lambda n:grp(n)=='24E','24E',e);add(rM,lambda n:grp(n)=='M','M')
    w=add(r0,lambda n:grp(n)=='W','W');m=None
    for g in('24M','24W'): add(r0,lambda n:grp(n)==g,g)
    # photos: with the part where they fit
    sM=[i for i in rM.images.values() if grp(i.name)=='P'];q=[i for i in rM.images.values() if grp(i.name)=='M'];C=np.array([i.projection_center() for i in q]);B=np.array([T[i.name][0] for i in q]);c=np.array([T[i.name][1] for i in q]);mM=fit(C,B,c)[:3]
    for r,b,lab in ((r0,e,'E'),(r0,w,'W'),(rM,mM,'M')):
        for i in r.images.values():
            if grp(i.name)!='P' or i.name not in T: continue
            s,R,t=b;p=s*R@i.projection_center()+t;d=np.linalg.norm((p-T[i.name][0])[[0,2]])
            if d<8 and (i.name not in out or d<out[i.name][3]): M=i.cam_from_world().matrix();out[i.name]=(lab,M[:,:3]@R.T,p,d)
    return out
if __name__=='__main__':
    o=collect();N=sorted(o);lab=np.array([o[n][0] for n in N]);R=np.array([o[n][1] for n in N]);C=np.array([o[n][2] for n in N]);print(len(N),{k:int((lab==k).sum()) for k in np.unique(lab)});np.savez('poses0.npz',names=np.array(N),lab=lab,R=R,C=C)
    F=np.array([1741/960. if n.startswith('k24') else 1342/960. for n in N]);u,v=np.meshgrid(np.linspace(-.86,.86,6),np.linspace(-.46,.50,5));u,v=u.ravel(),v.ravel();n=len(N);G=np.full((n,30,3),np.nan)
    for i in range(n):
        D=np.c_[u/F[i],v/F[i],np.ones(30)]@R[i];D/=np.linalg.norm(D,axis=1)[:,None];s=np.arange(8,340,5.);Q=C[i]+D[:,None]*s[None,:,None];h=Q[...,1]-gnd(Q[...,0].ravel(),Q[...,2].ravel()).reshape(Q.shape[:2])-0;b=h<0;k=b.argmax(1);ok=b.any(1)&(k>0);a=h[np.arange(30),k-1]/(h[np.arange(30),k-1]-h[np.arange(30),k]+1e-9);t=s[np.maximum(k-1,0)]+a*5;G[i][ok]=(C[i]+D*t[:,None])[ok]
    S=np.zeros((n,n),np.float32)
    for i in range(n):
        g=G[i][np.isfinite(G[i][:,0])]
        if len(g)<3: continue
        V=g[None]-C[:,None];q=np.einsum('nij,nkj->nki',R,V);x=q[...,0]/np.maximum(q[...,2],1)*F[:,None];y=q[...,1]/np.maximum(q[...,2],1)*F[:,None];dist=np.linalg.norm(V,axis=2);di=np.linalg.norm(g-C[i],axis=1);c=(((g-C[i])/di[:,None])[None]*(V/dist[...,None])).sum(2);sc=np.minimum(dist/di,di/dist);S[i]=(((q[...,2]>4)&(abs(x)<1.)&(abs(y)<.57)&(dist<330))*np.clip((c-.30)/.45,0,1)*np.clip((sc-.28)/.35,0,1)).sum(1)/30
    S=np.sqrt(S*S.T);np.fill_diagonal(S,0);clip=np.array([x[3:22] if x.startswith('im') else x[:8] for x in N]);db=pycolmap.Database.open('db.db');ids={i.name:i.image_id for i in db.read_all_images()};pairs=set()
    def B(x): return {'24E':'E','E':'E'}.get(x,x)
    for i in range(n):
        for L in np.unique(lab):
            if L==lab[i]: continue
            g=np.where(lab==L,S[i],0);c={};m=0
            for j in np.argsort(-g)[:80]:
                if g[j]<.05 or m>=(7 if L[:2]!='24' and lab[i][:2]!='24' else 5): break
                if c.get(clip[j],0)>=2: continue
                c[clip[j]]=c.get(clip[j],0)+1;m+=1;a,b=min(i,j),max(i,j)
                if not db.exists_two_view_geometry(ids[N[a]],ids[N[b]]): pairs.add((a,b))
    cnt={}
    for a,b in pairs: k=tuple(sorted((lab[a],lab[b])));cnt[k]=cnt.get(k,0)+1
    print(len(pairs),{str(k[0])+'-'+str(k[1]):v for k,v in cnt.items()});open('pairsX.txt','w').write('\n'.join(N[a]+' '+N[b] for a,b in sorted(pairs)))
