'use strict';
// ---------- arayüz eklemeleri ----------
document.head.append(el('link',{rel:'stylesheet',href:'lib/katex.min.css'}),el('style',{textContent:`
#info{width:220px;flex:none;border-left:1px solid var(--line);background:var(--panel);padding:10px;overflow:auto}
#info .item{font-size:14px}
body.focus #side,body.focus #list,body.focus #info{display:none}
#slash{position:fixed;z-index:50;background:var(--paper);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px #0004;padding:5px;width:230px;max-height:320px;overflow:auto}
#dlg{border:1px solid var(--line);border-radius:12px;background:var(--paper);color:var(--ink);min-width:360px;max-width:80vw;max-height:80vh}
#dlg input,#dlg textarea{width:100%;margin:6px 0}
#editor pre{background:var(--panel);padding:10px;border-radius:7px;font-family:Consolas,monospace;white-space:pre-wrap}
#editor .math{display:inline-block;padding:0 4px;cursor:pointer}
#editor a.link{color:var(--blue);cursor:pointer;text-decoration:underline}
#editor mark.note{background:#ffd8a8;cursor:help}
#editor [data-at]{border-left:3px solid var(--sel);padding-left:6px}
#editor nav{border:1px solid var(--line);border-radius:7px;padding:8px 14px}
body.lines #sheet{background-image:repeating-linear-gradient(transparent 0 31px,#8aa4d355 31px 32px)}
body.grid #sheet{background-image:linear-gradient(#8aa4d344 1px,transparent 1px),linear-gradient(90deg,#8aa4d344 1px,transparent 1px);background-size:24px 24px}
body.dots #sheet{background-image:radial-gradient(#8aa4d3 1px,transparent 1.5px);background-size:22px 22px}
#bg{position:absolute;left:0;top:0;pointer-events:none}
#cv{position:relative}
body.pdfbg #cv{background:transparent}
#board{display:block}
.cols{display:flex;gap:14px;align-items:flex-start;margin-top:12px}
.grid7{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px}
.day{background:var(--paper);border:1px solid var(--line);border-radius:6px;min-height:86px;padding:5px;font-size:13px;overflow:hidden}
.day.today{border:2px solid var(--blue)}
.chip{background:var(--sel);border-radius:4px;padding:1px 5px;margin-top:3px;cursor:pointer;overflow-wrap:anywhere}
.tbl{width:100%;border-collapse:collapse;background:var(--paper);margin-top:12px}
.tbl td,.tbl th{border:1px solid var(--line);padding:6px 10px;text-align:left}
.tbl th{cursor:pointer}
#printimg{display:none}
@media print{#info{display:none!important}body.printdraw #scroll{display:none!important}body.printdraw #printimg{display:block;max-width:100%;max-height:260mm}}
`}));
$('main').append(el('section',{id:'info'}));
$('#draw').prepend(el('img',{id:'bg',alt:''}));
document.body.append(el('dialog',{id:'dlg'}),el('div',{id:'slash',hidden:true}),el('img',{id:'printimg',alt:''}));
const btn=(text,onclick,title='')=>el('button',{textContent:text,onclick,title,onmousedown:e=>e.preventDefault()});

// Küçük iletişim kutusu: metin, parola veya liste
function ask(title,{value='',type='text'}={}){return new Promise(ok=>{const d=$('#dlg'),i=el(type==='area'?'textarea':'input',{value,rows:5});if(type!=='area')i.type=type;
 const done=v=>{d.close();ok(v)};d.textContent='';
 d.append(el('b',{textContent:title}),i,btn('Tamam',()=>done(i.value)),' ',btn('Vazgeç',()=>done(null)));
 d.oncancel=()=>ok(null);i.onkeydown=e=>{if(e.key==='Enter'&&type!=='area'){e.preventDefault();done(i.value)}};d.showModal();i.focus()})}
function choose(title,items){const d=$('#dlg');d.textContent='';d.oncancel=null;d.append(el('b',{textContent:title}));
 items.forEach(([label,fn])=>d.append(el('div',{className:'item',textContent:label,onclick:()=>{d.close();fn()}})));
 if(!items.length)d.append(el('p',{textContent:'Henüz bir şey yok.'}));d.append(btn('Kapat',()=>d.close()));d.showModal()}
