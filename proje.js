'use strict';
// ================= 1.6: Proje planı (Microsoft Project benzeri) – Görevler içinde =================
(()=>{
const DAY=864e5,ROW=28,HEAD=46;
const pad=n=>String(n).padStart(2,'0');
const toD=s=>{const[y,m,d]=s.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/DAY)};          // gün numarası
const fromD=n=>{const d=new Date(n*DAY);return d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate())};
const todayD=()=>{const t=new Date();return Math.round(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/DAY)};
const dow=d=>((d%7)+7+3)%7;                                    // 0=Pzt (1970-01-01 Perşembe → 3)
const d2w=d=>{const k=dow(d),wk=(d-k+3)/7;return wk*5+Math.min(k,4)};
const d2wNext=d=>{const k=dow(d);return d2w(k>=5?d+(7-k):d)};
const dateOf=w=>{const wk=Math.floor(w/5),k=((w%5)+5)%5;return wk*7+k-3};
const fmtD=d=>new Date(d*DAY).toLocaleDateString('tr-TR',{day:'numeric',month:'short',year:'2-digit',timeZone:'UTC'});
const fmtS=d=>new Date(d*DAY).toLocaleDateString('tr-TR',{day:'numeric',month:'short',timeZone:'UTC'});
const money=(v,c)=>(Math.round(v)).toLocaleString('tr-TR')+' '+(c||'₺');
const HPD=8;
const ui=()=>S.ui;
let sel=null,tab2='plan',zoom='hafta';

// ---------- veri ----------
function newProject(name,example){const pr={id:uid(),name:name||'Yeni proje',start:fromD(todayD()+((8-dow(todayD()))%7)),cur:'₺',budget:0,tasks:[],res:[],upd:Date.now()};
 if(example){const r1={id:uid(),name:'Ayşe (tasarım)',rate:450},r2={id:uid(),name:'Mehmet (yazılım)',rate:600},r3={id:uid(),name:'Zeynep (test)',rate:400};pr.res=[r1,r2,r3];pr.name='Örnek: Mobil uygulama';pr.budget=380000;
  const T=(name,dur,lvl,o={})=>Object.assign({id:uid(),name,dur,lvl,pred:[],asg:[],pct:0,fix:0,act:null,ms:false,note:''},o);
  const a=T('Planlama',0,0),a1=T('Gereksinim toplantıları',3,1,{asg:[{r:r1.id,u:100}],pct:100}),a2=T('Kapsam belgesi',2,1,{asg:[{r:r1.id,u:100}],pct:100,pred:[]}),
   b=T('Tasarım',0,0),b1=T('Arayüz taslakları',5,1,{asg:[{r:r1.id,u:100}],pct:60}),b2=T('Onay',0,1,{ms:true}),
   c=T('Geliştirme',0,0),c1=T('Altyapı',6,1,{asg:[{r:r2.id,u:100}],pct:30,fix:5000}),c2=T('Ekranların kodlanması',10,1,{asg:[{r:r2.id,u:100},{r:r1.id,u:25}]}),
   d=T('Test ve yayın',0,0),d1=T('Test',5,1,{asg:[{r:r3.id,u:100}]}),d2=T('Yayın',0,1,{ms:true});
  a2.pred=[a1.id];b1.pred=[a2.id];b2.pred=[b1.id];c1.pred=[a2.id];c2.pred=[b2.id,c1.id];d1.pred=[c2.id];d2.pred=[d1.id];
  pr.tasks=[a,a1,a2,b,b1,b2,c,c1,c2,d,d1,d2]}
 return pr}
function cur(){const L=S.projects;let pr=L.find(p=>p.id===ui().proj);if(!pr&&L.length){pr=L[0];ui().proj=pr.id}return pr}
const hasKids=(pr,i)=>pr.tasks[i+1]&&pr.tasks[i+1].lvl>pr.tasks[i].lvl;
function kidsOf(pr,i){const r=[],l=pr.tasks[i].lvl;for(let j=i+1;j<pr.tasks.length&&pr.tasks[j].lvl>l;j++)r.push(j);return r}
const rate=(pr,id)=>(pr.res.find(r=>r.id===id)||{rate:0}).rate;

// ---------- hesaplama ----------
function compute(pr){const T=pr.tasks,idx=new Map(T.map((t,i)=>[t.id,i]));const c=T.map((t,i)=>({t,i,sum:hasKids(pr,i)}));
 const sw=d2wNext(toD(pr.start));
 const preds=i=>(T[i].pred||[]).map(id=>idx.get(id)).filter(j=>j!==undefined&&j!==i);
 const state=new Array(T.length).fill(0);
 const es=i=>{const x=c[i];if(x.ES!==undefined)return x.ES;if(state[i]===1){return sw}state[i]=1;
  if(x.sum){const k=kidsOf(pr,i);k.forEach(es);x.ES=Math.min(...k.map(j=>c[j].ES));x.EF=Math.max(...k.map(j=>c[j].EF));x.dur=x.EF-x.ES+1}
  else{let s=sw;if(x.t.cons)s=Math.max(s,d2wNext(toD(x.t.cons)));
   preds(i).forEach(j=>{es(j);const pj=c[j];s=Math.max(s,pj.t.ms||pj.sum&&false?pj.EF:pj.EF+1)});
   if(x.t.ms){let m=x.t.cons?d2wNext(toD(x.t.cons)):sw;preds(i).forEach(j=>{es(j);m=Math.max(m,c[j].EF)});x.ES=x.EF=m;x.dur=0}
   else{x.dur=Math.max(1,Math.round(x.t.dur)||1);x.ES=s;x.EF=s+x.dur-1}}
  state[i]=2;return x.ES};
 T.forEach((_,i)=>es(i));
 const end=c.length?Math.max(...c.map(x=>x.EF)):sw;
 // geri geçiş
 const succ=T.map(()=>[]);T.forEach((t,i)=>preds(i).forEach(j=>succ[j].push(i)));
 const lf=i=>{const x=c[i];if(x.LF!==undefined)return x.LF;x.LF=end;
  if(x.sum){const k=kidsOf(pr,i);k.forEach(lf);x.LF=Math.max(...k.map(j=>c[j].LF));x.LS=Math.min(...k.map(j=>c[j].LS));return x.LF}
  let f=end;succ[i].forEach(j=>{lf(j);const sj=c[j];f=Math.min(f,sj.t.ms&&!x.t.ms?sj.LS:sj.t.ms?sj.LS:sj.LS-1)});
  x.LF=f;x.LS=x.t.ms?f:f-x.dur+1;return f};
 T.forEach((_,i)=>lf(i));
 // maliyet
 const today=d2wNext(todayD()),tw=today;
 c.forEach((x,i)=>{x.slack=x.LS-x.ES;x.crit=!x.sum&&x.slack<=0&&!x.t.ms||(!x.sum&&x.t.ms&&x.slack<=0);
  if(!x.sum){const perDay=(x.t.asg||[]).reduce((s,a)=>s+rate(pr,a.r)*HPD*(a.u||100)/100,0);x.res=perDay*(x.t.ms?0:x.dur);x.plan=x.res+(+x.t.fix||0);x.pct=Math.min(100,Math.max(0,+x.t.pct||0));x.ev=x.plan*x.pct/100;
   x.ac=x.t.act!=null&&x.t.act!==''?+x.t.act:x.ev;x.pv=x.t.ms?(x.ES<=tw?x.plan:0):x.plan*Math.min(1,Math.max(0,(tw-x.ES+1)/x.dur))}});
 c.forEach((x,i)=>{if(x.sum){const k=kidsOf(pr,i).filter(j=>!c[j].sum);x.plan=k.reduce((s,j)=>s+c[j].plan,0);x.ev=k.reduce((s,j)=>s+c[j].ev,0);x.ac=k.reduce((s,j)=>s+c[j].ac,0);x.pv=k.reduce((s,j)=>s+c[j].pv,0);x.res=k.reduce((s,j)=>s+c[j].res,0);
  const wd=k.reduce((s,j)=>s+c[j].dur,0);x.pct=wd?Math.round(k.reduce((s,j)=>s+c[j].dur*c[j].pct,0)/wd):0}});
 const leaf=c.filter(x=>!x.sum),tot=k=>leaf.reduce((s,x)=>s+x[k],0);
 const BAC=tot('plan'),EV=tot('ev'),AC=tot('ac'),PV=tot('pv'),wdTot=leaf.reduce((s,x)=>s+x.dur,0);
 const pct=wdTot?Math.round(leaf.reduce((s,x)=>s+x.dur*x.pct,0)/wdTot):0;
 return{c,sw,end,BAC,EV,AC,PV,SPI:PV?EV/PV:null,CPI:AC?EV/AC:null,EAC:AC&&EV?AC+(BAC-EV)/(EV/AC):BAC,pct,tw}}

