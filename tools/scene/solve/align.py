# put the reconstruction into site metres: x along the plan, z down the plan, y up. First from the drone's positions.
import pycolmap,numpy as np,json,sys
from geo import ll2xz
from pairs import cams26
def targets():
    P={};c=cams26()
    for q in c: P[q[0]]=(np.array(q[1:4]),q[7])
    k=json.load(open('k24.json'))
    for n,v in k.items(): x,z=ll2xz([v[0]],[v[1]]);P['k24/'+n]=(np.array([x[0],v[2],z[0]]),'24'+n[:4])
    return P
def sim(A,B,w=None):                             # B = s R A + t
    w=np.ones(len(A)) if w is None else w;w=w/w.sum();ma,mb=w@A,w@B;U,S,Vt=np.linalg.svd((B-mb).T@((A-ma)*w[:,None]));D=np.diag([1,1,np.sign(np.linalg.det(U@Vt))]);R=U@D@Vt;s=(S*np.diag(D)).sum()/(w@((A-ma)**2).sum(1));return s,R,mb-s*R@ma
if __name__=='__main__':
    r=pycolmap.Reconstruction(sys.argv[1]);P=targets();im=[i for i in r.images.values() if i.has_pose and i.name in P];C=np.array([i.projection_center() for i in im]);B=np.array([P[i.name][0] for i in im]);g=np.array([P[i.name][1] for i in im]);print(len(im),'pictures')
    is24=np.array([i.name.startswith('k24') for i in im]);w=(~is24).astype(float);off=np.zeros(len(im))
    for it in range(40):
        s,R,t=sim(C,B+np.c_[off*0,off,off*0],w);Q=s*C@R.T+t;e=Q-(B+np.c_[off*0,off,off*0])
        # take-off heights of each flight are only roughly known: let every clip have its own height offset, zero on average
        for k in np.unique(g):
            q=g==k;off[q]=np.median((Q-B)[q,1])
        off[~is24]-=np.average(off[~is24]) if (~is24).any() else 0;d=np.linalg.norm(e,axis=1);w=(~is24)/(1+(d/2.5)**2)
    print('scale %.4f'%s,'horizontal error median %.2f, 90%% %.2f m'%(np.median(np.hypot(e[~is24,0],e[~is24,2])),np.percentile(np.hypot(e[~is24,0],e[~is24,2]),90)),'2024 horizontal median %.2f'%np.median(np.hypot((Q-B)[is24,0],(Q-B)[is24,2])) if is24.any() else '')
    for k in np.unique(g): q=g==k;print(k[-11:],q.sum(),'height offset %.1f'%off[q][0],'dx %.1f dz %.1f'%tuple(np.median((Q-B)[q][:,[0,2]],0)),'spread %.2f'%np.median(np.linalg.norm((e-np.median(e[q],0))[q],axis=1)))
    r.transform(pycolmap.Sim3d(s,pycolmap.Rotation3d(R),t));r.write(sys.argv[2])
