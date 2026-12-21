// ===== 1.9: pano + bağlantı haritası birleşimi, iplikler, bölümler arası senkron, sade ana sayfa =====
(function(){const css=`
.hm{max-width:1240px;margin:0 auto;padding:26px 34px 60px}
.hm-top{display:flex;align-items:flex-end;gap:14px;margin-bottom:14px}.hm-top h1{margin:0;font-size:30px;letter-spacing:-.02em}.hm-top small{color:var(--muted)}.hm-top .sp,.hm-bar .sp{flex:1}
.hm-new{border:0;border-radius:14px;padding:11px 20px;font-size:15px;font-weight:700;cursor:pointer;color:var(--onacc,#fff);background:linear-gradient(135deg,var(--blue),var(--blue2,var(--blue)));box-shadow:0 6px 18px #0002}
.hm-bar{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding-bottom:12px;border-bottom:1px solid var(--line);margin-bottom:8px}
.hm-chip{border:1px solid transparent;background:transparent;color:var(--muted);padding:6px 12px;border-radius:999px;cursor:pointer;font-size:13px}.hm-chip:hover{background:var(--bg)}.hm-chip.on{background:var(--ink);color:var(--paper);font-weight:700}
.hm-sel{font-size:12px;color:var(--muted);display:flex;align-items:center;gap:4px}.hm-sel select{border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink);padding:4px 6px}
.hm-ic{width:34px;height:34px;border-radius:10px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font-size:18px;cursor:pointer}
.hm-gt{margin:22px 0 8px;font-size:14px;letter-spacing:.02em;color:var(--ink);cursor:pointer;display:flex;gap:8px;align-items:center;user-select:none}.hm-gt small{color:var(--muted);font-weight:400;background:var(--bg);border-radius:10px;padding:0 8px}.hm-gt .ch{width:14px;color:var(--muted)}.hm-gt.off{opacity:.6}
.hm .mag .cover{border-radius:16px;box-shadow:0 1px 3px #0001,0 8px 22px #0000000d;border:1px solid var(--line)}
.seg19{display:inline-flex;border:1px solid var(--line);border-radius:10px;overflow:hidden;margin-right:8px;vertical-align:middle}.seg19 button{border:0!important;border-radius:0!important;background:var(--paper)!important;color:var(--ink)!important;padding:6px 12px;cursor:pointer;box-shadow:none!important}.seg19 button.on{background:var(--blue)!important;color:#fff!important;font-weight:700}
#modes [data-mode=baglanti]{display:none!important}
#cork svg.thr path.hit{stroke:transparent;stroke-width:22;fill:none;pointer-events:stroke;cursor:pointer}#cork svg.thr .tdel{cursor:pointer;pointer-events:all}
`;document.head.append(el('style',{textContent:css}))})();
// ---------- pano <-> ağ anahtarı ----------
const SEG19=cur=>el('span',{className:'seg19'},el('button',{className:cur==='pano'?'on':'',textContent:'📌 Pano',onclick:()=>setMode('pano')}),el('button',{className:cur==='net'?'on':'',textContent:'🕸 Bağlantı haritası',onclick:()=>setMode('baglanti')}));
{const bs=$('#modes [data-mode=pano]');if(bs)bs.textContent='Pano & Bağlantılar'}
{const s0=show;show=function(){s0();const b=$('#modes [data-mode=pano]');if(b)b.classList.toggle('on',view.mode==='pano'||view.mode==='baglanti')}}
// ---------- iplik <-> bağlantı eşitleme ----------
const stById=id=>S.stickies.find(s=>s.id===id);
const stByPage=pid=>S.stickies.find(s=>s.page===pid);
function ensureStPage(s){let p=s.page&&byId(s.page);if(p&&!p.deleted)return p.id;const f=plainFirst(s.text);p=addPage({nb:view.nb||S.notebooks[0].id,kind:'not',title:f.title,html:'<p>'+esc(f.title)+'</p>'+(f.rest?'<p>'+esc(f.rest).replace(/\n/g,'<br>')+'</p>':''),fromSticky:true});s.page=p.id;return p.id}
function syncNet(){const L=S_nl();S.edges=S.edges||[];let ch=false;
 for(let i=L.length-1;i>=0;i--){const l=L[i];if(!l.id)l.id=uid();if(!stById(l.a)||!stById(l.b)){L.splice(i,1);ch=true}}
 const pg=id=>{const s=stById(id),p=s&&s.page&&byId(s.page);return p&&!p.deleted?p.id:null};
 const hasE=(a,b)=>S.edges.some(e=>(e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a));
 for(let i=L.length-1;i>=0;i--){const l=L[i];if(l.e){const a=pg(l.a),b=pg(l.b);if(!a||!b||!hasE(a,b)){L.splice(i,1);ch=true}}}   // ağda silinmiş
 L.forEach(l=>{if(l.e)return;const a=ensureStPage(stById(l.a)),b=ensureStPage(stById(l.b));if(!hasE(a,b))S.edges.push([a,b,'alt',l.label||'','c']);l.e=1;ch=true});
 const n0=S.edges.length;S.edges=S.edges.filter(e=>{if(e[4]!=='c')return true;const sa=stByPage(e[0]),sb=stByPage(e[1]);if(!sa||!sb)return true;return L.some(l=>(l.a===sa.id&&l.b===sb.id)||(l.a===sb.id&&l.b===sa.id))});if(S.edges.length!==n0)ch=true;
 S.edges.forEach(e=>{const sa=stByPage(e[0]),sb=stByPage(e[1]);if(sa&&sb&&sa!==sb&&!L.some(l=>(l.a===sa.id&&l.b===sb.id)||(l.a===sb.id&&l.b===sa.id))){L.push({id:uid(),a:sa.id,b:sb.id,kind:'ip',e:1});e[4]='c';ch=true}});
 if(ch)save()}
