import numpy as np,json
from geo import *
from cov import T
from cov2 import base,az2dir
out={};tot=0
for k in T.files:
    a=T[k];x,z=ll2xz(a[:,1],a[:,2]);keep=[];last=None
    # GPS steps are coarse in time, smooth them
    ker=np.ones(13)/13;xs=np.convolve(np.pad(x,6,'edge'),ker,'valid');zs=np.convolve(np.pad(z,6,'edge'),ker,'valid')
    for i in range(0,len(a)):
        if a[i,12]>24.05 or a[i,5]>-9.5: continue
        if last is None: keep.append(i);last=i;continue
        d=np.hypot(xs[i]-xs[last],zs[i]-zs[last]);dh=abs(a[i,4]-a[last,4]);dy=abs((a[i,7]-a[last,7]+180)%360-180)*np.cos(np.radians(a[i,5]));dp=abs(a[i,5]-a[last,5]);h=max(25,a[i,4])
        if np.hypot(d,dh)>.062*h or np.hypot(dy,dp)>5.5 and (i-last)>=5: keep.append(i);last=i
    out[k]=keep;tot+=len(keep);print(k[9:],len(a),len(keep),end=' | ')
print('\ntotal',tot);json.dump(out,open('sel.json','w'))
