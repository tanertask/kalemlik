// ===== 1.7: Tuval — PDF/dosya çalışma alanı + OCR =====
document.head.append(el('style',{textContent:`
#pdfw{position:fixed;inset:0;z-index:250;background:var(--bg);display:flex;flex-direction:column}
#pdfw .textLayer{position:absolute;inset:0;overflow:clip;line-height:1;text-size-adjust:none;transform-origin:0 0;z-index:2}#pdfw .textLayer span,#pdfw .textLayer br{color:transparent;position:absolute;white-space:pre;cursor:text;transform-origin:0 0}#pdfw .textLayer ::selection{background:#2F5BD066}#pdfw .sc[data-t=pan] .ov{pointer-events:none!important}#pdfw .pgw{position:relative}#pdfw .qflash{position:absolute;background:#ffb30088;outline:2px solid #ff8f00;border-radius:3px;z-index:3;pointer-events:none;animation:qf 1s ease-in-out 4}@keyframes qf{50%{opacity:.2}}
#pdfw .tb{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:8px 12px;background:var(--panel);border-bottom:1px solid var(--line)}
#pdfw .tb button,#pdfw .tb select{height:34px}#pdfw .tb button.on{background:var(--blue);color:var(--onacc)}
#pdfw .tb .ttl{font-weight:700;margin-right:10px;max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#pdfw .sc{flex:1;overflow:auto;padding:18px;background:var(--desk,#ddd)}
#pdfw .pgw{position:relative;margin:0 auto 18px;box-shadow:0 4px 18px rgba(0,0,0,.3);background:#fff;width:fit-content}
#pdfw .pgw canvas{display:block;background:none!important}#pdfw .pgw .ov{position:absolute;left:0;top:0}
#pdfw .pin{position:absolute;width:26px;height:26px;margin:-26px 0 0 -13px;background:#FFD43B;border:2px solid #E8A100;border-radius:50% 50% 50% 0;transform:rotate(-45deg);cursor:pointer;z-index:3}
#pdfw .pin span{display:block;transform:rotate(45deg);text-align:center;line-height:22px;font-size:12px}
#pdfw .crop{position:absolute;border:2px dashed #E4527C;background:rgba(228,82,124,.12);z-index:4}
#pdfw .cm{position:fixed;z-index:260;background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:6px;box-shadow:0 12px 34px rgba(0,0,0,.35)}
#pdfw .cm button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:8px;color:var(--ink)}#pdfw .cm button:hover{background:var(--sel)}
#pdfw .pn{position:fixed;z-index:262;background:#FFF3B0;color:#222;border-radius:10px;padding:8px;box-shadow:0 10px 30px rgba(0,0,0,.35);width:240px}#pdfw .pn textarea{width:100%;height:90px;background:#FFF9D0;border:1px solid #E8D570;color:#222}
#ocrbox{width:min(640px,92vw)}#ocrbox textarea{width:100%;height:260px}
`}));
window.PDFOPT=()=>({cMapUrl:new URL('lib/pdfjs/cmaps/',location.href).href,cMapPacked:true,standardFontDataUrl:new URL('lib/pdfjs/standard_fonts/',location.href).href,useSystemFonts:true});
// ---- OCR ----
let _ocr=null,_ocrBusy=false;
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('yüklenemedi: '+src));document.head.append(s)})}
async function ocrWorker(prog){if(!window.Tesseract)await loadScript('lib/ocr/tesseract.min.js');
 if(!_ocr){const base=new URL('lib/ocr/',location.href).href;
  _ocr=await Tesseract.createWorker('tur+eng',1,{workerPath:base+'worker.min.js',corePath:base,langPath:base,gzip:true,workerBlobURL:false,logger:m=>{if(m.status==='recognizing text')prog&&prog(Math.round(m.progress*100))}})}
 return _ocr}
