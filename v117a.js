'use strict';
// ===== 1.17: yoğun şerit, simge sütunu, sekme konumları, doodle yazı tipleri, renkli yazı aracı =====
(()=>{
const DESK='(min-width:821px)';
function ui(){S.ui=S.ui||{};return S.ui}
// ---- yazı tipleri (yerel dosyalar) ----
document.head.append(el('link',{rel:'stylesheet',href:'fonts.css?v=1.17'}));
['Architects Daughter','Covered By Your Grace','Indie Flower','Shadows Into Light'].forEach(f=>{if(window.YZ&&!YZ.DFONTS.includes(f))YZ.DFONTS.splice(YZ.DFONTS.indexOf('Amatic SC')+1,0,f)});
window.__DOODLE=['Caveat','Patrick Hand','Kalam','Amatic SC','Architects Daughter','Covered By Your Grace','Indie Flower','Shadows Into Light'];
// ---- stil ----
document.head.append(el('style',{textContent:`
@media ${DESK}{
 #modes{display:none!important}
 #rail #pageBtns{display:flex;flex-direction:column;align-items:center;gap:2px;margin:2px 0 6px;padding-bottom:6px;border-bottom:1px solid var(--line)}
 #rail #pageBtns[hidden]{display:none}
 #rail #pageBtns button,#rail .rEmoji{padding:6px!important;min-width:0;border-radius:8px}
 #rail #pageBtns .lbl,#rail .rEmoji .lbl{display:none}
 #menuTab{top:60px!important;bottom:auto!important;right:62px!important;writing-mode:horizontal-tb!important;padding:4px 10px!important;border-radius:9px!important;border-right:1px solid var(--line)!important;z-index:40}
 #tabList{left:68px!important;top:64px!important;writing-mode:horizontal-tb!important;padding:4px 10px!important;border-radius:9px!important;border-left:1px solid var(--line)!important}
 /* yoğun şerit */
 #ribbon .rbody{min-height:0!important;padding:2px 4px!important;gap:0!important}
 #ribbon .rbody>.grp{padding:0 5px!important}
 #ribbon .gc{grid-template-rows:repeat(var(--gr,3),24px)!important;gap:1px 2px!important;padding:1px 0!important}
 #ribbon .gl{font-size:10px!important;padding:0 0 1px!important;line-height:1.1;opacity:.75}
 #ribbon .gc button,#ribbon .gc .rb{padding:2px 5px!important;min-height:0!important;height:24px!important;font-size:12px!important}
 #ribbon .gc{grid-auto-columns:max-content!important;align-content:start!important}
 #ribbon .gc>*{white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis;min-width:0;line-height:1.1}
 #ribbon .gc button,#ribbon .gc .rb{display:inline-flex;align-items:center;gap:3px;max-width:150px}
 #ribbon .gc button.only{width:28px!important;padding:0!important;justify-content:center}
 #ribbon .gc button.wl,#ribbon .gc button.wl.only{width:auto!important;max-width:none!important;padding:2px 6px!important}
 #ribbon .gc button.wl .lbl{display:inline!important}
 #ribbon .gc button svg.ic{width:15px!important;height:15px!important}
 #ribbon .gc select{height:24px!important;padding:0 2px!important;font-size:12px!important;max-width:104px}
 #ribbon .gc input[type=color]{width:22px;height:22px;padding:0}
 #ribbon .gc button.dot,#ribbon .gc .dot{width:16px!important;height:16px!important;min-width:0!important;padding:0!important;margin:2px}
 #tabs{min-height:0}
}
`}));
// ---- beşli simgeler -> sağ dikey kolon ----
function moveBtns(){if(!matchMedia(DESK).matches)return;const rail=$('#rail'),pb=$('#pageBtns');if(!rail||!pb)return;
 if(pb.parentElement!==rail){rail.prepend(pb)}
 const em=[...document.querySelectorAll('#modes>button')].find(b=>/^Emoji/.test(b.title||b.textContent)||b.title==='Emoji ekle');
 if(em&&em.parentElement!==pb){em.classList.add('rEmoji');pb.prepend(em)}
 pb.querySelectorAll('button').forEach(b=>{if(b.querySelector('svg.ic')&&!b.classList.contains('only'))b.classList.add('only');if(!b.title)b.title=(b.textContent||'').trim()})}
// ---- şeridi sıklaştır ----
function dense(){document.querySelectorAll('#ribbon .gc button').forEach(b=>{if(b.querySelector(':scope>svg.ic')){const t=(b.title||b.textContent||'').trim();if(!b.title&&t)b.title=t;b.classList.add('only')}})}
{const h=window.ribHook;window.ribHook=function(){h&&h.apply(this,arguments);try{dense()}catch(e){}}}
// ---- renkli yazı: paletler ve araç ----
const PAL={canli:['#D6336C','#1C7ED6','#2F9E44','#E8590C','#7048E8','#0C8599'],koyu:['#A61E4D','#1864AB','#2B8A3E','#C2410C','#5F3DC4','#0B7285'],pastel:['#FF8FB1','#74C0FC','#8CE99A','#FFC078','#B197FC','#66D9E8'],
 gokkusagi:['#E03131','#F76707','#F2B705','#2F9E44','#1C7ED6','#4C6EF5','#9C36B5'],okyanus:['#0B3C5D','#1D70A2','#2A9D8F','#52B6C4','#7FD1D8'],gunbatimi:['#B5179E','#D6336C','#F03E3E','#F76707','#FAB005'],
 orman:['#1B4332','#2D6A4F','#40916C','#74A12E','#A68A64'],neon:['#FF006E','#FB5607','#FFBE0B','#06D6A0','#3A86FF','#8338EC'],retro:['#264653','#2A9D8F','#E9C46A','#F4A261','#E76F51'],lila:['#5F3DC4','#7048E8','#9C36B5','#D6336C','#F06595'],kahve:['#4E342E','#6D4C41','#8D6E63','#A1887F','#BF360C']};
const PNAME={canli:'Canlı',koyu:'Koyu',pastel:'Pastel (koyu temada)',gokkusagi:'Gökkuşağı',okyanus:'Okyanus',gunbatimi:'Gün batımı',orman:'Orman',neon:'Neon',retro:'Retro',lila:'Mor-pembe',kahve:'Kahve'};
window.__PAL=PAL;window.__PNAME=PNAME;
function colorize(scope,mode,pal,rev){const ed=$('#editor');if(!ed)return toast('Belge açık değil.');const P=PAL[pal]||PAL.canli;let k=0;const next=()=>P[(rev?P.length-1-(k++%P.length):k++%P.length)];
 const mkWord=(txt)=>{const frag=document.createDocumentFragment();const parts=mode==='harf'?[...txt]:txt.split(/(\s+)/);parts.forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){frag.append(w);return}const s=document.createElement('span');s.dataset.rb='1';s.style.color=next();s.textContent=w;frag.append(s)});return frag};
 const walk=root=>{const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.trim()&&!n.parentElement.closest('[data-rb]')?1:2});const L=[];while(tw.nextNode())L.push(tw.currentNode);L.forEach(n=>n.replaceWith(mkWord(n.nodeValue)))};
 const blocks=r=>[...r.querySelectorAll('p,li,h1,h2,h3,h4,h5,h6,blockquote,div')].filter(b=>!b.querySelector('p,li,h1,h2,h3,h4,div,blockquote,ul,ol,table')&&b.textContent.trim());
 const lineColor=b=>{b.dataset.rb='1';if(mode==='degrade'){const c1=next(),c2=next();b.style.background=`linear-gradient(90deg,${c1},${c2})`;b.style.webkitBackgroundClip='text';b.style.backgroundClip='text';b.style.webkitTextFillColor='transparent';b.style.color='transparent'}else b.style.color=next()};
 if(scope==='sel'){const sel=getSelection();if(!sel.rangeCount||sel.isCollapsed||!ed.contains(sel.anchorNode))return toast('Önce bir metin seçin.');const r=sel.getRangeAt(0);const box=document.createElement('div');box.append(r.cloneContents());
  if(mode==='satir'||mode==='degrade'){const bl=blocks(box);if(bl.length)bl.forEach(lineColor);else{const s=document.createElement('span');s.dataset.rb='1';s.append(...box.childNodes);lineColor(s);box.append(s)}}else walk(box);
  ed.focus();document.execCommand('insertHTML',false,box.innerHTML)}
 else{ed.querySelectorAll('[data-rb]').forEach(unwrap);if(mode==='satir'||mode==='degrade')blocks(ed).forEach(lineColor);else walk(ed)}
 ed.dispatchEvent(new Event('input',{bubbles:true}));toast('Renkli yazı uygulandı.')}