const esc=s=>el('div',{textContent:s}).innerHTML.replace(/"/g,'&quot;');

// ---------- şablonlar ve içe aktarma ----------
function addPage(props){const p=Object.assign({id:uid(),nb:view.nb,title:'',tags:'',fav:false,deleted:false,updated:Date.now(),created:Date.now(),html:'<p><br></p>',strokes:[]},props);S.pages.push(p);save();return p}
const today=()=>new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
const TEMPLATES={
 'Dilekçe':()=>`<p style="text-align:right">${today()}</p><p style="text-align:center"><b>…………………… MÜDÜRLÜĞÜNE</b></p><p>Konu: ……</p><p>……</p><p>Gereğini arz ederim.</p><p style="text-align:right">Ad Soyad<br>İmza</p><p>Adres:<br>Telefon:</p>`,
 'Özgeçmiş':()=>`<h2>Ad Soyad</h2><p>Telefon · E-posta · Şehir</p><h3>Özet</h3><p><br></p><h3>Deneyim</h3><ul><li>Görev, kurum, yıl</li></ul><h3>Eğitim</h3><ul><li><br></li></ul><h3>Beceriler</h3><ul><li><br></li></ul>`,
 'Rapor':()=>`<h1>Giriş</h1><p><br></p><h1>Yöntem</h1><p><br></p><h1>Bulgular</h1><p><br></p><h1>Sonuç</h1><p><br></p><h1>Kaynakça</h1><p><br></p>`,
 'Toplantı tutanağı':()=>`<p><b>Tarih:</b> ${today()}</p><h3>Katılanlar</h3><ul><li><br></li></ul><h3>Gündem</h3><ol><li><br></li></ol><h3>Kararlar</h3><p><input type="checkbox">&nbsp;</p>`,
 'Ders notu (Cornell)':()=>`<table><tr><td style="width:30%"><b>Anahtar sorular</b></td><td><b>Notlar</b></td></tr><tr><td><br></td><td><br></td></tr><tr><td><b>Özet</b></td><td><br></td></tr></table><p><br></p>`};
const newFrom=(title,html)=>{view.filter='nb';view.mode='belge';const p=addPage({title,html,kind:'belge'});openPage(p.id)};
function templates(){choose('Şablondan yeni sayfa',Object.entries(TEMPLATES).map(([k,f])=>[k,()=>newFrom(k,f())]))}
let pdfjs=null;
async function importPdf(file){
 pdfjs=pdfjs||await import('./lib/pdf.js');pdfjs.GlobalWorkerOptions.workerSrc='lib/pdf.worker.js';
 const doc=await pdfjs.getDocument({data:await file.arrayBuffer(),isEvalSupported:false,...(window.PDFOPT?PDFOPT():{})}).promise;
 const n=Math.min(doc.numPages,80), name=file.name.replace(/\.pdf$/i,'');let html='',all=[],pages=[];
 for(let i=1;i<=n;i++){toast(`PDF açılıyor: ${i} / ${n}`);
  const pg=await doc.getPage(i), v=pg.getViewport({scale:900/pg.getViewport({scale:1}).width});
  const c=el('canvas',{width:v.width,height:v.height});await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise;
  const text=(await pg.getTextContent()).items.map(t=>t.str).join(' ');all.push(text);pages.push(text);
  html+=`<p style="text-align:center"><img class="pdfpg" src="${c.toDataURL('image/jpeg',.78)}" alt="Sayfa ${i}" style="width:100%;max-width:760px"></p>`}
 view.filter='nb';const p=addPage({title:name,tags:'#pdf',kind:'belge',html,ptext:all.join('\n'),pdfPages:pages});
 view.mode='belge';openPage(p.id);toast(doc.numPages>n?`İlk ${n} sayfa tek not olarak açıldı.`:`PDF tek not olarak açıldı (${n} sayfa). Metni için: Dönüştür > PDF metnini nota yaz.`);
}
async function importFile(f){
 try{
  if(/\.pdf$/i.test(f.name))return await importPdf(f);
  const name=f.name.replace(/\.[^.]+$/,'');
  if(/\.docx$/i.test(f.name)){if(!window.mammoth)await new Promise((ok,no)=>document.head.append(el('script',{src:'lib/mammoth.js',onload:ok,onerror:no})));
   const r=await mammoth.convertToHtml({arrayBuffer:await f.arrayBuffer()});newFrom(name,clean(r.value)||'<p><br></p>')}
  else newFrom(name,(await f.text()).split(/\r?\n/).map(l=>{const m=l.match(/^(#{1,3})\s+(.*)/);return m?`<h${m[1].length}>${esc(m[2])}</h${m[1].length}>`:`<p>${esc(l)||'<br>'}</p>`}).join(''));
  view.mode='belge';show();
 }catch(err){console.error(err);toast('Dosya açılamadı. Bozuk veya parolalı olabilir.')}
}
const fileIn=el('input',{type:'file',accept:'.pdf,.docx,.txt,.md',hidden:true,onchange:e=>{const f=e.target.files[0];e.target.value='';if(f)importFile(f)}});
document.body.append(fileIn);
$('header .sp').after(btn('Dosya aç (PDF, Word)',()=>fileIn.click()),btn('Şablonlar',templates),btn('Odak',()=>document.body.classList.toggle('focus'),'Panelleri gizle / göster'));

// ---------- blok ekleme, denklem, bağlantı, yorum ----------
async function addMath(){const r=saveRange(),t=await ask('Denklem (LaTeX). Örnek: \\sigma = \\frac{F}{A}');if(!t)return;
 if(!window.katex)await new Promise(ok=>document.head.append(el('script',{src:'lib/katex.min.js',onload:ok})));
 restore(r);const span=el('span',{className:'math',contentEditable:'false'});span.dataset.tex=t;span.innerHTML=katex.renderToString(t,{throwOnError:false});
 const rg=getSelection().getRangeAt(0);rg.deleteContents();rg.insertNode(span);span.after('\u00a0');rg.setStartAfter(span.nextSibling);rg.collapse(true);syncEditor()}
const saveRange=()=>{const s=getSelection();return s.rangeCount&&$('#editor').contains(s.anchorNode)?s.getRangeAt(0).cloneRange():null};
function restore(r){const e=$('#editor');e.focus();if(!r){r=document.createRange();r.selectNodeContents(e.lastElementChild||e);r.collapse(false)}const s=getSelection();s.removeAllRanges();s.addRange(r)}
function addLink(){const r=saveRange();choose('Hangi sayfaya bağlansın?',S.pages.filter(p=>!p.deleted&&p.id!==view.page).map(p=>[p.title||'Başlıksız',()=>{restore(r);
 exec('insertHTML',`<a class="link" data-page="${esc(p.id)}" contenteditable="false">${esc(p.title||'Başlıksız')}</a>&nbsp;`)}]))}
async function addComment(){const r=saveRange();if(!r||r.collapsed){toast('Önce yorum yapılacak yazıyı seçin.');return}
 const text=r.toString(), c=await ask('Yorum');if(!c)return;restore(r);exec('insertHTML',`<mark class="note" title="${esc(c)}">${esc(text)}</mark>`)}
function addToc(){const hs=$$('#editor h1,#editor h2,#editor h3');if(!hs.length){toast('Önce Başlık stili kullanın.');return}
 const nav=el('nav',{contentEditable:'false'},el('b',{textContent:'İçindekiler'}),...hs.map(h=>el('div',{textContent:h.textContent,style:`margin-left:${(h.tagName[1]-1)*18}px`})));
 $('#editor nav')?.remove();$('#editor').prepend(nav);syncEditor()}
async function addFootnote(){const r=saveRange(),t=await ask('Dipnot metni');if(!t)return;const n=$$('#editor sup.fn').length+1;restore(r);
 exec('insertHTML',`<sup class="fn">${n}</sup>`);$('#editor').insertAdjacentHTML('beforeend',`<p><small>${n}. ${esc(t)}</small></p>`);syncEditor()}
function tableOp(op){const td=getSelection().anchorNode?.parentElement?.closest('#editor td')||getSelection().anchorNode?.closest?.('#editor td');
 if(!td){toast('Önce tablodaki bir hücreye tıklayın.');return}const tr=td.parentElement,t=td.closest('table'),i=td.cellIndex;
 if(op==='row+'){const n=tr.cloneNode(true);[...n.cells].forEach(c=>c.innerHTML='<br>');tr.after(n)}
 if(op==='col+')[...t.rows].forEach(r=>r.insertCell(Math.min(i+1,r.cells.length)).innerHTML='<br>');
 if(op==='row-')tr.remove();if(op==='col-')[...t.rows].forEach(r=>r.cells[i]&&r.deleteCell(i));
 if(op==='sum'){const total=[...t.rows].filter(r=>r!==tr).reduce((a,r)=>a+(parseFloat((r.cells[i]?.textContent||'').replace(/\./g,'').replace(',','.'))||0),0);td.textContent=total.toLocaleString('tr-TR')}
 if(!t.rows.length||!t.rows[0].cells.length)t.remove();syncEditor()}
const BLOCKS=[['Başlık 1',()=>exec('formatBlock','h1')],['Başlık 2',()=>exec('formatBlock','h2')],['Madde listesi',()=>exec('insertUnorderedList')],['Numaralı liste',()=>exec('insertOrderedList')],
 ['Onay kutusu',()=>$('#bCheck').click()],['Tablo',()=>$('#bTable').click()],['Kod bloğu',()=>exec('insertHTML','<pre>kod</pre><p><br></p>')],['Ayırıcı çizgi',()=>exec('insertHTML','<hr><p><br></p>')],
 ['Bugünün tarihi',()=>exec('insertText',today())],['Denklem',addMath],['Sayfa bağlantısı',addLink]];
$('#textbar').insertBefore(el('span',{},btn('Denklem',addMath),' ',btn('Bağlantı',addLink),' ',btn('Yorum',addComment),' ',btn('Dipnot',addFootnote),' ',btn('İçindekiler',addToc),' ',
 btn('Tablo düzenle',()=>{const r=saveRange();choose('Tablo',[['Altına satır ekle','row+'],['Sağına sütun ekle','col+'],['Satırı sil','row-'],['Sütunu sil','col-'],['Bu hücreye sütun toplamını yaz','sum']].map(([l,o])=>[l,()=>{restore(r);tableOp(o)}]))})),$('#count'));
// "/" menüsü: boş satırda / yazınca açılır
const slash=$('#slash');
$('#editor').addEventListener('keydown',e=>{
 if(!slash.hidden&&e.key==='Escape'){slash.hidden=true;return}
 if(e.key!=='/')return;const s=getSelection(),node=s.anchorNode;if(!node||node.textContent.trim())return;
 e.preventDefault();const r=s.getRangeAt(0).cloneRange(),box=(node.nodeType===1?node:node.parentElement).getBoundingClientRect();slash.textContent='';
 BLOCKS.forEach(([l,fn])=>slash.append(el('div',{className:'item',textContent:l,onmousedown:ev=>{ev.preventDefault();slash.hidden=true;restore(r);fn()}})));
 slash.style.left=box.left+'px';slash.style.top=Math.min(box.bottom+4,innerHeight-330)+'px';slash.hidden=false});
document.addEventListener('mousedown',e=>{if(!slash.contains(e.target))slash.hidden=true});
$('#editor').addEventListener('input',()=>slash.hidden=true);
$('#editor').addEventListener('click',e=>{
 const a=e.target.closest('a.link');if(a){const p=S.pages.find(p=>p.id===a.dataset.page&&!p.deleted);p?openPage(p.id):toast('Bağlı sayfa bulunamadı.');return}
 const m=e.target.closest('mark.note');if(m)toast('Yorum: '+m.title);
 const t=e.ctrlKey&&e.target.closest('[data-at]');if(t){const au=$(`#editor audio[data-rec="${CSS.escape(t.dataset.rec)}"]`);if(au){au.currentTime=+t.dataset.at;au.play()}}
});

// ---------- ses kaydı ile yazıyı eşleme ----------
let recInfo=null;
$('#bRec').onclick=async()=>{
 if(rec&&rec.state==='recording'){stopRec();return}
 try{const stream=await navigator.mediaDevices.getUserMedia({audio:true}),parts=[],target=page(),id=uid();
  rec=new MediaRecorder(stream);rec.ondataavailable=e=>parts.push(e.data);
  rec.onstop=async()=>{recInfo=null;stream.getTracks().forEach(t=>t.stop());$('#bRec').textContent='● Ses kaydı';$('#bRec').classList.remove('on');
   const html=`<p><audio controls data-rec="${id}" src="${await dataUrl(new Blob(parts,{type:rec.mimeType}))}"></audio></p><p><br></p>`;
   if(page()===target){$('#editor').insertAdjacentHTML('beforeend',html);syncEditor()}else{target.html+=html;target.updated=Date.now();save()}};
  rec.start();recInfo={id,start:Date.now()};$('#bRec').textContent='■ Kaydı bitir';$('#bRec').classList.add('on');
  toast('Kayıt sürerken yazdığınız satırlara Ctrl + tıklayınca o andaki ses çalar.');
 }catch(err){toast('Mikrofona erişilemedi.')}
};
$('#editor').addEventListener('input',()=>{if(!recInfo)return;const n=getSelection().anchorNode,b=(n?.nodeType===1?n:n?.parentElement)?.closest('#editor p,#editor li,#editor h1,#editor h2,#editor h3');
 if(b&&!b.dataset.at){b.dataset.at=Math.floor((Date.now()-recInfo.start)/1000);b.dataset.rec=recInfo.id;syncEditor()}},true);

// ---------- sürüm geçmişi ----------
let shown=null;
$('#editor').addEventListener('beforeinput',()=>{const p=page();if(!p)return;p.hist=p.hist||[];
 if(!p.hist.length||Date.now()-p.hist[0].t>300000){p.hist.unshift({t:Date.now(),html:p.html});p.hist.length=Math.min(p.hist.length,10)}});
function history_(){const p=page();choose('Eski sürümler (seçilen geri yüklenir)',(p.hist||[]).map(h=>[new Date(h.t).toLocaleString('tr-TR'),()=>{p.hist.unshift({t:Date.now(),html:p.html});p.html=h.html;touch();show()}]))}

// ---------- parola kilidi (AES-GCM) ----------
const b64=b=>{const u=new Uint8Array(b);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)}, un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function keyFor(pw,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:310000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function decrypt(p,pw){const e=p.enc,k=await keyFor(pw,un(e.salt));return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(e.iv)},k,un(e.data))))}
let opened=null; // açık kilitli sayfanın yalnız bellekteki içeriği
async function lockPage(){const p=page();
 const a=await ask('Yeni parola. Unutursanız sayfa AÇILAMAZ.',{type:'password'});if(!a)return;
 if(a.length<4){toast('Parola en az 4 karakter olsun.');return}
 if(await ask('Parolayı tekrar yazın',{type:'password'})!==a){toast('Parolalar aynı değil.');return}
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),k=await keyFor(a,salt);
 const body={html:p.html,strokes:p.strokes,bg:p.bg,ptext:p.ptext,tags:p.tags};
 p.enc={salt:b64(salt),iv:b64(iv),data:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(body))))};
 Object.assign(p,{html:'',strokes:[],tags:'',hist:[]});delete p.bg;delete p.ptext;opened=null;write();show();
 toast('Sayfa kilitlendi. Daha önce alınmış yedeklerde eski, şifresiz hali durabilir.')}
