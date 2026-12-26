'use strict';
// ===== 1.19: başlık hizalama, boşluk temizleme + otomatik düzen, koyu tema yazı kontrastı, etiket balonu =====
(()=>{
function ui(){S.ui=S.ui||{};return S.ui}
const pg=()=>{try{return page()}catch(e){return null}};
const ED=()=>$('#editor');
document.head.append(el('style',{textContent:`
#editor [data-cx]{color:var(--ink)!important;-webkit-text-fill-color:currentColor!important}
#sheet{position:relative}
#sheet #tags.ball{position:absolute;top:10px;right:46px;width:auto!important;max-width:44%;min-width:110px;padding:4px 12px!important;border-radius:16px;background:var(--panel);border:1px solid var(--line)!important;color:var(--blue);font-size:12.5px;box-shadow:0 2px 8px #0002;z-index:7;height:auto}
#sheet #tagX{position:absolute;top:12px;right:16px;z-index:7;width:24px;height:24px;padding:0;border-radius:50%;font-size:12px;line-height:22px}
#sheet #tagAdd{position:absolute;top:10px;right:16px;z-index:7;padding:3px 10px;border-radius:14px;font-size:12px;opacity:.75}
#sheet #tags.ball[hidden]{display:none}
`}));
// ---- başlık hizalama ----
let lastF='';
document.addEventListener('focusin',e=>{const t=e.target;lastF=t.id==='title'?'title':(t.closest&&t.closest('#editor'))?'editor':lastF});
function titleAlign(v){const p=pg(),t=$('#title');if(!p||!t)return;p.titleAlign=v;t.style.textAlign=v||'';save()}
document.addEventListener('click',e=>{if(lastF!=='title')return;const b=e.target.closest&&e.target.closest('#ribbon button,#textbar button');if(!b)return;const m={Sola:'left',Ortala:'center','Sağa':'right'}[(b.title||'').trim()];if(!m)return;e.stopImmediatePropagation();e.preventDefault();titleAlign(m)},true);
// ---- boşluk temizleme ----
const BLK='P,DIV,LI,H1,H2,H3,H4,H5,H6,BLOCKQUOTE,TD,TH';
const firstT=n=>{const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);return w.nextNode()};
const lastT=n=>{const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let x,l=null;while(x=w.nextNode())l=x;return l};
const isEmpty=b=>!b.textContent.replace(/[\s\u200b\u00a0]/g,'')&&!b.querySelector('img,table,svg,canvas,hr,video,audio,iframe,input,.deco,mark');
function clean(root){const before=root.textContent.length;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const ts=[];let n;while(n=w.nextNode())ts.push(n);
 ts.forEach(t=>{if(t.parentElement.closest('pre,code'))return;t.data=t.data.replace(/[ \t\u00a0\u2000-\u200a]{2,}/g,' ')});
 root.querySelectorAll(BLK).forEach(b=>{if(b.closest('pre'))return;const f=firstT(b);if(f)f.data=f.data.replace(/^[ \u00a0\t]+/,'');const l=lastT(b);if(l)l.data=l.data.replace(/[ \u00a0\t]+$/,'')});
 root.querySelectorAll('br+br+br').forEach(b=>b.remove());
 const kids=[...root.children];let prev=false;kids.forEach(b=>{if(!BLK.split(',').includes(b.tagName)){prev=false;return}if(isEmpty(b)){if(prev)b.remove();prev=true}else prev=false});
 // baştaki ve sondaki boş bloklar
 while(root.firstElementChild&&BLK.split(',').includes(root.firstElementChild.tagName)&&isEmpty(root.firstElementChild)&&root.children.length>1)root.firstElementChild.remove();
 while(root.lastElementChild&&BLK.split(',').includes(root.lastElementChild.tagName)&&isEmpty(root.lastElementChild)&&root.children.length>1)root.lastElementChild.remove();
 return before-root.textContent.length}
function cleanSpaces(scope){const ed=ED();if(!ed)return toast('Önce bir belge açın.');const s=getSelection();
 if(scope!=='all'&&s.rangeCount&&!s.isCollapsed&&ed.contains(s.anchorNode)){const box=document.createElement('div');box.append(s.getRangeAt(0).cloneContents());const n=clean(box);ed.focus();document.execCommand('insertHTML',false,box.innerHTML);toast(n>0?'Seçimdeki '+n+' fazla boşluk temizlendi.':'Seçimde fazla boşluk yoktu.')}
 else{const n=clean(ed);ed.dispatchEvent(new Event('input',{bubbles:true}));toast(n>0?'Belgedeki '+n+' fazla boşluk temizlendi.':'Fazla boşluk bulunamadı.')}}
window.__cleanSpaces=cleanSpaces;
// ---- otomatik düzen (yazarken) ----
const AF=()=>ui().af||(ui().af={dbl:false,cap:false,quote:false});
const TRU=s=>s.toLocaleUpperCase('tr');
let busy=false;
function beforeCaret(){const s=getSelection();if(!s.rangeCount||!s.isCollapsed)return null;const r=s.getRangeAt(0),n=r.startContainer;if(n.nodeType!==3)return null;return{n,o:r.startOffset,t:n.data.slice(0,r.startOffset)}}
document.addEventListener('input',e=>{if(busy)return;const ed=ED();if(!ed||!ed.contains(e.target)||e.inputType!=='insertText'||!e.data||e.data.length!==1)return;const af=AF();if(!af.dbl&&!af.cap&&!af.quote)return;const c=beforeCaret();if(!c)return;
 busy=true;try{
  if(af.dbl&&e.data===' '&&/ $/.test(c.t.slice(0,-1))){document.execCommand('delete')}
  else if(af.quote&&e.data==='"'){const open=!c.t.slice(0,-1).length||/[\s(\[{—-]$/.test(c.t.slice(0,-1));document.execCommand('delete');document.execCommand('insertText',false,open?'“':'”')}
  else if(af.cap&&/\p{Ll}/u.test(e.data)){const pre=c.t.slice(0,-1);if(/(^|[.!?…]\s+)$/.test(pre)&&(pre.length||!c.n.previousSibling)){document.execCommand('delete');document.execCommand('insertText',false,TRU(e.data))}}
 }finally{busy=false}},true);
function afDialog(){kd(d=>{const af=AF();const row=(k,t,sub)=>el('label',{style:'display:flex;gap:8px;align-items:flex-start;margin:8px 0'},el('input',{type:'checkbox',checked:!!af[k],onchange:e=>{af[k]=e.target.checked;save()}}),el('span',{},el('b',{textContent:t}),el('div',{textContent:sub,style:'font-size:12px;opacity:.7'})));
 d.append(el('h3',{textContent:'✨ Otomatik düzen'}),el('div',{style:'font-size:12px;opacity:.75',textContent:'Yazarken kendiliğinden uygulanır. Kapatınca durur.'}),
  row('dbl','Çift boşluğu tek yap','Art arda iki boşluk yazılamaz'),row('cap','Cümle başını büyük harf yap','Nokta, ünlem, soru işaretinden sonra (Türkçe i → İ)'),row('quote','Tırnakları düzelt','" yerine “ ” yazılır'),
  el('div',{style:'margin-top:10px;font-weight:600',textContent:'Tek seferlik temizlik'}),
  el('div',{className:'acts',style:'flex-wrap:wrap'},btn('🧹 Seçimdeki boşlukları temizle',()=>{closeKd();setTimeout(()=>cleanSpaces('sel'),30)}),btn('🧹 Tüm belgeyi temizle',()=>{closeKd();setTimeout(()=>cleanSpaces('all'),30)}),btn('Kapat',closeKd)))})}
window.__afDialog=afDialog;
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.shiftKey&&(e.key||'').toLowerCase()==='b'){e.preventDefault();cleanSpaces('sel')}},true);
// şerit düğmeleri
{const f=window.RIBMORE=window.RIBMORE||{};const o=f['Giriş'];f['Giriş']=function(body,A,p){o&&o(body,A,p);
 const b1=el('button',{className:'rb',title:'Fazla boşlukları sil (seçimde, seçim yoksa tüm belgede) · Ctrl+Shift+B',textContent:'🧹',onmousedown:e=>e.preventDefault(),onclick:()=>cleanSpaces('sel')});
 const b2=el('button',{className:'rb',title:'Otomatik düzen seçenekleri',textContent:'✨',onmousedown:e=>e.preventDefault(),onclick:afDialog});
 const b3=el('button',{className:'rb',title:'Başlığı ortala / sola al',textContent:'⎯',onmousedown:e=>e.preventDefault(),onclick:()=>{const p=pg();titleAlign(p&&p.titleAlign==='center'?'left':'center')}});
 A(el('span',{className:'grp'},b1,b2,b3,el('span',{className:'cl',textContent:'Düzen'})))}}
// ---- koyu/açık tema yazı kontrastı ----
const probe=document.createElement('span');
function lum(c){const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])}
const rgb=s=>{const m=String(s).match(/[\d.]+/g);return m?m.slice(0,3).map(Number):[0,0,0]};
function bgOf(n){while(n){const c=getComputedStyle(n).backgroundColor,m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>.5))return rgb(c);n=n.parentElement}return[255,255,255]}
function fixContrast(){const ed=ED();if(!ed)return;const bg=lum(bgOf(ed));document.body.append(probe);
 ed.querySelectorAll('[style*="color"],font[color]').forEach(n=>{{const bgEl=n.closest('[style*="background"]');if(bgEl&&ed.contains(bgEl)&&!/transparent|none/.test(bgEl.style.background+bgEl.style.backgroundColor)&&!bgEl.hasAttribute('data-rb')){n.removeAttribute('data-cx');return}}if(n.hasAttribute('data-rb')&&/transparent|rgba\(0, 0, 0, 0\)/.test(n.style.webkitTextFillColor||''))return;const val=n.style.color||n.getAttribute('color');if(!val)return;probe.style.color='';probe.style.color=val;const c=lum(rgb(getComputedStyle(probe).color));const L1=Math.max(bg,c)+.05,L2=Math.min(bg,c)+.05;if(L1/L2<2.4)n.setAttribute('data-cx','1');else n.removeAttribute('data-cx')});probe.remove()}
