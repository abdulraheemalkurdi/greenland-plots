import numpy as np,json,cv2
from geo import *
G=np.load('/home/claude/next/data/ground5.npy')-60;FAR=np.load('/home/claude/next/data/far20.npy')
from scipy import ndimage as ndi
gnd=lambda x,z:ndi.map_coordinates(G,[(np.atleast_1d(z)+320)/5,(np.atleast_1d(x)+820)/5],order=1,mode='nearest')
T=np.load('tel.npz');FL=[('A',0,'20260509135','202605091403'),]
rows=[]
for k in T.files:
    a=T[k];x,z=ll2xz(a[:,1],a[:,2]);b=a[0,3]-a[0,4];i=np.argmin(a[:,4]);rows.append((k,b,a[i,4],x[i],z[i],gnd(x[i],z[i])[0]))
if __name__=="__main__":
  for r in rows: print(r[0][9:],'abs-rel %.1f'%r[1],'lowest rel %.1f at x %.0f z %.0f ground y %.1f'%r[2:], 'bias %.1f'%(r[1]-r[5]) if r[2]<16 else '')