window.syncNet=syncNet;
// ---------- iplikler: tek komut, silinebilir ----------
let thrSel=null;
drawThreads=function(){const root=$('#cork'),surf=root&&root.querySelector('.surface');if(!surf)return;surf.querySelector('svg.thr')?.remove();const ns='http://www.w3.org/2000/svg',svgT=document.createElementNS(ns,'svg');svgT.setAttribute('class','thr');svgT.setAttribute('width',surf.scrollWidth||3000);svgT.setAttribute('height',surf.scrollHeight||2000);
 const ctr=id=>{const p=surf.querySelector(`.pin[data-id="${id}"]`);return p?[p.offsetLeft+p.offsetWidth/2,p.offsetTop+14]:null};
 const mk=(t,at)=>{const e=document.createElementNS(ns,t);Object.entries(at).forEach(([k,v])=>e.setAttribute(k,v));return e};
 S_nl().forEach(l=>{const a=ctr(l.a),b=ctr(l.b);if(!a||!b)return;const mx=(a[0]+b[0])/2,my=Math.max(a[1],b[1])+Math.min(140,40+Math.abs(a[0]-b[0])*.25);const d=`M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}`;const sel=thrSel===l.id;
  const hit=mk('path',{d,class:'hit'});const vis=mk('path',{d,fill:'none',stroke:sel?'#FFB300':'#C0392B','stroke-width':sel?5:3.5,'stroke-linecap':'round'});vis.style.pointerEvents='none';
  const t=mk('title',{});t.textContent='İplik — tıklayın: seç / silme düğmesi · sağ tık: menü';hit.append(t);
  hit.onclick=e=>{e.stopPropagation();thrSel=thrSel===l.id?null:l.id;drawThreads()};
  hit.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();ctxMenu(e,[['İpliği sil',()=>delThread(l)],['Etiket ekle / değiştir…',async()=>{const v=await ask('İplik etiketi',{value:l.label||''});if(v!==null){l.label=v;const sa=stById(l.a),sb=stById(l.b);const ed=S.edges.find(x=>(x[0]===sa?.page&&x[1]===sb?.page)||(x[1]===sa?.page&&x[0]===sb?.page));if(ed)ed[3]=v;save();drawThreads()}}]])};
  svgT.append(vis,hit);
  const px=a[0]*.25+mx*.5+b[0]*.25,py=a[1]*.25+my*.5+b[1]*.25;
  if(l.label){const tx=mk('text',{x:px,y:py-8,'text-anchor':'middle','font-size':13,fill:'#7a1f14','font-weight':700});tx.textContent=l.label;tx.style.pointerEvents='none';svgT.append(tx)}
  if(sel){const g=mk('g',{class:'tdel'});g.append(mk('circle',{cx:px,cy:py,r:14,fill:'#C0392B',stroke:'#fff','stroke-width':2}),Object.assign(mk('text',{x:px,y:py+5,'text-anchor':'middle','font-size':16,fill:'#fff','font-weight':700}),{textContent:'✕'}));const tt=mk('title',{});tt.textContent='İpliği sil';g.append(tt);g.onclick=e=>{e.stopPropagation();delThread(l)};svgT.append(g)}});
 surf.prepend(svgT)};
