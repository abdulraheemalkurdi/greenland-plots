// Understands a request in the visitor's own words (Arabic or English) and ranks the plots for sale.
// Runs on the device; nothing is sent anywhere.
export const norm=s=>s.toLowerCase().replace(/[\u0660-\u0669]/g,d=>d.charCodeAt(0)-0x660).replace(/[\u06f0-\u06f9]/g,d=>d.charCodeAt(0)-0x6f0).replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/٬/g,',').replace(/(\d)[,٫](?=\d{3}(\D|$))/g,'$1').replace(/\s+/g,' ').trim();
const has=(q,...w)=>w.some(x=>q.includes(x));
// spoken or written-out numbers: "سبعمية وخمسين" -> 750, "ألف ومية" -> 1100, "seven hundred" -> 700.
// Word by word, without lookbehind patterns: iPhones before iOS 16.4 cannot read those.
const HU=[[/^(ثلاث|تلات|تلت|ثلث)ما?يه$/,300],[/^ا?ربعما?يه$/,400],[/^خمسما?يه$/,500],[/^ستما?يه$/,600],[/^سبعما?يه$/,700],[/^[ثت]ما?ني?ما?يه$/,800],[/^تسعما?يه$/,900],[/^ما?يت(ين|ان)$/,200],[/^ما?يه$/,100]],TE={عشره:10,عشرين:20,ثلاثين:30,تلاتين:30,اربعين:40,خمسين:50,ستين:60,سبعين:70,ثمانين:80,تمانين:80,تسعين:90},TH={الف:1000,الفين:2000};
const EN=['one','two','three','four','five','six','seven','eight','nine'];
const hun=w=>{const h=HU.find(x=>x[0].test(w));return h?h[1]:0};
export function words(q){
  const t=q.split(' '),o=[];
  // a number may start with "و" (and), "ب" (for) or "ل" (to)
  const cut=(w,f)=>f(w)?['',w]:/^[وبل]./.test(w)&&f(w.slice(1))?[w[0],w.slice(1)]:null,tens=k=>{const w=t[k]||'';return w[0]==='و'&&TE[w.slice(1)]||0};
  for(let i=0;i<t.length;i++){
    let c=cut(t[i],hun),pre='',v=0;
    if(c){pre=c[0];v=hun(c[1]);const e=tens(i+1);if(e){v+=e;i++}}
    else if((c=cut(t[i],w=>TH[w]))&&!/\d$/.test(o[o.length-1]||'')){
      const w=t[i+1]||'',h=w[0]==='و'?hun(w.slice(1)):0;
      if(h){v=TH[c[1]]+h;pre=c[0];i++;const e=tens(i+1);if(e){v+=e;i++}}else if(!w||/^(متر|م|م2|م²)$/.test(w)){v=TH[c[1]];pre=c[0]}
    }
    o.push(v?(pre?pre+' ':'')+v:t[i]);
  }
  return o.join(' ').replace(/\b(one|two|three|four|five|six|seven|eight|nine) hundred(?: (?:and )?fifty)?/g,(m,w)=>(EN.indexOf(w)+1)*100+(m.endsWith('fifty')?50:0));
}
export function parse(text,price){
  let q=words(norm(text));const c={text:q,want:[]};if(!q)return c;
  if(/^#?\d{3}$/.test(q)){c.id=q.replace('#','');return c}
  const im=q.match(/(?:قطعه|قطعة|رقم|plot|lot|no\.?|#)\s*(?:رقم)?\s*#?\s*(\d{3})(?!\s*(?:م\b|متر|m\b|m2|m²|sqm))/);if(im)c.idm=im[1];
  // money: "200 الف", "200k", "250000 دينار"
  const M=[];q=q.replace(/(\d+(?:\.\d+)?)\s*(?:الف|الاف|k\b|thousand)(\s*(?:دينار|jod|jd|د\.?ا))?/g,(m,n)=>{M.push(+n*1000);return ' $ '}).replace(/(\d{5,7})\s*(?:دينار|jod|jd|د\.?ا)?/g,(m,n)=>{M.push(+n);return ' $ '});
  if(M.length===2){c.pmin=Math.min(...M);c.pmax=Math.max(...M)}else if(M.length===1){if(/(اكثر من|فوق|over|above|more than)[^$]{0,14}\$/.test(q))c.pmin=M[0];else c.pmax=M[0]*(/(حوالي|تقريبا|حدود|نحو|around|about)[^$]{0,14}\$/.test(q)?1.08:1)}
  // street width, also said in words
  q=q.replace(/(شارع|عرض)( عرضه| ب?عرض)? (عشرين|عشره|اثني عشر|اثنعش|اتنعش|اطنعش|اربعه عشر|اربعطعش|اربعتعش|سته عشر|ستطعش|ستتعش)(?= |$)/g,(m,s,x,w)=>s+' '+(w==='عشرين'?20:w==='عشره'?10:/^ا[ثتط]/.test(w)?12:/^ار/.test(w)?14:16));
  const w=q.match(/(?:شارع|street|road)[^\d]{0,10}(\d{2})(?!\d)/);if(w){c.wide=+w[1];q=q.replace(w[0],' ')}
  const cnt=/(قطعتين|متجاور|متلاصق|جنب بعض|two plots|next to each other|adjacent|side by side|2 plots)/.test(q);if(cnt)c.want.push('pair');
  // area
  const n='(\\d{3,4})',R=(re)=>q.match(new RegExp(re));let m;
  if(m=R(`(?:بين|من|between|from)?\\s*${n}\\s*(?:م|متر|م2|م²|m2|m²|sqm)?\\s*(?:و|الي|ل|لـ|-|–|to|and)\\s*(?:ال)?${n}`)){c.min=Math.min(+m[1],+m[2]);c.max=Math.max(+m[1],+m[2])}
  else if(m=R(`(?:اقل من|تحت|ما تزيد عن|لا تزيد عن|اصغر من|under|below|less than|up to|max|smaller than)\\s*${n}`))c.max=+m[1];
  else if(m=R(`(?:اكثر من|اكبر من|فوق|علي الاقل|لا تقل عن|ما تقل عن|over|above|more than|at least|min|bigger than|larger than)\\s*${n}`))c.min=+m[1];
  else if(!c.idm&&(m=R(`(?:^|[^\\d])${n}(?:[^\\d]|$)`)))c.near=+m[1];
  const W=(k,...x)=>{if(has(q,...x))c.want.push(k)};
  W('corner','زاوي','كورنر','ركن','corner');W('two','شارعين','two streets','واجهتين');W('park','حديق','بارك','العاب','اولاد','اطفال','park','playground','kids','garden near');
  W('open','اطلال','مطل','منظر','مكشوف','مفتوح','view','open','overlook');W('morning','شمس الصبح','شمس الصباح','الصبح','صباح','شرقي','morning','sunrise','east');W('evening','العصر','غروب','المغرب','غربي','sunset','west','afternoon','evening');
  W('sunny','مشمس','شمس كثير','شمس الشتا','شمس في الشتا','sunny','winter sun');if(c.want.includes('morning')&&c.want.includes('sunny'))c.want.splice(c.want.indexOf('sunny'),1);
  W('flat','مستوي','مسطح','سهله البناء','flat','level');W('wide','شارع عريض','شارع واسع','wide street','wide road');W('reg','منتظم','مربع','مستطيل','regular','square','rectang');W('film','فيديو','درون','video','drone');
  W('proj','مشروع','مشاريع','اسكان','شقق','عماره','بنايه','فلل','مستثمر','استثمار','project','apartment','building','invest','complex','semi-detached');W('villa','فيلا','للايجار','ايجار','جاهز','villa','rent','ready house');
  W('big','كبير','واسع','large','big','spacious');W('small','صغير','ارخص','رخيص','اقتصاد','small','cheap','lowest price','budget');W('best','احسن','افضل','best');
  if(c.want.includes('villa')&&c.want.includes('proj')&&!has(q,'فلل','مشروع','project'))c.want.splice(c.want.indexOf('proj'),1);
  if(c.pmax)c.max=Math.min(c.max||1e9,c.pmax/price);if(c.pmin)c.min=Math.max(c.min||0,c.pmin/price);
  c.empty=!c.want.length&&!c.min&&!c.max&&!c.near&&!c.idm&&!c.wide;return c;
}
const cl=x=>Math.max(0,Math.min(1,x));
// what is true about a plot, used for ranking and for the short tags on the cards
export function traits(id,p,groups){
  const st=p.fr.filter(f=>f[3]),corner=st.length>1&&Math.abs(((st[0][1]-st[1][1]+540)%360)-180)<150&&Math.abs(((st[0][1]-st[1][1]+540)%360)-180)>40,two=st.length>1&&!corner,g=groups.findIndex(x=>x.includes(id));
  const east=Math.max(0,...st.map(f=>Math.cos((f[1]-100)*Math.PI/180)*Math.min(1,f[0]/14))),west=Math.max(0,...st.map(f=>Math.cos((f[1]-260)*Math.PI/180)*Math.min(1,f[0]/14)));
  return {corner,two,g,east,west,wide:Math.max(0,...st.map(f=>f[3])),walk:p.wk,open:p.op,flat:p.dh<2.6,winter:p.sun[0],reg:p.sq>.96,film:!!p.vid,area:p.a||0};
}
export function rank(c,ids,P,TR,groups){
  const R=[];
  for(const id of ids){
    const p=P[id],t=TR[id],a=p.a||0;let s=0,w=0;const tags=[];if(!a)continue;
    if(c.min&&a<c.min*.995)continue;if(c.max&&a>c.max*1.005)continue;
    if(c.near){const d=Math.abs(a-c.near)/c.near;if(d>.16)continue;s+=1-d/.16;w++}
    const add=(v,k,min)=>{if(v<min)return false;s+=v;w++;if(k)tags.push(k);return true};let ok=true;
    for(const k of c.want){let v=true;
      if(k==='corner')v=add(t.corner?1:0,'corner',.5);else if(k==='two')v=add(t.two||t.corner?1:0,t.two?'two':'corner',.5);
      else if(k==='park')v=add(cl(1.15-t.walk/900),'park',.28);else if(k==='open')v=add(cl((t.open-20)/42),'open',.42);
      else if(k==='morning')v=add(t.east,'morning',.62);else if(k==='evening')v=add(t.west,'evening',.55);else if(k==='sunny')v=add(cl((t.winter-6)/3.4),null,.7);
      else if(k==='flat')v=add(cl((5.2-p.dh)/3.4),t.flat?'flat':null,.55);else if(k==='wide')v=add(cl((t.wide-10)/8),['wide',t.wide],.45);else if(k==='reg')v=add(cl((p.sq-.8)/.18),'reg',.6);
      else if(k==='film')v=add(t.film?1:0,'film',.5);else if(k==='proj')v=add(t.g>=0?1:0,['proj',t.g],.5);else if(k==='pair')v=add(p.nb.some(n=>P[n]&&P[n].st==='A')?1:0,null,.5);
      else if(k==='big')add(cl((a-560)/340),null,0);else if(k==='small')add(cl((900-a)/390),null,0);else if(k==='best'){add(cl((t.open-20)/42)*.5+cl((t.winter-6)/3.4)*.5,null,0)}
      if(!v){ok=false;break}}
    if(!ok)continue;if(c.wide&&Math.abs(t.wide-c.wide)>.5&&!p.fr.some(f=>f[3]===c.wide))continue;if(c.wide)tags.push(['wide',c.wide]);
    R.push({id,s:w?s/w:0,tags});
  }
  return R.sort((x,y)=>y.s-x.s||P[x.id].a-P[y.id].a);
}
// when nothing fits: drop the softest wish first and offer the closest plots
export function relax(c,ids,P,TR,groups){
  const o=['pair','film','reg','big','small','best','flat','wide','sunny','evening','morning','open','park','two','corner','proj'];let k={...c,want:[...c.want]};
  for(let i=0;i<=o.length+2;i++){const r=rank(k,ids,P,TR,groups);if(r.length)return r.slice(0,6);
    const w=o.find(x=>k.want.includes(x));if(w){k={...k,want:k.want.filter(x=>x!==w)};continue}
    if(k.wide){k={...k,wide:0};continue}
    const q=k.near||(k.max&&k.min?(k.min+k.max)/2:k.max||k.min);if(!q)return [];
    return ids.filter(i=>P[i].a).sort((a,b)=>Math.abs(P[a].a-q)-Math.abs(P[b].a-q)).slice(0,4).map(id=>({id,s:0,tags:[]}));}
  return [];
}
