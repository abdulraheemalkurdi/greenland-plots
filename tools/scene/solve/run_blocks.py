import pickle,numpy as np,time,sys
from view import *
from run_mesh import *
D=pickle.load(open('ground.pkl','rb'));V=Views('cams.npz');refs,h26,h24,r26,r24=pickle.load(open('refs.pkl','rb'));A,A26,A24=pickle.load(open('used.pkl','rb'));t=time.time();area=(-900,900,-500,500)
only=[tuple(map(float,a.split(','))) for a in sys.argv[1:]] or None
blocks(V,A,D,area,tmp='blk2',faces=80000,err=.12,only=only);print('all blocks %.0fs'%(time.time()-t))
