# exact camera path of each web clip: follow the known 3D points from frame to frame and solve the camera for every frame
import numpy as np,cv2,sys,json,time
from scipy.signal import savgol_filter
from scipy.spatial.transform import Rotation as Ro,Slerp
FL=[('0286',40,794),('0401',60,800),('0316',900,800),('0410',640,504),('0293',100,800),('0280',40,800),('0329',150,800),('0388',60,800),('0362',80,700),('0269',800,800),('0345',4,620),('0350',4,456)]
def run(d,k,f0,n,out):
    names=[str(s) for s in d['names']];key=sorted((int(s[-9:-4]),i) for i,s in enumerate(names) if s.startswith('im/') and s[3:].split('_')[1]==k);key=[(f-f0,i) for f,i in key if -40<=f-f0<n+40];oi=d['oi'];o=np.argsort(oi,kind='stable');s=np.searchsorted(oi[o],np.arange(len(names)+1));K=d['K'];q=.5
    ks=np.array([f for f,_ in key]);print(k,len(key),'known frames, spacing',np.median(np.diff(ks)))
    cap=cv2.VideoCapture('fl/f%s.h.mp4'%k);G=[]
    for j in range(n):
        ok,a=cap.read()
        if not ok: break
        G.append(cv2.resize(cv2.cvtColor(a,cv2.COLOR_BGR2GRAY),(960,540),interpolation=cv2.INTER_AREA))
    n=len(G);obs=[[] for _ in range(n)];lk=dict(winSize=(19,19),maxLevel=3,criteria=(3,25,.01));t=time.time()
    for a,(f,i) in enumerate(key):
        if not 0<=f<n: continue
        e=o[s[i]:s[i+1]];uv=d['uv'][e];X=d['X'][d['op'][e]];er=d['E'][d['op'][e]];m=er<1.2;uv,X=uv[m],X[m]
        if len(uv)<30: continue
        obs[f].append((uv,X));lo=max(0,key[a-1][0]+1 if a else 0);hi=min(n-1,key[a+1][0]-1 if a+1<len(key) else n-1)
        for st,end in ((1,hi),(-1,lo)):
            p=(uv*q-.25).astype(np.float32)[:,None];c=X;j=f
            while j!=end and (end-f)*st>0:
                p2,ok,_=cv2.calcOpticalFlowPyrLK(G[j],G[j+st],p,None,**lk);b,ok2,_=cv2.calcOpticalFlowPyrLK(G[j+st],G[j],p2,None,**lk);g=(ok[:,0]>0)&(ok2[:,0]>0)&(np.linalg.norm((b-p)[:,0],axis=1)<.35)&(p2[:,0,0]>3)&(p2[:,0,1]>3)&(p2[:,0,0]<956)&(p2[:,0,1]<536);p,c=p2[g],c[g];j+=st
                if len(p)<25: break
                obs[j].append(((p[:,0]+.25)/q,c))
    kk=[i for f,i in key];kf=np.array([f for f,i in key],float);R0=Ro.from_matrix(d['R'][kk]);sl=Slerp(kf,R0);C=-np.einsum('nji,nj->ni',d['R'][kk],d['t'][kk]);cam=K[kk[0]];A=np.array([[cam[0],0,cam[1]],[0,cam[0],cam[2]],[0,0,1.]]);D=np.array([cam[3],0,0,0,0]);RR=np.zeros((n,3,3));CC=np.zeros((n,3));cnt=np.zeros(n,int);rms=np.zeros(n)
    for j in range(n):
        x=np.clip(j,kf[0],kf[-1]);R1=sl(x).as_matrix();c1=np.array([np.interp(x,kf,C[:,a]) for a in range(3)]);RR[j]=R1;CC[j]=c1
        if not obs[j]: continue
        uv=np.concatenate([a for a,_ in obs[j]]);X=np.concatenate([b for _,b in obs[j]]).astype(np.float64);rv=cv2.Rodrigues(R1)[0];tv=-R1@c1
        for th in (12,4,2.2):
            pr=cv2.projectPoints(X,rv,tv,A,D)[0][:,0];e=np.linalg.norm(pr-uv,axis=1);m=e<th
            if m.sum()<20: break
            ok,rv,tv=cv2.solvePnP(X[m],uv[m].astype(np.float64),A,D,np.array(rv,np.float64).reshape(3,1),np.array(tv,np.float64).reshape(3,1),True,cv2.SOLVEPNP_ITERATIVE)
        pr=cv2.projectPoints(X,rv,tv,A,D)[0][:,0];e=np.linalg.norm(pr-uv,axis=1);m=e<2.5;cnt[j]=m.sum();rms[j]=np.sqrt((e[m]**2).mean()) if m.any() else 9;R=cv2.Rodrigues(rv)[0]
        if cnt[j]>=20: RR[j]=R;CC[j]=(-R.T@np.asarray(tv).reshape(3))
    Q=Ro.from_matrix(RR).as_quat()
    for j in range(1,n):
        if Q[j]@Q[j-1]<0: Q[j]*=-1
    Qs=savgol_filter(Q,9,2,axis=0);Qs/=np.linalg.norm(Qs,axis=1)[:,None];Cs=savgol_filter(CC,15,2,axis=0);dv=np.degrees((Ro.from_quat(Q)*Ro.from_quat(Qs).inv()).magnitude());print('  points per frame',np.percentile(cnt,[1,50]),'fit %.2f px'%np.median(rms),'smoothing moved %.3f deg, %.2f m (95%%)'%(np.percentile(dv,95),np.percentile(np.linalg.norm(CC-Cs,axis=1),95)),'%.0fs'%(time.time()-t));out[k]=dict(q=Qs,c=Cs,cam=cam,cnt=cnt,f0=f0)
if __name__=='__main__':
    d=np.load('cams.npz');out={}
    for k,f0,n in FL: run(d,k,f0,n,out)
    np.savez('flights.npz',**{k+'_'+a:v[a] for k,v in out.items() for a in v})
