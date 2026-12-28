import numpy as np,cv2,sys,os
sys.path.insert(0,'/home/claude/real')
_c=os.getcwd();os.chdir('/home/claude/real')
from view import Views
V=Views();os.chdir(_c);J=np.load('/home/claude/gs/imgs.npz');IDS=J['id'];USE=J['use'];BG=J['bg']/255.
def cam_of(i,w,h,dR=None,dt=None):
    R,t=V.R[i],V.t[i]
    if dR is not None: R=dR@R;t=dR@t+dt
    return np.r_[R.ravel(),t,V.pin(i,w,h)[[0,2,3]]].astype(np.float32)
def load(i,res,rng=None):      # res 1: 1920x1088, 2: half. gives picture, mask, crop offset, scale of the crop
    a=np.load('/home/claude/real/c2/%d.npy'%i,mmap_mode='r');m=np.load('/home/claude/gs/ms/%d.npy'%i);big=a.shape[0]==2176
    if res==1:
        if big:
            if rng is not None and rng.random()<.6:
                x=int(rng.integers(0,121))*16;y=int(rng.integers(0,69))*16;c=np.ascontiguousarray(a[y:y+1088,x:x+1920]);mm=cv2.resize(m,(3840,2176),interpolation=cv2.INTER_NEAREST)[y:y+1088,x:x+1920];return c,np.ascontiguousarray(mm),(x,y),2
            a=cv2.resize(np.asarray(a),(1920,1088),interpolation=cv2.INTER_AREA)
        return np.ascontiguousarray(a),cv2.resize(m,(1920,1088),interpolation=cv2.INTER_NEAREST),(0,0),1
    return cv2.resize(np.asarray(a),(960,544),interpolation=cv2.INTER_AREA),m,(0,0),1
