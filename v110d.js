// ===== 1.10d: Kitap listesi ayar paneli, Piyasa paneli =====
document.head.append(el('style',{textContent:`
#info.bookmode>*:not(.bookp){display:none!important}
.bookp{padding:4px 2px}.bookp h4{margin:12px 0 6px;font-size:11px;letter-spacing:.6px;color:var(--muted)}
.bookp .bar{height:8px;border-radius:6px;background:var(--line);overflow:hidden;margin:4px 0}.bookp .bar i{display:block;height:100%;background:linear-gradient(90deg,#5468E7,#2B8A3E)}
.bookp .brow{display:flex;gap:4px;align-items:center;padding:4px 0;border-bottom:1px solid var(--line)}.bookp .brow span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bookp .brow select{max-width:92px;font-size:12px}.bookp input,.bookp select{width:100%;box-sizing:border-box;margin:2px 0}.bookp .acts{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}
#editor[data-kf="Okunacak"] table[data-kl] tbody tr:not([data-st="Okunacak"]),#editor[data-kf="Okunuyor"] table[data-kl] tbody tr:not([data-st="Okunuyor"]),#editor[data-kf="Okundu"] table[data-kl] tbody tr:not([data-st="Okundu"]){display:none}
#mkw{position:fixed;inset:0;z-index:250;background:var(--bg);display:flex;flex-direction:column;color:var(--ink)}
#mkw .tb{display:flex;gap:8px;align-items:center;padding:10px 14px;background:var(--panel);border-bottom:1px solid var(--line);flex-wrap:wrap}
#mkw .bd{flex:1;overflow:auto;padding:16px}
#mkw .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px}
#mkw .card{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:12px;position:relative}
#mkw .card h5{margin:0;font-size:13px;color:var(--muted);font-weight:600}#mkw .card .v{font-size:28px;font-weight:800;letter-spacing:-.5px;margin:2px 0}
#mkw .card .x{position:absolute;right:8px;top:6px;display:flex;gap:2px}#mkw .card .x button{border:0;background:none;color:var(--muted);padding:2px 5px;box-shadow:none}
#mkw .up{color:#2a9d4a}#mkw .dn{color:#d33}#mkw input,#mkw select{background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:5px 7px}
#mkw .foot{color:var(--muted);font-size:12px;margin-top:14px}
`}));
// ---------- Kitap listesi ayar paneli ----------
const BST=['Okunacak','Okunuyor','Okundu'];
function bookStat(){return bookRows().map(tr=>{const c=[...tr.children].map(x=>x.textContent.trim());tr.dataset.st=c[3]||'Okunacak';return{tr,title:c[1],author:c[2],st:c[3]||'Okunacak',rate:(c[6]||'').split('★').length-1,start:c[4],end:c[5]}})}
function bookPanelDraw(box){box.textContent='';const rows=bookStat(),n=rows.length,cnt=s=>rows.filter(r=>r.st===s).length,done=cnt('Okundu');
 const ed=$('#editor');const redo=()=>{edCh();bookPanelDraw(box)};
 box.append(el('h4',{textContent:'📚 KİTAP LİSTESİ'}),el('div',{textContent:n+' kitap · '+cnt('Okunacak')+' okunacak · '+cnt('Okunuyor')+' okunuyor · '+done+' okundu',style:'font-size:13px'}),el('div',{className:'bar'},el('i',{style:'width:'+(n?Math.round(done/n*100):0)+'%'})),el('small',{style:'color:var(--muted)',textContent:'İlerleme: %'+(n?Math.round(done/n*100):0)}));
 // filtre
 box.append(el('h4',{textContent:'GÖSTER'}));const fs=el('select',{onchange:e=>{if(e.target.value)ed.dataset.kf=e.target.value;else delete ed.dataset.kf}},el('option',{value:'',textContent:'Tüm kitaplar'}),...BST.map(s=>el('option',{value:s,textContent:s,selected:ed.dataset.kf===s})));box.append(fs);
 // sırala
 box.append(el('h4',{textContent:'SIRALA'}),el('div',{className:'acts'},...[['Ada göre',r=>r.sort((a,b)=>a.title.localeCompare(b.title,'tr'))],['Yazara göre',r=>r.sort((a,b)=>a.author.localeCompare(b.author,'tr'))],['Puana göre',r=>r.sort((a,b)=>b.rate-a.rate)],['Duruma göre',r=>r.sort((a,b)=>BST.indexOf(a.st)-BST.indexOf(b.st))]].map(([l,f])=>btn(l,()=>{const tb=bookTbl().querySelector('tbody');f(bookStat()).forEach(r=>tb.append(r.tr));redo()}))));
 // kitapları yönet
 box.append(el('h4',{textContent:'KİTAPLARI YÖNET'}));
 const lst=el('div',{style:'max-height:260px;overflow:auto'});if(!n)lst.append(el('small',{style:'color:var(--muted)',textContent:'Listede kitap yok.'}));
 rows.forEach(r=>lst.append(el('div',{className:'brow'},el('span',{title:r.title+(r.author?' — '+r.author:''),textContent:r.title||'(adsız)'}),
  el('select',{onchange:e=>{const tr=r.tr,v=e.target.value,dt=new Date().toLocaleDateString('tr-TR');tr.children[3].textContent=v;if(v==='Okundu'&&tr.children[5]&&!tr.children[5].textContent.trim())tr.children[5].textContent=dt;if(v==='Okunuyor'&&tr.children[4]&&!tr.children[4].textContent.trim())tr.children[4].textContent=dt;redo()}},...BST.map(s=>el('option',{textContent:s,selected:s===r.st}))),
  el('button',{textContent:'✕',title:'Kitabı listeden çıkar',style:'padding:2px 6px',onclick:()=>{r.tr.remove();redo();toast('Kitap çıkarıldı.')}}))));box.append(lst);
 const t=el('input',{placeholder:'Kitap adı'}),a=el('input',{placeholder:'Yazar (isteğe bağlı)'}),s=el('select',{},...BST.map(x=>el('option',{textContent:x}))),msg=el('small',{style:'color:var(--muted)'});
 const add=async()=>{if(!t.value.trim())return;msg.textContent='Kapak aranıyor…';const r=await findBook(t.value.trim(),a.value.trim()),dt=new Date().toLocaleDateString('tr-TR');
  bookTbl().querySelector('tbody').insertAdjacentHTML('beforeend',bookRow({title:r?.title||t.value.trim(),author:r?.author||a.value.trim(),cover:r?.cover||'',status:s.value,start:s.value!=='Okunacak'?dt:'',end:s.value==='Okundu'?dt:''}));redo()};
 t.onkeydown=a.onkeydown=e=>{if(e.key==='Enter')add()};
 box.append(el('h4',{textContent:'KİTAP EKLE'}),t,a,s,el('div',{className:'acts'},btn('＋ Ekle',add)),msg,
  el('h4',{textContent:'TOPLU İŞLEMLER'}),el('div',{className:'acts'},btn('Okunanları çıkar',()=>{if(!done)return;if(confirm(done+' okunmuş kitap listeden çıkarılsın mı?')){rows.filter(r=>r.st==='Okundu').forEach(r=>r.tr.remove());redo()}}),btn('Listeyi temizle',()=>{if(n&&confirm('Listedeki tüm kitaplar çıkarılsın mı? (Liste sayfası kalır)')){rows.forEach(r=>r.tr.remove());redo()}}),btn('CSV indir',()=>{const q=v=>'"'+String(v||'').replace(/"/g,'""')+'"';const csv='\ufeffkitap;yazar;durum;başladı;bitirdi;puan\n'+rows.map(r=>[r.title,r.author,r.st,r.start,r.end,r.rate].map(q).join(';')).join('\n');el('a',{href:URL.createObjectURL(new Blob([csv],{type:'text/csv'})),download:'kitap-listesi.csv'}).click()}),btn('Yeni kitap listesi',newBookList)))}
window.bookPanelDraw=bookPanelDraw;
{const o=panel;panel=function(){o.apply(this,arguments);const box=$('#info');if(!box)return;box.querySelector('.bookp')?.remove();const pg=page(),has=!!(pg&&!pg.enc&&['yazi','belge'].includes(view.mode)&&/data-kl=/.test(pg.html||'')&&bookTbl());box.classList.toggle('bookmode',has);if(!has){delete $('#editor').dataset.kf;return}box.hidden=false;const bp=el('div',{className:'bookp'});box.prepend(bp);bookPanelDraw(bp)}}
{const m=MENUS['Düzenle'];MENUS['Düzenle']=()=>m().map(x=>x&&x[0]==='📚 Kitap ekle / çıkar…'?['📚 Kitapları yönet (sağ panel)',()=>{const b=$('#info');b.hidden=false;panel();if(!bookTbl())bookManager()}]:x)}
window.bookManager=(o=>function(){if(bookTbl()&&$('#info').classList.contains('bookmode')){$('#info').hidden=false;panel();toast('Kitapları sağ paneldeki “Kitapları yönet” bölümünden ekleyip çıkarabilirsiniz.');return}return o.apply(this,arguments)})(bookManager);
// ---------- Piyasa paneli ----------
const MKDEF=[{id:'usdtry',kind:'fx',a:'USD',b:'TRY'},{id:'eurtry',kind:'fx',a:'EUR',b:'TRY'},{id:'gbptry',kind:'fx',a:'GBP',b:'TRY'},{id:'eurusd',kind:'fx',a:'EUR',b:'USD'},{id:'xauusd',kind:'metal',a:'XAU',b:'USD',label:'Altın (ons)'},{id:'gramtry',kind:'gram',a:'XAU',b:'TRY',label:'Gram altın'},{id:'xagusd',kind:'metal',a:'XAG',b:'USD',label:'Gümüş (ons)'},{id:'btcusd',kind:'crypto',a:'BTC',b:'USD'},{id:'ethusd',kind:'crypto',a:'ETH',b:'USD'}];
const MK=()=>{if(!S.mk){S.mk={items:MKDEF.map(x=>({...x})),hist:{},alerts:{},upd:0};const f=S.fx&&S.fx.rows;if(f&&f.length)S.mk.hist.usdtry=f.map(r=>({t:r.t,v:r.v}));}const m=S.mk;m.hist=m.hist||{};m.alerts=m.alerts||{};m.items=m.items||[];return m};
const GECKO={BTC:'bitcoin',ETH:'ethereum',SOL:'solana',XRP:'ripple',BNB:'binancecoin',DOGE:'dogecoin',ADA:'cardano',AVAX:'avalanche-2',LTC:'litecoin',TRX:'tron',DOT:'polkadot'};
const jget=async u=>{const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw new Error(r.status);return r.json()};
async function mkFiat(){try{const j=await jget('https://open.er-api.com/v6/latest/USD');if(j.rates&&j.rates.TRY)return j.rates}catch(e){}
 try{const j=await jget('https://api.frankfurter.app/latest?from=USD');if(j.rates){j.rates.USD=1;return j.rates}}catch(e){}return null}
async function mkUsd(sym){try{const j=await jget('https://api.gold-api.com/price/'+sym);if(j&&j.price>0)return +j.price}catch(e){}
 if(GECKO[sym]){try{const j=await jget('https://api.coingecko.com/api/v3/simple/price?ids='+GECKO[sym]+'&vs_currencies=usd');const v=j[GECKO[sym]]&&j[GECKO[sym]].usd;if(v>0)return v}catch(e){}}return null}
const mkLabel=i=>i.label||(i.a+'/'+i.b);
const mkFmt=(v,i)=>v==null?'—':v.toLocaleString('tr-TR',{maximumFractionDigits:v>=1000?2:v>=10?3:4,minimumFractionDigits:v>=100?2:0})+' '+({TRY:'₺',USD:'$',EUR:'€',GBP:'£'}[i.b]||i.b);
async function marketRefresh(quiet){const m=MK();const rates=await mkFiat();const px={};const need=[...new Set(m.items.filter(i=>i.kind!=='fx').map(i=>i.a))];
 await Promise.all(need.map(async s=>{px[s]=await mkUsd(s)}));let ok=0;const now=Date.now();
 m.items.forEach(i=>{let v=null;try{if(i.kind==='fx'&&rates&&rates[i.a]&&rates[i.b])v=rates[i.b]/rates[i.a];
  else if(i.kind==='metal'||i.kind==='crypto'){if(px[i.a]){v=i.b==='USD'?px[i.a]:rates&&rates[i.b]?px[i.a]*rates[i.b]:null}}
  else if(i.kind==='gram'&&px[i.a]){const usd=px[i.a]/31.1035;v=i.b==='USD'?usd:rates&&rates[i.b]?usd*rates[i.b]:null}}catch(e){}
  if(v>0){ok++;const h=m.hist[i.id]=m.hist[i.id]||[],l=h[h.length-1];if(!l||now-l.t>5*60e3||Math.abs(l.v-v)/l.v>.0005){h.push({t:now,v});if(h.length>500)h.splice(0,h.length-500)}i.last=v;i.lt=now}});
 m.upd=now;save();if(!ok){if(!quiet)toast('Piyasa verisi alınamadı (internet gerekir). Değerleri elle girebilirsiniz.');return false}
 m.items.forEach(i=>{const al=m.alerts[i.id];if(!al||i.last==null)return;if(al.hi&&i.last>=al.hi)toast('📈 '+mkLabel(i)+' '+mkFmt(i.last,i)+' — üst eşik aşıldı');if(al.lo&&i.last<=al.lo)toast('📉 '+mkLabel(i)+' '+mkFmt(i.last,i)+' — alt eşiğin altında')});return true}
window.mkAuto=()=>{const m=MK();if(!m.upd||Date.now()-m.upd>3*3600e3)marketRefresh(true)};
function mkChange(i){const h=MK().hist[i.id]||[];if(h.length<2)return null;const last=h[h.length-1],cut=last.t-24*3600e3;let ref=h[0];for(const p of h){if(p.t<=cut)ref=p;else break}if(ref===last)ref=h[h.length-2];return(last.v-ref.v)/ref.v*100}
function marketScreen(){document.getElementById('mkw')?.remove();document.getElementById('fxw')?.remove();const w=el('div',{id:'mkw'});document.body.append(w);let timer=null;const m=MK();
 const close=()=>{clearInterval(timer);w.remove()};
 const draw=()=>{w.textContent='';
  const auto=el('input',{type:'checkbox',checked:!!m.auto,onchange:e=>{m.auto=e.target.checked;save();arm()}});
  w.append(el('div',{className:'tb'},el('b',{style:'font-size:18px',textContent:'📈 Piyasa paneli'}),btn('🔄 Yenile',async()=>{toast('Veriler alınıyor…');if(await marketRefresh())toast('Güncellendi.');draw()}),el('label',{style:'font-size:13px'},auto,' 5 dakikada bir yenile'),btn('＋ Sembol ekle',addDlg),btn('⇄ Çevirici',convDlg),btn('CSV',csv),el('span',{style:'flex:1'}),btn('🏠 Ana sayfa',()=>{close();setMode('ana')}),btn('Kapat',close)));
  const g=el('div',{className:'grid'});
  m.items.forEach(i=>{const h=m.hist[i.id]||[],ch=mkChange(i);const card=el('div',{className:'card'},el('h5',{textContent:mkLabel(i)+(i.kind==='gram'?' ('+i.b+'/g)':'')}),
   el('div',{className:'v',textContent:mkFmt(i.last!=null?i.last:(h.length?h[h.length-1].v:null),i)}),
   el('div',{className:ch==null?'':ch>=0?'up':'dn',textContent:ch==null?'—':(ch>=0?'▲ ':'▼ ')+Math.abs(ch).toFixed(2)+'% (24 sa)'}));
   card.append(fxSpark(h.slice(-60).map(r=>({v:r.v}))),el('small',{style:'color:var(--muted)',textContent:i.lt?new Date(i.lt).toLocaleString('tr-TR'):'henüz veri yok'}));
   card.append(el('div',{className:'x'},el('button',{title:'Elle değer gir',textContent:'✎',onclick:async()=>{const v=await ask(mkLabel(i)+' değeri',{value:i.last||''});const n=parseFloat(String(v||'').replace(',','.'));if(n>0){i.last=n;i.lt=Date.now();(m.hist[i.id]=m.hist[i.id]||[]).push({t:Date.now(),v:n});save();draw()}}}),
    el('button',{title:'Uyarı eşiği',textContent:'🔔',onclick:()=>alertDlg(i)}),el('button',{title:'Listeden çıkar',textContent:'✕',onclick:()=>{if(confirm(mkLabel(i)+' listeden çıkarılsın mı?')){m.items=m.items.filter(x=>x!==i);save();draw()}}})));
   const al=m.alerts[i.id];if(al&&(al.hi||al.lo))card.append(el('small',{style:'display:block;color:var(--muted)',textContent:'🔔 '+(al.lo?'≤ '+al.lo:'')+(al.lo&&al.hi?' · ':'')+(al.hi?'≥ '+al.hi:'')}));g.append(card)});
  if(!m.items.length)g.append(el('p',{textContent:'Liste boş. “＋ Sembol ekle” ile izlemek istediğiniz pariteyi ekleyin.'}));
  w.append(el('div',{className:'bd'},g,el('div',{className:'foot',textContent:'Veriler ücretsiz kaynaklardan (open.er-api.com, gold-api.com, CoinGecko) çekilir; gecikmeli olabilir ve yatırım tavsiyesi değildir. Hisse/BIST verisi desteklenmez. Gram altın = ons fiyatı ÷ 31,1035 × kur.'+(m.upd?' Son yenileme: '+new Date(m.upd).toLocaleString('tr-TR'):'')})))};
 function arm(){clearInterval(timer);if(m.auto)timer=setInterval(async()=>{if(await marketRefresh(true))draw()},300000)}
 function addDlg(){kd(d=>{d.append(el('h3',{textContent:'Sembol ekle'}));const k=fld(d,'Tür',el('select',{},...[['fx','Döviz çifti (örn. USD → TRY)'],['metal','Değerli maden (XAU altın, XAG gümüş, XPT platin, XPD paladyum)'],['gram','Gram altın / gümüş'],['crypto','Kripto para (BTC, ETH, SOL…)']].map(([v,n])=>el('option',{value:v,textContent:n})))),a=fld(d,'Varlık / ilk para birimi',el('input',{value:'USD'})),b=fld(d,'Karşılık para birimi',el('input',{value:'TRY'}));
  k.onchange=()=>{const v=k.value;a.value=v==='fx'?'USD':v==='metal'||v==='gram'?'XAU':'BTC';b.value=v==='fx'||v==='gram'?'TRY':'USD'};
  d.append(el('div',{className:'acts'},btn('Ekle',async()=>{const A=a.value.trim().toUpperCase(),B=b.value.trim().toUpperCase();if(!A||!B)return;const id=k.value+A+B+Date.now().toString(36).slice(-3);m.items.push({id,kind:k.value,a:A,b:B,label:k.value==='gram'?(A==='XAU'?'Gram altın':A==='XAG'?'Gram gümüş':'Gram '+A):''});save();closeKd();draw();toast('Eklendi. “Yenile” ile değeri alın.')}),btn('Vazgeç',closeKd)))})}
 function alertDlg(i){kd(d=>{d.append(el('h3',{textContent:'🔔 '+mkLabel(i)+' uyarısı'}));const al=m.alerts[i.id]||{};const hi=fld(d,'Bu değerin ÜSTÜNE çıkarsa bildir',el('input',{type:'number',step:'any',value:al.hi||''})),lo=fld(d,'Bu değerin ALTINA inerse bildir',el('input',{type:'number',step:'any',value:al.lo||''}));d.append(el('div',{className:'acts'},btn('Kaydet',()=>{m.alerts[i.id]={hi:+hi.value||0,lo:+lo.value||0};save();closeKd();draw()}),btn('Vazgeç',closeKd)))})}
 function convDlg(){kd(d=>{d.append(el('h3',{textContent:'⇄ Para çevirici'}));const amt=fld(d,'Miktar',el('input',{type:'number',value:'100'})),a=fld(d,'Kaynak (kod)',el('input',{value:'USD'})),b=fld(d,'Hedef (kod)',el('input',{value:'TRY'})),out=el('p',{style:'font-size:20px;font-weight:700'});d.append(out,el('div',{className:'acts'},btn('Çevir',async()=>{out.textContent='…';const r=await mkFiat();const A=a.value.trim().toUpperCase(),B=b.value.trim().toUpperCase();if(!r||!r[A]||!r[B]){out.textContent='Kur alınamadı.';return}out.textContent=(+amt.value*r[B]/r[A]).toLocaleString('tr-TR',{maximumFractionDigits:4})+' '+B}),btn('Kapat',closeKd)))})}
 function csv(){const rows=[];m.items.forEach(i=>(m.hist[i.id]||[]).forEach(p=>rows.push([new Date(p.t).toISOString(),mkLabel(i),p.v])));el('a',{href:URL.createObjectURL(new Blob(['tarih;sembol;değer\n'+rows.map(r=>r.join(';')).join('\n')],{type:'text/csv'})),download:'piyasa-gecmisi.csv'}).click()}
 draw();arm();if(!m.upd||Date.now()-m.upd>10*60e3)marketRefresh(true).then(()=>{if(document.getElementById('mkw'))draw()})}
window.marketScreen=marketScreen;fxScreen=marketScreen;
// başlık etiketleri
{const o=renderAgenda;renderAgenda=function(){o.apply(this,arguments);const b=document.querySelector('#agenda .tools [data-fx]');if(b){b.textContent='📈 Piyasa';b.title='Döviz, altın, kripto takibi'}}}
{const o=MENUS['Sistem'];MENUS['Sistem']=()=>o().map(x=>x&&/TL–Dolar/.test(x[0])?['📈 Piyasa paneli (döviz, altın, kripto)',marketScreen]:x)}