window.__fixContrast=fixContrast;
let ft=0;const later=()=>{clearTimeout(ft);ft=setTimeout(()=>{try{fixContrast()}catch(e){}},350)};
document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#editor'))later()},true);
{const a=window.applyLook;if(a){window.applyLook=function(){const r=a.apply(this,arguments);later();return r};try{applyLook=window.applyLook}catch(e){}}}
// ---- etiket balonu + başlık hizası: sayfa açılınca uygula ----
function paintPage(){const p=pg(),t=$('#title'),tg=$('#tags'),sh=$('#sheet');if(!p||!sh)return;
 if(t)t.style.textAlign=p.titleAlign||'';
 if(!tg)return;const on=['belge','yazi'].includes(view.mode);tg.classList.toggle('ball',on);
 sh.querySelectorAll('#tagX,#tagAdd').forEach(x=>x.remove());
 if(!on)return;
 if(p.tagsHide){tg.hidden=true;sh.append(el('button',{id:'tagAdd',textContent:'🏷 + Etiket',title:'Etiket balonunu göster',onclick:()=>{p.tagsHide=false;save();paintPage();setTimeout(()=>tg.focus(),30)}}))}
 else{tg.hidden=false;sh.append(el('button',{id:'tagX',textContent:'✕',title:'Etiket balonunu kaldır (sonra yeniden eklenebilir)',onclick:()=>{p.tagsHide=true;save();paintPage()}}))}}
{const s0=show;show=function(){const r=s0.apply(this,arguments);setTimeout(()=>{try{paintPage();fixContrast()}catch(e){console.error(e)}},120);return r}}
})();
