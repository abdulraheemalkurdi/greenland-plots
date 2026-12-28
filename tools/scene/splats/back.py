# under the ground: a plain layer wherever the drone never saw the soil (behind trees and walls, and out in the country), so that no sky shows through
import sys,pickle,json,cv2,numpy as np
from pr import *;from cmap import E_of,apply;from hs_common import load_h,gnd
from scipy import ndimage as ndi
from scipy.spatial.transform import Rotation as Ro
def sat(x,z):                                      # satellite colours for plan metres
    g=json.load(open('/home/claude/next/site/real/index.json'))['geo'];a,b=x*g['s'],-z*g['s'];r,t=g['r'],g['t'];e=a*r[0]+b*r[1]+t[0];n=a*r[2]+b*r[3]+t[1];la=g['la']+n/g['mla'];lo=g['lo']+e/g['mlo'];N=512*2**21;X=(lo+180)/360*N-(35.8427+180)/360*N;m=lambda q:(1-np.arcsinh(np.tan(np.radians(q)))/np.pi)/2*N;Y=m(la)-m(31.8557);o=np.zeros(x.shape+(3,),np.float32);done=np.zeros(x.shape,bool)
    for f,s,hw in (('z16',32,640),('z14',128,500),('z11',2**9.5,500)):
        im=cv2.imread('/home/claude/greenland-plots/sat/%s.webp'%f);im=cv2.GaussianBlur(im,(0,0),1.2 if f=='z16' else .6);u=(X/s+hw).astype(np.float32);v=(Y/s+hw).astype(np.float32);k=(u>3)&(v>3)&(u<im.shape[1]-4)&(v<im.shape[0]-(28 if f!='z11' else 40))&~done;c=cv2.remap(im,u,v,cv2.INTER_LINEAR);o[k]=c[k];done|=k
    return o[:,:,::-1]/255.,done
F20=np.load('/home/claude/next/data/far20.npy')-60
def terrain(d,G):
    P,sp=d['p'],d['sp'];g=30.;n=341;ax=(np.arange(n)-170)*g;x,z=np.meshgrid(ax,ax);k=(sp>3.1)&(d['o']>.3);i=((P[k,0]/g)+170).round().astype(int);j=((P[k,2]/g)+170).round().astype(int);q=(i>=0)&(j>=0)&(i<n)&(j<n);S=np.zeros((n,n));W=S.copy();w=d['o'][k][q];np.add.at(S,(j[q],i[q]),P[k,1][q]*w);np.add.at(W,(j[q],i[q]),w);nu,de=S*0,S*0
    for s in (.8,1.6,3.2,6.4,14): a=ndi.gaussian_filter(S,s);b=ndi.gaussian_filter(W,s);nu+=a/s**3;de+=b/s**3
    H=nu/np.maximum(de,1e-12);f=lambda X,Z:ndi.map_coordinates(H,[Z/g+170,X/g+170],order=1,mode='nearest')
    def h(X,Z):
        X,Z=np.asarray(X,float),np.asarray(Z,float);y=f(X,Z);d_=np.maximum(abs(X)-800,abs(Z)-300);a=ndi.map_coordinates(F20,[(Z+1100)/20,(X+1400)/20],order=1,mode='nearest');in2=(abs(X)<1350)&(abs(Z)<1050);t=np.clip(d_/250,0,1);y=np.where(in2,a*(1-t)+y*t,y);k=(abs(X)<815)&(abs(Z)<315);y=np.where(k,gnd(G,X,Z),y);return y
    return h
