// 1.12 C: kitap listesi başla/bitir tarih seçimi
document.head.append(el('style',{textContent:`#editor table[data-kl] td:nth-child(5),#editor table[data-kl] td:nth-child(6){cursor:pointer;min-width:96px}
#editor table[data-kl] td:nth-child(5):empty::before,#editor table[data-kl] td:nth-child(6):empty::before{content:'📅 tarih seç';opacity:.45;font-size:12px}
#editor table[data-kl] td:nth-child(5)::after,#editor table[data-kl] td:nth-child(6)::after{content:' 📅';opacity:.4;font-size:11px}
#editor table[data-kl] td:nth-child(5):empty::after,#editor table[data-kl] td:nth-child(6):empty::after{content:''}`}));
function trToIso(t){const m=(t||'').match(/(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})/);return m?`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`:''}
function isoToTr(v){const[y,m,d]=v.split('-');return `${+d}.${m}.${y}`}
document.addEventListener('click',e=>{const td=e.target.closest&&e.target.closest('#editor table[data-kl] td');if(!td)return;const i=[...td.parentNode.children].indexOf(td);if(i!==4&&i!==5)return;if(td.parentNode.querySelector('th'))return;
 const tr=td.parentNode,start=i===4;const old=td.textContent.trim();
 kd(d=>{d.append(el('h3',{textContent:start?'📖 Başlama tarihi':'✅ Bitirme tarihi'}));
  const inp=el('input',{type:'date',value:trToIso(old)||new Date().toISOString().slice(0,10),style:'font-size:16px;padding:6px'});d.append(inp);
  const set=v=>{td.textContent=v;const st=tr.children[3];if(st){if(start&&(!st.textContent.trim()||st.textContent.trim()==='Okunacak'))st.textContent='Okunuyor';if(!start&&v)st.textContent='Okundu';if(!start&&v&&tr.children[4]&&!tr.children[4].textContent.trim())tr.children[4].textContent=v}edCh();closeKd()};
  d.append(el('div',{className:'acts',style:'margin-top:12px'},btn('Kaydet',()=>inp.value&&set(isoToTr(inp.value))),btn('Bugün',()=>set(isoToTr(new Date().toISOString().slice(0,10)))),btn('Temizle',()=>set('')),btn('İptal',closeKd)))})},true);
