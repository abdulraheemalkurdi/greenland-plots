# surface in blocks -> one joined surface -> four levels of detail
import numpy as np,os,sys,time,pickle
from concurrent.futures import ThreadPoolExecutor
from build import *
import mesh as M
import ctypes
_DN=ctypes.CDLL('/home/claude/real/c/denoise.so')
def flat(A,F,k,n1=30,n2=22,T=.36,lim=.5):
    A=np.ascontiguousarray(A,np.float32).copy();F=np.ascontiguousarray(F,np.int32);q=np.ascontiguousarray(k,np.uint8);p=lambda a:a.ctypes.data_as(ctypes.c_void_p);_DN.denoise(p(A),len(A),p(F),len(F),p(q),n1,n2,ctypes.c_float(T),ctypes.c_float(lim));return A
def blocks(V,refs,D,area,tmp='blk',faces=90000,err=.045,only=None):
    os.makedirs(tmp,exist_ok=True);L=[(bx,bz) for bx in np.arange(area[0],area[1],BL) for bz in np.arange(area[2],area[3],BL)];t=time.time()
    if only: L=[b for b in L if b in only]
    def one(b):
        f=tmp+'/s%d_%d.npz'%b
        if os.path.exists(f): return
        s=slice(max(0,int(b[1]-D['z0'])),int(b[1]-D['z0']+BL)),slice(max(0,int(b[0]-D['x0'])),int(b[0]-D['x0']+BL))
        if (D['n'][s]>0).sum()<150: return
        r=block(V,refs,D,b[0],b[1],tmp)
        if r is None: return
        A,F,nl,ny=r;n0=len(F);A,F=M.drop_small(A,F,5.);e=.45;k=(A[:,0]<b[0]+e)|(A[:,0]>b[0]+BL-e)|(A[:,2]<b[1]+e)|(A[:,2]>b[1]+BL-e);A=flat(A,F,k);S,G=M.simp(A,F,faces,err,lock=True);np.savez(f,V=S,F=G);print(b,'%d pictures, height %d, %d -> %d'%(nl,ny,n0,len(G)),'%.0fs'%(time.time()-t),flush=True)
    with ThreadPoolExecutor(2) as ex: list(ex.map(one,L))
def join(area,tmp='blk'):
    Vs,Fs,n=[],[],0
    for bx in np.arange(area[0],area[1],BL):
        for bz in np.arange(area[2],area[3],BL):
            f=tmp+'/s%d_%d.npz'%(bx,bz)
            if os.path.exists(f): d=np.load(f);Vs.append(d['V']);Fs.append(d['F']+n);n+=len(d['V'])
    A=np.concatenate(Vs);F=np.concatenate(Fs);k=np.round(A/.02).astype(np.int64);key=(k[:,0]+100000)+(k[:,1]+10000)*400000+(k[:,2]+100000)*400000*40000;_,ix,inv=np.unique(key,return_index=True,return_inverse=True);F=inv.reshape(-1)[F];A=A[ix];F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])].astype(np.int32);print('joined',n,'->',len(A),'points',len(F),'faces');return M.compact(A,F)
def visible(V,ids,A,F,zb='zb'):
    # drop faces no camera saw, unless they are the top surface (they close gaps when seen from above)
    from tiles import L,P as PP
    vg=np.ascontiguousarray(A,np.float32);f=np.ascontiguousarray(F,np.int32);S=[np.zeros(len(f),np.uint8) for _ in range(2)];t=time.time()
    def one(q):
        for i in ids[q::2]: z=np.load(zb+'/%d.npy'%i);L.seen(PP(vg),PP(f),len(f),PP(V.rec(i)),W,H,PP(z),PP(S[q]))
    with ThreadPoolExecutor(2) as ex: list(ex.map(one,(0,1)))
    s=S[0].astype(int)+S[1];c=vg[f].mean(1);g=.4;x0,z0=c[:,0].min(),c[:,2].min();i=((c[:,0]-x0)/g).astype(int);j=((c[:,2]-z0)/g).astype(int);nx=i.max()+1;T=np.full((j.max()+1)*nx,-1e9,np.float32);np.maximum.at(T,j*nx+i,c[:,1]);T=ndi.maximum_filter(T.reshape(-1,nx),3).ravel();top=c[:,1]>T[j*nx+i]-.7;k=(s>0)|top
    from tiles import adj
    x,y=adj(F,len(A))
    for _ in range(3): q=np.bincount(x,k[y],len(F))+np.bincount(y,k[x],len(F));k=(k|(q>=2))&(q>0)
    print('seen %.3f, top %.3f, kept %.3f'%((s>0).mean(),top.mean(),k.mean()),'%.0fs'%(time.time()-t));return M.compact(A,F[k])
