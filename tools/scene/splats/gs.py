import ctypes as ct,numpy as np,os
L=ct.CDLL('/home/claude/gs/libsplat.so');vp=ct.c_void_p
class Opt(ct.Structure): _fields_=[('lr',ct.c_float*16),('b1',ct.c_float),('b2',ct.c_float),('tb',ct.c_float*1024),('stat',ct.c_int)]
L.mod_new.restype=vp;L.ctx_new.restype=vp;L.mod_ptr.restype=vp;L.mod_ptr.argtypes=[vp,ct.c_int];L.mod_set.argtypes=[vp,ct.c_int];L.mod_boxes.argtypes=[vp]
L.train.argtypes=[vp,vp,vp,ct.c_int,ct.c_int,vp,vp,vp,ct.c_float,vp,vp,ct.c_float,vp,vp,vp,vp];L.render.argtypes=[vp,vp,vp,ct.c_int,ct.c_int,vp,ct.c_float,vp,vp];L.probe.restype=ct.c_double;L.probe.argtypes=[vp,vp,vp,ct.c_int,ct.c_int,vp,vp,ct.c_int,vp]
def P(a): return a.ctypes.data_as(vp)
class Model:
    def __init__(s,cap): s.cap=cap;s.h=L.mod_new(cap);A=lambda k,n:np.ctypeslib.as_array(ct.cast(L.mod_ptr(s.h,k),ct.POINTER(ct.c_float)),shape=n);s.P,s.M,s.V=[A(k,(cap,16)) for k in(0,1,2)];s.cnt,s.acc,s.num=[A(k,(cap,)) for k in(3,4,5)];s.n=0
    def set(s,p):
        n=len(p);assert n<=s.cap;s.P[:n]=p;s.M[:n]=0;s.V[:n]=0;s.cnt[:n]=0;s.acc[:n]=0;s.num[:n]=0;s.n=n;L.mod_set(s.h,n);L.mod_boxes(s.h)
    def sized(s,n): s.n=n;L.mod_set(s.h,n);L.mod_boxes(s.h)
def opt(lr,b1=.9,b2=.99):
    o=Opt();o.b1,o.b2=b1,b2
    for i,v in enumerate(lr): o.lr[i]=v
    t=np.arange(1,1025);v=np.sqrt(1-b2**t)/(1-b1**t) if b1>0 else np.ones(1024)
    for i in range(1024): o.tb[i]=v[i]
    return o
