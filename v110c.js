// ===== 1.10c: Harita — raptiye işaretleri, uydu katmanı, fotoğraf (EXIF GPS), rota listesi =====
document.head.append(el('style',{textContent:`
.kpin{background:none!important;border:0!important}.kpin svg{filter:drop-shadow(0 2px 3px #0007);display:block}
.kpin.sel svg{transform:scale(1.25);transform-origin:50% 100%}
.npop{min-width:230px}.npop textarea{width:100%;min-height:70px;box-sizing:border-box;border:1px solid #bbb;border-radius:6px;padding:5px;font:13px "Segoe UI",sans-serif}
.npop select,.npop input[type=text]{width:100%;box-sizing:border-box;margin:3px 0}.npop .r{display:flex;gap:6px;align-items:center;margin-top:6px}.npop .r button{flex:1;padding:5px 8px}
.npop img{max-width:100%;border-radius:6px;margin-bottom:6px}.npop .ig{display:flex;flex-wrap:wrap;gap:3px;margin:4px 0}.npop .ig button{width:30px;height:30px;padding:2px;border:1px solid #ccc;border-radius:6px;background:#fff}.npop .ig button.on{outline:2px solid #5468E7}
#pinpanel{position:absolute;left:12px;top:58px;z-index:1200;width:330px;max-height:80%;overflow:auto;background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:14px;box-shadow:0 14px 50px #0006;padding:12px}
#pinpanel .row{display:flex;gap:6px;align-items:center;margin:6px 0;padding:6px;border:1px solid var(--line);border-radius:10px}
#pinpanel .ig{display:flex;flex-wrap:wrap;gap:3px}#pinpanel .ig button{width:28px;height:28px;padding:2px;border-radius:6px}#pinpanel .ig button.on{outline:2px solid var(--blue)}
`}));
const PMK=new WeakMap();
const G={
 pin:'<circle cx="12" cy="12" r="4.5" fill="#fff" stroke="none"/>',
 flag:'<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
 star:'<polygon points="12 2.5 15 9 22 9.6 16.8 14.2 18.4 21 12 17.4 5.6 21 7.2 14.2 2 9.6 9 9"/>',
 heart:'<path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z"/>',
 hotel:'<path d="M3 19V6"/><path d="M3 15h18v4"/><path d="M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.5" r="1.6"/>',
 food:'<path d="M6 3v6a2.5 2.5 0 0 0 5 0V3"/><path d="M8.5 3v18"/><path d="M17 21V3c-2.5 1.5-3.5 4.5-3.5 8H17"/>',
 camp:'<path d="M3 20 12 4l9 16z"/><path d="M12 20v-6"/>',
 view:'<path d="m3 20 6-10 4 6 3-4 5 8z"/>',
 fuel:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 warn:'<path d="M12 3 22 20H2z"/><path d="M12 10v4"/><path d="M12 17v.5"/>',
 camera:'<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.5" r="3.6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.5"/>',
 car:'<path d="M3 16v-4l2.2-5h13.6L21 12v4z"/><circle cx="7.5" cy="17.5" r="1.6"/><circle cx="16.5" cy="17.5" r="1.6"/>',
 bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
 ticket:'<path d="M3 9a2.5 2.5 0 0 1 0 6v3h18v-3a2.5 2.5 0 0 1 0-6V6H3z"/>',
 bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 0 0 4 0"/>'};
const GN={pin:'Raptiye',flag:'Bayrak',star:'Yıldız',heart:'Kalp',hotel:'Konaklama',food:'Yeme-içme',camp:'Kamp',view:'Manzara',fuel:'Yakıt / su',warn:'Uyarı',camera:'Fotoğraf',info:'Bilgi',car:'Ulaşım',bag:'Alışveriş',ticket:'Bilet / etkinlik',bell:'Hatırlatma'};
const NCAT={genel:['📌 Genel not','pin','#E03131'],ziyaret:['📍 Gezilecek yer','star','#F08C00'],yeme:['🍽 Yeme-içme','food','#E8590C'],konak:['🛏 Konaklama','hotel','#7048E8'],yol:['🚗 Yolculuk','car','#1C7ED6'],aktivite:['🎟 Etkinlik / bilet','ticket','#0B7285'],alisveris:['🛍 Alışveriş','bag','#D6336C'],uyari:['⚠ Uyarı / dikkat','warn','#C92A2A'],foto:['📷 Fotoğraf','camera','#2B8A3E'],diger:['💬 Diğer','info','#6B7391']};
const pinCfg=cat=>{const d=NCAT[cat]||NCAT.genel,u=(S.ui&&S.ui.pins&&S.ui.pins[cat])||{};return{icon:u.icon||d[1],color:u.color||d[2]}};
function pinSvg(icon,color,label,sz=1){const g=label!=null&&label!==''?`<text x="17" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" font-family="Segoe UI,sans-serif">${label}</text>`:`<g transform="translate(9 7.5) scale(.67)" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${G[icon]||G.pin}</g>`;
 return `<svg width="${34*sz}" height="${44*sz}" viewBox="0 0 34 44"><path d="M17 42S3 27.5 3 16.5a14 14 0 0 1 28 0C31 27.5 17 42 17 42z" fill="${color}" stroke="#fff" stroke-width="2"/>${g}</svg>`}
function pinIcon(icon,color,label){return L.divIcon({className:'kpin',html:pinSvg(icon,color,label),iconSize:[34,44],iconAnchor:[17,42],popupAnchor:[0,-38],tooltipAnchor:[0,-36]})}
window.pinSvg=pinSvg;window.NCAT=NCAT;
window.stopIconOpt=(p,i)=>{const c=pinCfg(p.cat||'ziyaret');return{icon:pinIcon(c.icon,p.visited?'#2B8A3E':c.color,String(i+1))}};
window.tripEnsure=t=>{if(!S.trips)S.trips=[];if(S.trips.includes(t))return;if((t.pts&&t.pts.length)||(t.mnotes&&t.mnotes.length)||(t.exp&&t.exp.length)||t.start||t.notes||t.name!=='Yeni gezi')S.trips.push(t)};
const isEmptyTrip=t=>!(t.pts&&t.pts.length)&&!(t.mnotes&&t.mnotes.length)&&!(t.exp&&t.exp.length)&&!t.start&&!t.notes&&!(t.log&&t.log.length);
// ---- açılır kart (not / durak) ----
const glyphSvg=k=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#334" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${(G[k]||G.pin).replace('fill="#fff"','fill="#334"')}</svg>`;
function iconGrid(cur,fn){const g=el('div',{className:'ig'});Object.keys(G).forEach(k=>{const b=el('button',{type:'button',title:GN[k],className:k===cur?'on':'',onclick:e=>{e.preventDefault();fn(k);g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}});b.innerHTML=glyphSvg(k);g.append(b)});return g}
function catSelect(cur,fn){return el('select',{onchange:e=>fn(e.target.value)},...Object.entries(NCAT).map(([k,v])=>el('option',{value:k,textContent:v[0],selected:k===cur})))}
function notePopup(m,touch,redraw,del){const box=el('div',{className:'npop'});
 if(m.img)box.append(el('img',{src:m.img}));
 const ta=el('textarea',{value:m.text||'',placeholder:'Not yazın…',oninput:()=>{m.text=ta.value}});const cc=pinCfg(m.cat);
 const cs=catSelect(m.cat||'genel',v=>{m.cat=v;if(!m.icon)redraw()});const col=el('input',{type:'color',value:m.color||cc.color,style:'width:46px;height:28px;padding:0',title:'Raptiye rengi',oninput:e=>{m.color=e.target.value}});
 box.append(ta,cs,el('div',{className:'r'},'Renk:',col,el('button',{type:'button',textContent:'↺',title:'Türün varsayılan rengi/simgesi',onclick:e=>{e.preventDefault();delete m.color;delete m.icon;touch();redraw()}})),
  iconGrid(m.icon||cc.icon,k=>{m.icon=k}),
  el('div',{className:'r'},el('button',{type:'button',textContent:'Kaydet',onclick:e=>{e.preventDefault();touch();redraw();PMK.get(m)&&PMK.get(m).closePopup()}}),el('button',{type:'button',textContent:'Sil',onclick:e=>{e.preventDefault();if(confirm('Bu not silinsin mi?'))del()}})));
 return box}
function stopPopupEl(p,i,t,touch,draw,route){const box=el('div',{className:'npop'});
 const nm=el('input',{type:'text',value:p.name||'',placeholder:'Durak adı',oninput:()=>{p.name=nm.value}}),nt=el('textarea',{value:p.note||'',placeholder:'Not (saat, rezervasyon, tavsiye…)',oninput:()=>{p.note=nt.value}});
 const vis=el('label',{},el('input',{type:'checkbox',checked:!!p.visited,onchange:e=>{p.visited=e.target.checked}}),' Gidildi / yapıldı');
 box.append(el('b',{textContent:(i+1)+'. durak'}),nm,nt,catSelect(p.cat||'ziyaret',v=>{p.cat=v}),vis,el('div',{className:'r'},el('button',{type:'button',textContent:'Kaydet',onclick:e=>{e.preventDefault();touch();draw()}}),el('button',{type:'button',textContent:'Yol tarifi',onclick:e=>{e.preventDefault();const u='https://www.google.com/maps/dir/?api=1&destination='+p.lat+','+p.lng;window.openUrl?openUrl(u):window.open(u)}})));return box}
window.stopPopup=(mk,p,i,t,touch,draw,route)=>{mk.unbindPopup().bindPopup(stopPopupEl(p,i,t,touch,draw,route),{minWidth:240}).openPopup()};
// ---- EXIF ----
async function exifInfo(file){try{const buf=await file.slice(0,300000).arrayBuffer(),v=new DataView(buf);if(v.getUint16(0)!==0xFFD8)return null;let off=2;
 while(off<v.byteLength-10){const mk=v.getUint16(off),len=v.getUint16(off+2);if(mk===0xFFE1&&v.getUint32(off+4)===0x45786966)return tiff(v,off+10);if((mk&0xFF00)!==0xFF00)break;off+=2+len}}catch(e){}return null}
function tiff(v,b){const le=v.getUint16(b)===0x4949,u16=o=>v.getUint16(b+o,le),u32=o=>v.getUint32(b+o,le);const rd=o=>{const n=u16(o),r={};for(let i=0;i<n;i++){const e=o+2+i*12;r[u16(e)]={t:u16(e+2),n:u32(e+4),v:e+8}}return r};
 const i0=rd(u32(4));const rat=(o,k)=>u32(o+k*8)/(u32(o+k*8+4)||1);const out={};
 if(i0[0x8825]){const g=rd(u32(i0[0x8825].v));if(g[2]&&g[4]){const la=u32(g[2].v),lo=u32(g[4].v);let lat=rat(la,0)+rat(la,1)/60+rat(la,2)/3600,lng=rat(lo,0)+rat(lo,1)/60+rat(lo,2)/3600;const lr=String.fromCharCode(v.getUint8(b+g[1].v)),or=String.fromCharCode(v.getUint8(b+g[3].v));if(lr==='S')lat=-lat;if(or==='W')lng=-lng;if(isFinite(lat)&&isFinite(lng)&&(lat||lng))out.lat=lat,out.lng=lng}}
 if(i0[0x8769]){const x=rd(u32(i0[0x8769].v));if(x[0x9003]){const o=u32(x[0x9003].v);let s='';for(let i=0;i<19;i++)s+=String.fromCharCode(v.getUint8(b+o+i));out.date=s.slice(0,10).replace(/:/g,'-');out.time=s.slice(11,16)}}
 return out}
async function photoThumb(file){const url=URL.createObjectURL(file);try{const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)}finally{URL.revokeObjectURL(url)}}
// ---- ana kurulum ----
window.TripPins={install(t,map,touch){t.mnotes=t.mnotes||[];let mm=[];let pending=null,noteMode=false;
 const redraw=()=>{mm.forEach(x=>x.remove());mm=[];t.mnotes.forEach(m=>{const c=pinCfg(m.cat||'genel');const mk=L.marker([m.lat,m.lng],{icon:pinIcon(m.icon||c.icon,m.color||c.color),draggable:true,title:''}).addTo(map);PMK.set(m,mk);
   const first=(m.text||'').split('\n')[0];mk.bindTooltip(first?first.slice(0,80):(NCAT[m.cat||'genel'][0]),{direction:'top',offset:[0,-34]});
   mk.on('dragend',()=>{const ll=mk.getLatLng();m.lat=ll.lat;m.lng=ll.lng;touch()});
   mk.on('click',()=>{mk.unbindPopup().bindPopup(notePopup(m,touch,()=>{redraw();window.__tripPanelRefresh&&window.__tripPanelRefresh()},()=>{t.mnotes=t.mnotes.filter(x=>x!==m);touch();redraw();window.__tripPanelRefresh&&window.__tripPanelRefresh()}),{minWidth:240}).openPopup()});mm.push(mk)})};
 const addAt=(lat,lng,props)=>{const m=Object.assign({id:uid(),lat,lng,text:'',cat:'genel'},props);t.mnotes.push(m);touch();redraw();window.__tripPanelRefresh&&window.__tripPanelRefresh();setTimeout(()=>PMK.get(m)&&PMK.get(m).fire('click'),50);return m};
 const nb=btn('📌 Haritaya not',()=>{noteMode=!noteMode;window.__tripNote=noteMode;nb.classList.toggle('on',noteMode);map.getContainer().style.cursor=noteMode?'crosshair':'';if(noteMode)toast('Notu bırakmak istediğiniz yere tıklayın.')},'Haritaya raptiyeli not bırak');
 map.on('click',e=>{if(pending){const f=pending;pending=null;window.__tripNote=false;map.getContainer().style.cursor='';f(e.latlng);return}if(!noteMode)return;noteMode=false;window.__tripNote=false;nb.classList.remove('on');map.getContainer().style.cursor='';addAt(e.latlng.lat,e.latlng.lng,{})});
 // fotoğraf
 const fi=el('input',{type:'file',accept:'image/*',multiple:true,hidden:true,onchange:async()=>{const fs=[...fi.files];fi.value='';let ok=0,no=0;for(const f of fs){const ex=await exifInfo(f),img=await photoThumb(f).catch(()=>null);if(!img){toast(f.name+' açılamadı (JPEG/PNG kullanın).');continue}
   const props={cat:'foto',img,text:f.name.replace(/\.[^.]+$/,'')+(ex&&ex.date?'  ('+ex.date+(ex.time?' '+ex.time:'')+')':'')};
   if(ex&&ex.lat!=null){addAt(ex.lat,ex.lng,props);ok++;map.setView([ex.lat,ex.lng],Math.max(map.getZoom(),13))}
   else{no++;await new Promise(res=>{window.__tripNote=true;map.getContainer().style.cursor='crosshair';toast('“'+f.name+'” dosyasında konum bilgisi yok. Haritada yerini tıklayın.');pending=ll=>{addAt(ll.lat,ll.lng,props);res()}})}}
  if(ok)toast(ok+' fotoğraf GPS konumuna eklendi.')}});
 const pb=btn('📷 Fotoğraf ekle',()=>fi.click(),'Fotoğraftaki GPS bilgisi varsa haritada ilgili noktaya eklenir');
 // işaretler paneli
 const ib=btn('🎨 İşaretler',()=>{const old=document.getElementById('pinpanel');if(old){old.remove();return}openPinPanel(document.getElementById('tripw'),()=>{redraw();window.__trip&&window.__trip.draw&&window.__trip.draw()})},'Raptiye simgelerini ve renklerini kişiselleştir');
 // katmanlar
 const osm=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}),sat=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Tiles © Esri'}),topo=L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',{maxZoom:17,attribution:'© OpenTopoMap'}),lab=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',{maxZoom:19});
 const base={'🗺 Sokak':osm,'🛰 Uydu':sat,'⛰ Arazi':topo};const cur=(S.ui&&S.ui.baselayer)||'🗺 Sokak';(base[cur]||osm).addTo(map);if(cur==='🛰 Uydu')lab.addTo(map);
 L.control.layers(base,{'Yer adları (uydu üstünde)':lab},{position:'topright'}).addTo(map);
 map.on('baselayerchange',e=>{S.ui.baselayer=e.name;save();if(e.name==='🛰 Uydu'&&!map.hasLayer(lab))lab.addTo(map)});
 redraw();return{draw:redraw,noteBtn:nb,extra:[pb,ib]}}};
