'use strict';
// ===== 1.19: yazı tipleri (el yazısı + graffiti + yüklenebilir), arayüz yazı tipi düzeltmesi, küçük tema paletleri, ayarlar düzeni =====
(()=>{
const HAND=['Amatic SC','Architects Daughter','Caveat','Covered By Your Grace','Indie Flower','Kalam','Patrick Hand','Shadows Into Light','Dancing Script','Pacifico','Satisfy','Sacramento','Great Vibes','Homemade Apple','Reenie Beanie','Handlee','Gloria Hallelujah','Just Another Hand','Schoolbell','Coming Soon','Nothing You Could Do','Over the Rainbow','Mansalva','Short Stack','Gochi Hand'];
const GRAF=['Permanent Marker','Rubik Spray Paint','Rubik Wet Paint','Sedgwick Ave Display','Bangers','Rock Salt','Londrina Solid','Fredericka the Great','Bungee Shade','Black Ops One','Finger Paint'];
const USER=[];
const CATS=['Yazı tipleri','El yazısı','Graffiti','Yüklediklerim'];
window.__HAND=HAND;window.__GRAF=GRAF;window.__FCAT=n=>USER.includes(n)?'Yüklediklerim':GRAF.includes(n)?'Graffiti':HAND.includes(n)?'El yazısı':'Yazı tipleri';
window.__FORD=l=>l.map((n,i)=>[n,i]).sort((a,b)=>CATS.indexOf(__FCAT(a[0]))-CATS.indexOf(__FCAT(b[0]))||a[1]-b[1]).map(x=>x[0]);
function reg(n,kind){if(window.YZ&&!YZ.DFONTS.includes(n))YZ.DFONTS.push(n);if(typeof FONTS!=='undefined'&&!FONTS.some(f=>f[1]===n))FONTS.push(["'"+n+"', "+(kind||'cursive'),n])}
[...HAND,...GRAF].forEach(n=>reg(n));
if(window.__DOODLE)[...HAND,...GRAF].forEach(n=>{if(!__DOODLE.includes(n))__DOODLE.push(n)});
// ---- yüklenen yazı tipleri (yalnız bu cihazda, IndexedDB) ----
const idb=()=>new Promise((res,rej)=>{const r=indexedDB.open('kl-fonts',1);r.onupgradeneeded=()=>r.result.createObjectStore('f',{keyPath:'name'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const fall=()=>idb().then(d=>new Promise(res=>{const q=d.transaction('f').objectStore('f').getAll();q.onsuccess=()=>res(q.result||[])}));
const fput=o=>idb().then(d=>new Promise((res,rej)=>{const t=d.transaction('f','readwrite');t.objectStore('f').put(o);t.oncomplete=res;t.onerror=()=>rej(t.error)}));
const fdel=n=>idb().then(d=>new Promise(res=>{const t=d.transaction('f','readwrite');t.objectStore('f').delete(n);t.oncomplete=res}));
async function addFace(o){const ff=new FontFace(o.name,o.buf);await ff.load();document.fonts.add(ff);if(!USER.includes(o.name))USER.push(o.name);reg(o.name,'sans-serif')}
async function loadUser(){try{for(const o of await fall()){try{await addFace(o)}catch(e){}}}catch(e){}}
function manager(){kd(d=>{const list=el('div',{style:'max-height:240px;overflow:auto;border:1px solid var(--line);border-radius:10px;margin:8px 0'});
 const draw=()=>{list.textContent='';if(!USER.length)list.append(el('div',{textContent:'Henüz yüklenmiş yazı tipi yok.',style:'padding:10px;opacity:.7;font-size:13px'}));
  USER.forEach(n=>list.append(el('div',{style:'display:flex;align-items:center;gap:8px;padding:6px 10px;border-bottom:1px solid var(--line)'},el('span',{textContent:n+' — Aa Bb Çç Ğğ İı Öö Şş Üü 123',style:`font-family:"${n}";font-size:18px;flex:1`}),btn('✕',async()=>{await fdel(n);USER.splice(USER.indexOf(n),1);const i=YZ.DFONTS.indexOf(n);if(i>=0)YZ.DFONTS.splice(i,1);const j=FONTS.findIndex(f=>f[1]===n);if(j>=0)FONTS.splice(j,1);toast('Yazı tipi kaldırıldı (kullanılan yerlerde varsayılan görünür).');draw()},'Kaldır'))))};
 const fi=el('input',{type:'file',accept:'.ttf,.otf,.woff,.woff2',multiple:true,hidden:true,onchange:async()=>{let n=0;for(const f of fi.files){try{const name=f.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim();const buf=await f.arrayBuffer();const o={name,buf};await addFace(o);await fput(o);n++}catch(e){toast('Yüklenemedi: '+f.name)}}fi.value='';if(n)toast(n+' yazı tipi eklendi.');draw()}});
 d.append(el('h3',{textContent:'🔤 Yazı tipi yükle'}),el('p',{style:'font-size:12px;opacity:.75',textContent:'.ttf, .otf, .woff, .woff2 dosyaları. Yazı tipi listelerinde “Yüklediklerim” başlığında görünür. Bu cihazda saklanır; telefonda da kullanmak için orada ayrıca yüklemen gerekir.'}),list,fi,el('div',{className:'acts'},btn('Yazı tipi dosyası seç…',()=>fi.click()),btn('Kapat',closeKd)));draw()})}
window.__fontManager=manager;
{const st=start;start=function(){const r=st.apply(this,arguments);loadUser();return r}}
// ---- arayüz yazı tipi: butonlar/giriş kutuları da değişkeni kullansın (ikon.js eski kuralı eziyordu) + küçük paletler ----
document.head.append(el('style',{textContent:`
body,body button,body input:not(#title),body select,body textarea{font-family:var(--ui-font)!important}
.thg{display:grid!important;grid-template-columns:repeat(auto-fill,40px)!important;gap:6px!important}
.thg .th{padding:3px!important;width:40px!important;min-width:0!important;height:auto!important}
.thg .th span{display:none!important}
.thg .th i{height:22px!important;display:flex}
.thg .th i b{flex:1}
`}));
function post(){document.querySelectorAll('#lookp .th').forEach(b=>{if(!b.title)b.title=(b.querySelector('span')||b).textContent});
 const map=new Map(FONTS.map(f=>[f[1],f[0]]));document.querySelectorAll('#lookp select option').forEach(o=>{const f=map.get(o.textContent);if(f)o.style.fontFamily=f})}
{const o=window.openLook||openLook;const w=function(){const r=o.apply(this,arguments);try{post()}catch(e){}return r};try{openLook=w}catch(e){}window.openLook=w}
// ---- Ayarlar > Görünüm: renkli satırlar, logo, yazı tipi yükleme (tek yerde) ----
window.__gorExtra=(b,row,act,chk,sel)=>{S.ui=S.ui||{};const U=S.ui;
 const pal=sel(Object.entries(window.__PNAME||{canli:'Canlı'}),U.rbpal||'canli',v=>{U.rbpal=v;save();window.__rainbow&&__rainbow()});
 b.append(row('Renkli satırlar',el('span',{style:'display:flex;gap:8px;align-items:center'},chk(U.rainbow,v=>{U.rainbow=v;save();window.__rainbow&&__rainbow()}),pal),'Her madde farklı renk (kalıcı renk için şeritteki Renkli yazı aracı)'));
 b.append(row('Yazı tipi yükle',act('Yükle / yönet…',()=>{closeKd();setTimeout(manager,60)}),'Kendi el yazısı / graffiti yazı tiplerin (.ttf .otf .woff2)'));
 b.append(row('Logo',el('span',{},act('Görselle değiştir…',()=>{window.__pickLogo&&__pickLogo()}),' ',act('Varsayılan',()=>{delete U.logo;save();window.__applyLogo&&__applyLogo()}))))};
})();
