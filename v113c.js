'use strict';
// ================= 1.13: Belge şeridi - Sayfa düzeni, Başvurular, Gözden geçir, Görünüm, bağlamsal sekmeler =================
(()=>{
const {focusEd,css,exec,rb,rsel,grp,sep}=YZ;
const {ins,spanSel,blocks,esc_,dlg,acts,lab,sel,dataUri,NT}=window.__rb;
const ED=()=>$('#editor'),$$$=s=>[...ED().querySelectorAll(s)];
const cfgx=p=>Object.assign({mode:'ser',margin:'normal',zoom:100},p?.doc||{});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SIZES={a4:['A4',794,1123],a3:['A3',1123,1587],a5:['A5',559,794],let:['Letter',816,1056],leg:['Legal',816,1344]};
const modeBase=m=>String(m||'ser').replace(/y$/,'');
// ---------- belge ayarlarının uygulanması ----------
window.docFx=function(){const p=page(),e=ED();if(!e)return;const c=cfgx(p),paged=!!SIZES[modeBase(c.mode)];
 e.classList.toggle('ln',!!c.ln);e.classList.toggle('hy',!!c.hy);e.classList.toggle('outline',!!c.outline);
 e.lang=c.lang||'tr';e.spellcheck=c.spell!==false;
 e.style.columnCount=(c.cols>1&&!paged)?c.cols:'';e.style.columnGap=(c.cols>1&&!paged)?'36px':'';
 $('#sheet').classList.toggle('grid',!!c.grid);
 document.body.classList.toggle('navopen',!!c.nav&&view.mode==='belge');navRender()};
document.head.append(el('style',{textContent:`
#editor.ln{counter-reset:ln}#editor.ln>*{counter-increment:ln;position:relative}#editor.ln>*::before{content:counter(ln);position:absolute;left:-38px;width:28px;text-align:right;font-size:11px;color:var(--muted)}
#editor.hy{hyphens:auto;-webkit-hyphens:auto}
#editor.outline>*:not(h1):not(h2):not(h3):not(h4):not(h5):not(h6):not(.toc){display:none}
#sheet.grid{background-image:linear-gradient(#2F5BD01a 1px,transparent 1px),linear-gradient(90deg,#2F5BD01a 1px,transparent 1px);background-size:24px 24px}
#editor ins.tc{color:#1c7ed6;text-decoration:underline;background:#e7f1ff;text-decoration-style:solid}
#editor del.tc{color:#c92a2a;text-decoration:line-through;background:#ffe3e3}
#editor .toc,#editor .lof,#editor .idx,#editor .bib{border:1px dashed var(--line);border-radius:8px;padding:8px 14px;margin:12px 0;background:color-mix(in srgb,var(--paper) 92%,var(--blue))}
#editor .toc h4,#editor .lof h4,#editor .idx h4,#editor .bib h4{margin:2px 0 6px;font-size:1.1em}
#editor .te{display:flex;gap:6px;align-items:baseline}#editor .te a{color:inherit;text-decoration:none}#editor .te .dots{flex:1;border-bottom:1px dotted var(--muted);transform:translateY(-3px)}
#editor .bib p{margin:0 0 6px;padding-left:28px;text-indent:-28px}
#editor .idx p{margin:0}#editor .idx b{display:block;margin-top:6px;color:var(--blue)}
#editor span.ix{border-bottom:1px dotted #E8590C}
#editor img.objsel{outline:2px solid var(--blue);outline-offset:2px}
body.navopen #scroll{padding-left:268px}
#navp{position:fixed;z-index:30;background:var(--paper);border-right:1px solid var(--line);box-shadow:4px 0 16px #0002;width:256px;display:flex;flex-direction:column}
#navp .nh{display:flex;gap:2px;padding:6px;border-bottom:1px solid var(--line)}#navp .nh button{flex:1;padding:4px 2px;font-size:12px;box-shadow:none}#navp .nh button.on{background:var(--sel);color:var(--blue);font-weight:600}
#navp .nb{flex:1;overflow:auto;padding:6px}
#navp .ni{padding:4px 6px;border-radius:6px;cursor:pointer;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#navp .ni:hover{background:var(--sel)}#navp .ni.over{box-shadow:0 -2px 0 var(--blue)}
#navp .ni.h1{font-weight:700}#navp .ni.h3,#navp .ni.h4{font-size:12px;opacity:.85}
#ribbon .rtabs button.ctx{color:#fff;background:#B23AA8;border-radius:8px 8px 0 0}#ribbon .rtabs button.ctx.on{background:var(--paper);color:#B23AA8}
`}));
// ---------- SAYFA DÜZENİ: ek gruplar ----------
window.RIBMORE=window.RIBMORE||{};
RIBMORE['Sayfa düzeni']=(body,A,p)=>{const c=cfgx(p),mb=modeBase(c.mode),land=/y$/.test(c.mode);
 body.querySelector('select[title="Sayfa türü"]')?.remove();
 const sz=sel([['ser','Serbest akış (not)'],['inf','Sonsuz sayfa'],...Object.entries(SIZES).map(([k,v])=>[k,v[0]])],mb);sz.title='Sayfa boyutu';sz.onchange=()=>window.__setCfg({mode:SIZES[sz.value]&&land?sz.value+'y':sz.value});
 const first=body.querySelector('.grp');first&&first.prepend(sz);
 A(sep(),grp(el('span',{className:'cl',textContent:'Yön'}),rb('rectangle-vertical','Dikey',()=>window.__setCfg({mode:mb}),'Dikey',!land&&!!SIZES[mb]),rb('rectangle-horizontal','Yatay',()=>{if(SIZES[mb])window.__setCfg({mode:mb+'y'})},'Yatay',land)),
  grp(rsel([['','Özel kenar boşluğu'],['40','Çok dar (1 cm)'],['56','Dar (1,5 cm)'],['75','Orta (2 cm)'],['96','Normal (2,5 cm)'],['128','Geniş (3,4 cm)'],['160','Çok geniş (4,2 cm)']],v=>v&&window.__setCfg({margin:v}),'Kenar boşlukları',150),
  rsel([['','Sütunlar'],['1','Tek sütun'],['2','İki sütun'],['3','Üç sütun']],v=>v&&window.__setCfg({cols:+v}),'Sütunlar (serbest akış / sonsuz sayfa)',92)),sep());
 A(grp(el('span',{className:'cl',textContent:'Düzen'}),rb('list-ordered','Paragraf numaralandırma',()=>window.__setCfg({ln:!c.ln}),'Satır no',!!c.ln),rb('text-wrap','Otomatik heceleme',()=>window.__setCfg({hy:!c.hy}),'Heceleme',!!c.hy),
  rb('heading','Başlığı sonraki paragrafla birlikte tut',()=>window.__setCfg({keep:c.keep===false}),'Başlık+paragraf',c.keep!==false),
  rb('panel-top','Üstbilgi / altbilgi (ilk sayfa, tek-çift)',()=>window.__hf('h'),'Üstbilgi seçenekleri')),sep());
 A(grp(el('span',{className:'cl',textContent:'Yerleşim'}),...objGroupBtns()))};
function objGroupBtns(){const o=()=>window.__selImg;const need=fn=>()=>{const i=o();if(!i)return toast('Önce bir resme veya şekle tıklayın.');fn(i);edCh()};
 return [rb('align-left','Nesneyi sola yasla',need(i=>wrap(i,'left')),'Sola'),rb('align-center','Nesneyi ortala',need(i=>wrap(i,'center')),'Orta'),rb('align-right','Nesneyi sağa yasla',need(i=>wrap(i,'right')),'Sağa'),rb('bring-to-front','Öne getir',need(i=>{i.style.position='relative';i.style.zIndex=10}),'Öne'),rb('send-to-back','Arkaya gönder',need(i=>{i.style.position='relative';i.style.zIndex=-1}),'Arkaya')]}
function wrap(i,m){i.style.float='';i.style.display='';i.style.margin='';if(m==='left'){i.style.float='left';i.style.margin='4px 14px 6px 0'}else if(m==='right'){i.style.float='right';i.style.margin='4px 0 6px 14px'}else if(m==='center'){i.style.display='block';i.style.margin='8px auto'}}
// ---------- BAŞVURULAR ----------
const heads=()=>$$$('h1,h2,h3,h4,h5,h6');
function pageOf(n){const bgs=[...document.querySelectorAll('#sheet .pgbg')];if(!bgs.length)return'';const t=n.getBoundingClientRect().top;let i=1;bgs.forEach((b,k)=>{if(b.getBoundingClientRect().top<=t+4)i=k+1});return i}
function hid(h){if(!h.id)h.id='hd-'+uid().slice(-6);return h.id}
function buildToc(d){const lv=+d.dataset.lv||3;let h='<h4>İçindekiler</h4>';heads().forEach(x=>{const l=+x.tagName[1];if(l>lv||x.closest('.toc'))return;h+=`<div class="te" style="margin-left:${(l-1)*18}px"><a href="#${hid(x)}">${esc_(x.textContent)}</a><span class="dots"></span><span>${pageOf(x)}</span></div>`});d.innerHTML=h}
async function tocInsert(){const lv=await ask('Kaç başlık düzeyi gösterilsin? (1-6)',{value:'3'});if(!lv)return;const old=ED().querySelector('.toc');if(old)old.remove();ins(`<div class="toc" data-lv="${Math.min(6,Math.max(1,parseInt(lv)||3))}" contenteditable="false"></div><p><br></p>`);await updateAll()}
const CAPS={'Şekil':'img:not([data-shape])','Tablo':'table','Denklem':'.katex'};
function capAdd(type){const sel_=getSelection(),n=sel_.anchorNode&&(sel_.anchorNode.nodeType===3?sel_.anchorNode.parentElement:sel_.anchorNode);let t=window.__selImg||(n&&n.closest&&n.closest('table'));ask(type+' başlığı').then(v=>{const html=`<p class="cap" data-t="${type}">${type} <span class="cn">0</span>${v?': '+esc_(v):''}</p>`;if(t){const host=t.closest('p')||t;host.insertAdjacentHTML('afterend',html)}else ins(html);renum();edCh()})}
function renum(){const cnt={};$$$('p.cap').forEach(c=>{const t=c.dataset.t;cnt[t]=(cnt[t]||0)+1;const s=c.querySelector('.cn');if(s)s.textContent=cnt[t];hid(c)});$$$('a.xref').forEach(a=>{const t=ED().querySelector(a.getAttribute('href'));if(t&&t.classList.contains('cap'))a.textContent=t.textContent.split(':')[0]})}
function buildList(d){const t=d.dataset.t;let h=`<h4>${t==='Şekil'?'Şekiller':t==='Tablo'?'Tablolar':t+' dizini'} dizini</h4>`;$$$('p.cap').filter(c=>c.dataset.t===t).forEach(c=>{h+=`<div class="te"><a href="#${hid(c)}">${esc_(c.textContent)}</a><span class="dots"></span><span>${pageOf(c)}</span></div>`});d.innerHTML=h}
function listInsert(t){ins(`<div class="lof" data-t="${t}" contenteditable="false"></div><p><br></p>`);updateAll()}
// dizin
async function ixMark(){const t=getSelection().toString().trim();if(!t)return toast('Önce dizine eklenecek kelimeyi seçin.');const k=await ask('Dizin girdisi',{value:t});if(k)spanSel('border-bottom:1px dotted #E8590C'),(()=>{const s=getSelection().anchorNode;const sp=s&&(s.nodeType===3?s.parentElement:s);if(sp&&sp.tagName==='SPAN'){sp.className='ix';sp.dataset.ix=k.trim()}edCh()})()}
function buildIx(d){const m={};$$$('span.ix').forEach(x=>{const k=x.dataset.ix;(m[k]=m[k]||new Set()).add(pageOf(x)||'•')});const keys=Object.keys(m).sort((a,b)=>a.localeCompare(b,'tr'));let h='<h4>Dizin</h4>',cur='';keys.forEach(k=>{const L=k[0].toLocaleUpperCase('tr');if(L!==cur){cur=L;h+=`<b>${esc_(L)}</b>`}h+=`<p>${esc_(k)}, ${[...m[k]].join(', ')}</p>`});d.innerHTML=h}
// kaynakça
const REFT=[['kitap','Kitap'],['makale','Makale'],['web','Web sayfası'],['tez','Tez'],['rapor','Rapor']];
const refs=()=>{const p=page();p.refs=p.refs||[];return p.refs};
const citeStyle=()=>cfgx(page()).cite||'APA';
const sur=a=>String(a||'').split(',')[0].trim().split(' ').slice(-1)[0];
const authorFmt=(a)=>String(a||'').trim();
function cite(r){const s=citeStyle();return s==='MLA'?`(${sur(r.author)})`:s==='Chicago'?`(${sur(r.author)} ${r.year||'t.y.'})`:`(${sur(r.author)}, ${r.year||'t.y.'})`}
function bibEntry(r){const s=citeStyle(),it=t=>`<i>${esc_(t)}</i>`,a=authorFmt(r.author);
 if(s==='MLA')return `${esc_(a)}. ${it(r.title)}. ${esc_([r.pub,r.year].filter(Boolean).join(', '))}.${r.url?' '+esc_(r.url):''}`;
 if(s==='Chicago')return `${esc_(a)}. ${esc_(r.year||'t.y.')}. ${it(r.title)}. ${esc_(r.pub||'')}.${r.url?' '+esc_(r.url):''}`;
 return `${esc_(a)}. (${esc_(r.year||'t.y.')}). ${it(r.title)}. ${esc_(r.pub||'')}.${r.url?' '+esc_(r.url):''}`}
function buildBib(d){const l=[...refs()].sort((a,b)=>String(a.author).localeCompare(String(b.author),'tr'));d.innerHTML=`<h4>Kaynakça (${citeStyle()})</h4>`+(l.length?l.map(r=>`<p>${bibEntry(r)}</p>`).join(''):'<p>Kaynak eklenmedi.</p>')}
function refDlg(edit){const r=edit||{id:uid(),type:'kitap'};dlg(edit?'Kaynağı düzenle':'Kaynak ekle',d=>{const f={type:sel(REFT,r.type),author:el('input',{value:r.author||'',placeholder:'Soyad, Ad'}),title:el('input',{value:r.title||''}),year:el('input',{value:r.year||'',style:'width:90px'}),pub:el('input',{value:r.pub||'',placeholder:'Yayınevi / dergi'}),url:el('input',{value:r.url||'',placeholder:'https://…'})};
 d.append(lab('Tür',f.type),lab('Yazar',f.author),lab('Eser adı',f.title),lab('Yıl',f.year),lab('Yayınevi/dergi',f.pub),lab('Adres',f.url),acts(btn('Kaydet',()=>{if(!f.title.value.trim())return toast('Eser adı gerekli.');Object.assign(r,{type:f.type.value,author:f.author.value.trim(),title:f.title.value.trim(),year:f.year.value.trim(),pub:f.pub.value.trim(),url:f.url.value.trim()});if(!edit)refs().push(r);save();closeKd();refMgr()}),btn('Kapat',closeKd)))})}
function refMgr(){const l=refs();dlg('Kaynak yöneticisi',d=>{const st=sel([['APA','APA'],['MLA','MLA'],['Chicago','Chicago']],citeStyle());st.onchange=()=>window.__setCfg({cite:st.value});
 d.append(lab('Atıf stili',st));const box=el('div',{style:'max-height:260px;overflow:auto;margin:8px 0'});if(!l.length)box.append(el('div',{textContent:'Henüz kaynak yok.',style:'color:var(--muted);padding:10px'}));
 l.forEach(r=>box.append(el('div',{style:'display:flex;gap:6px;align-items:center;padding:4px 0;border-bottom:1px solid var(--line)'},el('span',{style:'flex:1',innerHTML:`<b>${esc_(sur(r.author)||'?')}</b> (${esc_(r.year||'t.y.')}) — ${esc_(r.title)}`}),btn('Düzenle',()=>{closeKd();refDlg(r)}),btn('Sil',()=>{p0().refs=refs().filter(x=>x!==r);save();closeKd();refMgr()}))));
 d.append(box,acts(btn('+ Kaynak ekle',()=>{closeKd();refDlg()}),btn('Kapat',closeKd)))})}
const p0=()=>page();
function citeInsert(){const l=refs();if(!l.length)return refDlg();choose('Atıf ekle',l.map(r=>[cite(r)+'  '+r.title,()=>ins(`<span class="cit" data-ref="${r.id}">${esc_(cite(r))}</span>&nbsp;`)]))}
function bibInsert(){const o=ED().querySelector('.bib');if(o)o.remove();ins('<div class="bib" contenteditable="false"></div><p><br></p>');updateAll()}
async function endnote(){const t=await ask('Sonnot metni');if(!t)return;let box=ED().querySelector('.endnotes');if(!box){ED().insertAdjacentHTML('beforeend','<div class="endnotes" contenteditable="false"><hr><h4>Sonnotlar</h4><ol></ol></div>');box=ED().querySelector('.endnotes')}box.querySelector('ol').insertAdjacentHTML('beforeend','<li>'+esc_(t)+'</li>');const n=box.querySelectorAll('li').length;ins(`<sup class="en">[${n}]</sup>`)}
async function updateAll(){renum();const run=()=>{$$$('.toc').forEach(buildToc);$$$('.lof').forEach(buildList);$$$('.idx').forEach(buildIx);$$$('.bib').forEach(buildBib);$$$('.cit').forEach(c=>{const r=refs().find(x=>x.id===c.dataset.ref);if(r)c.textContent=cite(r)})};
 run();await sleep(480);run();edCh();navRender();toast('Başvurular güncellendi.')}
window.__updateRefs=updateAll;
RIBX['Başvurular']=(body,{A})=>{
 A(grp(el('span',{className:'cl',textContent:'İçindekiler'}),rb('table-of-contents','İçindekiler ekle',tocInsert,'İçindekiler'),rb('refresh-cw','Tümünü güncelle',updateAll,'Güncelle')),sep());
 A(grp(el('span',{className:'cl',textContent:'Dipnotlar'}),rb('superscript','Dipnot ekle',()=>addFootnote(),'Dipnot'),rb('notebook-text','Sonnot ekle',endnote,'Sonnot')),sep());
 A(grp(el('span',{className:'cl',textContent:'Kaynakça'}),rb('library','Kaynakları yönet',refMgr,'Kaynaklar'),rb('quote','Atıf ekle',citeInsert,'Atıf ekle'),rb('book-marked','Kaynakça oluştur',bibInsert,'Kaynakça')),sep());
 A(grp(el('span',{className:'cl',textContent:'Başlıklar'}),rb('image','Şekil başlığı',()=>capAdd('Şekil'),'Şekil başlığı'),rb('table','Tablo başlığı',()=>capAdd('Tablo'),'Tablo başlığı'),rb('sigma','Denklem numarası',()=>capAdd('Denklem'),'Denklem no'),rb('list','Şekiller dizini',()=>listInsert('Şekil'),'Şekiller dizini'),rb('list','Tablolar dizini',()=>listInsert('Tablo'),'Tablolar dizini')),sep());
 A(grp(el('span',{className:'cl',textContent:'Dizin'}),rb('tag','Girdiyi işaretle',ixMark,'İşaretle'),rb('list-ordered','Dizin ekle',()=>{const o=ED().querySelector('.idx');if(o)o.remove();ins('<div class="idx" contenteditable="false"></div><p><br></p>');updateAll()},'Dizin ekle')),sep());
 A(grp(el('span',{className:'cl',textContent:'Başvuru'}),rb('corner-down-right','Çapraz başvuru',()=>{const b=[...document.querySelectorAll('#ribbon button')].find(x=>x.title==='Çapraz başvuru');b&&b.click()},'Çapraz başvuru'),rb('bookmark','Yer işareti',()=>{ask('Yer işareti adı').then(n=>{if(!n)return;ins(`<span class="bkm" id="bm-${esc_(n.trim().replace(/\s+/g,'-').toLowerCase())}" data-bm="${esc_(n.trim())}">🔖</span>`)})},'Yer işareti')))};
// çapraz başvuru düğmesi Başvurular'da Ekle'ye bağlı olmasın
{const x=RIBX['Başvurular'];RIBX['Başvurular']=(b,o)=>{x(b,o);const bt=[...b.querySelectorAll('button')].find(t=>t.title==='Çapraz başvuru');if(bt)bt.onclick=()=>xrefPick()}}
function xrefPick(){const items=[];$$$('.bkm').forEach(b=>items.push(['🔖 '+b.dataset.bm,b.id,b.dataset.bm]));heads().forEach(h=>items.push(['§ '+h.textContent.slice(0,50),hid(h),h.textContent.trim()]));$$$('p.cap').forEach(c=>items.push(['▣ '+c.textContent.slice(0,50),hid(c),c.textContent.split(':')[0]]));if(!items.length)return toast('Başvurulacak başlık, yer işareti veya şekil başlığı yok.');choose('Çapraz başvuru hedefi',items.map(([l,id,t])=>[l,()=>ins(`<a class="xref" href="#${id}">${esc_(t)}</a>&nbsp;`)]))}
// ---------- GÖZDEN GEÇİR ----------
let track=false;const AU=()=>(page()?.doc?.author)||'Ben';
ED().addEventListener('beforeinput',e=>{if(!track||!ED().isContentEditable)return;const t=e.inputType,s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0),pe=n=>n&&(n.nodeType===3?n.parentElement:n);
 if(t==='insertText'||t==='insertFromPaste'||t==='insertFromDrop'){
  if(!r.collapsed){/* seçimi silinmiş say */const rr=r.cloneRange();const sb=pe(rr.startContainer).closest('p,li,h1,h2,h3,h4,h5,h6,div'),eb=pe(rr.endContainer).closest('p,li,h1,h2,h3,h4,h5,h6,div');if(sb===eb&&!pe(rr.startContainer).closest('ins.tc')){const d=document.createElement('del');d.className='tc';d.dataset.a=AU();d.dataset.t=Date.now();d.append(rr.extractContents());rr.insertNode(d);const n=document.createRange();n.setStartAfter(d);n.collapse(true);s.removeAllRanges();s.addRange(n)}}
  const r2=s.getRangeAt(0);if(pe(r2.startContainer).closest('ins.tc'))return;e.preventDefault();const txt=t==='insertText'?e.data:(e.dataTransfer?e.dataTransfer.getData('text/plain'):'');
  if(t==='insertFromPaste'){navigator.clipboard.readText().then(x=>put(x)).catch(()=>{});return}put(txt);
  function put(x){if(!x)return;const i=document.createElement('ins');i.className='tc';i.dataset.a=AU();i.dataset.t=Date.now();i.textContent=x;const rg=getSelection().getRangeAt(0);rg.insertNode(i);const n=document.createRange();n.setStart(i.firstChild,i.firstChild.length);n.collapse(true);getSelection().removeAllRanges();getSelection().addRange(n);edCh()}
  return}
 if(/^delete/.test(t)){
  if(r.collapsed){s.modify('extend',/Forward$/.test(t)?'forward':'backward',/Word/.test(t)?'word':'character')}
  const rg=s.getRangeAt(0);if(rg.collapsed)return;const a=pe(rg.startContainer),b=pe(rg.endContainer);
  if(a.closest('ins.tc')&&b.closest('ins.tc'))return; // kendi eklemesi: gerçekten sil
  const ba=a.closest('p,li,h1,h2,h3,h4,h5,h6,div'),bb=b.closest('p,li,h1,h2,h3,h4,h5,h6,div');if(ba!==bb){toast('Paragraflar arası silme izlenemez; tek paragrafta silin.');e.preventDefault();s.collapseToEnd();return}
  e.preventDefault();if(a.closest('del.tc'))return;const d=document.createElement('del');d.className='tc';d.dataset.a=AU();d.dataset.t=Date.now();d.append(rg.extractContents());rg.insertNode(d);const n=document.createRange();if(/Forward$/.test(t))n.setStartAfter(d);else n.setStartBefore(d);n.collapse(true);s.removeAllRanges();s.addRange(n);edCh()}});
function tcSel(fnIns,fnDel,all){const s=getSelection();const rg=s.rangeCount?s.getRangeAt(0):null;let n=0;$$$('ins.tc,del.tc').forEach(x=>{if(!all&&!(rg&&rg.intersectsNode(x)))return;n++;if(x.tagName==='INS')fnIns(x);else fnDel(x)});if(n)edCh();else toast(all?'Belgede izlenen değişiklik yok.':'Seçimde izlenen değişiklik yok.')}
const unwrap=x=>{x.replaceWith(...x.childNodes)};
const accept=all=>tcSel(unwrap,x=>x.remove(),all),reject=all=>tcSel(x=>x.remove(),unwrap,all);
function nextChange(){const l=$$$('ins.tc,del.tc');if(!l.length)return toast('İzlenen değişiklik yok.');const s=getSelection();const cur=s.anchorNode;let i=l.findIndex(x=>cur&&(x.compareDocumentPosition(cur)&Node.DOCUMENT_POSITION_PRECEDING)&&!x.contains(cur));if(i<0)i=0;const x=l[i];x.scrollIntoView({block:'center'});const r=document.createRange();r.selectNode(x);s.removeAllRanges();s.addRange(r)}
function wordDiff(a,b){const A=a.split(/(\s+)/),B=b.split(/(\s+)/);if(A.length*B.length>6e6)return null;const n=A.length,m=B.length,L=Array.from({length:n+1},()=>new Uint16Array(m+1));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=A[i]===B[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);let i=0,j=0,o='';while(i<n&&j<m){if(A[i]===B[j]){o+=esc_(A[i]);i++;j++}else if(L[i+1][j]>=L[i][j+1]){o+='<del class="tc">'+esc_(A[i])+'</del>';i++}else{o+='<ins class="tc">'+esc_(B[j])+'</ins>';j++}}while(i<n)o+='<del class="tc">'+esc_(A[i++])+'</del>';while(j<m)o+='<ins class="tc">'+esc_(B[j++])+'</ins>';return o}
function compare(){const cur=page(),l=S.pages.filter(q=>!q.deleted&&!q.enc&&q!==cur&&kindOf(q)==='belge');if(!l.length)return toast('Karşılaştırılacak başka belge yok.');choose('Bu belge ile karşılaştırılacak belge (eski sürüm)',l.map(q=>[titleOf(q),()=>{const tx=h=>{const d=document.createElement('div');d.innerHTML=h;return d.innerText.replace(/\n{3,}/g,'\n\n')};const o=wordDiff(tx(q.html),tx(cur.html));if(o==null)return toast('Belgeler karşılaştırma için çok uzun.');const np=newKind('belge');np.title='Karşılaştırma: '+titleOf(q)+' → '+titleOf(cur);np.html='<p>'+o.replace(/\n/g,'<br>')+'</p>';np.updated=Date.now();save();show();toast('Fark belgesi oluşturuldu: silinenler kırmızı, eklenenler mavi.')}]))}
function appendDoc(){const cur=page(),l=S.pages.filter(q=>!q.deleted&&!q.enc&&q!==cur);choose('Bu belgeye eklenecek belge',l.map(q=>[titleOf(q),()=>{ED().insertAdjacentHTML('beforeend','<div class="pbk" contenteditable="false"></div>'+q.html);edCh();toast('Belge sonuna eklendi.')}]))}
function wc(){const s=window.__stats(),sel_=getSelection().toString().trim(),sw=sel_?sel_.split(/\s+/).length:0;dlg('Kelime sayısı',d=>d.append(el('div',{style:'line-height:2;font-size:15px',innerHTML:`Sayfa: <b>${s.pages}</b><br>Kelime: <b>${s.words}</b>${sw?` (seçili: ${sw})`:''}<br>Karakter (boşluklu): <b>${s.chars}</b><br>Karakter (boşluksuz): <b>${s.nsp}</b><br>Paragraf: <b>${s.paras}</b><br>Okuma süresi: <b>~${Math.max(1,Math.round(s.words/200))} dk</b>`}),acts(btn('Kapat',closeKd))))}
const web=u=>(window.openUrl||(x=>window.open(x,'_blank')))(u);
RIBMORE['Gözden geçir']=(body,A,p)=>{const c=cfgx(p);
 A(sep(),grp(el('span',{className:'cl',textContent:'Yazım'}),rb('whole-word','Kelime sayısı',wc,'Kelime sayısı'),
  rsel([['','Belge dili'],['tr','Türkçe'],['en','English'],['de','Deutsch'],['fr','Français'],['es','Español']],v=>v&&window.__setCfg({lang:v}),'Belge dili / yazım denetimi dili',96),
  rb('book-a','Eş anlamlılar (web)',()=>{const t=getSelection().toString().trim();if(!t)return toast('Önce bir kelime seçin.');web('https://www.google.com/search?q='+encodeURIComponent(t+' eş anlamlısı'))},'Eş anlamlılar'),
  rb('languages','Çeviri (web)',()=>{const t=getSelection().toString().trim()||ED().innerText.slice(0,1500);web('https://translate.google.com/?sl=auto&tl='+(c.lang==='en'?'tr':'en')+'&text='+encodeURIComponent(t)+'&op=translate')},'Çeviri')),sep());
 A(grp(el('span',{className:'cl',textContent:'Değişiklikler'}),rb('git-pull-request-draft','Değişiklikleri izle',()=>{track=!track;toast(track?'İzleme açık: eklemeler mavi, silmeler kırmızı gösterilir.':'İzleme kapalı.');YZ.buildRibbon()},'İzle',track),
  rb('check','Kabul et (seçili)',()=>accept(false),'Kabul'),rb('check-check','Tümünü kabul et',()=>accept(true),'Tümü kabul'),rb('x','Reddet (seçili)',()=>reject(false),'Reddet'),rb('x-circle','Tümünü reddet',()=>reject(true),'Tümü reddet'),rb('chevrons-right','Sonraki değişiklik',nextChange,'Sonraki')),sep());
 A(grp(el('span',{className:'cl',textContent:'Karşılaştır'}),rb('git-compare','Belgeleri karşılaştır',compare,'Karşılaştır'),rb('files','Belge ekle / birleştir',appendDoc,'Birleştir'),rb(p?.doc?.ro?'lock-open':'lock','Düzenlemeyi kısıtla (salt okunur)',()=>{p.doc=Object.assign({},p.doc,{ro:!p.doc?.ro});save();const e=ED();e.contentEditable=p.doc.ro?'false':'true';$('#title').readOnly=!!p.doc.ro;YZ.buildRibbon()},'Kısıtla',!!p?.doc?.ro)))};
// ---------- GÖRÜNÜM ----------
function fitH(){const p=page(),c=cfgx(p),b=SIZES[modeBase(c.mode)]||SIZES.a4,land=/y$/.test(c.mode),H=land?b[1]:b[2],avail=($('#scroll').clientHeight||700)-50;window.__setCfg({zoom:Math.max(30,Math.min(200,Math.floor(avail/H*100)))})}
RIBMORE['Görünüm']=(body,A,p)=>{const c=cfgx(p);
 A(sep(),grp(el('span',{className:'cl',textContent:'Belge görünümleri'}),
  rb('book-open','Okuma görünümü',()=>{window.__setCfg({outline:false});document.body.classList.add('focus');toast('Okuma görünümü. Çıkmak için Odak modunu kapatın (Görünüm > Odak).')},'Okuma'),
  rb('file-text','Yazdırma düzeni',()=>window.__setCfg({mode:SIZES[modeBase(c.mode)]?c.mode:'a4',outline:false}),'Yazdırma düzeni',!!SIZES[modeBase(c.mode)]&&!c.outline),
  rb('globe','Web düzeni',()=>window.__setCfg({mode:'inf',outline:false}),'Web düzeni',c.mode==='inf'&&!c.outline),
  rb('list-tree','Anahat görünümü',()=>window.__setCfg({outline:!c.outline}),'Anahat',!!c.outline),
  rb('notebook','Taslak / not görünümü',()=>window.__setCfg({mode:'ser',outline:false}),'Taslak',c.mode==='ser'&&!c.outline)),sep());
 A(grp(el('span',{className:'cl',textContent:'Göster'}),rb('ruler','Cetveller',()=>{const b=$('#bRuler');b?b.click():toast('Cetvel bu görünümde yok.')},'Cetvel'),rb('grid-3x3','Kılavuz çizgileri',()=>window.__setCfg({grid:!c.grid}),'Kılavuz',!!c.grid),rb('panel-left','Gezinti paneli',()=>window.__setCfg({nav:!c.nav}),'Gezinti paneli',!!c.nav)),sep());
 A(grp(el('span',{className:'cl',textContent:'Yakınlaştır'}),rb('move-horizontal','Sayfa genişliğine sığdır',()=>window.__setCfg({zoom:100}),'Genişliğe sığdır'),rb('file','Tek sayfa',fitH,'Tek sayfa'),rb('files','Çoklu sayfa',()=>window.__setCfg({zoom:50}),'Çoklu sayfa'),
  rsel([['','Yakınlaştırma'],['50','%50'],['75','%75'],['100','%100'],['125','%125'],['150','%150'],['200','%200']],v=>v&&window.__setCfg({zoom:+v}),'Yakınlaştırma yüzdesi',110)))};
// gezinti paneli
const navp=el('div',{id:'navp',hidden:true});document.body.append(navp);let navTab='Başlıklar',drag=null;
function navRender(){const c=cfgx(page());const on=!!c.nav&&view.mode==='belge'&&page();navp.hidden=!on;if(!on)return;const sc=$('#scroll').getBoundingClientRect();navp.style.left=sc.left+'px';navp.style.top=sc.top+'px';navp.style.bottom='0px';navp.textContent='';
 const nh=el('div',{className:'nh'},...['Başlıklar','Sayfalar','Ara'].map(n=>btn(n,()=>{navTab=n;navRender()})));[...nh.children].forEach(b=>b.classList.toggle('on',b.textContent===navTab));const nb=el('div',{className:'nb'});navp.append(nh,nb);
 if(navTab==='Başlıklar'){const hs=heads();if(!hs.length)nb.append(el('div',{style:'color:var(--muted);padding:10px;font-size:13px',textContent:'Belgede başlık yok. Giriş > Stiller ile Başlık 1-6 uygulayın.'}));
  hs.forEach(h=>{const i=el('div',{className:'ni h'+h.tagName[1],textContent:h.textContent||'(boş başlık)',draggable:true,style:`padding-left:${6+(h.tagName[1]-1)*12}px`,title:'Tıkla: git · Sürükle: bölümü taşı',onclick:()=>h.scrollIntoView({block:'start',behavior:'smooth'}),ondragstart:e=>{drag=h;e.dataTransfer.setData('text/plain','h')},ondragover:e=>{e.preventDefault();i.classList.add('over')},ondragleave:()=>i.classList.remove('over'),ondrop:e=>{e.preventDefault();i.classList.remove('over');moveSection(drag,h)}});nb.append(i)})}
 else if(navTab==='Sayfalar'){const n=window.__pages||1;if(!document.querySelector('#sheet .pgbg'))nb.append(el('div',{style:'color:var(--muted);padding:10px;font-size:13px',textContent:'Sayfa listesi A4/Letter gibi sayfa düzenlerinde görünür.'}));for(let k=0;k<n;k++){const bg=document.querySelectorAll('#sheet .pgbg')[k];if(bg)nb.append(el('div',{className:'ni',textContent:'Sayfa '+(k+1),onclick:()=>bg.scrollIntoView({block:'start',behavior:'smooth'})}))}}
 else{const q=el('input',{placeholder:'Belgede ara…',style:'width:100%'}),res=el('div',{});q.oninput=()=>{res.textContent='';const t=q.value.trim().toLowerCase();if(t.length<2)return;const w=document.createTreeWalker(ED(),NodeFilter.SHOW_TEXT);let n=0,x;while((x=w.nextNode())&&n<40){const i=x.data.toLowerCase().indexOf(t);if(i>=0){n++;const nd=x;res.append(el('div',{className:'ni',textContent:'…'+nd.data.slice(Math.max(0,i-18),i+40),onclick:()=>{const r=document.createRange();r.setStart(nd,i);r.setEnd(nd,i+t.length);const s=getSelection();s.removeAllRanges();s.addRange(r);nd.parentElement.scrollIntoView({block:'center'})}}))}}if(!n)res.append(el('div',{style:'color:var(--muted);padding:8px',textContent:'Sonuç yok.'}))};nb.append(q,res)}}
function moveSection(a,b){if(!a||a===b||a.contains(b))return;const lv=+a.tagName[1],nodes=[a];let n=a.nextElementSibling;while(n&&!(/^H[1-6]$/.test(n.tagName)&&+n.tagName[1]<=lv)){nodes.push(n);n=n.nextElementSibling}if(nodes.includes(b))return;nodes.forEach(x=>b.parentNode.insertBefore(x,b));edCh();navRender()}
{const sy=syncEditor;let tm;syncEditor=function(){sy();clearTimeout(tm);tm=setTimeout(()=>{if(!navp.hidden&&navTab!=='Ara')navRender()},700)}}
addEventListener('resize',navRender);
// ---------- bağlamsal sekmeler ----------
const BASE=['Dosya','Giriş','Ekle','Sayfa düzeni','Başvurular','Gözden geçir','Görünüm'];let ctxKey='';
function target(){const s=getSelection(),n=s.anchorNode&&(s.anchorNode.nodeType===3?s.anchorNode.parentElement:s.anchorNode);if(window.__selImg&&ED().contains(window.__selImg))return window.__selImg.dataset.chart?'Grafik':window.__selImg.dataset.shape?'Şekil biçimi':'Resim biçimi';if(n&&ED().contains(n)&&n.closest('table'))return 'Tablo düzeni';return ''}
function ctxUpdate(sw){const k=target();if(k===ctxKey)return;ctxKey=k;window.RIBTABS=BASE.concat(k?[k]:[]);if(k&&sw)YZ.tab=k;else if(!k&&BASE.indexOf(YZ.tab)<0)YZ.tab='Giriş';if(!$('#ribbon').hidden)YZ.buildRibbon();$$('#ribbon .rtabs button').forEach(b=>{if(b.textContent===k)b.classList.add('ctx')})}
ED().addEventListener('click',e=>{ED().querySelectorAll('img.objsel').forEach(x=>x.classList.remove('objsel'));const i=e.target.tagName==='IMG'?e.target:null;window.__selImg=i;if(i)i.classList.add('objsel');ctxUpdate(true)});
document.addEventListener('selectionchange',()=>{if(!ED().contains(getSelection().anchorNode))return;if(window.__selImg&&!getSelection().isCollapsed===false&&false)return;ctxUpdate(false)});
{const bk=YZ.buildRibbon;}
{const rh=window.ribHook;window.ribHook=function(){rh&&rh();$$('#ribbon .rtabs button').forEach(b=>{if(b.textContent===ctxKey&&ctxKey)b.classList.add('ctx')})}}
const need=fn=>()=>{const i=window.__selImg;if(!i)return toast('Önce bir nesneye tıklayın.');fn(i);edCh()};
const imgSize=(i,pct)=>{i.style.width=pct+'%';i.style.height='auto'};
function filt(i,k,v){const m=Object.fromEntries((i.style.filter||'').split(/\)\s*/).filter(Boolean).map(x=>x.split('(')));m[k]=v;i.style.filter=Object.entries(m).filter(([a,b])=>b!=null).map(([a,b])=>a+'('+b+')').join(' ')}
function common(A){
 A(grp(el('span',{className:'cl',textContent:'Boyut'}),rsel([['','Genişlik'],['10','%10'],['25','%25'],['50','%50'],['75','%75'],['100','%100']],v=>v&&need(i=>imgSize(i,v))(),'Genişlik',90),rb('rotate-cw','Sağa 90°',need(i=>{const m=/rotate\((-?\d+)deg\)/.exec(i.style.transform||'');i.style.transform='rotate('+((m?+m[1]:0)+90)%360+'deg)'}),'Döndür'),rb('rotate-ccw','Sola 90°',need(i=>{const m=/rotate\((-?\d+)deg\)/.exec(i.style.transform||'');i.style.transform='rotate('+((m?+m[1]:0)-90)%360+'deg)'}),'Sola döndür'),rb('flip-horizontal-2','Yatay çevir',need(i=>{i.style.transform=/scaleX\(-1\)/.test(i.style.transform||'')?(i.style.transform||'').replace(/\s*scaleX\(-1\)/,''):(i.style.transform||'')+' scaleX(-1)'}),'Çevir')),sep());
 A(grp(el('span',{className:'cl',textContent:'Efekt'}),rsel([['','Şeffaflık'],['1','%100'],['.8','%80'],['.6','%60'],['.4','%40'],['.2','%20']],v=>v&&need(i=>i.style.opacity=v)(),'Şeffaflık',92),
  rsel([['','Renk'],['reset','Normal'],['gri','Gri tonlama'],['sepya','Sepya'],['parlak','Parlak'],['soluk','Soluk'],['kontrast','Yüksek kontrast'],['ters','Negatif']],v=>v&&need(i=>{i.style.filter='';({gri:()=>filt(i,'grayscale','1'),sepya:()=>filt(i,'sepia','.9'),parlak:()=>filt(i,'brightness','1.25'),soluk:()=>filt(i,'opacity','.7'),kontrast:()=>filt(i,'contrast','1.5'),ters:()=>filt(i,'invert','1')})[v]?.()})(),'Renk ayarı',110),
  rsel([['','Çerçeve'],['none','Yok'],['2px solid #17233B','İnce siyah'],['4px solid #2F5BD0','Mavi'],['6px double #6B7391','Çift'],['8px solid #fff;box-shadow:0 0 0 1px #0003','Beyaz çerçeve']],v=>v&&need(i=>{i.style.border=v.split(';')[0]})(),'Resim çerçevesi',100),
  rsel([['','Gölge / köşe'],['none','Gölge yok'],['0 4px 14px #0004','Gölge'],['0 0 0 4px #fff,0 4px 16px #0005','Kâğıt gibi'],['r','Yuvarlak köşe'],['c','Daire'],['s','Köşe yok']],v=>v&&need(i=>{if(v==='r')i.style.borderRadius='16px';else if(v==='c')i.style.borderRadius='50%';else if(v==='s')i.style.borderRadius='0';else i.style.boxShadow=v==='none'?'':v})(),'Gölge ve köşeler',104),
  rsel([['','Kırp'],['none','Kırpma yok'],['inset(8% 0 8% 0)','Üst/alt kırp'],['inset(0 8% 0 8%)','Sağ/sol kırp'],['inset(10%)','Çevreden kırp'],['circle(48%)','Daire'],['ellipse(50% 40%)','Elips']],v=>v&&need(i=>i.style.clipPath=v==='none'?'':v)(),'Kırpma',92)),sep());
 A(grp(el('span',{className:'cl',textContent:'Yerleşim'}),rb('image','Metinle aynı satırda',need(i=>wrap(i,'')),'Satır içi'),...objGroupBtns(),rb('trash-2','Nesneyi sil',need(i=>{(i.closest('p')&&i.closest('p').children.length===1&&!i.closest('p').textContent.trim()?i.closest('p'):i).remove();window.__selImg=null;ctxUpdate(false)}),'Sil')))}