def make(d):
    G,_=load_h();P=d['p'];s=np.exp(d['s']);h=terrain(d,G);out=[]
    # what of the soil is really there, seen from straight above: drawn before black and before white
    y=h(P[:,0],P[:,2]);lw=(P[:,1]<y+1.4)|(d['sp']>3.1);W,H=2048,1792;px=1.5;x0,z0=-1536.,-1344.;S_=Scene(to16(sel(d,lw)));D_=24000.;Rm=np.array([[1,0,0],[0,0,1],[0,-1,0]],float);cam=np.r_[Rm.ravel(),-Rm@np.array([0,D_,0]),[(D_-10)/px,W/2,H/2]].astype(np.float32);b0=S_.shot(cam,W,H,(0,0,0),40000.).astype(np.float32);b1=S_.shot(cam,W,H,(1,1,1),40000.).astype(np.float32);al=1-(b1-b0).mean(2)/255;col=b0[:,:,::-1]/255.;del S_
    # colours: the scene's own, smoothed, and where it has none the satellite's in the scene's tone
    X,Z=np.meshgrid(x0+(np.arange(W)+.5)*px,z0+(np.arange(H)+.5)*px);bl=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s);sm=lambda s:bl(col,s)/np.maximum(bl(al,s),.03)[:,:,None];c1,c2=sm(2.),sm(7.);w1=np.clip((bl(al,2.)-.5)/.4,0,1)[:,:,None];w2=np.clip((bl(al,7.)-.3)/.4,0,1)[:,:,None]
    st,_=sat(X,Z);k=(w1[:,:,0]>.8)&(np.hypot(X,Z)<1300);k[::2]=False;k[:,::2]=False;F=np.c_[np.ones(k.sum()),st[k]];A=np.linalg.lstsq(F,c1[k],rcond=None)[0];tone=lambda q:np.clip(np.c_[np.ones(q[:,:,0].size),q.reshape(-1,3)]@A,0,1).reshape(q.shape).astype(np.float32);sc=tone(st);C=c1*w1+(1-w1)*(c2*w2*.6+sc*(1-w2*.6))
    def layer(x,z,cell,sk,c):
        n=len(x);y=h(x,z);e=cell/2;dx=(h(x+e,z)-h(x-e,z))/cell;dz=(h(x,z+e)-h(x,z-e))/cell;nn=np.stack([-dx,np.ones(n),-dz],1);nn/=np.linalg.norm(nn,axis=1)[:,None];a=np.cross(nn,[0,0,1.]);a/=np.linalg.norm(a,axis=1)[:,None];b=np.cross(nn,a);q=Ro.from_matrix(np.stack([a,b,nn],-1)).as_quat();out.append(dict(p=np.c_[x,y-sk,z],s=np.log(np.tile([cell*.66,cell*.66,.02*cell],(n,1))),q=q,c=c.astype(np.float32),o=np.full(n,.99),sp=np.full(n,max(cell,4.6) if cell>3 else 3.),f=np.zeros(n)))
    at=lambda im,x,z:cv2.remap(im,((x-x0)/px-.5).astype(np.float32),((z-z0)/px-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    thin=1-al;core=(abs(X)<900)&(abs(Z)<430);dens=bl(al,24)                          # the well covered core: only its gaps
    x,z=np.meshgrid(np.arange(-930,930,2.6),np.arange(-460,460,2.6));g=at(cv2.dilate(bl(thin,1.2),np.ones((3,3))),x,z);k=(g>.30)&(at(dens,x,z)>.80);sk=np.where(at(bl(al,1.),x,z)<.3,.10,.7);layer(x[k],z[k],2.6,sk[k],at(C,x,z)[k]);n1=int(k.sum())
    # and a deeper, wider one under all the rest of it: what shines through a thin spot has to be land, not sky
    x,z=np.meshgrid(np.arange(-940,940,5.2),np.arange(-470,470,5.2));k=(at(dens,x,z)>.72)&(at(cv2.erode(bl(thin,1.2),np.ones((3,3))),x,z)<.45);layer(x[k],z[k],5.2,np.full(int(k.sum()),1.7),at(cv2.GaussianBlur(C,(0,0),1.3),x,z)[k]);out[-1]['sp'][:]=3.;n1b=int(k.sum())
    x,z=np.meshgrid(np.arange(-1500,1500,6.),np.arange(-1300,1300,6.));r=np.hypot(x*.8,z);k=(r<1000)&(at(dens,x,z)<=.80);layer(x[k],z[k],6.,np.full(k.sum(),.8),at(cv2.GaussianBlur(C,(0,0),1.6),x,z)[k]);n2=int(k.sum())
    x,z=np.meshgrid(np.arange(-1520,1520,13.),np.arange(-1330,1330,13.));r=np.hypot(x*.8,z);k=(r>=985);layer(x[k],z[k],13.,np.full(k.sum(),2.5),at(cv2.GaussianBlur(C,(0,0),3.5),x,z)[k]);n3=int(k.sum())
    x,z=np.meshgrid(np.arange(-5000,5000,60.),np.arange(-5000,5000,60.));k=~((abs(x)<1500)&(abs(z)<1310))&(np.hypot(x,z)<5000);c=tone(sat(x,z)[0]);layer(x[k],z[k],60.,np.full(k.sum(),9.),c[k]);print('gaps',n1,'under all',n1b,'near country',n2,'farther',n3,'far',int(k.sum()))
    cv2.imwrite('/tmp/v.jpg',np.hstack([(np.dstack([al]*3)*255).astype(np.uint8)[::2,::2],(np.clip(C,0,1)[:,:,::-1]*255).astype(np.uint8)[::2,::2]]),[1,85]);return {k:np.concatenate([o[k] for o in out]) for k in out[0]}
if __name__=='__main__': d=plan(np.load(sys.argv[1]),E_of(sys.argv[1]));d['c']=apply(np.load('cmap.npy'),d['c']);b=make(d);pickle.dump(b,open('back.pkl','wb'))
