# the lightest version of the whole land: loaded first by every device, and all that a phone needs while the view moves far away.
# reads /tmp/sets.npz (made by tiny.py from the finished scene), writes ta.s (project, squares of 64 m) and tb.s (country, 512 m), adds them to gs.json as "z"
import sys,re
src=open('export3.py').read().split('\n');pre=('S=64','IDH','KS=','def plain','    m=np.minimum','def plot_of','    g=np.zeros','    for n,k in enumerate','    return g','def groups','order=','r3=','def keys','name=','def together','    x0,z0','    for a,b in zip(st,en)','        gg=g[a:b]','    z,_=enc(sel(d,np.concatenate(r))')
import json,os,glob,pickle,hashlib,argparse,time
from pack import *
from pr import merge
from hs_common import load_h
from scipy.spatial.transform import Rotation as Ro
from matplotlib.path import Path
class a_: out='/home/claude/next/site/real'
exec('\n'.join(l for l in src if l.startswith(pre)))
tot={}
def put(f,z,k): open(out+'/'+f+'.s','wb').write(z);tot[k]=tot.get(k,0)+len(z)
Z=np.load('/tmp/sets.npz');A,F,U=[{k:Z[c+'_'+k] for k in KS} for c in 'AFU'];dk,ext=Z['dk'],Z['ext']
# the ground itself is a picture from above (bo.webp). here only what stands on it, and the country beyond that picture
D=np.load('/tmp/dtm.npy');up=lambda d:d['p'][:,1]-D[np.clip(d['p'][:,2]+550,0,1099).astype(int),np.clip(d['p'][:,0]+1100,0,2199).astype(int)]
c0,c1,f=[float(v) for v in (sys.argv[1:4] if len(sys.argv)>3 else (2.,3.4,2.2))];ins=lambda d,m:(abs(d['p'][:,0])<1100-m)&(abs(d['p'][:,2])<550-m)
h=up(A);thin=np.exp(A['s'][:,2]-A['s'][:,1])<.5;up_=Ro.from_quat(A['q']).as_matrix()[:,1,2];flat=(abs(up_)>.9)&thin;k=(h>.8)&~(flat&(h<1.5))&ins(A,0);kd=k&dk;kr=k&~dk&(h>1.6);out_=~ins(A,75)
P=[merge(sel(A,kd),c0,infl=1.3),merge(sel(A,kr),c1,infl=1.4),merge(sel(A,out_),7.,hard=False,infl=1.7)];t=cat(*[f32(p) for p in P]);print('standing on the ground: project',int(kd.sum()),'->',len(P[0]['p']),'around',int(kr.sum()),'->',len(P[1]['p']),'edge',len(P[2]['p']))
F=sel(F,~ins(F,75));b=np.floor(np.log2(np.maximum(F['sp'],3.4)/3.4)*2).astype(int);g=cat(*[f32(merge(sel(F,b==q),3.4*2**((q+.5)/2)*f,hard=False,infl=1.7)) for q in np.unique(b)])
np.savez('/tmp/tiny_z.npz',**{'t_'+k:t[k] for k in KS},**{'g_'+k:g[k] for k in KS})
J=dict(s=S,x0=X0,z0=Z0,a=[]);together(t,'ta');together(g,'tb',FS_)
G_=json.load(open(out+'/gs.json'));G_['z']=J['a'];G_['v']=hashlib.md5(b''.join(open(q,'rb').read() for q in sorted(glob.glob(out+'/*.s')))).hexdigest()[:8];json.dump(G_,open(out+'/gs.json','w'),separators=(',',':'))
print('light',len(t['p']),'country',len(g['p']),{k:round(v/1e6,2) for k,v in tot.items()},'MB','%.0fs'%(time.time()-t0),'version',G_['v'])
