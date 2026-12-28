# pictures from straight above for the page: colours and heights of the land (the first thing on screen, and what fills the edges while the view flies fast)
import sys,json,pickle,time,numpy as np,cv2
from pack import *
from pr import *
from hs_common import load_h
from matplotlib.path import Path
from scipy import ndimage as ndi
KS=('p','s','q','c','o','sp');Z=np.load('/tmp/sets.npz');A,F,U=[{k:Z[c+'_'+k] for k in KS} for c in 'AFU'];cat=lambda *L:{k:np.concatenate([np.asarray(l[k],np.float32) for l in L]) for k in KS}
D=cat(A,F,U);G,H=load_h();out='/home/claude/next/site/real/';t0=time.time();HH=20000.
def top(d,cx,cz,w,h,mpp,bg):                       # a picture from 20 km up: as good as parallel rays
    F_=HH/mpp;R=np.array([[1,0,0],[0,0,1],[0,-1,0]],float);eye=np.array([cx,HH,cz]);cam=np.r_[R.ravel(),-R@eye,[F_,w/2,h/2]].astype(np.float32);S=Scene(to16(d));o=np.zeros((h,w,3),np.uint8);tr=np.zeros((h,w),np.float32);L.render(S.m.h,S.c,P(cam),w,h,P(np.array(bg,np.float32)),30000.,P(o),P(tr));return o,tr
near=(abs(D['p'][:,0])<1300)&(abs(D['p'][:,2])<750);N=sel(D,near)
# colours
o,tr=top(N,0,0,2200,1100,1.,(.45,.44,.36));print('near colours',o.mean((0,1)).round(),'open',float((tr>.2).mean()).__round__(4),'%.0fs'%(time.time()-t0),flush=True)
q=np.load('/tmp/tiny_z.npz');W_=cat({k:q['t_'+k] for k in KS},{k:q['g_'+k] for k in KS});del D,A,F,U;w,_=top(W_,0,0,1024,1024,10.,(.45,.44,.36));print('country',flush=True)
# heights
LO,RG=-25.,100.;d=dict(N);v=np.clip((N['p'][:,1]-LO)/RG,0,1);d['c']=np.repeat(v[:,None],3,1).astype(np.float32);hgt,tr=top(d,0,0,2200,1100,1.,(0,0,0));k=1-tr;h=hgt[:,:,0]/255/np.maximum(k,.3)*RG+LO
d=dict(W_);v=np.clip((W_['p'][:,1]+40)/200,0,1);d['c']=np.repeat(v[:,None],3,1).astype(np.float32);hw,tw=top(d,0,0,256,256,40.,(0,0,0));hw=hw[:,:,0]/255/np.maximum(1-tw,.3)*200-40;bad=tw>.6;print('wide',np.percentile(hw,[0,5,50,95,100]).round(1),'holes %.2f'%bad.mean(),'%.0fs'%(time.time()-t0),flush=True)
if bad.any(): i=ndi.distance_transform_edt(bad,return_distances=False,return_indices=True);hw=hw[tuple(i)]
hw=ndi.gaussian_filter(hw,.8)
# the measured ground, to see how the two agree
J=json.load(open(out+'index.json'));b=np.fromfile(out+'ground.bin',np.int16);n=J['gr']['w']*J['gr']['h'];g5=b[n:].reshape(J['g5']['h'],J['g5']['w'])/100.;gg=cv2.resize(g5,(1640,640),interpolation=cv2.INTER_LINEAR);dif=h[230:870,280:1920]-gg;print('over the measured ground',np.percentile(dif,[1,10,50,90,99]).round(2))
# once built: the imagined houses
hb=h.copy();O=pickle.load(open('hs2.pkl','rb'));xx,zz=np.meshgrid(np.arange(2200)-1099.5,np.arange(1100)-549.5)
for q,m in O.items():
    x=((m['p'][:,0]+1100)).astype(int).clip(0,2199);z=((m['p'][:,2]+550)).astype(int).clip(0,1099);r=np.full(h.shape,-1e3,np.float32);np.maximum.at(r,(z,x),m['p'][:,1].astype(np.float32));r=ndi.grey_closing(r,3);hb=np.where(r>-900,np.maximum(r,hb*0+r),hb)
np.savez('/tmp/base.npz',o=o,w=w,h=h.astype(np.float32),hb=hb.astype(np.float32),hw=hw.astype(np.float32))
cv2.imwrite('/tmp/b_o.jpg',o);cv2.imwrite('/tmp/b_w.jpg',w);cv2.imwrite('/tmp/b_h.png',np.clip((h-LO)/RG*255,0,255).astype(np.uint8));cv2.imwrite('/tmp/b_hb.png',np.clip((hb-LO)/RG*255,0,255).astype(np.uint8));print('%.0fs'%(time.time()-t0))