async function ocrImage(src,quiet){if(_ocrBusy){toast('Bir OCR işlemi sürüyor…');return null}_ocrBusy=true;try{toast('OCR hazırlanıyor… (ilk kullanımda birkaç sn)');const w=await ocrWorker(p=>toast('OCR: %'+p));const r=await w.recognize(src);toast('OCR tamamlandı.');return r.data.text.trim()}catch(e){toast('OCR başarısız: '+(e.message||e));return null}finally{_ocrBusy=false}}
function ocrResult(text,title){kd(d=>{d.id='kdlg';const b=el('div',{id:'ocrbox'});const ta=el('textarea',{value:text||''});
 b.append(el('h3',{textContent:'Metin (OCR)'}),ta,el('div',{className:'acts'},btn('Kopyala',()=>{navigator.clipboard?.writeText(ta.value);toast('Kopyalandı.')}),btn('Yeni Hızlı Not yap',()=>{const p=newKind('not');p.title=title||'OCR metni';setHtml(p,'<p>'+ta.value.split(/\n{2,}/).map(x=>x.replace(/[<&>]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c])).replace(/\n/g,'<br>')).join('</p><p>')+'</p>');save();closeKd();openPage(p.id)}),btn('Açık nota ekle',()=>{const p=page();if(!p||!['yazi','belge'].includes(view.mode)){toast('Önce bir Hızlı Not/Belge açın.');return}const e=$('#editor');e.append(el('p',{textContent:ta.value}));e.dispatchEvent(new Event('input',{bubbles:true}));closeKd();toast('Eklendi.')}),btn('Kapat',closeKd)));d.append(b)})}
function pickFile(accept,cb){const f=el('input',{type:'file',accept});f.onchange=()=>f.files[0]&&cb(f.files[0]);f.click()}
async function ocrFile(){pickFile('image/*,.pdf',async f=>{if(/pdf$/i.test(f.name)){pdfWork(f);toast('PDF açıldı: sayfa/bölge için araç çubuğundaki “OCR”u kullanın.');return}const src=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)});const t=await ocrImage(src);if(t!==null)ocrResult(t,f.name.replace(/\.[^.]+$/,''))})}
async function ocrPageBg(){const p=page();if(!p||!p.bg){toast('Bu sayfada görsel/PDF zemini yok. “Görselden metin çıkar” ile dosya seçin.');return ocrFile()}const t=await ocrImage(p.bg.src);if(t!==null)ocrResult(t,titleOf(p))}
window.ocrFile=ocrFile;window.ocrImage=ocrImage;window.ocrResult=ocrResult;

