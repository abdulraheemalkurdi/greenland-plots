# second choice of pictures: those that can really see the places still missing (behind houses and trees)
import numpy as np,pickle,time,os
from view import *
import build as B
from shapely import contains_xy
V=Views('cams.npz');refs,h26,h24,r26,r24=pickle.load(open('refs.pkl','rb'));gr=Ground('dtm1.npz')
# restore the untrimmed 2024 distances and count what 2026 alone has measured
for i in r24:
    if os.path.exists('d/%d.z0'%i): os.replace('d/%d.z0'%i,'d/%d.z'%i)
A=B.ground(V,r26,gr);pickle.dump(A['n'],open('n26.pkl','wb'));D=B.ground(V,r26+r24,gr);top=np.where(np.isfinite(D['top']),D['top'],D['g']);x=D['x0']+.5+np.arange(top.shape[1]);z=D['z0']+.5+np.arange(top.shape[0]);X,Z=np.meshgrid(x,z)
R=pickle.load(open('/home/claude/next/work/regions.pkl','rb'));p=np.load('reg_p.npy');a,b,tx,tz=p;q=a*a+b*b;px=(a*(X-tx)+b*(Z-tz))/q;pz=(-b*(X-tx)+a*(Z-tz))/q;land=contains_xy(R['land'].buffer(18),px,pz);miss=land&(D['n']<20);print('land not measured yet: %.1f%%; by 2026 alone: %.1f%%'%(100*miss.sum()/land.sum(),100*(land&(A['n']<20)).sum()/land.sum()))
T=np.argwhere(land&(A['n']<20))[::3];P=np.stack([X[T[:,0],T[:,1]],D['g'][T[:,0],T[:,1]]+.3,Z[T[:,0],T[:,1]]],-1);w0=np.where(D['n'][T[:,0],T[:,1]]<20,1.,.2);cnt=np.load('cnt.npy');ok=(np.sort(cnt,1)[:,-4]>8);used=set(r26+r24);S=np.zeros((V.n,len(P)),np.float32);t=time.time();st=np.linspace(.04,.97,70)
for i in range(V.n):
    if i in used or not ok[i]: continue
    u,v,w=V.proj(i,P);d=P-V.C[i];l=np.linalg.norm(d,axis=1);m=np.flatnonzero((w>5)&(u>10)&(v>10)&(u<W-10)&(v<H-10)&(l<230)&(-d[:,1]/l>.13))
    if len(m)<20: continue
    s=1-(1-st)**1.5;Q=V.C[i]+d[m][:,None]*s[None,:,None];ix=np.clip((Q[...,0]-D['x0']).astype(int),0,top.shape[1]-1);iz=np.clip((Q[...,2]-D['z0']).astype(int),0,top.shape[0]-1);cl=(top[iz,ix]<Q[...,1]+.35)|(np.hypot(Q[...,0]-P[m][:,None,0],Q[...,2]-P[m][:,None,2])<1.2);vis=cl.all(1);S[i,m[vis]]=np.clip(682/l[m[vis]]/8,.3,1)
print('checked %.0fs'%(time.time()-t),'missing spots any picture could see: %.2f'%((S>0).any(0)[w0==1].mean()),'three pictures: %.2f'%(((S>0).sum(0)>=3)[w0==1].mean()));S*=np.where(V.kind==2,.55,1.)[:,None];have=np.zeros(len(P),np.float32);left=np.ones(V.n,bool);new=[]
while len(new)<int(os.environ.get('N','240')):
    g=(S*(w0*np.exp(-have*.9))[None]).sum(1)*left;i=int(g.argmax())
    if g[i]<9: break
    new.append(i);left[i]=False;have+=S[i]
print(len(new),'more pictures',{k:int((V.kind[new]==k).sum()) for k in(0,1,2)},'last gain %.1f'%g[i],'missing spots now seen: %.2f'%((have>.5)[w0==1].mean()));pickle.dump(new,open('new.pkl','wb'));import cv2;m=np.zeros(top.shape+(3,),np.uint8);m[land]=(60,60,60);m[D['n']>=20]=(120,160,60);vis=(S>0).sum(0);q=(D['n'][T[:,0],T[:,1]]<20);m[T[q,0],T[q,1]]=np.where(vis[q][:,None]>=3,(0,200,255),(0,0,255));cv2.imwrite('/tmp/miss.jpg',m[150:760])
