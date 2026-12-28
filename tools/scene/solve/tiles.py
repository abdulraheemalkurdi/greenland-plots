# cut the surface into web tiles, lay each one out flat, and colour it from the pictures
import numpy as np,ctypes,os,sys,struct,cv2,time,json,meshoptimizer as mo
from view import *
from mesh import clip,compact,normals
L=ctypes.CDLL('/home/claude/real/c/bake.so');LV=ctypes.CDLL('/home/claude/real/c/vfill.so');P=lambda a:a.ctypes.data_as(ctypes.c_void_p)
class CV(ctypes.Structure): _fields_=[('rgb',ctypes.c_void_p),('z',ctypes.c_void_p),('cam',ctypes.c_double*16),('gain',ctypes.c_float*3),('pri',ctypes.c_float),('w',ctypes.c_int),('h',ctypes.c_int),('zw',ctypes.c_int),('zh',ctypes.c_int)]
TW=1024;MG=4                                     # texture width, margin in pixels
def adj(F,nv):
    e=np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]].astype(np.int64);k=np.minimum(e[:,0],e[:,1])*nv+np.maximum(e[:,0],e[:,1]);f=np.tile(np.arange(len(F)),3);o=np.argsort(k,kind='stable');k,f=k[o],f[o];s=k[:-1]==k[1:];return f[:-1][s],f[1:][s]
def layout(V,F,N,S,tx,tz):
    # top view for what is seen from above; walls and hidden parts get their own pieces underneath
    from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components
    k=(TW-2*MG)/S;uv=np.c_[(V[:,0]-tx)*k+MG-.5,(V[:,2]-tz)*k+MG-.5].astype(np.float32);n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);a=np.linalg.norm(n,axis=1);n/=np.maximum(a,1e-12)[:,None];a=a/2;up=n[:,1]>.36
    q=320;G=np.zeros((q*q,6),np.float32);I=np.full(q*q,-1,np.int32);T=(uv*(q/TW)).astype(np.float32);U=F[n[:,1]>.1].astype(np.int32).copy();L.gbuf(P(V),P(N),P(T),P(U),len(U),q,q,P(G),P(I),1);Y=np.where(I>=0,G[:,1],-1e9).reshape(q,q)
    c=V[F].mean(1);iu=np.clip((T[F].mean(1)+.5).astype(int),0,q-1);hid=Y[iu[:,1],iu[:,0]]-c[:,1]>.7
    lab=np.where(up&~hid,0,np.where(n[:,1]>.6,9,1+(np.round(np.degrees(np.arctan2(n[:,2],n[:,0]))/45).astype(int)%8)));lab=np.where((n[:,1]<-.75),10,lab)
    x,y=adj(F,len(V))
    for _ in range(6):                           # calm the borders between pieces
        w=np.zeros((len(F),11),np.float32);w[np.arange(len(F)),lab]=1.2;np.add.at(w,(x,lab[y]),1);np.add.at(w,(y,lab[x]),1);nl=w.argmax(1);
        ok=np.ones(len(F),bool);ph=np.radians((nl-1)*45);d=np.where(nl==0,n[:,1],np.where(nl==9,n[:,1],np.where(nl==10,-n[:,1],np.cos(ph)*n[:,0]+np.sin(ph)*n[:,2])));lab=np.where(d>.3,nl,lab)
    m=lab[x]==lab[y];nc,cc=connected_components(coo_matrix((np.ones(m.sum(),np.int8),(x[m],y[m])),shape=(len(F),len(F))),directed=False);A=np.bincount(cc,a,nc);small=(A[cc]<2.6)&(lab!=0);lab[small]=0
    out=[];side=np.flatnonzero(lab>0);boxes=[]
    if len(side):
        cc2=np.unique(cc[side],return_inverse=True)[1];o=np.argsort(cc2,kind='stable');s=np.r_[0,np.flatnonzero(np.diff(cc2[o]))+1,len(o)]
        for i,j in zip(s[:-1],s[1:]):
            fs=side[o[i:j]];l=lab[fs[0]];vs=np.unique(F[fs]);p=V[vs]
            if l in(9,10): t=np.c_[p[:,0],p[:,2]]
            else: h=np.radians((l-1)*45);t=np.c_[-np.sin(h)*p[:,0]+np.cos(h)*p[:,2],-p[:,1]]
            t=t-t.min(0);boxes.append((fs,vs,t,t.max(0)))
    rk=k*.9
    while True:                                  # shelves, tallest first; shrink if the walls need too much room
        o=sorted(range(len(boxes)),key=lambda i:-boxes[i][3][1]);cx,cy,rh=0,0,0;pos={};bad=False
        for i in o:
            w,h=np.ceil(boxes[i][3]*rk).astype(int)+5
            if w>TW: bad=True;break
            if cx+w>TW: cy+=rh;cx=rh=0
            pos[i]=(cx,cy);cx+=w;rh=max(rh,h)
        tot=cy+rh
        if not bad and tot<=TW: break
        rk*=.85
    H2=int(np.ceil(tot/64)*64) if boxes else 0
    # points used by several pieces are repeated
    VV,FF,UU=[],np.empty_like(F),[];t0=lab==0;vs=np.unique(F[t0]);mp=np.full(len(V),-1);mp[vs]=np.arange(len(vs));FF[t0]=mp[F[t0]];src=[vs];UU=[uv[vs]];b=len(vs)
    for i,(fs,vs,t,_) in enumerate(boxes): mp[vs]=np.arange(len(vs))+b;FF[fs]=mp[F[fs]];src.append(vs);UU.append((t*rk+np.array(pos[i])+2+[0,TW]).astype(np.float32));b+=len(vs)
    return np.concatenate(src),FF.astype(np.int32),np.concatenate(UU).astype(np.float32),TW+H2,lab
