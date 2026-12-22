// ===== 1.7: sayfa ayarları (Hızlı Not / Belge) + not listesinde çoklu seçim =====
document.head.append(el('style',{textContent:`
#editor.pgx{background-repeat:repeat}
#editor.pgx.ruled :is(p,div,li,blockquote,pre,h1,h2,h3,h4,ul,ol){margin-top:0;margin-bottom:0;line-height:var(--pgls)}#editor.pgx.ruled h1{line-height:calc(var(--pgls)*2)}#editor.pgx.ruled :is(ul,ol){padding-top:0;padding-bottom:0}
#list .selbar2{position:sticky;top:0;z-index:4;display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:6px 8px;background:var(--blue);color:var(--onacc);border-radius:10px;margin-bottom:6px;font-size:12px}
#list .selbar2 button{background:rgba(255,255,255,.2);color:inherit;border:0;border-radius:6px;padding:4px 8px}
#list .lsel{outline:2px solid var(--blue);outline-offset:-2px;background:var(--sel)!important}
#pgd .row{display:flex;gap:8px;align-items:center;margin:6px 0}#pgd .row>span{width:130px}#pgd .row>*:last-child{flex:1}
#pgd .pt{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#pgd .pt button{height:58px;border:2px solid var(--line);border-radius:8px;font-size:11px;color:var(--ink);padding:2px;display:flex;align-items:flex-end;justify-content:center}#pgd .pt button.on{border-color:var(--blue)}
`}));
const PGT=[['','Düz'],['lines','Çizgili'],['wide','Geniş çizgili'],['grid','Kareli'],['dots','Noktalı'],['cornell','Cornell'],['margin','Okul defteri'],['iso','Eşkenar nokta']];
function pgOf(p){return p.pg||(p.pg={})}
function pgStyle(g){const ls=g.ls||(g.t==='wide'?40:g.t==='grid'?28:g.t==='dots'||g.t==='iso'?26:32),c=g.lc||'#8aa4d3';const a=c+'66';let bg='';const L=`repeating-linear-gradient(transparent 0 ${ls-1}px,${a} ${ls-1}px ${ls}px)`;
 switch(g.t){case'lines':case'wide':bg=L;break;
  case'grid':bg=`linear-gradient(${a} 1px,transparent 1px) 0 0/${ls}px ${ls}px,linear-gradient(90deg,${a} 1px,transparent 1px) 0 0/${ls}px ${ls}px`;break;
  case'dots':bg=`radial-gradient(circle,${c} 1.3px,transparent 1.8px) 0 0/${ls}px ${ls}px`;break;
  case'iso':bg=`radial-gradient(circle,${c} 1.3px,transparent 1.8px) 0 0/${ls}px ${ls*.866}px,radial-gradient(circle,${c} 1.3px,transparent 1.8px) ${ls/2}px ${ls*.433}px/${ls}px ${ls*.866}px`;break;
  case'cornell':bg=`linear-gradient(90deg,transparent calc(28% - 1px),#e0707099 calc(28% - 1px),#e0707099 28%,transparent 28%),${L}`;break;
  case'margin':bg=`linear-gradient(90deg,transparent 62px,#e0707099 62px,#e0707099 64px,transparent 64px),${L}`;break}
 const wm=g.wm?`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='460' height='300'><text x='50%' y='50%' text-anchor='middle' transform='rotate(-24 230 150)' font-family='sans-serif' font-size='56' font-weight='700' fill='rgba(128,128,128,.14)'>${g.wm.replace(/[<&>]/g,'')}</text></svg>`)}")`:'';
 return {bg:[wm,bg].filter(Boolean).join(','),ls}}
