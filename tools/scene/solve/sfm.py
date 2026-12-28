# position every picture from the matched points
import pycolmap,sys,time,os,json
out=sys.argv[1];names=open(sys.argv[2]).read().split() if len(sys.argv)>2 else [];os.makedirs(out,exist_ok=True)
o=pycolmap.GlobalPipelineOptions();o.num_threads=2;o.image_names=names;o.min_num_matches=20;m=o.mapper;m.num_threads=2;m.global_positioning.use_gpu=False;b=m.bundle_adjustment;b.ceres.use_gpu=False;b.ceres.solver_options.num_threads=2
b.ceres.solver_options.max_num_iterations=60;b.ceres.solver_options.function_tolerance=1e-4;m.track_required_tracks_per_view=int(os.environ.get("TPV","170"));m.track_max_num_views_per_track=30;m.ba_num_iterations=2;m.skip_retriangulation=True
t=time.time();R=pycolmap.global_mapping('db.db','.',out,o)
for k,r in R.items(): print(k,r.summary());r.write(out)
print('%.0fs'%(time.time()-t))
