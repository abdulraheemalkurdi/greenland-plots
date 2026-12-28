import numpy as np,sys
from scipy.spatial.transform import Rotation as Ro
from tilt import tilt
d=dict(np.load(sys.argv[1]));names=[str(n) for n in d['names']];Q=np.eye(3)
for it in range(3):
    R,t=d['R'],d['t'];C=-np.einsum('nji,nj->ni',R,t);s=tilt(C,names,it in(0,2));a,b=s/1000
    # rotate so that heights lose the slope a*x + b*z
    G=Ro.from_rotvec([b,0,-a]).as_matrix();
    if abs((C@G.T)[:,1]-(C[:,1]-a*C[:,0]-b*C[:,2])).max()>2: print('check sign',abs((C@G.T)[:,1]-(C[:,1]-a*C[:,0]-b*C[:,2])).max())
    C2=C@G.T;R2=R@G.T;d['R']=R2;d['t']=-np.einsum('nij,nj->ni',R2,C2);d['X']=(d['X']@G.T).astype(np.float32);Q=G@Q
np.savez(sys.argv[2],**d);print('saved',sys.argv[2])
from cov import gnd
X=d['X'];h=X[:,1]-gnd(X[:,0],X[:,2]);k=(abs(X[:,0])<800)&(abs(X[:,2])<300)
for x0 in range(-800,800,200): m=k&(X[:,0]>=x0)&(X[:,0]<x0+200);print(x0,np.percentile(h[m],[10,30,50]).round(2),end=' ')