async function unlock(permanent){const p=page(),pw=await ask('Parola',{type:'password'});if(!pw)return;
 try{const body=await decrypt(p,pw);if(page()!==p)return;
  if(permanent){Object.assign(p,body);delete p.enc;opened=null;write()}else opened={id:p.id,body};show()}catch(err){toast('Parola yanlış.')}}

// ---------- yan panel ve gösterim ----------
function info(){
 const box=$('#info'),p=page();box.textContent='';box.hidden=!p||view.mode==='gorev';if(box.hidden)return;
 const h=t=>box.append(el('h4',{textContent:t})),it=(t,fn)=>box.append(el('div',{className:'item',textContent:t,onclick:fn}));
 h('BU SAYFADA');$$('#editor h1,#editor h2,#editor h3').forEach(x=>it(x.textContent,()=>x.scrollIntoView({behavior:'smooth'})));
 h('BU SAYFAYA BAĞLANANLAR');S.pages.filter(q=>!q.deleted&&q.html.includes(`data-page="${p.id}"`)).forEach(q=>it(q.title||'Başlıksız',()=>openPage(q.id)));
 h('YORUMLAR');$$('#editor mark.note').forEach(m=>it(m.title,()=>m.scrollIntoView()));
 h('SAYFA');it('Eski sürümler',history_);
 if(p.enc)it('Kilidi tamamen kaldır',()=>unlock(true));else it('Parola ile kilitle',lockPage);
 it('Sayfa zemini: düz / çizgili / kareli / noktalı',()=>{const all=['','lines','grid','dots'];p.paper=all[(all.indexOf(p.paper||'')+1)%4];save();paper()});
 it('Başka deftere taşı',()=>choose('Defter',S.notebooks.map(n=>[n.name,()=>{p.nb=n.id;view.nb=n.id;view.filter='nb';touch();show()}])));
}
function paper(){const p=page();['lines','grid','dots'].forEach(c=>document.body.classList.toggle(c,p?.paper===c))}
const baseShow=show;
show=function(){
 const p=page();if(opened&&opened.id!==view.page)opened=null;
 const bg=p?.enc?null:p?.bg;
 cv.width=bg?bg.w:2400;cv.height=bg?bg.h:1800;
 $('#bg').hidden=!bg;if(bg){$('#bg').src=bg.src;$('#bg').width=bg.w}document.body.classList.toggle('pdfbg',!!bg);
 selected=null;baseShow();paper();
 if(p?.enc){const e=$('#editor');e.contentEditable=false;$('#textbar').hidden=true;$('#drawbar').hidden=true;$('#draw').hidden=true;$('#scroll').hidden=false;$('#tags').readOnly=$('#title').readOnly=true;
  if(opened){e.innerHTML=clean(opened.body.html)}else{e.textContent='';e.append(el('p',{textContent:'🔒 Bu sayfa parolayla kilitli.'}),btn('Parola ile aç',()=>unlock(false)))}}
 info();
};
const baseSync=syncEditor;
syncEditor=function(){if(page()?.enc)return;baseSync();if(!syncEditor.t)syncEditor.t=setTimeout(()=>{syncEditor.t=null;info()},800)};
const basePages=visiblePages;
visiblePages=function(){const l=basePages();if(!view.q)return l;const q=low(view.q),seen=new Set(l.map(p=>p.id));
 return l.concat(S.pages.filter(p=>!seen.has(p.id)&&(view.filter==='trash')===!!p.deleted&&p.ptext&&low(p.ptext).includes(q)))};

