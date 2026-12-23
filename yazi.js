'use strict';
// ================= 1.6: Hızlı Not, Belge, not listesi, alt panel, kenar menü =================
(()=>{
const WRITING=['yazi','belge','tuval'];
const kindOf=p=>{const k=p.kind||'not';return k==='not'?'belge':k};
const fits=(p,m)=>m==='yazi'?kindOf(p)==='not':m==='belge'?kindOf(p)==='belge':m==='tuval'?(kindOf(p)==='tuval'||!!p.bg||!!p.draw||!!(p.strokes&&p.strokes.length)):true;
const modeFor=p=>kindOf(p)==='belge'?'belge':kindOf(p)==='tuval'?'tuval':'yazi';
const SECTION={yazi:'Belgeler',belge:'Belgeler',tuval:'Çizimler'};
const KIND_ICON={not:'⚡',belge:'📄',tuval:'✏️'};
window.kindOf=kindOf;window.modeFor=modeFor;window.fitsMode=fits;

// ---------- veri ----------
const normalize0=normalize;
normalize=function(){normalize0();
 S.lib=S.lib||[];S.libFolders=S.libFolders||[];S.projects=S.projects||[];S.cork=S.cork||{};
 S.pages.forEach(p=>{if(!p.kind)p.kind=p.bg?'tuval':'belge'});
 if(!S.ui.home)S.ui.home={style:'raf',type:'hepsi',sort:'upd'};if(!S.ui.libView)S.ui.libView={type:'hepsi',folder:'',tag:''};
};

// ---------- üst çubuk: bölüm düğmeleri ----------
{const m=$('#modes'),yazi=m.querySelector('[data-mode=yazi]');yazi.hidden=true;yazi.style.display='none';
 const mk=(k,n,t)=>{const b=el('button',{textContent:n,title:t||'',onclick:()=>setMode(k)});b.dataset.mode=k;return b};
 m.prepend(mk('ana','Ana sayfa','Tüm notlarınız kitap rafında'));
 $('#modes [data-mode=baglanti]').after(mk('kutuphane','Koleksiyon','Kaydettiğiniz siteler ve görseller'));
 MODS.push(['kutuphane','Koleksiyon']);
 $('#work').append(el('div',{id:'home',hidden:true}),el('div',{id:'library',hidden:true}),el('div',{id:'empty',hidden:true}));
 MODES.ana=['#home',()=>renderHome()];MODES.kutuphane=['#library',()=>renderLibrary()]}

// ---------- bölüm mantığı ----------
const vp0=visiblePages;
visiblePages=function(){const l=vp0();if(view.q||!WRITING.includes(view.mode))return l;return l.filter(p=>fits(p,view.mode))};
setMode=function(m){stopRec();view.mode=m;
 if(WRITING.includes(m)){const p=page();if(!p||!fits(p,m)||(p.deleted&&view.filter!=='trash'))view.page=(visiblePages()[0]||{}).id||null}
 show()};
openPage=function(id){const p=S.pages.find(x=>x.id===id);view.page=id;redo=[];
 if(p){if(!(WRITING.includes(view.mode)&&fits(p,view.mode)))view.mode=modeFor(p)}else if(!WRITING.includes(view.mode))view.mode='yazi';
 show()};
pick=function(f,nb){view.filter=f;view.q='';$('#search').value='';if(nb)view.nb=nb;
 if(!WRITING.includes(view.mode)&&view.mode!=='ana')view.mode='ana';
 if(WRITING.includes(view.mode))view.page=(visiblePages()[0]||{}).id||null;show()};
function newKind(kind){view.q='';$('#search').value='';view.filter='nb';if(!S.notebooks.some(n=>n.id===view.nb))view.nb=S.notebooks[0].id;
 if(kind==='not')kind='belge';const p=addPage({nb:view.nb,kind,title:'',html:'<p><br></p>'});if(kind==='belge')p.doc={mode:(S.ui&&S.ui.newDocMode)||'ser'};view.mode=modeFor(p);openPage(p.id);
 setTimeout(()=>{(kind==='belge'?$('#title'):$('#editor')).focus()},30);return p}
window.newKind=newKind;
newPage=function(){newKind(view.mode==='tuval'?'tuval':'belge')};
function toKind(p,kind){if(kind==='not')kind='belge';p.kind=kind;p.updated=Date.now();save();view.mode=modeFor(p);show();toast(kind==='belge'?'Belgeye dönüştürüldü.':kind==='not'?'Hızlı nota dönüştürüldü.':'Çizime dönüştürüldü.')}
window.toKind=toKind;
$('#search').addEventListener('input',()=>{const m=view.mode;if(view.q&&!WRITING.includes(m)&&m!=='ana'&&m!=='kutuphane'){view.mode='ana';show();return}
 if(m==='ana')renderHome();else if(m==='kutuphane')renderLibrary()});

// başlıksız notlar ilk satırdan ad alır
{const first=p=>p.enc?'':String(p.html||'').slice(0,700).replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim().slice(0,46);
 window.titleOf=function(p){return p.title||first(p)||'Başlıksız'}}

// ---------- stil ----------
document.head.append(el('style',{textContent:`
#empty{flex:1;display:grid;place-content:center;text-align:center;gap:12px;color:var(--muted)}
#empty h2{margin:0;color:var(--ink)}
#qbar,#ribbon{flex:none}
#qbar{background:var(--paper);border-bottom:1px solid var(--line);padding:6px 14px;gap:4px}
#qbar .sep,#ribbon .sep{width:1px;align-self:stretch;background:var(--line);margin:3px 6px}
#qbar .cs{width:20px;height:20px;padding:0;border-radius:50%;border:2px solid var(--paper);box-shadow:0 0 0 1px var(--line)}
#qbar .sp{flex:1}
/* Hızlı Not: karalama defteri */
body.hizli #scroll{background:var(--bg)}
body.hizli #sheet{max-width:920px;padding:34px 40px 48px 84px;border-radius:6px 6px 16px 16px;position:relative;margin-top:10px;
 background-color:var(--pad);background-image:linear-gradient(90deg,transparent 62px,#d9606055 62px,#d9606055 64px,transparent 64px),repeating-linear-gradient(transparent 0,transparent 31px,var(--rule) 31px,var(--rule) 32px);background-attachment:local;background-position:0 12px}
body.hizli #sheet::before{content:'';position:absolute;top:-12px;left:20px;right:20px;height:22px;background:radial-gradient(circle at 10px 11px,var(--ink) 4px,transparent 5px) 0 0/30px 22px repeat-x;opacity:.55;pointer-events:none}
body.hizli #title{font-size:22px;font-weight:700;height:32px;padding:0}
body.hizli #tags{height:32px;padding:0;font-size:13px}
body.hizli #editor{line-height:32px;font-size:16.5px;min-height:520px;font-family:var(--ed-font,inherit)}
body.hizli #editor p,body.hizli #editor ul,body.hizli #editor ol,body.hizli #editor h1,body.hizli #editor h2,body.hizli #editor h3{margin:0}
body.hizli #editor h1,body.hizli #editor h2,body.hizli #editor h3{line-height:32px;font-size:19px}
body.hizli #editor ul,body.hizli #editor ol{padding-left:24px}
body.hizli #editor li.todo{list-style:none;margin-left:-22px}
body.hizli #editor td{padding:0 8px}
#links{margin-top:34px}
body.belge #links,body.hizli #links.empty{display:none}
/* Belge: Word benzeri editör */
body.belge #scroll{background:var(--desk);padding:26px 26px 80px}
body.belge #sheet.a4,body.belge #sheet.inf{border:0;box-shadow:none}
body.belge #sheet.a4{width:var(--pw,794px);max-width:none;min-height:0;padding:var(--pm,96px);background:transparent;border-radius:0;position:relative;isolation:isolate}
body.belge #sheet.a4>#title,body.belge #sheet.a4>#tags,body.belge #sheet.a4>#editor{position:relative;z-index:1}
body.belge #sheet.inf{width:min(1040px,100%);max-width:none;min-height:70vh;padding:56px 76px;border-radius:6px;background:var(--paper);font-family:Calibri,"Segoe UI",sans-serif}
body.belge #editor{font-family:Calibri,"Segoe UI",sans-serif;font-size:15px;line-height:1.55;min-height:0}
body.belge #title{font-size:28px;font-family:Calibri,"Segoe UI",sans-serif}
.pgbg{position:absolute;left:0;right:0;background:var(--paper);box-shadow:0 2px 14px #0000002e;z-index:0;pointer-events:none;border-radius:2px}
.pghf{position:absolute;z-index:1;left:0;right:0;text-align:center;font-size:11.5px;color:var(--muted);pointer-events:none;font-family:Calibri,"Segoe UI",sans-serif}
.pghf.h{text-align:left;padding:0 var(--pm,96px)}.pghf.f{padding:0 var(--pm,96px);display:flex;justify-content:space-between}
.pbk{height:0;border-top:2px dashed var(--line);margin:12px 0;position:relative;clear:both}
.pbk::after{content:'Sayfa sonu';position:absolute;top:-9px;left:50%;transform:translateX(-50%);background:var(--paper);padding:0 8px;font-size:11px;color:var(--muted)}
#editor img.pdfpg{box-shadow:0 2px 10px #0003;border-radius:2px}
#ribbon{background:var(--paper);border-bottom:1px solid var(--line)}
#ribbon .rtabs{display:flex;gap:2px;padding:4px 12px 0;background:var(--panel)}
#ribbon .rtabs button{border:0;background:transparent;border-radius:8px 8px 0 0;padding:6px 14px;box-shadow:none}
#ribbon .rtabs button.on{background:var(--paper);color:var(--blue);font-weight:600}
#ribbon .rtabs .sp{flex:1}#ribbon .stat{align-self:center;color:var(--muted);font-size:12.5px;padding-right:6px}
#ribbon .rbody{display:flex;flex-wrap:wrap;align-items:center;gap:3px;padding:6px 12px;min-height:46px}
#ribbon .rb{display:inline-flex;gap:5px;padding:5px 8px;border:1px solid transparent;background:transparent;box-shadow:none;height:32px}
#ribbon .rb:hover{background:var(--sel)}#ribbon .rb.on{background:var(--sel);border-color:var(--blue);color:var(--blue)}
#ribbon .rb .lbl{display:none;font-size:12.5px}#ribbon .rb.wl .lbl,body.ip-yazi #ribbon .rb .lbl{display:inline}
#ribbon select{height:32px;padding:2px 8px;max-width:150px}#ribbon input[type=color]{width:30px;height:28px;padding:1px;border:1px solid var(--line)}
#ribbon .cl{display:inline-flex;align-items:center;gap:2px;color:var(--muted);font-size:12px}
#ribbon .grp{display:inline-flex;align-items:center;gap:3px;flex-wrap:wrap}
#fnd{position:fixed;right:300px;top:150px;z-index:60;background:var(--paper);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 36px #0005;padding:10px 12px;display:flex;flex-direction:column;gap:6px;width:300px}
#fnd .r{display:flex;gap:5px}#fnd input{flex:1;min-width:0}
/* Not listesi */
#list{padding:10px 8px}
#list .lh{display:flex;align-items:center;gap:4px;margin:0 2px 8px}
#list .lh b{flex:1;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#list .lh button{padding:0;width:26px;height:26px;box-shadow:none;border-color:transparent;background:transparent}
#list .lh button.on{background:var(--sel);color:var(--blue)}
#list .lh button svg.ic{width:16px;height:16px}
#list .lrow{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:8px;cursor:pointer;font-size:13.5px}
#list .lrow:hover{background:var(--sel)}#list .lrow.on{background:var(--sel);color:var(--blue);font-weight:600}
#list .lrow i{width:8px;height:8px;border-radius:50%;flex:none}
#list .lrow span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#list .lrow small{color:var(--muted);font-size:11px}
#list .addn{width:26px!important;height:26px!important;background:var(--blue)!important;color:var(--onacc)!important}
#list .addn svg.ic{color:var(--onacc)!important}
#list h4{margin:10px 6px 4px}
/* Alt panel */
#dock{flex:none;display:flex;flex-direction:column;gap:0;padding:0;border-top:1px solid var(--line);background:var(--panel);overflow:hidden}
#dock.min{height:34px!important}
#dock .dh{display:flex;align-items:center;gap:2px;padding:3px 8px;height:34px;flex:none}
#dock .dh button{padding:3px 11px;font-size:12.5px;border-color:transparent;background:transparent;box-shadow:none;height:26px}
#dock .dh button.on{background:var(--sel);color:var(--blue);font-weight:600}
#dock .dh .sp{flex:1}#dock .dh small{color:var(--muted);margin-right:6px}
#dock .db{flex:1;min-height:0;overflow:auto;padding:2px 12px 8px;display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap}
#dock .chip2{display:inline-flex;align-items:center;gap:6px;background:var(--paper);border:1px solid var(--line);border-radius:999px;padding:3px 11px;font-size:12.5px;max-width:220px;cursor:pointer}
#dock .chip2 span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#dock .chip2 i{font-style:normal;color:var(--muted)}
#dock .db canvas{height:calc(var(--h-dock,132px) - 58px);aspect-ratio:16/9;width:auto;border-radius:8px;background:#fff;cursor:pointer;border:1px solid var(--line)}
#dock .thumbs{display:flex;gap:6px}#dock .thumbs img{height:calc(var(--h-dock,132px) - 58px);aspect-ratio:4/3;object-fit:cover;border-radius:8px;cursor:pointer;border:1px solid var(--line)}
#dock .empty{color:var(--muted);font-size:13px;align-self:center}
body.wide #dock{display:none!important}
/* kenar menü */
body #side{padding:10px 8px}
.navh{display:flex;align-items:center;gap:6px;padding:0 6px}
#side .nav small{font-size:11px}
`}));

// ---------- yardımcılar ----------
const ib=(icon,title,fn,on)=>{const b=el('button',{title,onclick:fn,onmousedown:e=>e.preventDefault()});b.innerHTML=svg(icon);b.setAttribute('aria-label',title);if(on)b.classList.add('on');return b};
const inEd=()=>$('#editor').contains(getSelection().anchorNode);
const focusEd=()=>{if(!inEd())$('#editor').focus()};
const css=on=>document.execCommand('styleWithCSS',false,!!on);

// ---------- Hızlı Not araç çubuğu ----------
const qbar=el('div',{className:'bar',id:'qbar',hidden:true});
$('#textbar').after(qbar);
function buildQbar(){qbar.textContent='';
 const add=(icon,t,fn)=>qbar.append(ib(icon,t,fn));
 add('bold','Kalın (Ctrl+B)',()=>exec('bold'));add('italic','İtalik (Ctrl+I)',()=>exec('italic'));add('underline','Altı çizili (Ctrl+U)',()=>exec('underline'));add('highlighter','Vurgula',()=>exec('hiliteColor','#FDE68A'));
 qbar.append(el('span',{className:'sep'}));
 [['#17233B','Siyah'],['#C92A2A','Kırmızı'],['#2F5BD0','Mavi'],['#2B8A3E','Yeşil'],['#D9480F','Turuncu']].forEach(([c,n])=>qbar.append(el('button',{className:'cs',style:'background:'+c,title:n+' yazı',onmousedown:e=>e.preventDefault(),onclick:()=>{css(0);exec('foreColor',c)}})));
 qbar.append(el('span',{className:'sep'}));
 add('list','Madde işareti',()=>exec('insertUnorderedList'));add('square-check','Onay kutusu',()=>exec('insertHTML','<input type="checkbox">&nbsp;'));
 add('clock','Zaman damgası',()=>{focusEd();const t=new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});exec('insertHTML','<b>'+t+'</b>&nbsp;')});
 add('calendar-days','Bugünün tarihi',()=>{focusEd();exec('insertHTML','<b>'+new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'})+'</b>&nbsp;')});
 add('image','Resim ekle',()=>$('#bImg').click());add('mic','Ses kaydı',()=>$('#bRec').click());add('link-2','Web bağlantısı (önizlemeli)',()=>askLinkCard());
 add('bookmark','Koleksiyondan ekle',()=>pickFromLibrary());
 qbar.append(el('span',{className:'sp'}),el('span',{id:'qcount',style:'color:var(--muted);font-size:12.5px;margin-right:8px'}));
 const b1=btn('Çizime geç',()=>{const p=page();if(p){p.draw=true;save();setMode('tuval')}},'Bu notun üstüne kalemle çizin');
 const b2=btn('Belgeye çevir',()=>{const p=page();if(p)toKind(p,'belge')},'Bu notu Word benzeri belge yapar');
 qbar.append(b1,b2);window.qbarHook&&window.qbarHook();
}

// ---------- Belge şeridi (Word benzeri) ----------
const ribbon=el('div',{id:'ribbon',hidden:true},el('div',{className:'rtabs'}),el('div',{className:'rbody'}));
$('#textbar').after(ribbon);
let rtab='Giriş';
const DFONTS=["Lora", "Merriweather", "Playfair Display", "Source Serif 4", "DM Serif Display", "Roboto Slab", "Inter", "Nunito", "Poppins", "Quicksand", "IBM Plex Sans", "Comfortaa", "Caveat", "Patrick Hand", "Kalam", "Amatic SC", "Special Elite", "JetBrains Mono", "Calibri", "Segoe UI", "Arial", "Verdana", "Tahoma", "Trebuchet MS", "Century Gothic", "Corbel", "Candara", "Franklin Gothic", "Bahnschrift", "Georgia", "Cambria", "Times New Roman", "Palatino", "Book Antiqua", "Constantia", "Sitka", "Rockwell", "Consolas", "Courier New", "Segoe Print", "Segoe Script", "Ink Free", "Lucida Handwriting", "Comic Sans MS", "Gabriola", "Impact"];
const SIZES=[8,9,10,11,12,14,16,18,20,24,28,32,36,48,72];
function rb(icon,title,fn,label,on){const b=el('button',{className:'rb'+(label?' wl':'')+(on?' on':''),title,onclick:fn,onmousedown:e=>e.preventDefault()});b.innerHTML=svg(icon);b.append(el('span',{className:'lbl',textContent:label||title}));return b}
const rsel=(opts,fn,title,w)=>{const s=el('select',{title,style:w?'width:'+w+'px':'',onchange:e=>{fn(e.target.value);e.target.selectedIndex=0}},...opts.map(([v,n],i)=>el('option',{value:v,textContent:n,hidden:!i&&false})));return s};
const grp=(...k)=>el('span',{className:'grp'},...k);
const sep=()=>el('span',{className:'sep'});
const cfg=p=>Object.assign({mode:'ser',margin:'normal',num:true,hdr:'',ftr:'',zoom:100},p?.doc||{});
function setCfg(k,v){const p=page();if(!p)return;p.doc=Object.assign(cfg(p),{[k]:v});save();layoutDoc();buildRibbon()}
window.__setCfg=(o)=>{const p=page();if(!p)return;p.doc=Object.assign(cfg(p),o);save();layoutDoc();buildRibbon()};
function setSize(px){focusEd();css(0);document.execCommand('fontSize',false,'7');
 $$('#editor font[size="7"]').forEach(f=>{const s=el('span');s.style.fontSize=px+'px';s.innerHTML=f.innerHTML;f.replaceWith(s)});syncEditor()}
function selBlocks(){const s=getSelection();if(!s.rangeCount)return[];const r=s.getRangeAt(0);return[...$('#editor').children].filter(k=>r.intersectsNode(k))}
function lineSp(v){selBlocks().forEach(k=>k.style.lineHeight=v);syncEditor()}
function clickTb(label){const b=[...$$('#textbar button')].find(x=>(x.title||'').includes(label)||x.textContent.trim()===label||x.getAttribute('aria-label')===label);if(b)b.click();else toast('Bu araç şu an kullanılamıyor.')}
function symbols(){choose('Sembol ekle',['© ® ™ § ¶ † ‡ • ◦','→ ← ↑ ↓ ↔ ⇒ ⇐ ✓ ✗ ★','± × ÷ ≈ ≠ ≤ ≥ ∞ √ ∑','α β γ δ π μ Ω °C € ₺ £ ¥'].map(l=>[l,()=>{}]));
 const d=$('#dlg');d.querySelectorAll('.item').forEach(it=>{it.textContent='';it.style.flexWrap='wrap';it.onclick=null;it.className='';it.style.display='flex';it.style.gap='4px';(it._l||'').length;});
 const rows=['© ® ™ § ¶ † ‡ • ◦ ¿ ¡','→ ← ↑ ↓ ↔ ⇒ ⇐ ✓ ✗ ★ ☆','± × ÷ ≈ ≠ ≤ ≥ ∞ √ ∑ ∆','α β γ δ π μ Ω θ λ ° ₺ € £ ¥'];
 d.querySelectorAll('div').forEach((it,i)=>{rows[i]?.split(' ').forEach(ch=>it.append(el('button',{textContent:ch,style:'padding:4px 9px',onclick:()=>{d.close();focusEd();exec('insertText',ch)}})))})}
function buildRibbon(){const tabs=ribbon.querySelector('.rtabs'),body=ribbon.querySelector('.rbody');tabs.textContent='';body.textContent='';
 (window.RIBTABS||['Giriş','Ekle','Sayfa düzeni','Görünüm','Gözden geçir']).forEach(n=>tabs.append(el('button',{textContent:n,className:n===rtab?'on':'',onclick:()=>{rtab=n;buildRibbon()}})));
 tabs.append(el('span',{className:'sp'}),el('span',{className:'stat',id:'dstat'}));
 const p=page(),c=cfg(p),A=(...k)=>body.append(...k);
 if(rtab==='Giriş'){
  A(grp(rb('undo-2','Geri al',()=>exec('undo')),rb('redo-2','Yinele',()=>exec('redo'))),sep());
  A(grp(rsel([['','Stil'],['p','Normal'],['h1','Başlık 1'],['h2','Başlık 2'],['h3','Başlık 3'],['blockquote','Alıntı'],['pre','Kod']],v=>v&&exec('formatBlock',v),'Paragraf stili',96)),sep());
  A(grp(rsel([['','Yazı tipi'],...DFONTS.map(f=>[f,f])],v=>{if(v){focusEd();css(0);exec('fontName',v)}},'Yazı tipi',120),rsel([['','Boyut'],...SIZES.map(s=>[s,s])],v=>v&&setSize(+v),'Yazı boyutu',70)),sep());
  A(grp(rb('bold','Kalın',()=>exec('bold')),rb('italic','İtalik',()=>exec('italic')),rb('underline','Altı çizili',()=>exec('underline')),rb('strikethrough','Üstü çizili',()=>exec('strikeThrough')),rb('superscript','Üst simge',()=>exec('superscript')),rb('subscript','Alt simge',()=>exec('subscript'))),sep());
  A(grp(el('span',{className:'cl',title:'Yazı rengi'},'A',el('input',{type:'color',value:'#17233B',oninput:e=>{focusEd();css(0);exec('foreColor',e.target.value)}})),el('span',{className:'cl',title:'Vurgu rengi'},'▮',el('input',{type:'color',value:'#FDE68A',oninput:e=>{focusEd();exec('hiliteColor',e.target.value)}})),rb('remove-formatting','Biçimi temizle',()=>exec('removeFormat'))),sep());
  A(grp(rb('list','Madde işareti',()=>exec('insertUnorderedList')),rb('list-ordered','Numaralı liste',()=>exec('insertOrderedList')),rb('square-check','Onay kutusu',()=>exec('insertHTML','<input type="checkbox">&nbsp;')),rb('indent-decrease','Girintiyi azalt',()=>exec('outdent')),rb('indent-increase','Girintiyi artır',()=>exec('indent'))),sep());
  A(grp(rb('align-left','Sola',()=>exec('justifyLeft')),rb('align-center','Ortala',()=>exec('justifyCenter')),rb('align-right','Sağa',()=>exec('justifyRight')),rb('align-justify','İki yana yasla',()=>exec('justifyFull')),rsel([['','Satır aralığı'],['1','1,0'],['1.15','1,15'],['1.5','1,5'],['2','2,0'],['2.5','2,5']],lineSp,'Satır aralığı',104)))}
 else if(rtab==='Ekle'){
  A(grp(rb('table','Tablo',()=>$('#bTable').click(),'Tablo'),rb('table-properties','Tablo düzenle',()=>clickTb('Tablo düzenle'),'Tablo araçları'),rb('image','Resim',()=>$('#bImg').click(),'Resim')),sep());
  A(grp(rb('link','Notlara bağlantı',()=>addLink(),'Not bağlantısı'),rb('link-2','Web bağlantısı kartı',()=>askLinkCard(),'Web bağlantısı'),rb('bookmark','Koleksiyondan ekle',()=>pickFromLibrary(),'Koleksiyon'),rb('paperclip','Dosya ekle',()=>pickAttach(),'Dosya')),sep());
  A(grp(rb('separator-horizontal','Sayfa sonu',()=>{focusEd();exec('insertHTML','<div class="pbk" contenteditable="false"></div><p><br></p>')},'Sayfa sonu'),rb('minus','Yatay çizgi',()=>exec('insertHorizontalRule'),'Çizgi'),rb('calendar-days','Tarih',()=>{focusEd();exec('insertText',new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}))},'Tarih'),rb('pilcrow','Sembol',symbols,'Sembol')),sep());
  A(grp(rb('sigma','Denklem',()=>clickTb('Denklem'),'Denklem'),rb('table-of-contents','İçindekiler',()=>clickTb('İçindekiler'),'İçindekiler'),rb('superscript','Dipnot',()=>clickTb('Dipnot'),'Dipnot'),rb('message-square','Yorum',()=>clickTb('Yorum'),'Yorum'),rb('mic','Ses kaydı',()=>$('#bRec').click(),'Ses')))}
 else if(rtab==='Sayfa düzeni'){
  const s1=el('select',{title:'Sayfa türü',onchange:e=>setCfg('mode',e.target.value)},...[['a4','A4 sayfa (dikey)'],['a4y','A4 sayfa (yatay)'],['inf','Sonsuz sayfa']].map(([v,n])=>el('option',{value:v,textContent:n,selected:v===c.mode})));
  const s2=el('select',{title:'Kenar boşlukları',onchange:e=>setCfg('margin',e.target.value)},...[['dar','Dar kenar boşluğu'],['normal','Normal (2,5 cm)'],['genis','Geniş']].map(([v,n])=>el('option',{value:v,textContent:n,selected:v===c.margin})));
  A(grp(el('span',{className:'cl'},'Sayfa'),s1,s2),sep());
  A(grp(rb('panel-top-close','Üstbilgi',async()=>{const v=await ask('Her sayfanın üstünde yazacak metin',{value:c.hdr});if(v!==null)setCfg('hdr',v)},'Üstbilgi'),rb('panel-bottom','Altbilgi',async()=>{const v=await ask('Her sayfanın altında yazacak metin',{value:c.ftr});if(v!==null)setCfg('ftr',v)},'Altbilgi'),rb('list-ordered','Sayfa numarası',()=>setCfg('num',!c.num),'Sayfa numarası',c.num)),sep());
  A(grp(rb('printer','PDF / Yazdır',()=>$('#bPdf').click(),'PDF / Yazdır'),rb('file-output','Word’e aktar',()=>$('#bWord').click(),'Word’e aktar')))}
 else if(rtab==='Görünüm'){
  A(grp(rb('zoom-out','Uzaklaştır',()=>setCfg('zoom',Math.max(50,c.zoom-10))),el('span',{className:'cl',style:'min-width:44px;justify-content:center',textContent:c.zoom+'%'}),rb('zoom-in','Yakınlaştır',()=>setCfg('zoom',Math.min(200,c.zoom+10))),rb('rotate-ccw','%100',()=>setCfg('zoom',100),'100%')),sep());
  A(grp(rb('file-text','A4 sayfa',()=>setCfg('mode','a4'),'Sayfa görünümü',c.mode!=='inf'),rb('maximize','Sonsuz sayfa',()=>setCfg('mode','inf'),'Sonsuz sayfa',c.mode==='inf')),sep());
  A(grp(rb('maximize-2','Odak modu',()=>document.body.classList.toggle('focus'),'Odak')))}
 else if(window.RIBX&&window.RIBX[rtab]){window.RIBX[rtab](body,{c,p,A,grp,rb,rsel,sep,el,cfg,setCfg})}
 else{
  A(grp(rb('replace','Bul ve değiştir (Ctrl+H)',findBar,'Bul ve değiştir'),rb('message-square','Yorum ekle',()=>clickTb('Yorum'),'Yorum'),rb('history','Eski sürümler',()=>history_(),'Eski sürümler')),sep());
  A(grp(rb('check','Yazım denetimi',()=>{const e=$('#editor');e.spellcheck=!e.spellcheck;toast('Yazım denetimi '+(e.spellcheck?'açık':'kapalı'));buildRibbon()},'Yazım denetimi',$('#editor').spellcheck)))}
 stat();window.ribHook&&window.ribHook();
}
function stat(){const d=$('#dstat');const t=$('#editor').innerText.trim(),w=t?t.split(/\s+/).length:0;const pg=page();const n=pg&&view.mode==='belge'?(cfg(pg).mode==='inf'?'':'Sayfa '+(window.__pages||1)+' · '):'';
 if(d)d.textContent=n+w+' sözcük · '+t.length+' karakter';const q=$('#qcount');if(q)q.textContent=w+' sözcük'}

// ---------- bul ve değiştir ----------
function findBar(){let f=$('#fnd');if(f){f.remove();return}
 const a=el('input',{placeholder:'Bul'}),b=el('input',{placeholder:'Yerine'}),msg=el('small',{style:'color:var(--muted)'});
 const next=back=>{$('#editor').focus();if(!a.value)return false;const ok=window.find(a.value,false,!!back,true,false,false,false);msg.textContent=ok?'':'Bulunamadı.';return ok};
 const rep=()=>{const s=getSelection();if(s.toString()&&low(s.toString())===low(a.value)){document.execCommand('insertText',false,b.value);syncEditor()}next()};
 const all=()=>{let n=0;getSelection().removeAllRanges();$('#editor').focus();while(n<800&&window.find(a.value,false,false,false,false,false,false)){if(!inEd())break;document.execCommand('insertText',false,b.value);n++}syncEditor();msg.textContent=n+' değişiklik yapıldı.'};
 f=el('div',{id:'fnd'},el('b',{textContent:'Bul ve değiştir'}),a,b,el('div',{className:'r'},btn('Önceki',()=>next(true)),btn('Sonraki',()=>next()),btn('Değiştir',rep),btn('Tümü',all),btn('×',()=>f.remove())),msg);
 a.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();next(e.shiftKey)}else if(e.key==='Escape')f.remove()};document.body.append(f);a.focus()}
