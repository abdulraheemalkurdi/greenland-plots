import {World,U} from './world.js';
import {Cam} from './camera.js';
import {Villa,DEF,STONES,plan} from './villa.js';
import {T,num} from './i18n.js';
import {parse,rank,relax,traits} from './ask.js';
import {riseSet,ammanNow,azOf} from './sun.js';
import {inRing} from './data.js';
import {ic} from './icons.js';
import {thumb,shape,bars,qr,qrTo,curve,H0,H1} from './draw.js';
import {Real,RU,preSat} from './real.js';
import {Flights} from './fly.js';
import {Photos} from './photo.js';

const VS=new URL(import.meta.url).search;   // ?v=… written by build.mjs, so every file of one build is fetched together
const $=s=>document.getElementById(s),Q=new URLSearchParams(location.search),HX=new URLSearchParams(location.hash.slice(1)),R=document.documentElement,WA='962797033330',TEL='+962797033330',BASE=location.origin+location.pathname.replace(/index\.html$/,''),MAIN='https://abdulraheemalkurdi.github.io/greenland-plots/',LOC='https://maps.app.goo.gl/y7iQ64bgqMbDWtWJA';
const mem={get(k){try{return localStorage.getItem('gl3d_'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('gl3d_'+k,v)}catch(e){}}};
const S={v:'home',pid:null,gid:-1,crit:null,res:null,near:false,q:'',chip:'',sort:'asc',list:[],h:12,day:0,live:true,o:{...DEF},season:0,eye:1,hov:null,tv:Q.has('tv'),still:matchMedia('(prefers-reduced-motion:reduce)').matches,home:true,hero:true,b0:Q.has('built')?Q.get('built')==='2'?2:1:0};
let RL=null,FL=null,PH=null,real=false,rT=null;
let L=T.ar,J,P,W,cam,V,TR,ALL,W0,mob=false,D3,tl=[],sheet='peek',vis=0,snap={},dirty=true,raf=0,last=0,touchT=0,sunTw=null,grow=null,vgrow=null,pk=0,intro=null,pins=[],tour=null,crv=null,slow=0,pr=1;
const touch=matchMedia('(pointer:coarse)').matches,cl=(v,a,b)=>v<a?a:v>b?b:v,sm=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wa=m=>`https://wa.me/${WA}?text=${encodeURIComponent(m)}`,n0=v=>`<span class="num">${num(v)}</span>`,hm=h=>{const m=Math.round(h*60);return Math.floor(m/60)%24+':'+String(m%60).padStart(2,'0')};
const link=(id,h='',x='')=>{const q=[id&&'plot='+id,x,L===T.en&&'lang=en'].filter(Boolean).join('&');return BASE+(q?'?'+q:'')+(h?'#'+h:'')},dirTo=p=>`https://www.google.com/maps/dir/?api=1&destination=${p.ll[0]},${p.ll[1]}`;
const vOK=v=>!!v&&Object.entries(J.vst[v]||{}).every(([k,s])=>P[k]&&P[k].st===s);
const cma=x=>L===T.en?x.replace(/،/g,','):x;   // English pages use the Latin comma
const size=p=>p.a?`${num(p.a)} ${L.m2}`:'',fromP=p=>num(Math.round(p.a*J.price/10)*10);
const dates=()=>{const n=ammanNow();return [[n.y,n.m,n.d],[n.y,6,21],[n.y,12,21]]};
const days=()=>dates()[S.day];

/* ---------- light and time ---------- */
let evS=false,hpK='',hp=[],barR=null,tbp=[];
function uiN(){const n=W.night>.55&&!(PH&&PH.on&&PH.bm)||PH&&PH.on&&PH.ev>.5?'1':'0';if(R.dataset.n!==n){R.dataset.n=n;document.querySelector('meta[name=theme-color]').content=n==='1'?'#152132':'#eef3f0'}}
function setSun(h,ui=true){S.h=h;const d=days();W.setSun(d[0],d[1],d[2],h);if(RL)RL.light();uiN();if(ui)sunUI();W.sunMark(pk);dirty=true;kick()}
function sunTo(h,ms=1200,then){if(S.still||ms<=0){setSun(h);then&&then();return}sunTw={a:S.h,b:h,t:0,ms,then};wake()}
function drawSun(){const d=days();crv=curve(d[0],d[1],d[2],L.dir==='rtl');$('sD').innerHTML=crv.svg+'<i id="sK"></i>';W&&W.path(d[0],d[1],d[2]);$('sS').innerHTML=L.days.map((t,i)=>`<button data-a="day" data-i="${i}" class="${S.day===i?'on':''}">${t}</button>`).join('');sunUI()}
function sunUI(){if(!crv)return;const h=S.h,[r,s]=[crv.r,crv.s],p=L.parts,k=h<r-1.3||h>=21.5?0:h<r+.1?1:h<r+2.6?2:h<11.6?3:h<14.2?4:h<s-.7?5:h<s+.45?6:7;$('sT').textContent=hm(h);$('sP').textContent=p[k];let [x,y]=crv.at(cl(h,H0,H1));y=Math.min(y,.74);x=cl(x,.035,.965);const e=$('sK');e.style.cssText=`position:absolute;left:${x*100}%;top:${y*100}%;width:26px;height:26px;margin:-13px;border-radius:50%;background:${W&&W.alt>-1?'var(--go)':'var(--bg)'};border:2px solid ${W&&W.alt>-1?'var(--bg)':'var(--go)'};box-shadow:0 0 0 1.5px var(--go)`;$('sD').setAttribute('aria-valuenow',Math.round(h*60));$('sD').setAttribute('aria-valuetext',hm(h)+' '+p[k]);$('sD').setAttribute('aria-label',L.sunT)}
function bindSun(){const e=$('sD');let on=false;const go=x=>{const r=e.getBoundingClientRect();let u=cl((x-r.left)/r.width,0,1);if(L.dir==='rtl')u=1-u;S.live=false;sunTw=null;setSun(H0+u*(H1-H0));wake()};
  e.addEventListener('pointerdown',v=>{if(tour)return;on=true;e.setPointerCapture(v.pointerId);$('sunbar').classList.add('open');pkT=1;go(v.clientX);hero(false)});e.addEventListener('pointermove',v=>on&&go(v.clientX));const up=()=>{on=false;pkT=mob?0:.0;wake()};e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);
  e.addEventListener('keydown',v=>{const k=(v.key==='ArrowRight'?1:v.key==='ArrowLeft'?-1:0)*(L.dir==='rtl'?-1:1)||(v.key==='ArrowUp'?1:v.key==='ArrowDown'?-1:0);if(k){v.preventDefault();S.live=false;setSun(cl(S.h+k*.25,H0,H1));wake()}})}
let pkT=0;

/* ---------- drawing loop ---------- */
function wake(){touchT=performance.now();if(!raf&&!document.hidden){last=performance.now();raf=requestAnimationFrame(frame)}}
const kick=()=>{if(!raf&&!document.hidden){last=performance.now();raf=requestAnimationFrame(frame)}};
const alive=t=>!S.still&&(S.tv||tour||t-touchT<45000);
let skip=0,acc=[];
function frame(t){
  raf=-1;let dt=(t-last)/1000;last=t;dt=cl(dt,0,.1);let on=false;      // raf stays busy while a frame runs, so nothing inside can queue a second loop
  if(cam.step(dt)){on=true;dirty=true}
  if(FL&&FL.step(dt)){on=dirty=true;flyUI()}
  if(PH&&PH.step(dt))on=dirty=true;if(PH&&PH.ev>.5!==evS){evS=PH.ev>.5;uiN()}
  if(PH){const h=PH.house=PH.on&&!!V.pl;if(h!==picS){picS=h;if(h)picSun();else setSun(S.h)}if(bgD&&!PH.tr&&PH.on)bgOff()}
  const inP=PH&&PH.on&&!PH.tr,inF=FL&&FL.on;      // a real picture is on screen: the view from above rests
  if(wipe&&stepWipe(dt))on=dirty=true;
  if(RL&&RL.on&&(!inP||inF)&&!bgD&&(dirty||RL.pending||RL.sat.up.length)&&RL.update())dirty=true;
  if(sunTw){sunTw.t+=dt*1000;const u=cl(sunTw.t/sunTw.ms,0,1),e=u<.5?2*u*u:1-(-2*u+2)**2/2;setSun(sunTw.a+(sunTw.b-sunTw.a)*e);on=true;if(u>=1){const f=sunTw.then;sunTw=null;f&&f()}}
  if(grow){grow.t+=dt;U.uGrow.value=cl(grow.t/grow.d,0,1);W.dirtyShadow=true;dirty=on=true;if(grow.t>=grow.d){grow=null;U.uGrow.value=1}}
  if(vgrow!==null){vgrow+=dt/.9;V.grow(vgrow);dirty=on=true;if(vgrow>=1)vgrow=null}
  if(stepTiles(dt))on=dirty=true;
  if(Math.abs(pkT-pk)>.01){pk+=(pkT-pk)*(1-Math.exp(-dt*6));W.sunMark(pk);on=dirty=true}else if(pk!==pkT){pk=pkT;W.sunMark(pk);dirty=true}
  if(tour&&tour.tick)tour.tick(dt);
  const al=!inP&&alive(t);
  if(al){U.uTime.value+=dt;if(!on&&mob){skip^=1}else skip=0;if(!skip||on){if(!real)W.moveCars(on||!mob?dt:dt*2);dirty=true}}
  if(dirty&&!(skip&&!on)){if(W.dirtyShadow){const s=cam.s;if(PH&&PH.on&&PH.foc)W.fitShadow(PH.foc.x,PH.foc.z,120);else cam.k>.55&&cam.st?W.fitShadow(cam.st.x,cam.st.z,190):W.fitShadow(s.x,s.z,s.D)}PH&&PH.on?PH.render():W.render();placePins();dirty=false;
    // slower phones: fewer pixels rather than a slow picture
    if(on||al){acc.push(dt);if(acc.length>=24){const m=acc.slice().sort((a,b)=>a-b)[12];acc=[];if(m>.036&&pr>(mob?.9:1)&&++slow>1){slow=0;pr=Math.max(mob?.9:1,pr-.3);W.resize(W.w,W.h,pr);dirty=true}}}}
  raf=on||al||dirty||wipe||tour||RL&&RL.on&&(!inP||inF)&&(RL.pending||RL.sat.up.length)?requestAnimationFrame(frame):0;
}
/* ---------- tiles ---------- */
function stepTiles(dt){
  const far=sm(300,1500,cam.s.D),st=cam.k,sel=S.pid,res=S.res,hi=new Set(res?res.map(r=>r.id):[]),grp=S.gid>=0?new Set(J.groups[S.gid]):null;let mv=false;const k=S.still?1:1-Math.exp(-dt*7);
  W.tid.forEach((id,i)=>{const p=P[id],q=tl[i];let l=.6+far*6.5,g=0,a=.95;
    if(p.st==='S'){l=0;a=0}else if(sel&&(S.v==='build'||S.v==='plot'&&st>.4)&&id===sel){l=0;a=0}
    else if(st>.3){l=.05;a=Math.max(0,.5*(1-st))}
    else if(sel&&S.v!=='home'){if(id===sel){l=.35;g=.35;a=.66}else{l*=.6;a=S.v==='build'?.55:.9}}
    else if(grp){if(grp.has(id)&&p.st==='A'){l+=5+far*9;g=.45}else{l=.2;a=.34}}
    else if(res){if(hi.has(id)){l+=3+far*11;g=.4}else{l=.2;a=.34}}
    if(intro){const d=intro.t-1.5-(p.c[0]+800)/1600*1.3;if(d<0){l=0;a=0}}
    if(S.hov===id){l+=1.2+far*5;g=Math.max(g,.6)}
    if(real){l=0;a=p.st==='S'?0:sel&&id===sel?.62:Math.max(a,.5);if(st>.3)a*=1-st*.7;if(S.v==='build'&&id===sel)a=0}
    const w=[l,p.st==='A'?1:0,g,a];for(let j=0;j<4;j++){const d=w[j]-q[j];if(Math.abs(d)>.004){q[j]+=j===1?d:d*k;mv=true}else q[j]=w[j];W.td[4*i+j]=q[j]}});
  if(mv){W.tt.needsUpdate=true;if(cam.s.D<900||intro)W.dirtyShadow=true}
  const D=PH&&PH.on?220:cam.s.D,la=(1-st*.75),ar=sm(720,470,D);if(U.uLab.value!==la){U.uLab.value=la;mv=true}if(Math.abs(U.uArea.value-ar)>.004){U.uArea.value=ar;mv=true}
  const pkv=S.pid&&(S.v==='plot'||S.v==='villa')?(S.v==='plot'?1-st*.45:1):(S.v==='build'?.35:0),u=W.pU.uK;if(Math.abs(u.value-pkv)>.004){u.value+=(pkv-u.value)*k;mv=true}else u.value=pkv;if(W.dimM)W.dimM.visible=S.v==='plot'&&st<.5;
  if(intro)intro.t+=dt;return mv;
}
/* ---------- pins that stay on a place ---------- */
function mkPins(){
  const v=P['225'],f=(x,z,html,o={})=>{const e=document.createElement('div');e.className='pin';e.innerHTML=html;$('pins').append(e);pins.push({e,x,z,...o,up:o.y??12})};$('pins').innerHTML='';pins=[];
  f(v.c[0],v.c[1],`<button class="v" data-a="villa">${L.vTag}</button>`,{y:15,on:()=>PH&&PH.on?!PH.tr&&!PH.cur.live&&PH.cur.w['225']&&S.v!=='build'&&!tour:S.v==='home'&&cam.k<.2&&!S.res&&!intro&&!(mob&&S.hero)});
  f(-520,-35,`<button data-a="park">${L.park}</button>`,{y:13,on:()=>PH&&PH.on?!PH.tr&&!PH.cur.live&&S.v!=='build'&&!tour&&Math.hypot(PH.cur.p.x+520,PH.cur.p.z+35)<260:S.v==='home'&&cam.k<.2&&!S.res&&!intro&&!(mob&&S.hero)});
  // real directions for the view from a plot
  for(const [ar,en,az] of [['عبدون','Abdoun',24],['مطار الملكة علياء','Queen Alia Airport',136],['البحر الميت','Dead Sea',249]]){const a=az*Math.PI/180;f(0,0,`<span>${L===T.ar?ar:en}</span>`,{az:a,on:()=>cam.k>.9&&S.from!=='build'})}
}
const tv=[0,0,0];
function placePins(){const w=W.w,h=W.h,c=W.cam,m=c.projectionMatrix.elements,e=c.matrixWorldInverse.elements;
  for(const p of pins){let on=p.on(),x=p.x,y=on?W.g.at(p.x,p.z)+p.up:0,z=p.z;if(on&&p.az!==undefined&&cam.st){const s=cam.st,A=p.az*180/Math.PI;x=s.x+Math.cos((A-124.4)*Math.PI/180)*2500;z=s.z+Math.cos((A-214.4)*Math.PI/180)*2500;y=c.position.y+95}
    if(on){const X=e[0]*x+e[4]*y+e[8]*z+e[12],Y=e[1]*x+e[5]*y+e[9]*z+e[13],Z=e[2]*x+e[6]*y+e[10]*z+e[14];if(Z>-1)on=false;else{const px=((m[0]*X+m[8]*Z)/-Z*.5+.5)*w,py=(.5-(m[5]*Y+m[9]*Z)/-Z*.5)*h;if(px<-40||px>w+40||py<30||py>h+30||under(px,py))on=false;else p.e.style.transform=`translate(${px.toFixed(1)}px,${(py-(p.az===undefined?26:0)).toFixed(1)}px)`}}
    if(p.v!==on){p.v=on;p.e.style.display=on?'':'none'}}
  if(cam.st&&D3){const a=azOf(-Math.sin(cam.st.a),-Math.cos(cam.st.a));D3.textContent=L.DN[['N','NE','E','SE','S','SW','W','NW'][Math.floor((a+22.5)/45)%8]]}
  housePins();const n=$('bN').firstElementChild;if(n)n.style.transform=`rotate(${((PH&&PH.on?PH.a:cam.s.a)*180/Math.PI-34.4).toFixed(1)}deg)`}

