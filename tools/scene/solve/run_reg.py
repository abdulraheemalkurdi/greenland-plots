import pickle,numpy as np,cv2,time,os
from view import *
from ortho import *
D=pickle.load(open('ground.pkl','rb'));V=Views('cams.npz');refs,h26,h24,r26,r24=pickle.load(open('refs.pkl','rb'));box=(-860,860,-420,420);px=.15
top=np.where(np.isfinite(D['top']),D['top'],D['g']);h=np.where((top-D['g'])>.7,top,D['g']).astype(np.float32)
if not os.path.exists('ortho.npz'):
    O,Cn=ortho(V,r26+r24,D,box,px,heights=h);np.savez('ortho.npz',O=O,C=Cn)
O,Cn=[np.load('ortho.npz')[k] for k in 'OC'];cv2.imwrite('ortho_s.jpg',cv2.resize(O,None,fx=.14,fy=.14,interpolation=cv2.INTER_AREA));print(O.shape,(Cn>0).mean())
