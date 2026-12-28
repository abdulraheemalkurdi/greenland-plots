# camera paths -> small file for the page
import numpy as np,json,sys
from scipy.spatial.transform import Rotation as Ro
from maketiles import Reg
NAMES={}
def run(out='/home/claude/next/site/real/',names=None,dates=None):
    d=np.load('flights.npz');T=Reg();ks=[k[:-2] for k in d.files if k.endswith('_q')];A=[];C=[];o=0;R0=np.array([[T.a/T.k,0,-T.b/T.k],[0,1,0],[T.b/T.k,0,T.a/T.k]])   # plan -> picture axes
    for k in names or ks:
        q,c=d[k+'_q'][::2],d[k+'_c'][::2];cam=d[k+'_cam'];p=T.plan(c);R=Ro.from_quat(q).as_matrix()@R0;R=np.diag([1.,-1,-1])@R;Q=Ro.from_matrix(np.transpose(R,(0,2,1))).as_quat()
        for j in range(1,len(Q)):
            if Q[j]@Q[j-1]<0: Q[j]*=-1
        ct=d[k+'_cnt'];b_=np.flatnonzero(ct[:120]<20);st=int(b_[-1])+1 if len(b_) else 0;A.append(np.c_[p,Q].astype(np.float32));C.append(dict(id=k,a=round((st+4)/25,2) if st>2 else 0,o=o,m=len(p),dur=round(len(d[k+'_q'])/25,2),ar=(names[k][0] if names else k),en=(names[k][1] if names else k)));o+=len(p)
    np.concatenate(A).tofile(out+'flights.bin');json.dump(dict(hz=12.5,f=float(cam[0]/1920),asp=16/9,k=float(cam[3]),date='09/05/2026',c=C),open(out+'flights.json','w'),ensure_ascii=False);print(o,'poses',C)