// ---- PDF çalışma alanı ----
let pdfLib=null;
async function pdfjsL(){if(!pdfLib){pdfLib=await import('./lib/pdf.js');pdfLib.GlobalWorkerOptions.workerSrc='lib/pdf.worker.js'}return pdfLib}
function putBlob(id,blob){return idb('readwrite',s=>s.put(blob,'file:'+id))}
async function pdfWork(fileOrId,opt){S.pdfs=S.pdfs||[];let rec,blob;
 if(typeof fileOrId==='string'){rec=S.pdfs.find(x=>x.id===fileOrId);blob=await idb('readonly',s=>s.get('file:'+rec.id))}
 else{blob=fileOrId;rec=S.pdfs.find(x=>x.name===blob.name&&x.size===blob.size);if(!rec){rec={id:uid(),name:blob.name,size:blob.size,marks:{},added:Date.now()};await putBlob(rec.id,blob);S.pdfs.push(rec);save()}}
 const lib=await pdfjsL(),doc=await lib.getDocument({data:await blob.arrayBuffer(),isEvalSupported:false,...(window.PDFOPT?PDFOPT():{})}).promise;
 const w=el('div',{id:'pdfw'});document.body.append(w);let tool='pan',color='#E4B400',wd=3,zoom=1.2;
 const tb=el('div',{className:'tb'}),sc=el('div',{className:'sc'});sc.dataset.t='pan';w.append(tb,sc);
 const tools=[['pan','👆 Gez / metin seç'],['pen','✏️ Kalem'],['hl','🖍 Fosforlu'],['erase','⌫ Silgi'],['note','📝 Not ekle'],['crop','▭ Bölge kırp']];
 const tbtn={};tb.append(el('span',{className:'ttl',textContent:rec.name}));
 tools.forEach(([k,n])=>{const b=el('button',{textContent:n,className:k===tool?'on':'',onclick:()=>{tool=k;Object.values(tbtn).forEach(x=>x.classList.remove('on'));b.classList.add('on');sc.dataset.t=k;sc.style.cursor=k==='pan'?'':'crosshair'}});tbtn[k]=b;tb.append(b)});
 const col=el('input',{type:'color',value:color,oninput:e=>color=e.target.value,title:'Renk'});const wsel=el('select',{onchange:e=>wd=+e.target.value},...[[2,'İnce'],[3,'Orta'],[6,'Kalın'],[12,'Çok kalın']].map(([v,n])=>el('option',{value:v,textContent:n,selected:v===3})));
 tb.append(col,wsel,btn('−',()=>{zoom=Math.max(.5,zoom-.2);build()}),el('span',{id:'pz',textContent:'100%'}),btn('+',()=>{zoom=Math.min(3,zoom+.2);build()}),btn('OCR (görünen sayfa)',()=>ocrVisible()),btn('Tuvale al (sayfa)',()=>toTuval(visiblePage())),btn('Metni nota yaz',async()=>{let t='';for(let i=1;i<=doc.numPages;i++){const pg=await doc.getPage(i);t+=(await pg.getTextContent()).items.map(x=>x.str).join(' ')+'\n\n'}if(!t.trim()){toast('Metin katmanı yok (taranmış PDF). “OCR” kullanın.');return}ocrResult(t,rec.name.replace(/\.pdf$/i,''))}),btn('🏠 Ana sayfa',()=>{save();w.remove();setMode('ana')}),btn('Kapat',()=>{save();w.remove()}));
 const pages=[];let io=null;
 const visiblePage=()=>{const r=sc.getBoundingClientRect();let best=pages[0],bo=-1;pages.forEach(p=>{const q=p.wrap.getBoundingClientRect(),o=Math.min(q.bottom,r.bottom)-Math.max(q.top,r.top);if(o>bo){bo=o;best=p}});return best};
 const mk=n=>rec.marks[n]||(rec.marks[n]={s:[],n:[]});
 function drawMarks(p){const o=p.ov,x=o.getContext('2d');x.clearRect(0,0,o.width,o.height);const m=mk(p.n);m.s.forEach(s=>{x.save();x.strokeStyle=s.c;x.lineWidth=s.w*(s.t==='hl'?4:1)*zoom/1.2;x.lineCap=x.lineJoin='round';x.globalAlpha=s.t==='hl'?.38:1;x.beginPath();s.p.forEach(([a,b],i)=>i?x.lineTo(a*o.width,b*o.height):x.moveTo(a*o.width,b*o.height));x.stroke();x.restore()});
  p.wrap.querySelectorAll('.pin').forEach(q=>q.remove());m.n.forEach(nt=>{const pin=el('div',{className:'pin',title:nt.t,onclick:e=>{e.stopPropagation();noteEd(nt,p,e)}},el('span',{textContent:'✎'}));pin.style.left=nt.x*100+'%';pin.style.top=nt.y*100+'%';p.wrap.append(pin)})}
 function noteEd(nt,p,e){w.querySelector('.pn')?.remove();const box=el('div',{className:'pn'});const ta=el('textarea',{value:nt.t||'',placeholder:'Not yaz…'});box.append(ta,el('div',{className:'acts'},btn('Kaydet',()=>{nt.t=ta.value;if(!nt.t.trim())mk(p.n).n=mk(p.n).n.filter(x=>x!==nt);save();drawMarks(p);box.remove()}),btn('Sil',()=>{const m=mk(p.n);m.n=m.n.filter(x=>x!==nt);save();drawMarks(p);box.remove()}),btn('Nota kopyala',()=>{const t=el('p',{textContent:'['+rec.name+' s.'+p.n+'] '+ta.value});const pg=page();if(pg&&['yazi','belge'].includes(view.mode)){$('#editor').append(t);toast('Açık nota eklendi.')}else{const q=newKind('not');q.title='PDF notu';setHtml(q,'<p>'+t.textContent+'</p>');save();toast('Yeni Hızlı Not oluşturuldu.')}})));box.style.left=Math.min(e.clientX,innerWidth-260)+'px';box.style.top=Math.min(e.clientY,innerHeight-190)+'px';w.append(box);ta.focus()}
 function cropMenu(p,r,e){w.querySelector('.cm')?.remove();const c=document.createElement('canvas');const k=2;c.width=r.w*p.cv.width*k/1;c.height=r.h*p.cv.height*k;
  // yüksek çözünürlük için sayfayı 2x yeniden çiz
  const grab=async()=>{const pg=await doc.getPage(p.n),v=pg.getViewport({scale:zoom*2}),f=document.createElement('canvas');f.width=v.width;f.height=v.height;f.getContext('2d').fillStyle='#fff';f.getContext('2d').fillRect(0,0,f.width,f.height);await pg.render({canvasContext:f.getContext('2d'),viewport:v}).promise;
   const x=f.getContext('2d');x.drawImage(p.ov,0,0,f.width,f.height);const o=document.createElement('canvas');o.width=Math.max(8,r.w*f.width);o.height=Math.max(8,r.h*f.height);o.getContext('2d').drawImage(f,r.x*f.width,r.y*f.height,o.width,o.height,0,0,o.width,o.height);return o};
  const m=el('div',{className:'cm'});const it=(t,fn)=>m.append(el('button',{textContent:t,onclick:async()=>{m.remove();const o=await grab();fn(o)}}));
  it('🔍 Bölgeyi OCR ile metne çevir',async o=>{const t=await ocrImage(o.toDataURL('image/png'));if(t!==null)ocrResult(t,rec.name+' s.'+p.n)});
  it('❝ OCR ile alıntı olarak ekle (taranmış sayfa)',async o=>{const t=await ocrImage(o.toDataURL('image/png'));if(t!==null&&window.M2)M2.quoteFlow({text:t,file:rec.name,src:rec.id,page:p.n,pos:[[r.x,r.y,r.w,r.h]],ocr:true},e)});
  it('🖼 Tuval sayfası olarak aç',o=>newTuvalFrom(o,rec.name+' (bölge s.'+p.n+')'));
  it('🔖 Koleksiyona kaydet',async o=>{const src=o.toDataURL('image/jpeg',.9),id=uid();const it={id,type:'image',url:'',title:rec.name+' · s.'+p.n,desc:'PDF bölgesi',tags:'#pdf',folder:'',added:Date.now(),img:await A17thumb(src)};const b=await (await fetch(src)).blob();await idb('readwrite',s=>s.put(b,'lib:'+id));S.lib.push(it);save();toast('Koleksiyona eklendi.')});
  it('📋 Panoya kopyala (görsel)',async o=>{try{const b=await new Promise(r=>o.toBlob(r,'image/png'));await navigator.clipboard.write([new ClipboardItem({'image/png':b})]);toast('Kopyalandı.')}catch(e){toast('Kopyalanamadı.')}});
  it('📝 Açık nota görsel olarak ekle',o=>{const pg=page();const img='<p><img src="'+o.toDataURL('image/jpeg',.88)+'" style="max-width:100%"></p>';if(pg&&['yazi','belge'].includes(view.mode)){$('#editor').insertAdjacentHTML('beforeend',img);$('#editor').dispatchEvent(new Event('input',{bubbles:true}));toast('Nota eklendi.')}else{const q=newKind('not');q.title='PDF kırpması';setHtml(q,img);save();toast('Yeni Hızlı Not oluşturuldu.')}});
  it('💾 PNG olarak kaydet',o=>{const a=el('a',{href:o.toDataURL('image/png'),download:'kirpma-s'+p.n+'.png'});a.click()});
  m.style.left=Math.min(e.clientX,innerWidth-250)+'px';m.style.top=Math.min(e.clientY,innerHeight-260)+'px';w.append(m)}
 async function A17thumb(src){return new Promise(r=>{const i=new Image();i.onload=()=>{const k=Math.min(1,320/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.8))};i.src=src})}
 function newTuvalFrom(canvas,title){const p=newKind('tuval');p.title=title;p.bg={src:canvas.toDataURL('image/jpeg',.9),w:canvas.width,h:canvas.height};p.strokes=[];save();w.remove();view.mode='tuval';setMode('tuval');openPage(p.id);toast('Tuval sayfası oluşturuldu.')}
 async function toTuval(p){const pg=await doc.getPage(p.n),v=pg.getViewport({scale:2.2}),f=document.createElement('canvas');f.width=v.width;f.height=v.height;f.getContext('2d').fillStyle='#fff';f.getContext('2d').fillRect(0,0,f.width,f.height);await pg.render({canvasContext:f.getContext('2d'),viewport:v}).promise;f.getContext('2d').drawImage(p.ov,0,0,f.width,f.height);newTuvalFrom(f,rec.name+' s.'+p.n)}
 async function ocrVisible(){const p=visiblePage();const t=await ocrImage(p.cv.toDataURL('image/png'));if(t!==null)ocrResult(t,rec.name+' s.'+p.n)}
 async function build(){sc.textContent='';pages.length=0;w.querySelector('#pz').textContent=Math.round(zoom/1.2*100)+'%';io&&io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{const p=e.target._p;if(e.isIntersecting&&!p.done){p.done=true;render(p)}}),{root:sc,rootMargin:'600px'});
  const first=await doc.getPage(1),v1=first.getViewport({scale:zoom});
  for(let n=1;n<=doc.numPages;n++){const wrap=el('div',{className:'pgw'});const cv=document.createElement('canvas'),ov=document.createElement('canvas');cv.width=ov.width=Math.round(v1.width);cv.height=ov.height=Math.round(v1.height);ov.className='ov';wrap.append(cv,ov);const p={n,wrap,cv,ov,done:false};wrap._p=p;pages.push(p);sc.append(wrap);io.observe(wrap);wire(p)}}

 async function textLayerFor(p,pg,v){if(!lib.TextLayer)return;p.wrap.querySelector('.textLayer')?.remove();const c=el('div',{className:'textLayer'});c.style.setProperty('--scale-factor',v.scale);c.style.setProperty('--total-scale-factor',v.scale);p.wrap.append(c);try{const tc=await pg.getTextContent();p.hasText=tc.items.some(i=>(i.str||'').trim());const tl=new lib.TextLayer({textContentSource:tc,container:c,viewport:v});await tl.render()}catch(e){console.warn('textLayer',e)}}
 function selQuote(){const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount)return null;const t=s.toString().replace(/\s+/g,' ').trim();if(!t)return null;const r=s.getRangeAt(0);const wrap=(r.commonAncestorContainer.nodeType===1?r.commonAncestorContainer:r.commonAncestorContainer.parentElement).closest('.pgw');if(!wrap)return null;const p=wrap._p,b=wrap.getBoundingClientRect();const rects=[...r.getClientRects()].filter(q=>q.width>1).map(q=>[(q.left-b.left)/b.width,(q.top-b.top)/b.height,q.width/b.width,q.height/b.height]);return{text:t,file:rec.name,src:rec.id,page:p.n,pos:rects,p}}
 sc.addEventListener('contextmenu',e=>{const q=selQuote();if(!q||!window.M2)return;e.preventDefault();M2.quoteMenu(e,q,{
   hl:()=>{const mm=mk(q.page);q.pos.forEach(r=>{mm.s.push({t:'hl',c:'#FFE066',w:Math.max(6,r[3]*q.p.ov.height),p:[[r[0],r[1]+r[3]/2],[r[0]+r[2],r[1]+r[3]/2]]})});save();drawMarks(q.p);getSelection().removeAllRanges()},
   open:()=>{flashRects(q.p,q.pos)}})});
 function flashRects(p,pos){(pos||[]).forEach(r=>{const d=el('div',{className:'qflash'});d.style.cssText=`left:${r[0]*100}%;top:${r[1]*100}%;width:${r[2]*100}%;height:${r[3]*100}%`;p.wrap.append(d);setTimeout(()=>d.remove(),4000)})}
 w._goto=(pg,pos)=>{const p=pages[pg-1];if(!p)return;p.wrap.scrollIntoView({block:'start'});setTimeout(()=>flashRects(p,pos),500)};
 async function render(p){const pg=await doc.getPage(p.n),v=pg.getViewport({scale:zoom});p.cv.width=p.ov.width=Math.round(v.width);p.cv.height=p.ov.height=Math.round(v.height);const cx=p.cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,p.cv.width,p.cv.height);try{await pg.render({canvasContext:cx,viewport:v}).promise}catch(e){console.warn('pdf render',e);toast('Sayfa '+p.n+' tam çizilemedi: '+(e.message||e))}drawMarks(p);textLayerFor(p,pg,v)}
 function wire(p){const o=p.ov;let cur=null,box=null,sx=0,sy=0;const pos=e=>{const r=o.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
  o.style.pointerEvents='auto';o.style.touchAction='none';
  o.onpointerdown=e=>{if(tool==='pan')return;o.setPointerCapture(e.pointerId);const q=pos(e);
   if(tool==='pen'||tool==='hl'){cur={t:tool,c:color,w:wd,p:[q]};mk(p.n).s.push(cur)}
   else if(tool==='erase'){cur='erase';eraseAt(p,q)}
   else if(tool==='note'){const nt={x:q[0],y:q[1],t:''};mk(p.n).n.push(nt);drawMarks(p);noteEd(nt,p,e);cur=null}
   else if(tool==='crop'){sx=q[0];sy=q[1];box=el('div',{className:'crop'});p.wrap.append(box);cur='crop'}};
  o.onpointermove=e=>{if(!cur)return;const q=pos(e);if(cur==='erase')eraseAt(p,q);else if(cur==='crop'){const x=Math.min(sx,q[0]),y=Math.min(sy,q[1]);box.style.left=x*100+'%';box.style.top=y*100+'%';box.style.width=Math.abs(q[0]-sx)*100+'%';box.style.height=Math.abs(q[1]-sy)*100+'%'}else{cur.p.push(q);drawMarks(p)}};
  o.onpointerup=e=>{if(!cur)return;if(cur==='crop'){const q=pos(e),r={x:Math.min(sx,q[0]),y:Math.min(sy,q[1]),w:Math.abs(q[0]-sx),h:Math.abs(q[1]-sy)};box.remove();if(r.w>.01&&r.h>.01)cropMenu(p,r,e)}else{save();drawMarks(p)}cur=null}}
 function eraseAt(p,q){const m=mk(p.n);const n0=m.s.length;m.s=m.s.filter(s=>!s.p.some(a=>Math.hypot(a[0]-q[0],(a[1]-q[1])*p.ov.height/p.ov.width)<.02));if(m.s.length!==n0){drawMarks(p);save()}}
 sc.addEventListener('pointerdown',e=>{if(!e.target.closest('.cm,.pn'))w.querySelectorAll('.cm,.pn').forEach(x=>x.remove())},true);
 await build();window.__pdfw={rec,doc,pages};if(window.M2){const sel=el('select',{title:'Alıntıların ekleneceği harita',onchange:e=>{mapId=e.target.value}},...S.maps.filter(m=>!m.del).map(m=>el('option',{value:m.id,textContent:'❝ → '+m.title,selected:m.id===mapId})));tb.insertBefore(sel,tb.children[1]||null)}
 if(opt&&opt.page)setTimeout(()=>w._goto(opt.page,opt.pos),700)}
