'use strict';
// ================= ortak araçlar =================
document.head.append(el('style',{textContent:`
#agenda,#cork,#mind{flex:1;min-height:0;overflow:auto}
body.wide #list,body.wide #info{display:none}
.pop{position:fixed;z-index:60;background:var(--paper);border:1px solid var(--line);border-radius:14px;box-shadow:0 14px 40px #0004;padding:8px;display:grid;grid-template-columns:repeat(8,34px);gap:2px}
.pop span{font-size:21px;text-align:center;cursor:pointer;border-radius:8px;line-height:34px}.pop span:hover{background:var(--sel)}
.tools{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:10px 14px;position:sticky;top:0;left:0;background:var(--paper);border-bottom:1px solid var(--line);z-index:5}
.tools .sp{flex:1}
/* ajanda */
.ag{display:grid;grid-template-columns:minmax(330px,1.2fr) minmax(280px,1fr);gap:14px;padding:14px}
.box{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:14px;box-shadow:0 3px 12px #1c24400d;margin-bottom:14px}
.box h3{margin:0 0 10px;font-size:15px}
.hour{display:flex;gap:10px;border-top:1px solid var(--line);min-height:34px;padding:3px 0;cursor:pointer}
.hour:hover{background:var(--sel)}.hour>b{width:46px;color:var(--muted);font-weight:500}
.ev{display:inline-block;background:linear-gradient(135deg,#5468E7,#7A5AF0);color:#fff;border-radius:8px;padding:3px 10px;margin:0 5px 3px 0}
.daynote{outline:none;min-height:150px;line-height:1.6}.daynote img{max-width:100%;cursor:pointer}
.week{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;padding:14px}
.week>div{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:9px;min-height:260px;cursor:pointer}
.week>div.today{border:2px solid var(--blue)}
.week .ev{display:block;font-size:12px}
.row{display:flex;gap:8px;align-items:center;padding:4px 0}.row.done span{text-decoration:line-through;color:var(--muted)}
.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;padding:14px}
.month>b{text-align:center;color:var(--muted);font-size:12px;padding:2px;overflow:hidden}
.mday{position:relative;background:var(--paper);border:1px solid var(--line);border-radius:12px;min-height:108px;padding:6px 7px;cursor:pointer;font-size:12.5px;overflow:hidden}
.mday:hover{border-color:var(--blue)}.mday.out{opacity:.45}.mday.today{border:2px solid var(--blue);background:var(--sel)}
.mday .num{display:flex;justify-content:space-between;font-weight:700;margin-bottom:3px}
.mday .ev,.mday .chip{display:block;font-size:11.5px;padding:2px 6px;margin:2px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mday .madd{position:absolute;right:4px;bottom:4px;width:24px;height:24px;padding:0;visibility:hidden}.mday:hover .madd,.mday .madd:focus{visibility:visible}
/* mantar pano */
#cork .surface{position:relative;min-width:1600px;min-height:1100px;background-color:#C69763;background-image:radial-gradient(#8a5a2e55 1.2px,transparent 1.6px),radial-gradient(#f3d3a066 1.5px,transparent 2px),radial-gradient(#7a4a2233 2px,transparent 3px);background-size:11px 11px,17px 17px,29px 29px;box-shadow:inset 0 0 0 14px #8B5A2B,inset 0 0 30px 14px #0005}
.pin{position:absolute;width:300px;height:390px;border-radius:14px;box-shadow:3px 10px 24px #0006}
.pin::before{content:'📌';position:absolute;top:-14px;left:138px;font-size:24px;z-index:3}
.pin.sel{outline:4px solid #5468E7}
#cork .surface{min-height:1900px!important}
/* zihin haritası */
#mind .surface{position:relative;width:2600px;height:1700px;background-image:radial-gradient(#8a93bb55 1px,transparent 1.5px);background-size:24px 24px}
#mind svg.edges{position:absolute;left:0;top:0;pointer-events:none}
.node{position:absolute;transform:translate(-50%,-50%);min-width:90px;max-width:230px;text-align:center;background:var(--paper);border:3px solid;border-radius:18px;padding:8px 14px;cursor:move;user-select:none;box-shadow:0 5px 14px #1c244022;white-space:pre-wrap}
.node.root{font-size:19px;font-weight:700;color:#fff}
.node.sel{outline:3px dashed var(--blue);outline-offset:4px}
.node img{display:block;max-width:180px;margin:0 auto 6px;border-radius:8px;pointer-events:none}
/* resim düzenleyici ve kartlar */
#paint{border:0;border-radius:16px;padding:10px;background:var(--paper);color:var(--ink);max-width:96vw;max-height:94vh}
#paint canvas{max-width:92vw;max-height:74vh;background:#fff;touch-action:none;cursor:crosshair}
#paint .tools{position:static;padding:4px 0 8px}
.flash{min-width:420px;min-height:200px;display:grid;place-items:center;font-size:22px;text-align:center;white-space:pre-wrap;cursor:pointer;background:var(--sel);border-radius:14px;margin:12px 0;padding:20px}
`}));
const EMOJI='😀 😂 😊 😍 🤔 😎 😴 🥳 👍 👎 👏 🙏 💪 👀 ❤️ 🔥 ⭐ ✨ ✅ ❌ ⚠️ ❓ ❗ 💡 📌 📎 📅 ⏰ 📞 📧 📝 📚 🎓 💼 🏠 🚗 ✈️ 🛒 💰 🎂 🎁 🎯 🚀 🔧 📐 💊 ☕ 🍎'.split(' ');
function emojiPop(anchor,pick){$('.pop')?.remove();const host_=anchor.closest('dialog')||document.body,r=anchor.getBoundingClientRect();
 const p=el('div',{className:'pop'},...EMOJI.map(e=>el('span',{textContent:e,onmousedown:ev=>{ev.preventDefault();pick(e);p.remove()}})));
 host_.append(p);p.style.left=Math.max(8,Math.min(r.left,innerWidth-310))+'px';p.style.top=Math.max(8,Math.min(r.bottom+4,innerHeight-260))+'px';
 setTimeout(()=>document.addEventListener('mousedown',function f(ev){if(!p.contains(ev.target)){p.remove();document.removeEventListener('mousedown',f)}}),0)}
