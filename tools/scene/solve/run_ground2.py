import sys,numpy as np,time,pickle,cv2,os
from concurrent.futures import ThreadPoolExecutor
from dense import *
import build as B
V=Views('cams.npz');cnt=np.load('cnt.npy');refs,h26,h24,r26,r24=pickle.load(open('refs.pkl','rb'));gr=Ground('dtm1.npz');new=pickle.load(open('new.pkl','rb'))
if 'again' not in sys.argv:
    for f in os.listdir('d'):
        if f.endswith('.z0') or f.endswith('.z'): os.remove('d/'+f)
A=sorted(i for i in set(r26+r24+new) if os.path.exists('d/%d.d'%i));t=time.time()
if 'again' not in sys.argv: check(V,A,cnt,out='d')
A=[i for i in A if os.path.exists('d/%d.z'%i)];print(len(A),'checked %.0fs'%(time.time()-t));A26=[i for i in A if V.kind[i]<2];A24=[i for i in A if V.kind[i]==2]
D26=B.ground(V,A26,gr);m=(D26['n']>=40).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3)));top=np.nan_to_num(D26['top'],nan=1e9);low=np.nan_to_num(D26['low'],nan=-1e9);x0,z0=D26['x0'],D26['z0']
def one(i):
    f='d/%d.z'%i;z=np.fromfile(f,np.float32).reshape(H,W);k=V.pin(i);v,u=np.nonzero(z);q=z[v,u];Pp=(np.c_[(u-k[2])/k[0]*q,(v-k[3])/k[1]*q,q]-V.t[i])@V.R[i];a=(Pp[:,0]-x0).astype(int);b=(Pp[:,2]-z0).astype(int);ok=(a>=0)&(b>=0)&(a<m.shape[1])&(b<m.shape[0]);s=np.zeros(len(a),bool);s[ok]=m[b[ok],a[ok]]>0
    # where 2026 saw this square metre, its own picture of it stands; only walls and ground below its lowest level are added
    y=Pp[:,1];s[ok]&=~(y[ok]<low[b[ok],a[ok]]-1.2);z[v[s],u[s]]=0;z.tofile(f);return s.mean() if len(s) else 0
with ThreadPoolExecutor(2) as ex: r=list(ex.map(one,A24))
print('2024: share left out %.2f'%np.mean(r),'%.0fs'%(time.time()-t));D=B.ground(V,A,gr);pickle.dump(D,open('ground.pkl','wb'));pickle.dump((A,A26,A24),open('used.pkl','wb'))
n=D['n'];mm=cv2.applyColorMap((np.clip(np.log2(n+1)/14,0,1)*255).astype(np.uint8),cv2.COLORMAP_VIRIDIS);mm[n<20]=(40,40,200);cv2.imwrite('/tmp/n.jpg',mm[150:760]);print('done %.0fs'%(time.time()-t))
