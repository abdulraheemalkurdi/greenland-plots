import pycolmap,glob,os,time
DB='db.db'
if os.path.exists(DB): os.remove(DB)
im=sorted('im/'+os.path.basename(f) for f in glob.glob('im/*.jpg'));ph=sorted('ph/'+os.path.basename(f) for f in glob.glob('ph/*.jpg'))
def run(names,w,h,f):
    ro=pycolmap.ImageReaderOptions();ro.camera_model='SIMPLE_RADIAL';ro.camera_params='%f,%f,%f,0'%(f,w/2,h/2)
    eo=pycolmap.FeatureExtractionOptions();eo.max_image_size=1920;eo.num_threads=2;eo.sift.max_num_features=6000;eo.sift.first_octave=0;eo.sift.peak_threshold=.004
    t=time.time();pycolmap.extract_features(DB,'.',names,camera_mode=pycolmap.CameraMode.SINGLE,reader_options=ro,extraction_options=eo,device=pycolmap.Device.cpu);print(len(names),'%.0fs'%(time.time()-t),flush=True)
wide=[p for p in ph if not any(x in p for x in('0327','0328'))]
run(im[:8],1920,1080,1364.) if os.environ.get('TEST') else (run(im,1920,1080,1364.),run(wide,3840,2160,2728.))