// ---------- ekran ----------
function bar(pr){const L=S.projects;return el('div',{className:'pjbar'},
 el('select',{title:'Proje',onchange:e=>{ui().proj=e.target.value;sel=null;save();renderProject()}},...L.map(p=>el('option',{value:p.id,textContent:p.name,selected:p.id===pr.id}))),
 btn('+ Yeni',async()=>{const n=await ask('Projenin adı');if(!n)return;const p=newProject(n.trim());S.projects.push(p);ui().proj=p.id;save();renderProject()}),
 btn('Yeniden adlandır',async()=>{const n=await ask('Yeni ad',{value:pr.name});if(n){pr.name=n.trim();touch(pr);renderProject()}}),
 btn('Kopyala',()=>{const p=JSON.parse(JSON.stringify(pr));p.id=uid();p.name+=' (kopya)';const m=new Map();p.tasks.forEach(t=>{m.set(t.id,uid())});p.tasks.forEach(t=>{t.pred=t.pred.map(x=>m.get(x));t.id=m.get(t.id)});S.projects.push(p);ui().proj=p.id;save();renderProject()}),
 btn('Sil',()=>{if(confirm('“'+pr.name+'” projesi silinsin mi?')){S.projects=S.projects.filter(p=>p!==pr);ui().proj=S.projects[0]?.id;save();renderProject()}}),
 el('span',{className:'sp'}),
 el('label',{textContent:'Başlangıç '}, el('input',{type:'date',value:pr.start,onchange:e=>{if(e.target.value){pr.start=e.target.value;touch(pr);renderProject()}}})),
 el('label',{textContent:'Bütçe '},el('input',{type:'number',min:0,step:1000,value:pr.budget||0,style:'width:100px',onchange:e=>{pr.budget=+e.target.value||0;touch(pr);renderProject()}}),' ',el('input',{value:pr.cur,style:'width:34px',title:'Para birimi',onchange:e=>{pr.cur=e.target.value||'₺';touch(pr);renderProject()}})))}
const touch=pr=>{pr.upd=Date.now();save()};

window.renderProject=function(){const b=$('#board');b.textContent='';b.classList.add('pj');
 const head=el('div',{className:'pjhead'},btn('‹ Görev panosu',()=>{ui().gview='board';renderBoard()}),el('b',{textContent:'Proje planı'}));
 b.append(head);
 if(!S.projects.length){b.append(el('div',{className:'hint',style:'margin:30px'},el('h2',{textContent:'Henüz proje yok'}),el('p',{textContent:'İşlerin süresini, bağımlılıklarını, kaynaklarını ve maliyetlerini planlayın; Gantt çizelgesi, bütçe ve raporlar otomatik oluşur.'}),
  el('p',{},btn('+ Boş proje',async()=>{const n=await ask('Projenin adı');if(!n)return;const p=newProject(n.trim());S.projects.push(p);ui().proj=p.id;save();renderProject()}),' ',btn('Örnek proje ile başla',()=>{const p=newProject('',true);S.projects.push(p);ui().proj=p.id;save();renderProject()}))));return}
 const pr=cur(),R=compute(pr);b.append(bar(pr));
 const tabs=el('div',{className:'pjtabs'});[['plan','Plan ve Gantt','chart-gantt'],['kaynak','Kaynaklar','users'],['maliyet','Bütçe ve maliyet','coins'],['rapor','Rapor','chart-pie']].forEach(([k,n,ic])=>{const x=el('button',{className:tab2===k?'on':'',onclick:()=>{tab2=k;renderProject()}});x.innerHTML=(typeof svg==='function'?svg(ic):'')+n;tabs.append(x)});
 tabs.append(el('span',{className:'sp'}),btn('CSV',()=>exportCsv(pr,R),'Tablo olarak dışa aktar'),btn('Yazdır',()=>{document.body.classList.add('pjprint');setTimeout(()=>{window.print();setTimeout(()=>document.body.classList.remove('pjprint'),500)},60)}),btn('Özeti nota ekle',()=>summaryNote(pr,R)));
 b.append(tabs,summaryStrip(pr,R));
 const area=el('div',{className:'pjarea'});b.append(area);
 ({plan:plan,kaynak:resView,maliyet:costView,rapor:report})[tab2](area,pr,R)};

function summaryStrip(pr,R){const c=pr.cur,over=pr.budget&&R.BAC>pr.budget;
 const t=(l,v,s,cl)=>el('div',{className:'pjt '+(cl||'')},el('small',{textContent:l}),el('b',{textContent:v}),s?el('em',{textContent:s}):'');
 const late=R.end<R.tw&&R.pct<100;
 return el('div',{className:'pjsum'},t('Proje başlangıcı',fmtD(dateOf(R.sw))),t('Proje bitişi',R.c.length?fmtD(dateOf(R.end)):'—',late?'gecikmiş':'otomatik',late?'bad':''),t('İş günü',R.c.length?(R.end-R.sw+1)+' gün':'—'),t('Tamamlanma','%'+R.pct),t('Planlanan maliyet',money(R.BAC,c),pr.budget?(over?'bütçeyi '+money(R.BAC-pr.budget,c)+' aşıyor':'bütçe: '+money(pr.budget,c)):'',over?'bad':''),t('Kazanılan değer',money(R.EV,c)),t('Gerçekleşen',money(R.AC,c),R.CPI?'CPI '+R.CPI.toFixed(2):'',R.CPI&&R.CPI<.95?'bad':''))}

