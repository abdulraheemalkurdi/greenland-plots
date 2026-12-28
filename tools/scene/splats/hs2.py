# second pass: what no picture shows is taken from the sides that are seen, then everything becomes splats
import sys,time
from hs_common import *
G,H=load_h();FL_=3.35;rng=np.random.default_rng(11)
HS=pickle.load(open('hs1.pkl','rb'));TR=None
lum=lambda t:t@np.array([.114,.587,.299],np.float32)
def noise(h,w,s,a): n=cv2.GaussianBlur(rng.normal(size=(h,w)).astype(np.float32),(0,0),s);return n/max(1e-6,n.std())*a
# the plain stone of a house: the bright half of its walls
for k,o in HS.items():
    v=[c['t'][c['ok']] for c in o['C'] if c['m']==0 and c['ok'].sum()>50];v=np.concatenate(v) if v else np.zeros((0,3),np.float32);o['st']=None
    if len(v)>800: l=lum(v);o['st']=np.median(v[l>np.percentile(l,45)],0)
cl={c:np.median([o['st'] for k,o in HS.items() if o['st'] is not None and H[k]['opt']['cls']==c],0) for c in 'WCB'}
for k,o in HS.items():
    if o['st'] is None: o['st']=cl[H[k]['opt']['cls']]
# library of window bays and of glass fronts that are fully seen
BAY,GLS=[],[]
def cells(c):
    K=int(round(abs(c['UU'][0])));y0=c['U0'][1];h=c['UV'][1]
    if c['m']!=0 or K<1 or h<=0: return
    nv,nu=c['nv'],c['nu']
    for f in range(0,4):
        a,b=(f*FL_-y0)/h,((f+1)*FL_-y0)/h
        if b<=.02 or a>=.98: continue
        r0,r1=int(round(max(a,0)*nv)),int(round(min(b,1)*nv));fa,fb=max(0,-a)/(b-a),1-max(0,b-1)/(b-a)
        for i in range(K): yield f,r0,r1,int(round(i/K*nu)),int(round((i+1)/K*nu)),fa,fb
for k,o in HS.items():
    for j,c in enumerate(o['C']):
        if c['src']<0: continue
        for f,r0,r1,a,b,fa,fb in cells(c) or []:
            if fb-fa<.9 or r1-r0<20 or b-a<20: continue
            v=c['ok'][r0:r1,a:b].mean()
            if v>.985 and c['rs']<.11: BAY.append((k,f,(b-a)*c['w']/c['nu'],c['rs'],c['t'][r0:r1,a:b]))
        if c['m']==8 and c['ok'].mean()>.96 and c['rs']<.12: GLS.append((k,c['w'],c['h'],c['rs'],c['t']))
print('bays',len(BAY),'fronts',len(GLS),'per house',np.bincount([sum(b[0]==k for b in BAY) for k in HS]).tolist())
def fit(t,h,w): return cv2.resize(t,(w,h),interpolation=cv2.INTER_AREA if t.shape[0]>h else cv2.INTER_LINEAR)
def donor(k,f,w):
    L=[b for b in BAY if b[0]==k and (min(b[1],1)==min(f,1))] or [b for b in BAY if b[0]==k] or [b for b in BAY if H[b[0]]['opt']['cls']==H[k]['opt']['cls'] and min(b[1],1)==min(f,1)] or BAY
    s=np.array([abs(np.log(b[2]/w))*1.5+b[3]*8+(0 if b[0]==k else .5)+rng.random()*.25 for b in L]);b=L[int(s.argmin())];g=np.clip(HS[k]['st']/HS[b[0]]['st'],.6,1.6) if b[0]!=k else 1.;return b[4]*g
