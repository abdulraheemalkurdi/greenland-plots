import pycolmap
db=pycolmap.Database.open('db.db')
for c in db.read_all_cameras(): print(c.camera_id,c.params,c.has_prior_focal_length,c.width)
c=[c for c in db.read_all_cameras() if c.camera_id==3][0];c.params=[1664.,960.,540.,0.];c.has_prior_focal_length=True;db.update_camera(c);print('now',db.read_camera(3).params)