function applyPg(){const e=$('#editor');if(!e)return;const p=page();e.classList.remove('pgx');
 ['background','backgroundColor','backgroundOrigin','lineHeight','paddingLeft','paddingRight','columnCount','columnGap','outline','outlineOffset'].forEach(k=>e.style[k]='');
 document.body.classList.remove('lines','grid','dots');
 if(!p||!['yazi','belge'].includes(view.mode))return;const g=Object.assign({},p.pg||{});if(!g.t&&p.paper)g.t=p.paper;if(!Object.keys(g).length)return;const st=pgStyle(g);e.classList.add('pgx');const ruled=['lines','wide','cornell','margin'].includes(g.t);e.classList.toggle('ruled',ruled);e.style.setProperty('--pgls',st.ls+'px');if(ruled||g.t==='grid')e.style.backgroundOrigin='content-box';
 if(st.bg)e.style.background=st.bg;if(g.pc)e.style.backgroundColor=g.pc;
 if(g.t&&g.t!=='dots'&&g.t!=='iso'&&g.t!=='grid')e.style.lineHeight=st.ls+'px';else if(g.ls)e.style.lineHeight=Math.max(st.ls,24)+'px';
 if(g.t==='margin')e.style.paddingLeft='78px';else if(g.t==='cornell')e.style.paddingLeft='32%';
 if(g.m){e.style.paddingLeft=g.m+'px';e.style.paddingRight=g.m+'px'}if(g.cols>1){e.style.columnCount=g.cols;e.style.columnGap='36px'}
 if(g.bd)e.style.outline=g.bd+'px solid '+(g.bc||'#8aa4d3');e.style.outlineOffset='-14px'}
{const s0=show;show=function(){s0();applyPg()}}
function pgDialog(){const p=page();if(!p||!['yazi','belge'].includes(view.mode)){toast('Önce Hızlı Not ya da Belge açın.');return}const g=pgOf(p);
 const d=$('#kdlg');d.textContent='';d.id='kdlg';d.oncancel=null;const box=el('div',{id:'pgd'});d.append(box);
 const redraw=()=>{box.textContent='';box.append(el('h3',{textContent:'Sayfa ayarları'}));const pt=el('div',{className:'pt'});
  PGT.forEach(([k,n])=>{const b=el('button',{textContent:n,className:(g.t||'')===k?'on':'',onclick:()=>{g.t=k;upd();redraw()}});b.style.background=pgStyle({t:k,ls:12,lc:'#8aa4d3'}).bg||'none';b.style.backgroundColor='var(--paper)';pt.append(b)});box.append(pt);
  const row=(n,c)=>box.append(el('div',{className:'row'},el('span',{textContent:n}),c));
  row('Aralık / boyut',el('input',{type:'range',min:18,max:60,value:g.ls||32,oninput:e=>{g.ls=+e.target.value;upd()}}));
  row('Çizgi rengi',el('input',{type:'color',value:g.lc||'#8aa4d3',oninput:e=>{g.lc=e.target.value;upd()}}));
  row('Kağıt rengi',el('input',{type:'color',value:g.pc||'#ffffff',oninput:e=>{g.pc=e.target.value;upd()}}));
  row('Kenar boşluğu',el('input',{type:'range',min:0,max:160,value:g.m||0,oninput:e=>{g.m=+e.target.value;upd()}}));
  row('Sütun sayısı',el('select',{onchange:e=>{g.cols=+e.target.value;upd()}},...[1,2,3].map(n=>el('option',{value:n,textContent:n,selected:(g.cols||1)===n}))));
  row('Filigran yazısı',el('input',{value:g.wm||'',placeholder:'Örn. TASLAK',oninput:e=>{g.wm=e.target.value;upd()}}));
  row('Sayfa çerçevesi',el('input',{type:'range',min:0,max:6,value:g.bd||0,oninput:e=>{g.bd=+e.target.value;upd()}}));
  box.append(el('div',{className:'acts'},btn('Sıfırla',()=>{p.pg={};Object.keys(g).forEach(k=>delete g[k]);upd();redraw()}),btn('Tamam',()=>d.close())))};
 const upd=()=>{p.pg=g;applyPg();save()};redraw();d.showModal()}
