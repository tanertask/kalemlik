'use strict';
// ===== 1.16: Menü paneli, yeni logo, üst sekmeler, bulut hesapları, renkli satırlar, Ajanda merkezi =====
(()=>{
const DESK='(min-width:821px)';
const LOGO=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3c42"/><stop offset="1" stop-color="#121317"/></linearGradient><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4d6da"/><stop offset="1" stop-color="#8c9097"/></linearGradient><g id="ar"><polygon points="256,50 230,128 256,110 282,128" fill="#c9ccd1"/><polygon points="256,86 244,122 256,113 268,122" fill="#e8731a"/></g><g id="nt"><g stroke="#2b2c31" stroke-width="3" fill="none"><path d="M0 0L26 -14M0 0L22 26M0 0L-26 10M26 -14L22 26M0 0L-6 -34M26 -14L-6 -34M-26 10L-8 38M22 26L-8 38"/></g><circle cx="0" cy="0" r="9" fill="#e8731a"/><circle cx="26" cy="-14" r="8" fill="#c9ccd1" stroke="#2b2c31" stroke-width="3"/><circle cx="22" cy="26" r="8" fill="#e8731a"/><circle cx="-26" cy="10" r="8" fill="#c9ccd1" stroke="#2b2c31" stroke-width="3"/><circle cx="-6" cy="-34" r="7" fill="#e8731a"/><circle cx="-8" cy="38" r="7" fill="#c9ccd1" stroke="#2b2c31" stroke-width="3"/></g></defs>
<rect x="14" y="14" width="484" height="484" rx="112" fill="url(#bg)" stroke="#ffffff30" stroke-width="3"/>
<circle cx="256" cy="256" r="176" fill="none" stroke="#c9ccd1" stroke-width="9" stroke-dasharray="230 40 230 40 230 40 230 40" transform="rotate(-36 256 256)"/>
<circle cx="256" cy="256" r="158" fill="none" stroke="#e8731a" stroke-width="6" stroke-dasharray="200 48.2 200 48.2 200 48.2 200 48.2" transform="rotate(-36 256 256)"/>
<g transform="translate(0 0)"><use href="#ar"/><use href="#ar" transform="rotate(90 256 256)"/><use href="#ar" transform="rotate(180 256 256)"/><use href="#ar" transform="rotate(270 256 256)"/></g>
<g stroke="#c9ccd1" stroke-width="8" stroke-linecap="round"><path d="M110 108l50 50M160 108l-50 50M352 108l50 50M402 108l-50 50M110 372l40 40M150 372l-40 40M362 372l40 40M402 372l-40 40" transform="translate(0 4)"/></g>
<path d="M138 168V340Q196 352 256 358Q316 352 374 340V168" fill="none" stroke="#e8731a" stroke-width="9" stroke-linejoin="round"/>
<path d="M126 344Q256 380 386 344" fill="none" stroke="#e8731a" stroke-width="9" stroke-linecap="round"/>
<path d="M152 174L250 186V334L152 322Z" fill="url(#pg)"/><path d="M360 174L262 186V334L360 322Z" fill="url(#pg)"/>
<use href="#nt" transform="translate(200 250)"/><use href="#nt" transform="translate(312 250) scale(-1 1)"/>
<path d="M256 334l-13 22 13 10 13-10z" fill="#e8731a"/><circle cx="256" cy="352" r="4" fill="#1a1b1f"/></svg>`;
const logoURL=()=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(LOGO);
window.__LOGO_SVG=LOGO;
function ui(){S.ui=S.ui||{};return S.ui}
// ---------- stil ----------
document.head.append(el('style',{textContent:`
@media ${DESK}{
 header #menubar,header #bSticky,header #bSettings,header .inmenu,header #bLook,header #bTheme,header #bBackup,header #bRestore{display:none!important}
 header>b{display:flex;align-items:center;gap:0;cursor:pointer;padding:0 6px 0 0}
 header>b .logo{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;background:none!important;box-shadow:none!important;margin:0}
 header>b .logo img{width:34px;height:34px;object-fit:contain;display:block}
 header #search{order:90;margin-left:8px}header #status,header #bSync{order:80}header .sp{order:70}
 #modes [data-mode]{display:none!important}
 #modetabs{display:flex;gap:2px;margin-left:6px;order:10}
 #modetabs button{background:transparent;border:0;color:var(--hfg,#fff);padding:7px 12px;border-radius:9px;font-weight:600;font-size:13.5px;box-shadow:none;white-space:nowrap}
 #modetabs button:hover{background:#ffffff26}#modetabs button.on{background:#fff;color:#2b2f5a}
}
@media (max-width:820px){#modetabs,#menuTab,#menuPanel,#hubbar{display:none!important}}
#menuTab{position:fixed;right:0;bottom:150px;z-index:36;writing-mode:vertical-rl;padding:12px 7px;border-radius:10px 0 0 10px;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-right:0;box-shadow:-4px 4px 12px #0003;font-size:12.5px;cursor:pointer}
body.menuOpen #menuTab,body.menuOpen #sparkPanel,body.menuOpen #sparkTab{display:none!important}
#menuPanel{position:fixed;right:0;top:56px;bottom:0;width:min(360px,94vw);z-index:60;background:var(--paper);color:var(--ink);border-left:1px solid var(--line);box-shadow:-10px 0 30px #0004;display:flex;flex-direction:column}
#menuPanel .mh{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line)}
#menuPanel .mh b{flex:1;font-size:15px}
#menuPanel .mq{padding:8px 12px 4px}#menuPanel .mq input{width:100%}
#menuPanel .mb{flex:1;overflow:auto;padding:4px 10px 24px}
#menuPanel .qk{display:flex;flex-wrap:wrap;gap:6px;padding:6px 2px 8px}
#menuPanel details{border:1px solid var(--line);border-radius:10px;margin:7px 0;background:var(--panel,transparent)}
#menuPanel summary{cursor:pointer;padding:9px 12px;font-weight:600;font-size:13.5px;list-style:none;user-select:none}
#menuPanel summary::-webkit-details-marker{display:none}
#menuPanel summary::after{content:'▾';float:right;opacity:.6}details:not([open])>summary::after{content:'▸'}
#menuPanel .mi{display:block;width:100%;text-align:left;border:0;background:transparent;box-shadow:none;padding:7px 14px;font-size:13px;border-radius:0;color:inherit}
#menuPanel .mi:hover{background:var(--sel,#0001)}
#menuPanel .row{display:flex;align-items:center;gap:8px;padding:6px 14px;font-size:13px;flex-wrap:wrap}
#menuPanel .row .sp{flex:1}
#menuPanel .acc{padding:8px 14px;border-top:1px solid var(--line);font-size:13px}
#menuPanel .acc:first-of-type{border-top:0}
#menuPanel .acc small{display:block;color:var(--muted);margin:2px 0 6px}
#menuPanel .acc .ab{display:flex;gap:6px;flex-wrap:wrap}
#hubbar{display:flex;gap:4px;padding:6px 10px;border-bottom:1px solid var(--line);background:var(--panel,transparent);flex-wrap:wrap}
#hubbar button{padding:5px 12px;border-radius:999px}#hubbar button.on{background:var(--acc,#5468E7);color:var(--onacc,#fff);border-color:transparent}
`}));
// ---------- logo ----------
function applyLogo(){const i=$('header>b .logo');if(!i)return;const src=ui().logo||logoURL();i.textContent='';i.append(el('img',{src,alt:''}));const b=i.parentElement;[...b.childNodes].forEach(n=>{if(n.nodeType===3)n.remove()});b.title='Ana sayfa';b.onclick=()=>setMode('ana')}
window.__applyLogo=applyLogo;
async function pickLogo(){const f=el('input',{type:'file',accept:'image/*',onchange:()=>{const file=f.files[0];if(!file)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');const s=Math.min(1,160/Math.max(im.width,im.height));c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ui().logo=c.toDataURL('image/png');save();applyLogo();toast('Logo değişti.')};im.onerror=()=>toast('Görsel açılamadı.');im.src=r.result};r.readAsDataURL(file)}});f.click()}
// ---------- üst sekmeler ----------
function buildTabs(){if($('#modetabs'))return;const h=$('header');if(!h)return;const T=[['ana','Ana sayfa'],['belge','Belge'],['tuval','Tuval'],['harita','Zihin haritası'],['pano','Pano & Bağlantılar'],['kutuphane','Koleksiyon']];
 const box=el('div',{id:'modetabs'});T.forEach(([m,n])=>{const bb=el('button',{textContent:n,onclick:()=>{const b=$('#modes [data-mode='+m+']');b?b.click():setMode(m)}});bb.dataset.m=m;box.append(bb)});
 const logo=h.querySelector(':scope>b');logo?logo.after(box):h.prepend(box);syncTabs()}
function syncTabs(){const m=view.mode==='baglanti'?'pano':view.mode==='yazi'?'belge':view.mode;document.querySelectorAll('#modetabs button').forEach(b=>b.classList.toggle('on',b.dataset.m===m&&!['today','reminders','time'].includes(view.filter)||(false)));
 if(['ajanda','gorev'].includes(view.mode)||['today','reminders','time'].includes(view.filter)&&!['ana','kutuphane','tuval','harita','pano'].includes(view.mode))document.querySelectorAll('#modetabs button').forEach(b=>b.classList.remove('on'))}
// ---------- Ajanda merkezi ----------
function buildHub(){let h=$('#hubbar');if(!h){const w=$('#work');if(!w)return;h=el('div',{id:'hubbar'});w.prepend(h)}
 const f=view.filter,inHub=['ajanda','gorev'].includes(view.mode)||['today','reminders','time'].includes(f)&&!['ana','kutuphane','tuval','harita','pano'].includes(view.mode);
 h.hidden=!inHub;if(!inHub)return;h.textContent='';
 const cur=view.mode==='gorev'?'gorev':view.mode==='ajanda'?'tak':f;
 [['tak','📅 Takvim',()=>setMode('ajanda')],['gorev','✅ Görevler',()=>setMode('gorev')],['today','🎯 Bugünün işleri',()=>pick('today')],['reminders','🔔 Hatırlatmalar',()=>pick('reminders')],['time','🧭 Zaman çizgisi',()=>pick('time')]]
  .forEach(([k,n,fn])=>h.append(el('button',{textContent:n,className:cur===k?'on':'',onclick:fn})))}
// ---------- sol kenar: Ana sayfa / Koleksiyon / Görevler / zaman öğeleri kalksın ----------
const GONE=/^(Ana sayfa|Koleksiyon|Görevler|Bugünün işleri|Hatırlatmalar|Zaman çizgisi)\b/;
function trimSide(){const s=$('#side');if(!s)return;[...s.children].forEach(c=>{const t=(c.title||c.textContent||'').trim();if(GONE.test(t))c.remove()})}
{const r0=renderSide;renderSide=function(){const r=r0.apply(this,arguments);trimSide();return r}}
// ---------- renkli satırlar ----------
const PAL={canli:['#D6336C','#1C7ED6','#2F9E44','#E8590C','#7048E8','#0C8599'],koyu:['#A61E4D','#1864AB','#2B8A3E','#C2410C','#5F3DC4','#0B7285'],pastel:['#FF8FB1','#74C0FC','#8CE99A','#FFC078','#B197FC','#66D9E8']};
function rainbow0(){let st=$('#rbStyle');if(!st){st=el('style',{id:'rbStyle'});document.head.append(st)}
 const on=!!ui().rainbow;document.body.classList.toggle('rainbow',on);if(!on){st.textContent='';return}
 const P=PAL[ui().rbpal]||PAL.canli;let c='';P.forEach((col,i)=>{const k=`${P.length}n+${i+1}`;c+=`body.rainbow #editor>:nth-child(${k}),body.rainbow #editor li:nth-child(${k}){color:${col}}`});st.textContent=c}
window.__rainbow=rainbow0;const rainbow=()=>window.__rainbow();
// ---------- bulut hesapları ----------
const G=()=>{const u=ui();return u.g=u.g||{}};
function accountsBox(){const box=el('div',{});
 const draw=()=>{box.textContent='';const g=G();
  const row=(name,state,btns)=>box.append(el('div',{className:'acc'},el('b',{textContent:name}),el('small',{textContent:state}),el('div',{className:'ab'},...btns)));
  const st=g.on?('Bağlı'+(g.last?' · son eşitleme '+new Date(g.last).toLocaleString('tr-TR'):'')):(g.cid?'Bağlı değil (kimlik kayıtlı)':'Hesap eklenmemiş');
  const btns=[];
  btns.push(btn(g.on?'Hesabı değiştir':'Hesap ekle',async()=>{if(g.cid&&window.gConnect){try{toast('Google girişi bekleniyor…');await gConnect();toast('✓ Hesap bağlandı.')}catch(e){toast('⚠ '+(e.message||e))}draw()}else{gSettings()}}));
  if(g.on)btns.push(btn('Şimdi eşitle',()=>gSyncNow()));
  btns.push(btn('Ayarlar…',()=>gSettings()));
  if(g.on||g.cid)btns.push(btn('Hesabı çıkar',()=>{if(!confirm('Google hesabı bu programdan çıkarılsın mı? Notların bu cihazda kalır; Drive’daki kopya silinmez.'))return;g.on=false;g.tok=null;g.refresh=null;g.fileId=null;g.rmt=null;g.last=null;if(confirm('Kayıtlı Client ID / secret de silinsin mi?')){g.cid='';g.secret=undefined}save();draw();toast('Hesap çıkarıldı.')}));
  row('☁ Google Drive',st,btns);
  const auto=el('input',{type:'checkbox',checked:g.auto===true,onchange:e=>{g.auto=e.target.checked;save()}});
  const every=el('input',{type:'number',min:1,max:1440,value:g.every||10,style:'width:64px',onchange:e=>{g.every=Math.max(1,Math.min(1440,+e.target.value||10));save()}});
  box.append(el('div',{className:'row'},el('label',{},auto,' Otomatik eşitle'),el('span',{className:'sp'}),el('label',{},'her ',every,' dk')));
  box.append(el('div',{className:'acc'},el('b',{textContent:'OneDrive · Dropbox · iCloud'}),el('small',{textContent:'Henüz desteklenmiyor. Şimdilik yalnız Google Drive bağlanabilir.'})))};
 draw();return box}
// ---------- menü paneli ----------
const panel=el('div',{id:'menuPanel',hidden:true});
const tab=el('button',{id:'menuTab',textContent:'☰ Menü',title:'Menü panelini aç',onclick:()=>openMenu(true)});
document.body.append(panel,tab);
function openMenu(v){document.body.classList.toggle('menuOpen',v);panel.hidden=!v;if(v)renderMenu();ui().menuOpen=v}
const RULES=[['✨ Yeni oluştur',/^(Belge|Çizim|Görev|Etkinlik|Yapışkan not|Proje planı|Şablondan belge|Alarm|Alarmlarım|Harita|Kitap okuma|Yapay zekâ ile|Girintili|⇄|Dosya aç)/],
['📎 Ekle ve bağla',/Süsleme|Koleksiyondan ekle|Web bağlantı|Mantar pano|Ana sayfa \(raf\)|Serbest alan|PDF \/ dosya|Bağlantı kur|Dosya ekle|Etiket ekle|Nesne seç/],
['✏️ Düzenle ve not işlemleri',/^Geri al|^Yinele|Sayfa ayarları|Kitap ekle|Şablon galerisi|Arka plan|şablon olarak|Parola|hatırlat/],
['🔁 Dönüştür ve dışa aktar',/çevir|birleştir|PDF metnini|Arşivle|PDF \/ Yazdır|Word|Markdown|OCR|PDF çalışma/],
['🔎 Keşfet',/Bağlantı haritası|Benzer notlar|Eski sürümler|Tüm görevler|^Ara\b/],
['🖥 Görünüm',/Odak modu|Bölünmüş|Alt paneli|Sağ paneli|Simge kütüphanesi|Arayüz yazı/],
['🛠 Sistem ve yedek',/eşitle|Drive|Google|Yedek|senkron|Piyasa|telefona|Tarayıcı eklentisi|Yapay zekâ anahtarı|Çöp kutusu|Ayarlar/]];
function collect(){const seen=new Set(),groups=RULES.map(r=>[r[0],[]]);groups.push(['📂 Diğer',[]]);
 Object.keys(MENUS).forEach(k=>{let it=[];try{it=MENUS[k]()||[]}catch(e){}it.forEach(x=>{if(!Array.isArray(x)||typeof x[1]!=='function')return;const lab=String(x[0]);if(seen.has(lab)||/^⚙ Ayarlar/.test(lab))return;seen.add(lab);
  let gi=RULES.findIndex(r=>r[1].test(lab));if(gi<0)gi=groups.length-1;groups[gi][1].push(x)})});return groups}
function qk(label,fn){return btn(label,()=>{fn()})}
function renderMenu(){panel.textContent='';const q=el('input',{placeholder:'Komut ara…',oninput:()=>fill(q.value.trim().toLowerCase())});
 panel.append(el('div',{className:'mh'},el('b',{textContent:'☰ Menü'}),btn('✕',()=>openMenu(false),'Kapat')),el('div',{className:'mq'},q));
 const body=el('div',{className:'mb'});panel.append(body);
 function fill(f){body.textContent='';
  body.append(el('div',{className:'qk'},qk('⚙ Ayarlar',()=>{openMenu(false);openSettings()}),qk('🌓 Tema',()=>$('#bTheme').click()),qk('🎨 Renk ve simge',()=>{openMenu(false);$('#bLook').click()}),qk('💾 Yedek al',()=>$('#bBackup').click()),qk('📥 Yedek yükle',()=>$('#bRestore').click())));
  if(!f){
   const d1=el('details',{open:true},el('summary',{textContent:'☁ Bulut hesapları'}),accountsBox());body.append(d1);
   const rb=el('input',{type:'checkbox',checked:!!ui().rainbow,onchange:e=>{ui().rainbow=e.target.checked;save();rainbow()}});
   const pal=el('select',{onchange:e=>{ui().rbpal=e.target.value;save();rainbow()}},...Object.entries(window.__PNAME||{canli:'Canlı',koyu:'Koyu',pastel:'Pastel (koyu temada)'}).map(([v,n])=>el('option',{value:v,textContent:n,selected:(ui().rbpal||'canli')===v})));
   body.append(el('details',{open:true},el('summary',{textContent:'🎨 Görünüm özellikleri'}),
    el('div',{className:'row'},el('label',{},rb,' 🌈 Renkli satırlar (her madde farklı renk)')),el('div',{className:'row'},'Renk takımı ',pal),el('div',{className:'row'},btn('🌈 Renkli yazı aracı… (kelime / harf / degrade)',()=>{openMenu(false);window.__rbDialog&&__rbDialog()})),
    el('div',{className:'row'},btn('Logoyu görselle değiştir…',pickLogo),btn('Varsayılan logo',()=>{delete ui().logo;save();applyLogo()}))))}
  collect().forEach(([name,items])=>{const its=f?items.filter(x=>String(x[0]).toLowerCase().includes(f)):items;if(!its.length)return;
   const d=el('details',{open:!!f},el('summary',{textContent:name+' ('+its.length+')'}));its.forEach(x=>d.append(el('button',{className:'mi',textContent:x[0],onclick:()=>{openMenu(false);setTimeout(()=>x[1](),30)}})));body.append(d)})}
 fill('')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden&&!document.querySelector('dialog[open]'))openMenu(false)});
// ---------- başlat ----------
function init(){ui();applyLogo();buildTabs();rainbow();buildHub();trimSide();syncTabs();if(ui().menuOpen&&false)openMenu(true)}
{const st=start;start=function(){const r=st.apply(this,arguments);init();return r}}
{const s0=show;show=function(){s0.apply(this,arguments);try{buildTabs();syncTabs();buildHub()}catch(e){}}}
})();
document.addEventListener('mousedown',e=>{const p=$('#menuPanel');if(p&&!p.hidden&&!e.target.closest('#menuPanel,#menuTab,dialog'))document.body.classList.remove('menuOpen'),p.hidden=true},true);