// Son yazılan yere emoji ekler
let lastField=null,lastRange=null;
document.addEventListener('focusin',e=>{if(e.target.matches('textarea,input:not([type]),input[type=text],[contenteditable=true]'))lastField=e.target});
document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&lastField?.isContentEditable&&lastField.contains(s.anchorNode))lastRange=s.getRangeAt(0).cloneRange()});
function insertText(t){const f=lastField;if(!f||!f.isConnected||f.readOnly){toast('Önce yazı yazılacak yere tıklayın.');return}
 f.focus();if(f.isContentEditable){if(lastRange&&f.contains(lastRange.startContainer)){const s=getSelection();s.removeAllRanges();s.addRange(lastRange)}document.execCommand('insertText',false,t)}
 else{f.setRangeText(t,f.selectionStart,f.selectionEnd,'end');f.dispatchEvent(new Event('input',{bubbles:true}))}}
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function shrink(file){const i=await loadImg(await dataUrl(file)),k=Math.min(1,1400/Math.max(i.width,i.height));
 const c=el('canvas',{width:Math.round(i.width*k),height:Math.round(i.height*k)}),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.85)}
function pickImage(){return new Promise(ok=>{const f=el('input',{type:'file',accept:'image/*',onchange:async()=>{try{ok(await shrink(f.files[0]))}catch(e){toast('Resim açılamadı.');ok(null)}}});f.click()})}