// ---------- çizim: seçme, taşıma, şekil düzeltme ----------
let selected=null,drag=null,fix=false;
const box_=s=>{const xs=s.pts.map(p=>p[0]),ys=s.pts.map(p=>p[1]);let r=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
 if(s.tool==='text'){const h=14+s.w*3;r=[r[0],r[1]-h,r[0]+s.text.length*h*.55,r[1]+6]}return r};
function outline(){if(!selected)return;const [a,b,c,d]=box_(selected);ctx.save();ctx.setLineDash([6,4]);ctx.strokeStyle='#2F5BD0';ctx.strokeRect(a-8,b-8,c-a+16,d-b+16);ctx.restore()}
function recognize(s){const pts=s.pts;if(s.tool!=='pen'||pts.length<6)return s;const [x1,y1,x2,y2]=box_(s),w=x2-x1,h=y2-y1,size=Math.hypot(w,h);if(size<30)return s;
 const a=pts[0],z=pts[pts.length-1],chord=Math.hypot(z[0]-a[0],z[1]-a[1]);
 const len=pts.reduce((t,p,i)=>i?t+Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1]):0,0);
 if(len<chord*1.08)return{...s,tool:'line',pts:[a,z]};
 if(chord<size*.2&&w>20&&h>20){const cx=x1+w/2,cy=y1+h/2;
  const de=pts.reduce((t,p)=>t+Math.abs(Math.hypot((p[0]-cx)/(w/2),(p[1]-cy)/(h/2))-1),0)/pts.length;
  const dr=pts.reduce((t,p)=>t+Math.min(Math.abs(p[0]-x1)/w,Math.abs(p[0]-x2)/w,Math.abs(p[1]-y1)/h,Math.abs(p[1]-y2)/h),0)/pts.length;
  if(Math.min(de,dr*2)<.14)return{...s,tool:de<dr*2?'ellipse':'rect',pts:[[x1,y1],[x2,y2]]}}
 return s}
