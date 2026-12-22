// 1.12.1: çöp kutusu geri yükleme
(function(){
document.head.append(el('style',{textContent:'#list .rest{margin-left:6px;padding:2px 8px;font-size:12px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);cursor:pointer;flex:none}.lrow .rest{position:relative;z-index:2}'}));
function restore(ids){let n=0;const t=Date.now();S.pages.forEach(p=>{if(p.deleted&&ids.has(p.id)){p.deleted=false;p.updated=t;n++}});save();renderList();try{show()}catch(e){}toast(n+' not geri yüklendi.')}
window.restoreTrash=restore;
const o=renderList;renderList=function(){o.apply(this,arguments);if(view.filter!=='trash')return;
 const l=$('#list');if(!l)return;
 l.querySelectorAll('.lrow,.card').forEach(r=>{if(!r._pid||r.querySelector('.rest'))return;const id=r._pid;
  r.append(el('button',{className:'rest',title:'Geri yükle',textContent:'↩ Geri yükle',onclick:e=>{e.stopPropagation();e.preventDefault();restore(new Set([id]))}}))});
 const bar=document.getElementById('trashbar');if(bar&&!bar.querySelector('.restall')){const b=btn('↩ Tümünü geri yükle',()=>{const ids=new Set(S.pages.filter(p=>p.deleted).map(p=>p.id));if(!ids.size){toast('Çöp kutusu boş.');return}restore(ids)});b.classList.add('restall');bar.insertBefore(b,bar.lastChild)}};
// çöp kutusundaki açık sayfanın üstüne geri yükle şeridi
const s0=show;show=function(){s0.apply(this,arguments);document.getElementById('trashpg')?.remove();const p=page&&page();if(!p||!p.deleted)return;const ed=document.getElementById('editor');if(!ed||!ed.parentNode)return;
 const b=el('div',{id:'trashpg',style:'background:#fde8e8;color:#7a1c1c;padding:8px 12px;border-radius:10px;margin:6px 0;display:flex;gap:10px;align-items:center;font-size:13px'},el('span',{style:'flex:1',textContent:'🗑 Bu not çöp kutusunda.'}),btn('↩ Geri yükle',()=>restore(new Set([p.id]))));ed.parentNode.insertBefore(b,ed)};
})();
