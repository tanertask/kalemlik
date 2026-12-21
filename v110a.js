// ===== 1.10a: simge şeridi, harf büyütme, onay kutusu, yazı tipi, çöp boşalt, pano yapıştır =====
Object.assign(IK,{
 'map':'<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>',
 'tag':'<path d="M12.6 2.6a2 2 0 0 0-1.4-.6H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2 2 0 0 0 2.8 0l7.2-7.2a2 2 0 0 0 0-2.8z"/><circle cx="7.5" cy="7.5" r=".5"/>',
 'archive':'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
 'alarm':'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/>',
 'scan-text':'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',
 'case':'<path d="M3 17 8 6l5 11"/><path d="M4.8 13h6.4"/><circle cx="18" cy="14" r="3"/><path d="M21 11v6"/>',
 'type':'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',
 'ruler2':'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
 'trending':'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
 'brush-clean':'<path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"/><path d="M15 15 3.3 3.3a2.1 2.1 0 0 0-3 3L12 18"/>'});
document.head.append(el('style',{textContent:`
body.rail #side{width:68px!important;min-width:68px!important;padding:8px 6px!important;align-items:center;overflow-y:auto;overflow-x:hidden}
body.rail #side>*{width:100%}
body.rail #side .rl{display:flex;align-items:center;justify-content:center;position:relative;height:46px;border-radius:12px;cursor:pointer;color:var(--ink);margin:2px 0;border:0;background:none;padding:0}
body.rail #side .rl:hover{background:var(--sel)}body.rail #side .rl.on{background:var(--sel);box-shadow:inset 3px 0 0 var(--blue)}
body.rail #side .rl svg{width:26px;height:26px}
body.rail #side .rl.new{background:linear-gradient(135deg,#5468E7,#7A5AF0);color:#fff;height:50px;box-shadow:0 4px 14px #5468e766;margin-bottom:8px}
body.rail #side .rl .bd{position:absolute;right:3px;top:3px;font-size:10px;min-width:16px;height:16px;border-radius:8px;background:var(--blue);color:#fff;display:grid;place-items:center;padding:0 3px}
body.rail #side hr{border:0;border-top:1px solid var(--line);margin:6px 8px}
.cdone{text-decoration:line-through;opacity:.6}
body.flatpage #sheet{background:var(--paper)!important;background-image:none!important;box-shadow:none!important;border-radius:0!important;max-width:none!important}
body.flatpage #sheet::before{display:none!important}
body.flatpage.hizli #editor{line-height:1.6}
#trashbar{display:flex;gap:8px;align-items:center;padding:8px 10px;background:#fde8e8;color:#7a1c1c;border-radius:10px;margin:6px 8px;font-size:13px}
body.dark #trashbar{background:#4a2327;color:#ffd5d5}
`}));
// ---------- sol şerit ----------
const RL={'Ana sayfa':'house','Koleksiyon':'bookmark','Takvim':'calendar','Görevler':'list-checks','Bugünün işleri':'target','Hatırlatmalar':'bell','Zaman çizgisi':'milestone','Favoriler':'star','Arşiv':'archive','Çöp kutusu':'trash-2',
 'Harita ve gezi rotaları':'map','Kitap okuma listesi':'book-open','Listeye kitap ekle':'bookmark-plus','PDF çalışma alanı':'file-text','OCR (görselden metin)':'scan-text','Alarm / pop-up not':'alarm','Yapay zekâ ile diyagram':'sparkles','Pano & Bağlantılar':'sticky-note'};
{const o=renderSide;renderSide=function(){o.apply(this,arguments);const s=$('#side');if(!s)return;document.body.classList.add('rail');
 const kids=[...s.children];s.textContent='';let tagMenu=[];
 kids.forEach(c=>{
  if(c.tagName==='H4'){if(/ETİKET/.test(c.textContent)){}else s.append(el('hr'));return}
  if(c.classList.contains('new')){const lbl=c.textContent.replace(/^\+\s*/,'').replace(/\s+Ctrl.*/,'');const b=el('button',{className:'rl new',title:lbl+' (Ctrl+N)',onclick:c.onclick});b.innerHTML=svg('plus');s.append(b);return}
  if(!c.classList.contains('nav')&&!c.classList.contains('item')){if(c.tagName==='DIV'&&!c.textContent.trim())return;s.append(c);return}
  const sp=[...c.querySelectorAll('span')],label=(sp.length>1?sp[1]:sp[0]).textContent.trim(),cnt=c.querySelector('small')?.textContent.trim();
  if(label.startsWith('#')){tagMenu.push([label+(cnt?'  ('+cnt+')':''),()=>c.click()]);return}
  const d=el('button',{className:'rl'+(c.classList.contains('on')?' on':''),title:label+(cnt?' ('+cnt+')':''),onclick:c.onclick,ondblclick:c.ondblclick});
  const col=c.querySelector('i')?.style.background;d.innerHTML=svg(RL[label]||(sp.length>1?'sparkles':'folder'));if(col&&c.querySelector('i'))d.querySelector('svg').style.color=col==='transparent'?'':col;
  if(cnt)d.append(el('span',{className:'bd',textContent:cnt}));s.append(d)});
 if(tagMenu.length){const t=el('button',{className:'rl',title:'Etiketler',onclick:e=>ctxMenu({clientX:e.clientX+10,clientY:e.clientY,preventDefault(){},stopPropagation(){}},tagMenu)});t.innerHTML=svg('tag');s.insertBefore(t,[...s.querySelectorAll('hr')][0]||null)}
 }}
