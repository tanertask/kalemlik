// ===== 1.8 Zihin haritası motoru: veri, yerleşim, tuval, seçim, komutlar =====
const M2={cmds:[],views:[],AV:null,clip:null,dimc:{},ver:1,viewHooks:[]};
const ic=n=>{try{return svg(n)||''}catch(e){return''}};
const TYPES2={normal:['Normal düğüm','','rounded'],ana:['Ana düğüm','◉','rounded'],alt:['Alt düğüm','','rounded'],baslik:['Başlık düğümü','🔖','rect'],aciklama:['Açıklama düğümü','ℹ️','note'],gorev:['Görev düğümü','☑️','rounded'],resim:['Resim düğümü','🖼','rounded'],dosya:['Dosya düğümü','📎','rounded'],link:['İnternet bağlantısı','🔗','rounded'],alinti:['Alıntı düğümü','❝','quote'],karar:['Karar düğümü','◆','diamond'],harita:['Harita bağlantısı','🗺','rounded'],not:['Not düğümü','📝','note']};
const SHAPES={rounded:'Yuvarlak köşe',rect:'Dikdörtgen',pill:'Hap',oval:'Oval',diamond:'Elmas (karar)',para:'Paralelkenar (veri)',note:'Not kağıdı',quote:'Alıntı'};
const PRIO=[['','—'],['1','Düşük'],['2','Orta'],['3','Yüksek'],['4','Acil']],PCOL=['','#5C9EE8','#E8A100','#E8590C','#D6336C'];
const STAT=[['','—'],['bek','Bekliyor'],['dev','Devam ediyor'],['tam','Tamamlandı'],['ipt','İptal edildi']];
const KINDS=[['radial','Radyal harita'],['tree-h','Ağaç (yatay)'],['tree-v','Ağaç (dikey)'],['concept','Kavram haritası'],['flow','Akış şeması'],['org','Organizasyon şeması'],['project','Proje haritası'],['free','Serbest tuval'],['timeline','Zaman çizelgesi']];
const THEMES2=[['Varsayılan','',['#5468E7','#E8590C','#2F9E6E','#B23AA8','#C99700','#1C7ED6'],''],['Pastel','p',['#99CDD8','#F3C3B2','#CFD6C4','#E8C07D','#A99BC9','#7FB59A'],'#FDF6EC'],['Gece','n',['#7C93FF','#FF8A5C','#4ADE9A','#E27CF0','#F5C542','#5CC8FF'],'#161A2B'],['Adaçayı','a',['#657166','#8FA58A','#B9C7A8','#C9A96E','#7C8F9C','#A5806A'],'#F1EFE4'],['Canlı','c',['#E4527C','#FF922B','#20C997','#845EF7','#FCC419','#339AF0'],'#FFFFFF'],['Mono','m',['#222','#555','#777','#999','#444','#666'],'#F4F4F4'],['Okyanus','o',['#0B7285','#1098AD','#3BC9DB','#364FC7','#5F3DC4','#0CA678'],'#EAF6F8'],['Gün batımı','g',['#D9480F','#F76707','#E64980','#AE3EC9','#F59F00','#C2255C'],'#FFF4E6']];
const NSTY=[['Birincil',{bg:'',fc:'',bw:3,br:18,sh:0}],['Dolgulu',{bg:'@c',fc:'#fff',bw:0,br:18,sh:1}],['Minimal çizgi',{bg:'transparent',fc:'',bw:0,br:0,sh:0,ul:1}],['Gölgeli kart',{bg:'',fc:'',bw:0,br:10,sh:3}],['Etiket',{bg:'@c',fc:'#fff',bw:0,br:30,sh:0,fs:12}],['Kalın çerçeve',{bg:'',fc:'',bw:6,br:6,sh:0}],['Sarı not',{bg:'#FFF3B0',fc:'#222',bw:0,br:4,sh:2}],['Vurgu',{bg:'#FFE066',fc:'#222',bw:0,br:12,sh:0}]];
const dnow=()=>Date.now();
function norm(m){if(!m)return m;m.kind=m.kind||'radial';if(!m.layers)m.layers=[{id:'L0',name:'Katman 1',vis:true,lock:false}];m.edge=m.edge||'curve';m.gapN=m.gapN||28;m.gapB=m.gapB||90;m.theme=m.theme||'';m.links=m.links||[];m.upd=m.upd||dnow();m.vers=m.vers||[];
 m.links.forEach(l=>{l.id=l.id||uid();l.dir=l.dir||'none';l.style=l.style||'dash'});
 m.nodes.forEach((n,i)=>{if(!n.type)n.type=i===0?'ana':n.url?'link':'normal';n.layer=n.layer||m.layers[0].id});return m}
