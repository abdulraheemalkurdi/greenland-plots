# distance of every pixel in the chosen pictures: choose pictures, their helpers, the search range, then run
import numpy as np,cv2,os,sys,struct,subprocess,json,time
from concurrent.futures import ThreadPoolExecutor
from scipy import ndimage as ndi
from view import *
D=128
def pairs_from_points(V,obs_im,obs_pt,X):
    # shared points, their viewing angles and scale, for every two pictures
    o=np.argsort(obs_pt,kind='stable');im,pt=obs_im[o],obs_pt[o];s=np.r_[0,np.flatnonzero(np.diff(pt))+1,len(pt)];n=V.n;cnt=np.zeros((n,n),np.float32);C=V.C
    for a,b in zip(s[:-1],s[1:]):
        k=im[a:b]
        if len(k)<2 or len(k)>60: continue
        d=C[k]-X[pt[a]];l=np.linalg.norm(d,axis=1);d/=l[:,None];c=np.degrees(np.arccos(np.clip(d@d.T,-1,1)));q=l[:,None]/l[None];q=np.minimum(q,1/q);w=np.where(c<11,np.exp(-((c-11)/4.5)**2),np.exp(-((c-11)/11)**2))*np.clip((q-.45)/.35,0,1);cnt[np.ix_(k,k)]+=w
    np.fill_diagonal(cnt,0);return cnt
def helpers(V,cnt,i,N=8,ok=None,year=True):
    s=cnt[i].copy()
    if ok is not None: s[~ok]=0
    if year: s[(V.kind==2)!=(V.kind[i]==2)]*=.15           # light and season differ between the two years
    out=[]
    for _ in range(N):
        j=int(s.argmax())
        if s[j]<4: break
        out.append(j);d=np.linalg.norm(V.C-V.C[j],axis=1);s*=1-.75*np.exp(-(d/5.)**2);s[j]=0
    return out
def window(V,i,gr,up=14.,dn=5.,far=330.):
    # nearest and farthest distance to look at, for each pixel of a small picture, from rough ground heights
    k=V.pin(i);u,v=np.meshgrid((np.arange(W//8)+.5)*8-.5,(np.arange(H//8)+.5)*8-.5);d=np.stack([(u-k[2])/k[0],(v-k[3])/k[1],np.ones_like(u)],-1)@V.R[i];C=V.C[i]
    s=1/np.linspace(1/6.,1/far,170)[:,None,None];P=C+d[None]*s[...,None];g=gr(P[...,0],P[...,2]);h=P[...,1]-g
    def hit(o): a=h<o;f=a.any(0);k=a.argmax(0);return np.where(f,s[:,0,0][k],far)
    zn=hit(up);zf=hit(-dn);zn=np.minimum(ndi.minimum_filter(zn,3),zf*.98);zf=ndi.maximum_filter(zf,3);return zn,zf
def job(V,i,nb,gr,dst):
    if os.path.exists(dst+'.d'): return i,0
    t=time.time();zn,zf=window(V,i,gr);k=V.pin(i);C=V.C[i];mid=np.median(zf);f=k[0]
    ps=[]
    for j in nb:                                 # pixels moved per unit of inverse distance
        a=[]
        for q in (.5*W,.5*H),(.25*W,.6*H),(.75*W,.6*H):
            ray=np.array([(q[0]-k[2])/f,(q[1]-k[3])/f,1.])@V.R[i];z=mid;w=1/z;e=w*.01;p=[V.proj(j,C+ray/(w+s*e)) for s in(0,1)];a.append(np.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])/e)
        ps.append(np.median(a))
    st=.8/np.median(ps);need=np.percentile(1/zn-1/zf,96)/(D-3);dw=np.clip(need,st,st*2.6);w0=1/zf-1.5*dw;w0=ndi.gaussian_filter(w0,1.);tmp=dst+'.r';open(tmp,'wb').write(struct.pack('2f',dw,0)+w0.astype(np.float32).tobytes());np.array([V.rec(i)]+[V.rec(j) for j in nb]).tofile(dst+'.k')
    r=subprocess.run(['c/mvs',str(W),str(H),str(D),str(len(nb)),'g/%d.g'%i]+['g/%d.g'%j for j in nb]+[dst+'.k',tmp,dst],capture_output=True,text=True);os.remove(tmp);os.remove(dst+'.k')
    if r.returncode: print(i,r.stderr,flush=True)
    return i,time.time()-t
def run(V,refs,cnt,gr,ok=None,out='d'):
    os.makedirs('g',exist_ok=True);os.makedirs(out,exist_ok=True);nb={i:helpers(V,cnt,i,ok=ok) for i in refs};need=sorted({j for i in refs for j in [i]+nb[i]})
    def g(i):
        if not os.path.exists('g/%d.g'%i): V.flat(i).tofile('g/%d.g'%i)
    cv2.setNumThreads(1)
    with ThreadPoolExecutor(2) as ex: list(ex.map(g,need))
    t=time.time();n=0
    with ThreadPoolExecutor(2) as ex:
        for i,s in ex.map(lambda i:job(V,i,nb[i],gr,out+'/%d'%i) if len(nb[i])>=2 else (i,-1),refs):
            n+=1
            if n%25==0: print(n,'/',len(refs),'%.0fs'%(time.time()-t),flush=True)
    return nb
def check(V,refs,cnt,out='d'):
    have=[i for i in refs if os.path.exists(out+'/%d.d'%i)];ok=np.zeros(V.n,bool);ok[have]=True
    def c(i):
        nb=helpers(V,cnt+0,i,8,ok)
        if len(nb)<2: return
        np.array([V.rec(i)]+[V.rec(j) for j in nb]).tofile(out+'/%d.k'%i);r=subprocess.run(['c/cons',str(W),str(H),str(len(nb)),out+'/%d.d'%i,out+'/%d.c'%i]+[out+'/%d.d'%j for j in nb]+[out+'/%d.k'%i,out+'/%d.z'%i],capture_output=True,text=True);os.remove(out+'/%d.k'%i)
        if r.returncode: print(i,r.stderr)
    with ThreadPoolExecutor(2) as ex: list(ex.map(c,have))
def pretty(d,lo=None,hi=None):
    m=d>0;lo=np.percentile(d[m],2) if lo is None else lo;hi=np.percentile(d[m],98) if hi is None else hi;p=cv2.applyColorMap((np.clip((d-lo)/(hi-lo),0,1)*255).astype(np.uint8),cv2.COLORMAP_TURBO);p[~m]=0;return p
