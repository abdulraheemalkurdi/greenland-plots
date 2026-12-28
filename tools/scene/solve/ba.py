# final adjustment with a chosen set of points; positions are held loosely by the drone's own measurements
import pycolmap,numpy as np,sys,time,os
from align import targets
rin,rout=sys.argv[1],sys.argv[2];per=int(sys.argv[3]) if len(sys.argv)>3 else 450;its=int(sys.argv[4]) if len(sys.argv)>4 else 30;os.makedirs(rout,exist_ok=True);t0=time.time()
def log(*a): print(*a,'%.0fs'%(time.time()-t0),flush=True)
r=pycolmap.Reconstruction(rin);T=targets();log(r.num_points3D(),'points')
def thin(r,per):
    # keep long, accurate tracks first until every picture has enough of them, spread over the picture
    ids=np.array(list(r.points3D.keys()));L=np.array([r.points3D[q].track.length() for q in ids]);E=np.array([r.points3D[q].error for q in ids]);o=np.lexsort((E,-np.minimum(L,14)));cnt={i:0 for i in r.images};cell={};kill=[];n=0
    for q in ids[o]:
        p=r.points3D[q];el=[(e.image_id,e.point2D_idx) for e in p.track.elements];need=False
        for a,b in el:
            if cnt[a]<per: need=True;break
        if not need: kill.append(q);continue
        for a,b in el: cnt[a]+=1
        n+=len(el)
    for q in kill: r.delete_point3D(q)
    c=np.array(list(cnt.values()));print('kept',r.num_points3D(),'points',n,'sightings; per picture',np.percentile(c,[1,10,50]))
thin(r,per);log('thinned')
im=[i for i in r.images.values() if i.has_pose and i.name in T];clip=np.array([T[i.name][1] for i in im]);B=np.array([T[i.name][0] for i in im])
def priors():
    C=np.array([i.projection_center() for i in im]);e=C-B;Y=B.copy()
    for k in np.unique(clip): m=clip==k;Y[m,1]+=np.median(e[m,1])
    P=[]
    for i,y in zip(im,Y): p=pycolmap.PosePrior();p.pose_prior_id=len(P)+1;p.corr_data_id=i.data_id if hasattr(i,'data_id') else p.corr_data_id;p.position=y;p.position_covariance=np.diag([1.2**2,.5**2,1.2**2]);p.coordinate_system=pycolmap.PosePriorCoordinateSystem.CARTESIAN;P.append(p)
    h=np.hypot((C-Y)[:,0],(C-Y)[:,2]);print('against drone positions: median %.2f m, 90%% %.2f; heights %.2f'%(np.median(h),np.percentile(h,90),np.median(abs((C-Y)[:,1]))));return P
for rnd,(loss,mx) in enumerate(((3.,6.),(1.,2.5))):
    o=pycolmap.BundleAdjustmentOptions();o.ceres.loss_function_type=pycolmap.LossFunctionType.CAUCHY;o.ceres.loss_function_scale=loss;o.ceres.use_gpu=False;s=o.ceres.solver_options;s.num_threads=2;s.max_num_iterations=its;s.function_tolerance=2e-5;o.refine_focal_length=True;o.refine_extra_params=True;o.min_track_length=2;po=pycolmap.PosePriorBundleAdjustmentOptions();po.ceres.prior_position_loss_function_type=pycolmap.LossFunctionType.CAUCHY;po.ceres.prior_position_loss_scale=2.;c=pycolmap.BundleAdjustmentConfig()
    for i in r.images.values():
        if i.has_pose: c.add_image(i.image_id)
    b=pycolmap.create_pose_prior_bundle_adjuster(o,po,c,priors(),r);x=b.solve();log('round',rnd,x.brief_report() if hasattr(x,'brief_report') else x);r.update_point_3d_errors() if hasattr(r,'update_point_3d_errors') else r.compute_mean_reprojection_error()
    try: k=pycolmap.ObservationManager(r).filter_all_points3D(mx,1.)
    except Exception as e: k=str(e)[:100]
    log('removed',k,'mean error %.2f'%r.compute_mean_reprojection_error(),[tuple(np.round(q.params,4)) for q in r.cameras.values()]);r.write(rout)
priors()
