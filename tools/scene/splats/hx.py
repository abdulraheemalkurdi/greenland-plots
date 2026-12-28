# the guide houses as triangles, with material and wall coordinates, on the measured ground
import asyncio,sys,json,http.server,threading,functools,pickle,numpy as np
from playwright.async_api import async_playwright
sys.path.insert(0,'/home/claude/real/t')
JS=r'''
(opt)=>{const {V,P,W}=GL,o={};for(const id in opt){const q=V.show(id,P[id],opt[id]);if(!q){o[id]=null;continue}V.grow(1);const m=V.hold.children[0].geometry,oy=V.hold.position.y+V.hold.children[0].position.y,g=e=>e?Array.from(e.array):null;
 const r={P:g(m.attributes.position),N:g(m.attributes.normal),U:g(m.attributes.aU),M:g(m.attributes.aM),I:g(m.index),oy,h:q.h,fr:{o:q.fr.o,ux:q.fr.ux,uz:q.fr.uz,vx:q.fr.vx,vz:q.fr.vz},base:V.base,top:V.top,pool:V.pool&&{u:V.pool.u,v:V.pool.v,r:V.pool.r},dr:V.yU.uDr.value.toArray(),ring:P[id].r,trees:[]};
 for(const c of V.g.children){if(c===V.hold||c.material===V.yM)continue;if(c.geometry.isInstancedBufferGeometry){const k=W.treeMats.indexOf(c.material);r.trees.push([k,g(c.geometry.attributes.iP),g(c.geometry.attributes.iS)])}else r.fence={P:g(c.geometry.attributes.position),N:g(c.geometry.attributes.normal),I:g(c.geometry.index)}}
 o[id]=r}V.hide();
 const G=[];for(let j=0;j<=640;j+=1)for(let i=0;i<=1640;i+=1)G.push(Math.round((W.g.at(i-820,j-320))*100));o.ground=G;return o}'''
async def main():
    import shot2_h as sh
    s=http.server.ThreadingHTTPServer(('127.0.0.1',8155),functools.partial(sh.H,directory='/home/claude/next'));threading.Thread(target=s.serve_forever,daemon=True).start()
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':640,'height':400},reduced_motion='reduce');pg.on('pageerror',lambda e:print('ERR',str(e)[:500]));pg.set_default_timeout(200000)
        await pg.goto('http://127.0.0.1:8155/site/?');await pg.wait_for_function('window.GL&&GL.RL&&GL.FL&&GL.PH');opt=json.load(open('/home/claude/real/built/houses.json'));o=await pg.evaluate(JS,opt);await b.close()
    G=np.array(o.pop('ground'),np.float32).reshape(641,1641)/100;H={}
    for k,r in o.items():
        if r is None: print('no house',k);continue
        d=dict(P=np.array(r['P'],np.float64).reshape(-1,3),N=np.array(r['N'],np.float64).reshape(-1,3),U=np.array(r['U'],np.float64).reshape(-1,2),M=np.array(r['M']).astype(int),I=np.array(r['I']).reshape(-1,3),h=r['h'],fr=r['fr'],base=r['base'],top=r['top'],pool=r['pool'],dr=r['dr'],ring=np.array(r['ring']).reshape(-1,2),opt=opt[k]);d['P'][:,1]+=r['oy']
        f=r.get('fence');d['F']=dict(P=np.array(f['P'],np.float64).reshape(-1,3),N=np.array(f['N'],np.float64).reshape(-1,3),I=np.array(f['I']).reshape(-1,3)) if f else None
        d['trees']=[(k_,np.array(a,np.float64).reshape(-1,4),np.array(s_,np.float64).reshape(-1,2)) for k_,a,s_ in r['trees']];H[k]=d
    pickle.dump(dict(G=G,H=H),open('/home/claude/gs/houses.pkl','wb'));print(len(H),'houses',sum(len(d['I']) for d in H.values()),'triangles',sum(sum(len(t[1]) for t in d['trees']) for d in H.values()),'trees')
    d=H['383'];print({k:(v if not hasattr(v,'shape') else v.shape) for k,v in d.items() if k not in('trees','F')},np.bincount(d['M']),[(t[0],len(t[1])) for t in d['trees']])
asyncio.run(main())
