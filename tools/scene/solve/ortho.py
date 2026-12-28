# straight-down picture of the ground from the measured pictures, and its fit to the plan's kerbs
import numpy as np,cv2,os,time,pickle,ctypes
from view import *
from tiles import CV,L,P,fillin
import build as B
def views(V,ids,gain=None,rgbdir='c1',out='d',pri=None):
    os.makedirs(rgbdir,exist_ok=True);A=[];keep=[]
    for i in ids:
        f=rgbdir+'/%d.npy'%i
        if not os.path.exists(f): np.save(f,V.flat(i,gray=False))
        im=np.load(f,mmap_mode='r');z=np.fromfile(out+'/%d.z'%i,np.float32) if os.path.exists(out+'/%d.z'%i) else np.zeros(W*H,np.float32);keep+=[im,z];c=CV();c.rgb=im.ctypes.data;c.z=z.ctypes.data;c.cam=(ctypes.c_double*16)(*V.rec(i));c.gain=(ctypes.c_float*3)(*(gain[i] if gain is not None else (1,1,1)));c.pri=float(pri[i]) if pri is not None else (1. if V.kind[i]<2 else .05);c.w,c.h,c.zw,c.zh=W,H,W,H;A.append(c)
    return A,keep
def ortho(V,ids,D,box,px,gain=None,step=100.,heights=None,pri=None):
    nx,nz=int((box[1]-box[0])/px),int((box[3]-box[2])/px);O=np.zeros((nz,nx,3),np.uint8);Cn=np.zeros((nz,nx),np.float32);n=int(step/px);t=time.time();g=D['g'] if heights is None else heights
    for z0 in range(0,nz,n):
        for x0 in range(0,nx,n):
            xs=box[0]+(np.arange(x0,min(nx,x0+n))+.5)*px;zs=box[2]+(np.arange(z0,min(nz,z0+n))+.5)*px;X,Z=np.meshgrid(xs,zs);Y=B.at(D,g,X,Z);e=np.linspace(0,1,6);q=np.meshgrid(xs[0]+e*step,zs[0]+e*step);Q=np.stack([q[0],B.at(D,g,*q),q[1]],-1).reshape(-1,3);k=[i for i in ids if B.covers(V,i,Q,150)]
            if len(k)<3: continue
            # nearest good ones are enough
            c=np.array([xs.mean(),Y.mean(),zs.mean()]);k=sorted(k,key=lambda i:np.linalg.norm(V.C[i]-c))[:70];A,kp=views(V,k,gain,pri=pri);G=np.zeros((X.size,6),np.float32);G[:,0]=X.ravel();G[:,1]=Y.ravel();G[:,2]=Z.ravel();G[:,4]=1;I=np.zeros(X.size,np.int32);o=np.zeros((X.size,3),np.uint8);cn=np.zeros(X.size,np.float32);L.bake(P(G),P(I),X.shape[1],X.shape[0],(CV*len(A))(*A),len(A),ctypes.c_float(6),ctypes.c_float(1/px),P(o),P(cn),None);O[z0:z0+len(zs),x0:x0+len(xs)]=o.reshape(X.shape+(3,));Cn[z0:z0+len(zs),x0:x0+len(xs)]=cn.reshape(X.shape)
    print('straight-down picture',O.shape,'%.0fs'%(time.time()-t));return O,Cn
def kerbs(step=1.):
    R=pickle.load(open('/home/claude/next/work/regions.pkl','rb'));o=[]
    for g in (R['asph'].geoms if hasattr(R['asph'],'geoms') else [R['asph']]):
        for r in [g.exterior]+list(g.interiors):
            c=np.array(r.coords)[:,:2];
            if len(c)<4: continue
            s=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))];t=np.arange(0,s[-1],step);x=np.interp(t,s,c[:,0]);z=np.interp(t,s,c[:,1]);tx=np.interp((t+.8)%s[-1],s,c[:,0])-np.interp((t-.8)%s[-1],s,c[:,0]);tz=np.interp((t+.8)%s[-1],s,c[:,1])-np.interp((t-.8)%s[-1],s,c[:,1]);l=np.hypot(tx,tz)+1e-9;tx,tz=tx/l,tz/l
            from shapely.geometry import Point
            from shapely import contains_xy
            nx,nz=tz,-tx;ins=contains_xy(g,x+nx*.3,z+nz*.3);nx=np.where(ins,-nx,nx);nz=np.where(ins,-nz,nz);o.append(np.c_[x,z,nx,nz])
    return np.concatenate(o)
def search(O,Cn,box,px,Kp,T,rng=4.,along=2.5):
    # for each kerb point: how far (m) along its normal the real edge lies from where the transform puts it. T: plan -> picture frame
    g=cv2.GaussianBlur(cv2.cvtColor(O,cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),.12/px);d=np.arange(-rng-1,rng+1.001,px);x,z=T(Kp[:,0],Kp[:,1]);x2,z2=T(Kp[:,0]+Kp[:,2],Kp[:,1]+Kp[:,3]);nx,nz=x2-x,z2-z;l=np.hypot(nx,nz);nx,nz=nx/l,nz/l;pr=0;w=0
    for a in np.arange(-along,along+.01,.25):
        u=((x[:,None]-nz[:,None]*a+nx[:,None]*d)-box[0])/px-.5;v=((z[:,None]+nx[:,None]*a+nz[:,None]*d)-box[2])/px-.5;pr=pr+cv2.remap(g,u.astype(np.float32),v.astype(np.float32),cv2.INTER_LINEAR,borderValue=0);w=w+cv2.remap(Cn,u.astype(np.float32),v.astype(np.float32),cv2.INTER_NEAREST,borderValue=0).clip(0,.001)*1000
    n=len(np.arange(-along,along+.01,.25));pr=pr/n;ok=(w/n>.9).all(1);k=int(.8/px);c=np.cumsum(np.c_[np.zeros(len(pr)),pr],1);m=len(d);i=np.arange(k,m-k);step=(c[:,i+k]-c[:,i])/k-(c[:,i]-c[:,i-k])/k;return d[i],step,ok,(nx,nz)
