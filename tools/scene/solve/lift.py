# height of each 2024 part against 2026: try lifts and count how many matched spots meet
import pycolmap,numpy as np
from tie import rays,kd
d=np.load('poses0.npz');N=[str(x) for x in d['names']];ix={n:i for i,n in enumerate(N)};lab=np.array([str(x) for x in d['lab']]);R,C=d['R'],d['C'];db=pycolmap.Database.open('db.db');ids={i.name:i.image_id for i in db.read_all_images()};nm={v:k for k,v in ids.items()};p,n=db.read_two_view_geometry_num_inliers();p,n=np.array(p),np.array(n);a,b=np.divmod(p,2147483647);W={}
for i1,i2,m in zip(a,b,n):
    n1,n2=nm[int(i1)],nm[int(i2)]
    if m<14 or n1 not in ix or n2 not in ix: continue
    i,j=ix[n1],ix[n2]
    if (lab[i][:2]=='24')==(lab[j][:2]=='24'): continue
    if lab[i][:2]=='24': i1,i2,i,j,n1,n2=i2,i1,j,i,n2,n1;sw=True
    else: sw=False
    g=db.read_two_view_geometry(int(min(i1,i2)),int(max(i1,i2)));M=np.asarray(g.inlier_matches);
    if i1>i2: M=M[:,::-1]
    di=rays(np.asarray(db.read_keypoints(int(i1)))[M[:,0],:2],kd(n1))@R[i];dj=rays(np.asarray(db.read_keypoints(int(i2)))[M[:,1],:2],kd(n2))@R[j];W.setdefault((lab[i],lab[j]),[]).append((i,j,di,dj))
out={}
for k,v in W.items():
    I=np.concatenate([np.full(len(x[2]),x[0]) for x in v]);J=np.concatenate([np.full(len(x[2]),x[1]) for x in v]);di=np.concatenate([x[2] for x in v]);dj=np.concatenate([x[3] for x in v]);pr=np.concatenate([np.full(len(x[2]),q) for q,x in enumerate(v)]);c=np.cross(di,dj);l=np.linalg.norm(c,axis=1);ok=l>.05;best=[]
    for dy in np.arange(-70,71,1.):
        w=C[J]+np.array([0,dy,0])-C[I];g=abs((w*c).sum(1))/np.maximum(l,1e-6);e=(di*dj).sum(1);den=1-e**2+1e-9;s=((w*di).sum(1)-e*(w*dj).sum(1))/den;t=(e*(w*di).sum(1)-(w*dj).sum(1))/den;q=ok&(g<2.)&(s>5)&(t>5)&(s<300)&(t<300);best.append(q.sum())
    best=np.array(best);z=best.argmax();print(k,len(v),'pairs',ok.sum(),'matches; best lift',np.arange(-70,71)[z],'meets',best[z],'elsewhere',int(np.median(best)));out[k]=float(np.arange(-70,71)[z])
