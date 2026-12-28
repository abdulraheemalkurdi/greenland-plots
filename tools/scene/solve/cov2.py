import numpy as np,json,cv2,glob
from geo import *
from cov import gnd,T
BASE={'2026050913':19.5}
def base(k):
    h=int(k[8:14]);return 19.5 if h<140400 else 14.2 if h<142000 else 31.3 if h<143000 else 27. if h<150000 else 17. if h<183000 else 13.1
def az2dir(az):
    a=np.radians(np.asarray(az));return np.cos(a-np.radians(124.4)),np.cos(a-np.radians(214.4))
if __name__=='__main__':
    F=960/np.tan(np.radians(71.5/2));cell=2.
    gx=np.arange(-860,861,cell);gz=np.arange(-340,341,cell);X,Z=np.meshgrid(gx,gz);Y=gnd(X.ravel(),Z.ravel()).reshape(X.shape)
    cnt=np.zeros(X.shape,np.int32);secs=np.zeros(X.shape+(8,),np.int16);best=np.full(X.shape,9.);steep=np.zeros(X.shape)
    cams=[]
    for k in T.files:
        a=T[k];x,z=ll2xz(a[:,1],a[:,2])
        for i in range(0,len(a),25):
            if a[i,12]>24.05: continue
            cams.append((x[i],base(k)+a[i,4],z[i],a[i,5],a[i,7]))
    ph=json.load(open('/mnt/user-data/uploads/_720p_for_site/_3d_work/photos.json')) if glob.glob('/mnt/user-data/uploads/_720p_for_site/_3d_work/photos.json') else []
    for p in ph:
        if p['f35']>25: continue
        x,z=ll2xz([p['lat']],[p['lon']]);cams.append((x[0],base('20260509'+p['n'][8:])+p['rel'],z[0],p['pitch'],p['yaw']))
    print(len(cams))
    for cx,cy,cz,pt,yw in cams:
        dx,dy,dz=X-cx,Y-cy,Z-cz;hx,hz=az2dir(yw);p=np.radians(pt);fw=np.array([hx*np.cos(p),np.sin(p),hz*np.cos(p)]);rt=np.array([-hz,0,hx]);rt/=np.linalg.norm(rt);up=np.cross(rt,fw)
        if up[1]<0: up=-up
        d=dx*fw[0]+dy*fw[1]+dz*fw[2];u=(dx*rt[0]+dz*rt[2])/np.maximum(d,1e-3)*F;v=(dx*up[0]+dy*up[1]+dz*up[2])/np.maximum(d,1e-3)*F
        dist=np.sqrt(dx*dx+dy*dy+dz*dz);el=np.degrees(np.arcsin(-dy/dist));ok=(d>5)&(abs(u)<940)&(abs(v)<530)&(dist<200)&(el>14)
        cnt+=ok;gsd=dist/F;best=np.where(ok&(gsd<best),gsd,best);s=(np.floor((np.degrees(np.arctan2(dz,dx))%360)/45)).astype(int)%8;np.add.at(secs,(np.where(ok)[0],np.where(ok)[1],s[ok]),1);steep=np.maximum(steep,np.where(ok,el,0))
    ns=(secs>0).sum(2);np.savez_compressed('cov.npz',cnt=cnt,ns=ns,best=best,steep=steep)
    J=json.load(open('/home/claude/next/data/site-data.json'))
    m=json.load(open('/home/claude/next/site/model.json'));import pickle;R=pickle.load(open('/home/claude/next/work/regions.pkl','rb'))
    def pic(v,vmax,t):
        i=cv2.applyColorMap((np.clip(v/vmax,0,1)*255).astype(np.uint8),cv2.COLORMAP_VIRIDIS);i[cnt==0]=(30,30,30);i=cv2.resize(i,None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST);k=2/cell
        for K,g in R['plots'].items():
            for q in (g.geoms if hasattr(g,'geoms') else [g]):
                c=np.array(q.exterior.coords);cv2.polylines(i,[np.int32(np.c_[(c[:,0]+860)*k,(c[:,1]+340)*k])],True,(255,255,255) if K in m['plots'] else (120,120,120),2 if K in m['plots'] else 1)
        cv2.putText(i,t,(10,24),0,.8,(255,255,255),2);return i
    cv2.imwrite('cov.jpg',np.vstack([pic(cnt,60,'number of views (bright = 60+)'),pic(ns,8,'directions seen from (of 8)'),pic(np.where(cnt>0,.16-best,0),.13,'sharpness (bright = under 3-5 cm per pixel)')]))
    b=[(k,int(np.median(cnt[int((p['c'][1]+340)/cell)-3:int((p['c'][1]+340)/cell)+4,int((p['c'][0]+860)/cell)-3:int((p['c'][0]+860)/cell)+4])),int(np.median(ns[int((p['c'][1]+340)/cell)-3:int((p['c'][1]+340)/cell)+4,int((p['c'][0]+860)/cell)-3:int((p['c'][0]+860)/cell)+4]))) for k,p in m['plots'].items()]
    print('plots with least views',sorted(b,key=lambda t:t[1])[:12])