addEventListener('keydown',e=>{if(e.ctrlKey&&!e.altKey&&e.key.toLowerCase()==='h'&&['yazi','belge'].includes(view.mode)&&page()){e.preventDefault();findBar()}},true);

// ---------- Belge: A4 sayfa düzeni ve sayfa bölme ----------
const MARG={dar:56,normal:96,genis:128},GAP=32;
let pgTimer=null;
function stripHtml(){const c=$('#editor').cloneNode(true);c.querySelectorAll('[data-pg]').forEach(k=>{k.style.marginTop=k.dataset.pgo||'';if(!k.getAttribute('style'))k.removeAttribute('style');k.removeAttribute('data-pg');k.removeAttribute('data-pgo')});return c.innerHTML}
function fixHtml(){const p=page();if(!p||p.enc||p.deleted)return;if($('#editor').querySelector('[data-pg]'))p.html=stripHtml()}
function layoutDoc(){const sheet=$('#sheet'),p=page(),on=view.mode==='belge'&&p&&!p.enc;window.docFx&&window.docFx();
 sheet.querySelectorAll('.pgbg,.pghf').forEach(x=>x.remove());
 $('#editor').querySelectorAll('[data-pg]').forEach(k=>{k.style.marginTop=k.dataset.pgo||'';if(!k.getAttribute('style'))k.removeAttribute('style');k.removeAttribute('data-pg');k.removeAttribute('data-pgo')});
 sheet.classList.remove('a4','inf');sheet.style.minHeight='';sheet.style.zoom='';
 document.body.classList.remove('hizli');
 if(!on){window.__pages=1;return}
 const c=cfg(p);sheet.style.zoom=c.zoom===100?'':c.zoom/100;
 if(c.mode==='ser'){document.body.classList.add('hizli');window.__pages=1;stat();return}
 if(c.mode==='inf'){sheet.classList.add('inf');window.__pages=1;stat();return}
 const PS={a4:[794,1123],a3:[1123,1587],a5:[559,794],let:[816,1056],leg:[816,1344]},land=/y$/.test(c.mode),bs=PS[c.mode.replace(/y$/,'')]||PS.a4,W=land?bs[1]:bs[0],H=land?bs[0]:bs[1],m=MARG[c.margin]||(+c.margin)||96;
 sheet.classList.add('a4');sheet.style.setProperty('--pw',W+'px');sheet.style.setProperty('--pm',m+'px');
 {const av=(sheet.parentElement.clientWidth||W)-30,zz=Math.min(c.zoom/100,av/W);sheet.style.zoom=zz>=.999?'':zz}
 const z=sheet.offsetWidth?sheet.getBoundingClientRect().width/sheet.offsetWidth:1,top0=sheet.getBoundingClientRect().top,stride=H+GAP;
 let force=false;
 for(const k of [...$('#editor').children]){const r=k.getBoundingClientRect(),top=(r.top-top0)/z,h=r.height/z,pg=Math.floor(top/stride),limit=pg*stride+H-m;let push=0;
  if(force){force=false;const nt=(pg+1)*stride+m;if(top<nt-1)push=nt-top}
  else if(top+h+(c.keep!==false&&/^H[1-6]$/.test(k.tagName)&&k.nextElementSibling?Math.min(80,k.nextElementSibling.getBoundingClientRect().height/z):0)>limit&&h<H-2*m&&top>pg*stride+m+4)push=(pg+1)*stride+m-top;
  if(push>0){k.dataset.pgo=k.style.marginTop||'';k.dataset.pg='1';k.style.marginTop=(parseFloat(getComputedStyle(k).marginTop)||0)+push+'px'}
  if(k.classList.contains('pbk'))force=true}
 const kids=$('#editor').children,last=kids.length?kids[kids.length-1].getBoundingClientRect().bottom:sheet.getBoundingClientRect().top,bottom=(last-top0)/z+m;
 const pages=Math.max(1,Math.ceil((bottom-m/2)/stride));window.__pages=pages;
 sheet.style.minHeight=(pages*stride-GAP)+'px';
 for(let i=0;i<pages;i++){
  sheet.prepend(el('div',{className:'pgbg',style:`top:${i*stride}px;height:${H}px`}));
  {const ht=(c.fp&&i===0)?'':(c.eo&&i%2===1&&c.hdr2!=null?c.hdr2:c.hdr);if(ht)sheet.append(el('div',{className:'pghf h',style:`top:${i*stride+m/2-8}px`,textContent:ht}))}
  {const ft=(c.fp&&i===0)?'':(c.eo&&i%2===1&&c.ftr2!=null?c.ftr2:c.ftr);if(ft||(c.num&&!(c.fp&&i===0)))sheet.append(el('div',{className:'pghf f',style:`top:${i*stride+H-m/2-8}px`},el('span',{textContent:ft||''}),el('span',{textContent:c.num&&!(c.fp&&i===0)?(i+1)+' / '+pages:''})))}}
 stat()}
