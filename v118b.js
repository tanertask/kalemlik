'use strict';
// ===== 1.18: Renkli yazı menüsü — özel renkler (2/3/n renk), hızlı yazı renkleri, rengi sıfırla =====
(()=>{
function ui(){S.ui=S.ui||{};return S.ui}
const QUICK=[['#17233B','Siyah'],['#C92A2A','Kırmızı'],['#2F5BD0','Mavi'],['#2B8A3E','Yeşil'],['#D9480F','Turuncu'],['#7048E8','Mor'],['#D6336C','Pembe'],['#0C8599','Turkuaz']];
function customPal(){const c=ui().rbcustom;return Array.isArray(c)&&c.length?c:['#D6336C','#1C7ED6','#2F9E44']}
function setPal(name){if(name==='ozel'){__PAL.ozel=customPal();}return name}
__PNAME.ozel='Özel renkler (ben seçerim)';__PAL.ozel=['#D6336C','#1C7ED6','#2F9E44'];
{const st=start;start=function(){const r=st.apply(this,arguments);try{__PAL.ozel=customPal()}catch(e){}return r}}
// seçili metne tek renk
function applyColor(col){const ed=$('#editor');if(!ed)return;ed.focus();document.execCommand('styleWithCSS',false,true);document.execCommand('foreColor',false,col);ed.dispatchEvent(new Event('input',{bubbles:true}))}
// yazı rengini sıfırla: renkli yazı aracı + elle verilen tüm renkler
function resetColor(scope){const ed=$('#editor');if(!ed)return;
 const clean=root=>{root.querySelectorAll('[data-rb]').forEach(n=>{if(n.tagName==='SPAN')n.replaceWith(...n.childNodes);else{n.style.color=n.style.background=n.style.webkitTextFillColor='';n.style.webkitBackgroundClip=n.style.backgroundClip='';n.removeAttribute('data-rb')}});
  root.querySelectorAll('font[color]').forEach(f=>f.replaceWith(...f.childNodes));
  root.querySelectorAll('[style*="color"]').forEach(n=>{if(n.closest('mark,a.link,[data-keep]'))return;n.style.removeProperty('color');n.style.removeProperty('-webkit-text-fill-color');if(!n.getAttribute('style'))n.removeAttribute('style');else if(!n.getAttribute('style').trim())n.removeAttribute('style');if(n.tagName==='SPAN'&&!n.attributes.length)n.replaceWith(...n.childNodes)})};
 if(scope==='sel'){const s=getSelection();if(!s.rangeCount||s.isCollapsed||!ed.contains(s.anchorNode))return toast('Önce bir metin seçin.');const box=document.createElement('div');box.append(s.getRangeAt(0).cloneContents());clean(box);ed.focus();document.execCommand('insertHTML',false,box.innerHTML)}
 else clean(ed);ed.normalize();ed.dispatchEvent(new Event('input',{bubbles:true}));toast('Yazı rengi sıfırlandı.')}
window.__resetTextColor=resetColor;
function dialog(){const s=getSelection();const hasSel=s.rangeCount&&!s.isCollapsed;
 kd(d=>{
  const scope=el('select',{},el('option',{value:'sel',textContent:'Seçili metin',selected:hasSel}),el('option',{value:'all',textContent:'Tüm belge',selected:!hasSel}));
  const mode=el('select',{},...[['satir','Her satır / madde ayrı renk'],['kelime','Her kelime ayrı renk'],['harf','Her harf ayrı renk'],['degrade','Satırda renk geçişi (degrade)']].map(([v,n])=>el('option',{value:v,textContent:n})));
  const keys=[...Object.keys(__PAL)];
  const pal=el('select',{},...keys.map(k=>el('option',{value:k,textContent:__PNAME[k]||k})));pal.value=ui().rbpick||'canli';
  const rev=el('input',{type:'checkbox'});
  const prev=el('div',{style:'display:flex;gap:4px;margin:6px 0;min-height:22px;flex-wrap:wrap'});
  const cust=el('div',{style:'border:1px dashed var(--line);border-radius:10px;padding:8px;margin:6px 0'});
  const redrawCust=()=>{cust.textContent='';const c=customPal();
   const row=el('div',{style:'display:flex;gap:6px;flex-wrap:wrap;align-items:center'});
   c.forEach((col,i)=>row.append(el('span',{style:'display:inline-flex;align-items:center;gap:2px'},el('input',{type:'color',value:col,style:'width:34px;height:28px;padding:0',oninput:e=>{const a=customPal().slice();a[i]=e.target.value;ui().rbcustom=a;__PAL.ozel=a;pal.value='ozel';drawPrev()},onchange:()=>save()}),c.length>1?el('button',{textContent:'×',title:'Bu rengi çıkar',style:'padding:0 5px',onclick:()=>{const a=customPal().slice();a.splice(i,1);ui().rbcustom=a;__PAL.ozel=a;save();redrawCust();drawPrev()}}):'')));
   row.append(el('button',{textContent:'+ Renk',title:'Renk ekle',onclick:()=>{const a=customPal().slice();if(a.length>=12)return toast('En fazla 12 renk.');a.push(['#E8590C','#7048E8','#0C8599','#F2B705','#D6336C','#2F9E44'][a.length%6]);ui().rbcustom=a;__PAL.ozel=a;pal.value='ozel';save();redrawCust();drawPrev()}}));
   const pre=el('div',{style:'display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;font-size:12px'},'Hızlı:',...[['İkili',2],['Üçlü',3],['Dörtlü',4],['Beşli',5]].map(([n,k])=>el('button',{textContent:n,onclick:()=>{const a=customPal().slice(0,k);const base=['#D6336C','#1C7ED6','#2F9E44','#E8590C','#7048E8'];while(a.length<k)a.push(base[a.length%base.length]);ui().rbcustom=a;__PAL.ozel=a;pal.value='ozel';save();redrawCust();drawPrev()}})));
   cust.append(el('b',{textContent:'Özel renkler — sayıyı ve renkleri sen belirle',style:'font-size:12px;display:block;margin-bottom:6px'}),row,pre)};
  const drawPrev=()=>{prev.textContent='';__PAL[pal.value].forEach(c=>prev.append(el('span',{style:`width:26px;height:18px;border-radius:5px;background:${c}`})))};
  pal.onchange=()=>{drawPrev()};
  const quick=el('div',{style:'display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0'},...QUICK.map(([c,n])=>el('button',{style:`width:22px;height:22px;padding:0;border-radius:50%;border:2px solid var(--paper);box-shadow:0 0 0 1px var(--line);background:${c}`,title:n+' yazı',onmousedown:e=>e.preventDefault(),onclick:()=>{closeKd();setTimeout(()=>applyColor(c),30)}})),el('input',{type:'color',title:'Seçili metne bu rengi ver',style:'width:30px;height:24px;padding:0',onchange:e=>{const c=e.target.value;closeKd();setTimeout(()=>applyColor(c),30)}}));
  redrawCust();drawPrev();
  d.append(el('h3',{textContent:'🌈 Renkli yazı'}),el('p',{style:'font-size:12px;opacity:.7;margin:2px 0 6px',textContent:'Kalıcı uygulanır; Word/PDF çıktısında da kalır.'}),
   el('label',{style:'display:block;margin:5px 0'},'Kapsam: ',scope),el('label',{style:'display:block;margin:5px 0'},'Biçim: ',mode),el('label',{style:'display:block;margin:5px 0'},'Renk takımı: ',pal),prev,cust,el('label',{},rev,' Ters sırayla'),
   el('div',{style:'margin-top:8px;font-size:12px;opacity:.8',textContent:'Hızlı yazı rengi (seçili metne tek renk):'}),quick,
   el('div',{className:'acts',style:'margin-top:10px;flex-wrap:wrap'},btn('Uygula',()=>{ui().rbpick=pal.value;save();closeKd();setTimeout(()=>window.__colorize(scope.value,mode.value,pal.value,rev.checked),30)}),
    btn('Renkli yazıyı kaldır',()=>{closeKd();setTimeout(()=>window.__clearRb&&__clearRb(scope.value),30)},'Yalnız bu aracın verdiği renkleri geri alır'),
    btn('Yazı rengini sıfırla',()=>{closeKd();setTimeout(()=>resetColor(scope.value),30)},'Seçilen/tüm metindeki her türlü yazı rengini varsayılana döndürür'),btn('Kapat',closeKd)))})}
window.__rbDialog=dialog;
// şeritteki düğmeyi yeni diyaloga bağla (v117a düğmesi eski fonksiyona bağlı)
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ribbon button[title^="Renkli yazı"]');if(b){e.stopImmediatePropagation();e.preventDefault();dialog()}},true);
function rebind(){document.querySelectorAll('#ribbon button[title^="Renkli yazı"]').forEach(b=>{b.onclick=dialog;if(/Renkli yazı/.test(b.textContent)&&b.textContent.length>3){b.textContent='🌈';b.title='Renkli yazı…'}})}
{const h=window.ribHook;window.ribHook=function(){h&&h.apply(this,arguments);try{rebind()}catch(e){}}}
})();