function nodeOf(m,id){return m.nodes.find(n=>n.id===id)}
function dimOf(n){const e=M2.dimc[n.id];if(e&&e[0])return e;const L=String(n.text||'').split('\n');return[Math.min(240,Math.max(90,Math.max(...L.map(l=>l.length))*8+44)),34+L.length*20+(n.img?100:0)+(n.note||n.desc?18:0)]}
function descOf(m,id){const out=[],q=[id];while(q.length){const u=q.shift();m.nodes.forEach(n=>{if(n.parent===u){out.push(n.id);q.push(n.id)}})}return out}
function hiddenSet(m){const H=new Set();const lay={};m.layers.forEach(l=>lay[l.id]=l);m.nodes.forEach(n=>{const l=lay[n.layer];if(n.hidden||(l&&!l.vis)){H.add(n.id);descOf(m,n.id).forEach(i=>H.add(i))}if(n.col)descOf(m,n.id).forEach(i=>H.add(i))});return H}
// ---------- yerleşim ----------
function layoutM(m,opt={}){const root=m.nodes[0];if(!root)return;const kind=opt.kind||m.kind,keep=opt.keep!==false,gN=m.gapN||28,gB=m.gapB||90;
 if(kind==='free'&&!opt.force)return;
 const old={};m.nodes.forEach(n=>old[n.id]=[n.x,n.y]);const ch=id=>m.nodes.filter(n=>n.parent===id);
 if(kind==='radial'||kind==='concept'||kind==='free'){const leaves={};const lv=n=>{const k=ch(n.id);return leaves[n.id]=k.length?k.reduce((a,c)=>a+lv(c),0):1};lv(root);const cnt=[];const dp=(n,d)=>{cnt[d]=(cnt[d]||0)+leaves[n.id]*0+1;ch(n.id).forEach(c=>dp(c,d+1))};dp(root,0);
  root.x=1300;root.y=900;const R=d=>Math.max(190+gB*.4+(d-1)*(gB+150),(cnt[d]||1)*(120+gN)/6.2);
  const pl=(n,a0,a1,d)=>{let a=a0;ch(n.id).forEach(c=>{const w=(a1-a0)*leaves[c.id]/leaves[n.id],mid=a+w/2,r=R(d);c.x=Math.round(root.x+Math.cos(mid)*r*1.25);c.y=Math.round(root.y+Math.sin(mid)*r*.85);pl(c,a,a+w,d+1);a+=w})};pl(root,-Math.PI/2,Math.PI*1.5,1)}
 else if(kind==='timeline'){const dated=m.nodes.filter(n=>n.start&&Date.parse(n.start));const und=m.nodes.filter(n=>!(n.start&&Date.parse(n.start)));
  const t0=dated.length?Math.min(...dated.map(n=>Date.parse(n.start))):dnow(),ppd=m.ppd||14;const lanes=[];dated.sort((a,b)=>Date.parse(a.start)-Date.parse(b.start)).forEach(n=>{const w=dimOf(n)[0],x=260+Math.round((Date.parse(n.start)-t0)/864e5*ppd);let l=0;while(lanes[l]!==undefined&&lanes[l]>x-12)l++;lanes[l]=x+w;n.x=x+w/2;n.y=100+l*(dimOf(n)[1]+gN)});
  und.forEach((n,i)=>{n.x=110;n.y=100+i*(dimOf(n)[1]+gN)});m.t0=t0}
 else{const dir=(kind==='tree-v'||kind==='org'||kind==='flow')?'v':'h';const sz=n=>{const[w,h]=dimOf(n);return dir==='h'?[w,h]:[h,w]};const br={},depth={},lm=[];
  const calc=n=>{const k=ch(n.id),own=sz(n)[1]+gN;let s=0;k.forEach(c=>s+=calc(c));return br[n.id]=Math.max(own,s)};calc(root);
  const mk=(n,d)=>{depth[n.id]=d;lm[d]=Math.max(lm[d]||0,sz(n)[0]);ch(n.id).forEach(c=>mk(c,d+1))};mk(root,0);const off=[0];for(let d=1;d<lm.length;d++)off[d]=off[d-1]+lm[d-1]/2+gB+lm[d]/2;
  const place=(n,c0)=>{const k=ch(n.id);let cc;if(!k.length)cc=c0+br[n.id]/2;else{let c=c0;const cs=k.map(x=>{const r=place(x,c);c+=br[x.id];return r});cc=(cs[0]+cs[cs.length-1])/2}const mn=60+lm[0]/2+off[depth[n.id]];if(dir==='h'){n.x=Math.round(mn);n.y=Math.round(cc)}else{n.x=Math.round(cc);n.y=Math.round(mn)};return cc};place(root,60)}
 const placed=m.nodes.filter(n=>n===root||n.parent||kind==='timeline');if(placed.length){const dx=Math.min(0,90-Math.min(...placed.map(n=>n.x))),dy=Math.min(0,70-Math.min(...placed.map(n=>n.y)));placed.forEach(n=>{n.x+=dx;n.y+=dy;old[n.id]&&0})}
 if(keep){const q=[root.id];while(q.length){const u=q.shift();ch(u).forEach(c=>{if(c.man&&old[c.id]){const dx=old[c.id][0]-c.x,dy=old[c.id][1]-c.y;c.x+=dx;c.y+=dy;descOf(m,c.id).forEach(i=>{const d=nodeOf(m,i);if(!d.man){d.x+=dx;d.y+=dy}})}q.push(c.id)})}}
 else m.nodes.forEach(n=>delete n.man)}
