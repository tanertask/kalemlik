'use strict';
// ===== 1.17: Süsleme kütüphanesi (not balonları, notlar, oklar, çıkartmalar) — belge ve tuval sayfalarına eklenir =====
(()=>{
const star=(n,ro,ri)=>{let p=[];for(let i=0;i<n*2;i++){const a=Math.PI*i/n-Math.PI/2,r=i%2?ri:ro;p.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1))}return p.join(' ')};
const flower=()=>{let s='';for(let i=0;i<6;i++){const a=Math.PI*i/3;s+=`<circle class="f" cx="${(50+27*Math.cos(a)).toFixed(1)}" cy="${(50+27*Math.sin(a)).toFixed(1)}" r="19"/>`}return s+'<circle class="k" cx="50" cy="50" r="11" style="fill:#FFD43B;stroke:var(--s);stroke-width:2;vector-effect:non-scaling-stroke"/>'};
const grid=(n,m)=>{let s='';for(let i=1;i<n;i++)s+=`<line class="t" x1="${i*100/n}" y1="6" x2="${i*100/n}" y2="94"/>`;for(let j=1;j<m;j++)s+=`<line class="t" x1="6" y1="${j*100/m}" x2="94" y2="${j*100/m}"/>`;return s};
const lines=(n,y0,y1,x0=10,x1=90)=>{let s='';for(let i=0;i<n;i++){const y=y0+(y1-y0)*i/(n-1);s+=`<line class="t" x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/>`}return s};
const checks=n=>{let s='';for(let i=0;i<n;i++){const y=26+i*(60/(n-1||1))*(n>1?1:0);s+=`<rect class="t" x="9" y="${y-5}" width="8" height="8"/><line class="t" x1="24" y1="${y}" x2="90" y2="${y}"/>`}return s};
// [anahtar, ad, kategori, w, h, svg, metin kutusu(%l,t,r,b), varsayılan dolgu]
const SH=[
['bal1','Konuşma','Balonlar',150,120,'<path class="f" d="M50 7C76 7 95 24 95 45C95 66 76 83 50 83C44 83 39 82 34 81L20 96L24 77C12 70 5 58 5 45C5 24 24 7 50 7Z"/>',[12,14,12,26],'#FFF3BF'],
['bal2','Dikdörtgen','Balonlar',160,110,'<path class="f" d="M10 8H90Q96 8 96 14V66Q96 72 90 72H40L22 94L26 72H10Q4 72 4 66V14Q4 8 10 8Z"/>',[8,12,8,32],'#D0EBFF'],
['bal3','Bulut (düşünce)','Balonlar',160,120,'<path class="f" d="M24 66C6 66 3 44 20 40C18 24 38 14 52 25C60 8 88 15 85 37C102 40 100 66 82 66Z"/><circle class="f" cx="30" cy="78" r="6"/><circle class="f" cx="18" cy="90" r="3.6"/>',[10,18,10,32],'#E5DBFF'],
['bal4','Patlama','Balonlar',150,130,`<polygon class="f" points="${star(14,48,32)}"/>`,[22,26,22,26],'#FFE066'],
['bal5','Hap balon','Balonlar',170,90,'<path class="f" d="M30 12H70Q96 12 96 36Q96 60 70 60H42L26 86L30 60Q4 60 4 36Q4 12 30 12Z"/>',[8,14,8,36],'#B2F2BB'],
['bal6','Köşeli','Balonlar',150,120,'<path class="f" d="M18 8L72 4L96 28L92 62L56 70L32 94L34 70L8 58L5 28Z"/>',[12,14,12,30],'#99E9F2'],
['bal7','Bağırma','Balonlar',150,120,'<path class="f" d="M6 8H94V66H58L68 94L40 66H6Z"/>',[8,12,8,36],'#FFC9C9'],
['bal8','Düşünce yuvarlak','Balonlar',150,130,'<ellipse class="f" cx="50" cy="38" rx="45" ry="32"/><circle class="f" cx="30" cy="80" r="7"/><circle class="f" cx="18" cy="92" r="4"/>',[10,10,10,36],'#FCC2D7'],
['bal9','Sağ kuyruklu','Balonlar',150,120,'<path class="f" d="M50 7C24 7 5 24 5 45C5 66 24 83 50 83C56 83 61 82 66 81L80 96L76 77C88 70 95 58 95 45C95 24 76 7 50 7Z"/>',[12,14,12,26],'#FFD8A8'],
['bal10','Çift çizgili','Balonlar',160,110,'<rect class="f" x="4" y="6" width="92" height="66" rx="16"/><rect class="t" x="9" y="11" width="82" height="56" rx="12" style="stroke-dasharray:5 4"/><path class="f" d="M30 72L22 94L52 72Z"/>',[10,14,10,32],'#FFFFFF'],
['not1','Yapışkan not','Notlar',130,130,'<path class="f" d="M4 4H96V70L70 96H4Z"/><path class="g" d="M70 96V70H96Z"/>',[8,10,8,26],'#FFE066'],
['not2','Çizgili not','Notlar',120,150,'<rect class="f" x="4" y="4" width="92" height="92" rx="6"/>'+lines(7,26,88),[8,8,8,8],'#FFF9DB'],
['not3','Kareli not','Notlar',130,130,'<rect class="f" x="4" y="4" width="92" height="92" rx="6"/>'+grid(8,8),[8,8,8,8],'#E7F5FF'],
['not4','Yapılacaklar','Notlar',120,150,'<rect class="f" x="4" y="4" width="92" height="92" rx="8"/><rect x="4" y="4" width="92" height="14" rx="8" style="fill:rgba(0,0,0,.14)"/>'+checks(5),[8,18,8,6],'#FFE8CC'],
['not5','Başlıklı kart','Notlar',140,110,'<rect class="f" x="4" y="4" width="92" height="92" rx="8"/><rect x="4" y="4" width="92" height="22" rx="8" style="fill:rgba(0,0,0,.16)"/>',[8,26,8,8],'#D3F9D8'],
['not6','Kıvrık köşe','Notlar',130,130,'<path class="f" d="M4 4H96V68Q96 74 90 78L78 96H10Q4 96 4 90Z"/><path class="g" d="M78 96L80 78L96 70Z"/>',[8,10,8,24],'#FFC9C9'],
['not7','Etiket','Notlar',150,70,'<path class="f" d="M6 10H70L96 50L70 90H6Z"/><circle class="k" cx="16" cy="50" r="5"/>',[14,14,28,14],'#FFEC99'],
['not8','Şerit bayrak','Notlar',160,60,'<path class="f" d="M2 12H98L84 50L98 88H2Z"/>',[6,10,16,10],'#FCC2D7'],
['not9','Bant (washi)','Notlar',150,44,'<path class="f" d="M2 8L7 22L2 36L7 50L2 64L7 78L2 92H98L93 78L98 64L93 50L98 36L93 22L98 8Z" style="fill-opacity:.82"/>',[6,10,6,10],'#96F2D7'],
['not10','Takip tablosu','Notlar',150,100,'<rect class="f" x="4" y="4" width="92" height="92" rx="8"/><circle class="t" cx="20" cy="74" r="6"/><circle class="t" cx="38" cy="74" r="6"/><circle class="t" cx="56" cy="74" r="6"/><circle class="t" cx="74" cy="74" r="6"/>',[8,8,8,34],'#D0BFFF'],
['ok1','Sağ ok','Oklar',150,70,'<path class="f" d="M4 32H62V8L96 50L62 92V68H4Z"/>',[6,32,30,32],'#B2F2BB'],
['ok2','Çift yönlü','Oklar',160,70,'<path class="f" d="M4 50L32 12V34H68V12L96 50L68 88V66H32V88Z"/>',[22,34,22,34],'#FFE066'],
['ok3','Aşağı ok','Oklar',70,140,'<path class="f" d="M32 4H68V58H90L50 96L10 58H32Z"/>',[30,6,30,34],'#FFC9C9'],
['ok4','Notlu ok','Oklar',190,80,'<path class="f" d="M2 36H20V22L36 50L20 78V64H2Z"/><rect class="f" x="40" y="10" width="58" height="80" rx="8"/>',[44,14,6,14],'#A5D8FF'],
['ok5','Kıvrık ok','Oklar',130,100,'<path class="ln" d="M10 86C8 36 56 18 84 36"/><path class="ln" d="M64 22L86 38L66 54"/>',null,'#E8590C'],
['ok6','Şerit ok','Oklar',190,60,'<path class="f" d="M2 14H78L98 50L78 86H2L16 50Z"/>',[16,18,24,18],'#D0BFFF'],
['dek1','Kalp','Süslemeler',90,80,'<path class="f" d="M50 90C10 60 4 38 18 22C32 8 46 16 50 30C54 16 68 8 82 22C96 38 90 60 50 90Z"/>',[22,26,22,30],'#FF8787'],
['dek2','Yıldız','Süslemeler',90,90,`<polygon class="f" points="${star(5,48,20)}"/>`,[30,32,30,30],'#FFD43B'],
['dek3','Parıltı','Süslemeler',70,70,'<path class="f" d="M50 4C54 30 70 46 96 50C70 54 54 70 50 96C46 70 30 54 4 50C30 46 46 30 50 4Z"/>',null,'#FFE066'],
['dek4','Çiçek','Süslemeler',90,90,flower(),null,'#FFA8CD'],
['dek5','Bulut','Süslemeler',130,80,'<path class="f" d="M24 80C4 80 2 54 22 50C20 30 44 20 58 32C66 12 94 18 92 42C108 46 104 80 84 80Z" transform="scale(.9) translate(4 4)"/>',[16,28,16,22],'#E7F5FF'],
['dek6','Ay','Süslemeler',70,80,'<path class="f" d="M62 6C30 10 12 36 20 62C28 88 62 98 90 80C58 84 40 58 50 34C54 22 58 12 62 6Z"/>',null,'#FFE066'],
['dek7','Ampul','Süslemeler',70,90,'<path class="f" d="M50 6C28 6 14 22 14 40C14 54 22 60 28 70V80H72V70C78 60 86 54 86 40C86 22 72 6 50 6Z"/><rect class="f" x="32" y="82" width="36" height="12" rx="4"/>',null,'#FFF3BF'],
['dek8','Kurdele','Süslemeler',110,80,'<path class="f" d="M50 50L6 14V86Z"/><path class="f" d="M50 50L94 14V86Z"/><rect class="f" x="40" y="38" width="20" height="24" rx="5"/>',null,'#F783AC'],
['dek9','Ünlem','Süslemeler',70,100,'<rect class="f" x="30" y="4" width="40" height="58" rx="18"/><circle class="f" cx="50" cy="82" r="13"/>',null,'#4263EB'],
['dek10','Gülen yüz','Süslemeler',90,90,'<circle class="f" cx="50" cy="50" r="46"/><circle class="k" cx="35" cy="40" r="5"/><circle class="k" cx="65" cy="40" r="5"/><path d="M30 60Q50 80 70 60" style="fill:none;stroke:var(--s);stroke-width:3;stroke-linecap:round;vector-effect:non-scaling-stroke"/>',null,'#FFE066'],
['dek11','Raptiye','Süslemeler',60,90,'<circle class="f" cx="50" cy="28" r="22"/><path d="M50 50V94" style="stroke:#666;stroke-width:4;stroke-linecap:round;vector-effect:non-scaling-stroke"/>',null,'#FA5252'],
['dek12','Yuvarlak etiket','Süslemeler',110,110,'<circle class="f" cx="50" cy="50" r="46"/><circle class="t" cx="50" cy="50" r="40" style="stroke-dasharray:4 3"/>',[16,22,16,22],'#C3FAE8'],
['dek13','Çerçeve','Süslemeler',150,110,'<rect class="f" x="4" y="4" width="92" height="92" rx="4" style="fill:none"/><rect class="t" x="10" y="10" width="80" height="80" rx="2"/>',[10,10,10,10],'#FFFFFF'],
['cz1','Dalgalı çizgi','Çizgiler',160,36,'<path class="ln" d="M4 50Q16 14 28 50T52 50T76 50T98 50"/>',null,'#F06595'],
['cz2','Zikzak','Çizgiler',160,40,'<path class="ln" d="M4 74L16 26L28 74L40 26L52 74L64 26L76 74L88 26L98 74"/>',null,'#FAB005'],
['cz3','Noktalı çizgi','Çizgiler',170,20,'<path class="ln" d="M4 50H96" style="stroke-dasharray:1 9;stroke-width:7"/>',null,'#495057'],
['cz4','Kesik çizgi','Çizgiler',170,20,'<path class="ln" d="M4 50H96" style="stroke-dasharray:12 8;stroke-width:4"/>',null,'#228BE6'],
['cz5','Çift çizgi','Çizgiler',170,30,'<path class="ln" d="M4 36H96M4 64H96" style="stroke-width:3.5"/>',null,'#7048E8'],
['cz6','Sarmal','Çizgiler',110,60,'<path class="ln" d="M10 60C10 20 40 20 40 50C40 70 18 66 24 46C30 26 60 24 64 48C68 70 44 74 46 54C48 30 82 30 86 50" style="stroke-width:3.5"/>',null,'#12B886']
];
const COLORS=['#FFF3BF','#FFE066','#FFD8A8','#FFC9C9','#FCC2D7','#E5DBFF','#D0BFFF','#A5D8FF','#99E9F2','#B2F2BB','#D3F9D8','#FFFFFF','#E9ECEF','#FF8787','#FA5252','#F06595','#CC5DE8','#7950F2','#4C6EF5','#228BE6','#15AABF','#12B886','#40C057','#FAB005','#FD7E14','#343A40'];
const CATS=['Balonlar','Notlar','Oklar','Süslemeler','Çizgiler','Kartpostal','Stickerlarım'];
const FONTS=()=>['Patrick Hand',...(window.__DOODLE||[]).filter(f=>f!=='Patrick Hand'),'Inter','Georgia','Arial'];
const byKey=k=>SH.find(x=>x[0]===k);
const uid2=()=>'d'+Math.random().toString(36).slice(2,9);
function svgOf(sh,f,s,sw){return `<svg class="dsvg" viewBox="0 0 100 100" preserveAspectRatio="none" style="--f:${f};--s:${s};--sw:${sw}">${sh[5]}</svg>`}
// ---- stil ----
document.head.append(el('style',{textContent:`
#decoLayer{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:6;overflow:visible}
.deco.lk{cursor:default;outline:0}#cork .surface{position:relative}.deco{position:absolute;pointer-events:auto;user-select:none;touch-action:none;cursor:move;box-sizing:border-box}
.deco.sel{outline:2px dashed #5468E7;outline-offset:3px}
.deco .dsvg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(1px 2px 1.5px #0003)}
.dsvg .f{fill:var(--f);stroke:var(--s);stroke-width:var(--sw,2.4);vector-effect:non-scaling-stroke;stroke-linejoin:round}
.dsvg .ln{fill:none;stroke:var(--f);stroke-width:6;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}
.dsvg .k{fill:var(--s)}.dsvg .g{fill:rgba(0,0,0,.14);stroke:none}.dsvg .t{fill:none;stroke:rgba(0,0,0,.3);stroke-width:1.2;vector-effect:non-scaling-stroke}
.deco .dtx{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;line-height:1.2;outline:none;word-break:break-word;white-space:pre-wrap;cursor:inherit}
.deco .dtx[contenteditable=true]{cursor:text;background:#ffffff55;overflow:auto}
.deco img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}
.dhd{position:absolute;width:14px;height:14px;background:#5468E7;border:2px solid #fff;border-radius:50%;box-shadow:0 1px 4px #0006}
.dhd.rs{right:-9px;bottom:-9px;cursor:nwse-resize}.dhd.ro{left:50%;top:-26px;margin-left:-7px;cursor:grab;background:#E8590C}
#decoBar{position:fixed;z-index:70;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:12px;box-shadow:0 10px 30px #0005;padding:6px 8px;display:flex;flex-wrap:wrap;gap:4px;align-items:center;max-width:430px;font-size:12px}
#decoBar .cd{width:16px;height:16px;border-radius:50%;border:1px solid #0004;padding:0;min-width:0}
#decoBar button{padding:3px 7px;min-height:0}#decoBar select{height:26px;max-width:120px}
#decoBar input[type=color]{width:24px;height:24px;padding:0;border:0;background:none}
#decoBar .sep{width:1px;align-self:stretch;background:var(--line);margin:0 2px}
#decoLib{position:fixed;z-index:72;right:64px;top:58px;width:376px;max-height:82vh;display:flex;flex-direction:column;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:14px;box-shadow:0 14px 40px #0005}
#decoLib .dh1{display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid var(--line)}#decoLib .dh1 b{flex:1}
#decoLib .dtabs{display:flex;gap:4px;padding:6px 8px;flex-wrap:wrap}#decoLib .dtabs button.on{background:var(--acc,#5468E7);color:var(--onacc,#fff);border-color:transparent}
#decoLib .dgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px 10px 12px;overflow:auto}
#decoLib .dgrid button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 2px;font-size:10.5px;background:transparent;border:1px solid transparent;border-radius:10px}
#decoLib .dgrid button:hover{background:var(--sel,#0001);border-color:var(--line)}
#decoLib .dgrid svg{width:62px;height:50px}
@media(max-width:820px){#decoLib{right:6px;left:6px;width:auto}}
@media print{#decoBar,#decoLib,.dhd{display:none!important}.deco.sel{outline:none}}
`}));
// ---- katman ----
let layer=null,sel=null,lastKey='';
const pageObj=()=>{try{if(view.mode==='pano'){S.panoPage=S.panoPage||{id:'pano',decos:[]};return S.panoPage}return page()}catch(e){return null}};
function hostEl(){if(view.mode==='pano')return $('#cork .surface');if(view.mode==='tuval')return $('#draw');if(['belge','yazi'].includes(view.mode))return $('#sheet');return null}
function place(){const h=hostEl();if(!layer||!h)return;if(layer.parentElement!==h)h.append(layer);
 if(view.mode==='tuval'){const cv=$('#cv');if(cv){layer.style.left=cv.offsetLeft+'px';layer.style.top=cv.offsetTop+'px';layer.style.width=cv.offsetWidth+'px';layer.style.height=cv.offsetHeight+'px'}}else{layer.style.left='0';layer.style.top='0';layer.style.width='100%';layer.style.height='100%'}}