function unwrap(n){if(n.tagName==='SPAN'){n.replaceWith(...n.childNodes)}else{n.style.color=n.style.background=n.style.webkitTextFillColor='';n.style.webkitBackgroundClip=n.style.backgroundClip='';n.removeAttribute('data-rb');if(!n.getAttribute('style'))n.removeAttribute('style')}}
function clearColors(scope){const ed=$('#editor');if(!ed)return;let root=ed;if(scope==='sel'){const sel=getSelection();if(!sel.rangeCount||sel.isCollapsed)return toast('Önce bir metin seçin.');const r=sel.getRangeAt(0);ed.querySelectorAll('[data-rb]').forEach(n=>{if(r.intersectsNode(n))unwrap(n)})}else ed.querySelectorAll('[data-rb]').forEach(unwrap);ed.normalize();ed.dispatchEvent(new Event('input',{bubbles:true}));toast('Renkler kaldırıldı.')}
window.__colorize=colorize;window.__clearRb=clearColors;
function rbDialog(){const sel=getSelection();const hasSel=sel.rangeCount&&!sel.isCollapsed;kd(d=>{
 const scope=el('select',{},el('option',{value:'sel',textContent:'Seçili metin',selected:hasSel}),el('option',{value:'all',textContent:'Tüm belge',selected:!hasSel}));
 const mode=el('select',{},...[['satir','Her satır / madde ayrı renk'],['kelime','Her kelime ayrı renk'],['harf','Her harf ayrı renk'],['degrade','Satırda renk geçişi (degrade)']].map(([v,n])=>el('option',{value:v,textContent:n})));
 const pal=el('select',{},...Object.keys(PAL).map(k=>el('option',{value:k,textContent:PNAME[k]})));
 const rev=el('input',{type:'checkbox'});
 const prev=el('div',{style:'display:flex;gap:4px;margin:8px 0;min-height:22px'});const dr=()=>{prev.textContent='';PAL[pal.value].forEach(c=>prev.append(el('span',{style:`width:26px;height:18px;border-radius:5px;background:${c}`})))};pal.onchange=dr;dr();
 d.append(el('h3',{textContent:'🌈 Renkli yazı'}),el('p',{style:'font-size:12px;opacity:.7',textContent:'Kalıcı uygulanır: Word/PDF çıktısında da kalır. “Rengi kaldır” ile geri alınır.'}),el('label',{style:'display:block;margin:6px 0'},'Kapsam: ',scope),el('label',{style:'display:block;margin:6px 0'},'Biçim: ',mode),el('label',{style:'display:block;margin:6px 0'},'Renk takımı: ',pal),prev,el('label',{},rev,' Ters sırayla'),
  el('div',{className:'acts',style:'margin-top:10px'},btn('Uygula',()=>{closeKd();setTimeout(()=>colorize(scope.value,mode.value,pal.value,rev.checked),30)}),btn('Rengi kaldır',()=>{closeKd();setTimeout(()=>clearColors(scope.value),30)}),btn('Kapat',closeKd)))})}
