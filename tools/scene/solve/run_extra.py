import numpy as np,time,pickle
from dense import *
V=Views('cams.npz');gr=Ground('dtm1.npz');cnt=np.load('cnt.npy');new=pickle.load(open('new.pkl','rb'));t=time.time();run(V,new,cnt,gr,out='d');print('distances done %.0fs'%(time.time()-t),flush=True)