const down=cv.onpointerdown,move=cv.onpointermove,up=cv.onpointerup;
cv.onpointerdown=e=>{if(tool!=='select'){selected=null;return down(e)}const [x,y]=pos(e);
 selected=[...page().strokes].reverse().find(s=>{if(s.tool==='erase')return false;const [a,b,c,d]=box_(s);return x>=a-8&&x<=c+8&&y>=b-8&&y<=d+8})||null;
 if(selected){drag=[x,y];cv.setPointerCapture(e.pointerId)}paint();outline()};
cv.onpointermove=e=>{if(!drag)return move(e);const [x,y]=pos(e);selected.pts.forEach(p=>{p[0]+=x-drag[0];p[1]+=y-drag[1]});drag=[x,y];paint();outline()};
cv.onpointerup=cv.onpointercancel=e=>{if(drag){drag=null;touch();return}const had=cur;up(e);
 if(had&&fix){const l=page().strokes,i=l.length-1;l[i]=recognize(l[i]);touch();paint()}};
addEventListener('keydown',e=>{if(e.key==='Delete'&&selected&&view.mode==='tuval'){page().strokes=page().strokes.filter(s=>s!==selected);selected=null;touch();paint()}});
$('#drawbar').prepend(el('button',{textContent:'Seç / Taşı',onclick:()=>setTool('select')}));
$('#drawbar').firstChild.dataset.tool='select';
$('#drawbar').append(el('button',{textContent:'Şekil düzelt: kapalı',onclick:e=>{fix=!fix;e.target.textContent='Şekil düzelt: '+(fix?'açık':'kapalı');e.target.classList.toggle('on',fix)}}));
$('#bPdf').onclick=()=>{document.body.classList.remove('printdraw');
 if(view.mode==='tuval'){const o=el('canvas',{width:cv.width,height:cv.height}),g=o.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,o.width,o.height);if(!$('#bg').hidden)g.drawImage($('#bg'),0,0,cv.width,cv.height);selected=null;paint();g.drawImage(cv,0,0);
  const img=$('#printimg');img.onload=()=>window.print();img.src=o.toDataURL();document.body.classList.add('printdraw')}else window.print()};