// ---------- plan: tablo + gantt ----------
function plan(area,pr,R){
 const tools=el('div',{className:'pjtools'});
 const mv=(fn,t)=>btn(t[0],()=>{if(sel==null)return toast('Önce bir satır seçin.');fn();touch(pr);renderProject()},t[1]);
 const si=()=>pr.tasks.findIndex(t=>t.id===sel);
 tools.append(btn('+ İş ekle',()=>{const i=si(),t={id:uid(),name:'Yeni iş',dur:1,lvl:i>=0?pr.tasks[i].lvl:0,pred:[],asg:[],pct:0,fix:0,act:null,ms:false,note:''};if(i>=0){let at=i+1+kidsOf(pr,i).length;pr.tasks.splice(at,0,t)}else pr.tasks.push(t);sel=t.id;touch(pr);renderProject()}),
  btn('+ Kilometre taşı',()=>{const t={id:uid(),name:'Kilometre taşı',dur:0,lvl:0,pred:[],asg:[],pct:0,fix:0,act:null,ms:true,note:''};const i=si();if(i>=0){t.lvl=pr.tasks[i].lvl;pr.tasks.splice(i+1+kidsOf(pr,i).length,0,t)}else pr.tasks.push(t);sel=t.id;touch(pr);renderProject()}),
  mv(()=>{const i=si();pr.tasks[i].lvl++},['→ Alt iş','Girintiyi artır (üstteki işin alt işi olur)']),mv(()=>{const i=si();pr.tasks[i].lvl=Math.max(0,pr.tasks[i].lvl-1)},['← Üst düzey','Girintiyi azalt']),
  mv(()=>{const i=si();if(i<1)return;const k=kidsOf(pr,i),blk=pr.tasks.splice(i,1+k.length);let j=i-1;while(j>0&&pr.tasks[j].lvl>blk[0].lvl)j--;pr.tasks.splice(j,0,...blk)},['↑','Yukarı taşı']),
  mv(()=>{const i=si(),k=kidsOf(pr,i),e=i+1+k.length;if(e>=pr.tasks.length)return;const n=pr.tasks[e],nk=kidsOf(pr,e),blk=pr.tasks.splice(i,1+k.length);pr.tasks.splice(i+1+nk.length,0,...blk)},['↓','Aşağı taşı']),
  btn('Düzenle…',()=>{const t=pr.tasks.find(x=>x.id===sel);t?editTask(pr,t):toast('Önce bir satır seçin.')}),
  mv(()=>{const i=si(),k=kidsOf(pr,i),del=new Set([pr.tasks[i].id,...k.map(j=>pr.tasks[j].id)]);pr.tasks=pr.tasks.filter(t=>!del.has(t.id));pr.tasks.forEach(t=>t.pred=t.pred.filter(x=>!del.has(x)));sel=null},['Sil','Seçili işi (ve alt işlerini) sil']),
  el('span',{className:'sp'}),
  el('select',{title:'Zaman ölçeği',onchange:e=>{zoom=e.target.value;renderProject()}},...[['gun','Gün'],['hafta','Hafta'],['ay','Ay']].map(([v,n])=>el('option',{value:v,textContent:n,selected:v===zoom}))));
 area.append(tools);
 if(!pr.tasks.length){area.append(el('div',{className:'hint',style:'margin:24px'},'Plan boş. “+ İş ekle” ile başlayın; işlere süre, öncül (bağımlılık), kaynak ve maliyet verin. Başlangıç/bitiş tarihleri ve proje bitiş tarihi otomatik hesaplanır.'));return}
 const T=pr.tasks,wrap=el('div',{className:'pjwrap'});
 // sol tablo
 const left=el('div',{className:'pjleft'}),tb=el('table',{className:'pjtb'});
 tb.append(el('thead',{},el('tr',{style:'height:'+HEAD+'px'},...['#','İş adı','Süre','Başlangıç','Bitiş','%','Öncül','Kaynak'].map(h=>el('th',{textContent:h})))));
 const body=el('tbody');
 const nm=i=>T[i].id;
 R.c.forEach((x,i)=>{const t=x.t,tr=el('tr',{className:(sel===t.id?'sel ':'')+(x.sum?'sum ':'')+(x.crit?'crit':''),style:'height:'+ROW+'px',onclick:()=>{if(sel!==t.id){sel=t.id;renderProject()}},ondblclick:()=>editTask(pr,t)});
  const predTxt=(t.pred||[]).map(id=>T.findIndex(q=>q.id===id)+1).filter(n=>n>0).join(',');
  const rn=(t.asg||[]).map(a=>(pr.res.find(r=>r.id===a.r)||{name:'?'}).name.split(' ')[0]+(a.u!==100?' '+a.u+'%':'')).join(', ');
  tr.append(el('td',{className:'n',textContent:i+1}),
   el('td',{className:'nm',style:'padding-left:'+(8+t.lvl*16)+'px'},el('div',{className:'w'},t.ms?'◆ ':x.sum?'▾ ':'',el('input',{value:t.name,onclick:e=>e.stopPropagation(),onchange:e=>{t.name=e.target.value||t.name;touch(pr);renderProject()}}))),
   el('td',{className:'c'},x.sum?el('span',{textContent:x.dur+' g'}):t.ms?el('span',{textContent:'0'}):el('input',{type:'number',min:1,value:t.dur,onclick:e=>e.stopPropagation(),onchange:e=>{t.dur=Math.max(1,+e.target.value||1);touch(pr);renderProject()}})),
   el('td',{className:'c',textContent:fmtS(dateOf(x.ES))}),el('td',{className:'c',textContent:fmtS(dateOf(x.EF))}),
   el('td',{className:'c'},x.sum?el('span',{textContent:'%'+x.pct}):el('input',{type:'number',min:0,max:100,step:5,value:t.pct,onclick:e=>e.stopPropagation(),onchange:e=>{t.pct=Math.min(100,Math.max(0,+e.target.value||0));touch(pr);renderProject()}})),
   el('td',{className:'c'},el('input',{value:predTxt,title:'Öncül iş numaraları (virgülle)',onclick:e=>e.stopPropagation(),onchange:e=>{const nums=e.target.value.split(/[,\s;]+/).map(Number).filter(n=>n>=1&&n<=T.length&&n!==i+1);t.pred=[...new Set(nums.map(n=>T[n-1].id))];touch(pr);renderProject()}})),
   el('td',{className:'rs',textContent:x.sum?'':rn,title:rn}));
  body.append(tr)});
 tb.append(body);left.append(tb);
 // sağ gantt
 const unit=zoom==='gun'?26:zoom==='hafta'?9:3.2,startD=dateOf(R.sw)-((dow(dateOf(R.sw)))%7)-0,endD=dateOf(R.end)+14;
 const pxD=d=>(d-startD)*(zoom==='gun'?unit:zoom==='hafta'?unit*1.45:unit*1.0);   // gün başına px
 const ppd=zoom==='gun'?26:zoom==='hafta'?13:4.2,px=d=>(d-startD)*ppd,W=Math.max(500,(endD-startD+1)*ppd);
 const H=HEAD+T.length*ROW,g=['<svg class="pjg" width="',W,'" height="',H,'" xmlns="http://www.w3.org/2000/svg">'];
 // ızgara + başlıklar
 for(let d=startD;d<=endD;d++){const wd=dow(d);if(wd>=5&&zoom!=='ay')g.push(`<rect x="${px(d)}" y="${HEAD}" width="${ppd}" height="${H-HEAD}" fill="var(--sel)" opacity=".5"/>`)}
 let lastM=-1;
 for(let d=startD;d<=endD;d++){const dt=new Date(d*DAY),first=dt.getUTCDate()===1||d===startD,mon=dt.getUTCMonth()+dt.getUTCFullYear()*12;
  if(first&&mon!==lastM){lastM=mon;g.push(`<text x="${px(d)+4}" y="15" class="gt1">${dt.toLocaleDateString('tr-TR',{month:'long',year:'numeric',timeZone:'UTC'})}</text><line x1="${px(d)}" x2="${px(d)}" y1="0" y2="${H}" class="gl1"/>`)}
  if(zoom==='gun'){g.push(`<text x="${px(d)+ppd/2}" y="38" text-anchor="middle" class="gt2">${dt.getUTCDate()}</text>`);g.push(`<line x1="${px(d)}" x2="${px(d)}" y1="${HEAD-8}" y2="${H}" class="gl2"/>`)}
  else if(zoom==='hafta'&&dow(d)===0){g.push(`<text x="${px(d)+3}" y="38" class="gt2">${dt.getUTCDate()}</text><line x1="${px(d)}" x2="${px(d)}" y1="${HEAD-8}" y2="${H}" class="gl2"/>`)}}
 g.push(`<line x1="0" x2="${W}" y1="${HEAD}" y2="${HEAD}" class="gl1"/>`);
 T.forEach((_,i)=>g.push(`<line x1="0" x2="${W}" y1="${HEAD+(i+1)*ROW}" y2="${HEAD+(i+1)*ROW}" class="gl2"/>`));
 if(sel!=null){const i=T.findIndex(t=>t.id===sel);if(i>=0)g.push(`<rect x="0" y="${HEAD+i*ROW}" width="${W}" height="${ROW}" fill="var(--blue)" opacity=".1"/>`)}
 const td=dateOf(R.tw);if(td>=startD&&td<=endD)g.push(`<line x1="${px(td)+ppd/2}" x2="${px(td)+ppd/2}" y1="${HEAD-8}" y2="${H}" stroke="#E03131" stroke-width="1.6" stroke-dasharray="4 3"/><text x="${px(td)+ppd/2+3}" y="${HEAD+10}" fill="#E03131" font-size="10">bugün</text>`);
 const bx=x=>px(dateOf(x.ES)),ex=x=>px(dateOf(x.EF))+ppd,cy=i=>HEAD+i*ROW+ROW/2;
 // bağımlılık okları
 R.c.forEach((x,i)=>(x.t.pred||[]).forEach(id=>{const j=T.findIndex(t=>t.id===id);if(j<0)return;const p=R.c[j],x1=p.t.ms?px(dateOf(p.EF))+ppd/2+7:ex(p),y1=cy(j),x2=x.t.ms?bx(x)+ppd/2-7:bx(x),y2=cy(i),mid=Math.max(x1+6,Math.min(x2-6,x1+6));
  g.push(`<path d="M${x1} ${y1} H${mid} V${y2} H${x2-3}" fill="none" stroke="${(p.crit&&x.crit)?'#E03131':'var(--muted)'}" stroke-width="1.1"/><path d="M${x2} ${y2} l-5 -3 v6z" fill="${(p.crit&&x.crit)?'#E03131':'var(--muted)'}"/>`)}));
 R.c.forEach((x,i)=>{const y=HEAD+i*ROW,t=x.t;
  if(t.ms){const cx=px(dateOf(x.ES))+ppd/2;g.push(`<path d="M${cx} ${y+6} l8 ${ROW/2-6} l-8 ${ROW/2-6} l-8 -${ROW/2-6}z" fill="${x.crit?'#E03131':'#7048E8'}"/><text x="${cx+13}" y="${y+ROW/2+4}" class="gtx">${esc(t.name)} · ${fmtS(dateOf(x.ES))}</text>`);return}
  const x1=bx(x),w=Math.max(3,ex(x)-x1);
  if(x.sum){g.push(`<path d="M${x1} ${y+9} h${w} v12 l-5 -4 h-${w-10} l-5 4z" fill="#343A40" opacity=".85"/><rect x="${x1}" y="${y+9}" width="${w*x.pct/100}" height="5" fill="#74C0FC"/>`)}
  else{const col=x.crit?'#E03131':'var(--blue)';g.push(`<rect x="${x1}" y="${y+6}" width="${w}" height="${ROW-12}" rx="4" fill="${col}" opacity=".30" stroke="${col}"/><rect x="${x1}" y="${y+6}" width="${w*x.pct/100}" height="${ROW-12}" rx="4" fill="${col}"/>`)}
  const lab=x.sum?'':(x.t.asg||[]).map(a=>(pr.res.find(r=>r.id===a.r)||{name:''}).name.split(' ')[0]).join(', ');
  g.push(`<text x="${x1+w+6}" y="${y+ROW/2+4}" class="gtx">${esc(lab)}${x.pct?' · %'+x.pct:''}</text>`)});
 g.push('</svg>');
 const right=el('div',{className:'pjright'});right.innerHTML=g.join('');
 wrap.append(left,right);area.append(wrap);
 area.append(el('div',{className:'pjlegend'},el('span',{className:'lg1'}),' Normal iş ',el('span',{className:'lg1 c'}),' Kritik yol (gecikirse proje gecikir) ',el('span',{className:'lg1 s'}),' Özet iş ',el('span',{textContent:'◆ Kilometre taşı'}),el('span',{style:'color:#E03131',textContent:'┆ Bugün'}),el('span',{textContent:'Çift tıklayınca iş ayrıntıları açılır.'})))}