RIBX['Resim biçimi']=(body,{A})=>common(A);
RIBX['Şekil biçimi']=(body,{A})=>{
 const re=(k,v)=>need(i=>{let s=decodeURIComponent(i.src.split(',').slice(1).join(','));s=s.replace(new RegExp(k+'="[^"]*"'),k+'="'+v+'"');i.src=dataUri(s)});
 A(grp(el('span',{className:'cl',textContent:'Şekil stilleri'}),el('span',{className:'cl'},'Dolgu',el('input',{type:'color',value:'#DDE6FF',oninput:e=>re('fill',e.target.value)()})),el('span',{className:'cl'},'Kontur',el('input',{type:'color',value:'#2F5BD0',oninput:e=>re('stroke',e.target.value)()})),rsel([['','Kontur kalınlığı'],['1','İnce'],['3','Orta'],['6','Kalın'],['10','Çok kalın']],v=>v&&re('stroke-width',v)(),'Kontur',120),rb('copy','Çoğalt',need(i=>i.after(i.cloneNode(true))),'Çoğalt')),sep());common(A)};
RIBX['Grafik']=(body,{A})=>{A(grp(el('span',{className:'cl',textContent:'Grafik'}),rb('pencil','Veriyi düzenle',()=>window.__selImg&&window.__chartDlg(window.__selImg),'Veri düzenle'),
 rsel([['','Grafik türü'],['bar','Sütun'],['line','Çizgi'],['pie','Pasta']],v=>{const i=window.__selImg;if(!i||!v)return;const m=JSON.parse(i.dataset.chart);m.type=v;i.dataset.chart=JSON.stringify(m);i.src=dataUri(window.__chart.chartSvg(v,m.title,window.__chart.parseData(m.data)));edCh()},'Grafik türü',110),
 rsel([['','Renk paleti'],['0','Varsayılan'],['1','Sıcak'],['2','Pastel'],['3','Tek renk mavi']],v=>{const i=window.__selImg;if(!i||v==='')return;const m=JSON.parse(i.dataset.chart),P=[null,['#E8590C','#C92A2A','#F2C94C','#D9480F','#862E9C','#B23AA8'],['#FFB5C2','#9FD8FF','#B8E6A1','#E3C6FF','#FFC999','#FFE680'],['#2F5BD0','#4C74E0','#6F91EA','#93AEF1','#B7C9F6','#DAE3FA']][+v];i.src=dataUri(window.__chart.chartSvg(m.type,m.title,window.__chart.parseData(m.data),P));edCh()},'Grafik stilleri',112)),sep());common(A)};