function openPinPanel(host,onChange){const p=el('div',{id:'pinpanel'});host.append(p);S.ui.pins=S.ui.pins||{};
 const draw=()=>{p.textContent='';p.append(el('div',{style:'display:flex;align-items:center'},el('b',{style:'flex:1',textContent:'🎨 İşaret ve renkler'}),el('button',{textContent:'✕',onclick:()=>p.remove()})),el('p',{style:'color:var(--muted);font-size:12px',textContent:'Her not türü için raptiye simgesi ve rengi seçin. Bir notun kendi kartından da tek tek değiştirebilirsiniz.'}));
  Object.entries(NCAT).forEach(([k,v])=>{const c=pinCfg(k);const pv=el('span');pv.innerHTML=pinSvg(c.icon,c.color);const col=el('input',{type:'color',value:c.color,style:'width:36px;height:28px;padding:0',oninput:e=>{(S.ui.pins[k]=S.ui.pins[k]||{}).color=e.target.value;save();pv.innerHTML=pinSvg(pinCfg(k).icon,pinCfg(k).color);onChange()}});
   const row=el('div',{className:'row'},pv,el('div',{style:'flex:1'},el('div',{textContent:v[0],style:'font-weight:600'}),(()=>{const g=el('div',{className:'ig'});Object.keys(G).forEach(ik=>{const b=el('button',{title:GN[ik],className:ik===c.icon?'on':'',onclick:()=>{(S.ui.pins[k]=S.ui.pins[k]||{}).icon=ik;save();onChange();draw()}});b.innerHTML=glyphSvg(ik);g.append(b)});return g})()),col);p.append(row)});
  p.append(el('p',{},btn('Varsayılanlara dön',()=>{S.ui.pins={};save();onChange();draw()})))};draw()}
