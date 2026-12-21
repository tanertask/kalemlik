// ===== 1.7: Harita ve gezi rotaları (Leaflet + OpenStreetMap) =====
document.head.append(el('link',{rel:'stylesheet',href:'lib/leaflet/leaflet.css'}),el('style',{textContent:`
#tripw{position:fixed;inset:0;z-index:240;background:var(--bg);display:flex;flex-direction:column}
#tripw .tb{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:8px 12px;background:var(--panel);border-bottom:1px solid var(--line)}
#tripw .main{flex:1;display:flex;min-height:0}#tripw .side{width:340px;overflow:auto;padding:10px;background:var(--panel);border-right:1px solid var(--line)}
#tripw #tmap{flex:1;background:#dde}
#tripw .stop{display:flex;gap:6px;align-items:flex-start;padding:7px;border:1px solid var(--line);border-radius:10px;margin:6px 0;background:var(--paper)}
#tripw .stop .n{width:24px;height:24px;border-radius:50%;background:var(--blue);color:var(--onacc);display:grid;place-items:center;font-size:12px;flex:none}
#tripw .stop input{width:100%;border:0;background:transparent;color:var(--ink);font-weight:600}#tripw .stop small{color:var(--muted);display:block}
#tripw .stop button{border:0;background:none;padding:2px 4px;color:var(--muted)}
#tripw .res{padding:6px 8px;border-radius:8px;cursor:pointer}#tripw .res:hover{background:var(--sel)}
#tripw .sum{padding:8px;border-radius:10px;background:var(--sel);margin:6px 0;font-size:13px}
`}));
let _lf=null;async function loadLeaflet(){if(window.L)return;await new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/leaflet/leaflet.js';s.onload=ok;s.onerror=()=>no(new Error('Harita kütüphanesi yüklenemedi'));document.head.append(s)});L.Icon.Default.imagePath='lib/leaflet/images/'}
function parseCoord(t){t=String(t).trim();let m=t.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||t.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||t.match(/[?&](?:q|ll|query|destination)=(-?\d+\.\d+)(?:,|%2C)\s*(-?\d+\.\d+)/)||t.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*[,; ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);
 if(m){const a=+m[1],b=+m[2];if(Math.abs(a)<=90&&Math.abs(b)<=180)return{lat:a,lng:b}}
 const d=t.match(/(\d+)[°\s]+(\d+)['′\s]+([\d.]+)["″]?\s*([NS])[\s,]+(\d+)[°\s]+(\d+)['′\s]+([\d.]+)["″]?\s*([EW])/i);
 if(d){const f=(x,y,z,h)=>(+x+ +y/60+ +z/3600)*(/[SW]/i.test(h)?-1:1);return{lat:f(d[1],d[2],d[3],d[4]),lng:f(d[5],d[6],d[7],d[8])}}return null}
const fmtKm=m=>m>=1000?(m/1000).toFixed(1)+' km':Math.round(m)+' m',fmtT=s=>{const h=Math.floor(s/3600),mi=Math.round(s%3600/60);return h?h+' sa '+mi+' dk':mi+' dk'};
const PROF={car:['routed-car','🚗 Araba'],foot:['routed-foot','🚶 Yürüyüş'],bike:['routed-bike','🚲 Bisiklet']};
async function tripWork(id){S.trips=S.trips||[];let t=S.trips.find(x=>x.id===id);if(!t){t={id:uid(),name:'Yeni gezi',pts:[],mode:'car',upd:Date.now()}}
 try{await loadLeaflet()}catch(e){toast(e.message);return}
 const w=el('div',{id:'tripw'});document.body.append(w);const tb=el('div',{className:'tb'}),main=el('div',{className:'main'}),side=el('div',{className:'side'}),mapd=el('div',{id:'tmap'});main.append(side,mapd);w.append(tb,main);
 const name=el('input',{value:t.name,style:'font-weight:700;min-width:200px',oninput:e=>{t.name=e.target.value;touch()}});const touch=()=>{t.upd=Date.now();if(window.tripEnsure)tripEnsure(t);save()};
 const prof=el('select',{onchange:e=>{t.mode=e.target.value;touch();route()}},...Object.entries(PROF).map(([k,v])=>el('option',{value:k,textContent:v[1],selected:k===t.mode})));
 tb.append(name,prof,btn('Rotayı hesapla',()=>route(true)),btn('Google Haritalar’da aç',gmaps),btn('GPX indir',gpx),btn('Nota ekle (tablo)',toNote),btn('Sil',()=>{if(confirm('Gezi silinsin mi?')){S.trips=S.trips.filter(x=>x!==t);save();w.remove();refreshHome()}}),btn('Kapat',()=>{if(window.tripEnsure)tripEnsure(t);save();map.remove();w.remove();refreshHome()}));
 const map=L.map(mapd).setView(t.pts[0]?[t.pts[0].lat,t.pts[0].lng]:[39,35],t.pts[0]?10:6);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
 let markers=[],line=null,info='';
 map.on('click',e=>{if(window.__tripNote)return;addPt(e.latlng.lat,e.latlng.lng,'')});
 async function addPt(lat,lng,nm){const p={id:uid(),lat:+lat.toFixed(6),lng:+lng.toFixed(6),name:nm||'',note:''};t.pts.push(p);touch();draw();if(!nm){const r=await rev(p.lat,p.lng);if(r){p.name=r;touch();draw()}}route()}
 async function rev(lat,lng){try{const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=tr&zoom=17&lat=${lat}&lon=${lng}`);const j=await r.json();return (j.name||j.display_name||'').split(',').slice(0,2).join(',')}catch(e){return ''}}
 function draw(){markers.forEach(m=>m.remove());markers=[];side.textContent='';
  const q=el('input',{placeholder:'Yer ara, koordinat ya da Google Haritalar bağlantısı yapıştır…',style:'width:100%'});const rs=el('div');
  const go=async()=>{const v=q.value.trim();if(!v)return;const c=parseCoord(v);if(c){await addPt(c.lat,c.lng,'');map.setView([c.lat,c.lng],14);q.value='';return}
   if(/goo\.gl|maps\.app/i.test(v)){rs.textContent='Kısa Google bağlantısı çözülemez; adres çubuğundaki uzun bağlantıyı ya da koordinatı yapıştırın.';return}
   rs.textContent='Aranıyor…';try{const r=await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&accept-language=tr&limit=6&q='+encodeURIComponent(v));const j=await r.json();rs.textContent='';if(!j.length)rs.textContent='Sonuç yok.';j.forEach(x=>rs.append(el('div',{className:'res',textContent:x.display_name,onclick:()=>{addPt(+x.lat,+x.lon,x.display_name.split(',').slice(0,2).join(','));map.setView([+x.lat,+x.lon],14);rs.textContent='';q.value=''}})))}catch(e){rs.textContent='Arama için internet gerekir.'}};
  q.onkeydown=e=>{if(e.key==='Enter')go()};side.append(q,el('div',{className:'acts',style:'justify-content:flex-start;margin:4px 0'},btn('Ara / ekle',go)),rs);
  t.pts.forEach((p,i)=>{const mk=L.marker([p.lat,p.lng],Object.assign({draggable:true,title:''},window.stopIconOpt?stopIconOpt(p,i):{})).addTo(map).bindTooltip((i+1)+'. '+(p.name||'durak')+(p.note?' — '+p.note:''),window.stopIconOpt?{direction:'top',offset:[0,-34]}:{permanent:true,direction:'top',offset:[-14,-18]});if(window.stopIconOpt)mk.on('click',()=>window.stopPopup&&stopPopup(mk,p,i,t,touch,draw,route));mk.on('dragend',()=>{const ll=mk.getLatLng();p.lat=+ll.lat.toFixed(6);p.lng=+ll.lng.toFixed(6);touch();draw();route()});markers.push(mk);
   const nm=el('input',{value:p.name,placeholder:'Durak adı',oninput:e=>{p.name=e.target.value;touch()},onchange:()=>draw()}),nt=el('input',{value:p.note||'',placeholder:'Not (saat, rezervasyon…)',style:'font-weight:400;font-size:12px',oninput:e=>{p.note=e.target.value;touch()}});
   side.append(el('div',{className:'stop'},el('div',{className:'n',textContent:i+1}),el('div',{style:'flex:1;min-width:0'},nm,nt,el('small',{textContent:p.lat+', '+p.lng+(p.leg?' · '+p.leg:'')})),
    el('div',{},el('button',{title:'Yukarı',textContent:'↑',onclick:()=>{if(i){[t.pts[i-1],t.pts[i]]=[t.pts[i],t.pts[i-1]];touch();draw();route()}}}),el('button',{title:'Aşağı',textContent:'↓',onclick:()=>{if(i<t.pts.length-1){[t.pts[i+1],t.pts[i]]=[t.pts[i],t.pts[i+1]];touch();draw();route()}}}),el('button',{title:'Haritada göster',textContent:'◎',onclick:()=>map.setView([p.lat,p.lng],15)}),el('button',{title:'Sil',textContent:'✕',onclick:()=>{t.pts.splice(i,1);touch();draw();route()}}))))});
  if(!t.pts.length)side.append(el('p',{style:'color:var(--muted);font-size:13px',textContent:'Haritaya tıklayarak durak ekleyin ya da yukarıdan arayın. Koordinat (41.0082, 28.9784) veya Google Haritalar bağlantısı da yapıştırabilirsiniz. Durakları sürükleyip yeniden sıralayabilirsiniz.'}));
  side.append(el('div',{className:'sum',id:'tsum',textContent:info||'Rota için en az 2 durak ekleyin.'}));
  if(t.pts.length>1)map.fitBounds(L.latLngBounds(t.pts.map(p=>[p.lat,p.lng])).pad(.2),{maxZoom:15})}
 async function route(manual){if(line){line.remove();line=null}const s=side.querySelector('#tsum');if(t.pts.length<2){info='';if(s)s.textContent='Rota için en az 2 durak ekleyin.';return}
  const co=t.pts.map(p=>p.lng+','+p.lat).join(';');if(s)s.textContent='Rota hesaplanıyor…';
  try{const r=await fetch(`https://routing.openstreetmap.de/${PROF[t.mode][0]}/route/v1/driving/${co}?overview=full&geometries=geojson&steps=false`);const j=await r.json();if(j.code!=='Ok')throw 0;const rt=j.routes[0];
   line=L.geoJSON(rt.geometry,{style:{color:'#E4527C',weight:5,opacity:.85}}).addTo(map);t.pts.forEach((p,i)=>{p.leg=i<j.routes[0].legs.length?fmtKm(rt.legs[i].distance)+' · '+fmtT(rt.legs[i].duration)+' sonraki durağa':''});t.total={d:rt.distance,t:rt.duration};
   info=PROF[t.mode][1]+' · toplam '+fmtKm(rt.distance)+' · '+fmtT(rt.duration);touch();const ss=side.querySelector('#tsum');if(ss)ss.textContent=info;
   side.querySelectorAll('.stop small').forEach((sm,i)=>{const p=t.pts[i];sm.textContent=p.lat+', '+p.lng+(p.leg?' · '+p.leg:'')})}
  catch(e){line=L.polyline(t.pts.map(p=>[p.lat,p.lng]),{color:'#E4527C',weight:4,dashArray:'8 8'}).addTo(map);const d=t.pts.slice(1).reduce((a,p,i)=>a+map.distance([t.pts[i].lat,t.pts[i].lng],[p.lat,p.lng]),0);info='Çevrimiçi rota alınamadı; kuş uçuşu mesafe: '+fmtKm(d);const ss=side.querySelector('#tsum');if(ss)ss.textContent=info}}
 function gmaps(){if(!t.pts.length)return;const u='https://www.google.com/maps/dir/'+t.pts.map(p=>p.lat+','+p.lng).join('/');if(typeof openUrl==='function')openUrl(u);else window.open(u)}
 function gpx(){const x=`<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Kalemlik" xmlns="http://www.topografix.com/GPX/1/1">\n`+t.pts.map(p=>`<wpt lat="${p.lat}" lon="${p.lng}"><name>${(p.name||'').replace(/[<&>]/g,'')}</name><desc>${(p.note||'').replace(/[<&>]/g,'')}</desc></wpt>`).join('\n')+`\n<rte><name>${t.name.replace(/[<&>]/g,'')}</name>`+t.pts.map(p=>`<rtept lat="${p.lat}" lon="${p.lng}"><name>${(p.name||'').replace(/[<&>]/g,'')}</name></rtept>`).join('')+`</rte>\n</gpx>`;
  const a=el('a',{href:URL.createObjectURL(new Blob([x],{type:'application/gpx+xml'})),download:t.name.replace(/[^\w\- ]+/g,'')+'.gpx'});a.click()}
 function toNote(){const rows=t.pts.map((p,i)=>`<tr><td>${i+1}</td><td>${(p.name||'').replace(/[<&>]/g,'')}</td><td>${p.lat}, ${p.lng}</td><td>${(p.leg||'')}</td><td>${(p.note||'').replace(/[<&>]/g,'')}</td></tr>`).join('');
  const h=`<h2>🗺 ${t.name.replace(/[<&>]/g,'')}</h2><p>${info||''}</p><table border="1" style="border-collapse:collapse;width:100%"><tr><th>#</th><th>Durak</th><th>Koordinat</th><th>Sonraki durak</th><th>Not</th></tr>${rows}</table><p><a href="https://www.google.com/maps/dir/${t.pts.map(p=>p.lat+','+p.lng).join('/')}">Google Haritalar’da aç</a></p>`;
  const pg=page();if(pg&&['yazi','belge'].includes(view.mode)){$('#editor').insertAdjacentHTML('beforeend',h);$('#editor').dispatchEvent(new Event('input',{bubbles:true}));toast('Açık nota eklendi.')}else{const q=newKind('belge');q.title=t.name;setHtml(q,h);save();toast('Yeni belge oluşturuldu.')}}
 draw();route();setTimeout(()=>map.invalidateSize(),200);window.__trip={t,map,draw,route}}
function refreshHome(){if(typeof renderHome==='function'&&view.mode==='ana')renderHome()}
function tripList(){S.trips=S.trips||[];kd(d=>{d.append(el('h3',{textContent:'Harita ve gezi rotaları'}));S.trips.forEach(t=>d.append(el('div',{style:'display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)'},el('span',{style:'flex:1',textContent:'🗺 '+t.name+' · '+t.pts.length+' durak'+(t.total?' · '+fmtKm(t.total.d):'')}),btn('Aç',()=>{closeKd();tripWork(t.id)}))));d.append(el('div',{className:'acts'},btn('+ Yeni gezi rotası',()=>{closeKd();tripWork()}),btn('Kapat',closeKd)))})}
window.tripWork=tripWork;window.tripList=tripList;
{const o=MENUS['Oluştur'];MENUS['Oluştur']=()=>[...o(),['Harita / gezi rotası…',tripList]]}