function schedLayout(){clearTimeout(pgTimer);pgTimer=setTimeout(()=>{if(view.mode==='belge')layoutDoc()},320)}
{const se0=syncEditor;syncEditor=function(){se0();fixHtml();schedLayout();stat()}}
$('#editor').addEventListener('input',()=>{fixHtml();schedLayout();stat()});
$('#editor').addEventListener('load',schedLayout,true);
addEventListener('resize',schedLayout);

// ---------- boş bölüm ----------
function emptyState(){const e=$('#empty'),m=view.mode;e.textContent='';
 const nm={yazi:['Hızlı Not','Aklınıza gelen her şeyi buraya karalayın.','Yeni hızlı not','not'],belge:['Belge','Word benzeri sayfalarda rapor, dilekçe, ödev hazırlayın.','Yeni belge','belge'],tuval:['Çizim','Kalemle serbest çizim yapın, PDF üzerine yazın.','Yeni çizim','tuval']}[m];
 e.append(el('h2',{textContent:nm[0]+' bölümünde not yok'}),el('p',{textContent:nm[1]}),el('div',{},btn(nm[2],()=>newKind(nm[3])),' ',btn('Ana sayfaya dön',()=>setMode('ana'))))}

// ---------- not listesi ----------
renderList=function(){const l=$('#list');l.textContent='';const mode=S.ui.list==='kart'||S.ui.list==='liste'?'det':S.ui.list;l.className=mode;
 const ps=visiblePages();
 const title=view.q?'Arama sonuçları':view.filter==='nb'||view.filter==='all'?(SECTION[view.mode]||'Notlar'):({fav:'Favoriler',trash:'Çöp kutusu',archive:'Arşiv',today:'Bugünün işleri',reminders:'Hatırlatmalar',time:'Zaman çizgisi',quick:'Hızlı notlar'}[view.filter]||view.filter.replace('tag:','#').replace('day:','Gün: '));
 const set=k=>{S.ui.list=k;if(k!=='takvim'&&view.filter.startsWith('day:'))view.filter='nb';save();renderList()};
 const head=el('div',{className:'lh'},el('b',{textContent:title+' · '+ps.length}),
  ib('list','Minimal liste',()=>set('min'),mode==='min'),ib('layout-list'in IK?'layout-list':'layout-grid','Ayrıntılı liste',()=>set('det'),mode==='det'),ib('calendar','Takvim',()=>set('takvim'),mode==='takvim'),
  ib('arrow-down','Sıralama: '+({upd:'son düzenlenen',ad:'ada göre',cre:'oluşturma'}[S.ui.sort||'upd']),()=>{S.ui.sort={upd:'ad',ad:'cre',cre:'upd'}[S.ui.sort||'upd'];save();renderList()}),
  (()=>{const b=ib('plus','Yeni',()=>newPage());b.classList.add('addn');return b})());
 head.querySelectorAll('button')[0].dataset.view='min';head.querySelectorAll('button')[1].dataset.view='det';head.querySelectorAll('button')[2].dataset.view='takvim';
 l.append(head);
 let list=[...ps];const sk=S.ui.sort||'upd';if(sk==='ad')list.sort((a,b)=>titleOf(a).localeCompare(titleOf(b),'tr'));else if(sk==='cre')list.sort((a,b)=>(b.created||0)-(a.created||0));
 if(mode==='takvim'){const marks=new Set();ps.forEach(p=>{marks.add(dayKey(new Date(p.updated)));marks.add(dayKey(new Date(p.created||p.updated)))});
  const sel=view.filter.startsWith('day:')?view.filter.slice(4):null,move=n=>{listMonth=new Date(listMonth.getFullYear(),listMonth.getMonth()+n,1);renderList()};
  l.append(el('div',{className:'lhead'},btn('‹',()=>move(-1)),el('b',{textContent:monthName(listMonth)}),btn('›',()=>move(1))),miniCal(listMonth,k=>{view.filter='day:'+k;view.q='';renderList()},marks,sel))}
 if(!list.length)l.append(el('p',{textContent:view.q?'Sonuç bulunamadı.':'Burada not yok.',style:'color:var(--muted);padding:0 6px'}));
 const wrap=el('div',{className:'cards'});
 list.forEach(p=>{
  if(mode==='min'){const nb=S.notebooks.find(n=>n.id===p.nb);
   wrap.append(Object.assign(el('div',{className:'lrow'+(p.id===view.page?' on':''),title:titleOf(p),onclick:()=>openPage(p.id)},el('i',{style:'background:'+(nb?.color||'#999')}),el('span',{textContent:(view.q?KIND_ICON[kindOf(p)]+' ':'')+(p.fav?'★ ':'')+(p.enc?'🔒 ':'')+titleOf(p)}),el('small',{textContent:new Date(p.updated).toLocaleDateString('tr-TR',{day:'numeric',month:'short'})})),{_pid:p.id}))}
  else{const c=card(p);c._pid=p.id;wrap.append(c)}});
 l.append(wrap)};