window.__rbDialog=rbDialog;
{const f=window.RIBMORE=window.RIBMORE||{};const o=f['Giriş'];f['Giriş']=function(body,A,p){o&&o(body,A,p);A(el('span',{className:'grp'},el('button',{className:'rb',title:'Renkli yazı (satır / kelime / harf / degrade)',textContent:'🌈 Renkli yazı',onclick:rbDialog}),el('span',{className:'cl',textContent:'Renkli yazı'})))}}
// ---- canlı "Renkli satırlar" görünümü: yeni paletler ----
function liveRainbow(){let st=$('#rbStyle');if(!st){st=el('style',{id:'rbStyle'});document.head.append(st)}const on=!!ui().rainbow;document.body.classList.toggle('rainbow',on);if(!on){st.textContent='';return}
 const P=PAL[ui().rbpal]||PAL.canli;let c='';P.forEach((col,i)=>{const k=`${P.length}n+${i+1}`;c+=`body.rainbow #editor>:nth-child(${k}),body.rainbow #editor li:nth-child(${k}){color:${col}}`});st.textContent=c}
window.__rainbow=liveRainbow;
function init(){moveBtns();liveRainbow();dense()}
{const st=start;start=function(){const r=st.apply(this,arguments);setTimeout(init,50);return r}}
{const s0=show;show=function(){s0.apply(this,arguments);try{moveBtns()}catch(e){}}}
})();