/* ---------- views ---------- */
const row=(id,tags)=>{const p=P[id],t=tags&&tags.length?tags:auto(id);return `<button class="row ${p.st}" data-a="plot" data-id="${id}">${thumb(p)}<span><span class="n num">${id}</span><span class="tg" style="display:block">${t.map(tagT).join('، ').replace(/، /g,L===T.ar?'، ':', ')}</span></span><span class="r"><span class="a">${size(p)}</span><br><span class="p">${p.a?L.from(fromP(p)):L.R}</span></span></button>`};
const tagT=t=>Array.isArray(t)?(t[0]==='proj'?L.tags.proj(L.gN[t[1]]):L.tags[t[0]](t[1])):L.tags[t];
const auto=id=>{const t=TR[id],o=[];if(t.corner)o.push('corner');else if(t.two)o.push('two');if(t.walk<420)o.push('park');if(t.open>=46)o.push('open');if(t.flat)o.push('flat');if(o.length<2&&t.wide>=16)o.push(['wide',t.wide]);if(o.length<2&&t.film&&vOK(P[id].vid))o.push('film');return o.slice(0,2)};
const avail=()=>Object.keys(P).filter(k=>P[k].st==='A'),resv=()=>Object.keys(P).filter(k=>P[k].st==='R');
function homeV(){
  $('vHome').innerHTML=`<h1>${L.h1}</h1><p class="sub" id="subT">${real?X.sub:L.sub}</p><div class="ask">${ic('search')}<input id="q" type="search" enterkeyhint="search" autocomplete="off" aria-label="${L.askL}" placeholder="${L.ask}" value="${esc(S.q)}"><button id="qx" data-a="qx" aria-label="${L.clear}" hidden>${ic('x')}</button>${SR?`<button id="mic" data-a="mic" aria-label="${L.mic}">${ic('mic')}</button>`:''}</div>
  <div class="chips" id="chips">${L.chips.map(c=>`<button data-a="chip" data-c="${c[0]}" class="${S.chip===c[0]?'on':''}">${c[1]}</button>`).join('')}</div><div class="cnt"><span id="cnt" aria-live="polite"></span><select id="sort" aria-label="${L.sort}">${L.sorts.map(s=>`<option value="${s[0]}" ${S.sort===s[0]?'selected':''}>${s[1]}</option>`).join('')}</select></div><div id="rows"></div><div class="ft" id="ft"></div>`;
  $('q').addEventListener('input',e=>{S.chip='';ask(e.target.value)});$('q').addEventListener('keydown',e=>{if(e.key==='Enter'){e.target.blur();if(S.crit&&S.crit.id)goId(S.crit.id);else if(mob)setSheet('mid')}});$('q').addEventListener('focus',()=>{hero(false);if(mob&&sheet==='peek')setSheet('mid')});
  $('sort').addEventListener('change',e=>{S.sort=e.target.value;rows()});rows();
}
function rows(){
  const g=S.chip==='proj'&&!S.q;let ids;$('chips').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===S.chip));$('qx').hidden=!S.q;$('sort').hidden=g||S.near;
  if(g){$('cnt').textContent=L.gT;$('rows').innerHTML=`<p class="no" style="margin:0 0 10px">${L.gSub}</p><div class="rows">${J.groups.map((q,i)=>{const a=q.filter(k=>P[k].st==='A'),t=a.reduce((s,k)=>s+(P[k].a||0),0);return `<button class="row" style="grid-template-columns:1fr auto" data-a="group" data-i="${i}"><span><span class="n">${L.grp} ${L.gN[i]}</span><span class="tg num" style="display:block">${q.join(', ')}</span></span><span class="r"><span class="a">${num(t)} ${L.m2}</span><br><span class="p">${L.gAv(a.length,q.length)}</span></span></button>`}).join('')}</div>`;$('ft').innerHTML='';return}
  const by={asc:(a,b)=>P[a].a-P[b].a,desc:(a,b)=>P[b].a-P[a].a,num:(a,b)=>a-b}[S.sort];
  if(S.res){const best=S.crit&&(S.crit.want.length||S.crit.near)&&S.sort==='asc';const r=best?S.res:[...S.res].sort((a,b)=>by(a.id,b.id));$('cnt').textContent=S.near?L.matchN(0):L.matchN(r.length);$('rows').innerHTML=(S.near?`<div class="none"><p>${L.none}</p><a class="bt" target="_blank" rel="noopener" href="${wa(L.noneM(S.q))}">${ic('wa')}${L.noneB}</a></div>`:'')+`<div class="rows">${r.map(x=>row(x.id,x.tags)).join('')}</div>`}
  else{ids=avail().sort(by);$('cnt').innerHTML=L.availN(ids.length);const rs=resv().sort((a,b)=>a-b);$('rows').innerHTML=`<div class="rows">${ids.map(k=>row(k)).join('')}${rs.map(k=>row(k,[])).join('')}</div>`}
  $('ft').innerHTML=`<button class="bt" data-a="about">${L.more}</button>`;
}
function ask(t,o={}){
  S.q=t;S.gid=-1;const c=parse(t,J.price);S.crit=c;S.near=false;
  if(!t.trim()||(c.empty&&!c.id)){S.res=null;if(t.trim()&&!c.id&&t.trim().length>2){S.res=null}}
  else if(c.want.includes('villa')&&!c.want.includes('proj')){S.res=null;if(o.go)return villaV()}
  else if(c.id||c.idm){const k=c.id||c.idm;S.res=P[k]&&P[k].st!=='S'&&P[k].st!=='U'?[{id:k,s:1,tags:[]}]:[];if(!S.res.length)S.res=null}
  else{S.res=rank(c,avail(),P,TR,J.groups);if(!S.res.length){S.near=true;S.res=relax(c,avail(),P,TR,J.groups)}}
  rows();if(S.res&&S.res.length&&!o.noFly)fitIds(S.res.map(r=>r.id));wake();
}
function goId(k){if(k==='225')return villaV();if(P[k]&&(P[k].st==='A'||P[k].st==='R'))plotV(k);else toast(L.noFind(k))}
function chip(c){
  hero(false);if(c==='villa')return villaV();if(S.chip===c){S.chip='';S.q='';$('q').value='';S.res=null;S.gid=-1;rows();home();return}
  S.chip=c;S.q='';$('q').value='';S.gid=-1;
  if(c==='proj'){S.res=J.groups.flat().filter(k=>P[k].st==='A').map(id=>({id,s:1,tags:[]}));S.crit=null;rows();fitIds(S.res.map(r=>r.id));if(mob)setSheet('mid')}
  else{const w={s600:{max:600,want:[]},corner:{want:['corner']},park:{want:['park']},open:{want:['open']},morning:{want:['morning']}}[c];S.crit={text:'',...w};S.res=rank(S.crit,avail(),P,TR,J.groups);S.near=false;rows();fitIds(S.res.map(r=>r.id))}
  wake();
}
function sub(html,v){S.v=v;$('vHome').hidden=true;const e=$('vSub');e.hidden=false;e.innerHTML=cma(html);$('scroll').scrollTop=0;$('bList').hidden=!S.list.length;requestAnimationFrame(()=>measure());dirty=true;wake()}
const share=(id,h,x)=>{const u=link(id,h,x),t=id?L.shareT(id):L.shareAll;if(navigator.share&&touch)navigator.share({title:t,text:t,url:u}).catch(()=>{});else{(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast(L.copied)).catch(()=>window.open(wa(t+'\n'+u),'_blank','noopener'))}};
const ring3=(p,h=6)=>{const o=[];for(let i=0;i<p.r.length;i+=2){const y=W.g.at(p.r[i],p.r[i+1]);o.push([p.r[i],y,p.r[i+1]],[p.r[i],y+h,p.r[i+1]])}return o};
const near=(a,b)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return a+d};
function frontYaw(p){const f=p.fr.filter(q=>q[3]).sort((a,b)=>b[3]*1.2+b[0]*.2-a[3]*1.2-a[0]*.2)[0]||p.fr[0];return Math.atan2(f[6],f[7])}
function viewPlot(id,o={}){const p=P[id],a=frontYaw(p)+(o.da??.34),q=cam.fit(a,o.p??.86,o.f??30,ring3(p,o.h??3));q.D*=o.k??(mob?1.32:1.75);return q}
function fitIds(ids){if(!ids.length)return;const pts=ids.flatMap(k=>ring3(P[k],10)),s=cam.s;const q=cam.fit(cam.home.a,cl(s.p,.7,.95),cam.home.f,pts);q.D=Math.max(q.D*1.16,260);if(q.D>cam.home.D*.93)Object.assign(q,cam.home);S.home=q.D>=cam.home.D*.93;cam.fly(q,{ms:1300})}
function home(ms=1500){S.home=true;cam.spin=false;cam.fly(cam.home,{ms})}

