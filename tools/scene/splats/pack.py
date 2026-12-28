# splats -> small files for the page. 16 bytes per splat on the graphics card, about 10 on the way
import numpy as np,sys,os,zlib,json
sys.path.insert(0,'/home/claude/real')
from scipy.spatial.transform import Rotation as Ro
_c=os.getcwd();os.chdir('/home/claude/real')
from maketiles import Reg
T=Reg();os.chdir(_c)
SL,SH=-4.6,4.5                                   # log size range on 7 bits
def plan(p,E=None):
    p=p[np.isfinite(p).all(1)].copy();o=1/(1+np.exp(-p[:,10]));p=p[o>.02];q=p[:,6:10]/np.linalg.norm(p[:,6:10],axis=1)[:,None];P=T.plan(p[:,:3].astype(np.float64));R0=np.array([[T.a/T.k,0,T.b/T.k],[0,1,0],[-T.b/T.k,0,T.a/T.k]])
    R=Ro.from_quat(q[:,[1,2,3,0]]).as_matrix();R=np.einsum('ij,njk->nik',R0,R);s=p[:,3:6]-np.log(T.k);w=np.argsort(-s,1);s=np.take_along_axis(s,w,1);R=np.take_along_axis(R,w[:,None,:].repeat(3,1),2);R[np.linalg.det(R)<0,:,1]*=-1
    # nearly round in its plane: the turn within the plane means nothing, use the plainest one
    rd=(s[:,0]-s[:,1])<.12;n=R[:,:,2].copy();f=n[:,1]<0;n[f]*=-1;v=np.cross(np.tile([0,1.,0],(len(n),1)),n);c=n[:,1];l=np.linalg.norm(v,axis=1);ang=np.arctan2(l,c);ax=np.where(l[:,None]>1e-6,v/np.maximum(l,1e-9)[:,None],[1.,0,0]);B=Ro.from_rotvec(ax*ang[:,None]).as_matrix();Z=np.stack([B[:,:,0],-B[:,:,2],B[:,:,1]],2);Z[np.linalg.det(Z)<0,:,1]*=-1;R[rd]=Z[rd];sm=(s[:,0]+s[:,1])/2;s[rd,0]=sm[rd];s[rd,1]=sm[rd]
    q=Ro.from_matrix(R).as_quat();c=p[:,[13,12,11]]
    if E is not None: c=c*E[:3][::-1]+E[3:][::-1]
    return dict(p=P,s=s,q=q,c=np.clip(c,0,1),o=np.clip(1/(1+np.exp(-p[:,10])),0,1),f=p[:,14],sp=p[:,15])
def sel(d,k): return {a:b[k] for a,b in d.items()}
def morton(v):
    v=v.astype(np.uint64)
    def sp(a):
        for s,k in ((32,0x1f00000000ffff),(16,0x1f0000ff0000ff),(8,0x100f00f00f00f00f),(4,0x10c30c30c30c30c3),(2,0x1249249249249249)): a=(a|(a<<np.uint64(s)))&np.uint64(k)
        return a
    return sp(v[:,0])|(sp(v[:,2])<<np.uint64(1))|(sp(v[:,1])<<np.uint64(2))
def enc(d,o,e,keep=False):                                  # o: origin, e: edge length of the box. returns bytes
    v=np.clip(np.round((d['p']-o)/e*65535),0,65535).astype(np.int64);v=np.round(v/4).astype(np.int64)*4;v=np.minimum(v,65535);r=np.arange(len(v)) if keep else np.argsort(morton(v>>3),kind='stable');v=v[r];s=np.clip(np.round((d['s'][r]-SL)/(SH-SL)*127),0,127).astype(np.uint8);q=d['q'][r];i=np.abs(q).argmax(1);n=np.arange(len(q));q=q*np.sign(q[n,i])[:,None];w=np.array([[1,2,3],[0,2,3],[0,1,3],[0,1,2]])[i];a=np.clip(np.round((np.take_along_axis(q,w,1)/.70710678*.5+.5)*255.5),0,255).astype(np.int64)*2+1;a=np.minimum(a,511)
    c=np.round(d['c'][r]*255).astype(np.int64);op=np.clip(np.round(d['o'][r]*63),1,63).astype(np.uint8);D=np.diff(v,axis=0,prepend=0)&65535;pl=[]
    for k in range(3): z=np.where(D[:,k]>=32768,((65535-D[:,k])<<1)|1,D[:,k]<<1)&65535;pl+=[z&255,z>>8]
    g=np.diff(c[:,1],prepend=0)&255;rg=(c[:,0]-c[:,1])&255;bg=(c[:,2]-c[:,1])&255;rg=np.diff(rg,prepend=0)&255;bg=np.diff(bg,prepend=0)&255
    zz=lambda x:np.where(x>127,((255-x)<<1)|1,x<<1)&255
    pl+=[s[:,0],s[:,1],s[:,2],a[:,0]&255,a[:,1]&255,a[:,2]&255,i|((a[:,0]>>8)<<2)|((a[:,1]>>8)<<3)|((a[:,2]>>8)<<4),zz(g),zz(rg),zz(bg),op]
    b=np.concatenate([np.asarray(x).astype(np.uint8) for x in pl]);co=zlib.compressobj(9,zlib.DEFLATED,-15,9);z=co.compress(b.tobytes())+co.flush();return z,[len(zlib.compress(np.asarray(x).astype(np.uint8).tobytes(),9)) for x in pl]
if __name__=='__main__':
    p=np.load(sys.argv[1]);d=plan(p);print(len(p),'->',len(d['p']));P=d['p'];k=(abs(P[:,0]-300)<32)&(abs(P[:,2]-50)<32);t=sel(d,k);z,L=enc(t,np.array([268.,-10,18]),64.);n=k.sum();print('tile',n,'bytes per splat %.2f'%(len(z)/n),(np.array(L)/n).round(2).tolist())