def fillin(im,ok):
    # colour for texels nobody saw: spread from the neighbours, coarse to fine
    lv=[(im.astype(np.float32)*ok[...,None],ok.astype(np.float32))]
    while min(lv[-1][1].shape)>2:
        a,w=lv[-1];h,q=(a.shape[0]+1)//2,(a.shape[1]+1)//2;lv.append((cv2.resize(a,(q,h),interpolation=cv2.INTER_AREA),cv2.resize(w,(q,h),interpolation=cv2.INTER_AREA)))
    c=lv[-1][0]/np.maximum(lv[-1][1],1e-6)[...,None]
    for a,w in lv[-2::-1]: u=cv2.resize(c,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_LINEAR);f=np.clip(w*4,0,1)[...,None];c=np.where(w[...,None]>1e-3,a/np.maximum(w,1e-3)[...,None],0)*f+u*(1-f)
    return np.where(ok[...,None],im,np.clip(c+.5,0,255).astype(np.uint8))
def bake(V,F,N,T,h,views,ss=2,pw=6.,txm=20.,mp=None,it=260,dark=.93):
    W2,H2=TW*ss,h*ss;t=((T+.5)*ss-.5).astype(np.float32);G=np.zeros((W2*H2,6),np.float32);I=np.full(W2*H2,-1,np.int32);L.gbuf(P(V),P(N),P(t),P(F.astype(np.int32)),len(F),W2,H2,P(G),P(I),1);o=np.zeros((H2,W2,3),np.uint8);c=np.zeros(W2*H2,np.float32)
    arr=(CV*len(views))(*views);L.bake(P(G),P(I),W2,H2,arr,len(views),ctypes.c_float(pw),ctypes.c_float(txm),P(o),P(c),None);
    f=np.ascontiguousarray(F,np.int32);m=np.arange(len(V),dtype=np.int32) if mp is None else np.ascontiguousarray(mp,np.int32)
    LV.vfill(P(G),P(I),W2*H2,P(c),P(o),P(np.ascontiguousarray(V,np.float32)),P(np.ascontiguousarray(N,np.float32)),P(f),len(f),P(m),len(V),int(m.max())+1,it,ctypes.c_float(dark));c=c.reshape(H2,W2);o=fillin(o,I.reshape(H2,W2)>=0);return cv2.resize(o,(TW,h),interpolation=cv2.INTER_AREA),cv2.resize(c,(TW,h),interpolation=cv2.INTER_AREA),(I.reshape(H2,W2)>=0)
def pack(V,F,N,T,A,h,tx,tz,S,img,q=76,skirt=1.):
    # skirts along the open edges hide hairline gaps between tiles
    e=np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]].astype(np.int64);k=e[:,0]*len(V)+e[:,1];r=e[:,1]*len(V)+e[:,0];op=e[~np.isin(k,r)];B=lambda i:(np.abs(V[i,0]-tx)<1e-3)|(np.abs(V[i,0]-tx-S)<1e-3)|(np.abs(V[i,2]-tz)<1e-3)|(np.abs(V[i,2]-tz-S)<1e-3);op=op[B(op[:,0])&B(op[:,1])]
    if len(op): u,i=np.unique(op,return_inverse=True);i=i.reshape(-1,2)+len(V);W=V[u].copy();W[:,1]-=skirt;V=np.r_[V,W];N=np.r_[N,N[u]];T=np.r_[T,T[u]];A=np.r_[A,A[u]];F=np.r_[F,np.c_[op[:,0],i[:,0],op[:,1]],np.c_[op[:,1],i[:,0],i[:,1]]].astype(np.int32)
    U=.0125 if S<=100 else .025 if S<=200 else .05;y0=float(np.floor(V[:,1].min()/U)*U);vb=np.zeros(len(V),dtype=[('p','<u2',4),('n','i1',4),('t','<u2',2)]);vb['p'][:,0]=np.round((V[:,0]-tx+2)/U);vb['p'][:,1]=np.round((V[:,1]-y0)/U);vb['p'][:,2]=np.round((V[:,2]-tz+2)/U);vb['p'][:,3]=np.round(np.clip(A,0,1)*31);vb['n'][:,:3]=np.round(N*15);vb['t'][:,0]=np.round((T[:,0]+.5)*4);vb['t'][:,1]=np.round((T[:,1]+.5)*4)
    ix=F.ravel().astype(np.uint32);d=np.zeros_like(ix);mo.optimize_vertex_cache(d,ix,vertex_count=len(vb));raw=np.frombuffer(vb.tobytes(),np.uint8).reshape(len(vb),16).copy();o=np.zeros_like(raw);n=mo.optimize_vertex_fetch(o,d,raw,vertex_count=len(vb),vertex_size=16) if True else 0
    eb=mo.encode_vertex_buffer(o,len(vb),16);ei=mo.encode_index_buffer(d,len(d),len(vb));eb,ei=bytes(eb),bytes(ei);pad=lambda b:b+b'\0'*(-len(b)%4);ok,w=cv2.imencode('.webp',img,[cv2.IMWRITE_WEBP_QUALITY,q]);w=w.tobytes()
    return struct.pack('<8I2f',0x4c524731,len(vb),len(d),len(eb),len(ei),TW,h,len(w),y0,U)+pad(eb)+pad(ei)+w,len(eb),len(ei),len(w)
