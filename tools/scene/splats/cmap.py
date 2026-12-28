# the learning frames have a warm look, the films and photographs a neutral one: a colour curve from one to the other
import sys,json,cv2,numpy as np
from pr import *;from scipy.spatial.transform import Rotation as Ro
R_='/home/claude/next/site/real/';J=json.load(open(R_+'photos.json'))
def E_of(f):
    import os
    e=os.path.join(os.path.dirname(f) or '.','ex.npy');E=np.load(e);u=np.abs(E-np.array([1,1,1,0,0,0])).sum(1)>1e-6;return np.median(E[u],0)
def phi(c): r,g,b=c.T;return np.stack([np.ones_like(r),r,g,b,r*r,g*g,b*b,r*g,g*b,r*b],1)
def apply(A,c): return np.clip(phi(c)@A,0,1)
def cam_photo(a,w,h):
    f=J['f'][a[1]][0]*w;Rm=Ro.from_quat(a[5:9]).as_matrix().T;Rm=np.diag([1.,-1,-1])@Rm;p=np.array(a[2:5],float);return np.r_[Rm.ravel(),-Rm@p,[f,w/2,h/2]].astype(np.float32)
if __name__=='__main__':
    f=sys.argv[1];d=plan(np.load(f),E_of(f));S=Scene(to16(d));del d;W,H=960,540;X,Y,cover=[],[],[];show=[]
    L=[a for a in J['p'] if a[1] in(0,1)];rng=np.random.default_rng(2);L=[L[i] for i in np.linspace(0,len(L)-1,26).astype(int)]
    for n,a in enumerate(L):
        im=cv2.resize(cv2.imread(R_+'p%d.webp'%a[0]),(W,H),interpolation=cv2.INTER_AREA);o=np.zeros((544,960,3),np.uint8);cam=cam_photo(a,W,H);L0=S.shot(cam,960,544,(0,0,0))[:540].astype(np.float32);L1=S.shot(cam,960,544,(1,1,1))[:540].astype(np.float32);al=1-(L1-L0).mean(2)/255;L_=np.clip(L0/np.maximum(al,.05)[:,:,None],0,255).astype(np.uint8)
        cover.append(float((al>.97).mean()));sky=cv2.dilate((al<.75).astype(np.uint8),np.ones((9,9)))>0;x=cv2.GaussianBlur(L_,(0,0),3)[4::9,4::9];y=cv2.GaussianBlur(im,(0,0),3)[4::9,4::9];k=~sky[4::9,4::9];k[:20]=False
        X.append(x[k][:,::-1]/255.);Y.append(y[k][:,::-1]/255.)
        if n in(3,9,15,21): show.append((L_,im))
    X,Y=np.concatenate(X),np.concatenate(Y);w=np.ones(len(X));A=None
    for it in range(12): F=phi(X);Wm=F*w[:,None];A=np.linalg.solve(F.T@Wm+np.diag([1e-3]+[1e-3]*3+[3e-2]*6)*len(X)*.02,Wm.T@Y+np.diag([1e-3]+[1e-3]*3+[3e-2]*6)@np.vstack([np.zeros(3),np.eye(3),np.zeros((6,3))])*len(X)*.02);r=np.abs(F@A-Y).max(1);w=1/(1+(r/.05)**2)
    print('closed ground %.2f'%np.mean(cover),'pairs',len(X),'before',np.abs(X-Y).mean().round(4),'after',np.abs(phi(X)@A-Y).mean().round(4));np.save('/home/claude/gs/cmap.npy',A);print(A.round(3))
    for g in ([.2]*3,[.5]*3,[.8]*3,[.75,.66,.63],[.45,.5,.3]): print(g,apply(A,np.array([g])).round(2)[0])
    out=[]
    for a,b in show: c=(apply(A,a.reshape(-1,3)[:,::-1]/255.)[:,::-1]*255).astype(np.uint8).reshape(a.shape);out.append(np.hstack([a,c,b[:540]]))
    cv2.imwrite('/tmp/v.jpg',cv2.resize(np.vstack(out),(2160,1620),interpolation=cv2.INTER_AREA),[1,88])
