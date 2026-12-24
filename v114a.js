'use strict';
// ================= 1.14: boş sayfalar kaydolmaz + gerçek Ribbon düzeni =================
(()=>{
// ---------- 1) Boş sayfa kaydedilmez ----------
const KNOWN=['id','nb','kind','title','html','tags','created','updated','doc','strokes','pinned','pin','order','mode','fav','deleted','draw','bg','refs'];
function isEmpty(p){
 if(!p||p.enc||p.deleted||p.fav||p.pin||p.pinned)return false;
 if((p.title||'').trim()||String(p.tags||'').trim())return false;
 if(Object.keys(p).some(k=>!KNOWN.includes(k)&&p[k]))return false;
 if((p.strokes&&p.strokes.length)||p.bg||p.draw)return false;
 if((p.refs&&p.refs.length))return false;
 const d=document.createElement('div');d.innerHTML=p.html||'';
 return !d.textContent.replace(/\u00a0/g,' ').trim()&&!d.querySelector('img,table,video,audio,iframe,svg,canvas,hr,.pbk,input,a,.toc,.bib,.idx,.lof')}
function sweep(includeCurrent){if(typeof S==='undefined'||!S||!S.pages)return;let n=0;const keep=(view&&['belge','yazi','tuval','cizim'].includes(view.mode))?view.page:null;
 for(let i=S.pages.length-1;i>=0;i--){const p=S.pages[i];if(!includeCurrent&&p.id===keep)continue;if(Date.now()-(p.created||p.updated||0)<4000)continue;if(isEmpty(p)){S.pages.splice(i,1);n++}}
 if(n){try{save()}catch(e){}if(typeof renderList==='function'&&!includeCurrent)try{renderList()}catch(e){}}return n}
window.__sweepEmpty=sweep;window.__isEmptyPage=isEmpty;
{const s0=show;show=function(){s0();setTimeout(()=>sweep(false),60)}}
{const st0=start;start=function(){st0();setTimeout(()=>sweep(false),900)}}
addEventListener('pagehide',()=>sweep(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)sweep(true)});
// ---------- 2) Ribbon: gruplar altta etiketli, sığmayanlar "Diğer ▾" açılır panelinde ----------
document.head.append(el('style',{textContent:`
#ribbon{overflow:visible!important}
#ribbon .rbody{display:flex!important;flex-wrap:nowrap!important;overflow:visible!important;align-items:stretch!important;gap:0!important;padding:4px 8px 0!important;min-height:104px}
#ribbon .rbody>.grp{display:flex!important;flex-direction:column;align-items:stretch!important;flex:none;padding:0 9px;border-right:1px solid var(--line)}
#ribbon .rbody>.grp:last-child{border-right:0}
#ribbon .gc{display:grid;grid-auto-flow:column;grid-template-rows:repeat(2,34px);gap:3px 4px;align-content:center;align-items:center;flex:1;padding:3px 0}
#ribbon .gl{text-align:center;font-size:11px;color:var(--muted);padding:1px 0 4px;white-space:nowrap}
#ribbon .rbody>.sep{display:none}
#ribbon .rbody>.gmore{align-self:center;margin-left:6px}
#ribpop{position:fixed;z-index:80;background:var(--paper);border:1px solid var(--line);border-radius:12px;box-shadow:0 14px 40px #0006;padding:8px 10px;max-width:min(96vw,760px);max-height:70vh;overflow:auto}
#ribpop .grp{display:flex;flex-direction:column;padding:6px 4px;border-bottom:1px solid var(--line)}#ribpop .grp:last-child{border-bottom:0}
#ribpop .gc{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:4px 0}
#ribpop .gl{font-size:11px;color:var(--muted)}
#ribpop .rb{display:inline-flex;gap:5px;padding:5px 8px;border:1px solid transparent;background:transparent;box-shadow:none;height:32px}
#ribpop .rb:hover{background:var(--sel)}#ribpop .rb .lbl{display:none;font-size:12.5px}#ribpop .rb.wl .lbl{display:inline}
`}));
const pop=el('div',{id:'ribpop',hidden:true});pop.style.cssText='';document.body.append(pop);
function closePop(){pop.hidden=true}
document.addEventListener('mousedown',e=>{if(!pop.hidden&&!e.target.closest('#ribpop,.gmore'))closePop()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePop()});
const NAMES=[[/Geri al/,'Geri al'],[/Paragraf stili/,'Stiller'],[/Yazı tipi/,'Yazı tipi'],[/Kalın/,'Biçim'],[/Yazı rengi/,'Renk'],[/Madde işareti/,'Liste'],[/Yeni belge/,'Belge'],[/Kaydet/,'Kaydet'],[/Yazdır/,'Yazdır'],[/Tablo/,'Tablolar'],[/Notlara bağlan/,'Bağlantılar'],[/Sayfa sonu/,'Sayfa'],[/Sayfa boyutu/,'Sayfa Yapısı'],[/Üstbilgi/,'Üstbilgi'],[/PDF/,'Dışa aktar'],[/İçindekiler/,'İçindekiler'],[/Dipnot/,'Dipnotlar'],[/Kaynakları/,'Alıntılar'],[/Bul ve/,'Gözden geçir'],[/Yazım/,'Yazım'],[/Kelime/,'Araçlar'],[/Uzaklaştır/,'Yakınlık'],[/A4 sayfa/,'Sayfa'],[/Odak/,'Odak'],[/Okuma/,'Görünümler']];
const guess=g=>{const t=[...g.querySelectorAll('.gc>*')].slice(0,3).map(c=>(c.title||c.textContent||'')).join('/');const m=NAMES.find(n=>n[0].test(t));return m?m[1]:''};
const labelOf=g=>{const f=g.firstElementChild;return(f&&f.classList.contains('cl')&&!f.children.length&&f.textContent.trim())?f:null};
function relayout(){const body=$('#ribbon .rbody');if(!body||$('#ribbon').hidden)return;closePop();pop.textContent='';
 // sahipsiz çocukları gruba topla
 let loose=null;[...body.children].forEach(c=>{if(c.classList.contains('grp')||c.classList.contains('sep')||c.classList.contains('gmore')){loose=null;return}if(!loose){loose=el('div',{className:'grp'});body.insertBefore(loose,c)}loose.append(c)});
 const groups=[...body.querySelectorAll(':scope>.grp')];
 groups.forEach(g=>{if(g.querySelector(':scope>.gc'))return;const lb=labelOf(g);let name=lb?lb.textContent.trim():'';if(lb)lb.remove();if(!name)name=guess(g);const gc0=el('div',{className:'gc'});while(g.firstChild)gc0.append(g.firstChild);g.append(gc0);if(!name)name=guess(g);g.textContent='';const gc=gc0;g.append(gc,el('div',{className:'gl',textContent:name||'\u00a0'}));g.dataset.name=name});
 // boş grupları at
 groups.forEach(g=>{if(!g.querySelector('.gc').children.length)g.remove()});
 // sığmayanları "Diğer" paneline taşı
 const avail=body.clientWidth-16;let moved=[];const live=()=>[...body.querySelectorAll(':scope>.grp')];
 const tot=()=>live().reduce((a,g)=>a+g.getBoundingClientRect().width,0)+(moved.length?84:0);
 while(live().length>1&&tot()>avail){moved.unshift(live().pop());pop.prepend(moved[0])}
 if(moved.length){const more=el('button',{className:'gmore',textContent:'Diğer ▾',title:'Sığmayan komutlar',onclick:e=>{if(!pop.hidden)return closePop();const r=more.getBoundingClientRect();pop.hidden=false;pop.style.top=(r.bottom+4)+'px';pop.style.left=Math.max(8,Math.min(innerWidth-pop.offsetWidth-8,r.right-pop.offsetWidth))+'px'}});body.append(more)}}
{const h=window.ribHook;window.ribHook=function(){h&&h();relayout()}}
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if($('#ribbon')&&!$('#ribbon').hidden&&window.YZ)YZ.buildRibbon()},250)});
})();
// ---------- 3) Aşama 2 başlangıcı: otomatik kurtarma anlık görüntüleri ----------
(()=>{
const KEY='kl-recov',MAX=8;
const rd=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}};
function snap(){try{const p=page&&page();if(!p||p.kind!=='belge'||p.enc||(window.__isEmptyPage&&__isEmptyPage(p)))return;const ed=$('#editor');const html=ed&&view.page===p.id?ed.innerHTML:p.html;const r=rd(),a=r[p.id]=r[p.id]||[];if(a.length&&a[a.length-1].h===html)return;a.push({t:Date.now(),h:html,n:p.title||''});while(a.length>MAX)a.shift();
 const ids=Object.keys(r);while(JSON.stringify(r).length>3e6&&ids.length){delete r[ids.shift()]}localStorage.setItem(KEY,JSON.stringify(r))}catch(e){}}
