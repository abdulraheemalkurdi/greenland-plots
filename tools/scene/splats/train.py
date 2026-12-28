import time,threading,queue,sys,json,os
from gs import *
from data import *
import argparse
A=argparse.ArgumentParser();A.add_argument('--p0',default='p0.npy');A.add_argument('--out',default='run1');A.add_argument('--n',type=int,default=12000);A.add_argument('--half',type=int,default=1200);A.add_argument('--cap',type=int,default=4000000);A.add_argument('--start',type=int,default=0);A.add_argument('--dens',type=float,default=.62);A.add_argument('--th',type=float,default=1.0);A.add_argument('--stop',type=int,default=0);a=A.parse_args()
os.makedirs(a.out,exist_ok=True);LOG=open(a.out+'/log.txt','a')
def say(*x): s=' '.join(str(q) for q in x);print(s,flush=True);LOG.write(s+'\n');LOG.flush()
ix={int(i):k for k,i in enumerate(IDS)};k0=[int(i) for i in IDS if V.kind[i]==0];hold=set(k0[20::60]);tr=[int(i) for i in IDS if USE[ix[int(i)]]>.05 and int(i) not in hold]
w_=np.array([2.2 if V.kind[i]==1 else 1. if V.kind[i]==0 else .8 for i in tr]);say('teaching pictures',len(tr),'held back',len(hold),'steps',a.n)
rng=np.random.default_rng(5+a.start);m=Model(a.cap+60000);m.set(np.load(a.p0));c=L.ctx_new();EX={};E=np.tile(np.array([1,1,1,0,0,0],np.float32),(len(V.names),1));EM=np.zeros((len(V.names),6));EV=EM.copy();ET=np.zeros(len(V.names))
if a.start and os.path.exists(a.out+'/ex.npy'): E[:]=np.load(a.out+'/ex.npy')
Q=queue.Queue(6);end=[False]
def feed():
    r=np.random.default_rng(100+a.start);it=a.start
    while it<a.n and not end[0]:
        ep=r.permutation(np.repeat(tr,np.floor(w_+r.random(len(tr))).astype(int)))
        for i in ep:
            if it>=a.n or end[0]: break
            Q.put((int(i),1 if it>=a.half else 2)+load(int(i),1 if it>=a.half else 2,r));it+=1
    Q.put(None)
th=threading.Thread(target=feed,daemon=True);th.start()
def morton(x):
    v=((x-x.min(0))/1.).astype(np.uint64)
    def sp(a):
        for s,k in ((32,0x1f00000000ffff),(16,0x1f0000ff0000ff),(8,0x100f00f00f00f00f),(4,0x10c30c30c30c30c3),(2,0x1249249249249249)): a=(a|(a<<np.uint64(s)))&np.uint64(k)
        return a
    return sp(v[:,0])|(sp(v[:,1])<<np.uint64(1))|(sp(v[:,2])<<np.uint64(2))
def rot(q):
    q=q/np.linalg.norm(q,axis=1)[:,None];w,x,y,z=q.T;return np.stack([1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y),2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x),2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)],-1).reshape(-1,3,3)
def tidy(it,split=True):
    n=m.n;p=m.P[:n];o=1/(1+np.exp(-p[:,10]));g=m.acc[:n]/np.maximum(m.num[:n],1);seen=m.num[:n]>=3;big=p[:,3:6].max(1);kill=(o<.02)|(big>np.log(np.maximum(9.,2.5*p[:,15])))|((m.cnt[:n]<1)&(it>a.start+2600));add=np.zeros(0,int);room=a.cap-(n-kill.sum())
    if split and room>1000:
        g=np.where(seen&~kill,g*np.sqrt(np.clip(np.exp(big)/.3,.25,3)),0);k=min(int(room),int(.055*n));t=max(a.th,np.partition(g,n-k)[n-k]);add=np.flatnonzero(g>t)
    keep=np.flatnonzero(~kill);out=[p[keep]];M_=[m.M[keep]];V_=[m.V[keep]];ct=[m.cnt[keep]]
    if len(add):
        q=p[add].copy();R=rot(q[:,6:10]);ax=q[:,3:6].argmax(1);s=np.exp(q[np.arange(len(q)),3+ax]);d=R[np.arange(len(q)),:,ax]*(s*.62)[:,None];b=q.copy();b[:,:3]+=d
        # the parent becomes the other half
        pos=np.full(n,-1);pos[keep]=np.arange(len(keep));j=pos[add];out[0][j,:3]-=d
        for e in (b,):
            e[np.arange(len(q)),3+ax]+=np.log(.62);oo=np.clip(1/(1+np.exp(-e[:,10]))*.9,.03,.97);e[:,10]=np.log(oo/(1-oo))
        out[0][j,3+ax]+=np.log(.62);out[0][j,10]=b[:,10];M_[0][j]=0;V_[0][j]=0;ct[0][j]=0;out.append(b);M_.append(np.zeros_like(b));V_.append(np.zeros_like(b));ct.append(np.zeros(len(b),np.float32))
    p=np.concatenate(out);M=np.concatenate(M_);Vv=np.concatenate(V_);ct=np.concatenate(ct);s=np.sort(p[:,3:6],1);lim=s[:,1]+np.log(9.);p[:,3:6]=np.maximum(np.minimum(np.minimum(p[:,3:6],lim[:,None]),np.log(np.maximum(8.,2.*p[:,15]))[:,None]),-4.4);p[:,6:10]/=np.linalg.norm(p[:,6:10],axis=1)[:,None];p[:,10]=np.clip(p[:,10],-7,7);p[:,11:14]=np.clip(p[:,11:14],-.05,1.05)
    r=np.argsort(morton(p[:,:3]),kind='stable');nn=len(p);m.P[:nn]=p[r];m.M[:nn]=M[r];m.V[:nn]=Vv[r];m.cnt[:nn]=ct[r];m.acc[:nn]=0;m.num[:nn]=0;m.sized(nn);return int(kill.sum()),len(add)
