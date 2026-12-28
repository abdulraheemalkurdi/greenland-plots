# the scene -> files for the page. Squares of 64 m in three levels: light (one file for all), middle and fine (one file per square),
# the country around in one file, and the imagined houses in the same three levels
import sys,json,os,glob,pickle,hashlib,argparse,time
from pack import *
from pr import merge
from cmap import E_of,apply
from hs_common import load_h
from matplotlib.path import Path
from scipy.spatial import cKDTree
A_=argparse.ArgumentParser();A_.add_argument('fine');A_.add_argument('--out',default='/home/claude/next/site/real');A_.add_argument('--back',default='back.pkl');A_.add_argument('--light',type=float,nargs=2,default=(1.5,2.475));A_.add_argument('--mid',type=float,nargs=2,default=(.8,1.1));a_=A_.parse_args()
S=64.;X0,Z0=-1088.,-512.;FS_=512.;FO=-5120.;CM=np.load('/home/claude/gs/cmap.npy');out=a_.out;G,H=load_h();t0=time.time()
IDH=[k for k in pickle.load(open('hsL.pkl','rb'))];PT={k:Path(H[k]['ring']) for k in IDH};BB={k:np.r_[H[k]['ring'].min(0),H[k]['ring'].max(0)] for k in IDH}
KS=('p','s','q','c','o','sp');f32=lambda d:{k:np.asarray(d[k],np.float32) for k in KS};cat=lambda *L:{k:np.concatenate([l[k] for l in L]) for k in KS}
def plain(c):                                      # nothing here is lilac: that tint only comes from what once shone through
    m=np.minimum(c[:,0],c[:,2]);k=c[:,1]<m;c=c.copy();c[k,1]+=.8*(m-c[:,1])[k];return c
def plot_of(d):                                    # which plot for sale a point lies on (0: none)
    g=np.zeros(len(d['p']),np.int16);x,z=d['p'][:,0],d['p'][:,2]
    for n,k in enumerate(IDH): b=BB[k];i=np.flatnonzero((x>b[0])&(x<b[2])&(z>b[1])&(z<b[3]));g[i[PT[k].contains_points(np.c_[x[i],z[i]])]]=n+1
    return g
