# index of the tiles, ground heights and the map position for the page
import numpy as np,json,os,sys
from scipy import ndimage as ndi
from maketiles import *
import geo
def write(out,stat,D,T,sat=(0.,0.),dates=('09/05/2026','04/05/2024')):
    # D: measured bare ground in the picture frame. plan frame grids come from it
    F=np.load('/home/claude/next/data/far20.npy')-60;G0=np.load('/home/claude/next/data/ground5.npy')-60;known=(D['n']>0);d_in=ndi.distance_transform_edt(ndi.binary_closing(known,iterations=6))*D['cell'];d_out=ndi.distance_transform_edt(~known)*D['cell'];g=ndi.gaussian_filter(D['g'],1.)
    def pic(x,z): X,Z=T.fwd(x,z);return X,Z
    samp=lambda a,X,Z,o=1:ndi.map_coordinates(a,[(Z-D['z0'])/D['cell']-.5,(X-D['x0'])/D['cell']-.5],order=o,mode='nearest')
    # near grid under the plots, 2.5 m
    x=np.arange(-820,820.1,2.5);z=np.arange(-320,320.1,2.5);X,Z=np.meshgrid(x,z);PX,PZ=pic(X,Z);h=samp(g,PX,PZ)/T.k+T.dy;pl=ndi.map_coordinates(G0,[(Z+320)/5,(X+820)/5],order=1,mode='nearest');far=samp(d_out,PX,PZ);w=np.clip(far/60,0,1);off=np.median((h-pl)[far<1]);h=h*(1-w)+(pl+off)*w;print('ground grid',h.shape,'measured minus plan levels: median %.2f, spread %.2f m'%(off,np.std((h-pl)[far<1])))
    # wide grid for the satellite picture, 10 m: follows the measured ground, sinks a little under the photo model
    x2=np.arange(-1400,1400.1,10.);z2=np.arange(-1100,1100.1,10.);X2,Z2=np.meshgrid(x2,z2);PX,PZ=pic(X2,Z2);f=ndi.map_coordinates(F,[(Z2+1100)/20,(X2+1400)/20],order=1);m=samp(g,PX,PZ)/T.k+T.dy;fo=samp(d_out,PX,PZ);inside=(X2>-1400)&(PX>D['x0'])&(PX<D['x0']+D['g'].shape[1]*D['cell'])&(PZ>D['z0'])&(PZ<D['z0']+D['g'].shape[0]*D['cell']);k=inside&(fo<1);df=np.where(k,m-f,0.);n,dd=df.copy(),k.astype(float)
    # difference between measured and satellite terrain, spread outwards and fading over 500 m
    num,den=0,0
    for s in (2,6,16,40): a=ndi.gaussian_filter(df,s);b=ndi.gaussian_filter(k.astype(float),s);num=num+a/(s*s);den=den+b/(s*s)
    ext=num/np.maximum(den,1e-9);di=ndi.distance_transform_edt(~k)*10;h2=f+np.where(k,df,ext*np.clip(1-di/900,.0,1)+np.median(df[k])*np.clip(di/900,0,1));h2=ndi.gaussian_filter(h2,.6);sink=np.clip(samp(d_in,PX,PZ)/25,0,1)*inside;h2-=2.2*sink
    a=np.round(h2*20).astype(np.int16);b=np.round(h*100).astype(np.int16);open(out+'ground.bin','wb').write(a.tobytes()+b.tobytes())
    # plan <-> latitude/longitude through the drone's positions
    R=geo.R_;s=geo.s_;c=np.array([[T.a/T.k,-T.b/T.k],[T.b/T.k,T.a/T.k]])    # plan(x,z) -> picture(x,z)
    pts=np.array([[0,0],[600,0],[0,250],[-600,100]],float);X,Z=T.fwd(pts[:,0],pts[:,1]);v=np.c_[X,-Z];en=(s*(R@v.T)).T+geo.t_          # east, north
    A=np.c_[pts[:,0],-pts[:,1]];s2,R2,t2=geo.fit(A,en);r=np.sqrt((((s2*(R2@A.T)).T+t2-en)**2).sum(1)).max();print('map position fit %.3f m'%r,'scale %.5f'%s2)
    # squares of 50 m that lie well inside the photo model: the satellite picture is not needed sharp there
    ds=np.load('dist.npy');q=np.arange(2.5,50,5);ins=[]
    for j in range(16):
        r=''
        for i in range(32): xx,zz=np.meshgrid(-800+i*50+q,-400+j*50+q);PX,PZ=pic(xx,zz);r+='1' if samp(ds,PX,PZ).min()>16 else '0'
        ins.append(r)
    print('\n'.join(ins))
    import hashlib;J=dict(ins=ins,v=hashlib.sha1(b''.join(hashlib.sha1(open(out+k+'.bin','rb').read()).digest() for k in sorted(stat))+open(out+'ground.bin','rb').read()).hexdigest()[:8],lv=LEV,x0=X0,z0=Z0,tw=TW,t={k:v[:3] for k,v in stat.items()},gr=dict(file='ground.bin',x0=-1400,z0=-1100,s=10,w=len(x2),h=len(z2)),g5=dict(w=len(x),h=len(z),s=2.5),dates=list(dates),geo=dict(la=geo.LA0,lo=geo.LO0,mla=geo.mla,mlo=geo.mlo,t=list(map(float,t2)),r=[float(q) for q in R2.ravel()],s=float(s2),w=dict(x0=-600,s=300,d=[[3,2],[5,1],[4.5,1],[2,2.5],[.5,3]])));json.dump(J,open(out+'index.json','w'),separators=(',',':'));print('files',len(stat),'%.1f MB'%(sum(v[0] for v in stat.values())/1e6),{l:(sum(k.startswith(str(l)) for k in stat),round(sum(v[0] for k,v in stat.items() if k.startswith(str(l)))/1e6,1)) for l in range(4)})
