'use strict';
// ===== 1.18: Sticker sistemi — kartpostal stickerlar, görselden sticker, kütüphane paketi, yorumda gizli sticker =====
(()=>{
const POST=window.__POSTCARDS||[];
function ui(){S.ui=S.ui||{};return S.ui}
const lib=()=>{S.stickers=S.stickers||[];return S.stickers};
const sid=()=>'s'+Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3);
window.__stkGet=id=>{const p=POST.find(x=>x.id===id);if(p)return p.src;const s=lib().find(x=>x.id===id);return s&&s.src};
function stkSave(src,name,pack,quiet){if(!src)return;if(lib().some(x=>x.src===src)){if(!quiet)toast('Bu sticker kütüphanede zaten var.');return null}const it={id:sid(),name:name||'Sticker',pack:pack||'Benim',src};lib().push(it);save();if(!quiet)toast('Sticker kütüphaneye eklendi (Stickerlarım).');return it}
window.__stkSave=src=>stkSave(src);
// ---- kütüphane sekmeleri ----
const tile=(it,extra)=>{const b=el('button',{title:it.name,onclick:()=>window.__decoAddImg(it.src,170,120)});b.innerHTML='';const im=el('img',{src:it.src,style:'width:62px;height:50px;object-fit:contain'});b.append(im,el('span',{textContent:it.name+'\u200b'}));if(extra)b.append(extra);return b};
const dl=(name,text,type)=>{const a=el('a',{href:URL.createObjectURL(new Blob([text],{type:type||'application/json'})),download:name});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
function fitImg(src,max){return new Promise(res=>{const im=new Image();im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res({src:c.toDataURL('image/png'),w:c.width,h:c.height})};im.onerror=()=>res(null);im.src=src})}
const readF=f=>new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(f)});
async function importFiles(files){let n=0;for(const f of files){try{if(/json|kstk/i.test(f.type+f.name)){const j=JSON.parse(await f.text());const arr=j.ogeler||j.items||[];arr.forEach(o=>{if(o&&/^data:image\//.test(o.src||'')&&stkSave(o.src,o.ad||o.name,o.paket||o.pack||j.paket||'İçe aktarılan',true))n++})}else if(/^image\//.test(f.type)){const r=await fitImg(await readF(f),480);if(r&&stkSave(r.src,f.name.replace(/\.[^.]+$/,''),'Dosyalardan',true))n++}}catch(e){toast('Okunamadı: '+f.name)}}
 toast(n?n+' sticker eklendi.':'Yeni sticker eklenmedi.')}
window.__stkTab=function(cat,grid,redraw){
 if(cat==='Kartpostal'){grid.append(el('div',{style:'grid-column:1/-1;font-size:11px;opacity:.7',textContent:'Kartpostal stickerlar — tıkla, sayfaya eklensin. Beğendiğini “⭐ Kütüphaneye” ile Stickerlarım’a da alabilirsin.'}));
  POST.forEach(p=>grid.append(tile(p)));return}
 const pick=el('input',{type:'file',accept:'image/*,.json,.kstk',multiple:true,hidden:true,onchange:async()=>{await importFiles([...pick.files]);pick.value='';redraw()}});
 grid.append(pick,el('div',{style:'grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap'},btn('🖼 Görselden sticker yap',()=>maker(redraw),'Bir resmi sticker’a çevir: arka plan sil, beyaz kenar, kartpostal çerçevesi'),btn('📁 Dosyadan ekle',()=>pick.click(),'PNG/JPG/SVG ya da sticker paketi (.json) ekle'),btn('📦 Paketi dışa aktar',()=>{if(!lib().length)return toast('Kütüphane boş.');dl('Kalemlik-sticker-paketi.kstk.json',JSON.stringify({kalemlik:'sticker-paketi',surum:1,paket:'Stickerlarım',ogeler:lib().map(x=>({ad:x.name,paket:x.pack,src:x.src}))}))},'Tüm stickerları tek dosya yap (başkasına ver / yedekle)')));
 if(!lib().length){grid.append(el('div',{style:'grid-column:1/-1;font-size:12px;opacity:.75;padding:10px 2px',textContent:'Henüz sticker yok. “Görselden sticker yap” ile bir resmi çevir, “Dosyadan ekle” ile PNG/paket ekle ya da sayfadaki görselin araç çubuğundan ⭐ ile kütüphaneye al.'}));return}
 const packs=[...new Set(lib().map(x=>x.pack||'Benim'))];
 packs.forEach(pk=>{if(packs.length>1)grid.append(el('div',{style:'grid-column:1/-1;font-size:11px;font-weight:700;opacity:.7;margin-top:4px',textContent:pk}));
  lib().filter(x=>(x.pack||'Benim')===pk).forEach(it=>{const rm=el('span',{textContent:'✕',title:'Stickerı kütüphaneden çıkar',style:'position:absolute;top:0;right:2px;font-size:11px;padding:0 3px;border-radius:6px;background:#0002;cursor:pointer',onclick:ev=>{ev.stopPropagation();if(!confirm('“'+it.name+'” kütüphaneden çıkarılsın mı?'))return;S.stickers=lib().filter(x=>x!==it);save();redraw()}});const t=tile(it,rm);t.style.position='relative';grid.append(t)})})};
// ---- görselden sticker yap ----
function removeBg(c,tol){const x=c.getContext('2d'),w=c.width,h=c.height,id=x.getImageData(0,0,w,h),d=id.data;const px=(i)=>[d[i],d[i+1],d[i+2]];
 const corners=[[0,0],[w-1,0],[0,h-1],[w-1,h-1]].map(([a,b])=>px((b*w+a)*4));const bg=[0,1,2].map(k=>Math.round(corners.reduce((s,c)=>s+c[k],0)/4));
 const near=i=>d[i+3]<8||Math.hypot(d[i]-bg[0],d[i+1]-bg[1],d[i+2]-bg[2])<=tol*2.2;const seen=new Uint8Array(w*h),q=[];
 const push=(a,b)=>{if(a<0||b<0||a>=w||b>=h)return;const k=b*w+a;if(seen[k])return;if(!near(k*4))return;seen[k]=1;q.push(k)};
 for(let a=0;a<w;a++){push(a,0);push(a,h-1)}for(let b=0;b<h;b++){push(0,b);push(w-1,b)}
 while(q.length){const k=q.pop(),a=k%w,b=(k-a)/w;d[k*4+3]=0;push(a+1,b);push(a-1,b);push(a,b+1);push(a,b-1)}x.putImageData(id,0,0)}
function shapeIt(src,shape,cap){const w=src.width,h=src.height;
 if(shape==='post'){const pad=14,c=document.createElement('canvas');c.width=w+pad*2;c.height=h+pad*2+30;const x=c.getContext('2d');x.fillStyle='#fffdf6';x.strokeStyle='#d8cfbd';x.lineWidth=2;const r=8;x.beginPath();x.roundRect(1,1,c.width-2,c.height-2,r);x.fill();x.stroke();x.drawImage(src,pad,pad);x.strokeStyle='#0002';x.strokeRect(pad,pad,w,h);
  x.save();x.translate(c.width-pad-34,pad+4);x.rotate(.09);x.fillStyle='#fff';x.strokeStyle='#e46a5a';x.setLineDash([4,3]);x.fillRect(0,0,30,36);x.strokeRect(0,0,30,36);x.restore();
  x.fillStyle='#5b4a3a';x.font='italic 17px "Segoe Print","Ink Free",cursive';x.fillText((cap||'').slice(0,24),pad,c.height-14);return c}
 const c=document.createElement('canvas');let cw=w,ch=h;if(shape==='circle'){cw=ch=Math.min(w,h)}c.width=cw;c.height=ch;const x=c.getContext('2d');
 if(shape==='circle'){x.beginPath();x.arc(cw/2,ch/2,cw/2,0,7);x.clip();x.drawImage(src,(cw-w)/2,(ch-h)/2)}
 else if(shape==='round'){x.beginPath();x.roundRect(0,0,w,h,Math.min(w,h)*.14);x.clip();x.drawImage(src,0,0)}
 else x.drawImage(src,0,0);return c}
function outline(c,o){if(!o)return c;const out=document.createElement('canvas');out.width=c.width+o*2+6;out.height=c.height+o*2+6;const x=out.getContext('2d');
 const t=document.createElement('canvas');t.width=c.width;t.height=c.height;const tx=t.getContext('2d');tx.drawImage(c,0,0);tx.globalCompositeOperation='source-in';tx.fillStyle='#fff';tx.fillRect(0,0,t.width,t.height);
 x.shadowColor='#0005';x.shadowBlur=4;x.shadowOffsetY=1.5;for(let a=0;a<36;a++){const an=a*Math.PI/18;x.drawImage(t,o+3+Math.cos(an)*o,o+3+Math.sin(an)*o)}x.shadowColor='transparent';x.drawImage(t,o+3,o+3);x.drawImage(c,o+3,o+3);return out}
function maker(redraw){kd(d=>{let img=null;const pv=el('canvas',{style:'max-width:100%;max-height:240px;background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0/16px 16px;border-radius:8px;display:block;margin:6px auto'});
 const file=el('input',{type:'file',accept:'image/*'}),nm=el('input',{placeholder:'Sticker adı',value:'Sticker'}),pk=el('input',{placeholder:'Paket adı',value:'Benim'});
 const bg=el('input',{type:'checkbox'}),tol=el('input',{type:'range',min:5,max:90,value:30}),ol=el('input',{type:'range',min:0,max:16,value:6}),shp=el('select',{},...[['none','Olduğu gibi'],['round','Yuvarlak köşe'],['circle','Daire'],['post','Kartpostal çerçevesi']].map(([v,n])=>el('option',{value:v,textContent:n})));
 let result=null;
 const render=()=>{if(!img)return;const base=document.createElement('canvas');const s=Math.min(1,420/Math.max(img.width,img.height));base.width=Math.round(img.width*s);base.height=Math.round(img.height*s);base.getContext('2d').drawImage(img,0,0,base.width,base.height);
  if(bg.checked&&shp.value!=='post')removeBg(base,+tol.value);const sh=shapeIt(base,shp.value,nm.value);const fin=outline(sh,shp.value==='post'?0:+ol.value);pv.width=fin.width;pv.height=fin.height;pv.getContext('2d').drawImage(fin,0,0);result=fin};
 file.onchange=()=>{const f=file.files[0];if(!f)return;if(nm.value==='Sticker')nm.value=f.name.replace(/\.[^.]+$/,'');readF(f).then(u=>{const i=new Image();i.onload=()=>{img=i;render()};i.src=u})};
 [bg,tol,ol,shp].forEach(e=>e.oninput=e.onchange=render);nm.oninput=()=>{if(shp.value==='post')render()};
 const fin=place=>{if(!result)return toast('Önce bir görsel seç.');const src=result.toDataURL('image/png');stkSave(src,nm.value.trim()||'Sticker',pk.value.trim()||'Benim');if(place)window.__decoAddImg(src,result.width,result.height);closeKd();redraw&&redraw()};
 d.append(el('h3',{textContent:'🖼 Görselden sticker yap'}),el('label',{style:'display:block;margin:4px 0'},'Görsel: ',file),pv,
  el('label',{style:'display:block;margin:5px 0'},bg,' Arka planı sil (köşe rengine göre) ',tol),el('label',{style:'display:block;margin:5px 0'},'Beyaz kenar: ',ol),el('label',{style:'display:block;margin:5px 0'},'Biçim: ',shp),
  el('label',{style:'display:block;margin:5px 0'},'Ad: ',nm),el('label',{style:'display:block;margin:5px 0'},'Paket: ',pk),
  el('div',{className:'acts',style:'margin-top:8px'},btn('Kütüphaneye ekle',()=>fin(false)),btn('Ekle + sayfaya yerleştir',()=>fin(true)),btn('Kapat',closeKd)))})}
// ---- Yorum ekle: gizli sticker ----
document.head.append(el('style',{textContent:`
#editor mark.note.stk::after{content:'✦';font-size:.7em;margin-left:2px;color:#c2410c;vertical-align:super}
#stkTip{position:fixed;z-index:400;max-width:230px;background:var(--paper,#fff);color:var(--ink,#222);border:1px solid var(--line);border-radius:12px;box-shadow:0 8px 26px #0004;padding:8px;text-align:center;pointer-events:none}
#stkTip img{max-width:200px;max-height:150px;display:block;margin:0 auto 4px}
#stkTip div{font-size:13px;white-space:pre-wrap}
`}));
const esc2=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
async function addComment2(){const ed=$('#editor');if(!ed)return toast('Yorum için bir belge açın.');let r=null;try{r=saveRange()}catch(e){}
 if(!r||!ed.contains(r.commonAncestorContainer))return toast('Önce yorum yapılacak yazıyı seçin ya da imleci koyun.');
 const txt=r.toString();
 kd(d=>{let chosen='';const ta=el('textarea',{rows:3,placeholder:'Yorum (boş bırakılabilir — yalnız sticker)',style:'width:100%'});
  const g=el('div',{style:'display:grid;grid-template-columns:repeat(6,1fr);gap:4px;max-height:200px;overflow:auto;margin:6px 0'});
  const items=[...POST,...lib()];const mkb=(id,src,name)=>{const b=el('button',{title:name,style:'padding:2px;border:2px solid transparent;border-radius:8px;background:transparent',onclick:()=>{chosen=id;[...g.children].forEach(x=>x.style.borderColor='transparent');b.style.borderColor='var(--acc,#5468E7)'}});b.append(el('img',{src,style:'width:100%;height:38px;object-fit:contain'}));g.append(b)};
  items.forEach(x=>mkb(x.id,x.src,x.name));
  d.append(el('h3',{textContent:'💬 Yorum ekle'}),ta,el('div',{style:'font-size:12px;opacity:.75',textContent:'İstersen bir sticker seç: yorumun olduğu yerde gizlenir, üzerine gelince / dokununca görünür.'}),g,
   el('div',{className:'acts'},btn('Ekle',()=>{const c=ta.value.trim();if(!c&&!chosen)return toast('Yorum yaz ya da sticker seç.');closeKd();setTimeout(()=>{restore(r);const body=txt?esc2(txt):'\u200b';document.execCommand('insertHTML',false,`<mark class="note${chosen?' stk':''}" title="${esc2(c)}"${chosen?` data-stk="${esc2(chosen)}"`:''}>${body}</mark>&#8203;`)},30)}),btn('Kapat',closeKd)));setTimeout(()=>ta.focus(),50)})}
window.addComment=addComment2;
function rebindCmt(){document.querySelectorAll('#textbar button').forEach(b=>{if(b.textContent==='Yorum')b.onclick=addComment2});document.querySelectorAll('#rail button[title="Yorum ekle"]').forEach(b=>{b.onclick=addComment2;b.title='Yorum ekle (sticker de ekleyebilirsin)'})}
{const s0=show;show=function(){s0.apply(this,arguments);try{rebindCmt()}catch(e){}}}
{const h=window.ribHook;window.ribHook=function(){h&&h.apply(this,arguments);try{document.querySelectorAll('#ribbon button[title="Yorum ekle"]').forEach(b=>b.onclick=addComment2)}catch(e){}}}
// gizli sticker göster
let tip=null;const hide=()=>{tip&&tip.remove();tip=null};
function showTip(m){hide();const src=window.__stkGet(m.dataset.stk);const c=m.title||'';tip=el('div',{id:'stkTip'});if(src)tip.append(el('img',{src}));if(c)tip.append(el('div',{textContent:c}));document.body.append(tip);const r=m.getBoundingClientRect();tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,r.left+r.width/2-tip.offsetWidth/2))+'px';tip.style.top=Math.max(6,r.top-tip.offsetHeight-8>6?r.top-tip.offsetHeight-8:r.bottom+8)+'px'}
document.addEventListener('mouseover',e=>{const m=e.target.closest&&e.target.closest('mark.stk[data-stk]');if(m)showTip(m)});
document.addEventListener('mouseout',e=>{const m=e.target.closest&&e.target.closest('mark.stk[data-stk]');if(m&&!(e.relatedTarget&&m.contains(e.relatedTarget)))hide()});
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('mark.stk[data-stk]');if(m){showTip(m);setTimeout(hide,3500)}else hide()});
})();
