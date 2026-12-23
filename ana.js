'use strict';
// ================= 1.6: ana sayfa (raf), koleksiyon, bağlantı önizleme, pano arka planı, kırıntı =================
(()=>{
const hostOf=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return String(u).slice(0,40)}};
window.hostOf=hostOf;
const isUrl=t=>/^https?:\/\/[^\s]+$/i.test(String(t).trim());
const rel=ts=>new Date(ts).toLocaleDateString('tr-TR',{day:'numeric',month:'short',year:'numeric'});
const WR=['yazi','belge'];

// ---------- kapak resmi (önbellekli) ----------
const covers=new Map();
window.snipOf=function(p){if(!p||p.enc||!p.html)return'';return String(p.html).slice(0,3000).replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi,'').replace(/<\/(p|div|h[1-6]|li|tr)>|<br\s*\/?>/gi,'\n').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\n{2,}/g,'\n').trim().slice(0,220)};
window.coverOf=function(p){if(p.enc)return'';const c=covers.get(p.id);if(c&&c.u===p.updated&&c.n===p.html.length)return c.s;
 let s='';const h=String(p.html),i=h.indexOf('<img');
 if(i>=0){const a=h.indexOf('src="',i);if(a>=0){const b=h.indexOf('"',a+5);const v=h.slice(a+5,b);if(/^data:image\//.test(v)||/^https?:/.test(v))s=v}}
 if(!s&&p.bg)s=p.bg.src;covers.set(p.id,{u:p.updated,n:h.length,s});return s};

document.body.append(el('dialog',{id:'kdlg'}));
document.head.append(el('style',{textContent:`
#kdlg{border:1px solid var(--line);border-radius:16px;background:var(--paper);color:var(--ink);padding:18px 20px;width:min(640px,94vw);max-height:88vh;overflow:auto;box-shadow:0 30px 80px #0007}
#kdlg::backdrop{background:#0006}
#kdlg h3{margin:0 0 10px}#kdlg label{display:block;margin:8px 0 3px;color:var(--muted);font-size:12.5px}
#kdlg input[type=text],#kdlg input:not([type]),#kdlg textarea,#kdlg select{width:100%}
#kdlg .acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:14px}
#kdlg .big{max-width:100%;max-height:260px;border-radius:10px;display:block;margin:0 auto 8px}
#kdlg .pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-top:8px}
#kdlg .pgrid .it{border:1px solid var(--line);border-radius:10px;overflow:hidden;cursor:pointer;background:var(--panel);font-size:12px}
#kdlg .pgrid .it:hover{border-color:var(--blue)}#kdlg .pgrid img{width:100%;height:84px;object-fit:cover;display:block}
#kdlg .pgrid .it div{padding:4px 7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* link kartı */
a.lcard{display:flex;align-items:stretch;border:1px solid var(--line);border-radius:12px;background:var(--paper);overflow:hidden;text-decoration:none!important;color:var(--ink)!important;margin:8px 0;max-width:540px;cursor:pointer;line-height:1.35;font-size:14px}
a.lcard:hover{border-color:var(--blue)}
a.lcard img.lp{width:150px;min-height:86px;object-fit:cover;flex:none;display:block}
a.lcard .lb{display:flex;flex-direction:column;gap:2px;padding:9px 13px;min-width:0}
a.lcard .lt{font-weight:600;display:block;overflow:hidden;text-overflow:ellipsis;max-height:2.7em}
a.lcard .ld{color:var(--muted);font-size:12.5px;display:block;max-height:3.9em;overflow:hidden}
a.lcard .lh{color:var(--blue);font-size:12px;display:block}
body.noprev a.lcard img.lp,body.noprev a.lcard .ld{display:none}
body.noprev a.lcard{display:inline-flex;border-radius:999px;margin:2px 0}
body.noprev a.lcard .lb{padding:3px 14px;flex-direction:row;gap:8px;align-items:center}
.node a.nurl{display:block;font-size:11.5px;color:var(--blue);margin-top:3px;text-decoration:underline}
.node img.pv{display:block;max-width:190px;border-radius:9px;margin:0 auto 5px}
/* ana sayfa */
#home{flex:1;min-height:0;overflow:auto;padding:22px 28px 40px;background:var(--bg)}
#home .hh{display:flex;align-items:flex-end;gap:14px;flex-wrap:wrap;margin-bottom:6px}
#home h1{margin:0;font-size:28px;letter-spacing:.2px}#home .hh small{color:var(--muted)}
#home .tl{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:12px 0 4px}
#home .tl .sp{flex:1}
#home .chipb{padding:5px 13px;border-radius:999px}
#home h3.gt{margin:26px 0 4px;font-size:15px;display:flex;align-items:center;gap:8px}#home h3.gt small{color:var(--muted);font-weight:400}
.shelf{display:flex;flex-wrap:wrap;gap:18px 10px;align-items:flex-end;padding:0 16px;
 background:repeating-linear-gradient(to bottom,transparent 0,transparent 196px,#9b6b3d 196px,#b88650 202px,#7a4f27 210px,#00000026 210px,transparent 226px);background-size:100% 228px}
.shelf .slot{height:210px;padding-bottom:14px;display:flex;align-items:flex-end}
.book{--c:#5468E7;position:relative;width:46px;height:170px;border-radius:4px 4px 1px 1px;background:linear-gradient(90deg,#00000040,#ffffff22 16%,#00000000 42%,#00000030),var(--c);box-shadow:2px 0 4px #0004;cursor:pointer;display:flex;flex-direction:column;align-items:center;padding:8px 0 7px;transition:transform .16s,box-shadow .16s;color:#fff;overflow:hidden;border:0}
.book:hover{transform:translateY(-12px);box-shadow:4px 10px 14px #0005}
.book b{writing-mode:vertical-rl;font-size:12.5px;font-weight:600;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-shadow:0 1px 2px #0006;min-height:0;max-height:100%}
.book i{font-style:normal;font-size:14px;margin-top:5px}
.book.belge::before{content:'';position:absolute;top:14px;left:0;right:0;height:5px;background:#f2d27a;box-shadow:0 10px 0 #f2d27a}
.book.hizli::after{content:'';position:absolute;right:7px;top:0;bottom:0;width:4px;background:#00000040}
.book.cizim{border:3px solid #ffffff66;border-radius:3px}
.book.yapiskan{width:78px!important;height:78px!important;transform:rotate(-3deg);border-radius:3px 3px 12px 3px;background:var(--c);color:#17233B;padding:8px;align-items:flex-start;margin-left:6px}
.book.yapiskan:hover{transform:rotate(0) translateY(-8px)}.book.yapiskan b{writing-mode:horizontal-tb;color:#17233B;text-shadow:none;white-space:normal;font-size:11.5px;font-weight:500;line-height:1.25}
.book.harita{border-radius:22px;background:linear-gradient(90deg,#00000040,#ffffff30 30%,#00000000 60%,#00000040),var(--c)}
.book.proje{width:62px}.book.proje::before{content:'';position:absolute;left:8px;right:8px;top:12px;height:26px;background:#ffffffcc;border-radius:2px}
.book.koleksiyon{width:92px!important;height:122px!important;background:var(--panel);color:var(--ink);padding:0;border:1px solid var(--line);border-radius:6px}
.book.koleksiyon img{width:100%;height:78px;object-fit:cover}.book.koleksiyon b{writing-mode:horizontal-tb;color:var(--ink);text-shadow:none;font-size:11px;white-space:normal;padding:4px 6px;line-height:1.2;max-height:44px;font-weight:500}
.mag{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:16px;margin-top:10px}
.cover{--c:#5468E7;aspect-ratio:3/4;border-radius:8px;overflow:hidden;cursor:pointer;position:relative;background:var(--paper);border:1px solid var(--line);box-shadow:0 8px 20px #1c24402a;display:flex;flex-direction:column;transition:transform .15s}
.cover:hover{transform:translateY(-5px) rotate(-.4deg)}
.cover .mh{background:var(--c);color:#fff;padding:6px 10px;font-size:11px;letter-spacing:.7px;text-transform:uppercase;display:flex;justify-content:space-between}
.cover .mi{flex:1;min-height:0;background:linear-gradient(135deg,color-mix(in srgb,var(--c) 28%,var(--paper)),color-mix(in srgb,var(--c) 10%,var(--paper)));display:grid;place-items:center;font-size:54px;font-weight:700;color:color-mix(in srgb,var(--c) 70%,#000);overflow:hidden}
.cover .mi img{width:100%;height:100%;object-fit:cover}
.cover .mt{padding:8px 10px 9px}.cover .mt b{display:block;font-size:13.5px;line-height:1.25;max-height:2.5em;overflow:hidden}.cover .mt small{color:var(--muted)}
.hint{color:var(--muted);margin:30px 0}
/* koleksiyon */
#library{flex:1;min-height:0;overflow:auto;padding:16px 22px 40px;background:var(--bg)}
#library .lt2{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:14px;position:sticky;top:-16px;background:var(--bg);padding:10px 0;z-index:3}
#library .lt2 .sp{flex:1}#library .lt2 input[type=search]{width:200px}
#library .lg{column-width:var(--cw,230px);column-gap:14px}
.lc{break-inside:avoid;margin:0 0 14px;background:var(--paper);border:1px solid var(--line);border-radius:12px;overflow:hidden;position:relative;cursor:pointer;display:block}
.lc:hover{border-color:var(--blue);box-shadow:0 8px 22px #1c244022}
.lc img{width:100%;display:block}.lc .ph{height:96px;display:grid;place-items:center;font-size:34px;font-weight:700;color:#fff;background:var(--c,#5468E7)}
.lc .lb2{padding:9px 12px 11px}.lc .lb2 b{display:block;font-size:13.5px;line-height:1.3}.lc .lb2 small{display:block;color:var(--muted);margin-top:2px;overflow-wrap:anywhere}
.lc .tg{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px}.lc .tg span{background:var(--sel);color:var(--blue);border-radius:999px;padding:0 8px;font-size:11px}
.lc .acts2{position:absolute;right:6px;top:6px;display:none;gap:4px}.lc:hover .acts2{display:flex}
.lc .acts2 button{padding:0;width:28px;height:28px;background:var(--paper);box-shadow:0 2px 8px #0004}
.lc.img .lb2 small{display:none}
body.wide #library{display:block}
/* mantar pano arka planı */
#cork .surface.custom{box-shadow:inset 0 0 0 6px #00000030,inset 0 0 28px 8px #00000022}
@media print{#home,#library{display:none!important}}
`}));

// ---------- ortak diyalog ----------
function kd(build){const d=$('#kdlg');d.textContent='';d.oncancel=null;build(d);if(!d.open)d.showModal();return d}
const closeKd=()=>$('#kdlg').close();
const fld=(d,label,ctl)=>{d.append(el('label',{textContent:label}),ctl);return ctl};

// ---------- bağlantı önizleme ----------
const pend=new Map();
function previewFetch(url){return new Promise(ok=>{if(!host){ok(null);return}const ref=uid();pend.set(ref,ok);post({type:'preview',url,ref});setTimeout(()=>{if(pend.has(ref)){pend.delete(ref);ok(null)}},22000)})}
window.previewFetch=previewFetch;
function openUrl(url){if(!/^https?:\/\//i.test(url))return;if(host)post({type:'openUrl',url});else window.open(url,'_blank','noopener')}
window.openUrl=openUrl;
const cardHtml=(url,ref,d)=>`<a class="lcard" href="${esc(url)}" data-ref="${ref}" target="_blank" rel="noopener" contenteditable="false">${d?.image?`<img class="lp" src="${d.image}" alt="">`:''}<span class="lb"><b class="lt">${esc(d?.title||hostOf(url))}</b><span class="ld">${esc(d?.desc||'')}</span><span class="lh">${esc(hostOf(url))}</span></span></a>`;
window.linkCardHtml=cardHtml;
function fillCard(a,d){const t=a.querySelector('.lt'),ds=a.querySelector('.ld');if(d.title&&t)t.textContent=d.title;if(ds)ds.textContent=d.desc||'';if(d.image&&!a.querySelector('img.lp')){const i=document.createElement('img');i.className='lp';i.src=d.image;i.alt='';a.prepend(i)}}
function updateCard(ref,d){let live=false;$$(`a.lcard[data-ref="${ref}"]`).forEach(a=>{fillCard(a,d);live=true});if(live&&page())syncEditor();
 S.pages.forEach(p=>{if(p.enc||!p.html.includes('data-ref="'+ref+'"'))return;const b=parseHtml(p.html);b.querySelectorAll(`a.lcard[data-ref="${ref}"]`).forEach(a=>fillCard(a,d));p.html=b.innerHTML});save()}
async function insertLinkCard(url,range){const ref=uid();if(range)restore(range);else focusEditor();
 document.execCommand('insertHTML',false,cardHtml(url,ref)+'<p><br></p>');const d=await previewFetch(url);if(d)updateCard(ref,d)}
const focusEditor=()=>{const e=$('#editor');if(!e.contains(getSelection().anchorNode))restore(null)};
window.askLinkCard=async function(){if(!['yazi','belge'].includes(view.mode)||!page()){toast('Önce bir not açın.');return}const r=saveRange();const u=await ask('Web adresi (https://…)');if(!u)return;let url=u.trim();if(!/^https?:\/\//i.test(url))url='https://'+url;insertLinkCard(url,r)};
// tıklayınca tarayıcıda aç
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const u=a.getAttribute('href');if(!/^https?:\/\//i.test(u))return;
 if(!a.closest('#editor,#split .pane,#home,#library,.node,#kdlg,#dock,#info,#links'))return;e.preventDefault();e.stopPropagation();window.linkClick?linkClick(u,e,a):openUrl(u)},true);
// yapıştırınca önizlemeli bağlantı
document.addEventListener('paste',async e=>{const t=(e.clipboardData?.getData('text/plain')||'').trim();if(!isUrl(t)||$('#paint').open||$('#dlg').open||$('#kdlg').open)return;
 const tg=e.target,m=view.mode;
 if(tg.closest&&tg.closest('#editor,#split .pane')&&tg.isContentEditable){e.preventDefault();e.stopImmediatePropagation();insertLinkCard(t,null);return}
 if(m==='harita'&&!(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA')){e.preventDefault();e.stopImmediatePropagation();mapLink(t);return}
 if(m==='pano'&&!(tg.isContentEditable||tg.tagName==='INPUT'||tg.tagName==='TEXTAREA')){e.preventDefault();e.stopImmediatePropagation();newNote({hidden:true,text:t});renderCork();toast('Bağlantı panoya eklendi.');return}
 if(m==='kutuphane'&&!(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA')){e.preventDefault();e.stopImmediatePropagation();addLibUrl(t)}},true);
async function mapLink(url){const m=curMap(),par=m.nodes.find(n=>n.id===nodeSel)||m.nodes[0];const n=addNode(m,par,hostOf(url));n.url=url;save();renderMind();
 const d=await previewFetch(url);if(d){const x=m.nodes.find(q=>q.id===n.id);if(x){if(d.title)x.text=d.title.slice(0,80);if(d.image)x.pimg=d.image;save();if(view.mode==='harita')renderMind()}}}

// ---------- host iletileri ----------
if(host)host.addEventListener('message',e=>{const d=e.data;if(!d||!S)return;
 if(d.type==='preview'){const f=pend.get(d.ref);if(f){pend.delete(d.ref);f(d.ok?d:null)}}
 else if(d.type==='saveLib')receiveLib(d.item)});

// ---------- koleksiyon verisi ----------
async function thumb(src,max=520){const i=await loadImg(src),k=Math.min(1,max/Math.max(i.width,i.height)),c=el('canvas',{width:Math.round(i.width*k),height:Math.round(i.height*k)});c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.82)}
async function putFull(id,blob){try{await idb('readwrite',s=>s.put(blob,'lib:'+id))}catch(e){}}
const dataToBlob=d=>{const[m,b]=d.split(',');const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:(m.match(/:(.*?);/)||[])[1]||'image/png'})};
function refreshLib(){if(view.mode==='kutuphane')renderLibrary();else if(view.mode==='ana')renderHome();if(typeof renderDock==='function')renderDock()}
async function receiveLib(d){try{const it={id:uid(),type:d.kind==='image'?'image':'link',url:d.url||'',title:(d.title||hostOf(d.url||'')||'Adsız').slice(0,200),desc:(d.selection||d.desc||'').slice(0,600),tags:'',folder:'',added:Date.now(),src:d.pageUrl||''};
 const big=d.imageData||d.shot;if(big){it.img=await thumb(big);if(it.type==='image')await putFull(it.id,dataToBlob(big))}
 S.lib.push(it);save();refreshLib();post({type:'libDone',title:it.title});
 if(it.type==='link'&&it.url&&!it.img){const p=await previewFetch(it.url);if(p){if(p.title)it.title=p.title.slice(0,200);if(p.desc&&!it.desc)it.desc=p.desc.slice(0,600);if(p.image)it.img=p.image;save();refreshLib()}}}
 catch(err){console.error(err);toast('Koleksiyona eklenemedi.')}}
async function addLibUrl(url){const it={id:uid(),type:'link',url,title:hostOf(url),desc:'',tags:'',folder:'',added:Date.now(),img:''};S.lib.push(it);save();refreshLib();toast('Bağlantı eklendi.');
 const p=await previewFetch(url);if(p){if(p.title)it.title=p.title.slice(0,200);it.desc=(p.desc||'').slice(0,600);if(p.image)it.img=p.image;save();refreshLib()}else if(!host)toast('Önizleme için masaüstü uygulaması gerekir; başlığı elle düzenleyebilirsiniz.')}
window.addLibLink=async()=>{const u=await ask('Kaydedilecek web adresi (https://…)');if(!u)return;let url=u.trim();if(!/^https?:\/\//i.test(url))url='https://'+url;addLibUrl(url)};
async function addLibFiles(files){let n=0;for(const f of files){if(!f.type.startsWith('image/'))continue;const src=await dataUrl(f);const it={id:uid(),type:'image',url:'',title:f.name.replace(/\.[^.]+$/,''),desc:'',tags:'',folder:'',added:Date.now(),img:await thumb(src)};await putFull(it.id,f);S.lib.push(it);n++}
 if(n){save();refreshLib();toast(n+' görsel koleksiyona eklendi.')}}
window.addLibImage=()=>{const f=el('input',{type:'file',accept:'image/*',multiple:true,onchange:()=>addLibFiles([...f.files])});f.click()};
async function libFull(it){try{const b=await idb('readonly',s=>s.get('lib:'+it.id));if(b)return await shrink(b)}catch(e){}return it.img}

// ---------- notlara ekleme ----------
async function libHtml(it){if(it.type==='image'){const src=await libFull(it);return`<p><img src="${src}" alt="${esc(it.title)}" style="max-width:100%"></p>`+(it.src?`<p>Kaynak: <a href="${esc(it.src)}">${esc(hostOf(it.src))}</a></p>`:'')}
 return cardHtml(it.url,uid(),{title:it.title,desc:it.desc,image:it.img})+(it.desc&&!it.img?'':'')+'<p><br></p>'}
window.insertLibItem=async function(it,range){const p=page(),open=p&&writable(p)&&WR.includes(view.mode);
 const go=async target=>{const html=await libHtml(it);
  if(open&&target.id===p.id){if(range)restore(range);else focusEditor();document.execCommand('insertHTML',false,html);syncEditor()}else{setHtml(target,target.html+html);openPage(target.id)}toast('Nota eklendi.')};
 if(open)return go(p);
 choose('Hangi nota eklensin?',[['+ Yeni hızlı not',()=>go(newKind('not'))],...active().filter(x=>!x.enc).sort((a,b)=>b.updated-a.updated).slice(0,12).map(x=>[titleOf(x),()=>go(x)])])};
window.pickFromLibrary=function(){const r=saveRange(),has=page()&&WR.includes(view.mode);
 kd(d=>{d.append(el('h3',{textContent:'Koleksiyondan ekle'}));const q=el('input',{type:'search',placeholder:'Ara…'}),g=el('div',{className:'pgrid'});d.append(q,g);
  const draw=()=>{g.textContent='';const t=low(q.value);S.lib.filter(i=>!t||low(i.title+' '+i.url+' '+i.tags).includes(t)).sort((a,b)=>b.added-a.added).slice(0,60).forEach(i=>g.append(el('div',{className:'it',onclick:()=>{closeKd();insertLibItem(i,has?r:null)}},i.img?el('img',{src:i.img,alt:''}):el('div',{textContent:i.type==='image'?'Görsel':hostOf(i.url),style:'height:84px;display:grid;place-items:center;background:var(--sel)'}),el('div',{textContent:i.title}))));
   if(!g.childElementCount)g.append(el('p',{textContent:'Koleksiyonda öğe yok.',style:'color:var(--muted)'}))};
  q.oninput=draw;draw();d.append(el('div',{className:'acts'},btn('Koleksiyonu aç',()=>{closeKd();setMode('kutuphane')}),btn('Kapat',closeKd)))})};
window.openLibItem=function(id){setMode('kutuphane');const it=S.lib.find(x=>x.id===id);if(it)editLib(it)};

// ---------- koleksiyon ekranı ----------
function libColor(it){return hueC(it.url||it.title)}
function hueC(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return`hsl(${h} 55% 48%)`}
function libFiltered(){const V=S.ui.libView,q=low(V.q||'');return S.lib.filter(i=>(V.type==='hepsi'||(V.type==='baglanti'?i.type==='link':i.type==='image'))&&(V.q||V.tag?(!V.path||(i.folder||'')===V.path||(i.folder||'').startsWith(V.path+'/')):((i.folder||'')===(V.path||'')))&&(!V.tag||String(i.tags).split(/[\s,]+/).includes(V.tag))&&(!q||low(i.title+' '+i.url+' '+i.desc+' '+i.tags).includes(q)||(view.q&&false))).sort((a,b)=>b.added-a.added)}
window.libFiltered=libFiltered;window.renderLibrary=function(){const root=$('#library');const sy=root.scrollTop;root.textContent='';const V=S.ui.libView;if(view.q&&V.q!==view.q&&!V._own){V.q=view.q}
 const tags=[...new Set(S.lib.flatMap(i=>String(i.tags).split(/[\s,]+/).filter(Boolean)))];
 const q=el('input',{type:'search',placeholder:'Koleksiyonda ara…',value:V.q||'',oninput:e=>{V.q=e.target.value;V._own=1;draw()}});
 const chip=(k,n)=>{const b=el('button',{className:'chipb'+(V.type===k?' on':''),textContent:n,onclick:()=>{V.type=k;save();renderLibrary()}});return b};
 const fsel=el('select',{onchange:e=>{V.folder=e.target.value;save();renderLibrary()}},el('option',{value:'',textContent:'Tüm klasörler'}),...S.libFolders.map(f=>el('option',{value:f,textContent:f,selected:f===V.folder})));
 const tsel=el('select',{onchange:e=>{V.tag=e.target.value;save();renderLibrary()}},el('option',{value:'',textContent:'Tüm etiketler'}),...tags.map(t=>el('option',{value:t,textContent:'#'+t,selected:t===V.tag})));
 root.append(el('div',{className:'lt2'},btn('+ Bağlantı ekle',addLibLink),btn('+ Görsel ekle',addLibImage),q,chip('hepsi','Hepsi ('+S.lib.length+')'),chip('baglanti','Bağlantılar'),chip('gorsel','Görseller'),fsel,btn('+ Klasör',async()=>{const n=await ask('Klasörün adı');if(n&&n.trim()&&!S.libFolders.includes(n.trim())){S.libFolders.push(n.trim());save();renderLibrary()}}),tsel,
  el('span',{className:'sp'}),el('input',{type:'range',min:150,max:380,value:parseInt(V.w||230),title:'Kart boyutu',style:'width:90px',oninput:e=>{V.w=+e.target.value;root.querySelector('.lg').style.setProperty('--cw',V.w+'px')}}),btn('Tarayıcı eklentisi',extHelp)));
 const grid=el('div',{className:'lg'});grid.style.setProperty('--cw',(V.w||230)+'px');root.append(grid);
 function draw(){grid.textContent='';const items=libFiltered();
  if(!items.length){grid.style.columnWidth='auto';grid.append(el('div',{className:'hint'},el('h2',{textContent:S.lib.length?'Eşleşen öğe yok':'Koleksiyon henüz boş'}),el('p',{textContent:'Web sitelerini ve görselleri buraya kaydedin; sonra notlarınıza tek tıkla ekleyin. Tarayıcıda sağ tık → “Kalemlik’e kaydet” için tarayıcı eklentisini kurun, ya da yukarıdan bağlantı/görsel ekleyin; bir bağlantıyı ya da görseli buraya yapıştırabilir, görselleri sürükleyip bırakabilirsiniz.'})));return}
  grid.style.columnWidth='';items.forEach(it=>{const c=el('div',{className:'lc '+it.type,onclick:()=>it.type==='link'&&it.url?openUrl(it.url):editLib(it)});c.style.setProperty('--c',libColor(it));
   c.append(it.img?el('img',{src:it.img,alt:'',loading:'lazy'}):el('div',{className:'ph',textContent:(hostOf(it.url)[0]||'#').toUpperCase()}));
   c.append(el('div',{className:'lb2'},el('b',{textContent:it.title}),el('small',{textContent:it.type==='link'?hostOf(it.url):''}),...(it.tags?[el('div',{className:'tg'},...String(it.tags).split(/[\s,]+/).filter(Boolean).map(t=>el('span',{textContent:'#'+t})))]:[])));
   const a=el('div',{className:'acts2'});const sb=(ic,t,fn)=>{const b=ib2(ic,t,e=>{e.stopPropagation();fn()});a.append(b)};
   if(it.type==='link')sb('external-link','Tarayıcıda aç',()=>openUrl(it.url));sb('file-plus','Nota ekle',()=>insertLibItem(it));sb('settings','Düzenle',()=>editLib(it));c.append(a);grid.append(c)})}
 draw();root.scrollTop=sy};
const ib2=(icon,title,fn)=>{const b=el('button',{title,onclick:fn});b.innerHTML=svg(icon);return b};
function extHelp(){kd(d=>{d.append(el('h3',{textContent:'Tarayıcıda sağ tık: Kalemlik’e kaydet'}),
 el('p',{innerHTML:'Kalemlik klasöründeki <b>Tarayici-Eklentisi</b> klasörünü Chrome ya da Edge’e bir kez ekleyin:'}),
 el('ol',{},el('li',{innerHTML:'Adres çubuğuna <b>edge://extensions</b> (Chrome için <b>chrome://extensions</b>) yazın.'}),el('li',{textContent:'Sağ üstteki “Geliştirici modu”nu açın.'}),el('li',{textContent:'“Paketlenmemiş öğe yükle” deyip Tarayici-Eklentisi klasörünü seçin.'}),el('li',{textContent:'Artık bir sayfada, bağlantıda ya da görselde sağ tıklayıp “Kalemlik’e kaydet” diyebilirsiniz.'})),
 el('p',{style:'color:var(--muted)',textContent:'Kalemlik masaüstü uygulamasının çalışıyor olması gerekir (saatin yanında simge olarak durması yeter). Kayıt yalnızca bu bilgisayarın içinde kalır.'}),
 el('div',{className:'acts'},btn('Kapat',closeKd)))})}
window.editLib=editLib;function editLib(it){kd(d=>{d.append(el('h3',{textContent:it.type==='image'?'Görsel':'Bağlantı'}));
 if(it.img)d.append(el('img',{className:'big',src:it.img,alt:''}));
 const t=fld(d,'Başlık',el('input',{value:it.title})),u=it.type==='link'?fld(d,'Adres',el('input',{value:it.url})):null,ds=fld(d,'Açıklama / not',el('textarea',{rows:3,value:it.desc||''})),tg=fld(d,'Etiketler (boşlukla)',el('input',{value:it.tags||''}));
 const fs=fld(d,'Klasör',el('select',{},el('option',{value:'',textContent:'(klasörsüz)'}),...S.libFolders.map(f=>el('option',{value:f,textContent:f,selected:f===it.folder}))));
 const savef=()=>{it.title=t.value.trim()||it.title;if(u)it.url=u.value.trim();it.desc=ds.value;it.tags=tg.value.replace(/#/g,'').trim();it.folder=fs.value;save();refreshLib()};
 d.append(el('div',{className:'acts'},btn('Kaydet',()=>{savef();closeKd()}),btn('Nota ekle',()=>{savef();closeKd();insertLibItem(it)}),...(it.type==='link'&&it.url?[btn('Tarayıcıda aç',()=>openUrl(it.url)),btn('Önizlemeyi yenile',async()=>{const p=await previewFetch(u.value.trim());if(p){if(p.title)t.value=p.title;ds.value=p.desc||ds.value;if(p.image)it.img=p.image;savef();editLib(it)}else toast('Önizleme alınamadı.')})]:[]),
  ...(it.type==='image'?[btn('Büyük aç',async()=>{const s=await libFull(it);kd(x=>{x.append(el('img',{className:'big',src:s,alt:'',style:'max-height:70vh'}),el('div',{className:'acts'},btn('Kapat',()=>{closeKd()})))})})]:[]),
  btn('Sil',()=>{if(confirm('Koleksiyondan silinsin mi?')){S.lib=S.lib.filter(x=>x!==it);idb('readwrite',s=>s.delete('lib:'+it.id)).catch(()=>{});save();closeKd();refreshLib()}}),btn('Kapat',closeKd)))})}

// ---------- ana sayfa: raf / dergi ----------
const TYPES=[['belge','Belgeler','📄','#2F5BD0'],['cizim','Çizimler','✏️','#B23AA8'],['yapiskan','Yapışkan notlar','📌','#C99700'],['harita','Zihin haritaları','🧠','#2F9E6E'],['proje','Projeler','📊','#E8590C'],['koleksiyon','Koleksiyon','🔖','#1C7ED6'],['gezi','Gezi rotaları','🗺','#0CA678']];
function homeData(){const f=view.filter,q=low(view.q||''),H=S.ui.home,items=[];
 visiblePages().forEach(p=>{const k=kindOf(p);const nb=S.notebooks.find(n=>n.id===p.nb);items.push({t:k==='tuval'?'cizim':'belge',id:p.id,title:titleOf(p),sub:nb?.name||'',color:nb?.color||'#5468E7',upd:p.updated,cre:p.created||p.updated,len:(p.html||'').length,cover:coverOf(p),snip:snipOf(p),page:p,open:()=>openPage(p.id)})});
 if(f==='all'||q){
  const m=s=>!q||low(s).includes(q);
  S.stickies.forEach((n,i)=>{if(m(n.text))items.push({t:'yapiskan',id:n.id,title:(n.text||'Boş not').split('\n')[0].replace(/^[☐☑]\s*/,'').slice(0,60),sub:n.date||'',color:n.color||'#FFE680',upd:n.upd||0,cre:0,len:0,open:()=>setMode('pano')})});
  S.maps.forEach(mp=>{if(!mp.del&&!mp.arch&&m(mp.title))items.push({t:'harita',id:mp.id,title:mp.title,sub:mp.nodes.length+' kutu',color:'#2F9E6E',upd:0,cre:0,len:mp.nodes.length*30,open:()=>{mapId=mp.id;nodeSel=null;setMode('harita')}})});
  (S.projects||[]).forEach(pr=>{if(m(pr.name))items.push({t:'proje',id:pr.id,title:pr.name,sub:(pr.tasks||[]).length+' iş',color:'#E8590C',upd:pr.upd||0,cre:0,len:(pr.tasks||[]).length*40,open:()=>{S.ui.proj=pr.id;S.ui.gview='project';setMode('gorev')}})});
  (S.trips||[]).forEach(t=>{if(m(t.name))items.push({t:'gezi',id:t.id,title:t.name,sub:t.pts.length+' durak'+(t.total?' · '+(t.total.d/1000).toFixed(0)+' km':''),color:'#0CA678',upd:t.upd||0,cre:0,len:t.pts.length*40,open:()=>window.tripWork(t.id)})});
  S.lib.forEach(l=>{if(m(l.title+' '+l.url+' '+l.tags))items.push({t:'koleksiyon',id:l.id,title:l.title,sub:l.type==='link'?hostOf(l.url):'görsel',color:'#1C7ED6',upd:l.added,cre:l.added,len:0,cover:l.img,open:()=>openLibItem(l.id)})})}
 const s=H.sort,oi=x=>{const i=(H.order||[]).indexOf(x.id);return i<0?1e6:i};items.sort((a,b)=>s==='elle'?oi(a)-oi(b)||b.upd-a.upd:s==='ad'?a.title.localeCompare(b.title,'tr'):s==='cre'?b.cre-a.cre:b.upd-a.upd);return items}
function hsh(s){let h=0;for(const c of String(s))h=(h*131+c.charCodeAt(0))>>>0;return h}
function spine(it){const T=TYPES.find(x=>x[0]===it.t),h=hsh(it.id),b=el('div',{className:'book '+it.t,title:it.title+(it.sub?' · '+it.sub:''),onclick:it.open});b.dataset.hid=it.id;b.dataset.ht=it.t;
 b.style.setProperty('--c',it.t==='koleksiyon'||it.t==='proje'?T[3]:it.color);
 if(it.t==='yapiskan'){b.append(el('b',{textContent:it.title}));return el('div',{className:'slot'},b)}
 if(it.t==='koleksiyon'){if(it.cover)b.append(el('img',{src:it.cover,alt:''}));else b.append(el('div',{style:'height:78px;display:grid;place-items:center;font-size:26px',textContent:'🔖'}));b.append(el('b',{textContent:it.title}));return el('div',{className:'slot'},b)}
 b.style.width=(40+(h%9)+Math.min(24,it.len/900))+'px';b.style.height=(142+(h>>3)%52)+'px';b.style.filter='brightness('+(.92+(h%17)/100)+')';
 b.append(el('b',{textContent:it.title}),el('i',{textContent:T[2]}));return el('div',{className:'slot'},b)}
function coverEl(it){const T=TYPES.find(x=>x[0]===it.t),c=el('div',{className:'cover',title:it.title,onclick:it.open});c.dataset.hid=it.id;c.dataset.ht=it.t;c.style.setProperty('--c',it.t==='hizli'||it.t==='belge'||it.t==='cizim'?it.color:T[3]);
 c.append(el('div',{className:'mh'},el('span',{textContent:T[1].replace(/ler$|lar$/,'')}),el('span',{textContent:T[2]})),el('div',{className:'mi'},it.cover?el('img',{src:it.cover,alt:'',loading:'lazy'}):it.snip?el('div',{className:'sn',textContent:it.snip}):el('span',{textContent:(it.title[0]||'?').toLocaleUpperCase('tr')})),
  el('div',{className:'mt'},el('b',{textContent:it.title}),el('small',{textContent:[it.sub,it.upd?rel(it.upd):''].filter(Boolean).join(' · ')})));return c}
window.renderHome=function(){const root=$('#home'),sy=root.scrollTop;root.textContent='';const H=S.ui.home;H.group=H.group||'tur';H.fold=H.fold||{};const all=homeData();
 const counts={};all.forEach(i=>counts[i.t]=(counts[i.t]||0)+1);const items=H.type==='hepsi'?all:all.filter(i=>i.t===H.type);
 const wrap=el('div',{className:'hm'});
 const newBtn=el('button',{className:'hm-new',textContent:'＋ Yeni',onclick:e=>{const r=e.currentTarget.getBoundingClientRect();ctxMenu({clientX:r.left,clientY:r.bottom+4},[['⚡ Hızlı not',()=>newKind('not')],['📄 Belge',()=>newKind('belge')],['✏️ Çizim',()=>newKind('tuval')],['📌 Yapışkan not',()=>newSticky()],['🧠 Zihin haritası',()=>{M2.newMapDialog?M2.newMapDialog():setMode('harita')}],['🗺 Gezi rotası',()=>window.tripWork()],['📚 Kitap listesi',()=>window.newBookList()],['🔖 Koleksiyona bağlantı',()=>{setMode('kutuphane');addLibLink()}]])}});
 const more=el('button',{className:'hm-ic',textContent:'⋯',title:'Daha fazla',onclick:e=>{const r=e.currentTarget.getBoundingClientRect();ctxMenu({clientX:Math.max(10,r.right-220),clientY:r.bottom+4},[['☑ Çoklu seç',()=>selMode(true)],['🖼 Duvar kâğıdı…',()=>wallDialog()],null,...[['raf','📚 Kitap rafı'],['dergi','🗞 Kartlar'],['polaroid','📷 Fotoğraf duvarı'],['liste','☰ Liste'],['mozaik','▦ Büyük mozaik'],['dosya','🗂 Dosya sekmeleri']].map(([v,n])=>[(H.style===v?'● ':'○ ')+n,()=>{H.style=v;save();renderHome()}])])}});
 root.append(wrap);
 wrap.append(el('div',{className:'hm-top'},el('div',{},el('h1',{textContent:'Ana sayfa'}),el('small',{textContent:all.length+' öğe'+(view.q?' · “'+view.q+'” için':'')+(view.filter!=='all'&&!view.q?' · süzgeç: '+(view.filter==='nb'?(S.notebooks.find(n=>n.id===view.nb)?.name||''):view.filter.replace('tag:','#')):'')})),el('span',{className:'sp'}),newBtn));
 const tl=el('div',{className:'hm-bar'});const chip=(k,n)=>tl.append(el('button',{className:'hm-chip'+(H.type===k?' on':''),textContent:n,onclick:()=>{H.type=k;save();renderHome()}}));
 chip('hepsi','Hepsi '+all.length);TYPES.forEach(t=>{if(counts[t[0]])chip(t[0],t[2]+' '+counts[t[0]])});
 tl.append(el('span',{className:'sp'}),el('label',{className:'hm-sel'},'Grupla ',el('select',{onchange:e=>{H.group=e.target.value;save();renderHome()}},...[['tur','Türe göre'],['klasor','Klasöre göre'],['etiket','Etikete göre'],['tarih','Tarihe göre'],['yok','Gruplama yok']].map(([v,n])=>el('option',{value:v,textContent:n,selected:v===H.group})))),
  el('label',{className:'hm-sel'},'Sırala ',el('select',{onchange:e=>{H.sort=e.target.value;save();renderHome()}},...[['upd','Son düzenlenen'],['cre','Yeni eklenen'],['ad','Ada göre'],['elle','Elle']].map(([v,n])=>el('option',{value:v,textContent:n,selected:v===H.sort})))),more);
 wrap.append(tl);
 if(!items.length){wrap.append(el('div',{className:'hint'},el('h2',{textContent:view.q?'Sonuç bulunamadı':'Burada henüz bir şey yok'}),el('p',{textContent:'Sağ üstteki “＋ Yeni” ile ilk notunuzu, belgenizi ya da çiziminizi oluşturun.'})));applyHome();return}
 const draw=(list,title,key)=>{const fold=title&&H.fold[key];if(title)wrap.append(el('h3',{className:'hm-gt'+(fold?' off':''),onclick:()=>{H.fold[key]=!H.fold[key];save();renderHome()}},el('span',{className:'ch',textContent:fold?'▸':'▾'}),title,el('small',{textContent:list.length})));
  if(fold)return;if(H.style==='raf')wrap.append(el('div',{className:'shelf'},...list.map(spine)));else wrap.append(el('div',{className:'mag '+(H.style||'dergi')},...list.map(coverEl)))};
 const g=H.group,groups=new Map();const put=(k,t,it)=>{if(!groups.has(k))groups.set(k,{t,l:[]});groups.get(k).l.push(it)};
 if(g==='yok')draw(items,'','');
 else{items.forEach(it=>{if(g==='tur'){const T=TYPES.find(x=>x[0]===it.t);put(it.t,T[2]+' '+T[1],it)}
  else if(g==='klasor'){if(it.page)put('k:'+(it.sub||''),'📁 '+(it.sub||'Klasörsüz'),it);else{const T=TYPES.find(x=>x[0]===it.t);put('t:'+it.t,T[2]+' '+T[1],it)}}
  else if(g==='etiket'){if(it.page){const tg=tagList(it.page);if(!tg.length)put('e:','🏷 Etiketsiz',it);tg.forEach(t=>put('e:'+t,'🏷 #'+t,it))}else{const T=TYPES.find(x=>x[0]===it.t);put('t:'+it.t,T[2]+' '+T[1],it)}}
  else{const d=(Date.now()-(it.upd||it.cre||0))/864e5,k=!(it.upd||it.cre)?'z':d<1?'a':d<7?'b':d<31?'c':'d';put(k,{a:'🕐 Bugün',b:'📅 Bu hafta',c:'🗓 Bu ay',d:'📦 Daha eski',z:'∅ Tarihsiz'}[k],it)}});
  const order=g==='tur'?TYPES.map(t=>t[0]):g==='tarih'?['a','b','c','d','z']:[...groups.keys()].sort((a,b)=>String(groups.get(a).t).localeCompare(String(groups.get(b).t),'tr'));
  order.forEach(k=>{const G=groups.get(k);if(G)draw(G.l,G.t,g+':'+k)})}
 applyHome();root.scrollTop=sy};

// sürükle-bırak: PDF/Word/metin tek not olarak açılır, koleksiyonda görseller eklenir
document.addEventListener('drop',e=>{const files=[...e.dataTransfer?.files||[]];if(!files.length)return;if(e.target.closest&&e.target.closest('#dock .drop,#lookp'))return;
 if(view.mode==='kutuphane'){const im=files.filter(f=>f.type.startsWith('image/'));if(im.length){e.preventDefault();e.stopImmediatePropagation();addLibFiles(im);return}}
 const imp=files.filter(f=>/\.(pdf|docx|txt|md)$/i.test(f.name));if(!imp.length)return;e.preventDefault();e.stopImmediatePropagation();
 (async()=>{for(const f of imp)await importFile(f);const rest=files.filter(f=>!imp.includes(f));if(rest.length&&page())attach(rest)})()},true);
document.addEventListener('paste',async e=>{if(view.mode!=='kutuphane'||$('#kdlg').open||$('#dlg').open)return;const f=[...e.clipboardData?.files||[]].find(f=>f.type.startsWith('image/'));if(!f)return;e.preventDefault();e.stopImmediatePropagation();addLibFiles([f])},true);

// ---------- mantar pano arka planı ----------
const BGS=[['mantar','Mantar','#C69763'],['beyaz','Beyaz tahta','#F7F8FA'],['kara','Kara tahta','#2B3A33'],['kagit','Kâğıt','#EDE0C8'],['mavi','Mavi','#BFD4EE'],['yesil','Yeşil keçe','#2E6B4E'],['kareli','Kareli defter','#FFFFFF'],['nokta','Noktalı','#F5F1E8'],['gece','Gece','#1A1D2B'],['gradyan','Gün batımı','linear-gradient(135deg,#FFB88C,#DE6262)']];
function applyCork(){const surf=$('#cork .surface');if(!surf)return;const c=S.cork||{};surf.classList.remove('custom');surf.style.cssText=surf.style.cssText.replace(/(background[^;]*;?|box-shadow[^;]*;?)/g,'');
 if(c.img){surf.classList.add('custom');surf.style.backgroundImage=`url("${c.img}")`;surf.style.backgroundSize=c.fit==='doseme'?'auto':c.fit==='sigdir'?'contain':'cover';surf.style.backgroundRepeat=c.fit==='doseme'?'repeat':'no-repeat';surf.style.backgroundPosition='center';surf.style.backgroundColor=c.color||'#333';return}
 const k=c.bg||'mantar';if(k==='mantar')return;surf.classList.add('custom');surf.style.backgroundImage='none';const col=c.color||BGS.find(b=>b[0]===k)?.[2]||'#fff';
 if(k==='gradyan'){surf.style.backgroundImage=col}else surf.style.backgroundColor=col;
 if(k==='kareli'){surf.style.backgroundImage='linear-gradient(#9fb6d633 1px,transparent 1px),linear-gradient(90deg,#9fb6d633 1px,transparent 1px)';surf.style.backgroundSize='28px 28px'}
 if(k==='nokta'){surf.style.backgroundImage='radial-gradient(#00000033 1.4px,transparent 1.6px)';surf.style.backgroundSize='22px 22px'}}
function bgDialog(){const c=S.cork=S.cork||{};kd(d=>{d.append(el('h3',{textContent:'Pano arka planı'}));
 const g=el('div',{className:'pgrid'});BGS.forEach(([k,n,col])=>g.append(el('div',{className:'it',style:(c.bg||'mantar')===k&&!c.img?'border-color:var(--blue);box-shadow:0 0 0 2px var(--blue)':'',onclick:()=>{c.bg=k;c.img='';c.color='';save();applyCork();bgDialog()}},el('div',{style:'height:50px;background:'+(k==='mantar'?'#C69763':col)}),el('div',{textContent:n}))));d.append(g);
 fld(d,'Özel renk',el('input',{type:'color',value:/^#/.test(c.color||'')?c.color:'#C69763',oninput:e=>{c.color=e.target.value;if(!c.img)c.bg=c.bg==='mantar'?'beyaz':c.bg;save();applyCork()}}));
 d.append(el('div',{className:'acts'},btn('Görsel ekle…',()=>{const f=el('input',{type:'file',accept:'image/*',onchange:async()=>{const file=f.files[0];if(!file)return;try{const i=await loadImg(await dataUrl(file)),k=Math.min(1,1920/Math.max(i.width,i.height)),cn=el('canvas',{width:Math.round(i.width*k),height:Math.round(i.height*k)});cn.getContext('2d').drawImage(i,0,0,cn.width,cn.height);c.img=cn.toDataURL('image/jpeg',.82);c.fit=c.fit||'kapla';save();applyCork();bgDialog()}catch(e){toast('Görsel açılamadı.')}}});f.click()}),btn('Görseli kaldır',()=>{c.img='';save();applyCork();bgDialog()})));
 if(c.img)fld(d,'Görsel yerleşimi',el('select',{onchange:e=>{c.fit=e.target.value;save();applyCork()}},...[['kapla','Kapla'],['sigdir','Sığdır'],['doseme','Döşe']].map(([v,n])=>el('option',{value:v,textContent:n,selected:(c.fit||'kapla')===v}))));
 d.append(el('div',{className:'acts'},btn('Tamam',closeKd)))})}
{const rc0=renderCork;const rc=function(){rc0();applyCork();const t=$('#cork .tools');if(t&&!t.querySelector('.bgbtn')){const b=btn('Arka plan',bgDialog,'Pano rengini değiştir ya da görsel ekle');b.classList.add('bgbtn');const sp=t.querySelector('.sp');t.insertBefore(b,sp)}};renderCork=rc;MODES.pano[1]=rc}

// ---------- kırıntı: Hızlı Not defterine madde işaretiyle ----------
crumbTarget=function(){let p=byId(S.lastNote);if(p&&writable(p)&&!p.archived&&kindOf(p)==='not')return p;return alive().find(q=>q.title==='Hızlı Notlar'&&writable(q)&&kindOf(q)==='not')};
crumb=function(text){text=fixDates(String(text).trim());if(!text)return'';
 const p=crumbTarget()||addPage({nb:view.nb||S.notebooks[0].id,title:'Hızlı Notlar',tags:'#hızlı',kind:'not',html:''});
 const todo=text.startsWith('[]'),body=parseHtml(p.html),k=[...body.children],last=k[k.length-1],prev=k[k.length-2],emptyP=n=>n&&n.tagName==='P'&&!n.textContent.trim()&&!n.querySelector('img,input');
 let ul=null;if(last&&last.matches('ul.kr'))ul=last;else if(emptyP(last)&&prev&&prev.matches('ul.kr'))ul=prev;
 if(!ul){if(emptyP(last))last.remove();ul=document.createElement('ul');ul.className='kr';body.append(ul);body.append(Object.assign(document.createElement('p'),{innerHTML:'<br>'}))}
 const li=document.createElement('li');if(todo){li.className='todo';li.innerHTML='<input type="checkbox">&nbsp;'+esc(text.slice(2).trim())}else li.textContent=text;ul.append(li);
 setHtml(p,body.innerHTML);S.lastNote=p.id;renderList();toast('Eklendi: '+titleOf(p));return titleOf(p)};
{const s0=show;show=function(){s0();const p=page();if(p&&view.mode==='yazi'&&!p.deleted&&kindOf(p)==='not'&&S.lastNote!==p.id){S.lastNote=p.id}}}

// ---------- 1.7: ana sayfa: çoklu seçim, elle sıralama, duvar kâğıdı ----------
document.head.append(el('style',{textContent:`
#home.has-wall{background-size:cover;background-position:center;background-attachment:local;position:relative}
#home .selbar{position:sticky;top:0;z-index:5;display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 12px;margin:0 0 8px;background:var(--blue);color:var(--onacc);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.2)}
#home .selbar button{background:rgba(255,255,255,.18);color:inherit;border:0;border-radius:8px;padding:6px 10px}#home .selbar button:hover{background:rgba(255,255,255,.32)}
#home .book.sel,#home .cover.sel{outline:3px solid var(--blue);outline-offset:3px;transform:translateY(-4px)}
#home .sel::after{content:'✓';position:absolute;top:-8px;right:-8px;width:24px;height:24px;border-radius:50%;background:var(--blue);color:var(--onacc);display:grid;place-items:center;font-weight:700;font-size:14px;z-index:3}
#home .cover,#home .book{position:relative}
#home .mag.polaroid{grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:26px 20px;padding:10px}
#home .mag.polaroid .cover{background:#fff;color:#222;padding:10px 10px 38px;border-radius:3px;box-shadow:0 8px 22px rgba(0,0,0,.25);transform:rotate(var(--rot,-2deg))}
#home .mag.polaroid .cover:nth-child(3n){--rot:2.2deg}#home .mag.polaroid .cover:nth-child(3n+1){--rot:-1.6deg}#home .mag.polaroid .cover:nth-child(3n+2){--rot:.6deg}
#home .mag.polaroid .cover:hover{transform:rotate(0) scale(1.05);z-index:2}
#home .mag.liste{display:flex;flex-wrap:wrap;gap:14px;grid-template-columns:none;align-items:stretch}
#home .mag.liste .cover{flex:0 0 232px;width:232px;height:158px;aspect-ratio:auto;min-height:0}
#home .cover .mi .sn{font-weight:400;width:100%;height:100%;box-sizing:border-box;padding:8px 10px;text-align:left;font-size:11.5px;line-height:1.38;color:var(--ink);opacity:.82;overflow:hidden;white-space:pre-wrap;word-break:break-word;background:var(--paper);align-self:stretch}
#home .mag.mozaik{grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}
#home .mag.mozaik .cover{min-height:260px}
#home .mag.dosya{grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:26px 16px}
#home .mag.dosya .cover{border-radius:0 14px 14px 14px;margin-top:14px;box-shadow:0 6px 14px rgba(0,0,0,.18)}
#home .mag.dosya .cover::before{content:'';position:absolute;left:0;top:-14px;width:46%;height:16px;border-radius:10px 12px 0 0;background:var(--c,#5468E7)}
#home [draggable=true]{cursor:grab}#home .dragover{outline:2px dashed var(--blue);outline-offset:4px}
`}));
const HSEL=new Set();let hselOn=false;
function selMode(on){hselOn=on;if(!on)HSEL.clear();renderHome()}
function hItem(id){return homeData().find(x=>x.id===id)}
function selBar(root){let b=root.querySelector('.selbar');if(!hselOn){b&&b.remove();return}
 if(!b){b=el('div',{className:'selbar'});root.prepend(b)}b.textContent='';
 const bt=(t,fn)=>b.append(el('button',{textContent:t,onclick:fn}));
 b.append(el('b',{textContent:HSEL.size+' seçili'}));
 bt('Tümünü seç',()=>{homeData().forEach(i=>{if(H17().type==='hepsi'||i.t===H17().type)HSEL.add(i.id)});renderHome()});
 bt('Taşı…',moveSel);bt('Arşivle',archSel);bt('Sil',delSel);bt('Etiket ekle…',tagSel);bt('Vazgeç',()=>selMode(false))}
const H17=()=>S.ui.home;
async function delSel(){if(!HSEL.size)return;if(!confirm(HSEL.size+' öğe silinsin mi? (Notlar çöp kutusuna gider)'))return;const ids=new Set(HSEL);
 S.pages.forEach(p=>{if(ids.has(p.id)){p.deleted=true;p.updated=Date.now()}});
 const st=S.stickies.length;S.stickies=S.stickies.filter(n=>!ids.has(n.id));if(S.stickies.length!==st)post({type:'setStickies',list:S.stickies});
 S.maps=S.maps.filter(m=>!ids.has(m.id));S.trips=(S.trips||[]).filter(m=>!ids.has(m.id));S.projects=(S.projects||[]).filter(p=>!ids.has(p.id));
 S.lib.filter(l=>ids.has(l.id)).forEach(l=>idb('readwrite',s=>s.delete('lib:'+l.id)).catch(()=>{}));S.lib=S.lib.filter(l=>!ids.has(l.id));
 save();toast('Silindi.');selMode(false);if(typeof renderList==='function')renderList()}
function archSel(){S.pages.forEach(p=>{if(HSEL.has(p.id)){p.archived=true;p.updated=Date.now()}});save();toast('Arşive taşındı.');selMode(false)}
async function moveSel(){const mv=n=>{S.pages.forEach(p=>{if(HSEL.has(p.id))p.nb=n.id});save();toast('Taşındı: '+n.name);selMode(false)};const t=[...S.notebooks.map(n=>[n.name,()=>mv(n)]),['＋ Yeni klasör…',async()=>{const v=await ask('Klasör adı');if(v&&v.trim()){const n={id:uid(),name:v.trim(),color:COLORS[S.notebooks.length%4]};S.notebooks.push(n);mv(n)}}]];choose('Hangi klasöre taşınsın?',t)}
async function tagSel(){const t=await ask('Eklenecek etiket (# olmadan)');if(!t)return;const tg=t.replace(/#/g,'').trim();S.pages.forEach(p=>{if(HSEL.has(p.id)&&!p.enc){const b=parseHtml(p.html);b.append(el('p',{textContent:'#'+tg}));p.html=b.innerHTML}});save();toast('Etiket eklendi.');selMode(false)}
let _lp=0,_lpx=0,_lpy=0,_justSel=false;
document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('#home .book,#home .cover');if(!c||e.button)return;_lpx=e.clientX;_lpy=e.clientY;clearTimeout(_lp);
 _lp=setTimeout(()=>{if(!hselOn){hselOn=true}HSEL.add(c.dataset.hid);_justSel=true;renderHome()},520)},true);
document.addEventListener('pointermove',e=>{if(_lp&&Math.hypot(e.clientX-_lpx,e.clientY-_lpy)>8){clearTimeout(_lp);_lp=0}},true);
document.addEventListener('pointerup',()=>{clearTimeout(_lp);_lp=0;setTimeout(()=>{_justSel=false},350)},true);
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#home .book,#home .cover');if(!c)return;if(_justSel){_justSel=false;e.preventDefault();e.stopImmediatePropagation();return}
 if(!hselOn)return;e.preventDefault();e.stopImmediatePropagation();const id=c.dataset.hid;HSEL.has(id)?HSEL.delete(id):HSEL.add(id);renderHome()},true);
function applyHome(){const root=$('#home'),H=S.ui.home;
 root.querySelectorAll('[data-hid]').forEach(c=>{if(HSEL.has(c.dataset.hid))c.classList.add('sel');
  if(H.sort==='elle'&&!hselOn){c.draggable=true;c.ondragstart=e=>{e.dataTransfer.setData('text/kid',c.dataset.hid)};c.ondragover=e=>{e.preventDefault();c.classList.add('dragover')};c.ondragleave=()=>c.classList.remove('dragover');
   c.ondrop=e=>{e.preventDefault();e.stopPropagation();const from=e.dataTransfer.getData('text/kid');if(!from||from===c.dataset.hid)return;const ids=homeData().map(x=>x.id).filter(x=>x!==from);ids.splice(ids.indexOf(c.dataset.hid),0,from);H.order=ids;save();renderHome()}}});
 selBar(root);
 const w=H.wall;root.classList.toggle('has-wall',!!(w&&w.kind&&w.kind!=='none'));root.style.backgroundImage='';
 if(w&&w.kind&&w.kind!=='none'){const dim=(w.dim||0)/100;const base=w.kind==='image'?`url(${w.v})`:w.v;root.style.backgroundImage=(dim?`linear-gradient(rgba(0,0,0,${dim}),rgba(0,0,0,${dim})),`:'')+base;root.style.backgroundSize='cover'}}
const WALLS=[['Gün batımı','linear-gradient(135deg,#FDE8D3,#F3C3B2 55%,#CFD6C4)'],['Okyanus','linear-gradient(135deg,#99CDD8,#DAEBE3)'],['Adaçayı','linear-gradient(160deg,#DDE5D0,#B9C7A8 60%,#8FA58A)'],['Gece','linear-gradient(160deg,#141B34,#3A2C5E 60%,#7B4B94)'],['Şafak','linear-gradient(135deg,#FFD6A5,#FDFFB6,#CAFFBF 55%,#9BF6FF)'],['Kağıt','repeating-linear-gradient(0deg,#F6F1E4,#F6F1E4 27px,#E6DEC8 28px)'],['Kareli','linear-gradient(#0000 95%,#cfd8e655 95%) 0 0/24px 24px,linear-gradient(90deg,#0000 95%,#cfd8e655 95%) 0 0/24px 24px,#F4F7FB'],['Nane','linear-gradient(135deg,#E6F6EE,#BFE8D6)'],['Grafit','linear-gradient(135deg,#2B2E36,#14161B)']];
function wallDialog(){const H=S.ui.home;H.wall=H.wall||{kind:'none',dim:0};kd(d=>{d.append(el('h3',{textContent:'Ana sayfa duvar kâğıdı'}));
 const g=el('div',{style:'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0'});
 g.append(el('button',{textContent:'Yok',onclick:()=>{H.wall={kind:'none',dim:0};save();applyHome();wallDialog()}}));
 WALLS.forEach(([n,v])=>{const b=el('button',{style:`height:56px;border-radius:10px;border:2px solid ${H.wall.v===v?'var(--blue)':'var(--line)'};background:${v};color:#333;text-shadow:0 0 4px #fff`,textContent:n,onclick:()=>{H.wall={kind:'preset',v,dim:H.wall.dim||0};save();applyHome();wallDialog()}});g.append(b)});d.append(g);
 const f=el('input',{type:'file',accept:'image/*',onchange:async e=>{const fl=e.target.files[0];if(!fl)return;const im=new Image();im.onload=()=>{const k=Math.min(1,1800/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);H.wall={kind:'image',v:c.toDataURL('image/jpeg',.78),dim:H.wall.dim||15};save();applyHome();wallDialog()};im.src=URL.createObjectURL(fl)}});
 d.append(el('label',{textContent:'Kendi resminiz'}),f);
 const dm=el('input',{type:'range',min:0,max:70,value:H.wall.dim||0,oninput:e=>{H.wall.dim=+e.target.value;applyHome()},onchange:()=>save()});d.append(el('label',{textContent:'Karartma (yazı okunsun diye)'}),dm,el('div',{className:'acts'},btn('Kapat',closeKd)))})}
window.wallDialog=wallDialog;
window.A17={hostOf,fillCard,kd,closeKd,fld,addLibUrl:typeof addLibUrl==='function'?addLibUrl:null,insertLinkCard,setPF:f=>{previewFetch=f;window.previewFetch=f},setExt:f=>{extHelp=f},pend,cardHtml};
})();
