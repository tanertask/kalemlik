// ===== 1.7: zihin haritası+, bağlantı haritası, pano iplikleri, yapay zekâ diyagramı =====
document.head.append(el('style',{textContent:`
#cork svg.thr{position:absolute;left:0;top:0;pointer-events:none;z-index:6;overflow:visible}
#cork svg.thr path{pointer-events:stroke;cursor:pointer}
#cork .pin{z-index:1}#cork .pin.src{outline:3px dashed #E4527C;outline-offset:3px}
#cork .tools .on{background:var(--blue);color:var(--onacc)}
#mind .tools,#graph .tools,#cork .tools{flex-wrap:wrap}
#aibox{width:min(680px,94vw)}#aibox textarea{width:100%;height:200px}
`}));
const hueOf=i=>HUES[i%HUES.length];
// ---------- yerleşim ----------
function kidsOf(m,id){return m.nodes.filter(n=>n.parent===id)}
function layoutMap(m,kind){const root=m.nodes[0];if(!root)return;
 if(kind==='tree'){let row=0;const pos=(n,d)=>{const k=kidsOf(m,n.id);if(n.col||!k.length){n.x=140+d*270;n.y=100+row*74;row++;return n.y}const ys=k.map(c=>pos(c,d+1));n.x=140+d*270;n.y=(ys[0]+ys[ys.length-1])/2;return n.y};pos(root,0);
  const maxY=Math.max(...m.nodes.map(n=>n.y));if(maxY>1600){const f=1500/maxY;m.nodes.forEach(n=>n.y=60+n.y*f)}}
 else{const leaves=n=>{const k=kidsOf(m,n.id);return k.length?k.reduce((a,c)=>a+leaves(c),0):1};root.x=1300;root.y=850;
  const place=(n,a0,a1,d)=>{const k=kidsOf(m,n.id);let tot=k.reduce((a,c)=>a+leaves(c),0),a=a0;k.forEach(c=>{const w=(a1-a0)*leaves(c)/tot,mid=a+w/2,R=d*Math.max(230,Math.min(330,4800/ (leaves(root)+4)));c.x=root.x+Math.cos(mid)*R*1.25;c.y=root.y+Math.sin(mid)*R*.82;place(c,a,a+w,d+1);a+=w})};place(root,-Math.PI/2,Math.PI*1.5,1)}
 const xs=m.nodes.map(n=>n.x),ys=m.nodes.map(n=>n.y),dx=Math.min(0,80-Math.min(...xs)),dy=Math.min(0,60-Math.min(...ys));m.nodes.forEach(n=>{n.x=Math.round(n.x+dx);n.y=Math.round(n.y+dy)})}
// ---------- geri al / yinele ----------
const MH={};let _skip=false;
window.mapSnap=m=>{if(_skip)return;const h=MH[m.id]||(MH[m.id]={u:[],r:[]});const j=JSON.stringify({n:m.nodes,l:m.links||[]});if(h.u[h.u.length-1]===j)return;h.u.push(j);if(h.u.length>60)h.u.shift();h.r=[]};
window.mapUndo=(m,redo)=>{const h=MH[m.id];if(!h)return;let j;if(redo){j=h.r.pop();if(!j){toast('Yinelenecek işlem yok.');return}h.u.push(j)}else{if(h.u.length<2){toast('Geri alınacak işlem yok.');return}h.r.push(h.u.pop());j=h.u[h.u.length-1]}
 const o=JSON.parse(j);m.nodes=o.n;m.links=o.l;save();_skip=true;renderMind();_skip=false};
