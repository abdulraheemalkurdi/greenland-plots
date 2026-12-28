import sys,numpy as np,time,pickle,cv2,os
from dense import *
import build as B
V=Views('cams.npz');cnt=np.load('cnt.npy');refs,h26,h24,r26,r24=pickle.load(open('refs.pkl','rb'));gr=Ground('dtm1.npz')
for f in os.listdir('d'):
    if f.endswith('.z0') or f.endswith('.z'): os.remove('d/'+f)
extra=pickle.load(open('new.pkl','rb')) if os.path.exists('new.pkl') else [];A=sorted(set(r26+r24+[i for i in extra if os.path.exists('d/%d.d'%i)]));t=time.time();check(V,A,cnt,out='d');print(len(A),'checked %.0fs'%(time.time()-t));D=B.ground(V,A,gr);n=D['n'];m=cv2.applyColorMap((np.clip(np.log2(n+1)/14,0,1)*255).astype(np.uint8),cv2.COLORMAP_VIRIDIS);m[n<20]=(40,40,200);O=cv2.resize(cv2.imread('ortho_s.jpg'),(m.shape[1],m.shape[0]));m[(O.max(2)<8)]=0;cv2.imwrite('/tmp/n.jpg',m[150:760])
