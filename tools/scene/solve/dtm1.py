# rough real ground from the matched points: low level of the points in every 20 m, over the plan's ground
import numpy as np,sys
from scipy import ndimage as ndi
from view import Ground
d=np.load(sys.argv[1]);X=d['X'];E=d['E'];g=Ground('dtm0.npz');k=(E<1.5);X=X[k];h=X[:,1]-g(X[:,0],X[:,2]);s=20.;x0,z0=-1400.,-1100.;nx,nz=141,111;i=((X[:,0]-x0+10)/s).astype(int);j=((X[:,2]-z0+10)/s).astype(int);ok=(i>=0)&(j>=0)&(i<nx)&(j<nz)&(abs(h)<25);c=j[ok]*nx+i[ok];h=h[ok];o=np.lexsort((h,c));c,h=c[o],h[o];u,st,n=np.unique(c,return_index=True,return_counts=True);v=np.full(nx*nz,np.nan);m=n>=6;v[u[m]]=h[st[m]+(n[m]*.12).astype(int)];v=v.reshape(nz,nx);v=np.where(np.isfinite(v),ndi.generic_filter(v,np.nanmedian,3),np.nan);k=np.isfinite(v);print('cells',k.sum(),'low level: median %.2f, spread %.2f'%(np.nanmedian(v),np.nanstd(v)))
f=np.where(k,v,0);w=k.astype(float);num=den=0
for q in (.8,2,5,12): a=ndi.gaussian_filter(f,q);b=ndi.gaussian_filter(w,q);num=num+a/q**4;den=den+b/q**4
v2=num/np.maximum(den,1e-12);q=np.load('dtm0.npz');gx=np.arange(-1400,1401,10.);gz=np.arange(-1100,1101,10.);GX,GZ=np.meshgrid(gx,gz);z=q['z']+ndi.map_coordinates(v2,[(GZ-z0)/s,(GX-x0)/s],order=1,mode='nearest');np.savez('dtm1.npz',z=z.astype(np.float32),o=q['o'])
