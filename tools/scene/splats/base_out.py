# packs the pictures from above (base.py) for the page: heights of today, once built, and of the bare ground; colours near and far
import numpy as np,cv2,os,json,sys
from scipy import ndimage as ndi
Z=np.load('/tmp/base.npz');o,w,h,hb,hw=[Z[k] for k in ('o','w','h','hb','hw')];out='/home/claude/next/site/real/';LO,RG=-25.,100.
def fix(a):                                       # small holes: the land around them
    m=ndi.median_filter(a,9);b=(a<m-3.5)|(a<-24);a=np.where(b,m,a);return ndi.median_filter(a,3)
f=fix(h);built=hb>h+.6;g=np.where(built,hb,f)
# bare ground: measured inside the project, elsewhere what is left when everything narrower than 26 m is taken off
J=json.load(open(out+'index.json'));b=np.fromfile(out+'ground.bin',np.int16);n=J['gr']['w']*J['gr']['h'];g5=b[n:].reshape(J['g5']['h'],J['g5']['w'])/100.
xx,zz=np.meshgrid(np.arange(2200)-1099.5,np.arange(1100)-549.5);G5=ndi.map_coordinates(g5,[(zz+320)/2.5,(xx+820)/2.5],order=1,mode='nearest')
s=cv2.resize(f,(1100,550),interpolation=cv2.INTER_AREA);op=ndi.grey_opening(s,13);op=cv2.GaussianBlur(np.minimum(s,op+1.),(0,0),4);op=cv2.resize(op,(2200,1100),interpolation=cv2.INTER_LINEAR)
e=np.minimum(820-abs(xx),320-abs(zz));k=np.clip(e/40,0,1);d=G5*k+op*(1-k);np.save('/tmp/dtm.npy',d.astype(np.float32));print('things over the ground',np.percentile((f-d)[e>60],[5,25,50,75,95]).round(2))
q=lambda a:np.clip(np.round((a-LO)/RG*255),0,255).astype(np.uint8)
im=np.dstack([q(d),q(g),q(f)]);i=cv2.resize(im,(1760,880),interpolation=cv2.INTER_AREA);cv2.imwrite(out+'bh.webp',i,[cv2.IMWRITE_WEBP_QUALITY,101])
c=np.clip(np.round((hw+40)/200*255),0,255).astype(np.uint8);cv2.imwrite(out+'bg.webp',np.dstack([c,c,c]),[cv2.IMWRITE_WEBP_QUALITY,101])
cv2.imwrite(out+'bo.webp',cv2.resize(o,(2048,1024),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,66])
# beyond the far end of the country the colour of its edge
yy,xx=np.mgrid[:1024,:1024]-511.5;r=np.hypot(xx,yy);f_=np.minimum(r,455)/np.maximum(r,1e-6);mx=(xx*f_+511.5).astype(np.float32);my=(yy*f_+511.5).astype(np.float32);w2=cv2.remap(w,mx,my,cv2.INTER_LINEAR);w2=cv2.GaussianBlur(w2,(0,0),1.2)
m=w2.astype(np.float32);l=np.minimum(m[:,:,0],m[:,:,2]);k=np.clip(l-m[:,:,1],0,None);m[:,:,1]+=.8*k;cv2.imwrite(out+'bw.webp',cv2.resize(m.clip(0,255).astype(np.uint8),(512,512),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,62])
print({q:os.path.getsize(out+q)//1000 for q in ('bh.webp','bg.webp','bo.webp','bw.webp')},'KB')
