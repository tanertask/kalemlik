// 1.12 A: simge kütüphanesi (Lucide, 2000+ simge), stiller ve tek tek kişiselleştirme
(function(){
const K=()=>{S.ikset=S.ikset||{};S.ikset.o=S.ikset.o||{};return S.ikset};
const PAL=['#E8590C','#2F5BD0','#2F9E6E','#7048E8','#D6336C','#F08C00','#0C8599','#C92A2A','#5C940D','#364FC7','#AE3EC9','#1098AD'];
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const STYLES=[['cizgi','Düz çizgi'],['ince','İnce çizgi'],['kalin','Kalın çizgi'],['ciftton','Çift ton'],['karalama','El çizimi'],['tebesir','Tebeşir (koyu zemin)'],['rozet','Renkli rozet'],['golge','Uzun gölgeli rozet'],['emoji','Emoji']];
const EMO={'house':'🏠','zap':'⚡','bookmark':'🔖','calendar':'📅','list-checks':'✅','file-text':'📄','pen-tool':'🖊️','kanban':'📌','star':'⭐','trash-2':'🗑️','image':'🖼️','mic':'🎙️','link':'🔗','search':'🔍','plus':'➕','x':'❌','settings':'⚙️','map':'🗺️','book-open':'📖','bell':'🔔','lightbulb':'💡','printer':'🖨️','palette':'🎨','sticky-note':'🗒️','folder':'📁','archive':'🗃️','clock':'🕒','tag':'🏷️','pencil':'✏️','pen-line':'✏️','eraser':'🧽','undo-2':'↩️','redo-2':'↪️','heart':'❤️','mail':'✉️','trending-up':'📈','scan-text':'🔎','ruler':'📏','flag':'🚩','target':'🎯','lock':'🔒','download':'⬇️','upload':'⬆️','camera':'📷','music':'🎵','globe':'🌐'};
function wrap(n,o,K){
 const st=(o&&o.s)||K.st||'cizgi',col=(o&&o.c)||K.c||'';
 const inner=(o&&o.m)||(typeof IK!=='undefined'&&IK[n])||'';
 const emo=(o&&o.e)||(st==='emoji'&&EMO[n]);
 if(emo)return `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="19" font-size="19" text-anchor="middle">${emo}</text></svg>`;
 const c=col==='rainbow'?PAL[hash(n)%PAL.length]:(col||'currentColor');
 const base='viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
 if(st==='rozet'||st==='golge'){
  const bg=(o&&o.c)||(K.c&&K.c!=='rainbow'&&K.c)||PAL[hash(n)%PAL.length];
  let sh='';if(st==='golge'){for(let i=1;i<=9;i++)sh+=`<g transform="translate(${5+i*.75} ${5+i*.75}) scale(.58)" stroke="#000" stroke-opacity=".22" stroke-width="3.2" fill="none">${inner}</g>`;sh=`<g clip-path="url(#kcl)">${sh}</g>`}
  return `<svg class="ic ic-b" ${base}><circle cx="12" cy="12" r="12" fill="${bg}"/>${sh}<g transform="translate(5 5) scale(.58)" fill="none" stroke="#fff" stroke-width="2.6">${inner}</g></svg>`}
 if(st==='tebesir')return `<svg class="ic ic-d" ${base} fill="none" stroke="${col&&col!=='rainbow'?c:'#F4F7FF'}" stroke-width="2.2">${inner}</svg>`;
 if(st==='karalama')return `<svg class="ic ic-d" ${base} fill="none" stroke="${c}" stroke-width="2.2">${inner}</svg>`;
 if(st==='ciftton')return `<svg class="ic" ${base} fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2">${inner}</svg>`;
 const w=st==='ince'?1.25:st==='kalin'?2.9:2;
 return `<svg class="ic" ${base} fill="none" stroke="${c}" stroke-width="${w}">${inner}</svg>`;
}
const old=svg;
const tag=(n,h)=>typeof h==='string'?h.replace('<svg','<svg data-n="'+String(n).replace(/"/g,'')+'"'):h;
svg=function(n){try{if(typeof S==='undefined'||!S||!S.ikset)return tag(n,old(n));const k=S.ikset,o=k.o&&k.o[n];if(!o&&!k.st&&!k.c)return tag(n,old(n));return tag(n,wrap(n,o,k))}catch(e){return tag(n,old(n))}};
window.refreshIcons=function(){document.querySelectorAll('svg.ic[data-n]').forEach(e=>{if(e.closest('#kdlg'))return;const n=e.getAttribute('data-n');const t=document.createElement('template');t.innerHTML=svg(n);const ne=t.content.firstElementChild;if(ne&&e.parentNode&&!e.hasAttribute('data-keep'))e.replaceWith(ne)})};
// ortak tanımlar: karalama filtresi + gölge kırpma
{const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.setAttribute('width','0');d.setAttribute('height','0');d.style.position='absolute';
 d.innerHTML='<defs><filter id="kdood" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.7"/></filter><clipPath id="kcl" clipPathUnits="userSpaceOnUse"><circle cx="12" cy="12" r="12"/></clipPath></defs>';document.body.append(d);
 const st=document.createElement('style');st.textContent='svg.ic-d{filter:url(#kdood)}svg.ic-b{border-radius:50%}';document.head.append(st)}

// --- Lucide verisi (yüklenince) ---
let LU=null;
const TR={ev:'home house',ana:'home',kitap:'book',kitaplık:'library',takvim:'calendar',tarih:'calendar date',saat:'clock',zaman:'clock timer',kalp:'heart',yıldız:'star',para:'coin wallet banknote dollar',cüzdan:'wallet',araba:'car',otobüs:'bus',uçak:'plane',tren:'train',bisiklet:'bike',harita:'map',konum:'map-pin location',yer:'map-pin',not:'note sticky-note',defter:'notebook',kalem:'pencil pen',silgi:'eraser',boya:'paint brush palette',renk:'palette',resim:'image',fotoğraf:'camera image',kamera:'camera video',video:'video film',müzik:'music',ses:'volume mic',mikrofon:'mic',telefon:'phone smartphone',bilgisayar:'laptop monitor computer',ekran:'monitor',klavye:'keyboard',fare:'mouse',yazıcı:'printer',dosya:'file',klasör:'folder',arşiv:'archive',çöp:'trash',sil:'trash delete',ekle:'plus add',artı:'plus',eksi:'minus',kapat:'x close',tamam:'check',onay:'check',arama:'search',ara:'search',büyüteç:'search zoom',ayar:'settings sliders',dişli:'settings cog',kilit:'lock',anahtar:'key',güvenlik:'shield',kalkan:'shield',bildirim:'bell',zil:'bell',uyarı:'alert triangle',bilgi:'info',soru:'help circle',mesaj:'message',yorum:'message comment',posta:'mail',mektup:'mail',paylaş:'share',bağlantı:'link',zincir:'link',bayrak:'flag',hedef:'target',ödül:'award trophy',kupa:'trophy',fikir:'lightbulb',ampul:'lightbulb',güneş:'sun',ay:'moon',bulut:'cloud',yağmur:'cloud-rain',kar:'snowflake',ateş:'flame',alev:'flame',su:'droplet',yaprak:'leaf',ağaç:'tree',çiçek:'flower',hayvan:'paw-print',kedi:'cat',köpek:'dog',kuş:'bird',balık:'fish',yemek:'utensils',kahve:'coffee',çay:'cup-soda coffee',alışveriş:'shopping-cart bag',sepet:'shopping-basket',çanta:'briefcase bag',okul:'school graduation',öğrenci:'graduation-cap',mezuniyet:'graduation-cap',öğretmen:'presentation',sağlık:'heart-pulse stethoscope',doktor:'stethoscope',ilaç:'pill',spor:'dumbbell',futbol:'goal',oyun:'gamepad',zar:'dice',kutu:'box package',paket:'package',hediye:'gift',balon:'party-popper',kalabalık:'users',kişi:'user',insan:'user',grup:'users',takım:'users',liste:'list',görev:'list-checks check-square',grafik:'chart bar-chart line-chart',istatistik:'chart',analiz:'chart',tablo:'table',hesap:'calculator',hesap_makinesi:'calculator',makas:'scissors',cetvel:'ruler',pergel:'compass',tasarım:'pen-tool drafting-compass',çizim:'pen-tool brush',şekil:'shapes square circle triangle',daire:'circle',kare:'square',üçgen:'triangle',ok:'arrow',yukarı:'arrow-up chevron-up',aşağı:'arrow-down chevron-down',sol:'arrow-left chevron-left',sağ:'arrow-right chevron-right',yenile:'refresh rotate',geri:'undo arrow-left',ileri:'redo arrow-right',indir:'download',yükle:'upload',kaydet:'save',yazdır:'printer',kopyala:'copy',yapıştır:'clipboard',kes:'scissors',taşı:'move',döndür:'rotate',büyüt:'maximize zoom-in',küçült:'minimize zoom-out',göz:'eye',gizle:'eye-off',kitapçık:'book-open',oku:'book-open',yaz:'pen',metin:'type text',yazı:'type text',başlık:'heading',paragraf:'pilcrow',kalın:'bold',italik:'italic',altçizgi:'underline',hizala:'align',dil:'languages globe',dünya:'globe',internet:'globe wifi',wifi:'wifi',pil:'battery',elektrik:'zap plug',ışık:'lamp lightbulb',bina:'building',şehir:'building-2',köprü:'bridge',dağ:'mountain',deniz:'waves',plaj:'umbrella',çadır:'tent',kamp:'tent',seyahat:'plane luggage',valiz:'luggage',pasaport:'book-user',bilet:'ticket',otel:'hotel bed',yatak:'bed',uyku:'moon bed',alarm:'alarm-clock',kronometre:'timer',tarayıcı:'scan',barkod:'barcode',karekod:'qr-code',kredi:'credit-card',banka:'landmark',altın:'coins gem',elmas:'gem diamond',taç:'crown',büyü:'wand sparkles',pırıltı:'sparkles',robot:'bot',yapay:'bot brain',beyin:'brain',dna:'dna',atom:'atom',bilim:'flask-conical microscope',mikroskop:'microscope',teleskop:'telescope',roket:'rocket',uzay:'rocket orbit',kod:'code',terminal:'terminal',veri:'database',sunucu:'server',bulutdepo:'cloud-upload',senkron:'refresh-cw cloud',yedek:'archive save hard-drive',disk:'hard-drive save',usb:'usb',bluetooth:'bluetooth',kulaklık:'headphones',hoparlör:'speaker volume',radyo:'radio',tv:'tv',film:'film clapperboard',tiyatro:'drama',kitle:'users',bayan:'user',çocuk:'baby',yaşlı:'user',şapka:'hat-glasses',gözlük:'glasses',tişört:'shirt',ayakkabı:'footprints',diş:'tooth',kemik:'bone',el:'hand',parmak:'pointer',beğen:'thumbs-up',beğenme:'thumbs-down',gülümse:'smile',üzgün:'frown',kızgın:'angry',emoji:'smile',pin:'pin',raptiye:'pin',mıknatıs:'magnet',çivi:'pin',çekiç:'hammer',tamir:'wrench',anahtarlık:'key-round',tornavida:'screwdriver',testere:'saw',balta:'axe',bıçak:'knife',çatal:'utensils',şişe:'wine bottle',bira:'beer',pasta:'cake',elma:'apple',limon:'citrus',havuç:'carrot',pizza:'pizza',burger:'sandwich',dondurma:'ice-cream-cone'};
async function loadLU(){if(LU)return LU;try{LU=await (await fetch('lib/lucide.json')).json()}catch(e){LU={i:{},t:{}};try{toast('Simge kütüphanesi dosyası yüklenemedi.')}catch(_){}}return LU}
function searchLU(q){q=q.toLowerCase().trim();if(!q)return Object.keys(LU.i).slice(0,160);const words=q.split(/\s+/).flatMap(w=>[w,...((TR[w]||'').split(' ').filter(Boolean))]);
 const sc=[];for(const n in LU.i){let s=0;const hay=n+' '+(LU.t[n]||'');for(const w of words){if(n===w)s+=10;else if(n.includes(w))s+=5;else if(hay.includes(w))s+=2}if(s)sc.push([s,n])}sc.sort((a,b)=>b[0]-a[0]||a[1].length-b[1].length);return sc.slice(0,200).map(x=>x[1])}
const EMOJI='😀😃😄😁😆😅😂🙂😉😊😍🥰😘😎🤓🤩🥳😴🤔😮😢😭😡🤯🥶🥵🙌👍👎👏🙏💪👀🧠❤️🧡💛💚💙💜🖤🤍💔💯🔥✨⭐🌟💫⚡☀️🌙☁️🌧️❄️🌈🌊🌸🌷🌹🌻🌳🌲🍀🍁🍎🍌🍇🍓🍉🍕🍔🍟🍩🎂☕🍵🍷🍺🏠🏢🏫🏥🏦⛪🚗🚌🚲✈️🚀⛵🚂📍🗺️🧭⏰⌛📅📆🗓️📌📎🖇️📏✂️🖊️✏️📝📒📓📔📕📗📘📙📚📖🔖🏷️📁📂🗂️🗃️🗑️📄📃📋📊📈📉💼🎒💡🔦🔑🔒🔓🔔🔕📣📢💬💭📧✉️📨📞📱💻🖥️⌨️🖱️🖨️💾📷🎥🎬🎵🎶🎤🎧🎮🕹️🎲🎯🏆🥇🏅🎁🎈🎉🎨🖌️🧩⚽🏀🏈⚾🎾🏐🏋️🚴🏊⛰️🏕️🏖️💰💵💶💷💳🪙💎⚙️🔧🔨🛠️🧰🧲🔬🔭💊🩺🧪🧬🔍🔎🧹🧺🛒🛍️🌐✅❌⭕❗❓⚠️🚫♻️➕➖➗✖️↩️↪️🔄🔁⬆️⬇️⬅️➡️🔗⛓️🎓👑🎭🧸🐱🐶🐦🐟🦋🐝'.match(/\p{Extended_Pictographic}(?:\uFE0F)?/gu)||[];

// --- arayüz ---
function swatches(cur,onpick){const w=el('div',{style:'display:flex;flex-wrap:wrap;gap:6px;align-items:center'});
 const mk=(v,t,bg)=>w.append(el('button',{title:t,style:`width:26px;height:26px;border-radius:50%;border:2px solid ${cur===v?'#000':'#ccc'};background:${bg};padding:0;margin:0`,onclick:()=>onpick(v)}));
 mk('','Varsayılan','linear-gradient(135deg,#888,#ddd)');PAL.forEach(c=>mk(c,c,c));mk('rainbow','Her simge ayrı renk','conic-gradient(#E8590C,#F08C00,#2F9E6E,#2F5BD0,#7048E8,#E8590C)');
 w.append(el('input',{type:'color',value:/^#/.test(cur||'')?cur:'#2F5BD0',title:'Özel renk',oninput:e=>onpick(e.target.value),style:'width:34px;height:28px;padding:0;margin:0'}));return w}
function tile(n,o,K,click,label){const b=el('button',{title:label||n,style:'display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px;margin:0;width:78px;height:70px;font-size:10px;overflow:hidden',onclick:click});const s=el('span',{style:'display:inline-flex;font-size:26px'});s.innerHTML=wrap(n,o,K).replace('class="ic','class="ic" style="width:26px;height:26px" data-x="');b.append(s,el('span',{textContent:label||n,style:'max-width:72px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis'}));return b}
let curT=null,inEdit=false;
function applyAndReload(){K().t=Date.now();save();const t=curT;
 if(inEdit){inEdit=false;try{closeKd()}catch(e){}setTimeout(()=>{try{refreshIcons()}catch(e){}},60);return}
 setTimeout(()=>{try{refreshIcons()}catch(e){}if(t&&t.isConnected)iconCenter(t);else if(!t){try{closeKd()}catch(e){}iconCenter()}},40)}
async function editIcon(n){
 if(curT){inEdit=true;window.__ret=()=>{inEdit=false;if(typeof openSettings==='function')openSettings('ik')}}
 const k=K(),cur=Object.assign({},k.o[n]||{});await loadLU();
 kd(d=>{
  d.style.maxWidth='760px';d.style.width='94vw';
  const prev=el('div',{style:'font-size:46px;display:inline-flex;margin:4px 14px 4px 0'}),upd=()=>{prev.innerHTML=wrap(n,cur,k).replace('class="ic','class="ic" style="width:48px;height:48px" data-x="')};
  const res=el('div',{style:'display:flex;flex-wrap:wrap;gap:4px;max-height:260px;overflow:auto;margin-top:8px'});
  const q=el('input',{placeholder:'Simge ara (ev, kitap, para, takvim… ya da İngilizce)',style:'width:100%'});
  const showLU=()=>{res.textContent='';searchLU(q.value).forEach(nm=>{const b=el('button',{title:nm,style:'width:46px;height:46px;padding:0;margin:0',onclick:()=>{cur.m=LU.i[nm];cur.e=null;cur.n=nm;upd()}});b.innerHTML=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:24px;height:24px">${LU.i[nm]}</svg>`;res.append(b)})};
  const showEmo=()=>{res.textContent='';EMOJI.forEach(e=>res.append(el('button',{textContent:e,style:'width:42px;height:42px;font-size:22px;padding:0;margin:0',onclick:()=>{cur.e=e;cur.m=null;upd()}})))};
  q.oninput=showLU;
  const stSel=el('select',{onchange:e=>{cur.s=e.target.value||null;upd()}},el('option',{value:'',textContent:'Genel stili kullan'}),...STYLES.map(([v,t])=>el('option',{value:v,textContent:t,selected:cur.s===v})));
  const colW=el('div');const drawCol=()=>{colW.textContent='';colW.append(swatches(cur.c||'',v=>{cur.c=v||null;upd();drawCol()}))};drawCol();
  d.append(el('h3',{textContent:'Simgeyi düzenle: '+n}),el('div',{style:'display:flex;align-items:center'},prev,el('div',{style:'flex:1'},el('div',{textContent:'Stil',style:'font-size:12px'}),stSel)),el('div',{textContent:'Renk',style:'font-size:12px;margin-top:8px'}),colW,
   el('div',{className:'acts',style:'margin-top:8px'},btn('Simge kütüphanesi',()=>{q.style.display='';showLU()}),btn('Emoji',()=>{q.style.display='none';showEmo()})),q,res,
   el('div',{className:'acts',style:'margin-top:10px'},btn('Kaydet',()=>{const o={};['m','e','c','s','n'].forEach(x=>{if(cur[x])o[x]=cur[x]});if(Object.keys(o).length)k.o[n]=o;else delete k.o[n];k.t=Date.now();applyAndReload()}),btn('Bu simgeyi sıfırla',()=>{delete k.o[n];k.t=Date.now();applyAndReload()}),btn('Vazgeç',()=>{closeKd();iconCenter()})));
  upd();showLU();
 });
}
async function iconCenter(target){
 await loadLU();const k=K();curT=target||null;if(target)target.textContent='';
 (target?(f=>f(target)):kd)(d=>{
  if(!target){d.style.maxWidth='860px';d.style.width='95vw';d.style.maxHeight='90vh';d.style.overflow='auto'}
  d.append(el('h3',{textContent:'🎨 Simge kütüphanesi ve kişiselleştirme'}),el('p',{style:'font-size:12px;color:var(--mut)',textContent:`${Object.keys(LU.i).length} simge hazır. Genel stili seçin, rengi belirleyin, sonra isterseniz tek tek simgeleri değiştirin. Değişiklikler anında uygulanır.`}));
  d.append(el('div',{textContent:'Genel stil',style:'font-weight:700;margin-top:6px'}));
  const sg=el('div',{style:'display:flex;flex-wrap:wrap;gap:8px;margin:6px 0'});
  const sample=['house','calendar','book-open','star','pen-line','bell','map','trash-2'].filter(x=>IK[x]);
  STYLES.forEach(([v,t])=>{const kk=Object.assign({},k,{st:v==='cizgi'?'':v});const b=el('button',{style:`padding:8px;margin:0;border:2px solid ${(k.st||'cizgi')===v?'var(--blue)':'var(--line)'};text-align:center`,onclick:()=>{k.st=v==='cizgi'?'':v;k.t=Date.now();applyAndReload()}});const row=el('div',{style:'display:flex;gap:4px;flex-wrap:wrap;width:132px'});row.innerHTML=sample.map(s=>wrap(s,null,{st:v,c:k.c}).replace('class="ic','class="ic" style="width:28px;height:28px" data-x="')).join('');b.append(row,el('div',{textContent:t,style:'font-size:12px;margin-top:4px'}));sg.append(b)});
  d.append(sg,el('div',{textContent:'Genel renk',style:'font-weight:700;margin-top:6px'}),swatches(k.c||'',v=>{k.c=v||'';k.t=Date.now();applyAndReload()}));
  d.append(el('div',{textContent:'Tek tek düzenle (bir simgeye tıklayın)',style:'font-weight:700;margin:12px 0 4px'}));
  const f=el('input',{placeholder:'Menüdeki simgelerde ara…',style:'width:100%'}),grid=el('div',{style:'display:flex;flex-wrap:wrap;gap:6px;margin-top:6px'});
  const rev={};Object.entries(MAP).forEach(([t,n])=>{(rev[n]=rev[n]||[]).push(t)});
  const draw=()=>{grid.textContent='';const w=f.value.toLowerCase();Object.keys(IK).filter(n=>!w||n.includes(w)||(rev[n]||[]).join(' ').toLowerCase().includes(w)).forEach(n=>grid.append(tile(n,k.o[n],k,()=>editIcon(n),((rev[n]||[])[0]||n).slice(0,14)+(k.o[n]?' ✎':''))))};f.oninput=draw;draw();
  d.append(f,grid,el('div',{className:'acts',style:'margin-top:12px'},btn('Tümünü sıfırla',()=>{if(confirm('Tüm simge ayarları sıfırlansın mı?')){S.ikset={t:Date.now()};applyAndReload()}}),target?'':btn('Kapat',closeKd)));
 });
}
window.iconCenter=iconCenter;
// başlangıçta S yüklenmeden dekore edilen simgeleri yeniden çiz
{let tries=0;const t=setInterval(()=>{if(++tries>60){clearInterval(t);return}if(typeof S==='undefined'||!S)return;clearInterval(t);if(!S.ikset||(!S.ikset.st&&!S.ikset.c&&!Object.keys(S.ikset.o||{}).length))return;
 try{document.querySelectorAll('button,.item,[data-mode]').forEach(b=>{const v=b.querySelector(':scope>svg.ic');if(v&&MAP[b.textContent.trim()])v.remove()});decorate()}catch(e){}},250)}
{const o=MENUS['Görünüm'];if(o)MENUS['Görünüm']=()=>[...o(),null,['🎨 Simge kütüphanesi',iconCenter]];const s=MENUS['Sistem'];if(s)MENUS['Sistem']=()=>[['🎨 Simge kütüphanesi ve kişiselleştirme',iconCenter],...s()]}
})();
