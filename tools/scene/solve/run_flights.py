import numpy as np,cv2,flight,flexport,sys;cv2.setNumThreads(1)
N={'0286':('نظرة على الجهة الشرقية','Over the eastern side'),'0316':('فوق القطع مباشرة','Right above the plots'),'0293':('القطع والفلل الجديدة','Plots and new villas'),'0329':('الشوارع الداخلية','The inner streets'),'0269':('على ارتفاع منخفض من الشمال','Low pass from the north'),'0280':('الطرف الشمالي','The northern edge'),'0362':('الجهة الجنوبية','The southern side'),'0388':('بين الفلل القائمة','Among the existing villas'),'0345':('دورة فوق الطرف الشرقي','Circling the eastern end'),'0350':('الطرف الشرقي كاملاً','The whole eastern end'),'0410':('الحي السكني والحديقة','The neighbourhood and the park'),'0401':('الحديقة والملعب','The park and the pitch')}
T={'0286':270,'0316':620,'0293':330,'0329':560,'0269':480,'0280':330,'0362':330,'0388':330,'0410':330,'0401':600,'0345':330,'0350':330}
if __name__=="__main__":
    if 'solve' in sys.argv:
        d=np.load('cams.npz');d={k:d[k] for k in d.files};out={}
        sel=[a for a in sys.argv[2:]] or [k for k,_,_ in flight.FL]
        for k,f0,n in flight.FL:
            if k in sel: flight.run(d,k,f0,n,out);sys.stdout.flush()
        old=dict(np.load('flights.npz')) if len(sys.argv)>2 else {};old.update({k+'_'+a:v[a] for k,v in out.items() for a in v});np.savez('flights.npz',**old)
    O='/home/claude/next/site/real/';flexport.run(O,N)
    for k in N:
        c=cv2.VideoCapture('fl/f%s.h.mp4'%k);c.set(cv2.CAP_PROP_POS_FRAMES,T[k]);ok,a=c.read();cv2.imwrite(O+'f%s.webp'%k,cv2.resize(a,(640,360),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,78])
