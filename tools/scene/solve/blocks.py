import pycolmap,numpy as np
from align import targets,sim
def grp(s,P=None):
    if s.startswith('k24'):
        c=int(s[4:8]);return '24E' if c<40 else '24M' if c in(42,43,46,48) else '24W'
    if s.startswith('ph'): return 'P'
    t=int(s[11:17]);return 'E' if t<141000 or t>180000 else 'M' if t<143000 else 'W'
if __name__=='__main__':
    r=pycolmap.Reconstruction('rec0/0');T=targets();im=[i for i in r.images.values() if i.name in T];C=np.array([i.projection_center() for i in im]);B=np.array([T[i.name][0] for i in im]);clip=np.array([T[i.name][1] for i in im]);G=np.array([grp(i.name) for i in im])
    # photos join the part they match best: by nearest frame taken at about the same minute
    nm=np.array([i.name for i in im]);ph=np.flatnonzero(G=='P');
    for i in ph:
        t=int(nm[i][-15:-9]) if nm[i][-15:-9].isdigit() else 0;G[i]='P'
    print(nm[ph][:3])
    for g in ('E','M','W','24E','24M','24W','P'):
        q=np.flatnonzero(G==g);w=np.ones(len(q));off=np.zeros(len(q))
        for it in range(40):
            s,R,t=sim(C[q],B[q]+np.c_[off*0,off,off*0],w);Q=s*C[q]@R.T+t;e=Q-B[q]
            for k in np.unique(clip[q]): m=clip[q]==k;off[m]=np.median(e[m,1])
            off-=off.mean();d=np.linalg.norm(e-np.c_[off*0,off,off*0],axis=1);w=1/(1+(d/2.)**2)
        print(g,len(q),'scale %.4f'%s,'median error %.2f m, 90%% %.2f, 98%% %.2f'%tuple(np.percentile(d,[50,90,98])),'rotation from E' if g!='E' else '','' if g=='E' else '%.2f deg'%np.degrees(np.arccos(np.clip((np.trace(R@R0.T)-1)/2,-1,1))))
        if g=='E': R0=R
