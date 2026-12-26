// 1.12.1: tek Ayarlar panosu, menü sadeleştirme, piyasa şeridi ajandada
(function(){
const find=(menu,re)=>{try{const x=(MENUS[menu]()||[]).find(i=>i&&re.test(i[0]));return x&&x[1]}catch(e){return null}};
const run=(menu,re)=>()=>{const f=find(menu,re);if(f){closeKd&&closeKd();setTimeout(f,60)}else toast('Bu ayar bu cihazda yok.')};
// özgün menü öğelerini ayar sayfası kurulmadan ÖNCE yakala (menüler sonra sadeleşecek)
const ORIG={Gorunum:MENUS['Görünüm'],Sistem:MENUS['Sistem']};
const fnOf=(k,re)=>{try{const x=(ORIG[k]()||[]).find(i=>i&&re.test(i[0]));return x&&x[1]}catch(e){return null}};
const go=(k,re)=>()=>{const f=fnOf(k,re);if(!f){toast('Bu ayar bu cihazda yok.');return}closeKd();setTimeout(f,60)};
const L=()=>{S.ui=S.ui||{};S.ui.look=S.ui.look||{};return S.ui.look};
const row=(t,c,sub)=>el('div',{style:'display:flex;gap:10px;align-items:center;justify-content:space-between;padding:9px 2px;border-bottom:1px solid var(--line)'},el('div',{style:'flex:1'},el('div',{textContent:t,style:'font-weight:600'}),sub?el('div',{textContent:sub,style:'font-size:12px;color:var(--muted)'}):''),c);
const chk=(v,f)=>el('input',{type:'checkbox',checked:!!v,style:'width:20px;height:20px',onchange:e=>f(e.target.checked)});
const sel=(opts,v,f)=>el('select',{onchange:e=>f(e.target.value)},...opts.map(([k,t])=>el('option',{value:k,textContent:t,selected:k===v})));
const act=(t,f,primary)=>{const b=btn(t,f);if(primary)b.classList.add('on');return b};
const TABS=[
 ['gor','🎨 Görünüm',b=>{
   const old=document.getElementById('lookp');if(old)old.remove();
   window.__lookSect='gor';try{openLook()}catch(e){}window.__lookSect=null;
   const p=document.getElementById('lookp');
   if(p){p.style.cssText='position:static;width:auto;max-height:none;box-shadow:none;border:0;padding:0;background:transparent;right:auto;top:auto';const h3=p.querySelector('h3');h3&&h3.remove();b.append(p)}
   b.append(row('Liste görünümü',sel([['min','Minimal'],['det','Ayrıntılı'],['takvim','Takvim']],S.ui.list||'min',v=>{S.ui.list=v;save();show()})));
   window.__gorExtra&&window.__gorExtra(b,row,act,chk,sel);
   {const h=el('div');b.append(el('h5',{textContent:'SİMGE MERKEZİ',style:'margin:14px 0 4px;color:var(--muted);font-size:11px;letter-spacing:.08em'}),h);try{iconCenter(h)}catch(e){h.append(el('p',{textContent:'Simge merkezi açılamadı: '+e.message}))}}
 }],
 ['duz','🧩 Paneller',b=>{
   b.append(row('Alt panel',chk(!S.ui.off.dock,()=>{toggleMod('dock')}),'Görevler / Ekler / Koleksiyon şeridi'));
   b.append(row('Sağ panel',chk(!S.ui.off.right,()=>{toggleMod('right')})));
   b.append(row('Bölümler',act('Aç / kapat…',go('Sistem',/Bölümleri/)),'Ajanda, Pano, Harita, Kütüphane… hangi bölümler görünsün'));
   b.append(row('Bölünmüş ekran',act('Aç / kapat',()=>{closeKd();toggleSplit()})));
   b.append(row('Odak modu',act('Aç / kapat',()=>{closeKd();document.body.classList.toggle('focus')}),'Sağ üstteki Odak düğmesiyle de açılır'));
   {const old=document.getElementById('lookp');if(old)old.remove();window.__lookSect='panel';try{openLook()}catch(e){}window.__lookSect=null;const p=document.getElementById('lookp');if(p){p.style.cssText='position:static;width:auto;max-height:none;box-shadow:none;border:0;padding:0;background:transparent;right:auto;top:auto';const h3=p.querySelector('h3');h3&&h3.remove();b.append(p)}}
 }],
 ['sen','☁ Senkron',b=>{
   try{b.append(window.__accountsBox())}catch(e){b.append(row('Google Drive senkron',act('Ayarlar ve bağlantı',go('Sistem',/Google senkron/),1)))}
   b.append(row('Bu notu Drive’da paylaş',act('Paylaş',go('Sistem',/Drive’da paylaş/))));
 }],
 ['veri','💾 Veri',b=>{
   b.append(row('Otomatik kaydetme süresi',sel([['400','0,4 sn (hızlı)'],['1000','1 sn'],['3000','3 sn'],['10000','10 sn'],['30000','30 sn']],String(S.ui.saveMs||400),v=>{S.ui.saveMs=+v;save()}),'Yazmayı bıraktıktan kaç saniye sonra kaydedilsin'));
   b.append(row('Yedek al',act('İndir',()=>$('#bBackup')&&$('#bBackup').click())));
   b.append(row('Yedek yükle',act('Dosya seç…',()=>$('#bRestore')&&$('#bRestore').click())));
   b.append(row('Tüm notları Markdown aktar',act('Aktar',go('Sistem',/Markdown/))));
   b.append(row('Takvim (.ics)',el('span',{},act('Dışa aktar',go('Sistem',/Takvimi dışa/)),' ',act('İçe aktar',go('Sistem',/Takvim içe/)))));
   b.append(row('Çöp kutusu',el('span',{},act('Çöp kutusunu göster',()=>{closeKd();view.filter='trash';if(!['yazi','belge','tuval'].includes(view.mode))setMode('yazi');show();renderList()}),' ',act('Boşalt',go('Sistem',/Çöp kutusunu boşalt/))),'Silinen notlar burada geri yüklenebilir'));
 }],
 ['dil','🌐 Dil',b=>{window.__renderLang&&window.__renderLang(b)}],
 ['rap','🧪 Test raporu',b=>{window.__renderReport&&window.__renderReport(b)}],
 ['gel','🛠 Gelişmiş',b=>{
   b.append(row('Yapay zekâ anahtarı',act('Ayarla…',go('Sistem',/Yapay zekâ/)),'İsteğe bağlı'));
   b.append(row('Sağ tık · Tarayıcı eklentisi · Pano',act('Aç…',go('Sistem',/Sağ tık/))));
   b.append(row('Uygulamayı yükle',act('Telefona / bilgisayara yükle',go('Sistem',/Uygulamayı/))));
   if(typeof host!=='undefined'&&host)b.append(row('Masaüstü iğnesi',act('Kişiselleştir…',()=>{closeKd();post({type:'pinStyle'})})));
   b.append(row('Kullanılan sürüm',el('span',{textContent:'Kalemlik 1.20',style:'color:var(--muted)'})));
 }]];
let curTab='gor';
function openSettings(tab){if(tab)curTab=tab==='ik'?'gor':tab;if(!TABS.some(x=>x[0]===curTab))curTab='gor';
 const dd=document.getElementById('kdlg');dd.classList.add('sdr');if(!dd.open)dd.show();kd(d=>{d.style.width='';d.style.maxHeight='';d.style.overflow='';
  d.append(el('h3',{textContent:'⚙ Ayarlar',style:'margin:0 0 8px'}));
  const bar=el('div',{style:'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px'}),body=el('div');d.append(bar,body);
  const draw=()=>{bar.textContent='';TABS.forEach(([k,t])=>{const b=btn(t,()=>{curTab=k;draw()});if(k===curTab)b.classList.add('on');bar.append(b)});body.textContent='';TABS.find(x=>x[0]===curTab)[2](body)};
  draw();d.append(el('div',{className:'acts',style:'margin-top:10px'},btn('Kapat',closeKd)))})}
window.openSettings=openSettings;
// --- menüleri sadeleştir ---
MENUS['Görünüm']=()=>[['⚙ Ayarlar…',()=>openSettings()],null,['Odak modu',()=>document.body.classList.toggle('focus')],['Bölünmüş ekran',()=>toggleSplit()],['Alt paneli aç / kapat',()=>toggleMod('dock')],['Sağ paneli aç / kapat',()=>toggleMod('right')]];
MENUS['Sistem']=()=>{const keep=/Bu notu şablon|Bu notu hatırlat|Parola ile|Kilidi|Şimdi eşitle|Drive’da paylaş/;const o=(ORIG.Sistem()||[]).filter(i=>i&&keep.test(i[0]));return [['⚙ Ayarlar…',()=>openSettings()],null,...o]};
// --- üst çubuk: dağınık düğmeler yerine tek ⚙ ---
function head(){['bLook','bTheme','bBackup','bRestore'].forEach(id=>{const b=document.getElementById(id);if(b)b.style.display='none'});
 if(!document.getElementById('bSettings')){const ref=document.getElementById('bLook')||document.getElementById('bSticky');const b=btn('⚙ Ayarlar',()=>openSettings(),'Ayarlar');b.id='bSettings';if(ref&&ref.parentNode)ref.parentNode.insertBefore(b,ref);else document.querySelector('header').append(b)}}
head();
})();