def look(ids,save=None):
    ps=[]
    for j,i in enumerate(ids):
        im,ms,_,_=load(i,1);o=np.zeros((1088,1920,3),np.uint8);bg=BG[ix[i]].astype(np.float32);L.render(m.h,c,P(cam_of(i,1920,1088)),1920,1088,P(bg),6500.,P(o),None);k=ms>0;x=o[k].astype(np.float32);y=im[k].astype(np.float32);A_=np.array([np.polyfit(x[::50,q],y[::50,q],1) for q in range(3)]);x=x*A_[:,0]+A_[:,1];ps.append(10*np.log10(255**2/((x-y)**2).mean()))
        if save and j<4: cv2.imwrite('%s_%d.jpg'%(save,i),np.vstack([o,im]),[1,90])
    return np.array(ps)
H=sorted(hold);tm=np.zeros(5);t0=time.time();lp=[];nv=0;stat=time.time();it=a.start;dens_end=int(a.n*a.dens)
while True:
    q=Q.get()
    if q is None: break
    i,res,im,ms,(ox,oy),zm=q;x=it/a.n;full=.1**x;w,h=(1920,1088) if res==1 else (960,544);o=opt([.005*full]*3+[.006*(.4**x)]*3+[.002*(.3**x)]*4+[.035*(.5**x)]+[.004*(.2**x)]*3+[0,0]) if it%50==0 or it==a.start else o;o.stat=1 if it<dens_end else 0
    if zm==2: cam=cam_of(i,3840,2176);cam[13]-=ox;cam[14]-=oy
    else: cam=cam_of(i,w,h)
    eg=np.zeros(6);out=np.zeros(4);bg=BG[ix[i]].astype(np.float32)
    # a different colour behind the land at every step: the ground must not let the sky shine through
    if rng.random()<.85:
        im=np.array(im);b8=rng.integers(0,256,3).astype(np.uint8);sk=ms==110
        if sk.any(): d=np.abs(im.astype(np.int16)-(BG[ix[i]]*255).astype(np.int16)).max(2);im[sk&(d<46)]=b8
        bg=(b8/255.).astype(np.float32)
    nv+=L.train(m.h,c,P(cam),w,h,P(im),P(ms),P(bg),6500.,P(E[i]),P(eg),.2,ct.byref(o),None,P(out),P(tm));lp.append(10*np.log10(3*out[2]/max(out[1],1e-9)))
    ET[i]+=1;EM[i]=.8*EM[i]+.2*eg;EV[i]=.95*EV[i]+.05*eg*eg;st=EM[i]/(1-.8**ET[i])/(np.sqrt(EV[i]/(1-.95**ET[i]))+1e-9);E[i]-=(st*np.array([.006]*3+[.003]*3)*(.3**x)).astype(np.float32);E[i]+=(np.array([1,1,1,0,0,0])-E[i])*.02;it+=1
    if it%200==0:
        L.mod_boxes(m.h)
    if it%400==0 and it<=dens_end and it-a.start>=600: kl,ad=tidy(it);say('  step',it,'removed',kl,'added',ad,'now %.2f M'%(m.n/1e6))
    if it%500==0: say(it,'psnr %.2f'%np.mean(lp[-500:]),'visible %.0fk'%(nv/500/1e3),'ms',(tm/500*1e3).round().astype(int).tolist(),'%.0f ms/step'%((time.time()-stat)/500*1e3),'%.0f min'%((time.time()-t0)/60));tm[:]=0;nv=0;stat=time.time()
    if it%2000==0 or it==a.n or (a.stop and it==a.stop):
        if it>dens_end: kl,_=tidy(it,False)
        np.save(a.out+'/ck.npy',m.P[:m.n]);np.save(a.out+'/ex.npy',E);json.dump(dict(it=it,n=m.n),open(a.out+'/ck.json','w'));ps=look(H[::3],a.out+'/v%05d'%it if it%4000==0 or it==a.n or a.stop else None);say('== step',it,'held-back pictures: psnr %.2f'%ps.mean(),ps.round(1).tolist());stat=time.time()
    if a.stop and it==a.stop: end[0]=True;break
say('done %.0f min'%((time.time()-t0)/60),m.n)
