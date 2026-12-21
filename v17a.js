// ===== 1.7: bağlantılar, eklenti, alarm, yapay zekâ altyapısı =====
const {hostOf,fillCard,kd,closeKd,fld}=A17;
function phImage(url){const h=(hostOf(url)||'?');let n=0;for(const c of h)n=(n*31+c.charCodeAt(0))%360;const c=document.createElement('canvas');c.width=480;c.height=252;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,480,252);g.addColorStop(0,`hsl(${n} 60% 52%)`);g.addColorStop(1,`hsl(${(n+50)%360} 62% 36%)`);x.fillStyle=g;x.fillRect(0,0,480,252);
 x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.arc(410,30,120,0,7);x.fill();x.beginPath();x.arc(60,250,90,0,7);x.fill();
 x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='700 112px system-ui,Segoe UI,sans-serif';x.fillText((h.replace(/^www\./,'')[0]||'#').toUpperCase(),240,100);
 x.font='600 26px system-ui,Segoe UI,sans-serif';x.fillText(h.replace(/^www\./,'').slice(0,28),240,208);return c.toDataURL('image/jpeg',.82)}
{const _pf=window.previewFetch;
 A17.setPF(async function(url){let d=null;try{d=await _pf(url)}catch(e){}
  if(!d)d={title:hostOf(url),desc:url,ph:1};if(!d.title)d.title=hostOf(url);if(!d.image){d.image=phImage(url);d.ph=1}return d})}

// ---- tek tık: siteye git · çift tık: küçük menü ----
const lpop=el('div',{id:'lpop',hidden:true});document.body.append(lpop);
document.head.append(Object.assign(document.createElement('style'),{textContent:`#lpop{position:fixed;z-index:300;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:12px;box-shadow:0 14px 40px rgba(0,0,0,.28);padding:8px;min-width:220px;max-width:340px}
#lpop .u{font-size:11px;color:var(--muted);padding:2px 6px 6px;word-break:break-all}#lpop button{display:flex;width:100%;gap:8px;align-items:center;text-align:left;border:0;background:none;padding:7px 8px;border-radius:8px;color:var(--ink)}#lpop button:hover{background:var(--sel)}#lpop svg{width:16px;height:16px}
a.lcard .lp{background:var(--sel)}`}));
function hideLp(){lpop.hidden=true}
function linkPop(url,x,y,a){lpop.textContent='';lpop.append(el('div',{className:'u',textContent:url}));
 const it=(ic,t,fn)=>{const b=el('button',{onmousedown:e=>e.preventDefault(),onclick:()=>{hideLp();fn()}});b.innerHTML=svg(ic)+'<span>'+t+'</span>';lpop.append(b)};
 it('external-link','Siteye bağlan (tarayıcıda aç)',()=>openUrl(url));
 it('copy','Adresi kopyala',()=>{navigator.clipboard?.writeText(url);toast('Adres kopyalandı.')});
 it('bookmark','Koleksiyona kaydet',()=>{if(A17.addLibUrl)A17.addLibUrl(url);else toast('Koleksiyon hazır değil.')});
 if(a&&a.classList.contains('lcard'))it('refresh-cw','Önizlemeyi yenile',async()=>{const d=await previewFetch(url);a.querySelector('img.lp')?.remove();fillCard(a,d);if(typeof syncEditor==='function'&&page())syncEditor();toast('Önizleme yenilendi.')});
 if(a&&!a.classList.contains('lcard'))it('link','Düz metne çevir',()=>{a.replaceWith(document.createTextNode(a.textContent));if(typeof syncEditor==='function'&&page())syncEditor()});
 if(a&&a.classList.contains('lcard'))it('trash-2','Kartı kaldır',()=>{a.remove();if(typeof syncEditor==='function'&&page())syncEditor()});
 lpop.hidden=false;lpop.style.left=Math.min(x,innerWidth-lpop.offsetWidth-10)+'px';lpop.style.top=Math.min(y+8,innerHeight-lpop.offsetHeight-10)+'px'}
