import pycolmap,numpy as np,subprocess,time,sys
lst=sys.argv[1];db=pycolmap.Database.open('db.db');ims={i.name:i.image_id for i in db.read_all_images()};nm={v:k for k,v in ims.items()};ix=np.fromfile('desc.ix',dtype=[('off','<i8'),('n','<i4'),('pad','<i4')]);M=int(sys.argv[2]) if len(sys.argv)>2 else 99999;q=np.minimum(ix['n'],M);sk=(ix['n']-q).astype(np.int64);i2=ix.copy();i2['off']+=sk*128;i2['n']=q;i2.tofile('/tmp/dx.ix')
A=np.array([(ims[a],ims[b]) for a,b in (l.split() for l in open(lst))],np.int32);A=A[np.lexsort((A[:,0],A[:,1]))];A.tofile('/tmp/mx.b');t=time.time();subprocess.run(['c/fmatch','desc.bin','/tmp/dx.ix','/tmp/mx.b','/tmp/mo.b','0.82'],stderr=open('fmX.log','w'));print(len(A),'matched %.0fs'%(time.time()-t),flush=True);b=np.fromfile('/tmp/mo.b',np.int32);p=0;keep=[]
with pycolmap.DatabaseTransaction(db):
    while p<len(b):
        a,c,m,_=b[p:p+4]
        if m>=16:
            w=b[p+4:p+4+2*m].reshape(-1,2).astype(np.uint32)+np.array([sk[a],sk[c]],np.uint32)
            if db.exists_matches(int(a),int(c)): db.delete_matches(int(a),int(c))
            db.write_matches(int(a),int(c),w);keep.append(nm[a]+' '+nm[c])
        p+=4+2*m
open('vX.txt','w').write('\n'.join(keep));print('kept',len(keep));db.close()
o=pycolmap.TwoViewGeometryOptions();o.ransac.max_num_trials=3000;o.min_num_inliers=14;t=time.time();pycolmap.verify_matches('db.db','vX.txt',o);print('checked %.0fs'%(time.time()-t))
