window.pidTag=(id,e)=>(e.dataset.pid=id,e);
'use strict';
// ================= 1.5: yeni arayüz ve özellikler (mevcut bölümlerin üzerine katman) =================
document.head.append(el('style',{textContent:`
#center{flex:1;min-width:0;display:flex;flex-direction:column}
#row{flex:1;min-height:0;display:flex}
#center>#modes{flex:none}
#side{width:208px}#list{width:262px}#info{width:246px}
#menubar{display:flex;gap:2px;margin-right:10px}
header #menubar button{background:transparent;padding:6px 10px}header #menubar button:hover{background:#ffffff24}
header .inmenu{display:none!important}
header b{margin-right:4px}header #search{max-width:340px;min-width:140px}
.menu{position:fixed;z-index:70;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:12px;box-shadow:0 16px 40px #0004;padding:6px;min-width:230px;max-height:80vh;overflow:auto}
.menu div{display:flex;gap:10px;align-items:center;padding:7px 11px;border-radius:8px;cursor:pointer;white-space:nowrap}
.menu div:hover{background:var(--sel)}.menu hr{border:0;border-top:1px solid var(--line);margin:4px 6px}
#side .new{width:100%;background:linear-gradient(135deg,#5468E7,#7A5AF0);color:#fff;border:0;padding:10px;font-weight:700}
.nav{display:flex;align-items:center;gap:10px;padding:6px 10px;border-radius:9px;cursor:pointer}
.nav:hover{background:var(--sel)}.nav.on{background:var(--sel);color:var(--blue);font-weight:600}
.nav span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nav small{color:var(--muted)}
.nav i{width:10px;height:10px;border-radius:3px;flex:none}
.lhead{display:flex;gap:4px;align-items:center;justify-content:space-between;margin:8px 0 0}
.lhead button{padding:3px 8px;font-size:12px}
#list .card{display:flex;gap:10px;align-items:flex-start}
#list .thumb{width:52px;height:52px;border-radius:9px;object-fit:cover;flex:none;display:grid;place-items:center;font-weight:700;font-size:19px;color:#1c2440aa}
#list .card>div{flex:1;min-width:0}#list .card b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#list .card p{margin:2px 0 0;color:var(--muted);font-size:12.5px;line-height:1.35;max-height:34px;overflow:hidden}
#list.kart .cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}#list.kart .card{flex-direction:column;margin:0;padding:8px}#list.kart .thumb{width:100%;height:70px}#list.kart .card>div{width:100%}#list.kart .card p{display:none}
.mini{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center;font-size:12px;margin-top:6px}
.mini span{color:var(--muted)}.mini button{padding:3px 0;border:0;background:transparent;box-shadow:none;border-radius:8px}
.mini button.has{font-weight:700;text-decoration:underline}.mini button.td{background:var(--blue);color:#fff}.mini button.sel{outline:2px solid var(--blue)}
#tabs{display:flex;gap:3px;padding:6px 10px 0;background:var(--bg);overflow:auto;flex:none}
#tabs div{display:flex;gap:6px;align-items:center;padding:6px 12px;border-radius:10px 10px 0 0;cursor:pointer;max-width:190px;white-space:nowrap;color:var(--muted)}
#tabs div span{overflow:hidden;text-overflow:ellipsis}#tabs div.on{background:var(--paper);color:var(--ink);font-weight:600}
#tabs div i{font-style:normal;opacity:.6}
#links{margin-top:22px;border-top:1px solid var(--line);padding-top:10px;font-size:13.5px}
#links p{margin:6px 0}#links a{color:var(--blue);cursor:pointer;margin-right:10px;text-decoration:underline}
#links button{padding:3px 10px;font-size:12.5px;margin-right:6px}
#editor a.wiki::before{content:'[['}#editor a.wiki::after,#split a.wiki::after{content:']]'}#split a.wiki::before{content:'[['}
#rail{width:52px;flex:none;border-left:1px solid var(--line);background:var(--paper);display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 0;overflow:auto}
#rail button{width:38px;height:38px;padding:0;border:0;box-shadow:none}
.pcard{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin-bottom:10px;font-size:13px}
.pcard.y{background:#FFE680;border-color:#f0d455;color:#2A2F45}.pcard.g{background:#D8F3DF;border-color:#b9e3c4;color:#1d3a2a}
.pcard label{display:flex;gap:7px;align-items:center;padding:2px 0}
#dock{flex:none;height:196px;display:flex;gap:10px;padding:10px;border-top:1px solid var(--line);background:var(--bg)}
#dock>div{flex:1;min-width:0;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:9px 11px;overflow:auto}
#dock h5{margin:0 0 6px;font-size:13px;display:flex;justify-content:space-between;align-items:center}
#dock h5 a{color:var(--blue);cursor:pointer;font-weight:500}
.dcols{display:flex;gap:6px}.dcols>div{flex:1;min-width:0;background:var(--sel);border-radius:9px;padding:6px;font-size:12px}
.dcols p{margin:5px 0 0;background:var(--paper);border-radius:6px;padding:3px 7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
#dock canvas{width:100%;height:132px;cursor:pointer;border-radius:8px;background:#fff}
.files{display:flex;gap:8px;flex-wrap:wrap}
.file{position:relative;width:84px;height:92px;border-radius:11px;background:var(--sel);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;font-size:11px;padding:5px;text-align:center;overflow:hidden}
.file b{font-size:14px}.file span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.file i{position:absolute;right:5px;top:2px;font-style:normal;font-size:15px}
#dock .drop.over{outline:2px dashed var(--blue)}
#split{flex:1;min-width:0;border-left:3px solid var(--line);display:flex;flex-direction:column}
#split .bar select{flex:1;min-width:0}
#split .pane{flex:1;overflow:auto;padding:16px 20px;background:var(--paper);outline:none;line-height:1.6}
#split .pane img{max-width:100%}#split .pane a.link{color:var(--blue);text-decoration:underline;cursor:pointer}
blockquote{border-left:4px solid #FFD466;margin:8px 0;padding:2px 12px;background:var(--sel)}
#graph{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden}
#graph .view{flex:1;position:relative;overflow:hidden;cursor:grab;background-image:radial-gradient(var(--line) 1.3px,transparent 1.5px);background-size:24px 24px}
#graph .surf{position:absolute;left:0;top:0;transform-origin:0 0}
#graph svg.edges{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
.gnode{position:absolute;width:196px;transform:translate(-50%,-50%);background:var(--paper);border:2px solid var(--line);border-radius:14px;padding:10px 12px;cursor:move;box-shadow:0 8px 20px #1c244022;user-select:none}
.gnode small{display:block;color:var(--muted)}.gnode.cur{border-color:var(--blue)}.gnode.sel{outline:4px solid #FFB545}
.alltask{display:flex;gap:10px;align-items:center;background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:8px 12px;margin-top:6px;max-width:820px}
.alltask span{flex:1;overflow-wrap:anywhere}.alltask small{color:var(--muted);cursor:pointer}.alltask.done span{text-decoration:line-through;color:var(--muted)}
#wiki{position:fixed;z-index:55;background:var(--paper);border:1px solid var(--line);border-radius:10px;box-shadow:0 10px 30px #0004;padding:5px;min-width:220px;max-width:340px}
#wiki div{padding:6px 10px;border-radius:7px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#wiki div:first-child,#wiki div:hover{background:var(--sel)}
body.wide #rail,body.wide #dock,body.wide #tabs,body.wide #split{display:none!important}
body.focus #rail,body.focus #dock,body.focus #tabs{display:none!important}
body.off-list #list{display:none}body.off-right #info{display:none}body.off-rail #rail{display:none}body.off-dock #dock{display:none}
body.splitting #info{display:none}body.splitting #list{width:210px}#work{min-width:360px}header button{white-space:nowrap}#modes{flex-wrap:wrap}
@media(max-width:1250px){#info{display:none}#menubar button{padding:6px 6px}#side{width:176px}#list{width:224px}header #search{min-width:90px}}
@media(max-height:700px){#dock{height:160px}#dock canvas{height:100px}}
@media print{#tabs,#rail,#dock,#split,#links,#menubar{display:none!important}#center,#row{display:block}}
`}));

// ---------- yerleşim ----------
const center=el('div',{id:'center'}),row=el('div',{id:'row'});
$('main').insertBefore(center,$('#list'));
center.append($('#modes'),row,el('div',{id:'dock',hidden:true}));
row.append($('#list'),$('#work'),el('section',{id:'split',hidden:true}),$('#info'),el('nav',{id:'rail',hidden:true}));
$('#work').prepend(el('div',{id:'tabs',hidden:true}));
$('#sheet').append(el('div',{id:'links',contentEditable:'false'}));
$('#work').append(el('div',{id:'graph',hidden:true}));
document.body.append(el('div',{id:'wiki',hidden:true}));
MODES.baglanti=['#graph',()=>renderGraph()];
{const b=el('button',{textContent:'Bağlantı haritası',onclick:()=>setMode('baglanti')});b.dataset.mode='baglanti';$('#modes .sp').before(b)}

