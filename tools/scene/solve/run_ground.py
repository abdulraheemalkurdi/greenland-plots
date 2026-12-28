# after the distances: leave out 2024 where 2026 has seen the place, then the bare ground
import numpy as np,pickle,time,os,cv2
from concurrent.futures import ThreadPoolExecutor
from view import *
import build as B
V=Views('cams.npz');refs,h26,h24,r26,r24=pickle.load(open('refs.pkl','rb'));gr=Ground('dtm1.npz');t=time.time()
good=cv2.erode((h26>=1.8).astype(np.uint8),np.ones((3,3)));np.save('good26.npy',good)
def one(i):
    f='d/%d.z'%i
    if not os.path.exists(f) or os.path.exists(f+'0'): return
    z=np.fromfile(f,np.float32).reshape(H,W);os.rename(f,f+'0');k=V.pin(i);v,u=np.nonzero(z);q=z[v,u];P=(np.c_[(u-k[2])/k[0]*q,(v-k[3])/k[1]*q,q]-V.t[i])@V.R[i];a=np.clip(((P[:,0]+900)/5+.5).astype(int),0,good.shape[1]-1);b=np.clip(((P[:,2]+420)/5+.5).astype(int),0,good.shape[0]-1);m=good[b,a]>0;z[v[m],u[m]]=0;z.astype(np.float32).tofile(f)
with ThreadPoolExecutor(2) as ex: list(ex.map(one,r24))
print('2024 trimmed %.0fs'%(time.time()-t));D=B.ground(V,refs,gr);pickle.dump(D,open('ground.pkl','wb'));g=D['g'];b=D['base'];n=D['n']>0;print('ground minus plan',np.percentile((g-b)[n],[5,50,95]).round(2),'bare share %.2f'%D['bare'][n].mean())
def shade(z,az=315,al=45):
    gy,gx=np.gradient(z);s=np.pi/2-np.arctan(np.hypot(gx,gy));a=np.arctan2(-gx,gy);A=np.radians(az);L=np.radians(al);return np.clip(np.sin(L)*np.sin(s)+np.cos(L)*np.cos(s)*np.cos(A-a),0,1)
z=np.where(n,D['top'],D['g']);cv2.imwrite('dsm.jpg',np.vstack([(shade(np.nan_to_num(z,nan=0))*255).astype(np.uint8),(shade(g)*255).astype(np.uint8)]));print('%.0fs'%(time.time()-t))
