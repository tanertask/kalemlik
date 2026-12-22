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
   b.append(row('Tema ve renkler',act('Tema panelini aç',()=>{closeKd();setTimeout(()=>(fnOf('Gorunum',/Kişiselleştir/)||(()=>{}))(),60)},1),'Hazır temalar, özel renk, yazı tipi, kenar yuvarlaklığı'));
   b.append(row('Sıradaki temaya geç',act('Tema değiştir',()=>$('#bTheme')&&$('#bTheme').click())));
   b.append(row('Bağlantı önizlemesi',chk(L().prev!==false,v=>{L().prev=v;save();try{applyLook()}catch(e){}}),'Web bağlantı kartlarında görsel önizleme'));
   b.append(row('Liste görünümü',sel([['min','Minimal'],['det','Ayrıntılı'],['takvim','Takvim']],S.ui.list||'min',v=>{S.ui.list=v;save();show()})));
   b.append(row('Odak modu',act('Aç / kapat',()=>{closeKd();document.body.classList.toggle('focus')}),'Menüleri gizleyip yalnız yazıya odaklanır'));
 }],
 ['ik','✨ Simgeler',b=>{
   b.append(row('Simge merkezi',act('Simge merkezini aç',go('Sistem',/Simge kütüphanesi/),1),'2000+ simge, 9 stil (çizgi, karalama, rozet, emoji…), her menü simgesini tek tek değiştir'));
 }],
 ['duz','🧩 Düzen',b=>{
   b.append(row('Alt panel',chk(!S.ui.off.dock,()=>{toggleMod('dock')}),'Görevler / Ekler / Koleksiyon şeridi'));
   b.append(row('Sağ panel',chk(!S.ui.off.right,()=>{toggleMod('right')})));
   b.append(row('Bölümler',act('Aç / kapat…',go('Sistem',/Bölümleri/)),'Ajanda, Pano, Harita, Kütüphane… hangi bölümler görünsün'));
   b.append(row('Bölünmüş ekran',act('Aç / kapat',()=>{closeKd();toggleSplit()})));
 }],
 ['sen','☁ Senkron',b=>{
   b.append(row('Google Drive senkron',act('Ayarlar ve bağlantı',go('Sistem',/Google senkron/),1),'Telefon ve bilgisayar arasında eşitleme'));
   b.append(row('Şimdi eşitle',act('Eşitle',()=>{closeKd();const f=fnOf('Sistem',/Şimdi eşitle/);f&&f()})));
   b.append(row('Bu notu Drive’da paylaş',act('Paylaş',go('Sistem',/Drive’da paylaş/))));
 }],
 ['veri','💾 Veri',b=>{
   b.append(row('Yedek al',act('İndir',()=>$('#bBackup')&&$('#bBackup').click())));
   b.append(row('Yedek yükle',act('Dosya seç…',()=>$('#bRestore')&&$('#bRestore').click())));
   b.append(row('Tüm notları Markdown aktar',act('Aktar',go('Sistem',/Markdown/))));
   b.append(row('Takvim (.ics)',el('span',{},act('Dışa aktar',go('Sistem',/Takvimi dışa/)),' ',act('İçe aktar',go('Sistem',/Takvim içe/)))));
   b.append(row('Çöp kutusu',el('span',{},act('Çöp kutusunu göster',()=>{closeKd();view.filter='trash';if(!['yazi','belge','tuval'].includes(view.mode))setMode('yazi');show();renderList()}),' ',act('Boşalt',go('Sistem',/Çöp kutusunu boşalt/))),'Silinen notlar burada geri yüklenebilir'));
 }],
 ['gel','🛠 Gelişmiş',b=>{
   b.append(row('Yapay zekâ anahtarı',act('Ayarla…',go('Sistem',/Yapay zekâ/)),'İsteğe bağlı'));
   b.append(row('Sağ tık · Tarayıcı eklentisi · Pano',act('Aç…',go('Sistem',/Sağ tık/))));
   b.append(row('Uygulamayı yükle',act('Telefona / bilgisayara yükle',go('Sistem',/Uygulamayı/))));
   b.append(row('Kullanılan sürüm',el('span',{textContent:'Kalemlik 1.12.1',style:'color:var(--muted)'})));
 }]];
let curTab='gor';
function openSettings(tab){if(tab)curTab=tab;
 kd(d=>{d.style.width='min(760px,96vw)';d.style.maxHeight='88vh';d.style.overflow='auto';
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
// --- ajanda: piyasa şeridi ---
document.head.append(el('style',{textContent:'#mkstrip{display:flex;gap:8px;overflow-x:auto;padding:6px 2px 10px;margin:0}#mkstrip .mc{flex:none;min-width:112px;padding:8px 12px;border-radius:12px;background:var(--panel);border:1px solid var(--line);cursor:pointer;margin:0;display:block;text-align:left}#mkstrip .mc b{display:block;font-size:11px;color:var(--muted);font-weight:600}#mkstrip .mc span{font-size:15px;font-weight:700}#mkstrip .up{color:#2B8A3E}#mkstrip .dn{color:#C92A2A}'}));
{const o=renderAgenda;renderAgenda=function(){o.apply(this,arguments);try{
  const t=document.querySelector('#agenda .tools');if(!t)return;
  t.querySelectorAll('[data-fx]').forEach(b=>{b.textContent='📈 Piyasa';b.title='Döviz, altın, kripto paneli'});
  document.getElementById('mkstrip')?.remove();
  const m=MK();const items=[...m.items].sort((a,b)=>(b.fav?1:0)-(a.fav?1:0)).slice(0,8);if(!items.length)return;
  const s=el('div',{id:'mkstrip',title:'Piyasa paneli'});
  items.forEach(i=>{const ch=mkChange(i);s.append(el('button',{className:'mc',onclick:()=>marketScreen()},el('b',{textContent:(i.fav?'★ ':'')+mkLabel(i)}),el('span',{textContent:mkFmt(i.last,i)}),el('small',{className:ch==null?'':ch>=0?'up':'dn',style:'display:block',textContent:ch==null?'':(ch>=0?'▲ ':'▼ ')+Math.abs(ch).toFixed(2)+'%'})))});
  t.parentNode.insertBefore(s,t.nextSibling);
  if(window.mkAuto)mkAuto();
 }catch(e){}}}
})();
