// 1.7: yan panelde görünür kısayollar
{const r0=renderSide;renderSide=function(){r0();const s=$('#side');if(!s)return;s.append(el('h4',{textContent:'ARAÇLAR'}));
 const it=(ic,t,fn)=>{const d=el('div',{className:'nav',onclick:fn},el('span',{textContent:ic}),el('span',{textContent:t}),el('small'));d.style.gap='8px';s.append(d)};
 it('🗺','Harita ve gezi rotaları',()=>tripList());it('📚','Kitap okuma listesi',()=>{const l=S.pages.find(p=>!p.deleted&&/data-kl/.test(p.html||''));l?(setMode('belge'),openPage(l.id)):newBookList()});
 it('➕','Listeye kitap ekle',()=>addBookDialog());it('📄','PDF çalışma alanı',()=>pdfList());it('🔍','OCR (görselden metin)',()=>ocrFile());it('⏰','Alarm / pop-up not',()=>alarmDialog());it('✨','Yapay zekâ ile diyagram',()=>aiDialog())}}
