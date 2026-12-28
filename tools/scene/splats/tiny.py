# a very light set of the whole land for phones, made from the finished scene (same reading as export3.py)
import sys,time,pickle,numpy as np
from pack import *
from pr import merge
from cmap import E_of,apply
from hs_common import load_h
from scipy.spatial import cKDTree
t0=time.time();CM=np.load('cmap.npy');G,H=load_h();KS=('p','s','q','c','o','sp');f32=lambda d:{k:np.asarray(d[k],np.float32) for k in KS};cat=lambda *L:{k:np.concatenate([l[k] for l in L]) for k in KS}
def plain(c):
    m=np.minimum(c[:,0],c[:,2]);k=c[:,1]<m;c=c.copy();c[k,1]+=.8*(m-c[:,1])[k];return c
A=plan(np.load('run2/ck.npy'),E_of('run2/ck.npy'));A['c']=plain(apply(CM,A['c']));A=f32(A);near=A['sp']<3.1;F=sel(A,~near);A=sel(A,near)
bk=f32(pickle.load(open('back.pkl','rb')));bk['c']=plain(bk['c']);bn=bk['sp']<4.5;U=sel(bk,bn);F=cat(F,sel(bk,~bn))
ce=np.array([H[k]['ring'].mean(0) for k in H]);dk=cKDTree(ce).query(A['p'][:,[0,2]],workers=2)[0]<75;ext=(A['sp']>1.5)&~dk
print('near',len(A['p']),'project',dk.sum(),'ext',ext.sum(),'country',len(F['p']),'under',len(U['p']),'%.0fs'%(time.time()-t0),flush=True)
np.savez('/tmp/sets.npz',**{'A_'+k:A[k] for k in KS},**{'F_'+k:F[k] for k in KS},**{'U_'+k:U[k] for k in KS},dk=dk,ext=ext)
print('saved %.0fs'%(time.time()-t0),np.percentile(F['sp'],[1,10,50,90,99]).round(1),np.percentile(np.exp(F['s'][:,0]),[1,10,50,90,99]).round(1),np.percentile(np.exp(U['s'][:,0]),[1,50,99]).round(1))
