# per picture: which pixels may teach the splats, and the sky colour
import numpy as np,sys,os,time,cv2
sys.path.insert(0,'/home/claude/real');os.chdir('/home/claude/real')
from view import Views
from concurrent.futures import ThreadPoolExecutor
V=Views();ids=np.load('ids.npy');D=np.load('/home/claude/gs/cells.npz');seen,old_px,old=D['seen'],D['old_px'],D['old'];x0,z0,cs=D['o'];nz,nx=seen.shape;os.makedirs('/home/claude/gs/ms',exist_ok=True)
def one(i):
    z=np.load('zb/%d.npy'%i);f,_,cx,cy=V.pin(i);h,w=z.shape;y,x=np.mgrid[0:h,0:w].astype(np.float32);R=V.R[i].astype(np.float32);t=V.t[i].astype(np.float32);dx,dy=(x-cx)/f,(y-cy)/f
    qx,qy,qz=dx*z-t[0],dy*z-t[1],z-t[2];X=R[0,0]*qx+R[1,0]*qy+R[2,0]*qz;Z=R[0,2]*qx+R[1,2]*qy+R[2,2]*qz;gx=((X-x0)/cs).astype(int);gz=((Z-z0)/cs).astype(int);ok=(z>0)&(gx>=0)&(gz>=0)&(gx<nx)&(gz<nz);gx=np.where(ok,gx,0);gz=np.where(ok,gz,0);m=np.where(ok&seen[gz,gx],255,0).astype(np.uint8)
    if V.kind[i]==2: m[~(ok&old_px[gz,gx])]=0
    m[(z>260)&(m>0)]=150
    el=(R[0,1]*dx+R[1,1]*dy+R[2,1])/np.sqrt(dx*dx+dy*dy+1)      # upwards part of each ray
    if V.kind[i]!=2: m[(z<=0)&(el<=.035)]=120
    sky=(el>.035)&(z<=0);c=np.load('c2/%d.npy'%i,mmap_mode='r') if sky.sum()>1500 else None
    if c is not None and V.kind[i]!=2:
        st=c.shape[0]//544;b=np.median(np.asarray(c[::st,::st])[sky],axis=0);m[sky]=110
    else: b=np.array([214.,206,205])
    # the first and last rows and the rounding at the border
    m[:2]=0;m[-2:]=0;m[:,:2]=0;m[:,-2:]=0;np.save('/home/claude/gs/ms/%d.npy'%i,m);return i,float((m>0).mean()),b
t=time.time()
with ThreadPoolExecutor(2) as ex: R=list(ex.map(one,ids))
np.savez('/home/claude/gs/imgs.npz',id=np.array([r[0] for r in R]),use=np.array([r[1] for r in R]),bg=np.array([r[2] for r in R]));u=np.array([r[1] for r in R]);k=V.kind[ids];print('%.0fs'%(time.time()-t),'useful share 2026',np.percentile(u[k<2],[5,50,95]).round(2),'2024',np.percentile(u[k==2],[5,50,95]).round(2),'2024 pictures used',int(((k==2)&(u>.05)).sum()))