cnt=dict(cell=0,all=0,front=0)
for k,o in HS.items():
    st=o['st'].astype(np.float32);C=o['C'];med={}
    for m in set(c['m'] for c in C):
        v=[c['t'][c['ok']] for c in C if c['m']==m and c['ok'].any()];med[m]=np.median(np.concatenate(v),0) if v and sum(map(len,v))>60 else None
    fb={0:st,3:st*1.04,30:st*.96,1:np.array([62,92,170],np.float32),2:st*1.02,8:np.array([72,66,60],np.float32),9:np.array([52,74,104],np.float32)}
    for c in C:
        nv,nu=c['nv'],c['nu'];t,ok=c['t'],c['ok'].copy();m=c['m'];base=med.get(m) if med.get(m) is not None else fb.get(m,st)
        if m==0:
            for f,r0,r1,a,b,fa,fb_ in cells(c) or []:
                cnt['all']+=1;v=ok[r0:r1,a:b].mean()
                if v<.93:
                    d=donor(k,f,(b-a)*c['w']/nu);H_=d.shape[0];d=fit(d[int(fa*H_):max(int(fa*H_)+2,int(fb_*H_))],r1-r0,b-a)
                    if v>.55: q=ok[r0:r1,a:b];w=cv2.GaussianBlur(cv2.erode(q.astype(np.uint8),np.ones((3,3))).astype(np.float32),(0,0),1.2)[:,:,None]*q[:,:,None];df=np.median((t[r0:r1,a:b]-d)[q],0) if q.any() else 0;t[r0:r1,a:b]=t[r0:r1,a:b]*w+(d+np.clip(df,-25,25))*(1-w)
                    else: t[r0:r1,a:b]=d
                    ok[r0:r1,a:b]=True;cnt['cell']+=1
            base=st
        if m==8 and ok.mean()<.8:
            s=np.array([abs(np.log(g[1]/g[2]*c['h']/c['w']))+g[3]*6+(0 if g[0]==k else .4)+rng.random()*.3 for g in GLS]);t[:]=fit(GLS[int(s.argmin())][4],nv,nu);ok[:]=True;cnt['front']+=1
        bad=~ok
        if bad.any():
            if ok.mean()>.3 and min(nv,nu)>3:                    # small gaps: continue what is around them
                s=max(1,int(np.ceil(max(nv,nu)/220)));a=np.clip(t[::s,::s],0,255).astype(np.uint8);b=bad[::s,::s].astype(np.uint8);z=cv2.inpaint(cv2.erode(a,np.ones((1,1))),b,3,cv2.INPAINT_TELEA);z=cv2.resize(z,(nu,nv),interpolation=cv2.INTER_LINEAR).astype(np.float32);t[bad]=z[bad]
            else:
                L=[x for x in C if x['m']==m and x is not c and x['ok'].mean()>.6 and min(x['nv'],x['nu'])>=min(nv,nu)*.7] if m in(1,2) else []
                if L: x=max(L,key=lambda x:x['ok'].mean()*x['ok'].size**.3);z=fit(np.where(x['ok'][:,:,None],x['t'],np.median(x['t'][x['ok']],0)),nv,nu);t[bad]=z[bad]
                else: t[bad]=(base+noise(nv,nu,2.,4.)[:,:,None])[bad]
        c['t']=np.clip(t,0,255)
    Y=o['Y'];t,ok,ty=Y['c'],Y['ok'],Y['t'];N1=noise(Y['nv'],Y['nu'],1.2,1.);N2=noise(Y['nv'],Y['nu'],9.,1.)
    for q,df in ((0,(52,92,78)),(1,(150,170,186)),(2,(58,82,74)),(3,(178,150,72))):
        w=ok&(ty==q);b=Y['m']&(ty==q)&~ok
        if not b.any(): continue
        if w.sum()>150: v=t[w];l=lum(v);md=np.median(v,0);sd=min(16,float(np.std(l)))
        else: md=np.array(df,np.float32);sd=7
        t[b]=(md[None]+(N1[b]*.5+N2[b]*.5)[:,None]*sd*np.array([.8,1,.95],np.float32))
    Y['c']=np.clip(t,0,255)
