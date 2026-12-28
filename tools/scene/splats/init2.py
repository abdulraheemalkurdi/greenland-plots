import numpy as np,sys,os,time,cv2,ctypes as ct
sys.path.insert(0,'/home/claude/real');os.chdir('/home/claude/real')
from view import Views
from scipy import ndimage as ndi
L=ct.CDLL('/home/claude/gs/libvox.so');vp=ct.c_void_p;P=lambda a:a.ctypes.data_as(vp);L.vox_count.restype=ct.c_int64;L.vox_get.restype=ct.c_int64;L.vox_add.argtypes=[vp,vp]+[ct.c_int]*4+[vp,vp,ct.c_int,ct.c_int]+[ct.c_double]*3+[vp,ct.c_float]
V=Views();ids=np.load('ids.npy');G=np.load('/home/claude/gs/cover.npz');g26,g24,n26,n24=[G[k] for k in('g26','g24','n26','n24')];x0,z0,cs=G['o'];nz,nx=n26.shape
new=n26>=6;old=(~new)&(n24>=5);old_px=ndi.binary_dilation((n26<14)&(n24>=5),iterations=1)      # where the 2024 pictures may help
gs=np.where(new,g26,np.where(old,g24,9.));gs=ndi.minimum_filter(ndi.median_filter(gs,3),3);F=float(sys.argv[1]);SP=np.array([.24,.34,.48,.68,.96,1.36,2.,3.],np.float32)
Fc=np.where(n26>=30,F,F*1.45);lev=np.searchsorted(SP*1.19,Fc*gs).clip(0,7).astype(np.uint8);seen=new|old|((n26>=2)&ndi.binary_dilation(new,iterations=4));lev[~seen]=255;lev[(~new)&(~old)&seen]=np.maximum(lev[(~new)&(~old)&seen],5);print('expected on flat ground %.2f M'%(sum((lev==l).sum()*cs*cs/SP[l]**2 for l in range(8))/1e6),[int((lev==l).sum()) for l in range(8)])
np.savez('/home/claude/gs/cells.npz',lev=lev,old=old,new=new,old_px=old_px,seen=seen,o=[x0,z0,cs]);L.vox_new(23);t=time.time();rng=np.random.default_rng(2)
for a,i in enumerate(ids):
    k=V.kind[i];l=lev.copy()
    if k==2: l[~old]=255
    else: l[old&(n26<3)]=255
    if (l<255).sum()==0: continue
    z=np.load('zb/%d.npy'%i).astype(np.float32);c=cv2.resize(np.load('c2/%d.npy'%i),(960,544),interpolation=cv2.INTER_AREA);r=np.r_[V.R[i].ravel(),V.t[i],V.pin(i)[[0,2,3]]].astype(np.float64);L.vox_add(P(z),P(c),960,544,2,int(rng.integers(0,4)),P(r),P(l),nx,nz,x0,z0,cs,P(SP),330.)
    if a%400==0: print(a,L.vox_count(),'%.0fs'%(time.time()-t),flush=True)
o=np.zeros((L.vox_count(),10),np.float32);n=L.vox_get(P(o));print('points',n);o=o[:n]
p=np.zeros((n,16),np.float32);p[:,:3]=o[:,:3];nr=o[:,3:6];nr/=np.linalg.norm(nr,axis=1)[:,None]+1e-9;s=SP[o[:,9].astype(int)];p[:,3]=p[:,4]=np.log(.52*s);p[:,5]=np.log(.16*s)
# turn: z axis of the splat along the surface normal
q=np.c_[1+nr[:,2],-nr[:,1],nr[:,0],0*nr[:,0]];b=nr[:,2]<-.999;q[b]=[0,1,0,0];p[:,6:10]=q/np.linalg.norm(q,axis=1)[:,None];p[:,10]=np.log(.7/.3);p[:,11:14]=o[:,6:9];p[:,15]=s
def morton(x):
    m=x.min(0);v=((x-m)/2.).astype(np.uint64)
    def sp(a): a=a&0x3ff;a=(a|(a<<16))&0x30000ff;a=(a|(a<<8))&0x300f00f;a=(a|(a<<4))&0x30c30c3;return (a|(a<<2))&0x9249249
    return sp(v[:,0])|(sp(v[:,1])<<np.uint64(1))|(sp(v[:,2])<<np.uint64(2))
p=p[np.argsort(morton(p[:,:3]),kind='stable')];np.save('/home/claude/gs/p0.npy',p);print('saved',p.shape,'%.0fs'%(time.time()-t))
