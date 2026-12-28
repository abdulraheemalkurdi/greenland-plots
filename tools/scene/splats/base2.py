# the project itself from straight above, half a metre to a pixel: the ground of every picture while the view moves
src=open('base.py').read().split('# colours\n')[0];exec(src)
o2,tr=top(N,0,0,3400,1360,.5,(.45,.44,.36));print('open',float((tr>.2).mean()).__round__(4),'%.0fs'%(time.time()-t0))
import os
for q in (50,62,72): cv2.imwrite('/tmp/bp%d.webp'%q,o2,[cv2.IMWRITE_WEBP_QUALITY,q]);print(q,os.path.getsize('/tmp/bp%d.webp'%q)//1000,'KB')
cv2.imwrite('/tmp/bp.jpg',o2[300:1100,1700:2900],[1,90])