let _lt=0;
window.linkClick=function(u,e,a){clearTimeout(_lt);if(e.detail>=2){linkPop(u,e.clientX,e.clientY,a);return}hideLp();_lt=setTimeout(()=>openUrl(u),280)};
document.addEventListener('mousedown',e=>{if(!lpop.contains(e.target))hideLp()},true);
addEventListener('keydown',e=>{if(e.key==='Escape')hideLp()});
// düz metin adres: çift tık
document.addEventListener('dblclick',e=>{if(e.target.closest&&e.target.closest('a[href]'))return;if(!e.target.closest('#editor,#split .pane,.node,#home,.sheet'))return;
 const s=String(getSelection()).trim();const m=s.match(/^(https?:\/\/\S+|www\.\S+\.\S+)$/i);if(!m)return;let u=m[1];if(!/^https?:/i.test(u))u='https://'+u;linkPop(u,e.clientX,e.clientY,null)});

// ---- tarayıcı eklentisi / sağ tık yardımı ----
const extHelp=function(){kd(d=>{d.append(el('h3',{textContent:'Sağ tıkla Kalemlik’e kaydet'}),
 el('p',{style:'color:var(--muted)',textContent:'Üç yol var; hangisi işinize gelirse onu kullanın:'}));
 const box=(t,p,...b)=>d.append(el('div',{style:'border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0'},el('b',{textContent:t}),el('p',{style:'margin:4px 0 8px;font-size:13px',innerHTML:p}),el('div',{className:'acts',style:'justify-content:flex-start'},...b)));
 const need=f=>()=>host?f():toast('Bu düğme masaüstü uygulamasında çalışır.');
 box('1 · Panodan kaydet (kurulum yok)','Bir adresi ya da görseli kopyalayın, <b>Ctrl+Alt+C</b>’ye basın. Panodaki bağlantı/görsel önizlemeyle Koleksiyona girer.',btn('Panodakini şimdi kaydet',need(()=>{post({type:'saveClipboard'});closeKd()})));
 box('2 · Dosya Gezgini’nde sağ tık','Bilgisayarınızdaki bir resme sağ tıklayıp <b>“Kalemlik koleksiyonuna ekle”</b> deyin.',btn('Menüye ekle',need(()=>{post({type:'shellMenu',on:true});toast('Sağ tık menüsüne eklendi.')})),btn('Menüden kaldır',need(()=>{post({type:'shellMenu',on:false});toast('Kaldırıldı.')})));
 box('3 · Tarayıcı eklentisi (Chrome / Edge)','Web sayfasında sağ tık → <b>“Kalemlik’e kaydet”</b> (sayfa, bağlantı, görsel). Kurulum bir kez: önce klasörü açın, sonra tarayıcıda <b>edge://extensions</b> (Chrome: <b>chrome://extensions</b>) → Geliştirici modu → “Paketlenmemiş öğe yükle” → açılan klasörü seçin.',btn('Eklenti klasörünü aç',need(()=>post({type:'openFolder',which:'eklenti'}))),btn('edge://extensions adresini kopyala',()=>{navigator.clipboard?.writeText('edge://extensions');toast('Kopyalandı; yeni sekmeye yapıştırın.')}));
 d.append(el('p',{style:'color:var(--muted);font-size:12px',textContent:'Kalemlik’in çalışıyor olması gerekir (saatin yanında simge olarak durması yeter). Kayıtlar bilgisayarınızdan çıkmaz.'}),el('div',{className:'acts'},btn('Kapat',closeKd)))})};

