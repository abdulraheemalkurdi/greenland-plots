# from the finished surface to the files the page loads
import numpy as np,os,sys,time,json,ctypes,cv2,pickle,struct
from concurrent.futures import ThreadPoolExecutor
from scipy import ndimage as ndi
from view import *
import mesh as M,build as B
from tiles import *
LEV=[400.,200.,100.,50.];X0,Z0=-800.,-400.;FW,FH=1920,1088
class Reg:                                       # picture frame <-> plan: x,z similarity plus a small smooth correction, height offset
    def __init__(s,f='reg.npz'):
        d=np.load(f);s.a,s.b,s.tx,s.tz=d['p'];s.dy=float(d['dy']);s.k=np.hypot(s.a,s.b);s.w=d['w'] if 'w' in d.files else None   # plan -> picture: X=a x - b z + tx, Z=b x + a z + tz
        s.o=d['o'] if 'o' in d.files else None
    def warp(s,x,z):
        if s.w is None: return 0*x,0*x
        c=[(z-s.o[1])/s.o[2],(x-s.o[0])/s.o[2]];return ndi.map_coordinates(s.w[0],c,order=1,mode='nearest'),ndi.map_coordinates(s.w[1],c,order=1,mode='nearest')
    def fwd(s,x,z):                              # plan -> picture frame
        x=np.asarray(x,np.float64);z=np.asarray(z,np.float64);u,v=s.warp(x,z);x,z=x+u,z+v;return s.a*x-s.b*z+s.tx,s.b*x+s.a*z+s.tz
    def inv(s,X,Z):
        q=s.a**2+s.b**2;X=np.asarray(X,np.float64)-s.tx;Z=np.asarray(Z,np.float64)-s.tz;x0=(s.a*X+s.b*Z)/q;z0=(-s.b*X+s.a*Z)/q;x,z=x0,z0
        for _ in range(4): u,v=s.warp(x,z);x,z=x0-u,z0-v
        return x,z
    def plan(s,P): x,z=s.inv(P[:,0],P[:,2]);return np.c_[x,(P[:,1])/s.k+s.dy,z]
    def pic(s,P): X,Z=s.fwd(P[:,0],P[:,2]);return np.c_[X,(P[:,1]-s.dy)*s.k,Z]
def depths(V,ids,Vg,F,dst='zb'):
    os.makedirs(dst,exist_ok=True);vg=np.ascontiguousarray(Vg,np.float32);f=np.ascontiguousarray(F,np.int32);c=vg[f].mean(1);t=time.time()
    def one(i):
        if os.path.exists(dst+'/%d.npy'%i): return
        z=np.zeros((H,W),np.float32);k=V.rec(i);d=((c-V.C[i])@V.R[i][2]);u=(d>1)&(d<420);L.zrender(P(vg),len(vg),P(np.ascontiguousarray(f[u])),int(u.sum()),P(k),W,H,P(z));np.save(dst+'/%d.npy'%i,z)
    with ThreadPoolExecutor(2) as ex: list(ex.map(one,ids))
    print('model seen from',len(ids),'cameras %.0fs'%(time.time()-t),flush=True)
def full(V,ids,dst='c2'):
    os.makedirs(dst,exist_ok=True);t=time.time();cv_=np.load('curve.npy');x=np.arange(256.);lut={q:np.stack([np.clip(np.exp(np.log(np.maximum(x,.5))*cv_[q][c,0]+cv_[q][c,1]),0,255) for c in range(3)],-1).round().astype(np.uint8).reshape(256,1,3) for q in(1,2)}
    def one(i):
        if os.path.exists(dst+'/%d.npy'%i): return
        k=2 if V.wh[i,0]>2000 else 1;a=V.flat(i,FW*k,FH*k,gray=False);np.save(dst+'/%d.npy'%i,cv2.LUT(a,lut[V.kind[i]]) if V.kind[i] else a)
    cv2.setNumThreads(1)
    with ThreadPoolExecutor(2) as ex: list(ex.map(one,ids))
    print('straightened pictures %.0fs'%(time.time()-t),flush=True)
class Pool:
    def __init__(s,V,gain,pri,half=False): s.V,s.g,s.p,s.half=V,gain,pri,half;s.m={}
    def __call__(s,ids):
        A=[]
        for i in ids:
            if i not in s.m:
                if s.half: im=np.load('c1/%d.npy'%i,mmap_mode='r') if os.path.exists('c1/%d.npy'%i) else None
                else: im=np.load('c2/%d.npy'%i,mmap_mode='r')
                s.m[i]=(im,np.load('zb/%d.npy'%i,mmap_mode='r'))
            im,z=s.m[i];h,w=im.shape[:2];c=CV();c.rgb=im.ctypes.data;c.z=z.ctypes.data;c.cam=(ctypes.c_double*16)(*s.V.rec(i,w,h));c.gain=(ctypes.c_float*3)(*s.g[i]);c.pri=float(s.p[i]);c.w,c.h,c.zw,c.zh=w,h,W,H;A.append(c)
        return A
def best(V,ids,Q,N,_,pri,n):
    # pictures that show these points largest and most head-on
    sc=np.zeros(len(ids));m=np.zeros(len(ids),int)
    for a,i in enumerate(ids):
        u,v,w=V.proj(i,Q);d=V.C[i]-Q;l=np.linalg.norm(d,axis=1);c=np.clip((d*N).sum(1)/l,.05,1);ok=(w>4)&(u>-20)&(v>-20)&(u<W+20)&(v<H+20);s=np.where(ok,V.pin(i,V.wh[i,0],V.wh[i,1])[0]/l*np.sqrt(c),0);sc[a]=np.sort(s)[-3:].mean()*(1 if pri[i]>.01 else .3);m[a]=ok.sum()
    o=np.argsort(-sc);return [ids[a] for a in o[:n] if m[a]>0]
