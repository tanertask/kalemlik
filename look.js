'use strict';
// ================= 1.6: kişiselleştirme (tema, renk, simge paketi, panel yerleri) =================
(()=>{
const T=[
 // id, ad, koyu, bg, panel, paper, ink, muted, line, vurgu, sel, üst1, üst2, üst3, üstYazı, masa, hızlıNot, çizgi, vurguÜstüYazı
 ['acik','Açık',0,'#F4F5FA','#FBFBFE','#FFFFFF','#1C2440','#6B7391','#E4E7F2','#5468E7','#ECEEFD','#232B52','#3B3285','#5B3E9E','#FFFFFF','#E9EBF3','#FFFBEA','#E9E2BE'],
 ['koyu','Koyu',1,'#12141F','#181B29','#202435','#EBEDF7','#959CBA','#2E3348','#8494FF','#2B3157','#151833','#1E1F4A','#2B2060','#FFFFFF','#0C0E16','#2A2D3E','#373B52'],
 ['sepya','Sepya',0,'#EFE4CF','#F4EBD9','#FBF5E8','#3F2E1F','#8C7660','#DCCBAA','#9A5B24','#E9D8B6','#5A3D26','#6E4B2F','#84603C','#FFF6E6','#DDCDAE','#F8EBC9','#E2CFA2'],
 ['gri','Gri',0,'#EDEEF0','#F6F6F7','#FFFFFF','#2A2D33','#737984','#D6D9DE','#4F5B6B','#E3E6EB','#353A42','#444A54','#565D69','#F2F4F7','#DCDEE2','#F7F7F8','#E1E3E7'],
 ['sade','Sade',0,'#FFFFFF','#FAFAFA','#FFFFFF','#161616','#7A7A7A','#EAEAEA','#1A1A1A','#F2F2F2','#FFFFFF','#FFFFFF','#FFFFFF','#161616','#F3F3F3','#FFFFFF','#EEEEEE','#FFFFFF',{r:6,sh:'none'}],
 ['minimal','Minimal',0,'#FAF9F7','#F5F4F1','#FFFFFF','#2B2B2B','#8B8B8B','#E6E3DD','#3A3A3A','#EFEDE8','#FAF9F7','#FAF9F7','#FAF9F7','#2B2B2B','#EFEDE8','#FFFFFF','#F0EEE9','#FFFFFF',{r:3,sh:'none'}],
 ['nane','Nane (yumuşak)',0,'#ECEDE8','#F4F4F0','#FBFBF8','#25302C','#74807B','#DFE1DA','#3FBF93','#D3F0E3','#EDEEE9','#E4EFE9','#D3EBDF','#1F3A30','#E0E2DC','#FAFAF6','#E3E4DC','#06281C',{r:16,sh:'soft'}],
 ['adacayi','Adaçayı (akademik)',0,'#EFEBDF','#F6F3EA','#FBFAF4','#38402F','#7C846E','#DDD8C6','#5E6B4F','#E2E4D2','#6B7660','#778269','#5E6B4F','#F5F4EA','#E3DFD0','#F7F4E8','#E1DCC6','#FFFFFF',{r:12,sh:'soft'}],
 ['krem-siyah','Krem + siyah (ajanda)',0,'#EEE8DC','#F5F0E6','#FBF8F1','#1B1B1B','#7D786C','#E0D9C8','#E4527C','#F6E1A8','#151515','#1E1E1E','#2A2A2A','#F5F0E6','#E6DFCF','#FFF6D8','#E4DCC8','#FFFFFF',{r:12,sh:'soft'}],
 ['pastel','Pastel gün batımı',0,'#E4EDE6','#EAF1EA','#FFF8F0','#3E4A42','#7A877D','#D3DDD0','#657166','#F3D9CB','#657166','#7E8D80','#99CDD8','#FFF8F0','#DAE5DD','#FDE8D3','#EBD6C3','#FFFFFF',{r:12,sh:'soft'}],
 ['gazete','Gazete (krem + siyah)',0,'#EDE8D8','#F4F0E3','#FAF8F0','#1A1A1A','#6F6A5C','#CFC8B4','#1A1A1A','#E6DFC4','#1A1A1A','#262626','#333333','#F3EFE2','#E0DAC6','#FBF6DE','#D8D0B6','#FFFFFF',{r:2,sh:'none'}],
 ['eski-gazete','Eski gazete (kırmızı)',0,'#E9DCC0','#F0E5CC','#F7EFDB','#2A1F17','#85705A','#D2C19D','#B5424A','#F0D5C9','#7B2D32','#8F3A3F','#A64A4F','#F7EFDB','#DCCBA8','#F7ECCB','#DCC9A0','#FFFFFF',{r:4,sh:'soft'}],
 ['moda','Moda (siyah-beyaz-kırmızı)',0,'#EDEDED','#F6F6F6','#FFFFFF','#141414','#7A7A7A','#D9D9D9','#C8102E','#F6D9DE','#111111','#1B1B1B','#C8102E','#FFFFFF','#E2E2E2','#FFFFFF','#E6E6E6','#FFFFFF',{r:8,sh:'soft'}],
 ['sari-modern','Sarı modern (beyaz)',0,'#F6F7FB','#FFFFFF','#FFFFFF','#101828','#667085','#E4E7EC','#F5B800','#FFF3C4','#FFFFFF','#FFFFFF','#FFFFFF','#101828','#EEF0F5','#FFF9DB','#EEF0F5','#101828',{r:14,sh:'soft'}],
 ['okyanus','Okyanus',0,'#EAF3F8','#F2F8FB','#FFFFFF','#12303F','#5E7F90','#D2E3EC','#1B7FA8','#DCEEF6','#0F4C66','#136A8C','#1B86AE','#FFFFFF','#D6E6EE','#F2FAFD','#D3E8F0'],
 ['orman','Orman',0,'#EDF2EA','#F5F9F3','#FFFFFF','#1D3326','#648169','#D5E2D2','#2F7D4F','#DEEBDB','#1C4631','#266040','#347A50','#FFFFFF','#DCE8D8','#F6FBEF','#DCE8CB'],
 ['gul','Gül',0,'#FBEFF1','#FDF6F7','#FFFFFF','#3D2229','#9A6F78','#F0D9DD','#C2456B','#F8DFE5','#7A2F4A','#9A3D5E','#B54A72','#FFFFFF','#F3DDE2','#FFF7F8','#F5DDE1'],
 ['lavanta','Lavanta',0,'#F1EEFA','#F7F5FD','#FFFFFF','#2B2447','#7C7499','#E1DBF2','#7050D8','#E6E0F8','#3B2B7A','#4E3A9C','#6347BA','#FFFFFF','#E2DCF3','#FAF8FF','#E6E0F5'],
 ['gece','Gece mavisi',1,'#0B1220','#101A2E','#15223A','#E4ECFA','#8FA3C4','#223253','#5AA9FF','#1C3257','#0B1B3A','#12295A','#1B3C7A','#FFFFFF','#070C17','#1A2A47','#253A5F','#06121F'],
 ['grafit','Grafit',1,'#1B1B1D','#222224','#2A2A2D','#ECECEC','#A0A0A6','#3A3A3E','#9AA5B1','#34343A','#141415','#1C1C1E','#26262A','#FFFFFF','#121213','#303034','#3D3D42','#111111'],
 ['kahve','Kahve (koyu sepya)',1,'#1F1812','#271E17','#2F251C','#F0E2CC','#B09A7E','#43362A','#D79A52','#43331F','#2A1E14','#3A2A1B','#4B3624','#FFF1DC','#150F0A','#3A2E22','#4A3B2B','#1F1208'],
 ['kontrast','Yüksek kontrast',1,'#000000','#0A0A0A','#000000','#FFFFFF','#E0E0E0','#FFFFFF','#FFD60A','#1F1F1F','#000000','#000000','#000000','#FFD60A','#000000','#000000','#444444','#000000']
].map(a=>({id:a[0],name:a[1],dark:!!a[2],bg:a[3],panel:a[4],paper:a[5],ink:a[6],muted:a[7],line:a[8],accent:a[9],sel:a[10],h1:a[11],h2:a[12],h3:a[13],hfg:a[14],desk:a[15],pad:a[16],rule:a[17],onacc:a[18]||'#FFFFFF',...(a[19]||{})}));
const FONTS=[["", "Varsayılan"], ["'Lora', serif", "Lora"], ["'Merriweather', serif", "Merriweather"], ["'Playfair Display', serif", "Playfair Display"], ["'Source Serif 4', serif", "Source Serif 4"], ["'DM Serif Display', serif", "DM Serif Display"], ["'Roboto Slab', serif", "Roboto Slab"], ["'Inter', sans-serif", "Inter"], ["'Nunito', sans-serif", "Nunito"], ["'Poppins', sans-serif", "Poppins"], ["'Quicksand', sans-serif", "Quicksand"], ["'IBM Plex Sans', sans-serif", "IBM Plex Sans"], ["'Comfortaa', sans-serif", "Comfortaa"], ["'Caveat', cursive", "Caveat"], ["'Patrick Hand', cursive", "Patrick Hand"], ["'Kalam', cursive", "Kalam"], ["'Amatic SC', cursive", "Amatic SC"], ["'Special Elite', monospace", "Special Elite"], ["'JetBrains Mono', monospace", "JetBrains Mono"], ["Calibri, 'Segoe UI', sans-serif", "Calibri (Windows)"], ["'Segoe UI', sans-serif", "Segoe UI (Windows)"], ["Arial, sans-serif", "Arial (Windows)"], ["Verdana, sans-serif", "Verdana (Windows)"], ["Tahoma, sans-serif", "Tahoma (Windows)"], ["'Trebuchet MS', sans-serif", "Trebuchet MS (Windows)"], ["'Century Gothic', 'Segoe UI', sans-serif", "Century Gothic (Windows)"], ["Corbel, 'Segoe UI', sans-serif", "Corbel (Windows)"], ["Candara, 'Segoe UI', sans-serif", "Candara (Windows)"], ["'Franklin Gothic Medium', sans-serif", "Franklin Gothic (Windows)"], ["Bahnschrift, sans-serif", "Bahnschrift (Windows)"], ["Georgia, serif", "Georgia (Windows)"], ["Cambria, Georgia, serif", "Cambria (Windows)"], ["'Times New Roman', serif", "Times New Roman (Windows)"], ["'Palatino Linotype', Palatino, serif", "Palatino (Windows)"], ["'Book Antiqua', serif", "Book Antiqua (Windows)"], ["Constantia, Georgia, serif", "Constantia (Windows)"], ["Sitka, Georgia, serif", "Sitka (Windows)"], ["Rockwell, serif", "Rockwell (Windows)"], ["Consolas, 'Courier New', monospace", "Consolas (Windows)"], ["'Courier New', monospace", "Courier New (Windows)"], ["'Segoe Print', cursive", "Segoe Print (Windows)"], ["'Segoe Script', cursive", "Segoe Script (Windows)"], ["'Ink Free', cursive", "Ink Free (Windows)"], ["'Lucida Handwriting', cursive", "Lucida Handwriting (Windows)"], ["'Comic Sans MS', cursive", "Comic Sans MS (Windows)"], ["Gabriola, cursive", "Gabriola (Windows)"], ["Impact, sans-serif", "Impact (Windows)"]];window.FONTS17=FONTS;
const ICONS=[['cizgi','Çizgi (varsayılan)'],['ince','İnce çizgi'],['kalin','Kalın çizgi'],['duoton','Duoton (dolgulu)'],['keskin','Keskin köşeli'],['buyuk','Büyük'],['renkli','Renkli'],['yazi','Yalnız yazı']];
const ACCENTS=['#5468E7','#2F5BD0','#1B7FA8','#2B8A3E','#2F7D4F','#C99700','#E8590C','#C92A2A','#C2456B','#7050D8','#9A5B24','#4F5B6B'];
const DEF={theme:'acik',accent:'',custom:{bg:'#F6F1E7',paper:'#FFFFFF',ink:'#26303F',accent:'#2F7D74',header:'#2F7D74',dark:false},icons:'cizgi',font:'',edFont:'',fs:14,r:9,prev:true,
 lay:{side:'sol',info:'sag',rail:'sag',dock:'alt',ws:208,wl:226,wi:244,hd:132}};
const lk=()=>S.ui.look;

// ---------- renk yardımcıları ----------
const hex2=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=hex2(a),y=hex2(b);return toHex(x.map((v,i)=>v+(y[i]-v)*t))};
function customTheme(c){const dark=!!c.dark;
 return{id:'ozel',name:'Özel',dark,bg:c.bg,paper:c.paper,ink:c.ink,panel:mix(c.bg,c.paper,.55),muted:mix(c.ink,c.bg,.45),line:mix(c.bg,c.ink,.13),accent:c.accent,sel:mix(c.paper,c.accent,.14),h1:c.header,h2:mix(c.header,c.accent,.35),h3:mix(c.header,c.accent,.6),hfg:'#FFFFFF',desk:mix(c.bg,dark?'#000000':c.ink,.1),pad:mix(c.paper,c.bg,.4),rule:mix(c.paper,c.ink,.11),onacc:'#FFFFFF'}}
window.applyLook=applyLook;function applyLook(){
 if(!S||!S.ui||!S.ui.look)return;const L=lk(),b=document.body,st=b.style;
 const th=L.theme==='ozel'?customTheme(L.custom):(T.find(x=>x.id===L.theme)||T[0]);
 b.classList.toggle('dark',th.dark);S.theme=th.dark?'dark':'light';
 const accent=L.accent||th.accent;
 const v={'--bg':th.bg,'--panel':th.panel,'--paper':th.paper,'--ink':th.ink,'--muted':th.muted,'--line':th.line,'--blue':accent,'--accent2':mix(accent,th.dark?'#FFFFFF':'#7A5AF0',th.dark?.18:.35),'--sel':L.accent?mix(th.paper,accent,.14):th.sel,
  '--h1':th.h1,'--h2':th.h2,'--h3':th.h3,'--hfg':th.hfg,'--desk':th.desk,'--pad':th.pad,'--rule':th.rule,'--onacc':L.accent?(luma(accent)>.62?'#111111':'#FFFFFF'):th.onacc,'--r':(th.r!=null&&L.r===DEF.r?th.r:L.r)+'px','--sh':th.sh||'0 1px 2px #1c244010',
  '--ui-font':L.font||'"Segoe UI Variable Text","Segoe UI",system-ui,sans-serif','--ed-font':L.edFont||'inherit','--fs':L.fs+'px'};
 Object.entries(v).forEach(([k,x])=>st.setProperty(k,x));
 [...b.classList].filter(c=>c.startsWith('ip-')).forEach(c=>b.classList.remove(c));b.classList.add('ip-'+L.icons);
 b.classList.toggle('noprev',L.prev===false);b.dataset.theme=th.id;
 applyLayout();
}
const luma=h=>{const[r,g,b]=hex2(h);return(.2126*r+.7152*g+.0722*b)/255};

// ---------- yerleşim ----------
function applyLayout(){
 const l=lk().lay,st=document.body.style,q=s=>$(s);
 st.setProperty('--w-side',l.ws+'px');st.setProperty('--w-list',l.wl+'px');st.setProperty('--w-info',l.wi+'px');st.setProperty('--h-dock',l.hd+'px');
 const o=(s,n)=>{const e=q(s);if(e)e.style.order=n};
 const sideR=l.side==='sag',infoL=l.info==='sol',railL=l.rail==='sol',dockT=l.dock==='ust';
 o('#side',sideR?3:1);o('#g-side',2);o('#center',sideR?1:3);
 o('#rail',railL?0:9);o('#info',infoL?1:8);o('#g-info',infoL?2:7);o('#list',3);o('#g-list',4);o('#col',5);o('#split',6);
 o('#work',dockT?2:1);o('#g-dock',dockT?1:2);o('#dock',dockT?0:3);
 document.body.classList.toggle('side-r',sideR);document.body.classList.toggle('info-l',infoL);document.body.classList.toggle('dock-t',dockT);
 gripVis();
}
function gripVis(){const pairs=[['#g-side','#side'],['#g-list','#list'],['#g-info','#info'],['#g-dock','#dock']];
 pairs.forEach(([g,p])=>{const a=$(g),b=$(p);if(a&&b)a.style.display=(b.hidden||getComputedStyle(b).display==='none')?'none':''})}
function grip(id,axis,get,set,dir){const g=el('div',{id,className:'grip '+axis});
 g.onpointerdown=e=>{e.preventDefault();g.setPointerCapture(e.pointerId);const start=axis==='x'?e.clientX:e.clientY,v0=get();g.classList.add('drag');
  g.onpointermove=m=>{set(Math.round(v0+((axis==='x'?m.clientX:m.clientY)-start)*dir()));applyLayout()};
  g.onpointerup=()=>{g.onpointermove=null;g.classList.remove('drag');save()}};
 g.ondblclick=()=>{set(DEF.lay[{'g-side':'ws','g-list':'wl','g-info':'wi','g-dock':'hd'}[id]]);applyLayout();save()};return g}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
{const col=el('div',{id:'col'});$('#row').insertBefore(col,$('#work'));col.append($('#work'),$('#dock'));
 $('#side').after(grip('g-side','x',()=>lk().lay.ws,v=>lk().lay.ws=clamp(v,120,380),()=>lk().lay.side==='sag'?-1:1));
 $('#list').after(grip('g-list','x',()=>lk().lay.wl,v=>lk().lay.wl=clamp(v,150,420),()=>1));
 $('#info').before(grip('g-info','x',()=>lk().lay.wi,v=>lk().lay.wi=clamp(v,160,420),()=>lk().lay.info==='sol'?1:-1));
 $('#dock').before(grip('g-dock','y',()=>lk().lay.hd,v=>lk().lay.hd=clamp(v,80,360),()=>lk().lay.dock==='ust'?1:-1))}

// ---------- stil ----------
document.head.append(el('style',{textContent:`
body{font-size:var(--fs,14px);font-family:var(--ui-font)}
body header{background:linear-gradient(100deg,var(--h1),var(--h2),var(--h3));color:var(--hfg)}
body header>button,body header #menubar button{color:var(--hfg)}
body header>button:not(#bSticky){background:transparent;border-color:transparent}
body header>button:not(#bSticky):hover{background:#ffffff26}
body header b{color:var(--hfg)}
body header #bSticky{background:linear-gradient(135deg,#FFD466,#FFB545);color:#3A2400}
body button,body input,body select,body textarea,body .card,body dialog,body .pcard,body .menu{border-radius:var(--r,9px)}
body button{box-shadow:var(--sh)}
body button.on,body .bar button.on{background:linear-gradient(135deg,var(--blue),var(--accent2));color:var(--onacc);border-color:transparent}
body #list>button,body #side .new{background:linear-gradient(135deg,var(--blue),var(--accent2));color:var(--onacc)}
body button.on svg.ic{color:var(--onacc)}
body .item.on,body .nav.on{color:var(--blue)}
body #editor{font-family:var(--ed-font)}
body.dark #editor img{opacity:.95}
body #side{width:var(--w-side,208px);flex:none}
body #list{width:var(--w-list,226px)}
body #info{width:var(--w-info,244px)}
body #dock{height:var(--h-dock,132px)}
#col{flex:1;min-width:0;display:flex;flex-direction:column}
#col>#work{flex:1;min-height:0}
.grip{flex:none;position:relative;z-index:6;background:transparent;transition:background .12s}
.grip.x{width:7px;margin:0 -3px;cursor:col-resize}
.grip.y{height:7px;margin:-3px 0;cursor:row-resize}
.grip:hover,.grip.drag{background:color-mix(in srgb,var(--blue) 45%,transparent)}
body.ip-ince svg.ic{stroke-width:1.3}
body.ip-kalin svg.ic{stroke-width:2.7}
body.ip-duoton svg.ic *{fill:currentColor;fill-opacity:.22}
body.ip-keskin svg.ic{stroke-linecap:square;stroke-linejoin:miter}
body.ip-buyuk svg.ic{width:22px;height:22px}
body.ip-buyuk button.only{width:40px;height:40px}
body.ip-yazi svg.ic{display:none}
body.ip-yazi button.only{width:auto;padding:0 10px}
body.ip-yazi button.only .lbl,body.ip-yazi .lbl{display:inline;font-size:12.5px}
body.ip-renkli #modes>button:nth-of-type(6n+1) svg.ic,body.ip-renkli #rail button:nth-of-type(6n+1) svg.ic{color:#E8590C}
body.ip-renkli #modes>button:nth-of-type(6n+2) svg.ic,body.ip-renkli #rail button:nth-of-type(6n+2) svg.ic{color:#2F9E6E}
body.ip-renkli #modes>button:nth-of-type(6n+3) svg.ic,body.ip-renkli #rail button:nth-of-type(6n+3) svg.ic{color:#B23AA8}
body.ip-renkli #modes>button:nth-of-type(6n+4) svg.ic,body.ip-renkli #rail button:nth-of-type(6n+4) svg.ic{color:#1C7ED6}
body.ip-renkli #modes>button:nth-of-type(6n+5) svg.ic,body.ip-renkli #rail button:nth-of-type(6n+5) svg.ic{color:#C99700}
body.ip-renkli #modes>button:nth-of-type(6n) svg.ic,body.ip-renkli #rail button:nth-of-type(6n) svg.ic{color:#C92A2A}
body.ip-renkli #modes>button.on svg.ic{color:var(--onacc)}
#lookp{position:fixed;right:18px;top:64px;width:350px;max-height:calc(100vh - 90px);overflow:auto;z-index:80;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:16px;box-shadow:0 22px 60px #0006;padding:14px 16px}
#lookp h3{margin:0 0 4px;font-size:16px;display:flex;align-items:center;justify-content:space-between}
#lookp h5{margin:14px 0 6px;font-size:12px;letter-spacing:.8px;color:var(--muted)}
#lookp .thg{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
#lookp .th{padding:0;overflow:hidden;border:2px solid var(--line);display:flex;flex-direction:column;align-items:stretch;text-align:center;font-size:12px;border-radius:12px}
#lookp .th i{display:flex;height:34px}#lookp .th i b{flex:1}
#lookp .th span{padding:4px 2px;background:var(--paper);color:var(--ink)}
#lookp .th.on{border-color:var(--blue);box-shadow:0 0 0 2px var(--blue)}
#lookp .row{display:flex;align-items:center;gap:8px;margin:6px 0}#lookp .row>span{flex:1}#lookp .row select,#lookp .row input[type=range]{flex:1.3;min-width:0}
#lookp .row input[type=color]{width:44px;height:30px;padding:0;border:1px solid var(--line)}
#lookp .acc{display:flex;gap:6px;flex-wrap:wrap}#lookp .acc button{width:26px;height:26px;padding:0;border-radius:50%;border:2px solid var(--paper);box-shadow:0 0 0 1px var(--line)}
#lookp .acc button.on{box-shadow:0 0 0 2px var(--ink)}
#lookp .ipv{display:flex;gap:10px;padding:8px 10px;background:var(--sel);border-radius:10px;margin-top:6px;color:var(--blue)}
@media print{#lookp,.grip{display:none!important}}
`}));

// ---------- panel ----------
function openLook(){
 let p=$('#lookp');if(p){p.remove();return}
 p=el('div',{id:'lookp'});document.body.append(p);const L=lk();
 const upd=()=>{applyLook();save()};
 const row=(label,ctl)=>el('div',{className:'row'},el('span',{textContent:label}),ctl);
 const range=(min,max,get,set,step=1)=>el('input',{type:'range',min,max,step,value:get(),oninput:e=>{set(+e.target.value);upd()}});
 const sel=(opts,get,set)=>{const s=el('select',{onchange:e=>{set(e.target.value);upd()}},...opts.map(([v,n])=>el('option',{value:v,textContent:n,selected:v===get()})));return s};
 const draw=()=>{p.textContent='';
  p.append(el('h3',{},'Görünümü kişiselleştir',el('button',{textContent:'×',title:'Kapat',onclick:()=>p.remove()})));
  p.append(el('h5',{textContent:'TEMA'}));
  const grid=el('div',{className:'thg'});
  [...T,{id:'ozel',name:'Özel',bg:L.custom.bg,paper:L.custom.paper,accent:L.custom.accent}].forEach(t=>{
   const b=el('button',{className:'th'+(L.theme===t.id?' on':''),onclick:()=>{L.theme=t.id;L.accent='';upd();draw()}},el('i',{},el('b',{style:'background:'+t.bg}),el('b',{style:'background:'+t.paper}),el('b',{style:'background:'+t.accent})),el('span',{textContent:t.name}));grid.append(b)});
  p.append(grid);
  if(L.theme==='ozel'){const c=L.custom;[['Arka plan','bg'],['Kağıt (yazı alanı)','paper'],['Yazı rengi','ink'],['Vurgu rengi','accent'],['Üst çubuk','header']].forEach(([n,k])=>p.append(row(n,el('input',{type:'color',value:c[k],oninput:e=>{c[k]=e.target.value;upd()}}))));
   p.append(row('Koyu tema',el('input',{type:'checkbox',checked:!!c.dark,style:'width:auto',onchange:e=>{c.dark=e.target.checked;upd()}})))}
  p.append(el('h5',{textContent:'VURGU RENGİ'}));
  const acc=el('div',{className:'acc'});
  ACCENTS.forEach(c=>acc.append(el('button',{style:'background:'+c,title:c,className:L.accent===c?'on':'',onclick:()=>{L.accent=c;upd();draw()}})));
  acc.append(el('input',{type:'color',value:L.accent||'#5468E7',title:'Başka renk',oninput:e=>{L.accent=e.target.value;upd()},style:'width:30px;height:28px;padding:0'}),el('button',{textContent:'Temanınki',style:'width:auto;border-radius:9px;height:26px',onclick:()=>{L.accent='';upd();draw()}}));
  p.append(acc);
  p.append(el('h5',{textContent:'SİMGE PAKETİ'}));
  const packs=[['','Lucide · ince çizgi (varsayılan)'],['ph-regular','Phosphor · yuvarlak'],['ph-bold','Phosphor · kalın'],['ph-fill','Phosphor · dolgulu'],['ph-duotone','Phosphor · duoton'],['ph-thin','Phosphor · tel'],['tb-outline','Tabler · köşeli çizgi']];
  const cur=(()=>{try{return localStorage.getItem('kalemlik.ikon')||''}catch(e){return''}})();
  const pg=el('div',{className:'pkg'});packs.forEach(([k,n])=>{const P=k&&IKP[k],m=k&&IKM[k];const b=el('button',{className:cur===k?'on':'',title:n,onclick:()=>{if(k===cur)return;try{localStorage.setItem('kalemlik.ikon',k)}catch(e){}L.pack=k;save();setTimeout(()=>location.reload(),250)}});
   ['house','star','calendar-days','pen-line','chart-gantt','settings'].forEach(i=>{const w=document.createElement('span');w.innerHTML=k&&P&&P[i]?`<svg viewBox="${m[0]}" ${m[1]}>${P[i]}</svg>`:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IK[i]}</svg>`;b.append(w.firstChild)});
   b.append(el('em',{textContent:n}));pg.append(b)});p.append(pg);
  p.append(el('h5',{textContent:'SİMGE BİÇİMİ (çizgi kalınlığı, boyut…)'}));
  p.append(sel(ICONS,()=>L.icons,v=>{L.icons=v}));
  const pv=el('div',{className:'ipv'});['house','zap','file-text','pen-tool','bookmark','calendar-days','chart-gantt','palette'].forEach(n=>pv.insertAdjacentHTML('beforeend',svg(n)));p.append(pv);
  p.append(el('h5',{textContent:'YAZI'}));
  p.append(row('Arayüz yazı tipi',sel(FONTS,()=>L.font,v=>L.font=v)));
  p.append(row('Not yazı tipi',sel(FONTS,()=>L.edFont,v=>L.edFont=v)));
  p.append(row('Yazı boyutu ('+L.fs+')',range(12,19,()=>L.fs,v=>L.fs=v)));
  p.append(row('Köşe yuvarlaklığı',range(0,18,()=>L.r,v=>L.r=v)));
  p.append(el('h5',{textContent:'PANEL YERLERİ'}));
  const y=L.lay;
  p.append(row('Sol menü',sel([['sol','Solda'],['sag','Sağda']],()=>y.side,v=>y.side=v)));
  p.append(row('Sağ panel',sel([['sag','Sağda'],['sol','Solda']],()=>y.info,v=>y.info=v)));
  p.append(row('Araç şeridi',sel([['sag','Sağda'],['sol','Solda']],()=>y.rail,v=>y.rail=v)));
  p.append(row('Alt panel',sel([['alt','Altta'],['ust','Üstte']],()=>y.dock,v=>y.dock=v)));
  p.append(row('Sol menü genişliği',range(120,380,()=>y.ws,v=>y.ws=v)));
  p.append(row('Not listesi genişliği',range(150,420,()=>y.wl,v=>y.wl=v)));
  p.append(row('Sağ panel genişliği',range(160,420,()=>y.wi,v=>y.wi=v)));
  p.append(row('Alt panel yüksekliği',range(80,360,()=>y.hd,v=>y.hd=v)));
  p.append(el('p',{style:'color:var(--muted);font-size:12px;margin:6px 0',textContent:'Paneller arasındaki ince çizgiyi sürükleyerek de boyutlandırabilirsiniz (çift tık: varsayılan).'}));
  p.append(el('h5',{textContent:'DİĞER'}));
  p.append(row('Bağlantı önizlemeleri',el('input',{type:'checkbox',checked:L.prev!==false,style:'width:auto',onchange:e=>{L.prev=e.target.checked;upd();show()}})));
  p.append(el('p',{},btn('Bölümleri aç / kapat…',()=>modules()),' ',btn('Her şeyi sıfırla',()=>{if(confirm('Tema, renk, simge ve panel ayarları varsayılana dönsün mü?')){S.ui.look=JSON.parse(JSON.stringify(DEF));upd();p.remove();openLook()}})));
  if(window.__lookSect){const keep=window.__lookSect==='panel'?['PANEL YERLERİ','DİĞER']:['TEMA','VURGU RENGİ','SİMGE PAKETİ','SİMGE BİÇİMİ (çizgi kalınlığı, boyut…)','YAZI'];let cur='TEMA',first=true;[...p.children].forEach(c=>{if(first){first=false;if(window.__lookSect==='panel')cur='';return}if(c.tagName==='H5')cur=c.textContent;if(!keep.includes(cur))c.remove()});if(window.__lookSect==='panel'){const h=p.querySelector('h3');}}
 };
 draw();
}
window.openLook=openLook;

// ---------- bağlama ----------
const baseNormalize=normalize;
normalize=function(){baseNormalize();
 const u=S.ui;if(!u.look)u.look=JSON.parse(JSON.stringify(DEF));
 const L=u.look;for(const k in DEF)if(L[k]==null)L[k]=JSON.parse(JSON.stringify(DEF[k]));for(const k in DEF.lay)if(L.lay[k]==null)L.lay[k]=DEF.lay[k];for(const k in DEF.custom)if(L.custom[k]==null)L.custom[k]=DEF.custom[k];
 if(!u.v16){u.v16=1;u.list='min';u.dockTab='gorev'}
};
{const b=$('#bTheme');b.onclick=()=>{const L=lk(),cur=L.theme==='ozel'?customTheme(L.custom):(T.find(x=>x.id===L.theme)||T[0]);L.theme=cur.dark?'acik':'koyu';L.accent='';applyLook();save()};
 b.title='Açık / koyu';b.before(el('button',{id:'bLook',textContent:'Kişiselleştir',title:'Tema, renk, simge ve panel yerleri',onclick:openLook}))}
const baseStart2=start;
start=function(){normalize();applyLook();baseStart2();applyLook()};
const baseShow2=show;
show=function(){baseShow2();gripVis()};
window.gripVis=gripVis;
addEventListener('resize',gripVis);
})();

document.head.append(Object.assign(document.createElement('style'),{textContent:'#modes [data-mode]{padding:7px 10px!important}#modes{gap:2px;flex-wrap:nowrap;overflow-x:auto}'}));

document.head.append(Object.assign(document.createElement('style'),{textContent:'#lookp .pkg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:4px 0 8px}#lookp .pkg button{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:6px;border:1px solid var(--line);border-radius:10px;background:var(--paper);height:auto;text-align:left}#lookp .pkg button.on{border-color:var(--blue);box-shadow:0 0 0 2px var(--blue)}#lookp .pkg svg{width:18px;height:18px}#lookp .pkg em{flex-basis:100%;font-style:normal;font-size:11px;color:var(--muted)}'}));