os.makedirs(out,exist_ok=True)
for f in glob.glob(out+'/*.s'): os.remove(f)
tot={};J=dict(s=S,x0=X0,z0=Z0,a=[],m=[],d=[])
def put(f,z,k): open(out+'/'+f+'.s','wb').write(z);tot[k]=tot.get(k,0)+len(z)
def groups(g): u,st,n=np.unique(g,return_index=True,return_counts=True);return [[IDH[q-1],int(s),int(c)] for q,s,c in zip(u,st,n) if q>0]
order=lambda p,o,e:np.argsort(morton(np.clip(np.round((p-o)/e*65535),0,65535).astype(np.int64)>>3),kind='stable')
r3=lambda v:[round(float(q),3) for q in v]
def keys(d,s=S,x0=X0,z0=Z0): return np.floor((d['p'][:,0]-x0)/s).astype(np.int64)*1000+np.floor((d['p'][:,2]-z0)/s).astype(np.int64)
name=lambda q:'%d_%d'%(q//1000,q%1000)
def together(d,f,s=None):                          # all squares in one file, each a run of its own
    x0,z0,s_=(X0,Z0,S) if s is None else (FO,FO,s);key=keys(d,s_,x0,z0);g=plot_of(d) if s is None else np.zeros(len(key),np.int16);o=np.lexsort((g,key));d=sel(d,o);key,g=key[o],g[o];st=np.flatnonzero(np.r_[True,key[1:]!=key[:-1]]);en=np.r_[st[1:],len(key)];lo=d['p'].min(0)-.5;e=float((d['p'].max(0)-lo).max()+.5);r=[];T_=[]
    for a,b in zip(st,en):
        gg=g[a:b];p=d['p'][a:b];r+=[a+q[order(p[q],lo,e)] for q in (np.flatnonzero(gg==v) for v in np.unique(gg))];y=p[:,1];t=[name(key[a]),int(a),int(b-a),round(float(y.min()),1),round(float(y.max()),1)];q=groups(gg);T_.append(t+[q] if q else t)
    z,_=enc(sel(d,np.concatenate(r)),lo,e,keep=True);put(f,z,f);J['a'].append(dict(f=f,n=len(d['p']),o=r3(lo),e=round(e,3),t=T_,**({} if s is None else dict(s=s,x0=x0,z0=z0))));return {t[0] for t in T_}
def squares(d,c,have,min_=400):                    # one file per square
    key=keys(d);g=plot_of(d);mx=0
    for q in np.unique(key):
        k=np.flatnonzero(key==q)
        if len(k)<min_ or name(q) not in have: continue
        a,b=int(q//1000),int(q%1000);y=d['p'][k,1];y0=float(np.floor(y.min()-.5))
        if y.max()-y0>S-1: k=k[y<y0+S-1.5];y=d['p'][k,1]
        o_=np.array([X0+a*S,y0,Z0+b*S]);gg=g[k];k=np.concatenate([k[w][order(d['p'][k[w]],o_,S)] for w in (np.flatnonzero(gg==v) for v in np.unique(gg))]);z,_=enc(sel(d,k),o_,S,keep=True);put(c+name(q),z,c);t=[name(q),len(k),round(y0,2),round(float(y.max()),2)];q_=groups(g[k]);J['d' if c=='s' else 'm'].append(t+[q_] if q_ else t);mx=max(mx,len(k))
    print(c,sum(t[1] for t in J['d' if c=='s' else 'm']),'points in',len(J['d' if c=='s' else 'm']),'squares, largest',mx,'%.1f MB'%(tot[c]/1e6),'%.0fs'%(time.time()-t0),flush=True)
A=plan(np.load(a_.fine),E_of(a_.fine));A['c']=plain(apply(CM,A['c']));A=f32(A);near=A['sp']<3.1;F=sel(A,~near);A=sel(A,near);bk=f32(pickle.load(open(a_.back,'rb')));bk['c']=plain(bk['c']);bn=bk['sp']<4.5;U=sel(bk,bn);F=cat(F,sel(bk,~bn));print('fine',len(A['p']),'of them around',int((A['sp']>1.5).sum()),'country',len(F['p']),'under the ground',len(U['p']),flush=True)
ce=np.array([H[k]['ring'].mean(0) for k in H]);dk=cKDTree(ce).query(A['p'][:,[0,2]],workers=1)[0]<75
ext=(A['sp']>1.5)&~dk                              # the land around the project, made of larger points
lev=lambda c:cat(f32(merge(sel(A,dk),c[0],infl=1.2)),f32(merge(sel(A,~dk&~ext),c[1],infl=1.2)),f32(merge(sel(A,ext),c[1]*1.55,infl=1.25)),U)
L0=lev(a_.light);have=together(L0,'sa');n0=len(L0['p']);del L0;together(F,'sb',FS_);print('light',n0,'%.1f MB'%(tot['sa']/1e6),'country %.1f MB'%(tot['sb']/1e6),'%.0fs'%(time.time()-t0),flush=True)
squares(lev(a_.mid),'m',have);squares(cat(A,U),'s',have);del A
O=pickle.load(open('hs2.pkl','rb'));OL=pickle.load(open('hsL.pkl','rb'));hb=[];L=[];cs=0;J['h']={};mid={}
for k in IDH:
    d=O[k];lo=d['p'].min(0)-.4;e=float((d['p'].max(0)-lo).max()+.4);z,_=enc(d,lo,e);put('h'+k,z,'h');m=merge(d,.5,infl=1.4);z,_=enc(m,lo,e);put('n'+k,z,'n');mid[k]=len(m['p'])
    n=len(OL[k]['p']);h=H[k]['h'];f=H[k]['fr'];cx=f['o'][0]+h['cu']*f['ux']+h['cv']*f['vx'];cz=f['o'][1]+h['cu']*f['uz']+h['cv']*f['vz'];hb.append([k,len(d['p']),r3(lo),round(e,3),cs,n,round(float(d['p'][:,1].max()),1),mid[k]]);cs+=n;J['h'][k]=[round(cx,2),round(H[k]['top'],1),round(cz,2),round((h['w']+h['d'])/2,1),round(H[k]['base']-1,1)];L.append(OL[k])
lo=np.min([l['p'].min(0) for l in L],0)-.5;e=float((np.max([l['p'].max(0) for l in L],0)-lo).max()+.5);Lc=[sel(l,order(l['p'],lo,e)) for l in L];Lc={k:np.concatenate([l[k] for l in Lc]) for k in Lc[0]};z,_=enc(Lc,lo,e,keep=True);put('hb',z,'hb');J['b']=dict(f='hb',n=cs,o=r3(lo),e=round(e,3),t=hb)
J['q']=json.load(open('/home/claude/gs/reach.json'));
# the villa was photographed, not filmed: its best picture and where it was taken from
PH=json.load(open(out+'/photos.json'));a=PH['p'][PH['pl']['225'][0][0]];J['u']={'225':['p%d.webp'%a[0],a[2:5],a[5:9],PH['f'][a[1]],'04/05/2024']}
J['v']=hashlib.md5(b''.join(open(f,'rb').read() for f in sorted(glob.glob(out+'/*.s')))).hexdigest()[:8];json.dump(J,open(out+'/gs.json','w'),separators=(',',':'))
print('houses',sum(len(d['p']) for d in O.values()),sum(mid.values()),cs,{k:round(v/1e6,1) for k,v in tot.items()},'all %.1f MB'%(sum(tot.values())/1e6),'%.0fs'%(time.time()-t0))
