'use strict';
// ================= 1.13: Test takip raporu =================
(()=>{
const T0=performance.now();let bootMs=0;
const ui=()=>{S.ui=S.ui||{};return S.ui};
const log=(kind,msg,src)=>{try{if(typeof S==='undefined'||!S)return;const l=ui().errs=ui().errs||[];const last=l[l.length-1];if(last&&last.m===String(msg).slice(0,300)){last.n=(last.n||1)+1;last.t=Date.now();return}l.push({t:Date.now(),k:kind,m:String(msg).slice(0,300),s:src||''});if(l.length>120)l.splice(0,l.length-120)}catch(e){}};
addEventListener('error',e=>log('hata',e.message,(e.filename||'').split('/').pop()+':'+e.lineno));
addEventListener('unhandledrejection',e=>log('söz',(e.reason&&e.reason.message)||e.reason));
{const ce=console.error;console.error=function(){try{log('konsol',[...arguments].map(x=>x&&x.message||String(x)).join(' '))}catch(_){}return ce.apply(this,arguments)}}
addEventListener('load',()=>setTimeout(()=>{bootMs=Math.round(performance.now()-T0)},0));
const CHECKS=[
 ['Veri yüklendi (sayfa listesi)',()=>Array.isArray(S.pages)],
 ['Eski "Hızlı Not" türü kalmadı',()=>!S.pages.some(p=>p.kind==='not')],
 ['Her belgenin sayfa düzeni tanımlı',()=>S.pages.filter(p=>p.kind==='belge'&&!p.deleted).every(p=>p.doc&&p.doc.mode)],
 ['Şerit menüsü kuruluyor',()=>{const n=document.querySelectorAll('#ribbon .rtabs button').length;return n>=7||'Belge açık değil (şerit yalnız belgede görünür)'}],
 ['Simge kütüphanesi (Lucide) yüklü',()=>!!window.__LU||'Yüklenmedi'],
 ['Kıvılcım listesi geçerli',()=>Array.isArray(S.sparks||[])&&(S.sparks||[]).every(k=>k.id&&typeof k.text==='string')],
 ['IndexedDB yazma/okuma',async()=>{await idb('readwrite',s=>s.put({t:Date.now()},'__test'));return true}],
 ['Senkron: son hata yok',()=>{const g=ui().g||{};return !g.on||!g.err||('Son hata: '+g.err)}],
 ['Senkron: son eşitleme 1 saatten yeni',()=>{const g=ui().g||{};if(!g.on)return 'Kapalı';return (Date.now()-(g.last||0))<36e5||'Son eşitleme '+(g.last?new Date(g.last).toLocaleString('tr-TR'):'yok')}],
 ['Yakalanmamış hata (son 24 saat)',()=>{const n=(ui().errs||[]).filter(e=>Date.now()-e.t<864e5).length;return n===0||n+' kayıt'}],
 ['Masaüstü köprüsü (host)',()=>typeof host==='undefined'?'Web/PWA sürümü':!!host],
 ['Depolama tahmini',async()=>{if(!navigator.storage||!navigator.storage.estimate)return 'Desteklenmiyor';const e=await navigator.storage.estimate();return 'Kullanılan '+Math.round((e.usage||0)/1048576)+' MB'}],
];
async function runChecks(){const out=[];for(const [n,f] of CHECKS){let r;try{r=await f()}catch(e){r='Hata: '+e.message}out.push({n,ok:r===true||(typeof r==='string'&&/^(Web|Kapalı|Belge açık|Kullanılan|Desteklenmiyor)/.test(r)),r:r===true?'':String(r)})}return out}
const VERS=[
['1.20','Alt panel onarıldı (sürükleme tutamacıyla çakışma); Ayarlar sağ yan çekmece, Görünüm/Paneller ayrıldı, simgeler Görünüm içinde; masaüstünde Windows renk penceresi; yapışkan not şekli geri dönmez, düğmeler erişilebilir; otomatik kaydetme süresi ayarı; belgede ve yapışkan notta yazı tipi seçimi; koyu temada siyah yazı uyarlanır; renkli satırlar her satır/madde ayrı renk; sticker yatay/dikey aynalama.'],
['1.19','Paneller dar pencerede kapalı ve üst üste binmez; ✕ kapatma düğmeleri; Menü/Ayarlar sadeleşti; el yazısı + graffiti yazı tipleri ve yazı tipi yükleme; arayüz yazı tipi çalışır; başlık hizalama; tek tuşla fazla boşluk temizleme (Ctrl+Shift+B) ve otomatik düzeltmeler; koyu temada otomatik yazı rengi; etiket satırı sağ üst balon; yapışkan notta şekil ve renkli yazı; sticker kilitleme ve Pano desteği; onay kutusu onarımı.'],
['1.18','Şerit tek satır ve sade; Renkli yazı menüsü (özel 2/3/n renk, hızlı renkler, yazı rengini sıfırla); Odak düğmesi sağ üstte; Ctrl+tekerlek yalnız çalışma alanı; yazı tipi seçici ve arayüz yazı tipi; kartpostal stickerlar, görselden sticker, sticker paketi; yorumda gizli sticker'],
['1.17','Renkli yazı aracı (11 palet, satır/kelime/harf/degrade); doodle yazı tipleri; masaüstü pop-up 8 tasarım; yoğun belge şeridi; sayfa simgeleri sağ kolona; Süsleme kütüphanesi (balon, not, ok, süs; boyut/döndürme/yapışkan not); menü ve liste sekme konumları'],
 ['1.16','Menü paneli (üst menü kalktı); yeni logo + görselle değiştirme; üst sekmeler; Ajanda merkezi (Takvim/Görevler/Bugün/Hatırlatma/Zaman); bulut hesapları ekle/çıkar; renkli satırlar'],
 ['1.15','Yan paneller gizlenir; şerit tüm grupları gösterir; yapışkan üstte düğmesi; masaüstü çift düğme; eşitleme varsayılan kapalı + sıklık; çıkarken kaydet sorusu'],
 ['1.14','Şerit Word gibi (alt etiketli gruplar, sığmayanlar Diğer menüsünde); boş sayfalar kaydolmaz; kanvas hatası giderildi; otomatik kurtarma'],
 ['1.13','Hızlı Not kaldırıldı (tek tür Belge); Word benzeri şerit; Kıvılcımlar paneli; test raporu; dil paketi (TR/EN); ana sayfa önizleme ve yatay akış'],
 ['1.12.2','Tek Ayarlar penceresi; çöp kutusu geri yükleme; Windows tarzı koleksiyon; hızlı senkron; mobil alt gezinme'],
 ['1.12','Simge kütüphanesi, sayfa arka planları, uzun basarak çoklu seçim, piyasa paneli'],
 ['1.11','Google Drive senkron (3 yönlü birleştirme), PWA'],
];
const KNOWN=['Gerçek sayfa motoru (sayfalar arası metin akışı) yaklaşık hesaplanıyor; çok büyük belgelerde yavaşlayabilir (Aşama 2)','DOCX dışa aktarma "Word’e aktar" düğmesiyle; yerel DOCX içe aktarma mammoth ile (biçim kaybı olabilir)','Değişiklik izleme yalnız tek paragraf içindeki ekleme/silmeyi izler; biçim değişikliği izlenmez','Eş anlamlılar ve çeviri web servisine yönlendirir (çevrimdışı çalışmaz)','Yapışkan not glitch’i gerçek masaüstünde doğrulanmalı'];
function esc(s){return String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}
async function build(){const r=await runChecks(),errs=(ui().errs||[]).slice().reverse(),notes=ui().testNotes||[];
 const L=[];L.push('KALEMLİK TEST TAKİP RAPORU');L.push('Sürüm: '+(window.KVER||'?')+' · Oluşturma: '+new Date().toLocaleString('tr-TR'));
 L.push('Ortam: '+(typeof host!=='undefined'&&host?'Masaüstü (WebView2)':'Web/PWA')+' · '+navigator.userAgent.replace(/Mozilla\/5.0 /,'').slice(0,110));L.push('Ekran: '+innerWidth+'x'+innerHeight+' · dpr '+devicePixelRatio+' · dil '+(window.LANG||'tr'));
 L.push('Açılış süresi: '+(bootMs||'?')+' ms · Belge: '+S.pages.filter(p=>!p.deleted).length+' · Çöp: '+S.pages.filter(p=>p.deleted).length+' · Kıvılcım: '+(S.sparks||[]).length+' · Yapışkan: '+(S.stickies||[]).length+' · Koleksiyon: '+(S.lib||[]).length);
 L.push('');L.push('— SAĞLIK KONTROLLERİ —');r.forEach(x=>L.push((x.ok?'[OK]   ':'[HATA] ')+x.n+(x.r?' → '+x.r:'')));
 L.push('');L.push('— YAKALANAN HATALAR ('+errs.length+') —');if(!errs.length)L.push('(yok)');errs.slice(0,40).forEach(e=>L.push(new Date(e.t).toLocaleString('tr-TR')+' ['+e.k+']'+(e.n>1?' x'+e.n:'')+' '+e.m+(e.s?' @'+e.s:'')));
 L.push('');L.push('— KULLANICI NOTLARI ('+notes.length+') —');if(!notes.length)L.push('(yok)');notes.forEach(n=>L.push(new Date(n.t).toLocaleString('tr-TR')+(n.done?' [çözüldü] ':' [açık] ')+n.text));
 L.push('');L.push('— BİLİNEN EKSİKLER —');KNOWN.forEach(k=>L.push('• '+k));L.push('');L.push('— SÜRÜM GEÇMİŞİ —');VERS.forEach(v=>L.push(v[0]+': '+v[1]));
 return {text:L.join('\n'),checks:r,errs,notes}}
window.__buildReport=build;
window.__renderReport=async function(b){b.textContent='Rapor hazırlanıyor…';const R=await build();b.textContent='';
 const bad=R.checks.filter(x=>!x.ok).length;
 b.append(el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px'},el('b',{textContent:bad?('⚠ '+bad+' sorun bulundu'):'✓ Tüm kontroller başarılı'}),el('span',{className:'sp',style:'flex:1'}),
  btn('📋 Raporu kopyala',()=>{navigator.clipboard.writeText(R.text).then(()=>toast('Rapor panoya kopyalandı. Claude’a yapıştırabilirsiniz.')).catch(()=>toast('Kopyalanamadı: Raporu .txt olarak kaydedin.'))},'Tüm raporu panoya kopyalar'),
  btn('💾 Dosya olarak kaydet',()=>download('kalemlik-test-raporu-'+new Date().toISOString().slice(0,10)+'.txt',new Blob([R.text],{type:'text/plain'}))),
  btn('🔄 Yenile',()=>window.__renderReport(b)),btn('🗑 Hata günlüğünü temizle',()=>{ui().errs=[];save();window.__renderReport(b)})));
 const ck=el('div',{style:'border:1px solid var(--line);border-radius:10px;padding:6px 10px;margin-bottom:10px'});R.checks.forEach(x=>ck.append(el('div',{style:'padding:2px 0;font-size:13px;color:'+(x.ok?'inherit':'#C92A2A'),textContent:(x.ok?'✓ ':'✗ ')+x.n+(x.r?'  — '+x.r:'')})));b.append(ck);
 b.append(el('h4',{textContent:'Not ekle: gördüğüm sorun / eksik',style:'margin:8px 0 4px'}));
 const ta=el('input',{placeholder:'Örn: Belge menüsünde X çalışmıyor…',style:'width:70%'});b.append(ta,btn('Ekle',()=>{if(!ta.value.trim())return;(ui().testNotes=ui().testNotes||[]).push({t:Date.now(),text:ta.value.trim(),done:false});save();window.__renderReport(b)}));
 const nl=el('div',{style:'margin:6px 0'});(ui().testNotes||[]).forEach(n=>nl.append(el('div',{style:'display:flex;gap:6px;align-items:center;padding:2px 0;font-size:13px'},el('input',{type:'checkbox',checked:!!n.done,style:'width:auto',onchange:e=>{n.done=e.target.checked;save()}}),el('span',{style:'flex:1',textContent:n.text}),btn('✕',()=>{ui().testNotes=ui().testNotes.filter(x=>x!==n);save();window.__renderReport(b)}))));b.append(nl);
 b.append(el('h4',{textContent:'Yakalanan hatalar ('+R.errs.length+')',style:'margin:10px 0 4px'}));
 const el2=el('div',{style:'max-height:160px;overflow:auto;font:12px/1.5 Consolas,monospace;background:var(--panel);border-radius:8px;padding:6px 8px'});if(!R.errs.length)el2.textContent='Hata kaydı yok.';R.errs.slice(0,40).forEach(e=>el2.append(el('div',{textContent:new Date(e.t).toLocaleTimeString('tr-TR')+' ['+e.k+'] '+e.m+(e.s?' @'+e.s:'')})));b.append(el2);
 b.append(el('h4',{textContent:'Sürüm geçmişi ve bilinen eksikler',style:'margin:10px 0 4px'}),el('div',{style:'font-size:12.5px;line-height:1.6',innerHTML:VERS.map(v=>'<b>'+v[0]+'</b> — '+esc(v[1])).join('<br>')+'<br><br><b>Bilinen eksikler</b><br>'+KNOWN.map(k=>'• '+esc(k)).join('<br>')}))};
})();
