# fit the plan's kerbs to the kerbs in the straight-down picture
import numpy as np,cv2,sys
from ortho import kerbs,search
from scipy.optimize import minimize
from scipy.ndimage import gaussian_filter1d
d=np.load('ortho.npz');O,Cn=d['O'],d['C'];box=(-860,860,-420,420);px=.15;K=kerbs(1.);print(len(K),'kerb points')
def mk(p): a,b,tx,tz=p;return lambda x,z:(a*x-b*z+tx,b*x+a*z+tz)
p=np.array([1.,0,0,0])
def prof(p,rng): D,S,ok,n=search(O,Cn,box,px,K,mk(p),rng=rng);S=np.clip(S,-25,45);S[~ok]=0;return D,S,ok,n
# broad search for the shift first
D,S,ok,(nx,nz)=prof(p,9.);print('seen',ok.sum());S1=gaussian_filter1d(S[ok],.5/px,axis=1);g=np.arange(-8,8.01,.25);best=(-9,)
I=lambda A,v:np.take_along_axis(A,np.clip(((v-D[0])/px+.5).astype(int),0,len(D)-1)[:,None],1)[:,0]
for tx in g:
    for tz in g:
        s=I(S1,nx[ok]*tx+nz[ok]*tz).mean()
        if s>best[0]: best=(s,tx,tz)
print('shift',best,'against no shift %.2f'%I(S1,0*nx[ok]).mean());p[2:]+=best[1:]
for rng,sg in ((4.,.6),(3.,.4),(2.,.25),(1.5,.15)):
    D,S,ok,(nx,nz)=prof(p,rng);A=gaussian_filter1d(S[ok],sg/px,axis=1);k=K[ok];a,b=nx[ok],nz[ok]
    def f(q):
        # small change of turn, scale and shift
        dx=q[0]*k[:,0]*1e-3-q[1]*k[:,1]*1e-3+q[2];dz=q[1]*k[:,0]*1e-3+q[0]*k[:,1]*1e-3+q[3];v=a*dx+b*dz;u=np.clip((v-D[0])/px,0,len(D)-1.001);i=u.astype(int);w=u-i;s=np.take_along_axis(A,i[:,None],1)[:,0]*(1-w)+np.take_along_axis(A,i[:,None]+1,1)[:,0]*w;return -s.mean()
    r=minimize(f,np.zeros(4),method='Nelder-Mead',options=dict(xatol=1e-3,fatol=1e-5,maxiter=900,initial_simplex=np.r_[[np.zeros(4)],np.eye(4)*.8]));q=r.x;p=np.array([p[0]+q[0]*1e-3,p[1]+q[1]*1e-3,p[2]+q[2],p[3]+q[3]]);print('range',rng,'step %.2f'%-r.fun,'change',q.round(3),'->',p.round(5))
np.save('reg_p.npy',p);print('scale %.5f turn %.3f deg shift %.2f %.2f'%(np.hypot(p[0],p[1]),np.degrees(np.arctan2(p[1],p[0])),p[2],p[3]))
# what is left, place by place
D,S,ok,(nx,nz)=prof(p,3.);A=gaussian_filter1d(S,.2/px,axis=1);print('left over by area (best local shift, m):')
for x0 in range(-800,800,200):
    r=''
    for z0 in range(-300,300,150):
        m=ok&(K[:,0]>=x0)&(K[:,0]<x0+200)&(K[:,1]>=z0)&(K[:,1]<z0+150)
        if m.sum()<150: r+='      .          ';continue
        b=(-9,)
        for tx in np.arange(-2.4,2.41,.2):
            for tz in np.arange(-2.4,2.41,.2):
                s=I(A[m],nx[m]*tx+nz[m]*tz).mean()
                if s>b[0]: b=(s,tx,tz)
        r+=' %+.1f %+.1f (%.0f>%.0f)'%(b[1],b[2],I(A[m],0*nx[m]).mean(),b[0])
    print(x0,r)