function editTask(pr,t){kd0(d=>{d.append(el('h3',{textContent:'İş ayrıntıları'}));
 const f=(l,c)=>{d.append(el('label',{textContent:l}),c);return c};
 const nm=f('Ad',el('input',{value:t.name})),ms=el('input',{type:'checkbox',checked:t.ms});d.append(el('label',{},ms,' Kilometre taşı (süresi yok)'));
 const du=f('Süre (iş günü, Pzt–Cum)',el('input',{type:'number',min:1,value:t.dur||1})),
  cn=f('Şu tarihten önce başlamasın (isteğe bağlı)',el('input',{type:'date',value:t.cons||''})),
  pc=f('Tamamlanma %',el('input',{type:'number',min:0,max:100,value:t.pct||0})),
  fx=f('Sabit maliyet ('+pr.cur+')',el('input',{type:'number',min:0,value:t.fix||0})),
  ac=f('Gerçekleşen toplam maliyet (boş: tamamlanmaya göre)',el('input',{type:'number',min:0,value:t.act==null?'':t.act})),
  nt=f('Not',el('textarea',{rows:2,value:t.note||''}));
 d.append(el('label',{textContent:'Kaynaklar'}));const asg=pr.res.map(r=>{const a=(t.asg||[]).find(x=>x.r===r.id),cb=el('input',{type:'checkbox',checked:!!a}),u=el('input',{type:'number',min:5,max:400,step:5,value:a?a.u:100,style:'width:70px'});d.append(el('div',{style:'display:flex;gap:8px;align-items:center'},cb,el('span',{textContent:r.name+' ('+money(r.rate,pr.cur)+'/saat)',style:'flex:1'}),u,' %'));return{r,cb,u}});
 if(!pr.res.length)d.append(el('p',{style:'color:var(--muted)',textContent:'Henüz kaynak yok: “Kaynaklar” sekmesinden ekleyin.'}));
 d.append(el('div',{className:'acts'},btn('Kaydet',()=>{t.name=nm.value.trim()||t.name;t.ms=ms.checked;t.dur=t.ms?0:Math.max(1,+du.value||1);t.cons=cn.value||'';t.pct=Math.min(100,Math.max(0,+pc.value||0));t.fix=+fx.value||0;t.act=ac.value===''?null:+ac.value;t.note=nt.value;t.asg=asg.filter(x=>x.cb.checked).map(x=>({r:x.r.id,u:+x.u.value||100}));touch(pr);$('#kdlg').close();renderProject()}),btn('Vazgeç',()=>$('#kdlg').close())))})}
