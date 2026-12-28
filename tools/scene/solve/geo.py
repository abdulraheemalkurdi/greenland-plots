# frames of reference: model metres (x plan right, z plan down, y up = plan level - 60) <-> latitude/longitude
import sys,json,numpy as np
sys.path.insert(0,'/home/claude/next/work')
import os
_c=os.getcwd();os.chdir('/home/claude/next')
from warp import plan2geo
B=json.load(open('data/board.json'));O=json.load(open('data/origin.json'));M=B['M']
os.chdir(_c)
LA0,LO0=O['lat0'],O['lng0'];R=6378137.
mla=111132.95-559.85*np.cos(2*np.radians(LA0))*0+0;  # metres per degree latitude near 31.86 N
mla=111132.954-559.822*np.cos(2*np.radians(LA0))+1.175*np.cos(4*np.radians(LA0));mlo=111412.84*np.cos(np.radians(LA0))-93.5*np.cos(3*np.radians(LA0))
X,Z=np.meshgrid(np.arange(-720,721,60),np.arange(-240,241,60));g=plan2geo(np.c_[X.ravel()/M+B['cx'],Z.ravel()/M+B['cy']])   # east, south (web-mercator-scaled metres of the picture)
P=np.c_[X.ravel(),Z.ravel()];A=np.c_[g[:,0],-g[:,1]]   # east, north
def fit(a,b):                                     # b = s*R*a + t
    ma,mb=a.mean(0),b.mean(0);U,S,Vt=np.linalg.svd((b-mb).T@(a-ma));D=np.diag([1,np.sign(np.linalg.det(U@Vt))]);Rr=U@D@Vt;s=(S*np.diag(D)).sum()/((a-ma)**2).sum();return s,Rr,mb-s*Rr@ma
# plan has x right, z down (left-handed against east/north), so flip z first
s_,R_,t_=fit(np.c_[P[:,0],-P[:,1]],A)
if __name__=='__main__':
    q=(s_*(R_@np.c_[P[:,0],-P[:,1]].T).T+t_)-A;print('scale',s_,'rotation deg',np.degrees(np.arctan2(R_[1,0],R_[0,0])),'t',t_,'rms',np.sqrt((q**2).sum(1).mean()),'mla mlo',mla,mlo)
def en2xz(e,n):
    v=(np.c_[np.ravel(e),np.ravel(n)]-t_)@R_/s_;return v[:,0],-v[:,1]
def ll2xz(la,lo):
    return en2xz((np.asarray(lo)-LO0)*mlo,(np.asarray(la)-LA0)*mla)