A17.setExt(extHelp);
// ---- ana işlemci iletileri: ai, kitap, alarm ----
const aiPend=new Map(),bookPend=new Map();window.aiHas=false;
window.aiAsk=(prompt,system)=>new Promise(ok=>{if(!host){ok({ok:false,error:'Yapay zekâ yalnızca masaüstü uygulamasında çalışır.'});return}if(!window.aiHas){ok({ok:false,error:'Önce Sistem menüsünden “Yapay zekâ anahtarı”nı girin.'});return}
 const ref=uid();aiPend.set(ref,ok);post({type:'aiAsk',prompt,system:system||'',ref});setTimeout(()=>{if(aiPend.has(ref)){aiPend.delete(ref);ok({ok:false,error:'Yanıt gelmedi (zaman aşımı).'})}},130000)});
window.bookLookup=(q,author)=>new Promise(ok=>{if(!host){ok(null);return}const ref=uid();bookPend.set(ref,ok);post({type:'bookLookup',q,author:author||null,ref});setTimeout(()=>{if(bookPend.has(ref)){bookPend.delete(ref);ok(null)}},20000)});
if(host){host.addEventListener('message',e=>{const d=e.data;if(!d||!S)return;
 if(d.type==='ai'){const f=aiPend.get(d.ref);if(f){aiPend.delete(d.ref);f(d)}}
 else if(d.type==='book'){const f=bookPend.get(d.ref);if(f){bookPend.delete(d.ref);f(d.ok?d:null)}}
 else if(d.type==='aiState'){aiHas=!!d.has;aiModel=d.model||''}
 else if(d.type==='alarmAction')alarmAction(d)});post({type:'aiState'})}
let aiModel='';
function aiSettings(){kd(d=>{d.append(el('h3',{textContent:'Yapay zekâ (isteğe bağlı)'}),
 el('p',{style:'color:var(--muted);font-size:13px',innerHTML:'“Konuyu diyagrama çevir” gibi özellikler için kendi <b>Anthropic API anahtarınızı</b> girin (console.anthropic.com). Anahtar yalnızca bu bilgisayarda, Windows hesabınıza özel şifreli saklanır. Metin, siz bir yapay zekâ komutunu çalıştırdığınızda Anthropic’e gönderilir; başka zaman hiçbir şey gönderilmez. Anahtar girmezseniz bu özellikler kapalı kalır.'}));
 const k=fld(d,'API anahtarı',el('input',{type:'password',placeholder:aiHas?'(kayıtlı — değiştirmek için yazın)':'sk-ant-…',autocomplete:'off'})),m=fld(d,'Model (boşsa varsayılan)',el('input',{value:aiModel,placeholder:'claude-sonnet-5-5'}));
 d.append(el('div',{className:'acts'},btn('Kaydet',()=>{if(!host){toast('Masaüstü uygulamasında çalışır.');return}post({type:'aiKey',key:k.value.trim()||'__keep__',model:m.value.trim()});setTimeout(()=>post({type:'aiState'}),300);closeKd();toast('Kaydedildi.')}),btn('Anahtarı sil',()=>{post({type:'aiKey',key:'',model:''});aiHas=false;closeKd();toast('Anahtar silindi.')}),btn('Kapat',closeKd)))})}
window.aiSettings=aiSettings;

