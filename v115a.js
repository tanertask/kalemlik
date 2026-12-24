'use strict';
// ===== 1.15: yan panelleri gizle/göster, eşitleme göçü, kapatırken kaydet sorusu =====
(()=>{
function init(){S.ui=S.ui||{};
// --- 1) Eşitleme: otomatik varsayılan KAPALI (bir kez sıfırla) ---
try{if(!S.ui.mig115){S.ui.g=S.ui.g||{};S.ui.g.auto=false;S.ui.mig115=1;save()}}catch(e){}
setTimeout(apply,100)}
{const st=start;start=function(){const r=st.apply(this,arguments);init();return r}}
// --- 2) Not listesi ve sağ panel: Kıvılcım paneli gibi saklanır ---
document.head.append(el('style',{textContent:`
body.nolist #list,body.nolist #g-list{display:none!important}
body.noinfo #info,body.noinfo #g-info{display:none!important}
.edgeTab{position:fixed;z-index:34;top:var(--spt,150px);writing-mode:vertical-rl;padding:12px 7px;background:var(--paper);color:var(--ink);border:1px solid var(--line);box-shadow:0 4px 12px #0003;font-size:12.5px;cursor:pointer}
#tabList{left:0;border-radius:0 10px 10px 0;border-left:0}#tabInfo{right:0;border-radius:10px 0 0 10px;border-right:0}
.edgeHide{position:absolute;bottom:8px;z-index:5;width:22px;height:22px;padding:0;line-height:20px;font-size:14px;border-radius:50%;opacity:.7}
.edgeHide:hover{opacity:1}#hideList{right:4px}#hideInfo{left:4px}
@media(max-width:820px){.edgeTab,.edgeHide{display:none!important}}
`}));
const tl=el('button',{id:'tabList',className:'edgeTab',textContent:'☰ Notlar',title:'Not listesini göster',onclick:()=>setP('list',false)});
const ti=el('button',{id:'tabInfo',className:'edgeTab',textContent:'ℹ Ayrıntılar',title:'Sağ paneli göster',onclick:()=>setP('info',false)});
document.body.append(tl,ti);
function setP(w,hide){S.ui[w+'Hide']=!!hide;apply();try{save()}catch(e){}}
function apply(){document.body.classList.toggle('nolist',!!S.ui.listHide);document.body.classList.toggle('noinfo',!!S.ui.infoHide);tl.hidden=!S.ui.listHide;ti.hidden=!S.ui.infoHide;
 const L=$('#list'),I=$('#info');
 if(L&&!$('#hideList')){L.style.position=L.style.position||'relative';L.prepend(el('button',{id:'hideList',className:'edgeHide',textContent:'‹',title:'Not listesini gizle',onclick:()=>setP('list',true)}))}
 if(I&&!$('#hideInfo')){I.style.position=I.style.position||'relative';I.prepend(el('button',{id:'hideInfo',className:'edgeHide',textContent:'›',title:'Sağ paneli gizle',onclick:()=>setP('info',true)}))}
 window.dispatchEvent(new Event('resize'))}
{const s0=show;show=function(){s0.apply(this,arguments);if(!$('#hideList')||!$('#hideInfo'))apply()}}
// --- 3) Kapatırken "kaydedilsin mi?" ---
const base={};let cur=null,busy=false;
const liveHtml=p=>{const ed=$('#editor');return(ed&&view.page===p.id&&(view.mode==='belge'||view.mode==='yazi'))?ed.innerHTML:p.html};
const pg=id=>S.pages.find(x=>x.id===id);
function mark(){const p=view.page&&pg(view.page);if(!p||(base[p.id]&&cur===p.id))return;cur=p.id;base[p.id]={h:p.html||'',t:p.title||''}}
window.__markSaved=()=>{const p=view.page&&pg(view.page);if(p)base[p.id]={h:liveHtml(p)||'',t:p.title||''}};
{const s0=show;show=function(){s0.apply(this,arguments);setTimeout(mark,50)}}
function dirty(){if(S.ui.askSaveOff||!cur)return null;const p=pg(cur);if(!p||p.kind!=='belge'||p.enc||p.deleted||!base[cur])return null;
 if(window.__isEmptyPage&&__isEmptyPage(p))return null;
 const h=liveHtml(p)||'';return(h!==base[cur].h||(p.title||'')!==base[cur].t)?p:null}
window.__dirty=()=>({cur,b:base[cur]&&base[cur].h.length,d:!!dirty()});
function ask3(p,go){if(busy)return;busy=true;kd(d=>{d.append(el('h3',{textContent:'Kaydedilsin mi?'}),el('p',{textContent:'“'+(p.title||'Başlıksız')+'” belgesinde değişiklik var.'}),
 el('label',{style:'display:block;margin:6px 0;font-size:12.5px'},el('input',{type:'checkbox',id:'noAskSave'}),' Bir daha sorma (Dosya sekmesinden yeniden açılır)'),
 el('div',{style:'display:flex;gap:8px;justify-content:flex-end;margin-top:10px'},
  btn('Kaydetme',()=>{p.html=base[p.id].h;p.title=base[p.id].t;if(view.page===p.id){const ed=$('#editor');if(ed)ed.innerHTML=p.html;const t=$('#title');if(t)t.value=p.title}save();fin(false)}),
  btn('İptal',()=>fin(true)),
  btn('Kaydet',()=>{if(view.page===p.id){const ed=$('#editor');if(ed)p.html=ed.innerHTML}p.updated=Date.now();save();fin(false)})));
 function fin(cancel){if($('#noAskSave')?.checked){S.ui.askSaveOff=true}busy=false;closeKd();delete base[p.id];cur=null;if(!cancel)go()}})}
function guard(name){const o=window[name]||eval(name);const w=function(){const a=arguments,self=this;const next=a[0];
  const p=dirty();
  if(!p||(name==='openPage'&&next===cur)||(name==='newKind'&&arguments[1]))return o.apply(self,a);
  if(name==='setMode'&&['belge','yazi','tuval'].includes(next))return o.apply(self,a);
  ask3(p,()=>o.apply(self,a));return};return w}
openPage=guard('openPage');setMode=guard('setMode');newKind=guard('newKind');
addEventListener('beforeunload',e=>{if(dirty()){e.preventDefault();e.returnValue=''}});
// Dosya sekmesi: ayar düğmesi
{const f=window.RIBMORE=window.RIBMORE||{};const o=f['Dosya'];
 f['Dosya']=function(body,A,p){o&&o(body,A,p);A(el('span',{className:'grp'},el('button',{className:'rb',title:'Belgeden çıkarken “kaydedilsin mi?” sor',textContent:S.ui.askSaveOff?'Çıkışta sor: kapalı':'Çıkışta sor: açık',onclick:e=>{S.ui.askSaveOff=!S.ui.askSaveOff;e.target.textContent=S.ui.askSaveOff?'Çıkışta sor: kapalı':'Çıkışta sor: açık';save()}})))}}
})();
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'&&view.page){e.preventDefault();try{save()}catch(x){}window.__markSaved&&__markSaved();toast('Kaydedildi.')}},true);
