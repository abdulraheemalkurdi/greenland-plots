# add the 2024 frames as a third camera to the same database (features only)
import pycolmap,glob,os,time
n=sorted('k24/'+os.path.basename(f) for f in glob.glob('k24/*.jpg'))
ro=pycolmap.ImageReaderOptions();ro.camera_model='SIMPLE_RADIAL';ro.camera_params='%f,960,540,0'%1364.
eo=pycolmap.FeatureExtractionOptions();eo.max_image_size=1920;eo.num_threads=2;eo.sift.max_num_features=6000;eo.sift.first_octave=0;eo.sift.peak_threshold=.004
t=time.time();pycolmap.extract_features('db.db','.',n,camera_mode=pycolmap.CameraMode.SINGLE,reader_options=ro,extraction_options=eo,device=pycolmap.Device.cpu);print(len(n),'%.0fs'%(time.time()-t),flush=True)
