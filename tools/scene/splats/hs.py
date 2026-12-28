# once built: every imagined house as splats. The shapes are the guide houses, the colours come from the imagined pictures,
# and sides that no picture shows get the windows and stones of the sides that are seen
import sys,time
from hs_common import *
rng=np.random.default_rng(11);TX=.0625
G,H=load_h();PC={p:Pic(p) for p in PIDS};FL_=3.35
# ---- which pixels are trees: hulls of the guide trees, a little larger, with their distance
def crown(t,n=1.):
    ty,x,y,z,r,h=t;a=np.linspace(0,2*np.pi,10)[:-1]
    if ty==1: L=[(.28,.62),(.62,.98),(.8,.72),(.96,.30)]
    else: L=[(.03,.45),(.3,.85),(.6,.62),(1.02,.04)]
    return np.concatenate([np.c_[x+np.cos(a)*r*q*n,np.full(9,y+h*v),z+np.sin(a)*r*q*n] for v,q in L])
TR={k:[(ty,x,y-.15,z,r*(.9 if ty==1 else .72),h) for ty,a,s in d['trees'] for (x,y,z,_),(r,h) in zip(a,s)] for k,d in H.items()}
for q in PC.values():
    q.tz=np.full((q.h,q.w),1e9,np.float32)
    for k in q.ids:
        for t in TR.get(k,[]):
            u,v,z=q.proj(crown(t,1.12))
            if (z<8).any() or u.max()<0 or v.max()<0 or u.min()>q.w or v.min()>q.h: continue
            hull=cv2.convexHull(np.c_[u,v].round().astype(np.int32));x0,y0,w,h=cv2.boundingRect(hull);x1,y1=min(q.w,x0+w),min(q.h,y0+h);x0,y0=max(0,x0),max(0,y0)
            if x1<=x0 or y1<=y0: continue
            m=np.zeros((y1-y0,x1-x0),np.uint8);cv2.fillConvexPoly(m,hull-[x0,y0],1);s=q.tz[y0:y1,x0:x1];zz=float(z.mean());s[(m>0)&(s>zz)]=zz
def vis(q,X,n,num,yard=False):                 # is a point seen in a picture?
    u,v,z=q.proj(X);ok=(z>8)&(u>2)&(v>2)&(u<q.w-3)&(v<q.h-3);iu=np.clip(u.round().astype(int),0,q.w-1);iv=np.clip(v.round().astype(int),0,q.h-1);f=((q.p-X)*n).sum(1)/np.linalg.norm(q.p-X,axis=1)
    ok&=(f>.12)&(q.al[iv,iu]>150)&(q.n[iv,iu]==num)&(z<q.z[iv,iu]+(.30 if not yard else .22)+.004*z/np.maximum(f,.12))&(z<q.tz[iv,iu]+.6);return ok,u,v,z,f
# ---- charts: flat pieces of a house
def charts(d):
    out=[];P_,N_,U_,M_=d['P'],d['N'],d['U'],d['M'];I=d['I'];i=0
    while i<len(I):
        t=I[i];o=t.min()
        if i+1<len(I) and I[i+1].min()==o and I[i+1].max()==o+3:
            a,b,c,e=[P_[o+j] for j in range(4)];out.append(dict(o=a,eu=e-a,ev=b-a,m=int(M_[o]),n=N_[o],U0=U_[o],UU=U_[o+3]-U_[o],UV=U_[o+1]-U_[o],poly=None));i+=2
        else:
            p=P_[t];n=N_[t[0]];e1=p[1]-p[0];e1=e1/np.linalg.norm(e1);e2=np.cross(n,e1);q=np.c_[(p-p[0])@e1,(p-p[0])@e2];lo,hi=q.min(0),q.max(0);s=hi-lo;out.append(dict(o=p[0]+e1*lo[0]+e2*lo[1],eu=e1*s[0],ev=e2*s[1],m=int(M_[t[0]]),n=n,U0=np.zeros(2),UU=np.zeros(2),UV=np.zeros(2),poly=(q-lo)/s));i+=1
    if d['F']:
        f=d['F']
        for t0,t1 in zip(f['I'][::2],f['I'][1::2]):
            o=min(t0.min(),t1.min());a,b,c,e=[f['P'][o+j] for j in range(4)];out.append(dict(o=a,eu=e-a,ev=b-a,m=30,n=f['N'][o],U0=np.zeros(2),UU=np.zeros(2),UV=np.zeros(2),poly=None))
    for c in out: c['w'],c['h']=np.linalg.norm(c['eu']),np.linalg.norm(c['ev'])
    return [c for c in out if c['w']>.03 and c['h']>.03]
