import sys,numpy as np,time,pickle
from dense import *
import choose
V=Views('cams.npz');d=np.load('cams.npz');gr=Ground('dtm1.npz');cnt=np.load('cnt.npy')
cost=np.where(V.kind==2,.45,np.where(V.kind==1,1.1,1.))
ok=np.array([len([1 for j in np.argsort(-cnt[i])[:8] if cnt[i,j]>8])>=4 for i in range(V.n)]);cost=cost*ok
pre=choose.seen(V,gr);r26,h26,t26=choose.pick(V,gr,need=5.,limit=int(sys.argv[1]),cost=cost*(V.kind<2),pre=pre);old=np.where(h26>=2.2,9.,h26*1.5);r24,h24,_=choose.pick(V,gr,need=4.,limit=int(sys.argv[2]),cost=ok*(V.kind==2),start=old,pre=pre);refs=r26+r24;have=h24;tot=t26;print('2026:',len(r26),'2024:',len(r24));pickle.dump((refs,h26,h24,r26,r24),open('refs.pkl','wb'))
import cv2;q=np.clip(have/6,0,1);q2=np.clip(h26/6,0,1);cv2.imwrite('have.png',cv2.resize((np.dstack([(q-q2).clip(0),q2,q2])*255).astype(np.uint8),None,fx=4,fy=4,interpolation=0))
t=time.time();run(V,refs,cnt,gr,out='d');print('distances done %.0fs'%(time.time()-t),flush=True);check(V,refs,cnt,out='d');print('checked %.0fs'%(time.time()-t),flush=True)
