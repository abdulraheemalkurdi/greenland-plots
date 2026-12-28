# distances -> bare ground -> surface -> lighter versions -> web tiles
import numpy as np,os,sys,time,json,subprocess,ctypes,pickle,cv2
from concurrent.futures import ThreadPoolExecutor
from scipy import ndimage as ndi
from view import *
import mesh as M
RS=ctypes.CDLL('/home/claude/real/c/ras.so');P=lambda a:a.ctypes.data_as(ctypes.c_void_p);cf=ctypes.c_float
VX=.2;BL=100.
def ground(V,refs,g0,maxd=230.,box=(-860,860,-420,420),cell=1.,out='d',lo=-9.,nb=140,bn=.25):
    x=np.arange(box[0]+cell/2,box[1],cell);z=np.arange(box[2]+cell/2,box[3],cell);X,Z=np.meshgrid(x,z);b=g0(X,Z).astype(np.float32);h=np.zeros((len(z)*len(x),nb),np.uint16);t=time.time()
    for i in refs:
        f=out+'/%d.z'%i
        if os.path.exists(f): d=np.fromfile(f,np.float32);k=V.rec(i);RS.hist(P(d),P(k),W,H,1,P(b),len(x),len(z),cf(box[0]),cf(box[2]),cf(cell),cf(lo),cf(bn),nb,P(h),cf(maxd))
    c=h.cumsum(1).astype(np.float32);n=c[:,-1];ok=n>=12;q=lambda p:np.where(ok,lo+bn*((c<(p*n)[:,None]).sum(1)+.5),np.nan).reshape(X.shape)
    low,mid,top=q(.12),q(.5),q(.97);print('heights %.0fs'%(time.time()-t),'covered %.1f hectares'%(ok.sum()*cell*cell/1e4))
    # smoother ground from the bins: average around the low level
    B=(lo+bn*(np.arange(nb)+.5))[None];L=low.ravel()[:,None];w=h*(np.abs(B-L)<.45);m=(w*B).sum(1)/np.maximum(w.sum(1),1);m=np.where(ok&(w.sum(1)>4),m,np.nan).reshape(X.shape);A=b+m
    g,k=M.dtm(A.astype(np.float32),cell);return dict(x0=box[0],z0=box[2],cell=cell,g=g.astype(np.float32),bare=k,low=(b+low).astype(np.float32),top=(b+top).astype(np.float32),n=n.reshape(X.shape).astype(np.float32),base=b)
def at(D,a,x,z): return ndi.map_coordinates(a,[(np.asarray(z)-D['z0'])/D['cell']-.5,(np.asarray(x)-D['x0'])/D['cell']-.5],order=1,mode='nearest')
def covers(V,i,Q,far=190):
    u,v,w=V.proj(i,Q);return ((w>4)&(u>-30)&(v>-30)&(u<W+30)&(v<H+30)&(w<far)).any()
def block(V,refs,D,bx,bz,tmp,out='d',prior=True,faces=90000,err=.045):
    x0,z0=bx-5*VX,bz-5*VX;n=int(round(BL/VX))+10;s=slice(max(0,int(bz-D['z0'])-3),int(bz-D['z0']+BL)+3),slice(max(0,int(bx-D['x0'])-3),int(bx-D['x0']+BL)+3);y0=np.nanmin(np.minimum(D['g'][s],np.nan_to_num(D['low'][s],nan=1e9)))-1.6;t=D['top'][s];y1=max(np.nanmax(t) if np.isfinite(t).any() else -99,D['g'][s].max())+1.6;ny=int((y1-y0)/VX)+1
    a=np.linspace(-6,BL+6,8);X,Z=np.meshgrid(bx+a,bz+a);g=at(D,D['g'],X,Z);Q=np.stack([np.r_[X,X],np.r_[g,g+8],np.r_[Z,Z]],-1).reshape(-1,3);L=[i for i in refs if os.path.exists(out+'/%d.z'%i) and covers(V,i,Q)]
    if len(L)<3: return None
    f=tmp+'/b%d_%d'%(bx,bz);open(f+'.l','w').write('\n'.join(out+'/%d.z %.2f'%(i,.3 if V.kind[i]==2 else 1.) for i in L));np.array([V.rec(i) for i in L]).tofile(f+'.k');xs=x0+(np.arange(n)+.5)*VX;zs=z0+(np.arange(n)+.5)*VX;X,Z=np.meshgrid(xs,zs);gd=at(D,D['g'],X,Z).astype(np.float32);cov=at(D,ndi.binary_dilation(D['n']>0,iterations=6).astype(np.float32),X,Z);gd[cov<.5]=np.nan;gd.tofile(f+'.g')
    r=subprocess.run(['c/fuse',str(W),str(H),str(len(L)),f+'.l',f+'.k','%.4f'%x0,'%.4f'%y0,'%.4f'%z0,str(n),str(ny),str(n),str(VX),'.7',f+'.m']+([f+'.g'] if prior else []),capture_output=True,text=True)
    if r.returncode: print(bx,bz,r.returncode,r.stderr);return None
    A,F=M.load(f+'.m')
    for e in '.l','.k','.g','.m': os.remove(f+e)
    c=A[F].mean(1);k=(c[:,0]>=bx)&(c[:,0]<bx+BL)&(c[:,2]>=bz)&(c[:,2]<bz+BL);A,F=M.compact(A,F[k]);nf=len(F)
    if nf<50: return None
    return (A,F,len(L),ny)
def weldkey(A): return np.floor((A-np.array([-2000.,-200.,-2000.]))/VX+.5).astype(np.int64)@np.array([1,20000,20000*2000],np.int64)
