// 1.12 B: sayfa arka planları (hazır görünümler, doku, degrade, görsel + saydamlık), şablon galerisi, resim saydamlığı
(function(){
const svgData=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const TX={
 grain:()=>svgData("<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35 0 0 0 0 .3 0 0 0 0 .25 0 0 0 .13 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>")+' 0 0/220px 220px',
 kraft:()=>svgData("<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.55 .08' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35 0 0 0 0 .22 0 0 0 0 .1 0 0 0 .22 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>")+' 0 0/260px 260px',
 old:()=>`radial-gradient(ellipse at center,transparent 55%,rgba(120,80,30,.28) 100%),`+svgData("<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.03' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5 0 0 0 0 .35 0 0 0 0 .15 0 0 0 .35 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>")+' 0 0/300px 300px'
};
const GRADS=[['Gün batımı','linear-gradient(160deg,#FFE3D1,#FFD6E8 55%,#E6D9FF)'],['Okyanus','linear-gradient(160deg,#E3F6FF,#D4E8FF 55%,#E4E1FF)'],['Orman','linear-gradient(160deg,#EAF8E1,#D7F0E3 60%,#E1F3F8)'],['Şeftali','linear-gradient(160deg,#FFF3E0,#FFE0E0)'],['Gece','linear-gradient(160deg,#20243A,#2E2A4F)'],['Karatahta','linear-gradient(160deg,#25322E,#1E2926)'],['Gül','linear-gradient(160deg,#FFEAF3,#FFD9E6)'],['Gökkuşağı','linear-gradient(120deg,#FFE1E1,#FFF1D6,#E6F8DC,#DCEEFF,#EBDDFF)']];
const PRESETS=[
 ['Beyaz',{}],['Krem kâğıt',{pc:'#FBF5E6'}],['Nane',{pc:'#E8F7EE'}],['Gül',{pc:'#FDEBF1'}],['Lavanta',{pc:'#EEE9FB'}],['Gökyüzü',{pc:'#E7F3FD'}],['Limon',{pc:'#FFF9D6'}],
 ['Çizgili',{t:'lines'}],['Geniş çizgili',{t:'wide'}],['Kareli',{t:'grid'}],['Noktalı',{t:'dots'}],['Eşkenar nokta',{t:'iso'}],['Cornell',{t:'cornell'}],['Okul defteri',{t:'margin'}],
 ['Mühendislik',{t:'grid',pc:'#F1F8E4',lc:'#6BA36B'}],['Teknik mavi',{t:'grid',pc:'#1D3F7A',lc:'#9CC4FF',ic:'#EAF3FF'}],['Karatahta',{grad:GRADS[5][1],ic:'#F1F5EF',t:'dots',lc:'#8FA89B'}],['Gece defteri',{grad:GRADS[4][1],ic:'#E9ECFF',t:'lines',lc:'#6C75B8'}],
 ['Kraft',{tx:'kraft',pc:'#D9B98C'}],['Eski kâğıt',{tx:'old',pc:'#F1E2BD'}],['Kâğıt tanesi',{tx:'grain',pc:'#FFFFFF'}],['Günlük (pembe nokta)',{t:'dots',pc:'#FFF4F7',lc:'#E58AA8'}],
 ['Gün batımı',{grad:GRADS[0][1]}],['Okyanus',{grad:GRADS[1][1]}],['Orman',{grad:GRADS[2][1]}],['Gökkuşağı',{grad:GRADS[7][1]}]];
const KEYS=['t','ls','lc','pc','ic','grad','tx','img','io','im','m','cols','wm','bd','bc'];

// --- pgStyle genişletme ---
const pgStyle0=pgStyle;
pgStyle=function(g){const r=pgStyle0(g);const L=[];if(r.bg)L.push(r.bg);
 if(g.tx&&TX[g.tx])L.push(TX[g.tx]());
 if(g.img){const op=Math.max(.05,Math.min(1,(g.io==null?100:g.io)/100));const pc=g.pc||'var(--paper)';const a=Math.round((1-op)*100);
  if(a>0)L.push(`linear-gradient(color-mix(in srgb,${pc} ${a}%,transparent),color-mix(in srgb,${pc} ${a}%,transparent))`);
  const fit=g.im==='tile'?'0 0/320px auto repeat':g.im==='contain'?'center/contain no-repeat':'center/cover no-repeat';L.push(`url("${g.img}") ${fit}`)}
 else if(g.grad)L.push(g.grad);
 return {bg:L.join(','),ls:r.ls}};
const applyPg0=applyPg;
applyPg=function(){applyPg0();const e=$('#editor');if(!e)return;const p=page();const g=(p&&p.pg)||{};e.style.color=g.ic||'';if(g.img||g.grad||g.tx){e.classList.add('pgx')}};

// --- hazır görünüm uygula ---
function setPg(p,cfg,keep){const g=p.pg||(p.pg={});KEYS.forEach(k=>{if(keep&&keep.includes(k))return;delete g[k]});Object.assign(g,cfg);p.pg=g;save();applyPg()}
function preview(cfg,w,h){const d=el('div',{style:`width:${w}px;height:${h}px;border-radius:6px;border:1px solid var(--line);overflow:hidden`});const st=pgStyle(Object.assign({ls:12},cfg,{ls:cfg.ls||12}));d.style.background=st.bg||'none';d.style.backgroundColor=cfg.pc||(cfg.grad?'':'var(--paper)');return d}
function presetGrid(p,after){const g=el('div',{style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px'});
 PRESETS.forEach(([n,c])=>{const b=el('button',{style:'padding:4px;margin:0;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px',onclick:()=>{setPg(p,c,['img','io','im','wm']);after&&after()}});b.append(preview(c,84,54),el('span',{textContent:n}));g.append(b)});return g}
function needPage(){const p=page();if(!p||!['yazi','belge'].includes(view.mode)){toast('Önce Hızlı Not ya da Belge açın.');return null}return p}
async function pickImage(){return new Promise(res=>{const i=el('input',{type:'file',accept:'image/*'});i.onchange=async()=>{const f=i.files[0];if(!f)return res(null);res(await shrink(f))};i.click()})}

// --- yeni "Sayfa görünümü" penceresi ---
function bgDialog(){const p=needPage();if(!p)return;const g=p.pg||(p.pg={});
 kd(d=>{d.style.width='min(820px,95vw)';d.style.maxHeight='90vh';d.style.overflow='auto';
  const box=el('div');d.append(box);
  const row=(n,c)=>box.append(el('div',{style:'display:flex;gap:10px;align-items:center;margin:6px 0'},el('span',{textContent:n,style:'width:140px;font-size:13px'}),c));
  const draw=()=>{box.textContent='';box.append(el('h3',{textContent:'🖼 Sayfa görünümü ve arka plan'}));
   box.append(el('div',{textContent:'Hazır görünümler',style:'font-weight:700;margin:6px 0'}),presetGrid(p,draw));
   box.append(el('div',{textContent:'Degrade',style:'font-weight:700;margin:12px 0 6px'}));
   const gg=el('div',{style:'display:flex;gap:8px;flex-wrap:wrap'});GRADS.forEach(([n,v])=>gg.append(el('button',{title:n,style:`width:52px;height:34px;margin:0;padding:0;background:${v};border:2px solid ${g.grad===v?'var(--blue)':'var(--line)'}`,onclick:()=>{setPg(p,{grad:v,ic:/#(2|1)[0-9A-F]{5}/i.test(v.slice(25,40))&&n.match(/Gece|Karatahta/)?'#EEF1FF':g.ic},['t','ls','lc','wm']);delete g.img;draw()}})));box.append(gg);
   box.append(el('div',{textContent:'Doku ve renkler',style:'font-weight:700;margin:12px 0 6px'}));
   row('Doku',el('select',{onchange:e=>{g.tx=e.target.value||undefined;if(!g.tx)delete g.tx;save();applyPg()}},...[['','Yok'],['grain','Kâğıt tanesi'],['kraft','Kraft'],['old','Eski kâğıt']].map(([v,t])=>el('option',{value:v,textContent:t,selected:(g.tx||'')===v}))));
   row('Kağıt rengi',el('input',{type:'color',value:g.pc||'#ffffff',oninput:e=>{g.pc=e.target.value;delete g.grad;save();applyPg()}}));
   row('Yazı rengi',el('input',{type:'color',value:g.ic||'#1c2440',oninput:e=>{g.ic=e.target.value;save();applyPg()}}));
   row('Çizgi/desen rengi',el('input',{type:'color',value:g.lc||'#8aa4d3',oninput:e=>{g.lc=e.target.value;save();applyPg()}}));
   row('Çizgi aralığı',el('input',{type:'range',min:18,max:60,value:g.ls||32,oninput:e=>{g.ls=+e.target.value;save();applyPg()}}));
   box.append(el('div',{textContent:'Görsel arka plan',style:'font-weight:700;margin:12px 0 6px'}));
   const imgRow=el('div',{className:'acts'},btn(g.img?'Görseli değiştir':'Görsel seç…',async()=>{const s=await pickImage();if(!s)return;g.img=s;if(g.io==null)g.io=35;delete g.grad;save();applyPg();draw()}));
   if(g.img)imgRow.append(btn('Görseli kaldır',()=>{delete g.img;save();applyPg();draw()}));box.append(imgRow);
   if(g.img){row('Görünürlük',el('input',{type:'range',min:5,max:100,value:g.io==null?100:g.io,oninput:e=>{g.io=+e.target.value;save();applyPg()}}));
    row('Yerleşim',el('select',{onchange:e=>{g.im=e.target.value;save();applyPg()}},...[['cover','Kapla'],['contain','Sığdır'],['tile','Döşe']].map(([v,t])=>el('option',{value:v,textContent:t,selected:(g.im||'cover')===v}))))}
   box.append(el('div',{textContent:'Düzen',style:'font-weight:700;margin:12px 0 6px'}));
   row('Kenar boşluğu',el('input',{type:'range',min:0,max:160,value:g.m||0,oninput:e=>{g.m=+e.target.value;save();applyPg()}}));
   row('Sütun sayısı',el('select',{onchange:e=>{g.cols=+e.target.value;save();applyPg()}},...[1,2,3].map(n=>el('option',{value:n,textContent:n,selected:(g.cols||1)===n}))));
   row('Filigran yazısı',el('input',{value:g.wm||'',placeholder:'Örn. TASLAK',oninput:e=>{g.wm=e.target.value;save();applyPg()}}));
   row('Sayfa çerçevesi',el('input',{type:'range',min:0,max:6,value:g.bd||0,oninput:e=>{g.bd=+e.target.value;save();applyPg()}}));
   box.append(el('div',{className:'acts',style:'margin-top:12px'},btn('Şablon galerisi',()=>{closeKd();templateGallery()}),btn('Sıfırla',()=>{p.pg={};Object.keys(g).forEach(k=>delete g[k]);save();applyPg();draw()}),btn('Tamam',closeKd)))};
  draw()})}
pgDialog=bgDialog;window.pgDialog=bgDialog;

// --- Hızlı arka plan düğmesi (Hızlı Not çubuğu + Belge şeridi) ---
function quickBg(e){const p=needPage();if(!p)return;const pop=el('div',{style:'position:fixed;z-index:80;background:var(--paper);border:1px solid var(--line);border-radius:14px;box-shadow:0 14px 40px #0005;padding:10px;width:min(480px,92vw);max-height:70vh;overflow:auto'});
 const close=()=>pop.remove();const grid=presetGrid(p,()=>{});pop.append(el('div',{style:'display:flex;justify-content:space-between;margin-bottom:6px'},el('b',{textContent:'Arka plan'}),el('span',{},btn('Tüm ayarlar',()=>{close();bgDialog()}),btn('Şablonlar',()=>{close();templateGallery()}),btn('✕',close))),grid);
 document.body.append(pop);const r=(e.currentTarget||e.target).getBoundingClientRect();pop.style.left=Math.max(6,Math.min(r.left,innerWidth-pop.offsetWidth-6))+'px';pop.style.top=Math.min(r.bottom+6,innerHeight-pop.offsetHeight-6)+'px';
 setTimeout(()=>document.addEventListener('mousedown',function h(ev){if(!pop.contains(ev.target)){pop.remove();document.removeEventListener('mousedown',h)}}),0)}
{const h=window.qbarHook;window.qbarHook=function(){h&&h();const q=$('#qbar');if(q&&!q.querySelector('.bgq')&&YZ){const b=YZ.ib('image','Arka plan ve şablonlar',e=>quickBg(e));b.classList.add('bgq');q.insertBefore(b,q.querySelector('.casebtn')||q.firstChild)}}}
{const h=window.ribHook;window.ribHook=function(){h&&h();const r=$('#ribbon .grp');if(r&&!r.querySelector('.bgq')&&YZ){const b=YZ.rb?YZ.rb('image','Arka plan',e=>quickBg(e)):null;if(b){b.classList.add('bgq');r.append(b)}}}}

// --- Şablon galerisi ---
const D=()=>new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
const tbl=(h,n)=>`<table><tr>${h.map(x=>`<td><b>${x}</b></td>`).join('')}</tr>${('<tr>'+h.map(()=>'<td><br></td>').join('')+'</tr>').repeat(n)}</table><p><br></p>`;
const chk=a=>a.map(x=>`<p><input type="checkbox">&nbsp;${x}</p>`).join('');
const GT=[
 ['Günlük plan','Bugünün önceliklerini ve saatlerini planlayın',()=>`<h1>Günlük plan</h1><p>${D()}</p><h3>🎯 En önemli 3 iş</h3>${chk(['','',''])}<h3>🕒 Saat planı</h3>${tbl(['Saat','Plan'],8)}<h3>📝 Notlar</h3><p><br></p>`,PRESETS[1][1]],
 ['Haftalık plan','Pazartesiden pazara tablo',()=>`<h1>Haftalık plan</h1>${tbl(['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'],6)}<h3>Hedefler</h3>${chk(['',''])}`,{t:'grid',pc:'#F6FAFF',lc:'#9CC4FF'}],
 ['Toplantı notu','Gündem, katılımcılar, kararlar',()=>`<h1>Toplantı notu</h1><p><b>Tarih:</b> ${D()}<br><b>Konu:</b> </p><h3>Katılımcılar</h3><ul><li><br></li></ul><h3>Gündem</h3><ol><li><br></li></ol><h3>Kararlar</h3>${chk([''])}<h3>Aksiyonlar</h3>${tbl(['Kim','Ne','Ne zamana'],3)}`,{pc:'#FFFFFF'}],
 ['Ders notu (Cornell)','Anahtar sorular, notlar, özet',()=>`<h1>Ders notu</h1><p>Ders: &nbsp;&nbsp; Konu: &nbsp;&nbsp; Tarih: ${D()}</p><table><tr><td style="width:30%"><b>Anahtar sorular</b></td><td><b>Notlar</b></td></tr><tr><td><br><br><br></td><td><br><br><br><br></td></tr><tr><td colspan="2"><b>Özet</b><br><br></td></tr></table>`,{t:'cornell'}],
 ['Proje planı','Hedef, aşamalar, riskler',()=>`<h1>Proje planı</h1><h3>Amaç</h3><p><br></p><h3>Aşamalar</h3>${tbl(['Aşama','Sorumlu','Başlangıç','Bitiş','Durum'],5)}<h3>Riskler</h3><ul><li><br></li></ul>`,{pc:'#F4F7FF'}],
 ['Kitap notu','Alıntılar ve çıkarımlar',()=>`<h1>Kitap notu</h1><p><b>Kitap:</b> &nbsp; <b>Yazar:</b> &nbsp; <b>Okuma tarihi:</b> ${D()}</p><h3>Özet</h3><p><br></p><h3>Alıntılar</h3><blockquote><br></blockquote><h3>Çıkarımlar</h3><ul><li><br></li></ul><p>Puan: ☆☆☆☆☆</p>`,PRESETS[19][1]],
 ['Alışveriş listesi','Onay kutulu liste',()=>`<h1>🛒 Alışveriş listesi</h1>${chk(['','','','','',''])}`,{t:'lines',pc:'#FFFBE8'}],
 ['Yapılacaklar','Öncelik sıralı görevler',()=>`<h1>✅ Yapılacaklar</h1><h3>Acil</h3>${chk(['',''])}<h3>Bu hafta</h3>${chk(['',''])}<h3>Sonra</h3>${chk(['',''])}`,{pc:'#F1FBF4'}],
 ['Günlük (journal)','Günün yazısı ve duygular',()=>`<h1>📔 ${D()}</h1><h3>Bugün neler oldu?</h3><p><br></p><h3>Minnettar olduklarım</h3><ol><li><br></li><li><br></li><li><br></li></ol><h3>Yarın için</h3><p><br></p>`,PRESETS[21][1]],
 ['Alışkanlık takibi','Haftalık işaretleme tablosu',()=>`<h1>Alışkanlık takibi</h1>${tbl(['Alışkanlık','Pzt','Sal','Çar','Per','Cum','Cmt','Paz'],7)}`,{t:'grid',pc:'#FFF8F1',lc:'#F4B183'}],
 ['Bütçe','Gelir-gider tablosu',()=>`<h1>Aylık bütçe</h1><h3>Gelirler</h3>${tbl(['Kalem','Tutar'],4)}<h3>Giderler</h3>${tbl(['Kalem','Tutar','Not'],8)}<p><b>Kalan:</b> </p>`,{pc:'#F3FAF5'}],
 ['Seyahat planı','Rota, konaklama, bavul',()=>`<h1>✈️ Seyahat planı</h1><p><b>Nereye:</b> &nbsp; <b>Tarih:</b> </p><h3>Gün gün</h3>${tbl(['Gün','Yer','Plan'],5)}<h3>Konaklama</h3><p><br></p><h3>Bavul listesi</h3>${chk(['','',''])}`,{grad:GRADS[1][1]}],
 ['Tarif','Malzeme ve yapılış',()=>`<h1>🍳 Tarif</h1><p>Kişi: &nbsp; Süre: </p><h3>Malzemeler</h3><ul><li><br></li></ul><h3>Yapılışı</h3><ol><li><br></li></ol>`,{pc:'#FFF7EB',tx:'grain'}],
 ['Beyin fırtınası','Fikirler, artılar, eksiler',()=>`<h1>💡 Beyin fırtınası</h1><p><b>Konu:</b> </p><h3>Fikirler</h3><ul><li><br></li><li><br></li><li><br></li></ul>${tbl(['Artılar','Eksiler'],4)}`,{t:'dots',pc:'#FFFDF0'}],
 ['SWOT analizi','Güçlü/zayıf yönler, fırsat/tehdit',()=>`<h1>SWOT analizi</h1><table><tr><td><b>Güçlü yönler</b><br><br></td><td><b>Zayıf yönler</b><br><br></td></tr><tr><td><b>Fırsatlar</b><br><br></td><td><b>Tehditler</b><br><br></td></tr></table>`,{pc:'#FFFFFF'}],
 ['Karatahta ders','Koyu zeminde beyaz yazı',()=>`<h1>Ders başlığı</h1><p><br></p>`,PRESETS[16][1]],
 ['Mühendislik defteri','Yeşil kareli teknik not',()=>`<h1>Mühendislik notları</h1><p>Proje: &nbsp; Tarih: ${D()}</p><p><br></p>`,PRESETS[14][1]]
];
function templateGallery(){kd(d=>{d.style.width='min(900px,96vw)';d.style.maxHeight='90vh';d.style.overflow='auto';
 d.append(el('h3',{textContent:'📑 Şablon galerisi'}),el('p',{style:'font-size:12px;color:var(--mut)',textContent:'Bir şablon seçin: yeni sayfa olarak açılır. Canva gibi sitelerden indirdiğiniz görseli, açıldıktan sonra Sayfa görünümü > Görsel arka plan ile ekleyebilirsiniz.'}));
 const g=el('div',{style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px'});
 GT.forEach(([n,sub,fn,cfg])=>{const b=el('button',{style:'padding:6px;margin:0;text-align:left',onclick:()=>{closeKd();view.filter='nb';view.mode='belge';const p=addPage({title:n,html:fn().replace(/^<h1>.*?<\/h1>/,''),kind:'belge'});p.pg=Object.assign({},cfg);save();openPage(p.id);setTimeout(applyPg,50)}});
  const pv=preview(cfg,168,86);pv.style.display='block';b.append(pv,el('div',{textContent:n,style:'font-weight:700;margin-top:4px'}),el('div',{textContent:sub,style:'font-size:11px;color:var(--mut)'}));g.append(b)});
 d.append(g,el('div',{className:'acts',style:'margin-top:10px'},btn('Kapat',closeKd)))})}
window.templateGallery=templateGallery;
templates=function(){templateGallery()};
{const m=MENUS['Düzenle'];MENUS['Düzenle']=()=>[...m(),['📑 Şablon galerisi',templateGallery],['🖼 Arka plan ve sayfa görünümü',bgDialog]]}

// --- Resim: tıklayınca saydamlık / boyut paneli ---
let bar=null;
function imgBar(img){bar&&bar.remove();const ed=$('#editor');if(!ed||!ed.contains(img))return;bar=el('div',{style:'position:fixed;z-index:70;background:var(--paper);border:1px solid var(--line);border-radius:12px;box-shadow:0 10px 30px #0005;padding:8px 10px;display:flex;gap:10px;align-items:center;font-size:12px;flex-wrap:wrap;max-width:94vw'});
 const sl=(n,min,max,val,fn)=>el('label',{style:'display:flex;gap:4px;align-items:center'},n,el('input',{type:'range',min,max,value:val,style:'width:90px',oninput:e=>{fn(+e.target.value);edCh()}}));
 const op=Math.round((parseFloat(img.style.opacity||1))*100),wd=parseInt(img.style.width)||Math.round(img.getBoundingClientRect().width),rd=parseInt(img.style.borderRadius)||0;
 bar.append(sl('Görünürlük',10,100,op,v=>img.style.opacity=v/100),sl('Boyut',60,900,wd,v=>{img.style.width=v+'px';img.style.height='auto'}),sl('Köşe',0,60,rd,v=>img.style.borderRadius=v+'px'),
  btn('Gölge',()=>{img.style.boxShadow=img.style.boxShadow?'':'0 6px 18px rgba(0,0,0,.28)';edCh()}),btn('Sil',()=>{img.remove();bar.remove();bar=null;edCh()}),btn('✕',()=>{bar.remove();bar=null}));
 document.body.append(bar);const r=img.getBoundingClientRect();bar.style.left=Math.max(6,Math.min(r.left,innerWidth-bar.offsetWidth-6))+'px';bar.style.top=Math.max(6,Math.min(r.top-bar.offsetHeight-8<6?r.bottom+8:r.top-bar.offsetHeight-8,innerHeight-bar.offsetHeight-6))+'px'}
document.addEventListener('click',e=>{const img=e.target.closest&&e.target.closest('#editor img');if(img&&!e.defaultPrevented){setTimeout(()=>imgBar(img),0)}else if(bar&&!bar.contains(e.target)){bar.remove();bar=null}});
})();