const scaleOf=()=>{const r=layer.getBoundingClientRect();return layer.offsetWidth?r.width/layer.offsetWidth||1:1};
function commit(){const p=pageObj();if(!p)return;p.updated=Date.now();try{save()}catch(e){}}
function panoBtn(){const t=$('#cork .tools');if(t&&!t.querySelector('.decobtn'))t.append(el('button',{className:'decobtn',textContent:'✨ Süsle',title:'Süsleme / sticker kütüphanesi',onclick:()=>openLib(!lib)}))}
function build(force){if(view.mode==='pano')panoBtn();const p=pageObj(),h=hostEl();const key=view.mode+'|'+(p&&p.id);
 if(!p||!h||p.kind==='ana'){if(layer){layer.remove();layer=null}closeBar();lastKey='';return}
 if(!force&&layer&&layer.isConnected&&key===lastKey){place();return}
 lastKey=key;if(layer)layer.remove();layer=el('div',{id:'decoLayer'});place();(p.decos||[]).forEach(mk);select(null)}
function mk(d){const e=el('div',{className:'deco'});e.dataset.id=d.id;layer.append(e);fill(e,d);return e}
function geo(e,d){e.style.cssText=`left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px;transform:rotate(${d.r||0}deg);z-index:${d.z||1}`}
function flipCss(d){return (d.fx||d.fy)?`transform:scale(${d.fx?-1:1},${d.fy?-1:1});`:''}
function fill(e,d){geo(e,d);e.textContent='';
 if(d.t==='img'){e.append(el('img',{src:d.src,draggable:false,style:flipCss(d)}))}
 else{const sh=byKey(d.t);if(!sh)return;e.insertAdjacentHTML('afterbegin',svgOf(sh,d.f||sh[7],d.s||'#2b2b33',d.sw||2.4));{const sv=e.querySelector('svg');if(sv)sv.style.cssText+=flipCss(d)}
  if(sh[6]){const b=sh[6];const tx=el('div',{className:'dtx'});tx.style.cssText=`left:${b[0]}%;top:${b[1]}%;right:${b[2]}%;bottom:${b[3]}%;font-family:'${d.fn||'Patrick Hand'}',cursive;font-size:${d.fs||18}px;color:${d.fc||'#222'};font-weight:${d.fb?700:400}`;tx.textContent=d.tx||'';
   tx.oninput=()=>{d.tx=tx.innerText;commit()};tx.onblur=()=>{tx.contentEditable='false';d.tx=tx.innerText;commit()};tx.onkeydown=ev=>{ev.stopPropagation();if(ev.key==='Escape')tx.blur()};e.append(tx)}}
 e.onpointerdown=ev=>down(ev,e,d);e.ondblclick=()=>{const tx=e.querySelector('.dtx');if(tx){tx.contentEditable='true';tx.focus();const r=document.createRange();r.selectNodeContents(tx);const s=getSelection();s.removeAllRanges();s.addRange(r)}};
 if(sel===d.id)handles(e,d)}