function plotV(id,o={}){
  const p=P[id];if(!p)return;hero(false);if(V.pl)V.hide();S.pid=id;S.hov=null;W.pick(id);const t=TR[id],A=p.st==='A',s=size(p),st=p.fr.filter(f=>f[3]),film=vOK(p.vid),dr=FL&&FL.best[id]&&(FL.best[id].D<330||!film),g=t.g,sh=shape(p,L,S.season),nb=p.nb.filter(k=>P[k]&&P[k].st==='A'),inl=S.list.includes(id),u=link(id);
  const F=[[t.corner?L.fCorner:t.two?L.fFront2:L.fFront,t.corner?L.fCornerV(st[0][3],st[1][3]):st.map(f=>`${L.D[f[2]]}، ${L.street(f[3])}`).join('<br>')]];if(t.corner)F.push([L.cmp[2],st.map(f=>L.D[f[2]]).join('، ')]);
  F.push([L.fSun,L.fSunV(Math.round(p.sun[0]),Math.round(p.sun[2]))],[L.fView,L.fViewV(Math.round(p.op/5)*5,L.DN[p.vd])],[L.fWalk,L.fWalkV(p.wk<60?1:Math.max(2,Math.round(p.wk/78)),num(Math.round(p.wk/10)*10))],[L.fLevel,t.flat?L.fLevelF:L.fLevelV(Math.round(p.dh),L.DN[p.dn])]);
  if(nb.length)F.push([L.fNb,nb.map(k=>`<button class="num" data-a="plot" data-id="${k}">${k}</button>`).join('')]);if(g>=0)F.push([L.grp+' '+L.gN[g],`<button data-a="group" data-i="${g}">${L.gAv(J.groups[g].filter(k=>P[k].st==='A').length,J.groups[g].length)}</button>`]);
  sub(`<div class="peek"><div class="hd"><div><span class="l">${L.plot}</span><div class="big">${id}</div></div><div style="display:flex;gap:8px"><button class="bt sq" data-a="share" data-id="${id}" aria-label="${L.share}">${ic('share')}</button><button class="bt sq" data-a="home" aria-label="${L.close}">${ic('x')}</button></div></div>
   <div style="display:flex;align-items:center;gap:12px;margin-top:8px;flex-wrap:wrap"><span class="st ${p.st}">${L[p.st]}</span>${s?`<span class="ar">${s}</span>`:''}</div>
   ${A?`<div class="pc" style="margin-top:4px"><b>${L.from(fromP(p))}</b><small>${L.fromS(J.price)}</small></div>`:''}
   <div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${wa(A?L.waPlot(id,s,u):L.waRes(id,u))}">${ic('wa')}${A?L.wa:L.resB}</a><a class="bt sq" href="tel:${TEL}" aria-label="${L.call}">${ic('phone')}</a><a class="bt sq" target="_blank" rel="noopener" href="${dirTo(p)}" aria-label="${L.route}">${ic('route')}</a><button class="bt sq ${inl?'on':''}" data-a="save" data-id="${id}" aria-pressed="${inl}" aria-label="${inl?L.saved:L.save}">${ic('heart')}</button></div></div>
   <div class="try"><button data-a="stand" data-id="${id}">${ic('eye')}${L.stand}<small>${RL?X.standT:L.standT}</small></button>${A?`<button data-a="build" data-id="${id}">${ic('house')}${L.build}<small>${L.buildT}</small></button>`:''}${dr?`<button data-a="fly" data-id="${id}">${ic('drone')}${X.fromD}<small>${X.fromDs}</small></button>`:film?`<button data-a="film">${ic('play')}${L.film}<small>${J.vdate[p.vid]?L.filmT(J.vdate[p.vid]):''}</small></button>`:''}</div>
   <div id="film"></div>
   ${A?`<h2>${L.shape}</h2><div class="fig">${sh.svg}</div>${sh.ap?`<p class="no">${L.appr}</p>`:''}`:''}
   <h2>${L.facts}</h2><dl class="fx">${F.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
   <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px"><h2 style="margin:0">${L.sunBar}</h2><div class="seg" style="width:150px"><button data-a="season" data-i="0" class="${S.season?'':'on'}">${L.sw}</button><button data-a="season" data-i="1" class="${S.season?'on':''}">${L.ss}</button></div></div><div id="bars">${bars(p.lit[S.season?2:0])}</div>
   <p class="no">${L.factNote}</p>${A?`<div class="ft"><button class="bt" data-a="card" data-id="${id}">${ic('photo')}${L.card}</button></div>`:''}<p class="no">${L.off}</p>`,'plot');
  if(cam.k>0&&!o.keep)cam.leave(900);S.home=false;setSheet('peek');if(!o.noFly)requestAnimationFrame(()=>{measure();look(id)||cam.fly(viewPlot(id),{ms:o.ms??1500})});try{history.replaceState(null,'',link(id))}catch(e){}
}
// the real picture of a plot: the one on screen if it shows the plot well, otherwise the best one
const built=id=>!!(id&&id!=='225'&&PH&&PH.B&&PH.B.pl[id]&&PH.B.pl[id].length);
function look(id,o={}){
  if(!real||!PH)return false;if(S.b0&&!built(id))S.b0=0;if(S.v!=='build'&&built(id)&&(S.b0||PH.on&&PH.bm&&!(PH.tr&&PH.tr.out))){const m=S.b0||PH.bm,n=!!S.b0;S.b0=0;PH.mode(m,{id,stay:!n,best:n,...(RL.sat.busy?{still:true}:{})});return true}const c=PH.on&&PH.cur,L_=PH.J.pl[id];if(!L_||!L_.length)return false;let i;if(c&&!c.live){const q=L_.find(q=>q[0]===c.i);if(q&&q[1]>=(o.stay?.2:.5))i=c.i}
  PH.plot(id,{...(i!==undefined?{i}:c?{az:PH.a}:{}),...(RL.sat.busy?{still:true}:{}),...o});return true;
}
function backHome(){if(V.pl)V.hide();if(S.v==='list')S.res=S.q||S.chip?S.keep:null;S.pid=null;S.gid=-1;S.v='home';W.pick(null);$('vSub').hidden=true;$('vSub').innerHTML='';$('vHome').hidden=false;$('scroll').scrollTop=0;if(cam.k>0)cam.leave();rows();setSheet('peek');requestAnimationFrame(()=>{measure();S.res&&S.res.length?fitIds(S.res.map(r=>r.id)):home()});try{history.replaceState(null,'',link())}catch(e){}wake()}
function groupV(i){
  hero(false);if(V.pl)V.hide();S.pid=null;W.pick(null);S.gid=i;const q=J.groups[i],a=q.filter(k=>P[k].st==='A'),t=a.reduce((s,k)=>s+(P[k].a||0),0),g=L.gN[i];
  sub(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${L.back}">${ic('back','bk')}</button><h2>${L.grp} ${g}</h2></div><div class="ar">${L.gTot(num(t))}</div><p class="no" style="margin:2px 0 0">${L.gAv(a.length,q.length)}. ${L.gPrice}</p><div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${wa(L.gM(g,a.join(L===T.ar?'، ':', '),link()))}">${ic('wa')}${L.gB}</a></div></div><p style="margin:16px 0 10px">${L.gUse}</p><div class="rows">${q.filter(k=>P[k].st!=='S').map(k=>row(k)).join('')}</div>`,'group');
  setSheet('peek');S.home=false;requestAnimationFrame(()=>{measure();if(real&&PH&&PH.group(i,q.flatMap(k=>P[k].r)))return;const f=cam.fit(cam.home.a,.86,30,a.flatMap(k=>ring3(P[k],8)));f.D=Math.max(f.D*1.35,190);cam.fly(f,{ms:1400})});wake();
}
function villaV(){
  hero(false);if(V.pl)V.hide();S.gid=-1;S.res=null;S.chip='';S.pid='225';W.pick('225');const v=J.villa,p=P['225'],pr1=(t,x,n='')=>`<div><span>${t}${n?` <small>${n}</small>`:''}</span><b>${num(x)} ${L.jod}</b></div>`;
  sub(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${L.back}">${ic('back','bk')}</button><h2>${L.vT}</h2><button class="bt sq" data-a="share" data-id="225" aria-label="${L.share}">${ic('share')}</button></div><p class="no" style="margin:0 0 4px">${L.vSub}</p><div class="act" style="margin-top:8px"><a class="bt pr" target="_blank" rel="noopener" href="${wa(L.vMsg+'\n'+link('225'))}">${ic('wa')}${L.vWa}</a><a class="bt sq" href="tel:${TEL}" aria-label="${L.call}">${ic('phone')}</a><a class="bt sq" target="_blank" rel="noopener" href="${dirTo(p)}" aria-label="${L.route}">${ic('route')}</a></div></div>
   ${FL&&FL.best['225']?`<div class="try"><button data-a="fly" data-id="225">${ic('drone')}${X.fromD}<small>${X.fromDs}</small></button></div>`:''}<div class="prs">${pr1(L.vSale,v.sale)}${pr1(L.vYear,v.rent)}${pr1(L.vMonth,v.rentMonth,L.vDep)}</div><div class="sum"><div><b>${num(v.land)}</b><span>${L.vLand}، ${L.m2}</span></div><div><b>${num(v.built)}</b><span>${L.vBuilt}، ${L.m2}</span></div><div><b>${v.beds} + ${v.baths}</b><span>${L.vRooms(v.beds,v.baths)}</span></div></div>
   <h2>${L.vAll}</h2><div class="gal">${v.photos.map(f=>`<img src="../${f[0]}" width="${f[1]}" height="${f[2]}" style="aspect-ratio:${f[1]}/${f[2]}" loading="lazy" alt="${L.vT}">`).join('')}</div><h2>${L.vReel}</h2><video class="v" style="aspect-ratio:9/16;max-height:60vh;width:auto;margin:auto" controls playsinline preload="none" poster="../vid/villa.webp" src="../vid/villa.mp4"></video>
   <ul class="li" style="margin-top:18px">${L.vFeat.map(x=>`<li style="grid-template-columns:24px 1fr">${ic('check')}<span>${x}</span></li>`).join('')}</ul><div class="ft"><a class="bt" target="_blank" rel="noopener" href="${v.listing}">${ic('link')}${L.vList}</a></div>`,'villa');
  if(cam.k>0)cam.leave(900);S.home=false;setSheet('peek');requestAnimationFrame(()=>{measure();look('225')||cam.fly(viewPlot('225',{p:.62,h:10,k:mob?1.5:1.9,da:.45}),{ms:1700})});try{history.replaceState(null,'',link('225'))}catch(e){}wake();
}
function aboutV(){
  hero(false);const I=['shield','wifi','trees','school','car','store'];if(V.pl)V.hide();S.pid=null;S.gid=-1;W.pick(null);
  sub(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${L.back}">${ic('back','bk')}</button><h2>${L.more}</h2></div>
  <div class="mk"><button class="bt pr" data-a="tour">${ic('play')}<span>${L.tour}<small>${L.tourS}</small></span></button><button class="bt" data-a="ar">${ic('ar')}<span>${L.ar}<small>${L.arS}</small></span></button>${mob?'':`<a class="bt" href="?tv">${ic('tv')}<span>${L.tv}<small>${L.tvS}</small></span></a>`}<a class="bt" href="../">${ic('map')}<span>${L.real}<small>${L.realS}</small></span></a></div>
  <h2>${L.svcT}</h2><ul class="li">${L.svc.map((s,i)=>`<li>${ic(I[i])}<span>${s[0]}<small>${s[1]}</small></span><span></span></li>`).join('')}</ul>
  <h2>${L.near}</h2><ul class="li pl">${L.nearL.map(s=>`<li><span>${s[0]}</span><b style="font-weight:600;white-space:nowrap">${s[1].replace(/^[\d–]+/,'<span class="num">$&</span>')}</b></li>`).join('')}</ul>
  <h2>${L.contact}</h2><div class="mk"><a class="bt pr" target="_blank" rel="noopener" href="${wa(L.waTop)}">${ic('wa')}<span class="num">0797 033 330</span></a><a class="bt" href="tel:${TEL}">${ic('phone')}<span>${L.call}</span></a><a class="bt" href="mailto:info@greenland.jo">${ic('mail')}<span class="num">info@greenland.jo</span></a><a class="bt" target="_blank" rel="noopener" href="${LOC}">${ic('pin')}<span>${L.loc}</span></a></div>
  <h2>${L.how}</h2>${RL?`<p style="margin-bottom:10px">${X.how(...RL.J.dates)}</p>`:''}${PH&&PH.B?`<p style="margin-bottom:10px">${X.aiH}</p>`:''}<p>${L.howT}</p><p class="no">${L.off}</p>`,'about');setSheet(mob?'full':'mid');if(cam.k>0)cam.leave(900);home(1300);
}
function listV(){
  hero(false);if(V.pl)V.hide();S.gid=-1;const l=S.list.filter(k=>P[k]&&P[k].st!=='S');S.pid=null;W.pick(null);if(S.v!=='list')S.keep=S.res;S.res=l.length?l.map(id=>({id,s:1,tags:[]})):null;
  const f=k=>{const p=P[k],st=p.fr.filter(q=>q[3]);return [size(p)||L.R,p.a?`${fromP(p)} ${L.jod}`:L.onReq,st.map(q=>L.D[q[2]]).join('<br>'),st.map(q=>q[3]+' '+L.m).join('<br>'),L.hrs(Math.round(p.sun[0])),L.min(p.wk<60?1:Math.max(2,Math.round(p.wk/78))),p.op+'%']},C=l.map(f);
  sub(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${L.back}">${ic('back','bk')}</button><h2>${L.listN(l.length)}</h2></div>${l.length?`<div class="cw"><table class="cmp"><thead><tr><th></th>${l.map(k=>`<th scope="col"><button class="num" data-a="plot" data-id="${k}">${k}</button></th>`).join('')}</tr></thead><tbody>${L.cmp.map((t,i)=>`<tr><th scope="row">${t}</th>${C.map(c=>`<td>${c[i]}</td>`).join('')}</tr>`).join('')}<tr><th></th>${l.map(k=>`<td><button data-a="unsave" data-id="${k}" aria-label="${L.del} ${k}">${ic('trash')}</button></td>`).join('')}</tr></tbody></table></div><div class="ft"><a class="bt pr" target="_blank" rel="noopener" href="${wa(L.listM(l.map(k=>`- ${L.plot} ${k}${P[k].a?` (${size(P[k])})`:''}: ${link(k)}`).join('\n'),''))}">${ic('wa')}${L.listSend}</a></div><p class="no">${L.factNote}</p>`:`<p>${L.listE}</p>`}`,'list');setSheet('mid');if(l.length)fitIds(l);wake();
}
/* ---------- build a house ---------- */
const enc=o=>`b=${o.f}.${Math.round(o.s*100)}.${o.r}.${o.c}.${o.p}.${o.t}`,dec=s=>{const a=(s||'').split('.').map(Number);return a.length===6&&a.every(x=>x>=0)?{f:cl(a[0],1,3),s:cl(a[1]/100,0,1),r:a[2]?1:0,c:cl(a[3],0,3),p:a[4]?1:0,t:a[5]?1:0}:null};
function buildV(id,o,stay){
  hero(false);S.pid=id;if(o)S.o={...o};W.pick(id);
  const b=(k,v,t)=>`<button data-a="opt" data-k="${k}" data-v="${v}" class="${S.o[k]==v?'on':''}">${t}</button>`;
  sub(`<div class="peek"><div class="top2"><button class="bt sq" data-a="plot" data-id="${id}" aria-label="${L.back}">${ic('back','bk')}</button><h2>${L.buildT}، ${L.plot} <span class="num">${id}</span></h2></div>
  <div class="ct"><span class="l">${L.bFl}</span><div class="seg" id="oF">${[1,2,3].map(v=>b('f',v,v)).join('')}</div><label for="oS">${L.bSize}<b id="oV" style="display:block;color:var(--fg);font-weight:600"></b></label><input id="oS" type="range" min="0" max="100" value="${Math.round(S.o.s*100)}"></div><div class="sum" id="sum"></div></div>
  <div class="ct" style="margin-top:16px"><span class="l">${L.bRoof}</span><div class="seg" id="oR">${L.bRoofs.map((t,i)=>b('r',i,t)).join('')}</div><span class="l">${L.bStone}</span><div class="sw" id="oC">${STONES.map((c,i)=>`<button data-a="opt" data-k="c" data-v="${i}" class="${S.o.c===i?'on':''}" aria-label="${L.stones[i]}" style="background:rgb(${c.map(x=>Math.round(255*Math.pow(x,1/2.2))).join(',')})"></button>`).join('')}</div><span class="l"></span><div style="display:flex;gap:8px"><button class="bt wd ${S.o.p?'on':''}" data-a="opt" data-k="p" data-v="x">${L.bPool}</button><button class="bt wd ${S.o.t?'on':''}" data-a="opt" data-k="t" data-v="x">${L.bTrees}</button></div></div>
  <div class="ft"><a class="bt pr" id="bW" target="_blank" rel="noopener">${ic('wa')}${L.bSend}</a><div style="display:flex;gap:8px"><button class="bt wd" data-a="card" data-id="${id}">${ic('photo')}${L.bShot}</button><button class="bt wd" data-a="stand" data-id="${id}">${ic('eye')}${L.stand}</button></div>${FL&&FL.best[id]?`<button class="bt wd" data-a="flyb" data-id="${id}">${ic('drone')}${X.inF}</button>`:''}</div><p class="no">${L.bNote}</p>`,'build');
  $('oS').addEventListener('input',e=>{S.o.s=e.target.value/100;house()});house(true);S.home=false;setSheet('peek');requestAnimationFrame(()=>{measure();if(!stay)look(id,{stay:true,fill:mob?.8:.52})||cam.fly(viewPlot(id,{p:.50,h:9,k:mob?1.18:1.5,da:.55,f:32}),{ms:1500})});
}
function house(first){const id=S.pid,p=P[id],r=V.show(id,p,S.o);if(!r)return;V.g.traverse(o=>o.layers.enable(3));W.dirtyShadow=true;if(first&&!S.still){vgrow=0;V.grow(0)}else{vgrow=null;V.grow(1)}
  $('sum').innerHTML=cma(`<div><b class="num">${num(r.total)}</b><span>${L.bTotal}، ${L.m2}</span></div><div><b class="num">${num(r.garden)}</b><span>${L.bGarden}، ${L.m2}</span></div><div><b class="num">${r.cover}%</b><span>${L.bCover}</span></div>`);$('oV').textContent=num(r.A)+' '+L.m2;const h=enc(S.o);$('bW').href=wa(L.bMsg(id,L.bFlN(S.o.f),num(r.total),link(id,h)));try{history.replaceState(null,'',link(id,h))}catch(e){}dirty=true;wake()}