// tablo
const cell=()=>{const s=getSelection(),n=s.anchorNode&&(s.anchorNode.nodeType===3?s.anchorNode.parentElement:s.anchorNode);return n&&n.closest&&n.closest('td,th')};
const CST='border:1px solid #9aa3b8;padding:6px 10px;';
function tb(fn){return()=>{const c=cell();if(!c)return toast('Önce bir tablo hücresine tıklayın.');fn(c,c.closest('table'));edCh()}}
const addRow=below=>tb((c,t)=>{const r=c.parentElement,n=r.cloneNode(true);n.querySelectorAll('td,th').forEach(x=>{x.innerHTML='<br>';if(x.tagName==='TH'){const d=document.createElement('td');d.style.cssText=CST;d.innerHTML='<br>';x.replaceWith(d)}});below?r.after(n):r.before(n)});
const addCol=right=>tb((c,t)=>{const i=c.cellIndex;[...t.rows].forEach(r=>{const x=r.cells[Math.min(i,r.cells.length-1)],n=x.cloneNode(false);n.innerHTML='<br>';n.removeAttribute('colspan');right?x.after(n):x.before(n)})});
const TSTY={'Izgara':['1px solid #9aa3b8','#EEF2FF','transparent'],'Çizgili (zebra)':['1px solid #d5dbe8','#2F5BD0','#F4F7FF'],'Koyu başlık':['1px solid #17233B','#17233B','transparent'],'Minimal':['0 none','transparent','transparent'],'Renkli':['1px solid #E8590C','#E8590C','#FFF4EC']};
function tstyle(n){return tb((c,t)=>{const [bd,hd,zb]=TSTY[n];t.querySelectorAll('td,th').forEach(x=>x.style.border=bd);[...t.rows].forEach((r,i)=>{[...r.cells].forEach(x=>{x.style.background=i%2===0&&zb!=='transparent'&&i>0?zb:''});});[...(t.rows[0]?.cells||[])].forEach(x=>{x.style.background=hd==='transparent'?'':hd;x.style.color=/17233B|2F5BD0|E8590C/.test(hd)?'#fff':'';x.style.fontWeight='700';if(n==='Minimal'){x.style.borderBottom='2px solid #17233B';x.style.color=''}});t.querySelectorAll('tr').forEach((r,i)=>{if(i>0&&zb!=='transparent'&&i%2===0)[...r.cells].forEach(x=>x.style.background=zb)})})}
RIBX['Tablo düzeni']=(body,{A})=>{
 A(grp(el('span',{className:'cl',textContent:'Satır ve sütun'}),rb('between-horizontal-start','Üste satır ekle',addRow(false),'Üste satır'),rb('between-horizontal-end','Alta satır ekle',addRow(true),'Alta satır'),rb('between-vertical-start','Sola sütun ekle',addCol(false),'Sola sütun'),rb('between-vertical-end','Sağa sütun ekle',addCol(true),'Sağa sütun'),
  rb('trash','Satırı sil',tb((c,t)=>{if(t.rows.length<2)t.remove();else c.parentElement.remove()}),'Satır sil'),rb('trash-2','Sütunu sil',tb((c,t)=>{const i=c.cellIndex;[...t.rows].forEach(r=>r.cells[i]&&r.cells[i].remove());if(!t.rows[0]||!t.rows[0].cells.length)t.remove()}),'Sütun sil'),rb('x-square','Tabloyu sil',tb((c,t)=>t.remove()),'Tabloyu sil')),sep());
 A(grp(el('span',{className:'cl',textContent:'Hücre'}),rb('merge','Sağdaki hücreyle birleştir',tb(c=>{const n=c.nextElementSibling;if(!n)return toast('Sağda hücre yok.');c.colSpan=(c.colSpan||1)+(n.colSpan||1);if(n.textContent.trim())c.innerHTML+=' '+n.innerHTML;n.remove()}),'Sağla birleştir'),
  rb('arrow-down-to-line','Alttaki hücreyle birleştir',tb(c=>{const r=c.parentElement.nextElementSibling;if(!r)return toast('Altta satır yok.');const n=r.cells[Math.min(c.cellIndex,r.cells.length-1)];c.rowSpan=(c.rowSpan||1)+(n.rowSpan||1);n.remove()}),'Alttakiyle birleştir'),
  rb('split','Hücreyi böl',tb(c=>{if((c.colSpan||1)>1){c.colSpan=c.colSpan-1;const n=c.cloneNode(false);n.colSpan=1;n.innerHTML='<br>';c.after(n)}else{const n=c.cloneNode(false);n.innerHTML='<br>';c.after(n)}}),'Böl'),
  rsel([['','Hücre hizası'],['left','Sola'],['center','Ortaya'],['right','Sağa'],['top','Üste'],['middle','Dikey orta'],['bottom','Alta']],v=>v&&tb(c=>{if(/left|center|right/.test(v))c.style.textAlign=v;else c.style.verticalAlign=v})(),'Hücre hizalama',104),
  el('span',{className:'cl',title:'Hücre dolgusu'},'▨',el('input',{type:'color',value:'#EEF2FF',oninput:e=>tb(c=>c.style.background=e.target.value)()}))),sep());
 A(grp(el('span',{className:'cl',textContent:'Tablo'}),rsel([['','Tablo stili'],...Object.keys(TSTY).map(n=>[n,n])],v=>v&&tstyle(v)(),'Tablo stilleri',110),
  rsel([['','Kenarlıklar'],['all','Tüm kenarlıklar'],['none','Kenarlık yok'],['out','Yalnız dış'],['h','Yalnız yatay']],v=>v&&tb((c,t)=>{t.querySelectorAll('td,th').forEach(x=>{x.style.border=v==='all'?'1px solid #9aa3b8':'0 none';if(v==='h')x.style.borderBottom='1px solid #9aa3b8'});if(v==='out')t.style.border='2px solid #17233B'})(),'Kenarlıklar',104),
  rsel([['','Tablo hizası'],['l','Sola'],['c','Ortala'],['r','Sağa'],['w','Tam genişlik'],['a','Otomatik genişlik']],v=>v&&tb((c,t)=>{if(v==='w'){t.style.width='100%'}else if(v==='a'){t.style.width='auto'}else{t.style.width='auto';t.style.marginLeft=v==='l'?'0':'auto';t.style.marginRight=v==='r'?'0':'auto';if(v==='l')t.style.marginRight='auto';if(v==='r')t.style.marginLeft='auto'}})(),'Tablo hizalama',104),
  rb('table-properties','Başlık satırı aç/kapat',tb((c,t)=>{const r=t.rows[0];[...r.cells].forEach(x=>{const n=document.createElement(x.tagName==='TH'?'td':'th');n.innerHTML=x.innerHTML;n.style.cssText=x.style.cssText;if(n.tagName==='TH'){n.style.fontWeight='700';n.style.background='#EEF2FF'}else{n.style.fontWeight='';n.style.background=''}n.colSpan=x.colSpan;x.replaceWith(n)})}),'Başlık satırı'),
  rb('arrow-down-a-z','Sütuna göre sırala (A-Z)',tb((c,t)=>sortT(c,t,1)),'Sırala A-Z'),rb('arrow-up-z-a','Sütuna göre sırala (Z-A)',tb((c,t)=>sortT(c,t,-1)),'Z-A'),rb('sigma','Sütun toplamı ekle',tb((c,t)=>{const i=c.cellIndex;const tot=[...t.rows].slice(1).reduce((a,r)=>a+(parseFloat(String(r.cells[i]?.textContent).replace(',','.'))||0),0);const r=t.rows[t.rows.length-1].cloneNode(true);[...r.cells].forEach(x=>x.innerHTML='<br>');r.cells[i].innerHTML='<b>'+(Math.round(tot*100)/100)+'</b>';if(r.cells[0]&&i!==0)r.cells[0].innerHTML='<b>Toplam</b>';t.tBodies[0].append(r)}),'Toplam')))};
function sortT(c,t,dir){const i=c.cellIndex,rows=[...t.rows],head=rows[0].cells[0].tagName==='TH'?rows.shift():null;const num=rows.every(r=>!isNaN(parseFloat(String(r.cells[i]?.textContent).replace(',','.'))));rows.sort((a,b)=>{const x=a.cells[i]?.textContent.trim()||'',y=b.cells[i]?.textContent.trim()||'';return(num?parseFloat(x.replace(',','.'))-parseFloat(y.replace(',','.')):x.localeCompare(y,'tr'))*dir});const tbd=t.tBodies[0];rows.forEach(r=>tbd.append(r))}
// toplamlı bütçe tablosu: sayı değişince toplamı güncelle
ED().addEventListener('input',()=>{ED().querySelectorAll('table[data-sum]').forEach(t=>{const tot=t.querySelector('[data-total]');if(!tot)return;let s=0;[...t.rows].slice(1,-1).forEach(r=>{s+=parseFloat(String(r.cells[1]?.textContent).replace(',','.'))||0});tot.textContent=Math.round(s*100)/100})});
{const s0=show;show=function(){s0();ctxKey='';window.__selImg=null;window.RIBTABS=BASE;}}
})();
