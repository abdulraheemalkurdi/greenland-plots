# thin sheets hanging in the air over open ground: errors of distant measurements, not objects
import numpy as np,ctypes
from scipy import ndimage as ndi
LC=ctypes.CDLL('/home/claude/real/c/cast.so');LC.cast.restype=ctypes.c_long;pp=lambda a:a.ctypes.data_as(ctypes.c_void_p);cf=ctypes.c_float
def sheets(P,F,D,near,cell=.5,thick=2.2,gap=.35,top=7.):      # near: how many close pictures measured each face
    V=np.ascontiguousarray(P,np.float32);f=np.ascontiguousarray(F,np.int32);x0,z0=float(V[:,0].min())-1,float(V[:,2].min())-1;nx=int((V[:,0].max()-x0)/cell)+3;nz=int((V[:,2].max()-z0)/cell)+3;cap=len(f)*4;c=np.zeros(cap,np.int32);h=np.zeros(cap,np.float32);o=np.zeros(cap,np.int32);n=LC.cast(pp(V),pp(f),len(f),cf(x0),cf(z0),cf(cell),nx,nz,pp(c),pp(h),pp(o),cap);c,h,o=c[:n],h[:n],o[:n]
    # winding: most crossings seen from above must face up
    up=o>=0;fi=np.where(up,o,-o-1);i=np.arange(nx*nz);X,Z=x0+(i%nx+.5)*cell,z0+(i//nx+.5)*cell;g=ndi.map_coordinates(D['g'],[(Z-D['z0'])/D['cell']-.5,(X-D['x0'])/D['cell']-.5],order=1,mode='nearest');h=h-g[c]
    s=np.lexsort((-h,c));c,h,up=c[s],h[s],up[s];first=np.r_[True,c[1:]!=c[:-1]];k=np.flatnonzero(first);print('crossings',n,'top layer faces up %.3f'%up[k].mean());m=np.diff(np.r_[k,len(c)]);H=np.full(nx*nz,np.nan);H[c[k]]=h[k]
    # top up, then down close below, then open air, then something up near the ground
    q=k[m>=3];ok=up[q]&~up[q+1]&up[q+2]&(h[q]-h[q+1]<thick)&(h[q+1]-h[q+2]>gap)&(h[q]>.8)&(h[q]<top)&(h[q+2]<1.2);A=np.zeros(nx*nz,bool);A[c[q[ok]]]=True;A=A.reshape(nz,nx);H=H.reshape(nz,nx);T=np.nan_to_num(H,nan=0)>1.6
    B=ndi.binary_closing(A,iterations=2);l,nl=ndi.label(B,np.ones((3,3)));ob=ndi.find_objects(l);keep=np.zeros(nl+1,bool);ar=0
    for a,w in enumerate(ob):
        w=tuple(slice(max(0,q.start-8),q.stop+8) for q in w);M=l[w]==a+1;S=M.sum()*cell*cell
        if S<1.: continue
        # grow over the raised cells that belong to it
        R=ndi.binary_dilation(M,iterations=6,mask=M|T[w]);ring=ndi.binary_dilation(R,iterations=3)&~R;fr=T[w][ring].mean() if ring.any() else 1;sh=A[w][R].mean()
        if fr<.10 and sh>.35 and R.sum()*cell*cell<900: keep[a+1]=True;ar+=R.sum()*cell*cell;l[w][R&(l[w]==0)]=a+1
    M=ndi.binary_dilation(keep[l],iterations=2);C=V[f].mean(1);i=((C[:,0]-x0)/cell).astype(int);j=((C[:,2]-z0)/cell).astype(int);hh=C[:,1]-g[j*nx+i];b=M[j,i]&(hh>.45);lb=l[j,i];w=(lb>0)&(hh>.45);ok=np.bincount(lb[w],near[w]>=2,nl+1)/np.maximum(np.bincount(lb[w],minlength=nl+1),1);good=ok>.3;b&=~good[ndi.grey_dilation(l,(5,5))[j,i]];print('thin sheets: %d places, %.0f m2, %.4f of faces'%((keep&~good).sum(),ar,b.mean()));return b