/* ---------- stand on the plot ---------- */
function standV(id){
  if(real&&PH){const v={...viewPlot(id),a:PH.on?PH.a:cam.s.a},go=()=>{S.wasR=true;standV(id)};if(PH.on){quick(false);PH.leave(v,{ms:900,then:go})}else{quick(false);go()}return}
  const p=P[id];S.pid=id;const b=V.pl&&S.v==='build';S.from=S.v;let x=p.c[0],z=p.c[1],a=Math.atan2(-Math.cos(p.va*Math.PI/180),-Math.sin(p.va*Math.PI/180));if(b){const f=plan(p,S.o).fr;const k=Math.min((f.F[3]||12)+1.5,15.5),h=V.pl.h,qx=f.o[0]+h.cu*f.ux,qz=f.o[1]+h.cu*f.uz;let bo=5,bc=-1;for(const o of [5,-5,2.5,-2.5,7.5,-7.5]){const X=qx-f.vx*k+f.ux*o,Z=qz-f.vz*k+f.uz*o,A0=Math.atan2(qx+f.vx*4-X,qz+f.vz*4-Z);let c=9;for(let i=0;i<W.b.la.length;i++){const lx=W.b.lx[2*i]/39.9-820-X,lz=W.b.lx[2*i+1]/39.9-320-Z,d=Math.hypot(lx,lz);if(d<k+3){let q=Math.abs(Math.atan2(lx,lz)-A0);if(q>Math.PI)q=2*Math.PI-q;c=Math.min(c,q)}}if(c>bc+.12){bc=c;bo=o}}
    x=qx-f.vx*k+f.ux*bo;z=qz-f.vz*k+f.uz*bo;a=Math.atan2(x-(qx+f.vx*4),z-(qz+f.vz*4))}
  S.eye=b?0:1;const e=b?1.7:+L.eyeH[1];W.farM.visible=!real;cam.stand(x,z,e,a);if(b){cam.st.p=.10;cam.st.f=70}const g=typeof DeviceOrientationEvent!=='undefined'&&touch;
  $('stand').innerHTML=`<div class="tp"><div class="tt"><span>${L.standOn(id)}</span><span id="hd"></span></div><button class="bt" data-a="leave">${L.exit}</button></div><div class="bm"><span class="hn">${L.look}</span><div class="seg" id="eyes">${L.eye.map((t,i)=>`<button data-a="eye" data-i="${i}" class="${S.eye===i?'on':''}">${t}</button>`).join('')}</div>${g?`<button class="bt" data-a="gyro">${ic('device')}${L.turnOn}</button>`:''}</div>`;D3=$('hd');$('stand').hidden=false;R.classList.add('standing');$('sunbar').classList.remove('off');wake();
}
let gy=null;
function gyro(){const go=()=>{let b=null;gy=e=>{if(e.alpha==null||!cam.st)return;if(!b)b={al:e.alpha,a:cam.st.a};let d=e.alpha-b.al;d=((d+540)%360)-180;cam.st.a=b.a+d*Math.PI/180;cam.st.p=cl((e.beta-90)*Math.PI/180,-1.1,1);cam.apply();dirty=true;wake()};addEventListener('deviceorientation',gy)};const D=DeviceOrientationEvent;if(D.requestPermission)D.requestPermission().then(r=>r==='granted'&&go()).catch(()=>{});else go()}
function leave(){if(gy){removeEventListener('deviceorientation',gy);gy=null}R.classList.remove('standing');$('stand').hidden=true;D3=null;cam.leave();sunVis();wake()}
// after standing: back to the real picture of the same plot
function stood(){if(!S.wasR)return;S.wasR=false;const id=S.pid;setTimeout(()=>{if(!real&&PH&&cam.k===0){if(id&&P[id]&&S.v!=='home')realNear(id,{stay:true});else setReal(true,true)}},60)}
/* ---------- share picture ---------- */
const aiW=()=>X.ai;      // inside card() X is a place on the picture
async function card(id){
  const p=P[id],w=1080,h=1350,vh=880,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),s0={...cam.s},i0={...cam.in},n0_={...cam.ins},W1=W.w,H1_=W.h,b=S.v==='build',pv=U.uLab.value,k0=cam.k;
  const pq=real&&PH&&PH.J.pl[id]&&PH.J.pl[id].length?await PH.shot(id,w,vh,b,x,()=>stepTiles(1)):false;
  const bu=pq==='built';if(!pq){cam.in={l:0,r:0,t:0,b:0};cam.ins={...cam.in};cam.k=0;W.resize(w,vh,1);Object.assign(cam.s,viewPlot(id,b?{p:.46,h:9,k:1.02,da:.55,f:32}:{p:.66,h:4,k:1.55}));cam.apply();U.uLab.value=b?0:1;W.render();x.drawImage($('c'),0,0,w,vh);
  U.uLab.value=pv;cam.in=i0;cam.ins=n0_;cam.k=k0;Object.assign(cam.s,s0);W.resize(W1,H1_,pr);cam.apply()}dirty=true;wake();
  const ar=L===T.ar,X=ar?w-60:60,al=ar?'right':'left',ft=(z,wt)=>`${wt} ${z}px "Lexend Variable","Readex Pro Variable",sans-serif`;if(bu){x.font=ft(28,600);x.direction=ar?'rtl':'ltr';x.textAlign='center';x.textBaseline='alphabetic';const tw=x.measureText(aiW()).width+44,bx=ar?w-tw-28:28;x.fillStyle='rgba(16,38,27,.88)';x.fillRect(bx,vh-86,tw,58);x.fillStyle='#fff';x.fillText(aiW(),bx+tw/2,vh-47)}x.fillStyle='#fff';x.fillRect(0,vh,w,h-vh);x.fillStyle='#00874b';x.fillRect(0,vh,w,10);x.direction=ar?'rtl':'ltr';x.textAlign=al;x.textBaseline='alphabetic';
  x.fillStyle='#52675c';x.font=ft(34,500);x.fillText(L.plot,X,vh+66);x.fillStyle='#10261b';x.font=ft(146,300);x.fillText(id,X+(ar?6:-6),vh+196);x.font=ft(50,600);x.fillText(b&&V.pl?`${L.bFlN(S.o.f)}، ${num(V.pl.total)} ${L.m2}`.replace('،',ar?'،':','):size(p),X,vh+268);x.font=ft(38,500);x.fillText(L.from(fromP(p)),X,vh+324);
  x.font=ft(34,600);x.fillText(ar?'واتساب \u20660797 033 330\u2069':'WhatsApp 0797 033 330',X,vh+380);
  x.fillStyle='#52675c';x.font=ft(22,400);{const m=w-120-300;let l='',y=vh+418;for(const t of (b?L.bNote.split(/[.]/)[0]+'. ':'').concat(L.cardFoot).split(' ')){if(l&&x.measureText(l+' '+t).width>m){x.fillText(l,X,y);l=t;y+=30}else l=l?l+' '+t:t}x.fillText(l,X,y)}
  const S2=230,qx=ar?70:w-70-S2;qrTo(x,link(id,b?enc(S.o):'',bu?'built='+PH.bm:''),qx,vh+66,S2);
  await new Promise(r=>{const im=new Image();im.onload=()=>{x.fillStyle='#00874b';x.fillRect(qx,vh+316,S2,108);x.drawImage(im,qx+(S2-178)/2,vh+329,178,82);r()};im.onerror=r;im.src='../logo-white.svg'});
  const u=c.toDataURL('image/jpeg',.9),bl=await (await fetch(u)).blob(),fl=new File([bl],`greenland-${id}.jpg`,{type:'image/jpeg'}),can=navigator.canShare&&navigator.canShare({files:[fl]})&&touch;
  modal(`<div class="top2"><h2>${L.cardT}</h2><button class="bt sq" data-a="mx" aria-label="${L.close}">${ic('x')}</button></div><img class="cd" src="${u}" alt="${L.cardT} ${id}"><div class="act">${can?`<button class="bt pr" id="cS">${ic('send')}${L.cardShare}</button>`:''}<a class="bt ${can?'':'pr'}" download="greenland-${id}.jpg" href="${u}">${ic('dl')}${L.cardGet}</a></div>`);if(can)$('cS').onclick=()=>navigator.share({files:[fl],text:L.shareT(id)}).catch(()=>{});
}
/* ---------- on your table ---------- */
// phones only open augmented reality from a real tap, so a scanned code shows the picture and a button first
function arV(e){
  const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),and=/Android/.test(ua),tap=!!(e&&e.dataset),
    I='greenland.usdz#allowsContentScaling=1',N=`intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(BASE+'greenland.glb')}&mode=ar_preferred&title=GreenLand#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(BASE)};end;`;
  if(tap&&ios){const a=document.createElement('a');a.rel='ar';a.href=I;a.append(document.createElement('img'));a.click();return}
  if(tap&&and){location.href=N;return}
  const im=`<img src="ar.jpg" width="960" height="370" alt="${L.ar}" style="display:block;width:100%;height:auto">`;
  modal(`<div class="top2"><h2>${L.ar}</h2><button class="bt sq" data-a="mx" aria-label="${L.close}">${ic('x')}</button></div>${ios?`<a rel="ar" href="${I}" style="display:block;border:1.5px solid var(--ln)">${im}</a><p style="margin-top:12px">${L.arTap}</p>`:and?`${im}<div class="act"><a class="bt pr" href="${esc(N)}">${ic('ar')}${L.arGo}</a></div>`:`${im}<p style="margin-top:12px">${L.arQ}</p>${qr(BASE+'?ar')}<p class="no" style="margin:0">${L.arI}</p>`}`);
}
/* ---------- guided flight and office screen ---------- */
const wait=(ms,tk)=>new Promise(r=>{let t=0;const o=tk.tick;tk.tick=dt=>{t+=dt*1000;if(t>=ms||tk.off){tk.tick=null;r()}}});
const flyP=(v,ms)=>new Promise(r=>cam.fly(v,{ms,then:r}));
function capt(t){const e=$('cap');if(!t){e.hidden=true;return}e.hidden=false;e.innerHTML=`<p>${t}</p><br><button class="bt" data-a="stop">${ic('stop')}${L.stop}</button>`;if(S.tv)e.querySelector('button').remove()}
async function runTour(loop){
  const tk=tour={off:false};if(V.pl)V.hide();S.pid=null;W.pick(null);S.res=null;S.gid=-1;S.v='home';$('vSub').hidden=true;$('vHome').hidden=false;hero(false);R.classList.add('tour');const i0={...cam.in};cam.in={l:0,r:0,t:0,b:0};S.live=false;S.day=0;const C=L.cap,ok=()=>!tk.off,h0=S.h;
  const H={...cam.home};const st=async(cap,v,ms,h,hms,dw)=>{if(!ok())return;capt(cap);if(h!=null)sunTo(h,hms);await flyP(v,ms);if(!ok())return;cam.spin=true;await wait(dw,tk);cam.spin=false};
  wake();setSun(6.9);const pk_=viewPlotAt(-520,-32,.42,.60,230);
  await st(C[0],{...H,D:H.D*.80,a:H.a-.5,p:.40},10,8.6,5200,5000);
  if(real&&PH){
    const pt=async(cap,go,z,ms,dr)=>{if(!ok())return;capt(cap);if(!await go()||!ok())return;await PH.done();if(!ok())return;PH.drift(z,dr||ms+900);await wait(ms,tk);return ok()};
    await pt(C[1],()=>PH.ground(-330,30,{zoom:1.02}),1.16,4600);await pt(C[2],()=>PH.ground(-520,-32,{reach:90,zoom:1.02}),1.18,4600);
    if(ok()){S.pid='225';S.v='villa';W.pick('225')}await pt(C[3],()=>PH.plot('225',{fill:.36}),1.25,5200);if(ok()){S.pid=null;S.v='home';W.pick(null)}
    if(ok())S.res=avail().map(id=>({id,s:1,tags:[]}));await st(C[4],viewPlotAt(330,30,-.35,.80,820),2400,15,1200,3400);S.res=null;
    if(PH.B){     // a house grows on one plot, then on all of them, then the evening comes
      if(ok()){S.pid='406';S.v='plot';W.pick('406')}await pt(X.home,()=>PH.mode(1,{id:'406',best:true}),1.12,6600);if(ok()){S.pid=null;S.v='home';W.pick(null)}
      const i=PH.B.all[0][0],c=PH.P[i].b.c;if(await pt(X.capB,()=>PH.mode(1,{id:null,all:1,i,F:PH.F(c[0],c[1]),zoom:1.02}),1.13,8800,15600)){capt(X.capE);PH.dusk();await wait(6000,tk)}
    }else{
    if(ok()){S.pid='408';S.v='build';W.pick('408');const r=V.show('408',P['408'],{...DEF});if(r)V.g.traverse(o=>o.layers.enable(3));V.grow(1);W.dirtyShadow=true}await pt(X.home,()=>PH.plot('408',{fill:.42}),1.22,5200);if(ok()){V.hide();S.pid=null;S.v='home';W.pick(null)}
    }
  }else{
  await st(C[1],viewPlotAt(-330,30,-.55,.42,420),4200,10,3800,2200);
  await st(C[2],pk_,3200,11.5,3000,3000);
  if(ok()){S.pid='225';S.v='villa';W.pick('225')}await st(C[3],viewPlot('225',{p:.5,h:9,k:2.1,da:.5}),3400,13,3000,3000);if(ok()){S.pid=null;S.v='home';W.pick(null)}
  if(ok())S.res=avail().map(id=>({id,s:1,tags:[]}));await st(C[4],viewPlotAt(330,30,-.35,.62,820),3600,15,3200,3000);S.res=null;
  if(ok()){capt(C[5]);const p=P['408'];W.farM.visible=!real;cam.stand(p.c[0],p.c[1],8.4,Math.atan2(-Math.cos(p.va*Math.PI/180),-Math.sin(p.va*Math.PI/180)),2600);sunTo(16.9,4200);await wait(2700,tk);const a0=cam.st&&cam.st.a;let t=0;while(ok()&&t<3600){await wait(33,tk);t+=33;if(cam.st){cam.st.a=a0+t/3600*.8;cam.apply();dirty=true}}cam.leave(2400);await wait(700,tk)}}
  await st(C[6],{...H,D:H.D*.92,p:.70},3600,19.3,6200,4200);
  R.classList.remove('tour');capt(null);cam.in=i0;cam.spin=false;if(tour===tk)tour=null;S.res=null;if(!loop){S.live=true;setSun(clampNow());home()}
}
const viewPlotAt=(x,z,a,p,D)=>({x,z,a,p,D:D*(mob?1.5:1),f:30});
function stopTour(){if(!tour)return;tour.off=true;cam.tw=null;sunTw=null;const f=tour.tick;f&&f(0);if(cam.k>0)cam.leave(600);if(V.pl)V.hide();tour=null;S.pid=null;S.v='home';W.pick(null);S.res=null;R.classList.remove('tour');capt(null);layout();setSun(clampNow());home()}
async function office(){
  R.classList.add('tour','tv');const e=document.createElement('div');e.id='tv';const g=document.createElement('div');g.id='tvL';g.innerHTML='<i class="lg"></i>';document.body.append(e,g);
  const show=id=>{const p=P[id],f=p.fr.filter(q=>q[3]);e.innerHTML=cma(`<div class="k"><div class="big num">${id}</div></div><div class="k gr"><p>${size(p)}، ${L.from(fromP(p))}</p><p class="m">${(TR[id].corner?[L.fCornerV(f[0][3],f[1][3])]:f.map(q=>L.D[q[2]]+'، '+L.street(q[3]))).join('، ')}</p><p class="m">${L.wa} <span class="num">0797 033 330</span></p></div><div class="k q">${qr(link(id),'')}<span>${L.scan}</span></div>`);e.hidden=false};
  let n=0;
  // between the rounds: one of the drone films, with the plots on it as they stand today
  const film=async()=>{if(!FL)return;const tk=tour={off:false},i=n++%FL.J.c.length;R.classList.add('tour');flyGo(i,0);capt((L===T.ar?FL.J.c[i].ar:FL.J.c[i].en)+(L===T.ar?'، ':', ')+X.shot(FL.J.date));let t=0;while(!FL.end&&t<45000){await wait(200,tk);t+=200}capt(null);flyEnd(true);S.pid=null;S.v='home';cam.in={l:0,r:0,t:0,b:0};await flyP(cam.home,1800);tour=null};
  for(;;){e.hidden=true;await runTour(true);await film();R.classList.add('tour');cam.in={l:0,r:0,t:0,b:W.h*.24};let h=8;for(const id of avail().sort((a,b)=>P[a].a-P[b].a)){if(!P[id]||P[id].st!=='A')continue;const tk=tour={off:false};S.pid=id;S.v='plot';W.pick(id);show(id);h=h>19.4?8:h+.55;if(real&&PH&&PH.J.pl[id]){const b=built(id)?PH.ringB(id,1)[0].i:undefined;if(await PH.plot(id,b===undefined?{az:PH.on?PH.a:undefined}:{i:b})){await PH.done();PH.drift(1.14,7600)}await wait(b===undefined?6800:4200,tk);if(b!==undefined&&!tk.off&&await PH.mode(1,{id,i:b})){picBar();aiL();await PH.done();await wait(6400,tk)}continue}sunTo(h,2600);await flyP(viewPlot(id,{p:.72,k:1.5}),2800);cam.spin=true;await wait(6200,tk);cam.spin=false}S.pid=null;S.v='home';W.pick(null);tour=null}
}
/* ---------- shell ---------- */
function modal(h){$('modal').innerHTML=`<div class="bx1" role="dialog" aria-modal="true">${h}</div>`;$('modal').hidden=false;const b=$('modal').querySelector('button');b&&b.focus()}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
function hero(on){S.hero=on;$('hero').classList.toggle('off',!on);dirty=true;if(cam)kick()}
function measure(){
  if(!mob){vis=0;return}const k=$('vSub').hidden?null:$('vSub').querySelector('.peek'),H=innerHeight,sc=$('scroll').scrollTop;let q=0;if(k)q=k.offsetHeight+24+16;else if($('vSub').hidden){const b=$('vHome').querySelector('.cnt');q=b?b.offsetTop+b.offsetHeight+24-$('vHome').offsetTop+2:200}else q=H*.5;
  snap={peek:Math.min(Math.round(q),H*.62),mid:Math.round(H*.6),full:H-64};if(snap.mid<snap.peek+60)snap.mid=Math.min(snap.full,snap.peek+140);applySheet();
}
function applySheet(){if(!mob)return;vis=snap[sheet]||200;const p=$('panel');p.dataset.s=sheet;p.style.setProperty('--vis',vis+'px');R.style.setProperty('--pk',vis+'px');cam.in={l:0,r:0,t:58,b:sheet==='full'?snap.mid:vis+(sunOn()?70:0)};sunVis();wake()}
function setSheet(s){sheet=s;if(s==='peek')$('scroll').scrollTop=0;if(mob)applySheet()}
const sunOn=()=>!(PH&&PH.on)&&(!mob||(sheet==='peek'&&['home','plot','build','villa','group'].includes(S.v)));
function sunVis(){$('sunbar').classList.toggle('off',!(sunOn()||R.classList.contains('standing')))}
// the land that has to be on screen at the start: every plot for sale or reserved, the villa and the park
const ends=()=>{const o=[[-600,-60],[-440,-60],[-520,20]];for(const k in P)if(P[k].st!=='S'&&P[k].st!=='U'||k==='225')for(let i=0,r=P[k].r;i<r.length;i+=2)o.push([r[i],r[i+1]]);return o};
let tbx=[]; // where the logo and the map buttons are: signs do not go under them
const under=(x,y)=>tbx.some(b=>x+46>b.left&&x-46<b.right&&y-24>b.top&&y-66<b.bottom);
// the first view is turned so that the signs of the villa and the park stay clear of the buttons
function signCost(q,ins){
  const s=cam.s,n=cam.ins,e=cam.ext,c=W.cam;let k=0;cam.s={...s,...q};cam.ins={...ins};cam.ext=null;cam.apply();
  for(const [x,z,u] of [[...P['225'].c,15],[-520,-35,13]]){const m=c.projectionMatrix.elements,g=c.matrixWorldInverse.elements,y=W.g.at(x,z)+u,a=g[0]*x+g[4]*y+g[8]*z+g[12],b=g[1]*x+g[5]*y+g[9]*z+g[13],d=-(g[2]*x+g[6]*y+g[10]*z+g[14]),X=((m[0]*a-m[8]*d)/d*.5+.5)*W.w,Y=(.5-(m[5]*b-m[9]*d)/d*.5)*W.h;if(X<50||X>W.w-50||Y<70||under(X,Y))k++}
  cam.s=s;cam.ins=n;cam.ext=e;cam.apply();return 1+.3*k;
}
function frameHome(){tbx=['tools','logo','bMenu','bLang'].map(k=>$(k).getBoundingClientRect()).filter(r=>r.width);const i=cam.in,rt=L.dir==='rtl',q=!cam.pts?[0,0,0]:mob?[W.w*.1,W.w*.05,58]:[150,30,84];cam.in={l:i.l+q[rt?0:1],r:i.r+q[rt?1:0],t:i.t+q[2],b:mob&&sheet!=='peek'?snap.peek+70:i.b};cam.cost=cam.pts?q=>signCost(q,i):null;cam.setHome();cam.in=i}
function layout(first){
  const w=innerWidth,h=innerHeight;mob=w<900;$('panel').style.transform='';const m=mob?1.75:2;if(first||!pr)pr=Math.min(devicePixelRatio||1,m);W.resize(w,h,pr);const sl=L.dir==='rtl'?'r':'l';cam.in={l:0,r:0,t:mob?58:20,b:mob?200:110};if(S.tv)cam.in={l:0,r:0,t:30,b:70};else if(!mob)cam.in[sl]=410;
  if(mob)measure();else{R.style.setProperty('--pk','0px');sunVis()}if(first)cam.ins={...cam.in};if(real)cam.minD=near0();
  hpK='';frameHome();if(S.home&&!first&&!intro){Object.assign(cam.s,cam.home);cam.apply()}dirty=true;
}
function bindSheet(){const g=$('grab'),p=$('panel');let y0=0,v0=0,on=false,mv=0,ly=0,vy=0,lt=0;const dn=e=>{if(!mob)return;if(e.currentTarget===p&&(sheet!=='peek'||e.target.closest('input,select,.chips,#grab')))return;on=true;mv=0;y0=ly=e.clientY;v0=vis;vy=0;lt=e.timeStamp};
  const move=e=>{if(!on)return;const d=y0-e.clientY;mv=Math.max(mv,Math.abs(d));if(mv>6){p.classList.add('drag');vy=(ly-e.clientY)/Math.max(1,e.timeStamp-lt);const v=cl(v0+d,120,snap.full);p.style.setProperty('--vis',v+'px');vis=v}ly=e.clientY;lt=e.timeStamp};
  const up=e=>{if(!on)return;on=false;p.classList.remove('drag');if(mv<=6){if(e.currentTarget===g||e.target.closest('#grab')){setSheet(sheet==='peek'?'mid':sheet==='mid'?'full':'peek')}return}clickOff=performance.now();const o=['peek','mid','full'];let b='peek';const t=vis+vy*170;for(const k of o)if(Math.abs(snap[k]-t)<Math.abs(snap[b]-t))b=k;setSheet(b)};
  g.addEventListener('pointerdown',e=>{g.setPointerCapture(e.pointerId);dn(e)});g.addEventListener('pointermove',move);g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);p.addEventListener('pointerdown',dn);addEventListener('pointermove',e=>on&&move(e));addEventListener('pointerup',e=>on&&up({currentTarget:p,target:e.target,timeStamp:e.timeStamp}))}