function handles(e,d){e.classList.add('sel');e.classList.toggle('lk',!!d.lk);if(!e.querySelector('.dhd')&&!d.lk){const rs=el('div',{className:'dhd rs'}),ro=el('div',{className:'dhd ro'});rs.onpointerdown=ev=>resize(ev,e,d);ro.onpointerdown=ev=>rotate(ev,e,d);e.append(rs,ro)}}
function select(id){sel=id;layer&&layer.querySelectorAll('.deco').forEach(e=>{e.classList.toggle('sel',e.dataset.id===id);if(e.dataset.id!==id)e.querySelectorAll('.dhd').forEach(h=>h.remove())});
 if(!id){closeBar();return}const p=pageObj(),d=(p.decos||[]).find(x=>x.id===id),e=layer.querySelector(`[data-id="${id}"]`);if(d&&e){handles(e,d);bar(e,d)}}
function down(ev,e,d){if(ev.target.closest('.dhd'))return;if(ev.target.closest('.dtx')&&ev.target.closest('.dtx').isContentEditable)return;ev.preventDefault();ev.stopPropagation();select(d.id);if(d.lk)return;
 const sc=scaleOf(),x0=ev.clientX,y0=ev.clientY,ox=d.x,oy=d.y;let moved=false;
 const mv=m=>{moved=true;d.x=Math.round(ox+(m.clientX-x0)/sc);d.y=Math.round(oy+(m.clientY-y0)/sc);geo(e,d);posBar(e)};
 const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);if(moved)commit()};addEventListener('pointermove',mv);addEventListener('pointerup',up)}
