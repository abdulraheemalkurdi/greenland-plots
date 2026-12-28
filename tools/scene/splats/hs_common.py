# the ten imagined pictures: where they were taken, what in them is imagined, which house is at each pixel
import numpy as np,json,cv2,pickle
from scipy.spatial.transform import Rotation as Ro
B='/home/claude/real/built/';R_='/home/claude/next/site/real/';J=json.load(open(R_+'photos.json'));ASP=16/9;PIDS=[2505,2460,1377,1543,1287,1960,103,644,302,1089]
class Pic:
    def __init__(s,pid):
        i=[a[0] for a in J['p']].index(pid);a=J['p'][i];s.pid=pid;s.p=np.array(a[2:5],float);s.R=Ro.from_quat(a[5:9]).as_matrix().T;s.L=J['f'][a[1]];s.im=cv2.imread(B+'c_%d.png'%pid);h,w=s.im.shape[:2];s.w,s.h=w,h
        g=json.load(open(B+'guide_%d.json'%pid));s.ids=g['ids'];x=cv2.imread(B+'idx_%d.png'%pid);s.n=x[:,:,2];s.z=(x[:,:,1].astype(np.float32)*256+x[:,:,0])/65535*2048
        b=J['b']['p'][str(i)];s.al=np.zeros((h,w),np.uint8)
        t=cv2.imread(R_+'t%d.webp'%pid);r=b['r'];x0,y0,ww,hh=[int(round(v)) for v in (r[0]*w,r[1]*h,r[2]*w,r[3]*h)];s.al[y0:y0+hh,x0:x0+ww]=cv2.resize(t[:,:,1],(ww,hh),interpolation=cv2.INTER_LINEAR)
    def proj(s,X):                                  # pixels and depth of plan points
        q=(X-s.p)@s.R.T;z=-q[:,2];x=q[:,0]/np.maximum(z,1e-3);y=q[:,1]/np.maximum(z,1e-3);d=(1+s.L[1]*np.minimum(x*x+y*y,1.5))*s.L[0];return (x*d+.5)*s.w-.5,(.5-y*d*ASP)*s.h-.5,z
    def res(s,z): return z/(s.L[0]*s.w)              # metres per pixel
def bil(im,u,v):
    n=len(u);W=min(4096,n);h=-(-n//W);a=np.zeros((h*W,),np.float32);b=a.copy();a[:n]=u;b[:n]=v;o=cv2.remap(im,a.reshape(h,W),b.reshape(h,W),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);return o.reshape(h*W,-1)[:n]
def load_h(): d=pickle.load(open('/home/claude/gs/houses.pkl','rb'));return d['G'],d['H']
def gnd(G,x,z):
    u=np.clip(np.asarray(x)+820,0,1639.99);v=np.clip(np.asarray(z)+320,0,639.99);a=u.astype(int);b=v.astype(int);s=u-a;t=v-b;return (G[b,a]*(1-s)+G[b,a+1]*s)*(1-t)+(G[b+1,a]*(1-s)+G[b+1,a+1]*s)*t
