# which 2024 frames look like which other frames: a compact signature per picture (VLAD), then nearest signatures within reach
import pycolmap,numpy as np,faiss,json,time,glob,os
from geo import ll2xz
from pairs import cams26
faiss.omp_set_num_threads(2);t=time.time()
db=pycolmap.Database.open('db.db') if hasattr(pycolmap.Database,'open') else pycolmap.Database('db.db')
ims={i.name:i.image_id for i in db.read_all_images()};names=sorted(ims);print(len(names))
def root(d): d=np.asarray(d,np.float32);d/=np.maximum(d.sum(1,keepdims=True),1);return np.sqrt(d)
rng=np.random.default_rng(1);smp=[]
def desc(n,m=1500):
    k=np.asarray(db.read_keypoints(ims[n]));d=db.read_descriptors(ims[n]);d=np.asarray(d.data if hasattr(d,'data') else d)
    s=k[:,2]*k[:,5]-k[:,3]*k[:,4] if k.shape[1]>=6 else k[:,2];o=np.argsort(-s)[:m];return root(d[o])
for n in names[::9]: d=desc(n);smp.append(d[rng.permutation(len(d))[:400]])
S=np.concatenate(smp);print(S.shape,'%.0fs'%(time.time()-t))
K=96;km=faiss.Kmeans(128,K,niter=15,seed=1,verbose=False);km.train(S);C=km.centroids;V=np.zeros((len(names),K*128),np.float32)
for i,n in enumerate(names):
    d=desc(n);a=km.index.search(d,1)[1][:,0];v=np.zeros((K,128),np.float32);np.add.at(v,a,d-C[a]);v/=np.maximum(np.linalg.norm(v,axis=1,keepdims=True),1e-6);v=v.ravel();V[i]=v/np.linalg.norm(v)
m=V.mean(0);U,s,Vt=np.linalg.svd((V-m)[rng.permutation(len(V))[:1500]],full_matrices=False);W=(V-m)@Vt[:384].T/np.sqrt(s[:384]+s[40]);W/=np.linalg.norm(W,axis=1,keepdims=True);print('signatures %.0fs'%(time.time()-t))
np.savez('vlad.npz',W=W.astype(np.float32),names=np.array(names))
k24=json.load(open('k24.json'));P=np.full((len(names),3),np.nan);c26={c[0]:c[1:4] for c in cams26()}
for i,n in enumerate(names):
    if n in c26: P[i]=c26[n]
    elif n[4:] in k24: q=k24[n[4:]];x,z=ll2xz([q[0]],[q[1]]);P[i]=[x[0],q[2],z[0]]
G=W@W.T;is24=np.array([n.startswith('k24') for n in names]);clip=np.array([n[4:8] if n.startswith('k24') else n[3:22] for n in names]);D=np.hypot(P[:,None,0]-P[None,:,0],P[:,None,2]-P[None,:,2]);G[D>330]=-1;np.fill_diagonal(G,-1);pairs=set()
for i in np.where(is24)[0]:
    for j in range(i-4,i+5):
        if j!=i and 0<=j<len(names) and clip[j]==clip[i]: pairs.add((min(i,j),max(i,j)))
    for other,lim,per in ((is24,20,4),(~is24,24,4)):
        g=np.where(other,G[i],-1);n=0;c={}
        for j in np.argsort(-g)[:200]:
            if g[j]<.02 or n>=lim: break
            q=c.get(clip[j],0)
            if q>=per: continue
            c[clip[j]]=q+1;pairs.add((min(i,j),max(i,j)));n+=1
open('pairs24.txt','w').write('\n'.join(names[i]+' '+names[j] for i,j in sorted(pairs)));x=sum(is24[i]!=is24[j] for i,j in pairs);print('pairs',len(pairs),'between years',x,'%.0fs'%(time.time()-t))