setInterval(snap,60000);addEventListener('pagehide',snap);
window.__recovList=id=>(rd()[id]||[]).slice().reverse();
window.__recovDlg=()=>{const p=page();if(!p)return;const a=__recovList(p.id);kd(d=>{d.append(el('h3',{textContent:'Otomatik kurtarma — '+(p.title||'Başlıksız')}));
 if(!a.length)d.append(el('p',{textContent:'Bu belge için henüz anlık görüntü yok (her dakika otomatik alınır).'}));
 a.forEach(x=>{const div=document.createElement('div');div.innerHTML=x.h;d.append(el('div',{style:'display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)'},el('span',{style:'flex:1',textContent:new Date(x.t).toLocaleString('tr-TR')+' · '+(div.textContent.trim().length)+' karakter'}),btn('Geri yükle',()=>{if(!confirm('Belge bu anlık görüntüye döndürülsün? (Şimdiki hali de ayrıca saklanır)'))return;snap();p.html=x.h;p.updated=Date.now();save();closeKd();openPage(p.id)})))});
 d.append(el('div',{style:'margin-top:10px'},btn('Kapat',()=>closeKd())))})};
// Dosya sekmesine düğme
const f=window.RIBMORE=window.RIBMORE||{};const o=f['Dosya'];
f['Dosya']=function(body,A,p){o&&o(body,A,p);A(el('span',{className:'grp'},el('button',{className:'rb',title:'Otomatik kurtarma anlık görüntüleri',textContent:'Kurtarma',onclick:()=>__recovDlg()})))};
})();