print(cnt)
# ---- splats
from scipy.spatial.transform import Rotation as Ro
def leaf(t,inn,tx,lv,th,bord):                 # blocks of one colour: as large as the picture allows
    nv,nu=inn.shape;B=lv[0];pv,pu=-nv%B,-nu%B;t=np.pad(t,((0,pv),(0,pu),(0,0)),mode='edge');I=np.pad(inn,((0,pv),(0,pu))).astype(np.float32);done=np.zeros(I.shape,bool);o=[]
    uu,vv=np.meshgrid(np.arange(I.shape[1])+.5,np.arange(I.shape[0])+.5)
    for b,h in zip(lv,th):
        s=lambda a:a.reshape(a.shape[0]//b,b,a.shape[1]//b,b,-1).sum((1,3));n=s(I)[:,:,0];sm=s(t*I[:,:,None]);sq=s(t*t*I[:,:,None]);fr=~done[::b,::b];mu=sm/np.maximum(n,1)[:,:,None];sd=np.sqrt(np.maximum(sq/np.maximum(n,1)[:,:,None]-mu*mu,0)).mean(2);ok=fr&(n>0)
        if h is not None:
            full=n>=b*b-.5
            if b*tx>bord: e=np.pad(full,1);full&=e[:-2,1:-1]&e[2:,1:-1]&e[1:-1,:-2]&e[1:-1,2:]
            ok&=full&(sd<h)
        i,j=np.nonzero(ok);
        if len(i): w=n[i,j];o.append(np.c_[s((uu*I)[:,:,None])[i,j,0]/w,s((vv*I)[:,:,None])[i,j,0]/w,np.full(len(i),b*tx),np.sqrt(w)/b,mu[i,j]])
        done|=np.kron(ok,np.ones((b,b),bool))
    return np.concatenate(o) if o else np.zeros((0,7))
def frame(a,b,n):
    M=np.stack([a,b,n],-1);M[np.linalg.det(M)<0,:,2]*=-1;return Ro.from_matrix(M).as_quat()
def pack_(p,s,q,c,o): return dict(p=np.asarray(p,float),s=np.log(np.maximum(s,1e-3)),q=q,c=np.clip(c[:,::-1]/255,0,1),o=o,sp=np.exp(np.log(np.maximum(s,1e-3)))[:,0]*1.6,f=np.zeros(len(p)))
def cat(L): return {k:np.concatenate([d[k] for d in L]) for k in L[0]}
OUT={};CN={}
for k,o in HS.items():
    d=H[k];L=[]
    for c in o['C']:
        big=min(c['w'],c['h']);m=c['m'];lv,th=((8,),(None,)) if m==30 else ((4,),(None,)) if big<=.6 and big>.2 else ((2,),(None,)) if big<=.2 else ((8,4),(15.,None)) if m==3 else ((16,8,4),(8.,13.,None)) if m in(1,2) and big>1.6 else ((8,4),(13.,None)) if m in(1,2) else ((16,8,4,2),(7.5,12.,18.,None)) if big>1.6 else ((8,4,2),(12.,18.,None));e=leaf(c['t'],c['in'],.0625,lv,th,.26)
        if not len(e): continue
        CN.setdefault(c['m'],np.zeros(4,int));CN[c['m']]+=np.histogram(e[:,2],[0,.2,.4,.8,2])[0]
        a,b=c['eu']/c['w'],c['ev']/c['h'];u=e[:,0]/c['nu'];v=e[:,1]/c['nv'];p=c['o']+u[:,None]*c['eu']+v[:,None]*c['ev'];sz=e[:,2]*np.maximum(e[:,3],.55);s=np.c_[sz*.6,sz*.6,np.full(len(e),.014)]
        # thin beams: not wider than they are
        s[:,0]=np.minimum(s[:,0],c['w']*.42);s[:,1]=np.minimum(s[:,1],c['h']*.42);q=np.tile(np.array([a,b,np.cross(a,b)]),(len(e),1,1));sw=s[:,1]>s[:,0]
        A_=np.where(sw[:,None],b,a);B_=np.where(sw[:,None],a,b);s[sw]=s[sw][:,[1,0,2]];L.append(pack_(p,s,frame(A_,B_,np.tile(np.cross(a,b),(len(e),1))),e[:,4:7],np.full(len(e),.985)))
    Y=o['Y'];e=leaf(Y['c'],Y['m'],.08,(8,4,2),(12.,19.,None),.5);x0,z0=d['ring'].min(0);x=x0+e[:,0]*.08;z=z0+e[:,1]*.08;g=lambda x,z:gnd(G,x,z);y=g(x,z)+.03;dx=(g(x+.6,z)-g(x-.6,z))/1.2;dz=(g(x,z+.6)-g(x,z-.6))/1.2;a=np.c_[np.ones(len(x)),dx,np.zeros(len(x))];a/=np.linalg.norm(a,axis=1)[:,None];n=np.c_[-dx,np.ones(len(x)),-dz];n/=np.linalg.norm(n,axis=1)[:,None];b=np.cross(n,a);sz=e[:,2]*np.maximum(e[:,3],.6)*.62;L.append(pack_(np.c_[x,y,z],np.c_[sz,sz,np.full(len(e),.03)],frame(a,b,n),e[:,4:7],np.full(len(e),.985)))
    CN.setdefault('yard',np.zeros(4,int));CN['yard']+=np.histogram(e[:,2],[0,.2,.4,.8,2])[0];OUT[k]=cat(L)
print({k:v.tolist() for k,v in CN.items()})
# ---- trees and cypresses: crowns of small leaves, coloured from the imagined pictures
PC={p:Pic(p) for p in PIDS};ALLT=[]
for q in PC.values(): q.py=[q.im];[q.py.append(cv2.pyrDown(q.py[-1])) for _ in range(4)]
def shape_(ty,r,h):
    if ty==1:
        n=185;v=rng.normal(size=(n,3));v/=np.linalg.norm(v,axis=1)[:,None];v[:,1]=np.where(v[:,1]<-.35,-v[:,1],v[:,1]);lob=rng.normal(size=(5,3));lob/=np.linalg.norm(lob,axis=1)[:,None];b=np.max(np.maximum(v@lob.T,0)**4,1);e=(.74+.30*b)*(.72+.28*rng.random(n)**.5);p=v*e[:,None]*[r*.93,h*.36,r*.93]+[0,h*.62,0]
        w=rng.normal(size=(30,3));w/=np.linalg.norm(w,axis=1)[:,None];w=w*(rng.random(30)**.4*.62)[:,None]*[r*.93,h*.36,r*.93]+[0,h*.60,0];s=rng.uniform(.19,.30,n)*np.sqrt(r/1.9);si=np.full(30,.34*np.sqrt(r/1.9));tr=np.c_[np.zeros(5),np.linspace(.1,h*.36,5),np.zeros(5)];return p,v,s,w,si,tr
    n=125;y=rng.random(n)**.85;pr=np.interp(y,[0,.06,.3,.6,.85,1],[.30,.62,.80,.62,.32,.05]);a=rng.random(n)*2*np.pi;e=pr*r*.86*(.78+.26*rng.random(n));p=np.c_[np.cos(a)*e,.12+y*h*.98,np.sin(a)*e];v=np.c_[np.cos(a),.25+0*a,np.sin(a)];v/=np.linalg.norm(v,axis=1)[:,None];yi=np.linspace(.05,.85,16);w=np.c_[0*yi,yi*h,0*yi];return p,v,rng.uniform(.125,.19,n),w,np.interp(yi,[0,.3,.85],[.22,.30,.14]),np.zeros((0,3))
PAL={1:[],2:[]};JOB=[]
for k in HS:
    d=H[k];cand=[q for q in PC.values() if k in q.ids]
    for ty,a,sz in d['trees']:
        for (x,y,z,_),(r,h) in zip(a,sz):
            if ty==2: r=r*.9
            p,v,s,w,si,tr=shape_(ty,r,h);o=np.array([x,gnd(G,x,z)-.05,z]);c0=o+[0,h*.62,0];best=None
            for q in cand:
                u_,v_,zz=q.proj(c0[None]);iu,iv=int(u_[0]),int(v_[0])
                if zz[0]<10 or not(4<iu<q.w-4 and 4<iv<q.h-4) or q.al[iv,iu]<150 or q.z[iv,iu]<zz[0]-1.: continue
                sc=.07/q.res(zz[0])
                if best is None or sc>best[0]: best=(sc,q)
            JOB.append([k,ty,o,p,v,s,w,si,tr,best,h]);
def sample_(q,X,size):
    u,v,z=q.proj(X);l=int(np.clip(np.round(np.log2(max(1,size*1.3/q.res(np.median(z))))),0,4));f=2**l;c=bil(q.py[l],(u+.5)/f-.5,(v+.5)/f-.5).astype(np.float32);in_=(u>1)&(v>1)&(u<q.w-2)&(v<q.h-2);return c,in_
for J_ in JOB:
    k,ty,o,p,v,s,w,si,tr,best,h=J_;J_.append(None)
    if best is None: continue
    q=best[1];dr=q.p-(o+[0,h*.6,0]);dr[1]*=.4;dr/=np.linalg.norm(dr);f=p@dr;m=p-np.outer(np.minimum(f,0)*2,dr);c,i_=sample_(q,o+m*[.86,.97,.86],.3);l=lum(c);good=i_&(l<132)&(c[:,1]>c[:,2]*.93)&(c[:,0]<c[:,1]*.95)
    if good.mean()>.25: J_[-1]=(c,good);PAL[ty].append(c[good])
for ty in PAL: PAL[ty]=np.concatenate(PAL[ty]);print('leaf colours',ty,len(PAL[ty]),np.median(PAL[ty],0))
TREE={k:[] for k in HS}
for k,ty,o,p,v,s,w,si,tr,best,h,cg in JOB:
    n=len(p);c=PAL[ty][rng.integers(0,len(PAL[ty]),n)]
    if cg is not None: c0,g=cg;L_=c0[g];c=np.where(g[:,None],c0,L_[rng.integers(0,len(L_),n)])
    c=c*(.80+.34*np.clip(p[:,1]/h,0,1))[:,None]*(1+rng.normal(size=n)*.07)[:,None];qn=rng.normal(size=(n,3))*.55+v;qn/=np.linalg.norm(qn,axis=1)[:,None];a=np.cross(qn,rng.normal(size=(n,3)));a/=np.linalg.norm(a,axis=1)[:,None];b=np.cross(qn,a);X=[p+o];S_=[np.c_[s*1.12,s*.86,s*.34]];Q=[frame(a,b,qn)];Cc=[c];O_=[np.full(n,.9)]
    m=len(w);X.append(w+o);S_.append(np.c_[si,si,si*.9]);Q.append(np.tile([0,0,0,1.],(m,1)));Cc.append(np.tile(np.median(c,0)*.50,(m,1)));O_.append(np.full(m,.93))
    if len(tr): X.append(tr+o);S_.append(np.tile([.20,.09,.09],(len(tr),1)));Q.append(np.tile(Ro.from_euler('z',90,degrees=True).as_quat(),(len(tr),1)));Cc.append(np.tile([48,62,74],(len(tr),1)));O_.append(np.full(len(tr),.95))
    TREE[k].append(pack_(np.concatenate(X),np.concatenate(S_),np.concatenate(Q),np.concatenate(Cc),np.concatenate(O_)))
nh=sum(len(v['p']) for v in OUT.values());nt=sum(len(t['p']) for v in TREE.values() for t in v)
for k in OUT: OUT[k]=cat([OUT[k]]+TREE[k])
n={k:len(v['p']) for k,v in OUT.items()};print('houses',nh,'trees',nt,'splats',sum(n.values()),'largest',max(n.values()),'least',min(n.values()));pickle.dump(OUT,open('hs2.pkl','wb'))