function delThread(l){S.nlinks=S_nl().filter(x=>x!==l);thrSel=null;syncNet();save();drawThreads();toast('İplik silindi.')}
document.addEventListener('keydown',e=>{if(view.mode==='pano'&&thrSel&&(e.key==='Delete'||e.key==='Backspace')&&!e.target.isContentEditable&&!/INPUT|TEXTAREA/.test(e.target.tagName)){const l=S_nl().find(x=>x.id===thrSel);if(l){e.preventDefault();delThread(l)}}});
document.addEventListener('click',e=>{if(thrSel&&!e.target.closest('svg.thr')){thrSel=null;drawThreads()}},true);
{const dn=dropNote;dropNote=function(id){S.nlinks=S_nl().filter(l=>l.a!==id&&l.b!==id);dn(id);syncNet()}}
// pano araç çubuğu
{const r0=renderCork;const r=function(){syncNet();r0();const t=$('#cork .tools');if(!t)return;
  t.querySelectorAll('.x17').forEach(b=>{if(b.dataset.k==='alt'||b.dataset.k==='yan'||/^(Alt|Yan) not \+$/.test(b.textContent))b.remove()});
  if(!t.querySelector('.seg19'))t.prepend(SEG19('pano'));
  if(!t.querySelector('.x19')){const sp=t.querySelector('.sp');const add=(n,f,tip)=>{const b=btn(n,f,tip);b.classList.add('x19');t.insertBefore(b,sp);return b};
   add('🧵 İplik ata',()=>{thrMode=thrMode==='ip'?null:'ip';thrSrc=null;renderCork();if(thrMode)toast('İki notu sırayla tıklayın. Bitirince aynı düğmeye tekrar basın.')},'İki notu sırayla tıklayın: aralarına iplik gerilir. İpliği silmek için üzerine tıklayıp ✕ düğmesine basın.').classList.toggle('on',thrMode==='ip');
   add('＋ Bağlı not',()=>newLinkedNote('alt'),'Seçili (✔) nota iplikle bağlı yeni not');
   add('⇄ Başka bölüme gönder',()=>sendDialog(),'Seçili notu başka bölüme (belge, görev, harita…) gönder')}
  drawThreads();$('#cork').querySelectorAll('.pin').forEach(p=>{if(thrMode&&thrSrc===p.dataset.id)p.classList.add('src')})};
 renderCork=r;MODES.pano[1]=r}
// ağ (bağlantı haritası) araç çubuğu + kutu silme
{const r0=renderGraph;const r=function(){syncNet();r0();const t=$('#graph .tools');if(!t)return;if(!t.querySelector('.seg19'))t.prepend(SEG19('net'));
  if(!t.querySelector('.x19')){const sp=t.querySelector('.sp');const add=(n,f,tip)=>{const b=btn(n,f,tip);b.classList.add('x19');t.insertBefore(b,sp);return b};
   add('🗑 Seçili kutuları sil',()=>delGnodes(),'Seçili kartları çöp kutusuna atar (Delete tuşu da)');add('⇄ Başka bölüme gönder',()=>sendDialog())}};
 renderGraph=r;MODES.baglanti[1]=r}
function delGnodes(ids){ids=ids||[...gsel];if(!ids.length){toast('Önce bir kart seçin (Ctrl+tık ile çoklu).');return}
 ids.forEach(id=>{const p=byId(id);if(!p)return;p.deleted=true;p.updated=Date.now();S.edges=S.edges.filter(e=>e[0]!==id&&e[1]!==id);const s=stByPage(id);if(s){S_nl().splice(0,S_nl().length,...S_nl().filter(l=>l.a!==s.id&&l.b!==s.id));s.page=''}delete S.graph[id]});
 gsel=new Set();save();renderGraph();toast(ids.length+' kart silindi (Çöp kutusundan geri alınır).')}
document.addEventListener('keydown',e=>{if(view.mode==='baglanti'&&(e.key==='Delete')&&!e.target.isContentEditable&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&gsel.size){e.preventDefault();delGnodes()}});
document.addEventListener('contextmenu',e=>{const g=e.target.closest&&e.target.closest('#graph .gnode');if(!g)return;e.preventDefault();const id=g.dataset.id;if(!gsel.has(id)){gsel=new Set([id]);renderGraph()}
 ctxMenu(e,[['Notu aç',()=>openPage(id)],['Bu karta alt not ekle',()=>{gsel=new Set([id]);const b=[...$('#graph .tools').querySelectorAll('button')].find(x=>x.textContent==='Alt not +');b&&b.click()}],['Bağlantılarını kaldır',()=>{S.edges=S.edges.filter(x=>x[0]!==id&&x[1]!==id);save();renderGraph();toast('Bağlantılar kaldırıldı.')}],['Başka bölüme gönder…',()=>sendDialog()],null,['Kartı sil (çöp kutusuna)',()=>delGnodes([...gsel])]])},true);
