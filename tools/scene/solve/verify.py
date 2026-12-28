import pycolmap,time,sys
o=pycolmap.TwoViewGeometryOptions();o.ransac.max_num_trials=1500;o.min_num_inliers=20
for f in sys.argv[1:]:
    t=time.time();pycolmap.verify_matches('db.db',f,o);db=pycolmap.Database.open('db.db');print(f,'%.0fs'%(time.time()-t),'verified pairs',db.num_verified_image_pairs(),flush=True);db.close()
