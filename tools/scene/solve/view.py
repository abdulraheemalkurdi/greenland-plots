# shared: every picture with its place, angle and lens in site metres
import numpy as np,cv2,os,json
from scipy import ndimage as ndi
W,H=960,544
class Views:
    def __init__(s,f='cams.npz'):
        d=np.load(f,allow_pickle=True);s.names=[str(n) for n in d['names']];s.kind=d['kind'];s.K=d['K'];s.R=d['R'];s.t=d['t'];s.wh=d['wh'];s.C=-np.einsum('nji,nj->ni',s.R,s.t);s.n=len(s.names);s.ix={n:i for i,n in enumerate(s.names)}
    def pin(s,i,w=W,h=H):                         # straightened camera at w x h, index coordinates (pixel centres on whole numbers)
        f=s.K[i,0]*w/s.wh[i,0];return np.array([f,f,w/2-.5,h/2-.5])
    def flat(s,i,w=W,h=H,gray=True):              # straightened picture
        im=cv2.imread(s.names[i],0 if gray else 1);q=s.wh[i,0]/w
        if q>1.01: im=cv2.resize(im,(w,round(im.shape[0]/q)),interpolation=cv2.INTER_AREA)
        k=s.pin(i,w,h);x=(np.arange(w,dtype=np.float32)-k[2])/k[0];y=(np.arange(h,dtype=np.float32)-k[3])/k[1];X,Y=np.meshgrid(x,y);f,cx,cy,k1=s.K[i];d=1+k1*(X*X+Y*Y)
        return cv2.remap(im,((f*X*d+cx)/q-.5).astype(np.float32),((f*Y*d+cy)/q-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    def rec(s,i,w=W,h=H): return np.r_[s.pin(i,w,h),s.R[i].ravel(),s.t[i]].astype(np.float64)
    def proj(s,i,P,w=W,h=H):
        q=P@s.R[i].T+s.t[i];k=s.pin(i,w,h);return q[...,0]/q[...,2]*k[0]+k[2],q[...,1]/q[...,2]*k[1]+k[3],q[...,2]
# ground heights: from the plan inside the project, satellite terrain outside, corrected by what the pictures measured
GX0,GZ0,GS=-1400.,-1100.,10.
def base_ground():
    G=np.load('/home/claude/next/data/ground5.npy')-60;F=np.load('/home/claude/next/data/far20.npy');print(F.shape)
    return G,F
class Ground:
    def __init__(s,f='dtm.npz'): d=np.load(f);s.z=d['z'];s.x0,s.z0,s.s=d['o']
    def __call__(s,x,z): return ndi.map_coordinates(s.z,[(np.asarray(z)-s.z0)/s.s,(np.asarray(x)-s.x0)/s.s],order=1,mode='nearest')
