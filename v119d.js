// ===== 1.19: şerit onarımları =====
(function(){
// Ayarlar: sağ yan çekmece (ekranı kapatmaz)
{const st=document.createElement('style');st.textContent=`
#kdlg.sdr{position:fixed;inset:46px 0 0 auto;margin:0;width:min(390px,100vw);height:auto;max-height:none;border-radius:14px 0 0 0;padding:12px 14px;overflow:auto;box-shadow:-10px 0 30px #0004;border-right:0;z-index:95}#lookp .pkg button.on,#lookp .pkg button.on svg{color:var(--ink,#222)!important}#lookp .pkg button.on em{color:var(--ink,#222)}
#kdlg.sdr::backdrop{background:transparent}
#kdlg.sdr h3{font-size:16px}
#kdlg.sdr>div:nth-child(2){gap:4px!important}
#kdlg.sdr>div:nth-child(2) button{padding:4px 8px;font-size:12.5px}
#kdlg.sdr .row,#kdlg.sdr #lookp .row{flex-wrap:wrap}
#kdlg.sdr .thg{grid-template-columns:repeat(auto-fill,minmax(34px,1fr))}
#kdlg.sdr .pkg{grid-template-columns:1fr!important}
`;document.head.append(st);
const dd=document.getElementById('kdlg');dd&&dd.addEventListener('close',()=>dd.classList.remove('sdr'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dd&&dd.classList.contains('sdr')&&dd.open){dd.close()}},true)}

// Onay kutusu: seçili metni silmesin, satırın başına eklensin
document.addEventListener('click',ev=>{
 const b=ev.target.closest&&ev.target.closest('#ribbon button[title="Onay kutusu"],#ribbon button[aria-label="Onay kutusu"]');if(!b)return;
 const ed=document.querySelector('#editor');if(!ed||ed.offsetParent===null)return;
 ev.preventDefault();ev.stopImmediatePropagation();
 try{if(typeof restore==='function')restore()}catch(e){}
 const s=getSelection();if(!s.rangeCount||!ed.contains(s.anchorNode)){ed.focus();const r=document.createRange();r.selectNodeContents(ed);r.collapse(false);s.removeAllRanges();s.addRange(r)}
 const r=s.getRangeAt(0);let n=r.startContainer;n=n.nodeType===1?n:n.parentElement;
 const blk=n.closest('p,div,li,h1,h2,h3,h4,blockquote')||ed;
 if(blk!==ed&&!blk.querySelector(':scope > input[type=checkbox]:first-child')){
  const cb=document.createElement('input');cb.type='checkbox';blk.insertBefore(document.createTextNode('\u00a0'),blk.firstChild);blk.insertBefore(cb,blk.firstChild);
  const rr=document.createRange();rr.setStart(blk.lastChild.nodeType===3?blk.lastChild:blk,blk.lastChild.nodeType===3?blk.lastChild.length:blk.childNodes.length);rr.collapse(true);s.removeAllRanges();s.addRange(rr);
 }else if(blk===ed){document.execCommand('insertHTML',false,'<input type="checkbox">&nbsp;')}
 ed.dispatchEvent(new Event('input',{bubbles:true}));
},true);
// Renk seçimi: masaüstünde Windows'un (Paint'teki) renk penceresi
{const pend={};let n=0;
 const isH=()=>{try{return typeof host!=='undefined'&&!!host}catch(e){return false}};
 if(window.chrome&&chrome.webview)chrome.webview.addEventListener('message',e=>{const d=e.data;if(d&&d.type==='colorPicked'){const inp=pend[d.id];delete pend[d.id];if(inp&&d.color){inp.value=d.color;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))}}});
 document.addEventListener('click',ev=>{const i=ev.target;if(!(i&&i.tagName==='INPUT'&&i.type==='color')||!isH())return;ev.preventDefault();ev.stopPropagation();const id='c'+(++n);pend[id]=i;try{post({type:'pickColor',id,color:i.value})}catch(e){}},true);
}
// Renkli satırlar: her satır / madde sırayla ayrı renk (metni değiştirmeden, CSS Highlight ile)
{const names=[];let styleEl=null;
 const ED=()=>document.querySelector('#editor');
 const pal=()=>{const P=window.__PAL||{};const u=(typeof S!=='undefined'&&S.ui)||{};let a=P[u.rbpal]||P.canli||['#D6336C','#1C7ED6','#2F9E44','#E8590C','#7048E8','#0C8599'];
  if(u.rbpal==='ozel'||u.rbpal==null&&0){}
  return a};
 function paint(){
  if(!window.CSS||!CSS.highlights)return;
  for(const n of names)CSS.highlights.delete(n);names.length=0;
  const ed=ED();const u=(typeof S!=='undefined'&&S.ui)||{};
  if(!ed||!u.rainbow||ed.offsetParent===null)return;
  const P=pal();
  if(!styleEl){styleEl=document.createElement('style');document.head.append(styleEl)}
  styleEl.textContent=P.map((c,i)=>`::highlight(rbl${i}){color:${c}}`).join('');
  const blocks=[...ed.querySelectorAll('p,li,h1,h2,h3,h4,h5,h6,blockquote,div,td,th')].filter(b=>!b.querySelector('p,li,h1,h2,h3,h4,h5,h6,blockquote,div,td,th,ul,ol,table')&&b.textContent.trim());
  const groups=P.map(()=>[]);
  blocks.forEach((b,i)=>{const r=document.createRange();r.selectNodeContents(b);groups[i%P.length].push(r)});
  groups.forEach((g,i)=>{if(g.length){CSS.highlights.set('rbl'+i,new Highlight(...g));names.push('rbl'+i)}});
 }
 window.__rbLines=paint;
 let t=0;const later=()=>{clearTimeout(t);t=setTimeout(()=>{try{paint()}catch(e){}},200)};
 document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#editor'))later()},true);
 const s0=window.show;if(typeof show==='function'){const o=show;show=function(){const r=o.apply(this,arguments);later();return r}}
 setTimeout(later,1500);
}
})();