window.pgDialog=pgDialog;
{const m=MENUS['Düzenle'];MENUS['Düzenle']=()=>[...m(),0,['Sayfa ayarları (çizgi, kağıt, filigran…)',pgDialog]]}

// ---- not listesinde çoklu seçim ----
const LSEL=new Set();let lsOn=false;
function lbar(){const l=$('#list');l.querySelector('.selbar2')?.remove();l.querySelectorAll('.lsel').forEach(x=>x.classList.remove('lsel'));if(!lsOn)return;
 l.querySelectorAll('[data-pid]').forEach(x=>{});
 [...l.querySelectorAll('.cards>*')].forEach(x=>{if(x._pid&&LSEL.has(x._pid))x.classList.add('lsel')});
 const b=el('div',{className:'selbar2'},el('b',{textContent:LSEL.size+' seçili'}));const bt=(t,f)=>b.append(el('button',{textContent:t,onclick:f}));
 bt('Tümü',()=>{[...l.querySelectorAll('.cards>*')].forEach(x=>x._pid&&LSEL.add(x._pid));lbar()});
 bt('Klasöre ekle',()=>choose('Hangi klasöre?',S.notebooks.map(n=>[n.name,()=>{S.pages.forEach(p=>{if(LSEL.has(p.id))p.nb=n.id});save();lsOff();toast('Taşındı.')}])));
 bt('Arşivle',()=>{S.pages.forEach(p=>{if(LSEL.has(p.id))p.archived=true});save();lsOff();toast('Arşive taşındı.')});
 bt('İşaretle',()=>{const all=S.pages.filter(p=>LSEL.has(p.id)).every(p=>p.fav);S.pages.forEach(p=>{if(LSEL.has(p.id))p.fav=!all});save();lsOff()});
 bt('Grupla',async()=>{const t=await ask('Grup etiketi (# olmadan)');if(!t)return;const tg=t.replace(/#/g,'').trim();if(!tg)return;S.pages.forEach(p=>{if(LSEL.has(p.id)){p.tags=((p.tags||'')+' '+tg).trim();p.updated=Date.now()}});save();lsOff();toast('Gruplandı: #'+tg)});
 bt('Sil',()=>{if(!LSEL.size||!confirm(LSEL.size+' not çöp kutusuna taşınsın mı?'))return;S.pages.forEach(p=>{if(LSEL.has(p.id)){p.deleted=true;p.updated=Date.now()}});save();lsOff();toast('Silindi.')});
 bt('Vazgeç',lsOff);l.prepend(b)}
function lsOff(){lsOn=false;LSEL.clear();renderList();show()}
{const r0=renderList;renderList=function(){r0();lbar()}}
let _l2=0,_lx=0,_ly=0,_ls=false;
document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('#list .cards>*');if(!c||!c._pid||e.button)return;_lx=e.clientX;_ly=e.clientY;clearTimeout(_l2);_l2=setTimeout(()=>{lsOn=true;LSEL.add(c._pid);_ls=true;lbar()},520)},true);
document.addEventListener('pointermove',e=>{if(_l2&&Math.hypot(e.clientX-_lx,e.clientY-_ly)>8){clearTimeout(_l2);_l2=0}},true);
document.addEventListener('pointerup',()=>{clearTimeout(_l2);_l2=0;setTimeout(()=>{_ls=false},350)},true);
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#list .cards>*');if(!c||!c._pid)return;if(_ls){_ls=false;e.preventDefault();e.stopImmediatePropagation();return}
 if(!lsOn&&!(e.ctrlKey||e.metaKey))return;e.preventDefault();e.stopImmediatePropagation();lsOn=true;LSEL.has(c._pid)?LSEL.delete(c._pid):LSEL.add(c._pid);lbar()},true);

paper=function(){applyPg()};