// ---------- girintili metinden / metne ----------
function parseOutline(t){const rows=String(t).split(/\r?\n/).map(l=>l.replace(/\t/g,'    ')).filter(l=>l.trim());const items=rows.map(l=>{const ind=l.match(/^\s*/)[0].length;const hd=l.match(/^\s*(#{1,6})\s+/);return{ind:hd?(hd[1].length-1)*2:ind,t:l.trim().replace(/^[#\-*•·+>\d.)]+\s*/,'').trim()}}).filter(x=>x.t);
 if(!items.length)return null;const out={t:items[0].t,c:[]};const st=[{ind:items[0].ind-1,n:out,root:true}];
 items.slice(1).forEach(it=>{const nd={t:it.t,c:[]};while(st.length>1&&st[st.length-1].ind>=it.ind)st.pop();st[st.length-1].n.c.push(nd);st.push({ind:it.ind,n:nd})});return out}
function treeToMap(tree,title,links){const m={id:uid(),title:title||tree.t,nodes:[],links:[]};const add=(t,parent,color)=>{const n={id:uid(),parent:parent?parent.id:null,x:0,y:0,text:t.t,color:color||HUES[0]};if(t.note)n.note=t.note;m.nodes.push(n);t.c.forEach((c,i)=>add(c,n,parent?color:hueOf(i+1)));return n};add(tree,null,HUES[0]);
 if(links)links.forEach(l=>{const a=m.nodes.find(n=>n.text===l.a),b=m.nodes.find(n=>n.text===l.b);if(a&&b&&a!==b)m.links.push({a:a.id,b:b.id,label:l.label||''})});
 layoutMap(m,'radial');S.maps.push(m);mapId=m.id;nodeSel=m.nodes[0].id;save();return m}
function mapToOutline(m){const w=(n,d)=>'  '.repeat(d)+'- '+n.text.replace(/\n/g,' ')+(n.note?' ('+n.note.replace(/\n/g,' ')+')':'')+'\n'+kidsOf(m,n.id).map(c=>w(c,d+1)).join('');return '# '+m.title+'\n\n'+w(m.nodes[0],0)}
function outlineDialog(){kd(d=>{d.append(el('h3',{textContent:'Girintili metinden zihin haritası'}),el('p',{style:'color:var(--muted);font-size:13px',textContent:'Her satır bir kutu olur; girinti (boşluk/Tab) alt dalı belirler. Madde işaretleri ve # başlıkları da çalışır. Karışık notlarınızı düzenleyip yapıştırın.'}));
 const ta=el('textarea',{rows:12,style:'width:100%',placeholder:'Proje\n  Planlama\n    Hedefler\n    Bütçe\n  Uygulama\n    Takvim'});d.append(ta,el('div',{className:'acts'},btn('Haritayı oluştur',()=>{const t=parseOutline(ta.value);if(!t){toast('Metin boş.');return}treeToMap(t);closeKd();renderMind()}),btn('Kapat',closeKd)))})}
// ---------- PNG dışa aktar ----------
function mapPng(m){const vis=new Set(m.nodes.map(n=>n.id));const hid=new Set();m.nodes.forEach(n=>{if(n.col)family(m,n.id).slice(1).forEach(i=>hid.add(i))});const ns=m.nodes.filter(n=>!hid.has(n.id));
 const x0=Math.min(...ns.map(n=>n.x))-170,y0=Math.min(...ns.map(n=>n.y))-60,x1=Math.max(...ns.map(n=>n.x))+170,y1=Math.max(...ns.map(n=>n.y))+60;const c=document.createElement('canvas');c.width=x1-x0;c.height=y1-y0;const x=c.getContext('2d');x.fillStyle=getComputedStyle(document.body).getPropertyValue('--paper')||'#fff';x.fillStyle='#ffffff';x.fillRect(0,0,c.width,c.height);
 ns.forEach(n=>{const p=m.nodes.find(z=>z.id===n.parent);if(!p||hid.has(p.id))return;x.strokeStyle=n.color;x.lineWidth=p.parent?3:5;x.beginPath();const mx=(p.x+n.x)/2;x.moveTo(p.x-x0,p.y-y0);x.bezierCurveTo(mx-x0,p.y-y0,mx-x0,n.y-y0,n.x-x0,n.y-y0);x.stroke()});
 (m.links||[]).forEach(l=>{const a=m.nodes.find(z=>z.id===l.a),b=m.nodes.find(z=>z.id===l.b);if(!a||!b||hid.has(a.id)||hid.has(b.id))return;x.setLineDash([8,6]);x.strokeStyle='#7a809a';x.lineWidth=2.5;x.beginPath();x.moveTo(a.x-x0,a.y-y0);x.quadraticCurveTo((a.x+b.x)/2-x0,(a.y+b.y)/2-60-y0,b.x-x0,b.y-y0);x.stroke();x.setLineDash([])});
 x.font='600 16px system-ui,Segoe UI,sans-serif';x.textAlign='center';x.textBaseline='middle';
 ns.forEach(n=>{const lines=String(n.text).split('\n'),w=Math.min(230,Math.max(90,Math.max(...lines.map(l=>x.measureText(l).width))+30)),h=lines.length*21+18;const isRoot=!n.parent;x.fillStyle=isRoot?n.color:'#fff';x.strokeStyle=n.color;x.lineWidth=3;const X=n.x-x0-w/2,Y=n.y-y0-h/2;x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,16):x.rect(X,Y,w,h);x.fill();x.stroke();x.fillStyle=isRoot?'#fff':'#222';lines.forEach((l,i)=>x.fillText(l.slice(0,34),n.x-x0,n.y-y0-(lines.length-1)*10.5+i*21))});
 a=el('a',{href:c.toDataURL('image/png'),download:m.title.replace(/[^\wığüşöçİĞÜŞÖÇ\- ]+/g,'')+'.png'});a.click()}
// ---------- yapay zekâ diyagramı ----------
const AI_SYS='Sen bir bilgi mimarısın. Kullanıcının karışık notlarını/konusunu net bir zihin haritası ağacına dönüştür. SADECE geçerli JSON döndür, açıklama ya da kod bloğu yazma. Şema: {"title":"Ana konu","children":[{"text":"Dal","note":"isteğe bağlı kısa açıklama","children":[...]}],"links":[{"a":"kutu metni","b":"başka kutu metni","label":"ilişki"}]}. Kurallar: Kullanıcının dilini kullan; 3-7 ana dal; en fazla 4 seviye; kutu metinleri en çok 6 kelime; yinelenenleri birleştir; çapraz ilişkileri (varsa) links içinde, metinleri birebir kullanarak ver.';
function aiDialog(){kd(d=>{d.id='kdlg';const b=el('div',{id:'aibox'});b.append(el('h3',{textContent:'Yapay zekâ ile diyagram'}),el('p',{style:'color:var(--muted);font-size:13px',innerHTML:'Karışık konuyu, not parçalarını ya da toplantı dökümünü yapıştırın; düzenli bir zihin haritasına dönüştürülür. Metin, <b>sadece bu düğmeye bastığınızda</b> Anthropic’e gönderilir. '+(window.aiHas?'':'<b>Önce Sistem → Yapay zekâ anahtarı…</b> ile API anahtarınızı girin.')}));
 const ta=el('textarea',{placeholder:'Konu / notlar…'}),pg=page();if(pg&&['yazi','belge'].includes(view.mode)){const sel=String(getSelection()).trim();ta.value=sel||plain(pg.html||'').slice(0,6000)}
 const st=el('p',{style:'color:var(--muted)'});b.append(ta,st,el('div',{className:'acts'},btn('Haritaya dönüştür',async()=>{if(!ta.value.trim()){toast('Metin yazın.');return}st.textContent='Yapay zekâ çalışıyor…';const r=await window.aiAsk(ta.value.slice(0,16000),AI_SYS);if(!r.ok){st.textContent=r.error||'Hata';return}
  let j;try{j=JSON.parse(r.text.replace(/^[^{]*/,'').replace(/[^}]*$/,''))}catch(e){st.textContent='Yanıt çözümlenemedi. Tekrar deneyin ya da “Girintili metinden harita”yı kullanın.';return}
  const conv=n=>({t:n.text||n.title||'?',note:n.note,c:(n.children||[]).map(conv)});const tree=conv({text:j.title,children:j.children});treeToMap(tree,j.title,j.links);closeKd();setMode('harita');toast('Diyagram hazır; düzenleyebilirsiniz.')}),btn('Girintili metin kullan',()=>{closeKd();outlineDialog()}),btn('Kapat',closeKd)));d.append(b)})}
window.aiDialog=aiDialog;window.outlineDialog=outlineDialog;
// ---------- zihin haritası araç çubuğu ----------
{const r0=renderMind;const r=function(){r0();const t=$('#mind .tools');if(!t||t.querySelector('.x17'))return;const m=curMap(),sel=()=>m.nodes.find(n=>n.id===nodeSel)||m.nodes[0];const add=(n,f,tip)=>{const b=btn(n,f,tip);b.classList.add('x17');t.append(b)};
  add('Yan dal',()=>{const n=sel();if(!n.parent){toast('Ana kutuya yan dal eklenemez; alt dal ekleyin.');return}const p=m.nodes.find(x=>x.id===n.parent);const c=addNode(m,p,'Yan fikir');save();renderMind()},'Seçili kutunun kardeşi');
  add('Çapraz bağ',async()=>{const a=sel();const opts=m.nodes.filter(x=>x!==a).map(x=>[x.text.slice(0,40),async()=>{const lb=await ask('Bağ etiketi (boş olabilir)',{value:''});(m.links=m.links||[]).push({a:a.id,b:x.id,label:lb||''});save();renderMind()}]);choose('“'+a.text.slice(0,24)+'” hangi kutuya bağlansın?',opts)},'İki kutu arasına kesikli ilişki çizgisi');
  add('Not/açıklama',async()=>{const n=sel();const v=await ask('Kutuya açıklama',{value:n.note||''});if(v!==null){n.note=v;save();renderMind()}});
  add('Sayfaya bağla',()=>{const n=sel();const l=S.pages.filter(p=>!p.deleted).map(p=>[(KIND_ICON?KIND_ICON[kindOf(p)]+' ':'')+titleOf(p),()=>{n.page=p.id;save();renderMind()}]);if(n.page)l.unshift(['✕ Bağlantıyı kaldır',()=>{delete n.page;save();renderMind()}]);l.unshift(['➕ Yeni Hızlı Not oluştur ve bağla',()=>{const q=addPage({nb:view.nb,kind:'not',title:n.text,html:'<p><br></p>'});n.page=q.id;save();renderMind()}]);choose('Kutuyu hangi sayfaya bağlayalım?',l)});
  add('Dalı daralt/aç',()=>{const n=sel();if(!kidsOf(m,n.id).length){toast('Alt dal yok.');return}n.col=!n.col;save();renderMind()},'Boşluk tuşu da çalışır');
  add('Kutu rengi',()=>{const i=document.createElement('input');i.type='color';i.value=sel().color;i.oninput=()=>{sel().color=i.value};i.onchange=()=>{save();renderMind()};i.click()});
  add('Otomatik yerleşim ▾',()=>choose('Yerleşim',[['Yıldız (merkezden dışa)',()=>{layoutMap(m,'radial');save();renderMind()}],['Soldan sağa ağaç',()=>{layoutMap(m,'tree');save();renderMind()}]]));
  add('↶',()=>mapUndo(m,false),'Geri al (Ctrl+Z)');add('↷',()=>mapUndo(m,true),'Yinele (Ctrl+Y)');
  add('✨ Yapay zekâ ile diyagram',aiDialog,'Karışık konuyu düzenli haritaya çevir');add('Girintili metinden',outlineDialog);
  add('Dışa aktar ▾',()=>choose('Dışa aktar',[['PNG resmi',()=>mapPng(m)],['Anahat metni (panoya kopyala)',()=>{navigator.clipboard?.writeText(mapToOutline(m));toast('Anahat kopyalandı.')}],['Yapışkan notlara (panoya) aktar',()=>mapToCork(m)],['Bağlantı haritasına (her kutu bir not)',()=>mapToLinks(m)]]))};
 renderMind=r;MODES.harita[1]=r}
// ---------- aktarım için ortak grafik ----------
function plainFirst(t){const l=String(t||'').split('\n').map(x=>x.replace(/^[☐☑◐]\s*/,'').trim()).filter(Boolean);return{title:(l[0]||'Not').slice(0,80),rest:l.slice(1).join('\n')}}
function bfsTree(ids,edges,rootId){const adj={};ids.forEach(i=>adj[i]=[]);edges.forEach(e=>{if(adj[e.a]&&adj[e.b]){adj[e.a].push([e.b,e.kind,e.label]);adj[e.b].push([e.a,e.kind,e.label])}});
 const par={[rootId]:null},order=[rootId],q=[rootId],cross=[];while(q.length){const u=q.shift();adj[u].forEach(([v,k,lb])=>{if(v in par){if(par[v]!==u&&par[u]!==v)cross.push({a:u,b:v,label:lb||''});return}par[v]=u;order.push(v);q.push(v)})}
 return{par,order,cross}}
function graphToMap(g,rootId,title){const tr=bfsTree(g.nodes.map(n=>n.id),g.edges,rootId);const m={id:uid(),title:title||g.nodes.find(n=>n.id===rootId).title,nodes:[],links:[]};const idm={};
 tr.order.forEach((id,i)=>{const g0=g.nodes.find(n=>n.id===id);const pid=tr.par[id];let parent=pid?idm[pid]:null;const e=pid&&g.edges.find(x=>(x.a===pid&&x.b===id)||(x.a===id&&x.b===pid));if(e&&e.kind==='yan'&&parent&&parent.parent)parent=m.nodes.find(n=>n.id===parent.parent);
  const n={id:uid(),parent:parent?parent.id:null,x:0,y:0,text:g0.title,color:HUES[0]};if(g0.rest)n.note=g0.rest;if(g0.page)n.page=g0.page;m.nodes.push(n);idm[id]=n});
 const top={};m.nodes.forEach(n=>{let c=n,k=0;while(c.parent&&c.parent!==m.nodes[0].id){c=m.nodes.find(x=>x.id===c.parent)}n.color=n.parent?hueOf(1+m.nodes.filter(x=>x.parent===m.nodes[0].id).indexOf(c)):HUES[0]});
 tr.cross.forEach(c=>{if(idm[c.a]&&idm[c.b])m.links.push({a:idm[c.a].id,b:idm[c.b].id,label:c.label})});layoutMap(m,'radial');S.maps.push(m);mapId=m.id;nodeSel=m.nodes[0].id;save();return m}
// ---------- pano iplikleri ----------
const S_nl=()=>{S.nlinks=S.nlinks||[];return S.nlinks};
let thrMode=null,thrSrc=null;
function stkGraph(ids){const L=S_nl();return{nodes:ids.map(id=>{const s=S.stickies.find(x=>x.id===id),f=plainFirst(s.text);return{id,title:f.title,rest:f.rest,page:s.page}}),edges:L.filter(l=>ids.includes(l.a)&&ids.includes(l.b)).map(l=>({a:l.a,b:l.b,kind:l.kind,label:l.label}))}}
function component(id){const L=S_nl(),seen=new Set([id]),q=[id];while(q.length){const u=q.shift();L.forEach(l=>{const v=l.a===u?l.b:l.b===u?l.a:null;if(v&&!seen.has(v)&&S.stickies.some(s=>s.id===v)){seen.add(v);q.push(v)}})}return[...seen]}
function pickedId(){const p=typeof picked!=='undefined'?[...picked]:[];return p[0]||null}
function drawThreads(){const root=$('#cork'),surf=root.querySelector('.surface');if(!surf)return;surf.querySelector('svg.thr')?.remove();const ns='http://www.w3.org/2000/svg',svgT=document.createElementNS(ns,'svg');svgT.setAttribute('class','thr');svgT.setAttribute('width',surf.scrollWidth||3000);svgT.setAttribute('height',surf.scrollHeight||2000);
 const ctr=id=>{const p=surf.querySelector(`.pin[data-id="${id}"]`);return p?[p.offsetLeft+p.offsetWidth/2,p.offsetTop+14]:null};
 S_nl().forEach(l=>{const a=ctr(l.a),b=ctr(l.b);if(!a||!b)return;const q=document.createElementNS(ns,'path'),mx=(a[0]+b[0])/2,my=Math.max(a[1],b[1])+Math.min(140,40+Math.abs(a[0]-b[0])*.25);q.setAttribute('d',`M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}`);q.setAttribute('fill','none');q.setAttribute('stroke',l.kind==='yan'?'#2F9E6E':'#C0392B');q.setAttribute('stroke-width',3.5);q.setAttribute('stroke-linecap','round');if(l.kind==='yan')q.setAttribute('stroke-dasharray','2 7');
  const t=document.createElementNS(ns,'title');t.textContent=(l.kind==='yan'?'Yan bağ':'Alt dal')+' — silmek için çift tıklayın';q.append(t);q.ondblclick=()=>{if(confirm('İplik silinsin mi?')){S.nlinks=S_nl().filter(x=>x!==l);save();drawThreads()}};svgT.append(q);
  if(l.kind!=='yan'){const ang=Math.atan2(b[1]-a[1],b[0]-a[0]),px=a[0]*.25+mx*.5+b[0]*.25,py=a[1]*.25+my*.5+b[1]*.25,ar=document.createElementNS(ns,'path');ar.setAttribute('d',`M${px+Math.cos(ang)*10} ${py+Math.sin(ang)*10}L${px-Math.cos(ang-.5)*11} ${py-Math.sin(ang-.5)*11}L${px-Math.cos(ang+.5)*11} ${py-Math.sin(ang+.5)*11}Z`);ar.setAttribute('fill','#C0392B');ar.style.pointerEvents='none';svgT.append(ar)}});
 surf.prepend(svgT)}
function newLinkedNote(kind){const src=pickedId();if(!src){toast('Önce bir notu ✔ düğmesiyle seçin.');return}const s=S.stickies.find(x=>x.id===src);const x=newNote({hidden:true});x.bx=(s.bx||60)+(kind==='yan'?340:60);x.by=(s.by||60)+(kind==='yan'?0:300);putNote(x);S_nl().push({a:src,b:x.id,kind});save();renderCork()}
function corkExport(kind){const src=pickedId();if(!src){toast('Aktarılacak grubun bir notunu ✔ ile seçin.');return}const ids=component(src);if(ids.length<2){toast('Bu not başka bir notla iplikle bağlı değil.');return}const g=stkGraph(ids);
 if(kind==='mind'){const m=graphToMap(g,src);setMode('harita');toast('Zihin haritası oluşturuldu ('+m.nodes.length+' kutu).')}
 else{const idm=linkPages(g);toast('Bağlantı haritasına aktarıldı ('+g.nodes.length+' not).');setMode('baglanti')}}
function linkPages(g,src){const map={};g.nodes.forEach(n=>{let p=n.page&&byId(n.page);if(!p){p=addPage({nb:view.nb,kind:'not',title:n.title,html:'<p>'+esc(n.title)+'</p>'+(n.rest?'<p>'+esc(n.rest).replace(/\n/g,'<br>')+'</p>':'')});n.page=p.id;const s=S.stickies&&S.stickies.find(x=>x.id===n.id);if(s)s.page=p.id}map[n.id]=n.page});
 g.edges.forEach(e=>{const a=map[e.a],b=map[e.b];if(a&&b&&!S.edges.some(x=>x[0]===a&&x[1]===b))S.edges.push([a,b,e.kind||'alt',e.label||''])});
 const ids=g.nodes.map(n=>map[n.id]);const cx=520,cy=330;ids.forEach((id,i)=>{if(!S.graph[id]){const t=i/ids.length*Math.PI*2;S.graph[id]=[Math.round(cx+Math.cos(t)*240),Math.round(cy+Math.sin(t)*160)]}});save();return map}
function mapToCork(m){const idm={};const nodes=m.nodes.filter(n=>true);nodes.forEach((n,i)=>{const x=newNote({hidden:true});x.text=n.text+(n.note?'\n'+n.note:'');x.bx=60+(n.x/2600)*1400;x.by=60+(n.y/1700)*900;if(n.color)x.color=n.color;putNote(x);idm[n.id]=x.id});
 nodes.forEach(n=>{if(n.parent&&idm[n.parent])S_nl().push({a:idm[n.parent],b:idm[n.id],kind:'alt'})});(m.links||[]).forEach(l=>{if(idm[l.a]&&idm[l.b])S_nl().push({a:idm[l.a],b:idm[l.b],kind:'yan',label:l.label})});save();setMode('pano');toast('Harita yapışkan notlara aktarıldı.')}
function mapToLinks(m){const g={nodes:m.nodes.map(n=>({id:n.id,title:n.text.split('\n')[0].slice(0,80),rest:n.note||'',page:n.page})),edges:m.nodes.filter(n=>n.parent).map(n=>({a:n.parent,b:n.id,kind:'alt'})).concat((m.links||[]).map(l=>({a:l.a,b:l.b,kind:'yan',label:l.label})))};const map=linkPages(g);m.nodes.forEach(n=>{if(map[n.id])n.page=map[n.id]});save();setMode('baglanti');toast('Her kutu bir nota dönüştü ve bağlandı.')}
{const r0=renderCork;const r=function(){r0();const t=$('#cork .tools');if(!t)return;if(!t.querySelector('.x17')){const add=(n,f,tip,key)=>{const b=btn(n,f,tip);b.classList.add('x17');if(key)b.dataset.k=key;t.insertBefore(b,t.querySelector('.sp'));return b};
  const mode=k=>{thrMode=thrMode===k?null:k;thrSrc=null;r()};
  add('🧵 Alt dal ipliği',()=>mode('alt'),'İki notu sırayla tıklayın: ilki ana, ikincisi alt not','alt').classList.toggle('on',thrMode==='alt');
  add('🧵 Yan dal ipliği',()=>mode('yan'),'İki notu sırayla tıklayın: yan (eş düzey) bağ','yan').classList.toggle('on',thrMode==='yan');
  add('Alt not +',()=>newLinkedNote('alt'),'Seçili nota bağlı yeni alt not');add('Yan not +',()=>newLinkedNote('yan'),'Seçili nota bağlı yeni yan not');
  add('Grubu zihin haritasına →',()=>corkExport('mind'),'Seçili notun bağlı olduğu tüm grup');add('Grubu bağlantı haritasına →',()=>corkExport('link'))}
  drawThreads();
  $('#cork').querySelectorAll('.pin').forEach(p=>{if(thrMode&&thrSrc===p.dataset.id)p.classList.add('src')})};
 renderCork=r;MODES.pano[1]=r}
document.addEventListener('click',e=>{if(!thrMode)return;const p=e.target.closest&&e.target.closest('#cork .pin');if(!p)return;e.preventDefault();e.stopPropagation();const id=p.dataset.id;
 if(!thrSrc){thrSrc=id;p.classList.add('src');toast('Şimdi ikinci notu tıklayın.');return}if(thrSrc===id){thrSrc=null;p.classList.remove('src');return}
 const L=S_nl();if(!L.some(l=>(l.a===thrSrc&&l.b===id)||(l.a===id&&l.b===thrSrc))){L.push({a:thrSrc,b:id,kind:thrMode});save()}thrSrc=null;drawThreads();$('#cork').querySelectorAll('.pin.src').forEach(x=>x.classList.remove('src'));toast('İplik bağlandı. Bitirince aynı düğmeye tekrar basın.')},true);
document.addEventListener('pointermove',e=>{if(e.buttons&&e.target.closest&&e.target.closest('#cork .pin'))requestAnimationFrame(drawThreads)},true);
// silinen notun iplikleri
{const dn=window.dropNote;}
// ---------- bağlantı haritası araçları ----------
{const r0=renderGraph;const r=function(){r0();const t=$('#graph .tools');if(!t||t.querySelector('.x17'))return;const add=(n,f,tip)=>{const b=btn(n,f,tip);b.classList.add('x17');t.insertBefore(b,t.querySelector('.sp'));return b};
  const one=()=>{const l=[...gsel];if(l.length!==1){toast('Ctrl ile tek bir kart seçin.');return null}return l[0]};
  const sub=kind=>{const id=one();if(!id)return;const p=byId(id),q=addPage({nb:p.nb||view.nb,kind:'not',title:'Yeni not',html:'<p><br></p>'});const [x,y]=S.graph[id]||[500,300];S.graph[q.id]=[Math.round(x+(kind==='yan'?280:60)),Math.round(y+(kind==='yan'?0:150))];S.edges.push([id,q.id,kind,'']);save();gsel=new Set([q.id]);renderGraph();toast('Yeni not eklendi; çift tıklayıp yazabilirsiniz.')};
  add('Alt not +',()=>sub('alt'),'Seçili karta bağlı yeni alt not');add('Yan not +',()=>sub('yan'),'Seçili karta bağlı yeni yan not (kesikli)');
  add('Bağ türü / etiketi',async()=>{const l=[...gsel];if(l.length!==2){toast('Ctrl ile iki kart seçin.');return}const e=S.edges.find(x=>(x[0]===l[0]&&x[1]===l[1])||(x[0]===l[1]&&x[1]===l[0]));if(!e){toast('Önce “İki kartı bağla” ile bağlayın.');return}const lb=await ask('Bağ etiketi',{value:e[3]||''});if(lb===null)return;e[3]=lb;choose('Bağ türü',[['Alt dal (ok)',()=>{e[2]='alt';save();renderGraph()}],['Yan dal (kesikli)',()=>{e[2]='yan';save();renderGraph()}],['Düz çizgi',()=>{e[2]='';save();renderGraph()}]])});
  add('Seçilenleri zihin haritasına →',()=>{const ids=[...gsel];if(ids.length<2){toast('Ctrl ile en az iki kart seçin.');return}const pages=ids.map(byId).filter(Boolean);const E=edgeList().filter(e=>ids.includes(e[0])&&ids.includes(e[1]));const g={nodes:pages.map(p=>({id:p.id,title:titleOf(p),rest:'',page:p.id})),edges:E.map(e=>({a:e[0],b:e[1],kind:e[2]||'',label:e[3]||''}))};
   const root=ids[0];const tr=bfsTree(ids,g.edges,root);const reach=new Set(tr.order);const miss=ids.filter(i=>!reach.has(i));if(miss.length)miss.forEach(i=>g.edges.push({a:root,b:i,kind:'alt'}));const m=graphToMap(g,root);setMode('harita');toast('Zihin haritası oluşturuldu. İlk seçilen kart kök oldu.')});
  add('Zihin haritasından getir',()=>choose('Hangi harita?',S.maps.map(m=>[m.title,()=>{mapToLinks(m)}])),'Haritadaki her kutu bir not olur');
  add('✨ Yapay zekâ ile diyagram',aiDialog)};
 renderGraph=r;MODES.baglanti[1]=r}
{const o=MENUS['Oluştur'];MENUS['Oluştur']=()=>[...o(),['Yapay zekâ ile diyagram…',aiDialog],['Girintili metinden zihin haritası…',outlineDialog]]}