let clickOff=0;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null;
function mic(){if(rec){rec.stop();return}try{rec=new SR()}catch(e){return}rec.lang=L===T.ar?'ar-JO':'en-US';rec.interimResults=true;const b=$('mic'),q=$('q');b.classList.add('rec');q.placeholder=L.hear;rec.onresult=e=>{const t=[...e.results].map(r=>r[0].transcript).join(' ');q.value=t;S.chip='';ask(t,{noFly:!e.results[e.results.length-1].isFinal})};rec.onend=()=>{rec=null;b.classList.remove('rec');q.placeholder=L.ask};rec.onerror=e=>{if(!/no-speech|aborted/.test(e.error||''))toast(L.micErr)};try{rec.start()}catch(e){rec.onend();toast(L.micErr)}}
function setLang(l){L=T[l];X=XT[l];R.lang=l;R.dir=L.dir;mem.set('lang',l);document.title=L.title;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=L[e.dataset.t]);$('bLang').textContent=L.otherL;$('bLang').setAttribute('aria-label',L.other);$('bMenu').innerHTML=ic('menu');$('bMenu').setAttribute('aria-label',L.menu);$('bN').innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l5.6 17.2L12 16z" fill="currentColor"/><path d="M12 2.5L6.4 19.7 12 16z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';$('bN').setAttribute('aria-label',L.north2);$('bHome').innerHTML=ic('fit');$('bHome').setAttribute('aria-label',L.home);$('bList').innerHTML=ic('heart');$('bList').setAttribute('aria-label',L.list);$('c').setAttribute('aria-label',L.h1)}
function relang(){const l=L===T.ar?'en':'ar';setLang(l);mkPins();realUI();W.compass(L===T.ar?['ش','ق','ج','غ']:['N','E','S','W']);homeV();drawSun();layout();picBar();aiL();const v=S.v,i=S.pid,g=S.gid;if(v==='plot')plotV(i,{noFly:true});else if(v==='build')buildV(i);else if(v==='villa')villaV();else if(v==='group')groupV(g);else if(v==='about')aboutV();else if(v==='list')listV();else{measure();home(600)}}
const A={
  pl:()=>PH.turn(-1),pr:()=>PH.turn(1),bm:e=>{const m=+e.dataset.m;if(!PH||!PH.on||m===PH.bm)return;if(m&&V.pl)V.hide();PH.mode(m).then(()=>picBar());dirty=true;wake()},bp:e=>plotV(e.dataset.id),future:()=>futureV(1),real:()=>setReal(!real),fly:e=>flyTo(e.dataset.id),flyb:e=>{const id=e.dataset.id,b=FL.best[id];if(b)flyGo(b.i,b.t,id,true)},flights:flightsV,flight:e=>flyGo(+e.dataset.i,0),fx:flyEnd,fp:()=>{if(FL.end){FL.seek(0);FL.play()}else FL.want?FL.pause():FL.play();flyUI(true)},fr:e=>{FL.rate=FL.rate>=2?1:FL.rate+.5;FL.v.playbackRate=FL.rate;flyUI(true)},fw:flyWalk,fc:()=>{$('fcard').hidden=true;S.pid=S.fh||null;if(S.fh)S.v='build';W.pick(S.pid);FL.play();flyUI(true)},fd:e=>{const id=e.dataset.id;flyEnd(true);id==='225'?villaV():plotV(id)},
  lang:relang,about:()=>S.v==='about'?backHome():aboutV(),home:()=>{if(PH&&PH.on&&PH.bm&&S.v==='plot'&&!PH.tr){futureV(PH.bm,{i:PH.cur.b&&PH.B.all.some(a=>a[0]===PH.cur.i)?PH.cur.i:undefined});return}backHome()},villa:villaV,plot:e=>plotV(e.dataset.id),group:e=>groupV(+e.dataset.i),chip:e=>chip(e.dataset.c),qx:()=>{S.q='';S.chip='';$('q').value='';S.res=null;S.near=false;S.crit=null;rows();home()},mic,
  fit:()=>{if(S.v!=='home')backHome();else home()},north:()=>{cam.spin=false;const a=34.4*Math.PI/180;if(PH&&PH.on){const b=PH.ring.map(c=>[Math.cos(PH.az(PH.P[c.i],PH.foc)-a),c.i]).sort((p,q)=>q[0]-p[0])[0];if(b&&PH.cur&&b[1]!==PH.cur.i){const p=PH.id&&P[PH.id];PH.open(b[1],PH.foc,{ring:PH.ring,box:p?PH.box(PH.P[b[1]],p.r,2):null})}return}if(cam.turning()){const q=cam.whole(a);cam.fly(q,{ms:1100})}else cam.fly({a},{ms:900,flat:true})},list:listV,share:e=>share(e.dataset.id,S.v==='build'?enc(S.o):'',S.v==='plot'&&PH&&PH.on&&PH.bm?'built='+PH.bm:''),fs:()=>share(S.pid,S.fh&&S.v==='build'?enc(S.o):'',S.pid?'fly=1':'fly='+FL.J.c[FL.i].id),
  save:e=>{const k=e.dataset.id,i=S.list.indexOf(k);if(i<0)S.list.push(k);else S.list.splice(i,1);mem.set('list',S.list.join(','));const on=i<0;e.classList.toggle('on',on);e.setAttribute('aria-pressed',on);e.setAttribute('aria-label',on?L.saved:L.save);$('bList').hidden=!S.list.length;if(on)toast(L.listN(S.list.length))},unsave:e=>{S.list=S.list.filter(k=>k!==e.dataset.id);mem.set('list',S.list.join(','));listV()},
  stand:e=>standV(e.dataset.id),leave,eye:e=>{S.eye=+e.dataset.i;cam.st.te=+L.eyeH[S.eye];$('eyes').querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===S.eye));wake()},gyro:e=>{gyro();e.remove()},build:e=>buildV(e.dataset.id),
  opt:e=>{const k=e.dataset.k,v=e.dataset.v;if(v==='x'){S.o[k]=S.o[k]?0:1;e.classList.toggle('on',!!S.o[k])}else{S.o[k]=+v;e.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===e))}house(k==='f')},
  film:()=>{const p=P[S.pid],e=$('film');if(e.innerHTML){e.innerHTML='';return}e.innerHTML=`<video class="v" style="margin-top:12px" controls autoplay muted loop playsinline poster="../vid/${p.vid}.webp" src="../vid/${p.vid}.mp4"></video><p class="no" style="margin-top:6px">${L.filmNote}</p>`;if(mob)setSheet('mid');setTimeout(()=>e.scrollIntoView({block:'nearest',behavior:S.still?'auto':'smooth'}),250)},
  season:e=>{S.season=+e.dataset.i;const p=P[S.pid];$('bars').innerHTML=bars(p.lit[S.season?2:0]);e.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===e));const f=$('vSub').querySelector('.fig');if(f)f.innerHTML=shape(p,L,S.season).svg},
  day:e=>{S.day=+e.dataset.i;drawSun();setSun(S.h);wake()},card:e=>card(e.dataset.id),mx:()=>{$('modal').hidden=true;$('modal').innerHTML=''},ar:arV,tour:()=>{backHome();runTour()},stop:stopTour,park:()=>{hero(false);S.home=false;if(!(real&&PH&&PH.ground(-520,-32,{reach:90})))cam.fly(viewPlotAt(-520,-32,.3,.66,250),{ms:1500});toast(L.park+(L===T.ar?'، ':', ')+L.parkS)}
};
document.addEventListener('click',e=>{if(performance.now()-clickOff<60){e.preventDefault();return}const b=e.target.closest('[data-a]');if(b){const f=A[b.dataset.a];if(f){if(b.tagName!=='A')e.preventDefault();f(b)}}else if(e.target===$('modal'))A.mx()});
addEventListener('keydown',e=>{if(FL&&FL.on&&e.key===' '){e.preventDefault();A.fp()}if(e.key==='Escape'){if(FL&&FL.on){flyEnd();return}if(!$('modal').hidden)A.mx();else if(tour&&!S.tv)stopTour();else if(R.classList.contains('standing'))leave();else if(S.v!=='home')backHome()}});
function clampNow(){const n=ammanNow().h,[r,t]=riseSet(...days());return n>r+.5&&n<t-.4?n:t-2}      // by night the page opens in afternoon light; the slider still reaches the night
const hit=(x,y)=>{const k=PH&&PH.on&&PH.bm?PH.houseAt(x,y):null;return k&&P[k].st!=='S'?k:at(x,y)};
const at=(x,y)=>{const w=cam.hit(x,y);if(!w)return null;for(const id of W.tid){const p=P[id];if(p.st!=='S'&&inRing(p.r,w[0],w[1]))return id}if(inRing(P['225'].r,w[0],w[1]))return '225';for(const k in P)if(inRing(P[k].r,w[0],w[1]))return k;return w};
function paint(id){const o=$('vHome').querySelector('.row.hi');o&&o.classList.remove('hi');if(id){const r=$('vHome').querySelector(`.row[data-id="${id}"]`);r&&r.classList.add('hi')}}