addEventListener('afterprint',()=>document.body.classList.remove('printdraw'));
$('#bPng').onclick=()=>{const o=el('canvas',{width:cv.width,height:cv.height}),g=o.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,o.width,o.height);if(!$('#bg').hidden)g.drawImage($('#bg'),0,0,cv.width,cv.height);g.drawImage(cv,0,0);o.toBlob(b=>download(fileName(page().title)+'.png',b))};

// ---------- görevler: pano, tablo, takvim, hatırlatıcı ----------
let tview='pano',month=new Date(),sortKey='due',filter='';
const iso=d=>d.toLocaleDateString('sv-SE'),PRI={1:'Yüksek',2:'Normal',3:'Düşük'},ST={todo:'Yapılacaklar',doing:'Devam edenler',done:'Bitenler'};
async function editTask(t){const d=$('#dlg');d.textContent='';d.oncancel=null;
 const f=(label,node)=>d.append(el('label',{},label,node));
 const title=el('input',{value:t.title||''}),due=el('input',{type:'date',value:t.due||''}),time=el('input',{type:'time',value:t.time||''}),tag=el('input',{value:t.tag||''});
 const pri=el('select',{},...Object.entries(PRI).map(([v,n])=>el('option',{value:v,textContent:n})));pri.value=t.pri||2;
 const st=el('select',{},...Object.entries(ST).map(([v,n])=>el('option',{value:v,textContent:n})));st.value=t.status||'todo';
 f('Görev',title);f('Tarih',due);f('Hatırlatma saati',time);f('Etiket',tag);f('Öncelik ',pri);f('  Durum ',st);
 d.append(el('p',{},btn('Kaydet',()=>{if(!title.value.trim())return;Object.assign(t,{title:title.value.trim(),due:due.value,time:time.value,tag:tag.value.trim(),pri:+pri.value,status:st.value,told:false});
   if(!t.id){t.id=uid();S.tasks.push(t)}save();d.close();renderBoard()}),' ',btn('Sil',()=>{S.tasks=S.tasks.filter(x=>x!==t);save();d.close();renderBoard()}),' ',btn('Vazgeç',()=>d.close())));
 d.showModal();title.focus()}
