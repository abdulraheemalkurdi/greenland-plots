# even out exposure and white balance between pictures, using the colours of the same ground points seen in many of them
import numpy as np,cv2,sys,json
def gains(names,obs_im,obs_pt,obs_rgb,npt,ref,it=30):
    # log colour = picture gain + point colour, solved in turns with outliers down-weighted
    n=len(names);L=np.log(np.clip(obs_rgb,6,None));g=np.zeros((n,3));p=np.zeros((npt,3));w=np.ones(len(L))*((obs_rgb.max(1)<250)&(obs_rgb.min(1)>5))
    for k in range(it):
        W=np.bincount(obs_pt,w,npt)+1e-9
        for c in range(3): p[:,c]=np.bincount(obs_pt,w*(L[:,c]-g[obs_im,c]),npt)/W
        V=np.bincount(obs_im,w,n)+25.
        for c in range(3): g[:,c]=np.bincount(obs_im,w*(L[:,c]-p[obs_pt,c]),n)/V
        g-=g[ref].mean(0);r=np.abs(L-g[obs_im]-p[obs_pt]).max(1);w=((obs_rgb.max(1)<250)&(obs_rgb.min(1)>5))/(1+(r/.08)**2)
    return g,p,r