async function boot(){
  const l=Q.get('lang')||mem.get('lang')||'ar';setLang(T[l]?l:'ar');$('ldT').textContent=L.load;S.list=(mem.get('list')||'').split(',').filter(k=>/^\d{3}$/.test(k));const bar=document.querySelector('.br b');bar.style.width='18%';
  if(Q.get('view')!=='draw')preSat();
  const st=fetch('../plots-status.json?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null);
  J=await fetch('model.json'+VS).then(r=>r.json());P=J.plots;bar.style.width='34%';status(await st);TR={};for(const k in P)TR[k]=traits(k,P[k],J.groups);
  mob=innerWidth<900;if(S.tv)R.classList.add('tour','tv');const weak=mob||(navigator.deviceMemory&&navigator.deviceMemory<4);
  W=new World($('c'),{hi:!weak});await Promise.all([W.load('',J,VS),document.fonts.load('600 40px "Lexend Variable"'),document.fonts.load('500 40px "Readex Pro Variable"','شمال')]);bar.style.width='82%';
  V=new Villa(W);tl=W.tid.map(id=>[0,P[id].st==='A'?1:0,0,0]);
  cam=new Cam(W,$('c'),{still:S.still,move:()=>{dirty=true;kick()},wake,touch:()=>{if(intro)endIntro();hero(false);S.home=false;if(!hinted&&real&&PH&&!PH.on&&!wipe&&S.v==='home'){hinted=true;setTimeout(()=>{if(!PH.on&&S.v==='home')toast(X.hint)},900)}$('sunbar').classList.remove('open');if(mob&&sheet!=='peek'&&!R.classList.contains('standing'))setSheet('peek')},dbl:()=>{clearTimeout(tapT)},lock:()=>!!tour,look:(dx,dy,h,dt,slow)=>{if(!PH||!PH.on)return;if(!h&&slow)PH.vel=[0,0];PH.drag(dx,dy,h,dt);dirty=true;wake()},zoom:(x,y,k)=>{if(PH&&PH.on)PH.zoom(x,y,k)},tapZoom:(x,y)=>{if(PH&&PH.on)PH.tapZoom(x,y)},deep:(x,y)=>{if(!real||!PH||PH.on||wipe||FL&&FL.on)return false;const w=cam.hit(x,y);return !!(w&&PH.ground(w[0],w[1],{az:cam.s.a,wide:true}))},
    key:e=>{if(!PH||!PH.on)return;const k=e.key;if(!PH.cur||PH.cur.live)return;if(k==='ArrowLeft')PH.turn(-1);else if(k==='ArrowRight')PH.turn(1);else if(k==='+'||k==='=')PH.tapZoom(W.w/2,W.h/2);else if(k==='-')PH.h.up();else return;e.preventDefault();wake()},stand:k=>{W.farM.visible=k>.02&&!real;U.uFogK.value=real?0:k;W.tableMesh.visible=W.compG.visible=k<.5&&!real;if(k===0){sunVis();stood()}},
    hover:(x,y,t)=>{if(t==='touch'||tour||cam.k>0||intro||PH&&PH.on&&(PH.tr||PH.cur.live))return;const n=performance.now();if(n-(hovT||0)<45)return;hovT=n;const k=hit(x,y),id=typeof k==='string'&&P[k].st!=='U'&&S.pid!==k?k:null;$('c').classList.toggle('hov',!!id||k==='225');if(S.hov!==id){S.hov=id;paint(id);wake()}},
    tap:(x,y)=>{if(FL&&FL.on){flyTap(x,y);return}if(cam.k>0||PH&&PH.tr)return;clearTimeout(tapT);const k=hit(x,y);tapT=setTimeout(()=>{if(typeof k==='string'){if(k==='225')villaV();else if(P[k].st!=='U')plotV(k)}else if(k){const id=W.b?hitAny(k):null;if(id)toast(L.naT);else if(real&&PH&&!PH.on&&!wipe&&S.v==='home'){const w=cam.hit(x,y);w&&PH.ground(w[0],w[1],{az:cam.s.a,wide:true})}else if(mob&&!(PH&&PH.on)&&S.v!=='home'&&S.v!=='build')backHome()}},touch?230:0)}});
  homeV();mkPins();W.compass(L===T.ar?['ش','ق','ج','غ']:['N','E','S','W']);bindSun();bindSheet();$('bList').hidden=!S.list.length;
  layout(true);Object.assign(cam.s,cam.home);S.h=clampNow();drawSun();setSun(S.h);cam.apply();stepTiles(1);W.render();bar.style.width='90%';
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{measure();dirty=true;wake()});
  // the visit starts in the real view. if its pictures take too long, the drawn model comes first
  await Promise.race([new Promise(r=>realBoot(r)),new Promise(r=>setTimeout(r,mob?8000:7000))]);bar.style.width='100%';setTimeout(start,120);addEventListener('resize',()=>{clearTimeout(boot.r);boot.r=setTimeout(()=>{layout();wake()},120)});document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
  setInterval(async()=>{if(document.hidden)return;const s=await fetch('../plots-status.json?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null);if(status(s)){if(S.v==='home')rows();wake()}if(S.live&&!sunTw&&!tour&&!picS&&S.day===0)setSun(clampNow())},60000);
  $('c').addEventListener('webglcontextlost',e=>{e.preventDefault();setTimeout(()=>location.reload(),400)});window.GL={RU,get RL(){return RL},get FL(){return FL},get PH(){return PH},get tour(){return tour},setReal,W,cam,S,A,U,V,plotV,villaV,groupV,buildV,standV,aboutV,listV,ask,setSun,runTour,stopTour,card,setSheet,frame,get P(){return P},get J(){return J}};
}
/* ---------- the real place ---------- */
const XT={ar:{inF:'شاهده في فيديو الدرون',real:'الصورة الحقيقية',draw:'المجسّم المرسوم',fly:'من كاميرا الدرون',flyS:'مشاهد مصوّرة، والقطع المتاحة مرسومة عليها بحالتها الآن',fromD:'شاهدها من الدرون',fromDs:'فيديو مع حدود القطعة',shot:d=>'صُوّر في '+d,walk:'تجوّل من هنا',more:'التفاصيل',cont:'أكمل',play:'تشغيل',pause:'إيقاف',speed:'السرعة',dr:'الدرون',sub:'المشروع من القمر الصناعي. قرّب أو المس أي قطعة لترى أرضها في صورة حقيقية من الدرون.',src:(a,b)=>`تصوير الدرون ${a} و${b}`,how:(a,b)=>`كل منظر قريب صورة حقيقية من الدرون: معظم الصور من ${a}، وما لم يظهر فيها من ${b}، فقد يختلف بعضها عن الواقع اليوم. المنظر البعيد صورة قمر صناعي أقدم من تصوير ${a}، فلا تظهر فيها بعض البيوت الجديدة. القطع مرسومة من مخطط الأراضي ومضبوطة على أرصفة الشوارع.`,sat:'الأقمار © Mapbox © OpenStreetMap © Maxar',standT:'رسم تقريبي للمنظر منها',look:'اسحب لتنظر حولك، واضغط على أي قطعة',ang:(n,m)=>`زاوية ${n} من ${m}`,one:'صورة حقيقية من الدرون',pd:d=>'صُوّرت في '+d,pl:'الزاوية السابقة',pr:'الزاوية التالية',hint:'قرّب على أي مكان لترى صورته الحقيقية',home:'تخيّل بيتك عليها',bT:['اليوم','بعد البناء','المساء'],ai:'صورة تخيلية بالذكاء الاصطناعي',aiS:'وليست تصميماً معتمداً',capB:'هكذا قد يبدو الحي بعد البناء',capE:'وهكذا في المساء',aiH:'منظر «بعد البناء» ومنظر «المساء» صور تخيلية: صُنعت البيوت والحدائق بالذكاء الاصطناعي فوق صور الدرون الحقيقية، داخل حدود القطع. ليست تصاميم معتمدة ولا وعداً بشكل البناء، وقد يختلف ما يُبنى فعلاً.'},
 en:{inF:'See it in the drone film',real:'Real photo view',draw:'Drawn model',fly:'From the drone camera',flyS:'Filmed scenes with the available plots drawn on them at their current status',fromD:'See it from the drone',fromDs:'Video with the plot outlined',shot:d=>'Filmed '+d,walk:'Explore from here',more:'Details',cont:'Continue',play:'Play',pause:'Pause',speed:'Speed',dr:'Drone',sub:'The project from the satellite. Zoom in or tap any plot to see its ground in a real drone picture.',src:(a,b)=>`Drone footage ${a} and ${b}`,how:(a,b)=>`Every close look is a real drone picture: most are from ${a}, and places they missed are from ${b}, so some may differ from today. The view from far away is a satellite picture older than ${a}, so some new houses are missing in it. Plots are drawn from the land plan and fitted to the street kerbs.`,sat:'Satellite © Mapbox © OpenStreetMap © Maxar',standT:'A rough drawing of its view',look:'Drag to look around, tap any plot',ang:(n,m)=>`Angle ${n} of ${m}`,one:'Real drone picture',pd:d=>'Taken '+d,pl:'Previous angle',pr:'Next angle',hint:'Zoom in anywhere to see its real picture',home:'Picture your own house on it',bT:['Today','Once built','Evening'],ai:'Imagined with AI, not a photo',aiS:'and not an approved design',capB:'How the neighbourhood could look once built',capE:'And in the evening',aiH:'The views “Once built” and “Evening” are imagined: the houses and gardens were made with AI on top of the real drone pictures, inside the plot borders. They are not approved designs and not a promise, and what gets built may differ.'}};
let X=XT.ar;
// closer than this the model of the houses is not good enough: from here on the real pictures take over
const near0=()=>Math.max(800,Math.min((cam.home&&cam.home.D||2400)*.8,W.h/(2*Math.tan((mob?36:30)*Math.PI/360)*1.07)));
let picS=false,bgD=false;
const picSun=()=>{const c=PH&&PH.cur;if(!c)return;const o=c.k===2;W.setSun(o?2024:2026,5,o?4:9,c.live?15:Math.min(c.h,16));RL.light();dirty=true;wake()};
// everything at once from one model to the other
function quick(on){wipe=null;real=on;RL.on=on;swap(on);U.uWipe.value=on?1e9:-1e9;RL.g.visible=on;W.drawn(!on);dirty=true;wake()}
// from the drawn model straight into a real picture: the drawn one stays underneath until the picture is there
function bgOff(){if(!bgD)return;bgD=false;W.drawn(false);RL.g.visible=true;dirty=true;wake()}
function realNear(id,o,xz){quick(true);bgD=true;W.drawn(true);RL.g.visible=false;const L_=PH.J.pl[id],m0=S.v!=='build'&&built(id)?S.b0:0,r=(S.b0=0,m0)?PH.mode(m0,{id,best:true}):id&&L_&&L_.length?PH.plot(id,o):xz?PH.ground(xz[0],xz[1],o):false;Promise.resolve(r).then(k=>{if(!k){bgOff();cam.limits();cam.fly({D:Math.max(cam.s.D,cam.minD)},{ms:600})}})}
// phones have finer screens than the model can afford; a single picture can use them fully
function sharp(on){const q=on?Math.min(devicePixelRatio||1,3):pr;if(W.r.getPixelRatio()!==q){W.resize(W.w,W.h,q);dirty=true}}
// which part of the screen a picture has to fill, and where its subject belongs
const free=()=>{const fs=S.tv||tour||R.classList.contains('flying'),sd=mob||fs?0:410,rt=L.dir==='rtl',b=mob&&!fs?Math.min(vis||0,snap.mid||0):0,g=mob?8:26;return {W:W.w,H:W.h,l:rt?0:sd,r:rt?sd:0,t:0,b,cl:(rt?0:sd)+g,cr:(rt?sd:0)+g,ct:S.tv?W.h*.05:mob?66:22,cb:S.tv?W.h*.27:b+(fs?mob?120:80:(mob?72:86)+(PH&&PH.B?52:0)),tl:mob&&!fs&&rt?64:0,tr:mob&&!fs&&!rt?64:0}};
const host={wake,still:()=>S.still,mob:()=>mob,free,busy:on=>R.classList.toggle('busy',on),
  enter(){R.classList.add('pic');if(intro)endIntro();hero(false);applySheet();sunVis()},
  left(){R.classList.remove('pic');evS=false;uiN();aiL();sharp(false);applySheet();sunVis();picBar();W.shadow.s=0;W.dirtyShadow=true},
  landed(c){bgOff();if(!c.live)sharp(true);if(PH.house)picSun()},
  shown(c){if(!c.live)hinted=true;picBar();aiL()},grown(){dirty=true;wake()},moved(){S.home=false},
  up(){const F=PH.foc;if(!F)return;S.home=false;if(PH.wider())return;cam.fly({x:F.x*.8,z:F.z*.8,a:PH.a,p:.8,D:cam.minD*1.25,f:cam.home.f},{ms:1300})}};
let hinted=false;
function picBar(){
  const e=$('picb'),T_=PH&&PH.tr,c=PH&&PH.on&&!(T_&&T_.out)?(T_?T_.b:PH.cur):null;if(!c||c.live||tour||S.tv){e.hidden=true;return}e.hidden=false;// counted from the best picture on, in reading direction
  const F=PH.foc,G=[...PH.ring],m=G.length,a0=m?PH.az(PH.P[G[0].i],F):0,q_=c=>{const a=((PH.az(PH.P[c.i],F)-a0)*(L.dir==='rtl'?-1:1)+4*Math.PI)%(2*Math.PI);return c===PH.ring[0]?0:a},n=G.sort((a,b)=>q_(a)-q_(b)).findIndex(q=>q.i===c.i)+1;
  // today, once built, in the evening
  const bm=PH.bm,sw=S.v!=='build'&&PH.can(1)?`<div class="seg bsw" role="group">${[0,1,2].filter(k=>k<2||PH.can(2)).map(k=>`<button data-a="bm" data-m="${k}" class="${bm===k?'on':''}" aria-pressed="${bm===k}">${X.bT[k]}</button>`).join('')}</div>`:'';
  e.innerHTML=`${sw}<div class="br1"><button class="bt sq" data-a="pl" aria-label="${X.pl}" ${m>1?'':'hidden'}>${ic('back')}</button><div class="lb${bm?' ai':''}"><b>${bm?X.ai:m>1&&n?X.ang(n,m):X.one}</b><small>${bm?X.aiS:X.pd(PH.J.d[c.k])}</small></div><button class="bt sq" data-a="pr" aria-label="${X.pr}" ${m>1?'':'hidden'}>${ic('back')}</button></div>`;{const r=[...e.querySelectorAll('.bsw,.br1')].map(q=>q.getBoundingClientRect());barR={left:Math.min(...r.map(q=>q.left)),right:Math.max(...r.map(q=>q.right)),h:e.offsetHeight}}
}
async function realBoot(ready){
  if(Q.get('view')==='draw'||R.dataset.rv==='off'&&Q.get('view')!=='real'){ready();return}
  try{RL=new Real(W,{mob});RL.changed=()=>{dirty=true;kick()};RL.film=()=>FL&&FL.on;const ph=new Photos(W,cam,host);await Promise.all([RL.load('real/',VS),ph.load('real/',VS)]);PH=ph;RL.light();realUI();cam.away=(to,o)=>PH.on&&PH.leave(to,o);
    FL=new Flights(W,RL,cam,PH,{wake,mob:()=>mob,ui:()=>flyUI(true),ended:()=>flyUI(true)});W.g.use(RL.near,RL.J.g5.w,RL.J.g5.h,RL.J.g5.s);await FL.load();if(!real)W.g.use();realUI();
    const own=mem.get('mode')==='draw'&&Q.get('view')!=='real',q0=Q.get('plot'),k0=S.b0&&PH.B&&(built(q0)||!P[q0])?PH.ringB(built(q0)?q0:null,1)[0]:PH.ringOf(q0)[0];if(!own&&!started){await(k0?(S.b0&&PH.P[k0.i].b?PH.wantB(k0.i):PH.want(k0.i).p).catch(()=>0):RL.sat.ready);if(!started)quick(true)}ready();
    while(!started)await new Promise(r=>setTimeout(r,60));
    // a shared film opens at once, on its plot and with the house that was planned there
    const f=Q.get('fly'),k=Q.get('plot'),b=f&&k?FL.best[k]:null,i=FL.J.c.findIndex(c=>c.id===f);if(b){endIntro();flyGo(b.i,b.t,k,S.v==='build');return}if(i>=0){endIntro();flyGo(i,0);return}
    if(S.b0&&!(q0&&P[q0])){const m=S.b0;S.b0=0;futureV(m);return}
    if(own||real)return;const v=S.v,id=S.pid;
    // a shared plot opens straight in its real picture
    if(id&&(v==='plot'||v==='villa'||v==='build')&&PH.J.pl[id]){endIntro();if(v==='plot'&&FL.best[id]&&!$('scroll').scrollTop)plotV(id,{noFly:true});realNear(id,v==='build'?{stay:true,fill:mob?.8:.52}:{});return}
    setReal(true,true)}catch(e){console.error(e);RL=null;FL=null;PH=null;ready()}
}
function setReal(on,first){
  if(!RL||real===on||wipe||FL&&FL.on)return;if(!first)mem.set('mode',on?'real':'draw');const id=S.pid;
  if(!on&&PH&&PH.on){const F=PH.foc.clone(),a=PH.a;quick(false);cam.fly(id&&P[id]?{...viewPlot(id),a}:{x:F.x,z:F.z,a,p:.8,D:260,f:30},{ms:1100});return}
  if(on&&(S.v==='plot'||S.v==='villa'||S.v==='build')&&id&&PH.J.pl[id]){realNear(id,{stay:true});return}
  if(on&&cam.k===0&&!tour&&cam.s.D<near0()-1){realNear(null,{az:cam.s.a},[cam.s.x,cam.s.z]);return}
  if(on){RL.on=true;RL.g.visible=true}if(S.still||cam.k>0||S.v==='build'||tour){quick(on);return}
  // the two models change places along a line that travels over the land
  W.drawn(true);W.tableMesh.visible=W.compG.visible=!on;real=on;wipe={t:0,on,ms:2400,mid:false};realUI();wake();
}
// every plot for sale with a house on it, from the picture that shows most of them
function futureV(m=1,o={}){
  if(!PH||!PH.B||wipe)return false;if(FL&&FL.on)flyEnd(true);if(intro)endIntro();if(cam.k>0)leave();if(V.pl)V.hide();if(S.v!=='home')backHomeQuiet();hero(false);S.home=false;cam.spin=false;cam.tw=null;const i=o.i??PH.B.all[0][0],c=PH.P[i].b.c,go=()=>PH.mode(m,{id:null,all:1,i,F:PH.F(c[0],c[1]),zoom:1.02});
  if(!real){quick(true);bgD=true;W.drawn(true);RL.g.visible=false}return Promise.resolve(go()).then(k=>{if(!k){bgOff();toast(L.err.split('.')[0])}return k});
}
// a house in a built picture carries the number of its plot
function housePins(){
  const one=S.tv&&S.v==='plot'&&S.pid,c=PH&&PH.on&&!PH.tr&&PH.bm&&(one||!tour&&!S.tv)&&PH.cur&&PH.cur.b?PH.cur:null,k=c?c.i+L.dir+S.pid+c.b.p.map(q=>P[q[0]].st).join(''):'';
  if(k!==hpK){hpK=k;tbp=[...$('tools').children,$('logo'),$('bMenu'),$('bLang'),$('ail')].map(q=>q.getBoundingClientRect()).filter(r=>r.width);hp.forEach(q=>q.e.remove());hp=c?c.b.p.map((q,a)=>({q,a})).filter(o=>one?o.q[0]===S.pid:P[o.q[0]].st!=='S').map(({q,a})=>{const e=document.createElement('div');e.className='pin hp'+(q[0]===S.pid?' on':'')+(P[q[0]].st==='R'?' R':'');e.innerHTML=`<button class="num" data-a="bp" data-id="${q[0]}" aria-label="${L.plot} ${q[0]}">${q[0]}</button>`;e.style.display='none';$('pins').append(e);return {e,q,a,v:false}}).sort((x,y)=>(y.q[0]===S.pid)-(x.q[0]===S.pid)||y.q[4]-x.q[4]):[]}
  if(!hp.length)return;const w=W.w,h=W.h,C=W.cam,m=C.projectionMatrix.elements,e=C.matrixWorldInverse.elements,f=PH.vw.S/3840,bT=barR&&!S.tv?h-(mob?vis+10:22)-barR.h:1e9,used=[];
  // a place on the screen that no button covers
  const at=(x,y,z)=>{const X=e[0]*x+e[4]*y+e[8]*z+e[12],Y=e[1]*x+e[5]*y+e[9]*z+e[13],Z=e[2]*x+e[6]*y+e[10]*z+e[14];return Z<-1?[((m[0]*X+m[8]*Z)/-Z*.5+.5)*w,(.5-(m[5]*Y+m[9]*Z)/-Z*.5)*h]:null},ok=(x,y,a)=>x>26&&x<w-26&&y>58&&y<h-20&&!(y+4>bT&&x+30>barR.left&&x-30<barR.right)&&!tbp.some(b=>x+a>b.left&&x-a<b.right&&y>b.top&&y-42<b.bottom);
  for(const p of hp){const [id,x,y0,z,kp]=p.q,sel=id===S.pid;let on=(sel||Math.sqrt(kp*1000)*f>(mob?44:52))&&PH.risen(p.a,id);
    if(on){const q=at(x,y0+1.2,z);on=!!q;if(q){let [px,py]=q;on=ok(px,py,sel?32:24);
      if(sel&&!on){const g=at(x,y0-8,z),y1=g?g[1]+50:py;for(let y=Math.max(py,58);y<=y1&&!on;y+=8)if(ok(px,y,32)){py=y;on=true}}      // the number of the chosen house slides down its front rather than disappear
      if(on&&used.some(u=>Math.abs(u[0]-px)<54&&Math.abs(u[1]-py)<34))on=false;if(on){used.push([px,py]);p.e.style.transform=`translate(${px.toFixed(1)}px,${(py-12).toFixed(1)}px)`}}}
    if(p.v!==on){p.v=on;p.e.style.display=on?'':'none'}}
}
// in the tour and on the office screen the bar is hidden: the note stands on its own
function aiL(){$('ail').hidden=!(PH&&PH.on&&PH.bm&&(tour||S.tv));$('ail').textContent=X.ai}
let wipe=null;
function stepWipe(dt){
  const w=wipe;if(w.on&&w.t===0&&RL.pending&&(w.w=(w.w||0)+dt)<7){U.uWipe.value=-1e9;return true}   // wait until there is something to show
  w.t=Math.min(1,w.t+dt*1000/w.ms);const e=w.t<.5?2*w.t*w.t:1-(-2*w.t+2)**2/2,k=w.on?e:1-e;{const s=2*k-1;U.uWipe.value=900*s+6100*s**7}W.slabM.visible=k<.5;if(!w.mid&&w.t>.5){w.mid=true;swap(w.on)}
  if(w.t>=1){U.uWipe.value=w.on?1e9:-1e9;W.drawn(!w.on);RL.on=RL.g.visible=w.on;wipe=null;W.dirtyShadow=true;if(S.home&&!tour&&S.v==='home')home(900)}return true;
}
function swap(on){const n=RL.J.g5;on?W.g.use(RL.near,n.w,n.h,n.s):W.g.use();W.upU.value=on?.6:.35;U.uNear.value=on?4.5:0;RL.pm_.visible=on;cam.pts=on?ends():null;frameHome();if(!started)Object.assign(cam.s,cam.home);cam.minD=on?near0():0;W.relabel();W.pick(S.pid);if(V.pl&&S.pid&&S.v==='build')house();mkPins();RL.light();R.dataset.real=on?'1':'0';W.shadow.s=0;W.dirtyShadow=true;cam.apply();realUI();dirty=true;wake()}
function realUI(){
  const b=$('bReal'),f=$('bFly');b.hidden=!RL;f.hidden=!FL;{const q=$('bBuilt');q.hidden=!(PH&&PH.B);q.innerHTML=ic('house')+`<span>${X.bT[1]}</span>`;q.title=X.capB;q.setAttribute('aria-label',X.capB)}b.innerHTML=ic(real?'cube':'sat');b.setAttribute('aria-label',real?X.draw:X.real);b.title=real?X.draw:X.real;f.innerHTML=ic('drone')+`<span>${X.dr}</span>`;f.setAttribute('aria-label',X.fly);f.title=X.fly;const c=$('src');c.hidden=!real;{const t=$('subT'),h=$('hero').querySelector('p');if(t)t.textContent=real?X.sub:L.sub;if(h)h.textContent=real?X.sub:L.sub}if(RL&&real)c.innerHTML=`<a id="mbx" href="https://www.mapbox.com/about/maps/" target="_blank" rel="noopener" aria-label="Mapbox"></a><span>${X.src(...RL.J.dates)}${L===T.ar?'، ':'. '}${X.sat}</span>`;if(RL)c.lang=L===T.ar?'ar':'en';
}
/* flights */
function flightsV(){
  hero(false);if(V.pl)V.hide();S.pid=null;S.gid=-1;S.res=null;W.pick(null);const C=FL.J.c,ar=L===T.ar;
  sub(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${L.back}">${ic('back','bk')}</button><h2>${X.fly}</h2></div><p class="no" style="margin:0 0 14px">${X.flyS}</p><div class="fls">${C.map((c,i)=>`<button data-a="flight" data-i="${i}"><img src="real/f${c.id}.webp${VS}" width="640" height="360" loading="lazy" alt=""><span>${ar?c.ar:c.en}</span></button>`).join('')}</div><p class="no">${X.shot(FL.J.date)}</p>`,'flights');setSheet(mob?'mid':'peek');wake();
}
const flyTo=id=>{const b=FL.best[id];if(!b)return;flyGo(b.i,b.t,id)};
function flyGo(i,t,id,house){
  S.fh=house?id:null;
  if(!real||wipe){quick(true);if(!PH.on){bgD=true;W.drawn(true);RL.g.visible=false}}if(house){vgrow=null;V.grow(1)}      // after the change of view, which builds the house anew on the real ground
  if(cam.k>0)cam.leave(0);if(V.pl&&!house)V.hide();S.pid=id||null;if(!house){W.pick(id||null);if(id)S.v=id==='225'?'villa':'plot'}S.res=null;S.gid=-1;hero(false);cam.spin=false;cam.tw=null;R.classList.add('flying');$('flyb').hidden=false;$('fcard').hidden=true;$('flyb').innerHTML=`<div class="tp"><div class="tt"><b id="fT"></b><span id="fD"></span></div><div style="display:flex;gap:8px"><button class="bt sq" data-a="fs" aria-label="${L.share}">${ic('share')}</button><button class="bt sq" data-a="fx" aria-label="${L.close}">${ic('x')}</button></div></div><div class="bm"><button class="bt sq" id="fP" data-a="fp"></button><input id="fS" type="range" min="0" max="1000" value="0" aria-label="${X.play}"><button class="bt sq tx num" id="fR" data-a="fr" aria-label="${X.speed}"></button><button class="bt pr" data-a="fw">${ic('walk')}<span>${X.walk}</span></button></div>`;
  const e=$('fS');e.addEventListener('input',()=>{FL.seek(e.value/1000*FL.J.c[FL.i].dur);dirty=true;wake()});FL.open(i,t,id&&P[id]?PH.F(P[id].c[0],P[id].c[1]):null);layout();flyUI(true);if(!S.tv)toast(X.look);
}
function flyUI(full){
  if(!FL||!FL.on||$('flyb').hidden)return;const c=FL.J.c[FL.i],e=$('fS');if(document.activeElement!==e||!e.matches(':active'))e.value=FL.time()/c.dur*1000;e.style.setProperty('--v',FL.time()/c.dur*100+'%');if(!full)return;
  $('fT').textContent=L===T.ar?c.ar:c.en;$('fD').textContent=X.shot(FL.J.date);$('fP').innerHTML=ic(FL.end||!FL.want?'play':'pause');$('fP').setAttribute('aria-label',FL.want?X.pause:X.play);$('fR').textContent=FL.rate+'×';
}
function flyTap(x,y){
  const k=at(x,y);if(typeof k!=='string'||(P[k].st!=='A'&&P[k].st!=='R'&&k!=='225')){if(!$('fcard').hidden)A.fc();return}FL.pause();S.pid=k;S.v=k==='225'?'villa':'plot';W.pick(k);const p=P[k],v=k==='225';$('fcard').hidden=false;
  $('fcard').innerHTML=cma(`<div class="hd"><div><span class="l">${v?L.vTag:L.plot}</span><div class="big num">${k}</div></div><div class="ar">${v?num(J.villa.land)+' '+L.m2:size(p)}</div></div>${v?'':`<p>${p.st==='A'?L.from(fromP(p)):L.R}</p>`}<div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${wa(v?L.vMsg+'\n'+link('225'):p.st==='A'?L.waPlot(k,size(p),link(k)):L.waRes(k,link(k)))}">${ic('wa')}${L.wa}</a><button class="bt" data-a="fd" data-id="${k}">${X.more}</button><button class="bt sq" data-a="fc" aria-label="${X.cont}">${ic('play')}</button></div>`);flyUI(true);dirty=true;wake();
}
function flyWalk(){const id=S.pid,h=S.v==='build'&&S.fh;flyEnd(true);if(h){buildV(h);return}if(id&&P[id]){id==='225'?villaV():plotV(id);return}S.v='home';backHomeQuiet();const e=FL.eye(),r=PH.ground(e.x,e.z,{az:PH.a,reach:220});Promise.resolve(r).then(k=>{if(!k)home()})}
function backHomeQuiet(){S.pid=null;W.pick(null);$('vSub').hidden=true;$('vSub').innerHTML='';$('vHome').hidden=false;S.home=false;rows();setSheet('peek');measure();wake()}
function flyEnd(keep){FL.close();R.classList.remove('flying');$('flyb').hidden=true;$('fcard').hidden=true;layout();dirty=true;if(keep===true)return;const id=S.pid;if(S.fh&&S.v==='build'){buildV(S.fh);return}if(id&&P[id]&&S.v==='plot')plotV(id);else if(S.v==='villa')villaV();else backHome()}
let tapT=0,hovT=0;
const hitAny=w=>{const b=W.b;let best=null;for(let i=0;i<b.gi.length;i+=3){const v=b.gi[i];if(b.gp[v]<0)continue;const q=[0,1,2].map(j=>[b.gx[2*b.gi[i+j]]/39.9-820,b.gx[2*b.gi[i+j]+1]/39.9-320]).flat();if(inRing(q,w[0],w[1])){best=b.gp[v];break}}return best!==null};
function status(a){if(!Array.isArray(a))return false;let ch=false;for(const r of a){const p=P[r.plot_id];if(!p||r.plot_id==='225')continue;const s={Available:'A',Reserved:'R',Sold:'S'}[r.status];if(s&&p.st!==s){p.st=s;ch=true}}return ch}
let started=false;
function start(){
  started=true;
  const id=Q.get('plot'),b=dec(HX.get('b')),q=Q.get('q');$('load').classList.add('off');setTimeout(()=>$('load').remove(),800);
  if(S.tv){hero(false);U.uGrow.value=1;office();return}
  if(id&&P[id]){tl.forEach((t,i)=>{t[0]=2;t[3]=.95});hero(false);if(id==='225')villaV();else if(P[id].st==='A'&&b)buildV(id,b);else goId(id);wake();return}
  if(Q.has('ar')){arV()}
  if(q){hero(false);$('q').value=q;ask(q,{go:true});wake();return}
  if(S.still){if(mob)hero(false);wake();return}
  // opening: houses rise, the day runs from sunrise to the present hour, then the plots for sale light up
  const now=S.h,H=cam.home,h0=riseSet(...days())[0]+.12;intro={t:0};if(!real){U.uGrow.value=0;grow={t:0,d:2.9}}S.h=h0;setSun(h0);Object.assign(cam.s,{...H,a:H.a-.62,p:Math.min(1.2,H.p+.28),D:H.D*1.12});cam.apply();cam.fly(H,{ms:4200,flat:true,then:()=>{cam.spin=!mob}});sunTo(now,4200,()=>{endIntro();if(mob)setTimeout(()=>hero(false),1300)});wake();
}
function endIntro(){if(!intro)return;intro=null;if(grow){grow=null;U.uGrow.value=1;W.dirtyShadow=true}if(sunTw){sunTw=null;setSun(clampNow())}wake()}
try{const t=document.createElement('canvas').getContext('webgl2');if(!t)throw 0;boot().catch(e=>{console.error(e);fail(L.err)})}catch(e){setLang('ar');fail(L.nogl)}
function fail(t){const e=$('load');if(e)e.innerHTML=`<div class="ld"><i class="lg"></i><p>${t}</p><p><a class="bt" href="">${L.retry}</a></p><p><a class="bt" href="../">${L.real}</a></p></div>`}
