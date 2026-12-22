// 1.12 C: uzun basınca çoklu seçim (sayfa listesi + koleksiyon)
document.head.append(el('style',{textContent:`
.msel-on{outline:3px solid var(--blue);outline-offset:-3px;position:relative}
.msel-on::after{content:'✔';position:absolute;right:6px;top:6px;width:22px;height:22px;border-radius:50%;background:var(--blue);color:#fff;display:grid;place-items:center;font-size:13px;z-index:3}
.msel-mode #list .card,.msel-mode #list .lrow,.msel-mode #library .lc{cursor:pointer;-webkit-user-select:none;user-select:none}
#mbar{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:90;background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:16px;box-shadow:0 12px 36px #0006;padding:8px 12px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;max-width:96vw;justify-content:center}
#mbar b{margin-right:6px}`}));
(function(){
const MS={surf:null,ids:new Set()};
const SURF={
 list:{sel:'#list .lrow,#list .card',id:c=>c._pid||c.dataset.pid,
  del(ids){S.pages.forEach(p=>{if(ids.has(p.id)){p.deleted=true;p.updated=Date.now()}})},
  mark(ids){const on=!ids.every?.(()=>1);const arr=[...ids];const allFav=arr.every(i=>S.pages.find(p=>p.id===i)?.fav);S.pages.forEach(p=>{if(ids.has(p.id)){p.fav=!allFav;p.updated=Date.now()}});toast(allFav?'İşaret kaldırıldı.':'★ İşaretlendi.')},
  async folder(ids){const items=[...S.notebooks.map(n=>[n.name,()=>{S.pages.forEach(p=>{if(ids.has(p.id))p.nb=n.id});finish('Klasöre eklendi: '+n.name)}]),['＋ Yeni klasör…',async()=>{const v=await ask('Klasör adı');if(v&&v.trim()){const n={id:uid(),name:v.trim()};S.notebooks.push(n);S.pages.forEach(p=>{if(ids.has(p.id))p.nb=n.id});finish('Klasöre eklendi: '+n.name)}}]];pickMenu('Klasöre ekle',items)},
  async group(ids){const t=await ask('Grup etiketi (# olmadan)');if(!t)return;const tg=t.replace(/#/g,'').trim();S.pages.forEach(p=>{if(ids.has(p.id)){p.tags=((p.tags||'')+' '+tg).trim();p.updated=Date.now()}});finish('Gruplandı: #'+tg)}},
 lib:{sel:'#library .lc',id:c=>c.dataset.lid,
  del(ids){S.lib.filter(l=>ids.has(l.id)).forEach(l=>idb('readwrite',s=>s.delete('lib:'+l.id)).catch(()=>{}));S.lib=S.lib.filter(l=>!ids.has(l.id))},
  mark(ids){const arr=S.lib.filter(l=>ids.has(l.id));const all=arr.every(l=>l.star);arr.forEach(l=>l.star=!all);toast(all?'İşaret kaldırıldı.':'★ İşaretlendi.')},
  async folder(ids){const items=[['(klasörsüz)',()=>{S.lib.forEach(l=>{if(ids.has(l.id))l.folder=''});finish('Klasörden çıkarıldı')}],...S.libFolders.map(f=>[f,()=>{S.lib.forEach(l=>{if(ids.has(l.id))l.folder=f});finish('Klasöre eklendi: '+f)}]),['＋ Yeni klasör…',async()=>{const v=await ask('Klasör adı');if(v&&v.trim()){if(!S.libFolders.includes(v.trim()))S.libFolders.push(v.trim());S.lib.forEach(l=>{if(ids.has(l.id))l.folder=v.trim()});finish('Klasöre eklendi: '+v.trim())}}]];pickMenu('Klasöre ekle',items)},
  async group(ids){const t=await ask('Grup etiketi (# olmadan)');if(!t)return;const tg=t.replace(/#/g,'').trim();S.lib.forEach(l=>{if(ids.has(l.id))l.tags=((l.tags||'')+' '+tg).trim()});finish('Gruplandı: #'+tg)}}
};
function pickMenu(title,items){kd(d=>{d.append(el('h3',{textContent:title}));items.forEach(([l,f])=>d.append(el('div',{className:'item',textContent:l,style:'padding:9px 10px;cursor:pointer;border-radius:8px',onclick:()=>{closeKd();f()}})));d.append(el('div',{className:'acts'},btn('Vazgeç',closeKd)))})}
function finish(msg){save();if(msg)toast(msg);exitSel();refresh()}
function refresh(){try{if(view.mode==='kutuphane')renderLibrary();else if(typeof renderList==='function')renderList();else setMode(view.mode)}catch(e){}}
function bar(){let b=$('#mbar');if(!MS.surf){b&&b.remove();return}if(!b){b=el('div',{id:'mbar'});document.body.append(b)}b.textContent='';const S_=SURF[MS.surf],ids=MS.ids;
 const B=(t,f)=>b.append(btn(t,f));b.append(el('b',{textContent:ids.size+' seçili'}));
 B('Tümünü seç',()=>{document.querySelectorAll(S_.sel).forEach(c=>{const i=S_.id(c);i&&ids.add(i)});paint()});
 B('Sil',()=>{if(!ids.size)return;if(!confirm(ids.size+' öğe silinsin mi?'))return;S_.del(ids);finish('Silindi.')});
 B('Grupla…',()=>ids.size&&S_.group(ids));B('İşaretle',()=>{if(!ids.size)return;S_.mark(ids);finish()});B('Klasöre ekle…',()=>ids.size&&S_.folder(ids));B('Vazgeç',exitSel)}
function paint(){document.querySelectorAll('.msel-on').forEach(c=>c.classList.remove('msel-on'));if(MS.surf){const S_=SURF[MS.surf];document.querySelectorAll(S_.sel).forEach(c=>{if(MS.ids.has(S_.id(c)))c.classList.add('msel-on')})}bar()}
function exitSel(){MS.surf=null;MS.ids.clear();document.body.classList.remove('msel-mode');paint()}
function toggle(c,key){const id=SURF[key].id(c);if(!id)return;MS.surf=key;document.body.classList.add('msel-mode');MS.ids.has(id)?MS.ids.delete(id):MS.ids.add(id);if(!MS.ids.size){exitSel();return}paint()}
// kütüphane kartlarına id yaz
{const o=window.renderLibrary;window.renderLibrary=function(){o.apply(this,arguments);const items=libFiltered();document.querySelectorAll('#library .lc').forEach((c,i)=>{if(items[i]){c.dataset.lid=items[i].id;if(items[i].star){const b=c.querySelector('.lb2 b');if(b&&!b.textContent.startsWith('★'))b.textContent='★ '+b.textContent}}});if(MS.surf==='lib')paint()}}
// uzun basma / tıklama
let tm=null,sx=0,sy=0,lp=false;
const keyOf=t=>t.closest?(t.closest('#library .lc')?'lib':null):null;
document.addEventListener('pointerdown',e=>{const k=keyOf(e.target);if(!k||(e.button&&e.button!==0))return;const c=e.target.closest(SURF[k].sel);sx=e.clientX;sy=e.clientY;lp=false;clearTimeout(tm);tm=setTimeout(()=>{lp=true;if(navigator.vibrate)navigator.vibrate(30);toggle(c,k)},550)},true);
document.addEventListener('pointermove',e=>{if(tm&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){clearTimeout(tm);tm=null}},true);
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,()=>{clearTimeout(tm);tm=null},true));
document.addEventListener('click',e=>{const k=keyOf(e.target);if(lp){lp=false;if(k){e.stopPropagation();e.preventDefault();return}}
 if(MS.surf&&k===MS.surf&&!e.target.closest('#mbar')){e.stopPropagation();e.preventDefault();toggle(e.target.closest(SURF[k].sel),k)}},true);
document.addEventListener('contextmenu',e=>{if(keyOf(e.target)&&MS.surf)e.preventDefault()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&MS.surf)exitSel()});

})();
