# points from the joined camera positions, then everything adjusted together, held by the drone's own positions
import pycolmap,numpy as np,sys,time,os
from align import targets
pin,rout=sys.argv[1],sys.argv[2];os.makedirs(rout,exist_ok=True)
def log(*a): print(*a,'%.0fs'%(time.time()-t0),flush=True)
t0=time.time();r=pycolmap.Reconstruction('rec0/0')
for q in list(r.points3D.keys()): r.delete_point3D(q)
d=np.load(pin);P={str(n):(R,C) for n,R,C in zip(d['names'],d['R'],d['C'])}
for i in r.images.values():
    if i.name in P: R,C=P[i.name];r.frame(i.frame_id).rig_from_world=pycolmap.Rigid3d(pycolmap.Rotation3d(R),-R@C)
for k,f,kk in ((1,1342.3,.0066),(2,2685.3,.0066),(3,1741.6,-.0517)): c=r.cameras[k];p=c.params;p[0]=f;p[3]=kk;c.params=p
o=pycolmap.IncrementalPipelineOptions();o.num_threads=2;o.min_num_matches=14;tr=o.triangulation;tr.create_max_angle_error=1.;tr.continue_max_angle_error=1.;tr.complete_max_reproj_error=8.;tr.merge_max_reproj_error=8.;tr.min_angle=1.2;tr.ignore_two_view_tracks=True;o.ba_global_max_refinements=0
r=pycolmap.triangulate_points(r,'db.db','.',rout,True,o,False);log('points',r.num_points3D(),'sightings',r.compute_num_observations(),'mean error %.2f'%r.compute_mean_reprojection_error());r.write(rout)