function kd0(build){const d=$('#kdlg');d.textContent='';d.oncancel=null;build(d);if(!d.open)d.showModal()}

// ---------- kaynaklar ----------
function resView(area,pr,R){
 area.append(el('div',{className:'pjtools'},btn('+ Kaynak ekle',async()=>{const n=await ask('Kaynağın adı (kişi, ekip, makine…)');if(!n)return;const r=await ask('Saatlik ücret ('+pr.cur+')',{value:'0'});pr.res.push({id:uid(),name:n.trim(),rate:+r||0});touch(pr);renderProject()})));
 if(!pr.res.length){area.append(el('div',{className:'hint',style:'margin:24px'},'Kaynak ekleyin, sonra Plan sekmesinde işe çift tıklayıp atayın. Aşırı yüklenen kaynaklar kırmızı gösterilir.'));return}
 const tb=el('table',{className:'pjtb2'});tb.append(el('tr',{},...['Kaynak','Saatlik ücret','Atandığı iş','Toplam saat','Maliyet','En yoğun hafta',''].map(h=>el('th',{textContent:h}))));
 const weeks=new Map(); // res → hafta → saat
 const wload=(r)=>{const m=new Map();R.c.forEach(x=>{if(x.sum||x.t.ms)return;const a=(x.t.asg||[]).find(a=>a.r===r.id);if(!a)return;for(let w=x.ES;w<=x.EF;w++){const wk=Math.floor(w/5);m.set(wk,(m.get(wk)||0)+HPD*(a.u||100)/100)}});return m};
 let maxWk=0,minWk=1e9;const loads=pr.res.map(r=>{const m=wload(r);m.forEach((v,k)=>{maxWk=Math.max(maxWk,k);minWk=Math.min(minWk,k)});return m});
 pr.res.forEach((r,ri)=>{const tasks=R.c.filter(x=>!x.sum&&(x.t.asg||[]).some(a=>a.r===r.id)),hrs=tasks.reduce((s,x)=>s+HPD*x.dur*((x.t.asg.find(a=>a.r===r.id).u||100)/100),0);
  const peak=Math.max(0,...loads[ri].values());
  tb.append(el('tr',{},el('td',{},el('input',{value:r.name,onchange:e=>{r.name=e.target.value||r.name;touch(pr);renderProject()}})),el('td',{},el('input',{type:'number',min:0,value:r.rate,style:'width:90px',onchange:e=>{r.rate=+e.target.value||0;touch(pr);renderProject()}})),el('td',{textContent:tasks.length}),el('td',{textContent:Math.round(hrs)+' sa'}),el('td',{textContent:money(hrs*r.rate,pr.cur)}),el('td',{className:peak>40?'bad':'',textContent:peak?Math.round(peak)+' sa'+(peak>40?' (aşırı yük!)':''):'—'}),el('td',{},btn('Sil',()=>{if(confirm('Kaynak silinsin mi?')){pr.res=pr.res.filter(x=>x!==r);pr.tasks.forEach(t=>t.asg=(t.asg||[]).filter(a=>a.r!==r.id));touch(pr);renderProject()}}))))});
 area.append(tb);
 if(minWk<1e9){area.append(el('h3',{className:'pjh',textContent:'Haftalık iş yükü (saat / 40)'}));const hm=el('div',{className:'pjheat'});const hr=el('div',{className:'row'},el('span',{className:'lab'}));for(let k=minWk;k<=maxWk;k++)hr.append(el('span',{className:'cell h',textContent:fmtS(dateOf(k*5)),title:'Hafta başı'}));hm.append(hr);
  pr.res.forEach((r,ri)=>{const row=el('div',{className:'row'},el('span',{className:'lab',textContent:r.name}));for(let k=minWk;k<=maxWk;k++){const v=loads[ri].get(k)||0,p=v/40;const c=el('span',{className:'cell',textContent:v?Math.round(v):'',title:Math.round(p*100)+'%'});if(v)c.style.background=p>1?'#E03131':`color-mix(in srgb,var(--blue) ${Math.round(20+Math.min(1,p)*70)}%,transparent)`;if(p>1)c.style.color='#fff';row.append(c)}hm.append(row)});area.append(hm)}}