// ---- rota listesi ----
function tripList(){S.trips=S.trips||[];kd(d=>{const sel=new Set();const draw=()=>{d.textContent='';d.append(el('h3',{textContent:'🗺 Harita ve gezi rotaları'}));
  const empt=S.trips.filter(isEmptyTrip).length;
  if(!S.trips.length)d.append(el('p',{style:'color:var(--muted)',textContent:'Kayıtlı rota yok.'}));
  const box=el('div',{style:'max-height:50vh;overflow:auto'});
  S.trips.slice().sort((a,b)=>(b.upd||0)-(a.upd||0)).forEach(t=>{const em=isEmptyTrip(t);box.append(el('div',{style:'display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)'},
   el('input',{type:'checkbox',checked:sel.has(t.id),onchange:e=>{e.target.checked?sel.add(t.id):sel.delete(t.id);draw2()}}),
   el('span',{style:'flex:1;min-width:0',innerHTML:''},el('b',{textContent:'🗺 '+t.name}),el('small',{style:'display:block;color:var(--muted)',textContent:(em?'boş · ':'')+(t.pts||[]).length+' durak'+((t.mnotes||[]).length?' · '+t.mnotes.length+' not':'')+(t.start?' · '+t.start:'')+(t.total?' · '+fmtKm(t.total.d):'')})),
   btn('Aç',()=>{closeKd();tripWork(t.id)}),btn('✏',async()=>{const v=await ask('Rota adı',{value:t.name});if(v&&v.trim()){t.name=v.trim();save();draw()}},'Adını değiştir'),
   btn('🗑',()=>{if(confirm('“'+t.name+'” silinsin mi?')){S.trips=S.trips.filter(x=>x!==t);save();draw();refreshHome&&refreshHome()}},'Sil')))});
  d.append(box);const delSel=btn('Seçilenleri sil',()=>{if(!sel.size)return;if(confirm(sel.size+' rota silinsin mi?')){S.trips=S.trips.filter(x=>!sel.has(x.id));save();draw();refreshHome&&refreshHome()}});
  d.append(el('div',{className:'acts'},btn('+ Yeni gezi rotası',()=>{closeKd();tripWork()}),btn('Tümünü seç',()=>{S.trips.forEach(t=>sel.add(t.id));draw()}),delSel,...(empt?[btn('Boşları temizle ('+empt+')',()=>{S.trips=S.trips.filter(t=>!isEmptyTrip(t));save();draw();refreshHome&&refreshHome()})]:[]),btn('Kapat',closeKd)));
  function draw2(){delSel.textContent='Seçilenleri sil'+(sel.size?' ('+sel.size+')':'')}};draw()})}
window.tripList=tripList;
