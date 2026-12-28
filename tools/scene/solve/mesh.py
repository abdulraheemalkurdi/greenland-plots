# one surface from all distances, then lighter versions of it
import numpy as np,ctypes,os,subprocess,sys,time,meshoptimizer as mo
from scipy import ndimage as ndi
from concurrent.futures import ThreadPoolExecutor
from view import *
def points(V,i,out='d',step=2):
    z=np.fromfile(out+'/%d.z'%i,np.float32).reshape(H,W)[::step,::step];v,u=np.nonzero(z);k=V.pin(i);q=z[v,u];return (np.c_[(u*step-k[2])/k[0]*q,(v*step-k[3])/k[1]*q,q]-V.t[i])@V.R[i]
def heightmaps(V,refs,x0,z0,nx,nz,cell,out='d'):
    # for each cell: how many measurements, and their low and high level
    B=np.zeros((nz*nx,96),np.uint16);base=np.full(nz*nx,np.nan,np.float32);return B,base
def dtm(dsm_lo,cell,win=(3,7,13,25,41),slope=.35):
    # bare ground: remove what stands out from its surroundings more than a slope would
    z=dsm_lo.copy();m=np.isfinite(z);i=ndi.distance_transform_edt(~m,return_distances=False,return_indices=True);z=z[tuple(i)];g=ndi.median_filter(z,3);last=g.copy();obj=np.zeros(z.shape,bool)
    for w in win:
        o=ndi.grey_opening(last,size=(w,w));o=ndi.gaussian_filter(o,.8);obj|=(last-o)>slope*cell*w*.35+.35;last=np.minimum(last,o+.0) if w<9 else np.where(last-o>slope*cell*w*.35+.35,o,last)
    k=~obj&m;i=ndi.distance_transform_edt(~k,return_distances=False,return_indices=True)
    # smooth fill of the removed places
    f=np.where(k,z,0.);w=k.astype(float);r=z*0;ws=w*0
    for s in (1.2,3,7,16,40): a=ndi.gaussian_filter(f,s);b=ndi.gaussian_filter(w,s);t=np.where(ws<.35,1-ws/.35,0)*(b>.02);r+=t*np.where(b>.02,a/np.maximum(b,1e-6),0);ws+=t*1.
    r=np.where(ws>0,r/np.maximum(ws,1e-6),z[tuple(i)]);g=np.where(k,z*.0+ndi.gaussian_filter(np.where(k,z,r),.8),r);return g,k
def load(f):
    b=open(f,'rb');nv,nf=np.fromfile(b,np.int64,2);V=np.fromfile(b,np.float32,nv*3).reshape(-1,3);F=np.fromfile(b,np.int32,nf*3).reshape(-1,3);return V,F
def simp(V,F,target,err,lock=False,prune=False):
    o=np.zeros(F.size,np.uint32);r=np.zeros(1,np.float32);n=mo.simplify(o,F.ravel().astype(np.uint32),V.astype(np.float32),target_index_count=int(target)*3,target_error=err,options=mo.SIMPLIFY_ERROR_ABSOLUTE|(mo.SIMPLIFY_LOCK_BORDER if lock else 0)|(mo.SIMPLIFY_PRUNE if prune else 0));return compact(V,o[:n].reshape(-1,3).astype(np.int32))
def compact(V,F):
    u,i=np.unique(F,return_inverse=True);return V[u],i.reshape(-1,3).astype(np.int32)
def comps(nv,F):
    from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components
    e=np.r_[F[:,:2],F[:,1:]];n,l=connected_components(coo_matrix((np.ones(len(e),np.int8),(e[:,0],e[:,1])),shape=(nv,nv)),directed=False);return l
def drop_small(V,F,area=6.):
    l=comps(len(V),F);a=np.linalg.norm(np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]),axis=1)/2;s=np.bincount(l[F[:,0]],a,l.max()+1);return compact(V,F[s[l[F[:,0]]]>area])
def smooth(V,F,it=2,lam=.5,mu=-.53,keep=None):
    # light smoothing that does not shrink (Taubin); border points stay
    from scipy.sparse import coo_matrix
    n=len(V);e=np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]];e=np.r_[e,e[:,::-1]];A=coo_matrix((np.ones(len(e),np.float32),(e[:,0],e[:,1])),shape=(n,n)).tocsr();A.data[:]=1;d=np.asarray(A.sum(1)).ravel();V=V.astype(np.float32).copy();k=np.ones(n,bool) if keep is None else ~keep
    for _ in range(it):
        for s in(lam,mu): D=A@V/np.maximum(d,1)[:,None]-V;V[k]+=s*D[k]
    return V
def normals(V,F):
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);N=np.zeros_like(V)
    for c in range(3):
        for a in range(3): N[:,a]+=np.bincount(F[:,c],n[:,a],len(V)).astype(N.dtype)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
def clip(V,F,A,ax,at,sign):                      # keep the side sign*(v-at)>=0, cutting triangles; A = other per-point values
    d=sign*(V[:,ax]-at);s=d[F]>=0;n=s.sum(1);keep=F[n==3];cut=F[(n==1)|(n==2)];sc=s[(n==1)|(n==2)]
    if not len(cut): return V,keep,A
    one=sc.sum(1)==1;k=np.where(one,sc.argmax(1),(~sc).argmax(1));r=np.arange(len(cut));a,b,c=cut[r,k],cut[r,(k+1)%3],cut[r,(k+2)%3]
    def mid(p,q):
        lo,hi=np.minimum(p,q),np.maximum(p,q);t=(d[lo]/(d[lo]-d[hi]))[:,None];return lo.astype(np.int64)*len(V)+hi,t,lo,hi
    k1,t1,l1,h1=mid(a,b);k2,t2,l2,h2=mid(a,c);K,ix,inv=np.unique(np.r_[k1,k2],return_index=True,return_inverse=True);L=np.r_[l1,l2][ix];Hh=np.r_[h1,h2][ix];T=np.r_[t1,t2][ix];VN=V[L]+T*(V[Hh]-V[L]);VN[:,ax]=at;AN=A[L]+T*(A[Hh]-A[L]);m1=len(V)+inv[:len(cut)];m2=len(V)+inv[len(cut):]
    f1=np.c_[a,m1,m2][one];o=~one;f2=np.c_[m1,b,c][o];f3=np.c_[m1,c,m2][o];return np.r_[V,VN.astype(V.dtype)],np.r_[keep,f1,f2,f3].astype(np.int32),np.r_[A,AN.astype(A.dtype)]