// ---------- alt panel (minimal, sekmeli) ----------
let dockTabs=()=>view.mode==='ana'?[['gorev','Görevler'],['yakin','Yaklaşanlar'],['koleksiyon','Koleksiyon']]:[['gorev','Görevler'],['cizim','Çizim'],['ek','Ekler'],['koleksiyon','Koleksiyon']];
renderDock=function(){const d=$('#dock'),p=page(),writing=['yazi','belge'].includes(view.mode)&&!!p,home=view.mode==='ana',on=!S.ui.off.dock&&(home||writing);d.hidden=!on;if(!on){gripVis();return}
 d.textContent='';const tabs=dockTabs();let tab=S.ui.dockTab;if(!tabs.some(t=>t[0]===tab))tab=tabs[0][0];
 d.classList.toggle('min',!!S.ui.dockMin);
 const h=el('div',{className:'dh'});
 tabs.forEach(([k,n])=>h.append(el('button',{textContent:n,className:k===tab&&!S.ui.dockMin?'on':'',onclick:()=>{S.ui.dockTab=k;S.ui.dockMin=false;save();renderDock()}})));
 h.append(el('span',{className:'sp'}),ib(S.ui.dockMin?'chevron-up':'chevron-down',S.ui.dockMin?'Alt paneli genişlet':'Alt paneli daralt',()=>{S.ui.dockMin=!S.ui.dockMin;save();renderDock()}));d.append(h);
 if(!S.ui.dockMin){const b=el('div',{className:'db'});d.append(b);
  if(tab==='gorev'){const c={todo:0,doing:0,done:0};S.tasks.forEach(t=>c[t.status||'todo']++);
   const pend=S.tasks.filter(t=>t.status!=='done').sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999')).slice(0,8);
   b.append(el('span',{className:'empty',textContent:`${c.todo} bekleyen · ${c.doing} sürüyor · ${c.done} bitti`}),...pend.map(t=>el('span',{className:'chip2',title:t.title},el('input',{type:'checkbox',style:'margin:0',onclick:e=>e.stopPropagation(),onchange:()=>{t.status='done';save();renderDock();panel()}}),el('span',{textContent:t.title,onclick:()=>editTask(t)}))),btn('Tümünü gör',()=>setMode('gorev')),btn('Proje planı',()=>{S.ui.gview='project';setMode('gorev')}))}
  else if(tab==='yakin'){const now=dayKey(new Date());const up=[...S.events.map(e=>({date:e.date,time:e.time,text:e.title})),...S.tasks.filter(t=>t.due&&t.status!=='done').map(t=>({date:t.due,time:t.time,text:t.title}))].filter(i=>i.date>=now).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||''))).slice(0,8);
   if(!up.length)b.append(el('span',{className:'empty',textContent:'Yaklaşan etkinlik ya da son tarihi olan görev yok.'}));
   up.forEach(i=>b.append(el('span',{className:'chip2',onclick:()=>{day=new Date(i.date+'T12:00');agView='gun';setMode('ajanda')}},el('i',{textContent:new Date(i.date+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+(i.time?' '+i.time:'')}),el('span',{textContent:i.text}))))}
  else if(tab==='cizim'){const pv=el('canvas',{width:640,height:360,title:'Tuvali aç',onclick:()=>{p.draw=true;setMode('tuval')}});b.append(pv);
   const g=pv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,640,360);const st=p.enc?[]:p.strokes||[];
   if(st.length){paint();let x1=1e9,y1=1e9,x2=0,y2=0;st.forEach(s=>s.pts.forEach(q=>{x1=Math.min(x1,q[0]);y1=Math.min(y1,q[1]);x2=Math.max(x2,q[0]);y2=Math.max(y2,q[1])}));x1=Math.max(0,x1-40);y1=Math.max(0,y1-40);const w=Math.min(cv.width,x2+40)-x1,hh=Math.min(cv.height,y2+40)-y1,k=Math.min(640/w,360/hh,1.5);if(w>0&&hh>0)g.drawImage(cv,x1,y1,w,hh,(640-w*k)/2,(360-hh*k)/2,w*k,hh*k)}
   else{g.fillStyle='#8a90a8';g.font='26px "Segoe UI",sans-serif';g.textAlign='center';g.fillText('Çizim yok. Tıklayıp başlayın',320,190)}
   b.append(el('span',{className:'empty',textContent:st.length+' çizim öğesi'}),btn('Tuvali aç',()=>{p.draw=true;setMode('tuval')}))}
  else if(tab==='ek'){const fl=(!p.enc&&p.files)||[];
   if(!fl.length)b.append(el('span',{className:'empty',textContent:'PDF, DXF, resim… bu alana sürükleyip bırakın.'}));
   fl.forEach(f=>b.append(el('span',{className:'chip2',title:f.name+' ('+Math.ceil(f.size/1024)+' KB)',onclick:()=>openFile(f)},el('i',{textContent:(f.name.split('.').pop()||'').slice(0,4).toUpperCase()}),el('span',{textContent:f.name}),el('i',{textContent:'×',title:'Kaldır',onclick:e=>{e.stopPropagation();if(confirm('“'+f.name+'” bu nottan kaldırılsın mı?')){p.files=p.files.filter(x=>x!==f);touch();renderDock()}}}))));
   b.append(btn('+ Dosya ekle',pickAttach));b.className='db drop';b.ondragenter=()=>b.classList.add('over');b.ondragleave=b.ondrop=()=>b.classList.remove('over')}
  else if(tab==='koleksiyon'){const items=[...S.lib].sort((a,b)=>b.added-a.added).slice(0,10);
   if(!items.length)b.append(el('span',{className:'empty',textContent:'Koleksiyon boş. Tarayıcı eklentisiyle ya da Koleksiyon bölümünden ekleyin.'}));
   const th=el('div',{className:'thumbs'});items.filter(i=>i.img).forEach(i=>th.append(el('img',{src:i.img,title:i.title,onclick:()=>home?openLibItem(i.id):insertLibItem(i)})));
   b.append(th,btn('Koleksiyonu aç',()=>setMode('kutuphane')))}}
 gripVis()};

