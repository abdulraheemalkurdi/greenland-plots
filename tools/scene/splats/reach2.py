# from the list of looks: how near the view may come at every place and side -> reach.json, read by export3.py
import numpy as np,sys,json,base64
from scipy import ndimage as ndi
d=np.load('/tmp/looks.npz');R,x,z=d['R'],d['x'],d['z'];CS=float(x[1]-x[0]);n=len(x)*len(z);NA=16;KN=12;K=.95;D0,D1=58.,1100.
def table(EL=.52):
    az=np.arange(NA)*2*np.pi/NA;S=np.stack([np.cos(EL)*np.sin(az),np.full(NA,np.sin(EL)),np.cos(EL)*np.cos(az)],1);q=np.zeros((n,NA),np.float32);ang=np.degrees(np.arccos(np.clip(R[:,1:4]@S.T,-1,1)));w=np.interp(ang,[0,14,28,45,70,120],[1,1,.62,.3,.1,.03]);val=(w*np.minimum(R[:,4:5],26)).astype(np.float32);ce=R[:,0].astype(int);o=np.argsort(ce,kind='stable');ce,val=ce[o],val[o];st=np.flatnonzero(np.r_[True,ce[1:]!=ce[:-1]]);en=np.r_[st[1:],len(ce)]
    for a,b in zip(st,en):
        if b-a>=KN: q[ce[a]]=np.sort(val[a:b],0)[::-1][KN-1]
    return q.reshape(len(z),len(x),NA)
def HC(h): return [np.array(b['p'],float).mean(0) for v in h.values() for b in v['b']]
q=table()
# open land forgives more than houses: around the plots for sale the view may come a quarter nearer
P=json.load(open('/home/claude/next/site/model.json'))['plots'];ce=np.array([p['c'] for k,p in P.items() if k!='225']);X,Z=np.meshgrid(x,z);dk=np.sqrt(((np.c_[X.ravel(),Z.ravel()][:,None]-ce[None])**2).sum(2)).min(1).reshape(len(z),len(x));K=np.interp(dk,[45,130],[1.28,.95])[:,:,None]
L=np.log(np.clip(990/(K*np.maximum(q,.01)),D0,D1));L=ndi.gaussian_filter1d(L,.8,axis=2,mode='wrap');L=ndi.gaussian_filter(L,(.6,.6,0));
# houses in the foreground melt first: the view stays back far enough for them too
H=json.load(open('/home/claude/next/data/houses.json'));hc=np.array(HC(H));dh=np.sqrt(((np.c_[X.ravel(),Z.ravel()][:,None]-hc[None])**2).sum(2)).min(1).reshape(len(z),len(x));mask=np.interp(dh,[24,44],[1,0]);az=np.arange(NA)*2*np.pi/NA;R0=np.exp(L);RR=R0.copy();lo=lambda D:np.interp(np.log(D),np.log([60,110,220,480,1000,2400]),[.36,.42,.50,.60,.68,.74])
smp=lambda F,u,v,i:ndi.map_coordinates(F[:,:,i] if F.ndim==3 else F,[(v-z[0])/CS,(u-x[0])/CS],order=1,mode='nearest')
for it in range(4):
    for i,a in enumerate(az):
        for f,c in ((.28,.90),(.46,.80)):
            D=RR[:,:,i];r=f*D*np.cos(lo(D));u,v=X+r*np.sin(a),Z+r*np.cos(a);far=D*np.sqrt(1-2*f*np.cos(lo(D))**2+(f*np.cos(lo(D)))**2);need=smp(mask,u,v,0)*smp(R0,u,v,i)*c;RR[:,:,i]=np.maximum(D,np.minimum(D*need/np.maximum(far,1),900))
L=np.log(np.clip(RR,D0,D1));L=ndi.gaussian_filter1d(L,.7,axis=2,mode='wrap');L=ndi.gaussian_filter(L,(.5,.5,0))
b=np.clip(np.round((L-np.log(D0))/np.log(D1/D0)*255),0,255).astype(np.uint8)
json.dump(dict(w=len(x),h=len(z),n=NA,x0=float(x[0]),z0=float(z[0]),s=CS,lo=D0,hi=D1,d=base64.b64encode(b.tobytes()).decode()),open('/home/claude/gs/reach.json','w'));np.savez('/tmp/reach.npz',D=np.exp(L),x=x,z=z)
at=lambda px,pz:np.exp(L[int(round((pz-z[0])/CS)),int(round((px-x[0])/CS))]).round().astype(int).tolist()
for nm,px,pz in (('villa',-358,106),('383',390,30),('450',600,120),('park',-520,-32),('207',-250,-40),('middle',0,0),('265',250,-150)): print(nm.ljust(7),at(px,pz))