// ---------- harf büyüt/küçült ----------
const TRU=s=>s.toLocaleUpperCase('tr'),TRL=s=>s.toLocaleLowerCase('tr');
const CASEFN={upper:TRU,lower:TRL,
 title:(t,st)=>{let prev=st.prev;let o='';for(const ch of t){const L=/\p{L}|\p{N}/u.test(ch);o+=L?(prev?TRL(ch):TRU(ch)):ch;prev=L||(prev&&/['’]/.test(ch))}st.prev=prev;return o},
 sentence:(t,st)=>{let o='';for(const ch of t){const L=/\p{L}/u.test(ch);if(L){o+=st.cap?TRU(ch):TRL(ch);st.cap=false}else{o+=ch;if(/[.!?…\n]/.test(ch))st.cap=true}}return o}};
function applyCaseMode(mode){const a=document.activeElement;
 const run=(txt,st)=>{const f=CASEFN[mode];return(mode==='title'||mode==='sentence')?f(txt,st):f(txt)};
 const st={prev:false,cap:true};
 if(a&&(a.tagName==='TEXTAREA'||a.tagName==='INPUT')&&a.selectionEnd>a.selectionStart){const v=a.value,s0=a.selectionStart,e0=a.selectionEnd;if(mode==='sentence'||mode==='title'){st.prev=s0>0&&/\p{L}|\p{N}/u.test(v[s0-1]);st.cap=s0===0||/[.!?…\n]\s*$/.test(v.slice(0,s0))}
  a.setRangeText(run(v.slice(s0,e0),st),s0,e0,'select');a.dispatchEvent(new Event('input',{bubbles:true}));return true}
 const sel=getSelection();if(!sel.rangeCount||sel.isCollapsed){toast('Önce metni seçin.');return false}
 const r=sel.getRangeAt(0),root=r.commonAncestorContainer.nodeType===1?r.commonAncestorContainer:r.commonAncestorContainer.parentElement;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];let n=tw.currentNode.nodeType===3?tw.currentNode:tw.nextNode();while(n){if(r.intersectsNode(n))nodes.push(n);n=tw.nextNode()}
 if(!nodes.length)return false;
 const first=nodes[0];{const pre=first.data.slice(0,first===r.startContainer?r.startOffset:0);st.prev=pre?/\p{L}|\p{N}/u.test(pre.slice(-1)):false;st.cap=!pre.trim()||/[.!?…]\s*$/.test(pre)}
 let sNode=null,sOff=0,eNode=null,eOff=0;
 nodes.forEach(nd=>{const a0=nd===r.startContainer?r.startOffset:0,b0=nd===r.endContainer?r.endOffset:nd.data.length;const mid=run(nd.data.slice(a0,b0),st);nd.data=nd.data.slice(0,a0)+mid+nd.data.slice(b0);if(!sNode){sNode=nd;sOff=a0}eNode=nd;eOff=a0+mid.length});
 try{const nr=document.createRange();nr.setStart(sNode,sOff);nr.setEnd(eNode,eOff);sel.removeAllRanges();sel.addRange(nr)}catch(e){}
 const ed=nodes[0].parentElement?.closest('[contenteditable]');if(ed)ed.dispatchEvent(new Event('input',{bubbles:true}));if(typeof syncEditor==='function'&&ed&&ed.id==='editor')syncEditor();return true}
window.applyCaseMode=applyCaseMode;
let caseCycle=0;
function caseMenu(e){const keep=getSelection().rangeCount?getSelection().getRangeAt(0).cloneRange():null;const fa=document.activeElement;
 const go=m=>()=>{if(fa&&fa.focus&&fa!==document.body)fa.focus();if(keep&&!(fa&&(fa.tagName==='TEXTAREA'||fa.tagName==='INPUT'))){const s=getSelection();s.removeAllRanges();s.addRange(keep)}applyCaseMode(m)};
 const r=(e.currentTarget||e.target).getBoundingClientRect();ctxMenu({clientX:r.left,clientY:r.bottom+4,preventDefault(){},stopPropagation(){}},[['Cümle düzeni (Cümlenin ilk harfi büyük)',go('sentence')],['küçük harf',go('lower')],['BÜYÜK HARF',go('upper')],['Her Kelimenin İlk Harfi Büyük',go('title')]])}
window.caseButton=()=>{const b=el('button',{className:'rb',title:'Harf büyüklüğünü değiştir (Shift+F3)',onmousedown:e=>e.preventDefault(),onclick:caseMenu});b.innerHTML=svg('case');b.append(el('span',{className:'lbl',textContent:'Aa'}));return b};
document.addEventListener('keydown',e=>{if(e.key==='F3'&&e.shiftKey){e.preventDefault();const modes=['sentence','lower','upper','title'];applyCaseMode(modes[caseCycle++%4])}},true);
window.qbarHook=function(){const{DFONTS,css,exec,focusEd,ib}=YZ;{const q=$('#qbar');if(!q||q.querySelector('.casebtn')||!q.querySelector('button'))return;
 const b=caseButton();b.classList.add('casebtn');b.className='casebtn';b.onmousedown=e=>e.preventDefault();const ref=q.querySelector('.sep');
 // yazı tipi kutusu
 const fs=el('select',{title:'Yazı tipi (seçili metne ya da tüm nota)',style:'height:32px;max-width:130px',onchange:e=>{const v=e.target.value;e.target.selectedIndex=0;if(v==='')return;const p=page();const sel=getSelection();if(sel.rangeCount&&!sel.isCollapsed&&$('#editor').contains(sel.anchorNode)){focusEd();css(0);exec('fontName',v==='-'?'inherit':v)}else if(p){p.efont=v==='-'?'':v;save();applyEFont()}}},el('option',{value:'',textContent:'Yazı tipi'}),el('option',{value:'-',textContent:'Varsayılan'}),...DFONTS.map(f=>el('option',{value:f,textContent:f,style:'font-family:"'+f+'"'})));
 const first=q.children[4];q.insertBefore(fs,first||null);q.insertBefore(b,fs.nextSibling);
 const flat=ib('file-text','Sayfa görünümü: kâğıt / düz',()=>{S.ui.flat=!S.ui.flat;save();applyFlat();toast(S.ui.flat?'Düz zemin açık.':'Kâğıt görünümü açık.')});q.insertBefore(flat,b.nextSibling)}}
function applyEFont(){const p=typeof page==='function'?page():null,e=$('#editor');if(!e)return;e.style.fontFamily=p&&p.efont?'"'+p.efont+'",system-ui,sans-serif':''}
function applyFlat(){document.body.classList.toggle('flatpage',!!(S.ui&&S.ui.flat))}
{const o=show;show=function(){o.apply(this,arguments);applyEFont();applyFlat();trashBar();scanChecks()}}
// Belge şeridine Aa ekle
window.ribHook=function(){{const body=$('#ribbon .rbody');if(!body||body.querySelector('.casebtn'))return;const g=body.querySelector('.grp');if(g){const b=caseButton();b.classList.add('casebtn');g.append(b)}}}
// ---------- onay kutusu: üstü çizili + Enter ile devam ----------
function blockOf(n){const ed=$('#editor');while(n&&n.parentNode!==ed&&!(n.nodeName==='LI'))n=n.parentNode;return n&&n!==ed?n:null}
function scanChecks(){const ed=$('#editor');if(!ed)return;ed.querySelectorAll('input[type=checkbox]').forEach(c=>{const b=blockOf(c);if(b)b.classList.toggle('cdone',c.checked)})}
$('#editor').addEventListener('change',e=>{const c=e.target;if(c.type!=='checkbox')return;c.toggleAttribute('checked',c.checked);const b=blockOf(c);if(b)b.classList.toggle('cdone',c.checked);$('#editor').dispatchEvent(new Event('input',{bubbles:true}))});
$('#editor').addEventListener('keydown',e=>{if(e.key!=='Enter'||e.shiftKey||e.ctrlKey||e.altKey)return;const s=getSelection();if(!s.rangeCount)return;const b=blockOf(s.anchorNode);if(!b)return;const c=b.querySelector(':scope>input[type=checkbox],:scope>*>input[type=checkbox]');if(!c)return;
 // satır başındaki kutu mu?
 const first=[...b.childNodes].find(n=>!(n.nodeType===3&&!n.data.trim()));if(first!==c&&!(first&&first.contains&&first.contains(c)))return;
 e.preventDefault();const txt=b.textContent.replace(/[\u00a0\s]/g,'');
 if(!txt){c.remove();b.classList.remove('cdone');b.innerHTML=b.innerHTML.replace(/&nbsp;/g,'')||'<br>';if(!b.firstChild)b.innerHTML='<br>';const r=document.createRange();r.selectNodeContents(b);r.collapse(true);s.removeAllRanges();s.addRange(r);$('#editor').dispatchEvent(new Event('input',{bubbles:true}));return}
 const rg=s.getRangeAt(0).cloneRange();const rest=document.createRange();rest.setStart(rg.endContainer,rg.endOffset);rest.setEnd(b,b.childNodes.length);const frag=rest.extractContents();
 const nb=document.createElement(b.nodeName);const nc=document.createElement('input');nc.type='checkbox';nb.append(nc,document.createTextNode('\u00a0'));
 const restTxt=frag.textContent.replace(/\u00a0/g,' ').trim();if(restTxt)nb.append(frag);
 b.after(nb);b.classList.toggle('cdone',c.checked);const r=document.createRange();r.setStart(nb,nb.childNodes.length>2?2:2>nb.childNodes.length?nb.childNodes.length:2);r.collapse(true);try{r.setStart(nb.lastChild,nb.lastChild.nodeType===3?(restTxt?0:nb.lastChild.data.length):0)}catch(_){}r.collapse(true);s.removeAllRanges();s.addRange(r);$('#editor').dispatchEvent(new Event('input',{bubbles:true}))},true);
// ---------- çöp kutusunu boşalt ----------
function emptyTrash(){const n=S.pages.filter(p=>p.deleted).length,m=(S.maps||[]).filter(x=>x.del).length;if(!n&&!m){toast('Çöp kutusu zaten boş.');return}
 if(!confirm('Çöp kutusundaki '+(n+m)+' öğe kalıcı olarak silinecek. Geri alınamaz. Devam edilsin mi?'))return;
 S.pages=S.pages.filter(p=>!p.deleted);S.maps=(S.maps||[]).filter(x=>!x.del);S.ui.tabs=(S.ui.tabs||[]).filter(i=>S.pages.some(p=>p.id===i));if(view.page&&!S.pages.some(p=>p.id===view.page))view.page=null;save();show();renderSide&&renderSide();toast('Çöp kutusu boşaltıldı.')}
window.emptyTrash=emptyTrash;
function trashBar(){document.getElementById('trashbar')?.remove();if(view.filter!=='trash'||!['yazi','belge','tuval','ana'].includes(view.mode))return;const l=$('#list');if(!l||l.hidden)return;const n=S.pages.filter(p=>p.deleted).length;
 l.prepend(el('div',{id:'trashbar'},el('span',{style:'flex:1',textContent:'🗑 Çöp kutusu · '+n+' öğe'}),btn('Çöpü boşalt',emptyTrash)))}
{const o=renderList;renderList=function(){o.apply(this,arguments);trashBar()}}
{const o=MENUS['Sistem'];MENUS['Sistem']=()=>[...o(),['🗑 Çöp kutusunu boşalt',emptyTrash]]}
// ---------- panodan dosya yapıştır (resim dışı: PDF, belge…) ----------
document.addEventListener('paste',async e=>{const fs=[...e.clipboardData?.files||[]].filter(f=>!f.type.startsWith('image/'));if(!fs.length)return;if($('#kdlg').open||$('#dlg').open)return;
 const t=e.target;if(t&&/^(INPUT|TEXTAREA)$/.test(t.tagName))return;e.preventDefault();e.stopImmediatePropagation();
 if(view.mode==='kutuphane'&&window.addLibFiles){addLibFiles(fs);return}
 const pdf=fs.find(f=>/pdf$/i.test(f.name)||f.type==='application/pdf');
 if(pdf&&(view.mode==='tuval'||!page()||page().enc)){pdfWork(pdf);return}
 if(typeof attach==='function'&&page()&&!page().enc){await attach(fs);toast(fs.length+' dosya ek olarak eklendi.');if(pdf)toast('PDF eklendi (Ekler). Çalışma alanı için “PDF çalışma alanı”nı kullanın.')}else if(pdf)pdfWork(pdf);else toast('Önce bir not açın.')},true);
// uygulama içinden resmi Ctrl+C
document.addEventListener('keydown',async e=>{if(!(e.ctrlKey&&e.key.toLowerCase()==='c'))return;const b=document.getElementById('imgbar');if(!b||!getSelection().isCollapsed)return;const im=window.__lastImg;if(!im)return;
 try{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);const bl=await new Promise(r=>c.toBlob(r,'image/png'));await navigator.clipboard.write([new ClipboardItem({'image/png':bl})]);toast('Resim panoya kopyalandı.')}catch(x){toast('Kopyalanamadı.')}});
$('#editor').addEventListener('pointerdown',e=>{if(e.target.tagName==='IMG')window.__lastImg=e.target},true);