// ---------- yardımcılar ----------
const tagList=p=>String(p.tags||'').split(/[\s,]+/).map(t=>t.replace(/^#/,'')).filter(Boolean);
const alive=()=>S.pages.filter(p=>!p.deleted);
const active=()=>S.pages.filter(p=>!p.deleted&&!p.archived);
const byId=id=>S.pages.find(p=>p.id===id&&!p.deleted);
const titleOf=p=>p.title||'Başlıksız';
const _tc=new Map();
const textOf=p=>{if(p.enc)return'';const h=String(p.html),c=_tc.get(p.id);if(c&&c.u===p.updated&&c.n===h.length)return c.t;const t=plain(h.replace(/<img[^>]*>/g,' ').replace(/<\/(p|div|li|h\d|td)>|<br>/g,'$& '));_tc.set(p.id,{u:p.updated,n:h.length,t});return t};
const writable=p=>p&&!p.deleted&&!p.enc;
const linksOf=p=>[...String(p.html).matchAll(/data-page="([^"]+)"/g)].map(m=>m[1]);
const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return`hsl(${h} 65% 82%)`};
const typing=()=>document.activeElement?.isContentEditable||/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName);
function parseHtml(h){return new DOMParser().parseFromString(clean(h),'text/html').body}
function setHtml(p,html){p.html=html;p.updated=Date.now();save();if(p.id===view.page&&!opened){$('#editor').innerHTML=clean(p.html)}if(p.id===splitId)renderSplit()}
function normalize(){S.ui=Object.assign({tabs:[],list:'liste',off:{}},S.ui);S.templates=S.templates||[];S.edges=S.edges||[];S.graph=S.graph||{};S.seen=S.seen||{};S.told=S.told||{};
 S.pages.forEach(p=>{p.created=p.created||p.updated||Date.now()})}

// ---------- tarih: @20 Aralık, @20.12.2026, @yarın ----------
const AY=['ocak','şubat','mart','nisan','mayıs','haziran','temmuz','ağustos','eylül','ekim','kasım','aralık'];
const GUN=['pazar','pazartesi','salı','çarşamba','perşembe','cuma','cumartesi'];
const dayKey=d=>d.toLocaleDateString('sv-SE');
function relDate(w){const d=new Date();w=low(w);if(w==='yarın')d.setDate(d.getDate()+1);else if(w==='haftaya')d.setDate(d.getDate()+7);else if(w!=='bugün'){const k=GUN.indexOf(w);d.setDate(d.getDate()+((k-d.getDay()+7)%7||7))}return d}
const REL='(bugün|yarın|haftaya|pazartesi|pazar|salı|çarşamba|perşembe|cumartesi|cuma)';
const dateText=d=>'@'+d.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
const fixDates=s=>s.replace(new RegExp('@'+REL+'(?![\\p{L}\\d])','giu'),(m,w)=>dateText(relDate(w)));
function findDate(s){const m=String(s).match(/@(\d{1,2})(?:\s+(\p{L}+)|[.\/](\d{1,2}))(?:(?:\s+|[.\/])(\d{4}))?(?:\s+(\d{1,2})[:](\d{2}))?/u);if(!m)return null;
 const mon=m[2]?AY.indexOf(low(m[2])):+m[3]-1,dd=+m[1];if(mon<0||mon>11||dd<1||dd>31)return null;
 let y=+m[4]||new Date().getFullYear();if(!m[4]&&new Date(y,mon,dd)<new Date(Date.now()-180*864e5))y++;
 return{date:dayKey(new Date(y,mon,dd)),time:m[5]?String(m[5]).padStart(2,'0')+':'+m[6]:''}}

// ---------- tek görev listesi ----------
function collect(){const out=[];
 alive().forEach(p=>{if(p.enc||p.archived||!/type="checkbox"|@/.test(p.html))return;const body=parseHtml(p.html);
  const boxes=[...body.querySelectorAll('input[type=checkbox]')],used=new Set();
  boxes.forEach((c,i)=>{const line=c.closest('p,li,td,div,h1,h2,h3')||c.parentElement;used.add(line);
   let text='';for(let n=c.nextSibling;n&&!(n.nodeName==='INPUT'||n.nodeName==='BR');n=n.nextSibling)text+=n.textContent;text=text.trim();
   if(text)out.push({kind:'page',id:p.id,i,text,done:c.hasAttribute('checked'),src:titleOf(p),...findDate(line.textContent)})});
  body.querySelectorAll('p,li,td,h1,h2,h3').forEach(x=>{if(used.has(x)||x.querySelector('p,li,input'))return;const d=findDate(x.textContent);if(d)out.push({kind:'date',id:p.id,text:x.textContent.trim(),done:false,src:titleOf(p),...d})})});
 S.stickies.forEach(n=>n.text.split('\n').forEach((l,i)=>{if(/^[☐☑]/.test(l)&&l.slice(1).trim())out.push({kind:'sticky',id:n.id,i,text:l.slice(1).trim(),done:l[0]==='☑',src:'yapışkan not',...findDate(l)})}));
 S.tasks.forEach(t=>out.push({kind:'task',id:t.id,text:t.title,done:t.status==='done',src:'görevler',date:t.due||undefined,time:t.time||''}));
 return out}
function toggleItem(it){
 if(it.kind==='task'){const t=S.tasks.find(t=>t.id===it.id);if(t){t.status=it.done?'todo':'done';save()}}
 else if(it.kind==='sticky'){const n=noteById(it.id);if(n){n.text=toggleLine(n.text,it.i);putNote(n);renderStickies()}}
 else if(it.kind==='page'){const p=byId(it.id);if(p){const body=parseHtml(p.html);body.querySelectorAll('input[type=checkbox]')[it.i]?.toggleAttribute('checked');setHtml(p,body.innerHTML)}}}
