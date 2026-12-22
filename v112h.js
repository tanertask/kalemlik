// 1.12.1: Koleksiyon — Windows Gezgini tarzı klasörler (iç içe klasör, yol çubuğu, sol ağaç, sürükle-bırak, sağ tık)
(function(){
document.head.append(el('style',{textContent:`
#library .wx{display:flex;gap:10px;align-items:center;padding:6px 4px;flex-wrap:wrap}
#library .wx .addr{flex:1;min-width:180px;display:flex;align-items:center;gap:2px;background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:3px 6px;overflow-x:auto;white-space:nowrap}
#library .wx .addr button{background:none;border:0;box-shadow:none;padding:3px 7px;margin:0;border-radius:6px}
#library .wx .addr i{opacity:.4;font-style:normal}
#library .wbody{display:flex;gap:10px;align-items:flex-start}
#library .wtree{flex:none;width:190px;max-height:calc(100vh - 220px);overflow:auto;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:6px;font-size:13px}
#library .wtree .tn{display:flex;align-items:center;gap:4px;padding:4px 6px;border-radius:7px;cursor:pointer;white-space:nowrap}
#library .wtree .tn:hover{background:var(--sel)}#library .wtree .tn.on{background:var(--sel);color:var(--blue);font-weight:600}
#library .wmain{flex:1;min-width:0}
#library .wf{display:flex;flex-wrap:wrap;gap:10px;padding:4px 2px 12px}
#library .wf .fd{width:110px;padding:10px 6px 8px;border-radius:12px;text-align:center;cursor:pointer;border:2px solid transparent;user-select:none}
#library .wf .fd:hover{background:var(--sel)}#library .wf .fd.drop{border-color:var(--blue);background:var(--sel)}
#library .wf .fd .fi{font-size:44px;line-height:1}#library .wf .fd b{display:block;font-size:12px;word-break:break-word;margin-top:2px;font-weight:600}#library .wf .fd small{color:var(--muted);font-size:11px}
@media(max-width:820px){#library .wtree{display:none}}
`}));
const V=()=>S.ui.libView;
const norm=p=>(p||'').split('/').map(x=>x.trim()).filter(Boolean).join('/');
const parent=p=>p.includes('/')?p.slice(0,p.lastIndexOf('/')):'';
const base=p=>p.slice(p.lastIndexOf('/')+1);
function allFolders(){const set=new Set((S.libFolders||[]).map(norm).filter(Boolean));S.lib.forEach(i=>{let p=norm(i.folder);while(p){set.add(p);p=parent(p)}});[...set].forEach(f=>{let p=parent(f);while(p){set.add(p);p=parent(p)}});return [...set].sort((a,b)=>a.localeCompare(b,'tr'))}
function save2(){S.libFolders=allFolders();save()}
const childrenOf=(p,all)=>all.filter(f=>parent(f)===p);
const countIn=p=>S.lib.filter(i=>norm(i.folder)===p).length;
async function newFolder(at){const n=await ask('Yeni klasör adı');if(!n||!n.trim())return;const name=n.trim().replace(/[\\/]/g,'-');const full=at?at+'/'+name:name;if(allFolders().includes(full)){toast('Bu adda klasör zaten var.');return}S.libFolders.push(full);save2();renderLibrary()}
async function renameFolder(p){const n=await ask('Yeni ad',{value:base(p)});if(!n||!n.trim())return;const nn=(parent(p)?parent(p)+'/':'')+n.trim().replace(/[\\/]/g,'-');if(nn===p)return;if(allFolders().includes(nn)){toast('Bu adda klasör zaten var.');return}
 const re=x=>x===p?nn:x.startsWith(p+'/')?nn+x.slice(p.length):x;S.libFolders=allFolders().map(re);S.lib.forEach(i=>{if(i.folder)i.folder=re(norm(i.folder))});if(V().path)V().path=re(V().path);save();renderLibrary()}
function deleteFolder(p){const inside=S.lib.filter(i=>norm(i.folder)===p||norm(i.folder).startsWith(p+'/')).length;
 if(!confirm('“'+base(p)+'” klasörü silinsin mi?'+(inside?'\nİçindeki '+inside+' öğe ve alt klasörler bir üst klasöre taşınır (silinmez).':'')))return;
 const up=parent(p),re=x=>x===p?up:x.startsWith(p+'/')?(up?up+'/':'')+x.slice(p.length+1):x;S.lib.forEach(i=>{if(i.folder)i.folder=re(norm(i.folder))});S.libFolders=allFolders().filter(f=>f!==p).map(re);if(V().path===p||(V().path||'').startsWith(p+'/'))V().path=up;save2();renderLibrary()}
function moveItems(ids,to){S.lib.forEach(i=>{if(ids.includes(i.id))i.folder=to});save2();toast('Taşındı: '+(to||'Ana klasör'));renderLibrary()}
function openPath(p){V().path=p;V().q='';V().tag='';save();renderLibrary()}
function crumbs(){const r=[['Koleksiyon','']];let acc='';norm(V().path).split('/').filter(Boolean).forEach(x=>{acc=acc?acc+'/'+x:x;r.push([x,acc])});return r}
let selF=null;
document.addEventListener('keydown',e=>{if(view.mode!=='kutuphane'||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||'')||document.querySelector('dialog[open]'))return;const cur=norm(V().path);
 if(e.key==='F2'&&selF){e.preventDefault();renameFolder(selF)}else if(e.key==='Delete'&&selF){e.preventDefault();deleteFolder(selF);selF=null}else if(e.key==='Enter'&&selF){e.preventDefault();const f=selF;selF=null;openPath(f)}else if(e.key==='Backspace'&&cur){e.preventDefault();openPath(parent(cur))}else if(e.key==='n'&&(e.ctrlKey&&e.shiftKey)){e.preventDefault();newFolder(cur)}});
const o=window.renderLibrary;
window.renderLibrary=function(){
 const v=V();if(v.path==null){v.path=''}if(v.folder){v.path=norm(v.folder);v.folder=''}
 S.libFolders=allFolders();o.apply(this,arguments);
 const root=$('#library');if(!root)return;
 // eski klasör seçici ve düğmesi kalksın
 root.querySelectorAll('.lt2 select').forEach(s=>{if(s.firstChild&&s.firstChild.textContent==='Tüm klasörler')s.remove()});
 root.querySelectorAll('.lt2 button').forEach(b=>{if(/\+\s*Klasör/.test(b.textContent))b.remove()});
 const grid=root.querySelector('.lg');if(!grid)return;
 const all=allFolders(),cur=norm(v.path),searching=!!(v.q||v.tag);
 // Gezgin çubuğu
 const bar=el('div',{className:'wx'});
 const up=btn('⬆',()=>openPath(parent(cur)),'Üst klasör');up.disabled=!cur;
 const addr=el('div',{className:'addr'});crumbs().forEach(([n,p],k)=>{if(k)addr.append(el('i',{textContent:'›'}));addr.append(el('button',{textContent:(k?'':'🗂 ')+n,onclick:()=>openPath(p),ondragover:e=>{e.preventDefault()},ondrop:e=>{e.preventDefault();const id=e.dataTransfer.getData('text/kl');if(id)moveItems([id],p)}}))});
 bar.append(up,addr,btn('📁 Yeni klasör',()=>newFolder(cur)),searching?el('small',{textContent:'Arama sonuçları (klasör içinde)',style:'color:var(--muted)'}):'');
 // gövde: ağaç + ana
 const body=el('div',{className:'wbody'}),tree=el('div',{className:'wtree'}),main=el('div',{className:'wmain'});
 const tn=(p,label,depth)=>{const n=el('div',{className:'tn'+(cur===p?' on':''),style:'padding-left:'+(6+depth*14)+'px',onclick:()=>openPath(p),oncontextmenu:e=>{e.preventDefault();p&&fctx(e,p)},ondragover:e=>e.preventDefault(),ondrop:e=>{e.preventDefault();const id=e.dataTransfer.getData('text/kl');if(id)moveItems([id],p)}},el('span',{textContent:(p===''?'🗂':(cur===p||cur.startsWith(p+'/'))?'📂':'📁')}),el('span',{textContent:label}));tree.append(n);if(p===''||cur===p||cur.startsWith(p+'/'))childrenOf(p,all).forEach(c=>tn(c,base(c),depth+1))};
 tn('','Koleksiyon',0);
 // klasör kutucukları
 const fw=el('div',{className:'wf'});
 childrenOf(cur,all).forEach(f=>{const d=el('div',{className:'fd',title:f,onclick:()=>{},ondblclick:()=>openPath(f),oncontextmenu:e=>{e.preventDefault();fctx(e,f)},ondragover:e=>{e.preventDefault();d.classList.add('drop')},ondragleave:()=>d.classList.remove('drop'),ondrop:e=>{e.preventDefault();d.classList.remove('drop');const id=e.dataTransfer.getData('text/kl');if(id)moveItems([id],f)}},el('div',{className:'fi',textContent:'📁'}),el('b',{textContent:base(f)}),el('small',{textContent:countIn(f)+' öğe'}));
  // tek tık = aç (dokunmatikte çift tık zor)
  d.dataset.f=f;if(selF===f)d.style.background='var(--sel)';d.onclick=()=>{if(matchMedia('(pointer:coarse)').matches)openPath(f);else{selF=f;fw.querySelectorAll('.fd').forEach(x=>x.style.background=x.dataset.f===f?'var(--sel)':'');setTimeout(()=>d.focus&&0,0)}};fw.append(d)});
 grid.parentNode.insertBefore(body,grid);body.append(tree,main);main.append(fw,grid);root.insertBefore(bar,body);
 if(!fw.children.length)fw.remove();
 // öğeleri sürüklenebilir yap
 const items=libFiltered();root.querySelectorAll('.lc').forEach((c,i)=>{const it=items[i];if(!it)return;c.draggable=true;c.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/kl',it.id);e.dataTransfer.effectAllowed='move'});
  c.addEventListener('contextmenu',e=>{e.preventDefault();ictx(e,it)})});
};
function fctx(e,p){ctxMenu(e,[['Aç',()=>openPath(p)],['Yeni alt klasör',()=>newFolder(p)],['Yeniden adlandır',()=>renameFolder(p)],['Sil',()=>deleteFolder(p)]])}
function ictx(e,it){ctxMenu(e,[['Aç / düzenle',()=>editLib(it)],['Klasöre taşı…',()=>moveDlg([it.id])],['Klasörden çıkar',()=>moveItems([it.id],'')],['Sil',()=>{if(confirm('Koleksiyondan silinsin mi?')){S.lib=S.lib.filter(x=>x!==it);save();renderLibrary()}}]])}
function moveDlg(ids){const all=allFolders();kd(d=>{d.append(el('h3',{textContent:'Klasöre taşı'}));[['',  '🗂 Koleksiyon (ana klasör)'],...all.map(f=>[f,'📁 '+f])].forEach(([p,t])=>d.append(el('div',{textContent:t,style:'padding:8px 10px;cursor:pointer;border-radius:8px',onmouseenter:e=>e.target.style.background='var(--sel)',onmouseleave:e=>e.target.style.background='',onclick:()=>{closeKd();moveItems(ids,p)}})));d.append(el('div',{className:'acts'},btn('Yeni klasör',async()=>{closeKd();const n=await ask('Yeni klasör adı');if(n&&n.trim()){const f=n.trim().replace(/[\\/]/g,'-');S.libFolders.push(f);moveItems(ids,f)}}),btn('Vazgeç',closeKd)))})}
window.libMoveDlg=moveDlg;
})();
