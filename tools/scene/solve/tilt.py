# is the whole model level? compare heights along each flight with the drone's own height sensor; each flight has its own unknown zero
import numpy as np,sys
from view import *
from align import targets
def tilt(C,names,verbose=True):
    T=targets();ok=[i for i,n in enumerate(names) if n in T];B=np.array([T[names[i]][0] for i in ok]);k=np.array([T[names[i]][1] for i in ok]);P=C[ok];u,c=np.unique(k,return_inverse=True);e=P[:,1]-B[:,1];w=np.ones(len(e))
    for it in range(30):
        x=P[:,0]/1000;z=P[:,2]/1000;W=np.bincount(c,w);mx,mz,me=[np.bincount(c,w*q)/np.maximum(W,1e-9) for q in(x,z,e)];A=np.c_[x-mx[c],z-mz[c]];r=e-me[c];s=np.linalg.lstsq(A*np.sqrt(w)[:,None],r*np.sqrt(w),rcond=None)[0];d=r-A@s;w=1/(1+(d/.4)**2)
    S=np.linalg.inv((A*w[:,None]).T@A)*np.average(d**2,weights=w)
    if verbose:
        print('slope along x %.2f m per km (±%.2f), along z %.2f (±%.2f)'%(s[0],np.sqrt(S[0,0])*4,s[1],np.sqrt(S[1,1])*4))
        for g,f in (('east 2026',lambda q:'k24' not in q[1] and q[0]>100),('west 2026',lambda q:'k24' not in q[1] and q[0]<-400),('middle',lambda q:'k24' not in q[1] and -400<=q[0]<=100),('2024',lambda q:q[1].startswith('24'))):
            m=np.array([f((p[0],a)) for p,a in zip(P,k)]);
            if m.sum()>30: q=np.linalg.lstsq(A[m]*np.sqrt(w[m])[:,None],r[m]*np.sqrt(w[m]),rcond=None)[0];print('  ',g,m.sum(),'x %.2f z %.2f'%tuple(q))
    return s
if __name__=='__main__': V=Views(sys.argv[1]);tilt(V.C,V.names)