function openItem(it){if(it.kind==='task'){editTask(S.tasks.find(t=>t.id===it.id))}else if(it.kind==='sticky')setMode('pano');else openPage(it.id)}
let allTasks=false;
const baseBoard=renderBoard;
renderBoard=function(){
 if(!allTasks){baseBoard();const bar=$('#board>div');if(bar)bar.append(' ',btn('Tümü (notlardan)',()=>{allTasks=true;renderBoard()},'Notlardaki kutular, @tarihler ve görevler'));return}
 const b=$('#board');b.textContent='';b.append(el('div',{},btn('‹ Panoya dön',()=>{allTasks=false;renderBoard()})));
 const list=collect().sort((a,c)=>a.done-c.done||(a.date||'9999').localeCompare(c.date||'9999'));
 if(!list.length)b.append(el('p',{textContent:'Henüz görev yok. Notta [] yazıp boşluk bırakın ya da @20 Aralık ekleyin.'}));
 list.forEach(it=>{const box=el('input',{type:'checkbox',checked:it.done,disabled:it.kind==='date',onchange:()=>{toggleItem(it);renderBoard()}});
  b.append(el('div',{className:'alltask'+(it.done?' done':'')},box,el('span',{textContent:it.text}),el('small',{textContent:(it.date?new Date(it.date+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'})+(it.time?' '+it.time:'')+' · ':'')+it.src,onclick:()=>openItem(it)})))})};

// ---------- zamanı gelen notu ekrana getirme ----------
function noteReminders(){if(!S||!S.seen)return;const now=Date.now();let changed=false;
 const items=collect().filter(it=>it.date&&!it.done&&(it.kind==='page'||it.kind==='date'||it.kind==='sticky'));
 alive().forEach(p=>{if(p.remind)items.push({id:p.id,kind:'page',text:titleOf(p),date:p.remind.date,time:p.remind.time})});
 items.forEach(it=>{const at=new Date(it.date+'T'+(it.time||'09:00')).getTime(),key=it.id+'|'+it.date+'|'+(it.time||'')+'|'+it.text;
  if(!S.seen[key]){S.seen[key]=now;changed=true}
  if(S.told[key]||at>now||at<S.seen[key]-60000)return;
  S.told[key]=1;changed=true;const m='Hatırlatma: '+it.text;toast(m);post({type:'notify',text:m});
  if(it.kind!=='sticky'&&byId(it.id)){post({type:'showPage'});if(!typing()&&!$('#dlg').open&&!$('#paint').open)openPage(it.id)}});
 if(changed)save()}
setInterval(noteReminders,20000);
async function remindPage(){const p=page();if(!p){toast('Önce bir not açın.');return}
 const d=$('#dlg');d.textContent='';d.oncancel=null;const date=el('input',{type:'date',value:p.remind?.date||dayKey(relDate('yarın'))}),time=el('input',{type:'time',value:p.remind?.time||'09:00'});
 d.append(el('b',{textContent:'Bu notu hatırlat'}),date,time,el('p',{},btn('Kaydet',()=>{if(!date.value)return;p.remind={date:date.value,time:time.value};save();d.close();noteReminders();show()}),' ',btn('Kaldır',()=>{delete p.remind;save();d.close();show()}),' ',btn('Vazgeç',()=>d.close())));d.showModal()}

// ---------- [[not adı]] bağlantıları ----------
const wiki=$('#wiki');let wikiAt=null;
function caretText(){const s=getSelection();if(!s.rangeCount||!s.isCollapsed)return null;const n=s.anchorNode;if(!n||n.nodeType!==3)return null;return{node:n,end:s.anchorOffset,before:n.data.slice(0,s.anchorOffset)}}
function replaceBefore(c,start,...nodes){const r=document.createRange();r.setStart(c.node,start);r.setEnd(c.node,c.end);r.deleteContents();const last=nodes[nodes.length-1];nodes.slice().reverse().forEach(n=>r.insertNode(n));const s=getSelection(),a=document.createRange();
 if(last.nodeType===3)a.setStart(last,last.length);else a.setStartAfter(last);a.collapse(true);s.removeAllRanges();s.addRange(a)}
function linkPage(title){const t=title.trim();let p=alive().find(x=>low(x.title)===low(t)&&x.id!==view.page);
 if(!p){const cur=page();p=addPage({nb:cur?.nb||view.nb,title:t,updated:Date.now()-1000,src:cur?.id})}return p}
function insertWiki(c,start,p){const a=el('a',{className:'link wiki',textContent:titleOf(p),contentEditable:'false'});a.dataset.page=p.id;replaceBefore(c,start,a,document.createTextNode('\u00a0'));wiki.hidden=true;syncEditor();renderLinks()}
function typed(e){const c=caretText();if(!c)return;
 let m=c.before.match(/\[\[([^\[\]]{1,60})\]\]$/);if(m){insertWiki(c,c.end-m[0].length,linkPage(m[1]));return}
 m=c.before.match(/\[\[([^\[\]]{0,60})$/);
 if(m){const q=low(m[1]),start=c.end-m[0].length,list=active().filter(p=>p.id!==view.page&&low(titleOf(p)).includes(q)).slice(0,7);
  wiki.textContent='';const add=(label,fn)=>wiki.append(el('div',{textContent:label,onmousedown:ev=>{ev.preventDefault();fn()}}));
  list.forEach(p=>add(titleOf(p),()=>insertWiki(c,start,p)));if(m[1].trim())add('+ Yeni not: '+m[1].trim(),()=>insertWiki(c,start,linkPage(m[1])));
  const box=getSelection().getRangeAt(0).getBoundingClientRect();wiki.style.left=Math.min(box.left,innerWidth-350)+'px';wiki.style.top=Math.min(box.bottom+6,innerHeight-280)+'px';wiki.hidden=!wiki.childElementCount;return}
 wiki.hidden=true;
 if(e.data===' '||e.data==='\u00a0'){
  if(m=c.before.match(/(^|\s)\[\]\s$/)){const box=el('input',{type:'checkbox'});replaceBefore(c,c.end-3,box,document.createTextNode('\u00a0'));syncEditor();return}
  if(m=c.before.match(new RegExp('@'+REL+'\\s$','iu'))){const t=document.createTextNode(dateText(relDate(m[1]))+'\u00a0');replaceBefore(c,c.end-m[0].length,t);syncEditor()}}}
$('#editor').addEventListener('input',e=>{if(!page()?.enc)typed(e)});
$('#editor').addEventListener('keydown',e=>{if(wiki.hidden)return;if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();wiki.firstChild.onmousedown(e)}else if(e.key==='Escape')wiki.hidden=true},true);
document.addEventListener('mousedown',e=>{if(!wiki.contains(e.target))wiki.hidden=true});
$('#title').addEventListener('change',()=>{const p=page();if(!p)return;alive().forEach(q=>{if(q.enc||!q.html.includes(`data-page="${p.id}"`))return;const body=parseHtml(q.html);body.querySelectorAll(`a[data-page="${p.id}"]`).forEach(a=>a.textContent=titleOf(p));q.html=body.innerHTML});save();renderTabs()});

// ---------- benzer notlar ve etiket önerisi (kelime eşleşmesi) ----------
const STOP=new Set('için olan olarak gibi daha çok veya ile bir bu şu ve ama ancak sonra önce kadar değil hem her bazı tüm göre yeni'.split(' '));
const words=p=>new Set((low(titleOf(p)+' '+tagList(p).join(' ')+' '+textOf(p)).match(/\p{L}{4,}/gu)||[]).filter(w=>!STOP.has(w)).map(w=>w.slice(0,6)));
function similar(p){const a=words(p);if(!a.size)return[];return active().filter(q=>q.id!==p.id&&!q.enc).map(q=>{const b=words(q);let n=0;a.forEach(w=>b.has(w)&&n++);return{p:q,n,s:n/Math.sqrt(a.size*(b.size||1))}}).filter(x=>x.n>=2&&x.s>.08).sort((x,y)=>y.s-x.s).slice(0,3).map(x=>x.p)}
function suggestTags(p){const have=new Set(tagList(p).map(low)),out=[];similar(p).forEach(q=>tagList(q).forEach(t=>out.push(t)));
 const text=low(titleOf(p)+' '+textOf(p));active().forEach(q=>tagList(q).forEach(t=>{if(t.length>2&&text.includes(low(t)))out.push(t)}));
 return[...new Set(out)].filter(t=>!have.has(low(t))).slice(0,4)}
function renderLinks(){const box=$('#links'),p=page();box.textContent='';box.hidden=!writable(p);if(box.hidden)return;
 const a=q=>el('a',{textContent:titleOf(q),onclick:()=>openPage(q.id)}),line=(label,...kids)=>box.append(el('p',{},el('b',{textContent:label+' '}),...kids));
 const back=alive().filter(q=>q.id!==p.id&&linksOf(q).includes(p.id));line(`Bu nota bağlananlar (${back.length}):`,...(back.length?back.map(a):['henüz yok. Başka bir notta [[ yazın.']));
 const out=[...new Set(linksOf(p))].map(byId).filter(Boolean);if(out.length)line('Bu nottan bağlananlar:',...out.map(a));
 if(p.src&&byId(p.src))line('Kaynak:',a(byId(p.src)));
 if(p.remind)line('Hatırlatma:',new Date(p.remind.date+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'})+' '+p.remind.time);
 const sim=similar(p);if(sim.length)line('Benzer notlar:',...sim.map(a));
 const tags=suggestTags(p);if(tags.length)line('Önerilen etiket:',...tags.map(t=>btn('+ #'+t,()=>{p.tags=(p.tags+' #'+t).trim();$('#tags').value=p.tags;touch();renderLinks();renderSide()})))}

// ---------- sol menü ----------
const today_=p=>dayKey(new Date(p.updated))===dayKey(new Date())||(!p.enc&&p.html.includes('@')&&collect().some(i=>i.id===p.id&&i.date===dayKey(new Date())));
const hasRem=p=>!!p.remind||(!p.enc&&p.html.includes('@')&&!!findDate(textOf(p)));
const FILTERS={all:()=>true,quick:p=>tagList(p).includes('hızlı'),today:today_,reminders:hasRem,time:()=>true};
const prevPages=visiblePages;
visiblePages=function(){const f=view.filter;let l=prevPages();
 if(view.q)return l;
 if(f==='trash')return l;
 if(f==='archive')return S.pages.filter(p=>!p.deleted&&p.archived).sort((a,b)=>b.updated-a.updated);
 l=l.filter(p=>!p.archived);
 if(FILTERS[f])l=l.filter(FILTERS[f]);
 else if(f.startsWith('tag:'))l=l.filter(p=>tagList(p).includes(f.slice(4)));
 else if(f.startsWith('day:'))l=l.filter(p=>dayKey(new Date(p.updated))===f.slice(4)||dayKey(new Date(p.created))===f.slice(4));
 if(f==='time')l=[...l].sort((a,b)=>b.created-a.created);
 return l};
function quickNote(){const p=addPage({nb:view.nb,title:'',tags:'#hızlı'});view.filter='quick';view.mode='yazi';openPage(p.id);$('#editor').focus()}
renderSide=function(){const s=$('#side');s.textContent='';const all=active();
 s.append(el('button',{className:'new',textContent:'+ Yeni not   Ctrl+N',onclick:newPage}));
 const nav=(label,color,on,fn,count,parent=s)=>{const d=el('div',{className:'nav'+(on?' on':''),onclick:fn},el('i',{style:'background:'+color}),el('span',{textContent:label}),el('small',{textContent:count||''}));parent.append(d);return d};
 const writing=view.mode==='yazi'||view.mode==='belge'||view.mode==='tuval';
 const f=(label,color,key,count)=>nav(label,color,writing&&view.filter===key,()=>{if(MODES[view.mode]||view.mode==='gorev')view.mode='yazi';pick(key)},count);
 s.append(el('div',{style:'height:8px'}));
 f('Tüm notlar','#5468E7','all',all.length);f('#hızlı etiketli','#E8A100','quick',all.filter(FILTERS.quick).length);
 f('Bugünün işleri','#2B8A3E','today');
 nav('Takvim','#2F5BD0',view.mode==='ajanda',()=>{agView='ay';setMode('ajanda')});
 f('Hatırlatmalar','#C92A2A','reminders',all.filter(hasRem).length);f('Zaman çizgisi','#7048E8','time');
 f('Favoriler','#F2C94C','fav',all.filter(p=>p.fav).length);f('Arşiv','#6B7391','archive',alive().filter(p=>p.archived).length);f('Çöp kutusu','#6B7391','trash',S.pages.filter(p=>p.deleted).length);
 s.append(el('h4',{textContent:'DEFTERLER'}));
 S.notebooks.forEach(n=>{const d=nav(n.name,n.color,writing&&view.filter==='nb'&&view.nb===n.id,()=>{if(MODES[view.mode]||view.mode==='gorev')view.mode='yazi';pick('nb',n.id)},all.filter(p=>p.nb===n.id).length);d.title='Adını değiştirmek için çift tıklayın';d.ondblclick=async()=>{const v=await ask('Defterin adı',{value:n.name});if(v&&v.trim()){n.name=v.trim();save();renderSide()}}});
 nav('+ Yeni defter','transparent',false,newNotebook);
 const tags={};all.forEach(p=>tagList(p).forEach(t=>tags[t]=(tags[t]||0)+1));
 if(Object.keys(tags).length){s.append(el('h4',{textContent:'ETİKETLER'}));Object.entries(tags).sort((a,b)=>b[1]-a[1]).slice(0,14).forEach(([t,n])=>f('#'+t,hue(t),'tag:'+t,n))}};
async function newNotebook(){const v=await ask('Yeni defterin adı');if(!v||!v.trim())return;const n={id:uid(),name:v.trim(),color:COLORS[S.notebooks.length%4]};S.notebooks.push(n);save();view.mode='yazi';pick('nb',n.id)}

// ---------- not listesi: liste, kart, takvim ----------
let listMonth=new Date();
function card(p){const src=!p.enc&&coverOf(p);
 const thumb=src?el('img',{className:'thumb',src,alt:''}):el('div',{className:'thumb',style:'background:'+hue(p.nb+titleOf(p)),textContent:p.enc?'🔒':titleOf(p)[0].toLocaleUpperCase('tr')});
 const d=new Date(view.filter==='time'?p.created:p.updated),same=dayKey(d)===dayKey(new Date());
 return window.pidTag(p.id,el('div',{className:'card'+(p.id===view.page?' on':''),onclick:()=>openPage(p.id)},thumb,el('div',{},el('b',{textContent:(p.fav?'★ ':'')+titleOf(p)}),el('p',{textContent:textOf(p).trim().slice(0,90)}),el('small',{textContent:same?d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString('tr-TR',{day:'numeric',month:'long'})}))))}
function miniCal(month,onDay,marks,selected){const y=month.getFullYear(),m=month.getMonth(),g=el('div',{className:'mini'});
 ['Pt','Sa','Ça','Pe','Cu','Ct','Pz'].forEach(n=>g.append(el('span',{textContent:n})));
 for(let i=(new Date(y,m,1).getDay()+6)%7;i>0;i--)g.append(el('span'));
 for(let d=1;d<=new Date(y,m+1,0).getDate();d++){const k=dayKey(new Date(y,m,d));g.append(el('button',{textContent:d,className:[marks.has(k)?'has':'',k===dayKey(new Date())?'td':'',k===selected?'sel':''].join(' '),onclick:()=>onDay(k)}))}
 return g}
const monthName=d=>d.toLocaleDateString('tr-TR',{month:'long',year:'numeric'});
renderList=function(){const l=$('#list');l.textContent='';const mode=S.ui.list;l.className=mode;
 l.append(el('button',{textContent:'+ Yeni sayfa',style:'width:100%',title:'Ctrl + N',onclick:newPage}));
 let ps=visiblePages();
 const head=el('div',{className:'lhead'},el('b',{textContent:ps.length+' not'}),el('span',{},...[['liste','Liste'],['kart','Kart'],['takvim','Takvim']].map(([k,n])=>{const x=btn(n,()=>{S.ui.list=k;if(k!=='takvim'&&view.filter.startsWith('day:'))view.filter='all';save();renderList()});x.classList.toggle('on',mode===k);x.dataset.view=k;return x})));
 head.querySelectorAll('button').forEach(b=>b.classList.add('vw'));l.append(head);
 if(mode==='takvim'){const marks=new Set();active().forEach(p=>{marks.add(dayKey(new Date(p.updated)));marks.add(dayKey(new Date(p.created)))});
  const sel=view.filter.startsWith('day:')?view.filter.slice(4):null,move=n=>{listMonth=new Date(listMonth.getFullYear(),listMonth.getMonth()+n,1);renderList()};
  l.append(el('div',{className:'lhead'},btn('‹',()=>move(-1)),el('b',{textContent:monthName(listMonth)}),btn('›',()=>move(1))),miniCal(listMonth,k=>{view.filter='day:'+k;view.q='';renderList()},marks,sel))}
 const cards=el('div',{className:'cards'});let last='';
 if(!ps.length)l.append(el('p',{textContent:view.q?'Sonuç bulunamadı.':'Burada not yok.',style:'color:var(--muted)'}));
 ps.forEach(p=>{if(view.filter==='time'){const k=new Date(p.created).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});if(k!==last){cards.append(el('h4',{textContent:k,style:'grid-column:1/-1'}));last=k}}cards.append(card(p))});
 l.append(cards)};

// ---------- sekmeler ----------
function renderTabs(){const box=$('#tabs');box.textContent='';const writing=['yazi','belge','tuval'].includes(view.mode);
 S.ui.tabs=S.ui.tabs.filter(byId);
 if(writing&&byId(view.page)&&!S.ui.tabs.includes(view.page)){S.ui.tabs.push(view.page);if(S.ui.tabs.length>8)S.ui.tabs.shift();save()}
 box.hidden=!writing||!S.ui.tabs.length;
 S.ui.tabs.forEach(id=>{const p=byId(id);const d=el('div',{className:id===view.page?'on':'',title:titleOf(p),onclick:()=>openPage(id)},el('span',{textContent:titleOf(p)}),el('i',{textContent:'×',onclick:e=>{e.stopPropagation();const i=S.ui.tabs.indexOf(id);S.ui.tabs.splice(i,1);save();if(id===view.page){view.page=S.ui.tabs[Math.max(0,i-1)]||null;show()}else renderTabs()}}));box.append(d)});
 box.append(el('div',{textContent:'+',title:'Yeni not',onclick:newPage}))}

// ---------- ekler ----------
const MAXFILE=40*1024*1024;
const idb=(mode,fn)=>new Promise((ok,no)=>{const t=db.transaction('kv',mode),r=fn(t.objectStore('kv'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)});
async function attach(files){const p=page();if(!writable(p)){toast('Ek eklemek için bir not açın.');return}
 for(const f of files){if(f.size>MAXFILE){toast(f.name+' 40 MB’tan büyük, eklenemedi.');continue}
  const id=uid();try{await idb('readwrite',s=>s.put(f,'file:'+id))}catch(e){toast('Ek kaydedilemedi. Disk alanını kontrol edin.');continue}
  (p.files=p.files||[]).push({id,name:f.name,size:f.size});if(host)post({type:'saveFile',id,name:f.name,data:(await dataUrl(f)).split(',')[1]})}
 touch();renderDock()}
const fileInput=el('input',{type:'file',multiple:true,hidden:true,id:'fAttach',onchange:e=>{const l=[...e.target.files];e.target.value='';attach(l)}});document.body.append(fileInput);
const pickAttach=()=>{if(!writable(page()))toast('Ek eklemek için bir not açın.');else fileInput.click()};
async function openFile(f){const blob=await idb('readonly',s=>s.get('file:'+f.id));
 if(!blob){if(host)post({type:'openFile',id:f.id,name:f.name});else toast('Dosya bu bilgisayarda bulunamadı.');return}
 if(host)post({type:'openFile',id:f.id,name:f.name,data:(await dataUrl(blob)).split(',')[1]});else download(f.name,blob)}
function fileCard(p,f){const ext=(f.name.split('.').pop()||'').slice(0,4).toUpperCase();
 return el('div',{className:'file',title:f.name+' ('+Math.ceil(f.size/1024)+' KB)',onclick:()=>openFile(f)},el('b',{textContent:ext}),el('span',{textContent:f.name}),el('i',{textContent:'×',title:'Eki kaldır',onclick:e=>{e.stopPropagation();if(confirm('“'+f.name+'” bu nottan kaldırılsın mı?')){p.files=p.files.filter(x=>x!==f);touch();renderDock()}}}))}
document.addEventListener('dragover',e=>{if([...e.dataTransfer?.types||[]].includes('Files'))e.preventDefault()});
document.addEventListener('drop',e=>{const l=[...e.dataTransfer?.files||[]];if(!l.length)return;e.preventDefault();attach(l)});

// ---------- alt panel ----------
function renderDock(){const d=$('#dock'),p=page(),on=(view.mode==='yazi'||view.mode==='belge')&&!!p;d.hidden=!on;if(!on)return;d.textContent='';
 const box=(title,linkText,fn,...kids)=>{const b=el('div',{},el('h5',{},el('span',{textContent:title}),el('a',{textContent:linkText,onclick:fn})),...kids);d.append(b);return b};
 const cols=el('div',{className:'dcols'},...[['todo','Bekleyen'],['doing','Devam ediyor'],['done','Bitti']].map(([k,n])=>{const l=S.tasks.filter(t=>(t.status||'todo')===k);return el('div',{},el('b',{textContent:n+' ('+l.length+')'}),...l.slice(-3).map(t=>el('p',{textContent:t.title,title:t.title,onclick:()=>editTask(t)})))}));
 box('Görev panosu','Tümünü gör',()=>setMode('gorev'),cols);
 const pv=el('canvas',{width:600,height:264,title:'Tuvali aç',onclick:()=>setMode('tuval')});box('Çizim tuvali','Aç',()=>setMode('tuval'),pv);
 const g=pv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,600,264);
 const st=p.enc?[]:p.strokes||[];if(st.length){paint();let x1=1e9,y1=1e9,x2=0,y2=0;st.forEach(s=>s.pts.forEach(q=>{x1=Math.min(x1,q[0]);y1=Math.min(y1,q[1]);x2=Math.max(x2,q[0]);y2=Math.max(y2,q[1])}));x1=Math.max(0,x1-40);y1=Math.max(0,y1-40);const w=Math.min(cv.width,x2+40)-x1,h=Math.min(cv.height,y2+40)-y1,k=Math.min(600/w,264/h,1.5);if(w>0&&h>0)g.drawImage(cv,x1,y1,w,h,(600-w*k)/2,(264-h*k)/2,w*k,h*k)}
 else{g.fillStyle='#8a90a8';g.font='28px "Segoe UI",sans-serif';g.textAlign='center';g.fillText('Çizim yapmak için tıklayın',300,140)}
 const files=el('div',{className:'files'},...((!p.enc&&p.files)||[]).map(f=>fileCard(p,f)));if(!files.childElementCount)files.append(el('p',{textContent:'PDF, DXF, resim… buraya sürükleyin.',style:'color:var(--muted)'}));
 const b=box('Ekler','+ Dosya ekle',pickAttach,files);b.className='drop';b.ondragenter=()=>b.classList.add('over');b.ondragleave=b.ondrop=()=>b.classList.remove('over')}

// ---------- sağ panel ve araç şeridi ----------
let calMonth=new Date();
function panel(){const box=$('#info');if(box.hidden||!S)return;box.querySelector('.extra')?.remove();const x=el('div',{className:'extra'});box.prepend(x);
 const pri=S.tasks.filter(t=>t.status!=='done').sort((a,c)=>(a.pri||2)-(c.pri||2)||(a.due||'9999').localeCompare(c.due||'9999')).slice(0,4);
 x.append(el('div',{className:'pcard y'},el('b',{textContent:'Öncelikler'}),...pri.map(t=>el('label',{},el('input',{type:'checkbox',onchange:()=>{t.status='done';save();panel();renderDock()}}),t.title)),...(pri.length?[]:[el('p',{textContent:'Bekleyen görev yok.'})]),btn('+ Görev',()=>editTask({status:'todo'}))));
 const marks=new Set([...S.events.map(e=>e.date),...S.tasks.filter(t=>t.due).map(t=>t.due)]),move=n=>{calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()+n,1);panel()};
 x.append(el('div',{className:'pcard'},el('div',{className:'lhead',style:'margin:0'},btn('‹',()=>move(-1)),el('b',{textContent:monthName(calMonth)}),btn('›',()=>move(1))),miniCal(calMonth,k=>{day=new Date(k+'T12:00');agView='gun';setMode('ajanda')},marks)));
 const now=dayKey(new Date()),up=[...S.events.map(e=>({date:e.date,time:e.time,text:e.title})),...collect().filter(i=>i.date&&!i.done),...alive().filter(p=>p.remind).map(p=>({...p.remind,text:titleOf(p)}))].filter(i=>i.date>=now).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||''))).slice(0,4);
 x.append(el('div',{className:'pcard g'},el('b',{textContent:'Hatırlatma'}),...up.map(i=>el('div',{textContent:new Date(i.date+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+(i.time?' '+i.time:'')+' · '+i.text})),...(up.length?[]:[el('p',{textContent:'Yaklaşan bir şey yok.'})])));}
const baseInfo=info;info=function(){baseInfo();panel()};
function buildRail(){const r=$('#rail');r.textContent='';[['message-square','Yorum ekle',addComment],['paperclip','Dosya ekle',pickAttach],['link','Sayfa bağlantısı',addLink],['history','Eski sürümler',()=>page()&&history_()],['network','Bağlantı haritası',()=>setMode('baglanti')],['columns-2','Bölünmüş ekran',()=>toggleSplit()]].forEach(([i,t,fn])=>{const b=el('button',{title:t,onclick:fn,onmousedown:e=>e.preventDefault()});b.innerHTML=svg(i);b.setAttribute('aria-label',t);r.append(b)})}

// ---------- bölünmüş ekran ----------
let splitId=null;
function toggleSplit(id){if(splitId&&!id){splitId=null;renderSplit();return}
 if(!['yazi','belge'].includes(view.mode))setMode('yazi');
 splitId=id||active().filter(p=>p.id!==view.page&&!p.enc).sort((a,b)=>b.updated-a.updated)[0]?.id||null;if(!splitId){toast('Yan yana açmak için ikinci bir not gerekli.');return}renderSplit()}
function renderSplit(){const box=$('#split'),p=byId(splitId);document.body.classList.toggle('splitting',!!p&&!p.enc&&splitId!==view.page&&['yazi','belge'].includes(view.mode));if(!p||p.enc||splitId===view.page||!['yazi','belge'].includes(view.mode)){if(!p||splitId===view.page)splitId=null;box.hidden=true;box.textContent='';return}
 if(box.contains(document.activeElement)&&box.dataset.id===p.id)return;box.hidden=false;box.textContent='';box.dataset.id=p.id;
 const sel=el('select',{onchange:e=>{splitId=e.target.value;renderSplit()}},...active().filter(q=>q.id!==view.page&&!q.enc).map(q=>el('option',{value:q.id,textContent:titleOf(q),selected:q.id===p.id})));
 const pane=el('div',{className:'pane',contentEditable:'true',spellcheck:true});pane.innerHTML=clean(p.html);
 pane.oninput=pane.onchange=()=>{pane.querySelectorAll('input[type=checkbox]').forEach(c=>c.toggleAttribute('checked',c.checked));p.html=pane.innerHTML;p.updated=Date.now();save()};
 pane.onclick=e=>{const a=e.target.closest('a.link');if(a&&byId(a.dataset.page))openPage(a.dataset.page)};
 box.append(el('div',{className:'bar'},sel,btn('Seçimi yeni nota al',extract),btn('×',()=>toggleSplit(),'Bölmeyi kapat')),pane)}
function extract(){const s=getSelection(),text=s.toString().trim();if(!text){toast('Önce bir yazı seçin.');return}
 const from=$('#split').contains(s.anchorNode)?byId(splitId):page();if(!writable(from))return;
 const p=addPage({nb:from.nb,title:text.split('\n')[0].slice(0,50),src:from.id,updated:Date.now()-500,html:`<blockquote>${text.split('\n').filter(Boolean).map(l=>`<p>${esc(l)}</p>`).join('')}</blockquote><p>Kaynak: <a class="link wiki" data-page="${esc(from.id)}" contenteditable="false">${esc(titleOf(from))}</a></p><p><br></p>`});
 if(from.id===view.page){splitId=p.id;renderSplit()}else{openPage(p.id)}renderList();toast('Yeni not oluşturuldu: '+p.title)}

// ---------- bağlantı haritası (sınırsız serbest alan) ----------
let gz={x:0,y:0,k:1,set:false},gsel=new Set(),gonly=false;
function edgeList(){const ids=new Set(active().map(p=>p.id)),out=[];active().forEach(p=>linksOf(p).forEach(t=>ids.has(t)&&t!==p.id&&out.push([p.id,t])));S.edges.forEach(e=>ids.has(e[0])&&ids.has(e[1])&&out.push(e));return out}
function place(pages,edges){const linked=new Set(edges.flat()),free=pages.filter(p=>!S.graph[p.id]);if(!free.length)return;
 const a=free.filter(p=>linked.has(p.id)),b=free.filter(p=>!linked.has(p.id)),base=Object.keys(S.graph).length;
 a.forEach((p,i)=>{const t=(i+base)/Math.max(6,a.length+base)*Math.PI*2,R=Math.max(230,a.length*38);S.graph[p.id]=[Math.round(520+Math.cos(t)*R*1.3),Math.round(330+Math.sin(t)*R*.8)]});
 b.forEach((p,i)=>{const k=i+base;S.graph[p.id]=[150+(k%5)*240,(a.length?660:120)+Math.floor(k/5)*120]});save()}
function renderGraph(){const root=$('#graph');root.textContent='';const edges=edgeList(),linked=new Set(edges.flat());
 const pages=active().filter(p=>!gonly||linked.has(p.id));place(active(),edges);gsel=new Set([...gsel].filter(byId));
 const view_=el('div',{className:'view'}),surf=el('div',{className:'surf'}),ns='http://www.w3.org/2000/svg',svgE=document.createElementNS(ns,'svg');svgE.setAttribute('class','edges');svgE.setAttribute('width',1);svgE.setAttribute('height',1);surf.append(svgE);
 const apply=()=>{surf.style.transform=`translate(${gz.x}px,${gz.y}px) scale(${gz.k})`;view_.style.backgroundPosition=gz.x+'px '+gz.y+'px'};
 const lines=()=>{svgE.textContent='';const shown=new Set(pages.map(p=>p.id));edges.forEach(([a,b,kind,label])=>{if(!shown.has(a)||!shown.has(b))return;const l=document.createElementNS(ns,'line'),[x1,y1]=S.graph[a],[x2,y2]=S.graph[b];Object.entries({x1,y1,x2,y2,stroke:kind==='yan'?'#E8590C':'#8A94C8','stroke-width':2.5}).forEach(([k,v])=>l.setAttribute(k,v));if(kind==='yan')l.setAttribute('stroke-dasharray','8 6');svgE.append(l);
  if(kind==='alt'){const ang=Math.atan2(y2-y1,x2-x1),mx=(x1+x2)/2,my=(y1+y2)/2,ar=document.createElementNS(ns,'path');ar.setAttribute('d',`M${mx+Math.cos(ang)*9} ${my+Math.sin(ang)*9}L${mx-Math.cos(ang-.5)*10} ${my-Math.sin(ang-.5)*10}L${mx-Math.cos(ang+.5)*10} ${my-Math.sin(ang+.5)*10}Z`);ar.setAttribute('fill','#8A94C8');svgE.append(ar)}
  if(label){const t=document.createElementNS(ns,'text');t.setAttribute('x',(x1+x2)/2);t.setAttribute('y',(y1+y2)/2-6);t.setAttribute('text-anchor','middle');t.setAttribute('font-size','12');t.setAttribute('fill','#6a7090');t.textContent=label;svgE.append(t)}})};
 const fit=()=>{if(!pages.length)return;const xs=pages.map(p=>S.graph[p.id][0]),ys=pages.map(p=>S.graph[p.id][1]),w=view_.clientWidth||1000,h=view_.clientHeight||600,x1=Math.min(...xs)-130,x2=Math.max(...xs)+130,y1=Math.min(...ys)-70,y2=Math.max(...ys)+70;gz.k=Math.max(.3,Math.min(1.2,w/(x2-x1),h/(y2-y1)));gz.x=(w-(x1+x2)*gz.k)/2;gz.y=(h-(y1+y2)*gz.k)/2;gz.set=true;apply()};
 const zoom=(f,cx=view_.clientWidth/2,cy=view_.clientHeight/2)=>{const k=Math.max(.2,Math.min(2.5,gz.k*f));gz.x=cx-(cx-gz.x)*k/gz.k;gz.y=cy-(cy-gz.y)*k/gz.k;gz.k=k;apply()};
 const two=()=>{if(gsel.size!==2){toast('Ctrl ile tıklayarak iki kart seçin.');return null}return[...gsel]};
 root.append(el('div',{className:'tools'},btn('İki kartı bağla',()=>{const t=two();if(!t)return;S.edges.push(t);save();renderGraph()}),
  btn('Bağlantıyı kaldır',()=>{const t=two();if(!t)return;const n=S.edges.length;S.edges=S.edges.filter(([a,b])=>!(t.includes(a)&&t.includes(b)));save();renderGraph();if(n===S.edges.length)toast('[[ ]] ile kurulan bağlantı, notun içinden silinir.')}),
  btn('Tek belgede birleştir',()=>{const l=[...gsel].map(byId).filter(writable);if(l.length<2){toast('Ctrl ile tıklayarak en az iki kart seçin.');return}merge(l)}),
  btn(gonly?'Tüm notları göster':'Yalnız bağlantılılar',()=>{gonly=!gonly;renderGraph()}),btn('Yaklaş',()=>zoom(1.2)),btn('Uzaklaş',()=>zoom(1/1.2)),btn('Sığdır',fit),
  el('span',{className:'sp'}),el('span',{textContent:'Sürükle · tekerlekle yakınlaştır · Ctrl+tık seç · çift tık aç'})),view_);
 view_.append(surf);
 pages.forEach(p=>{const info_=[tagList(p).map(t=>'#'+t).join(' '),p.files?.length&&p.files.length+' ek',edges.filter(e=>e.includes(p.id)).length+' bağlantı'].filter(Boolean).join(' · ');
  const d=el('div',{className:'gnode'+(p.id===view.page?' cur':'')+(gsel.has(p.id)?' sel':'')},el('b',{textContent:titleOf(p)}),el('small',{textContent:info_}));d.dataset.id=p.id;
  const put=()=>{d.style.left=S.graph[p.id][0]+'px';d.style.top=S.graph[p.id][1]+'px'};put();
  d.onpointerdown=e=>{e.stopPropagation();if(e.ctrlKey||e.shiftKey){gsel.has(p.id)?gsel.delete(p.id):gsel.add(p.id);d.classList.toggle('sel');return}
   d.setPointerCapture(e.pointerId);let x=e.clientX,y=e.clientY;d.onpointermove=m=>{const q=S.graph[p.id];S.graph[p.id]=[q[0]+(m.clientX-x)/gz.k,q[1]+(m.clientY-y)/gz.k];x=m.clientX;y=m.clientY;put();lines()};d.onpointerup=()=>{d.onpointermove=null;save()}};
  d.ondblclick=()=>openPage(p.id);surf.append(d)});
 view_.onpointerdown=e=>{view_.setPointerCapture(e.pointerId);let x=e.clientX,y=e.clientY;view_.onpointermove=m=>{gz.x+=m.clientX-x;gz.y+=m.clientY-y;x=m.clientX;y=m.clientY;apply()};view_.onpointerup=()=>view_.onpointermove=null};
 view_.onwheel=e=>{e.preventDefault();const r=view_.getBoundingClientRect();zoom(e.deltaY<0?1.1:1/1.1,e.clientX-r.left,e.clientY-r.top)};
 lines();if(gz.set)apply();else fit()}
function merge(l){const p=addPage({nb:view.nb,title:'Birleştirilmiş – '+today(),tags:'#derleme',html:l.map(q=>`<h2>${esc(titleOf(q))}</h2>`+q.html).join('')});view.filter='nb';openPage(p.id);setMode('yazi')}

// ---------- kırıntı: açık nota tek satır ----------
function crumbTarget(){let p=byId(S.lastPage);if(!writable(p)||p.archived)p=alive().find(q=>q.title==='Hızlı Notlar'&&writable(q));return p}
function crumb(text){text=fixDates(String(text).trim());if(!text)return'';
 const p=crumbTarget()||addPage({nb:view.nb||S.notebooks[0].id,title:'Hızlı Notlar',tags:'#hızlı',html:''});
 const todo=text.startsWith('[]');setHtml(p,p.html.replace(/<p><br><\/p>$/,'')+`<p>${todo?'<input type="checkbox">&nbsp;'+esc(text.slice(2).trim()):esc(text)}</p>`);renderList();toast('Eklendi: '+titleOf(p));return titleOf(p)}
async function askCrumb(){const p=crumbTarget();const t=await ask('Eklenecek not: '+(p?titleOf(p):'Hızlı Notlar'));if(t)crumb(t)}

// ---------- Markdown ----------
function toMd(p){const walk=n=>{if(n.nodeType===3)return n.data.replace(/\u00a0/g,' ');if(n.nodeType!==1)return'';const t=n.tagName,k=()=>[...n.childNodes].map(walk).join('');
  if(t==='BR')return'\n';if(t==='INPUT')return n.hasAttribute('checked')?'- [x] ':'- [ ] ';if(t==='IMG')return'(resim)';if(t==='AUDIO')return'(ses kaydı)';if(t==='HR')return'\n---\n';
  if(/^H[1-6]$/.test(t))return'\n'+'#'.repeat(+t[1])+' '+k()+'\n';if(t==='B'||t==='STRONG')return'**'+k()+'**';if(t==='I'||t==='EM')return'*'+k()+'*';if(t==='PRE')return'\n```\n'+n.textContent+'\n```\n';
  if(t==='A')return n.dataset.page?'[['+n.textContent+']]':'['+k()+']('+(n.getAttribute('href')||'')+')';if(t==='LI')return(n.parentElement.tagName==='OL'?([...n.parentElement.children].indexOf(n)+1)+'. ':'- ')+k().trim()+'\n';
  if(t==='BLOCKQUOTE')return'\n'+k().trim().split('\n').map(l=>'> '+l).join('\n')+'\n';if(t==='TABLE')return'\n'+[...n.rows].map((r,i)=>'| '+[...r.cells].map(c=>walk(c).trim().replace(/\n/g,' ').replace(/\|/g,'\\|')).join(' | ')+' |'+(i?'':'\n|'+' --- |'.repeat(r.cells.length))).join('\n')+'\n';
  if(t==='P'||t==='DIV'||t==='UL'||t==='OL')return k()+'\n';return k()};
 return`# ${titleOf(p)}\n\n${tagList(p).map(t=>'#'+t).join(' ')}\n\n`+walk(parseHtml(p.html)).replace(/\n{3,}/g,'\n\n').trim()+'\n'}
const mdFiles=()=>alive().filter(p=>!p.enc).map(p=>({folder:fileName(S.notebooks.find(n=>n.id===p.nb)?.name||'Diğer'),name:fileName(titleOf(p)).slice(0,80),text:toMd(p)}));
function exportMd(){if(host){post({type:'markdown',files:mdFiles(),show:true});toast('Markdown dosyaları yazılıyor…')}else download('Kalemlik-notlar.md',new Blob([mdFiles().map(f=>f.text).join('\n\n---\n\n')],{type:'text/markdown'}))}
const baseBackup=sendBackup;sendBackup=function(force){const before=lastBackup;baseBackup(force);if(lastBackup!==before&&S.ui?.mdAuto)post({type:'markdown',files:mdFiles()})};

// ---------- takvim dosyası (.ics) ----------
const icsText=s=>String(s).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[;,]/g,'\\$&');
function exportIcs(){const now=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
 const ev=(id,date,time,title)=>['BEGIN:VEVENT','UID:'+id+'@kalemlik','DTSTAMP:'+now,time?'DTSTART:'+date.replace(/-/g,'')+'T'+time.replace(':','')+'00':'DTSTART;VALUE=DATE:'+date.replace(/-/g,''),'SUMMARY:'+icsText(title),'END:VEVENT'].join('\r\n');
 const list=[...S.events.map(e=>ev(e.id,e.date,e.time,e.title)),...S.tasks.filter(t=>t.due&&t.status!=='done').map(t=>ev(t.id,t.due,t.time,t.title))];
 if(!list.length){toast('Aktarılacak etkinlik yok.');return}
 download('Kalemlik-takvim.ics',new Blob(['BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Kalemlik//TR\r\n'+list.join('\r\n')+'\r\nEND:VCALENDAR\r\n'],{type:'text/calendar'}))}
function importIcs(text){const lines=String(text).replace(/\r?\n[ \t]/g,'').split(/\r?\n/);let cur=null,n=0;
 for(const l of lines){if(l==='BEGIN:VEVENT')cur={};else if(l==='END:VEVENT'&&cur){if(cur.date&&cur.title&&!S.events.some(e=>e.date===cur.date&&e.time===cur.time&&e.title===cur.title)){S.events.push({id:uid(),remind:true,...cur});n++}cur=null}
  else if(cur){const i=l.indexOf(':'),key=l.slice(0,i).split(';')[0],v=l.slice(i+1);
   if(key==='SUMMARY')cur.title=v.replace(/\\n/gi,' ').replace(/\\(.)/g,'$1');
   if(key==='DTSTART'){const m=v.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)(Z?))?/);if(m){const d=m[7]?new Date(Date.UTC(+m[1],m[2]-1,+m[3],+m[4],+m[5])):new Date(+m[1],m[2]-1,+m[3],+(m[4]||0),+(m[5]||0));cur.date=dayKey(d);cur.time=m[4]?d.toTimeString().slice(0,5):''}}}}
 save();toast(n+' etkinlik eklendi.');if(view.mode==='ajanda')renderAgenda();return n}
const icsIn=el('input',{type:'file',accept:'.ics,text/calendar',hidden:true,id:'fIcs',onchange:async e=>{const f=e.target.files[0];e.target.value='';if(f)importIcs(await f.text())}});document.body.append(icsIn);

// ---------- kendi şablonları ve bölümler ----------
function myTemplates(){choose('Şablondan yeni sayfa',[...Object.entries(TEMPLATES).map(([k,f])=>[k,()=>newFrom(k,f())]),...S.templates.map(t=>['Benim: '+t.name,()=>newFrom(t.name,clean(t.html))]),
 ...(S.templates.length?[['Şablonumu sil…',()=>choose('Silinecek şablon',S.templates.map(t=>[t.name,()=>{S.templates=S.templates.filter(x=>x!==t);save();toast('Şablon silindi.')}]))]]:[])])}
async function saveTemplate(){const p=page();if(!writable(p)){toast('Önce bir not açın.');return}const n=await ask('Şablonun adı',{value:p.title});if(n&&n.trim()){S.templates.push({name:n.trim(),html:p.html});save();toast('Şablon kaydedildi.')}}
const MODS=[['belge','Belge'],['tuval','Tuval'],['gorev','Görevler'],['pano','Mantar pano'],['harita','Zihin haritası'],['baglanti','Bağlantı haritası'],['list','Not listesi'],['right','Sağ panel'],['rail','Araç şeridi'],['dock','Alt panel']];
function applyMods(){const off=S.ui.off;['list','right','rail','dock'].forEach(k=>document.body.classList.toggle('off-'+k,!!off[k]));$$('#modes [data-mode]').forEach(b=>b.style.display=off[b.dataset.mode]?'none':'')}
function toggleMod(k){S.ui.off[k]?delete S.ui.off[k]:S.ui.off[k]=1;save();if(S.ui.off[view.mode])view.mode='yazi';applyMods();show()}
function modules(){const d=$('#dlg');d.textContent='';d.oncancel=null;d.append(el('b',{textContent:'Bölümleri aç / kapat'}),...MODS.map(([k,n])=>el('label',{style:'display:block;padding:3px 0'},el('input',{type:'checkbox',checked:!S.ui.off[k],style:'width:auto;margin:0 8px 0 0',onchange:()=>toggleMod(k)}),n)),btn('Kapat',()=>d.close()));d.showModal()}

// ---------- üst menü ----------
const act=fn=>()=>{const p=page();if(!p){toast('Önce bir not açın.');return}fn(p)};
const toWrite=()=>{if(!['yazi','belge'].includes(view.mode))setMode('yazi')};
const MENUS={
 'Oluştur':()=>[['Not',newPage],['Hızlı not',quickNote],['Belge',()=>{newPage();setMode('belge')}],['Çizim',()=>{newPage();setMode('tuval')}],['Görev',()=>editTask({status:'todo'})],['Etkinlik',()=>editEvent({date:dayKey(new Date())})],['Yapışkan not',newSticky],['Defter',newNotebook],0,['Şablondan…',myTemplates],['Dosya aç (PDF, Word)',()=>$('body > input[type=file][accept^=".pdf"]').click()]],
 'Düzenle':()=>[['Geri al',()=>view.mode==='tuval'?$('#bUndo').click():document.execCommand('undo')],['Yinele',()=>view.mode==='tuval'?$('#bRedo').click():document.execCommand('redo')],0,['Bağlantı kur',act(()=>{toWrite();addLink()})],['Dosya ekle',pickAttach],['Etiket ekle',act(()=>{toWrite();$('#tags').focus()})],['Nesne seç / taşı',act(()=>{setMode('tuval');setTool('select')})]],
 'Yerleştir':()=>[['Mantar pano',()=>setMode('pano')],['Akış (tüm notlar)',()=>{view.mode='yazi';pick('all')}],['Zaman çizgisi',()=>{view.mode='yazi';pick('time')}],['Serbest alan (harita)',()=>setMode('baglanti')]],
 'Dönüştür':()=>[['Notu göreve çevir',act(p=>{S.tasks.push({id:uid(),title:titleOf(p),status:'todo',due:''});save();renderDock();panel();toast('Görevlere eklendi.')})],['Belge görünümüne geç',act(()=>setMode('belge'))],['Çalışma notuna çevir',act(p=>{if(!writable(p))return;toWrite();studyNote(pageItems(),titleOf(p))})],['Notları birleştir (haritada seç)',()=>setMode('baglanti')],[page()?.archived?'Arşivden çıkar':'Arşivle',act(p=>{p.archived=!p.archived;p.updated=Date.now();save();toast(p.archived?'Arşive taşındı.':'Arşivden çıkarıldı.');if(p.archived){S.ui.tabs=S.ui.tabs.filter(i=>i!==p.id);view.page=(visiblePages()[0]||{}).id||null}show()})],0,['PDF / Yazdır',act(()=>$('#bPdf').click())],['Word’e aktar',act(p=>{if(!writable(p))return;$('#bWord').click()})],['Markdown olarak indir',act(p=>{if(writable(p))download(fileName(titleOf(p))+'.md',new Blob([toMd(p)],{type:'text/markdown'}))})]],
 'Keşfet':()=>[['Bağlantı haritası',()=>setMode('baglanti')],['Benzer notlar',act(p=>{const l=similar(p);choose('Benzer notlar',l.map(q=>[titleOf(q),()=>openPage(q.id)]))})],['Eski sürümler',act(()=>history_())],['Tüm görevler',()=>{allTasks=true;setMode('gorev')}],['Ara   Ctrl+K',()=>$('#search').focus()]],
 'Görünüm':()=>[['Liste',()=>{S.ui.list='liste';delete S.ui.off.list;applyMods();save();show()}],['Kart',()=>{S.ui.list='kart';save();show()}],['Takvim listesi',()=>{S.ui.list='takvim';save();show()}],0,['Odak modu',()=>document.body.classList.toggle('focus')],['Bölünmüş ekran',()=>toggleSplit()],[(S.ui.off.dock?'Alt paneli aç':'Alt paneli kapat'),()=>toggleMod('dock')],[(S.ui.off.right?'Sağ paneli aç':'Sağ paneli kapat'),()=>toggleMod('right')],['Açık / koyu tema',()=>$('#bTheme').click()]],
 'Sistem':()=>[['Yedek al',()=>$('#bBackup').click()],['Yedek yükle',()=>$('#bRestore').click()],...(host?[['Yedek klasörünü seç…',()=>post({type:'pickBackupDir'})],[(S.ui.mdAuto?'✓ ':'')+'Markdown kopyasını otomatik güncelle',()=>{S.ui.mdAuto=!S.ui.mdAuto;save();if(S.ui.mdAuto)post({type:'markdown',files:mdFiles()})}]]:[]),['Tüm notları Markdown aktar',exportMd],0,['Takvimi dışa aktar (.ics)',exportIcs],['Takvim içe aktar (.ics)',()=>icsIn.click()],0,['Bu notu şablon olarak kaydet',saveTemplate],['Bu notu hatırlat…',remindPage],['Parola ile kilitle',act(p=>{if(p.enc){toast('Bu not zaten kilitli.');return}toWrite();lockPage()})],['Bölümleri aç / kapat…',modules]]};
const menuEl=el('div',{className:'menu',hidden:true});document.body.append(menuEl);
function openMenu(name,at){menuEl.textContent='';menuEl.dataset.name=name;MENUS[name]().forEach(it=>menuEl.append(it?el('div',{textContent:it[0],onmousedown:e=>e.preventDefault(),onclick:()=>{menuEl.hidden=true;it[1]()}}):el('hr')));
 const r=at.getBoundingClientRect();menuEl.hidden=false;menuEl.style.left=Math.min(r.left,innerWidth-menuEl.offsetWidth-8)+'px';menuEl.style.top=r.bottom+4+'px'}
const menubar=el('nav',{id:'menubar'},...Object.keys(MENUS).map(n=>{const b=el('button',{textContent:n,onmousedown:e=>e.preventDefault(),onclick:()=>{if(!menuEl.hidden&&menuEl.dataset.name===n)menuEl.hidden=true;else openMenu(n,b)},onmouseenter:()=>{if(!menuEl.hidden)openMenu(n,b)}});return b}));
$('header b').after(menubar);
$$('header>button,header>input[type=file]').forEach(b=>{if(b.id!=='bSticky'&&b.id!=='bTheme'&&b.type!=='file')b.classList.add('inmenu')});
document.addEventListener('mousedown',e=>{if(!menuEl.contains(e.target)&&!menubar.contains(e.target))menuEl.hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')menuEl.hidden=true;if(!S)return;
 if(e.ctrlKey&&e.altKey&&e.code==='KeyK'){e.preventDefault();askCrumb()}else if(e.ctrlKey&&!e.altKey&&!e.shiftKey&&e.code==='KeyN'){e.preventDefault();newPage()}});

// ---------- balon aracı ----------
const drawBefore=drawStroke;
drawStroke=function(s){if(s.tool!=='balloon')return drawBefore(s);const a=s.pts[0],b=s.pts[s.pts.length-1],r=13+s.w;
 ctx.save();ctx.strokeStyle=ctx.fillStyle=s.color;ctx.lineWidth=Math.max(2,s.w/2);const q=Math.atan2(a[1]-b[1],a[0]-b[0]);
 ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0]+r*Math.cos(q),b[1]+r*Math.sin(q));ctx.stroke();ctx.beginPath();ctx.arc(a[0],a[1],3+s.w/2,0,7);ctx.fill();
 ctx.beginPath();ctx.arc(b[0],b[1],r,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.fillStyle=s.color;ctx.font=`bold ${r}px "Segoe UI",sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s.text||'',b[0],b[1]+1);ctx.restore()};
const upBefore=cv.onpointerup;
cv.onpointerup=cv.onpointercancel=e=>{if(cur&&cur.tool==='balloon')cur.text=String(page().strokes.filter(s=>s.tool==='balloon').length+1);upBefore(e)};
{const b=el('button',{textContent:'Balon',title:'Numaralı balon: parçaya basıp dışarı sürükleyin',onclick:()=>setTool('balloon')});b.dataset.tool='balloon';$('#drawbar [data-tool=text]').after(b)}

// ---------- gösterimi bağlama ----------
const showBefore=show;
show=function(){normalize();showBefore();
 if(['yazi','belge','tuval'].includes(view.mode)&&byId(view.page))S.lastPage=view.page;
 const writing=['yazi','belge','tuval'].includes(view.mode);
 $('#rail').hidden=!writing||!page();
 wiki.hidden=true;renderTabs();renderLinks();renderDock();renderSplit();panel();applyMods()};
const startBefore=start;
start=function(){normalize();splitId=null;gz.set=false;buildRail();startBefore();noteReminders()};

// ---------- masaüstü köprüsü ----------
if(host){let sentTitle=null;
 setInterval(()=>{if(!S)return;const p=crumbTarget(),t=p?titleOf(p):'Hızlı Notlar';if(t!==sentTitle){sentTitle=t;post({type:'crumbTarget',title:t})}},1500);
 host.addEventListener('message',e=>{const d=e.data;if(!d||!S)return;
  if(d.type==='crumb'){const t=crumb(d.text);if(t){write();post({type:'crumbDone',title:t})}}
  if(d.type==='info')toast(d.text)});
}