def grid(c,tx):
    nu=max(1,int(round(c['w']/tx)));nv=max(1,int(round(c['h']/tx)));u,v=np.meshgrid((np.arange(nu)+.5)/nu,(np.arange(nv)+.5)/nv);return nu,nv,u.ravel(),v.ravel()
def inpoly(p,u,v):
    a,b,c=p;s=lambda p,q:(u-q[0])*(p[1]-q[1])-(p[0]-q[0])*(v-q[1]);x,y,z=s(a,b),s(b,c),s(c,a);return ~(((x<0)|(y<0)|(z<0))&((x>0)|(y>0)|(z>0)))
def smp(q,u,v,z,n_px):                            # colour with the right amount of smoothing
    k=n_px/q.res(np.median(z));l=0
    while k>1.7 and l<4: k/=2;l+=1
    if not hasattr(q,'py'): q.py=[q.im]
    while len(q.py)<=l: q.py.append(cv2.pyrDown(q.py[-1]))
    s=2**l;return bil(q.py[l],(u+.5)/s-.5,(v+.5)/s-.5).astype(np.float32)
def yard(d):                                        # what the ground of a plot is made of: 0 lawn 1 paving 2 bed 3 pool
    f,h=d['fr'],d['h'];x0,z0=d['ring'].min(0);x1,z1=d['ring'].max(0);nu,nv=int((x1-x0)/.08)+1,int((z1-z0)/.08)+1;x,z=np.meshgrid(x0+(np.arange(nu)+.5)*.08,z0+(np.arange(nv)+.5)*.08);X=x-f['o'][0];Z=z-f['o'][1];p=X*f['ux']+Z*f['uz'];r=X*f['vx']+Z*f['vz'];bx=lambda a,b,c,e:np.hypot(np.maximum(abs(a)-c,0),np.maximum(abs(b)-e,0))+np.minimum(np.maximum(abs(a)-c,abs(b)-e),0)
    q=bx(p-h['cu'],r-h['cv'],h['w']/2,h['d']/2);t=np.zeros((nv,nu),np.uint8);dr=d['dr'];pa=(q<2.)|(bx(p-dr[0],r-dr[2]*.5,dr[1],dr[2]*.5+.6)<0)|(bx(p-h['cu'],r-h['cv']*.5,.85,h['cv']*.5+.6)<0);t[(abs(q-2.35)<.32)&~pa]=2;t[pa]=1
    if d['pool']: g=d['pool'];s=bx(p-g['u'],r-g['v'],*g['r']);t[s<1.5]=1;t[s<0]=3
    m=np.zeros((nv,nu),np.uint8);cv2.fillPoly(m,[(((d['ring']-[x0,z0])/.08)*16).round().astype(np.int32)],1,shift=4);m[q<.12]=0;return dict(x=x,z=z,t=t,m=m>0,nu=nu,nv=nv)
