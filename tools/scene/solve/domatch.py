import pycolmap,numpy as np,subprocess,time,sys
db=pycolmap.Database.open('db.db');ims={i.name:i.image_id for i in db.read_all_images()};ix=np.fromfile('desc.ix',dtype=[('off','<i8'),('n','<i4'),('pad','<i4')]);M=4500;q=np.minimum(ix['n'],M);sk=(ix['n']-q).astype(np.int64);i2=ix.copy();i2['off']+=sk*128;i2['n']=q;i2.tofile('desc%d.ix'%M)
for name,lst in (('A','pairs.txt'),('B','pairs24.txt')):
    A=np.array([(ims[a],ims[b]) for a,b in (l.split() for l in open(lst))],np.int32);A=A[np.lexsort((A[:,0],A[:,1]))];A.tofile('mp%s.b'%name);t=time.time();subprocess.run(['c/fmatch','desc.bin','desc%d.ix'%M,'mp%s.b'%name,'mo%s.b'%name,'0.8'],stderr=open('fm%s.log'%name,'w'));print(name,len(A),'matched %.0fs'%(time.time()-t),flush=True)
    b=np.fromfile('mo%s.b'%name,np.int32);p=0;keep=[];t=time.time();nm={v:k for k,v in ims.items()}
    import contextlib
    ctx=pycolmap.DatabaseTransaction(db) if hasattr(pycolmap,'DatabaseTransaction') else contextlib.nullcontext()
    with ctx:
        while p<len(b):
            a,c,m,_=b[p:p+4]
            if m>=20 and not db.exists_matches(int(a),int(c)):
                w=b[p+4:p+4+2*m].reshape(-1,2).astype(np.uint32)+np.array([sk[a],sk[c]],np.uint32);db.write_matches(int(a),int(c),w);keep.append(nm[a]+' '+nm[c])
            p+=4+2*m
    open('v%s.txt'%name,'w').write('\n'.join(keep));print(name,'kept',len(keep),'%.0fs'%(time.time()-t),flush=True)