// ---------- yan menü: Defterler kalkar ----------
{const b0=renderSide;renderSide=function(){b0();const s=$('#side');const kids=[...s.children];const i=kids.findIndex(k=>k.tagName==='H4'&&/DEFTERLER/.test(k.textContent));if(i>=0){let j=i;kids[j].remove();for(j=i+1;j<kids.length&&kids[j].tagName!=='H4';j++)kids[j].remove()}
  [...s.querySelectorAll('.item,.nav')].forEach(x=>{if(/^(Bağlantı haritası)$/.test(x.textContent.trim()))x.remove();if(x.textContent.trim()==='Mantar pano')x.textContent='Pano & Bağlantılar'})}}
{const o=MENUS['Oluştur'];if(o)MENUS['Oluştur']=()=>o().filter(x=>!x||x[0]!=='Defter').concat([null,['⇄ Başka bölüme gönder (senkron)…',()=>sendDialog()]])}
// ---------- bölümler arası not gönder / dinamik senkron ----------
const SYN=()=>S.sync||(S.sync=[]);
const SK={sticky:{name:'📌 Yapışkan not (Pano)',get:r=>{const s=stById(r.id);if(!s)return null;const f=plainFirst(s.text);return{t:f.title,b:f.rest}},set:(r,v)=>{const s=stById(r.id);if(s){s.text=v.t+(v.b?'\n'+v.b:'');putNote(s)}}},
 page:{name:'📄 Hızlı not / Belge',get:r=>{const p=byId(r.id);if(!p||p.deleted)return null;const d=document.createElement('div');d.innerHTML=p.html||'';return{t:p.title||'',b:p.synced?d.innerText.replace(/\n{2,}/g,'\n').trim():null}},set:(r,v)=>{const p=byId(r.id);if(!p)return;p.title=v.t;if(p.synced&&v.b!=null)p.html=(v.b?'<p>'+esc(v.b).replace(/\n/g,'<br>')+'</p>':'<p><br></p>');p.updated=Date.now()}},
 node:{name:'🧠 Zihin haritası düğümü',get:r=>{const m=S.maps.find(x=>x.id===r.map);const n=m&&m.nodes.find(x=>x.id===r.id);return n?{t:String(n.text).split('\n')[0],b:n.note||''}:null},set:(r,v)=>{const m=S.maps.find(x=>x.id===r.map);const n=m&&m.nodes.find(x=>x.id===r.id);if(n){n.text=v.t;n.note=v.b;M2.dimc&&(M2.dimc[n.id]=null)}}},
 task:{name:'☑ Görev',get:r=>{const t=S.tasks.find(x=>x.id===r.id);return t?{t:t.title,b:t.note||''}:null},set:(r,v)=>{const t=S.tasks.find(x=>x.id===r.id);if(t){t.title=v.t;t.note=v.b}}}};
const sval=(r)=>{const g=SK[r.k].get(r);return g};
function syncTick(){let ch=false;const act=document.activeElement;for(const g of SYN()){const vals=g.m.map(r=>sval(r));if(vals.some(v=>!v)){g.m=g.m.filter((r,i)=>vals[i]);if(g.m.length<2){g.dead=1}ch=true;continue}
  const js=vals.map(v=>JSON.stringify([v.t,v.b==null?undefined:v.b]));const base=g.last;let src=-1;for(let i=0;i<js.length;i++){if(js[i]!==base){const part=JSON.parse(js[i]);const bp=base?JSON.parse(base):null;if(!bp||part[0]!==bp[0]||(part[1]!==undefined&&part[1]!==bp[1])){src=i;break}}}
  if(src<0){if(!base){g.last=js[0];ch=true}continue}
  const v=vals[src];g.m.forEach((r,i)=>{if(i===src)return;const el_=act&&act.closest&&act.closest('.pin,#editor')&&act.isContentEditable?act:null;if(el_&&el_.closest&&r.k==='sticky'&&el_.closest(`.pin[data-id="${r.id}"]`))return;SK[r.k].set(r,v)});g.last=JSON.stringify([v.t,v.b==null?undefined:v.b]);ch=true;g.touched=1}
 S.sync=SYN().filter(g=>!g.dead);if(ch){save();if(!(act&&act.isContentEditable)){try{if(view.mode==='pano')renderCork();else if(view.mode==='harita'&&M2.views.length)M2.refreshAll();else if(view.mode==='baglanti')renderGraph();else if(view.mode==='ana')renderHome();else if(view.mode==='gorev'&&typeof renderTasks==='function')renderTasks()}catch(e){}}}}
