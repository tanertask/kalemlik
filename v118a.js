'use strict';
// ===== 1.18: tek satır sade şerit, odak düğmesi, Ctrl+tekerlek yalnız çalışma alanı, yazı tipi seçici, arayüz yazı tipi =====
(()=>{
function ui(){S.ui=S.ui||{};return S.ui}
const EXTRA=['Permanent Marker','Short Stack','Gochi Hand'];
const ALLF=()=>{if(window.YZ){EXTRA.forEach(f=>{if(!YZ.DFONTS.includes(f))YZ.DFONTS.splice(YZ.DFONTS.indexOf('Amatic SC')+1,0,f)})}return window.YZ?YZ.DFONTS:[]};
ALLF();
if(window.__DOODLE)EXTRA.forEach(f=>__DOODLE.push(f));
document.head.append(el('style',{textContent:`
/* ---- tek satır, sade şerit (tüm genişliklerde) ---- */
#ribbon .rbody{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden!important;align-items:stretch!important;min-height:0!important;padding:2px 4px 0!important;gap:0!important;scrollbar-width:thin}
#ribbon .rbody>.grp{flex:none!important;padding:0 4px!important;border-bottom:0!important;border-right:1px solid var(--line)}
#ribbon .gc{display:grid!important;grid-auto-flow:column!important;grid-template-rows:repeat(var(--gr,2),24px)!important;grid-auto-columns:max-content!important;gap:1px 1px!important;padding:1px 0!important;align-content:start!important}
#ribbon .gc>*{white-space:nowrap!important;min-width:0;line-height:1.1}
#ribbon .gl{font-size:9.5px!important;padding:0!important;line-height:1.1;opacity:.7;text-align:center}
#ribbon .gc button,#ribbon .gc .rb{height:24px!important;min-height:0!important;padding:0 4px!important;font-size:12px!important;display:inline-flex;align-items:center;justify-content:center;gap:3px;width:auto}
#ribbon .gc button.only,#ribbon .gc button.wl,#ribbon .gc button.wl.only{width:24px!important;padding:0!important;max-width:none!important}
#ribbon .gc button.wl .lbl,#ribbon .gc button .lbl{display:none!important}
#ribbon .gc button.txt{width:auto!important;padding:0 6px!important}
#ribbon .gc button svg.ic{width:15px!important;height:15px!important}
#ribbon .gc select,#ribbon .gc .fpick{height:24px!important;padding:0 2px!important;font-size:12px!important;width:76px!important;max-width:76px!important}
#ribbon .gc .fpick{border:1px solid var(--line);border-radius:7px;background:var(--paper);text-align:left;overflow:hidden;text-overflow:ellipsis;display:inline-block;line-height:22px;padding:0 6px!important;color:inherit}
#ribbon .gc input[type=color]{width:22px;height:22px;padding:0}
#ribbon .cl{font-size:12px}
#fpop{position:fixed;z-index:300;width:250px;max-height:380px;display:flex;flex-direction:column;background:var(--paper,#fff);border:1px solid var(--line);border-radius:12px;box-shadow:0 10px 30px #0004;padding:6px}
#fpop input{margin-bottom:4px;padding:5px 8px;border:1px solid var(--line);border-radius:8px}
#fpop .fl{overflow:auto;flex:1}
#fpop .fl div{padding:5px 8px;border-radius:7px;cursor:pointer;font-size:17px;white-space:nowrap}
#fpop .fl div:hover{background:var(--soft,#eef)}
#bFocus{order:85;margin-left:6px;flex:none}header>#search{order:90}
body.focus #bFocus{background:var(--accent,#7048E8);color:#fff}
`}));
// ---- şerit sadeleştirme ----
const T=b=>(b.title||b.textContent||'').trim();
function tabName(){const b=document.querySelector('#ribbon .rtabs button.on');return b?b.textContent.trim():''}
function minimal(){const body=$('#ribbon .rbody');if(!body||$('#ribbon').hidden)return;const tab=tabName();
 const gc=g=>g.querySelector(':scope>.gc');
 // sekmeler arası tekrar eden genel düğmeler
 body.querySelectorAll('.gc button').forEach(b=>{const t=T(b);if(/^Harf büyüklüğünü/.test(t)&&tab!=='Giriş')b.remove();else if(/^Arka plan$/.test(t)&&tab!=='Sayfa düzeni')b.remove();else if(/^(Siyah|Kırmızı|Mavi|Yeşil|Turuncu) yazı$/.test(t))b.remove()});
 // Giriş: ikinci "Stiller" grubunu birincisine birleştir
 const gs=[...body.querySelectorAll(':scope>.grp')];
 if(tab==='Giriş'){const st=gs.filter(g=>g.dataset.name==='Stiller');if(st.length>1){st.slice(1).forEach(g=>{[...gc(g).children].forEach(c=>{if(c.tagName==='SELECT'||(c.title==='Stiller'&&c.tagName!=='BUTTON'))c.remove();else gc(st[0]).append(c)});g.remove()})}
  gs.forEach(g=>{if(!g.dataset.name||g.dataset.name==='-'){const t=[...gc(g).children].map(T).join('/');if(/Sola|Ortala/.test(t)){g.dataset.name='Hizalama';g.querySelector('.gl').textContent='Hizalama'}}})}
 // aynı komut bir sekmede ikinci kez geçiyorsa teke indir
 const seen=new Set();body.querySelectorAll('.gc>*').forEach(c=>{if(c.tagName==='SELECT'||c.tagName==='INPUT'||c.classList.contains('fpick')||c.classList.contains('cl'))return;const t=T(c);if(!t)return;if(seen.has(t))c.remove();else seen.add(t)});
 body.querySelectorAll(':scope>.grp').forEach(g=>{const c=gc(g);if(!c||!c.children.length){g.remove();return}const n=c.children.length;c.style.setProperty('--gr',n<2?1:2)});
 // metin etiketli düğmeler: simgeleşmemişse kısa metin olarak kalsın
 body.querySelectorAll('.gc button').forEach(b=>{if(!b.querySelector('svg.ic')&&!b.classList.contains('dot')&&!b.classList.contains('cs'))b.classList.add('txt')});
 fontPick()}
// ---- yazı tipi seçici ----
function closeF(){const p=$('#fpop');if(p)p.remove()}
function fontList(cb,cur){closeF()}
function openFonts(anchor,pickFn,withDefault){closeF();const r=anchor.getBoundingClientRect();
 const lst=el('div',{className:'fl'});const q=el('input',{placeholder:'Yazı tipi ara…'});
 const draw=()=>{lst.textContent='';const f=q.value.trim().toLowerCase();if(withDefault&&!f)lst.append(el('div',{textContent:'Varsayılan',style:'font-size:14px;opacity:.7',onmousedown:e=>{e.preventDefault();pickFn('');closeF()}}));(()=>{let last='';const ord=window.__FORD||(x=>x);ord(ALLF().filter(n=>!f||n.toLowerCase().includes(f))).forEach(n=>{const c=window.__FCAT?__FCAT(n):'';if(c!==last){last=c;if(c)lst.append(el('div',{textContent:c,style:'font-size:11px;font-weight:700;opacity:.6;padding:6px 8px 2px;cursor:default'}))}lst.append(el('div',{textContent:n,style:'font-family:"'+n+'",sans-serif',onmousedown:e=>{e.preventDefault();pickFn(n);closeF()}}))})})()};
 q.oninput=draw;draw();const p=el('div',{id:'fpop'},q,lst,el('div',{textContent:'＋ Yazı tipi yükle…',style:'padding:6px 8px;border-top:1px solid var(--line);cursor:pointer;font-size:13px;color:var(--accent,#5468E7)',onmousedown:e=>{e.preventDefault();closeF();window.__fontManager&&__fontManager()}}));document.body.append(p);
 p.style.left=Math.min(r.left,innerWidth-262)+'px';p.style.top=Math.min(r.bottom+4,innerHeight-p.offsetHeight-8)+'px';setTimeout(()=>q.focus(),0);
 setTimeout(()=>document.addEventListener('mousedown',function h(e){if(!p.contains(e.target)){closeF();document.removeEventListener('mousedown',h)}}),0)}
function fontPick(){document.querySelectorAll('#ribbon .gc select[title="Yazı tipi"]').forEach(s=>{const b=el('button',{className:'fpick',title:'Yazı tipi',textContent:'Yazı tipi ▾',onmousedown:e=>e.preventDefault(),onclick:()=>{const rg=saveRange();openFonts(b,n=>{if(!n)return;YZ.focusEd();if(rg){const s=getSelection();s.removeAllRanges();s.addRange(rg)}YZ.css(0);YZ.exec('fontName',n)})}});s.replaceWith(b)})}
{const h=window.ribHook;window.ribHook=function(){h&&h.apply(this,arguments);try{minimal()}catch(e){console.error(e)}}}
window.__openFonts=openFonts;
// şerit yatay kaydırma (tekerlek)
document.addEventListener('wheel',e=>{const rb=e.target.closest&&e.target.closest('#ribbon .rbody');if(rb&&!e.ctrlKey&&rb.scrollWidth>rb.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){rb.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
// ---- Ctrl+tekerlek: yalnız çalışma alanı ----
let zt=0;
document.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const t=e.target;if(!t.closest)return;
 if(t.closest('#scroll,#sheet,#editor')&&view.mode==='belge'){const p=page();if(!p)return;const cur=Math.round((p.doc&&p.doc.zoom)||100);const nz=Math.max(40,Math.min(250,cur+(e.deltaY<0?10:-10)));if(nz===cur)return;p.doc=Object.assign({},p.doc||{},{zoom:nz});clearTimeout(zt);zt=setTimeout(()=>{save();window.__setCfg&&__setCfg({zoom:nz})},60)}
},{passive:false,capture:true});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','-','=','0'].includes(e.key)&&!e.target.closest('input,textarea,[contenteditable=true]'))e.preventDefault()},true);
// ---- Odak düğmesi sağ üst ----
function focusBtn(){document.querySelectorAll('header button[title="Panelleri gizle / göster"]').forEach(b=>b.remove());if($('#bFocus'))return;const h=$('header');if(!h)return;const b=btn('Odak',()=>document.body.classList.toggle('focus'),'Odak modu (menüleri gizle / göster)');b.id='bFocus';b.innerHTML=(svg('maximize')||'')+'<span class="lbl"> Odak</span>';b.title='Odak modu: panelleri gizle / göster';h.append(b)}
// ---- arayüz yazı tipi ----
function applyUiFont(){let st=$('#uifStyle');if(!st){st=el('style',{id:'uifStyle'});document.head.append(st)}const f=ui().uif;st.textContent=f?`body{font-family:"${f}",system-ui,sans-serif}button,input,select,textarea{font-family:inherit}#editor,#editor *{font-family:revert-layer}`:''}
window.__uiFontOld=function(){kd(d=>{d.append(el('h3',{textContent:'🔤 Arayüz yazı tipi'}),el('p',{style:'font-size:12px;opacity:.7',textContent:'Menüler, listeler ve düğmeler için. Belge yazısı etkilenmez.'}));
 const l=el('div',{style:'max-height:360px;overflow:auto;border:1px solid var(--line);border-radius:10px'});
 const row=(n,v)=>l.append(el('div',{textContent:n,style:'padding:7px 10px;cursor:pointer;font-size:18px;'+(v?'font-family:"'+v+'"':'')+(ui().uif===v||(!ui().uif&&!v)?';background:var(--soft,#eef)':''),onclick:()=>{ui().uif=v;save();applyUiFont();closeKd();toast('Arayüz yazı tipi: '+n)}}));
 row('Varsayılan (Segoe UI)','');ALLF().forEach(n=>row(n,n));d.append(l,el('div',{className:'acts',style:'margin-top:8px'},btn('Kapat',closeKd)))})};
{const st=start;start=function(){const r=st.apply(this,arguments);setTimeout(()=>{focusBtn()},80);return r}}
})();