// ---------- maliyet ----------
function costView(area,pr,R){const c=pr.cur,fm=v=>money(v,c);
 const tiles=el('div',{className:'pjsum big'});const t=(l,v,s,cl)=>tiles.append(el('div',{className:'pjt '+(cl||'')},el('small',{textContent:l}),el('b',{textContent:v}),s?el('em',{textContent:s}):''));
 t('Bütçe',pr.budget?fm(pr.budget):'—','İstenen toplam');t('Planlanan maliyet (BAC)',fm(R.BAC),pr.budget?(R.BAC>pr.budget?'bütçeyi aşıyor':'bütçe içinde'):'',pr.budget&&R.BAC>pr.budget?'bad':'good');
 t('Planlanan değer (PV)',fm(R.PV),'bugüne kadar olması gereken');t('Kazanılan değer (EV)',fm(R.EV),'yapılan işin değeri');t('Gerçekleşen (AC)',fm(R.AC),'harcanan');
 t('Takvim performansı (SPI)',R.SPI?R.SPI.toFixed(2):'—',R.SPI?(R.SPI<.95?'geride':R.SPI>1.05?'önde':'planda'):'',R.SPI&&R.SPI<.95?'bad':'good');
 t('Maliyet performansı (CPI)',R.CPI?R.CPI.toFixed(2):'—',R.CPI?(R.CPI<.95?'bütçe aşımı':'verimli'):'',R.CPI&&R.CPI<.95?'bad':'good');
 t('Tahmini bitiş maliyeti (EAC)',fm(R.EAC),'bu gidişle');
 area.append(tiles);
 // S eğrisi
 const w0=Math.floor(R.sw/5),w1=Math.floor(R.end/5),pts=[];
 for(let k=w0;k<=w1+1;k++){const at=k*5+4;let pl=0,ev=0;R.c.forEach(x=>{if(x.sum)return;const done=x.t.ms?(x.ES<=at?1:0):Math.min(1,Math.max(0,(at-x.ES+1)/x.dur));pl+=x.plan*done;});pts.push({k,pl})}
 // EV/AC: bugüne kadar
 const wt=Math.floor(R.tw/5);
 const maxV=Math.max(R.BAC,pr.budget||0,R.AC,1),W=640,H=240,L=64,B=28,n=pts.length;const X=i=>L+i*(W-L-12)/Math.max(1,n-1),Y=v=>H-B-(v/maxV)*(H-B-14);
 let s=`<svg viewBox="0 0 ${W} ${H}" class="pjchart">`;for(let i=0;i<=4;i++){const v=maxV*i/4;s+=`<line x1="${L}" x2="${W-6}" y1="${Y(v)}" y2="${Y(v)}" class="gl2"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end" class="gt2">${Math.round(v).toLocaleString('tr-TR')}</text>`}
 s+=`<polyline fill="none" stroke="var(--blue)" stroke-width="2.4" points="${pts.map((p,i)=>X(i)+','+Y(p.pl)).join(' ')}"/>`;
 if(pr.budget)s+=`<line x1="${L}" x2="${W-6}" y1="${Y(pr.budget)}" y2="${Y(pr.budget)}" stroke="#E03131" stroke-dasharray="5 4"/><text x="${W-8}" y="${Y(pr.budget)-4}" text-anchor="end" fill="#E03131" font-size="10">bütçe</text>`;
 const ti=pts.findIndex(p=>p.k>=wt);if(ti>=0&&wt>=w0){const x=X(ti);s+=`<line x1="${x}" x2="${x}" y1="12" y2="${H-B}" stroke="#E03131" stroke-dasharray="3 3"/><circle cx="${x}" cy="${Y(R.EV)}" r="5" fill="#2F9E44"/><circle cx="${x}" cy="${Y(R.AC)}" r="5" fill="#F08C00"/>`}
 pts.forEach((p,i)=>{if(i%Math.ceil(n/8)===0)s+=`<text x="${X(i)}" y="${H-8}" text-anchor="middle" class="gt2">${fmtS(dateOf(p.k*5))}</text>`});s+='</svg>';
 const ch=el('div',{className:'pjcard'});ch.append(el('h3',{className:'pjh',textContent:'S eğrisi: kümülatif planlanan maliyet'}));const wr=el('div');wr.innerHTML=s;ch.append(wr,el('div',{className:'pjlegend'},el('span',{style:'color:var(--blue)',textContent:'━ Planlanan'}),el('span',{style:'color:#2F9E44',textContent:'● Kazanılan (bugün)'}),el('span',{style:'color:#F08C00',textContent:'● Gerçekleşen (bugün)'})));
 // kaynağa göre
 const byR=pr.res.map(r=>({n:r.name,v:R.c.filter(x=>!x.sum).reduce((s,x)=>{const a=(x.t.asg||[]).find(a=>a.r===r.id);return s+(a?rate(pr,r.id)*HPD*(a.u||100)/100*(x.t.ms?0:x.dur):0)},0)}));const fixed=R.c.filter(x=>!x.sum).reduce((s,x)=>s+(+x.t.fix||0),0);if(fixed)byR.push({n:'Sabit giderler',v:fixed});
 const mx=Math.max(1,...byR.map(x=>x.v));const bc=el('div',{className:'pjcard'});bc.append(el('h3',{className:'pjh',textContent:'Kaynağa göre maliyet'}));
 byR.forEach(x=>bc.append(el('div',{className:'hb'},el('span',{textContent:x.n}),el('i',{},el('u',{style:'width:'+(x.v/mx*100)+'%'})),el('b',{textContent:fm(x.v)}))));if(!byR.length)bc.append(el('p',{style:'color:var(--muted)',textContent:'Kaynak ya da sabit maliyet yok.'}));
 area.append(el('div',{className:'pjcols'},ch,bc));
 const tb=el('table',{className:'pjtb2'});tb.append(el('tr',{},...['#','İş','Planlanan','Kazanılan','Gerçekleşen','Fark (EV−AC)'].map(h=>el('th',{textContent:h}))));
 R.c.forEach((x,i)=>{const dv=x.ev-x.ac;tb.append(el('tr',{className:x.sum?'sum':''},el('td',{textContent:i+1}),el('td',{textContent:'  '.repeat(x.t.lvl)+x.t.name}),el('td',{textContent:fm(x.plan)}),el('td',{textContent:fm(x.ev)}),el('td',{textContent:fm(x.ac)}),el('td',{className:dv<-1?'bad':'',textContent:fm(dv)})))});
 area.append(el('h3',{className:'pjh',textContent:'İş bazında maliyet'}),tb)}

