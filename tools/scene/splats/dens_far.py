# the land right around the project: its coarse splats become four finer ones each, so that trees and walls there can turn sharp too
import numpy as np,sys
from scipy import ndimage as ndi
from scipy.spatial.transform import Rotation as Ro
src,dst,R=sys.argv[1],sys.argv[2],float(sys.argv[3])
p=np.load(src);D=np.load('/home/claude/gs/cells.npz');seen=D['seen'];x0,z0,cs=D['o'];near=ndi.distance_transform_edt(~np.pad(seen,200))*cs
q=ndi.map_coordinates(near,[(p[:,2]-z0)/cs-.5+200,(p[:,0]-x0)/cs-.5+200],order=1,mode='nearest');sp=p[:,15];far=(sp>=3.1)&(sp<5)
print('coarse ones by distance from the core',[(r,int((far&(q<r)).sum())) for r in (50,100,150,200,250,300,420)])
k=far&(q<R)&(1/(1+np.exp(-p[:,10]))>.05);a=p[k];rot=Ro.from_quat(a[:,[7,8,9,6]]/np.linalg.norm(a[:,6:10],axis=1)[:,None]).as_matrix();s=np.exp(a[:,3:6]);o=np.argsort(-s,1);n=np.arange(len(a));i,j=o[:,0],o[:,1];out=[]
for u in (-.5,.5):
    for v in (-.5,.5):
        b=a.copy();b[:,:3]+=rot[n,:,i]*(s[n,i]*u*1.05)[:,None]+rot[n,:,j]*(s[n,j]*v*1.05)[:,None];b[n,3+i]-=np.log(1.75);b[n,3+j]-=np.log(1.75);b[:,15]=np.minimum(b[:,15]*.5,1.75);out.append(b)
r=np.concatenate([p[~k]]+out);np.save(dst,r);print('split',int(k.sum()),'now',len(r))