// ---------- komut kayıt defteri ----------
function cmd(id,name,key,fn,o={}){const i=M2.cmds.findIndex(c=>c.id===id);const c=Object.assign({id,name,key,fn},o);if(i>=0)M2.cmds[i]=c;else M2.cmds.push(c)}
const keyOf=e=>{let k=e.key;if(k===' ')k='Space';if(k.length===1)k=k.toUpperCase();return(e.ctrlKey||e.metaKey?'Ctrl+':'')+(e.altKey?'Alt+':'')+(e.shiftKey&&k.length>1||e.shiftKey&&/^[A-Z]$/.test(k)?'Shift+':'')+k};
function keyFor(c){return(S.ui.m2.keys&&S.ui.m2.keys[c.id])??c.key}
function ctxMenu(e,items){document.querySelectorAll('.m2ctx').forEach(x=>x.remove());const d=el('div',{className:'m2ctx'});items.forEach(it=>{if(!it){d.append(el('hr'));return}const[t,f,o]=it;const b=el('button',{textContent:t,disabled:o&&o.off,onclick:()=>{d.remove();f()}});if(o&&o.key)b.append(el('small',{textContent:o.key}));d.append(b)});document.body.append(d);d.style.left=Math.min(e.clientX,innerWidth-d.offsetWidth-8)+'px';d.style.top=Math.min(e.clientY,innerHeight-d.offsetHeight-8)+'px';const off=ev=>{if(!d.contains(ev.target)){d.remove();document.removeEventListener('pointerdown',off,true)}};setTimeout(()=>document.addEventListener('pointerdown',off,true),0)}
M2.ctxMenu=ctxMenu;
// ---------- görünüm fabrikası ----------
const NS='http://www.w3.org/2000/svg';
function mkView(getId){const V={vp:{x:80,y:60,k:1},sel:new Set(),selLink:null,tool:'select',mode:'map',pres:null};V.getId=getId;
 V.m=()=>norm(S.maps.find(x=>x.id===getId())||S.maps[0]);
 const root=el('div',{className:'m2v',tabIndex:0}),world=el('div',{className:'w'}),svgE=document.createElementNS(NS,'svg'),grps=el('div'),nl=el('div'),band=el('div',{className:'band',hidden:true}),mini=el('canvas',{className:'mini',width:170,height:110}),overlay=el('div',{className:'ovl'});
 svgE.setAttribute('class','ed');svgE.setAttribute('width',1);svgE.setAttribute('height',1);world.append(grps,svgE,nl);root.append(world,band,mini,overlay);V.el=root;V.world=world;V.overlay=overlay;
 const tf=()=>{world.style.transform=`translate(${V.vp.x}px,${V.vp.y}px) scale(${V.vp.k})`;const g=V.m().grid;root.style.backgroundSize=g?`${24*V.vp.k}px ${24*V.vp.k}px`:'';root.style.backgroundPosition=`${V.vp.x}px ${V.vp.y}px`;root.classList.toggle('grid',!!g)};
 const w2s=(x,y)=>[x*V.vp.k+V.vp.x,y*V.vp.k+V.vp.y];
 const s2w=e=>{const r=root.getBoundingClientRect();return[(e.clientX-r.left-V.vp.x)/V.vp.k,(e.clientY-r.top-V.vp.y)/V.vp.k]};
 V.s2w=s2w;
 // ---- düğüm elemanı ----
 const stT=n=>n.st==='tam'?'✔ ':'';
 function taskPct(m,n){const k=m.nodes.filter(c=>c.parent===n.id&&c.type==='gorev');if(n.type==='gorev'&&k.length&&n.pct==null)return Math.round(k.reduce((a,c)=>a+(c.st==='tam'?100:(c.pct||0)),0)/k.length);return n.pct||(n.st==='tam'?100:0)}
 function nodeEl(m,n,H){const t=TYPES2[n.type]||TYPES2.normal,shape=n.shape||t[2],isRoot=n===m.nodes[0];const d=el('div',{className:'n2 t-'+n.type+' sh-'+shape+(V.sel.has(n.id)?' sel':'')+(isRoot?' root':'')+(n.locked?' lk':'')+(n.st?' st-'+n.st:'')+(n.ul?' ul':'')});
  d.dataset.id=n.id;const col=n.color||HUES[0];let fill=n.bg;if(fill==='@c')fill=col;if(isRoot&&!n.bg)fill=col;if(fill==null||fill==='')fill='';
  const fs=n.fs||[13,15,18,22,28][(n.size||2)-1+0]||15;d.style.cssText=`left:${n.x}px;top:${n.y}px;--nc:${col};--nf:${fill||'var(--paper)'};--nt:${n.fc||(isRoot&&!n.bg?'#fff':fill&&fill!=='transparent'?'':'')||'var(--ink)'};--nw:${n.bw==null?3:n.bw}px;--nr:${shape==='pill'?30:shape==='oval'?'50%':(n.br==null?18:n.br)}px;font-size:${fs}px;${n.w?'width:'+n.w+'px;max-width:none;':''}${n.h?'min-height:'+n.h+'px;':''}${n.ff?'font-family:'+n.ff+';':''}${n.sh?'--ns:'+['none','0 2px 8px #0003','0 6px 18px #0004','0 12px 30px #0005'][n.sh]+';':''}`;
  if(V.sel.has(n.id)&&V.sel.size===1&&!n.locked&&!V.pres){const hd=el('div',{className:'rsz',title:'Boyutu değiştir (çift tık: otomatik boyut)',ondblclick:e=>{e.stopPropagation();delete n.w;delete n.h;M2.commit(V)},onpointerdown:e=>{e.stopPropagation();e.preventDefault();hd.setPointerCapture(e.pointerId);const x0=e.clientX,y0=e.clientY,r=d.getBoundingClientRect(),w0=r.width/V.vp.k,h0=r.height/V.vp.k;hd.onpointermove=v=>{n.w=Math.max(60,Math.round(w0+(v.clientX-x0)/V.vp.k*2));n.h=Math.max(30,Math.round(h0+(v.clientY-y0)/V.vp.k*2));d.style.width=n.w+'px';d.style.maxWidth='none';d.style.minHeight=n.h+'px';V.edges()};hd.onpointerup=()=>{hd.onpointermove=null;M2.dimc[n.id]=null;M2.commit(V)}}});d.append(hd)}
  if(n.img)d.append(el('img',{src:n.img,alt:''}));
  const top=el('div',{className:'tp'});const icon=n.icon||t[1];if(icon&&!(n.type==='normal'||n.type==='alt'))top.append(el('span',{className:'ic',textContent:icon}));else if(n.icon)top.append(el('span',{className:'ic',textContent:n.icon}));
  top.append(el('span',{className:'tt',textContent:n.text||''}));if(n.prio)top.append(el('i',{className:'pr',title:'Öncelik: '+PRIO[+n.prio][1],style:'background:'+PCOL[+n.prio]}));d.append(top);
  const lk=(n.att||[]).find(a=>a.t==='link');if(n.pimg&&S.ui.look.prev!==false)d.append(el('img',{src:n.pimg,className:'pv',alt:''}));else if(lk&&lk.img&&n.type==='link')d.append(el('img',{src:lk.img,className:'pv',alt:''}));
  if(n.url)d.append(el('a',{className:'nurl',href:n.url,textContent:hostOf(n.url),title:n.url,onpointerdown:e=>e.stopPropagation(),onclick:e=>{e.preventDefault();e.stopPropagation();openUrl(n.url)}}));
  if(n.note)d.append(el('small',{className:'nnote',textContent:n.note}));
  if(n.desc&&n.type==='aciklama')d.append(el('small',{className:'nnote',textContent:n.desc}));
  const meta=[];if(n.start||n.end)meta.push('📅 '+[n.start,n.end].filter(Boolean).map(x=>x.slice(5).split('-').reverse().join('.')).join('→'));if(n.st&&n.st!=='tam')meta.push(STAT.find(s=>s[0]===n.st)[1]);if(n.tags)meta.push('#'+String(n.tags).split(/[,\s]+/).filter(Boolean).join(' #'));
  if(meta.length)d.append(el('small',{className:'mt',textContent:meta.join(' · ')}));
  if(n.type==='gorev'||n.pct){const p=taskPct(m,n);d.append(el('div',{className:'pb'},el('i',{style:'width:'+p+'%'})))}
  const A=n.att||[];if(A.length||n.page||n.type==='harita'){const bd=el('div',{className:'bd'});const cnt={};A.forEach(a=>cnt[a.t]=(cnt[a.t]||0)+1);const B={link:'🔗',quote:'❝',file:'📎',img:'🖼',draw:'✏️',table:'▦',audio:'🎤',todo:'☑',text:'📄',review:'★'};
   Object.entries(cnt).forEach(([k,v])=>{let x=B[k]+(v>1?v:'');if(k==='todo'){const it=A.filter(a=>a.t==='todo').flatMap(a=>a.items||[]);x='☑ '+it.filter(i=>i.d).length+'/'+it.length}const b=el('span',{className:'bg',textContent:x,title:'Ekleri aç',onpointerdown:e=>e.stopPropagation(),onclick:e=>{e.stopPropagation();M2.openContent(V,n.id)}});if(k==='quote'&&A.some(a=>a.t==='quote'&&a.broken))b.classList.add('bad');bd.append(b)});
   if(n.page&&byId(n.page))bd.append(el('span',{className:'bg',textContent:'📄',title:titleOf(byId(n.page)),onpointerdown:e=>e.stopPropagation(),onclick:e=>{e.stopPropagation();setMode('yazi');openPage(n.page)}}));
   if(n.type==='harita'&&n.target)bd.append(el('span',{className:'bg',textContent:'→ haritayı aç',onpointerdown:e=>e.stopPropagation(),onclick:e=>{e.stopPropagation();M2.openMap(n.target)}}));d.append(bd)}
  const kids=m.nodes.filter(c=>c.parent===n.id).length;if(kids)d.append(el('button',{className:'cbtn',title:n.col?'Dalları aç':'Dalları daralt',textContent:n.col?'+'+descOf(m,n.id).length:'−',onpointerdown:e=>e.stopPropagation(),ondblclick:e=>e.stopPropagation(),onclick:e=>{e.stopPropagation();n.col=!n.col;M2.commit(V)}}));
  if(n.locked)d.append(el('span',{className:'lkc',textContent:'🔒'}));
  return d}
 // ---- kenarlar ----
 const clipPt=(n,tx,ty)=>{const[w,h]=dimOf(n),dx=tx-n.x,dy=ty-n.y;if(!dx&&!dy)return[n.x,n.y];const t=Math.min(dx?(w/2+3)/Math.abs(dx):1e9,dy?(h/2+3)/Math.abs(dy):1e9);return[n.x+dx*t,n.y+dy*t]};
 const arrow=(x,y,a,s,c)=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',`M${x} ${y}L${x-Math.cos(a-.4)*s} ${y-Math.sin(a-.4)*s}L${x-Math.cos(a+.4)*s} ${y-Math.sin(a+.4)*s}Z`);p.setAttribute('fill',c);p.style.pointerEvents='none';return p};
 const dash=s=>s==='dash'?'9 6':s==='dot'?'2 6':s==='long'?'18 8':'';
 function edges(m,H,vis){svgE.textContent='';const vertical=['tree-v','org','flow'].includes(m.kind);
  if(m.kind==='timeline'&&m.t0!=null){const xs=m.nodes.filter(n=>n.start).map(n=>n.x);if(xs.length){const ppd=m.ppd||14;let d=new Date(m.t0);d.setDate(1);for(let i=0;i<60;i++){const x=260+(d.getTime()-m.t0)/864e5*ppd;if(x>Math.max(...xs)+400)break;const l=document.createElementNS(NS,'line');l.setAttribute('x1',x);l.setAttribute('x2',x);l.setAttribute('y1',0);l.setAttribute('y2',4000);l.setAttribute('stroke','#8a93bb55');svgE.append(l);const t=document.createElementNS(NS,'text');t.setAttribute('x',x+4);t.setAttribute('y',40);t.setAttribute('fill','#8a93bb');t.setAttribute('font-size','13');t.textContent=d.toLocaleDateString('tr-TR',{month:'short',year:'2-digit'});svgE.append(t);d.setMonth(d.getMonth()+1)}}}
  m.nodes.forEach(n=>{const p=n.parent&&nodeOf(m,n.parent);if(!p||H.has(n.id)||H.has(p.id)||(vis&&!vis(n)&&!vis(p)))return;const col=n.lc||n.color,w=n.lw||(p.parent?3:5);let d;
   if(m.edge==='line'){const a=clipPt(p,n.x,n.y),b=clipPt(n,p.x,p.y);d=`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`}
   else if(m.edge==='elbow'){if(vertical){const a=[p.x,p.y+dimOf(p)[1]/2],b=[n.x,n.y-dimOf(n)[1]/2],my=(a[1]+b[1])/2;d=`M${a[0]} ${a[1]}L${a[0]} ${my}L${b[0]} ${my}L${b[0]} ${b[1]}`}else{const a=[p.x+Math.sign(n.x-p.x)*dimOf(p)[0]/2,p.y],b=[n.x-Math.sign(n.x-p.x)*dimOf(n)[0]/2,n.y],mx=(a[0]+b[0])/2;d=`M${a[0]} ${a[1]}L${mx} ${a[1]}L${mx} ${b[1]}L${b[0]} ${b[1]}`}}
   else if(vertical){const a=[p.x,p.y+dimOf(p)[1]/2],b=[n.x,n.y-dimOf(n)[1]/2],my=(a[1]+b[1])/2;d=`M${a[0]} ${a[1]}C${a[0]} ${my},${b[0]} ${my},${b[0]} ${b[1]}`}
   else{const a=[p.x+Math.sign(n.x-p.x||1)*dimOf(p)[0]/2*(m.kind==='radial'?0:1),p.y],b=[n.x,n.y],mx=(a[0]+b[0])/2;d=`M${a[0]} ${a[1]}C${mx} ${a[1]},${mx} ${b[1]},${b[0]} ${b[1]}`}
   const q=document.createElementNS(NS,'path');q.setAttribute('d',d);q.setAttribute('stroke',col);q.setAttribute('stroke-width',w);q.setAttribute('fill','none');q.setAttribute('stroke-linecap','round');const ds=dash(n.ls);if(ds)q.setAttribute('stroke-dasharray',ds);svgE.append(q);
   if(m.arrows||n.ar){const b=clipPt(n,p.x,p.y),a=Math.atan2(n.y-p.y,n.x-p.x);svgE.append(arrow(b[0],b[1],a,11+w,col))}});
  m.links.forEach(l=>{const a=nodeOf(m,l.a),b=nodeOf(m,l.b);if(!a||!b||H.has(a.id)||H.has(b.id))return;const col=l.color||'#7a809a',mx=(a.x+b.x)/2,my=(a.y+b.y)/2-Math.min(80,Math.hypot(a.x-b.x,a.y-b.y)*.25);const pa=clipPt(a,mx,my),pb=clipPt(b,mx,my);
   const d=l.style==='wave'?`M${pa[0]} ${pa[1]}Q${mx} ${my} ${pb[0]} ${pb[1]}`:`M${pa[0]} ${pa[1]}Q${mx} ${my} ${pb[0]} ${pb[1]}`;
   const hit=document.createElementNS(NS,'path');hit.setAttribute('d',d);hit.setAttribute('stroke','transparent');hit.setAttribute('stroke-width',16);hit.setAttribute('fill','none');hit.style.pointerEvents='stroke';hit.style.cursor='pointer';hit.dataset.lid=l.id;svgE.append(hit);
   const q=document.createElementNS(NS,'path');q.setAttribute('d',d);q.setAttribute('stroke',col);q.setAttribute('stroke-width',V.selLink===l.id?4.5:2.6);q.setAttribute('fill','none');q.style.pointerEvents='none';const ds=l.style==='solid'?'':dash(l.style||'dash');if(ds)q.setAttribute('stroke-dasharray',ds);svgE.append(q);
   if(l.dir==='to'||l.dir==='both')svgE.append(arrow(pb[0],pb[1],Math.atan2(pb[1]-my,pb[0]-mx),13,col));if(l.dir==='both')svgE.append(arrow(pa[0],pa[1],Math.atan2(pa[1]-my,pa[0]-mx),13,col));
   const lab=[l.rel,l.label].filter(Boolean).join(': ');if(lab){const t=document.createElementNS(NS,'text');const tx=.25*pa[0]+.5*mx+.25*pb[0],ty=.25*pa[1]+.5*my+.25*pb[1]-4;t.setAttribute('x',tx);t.setAttribute('y',ty);t.setAttribute('text-anchor','middle');t.setAttribute('font-size','13');t.setAttribute('fill',col);t.setAttribute('paint-order','stroke');t.setAttribute('stroke','var(--bg)');t.setAttribute('stroke-width','4');t.textContent=lab;t.style.pointerEvents='none';svgE.append(t)}})}
 V.edges=()=>{const m=V.m();edges(m,hiddenSet(m))};
 // ---- gruplar ----
 function groups(m,H){grps.textContent='';const G={};m.nodes.forEach(n=>{if(n.group&&!H.has(n.id))(G[n.group]=G[n.group]||[]).push(n)});Object.entries(G).forEach(([g,L])=>{if(L.length<2)return;const x0=Math.min(...L.map(n=>n.x-dimOf(n)[0]/2))-18,y0=Math.min(...L.map(n=>n.y-dimOf(n)[1]/2))-18,x1=Math.max(...L.map(n=>n.x+dimOf(n)[0]/2))+18,y1=Math.max(...L.map(n=>n.y+dimOf(n)[1]/2))+18;const d=el('div',{className:'grp'});d.style.cssText=`left:${x0}px;top:${y0}px;width:${x1-x0}px;height:${y1-y0}px`;grps.append(d)})}
 // ---- ana çizim ----
 let tmr=0;
 V.render=(opt={})=>{const m=V.m();M2.cur=m;tf();const H=hiddenSet(m);let list=m.nodes.filter(n=>!H.has(n.id));
  V.hiddenN=H.size;
  if(V.pres){list=list.filter(n=>V.pres.show.has(n.id))}
  if(list.length>260){const r=root.getBoundingClientRect(),k=V.vp.k,x0=(-V.vp.x)/k-300,y0=(-V.vp.y)/k-300,x1=x0+r.width/k+600,y1=y0+r.height/k+600;list=list.filter(n=>n.x>=x0&&n.x<=x1&&n.y>=y0&&n.y<=y1||V.sel.has(n.id))}
  nl.textContent='';const fr=document.createDocumentFragment();list.forEach(n=>fr.append(nodeEl(m,n,H)));nl.append(fr);
  nl.querySelectorAll('.n2').forEach(d=>{M2.dimc[d.dataset.id]=[d.offsetWidth,d.offsetHeight]});
  const vs=list.length<m.nodes.length-H.size?new Set(list.map(n=>n.id)):null;edges(m,H,vs?n=>vs.has(n.id):null);groups(m,H);root.style.background=m.bg||'';V.drawMini();
  const lay={};m.layers.forEach(l=>lay[l.id]=l);nl.querySelectorAll('.n2').forEach(d=>{const n=nodeOf(m,d.dataset.id);if(lay[n.layer]&&lay[n.layer].lock)d.classList.add('lk')})};
 V.cull=()=>{clearTimeout(tmr);tmr=setTimeout(()=>{if(V.m().nodes.length>260)V.render()},120)};
 // ---- minimap ----
 V.drawMini=()=>{const m=V.m(),c=mini.getContext('2d'),W=mini.width,Hh=mini.height;c.clearRect(0,0,W,Hh);c.fillStyle=getComputedStyle(document.body).getPropertyValue('--paper')||'#fff';c.globalAlpha=.9;c.fillRect(0,0,W,Hh);c.globalAlpha=1;const ns=m.nodes;if(!ns.length)return;const x0=Math.min(...ns.map(n=>n.x))-80,y0=Math.min(...ns.map(n=>n.y))-60,x1=Math.max(...ns.map(n=>n.x))+80,y1=Math.max(...ns.map(n=>n.y))+60,r=root.getBoundingClientRect();const vx0=-V.vp.x/V.vp.k,vy0=-V.vp.y/V.vp.k,vx1=vx0+r.width/V.vp.k,vy1=vy0+r.height/V.vp.k;const X0=Math.min(x0,vx0),Y0=Math.min(y0,vy0),X1=Math.max(x1,vx1),Y1=Math.max(y1,vy1),s=Math.min((W-8)/(X1-X0),(Hh-8)/(Y1-Y0));V.mm={X0,Y0,s};
  c.fillStyle='#8a93bb';ns.forEach(n=>{c.fillStyle=V.sel.has(n.id)?'#E4527C':(n.color||'#8a93bb');c.fillRect(4+(n.x-X0)*s-2,4+(n.y-Y0)*s-1.5,Math.max(3,dimOf(n)[0]*s),Math.max(2,dimOf(n)[1]*s))});c.strokeStyle='#E4527C';c.lineWidth=1.5;c.strokeRect(4+(vx0-X0)*s,4+(vy0-Y0)*s,(vx1-vx0)*s,(vy1-vy0)*s)};
 mini.onpointerdown=e=>{e.stopPropagation();const go=ev=>{if(!V.mm)return;const r=mini.getBoundingClientRect(),wx=(ev.clientX-r.left-4)/V.mm.s+V.mm.X0,wy=(ev.clientY-r.top-4)/V.mm.s+V.mm.Y0,rr=root.getBoundingClientRect();V.vp.x=rr.width/2-wx*V.vp.k;V.vp.y=rr.height/2-wy*V.vp.k;tf();V.drawMini();V.cull()};go(e);mini.setPointerCapture(e.pointerId);mini.onpointermove=go;mini.onpointerup=()=>{mini.onpointermove=null}};
 // ---- gezinme ----
 V.fit=(ids)=>{const m=V.m();const ns=ids?m.nodes.filter(n=>ids.includes(n.id)):m.nodes.filter(n=>!hiddenSet(m).has(n.id));if(!ns.length)return;const r=root.getBoundingClientRect();const x0=Math.min(...ns.map(n=>n.x-dimOf(n)[0]/2))-40,x1=Math.max(...ns.map(n=>n.x+dimOf(n)[0]/2))+40,y0=Math.min(...ns.map(n=>n.y-dimOf(n)[1]/2))-40,y1=Math.max(...ns.map(n=>n.y+dimOf(n)[1]/2))+40;const k=Math.max(.1,Math.min(1.6,r.width/(x1-x0),r.height/(y1-y0)));V.vp={k,x:(r.width-(x0+x1)*k)/2,y:(r.height-(y0+y1)*k)/2};V.render()};
 V.zoom=(f,cx,cy)=>{const r=root.getBoundingClientRect();cx=cx??r.width/2;cy=cy??r.height/2;const k=Math.max(.1,Math.min(4,V.vp.k*f));V.vp.x=cx-(cx-V.vp.x)*k/V.vp.k;V.vp.y=cy-(cy-V.vp.y)*k/V.vp.k;V.vp.k=k;tf();V.drawMini();V.cull()};
 V.center=id=>{const n=nodeOf(V.m(),id);if(!n)return;const r=root.getBoundingClientRect();V.vp.x=r.width/2-n.x*V.vp.k;V.vp.y=r.height/2-n.y*V.vp.k;V.render()};
 root.addEventListener('wheel',e=>{e.preventDefault();const r=root.getBoundingClientRect();if(e.ctrlKey||!e.shiftKey&&Math.abs(e.deltaY)>0&&!e.altKey){V.zoom(e.deltaY<0?1.12:1/1.12,e.clientX-r.left,e.clientY-r.top)}else{V.vp.x-=e.deltaX||e.deltaY;tf();V.drawMini();V.cull()}},{passive:false});
 // ---- seçim ----
 V.setSel=(ids,keepLink)=>{V.sel=new Set(ids);if(!keepLink)V.selLink=null;nl.querySelectorAll('.n2').forEach(d=>d.classList.toggle('sel',V.sel.has(d.dataset.id)));V.drawMini();if(M2.AV===V)M2.onSel()};
 V.expand=ids=>{const m=V.m(),out=new Set(ids);ids.forEach(i=>{const n=nodeOf(m,i);if(n&&n.group)m.nodes.forEach(x=>{if(x.group===n.group)out.add(x.id)})});return[...out]};
 // ---- satır içi düzenleme ----
 V.edit=id=>{const m=V.m(),n=nodeOf(m,id);if(!n||n.locked)return;const d=nl.querySelector(`.n2[data-id="${id}"] .tt`);if(!d){V.center(id);setTimeout(()=>V.edit(id),50);return}d.contentEditable='true';d.classList.add('ed');d.focus();const r=document.createRange();r.selectNodeContents(d);const s=getSelection();s.removeAllRanges();s.addRange(r);
  const end=ok=>{d.removeEventListener('blur',bl);d.contentEditable='false';d.classList.remove('ed');if(ok){const v=d.innerText.replace(/\n+$/,'');if(v!==n.text){n.text=v||'Boş';if(n===m.nodes[0]&&v)m.title=v;M2.commit(V)}else V.render()}else V.render();root.focus({preventScroll:true})};
  const bl=()=>end(true);d.addEventListener('blur',bl);d.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();d.removeEventListener('blur',bl);end(true)}else if(e.key==='Escape'){e.preventDefault();d.removeEventListener('blur',bl);end(false)}else if(e.key==='Tab'){e.preventDefault();d.removeEventListener('blur',bl);end(true);M2.run('addChild')}};d.onpointerdown=e=>e.stopPropagation()};
 // ---- fare ----
 let space=false;root.addEventListener('keydown',e=>{if(e.key===' '&&!e.target.closest('[contenteditable=true],input,textarea,select')){space=true;root.classList.add('pan');e.preventDefault()}});root.addEventListener('keyup',e=>{if(e.key===' '){space=false;root.classList.remove('pan')}});
 root.addEventListener('pointerdown',e=>{M2.AV=V;if(e.target.closest('.band,.mini,.cbtn,.bg,.nurl,.rsz'))return;if(!e.target.closest('[contenteditable=true]'))root.focus({preventScroll:true});M2.onSel(true);
  const nEl=e.target.closest('.n2'),lid=e.target.dataset&&e.target.dataset.lid;const m=V.m();
  if(e.button===2)return;
  if(e.button===1||space||V.tool==='pan'||(V.mode!=='map')){startPan(e);return}
  if(V.tool==='link'&&nEl){linkClick(nEl.dataset.id);e.preventDefault();return}
  if(lid){V.selLink=lid;V.setSel([],true);V.render();M2.onSel();return}
  if(nEl){const id=nEl.dataset.id,n=nodeOf(m,id);let ids;if(e.ctrlKey||e.shiftKey||e.metaKey){const s=new Set(V.sel);s.has(id)?s.delete(id):s.add(id);ids=[...s]}else ids=V.sel.has(id)?[...V.sel]:[id];if(!e.altKey)ids=V.expand(ids);V.setSel(ids);nodeSel=id;startDrag(e,n);return}
  if(V.tool==='node'){const[x,y]=s2w(e);addFree(x,y);V.tool='select';M2.tbRefresh();return}
  startBand(e)});
 let lsrc=null;function linkClick(id){const m=V.m();if(!lsrc){lsrc=id;toast('Şimdi bağlanacak ikinci düğmeyi tıklayın.');nl.querySelector(`.n2[data-id="${id}"]`)?.classList.add('src');return}if(lsrc===id){lsrc=null;V.render();return}M2.addLink(V,lsrc,id);lsrc=null}
 V.resetLink=()=>{lsrc=null};
 function startPan(e){const x=e.clientX,y=e.clientY,ox=V.vp.x,oy=V.vp.y;root.setPointerCapture(e.pointerId);root.classList.add('panning');root.onpointermove=v=>{V.vp.x=ox+v.clientX-x;V.vp.y=oy+v.clientY-y;tf();V.drawMini()};root.onpointerup=()=>{root.onpointermove=null;root.classList.remove('panning');V.cull()}}
 function startBand(e){const r=root.getBoundingClientRect(),x=e.clientX,y=e.clientY;let moved=false;root.setPointerCapture(e.pointerId);const base=(e.ctrlKey||e.shiftKey)?new Set(V.sel):new Set();
  root.onpointermove=v=>{const dx=v.clientX-x,dy=v.clientY-y;if(!moved&&Math.hypot(dx,dy)<4)return;moved=true;band.hidden=false;band.style.left=Math.min(x,v.clientX)-r.left+'px';band.style.top=Math.min(y,v.clientY)-r.top+'px';band.style.width=Math.abs(dx)+'px';band.style.height=Math.abs(dy)+'px';
   const a=s2w({clientX:Math.min(x,v.clientX),clientY:Math.min(y,v.clientY)}),b=s2w({clientX:Math.max(x,v.clientX),clientY:Math.max(y,v.clientY)});const m=V.m(),H=hiddenSet(m),ids=new Set(base);m.nodes.forEach(n=>{if(H.has(n.id))return;const[w,h]=dimOf(n);if(n.x+w/2>=a[0]&&n.x-w/2<=b[0]&&n.y+h/2>=a[1]&&n.y-h/2<=b[1])ids.add(n.id)});V.setSel([...ids])};
  root.onpointerup=()=>{root.onpointermove=null;band.hidden=true;if(!moved&&!(e.ctrlKey||e.shiftKey)){V.setSel([]);V.selLink=null;V.render();M2.onSel()}}}
 function startDrag(e,n0){const m=V.m();const x=e.clientX,y=e.clientY;let moved=false;const mv=new Set();V.sel.forEach(id=>{const n=nodeOf(m,id);if(!n||n.locked)return;mv.add(id);if(!e.altKey)descOf(m,id).forEach(i=>{const d=nodeOf(m,i);if(d&&!d.locked)mv.add(i)})});const orig={};mv.forEach(id=>{const n=nodeOf(m,id);orig[id]=[n.x,n.y]});if(!mv.size){if(n0&&n0.url)root.onpointerup=ev=>{root.onpointerup=null;if(Math.hypot(ev.clientX-x,ev.clientY-y)<4)openUrl(n0.url)};return}root.setPointerCapture(e.pointerId);let raf=0;
  root.onpointermove=v=>{const dx=(v.clientX-x)/V.vp.k,dy=(v.clientY-y)/V.vp.k;if(!moved&&Math.hypot(v.clientX-x,v.clientY-y)<4)return;moved=true;const g=m.grid?24:0;mv.forEach(id=>{const n=nodeOf(m,id);let nx=orig[id][0]+dx,ny=orig[id][1]+dy;if(g){nx=Math.round(nx/g)*g;ny=Math.round(ny/g)*g}n.x=Math.round(nx);n.y=Math.round(ny);const d=nl.querySelector(`.n2[data-id="${id}"]`);if(d){d.style.left=n.x+'px';d.style.top=n.y+'px'}});if(!raf)raf=requestAnimationFrame(()=>{raf=0;V.edges();groups(m,hiddenSet(m));V.drawMini()})};
  root.onpointerup=ev=>{root.onpointermove=null;if(!moved&&n0&&n0.url&&!ev.ctrlKey&&!ev.shiftKey&&!ev.altKey&&!ev.target.closest('.rsz')){openUrl(n0.url);return}if(moved){V.sel.forEach(id=>{const n=nodeOf(m,id);if(n)n.man=true});if(ev.shiftKey&&V.sel.size===1){const id=[...V.sel][0],n=nodeOf(m,id);const tgt=m.nodes.find(o=>o.id!==id&&!descOf(m,id).includes(o.id)&&Math.abs(o.x-n.x)<dimOf(o)[0]/2&&Math.abs(o.y-n.y)<dimOf(o)[1]/2);if(tgt){n.parent=tgt.id;n.man=false;layoutAfter(m);toast('Dal başka düğüme aktarıldı.')}}M2.commit(V)}}}
 root.addEventListener('dblclick',e=>{const nEl=e.target.closest('.n2');if(nEl){const n=nodeOf(V.m(),nEl.dataset.id);if(e.ctrlKey&&n.type==='harita'&&n.target){M2.openMap(n.target);return}V.edit(nEl.dataset.id);return}if(e.target.dataset&&e.target.dataset.lid){M2.run('editLink');return}if(e.target.closest('.mini,.band'))return;const[x,y]=s2w(e);addFree(x,y)});
 function addFree(x,y){const m=V.m(),n={id:uid(),parent:null,x:Math.round(x),y:Math.round(y),text:'Yeni düğüm',color:HUES[(m.nodes.length)%HUES.length],type:'normal',layer:m.layers[0].id,man:true};m.nodes.push(n);V.setSel([n.id]);M2.commit(V);V.edit(n.id)}
 V.addFree=addFree;
 root.addEventListener('contextmenu',e=>{e.preventDefault();M2.AV=V;const nEl=e.target.closest('.n2');const lid=e.target.dataset&&e.target.dataset.lid;if(lid){V.selLink=lid;V.render();M2.ctxLink(e,V)}else{if(nEl&&!V.sel.has(nEl.dataset.id))V.setSel(V.expand([nEl.dataset.id]));else if(!nEl)V.setSel([]);M2.ctx(e,V,!!nEl)}});
 root.addEventListener('keydown',e=>{if(e.target.closest('[contenteditable=true],input,textarea,select'))return;M2.AV=V;const k=keyOf(e);const c=M2.cmds.find(c=>{const kk=keyFor(c);return kk&&kk.split('|').includes(k)});if(c){e.preventDefault();e.stopPropagation();M2.run(c.id)}else if(/^Arrow/.test(e.key)&&V.sel.size){e.preventDefault();const st=e.shiftKey?40:8,dx=e.key==='ArrowLeft'?-st:e.key==='ArrowRight'?st:0,dy=e.key==='ArrowUp'?-st:e.key==='ArrowDown'?st:0;const m=V.m();V.sel.forEach(id=>{const n=nodeOf(m,id);if(n&&!n.locked){n.x+=dx;n.y+=dy;n.man=true}});M2.commit(V)}});
 function layoutAfter(m){if(['tree-h','tree-v','org','flow','project'].includes(m.kind))layoutM(m,{keep:true})}
 V.layoutAfter=layoutAfter;
 new ResizeObserver(()=>{if(root.isConnected)V.drawMini()}).observe(root);
 M2.viewHooks.forEach(f=>f(V));
 return V}
M2.mkView=mkView;M2.norm=norm;
window.M2=M2;
