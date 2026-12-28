import pycolmap,sys,time
f=sys.argv[1];mo=pycolmap.FeatureMatchingOptions();mo.num_threads=2;mo.use_gpu=False;mo.max_num_matches=12000
if len(sys.argv)>2: mo.sift.cpu_brute_force_matcher=sys.argv[2]=='bf'
po=pycolmap.ImportedPairingOptions();po.match_list_path=f;vo=pycolmap.TwoViewGeometryOptions();vo.ransac.max_num_trials=2000
t=time.time();pycolmap.match_image_pairs('db.db',mo,po,vo,device=pycolmap.Device.cpu);print('done %.0fs'%(time.time()-t))