// ---------- rapor ----------
function report(area,pr,R){const leaf=R.c.filter(x=>!x.sum),done=leaf.filter(x=>x.pct>=100),going=leaf.filter(x=>x.pct>0&&x.pct<100),not=leaf.filter(x=>!x.pct);
 const late=leaf.filter(x=>x.pct<100&&dateOf(x.EF)<dateOf(R.tw)),crit=leaf.filter(x=>x.crit&&x.pct<100);
 const donut=(parts)=>{const tot=parts.reduce((s,p)=>s+p[1],0)||1;let a=-Math.PI/2,s='<svg viewBox="-60 -60 120 120" width="150" height="150">';parts.forEach(([n,v,col])=>{if(!v)return;const b=a+v/tot*Math.PI*2,big=b-a>Math.PI?1:0;if(v===tot)s+=`<circle r="44" fill="none" stroke="${col}" stroke-width="22"/>`;else s+=`<path d="M${44*Math.cos(a)} ${44*Math.sin(a)} A44 44 0 ${big} 1 ${44*Math.cos(b)} ${44*Math.sin(b)}" fill="none" stroke="${col}" stroke-width="22"/>`;a=b});return s+`<text text-anchor="middle" y="6" font-size="20" fill="var(--ink)" font-weight="700">%${R.pct}</text></svg>`};
 const g=el('div',{className:'pjcols'});
 const c1=el('div',{className:'pjcard'});c1.append(el('h3',{className:'pjh',textContent:'İş durumu'}));const dn=el('div',{className:'dn'});dn.innerHTML=donut([['Tamamlandı',done.length,'#2F9E44'],['Sürüyor',going.length,'#1C7ED6'],['Başlamadı',not.length,'#ADB5BD']]);
 dn.append(el('div',{},el('div',{innerHTML:'<span class="dot" style="background:#2F9E44"></span> Tamamlandı: <b>'+done.length+'</b>'}),el('div',{innerHTML:'<span class="dot" style="background:#1C7ED6"></span> Sürüyor: <b>'+going.length+'</b>'}),el('div',{innerHTML:'<span class="dot" style="background:#ADB5BD"></span> Başlamadı: <b>'+not.length+'</b>'}),el('div',{innerHTML:'<span class="dot" style="background:#E03131"></span> Geciken: <b>'+late.length+'</b>'})));c1.append(dn);
 const c2=el('div',{className:'pjcard'});c2.append(el('h3',{className:'pjh',textContent:'Özet'}));
 const kv=(k,v)=>c2.append(el('div',{className:'kv'},el('span',{textContent:k}),el('b',{textContent:v})));
 kv('Proje',pr.name);kv('Başlangıç',fmtD(dateOf(R.sw)));kv('Planlanan bitiş',leaf.length?fmtD(dateOf(R.end)):'—');kv('Süre',leaf.length?(R.end-R.sw+1)+' iş günü':'—');kv('Tamamlanma','%'+R.pct);kv('Bütçe / Planlanan',(pr.budget?money(pr.budget,pr.cur):'—')+' / '+money(R.BAC,pr.cur));kv('Gerçekleşen',money(R.AC,pr.cur));kv('SPI / CPI',(R.SPI?R.SPI.toFixed(2):'—')+' / '+(R.CPI?R.CPI.toFixed(2):'—'));
 g.append(c1,c2);area.append(g);
 const lst=(title,arr,f)=>{const c=el('div',{className:'pjcard'});c.append(el('h3',{className:'pjh',textContent:title+' ('+arr.length+')'}));if(!arr.length)c.append(el('p',{style:'color:var(--muted)',textContent:'Yok.'}));arr.forEach(x=>c.append(el('div',{className:'kv'},el('span',{textContent:x.t.name}),el('b',{textContent:f(x)}))));return c};
 const ms=R.c.filter(x=>x.t.ms);
 area.append(el('div',{className:'pjcols'},lst('Kritik yoldaki işler',crit,x=>fmtS(dateOf(x.ES))+' – '+fmtS(dateOf(x.EF))),lst('Geciken işler',late,x=>'bitiş '+fmtS(dateOf(x.EF))+' · %'+x.pct),lst('Kilometre taşları',ms,x=>fmtD(dateOf(x.ES))+(x.pct>=100?' ✓':''))));
 const tb=el('table',{className:'pjtb2'});tb.append(el('tr',{},...['#','İş','Süre','Başlangıç','Bitiş','%','Kaynak','Maliyet','Kritik'].map(h=>el('th',{textContent:h}))));
 R.c.forEach((x,i)=>tb.append(el('tr',{className:x.sum?'sum':''},el('td',{textContent:i+1}),el('td',{textContent:'  '.repeat(x.t.lvl)+x.t.name}),el('td',{textContent:x.t.ms?'—':x.dur+' g'}),el('td',{textContent:fmtD(dateOf(x.ES))}),el('td',{textContent:fmtD(dateOf(x.EF))}),el('td',{textContent:'%'+x.pct}),el('td',{textContent:x.sum?'':(x.t.asg||[]).map(a=>(pr.res.find(r=>r.id===a.r)||{name:''}).name).join(', ')}),el('td',{textContent:money(x.plan,pr.cur)}),el('td',{textContent:x.crit?'●':''}))));
 area.append(el('h3',{className:'pjh',textContent:'Görev tablosu'}),tb)}