// ---- alarm / pop-up not ----
const S_ensure=()=>{if(S&&!S.alarms)S.alarms=[]};
function alarmDialog(pre={}){S_ensure();kd(d=>{d.append(el('h3',{textContent:'Alarm ve pop-up not'}));
 const t=fld(d,'Başlık',el('input',{value:pre.title||'',placeholder:'Örn. Toplantıya hazırlan'})),x=fld(d,'Pop-up’ta görünecek not',el('textarea',{rows:3,value:pre.text||''}));
 const dt=new Date(Date.now()+3600e3);const loc=new Date(dt.getTime()-dt.getTimezoneOffset()*60000).toISOString().slice(0,16);
 const w=fld(d,'Ne zaman',el('input',{type:'datetime-local',value:pre.at||loc}));
 const rp=fld(d,'Tekrar',el('select',{},...[['','Yok'],['d','Her gün'],['w','Her hafta'],['m','Her ay']].map(([v,n])=>el('option',{value:v,textContent:n}))));
 const p=page();let link=pre.page||'';const lk=p?el('label',{style:'display:flex;gap:6px;align-items:center'},el('input',{type:'checkbox',checked:!!link||!!pre.linkPage,style:'width:auto'}),'Açık olan notu bağla: '+titleOf(p)):null;if(lk)d.append(lk);
 d.append(el('div',{className:'acts'},btn('Alarm kur',()=>{if(!t.value.trim()){toast('Başlık yazın.');return}const o={id:uid(),title:t.value.trim(),text:x.value,at:new Date(w.value).getTime(),rep:rp.value,page:lk&&lk.querySelector('input').checked?p.id:''};S.alarms.push(o);save();closeKd();toast('Alarm kuruldu: '+new Date(o.at).toLocaleString('tr-TR'))}),btn('Alarmlarım',()=>{closeKd();alarmList()}),btn('Kapat',closeKd)))})}
function alarmList(){S_ensure();kd(d=>{d.append(el('h3',{textContent:'Alarmlarım'}));const L=S.alarms.filter(a=>!a.done).sort((a,b)=>a.at-b.at);
 if(!L.length)d.append(el('p',{style:'color:var(--muted)',textContent:'Bekleyen alarm yok.'}));
 L.forEach(a=>d.append(el('div',{style:'display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)'},el('span',{style:'flex:1'},el('b',{textContent:a.title}),el('br'),el('small',{textContent:new Date(a.at).toLocaleString('tr-TR')+(a.rep?' · tekrarlı':'')})),btn('Sil',()=>{S.alarms=S.alarms.filter(x=>x!==a);save();alarmList()}))));
 d.append(el('div',{className:'acts'},btn('+ Yeni alarm',()=>alarmDialog()),btn('Kapat',closeKd)))})}
function fireAlarm(a){if(host)post({type:'alarm',title:a.title,text:a.text||'',id:a.id});else{try{const c=new AudioContext(),o=c.createOscillator();o.connect(c.destination);o.start();setTimeout(()=>o.stop(),500)}catch(e){}toast('⏰ '+a.title)}
 if(a.rep){const n=new Date(a.at);if(a.rep==='d')n.setDate(n.getDate()+1);else if(a.rep==='w')n.setDate(n.getDate()+7);else n.setMonth(n.getMonth()+1);a.at=n.getTime()}else a.done=true;save()}
function alarmAction(d){S_ensure();const id=String(d.id||'');let a=S.alarms.find(x=>x.id===id);
 if(!a&&id.startsWith('t:'))a={id:uid(),title:id.slice(2),text:'',at:0};
 if(d.action==='snooze'){const at=Date.now()+(+d.mins||5)*60000;if(S.alarms.includes(a)){a.at=at;a.done=false}else{a.at=at;S.alarms.push(a)}save()}
 else if(d.action==='open'&&a&&a.page&&byId(a.page)){post({type:'showPage'});openPage(a.page)}
 else if(d.action==='open')post({type:'showPage'})}
setInterval(()=>{if(!S||!S.alarms)return;const now=Date.now();S.alarms.filter(a=>!a.done&&a.at<=now).forEach(a=>{if(now-a.at>864e5&&!a.rep){a.done=true;return}fireAlarm(a)})},15000);
window.alarmDialog=alarmDialog;window.alarmList=alarmList;

// ---- menüler ----
{const o=MENUS['Oluştur'],s=MENUS['Sistem'];
 MENUS['Oluştur']=()=>[...o(),0,['Alarm / pop-up not…',()=>alarmDialog()],['Alarmlarım',alarmList]];
 MENUS['Sistem']=()=>[...s(),0,['Sağ tık · Tarayıcı eklentisi · Pano…',extHelp],['Yapay zekâ anahtarı…',aiSettings]]}