setInterval(()=>{try{syncTick()}catch(e){console.warn('sync',e)}},2500);
function curSource(){const m=view.mode;if(m==='pano'){const id=pickedId();if(id)return{k:'sticky',id}}
 if(m==='harita'){const V=M2.views[0];if(V&&V.sel.size===1)return{k:'node',map:mapId,id:[...V.sel][0]}}
 if(m==='baglanti'&&gsel.size===1)return{k:'page',id:[...gsel][0]};
 const p=page();if(p&&['yazi','belge','tuval'].includes(m))return{k:'page',id:p.id};return null}
function sendDialog(){const src=curSource();if(!src){toast('Önce göndereceğiniz notu seçin: Pano\'da ✔ ile, haritada düğüme tıklayarak, ya da bir not/belge açın.');return}
 const sv=sval(src);if(!sv){toast('Kaynak bulunamadı.');return}
 kd(d=>{d.append(el('h3',{textContent:'Başka bölüme gönder'}),el('p',{style:'color:var(--muted);font-size:13px',textContent:'“'+sv.t+'” için hedef bölümü seçin.'}));
  const live=el('input',{type:'checkbox',checked:true,style:'width:auto'});const lab=el('label',{style:'display:flex;gap:8px;align-items:center;margin:8px 0'},live,'Dinamik senkron (biri değişince ötekiler de güncellensin)');
  const go=(k,mk)=>async()=>{const dst=await mk();if(!dst)return;closeKd();if(live.checked){let g=SYN().find(x=>x.m.some(r=>r.k===src.k&&r.id===src.id));if(!g){g={id:uid(),m:[src],last:JSON.stringify([sv.t,sv.b==null?undefined:sv.b])};SYN().push(g)}g.m.push(dst);g.last=JSON.stringify([sv.t,sv.b==null?undefined:sv.b])}save();toast('Gönderildi: '+SK[k].name+(live.checked?' (senkron açık)':''))};
  const txt=sv.b==null?(()=>{const p=byId(src.id);const dd=document.createElement('div');dd.innerHTML=p?p.html:'';return dd.innerText.trim()})():sv.b;
  const opts=[['sticky',()=>{const n=newNote({hidden:true});n.text=sv.t+(txt?'\n'+txt:'');putNote(n);return{k:'sticky',id:n.id}}],
   ['page',()=>{const p=addPage({nb:view.nb||S.notebooks[0].id,kind:'not',title:sv.t,html:'<p>'+esc(txt).replace(/\n/g,'<br>')+'</p>',synced:true});return{k:'page',id:p.id}}],
   ['task',()=>{const t={id:uid(),title:sv.t,status:'todo',due:'',note:txt};S.tasks.push(t);return{k:'task',id:t.id}}],
   ['node',async()=>new Promise(ok=>{closeKd();choose('Hangi harita?',[...S.maps.filter(x=>!x.del).map(m=>[m.title,()=>{norm(m);const root=m.nodes[0];const n=addNodeM(m,root,sv.t);n.note=txt;layoutM(m,{keep:true});ok({k:'node',map:m.id,id:n.id})}])]);})]];
  opts.forEach(([k,mk])=>{if(src.k===k&&k!=='page'&&k!=='sticky')return;d.append(el('div',{style:'margin:6px 0'},btn(SK[k].name,go(k,mk))))});
  d.append(lab,el('div',{className:'acts'},btn('Senkronu kaldır',()=>{SYN().forEach(g=>g.m=g.m.filter(r=>!(r.k===src.k&&r.id===src.id)));S.sync=SYN().filter(g=>g.m.length>1);save();toast('Bu not artık senkron değil.');closeKd()}),btn('Kapat',closeKd)))})}
window.sendDialog=sendDialog;
document.addEventListener('keydown',e=>{if(e.ctrlKey&&e.shiftKey&&(e.key==='G'||e.key==='g')&&view.mode!=='harita'){e.preventDefault();sendDialog()}});
