# how near the view may come, for every place and direction, before the scene has less detail than the screen
import numpy as np,sys,os,json,base64
sys.path.insert(0,'/home/claude/gs')
from data import *                                  # V, IDS, USE
from pack import T
from hs_common import load_h,gnd
G,_=load_h();CS=36.;x=np.arange(-846,847,CS);z=np.arange(-342,343,CS);X,Z=np.meshgrid(x,z);P=np.c_[X.ravel(),gnd(G,X.ravel(),Z.ravel())+2.5,Z.ravel()];n=len(P);NA=24
# plan metres -> frame of the pictures
Q=T.pic(P);C=T.plan(V.C.astype(float))
os.chdir('/home/claude/real');rows=[]
for i in IDS:
    i=int(i);u,v,w=V.proj(i,Q);ok=(w>8)&(u>12)&(v>12)&(u<947)&(v<531);a=np.flatnonzero(ok)
    if not len(a): continue
    zb=np.load('zb/%d.npy'%i,mmap_mode='r');uu,vv=u[a].round().astype(int),v[a].round().astype(int);d=np.asarray(zb)[vv,uu];see=(d<=0)&(w[a]>250)|(d>w[a]*.94-4);a=a[see];w_=w[a];big=2. if V.kind[i]==1 else 1.;f=V.pin(i,1920,1088)[0]*big;D=C[i]-P[a];L=np.linalg.norm(D,axis=1);rows.append(np.c_[a,D/L[:,None],f*T.k/np.maximum(w_,1),np.full(len(a),V.kind[i])])
R=np.concatenate(rows);print('looks',len(R),'cells',n);np.savez('/tmp/looks.npz',R=R,x=x,z=z)