# ---- first pass: every chart takes its colours from the picture that shows it best
t0=time.time();HS={}
for k,d in H.items():
    C=charts(d);cand=[q for q in PC.values() if k in q.ids];S=np.zeros((len(C),len(cand)));
    for j,c in enumerate(C):
        nu,nv,u,v=grid(c,max(.4,min(c['w'],c['h'])/2.));X=c['o']+u[:,None]*c['eu']+v[:,None]*c['ev'];kp=inpoly(c['poly'],u,v) if c['poly'] is not None else np.ones(len(u),bool);X=X[kp]
        for i,q in enumerate(cand):
            if len(X)==0: continue
            ok,_,_,z,f=vis(q,X,c['n'],q.ids.index(k)+1);S[j,i]=(ok*np.clip(.07/q.res(z),.12,1.3)**.8*np.clip(f,0,1)**.5).mean()
    area=np.array([c['w']*c['h']*(1 if c['m'] in(0,8) else .3) for c in C]);mn=int((S*area[:,None]).sum(0).argmax()) if len(cand) else 0
    if len(cand): S[:,mn]*=1.3
    for j,c in enumerate(C):
        nu,nv,u,v=grid(c,TX);c['nu'],c['nv']=nu,nv;X=c['o']+u[:,None]*c['eu']+v[:,None]*c['ev'];c['in']=(inpoly(c['poly'],u,v) if c['poly'] is not None else np.ones(len(u),bool)).reshape(nv,nu);c['t']=np.zeros((nv,nu,3),np.float32);c['ok']=np.zeros((nv,nu),bool);c['src']=-1
        i=S[j].argmax() if len(cand) else 0
        if len(cand) and S[j,i]>.02:
            q=cand[i];ok,uu,vv,z,f=vis(q,X,c['n'],q.ids.index(k)+1);
            if ok.any(): c['t']=smp(q,uu,vv,z,TX).reshape(nv,nu,3);c['ok']=ok.reshape(nv,nu);c['src']=q.pid;c['rs']=q.res(np.median(z[ok]))/max(.12,float(np.median(f[ok])))**.5
            # leaves in front of a wall are not part of it
            if c['m'] in(0,8,2,1): a=c['t'];gr=(a[:,:,1]>a[:,:,2]*1.0+1)&(a[:,:,1]>a[:,:,0]*1.12);gr=cv2.morphologyEx(gr.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)));c['ok']&=cv2.dilate(gr,np.ones((5,5)))==0
    Y=yard(d);y=gnd(G,Y['x'],Y['z']);X=np.c_[Y['x'].ravel(),y.ravel()+.02,Y['z'].ravel()];b=None
    for q in cand:
        s_=np.flatnonzero(Y['m'].ravel())[::97];ok,_,_,z,f=vis(q,X[s_],np.tile([0,1.,0],(len(s_),1)),q.ids.index(k)+1,True);s=(ok*np.clip(.07/q.res(z),.12,1.3)**.6).mean()*(1.3 if q is cand[mn] else 1)
        if b is None or s>b[0]: b=(s,q)
    Y['c']=np.zeros((Y['nv'],Y['nu'],3),np.float32);Y['ok']=np.zeros((Y['nv'],Y['nu']),bool);Y['y']=y
    if b and b[0]>.01: q=b[1];ok,uu,vv,z,f=vis(q,X,np.tile([0,1.,0],(len(X),1)),q.ids.index(k)+1,True);Y['c']=smp(q,uu,vv,z,.08).reshape(Y['nv'],Y['nu'],3);Y['ok']=ok.reshape(Y['nv'],Y['nu'])&Y['m'];Y['src']=q.pid
    HS[k]=dict(C=C,Y=Y,main=cand[mn].pid if cand else None,seen=sum(c['ok'].sum()*c['w']*c['h']/c['ok'].size for c in C if c['m']==0)/max(1,sum(c['w']*c['h'] for c in C if c['m']==0)),ny=Y['ok'].sum()/max(1,Y['m'].sum()))
print('%.0fs'%(time.time()-t0));print({k:(v['main'],round(v['seen'],2),round(v['ny'],2)) for k,v in HS.items()});pickle.dump(HS,open('/home/claude/gs/hs1.pkl','wb'))
