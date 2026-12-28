# where the footage is thin, walls and gaps come out ragged. There the surface becomes a relief: one height per spot, seen from above, cleaned, with upright walls
import numpy as np,ctypes,cv2
from scipy import ndimage as ndi
import mesh as M
from run_mesh import flat
LC=ctypes.CDLL('/home/claude/real/c/cast.so');LC.cast.restype=ctypes.c_long;pp=lambda a:a.ctypes.data_as(ctypes.c_void_p);cf=ctypes.c_float
def zone(P,F,D,near,cell=4.):
    # weak = few close pictures on what stands above the ground
    C=P[F].mean(1);h=C[:,1]-ndi.map_coordinates(D['g'],[(C[:,2]-D['z0'])/D['cell']-.5,(C[:,0]-D['x0'])/D['cell']-.5],order=1,mode='nearest');ny,nx=[int(np.ceil(s*D['cell']/cell)) for s in D['g'].shape];i=np.clip(((C[:,0]-D['x0'])/cell).astype(int),0,nx-1);j=np.clip(((C[:,2]-D['z0'])/cell).astype(int),0,ny-1);a=np.linalg.norm(np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]),axis=1);k=j*nx+i;up=h>1.5
    A=np.bincount(k[up],a[up],nx*ny).reshape(ny,nx);B=np.bincount(k[up],a[up]*np.minimum(near[up],10),nx*ny).reshape(ny,nx);s=3.;q=ndi.gaussian_filter(B,s)/np.maximum(ndi.gaussian_filter(A,s),1e-3);return q,ndi.gaussian_filter(A,s)
def relief(P,F,D,Z,zc,cell=.36,pad=1.2):
    # Z: weak places (True) on a grid of zc metres; returns the new surface
    V=np.ascontiguousarray(P,np.float32);f=np.ascontiguousarray(F,np.int32);jj,ii=np.nonzero(Z);x0=D['x0']+ii.min()*zc-3;x1=D['x0']+(ii.max()+1)*zc+3;z0=D['z0']+jj.min()*zc-3;z1=D['z0']+(jj.max()+1)*zc+3;nx=int((x1-x0)/cell);nz=int((z1-z0)/cell);cap=len(f)*3;c=np.zeros(cap,np.int32);h=np.zeros(cap,np.float32);o=np.zeros(cap,np.int32);n=LC.cast(pp(V),pp(f),len(f),cf(x0),cf(z0),cf(cell),nx,nz,pp(c),pp(h),pp(o),cap);c,h=c[:n],h[:n];H=np.full(nx*nz,-1e9,np.float32);np.maximum.at(H,c,h);H=H.reshape(nz,nx);m=H>-1e8
    X=x0+(np.arange(nx)+.5)*cell;ZZ=z0+(np.arange(nz)+.5)*cell;gx,gz=np.meshgrid(X,ZZ);g=ndi.map_coordinates(D['g'],[(gz-D['z0'])/D['cell']-.5,(gx-D['x0'])/D['cell']-.5],order=1,mode='nearest').astype(np.float32);H=np.where(m,H,g);h=H-g
    # spikes and pits smaller than a car go, edges of roofs stay
    h=ndi.median_filter(h,5);h=ndi.grey_opening(h,size=(4,4));h=ndi.median_filter(h,5)
    for _ in range(3): h=cv2.bilateralFilter(h.astype(np.float32),9,.9,2.6)
    # between ground and roof there is only wall: heights in between go to one side or the other
    for _ in range(2):
        mx,mn=ndi.maximum_filter(h,5),ndi.minimum_filter(h,5);j=(mx-mn)>2.;t=(h-mn)/np.maximum(mx-mn,1e-3);up=ndi.median_filter(np.where(j&(t<.5),mx,h),3);dn=ndi.median_filter(np.where(j&(t>=.5),mn,h),3);h=np.where(j,np.where(t>=.5,np.maximum(h,up*.6+mx*.4),np.minimum(h,dn*.6+mn*.4)),h)
    h=ndi.median_filter(h,3)
    for _ in range(3): h=cv2.bilateralFilter(h.astype(np.float32),9,.7,2.6)
    h=np.where(h<.6,h*.25,h);H=(g+h).astype(np.float32)
    w=ndi.map_coordinates(Z.astype(np.float32),[(gz-D['z0'])/zc-.5,(gx-D['x0'])/zc-.5],order=0,mode='constant')>.5
    wide=ndi.binary_dilation(w,iterations=int(pad/cell));wide&=ndi.binary_closing(m,iterations=6)
    q=np.c_[gx.ravel(),H.ravel(),gz.ravel()].astype(np.float32);a=np.arange(nx*nz).reshape(nz,nx);ok=wide[:-1,:-1]&wide[1:,:-1]&wide[:-1,1:]&wide[1:,1:];p00,p10,p01,p11=a[:-1,:-1][ok],a[:-1,1:][ok],a[1:,:-1][ok],a[1:,1:][ok];hh=H.ravel();d=np.abs(hh[p00]-hh[p11])<np.abs(hh[p10]-hh[p01])
    t1=np.where(d[:,None],np.c_[p00,p11,p10],np.c_[p00,p01,p10]);t2=np.where(d[:,None],np.c_[p00,p01,p11],np.c_[p10,p01,p11]);G=np.r_[t1,t2].astype(np.int32);Q,G=M.compact(q,G)
    e=Q[G];s=np.cross(e[:,1]-e[:,0],e[:,2]-e[:,0])[:,1];print('relief',len(G),'faces, facing up %.3f'%(s>0).mean());
    # the outer rim stays put, the rest settles into flat walls and roofs
    rim=np.zeros(len(Q),bool);R=flat(Q,G,rim,30,20,.36,.45);R,G=M.simp(R,G,int(len(G)*.22),.14)
    C=V[f].mean(1);b=ndi.map_coordinates(Z.astype(np.float32),[(C[:,2]-D['z0'])/zc-.5,(C[:,0]-D['x0'])/zc-.5],order=0,mode='constant')>.5;P1,F1=M.compact(V,f[~b]);print('replaced',b.sum(),'faces by',len(G));return np.r_[P1,R.astype(np.float32)],np.r_[F1,G+len(P1)].astype(np.int32)