// ================= resim üzerinde çalışma =================
document.body.append(el('dialog',{id:'paint'}));
async function annotate(src){
 const d=$('#paint'),img=await loadImg(src);const cv2=el('canvas',{width:img.width,height:img.height}),g=cv2.getContext('2d');
 let ops=[],rot=0,t='pen',col='#C92A2A',cur2=null;const unit=Math.max(2,Math.round(img.width/250));
 let base=el('canvas',{width:img.width,height:img.height});base.getContext('2d').drawImage(img,0,0);
 function draw(o){g.save();g.strokeStyle=g.fillStyle=o.c;g.lineWidth=o.w;g.lineCap=g.lineJoin='round';const a=o.p[0],b=o.p[o.p.length-1];g.beginPath();
  if(o.t==='mark'){g.globalAlpha=.35;g.lineWidth=o.w*5}
  if(o.t==='rect')g.strokeRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);
  else if(o.t==='text'){g.font=`bold ${o.w*7}px "Segoe UI",sans-serif`;g.fillText(o.s,a[0],a[1])}
  else if(o.t==='arrow'){g.moveTo(...a);g.lineTo(...b);const q=Math.atan2(b[1]-a[1],b[0]-a[0]);for(const k of[-.5,.5]){g.moveTo(...b);g.lineTo(b[0]-o.w*5*Math.cos(q+k),b[1]-o.w*5*Math.sin(q+k))}g.stroke()}
  else if(o.t==='balloon'){const r=o.w*5;g.lineWidth=o.w;g.moveTo(...a);g.lineTo(...b);g.stroke();g.beginPath();g.arc(a[0],a[1],o.w*1.5,0,7);g.fill();g.beginPath();g.arc(b[0],b[1],r,0,7);g.fillStyle='#fff';g.fill();g.stroke();g.fillStyle=o.c;g.font=`bold ${r}px "Segoe UI",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(o.n||'',b[0],b[1])}
  else{g.moveTo(...a);o.p.forEach(p=>g.lineTo(p[0]+.01,p[1]));g.stroke()}g.restore()}
 const redraw=()=>{g.drawImage(base,0,0);ops.forEach(draw);if(cur2)draw(cur2)};
 const at=e=>{const r=cv2.getBoundingClientRect();return[(e.clientX-r.left)*cv2.width/r.width,(e.clientY-r.top)*cv2.height/r.height]};
 cv2.onpointerdown=async e=>{if(t==='text'){const p=at(e),s=prompt('Resme yazılacak metin:');if(s){ops.push({t,c:col,w:unit,p:[p],s});redraw()}return}cv2.setPointerCapture(e.pointerId);cur2={t,c:col,w:unit,p:[at(e)]}};
 cv2.onpointermove=e=>{if(!cur2)return;if(cur2.t==='pen'||cur2.t==='mark')cur2.p.push(at(e));else cur2.p[1]=at(e);redraw()};
 cv2.onpointerup=()=>{if(cur2){if(cur2.t==='balloon')cur2.n=ops.filter(o=>o.t==='balloon').length+1;ops.push(cur2);cur2=null;redraw()}};
 function rotate(){redraw();const c=el('canvas',{width:cv2.height,height:cv2.width}),x=c.getContext('2d');x.translate(c.width,0);x.rotate(Math.PI/2);x.drawImage(cv2,0,0);base=c;cv2.width=c.width;cv2.height=c.height;ops=[];redraw()}
 return new Promise(ok=>{const bar=el('div',{className:'tools'});const done=v=>{d.close();d.textContent='';ok(v)};
  const tb=[['Kalem','pen'],['Fosforlu','mark'],['Ok','arrow'],['Kutu','rect'],['Metin','text'],['Balon','balloon']].map(([n,k])=>btn(n,()=>{t=k;tb.forEach(x=>x.classList.remove('on'));tb[['pen','mark','arrow','rect','text','balloon'].indexOf(k)].classList.add('on')}));tb[0].classList.add('on');
  bar.append(...tb,...['#C92A2A','#5468E7','#2B8A3E','#F2C94C','#1C2440'].map(c=>el('button',{className:'sw',style:'background:'+c,onclick:()=>col=c})),btn('↶ Geri al',()=>{ops.pop();redraw()}),btn('Döndür',rotate),el('span',{className:'sp'}),btn('Kaydet',()=>{redraw();done(cv2.toDataURL('image/jpeg',.88))}),btn('Vazgeç',()=>done(null)));
  d.textContent='';d.append(bar,cv2);d.oncancel=e=>{e.preventDefault();done(null)};d.showModal();redraw()})
}
// Yazı sayfasındaki ve ajandadaki resme tıklayınca
function imageMenu(img,changed){choose('Resim',[['Üzerine çiz',async()=>{const r=await annotate(img.src);if(r){img.src=r;changed()}}],
 ['Küçült',()=>{img.style.width=Math.max(80,img.clientWidth*.75)+'px';changed()}],['Büyüt',()=>{img.style.width=img.clientWidth*1.33+'px';changed()}],
 ['Sola yasla',()=>{img.style.float='left';img.style.marginRight='14px';changed()}],['Kendi satırına al',()=>{img.style.float='';changed()}],['Resmi sil',()=>{img.remove();changed()}]])}
$('#editor').addEventListener('click',e=>{if(e.target.tagName==='IMG'&&!page()?.enc&&!page()?.deleted)imageMenu(e.target,syncEditor)});

// ================= yapışkan notlar (ortak) =================
const noteById=id=>S.stickies.find(n=>n.id===id);
function putNote(n){if(host)post({type:'upsertSticky',note:n});save()}
function freeSlot(){for(let i=0;i<200;i++){const bx=40+(i%4)*330,by=60+Math.floor(i/4)*430;if(!S.stickies.some(n=>Math.abs(n.bx-bx)<300&&Math.abs(n.by-by)<390))return{bx,by}}return{bx:60,by:80}}
function newNote(props){const k=S.stickies.length;const n=Object.assign({id:uid(),date:new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}),text:'',color:NOTE[k%4],x:innerWidth-290-(k%6)*26,y:90+(k%6)*30,wd:250,ht:220,hidden:false,...freeSlot()},props);S.stickies.push(n);putNote(n);return n}
function dropNote(id){S.stickies=S.stickies.filter(n=>n.id!==id);if(host)post({type:'deleteSticky',id});save()}
const toggleLine=(text,i)=>text.split('\n').map((l,j)=>j===i?(l.startsWith('☐')?'☑'+l.slice(1):'☐'+l.slice(1)):l).join('\n');
const addTodo=text=>(text&&!text.endsWith('\n')?text+'\n':text)+'☐ ';
const noteHtml=n=>(n.img?`<p><img src="${n.img}" alt="" style="width:320px"></p>`:'')+n.text.split('\n').map(l=>/^[☐☑]/.test(l)?`<p><input type="checkbox"${l[0]==='☑'?' checked':''}>&nbsp;${esc(l.slice(1).trim())}</p>`:`<p>${esc(l)||'<br>'}</p>`).join('');
const title1=n=>(n.text.split('\n').find(l=>l.trim())||(n.img?'Resimli not':'Boş not')).replace(/^[☐☑]\s*/,'').slice(0,60);
const stamp=()=>new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
function sendTo(n,key){
 const html=noteHtml(n);let msg='';
 if(key.startsWith('page:')){const p=S.pages.find(p=>p.id===key.slice(5)&&!p.deleted);if(!p)msg='Sayfa bulunamadı.';else if(p.enc)msg='Kilitli sayfaya eklenemez.';else{p.html+=html;p.updated=Date.now();msg='Eklendi: '+(p.title||'Başlıksız')}}
 else if(key==='newpage'){addPage({title:title1(n),html,nb:view.nb||S.notebooks[0].id});msg='Yeni sayfa oluşturuldu.'}
 else if(key==='task'){const lines=n.text.split('\n').filter(l=>l.trim()&&!l.startsWith('☑'));const todos=lines.filter(l=>l.startsWith('☐'));const list=todos.length?todos:lines;list.forEach(l=>S.tasks.push({id:uid(),title:l.replace(/^☐\s*/,''),status:'todo',due:'',img:n.img}));msg=list.length?list.length+' görev eklendi.':'Eklenecek satır yok.'}
 else if(key==='agenda'){const k=iso(new Date());S.days[k]=(S.days[k]||'')+html;msg='Bugünün ajandasına eklendi.'}
 else if(key==='map'){const m=curMap();addNode(m,m.nodes[0],title1(n),n.img);msg='“'+m.title+'” haritasına eklendi.'}
 else if(key==='canvas'){const p=page();if(!p||p.enc||p.deleted)msg='Önce ana pencerede bir sayfa açın.';else{const src=n.img||noteImage(n);loadImg(src).then(i=>{const w=Math.min(320,i.width);p.strokes.push({tool:'img',src,color:'#000',w:1,pts:[[60,60],[60+w,60+Math.round(i.height*w/i.width)]]});touch();if(view.mode==='tuval')paint()});msg='Tuvale eklendi.'}}
 save();if(view.mode!=='pano'&&!$('#editor').contains(document.activeElement))show();return msg}
function noteImage(n){const lines=n.text.split('\n'),c=el('canvas',{width:320,height:Math.max(200,50+lines.length*26)}),g=c.getContext('2d');g.fillStyle=n.color;g.fillRect(0,0,c.width,c.height);g.fillStyle='#1C2440';g.font='18px "Segoe UI",sans-serif';lines.forEach((l,i)=>g.fillText(l,16,36+i*26));return c.toDataURL('image/png')}
const targets=()=>{const ok=S.pages.filter(p=>!p.deleted&&!p.enc).sort((a,b)=>b.updated-a.updated);const c=ok.find(p=>p.id===view.page);return{current:c?{id:c.id,title:c.title}:null,pages:ok.slice(0,30).map(p=>({id:p.id,title:p.title}))}};

// ----- tarayıcıda yüzen notlar (masaüstü sürümünde ayrı pencerelerdir) -----
const webApi=(extra)=>({targets,change:n=>putNote(n),send:(n,key)=>extra.say(sendTo(n,key)),editImage:async n=>{const r=await annotate(n.img);if(r){n.img=r;putNote(n);extra.redraw()}},message:toast,...extra});
renderStickies=function(){const root=$('#stickies');root.textContent='';if(host)return;
 S.stickies.filter(n=>!n.hidden).forEach(n=>{let card;const d=el('div',{className:'sticky'});
  d.style.cssText=`left:${Math.max(0,Math.min(n.x,innerWidth-Math.max(280,n.wd||300)-12))}px;top:${Math.max(0,Math.min(n.y,innerHeight-40))}px;width:${Math.max(280,n.wd||300)}px;height:${Math.max(300,n.ht||380)}px`;
  card=kartOlustur(n,webApi({say:t=>card.say(t),redraw:()=>renderStickies(),add:()=>newSticky(),remove:x=>{dropNote(x.id);renderStickies()},hide:x=>{x.hidden=true;putNote(x);renderStickies()},
   pinned:()=>false,pinTitle:()=>'Mantar panoya git',pin:()=>setMode('pano'),
   drag:e=>{const t=e.currentTarget,dx=e.clientX-n.x,dy=e.clientY-n.y;t.setPointerCapture(e.pointerId);t.onpointermove=m=>{n.x=m.clientX-dx;n.y=m.clientY-dy;d.style.left=n.x+'px';d.style.top=n.y+'px'};t.onpointerup=()=>{t.onpointermove=null;save()}}}));
  d.append(card.el);root.append(d)})};
newSticky=function(){if(host){post({type:'newSticky'});return}newNote({wd:300,ht:380});renderStickies();if(view.mode==='pano')renderCork()};
$('#bSticky').onclick=()=>newSticky();

// ================= mantar pano =================
const picked=new Set();
function compile(notes){if(!notes.length){toast('Panoda not yok.');return}
 const p=addPage({nb:view.nb,title:'Derleme – '+today(),tags:'#derleme',html:notes.map(n=>`<h2>${esc(title1(n))}</h2>`+noteHtml(n)).join('')});view.filter='nb';openPage(p.id);setMode('yazi')}
function studyNote(items,name){if(!items.length){toast('Çalışma notu için içerik yok.');return}
 const rows=items.map(([k,v])=>`<tr><td style="width:30%"><b>${esc(k)}</b></td><td>${v}</td></tr>`).join('');
 const p=addPage({nb:view.nb,title:'Çalışma notu – '+name,tags:'#çalışma',cards:items.map(([k,v])=>[k,plainLines(v)]),
  html:`<h2>Konular</h2><table>${rows}</table><h2>Özet (kendi cümlelerinle)</h2><p><br></p><h2>Kendini sına</h2><ul>${items.map(([k])=>`<li>“${esc(k)}” konusunu bakmadan anlat.</li>`).join('')}</ul><h2>Tekrar planı</h2><p><input type="checkbox">&nbsp;Yarın</p><p><input type="checkbox">&nbsp;1 hafta sonra</p><p><input type="checkbox">&nbsp;1 ay sonra</p>`});
 [1,7,30].forEach(d=>{const x=new Date();x.setDate(x.getDate()+d);S.tasks.push({id:uid(),title:'Tekrar: '+name,due:iso(x),status:'todo',tag:'çalışma'})});save();view.filter='nb';openPage(p.id);setMode('yazi');toast('Çalışma notu hazır. Tekrar günleri ajandaya eklendi.')}
const plainLines=h=>plain(h.replace(/<\/(p|li|h\d)>/g,'$&\n')).trim();
const noteItems=notes=>notes.map(n=>{const lines=n.text.split('\n').filter(l=>l.trim());return[title1(n),noteHtml({...n,text:lines.slice(1).join('\n')||lines[0]||''})]});
function pageItems(){const out=[];let cur=null;[...$('#editor').children].forEach(x=>{if(/^H[1-3]$/.test(x.tagName)){cur=[x.textContent,''];out.push(cur)}else if(x.textContent.trim()||x.querySelector('img,input')){if(!cur){cur=[page().title||'Giriş',''];out.push(cur)}cur[1]+=x.outerHTML}});return out}
function flashcards(cards){let i=0,back=false;const d=$('#dlg');const show_=()=>{d.textContent='';d.oncancel=null;d.append(el('b',{textContent:`Çalışma kartı ${i+1} / ${cards.length} · çevirmek için karta tıklayın`}),el('div',{className:'flash',textContent:cards[i][back?1:0],onclick:()=>{back=!back;show_()}}),btn('‹ Önceki',()=>{i=(i+cards.length-1)%cards.length;back=false;show_()}),' ',btn('Sonraki ›',()=>{i=(i+1)%cards.length;back=false;show_()}),' ',btn('Kapat',()=>d.close()))};show_();d.showModal()}
function renderCork(){const root=$('#cork');const sx=root.scrollLeft,sy=root.scrollTop;root.textContent='';
 const chosen=()=>{const c=S.stickies.filter(n=>picked.has(n.id));return (c.length?c:[...S.stickies]).sort((a,b)=>a.by-b.by||a.bx-b.bx)};
 const surf=el('div',{className:'surface'});
 root.append(el('div',{className:'tools'},btn('+ Not ekle',()=>{const x=newNote({hidden:true});renderCork();$(`.pin[data-id="${x.id}"] .ktext`)?.focus()}),
  btn('Resim ekle',async()=>{const img=await pickImage();if(img){newNote({hidden:true,img});renderCork()}}),btn('Derle',()=>compile(chosen()),'Seçili (yoksa tüm) notları tek sayfada topla'),btn('Çalışma notu yap',()=>studyNote(noteItems(chosen()),'Mantar pano')),
  btn('Çalışma kartları',()=>{const c=noteItems(chosen()).map(([k,v])=>[k,plainLines(v)]);c.length?flashcards(c):toast('Panoda not yok.')}),btn('Düzenle',()=>{S.stickies.forEach((n,i)=>{n.bx=40+(i%4)*330;n.by=60+Math.floor(i/4)*430;putNote(n)});renderCork()},'Notları sırala'),
  el('span',{className:'sp'}),el('span',{textContent:'Not seçmek için ✔ düğmesine basın'})),surf);
 S.stickies.forEach((n,k)=>{if(n.bx==null)Object.assign(n,freeSlot());
  const pin=el('div',{className:'pin'+(picked.has(n.id)?' sel':'')});pin.style.cssText=`left:${n.bx}px;top:${n.by}px;transform:rotate(${(k%3-1)*.7}deg)`;pin.dataset.id=n.id;
  let card;card=kartOlustur(n,webApi({say:t=>card.say(t),redraw:()=>renderCork(),
   add:()=>{const x=newNote({hidden:true});renderCork();$(`.pin[data-id="${x.id}"] .ktext`)?.focus()},
   remove:x=>{dropNote(x.id);picked.delete(x.id);renderCork();renderStickies()},
   select:x=>{picked.has(x.id)?picked.delete(x.id):picked.add(x.id);pin.classList.toggle('sel',picked.has(x.id));return picked.has(x.id)},
   pinned:x=>!x.hidden,pinTitle:x=>x.hidden?'Masaüstüne as':'Masaüstünden kaldır',pin:x=>{x.hidden=!x.hidden;putNote(x);renderStickies();card.say(x.hidden?'Masaüstünden kaldırıldı.':'Masaüstüne asıldı.')},
   drag:e=>{const t=e.currentTarget,dx=e.clientX-n.bx,dy=e.clientY-n.by;t.setPointerCapture(e.pointerId);t.onpointermove=m=>{n.bx=Math.max(20,m.clientX-dx);n.by=Math.max(30,m.clientY-dy);pin.style.left=n.bx+'px';pin.style.top=n.by+'px'};t.onpointerup=()=>{t.onpointermove=null;putNote(n)}}}));
  pin.append(card.el);surf.append(pin)});
 root.scrollLeft=sx;root.scrollTop=sy}

// ================= zihin haritası =================
const HUES=['#5468E7','#E8590C','#2F9E6E','#B23AA8','#C99700','#1C7ED6'];
let mapId=null,nodeSel=null;
function newMap(title){const m={id:uid(),title,nodes:[{id:uid(),parent:null,x:700,y:420,text:title,color:HUES[0]}]};S.maps.push(m);mapId=m.id;nodeSel=m.nodes[0].id;save();return m}
function curMap(){return S.maps.find(m=>m.id===mapId)||S.maps[0]||newMap('Ana fikir')}
function addNode(m,parent,text,img){const root=m.nodes[0],kids=m.nodes.filter(n=>n.parent===parent.id).length;let x,y,color=parent.color;
 if(parent===root){const a=-Math.PI/2+kids*Math.PI*2/6+(kids>=6?.5:0);x=root.x+Math.cos(a)*300;y=root.y+Math.sin(a)*(kids>=6?330:220);color=HUES[1+kids%5]}
 else{const side=parent.x<root.x?-1:1;x=parent.x+side*220;y=parent.y+(kids%2?1:-1)*Math.ceil(kids/2)*80}
 const n={id:uid(),parent:parent.id,x:Math.max(80,Math.min(2500,x)),y:Math.max(60,Math.min(1640,y)),text,color,img};m.nodes.push(n);nodeSel=n.id;return n}
const family=(m,id)=>[id,...m.nodes.filter(n=>n.parent===id).flatMap(n=>family(m,n.id))];
function renderMind(){const root=$('#mind'),m=curMap();mapId=m.id;const sx=root.scrollLeft,sy=root.scrollTop;root.textContent='';
 const sel=()=>m.nodes.find(n=>n.id===nodeSel)||m.nodes[0];const redo_=()=>{save();renderMind()};
 const edit=async n=>{const v=await ask('Kutunun yazısı',{value:n.text});if(v!==null){n.text=v;if(!n.parent)m.title=v||'Harita';redo_()}};
 const child=sibling=>{let p=sel();if(sibling&&p.parent)p=m.nodes.find(n=>n.id===p.parent);const n=addNode(m,p,'Yeni fikir');redo_();edit(n)};
 const remove=()=>{const n=sel();if(!n.parent){toast('Ana kutu silinemez.');return}const ids=new Set(family(m,n.id));m.nodes=m.nodes.filter(x=>!ids.has(x.id));nodeSel=n.parent;redo_()};
 const toNote=()=>{const walk=n=>'<ul>'+m.nodes.filter(c=>c.parent===n.id).map(c=>`<li>${esc(c.text)}${c.img?`<br><img src="${c.img}" alt="" style="width:240px">`:''}${walk(c)}</li>`).join('')+'</ul>';const p=addPage({nb:view.nb,title:m.title,tags:'#harita',html:`<h1>${esc(m.title)}</h1>`+walk(m.nodes[0])});view.filter='nb';openPage(p.id);setMode('yazi')};
 const study=()=>studyNote(m.nodes.filter(n=>m.nodes.some(c=>c.parent===n.id)).map(n=>[n.text,'<ul>'+m.nodes.filter(c=>c.parent===n.id).map(c=>`<li>${esc(c.text)}</li>`).join('')+'</ul>']),m.title);
 const select=el('select',{onchange:e=>{mapId=e.target.value;nodeSel=null;renderMind()}},...S.maps.map(x=>el('option',{value:x.id,textContent:x.title,selected:x.id===m.id})));
 root.tabIndex=0;
 root.append(el('div',{className:'tools'},select,btn('+ Yeni harita',async()=>{const v=await ask('Haritanın konusu');if(v){newMap(v);renderMind()}}),btn('Alt dal (Tab)',()=>child(false)),btn('Kardeş dal (Enter)',()=>child(true)),
  btn('Emoji ekle',e=>emojiPop(e.currentTarget,x=>{sel().text+=' '+x;redo_()})),btn('Resim ekle',async()=>{const i=await pickImage();if(i){sel().img=i;redo_()}}),btn('Resme çiz',async()=>{const n=sel();if(!n.img){toast('Seçili kutuda resim yok.');return}const r=await annotate(n.img);if(r){n.img=r;redo_()}}),
  btn('Renk',()=>{const n=sel(),c=HUES[(HUES.indexOf(n.color)+1)%HUES.length];family(m,n.id).forEach(id=>m.nodes.find(x=>x.id===id).color=c);redo_()}),btn('Dalı sil',remove),btn('Nota çevir',toNote),btn('Çalışma notu yap',study),
  btn('Haritayı sil',()=>{if(confirm('Bu harita silinsin mi?')){S.maps=S.maps.filter(x=>x!==m);mapId=null;save();renderMind()}})));
 const surf=el('div',{className:'surface'}),ns='http://www.w3.org/2000/svg',edges=document.createElementNS(ns,'svg');edges.setAttribute('class','edges');edges.setAttribute('width',2600);edges.setAttribute('height',1700);surf.append(edges);
 const hid=new Set();m.nodes.forEach(n=>{if(n.col)family(m,n.id).slice(1).forEach(i=>hid.add(i))});
 const lines=()=>{edges.textContent='';m.nodes.forEach(n=>{const p=m.nodes.find(x=>x.id===n.parent);if(!p||hid.has(n.id))return;const q=document.createElementNS(ns,'path'),mx=(p.x+n.x)/2;q.setAttribute('d',`M${p.x} ${p.y}C${mx} ${p.y},${mx} ${n.y},${n.x} ${n.y}`);q.setAttribute('stroke',n.color);q.setAttribute('stroke-width',p.parent?3:5);q.setAttribute('fill','none');edges.append(q)});
  (m.links||[]).forEach(l=>{const a=m.nodes.find(x=>x.id===l.a),b=m.nodes.find(x=>x.id===l.b);if(!a||!b||hid.has(a.id)||hid.has(b.id))return;const q=document.createElementNS(ns,'path'),mx=(a.x+b.x)/2,my=(a.y+b.y)/2-60;q.setAttribute('d',`M${a.x} ${a.y}Q${mx} ${my} ${b.x} ${b.y}`);q.setAttribute('stroke','#7a809a');q.setAttribute('stroke-width',2.5);q.setAttribute('stroke-dasharray','8 6');q.setAttribute('fill','none');q.style.pointerEvents='stroke';q.style.cursor='pointer';const tt=document.createElementNS(ns,'title');tt.textContent='Çapraz bağ'+(l.label?': '+l.label:'')+' — silmek için çift tıklayın';q.append(tt);q.ondblclick=()=>{if(confirm('Bu çapraz bağ silinsin mi?')){m.links=m.links.filter(x=>x!==l);redo_()}};edges.append(q);if(l.label){const t=document.createElementNS(ns,'text');t.setAttribute('x',mx);t.setAttribute('y',my/2+(a.y+b.y)/4+8);t.setAttribute('text-anchor','middle');t.setAttribute('fill','#7a809a');t.setAttribute('font-size','13');t.textContent=l.label;edges.append(t)}})};
 const els={};m.nodes.forEach(n=>{if(hid.has(n.id))return;const d=el('div',{className:'node'+(n.parent?'':' root')+(n.id===nodeSel?' sel':'')},...(n.img?[el('img',{src:n.img,alt:''})]:[]),...(n.url&&S.ui.look.prev!==false&&n.pimg?[el('img',{src:n.pimg,alt:'',className:'pv'})]:[]),n.text,...(n.url?[el('a',{className:'nurl',href:n.url,textContent:hostOf(n.url),title:n.url})]:[]));els[n.id]=d;d.style.cssText=`left:${n.x}px;top:${n.y}px;border-color:${n.color}`+(n.parent?'':`;background:${n.color}`);
  d.ondblclick=()=>edit(n);
  d.onpointerdown=e=>{nodeSel=n.id;Object.values(els).forEach(x=>x.classList.remove('sel'));d.classList.add('sel');root.focus({preventScroll:true});d.setPointerCapture(e.pointerId);let x=e.clientX,y=e.clientY,moved=false;const fam=family(m,n.id);
   d.onpointermove=v=>{const dx=v.clientX-x,dy=v.clientY-y;x=v.clientX;y=v.clientY;moved=true;fam.forEach(id=>{const q=m.nodes.find(z=>z.id===id);q.x+=dx;q.y+=dy;if(els[id])els[id].style.left=q.x+'px';if(els[id])els[id].style.top=q.y+'px'});lines()};
   d.onpointerup=()=>{d.onpointermove=null;if(moved){save();window.mapSnap&&mapSnap(m)}}};
  const kids=m.nodes.filter(c=>c.parent===n.id).length;if(kids){const cb=el('button',{className:'cbtn',title:n.col?'Dalları aç':'Dalları daralt',textContent:n.col?'+'+(family(m,n.id).length-1):'−',onpointerdown:e=>e.stopPropagation(),ondblclick:e=>e.stopPropagation(),onclick:e=>{e.stopPropagation();n.col=!n.col;redo_()}});d.append(cb)}
  if(n.note)d.append(el('small',{className:'nnote',textContent:n.note}));
  if(n.page&&byId(n.page))d.append(el('a',{className:'npg',textContent:'📄 '+titleOf(byId(n.page)),onpointerdown:e=>e.stopPropagation(),ondblclick:e=>e.stopPropagation(),onclick:e=>{e.stopPropagation();setMode('yazi');openPage(n.page)}}));
  surf.append(d)});
 lines();root.append(surf);
 root.onkeydown=e=>{if(e.target!==root)return;if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)){e.preventDefault();window.mapUndo&&mapUndo(m,e.key.toLowerCase()==='y'||e.shiftKey);return}if(e.key===' '){e.preventDefault();const n=sel();if(m.nodes.some(c=>c.parent===n.id)){n.col=!n.col;redo_()}}else if(e.key==='Tab'){e.preventDefault();child(false)}else if(e.key==='Enter'){e.preventDefault();child(true)}else if(e.key==='Delete')remove();else if(e.key==='F2')edit(sel())};
 root.scrollLeft=sx;root.scrollTop=sy;window.mapSnap&&mapSnap(m)}

// ================= ajanda =================
let day=new Date(),agView='gun';
const shift=n=>{if(agView==='ay'){const t=new Date(day.getFullYear(),day.getMonth()+n,1);t.setDate(Math.min(day.getDate(),new Date(t.getFullYear(),t.getMonth()+1,0).getDate()));day=t}else day=new Date(day.getFullYear(),day.getMonth(),day.getDate()+n*(agView==='hafta'?7:1));renderAgenda()};
async function editEvent(ev){const d=$('#dlg');d.textContent='';d.oncancel=null;
 const title=el('input',{value:ev.title||'',placeholder:'Randevu, ders, toplantı…'}),date=el('input',{type:'date',value:ev.date}),time=el('input',{type:'time',value:ev.time||''}),rem=el('input',{type:'checkbox',checked:ev.remind!==false,style:'width:auto'});
 d.append(el('b',{textContent:'Etkinlik'}),title,date,time,el('label',{},rem,' Saati gelince hatırlat'),el('p',{},btn('Kaydet',()=>{if(!title.value.trim()||!date.value)return;Object.assign(ev,{title:title.value.trim(),date:date.value,time:time.value,remind:rem.checked,told:false});if(!ev.id){ev.id=uid();S.events.push(ev)}save();d.close();renderAgenda()}),' ',btn('Sil',()=>{S.events=S.events.filter(x=>x!==ev);save();d.close();renderAgenda()}),' ',btn('Vazgeç',()=>d.close())));d.showModal();title.focus()}
const evChip=e=>el('span',{className:'ev',textContent:(e.time?e.time+' ':'')+e.title,onclick:x=>{x.stopPropagation();editEvent(e)}});
const eventsOn=k=>S.events.filter(e=>e.date===k).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
function monthGrid(){const y=day.getFullYear(),m=day.getMonth(),g=el('div',{className:'month'});
 ['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'].forEach(n=>g.append(el('b',{textContent:n})));
 const first=new Date(y,m,1-(new Date(y,m,1).getDay()+6)%7),weeks=Math.ceil(((new Date(y,m,1).getDay()+6)%7+new Date(y,m+1,0).getDate())/7);
 for(let i=0;i<weeks*7;i++){const d=new Date(first.getFullYear(),first.getMonth(),first.getDate()+i),k=iso(d);
  const items=[...eventsOn(k).map(evChip),...S.tasks.filter(t=>t.due===k).map(t=>el('div',{className:'chip',textContent:(t.status==='done'?'✅ ':'⬜ ')+t.title,onclick:e=>{e.stopPropagation();editTask(t)}}))];
  const cell=el('div',{className:'mday'+(d.getMonth()!==m?' out':'')+(k===iso(new Date())?' today':''),onclick:()=>{day=d;agView='gun';renderAgenda()},ondblclick:e=>e.stopPropagation()},el('div',{className:'num'},el('span',{textContent:d.getDate()}),...(S.days[k]&&plain(S.days[k]).trim()?[el('span',{textContent:'📝'})]:[])),...items.slice(0,3));
  if(items.length>3)cell.append(el('small',{textContent:'+'+(items.length-3)+' daha'}));
  cell.append(el('button',{className:'madd',textContent:'+',title:'Etkinlik ekle',onclick:e=>{e.stopPropagation();editEvent({date:k})}}));g.append(cell)}
 return g}
function renderAgenda(){const root=$('#agenda');root.textContent='';const k=iso(day);
 root.append(el('div',{className:'tools'},btn('‹',()=>shift(-1),'Önceki'),btn('Bugün',()=>{day=new Date();renderAgenda()}),btn('›',()=>shift(1),'Sonraki'),el('b',{style:'font-size:18px;margin:0 8px',textContent:day.toLocaleDateString('tr-TR',agView==='ay'?{month:'long',year:'numeric'}:{day:'numeric',month:'long',year:'numeric',weekday:'long'})}),
  el('input',{type:'date',value:k,onchange:e=>{if(e.target.value){day=new Date(e.target.value+'T12:00');renderAgenda()}}}),el('span',{className:'sp'}),...[['gun','Gün'],['hafta','Hafta'],['ay','Ay']].map(([k,n])=>{const x=btn(n,()=>{agView=k;renderAgenda()});x.classList.toggle('on',agView===k);x.dataset.ag=k;return x}),btn('+ Etkinlik',()=>editEvent({date:k})),btn('+ Görev',()=>editTask({status:'todo',due:k}))));
 if(agView==='ay'){root.append(monthGrid());return}
 if(agView==='hafta'){const w=el('div',{className:'week'}),mon=new Date(day.getFullYear(),day.getMonth(),day.getDate()-(day.getDay()+6)%7);
  for(let i=0;i<7;i++){const d=new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+i),key=iso(d);w.append(el('div',{className:key===iso(new Date())?'today':'',onclick:()=>{day=d;agView='gun';renderAgenda()}},el('b',{textContent:d.toLocaleDateString('tr-TR',{weekday:'short',day:'numeric'})}),...eventsOn(key).map(evChip),...S.tasks.filter(t=>t.due===key).map(t=>el('div',{className:'chip',textContent:(t.status==='done'?'✅ ':'⬜ ')+t.title}))))}root.append(w);return}
 const hours=el('div',{className:'box'},el('h3',{textContent:'🕘 Saat planı'})),evs=eventsOn(k);
 const all=evs.filter(e=>!e.time||+e.time.slice(0,2)<7);if(all.length)hours.append(el('div',{},...all.map(evChip)));
 for(let h=7;h<=23;h++){const hh=String(h).padStart(2,'0');hours.append(el('div',{className:'hour',onclick:()=>editEvent({date:k,time:hh+':00'})},el('b',{textContent:hh+':00'}),el('div',{},...evs.filter(e=>e.time&&e.time.startsWith(hh)).map(evChip))))}
 const tasks=el('div',{className:'box'},el('h3',{textContent:'✅ Günün işleri'}));
 S.tasks.filter(t=>t.due===k||(k===iso(new Date())&&t.due&&t.due<k&&t.status!=='done')).forEach(t=>tasks.append(el('div',{className:'row'+(t.status==='done'?' done':'')},el('input',{type:'checkbox',checked:t.status==='done',onchange:e=>{t.status=e.target.checked?'done':'todo';save();renderAgenda()}}),el('span',{textContent:t.title+(t.due<k?' (gecikti)':''),onclick:()=>editTask(t)}))));
 const quick=el('input',{placeholder:'Yeni iş yazıp Enter’a basın',style:'width:100%',onkeydown:e=>{if(e.key==='Enter'&&quick.value.trim()){S.tasks.push({id:uid(),title:quick.value.trim(),due:k,status:'todo'});save();renderAgenda();$('#agenda .box input[placeholder]').focus()}}});tasks.append(quick);
 const note=el('div',{className:'daynote',contentEditable:'true',spellcheck:true});note.innerHTML=clean(S.days[k]||'');
 const keep=()=>{note.querySelectorAll('input[type=checkbox]').forEach(c=>c.toggleAttribute('checked',c.checked));S.days[k]=note.innerHTML;save()};
 note.oninput=note.onchange=keep;note.onclick=e=>{if(e.target.tagName==='IMG')imageMenu(e.target,keep)};
 const journal=el('div',{className:'box'},el('h3',{textContent:'📝 Günün notu'}),el('p',{},btn('☐ Onay kutusu',()=>{note.focus();document.execCommand('insertHTML',false,'<input type="checkbox">&nbsp;');keep()}),' ',btn('Emoji',e=>{note.focus();emojiPop(e.currentTarget,x=>{note.focus();document.execCommand('insertText',false,x)})}),' ',btn('Resim ekle',async()=>{const i=await pickImage();if(i){note.insertAdjacentHTML('beforeend',`<p><img src="${i}" alt="" style="width:300px"></p><p><br></p>`);keep()}})),note);
 root.append(el('div',{className:'ag'},hours,el('div',{},tasks,journal)))}
const baseReminders=reminders;
function eventReminders(){if(!S)return;const now=new Date(),key=iso(now)+' '+now.toTimeString().slice(0,5);let hit=false;
 S.events.forEach(e=>{if(e.remind&&e.time&&!e.told&&e.date+' '+e.time<=key){e.told=true;hit=true;const m='Ajanda: '+e.time+' '+e.title;toast(m);post({type:'notify',text:m})}});if(hit)save()}
setInterval(eventReminders,20000);

// ================= tuvale resim =================
const imgCache=new Map();
const baseDraw=drawStroke;
drawStroke=function(s){if(s.tool!=='img')return baseDraw(s);let i=imgCache.get(s.src);
 if(!i){i=new Image();i.onload=()=>{if(view.mode==='tuval')paint()};i.src=s.src;imgCache.set(s.src,i)}
 if(i.complete&&i.naturalWidth)ctx.drawImage(i,s.pts[0][0],s.pts[0][1],s.pts[1][0]-s.pts[0][0],s.pts[1][1]-s.pts[0][1])};
async function placeImage(src){const p=page();if(!p||p.enc||p.deleted)return;const i=await loadImg(src),w=Math.min(600,i.width),x=$('#draw').scrollLeft+60,y=$('#draw').scrollTop+60;
 const s={tool:'img',src,color:'#000',w:1,pts:[[x,y],[x+w,y+Math.round(i.height*w/i.width)]]};p.strokes.push(s);imgCache.set(src,i);touch();setTool('select');paint()}
const imageAt=e=>{const [x,y]=pos(e);return[...page().strokes].reverse().find(s=>s.tool==='img'&&x>=s.pts[0][0]&&x<=s.pts[1][0]&&y>=s.pts[0][1]&&y<=s.pts[1][1])};
cv.addEventListener('dblclick',async e=>{const s=imageAt(e);if(!s)return;const r=await annotate(s.src);if(r){const w=s.pts[1][0]-s.pts[0][0],i=await loadImg(r);s.src=r;s.pts[1]=[s.pts[0][0]+w,s.pts[0][1]+Math.round(i.height*w/i.width)];touch();paint()}});
function resizeSelected(k){if(!selected){toast('Önce “Seç / Taşı” ile bir öğe seçin.');return}const [x,y]=selected.pts[0];selected.pts.forEach(p=>{p[0]=Math.round(x+(p[0]-x)*k);p[1]=Math.round(y+(p[1]-y)*k)});touch();paint();outline()}
$('#drawbar').append(btn('Resim ekle',async()=>{const i=await pickImage();if(i)placeImage(i)}),btn('Büyült',()=>resizeSelected(1.2)),btn('Küçült',()=>resizeSelected(1/1.2)));
// Panodan yapıştırılan resim: açık bölüme eklenir
document.addEventListener('paste',async e=>{const f=[...e.clipboardData?.files||[]].find(f=>f.type.startsWith('image/'));if(!f||$('#paint').open)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const src=await shrink(f);
 if(view.mode==='tuval')placeImage(src);else if(view.mode==='pano'){newNote({hidden:true,img:src});renderCork()}else if(view.mode==='harita'){const m=curMap();(m.nodes.find(n=>n.id===nodeSel)||m.nodes[0]).img=src;save();renderMind()}
 else if(e.target.closest?.('[contenteditable=true]')){document.execCommand('insertHTML',false,`<img src="${src}" alt="" style="width:360px">`)}},true);

// ================= bölümleri bağlama =================
$('#work').append(el('div',{id:'agenda',hidden:true}),el('div',{id:'cork',hidden:true}),el('div',{id:'mind',hidden:true}));
const MODES={ajanda:['#agenda',renderAgenda],pano:['#cork',renderCork],harita:['#mind',renderMind]};
[['ajanda','Ajanda'],['pano','Mantar pano'],['harita','Zihin haritası']].forEach(([k,n])=>{const b=el('button',{textContent:n,onclick:()=>setMode(k)});b.dataset.mode=k;k==='ajanda'?$('#modes').prepend(b):$('#modes .sp').before(b)});
$('#modes .sp').after(btn('Emoji',e=>emojiPop(e.currentTarget,insertText),'Emoji ekle'),' ');
const showPages=show;
show=function(){showPages();const m=view.mode,own=MODES[m];
 Object.entries(MODES).forEach(([k,[sel]])=>$(sel).hidden=k!==m);
 $('#stickies').hidden=m==='pano';
 document.body.classList.toggle('wide',!!own||m==='gorev');
 if(own){$('#pageBtns').hidden=true;own[1]()}
 const p=page();if(p&&!own&&m!=='gorev'){const box=$('#info');const it=(t,fn)=>box.append(el('div',{className:'item',textContent:t,onclick:fn}));
  if(!p.enc){box.append(el('h4',{textContent:'ÇALIŞMA'}));it('Çalışma notuna çevir',()=>{const was=view.mode;if(was==='tuval')setMode('yazi');studyNote(pageItems(),p.title||'Sayfa')});if(p.cards)it('Çalışma kartları',()=>flashcards(p.cards));
   it('Defteri derle',()=>{const l=S.pages.filter(q=>q.nb===p.nb&&!q.deleted&&!q.enc);const n=addPage({nb:p.nb,title:'Derleme – '+(S.notebooks.find(b=>b.id===p.nb)?.name||''),html:l.map(q=>`<h1>${esc(q.title||'Başlıksız')}</h1>`+q.html).join('')});openPage(n.id)})}}
 renderSide()};
openPage=function(id){view.page=id;redo=[];if(view.mode!=='yazi'&&view.mode!=='belge'&&view.mode!=='tuval')view.mode='yazi';show()};
const basePick=pick;pick=function(f,nb){if(MODES[view.mode])view.mode='yazi';basePick(f,nb)};
const baseSide=renderSide;renderSide=function(){baseSide();const s=$('#side'),add=(n,m)=>s.prepend(el('div',{className:'item'+(view.mode===m?' on':''),textContent:n,onclick:()=>setMode(m)}));add('Zihin haritası','harita');add('Mantar pano','pano');add('Ajandam','ajanda')};
const baseNewPage=newPage;newPage=function(){if(MODES[view.mode])view.mode='yazi';baseNewPage()};
const baseStart=start;
start=function(){S.events=S.events||[];S.days=S.days||{};S.maps=S.maps||[];baseStart();view.mode='ajanda';day=new Date();show()};
if(host){
 let sent='';
 const tell=()=>{if(!S)return;const t=targets(),j=JSON.stringify(t);if(j!==sent){sent=j;post({type:'targets',...t})}};
 setInterval(tell,1500);
 host.addEventListener('message',e=>{const d=e.data;if(!d||!S)return;
  if(d.type==='stickies'){S.stickies=d.list;tell();const typing=$('#cork').contains(document.activeElement);if(view.mode==='pano'&&!typing&&!$('#paint').open)renderCork();save()}
  if(d.type==='send'){const msg=sendTo(d.note,d.key);write();post({type:'done',id:d.note.id,text:msg});sent='';tell()}
  if(d.type==='editImage'){const n=noteById(d.id);if(n?.img)annotate(n.img).then(r=>{if(r){const x=noteById(d.id);if(x){x.img=r;putNote(x)}}})}});
}

document.head.append(el('style',{textContent:`.node .cbtn{position:absolute;right:-10px;top:50%;transform:translateY(-50%);min-width:22px;height:22px;border-radius:11px;border:2px solid var(--line);background:var(--paper);color:var(--ink);font-size:11px;padding:0 4px;line-height:1}.node .nnote{display:block;font-size:11px;color:var(--muted);margin-top:4px;white-space:pre-wrap}.node .npg{display:block;font-size:11px;margin-top:4px;color:var(--blue);cursor:pointer}`}));