// ---------- kenar menü ----------
const nb_=()=>S.notebooks;
renderSide=function(){const s=$('#side');s.textContent='';const all=active();
 const label=view.mode==='belge'?'Yeni belge':view.mode==='tuval'?'Yeni çizim':'Yeni hızlı not';
 s.append(el('button',{className:'new',textContent:'+ '+label+'   Ctrl+N',onclick:()=>newPage()}));
 const nav=(label,color,on,fn,count)=>{const d=el('div',{className:'nav'+(on?' on':''),onclick:fn},el('i',{style:'background:'+color}),el('span',{textContent:label}),el('small',{textContent:count||''}));s.append(d);return d};
 const home=view.mode==='ana',writing=WRITING.includes(view.mode),flt=(k,id)=>(writing||home)&&view.filter===k&&(!id||view.nb===id);
 s.append(el('div',{style:'height:8px'}));
 nav('Ana sayfa','#5468E7',home&&view.filter==='all',()=>{view.filter='all';view.q='';$('#search').value='';setMode('ana')},all.length);
 nav('Koleksiyon','#E8A100',view.mode==='kutuphane',()=>setMode('kutuphane'),S.lib.length||'');
 nav('Takvim','#2F5BD0',view.mode==='ajanda',()=>{agView='ay';setMode('ajanda')});
 nav('Görevler','#2B8A3E',view.mode==='gorev',()=>setMode('gorev'),S.tasks.filter(t=>t.status!=='done').length||'');
 const f=(label,color,key,count)=>nav(label,color,flt(key),()=>pick(key),count);
 f('Bugünün işleri','#2B8A3E','today');f('Hatırlatmalar','#C92A2A','reminders',all.filter(hasRem).length||'');f('Zaman çizgisi','#7048E8','time');
 f('Favoriler','#F2C94C','fav',all.filter(p=>p.fav).length||'');f('Arşiv','#6B7391','archive',alive().filter(p=>p.archived).length||'');f('Çöp kutusu','#6B7391','trash',S.pages.filter(p=>p.deleted).length||'');
 s.append(el('h4',{textContent:'DEFTERLER'}));
 nb_().forEach(n=>{const d=nav(n.name,n.color,flt('nb',n.id),()=>pick('nb',n.id),all.filter(p=>p.nb===n.id).length);d.title='Adını değiştirmek için çift tıklayın';d.ondblclick=async()=>{const v=await ask('Defterin adı',{value:n.name});if(v&&v.trim()){n.name=v.trim();save();renderSide()}}});
 nav('+ Yeni defter','transparent',false,newNotebook);
 const tags={};all.forEach(p=>tagList(p).forEach(t=>tags[t]=(tags[t]||0)+1));
 if(Object.keys(tags).length){s.append(el('h4',{textContent:'ETİKETLER'}));Object.entries(tags).sort((a,b)=>b[1]-a[1]).slice(0,14).forEach(([t,n])=>f('#'+t,hue(t),'tag:'+t,n))}};

