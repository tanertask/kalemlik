// Yüklenen yazı tiplerini (IndexedDB 'kl-fonts') bu pencerede de kaydet; kart.js listesi için window.__userFonts
(function(){window.__userFonts=window.__userFonts||[];
try{const r=indexedDB.open('kl-fonts',1);r.onupgradeneeded=()=>r.result.createObjectStore('f',{keyPath:'name'});
r.onsuccess=()=>{const db=r.result;const q=db.transaction('f').objectStore('f').getAll();q.onsuccess=async()=>{for(const o of q.result||[]){try{const ff=new FontFace(o.name,o.buf);await ff.load();document.fonts.add(ff);if(!window.__userFonts.includes(o.name))window.__userFonts.push(o.name)}catch(e){}}}};}catch(e){}})();