function resize(ev,e,d){ev.preventDefault();ev.stopPropagation();const sc=scaleOf(),x0=ev.clientX,y0=ev.clientY,w0=d.w,h0=d.h,asp=w0/h0;
 const mv=m=>{let w=Math.max(30,w0+(m.clientX-x0)/sc),h=Math.max(24,h0+(m.clientY-y0)/sc);if(m.shiftKey||d.t==='img'){h=w/asp}d.w=Math.round(w);d.h=Math.round(h);geo(e,d);posBar(e)};
 const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);commit()};addEventListener('pointermove',mv);addEventListener('pointerup',up)}
function rotate(ev,e,d){ev.preventDefault();ev.stopPropagation();const r=e.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 const mv=m=>{let a=Math.atan2(m.clientY-cy,m.clientX-cx)*180/Math.PI+90;if(!m.altKey)a=Math.round(a/5)*5;d.r=Math.round(a);geo(e,d);posBar(e)};
 const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);commit()};addEventListener('pointermove',mv);addEventListener('pointerup',up)}
// ---- araç çubuğu ----
let barEl=null;
function closeBar(){if(barEl){barEl.remove();barEl=null}}
function posBar(e){if(!barEl)return;const r=e.getBoundingClientRect(),bw=barEl.offsetWidth,bh=barEl.offsetHeight;let x=Math.max(8,Math.min(innerWidth-bw-8,r.left+r.width/2-bw/2)),y=r.top-bh-34;if(y<60)y=Math.min(innerHeight-bh-8,r.bottom+14);barEl.style.left=x+'px';barEl.style.top=y+'px'}
function bar(e,d){closeBar();barEl=el('div',{id:'decoBar'});barEl.onpointerdown=ev=>{if(!ev.target.closest('select,input'))ev.preventDefault()};
 const redraw=()=>{fill(e,d);handles(e,d);commit();posBar(e)};
 if(d.t!=='img'){
  COLORS.slice(0,14).forEach(c=>barEl.append(el('button',{className:'cd',style:'background:'+c,title:'Dolgu rengi',onclick:()=>{d.f=c;redraw()}})));
  barEl.append(el('input',{type:'color',value:/^#[0-9a-f]{6}$/i.test(d.f||'')?d.f:'#ffe066',title:'Özel dolgu rengi',oninput:ev=>{d.f=ev.target.value;fill(e,d);handles(e,d)},onchange:()=>commit()}),el('span',{className:'sep'}),
   btn('▣ Koyu',()=>{d.s='#2b2b33';d.sw=2.4;redraw()},'Koyu çerçeve'),btn('▢ Beyaz',()=>{d.s='#ffffff';d.sw=3;redraw()},'Beyaz çerçeve'),btn('◌ Yok',()=>{d.s='transparent';d.sw=0;redraw()},'Çerçevesiz'),el('span',{className:'sep'}));
  if(byKey(d.t)[6]){
   barEl.append(el('select',{title:'Yazı tipi',onchange:ev=>{d.fn=ev.target.value;redraw()}},...FONTS().map(f=>el('option',{value:f,textContent:f,selected:(d.fn||'Patrick Hand')===f,style:`font-family:'${f}'`}))),
    btn('A−',()=>{d.fs=Math.max(8,(d.fs||18)-2);redraw()},'Yazıyı küçült'),btn('A+',()=>{d.fs=Math.min(80,(d.fs||18)+2);redraw()},'Yazıyı büyüt'),btn('B',()=>{d.fb=!d.fb;redraw()},'Kalın'),
    el('input',{type:'color',value:d.fc||'#222222',title:'Yazı rengi',oninput:ev=>{d.fc=ev.target.value;fill(e,d);handles(e,d)},onchange:()=>commit()}),el('span',{className:'sep'}),
    btn('📝 Not ekle',()=>addNoteOn(d),'Bu şeklin üstüne yapışkan not ekle'))}}
 else barEl.append(btn('⭐ Kütüphaneye',()=>window.__stkSave&&__stkSave(d.src),'Bu görseli sticker kütüphanesine ekle'),btn('↔ Orijinal oran',()=>{const im=new Image();im.onload=()=>{d.h=Math.round(d.w*im.height/im.width);redraw()};im.src=d.src}));
 barEl.append(btn('⇋',()=>{d.fx=!d.fx;redraw()},'Yatay aynala (yazı etkilenmez)'),btn('⥮',()=>{d.fy=!d.fy;redraw()},'Dikey aynala (yazı etkilenmez)'),btn(d.lk?'🔒 Kilitli':'🔓 Sabitle',()=>{d.lk=!d.lk;e.querySelectorAll('.dhd').forEach(h=>h.remove());redraw();toast(d.lk?'Sabitlendi: artık kaymaz, kilidi açana kadar taşınmaz.':'Kilit açıldı.')},'Bulunduğu yere sabitle / kilidi aç'),btn('⟲',()=>{d.r=((d.r||0)-15)%360;redraw()},'15° sola'),btn('⟳',()=>{d.r=((d.r||0)+15)%360;redraw()},'15° sağa'),btn('⧉',()=>dup(d),'Kopyala'),btn('↑',()=>{d.z=(d.z||1)+1;redraw()},'Öne getir'),btn('↓',()=>{d.z=Math.max(1,(d.z||1)-1);redraw()},'Arkaya al'),btn('🗑',()=>del(d),'Sil'));
 document.body.append(barEl);posBar(e)}
function list(){const p=pageObj();p.decos=p.decos||[];return p.decos}
function add(d){list().push(d);const e=mk(d);select(d.id);commit();return e}
function dup(d){const n=JSON.parse(JSON.stringify(d));n.id=uid2();n.x+=20;n.y+=20;n.z=(d.z||1)+1;add(n)}
function del(d){const L=list();L.splice(L.indexOf(d),1);const e=layer.querySelector(`[data-id="${d.id}"]`);e&&e.remove();select(null);commit()}
function addNoteOn(d){const sh=byKey('not1');const n={id:uid2(),t:'not1',x:Math.round(d.x+d.w*.25),y:Math.round(d.y+d.h*.25),w:Math.round(Math.max(90,d.w*.5)),h:Math.round(Math.max(90,d.w*.5)),r:-4,f:'#FFE066',z:(d.z||1)+1,fs:15,tx:'Not…'};add(n)}
document.addEventListener('keydown',e=>{if(!sel||e.target.closest('input,select,textarea,[contenteditable=true]'))return;if(e.key==='Delete'||e.key==='Backspace'){const d=list().find(x=>x.id===sel);if(d){e.preventDefault();del(d)}}});
document.addEventListener('pointerdown',e=>{if(!sel)return;if(e.target.closest('.deco,#decoBar,#decoLib'))return;select(null)},true);
// ---- ekleme konumu ----
function center(w,h){const hostRect=layer.getBoundingClientRect(),sc=scaleOf(),sc2=$('#scroll')||$('#draw');const vr=sc2?sc2.getBoundingClientRect():{left:hostRect.left,top:hostRect.top,width:hostRect.width,height:hostRect.height};
 const cx=(vr.left+vr.width/2-hostRect.left)/sc,cy=(vr.top+Math.min(vr.height,420)/2-hostRect.top)/sc;
 const jit=(list().length%6)*14;return{x:Math.round(Math.max(0,Math.min(layer.offsetWidth-w,cx-w/2+jit))),y:Math.round(Math.max(0,cy-h/2+jit))}}
function insert(key){build(false);if(!layer)return toast('Süsleme için bir belge veya tuval açın.');const sh=byKey(key),w=sh[3],h=sh[4],c=center(w,h);add({id:uid2(),t:key,x:c.x,y:c.y,w,h,r:0,f:sh[7],s:'#2b2b33',sw:2.4,z:list().length+1,fs:18,tx:'',fn:'Patrick Hand',fc:'#222222'})}
function insertImg(file){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{build(false);if(!layer)return toast('Önce bir belge veya tuval açın.');const s=Math.min(1,640/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const src=c.toDataURL('image/png');const w=Math.min(220,c.width),h=Math.round(w*c.height/c.width),p=center(w,h);add({id:uid2(),t:'img',x:p.x,y:p.y,w,h,r:0,src,z:list().length+1})};im.onerror=()=>toast('Görsel açılamadı.');im.src=r.result};r.readAsDataURL(file)}
function addImgDeco(src,w0,h0){build(false);if(!layer)return toast('Önce bir belge veya tuval açın.');const w=Math.min(w0||200,260),h=Math.round(w*(h0||150)/(w0||200)),p=center(w,h);add({id:uid2(),t:'img',x:p.x,y:p.y,w,h,r:0,src,z:list().length+1})}
window.__decoAddImg=addImgDeco;
// ---- kütüphane paneli ----
let lib=null,cat='Balonlar';
function openLib(v){if(lib){lib.remove();lib=null}if(v===false)return;
 if(!hostEl()){toast('Süsleme eklemek için bir belge veya tuval sayfası açın.')}
 lib=el('div',{id:'decoLib'});const tabs=el('div',{className:'dtabs'}),grid=el('div',{className:'dgrid'});
 const draw=()=>{tabs.textContent='';CATS.forEach(c=>tabs.append(el('button',{textContent:c,className:c===cat?'on':'',onclick:()=>{cat=c;draw()}})));grid.textContent='';
  if(cat==='Kartpostal'||cat==='Stickerlarım'){if(window.__stkTab)window.__stkTab(cat,grid,draw);return}
  SH.filter(s=>s[2]===cat).forEach(s=>{const b=el('button',{title:s[1],onclick:()=>insert(s[0])});b.innerHTML=svgOf(s,s[7],'#2b2b33',2.4).replace('class="dsvg"','class="dsvg" style="width:62px;height:50px"');b.querySelector('svg').style.cssText+=`;--f:${s[7]};--s:#2b2b33;--sw:2.4;width:62px;height:${Math.round(62*Math.min(1.1,s[4]/s[3]))}px`;b.append(el('span',{textContent:s[1]+'\u200b'}));grid.append(b)})};
 const pick=el('input',{type:'file',accept:'image/*',hidden:true,onchange:()=>{if(pick.files[0])insertImg(pick.files[0])}});
 lib.append(el('div',{className:'dh1'},el('b',{textContent:'✨ Süsleme kütüphanesi'}),btn('🖼 Görselden ekle',()=>pick.click(),'Kendi çıkartma / PNG görselini ekle'),btn('✕',()=>openLib(false))),pick,tabs,grid,el('div',{style:'padding:0 12px 10px;font-size:11px;opacity:.7',textContent:'Tıkla → sayfaya eklenir. Sürükle: taşı · köşe: boyut · turuncu nokta: döndür · çift tık: yaz.'}));
 draw();document.body.append(lib)}
window.__decoLib=openLib;
// ---- düğme (sağ kolon) ----
function railBtn(){const rail=$('#rail');if(!rail||$('#bDeco'))return;const b=el('button',{id:'bDeco',title:'Süsleme kütüphanesi (balonlar, notlar, oklar, çıkartmalar)',onclick:()=>openLib(!lib)});b.innerHTML=svg('shapes');b.className=(rail.querySelector('button:not(#bDeco)')||{}).className||'';b.classList.add('only');const pb=$('#pageBtns');pb&&pb.parentElement===rail?pb.after(b):rail.prepend(b)}
{const rc=window.renderCork;if(typeof renderCork==='function'){const r0=renderCork;renderCork=function(){const r=r0.apply(this,arguments);try{const t=$('#cork .tools');if(t&&!t.querySelector('.decobtn'))t.append(el('button',{className:'decobtn',textContent:'✨ Süsle',title:'Süsleme / sticker kütüphanesi',onclick:()=>openLib(!lib)}));setTimeout(()=>build(true),0)}catch(e){}return r}}}
{const s0=show;show=function(){s0.apply(this,arguments);try{railBtn();setTimeout(()=>build(false),40)}catch(e){}}}
{const st=start;start=function(){const r=st.apply(this,arguments);setTimeout(()=>{railBtn();build(true)},200);return r}}
addEventListener('resize',()=>{if(layer)place()});
{const o=MENUS['Yerleştir'];if(o)MENUS['Yerleştir']=()=>[['✨ Süsleme kütüphanesi (balon, not, ok…)',()=>openLib(true)],...o()]}
window.__decoCount=()=>(pageObj()&&pageObj().decos||[]).length;
})();