window.pdfWork=pdfWork;
function pdfList(){S.pdfs=S.pdfs||[];kd(d=>{d.append(el('h3',{textContent:'PDF çalışma alanı'}));d.append(el('p',{style:'color:var(--muted);font-size:13px',textContent:'PDF üzerinde kalem/fosforlu işaretleme, not iğnesi, bölgesel kırpma ve OCR. İşaretleriniz kaydedilir; orijinal PDF değişmez.'}));
 S.pdfs.forEach(r=>d.append(el('div',{style:'display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)'},el('span',{style:'flex:1',textContent:'📄 '+r.name}),btn('Aç',()=>{closeKd();pdfWork(r.id)}),btn('Sil',()=>{S.pdfs=S.pdfs.filter(x=>x!==r);idb('readwrite',s=>s.delete('file:'+r.id)).catch(()=>{});save();pdfList()}))));
 d.append(el('div',{className:'acts'},btn('+ PDF seç',()=>{closeKd();pickFile('.pdf,application/pdf',pdfWork)}),btn('Kapat',closeKd)))})}
function addFileToTuval(){pickFile('.pdf,image/*',async f=>{if(/\.pdf$/i.test(f.name)||f.type==='application/pdf')return pdfWork(f);
 const src=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)});const im=new Image();im.onload=()=>{const p=page();const apply=pp=>{pp.bg={src,w:im.width,h:im.height};save();show()};if(p&&view.mode==='tuval'&&!(p.strokes||[]).length)apply(p);else{const q=newKind('tuval');q.title=f.name.replace(/\.[^.]+$/,'');apply(q);openPage(q.id)}toast('Görsel Tuval’e eklendi; üzerine çizebilirsiniz.')};im.src=src})}
window.addFileToTuval=addFileToTuval;window.pdfList=pdfList;
// Tuval araç çubuğuna düğmeler
(function(){const bar=$('#drawbar');if(!bar)return;const add=(t,fn)=>{const b=el('button',{textContent:t,onclick:fn});bar.append(b)};add('📄 PDF / dosya ekle',addFileToTuval);add('📚 PDF’lerim',pdfList);add('🔍 OCR',ocrFile)})();
{const m=MENUS['Dönüştür'];MENUS['Dönüştür']=()=>[...m(),0,['Görselden/PDF’den metin çıkar (OCR)…',ocrFile],['Tuval zeminini metne çevir (OCR)',ocrPageBg],['PDF çalışma alanı…',pdfList]];
 const y=MENUS['Yerleştir'];if(y)MENUS['Yerleştir']=()=>[...y(),0,['PDF / dosya (Tuval)…',addFileToTuval]]}
