# fit by the streets as areas: grey, smooth, low ground in the picture against the plan's asphalt, window by window
import numpy as np,cv2,pickle
from scipy import ndimage as ndi
d=np.load('ortho.npz');O,Cn=d['O'],d['C'];D=pickle.load(open('ground.pkl','rb'));px=.3;sz=(O.shape[1]//2,O.shape[0]//2);O2=cv2.resize(O,sz,interpolation=cv2.INTER_AREA);C2=cv2.resize(Cn,sz,interpolation=cv2.INTER_AREA);B=cv2.GaussianBlur(O2,(0,0),.45/px).astype(np.float32);ch=B.max(2)-B.min(2);lum=B@np.float32([.114,.587,.299]);g=cv2.cvtColor(O2,cv2.COLOR_BGR2GRAY).astype(np.float32);tex=np.sqrt(np.maximum(cv2.GaussianBlur(g*g,(0,0),1.2/px)-cv2.GaussianBlur(g,(0,0),1.2/px)**2,0))
h=np.where(np.isfinite(D['top']),D['top']-D['g'],0);h=cv2.resize(h.astype(np.float32),sz,interpolation=cv2.INTER_LINEAR)
# colour casts differ between the two years: judge greyness against the local streets
Rl=np.clip((46-ch)/30,0,1)*np.clip((lum-105)/45,0,1)*np.clip((26-tex)/16,0,1);W=((C2>0)&(h<1.3)).astype(np.float32)
R=pickle.load(open('/home/claude/next/work/regions.pkl','rb'))
def ras(G,p):
    a,b,tx,tz=p;m=np.zeros((sz[1],sz[0]),np.uint8)
    for q in (G.geoms if hasattr(G,'geoms') else [G]):
        f=lambda r:np.int32(np.c_[(a*(k:=np.array(r.coords)[:,:2])[:,0]-b*k[:,1]+tx+860)/px*8,(b*k[:,0]+a*k[:,1]+tz+420)/px*8]);cv2.fillPoly(m,[f(q.exterior)],255,cv2.LINE_AA,3)
        for r in q.interiors: cv2.fillPoly(m,[f(r)],0,cv2.LINE_AA,3)
    return m.astype(np.float32)/255
def fields(p,win,rng=4.,step=100.):
    M=ras(R['asph'],p);near=cv2.dilate(M,np.ones((int(9/px),)*2,np.uint8));Z=M-near*(1-M)*(M.sum()/max(1,(near*(1-M)).sum()));n=int(rng/px);out=[]
    for zc in np.arange(-300,301,step):
        for xc in np.arange(-780,781,step):
            y0,y1=int((zc-win/2+420)/px),int((zc+win/2+420)/px);x0,x1=int((xc-win/2+860)/px),int((xc+win/2+860)/px)
            if y0-n<0 or x0-n<0 or y1+n>=sz[1] or x1+n>=sz[0]: continue
            z=Z[y0:y1,x0:x1];w0=(abs(z)>0)
            if w0.mean()<.12: continue
            r=Rl[y0-n:y1+n,x0-n:x1+n];w=W[y0-n:y1+n,x0-n:x1+n]
            if w[n:-n,n:-n][w0].mean()<.6: continue
            pos,neg=np.maximum(z,0),np.maximum(-z,0);cc=lambda a,b:cv2.matchTemplate(a,b.astype(np.float32),cv2.TM_CCORR);A=cc(r*w,pos)/np.maximum(cc(w,pos),1)-cc(r*w,neg)/np.maximum(cc(w,neg),1);j,i=np.unravel_index(A.argmax(),A.shape)
            if 0<i<A.shape[1]-1 and 0<j<A.shape[0]-1:
                di=(A[j,i+1]-A[j,i-1])/2/max(1e-6,2*A[j,i]-A[j,i+1]-A[j,i-1]);dj=(A[j+1,i]-A[j-1,i])/2/max(1e-6,2*A[j,i]-A[j+1,i]-A[j-1,i])
                # how sharply the fit falls off to either side
                c=min(A[j,i]-A[j,max(0,i-7)],A[j,i]-A[j,min(A.shape[1]-1,i+7)]),min(A[j,i]-A[max(0,j-7),i],A[j,i]-A[min(A.shape[0]-1,j+7),i]);out.append((xc,zc,(i+di-n)*px,(j+dj-n)*px,A[j,i],c[0],c[1],A[n,n]))
    return np.array(out)
if __name__=='__main__':
    p=np.array([1.,0,0,0])
    for win,rng in ((260,6.),(220,4.),(200,3.)):
        f=fields(p,win,rng,65.);w=np.clip(f[:,4]-.10,0,.4)*np.minimum(f[:,5],f[:,6]).clip(0,.15);k=w>0
        x,z=f[:,0],f[:,1]
        # small change of the plan->picture transform that moves each window by what was found
        A=np.r_[np.c_[x,-z,np.ones_like(x),0*x],np.c_[z,x,0*x,np.ones_like(x)]];y=np.r_[f[:,2],f[:,3]];ww=np.r_[w,w];v=ww.copy()
        for _ in range(20): q=np.linalg.lstsq(A*np.sqrt(v)[:,None],y*np.sqrt(v),rcond=None)[0];r=y-A@q;v=ww/(1+(r/.6)**2)
        p=np.array([p[0]+q[0],p[1]+q[1],p[2]+q[2],p[3]+q[3]]);n=len(x);rr=np.hypot(r[:n],r[n:]);print(win,len(f),'windows; now match %.3f best %.3f'%(np.average(f[:,7],weights=w),np.average(f[:,4],weights=w)),'left median %.2f m, 85%% %.2f'%(np.median(rr[k]),np.percentile(rr[k],85)),p.round(5))
    np.save('reg_p.npy',p);f=fields(p,170,3.,65.);np.save('reg_f.npy',f)
    print('scale %.5f turn %.3f deg shift %.2f %.2f'%(np.hypot(p[0],p[1]),np.degrees(np.arctan2(p[1],p[0])),p[2],p[3]));print('local: x z | dx dz | match, sharpness')
    for q in f:
        if q[4]>.12: print('%5.0f %5.0f | %+.1f %+.1f | %.2f %.2f %.2f'%(q[0],q[1],q[2],q[3],q[4],q[5],q[6]),end='   ' if (int(q[0])//65)%3 else '\n')