// ---------- dışa aktarım ----------
function exportCsv(pr,R){const q=v=>'"'+String(v).replace(/"/g,'""')+'"',rows=[['No','İş','Süre (gün)','Başlangıç','Bitiş','% Tamam','Öncüller','Kaynaklar','Planlanan maliyet','Kazanılan','Gerçekleşen','Kritik']];
 R.c.forEach((x,i)=>rows.push([i+1,'  '.repeat(x.t.lvl)+x.t.name,x.t.ms?0:x.dur,fromD(dateOf(x.ES)),fromD(dateOf(x.EF)),x.pct,(x.t.pred||[]).map(id=>pr.tasks.findIndex(t=>t.id===id)+1).join(' '),x.sum?'':(x.t.asg||[]).map(a=>(pr.res.find(r=>r.id===a.r)||{name:''}).name+(a.u!==100?' '+a.u+'%':'')).join('; '),Math.round(x.plan),Math.round(x.ev),Math.round(x.ac),x.crit?'evet':'']));
 download((pr.name.replace(/[^\p{L}\d _-]/gu,'')||'proje')+'.csv',new Blob(['\ufeff'+rows.map(r=>r.map(q).join(';')).join('\r\n')],{type:'text/csv'}))}
function summaryNote(pr,R){const p=addPage({nb:view.nb||S.notebooks[0].id,title:'Proje özeti: '+pr.name,tags:'#proje',kind:'belge',html:''});const leaf=R.c.filter(x=>!x.sum);
 p.html=`<h1>${esc(pr.name)}</h1><p>Başlangıç: <b>${fmtD(dateOf(R.sw))}</b> · Planlanan bitiş: <b>${leaf.length?fmtD(dateOf(R.end)):'—'}</b> · Tamamlanma: <b>%${R.pct}</b></p><p>Planlanan maliyet: <b>${money(R.BAC,pr.cur)}</b>${pr.budget?' · Bütçe: <b>'+money(pr.budget,pr.cur)+'</b>':''} · Gerçekleşen: <b>${money(R.AC,pr.cur)}</b></p><h2>İşler</h2><ul>${R.c.map((x,i)=>`<li style="margin-left:${x.t.lvl*18}px">${x.t.ms?'◆ ':''}${esc(x.t.name)} — ${fmtS(dateOf(x.ES))}${x.t.ms?'':' → '+fmtS(dateOf(x.EF))} · %${x.pct}${x.crit?' · kritik':''}</li>`).join('')}</ul>`;
 p.updated=Date.now();save();toast('Proje özeti yeni belge olarak eklendi.');renderList&&renderList()}

// ---------- görev panosuna bağlama ----------
const baseB=renderBoard;
renderBoard=function(){const b=$('#board');if(ui().gview==='project'){renderProject();return}b.classList.remove('pj');baseB();const bar=$('#board>div');if(bar&&!bar.querySelector('.pjopen'))bar.append(' ',Object.assign(btn('Proje planı (Gantt)',()=>{ui().gview='project';renderBoard()},'Süre, kaynak, maliyet ve Gantt çizelgesi'),{className:'pjopen'}))};
if(typeof MODES!=='undefined'&&MODES.gorev)MODES.gorev[1]=renderBoard;

document.head.append(el('style',{textContent:`
#board.pj{display:flex;flex-direction:column;padding:12px 16px;gap:8px;overflow:hidden;min-height:0}
.pjhead{display:flex;align-items:center;gap:10px}
.pjbar,.pjtabs,.pjtools{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.pjbar .sp,.pjtabs .sp,.pjtools .sp{flex:1}
.pjbar label{color:var(--muted);font-size:12.5px}
.pjtabs button{display:inline-flex;gap:6px;align-items:center}.pjtabs button.on{background:var(--sel);color:var(--blue);border-color:var(--blue)}
.pjsum{display:flex;gap:10px;flex-wrap:wrap}.pjt{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:7px 14px;min-width:120px;flex:1}
.pjt small{display:block;color:var(--muted);font-size:11.5px}.pjt b{font-size:17px}.pjt em{display:block;font-style:normal;font-size:11.5px;color:var(--muted)}
.pjt.bad{border-color:#E03131}.pjt.bad b,.pjt.bad em{color:#E03131}.pjt.good em{color:#2F9E44}
.pjsum.big .pjt{min-width:170px}
.pjarea{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:8px}
.pjwrap{display:flex;border:1px solid var(--line);border-radius:12px;overflow:auto;background:var(--paper);flex:1;min-height:160px;max-height:none}
.pjleft{position:sticky;left:0;z-index:3;background:var(--paper);border-right:2px solid var(--line);flex:none}
.pjtb{border-collapse:collapse;font-size:12.5px;width:640px;table-layout:fixed}
.pjtb th{position:sticky;top:0;background:var(--panel);text-align:left;padding:0 6px;font-weight:600;border-bottom:1px solid var(--line);z-index:2}
.pjtb th:nth-child(1){width:30px}.pjtb th:nth-child(2){width:190px}.pjtb th:nth-child(3){width:42px}.pjtb th:nth-child(4),.pjtb th:nth-child(5){width:66px}.pjtb th:nth-child(6){width:52px}.pjtb th:nth-child(7){width:56px}
.pjtb td{border-bottom:1px solid var(--line);padding:0 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;height:${ROW}px;box-sizing:border-box}
.pjtb td.n{color:var(--muted);text-align:center}.pjtb td.c{text-align:center}.pjtb td.rs{color:var(--muted);font-size:11.5px}
.pjtb td.nm .w{display:flex;align-items:center}.pjtb td.nm input{flex:1;min-width:0}
.pjtb input{border:0;background:transparent;padding:2px 3px;width:100%;box-sizing:border-box;font:inherit;color:inherit;border-radius:4px}.pjtb td.c input{text-align:center}
.pjtb input:hover,.pjtb input:focus{background:var(--sel)}
.pjtb tr.sel{background:color-mix(in srgb,var(--blue) 10%,transparent)}.pjtb tr.sum td{font-weight:700}.pjtb tr.crit td.nm input{color:#E03131}
.pjright{flex:none}.pjg .gt1{font-size:12px;font-weight:600;fill:var(--ink)}.pjg .gt2,.pjchart .gt2{font-size:10px;fill:var(--muted)}.pjg .gtx{font-size:11px;fill:var(--ink)}
.gl1{stroke:var(--line);stroke-width:1}.gl2{stroke:var(--line);stroke-width:.5;opacity:.7}
.pjlegend{display:flex;gap:14px;flex-wrap:wrap;color:var(--muted);font-size:12px;align-items:center}
.lg1{display:inline-block;width:22px;height:9px;border-radius:3px;background:var(--blue);margin-right:-8px}.lg1.c{background:#E03131}.lg1.s{background:#343A40}
.pjtb2{border-collapse:collapse;font-size:13px;width:100%}.pjtb2 th{text-align:left;background:var(--panel);padding:6px 9px;border-bottom:1px solid var(--line)}.pjtb2 td{padding:5px 9px;border-bottom:1px solid var(--line);white-space:pre}.pjtb2 tr.sum td{font-weight:700}.pjtb2 td.bad,.bad{color:#E03131}
.pjtb2 input{width:100%;box-sizing:border-box}
h3.pjh{margin:12px 0 4px;font-size:14px}
.pjcols{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}.pjcard{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:6px 14px 12px}
.pjchart{width:100%;height:auto;max-height:260px}
.hb{display:grid;grid-template-columns:130px 1fr 110px;gap:8px;align-items:center;margin:5px 0;font-size:12.5px}.hb i{display:block;height:12px;background:var(--sel);border-radius:6px;overflow:hidden}.hb u{display:block;height:100%;background:var(--blue);border-radius:6px}.hb b{text-align:right}
.kv{display:flex;justify-content:space-between;gap:10px;padding:4px 0;border-bottom:1px dashed var(--line);font-size:13px}.kv span{color:var(--muted)}
.dn{display:flex;gap:18px;align-items:center}.dot{display:inline-block;width:10px;height:10px;border-radius:50%}
.pjheat{display:flex;flex-direction:column;gap:3px;overflow:auto}.pjheat .row{display:flex;gap:3px}.pjheat .lab{width:140px;flex:none;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;align-self:center}
.pjheat .cell{width:48px;height:26px;flex:none;border-radius:5px;background:var(--sel);display:grid;place-items:center;font-size:11px}.pjheat .cell.h{background:none;font-size:10px;color:var(--muted)}
@media print{body.pjprint header,body.pjprint #side,body.pjprint #list,body.pjprint #dock,body.pjprint #rail,body.pjprint #modes,body.pjprint .pjbar,body.pjprint .pjtabs,body.pjprint .pjtools,body.pjprint .pjhead,body.pjprint #info{display:none!important}
 body.pjprint #board,body.pjprint .pjarea,body.pjprint .pjwrap{overflow:visible!important;height:auto!important;max-height:none!important}body.pjprint *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
`}));
})();
