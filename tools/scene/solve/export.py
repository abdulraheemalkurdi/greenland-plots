# reconstruction -> plain arrays: cameras, points, who sees which point and its colour
import pycolmap,numpy as np,sys,cv2,json
from concurrent.futures import ThreadPoolExecutor
r=pycolmap.Reconstruction(sys.argv[1]);out=sys.argv[2];im=sorted([i for i in r.images.values() if i.has_pose],key=lambda i:i.name);n=len(im)
K=np.zeros((n,4));wh=np.zeros((n,2));R=np.zeros((n,3,3));t=np.zeros((n,3))
for k,i in enumerate(im):
    c=r.cameras[i.camera_id];K[k]=[c.params[0],c.params[1],c.params[2],c.params[3]];wh[k]=[c.width,c.height];T=i.cam_from_world();M=T.matrix() if hasattr(T,'matrix') and callable(T.matrix) else T.matrix;R[k]=M[:,:3];t[k]=M[:,3]
names=np.array([i.name for i in im]);kind=np.array([2 if s.startswith('k24') else 1 if s.startswith('ph') else 0 for s in names]);ix={i.image_id:k for k,i in enumerate(im)}
ids=np.array(list(r.points3D.keys()));X=np.zeros((len(ids),3),np.float32);E=np.zeros(len(ids),np.float32);oi,op,ou=[],[],[]
for j,p in enumerate(ids):
    q=r.points3D[p];X[j]=q.xyz;E[j]=q.error
    for e in q.track.elements:
        k=ix.get(e.image_id)
        if k is not None: oi.append(k);op.append(j);ou.append(e.point2D_idx)
oi,op,ou=np.array(oi,np.int32),np.array(op,np.int32),np.array(ou,np.int32);uv=np.zeros((len(oi),2),np.float32)
for k,i in enumerate(im):
    m=np.flatnonzero(oi==k) if False else None
o=np.argsort(oi,kind='stable');s=np.r_[np.searchsorted(oi[o],np.arange(n+1))];rgb=np.zeros((len(oi),3),np.uint8)
def one(k):
    q=o[s[k]:s[k+1]]
    if not len(q): return
    P=im[k].points2D;xy=np.array([P[int(j)].xy for j in ou[q]],np.float32);uv[q]=xy;a=cv2.GaussianBlur(cv2.imread(names[k]),(0,0),1.5*wh[k,0]/1920);x=np.clip(xy.astype(int),0,[int(wh[k,0])-1,int(wh[k,1])-1]);rgb[q]=a[x[:,1],x[:,0]]
with ThreadPoolExecutor(2) as ex: list(ex.map(one,range(n)))
np.savez(out,names=names,kind=kind,K=K,wh=wh,R=R,t=t,X=X,E=E,oi=oi,op=op,uv=uv,rgb=rgb);print(n,'pictures',len(ids),'points',len(oi),'sightings; mean error %.2f px'%E.mean())
for c in r.cameras.values(): print(c)
