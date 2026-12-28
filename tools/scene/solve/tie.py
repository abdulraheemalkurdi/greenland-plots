# move the parts rigidly (with scale) so that the same spot seen from two parts coincides
import pycolmap,numpy as np,sys
from scipy.optimize import least_squares
from scipy.spatial.transform import Rotation as Ro
from cov import gnd
CAM={0:(1342.3,960,540,.0066),1:(2685.3,1920,1080,.0066),2:(1741.6,960,540,-.0517)}
def rays(uv,kind):
    f,cx,cy,k=CAM[kind];x=(uv-np.array([cx,cy]))/f;y=x.copy()
    for _ in range(6): y=x/(1+k*(y**2).sum(1))[:,None]
    d=np.c_[y,np.ones(len(y))];return d/np.linalg.norm(d,axis=1)[:,None]
kd=lambda n:2 if n.startswith('k24') else 1 if n.startswith('ph') else 0
if __name__=='__main__':
    d=np.load('poses0.npz');N=[str(x) for x in d['names']];ix={n:i for i,n in enumerate(N)};lab=d['lab'];R,C=d['R'],d['C'].copy();C[lab=='24W',1]+=35;C[lab=='24M',1]+=22.5;db=pycolmap.Database.open('db.db');ids={i.name:i.image_id for i in db.read_all_images()};nm={v:k for k,v in ids.items()}
    p,n=db.read_two_view_geometry_num_inliers();p,n=np.array(p),np.array(n);a,b=np.divmod(p,2147483647);cache={};acc=[];stat={}
    def kp(i):
        if i not in cache: cache[i]=np.asarray(db.read_keypoints(i))[:,:2]
        return cache[i]
    for i1,i2,m in zip(a,b,n):
        n1,n2=nm[int(i1)],nm[int(i2)]
        if m<12 or n1 not in ix or n2 not in ix: continue
        i,j=ix[n1],ix[n2]
        if lab[i]==lab[j]: continue
        g=db.read_two_view_geometry(int(i1),int(i2));M=np.asarray(g.inlier_matches);di=rays(kp(int(i1))[M[:,0]],kd(n1))@R[i];dj=rays(kp(int(i2))[M[:,1]],kd(n2))@R[j];w=C[j]-C[i];c=np.cross(di,dj);l=np.linalg.norm(c,axis=1)
        # nearest points on both rays
        den=1-(di*dj).sum(1)**2+1e-9;s=((w@di.T)-(di*dj).sum(1)*(w@dj.T))/den;t=((di*dj).sum(1)*(w@di.T)-(w@dj.T))/den;P=(C[i]+di*s[:,None]+C[j]+dj*t[:,None])/2;gap=np.linalg.norm(C[i]+di*s[:,None]-C[j]-dj*t[:,None],axis=1);h=P[:,1]-gnd(P[:,0],P[:,2]);ok=(s>5)&(t>5)&(s<330)&(t<330)&(gap<9)&(h>-14)&(h<24)&(l>.03);k=tuple(sorted((lab[i],lab[j])));q=stat.setdefault(k,[0,0]);q[0]+=1
        if ok.sum()>=10 and ok.mean()>.6: q[1]+=1;acc.append((i,j,di[ok],dj[ok],s[ok],t[ok],gap[ok]))
    print({str(k[0])+'-'+str(k[1]):v for k,v in stat.items()});L=sorted(set(lab));bi={x:k for k,x in enumerate(L)};print(L)
    I=np.concatenate([np.full(len(x[2]),x[0]) for x in acc]);J=np.concatenate([np.full(len(x[2]),x[1]) for x in acc]);Di=np.concatenate([x[2] for x in acc]);Dj=np.concatenate([x[3] for x in acc]);S=np.concatenate([x[4] for x in acc]);Tt=np.concatenate([x[5] for x in acc]);pair=np.concatenate([np.full(len(x[2]),k) for k,x in enumerate(acc)]);bI=np.array([bi[lab[i]] for i in I]);bJ=np.array([bi[lab[j]] for j in J]);cen=np.array([C[lab==x].mean(0) for x in L]);w=1/np.sqrt(np.bincount(pair)[pair]);free=[k for k,x in enumerate(L) if x!='E'];print(len(acc),'pairs',len(I),'matches')
    def unpack(x):
        s=np.ones(len(L));q=np.tile(np.eye(3),(len(L),1,1));t=np.zeros((len(L),3))
        for a,k in enumerate(free): v=x[7*a:7*a+7];s[k]=np.exp(v[0]*.01);q[k]=Ro.from_rotvec(v[1:4]*.01).as_matrix();t[k]=v[4:]
        return s,q,t
    def res(x,sc,raw=False):
        s,q,t=unpack(x);f=lambda P,b:s[b][:,None]*np.einsum('nij,nj->ni',q[b],P-cen[b])+cen[b]+t[b];oi,oj=f(C[I],bI),f(C[J],bJ);di=np.einsum('nij,nj->ni',q[bI],Di);dj=np.einsum('nij,nj->ni',q[bJ],Dj);c=np.cross(di,dj);l=np.linalg.norm(c,axis=1);g=((oj-oi)*c).sum(1)/l;e=g/np.sqrt((S**2+Tt**2)/2)*1342*np.minimum(1,l/.3)
        if raw: return e
        r=w*3*sc*np.arcsinh(e/sc);return np.r_[r,x.reshape(-1,7)[:,0]*2.,x.reshape(-1,7)[:,1:4].ravel()*2.,x.reshape(-1,7)[:,4:].ravel()*2.]
    x=np.zeros(7*len(free));e=np.abs(res(x,1,True));print('before: median %.1f px'%np.median(e))
    for sc in (40,15,6,3,2): x=least_squares(res,x,args=(sc,)).x;e=np.abs(res(x,1,True));print('width',sc,'median %.2f px, 75%% %.2f'%(np.median(e),np.percentile(e,75)))
    s,q,t=unpack(x);[print(L[k],'scale %.4f'%s[k],'turn %.2f deg'%np.degrees(np.linalg.norm(Ro.from_matrix(q[k]).as_rotvec())),'shift',t[k].round(2)) for k in range(len(L))]
    for k1 in range(len(L)):
        for k2 in range(k1+1,len(L)):
            m=((bI==k1)&(bJ==k2))|((bI==k2)&(bJ==k1))
            if m.any(): pe=np.array([np.median(e[pair==z]) for z in np.unique(pair[m])]);print(L[k1],L[k2],len(pe),'pairs',m.sum(),'matches; median per pair %.1f, 80%% %.1f'%(np.median(pe),np.percentile(pe,80)))
    b=np.array([bi[x] for x in lab]);C1=s[b][:,None]*np.einsum('nij,nj->ni',q[b],C-cen[b])+cen[b]+t[b];R1=np.einsum('nij,nkj->nik',R,q[b]);good=np.array([np.median(e[pair==k]) for k in range(len(acc))]);bad=[(N[acc[k][0]],N[acc[k][1]]) for k in range(len(acc)) if good[k]>8]
    np.savez('poses1.npz',names=d['names'],lab=lab,R=R1,C=C1);print('pairs that still disagree:',len(bad))