// ---------- menüler ----------
const dnm=()=>({belge:'Belgeye çevir',tuval:'Çizime çevir',not:'Hızlı nota çevir'});
MENUS['Oluştur']=()=>[['Belge',()=>newKind('belge')],['Çizim',()=>newKind('tuval')],['Görev',()=>editTask({status:'todo'})],['Etkinlik',()=>editEvent({date:dayKey(new Date())})],['Yapışkan not',newSticky],['Defter',newNotebook],['Proje planı',()=>{S.ui.gview='project';setMode('gorev')}],0,['Web bağlantısı / görsel (Koleksiyon)',()=>{setMode('kutuphane');addLibLink()}],['Şablondan belge…',myTemplates],['Dosya aç (PDF, Word)',()=>$('body > input[type=file][accept^=".pdf"]').click()]];
MENUS['Yerleştir']=()=>[['Koleksiyondan ekle…',()=>pickFromLibrary()],['Web bağlantısı kartı…',()=>askLinkCard()],['Mantar pano',()=>setMode('pano')],['Ana sayfa (raf)',()=>setMode('ana')],['Serbest alan (harita)',()=>setMode('baglanti')]];
MENUS['Dönüştür']=()=>{const p=page(),k=p?kindOf(p):'';return[...(k!=='belge'?[['Belgeye çevir',act(p=>toKind(p,'belge'))]]:[]),['Notu göreve çevir',act(p=>{S.tasks.push({id:uid(),title:titleOf(p),status:'todo',due:''});save();renderDock();panel();toast('Görevlere eklendi.')})],['Çalışma notuna çevir',act(p=>{if(!writable(p))return;if(view.mode==='tuval')setMode('yazi');studyNote(pageItems(),titleOf(p))})],['Notları birleştir (haritada seç)',()=>setMode('baglanti')],
 ['PDF metnini nota yaz',act(p=>{if(!p.pdfPages){toast('Bu notta PDF metni yok.');return}p.html+=p.pdfPages.map((t,i)=>`<h3>Sayfa ${i+1}</h3><p>${esc(t)}</p>`).join('');p.updated=Date.now();save();show()})],
 [p?.archived?'Arşivden çıkar':'Arşivle',act(p=>{p.archived=!p.archived;p.updated=Date.now();save();toast(p.archived?'Arşive taşındı.':'Arşivden çıkarıldı.');if(p.archived){S.ui.tabs=S.ui.tabs.filter(i=>i!==p.id);view.page=(visiblePages()[0]||{}).id||null}show()})],0,['PDF / Yazdır',act(()=>$('#bPdf').click())],['Word’e aktar',act(p=>{if(writable(p))$('#bWord').click()})],['Markdown olarak indir',act(p=>{if(writable(p))download(fileName(titleOf(p))+'.md',new Blob([toMd(p)],{type:'text/markdown'}))})]]};
{const g0=MENUS['Görünüm'];MENUS['Görünüm']=()=>[['Kişiselleştir…',openLook],['Bağlantı önizlemesi: '+(S.ui.look.prev===false?'kapalı':'açık'),()=>{S.ui.look.prev=!(S.ui.look.prev!==false);save();applyLook();toast('Bağlantı önizlemeleri '+(S.ui.look.prev?'açık':'kapalı')+'.')}],0,...g0().filter(i=>!i||!/^(Liste|Kart|Takvim listesi)$/.test(i[0])),0,['Liste: minimal',()=>{S.ui.list='min';save();show()}],['Liste: ayrıntılı',()=>{S.ui.list='det';save();show()}],['Liste: takvim',()=>{S.ui.list='takvim';save();show()}]]}
// Üst menüdeki eski "Yazı" anlatımları
// ---------- gösterim ----------
const show0=show;
show=function(){show0();
 const m=view.mode,p=page(),ro=!!p&&p.deleted,w=WRITING.includes(m);
 const b=document.body;b.classList.toggle('hizli',m==='yazi');b.classList.toggle('home',m==='ana');
 if(m==='ana')b.classList.remove('wide');
 $('#textbar').hidden=true;
 $('#qbar').hidden=true;
 $('#ribbon').hidden=!(m==='belge'&&p&&!ro&&!p.enc);
 const em=w&&!p;$('#empty').hidden=!em;if(em){emptyState();$('#scroll').hidden=true;$('#draw').hidden=true}
 const lk_=$('#links');if(lk_)lk_.classList.toggle('empty',!$('#links').textContent.trim());
 if(m==='ana'){const i=$('#info');i.hidden=false;i.textContent='';panel()}
 if(!$('#qbar').hidden&&!qbar.firstChild)buildQbar();
 if(!$('#ribbon').hidden)buildRibbon();
 layoutDoc();stat();
 gripVis()};
const baseStart3=start;
start=function(){baseStart3();view.mode='ana';view.filter='all';view.page=null;show()};
window.YZ={DFONTS,css,exec,focusEd,ib,rb,rsel,grp,sep,cfg,setCfg,findBar,stat,layoutDoc,buildRibbon,toKind,selBlocks,setSize,lineSp,clickTb,symbols,get tab(){return rtab},set tab(v){rtab=v}};
})();
