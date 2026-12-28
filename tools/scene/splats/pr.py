# pictures of splats in plan metres from any place
import numpy as np,cv2
from gs import *
from pack import plan,sel,T
def to16(d):
    n=len(d['p']);p=np.zeros((n,16),np.float32);p[:,:3]=d['p'];p[:,3:6]=d['s'];p[:,6]=d['q'][:,3];p[:,7:10]=d['q'][:,:3];o=np.clip(d['o'],.004,.996);p[:,10]=np.log(o/(1-o));p[:,11:14]=d['c'][:,::-1];p[:,15]=np.exp(d['s'][:,0]);return p
def look(eye,tgt,fov,w,h):
    eye,tgt=np.array(eye,float),np.array(tgt,float);f=tgt-eye;f/=np.linalg.norm(f);up=np.array([0,1.,0]) if abs(f[1])<.999 else np.array([0,0,-1.]);r=np.cross(f,up);r/=np.linalg.norm(r);d=np.cross(f,r);R=np.stack([r,d,f]);F=h/2/np.tan(np.radians(fov)/2);return np.r_[R.ravel(),-R@eye,[F,w/2,h/2]].astype(np.float32)
class Scene:
    def __init__(s,p16): s.m=Model(len(p16)+16);s.m.set(p16);s.c=L.ctx_new()
    def shot(s,cam,w,h,bg=(.84,.82,.82),far=6500.): o=np.zeros((h,w,3),np.uint8);L.render(s.m.h,s.c,P(cam),w,h,P(np.array(bg,np.float32)),far,P(o),None);return o

def merge(d,cell,hard=True,infl=1.55):                 # neighbours become one splat with the same place, spread, colour and cover
    from scipy.spatial.transform import Rotation as Ro
    v=np.floor(d['p']/cell).astype(np.int64);v-=v.min(0);n_=v.max(0)+1;key=(v[:,0]*n_[1]+v[:,1])*n_[2]+v[:,2]
    R=Ro.from_quat(d['q']).as_matrix();
    if hard: k=np.abs(R[:,:,2]).argmax(1);thin=(d['s'][:,2]<d['s'][:,1]-.7);key=key*4+np.where(thin,k,3)           # walls and floors stay apart
    u,g=np.unique(key,return_inverse=True);m=len(u);s=np.exp(d['s']);area=s[:,0]*s[:,1]+1e-9;w=area*d['o'];W=np.bincount(g,w,m);A=lambda x:np.bincount(g,w*x,m)/W
    mu=np.stack([A(d['p'][:,i]) for i in range(3)],1);c=np.stack([A(d['c'][:,i]) for i in range(3)],1);C=np.einsum('nij,nj,nkj->nik',R,s*s,R);x=d['p']-mu[g];C+=x[:,:,None]*x[:,None,:];S=np.zeros((m,3,3))
    for i in range(3):
        for j in range(i,3): S[:,i,j]=S[:,j,i]=A(C[:,i,j])
    e,V=np.linalg.eigh(S);e=np.sqrt(np.maximum(e[:,::-1],1e-6));V=V[:,:,::-1].copy();V[np.linalg.det(V)<0,:,2]*=-1
    # pieces of a closed surface have to overlap: wider where the cell is well covered, as they are where little is in it
    cov=np.clip(np.bincount(g,area*6.3*d['o'],m)/(e[:,0]*e[:,1]*11.),0,1);f=1+(infl-1)*cov;e[:,0]*=f;e[:,1]*=f;o=np.clip(np.bincount(g,w,m)/(e[:,0]*e[:,1])*1.15,.05,.99)
    return dict(p=mu,s=np.log(e),q=Ro.from_matrix(V).as_quat(),c=np.clip(c,0,1),o=o,sp=e[:,0]*1.6,f=np.zeros(m))
