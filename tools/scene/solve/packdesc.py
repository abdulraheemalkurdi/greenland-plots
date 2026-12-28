import pycolmap,numpy as np,time,sys
db=pycolmap.Database.open('db.db');ims=sorted(db.read_all_images(),key=lambda i:i.image_id);t=time.time();off=0;ix=np.zeros(max(i.image_id for i in ims)+1,dtype=[('off','<i8'),('n','<i4'),('pad','<i4')])
with open('desc.bin','wb') as f:
    for i in ims:
        d=db.read_descriptors(i.image_id);d=np.ascontiguousarray(d.data if hasattr(d,'data') and not isinstance(d,np.ndarray) else d,np.uint8);assert d.shape[1]==128;ix[i.image_id]=(off,len(d),0);d.tofile(f);off+=d.size
ix.tofile('desc.ix');print(len(ims),off/1e9,'GB %.0fs'%(time.time()-t))