const chip=t=>el('div',{className:'chip',textContent:(t.time?t.time+' ':'')+t.title,onclick:()=>editTask(t)});
renderBoard=function(){
 const b=$('#board');b.textContent='';
 const tab=(k,n)=>{const x=btn(n,()=>{tview=k;renderBoard()});x.classList.toggle('on',tview===k);return x};
 b.append(el('div',{},tab('pano','Pano'),' ',tab('tablo','Tablo'),' ',tab('takvim','Takvim'),' ',tab('galeri','Galeri'),' ',btn('+ Yeni görev',()=>editTask({status:'todo'})),' ',
  el('input',{placeholder:'Süz: etiket veya ad',value:filter,onchange:e=>{filter=e.target.value;renderBoard()}})));
 const list=S.tasks.filter(t=>!filter||low(t.title+' '+(t.tag||'')).includes(low(filter)));
 const small=t=>[t.due&&new Date(t.due+'T00:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'}),t.time,t.tag&&'#'+t.tag,t.pri===1&&'Yüksek öncelik'].filter(Boolean).join(' · ');
 const card=t=>el('div',{className:'task'+(t.due&&t.due<=iso(new Date())&&t.status!=='done'?' late':''),draggable:true,onclick:()=>editTask(t),ondragstart:e=>e.dataTransfer.setData('text',t.id)},el('div',{className:'tk'},el('input',{type:'checkbox',checked:t.status==='done',title:t.status==='done'?'Önceki listeye geri al':'Bir sonraki listeye taşı',onclick:e=>e.stopPropagation(),onchange:e=>{e.stopPropagation();const nx={todo:'doing',doing:'done',done:'doing'};t.status=nx[t.status]||'todo';if(t.status==='done')t.doneAt=Date.now();save();renderBoard()}}),el('div',{className:'tt'},el('span',{className:t.status==='done'?'dn':'',textContent:t.title}),el('small',{textContent:small(t)})),(t.status!=='todo'?el('button',{className:'bk',title:'Önceki listeye',textContent:'◀',onclick:e=>{e.stopPropagation();t.status=t.status==='done'?'doing':'todo';save();renderBoard()}}):''),(t.status==='todo'?el('button',{className:'bk',title:'Devam edenlere al',textContent:'▶',onclick:e=>{e.stopPropagation();t.status='doing';save();renderBoard()}}):'')));
 if(tview==='pano'){const row=el('div',{className:'cols'});Object.entries(ST).forEach(([k,n])=>{const items=list.filter(t=>t.status===k).sort((a,c)=>(a.pri||2)-(c.pri||2)||(a.due||'9999').localeCompare(c.due||'9999'));
   const col=el('div',{className:'col',ondragover:e=>e.preventDefault(),ondrop:e=>{e.preventDefault();const t=S.tasks.find(t=>t.id===e.dataTransfer.getData('text'));if(t){t.status=k;save();renderBoard()}}},el('h3',{textContent:n+'  '+items.length}),...items.map(card));row.append(col)});b.append(row)}
 if(tview==='tablo'){const t=el('table',{className:'tbl'}),cols=[['title','Görev'],['status','Durum'],['due','Tarih'],['tag','Etiket'],['pri','Öncelik']];
  t.append(el('tr',{},...cols.map(([k,n])=>el('th',{textContent:n,onclick:()=>{sortKey=k;renderBoard()}}))));
  [...list].sort((a,c)=>String(a[sortKey]||'~').localeCompare(String(c[sortKey]||'~'),'tr')).forEach(x=>t.append(el('tr',{onclick:()=>editTask(x)},...[x.title,ST[x.status],x.due||'',x.tag||'',PRI[x.pri||2]].map(v=>el('td',{textContent:v})))));b.append(t)}
 if(tview==='takvim'){const y=month.getFullYear(),m=month.getMonth(),g=el('div',{className:'grid7'});
  b.append(el('p',{},btn('‹',()=>{month=new Date(y,m-1,1);renderBoard()}),' ',el('b',{textContent:month.toLocaleDateString('tr-TR',{month:'long',year:'numeric'})}),' ',btn('›',()=>{month=new Date(y,m+1,1);renderBoard()})),g);
  ['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].forEach(n=>g.append(el('b',{textContent:n})));
  for(let i=(new Date(y,m,1).getDay()+6)%7;i>0;i--)g.append(el('div'));
  for(let d=1;d<=new Date(y,m+1,0).getDate();d++){const k=iso(new Date(y,m,d));g.append(el('div',{className:'day'+(k===iso(new Date())?' today':''),ondblclick:()=>editTask({status:'todo',due:k})},String(d),...list.filter(t=>t.due===k).map(chip)))}}
 if(tview==='galeri'){const g=el('div',{className:'cols',style:'flex-wrap:wrap'});list.forEach(t=>{const c=card(t);c.style.width='240px';c.style.minHeight='110px';g.append(c)});b.append(g)}
};
function reminders(){if(!S)return;const now=new Date(),key=iso(now)+' '+now.toTimeString().slice(0,5);let hit=false;
 S.tasks.forEach(t=>{if(t.due&&t.time&&!t.told&&t.status!=='done'&&t.due+' '+t.time<=key){t.told=true;hit=true;const m='Hatırlatma: '+t.title;toast(m);post({type:'notify',text:m})}});if(hit)save()}
setInterval(reminders,20000);

document.head.append(el('style',{textContent:`.task .tk{display:flex;gap:8px;align-items:flex-start}.task .tk input{width:18px;height:18px;margin-top:2px;flex:none;accent-color:var(--blue)}.task .tt{flex:1;min-width:0}.task .tt small{display:block}.task .dn{text-decoration:line-through;opacity:.6}.task .bk{border:0;background:var(--sel);border-radius:6px;font-size:11px;padding:2px 6px;color:var(--blue)}.col h3{display:flex;gap:8px;align-items:center}`}));
