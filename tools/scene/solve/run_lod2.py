# joined surface -> clean -> what cameras see -> four levels of detail
import pickle,numpy as np,time,sys,os,cv2
from scipy import ndimage as ndi
from view import *
from run_mesh import *
from maketiles import Reg,depths
import mesh as M
t=time.time();log=lambda *a:print(*a,'%.0fs'%(time.time()-t),flush=True)
D=pickle.load(open('ground.pkl','rb'));V=Views('cams.npz');A,A26,A24=pickle.load(open('used.pkl','rb'));area=(-900,900,-500,500);T=Reg()
# where the model is trustworthy: measured places without small islands; the rim fades out
m=(D['n']>=12).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17)));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13)));l,n=ndi.label(m);s=ndi.sum(m,l,range(1,n+1));m=ndi.binary_fill_holes(l==1+int(np.argmax(s)));dist=ndi.distance_transform_edt(np.pad(m,1))[1:-1,1:-1]*D['cell'];np.save('dist.npy',dist.astype(np.float32));log('area kept %.1f hectares'%(m.sum()/1e4))
at=lambda X,Z:ndi.map_coordinates(dist,[(Z-D['z0'])/D['cell']-.5,(X-D['x0'])/D['cell']-.5],order=1,mode='constant')
P0,F=join(area,'blk2');log('joined');a=at(P0[:,0],P0[:,2]);k=(a[F]>.2).any(1);P0,F=M.compact(P0,F[k]);log('inside',len(F));P0,F=M.simp(P0,F,int(sys.argv[1]) if len(sys.argv)>1 else 6000000,.35);log('first',len(F))
P0,F=M.drop_small(P0,F,7.);log('without crumbs',len(F))
# faces that most pictures look straight through are mistakes of a few close pictures: out
import ctypes
from concurrent.futures import ThreadPoolExecutor
from tiles import adj
LV=ctypes.CDLL('/home/claude/real/c/vote.so');pp=lambda a:a.ctypes.data_as(ctypes.c_void_p);C=np.ascontiguousarray(P0[F].mean(1),np.float32);S=[np.zeros(len(F),np.uint8) for _ in range(2)];U=[np.zeros(len(F),np.uint8) for _ in range(2)]
def vt(q):
    for i in A[q::2]:
        f='d/%d.z'%i
        if os.path.exists(f): d=np.fromfile(f,np.float32);LV.vote(pp(C),len(C),pp(V.rec(i)),W,H,pp(d),pp(S[q]),pp(U[q]),ctypes.c_float(230.))
with ThreadPoolExecutor(2) as ex: list(ex.map(vt,(0,1)))
sp=S[0].astype(int)+S[1];th=U[0].astype(int)+U[1];bad=(th>=4)&(th>2.2*sp);x,y=adj(F,len(P0));log('looked through: %.4f of faces, never measured %.4f'%(bad.mean(),((sp==0)&(th==0)).mean()));k=~bad
for _ in range(4): q=np.bincount(x,k[y],len(F))+np.bincount(y,k[x],len(F));k=np.where(bad,k&(q>=3),k&(q>=1))|((q>=2)&~bad)
P0,F=M.compact(P0,F[k]);P0,F=M.drop_small(P0,F,12.);log('agreed',len(F));from islands import sheets
C=np.ascontiguousarray(P0[F].mean(1),np.float32);S=[np.zeros(len(F),np.uint8) for _ in range(2)];U=[np.zeros(len(F),np.uint8) for _ in range(2)];FAR=115.
def vt(q):
    for i in A[q::2]:
        f='d/%d.z'%i
        if os.path.exists(f): d=np.fromfile(f,np.float32);LV.vote(pp(C),len(C),pp(V.rec(i)),W,H,pp(d),pp(S[q]),pp(U[q]),ctypes.c_float(FAR))
with ThreadPoolExecutor(2) as ex: list(ex.map(vt,(0,1)))
nr=S[0].astype(int)+S[1];b=sheets(P0,F,D,nr);P0,F=M.compact(P0,F[~b]);P0,F=M.drop_small(P0,F,12.);log('without sheets',len(F));
# thin footage of 2026: a clean relief instead of ragged walls
from relief import zone,relief
C=np.ascontiguousarray(P0[F].mean(1),np.float32);S=[np.zeros(len(F),np.uint8) for _ in range(2)];U=[np.zeros(len(F),np.uint8) for _ in range(2)];FAR=150.;A0=A;A=[i for i in A0 if V.kind[i]<2]
with ThreadPoolExecutor(2) as ex: list(ex.map(vt,(0,1)))
A=A0;q,a_=zone(P0,F,D,S[0].astype(int)+S[1]);Z=(q<2.6)&(a_>.6);Z=ndi.binary_closing(np.pad(Z,6),iterations=4)[6:-6,6:-6]&(a_>.25);l_,n_=ndi.label(Z);sz=ndi.sum(Z,l_,range(1,n_+1));Z=np.isin(l_,1+np.flatnonzero(sz>40));np.save('weak.npy',Z);log('thin footage %.1f hectares'%(Z.sum()*16/1e4));P0,F=relief(P0,F,D,Z,4.);log('with relief',len(F))
if os.environ.get('STOP'): np.savez('/tmp/rel.npz',P=P0,F=F);sys.exit()
ids=[i for i in range(V.n) if V.kind[i]<2 or i in set(A24)];np.save('ids.npy',ids);os.system('rm -rf zb');depths(V,ids,P0,F);log('depths');
L=[]
for tgt,e in ((4300000,.5),(1500000,.8),(430000,1.6),(130000,3.5)):
    P0,F=M.simp(P0,F,tgt,e,prune=tgt<1e6);S=M.smooth(P0,F,6,lam=.6,mu=0.);N=M.normals(S,F);a=at(P0[:,0],P0[:,2]);al=np.clip((a-.5)/11,0,1);al=al*al*(3-2*al);Q=T.plan(P0).astype(np.float32);c,z=T.a/T.k,T.b/T.k;Np=N@np.array([[c,0,-z],[0,1,0],[z,0,c]],np.float32);L.append((Q,F,np.c_[al,Np].astype(np.float32)));log('level',len(F))
L=L[::-1];pickle.dump(L,open('lod_b.pkl','wb'));log('saved')
